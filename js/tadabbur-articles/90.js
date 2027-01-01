/**
 * Tadabbur long-form articles — surah 90.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "90:1": {
    "sections": [
      {
        "h": {
          "en": "An Oath by a Place",
          "bn": "এক জনপদের নামে শপথ"
        },
        "p": [
          {
            "en": "La uqsimu bi-hadha al-balad: I swear by this city. The surah's first four Arabic words are an oath, and the oath is by a place. Al-Qurtubi notes that the surah is Makkan by agreement and has twenty verses. Al-Baghawi also marks it as Makkan, and his whole comment on the verse is two short glosses: la uqsimu means I swear, and this city means Makkah. Those two glosses set the questions for this article: what the opening la is doing, and which city is meant.",
            "bn": "লা উকসিমু বিহাযাল বালাদ: আমি শপথ করছি এই নগরের। সূরার প্রথম চারটি আরবি শব্দই একটি শপথ, আর শপথটা একটি জায়গার নামে। কুরতুবী জানান, সূরাটি সবার ঐকমত্যে মাক্কী, আয়াত বিশটি। বাগাভীও একে মাক্কী বলেন। এই আয়াতে তাঁর পুরো আলোচনা মাত্র দুটি ছোট ব্যাখ্যা: লা উকসিমু মানে আমি শপথ করছি, আর এই নগর মানে মক্কা। এই দুই ব্যাখ্যা থেকেই এ লেখার দুটি প্রশ্ন বেরিয়ে আসে। শুরুর 'লা' শব্দটি এখানে কী কাজ করছে, আর কোন নগরের কথা বলা হচ্ছে।"
          },
          {
            "en": "The oath does not stand alone. It runs on into 90:2, where the Prophet ﷺ is addressed about this same city, and 90:3, which swears by a father and what he begot; al-Muyassar names that father as Adam (AS). The answer to these oaths comes in 90:4, on man created in toil, which has its own article. Here the focus stays on the opening: one small particle that the commentators read in several ways, and one city that they name almost with one voice.",
            "bn": "শপথটি একা দাঁড়িয়ে নেই। এটি গড়িয়ে যায় ৯০:২ আয়াতে, যেখানে এই নগর নিয়েই নবী ﷺ-কে সম্বোধন করা হয়েছে। তারপর ৯০:৩ আয়াতে শপথ জন্মদাতার আর সে যা জন্ম দিয়েছে তার। মুয়াসসার বলে, এই জন্মদাতা আদম (আঃ)। এসব শপথের জবাব আসে ৯০:৪ আয়াতে, কষ্টের মধ্যে মানুষের সৃষ্টির কথায়, আর সে আয়াতের আলাদা লেখা আছে। এখানে নজর থাকবে শুরুটার ওপর। একটি ছোট অব্যয়, যা তাফসীরকারেরা নানাভাবে পড়েছেন। আর একটি নগর, যার নাম তাঁরা প্রায় এক কণ্ঠে বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A No That Swears",
          "bn": "যে 'না' শপথই করে"
        },
        "p": [
          {
            "en": "The particle la normally means no, so the question is how a no can open an oath. Al-Qurtubi's first answer is that it may be extra, a connective with no negating force, as he already explained at la uqsimu bi-yawmi al-qiyamah, 75:1. He attributes this to al-Akhfash: the sense is simply I swear. Al-Baghawi reads it the same way. Ma'arif al-Qur'an opens its comment by saying that the particle has no meaning here and that such particles are commonplace in Arabic.",
            "bn": "'লা' সাধারণত 'না' বোঝায়। তাহলে একটি 'না' দিয়ে শপথ শুরু হয় কীভাবে? কুরতুবীর প্রথম জবাব: এটি অতিরিক্ত হতে পারে, এক সংযোজক শব্দ, যার কোনো নাকচ করার জোর নেই। লা উকসিমু বিইয়াওমিল কিয়ামাহ, ৭৫:১ আয়াতে তিনি এ কথা আগেই বলে এসেছেন। মতটি তিনি আখফাশের নামে উল্লেখ করেন: অর্থ শুধু এটুকু, আমি শপথ করছি। বাগাভীও একই অর্থ নেন। মাআরিফুল কুরআন শুরুতেই বলে, এখানে শব্দটির নিজস্ব কোনো অর্থ নেই, আর আরবি ভাষায় এমন শব্দ খুবই প্রচলিত।"
          },
          {
            "en": "Al-Qurtubi gives a reason from the Qur'an itself. Allah has sworn by this very city elsewhere, in wa-hadha al-baladi al-amin, and this secure city, 95:3. How then could the oath by it be denied here, when He has sworn by it there? He adds a line of poetry where la appears without negating anything: a man remembers Layla, longing seizes him, and the heart all but breaks. The Arabic literally says the heart all but does not break, and al-Qurtubi explains that it means it breaks.",
            "bn": "কুরতুবী কুরআন থেকেই একটি যুক্তি দেন। আল্লাহ অন্য জায়গায় ঠিক এই নগরেরই শপথ করেছেন: ওয়া হাযাল বালাদিল আমীন, আর এই নিরাপদ নগরের শপথ, ৯৫:৩। সেখানে যার শপথ করা হয়েছে, এখানে তার শপথ অস্বীকার করা হবে কীভাবে? তিনি একটি কবিতার চরণও আনেন, যেখানে 'লা' কিছুই নাকচ করে না। কবির লায়লার কথা মনে পড়ে, আকুলতা তাকে ঘিরে ধরে, হৃদয় যেন ফেটে যায়। আরবিতে হুবহু আছে 'হৃদয় প্রায় ফাটে না', আর কুরতুবী বুঝিয়ে দেন, এর মানে ফেটে যায়।"
          },
          {
            "en": "His Qur'anic parallel is the clearest. In 7:12 Iblis is asked ma mana'aka alla tasjuda, literally what prevented you that you not prostrate. Al-Qurtubi sets beside it the wording in Surah Sad, 38:75, ma mana'aka an tasjuda, what prevented you from prostrating, with no la at all. The two verses report the same question, so the la in the first adds no denial. On this reading la uqsimu is a plain, strong oath, and the opening la is a connective that leaves the meaning untouched.",
            "bn": "কুরআন থেকে তাঁর সবচেয়ে স্পষ্ট দৃষ্টান্তটি ইবলীসকে করা প্রশ্ন। ৭:১২ আয়াতে আছে মা মানাআকা আল্লা তাসজুদা, হুবহু অর্থ: কিসে তোমাকে বাধা দিল যে তুমি সিজদা করবে না? কুরতুবী এর পাশে রাখেন সূরা সাদের ৩৮:৭৫ আয়াত: মা মানাআকা আন তাসজুদা, কিসে তোমাকে সিজদা করতে বাধা দিল? সেখানে 'লা' একেবারেই নেই। দুই আয়াতে একই প্রশ্নের বর্ণনা। তাই প্রথমটির 'লা' কোনো অস্বীকার যোগ করে না। এই পাঠে লা উকসিমু এক সরল, জোরালো শপথ, আর শুরুর 'লা' এমন এক সংযোজক, যা অর্থে হাত দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Other Ways to Recite It",
          "bn": "পড়ার আরও কয়েকটি পথ"
        },
        "p": [
          {
            "en": "Al-Qurtubi then records a variant recitation. Al-Hasan, al-A'mash and Ibn Kathir read la-uqsimu, with no alif after the lam, as an affirmation: verily I swear. The Ibn Kathir named here appears in a list of reciters, in a sentence about how the verse is read; he is not the commentator whose tafsir is cited elsewhere in this article. On this recitation there is no no to explain at all. The oath is affirmed from its first letter, and the question of a negating particle does not arise.",
            "bn": "এরপর কুরতুবী একটি ভিন্ন কিরাআতের কথা আনেন। হাসান, আ'মাশ ও ইবন কাসীর পড়েছেন 'লাউকসিমু', লামের পরে আলিফ ছাড়া, অর্থাৎ ইতিবাচক অর্থে: নিশ্চয়ই আমি শপথ করছি। এখানে যে ইবন কাসীরের নাম, তিনি কারীদের তালিকায় আছেন, আয়াতটি কীভাবে পড়া হয় সেই বাক্যে। এ লেখায় অন্য জায়গায় যাঁর তাফসীর উদ্ধৃত হয়েছে, তিনি সেই মুফাসসির নন। এই কিরাআতে ব্যাখ্যা করার মতো কোনো 'না'-ই নেই। শপথটি প্রথম অক্ষর থেকেই দৃঢ়, নাকচ করার অব্যয়ের প্রশ্ন এখানে ওঠেই না।"
          },
          {
            "en": "Two more options appear in the same passage. Al-Akhfash also allowed the particle to carry the sense of ala, the opening word that calls a listener to attention. And a view introduced with it is said likens it to a habit of Arab speech: la wallahi la fa'altu, no by Allah, I did not do it, or la wallahi la-af'alanna, no by Allah, I will surely do it. In such phrases, al-Qurtubi says, the la is not a negation of the oath. The oath still stands, and the no only comes before it.",
            "bn": "একই আলোচনায় আরও দুটি সম্ভাবনা আছে। আখফাশ এটাও অনুমোদন করেছেন যে শব্দটি 'আলা' অর্থে হতে পারে, যে শব্দ দিয়ে শ্রোতার মনোযোগ টানা হয়। আর 'বলা হয়' দিয়ে আনা একটি মত একে আরবদের কথার এক অভ্যাসের সঙ্গে মেলায়। তারা বলে লা ওয়াল্লাহি লা ফাআলতু, না, আল্লাহর কসম, আমি তা করিনি। অথবা লা ওয়াল্লাহি লাআফআলান্না, না, আল্লাহর কসম, আমি অবশ্যই তা করব। কুরতুবী বলেন, এসব কথায় 'লা' শপথকে নাকচ করে না। শপথ বহাল থাকে, 'না' শুধু তার আগে আসে।"
          },
          {
            "en": "One opinion takes the negation at face value. Al-Qurtubi relates, from Makki, a reading that it is a genuine negation, with the sense: I do not swear by this city when you are not in it, after you have left it. On this view the oath is held back in a time of absence rather than affirmed. It ties the verse to the Prophet's ﷺ presence in the city, which the next verse, 90:2, also brings into view. Al-Qurtubi relates it among the other opinions and gives it no preference.",
            "bn": "একটি মত 'না'-কে তার আক্ষরিক অর্থেই নেয়। কুরতুবী মাক্কীর বরাতে উল্লেখ করেন, এটি সত্যিকারের নাকচ। তখন অর্থ দাঁড়ায়: তুমি যখন এই নগরে নেই, এখান থেকে বেরিয়ে যাওয়ার পর, তখন আমি এর শপথ করি না। এই মতে শপথটা দৃঢ় করা হয়নি, অনুপস্থিতির সময়ের জন্য তা স্থগিত। এভাবে আয়াতটি নগরে নবী ﷺ-এর উপস্থিতির সঙ্গে যুক্ত হয়ে যায়, যা পরের আয়াত ৯০:২-ও সামনে আনে। কুরতুবী মতটি অন্য মতগুলোর সঙ্গেই উল্লেখ করেছেন, একে আলাদা করে প্রাধান্য দেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Reply Before the Oath",
          "bn": "শপথের আগে একটি জবাব"
        },
        "p": [
          {
            "en": "The last reading makes la a reply. Ibn Kathir reports from Khusayf, from Mujahid: la is a rejoinder against them, and then, I swear by this city. In Ibn Kathir's English abridgement, 'them' is glossed as Quraysh. Al-Qurtubi carries the same words from Mujahid by another route, through Ibn Abi Najih: la, a rejoinder against them. On this view the no answers something already being said by the other side, and the oath proper begins only after it.",
            "bn": "শেষ মতটি 'লা'-কে একটি জবাব বানায়। ইবন কাসীর খুসাইফের সূত্রে মুজাহিদ থেকে বর্ণনা করেন: 'লা' হলো তাদের কথার প্রত্যাখ্যান, তারপর: আমি এই নগরের শপথ করছি। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণে 'তাদের' বলতে কুরাইশ বোঝানো হয়েছে। কুরতুবী মুজাহিদের একই কথা আরেক সূত্রে আনেন, ইবন আবী নাজীহের মাধ্যমে: 'লা', তাদের প্রত্যাখ্যান। এই মতে 'না' শব্দটি অপর পক্ষের আগে থেকে চলা কোনো কথার জবাব দিচ্ছে। আসল শপথ শুরু হচ্ছে তার পরে।"
          },
          {
            "en": "Al-Qurtubi notes that this is the choice of Ibn al-'Arabi and quotes his reasoning: whoever says it is a rejoinder has given a view that admits no rejoinder, because with it the meaning holds and both wording and intent fall into place. Ibn al-'Arabi also names whom it answers: those who denied the resurrection, after which the oath begins. Al-Qushayri, also quoted by al-Qurtubi, names a different target: the man described later in this very surah, deceived by worldly life.",
            "bn": "কুরতুবী জানান, এটাই ইবনুল আরাবীর পছন্দের মত, আর তাঁর যুক্তিও উদ্ধৃত করেন। যিনি বলেন এটা প্রত্যাখ্যান, তাঁর কথা প্রত্যাখ্যান করার উপায় নেই। কারণ এতে অর্থ ঠিক থাকে, শব্দ আর উদ্দেশ্য দুটোই জায়গামতো বসে। কাকে জবাব দেওয়া হচ্ছে, তাও ইবনুল আরাবী বলেন: যারা পুনরুত্থান অস্বীকার করেছে, তাদের কথা। তারপর শপথ শুরু। কুশাইরীর কথাও কুরতুবী আনেন, তবে তিনি অন্য লক্ষ্যের কথা বলেন। তাঁর মতে জবাবটা এই সূরাতেই পরে বর্ণিত সেই মানুষের প্রতি, যে দুনিয়ার ধোঁকায় পড়ে আছে।"
          },
          {
            "en": "For al-Qushayri the no means: the matter is not as that man reckons, that no one has power over him; then the oath begins. That man appears in 90:5. Ma'arif al-Qur'an calls the rejoinder reading the more appropriate view: when a surah opens with la followed by an oath, it came to refute a false assumption of the opponents, as though Allah says, no, what you say or think is not correct; the truth is what We swear to. Others above read the particle otherwise, and the sources fetched here leave the question open.",
            "bn": "কুশাইরীর মতে 'না'-এর অর্থ: ব্যাপারটা সে যেমন ভাবছে তেমন নয়, যে তার ওপর কারও ক্ষমতা নেই। তারপর শপথ শুরু হয়। সেই মানুষের কথা আসে ৯০:৫ আয়াতে। মাআরিফুল কুরআন প্রত্যাখ্যানের এই মতকেই বেশি যথাযথ বলে। তার কথা: কোনো সূরা যখন 'লা' আর তারপর শপথ দিয়ে শুরু হয়, তখন তা বিরোধীদের কোনো ভুল ধারণা খণ্ডন করতে নাযিল হয়। যেন আল্লাহ বলছেন, না, তোমরা যা বলছ বা ভাবছ তা ঠিক নয়, সত্য সেটাই যার ওপর আমি শপথ করছি। ওপরে অন্যরা শব্দটি অন্যভাবে পড়েছেন। এখানে পাওয়া সূত্রগুলো প্রশ্নটির মীমাংসা করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Which City Is Meant",
          "bn": "কোন নগরের কথা"
        },
        "p": [
          {
            "en": "On the city there is near agreement. At-Tabari explains the verse as: I swear, O Muhammad, by this sacred city, which is Makkah, and says the people of interpretation said the same. He gives chains for it: from Ibn 'Abbas, Makkah; from Mujahid by three routes, twice Makkah and once simply al-haram, the sacred; from Qatada, the city is Makkah; from 'Ata', Makkah; and from Ibn Zayd, Makkah. Ibn Kathir adds a report from 'Ikrima from Ibn 'Abbas with the same answer.",
            "bn": "নগর নিয়ে প্রায় সবাই একমত। তাবারী আয়াতের ব্যাখ্যা দেন এভাবে: হে মুহাম্মাদ, আমি শপথ করছি এই সম্মানিত নগরের, আর তা মক্কা। তিনি জানান, তাফসীরের আলেমরাও এ কথাই বলেছেন। এর পক্ষে তিনি সনদসহ বর্ণনা আনেন। ইবন আব্বাস (রাঃ) থেকে: মক্কা। মুজাহিদ থেকে ৩টি সূত্রে, দুবার মক্কা আর একবার শুধু 'আল-হারাম', সম্মানিত। কাতাদা থেকে: নগর মানে মক্কা। আতা থেকে: মক্কা। ইবন যায়দ থেকেও: মক্কা। ইবন কাসীর ইকরিমার সূত্রে ইবন আব্বাস (রাঃ) থেকে একই জবাব যোগ করেন।"
          },
          {
            "en": "Al-Qurtubi states that they agreed on it. He then records one dissent: al-Wasiti took the city to be al-Madina, which Allah ennobled by the Prophet's ﷺ presence in life and his blessing in death. Al-Qurtubi answers in a sentence: the first view is sounder, because the surah was revealed in Makkah by agreement. Ma'arif al-Qur'an reaches Makkah by comparing 95:3, where Allah swears by this secure city, and draws from that adjective the superiority and honour of Makkah over other cities.",
            "bn": "কুরতুবী বলেন, এ বিষয়ে তাঁরা একমত। তারপর তিনি একটি ভিন্নমত উল্লেখ করেন। ওয়াসিতী নগর বলতে মদীনা বুঝেছেন, যাকে আল্লাহ মর্যাদা দিয়েছেন নবী ﷺ-এর জীবদ্দশায় সেখানে থাকা আর ওফাতের পর তাঁর বরকত দিয়ে। কুরতুবী এক বাক্যে জবাব দেন: প্রথম মতটিই বেশি সঠিক, কারণ সবার ঐকমত্যে সূরাটি মক্কায় নাযিল হয়েছে। মাআরিফুল কুরআন মক্কায় পৌঁছায় ৯৫:৩ আয়াতের সঙ্গে মিলিয়ে, যেখানে আল্লাহ শপথ করেছেন এই নিরাপদ নগরের। 'নিরাপদ' বিশেষণ থেকে সে অন্য সব নগরের ওপর মক্কার শ্রেষ্ঠত্ব আর সম্মান বের করে আনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why This City Is Sworn By",
          "bn": "এই নগরের শপথ কেন"
        },
        "p": [
          {
            "en": "The commentators also say why this place is sworn by. As-Sa'di calls Makkah the best of lands absolutely, especially at the time the Messenger ﷺ dwelt in it. Ibn Kathir describes the verse as an oath from Allah by Makkah, the Mother of Towns, while the one who lives there is within it, to draw attention to the greatness of its standing at a time when its people are in a state of sanctity. Al-Qurtubi gives a reason addressed to the Prophet ﷺ: I swear by the sacred city in which you are, for your honour with Me and My love for you.",
            "bn": "এই জায়গার শপথ কেন, তাফসীরকারেরা তাও বলেন। সা'দীর মতে মক্কা সব দিক থেকে শ্রেষ্ঠ ভূমি, বিশেষ করে যখন রাসূল ﷺ সেখানে বাস করতেন। ইবন কাসীর বলেন, এটি উম্মুল কুরা মক্কার নামে আল্লাহর শপথ, এমন অবস্থায় যখন এর বাসিন্দা এর ভেতরেই আছেন। উদ্দেশ্য এর মর্যাদার বিশালতার দিকে দৃষ্টি ফেরানো, যখন এর অধিবাসীরা পবিত্রতার অবস্থায়। কুরতুবী একটি কারণ বলেন নবী ﷺ-কে সম্বোধন করে: আমি শপথ করছি সেই সম্মানিত নগরের, যেখানে তুমি আছ, আমার কাছে তোমার মর্যাদার জন্য আর তোমার প্রতি আমার ভালোবাসার জন্য।"
          },
          {
            "en": "So the oath gathers reasons that do not compete: the city's rank in itself, the sanctity Allah placed on it, and the presence of the Prophet ﷺ in it. Al-Muyassar, reading on into 90:2, sees there glad tidings for the Prophet ﷺ of the Conquest of Makkah at his hands. Ibn Kathir reports Ibn 'Abbas and many others on that verse: fighting in it was made lawful for him. Those meanings belong to the next verse and are noted here only as the oath's continuation.",
            "bn": "তাই শপথটির পেছনে কয়েকটি কারণ একসঙ্গে জড়ো হয়, যারা একে অন্যের প্রতিদ্বন্দ্বী নয়। নগরের নিজস্ব মর্যাদা, আল্লাহর দেওয়া পবিত্রতা, আর সেখানে নবী ﷺ-এর উপস্থিতি। মুয়াসসার ৯০:২ আয়াতে এগিয়ে গিয়ে সেখানে নবী ﷺ-এর জন্য সুসংবাদ দেখে: তাঁর হাতেই মক্কা বিজয় হবে। ইবন কাসীর সে আয়াতে ইবন আব্বাস (রাঃ) ও আরও অনেকের কথা আনেন: সেখানে লড়াই তাঁর জন্য বৈধ করা হয়েছিল। এসব অর্থ পরের আয়াতের। এখানে শুধু শপথের ধারাবাহিকতা হিসেবে তা উল্লেখ করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Dearest of Allah's Land",
          "bn": "আল্লাহর জমিনের প্রিয়তম অংশ"
        },
        "p": [
          {
            "en": "No fetched tafsir attaches a sound hadith or an occasion of revelation to this verse. Ma'arif al-Qur'an, after explaining the city, cites a narration from 'Abd Allah ibn 'Adiyy, the Prophet's ﷺ words addressed to Makkah, transmitted by at-Tirmidhi and Ibn Majah, which it takes via al-Mazhari. The narration is about the city and is not attached to this verse. Ma'arif places it at the migration to Madinah; the collections themselves describe him standing at al-Hazwarah, which Ibn Majah's translator notes is a place in Makkah.",
            "bn": "এখানে পাওয়া কোনো তাফসীর এই আয়াতের সঙ্গে কোনো সহীহ হাদীস বা নাযিলের প্রেক্ষাপট যুক্ত করেনি। মাআরিফুল কুরআন নগরের ব্যাখ্যার পর আবদুল্লাহ ইবন আদী (রাঃ)-এর একটি বর্ণনা আনে, মক্কাকে উদ্দেশ করে নবী ﷺ-এর কথা। সে জানায়, তিরমিযী ও ইবন মাজাহ এটি বর্ণনা করেছেন, আর সে নিয়েছে মাযহারী থেকে। বর্ণনাটি নগর নিয়ে, এই আয়াতের সঙ্গে যুক্ত নয়। মাআরিফ একে মদীনায় হিজরতের সময়ের ঘটনা বলে। আর হাদীসগ্রন্থ দুটি বলে, তিনি দাঁড়িয়ে ছিলেন হাযওয়ারায়। ইবন মাজাহর অনুবাদক টীকায় জানান, এটি মক্কার একটি জায়গা।"
          },
          {
            "en": "Ibn Majah (3108) has it from 'Abd Allah ibn 'Adiyy ibn al-Hamra', who saw the Prophet ﷺ on his she-camel at al-Hazwarah, and gives it no grading. At-Tirmidhi (3925) relates it through the same chain from az-Zuhri and grades it hasan sahih gharib. The wording is in the reflection on 42:7. Its gist is that Makkah is the best and the most beloved of Allah's land, and that the Prophet ﷺ would never have left it had he not been driven out.",
            "bn": "ইবন মাজাহ (৩১০৮) এটি এনেছেন আবদুল্লাহ ইবন আদী ইবনুল হামরা (রাঃ) থেকে, যিনি নবী ﷺ-কে হাযওয়ারায় তাঁর উটনীর পিঠে দেখেছিলেন। ইবন মাজাহ এর কোনো মান উল্লেখ করেননি। তিরমিযী (৩৯২৫) যুহরী থেকে একই সনদে এটি এনেছেন আর বলেছেন হাসান সহীহ গারীব। হাদীসটির ভাষ্য আছে ৪২:৭ আয়াতের আলোচনায়। সারকথা হলো, মক্কা আল্লাহর জমিনের সবচেয়ে উত্তম ও সবচেয়ে প্রিয় অংশ। বের করে দেওয়া না হলে নবী ﷺ কখনো এ শহর ছেড়ে যেতেন না।"
          },
          {
            "en": "A second narration serves the next verse more than this one. Al-Bukhari, 1834, records from Ibn 'Abbas that on the day Makkah was conquered the Prophet ﷺ said Allah had made the city a sanctuary on the day He created the heavens and the earth, that fighting in it had been permitted to him only for a portion of a day, and that it remains sacred by Allah's sanctity until the Day of Resurrection. That is the sanctity the oath presupposes: given by Allah, not won by anyone.",
            "bn": "দ্বিতীয় একটি বর্ণনা এই আয়াতের চেয়ে পরের আয়াতের সঙ্গে বেশি সম্পর্কিত। বুখারী (১৮৩৪) ইবন আব্বাস (রাঃ) থেকে এনেছেন, মক্কা বিজয়ের দিন নবী ﷺ বলেছিলেন: আসমান-জমিন সৃষ্টির দিনই আল্লাহ এই নগরকে হারাম করেছেন। এখানে লড়াই তাঁর জন্য বৈধ হয়েছিল দিনের এক অংশের জন্য মাত্র। আর কিয়ামত পর্যন্ত এটি আল্লাহর দেওয়া পবিত্রতায় হারাম থাকবে। শপথের পেছনে এই পবিত্রতাই কাজ করছে। এটা আল্লাহর দান, কেউ লড়ে জিতে নেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Reverence, Not a Slogan",
          "bn": "শ্রদ্ধা, স্লোগান নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse swears by Makkah, and the next verse speaks of a lawfulness granted to the Prophet ﷺ in it. Neither is a licence for anyone today to claim that sanctity for a cause of his own, or to turn the city's status into a political argument. The narration in al-Bukhari itself says the city stays sacred by Allah's sanctity until the Day of Resurrection, and that what was permitted to him was a portion of one day. What the verse asks of the reader is reverence, not a slogan.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি মক্কার শপথ করে, আর পরের আয়াত সেখানে নবী ﷺ-কে দেওয়া এক বৈধতার কথা বলে। এর কোনোটিই আজ কাউকে এই পবিত্রতা নিজের কোনো উদ্দেশ্যের পক্ষে দাবি করার অনুমতি দেয় না। নগরের মর্যাদাকে রাজনৈতিক যুক্তি বানানোরও অনুমতি দেয় না। বুখারীর বর্ণনাই বলে, কিয়ামত পর্যন্ত নগরটি আল্লাহর দেওয়া পবিত্রতায় হারাম থাকবে। আর তাঁকে যা দেওয়া হয়েছিল, তা ছিল একটি দিনের এক অংশ মাত্র। আয়াতটি পাঠকের কাছে চায় শ্রদ্ধা, কোনো স্লোগান নয়।"
          },
          {
            "en": "The opening also leaves the reader a habit of mind. Whether the la strengthens the oath, or rejects what the deniers of the resurrection assumed, or what the self-deceived man of 90:5 reckoned, the surah begins by bringing the listener to attention before it states, in 90:4, the truth about man. It will go on to the two ways of 90:10 and the two companies at its close, 90:18 and 90:19. Before reaching them, a reader can ask which of his own assumptions the opening no might be answering.",
            "bn": "শুরুর আয়াতটি পাঠকের মনে একটি অভ্যাসও রেখে যায়। 'লা' শপথকে জোরালো করুক, পুনরুত্থান অস্বীকারকারীদের ধারণা খণ্ডন করুক, কিংবা ৯০:৫ আয়াতের আত্মপ্রতারিত মানুষটির হিসাব ভেঙে দিক, সূরাটি শুরু হয় শ্রোতাকে সজাগ করে। তারপর ৯০:৪ আয়াতে বলে মানুষের আসল অবস্থার কথা। সামনে আসবে ৯০:১০ আয়াতের দুই পথ, আর সূরার শেষে ৯০:১৮ ও ৯০:১৯ আয়াতের দুই দল। সেখানে পৌঁছানোর আগে পাঠক নিজেকে জিজ্ঞেস করতে পারেন, শুরুর এই 'না' তাঁর নিজের কোন ধারণার জবাব দিচ্ছে।"
          }
        ]
      }
    ]
  },
  "90:2": {
    "sections": [
      {
        "h": {
          "en": "The City Named Again",
          "bn": "আবার সেই নগরের নাম"
        },
        "p": [
          {
            "en": "Wa-anta hillun bi-hadha al-balad: and you are hill in this city. The verse has four Arabic words, and its last two, bi-hadha al-balad, are the same two that close 90:1. What is new is a person and a description of him. At-Tabari reads the address plainly: Allah says to His Prophet Muhammad ﷺ, and you, O Muhammad, are hill in this city, meaning Makkah. The oath has its own article at 90:1. This one stays with the word whose meaning the commentators could not agree on.",
            "bn": "ওয়া আনতা হিল্লুম বিহাযাল বালাদ: আর তুমি এই নগরে হিল্ল। আয়াতে আরবি শব্দ চারটি। শেষ দুটি, বিহাযাল বালাদ, হুবহু সেই দুই শব্দ, যা দিয়ে ৯০:১ আয়াত শেষ হয়েছে। নতুন এসেছেন একজন মানুষ, আর তাঁর একটি পরিচয়। তাবারী সম্বোধনটা সোজাভাবেই পড়েন: আল্লাহ তাঁর নবী মুহাম্মাদ ﷺ-কে বলছেন, হে মুহাম্মাদ, তুমি এই নগরে, অর্থাৎ মক্কায়, হিল্ল। শপথটি নিয়ে ৯০:১ আয়াতের আলাদা লেখা আছে। এ লেখা থাকবে সেই শব্দটির কাছে, যার অর্থ নিয়ে তাফসীরকারেরা একমত হতে পারেননি।"
          },
          {
            "en": "The commentaries read here take hill in four ways. Some hear a permission: what you do in this city is lawful to you. Some hear an address: this is where you live. Some hear innocence: you carry no blame in it. And some hear a complaint about his opponents in Makkah: in a city where they will not even hunt, they count harming you as lawful. Ma'arif al-Qur'an ends its comment with al-Mazhari, who cites three possible meanings and says that all three are equally possible. What follows sets the readings side by side and does not pick a winner.",
            "bn": "এখানে দেখা তাফসীরগুলোতে হিল্ল শব্দের চারটি ব্যাখ্যা মেলে। কেউ এতে শোনেন অনুমতি: এ নগরে তুমি যা করবে, তা তোমার জন্য হালাল। কেউ শোনেন ঠিকানা: তুমি এখানেই থাকো। কেউ শোনেন নির্দোষিতা: এখানে তোমার ওপর কোনো দোষ নেই। আর কেউ শোনেন মক্কার বিরোধীদের বিরুদ্ধে অভিযোগ: যে নগরে তারা শিকার পর্যন্ত করে না, সেখানে তোমার ক্ষতি করাকে তারা হালাল ভাবে। মাআরিফুল কুরআন আলোচনা শেষ করে মাযহারীর কথা দিয়ে। তিনি তিনটি সম্ভাব্য অর্থ এনে বলেন, তিনটিই সমান সম্ভব। নিচে ব্যাখ্যাগুলো পাশাপাশি রাখা হলো, কোনোটিকে জয়ী ঘোষণা করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Beside Halal",
          "bn": "হালালের পাশের শব্দ"
        },
        "p": [
          {
            "en": "Before the meanings come the forms. At-Tabari lists them in pairs: a person is said to be hill and halal, and on the other side hirm and haram; there is muhill and there is muhrim, with the verbs ahlalna and ahramna. Al-Qurtubi cites the people of language for much the same list. In talk of the sanctuary, haram marks what is closed off and halal what is open. On this footing hill says the same as halal, and al-Baghawi explains it with that single word.",
            "bn": "অর্থের আগে শব্দের রূপগুলো দেখা যাক। তাবারী সেগুলো জোড়ায় জোড়ায় সাজান। কাউকে বলা হয় হিল্ল, বলা হয় হালাল। উল্টো দিকে আছে হিরম আর হারাম। আছে মুহিল্ল, আছে মুহরিম, সঙ্গে দুটি ক্রিয়া: আহলালনা ও আহরামনা। কুরতুবীও ভাষাবিদদের বরাতে প্রায় একই তালিকা দেন। মক্কার পবিত্র এলাকার আলোচনায় যা বন্ধ তা হারাম, যা খোলা তা হালাল। এই হিসাবে হিল্ল আর হালাল একই কথা। বাগাভী শব্দটির ব্যাখ্যাও দেন ওই একটি শব্দ দিয়েই: হালাল।"
          },
          {
            "en": "Ma'arif al-Qur'an sees a fork at the root. Hill may come from hulul, to reside in a place or to alight there, and then it means a dweller. Or it may come from hillah, a thing that is lawful to do, and then it speaks of permission. As-Sa'di does not define the word, yet his one remark on this verse uses the first noun. On 90:1 he had called Makkah the best of lands, and here he adds: especially at the time of the Messenger's ﷺ hulul, his dwelling, in it. By this account the letters allow both, and the verse adds nothing to decide between them.",
            "bn": "মাআরিফুল কুরআন শব্দের মূলেই দুটি পথ দেখে। হিল্ল আসতে পারে হুলূল থেকে, যার অর্থ কোথাও বাস করা বা এসে নামা। তখন হিল্ল মানে বাসিন্দা। আবার আসতে পারে হিল্লাহ থেকে, অর্থাৎ যে কাজ করা বৈধ। তখন কথাটা অনুমতির। সা'দী শব্দটির সংজ্ঞা দেন না। তবে এ আয়াতে তাঁর একমাত্র মন্তব্যে প্রথম শব্দটিই এসেছে। ৯০:১ আয়াতে মক্কাকে তিনি শ্রেষ্ঠ ভূমি বলেছিলেন, এখানে যোগ করেন: বিশেষ করে যখন সেখানে রাসূল ﷺ-এর হুলূল, মানে বসবাস, ছিল। এই হিসাবে অক্ষরগুলো দুই অর্থই মেনে নেয়, আর কোনটি নিতে হবে আয়াত তা আলাদা করে বলে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Open to Him Alone",
          "bn": "শুধু তাঁর জন্যই খোলা"
        },
        "p": [
          {
            "en": "The reading with the most names behind it is permission. At-Tabari explains: in this city you are halal, and what you do in it is left free to you. Mujahid, in one of several reports there, puts it as a matter of account: you will not be taken to task for what you did in it, and you are not bound in it as people are. Al-Baghawi says much the same. Ibn Kathir's English abridgement has Ibn 'Abbas (RA) say that fighting in it was permitted to him, and names Sa'id ibn Jubayr, as-Suddi, Ibn Zayd and others as saying something similar.",
            "bn": "সবচেয়ে বেশি নাম যে ব্যাখ্যার পেছনে, তা অনুমতি। তাবারী বলেন: এই নগরে তুমি হালাল, এখানে তুমি যা করবে তা তোমার জন্য উন্মুক্ত। সেখানে মুজাহিদের কয়েকটি বর্ণনা আছে, তার একটিতে কথাটা এসেছে হিসাবের ভাষায়: এখানে তুমি যা করেছ তার জন্য তোমাকে ধরা হবে না, আর এখানে মানুষের ওপর যে বাধা, তোমার ওপর তা নেই। বাগাভীর কথাও প্রায় একই। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণে ইবন আব্বাস (রাঃ) বলেন, সেখানে লড়াই তাঁর জন্য বৈধ। কাছাকাছি কথা এসেছে সাঈদ ইবন জুবাইর, সুদ্দী, ইবন যায়দ ও আরও কয়েকজনের নামে।"
          },
          {
            "en": "What stands out in these reports is how narrow the opening is. In at-Tabari, Ibn Zayd says nobody was hill in the city except the Prophet ﷺ; it was not lawful for anyone else there to fight in it. 'Ata' says Allah made Makkah sacred, and it was not made lawful to any prophet but yours, for an hour of a day. The commentaries tie this to the day Makkah was opened, and at-Tabari and al-Baghawi speak plainly of the killing and capture it covered. Those events belong to the history of that day and are not retold here.",
            "bn": "এসব বর্ণনায় যা চোখে পড়ে, তা হলো দরজাটা কত সরু। তাবারীতে ইবন যায়দ বলেন, নবী ﷺ ছাড়া সেখানে আর কেউ হিল্ল ছিল না। অন্য কারও জন্য সেখানে লড়াই করা হালাল ছিল না। আতা বলেন, আল্লাহ মক্কাকে হারাম করেছেন। তোমাদের নবী ছাড়া আর কোনো নবীর জন্য তা হালাল হয়নি, তাও দিনের অল্প কিছু সময়ের জন্য। তাফসীরগুলো এ কথাকে মক্কা বিজয়ের দিনের সঙ্গে জুড়ে দেয়। সেদিনের হত্যা ও বন্দি করার যে অনুমতি এর আওতায় ছিল, তাবারী ও বাগাভী তা সোজাসুজি বলেন। সেসব ঘটনা ওই দিনের ইতিহাসের অংশ, এখানে তার বর্ণনা দেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Future Told as Present",
          "bn": "ভবিষ্যতের কথা, বর্তমানের ভাষায়"
        },
        "p": [
          {
            "en": "There is a difficulty here, and al-Qurtubi meets it directly. The surah is Makkan by agreement and came before the city was opened. How then can it already say, you are hill? He answers that the words speak of the future, like 39:30, innaka mayyitun wa-innahum mayyitun, you are dead and they are dead, which was said of people still living. Arabic does this widely, he says: to someone you are promising honour and a gift, you say, you are honoured, you are given. Taking the words as a description of the present he calls impossible.",
            "bn": "এখানে একটা খটকা আছে, আর কুরতুবী সরাসরি তার জবাব দেন। সূরাটি সবার ঐকমত্যে মাক্কী, মক্কা বিজয়ের আগের। তাহলে তখনই কীভাবে বলা হলো, তুমি হিল্ল? তাঁর জবাব, কথাটা ভবিষ্যতের। যেমন ৩৯:৩০ আয়াতে আছে ইন্নাকা মাইয়িতুন ওয়া ইন্নাহুম মাইয়িতুন, তুমি মৃত আর তারাও মৃত। অথচ যাদের কথা বলা হচ্ছে, তারা তখনো বেঁচে। তিনি বলেন, আরবিতে এমন বলার চল ব্যাপক। কাউকে সম্মান আর উপহার দেওয়ার কথা দিলে আপনি বলেন, আপনি সম্মানিত, আপনি উপহার পেয়ে গেছেন। এ আয়াতকে বর্তমানের বর্ণনা ধরাকে তিনি অসম্ভব বলেন।"
          },
          {
            "en": "He adds a reason that goes beyond usage: this way of speaking is wide in the words of Allah, because with Him future states are like states that are present and seen. Al-Baghawi arrives at a promise from another side. When Allah swore by Makkah, that showed how great its worth is along with its sanctity, so He promised His Prophet ﷺ that He would make it lawful for him and open it at his hand. Ma'arif al-Qur'an, setting out this reading, says it may be a prophecy and points to the conquest of Makkah.",
            "bn": "এরপর তিনি এমন একটি কারণ দেন, যা ভাষার চল ছাড়িয়ে যায়। আল্লাহর কথায় এই ভঙ্গি ব্যাপক, কারণ ভবিষ্যতের অবস্থা তাঁর কাছে সামনে উপস্থিত, চোখে দেখা অবস্থার মতোই। বাগাভীও প্রতিশ্রুতির কথাই বলেন, তবে তিনি আসেন আরেক দিক থেকে। আল্লাহ মক্কার শপথ করেছেন, তাতে বোঝা গেল নগরটি যেমন হারাম, তেমনি তার মর্যাদাও বিরাট। তাই তিনি তাঁর নবী ﷺ-কে কথা দিলেন, নগরটি তাঁর জন্য হালাল করবেন আর তাঁর হাতেই তা খুলে দেবেন। এই ব্যাখ্যা বলতে গিয়ে মাআরিফুল কুরআন বলে, এটি ভবিষ্যদ্বাণী হতে পারে, আর দেখায় মক্কা বিজয়ের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Hour, Then Closed Again",
          "bn": "অল্প সময়, তারপর আবার বন্ধ"
        },
        "p": [
          {
            "en": "How long did the permission last? Al-Qurtubi relates the answer of Ibn 'Abbas (RA) through Abu Salih: the city was made lawful to him for an hour of a day, then it was closed over and made sacred until the Day of Resurrection, and that was the day Makkah was opened. Al-Hasan al-Basri, in Ibn Kathir, also says Allah made it lawful to him for an hour of a day. Ibn Kathir then points to the hadith that carries this meaning. One narration of it, al-Bukhari 1834, is described at 90:1; another comes from the day after the conquest.",
            "bn": "অনুমতিটা কতক্ষণ ছিল? কুরতুবী আবু সালিহের সূত্রে ইবন আব্বাস (রাঃ)-এর জবাব আনেন: নগরটি তাঁর জন্য হালাল করা হয়েছিল দিনের অল্প কিছু সময়ের জন্য। তারপর তা আবার বন্ধ করে কিয়ামত পর্যন্ত হারাম করে দেওয়া হলো। দিনটি ছিল মক্কা বিজয়ের দিন। ইবন কাসীরে হাসান বসরীও বলেন, আল্লাহ তা তাঁর জন্য হালাল করেছিলেন দিনের অল্প কিছু সময়ের জন্য। এরপর ইবন কাসীর সেই হাদীসের কথা আনেন, যাতে এই অর্থ আছে। তার একটি বর্ণনা, বুখারী ১৮৩৪, নিয়ে কথা হয়েছে ৯০:১ আয়াতের লেখায়। আরেকটি বর্ণনা বিজয়ের পরদিনের।"
          },
          {
            "en": "Abu Shurayh al-'Adawi (RA) reports the Prophet's ﷺ words from that day, in al-Bukhari, 1832. In substance: it was Allah, and not people, who made Makkah a sanctuary, so no one who believes in Allah and the Last Day may shed blood in it or cut down its trees. Should anyone argue from the Prophet's ﷺ own fighting there that fighting in it is allowed, he is to be told that Allah gave leave to His Messenger and gave him none. Even that leave was for a short part of one day, and the city's sanctity has come back as it was before.",
            "bn": "সেদিনের নবী ﷺ-এর কথা বর্ণনা করেন আবু শুরাইহ আদাবী (রাঃ), বুখারী ১৮৩২। সারকথা এই: মক্কাকে হারাম করেছেন আল্লাহ, মানুষ নয়। তাই আল্লাহ ও শেষ দিনে যার ঈমান আছে, তার জন্য সেখানে রক্ত ঝরানো বা সেখানকার গাছ কাটা বৈধ নয়। নবী ﷺ নিজে সেখানে লড়াই করেছেন, এই যুক্তিতে কেউ যদি বলে সেখানে লড়াই করা জায়েয, তাকে জানাতে হবে, আল্লাহ অনুমতি দিয়েছিলেন তাঁর রাসূলকে, তাকে দেননি। সেই অনুমতিও ছিল একটি দিনের অল্প কিছু সময়ের জন্য। তারপর নগরের পবিত্রতা আগের মতোই ফিরে এসেছে।"
          },
          {
            "en": "He then told those who were present to inform those who were absent. The hadith does not mention 90:2; it is Ibn Kathir who sets the two together, and he picks out the sentence about who was allowed and who was not. The Prophet ﷺ named the argument people might make, that he himself had fought there, and he supplied the reply. None of the commentaries read here reports a separate occasion on which this verse came down.",
            "bn": "এরপর তিনি বললেন, যারা উপস্থিত, তারা যেন অনুপস্থিতদের কাছে কথাটা পৌঁছে দেয়। হাদীসে ৯০:২ আয়াতের উল্লেখ নেই। দুটিকে পাশাপাশি রেখেছেন ইবন কাসীর, আর কাকে অনুমতি দেওয়া হয়েছে, কাকে হয়নি, সেই বাক্যটি তিনি আলাদা করে তুলে ধরেছেন। নবী ﷺ নিজে সেখানে লড়েছেন, কেউ এই যুক্তি তুলতে পারে। যুক্তিটা তিনি আগেই বলে দিয়েছেন, তার জবাবটাও দিয়ে গেছেন। এ আয়াত নাযিলের আলাদা কোনো উপলক্ষের কথা এখানে দেখা তাফসীরগুলোর কোনোটিতে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The One Who Lives There",
          "bn": "যিনি এই নগরেই থাকেন"
        },
        "p": [
          {
            "en": "The second reading needs no promise and no conquest: hill means a resident. Al-Qurtubi records it under the words it is said: you are staying in it, and it is your place. Al-Muyassar's comment on 90:1 looks ahead to this verse and speaks of what was made lawful to him; its comment on 90:2 says only, and you, O Prophet, are residing in this sacred city. Read so, the sentence describes the present, with him in the city as the surah came down there.",
            "bn": "দ্বিতীয় ব্যাখ্যায় প্রতিশ্রুতিও লাগে না, বিজয়ও লাগে না। হিল্ল মানে যিনি বাস করেন। কুরতুবী 'বলা হয়' কথাটি দিয়ে এটি আনেন: তুমি এখানে থাকছ, এটাই তোমার জায়গা। মুয়াসসার ৯০:১ আয়াতের ব্যাখ্যায় এ আয়াতের দিকে এগিয়ে যায়, আর বলে তাঁর জন্য যা হালাল করা হয়েছিল সেই কথা। ৯০:২ আয়াতের ব্যাখ্যায় সে শুধু বলে: আর তুমি, হে নবী, এই সম্মানিত নগরে বাস করছ। এভাবে পড়লে বাক্যটি বর্তমানেরই বর্ণনা। সূরাটি যখন মক্কায় নাযিল হচ্ছে, তিনি তখন সেখানেই।"
          },
          {
            "en": "What does residence add to an oath? For Ma'arif al-Qur'an, a great deal: the city is sacred in itself, and since the Prophet ﷺ is its inhabitant, that adds to its sanctity, honour and glory. The usual order is turned round. We expect a person to gain rank from a holy place; here a holy place gains honour from a person who lives in it. Another saying in al-Qurtubi, also without a name, is warmer still: you do good in it, and I am pleased with you in it.",
            "bn": "বাস করার কথাটা শপথে কী যোগ করে? মাআরিফুল কুরআনের মতে অনেক কিছু। নগরটি নিজেই সম্মানিত। তার ওপর নবী ﷺ সেখানকার বাসিন্দা, তাতে নগরের পবিত্রতা, সম্মান আর গৌরব আরও বেড়ে যায়। চেনা হিসাবটা এখানে উল্টে যায়। আমরা ভাবি, পবিত্র জায়গায় গিয়ে মানুষের মর্যাদা বাড়ে। এখানে একজন মানুষ থাকেন বলে পবিত্র জায়গার সম্মান বাড়ছে। কুরতুবীতে নাম ছাড়া আরেকটি কথা আছে, তা আরও আন্তরিক: তুমি এখানে ভালো কাজ করছ, আর এখানে আমি তোমার ওপর সন্তুষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "No Blame on Him There",
          "bn": "সেখানে তাঁর কোনো দোষ নেই"
        },
        "p": [
          {
            "en": "The third reading turns from place and permission to the man himself. Qatada, in two reports in at-Tabari, explains hill as clear of constraint and sin, and says: you are hill in it, you are no sinner. The phrase can lean on the first reading, since what is permitted brings no sin, and Ibn Kathir does name Qatada among those who spoke of permission too. It can also stand on its own, as a statement that he is blameless in that city.",
            "bn": "তৃতীয় ব্যাখ্যা জায়গা আর অনুমতি ছেড়ে তাকায় মানুষটির দিকে। তাবারীর দুটি বর্ণনায় কাতাদা হিল্ল শব্দের অর্থ বলেন সংকট ও গুনাহ থেকে মুক্ত। তিনি বলেন: তুমি এখানে হিল্ল, তুমি গুনাহগার নও। কথাটা প্রথম ব্যাখ্যার গায়ে হেলান দিতে পারে, কারণ যা বৈধ তাতে গুনাহ নেই। ইবন কাসীরও অনুমতির কথা যাঁরা বলেছেন, তাঁদের মধ্যে কাতাদার নাম রেখেছেন। আবার কথাটা একাই দাঁড়াতে পারে: এই নগরে তিনি নির্দোষ।"
          },
          {
            "en": "Al-Qurtubi relates a view that hears it as praise. You do not commit in this city what is unlawful for you to commit, because you know the right of this House, unlike the idolaters, who commit disbelief in Allah in it. He joins it to the oath: I swear by this great House whose sanctity you have known, for you live in it honouring it. On this view the verse is not about an exemption at all. A word that elsewhere means allowed here describes someone who keeps every limit.",
            "bn": "কুরতুবী এমন একটি মতও আনেন, যাতে কথাটা প্রশংসা। এই নগরে যা করা তোমার জন্য হারাম, তা তুমি করো না, কারণ এই ঘরের হক তুমি জানো। মুশরিকরা তেমন নয়, তারা এখানে বসেই আল্লাহর সঙ্গে কুফরি করে। এরপর তিনি একে শপথের সঙ্গে জোড়েন: আমি শপথ করছি এই মহান ঘরের, যার পবিত্রতা তুমি জেনেছ। তুমি তো এখানে থাকো একে সম্মান করেই। এই মতে আয়াতটি কোনো ছাড়ের কথাই নয়। যে শব্দ অন্য জায়গায় বোঝায় অনুমতি, এখানে তা এমন একজনের পরিচয়, যিনি প্রতিটি সীমা মেনে চলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Careful With Trees, Not Him",
          "bn": "গাছে সাবধান, তাঁর বেলায় নয়"
        },
        "p": [
          {
            "en": "The fourth reading hears a rebuke. Shurahbil ibn Sa'd, in al-Qurtubi, takes hill as lawful in the eyes of others: they hold it forbidden to kill game in Makkah or cut down a tree there, and with all this they hold it lawful to drive you out and to kill you. Al-Baghawi has it from him too, with the game alone. Ma'arif al-Qur'an explains it the same way: harming a living creature there was strictly forbidden even by the Makkans' own belief, yet they thought it lawful to harm him, even to kill him.",
            "bn": "চতুর্থ ব্যাখ্যায় শোনা যায় তিরস্কার। কুরতুবীর বর্ণনায় শুরাহবীল ইবন সা'দ হিল্ল শব্দকে নেন অন্যদের চোখে হালাল অর্থে। মক্কায় শিকার মারা বা গাছ কাটা তারা হারাম মানে, অথচ এত কিছুর পরও তোমাকে বের করে দেওয়া আর হত্যা করাকে হালাল ভাবে। বাগাভীও তাঁর থেকেই কথাটি এনেছেন, সেখানে শুধু শিকারের উল্লেখ। মাআরিফুল কুরআনও একইভাবে বোঝায়: মক্কাবাসীর নিজেদের বিশ্বাসেও সেখানে কোনো প্রাণীর ক্ষতি করা কঠোরভাবে নিষিদ্ধ ছিল, অথচ তাঁর ক্ষতি করা, এমনকি তাঁকে হত্যা করাও তারা হালাল মনে করত।"
          },
          {
            "en": "Killing him and driving him out are both named in 8:30, whose own article tells that story. What this reading adds is the contradiction. The rule was known and kept, down to the trees, while a person living under it was left outside its protection. The verse, read this way, describes certain opponents of the Prophet ﷺ in Makkah in his own time, and licenses nothing against any person or people, then or now. It does leave a question for the one reading: where am I exact about small things and careless about a human being?",
            "bn": "তাঁকে হত্যা করা আর বের করে দেওয়া, দুটোর কথাই আছে ৮:৩০ আয়াতে, আর সে কাহিনি সেই আয়াতের লেখায় বলা হয়েছে। এই ব্যাখ্যা যা যোগ করে, তা হলো স্ববিরোধ। নিয়মটা তাদের জানা ছিল, গাছের বেলায়ও তা মানা হতো। অথচ সেই নিয়মের ভেতরে বাস করা একজন মানুষ তার আশ্রয় পেলেন না। এভাবে পড়লে আয়াতটি নবী ﷺ-এর সময়ের মক্কার কিছু বিরোধীর বর্ণনা। তখনকার বা আজকের কোনো মানুষ বা জাতির বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। তবে পাঠকের জন্য একটা প্রশ্ন রেখে যায়: আমি কোথায় ছোট জিনিসে খুব কড়া, অথচ মানুষের বেলায় বেখেয়াল?"
          }
        ]
      },
      {
        "h": {
          "en": "An Exception, Not an Example",
          "bn": "ব্যতিক্রম, অনুসরণের নমুনা নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. Where the verse is read as permission, that permission had one holder and a limit of hours. Allah gave it to His Prophet ﷺ for part of one day, and then the city's sanctity stood as it had stood before. So the verse gives no one else, then or now, leave to fight or to harm anyone in Makkah or anywhere else, and it lends itself to no cause or quarrel of the present. Whoever argues from the Prophet's ﷺ own fighting there has had his answer since the day after the conquest.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটিকে যেখানে অনুমতি হিসেবে পড়া হয়, সেখানে অনুমতিটা ছিল একজনের, আর তার সীমা ছিল কয়েক ঘণ্টা। আল্লাহ তা দিয়েছিলেন তাঁর নবী ﷺ-কে, একটি দিনের এক অংশের জন্য। তারপর নগরের পবিত্রতা আগের মতোই বহাল হয়ে গেল। তাই এ আয়াত আর কাউকে, তখন হোক বা এখন, মক্কায় বা অন্য কোথাও লড়াই করার বা কারও ক্ষতি করার অনুমতি দেয় না। আজকের কোনো পক্ষ বা বিবাদের কাজেও একে লাগানো যায় না। সেখানে নবী ﷺ-এর নিজের লড়াইয়ের দোহাই যে দেবে, তার জবাব বিজয়ের পরদিনই দেওয়া হয়ে গেছে।"
          },
          {
            "en": "Each reading still leaves something to live by. If hill is a promise, Allah spoke of a day before it came, and it came. If it is residence, a place can be honoured by the way someone lives in it. If it is innocence, knowing what a place is owed shows in what one refuses to do there. If it is a rebuke, reverence for a place is hollow while people in it are not safe from us. The surah then goes on, by way of 90:3, to man created in toil in 90:4.",
            "bn": "তবু প্রতিটি ব্যাখ্যাই জীবনে কাজে লাগানোর মতো কিছু রেখে যায়। হিল্ল যদি প্রতিশ্রুতি হয়, তবে আল্লাহ একটি দিনের কথা তা আসার আগেই বলেছেন, আর সে দিন এসেছে। যদি এর অর্থ হয় বসবাস, তবে কেউ কীভাবে থাকেন, তা দিয়েও একটি জায়গার সম্মান বাড়ে। যদি হয় নির্দোষিতা, তবে জায়গার হক জানার প্রমাণ মেলে সেখানে মানুষ কী করতে রাজি হয় না, তাতে। আর যদি তিরস্কার হয়, তবে যেখানে মানুষ আমাদের হাত থেকে নিরাপদ নয়, সেখানে জায়গার প্রতি ভক্তি ফাঁপা। এরপর সূরা ৯০:৩ আয়াত হয়ে পৌঁছায় ৯০:৪ আয়াতে, কষ্টের মধ্যে সৃষ্ট মানুষের কথায়।"
          }
        ]
      }
    ]
  },
  "90:3": {
    "sections": [
      {
        "h": {
          "en": "A Father Without a Name",
          "bn": "নাম না বলা এক পিতা"
        },
        "p": [
          {
            "en": "Wa-walidin wa-ma walad: and by a father and what he begot. Three Arabic words, set inside a longer oath. 90:1 swears by the city. 90:2 speaks to the Prophet ﷺ about that same city. Here the oath passes from a place to people, and its answer comes in 90:4, on man created in hardship. Those verses have articles of their own. This article stays with a parent and a child whom the verse does not name, and with the people who tried to say who they are.",
            "bn": "ওয়া ওয়ালিদিন ওয়া মা ওয়ালাদ: শপথ এক পিতার, আর যা সে জন্ম দিয়েছে তার। আরবিতে শব্দ মাত্র তিনটি, আর তা এক লম্বা শপথের অংশ। ৯০:১ আয়াতে শপথ নগরের। ৯০:২ আয়াতে সেই নগর নিয়েই নবী ﷺ-কে সম্বোধন। এখানে শপথ জায়গা ছেড়ে মানুষের দিকে আসে। আর জবাব আসে ৯০:৪ আয়াতে, মানুষকে কষ্টের মধ্যে সৃষ্টি করার কথায়। ওই আয়াতগুলোর আলাদা লেখা আছে। এ লেখা থাকবে সেই পিতা আর সন্তানের কাছে, যাদের নাম আয়াত বলেনি, আর তাঁদের কাছে, যাঁরা সেই পরিচয় খুঁজেছেন।"
          },
          {
            "en": "At-Tabari first says what the words say: Allah swore by a father and by the child he begot. Then he reports that the interpreters differed over who is meant. Across the commentaries read here there are five answers: Adam (AS) and his children; Ibrahim (AS) and his; every father with every child; those who have children beside those who have none; and, offered only as a possibility, the Prophet ﷺ and his community. Part of the difference comes down to one tiny word, ma.",
            "bn": "তাবারী আগে শব্দগুলোর সোজা অর্থ বলেন: আল্লাহ শপথ করেছেন এক পিতার, আর যে সন্তান সে জন্ম দিয়েছে তার। তারপর জানান, কাদের কথা বলা হচ্ছে তা নিয়ে ব্যাখ্যাকারদের মত এক নয়। এখানে দেখা তাফসীরগুলোতে উত্তর মেলে পাঁচটি। আদম (আঃ) ও তাঁর সন্তানেরা। ইবরাহীম (আঃ) ও তাঁর সন্তানেরা। সব পিতা আর সব সন্তান। যার সন্তান আছে, আর তার পাশে যার নেই। আর শুধু সম্ভাবনা হিসেবে বলা একটি মত: নবী ﷺ ও তাঁর উম্মত। এই মতভেদের একটা অংশ দাঁড়িয়ে আছে ছোট্ট একটি শব্দের ওপর, মা।"
          }
        ]
      },
      {
        "h": {
          "en": "Adam and Everyone After Him",
          "bn": "আদম (আঃ) ও তাঁর পরের সবাই"
        },
        "p": [
          {
            "en": "The answer with the most names behind it is Adam (AS). At-Tabari carries it, with his chains, from Mujahid, Qatada, Abu Salih, ad-Dahhak and Sufyan: the father is Adam, and what he begot is his children. Al-Qurtubi's list adds al-Hasan. Ibn Kathir's is longer still, with Sa'id ibn Jubayr, as-Suddi, Khusayf and Shurahbil ibn Sa'd. Three brief commentaries mention nothing else. As-Sa'di writes only: Adam and his offspring. Al-Baghawi says the same, and al-Muyassar calls him the father of humankind.",
            "bn": "সবচেয়ে বেশি নাম যে উত্তরের পেছনে, তা আদম (আঃ)। তাবারী নিজের সনদে এটি আনেন মুজাহিদ, কাতাদা, আবু সালিহ, দাহহাক ও সুফিয়ান থেকে: পিতা হলেন আদম, আর যা জন্ম দিয়েছেন তা তাঁর সন্তানেরা। কুরতুবীর তালিকায় যোগ হয় হাসানের নাম। ইবন কাসীরের তালিকা আরও লম্বা। সেখানে আছেন সাঈদ ইবন জুবাইর, সুদ্দী, খুসাইফ ও শুরাহবীল ইবন সা'দও। সংক্ষিপ্ত তিনটি তাফসীরে এ ছাড়া অন্য কোনো মতই নেই। সা'দী শুধু লেখেন: আদম ও তাঁর বংশধর। বাগাভীর কথাও তাই। আর মুয়াসসার আদমকে বলে মানবজাতির পিতা।"
          },
          {
            "en": "Ma'arif al-Qur'an draws the line as far as it will go: his children \"from the inception of the world to the end of the world\". On this reading whoever recites the verse is also inside it. Al-Qurtubi records a narrower version with no name attached, that the oath is by Adam and the righteous among his descendants. The verse itself states no such condition. Whether words this general may be narrowed without a proof is a question at-Tabari takes up, and his answer comes further on.",
            "bn": "মাআরিফুল কুরআন এই ধারাকে টেনে নেয় শেষ সীমা পর্যন্ত: দুনিয়ার শুরু থেকে শেষ পর্যন্ত আদমের যত সন্তান, সবাই। এ ব্যাখ্যায় যে মানুষ আয়াতটি পড়ছে, সে নিজেও আয়াতের ভেতরে। কুরতুবী একটি সংকীর্ণ মতও আনেন, কারও নাম না বলে: শপথটি আদমের, আর তাঁর বংশধরদের মধ্যে যাঁরা নেককার তাঁদের। আয়াতে এমন কোনো শর্তের উল্লেখ নেই। এত ব্যাপক একটি কথাকে প্রমাণ ছাড়া সংকীর্ণ করা যায় কি না, সে প্রশ্ন তাবারী তুলেছেন। তাঁর জবাব আসছে একটু পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "From the Houses to the Householder",
          "bn": "ঘরবাড়ি থেকে ঘরের মানুষ"
        },
        "p": [
          {
            "en": "Why swear by these two, and why here? Ibn Kathir calls the view of Mujahid and those with him good and strong, and his reason is the order of the oaths. Allah had sworn by the Mother of Cities, which is dwellings. After it He swore by those who dwell in them: Adam, the father of mankind, and his children. First the place, then the people it is for. Read this way, 90:3 does not change the subject. It walks in through the gate that 90:1 opened.",
            "bn": "এই দুজনের শপথ কেন, আর এখানেই বা কেন? মুজাহিদ ও তাঁর সঙ্গীদের মতটিকে ইবন কাসীর বলেন সুন্দর ও শক্তিশালী। তাঁর যুক্তি শপথের ক্রম। আল্লাহ আগে শপথ করেছেন উম্মুল কুরার, অর্থাৎ বসতির। তারপর শপথ করেছেন সেখানে যে বাস করে তার: মানবজাতির পিতা আদম ও তাঁর সন্তানদের। আগে জায়গা, তারপর সেই মানুষ, যাদের জন্য জায়গা। এভাবে পড়লে ৯০:৩ আয়াতে প্রসঙ্গ বদলায় না। ৯০:১ যে দরজা খুলেছিল, এ আয়াত সেই দরজা দিয়েই ভেতরে ঢোকে।"
          },
          {
            "en": "Al-Qurtubi gives a different reason, drawn from what human beings are. Allah swore by them, he says, because they are the most wondrous thing He created on the face of the earth, for the clear expression, the speech and the planning found in them, and because the prophets and those who call to Allah are among them. Later this surah will itself point to a tongue and two lips, in 90:9. One reason follows the sequence of the verses and the other the nature of the creature, and a reader can hold both.",
            "bn": "কুরতুবীর কারণটি আলাদা। তিনি তাকান মানুষের নিজের দিকে। তাঁর কথায়, আল্লাহ মানুষের শপথ করেছেন, কারণ জমিনের বুকে তাঁর সৃষ্টির মধ্যে সবচেয়ে বিস্ময়কর মানুষই। তার মধ্যে আছে মনের ভাব খুলে বলার শক্তি, কথা আর পরিকল্পনা। আর নবীরা এবং আল্লাহর পথে যাঁরা ডাকেন, তাঁরাও মানুষেরই মধ্যে। একটু পরে এ সূরা নিজেই ৯০:৯ আয়াতে জিহ্বা আর দুই ঠোঁটের কথা তুলবে। একটি কারণ আসে আয়াতের ক্রম থেকে, অন্যটি মানুষের গড়ন থেকে। পাঠক দুটিকেই একসঙ্গে রাখতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Ibrahim and His Line",
          "bn": "ইবরাহীম (আঃ) ও তাঁর বংশ"
        },
        "p": [
          {
            "en": "Another group in at-Tabari has a single voice. Abu 'Imran al-Jawni was heard reciting the verse, and he said: Ibrahim and what he begot. Ibn Kathir records it too, noting that both at-Tabari and Ibn Abi Hatim transmit it. Al-Qurtubi then asks how far the word offspring reaches on this view. It may mean all the descendants of Ibrahim (AS), he says, or it may mean the Muslims among them. He leaves the two possibilities side by side.",
            "bn": "তাবারীর আরেকটি দলে কণ্ঠ মাত্র একজনের। আবু ইমরান আল-জাওনীকে আয়াতটি পড়তে শোনা গেছে, আর তিনি বলেছেন: ইবরাহীম, আর যাদের তিনি জন্ম দিয়েছেন। ইবন কাসীরও মতটি আনেন, আর জানান যে তাবারী ও ইবন আবী হাতিম দুজনেই এটি বর্ণনা করেছেন। কুরতুবী এরপর ভাবেন, এ মতে বংশধর কথাটি কতদূর যায়। হতে পারে ইবরাহীম (আঃ)-এর সব বংশধর, হতে পারে তাঁদের মধ্যে যাঁরা মুসলিম। দুটি সম্ভাবনাই তিনি পাশাপাশি রেখে দেন।"
          },
          {
            "en": "None of the commentaries read here says why Abu 'Imran thought of Ibrahim. What follows is our own observation, not theirs. The Qur'an ties him closely to this place. In 14:35 he prays for hadha al-balad, this city, the same phrase that closes 90:1 and 90:2, and in 14:37 he says that he has settled some of his offspring beside the sacred House. So his name sits easily in the surah. That shows the reading is fitting. It does not prove that he is the father meant.",
            "bn": "আবু ইমরানের মনে ইবরাহীম (আঃ)-এর কথা কেন এল, এখানে দেখা কোনো তাফসীর তা বলে না। এবার যা বলা হচ্ছে তা আমাদের নিজেদের লক্ষ করা কথা, তাঁদের নয়। কুরআন তাঁকে এই জায়গার সঙ্গে গভীরভাবে জুড়ে দিয়েছে। ১৪:৩৫ আয়াতে তিনি দোয়া করেন হাযাল বালাদ, এই নগরের জন্য। ঠিক এই কথাতেই ৯০:১ ও ৯০:২ শেষ হয়েছে। আর ১৪:৩৭ আয়াতে তিনি বলেন, পবিত্র ঘরের পাশে তিনি তাঁর বংশের কিছু মানুষকে বসিয়ে এসেছেন। তাই এ সূরায় তাঁর নাম সহজেই মানিয়ে যায়। এতে বোঝা যায় ব্যাখ্যাটি মানানসই। তবে আয়াতে তাঁকেই বোঝানো হয়েছে, এতে তা প্রমাণ হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "As General As He Made It",
          "bn": "যেমন ব্যাপক, তেমনই থাকুক"
        },
        "p": [
          {
            "en": "At-Tabari's own choice is the widest. The correct view, he says, is that Allah swore by every father and his child, because He spoke of every father and what he begot in general terms. No one may narrow that down without a proof that has to be accepted, whether a report or an argument from reason. Here, he says, there is no report that singles anyone out, and no such proof. So the wording stays as general as Allah made it.",
            "bn": "তাবারীর নিজের পছন্দ সবচেয়ে বিস্তৃত অর্থটি। তাঁর মতে সঠিক কথা হলো, আল্লাহ প্রত্যেক পিতা ও তার সন্তানের শপথ করেছেন, কারণ তিনি কথাটা বলেছেন সব পিতা আর তাদের সন্তানদের জন্য ব্যাপকভাবে। মেনে নিতেই হয় এমন প্রমাণ ছাড়া একে সংকীর্ণ করা চলে না, সে প্রমাণ কোনো বর্ণনা হোক বা যুক্তি। আর তিনি বলেন, এখানে কাউকে আলাদা করে দেখানোর মতো বর্ণনা নেই, তেমন কোনো প্রমাণও নেই। তাই আল্লাহ কথাটা যত ব্যাপক রেখেছেন, তা তত ব্যাপকই থাকবে।"
          },
          {
            "en": "Al-Qurtubi gives this view to 'Atiyyah al-'Awfi, and says its sense is also related from Ibn 'Abbas (RA); at-Tabari has a chain in which Ibn 'Abbas says simply, he is the father and his child. Ibn Kathir, after praising the reading about Adam, says that the general one is possible too. So Ibn Kathir leans on the order of the oaths, and at-Tabari on the breadth of the words. This article does not choose between them. Adam and Ibrahim were both fathers, and the wide reading has room for both.",
            "bn": "কুরতুবী এ মতটি দেন আতিয়্যা আল-আওফীর নামে। বলেন, একই অর্থের কথা ইবন আব্বাস (রাঃ) থেকেও বর্ণিত। তাবারীর একটি সনদে ইবন আব্বাসের কথাটা একেবারে সাদামাটা: তা হলো পিতা আর তার সন্তান। আদমকে নিয়ে মতটির প্রশংসা করার পর ইবন কাসীরও বলেন, ব্যাপক অর্থটিও সম্ভব। অর্থাৎ ইবন কাসীর ভর দেন শপথের ক্রমের ওপর, আর তাবারী শব্দের ব্যাপকতার ওপর। এ লেখা কোনো একটিকে বেছে নেয় না। আদম ও ইবরাহীম (আঃ) দুজনেই তো পিতা ছিলেন, ব্যাপক অর্থে দুজনেরই জায়গা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Letters, Three Jobs",
          "bn": "দুই অক্ষরের তিন রকম কাজ"
        },
        "p": [
          {
            "en": "Arabic ma usually means what, and a child is a who. Al-Qurtubi answers with al-Farra': ma can serve for people. He compares 4:3, ma taba lakum, such women as please you, and 92:3, wa-ma khalaqa adh-dhakara wal-untha, where it refers to Allah, the Creator of the male and the female. On this footing ma walad is simply whom he begot. That is how the readings about Adam, Ibrahim and every father all take it. The reflection on 92:3 follows this use of ma further.",
            "bn": "আরবিতে মা বলতে সাধারণত বোঝায় যা, অথচ সন্তান তো মানুষ, তার জন্য চাই যে বা যাকে। কুরতুবী জবাব দেন ফাররার কথা দিয়ে: মানুষের বেলায়ও মা চলে। উদাহরণ ৪:৩ আয়াতের মা তাবা লাকুম, যে নারীরা তোমাদের ভালো লাগে। আরেকটি ৯২:৩ আয়াতের ওয়া মা খালাকায যাকারা ওয়াল উনসা, যেখানে উদ্দেশ্য আল্লাহ নিজে, নর ও নারীর স্রষ্টা। এই হিসাবে মা ওয়ালাদ মানে সোজাসুজি যাকে সে জন্ম দিয়েছে। আদম, ইবরাহীম কিংবা সব পিতা, এই তিন ব্যাখ্যাতেই শব্দটি এভাবে নেওয়া হয়েছে। মা শব্দের এ ব্যবহার নিয়ে আরও কথা আছে ৯২:৩ আয়াতের লেখায়।"
          },
          {
            "en": "Al-Qurtubi records two more possibilities. In one, ma joins the verb after it to make a verbal noun, as in 91:5, wa-s-sama'i wa-ma banaha. The sense is then a father and his begetting, so the oath falls on the father and on the coming of the child. In the other, ma means not. The same two words, ma walad, then say the opposite: one who has not begotten. That reading has early names behind it, and it deserves a section to itself.",
            "bn": "কুরতুবী আরও দুটি সম্ভাবনা আনেন। একটিতে মা তার পরের ক্রিয়ার সঙ্গে মিলে কাজের নাম হয়ে যায়, যেমন ৯১:৫ আয়াতের ওয়াস সামাই ওয়া মা বানাহা। তখন অর্থ দাঁড়ায় পিতা ও তার জন্মদান। শপথ তখন পিতার, আর সন্তান আসার ঘটনাটির। অন্যটিতে মা মানে না। সেই একই দুই শব্দ, মা ওয়ালাদ, তখন বলে উল্টো কথা: যে জন্ম দেয়নি। এ ব্যাখ্যার পেছনে প্রথম যুগের কয়েকজনের নাম আছে, তাই এর জন্য আলাদা জায়গা দরকার।"
          }
        ]
      },
      {
        "h": {
          "en": "The One With No Child",
          "bn": "যার কোলে সন্তান নেই"
        },
        "p": [
          {
            "en": "At-Tabari reports through 'Ikrimah that Ibn 'Abbas (RA) said: the father is he who begets, and ma walad is the 'aqir, the person to whom no child is born. A second chain words it as the 'aqir and the woman who gives birth, and 'Ikrimah's own words are the same. Ibn Kathir also has a version from 'Ikrimah with the two roles exchanged. Al-Qurtubi adds the name of Sa'id ibn Jubayr, whom Ibn Kathir lists under the reading about Adam.",
            "bn": "তাবারী ইকরিমার সূত্রে ইবন আব্বাস (রাঃ)-এর কথা আনেন: পিতা সে, যে জন্ম দেয়। আর মা ওয়ালাদ হলো আকির, মানে যে মানুষের ঘরে সন্তান জন্মায় না। আরেকটি সনদে কথাটা এসেছে এভাবে: আকির, আর যে নারী জন্ম দেয়। ইকরিমার নিজের কথাও হুবহু তাই। ইবন কাসীরের কাছে ইকরিমার আরেকটি বর্ণনা আছে, যেখানে দুজনের জায়গা অদলবদল হয়ে গেছে। কুরতুবী এ মতে সাঈদ ইবন জুবাইরের নামও যোগ করেন, যদিও ইবন কাসীর তাঁকে রাখেন আদমকে নিয়ে মতটির তালিকায়।"
          },
          {
            "en": "Al-Qurtubi calls this reading far-fetched. It works only if a missing word is supplied, he says, so that the phrase becomes and a father and the one who did not beget, and the grammarians of Basra do not allow that. The reason he gives is one of grammar. What the report preserves is still worth hearing: as it is told from Ibn 'Abbas (RA), one oath of Allah holds the person who has children and the person who has none, side by side. Nothing in the report's words places either above the other.",
            "bn": "কুরতুবীর চোখে এ ব্যাখ্যা দূরের। তিনি বলেন, একটি উহ্য শব্দ ধরে না নিলে এটি দাঁড়ায় না। তখন বাক্যটা হতে হয়: এক পিতা, আর সে যে জন্ম দেয়নি। বসরার ব্যাকরণবিদেরা এভাবে শব্দ উহ্য রাখা মানেন না। যে কারণ তিনি দেন, তা ব্যাকরণের। তবু বর্ণনাটি যা ধরে রেখেছে, তা শোনার মতো। ইবন আব্বাস (রাঃ) থেকে যেভাবে কথাটা এসেছে, তাতে আল্লাহর একই শপথে পাশাপাশি আছে যার সন্তান আছে সে, আর যার নেই সেও। বর্ণনার কোনো শব্দ একজনকে অন্যজনের ওপরে রাখে না।"
          },
          {
            "en": "Anyone for whom this verse touches a sore place may note that on every wide reading they are already in it, as somebody's child. The reflection on 42:50 shows that childlessness is a portion and not a verdict. A narration in Abu Dawud (4970), which does not mention this verse, is tender here. 'A'ishah (RA) said that all her fellow-wives had a kunyah, a name as mother of someone. The Prophet ﷺ told her to take hers from 'Abdullah (RA), her sister's son, whom he called her son. Abu Dawud gives no grading there.",
            "bn": "এ আয়াত যাঁর মনের কোনো ব্যথার জায়গা ছুঁয়ে যায়, তিনি খেয়াল করতে পারেন: ব্যাপক অর্থগুলোর প্রতিটিতে তিনি আগে থেকেই আছেন, কারও সন্তান হিসেবে। সন্তান না থাকা আল্লাহর এক বণ্টন, কারও ওপর রায় নয়, ৪২:৫০ আয়াতের লেখায় তা দেখানো হয়েছে। আবু দাউদের (৪৯৭০) একটি বর্ণনা এখানে মন ছুঁয়ে যায়, যদিও তাতে এ আয়াতের উল্লেখ নেই। আয়েশা (রাঃ) বললেন, নবী ﷺ-এর অন্য স্ত্রীদের সবার কুনিয়াত আছে, মানে অমুকের মা বলে একটি ডাকনাম। নবী ﷺ তাঁকে বললেন বোনের ছেলে আবদুল্লাহ (রাঃ)-এর নামে কুনিয়াত নিতে, আর আবদুল্লাহকে বললেন আয়েশারই ছেলে। আবু দাউদ সেখানে কোনো মান উল্লেখ করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "As a Father Teaches",
          "bn": "পিতা যেভাবে শেখান"
        },
        "p": [
          {
            "en": "Al-Qurtubi ends with a suggestion from al-Mawardi. The father may be the Prophet ﷺ, since he was mentioned just before, and what he begot may be his community. Allah would then have sworn by him and his community after swearing by his city, to honour him all the more. Al-Mawardi puts it forward as something the words could bear, and none of the other commentaries read here mentions it. His support is a saying in which the Prophet ﷺ compares himself to a father.",
            "bn": "কুরতুবী আলোচনা শেষ করেন মাওয়ার্দীর একটি প্রস্তাব দিয়ে। পিতা হতে পারেন নবী ﷺ, কারণ ঠিক আগেই তাঁর কথা এসেছে। আর যা জন্ম দিয়েছেন তা হতে পারে তাঁর উম্মত। তাহলে আল্লাহ তাঁর নগরের শপথ করার পর তাঁর নিজের ও তাঁর উম্মতের শপথ করেছেন, তাঁর সম্মান আরও বাড়িয়ে দিতে। মাওয়ার্দী একে বলেন শব্দগুলোর একটি সম্ভাব্য অর্থ। এখানে দেখা অন্য কোনো তাফসীরে এ মত নেই। তাঁর ভরসা একটি হাদীস, যেখানে নবী ﷺ নিজেকে পিতার সঙ্গে তুলনা করেছেন।"
          },
          {
            "en": "That saying is in an-Nasa'i (40) and Abu Dawud (8), both from Abu Hurayrah (RA), and al-Qurtubi gives it in the wording found in Abu Dawud. In it the Prophet ﷺ tells those he is teaching that he is to them as a father is. He then goes straight on to the manners of relieving oneself, such as not facing the qiblah there. Al-Mawardi's point rests only on the comparison with a father. Neither collector gives a grading there, and the hadith does not mention this verse; al-Mawardi brought the two together.",
            "bn": "হাদীসটি আছে নাসাঈ (৪০) ও আবু দাউদে (৮), দুই জায়গাতেই আবু হুরায়রা (রাঃ) থেকে। কুরতুবী যে শব্দে এটি এনেছেন, তা আবু দাউদের বর্ণনার শব্দ। সেখানে নবী ﷺ যাঁদের শেখাচ্ছেন তাঁদের বলেন, তিনি তাঁদের কাছে পিতার মতো। তারপর সোজা চলে যান প্রাকৃতিক প্রয়োজন সারার আদবে, যেমন সে সময় কিবলার দিকে মুখ না করা। মাওয়ার্দীর কথাটি দাঁড়িয়ে আছে শুধু পিতার সঙ্গে ওই তুলনার ওপর। দুই সংকলকের কেউই সেখানে কোনো মান উল্লেখ করেননি। হাদীসটিতে এ আয়াতের কথাও নেই, দুটিকে পাশাপাশি এনেছেন মাওয়ার্দী।"
          },
          {
            "en": "The likeness needs its limit. In 33:40 the Qur'an says that Muhammad ﷺ is not the father of any of your men, so what the hadith describes is the care of a father and not a tie of blood. It also shows what that care looks like. He teaches grown people about the most private and ordinary of needs, and he does not treat the subject as beneath him. Whatever one makes of al-Mawardi's suggestion, that is a picture of fatherhood any parent or teacher can learn from.",
            "bn": "তুলনাটির একটা সীমাও আছে। ৩৩:৪০ আয়াতে কুরআন বলে, মুহাম্মাদ ﷺ তোমাদের কোনো পুরুষের পিতা নন। তাই হাদীসে যা আছে তা পিতার যত্নের কথা, রক্তের সম্পর্কের নয়। সেই যত্ন দেখতে কেমন, হাদীসটি তাও দেখায়। বড় মানুষদের তিনি শেখাচ্ছেন সবচেয়ে একান্ত, সবচেয়ে সাধারণ প্রয়োজনের কথা। বিষয়টিকে তিনি নিজের জন্য ছোট মনে করছেন না। মাওয়ার্দীর মতটি কেউ নিক বা না নিক, পিতৃত্বের এই ছবি থেকে যেকোনো মা-বাবা বা শিক্ষক শিখতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What a Birth Leads Into",
          "bn": "জন্মের পরে যে পথ"
        },
        "p": [
          {
            "en": "Every reading leads to the same answer: We have certainly created man in hardship. Parent and child are where that hardship is first met. On 90:4 Ibn Kathir passes on a remark of Mujahid, who cites 46:15, on the mother who bears her child with hardship and gives birth to him with hardship. So the surah swears by the pair before it speaks of the toil they share. That link is ours to notice, and the article on 90:4 takes up the toil itself.",
            "bn": "যে ব্যাখ্যাই নেওয়া হোক, সব কটি গিয়ে পৌঁছায় একই জবাবে: নিশ্চয়ই আমি মানুষকে সৃষ্টি করেছি কষ্টের মধ্যে। সেই কষ্টের সঙ্গে প্রথম দেখা হয় মা-বাবা আর সন্তানের ঘরেই। ৯০:৪ আয়াতে ইবন কাসীর মুজাহিদের একটি কথা আনেন। মুজাহিদ সেখানে ৪৬:১৫ আয়াত টানেন, যেখানে মা কষ্ট করে সন্তানকে গর্ভে ধরেন আর কষ্ট করেই জন্ম দেন। অর্থাৎ যে কষ্ট দুজনে ভাগ করে নেয়, তার কথা বলার আগেই সূরা দুজনের শপথ করেছে। এই যোগসূত্র আমাদের নিজেদের লক্ষ করা। কষ্টের আলোচনাটা আছে ৯০:৪ আয়াতের লেখায়।"
          },
          {
            "en": "The verse leaves the father unnamed, and that is a lesson in itself. It gives no one a lineage to boast of, and no licence to belittle a person for their family, for a parent they never knew, or for having no child. Some readers carry gratitude into this verse and some carry grief, and it has room for both. What can be done today is small: make a du'a for those you came from, and do one kind thing for someone younger who is learning from you.",
            "bn": "আয়াতটি পিতার নাম বলেনি, আর সেটাই এক শিক্ষা। বংশ নিয়ে গর্ব করার কিছু এখানে কারও হাতে তুলে দেওয়া হয়নি। কারও পরিবার দেখে, কেউ মা-বাবাকে কখনো চিনতে পারেনি বলে, কিংবা কারও সন্তান নেই বলে তাকে ছোট করার অনুমতিও এ আয়াত দেয় না। কেউ এ আয়াতের কাছে আসেন কৃতজ্ঞতা নিয়ে, কেউ আসেন দুঃখ নিয়ে। এখানে দুজনেরই জায়গা আছে। আজ করার মতো কাজ ছোট: যাঁদের থেকে এসেছেন তাঁদের জন্য দোয়া করুন, আর বয়সে ছোট যে মানুষটি আপনাকে দেখে শিখছে, তার জন্য একটা ভালো কাজ করুন।"
          }
        ]
      }
    ]
  },
  "90:4": {
    "sections": [
      {
        "h": {
          "en": "The Oath and Its Answer",
          "bn": "শপথ ও তার জবাব"
        },
        "p": [
          {
            "en": "Laqad khalaqna al-insana fi kabad: We have certainly created man in hardship. Five Arabic words carry the weight of the oaths before them. 90:1 swears by this city, 90:2 tells the Prophet ﷺ that he is hill in it, and 90:3 swears by a father and what he begot. The Muyassar names the city as Makkah, the sacred land, and the father as Adam (AS), the father of humankind, with the offspring descended from him.",
            "bn": "লাকাদ খালাকনাল ইনসানা ফী কাবাদ: আমি মানুষকে সৃষ্টি করেছি কষ্টের মধ্যে। আরবিতে মাত্র পাঁচটি শব্দ, অথচ আগের সব শপথের ভার এদের ওপর। ৯০:১ আয়াতে শপথ এই নগরের। ৯০:২ আয়াতে নবী ﷺ-কে বলা হয়েছে, তিনি এই নগরে 'হিল'। ৯০:৩ আয়াতে শপথ জন্মদাতার, আর সে যা জন্ম দিয়েছে তার। মুয়াসসার জানায়, নগরটি মক্কা, সম্মানিত ভূমি। আর জন্মদাতা হলেন মানবজাতির পিতা আদম (আঃ), সঙ্গে তাঁর থেকে আসা বংশধরেরা।"
          },
          {
            "en": "Then laqad arrives, and at-Tabari says plainly that this is the answer to the oath, carrying a line from Qatadah to the same effect: here the oath falls. Al-Qurtubi agrees that the oath ends here and this is its reply, adding that Allah swears by whatever He wills of His creation in order to magnify it. A sacred city and a human lineage are called as witnesses, and what they witness to concerns every human being born: the conditions in which he was made.",
            "bn": "এরপর আসে 'লাকাদ'। তাবারী সোজাসুজি বলেন, এটাই শপথের জবাব। কাতাদা থেকেও তিনি একই কথা আনেন: শপথ এসে পড়েছে এখানেই। কুরতুবীও বলেন, শপথ এখানে শেষ আর এটাই তার জবাব। তিনি যোগ করেন, আল্লাহ তাঁর সৃষ্টির যেটির ইচ্ছা শপথ করেন, তাকে মর্যাদা দিতে। তাহলে সাক্ষী হিসেবে ডাকা হলো একটি পবিত্র নগর আর একটি মানববংশকে। আর তাদের সাক্ষ্য যে কথার ওপর, তা জন্ম নেওয়া প্রত্যেক মানুষের ব্যাপারে: কোন অবস্থার ভেতরে তাকে গড়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Found Only Here",
          "bn": "কুরআনে একবারই আসা শব্দ"
        },
        "p": [
          {
            "en": "Kabad appears in the Qur'an in this verse alone; no other verse uses the word or its verb. Al-Qurtubi says its root sense is severity, and his examples are of thickening. Milk is said to takabbada when it thickens and curdles. The liver, al-kabid, takes its name from the same root, he says, because it is blood that has thickened and set hard. And an Arab says kabadtu hadha al-amr, I grappled with this matter, when he has suffered its harshness. The word is physical before it is moral.",
            "bn": "'কাবাদ' শব্দটি কুরআনে শুধু এই আয়াতেই আছে। অন্য কোনো আয়াতে শব্দটি বা এর ক্রিয়ারূপ আসেনি। কুরতুবী বলেন, এর মূল অর্থ কাঠিন্য, আর তাঁর উদাহরণগুলো সবই ঘন হয়ে যাওয়ার। দুধ জমে গাঢ় হলে আরবরা বলে 'তাকাব্বাদাল লাবান'। কলিজার নাম 'কাবিদ'-ও এই ধাতু থেকে, কারণ তাঁর ভাষায় কলিজা হলো রক্ত, যা ঘন হয়ে শক্ত হয়ে গেছে। কেউ কোনো কাজের কঠোরতা সয়ে গেলে বলে 'কাবাদতু হাযাল আমর', এ কাজের সঙ্গে আমি যুঝেছি। নৈতিক অর্থে যাওয়ার আগে শব্দটি তাই শরীরের ভাষা।"
          },
          {
            "en": "At-Tabari and al-Qurtubi both bring the same line of Labid ibn Rabi'ah as evidence: O eye, why did you not weep for Arbad, when we stood and the disputants stood in kabad. A note in at-Tabari's printed text explains that Labid was mourning his brother Arbad. The picture is of men on their feet in a hard dispute, holding their ground under strain. That sense is the one at-Tabari finally chooses, and Labid's line is his reason: it is what the word is known to mean in the speech of the Arabs.",
            "bn": "তাবারী ও কুরতুবী দুজনেই প্রমাণ হিসেবে আনেন লাবীদ ইবন রাবীআর কবিতার একই চরণ: হে চোখ, আরবাদের জন্য তুমি কাঁদলে না কেন, যখন আমরা দাঁড়িয়েছিলাম আর প্রতিপক্ষরাও দাঁড়িয়েছিল 'কাবাদে'। তাবারীর মুদ্রিত পাঠের এক টীকা জানায়, লাবীদ এখানে ভাই আরবাদের জন্য শোক করছিলেন। ছবিটা কঠিন বিবাদের মুখে পায়ের ওপর দাঁড়িয়ে থাকা মানুষের, চাপের মধ্যেও যারা জায়গা ছাড়ছে না। এই অর্থটাই তাবারী শেষে বেছে নেন। তাঁর যুক্তি এই চরণ: আরবদের ভাষায় শব্দটির পরিচিত অর্থ এটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Toil From the Womb Onward",
          "bn": "মায়ের গর্ভ থেকেই শ্রম"
        },
        "p": [
          {
            "en": "At-Tabari opens the disagreement with the reading most commentators hold: Allah created the son of Adam in hardship, weariness and toil. He gives it from Ibn 'Abbas (RA) as fi nasab, in toil; from al-Hasan and 'Ikrimah as in hardship; and from Qatadah as created in strain, so that you never meet the son of Adam except grappling with the affairs of this world and the next. Al-Baghawi carries the same lines from Ibn 'Abbas, al-Hasan and Qatadah.",
            "bn": "মতভেদের আলোচনা তাবারী শুরু করেন সেই ব্যাখ্যা দিয়ে, যা বেশির ভাগ মুফাসসিরের: আল্লাহ আদমসন্তানকে সৃষ্টি করেছেন কাঠিন্য, ক্লান্তি আর পরিশ্রমের ভেতরে। ইবন আব্বাস (রাঃ) থেকে তিনি আনেন 'ফী নাসাব', মানে পরিশ্রমে। হাসান ও ইকরিমা থেকে আনেন: কাঠিন্যে। আর কাতাদা থেকে: তাকে সৃষ্টি করা হয়েছে কষ্টের মধ্যে, তাই আদমসন্তানকে যখনই দেখবেন, দেখবেন দুনিয়া আর আখিরাতের কাজ নিয়ে যুঝছে। বাগাভীও ইবন আব্বাস (রাঃ), হাসান ও কাতাদা থেকে একই কথাগুলো আনেন।"
          },
          {
            "en": "Others spell out where the hardship lies. Sa'id ibn Jubayr, in Ibn Kathir, says hardship and the search for a living. Ibn 'Abbas, in the report through 'Ata' that al-Baghawi gives, lists the hardship of being carried, born, nursed and weaned, of earning, living and dying; Mujahid in at-Tabari names the pain of teeth coming through. Mujahid in Ibn Kathir goes further back: a drop, a clot, a lump of flesh, labouring in his very formation. He links it to 46:15, where the mother carries him with hardship and delivers him with hardship.",
            "bn": "অন্যরা খুলে বলেন কষ্টটা কোথায় কোথায়। ইবন কাসীরের বর্ণনায় সাঈদ ইবন জুবাইর বলেন: কাঠিন্য আর রুজির খোঁজ। আতার সূত্রে ইবন আব্বাস (রাঃ)-এর যে বর্ণনা বাগাভী আনেন, তাতে তালিকাটা এমন: পেটে বহন হওয়া, জন্ম, দুধ খাওয়া আর দুধ ছাড়ার কষ্ট, তারপর রোজগার, জীবন আর মৃত্যুর কষ্ট। তাবারীর বর্ণনায় মুজাহিদ বলেন দাঁত ওঠার যন্ত্রণার কথা। ইবন কাসীরের বর্ণনায় মুজাহিদ আরও পেছনে যান: শুক্রবিন্দু, জমাট রক্ত, মাংসপিণ্ড; গঠনের ভেতরেই সে কষ্ট সইছে। তিনি একে মেলান ৪৬:১৫ আয়াতের সঙ্গে, যেখানে মা তাকে গর্ভে বহন করে কষ্টে আর প্রসব করে কষ্টে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Lifetime in One List",
          "bn": "এক তালিকায় গোটা জীবন"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives this reading its fullest form in a passage he credits to our scholars. The first thing a person grapples with is the cutting of his cord; then he is swaddled and bound and grapples with the tightness; then with nursing, which if he missed he would perish; then with his teeth coming through and his tongue learning to move; then with weaning, which they call harder than a slap; then with circumcision, aches and sorrows; then with the teacher's severity and the tutor's discipline.",
            "bn": "এই ব্যাখ্যার সবচেয়ে বিস্তারিত রূপ পাওয়া যায় কুরতুবীর এক অনুচ্ছেদে, যা তিনি 'আমাদের আলেমগণ'-এর কথা বলে উল্লেখ করেন। মানুষের প্রথম কষ্ট নাড়ি কাটা। তারপর তাকে কাপড়ে পেঁচিয়ে বাঁধা হয়, আর সে সয় সেই আঁটসাঁট বাঁধন। তারপর দুধ খাওয়ার কষ্ট, যা না পেলে সে বাঁচত না। তারপর দাঁত গজানো আর জিভ নাড়তে শেখা। তারপর দুধ ছাড়ানো, যাকে তাঁরা চড় খাওয়ার চেয়েও কঠিন বলেন। তারপর খতনা, ব্যথা আর দুঃখ। তারপর শিক্ষকের কড়া শাসন আর আদব শেখানো উস্তাদের নিয়মকানুন।"
          },
          {
            "en": "Then come marriage and its haste, children, servants and dependants, houses and their building, then old age, weak knees and feet, headaches, toothache, sore eyes, the gloom of debt, and trials in wealth and person. No day passes without its hardship. Then death after all of it, the questioning of the angel, the squeeze and darkness of the grave, the raising and the presentation before Allah, until he settles in the Garden or the Fire. Al-Qurtubi says these afflictions are too many to count.",
            "bn": "এরপর আসে বিয়ের ব্যস্ততা আর তার তাড়া, সন্তান, চাকর-বাকর আর পোষ্যদের ভার, ঘরবাড়ি বানানোর ঝামেলা। তারপর বার্ধক্য, দুর্বল হাঁটু আর পা, মাথাব্যথা, দাঁতের ব্যথা, চোখের অসুখ, ঋণের দুশ্চিন্তা, আর সম্পদ ও জীবনের নানা পরীক্ষা। এমন কোনো দিন যায় না, যাতে কষ্ট নেই। সবকিছুর পরে মৃত্যু, ফেরেশতার প্রশ্ন, কবরের চাপ ও অন্ধকার। তারপর পুনরুত্থান আর আল্লাহর সামনে হাজির হওয়া, যতক্ষণ না জান্নাত বা জাহান্নামে তার শেষ ঠিকানা হয়। কুরতুবী বলেন, এসব বিপদ গুনে শেষ করা যায় না।"
          },
          {
            "en": "He draws a conclusion: had the matter been left to man, he would never have chosen these hardships, so they show that he has a Creator who arranged his affairs and decreed these conditions, and he should obey His command. Ma'arif al-Qur'an repeats the argument, citing al-Qurtubi. Al-Qurtubi and al-Baghawi both quote Yaman as well: Allah created no creature that grapples with what the son of Adam grapples with, and with that he is the weakest of creation. At-Tabari has a similar line from al-Hasan.",
            "bn": "এ থেকে কুরতুবী একটি সিদ্ধান্ত টানেন। ব্যাপারটা মানুষের হাতে থাকলে সে কখনো এসব কষ্ট বেছে নিত না। কাজেই এগুলো প্রমাণ করে, তার একজন স্রষ্টা আছেন, যিনি তার সব কিছু সাজিয়েছেন আর এই অবস্থাগুলো তার জন্য নির্ধারণ করেছেন। তাই তাঁর হুকুম মেনে চলা উচিত। মাআরিফুল কুরআন কুরতুবীর নাম নিয়ে একই যুক্তি দেয়। কুরতুবী ও বাগাভী দুজনেই ইয়ামানের কথাও আনেন: আদমসন্তান যত কষ্টের সঙ্গে যোঝে, আল্লাহ এমন আর কোনো সৃষ্টি বানাননি, অথচ সে-ই সবচেয়ে দুর্বল সৃষ্টি। তাবারী হাসান থেকে কাছাকাছি একটি কথা আনেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Upright From the Start",
          "bn": "শুরু থেকেই সোজা দেহ"
        },
        "p": [
          {
            "en": "The second reading takes kabad as posture. At-Tabari records it as the view that man was created upright and even in stature. He gives it from Ibn 'Abbas (RA), in a report that says in uprightness and then adds: and it is said, in hardship. He gives it from 'Ikrimah, in uprightness, meaning of stature; from Ibrahim, upright; from 'Abdullah ibn Shaddad, even in stature; from Abu Salih, standing; and from ad-Dahhak, created upright on two legs, no beast created in his form.",
            "bn": "দ্বিতীয় ব্যাখ্যায় 'কাবাদ' মানে দেহের ভঙ্গি। তাবারী মতটি লেখেন এভাবে: মানুষকে সৃষ্টি করা হয়েছে সোজা দাঁড়ানো, সুষম গড়নে। ইবন আব্বাস (রাঃ)-এর একটি বর্ণনায় আছে 'সোজা হয়ে থাকায়', তারপর যোগ করা: আবার বলা হয়, কাঠিন্যে। ইকরিমা বলেন, সোজা হয়ে থাকা, মানে দেহের উচ্চতায়। ইবরাহীম বলেন, সোজা দাঁড়ানো। আবদুল্লাহ ইবন শাদ্দাদ বলেন, সুষম গড়নের। আবু সালিহ বলেন, দাঁড়ানো। আর যাহহাক বলেন, দুই পায়ে সোজা করে সৃষ্টি, কোনো জন্তুকে তার গড়নে বানানো হয়নি।"
          },
          {
            "en": "Ibn Kathir reports the same reading from Ibn Mas'ud (RA), Ibn 'Abbas, 'Ikrimah, Mujahid, Ibrahim an-Nakha'i, Khaythamah and ad-Dahhak, and notes that Ibn 'Abbas, in one report, adds: in his mother's womb. Kabad on this view means evenness and straightness. Ibn Kathir sets the verse beside 82:6 and 82:7, on the Lord who created you, proportioned you and balanced you, and beside 95:4: We have certainly created man in the best of forms. Al-Baghawi adds that every other creature walks bent over.",
            "bn": "ইবন কাসীর একই ব্যাখ্যা আনেন ইবন মাসউদ (রাঃ), ইবন আব্বাস (রাঃ), ইকরিমা, মুজাহিদ, ইবরাহীম নাখঈ, খাইসামা ও যাহহাক থেকে। তিনি জানান, ইবন আব্বাস (রাঃ)-এর এক বর্ণনায় বাড়তি আছে: মায়ের পেটে। এ মতে 'কাবাদ' মানে সমতা আর সোজা থাকা। ইবন কাসীর আয়াতটিকে রাখেন ৮২:৬ ও ৮২:৭ আয়াতের পাশে, যেখানে সেই রবের কথা, যিনি তোমাকে সৃষ্টি করেছেন, ঠিকঠাক করেছেন, সুষম করেছেন। আর রাখেন ৯৫:৪ আয়াতের পাশে: আমি মানুষকে সৃষ্টি করেছি সর্বোত্তম গড়নে। বাগাভী যোগ করেন, অন্য সব সৃষ্টি চলে ঝুঁকে।"
          },
          {
            "en": "Al-Qurtubi calls this reading a favour shown to man in his making. Citing an-Nakha'i, Mujahid and others, he says that Allah made no animal in its mother's womb except lying face down, apart from the son of Adam, who is upright; Ibn Kaysan adds that his head is raised until, when Allah permits his birth, it turns towards his mother's feet. Ibn Kathir records Abu Ja'far al-Baqir asking a man of the Ansar about the verse; he answered, in his standing and his evenness, and al-Baqir did not object.",
            "bn": "কুরতুবী এই ব্যাখ্যাকে বলেন সৃষ্টির ক্ষেত্রে মানুষের প্রতি এক অনুগ্রহ। নাখঈ, মুজাহিদ ও অন্যদের মত হিসেবে তিনি বলেন, আল্লাহ মায়ের পেটে প্রতিটি প্রাণীকে রেখেছেন উপুড় করে, শুধু আদমসন্তান ছাড়া; সে থাকে সোজা হয়ে। ইবন কাইসান যোগ করেন, পেটে তার মাথা থাকে ওপরের দিকে, তারপর আল্লাহ যখন জন্মের অনুমতি দেন, মাথা ঘুরে যায় মায়ের পায়ের দিকে। ইবন কাসীর আরও আনেন, আবু জাফর বাকির এক আনসারিকে আয়াতটির অর্থ জিজ্ঞেস করেছিলেন। তিনি বললেন, তার দাঁড়ানো আর সুষম গড়নে। বাকির আপত্তি করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Weighing the Readings",
          "bn": "ব্যাখ্যাগুলোর মাপজোখ"
        },
        "p": [
          {
            "en": "Lesser readings are recorded. Ibn Zayd, in at-Tabari and Ibn Kathir, takes kabad of the sky: in Ibn Kathir's wording, Adam was created in the sky, and that was called kabad. Muqatil, in al-Baghawi, says in strength. Al-Qurtubi carries from al-Hasan a reading that touches every life: man grapples with gratitude in ease and with patience in hardship, because he is never free of one or the other, a line al-Qurtubi says was also related from Ibn 'Umar (RA).",
            "bn": "আরও কিছু কম প্রচলিত ব্যাখ্যাও লেখা আছে। তাবারী ও ইবন কাসীরের বর্ণনায় ইবন যায়দ 'কাবাদ'-কে আকাশের সঙ্গে যুক্ত করেন। ইবন কাসীরের ভাষায়: আদমকে সৃষ্টি করা হয়েছিল আকাশে, আর সেটাকেই বলা হয়েছে 'কাবাদ'। বাগাভীর বর্ণনায় মুকাতিল বলেন, শক্তিতে। কুরতুবী হাসান থেকে এমন একটি ব্যাখ্যা আনেন, যা প্রতিটি জীবনকে ছুঁয়ে যায়। সুখের দিনে মানুষ যোঝে শোকর নিয়ে, দুঃখের দিনে সবর নিয়ে, কারণ এ দুটির কোনো একটি থেকে সে কখনো খালি থাকে না। কুরতুবী বলেন, কথাটি ইবন উমার (রাঃ) থেকেও বর্ণিত।"
          },
          {
            "en": "At-Tabari weighs the readings and chooses: the most correct is that man was created to grapple with affairs and labour at them, so fi kabad means in hardship, because that is the known meaning of kabad in Arab speech, as Labid's line shows. Ibn Kathir reports that choice from him. Yet at-Tabari records the reading of upright stature in full, and it goes back to some of the same early names, Ibn 'Abbas, 'Ikrimah and Mujahid among them. The two readings stand side by side.",
            "bn": "তাবারী ব্যাখ্যাগুলো মেপে দেখে একটিকে বেছে নেন। তাঁর মতে সবচেয়ে সঠিক কথা হলো, মানুষকে সৃষ্টি করা হয়েছে নানা কাজের সঙ্গে যুঝতে আর খাটতে, তাই 'ফী কাবাদ' মানে কাঠিন্যে। কারণ আরবদের ভাষায় 'কাবাদ'-এর পরিচিত অর্থ এটাই, লাবীদের চরণ তার সাক্ষী। ইবন কাসীর তাঁর এই পছন্দের কথা উল্লেখ করেন। তবু সোজা দেহের ব্যাখ্যাটিও তাবারী পুরোটা লিখে রাখেন, আর সেটিও একই পূর্বসূরিদের কয়েকজনের কাছে ফেরে, যেমন ইবন আব্বাস (রাঃ), ইকরিমা ও মুজাহিদ। দুটি ব্যাখ্যাই তাই পাশাপাশি দাঁড়িয়ে থাকে।"
          },
          {
            "en": "As-Sa'di does not choose. The verse may mean the hardships man grapples with in this world, in the barzakh and on the day the witnesses stand, so that he ought to strive for deeds that relieve him of them and bring him lasting joy, or else he will grapple with severe punishment forever. Or it may mean that We created man in the best stature, able to do strenuous work, yet he did not thank Allah for it, grew insolent in his health, and thought his power would last.",
            "bn": "সা'দী কোনোটিকে বেছে নেন না। তাঁর মতে আয়াতের অর্থ হতে পারে সেই সব কষ্ট, যার সঙ্গে মানুষ যোঝে দুনিয়ায়, বারযাখে আর সাক্ষীরা যেদিন দাঁড়াবে সেদিন। তাই তার উচিত এমন আমলের চেষ্টা করা, যা তাকে এসব থেকে রেহাই দেবে আর স্থায়ী আনন্দ এনে দেবে। নইলে চিরকাল তাকে কঠিন আজাবের সঙ্গে যুঝতে হবে। আবার অর্থ হতে পারে: আমি মানুষকে বানিয়েছি সবচেয়ে সুন্দর গড়নে, কঠিন কাজ করার সামর্থ্য দিয়ে। তবু সে এর জন্য আল্লাহর শোকর করেনি, সুস্থতায় উদ্ধত হয়েছে, আর ভেবেছে তার ক্ষমতা চিরকাল থাকবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Man Proud of His Grip",
          "bn": "নিজের শক্তিতে মুগ্ধ মানুষ"
        },
        "p": [
          {
            "en": "Some commentators carry a report about whom the passage concerns. Al-Qurtubi gives it from al-Kalbi: a man of Banu Jumah called Abu al-Ashaddayn would stand on a hide from 'Ukaz and say that whoever moved him off it could have such and such; ten men would pull until the hide tore, and his feet stayed put. He was an enemy of the Prophet ﷺ, and 90:5 came down about him, meaning his strength. Al-Baghawi gives the report after Muqatil's reading and names him Usayd ibn Kaladah al-Jumahi.",
            "bn": "কিছু তাফসীরে একটি বর্ণনা আছে, এই আয়াতগুলো কাকে নিয়ে। কুরতুবী কালবী থেকে আনেন: বনু জুমাহের আবুল আশাদ্দাইন নামে এক লোক উকাযের চামড়া পায়ের নিচে বিছিয়ে বলত, যে আমাকে এর ওপর থেকে সরাতে পারবে, সে এত এত পাবে। ১০ জন মিলে টানত, চামড়া ছিঁড়ে যেত, কিন্তু তার পা নড়ত না। সে ছিল নবী ﷺ-এর শত্রু, আর তার শক্তি নিয়েই ৯০:৫ আয়াত নাজিল হয়েছে। বাগাভী মুকাতিলের ব্যাখ্যার পরে বর্ণনাটি আনেন এবং লোকটির নাম বলেন উসাইদ ইবন কালাদা আল-জুমাহী।"
          },
          {
            "en": "Al-Qurtubi adds that this is also reported from Ibn 'Abbas, with fi kabad meaning strong of build, for the man was among the strongest of Quraysh. These are reports from al-Kalbi and Muqatil, ungraded in the texts fetched, and al-Qurtubi himself first takes al-insan as the son of Adam in general. Whoever the man was, the verse describes what the text describes, one man's boast and its answer, and licenses nothing against any living person or community. No fetched commentary attaches a hadith of the Prophet ﷺ to this verse.",
            "bn": "কুরতুবী যোগ করেন, কথাটি ইবন আব্বাস (রাঃ) থেকেও বর্ণিত, আর তাতে 'ফী কাবাদ' মানে মজবুত গড়নের, কারণ লোকটি ছিল কুরাইশের সবচেয়ে শক্তিশালীদের একজন। এগুলো কালবী ও মুকাতিলের বর্ণনা, আর সংগৃহীত তাফসীরগুলো এদের মান যাচাই করে দেয়নি। কুরতুবী নিজেও প্রথমে 'আল-ইনসান' বলতে সাধারণভাবে আদমসন্তানকেই বোঝেন। লোকটি যে-ই হোক, আয়াত যা বর্ণনা করে কেবল তা-ই বর্ণনা করে: এক লোকের বড়াই আর তার জবাব। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। সংগৃহীত কোনো তাফসীর এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস জুড়ে দেয়নি।"
          },
          {
            "en": "What the verses do is turn the question on the reader. Al-Hasan, in Ibn Kathir, explains 90:5 as thinking no one can take his wealth; Qatadah, as thinking he will never be asked how he earned it and how he spent it. 90:6 has him say he spent wealth in abundance, and Mujahid reads 90:7 as: does he think Allah does not see him?",
            "bn": "আয়াতগুলো আসলে প্রশ্নটা ঘুরিয়ে দেয় পাঠকের দিকে। ইবন কাসীরের বর্ণনায় হাসান ৯০:৫ আয়াতের ব্যাখ্যা দেন এভাবে: সে ভাবে, কেউ তার সম্পদ কেড়ে নিতে পারবে না। কাতাদার ব্যাখ্যা: সে ভাবে, কীভাবে কামাল আর কীভাবে খরচ করল, সে প্রশ্ন তাকে কেউ করবে না। ৯০:৬ আয়াতে তার মুখে কথা: আমি প্রচুর সম্পদ উড়িয়েছি। আর মুজাহিদ ৯০:৭ আয়াত পড়েন এভাবে: সে কি ভাবে, আল্লাহ তাকে দেখেন না?"
          }
        ]
      },
      {
        "h": {
          "en": "Two Eyes and a Climb",
          "bn": "দুই চোখ আর এক চড়াই"
        },
        "p": [
          {
            "en": "Then the reply turns from his boast to what he was given. Ibn Kathir reads 90:8 and 90:9 as an inventory of gifts: two eyes to see with; a tongue to speak with and express what is inside him; two lips to help him speak and eat, and to beautify his face. 90:10 adds the two ways he was shown, which Ibn Kathir gives from Ibn Mas'ud (RA) as good and evil, setting it beside 76:2 and 76:3: We created man to test him, made him hearing and seeing, and showed him the way.",
            "bn": "এরপর জবাবটা তার বড়াই ছেড়ে চলে যায় তাকে কী দেওয়া হয়েছে সেদিকে। ইবন কাসীর ৯০:৮ ও ৯০:৯ আয়াতকে পড়েন দানের এক তালিকা হিসেবে। দুটি চোখ, যা দিয়ে সে দেখে। একটি জিভ, যা দিয়ে সে কথা বলে আর মনের ভেতরের কথা প্রকাশ করে। দুটি ঠোঁট, যা কথা বলতে আর খেতে সাহায্য করে, চেহারাকেও সুন্দর করে। ৯০:১০ আয়াতে যোগ হয় দেখানো দুটি পথ। ইবন কাসীর ইবন মাসউদ (রাঃ) থেকে আনেন, পথ দুটি ভালো আর মন্দ, আর একে রাখেন ৭৬:২ ও ৭৬:৩ আয়াতের পাশে: পরীক্ষার জন্য মানুষকে সৃষ্টি করে তাকে শোনার আর দেখার শক্তি দেওয়া হয়েছে, পথও দেখানো হয়েছে।"
          },
          {
            "en": "The steep pass follows. 90:11 says he did not attempt it, and 90:12 to 90:16 name it: freeing a neck in 90:13, then feeding on a day of hunger an orphan near of kin, in 90:15, or a needy person in the dust. 90:17 adds being among those who believe and urge one another to patience and to mercy. Those verses have articles of their own; here it is enough to see that the climb is also kabad, only chosen.",
            "bn": "এরপর আসে দুর্গম গিরিপথের কথা। ৯০:১১ আয়াত বলে, সে সেই পথে পা বাড়ায়নি। ৯০:১২ থেকে ৯০:১৬ আয়াত পথটির পরিচয় দেয়। ৯০:১৩ আয়াতে একটি গর্দান মুক্ত করা। তারপর ক্ষুধার দিনে খাবার দেওয়া, ৯০:১৫ আয়াতে আত্মীয় এতিমকে, অথবা ধুলোয় পড়ে থাকা মিসকিনকে। ৯০:১৭ আয়াত যোগ করে, সঙ্গে হতে হবে তাদের একজন, যারা ঈমান এনেছে আর একে অন্যকে সবর ও দয়ার উপদেশ দেয়। ওই আয়াতগুলো নিয়ে আলাদা লেখা আছে। এখানে এটুকু দেখাই যথেষ্ট যে চড়াইটাও 'কাবাদ', তফাত শুধু এই যে সেটা বেছে নিতে হয়।"
          },
          {
            "en": "Read with all its commentators, the verse closes one question and opens another. Whether toil comes is settled; on the majority reading it starts in the womb and runs past the grave. On the other reading the upright frame is itself a gift that asks for thanks. Either way, as as-Sa'di puts it, the sensible course is to spend the strain on deeds that bring lasting relief. The man of 90:6 spent his on boasting. The verses after him name what the same effort can buy instead.",
            "bn": "সব মুফাসসিরের কথা মিলিয়ে পড়লে আয়াতটি একটি প্রশ্নের মীমাংসা করে আর আরেকটি প্রশ্ন সামনে আনে। কষ্ট আসবে কি না, সে প্রশ্ন মিটে গেছে। বেশির ভাগের ব্যাখ্যায় তা শুরু হয় মায়ের পেটে, আর চলে কবর পেরিয়েও। অন্য ব্যাখ্যায় সোজা দেহটাই এক দান, যা শোকর চায়। যে ব্যাখ্যাই নিন, সা'দীর কথামতো বুদ্ধিমানের কাজ হলো এই খাটুনিকে এমন আমলে খরচ করা, যা স্থায়ী স্বস্তি আনে। ৯০:৬ আয়াতের লোকটি তার খাটুনি খরচ করেছে বড়াইয়ে। তার পরের আয়াতগুলো জানিয়ে দেয়, একই পরিশ্রম দিয়ে এর বদলে কী কেনা যায়।"
          }
        ]
      }
    ]
  },
  "90:6": {
    "sections": [
      {
        "h": {
          "en": "Four Words of Pride",
          "bn": "চার শব্দের অহংকার"
        },
        "p": [
          {
            "en": "Yaqulu ahlaktu malan lubada: he says, I have spent wealth in abundance. The verse is four Arabic words, and it stands between two questions that both open with a-yahsabu, does he think. In 90:5 the question is whether he thinks no one has power over him; in 90:7, whether he thinks no one has seen him. The boast is placed inside that frame, so the reader meets the claim already surrounded by its answer, before the man has finished making it.",
            "bn": "ইয়াকূলু আহলাকতু মালান লুবাদা: সে বলে, আমি প্রচুর সম্পদ খরচ করেছি। আরবিতে আয়াতটি মাত্র চারটি শব্দের। এর দুই পাশে দুটি প্রশ্ন, দুটোরই শুরু আ-ইয়াহসাবু দিয়ে, অর্থাৎ সে কি মনে করে। ৯০:৫ আয়াতে প্রশ্ন, সে কি ভাবে তার উপর কারও ক্ষমতা নেই। ৯০:৭ আয়াতে প্রশ্ন, সে কি ভাবে কেউ তাকে দেখেনি। বড়াইটা বসানো হয়েছে এই দুই প্রশ্নের ফ্রেমের ভেতরে। ফলে পাঠক দাবিটা শোনার সময়েই দেখতে পান, জবাব তাকে চারদিক থেকে ঘিরে আছে।"
          },
          {
            "en": "Al-Muyassar names the tone in a single word: he says it mutabahiyan, boasting, I spent much wealth. It then runs straight on into the next verse: does he think, in this deed of his, that Allah, Mighty and Majestic, does not see him and will not hold him to account for the small and the great? Ibn Kathir glosses the verse with a wider subject: the son of Adam says, I spent much wealth. The boast belongs to one man, and its shape to anyone who treats spending as a trophy.",
            "bn": "মুয়াসসার এক শব্দে সুরটা ধরিয়ে দেয়: সে বলে মুতাবাহিয়ান, অর্থাৎ বড়াই করে, আমি অনেক সম্পদ খরচ করেছি। তারপর সোজা চলে যায় পরের আয়াতে: সে কি তার এই কাজে মনে করে যে মহাপরাক্রমশালী আল্লাহ তাকে দেখছেন না, ছোট-বড় কোনো কিছুর হিসাব তার কাছ থেকে নেবেন না? ইবন কাসীর আয়াতের কর্তাকে আরও বড় করে দেখেন: আদম সন্তান বলে, আমি অনেক সম্পদ খরচ করেছি। বড়াইটা একজন মানুষের, কিন্তু এর ধাঁচ তাদের সবার, যারা খরচকে ট্রফির মতো সাজিয়ে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Heaped Until It Clings",
          "bn": "স্তূপ জমে লেপ্টে আছে"
        },
        "p": [
          {
            "en": "At-Tabari explains lubad from its root. It is a form from at-talabbud, he says, which means what is much, piled one part on another, and he gives the verb behind it: labida bil-ard yalbudu, said of a thing when it sticks to the ground. The picture is of wealth so heaped that its layers press together and cling. He then says that the people of interpretation said the same as he did, and lists them with their chains of narration.",
            "bn": "তাবারী লুবাদ শব্দটি বোঝান তার মূল থেকে। তাঁর মতে এটি এসেছে আত-তালাব্বুদ থেকে, যার অর্থ প্রচুর, একটার উপর আরেকটা চাপানো। শব্দের পেছনের ক্রিয়াটাও তিনি দেখান: লাবিদা বিল-আরদি ইয়ালবুদু, কোনো কিছু মাটির সঙ্গে সেঁটে গেলে এ কথা বলা হয়। ছবিটা এমন সম্পদের, যা এত স্তূপ হয়ে জমেছে যে স্তরগুলো একটার সঙ্গে আরেকটা চেপে লেগে আছে। এরপর তাবারী বলেন, তাফসীরের আলেমরাও তাঁর মতোই বলেছেন, আর বর্ণনার সূত্রসহ তাঁদের নাম একে একে উল্লেখ করেন।"
          },
          {
            "en": "In the reports he gives, Ibn 'Abbas says that by al-lubad is meant much wealth. Mujahid, through Ibn Abi Najih by more than one route, says simply: much. Qatadah, in two chains, says the same, and Ibn Zayd defines al-lubad as al-kathir, the abundant. Ibn Kathir names Mujahid, al-Hasan, Qatadah, as-Suddi and others for the meaning much. On the sense of the word the early reports do not divide. They agree that lubad speaks of quantity.",
            "bn": "তাবারীর উদ্ধৃত বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, লুবাদ মানে প্রচুর সম্পদ। ইবন আবী নাজীহের মাধ্যমে একাধিক সূত্রে মুজাহিদের কথা ছোট্ট: প্রচুর। দুই সূত্রে কাতাদাও একই কথা বলেন। ইবন যায়দ লুবাদের সংজ্ঞা দেন আল-কাসীর, অর্থাৎ যা অঢেল। ইবন কাসীর প্রচুর অর্থের পক্ষে নাম নেন মুজাহিদ, হাসান, কাতাদা, সুদ্দী ও আরও কয়েকজনের। শব্দের অর্থ নিয়ে প্রথম যুগের বর্ণনাগুলোতে কোনো মতভেদ নেই। সবাই একমত, লুবাদ পরিমাণের কথা বলে।"
          },
          {
            "en": "The later commentators add texture without changing the sense. Al-Qurtubi gives kathiran mujtami'an, much and gathered together. As-Sa'di gives much, some of it on top of some. Al-Baghawi gives much, some on some, from at-talbid. Every one of these pictures is a pile, not a stream: wealth imagined as a mass that can be pointed at and admired. That is the image the boaster chooses for himself, and it is the image the verses around him take apart.",
            "bn": "পরের যুগের তাফসীরকারেরা অর্থ না বদলে ছবিটায় আরও রং দেন। কুরতুবী বলেন কাসীরান মুজতামিআন, প্রচুর এবং একত্রে জমানো। সা'দী বলেন, প্রচুর, এক অংশ আরেক অংশের উপরে। বাগাভী বলেন, প্রচুর, একটার উপর আরেকটা, আত-তালবীদ থেকে। প্রতিটি ছবিই স্তূপের, প্রবাহের নয়। সম্পদকে ভাবা হচ্ছে এমন এক পিণ্ড হিসেবে, যার দিকে আঙুল তুলে দেখানো যায়, তারিফ কুড়ানো যায়। বড়াইকারী নিজের জন্য এই ছবিটাই বেছে নেয়। আর আশপাশের আয়াতগুলো ঠিক এই ছবিটাই ভেঙে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Lubad or Lubbad",
          "bn": "লুবাদ, না লুব্বাদ"
        },
        "p": [
          {
            "en": "The word was recited in two ways. At-Tabari reports that the general body of the readers of the great cities recited lubadan, with the ba light, while Abu Ja'far recited lubbadan, with the ba doubled. At-Tabari then states his own choice: the correct reading is the light reading, because the authoritative consensus, ijma' al-hujja, stands behind it. That is his judgement, given as his and in a single sentence, and it is reported here as his.",
            "bn": "শব্দটি দুইভাবে পড়া হয়েছে। তাবারী জানান, বড় বড় নগরের কারীদের অধিকাংশ পড়েছেন লুবাদান, বা হরফে তাশদীদ ছাড়া। আর আবু জা'ফর পড়েছেন লুব্বাদান, বা হরফে তাশদীদ দিয়ে। এরপর তাবারী নিজের পছন্দ জানান: সঠিক পাঠ তাশদীদ ছাড়া, কারণ নির্ভরযোগ্য ইজমা, ইজমাউল হুজ্জাহ, এর পক্ষে। এটি তাবারীর নিজের রায়। তিনি তা দিয়েছেন এক বাক্যে, আর এখানেও তা তাঁর রায় হিসেবেই উল্লেখ করা হলো।"
          },
          {
            "en": "Al-Baghawi reports the same two readings and explains the grammar of each, without ranking them. Abu Ja'far's lubbad, he says, is the plural of labid, on the pattern of raki' and rukka'. The others read it light as the plural of lubdah, and it was also said to be a singular, like qutham and hutam. Plural or singular, light or doubled, the meaning the commentators give does not move: a great deal, heaped together. The difference is over the form of the word, not over what the man claimed.",
            "bn": "বাগাভী একই দুই পাঠ উল্লেখ করেন এবং কোনোটাকে এগিয়ে না রেখে দুটোর ব্যাকরণ ব্যাখ্যা করেন। তাঁর মতে আবু জা'ফরের লুব্বাদ হলো লাবিদের বহুবচন, যেমন রাকি' থেকে রুক্কা'। অন্যরা তাশদীদ ছাড়া পড়েছেন লুবদার বহুবচন হিসেবে। আবার কারও মতে এটি একবচন, কুসাম ও হুতামের মতো। বহুবচন হোক বা একবচন, তাশদীদসহ হোক বা ছাড়া, তাফসীরকারদের দেওয়া অর্থ একই থাকে: অনেক, একত্রে স্তূপ করা। মতভেদ শব্দের গড়ন নিয়ে, লোকটির দাবি নিয়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Spending Called Ruin",
          "bn": "খরচের নাম যখন ধ্বংস"
        },
        "p": [
          {
            "en": "Ahlaktu is literally I made it perish, from the same root as halak, ruin. The commentators gloss it plainly. Al-Qurtubi: ahlaktu means anfaqtu, I spent. Al-Baghawi: ya'ni anfaqtu, that is, I spent. Ibn Kathir has the son of Adam say anfaqtu, and al-Muyassar likewise gives anfaqtu. So the sense is settled: he is talking about spending. The question left over is why the verse reports his spending with a word whose first meaning is destruction.",
            "bn": "আহলাকতু শব্দের আক্ষরিক অর্থ, আমি ধ্বংস করে দিয়েছি। ধ্বংস অর্থের হালাক শব্দটিও একই মূল থেকে। তাফসীরকারেরা অবশ্য সোজা অর্থই দেন। কুরতুবী বলেন, আহলাকতু মানে আনফাকতু, আমি খরচ করেছি। বাগাভীও বলেন, অর্থাৎ আমি খরচ করেছি। ইবন কাসীরের ভাষ্যে আদম সন্তান বলে আনফাকতু, আর মুয়াসসারও একই শব্দ দেয়। তাই অর্থ নিয়ে সংশয় নেই, লোকটি খরচের কথাই বলছে। প্রশ্ন থাকে একটাই: তার খরচের কথা আয়াত কেন এমন শব্দে বলল, যার প্রথম অর্থ ধ্বংস?"
          },
          {
            "en": "As-Sa'di answers that question. Allah, he says, called spending on desires and on sins an ihlak, a destroying, because the spender gets no benefit from what he spent. Nothing comes back to him from it except regret, loss, weariness and want. It is not like whoever spends seeking Allah's pleasure in the way of good, for that person has traded with Allah and gained many times over what he spent. On this reading the word carries a verdict inside the boast.",
            "bn": "সা'দী এ প্রশ্নের জবাব দেন। তিনি বলেন, প্রবৃত্তির চাহিদা আর গুনাহের পেছনে খরচকে আল্লাহ ইহলাক, অর্থাৎ ধ্বংস নাম দিয়েছেন। কারণ খরচকারী যা খরচ করল তা থেকে কোনো উপকার পায় না। আফসোস, ক্ষতি, ক্লান্তি আর অভাব ছাড়া কিছুই তার কাছে ফিরে আসে না। আল্লাহর সন্তুষ্টির জন্য কল্যাণের পথে যে খরচ করে, তার ব্যাপার আলাদা। সে আল্লাহর সঙ্গে ব্যবসা করেছে, আর খরচের বহু গুণ লাভ করেছে। এই পাঠে বড়াইয়ের শব্দটার ভেতরেই রায় লুকিয়ে আছে।"
          },
          {
            "en": "Read this way, the man's sentence turns against him as he speaks it. He means to say how much he gave out; the verb he is given says how much he lost. As-Sa'di's contrast is not between spending and hoarding but between two destinations for the same money, one that consumes it and one that multiplies it. This verse names only the first. The surah names the second a few verses later, when it describes the steep pass as freeing a neck and feeding on a day of hunger (90:13 and 90:14).",
            "bn": "এভাবে পড়লে লোকটির কথাই উল্টো তার বিপক্ষে দাঁড়ায়। সে বোঝাতে চায় কত কিছু সে বিলিয়েছে, অথচ তার মুখে বসানো ক্রিয়াটি বলে, কত কিছু সে হারিয়েছে। সা'দীর তুলনা খরচ আর জমিয়ে রাখার মধ্যে নয়। তুলনা একই টাকার দুই গন্তব্যের মধ্যে: একটি তাকে গিলে খায়, অন্যটি তাকে বহু গুণ করে। এই আয়াত শুধু প্রথমটির কথা বলে। দ্বিতীয়টির নাম সূরাটি দেয় কয়েক আয়াত পরে, যখন দুর্গম গিরিপথের পরিচয় দেয় দাস মুক্ত করা আর ক্ষুধার দিনে খাবার দেওয়া বলে (৯০:১৩ ও ৯০:১৪)।"
          }
        ]
      },
      {
        "h": {
          "en": "Spent Against the Messenger",
          "bn": "রাসূলের বিরুদ্ধে ঢালা সম্পদ"
        },
        "p": [
          {
            "en": "Two commentators say what the money went on. At-Tabari: this strong, hardy man says, I destroyed much wealth in enmity to Muhammad ﷺ and spent it on that; and he is lying in what he says. Al-Baghawi likewise places the spending fi 'adawat Muhammad ﷺ, in enmity to Muhammad. At-Tabari's addition is pointed: the boast is not only vain but false. He does not specify which part was false, the sum or the spending itself, and nothing should be added to what he says.",
            "bn": "টাকাগুলো কোন খাতে গিয়েছিল, দুজন তাফসীরকার তা বলেন। তাবারী বলেন, এই শক্তপোক্ত লোকটি বলে, মুহাম্মাদ ﷺ-এর সঙ্গে শত্রুতায় আমি অনেক সম্পদ ধ্বংস করেছি, সে পথে তা খরচ করেছি। আর এ কথায় সে মিথ্যাবাদী। বাগাভীও খরচটাকে রাখেন মুহাম্মাদ ﷺ-এর শত্রুতার খাতে। তাবারীর সংযোজনটা তীক্ষ্ণ: বড়াইটা শুধু অসার নয়, মিথ্যাও। কোন অংশটা মিথ্যা, টাকার অঙ্ক নাকি খরচের ঘটনাটাই, তিনি তা খুলে বলেননি। তাই তাঁর কথার সঙ্গে কিছু যোগ করা ঠিক হবে না।"
          },
          {
            "en": "The reports naming the man, and the different names given for him, are set out under 90:4 and 90:8 and are not repeated here. What matters for this verse is the pairing the two commentators make: the spending was a campaign against the Messenger ﷺ, and the boast was its trophy. The verse describes what the text describes, a boasting enemy of the Prophet ﷺ, and licenses nothing against any living person or community. It is not a label to fix on anyone today.",
            "bn": "লোকটি কে ছিল, তার নাম নিয়ে কোন কোন বর্ণনা আছে, সেসব ৯০:৪ ও ৯০:৮ আয়াতের আলোচনায় এসেছে, এখানে আর বলা হচ্ছে না। এই আয়াতের জন্য জরুরি হলো দুই তাফসীরকারের জুড়ে দেওয়া কথাটা: খরচ ছিল রাসূল ﷺ-এর বিরুদ্ধে এক অভিযান, আর বড়াই ছিল সেই অভিযানের ট্রফি। আয়াতটি শুধু সেটুকুই বর্ণনা করে, যা পাঠে আছে: নবী ﷺ-এর এক দাম্ভিক শত্রু। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো অনুমতি দেয় না। আজ কারও গায়ে সেঁটে দেওয়ার তকমাও এটি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Any Son of Adam Speaking",
          "bn": "যেকোনো আদম সন্তানের কথা"
        },
        "p": [
          {
            "en": "Not every commentator keeps the verse on one man. Ibn Kathir opens his gloss with yaqulu ibn Adam, the son of Adam says, and under the verse before he carries Qatadah: the son of Adam thinks he will not be asked about this wealth of his, how he earned it and how he spent it. Al-Hasan, in the same place, reads 90:5 as thinking no one is able to take his wealth. On this reading the man of the verse is a type, and the type is a common one.",
            "bn": "সব তাফসীরকার আয়াতটিকে একজন মানুষের মধ্যে আটকে রাখেন না। ইবন কাসীর ব্যাখ্যা শুরু করেন ইয়াকূলু ইবনু আদম দিয়ে, অর্থাৎ আদম সন্তান বলে। আগের আয়াতের আলোচনায় তিনি কাতাদার কথা আনেন: আদম সন্তান মনে করে, তার এই সম্পদ নিয়ে তাকে জিজ্ঞেস করা হবে না, কীভাবে কামাল আর কোথায় খরচ করল। একই জায়গায় হাসান ৯০:৫ আয়াতের অর্থ করেন, সে মনে করে কেউ তার সম্পদ কেড়ে নিতে পারবে না। এই পাঠে আয়াতের লোকটি একটি ধরন, আর ধরনটা খুব চেনা।"
          },
          {
            "en": "The verse after supplies the answer to the boast. Mujahid, in Ibn Kathir, reads 90:7 as: does he think that Allah, the Mighty and Majestic, does not see him? Ma'arif al-Qur'an, in its grouped note, says that he should realise his Creator watches every action of his. Al-Muyassar joins the two verses in one sentence: does he think Allah does not see him and will not call him to account for the small and the great? The heap he points to is the very thing that will be weighed.",
            "bn": "বড়াইয়ের জবাব আসে পরের আয়াতে। ইবন কাসীরের উদ্ধৃতিতে মুজাহিদ ৯০:৭ আয়াতের অর্থ করেন: সে কি মনে করে মহাপরাক্রমশালী আল্লাহ তাকে দেখেন না? মাআরিফুল কুরআন কয়েক আয়াতের সম্মিলিত আলোচনায় বলে, তার বোঝা উচিত, তার স্রষ্টা তার প্রতিটি কাজ দেখছেন। মুয়াসসার দুই আয়াতকে একটি বাক্যে জুড়ে দেয়: সে কি ভাবে আল্লাহ তাকে দেখছেন না, ছোট-বড় কোনো কিছুর হিসাব নেবেন না? যে স্তূপের দিকে সে আঙুল তোলে, ওজন তো হবে ঠিক সেটারই।"
          }
        ]
      },
      {
        "h": {
          "en": "What Is Truly Yours",
          "bn": "সম্পদের কতটুকু আপনার"
        },
        "p": [
          {
            "en": "None of the commentaries read here attaches a hadith of the Prophet ﷺ to this verse. Two sound narrations speak to its theme in general, though none of those commentaries ties either to 90:6. The first is in Sahih Muslim (2958), from Mutarrif's father, heard as the Prophet ﷺ recited Alhakumu at-takathur: the son of Adam says my wealth, my wealth, yet all he truly has of it is what he ate and used up, wore and wore out, or gave in charity and sent ahead. The reflection on 102:1-2 gives its wording.",
            "bn": "এখানে পড়া কোনো তাফসীরই এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস জুড়ে দেয়নি। আয়াতের বিষয়ের সঙ্গে সাধারণভাবে মেলে এমন দুটি সহীহ বর্ণনা আছে, তবে ওই তাফসীরগুলোর কোনোটিই সেগুলোকে ৯০:৬ আয়াতের সঙ্গে যুক্ত করেনি। প্রথমটি সহীহ মুসলিমে (২৯৫৮), মুতাররিফের পিতার বর্ণনা। নবী ﷺ তখন আলহাকুমুত তাকাসুর তিলাওয়াত করছিলেন। হাদীসের মর্ম এই: আদম সন্তান বলে আমার সম্পদ, আমার সম্পদ, অথচ তার আসল ভাগ শুধু যা সে খেয়ে শেষ করেছে, পরে পুরোনো করেছে, কিংবা সদকা করে আগে পাঠিয়েছে। হাদীসটির পুরো কথা আছে ১০২:১ ও ১০২:২ আয়াতের আলোচনায়।"
          },
          {
            "en": "The narration sorts wealth much as as-Sa'di's note does. What was eaten is used up and what was worn is worn out; only what was given in charity is described as sent forward. Muslim includes it in his Sahih and adds no separate grading of his own. Set beside the boast of 90:6, it changes the unit of measure. The man counts the heap that left his hand. The hadith counts only what arrives ahead of its owner.",
            "bn": "সা'দীর আলোচনার মতো এই বর্ণনাও সম্পদকে ভাগ করে। যা খাওয়া হলো তা ফুরিয়ে গেল, যা পরা হলো তা পুরোনো হয়ে গেল। শুধু সদকার বেলায় বলা হলো, তা আগে পাঠানো হয়েছে। ইমাম মুসলিম হাদীসটি তাঁর সহীহ গ্রন্থে এনেছেন, আলাদা কোনো মান নির্ধারণ করেননি। ৯০:৬ আয়াতের বড়াইয়ের পাশে রাখলে মাপার এককটাই বদলে যায়। লোকটি গোনে হাত থেকে বেরিয়ে যাওয়া স্তূপ। হাদীস গোনে শুধু সেটুকু, যা মালিকের আগে গিয়ে পৌঁছায়।"
          },
          {
            "en": "The second is in Jami' at-Tirmidhi (2417), from Abu Barzah al-Aslami, and its full wording is given at 15:92. In gist, no servant's feet move on the Day of Resurrection until he is asked about his life, his knowledge, his wealth (where it came from and where it went) and his body. At-Tirmidhi grades it hasan sahih. It is general, not about this verse, but its question about wealth, from where and on what, is the very question Qatadah heard in 90:5.",
            "bn": "দ্বিতীয়টি জামি' তিরমিযীতে (২৪১৭), আবু বারযা আসলামী (রাঃ) থেকে; এর পূর্ণ ভাষ্য ১৫:৯২ আয়াতের আলোচনায় দেওয়া আছে। সারকথা হলো, কিয়ামতের দিন কোনো বান্দার পা নড়বে না, যতক্ষণ না তাকে জিজ্ঞেস করা হবে তার জীবন, তার জ্ঞান, তার সম্পদ (কোথা থেকে এল আর কোথায় গেল) এবং তার শরীর সম্পর্কে। ইমাম তিরমিযী একে হাসান সহীহ বলেছেন। হাদীসটি সাধারণ, এ আয়াত নিয়ে নয়। তবু সম্পদ নিয়ে এর প্রশ্ন, কোথা থেকে আর কিসে, ঠিক সেই প্রশ্ন যা কাতাদা ৯০:৫ আয়াতে শুনেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Measured by Where It Went",
          "bn": "মাপ হবে গন্তব্য দিয়ে"
        },
        "p": [
          {
            "en": "The boast of 90:6 measures wealth by its bulk: lubad, heaped, gathered, piled one on another. Every commentator read here keeps that picture, because it is the man's own picture. What the surrounding verses add is a different measure. One question asks whether anyone has power over him; the next asks whether anyone saw him. Set between them, the heap stops being a monument and becomes evidence. The more of it there was, the more there is to answer for.",
            "bn": "৯০:৬ আয়াতের বড়াই সম্পদ মাপে তার আকার দিয়ে: লুবাদ, স্তূপ, জমানো, একটার উপর আরেকটা। এখানে পড়া সব তাফসীরকারই ছবিটা রেখে দেন, কারণ ছবিটা লোকটির নিজের আঁকা। আশপাশের আয়াতগুলো যোগ করে অন্য এক মাপকাঠি। এক প্রশ্ন জানতে চায়, তার উপর কারও ক্ষমতা আছে কি না। পরের প্রশ্ন জানতে চায়, কেউ তাকে দেখেছে কি না। এ দুইয়ের মাঝে পড়ে স্তূপটা আর স্মৃতিস্তম্ভ থাকে না, হয়ে যায় সাক্ষ্য। যত বেশি ছিল, জবাবও দিতে হবে তত বেশির।"
          },
          {
            "en": "For a reader today, the verse is less about one enemy of the Prophet ﷺ than about a habit of speech. People still announce how much they spent on a wedding, a house or a cause, and say it to be admired. The verse does not forbid spending, and as-Sa'di is explicit that spending for Allah is a trade that profits many times over. It asks where the money went and whether the spender remembered who was watching. Those two questions decide whether a pile was destroyed or sent ahead.",
            "bn": "আজকের পাঠকের কাছে আয়াতটি নবী ﷺ-এর একজন শত্রুর কাহিনির চেয়ে বেশি, কথা বলার এক অভ্যাসের ছবি। মানুষ এখনো ঘোষণা দিয়ে বলে, বিয়েতে, বাড়িতে বা কোনো উদ্যোগে কত টাকা ঢেলেছে, আর বলে তারিফ পাওয়ার আশায়। আয়াত খরচ করতে নিষেধ করে না। সা'দী তো স্পষ্ট বলেছেন, আল্লাহর জন্য খরচ বহু গুণ লাভের ব্যবসা। আয়াত জানতে চায়, টাকা কোথায় গেল, আর খরচের সময় খরচকারীর মনে ছিল কি না কে দেখছেন। এ দুই প্রশ্নের জবাবেই ঠিক হয়, স্তূপটা ধ্বংস হলো, নাকি আগে পাঠানো হলো।"
          }
        ]
      }
    ]
  },
  "90:8": {
    "sections": [
      {
        "h": {
          "en": "A Question Expecting Yes",
          "bn": "যে প্রশ্নের উত্তর হ্যাঁ"
        },
        "p": [
          {
            "en": "Alam naj'al lahu 'aynayn: have We not made for him two eyes? The verse is four Arabic words, and it asks rather than informs. It follows straight on from 90:7, does he think that no one has seen him?, and opens a short list that runs to 90:10: two eyes, a tongue, two lips, and the two ways. Al-Qurtubi introduces it in one clause: then He counted out His favours to him. Al-Baghawi says He reminded him of His favours so that he would take heed.",
            "bn": "আলাম নাজআল লাহু আইনাইন: আমি কি তার জন্য দুটি চোখ বানাইনি? আরবিতে মাত্র চারটি শব্দ, আর আয়াতটি খবর দেয় না, প্রশ্ন করে। ঠিক আগের আয়াতে ছিল, সে কি ভাবে তাকে কেউ দেখেনি? (৯০:৭)। তার পরেই এই আয়াত একটা ছোট তালিকা খুলে দেয়, যা চলে ৯০:১০ পর্যন্ত: দুটি চোখ, একটি জিহ্বা, দুটি ঠোঁট, আর দুটি পথ। কুরতুবী এক বাক্যে ভূমিকা টানেন: এরপর তিনি তার উপর নিজের নেয়ামতগুলো গুনে দেখালেন। বাগাভী বলেন, তিনি তাকে নেয়ামতের কথা মনে করিয়ে দিলেন, যাতে সে শিক্ষা নেয়।"
          },
          {
            "en": "As-Sa'di uses the verb qarrarahu: He made him acknowledge His favours. At-Tabari relays the same idea from Qatadah: favours from Allah, one backing another, by which He makes you acknowledge them so that you will thank Him. At-Tabari also ties the verse to the boaster himself: have We not made for this man who said I have spent wealth in abundance two eyes with which he sees Allah's proofs against him, a tongue to express what he wants, and two lips, as a favour from Us?",
            "bn": "সা'দী এখানে কাররারাহু ক্রিয়াটি ব্যবহার করেন, অর্থাৎ নেয়ামতগুলো দেখিয়ে তিনি তাকে স্বীকার করিয়ে নিলেন। তাবারী একই কথা আনেন কাতাদা থেকে: আল্লাহর নেয়ামত, একটার পিঠে আরেকটা, যা দেখিয়ে তিনি তোমাকে স্বীকার করান, যাতে তুমি শোকর করো। তাবারী আয়াতটিকে সেই বড়াইকারীর সঙ্গেও জুড়ে দেন। যে লোক বলেছিল, আমি অঢেল সম্পদ উড়িয়েছি, তাকে কি আমি দুটি চোখ দিইনি, যা দিয়ে সে নিজের বিরুদ্ধে আল্লাহর প্রমাণগুলো দেখে? দিইনি কি একটি জিহ্বা, যা দিয়ে মনের কথা বলে, আর দুটি ঠোঁট? সবই আমার পক্ষ থেকে তার প্রতি নেয়ামত।"
          }
        ]
      },
      {
        "h": {
          "en": "The Man Behind the Boast",
          "bn": "বড়াইয়ের পেছনের লোকটি"
        },
        "p": [
          {
            "en": "Who is the \"he\" of 90:5 to 90:8? The fetched commentators answer differently. At-Tabari, under 90:5, says it is mentioned that the verse came down about a particular man of Banu Jumah called Abu al-Ashadd, who was strong, and reads it as: does this strong man think that no one will overpower him, when Allah overpowers him? Al-Baghawi calls him Abu al-Ashaddayn, from his strength, and adds with \"it was said\" that it was al-Walid ibn al-Mughirah.",
            "bn": "৯০:৫ থেকে ৯০:৮ পর্যন্ত যে \"সে\", সে কে? সংগৃহীত তাফসীরগুলো একমত নয়। তাবারী ৯০:৫ আয়াতের আলোচনায় বলেন, উল্লেখ আছে যে আয়াতটি বনু জুমাহর এক নির্দিষ্ট লোককে নিয়ে নাযিল হয়, তাকে ডাকা হতো আবুল আশাদ্দ, আর সে ছিল খুব শক্তিশালী। তাবারীর পাঠে অর্থ দাঁড়ায়: এই শক্তিধর কি ভাবে কেউ তাকে কাবু করতে পারবে না? অথচ আল্লাহই তাকে কাবু করেন। বাগাভী তার নাম বলেন আবুল আশাদ্দাইন, শক্তির কারণে এই নাম। তারপর \"বলা হয়েছে\" কথাটি জুড়ে আরেকটি নাম আনেন: ওয়ালীদ ইবনুল মুগীরা।"
          },
          {
            "en": "Under 90:7, al-Qurtubi gives from Ibn 'Abbas (RA) that Abu al-Ashaddayn used to say he had spent a great deal in enmity to Muhammad ﷺ, and was lying in it. He also gives Muqatil's report that it came down about al-Harith ibn 'Amir ibn Nawfal, who sinned, asked the Prophet ﷺ for a ruling, was told to expiate, and complained that his wealth had gone on expiations and spending since he entered the religion. Al-Qurtubi says that remark could be boasting or regret.",
            "bn": "৯০:৭ আয়াতের আলোচনায় কুরতুবী ইবন আব্বাস (রাঃ) থেকে আনেন যে আবুল আশাদ্দাইন বলত, মুহাম্মাদ ﷺ-এর শত্রুতায় সে প্রচুর অর্থ খরচ করেছে, আর এ কথায় সে মিথ্যুক ছিল। মুকাতিলের আরেকটি বর্ণনাও তিনি দেন। তাতে আয়াতটি নাযিল হয় হারিস ইবন আমির ইবন নাওফালকে নিয়ে। সে একটা গুনাহ করে নবী ﷺ-এর কাছে ফতোয়া চায়, তিনি তাকে কাফফারা দিতে বলেন। তখন সে বলে, এই দ্বীনে ঢোকার পর থেকে আমার সম্পদ কাফফারা আর খরচেই শেষ হয়ে গেল। কুরতুবী বলেন, কথাটা খরচ নিয়ে বড়াইও হতে পারে, আবার আফসোসও।"
          },
          {
            "en": "Others read the passage about the son of Adam in general. Al-Qurtubi glosses 90:5: does the son of Adam think Allah will not punish him? Ibn Kathir gives Qatadah: the son of Adam thinks he will not be asked where this wealth came from and where it went; and as-Suddi says the one with power over him is Allah. The naming reports carry no grading in the texts fetched. Whoever was meant, the verses describe one boast and its answer, and license nothing against any living person or community.",
            "bn": "অন্যরা অংশটিকে পড়েন আদমসন্তান সবার কথা হিসেবে। কুরতুবী ৯০:৫ আয়াতের ব্যাখ্যায় বলেন, আদমসন্তান কি ভাবে আল্লাহ তাকে শাস্তি দেবেন না? ইবন কাসীর আনেন কাতাদার কথা: আদমসন্তান ভাবে, এই সম্পদ কোথা থেকে এল আর কোথায় গেল, সে প্রশ্ন তাকে কেউ করবে না। আর সুদ্দী বলেন, তার উপর যিনি ক্ষমতাবান, তিনি আল্লাহ। নাম উল্লেখ করা বর্ণনাগুলোর কোনো মান সংগৃহীত লেখায় দেওয়া নেই। লোকটি যে-ই হোক, আয়াতগুলো একটি বড়াই আর তার জবাবের বর্ণনা দেয়, এর বেশি কিছু নয়। আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতি এগুলো দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Seen by the Giver of Sight",
          "bn": "দৃষ্টিদাতার চোখের সামনে"
        },
        "p": [
          {
            "en": "The order of the verses carries an argument. 90:7 asks whether he thinks no one has seen him; 90:8 answers with eyes. Mujahid, in Ibn Kathir, reads 90:7 as: does he think Allah, Mighty and Majestic, does not see him? Al-Qurtubi adds that Allah knew it of him, so that he lied when he said he had spent. Al-Baghawi gives al-Kalbi's version: he had not spent all he claimed, and the verse asks whether he thinks Allah did not see it and so know the real amount.",
            "bn": "আয়াতগুলোর ক্রমের ভেতরেই একটা যুক্তি লুকিয়ে আছে। ৯০:৭ প্রশ্ন তোলে, সে কি ভাবে কেউ তাকে দেখেনি? ৯০:৮ তার জবাব দেয় চোখের কথা তুলে। ইবন কাসীরে মুজাহিদ ৯০:৭ আয়াতের অর্থ করেন: সে কি ভাবে মহান ও পরাক্রমশালী আল্লাহ তাকে দেখেন না? কুরতুবী যোগ করেন, আল্লাহ তার এ ব্যাপার জানতেন। তাই খরচ করেছি বলে সে মিথ্যা বলেছিল। বাগাভী আনেন কালবীর ভাষ্য: যত খরচের দাবি সে করেছিল, আসলে তত খরচ করেনি। আয়াত জানতে চায়, সে কি ভাবে আল্লাহ তা দেখেননি, আর তাই আসল পরিমাণও জানেন না?"
          },
          {
            "en": "Al-Qurtubi, under 90:9, states the meaning of the list: We did that, and We are able to raise him and count against him what he did. As-Sa'di, under 90:7, says Allah saw him, kept his deeds on record and set the noble scribes over everything he did, good or bad. Ma'arif al-Qur'an makes the same link: the verse before showed a man who thinks no one watches his actions, and this one sets his own organs before him.",
            "bn": "৯০:৯ আয়াতের আলোচনায় কুরতুবী তালিকাটির মর্ম বলে দেন: এসব আমিই করেছি, আর আমি তাকে আবার জীবিত করতে এবং তার সব কাজ গুনে রাখতে সক্ষম। সা'দী ৯০:৭ আয়াতের আলোচনায় বলেন, আল্লাহ তাকে দেখেছেন, তার আমল সংরক্ষণ করেছেন, আর ভালো-মন্দ যা কিছু সে করে তার উপর সম্মানিত লেখক ফেরেশতাদের নিযুক্ত করেছেন। মাআরিফুল কুরআনও একই যোগসূত্র টানে। আগের আয়াতে দেখা গেছে এমন মানুষ, যে ভাবে তার কাজের উপর কেউ নজর রাখে না। এই আয়াত তার নিজের অঙ্গগুলোই তার সামনে মেলে ধরে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Each Gift Is For",
          "bn": "কোন দান কোন কাজে"
        },
        "p": [
          {
            "en": "The commentators give each organ its work. Ibn Kathir: two eyes for him to see with; a tongue to speak with and to express what is inside him; two lips to help him speak and eat, and to beautify his face and mouth. Al-Qurtubi gives the lips another task: with them he covers his teeth. As-Sa'di reads the three together, for beauty, sight and speech and the other necessary benefits in them.",
            "bn": "প্রতিটি অঙ্গের কাজ তাফসীরকারেরা আলাদা করে বলে দেন। ইবন কাসীরের ভাষায়: দুটি চোখ, যা দিয়ে সে দেখে। একটি জিহ্বা, যা দিয়ে কথা বলে আর মনের ভেতরের কথা প্রকাশ করে। দুটি ঠোঁট, যা কথা বলায় আর খাবার খাওয়ায় সাহায্য করে, আবার মুখ ও চেহারার সৌন্দর্যও বাড়ায়। কুরতুবী ঠোঁটের আরেকটি কাজ বলেন: এ দিয়ে মানুষ নিজের দাঁত ঢেকে রাখে। সা'দী তিনটিকে একসঙ্গে পড়েন সৌন্দর্য, দৃষ্টি আর কথার জন্য, সঙ্গে আরও যত জরুরি উপকার।"
          },
          {
            "en": "As-Sa'di then draws a line the passage itself suggests. Eyes, tongue and lips, he says, are the favours of this world. When 90:10 says We showed him the two ways, he heads it as the favours of religion: Allah made clear to him guidance from misguidance, and right conduct from error. The list moves from the body to the conscience. Ma'arif al-Qur'an, reading 90:8 to 90:10 together, does the same, setting the two ways beside 91:8: He inspired the soul with its wickedness and its piety.",
            "bn": "এরপর সা'দী একটা সীমারেখা টানেন, যার ইঙ্গিত অংশটির ভেতরেই আছে। তাঁর মতে চোখ, জিহ্বা আর ঠোঁট দুনিয়ার নেয়ামত। আর ৯০:১০ আয়াতে যখন বলা হয়, আমি তাকে দুটি পথ দেখিয়েছি, সেটাকে তিনি গণ্য করেন দ্বীনের নেয়ামত হিসেবে। আল্লাহ তার সামনে হেদায়াত আর গোমরাহি, সঠিক পথ আর ভ্রান্তি আলাদা করে স্পষ্ট করে দিয়েছেন। তালিকাটা তাই শরীর থেকে বিবেকের দিকে এগোয়। মাআরিফুল কুরআন ৯০:৮ থেকে ৯০:১০ একসঙ্গে পড়ে একই কাজ করে। দুটি পথের পাশে সে রাখে ৯১:৮ আয়াত: তিনি আত্মাকে তার পাপ আর তাকওয়ার জ্ঞান দিয়েছেন।"
          },
          {
            "en": "Ma'arif then lingers on the eye itself: the lids, lashes and brows that guard it, and the lids that close of themselves when something comes at it. On the tongue it is sharper. A word of faith said in half a minute can take a man out of the Fire and into the Garden, and a word of disbelief can do the reverse. The tongue, it says, is a double-edged sword, so Allah kept it covered within the case of two lips, and that is probably why the lips are named.",
            "bn": "এরপর মাআরিফুল কুরআন চোখের গঠন নিয়ে কিছুক্ষণ থামে। পাপড়ি, পলক আর ভ্রু চোখকে আগলে রাখে। সামনে থেকে কিছু ছুটে এলে পলক নিজে থেকেই বন্ধ হয়ে যায়। জিহ্বার বেলায় তার কথা আরও ধারালো। আধা মিনিটে বলা ঈমানের একটি কথা মানুষকে জাহান্নাম থেকে বের করে জান্নাতে পৌঁছে দিতে পারে, আর কুফরের একটি কথা ঘটাতে পারে ঠিক উল্টোটা। তার ভাষায় জিহ্বা দুই দিকে ধারওয়ালা তলোয়ার। তাই আল্লাহ একে দুটি ঠোঁটের খাপে ঢেকে রেখেছেন। সম্ভবত এ কারণেই আয়াতে ঠোঁটের উল্লেখ এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Lids and Lips as Covers",
          "bn": "ঢাকনা হিসেবে পলক ও ঠোঁট"
        },
        "p": [
          {
            "en": "The thought of lids and lips as covers also reaches the commentaries through narrations raised to the Prophet ﷺ, and these need care. Ibn Kathir relays one that al-Hafiz Ibn 'Asakir recorded in a biographical entry, from Makhul, about covers Allah gave to the eyes, the tongue and the private parts. Ibn Kathir gives it no grading, and his text names no Companion between Makhul and the Prophet ﷺ. Al-Qurtubi relays one on the same topic from Abu Hazim, again with no Companion named and no grading.",
            "bn": "পলক আর ঠোঁট যে ঢাকনা, এ ভাবনা তাফসীরে নবী ﷺ-এর নামে বর্ণিত কিছু রেওয়ায়েতের মাধ্যমেও এসেছে। এগুলোর বেলায় সাবধানতা দরকার। ইবন কাসীর একটি বর্ণনা আনেন, যা হাফিয ইবন আসাকির এক জীবনী-অধ্যায়ে মাকহূল থেকে লিপিবদ্ধ করেছেন। বিষয়: চোখ, জিহ্বা আর লজ্জাস্থানের জন্য আল্লাহ যে আবরণ দিয়েছেন। ইবন কাসীর এর কোনো মান উল্লেখ করেননি, আর তাঁর লেখায় মাকহূল ও নবী ﷺ-এর মাঝে কোনো সাহাবীর নাম নেই। কুরতুবী একই বিষয়ে আবু হাযিম থেকে একটি বর্ণনা আনেন। সেখানেও কোনো সাহাবীর নাম নেই, মানও বলা নেই।"
          },
          {
            "en": "Al-Baghawi introduces a similar narration only with the words \"it has come in the hadith\". None of the three is confirmed in a hadith collection read for this article, so their wording is not given here and nothing is built on them. No commentary read here attaches a sound hadith to 90:8 itself. What stands on firm ground is the plain sense the commentators give in their own words: lips that speak, eat and cover the teeth, and gifts that call for thanks.",
            "bn": "বাগাভী অনুরূপ একটি বর্ণনা আনেন শুধু \"হাদীসে এসেছে\" বলে। তিনটির কোনোটিই এ লেখার জন্য সংগৃহীত কোনো হাদীসগ্রন্থে নিশ্চিত হয়নি। তাই এগুলোর ভাষা এখানে উদ্ধৃত হয়নি, আর এগুলোর উপর কিছু দাঁড় করানোও হয়নি। সংগৃহীত কোনো তাফসীর ৯০:৮ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। নিশ্চিত ভিত্তির উপর দাঁড়িয়ে আছে তাফসীরকারদের নিজেদের ভাষায় বলা সরল অর্থটুকু: ঠোঁট কথা বলে, খেতে সাহায্য করে, দাঁত ঢেকে রাখে। আর এসব দান শোকর দাবি করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Roads on High Ground",
          "bn": "উঁচু জমিনের দুই পথ"
        },
        "p": [
          {
            "en": "Wa-hadaynahu an-najdayn, in 90:10, closes the list. At-Tabari, al-Qurtubi and al-Baghawi agree on the word: a najd is a road that climbs, and al-Qurtubi adds that the region of Najd is named for rising above low-lying Tihamah. Most read the two high roads as good and evil. At-Tabari and Ibn Kathir give this from Ibn Mas'ud (RA) through Zirr; at-Tabari also has it from Ibn 'Abbas (RA), as guidance and misguidance, and from Mujahid, 'Ikrimah and ad-Dahhak. Al-Baghawi calls it the view of most commentators.",
            "bn": "৯০:১০ আয়াতের ওয়া হাদাইনাহুন নাজদাইন দিয়ে তালিকাটি শেষ হয়। শব্দটির অর্থে তাবারী, কুরতুবী আর বাগাভী একমত: নাজদ মানে উপরের দিকে উঠে যাওয়া পথ। কুরতুবী যোগ করেন, নিচু তিহামার তুলনায় উঁচু বলেই নাজদ অঞ্চলের এই নাম। বেশিরভাগ তাফসীরকার দুই উঁচু পথকে ভালো আর মন্দের পথ বলে পড়েন। তাবারী ও ইবন কাসীর এ মত আনেন ইবন মাসউদ (রাঃ) থেকে, যির-এর সূত্রে। তাবারী এটি ইবন আব্বাস (রাঃ) থেকেও আনেন হেদায়াত ও গোমরাহি অর্থে, আর আনেন মুজাহিদ, ইকরিমা ও দাহহাক থেকে। বাগাভী একে বলেন অধিকাংশ মুফাসসিরের মত।"
          },
          {
            "en": "A second reading takes an-najdayn as the mother's two breasts, the infant's two roads to milk. At-Tabari gives it from Ibn 'Abbas (RA) through 'Isa ibn 'Iqal, and from ad-Dahhak through Juwaybir, so ad-Dahhak appears on both sides. Al-Qurtubi gives it from 'Ikrimah, Sa'id ibn al-Musayyib and ad-Dahhak, and as reported from Ibn 'Abbas and 'Ali (RA), explaining that the breasts are like two roads for the child's life and provision. Ar-Rabi' ibn Khuthaym, in at-Tabari, rejected it: they are not the two breasts.",
            "bn": "দ্বিতীয় একটি পাঠে নাজদাইন মানে মায়ের দুটি স্তন, শিশুর দুধ পাওয়ার দুই পথ। তাবারী এটি আনেন ইবন আব্বাস (রাঃ) থেকে ঈসা ইবন ইকালের সূত্রে, আর দাহহাক থেকে জুওয়াইবিরের সূত্রে। ফলে দাহহাকের নাম দুই দিকেই পাওয়া যায়। কুরতুবী এ মত আনেন ইকরিমা, সাঈদ ইবনুল মুসাইয়িব আর দাহহাক থেকে, এবং ইবন আব্বাস ও আলী (রাঃ) থেকে বর্ণিত বলে। তাঁর ব্যাখ্যা: স্তন দুটি শিশুর জীবন আর রিজিকের জন্য যেন দুটি পথ। তাবারীতে রবী' ইবন খুসাইম এ পাঠ নাকচ করেন। তাঁর কথা: এ দুটি স্তন নয়।"
          },
          {
            "en": "At-Tabari judged good and evil the sounder reading, reasoning that when Allah counts His favours on His servant in 76:2 and 76:3, He counts guiding him to the way; Ibn Kathir relays that verdict. A saying on the two highways reaches at-Tabari and Ibn Kathir from al-Hasan and Qatadah with no Companion named, and Ibn Kathir calls both mursal. Ibn Kathir's linked version from Anas (RA) runs only through Sinan ibn Sa'd, whom Ibn Ma'in trusted and Ahmad and an-Nasa'i called munkar al-hadith. It is mentioned, not used.",
            "bn": "তাবারী ভালো-মন্দের পাঠকেই বেশি সঠিক ধরেছেন। তাঁর যুক্তি: ৭৬:২ ও ৭৬:৩ আয়াতে আল্লাহ যখন বান্দার উপর নিজের নেয়ামত গোনেন, তখন পথ দেখানোকেই নেয়ামত হিসেবে গোনেন। ইবন কাসীর তাবারীর এ রায় উদ্ধৃত করেন। দুই উঁচু পথ নিয়ে একটি উক্তি তাবারী ও ইবন কাসীরে পৌঁছেছে হাসান বসরী আর কাতাদা থেকে। মাঝে কোনো সাহাবীর নাম নেই, আর ইবন কাসীর দুটিকেই মুরসাল বলেন। আনাস (রাঃ) থেকে ইবন কাসীরের সংযুক্ত সূত্রটি চলে কেবল সিনান ইবন সা'দের মাধ্যমে। ইবন মাঈন তাঁকে নির্ভরযোগ্য বলেছেন, আর আহমাদ ও নাসাঈ বলেছেন মুনকারুল হাদীস। বর্ণনাটির শুধু উল্লেখ রইল, ব্যবহার নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked About What Was Given",
          "bn": "যা দেওয়া হয়েছে, তার জিজ্ঞাসা"
        },
        "p": [
          {
            "en": "Under 90:7, al-Qurtubi relays briefly from Abu Hurayra (RA), without raising it to the Prophet ﷺ in his text, a report about a man questioned over the wealth he spent. Sahih Muslim (1905) carries from Abu Hurayra (RA), from the Prophet ﷺ, a fuller narration of three men judged first on the Day of Resurrection: one killed in battle, one who learned and taught, and one given wealth. None of the fetched commentators attaches it to 90:8; it is a general narration, set beside the verse here.",
            "bn": "৯০:৭ আয়াতের আলোচনায় কুরতুবী আবু হুরায়রা (রাঃ) থেকে সংক্ষেপে একটি বর্ণনা আনেন, তাঁর লেখায় নবী ﷺ পর্যন্ত না পৌঁছিয়ে। বিষয়: খরচ করা সম্পদ নিয়ে এক লোককে জিজ্ঞাসাবাদ। সহীহ মুসলিমে (১৯০৫) আবু হুরায়রা (রাঃ) নবী ﷺ থেকে আরও পূর্ণ একটি হাদীস বর্ণনা করেছেন। কিয়ামতের দিন সবার আগে যে তিনজনের বিচার হবে, তাদের কথা: যুদ্ধে নিহত একজন, জ্ঞান শিখে শেখানো একজন, আর সম্পদ পাওয়া একজন। সংগৃহীত কোনো তাফসীর একে ৯০:৮ আয়াতের সঙ্গে যুক্ত করেনি। এটি সাধারণ একটি হাদীস, এখানে আয়াতের পাশে রাখা হলো মাত্র।"
          },
          {
            "en": "The third man, in the published English: \"Then will be brought a man whom Allah had made abundantly rich and had granted every kind of wealth. He will be brought and Allah will make him recount His blessings and he will recount them and (admit having enjoyed them in his lifetime). Allah will (then) ask: What have you done (to requite these blessings)? He will say: I spent money in every cause in which Thou wished that it should be spent. Allah will say: You are lying. You did (so) that it might be said about (You): 'He is a generous fellow' and so it was said.\"",
            "bn": "তৃতীয় লোকটির কথা হাদীসে এভাবে এসেছে: আরেকজন লোক, যাকে আল্লাহ প্রাচুর্য দিয়েছিলেন এবং সব রকম সম্পদ দান করেছিলেন। তাকে আনা হবে। আল্লাহ তাকে নিজের নেয়ামতগুলো চিনিয়ে দেবেন, আর সে সেগুলো চিনবে। তিনি জিজ্ঞেস করবেন, এগুলো দিয়ে তুমি কী করেছ? সে বলবে, যে পথে খরচ হওয়া আপনি পছন্দ করেন, এমন কোনো পথ আমি বাদ রাখিনি, আপনার জন্য সব পথেই খরচ করেছি। আল্লাহ বলবেন, তুমি মিথ্যা বলেছ। বরং তুমি এসব করেছ যাতে বলা হয়, সে বড় দানশীল। আর তা বলা হয়েছে।"
          },
          {
            "en": "The Arabic says of each man fa-'arrafahu ni'amahu fa-'arafaha: He made him recognise His favours, and he recognised them. That is the shape of 90:8, a question that draws out an admission of what was given before anything is asked about its use. Qatadah's two questions, in Ibn Kathir and at-Tabari, point the same way: where the wealth came from and where it went. The verse opens that reckoning with eyes and a tongue, before wealth is even named.",
            "bn": "হাদীসের আরবিতে প্রত্যেকের বেলায় আছে: ফাআররাফাহু নিআমাহু ফাআরাফাহা, তিনি তাকে নিজের নেয়ামত চিনিয়ে দেবেন, আর সে চিনবে। ৯০:৮ আয়াতের গড়নও এমন। প্রশ্নটা আগে স্বীকার করিয়ে নেয় কী দেওয়া হয়েছিল, ব্যবহারের প্রশ্ন আসে তার পরে। ইবন কাসীর ও তাবারীতে কাতাদার দুটি প্রশ্নও একই দিকে ইশারা করে: সম্পদ কোথা থেকে এল, আর কোথায় গেল। আয়াতটি সেই হিসাব শুরু করে চোখ আর জিহ্বা দিয়ে, সম্পদের নাম আসার আগেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Seeing Before the Climb",
          "bn": "চড়াইয়ের আগে দেখা"
        },
        "p": [
          {
            "en": "The list is followed at once by 90:11: yet he has not attempted the steep pass. As-Sa'di draws the link. These great favours, he says, require the servant to fulfil Allah's rights, to thank Him for His favours and not to use them as help in disobeying Him, yet this man did not do that. Ma'arif al-Qur'an says the same in its own words: all these bounties did not move him to attempt the steep course. What the pass is, the verses after explain.",
            "bn": "তালিকার ঠিক পরেই আসে ৯০:১১: তবু সে দুর্গম গিরিপথে পা বাড়ায়নি। সা'দী দুটিকে জুড়ে দেন। তাঁর কথা, এত বড় নেয়ামতের দাবি হলো বান্দা আল্লাহর হক আদায় করবে, তাঁর নেয়ামতের শোকর করবে, আর সেগুলোকে তাঁর নাফরমানির কাজে লাগাবে না। কিন্তু এই লোক তা করেনি। মাআরিফুল কুরআনও নিজের ভাষায় একই কথা বলে: এত সব নেয়ামতও তাকে দুর্গম পথে ওঠার চেষ্টায় নামাতে পারেনি। গিরিপথটা কী, পরের আয়াতগুলো তা খুলে বলে।"
          },
          {
            "en": "Ma'arif closes its passage with a line that turns the verse into a practice: the heedless man should look into his own being, observe with his two eyes and confess with his tongue. At-Tabari's gloss gives the eyes a sharper task, to see Allah's proofs against him. Read together, 90:8 asks each reader whether the eyes in their face have been used to look for an audience, or to see the signs, and the needs, set in front of them.",
            "bn": "মাআরিফুল কুরআন আলোচনা শেষ করে এমন এক কথায়, যা আয়াতটিকে আমলে নিয়ে আসে। গাফেল মানুষের উচিত নিজের ভেতরে তাকানো, দুই চোখ দিয়ে দেখা আর জিহ্বা দিয়ে স্বীকার করা। তাবারীর ব্যাখ্যা চোখকে আরও কঠিন একটা কাজ দেয়: নিজের বিরুদ্ধে আল্লাহর প্রমাণগুলো দেখা। দুটো মিলিয়ে পড়লে ৯০:৮ প্রত্যেক পাঠককে জিজ্ঞেস করে, আপনার চোখ কি এতদিন দর্শক খুঁজে বেড়িয়েছে? নাকি সামনে রাখা নিদর্শনগুলো আর মানুষের প্রয়োজনগুলো দেখেছে?"
          },
          {
            "en": "A gift held up as a question asks for a reply in conduct. The man of 90:6 counted out what he had spent and wanted it seen. The verse answers by counting what he had been given, and the list is longer than his: sight, speech, the lips that guard it, and two roads shown, with the steep one waiting.",
            "bn": "প্রশ্নের আকারে সামনে ধরা দানের জবাব দিতে হয় আচরণ দিয়ে। ৯০:৬ আয়াতের লোকটি নিজের খরচ গুনে গুনে বলেছিল, চেয়েছিল সবাই দেখুক। আয়াত জবাব দেয় তাকে কী কী দেওয়া হয়েছিল, তা গুনে। আর সেই তালিকা তার তালিকার চেয়ে লম্বা: দৃষ্টি, কথা, কথাকে আগলে রাখা ঠোঁট, আর দেখিয়ে দেওয়া দুটি পথ, যার একটি খাড়া চড়াই, অপেক্ষায় আছে।"
          }
        ]
      }
    ]
  },
  "90:10": {
    "sections": [
      {
        "h": {
          "en": "Two Words, Two High Roads",
          "bn": "দুই শব্দে দুই উঁচু পথ"
        },
        "p": [
          {
            "en": "Wa-hadaynahu an-najdayn: and We showed him the two najds. The verse is two Arabic words, the last item in a list that began at 90:8 with two eyes and ran on through a tongue and two lips. The verb comes from the root h-d-y, to guide or to show the way, and its object is a dual. At-Tabari glosses the whole verse as: and We showed him the two roads. He then defines the noun in three words: a najd is a road on rising ground. Al-Baghawi gives the same definition.",
            "bn": "ওয়া হাদাইনাহুন নাজদাইন: আর আমি তাকে দুটি নাজদ দেখিয়েছি। আয়াতটি আরবিতে মাত্র দুটি শব্দ। ৯০:৮ আয়াতে দুটি চোখ দিয়ে যে তালিকা শুরু হয়েছিল, জিহ্বা আর দুটি ঠোঁট পেরিয়ে এখানে এসে তা শেষ হয়। ক্রিয়াটির ধাতু হ-দ-ই, যার অর্থ পথ দেখানো বা পথে চালানো। আর এর কর্মপদটি দ্বিবচন। তাবারী গোটা আয়াতের অর্থ করেন এভাবে: আমি তাকে দুটি রাস্তা দেখিয়েছি। তারপর শব্দটির সংজ্ঞা দেন তিনটি শব্দে: নাজদ হলো উঁচু জমিনের দিকে উঠে যাওয়া পথ। বাগাভীও একই সংজ্ঞা দেন।"
          },
          {
            "en": "Al-Qurtubi gives the word more body. Najd means height, he says, its plural is nujud, and the region of Najd took its name from standing above low-lying Tihamah; the two najds are therefore the two high roads. He cites a line of Imru' al-Qays as a witness for the usage, in which one party crosses the hollow of Nakhlah and another crosses the najd of Kabkab. Ma'arif al-Qur'an renders najd an elevated or conspicuous road, so that the dual names two high and conspicuous ways: of good and evil, or of success and destruction.",
            "bn": "কুরতুবী শব্দটিকে আরেকটু খুলে বলেন। নাজদ মানে উচ্চতা, বহুবচনে নুজূদ। নিচু তিহামার তুলনায় উঁচু বলেই নাজদ অঞ্চলের এই নাম। তাই নাজদাইন মানে দুটি উঁচু পথ। শব্দের এই ব্যবহারের সাক্ষী হিসেবে তিনি ইমরুল কায়সের একটি পঙ্‌ক্তি আনেন। তাতে এক দল পার হয় নাখলার নিচু উপত্যকা, আর আরেক দল পার হয় কাবকাবের নাজদ। মাআরিফুল কুরআন নাজদের অর্থ করে উঁচু বা চোখে পড়ার মতো পথ। ফলে দ্বিবচনটি বোঝায় দুটি উঁচু, স্পষ্ট পথ: ভালো আর মন্দের পথ, কিংবা সাফল্য আর ধ্বংসের পথ।"
          }
        ]
      },
      {
        "h": {
          "en": "From the Face to the Soul",
          "bn": "চেহারা পেরিয়ে অন্তরে"
        },
        "p": [
          {
            "en": "Where the verse stands matters. The three verses run as one question: have We not made for him two eyes, and a tongue and two lips, and shown him the two ways? The Muyassar folds them into a single sentence: eyes he sees with, a tongue and lips he speaks with, and We made clear to him the two ways of good and evil. The last gift is of a different kind from the others. Eyes and lips belong to the body. The two roads are a kind of knowledge.",
            "bn": "আয়াতটি কোথায় বসেছে, সেটা গুরুত্বপূর্ণ। তিনটি আয়াত মিলে একটিই প্রশ্ন: আমি কি তাকে দুটি চোখ দিইনি, আর জিহ্বা ও দুটি ঠোঁট, আর দেখাইনি দুটি পথ? মুয়াসসার তিনটিকে এক বাক্যে বেঁধে দেয়: দুটি চোখ, যা দিয়ে সে দেখে। জিহ্বা আর দুটি ঠোঁট, যা দিয়ে সে কথা বলে। আর আমি তার সামনে ভালো ও মন্দের দুটি পথ স্পষ্ট করে দিয়েছি। শেষ দানটি বাকিগুলোর মতো নয়। চোখ আর ঠোঁট শরীরের অংশ। দুটি পথ এক ধরনের জ্ঞান।"
          },
          {
            "en": "As-Sa'di marks the turn with a phrase of his own: then He said, among the favours of religion. He glosses the two najds as the way of good and the way of evil, and says Allah made clear to him guidance as distinct from misguidance, and sound conduct as distinct from error. The English abridgement of Ibn Kathir heads the verse in the same spirit: the ability to distinguish between good and evil is also a blessing. The list that began with the eye ends with the conscience, and it is still a list of gifts.",
            "bn": "বাঁকটা সা'দী চিহ্নিত করেন নিজের একটি কথায়: এরপর তিনি দ্বীনের নিয়ামতের কথা বললেন। দুই নাজদের অর্থ তিনি করেন ভালোর পথ আর মন্দের পথ। তাঁর কথায়, আল্লাহ তার সামনে হেদায়াতকে গোমরাহি থেকে আর সঠিক পথকে বিভ্রান্তি থেকে আলাদা করে স্পষ্ট করে দিয়েছেন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণও আয়াতটির শিরোনাম দেয় একই সুরে: ভালো আর মন্দের পার্থক্য করার ক্ষমতাও একটি নিয়ামত। চোখ দিয়ে যে তালিকা শুরু, তা শেষ হয় বিবেকে এসে। আর তালিকাটা তখনো দানেরই তালিকা।"
          }
        ]
      },
      {
        "h": {
          "en": "Shown, Not Driven",
          "bn": "পথ দেখানো, ঠেলে নেওয়া নয়"
        },
        "p": [
          {
            "en": "What does hadayna mean here? Three of the commentators reach for the same verb to explain it. Al-Qurtubi: We made the two clear to him. As-Sa'di: We made clear to him guidance from misguidance. The Muyassar: We made clear to him the two ways. In all three, the guidance of this verse is a showing, the lighting of both roads, and not a leading of the man by the hand down one of them. It is the same verb that 76:3 uses: We guided him to the way, whether he be grateful or ungrateful.",
            "bn": "এখানে হাদাইনা মানে কী? তিনজন তাফসীরকার এর ব্যাখ্যায় একই ক্রিয়া বেছে নেন। কুরতুবী বলেন: আমি পথ দুটি তার সামনে স্পষ্ট করে দিয়েছি। সা'দী বলেন: আমি তার সামনে হেদায়াতকে গোমরাহি থেকে আলাদা করে স্পষ্ট করেছি। মুয়াসসার বলে: আমি তার সামনে দুটি পথ স্পষ্ট করেছি। তিনজনের কাছেই এ আয়াতের হেদায়াত মানে দেখিয়ে দেওয়া, দুটি পথেই আলো ফেলা। হাত ধরে কোনো একটি পথে টেনে নিয়ে যাওয়া নয়। ৭৬:৩ আয়াতেও একই ক্রিয়া এসেছে: আমি তাকে পথ দেখিয়েছি, এখন সে হয় কৃতজ্ঞ হবে, নয়তো অকৃতজ্ঞ।"
          },
          {
            "en": "Al-Baghawi widens the pair. Most commentators, he says, take the two najds as the way of good and evil, of truth and falsehood, and of guidance and misguidance, and he sets 76:3 beside the verse. The three pairs are one reading said three ways. Whatever the field, conduct, belief or worship, there is a road that goes up and a road that goes down, and both have been pointed out. The road down is shown as well, and a road a person can see is a road a person can refuse.",
            "bn": "বাগাভী জোড়াটাকে আরও বড় করে দেখান। তাঁর কথায়, অধিকাংশ মুফাসসির দুই নাজদ বলতে বোঝেন ভালো ও মন্দের পথ, হক ও বাতিলের পথ, হেদায়াত ও গোমরাহির পথ। আয়াতটির পাশে তিনি রাখেন ৭৬:৩। তিনটি জোড়া আসলে একই ব্যাখ্যা, তিনভাবে বলা। আচরণ হোক, আকীদা হোক বা ইবাদত, প্রতিটি ক্ষেত্রেই একটা পথ উপরে ওঠে, আরেকটা নিচে নামে। আর দুটোই চিনিয়ে দেওয়া হয়েছে। নিচের পথটাও দেখানো হয়েছে। যে পথ চোখে দেখা যায়, সে পথে না যাওয়ার সিদ্ধান্তও নেওয়া যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Lamps on the Roads",
          "bn": "দুই পথে দুই বাতি"
        },
        "p": [
          {
            "en": "How was the showing done? Al-Qurtubi answers in a single clause: We made the two clear to him by the messengers We sent. On his reading, what lights the two roads is revelation, the prophets and the message they carried. Knowledge of the high road is not left to guesswork. It has been announced, by people sent to announce it, and whoever has heard that message has been shown the fork by the ones whose task was to show it.",
            "bn": "দেখানোটা হলো কীভাবে? কুরতুবী উত্তর দেন এক বাক্যে: আমি যে রাসূলদের পাঠিয়েছি, তাঁদের মাধ্যমে পথ দুটি তার সামনে স্পষ্ট করেছি। তাঁর ব্যাখ্যায় দুই পথে আলো ফেলে ওয়াহী, অর্থাৎ নবীগণ আর তাঁদের আনা বাণী। উঁচু পথের জ্ঞান আন্দাজের উপর ছেড়ে দেওয়া হয়নি। ঘোষণা দেওয়া হয়েছে, আর ঘোষণা দিয়েছেন তাঁরা, যাঁদের পাঠানোই হয়েছিল এ কাজে। যার কানে সেই বাণী পৌঁছেছে, তাকে মোড়টা দেখিয়ে দিয়েছেন সেই মানুষেরা, যাঁদের দায়িত্বই ছিল দেখানো।"
          },
          {
            "en": "Ma'arif al-Qur'an begins a step further in. Allah, it says, has equipped man with the ability to distinguish good from evil and right from wrong, and it cites 91:8: then He inspired the soul with its wickedness and its piety. Thus, it continues, man first receives guidance from his own conscience, and this is supported by the guidance of the prophets and the heavenly books, which make it clear. On this account conscience comes first in time, and revelation confirms what it senses and spells it out.",
            "bn": "মাআরিফুল কুরআন শুরু করে আরও ভেতর থেকে। তার কথায়, আল্লাহ মানুষকে ভালো-মন্দ আর ঠিক-বেঠিক চেনার ক্ষমতা দিয়েছেন। এর সমর্থনে সে আনে ৯১:৮ আয়াত: তারপর তিনি আত্মাকে তার পাপ আর তাকওয়ার বোধ দিয়েছেন। এরপর সে বলে, মানুষ প্রথম হেদায়াত পায় নিজের বিবেক থেকে। তারপর নবীগণের হেদায়াত আর আসমানী কিতাব সেটাকে সমর্থন করে এবং স্পষ্ট করে দেয়। এ ব্যাখ্যায় সময়ের হিসাবে বিবেক আগে আসে। ওয়াহী এসে বিবেক যা টের পায় তার সত্যতা নিশ্চিত করে, আর খুলে বলে।"
          },
          {
            "en": "The two accounts differ in emphasis, not in substance. Al-Qurtubi names the messengers and says nothing here of an inner sense; Ma'arif names both and puts the inner sense first. A reader can hold them together, as a compass set inside the soul and a map handed down to read it by. Both agree that the roads have been lit. They differ only on which lamp they mention first, and neither pictures the fork as a place of darkness.",
            "bn": "দুই ব্যাখ্যার পার্থক্য জোরের জায়গায়, মূল কথায় নয়। কুরতুবী এখানে রাসূলদের কথা বলেন, ভেতরের কোনো বোধের কথা বলেন না। মাআরিফুল কুরআন দুটোর কথাই বলে, আর ভেতরের বোধকে রাখে আগে। পাঠক চাইলে দুটোকে একসঙ্গে ধরতে পারেন। একটি যেন অন্তরে বসানো কম্পাস, অন্যটি উপর থেকে পাঠানো মানচিত্র, যা দেখে কম্পাসটা পড়তে হয়। পথে যে আলো পড়েছে, এ নিয়ে দুজনেই একমত। তফাত শুধু এই যে কোন বাতির কথা কে আগে বলেন। মোড়টাকে অন্ধকার জায়গা হিসেবে কেউই আঁকেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Able to Take Either Way",
          "bn": "দুই পথেই চলার সামর্থ্য"
        },
        "p": [
          {
            "en": "Why show both roads, and not only the good one? Ma'arif al-Qur'an answers plainly: man has been shown the two ways of good and evil, and of right and wrong, so that he may choose between the two. Obviously, it adds, he should choose the good way. Then comes a sentence about human make-up: in it there exists the ability to take either way. The showing and the ability belong together, for a road shown to someone who could not walk it would be no favour at all.",
            "bn": "শুধু ভালো পথটা না দেখিয়ে দুটো পথই কেন দেখানো হলো? মাআরিফুল কুরআন সোজাসুজি উত্তর দেয়: মানুষকে ভালো-মন্দ আর ঠিক-বেঠিকের দুটি পথ দেখানো হয়েছে, যাতে সে দুটির মধ্যে বেছে নিতে পারে। তারপর যোগ করে, বলাই বাহুল্য, তার উচিত ভালো পথটাই বেছে নেওয়া। এরপর মানুষের গঠন নিয়ে একটি বাক্য: তার স্বভাবের মধ্যেই দুই পথে চলার সামর্থ্য আছে। দেখানো আর সামর্থ্য একসঙ্গে চলে। যে হাঁটতেই পারে না, তাকে পথ দেখানো কোনো নিয়ামত হতো না।"
          },
          {
            "en": "That is as far as the verse is taken here. How human choice stands beside Allah's decree is a large question that theologians have long debated, and two words of the Qur'an are not the place to settle it; the commentaries fetched for this verse do not try. What they give is narrower, and enough to act on: the roads were shown, a person is able to walk either road, and the verses that follow ask what this man did with that.",
            "bn": "এ আয়াত নিয়ে এখানে এর বেশি এগোনো হচ্ছে না। মানুষের বেছে নেওয়া আর আল্লাহর তাকদীর কীভাবে পাশাপাশি থাকে, সেটা বড় প্রশ্ন। আলেমরা এ নিয়ে বহুকাল আলোচনা করেছেন। কুরআনের দুটি শব্দ সে প্রশ্নের মীমাংসার জায়গা নয়, আর এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলোও সে চেষ্টা করে না। তারা যা দেয়, তা আরও সীমিত, কিন্তু আমলের জন্য যথেষ্ট। পথ দেখানো হয়েছে, মানুষ দুটোর যেকোনোটায় চলতে পারে। আর পরের আয়াতগুলো জানতে চায়, এই লোকটি সেই সামর্থ্য দিয়ে কী করল।"
          },
          {
            "en": "At-Tabari and Ibn Kathir both set 76:2 and 76:3 beside this verse: We created man from a mingled drop to test him, and made him hearing and seeing; We guided him to the way, whether he be grateful or ungrateful. The parallel is close. Senses come first, then the way shown, then two possible answers. The surah of 90:10 leaves the answer unspoken at this point, and 76:3 says it aloud: the choice between the roads turns out to be a choice between gratitude and ingratitude.",
            "bn": "তাবারী ও ইবন কাসীর দুজনেই এ আয়াতের পাশে রাখেন ৭৬:২ ও ৭৬:৩: আমি মানুষকে মিশ্র শুক্রবিন্দু থেকে সৃষ্টি করেছি তাকে পরীক্ষা করার জন্য, আর তাকে বানিয়েছি শোনার ও দেখার ক্ষমতাসম্পন্ন। আমি তাকে পথ দেখিয়েছি, এখন সে হয় কৃতজ্ঞ হবে, নয়তো অকৃতজ্ঞ। মিলটা খুব কাছের। আগে ইন্দ্রিয়, তারপর পথ দেখানো, তারপর দুই রকম জবাবের সম্ভাবনা। ৯০:১০ আয়াতে এসে জবাবটা উচ্চারিত হয় না, ৭৬:৩ তা খোলাখুলি বলে দেয়। পথ বেছে নেওয়া আসলে শুকরিয়া আর নাশুকরির মধ্যে বেছে নেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "The Breasts Reading, in Brief",
          "bn": "স্তনের ব্যাখ্যা, সংক্ষেপে"
        },
        "p": [
          {
            "en": "One reading has been left aside so far, and the article on 90:8 sets it out in full. Some early authorities took an-najdayn as a mother's two breasts, the infant's two paths to milk: at-Tabari gives it from Ibn 'Abbas (RA) and ad-Dahhak, al-Qurtubi from 'Ikrimah, Sa'id ibn al-Musayyib and ad-Dahhak. The larger company, Ibn Mas'ud (RA), Ibn 'Abbas (RA), Mujahid and others, read good and evil. At-Tabari judged good and evil the sounder reading, because when Allah counts His favours in 76:2 and 76:3 He counts among them guiding man to the way.",
            "bn": "একটি ব্যাখ্যা এতক্ষণ পাশে রাখা ছিল। ৯০:৮ আয়াতের প্রবন্ধে সেটি বিস্তারিত আছে। প্রথম যুগের কেউ কেউ নাজদাইন বলতে বুঝেছেন মায়ের দুটি স্তন, শিশুর দুধ পাওয়ার দুই পথ। তাবারী এ মত আনেন ইবন আব্বাস (রাঃ) ও দাহহাক থেকে, কুরতুবী আনেন ইকরিমা, সাঈদ ইবনুল মুসাইয়িব আর দাহহাক থেকে। বড় দলটি, অর্থাৎ ইবন মাসউদ (রাঃ), ইবন আব্বাস (রাঃ), মুজাহিদ ও অন্যরা, পড়েছেন ভালো আর মন্দের পথ। তাবারী ভালো-মন্দের ব্যাখ্যাকেই বেশি সঠিক ধরেছেন। কারণ ৭৬:২ ও ৭৬:৩ আয়াতে আল্লাহ যখন নিজের নিয়ামত গোনেন, পথ দেখানোকেও সেখানে গোনেন।"
          },
          {
            "en": "Three details in the commentaries add to that picture. At-Tabari says he knows of no saying on the verse other than these two, so the field as he surveyed it held only good and evil, or the breasts. Among those for good and evil he also gives Ibn Zayd, whose gloss names the road of good and evil and who recited 76:3 with it. And the sources do not agree on every name: at-Tabari's reports have ar-Rabi' ibn Khuthaym say they are not the two breasts, while Ibn Kathir lists him among those reported to say they are.",
            "bn": "সংগৃহীত তাফসীরে আরও তিনটি খুঁটিনাটি আছে। তাবারী বলেন, এ আয়াত নিয়ে এই দুই মতের বাইরে আর কোনো কথা তাঁর জানা নেই। অর্থাৎ তাঁর সামনে ক্ষেত্রটিতে ছিল কেবল দুটি মত: ভালো-মন্দ, অথবা স্তন। ভালো-মন্দের পক্ষে তিনি ইবন যায়দকেও আনেন। তাঁর ব্যাখ্যায় এসেছে ভালো ও মন্দের পথের কথা, আর সঙ্গে তিনি পড়েছেন ৭৬:৩ আয়াত। আবার সব নামের বেলায় সূত্রগুলো একমত নয়। তাবারীর বর্ণনায় রবী' ইবন খুসাইম বলেন, এ দুটি স্তন নয়। অথচ ইবন কাসীর তাঁকে রাখেন তাঁদের দলে, যাঁদের থেকে স্তনের ব্যাখ্যা বর্ণিত।"
          },
          {
            "en": "A saying about the two najds, raised to the Prophet ﷺ, also appears under this verse. At-Tabari and Ibn Kathir give it from al-Hasan and Qatadah with no Companion named, and Ibn Kathir calls it mursal; his one linked version, from Anas (RA), runs only through Sinan ibn Sa'd, whom Ibn Ma'in trusted and Ahmad and an-Nasa'i called munkar al-hadith. It is mentioned here by topic only and not used. None of the fetched commentaries attaches a graded hadith to 90:10, and none gives an occasion of revelation for it.",
            "bn": "দুই নাজদ নিয়ে নবী ﷺ-এর নামে বর্ণিত একটি উক্তিও এ আয়াতের আলোচনায় আসে। তাবারী ও ইবন কাসীর এটি আনেন হাসান বসরী আর কাতাদা থেকে, মাঝে কোনো সাহাবীর নাম নেই, আর ইবন কাসীর একে মুরসাল বলেন। আনাস (রাঃ) থেকে তাঁর একমাত্র সংযুক্ত সূত্রটি চলে কেবল সিনান ইবন সা'দের মাধ্যমে। ইবন মাঈন তাঁকে নির্ভরযোগ্য বলেছেন, আর আহমাদ ও নাসাঈ বলেছেন মুনকারুল হাদীস। তাই এখানে শুধু বিষয়টির উল্লেখ রইল, ব্যবহার নয়। সংগৃহীত কোনো তাফসীর ৯০:১০ আয়াতের সঙ্গে মান নির্ধারিত কোনো হাদীস জোড়েনি, শানে নুযূলও দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowing the Low Road",
          "bn": "নিচের পথটাও চেনা"
        },
        "p": [
          {
            "en": "As-Sa'di closes his short note with a judgement on the whole list. These generous favours, he says, require of the servant that he fulfil Allah's rights, thank Allah for His favours, and not use them as help in disobeying Him. Then half a sentence turns the page: but this man did not do that. The gifts of 90:8 to 90:10, eyes, tongue, lips and the two roads, are not there to be admired. They are a debt to be paid in conduct.",
            "bn": "সা'দী তাঁর ছোট আলোচনা শেষ করেন পুরো তালিকা নিয়ে একটি রায় দিয়ে। তাঁর কথায়, এত বড় বড় নিয়ামতের দাবি হলো বান্দা আল্লাহর হক আদায় করবে, তাঁর নিয়ামতের জন্য শুকরিয়া আদায় করবে, আর সেগুলোকে তাঁর নাফরমানির কাজে লাগাবে না। তারপর আধা বাক্যে পাতা উল্টে যায়: কিন্তু এই লোক তা করেনি। ৯০:৮ থেকে ৯০:১০ পর্যন্ত চোখ, জিহ্বা, ঠোঁট আর দুটি পথের যে দান, তা শুধু মুগ্ধ হয়ে দেখার জিনিস নয়। এ এমন ঋণ, যা শোধ করতে হয় আচরণ দিয়ে।"
          },
          {
            "en": "It is worth pausing on what that makes of the knowledge of evil. As-Sa'di counts the showing of both roads among the favours of religion, and at-Tabari, defending the good-and-evil reading, calls guidance to the way of good one of the favours Allah counts on His servant. To know where the low road runs is part of the gift, because a pit that is marked can be stepped around. The danger the passage points to is not knowing too little. It is knowing, and turning aside anyway.",
            "bn": "মন্দের জ্ঞানকে এ কথা কোথায় দাঁড় করায়, সেটা একটু ভেবে দেখার মতো। সা'দী দুই পথ দেখানোকে দ্বীনের নিয়ামতের মধ্যে গোনেন। আর তাবারী ভালো-মন্দের ব্যাখ্যার পক্ষে যুক্তি দিতে গিয়ে বলেন, কল্যাণের পথে হেদায়াত সেইসব নিয়ামতের একটি, যা আল্লাহ বান্দার সামনে গুনে দেখান। নিচের পথটা কোথা দিয়ে গেছে, তা জানাও দানেরই অংশ। যে গর্তে চিহ্ন দেওয়া আছে, তা পাশ কাটিয়ে যাওয়া যায়। এ আয়াতগুলো যে বিপদের দিকে ইঙ্গিত করে, তা কম জানার বিপদ নয়। বিপদ হলো জেনেশুনেও মুখ ফিরিয়ে নেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Standing at the Fork",
          "bn": "মোড়ে দাঁড়িয়ে"
        },
        "p": [
          {
            "en": "The very next words are fa-la iqtahama al-'aqabah: yet he has not broken through the steep pass. The picture carries on from the najd. Both roads were shown on high ground, and the good one turns out to be a climb that has to be forced. What the pass is, and why it is steep, the verses from 90:12 onward explain. Here it is enough to see that the list of gifts ends at a fork, and the next sentence reports a refusal to climb.",
            "bn": "ঠিক পরের কথাগুলো হলো ফালাক তাহামাল আকাবা: তবু সে দুর্গম গিরিপথে ঢুকে পড়েনি। নাজদের ছবিটা এখানে এসে আরও এগোয়। দুটি পথই দেখানো হয়েছিল উঁচু জমিনে, আর দেখা গেল ভালো পথটা এমন চড়াই, যাতে জোর খাটিয়ে উঠতে হয়। গিরিপথটা কী আর কেন তা এত খাড়া, ৯০:১২ থেকে পরের আয়াতগুলো তা খুলে বলে। এখানে এটুকু দেখাই যথেষ্ট যে দানের তালিকা শেষ হয় একটা মোড়ে এসে, আর পরের বাক্যেই খবর আসে, লোকটি চড়তে রাজি হয়নি।"
          },
          {
            "en": "The man the passage describes boasted of wealth spent and thought no one saw him. The verse answers him and describes him; it licenses nothing against any living person or community. Its question points inward instead. Every reader has been shown the two roads in the same plain light, and every reader stands, most days, at some small fork between them. The verse does not ask whether the roads were visible. It treats that as settled, and leaves open only which one the feet will take.",
            "bn": "এই আয়াতগুলো যে লোকটির কথা বলে, সে খরচ করা সম্পদ নিয়ে বড়াই করত, আর ভাবত তাকে কেউ দেখেনি। আয়াতটি তাকে জবাব দেয়, তার ছবি আঁকে। কিন্তু কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতি দেয় না। এর প্রশ্ন বরং ভেতরের দিকে তাক করা। প্রত্যেক পাঠককে দুটি পথ দেখানো হয়েছে একই স্পষ্ট আলোয়। আর প্রায় প্রতিদিনই প্রত্যেকে কোনো না কোনো ছোট মোড়ে দাঁড়ান। পথ দুটি দেখা গিয়েছিল কি না, আয়াত তা জিজ্ঞেস করে না। ওটা মীমাংসিত ধরে নিয়ে শুধু খোলা রাখে, পা কোন পথে যাবে।"
          }
        ]
      }
    ]
  },
  "90:11": {
    "sections": [
      {
        "h": {
          "en": "Not a Word for Walking",
          "bn": "এ ক্রিয়া হাঁটার নয়"
        },
        "p": [
          {
            "en": "Fa-la qtahama al-'aqabah: yet he has not broken through the steep pass. The verse is three Arabic words, and its verb comes from the root q-h-m. Al-Qurtubi defines iqtiham as throwing oneself into a thing without stopping to deliberate. The words he lists beside it are all rough ones. A horse does this to its rider when it throws him on his face. Al-quhmah is a place of ruin, or a year of severe drought. Al-quham are the hard stretches of a road.",
            "bn": "ফালাক তাহামাল আকাবাহ: অথচ সে দুর্গম গিরিপথে ঝাঁপ দিয়ে তা পার হলো না। আরবিতে আয়াতটি তিনটি শব্দের, আর এর ক্রিয়ার ধাতু ক-হ-ম। কুরতুবীর সংজ্ঞায় ইকতিহাম মানে আগপাছ না ভেবে নিজেকে কোনো কিছুর মধ্যে ছুড়ে দেওয়া। পাশাপাশি তিনি এ ধাতুর আরও যেসব শব্দ আনেন, সবগুলোতেই রুক্ষতা আছে। ঘোড়া যখন সওয়ারিকে মুখ থুবড়ে ফেলে দেয়, তখনো এই ধাতু। কুহমাহ মানে ধ্বংসের জায়গা, আবার ভয়াবহ খরার বছরও। আর কুহাম হলো রাস্তার কঠিন অংশগুলো।"
          },
          {
            "en": "Other commentators keep the force and change the picture. Al-Baghawi says iqtiham is entering into a severe matter. Tantawi, in al-Tafsir al-Wasit, says it is entering with intensity, and gives an example: soldiers are said to do it when they enter enemy land with strength and speed, paying no heed to the risks. Ibn Kathir's gloss is a single word, entered. At-Tabari follows the movement to its end: he did not mount the pass, so as to cross it and gain it.",
            "bn": "অন্য তাফসীরকারেরা জোরটা ঠিক রাখেন, ছবিটা বদলান। বাগাভী বলেন, ইকতিহাম মানে কঠিন কোনো ব্যাপারে ঢুকে পড়া। তানতাবী তাঁর আত-তাফসীরুল ওয়াসীতে বলেন, তীব্রতার সঙ্গে ঢোকা। উদাহরণও দেন: সৈন্যরা যখন বিপদের পরোয়া না করে শক্তি আর গতি নিয়ে শত্রুর জমিনে ঢোকে, তখন এই শব্দ বলা হয়। ইবন কাসীর অর্থ করেন এক শব্দে: প্রবেশ করল। তাবারী চলাটাকে শেষ পর্যন্ত নিয়ে যান: সে গিরিপথে চড়ল না, যাতে তা পাড়ি দিয়ে জয় করে নিতে পারে।"
          },
          {
            "en": "A reader's remark follows. The man's failure is not described as ignorance or as a wrong turn. He is not said to have climbed and slipped. He never went in. The verb asks for a moment when weighing stops and the body moves, and that moment did not come. This is no praise of recklessness, since the deeds named from 90:13 onward are exact and sensible. It is a word about the hesitation that outlives every good reason for it.",
            "bn": "এবার পাঠক হিসেবে একটা কথা। লোকটির ব্যর্থতাকে অজ্ঞতা বলা হয়নি, ভুল মোড় নেওয়াও বলা হয়নি। সে উঠতে গিয়ে পা পিছলে পড়েছে, এমনও নয়। সে ঢোকেইনি। ক্রিয়াটি এমন এক মুহূর্ত চায়, যখন হিসাব কষা থামে আর শরীর নড়ে ওঠে। সেই মুহূর্ত তার জীবনে এল না। এতে বেপরোয়া হওয়ার প্রশংসা নেই, কারণ ৯০:১৩ থেকে যে কাজগুলোর নাম আসে সেগুলো সুনির্দিষ্ট আর বিবেচনার কাজ। কথাটা সেই দ্বিধা নিয়ে, যার পেছনে আর কোনো যুক্তি বাকি নেই, তবু দ্বিধাটা থেকে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Climb and a Shelter",
          "bn": "চড়াইও বটে, আশ্রয়ও বটে"
        },
        "p": [
          {
            "en": "What is an 'aqabah? Tantawi says that at its origin the word means a rugged road in a mountain. Ma'arif al-Qur'an gives it a wider range: a hill, a high place or a steep road, and also the low ground between two mountains, a valley. It then describes a use for such ground. A man pursued by an enemy saves himself by climbing to the summit, or escapes by going down into the valley. In the same way, it says, righteous deeds save a person from the punishment of the Hereafter.",
            "bn": "আকাবাহ আসলে কী? তানতাবী বলেন, মূলে শব্দটির অর্থ পাহাড়ের বন্ধুর পথ। মাআরিফুল কুরআন অর্থটা আরও ছড়িয়ে দেয়: টিলা, উঁচু জায়গা বা খাড়া পথ, আবার দুই পাহাড়ের মাঝের নিচু জমি, অর্থাৎ উপত্যকাও। তারপর এমন জায়গা কী কাজে লাগে তা বলে। শত্রু যাকে তাড়া করছে, সে চূড়ায় উঠে নিজেকে বাঁচায়, কিংবা উপত্যকায় নেমে পালায়। মাআরিফ বলে, নেক আমলও তেমনি মানুষকে আখিরাতের শাস্তি থেকে বাঁচায়।"
          },
          {
            "en": "Set side by side, the two explanations show two faces of one mountain. Seen from below it is rugged, and the word warns of the cost. Seen by someone being chased it is the safest place in sight. The Muyassar puts cost and safety into one short sentence: why then did he not get past the hardship of the Hereafter by spending his wealth, and so be safe? Al-Qurtubi's opening line ends on the same word, fa-ya'man, so that he would be safe. The climb was also the way out.",
            "bn": "দুটি ব্যাখ্যা পাশাপাশি রাখলে একই পাহাড়ের দুই চেহারা দেখা যায়। নিচ থেকে তাকালে তা বন্ধুর, শব্দটা তখন কষ্টের কথা জানিয়ে দেয়। আর যাকে কেউ তাড়া করছে, তার চোখে সেটাই সবচেয়ে নিরাপদ জায়গা। মুয়াসসার কষ্ট আর নিরাপত্তা দুটোকেই এক ছোট বাক্যে আনে: তবে কেন সে নিজের সম্পদ খরচ করে আখিরাতের কষ্ট পার হলো না, তাহলে তো নিরাপদ হয়ে যেত? কুরতুবীর প্রথম বাক্যও শেষ হয় একই শব্দে, ফা-ইয়া'মান, অর্থাৎ যাতে সে নিরাপদ হয়। এই চড়াই ছিল বাঁচার রাস্তাও।"
          }
        ]
      },
      {
        "h": {
          "en": "So Why Not, After All This",
          "bn": "এত কিছু পেয়েও কেন নয়"
        },
        "p": [
          {
            "en": "The verse opens with fa, a single letter that ties it to what came before. Tantawi says the letter builds this sentence on the ones preceding it, and he spells out the joined meaning: We gave the man two eyes, a tongue and two lips, and showed him the two ways, so why, after all these blessings, did he not do what pleases Us? The aim of the verse, in his words, is to urge people to do good in place of evil. The gifts of 90:8 to 90:10 thus become the first half of a question.",
            "bn": "আয়াতের শুরুতে ফা, মাত্র একটি হরফ, যা একে আগের কথার সঙ্গে বেঁধে দেয়। তানতাবী বলেন, এই হরফ বাক্যটিকে দাঁড় করায় আগের বাক্যগুলোর উপর। জোড়া লাগানো অর্থটাও তিনি খুলে বলেন: আমি মানুষকে দুটি চোখ, জিহ্বা আর দুটি ঠোঁট দিলাম, দুটি পথও দেখালাম। এত নিয়ামতের পরও সে কেন এমন কাজ করল না, যাতে আমি সন্তুষ্ট হই? তাঁর কথায়, আয়াতের উদ্দেশ্য মন্দের বদলে ভালো কাজে উৎসাহ দেওয়া। ৯০:৮ থেকে ৯০:১০ আয়াতের দানগুলো এভাবে হয়ে যায় একটা প্রশ্নের প্রথম অর্ধেক।"
          },
          {
            "en": "He then quotes az-Zamakhshari, the author of al-Kashshaf, who hears a statement where others hear a question, and yet makes the same link: he did not give thanks for those favours through righteous deeds. On this account the steep pass is what gratitude looks like once it leaves the tongue. The reflection on 90:8 carries as-Sa'di's similar remark about what such gifts demand, and the one on 90:10 follows the two high roads. What 90:11 adds is the verdict. The eyes saw, the roads were plain, and the feet stayed where they were.",
            "bn": "এরপর তিনি কাশশাফের লেখক যামাখশারীর কথা আনেন। অন্যরা যেখানে প্রশ্ন শোনেন, তিনি সেখানে শোনেন বিবৃতি, তবু যোগসূত্রটা একই রাখেন: নেক আমল দিয়ে সে ওইসব নিয়ামতের শোকর আদায় করল না। এভাবে দেখলে শোকর যখন মুখ ছেড়ে কাজে নামে, তখন তার চেহারাই হলো এই দুর্গম গিরিপথ। এমন দান মানুষের কাছে কী দাবি করে, সে বিষয়ে সা'দীর কাছাকাছি একটি কথা আছে ৯০:৮ আয়াতের আলোচনায়। আর দুই উঁচু পথের কথা আছে ৯০:১০-এর আলোচনায়। ৯০:১১ যোগ করে রায়টুকু। চোখ দেখেছে, পথও স্পষ্ট ছিল, কিন্তু পা দুটো নড়েনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Denied, Asked, or Wished",
          "bn": "অস্বীকার, প্রশ্ন, না বদদোয়া"
        },
        "p": [
          {
            "en": "How should fa-la be heard? At-Tabari's own paraphrase and as-Sa'di's are plain denials: he did not. Ibn Zayd heard a question, and at-Tabari preserves his words: did he not take the road from which come rescue and good? Al-Baghawi ascribes that reading to Ibn Zayd and a group, and the Muyassar follows it. Al-Qurtubi adds a third, with it is said and no name: the words run like a prayer against someone, may he not be saved. The reflection on 90:12 gives the grammar and the witnesses for each.",
            "bn": "ফালা শব্দটা কীভাবে শুনব? তাবারীর নিজের ব্যাখ্যা আর সা'দীর ব্যাখ্যা সোজাসুজি অস্বীকৃতি: সে করেনি। ইবন যায়দ শুনেছেন প্রশ্ন, তাবারী তাঁর কথা ধরে রেখেছেন: সে কি সেই পথ ধরল না, যে পথে আছে মুক্তি আর কল্যাণ? বাগাভী এই পাঠকে ইবন যায়দ ও একদল আলেমের বলে জানান, মুয়াসসারও এ পথেই চলে। কুরতুবী তৃতীয় একটি মত আনেন 'বলা হয়' বলে, কারও নাম না নিয়ে: কথাটা কারও বিরুদ্ধে দোয়ার মতো, সে যেন রক্ষা না পায়। প্রতিটির ব্যাকরণ আর সাক্ষ্য আছে ৯০:১২ আয়াতের আলোচনায়।"
          },
          {
            "en": "Those who hear a denial must explain why la comes only once, since Arabic usually repeats it in such a place. What they supply differs. At-Tabari fills the gap with the deeds that follow: he did not do this, nor this, nor this. Az-Zamakhshari, as Tantawi quotes him, does likewise: he neither freed a neck nor fed a needy person. Al-Farra' and az-Zajjaj, in al-Qurtubi, allow the gap to be filled from 90:17: he did not break through the pass, nor did he believe. One answer looks at the man's hands, the other at his heart.",
            "bn": "যাঁরা অস্বীকৃতি শোনেন, তাঁদের একটা কথার জবাব দিতে হয়: লা এখানে একবারই কেন এল, আরবিতে তো এমন জায়গায় সাধারণত তা আবার আসে। ফাঁকটা তাঁরা ভরেন আলাদা আলাদা কথা দিয়ে। তাবারী ভরেন পরের কাজগুলো দিয়ে: সে এটাও করেনি, ওটাও না, সেটাও না। তানতাবীর উদ্ধৃতিতে যামাখশারীও তা-ই বলেন: সে দাসও মুক্ত করেনি, মিসকীনকেও খাওয়ায়নি। কুরতুবীর বর্ণনায় ফাররা ও যাজ্জাজ বলেন, ফাঁকটা ৯০:১৭ থেকে ভরা চলে: সে গিরিপথ পার হয়নি, ঈমানও আনেনি। এক উত্তরের চোখ লোকটির হাতের দিকে, অন্যটির চোখ তার অন্তরের দিকে।"
          },
          {
            "en": "Tantawi lets two of the readings stand. He begins with la in the sense of halla, why not, a word that urges, and then says it is also sound to leave la in its true meaning, which is negation. The difference can be felt. A denial closes an account, while a why not is spoken to someone who could still move, even when the man it describes did not. This article takes no side between them.",
            "bn": "তানতাবী দুটি পাঠকেই জায়গা দেন। শুরু করেন লা-কে হাল্লা অর্থে নিয়ে, অর্থাৎ কেন নয়, যে শব্দে তাগাদা থাকে। তারপর বলেন, লা-কে তার আসল অর্থে, মানে না-সূচক অর্থে রাখাও সঠিক। তফাতটা টের পাওয়া যায়। অস্বীকৃতি হিসাবের খাতা বন্ধ করে দেয়। আর 'কেন নয়' বলা হয় এমন কাউকে, যে এখনো নড়তে পারে, যদিও যার কথা বলা হচ্ছে সে নড়েনি। দুয়ের মধ্যে কোনো পক্ষ এ লেখা নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ahead of Him, or Around Him",
          "bn": "সামনে, নাকি চারপাশেই"
        },
        "p": [
          {
            "en": "Where does the pass stand? Many early answers put it in the next world. At-Tabari relays a mountain in Hell from Ibn 'Umar (RA), a pass in Hell from al-Hasan, and a pass before the Bridge from Qatada. Al-Baghawi and al-Qurtubi relay from Mujahid, ad-Dahhak and al-Kalbi that it is the Bridge itself, laid over Hell. The reflection on 90:12 lists these views in full. None of the commentaries read here raises any of them to the Prophet ﷺ.",
            "bn": "গিরিপথটা কোথায়? প্রথম যুগের অনেকেই একে রাখেন পরকালে। তাবারী ইবন উমর (রাঃ) থেকে আনেন জাহান্নামের এক পাহাড়ের কথা, হাসান থেকে জাহান্নামের এক গিরিপথের কথা, আর কাতাদা থেকে পুলের আগের এক গিরিপথের কথা। বাগাভী ও কুরতুবী মুজাহিদ, দাহহাক ও কালবী থেকে জানান, এ হলো খোদ সেই পুল, যা জাহান্নামের উপর পাতা হবে। মতগুলো পুরোপুরি সাজানো আছে ৯০:১২ আয়াতের আলোচনায়। এখানে পড়া কোনো তাফসীর এর একটিকেও নবী ﷺ পর্যন্ত পৌঁছায়নি।"
          },
          {
            "en": "Al-Baghawi keeps one vivid part of that last view: some people cross like a flash of lightning, some like a storm wind, some like a rider, some running, some walking, and some crawling. A crossing at such different speeds also appears in a long hadith of Abu Sa'id al-Khudri (RA) in al-Bukhari (7439). That hadith concerns the Bridge. It does not mention this verse, and it does not call the Bridge an 'aqabah, so it cannot settle which view is right.",
            "bn": "শেষ মতটির একটা জীবন্ত অংশ বাগাভী ধরে রেখেছেন। কেউ পার হবে বিদ্যুৎচমকের মতো, কেউ ঝড়ো বাতাসের মতো, কেউ ঘোড়সওয়ারের মতো, কেউ দৌড়ে, কেউ হেঁটে, কেউ হামাগুড়ি দিয়ে। এমন ভিন্ন ভিন্ন গতিতে পার হওয়ার কথা বুখারীতে আবু সাঈদ খুদরী (রাঃ)-এর একটি দীর্ঘ হাদীসেও আছে (৭৪৩৯)। তবে সে হাদীস পুলের কথা বলে। তাতে এ আয়াতের উল্লেখ নেই, পুলকে আকাবাহও বলা হয়নি। তাই কোন মত ঠিক, তা দিয়ে সে ফয়সালা হয় না।"
          },
          {
            "en": "Others find the pass in this life. Al-Baghawi calls it a parable Allah struck for struggling against the self, desire and Satan in works of goodness, and al-Qurtubi quotes al-Hasan to the same effect. Yet the two placings meet in one line. Al-Baghawi and al-Qurtubi report from al-Hasan and Qatada that it is a severe pass in the Fire, so break through it by obeying Allah. On their saying the pass lies there, and the crossing is done here.",
            "bn": "অন্যরা গিরিপথটা খুঁজে পান এই জীবনেই। বাগাভী একে বলেন আল্লাহর দেওয়া উপমা: নেক কাজে নফস, খেয়ালখুশি আর শয়তানের বিরুদ্ধে লড়াইয়ের উপমা। কুরতুবী হাসানের মুখে একই মর্মের কথা আনেন। তবু দুই মত এসে মেলে এক বাক্যে। বাগাভী ও কুরতুবী হাসান আর কাতাদা থেকে জানান: এ আগুনের ভেতরের এক কঠিন গিরিপথ, তাই আল্লাহর আনুগত্য দিয়ে তা পার হও। তাঁদের কথা ধরলে গিরিপথ ওখানে, কিন্তু পার হওয়ার কাজটা এখানে।"
          }
        ]
      },
      {
        "h": {
          "en": "Wealth on the Wrong Road",
          "bn": "সম্পদ গেল ভুল পথে"
        },
        "p": [
          {
            "en": "In 90:6 the man boasted of the wealth he had gone through. Al-Qurtubi opens his comment on 90:11 by turning that boast around: why did he not spend his wealth, which he claims to have spent in enmity to Muhammad ﷺ, on breaking through the pass, and so be safe? Al-Baghawi gives the same as the view of Ibn Zayd and a group, and adds the comparison: that would have been better for him than spending it in enmity to Muhammad ﷺ.",
            "bn": "৯০:৬ আয়াতে লোকটি বড়াই করেছিল কত সম্পদ সে উড়িয়েছে তা নিয়ে। ৯০:১১-এর আলোচনা কুরতুবী শুরুই করেন সেই বড়াইকে উল্টে দিয়ে: যে সম্পদ সে মুহাম্মাদ ﷺ-এর শত্রুতায় খরচ করেছে বলে দাবি করে, তা গিরিপথ পার হতে খরচ করল না কেন? তাহলে তো নিরাপদ হয়ে যেত। বাগাভী একই কথা আনেন ইবন যায়দ ও একদল আলেমের মত হিসেবে, সঙ্গে তুলনাটাও জুড়ে দেন: মুহাম্মাদ ﷺ-এর শত্রুতায় খরচ করার চেয়ে সেটাই তার জন্য ভালো হতো।"
          },
          {
            "en": "Al-Qurtubi also records a view that takes the breaking through as a figure of speech: did he shoulder weighty matters by spending his wealth in obedience to his Lord, and by believing in Him? The means were never missing. By his own account he had plenty and had let it go. The reproach is about direction, for the same money that went down could have gone up. The deeds the Qur'an has in mind are treated in the reflections on 90:13, 90:15 and 90:16.",
            "bn": "কুরতুবী আরেকটি মতও উল্লেখ করেন, যাতে গিরিপথ পার হওয়া কথাটা রূপক: সে কি তার রবের আনুগত্যে সম্পদ খরচ করে আর তাঁর উপর ঈমান এনে ভারী কোনো দায়িত্ব কাঁধে নিয়েছে? সামর্থ্যের অভাব কখনোই ছিল না। তার নিজের কথাতেই তার ছিল প্রচুর, আর তা সে হাতছাড়াও করেছে। তিরস্কারটা খরচের দিক নিয়ে। যে টাকা নিচের দিকে নেমে গেল, সেই টাকাই উপরে উঠতে পারত। কুরআন ঠিক কোন কাজগুলোর কথা বলছে, ৯০:১৩, ৯০:১৫ ও ৯০:১৬ আয়াতের আলোচনায় তা এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Weight That Kept Him Down",
          "bn": "যে টানে সে নিচেই রইল"
        },
        "p": [
          {
            "en": "As-Sa'di gives a cause in half a line: he did not break through it and cross over it, because he follows his desires. Al-Baghawi describes the same man from the other side: he did not load hardship upon himself by freeing a slave or giving food. Tantawi explains why the image suits. The pass stands for struggling with the self and forcing it against its whim and appetite, because these deeds are hard on the self, and the one who does them is like a man labouring along a rugged road.",
            "bn": "সা'দী কারণটা বলেন আধখানা বাক্যে: সে গিরিপথে ঝাঁপ দেয়নি, পারও হয়নি, কারণ সে নিজের খেয়ালখুশির পেছনে চলে। বাগাভী একই মানুষকে দেখান অন্য দিক থেকে: দাস মুক্ত করে বা খাবার দিয়ে সে নিজের উপর কষ্টের ভার নেয়নি। ছবিটা কেন মানায়, তা বোঝান তানতাবী। গিরিপথ মানে এখানে নফসের সঙ্গে লড়াই, তাকে তার ইচ্ছা আর লালসার উল্টো দিকে জোর করে চালানো। কারণ এসব কাজ নফসের কাছে কঠিন, আর যে তা করে সে যেন বন্ধুর পথে কষ্ট করে এগোনো মানুষ।"
          },
          {
            "en": "A well-known hadith draws the same map. Muslim (2822) records from Anas ibn Malik (RA) that the Prophet ﷺ spoke of Paradise as ringed by things people find hard, and of the Fire as ringed by what they crave. The reflection on 3:142 gives the wording. It is a general narration, and no commentary read here attaches it to this verse. Still, it sits well beside as-Sa'di's remark: a man who goes only where desire leads will never find himself on a steep road, since desire does not lead there.",
            "bn": "সুপরিচিত একটি হাদীসেও একই মানচিত্র আঁকা আছে। মুসলিম (২৮২২) আনাস ইবন মালিক (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ জানিয়েছেন যে জান্নাতের চারপাশ ঘিরে আছে মানুষের কাছে কঠিন লাগা সব জিনিস, আর জাহান্নামের চারপাশে আছে তাদের লোভের জিনিস। পুরো কথাটা আছে ৩:১৪২ আয়াতের আলোচনায়। বর্ণনাটি সাধারণ, এখানে পড়া কোনো তাফসীর একে এ আয়াতের সঙ্গে জোড়েনি। তবু সা'দীর কথার পাশে এটি বেশ মানায়। যে শুধু খেয়ালখুশির টানে চলে, খাড়া পথে সে কোনোদিন পৌঁছাবে না, কারণ খেয়ালখুশি ওদিকে নিয়েই যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Other Place This Root Appears",
          "bn": "এই ধাতু আর যেখানে আছে"
        },
        "p": [
          {
            "en": "The root of this verb occurs in only one other verse of the Qur'an. In 38:59 a crowd is muqtahim, plunging in, and what it plunges into is the Fire; the reflection on that verse tells the scene. The hadith of the moths, in al-Bukhari (6483) from Abu Hurayrah (RA), uses the verb as well. Its Arabic has the insects, and then people, plunging into a fire while the Prophet ﷺ holds them back. Its wording is quoted in the reflection on 26:3. The commentaries read here do not draw this link; it is our own observation.",
            "bn": "এ ক্রিয়ার ধাতু কুরআনের আর একটিমাত্র আয়াতে আছে। ৩৮:৫৯ আয়াতে একটা দল মুকতাহিম, অর্থাৎ ঝাঁপিয়ে ঢুকছে, আর ঢুকছে আগুনে। সেই দৃশ্যের কথা আছে ওই আয়াতের আলোচনায়। বুখারীতে আবু হুরাইরা (রাঃ) থেকে বর্ণিত পতঙ্গের হাদীসেও (৬৪৮৩) এই ক্রিয়া আছে। তার আরবিতে প্রথমে পোকামাকড়, তারপর মানুষ আগুনে ঝাঁপ দেয়, আর নবী ﷺ তাদের টেনে ধরে রাখেন। কথাগুলো উদ্ধৃত আছে ২৬:৩ আয়াতের আলোচনায়। এখানে পড়া তাফসীরগুলো এই যোগসূত্র টানেনি, এ আমাদের নিজেদের পর্যবেক্ষণ।"
          },
          {
            "en": "Placed together, the three texts say something uncomfortable about courage. People do not lack the power to throw themselves into things. They do it downhill every day, without deliberation, exactly as al-Qurtubi defines the word. What 90:11 misses in this man is the same leap in the other direction. His energy went to what was easy to want, and the verse asks why none of it was turned toward the slope.",
            "bn": "তিনটি কথা পাশাপাশি রাখলে সাহস নিয়ে একটা অস্বস্তিকর সত্য বেরিয়ে আসে। নিজেকে কোনো কিছুর মধ্যে ছুড়ে দেওয়ার শক্তি মানুষের কম নেই। নিচের দিকে সে রোজই ঝাঁপ দেয়, আগপাছ না ভেবে, কুরতুবী শব্দটির সংজ্ঞা যেভাবে দিয়েছেন ঠিক সেভাবে। ৯০:১১ এই মানুষটির মধ্যে খুঁজে পায় না উল্টো দিকের সেই একই ঝাঁপ। তার শক্তি খরচ হয়ে গেছে এমন সব জিনিসে, যা চাইতে কষ্ট হয় না। আয়াত জানতে চায়, তার একটুও কেন কোনোদিন চড়াইয়ের দিকে ফিরল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Qatada Answers in the Imperative",
          "bn": "কাতাদার জবাব আদেশের সুরে"
        },
        "p": [
          {
            "en": "The verse speaks about a man in the third person, and he is given no reply. Qatada supplied one. In at-Tabari's report he says of the pass: it is a severe plunge, so plunge into it by obeying Allah. He takes the verb the man failed to do and hands it, as a command, to everyone listening. That is a sound way to hear a reproach aimed at someone else: obey it oneself.",
            "bn": "আয়াতটি কথা বলে একজন মানুষকে নিয়ে, তার হয়ে কোনো জবাব সেখানে নেই। জবাবটা জোগান কাতাদা। তাবারীর বর্ণনায় গিরিপথ নিয়ে তিনি বলেন: এ এক কঠিন ঝাঁপ, তাই আল্লাহর আনুগত্য দিয়ে এতে ঝাঁপ দাও। লোকটি যে কাজ করেনি, সেই ক্রিয়াটাই তিনি আদেশ বানিয়ে তুলে দেন সব শ্রোতার হাতে। অন্য কাউকে করা তিরস্কার শোনার এ এক ভালো উপায়: নিজে তা মেনে চলা।"
          },
          {
            "en": "The commentaries read here give no occasion of revelation for 90:11 and attach no sound hadith that says what the pass is; the narrations al-Qurtubi places here, on freeing a slave, belong to 90:13. The verse describes the boaster of this passage and licenses nothing against any living person or community. Nobody can see from outside which slopes another person has climbed. Each reader can know only his own: the slope he has walked around for years, and the day he finally goes in.",
            "bn": "এখানে পড়া তাফসীরগুলো ৯০:১১ নাযিলের কোনো বিশেষ প্রেক্ষাপট জানায় না। গিরিপথ কী, তা বলে দেয় এমন কোনো সহীহ হাদীসও আয়াতটির সঙ্গে জোড়ে না। দাস মুক্তি নিয়ে কুরতুবী এখানে যে বর্ণনাগুলো এনেছেন, সেগুলো ৯০:১৩ আয়াতের বিষয়। আয়াতটি এই অংশের বড়াই করা লোকটির বর্ণনা দেয়। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি এতে নেই। কে কোন চড়াই পেরিয়েছে, বাইরে থেকে তা কেউ দেখতে পায় না। প্রত্যেকে জানে শুধু নিজেরটা: বছরের পর বছর যার চারপাশে ঘোরা হলো, আর যেদিন শেষমেশ তাতে নামা হলো।"
          }
        ]
      }
    ]
  },
  "90:12": {
    "sections": [
      {
        "h": {
          "en": "A Question Held Open",
          "bn": "যে প্রশ্ন খোলা রাখা হলো"
        },
        "p": [
          {
            "en": "Wa ma adraka ma al-'aqabah: and what can make you know what the steep pass is? The verse is four Arabic words and carries no answer of its own. It follows 90:11, which says of man fa-la qtahama al-'aqabah, he did not break through the pass, and then it stops. At-Tabari paraphrases it as a question put to the Prophet ﷺ: what thing has made you aware, O Muhammad, of what the pass is? Then, he says, Allah explained to him what the pass is, what rescue from it is, and how it is broken through.",
            "bn": "ওয়া মা আদরাকা মাল আকাবাহ: তুমি কি জানো, সেই দুর্গম গিরিপথ কী? আয়াতটি আরবিতে চারটি শব্দের, আর এর ভেতরে নিজের কোনো উত্তর নেই। এর আগে ৯০:১১ মানুষের ব্যাপারে বলেছে, ফালা কতাহামাল আকাবাহ, সে গিরিপথ ভেদ করে এগোয়নি। তারপর এখানে এসে থেমে যায়। তাবারী একে নবী ﷺ-এর প্রতি এক প্রশ্ন হিসেবে খুলে বলেন: হে মুহাম্মাদ, কোন জিনিস তোমাকে জানিয়েছে গিরিপথটা কী? তাঁর ভাষায়, এরপর আল্লাহ তাঁকে বুঝিয়ে দিলেন গিরিপথ কী, তা থেকে মুক্তি কীসে, আর কীভাবে তা ভেদ করে পার হতে হয়।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both read a word left unsaid. The full sense, they say, is: and what can make you know what breaking through the pass is? The question is about an act, not only a place. Al-Qurtubi also names its purpose: this is a magnifying of the duty to hold fast to the matter of the religion, and the address is to the Prophet ﷺ so that he may be taught what breaking through means. As-Sa'di adds one short clause about the man of 90:11: this pass is hard on him.",
            "bn": "কুরতুবী আর বাগাভী দুজনেই এখানে একটি উহ্য শব্দ ধরেন। তাঁদের মতে পুরো অর্থ দাঁড়ায়: তুমি কি জানো, গিরিপথ ভেদ করা কাকে বলে? প্রশ্নটা তাহলে শুধু একটা জায়গা নিয়ে নয়, একটা কাজ নিয়ে। কুরতুবী প্রশ্নের উদ্দেশ্যও বলে দেন। দ্বীনের বিষয়কে আঁকড়ে ধরার দায়িত্ব কত বড়, এখানে সেটাই তুলে ধরা হয়েছে। আর সম্বোধন নবী ﷺ-এর প্রতি, যেন তাঁকে শেখানো হয় গিরিপথ ভেদ করা মানে কী। সা'দী ৯০:১১-এর সেই লোকটির ব্যাপারে ছোট্ট একটি কথা যোগ করেন: এই গিরিপথ তার জন্য কঠিন।"
          }
        ]
      },
      {
        "h": {
          "en": "Told, or Left Untold",
          "bn": "জানানো হবে, নাকি হবে না"
        },
        "p": [
          {
            "en": "Al-Baghawi and al-Qurtubi both record a rule from Sufyan ibn 'Uyaynah about this phrase. Everything of which the Qur'an says wa ma adraka, and what can make you know, He told him; everything of which it says wa ma yudrika, and what can make you perceive, He did not tell him. The difference is one verb, past in the first phrase and present in the second, and on Sufyan's reading it signals whether an answer is coming. Here the answer does come, at once, in the verses that follow.",
            "bn": "বাগাভী ও কুরতুবী দুজনেই এই বাক্যাংশ নিয়ে সুফিয়ান ইবন উয়াইনার একটি নিয়ম উল্লেখ করেন। কুরআন যেখানে বলেছে ওয়া মা আদরাকা, তুমি কি জানো, সে বিষয়ে আল্লাহ তাঁকে জানিয়ে দিয়েছেন। আর যেখানে বলেছে ওয়া মা ইউদরীকা, তুমি কীভাবে বুঝবে, সে বিষয়ে জানাননি। তফাত কেবল একটি ক্রিয়ায়: প্রথমটিতে অতীত কাল, দ্বিতীয়টিতে বর্তমান। সুফিয়ানের পাঠে এই তফাতই জানিয়ে দেয় উত্তর আসছে কি না। এখানে উত্তর আসে, আর আসে সঙ্গে সঙ্গেই, পরের আয়াতগুলোতে।"
          },
          {
            "en": "The Qur'an's own usage lets a reader test the rule. And what can make you know what al-Hutamah is, in 104:5, is answered in 104:6: the fire of Allah, kindled. And what can make you know what the Night of Decree is, in 97:2, is answered in 97:3: it is better than a thousand months. But and what can make you perceive, in 33:63 and 42:17, is followed only by perhaps the Hour is near, and 33:63 has already said that its knowledge is with Allah alone. The steep pass belongs to the first kind: it is named.",
            "bn": "কুরআনের নিজের ব্যবহার দিয়েই পাঠক নিয়মটা যাচাই করে দেখতে পারেন। ১০৪:৫ আয়াতে প্রশ্ন, তুমি কি জানো হুতামা কী? উত্তর ১০৪:৬ আয়াতে: আল্লাহর প্রজ্বলিত আগুন। ৯৭:২ আয়াতে প্রশ্ন, তুমি কি জানো কদরের রাত কী? উত্তর ৯৭:৩ আয়াতে: তা হাজার মাসের চেয়ে উত্তম। কিন্তু ৩৩:৬৩ ও ৪২:১৭ আয়াতে ওয়া মা ইউদরীকা-র পরে আসে শুধু এটুকু: হয়তো কিয়ামত কাছেই। আর ৩৩:৬৩ আগেই বলে দিয়েছে, এর জ্ঞান কেবল আল্লাহর কাছে। দুর্গম গিরিপথ পড়েছে প্রথম দলে। এর নাম বলে দেওয়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Negative Standing Alone",
          "bn": "একা দাঁড়ানো একটি 'লা'"
        },
        "p": [
          {
            "en": "The question looks back at 90:11, and that verse holds a puzzle in its first word. At-Tabari notes that fa-la qtahama uses la only once, though the Arabs hardly ever leave it single in such a place without repeating it, as in so he neither believed nor prayed, in 75:31. He explains that the end of the passage does the work of the repetition. The things named afterwards fill it in, as though the verse had said: he did neither this, nor this, nor this.",
            "bn": "প্রশ্নটা ফিরে তাকায় ৯০:১১ আয়াতের দিকে, আর সেই আয়াতের প্রথম শব্দেই একটা জট আছে। তাবারী লক্ষ করেন, ফালা কতাহামা-তে 'লা' এসেছে মাত্র একবার। অথচ এমন জায়গায় আরবরা সাধারণত 'লা' একা রাখে না, আবার বলে। যেমন ৭৫:৩১ আয়াতে: সে বিশ্বাসও করেনি, নামাযও পড়েনি। তাবারীর ব্যাখ্যা হলো, বাক্যের শেষ অংশটাই এখানে পুনরাবৃত্তির কাজ সেরে দেয়। পরে যেসব বিষয়ের নাম আসে, সেগুলোই শূন্য জায়গা ভরে দেয়। যেন আয়াতটি বলছে: সে এটাও করেনি, ওটাও করেনি, সেটাও করেনি।"
          },
          {
            "en": "Al-Qurtubi carries the same observation from al-Farra' and az-Zajjaj, but with a different filler. For them, then he was among those who believed, in 90:17, can stand in place of the second la, so that the sense becomes: he did not break through the pass, and he did not believe. Others removed the puzzle at its root. Al-Qurtubi reports from al-Mubarrad and Abu 'Ali that la here means lam, did not, cites a line of the poet Zuhayr in which la carries that sense, and adds that al-Bukhari gave this from Mujahid.",
            "bn": "কুরতুবী একই পর্যবেক্ষণ আনেন ফাররা ও যাজ্জাজ থেকে, তবে শূন্য জায়গা তাঁরা ভরেন অন্য কিছু দিয়ে। তাঁদের মতে ৯০:১৭ আয়াতের 'তারপর সে মুমিনদের অন্তর্ভুক্ত হলো' কথাটাই দ্বিতীয় 'লা'-এর জায়গা নিতে পারে। তাহলে অর্থ দাঁড়ায়: সে গিরিপথ ভেদ করেনি, ঈমানও আনেনি। অন্যেরা জটটা গোড়া থেকেই খুলে দিয়েছেন। কুরতুবী মুবাররাদ ও আবু আলী থেকে বর্ণনা করেন, এখানে 'লা' মানে 'লাম', অর্থাৎ করেনি। প্রমাণ হিসেবে তিনি কবি যুহাইরের একটি পঙক্তি আনেন, যেখানে 'লা' এই অর্থেই এসেছে। সঙ্গে জানান, বুখারী এ কথা মুজাহিদ থেকে উল্লেখ করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Report, Rebuke or Prayer",
          "bn": "সংবাদ, ভর্ৎসনা, নাকি বদদোয়া"
        },
        "p": [
          {
            "en": "The first reading, then, is a plain report: he has not broken through. As-Sa'di takes it this way, he did not break through it and cross over it, and gives a reason: because he follows his desires. At-Tabari's own paraphrase is cast in the same mould: he did not mount the pass, cross it and get beyond it. On this reading the verse is a verdict on a life already spent, and 90:12 then asks the listener to learn exactly what that life missed.",
            "bn": "প্রথম পাঠে তাহলে এটা সোজা সংবাদ: সে ভেদ করে এগোয়নি। সা'দী এভাবেই পড়েন। তাঁর ভাষায়, সে গিরিপথ ভেদ করেনি, পারও হয়নি, কারণ সে নিজের খায়েশের পেছনে চলে। তাবারীর নিজের ব্যাখ্যাও একই ছাঁচে: সে গিরিপথে চড়েনি, তা পেরিয়ে ওপারে যায়নি। এই পাঠে আয়াতটি এমন এক জীবনের রায়, যা খরচ হয়ে গেছে। তারপর ৯০:১২ শ্রোতাকে বলে, জেনে নাও সেই জীবন ঠিক কী হারিয়েছে।"
          },
          {
            "en": "The second reading makes the sentence a question with the force of reproach. Ibn Zayd took fa-la as afala, will he not, and at-Tabari records his gloss: did he not then take the road from which come rescue and good? At-Tabari remarks that whoever reads it so has no need to claim anything was left unsaid. Al-Baghawi and al-Qurtubi give it as the view of Ibn Zayd and a group: why did he not spend his wealth, the wealth he claimed to have spent in enmity to Muhammad ﷺ, on crossing the pass instead? The Muyassar reads it the same way.",
            "bn": "দ্বিতীয় পাঠে বাক্যটি প্রশ্ন, তবে তাতে তিরস্কারের সুর। ইবন যায়দ 'ফালা'-কে পড়েছেন 'আফালা' হিসেবে, অর্থাৎ সে কি করবে না? তাবারী তাঁর ব্যাখ্যা উদ্ধৃত করেন: সে কেন সেই পথ ধরল না, যেখান থেকে আসে মুক্তি আর কল্যাণ? তাবারী মন্তব্য করেন, যে এভাবে পড়বে, তাকে বাক্যে কিছু উহ্য আছে বলে দাবি করতে হয় না। বাগাভী ও কুরতুবী এটাকে ইবন যায়দ ও একদল তাফসীরকারের মত হিসেবে আনেন। মুহাম্মাদ ﷺ-এর শত্রুতায় যে সম্পদ খরচ করেছে বলে সে দাবি করে, তা কেন সে গিরিপথ পার হতে খরচ করল না? মুয়াসসারও একইভাবে পড়ে।"
          },
          {
            "en": "A third reading, which al-Qurtubi gives without naming who held it, takes the words as a prayer against him, in the manner of the Arab saying: may he not be saved, may he not be safe. Al-Qurtubi spells it out: may he not be saved nor be safe, the one who did not spend his wealth on such and such deeds. So the sources record three readings of one small word: a report, a reproachful question and a curse. They are kept side by side here, and this article does not choose between them.",
            "bn": "তৃতীয় এক পাঠ কুরতুবী উল্লেখ করেন, তবে কার মত তা বলেননি। এই পাঠে কথাটা লোকটির বিরুদ্ধে বদদোয়া, যেমন আরবরা বলে: সে যেন রেহাই না পায়, নিরাপদ না থাকে। কুরতুবী অর্থটা খুলে বলেন: যে নিজের সম্পদ এসব কাজে খরচ করেনি, সে যেন রেহাই না পায়, নিরাপদও না থাকে। তাহলে ছোট্ট একটি শব্দের তিনটি পাঠ সূত্রগুলোতে পাওয়া যায়: সংবাদ, তিরস্কারভরা প্রশ্ন, আর বদদোয়া। এখানে তিনটিকেই পাশাপাশি রাখা হলো। এই লেখা এদের মধ্যে কোনোটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Mountain Inside the Fire",
          "bn": "জাহান্নামের ভেতরের পাহাড়"
        },
        "p": [
          {
            "en": "What, then, is the pass itself? One group of early answers places it in Hell. At-Tabari relays from Ibn 'Umar (RA): a mountain in Hell, and Ibn Kathir gives the same through at-Tabari's chain. Al-Hasan al-Basri, in both, says: a pass in Hell. Ka'b, whom Ibn Kathir names Ka'b al-Ahbar, says it is seventy levels in Hell. Qatada, in at-Tabari, says the Fire has a pass before the Bridge, and in another line: it is a hard plunge, so break through it by obeying Allah.",
            "bn": "তাহলে গিরিপথটা আসলে কী? প্রথম যুগের একদল জবাব একে রাখে জাহান্নামে। তাবারী ইবন উমার (রাঃ) থেকে বর্ণনা করেন: জাহান্নামের একটি পাহাড়। ইবন কাসীরও তাবারীর সনদে একই কথা আনেন। দুজনের বর্ণনাতেই হাসান বসরী বলেন: জাহান্নামের একটি গিরিপথ। কা'ব, যাঁকে ইবন কাসীর কা'ব আল-আহবার বলে উল্লেখ করেন, বলেন: জাহান্নামের সত্তরটি স্তর। তাবারীর বর্ণনায় কাতাদা বলেন, পুলের আগে আগুনের একটি গিরিপথ আছে। আরেক বর্ণনায় তাঁর কথা: এ এক কঠিন ঝাঁপ, তাই আল্লাহর আনুগত্য দিয়ে তা ভেদ করো।"
          },
          {
            "en": "Al-Baghawi and al-Qurtubi relay a further identification from Mujahid, ad-Dahhak and al-Kalbi: the pass is the Sirat, laid over Hell like the edge of a sword. Al-Qurtubi adds unnamed views that the Fire itself is the pass, or that it is deliverance from the terror of being presented for judgement, and a report from Abu Raja' that opens with it has reached us and gives the length of the climb and the descent in thousands of years. None of the commentators raises any of these descriptions to the Prophet ﷺ; they stand as the words of those who said them.",
            "bn": "বাগাভী ও কুরতুবী মুজাহিদ, দাহহাক ও কালবী থেকে আরেকটি পরিচয় আনেন: গিরিপথ হলো সিরাত, যা জাহান্নামের ওপর পাতা, তলোয়ারের ধারের মতো। কুরতুবী নামহীন আরও কিছু মত যোগ করেন। কারও মতে আগুনটাই গিরিপথ, কারও মতে হিসাবের জন্য হাজির হওয়ার আতঙ্ক থেকে রেহাই। আবু রাজা থেকেও একটি বর্ণনা আনেন, যার শুরু 'আমাদের কাছে খবর পৌঁছেছে' দিয়ে। তাতে চড়াই আর উতরাইয়ের দৈর্ঘ্য হাজার হাজার বছরে মাপা। তাফসীরকারদের কেউ এসব বর্ণনার একটিকেও নবী ﷺ পর্যন্ত পৌঁছাননি। এগুলো যাঁরা বলেছেন, তাঁদেরই কথা হয়ে থাকে।"
          },
          {
            "en": "Al-Qurtubi also relays, with the words it is narrated, a saying of Abu ad-Darda' (RA): behind us is a pass, and the people most surely saved from it are those lightest in load. He gives no chain for it, and it is not raised to the Prophet ﷺ. Even so, it shows how this group of readings sounds once it is turned toward the listener. The pass lies ahead of every person, and what he carries now decides how the crossing will go.",
            "bn": "কুরতুবী 'বর্ণিত আছে' বলে আবুদ দারদা (রাঃ)-এর একটি উক্তিও আনেন: আমাদের সামনে একটি গিরিপথ আছে। তা থেকে সবচেয়ে বেশি রেহাই পাবে তারা, যাদের বোঝা সবচেয়ে হালকা। তিনি এর কোনো সনদ দেননি, আর কথাটা নবী ﷺ পর্যন্ত পৌঁছানোও নয়। তবু শ্রোতার দিকে ঘুরিয়ে ধরলে এই দলের পাঠগুলো কেমন শোনায়, উক্তিটি তা দেখিয়ে দেয়। গিরিপথ প্রত্যেক মানুষের সামনে। আর আজ সে কী বোঝা বইছে, তার ওপরই নির্ভর করে পারাপার কেমন হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Slope Within",
          "bn": "নিজের ভেতরের খাড়া ঢাল"
        },
        "p": [
          {
            "en": "A second group reads the pass as a struggle in this life. Al-Qurtubi relays al-Hasan: by Allah it is a hard pass, a person's struggle against his own self, his desire and his enemy, Satan. Al-Baghawi gives nearly the same idea but frames it as a parable Allah struck for striving against the self, desire and Satan in acts of righteousness, like a man forcing himself up a slope; he calls this the meaning of Qatada's saying. The two commentators hang one reading on two different names, and both attributions are reported here as they stand.",
            "bn": "দ্বিতীয় একদল গিরিপথকে দেখেন এই জীবনেরই লড়াই হিসেবে। কুরতুবী হাসান বসরীর কথা আনেন: আল্লাহর কসম, এ এক কঠিন গিরিপথ। মানুষের লড়াই নিজের নফসের সঙ্গে, নিজের খায়েশের সঙ্গে, আর তার শত্রু শয়তানের সঙ্গে। বাগাভী প্রায় একই কথা বলেন, তবে উপমা হিসেবে। নেক আমলের পথে নফস, খায়েশ আর শয়তানের সঙ্গে লড়াইয়ের জন্য আল্লাহ এই উপমা দিয়েছেন, যেন কেউ কষ্ট করে খাড়া ঢাল বেয়ে উঠছে। বাগাভী বলেন, কাতাদার কথার অর্থ এটাই। একই পাঠ দুই তাফসীরকার জুড়েছেন দুই ভিন্ন নামের সঙ্গে। এখানে দুটো উদ্ধৃতিই যেমন আছে তেমন রাখা হলো।"
          },
          {
            "en": "Al-Qurtubi quotes lines that someone recited on this theme: I am tried by four who shoot arrows at me and have laid snares for me, Iblis, the world, my self and desire; from where can I hope for release among them? O Lord, help me with pardon, for I have come to hope in no one but You against them. Both commentators also record, without a name, a related picture: the weight of sins is likened to a pass, and whoever does the deeds named next has climbed out from under it.",
            "bn": "এ প্রসঙ্গে কুরতুবী কারও আবৃত্তি করা কয়েকটি পঙক্তি তুলে দেন। কবি বলছেন, চারজন আমার দিকে তীর ছুড়ছে, আমার জন্য ফাঁদ পেতেছে: ইবলিস, দুনিয়া, আমার নফস আর খায়েশ। এদের মাঝখান থেকে মুক্তির আশা আমি কোথায় করব? হে রব, ক্ষমা দিয়ে আমাকে সাহায্য করুন। এদের মোকাবিলায় আপনি ছাড়া আর কারও কাছে আমার কোনো আশা নেই। দুই তাফসীরকারই নাম ছাড়া এর কাছাকাছি আরেকটি ছবিও আনেন। গুনাহের ভারকে তুলনা করা হয়েছে গিরিপথের সঙ্গে। পরের আয়াতে যেসব আমলের নাম আছে, যে তা করে, সে ওই ভারের নিচ থেকে বেরিয়ে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Climbed Only in This World",
          "bn": "চড়তে হয় দুনিয়াতেই"
        },
        "p": [
          {
            "en": "A third reading takes the pass to be the deeds themselves, and al-Qurtubi gives it its sharpest argument. He quotes al-Qushayri: taking the pass as Hell's pass is far-fetched, since no one in this world has broken through Hell's pass, unless it means: why did he not put himself where he could break through it tomorrow? He then reports that al-Bukhari chose Mujahid's statement, he did not break through the pass in this world. Mujahid's name thus stands in two groups, in the sources as they are given.",
            "bn": "তৃতীয় একটি পাঠ মনে করে, গিরিপথ মানে পরের আমলগুলোই। কুরতুবী এ পাঠের পক্ষে সবচেয়ে ধারালো যুক্তিটা আনেন। তিনি কুশাইরীর কথা উদ্ধৃত করেন: গিরিপথকে জাহান্নামের গিরিপথ ধরা দূরের কথা। কারণ দুনিয়ায় কেউ জাহান্নামের গিরিপথ ভেদ করেনি। তবে অর্থ যদি হয়, সে কেন নিজেকে এমন অবস্থায় নিল না যেখান থেকে আগামীকাল তা ভেদ করা যায়, তাহলে ভিন্ন কথা। এরপর কুরতুবী জানান, বুখারী বেছে নিয়েছেন মুজাহিদের কথা: সে দুনিয়াতে গিরিপথ ভেদ করেনি। সূত্রগুলোর বর্ণনা অনুযায়ী মুজাহিদের নাম তাই দুই দলেই পাওয়া যায়।"
          },
          {
            "en": "Al-Qurtubi gives Ibn al-'Arabi's account of that choice. After this question, Ibn al-'Arabi says, the next verses name freeing a neck, feeding on a day of hunger, an orphan near of kin and a needy person in the dust, and these are deeds that can only be done in this world. The passage then sums up: the meaning is that he did not bring, in this world, what would make the road of the pass easy for him in the Hereafter. That one sentence lets the mountain and the deeds stand together.",
            "bn": "বুখারীর এই বেছে নেওয়ার কারণ কুরতুবী জানান ইবনুল আরাবীর ভাষ্যে। ইবনুল আরাবী বলেন, এই প্রশ্নের পর আয়াতগুলো একে একে নাম বলে: গর্দান মুক্ত করা, ক্ষুধার দিনে খাওয়ানো, নিকটাত্মীয় ইয়াতীম, ধুলোয় পড়ে থাকা মিসকীন। এসব আমল দুনিয়াতেই করা যায়, অন্য কোথাও নয়। তারপর অনুচ্ছেদটি সারকথা টানে: অর্থ হলো, আখিরাতে গিরিপথের রাস্তা যা দিয়ে তার জন্য সহজ হতো, দুনিয়াতে সে তা নিয়ে আসেনি। এই একটি বাক্যে পাহাড় আর আমল দুটোই একসঙ্গে জায়গা পেয়ে যায়।"
          },
          {
            "en": "At-Tabari and Ma'arif al-Qur'an sit close to this reading in their own words. At-Tabari, explaining 90:12, says the breaking through and the crossing of the pass are the deeds that follow. Ma'arif says the pass here refers to obedience and devotion, which save a person from the punishment of the Hereafter as a pass saves him from an enemy. The Muyassar joins the readings in one sentence: what has made you know what the hardship of the Hereafter is, and what helps a person get across it?",
            "bn": "তাবারী আর মাআরিফুল কুরআন নিজেদের ভাষায় এই পাঠের কাছাকাছি থাকেন। ৯০:১২-এর ব্যাখ্যায় তাবারী বলেন, গিরিপথ ভেদ করা আর পার হওয়া মানে পরে যেসব আমলের নাম এসেছে সেগুলো। মাআরিফুল কুরআন বলে, এখানে গিরিপথ মানে আনুগত্য ও ইবাদত। গিরিপথ যেমন শত্রুর হাত থেকে মানুষকে বাঁচায়, নেক আমল তেমনি আখিরাতের শাস্তি থেকে বাঁচায়। মুয়াসসার একটি বাক্যে পাঠগুলো মিলিয়ে দেয়: কে তোমাকে জানাল আখিরাতের কষ্ট কী, আর কীসে তা পার হতে সাহায্য করে?"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Raised Here",
          "bn": "এখানে মারফূ কিছু নেই"
        },
        "p": [
          {
            "en": "No tafsir consulted for 90:11 and 90:12 attaches a sound hadith to the question itself. The narrations that at-Tabari and al-Qurtubi place here, on the reward of freeing a slave, concern 90:13, the first deed named, and this collection's reflection on that verse treats them. Several reach at-Tabari only with the words it was mentioned to us, or through chains he does not grade, and they are left to that article. None of the commentators gives an occasion of revelation for these two verses, so none is offered.",
            "bn": "৯০:১১ ও ৯০:১২ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই প্রশ্নটির সঙ্গে কোনো সহীহ হাদীস জুড়ে দেয়নি। তাবারী ও কুরতুবী এখানে দাস মুক্ত করার সওয়াব নিয়ে যেসব বর্ণনা আনেন, সেগুলোর বিষয় ৯০:১৩, অর্থাৎ নাম নেওয়া প্রথম আমল। এই সংকলনে সেই আয়াতের আলোচনাতেই সেগুলো এসেছে। এর কয়েকটি তাবারীর কাছে পৌঁছেছে শুধু 'আমাদের কাছে উল্লেখ করা হয়েছে' কথাটি দিয়ে, কয়েকটি এমন সনদে যার মান তিনি বলেননি। তাই সেগুলো সেই লেখার জন্যই রেখে দেওয়া হলো। এ দুই আয়াতের কোনো শানে নুযূলও তাফসীরকারেরা দেননি, তাই এখানে কিছু আনা হলো না।"
          },
          {
            "en": "The man who did not climb is the one drawn in 90:5 to 90:11, and Ibn Zayd's reading, as al-Baghawi and al-Qurtubi give it, has him spending his wealth in enmity to the Prophet ﷺ. The verses describe what they describe, and they license nothing against any living person or community. Their weight falls on the reader. Every reading gathered here, report or reproach, mountain or struggle, ends at the same place: the question in 90:12 is asked so that the answer will be heard, and then acted on.",
            "bn": "যে লোকটি ওঠেনি, তার ছবি আঁকা হয়েছে ৯০:৫ থেকে ৯০:১১ আয়াতে। বাগাভী ও কুরতুবী ইবন যায়দের যে পাঠ আনেন, তাতে সে নিজের সম্পদ খরচ করেছে নবী ﷺ-এর শত্রুতায়। আয়াতগুলো যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এগুলো দেয় না। এর ভার পড়ে পাঠকের ওপর। সংবাদ হোক বা তিরস্কার, পাহাড় হোক বা লড়াই, এখানে জড়ো করা প্রতিটি পাঠ একই জায়গায় গিয়ে থামে। ৯০:১২-এর প্রশ্নটা করা হয়েছে যেন উত্তরটা শোনা হয়, তারপর সে অনুযায়ী কাজ হয়।"
          }
        ]
      }
    ]
  },
  "90:13": {
    "sections": [
      {
        "h": {
          "en": "Two Words for a Steep Road",
          "bn": "দুই শব্দে দুর্গম পথের জবাব"
        },
        "p": [
          {
            "en": "Fakku raqabatin: the freeing of a neck. The verse is two Arabic words, and it is an answer. Just before it, 90:11 says of man that he did not break through al-'aqaba, the steep pass, and 90:12 asks: and what can make you know what the steep pass is? This verse begins the reply. Ibn Kathir reports Ibn Zayd's reading of that breaking through: will he not take the road in which there is rescue and good? Then, Ibn Kathir says, Allah explained that road, and he quotes this verse and the next.",
            "bn": "ফাক্কু রাকাবাহ: একটি ঘাড় মুক্ত করা। আরবিতে আয়াতটি মাত্র দুই শব্দের, আর এ দুই শব্দ আসলে একটা উত্তর। ঠিক আগে ৯০:১১ আয়াত মানুষ সম্পর্কে বলে, সে আল-আকাবা, অর্থাৎ দুর্গম গিরিপথ, পেরোনোর চেষ্টা করেনি। তারপর ৯০:১২ প্রশ্ন করে: তুমি কি জানো দুর্গম গিরিপথ কী? এ আয়াত থেকে সেই প্রশ্নের জবাব শুরু। ইবন কাসীর ইবন যায়দের ব্যাখ্যা উদ্ধৃত করেন: সে কি সেই পথ ধরবে না, যে পথে মুক্তি আর কল্যাণ? ইবন কাসীর বলেন, এরপর আল্লাহ সেই পথটা খুলে বলেছেন; তারপর তিনি এ আয়াত ও পরের আয়াতটি উদ্ধৃত করেন।"
          },
          {
            "en": "Ma'arif al-Qur'an explains the word 'aqaba as a hill, a high place or a steep road, and also the low ground between two hills. A man pursued by an enemy saves himself by climbing to the summit or slipping down into the valley. Here, it says, the 'aqaba refers to obedience and devotion: as the pass saves a man from his enemy, righteous deeds save him from the punishment of the Hereafter. This article's subject is the first deed named.",
            "bn": "মাআরিফুল কুরআন আকাবা শব্দের অর্থ বলে টিলা, উঁচু জায়গা বা খাড়া পথ। আবার দুই পাহাড়ের মাঝের নিচু জমিকেও আকাবা বলা হয়। শত্রু তাড়া করলে মানুষ চূড়ায় উঠে কিংবা উপত্যকায় নেমে প্রাণ বাঁচায়। এখানে, মাআরিফের মতে, আকাবা মানে আনুগত্য ও ইবাদত। গিরিপথ যেমন শত্রুর হাত থেকে বাঁচায়, নেক আমল তেমনি আখিরাতের শাস্তি থেকে বাঁচায়। এ লেখার বিষয় কেবল প্রথম যে আমলের নাম এসেছে, সেটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Untying the Fetter",
          "bn": "বাঁধনের গিঁট খোলা"
        },
        "p": [
          {
            "en": "Al-Qurtubi starts from the two words themselves. Fakk, he says, is the untying of a fetter, and slavery is a fetter. The enslaved person is called a raqaba, a neck, because through slavery he is like a captive bound by the neck, and his freeing is called fakk just as a captive is freed from captivity. The image, then, is a knot around a neck that someone loosens. Nothing in the word describes the bond with approval. The praise in the verse falls entirely on the hand that undoes it.",
            "bn": "কুরতুবী শুরু করেন শব্দ দুটি থেকেই। তাঁর ব্যাখ্যায় ফাক্ক মানে শিকল বা বাঁধন খুলে দেওয়া, আর দাসত্ব নিজেই এক বাঁধন। দাসকে রাকাবা, অর্থাৎ ঘাড়, বলা হয়, কারণ দাসত্বের কারণে সে যেন ঘাড়ে দড়ি বাঁধা এক বন্দি। আর বন্দিকে বন্দিদশা থেকে ছাড়ানোর মতোই তার মুক্তিকে বলা হয় ফাক্ক। ছবিটা তাই এমন: কারও গলায় একটা গিঁট, আর কেউ এসে তা আলগা করছে। শব্দটায় বাঁধনের কোনো প্রশংসা নেই। আয়াতের সব প্রশংসা সেই হাতের, যে গিঁটটা খোলে।"
          },
          {
            "en": "The other commentators give the same core. The Muyassar says it is the freeing of a believing neck from the captivity of slavery. At-Tabari says that breaking through the pass and crossing it is the freeing of a neck from slavery and from the captivity of servitude. Al-Baghawi says that by the freeing of a neck Allah meant its manumission and its release. Ma'arif al-Qur'an renders the phrase as freeing the neck of a slave and calls it a great devotional act, because it moulds a man's life.",
            "bn": "অন্য তাফসীরকারেরাও মূল কথায় একমত। মুয়াসসার বলে, এ হলো একজন মুমিনের ঘাড়কে দাসত্বের বন্দিদশা থেকে মুক্ত করা। তাবারীর ভাষায়, গিরিপথ পেরোনো আর অতিক্রম করা মানে দাসত্ব ও গোলামির বন্দিত্ব থেকে একটি ঘাড় ছাড়িয়ে আনা। বাগাভী বলেন, ঘাড় মুক্ত করা বলে আল্লাহ বুঝিয়েছেন তাকে আযাদ করা ও ছেড়ে দেওয়া। মাআরিফুল কুরআন অর্থ করে দাসের ঘাড় মুক্ত করা। মাআরিফের মতে এ এক বড় ইবাদত, কারণ এতে একজন মানুষের গোটা জীবন নতুন করে গড়ে ওঠে।"
          }
        ]
      },
      {
        "h": {
          "en": "Captive, Slave, or Contract",
          "bn": "বন্দি, দাস, না চুক্তি"
        },
        "p": [
          {
            "en": "Whose neck, and freed from what? The glosses are not identical. Al-Qurtubi gives first that its release is from captivity, and then, introduced with it was said, from slavery. As-Sa'di reads it as freeing the neck from slavery in two ways: by manumitting it, or by helping it to pay what its contract of freedom requires. Then he widens it: with greater reason, he says, the ransoming of a Muslim captive held by disbelievers enters into the verse. So three pictures stand side by side: the captive ransomed, the slave freed outright, and the contract helped to its end.",
            "bn": "কার ঘাড়, আর কী থেকে মুক্তি? তাফসীরগুলোর ব্যাখ্যা হুবহু এক নয়। কুরতুবী প্রথমে বলেন, এ হলো বন্দিদশা থেকে মুক্তি। তারপর 'বলা হয়েছে' কথাটি দিয়ে আরেকটি মত আনেন: দাসত্ব থেকে মুক্তি। সা'দী দাসত্ব থেকে মুক্তির দুই রূপ দেখান। এক, সরাসরি আযাদ করে দেওয়া। দুই, মুক্তির চুক্তিতে যে অর্থ শোধ করতে হয়, তা শোধে সাহায্য করা। তারপর পরিসর আরও বাড়ান: কাফিরদের হাতে আটক মুসলিম বন্দিকে মুক্তিপণ দিয়ে ছাড়ানো তো আরও বেশি করে এর মধ্যে পড়ে। ফলে তিনটি ছবি পাশাপাশি দাঁড়ায়: মুক্তিপণে ছাড়ানো বন্দি, সরাসরি আযাদ হওয়া দাস, আর সাহায্যে শেষ হওয়া মুক্তির চুক্তি।"
          },
          {
            "en": "Al-Qurtubi adds, from a hadith of al-Bara', that freeing the neck means helping toward its price. Al-Baghawi and Ibn Kathir both cite the longer narration from al-Bara' ibn 'Azib, in which a Bedouin asks for a deed that will bring him into Paradise, and freeing a soul single-handed is told apart from helping in its freeing. Ibn Kathir gives it through Imam Ahmad. Its wording and grading could not be confirmed in a hadith collection, so it is reported here only as the commentators' citation, not quoted.",
            "bn": "কুরতুবী বারা (রাঃ)-এর এক হাদিসের বরাতে যোগ করেন, ঘাড় মুক্ত করা মানে তার মূল্য শোধে সাহায্য করা। বাগাভী আর ইবন কাসীর দুজনেই বারা ইবন আযিব (রাঃ) থেকে দীর্ঘ এক বর্ণনা আনেন। সেখানে এক বেদুইন জান্নাতে নিয়ে যাওয়ার মতো আমল জানতে চান, আর একা কাউকে আযাদ করা এবং কারও আযাদিতে সাহায্য করা, এ দুইয়ের পার্থক্য করা হয়। ইবন কাসীর বর্ণনাটি এনেছেন ইমাম আহমাদের সূত্রে। এর শব্দ ও মান কোনো হাদিস সংকলনে যাচাই করা যায়নি। তাই এখানে এটি কেবল তাফসীরকারদের উদ্ধৃতি হিসেবে উল্লেখ করা হলো, হুবহু তুলে দেওয়া হয়নি।"
          },
          {
            "en": "Al-Qurtubi notes that he discussed al-Bara's narration earlier, under Surat at-Tawba. In this collection, the reflection on 9:60 follows as-Sa'di through the share for freeing necks named in that verse, from the contract to the captive. Here the same act appears not as an allotted share but as the first step on a climb. The commentators' glosses differ in detail but share one thread: in each, a person held in bondage is set free, and the one who frees them bears a cost.",
            "bn": "কুরতুবী জানান, বারা (রাঃ)-এর বর্ণনাটি নিয়ে তিনি আগেই সূরা তাওবায় আলোচনা করেছেন। এ সংকলনে ৯:৬০ আয়াতের আলোচনায় সা'দীর ব্যাখ্যা ধরে ওই আয়াতের 'ঘাড় মুক্ত করার' খাতটি পুরোটা দেখা হয়েছে, মুক্তির চুক্তি থেকে বন্দি পর্যন্ত। এখানে একই কাজ এসেছে নির্ধারিত কোনো খাত হিসেবে নয়, চড়াই পথের প্রথম ধাপ হিসেবে। তাফসীরকারদের ব্যাখ্যায় খুঁটিনাটির তফাত আছে, কিন্তু একটা সুতো সবগুলোকে জুড়ে রেখেছে। প্রতিটিতেই বন্ধনে আটকে থাকা একজন মানুষ মুক্তি পায়, আর যে মুক্ত করে, তাকে কিছু না কিছু খরচ বইতে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Noun or a Verb",
          "bn": "বিশেষ্য, নাকি ক্রিয়া"
        },
        "p": [
          {
            "en": "At-Tabari records that the readers differed over these words. Some readers of Mecca and most of Basra, through Ibn Abi Ishaq, and al-Kisa'i among the Kufans, read fakka raqabatan aw at'ama: he freed a neck or he fed, as two verbs. Most readers of Medina, Kufa and Syria read fakku raqabatin, the noun in construct, with aw it'amun as a verbal noun. Al-Baghawi names Ibn Kathir, Abu 'Amr and al-Kisa'i for the verb reading and the others for the noun.",
            "bn": "তাবারী জানান, এ শব্দগুলোর পাঠে কারীদের মধ্যে মতভেদ আছে। মক্কার কিছু কারী, বসরার অধিকাংশ কারী ইবন আবী ইসহাকের সূত্রে, আর কূফার কারীদের মধ্যে কিসাঈ পড়েছেন ফাক্কা রাকাবাতান আও আতআমা, অর্থাৎ সে ঘাড় মুক্ত করল বা খাওয়াল, দুটিই ক্রিয়া। মদীনা, কূফা ও শামের অধিকাংশ কারী পড়েছেন ফাক্কু রাকাবাতিন, সম্বন্ধপদে বিশেষ্য, আর আও ইতআমুন, ক্রিয়াবাচক বিশেষ্য। বাগাভী ক্রিয়ার পাঠের জন্য নাম করেন ইবন কাসীর, আবু আমর ও কিসাঈর, আর বাকিদের নামে বিশেষ্যের পাঠ।"
          },
          {
            "en": "On the verb reading, at-Tabari spells the passage out: so he did not break through the steep pass; he neither freed a neck nor fed, then he was among those who believed. The question in 90:12 then stands as wonder and magnification. Abu 'Amr ibn al-'Ala', as it reached at-Tabari, argued for it from then he was among those who believed in 90:17, a verb. At-Tabari himself judges this reading better in Arabic, because the Arabs prefer to return nouns to nouns and verbs to verbs, and it'am is a noun while kana is a verb.",
            "bn": "ক্রিয়ার পাঠ ধরলে তাবারী অংশটির অর্থ এভাবে খুলে বলেন: সে দুর্গম গিরিপথ পেরোয়নি। সে কোনো ঘাড় মুক্ত করেনি, কাউকে খাওয়ায়নি, তারপর মুমিনদের দলভুক্ত হয়েছে। তখন ৯০:১২ আয়াতের প্রশ্নটি দাঁড়ায় বিস্ময় ও গুরুত্ব বোঝানোর জন্য। তাবারীর কাছে যে খবর পৌঁছেছে, সে অনুযায়ী আবু আমর ইবনুল আলা এ পাঠের পক্ষে যুক্তি দিতেন ৯০:১৭ আয়াতের 'তারপর সে মুমিনদের দলভুক্ত হলো' কথাটি থেকে, যা একটি ক্রিয়া। তাবারী নিজেও আরবি ভাষার বিচারে এ পাঠকে উত্তম বলেন। কারণ আরবরা বিশেষ্যের সঙ্গে বিশেষ্য আর ক্রিয়ার সঙ্গে ক্রিয়া জোড়া দিতে পছন্দ করে, অথচ ইতআম বিশেষ্য আর কানা ক্রিয়া।"
          },
          {
            "en": "Yet at-Tabari does not rule between them on correctness. Both, he says, are well-known readings, each read by learned reciters, each with an understood meaning, so whoever reads either is right. On the noun reading the verse explains the question: what is the steep pass? It is the freeing of a neck. He compares 101:10 and 101:11, where and what can make you know what that is is answered by a blazing fire. Ibn Kathir records both readings and says their meanings are close.",
            "bn": "তবু শুদ্ধতার প্রশ্নে তাবারী একটিকে অন্যটির ওপর রায় দেন না। তাঁর কথায়, দুটিই সুপরিচিত পাঠ, দুটিই বিজ্ঞ কারীরা পড়েছেন, দুটিরই অর্থ বোধগম্য। তাই যে-কোনোটি পড়লেই পাঠক ঠিক পড়লেন। বিশেষ্যের পাঠে আয়াতটি প্রশ্নের ব্যাখ্যা হয়ে দাঁড়ায়: দুর্গম গিরিপথ কী? তা হলো ঘাড় মুক্ত করা। তিনি তুলনা টানেন ১০১:১০ ও ১০১:১১ আয়াতের সঙ্গে, যেখানে 'তুমি কি জানো তা কী?' প্রশ্নের উত্তর আসে: জ্বলন্ত আগুন। ইবন কাসীর দুটি পাঠই উল্লেখ করেন এবং বলেন, দুটির অর্থ কাছাকাছি।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Release Weighs More",
          "bn": "কোন মুক্তির ওজন বেশি"
        },
        "p": [
          {
            "en": "Some commentators go on to rank the release. At-Tabari brings Qatada on this verse: it was mentioned to us that the Prophet ﷺ was asked which necks carry the greatest reward, and he said, the most costly. He also brings al-Hasan: it was mentioned to us that no Muslim frees a Muslim neck without it becoming his ransom from the Fire. Both are reported with the words it was mentioned to us, and at-Tabari gives no grading for either.",
            "bn": "কোনো কোনো তাফসীরকার মুক্তির মধ্যেও স্তর দেখান। তাবারী এ আয়াতে কাতাদার কথা আনেন: আমাদের জানানো হয়েছে, নবী ﷺ-কে জিজ্ঞেস করা হয়েছিল কোন ঘাড় মুক্ত করায় সওয়াব সবচেয়ে বেশি। তিনি বলেছিলেন, যার দাম সবচেয়ে বেশি। হাসানের কথাও আনেন: আমাদের জানানো হয়েছে, কোনো মুসলিম যদি একজন মুসলিমের ঘাড় মুক্ত করে, তা তার জন্য জাহান্নাম থেকে মুক্তিপণ হয়ে যায়। দুটিই এসেছে 'আমাদের জানানো হয়েছে' কথাটি দিয়ে, আর তাবারী কোনোটির মান উল্লেখ করেননি।"
          },
          {
            "en": "Al-Qurtubi records a sharper dispute. Asbagh held that a costly slave who is not a believer is better to free than a believing one of little price, reasoning from the hadith on which necks are best. Ibn al-'Arabi answers that the hadith means Muslims, pointing to other narrations that speak of freeing a Muslim and freeing a believing neck. He calls Asbagh's view a lapse: Asbagh looked at the loss of wealth, while looking at freeing the person for worship and for tawhid comes first.",
            "bn": "কুরতুবী আরও তীক্ষ্ণ এক মতভেদের কথা লেখেন। আসবাগের মত ছিল, কম দামের মুমিন দাসের চেয়ে বেশি দামের অমুসলিম দাসকে আযাদ করা উত্তম। তিনি যুক্তি নিয়েছিলেন কোন ঘাড় উত্তম, সেই হাদিস থেকে। ইবনুল আরাবী জবাব দেন, হাদিসে মুসলিমদের কথাই বোঝানো হয়েছে। প্রমাণ হিসেবে তিনি দেখান অন্য বর্ণনাগুলো, যেখানে একজন মুসলিমকে আযাদ করার আর একজন মুমিনের ঘাড় মুক্ত করার কথা এসেছে। আসবাগের মতকে তিনি বলেন অসতর্ক বিচার। আসবাগ দেখেছেন সম্পদের ক্ষতির দিক। অথচ মানুষটিকে ইবাদত আর তাওহিদের জন্য মুক্ত করার দিকটাই আগে দেখার কথা।"
          },
          {
            "en": "A second comparison sets freeing beside charity. Al-Qurtubi says both are among the best of deeds. From Abu Hanifa comes the view that freeing is better than charity; his two companions held charity to be better. Al-Qurtubi judges that the verse points more toward Abu Hanifa, because it names freeing before charity. Al-Sha'bi, asked about a man with spare provision who wondered whether to give it to a relative or free a neck, answered that the neck is better. The disagreement is kept here as a disagreement.",
            "bn": "দ্বিতীয় তুলনাটা আযাদ করা আর সদকার মধ্যে। কুরতুবী বলেন, দুটিই শ্রেষ্ঠ আমলের মধ্যে পড়ে। আবু হানিফা থেকে বর্ণিত, আযাদ করা সদকার চেয়ে উত্তম। তাঁর দুই সঙ্গীর মতে সদকাই উত্তম। কুরতুবীর বিচারে আয়াতটি আবু হানিফার মতের দিকে বেশি ইঙ্গিত করে, কারণ সেখানে সদকার আগে আযাদ করার কথা এসেছে। শা'বীকে এক লোকের কথা জিজ্ঞেস করা হয়েছিল, যার হাতে খরচের পর কিছু বাড়তি আছে। সে কি তা কোনো আত্মীয়কে দেবে, নাকি একটা ঘাড় মুক্ত করবে? শা'বী বলেছিলেন, ঘাড় মুক্ত করাই উত্তম। এ মতভেদ এখানে মতভেদ হিসেবেই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "A Neck of One's Own",
          "bn": "নিজের ঘাড়টিও"
        },
        "p": [
          {
            "en": "A second line of reading turns the verse inward. Al-Qurtubi records al-Mawardi: the verse may also mean that a man frees his own neck and saves himself, by avoiding sins and doing acts of obedience; the narration does not rule this out, and the passage as al-Qurtubi gives it calls this nearer to the right. Al-Baghawi records 'Ikrima: the freeing of a neck means freeing it from sins through repentance. Read this way, the person bound is the reader, and the fetter is his own wrongdoing.",
            "bn": "ব্যাখ্যার আরেকটি ধারা আয়াতকে ভেতরের দিকে ঘুরিয়ে দেয়। কুরতুবী মাওয়ারদীর কথা উদ্ধৃত করেন: আয়াতের এ অর্থও হতে পারে যে মানুষ নিজের ঘাড়টিই মুক্ত করবে, গুনাহ এড়িয়ে আর আনুগত্যের কাজ করে নিজেকে বাঁচাবে। বর্ণনাটি এ ব্যাখ্যার পথে বাধা নয়। কুরতুবীর উদ্ধৃত অংশে এ ব্যাখ্যাকেই সঠিকের বেশি কাছের বলা হয়েছে। বাগাভী আনেন ইকরিমার কথা: ঘাড় মুক্ত করা মানে তওবার মাধ্যমে গুনাহ থেকে তাকে মুক্ত করা। এভাবে পড়লে বাঁধা পড়া মানুষটি পাঠক নিজেই, আর বাঁধনটা তার নিজের অন্যায়।"
          },
          {
            "en": "Neither commentator who reports the inward reading drops the outward meaning. Al-Qurtubi gives the release from captivity and slavery first and al-Mawardi's reading after it; al-Baghawi gives manumission as the meaning and 'Ikrima's words at the end. The Muyassar, as-Sa'di, at-Tabari and Ma'arif keep to the release of another person. This article holds both readings as the sources give them and does not choose between them.",
            "bn": "ভেতরের দিকের ব্যাখ্যাটি যে দুজন জানান, তাঁদের কেউই বাইরের অর্থটি বাদ দেন না। কুরতুবী আগে বলেন বন্দিত্ব ও দাসত্ব থেকে মুক্তির কথা, তারপর মাওয়ারদীর ব্যাখ্যা। বাগাভী অর্থ হিসেবে দেন আযাদ করা, আর শেষে আনেন ইকরিমার কথা। মুয়াসসার, সা'দী, তাবারী ও মাআরিফ অন্য মানুষকে মুক্ত করার অর্থেই থাকেন। এ লেখা দুটি ব্যাখ্যাই সূত্রগুলো যেভাবে দিয়েছে সেভাবে রাখছে, কোনোটিকে বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Limb for Limb",
          "bn": "অঙ্গের বদলে অঙ্গ"
        },
        "p": [
          {
            "en": "Ibn Kathir attaches to this verse the narration of Sa'id ibn Marjana from Abu Hurayra, and notes that al-Bukhari, Muslim, at-Tirmidhi and an-Nasa'i recorded it; al-Baghawi cites it too. In Sahih al-Bukhari (2517) it reads: Narrated Abu Huraira: The Prophet (ﷺ) said, \"Whoever frees a Muslim slave, Allah will save all the parts of his body from the (Hell) Fire as he has freed the body-parts of the slave.\" Sa`id bin Marjana said that he narrated that Hadith to `Ali bin Al-Husain and he freed his slave for whom `Abdullah bin Ja`far had offered him ten thousand Dirhams or one-thousand Dinars.",
            "bn": "ইবন কাসীর এ আয়াতের সঙ্গে সাঈদ ইবন মারজানার সূত্রে আবু হুরাইরা (রাঃ)-এর বর্ণনাটি যুক্ত করেন, আর জানান যে বুখারী, মুসলিম, তিরমিযী ও নাসাঈ এটি বর্ণনা করেছেন। বাগাভীও বর্ণনাটি এনেছেন। সহীহ বুখারীতে (২৫১৭) এর ভাষ্য: আবু হুরাইরা (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন, \"যে ব্যক্তি একজন মুসলিম দাসকে আযাদ করে, সে দাসের অঙ্গগুলো যেমন মুক্ত করেছে, আল্লাহ তেমনি তার দেহের সব অঙ্গ জাহান্নামের আগুন থেকে রক্ষা করবেন।\" সাঈদ ইবন মারজানা বলেন, তিনি হাদিসটি আলী ইবন হুসাইনকে শোনান। তখন আলী তাঁর সেই দাসকে আযাদ করে দেন, যার জন্য আবদুল্লাহ ইবন জাফর তাঁকে ১০ হাজার দিরহাম বা এক হাজার দিনার দিতে চেয়েছিলেন।"
          },
          {
            "en": "Ibn Kathir's own account, through Imam Ahmad, keeps the scene in more detail. 'Ali ibn al-Husayn asked Sa'id whether he had really heard this from Abu Hurayra, and Sa'id said yes. 'Ali then called for Mutarrif, whom Ibn Kathir describes as the ablest of his servants, and when he stood before him said: go, you are free for the Face of Allah. Ibn Kathir adds that in Muslim's version he had been offered ten thousand dirhams for that servant. What the scene shows is how short the distance was between hearing and freeing.",
            "bn": "ইমাম আহমাদের সূত্রে ইবন কাসীরের নিজের বর্ণনায় দৃশ্যটা আরও খুঁটিনাটিসহ আছে। আলী ইবন হুসাইন সাঈদকে জিজ্ঞেস করলেন, তিনি কি সত্যিই এ কথা আবু হুরাইরা (রাঃ)-এর কাছে শুনেছেন? সাঈদ বললেন, হ্যাঁ। আলী তখন মুতাররিফকে ডাকলেন। ইবন কাসীরের বর্ণনায় সে ছিল তাঁর সেবকদের মধ্যে সবচেয়ে চৌকস। সে সামনে এসে দাঁড়াতেই আলী বললেন: যাও, আল্লাহর সন্তুষ্টির জন্য তুমি আযাদ। ইবন কাসীর যোগ করেন, মুসলিমের বর্ণনামতে ওই সেবকের জন্য তাঁকে ১০ হাজার দিরহাম দিতে চাওয়া হয়েছিল। দৃশ্যটা দেখায়, শোনা আর মুক্ত করার মাঝে দূরত্ব কত অল্প ছিল।"
          },
          {
            "en": "Ibn Kathir lists further narrations in the same vein, from 'Amr ibn 'Abasa, Wathila ibn al-Asqa' and 'Uqba ibn 'Amir, and he calls the chains of 'Amr ibn 'Abasa's narration good and strong. They are not quoted here, because their wording could not be checked in a hadith collection. None of the tafsirs consulted for this verse gives an occasion of revelation for it, so none is offered.",
            "bn": "একই ধাঁচের আরও কয়েকটি বর্ণনার উল্লেখ করেন ইবন কাসীর: আমর ইবন আবাসা, ওয়াসিলা ইবনুল আসকা ও উকবা ইবন আমির (রাঃ) থেকে। আমর ইবন আবাসা (রাঃ)-এর বর্ণনার সনদগুলোকে তিনি উত্তম ও মজবুত বলেছেন। তবে এগুলোর শব্দ কোনো হাদিস সংকলনে মিলিয়ে দেখা যায়নি, তাই এখানে উদ্ধৃত করা হলো না। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর নাজিলের প্রেক্ষাপট বলে না, তাই এখানে কোনো প্রেক্ষাপট দেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Verse Praises",
          "bn": "আয়াতের প্রশংসা কীসের"
        },
        "p": [
          {
            "en": "Every reading gathered here undoes a bond: from slavery, from captivity, from the debt of a contract, or from a person's own sins. That is how the commentators frame the verse, as the release of people from bondage, and this article reports only what they say it means. It draws from the verse no claim about history and no programme for the present. Of the man in 90:11 who did not climb, the verse speaks only of what it names and licenses nothing against any living person or community.",
            "bn": "এখানে জড়ো করা প্রতিটি ব্যাখ্যাই কোনো না কোনো বাঁধন খোলে: দাসত্ব, বন্দিত্ব, চুক্তির দেনা, কিংবা নিজের গুনাহ। তাফসীরকারেরা আয়াতটিকে এভাবেই দেখেন, মানুষকে বন্ধন থেকে মুক্ত করার কথা হিসেবে। এ লেখা কেবল জানায় তাঁরা এর কী অর্থ করেন। আয়াত থেকে ইতিহাস নিয়ে কোনো দাবি বা আজকের দিনের কোনো কর্মসূচি এখানে টানা হয়নি। ৯০:১১ আয়াতে যে মানুষটি চড়াই পেরোয়নি, তার সম্পর্কে আয়াতটি কেবল ততটুকুই বলে, যতটুকু তার ভাষায় আছে। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এতে কোনো কিছুর অনুমতি নেই।"
          },
          {
            "en": "The verses that follow continue the answer. 90:14 adds feeding on a day of severe hunger; 90:15 and 90:16 name an orphan near of kin and a needy person in the dust; 90:17 sets the condition of faith and of counselling one another to patience and compassion. This collection's reflection on 90:4 already traces the steep pass across them. This verse is the first step, and on its cost the commentators agree: someone pays, so that another person is no longer bound.",
            "bn": "পরের আয়াতগুলো উত্তরটা এগিয়ে নেয়। ৯০:১৪ যোগ করে প্রচণ্ড ক্ষুধার দিনে খাবার দেওয়ার কথা। ৯০:১৫ ও ৯০:১৬ নাম করে নিকটাত্মীয় ইয়াতীম আর ধুলোয় পড়ে থাকা অভাবীর। ৯০:১৭ শর্ত জুড়ে দেয় ঈমানের, আর পরস্পরকে ধৈর্য ও দয়ার উপদেশ দেওয়ার। এ সংকলনে ৯০:৪ আয়াতের আলোচনা সেগুলোর ওপর দিয়ে দুর্গম পথটা আগেই এঁকে দেখিয়েছে। এ আয়াত প্রথম ধাপ, আর এর খরচ নিয়ে তাফসীরকারেরা একমত: একজনকে দাম দিতে হয়, যাতে আরেকজন আর বাঁধা না থাকে।"
          }
        ]
      }
    ]
  },
  "90:15": {
    "sections": [
      {
        "h": {
          "en": "Who Sits at the Meal",
          "bn": "খাবারের পাতে কে বসবে"
        },
        "p": [
          {
            "en": "Surah al-Balad builds its central question in steps. Verse 90:11 says the human being has not attempted al-'aqabah, the steep pass; 90:12 asks what will make you know what the pass is; 90:13 answers with the freeing of a neck, and 90:14 adds, or feeding on a day of severe hunger. Verse 90:15 then names whom that feeding reaches: yatiman dha maqrabah, an orphan of near kin. In the Arabic text it is three words, and each of them carries weight.",
            "bn": "সূরা আল-বালাদ তার মূল প্রশ্নটা সাজায় ধাপে ধাপে। ৯০:১১ আয়াত বলে, মানুষ আল-আকাবা, অর্থাৎ দুর্গম গিরিপথে পা বাড়ায়নি। ৯০:১২ আয়াত জিজ্ঞেস করে, তুমি কি জানো সেই গিরিপথ কী? ৯০:১৩ আয়াতে উত্তর আসে: একটি গর্দান মুক্ত করা। ৯০:১৪ আয়াত যোগ করে: অথবা প্রচণ্ড ক্ষুধার দিনে খাবার দেওয়া। এরপর ৯০:১৫ আয়াত বলে দেয়, সেই খাবার কার কাছে পৌঁছাবে: ইয়াতীমান যা মাকরাবাহ, নিকটাত্মীয় ইয়াতীম। আরবীতে মাত্র তিনটি শব্দ, আর প্রতিটির নিজস্ব ভার আছে।"
          },
          {
            "en": "Two notes on the frame come before the words themselves. Verse 90:11 describes a person who did not take the steep road; it speaks only of what it names and licenses nothing against any living person or community. And 90:16, which follows, names a second recipient joined by aw, or. This article mentions it only as the next step in the list and leaves its own phrase to its own reading. The freeing of a neck is likewise left to this collection's reflection on 90:13, and the pass itself to the one on 90:4.",
            "bn": "শব্দগুলোতে যাওয়ার আগে কাঠামো নিয়ে দুটি কথা। ৯০:১১ আয়াত এমন এক মানুষের বর্ণনা দেয়, যে দুর্গম পথ ধরেনি। আয়াত কেবল ততটুকুই বলে, যা তার ভাষায় আছে। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু বলার অনুমতি এতে নেই। আর পরের আয়াত ৯০:১৬ 'আও', অর্থাৎ 'অথবা' দিয়ে দ্বিতীয় আরেকজন গ্রহীতার নাম আনে। এ লেখায় সেটি শুধু তালিকার পরের ধাপ হিসেবে উল্লেখ থাকবে, তার নিজের শব্দবন্ধ রইল তার নিজের আলোচনার জন্য। গর্দান মুক্ত করার প্রসঙ্গ একইভাবে রইল এই সংকলনে ৯০:১৩ আয়াতের আলোচনার জন্য, আর গিরিপথের কথা ৯০:৪ আয়াতের আলোচনায়।"
          },
          {
            "en": "Ma'arif al-Qur'an, which comments on 90:11 to 90:16 as one passage, explains al-'aqabah as obedience and devotion: just as a steep place saves a man from an enemy, righteous deeds save him from the punishment of the Hereafter. It then lists those deeds, and at 90:14 remarks that although feeding any hungry person carries great reward, feeding certain people carries a greater one. Verse 90:15 names the first of those people. The sections below follow the commentators through the three words in turn.",
            "bn": "মাআরিফুল কুরআন ৯০:১১ থেকে ৯০:১৬ পর্যন্ত আয়াতগুলোর ব্যাখ্যা দেয় একটানা এক অংশ হিসেবে। সেখানে আকাবার অর্থ আনুগত্য ও ইবাদত। খাড়া উঁচু জায়গা যেমন মানুষকে শত্রুর হাত থেকে বাঁচায়, নেক আমল তেমনি তাকে আখিরাতের শাস্তি থেকে বাঁচায়। এরপর সে আমলগুলোর তালিকা আসে। ৯০:১৪ আয়াতে মাআরিফ মন্তব্য করে, যেকোনো ক্ষুধার্তকে খাওয়ানোই বড় সওয়াবের কাজ, তবে কিছু বিশেষ মানুষকে খাওয়ানোর সওয়াব আরও বেশি। ৯০:১৫ আয়াত সেই মানুষদের প্রথমজনের পরিচয় দেয়। নিচের অংশগুলোতে আমরা তাফসীরকারদের সঙ্গে তিনটি শব্দ একে একে পড়ব।"
          }
        ]
      },
      {
        "h": {
          "en": "Fed on That Same Day",
          "bn": "সেই ক্ষুধার দিনেই খাবার"
        },
        "p": [
          {
            "en": "The first word, yatiman, does not stand alone. It completes the verbal noun it'am, feeding, at the head of 90:14, and the commentators show this by turning the noun into a verb. Ibn Kathir writes a'tama fi mithli hadha al-yawmi yatiman: he fed, on a day like this, an orphan. At-Tabari does the same with more detail: aw at'ama fi yawmi maja'atin, or he fed on a day of famine, and then names the one fed. The abridged English Ibn Kathir keeps the link: he gives food on a day like this to an orphan.",
            "bn": "প্রথম শব্দ ইয়াতীমান একা দাঁড়িয়ে নেই। ৯০:১৪ আয়াতের শুরুতে যে 'ইত'আম', অর্থাৎ খাওয়ানো, এ শব্দ তারই পূর্ণতা। তাফসীরকারেরা বিষয়টা দেখান বিশেষ্যটাকে ক্রিয়ায় বদলে দিয়ে। ইবন কাসীর লেখেন: আত'আমা ফী মিসলি হাযাল ইয়াওমি ইয়াতীমান, অর্থাৎ এমন দিনে সে একজন ইয়াতীমকে খাওয়াল। তাবারী একই কাজ করেন আরেকটু খুলে: আও আত'আমা ফী ইয়াওমি মাজা'আতিন, অথবা দুর্ভিক্ষের দিনে সে খাওয়াল। তারপর তিনি বলেন কাকে খাওয়াল। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণেও যোগসূত্রটা থাকে: এমন দিনে সে একজন ইয়াতীমকে খাবার দেয়।"
          },
          {
            "en": "Al-Muyassar keeps the noun instead of a verb: aw it'amun fi yawmin dhi maja'atin shadidah, or feeding on a day of severe hunger, and then yatiman min dhawi al-qarabah, an orphan from among the relatives. The Ma'arif says the same in its own words: feeding him in a day when he is hungry. The styles differ, the reading does not. None of the commentators consulted here debates the grammar further or proposes another construction, so none is chosen here: each reads the orphan as the one who is fed, on the day of hunger named in 90:14.",
            "bn": "মুয়াসসার ক্রিয়ায় না গিয়ে বিশেষ্যটাই রেখে দেয়: আও ইত'আমুন ফী ইয়াওমিন যী মাজা'আতিন শাদীদাহ, অথবা প্রচণ্ড ক্ষুধার দিনে খাওয়ানো। তারপর আসে: ইয়াতীমান মিন যাওয়িল কারাবাহ, আত্মীয়দের মধ্য থেকে একজন ইয়াতীমকে। মাআরিফুল কুরআনও নিজের ভাষায় একই কথা বলে: যেদিন সে ক্ষুধার্ত, সেদিন তাকে খাওয়ানো। বলার ধরন আলাদা, পড়াটা এক। ব্যাকরণ নিয়ে এর বেশি তর্ক বা অন্য কোনো গঠনের প্রস্তাব সংগৃহীত কোনো তাফসীরে নেই। তাই এখানে কোনোটাকে বেছে নেওয়ার প্রশ্ন ওঠে না। সবাই ইয়াতীমকে পড়েন খাবার পাওয়া মানুষ হিসেবে, আর দিনটা ৯০:১৪ আয়াতের সেই ক্ষুধার দিন।"
          }
        ]
      },
      {
        "h": {
          "en": "Fatherless, Weak, or Bereft",
          "bn": "ইয়াতীম কাকে বলে"
        },
        "p": [
          {
            "en": "At-Tabari's gloss gives the fullest working definition among the texts consulted here: saghiran la aba lahu, a small child who has no father. Two conditions sit in that phrase. The person is small, and the loss is the father's. At-Tabari does not argue for either condition here; he states them as what yatim means in the verse and moves on to the kinship. The abridged English Ibn Kathir and the Ma'arif simply say an orphan, and al-Baghawi and as-Sa'di use the Qur'an's own word without defining it.",
            "bn": "সংগৃহীত লেখাগুলোর মধ্যে সবচেয়ে পূর্ণ সংজ্ঞাটা দেন তাবারী: সাগীরান লা আবা লাহু, এমন ছোট কেউ যার বাবা নেই। এ কথায় দুটি শর্ত আছে। মানুষটি ছোট, আর হারানোটা বাবার। তাবারী এখানে কোনো শর্তের পক্ষে যুক্তি দেন না। আয়াতে ইয়াতীম বলতে কী বোঝায়, সেটুকু বলে তিনি আত্মীয়তার প্রসঙ্গে চলে যান। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ আর মাআরিফ শুধু 'ইয়াতীম' বলেই থামে। বাগাভী ও সা'দী কুরআনের শব্দটাই ব্যবহার করেন, আলাদা করে কোনো সংজ্ঞা দেন না।"
          },
          {
            "en": "Al-Qurtubi turns to the linguists. The people of the language, he reports, say the orphan is so called for his weakness: yatima ar-rajulu yutman is said of a man when he grows weak. They also mention that among people the orphan is the child who has lost the father, while among animals it is the young that has lost the mother. He adds that the subject was covered in full in Surat al-Baqarah; that passage was not consulted for this verse, and nothing here is drawn from it.",
            "bn": "কুরতুবী যান ভাষাবিদদের কাছে। তিনি জানান, ভাষার পণ্ডিতেরা বলেন, ইয়াতীমকে এ নাম দেওয়া হয়েছে তার দুর্বলতার কারণে। কেউ দুর্বল হয়ে পড়লে আরবরা বলে, ইয়াতিমার রাজুলু ইউতমান। তাঁরা আরও বলেন, মানুষের মধ্যে ইয়াতীম সে, যে বাবাকে হারিয়েছে। পশুর মধ্যে ইয়াতীম সে, যে মাকে হারিয়েছে। কুরতুবী যোগ করেন, বিষয়টি সূরা আল-বাকারায় পুরোপুরি আলোচিত হয়েছে। সেই অংশ এ আয়াতের জন্য সংগ্রহ করা হয়নি, তাই এখানে সেখান থেকে কিছু নেওয়া হয়নি।"
          },
          {
            "en": "Then comes a second position, which al-Qurtubi gives without settling the matter: some of the people of the language say the orphan is one whose two parents have died. In support he quotes a line of Qays ibn al-Mulawwah: to God I complain of the loss of Layla, as an orphan complained to God of the loss of both parents. So the texts consulted here hold two lexical readings side by side, the loss of the father and the loss of both. Al-Qurtubi names both, and this article keeps both without choosing.",
            "bn": "এরপর আসে দ্বিতীয় একটি মত, যা কুরতুবী উল্লেখ করেন কোনো মীমাংসা না টেনে। কিছু ভাষাবিদ বলেন, ইয়াতীম সে, যার বাবা-মা দুজনেই মারা গেছেন। এর সমর্থনে তিনি কায়স ইবনুল মুলাওয়াহের একটি পঙক্তি আনেন: লায়লাকে হারানোর কষ্ট আমি আল্লাহর কাছে জানাই, যেমন বাবা-মা দুজনকে হারিয়ে কোনো ইয়াতীম আল্লাহর কাছে ফরিয়াদ করেছিল। ফলে সংগৃহীত লেখায় দুটি আভিধানিক অর্থ পাশাপাশি রয়ে যায়: শুধু বাবাকে হারানো, আর দুজনকেই হারানো। কুরতুবী দুটিরই নাম নেন। এ লেখাও দুটিই রাখে, কোনোটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Maqrabah Means",
          "bn": "মাকরাবাহ শব্দের অর্থ"
        },
        "p": [
          {
            "en": "On dha maqrabah the commentators consulted here speak with one voice. Ibn Kathir glosses it dha qarabatin minhu, related to him, and lists who said so before him: Ibn 'Abbas (RA), 'Ikrimah, al-Hasan, ad-Dahhak and as-Suddi. At-Tabari writes that by dhu al-maqrabah is meant dha al-qarabah, the one of kinship, and gives the same from Ibn Zayd through his own chain: dha qarabah. Al-Baghawi says it in a single line, and al-Qurtubi defines the word with the same single noun, qarabah, kinship.",
            "bn": "যা মাকরাবাহ নিয়ে সংগৃহীত তাফসীরগুলো একই সুরে কথা বলে। ইবন কাসীর এর অর্থ করেন যা কারাবাতিন মিনহু, অর্থাৎ তার আত্মীয়। কারা আগে এ কথা বলেছেন, তাও জানান: ইবন আব্বাস (রাঃ), ইকরিমা, হাসান, দাহহাক ও সুদ্দী। তাবারী লেখেন, যুল মাকরাবাহ বলতে বোঝানো হয়েছে যাল কারাবাহ, অর্থাৎ আত্মীয়তার সম্পর্কওয়ালা। নিজের সনদে ইবন যায়দ থেকেও তিনি একই কথা আনেন: যা কারাবাহ। বাগাভী কথাটা বলেন এক লাইনে, আর কুরতুবীও শব্দটার সংজ্ঞা দেন ওই এক বিশেষ্য দিয়েই: কারাবাহ, আত্মীয়তা।"
          },
          {
            "en": "Two of them add a small turn of phrase. Al-Baghawi spells out the relation from the reader's side: yatiman baynaka wa baynahu qarabah, an orphan between whom and you there is kinship. Al-Qurtubi gives the idiom the word belongs to: one says fulan dhu qarabati and fulan dhu maqrabati, so-and-so is my relative, the two forms used alike. Maqrabah, in their hands, is a way of saying qarabah, not a separate idea. The kinship is between the giver and the orphan, and al-Baghawi's you puts the reader in the giver's place.",
            "bn": "দুজন এর সঙ্গে ছোট্ট একটা কথা জোড়েন। বাগাভী সম্পর্কটা বুঝিয়ে দেন পাঠকের দিক থেকে: ইয়াতীমান বাইনাকা ওয়া বাইনাহু কারাবাহ, এমন ইয়াতীম যার সঙ্গে আপনার আত্মীয়তা আছে। কুরতুবী জানান শব্দটা কোন বাগধারার: আরবরা বলে, ফুলানুন যূ কারাবাতী, আবার বলে ফুলানুন যূ মাকরাবাতী, দুটোরই মানে অমুক আমার আত্মীয়। অর্থাৎ তাঁদের কাছে মাকরাবাহ আলাদা কোনো ধারণা নয়, কারাবাহরই আরেক রূপ। আত্মীয়তাটা দাতা আর ইয়াতীমের মধ্যে। বাগাভীর ওই 'আপনার' শব্দটা পাঠককে বসিয়ে দেয় দাতার জায়গায়।"
          },
          {
            "en": "Does near here mean near by blood, or near in some other sense, as a neighbour or a friend is near? None of the texts consulted here raises that question. All of them gloss the word as qarabah, kinship, and al-Muyassar names the bond that is kept as silat ar-rahim, the tie of the womb, which is a family tie. No commentator consulted here extends maqrabah to living nearby or to friendship, so this article does not extend it either, and leaves the question where the sources leave it.",
            "bn": "এখানে 'নিকট' মানে কি রক্তের সম্পর্কে নিকট, নাকি অন্য কোনোভাবে, যেমন প্রতিবেশী বা বন্ধু কাছের হয়? সংগৃহীত কোনো লেখায় এ প্রশ্ন ওঠেইনি। সবাই শব্দটার অর্থ করেছেন কারাবাহ, আত্মীয়তা। মুয়াসসার যে বন্ধন রক্ষার কথা বলে, তার নাম দেয় সিলাতুর রাহিম, রেহেমের বন্ধন, অর্থাৎ পারিবারিক সম্পর্ক। কোনো তাফসীরকার মাকরাবাহকে পাশাপাশি বাস করা বা বন্ধুত্ব পর্যন্ত টেনে নেননি। তাই এ লেখাও টেনে নেয় না। প্রশ্নটা যেখানে সূত্রগুলো রেখেছে, সেখানেই থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Rewards at One Meal",
          "bn": "এক বেলার খাবারে দুই নেকি"
        },
        "p": [
          {
            "en": "Why name a relative at all, when 90:14 already praises feeding the hungry? Al-Muyassar answers inside its gloss: the related orphan is one in whom yajtami'u fihi fadlu as-sadaqati wa silatu ar-rahim, the merit of charity and the keeping of the womb-tie come together. Ma'arif al-Qur'an says the same in English: if an orphaned family member is given food to eat, its reward is twofold, for satisfying the hunger of a hungry person and for maintaining family ties and fulfilling his rights.",
            "bn": "৯০:১৪ আয়াত তো ক্ষুধার্তকে খাওয়ানোর প্রশংসা আগেই করেছে, তাহলে আবার আত্মীয়ের নাম কেন? মুয়াসসার উত্তরটা দেয় তার ব্যাখ্যার ভেতরেই। আত্মীয় ইয়াতীমের মধ্যে ইয়াজতামি'উ ফীহি ফাদলুস সাদাকাতি ওয়া সিলাতুর রাহিম, অর্থাৎ সদকার ফযীলত আর আত্মীয়তার বন্ধন রক্ষা, দুটো একসঙ্গে মেলে। মাআরিফুল কুরআন ইংরেজিতে একই কথা বলে। পরিবারের কোনো ইয়াতীম সদস্যকে খাওয়ালে সওয়াব হয় দ্বিগুণ। এক সওয়াব ক্ষুধার্তের ক্ষুধা মেটানোর, আরেক সওয়াব পারিবারিক বন্ধন রক্ষা আর তার হক আদায়ের।"
          },
          {
            "en": "As-Sa'di reads three things into the phrase rather than two. His gloss is jami'an bayna kawnihi yatiman, faqiran, dha qarabah: combining in himself being an orphan, being poor, and being of kin. The verse itself does not use the word faqir, poor; it is as-Sa'di's addition, and the text consulted here gives no reason for it beyond the gloss. What his line does make plain is that he sees the claims meeting in one person, so that a single meal answers more than one of them at once.",
            "bn": "সা'দী এ শব্দবন্ধে দুটির বদলে তিনটি দিক দেখেন। তাঁর ব্যাখ্যা: জামি'আন বাইনা কাওনিহী ইয়াতীমান, ফাকীরান, যা কারাবাহ। অর্থাৎ একই মানুষের মধ্যে তিনটি জিনিস একসঙ্গে: সে ইয়াতীম, সে গরীব, আর সে আত্মীয়। আয়াতে 'ফকীর' বা গরীব শব্দটা নেই। এটা সা'দীর সংযোজন, আর সংগৃহীত লেখায় এর পক্ষে আলাদা কোনো কারণ তিনি দেননি। তবে তাঁর এক লাইন থেকে এটুকু পরিষ্কার: তিনি দাবিগুলোকে দেখেন একজন মানুষের মধ্যে মিলিত অবস্থায়। ফলে এক বেলার খাবার একসঙ্গে একাধিক দাবির জবাব দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "An Order of Merit",
          "bn": "নেকির তারতম্য"
        },
        "p": [
          {
            "en": "Al-Qurtubi draws a comparison from the phrase. The verse, he says, teaches you that charity given to kin is better than charity given to those who are not kin, just as charity given to an orphan who has no guardian, la kafila lahu, is better than charity given to an orphan who finds someone to support him. Both halves of his sentence weigh the same thing from two sides: a family claim on the one hand, and on the other the absence of anyone who carries the orphan's needs.",
            "bn": "এ শব্দবন্ধ থেকে কুরতুবী একটা তুলনা টানেন। তিনি বলেন, আয়াত আপনাকে শেখায়: অনাত্মীয়কে দেওয়া সদকার চেয়ে আত্মীয়কে দেওয়া সদকা উত্তম। ঠিক যেমন, যে ইয়াতীমের দেখাশোনার কেউ নেই, লা কাফিলা লাহু, তাকে দেওয়া সদকা উত্তম সেই ইয়াতীমকে দেওয়া সদকার চেয়ে, যার ভরণপোষণের কেউ আছে। তাঁর বাক্যের দুই অংশ একই জিনিস মাপে দুই দিক থেকে। একদিকে পরিবারের দাবি। অন্যদিকে এমন কারও না থাকা, যে ইয়াতীমের প্রয়োজনের ভার বইবে।"
          },
          {
            "en": "Ma'arif al-Qur'an adds a third measure, which belongs to the day rather than the person: feeding him in a day when he is hungry, it says, will attract more reward. It then moves to the next verse, 90:16, with the remark that the poorer the person is, the greater the reward for the spender. These are rankings of merit within a good deed. None of the texts consulted here says that an unrelated orphan, or a relative who is not an orphan, falls outside the steep pass; they speak of where the reward is greater.",
            "bn": "মাআরিফুল কুরআন তৃতীয় একটি মাপকাঠি যোগ করে, যা মানুষের নয়, দিনের। মাআরিফের ভাষায়, যেদিন সে ক্ষুধার্ত সেদিন তাকে খাওয়ালে সওয়াব বেশি হবে। এরপর মাআরিফ চলে যায় পরের আয়াত ৯০:১৬-এ। সেখানে মন্তব্য করে, মানুষটি যত গরীব, দাতার সওয়াবও তত বেশি। এগুলো একটি নেক আমলের ভেতরে নেকির তারতম্য। অনাত্মীয় ইয়াতীম, কিংবা ইয়াতীম নয় এমন আত্মীয়, দুর্গম গিরিপথের বাইরে পড়ে যায়, এমন কথা সংগৃহীত কোনো লেখায় নেই। তাঁরা কথা বলেন কোথায় সওয়াব বেশি, তা নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Gift That Counts Twice",
          "bn": "যে দান দুবার গোনা হয়"
        },
        "p": [
          {
            "en": "Ibn Kathir supports the kinship gloss with a hadith, introducing it with kama ja'a fi al-hadith, as has come in the hadith, which marks it as a parallel rather than a report of why the verse was revealed. He gives Imam Ahmad's chain from Salman ibn 'Amir (RA), who heard the Messenger of Allah ﷺ, then adds that at-Tirmidhi and an-Nasa'i recorded it, and says of the chain he cited, hadha isnadun sahih, this chain is sound. That is Ibn Kathir's own judgment of Ahmad's chain.",
            "bn": "আত্মীয়তার এই ব্যাখ্যার পক্ষে ইবন কাসীর একটি হাদিস আনেন। শুরু করেন 'কামা জা'আ ফিল হাদিস', অর্থাৎ 'যেমন হাদিসে এসেছে' বলে। এতে বোঝা যায়, এটা একটা সমান্তরাল বর্ণনা, আয়াত নাজিলের কারণের বিবরণ নয়। তিনি ইমাম আহমাদের সনদ দেন সালমান ইবন আমির (রাঃ) থেকে, যিনি রাসূলুল্লাহ ﷺ-কে বলতে শুনেছেন। তারপর জানান, তিরমিযী ও নাসাঈও এটি বর্ণনা করেছেন। নিজের উদ্ধৃত সনদ সম্পর্কে বলেন, হাযা ইসনাদুন সহীহ, এ সনদ সহীহ। এটা আহমাদের সনদ নিয়ে ইবন কাসীরের নিজের মূল্যায়ন।"
          },
          {
            "en": "An-Nasa'i's wording, in the published English (Sunan an-Nasa'i 2582): \"It was narrated from Salman bin 'Amir that the Prophet said: 'Giving charity to a poor person is charity, and (giving) to a relative is two things, charity and upholding the ties of kinship.'\" The published text shows no grading from an-Nasa'i, and none is supplied here. The narration speaks of charity to any relative. It is not about orphans in particular, and its link to this verse is the one Ibn Kathir draws.",
            "bn": "নাসাঈর বর্ণনা, প্রকাশিত ইংরেজিতে যেমন আছে (সুনান আন-নাসাঈ ২৫৮২), তার বাংলা: \"সালমান ইবন আমির (রাঃ) থেকে বর্ণিত, নবী ﷺ বলেছেন: 'গরীবকে দান করা একটি সদকা, আর আত্মীয়কে দান করা দুটি জিনিস: সদকা, এবং আত্মীয়তার বন্ধন রক্ষা।'\" পাঠে নাসাঈর দেওয়া কোনো মান উল্লেখ নেই, এখানেও কোনো মান জুড়ে দেওয়া হয়নি। বর্ণনাটি যেকোনো আত্মীয়কে দানের কথা বলে। বিশেষ করে ইয়াতীমের কথা এতে নেই। এ আয়াতের সঙ্গে এর যোগসূত্র ইবন কাসীরের টানা।"
          },
          {
            "en": "At-Tirmidhi records the same saying as hadith 658, inside a longer narration from Salman ibn 'Amir (RA) that first tells the one breaking his fast to do so with dried dates, or else with water. There at-Tirmidhi gives his own grading in Arabic: hadithu Salmana ibni 'Amirin hadithun hasan, the hadith of Salman ibn 'Amir is hasan. So two judgments are on record here, and they are of different kinds: Ibn Kathir calls Ahmad's chain sound, and at-Tirmidhi calls his own narration hasan. Neither is raised above what its author said.",
            "bn": "তিরমিযী একই বাণী এনেছেন ৬৫৮ নম্বর হাদিসে, সালমান ইবন আমির (রাঃ)-এর একটি দীর্ঘ বর্ণনার ভেতরে। সে বর্ণনার শুরুতে বলা হয়েছে, ইফতার করলে শুকনো খেজুর দিয়ে করবে, খেজুর না পেলে পানি দিয়ে। সেখানে তিরমিযী আরবীতে নিজের মান দিয়েছেন: হাদিসু সালমানাবনি আমিরিন হাদিসুন হাসান, সালমান ইবন আমিরের হাদিসটি হাসান। তাহলে এখানে দুটি মূল্যায়ন আছে, আর দুটি দুই ধরনের। ইবন কাসীর আহমাদের সনদকে সহীহ বলেন, তিরমিযী নিজের বর্ণনাকে বলেন হাসান। কারও কথাকেই তাঁর বলা মানের উপরে তোলা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Relative Easy to Miss",
          "bn": "যে আত্মীয় সহজেই চোখ এড়ায়"
        },
        "p": [
          {
            "en": "Read together, the texts consulted here make a modest and concrete point. The verse does not ask for a grand gesture. It asks for food, on a hard day, for a young child who has lost a father, or both parents on the second reading al-Qurtubi reports, and who is tied to the giver by family. Every commentator who explains maqrabah says the same thing, and two of them, al-Muyassar and the Ma'arif, say the gift is counted twice because it keeps a family tie while it feeds.",
            "bn": "সংগৃহীত লেখাগুলো একসঙ্গে পড়লে কথাটা দাঁড়ায় সাদামাটা আর বাস্তব। আয়াত বড় কোনো আয়োজন চায় না। চায় কঠিন দিনে খাবার, এমন ছোট কারও জন্য যে বাবাকে হারিয়েছে, কুরতুবীর জানানো দ্বিতীয় মতে বাবা-মা দুজনকেই, আর যে দাতার সঙ্গে পারিবারিক বন্ধনে বাঁধা। মাকরাবাহর ব্যাখ্যা যিনিই দিয়েছেন, একই কথা বলেছেন। আর মুয়াসসার ও মাআরিফ বলে, দানটা দুবার গোনা হয়, কারণ খাওয়ানোর সঙ্গে সঙ্গে তা একটি পারিবারিক বন্ধনও রক্ষা করে।"
          },
          {
            "en": "Perhaps that is why the relative needs naming. A related orphan is close enough to be overlooked: the need is familiar, and the duty seems to belong to the whole family and so to nobody in particular. The steep pass of 90:11 is not only climbed in some distant place; on this verse's showing it can begin at a relative's door. The surah goes on in 90:16 and after, and those steps are left for their own reading. This verse asks that the nearest hungry orphan not be forgotten.",
            "bn": "হয়তো এ কারণেই আত্মীয়ের কথা আলাদা করে বলা দরকার ছিল। আত্মীয় ইয়াতীম এতটাই কাছের যে সহজেই চোখ এড়িয়ে যায়। অভাবটা চেনা, আর দায়টা মনে হয় গোটা পরিবারের, ফলে আসলে কারও নয়। ৯০:১১ আয়াতের দুর্গম গিরিপথ শুধু দূরের কোনো জায়গায় পাড়ি দেওয়ার জিনিস নয়। এ আয়াতের আলোয় তা শুরু হতে পারে কোনো আত্মীয়ের দরজায়। সূরা এগিয়ে যায় ৯০:১৬ ও তার পরের আয়াতগুলোতে, সেগুলো তাদের নিজেদের আলোচনার জন্য রইল। এ আয়াত শুধু এটুকু চায়: সবচেয়ে কাছের যে ইয়াতীম ক্ষুধার্ত, তাকে যেন কেউ ভুলে না যায়।"
          }
        ]
      }
    ]
  },
  "90:16": {
    "sections": [
      {
        "h": {
          "en": "The Meal's Second Guest",
          "bn": "খাবারের দ্বিতীয় মেহমান"
        },
        "p": [
          {
            "en": "Aw miskinan dha matrabah: or a needy person in the dust. The verse is four words in Arabic, and the opening aw, or, hangs it on what came before. The feeding on a day of severe hunger belongs to 90:14, and the first person fed, an orphan near of kin, to 90:15. Al-Muyassar repeats the frame when it explains the two verses together: feeding, on a day of severe famine, an orphan from among the relatives, or a destitute poor person who has nothing.",
            "bn": "আও মিসকীনান যা মাতরাবাহ: অথবা ধুলোয় পড়ে থাকা কোনো মিসকীনকে। আরবীতে আয়াতটিতে চারটি শব্দ। শুরুর আও, মানে অথবা, একে আগের কথার সঙ্গে বেঁধে দেয়। প্রচণ্ড ক্ষুধার দিনে খাওয়ানোর কথা আছে ৯০:১৪ আয়াতে, আর যাকে প্রথম খাওয়ানো হবে, সেই নিকটাত্মীয় ইয়াতীমের কথা ৯০:১৫ আয়াতে। মুয়াসসার দুই আয়াতের ব্যাখ্যা একসঙ্গে দিতে গিয়ে পুরো কাঠামোটা আবার মনে করিয়ে দেয়: কঠিন দুর্ভিক্ষের দিনে আত্মীয়দের মধ্যকার কোনো ইয়াতীমকে খাওয়ানো, অথবা এমন নিঃস্ব গরীবকে, যার কাছে কিছুই নেই।"
          },
          {
            "en": "This article stays with the two words that end the verse, dha matrabah. The steep pass has its reflection at 90:12, and the orphan and the day of hunger have theirs at 90:15. Three verses in a row close on words with the same ring: masghabah, hunger; maqrabah, kinship; matrabah, which has the ground in it. The first describes a day and the second a family tie. The third describes how low a person has been brought.",
            "bn": "এ আলোচনা থাকবে আয়াতের শেষ দুই শব্দ নিয়ে: যা মাতরাবাহ। দুর্গম গিরিপথের কথা আছে ৯০:১২ আয়াতের আলোচনায়, ইয়াতীম আর ক্ষুধার দিনের কথা ৯০:১৫ আয়াতের আলোচনায়। পরপর তিনটি আয়াত শেষ হয় একই সুরের শব্দে: মাসগাবাহ, ক্ষুধা; মাকরাবাহ, আত্মীয়তা; আর মাতরাবাহ, যার ভেতরে মাটি আছে। প্রথমটি একটি দিনের কথা বলে, দ্বিতীয়টি পারিবারিক বন্ধনের। তৃতীয়টি বলে, একজন মানুষ কতটা নিচে নেমে যেতে বাধ্য হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word With Soil in It",
          "bn": "যে শব্দে মাটি লেগে আছে"
        },
        "p": [
          {
            "en": "At-Tabari takes matrabah as a word on the pattern maf'alah, from tariba ar-rajul, which he explains as: dust touched the man. Al-Baghawi takes it from the same verb, as its verbal noun, but gives the verb its other sense: tariba means he became poor. The two do not hear quite the same thing. For one, the word begins with earth on a body. For the other, it has already become a plain word for poverty.",
            "bn": "তাবারীর মতে মাতরাবাহ শব্দটি মাফআলাহ ছাঁচের, এসেছে তারিবার রাজুল থেকে। এর অর্থ তিনি করেন: লোকটির গায়ে ধুলো লাগল। বাগাভীও শব্দটি আনেন একই ক্রিয়া থেকে, একে ক্রিয়ামূল ধরে। তবে ক্রিয়াটির অন্য অর্থ নেন তিনি: তারিবা মানে সে গরীব হয়ে গেল। দুজন ঠিক এক জিনিস শোনেন না। একজনের কাছে শব্দটির শুরু মানুষের গায়ে লাগা মাটি থেকে। আরেকজনের কাছে তা অভাব বোঝানোরই সোজা একটি শব্দ।"
          },
          {
            "en": "Al-Qurtubi adds Abu Hamid al-Kharzanji, who ties matrabah to a word of the same root for hard circumstances. The passage then quotes a line by al-Hudhali: when a guest stopped in our land, we shed the blood of camels fi turbat al-hal, in the dust of our condition. The line is there for its vocabulary, but read as a scene it shows hosts who are hard pressed themselves and still feed whoever comes.",
            "bn": "কুরতুবী এখানে আবু হামিদ খারযানজীর কথাও আনেন। তিনি মাতরাবাহকে জোড়েন একই ধাতুর এমন এক শব্দের সঙ্গে, যার অর্থ কঠিন অবস্থা। এরপর আসে হুযালীর কবিতার একটি চরণ: আমাদের দেশে কোনো মেহমান নামলে আমরা উটের রক্ত ঝরাতাম ফী তুরবাতিল হাল, অর্থাৎ আমাদের দুরবস্থার ধুলোর মধ্যেই। চরণটি আনা হয়েছে শব্দের প্রমাণ হিসেবে। তবে দৃশ্য হিসেবে পড়লে দেখা যায়, মেজবান নিজেই টানাটানিতে আছে, তবু যে এসেছে তাকে খাওয়াচ্ছে।"
          },
          {
            "en": "Ibn Kathir brings in a second word for the ground. He glosses the miskin here as faqir mudqi', a poor man in utter want, clinging to the dust, and notes that dust is also called ad-daq'a'. So more than one Arabic word for deep poverty carries soil inside it. At 72:15 Ibn Zayd uses the root of this verse to set tarib, the destitute, against mutrib, the rich; the reflection there has that comparison.",
            "bn": "ইবন কাসীর মাটির আরেকটি শব্দ সামনে আনেন। এখানকার মিসকীনকে তিনি বলেন ফাকীর মুদকি, অর্থাৎ এমন নিঃস্ব গরীব যে ধুলোর সঙ্গে লেগে আছে। সঙ্গে জানিয়ে দেন, ধুলোর আরেক নাম আদ-দাকআ। তাহলে চরম অভাব বোঝাতে আরবীর একাধিক শব্দের ভেতরেই মাটি মিশে আছে। ৭২:১৫ আয়াতে ইবন যায়দ এ আয়াতের ধাতু দিয়েই তারিব আর মুতরিবকে মুখোমুখি দাঁড় করান, একজন নিঃস্ব, অন্যজন ধনী। সে তুলনা ওই আয়াতের আলোচনায় আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Between Him and Ground",
          "bn": "মাটি আর তার মাঝে কিছু নেই"
        },
        "p": [
          {
            "en": "At-Tabari sorts what the early commentators said into three sides. The first is the man who clings to the dust. He brings it from Ibn 'Abbas (RA) by many chains, and the wording shifts a little from chain to chain: he has no shelter but the dust; nothing covers him but the dust; nothing protects him from it; he sticks to it from the severity of poverty; he is cast down on the road, with no house but the dust.",
            "bn": "আগের যুগের মুফাসসিরদের কথা তাবারী তিনটি ভাগে সাজান। প্রথম ভাগে আছে সেই মানুষ, যে ধুলোর সঙ্গে লেগে আছে। কথাটি তিনি অনেকগুলো সূত্রে ইবন আব্বাস (রাঃ) থেকে আনেন, আর সূত্রভেদে শব্দ সামান্য বদলায়। ধুলো ছাড়া তার কোনো আশ্রয় নেই। ধুলো ছাড়া তাকে ঢাকার কিছু নেই। ধুলো থেকে তাকে বাঁচানোর কিছু নেই। অভাবের তীব্রতায় সে মাটির সঙ্গে লেগে গেছে। সে রাস্তায় পড়ে আছে, ধুলো ছাড়া তার কোনো ঘর নেই।"
          },
          {
            "en": "Mujahid, through whom most of those chains run, says it in his own name as well: fallen in the dust, or cast on the ground with nothing to keep him from it. Al-Qurtubi's version of him is more exact: neither clothing nor anything else shields him from the dust. 'Ikrimah says: clinging to the ground out of need. Al-Baghawi and as-Sa'di give this sense as their own gloss, the first from his poverty and harm, the second from need and necessity.",
            "bn": "এসব সূত্রের বেশির ভাগই গেছে মুজাহিদের মাধ্যমে। তিনি নিজের কথা হিসেবেও এটি বলেন: সে ধুলোয় পড়ে গেছে, কিংবা মাটিতে পড়ে আছে, তা থেকে আগলে রাখার কিছু নেই। কুরতুবীর উদ্ধৃতিতে মুজাহিদের কথা আরও নির্দিষ্ট: কাপড় বা অন্য কিছু, কোনোটিই তাকে ধুলো থেকে আড়াল করে না। ইকরিমা বলেন, অভাবের কারণে সে মাটির সঙ্গে লেগে আছে। বাগাভী আর সা'দী এ অর্থই নেন নিজেদের ব্যাখ্যা হিসেবে। বাগাভী কারণ বলেন তার দারিদ্র্য ও দুর্দশা, সা'দী বলেন প্রয়োজন ও নিরুপায় অবস্থা।"
          },
          {
            "en": "Put side by side, these phrases describe what is missing, not what the man is like. No house, no clothing that would serve, nothing at all between a body and the bare earth. None of the commentaries read here describes his face, his manners or his past. The reader is told what he needs, which is all that someone bringing food would have to know.",
            "bn": "কথাগুলো পাশাপাশি রাখলে বোঝা যায়, এখানে মানুষটি কেমন তা বলা হয়নি, বলা হয়েছে তার কী নেই। ঘর নেই, কাজে লাগার মতো কাপড় নেই, শরীর আর খালি মাটির মাঝে কিছুই নেই। তার চেহারা, আচরণ বা অতীত নিয়ে এখানে পড়া তাফসীরগুলোর কোনোটি কিছু বলে না। পাঠক শুধু জানতে পারে তার কী দরকার। যে খাবার নিয়ে যাবে, তার এর বেশি জানার দরকারও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Poor Without Visible Dust",
          "bn": "ধুলো চোখে না পড়লেও অভাবী"
        },
        "p": [
          {
            "en": "The second side in at-Tabari moves the weight from the place to the need. He is the person in want, they said, whether he clings to the dust or not, and the phrase comes only from the saying tariba ar-rajul, the man became poor. Ibn 'Abbas (RA) is reported here too, through another chain: in severe need. Ibn Zayd says: a man with a need, and the tarib is the needy man. 'Ikrimah says: the muharaf who has no wealth, the luckless man described at 70:25.",
            "bn": "তাবারীর দ্বিতীয় ভাগে জোরটা জায়গা থেকে সরে আসে অভাবের দিকে। এঁদের কথা হলো, সে অভাবী মানুষ, ধুলোয় লেগে থাকুক বা না থাকুক। কথাটা এসেছে কেবল তারিবার রাজুল থেকে, মানে লোকটি গরীব হয়ে গেল। অন্য এক সূত্রে এখানেও ইবন আব্বাস (রাঃ)-এর কথা আছে: তীব্র অভাবী। ইবন যায়দ বলেন, যার প্রয়োজন আছে; তারিব মানেই অভাবী। ইকরিমা বলেন, এমন মুহারাফ যার কোনো সম্পদ নেই। এই ভাগ্যবিড়ম্বিত মানুষটির পরিচয় আছে ৭০:২৫ আয়াতের আলোচনায়।"
          },
          {
            "en": "If the dust is an idiom for want, then the person the verse means may be wearing clean clothes and standing under a roof. He may be a neighbour whose income has stopped. The needy who do not ask, and so go unnoticed, are the subject of 2:273, where the Prophet's ﷺ saying on who the miskin is has its place. How miskin differs from faqir is set out at 9:60 and 18:79. Here the verse adds a degree: need that has gone as far down as need can go.",
            "bn": "ধুলো যদি অভাবেরই আরেক নাম হয়, তাহলে আয়াতের মানুষটির গায়ে পরিষ্কার জামা থাকতে পারে, মাথার উপর ছাদও থাকতে পারে। হতে পারে সে এমন কোনো প্রতিবেশী, যার রোজগার বন্ধ হয়ে গেছে। যে অভাবী হাত পাতে না বলে কারও চোখেও পড়ে না, তার কথা ২:২৭৩ আয়াতে। মিসকীন কে, তা নিয়ে নবী ﷺ-এর কথাটিও সেখানে আছে। মিসকীন আর ফকিরের তফাত আছে ৯:৬০ ও ১৮:৭৯ আয়াতের আলোচনায়। এ আয়াত যোগ করে অভাবের মাত্রা: যে অভাব নামতে নামতে একেবারে তলায় ঠেকেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Whole Household Brought Low",
          "bn": "গোটা সংসার যখন মাটিতে"
        },
        "p": [
          {
            "en": "The third side looks at the whole family. He is the man with many dependants, who have been pressed to the dust by hardship and severe need. Ibn 'Abbas (RA) appears again, by yet another chain: a needy person with children and dependants, with no kinship between you and him. Sa'id ibn Jubayr says: a man with dependants. Qatadah says: we used to be told that the tarib is the man with dependants who has nothing. Ad-Dahhak says: dependants clinging to the ground from poverty and strain.",
            "bn": "তৃতীয় ভাগের চোখ গোটা পরিবারের দিকে। তার উপর নির্ভর করে অনেকে, আর কষ্ট ও তীব্র অভাব তাদের সবাইকে ধুলোয় নামিয়ে এনেছে। আরও এক সূত্রে ইবন আব্বাস (রাঃ) আবার আসেন: সন্তান আর পরিবারের ভার বওয়া এক মিসকীন, যার সঙ্গে তোমার কোনো আত্মীয়তা নেই। সাঈদ ইবন জুবাইর বলেন, পরিবারের ভার যার কাঁধে। কাতাদা বলেন, আমাদের বলা হতো, তারিব সেই মানুষ, যার উপর পরিবারের ভার অথচ হাতে কিছু নেই। দাহহাক বলেন, দারিদ্র্য আর কষ্টে মাটির সঙ্গে লেগে থাকা পোষ্যরা।"
          },
          {
            "en": "This widens the meal. The verse names a single needy person, but on this reading a family stands behind him, and whoever feeds him is feeding them as well. Ibn Kathir adds Muqatil ibn Hayyan to those who read it so. The dust is no longer a picture of a lone figure at the roadside.",
            "bn": "এতে খাবারের পরিধি বড় হয়ে যায়। আয়াতে মিসকীন একজনই, কিন্তু এ ব্যাখ্যায় তার পেছনে দাঁড়িয়ে আছে গোটা পরিবার। তাকে যে খাওয়ায়, সে তাদেরও খাওয়ায়। যাঁরা এভাবে পড়েছেন, ইবন কাসীর তাঁদের সঙ্গে মুকাতিল ইবন হাইয়ানের নামও যোগ করেন। ধুলো তখন আর শুধু পথের ধারে একা পড়ে থাকা মানুষের ছবি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Name, Several Answers",
          "bn": "একই নাম, কয়েকটি জবাব"
        },
        "p": [
          {
            "en": "The three sides are not three camps. Ibn 'Abbas (RA) stands on all of them. 'Ikrimah is on the first and the second. Sa'id ibn Jubayr passes on the first from Ibn 'Abbas and gives the third in his own name. Anyone who wants to pin one reading to one man will not manage it. At-Tabari does not try; he lets the same names come round again.",
            "bn": "তিনটি ভাগ মানে তিনটি আলাদা দল নয়। ইবন আব্বাস (রাঃ) আছেন সব ভাগেই। ইকরিমা আছেন প্রথম আর দ্বিতীয় ভাগে। সাঈদ ইবন জুবাইর প্রথম কথাটি ইবন আব্বাস (রাঃ) থেকে পৌঁছে দেন, আর তৃতীয়টি বলেন নিজের নামে। একটি ব্যাখ্যাকে একজন মানুষের সঙ্গে বেঁধে ফেলতে চাইলে তা হওয়ার নয়। তাবারী সে চেষ্টাও করেন না, একই নাম বারবার ফিরে আসতে দেন।"
          },
          {
            "en": "Then he chooses. The soundest view, he says, is that it means a needy person who has clung to the dust from poverty and need, because that is the plain sense, and because matrabah comes from dust touching a man. Al-Qurtubi's own opening is softer by a single word, ka'annahu, as if: he has nothing, so that it is as if he had clung to the dust from poverty, with no shelter but the dust. In at-Tabari the earth is a fact; in al-Qurtubi it can also be a likeness.",
            "bn": "এরপর তিনি নিজে বেছে নেন। তাঁর মতে সবচেয়ে সঠিক কথা হলো, এখানে এমন মিসকীনের কথা, যে দারিদ্র্য আর অভাবে ধুলোর সঙ্গে লেগে গেছে। কারণ শব্দের প্রকাশ্য অর্থ এটাই, আর মাতরাবাহ এসেছে মানুষের গায়ে ধুলো লাগা থেকে। কুরতুবীর শুরুর কথাটা একটি শব্দের জন্য একটু নরম: কাআন্নাহু, যেন। তার কিছুই নেই, এতটাই যে মনে হয় যেন অভাবে সে ধুলোর সঙ্গে লেগে গেছে, ধুলো ছাড়া তার আশ্রয় নেই। তাবারীর কাছে মাটি বাস্তব, কুরতুবীর কথায় তা উপমাও হতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Debtor, Patient, Stranger",
          "bn": "ঋণী, রোগী, পরদেশি"
        },
        "p": [
          {
            "en": "Beside these three, al-Qurtubi and Ibn Kathir keep a shorter list in which each speaker points to a particular person. 'Ikrimah: the man in debt; in Ibn Kathir's wording, the poor man who owes and is in need. Abu Sinan: the man with a chronic illness. Sa'id ibn Jubayr, in a further answer: the man who has nobody. Each is a different way to reach the ground: a loan, a body that does not recover, a life with no one left to call.",
            "bn": "এই তিনটি ভাগের পাশে কুরতুবী আর ইবন কাসীর আরও ছোট একটি তালিকা রাখেন। সেখানে প্রত্যেকে একজন নির্দিষ্ট মানুষের দিকে আঙুল তোলেন। ইকরিমা: যে ঋণী; ইবন কাসীরের ভাষায়, এমন গরীব যার ঘাড়ে ঋণ আর হাতে অভাব। আবু সিনান: যে দীর্ঘদিনের রোগী। সাঈদ ইবন জুবাইরের আরেক জবাব: যার কেউ নেই। মাটিতে এসে ঠেকার পথ একেক জনের একেক রকম: ধারের টাকা, সেরে না ওঠা শরীর, ডাকার মতো কেউ না থাকা জীবন।"
          },
          {
            "en": "The last on the list turns on another sense of soil. 'Ikrimah reports from Ibn 'Abbas (RA) that the man of matrabah is al-ba'id at-turbah, he whose own soil is far away, that is, the stranger far from his homeland. Ibn Kathir gives the same report, with Ibn Abi Hatim's explanation in nearly the same words. Now the dust is not under the man but behind him, the earth of a home he cannot reach. People who work or shelter far from their own country will know what is meant.",
            "bn": "তালিকার শেষ কথাটি মাটির আরেক অর্থ ধরে। ইকরিমা ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, মাতরাবাহর মানুষটি হলো আল-বাঈদুত তুরবাহ, যার নিজের মাটি অনেক দূরে, অর্থাৎ স্বদেশ থেকে দূরে থাকা পরদেশি। ইবন কাসীরও এ বর্ণনা আনেন, আর ইবন আবী হাতিমের ব্যাখ্যা দেন প্রায় একই শব্দে। এখানে ধুলো আর মানুষটির নিচে নেই, আছে তার পেছনে: যে বাড়িতে সে ফিরতে পারছে না, সেই বাড়ির মাটি। কাজের খোঁজে বা আশ্রয়ের জন্য যারা নিজের দেশ থেকে দূরে থাকে, তারা কথাটা বুঝবে।"
          },
          {
            "en": "Ibn Kathir closes his list with a short judgement: all of these are close in meaning. He does not ask the reader to choose the debtor over the patient, or the stranger over the father of many. Need has more than one road to the ground, and the verse has a single word wide enough for people who arrive by any of them.",
            "bn": "ইবন কাসীর তালিকা শেষ করেন ছোট একটি মন্তব্যে: এ সবগুলোর অর্থ কাছাকাছি। রোগীকে ফেলে ঋণীকে, কিংবা অনেক সন্তানের বাবাকে ফেলে পরদেশিকে বেছে নিতে তিনি পাঠককে বলেন না। অভাবের পথ একটি নয়, তবে সব পথই মাটিতে এসে ঠেকে। যে যে পথেই আসুক, সবার জায়গা হয়ে যায় আয়াতের এই একটি শব্দে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fed Without Being Family",
          "bn": "আত্মীয় নয়, তবু পাতে ভাগ"
        },
        "p": [
          {
            "en": "Set beside 90:15, a phrase in the third side's report from Ibn 'Abbas (RA) stands out: no kinship between you and him. The orphan of the verse before was dha maqrabah, tied to the giver by family, and the reflection there shows how a gift to kin counts twice. The needy person here brings no such tie. On this report his claim is his need and nothing more, and the surah still counts feeding him as part of the climb.",
            "bn": "৯০:১৫ আয়াতের পাশে রাখলে তৃতীয় ভাগে ইবন আব্বাস (রাঃ)-এর বর্ণনার একটি কথা চোখে পড়ে: যার সঙ্গে তোমার কোনো আত্মীয়তা নেই। আগের আয়াতের ইয়াতীম ছিল যা মাকরাবাহ, দাতার সঙ্গে তার রক্তের টান। আত্মীয়কে দিলে কীভাবে দুই দিকের সওয়াব মেলে, তা ওই আয়াতের আলোচনায় আছে। এখানকার মিসকীনের তেমন কোনো বাঁধন নেই। এ বর্ণনায় তার দাবি শুধু তার অভাব। তবু তাকে খাওয়ানোকেও সূরা গিরিপথে চড়ারই অংশ ধরে।"
          },
          {
            "en": "Ma'arif al-Qur'an measures the reward by the same need. Feeding any hungry person is an act of great reward, it says on this passage, and feeding certain people carries more; the poorer the person is, the greater the reward for the spender. Our own gifts often travel the other way, towards people who can return them.",
            "bn": "মাআরিফুল কুরআন সওয়াবও মাপে ওই অভাব দিয়েই। এ অংশের ব্যাখ্যায় বলা হয়েছে, যেকোনো ক্ষুধার্তকে খাওয়ানো বড় সওয়াবের কাজ, আর কিছু মানুষকে খাওয়ালে সওয়াব আরও বেশি। মানুষটি যত গরীব, খরচ যে করে তার সওয়াবও তত বড়। অথচ আমাদের উপহার প্রায়ই উল্টো পথে চলে, যায় তাদের কাছে যারা ফিরিয়ে দিতে পারবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where He Lies, Where He Stands",
          "bn": "ধুলোয় জায়গা, আল্লাহর কাছে মর্যাদা"
        },
        "p": [
          {
            "en": "None of the commentaries read here attaches a hadith to this verse. A general narration, not tied to it, belongs beside the dust. In Sahih Muslim (2622) Abu Hurayrah (RA) reports from the Prophet ﷺ that there are people with unkempt hair, pushed away at the doors, whose oath Allah would fulfil if they swore by Him. The Arabic says ash'ath, unkempt, which is not the word of this verse, but the point carries over: people push such a person from their doors, and Allah honours his oath.",
            "bn": "এখানে পড়া তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস জোড়েনি। তবে একটি সাধারণ হাদীস এই ধুলোর পাশে রাখার মতো, যদিও তা এ আয়াতের সঙ্গে বাঁধা নয়। সহীহ মুসলিমে (২৬২২) আবু হুরায়রা (রাঃ) নবী ﷺ থেকে বর্ণনা করেন যে, এলোমেলো চুলের এমন মানুষও আছে, যাদের দরজা থেকে তাড়িয়ে দেওয়া হয়, অথচ তারা আল্লাহর নামে কসম করলে আল্লাহ তা পূরণ করেন। আরবীতে শব্দটি আশআস, উশকোখুশকো; এ আয়াতের শব্দ সেটি নয়। তবু কথাটা এখানেও খাটে: মানুষ যাকে দরজা থেকে ঠেলে দেয়, আল্লাহ তার কসমের মান রাখেন।"
          },
          {
            "en": "So the dust says where a man has been left, and nothing about where he stands with Allah. The commentators name poverty, need, harm and strain as what brought him there, and in none of the texts read here is he blamed for it. Nor does the verse make him something to look at. A meal given in order to be seen giving it belongs with the boast of 90:6, not with this climb.",
            "bn": "তাই ধুলো শুধু জানায় একজন মানুষকে কোথায় ফেলে রাখা হয়েছে, আল্লাহর কাছে তার মর্যাদা নিয়ে কিছুই বলে না। কেন সে সেখানে, তার কারণ হিসেবে তাফসীরকারেরা বলেন দারিদ্র্য, অভাব, দুর্দশা আর কষ্টের কথা। এখানে পড়া কোনো লেখায় এর জন্য তাকে দোষ দেওয়া হয়নি। আয়াত তাকে তাকিয়ে দেখার জিনিসও বানায় না। লোকে দেখবে বলে যে খাবার দেওয়া হয়, তার জায়গা ৯০:৬ আয়াতের বড়াইয়ের পাশে, এই চড়াইয়ে নয়।"
          },
          {
            "en": "Two limits belong here. The man of 90:11 who did not take the climb is described as the text describes him, and that licenses nothing against any living person or community. And this article rules nothing on who may receive zakah, a question taken up at 9:60. What the verse itself asks is plain: on a hard day, food for a person who has nothing.",
            "bn": "দুটি সীমা এখানে বলে রাখা দরকার। ৯০:১১ আয়াতে যে মানুষটি গিরিপথে পা বাড়ায়নি, আয়াত তার যে বর্ণনা দেয়, তা কেবল তারই বর্ণনা। এর জোরে জীবিত কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কিছু করা বা বলার অনুমতি নেই। আর যাকাত কে পাবে, সে ব্যাপারে এ লেখা কোনো রায় দেয় না, সে প্রসঙ্গ আছে ৯:৬০ আয়াতে। আয়াতের নিজের চাওয়াটা সোজা: কঠিন দিনে এমন একজনের জন্য খাবার, যার কিছুই নেই।"
          }
        ]
      }
    ]
  },
  "90:17": {
    "sections": [
      {
        "h": {
          "en": "Who Makes the Climb",
          "bn": "চড়াই পার হয় কে"
        },
        "p": [
          {
            "en": "Surah al-Balad names the steep pass in 90:13 to 90:16: freeing a neck, or feeding on a day of hunger an orphan near of kin or a needy person in the dust. Those verses have their own articles here. Verse 90:17, nine words in Arabic, turns from what the climber does to who the climber is: thumma kana mina alladhina amanu, then he was among those who believed, wa tawasaw bis-sabr, and counselled one another to patience, wa tawasaw bil-marhamah, and counselled one another to mercy.",
            "bn": "সূরা বালাদ ৯০:১৩ থেকে ৯০:১৬ আয়াতে দুর্গম গিরিপথের পরিচয় দিয়েছে: একজনের গলা বাঁধনমুক্ত করা, অথবা ক্ষুধার দিনে নিকটাত্মীয় ইয়াতীম কিংবা ধুলোয় মিশে থাকা মিসকীনকে খাওয়ানো। ওই আয়াতগুলো নিয়ে এ সংকলনে আলাদা প্রবন্ধ আছে। আরবিতে নয়টি শব্দের ৯০:১৭ আয়াত এবার প্রশ্ন বদলায়। চড়াইয়ে যে উঠছে সে কী করে, তা আর নয়; সে কে, সেটাই এখন কথা। সুম্মা কানা মিনাল্লাযীনা আমানূ: তারপর সে হলো তাদের একজন, যারা ঈমান এনেছে। ওয়া তাওয়াসাও বিসসাবরি: আর তারা একে অপরকে সবরের উপদেশ দিয়েছে। ওয়া তাওয়াসাও বিলমারহামাহ: আর একে অপরকে দয়ার উপদেশ দিয়েছে।"
          },
          {
            "en": "At-Tabari reads the subject of kana as the same man the surah has been describing, the one who said, I have squandered heaps of wealth: then this man was among those who believed in Allah and His Messenger, believing with them as they believed. Ma'arif al-Qur'an says that the good actions of the verses before are not enough, on their own, to raise the stature of the Muslim community. After naming faith, the verse points the believer to a social and moral duty: to teach his fellow Muslims to be patient and to be merciful.",
            "bn": "তাবারীর মতে কানা ক্রিয়ার কর্তা সেই লোকটিই, যার কথা সূরাটি আগে থেকে বলে আসছে, যে বড়াই করে বলেছিল, আমি রাশি রাশি সম্পদ উড়িয়েছি। তাবারীর ব্যাখ্যায় অর্থ দাঁড়ায়: তারপর এই লোকটি হলো তাদের একজন, যারা আল্লাহ ও তাঁর রাসূলের উপর ঈমান এনেছে; তারা যেমন ঈমান এনেছে, সে-ও তাদের সঙ্গে তেমনি ঈমান আনে। মাআরিফুল কুরআন বলে, আগের আয়াতের নেক কাজগুলো একা মুসলিম সমাজের মর্যাদা উঁচু করার জন্য যথেষ্ট নয়। ঈমানের কথা বলার পর আয়াতটি মুমিনকে তার সামাজিক ও নৈতিক দায়িত্বের দিকে ফেরায়: অন্য মুসলিম ভাইদের সবর আর দয়া শেখানো।"
          }
        ]
      },
      {
        "h": {
          "en": "The Small Word Thumma",
          "bn": "ছোট্ট শব্দ সুম্মা"
        },
        "p": [
          {
            "en": "Thumma usually means then, after an interval, which would place faith after the freeing and the feeding. Al-Qurtubi's first reading does not let the order stand that way. No one breaks through the pass by freeing a neck or feeding on a day of hunger until he is among those who believe, because faith in Allah is the condition for deeds of obedience to be accepted. The obedience must come accompanied by faith. He cites 9:54, where only their disbelief in Allah and His Messenger kept the hypocrites' spending from being accepted.",
            "bn": "সুম্মা সাধারণত বোঝায় 'তারপর', কিছুটা বিরতির পর। সে অর্থে ঈমান আসে দাসমুক্তি আর খাওয়ানোর পরে। কুরতুবীর প্রথম ব্যাখ্যা এ ক্রম মেনে নেয় না। তিনি বলেন, গলা মুক্ত করে বা ক্ষুধার দিনে খাইয়ে কেউ গিরিপথ পার হয় না, যতক্ষণ না সে ঈমানদারদের একজন হয়। কারণ আল্লাহর উপর ঈমানই আনুগত্যের আমল কবুল হওয়ার শর্ত। আমলের সঙ্গে ঈমান থাকতেই হবে। দলিল হিসেবে তিনি ৯:৫৪ আয়াত আনেন। সেখানে মুনাফিকদের দান কবুল না হওয়ার একমাত্র কারণ বলা হয়েছে এই যে, তারা আল্লাহ ও তাঁর রাসূলকে অস্বীকার করেছিল।"
          },
          {
            "en": "He then records other readings under it is said. One: he did these things as a believer and then stayed on his faith until death, as in 20:82, which promises forgiveness to whoever repents, believes, does good and then keeps to guidance. Another: then he was among those who believe that these acts will benefit them with Allah. A third: he did these acts for Allah's sake and afterwards believed in Muhammad ﷺ. And a last: thumma here carries the sense of wa, and. Al-Baghawi gives the same pair: these acts benefit only with faith, and it is said that thumma means wa.",
            "bn": "এরপর কুরতুবী 'বলা হয়' দিয়ে আরও কিছু ব্যাখ্যা উল্লেখ করেন। এক: সে মুমিন অবস্থাতেই এসব করেছে, তারপর মৃত্যু পর্যন্ত ঈমানের উপর টিকে থেকেছে। এর নজির ২০:৮২, যেখানে ক্ষমার ওয়াদা সেই ব্যক্তির জন্য, যে তওবা করে, ঈমান আনে, নেক আমল করে, তারপর হিদায়াতের পথে অটল থাকে। আরেক ব্যাখ্যা: তারপর সে হলো তাদের একজন, যারা বিশ্বাস করে যে এসব আমল আল্লাহর কাছে তাদের কাজে আসবে। তৃতীয়টি: আল্লাহর সন্তুষ্টির জন্য সে এসব নেক কাজ করেছে, পরে মুহাম্মাদ ﷺ-এর উপর ঈমান এনেছে। শেষটি: এখানে সুম্মা মানে ওয়া, অর্থাৎ 'এবং'। বাগাভীও একই দুটি কথা বলেন: ঈমান থাকলেই এসব আমল কাজে আসে, আর বলা হয় সুম্মা মানে ওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "After, or All Along",
          "bn": "পরে, নাকি শুরু থেকেই"
        },
        "p": [
          {
            "en": "Ibn Kathir does not treat the word as a delay at all. Then, along with these beautiful and pure qualities, he is a believer in his heart, seeking their reward from Allah. He sets the verse beside 17:19, whoever wants the Hereafter and strives for it as it deserves while he is a believer, their striving is appreciated, and 16:97, whoever does good, male or female, while a believer. The Muyassar agrees: then, with doing these good works, he was among those who made their faith sincere for Allah.",
            "bn": "ইবন কাসীর শব্দটিকে কোনো বিলম্ব হিসেবেই পড়েন না। তাঁর ব্যাখ্যায়: এই সুন্দর ও পবিত্র গুণগুলোর পাশাপাশি সে অন্তরে ঈমানদার, আর এর প্রতিদান সে আল্লাহর কাছেই আশা করে। আয়াতটিকে তিনি মিলিয়ে দেখান ১৭:১৯ আয়াতের সঙ্গে: যে আখিরাত চায় এবং মুমিন অবস্থায় তার জন্য যথাযথ চেষ্টা করে, তাদের চেষ্টার কদর করা হবে। আর ১৬:৯৭ আয়াতের সঙ্গে: পুরুষ হোক বা নারী, যে মুমিন অবস্থায় নেক আমল করে। মুয়াসসারও একইভাবে পড়ে: এসব নেক কাজ করার সঙ্গে সঙ্গে সে তাদের একজন ছিল, যারা আল্লাহর জন্য ঈমানকে খাঁটি করেছে।"
          },
          {
            "en": "Al-Jalalayn says thumma here orders the things being mentioned, not the times they happened: at the moment he took on the climb, he was already one of those who believe. So the commentators read here give three answers to the small word. Some keep a sequence in time, as in al-Qurtubi's readings of later faith or lasting faith. Some make it an order of statement. Some make it simply and. None of the texts read for this verse calls it a step up in rank, so this article does not either.",
            "bn": "জালালাইন বলে, এখানে সুম্মা ঘটনার সময়ের ক্রম নয়, বলার ক্রম সাজায়। অর্থাৎ যে মুহূর্তে সে চড়াইয়ে পা রেখেছে, তখনই সে ঈমানদারদের একজন। তাহলে এখানে পড়া তাফসীরগুলো ছোট্ট শব্দটির তিনটি আলাদা উত্তর দেয়। কেউ সময়ের ক্রম ধরে রাখেন, যেমন কুরতুবীর বর্ণিত পরে ঈমান আনা বা আজীবন ঈমানে টিকে থাকার ব্যাখ্যা। কেউ একে বলার ক্রম বানান। কেউ সোজা 'এবং' অর্থ নেন। এ আয়াতের জন্য পড়া কোনো লেখাই একে মর্যাদার ধাপ বলেনি, তাই এ প্রবন্ধও তা বলছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Generous Before Islam",
          "bn": "ইসলামের আগের দানশীলতা"
        },
        "p": [
          {
            "en": "Al-Qurtubi brings two reports into this discussion, and both are in the Sahih collections. In the first, in Muslim (214), 'A'isha (RA) asks the Prophet ﷺ about Ibn Jud'an, a man of the days before Islam who kept up family ties and fed the poor: would that help him? The answer was no, because he had never once asked his Lord to forgive his sin on the Day of Recompense. The reflection on 14:18 gives the wording. Al-Qurtubi places it with his first reading, that obedience must come with faith.",
            "bn": "এ আলোচনায় কুরতুবী দুটি বর্ণনা আনেন, দুটিই সহীহ গ্রন্থে আছে। প্রথমটি মুসলিমের (২১৪)। আয়েশা (রাঃ) নবী ﷺ-কে জিজ্ঞেস করেন ইসলামপূর্ব যুগের লোক ইবন জুদআন সম্পর্কে, যে আত্মীয়তার বন্ধন রক্ষা করত আর গরিবদের খাওয়াত। এসব কি তার কাজে আসবে? উত্তর ছিল, না। কারণ প্রতিদান দিবসে নিজের গুনাহের ক্ষমা সে রবের কাছে কোনোদিন চায়নি। পুরো ভাষ্য আছে ১৪:১৮ আয়াতের আলোচনায়। কুরতুবী এটিকে রাখেন তাঁর প্রথম ব্যাখ্যার সঙ্গে: আমলের সঙ্গে ঈমান থাকতেই হবে।"
          },
          {
            "en": "The second is from Hakim ibn Hizam (RA). Al-Bukhari (1436) has him say: Before embracing Islam I used to do good deeds like giving in charity, slave-manumitting, and the keeping of good relations with Kith and kin. Shall I be rewarded for those deeds? The Prophet ﷺ replied, You became Muslim with all those good deeds (Without losing their reward). Al-Qurtubi sets it under the reading in which the deeds came first and faith in Muhammad ﷺ after. Neither report names this verse. They answer two different questions, about a man who never sought forgiveness and a man who came to Islam.",
            "bn": "দ্বিতীয়টি হাকীম ইবন হিযাম (রাঃ)-এর। বুখারীর (১৪৩৬) বর্ণনায় তিনি বলেন: হে আল্লাহর রাসূল, জাহিলিয়াতের যুগে আমি সাদাকা, দাসমুক্তি আর আত্মীয়তার বন্ধন রক্ষার মতো কিছু নেক কাজ করতাম। এগুলোর কি কোনো প্রতিদান আছে? নবী ﷺ বললেন: তুমি যে কল্যাণ আগে করেছ, তা নিয়েই মুসলিম হয়েছ। কুরতুবী এটি রাখেন সেই ব্যাখ্যার নিচে, যেখানে নেক কাজ আগে আর মুহাম্মাদ ﷺ-এর উপর ঈমান পরে। কোনো বর্ণনাতেই এ আয়াতের নাম নেই। দুটি দুই প্রশ্নের জবাব: একজন কোনোদিন ক্ষমা চায়নি, আরেকজন ইসলামে এসেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Joining Those Who Believed",
          "bn": "ঈমানদারদের কাতারে শামিল"
        },
        "p": [
          {
            "en": "Kana mina alladhina: he was among those who. Maududi, in Tafhim al-Qur'an, stops on that wording. The verse does not say then he believed, but then he joined those who believed. Believing as an individual and resting content with it, he writes, is not what is wanted; each new believer should join those who already believe, so that a believing society forms and works to establish virtue and wipe out vice. At-Tabari's gloss leans the same way: he believes with them, as they believed.",
            "bn": "কানা মিনাল্লাযীনা: সে ছিল তাদের একজন, যারা। তাফহীমুল কুরআনে সাইয়্যেদ আবুল আ'লা মওদূদী এই শব্দবিন্যাসে থামেন। আয়াতটি বলেনি 'তারপর সে ঈমান আনল'; বলেছে 'তারপর সে ঈমানদারদের দলে শামিল হলো'। তাঁর মতে একা ঈমান এনে তাতেই তুষ্ট থাকা কাম্য নয়। প্রত্যেক নতুন মুমিন আগের মুমিনদের সঙ্গে যুক্ত হবে, যাতে একটি ঈমানদার সমাজ গড়ে ওঠে আর সে সমাজ নেকি প্রতিষ্ঠা ও মন্দ দূর করার কাজ করে। তাবারীর ব্যাখ্যাও একই দিকে ঝোঁকে: তারা যেমন ঈমান এনেছে, সে-ও তাদের সঙ্গে তেমনি ঈমান আনে।"
          },
          {
            "en": "Tawasaw is a verb of the shared kind, and at-Tabari, al-Qurtubi and al-Baghawi all gloss it the same way: some of them counselled others. Counsel then runs in both directions; the one who advises today is the one advised tomorrow. Maududi gives the reason it must be shared. A believer tested alone faces the danger of defeat at every step, while a society whose members support one another in patience gains the strength to face evil.",
            "bn": "তাওয়াসাও এমন ক্রিয়া, যাতে কাজটা পারস্পরিক। তাবারী, কুরতুবী ও বাগাভী তিনজনই এর একই ব্যাখ্যা দেন: তাদের একজন আরেকজনকে উপদেশ দিয়েছে। ফলে উপদেশ চলে দুই দিকেই। আজ যে উপদেশ দেয়, কাল সে-ই উপদেশ পায়। কেন এটা মিলেমিশে হতে হবে, মওদূদী তার কারণ বলেন। একা পরীক্ষার মুখে পড়া মুমিনের প্রতি পদে হেরে যাওয়ার ভয় থাকে। কিন্তু যে সমাজের সদস্যরা সবরের পরীক্ষায় একে অপরকে সাহায্য করে, সে সমাজ মন্দের মোকাবিলা করার শক্তি পায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Patience, Named Three Ways",
          "bn": "সবর কীসের উপর"
        },
        "p": [
          {
            "en": "Bis-sabr, to patience, and the commentators name what the patience is with. At-Tabari: with what befell them in the cause of Allah. Al-Baghawi: upon Allah's obligations and commands. The Muyassar: in obeying Allah and in keeping away from disobeying Him. Al-Qurtubi gathers three objects: patience upon obedience to Allah, patience away from disobedience, and patience with the trials and calamities that strike. As-Sa'di keeps the same three and calls the last the painful decrees. Ma'arif al-Qur'an defines sabr as holding oneself back from evil deeds and acting on good ones.",
            "bn": "বিসসাবরি, সবরের উপদেশ। কীসের উপর সবর, তাফসীরকারেরা তা বলে দেন। তাবারী: আল্লাহর পথে তাদের উপর যা এসে পড়ে, তার উপর সবর। বাগাভী: আল্লাহর ফরজ ও আদেশ পালনে সবর। মুয়াসসার: আল্লাহর আনুগত্যে সবর, আর তাঁর নাফরমানি থেকে নিজেকে বিরত রাখায় সবর। কুরতুবী তিনটি ক্ষেত্র একসঙ্গে আনেন: আল্লাহর আনুগত্যে সবর, গুনাহ থেকে দূরে থাকায় সবর, আর বিপদ ও মুসিবতে সবর। সা'দীও এই তিনটিই রাখেন, শেষটিকে বলেন কষ্টদায়ক তাকদীর। মাআরিফুল কুরআনের সংজ্ঞায় সবর মানে মন্দ কাজ থেকে নিজেকে সংযত রাখা আর ভালো কাজের উপর আমল করা।"
          },
          {
            "en": "As-Sa'di also describes what the counsel looks like in practice: that they urge one another to submit to all this and to carry it out in full, with an open chest and a settled soul. Ibn Kathir names a different object, patience with the harm people do, and sets it right beside mercy toward those same people. The commentators here do not contradict one another; each adds an object, and the verse itself leaves the word unbounded.",
            "bn": "উপদেশটা বাস্তবে কেমন, সা'দী তা-ও বলেন: তারা একে অপরকে এসব মেনে নিতে উৎসাহ দেয়, আর খোলা মনে, প্রশান্ত চিত্তে পুরোপুরি পালন করতে বলে। ইবন কাসীর আরেকটি ক্ষেত্রের নাম করেন: মানুষের দেওয়া কষ্টে সবর। আর ঠিক তার পাশেই রাখেন সেই মানুষদের প্রতি দয়া। তাফসীরকারেরা এখানে একে অপরের বিরোধিতা করেন না। প্রত্যেকে একটি করে ক্ষেত্র যোগ করেন, আর আয়াতটি নিজে শব্দটিকে কোনো সীমায় বাঁধেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Mercy Kept in Circulation",
          "bn": "দয়া যেন থেমে না যায়"
        },
        "p": [
          {
            "en": "Bil-marhamah, to mercy. At-Tabari supports his gloss with a report through 'Ikrimah from Ibn 'Abbas (RA): marhamat an-nas, mercy toward people. Al-Baghawi says the same in two words, mercy to people. The Muyassar and al-Qurtubi widen it to al-khalq, all of creation. Al-Qurtubi then closes the circle the surah has drawn: when they do this, they show mercy to the orphan and the needy, the very people of 90:15 and 90:16. On his reading, the counsel to mercy is what keeps the earlier deeds alive.",
            "bn": "বিলমারহামাহ, দয়ার উপদেশ। তাবারী তাঁর ব্যাখ্যার পক্ষে ইকরিমার সূত্রে ইবন আব্বাস (রাঃ)-এর কথা আনেন: মারহামাতুন নাস, মানুষের প্রতি দয়া। বাগাভীও দুই শব্দে একই কথা বলেন: মানুষের প্রতি দয়া। মুয়াসসার আর কুরতুবী একে আরও বড় করে বলেন আল-খালক, গোটা সৃষ্টির প্রতি দয়া। এরপর কুরতুবী সূরাটির আঁকা বৃত্তটি পূর্ণ করেন। তিনি বলেন, তারা এমন করলে ইয়াতীম আর মিসকীনের প্রতি দয়া করবে, অর্থাৎ ৯০:১৫ ও ৯০:১৬ আয়াতের সেই মানুষগুলোর প্রতিই। তাঁর ব্যাখ্যায় দয়ার উপদেশই আগের নেক কাজগুলোকে বাঁচিয়ে রাখে।"
          },
          {
            "en": "As-Sa'di spells out what mercy to creation includes: giving to their needy, teaching those who do not know, standing by them in everything they need, helping them toward their good in religion and in this world, and loving for them what a person loves for himself, and disliking for them what he dislikes for himself. Ma'arif al-Qur'an defines marhamah as showing mercy to each other, feeling with others and refraining from hurting them. Having defined both words, it says that this embraces almost all the injunctions of the religion.",
            "bn": "সৃষ্টির প্রতি দয়ার ভেতরে কী কী পড়ে, সা'দী তা খুলে বলেন। তাদের অভাবীকে দান করা, অজ্ঞকে শেখানো, তাদের যেকোনো প্রয়োজনে পাশে দাঁড়ানো, দ্বীন ও দুনিয়ার কল্যাণে সাহায্য করা। আর নিজের জন্য যা ভালোবাসে, তাদের জন্যও তা ভালোবাসা, নিজের জন্য যা অপছন্দ করে, তাদের জন্যও তা অপছন্দ করা। মাআরিফুল কুরআনে মারহামাহ মানে একে অপরের প্রতি দয়া করা, অন্যের কষ্ট নিজের মনে অনুভব করা আর কাউকে কষ্ট না দেওয়া। দুটি শব্দের সংজ্ঞা দেওয়ার পর গ্রন্থটি বলে, এর মধ্যে দ্বীনের প্রায় সব বিধান এসে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Merciful Are Shown Mercy",
          "bn": "দয়ালুর প্রতি রহমানের দয়া"
        },
        "p": [
          {
            "en": "Ibn Kathir follows his gloss with: as has come in the hadith. None of the narrations he brings mentions this verse; he sets them beside it as parallels, and no tafsir read here gives the verse an occasion of revelation. At-Tirmidhi (1924) records from 'Abdullah ibn 'Amr (RA) that the Messenger of Allah ﷺ said: The merciful are shown mercy by Ar-Rahman. Be merciful on the earth, and you will be shown mercy from Who is above the heavens. The womb is named after Ar-Rahman, so whoever connects it, Allah connects him, and whoever severs it, Allah severs him. At-Tirmidhi grades it hasan sahih.",
            "bn": "নিজের ব্যাখ্যার পর ইবন কাসীর বলেন: যেমন হাদীসে এসেছে। তাঁর আনা বর্ণনাগুলোর কোনোটিতেই এ আয়াতের উল্লেখ নেই। তিনি সেগুলো আয়াতের পাশে রাখেন সমার্থক কথা হিসেবে। এখানে পড়া কোনো তাফসীর আয়াতটির শানে নুযূলও উল্লেখ করেনি। তিরমিযী (১৯২৪) আবদুল্লাহ ইবন আমর (রাঃ) থেকে বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: দয়াশীলদের প্রতি রহমান দয়া করেন। পৃথিবীতে যারা আছে তাদের প্রতি দয়া করো, আসমানে যিনি আছেন তিনি তোমাদের প্রতি দয়া করবেন। রক্তের বন্ধন (রাহিম) রহমানেরই একটি শাখা। যে তা জুড়ে রাখে, আল্লাহ তাকে জুড়ে রাখেন, আর যে তা ছিন্ন করে, আল্লাহ তাকে ছিন্ন করেন। তিরমিযী একে হাসান সহীহ বলেছেন।"
          },
          {
            "en": "His second narration is in al-Bukhari (7376), from Jarir ibn 'Abdullah (RA): Allah will not be merciful to those who are not merciful to mankind. He also cites Abu Dawud, and that report (4943), from 'Abdullah ibn 'Amr (RA), reads: Those who do not show mercy to our young ones and do not realise the right of our elders are not from us. Abu Dawud gives no grading for it there. Beside the verse, they show what the counsel to mercy guards: mercy shown is mercy received.",
            "bn": "তাঁর দ্বিতীয় বর্ণনাটি বুখারীতে (৭৩৭৬), জারীর ইবন আবদুল্লাহ (রাঃ) থেকে: যে মানুষের প্রতি দয়া করে না, আল্লাহ তার প্রতি দয়া করেন না। তিনি আবু দাউদের বর্ণনাও আনেন। আবু দাউদের (৪৯৪৩) সেই বর্ণনা, আবদুল্লাহ ইবন আমর (রাঃ) থেকে: যে আমাদের ছোটদের প্রতি দয়া করে না এবং বড়দের হক বোঝে না, সে আমাদের দলভুক্ত নয়। সেখানে আবু দাউদ এর কোনো মান উল্লেখ করেননি। আয়াতের পাশে রাখলে বোঝা যায়, দয়ার উপদেশ আসলে কী আগলে রাখে: যে দয়া করে, সে-ই দয়া পায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Companies, One Closed Fire",
          "bn": "দুই দল, এক রুদ্ধ আগুন"
        },
        "p": [
          {
            "en": "Then 90:18: those are ashab al-maymanah. At-Tabari: those who did these deeds, freeing necks, feeding the orphan and the rest, are the people of the right, taken on the Day of Resurrection toward the right, to Paradise. Al-Qurtubi lists four explanations: they get their books in their right hands, from Muhammad ibn Ka'b al-Qurazi and others; they were blessed for themselves, from Yahya ibn Sallam; they were taken from the right side of Adam (AS), from Ibn Zayd; their station is on the right, from Maymun ibn Mihran. He gathers them: these are the people of Paradise, as in 56:27.",
            "bn": "তারপর ৯০:১৮: তারাই আসহাবুল মাইমানাহ। তাবারী বলেন, যারা এসব কাজ করেছে, গলা মুক্ত করেছে, ইয়াতীমকে খাইয়েছে, আরও যা বলা হয়েছে, তারাই ডানপন্থী। কিয়ামতের দিন তাদের নেওয়া হবে ডান দিকে, জান্নাতের পথে। কুরতুবী চারটি ব্যাখ্যা উল্লেখ করেন। মুহাম্মাদ ইবন কা'ব কুরাযী ও অন্যদের মতে তারা ডান হাতে আমলনামা পাবে। ইয়াহইয়া ইবন সাল্লামের মতে তারা নিজেদের জন্য বরকতময়। ইবন যায়দের মতে তাদের নেওয়া হয়েছিল আদম (আঃ)-এর ডান পাশ থেকে। মাইমূন ইবন মিহরানের মতে তাদের অবস্থান ডান দিকে। কুরতুবী সবগুলো এক করে বলেন: তারা জান্নাতবাসী, যেমন ৫৬:২৭ আয়াতে।"
          },
          {
            "en": "Verse 90:19 names the other company: those who disbelieved in Our signs are ashab al-mash'amah. At-Tabari reads the signs as Our proofs, marks and arguments, in the scriptures, the messengers and the rest; they are the people of the left, taken toward the left. Al-Qurtubi mirrors each explanation, ending with 56:41. As-Sa'di says they cast all this behind their backs: they did not believe, did no good and showed no mercy to Allah's servants, the reverse of 90:17. The verse describes those it describes, and licenses nothing against any living person or community.",
            "bn": "৯০:১৯ আয়াত অন্য দলের নাম বলে: যারা আমার আয়াত অস্বীকার করেছে, তারাই আসহাবুল মাশআমাহ। তাবারীর ব্যাখ্যায় আয়াত মানে আমার প্রমাণ, নিদর্শন ও যুক্তি, কিতাব, রাসূল ও অন্য সবকিছুতে। তারা বামপন্থী, তাদের নেওয়া হবে বাম দিকে। কুরতুবী প্রতিটি ব্যাখ্যার উল্টো রূপ দেন, শেষ করেন ৫৬:৪১ দিয়ে। সা'দী বলেন, তারা এসব পেছনে ছুড়ে ফেলেছে। ঈমান আনেনি, নেক আমল করেনি, আল্লাহর বান্দাদের প্রতি দয়া করেনি। ৯০:১৭ আয়াতের ঠিক উল্টো ছবি। আয়াতটি যাদের বর্ণনা দেয়, শুধু তাদেরই বর্ণনা দেয়। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এটি দেয় না।"
          },
          {
            "en": "Then 90:20: over them is a fire mu'sadah. At-Tabari: closed over them, and the verb is said both ways, awsadtu and asadtu. Ibn Kathir relays Mujahid, that asada al-bab in the dialect of Quraysh means he shut the door, and Qatadah: no light in it, no opening, no way out, ever. Al-Qurtubi lists Abu 'Amr, Hafs, Hamza and Ya'qub, with one transmission from al-Kisa'i, as reading the word with hamza, here and in al-Humazah, and the rest without; al-Baghawi names Abu 'Amr, Hamza and Hafs. Both say these are two dialects.",
            "bn": "তারপর ৯০:২০: তাদের উপর থাকবে মু'সাদাহ আগুন। তাবারী বলেন, তাদের উপর বন্ধ করে দেওয়া। ক্রিয়াটি দুইভাবেই বলা হয়: আওসাদতু আর আ-সাদতু। ইবন কাসীর মুজাহিদের কথা আনেন: কুরাইশের ভাষায় আসাদাল বাব মানে সে দরজা বন্ধ করল। আর কাতাদার কথা: তাতে আলো নেই, কোনো ফাঁক নেই, বের হওয়ার পথ নেই, কখনোই না। কুরতুবী জানান, আবু আমর, হাফস, হামযা ও ইয়াকূব, আর কিসাঈ থেকে একটি বর্ণনাসূত্রে, শব্দটি হামযাসহ পড়া হয়েছে, এখানে এবং সূরা হুমাযাতেও। বাকিরা পড়েছেন হামযা ছাড়া। বাগাভী নাম করেন আবু আমর, হামযা ও হাফসের। দুজনেই বলেন, এ দুটি আরবদের দুই রকম বাকরীতি।"
          }
        ]
      }
    ]
  },
  "90:19": {
    "sections": [
      {
        "h": {
          "en": "Six Words Against Three",
          "bn": "তিন শব্দের পাশে ছয় শব্দ"
        },
        "p": [
          {
            "en": "Wa-lladhina kafaru bi-ayatina hum ashab al-mash'amah: and those who disbelieved in Our signs, they are the companions of the left. The verse has six Arabic words and answers 90:18, which has three: those are the companions of the right. Together the pair closes the surah's account of the steep pass. The article on 90:17 has already set these verses side by side in its last section and gone on to the fire of 90:20. This article does not repeat that survey. It stays with what the commentaries on this verse add.",
            "bn": "ওয়াল্লাযীনা কাফারূ বিআয়াতিনা হুম আসহাবুল মাশআমাহ: আর যারা আমার আয়াত অস্বীকার করেছে, তারাই বাম দিকের দল। আয়াতটিতে আরবি শব্দ ছয়টি। এর জোড়া ৯০:১৮ আয়াতে শব্দ মাত্র তিনটি: তারাই ডান দিকের দল। এই দুই আয়াত দিয়েই সূরাটি দুর্গম গিরিপথের আলোচনা শেষ করে। ৯০:১৭ আয়াতের প্রবন্ধ তার শেষ অংশে আয়াত দুটিকে পাশাপাশি রেখে ৯০:২০ আয়াতের আগুন পর্যন্ত পৌঁছে গেছে। সেই আলোচনা এখানে আর ফিরিয়ে আনা হবে না। এ প্রবন্ধ থাকবে শুধু সেটুকু নিয়ে, যা এই আয়াতের তাফসীরগুলো নতুন করে যোগ করে।"
          },
          {
            "en": "The two sentences are built differently. 90:18 opens with ula'ika, those, a word that points back to someone already described: the one who freed a neck, fed the orphan and the needy, believed, and urged patience and mercy. 90:19 has no such list to point back to. Its subject is a clause, those who disbelieved in Our signs, and a second pronoun, hum, they, stands before the name. The right is reached through a chain of deeds; the left is named by one refusal. The word Our carries on the voice of 90:4, 90:8 and 90:10: We created, did We not make, We showed him.",
            "bn": "দুটি বাক্যের গড়ন আলাদা। ৯০:১৮ শুরু হয় উলাইকা দিয়ে, মানে তারাই। শব্দটি ইশারা করে পেছনে, আগেই যার বর্ণনা এসেছে তার দিকে। সে গলা মুক্ত করেছে, ইয়াতীম ও মিসকীনকে খাইয়েছে, ঈমান এনেছে, ধৈর্য ও দয়ার উপদেশ দিয়েছে। ৯০:১৯ আয়াতে পেছনে ইশারা করার মতো এমন কোনো তালিকা নেই। এর কর্তা একটি বাক্যাংশ: যারা আমার আয়াত অস্বীকার করেছে। তারপর নামের আগে বসেছে আরেকটি সর্বনাম, হুম, তারাই। ডান দিকে পৌঁছানো হয় আমলের এক লম্বা শিকল বেয়ে। বাম দিকের নাম আসে একটিমাত্র অস্বীকার থেকে। আর আমার শব্দটি ধরে রাখে ৯০:৪, ৯০:৮ ও ৯০:১০ আয়াতের কণ্ঠস্বর: আমি সৃষ্টি করেছি, আমি কি দিইনি, আমি তাকে দেখিয়েছি।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Signs Were Refused",
          "bn": "কোন আয়াত অস্বীকার করা হলো"
        },
        "p": [
          {
            "en": "What are the ayat, the signs, that these people disbelieved in? The commentators read the word at two different widths. At-Tabari reads it widely. Those who disbelieved in Our signs, he says, are those who disbelieved in Our proofs, Our marks and Our arguments, and he names where these are found: in the scriptures, in the messengers, and in other things besides. On his reading the word covers whatever Allah has set up as evidence, a landmark on the road or an argument, whether it reaches people as a book, as a messenger, or in some other form he leaves unnamed.",
            "bn": "যে আয়াত এরা অস্বীকার করেছে, সেই আয়াত বলতে কী বোঝায়? তাফসীরকারেরা শব্দটিকে দুই মাপে পড়েন। তাবারী পড়েন প্রশস্ত অর্থে। তাঁর ভাষায়, যারা আমার আয়াত অস্বীকার করেছে মানে যারা আমার প্রমাণ, আমার নিশানা আর আমার যুক্তি অস্বীকার করেছে। এগুলো কোথায় পাওয়া যায়, তাও তিনি বলেন: কিতাবে, রাসূলদের মধ্যে, আর এর বাইরের আরও কিছুতে। তাঁর পাঠে শব্দটি ঢেকে নেয় আল্লাহ যা কিছু প্রমাণ হিসেবে দাঁড় করিয়েছেন, পথের নিশানা হোক বা যুক্তি। তা মানুষের কাছে আসতে পারে কিতাব হয়ে, রাসূল হয়ে, কিংবা এমন কোনো রূপে যার নাম তিনি আলাদা করে বলেননি।"
          },
          {
            "en": "Al-Qurtubi and al-Muyassar read the same word narrowly. Al-Qurtubi opens his note on the verse with a short gloss: they disbelieved in the Qur'an. Al-Muyassar begins the same way, those who disbelieved in the Qur'an, and then says where they are taken. On this reading the ayat are the verses of the Book in which this very sentence stands, and the people meant are those to whom the Qur'an was recited and who rejected it. The verse then speaks about the response to the message that was reaching its hearers at that moment.",
            "bn": "কুরতুবী আর মুয়াসসার একই শব্দকে পড়েন সংকীর্ণ অর্থে। আয়াতটির আলোচনা কুরতুবী শুরু করেন ছোট্ট এক ব্যাখ্যা দিয়ে: তারা কুরআন অস্বীকার করেছে। মুয়াসসারও শুরু করে একইভাবে, যারা কুরআন অস্বীকার করেছে। তারপর বলে, তাদের কোথায় নিয়ে যাওয়া হবে। এই পাঠে আয়াত মানে সেই কিতাবের আয়াত, যার ভেতরে এ বাক্যটি নিজেই আছে। আর এখানে উদ্দেশ্য তারা, যাদের সামনে কুরআন তিলাওয়াত করা হয়েছিল আর তারা তা প্রত্যাখ্যান করেছিল। আয়াতটি তখন কথা বলে সেই বার্তার জবাব নিয়ে, যা ঠিক তখন শ্রোতাদের কাছে পৌঁছাচ্ছিল।"
          },
          {
            "en": "The two readings are not set against each other in the texts fetched for this verse. At-Tabari does not argue that the word must be wide, and neither al-Qurtubi nor al-Muyassar argues that it must be narrow. This article keeps both and chooses neither. As-Sa'di, for his part, does not define the signs at all. He describes the act: they cast these matters behind their backs. What those matters were, the deeds and the faith of 90:17, has already been set out in the article on that verse.",
            "bn": "এই আয়াতের জন্য সংগ্রহ করা লেখাগুলোতে দুই পাঠকে মুখোমুখি দাঁড় করানো হয়নি। শব্দটি প্রশস্ত হতেই হবে, তাবারী এমন যুক্তি দেন না। সংকীর্ণ হতেই হবে, এমন যুক্তি কুরতুবী বা মুয়াসসারও দেন না। এ প্রবন্ধ দুটোই রাখে, কোনোটিকে বেছে নেয় না। সা'দী আবার আয়াতের সংজ্ঞাই দেন না। তিনি বর্ণনা করেন কাজটা: তারা এসব বিষয় পিঠের পেছনে ছুড়ে ফেলেছে। এসব বিষয় বলতে কী, অর্থাৎ ৯০:১৭ আয়াতের ঈমান আর আমল, তা সেই আয়াতের প্রবন্ধে আগেই বলা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Left, Four Ways",
          "bn": "বাম দিক, চার ব্যাখ্যায়"
        },
        "p": [
          {
            "en": "Why are they called ashab al-mash'amah? Al-Qurtubi gives four explanations, each under a name, and the article on 90:17 gave only their right-hand mirror. Here they are in their own terms. The first is from Muhammad ibn Ka'b: they take their books in their left hands. The name, on this view, comes from the hand that receives the record of deeds. The Qur'an pictures that hand in 69:25, where the one given his book in his left hand cries out that he wishes he had never been given it.",
            "bn": "তাদের আসহাবুল মাশআমাহ বলা হয় কেন? কুরতুবী চারটি ব্যাখ্যা দেন, প্রতিটির সঙ্গে একজনের নাম। ৯০:১৭ আয়াতের প্রবন্ধে এসেছিল শুধু এগুলোর ডান দিকের রূপ। এখানে বাম দিকের রূপ, তাদের নিজেদের ভাষায়। প্রথমটি মুহাম্মাদ ইবন কা'বের: তারা নিজেদের আমলনামা নেয় বাম হাতে। এ মতে নামটি এসেছে সেই হাত থেকে, যে হাতে আমলের খাতা ধরা হয়। ৬৯:২৫ আয়াতে কুরআন সেই হাতের ছবি আঁকে। যাকে তার আমলনামা বাম হাতে দেওয়া হবে, সে আক্ষেপ করে বলবে, হায়, আমাকে যদি আমার আমলনামা দেওয়াই না হতো।"
          },
          {
            "en": "The second is from Yahya ibn Sallam: because they are masha'im 'ala anfusihim, ill-omened upon themselves. His word masha'im is built from the same letters as mash'amah, so this explanation reads the name through ill omen rather than through a hand or a side. And the ill omen he describes falls on their own selves. On his wording, the harm of what they chose lands on the ones who chose it. Of the four, this is the only explanation that reads the name as a description of the people themselves.",
            "bn": "দ্বিতীয়টি ইয়াহইয়া ইবন সাল্লামের: কারণ তারা মাশাইমু আলা আনফুসিহিম, নিজেদের জন্যই অশুভ। তাঁর শব্দ মাশাইম গড়া হয়েছে মাশআমাহ শব্দের অক্ষরগুলো দিয়েই। তাই এ ব্যাখ্যা নামটিকে পড়ে অশুভের অর্থে, হাত বা পাশের অর্থে নয়। আর যে অশুভের কথা তিনি বলেন, তা পড়ে তাদের নিজেদের উপরেই। তাঁর কথায়, নিজেরা যা বেছে নিয়েছে, তার ক্ষতি এসে পড়ে বেছে নেওয়া মানুষগুলোর উপরই। চারটি ব্যাখ্যার মধ্যে কেবল এটিই নামটিকে পড়ে মানুষগুলোর নিজেদের বর্ণনা হিসেবে।"
          },
          {
            "en": "The third is from Ibn Zayd: because they were taken from the left side of Adam (AS). The fourth is from Maymun: because their station is on the left. Al-Qurtubi relays each in a single line, with no chain and no further detail, and he does not rank them or reject any of them. The article adds nothing to the third explanation beyond the words he gives, since the commentary for this verse carries nothing more. The four stand as he left them: a hand, an omen, an origin and a place.",
            "bn": "তৃতীয়টি ইবন যায়দের: কারণ তাদের নেওয়া হয়েছিল আদম (আঃ)-এর বাম পাশ থেকে। চতুর্থটি মাইমূনের: কারণ তাদের অবস্থান বাম দিকে। কুরতুবী প্রতিটি কথা আনেন এক লাইনে, কোনো সনদ বা বাড়তি বিবরণ ছাড়া। তিনি এগুলোর মধ্যে কোনো ক্রম ঠিক করেন না, কোনোটিকে বাতিলও করেন না। তৃতীয় ব্যাখ্যার বেলায় তাঁর দেওয়া কথার বাইরে এ প্রবন্ধ কিছু যোগ করে না, কারণ এ আয়াতের জন্য সংগ্রহ করা লেখায় এর বেশি কিছু নেই। চারটি ব্যাখ্যা থাকে যেমন তিনি রেখে গেছেন: একটি হাত, একটি অশুভ, একটি উৎস আর একটি অবস্থান।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Four Converge",
          "bn": "চার ব্যাখ্যা যেখানে মেলে"
        },
        "p": [
          {
            "en": "After the four, al-Qurtubi speaks in his own voice, with qultu, I say. What gathers these sayings, he writes, is to say that the companions of the maymanah are the people of Paradise and the companions of the mash'amah are the people of the Fire. He supports it from Surah al-Waqi'ah: the companions of the right among thornless lote trees, in 56:27 and 56:28, and the companions of the left in scorching wind and scalding water, in 56:41 and 56:42, and, he adds, whatever is like these.",
            "bn": "চারটি ব্যাখ্যার পর কুরতুবী কথা বলেন নিজের ভাষায়, কুলতু, অর্থাৎ আমি বলি, এই শব্দ দিয়ে। তিনি লেখেন, এসব কথাকে একসঙ্গে বাঁধে এই কথা: আসহাবুল মাইমানাহ জান্নাতবাসী, আর আসহাবুল মাশআমাহ জাহান্নামবাসী। এর সমর্থনে তিনি আনেন সূরা ওয়াকিআ। ৫৬:২৭ ও ৫৬:২৮ আয়াতে ডান দিকের দল কাঁটাহীন বরই গাছের মাঝে। ৫৬:৪১ ও ৫৬:৪২ আয়াতে বাম দিকের দল উত্তপ্ত হাওয়া আর ফুটন্ত পানির মধ্যে। সঙ্গে যোগ করেন, এবং এ ধরনের আরও যা আছে।"
          },
          {
            "en": "Notice what his proof assumes. The verses he cites use other words, al-yamin and ash-shimal, not maymanah and mash'amah. His joining therefore treats the two pairs as names for the same two companies. Surah al-Waqi'ah itself uses both pairs: maymanah and mash'amah at 56:8 and 56:9, yamin and shimal at 56:27 and 56:41. The article on 56:41 left the link between those names open, because the notes it drew on did not make it. On the present verse the commentators do make it, as the next section shows.",
            "bn": "তাঁর দলিলটি একটা কথা ধরে নেয়, সেটা খেয়াল করুন। যে আয়াতগুলো তিনি আনেন, সেখানে শব্দ আলাদা: আল-ইয়ামীন আর আশ-শিমাল, মাইমানাহ আর মাশআমাহ নয়। তাই তাঁর এক করার পদ্ধতি দুই জোড়া শব্দকে একই দুই দলের নাম হিসেবে ধরে। সূরা ওয়াকিআ নিজেও দুই জোড়াই ব্যবহার করে। ৫৬:৮ ও ৫৬:৯ আয়াতে মাইমানাহ ও মাশআমাহ, আর ৫৬:২৭ ও ৫৬:৪১ আয়াতে ইয়ামীন ও শিমাল। ৫৬:৪১ আয়াতের প্রবন্ধ এই দুই নামের সম্পর্ক খোলা রেখেছিল, কারণ সেখানকার উৎসগুলো তা বলেনি। বর্তমান আয়াতে তাফসীরকারেরা সম্পর্কটা টানেন, পরের অংশে তা দেখা যাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Side, Two Names",
          "bn": "এক দিক, দুই নাম"
        },
        "p": [
          {
            "en": "Ibn Kathir explains the name with the other word in a single clause: that is, ashab ash-shimal, the companions of the left. The English abridgment of his commentary heads the passage the companions of the left hand and their recompense, and runs this verse straight into the next. At-Tabari does the same at greater length. They are the companions of the shimal on the Day of Resurrection, he says, those who are taken toward the left. For both, the mash'amah of this verse means the shimal, the left.",
            "bn": "ইবন কাসীর নামটির ব্যাখ্যা দেন অন্য শব্দটি দিয়ে, এক বাক্যাংশে: অর্থাৎ আসহাবুশ শিমাল, বাম দিকের দল। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এ অংশের শিরোনাম দেয় বাম হাতের দল ও তাদের প্রতিদান, আর এ আয়াতকে সরাসরি পরের আয়াতের সঙ্গে জুড়ে দেয়। তাবারীও একই কাজ করেন, একটু বিস্তারে। তিনি বলেন, তারা কিয়ামতের দিন শিমালের দল, যাদের নিয়ে যাওয়া হবে বাম দিকে। দুজনের কাছেই এ আয়াতের মাশআমাহ মানে শিমাল, বাম দিক।"
          },
          {
            "en": "At-Tabari then adds that he has already explained the meaning of mash'amah, and why the left is called by that name, in an earlier place, so that he need not repeat it here. That earlier passage is not in the text fetched for this verse. This article therefore does not supply his explanation, since anything said in his name about it would be a guess. What the fetched line does give is enough for the point: he reads the word through the side of the left, and he places the scene on the Day of Resurrection.",
            "bn": "তাবারী এরপর জানান, মাশআমাহ শব্দের অর্থ কী, আর বাম দিককে কেন এই নামে ডাকা হয়, তা তিনি আগেই এক জায়গায় ব্যাখ্যা করেছেন। তাই এখানে আর ফিরিয়ে বলার দরকার নেই। সেই আগের আলোচনা এ আয়াতের জন্য সংগ্রহ করা লেখায় নেই। তাই এ প্রবন্ধ তাঁর সেই ব্যাখ্যা নিজে থেকে বসিয়ে দেয় না। তাঁর নামে সে বিষয়ে কিছু বললে তা হতো অনুমান। সংগৃহীত লাইনটি যা দেয়, তা এই কথার জন্য যথেষ্ট: শব্দটিকে তিনি পড়েন বাম দিকের অর্থে, আর দৃশ্যটিকে রাখেন কিয়ামতের দিনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Led Away to the Left",
          "bn": "বাম দিকে নিয়ে যাওয়া"
        },
        "p": [
          {
            "en": "At-Tabari and al-Muyassar both describe the left as a movement. At-Tabari speaks of those who are taken toward the left on the Day of Resurrection. Al-Muyassar finishes the road: they are those who are taken, on the Day of Resurrection, toward the left, to the Fire. In these two readings the left is neither a hand nor an omen but a direction of travel, and the direction has an end. The name of the company is the name of the way it is led.",
            "bn": "তাবারী আর মুয়াসসার দুজনেই বাম দিককে দেখান এক চলাচল হিসেবে। তাবারী বলেন তাদের কথা, যাদের কিয়ামতের দিন নিয়ে যাওয়া হবে বাম দিকে। মুয়াসসার পথটা শেষ পর্যন্ত টেনে নেয়: তারা সেই লোক, কিয়ামতের দিন যাদের নিয়ে যাওয়া হবে বাম দিকে, জাহান্নামের দিকে। এই দুই পাঠে বাম দিক কোনো হাত নয়, কোনো অশুভও নয়। এ এক চলার দিক, আর সেই দিকের একটা শেষ আছে। দলের নাম আসলে সেই পথের নাম, যে পথে তাদের নিয়ে যাওয়া হয়।"
          },
          {
            "en": "The surah has spoken of roads before. In 90:10 Allah says, We showed him the two ways, and in 90:11, he has not attempted the steep pass; those verses have their own articles to come. Read together, the surah sets two journeys side by side. One is offered in this life and can be declined. The other is the way a person is led on that Day. The sentence then completes itself in 90:20: over them is a fire closed in. The article on 90:17 has treated that word.",
            "bn": "এ সূরা আগেও পথের কথা বলেছে। ৯০:১০ আয়াতে আল্লাহ বলেন, আমি তাকে দুটি পথ দেখিয়েছি। ৯০:১১ আয়াতে বলেন, সে দুর্গম গিরিপথে ঢোকেনি। ওই আয়াতগুলোর আলোচনা আসবে তাদের নিজেদের প্রবন্ধে। একসঙ্গে পড়লে সূরাটি দুটি যাত্রা পাশাপাশি রাখে। একটির ডাক আসে এই জীবনে, আর তা ফিরিয়ে দেওয়া যায়। অন্যটি সেই পথ, যে পথে মানুষকে সেদিন নিয়ে যাওয়া হবে। তারপর ৯০:২০ আয়াতে বাক্যটি পূর্ণ হয়: তাদের উপর থাকবে অবরুদ্ধ আগুন। সে শব্দের আলোচনা ৯০:১৭ আয়াতের প্রবন্ধে এসে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Commentaries Leave Out",
          "bn": "যা উৎসে মেলে না"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it. The narrations Ibn Kathir brings in this passage belong to the verses before it, on freeing a slave, on giving to kin and on mercy, not to this verse. No occasion of revelation is given for the verse in these sources. Al-Baghawi's note repeats the verse and adds nothing. Ma'arif al-Qur'an closes its commentary on the surah after 90:17 and does not discuss this verse.",
            "bn": "এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি। এ অংশে ইবন কাসীর যেসব বর্ণনা আনেন, তা আগের আয়াতগুলোর, এ আয়াতের নয়: দাস মুক্ত করা, আত্মীয়কে দান করা আর দয়া নিয়ে। এসব উৎসে আয়াতটির কোনো শানে নুযূলও নেই। বাগাভীর আলোচনায় শুধু আয়াতটি উদ্ধৃত, এর বেশি কিছু নেই। মাআরিফুল কুরআন সূরাটির তাফসীর শেষ করে ৯০:১৭ আয়াতের পরেই, এ আয়াত নিয়ে কিছু বলে না।"
          },
          {
            "en": "That leaves the verse's own contribution narrow and exact. It names a company, gives the one thing that put them there, and gives their side a name. The commentators disagree about how wide the signs are and about why the left is called mash'amah, and al-Qurtubi and al-Muyassar name the end of this company plainly as the Fire, as 90:20 does in the Qur'an's own words. Everything beyond that, the description of the Fire, the fate of particular people and the reasons behind each refusal, the verse does not say, and this article does not supply.",
            "bn": "তাহলে আয়াতটির নিজের অবদান সংকীর্ণ, কিন্তু নিখুঁত। এটি একটি দলের নাম বলে, কোন একটি জিনিস তাদের সেখানে পৌঁছে দিয়েছে তা বলে, আর তাদের দিকটার নাম দেয়। আয়াত কতটা প্রশস্ত অর্থে, আর বাম দিককে কেন মাশআমাহ বলা হয়, এ নিয়ে তাফসীরকারদের মত আলাদা। তবে কুরতুবী আর মুয়াসসার এ দলের শেষ ঠিকানা স্পষ্ট করে বলেন: জাহান্নাম। ৯০:২০ আয়াতও কুরআনের নিজের ভাষায় একই কথা বলে। এর বাইরের সব কথা, যেমন আগুনের বিবরণ, নির্দিষ্ট মানুষের পরিণতি, কিংবা প্রতিটি অস্বীকারের পেছনের কারণ, আয়াতটি বলে না। এ প্রবন্ধও তা নিজে থেকে যোগ করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Description, Not a Sorting",
          "bn": "বর্ণনা, বাছাইয়ের অধিকার নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes a company in the Hereafter and the refusal that marks it. It names no person, tribe or community, and it licenses nothing against any living person or community. Who belongs to which company is known to Allah and settled on the Day the verse describes; the sorting is not handed to any reader. To use the verse as a label for a neighbour turns it upside down, since the surah around it asks its reader to make the climb himself.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি আখিরাতের একটি দলের বর্ণনা দেয়, আর সেই অস্বীকারের কথা বলে যা তাদের চিহ্ন। এটি কোনো মানুষ, গোত্র বা সম্প্রদায়ের নাম নেয় না। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতিও দেয় না। কে কোন দলে, তা আল্লাহ জানেন, আর তার মীমাংসা হবে সেই দিনে, যার বর্ণনা আয়াতটি দেয়। এই বাছাইয়ের ভার কোনো পাঠকের হাতে দেওয়া হয়নি। প্রতিবেশীর গায়ে লেবেল লাগাতে আয়াতটি ব্যবহার করা মানে একে উল্টে দেওয়া। কারণ আশপাশের পুরো সূরা পাঠককে বলছে, গিরিপথে নিজে উঠুন।"
          },
          {
            "en": "The surah opens with an oath in 90:1 and soon shows a man who thinks no one has power over him and no one has seen him, in 90:5 and 90:7. It ends with two companies. Read slowly, 90:19 is less a picture of others than a question about the signs that have reached me. On the wider reading they are proofs, marks and arguments in scriptures and messengers; on the narrower, the Qur'an itself. On either reading, the verse I am reading now is one of those signs.",
            "bn": "সূরাটি শুরু হয় ৯০:১ আয়াতের এক শপথ দিয়ে। এরপর ৯০:৫ ও ৯০:৭ আয়াতে দেখা যায় এমন এক মানুষকে, যে ভাবে তার উপর কারও ক্ষমতা নেই, আর কেউ তাকে দেখেনি। শেষ হয় দুই দলের কথা দিয়ে। ধীরে পড়লে ৯০:১৯ অন্যদের ছবি যতটা, তার চেয়ে বেশি এক প্রশ্ন: যে আয়াতগুলো আমার কাছে পৌঁছেছে, সেগুলোর কী হলো? প্রশস্ত পাঠে তা কিতাব ও রাসূলদের মাধ্যমে আসা প্রমাণ, নিশানা আর যুক্তি। সংকীর্ণ পাঠে তা কুরআন নিজেই। যে পাঠই ধরি, এই মুহূর্তে যে আয়াত আমি পড়ছি, সেটিও ওই আয়াতগুলোরই একটি।"
          }
        ]
      }
    ]
  }
});
