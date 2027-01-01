/**
 * Tadabbur long-form articles — surah 62.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "62:1": {
    "sections": [
      {
        "h": {
          "en": "A Verb Still Running",
          "bn": "যে ক্রিয়া এখনো চলছে"
        },
        "p": [
          {
            "en": "Surat al-Jumu'a opens on a verb: yusabbihu lillahi ma fi as-samawati wa ma fi al-ard, exalting Allah is whatever is in the heavens and whatever is on the earth. Ma'arif al-Qur'an places the verse in a family. Surahs that begin with sabbaha or yusabbihu, it says, are called the Musabbihat, and in all of them it is established that everything in the heavens and the earth proclaims the purity of Allah. What deserves attention here is its form.",
            "bn": "সূরা জুমুআ শুরু হয় একটি ক্রিয়া দিয়ে: ইউসাব্বিহু লিল্লাহি মা ফিস-সামাওয়াতি ওয়া মা ফিল-আরদ, আসমানে যা কিছু আছে আর যমীনে যা কিছু আছে, সবই আল্লাহর মহিমা ঘোষণা করছে। মাআরিফুল কুরআন আয়াতটিকে একটি পরিবারের ভেতরে রাখে। যেসব সূরা সাব্বাহা বা ইউসাব্বিহু দিয়ে শুরু, সেগুলোকে বলা হয় মুসাব্বিহাত। এর প্রতিটিতেই প্রতিষ্ঠিত কথা হলো, আসমান ও যমীনের সবকিছু আল্লাহর পবিত্রতা ঘোষণা করে। এখানে নজর দেওয়ার মতো জিনিস হলো এর গড়ন।"
          },
          {
            "en": "Ma'arif observes that most of the Musabbihat open with the past tense, sabbaha, and that only al-Jumu'a and at-Taghabun use the present form yusabbihu; 64:1 indeed begins with the same clause as this verse. It explains the difference by what each tense carries. The past connotes certitude, which is why it is used most often. The present connotes continuity, and it is employed in these two places for that purpose. On this reading the glorification is not reported as something completed. It is going on while the verse is being recited.",
            "bn": "মাআরিফুল কুরআন লক্ষ করে, মুসাব্বিহাতের বেশির ভাগ শুরু হয়েছে অতীত কালের সাব্বাহা দিয়ে। বর্তমান কালের ইউসাব্বিহু আছে শুধু দুই জায়গায়: সূরা জুমুআ আর সূরা তাগাবুন। ৬৪:১ আয়াত সত্যিই এই আয়াতের একই বাক্যাংশ দিয়ে শুরু। পার্থক্যের ব্যাখ্যা মাআরিফ দেয় দুই কালের অর্থ দিয়ে। অতীত কাল নিশ্চয়তা বোঝায়, তাই সেটাই বেশি এসেছে। বর্তমান কাল বোঝায় ধারাবাহিকতা, আর সেই উদ্দেশ্যেই এই দুই জায়গায় তার ব্যবহার। এভাবে পড়লে তাসবীহের খবরটা শেষ হয়ে যাওয়া কোনো ঘটনার খবর নয়। আয়াতটি যখন তিলাওয়াত হচ্ছে, তখনো তা চলছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Everything, Speaking or Silent",
          "bn": "সবাক হোক বা নির্বাক"
        },
        "p": [
          {
            "en": "At-Tabari reads the subject as widely as it will go. Every thing in the seven heavens, he says, and every thing in the earths, al-aradin in the plural, of His creation, glorifies Allah and magnifies Him, taw'an wa karhan, willingly and unwillingly. In his gloss, then, the glorification of creation is not confined to those who offer it gladly; it reaches the unwilling as well.",
            "bn": "তাবারী কর্তাটিকে যতদূর সম্ভব প্রশস্ত করে পড়েন। তাঁর ভাষায়, সাতটি আসমানের প্রতিটি জিনিস এবং যমীনসমূহের প্রতিটি জিনিস, আল-আরাদীন শব্দটি এখানে বহুবচনে, তাঁর সৃষ্টির সবকিছু আল্লাহর তাসবীহ করে এবং তাঁর মহত্ত্ব ঘোষণা করে, তাওআন ওয়া কারহান: স্বেচ্ছায় ও অনিচ্ছায়। তাবারীর ব্যাখ্যায় তাই সৃষ্টির তাসবীহ শুধু খুশিমনে যারা করে তাদের মধ্যে সীমিত নয়। অনিচ্ছুকরাও এর আওতায় পড়ে।"
          },
          {
            "en": "Ibn Kathir makes the breadth explicit in another way. Whatever is in the heavens and the earth means, in his words, all created things, natiqiha wa jamidiha, those that speak and those that are inert. He supports it with 17:44: wa in min shay'in illa yusabbihu bi-hamdih, there is not a thing but glorifies His praise. The verse's small word ma, whatever, therefore carries a great deal. On Ibn Kathir's reading it takes in the stone as surely as the speaker, and the opening of al-Jumu'a stands on the same ground as that verse in al-Isra'.",
            "bn": "ইবন কাসীর এই প্রশস্ততা স্পষ্ট করেন অন্যভাবে। তাঁর কথায়, আসমান ও যমীনে যা কিছু আছে মানে সমস্ত সৃষ্টি, নাতিকুহা ওয়া জামিদুহা: যারা কথা বলে তারাও, যারা জড় তারাও। প্রমাণ হিসেবে তিনি আনেন ১৭:৪৪ আয়াত: ওয়া ইন মিন শাইয়িন ইল্লা ইউসাব্বিহু বিহামদিহ, এমন কিছু নেই যা তাঁর প্রশংসাসহ তাসবীহ করে না। আয়াতের ছোট্ট শব্দ মা, অর্থাৎ যা কিছু, তাই অনেক ভার বহন করে। ইবন কাসীরের পাঠে এর ভেতরে কথা-বলা মানুষ যেমন আছে, তেমনি নিশ্চিতভাবে আছে পাথরও। জুমুআর সূচনা আর সূরা ইসরার ওই আয়াত একই ভিত্তির উপর দাঁড়িয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Real Praise or Mute Testimony",
          "bn": "সত্যিকারের তাসবীহ, না নীরব সাক্ষ্য"
        },
        "p": [
          {
            "en": "How does a stone glorify? Ma'arif al-Qur'an takes the question head on. It grants first that a symbolic understanding is easy to accept. Anyone can see that every particle Allah created bears testimony to the wisdom and power of the Wise Creator in its circumstantial language, and on that view this testimony is its tasbih. A thing need not speak for its existence and its order to point beyond itself to its Maker, and on this view that pointing is counted as its praise.",
            "bn": "পাথর কীভাবে তাসবীহ করে? মাআরিফুল কুরআন প্রশ্নটার মুখোমুখি হয় সরাসরি। প্রথমে মেনে নেয়, রূপক অর্থে বোঝাটা সহজ। যে কেউ বুঝতে পারে, আল্লাহর সৃষ্টি প্রতিটি কণা তার অবস্থার ভাষায় মহাজ্ঞানী স্রষ্টার প্রজ্ঞা ও ক্ষমতার সাক্ষ্য দেয়। এই মতে সেই সাক্ষ্যই তার তাসবীহ। কোনো জিনিসকে কথা বলতে হয় না। তার অস্তিত্ব আর তার শৃঙ্খলাই নিজেকে ছাড়িয়ে ইশারা করে তার স্রষ্টার দিকে। এ দৃষ্টিতে সেই ইশারাটাই তার প্রশংসা বলে গণ্য।"
          },
          {
            "en": "Ma'arif then states its own position: everything proclaims tasbih in its real sense, in its own way. Allah, it says, has given some sort of sense and perception to every particle of the universe, even to stones and trees, according to their capacity. Since the first demand on any perception is to recognise its Maker and glorify Him, it is not far-fetched that everything really declares His purity in its own language, though human ears cannot hear it. It closes on 17:44 again: wa lakin la tafqahuna tasbihahum, but you do not understand their glorifying.",
            "bn": "এরপর মাআরিফ নিজের অবস্থান জানায়: প্রতিটি জিনিস তাসবীহ করে প্রকৃত অর্থেই, নিজের নিজের ধরনে। তার কথা, আল্লাহ এই বিশ্বের প্রতিটি কণাকে তার সামর্থ্য অনুযায়ী কিছু না কিছু অনুভূতি ও বোধ দিয়েছেন, পাথর আর গাছকেও। যেকোনো বোধের প্রথম দাবি হলো নিজের স্রষ্টাকে চেনা আর তাঁর মহিমা ঘোষণা করা। কাজেই প্রতিটি জিনিস নিজের ভাষায় সত্যিই তাঁর পবিত্রতা ঘোষণা করছে, এ কথা অসম্ভব কিছু নয়, যদিও মানুষের কান তা শোনে না। শেষে মাআরিফ আবার ১৭:৪৪ আয়াত টানে: ওয়া লাকিল লা তাফকাহূনা তাসবীহাহুম, কিন্তু তোমরা তাদের তাসবীহ বোঝো না।"
          },
          {
            "en": "Two other commentaries widen what the verb itself covers. Al-Muyassar renders yusabbihu as yunazzihu: everything in the heavens and the earth declares Allah above whatever does not befit Him. As-Sa'di gathers four verbs into his gloss. Everything in the heavens and the earth yusabbihu, glorifies Him; yanqadu li-amrihi, yields to His command; yata'allahuhu, holds Him as its god; and ya'buduhu, worships Him. In as-Sa'di's account, then, tasbih reaches beyond a word on the tongue to submission and worship, and on his reading the verse describes all creation in obedience to its Lord.",
            "bn": "আরও দুটি তাফসীর ক্রিয়াটির পরিধি বাড়িয়ে দেয়। মুয়াসসার ইউসাব্বিহু-র অর্থ করে ইউনায্যিহু: আসমান ও যমীনের সবকিছু আল্লাহকে এমন সবকিছু থেকে মুক্ত ঘোষণা করে যা তাঁর শানে মানায় না। সা'দী তাঁর ব্যাখ্যায় চারটি ক্রিয়া একসঙ্গে আনেন। আসমান ও যমীনের সবকিছু তাঁর তাসবীহ করে, তাঁর হুকুমের কাছে নত হয়, তাঁকেই ইলাহ বলে মানে, আর তাঁর ইবাদত করে। সা'দীর বর্ণনায় তাসবীহ তাই মুখের একটা শব্দে আটকে থাকে না। তা গিয়ে পৌঁছায় আনুগত্য আর ইবাদতে। তাঁর পাঠে আয়াতটি দেখায় গোটা সৃষ্টিকে, যা তার রবের আনুগত্যে লেগে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Malik Over Both Worlds",
          "bn": "দুই জগতের অধিপতি"
        },
        "p": [
          {
            "en": "Then come four names, and the first is al-Malik. At-Tabari glosses it as He to whom belong the dominion of this world and the next and the authority over both, whose command is carried out in the heavens and the earth and all they contain. Ibn Kathir says He is the owner of the heavens and the earth, who disposes of them by His rule. Al-Muyassar adds a note of exclusiveness: He alone is the owner of everything, disposing of it with no one to contest Him.",
            "bn": "এরপর আসে চারটি নাম, প্রথমটি আল-মালিক। তাবারীর ব্যাখ্যায় তিনি সেই সত্তা, দুনিয়া ও আখিরাতের রাজত্ব আর দুইয়ের উপর কর্তৃত্ব যাঁর, আসমান-যমীন আর তার ভেতরের সবকিছুতে যাঁর হুকুম কার্যকর। ইবন কাসীর বলেন, তিনি আসমান ও যমীনের মালিক, নিজের বিধান অনুযায়ী দুটিকে পরিচালনা করেন। মুয়াসসার এতে যোগ করে একক হওয়ার সুর: সবকিছুর মালিক তিনি একাই, সবকিছু তিনিই পরিচালনা করেন, তাঁর সঙ্গে বিরোধ করার কেউ নেই।"
          },
          {
            "en": "As-Sa'di ties the name to the opening verb with a because. Everything in the heavens and the earth glorifies Allah, he writes, because He is perfect in kingship, the one who holds dominion over the upper world and the lower, so that all of it is His possession and under His management. In this reading the first name is not an ornament attached to the end of the verse. It gives the reason for what the verse began with: creation glorifies its King because it belongs to Him.",
            "bn": "সা'দী নামটিকে শুরুর ক্রিয়ার সঙ্গে জুড়ে দেন একটি 'কারণ' দিয়ে। তিনি লেখেন, আসমান ও যমীনের সবকিছু আল্লাহর তাসবীহ করে, কারণ রাজত্বে তিনি পরিপূর্ণ। ঊর্ধ্বজগৎ ও নিম্নজগৎ দুটোরই রাজত্ব তাঁর। ফলে সবকিছুই তাঁর মালিকানাধীন, সবকিছুই তাঁর পরিচালনার অধীনে। এই পাঠে প্রথম নামটি আয়াতের শেষে জুড়ে দেওয়া অলংকার নয়। আয়াত যা দিয়ে শুরু হয়েছিল, নামটি তারই কারণ জানায়: সৃষ্টি তার মালিকের তাসবীহ করে, কেননা সে তাঁরই।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Quddus, the Verb Named",
          "bn": "আল-কুদ্দূস: ক্রিয়াটির নাম"
        },
        "p": [
          {
            "en": "The second name is al-Quddus. Ibn Kathir explains it as al-munazzah 'an an-naqa'is, declared free of deficiencies, al-mawsuf bi-sifat al-kamal, described by the attributes of perfection. At-Tabari's gloss faces outward, towards what people say: al-Quddus is at-tahir, the pure, clear of everything the polytheists attach to Him and describe Him with that is not among His blessed attributes. As-Sa'di calls Him al-mu'azzam, the magnified, al-munazzah 'an kulli afatin wa naqs, free of every blemish and every deficiency.",
            "bn": "দ্বিতীয় নাম আল-কুদ্দূস। ইবন কাসীর এর ব্যাখ্যা দেন আল-মুনায্যাহু আনিন-নাকাইস, সব ত্রুটি থেকে মুক্ত, আল-মাওসূফু বিসিফাতিল কামাল, পূর্ণতার গুণে গুণান্বিত। তাবারীর ব্যাখ্যার মুখ বাইরের দিকে, মানুষ যা বলে সেদিকে। তাঁর মতে আল-কুদ্দূস মানে আত-তাহির, পবিত্র। মুশরিকরা তাঁর সঙ্গে যা জুড়ে দেয়, তাঁর বরকতময় গুণের মধ্যে নেই এমন যা দিয়ে তাঁকে বর্ণনা করে, সে সবকিছু থেকে তিনি পবিত্র। সা'দী তাঁকে বলেন আল-মুআযযাম, মহিমান্বিত, আল-মুনায্যাহু আন কুল্লি আফাতিন ওয়া নাকস, সব দোষ আর সব ঘাটতি থেকে মুক্ত।"
          },
          {
            "en": "Set those glosses beside al-Muyassar's and a pattern appears in the commentators' own wording. Al-Muyassar explains the opening verb as yunazzihu, declaring Allah free of what does not befit Him, and explains al-Quddus as al-munazzah 'an kulli naqs, declared free of every deficiency. Ibn Kathir and as-Sa'di use the same word, munazzah, for al-Quddus. In their phrasing the name and the verb meet on one root, n-z-h. The verse reports what all creation is doing, and al-Quddus names Him of whom it is true.",
            "bn": "এই ব্যাখ্যাগুলোকে মুয়াসসারের পাশে রাখলে তাফসীরকারদের নিজেদের শব্দেই একটা মিল চোখে পড়ে। মুয়াসসার শুরুর ক্রিয়াটির অর্থ করে ইউনায্যিহু, অর্থাৎ যা তাঁর শানে মানায় না তা থেকে আল্লাহকে মুক্ত ঘোষণা করা। আর আল-কুদ্দূসের অর্থ করে আল-মুনায্যাহু আন কুল্লি নাকস, সব ঘাটতি থেকে মুক্ত। ইবন কাসীর ও সা'দীও আল-কুদ্দূসের জন্য একই শব্দ মুনায্যাহ ব্যবহার করেন। তাঁদের ভাষায় নাম আর ক্রিয়া মিলেছে একই ধাতুতে, ন-য-হ। আয়াত জানায় গোটা সৃষ্টি কী করছে, আর আল-কুদ্দূস নামটি বলে দেয় কার বেলায় সেই কথা সত্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Might and Wisdom, Glossed",
          "bn": "পরাক্রম ও প্রজ্ঞার ব্যাখ্যা"
        },
        "p": [
          {
            "en": "On al-'Aziz the commentators take different angles. At-Tabari: ash-shadid fi intiqamihi min a'da'ih, severe in His retribution upon His enemies. Al-Muyassar: alladhi la yughalab, He who is never overcome. As-Sa'di: al-qahir lil-ashya'i kulliha, who has mastery over all things. Ibn Kathir offers no fresh gloss here and says only that its explanation has already been given repeatedly. The readings do not contradict each other, but they stress different things: retribution, invincibility, mastery.",
            "bn": "আল-আযীয প্রসঙ্গে তাফসীরকারেরা ভিন্ন ভিন্ন দিক ধরেন। তাবারী: আশ-শাদীদু ফী ইনতিকামিহি মিন আদাইহ, শত্রুদের থেকে প্রতিশোধ নেওয়ায় কঠোর। মুয়াসসার: আল্লাযী লা ইউগালাব, যাঁকে কখনো পরাস্ত করা যায় না। সা'দী: আল-কাহিরু লিল-আশইয়াই কুল্লিহা, যিনি সবকিছুর উপর প্রবল। ইবন কাসীর এখানে নতুন ব্যাখ্যা দেন না, শুধু বলেন এর ব্যাখ্যা আগে একাধিকবার এসেছে। এসব ব্যাখ্যায় পরস্পরবিরোধ নেই, তবে জোর পড়েছে আলাদা জায়গায়: প্রতিশোধ, অপরাজেয়তা, আধিপত্য।"
          },
          {
            "en": "Al-Hakim draws closer agreement. At-Tabari places the wisdom in His management of His creation and in His directing them according to what He knows best of their welfare. Al-Muyassar puts it in His management and His making, as-Sa'di in His creation and His command. The pair returns two verses later: 62:3 closes on wa huwa al-'azizu al-hakim, after the mention of others of them who have not yet joined them. Ibn Kathir, there, says the pair asserts that He is Almighty and All-Wise in His legislation and in the destiny He appoints.",
            "bn": "আল-হাকীম নিয়ে মতের মিল বেশি। তাবারী প্রজ্ঞার জায়গা দেখান সৃষ্টির পরিচালনায়, আর তাদের কল্যাণ তিনিই ভালো জানেন বলে সেই অনুযায়ী তাদের চালনায়। মুয়াসসারের কাছে তা তাঁর পরিচালনা ও নির্মাণে, সা'দীর কাছে তাঁর সৃষ্টি ও তাঁর আদেশে। দুই আয়াত পরে জোড়াটি আবার ফেরে। ৬২:৩ আয়াত শেষ হয় ওয়া হুওয়াল আযীযুল হাকীম দিয়ে, যারা এখনো তাদের সঙ্গে মিলিত হয়নি, তাদেরই আরও কিছু লোকের কথা বলার পর। সেখানে ইবন কাসীর বলেন, জোড়াটি জানিয়ে দেয় যে তাঁর বিধান আর তাঁর নির্ধারিত তাকদীর, দুটোতেই তিনি মহাপরাক্রমশালী ও মহাপ্রজ্ঞাময়।"
          },
          {
            "en": "Al-Qurtubi says the verse has been discussed before and adds a single point about its recitation. Abu al-'Aliya and Nasr ibn 'Asim, he reports, read all four names in the nominative, al-maliku al-quddusu al-'azizu al-hakimu, meaning huwa al-malik, He is the King. In the received text the names end in -i, the same case as Allah in lillahi, so they run straight on from His name. The reading al-Qurtubi reports turns them into a fresh statement about Him; the received text keeps them fastened to the name being glorified.",
            "bn": "কুরতুবী বলেন, আয়াতটির আলোচনা আগেই হয়েছে। তিনি শুধু এর কিরাআত নিয়ে একটি কথা যোগ করেন। তাঁর বর্ণনায় আবুল আলিয়া ও নাসর ইবন আসিম চারটি নামই পড়েছেন পেশ দিয়ে: আল-মালিকু আল-কুদ্দূসু আল-আযীযু আল-হাকীমু, যার অর্থ হুওয়াল মালিক, তিনিই অধিপতি। প্রচলিত পাঠে নামগুলোর শেষে যের, লিল্লাহি শব্দে আল্লাহ নামটির যে অবস্থা, সেই একই অবস্থা। ফলে নামগুলো সোজা তাঁর নামের সঙ্গেই চলতে থাকে। কুরতুবীর বর্ণিত পাঠে নামগুলো হয়ে যায় তাঁর সম্পর্কে নতুন একটি ঘোষণা। প্রচলিত পাঠে সেগুলো যুক্ত থাকে সেই নামের সঙ্গেই, যাঁর তাসবীহ হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Recited at the Friday Prayer",
          "bn": "জুমার নামাযের তিলাওয়াত"
        },
        "p": [
          {
            "en": "The surah is Madinan. Al-Qurtubi says this is the view of all, fi qawl al-jami', and counts it at eleven verses; Ibn Kathir and al-Baghawi also label it Madinan. Ibn Kathir opens his commentary on it not with a gloss but with a practice. From Ibn Abbas and Abu Hurayrah (RA), he writes, the Messenger of Allah ﷺ used to recite Surat al-Jumu'a and al-Munafiqun in the Friday prayer, and he adds that Muslim narrated it in his Sahih. The hadith attaches to the surah as a whole, and so to its opening verse.",
            "bn": "সূরাটি মাদানী। কুরতুবী বলেন, এ কথা সবার, আর তিনি এর আয়াতসংখ্যা গোনেন ১১টি। ইবন কাসীর ও বাগাভীও একে মাদানী বলেছেন। ইবন কাসীর তাঁর তাফসীর শুরু করেন কোনো শব্দের ব্যাখ্যা দিয়ে নয়, একটি আমল দিয়ে। তিনি লেখেন, ইবন আব্বাস ও আবু হুরায়রা (রাঃ) থেকে বর্ণিত, রাসূলুল্লাহ ﷺ জুমার নামাযে সূরা জুমুআ ও সূরা মুনাফিকূন পড়তেন। সঙ্গে জানান, মুসলিম তাঁর সহীহ গ্রন্থে এটি বর্ণনা করেছেন। হাদীসটি গোটা সূরার সঙ্গে যুক্ত, তাই এর প্রথম আয়াতের সঙ্গেও।"
          },
          {
            "en": "Muslim's wording from Ibn Abbas (RA) reads in full: that the Prophet ﷺ used to recite in the dawn prayer on Friday Alif Lam Mim Tanzil, as-Sajda, and Hal ata 'ala al-insani hinun min ad-dahr, and that the Prophet ﷺ used to recite in the Jumu'a prayer Surat al-Jumu'a and al-Munafiqin (Sahih Muslim 879). Muslim also has it through Abu Hurayrah (RA), who led the Jumu'a in Madina while deputising for Marwan, recited these two surahs, and when asked said he had heard the Messenger of Allah ﷺ recite them on Friday (Sahih Muslim 877).",
            "bn": "ইবন আব্বাস (রাঃ) থেকে মুসলিমের পুরো ভাষ্য এই: নবী ﷺ জুমার দিন ফজরের নামাযে পড়তেন আলিফ লাম মীম তানযীল আস-সাজদা এবং হাল আতা আলাল ইনসানি হীনুম মিনাদ দাহর, আর নবী ﷺ জুমার নামাযে পড়তেন সূরা জুমুআ ও সূরা মুনাফিকূন (সহীহ মুসলিম ৮৭৯)। মুসলিম এটি আবু হুরায়রা (রাঃ)-এর সূত্রেও এনেছেন। মারওয়ানের প্রতিনিধি হিসেবে তিনি মদীনায় জুমার ইমামতি করেন এবং এই দুটি সূরা পড়েন। জিজ্ঞেস করা হলে বলেন, তিনি রাসূলুল্লাহ ﷺ-কে জুমার দিন এ দুটি পড়তে শুনেছেন (সহীহ মুসলিম ৮৭৭)।"
          },
          {
            "en": "Al-Qurtubi places a different narration at the head of the surah, about the day rather than the verse. In Muslim's wording from Abu Hurayrah (RA): The best day on which the sun has risen is Friday; on it Adam (AS) was created, on it he was made to enter the Garden, on it he was brought out of it, and the Hour will not be established except on Friday (Sahih Muslim 854). It is not attached to 62:1 itself. Al-Qurtubi uses it to open the surah with the day whose name it carries.",
            "bn": "কুরতুবী সূরার শুরুতে আরেকটি বর্ণনা রাখেন, যার বিষয় আয়াত নয়, দিনটি। আবু হুরায়রা (রাঃ) থেকে মুসলিমের ভাষ্যে: সূর্য যত দিনে উদিত হয়েছে, তার মধ্যে সেরা দিন জুমার দিন। এ দিনে আদম (আঃ)-কে সৃষ্টি করা হয়, এ দিনে তাঁকে জান্নাতে প্রবেশ করানো হয়, এ দিনেই তাঁকে সেখান থেকে বের করা হয়। আর কিয়ামত জুমার দিন ছাড়া অন্য কোনো দিনে সংঘটিত হবে না (সহীহ মুসলিম ৮৫৪)। বর্ণনাটি ৬২:১ আয়াতের সঙ্গে সরাসরি যুক্ত নয়। যে দিনের নামে সূরার নাম, কুরতুবী এ বর্ণনা দিয়ে সেই দিনের কথা বলেই সূরাটি শুরু করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "From Praise to the Messenger",
          "bn": "তাসবীহ থেকে রাসূলের দিকে"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse says in so many words why the surah of Friday opens with the glorification of all creation. The text itself shows a sequence. 62:2 follows with huwa alladhi, He it is who sent among the unlettered a Messenger from among them, reciting His verses, purifying them and teaching them the Book and wisdom. The abridged Ibn Kathir heads that passage as the favour Allah granted by sending Muhammad ﷺ, and says the unlettered here are the Arabs. 62:4 names this fadl Allah, the bounty of Allah.",
            "bn": "এই আয়াতের জন্য সংগৃহীত কোনো তাফসীরই স্পষ্ট করে বলে না, জুমার সূরা কেন সমগ্র সৃষ্টির তাসবীহ দিয়ে শুরু হলো। পাঠ নিজে যা দেখায় তা হলো ধারাক্রম। ঠিক পরেই ৬২:২ আয়াত বলে হুওয়াল্লাযী: তিনিই নিরক্ষরদের মধ্যে তাদেরই একজনকে রাসূল করে পাঠিয়েছেন, যিনি তাঁর আয়াত পড়ে শোনান, তাদের পবিত্র করেন, তাদের কিতাব ও হিকমত শেখান। ইবন কাসীরের সংক্ষিপ্ত সংস্করণ এ অংশের শিরোনাম দেয় মুহাম্মাদ ﷺ-কে পাঠিয়ে আল্লাহর দেওয়া অনুগ্রহ, আর বলে এখানে নিরক্ষর মানে আরবরা। এরপর ৬২:৪ আয়াত একে বলে ফাদলুল্লাহ, আল্লাহর অনুগ্রহ।"
          },
          {
            "en": "As-Sa'di's closing sentence is the nearest the sources come to a bridge: these great attributes, he writes, are among what calls to the worship of Allah alone, without partner. The surah later makes that call concrete. 62:8 reminds its hearers that the death they flee will meet them, and 62:9 summons the believers, when the call is made on the day of Jumu'a, to hasten to the remembrance of Allah and leave off trade. Those verses have their own articles; here it is enough that the surah begins with worship already under way.",
            "bn": "উৎসগুলোর মধ্যে সেতুর সবচেয়ে কাছাকাছি কথা সা'দীর শেষ বাক্যটি। তিনি লেখেন, এই মহান গুণাবলি সেই সব বিষয়ের অন্তর্ভুক্ত, যা ডাকে শরীকহীন একক আল্লাহর ইবাদতের দিকে। সূরাটি পরে সেই ডাককে বাস্তব রূপ দেয়। ৬২:৮ আয়াত শ্রোতাদের মনে করিয়ে দেয়, যে মৃত্যু থেকে তারা পালায়, তা তাদের সামনে এসে দাঁড়াবেই। আর ৬২:৯ আয়াত মুমিনদের ডাকে, জুমার দিন আযান হলে আল্লাহর জিকিরের দিকে দ্রুত যেতে আর বেচাকেনা ছেড়ে দিতে। ওই আয়াতগুলোর আলাদা প্রবন্ধ আছে। এখানে এটুকু দেখাই যথেষ্ট যে সূরাটি শুরু হয় এমন ইবাদত দিয়ে, যা আগে থেকেই চলছে।"
          },
          {
            "en": "Read on a Friday, the verse changes its weight. By the hadith, the Prophet ﷺ recited these words in the Jumu'a prayer, telling the congregation that the heavens and the earth are glorifying Allah. The worshipper does not begin that praise. He or she steps into it, beside every thing that speaks and every thing that is inert, and says subhan Allah to the Sovereign, the Pure, the Mighty, the Wise.",
            "bn": "জুমার দিনে পড়লে আয়াতটির ভার বদলে যায়। হাদীস অনুযায়ী নবী ﷺ জুমার নামাযে এই কথাগুলো পড়তেন, আর মুসল্লিরা শুনতেন: আসমান ও যমীন আল্লাহর তাসবীহ করছে। মুসল্লি সেই তাসবীহ শুরু করে না। সে তাতে শামিল হয়, কথা-বলা আর জড় সব সৃষ্টির পাশে দাঁড়িয়ে। তারপর সুবহানাল্লাহ বলে সেই অধিপতি, পবিত্র, পরাক্রমশালী, প্রজ্ঞাময় সত্তাকে।"
          }
        ]
      }
    ]
  },
  "62:2": {
    "sections": [
      {
        "h": {
          "en": "First, the One Who Sent",
          "bn": "সবার আগে প্রেরণকারী"
        },
        "p": [
          {
            "en": "Huwa alladhi ba'atha fil-ummiyyina rasulan minhum: it is He who sent among the unlettered a Messenger from among themselves. Its twenty-one Arabic words follow straight on from 62:1, where all that is in the heavens and the earth glorifies Allah, the King, the Most Pure. At-Tabari reads the opening pronoun huwa as standing for the name of Allah: it is Allah who sent. The praise of the first verse turns at once into a report of what that King has done.",
            "bn": "হুওয়াল্লাযী বাআছা ফিল উম্মিয়্যীনা রাসূলাম মিনহুম: তিনিই নিরক্ষরদের মাঝে তাদেরই মধ্য থেকে একজন রাসূল পাঠিয়েছেন। আরবিতে আয়াতটি একুশ শব্দের। ঠিক আগের আয়াত ৬২:১-এ আসমান-যমীনের সবকিছু আল্লাহর তাসবীহ করছে, যিনি বাদশাহ, অতি পবিত্র। তাবারী বলেন, শুরুর সর্বনাম হুওয়া আল্লাহর নামের জায়গায় বসেছে। অর্থাৎ পাঠিয়েছেন আল্লাহ নিজে। প্রথম আয়াতের প্রশংসা তাই সঙ্গে সঙ্গে খবরে রূপ নেয়: সেই বাদশাহ কী করেছেন।"
          },
          {
            "en": "The sentence moves in a clear order: the Sender, the people, the Messenger and his origin, then four things he does among them, reciting His verses, purifying them, teaching the Book and teaching wisdom. Only at the end does a clause look back: wa-in kanu min qablu la-fi dalalin mubin, though before this they had been in clear error. The next two verses, 62:3 and 62:4, carry the sending further.",
            "bn": "বাক্যটা এগোয় স্পষ্ট এক ক্রমে: প্রেরণকারী, মানুষগুলো, রাসূল আর তাঁর উৎস, তারপর তাদের মাঝে তাঁর চারটি কাজ। তিনি আয়াত পাঠ করেন, পবিত্র করেন, কিতাব শেখান, হিকমত শেখান। একেবারে শেষে একটি অংশ পেছনে ফিরে তাকায়: ওয়া ইন কানূ মিন কাবলু লাফী দালালিম মুবীন, অথচ এর আগে তারা ছিল স্পষ্ট গোমরাহিতে। পরের দুই আয়াত, ৬২:৩ ও ৬২:৪, এই প্রেরণকে আরও সামনে নিয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Were the Ummiyyin?",
          "bn": "উম্মিয়্যীন কারা ছিল?"
        },
        "p": [
          {
            "en": "At-Tabari says plainly that the ummiyyun here are the Arabs, and that the people of interpretation said the same. Mujahid, in two chains, answers simply: the Arabs. Qatada explains why: this tribe of the Arabs was an unlettered nation with no Book among them that they read, so Allah sent His Prophet Muhammad ﷺ as a mercy and a guidance to guide them. Ibn Zayd adds that they were called ummiyyin because no Book had been sent down to them.",
            "bn": "তাবারী সোজাসুজি বলেন, এখানে উম্মিয়্যূন মানে আরবরা, আর তাফসীরকারেরাও তা-ই বলেছেন। মুজাহিদ দুই সূত্রে সংক্ষেপে উত্তর দেন: আরবরা। কাতাদা কারণটা খুলে বলেন। আরবদের এই গোত্র ছিল নিরক্ষর এক জাতি, তাদের কাছে পড়ার মতো কোনো কিতাব ছিল না। তাই আল্লাহ তাঁর নবী মুহাম্মাদ ﷺ-কে পাঠালেন রহমত ও হেদায়াত হিসেবে, যা দিয়ে তিনি তাদের পথ দেখাবেন। ইবন যায়দ যোগ করেন, তাদের উম্মিয়্যীন বলা হতো কারণ তাদের উপর কোনো কিতাব নাযিল হয়নি।"
          },
          {
            "en": "Al-Qurtubi gathers wider glosses. Ibn 'Abbas (RA) says the ummiyyun are all the Arabs, those who wrote and those who did not, because they were not a people of a Book. Others say they are those who do not write, as Quraysh were. Mansur reports from Ibrahim that the ummi is someone who reads but does not write. Al-Baghawi has the Arabs as a nation that neither wrote nor read, and Ma'arif al-Qur'an says the title came from their not reading and writing.",
            "bn": "কুরতুবী আরও কিছু ব্যাখ্যা একসঙ্গে আনেন। ইবন আব্বাস (রাঃ) বলেন, উম্মিয়্যূন মানে সব আরব, যারা লিখত তারাও, যারা লিখত না তারাও, কারণ তারা কিতাবওয়ালা জাতি ছিল না। আরেক মত: উম্মিয়্যূন তারা, যারা লেখে না, যেমন ছিল কুরাইশ। মানসূর ইবরাহীম থেকে বর্ণনা করেন, উম্মী সেই ব্যক্তি যে পড়তে পারে কিন্তু লিখতে পারে না। বাগাভীর কাছে আরবরা এমন জাতি যারা লিখতও না, পড়তও না। মাআরিফুল কুরআন বলে, লিখতে-পড়তে না জানার কারণেই আরবরা এই নামে পরিচিত ছিল।"
          },
          {
            "en": "As-Sa'di widens the circle: the ummiyyin are those who had no Book and no trace of a message, among the Arabs and others, who were not of the People of the Book. The Muyassar joins both ideas: the Arabs who did not read, with no Book and no trace of a message among them. So the glosses pull along two lines. One reads the word as lack of reading and writing; the other, which Ibn 'Abbas (RA) and Ibn Zayd make explicit, as lack of a revealed scripture. The commentators leave both standing, and so does this article.",
            "bn": "সা'দী বৃত্তটা আরও বড় করে আঁকেন। তাঁর মতে উম্মিয়্যীন তারা, যাদের কাছে কোনো কিতাব ছিল না, কোনো রিসালাতের চিহ্নও ছিল না, আরব হোক বা অন্য কেউ, যারা আহলে কিতাব নয়। মুয়াসসার দুটো ভাবনাই মিলিয়ে বলে: যে আরবরা পড়ত না, যাদের কাছে কিতাব ছিল না, রিসালাতের কোনো চিহ্নও ছিল না। ফলে ব্যাখ্যাগুলো দুই দিকে টানে। একটি শব্দটিকে পড়েছে লেখাপড়া না জানা অর্থে। অন্যটি, যা ইবন আব্বাস (রাঃ) ও ইবন যায়দ স্পষ্ট করে বলেন, নাযিল হওয়া কিতাব না থাকা অর্থে। তাফসীরকারেরা দুটোই রেখে দিয়েছেন, এ লেখাও তা-ই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Drawn From Their Own Ranks",
          "bn": "তাদেরই সারি থেকে তোলা"
        },
        "p": [
          {
            "en": "Rasulan minhum: a Messenger from among them. Ibn Zayd, in at-Tabari, says from them means from the unlettered, because Muhammad ﷺ was himself unlettered and arose from among the Arabs. Al-Qurtubi says the same: he did not read from a Book and was not taught. He also notes that there was no clan of the Arabs in which the Messenger ﷺ did not have kinship, for they were among his forebears. The man sent to them belonged to them by birth as well as by condition.",
            "bn": "রাসূলাম মিনহুম: তাদেরই মধ্য থেকে একজন রাসূল। তাবারীর তাফসীরে ইবন যায়দ বলেন, মিনহুম মানে উম্মিয়্যীনের মধ্য থেকে, কারণ মুহাম্মাদ ﷺ নিজেও ছিলেন উম্মী, আর তাঁর আবির্ভাব আরবদের মধ্য থেকে। কুরতুবীও একই কথা বলেন: তিনি কোনো কিতাব থেকে পড়েননি, কারও কাছে শেখেননি। কুরতুবী আরও জানান, আরবদের এমন কোনো গোত্র ছিল না যাদের সঙ্গে রাসূল ﷺ-এর আত্মীয়তা নেই, কারণ তারা তাঁর পূর্বপুরুষদের মধ্যে ছিল। যাঁকে তাদের কাছে পাঠানো হলো, তিনি জন্মেও তাদের লোক, অবস্থাতেও তাদের মতো।"
          },
          {
            "en": "Two commentators say what that closeness was for. Al-Baghawi: his lineage was their lineage and his tongue their tongue, so that the proof against them would be all the more effective. As-Sa'di: they knew his lineage, his fine qualities and his truthfulness. He was no stranger whose past they could not check. Whatever they chose to do with his message, they could not say they had never known the man who brought it.",
            "bn": "এই ঘনিষ্ঠতা কী কাজে লাগল, দুজন তাফসীরকার তা বলেন। বাগাভী বলেন, তাঁর বংশ ছিল তাদেরই বংশ, তাঁর ভাষা তাদেরই ভাষা, যাতে তাদের বিরুদ্ধে প্রমাণ আরও জোরালো হয়। সা'দী বলেন, তারা তাঁর বংশ চিনত, তাঁর সুন্দর গুণাবলি আর সততা জানত। তিনি এমন অচেনা কেউ নন, যাঁর অতীত যাচাই করা যায় না। তাঁর বার্তা নিয়ে তারা যা-ই করুক, বলতে পারত না যে বার্তাবাহককে তারা চিনত না।"
          }
        ]
      },
      {
        "h": {
          "en": "Why an Unlettered Messenger",
          "bn": "নিরক্ষর রাসূল কেন অনুগ্রহ"
        },
        "p": [
          {
            "en": "Al-Qurtubi brings a question from al-Mawardi: if it is asked what favour there is in sending an unlettered prophet, there are three answers. First, it matched the glad tidings that earlier prophets had given in advance. Second, his condition resembled theirs, which made him closer to them and easier for them to accept. Third, it removed any suspicion that he had taught what he called to from books he had read or wisdom he had recited. Al-Qurtubi then adds in his own voice: all of this is proof of his miracle and of the truth of his prophethood.",
            "bn": "কুরতুবী মাওয়ারদীর একটি প্রশ্ন আনেন: কেউ যদি জিজ্ঞেস করে, একজন নিরক্ষর নবী পাঠানোয় অনুগ্রহটা কোথায়? এর উত্তর তিনটি। এক, এতে আগের নবীদের দেওয়া সুসংবাদ মিলে যায়। দুই, তাঁর অবস্থা ছিল তাদের অবস্থার মতো, ফলে তিনি তাদের আরও কাছের হন, মেনে নেওয়া সহজ হয়। তিন, এতে সন্দেহের পথ বন্ধ হয় যে তিনি যা প্রচার করছেন তা নিজের পড়া কোনো বই বা আওড়ানো কোনো জ্ঞান থেকে শিখিয়েছেন। এরপর কুরতুবী নিজের কথা জুড়ে দেন: এ সবই তাঁর মুজিযা আর নবুওয়াতের সত্যতার প্রমাণ।"
          },
          {
            "en": "Ma'arif al-Qur'an takes the point further. The Arabs are mentioned here, it says, to show the great power of Allah. A Prophet's reforming work rests on knowledge and education, which no unlettered person could teach and no unlettered nation could learn. Yet once that work began, scholars and sages arose among the unlettered, and the world came to recognise their learning. On this reading the favour is measured by the distance travelled, from a people who did not write to a people who taught.",
            "bn": "মাআরিফুল কুরআন কথাটাকে আরও এগিয়ে নেয়। তার মতে এখানে আরবদের উল্লেখ আল্লাহর মহাশক্তি দেখানোর জন্য। নবীর সংস্কারের কাজের ভিত্তি জ্ঞান আর শিক্ষা। কোনো নিরক্ষর মানুষ তা শেখাতে পারে না, কোনো নিরক্ষর জাতিও তা শিখতে পারে না। অথচ সে কাজ শুরু হতেই নিরক্ষরদের মধ্য থেকে আলেম আর জ্ঞানী মানুষ জন্ম নিলেন, আর দুনিয়া তাঁদের জ্ঞান স্বীকার করল। এই পাঠে অনুগ্রহের মাপ হলো পথের দূরত্ব: যে জাতি লিখত না, সে জাতি হয়ে উঠল শিক্ষক।"
          }
        ]
      },
      {
        "h": {
          "en": "Named Here, Sent to All",
          "bn": "এখানে নাম, পাঠানো সবার কাছে"
        },
        "p": [
          {
            "en": "Ibn Kathir also takes the ummiyyin as the Arabs, citing 3:20, which sets those given the Book beside the unlettered. He then guards against a misreading. Naming the unlettered here does not exclude anyone else; the favour to them is simply stronger and more emphatic, as 43:44 calls the Qur'an a reminder for the Prophet's people while it reminds others too. Such verses, he says, do not contradict 7:158, I am the Messenger of Allah to you all, or 6:19 and 11:17, which show his mission reaching everyone.",
            "bn": "ইবন কাসীরও উম্মিয়্যীন বলতে আরবদের বোঝেন, প্রমাণ হিসেবে আনেন ৩:২০, যেখানে কিতাবপ্রাপ্তদের পাশে উম্মিয়্যীনের কথা আছে। তারপর একটা ভুল পাঠ থেকে সাবধান করেন। এখানে নিরক্ষরদের নাম নেওয়া মানে অন্যদের বাদ দেওয়া নয়। শুধু তাদের প্রতি অনুগ্রহটা বেশি গভীর, বেশি জোরালো। যেমন ৪৩:৪৪ কুরআনকে নবীর কওমের জন্য উপদেশ বলে, অথচ অন্যরাও তা থেকে উপদেশ নেয়। তাঁর মতে এসব আয়াত ৭:১৫৮-এর বিরোধী নয়, যেখানে আছে, আমি তোমাদের সবার কাছে আল্লাহর রাসূল। ৬:১৯ ও ১১:১৭-এরও বিরোধী নয়, যেগুলো দেখায় তাঁর রিসালাত সবার জন্য।"
          },
          {
            "en": "The Muyassar writes the same breadth into its paraphrase: a Messenger from among the Arabs, sent to all people, and sent as well to others who have not yet come, from the Arabs and from others. That second group is the subject of 62:3, and the report Ibn Kathir brings about Salman al-Farisi belongs to that verse, so it is only pointed to here. None of the commentaries fetched for this verse attaches a hadith to 62:2 itself. The point stands on the verse itself: a favour addressed first to one people, closed to no one.",
            "bn": "মুয়াসসার তার সরল ব্যাখ্যাতেই এই প্রশস্ততা রাখে: আরবদের মধ্য থেকে একজন রাসূল, যাঁকে পাঠানো হয়েছে সব মানুষের কাছে। তাঁকে পাঠানো হয়েছে আরও এমন লোকদের কাছেও, যারা এখনো আসেনি, আরব থেকেও, অন্যদের থেকেও। এই দ্বিতীয় দলের কথা ৬২:৩ আয়াতে। সালমান ফারসী (রাঃ) সম্পর্কে ইবন কাসীর যে বর্ণনা আনেন, তা সেই আয়াতের, তাই এখানে শুধু ইশারা রইল। এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলোর কোনোটিই ৬২:২-এর সঙ্গে সরাসরি কোনো হাদীস যুক্ত করেনি। আয়াতের নিজের ভাষাই যথেষ্ট: অনুগ্রহটা প্রথমে এক জাতির উদ্দেশে, কিন্তু আর কারও জন্য বন্ধ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Recited to Them, Then Cleansed",
          "bn": "পাঠ করে শোনানো, তারপর শুদ্ধি"
        },
        "p": [
          {
            "en": "Yatlu 'alayhim ayatihi: he recites His verses to them. At-Tabari: he reads to these unlettered people the verses of Allah that He sent down to him; al-Qurtubi simply says, the Qur'an. Ma'arif al-Qur'an notes that tilawa at root means to follow, but in Qur'anic usage means reciting the divine words. As-Sa'di describes the verses recited as decisive, the kind that make faith and certainty binding on whoever hears them.",
            "bn": "ইয়াতলূ আলাইহিম আয়াতিহী: তিনি তাদের কাছে তাঁর আয়াত পাঠ করেন। তাবারী বলেন, আল্লাহ তাঁর উপর যে আয়াত নাযিল করেছেন, সেগুলো তিনি এই নিরক্ষর লোকদের পড়ে শোনান। কুরতুবী সংক্ষেপে বলেন: অর্থাৎ কুরআন। মাআরিফুল কুরআন জানায়, তিলাওয়াত শব্দের মূল অর্থ অনুসরণ করা, আর কুরআনের পরিভাষায় আল্লাহর কালাম পাঠ করা। সা'দী বলেন, পাঠ করা আয়াতগুলো অকাট্য, যা শ্রোতার উপর ঈমান আর ইয়াকীন অপরিহার্য করে দেয়।"
          },
          {
            "en": "Wa-yuzakkihim: and he purifies them. Al-Qurtubi lays out the range. Ibn 'Abbas (RA): he makes their hearts pure through faith. Ibn Jurayj and Muqatil: he cleanses them of the filth of disbelief and of sins. As-Suddi takes the word another way altogether: he takes the zakat of their wealth. At-Tabari keeps to one line, that he cleanses them of the filth of disbelief. The Muyassar names two things removed, corrupt beliefs and bad character. None of the commentators here settles between these readings.",
            "bn": "ওয়া ইউযাক্কীহিম: আর তিনি তাদের পবিত্র করেন। কুরতুবী মতগুলো সাজিয়ে দেন। ইবন আব্বাস (রাঃ) বলেন, ঈমানের মাধ্যমে তিনি তাদের অন্তর পবিত্র করেন। ইবন জুরাইজ ও মুকাতিল বলেন, কুফর আর গুনাহের ময়লা থেকে তাদের পরিষ্কার করেন। সুদ্দী শব্দটিকে একেবারে অন্যভাবে নেন: তিনি তাদের সম্পদের যাকাত গ্রহণ করেন। তাবারী একটি কথাতেই থাকেন: কুফরের ময়লা থেকে পরিষ্কার করা। মুয়াসসার দুটি জিনিস সরানোর কথা বলে, ভ্রান্ত আকীদা আর মন্দ চরিত্র। এখানকার তাফসীরকারেরা এ পাঠগুলোর কোনোটিকে চূড়ান্ত করে দেননি।"
          },
          {
            "en": "As-Sa'di turns purifying into a method: the Messenger urges them toward virtuous character, explains it to them in detail, and restrains them from base character. Ma'arif al-Qur'an observes that tazkiya is often used for inner cleanness alone, freedom from disbelief, from associating partners with Allah and from moral stains, but sometimes for outer and inner together. It thinks the general sense is probably meant here, covering body and dress as well as belief, action and conduct. On every reading, the Messenger's work did not stop at being heard; it reached into how people lived.",
            "bn": "সা'দী পবিত্র করাকে একটা পদ্ধতি হিসেবে দেখান। রাসূল তাদের উত্তম চরিত্রের দিকে উৎসাহ দেন, বিস্তারিত বুঝিয়ে দেন, আর নিকৃষ্ট চরিত্র থেকে ফিরিয়ে রাখেন। মাআরিফুল কুরআন বলে, তাযকিয়া শব্দটা প্রায়ই শুধু ভেতরের পবিত্রতার জন্য আসে, অর্থাৎ কুফর, শিরক আর নৈতিক কলুষ থেকে মুক্তি। তবে কখনো বাইরের ও ভেতরের দুটোই বোঝায়। তার ধারণা, এখানে সম্ভবত সাধারণ অর্থটাই উদ্দেশ্য: শরীর আর পোশাক যেমন, তেমনি আকীদা, আমল আর আচরণও। যে পাঠই নিন, রাসূলের কাজ শুধু শোনানো পর্যন্ত থামেনি। তা পৌঁছেছে মানুষের জীবনযাপনের ভেতরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Book, Wisdom and the Pen",
          "bn": "কিতাব, হিকমত আর কলম"
        },
        "p": [
          {
            "en": "Wa-yu'allimuhumu l-kitaba wal-hikma: and he teaches them the Book and wisdom. At-Tabari: he teaches them Allah's Book, with the commands, prohibitions and laws of His religion that it holds, and by wisdom is meant the sunan. Qatada, in his chain, says the same: the Sunna. Al-Qurtubi gives the Book as the Qur'an and wisdom as the Sunna, on al-Hasan's word, then records Malik ibn Anas: wisdom is understanding of the religion. As-Sa'di has knowledge of the Qur'an and knowledge of the Sunna, which together hold the knowledge of the first and the last.",
            "bn": "ওয়া ইউআল্লিমুহুমুল কিতাবা ওয়াল হিকমাহ: আর তিনি তাদের কিতাব ও হিকমত শেখান। তাবারী বলেন, তিনি তাদের আল্লাহর কিতাব শেখান, তাতে আল্লাহর যে আদেশ-নিষেধ আর দ্বীনের যে বিধান আছে সব সহ। আর হিকমত মানে সুনান। কাতাদাও তাঁর সূত্রে একই কথা বলেন: সুন্নাহ। কুরতুবী কিতাব বলতে কুরআন, আর হাসানের কথা অনুযায়ী হিকমত বলতে সুন্নাহ বোঝান। এরপর উল্লেখ করেন মালিক ইবন আনাসের মত: হিকমত হলো দ্বীনের গভীর বুঝ। সা'দীর কাছে এ হলো কুরআনের জ্ঞান আর সুন্নাহর জ্ঞান, যার ভেতরে আছে আগের ও পরের সবার জ্ঞান।"
          },
          {
            "en": "Ma'arif al-Qur'an explains why so many read wisdom as the Sunna: al-hikma covers all the teaching and guidance that came from the Messenger ﷺ, whether in words or in practice. Al-Qurtubi also records a quite different reading of the Book from Ibn 'Abbas (RA): al-kitab here is writing with the pen, because writing spread among the Arabs with the Shari'a, once they were commanded to record it in writing. On that reading, an unlettered people were taught to write. It stands beside the reading of the Book as the Qur'an.",
            "bn": "অনেকে কেন হিকমতকে সুন্নাহ বলেছেন, মাআরিফুল কুরআন তা ব্যাখ্যা করে: রাসূল ﷺ থেকে মুখের কথায় বা কাজের মাধ্যমে যত শিক্ষা আর নির্দেশনা এসেছে, হিকমত সবই ধারণ করে। কুরতুবী আবার ইবন আব্বাস (রাঃ) থেকে কিতাব শব্দের একেবারে ভিন্ন এক পাঠ আনেন। এখানে আল-কিতাব মানে কলম দিয়ে লেখা। কারণ শরীয়াহর সঙ্গে সঙ্গে আরবদের মধ্যে লেখা ছড়িয়ে পড়ে, যখন তাদের তা লিখে সংরক্ষণ করার আদেশ দেওয়া হয়। এই পাঠে নিরক্ষর এক জাতিকে লিখতে শেখানো হয়েছিল। এ মত দাঁড়িয়ে আছে কিতাব মানে কুরআন, সেই মতের পাশে।"
          },
          {
            "en": "Ma'arif al-Qur'an also asks about the order. One would expect recitation, then teaching of meaning, then purifying as the fruit; yet in most places the Qur'an sets purifying between reciting and teaching. It relays Ruh al-Ma'ani: kept in the natural order, the three might blend like substances in a compound and lose their separate identity, so the change keeps each blessing distinct. The prayer of Ibrahim (AS) in 2:129 does put purifying last, and Ibn Kathir calls 62:2 the answer to that prayer for a Messenger from among them. The prayer itself is treated at 61:6.",
            "bn": "মাআরিফুল কুরআন ক্রম নিয়েও প্রশ্ন তোলে। স্বাভাবিকভাবে আশা করা যায় আগে তিলাওয়াত, তারপর অর্থ শেখানো, তারপর ফল হিসেবে পবিত্র করা। অথচ কুরআন বেশিরভাগ জায়গায় তিলাওয়াত আর শিক্ষার মাঝখানে পবিত্র করার কথা বসিয়েছে। মাআরিফ এখানে রূহুল মাআনীর ব্যাখ্যা আনে। স্বাভাবিক ক্রম রাখলে তিনটি মিশে গিয়ে এক হয়ে যেত, যেমন ওষুধের মিশ্রণে উপাদানগুলো আলাদা পরিচয় হারায়। ক্রম বদলে প্রতিটি নেয়ামতকে আলাদা করে চেনার মতো রাখা হয়েছে। ইবরাহীম (আঃ)-এর নিজের দোয়ায়, ২:১২৯ আয়াতে, পবিত্র করার কথা আছে সবার শেষে। ইবন কাসীর বলেন, ৬২:২ সেই দোয়ারই জবাব, তাদের মধ্য থেকে একজন রাসূলের জন্য। দোয়াটির আলোচনা আছে ৬১:৬-এর লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Error Named Last",
          "bn": "ভুলের কথা সবার শেষে"
        },
        "p": [
          {
            "en": "Wa-in kanu min qablu la-fi dalalin mubin: and before this they had been in clear error. At-Tabari: before Allah sent them a Messenger from among them, they had swerved from the straight path and taken a way without guidance, an error clear to anyone who reflects on it. Al-Qurtubi: before he was sent, they had gone away from the truth. Al-Baghawi names the error: they worshipped idols. Ibn Kathir explains it as a decline: the Arabs had once held to the religion of Ibrahim (AS), then changed it, taking associating partners for tawhid and doubt for certainty.",
            "bn": "ওয়া ইন কানূ মিন কাবলু লাফী দালালিম মুবীন: অথচ এর আগে তারা ছিল স্পষ্ট গোমরাহিতে। তাবারী বলেন, আল্লাহ তাদের মধ্য থেকে রাসূল পাঠানোর আগে তারা সঠিক পথ থেকে সরে গিয়েছিল, হেদায়াত ছাড়াই এক পথ ধরেছিল। আর সে গোমরাহি এমন যে কেউ ভেবে দেখলেই স্পষ্ট বোঝে। কুরতুবী বলেন, তাঁকে পাঠানোর আগে তারা সত্য থেকে দূরে সরে গিয়েছিল। বাগাভী গোমরাহিটার নাম বলেন: তারা মূর্তিপূজা করত। ইবন কাসীর একে দেখেন অধঃপতন হিসেবে। আরবরা একসময় ইবরাহীম (আঃ)-এর দ্বীন মেনে চলত, পরে তা বদলে ফেলে, তাওহীদের জায়গায় শিরক আর ইয়াকীনের জায়গায় সন্দেহ গ্রহণ করে।"
          },
          {
            "en": "Ibn Kathir adds that the people of the two earlier Books had likewise altered theirs, and that the Prophet ﷺ was sent after a long gap between messengers, when the paths had been effaced and the need was at its height. He also has a line on how Allah regarded the people of the earth then, with no source given in this passage; it is only mentioned here. As-Sa'di paints the state before in strong colours: worship of trees, idols and stones, and the manners of beasts of prey, the strong devouring the weak.",
            "bn": "ইবন কাসীর আরও বলেন, আগের দুই কিতাবের অনুসারীরাও তাদের কিতাব বদলে ফেলেছিল। নবী ﷺ-কে পাঠানো হয় রাসূলদের দীর্ঘ বিরতির পরে, যখন পথের চিহ্ন মুছে গিয়েছিল আর প্রয়োজন চরমে পৌঁছেছিল। সে সময় পৃথিবীবাসীকে আল্লাহ কীভাবে দেখেছিলেন, সে বিষয়ে তাঁর একটি বাক্যও আছে। এই অংশে তিনি এর কোনো সূত্র দেননি, তাই এখানে শুধু উল্লেখটুকুই রইল। সা'দী আগের অবস্থার ছবি আঁকেন কড়া রঙে: গাছ, মূর্তি আর পাথরের পূজা, হিংস্র পশুর মতো স্বভাব, সবল দুর্বলকে খেয়ে ফেলে।"
          },
          {
            "en": "As-Sa'di then shows the other side: after this teaching and purifying they became the most learned of people, leaders in knowledge and religion, finest in character, guided and guiding others. These pictures are the commentators' accounts of one people before one message. The verse describes that state to show the size of a favour; it licenses no contempt for any living person or community, not for Arabs, not for those who cannot read, not for anyone who has yet to meet guidance. It names the error only after the cure, and that order is offered to every reader.",
            "bn": "এরপর সা'দী দেখান অপর দিকটা। এই শিক্ষা আর পরিশুদ্ধির পর তারাই হয়ে উঠল মানুষের মধ্যে সবচেয়ে জ্ঞানী, ইলম আর দ্বীনের ইমাম, চরিত্রে সবচেয়ে পূর্ণ। নিজেরা হেদায়াত পেল, অন্যদেরও পথ দেখাল। এসব ছবি তাফসীরকারদের বর্ণনা, একটি বার্তার আগে একটি জাতির অবস্থা নিয়ে। আয়াতটি সেই অবস্থা তুলে ধরে অনুগ্রহের মাপ বোঝাতে। এতে কোনো জীবিত মানুষ বা সম্প্রদায়কে তুচ্ছ করার অনুমতি নেই। আরবদের নয়, যারা পড়তে জানে না তাদের নয়, যার কাছে এখনো হেদায়াত পৌঁছেনি তাকেও নয়। আয়াত ভুলের নাম নেয় চিকিৎসার পরে, আর এই ক্রম প্রত্যেক পাঠকের জন্যই খোলা।"
          }
        ]
      }
    ]
  },
  "62:3": {
    "sections": [
      {
        "h": {
          "en": "Eight Words for the Absent",
          "bn": "যারা তখনো আসেনি, তাদের কথা"
        },
        "p": [
          {
            "en": "Wa-akharina minhum lamma yalhaqu bihim, wa-huwa l-'azizu l-hakim: and others of them who have not yet joined them, and He is the Exalted in Might, the Wise. The verse is eight words long in Arabic, and it does not say by itself what these others are given. For that it leans on 62:2, where a Messenger is sent among the unlettered to recite, purify and teach. The reflection on 62:2 covers that sending. Here the subject is the people added to it.",
            "bn": "ওয়া আখারীনা মিনহুম লাম্মা ইয়ালহাকূ বিহিম, ওয়া হুওয়াল আযীযুল হাকীম: আর তাদেরই অন্যদের মাঝেও, যারা এখনো তাদের সঙ্গে মেলেনি; আর তিনি মহাপরাক্রমশালী, প্রজ্ঞাময়। আরবিতে আয়াতটি ৮ শব্দের। এই অন্যরা কী পেল, আয়াত নিজে তা বলে না। সেজন্য তাকাতে হয় ৬২:২ আয়াতের দিকে। সেখানে নিরক্ষরদের মাঝে একজন রাসূল পাঠানো হয়েছে, যিনি আয়াত পড়ে শোনান, পবিত্র করেন, শেখান। সেই আলোচনা ৬২:২ আয়াতের লেখায় আছে। এখানে কথা তাদের নিয়ে, যাদের সেই সঙ্গে জুড়ে দেওয়া হলো।"
          },
          {
            "en": "So few words leave three questions. How is the added phrase tied to what came before it? Who are the others? And in what sense have they not yet joined? The commentaries read here give no separate occasion for the verse. They do bring a sound report in which the Prophet ﷺ was asked the second question directly, about this very verse, and that report comes below before the opinions.",
            "bn": "এই অল্প কথায় তিনটি প্রশ্ন থেকে যায়। বাড়তি অংশটুকু আগের কথার সঙ্গে জুড়ল কীভাবে? এই অন্যরা কারা? আর 'এখনো মেলেনি' কথাটার মানে কী? এখানে পড়া তাফসীরগুলো আয়াতটি নাযিলের আলাদা কোনো উপলক্ষ জানায় না। তবে তারা একটি সহীহ বর্ণনা আনে। সেখানে এই আয়াত নিয়েই নবী ﷺ-কে সরাসরি দ্বিতীয় প্রশ্নটি করা হয়েছিল। তাই আলেমদের মতামতের আগে সেই বর্ণনাটি দেওয়া হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Ways to Tie the Phrase",
          "bn": "কথাটা জোড়ে দুইভাবে"
        },
        "p": [
          {
            "en": "At-Tabari joins akharin to the unlettered of 62:2 and reads it in the genitive: it is He who sent a Messenger among the unlettered, and among others of them who have not yet joined them. Al-Baghawi and al-Qurtubi give this reading first. On it, a single act of sending reaches two groups, the people who stood before the Messenger ﷺ and people who were nowhere near him. Both are held by the same verb, and neither is given a lesser word.",
            "bn": "তাবারী 'আখারীন' শব্দটিকে জোড়েন ৬২:২ আয়াতের নিরক্ষরদের সঙ্গে, আর পড়েন মাজরূর হিসেবে। তখন অর্থ হয়: তিনিই রাসূল পাঠিয়েছেন নিরক্ষরদের মাঝে, আর তাদেরই অন্যদের মাঝে, যারা এখনো তাদের সঙ্গে মেলেনি। বাগাভী আর কুরতুবীও এই পাঠটিই আগে আনেন। এভাবে পড়লে একবারের পাঠানো দুই দলের কাছে পৌঁছায়। এক দল রাসূল ﷺ-এর সামনেই ছিল, আরেক দল তাঁর ধারেকাছেও ছিল না। দুই দলের জন্যই ক্রিয়া একটাই, কারও জন্য কম ওজনের কোনো শব্দ আসেনি।"
          },
          {
            "en": "Ma'arif al-Qur'an notices the difficulty in this. Sending the Prophet ﷺ among the people of his own day is plain enough, but how is anyone sent among people who have not yet come? It passes on an answer from Bayan al-Qur'an: sent among them here means sent for them, since the Arabic preposition fi can also carry that sense. He was sent for them, then, while they were still on their way.",
            "bn": "মাআরিফুল কুরআন এখানে একটা খটকা ধরিয়ে দেয়। নিজের যুগের মানুষের মাঝে নবী ﷺ-কে পাঠানো সহজেই বোঝা যায়। কিন্তু যারা এখনো আসেইনি, তাদের মাঝে কাউকে পাঠানো হয় কীভাবে? উত্তরটি সে নেয় বয়ানুল কুরআন থেকে: এখানে 'তাদের মাঝে পাঠানো' মানে 'তাদের জন্য পাঠানো', কারণ আরবি 'ফী' অব্যয়টি এ অর্থেও আসে। অর্থাৎ তারা পথে থাকতেই তাঁকে তাদের জন্য পাঠানো হয়ে গেছে।"
          },
          {
            "en": "Al-Baghawi and al-Qurtubi also allow a second placing, in the accusative, joined to the pronoun in he teaches them: he teaches them, and he teaches others among the believers. Ma'arif al-Qur'an says Mazhari prefers this. Al-Qurtubi explains how it can be true of people he never met. When teaching passes on in order to the end of time, all of it is credited to its beginning, as though he himself had carried out every part of it. A child learning a surah today is, on this reading, still his pupil.",
            "bn": "বাগাভী ও কুরতুবী আরেকভাবেও জোড়ার সুযোগ রাখেন। শব্দটি তখন মানসূব, আর জোড়া লাগে 'তিনি তাদের শেখান' কথার 'তাদের' সর্বনামের সঙ্গে: তিনি তাদের শেখান, আর মুমিনদের মধ্যে অন্যদেরও শেখান। মাআরিফুল কুরআন জানায়, মাযহারী এটিকেই এগিয়ে রাখেন। যাদের সঙ্গে তাঁর দেখাই হয়নি, তাদের বেলায় এ কথা খাটে কী করে? কুরতুবী বলেন, শিক্ষা যখন একের পর এক হাত বদলে শেষ যুগ পর্যন্ত চলে, তখন পুরোটাই তার শুরুর দিকে ফেরে, যেন এর সবটুকু তিনি নিজেই করেছেন। এভাবে পড়লে আজ যে শিশু একটা সূরা শিখছে, সে-ও তাঁরই ছাত্র।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked Until the Third Time",
          "bn": "তিনবার করা একটি প্রশ্ন"
        },
        "p": [
          {
            "en": "Al-Bukhari (4897) records from Abu Hurayrah (RA): \"We were sitting with the Prophet ﷺ when Surat al-Jumu'ah was revealed to him: and others of them who have not yet joined them. I said: Who are they, O Messenger of Allah? He did not answer him until he had asked three times, and among us was Salman al-Farisi. The Messenger of Allah ﷺ put his hand on Salman, then said: If faith were at the Pleiades, men, or a man, from these would reach it\" (our translation). The shift from I to he, and the doubt between men and a man, are in the report itself.",
            "bn": "বুখারী (৪৮৯৭) আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেন: \"আমরা নবী ﷺ-এর কাছে বসা ছিলাম, তখন তাঁর উপর সূরা জুমুআ নাযিল হলো: আর তাদেরই অন্যদের মাঝেও, যারা এখনো তাদের সঙ্গে মেলেনি। আমি বললাম, হে আল্লাহর রাসূল, তারা কারা? তিনি তাকে জবাব দিলেন না, যতক্ষণ না সে তিনবার জিজ্ঞেস করল। আমাদের মাঝে ছিলেন সালমান ফারসী। রাসূলুল্লাহ ﷺ সালমানের উপর হাত রাখলেন, তারপর বললেন: ঈমান যদি সুরাইয়া তারার কাছেও থাকত, এদের মধ্য থেকে কিছু লোক, অথবা একজন লোক, তা পেয়ে যেত\" (আমাদের অনুবাদ)। 'আমি' থেকে 'সে'-তে চলে যাওয়া, আর 'কিছু লোক' নাকি 'একজন লোক' সেই সংশয়, দুটোই বর্ণনার ভেতরে আছে।"
          },
          {
            "en": "In Muslim's version (2546) the one who asks is a man in the gathering. Muslim also has a shorter form that does not mention the verse; it says the religion where this one says faith, and names Persia openly. None of the commentaries read here explains why the Prophet ﷺ waited. When he did answer, he began with a touch. Salman (RA) was already sitting there as a believer, so from these looks past him to the people he came from.",
            "bn": "মুসলিমের বর্ণনায় (২৫৪৬) প্রশ্নটি করেন মজলিসের একজন লোক। মুসলিমে আরেকটি ছোট বর্ণনাও আছে, তাতে আয়াতের উল্লেখ নেই। এখানে যেখানে 'ঈমান', সেখানে আছে 'দ্বীন', আর পারস্যের নাম সেখানে সরাসরিই এসেছে। নবী ﷺ কেন অপেক্ষা করলেন, এখানে পড়া কোনো তাফসীর তা বলে না। যখন জবাব দিলেন, শুরু করলেন হাতের স্পর্শ দিয়ে। সালমান (রাঃ) তো তখন ঈমান নিয়েই সেখানে বসা। তাই 'এদের মধ্য থেকে' কথাটা তাঁকে ছাড়িয়ে তাঁর জাতির মানুষের দিকে যায়।"
          },
          {
            "en": "How far does the answer reach? Ibn Kathir says the Prophet ﷺ explained the others by Persia, and he draws two things from the report: that the surah is Madinan, and that the Prophet ﷺ was sent to all people. That is why, he adds, he wrote to Persia, Rome and other nations, calling them to Allah. Ma'arif al-Qur'an, citing Mazhari, says the report does not limit the verse to the people of Persia. It proves that they are included, and it honours all non-Arabs who embrace Islam.",
            "bn": "এই জবাব কত দূর যায়? ইবন কাসীর বলেন, নবী ﷺ 'অন্যদের' ব্যাখ্যা করেছেন পারস্য দিয়ে। বর্ণনাটি থেকে তিনি দুটি কথা বের করেন: সূরাটি মাদানী, আর নবী ﷺ-কে পাঠানো হয়েছে সব মানুষের কাছে। তিনি আরও বলেন, এ কারণেই নবী ﷺ পারস্য, রোম ও অন্যান্য জাতির কাছে চিঠি লিখে তাদের আল্লাহর দিকে ডেকেছেন। মাআরিফুল কুরআন মাযহারীর সূত্রে বলে, বর্ণনাটি আয়াতকে পারস্যের মানুষের মধ্যে আটকে দেয় না। তারাও যে এর ভেতরে আছে, সেটুকু প্রমাণ করে। আর যত অনারব ইসলাম গ্রহণ করে, সবার জন্যই এতে বড় সম্মান আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Non-Arabs, Followers, or Everyone",
          "bn": "অনারব, তাবেয়ী, নাকি সবাই"
        },
        "p": [
          {
            "en": "The early scholars gave more than one answer. The first is the non-Arabs. Al-Baghawi and al-Qurtubi report it from Ibn 'Umar (RA) and Sa'id ibn Jubayr, and at-Tabari brings it from Mujahid by several chains through Layth. At-Tabari also places here a report in which Ibn 'Umar (RA) recites the surah as far as this verse and tells the man before him: you are they. Ibn Kathir words Mujahid's view as the non-Arabs, and everyone outside the Arabs who affirmed the Prophet ﷺ.",
            "bn": "প্রথম যুগের আলেমদের উত্তর একটা নয়। প্রথম উত্তর: অনারবরা। বাগাভী ও কুরতুবী এটি আনেন ইবন উমর (রাঃ) ও সাঈদ ইবন জুবাইর থেকে। তাবারী আনেন মুজাহিদ থেকে, লাইসের সূত্রে কয়েকটি সনদে। তাবারী এখানে আরেকটি বর্ণনাও রাখেন। তাতে ইবন উমর (রাঃ) সূরাটি এই আয়াত পর্যন্ত পড়েন, তারপর সামনের লোকটিকে বলেন: তোমরাই তারা। ইবন কাসীর মুজাহিদের মতটি বলেন এভাবে: অনারবরা, আর আরবদের বাইরে যে কেউ নবী ﷺ-কে সত্য বলে মেনেছে।"
          },
          {
            "en": "The second answer is 'Ikrimah's: they are the Followers, the generation after the Companions. Al-Baghawi adds Muqatil to him. The third is the widest. Ibn Zayd says they are all who enter Islam after the Prophet ﷺ until the Day of Resurrection, Arab and non-Arab. Mujahid says nearly the same in at-Tabari's other route from him, through Ibn Abi Najih. So two different answers stand under one man's name, and at-Tabari records both.",
            "bn": "দ্বিতীয় উত্তর ইকরিমার: তারা তাবেয়ী, অর্থাৎ সাহাবীদের পরের প্রজন্ম। বাগাভী তাঁর সঙ্গে মুকাতিলের নামও যোগ করেন। তৃতীয় উত্তরটি সবচেয়ে বড়। ইবন যায়দ বলেন, নবী ﷺ-এর পরে কিয়ামত পর্যন্ত আরব-অনারব যত মানুষ ইসলামে ঢুকবে, তারা সবাই। মুজাহিদ থেকে তাবারীর আরেকটি সূত্র আছে, ইবন আবী নাজীহ হয়ে। সেখানে মুজাহিদও প্রায় একই কথা বলেন। ফলে একজনের নামেই দুটি আলাদা উত্তর পাওয়া যায়, আর তাবারী দুটিই লিখে রেখেছেন।"
          },
          {
            "en": "At-Tabari then chooses the widest answer: everyone who joined the Companions in their Islam, from whatever people. His reason is the wording. Allah spoke of the others in general and did not single out one kind of them apart from another. Whoever joins is therefore one of these others, who were not in the number of the first, those to whom the Messenger of Allah ﷺ was reciting the verses of Allah.",
            "bn": "এরপর তাবারী বেছে নেন সবচেয়ে বড় উত্তরটি: সাহাবীদের পরে যে-ই ইসলামে এসে তাঁদের সঙ্গে মিলেছে, সে যে জাতিরই হোক। তাঁর যুক্তি আয়াতের শব্দ। আল্লাহ 'অন্যদের' কথা সাধারণভাবে বলেছেন, তাদের এক ধরনকে বাদ দিয়ে আরেক ধরনকে আলাদা করেননি। কাজেই যে-ই এসে মেলে, সে এই 'অন্যদের' একজন। তারা সেই প্রথম মানুষদের মধ্যে ছিল না, যাঁদের সামনে রাসূলুল্লাহ ﷺ আল্লাহর আয়াত পড়ে শোনাতেন।"
          },
          {
            "en": "Al-Qurtubi leans elsewhere. After listing the views he says the first is better established, and his list began with the non-Arabs. As-Sa'di has people other than the unlettered who come after them, the People of the Book included, and the Muyassar says Arabs and others. Al-Qurtubi and Ibn Kathir also relay a report from Sahl ibn Sa'd (RA) in which this verse is recited; neither grades it, so it is only mentioned. The difference is left standing here.",
            "bn": "কুরতুবীর ঝোঁক অন্য দিকে। মতগুলো বলার পর তিনি জানান, প্রথমটিই বেশি প্রতিষ্ঠিত। আর তাঁর তালিকায় প্রথমে আছে অনারবদের কথা। সা'দীর কাছে তারা নিরক্ষরদের বাইরের মানুষ, যারা এদের পরে আসবে, আহলে কিতাবও তাদের মধ্যে। মুয়াসসার বলে, আরব আর অন্যরা। কুরতুবী ও ইবন কাসীর সাহল ইবন সা'দ (রাঃ) থেকে আরেকটি বর্ণনা আনেন, যাতে এ আয়াত পড়া হয়েছে। দুজনের কেউ তার মান বলেননি, তাই শুধু উল্লেখ করা হলো। মতভেদটা এখানে মতভেদ হিসেবেই থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "Why It Says 'of Them'",
          "bn": "'তাদেরই' বলা হলো কেন"
        },
        "p": [
          {
            "en": "If the others come from different peoples, how can the verse call them minhum, of them? Al-Baghawi answers that it means of the believers who hold to their religion. Once people accept Islam they have become of them, because the Muslims are all one community. As-Sa'di looks at the same people from where they started and says from other than them, meaning other than the unlettered. One tells us where they came from, the other where they have arrived.",
            "bn": "অন্যরা যদি নানা জাতির মানুষ হয়, আয়াত তাদের 'মিনহুম', অর্থাৎ 'তাদেরই' বলে কীভাবে? বাগাভীর উত্তর: মানে সেই মুমিনদের, যারা তাদের দ্বীন মেনে চলে। মানুষ ইসলাম গ্রহণ করলেই তাদের একজন হয়ে যায়, কারণ সব মুসলিম মিলে এক উম্মত। সা'দী একই মানুষদের দেখেন তাদের শুরুর জায়গা থেকে, তাই বলেন 'তাদের বাইরের', অর্থাৎ নিরক্ষরদের বাইরের। একজন জানান তারা কোথা থেকে এসেছে, আরেকজন জানান কোথায় এসে পৌঁছেছে।"
          },
          {
            "en": "Ma'arif al-Qur'an, drawing on Ruh al-Ma'ani, takes the joining as a promise. The later generations of Muslims will be attached to the earlier ones, the noble Companions, and it calls this great good news for those who come after. The Qur'an makes such room more than once. The reflection on 9:100 tells how Ubayy ibn Ka'b (RA) set this verse beside 59:10 and 8:75, two others that speak of believers who came later.",
            "bn": "মাআরিফুল কুরআন রূহুল মাআনীর সূত্রে এই মিলে যাওয়াকে সুসংবাদ হিসেবে নেয়। পরের প্রজন্মের মুসলিমদের জুড়ে দেওয়া হবে আগের প্রজন্মের সঙ্গে, অর্থাৎ সম্মানিত সাহাবীদের সঙ্গে। পরে যারা আসছে, তাদের জন্য এ বিরাট খুশির খবর। কুরআন এমন জায়গা একবারই করেনি। উবাই ইবন কা'ব (রাঃ) এ আয়াতকে ৫৯:১০ ও ৮:৭৫ আয়াতের পাশে রেখেছিলেন, সে দুটিতেও পরে আসা মুমিনদের কথা আছে। ঘটনাটি ৯:১০০ আয়াতের লেখায় বলা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Behind in Time, or in Rank",
          "bn": "পিছিয়ে সময়ে, না মর্যাদায়"
        },
        "p": [
          {
            "en": "Lamma yalhaqu bihim: they have not yet joined them. At-Tabari explains it as they have not come yet, and they will come, and he cites Ibn Zayd for the first half. Al-Qurtubi says they were not in the time of the first group and will come after them; al-Baghawi says much the same. On this reading the distance is one of years. The sentence speaks of people who are missing, and it already expects them.",
            "bn": "লাম্মা ইয়ালহাকূ বিহিম: তারা এখনো তাদের সঙ্গে মেলেনি। তাবারীর ব্যাখ্যায়, তারা এখনো আসেনি, তবে আসবে। প্রথম অংশটুকুর জন্য তিনি ইবন যায়দের কথা আনেন। কুরতুবী বলেন, তারা প্রথম দলের যুগে ছিল না, তাদের পরে আসবে। বাগাভীর কথাও প্রায় একই। এভাবে পড়লে দূরত্বটা বছরের। আয়াত এমন মানুষদের কথা বলছে যারা উপস্থিত নেই, অথচ তাদের আসার অপেক্ষা কথাটার ভেতরেই আছে।"
          },
          {
            "en": "There is another reading. Al-Baghawi records, under it is said, that they have not joined them in virtue and precedence, because the Followers do not reach the standing of the Companions. As-Sa'di mentions both, in virtue or in time, and says both meanings are sound. A latecomer can then hear two things in one phrase: you are counted in, and you do not stand where the first ones stood. The reflection on 62:4 gives as-Sa'di's words about that first company.",
            "bn": "আরেকটি ব্যাখ্যাও আছে। বাগাভী 'বলা হয়েছে' কথাটি দিয়ে জানান, তারা মেলেনি মর্যাদায় ও অগ্রগামিতায়, কারণ তাবেয়ীরা সাহাবীদের স্তরে পৌঁছান না। সা'দী দুটোই বলেন, মর্যাদায় অথবা সময়ে, আর তাঁর মতে দুটি অর্থই ঠিক। পরে আসা মানুষ তাহলে একই কথায় দুটো জিনিস শুনতে পায়। তাকে গোনায় ধরা হয়েছে, আবার প্রথম মানুষেরা যেখানে দাঁড়িয়েছিলেন, সে ঠিক সেখানে দাঁড়িয়ে নেই। সেই প্রথম দলটি নিয়ে সা'দীর কথা আছে ৬২:৪ আয়াতের লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "No Nation Holds the Deed",
          "bn": "এ কথা কোনো জাতির দলিল নয়"
        },
        "p": [
          {
            "en": "The report about Salman (RA) contains praise, and praise of a people is easily turned into a claim. What it praises is reaching faith, even if faith were as far away as the stars. It says men, or a man, from these, and not all of them, and it gives no one faith by descent. This is a reader's observation from the wording. No nation, movement or group today can read its own name into it, and nothing in it ranks one people above another.",
            "bn": "সালমান (রাঃ)-এর বর্ণনাটিতে প্রশংসা আছে। আর কোনো জাতির প্রশংসাকে দাবি বানিয়ে ফেলা খুব সহজ। এখানে প্রশংসা করা হয়েছে ঈমান পর্যন্ত পৌঁছানোর, ঈমান তারার মতো দূরে থাকলেও। বলা হয়েছে এদের মধ্য থেকে কিছু লোক বা একজন লোক, সবাই নয়। বংশের জোরে কেউ ঈমান পেয়ে যাবে, এমন কথাও নেই। এটুকু বর্ণনার শব্দ থেকে পাঠকের লক্ষ করা। আজকের কোনো জাতি, আন্দোলন বা দল এতে নিজের নাম বসাতে পারে না। এক জাতিকে আরেক জাতির উপরে রাখার কিছুও এতে নেই।"
          },
          {
            "en": "The verse and the report license nothing against any living person or community: not against Arabs, not against non-Arabs, and not against those who have not come to this faith. At-Tabari's reason guards this door as well, since he found no kind of people singled out in the others. Where the Qur'an does speak of who is most noble with Allah, in 49:13, it names the most mindful of Him, just after mentioning peoples and tribes.",
            "bn": "এ আয়াত আর এ বর্ণনা জীবিত কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। আরবদের বিরুদ্ধে নয়, অনারবদের বিরুদ্ধে নয়, যারা এই ঈমানে আসেনি তাদের বিরুদ্ধেও নয়। তাবারীর যুক্তিটাও এখানে পাহারা দেয়, কারণ 'অন্যদের' মধ্যে কোনো এক ধরনের মানুষকে আলাদা করা হয়েছে বলে তিনি পাননি। আল্লাহর কাছে কে বেশি সম্মানিত, কুরআন তা বলেছে ৪৯:১৩ আয়াতে। সেখানে জাতি ও গোত্রের কথার ঠিক পরেই এসেছে তার নাম, যে সবচেয়ে বেশি তাকওয়াবান।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer From the Same Root",
          "bn": "মিলিয়ে দেওয়ার দোয়া"
        },
        "p": [
          {
            "en": "The verb form yalhaqu, they join, comes in only one other verse of the Qur'an. In 3:170 those killed in the way of Allah are glad about the ones behind them who have not yet joined them, that no fear will be on them and they will not grieve. Its own reflection covers that verse. In both places some have gone ahead, others are still to come, and the ones still to come are not forgotten.",
            "bn": "ইয়ালহাকূ, অর্থাৎ 'তারা মেলে', এ রূপের ক্রিয়াটি কুরআনে আর মাত্র একটি আয়াতে আছে। ৩:১৭০ আয়াতে আল্লাহর পথে নিহতরা খুশি হন তাঁদের পেছনের মানুষদের নিয়ে, যারা এখনো তাঁদের সঙ্গে মেলেনি: তাদের কোনো ভয় নেই, তারা দুঃখও পাবে না। তার আলোচনা আছে সেই আয়াতের লেখায়। দুই জায়গাতেই কেউ আগে চলে গেছেন, কেউ এখনো আসার পথে। আর যারা আসার পথে, তাদের কেউ ভুলে যায়নি।"
          },
          {
            "en": "From the same root comes a prayer. Yusuf (AS) asks in 12:101, and Ibrahim (AS) in 26:83: join me with the righteous. In 52:21 Allah says He will join to the believers their offspring who followed them in faith. No commentary read here draws these verses together; the link is only in the shared root. Still, it offers something to do with this verse. Two prophets asked to be joined, and a person who comes late can borrow their words.",
            "bn": "একই ধাতু থেকে এসেছে একটি দোয়াও। ১২:১০১ আয়াতে ইউসুফ (আঃ) আর ২৬:৮৩ আয়াতে ইবরাহীম (আঃ) চান: আমাকে নেককারদের সঙ্গে মিলিয়ে দিন। ৫২:২১ আয়াতে আল্লাহ বলেন, মুমিনদের যে সন্তানেরা ঈমানে তাদের অনুসরণ করেছে, তিনি তাদেরও মুমিনদের সঙ্গে মিলিয়ে দেবেন। এখানে পড়া কোনো তাফসীর এই আয়াতগুলোকে একসঙ্গে আনেনি, মিলটা শুধু ধাতুর। তবু এ আয়াত পড়ে কী করা যায়, তার একটা পথ এতে মেলে। দুজন নবী মিলিয়ে দেওয়ার দোয়া করেছেন। দেরিতে আসা মানুষও তাঁদের কথাগুলো ধার নিতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Mighty Enough to Bring Them",
          "bn": "যিনি তাদের আনতে পারেন"
        },
        "p": [
          {
            "en": "The verse closes with two names. At-Tabari reads them as might in His retribution on those of them who disbelieve in Him, and wisdom in His management of His creation. Ibn Kathir finds might and wisdom in His law and His decree. The Muyassar says He prevails over everything and is wise in His words and His acts. The same pair closes 62:1, where the reflection treats it. Coming here, after people who have not yet arrived, it may also reassure: He can bring them, and He knows when.",
            "bn": "আয়াতটি শেষ হয় দুটি নাম দিয়ে। তাবারীর ব্যাখ্যায় পরাক্রম হলো তাদের মধ্যে যারা তাঁকে অস্বীকার করে তাদের শাস্তি দেওয়ায়, আর প্রজ্ঞা হলো তাঁর সৃষ্টির পরিচালনায়। ইবন কাসীর পরাক্রম ও প্রজ্ঞা দেখেন তাঁর শরীয়তে আর তাঁর তাকদীরে। মুয়াসসারের ভাষায়, তিনি সবকিছুর উপর বিজয়ী, কথায় ও কাজে প্রজ্ঞাময়। ৬২:১ আয়াতের শেষেও এই জোড়া নাম আছে, আলোচনাও সেখানকার লেখায় আছে। এখানে নাম দুটি এসেছে এমন মানুষদের কথার পরে, যারা এখনো পৌঁছায়নি। তাই এতে ভরসাও মেলে: তিনি তাদের আনতে পারেন, আর কখন আনবেন তা-ও জানেন।"
          },
          {
            "en": "That leaves the reader, who has come late. Someone taught my teacher, and someone taught theirs, and al-Qurtubi's remark runs all the way up that line to the Prophet ﷺ. Have I taken in what was sent for me, or only inherited its name? When a person from another people or another past sits down beside me to learn, do I move over? And what am I passing down the line, to those who have not yet joined us?",
            "bn": "বাকি থাকে পাঠক, যে দেরিতে এসেছে। আমার উস্তাদকে কেউ শিখিয়েছেন, তাঁর উস্তাদকেও কেউ শিখিয়েছেন। কুরতুবীর কথাটা এই সারি ধরে উঠতে উঠতে নবী ﷺ পর্যন্ত পৌঁছায়। যা আমার জন্য পাঠানো হয়েছিল, তা কি আমি সত্যিই নিয়েছি, নাকি শুধু নামটা উত্তরাধিকারে পেয়েছি? অন্য জাতির, অন্য অতীতের কোনো মানুষ শিখতে এসে আমার পাশে বসলে আমি কি একটু সরে জায়গা দিই? আর যারা এখনো আমাদের সঙ্গে মেলেনি, এই সারি ধরে তাদের দিকে আমি কী পাঠাচ্ছি?"
          }
        ]
      }
    ]
  },
  "62:4": {
    "sections": [
      {
        "h": {
          "en": "Ten Words, One Pointing Word",
          "bn": "দশ শব্দ, একটি ইশারা"
        },
        "p": [
          {
            "en": "Dhalika fadlu llahi yu'tihi man yasha'u wa-llahu dhu l-fadli l-'azim: that is the bounty of Allah, which He gives to whom He wills, and Allah is the possessor of great bounty. The verse is ten Arabic words in two short statements, and the word fadl, bounty, stands in both. The first statement opens by pointing backwards. Something has just been described, and the verse says of it only this: it is Allah's, it is a gift, and He chooses who receives it.",
            "bn": "যালিকা ফাদলুল্লাহি ইউ'তীহি মাই ইয়াশাউ, ওয়াল্লাহু যুল ফাদলিল আযীম: এ আল্লাহর অনুগ্রহ, তিনি যাকে ইচ্ছা তা দেন, আর আল্লাহ মহা অনুগ্রহের মালিক। আরবিতে দশটি শব্দ, ছোট ছোট দুটি বাক্য, আর দুটিতেই আছে ফাদল শব্দটি, যার অর্থ অনুগ্রহ। প্রথম বাক্য শুরুই হয় পেছনের দিকে আঙুল তুলে। একটু আগে কিছু একটা বলা হয়েছে। আয়াত তার সম্পর্কে শুধু এটুকু জানায়: তা আল্লাহর, তা দান, আর কে পাবে তা ঠিক করেন তিনিই।"
          },
          {
            "en": "What has just been described is the sending of a Messenger among the unlettered (62:2) and its reach to others who had not yet joined them (62:3). The reflection on 62:2 covers that sending. None of the commentaries read here reports an occasion of revelation for 62:4. They spend their few lines mostly on one question: what does the word that point to?",
            "bn": "একটু আগে বলা হয়েছে নিরক্ষরদের মাঝে রাসূল পাঠানোর কথা (৬২:২), আর যারা তখনো তাদের সঙ্গে মেলেনি, তাদের পর্যন্ত সেই রিসালাত পৌঁছানোর কথা (৬২:৩)। রাসূল পাঠানোর আলোচনা ৬২:২ আয়াতের লেখায় আছে। এখানে পড়া কোনো তাফসীর ৬২:৪ নাযিলের আলাদা কোনো উপলক্ষ জানায় না। তাদের অল্প কয়েক লাইনের বেশির ভাগই একটা প্রশ্ন নিয়ে: 'এ' বলে কোন জিনিসটা বোঝানো হলো?"
          }
        ]
      },
      {
        "h": {
          "en": "The Messenger Himself as Gift",
          "bn": "রাসূল ﷺ নিজেই যখন উপহার"
        },
        "p": [
          {
            "en": "Ibn Kathir answers with what the passage has just told. The bounty, he says, is the great prophethood that Allah gave to Muhammad ﷺ, and what He singled out his community with by sending him to them. It is one event seen from two sides: the man who was given prophethood, and the people to whom he was sent. It is a gift to both, and the verse credits it to neither of them.",
            "bn": "ইবন কাসীর উত্তর খোঁজেন ঠিক আগের কথাতেই। তাঁর মতে এই অনুগ্রহ হলো সেই মহান নবুওয়াত, যা আল্লাহ মুহাম্মাদ ﷺ-কে দিয়েছেন। সেই সঙ্গে তাঁকে পাঠিয়ে তাঁর উম্মতকে যে বিশেষ মর্যাদা দিয়েছেন, সেটাও। ঘটনা একটাই, তবে দেখা যায় দুই দিক থেকে: যাঁকে নবুওয়াত দেওয়া হলো, আর যাদের কাছে তাঁকে পাঠানো হলো। দুই পক্ষই উপহার পেয়েছে, অথচ আয়াত এর কৃতিত্ব দুই পক্ষের কাউকেই দেয় না।"
          },
          {
            "en": "The Muyassar writes the reach of the gift into its paraphrase: that sending of the Messenger ﷺ, in the community of the Arabs and others, is a bounty from Allah, which He gives to whom He wills of His servants. On this reading the it in He gives it is the sending itself. A people who had no Book found a teacher standing among them, and the verse calls it bounty, not wage.",
            "bn": "উপহারটা কত দূর পৌঁছেছে, মুয়াসসার তা নিজের ভাষ্যেই লিখে দেয়: আরব জাতি ও অন্যদের মাঝে রাসূল ﷺ-কে এই যে পাঠানো, এ আল্লাহর পক্ষ থেকে অনুগ্রহ, তিনি তাঁর বান্দাদের মধ্যে যাকে ইচ্ছা তা দেন। এভাবে পড়লে 'তিনি তা দেন' কথার 'তা' হলো রাসূল পাঠানোর ঘটনাটাই। যাদের কোনো কিতাব ছিল না, তারা হঠাৎ দেখল তাদের মাঝেই একজন শিক্ষক দাঁড়িয়ে আছেন। আয়াত এর নাম দিয়েছে অনুগ্রহ, পারিশ্রমিক নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "In One Word, the Religion",
          "bn": "এক শব্দে উত্তর: দ্বীন"
        },
        "p": [
          {
            "en": "At-Tabari carries a single report on the first statement, with a chain running through 'Ikrimah to Ibn 'Abbas (RA), and its answer is one word long: the bounty is the religion. Al-Baghawi says nearly the same: Islam and guidance. The gift here is not only the sending of the Prophet ﷺ but what he was sent with, the part that stays with a person who never saw him.",
            "bn": "প্রথম বাক্যটি নিয়ে তাবারী একটিই বর্ণনা আনেন। সূত্রটি ইকরিমা হয়ে ইবন আব্বাস (রাঃ) পর্যন্ত পৌঁছেছে, আর উত্তরটা এক শব্দের: অনুগ্রহ মানে দ্বীন। বাগাভীর কথাও প্রায় তা-ই: ইসলাম ও হিদায়াত। উপহার তাহলে শুধু নবী ﷺ-কে পাঠানো নয়, তিনি যা নিয়ে এসেছেন সেটাও। যে মানুষ তাঁকে কখনো দেখেনি, তার কাছেও এই অংশটুকু থেকে যায়।"
          },
          {
            "en": "Al-Qurtubi opens with a word of Ibn 'Abbas (RA): the bounty is in that Allah joined the non-Arabs to Quraysh. That ties it to the verse just before. Next come the words meaning Islam, and after them, al-Kalbi said this. Either al-Kalbi is passing on the view of Ibn 'Abbas, or Islam is al-Kalbi's own answer. Al-Qurtubi does not say which, and he passes no judgement on the report, so the credit is left open here too.",
            "bn": "কুরতুবী শুরু করেন ইবন আব্বাস (রাঃ)-এর একটি কথা দিয়ে: আল্লাহ অনারবদের কুরাইশের সঙ্গে মিলিয়ে দিয়েছেন, অনুগ্রহটা সেখানেই। এতে কথাটা জুড়ে যায় ঠিক আগের আয়াতের সঙ্গে। এরপর আছে 'অর্থাৎ ইসলাম', আর তার পরে 'কথাটি কালবী বলেছেন'। হয় কালবী ইবন আব্বাসের মতটিই পৌঁছে দিচ্ছেন, নয়তো 'ইসলাম' উত্তরটি কালবীর নিজের। কোনটি ঠিক, কুরতুবী তা বলেননি। বর্ণনাটি নিয়ে কোনো রায়ও দেননি। তাই কথাটা কার, এখানেও তা খোলা রাখা হলো।"
          },
          {
            "en": "This needs careful hearing. To say that some were joined to others in Islam does not rank Arab above non-Arab, or the reverse, and the verse licenses nothing against any living person or community. The passage names a people who received first and others who would come later, and this verse gives both the same explanation: the bounty of Allah. A gift explained only by the Giver's will leaves nobody a lineage to boast of, and nobody an ancestry to be ashamed of. That is a reader's inference from the wording, not a commentator's statement.",
            "bn": "কথাটা সাবধানে শোনা দরকার। ইসলামে কিছু মানুষকে অন্যদের সঙ্গে মিলিয়ে দেওয়া হয়েছে মানে এই নয় যে আরব অনারবের চেয়ে বড়, কিংবা অনারব আরবের চেয়ে। জীবিত কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতিও দেয় না। এখানে এক দল আগে পেয়েছে, আরেক দল পরে আসবে। আর দুই দলের বেলাতেই আয়াতের ব্যাখ্যা এক: আল্লাহর অনুগ্রহ। যে উপহারের কারণ কেবল দাতার ইচ্ছা, তা পেয়ে কারও বংশ নিয়ে গর্ব করার কিছু থাকে না, পূর্বপুরুষ নিয়ে লজ্জা পাওয়ারও কিছু থাকে না। এটা আয়াতের শব্দ থেকে পাঠকের বোঝা, কোনো তাফসীরকারের উক্তি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Revelation, Wealth, Willing Hearts",
          "bn": "ওহী, সম্পদ আর অনুগত মন"
        },
        "p": [
          {
            "en": "Al-Qurtubi lists more answers than anyone else read here. Muqatil said the bounty is revelation and prophethood, which stands near Ibn Kathir's reading. Another view, which al-Qurtubi calls the sense of Abu Salih's words, is that it is wealth spent in obedience. The last, given without a name, is people's yielding to affirm the Prophet ﷺ, their entering his religion and their supporting him. He ends with Allah knows best, and prefers none of them.",
            "bn": "এখানে পড়া তাফসীরগুলোর মধ্যে সবচেয়ে বেশি উত্তর জড়ো করেছেন কুরতুবী। মুকাতিল বলেছেন, এই অনুগ্রহ হলো ওহী ও নবুওয়াত। কথাটা ইবন কাসীরের ব্যাখ্যার কাছাকাছি। আরেকটি মত, কুরতুবীর ভাষায় যা আবু সালিহের কথার মর্ম: এ হলো সেই সম্পদ, যা আল্লাহর আনুগত্যে খরচ হয়। শেষ মতটি তিনি আনেন কারও নাম না নিয়ে: মানুষ যে নবী ﷺ-কে সত্য বলে মেনে নিল, তাঁর দ্বীনে ঢুকল, তাঁকে সাহায্য করল, সেটাই অনুগ্রহ। তিনি শেষ করেন 'আল্লাহই ভালো জানেন' বলে, কোনোটিকে এগিয়ে রাখেন না।"
          },
          {
            "en": "Set side by side, the answers can look like one gift followed along its road: revelation comes to the Prophet ﷺ, he is sent to a people, the religion reaches them, hearts yield to it, and hands spend in obedience. No commentator read here draws that line, and the views should not be melted into one, since each names something different. This article prefers none of them. Whatever that points to, the verse says it is from Allah, and whoever has it was given it.",
            "bn": "পাশাপাশি রাখলে মনে হয়, উত্তরগুলো যেন একই উপহারের পথ ধরে হাঁটছে। ওহী এলো নবী ﷺ-এর কাছে। তাঁকে পাঠানো হলো মানুষের কাছে। দ্বীন তাদের কাছে পৌঁছাল, মন তা মেনে নিল, তারপর হাত খুলে গেল আল্লাহর আনুগত্যে খরচ করতে। এখানে পড়া কোনো তাফসীরকার অবশ্য এভাবে রেখা টানেননি। মতগুলোকে গুলিয়ে এক করে ফেলাও ঠিক নয়, কারণ প্রতিটি আলাদা জিনিসের নাম নেয়। এই লেখাও কোনোটিকে এগিয়ে রাখে না। 'এ' বলে যা-ই বোঝানো হোক, আয়াত বলে তা আল্লাহর কাছ থেকে, আর যার কাছে আছে, তাকে তা দেওয়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Complaint Met With These Words",
          "bn": "অভিযোগের জবাবে এই কথাই"
        },
        "p": [
          {
            "en": "Under the view about wealth, al-Qurtubi brings a report that Muslim records in his Sahih (595), from Abu Salih from Abu Hurayrah (RA). Poor emigrants told the Prophet ﷺ that the wealthy prayed and fasted as they did, and also gave charity and freed slaves. He taught them words of remembrance to say after each prayer. The rest is told by Abu Salih: the poor came back saying the wealthy had heard and done the same, and the Prophet ﷺ answered with the first statement of this verse. Muslim notes another route that folds this part into Abu Hurayrah's own report. The reflection on 50:40 quotes that answer.",
            "bn": "সম্পদের মতটির সঙ্গে কুরতুবী একটি হাদিস আনেন। মুসলিম তা তাঁর সহীহ গ্রন্থে (৫৯৫) সংকলন করেছেন আবু সালিহের সূত্রে, আবু হুরায়রা (রাঃ) থেকে। গরিব মুহাজিররা নবী ﷺ-কে জানালেন, ধনীরা তাঁদের মতোই নামাজ-রোজা করেন, তার উপর দান করেন, দাসও মুক্ত করেন। তিনি তাঁদের শেখালেন প্রতি নামাজের পরে পড়ার কিছু জিকির। বাকিটুকু আবু সালিহের বলা: গরিবেরা ফিরে এসে জানালেন, ধনীরাও শুনে একই কাজ শুরু করেছেন, আর নবী ﷺ জবাব দিলেন এই আয়াতের প্রথম বাক্যটি দিয়ে। মুসলিম আরেকটি সূত্রের কথাও জানান, যেখানে এই অংশটুকু আবু হুরায়রা (রাঃ)-এর বর্ণনার ভেতরেই মিলিয়ে দেওয়া হয়েছে। জবাবটি ৫০:৪০ আয়াতের লেখায় উদ্ধৃত আছে।"
          },
          {
            "en": "The report does not explain the verse; it shows its words in use. The poor in it are not blamed for coming. They wanted a way to do more good, and they were given one. Nor are the wealthy praised for having money. What was said of them is that they gave and freed, and then they took up the same remembrance. The view itself says wealth spent in obedience, and wealth held back is no part of it.",
            "bn": "হাদিসটি আয়াতের ব্যাখ্যা দেয় না, আয়াতের কথাগুলো কোথায় কাজে লেগেছে সেটা দেখায়। গরিব সাহাবিরা এসেছিলেন বলে এখানে তাঁদের দোষ ধরা হয়নি। তাঁরা আরও নেকি করার পথ চেয়েছিলেন, পথ পেয়েছেনও। আবার টাকা আছে বলে ধনীদেরও প্রশংসা করা হয়নি। তাঁদের সম্পর্কে বলা হয়েছে, তাঁরা দান করেন, দাস মুক্ত করেন। পরে তাঁরা একই জিকিরও ধরলেন। মতটির ভাষাই হলো, যে সম্পদ আনুগত্যে খরচ হয়। যে সম্পদ আটকে রাখা হয়, তার কথা এখানে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is Meant by 'Whom'",
          "bn": "'যাকে ইচ্ছা' বলতে কাকে"
        },
        "p": [
          {
            "en": "Man yasha', whom He wills, shows a different face under each reading, though no commentary read here sets it out this way. If the bounty is prophethood, the receiver is Muhammad ﷺ. If it is his being sent, it is the community he was sent to. If it is Islam, it is everyone guided to it; and if it is wealth spent in obedience, it is the person whose hand was opened to give. The verse supplies no list and no name.",
            "bn": "মাই ইয়াশা, অর্থাৎ যাকে তিনি ইচ্ছা করেন। একেক ব্যাখ্যায় এই 'যাকে'-র চেহারা একেক রকম, যদিও এখানে পড়া কোনো তাফসীর এভাবে সাজিয়ে বলেনি। অনুগ্রহ যদি নবুওয়াত হয়, তবে তিনি মুহাম্মাদ ﷺ। যদি হয় তাঁকে পাঠানো, তবে সেই উম্মত, যাদের কাছে তিনি এলেন। যদি হয় ইসলাম, তবে হিদায়াত পাওয়া প্রত্যেক মানুষ। আর যদি হয় আনুগত্যে খরচ করা সম্পদ, তবে সেই মানুষ, দেওয়ার জন্য যার হাত খুলে দেওয়া হয়েছে। আয়াত কোনো তালিকা দেয় না, কারও নামও নেয় না।"
          },
          {
            "en": "57:21 ends with this whole verse, word for word, after telling people to race toward forgiveness and a Garden prepared for those who believed. 5:54 has the first statement, after describing people whom Allah loves and who love Him, and who strive in His way. So the Qur'an can command the race, and still call the outcome a gift. The effort is asked for, and it does not turn the gift into a debt. Resenting what another was given is treated at 3:73, 4:54, 4:55 and 40:56.",
            "bn": "৫৭:২১ আয়াতের শেষে এই পুরো আয়াতটিই আছে, হুবহু একই শব্দে। তার আগে মানুষকে বলা হয়েছে ক্ষমা আর জান্নাতের দিকে ছুটতে, যে জান্নাত ঈমানদারদের জন্য তৈরি। ৫:৫৪ আয়াতে আছে প্রথম বাক্যটি। তার আগে আছে এমন মানুষদের কথা, যাদের আল্লাহ ভালোবাসেন, যারা আল্লাহকে ভালোবাসে এবং তাঁর পথে চেষ্টা করে। কুরআন তাহলে দৌড়াতেও বলে, আবার ফলটাকে উপহারও বলে। চেষ্টা চাওয়া হয়েছে ঠিকই, তবে চেষ্টা করলেই উপহারটা পাওনা হয়ে যায় না। অন্যের পাওয়া দেখে মন পোড়ার আলোচনা আছে ৩:৭৩, ৪:৫৪ ও ৪:৫৫, আর ৪০:৫৬ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Who Saw Him, Those After",
          "bn": "যারা দেখেছেন, যারা পরে এসেছেন"
        },
        "p": [
          {
            "en": "As-Sa'di looks at the first receivers. Those among whom Allah sent His Messenger, who saw him and met his call at first hand, gained distinctions and virtues in which no one can catch up with them. He ties this to the might and wisdom named at the end of 62:3. Allah did not leave His servants neglected and without purpose; He sent messengers among them, commanded them and forbade them, and that is from His great bounty. On his reading, being told what to do is itself part of the gift.",
            "bn": "সা'দীর নজর যায় প্রথম দিকের মানুষদের দিকে। যাদের মাঝে আল্লাহ তাঁর রাসূলকে পাঠিয়েছেন, যারা তাঁকে দেখেছেন, তাঁর দাওয়াত সরাসরি পেয়েছেন, তাঁরা এমন বৈশিষ্ট্য ও ফজিলত পেয়েছেন, যাতে আর কেউ তাঁদের নাগাল পাবে না। একে তিনি জোড়েন ৬২:৩ আয়াতের শেষে বলা পরাক্রম ও হিকমতের সঙ্গে। আল্লাহ তাঁর বান্দাদের অবহেলায়, উদ্দেশ্যহীন ছেড়ে দেননি। তাদের মাঝে রাসূল পাঠিয়েছেন, আদেশ করেছেন, নিষেধ করেছেন। এ-ও তাঁর মহা অনুগ্রহেরই অংশ। সা'দীর কথা মানলে, কী করতে হবে তা জানিয়ে দেওয়াটাও উপহারের ভেতরেই পড়ে।"
          },
          {
            "en": "Ma'arif al-Qur'an, commenting on 62:3 and 62:4 together, turns to those who came later. The others in 62:3 are all the Muslims who will enter Islam until the Last Hour, and their being joined to the first generation is, it says, great good news for those who follow. The first believers have a nearness nobody after them can reach, and the later ones have not been left outside. The report it brings about faith and the Pleiades belongs to 62:3.",
            "bn": "মাআরিফুল কুরআন ৬২:৩ ও ৬২:৪ একসঙ্গে ব্যাখ্যা করতে গিয়ে পরের মানুষদের কথা বলে। ৬২:৩ আয়াতের 'অন্যরা' হলো কিয়ামত পর্যন্ত যত মানুষ ইসলামে আসবে, সবাই। প্রথম প্রজন্মের সঙ্গে তাদের জুড়ে দেওয়া হয়েছে, আর এই তাফসীরের ভাষায় পরের প্রজন্মের জন্য এ বিরাট সুসংবাদ। প্রথম যুগের মুমিনরা যে নৈকট্য পেয়েছেন, পরে আর কেউ তা পাবে না। আবার পরের লোকদেরও বাইরে ফেলে রাখা হয়নি। ঈমান ও সুরাইয়া নক্ষত্র নিয়ে যে বর্ণনা এতে আছে, সেটি ৬২:৩ আয়াতের আলোচনার অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Beside It, Every Bounty Is Small",
          "bn": "এর পাশে সব অনুগ্রহই ছোট"
        },
        "p": [
          {
            "en": "Wa-llahu dhu l-fadli l-'azim: and Allah is the possessor of great bounty. At-Tabari explains its breadth first. Allah is bountiful to His servants, the doer of good among them and the doer of evil, those among whom the Messenger was sent and others besides. Then he explains its size: it is so great that the bounty of everyone who has any is little beside it. After whom He wills comes a bounty that already reaches every servant in some way.",
            "bn": "ওয়াল্লাহু যুল ফাদলিল আযীম: আর আল্লাহ মহা অনুগ্রহের মালিক। তাবারী আগে বলেন এর বিস্তারের কথা। আল্লাহ তাঁর সব বান্দার উপর অনুগ্রহ করেন, যে ভালো করে তার উপর, যে মন্দ করে তার উপরও। রাসূলকে যাদের মাঝে পাঠানো হয়েছে তাদের উপর, অন্যদের উপরও। তারপর বলেন এর বিশালতার কথা: এ এত বড় যে, যার যত অনুগ্রহই থাকুক, এর পাশে তা সামান্য। 'যাকে ইচ্ছা' বলার পরেই আসে এমন অনুগ্রহের কথা, যা কোনো না কোনোভাবে প্রতিটি বান্দার কাছে আগেই পৌঁছে গেছে।"
          },
          {
            "en": "The Muyassar stresses who owns it: He alone is the possessor of kindness and abundant giving. The same closing words end six verses of the Qur'an: 2:105, 3:74, 8:29, 57:21, 57:29 and this one. What stands before them varies. It may be His choosing for His mercy, the wiping away of misdeeds, a Garden, or the bounty that is in His hand.",
            "bn": "মালিক কে, মুয়াসসার জোর দেয় সেখানে: একমাত্র তিনিই ইহসান ও অঢেল দানের মালিক। ঠিক এই শেষ কথাগুলো দিয়ে কুরআনের ছয়টি আয়াত শেষ হয়েছে: ২:১০৫, ৩:৭৪, ৮:২৯, ৫৭:২১, ৫৭:২৯ আর এই আয়াত। আগের কথাগুলো একেক জায়গায় একেক রকম। কোথাও রহমতের জন্য তাঁর বেছে নেওয়া, কোথাও গুনাহ মুছে দেওয়া, কোথাও জান্নাত, কোথাও তাঁর হাতে থাকা অনুগ্রহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Greater Than Health and Income",
          "bn": "সুস্থতা ও রিযিকেরও উপরে"
        },
        "p": [
          {
            "en": "As-Sa'di then weighs this gift against the ones people usually count. It is better, he writes, than Allah's favour to them of sound bodies, ample provision and the other blessings of this world. No blessing is greater than the religion, which is the substance of success and everlasting happiness. He does not belittle health or income; he calls them blessings too. He puts them in order, and many of us, asked to write our own list, would put it the other way round.",
            "bn": "মানুষ সাধারণত যেসব নিয়ামত গোনে, সা'দী এবার সেগুলোর পাশে এই উপহারকে রাখেন। তিনি লেখেন, শরীরের সুস্থতা, রিযিকের প্রশস্ততা আর দুনিয়ার অন্য সব নিয়ামতের চেয়ে এ উত্তম। দ্বীনের চেয়ে বড় কোনো নিয়ামত নেই, কারণ সফলতা আর চিরস্থায়ী সুখের মূল উপাদান এটাই। সুস্থতা বা আয়-রোজগারকে তিনি ছোট করেননি, সেগুলোকেও নিয়ামতই বলেছেন। তিনি শুধু ক্রমটা ঠিক করে দিয়েছেন। নিজের তালিকা লিখতে বসলে আমাদের অনেকেই হয়তো ক্রমটা উল্টো করে লিখতাম।"
          },
          {
            "en": "Six verses later the surah uses the word again: once the prayer is over, seek from the bounty of Allah (62:10), which many commentators there take as provision. When I last thanked Allah, did I mention the religion, or only the provision? And when someone new to this faith stands beside me in prayer, do I see a guest in my house, or a person given what I was given?",
            "bn": "ছয়টি আয়াত পরে সূরাটি শব্দটা আবার ব্যবহার করে: নামাজ শেষ হলে আল্লাহর অনুগ্রহ খোঁজো (৬২:১০)। সেখানে অনেক তাফসীরকার এর অর্থ করেছেন রিযিক। শেষবার যখন আল্লাহর শোকর করেছি, দ্বীনের কথা কি বলেছিলাম, নাকি শুধু রিযিকের? আর দ্বীনে নতুন আসা কেউ যখন নামাজে আমার পাশে দাঁড়ায়, আমি কি তাকে নিজের ঘরের মেহমান ভাবি, নাকি এমন একজন, যে আমার মতোই একই উপহার পেয়েছে?"
          }
        ]
      }
    ]
  },
  "62:5": {
    "sections": [
      {
        "h": {
          "en": "A Load It Cannot Read",
          "bn": "যে বোঝা পড়া যায় না"
        },
        "p": [
          {
            "en": "Mathalu-lladhina hummilu-t-tawrata thumma lam yahmiluha ka-mathali-l-himari yahmilu asfara: the likeness of those who were entrusted with the Torah and then did not carry it is that of a donkey carrying volumes. The verse sets one picture beside another and leaves the reader to see the match. A beast walks under a load of large books; it feels their weight and knows nothing of what they say. Then comes the judgement: wretched is the likeness of the people who denied the signs of Allah, and Allah does not guide the wrongdoing people.",
            "bn": "মাসালুল্লাযীনা হুম্মিলুত তাওরাতা সুম্মা লাম ইয়াহমিলূহা কামাসালিল হিমারি ইয়াহমিলু আসফারা: যাদের উপর তাওরাতের ভার দেওয়া হয়েছিল, তারপর তারা তা বহন করেনি, তাদের দৃষ্টান্ত সেই গাধার মতো, যে বড় বড় কিতাব বয়ে বেড়ায়। আয়াতটি একটা ছবির পাশে আরেকটা ছবি রাখে, মিলটা খুঁজে নেওয়ার ভার পাঠকের। একটা জন্তু ভারী কিতাবের বোঝা নিয়ে হাঁটছে। ওজনটা সে টের পায়, কিন্তু কিতাবে কী আছে কিছুই জানে না। এরপর আসে রায়: যারা আল্লাহর আয়াতকে মিথ্যা বলেছে, সেই সম্প্রদায়ের দৃষ্টান্ত কতই না নিকৃষ্ট! আর আল্লাহ যালিম সম্প্রদায়কে হিদায়াত দেন না।"
          },
          {
            "en": "As-Sa'di reads the verse against what came just before it. Allah had recounted His favour on this community, the unlettered people among whom the unlettered Prophet ﷺ was raised, and the distinctions that set them ahead even of the People of the Book, who claimed to be the learned scholars and rabbis. He then mentions, as-Sa'di says, those whom He made carry the Torah and commanded to learn it and act on what is in it, and who did not carry it. They have no merit in it at all. The contrast is between a people who were taught and a people who held a Book without using it.",
            "bn": "সা'দী আয়াতটি পড়েন ঠিক আগের আয়াতগুলোর আলোয়। আল্লাহ এই উম্মতের উপর তাঁর অনুগ্রহের কথা বলেছিলেন। এরা সেই নিরক্ষর জাতি, যাদের মাঝে নিরক্ষর নবী ﷺ-কে পাঠানো হয়েছে। তাদের এমন সব বৈশিষ্ট্য দেওয়া হয়েছে, যাতে তারা আহলে কিতাবকেও ছাড়িয়ে গেছে, অথচ আহলে কিতাবের দাবি ছিল তারাই আলেম, তারাই রাব্বানী পণ্ডিত। সা'দী বলেন, এরপর আল্লাহ উল্লেখ করেন তাদের, যাদের তিনি তাওরাত বহন করতে দিয়েছিলেন, তা শিখতে আর তার উপর আমল করতে হুকুম দিয়েছিলেন, অথচ তারা তা বহন করেনি। এতে তাদের কোনো ফজিলত নেই। তুলনাটা তাই এক দিকে শিক্ষা পাওয়া এক জাতি, অন্য দিকে কিতাব হাতে রেখেও কাজে না লাগানো এক জাতি।"
          }
        ]
      },
      {
        "h": {
          "en": "Laid On, Then Not Lifted",
          "bn": "চাপানো হলো, তোলা হলো না"
        },
        "p": [
          {
            "en": "The verse uses the verb of carrying twice. Hummilu is passive: the Torah was laid on them. Lam yahmiluha is active and negated: they did not carry it. Al-Qurtubi explains hummilu as were charged with acting on it, and attributes this to Ibn 'Abbas. Al-Baghawi has were charged with upholding it and acting on what is in it, and the Muyassar were charged with acting on the Torah. At-Tabari phrases it the same way: they were made to carry the duty of acting on it. Ma'arif al-Qur'an translates accordingly: those ordered to bear the responsibility of acting on the Torah.",
            "bn": "আয়াতে বহন করার ক্রিয়া এসেছে দুবার। হুম্মিলূ কর্মবাচ্য: তাওরাত তাদের উপর চাপানো হয়েছিল। লাম ইয়াহমিলূহা কর্তৃবাচ্য, তবে না-বোধক: তারা তা বহন করেনি। কুরতুবী হুম্মিলূ-র অর্থ করেন, তাদের উপর এর উপর আমল করার দায়িত্ব দেওয়া হয়েছিল, আর ব্যাখ্যাটি ইবন আব্বাস (রাঃ)-এর বলে উল্লেখ করেন। বাগাভী বলেন, তাদের দায়িত্ব দেওয়া হয়েছিল তা কায়েম রাখার আর তাতে যা আছে তার উপর আমল করার। মুয়াসসারও বলে, তাওরাতের উপর আমলের দায়িত্ব তাদের দেওয়া হয়েছিল। তাবারীর ভাষাও একই: তার উপর আমল করার ভার তাদের দেওয়া হয়েছিল। মাআরিফুল কুরআনের অনুবাদেও তাই: যাদের তাওরাতের উপর আমলের দায়িত্ব বহন করতে আদেশ করা হয়েছিল।"
          },
          {
            "en": "Al-Qurtubi adds a second derivation from al-Jurjani: hummilu comes from hamala in the sense of kafala, standing surety, so that they guaranteed the rulings of the Torah. On either account the first carrying is a trust accepted, and the second is the trust left unfulfilled. What they lacked was not possession. Al-Qurtubi notes that the Torah was in their hands. The verse separates holding a Book from carrying it, and only the second is what it asks of those to whom a Book is given.",
            "bn": "কুরতুবী জুরজানী থেকে আরেকটি উৎপত্তির কথাও আনেন। তাঁর মতে হুম্মিলূ এসেছে হামালা থেকে, যার অর্থ কাফালা বা জামিন হওয়া। অর্থাৎ তারা তাওরাতের বিধানগুলোর জামিন হয়েছিল। যেভাবেই ধরা হোক, প্রথম বহন হলো একটি আমানত গ্রহণ করা, আর দ্বিতীয়টি সেই আমানত পূরণ না করা। তাদের ঘাটতি কিতাব হাতে না থাকার নয়। কুরতুবী নিজেই বলেন, তাওরাত তখন তাদের হাতেই ছিল। আয়াতটি কিতাব হাতে রাখা আর কিতাব বহন করাকে আলাদা করে দেয়। যাদের কিতাব দেওয়া হয়, তাদের কাছে চাওয়া হয় দ্বিতীয়টাই।"
          }
        ]
      },
      {
        "h": {
          "en": "What Went Uncarried",
          "bn": "যা বহন করা হয়নি"
        },
        "p": [
          {
            "en": "What exactly did they fail to carry? The first answer is action. Al-Qurtubi glosses lam yahmiluha as they did not act on it, and likens them, with the Torah in their hands and no practice of it, to a donkey carrying books that gains nothing from them except the weight of the load. Al-Baghawi says they did not act on what is in it and did not render it its due. The Muyassar keeps to the same words: they did not act on it.",
            "bn": "ঠিক কী তারা বহন করেনি? প্রথম উত্তর: আমল। কুরতুবী লাম ইয়াহমিলূহা-র অর্থ করেন, তারা তার উপর আমল করেনি। তাওরাত হাতে, অথচ তার উপর আমল নেই, এই অবস্থাকে তিনি তুলনা করেন কিতাববাহী সেই গাধার সঙ্গে, যার ভাগে বোঝার ভার ছাড়া আর কোনো লাভ জোটে না। বাগাভী বলেন, তাতে যা আছে তার উপর তারা আমল করেনি, আর তার হকও আদায় করেনি। মুয়াসসারও একই কথায় থামে: তারা তার উপর আমল করেনি।"
          },
          {
            "en": "A second answer names what the neglected part chiefly was. At-Tabari says they did not act on what is in it and denied Muhammad ﷺ, though they had been commanded in it to believe in him, follow him and affirm him; the Torah, he says, contained a clear account of his matter. As-Sa'di calls the command to follow Muhammad ﷺ, with the glad tidings of him and belief in the Qur'an he brought, the greatest and weightiest thing in it, and asks what such people gained from the Torah except loss and a proof established against them.",
            "bn": "দ্বিতীয় উত্তর জানায়, অবহেলিত অংশটা মূলত কী ছিল। তাবারী বলেন, তাতে যা আছে তার উপর তারা আমল করেনি, আর মুহাম্মাদ ﷺ-কে মিথ্যা বলেছে, অথচ তাওরাতেই তাদের হুকুম দেওয়া হয়েছিল তাঁর উপর ঈমান আনতে, তাঁকে অনুসরণ করতে, তাঁকে সত্য বলে মানতে। তাবারীর ভাষায়, তাওরাতে তাঁর বিষয়ের স্পষ্ট বর্ণনা ছিল। সা'দীর মতে তাওরাতের সবচেয়ে বড় ও সবচেয়ে গুরুত্বপূর্ণ হুকুম ছিল মুহাম্মাদ ﷺ-এর অনুসরণ, তাঁর আগমনের সুসংবাদ, আর তাঁর আনা কুরআনের উপর ঈমান। তিনি প্রশ্ন রাখেন, এমন লোকেরা তাওরাত থেকে ব্যর্থতা, ক্ষতি আর নিজেদের বিরুদ্ধে প্রমাণ দাঁড় হওয়া ছাড়া আর কী পেল?"
          },
          {
            "en": "Ibn Kathir adds understanding: they kept its words in memory but did not grasp them or act on what they required; rather they explained them away, distorted and altered them. The commentators also differ on who is meant. At-Tabari says those given the Torah from among the Jews and the Christians, and as-Sa'di says the Jews and likewise the Christians. Ibn Kathir, al-Qurtubi, al-Baghawi and the Muyassar speak of the Jews. All of them begin from the same failure to act, and differ on how far its reach extends.",
            "bn": "ইবন কাসীর যোগ করেন বোঝার কথা: তারা শব্দগুলো মুখস্থ রেখেছিল, কিন্তু তা বোঝেনি, আর তার দাবি অনুযায়ী আমলও করেনি। বরং অপব্যাখ্যা করেছে, বিকৃত করেছে, বদলে দিয়েছে। কাদের কথা বলা হচ্ছে, তা নিয়েও তাফসীরকারদের মধ্যে পার্থক্য আছে। তাবারী বলেন, ইয়াহুদি ও খ্রিস্টানদের মধ্যে যাদের তাওরাত দেওয়া হয়েছিল। সা'দী বলেন ইয়াহুদিরা, আর একইভাবে খ্রিস্টানরাও। ইবন কাসীর, কুরতুবী, বাগাভী ও মুয়াসসার ইয়াহুদিদের কথা বলেন। সবাই শুরু করেন আমল না করার একই ব্যর্থতা থেকে। পার্থক্য শুধু সেটা কতদূর বিস্তৃত, তা নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Great Books on a Beast",
          "bn": "জন্তুর পিঠে ভারী কিতাব"
        },
        "p": [
          {
            "en": "Asfar is the plural of sifr. Al-Baghawi quotes al-Farra': they are the great books. At-Tabari, closing a report from Ibn 'Abbas that glosses the word as books, adds that it is the plural of sifr, meaning large books. Al-Qurtubi gives the reason for the name: a sifr is a large book because it yusfiru, it discloses, its meaning when it is read. Ad-Dahhak, in at-Tabari, says that in Nabataean a book is called a sifr. Ma'arif al-Qur'an keeps the same sense of a large book.",
            "bn": "আসফার শব্দটি সিফর-এর বহুবচন। বাগাভী ফাররা থেকে উদ্ধৃত করেন: এগুলো বড় বড় কিতাব। তাবারী ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা আনেন, যেখানে শব্দটির অর্থ কিতাব। বর্ণনার শেষে তিনি যোগ করেন, এটি সিফর-এর বহুবচন, অর্থাৎ বড় কিতাব। নামটা কেন, কুরতুবী তার কারণ বলেন: সিফর মানে বড় কিতাব, কারণ পড়া হলে তা অর্থকে ইউসফিরু করে, অর্থাৎ খুলে প্রকাশ করে। তাবারীতে দাহহাক বলেন, নাবাতি ভাষায় কিতাবকে সিফর বলা হয়। মাআরিফুল কুরআনও বড় কিতাবের অর্থই রাখে।"
          },
          {
            "en": "The early explanations at-Tabari collects all fix on the animal's ignorance. Mujahid: it carries books and does not know what is in them or understand them. Qatada: it does not know what is on it, nor what is in it. Ibn Zayd: the asfar are the Torah carried on the donkey's back, as copies of scripture are carried on riding animals, like a man who travels with his mushaf; the donkey gains nothing from it on its back, and neither did these, given it and not acting on it. Al-Qurtubi quotes Maymun ibn Mihran: the donkey does not know whether a book or a basket is on its back.",
            "bn": "তাবারী যে প্রাচীন ব্যাখ্যাগুলো জড়ো করেন, সবগুলোর চোখ জন্তুটির অজ্ঞতার দিকে। মুজাহিদ বলেন, সে কিতাব বয়, অথচ তাতে কী আছে জানে না, বোঝেও না। কাতাদা বলেন, তার পিঠে কী আছে, তাতে কী লেখা, কিছুই সে জানে না। ইবন যায়দ বলেন, আসফার হলো তাওরাত, যা গাধা পিঠে বয়, যেমন সওয়ারির পিঠে মুসহাফ বয়ে নেওয়া হয়, যেমন কোনো মুসাফির নিজের মুসহাফ সঙ্গে নেয়। পিঠে থাকা অবস্থায় গাধা তা থেকে কোনো উপকার পায় না। এরাও পায়নি, কিতাব পেয়েও যখন তার উপর আমল করেনি। কুরতুবী মাইমূন ইবন মিহরানের কথা আনেন: গাধা জানে না, তার পিঠে কিতাব না ঝুড়ি।"
          },
          {
            "en": "Al-Qurtubi also notes the grammar of yahmilu. It may stand as a circumstantial clause, carrying, describing the donkey's state. Or it may be a descriptive clause attached to al-himar, since the word with its article names the donkey as a kind rather than one particular animal, as in a line of poetry about passing the base man who insults him. Either way the picture holds still. The animal is defined by what it bears, and what it bears does nothing for it.",
            "bn": "ইয়াহমিলু শব্দের ব্যাকরণও কুরতুবী লক্ষ করেন। এটি হাল হতে পারে, অর্থাৎ বহন করা অবস্থায়, গাধার তখনকার অবস্থা বোঝাতে। আবার আল-হিমার-এর বিশেষণও হতে পারে, কারণ আলিফ-লাম যুক্ত শব্দটি এখানে নির্দিষ্ট কোনো গাধা নয়, গাধা জাতিকে বোঝায়। কুরতুবী এর নজির হিসেবে আনেন কবিতার একটি পঙক্তি, যেখানে কবি বলেন, তাকে গালি দেওয়া এক নীচ লোকের পাশ দিয়ে তিনি চলে যান। যেভাবেই পড়া হোক, ছবিটা একই থাকে। জন্তুটির পরিচয় তার বোঝা দিয়ে, অথচ সেই বোঝা তার কোনো কাজে আসে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Understanding Left Unused",
          "bn": "বুঝ থেকেও কাজে লাগেনি"
        },
        "p": [
          {
            "en": "Ibn Kathir draws a hard conclusion from the comparison: such people are in a worse state than donkeys, because a donkey has no understanding, while these had understanding they did not use. That, he says, is why another verse says: they are like cattle, nay, more astray; those are the heedless (7:179). As-Sa'di puts the point as a string of questions. Does the donkey benefit from the books on its back? Does any merit attach to it because of them? Or is its share of them only the carrying?",
            "bn": "তুলনাটি থেকে ইবন কাসীর একটি কঠিন সিদ্ধান্ত টানেন: এরা গাধার চেয়েও খারাপ অবস্থায়। কারণ গাধার বোঝার ক্ষমতা নেই, আর এদের বোঝার ক্ষমতা ছিল, কিন্তু কাজে লাগায়নি। তিনি বলেন, এ কারণেই আরেক আয়াতে এসেছে: তারা চতুষ্পদ জন্তুর মতো, বরং তার চেয়েও বেশি পথভ্রষ্ট, তারাই গাফেল (৭:১৭৯)। সা'দী একই কথা বলেন কয়েকটি প্রশ্নের আকারে। পিঠের কিতাবগুলো থেকে গাধা কি কোনো উপকার পায়? সেগুলোর কারণে তার কি কোনো মর্যাদা জোটে? নাকি তার ভাগে শুধু বয়ে বেড়ানোটুকুই?"
          },
          {
            "en": "Then the verse names its own verdict: bi'sa mathalu-l-qawmi-lladhina kadhdhabu bi-ayati-llah, wretched is the likeness of the people who denied the signs of Allah. Al-Qurtubi reads it as the likeness We struck for them, with the first noun of the phrase left implied. At-Tabari explains it as: wretched is this likeness, and takes the signs to be His proofs and arguments. As-Sa'di specifies them as the signs pointing to the truthfulness of the Messenger and of what he brought. The Muyassar adds that they denied the signs and did not benefit from them.",
            "bn": "এরপর আয়াত নিজেই রায় দেয়: বি'সা মাসালুল কাওমিল্লাযীনা কাযযাবূ বিআয়াতিল্লাহ, যারা আল্লাহর আয়াতকে মিথ্যা বলেছে, সেই সম্প্রদায়ের দৃষ্টান্ত কতই না নিকৃষ্ট। কুরতুবী এটি পড়েন এভাবে: তাদের জন্য আমরা যে দৃষ্টান্ত দিয়েছি, সেটি নিকৃষ্ট। বাক্যের প্রথম বিশেষ্যটি এখানে উহ্য। তাবারী ব্যাখ্যা করেন, এই দৃষ্টান্ত কতই না মন্দ। আয়াত বলতে তিনি বোঝেন আল্লাহর দলিল ও প্রমাণসমূহ। সা'দী আরও নির্দিষ্ট করে বলেন, এগুলো সেই নিদর্শন, যা রসূলের সত্যতা আর তাঁর আনা বাণীর সত্যতা প্রমাণ করে। মুয়াসসার যোগ করে, তারা আয়াতগুলোকে মিথ্যা বলেছে আর তা থেকে কোনো উপকার নেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "No Guidance for Wrongdoers",
          "bn": "যালিমের জন্য হিদায়াত নেই"
        },
        "p": [
          {
            "en": "The verse closes: wa-llahu la yahdi-l-qawma-z-zalimin, and Allah does not guide the wrongdoing people. At-Tabari explains guide here as grant success: Allah does not grant it to those who wronged themselves and so disbelieved in the signs of their Lord. Al-Baghawi names the wrong as their denial of the prophets, by which they wronged themselves. The Muyassar describes the wrongdoers as those who overstep His limits and leave His obedience. In each, the wrongdoing is named as the people's own deed.",
            "bn": "আয়াতের শেষ বাক্য: ওয়াল্লাহু লা ইয়াহদিল কাওমায যালিমীন, আর আল্লাহ যালিম সম্প্রদায়কে হিদায়াত দেন না। তাবারী এখানে হিদায়াতের অর্থ করেন তাওফিক দেওয়া। যারা নিজেদের উপর জুলুম করেছে, ফলে নিজেদের রবের আয়াতকে অস্বীকার করেছে, আল্লাহ তাদের তাওফিক দেন না। বাগাভী জুলুমটির নাম বলেন: নবীদের মিথ্যা বলা, যা দিয়ে তারা নিজেদের উপর জুলুম করেছে। মুয়াসসার যালিমদের বর্ণনা দেয় এভাবে: যারা আল্লাহর সীমা লঙ্ঘন করে আর তাঁর আনুগত্য থেকে বেরিয়ে যায়। প্রতিটি ব্যাখ্যায় জুলুমকে বলা হয়েছে মানুষের নিজের কাজ।"
          },
          {
            "en": "Two emphases follow from there. Al-Qurtubi reads the people meant as those who, in Allah's prior knowledge, would be disbelievers, and al-Baghawi likewise: whoever in His foreknowledge would not believe, Him He does not guide. As-Sa'di frames it as a condition: He does not direct them to what is good for them so long as wrongdoing remains their description and obstinacy their mark. One reading looks to what Allah already knew; the other to a state that holds while it lasts. This article sets the two side by side.",
            "bn": "এখান থেকে দুটি ভিন্ন জোর পাওয়া যায়। কুরতুবীর মতে উদ্দেশ্য তারা, আল্লাহর পূর্বজ্ঞানে যারা কাফির হবে বলে নির্ধারিত। বাগাভীও একই কথা বলেন: যে ঈমান আনবে না বলে আল্লাহর জ্ঞানে আগে থেকে আছে, তাকে তিনি হিদায়াত দেন না। সা'দী কথাটা বলেন শর্তের আকারে: যতদিন জুলুম তাদের বৈশিষ্ট্য আর হঠকারিতা তাদের পরিচয় হয়ে থাকে, ততদিন আল্লাহ তাদের কল্যাণের পথ দেখান না। একটি পাঠ তাকায় আল্লাহর আগে থেকে জানা বিষয়ের দিকে, অন্যটি এমন অবস্থার দিকে, যা যতক্ষণ থাকে ততক্ষণ কার্যকর। এ প্রবন্ধ দুটিকে পাশাপাশি রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Picture, Not a Slur",
          "bn": "দৃষ্টান্ত, গালি নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The commentators read the verse about a particular group in the Prophet's ﷺ own time: those entrusted with the Torah who did not act on it and denied what it foretold, as at-Tabari and as-Sa'di put it. This article reports only what they wrote about that group. The verse describes what the text describes, and it licenses nothing against any living person or community. Whoever lifts the donkey image out of the verse to throw at Jews, or at anyone else today, has used a parable about failing a Book as a way of failing it again.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। তাফসীরকারেরা আয়াতটি পড়েন নবী ﷺ-এর নিজের যুগের একটি নির্দিষ্ট দলকে নিয়ে: যাদের তাওরাতের ভার দেওয়া হয়েছিল, অথচ তারা তার উপর আমল করেনি, আর তাতে যার কথা আগে থেকে বলা ছিল তাঁকে অস্বীকার করেছে, তাবারী ও সা'দীর ভাষায়। এ প্রবন্ধ সেই দল সম্পর্কে তাঁরা যা লিখেছেন, শুধু সেটুকুই তুলে ধরে। আয়াতটি যা বর্ণনা করে, কেবল তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কেউ যদি গাধার ছবিটা আয়াত থেকে তুলে নিয়ে আজকের ইয়াহুদি বা অন্য কারও দিকে ছুড়ে মারে, তবে কিতাবের হক আদায় না করার এক দৃষ্টান্তকে দিয়ে সে নিজেই আবার কিতাবের হক নষ্ট করল।"
          },
          {
            "en": "The commentators themselves turn the picture inward. Al-Qurtubi writes that in it is an alert from Allah to whoever carries the Book: that he learn its meanings and know what is in it, so that the blame which reached these does not reach him. Ma'arif al-Qur'an says that commentators have applied the example to any religious scholar who does not act on his knowledge, and quotes a Persian couplet: he is neither a scholar nor a man of learning, only a four-legged beast with a few books on it.",
            "bn": "তাফসীরকারেরা নিজেরাই ছবিটা ভেতরের দিকে ঘুরিয়ে দেন। কুরতুবী লেখেন, এতে আল্লাহর পক্ষ থেকে কিতাব বহনকারী প্রত্যেকের জন্য সতর্কবার্তা আছে: সে যেন কিতাবের অর্থ শেখে আর তাতে কী আছে তা জানে, যাতে এদের উপর যে নিন্দা এসেছে, তা তার উপর না আসে। মাআরিফুল কুরআন বলে, তাফসীরকারেরা এ দৃষ্টান্তকে প্রযোজ্য করেছেন সেই প্রত্যেক আলেমের উপর, যে নিজের ইলম অনুযায়ী আমল করে না। সেখানে একটি ফারসি পঙক্তিও উদ্ধৃত: সে না গবেষক, না জ্ঞানী, সে শুধু চার পায়ের এক জন্তু, যার পিঠে কয়েকখানা কিতাব।"
          }
        ]
      },
      {
        "h": {
          "en": "The Reader Under the Load",
          "bn": "বোঝার নিচে পাঠক নিজে"
        },
        "p": [
          {
            "en": "At-Tabari carries a report from Ibn 'Abbas that states the general lesson outright: Allah made the likeness of the one who reads the Book and does not follow what is in it like the donkey carrying the heavy Book of Allah, not knowing what is in it. Al-Qurtubi quotes a poet on narrators who are ignorant of what they carry: they are like camels loaded with cowrie shells; the shells gain nothing from being carried, and the camels gain nothing from carrying them.",
            "bn": "তাবারী ইবন আব্বাস (রাঃ) থেকে একটি বর্ণনা আনেন, যাতে সাধারণ শিক্ষাটা সরাসরি বলা আছে: যে কিতাব পড়ে অথচ তাতে যা আছে তা অনুসরণ করে না, আল্লাহ তার দৃষ্টান্ত দিয়েছেন সেই গাধার সঙ্গে, যে আল্লাহর ভারী কিতাব বয়ে বেড়ায়, অথচ তাতে কী আছে জানে না। কুরতুবী এক কবির কথা উদ্ধৃত করেন, সেই বর্ণনাকারীদের নিয়ে যারা নিজেদের বহন করা বিষয় সম্পর্কে অজ্ঞ: তারা কড়ি বোঝাই উটের মতো। উটের পিঠে চড়ে কড়ির কোনো লাভ হয় না, কড়ি বয়েও উটের কোনো লাভ হয় না।"
          },
          {
            "en": "Ibn Kathir closes his comment with a report from Imam Ahmad, through ash-Sha'bi from Ibn 'Abbas, raised to the Prophet ﷺ, that uses the same donkey image for one who talks while the imam gives the Friday sermon. Ibn Kathir gives no grading for it, and it could not be checked against its collection here, so its wording is not quoted and nothing rests on it. No tafsir read for this verse attaches a graded sound hadith to it.",
            "bn": "ইবন কাসীর তাঁর আলোচনা শেষ করেন ইমাম আহমাদের একটি বর্ণনা দিয়ে, যা শা'বীর মাধ্যমে ইবন আব্বাস (রাঃ) থেকে নবী ﷺ পর্যন্ত পৌঁছানো হয়েছে, আর তাতে জুমুআর খুতবার সময় যে কথা বলে তার জন্য একই গাধার উপমা আছে। ইবন কাসীর এর কোনো মান উল্লেখ করেননি, আর এখানে মূল সংকলনে তা মিলিয়ে দেখা যায়নি। তাই এর শব্দ উদ্ধৃত করা হলো না, এর উপর কিছুই দাঁড় করানো হয়নি। এ আয়াতের জন্য পড়া কোনো তাফসীর আয়াতটির সঙ্গে মান-নির্ধারিত কোনো সহীহ হাদীস যুক্ত করেনি।"
          },
          {
            "en": "A sound narration that is not about this verse names the question every carrier will face. At-Tirmidhi (2417) records that the Prophet ﷺ said: the feet of a servant will not move on the Day of Resurrection until he is asked about his life, how he spent it; about his knowledge, what he did with it; about his wealth, where he earned it and on what he spent it; and about his body, in what he wore it out. At-Tirmidhi grades it hasan sahih. The question about knowledge is not how much, but what was done with it.",
            "bn": "একটি সহীহ বর্ণনা, যা এ আয়াত প্রসঙ্গে নয়, প্রত্যেক বহনকারীর সামনে আসা প্রশ্নটির নাম বলে দেয়। তিরমিযী (২৪১৭) বর্ণনা করেন, নবী ﷺ বলেছেন: কিয়ামতের দিন বান্দার দুই পা নড়বে না, যতক্ষণ না তাকে জিজ্ঞেস করা হয় তার জীবন সম্পর্কে, কিসে তা শেষ করেছে; তার ইলম সম্পর্কে, তা দিয়ে কী করেছে; তার সম্পদ সম্পর্কে, কোথা থেকে উপার্জন করেছে আর কোথায় খরচ করেছে; আর তার দেহ সম্পর্কে, কিসে তা জীর্ণ করেছে। তিরমিযী একে হাসান সহীহ বলেছেন। ইলমের প্রশ্নটা কতটুকু জানা হলো তা নয়, জেনে কী করা হলো তা।"
          }
        ]
      }
    ]
  },
  "62:6": {
    "sections": [
      {
        "h": {
          "en": "A Claim Meets Its Test",
          "bn": "দাবির সামনে পরীক্ষা"
        },
        "p": [
          {
            "en": "Qul ya-ayyuha-lladhina hadu in za'amtum annakum awliya'u lillahi min duni n-nas, fa-tamannawu l-mawta in kuntum sadiqin: say, O you who are Jews, if you claim that you are the allies of Allah to the exclusion of other people, then wish for death, if you are truthful. The verse comes straight after the parable of 62:5, the donkey carrying volumes, and opens the short passage that runs to 62:8. Ibn Kathir's abridged English treats 62:5 to 62:8 as one unit.",
            "bn": "কুল ইয়া আইয়্যুহাল্লাযীনা হাদূ ইন যাআমতুম আন্নাকুম আওলিয়াউ লিল্লাহি মিন দূনিন নাস, ফাতামান্নাউল মাওতা ইন কুনতুম সাদিকীন: বলো, হে ইহুদিরা, তোমরা যদি দাবি করো যে অন্য সব মানুষকে বাদ দিয়ে কেবল তোমরাই আল্লাহর বন্ধু, তাহলে মৃত্যু কামনা করো, যদি তোমরা সত্যবাদী হও। আয়াতটি এসেছে ৬২:৫-এর দৃষ্টান্তের ঠিক পরে, যেখানে গাধা কিতাবের বোঝা বয়ে বেড়ায়। এখান থেকে শুরু হয় ছোট্ট একটি অংশ, যা গিয়ে থামে ৬২:৮ আয়াতে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৬২:৫ থেকে ৬২:৮ পর্যন্ত পুরোটা একসঙ্গে আলোচনা করে।"
          },
          {
            "en": "The shape is a command wrapped around two conditions. The Prophet ﷺ is told qul, say, so the words are his to deliver and Allah's to author. Then comes the first condition, in za'amtum, if you claim; then the demand, fa-tamannaw, then wish; and a second condition closes the verse, in kuntum sadiqin, if you are truthful. At-Tabari opens his comment by restating the address: say, O Muhammad, to the Jews.",
            "bn": "আয়াতের গড়নটা এমন: একটি আদেশ, তাকে ঘিরে দুটি শর্ত। নবী ﷺ-কে বলা হচ্ছে কুল, বলো। অর্থাৎ কথাগুলো পৌঁছে দেবেন তিনি, কিন্তু কথার মালিক আল্লাহ। প্রথমে শর্ত: ইন যাআমতুম, যদি তোমরা দাবি করো। তারপর দাবি পূরণের আহ্বান: ফাতামান্নাউ, তবে কামনা করো। শেষে আরেকটি শর্তে আয়াত থামে: ইন কুনতুম সাদিকীন, যদি তোমরা সত্যবাদী হও। তাবারী তাঁর ব্যাখ্যা শুরু করেন সম্বোধনটা আবার বলে: হে মুহাম্মাদ, ইহুদিদের বলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Are Alladhina Hadu",
          "bn": "আল্লাযীনা হাদূ কারা"
        },
        "p": [
          {
            "en": "Alladhina hadu is rendered in most translations as those who are Jews, and at-Tabari's own paraphrase, say to the Jews, takes it in that plain sense. He also records a second gloss, through Yunus from Ibn Wahb, from Ibn Zayd: qul ya-ayyuha-lladhina hadu means say, O you who repented, and it is addressed to the Jews. Ibn Zayd draws the gloss from the words of Musa (AS) in 7:156, inna hudna ilayk, which he explains as we have repented to You. On that gloss, the very name by which they are called carries a memory of turning back to Allah.",
            "bn": "আল্লাযীনা হাদূ, অধিকাংশ অনুবাদে এর অর্থ ইহুদিরা। তাবারীর নিজের ব্যাখ্যাও সোজা এই অর্থে: ইহুদিদের বলো। তবে তিনি আরেকটি ব্যাখ্যাও সংকলন করেন, ইউনুস থেকে, তিনি ইবন ওয়াহব থেকে, তিনি ইবন যায়দ থেকে। ইবন যায়দের মতে কুল ইয়া আইয়্যুহাল্লাযীনা হাদূ মানে: বলো, হে তওবাকারীরা। আর সম্বোধনটা ইহুদিদের প্রতি। এই ব্যাখ্যা তিনি নিয়েছেন ৭:১৫৬ আয়াতে মূসা (আঃ)-এর কথা থেকে: ইন্না হুদনা ইলাইক। ইবন যায়দ এর অর্থ করেন, আমরা তোমার কাছে তওবা করেছি। এই ব্যাখ্যা ধরলে যে নামে তাদের ডাকা হচ্ছে, সেই নামের ভেতরেই আল্লাহর দিকে ফিরে আসার স্মৃতি লুকিয়ে আছে।"
          },
          {
            "en": "Al-Muyassar words the address more sharply. Its paraphrase runs: say, O Messenger, to those who held fast to the Jewish religion in its altered form, if you have claimed, falsely, that you are the beloved of Allah apart from other people, then wish for death, if you are truthful in claiming that Allah loves you. Ma'arif al-Qur'an is harsher still, naming their disbelief, their associating of partners with Allah and their moral aberration alongside the claim. These are the commentators' own words, reported here as theirs. The verse itself names a claim and sets a test.",
            "bn": "মুয়াসসার সম্বোধনটা আরও কড়া ভাষায় বলে। তার ব্যাখ্যা: হে রাসূল, যারা বিকৃত ইহুদি ধর্ম আঁকড়ে ধরেছে, তাদের বলুন, তোমরা যদি মিথ্যা দাবি করে থাকো যে অন্য মানুষকে বাদ দিয়ে তোমরাই আল্লাহর প্রিয়, তবে মৃত্যু কামনা করো, যদি আল্লাহর ভালোবাসার দাবিতে তোমরা সত্যবাদী হও। মাআরিফুল কুরআনের ভাষা আরও কঠোর। দাবির পাশাপাশি সেখানে তাদের কুফর, শিরক আর নৈতিক বিচ্যুতির কথাও আসে। এগুলো তাফসীরকারদের নিজেদের কথা, এখানে তাঁদের নামেই উদ্ধৃত। আয়াত নিজে শুধু একটা দাবির কথা বলে, আর সেই দাবির সামনে একটা পরীক্ষা রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Allies Apart From Everyone",
          "bn": "সবাইকে বাদ দিয়ে বন্ধু"
        },
        "p": [
          {
            "en": "What exactly were they claiming? Al-Muyassar glosses za'amtum as idda'aytum, you have claimed. Al-Qurtubi supplies the claim from elsewhere in the Qur'an: when the Jews laid claim to distinction and said, we are the sons of Allah and His beloved, the words reported in 5:18, Allah said, if you claim that you are the allies of Allah to the exclusion of other people. Al-Baghawi ties the closing condition to the same words: if you are truthful that you are the sons of Allah and His beloved.",
            "bn": "তারা আসলে কী দাবি করত? মুয়াসসার যাআমতুম শব্দের ব্যাখ্যা দেয় ইদ্দাআইতুম দিয়ে, অর্থাৎ তোমরা দাবি করেছ। দাবিটা কী, কুরতুবী তা কুরআনের অন্য জায়গা থেকে এনে দেখান। ইহুদিরা যখন নিজেদের শ্রেষ্ঠত্ব দাবি করল আর বলল, আমরা আল্লাহর পুত্র ও তাঁর প্রিয়জন, যে কথা ৫:১৮ আয়াতে উদ্ধৃত, তখন আল্লাহ বললেন: তোমরা যদি দাবি করো যে অন্য মানুষকে বাদ দিয়ে তোমরাই আল্লাহর বন্ধু। বাগাভীও আয়াতের শেষ শর্তটা একই কথার সঙ্গে জুড়ে দেন: যদি তোমরা এ দাবিতে সত্যবাদী হও যে তোমরা আল্লাহর পুত্র ও তাঁর প্রিয়জন।"
          },
          {
            "en": "Ma'arif al-Qur'an sets 5:18 beside a second claim, from 2:111: no one shall ever enter Paradise unless he is a Jew. Taken together, it says, they believed themselves safe and immune from the punishment of the Hereafter, and thought the blessings of Paradise their personal property. As-Sa'di states the claim more briefly: that they were on the truth and were the allies of Allah. Al-Muyassar renders awliya' as ahibba', the beloved, while at-Tabari keeps the word and draws out what it would mean for them.",
            "bn": "মাআরিফুল কুরআন ৫:১৮ আয়াতের পাশে আরেকটি দাবি রাখে, ২:১১১ আয়াত থেকে: ইহুদি ছাড়া কেউ কখনো জান্নাতে যাবে না। দুটো মিলিয়ে মাআরিফ বলে, তারা নিজেদের আখিরাতের শাস্তি থেকে নিরাপদ ও মুক্ত ভাবত। জান্নাতের নিয়ামতকে মনে করত নিজেদের ব্যক্তিগত সম্পত্তি। সা'দী দাবিটা আরও সংক্ষেপে বলেন: তারা হকের উপর আছে আর তারাই আল্লাহর বন্ধু। মুয়াসসার আওলিয়া শব্দের অর্থ করে আহিব্বা, অর্থাৎ প্রিয়জন। তাবারী শব্দটা রেখে দেন, আর দেখান দাবিটা সত্য হলে তার মানে কী দাঁড়ায়।"
          },
          {
            "en": "The phrase min duni n-nas, to the exclusion of people, is where two commentators part. At-Tabari reads it as wide as it sounds: siwakum, besides you, that is, everyone else. Al-Baghawi reads it narrowly and concretely: min duni Muhammad ﷺ wa-ashabihi, to the exclusion of Muhammad and his Companions. On the first reading the claim is a monopoly on Allah's friendship against all humankind. On the second it is a verdict given by a party to a live dispute with the Prophet ﷺ and those around him. The two readings stand side by side, with no verdict between them here.",
            "bn": "মিন দূনিন নাস, অর্থাৎ অন্য মানুষকে বাদ দিয়ে। এই কথার ব্যাখ্যায় দুই তাফসীরকারের পথ আলাদা হয়ে যায়। তাবারী একে যতটা ব্যাপক শোনায় ততটাই ব্যাপক ধরেন: সিওয়াকুম, তোমরা ছাড়া, মানে বাকি সবাই। বাগাভী ধরেন সংকীর্ণ ও নির্দিষ্ট অর্থে: মিন দূনি মুহাম্মাদিন ﷺ ওয়া আসহাবিহি, মুহাম্মাদ ও তাঁর সাহাবিদের বাদ দিয়ে। প্রথম পাঠে দাবিটা গোটা মানবজাতির বিপরীতে আল্লাহর বন্ধুত্বের একচেটিয়া দখল। দ্বিতীয় পাঠে তা নবী ﷺ ও তাঁর সঙ্গীদের সঙ্গে চলমান এক বিরোধে এক পক্ষের রায়। দুটো পাঠই এখানে পাশাপাশি থাকল, কোনোটার পক্ষে রায় না দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Death Settles It",
          "bn": "মৃত্যু কেন মীমাংসা করে"
        },
        "p": [
          {
            "en": "Why should death be the test? At-Tabari spells out the reasoning. If you are truthful in your saying that you are Allah's allies apart from other people, then know that Allah does not punish His allies; He honours them and grants them bliss. So if you are right in what you say, wish for death, so that you may rest from the distress of this world, its worries and its griefs, and pass by death to the repose of the Gardens and their bliss. The test, in his reading, asks them only to want what their own claim promises.",
            "bn": "মৃত্যুই কেন পরীক্ষা? তাবারী যুক্তিটা খুলে বলেন। অন্য মানুষকে বাদ দিয়ে তোমরাই আল্লাহর বন্ধু, এ কথায় যদি তোমরা সত্যবাদী হও, তবে জেনে রাখো, আল্লাহ তাঁর বন্ধুদের শাস্তি দেন না। বরং তাদের সম্মান দেন, নিয়ামতে রাখেন। কাজেই নিজেদের কথায় তোমরা যদি সঠিক হও, মৃত্যু কামনা করো। তাতে দুনিয়ার কষ্ট, দুশ্চিন্তা আর দুঃখ থেকে মুক্তি পাবে, আর মৃত্যুর পথ ধরে পৌঁছে যাবে জান্নাতের প্রশান্তি ও নিয়ামতে। তাবারীর পাঠে পরীক্ষাটা তাদের কাছে শুধু এটুকুই চায়: নিজেদের দাবি যা প্রতিশ্রুতি দেয়, তা-ই তারা কামনা করুক।"
          },
          {
            "en": "Al-Qurtubi gives the same logic in fewer words: for the allies of Allah there is honour with Him, so wish for death, that you may reach what the allies of Allah reach. Al-Baghawi puts it as a road: death is what brings you to Him. In all three the claim and the wish belong together. Whoever is certain that the house ahead is a house of honour has no reason to dread its door, and a dread of the door says something about what one expects to find behind it.",
            "bn": "কুরতুবী একই যুক্তি দেন আরও কম কথায়: আল্লাহর বন্ধুদের জন্য তাঁর কাছে আছে সম্মান। তাই মৃত্যু কামনা করো, যাতে আল্লাহর বন্ধুরা যেখানে পৌঁছায় তোমরাও সেখানে পৌঁছাতে পারো। বাগাভী কথাটা বলেন পথের ছবিতে: মৃত্যুই তোমাদের তাঁর কাছে পৌঁছে দেয়। তিনজনের ব্যাখ্যাতেই দাবি আর কামনা একসঙ্গে বাঁধা। সামনের ঘর যে সম্মানের ঘর, এ বিষয়ে যে নিশ্চিত, তার দরজাকে ভয় পাওয়ার কোনো কারণ নেই। দরজার প্রতি ভয় বরং বলে দেয়, ভেতরে কী আছে বলে মানুষটা আশঙ্কা করছে।"
          },
          {
            "en": "Ma'arif al-Qur'an makes the argument at length. If a person believes the blessings of the Hereafter to be immeasurably better than those of this world, he must of necessity wish for death, so as to enter Paradise sooner. If he is sure that eternal blessings await him as soon as he dies, a wise man would naturally wish for death in his heart. That, it says, is why the Prophet ﷺ was told to put this challenge: reason itself demands the wish of anyone who holds the claim.",
            "bn": "মাআরিফুল কুরআন যুক্তিটা বিস্তারিত বলে। কেউ যদি বিশ্বাস করে আখিরাতের নিয়ামত দুনিয়ার নিয়ামতের চেয়ে অপরিমেয় উত্তম, তবে জান্নাতে তাড়াতাড়ি পৌঁছাতে তার মৃত্যু কামনা করাই স্বাভাবিক। মরার সঙ্গে সঙ্গেই চিরস্থায়ী নিয়ামত মিলবে, এ বিষয়ে যে নিশ্চিত, এমন বুদ্ধিমান মানুষ মনে মনে মৃত্যু কামনা করবেই। মাআরিফ বলে, এ কারণেই নবী ﷺ-কে এই চ্যালেঞ্জ দিতে বলা হয়েছে। দাবিটা যে ধরে রাখে, যুক্তিই তার কাছে এই কামনা দাবি করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Wish It, or Invoke It",
          "bn": "কামনা, নাকি মৃত্যুর দোয়া"
        },
        "p": [
          {
            "en": "Not every commentator hears fa-tamannaw in the same way. For at-Tabari, al-Qurtubi and Ma'arif al-Qur'an the wish is a longing for their own death, the natural desire of someone sure of reaching honour, and at-Tabari adds rest from the world's grief. Al-Baghawi moves it into speech: fa-d'u bi-l-mawti 'ala anfusikum, call down death upon yourselves. In his gloss the wish is no longer only an inner state but a prayer said aloud, against oneself.",
            "bn": "ফাতামান্নাউ শব্দটা সব তাফসীরকার একভাবে শোনেন না। তাবারী, কুরতুবী ও মাআরিফুল কুরআনের কাছে কামনাটা নিজের মৃত্যুর জন্য আকাঙ্ক্ষা। যে সম্মানে পৌঁছানোর ব্যাপারে নিশ্চিত, তার স্বাভাবিক চাওয়া। তাবারী এর সঙ্গে যোগ করেন দুনিয়ার দুঃখ থেকে মুক্তির কথা। বাগাভী কামনাটাকে মুখের কথায় নিয়ে আসেন: ফাদউ বিলমাওতি আলা আনফুসিকুম, নিজেদের উপর মৃত্যুর দোয়া করো। তাঁর ব্যাখ্যায় কামনা আর কেবল মনের অবস্থা নয়। তা মুখে উচ্চারিত দোয়া, নিজের বিরুদ্ধেই।"
          },
          {
            "en": "Ibn Kathir reads it as a two-sided appeal. If you claim that you are on guidance and that Muhammad ﷺ and his Companions are astray, he paraphrases, then invoke death upon whichever of the two parties is the misguided one, if you are truthful in what you claim. In his abridged English he adds that he explained the same meaning under the parallel challenge in Surah al-Baqarah, 2:94 to 2:96: the challenge was for them to invoke Allah to destroy the misguided group, whether themselves or their opponents.",
            "bn": "ইবন কাসীর একে পড়েন দুই পক্ষের সামনে রাখা আহ্বান হিসেবে। তাঁর ব্যাখ্যা: তোমরা যদি দাবি করো যে তোমরা হিদায়াতের উপর আছ আর মুহাম্মাদ ﷺ ও তাঁর সাহাবিরা গোমরাহ, তবে দুই দলের মধ্যে যে দল গোমরাহ, তার উপর মৃত্যুর দোয়া করো, যদি নিজেদের দাবিতে সত্যবাদী হও। সংক্ষিপ্ত ইংরেজি সংস্করণে তিনি আরও বলেন, সূরা বাকারায় একই ধরনের চ্যালেঞ্জে, ২:৯৪ থেকে ২:৯৬ আয়াতে, তিনি এই অর্থ ব্যাখ্যা করেছেন। সেখানে চ্যালেঞ্জ ছিল আল্লাহর কাছে গোমরাহ দলের ধ্বংস চাওয়া, সে দল তারা নিজেরা হোক বা তাদের প্রতিপক্ষ।"
          },
          {
            "en": "So there are two pictures. In one, a people is asked to want for itself the death that its own claim calls a homecoming. In the other, two communities stand before one test, each staking itself on being in the right, and Ibn Kathir sets beside it the similar challenge in 3:61. The sources fetched for this verse give both pictures, and this article leaves them side by side. The article on 62:8 sets out Ibn Kathir's parallels in 2:94 to 2:96, 3:61 and 19:75, and they are not retold here.",
            "bn": "তাহলে ছবি দুটো। একটিতে একটি সম্প্রদায়কে বলা হচ্ছে, তোমাদের দাবি যে মৃত্যুকে ঘরে ফেরা বলে, নিজেদের জন্য সেটাই চাও। অন্যটিতে দুই সম্প্রদায় একই পরীক্ষার সামনে দাঁড়ানো, প্রত্যেকে নিজেকে বাজি রাখছে হকের পক্ষে থাকার দাবিতে। ইবন কাসীর এর পাশে রাখেন ৩:৬১ আয়াতের অনুরূপ চ্যালেঞ্জ। এ আয়াতের জন্য সংগৃহীত সূত্রগুলো দুটো ছবিই দেয়, আর এ প্রবন্ধ দুটোকেই পাশাপাশি রেখে দিল। ২:৯৪ থেকে ২:৯৬, ৩:৬১ ও ১৯:৭৫ আয়াতে ইবন কাসীরের দেখানো মিলগুলো ৬২:৮-এর প্রবন্ধে বলা আছে, এখানে আর পুনরাবৃত্তি হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Light Test, Left Untaken",
          "bn": "সহজ পরীক্ষা, তবু এড়িয়ে যাওয়া"
        },
        "p": [
          {
            "en": "As-Sa'di draws the conclusion. This, he says, was a light matter. Had they known that they were on the truth, they would not have held back from a challenge which Allah made a proof of their truthfulness if they wished for death, and of their lying if they did not. Since no such wish came from them, though the challenge was announced to them openly, it became known that they themselves knew their position to be false and unsound. On his account the test cost only a sentence, and the sentence was not said.",
            "bn": "এই অংশ যে সিদ্ধান্তের দিকে ডাকে, সা'দী তা স্পষ্ট করে বলেন। তাঁর মতে ব্যাপারটা ছিল হালকা। নিজেরা হকের উপর আছে বলে তারা জানলে এই চ্যালেঞ্জ থেকে পিছিয়ে যেত না। আল্লাহ একে প্রমাণ বানিয়েছিলেন: মৃত্যু কামনা করলে তারা সত্যবাদী, না করলে মিথ্যাবাদী। প্রকাশ্যে ঘোষণা দেওয়ার পরও তাদের কাছ থেকে এমন কামনা আসেনি। তাতেই বোঝা গেল, নিজেদের অবস্থান যে বাতিল ও ভ্রান্ত, তা তারা নিজেরাই জানত। সা'দীর বিবরণে পরীক্ষাটার দাম ছিল শুধু একটি বাক্য, আর সেই বাক্যটাই উচ্চারিত হয়নি।"
          },
          {
            "en": "The verse that follows, 62:7, gives the answer in advance: they will never wish for it, because of what their hands have sent ahead. Ibn Kathir's abridged English also relays, from Imam Ahmad, a report of Ibn 'Abbas that bears on this challenge, with no grading of its own. Its wording is not quoted here, because the checks made for the article on 62:8 did not find that part of the report in the wordings of al-Bukhari and at-Tirmidhi. No commentator fetched for 62:6 attaches a sound hadith to this verse.",
            "bn": "পরের আয়াত ৬২:৭ জবাবটা আগেভাগেই দিয়ে দেয়: নিজেদের হাতে আগে পাঠানো আমলের কারণে তারা কখনো তা কামনা করবে না। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ইমাম আহমাদ থেকে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনাও আনে, যা এই চ্যালেঞ্জের সঙ্গে সম্পর্কিত। সেখানে এর কোনো মান উল্লেখ নেই। বর্ণনাটির ভাষা এখানে উদ্ধৃত হলো না। কারণ ৬২:৮-এর প্রবন্ধের জন্য যাচাই করতে গিয়ে বুখারী ও তিরমিযীর ভাষ্যে বর্ণনার ওই অংশ পাওয়া যায়নি। ৬২:৬-এর জন্য সংগৃহীত কোনো তাফসীর এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "No Call to Long for Death",
          "bn": "মৃত্যু চাওয়ার আহ্বান নয়"
        },
        "p": [
          {
            "en": "A reader could draw the wrong lesson here, as if longing for death were itself the sign of true faith. The challenge was put to one particular claim, that of exclusive friendship with Allah, and the commentators read it as a test of that claim. None of the commentaries fetched here turns it into a rule of devotion for anyone else. Even Ma'arif al-Qur'an's wise man who wishes for death is built on the claimants' own premise: if they are His children and His beloved, reason demands the wish.",
            "bn": "এখানে কেউ ভুল শিক্ষা নিতে পারেন, যেন মৃত্যুর আকাঙ্ক্ষাই খাঁটি ঈমানের নিশানা। চ্যালেঞ্জটা দেওয়া হয়েছিল একটি নির্দিষ্ট দাবির সামনে: কেবল আমরাই আল্লাহর বন্ধু। তাফসীরকারেরাও একে সেই দাবির পরীক্ষা হিসেবেই পড়েন। এখানে সংগৃহীত কোনো তাফসীর একে অন্য কারও জন্য ইবাদতের নিয়ম বানায়নি। মাআরিফুল কুরআনের সেই বুদ্ধিমান মানুষ, যে মৃত্যু কামনা করে, সেও দাঁড়িয়ে আছে দাবিদারদের নিজেদের ভিত্তির উপর: তারা যদি সত্যিই আল্লাহর সন্তান ও প্রিয়জন হয়, তবে যুক্তিই এই কামনা দাবি করে।"
          },
          {
            "en": "For the believer's own conduct there is a general hadith, which no commentator fetched here attaches to this verse. In Sahih al-Bukhari (5671), Anas bin Malik narrated that the Prophet (ﷺ) said, 'None of you should wish for death because of a calamity befalling him; but if he has to wish for death, he should say: \"O Allah! Keep me alive as long as life is better for me, and let me die if death is better for me.\"' The believer hands the timing back to Allah, and asks only for whichever is better.",
            "bn": "মুমিনের নিজের আচরণের জন্য আছে একটি সাধারণ হাদীস। এখানে সংগৃহীত কোনো তাফসীর একে এ আয়াতের সঙ্গে যুক্ত করেনি। সহীহ বুখারীতে (৫৬৭১) আনাস ইবন মালিক (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: 'তোমাদের কেউ যেন তার উপর আসা কোনো বিপদের কারণে মৃত্যু কামনা না করে। যদি একান্তই মৃত্যু কামনা করতে হয়, তবে সে যেন বলে: হে আল্লাহ, যতদিন বেঁচে থাকা আমার জন্য ভালো, ততদিন আমাকে বাঁচিয়ে রাখো, আর মৃত্যু যখন আমার জন্য ভালো, তখন আমাকে মৃত্যু দাও।' (আমাদের অনুবাদ) মুমিন সময়টা আল্লাহর হাতেই ফিরিয়ে দেয়। শুধু চায়, যা ভালো তা-ই হোক।"
          }
        ]
      },
      {
        "h": {
          "en": "Read Within Its Own Time",
          "bn": "নিজের সময়ের ভেতরে পড়া"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse addresses one religious community in the Prophet's ﷺ own time, the group at-Tabari names when he restates the address, and this article reports only what the commentators wrote about that group. The sharper words of al-Muyassar and Ma'arif al-Qur'an are theirs and stay attributed to them. The verse describes what the text describes, and it licenses nothing against any living person or community: no judgement on Jews today, and no use in any present-day political quarrel.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নবী ﷺ-এর নিজের যুগের একটি ধর্মীয় সম্প্রদায়কে সম্বোধন করে। তাবারী সম্বোধনটা আবার বলার সময় সেই দলের নাম নেন। এ প্রবন্ধ শুধু সেই দল সম্পর্কে তাফসীরকারদের লেখাটুকুই তুলে ধরে। মুয়াসসার ও মাআরিফুল কুরআনের কড়া ভাষা তাঁদের নিজেদের, তাঁদের নামেই থাকল। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। আজকের ইহুদিদের উপর কোনো রায় এতে নেই, আজকের কোনো রাজনৈতিক বিবাদে একে ব্যবহারেরও সুযোগ নেই।"
          },
          {
            "en": "What the verse tests is a kind of claim, and that kind of claim has no single owner. Any person or group can come to feel that Allah's favour is theirs by name, by birth or by belonging, and that other people stand further off. The verse answers such a feeling not with an argument about labels but with a question about readiness: if you are so sure of the welcome, would you be glad to go now? The verse after it turns attention to the hands, and to what they have sent ahead.",
            "bn": "আয়াতটি যে ধরনের দাবি যাচাই করে, সে ধরনের দাবির কোনো একক মালিক নেই। যে কোনো মানুষ বা দল ভাবতে শুরু করতে পারে, আল্লাহর অনুগ্রহ তাদের প্রাপ্য নামের জোরে, বংশের জোরে বা দলের সদস্য হওয়ার জোরে, আর বাকিরা একটু দূরে। এমন ধারণার জবাব আয়াত পরিচয় নিয়ে তর্ক করে দেয় না। দেয় প্রস্তুতি নিয়ে একটা প্রশ্ন করে: স্বাগত জানানো হবে বলে এত নিশ্চিত হলে, এখনই যেতে কি খুশি হবে? পরের আয়াত দৃষ্টি ফেরায় হাতের দিকে, হাত আগে কী পাঠিয়েছে তার দিকে।"
          },
          {
            "en": "Read that way, the verse turns back on whoever reads it. The hadith of Anas forbids wishing for death because of hardship, so the believer's answer cannot be a wish to die. It is the slower work of making the meeting something to welcome rather than to fear: deeds sent ahead, wrongs put right, and a hope in Allah's love that moves the hands instead of resting them. The test put to others long ago becomes, for its reader, a quiet question about his own heart.",
            "bn": "এভাবে পড়লে আয়াতটি পাঠকের দিকেই ফিরে আসে। আনাস (রাঃ)-এর হাদীস বিপদের কারণে মৃত্যু কামনা নিষেধ করে। তাই মুমিনের জবাব মরতে চাওয়া হতে পারে না। জবাবটা ধীর, ধৈর্যের কাজ: আল্লাহর সঙ্গে সাক্ষাৎকে ভয়ের নয়, আনন্দের করে তোলা। আগে নেক আমল পাঠানো, অন্যায়ের প্রতিকার করা, আর আল্লাহর ভালোবাসার এমন আশা রাখা, যা হাতকে থামিয়ে দেয় না, কাজে লাগায়। অনেক আগে অন্যদের সামনে রাখা পরীক্ষা পাঠকের জন্য হয়ে ওঠে নিজের অন্তর নিয়ে এক নীরব প্রশ্ন।"
          }
        ]
      }
    ]
  },
  "62:8": {
    "sections": [
      {
        "h": {
          "en": "After the Wish for Death",
          "bn": "মৃত্যু কামনার আহ্বানের পর"
        },
        "p": [
          {
            "en": "Qul inna-l-mawta-lladhi tafirruna minhu fa-innahu mulaqikum: say, the death from which you flee will surely meet you. The verse is the third step of a short passage. In 62:6 the Prophet ﷺ is told to say to those who are Jews that, if they claim to be the allies of Allah to the exclusion of other people, they should wish for death, if they are truthful. In 62:7 the answer is given before anyone could give it: they will never wish for it, because of what their hands have sent ahead.",
            "bn": "কুল ইন্নাল মাওতাল্লাযী তাফিররূনা মিনহু ফাইন্নাহূ মুলাকীকুম: বলুন, যে মৃত্যু থেকে তোমরা পালাচ্ছ, তা তোমাদের সাথে অবশ্যই সাক্ষাৎ করবে। ছোট একটি অংশের এটি তৃতীয় ধাপ। ৬২:৬ আয়াতে নবী ﷺ-কে বলা হয়েছে ইয়াহুদিদের উদ্দেশে বলতে: অন্য সব মানুষকে বাদ দিয়ে কেবল তোমরাই আল্লাহর বন্ধু, এই যদি তোমাদের দাবি হয়, তবে মৃত্যু কামনা করো, যদি সত্যবাদী হও। ৬২:৭ আয়াতে কেউ জবাব দেওয়ার আগেই জবাব এসে গেছে: তারা কখনো তা কামনা করবে না, নিজেদের হাতে আগে পাঠানো আমলের কারণে।"
          },
          {
            "en": "Ibn Kathir, in the abridged English of his commentary, which treats 62:5 to 62:8 as one passage, reads the challenge in this way: if you claim that you are on the correct guidance and that Muhammad ﷺ and his Companions are astray, then invoke Allah to bring death on whichever of the two groups is misguided. For the refusal in 62:7 he gives the reason as the disbelief, injustice and sins that they committed. At-Tabari, on this verse, keeps the same addressees: say, O Muhammad, to the Jews.",
            "bn": "ইবন কাসীরের তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৬২:৫ থেকে ৬২:৮ পর্যন্ত একসাথে আলোচনা করে। সেখানে চ্যালেঞ্জটির ব্যাখ্যা এরকম: তোমরা যদি দাবি করো যে তোমরাই সঠিক পথে আছ, আর মুহাম্মাদ ﷺ ও তাঁর সাহাবিরা পথভ্রষ্ট, তবে আল্লাহর কাছে দোয়া করো, দুই দলের মধ্যে যে দল পথভ্রষ্ট, তাদের উপর তিনি মৃত্যু পাঠান। ৬২:৭ আয়াতের অস্বীকৃতির কারণ হিসেবে তিনি উল্লেখ করেন তাদের কুফর, জুলুম ও গুনাহ। তাবারীও এ আয়াতে সম্বোধিতদের একই রাখেন: হে মুহাম্মাদ, ইয়াহুদিদের বলুন।"
          },
          {
            "en": "This needs saying plainly. The passage addresses a particular group in the Prophet's ﷺ own time, the group at-Tabari names, and this article reports only what the commentators wrote about it. The verse describes what the text describes, and it licenses nothing against any living person or community. Its second half, moreover, reaches past that group in the commentators' own words. As-Sa'di, explaining the return, says that after death all of creation is returned on the Day of Resurrection, and no reader stands outside that sentence.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এ অংশ নবী ﷺ-এর নিজের যুগের একটি নির্দিষ্ট দলকে সম্বোধন করেছে, যে দলের নাম তাবারী উল্লেখ করেছেন। এ প্রবন্ধ সেই দল সম্পর্কে তাফসীরকারেরা যা লিখেছেন, শুধু সেটুকুই তুলে ধরে। আয়াতটি যা বর্ণনা করে, কেবল তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। তা ছাড়া আয়াতের দ্বিতীয় অর্ধেক তাফসীরকারদের নিজেদের কথাতেই সেই দলের সীমা ছাড়িয়ে যায়। সা'দী ফিরে যাওয়ার ব্যাখ্যায় বলেন, মৃত্যুর পর কিয়ামতের দিন গোটা সৃষ্টিকে ফিরিয়ে নেওয়া হবে। কোনো পাঠকই সে কথার বাইরে নন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Challenge, Earlier Rounds",
          "bn": "একই চ্যালেঞ্জ, আগের দফায়"
        },
        "p": [
          {
            "en": "Ibn Kathir points out that the challenge had already been put in Surah al-Baqarah, in 2:94 to 2:96: if the home of the Hereafter with Allah is yours alone, then wish for death, if you are truthful. They will never wish for it, because of what their hands have sent ahead, and you will find them the most eager of people for life; one of them would love to be given a thousand years, yet that long life would not move him away from the punishment. He says he explained there that the challenge was to invoke destruction on the misguided party.",
            "bn": "ইবন কাসীর মনে করিয়ে দেন, এই চ্যালেঞ্জ আগেই সূরা বাকারায় এসেছে, ২:৯৪ থেকে ২:৯৬ আয়াতে: আল্লাহর কাছে আখিরাতের ঘর যদি শুধু তোমাদের জন্যই হয়, তবে মৃত্যু কামনা করো, যদি সত্যবাদী হও। নিজেদের হাতে আগে পাঠানো আমলের কারণে তারা কখনো তা কামনা করবে না। জীবনের প্রতি তাদের দেখবেন সবচেয়ে লোভী। তাদের একজন চায় হাজার বছর আয়ু পেতে, অথচ এত দীর্ঘ আয়ুও তাকে শাস্তি থেকে সরিয়ে দিতে পারবে না। ইবন কাসীর বলেন, সেখানে তিনি ব্যাখ্যা করেছেন যে চ্যালেঞ্জটা ছিল পথভ্রষ্ট পক্ষের ধ্বংসের দোয়া করার।"
          },
          {
            "en": "He then sets two further challenges beside it. To the Christians who disputed about 'Isa (AS) there is 3:61: come, let us call our sons and your sons, our women and your women, ourselves and yourselves, then pray humbly and invoke the curse of Allah upon those who lie. To the idolaters there is 19:75: say, whoever is in error, the Most Merciful will extend for him. In each case a claim is put to a test that the claimant cannot pass without staking himself on it, and in this surah the stake is death.",
            "bn": "এর পাশে তিনি আরও দুটি চ্যালেঞ্জ রাখেন। ঈসা (আঃ)-কে নিয়ে যে খ্রিস্টানরা বিতর্ক করেছিল, তাদের জন্য ৩:৬১: এসো, আমরা ডাকি আমাদের সন্তানদের ও তোমাদের সন্তানদের, আমাদের নারীদের ও তোমাদের নারীদের, আমাদের নিজেদের ও তোমাদের নিজেদের, তারপর বিনীতভাবে দোয়া করি আর মিথ্যাবাদীদের উপর আল্লাহর লানত চাই। মুশরিকদের জন্য ১৯:৭৫: বলুন, যে পথভ্রষ্টতায় আছে, দয়াময় তাকে আরও অবকাশ দেন। প্রতিটি ক্ষেত্রে একটা দাবিকে এমন পরীক্ষার সামনে দাঁড় করানো হয়েছে, যেখানে দাবিদারকে নিজেকেই বাজি রাখতে হয়। এই সূরায় সেই বাজি হলো মৃত্যু।"
          },
          {
            "en": "Ibn Kathir's English text also cites, from Imam Ahmad, a report of Ibn 'Abbas in which the Prophet ﷺ says that had the Jews wished for death they would have died, and he adds that al-Bukhari, at-Tirmidhi and an-Nasa'i recorded it. The wordings checked for this article, al-Bukhari 4958 and at-Tirmidhi 3348, carry only the report's first sentence, about Abu Jahl and the angels, and not the sentence about the Jews. So no confirmed hadith wording on this verse is quoted here.",
            "bn": "ইবন কাসীরের ইংরেজি পাঠে ইমাম আহমাদ থেকে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনাও আছে। তাতে নবী ﷺ বলেন, ইয়াহুদিরা মৃত্যু কামনা করলে তারা মারা যেত। ইবন কাসীর যোগ করেন যে বুখারী, তিরমিযী ও নাসাঈও তা বর্ণনা করেছেন। এ প্রবন্ধের জন্য বুখারী ৪৯৫৮ ও তিরমিযী ৩৩৪৮ মিলিয়ে দেখা হয়েছে। দুটিতেই আছে শুধু বর্ণনাটির প্রথম বাক্য, আবু জাহল ও ফেরেশতাদের কথা। ইয়াহুদিদের সম্পর্কিত বাক্যটি সেখানে নেই। তাই এ আয়াত প্রসঙ্গে নিশ্চিত করা কোনো হাদীসের ভাষ্য এখানে উদ্ধৃত করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Running From a Wish",
          "bn": "একটি কামনা থেকে পালানো"
        },
        "p": [
          {
            "en": "Alladhi tafirruna minhu: the death from which you flee. At-Tabari glosses the fleeing with two verbs, fa-takrahunahu wa ta'bawna an tatamannawhu: you hate it and refuse to wish for it. On his reading the flight named here is first of all the refusal just recorded in 62:7, the wish that was never spoken. Ma'arif al-Qur'an makes the same connection in its own words: running away from longing for death, despite the claim that had been made, is tantamount to running away from death itself.",
            "bn": "আল্লাযী তাফিররূনা মিনহু: যে মৃত্যু থেকে তোমরা পালাচ্ছ। তাবারী এই পালানোর ব্যাখ্যা দেন দুটি ক্রিয়া দিয়ে: ফাতাকরাহূনাহু ওয়া তা'বাওনা আন তাতামান্নাওহু, অর্থাৎ তোমরা তা অপছন্দ করো এবং তা কামনা করতে অস্বীকার করো। তাঁর পাঠে এখানে যে পালানোর কথা, তা সবার আগে ৬২:৭ আয়াতে বলা সেই অস্বীকৃতি, যে কামনা কখনো মুখে আসেনি। মাআরিফুল কুরআনও নিজের ভাষায় একই যোগসূত্র টানে। দাবি করার পরও মৃত্যুর আকাঙ্ক্ষা থেকে পালানো আসলে মৃত্যু থেকেই পালানোর শামিল।"
          },
          {
            "en": "As-Sa'di carries the thought to its end. Even though they do not wish for death, because of what their hands have sent ahead, and flee from it to the utmost of fleeing, that does not save them; death must meet them, the death that Allah has made binding on His servants and written for them. The Muyassar says it in three words, la mafarra minhu: there is no escape from it. Whatever the fleeing was, the refusal of a wish or, as Ma'arif puts it, a flight from death itself, the commentators agree on where it ends.",
            "bn": "সা'দী ভাবনাটাকে শেষ পর্যন্ত নিয়ে যান। নিজেদের হাতে আগে পাঠানো আমলের কারণে তারা মৃত্যু কামনা করে না, বরং যতদূর সম্ভব তা থেকে পালায়। কিন্তু এতে তারা বাঁচবে না। মৃত্যু তাদের সাথে সাক্ষাৎ করবেই, সেই মৃত্যু যা আল্লাহ বান্দাদের উপর অবধারিত করেছেন এবং তাদের জন্য লিখে রেখেছেন। মুয়াসসার কথাটা বলে মাত্র তিনটি শব্দে: লা মাফাররা মিনহু, এ থেকে পালানোর কোনো জায়গা নেই। পালানোটা যা-ই হোক, কামনাকে অস্বীকার করা কিংবা মাআরিফের ভাষায় খোদ মৃত্যু থেকে পালানো, কোথায় গিয়ে তা থামে, সে বিষয়ে তাফসীরকারেরা একমত।"
          }
        ]
      },
      {
        "h": {
          "en": "A Fa Where None Is Expected",
          "bn": "অপ্রত্যাশিত জায়গায় 'ফা'"
        },
        "p": [
          {
            "en": "Al-Qurtubi stops at a small particle. He cites the grammarian az-Zajjaj: one does not say inna Zaydan fa-muntaliqun, with a fa before the predicate, and yet here the verse says fa-innahu mulaqikum. The reason, az-Zajjaj explains, is that alladhi, the relative word, carries the sense of a condition and its consequence, so the meaning is: if you flee from it, it will meet you. That turn, he says, makes the sentence an emphatic indication that fleeing from death is of no use.",
            "bn": "কুরতুবী একটি ছোট অব্যয়ের কাছে থামেন। তিনি ব্যাকরণবিদ যাজ্জাজের কথা উদ্ধৃত করেন: আরবিতে ইন্না যাইদান ফামুনতালিকুন বলা হয় না, অর্থাৎ বিধেয়ের আগে 'ফা' বসানো হয় না। অথচ এখানে আয়াত বলছে ফাইন্নাহূ মুলাকীকুম। যাজ্জাজের ব্যাখ্যা হলো, আল্লাযী শব্দটি শর্ত ও তার ফলের অর্থ বহন করে। তাই কথার মানে দাঁড়ায়: তোমরা যদি এ থেকে পালাও, তবে তা তোমাদের সাথে সাক্ষাৎ করবে। তাঁর মতে এই গঠন জোর দিয়ে বুঝিয়ে দেয় যে মৃত্যু থেকে পালিয়ে কোনো লাভ নেই।"
          },
          {
            "en": "Al-Qurtubi then adds a possibility of his own: the statement may be complete at alladhi tafirruna minhu, with a fresh start at fa-innahu mulaqikum. Read that way, the verse names the death and the running, pauses, and then delivers the verdict as a sentence of its own. He sets beside it a line of the poet Zuhayr: whoever dreads the causes of death, they reach him, even if he seeks the ropes of the sky with a ladder. The grammar and the poetry make the same point by different roads.",
            "bn": "তারপর কুরতুবী নিজের দিক থেকে আরেকটি সম্ভাবনা যোগ করেন: কথাটা আল্লাযী তাফিররূনা মিনহু-তে শেষ হয়ে ফাইন্নাহূ মুলাকীকুম থেকে নতুন করে শুরু হতে পারে। এভাবে পড়লে আয়াত আগে মৃত্যু আর পালানোর কথা বলে, একটু থামে, তারপর রায়টা আলাদা বাক্যে শোনায়। এর পাশে তিনি কবি যুহাইরের একটি পঙক্তি রাখেন: যে মৃত্যুর উপকরণকে ভয় পায়, সেগুলো তার কাছে পৌঁছবেই, সিঁড়ি বেয়ে আকাশের রশি ধরতে চাইলেও। ব্যাকরণ আর কবিতা ভিন্ন পথে একই কথায় পৌঁছায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Death Keeps Its Own Appointment",
          "bn": "মৃত্যু তার নির্ধারিত সময় রক্ষা করে"
        },
        "p": [
          {
            "en": "Fa-innahu mulaqikum: it will surely meet you. At-Tabari glosses mulaqikum as wa nazilun bikum, and it will descend upon you. The Muyassar names the hour: it is coming to you 'inda maji'i ajalikum, when your appointed terms arrive. Ma'arif al-Qur'an adds that if it does not happen at once it will certainly happen sometime later, so that it is impossible for anyone to avoid or avert death in any way. In each gloss it is death that moves, and the timing belongs to the term already set.",
            "bn": "ফাইন্নাহূ মুলাকীকুম: তা অবশ্যই তোমাদের সাথে সাক্ষাৎ করবে। তাবারী মুলাকীকুম-এর ব্যাখ্যা দেন ওয়া নাযিলুন বিকুম দিয়ে, অর্থাৎ তা তোমাদের উপর নেমে আসবে। মুয়াসসার সময়টাও উল্লেখ করে: ইনদা মাজীই আজালিকুম, তোমাদের নির্ধারিত মেয়াদ এলে তা তোমাদের কাছে আসছে। মাআরিফুল কুরআন যোগ করে, এখনই না হলে পরে কোনো এক সময় তা ঘটবেই। কাজেই কোনোভাবে মৃত্যু এড়ানো বা ঠেকানো কারও পক্ষে সম্ভব নয়। প্রতিটি ব্যাখ্যায় এগিয়ে আসে মৃত্যু নিজে, আর সময়টা ঠিক হয়ে আছে আগে থেকে বেঁধে দেওয়া মেয়াদে।"
          },
          {
            "en": "Ibn Kathir, in both the Arabic and the English, pairs the verse with 4:78: wherever you may be, death will overtake you, even if you should be within towers of lofty construction. The Arabic text adds a report from at-Tabarani's Mu'jam, through Samura, likening one who flees from death to a fox pursued by the earth for a debt. Ibn Kathir gives no grading for it, and none could be confirmed for this article, so it is mentioned here only as something he records, not as a hadith.",
            "bn": "ইবন কাসীর আরবি ও ইংরেজি দুই পাঠেই আয়াতটিকে ৪:৭৮-এর সাথে মিলিয়ে পড়েন: তোমরা যেখানেই থাকো, মৃত্যু তোমাদের নাগাল পাবে, সুউচ্চ সুদৃঢ় দুর্গে থাকলেও। আরবি পাঠে তিনি তাবারানীর মু'জাম থেকে সামুরা (রাঃ)-এর সূত্রে একটি বর্ণনাও আনেন। তাতে মৃত্যু থেকে পলায়নকারীকে তুলনা করা হয়েছে এমন এক শিয়ালের সাথে, যার পিছু নিয়েছে মাটি, ঋণ আদায়ের জন্য। ইবন কাসীর এর কোনো মান উল্লেখ করেননি, আর এ প্রবন্ধের জন্যও তা নিশ্চিত করা যায়নি। তাই এখানে এটি শুধু তাঁর উদ্ধৃত একটি বর্ণনা হিসেবে এল, হাদীস হিসেবে নয়।"
          },
          {
            "en": "Al-Qurtubi closes his comment with verses of the poet Tarafa. Death suffices, so know it, as an admonisher for the one on whom death has been decreed. So remember death and be wary of it, for in death there are lessons for the one who has understanding. Everything will one day meet its end, whether at home or on the back of a journey, and death lies in wait all around him; caution does not save him from death. The lines are a poet's, but al-Qurtubi chose them to stand beside this verse.",
            "bn": "কুরতুবী তাঁর আলোচনা শেষ করেন কবি তারাফার কয়েকটি পঙক্তি দিয়ে। জেনে রেখো, যার উপর মৃত্যু নির্ধারিত, তার জন্য উপদেশদাতা হিসেবে মৃত্যুই যথেষ্ট। তাই মৃত্যুকে স্মরণ করো, তা থেকে সাবধান থাকো, কেননা বুদ্ধিমানের জন্য মৃত্যুর মধ্যে আছে শিক্ষা। ঘরে থাকুক বা সফরের পিঠে, প্রতিটি জিনিস একদিন তার পরিণতির মুখোমুখি হবে। মৃত্যু চারপাশে ওত পেতে থাকে, সতর্কতা কাউকে মৃত্যু থেকে বাঁচায় না। পঙক্তিগুলো একজন কবির, তবে এ আয়াতের পাশে কুরতুবী নিজেই সেগুলো বেছে রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Leaning Walls and Open Fires",
          "bn": "হেলে পড়া দেয়াল আর জ্বলন্ত আগুন"
        },
        "p": [
          {
            "en": "Does the verse, then, forbid a person to step out of danger? Ma'arif al-Qur'an takes up the question directly. There are many ordinary causes of death, it says, and both reason and the Shari'ah require a person to avoid them. It mentions, without naming a collection, that the Prophet ﷺ once passed under a leaning wall and went by it quickly, lest it fall on him. Likewise, if a fire breaks out somewhere, reason and the Shari'ah both say that one should get away from it.",
            "bn": "তাহলে কি এ আয়াত বিপদ থেকে সরে দাঁড়াতেও নিষেধ করে? মাআরিফুল কুরআন সরাসরি এ প্রশ্নের জবাব দেয়। মৃত্যুর অনেক স্বাভাবিক কারণ আছে, আর বিবেক ও শরীয়ত দুটোই মানুষকে সেগুলো থেকে দূরে থাকতে বলে। কোনো হাদীসগ্রন্থের নাম না নিয়ে মাআরিফ উল্লেখ করে, নবী ﷺ একবার একটি হেলে পড়া দেয়ালের নিচ দিয়ে যাচ্ছিলেন। দেয়ালটা গায়ে ভেঙে পড়তে পারে ভেবে তিনি দ্রুত জায়গাটা পার হয়ে যান। তেমনি কোথাও আগুন লাগলে বিবেক ও শরীয়ত দুটোরই কথা হলো, সেখান থেকে সরে যাওয়া।"
          },
          {
            "en": "Such escapes, Ma'arif explains, are not the fleeing this verse denounces, provided faith is sound and a person believes that when the appointed time comes it cannot be escaped. Nobody knows whether this fire or that poison is the destined cause, so moving away from it is not running from death. Plague, it says, is a separate issue, treated in the books of jurisprudence and hadith and at length by the author of Ruh al-Ma'ani, and touched on in its own discussion of 2:243 and 2:244, which open with those who left their homes in thousands, fearing death.",
            "bn": "মাআরিফের ব্যাখ্যায়, এভাবে বিপদ এড়ানো আয়াতে নিন্দিত পালানোর মধ্যে পড়ে না, যদি ঈমান ঠিক থাকে আর বিশ্বাস থাকে যে নির্ধারিত সময় এলে তা এড়ানো যাবে না। এই আগুন বা ওই বিষই মৃত্যুর নির্ধারিত কারণ কি না, কেউ জানে না। তাই তা থেকে সরে যাওয়া মৃত্যু থেকে পালানো নয়। মহামারির প্রশ্নটা অবশ্য আলাদা, মাআরিফ বলে। ফিকহ ও হাদীসের গ্রন্থে এবং রূহুল মাআনীর লেখকের বিস্তারিত আলোচনায় তা এসেছে। মাআরিফ নিজেও ২:২৪৩ ও ২:২৪৪ আয়াতের আলোচনায় তা ছুঁয়ে গেছে। সে আয়াতের শুরুতে আছে হাজার হাজার মানুষের কথা, যারা মৃত্যুর ভয়ে ঘর ছেড়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Returned to the One Who Knows",
          "bn": "যিনি সব জানেন, তাঁর কাছে ফেরা"
        },
        "p": [
          {
            "en": "Thumma turadduna ila 'alimi-l-ghaybi wash-shahadah: then you will be returned to the Knower of the unseen and the witnessed. At-Tabari says that your Lord will return you, after your death, to Him who knows the unseen of the heavens and the earth, and the witnessed, which he defines as what was seen and became apparent to the eye, not hidden from the sight of those who look. The Muyassar places the return on the Day of Resurrection, to Allah, who knows what was absent and what was present.",
            "bn": "সুম্মা তুরাদ্দূনা ইলা আলিমিল গাইবি ওয়াশ শাহাদাহ: তারপর তোমাদের ফিরিয়ে নেওয়া হবে অদৃশ্য ও দৃশ্যের জ্ঞানীর কাছে। তাবারী বলেন, মৃত্যুর পর তোমাদের রব তোমাদের ফিরিয়ে নেবেন তাঁর কাছে, যিনি আসমান ও জমিনের অদৃশ্য জানেন, আর জানেন দৃশ্যমানকেও। দৃশ্যমানের সংজ্ঞা তিনি দেন এভাবে: যা দেখা গেছে, চোখের সামনে প্রকাশ পেয়েছে, দর্শকদের দৃষ্টি থেকে আড়ালে থাকেনি। মুয়াসসার এই ফেরার সময় বলে দেয় কিয়ামতের দিন। ফেরা হবে আল্লাহর কাছে, যিনি জানেন যা অনুপস্থিত ছিল আর যা উপস্থিত ছিল।"
          },
          {
            "en": "At-Tabari also records, through Ma'mar, that Qatada recited this clause and said: Allah has humbled the son of Adam by death. The narrator adds that he believed Qatada traced the saying further back, but the chain is not followed here, and the sentence stands as Qatada's. It fits the passage closely. A people had claimed a standing with Allah above all others; the reply was not an argument about rank but the event that no rank exempts, followed by a return that nobody makes on his own terms.",
            "bn": "তাবারী মা'মারের সূত্রে আরও উল্লেখ করেন, কাতাদা এই অংশটি তিলাওয়াত করে বলেছিলেন: আল্লাহ মৃত্যু দিয়ে আদমসন্তানকে অবনত করেছেন। বর্ণনাকারী যোগ করেন, তাঁর ধারণা কাতাদা কথাটা আরও ঊর্ধ্বতন সূত্রে বর্ণনা করেছিলেন। তবে সে সূত্রের খোঁজ এখানে নেওয়া হয়নি, তাই বাক্যটি কাতাদার কথা হিসেবেই থাকল। অংশটির সাথে কথাটা খুব মানানসই। একদল লোক দাবি করেছিল, আল্লাহর কাছে তাদের মর্যাদা সবার উপরে। জবাবে মর্যাদা নিয়ে কোনো তর্ক আসেনি। এসেছে এমন এক ঘটনার কথা, যা থেকে কোনো মর্যাদাই রেহাই দেয় না। তারপর এমন এক ফেরা, যা কেউ নিজের শর্তে করে না।"
          },
          {
            "en": "Fa-yunabbi'ukum bima kuntum ta'malun: and He will inform you of what you used to do. At-Tabari explains that He will tell you then what deeds you did in the world, the bad and the good, because He encompasses them all, and then He will recompense the doer of good for his good and the doer of evil as he deserves. As-Sa'di says the informing covers good and evil, little and much. The Muyassar adds the same last step: He will inform you of your deeds and will recompense you for them.",
            "bn": "ফাইউনাব্বিউকুম বিমা কুনতুম তা'মালূন: তারপর তিনি তোমাদের জানিয়ে দেবেন তোমরা যা করতে। তাবারী ব্যাখ্যা করেন, দুনিয়ায় তোমরা যা কিছু আমল করেছ, মন্দ ও ভালো, সেদিন তিনি তোমাদের তা জানিয়ে দেবেন, কারণ সবকিছুই তাঁর জ্ঞানের আওতায়। তারপর তিনি সৎকর্মশীলকে তার সৎকর্মের প্রতিদান দেবেন, আর অসৎকর্মশীলকে দেবেন সে যার উপযুক্ত। সা'দী বলেন, এই জানানোর মধ্যে আছে ভালো ও মন্দ, অল্প ও বেশি সবকিছু। মুয়াসসারও শেষ ধাপটা যোগ করে: তিনি তোমাদের আমলের খবর দেবেন এবং সেগুলোর প্রতিদান দেবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Challenge, Turned Inward",
          "bn": "চ্যালেঞ্জটা নিজের দিকে"
        },
        "p": [
          {
            "en": "The verse is spoken to others, but its question travels. In 62:6 a group was asked to stake its claim on a wish for death, and 62:7 said the wish would never come, because of what their hands had sent ahead. A reader can put the same test to himself without any claim of rank: if the meeting that at-Tabari calls a descent upon you came tonight, what have my own hands sent ahead of me?",
            "bn": "আয়াতটি বলা হয়েছে অন্যদের উদ্দেশে, কিন্তু এর প্রশ্নটা সবার কাছে পৌঁছায়। ৬২:৬ আয়াতে একটি দলকে বলা হয়েছিল, মৃত্যু কামনা করে নিজেদের দাবির সত্যতা প্রমাণ করো। ৬২:৭ জানিয়ে দিল, নিজেদের হাতে আগে পাঠানো আমলের কারণে সে কামনা কখনো আসবে না। কোনো মর্যাদার দাবি ছাড়াই একজন পাঠক নিজেকে একই পরীক্ষায় ফেলতে পারেন। তাবারী যে সাক্ষাৎকে বলেছেন তোমাদের উপর নেমে আসা, তা যদি আজ রাতেই আসে, তবে আমার নিজের হাত আমার আগে কী পাঠিয়ে রেখেছে?"
          },
          {
            "en": "The verse leaves no room for the hope that the meeting can be put off by not thinking about it; as-Sa'di's word for death is that it is written. What remains open is the record to be read out at the return, and that is still being written, deed by deed. The surah turns next, in 62:9, to the Friday call: leave off trade and hasten to the remembrance of Allah.",
            "bn": "চিন্তা না করলেই সাক্ষাৎটা পিছিয়ে যাবে, এমন আশার কোনো জায়গা আয়াতটি রাখেনি। সা'দীর ভাষায় মৃত্যু লিখে রাখা আছে। যা এখনো খোলা, তা হলো সেই আমলনামা, যা ফেরার দিন পড়ে শোনানো হবে। সেটা এখনো লেখা হচ্ছে, একেকটি আমলে। এরপর ৬২:৯ আয়াতে সূরাটি চলে যায় জুমুআর আহ্বানে: বেচাকেনা ছেড়ে আল্লাহর জিকিরের দিকে দ্রুত চলো।"
          }
        ]
      }
    ]
  },
  "62:9": {
    "sections": [
      {
        "h": {
          "en": "After the Flight From Death",
          "bn": "মৃত্যু থেকে পালানোর পরে"
        },
        "p": [
          {
            "en": "Ya ayyuha-lladhina amanu, idha nudiya lis-salati min yawmi-l-jumu'ah: O you who have believed, when the call is made for the prayer on the day of Jumu'ah. The surah opened at 62:1 with everything in the heavens and the earth glorifying Allah, the King, the Holy. Its last address, at 62:8, told those who flee death that it will meet them, and that they will be returned to the Knower of the unseen. Now the voice turns to the believers and gives them an appointment that comes round every week.",
            "bn": "ইয়া আইয়ুহাল্লাযীনা আমানূ, ইযা নূদিয়া লিস-সালাতি মিন ইয়াওমিল জুমুআহ: হে মুমিনগণ, জুমার দিনে যখন নামাযের জন্য ডাকা হয়। সূরাটি ৬২:১ আয়াতে শুরু হয়েছিল এই কথায় যে আসমান ও জমিনের সবকিছু আল্লাহর তাসবীহ করে, যিনি মালিক, যিনি পবিত্র। ঠিক আগের আয়াতে, ৬২:৮-এ, যারা মৃত্যু থেকে পালায় তাদের বলা হয়েছে, মৃত্যু তাদের ধরবেই, তারপর তাদের ফেরানো হবে গায়েব ও প্রকাশ্যের জ্ঞাতার কাছে। এবার কথা ঘুরে যায় মুমিনদের দিকে। তাদের হাতে তুলে দেওয়া হয় এমন এক সাক্ষাতের সময়, যা প্রতি সপ্তাহে ফিরে আসে।"
          },
          {
            "en": "Al-Muyassar paraphrases the whole verse in a few lines: you who believed Allah and His Messenger and acted on His law, when the muezzin calls for the prayer on Friday, go to hear the khutbah and perform the prayer, and leave selling, and buying too, and everything that keeps you from it. Al-Qurtubi notes that Allah addressed the believers here and not the unbelievers, to honour them, and that He named this call although it already falls under the general 'when you call to the prayer' of 5:58, to show that it is obligatory.",
            "bn": "মুয়াসসার পুরো আয়াতটা কয়েক লাইনে খুলে বলে। যারা আল্লাহ ও তাঁর রসূলকে সত্য বলে মেনেছ আর তাঁর শরীয়ত অনুযায়ী আমল করেছ, জুমার দিন মুয়াজ্জিন যখন নামাযের ডাক দেয়, তখন খুতবা শুনতে আর নামায আদায় করতে চলে যাও। বেচা ছেড়ে দাও, কেনাও ছেড়ে দাও, আর যা কিছু তোমাদের এ থেকে আটকে রাখে তাও। কুরতুবী লক্ষ করেন, আল্লাহ এখানে কাফিরদের নয়, মুমিনদের সম্বোধন করেছেন, তাদের সম্মান দিতে। আর ৫:৫৮ আয়াতের 'যখন তোমরা নামাযের দিকে ডাক দাও' কথাটির মধ্যে এ ডাক আগেই পড়ে যায়। তবু আলাদা করে এর উল্লেখ করেছেন, যাতে বোঝা যায় এটা ফরজ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Day That Gathers",
          "bn": "যে দিন মানুষকে জড়ো করে"
        },
        "p": [
          {
            "en": "Ibn Kathir explains the name first. Al-Jumu'ah comes from al-jam', gathering: the people of Islam gather on it once a week in the great places of worship. On it, he says, creation was completed, since it is the sixth of the six days in which Allah created the heavens and the earth. On it Adam (AS) was created, entered the Garden and was sent out of it; on it the Hour will come; and in it is an hour when a believer who asks Allah for good is given it, as sound hadiths establish. Its old name, he adds, was al-'Arubah.",
            "bn": "ইবন কাসীর আগে নামটা ব্যাখ্যা করেন। আল-জুমুআ শব্দ এসেছে আল-জাম' থেকে, যার মানে জড়ো করা। মুসলমানরা সপ্তাহে একবার এ দিনে বড় বড় ইবাদতের জায়গায় একত্র হয়। তিনি বলেন, এ দিনেই সৃষ্টি পূর্ণ হয়েছিল, কারণ যে ছয়টি দিনে আল্লাহ আসমান-জমিন সৃষ্টি করেছেন, এটা তার ষষ্ঠ দিন। এ দিনে আদম (আঃ)-কে সৃষ্টি করা হয়, এ দিনেই তিনি জান্নাতে প্রবেশ করেন, আবার এ দিনেই সেখান থেকে বের হন। কিয়ামতও হবে এ দিনে। আর এ দিনে এমন একটা মুহূর্ত আছে, যখন কোনো মুমিন বান্দা আল্লাহর কাছে কল্যাণ চাইলে তা পেয়ে যায়। সহীহ হাদীসগুলো এসব প্রমাণ করে, বলেন ইবন কাসীর। তিনি যোগ করেন, পুরোনো আরবিতে দিনটির নাম ছিল আল-আরূবা।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both carry two accounts of who first used the name. Abu Salamah says it was Ka'b ibn Lu'ayy, the first to say amma ba'd. Ibn Sirin says it was the people of Madinah before the Prophet ﷺ arrived: the Jews have a day each week, they said, and the Christians another, so let us make a day of our own to remember Allah and pray. They gathered to As'ad ibn Zurarah (RA), who led them in two rak'ahs and reminded them, and they called it the day of al-Jumu'ah. Al-Baghawi ends: then Allah revealed concerning it afterwards.",
            "bn": "কে প্রথম এ নাম ব্যবহার করেছিল, এ নিয়ে কুরতুবী ও বাগাভী দুজনেই দুটি বর্ণনা আনেন। আবু সালামা বলেন, তিনি কা'ব ইবন লুআই, যিনি প্রথম 'আম্মা বা'দ' বলেছিলেন। ইবন সীরীন বলেন, নবী ﷺ আসার আগে মদীনার লোকেরাই এ নাম দিয়েছিল। তারা বলাবলি করল, ইহুদিদের সপ্তাহে একটা দিন আছে, খ্রিস্টানদেরও একটা। চলো, আমরাও নিজেদের একটা দিন ঠিক করি, যেদিন আল্লাহকে স্মরণ করব আর নামায পড়ব। তারা আসআদ ইবন যুরারা (রাঃ)-এর কাছে জড়ো হল। তিনি তাদের নিয়ে দুই রাকআত নামায পড়লেন আর নসিহত করলেন। সেদিন থেকে তারা দিনটির নাম রাখল জুমুআ। বাগাভী বর্ণনাটি শেষ করেন এ কথায়: পরে আল্লাহ এ বিষয়ে আয়াত নাযিল করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Last Who Come First",
          "bn": "শেষে এসেও সবার আগে"
        },
        "p": [
          {
            "en": "Ibn Kathir then says why this day. It is established, he writes, that the nations before us were commanded to keep it and strayed from it: the Jews chose Saturday, on which no creation took place, and the Christians Sunday, on which creation began, while Allah chose for this ummah Friday, on which He completed creation. Ma'arif al-Qur'an repeats the point from him. Ibn Kathir supports it with a hadith of Abu Hurayrah (RA) that, he says, al-Bukhari and Muslim both record, and he marks the wording he gives first as al-Bukhari's.",
            "bn": "এরপর ইবন কাসীর বলেন, দিনটা কেন এটাই। তাঁর ভাষায় এ কথা প্রমাণিত যে আমাদের আগের উম্মতদেরও এ দিন পালনের হুকুম দেওয়া হয়েছিল, কিন্তু তারা পথ হারিয়েছিল। ইহুদিরা বেছে নিল শনিবার, যেদিন কোনো সৃষ্টি হয়নি। খ্রিস্টানরা বেছে নিল রবিবার, যেদিন সৃষ্টির শুরু। আর আল্লাহ এ উম্মতের জন্য বেছে দিলেন শুক্রবার, যেদিন তিনি সৃষ্টি পূর্ণ করেছেন। মাআরিফুল কুরআন তাঁর কাছ থেকেই কথাটা উদ্ধৃত করে। ইবন কাসীর এর পক্ষে আবু হুরায়রা (রাঃ)-এর একটি হাদীস আনেন। তিনি বলেন, বুখারী ও মুসলিম দুজনেই এটি বর্ণনা করেছেন, আর প্রথমে যে শব্দগুলো দেন, সেগুলো বুখারীর।"
          },
          {
            "en": "Sahih al-Bukhari 876, quoted whole: 'Narrated Abu Huraira: I heard Allah's Messenger ﷺ saying, \"We (Muslims) are the last (to come) but (will be) the foremost on the Day of Resurrection though the former nations were given the Holy Scriptures before us. And this was their day (Friday) the celebration of which was made compulsory for them but they differed about it. So Allah gave us the guidance for it (Friday) and all the other people are behind us in this respect: the Jews' (holy day is) tomorrow (i.e. Saturday) and the Christians' (is) the day after tomorrow (i.e. Sunday).\"'",
            "bn": "সহীহ বুখারী ৮৭৬, পুরোটা: আবু হুরায়রা (রাঃ) বলেন, আমি আল্লাহর রসূল ﷺ-কে বলতে শুনেছি, \"আমরা (দুনিয়ায়) সবার শেষে এসেছি, কিন্তু কিয়ামতের দিন আমরাই থাকব সবার আগে। অথচ আগের উম্মতদের কিতাব দেওয়া হয়েছিল আমাদের আগে। এটাই (শুক্রবার) ছিল তাদের সেই দিন, যার পালন তাদের উপর ফরজ করা হয়েছিল। কিন্তু তারা এ নিয়ে মতভেদ করল। তখন আল্লাহ আমাদের এ দিনের হিদায়াত দিলেন। এ ব্যাপারে অন্য সবাই আমাদের পেছনে: ইহুদিদের দিন আগামীকাল (শনিবার), আর খ্রিস্টানদের তার পরের দিন (রবিবার)।\""
          }
        ]
      },
      {
        "h": {
          "en": "Which Call Is Meant",
          "bn": "কোন ডাকের কথা বলা হল"
        },
        "p": [
          {
            "en": "Nudiya, it was called, is passive, and the commentators name the call. At-Tabari: it is the call to the Friday prayer made when the imam sits on the minbar for the khutbah. Al-Baghawi says the same, and both he and al-Qurtubi read min yawmi as 'on the day', comparing 46:4, show me what they created of the earth. Ibn Kathir is the most specific: the call meant is the one made before the Messenger of Allah ﷺ when he came out and sat on the minbar; the earlier call was added by 'Uthman (RA) because the people had become many.",
            "bn": "নূদিয়া, অর্থাৎ ডাকা হল, ক্রিয়াটি কর্মবাচ্যে। কোন ডাক, তাফসীরকারেরা তা বলে দেন। তাবারীর মতে, ইমাম যখন খুতবার জন্য মিম্বারে বসেন, তখন জুমার নামাযের দিকে যে ডাক দেওয়া হয়, সেটাই। বাগাভীও একই কথা বলেন। তিনি ও কুরতুবী দুজনেই 'মিন ইয়াওমি' কথাটির অর্থ করেন 'দিনে', আর তুলনা টানেন ৪৬:৪ আয়াতের সাথে: আমাকে দেখাও, জমিনে তারা কী সৃষ্টি করেছে। ইবন কাসীর সবচেয়ে নির্দিষ্ট করে বলেন। আল্লাহর রসূল ﷺ বেরিয়ে এসে মিম্বারে বসলে তাঁর সামনে যে আজান দেওয়া হত, সেটাই এখানে উদ্দেশ্য। আগের আজানটি পরে উসমান (রাঃ) যোগ করেন, কারণ মানুষ তখন অনেক বেড়ে গিয়েছিল।"
          },
          {
            "en": "Ibn Kathir and al-Baghawi both cite al-Bukhari for this. Sahih al-Bukhari 912, quoted whole: 'Narrated As-Saib bin Yazid: In the lifetime of the Prophet, Abu Bakr and 'Umar, the Adhan for the Jumua prayer used to be pronounced when the Imam sat on the pulpit. But during the Caliphate of 'Uthman when the Muslims increased in number, a third Adhan at Az-Zaura' was added. Abu 'Abdullah said, \"Az-Zaura' is a place in the market of Medina.\"' The copies quoted by Ibn Kathir and al-Baghawi say 'second'; al-Qurtubi explains that the report calls it third because it counts the iqamah.",
            "bn": "ইবন কাসীর ও বাগাভী দুজনেই এ বিষয়ে বুখারীর বর্ণনা আনেন। সহীহ বুখারী ৯১২, পুরোটা: সাইব ইবন ইয়াযীদ (রাঃ) বলেন, নবী ﷺ, আবু বকর ও উমরের যুগে জুমার আজান দেওয়া হত ইমাম মিম্বারে বসলে। উসমানের খিলাফতে মুসলমানদের সংখ্যা বেড়ে গেলে যাওরা নামের জায়গায় তৃতীয় একটি আজান যোগ করা হয়। আবু আবদুল্লাহ (বুখারী) বলেন, যাওরা মদীনার বাজারের একটি জায়গা। ইবন কাসীর ও বাগাভী যে পাঠ উদ্ধৃত করেন, তাতে আছে 'দ্বিতীয়'। কুরতুবী ব্যাখ্যা দেন, বর্ণনায় একে তৃতীয় বলা হয়েছে ইকামতকেও গোনায় ধরে।"
          },
          {
            "en": "From here the views part. Makhul, in Ibn Kathir, says there was one muezzin when the imam came out, then the iqamah, and that was the call at which buying and selling became forbidden; 'Uthman ordered a call before the imam came out so that people would gather. Ibn Zayd, in at-Tabari, says the Prophet's time knew only two calls, the adhan as he sat on the minbar and the iqamah, and that the other is something people introduced later. Ma'arif al-Qur'an says no Companion objected to 'Uthman's call, and moves the ban on trade to that first adhan.",
            "bn": "এখান থেকে মত ভাগ হয়ে যায়। ইবন কাসীরের উদ্ধৃতিতে মাকহূল বলেন, ইমাম বের হলে একজন মুয়াজ্জিন আজান দিতেন, তারপর ইকামত হত। এই সেই ডাক, যা শোনার পর বেচাকেনা হারাম হয়ে যায়। মানুষ যাতে জড়ো হতে পারে, সেজন্য উসমান (রাঃ) ইমাম বের হওয়ার আগে আরেকটি ডাকের হুকুম দেন। তাবারীর উদ্ধৃতিতে ইবন যায়দ বলেন, নবী ﷺ-এর যুগে ডাক ছিল মাত্র দুটি: তিনি মিম্বারে বসলে আজান, আর নামাযের ইকামত। অন্যটি মানুষ পরে চালু করেছে। মাআরিফুল কুরআন বলে, উসমান (রাঃ)-এর এ আজানে কোনো সাহাবী আপত্তি করেননি। তাই সে বেচাকেনার নিষেধ শুরু করে ওই প্রথম আজান থেকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Fas'aw: Going With Intent",
          "bn": "ফাসআও: মন স্থির করে চলা"
        },
        "p": [
          {
            "en": "Fas'aw ila dhikri-llah: so proceed to the remembrance of Allah. Ibn Kathir glosses it: aim for it, set out for it, give it your care as you go. Sa'y here, he says, is not fast walking but concern for the prayer, as in 17:19, whoever wants the Hereafter and strives for it as it should be striven for. At-Tabari reads it as go and work for it, the root sense of sa'y in this place being action, and Shurahbil ibn Muslim tells him: strive in deeds; it is not the sa'y of walking.",
            "bn": "ফাসআও ইলা যিকরিল্লাহ: তবে আল্লাহর জিকিরের দিকে চলো। ইবন কাসীর অর্থ করেন: এর দিকে লক্ষ্য স্থির করো, রওনা দাও, যেতে যেতে মনোযোগ এর দিকেই রাখো। তাঁর মতে এখানে সা'ই মানে দ্রুত হাঁটা নয়, নামাযের প্রতি গুরুত্ব দেওয়া। যেমন ১৭:১৯ আয়াতে আছে: যে আখিরাত চায় আর তার জন্য যথাযথ চেষ্টা করে। তাবারী অর্থ করেন, চলে যাও আর এর জন্য আমল করো। তাঁর মতে এ জায়গায় সা'ই শব্দের মূল অর্থ আমল। শুরাহবীল ইবন মুসলিম তাঁকে জানান: আমলে চেষ্টা করো, এটা হাঁটার সা'ই নয়।"
          },
          {
            "en": "Behind this lies a well-known reading. Ibn Kathir reports that 'Umar and Ibn Mas'ud (RA) recited fa-mdu ila dhikri-llah, so go on to the remembrance of Allah. At-Tabari gives the chains: Salim ibn 'Abdullah never heard 'Umar recite it except as famdu, and Ibn Mas'ud is reported saying that had he read fas'aw, he would have run until his cloak fell. Told that Ubayy recited fas'aw, 'Umar answered that Ubayy was the best reciter among them and the most knowing of what was abrogated, but that it is famdu.",
            "bn": "এর পেছনে একটি প্রসিদ্ধ পাঠ আছে। ইবন কাসীর জানান, উমর ও ইবন মাসউদ (রাঃ) পড়তেন 'ফামদূ ইলা যিকরিল্লাহ', অর্থাৎ আল্লাহর জিকিরের দিকে এগিয়ে যাও। তাবারী সনদসহ বর্ণনাগুলো দেন। সালিম ইবন আবদুল্লাহ বলেন, তিনি উমর (রাঃ)-কে ফামদূ ছাড়া অন্যভাবে কখনো পড়তে শোনেননি। ইবন মাসউদ (রাঃ) সম্পর্কে বর্ণিত, তিনি বলতেন, ফাসআও পড়লে আমি এমন দৌড় দিতাম যে গায়ের চাদর পড়ে যেত। উমর (রাঃ)-কে বলা হল, উবাই তো পড়েন ফাসআও। তিনি বললেন, উবাই আমাদের সেরা কারী, মানসূখ বিষয়েও আমাদের মধ্যে সবচেয়ে বেশি জানেন, তবে শব্দটা ফামদূ।"
          },
          {
            "en": "Al-Qurtubi weighs these reports. He calls them all explanation from the Companions, not recitation of revealed Qur'an, and quotes Abu Bakr al-Anbari: the ummah agreed on fas'aw as transmitted from Allah and His Messenger ﷺ, and famdu is not sound from Ibn Mas'ud, since Ibrahim an-Nakha'i heard nothing from him; it comes from 'Umar. The Arabs agree, al-Qurtubi adds, that sa'y can mean going, though never without earnestness and briskness, and he cites the poet Zuhayr for sa'y as going with effort, not racing.",
            "bn": "কুরতুবী এ বর্ণনাগুলো যাচাই করেন। তাঁর মতে এগুলো সবই সাহাবীদের ব্যাখ্যা, নাযিলকৃত কুরআনের তিলাওয়াত নয়। তিনি আবু বকর আল-আনবারীর কথা আনেন: উম্মত একমত হয়েছে ফাসআও পাঠের উপর, যা আল্লাহ ও তাঁর রসূল ﷺ থেকে বর্ণিত। ইবন মাসউদ (রাঃ) থেকে ফামদূ পাঠ সহীহভাবে প্রমাণিত নয়, কারণ ইবরাহীম নাখঈ তাঁর কাছ থেকে কিছুই শোনেননি। এ পাঠ এসেছে উমর (রাঃ) থেকে। কুরতুবী আরও বলেন, আরবরা একমত যে সা'ই মানে যাওয়াও হয়, তবে তাতে আন্তরিকতা আর তৎপরতা থাকবেই। কবি যুহায়রের পঙক্তি দিয়ে তিনি দেখান, সা'ই মানে চেষ্টা নিয়ে যাওয়া, ছুটে চলা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Calm Feet, an Earnest Heart",
          "bn": "পায়ে ধীরতা, মনে তাড়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi sorts the meanings of sa'y: intention, which al-Hasan held; action, which he calls the majority view, citing 92:4 and 53:39; walking on foot, a merit but not a condition; and running hard, which Ibn al-'Arabi says the most learned Companions rejected. Al-Hasan's words stand in Ibn Kathir, al-Baghawi and al-Qurtubi alike: by Allah, it is not sa'y on the feet; they were forbidden to come to the prayer except with calm and dignity; it is with the hearts, the intention and humility. Ibn Zayd, in at-Tabari, puts the weight on speed instead: sa'y is to hurry to it and turn towards it.",
            "bn": "কুরতুবী সা'ই শব্দের অর্থগুলো সাজিয়ে দেন। এক, নিয়ত, এ মত হাসানের। দুই, আমল, তাঁর ভাষায় এটাই অধিকাংশের মত, প্রমাণ হিসেবে আনেন ৯২:৪ ও ৫৩:৩৯ আয়াত। তিন, পায়ে হেঁটে যাওয়া, যা ফজিলতের কাজ, তবে শর্ত নয়। চার, জোরে দৌড়ানো, ইবনুল আরাবী বলেন, বিজ্ঞ সাহাবীরা এ অর্থ মানেননি। হাসানের কথাটি ইবন কাসীর, বাগাভী ও কুরতুবী তিনজনের কাছেই আছে: আল্লাহর কসম, এ সা'ই পায়ের নয়। প্রশান্তি আর গাম্ভীর্য ছাড়া নামাযে আসতে তাদের নিষেধ করা হয়েছে। এ সা'ই হৃদয়ের, নিয়তের আর বিনয়ের। তাবারীর উদ্ধৃতিতে ইবন যায়দ অবশ্য জোর দেন গতির উপর: সা'ই মানে দ্রুত সেদিকে যাওয়া, সেদিকে মুখ ফেরানো।"
          },
          {
            "en": "Ibn Kathir then attaches the hadith: walking fast to the prayer was forbidden, as the two Sahihs record. Sahih al-Bukhari 636, quoted whole: 'Narrated Abu Huraira: The Prophet ﷺ said, \"When you hear the Iqama, proceed to offer the prayer with calmness and solemnity and do not make haste. And pray whatever you are able to pray and complete whatever you have missed.\"' Qatadah, in at-Tabari and Ibn Kathir, joins both sides: sa'y is that you strive with your heart and your deed, and it is going to it. Al-Qurtubi calls this good, since it gathers the views.",
            "bn": "এরপর ইবন কাসীর হাদীসটি জুড়ে দেন: নামাযের দিকে দ্রুত হাঁটা নিষেধ, যেমন দুই সহীহ গ্রন্থে আছে। সহীহ বুখারী ৬৩৬, পুরোটা: আবু হুরায়রা (রাঃ) বলেন, নবী ﷺ বলেছেন, \"তোমরা ইকামত শুনলে প্রশান্তি ও গাম্ভীর্যের সাথে নামাযের দিকে হেঁটে যাও, তাড়াহুড়া কোরো না। যতটুকু পাও পড়ে নাও, আর যা ছুটে যায় তা পূর্ণ করো।\" তাবারী ও ইবন কাসীরের উদ্ধৃতিতে কাতাদা দুই দিক মিলিয়ে দেন: সা'ই হল মন দিয়ে আর আমল দিয়ে চেষ্টা করা, আর সেটাই নামাযের দিকে যাওয়া। কুরতুবী এ কথাকে ভালো বলেন, কারণ এতে সব মত এক জায়গায় এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Khutbah and Prayer as Dhikr",
          "bn": "খুতবা আর নামায, দুটোই জিকির"
        },
        "p": [
          {
            "en": "Ila dhikri-llah: to what, exactly? At-Tabari answers, 'as has been said', the imam's admonition in his khutbah, citing Sa'id ibn al-Musayyab, and Mujahid, who placed the binding moment at the remembrance, at the khutbah. Al-Baghawi reads it as the prayer and records Sa'id ibn al-Musayyab's view that it is the imam's admonition. Al-Qurtubi gives the prayer first, then the khutbah and its admonitions as the view of Sa'id ibn Jubayr.",
            "bn": "ইলা যিকরিল্লাহ: ঠিক কীসের দিকে? তাবারী জবাব দেন, 'যেমন বলা হয়েছে', খুতবায় ইমামের নসিহত। প্রমাণ হিসেবে আনেন সাঈদ ইবনুল মুসাইয়িবের কথা, আর মুজাহিদের কথা, যাঁর মতে বাধ্যবাধকতা শুরু জিকিরের সময়, মানে খুতবার সময়। বাগাভী এর অর্থ করেন নামায, আর সাঈদ ইবনুল মুসাইয়িবের মতটিও উল্লেখ করেন যে এটা ইমামের নসিহত। কুরতুবী প্রথমে বলেন নামায, তারপর সাঈদ ইবন জুবায়রের মত হিসেবে আনেন খুতবা ও তার নসিহত।"
          },
          {
            "en": "Ibn al-'Arabi, quoted by al-Qurtubi, will not choose: the correct view is that attendance is obligatory for all of it, beginning with the khutbah. The proof given there is the verse itself: it forbids the sale, and only a duty forbids what is permitted. Al-Muyassar names both, hearing the khutbah and performing the prayer, and draws from the verse that attending Jumu'ah and listening to the khutbah are obligatory. Ma'arif al-Qur'an likewise reads the phrase as the two together.",
            "bn": "কুরতুবীর উদ্ধৃতিতে ইবনুল আরাবী কোনো একটাকে বেছে নেন না। তাঁর মতে সঠিক কথা হল, পুরোটাতেই উপস্থিত থাকা ওয়াজিব, আর তার শুরু খুতবা দিয়ে। সেখানে প্রমাণ আনা হয় আয়াত থেকেই: আয়াত বেচাকেনা হারাম করেছে, আর যা ওয়াজিব নয়, তা কোনো বৈধ কাজকে হারাম করতে পারে না। মুয়াসসার দুটোরই নাম নেয়, খুতবা শোনা আর নামায আদায় করা। তার মতে এ আয়াত প্রমাণ করে, জুমায় হাজির হওয়া আর খুতবা শোনা ওয়াজিব। মাআরিফুল কুরআনও কথাটিকে দুটি মিলিয়েই বোঝে।"
          }
        ]
      },
      {
        "h": {
          "en": "Setting the Sale Aside",
          "bn": "বেচাকেনা সরিয়ে রাখা"
        },
        "p": [
          {
            "en": "Wa dharu-l-bay': and leave the sale. Al-Qurtubi says sale alone is named because it never happens without buying, and because it is what market people are busiest with; the ban falls on whoever owes the Jumu'ah, not on anyone excused from it. Ibn Kathir names those commanded to attend as free men, not women, slaves or boys, and excuses the traveller, the sick and whoever nurses the sick. As-Sa'di adds that the ban lasts only as long as the prayer.",
            "bn": "ওয়া যারুল বাই': আর বেচাকেনা ছেড়ে দাও। কুরতুবী বলেন, শুধু বেচার কথা বলা হয়েছে, কারণ কেনা ছাড়া বেচা হয় না। তা ছাড়া বাজারের লোকেরা সবচেয়ে বেশি ব্যস্ত থাকে এ কাজেই। নিষেধটা তার উপর, যার উপর জুমা ফরজ। যে এ থেকে অব্যাহতি পেয়েছে, তার উপর নয়। ইবন কাসীর বলেন, জুমায় হাজির হওয়ার হুকুম স্বাধীন পুরুষদের উপর, নারী, দাস বা শিশুর উপর নয়। মুসাফির, অসুস্থ আর অসুস্থের সেবাকারীর ওজর গ্রহণযোগ্য। সা'দী যোগ করেন, এ নিষেধ কেবল নামাযের সময়টুকুর জন্য।"
          },
          {
            "en": "Ibn Kathir reports that the scholars agree selling after the second call is forbidden, and hold two views on whether such a sale still stands; the verse's apparent meaning, he says, is that it does not. Al-Qurtubi records Malik voiding it and ash-Shafi'i letting it stand. Then the close, dhalikum khayrun lakum: better, says at-Tabari, than buying and selling at that hour, if you know your own good. As-Sa'di reads it as knowing that what is with Allah is better and more lasting.",
            "bn": "ইবন কাসীর জানান, দ্বিতীয় আজানের পর বেচাকেনা হারাম, এ বিষয়ে আলিমরা একমত। তবে কেউ করে ফেললে সে বেচাকেনা টিকবে কি না, এ নিয়ে দুটি মত আছে। তাঁর মতে আয়াতের বাহ্যিক অর্থ বলে, টিকবে না। কুরতুবী উল্লেখ করেন, মালিক এমন বেচাকেনা বাতিল করেন, আর শাফিঈ তা বহাল রাখেন। তারপর আয়াতের শেষ কথা, যালিকুম খাইরুল লাকুম। তাবারী বলেন, এটা ওই সময়ের বেচাকেনার চেয়ে উত্তম, যদি নিজের ভালো-মন্দ বোঝো। সা'দী এর অর্থ করেন: যদি জানো, আল্লাহর কাছে যা আছে তা-ই উত্তম ও স্থায়ী।"
          }
        ]
      },
      {
        "h": {
          "en": "Then the Market Reopens",
          "bn": "তারপর আবার খোলে বাজার"
        },
        "p": [
          {
            "en": "62:10 reopens the market: when the prayer is concluded, disperse in the land, seek Allah's bounty and remember Allah much. Ibn Kathir's English text reads it as permission after the ban, and Ibn Zayd, in at-Tabari, notes that the sale was forbidden and then allowed once the prayer was done. 62:11 closes the surah on people who saw trade or amusement and left the Prophet ﷺ standing. The tafsir fetched for this verse does not carry that incident, so it is not retold here. The verse's own answer stands: what is with Allah is better, and Allah is the best of providers.",
            "bn": "৬২:১০ আয়াত বাজার আবার খুলে দেয়: নামায শেষ হলে জমিনে ছড়িয়ে পড়ো, আল্লাহর অনুগ্রহ খোঁজো, আর আল্লাহকে বেশি বেশি স্মরণ করো। ইবন কাসীরের ইংরেজি পাঠ একে নিষেধের পর অনুমতি হিসেবে পড়ে। তাবারীর উদ্ধৃতিতে ইবন যায়দও বলেন, বেচাকেনা হারাম করা হয়েছিল, তারপর নামায শেষ হলে আবার অনুমতি দেওয়া হল। ৬২:১১ আয়াতে সূরা শেষ হয় এমন লোকদের কথায়, যারা ব্যবসা বা তামাশা দেখে নবী ﷺ-কে দাঁড়ানো অবস্থায় রেখে চলে গিয়েছিল। এ আয়াতের জন্য সংগ্রহ করা তাফসীরে ঘটনাটির বর্ণনা নেই, তাই এখানে তা বলা হল না। আয়াতের নিজের জবাবই যথেষ্ট: আল্লাহর কাছে যা আছে তা-ই উত্তম, আর আল্লাহ শ্রেষ্ঠ রিযিকদাতা।"
          }
        ]
      }
    ]
  },
  "62:10": {
    "sections": [
      {
        "h": {
          "en": "Fifteen Words After the Prayer",
          "bn": "নামাযের পরের পনেরো শব্দ"
        },
        "p": [
          {
            "en": "Fa-idha qudiyati as-salah: and when the prayer has been concluded. The verse picks up exactly where 62:9 left off. There the call to the Friday prayer sent believers hurrying to the remembrance of Allah and told them to leave their selling. Here the prayer is over, and the instructions turn outward: disperse in the land, seek from the bounty of Allah, remember Allah much, that you may succeed. Three commands and one hope, in fifteen Arabic words, set between a closed market and a reopened one.",
            "bn": "ফা-ইযা কুদিয়াতিস সালাহ: আর যখন নামায শেষ হয়। ৬২:৯ আয়াত যেখানে থেমেছিল, এ আয়াত ঠিক সেখান থেকে শুরু। সেখানে জুমুআর আযান মুমিনদের আল্লাহর জিকিরের দিকে ছুটিয়ে নিয়েছিল, আর বেচাকেনা ছেড়ে দিতে বলেছিল। এখানে নামায শেষ, তাই নির্দেশগুলো এবার বাইরের দিকে: জমিনে ছড়িয়ে পড়ো, আল্লাহর অনুগ্রহ খোঁজো, আল্লাহকে বেশি বেশি স্মরণ করো, যাতে সফল হও। আরবিতে পনেরোটি শব্দ। তাতে তিনটি আদেশ আর একটি আশা, একদিকে বন্ধ বাজার, অন্যদিকে আবার খোলা বাজার।"
          },
          {
            "en": "Ibn Kathir's Arabic glosses qudiyat as furigha minha: when it has been finished. The Muyassar spells out what that finishing includes: when you have heard the khutbah and performed the prayer, then disperse. The order matters. Nothing in the verse lets anyone slip away while the sermon is still running or the prayer still standing. The permission begins only once the whole gathering of 62:9 has run its course. What follows is a day handed back, not a day snatched early.",
            "bn": "ইবন কাসীরের আরবি তাফসীরে কুদিয়াত মানে ফুরিগা মিনহা: যখন তা সম্পন্ন হয়ে গেছে। মুয়াসসার খুলে বলে, এই সম্পন্ন হওয়ার মধ্যে কী কী পড়ে: খুতবা শোনা আর নামায আদায় করা হলে, তবেই ছড়িয়ে পড়ো। ক্রমটা গুরুত্বপূর্ণ। খুতবা চলার সময় বা নামায দাঁড়িয়ে থাকা অবস্থায় সরে পড়ার কোনো সুযোগ আয়াতে নেই। অনুমতি শুরু হয় ৬২:৯ আয়াতের পুরো সমাবেশ শেষ হওয়ার পর। এরপর যা আসে, তা ফেরত পাওয়া দিন, আগেভাগে ছিনিয়ে নেওয়া দিন নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Command That Only Permits",
          "bn": "আদেশের ভাষায় শুধু অনুমতি"
        },
        "p": [
          {
            "en": "Fa-ntashiru is grammatically an imperative, but the commentators agree it obliges no one to leave. Al-Qurtubi and al-Baghawi both call it amr ibaha, a command that grants permission, and both set it beside 5:2: when you leave the state of ihram, then hunt. Nobody is required to hunt after the pilgrimage; the verb lifts a ban that had been in force. In the same way, the selling forbidden at the call becomes lawful again once the prayer ends.",
            "bn": "ফানতাশিরু ব্যাকরণে আদেশসূচক ক্রিয়া, তবু তাফসীরকারেরা একমত যে এতে কারও উপর বের হওয়া বাধ্যতামূলক হয় না। কুরতুবী আর বাগাভী দুজনেই একে বলেন আমরু ইবাহা, এমন আদেশ যা শুধু অনুমতি দেয়। দুজনেই এর পাশে রাখেন ৫:২ আয়াত: ইহরাম থেকে মুক্ত হলে শিকার করো। হজের পর শিকার করা কারও উপর ফরয নয়। ক্রিয়াটি কেবল আগের নিষেধ তুলে নেয়। একইভাবে আযানের সময় যে বেচাকেনা নিষিদ্ধ হয়েছিল, নামায শেষ হলে তা আবার হালাল।"
          },
          {
            "en": "At-Tabari says it plainly: when the Friday prayer is finished, disperse in the land if you wish; that is a concession from Allah to you. He then names those who read it so. Mujahid said: it is a concession. Ad-Dahhak said: this is a permission from Allah, so whoever wishes goes out, and whoever wishes sits. Ibn Zayd's note, already met at 62:9, agrees: Allah gave them leave once they had finished the prayer, and made lawful for them what the call had closed.",
            "bn": "তাবারী কথাটা সরাসরি বলেন: জুমুআর নামায শেষ হলে চাইলে জমিনে ছড়িয়ে পড়ো, এটা তোমাদের জন্য আল্লাহর দেওয়া ছাড়। তারপর তিনি তাঁদের নাম আনেন, যাঁরা এভাবেই বুঝেছেন। মুজাহিদ বলেন: এটা ছাড়। দাহহাক বলেন: এটা আল্লাহর অনুমতি, যার ইচ্ছা বের হবে, যার ইচ্ছা বসে থাকবে। ইবন যায়দের কথা ৬২:৯ আয়াতেই এসেছে, তিনিও একই কথা বলেন: নামায শেষ হলে আল্লাহ তাদের অনুমতি দিলেন, আযান যা বন্ধ করেছিল তা তাদের জন্য হালাল করলেন।"
          },
          {
            "en": "Al-Baghawi adds a line from Ibn 'Abbas that shows how wide the permission is: if you wish, go out; if you wish, sit; and if you wish, pray on until 'Asr. The verse pushes no one out of the mosque. It opens the doors for those with work to do and leaves the rest free to stay in worship. Both choices sit inside what Allah has allowed.",
            "bn": "অনুমতিটা কত প্রশস্ত, বাগাভী তা দেখান ইবন আব্বাস (রাঃ)-এর একটি কথা দিয়ে: চাইলে বেরিয়ে যাও, চাইলে বসে থাকো, আর চাইলে আসর পর্যন্ত নামায পড়তে থাকো। আয়াত কাউকে মসজিদ থেকে ঠেলে বের করে না। যার কাজ আছে, তার জন্য দরজা খুলে দেয়। বাকিরা চাইলে ইবাদতে থেকে যেতে পারে। দুটো পথই আল্লাহর দেওয়া অনুমতির ভেতরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Closed at the Call, Reopened",
          "bn": "আযানে বন্ধ, নামাযে খোলা"
        },
        "p": [
          {
            "en": "Ibn Kathir explains the logic of the sequence. Since Allah had restricted their dealings after the call and ordered them to gather, He gave them leave, once the prayer was over, to spread through the land and seek His bounty. Ma'arif al-Qur'an says the same: the preceding verses prohibited trading and all other worldly activity after the adhan of Jumu'ah, and this verse permits it again once the prayer is over. The ban was a matter of timing, not a verdict on trade.",
            "bn": "ইবন কাসীর এই পরম্পরার যুক্তি বুঝিয়ে দেন। আযানের পর আল্লাহ তাদের লেনদেনে বাধা দিয়েছিলেন আর একত্র হওয়ার আদেশ দিয়েছিলেন। তাই নামায শেষ হলে জমিনে ছড়িয়ে পড়ার আর তাঁর অনুগ্রহ খোঁজার অনুমতি দিলেন। মাআরিফুল কুরআনও একই কথা বলে: আগের আয়াত জুমুআর আযানের পর ব্যবসা আর অন্য সব দুনিয়াবি কাজ নিষেধ করেছিল, এ আয়াত নামায শেষে সেগুলো আবার অনুমোদন করে। নিষেধটা ছিল সময়ের প্রশ্ন, ব্যবসার বিরুদ্ধে কোনো রায় নয়।"
          },
          {
            "en": "As-Sa'di names what the dispersing is for: to seek earnings and trade. Al-Qurtubi and al-Baghawi both read the spreading out as going for trade and for seeing to your needs. Taken together, the two verses draw one line through the day. Before the call, the market is lawful; at the call, it closes; after the prayer, it opens again. The One who decides each turn is Allah, and following Him at each point is what the Friday asks.",
            "bn": "ছড়িয়ে পড়া কীসের জন্য, সা'দী তা বলে দেন: রোজগার আর ব্যবসার খোঁজে। কুরতুবী ও বাগাভী দুজনেই ছড়িয়ে পড়াকে বোঝেন ব্যবসা আর নিজের প্রয়োজন মেটানোর কাজে বের হওয়া হিসেবে। দুই আয়াত মিলে দিনের ভেতর দিয়ে একটা রেখা টেনে দেয়। আযানের আগে বাজার হালাল। আযান হলে বন্ধ। নামাযের পর আবার খোলা। প্রতিটি মোড়ে সিদ্ধান্ত আল্লাহর, আর প্রতিটি মোড়ে তাঁর কথা মেনে চলাই জুমুআর দাবি।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Bounty Is Sought",
          "bn": "কোন অনুগ্রহের খোঁজ"
        },
        "p": [
          {
            "en": "Wa-btaghu min fadli Allah: and seek from the bounty of Allah. Most of the commentators read here take fadl here as provision. Al-Qurtubi glosses it as min rizqihi, from His provision; al-Baghawi says it means provision; the Muyassar has seek Allah's provision through your own effort; and as-Sa'di's earnings and trade point the same way. On this reading the verse sends the worshipper back to an ordinary working afternoon, and calls the wage at its end a gift from Allah.",
            "bn": "ওয়াবতাগু মিন ফাদলিল্লাহ: আর আল্লাহর অনুগ্রহ খোঁজো। যেসব তাফসীর দেখা হয়েছে, তার বেশিরভাগ এখানে ফাদল মানে রিযিক ধরেছে। কুরতুবী বলেন মিন রিযকিহি, তাঁর রিযিক থেকে। বাগাভী বলেন, এর মানে রিযিক। মুয়াসসারের ভাষায়: নিজের চেষ্টায় আল্লাহর রিযিক খোঁজো। সা'দীর রোজগার আর ব্যবসার কথাও একই দিকে যায়। এই পাঠে আয়াত নামাযিকে ফেরত পাঠায় সাধারণ এক কাজের বিকেলে, আর দিন শেষের মজুরিকে বলে আল্লাহর দান।"
          },
          {
            "en": "Others drew the phrase away from the market. Al-Qurtubi reports Ibn 'Abbas as saying that they were not commanded to seek anything of this world; it means visiting the sick, attending funerals and visiting a brother for the sake of Allah. Al-Baghawi gives that reading too, introduced with it is said. He also reports al-Hasan, Sa'id ibn Jubayr and Makhul as saying the bounty sought is knowledge, and al-Qurtubi adds, again under it is said, that it means voluntary worship.",
            "bn": "কেউ কেউ কথাটাকে বাজার থেকে সরিয়ে নিয়েছেন। কুরতুবী ইবন আব্বাস (রাঃ)-এর কথা আনেন: তাদের দুনিয়ার কিছু খোঁজার আদেশ দেওয়া হয়নি। এর মানে অসুস্থকে দেখতে যাওয়া, জানাযায় হাজির হওয়া আর আল্লাহর জন্য ভাইয়ের সঙ্গে দেখা করা। বাগাভীও এই ব্যাখ্যা আনেন, তবে 'বলা হয়' বলে। তিনি আরও জানান, হাসান, সাঈদ ইবন জুবাইর ও মাকহুলের মতে খোঁজার জিনিসটি হলো জ্ঞান। আর কুরতুবী 'বলা হয়' বলেই যোগ করেন, এর মানে নফল ইবাদত।"
          },
          {
            "en": "At-Tabari relays, with his own chain through Anas, a report raised to the Prophet ﷺ on this phrase; the text gives it no grading, so it is only noted here and nothing rests on it. His own reading is broad: seek from the bounty of Allah, in whose hand are the keys of His treasures, for your world and your Hereafter. The commentators do not settle on one meaning, and this article does not settle it for them. Provision, service, knowledge and voluntary worship each have their defenders.",
            "bn": "তাবারী নিজের সনদে আনাস (রাঃ)-এর মাধ্যমে এই বাক্যাংশ নিয়ে নবী ﷺ পর্যন্ত পৌঁছানো একটি বর্ণনা আনেন। সেখানে বর্ণনাটির কোনো মান উল্লেখ নেই, তাই এখানে শুধু তার উল্লেখ থাকল, এর উপর কিছু দাঁড় করানো হলো না। তাবারীর নিজের ব্যাখ্যা প্রশস্ত: আল্লাহর অনুগ্রহ খোঁজো, যাঁর হাতে তাঁর ভান্ডারের চাবি, দুনিয়া ও আখিরাত দুয়ের জন্যই। তাফসীরকারেরা কোনো এক অর্থে থামেননি, এ লেখাও তাঁদের হয়ে মীমাংসা করছে না। রিযিক, সেবা, জ্ঞান আর নফল ইবাদত, প্রত্যেকটির পক্ষেই আলেম আছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer on the Threshold",
          "bn": "মসজিদের দরজায় দোয়া"
        },
        "p": [
          {
            "en": "Ibn Kathir records, from Ibn Abi Hatim, how one of the early Muslims lived this verse. When the Friday prayer finished, 'Irak ibn Malik would stand by the gate of the mosque and call on Allah. In the English of Ibn Kathir's abridgement, he said: \"O Allah! I have accepted and complied with Your Call, performed the prayer You ordered and dispersed as You ordered me. Therefore, grant me of Your favor and You are the best of those who grant provisions.\"",
            "bn": "আগের যুগের একজন মুসলিম এ আয়াত কীভাবে জীবনে নিয়েছিলেন, ইবন কাসীর ইবন আবী হাতিম থেকে তা বর্ণনা করেন। জুমুআর নামায শেষ হলে ইরাক ইবন মালিক মসজিদের দরজায় দাঁড়িয়ে আল্লাহকে ডাকতেন। ইবন কাসীরের বর্ণনায় তিনি বলতেন: হে আল্লাহ, আমি তোমার ডাকে সাড়া দিয়েছি, তোমার ফরয নামায আদায় করেছি, তুমি যেমন আদেশ করেছ তেমনি ছড়িয়ে পড়েছি। অতএব তোমার অনুগ্রহ থেকে আমাকে রিযিক দাও, আর তুমিই শ্রেষ্ঠ রিযিকদাতা। (আমাদের অনুবাদ)"
          },
          {
            "en": "Al-Qurtubi gives the same prayer in Arabic, and Ma'arif al-Qur'an repeats it from Ibn Kathir. Its shape is worth noticing. 'Irak names three acts of obedience, all drawn from these verses: he answered the call, he prayed the obligation, and he went out as commanded. Only then does he ask for provision, and he asks for it as fadl, the verse's own word. His words close with the phrase that ends the surah at 62:11: You are the best of providers.",
            "bn": "কুরতুবীও আরবিতে একই দোয়া আনেন, আর মাআরিফুল কুরআন ইবন কাসীর থেকে তা উদ্ধৃত করে। দোয়ার গড়নটা খেয়াল করার মতো। ইরাক প্রথমে আনুগত্যের তিনটি কাজের কথা বলেন, তিনটিই এই আয়াতগুলো থেকে নেওয়া: ডাকে সাড়া দেওয়া, ফরয নামায আদায় আর আদেশমতো বেরিয়ে পড়া। এরপরেই তিনি রিযিক চান, আর চান ফাদল হিসেবে, যা আয়াতেরই শব্দ। তাঁর দোয়া শেষ হয় সেই কথায়, যা দিয়ে ৬২:১১ আয়াতে সূরা শেষ হয়: তুমিই শ্রেষ্ঠ রিযিকদাতা।"
          },
          {
            "en": "Ibn Kathir also relays, from some of the early generations without naming anyone, a saying about blessing on those who trade after the Friday prayer, and Ma'arif repeats it. With no name attached to it, it is mentioned here and not relied on. No sound hadith attached to this verse appears in the commentaries read here.",
            "bn": "ইবন কাসীর আগের যুগের কারও কারও থেকে, কারও নাম না বলে, জুমুআর নামাযের পর ব্যবসায় বরকত নিয়ে একটি কথা আনেন, মাআরিফুল কুরআনও তা উদ্ধৃত করে। কথাটির সঙ্গে কারও নাম নেই, তাই এখানে শুধু উল্লেখ থাকল, এর উপর ভর করা হলো না। এখানে দেখা তাফসীরগুলোতে এ আয়াতের সঙ্গে যুক্ত কোনো সহীহ হাদীস পাওয়া যায়নি।"
          },
          {
            "en": "A general narration, not attached to this verse, honours the same honest earning. Al-Bukhari (2072) records from al-Miqdam (RA) that the Prophet ﷺ ranked no food above what a person earns by the work of his own hands, and named the prophet Dawud (AS) as one who ate from such work. Its wording is quoted in the reflection on 34:10. The worshipper who leaves the mosque for a workshop or a stall, seeking what as-Sa'di calls earnings and trade, has not left the good behind.",
            "bn": "আয়াতের সঙ্গে যুক্ত নয়, এমন একটি সাধারণ বর্ণনাও সৎ রোজগারের এই মর্যাদার কথা বলে। বুখারী (২০৭২) মিকদাম (রাঃ) থেকে বর্ণনা করেন, মানুষ নিজের হাতের কাজে যা উপার্জন করে, নবী ﷺ কোনো খাবারকেই তার উপরে রাখেননি। আর নিজের হাতের কাজ থেকে খেতেন, এমন একজন হিসেবে তিনি নবী দাউদ (আঃ)-এর নাম নিয়েছেন। হাদীসটির ভাষ্য উদ্ধৃত আছে ৩৪:১০ আয়াতের আলোচনায়। তাই যে নামাযি মসজিদ থেকে কারখানায় বা দোকানে যায়, সা'দীর ভাষায় রোজগার আর ব্যবসার খোঁজে, সে কল্যাণ পেছনে ফেলে যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Remembrance Among Buyers",
          "bn": "বেচাকেনার ভিড়ে জিকির"
        },
        "p": [
          {
            "en": "The verse does not stop at the market door; it follows the worshipper inside. Wa-dhkuru Allaha kathiran: and remember Allah much. Ibn Kathir reads it as remembrance in the middle of business: while you are buying and selling, giving and taking, remember Allah much, and do not let this life busy you from what benefits you in the Hereafter. Ma'arif al-Qur'an agrees that trade is allowed after the prayer, but says Allah's remembrance must not be neglected during it.",
            "bn": "আয়াত বাজারের দরজায় থেমে যায় না, নামাযির পেছন পেছন ভেতরে ঢোকে। ওয়াযকুরুল্লাহা কাসীরা: আর আল্লাহকে বেশি বেশি স্মরণ করো। ইবন কাসীর একে পড়েন কাজের মাঝখানের জিকির হিসেবে: কেনাবেচা আর দেওয়া-নেওয়ার সময়ও আল্লাহকে বেশি বেশি স্মরণ করো, দুনিয়া যেন তোমাদের আখিরাতের উপকারী জিনিস থেকে ভুলিয়ে না রাখে। মাআরিফুল কুরআনও বলে, নামাযের পর ব্যবসার অনুমতি আছে, কিন্তু সে সময়েও আল্লাহর জিকির অবহেলা করা চলবে না।"
          },
          {
            "en": "As-Sa'di explains why the command sits exactly here. Being occupied with trade, he writes, is a likely place for heedlessness of Allah's remembrance, so Allah commanded that remembrance be made much. Permission and caution arrive in the same verse. Ibn Kathir cites at this point a narration about saying the words of tawhid on entering a marketplace, but names no collection for it; it is mentioned here only, and nothing in this article rests on it.",
            "bn": "আদেশটা ঠিক এখানেই কেন, সা'দী তা বুঝিয়ে দেন। তাঁর ভাষায়, ব্যবসায় ডুবে থাকা আল্লাহর জিকির থেকে গাফেল হওয়ার জায়গা। তাই আল্লাহ বেশি বেশি জিকিরের আদেশ দিলেন। অনুমতি আর সতর্কতা আসে একই আয়াতে। ইবন কাসীর এখানে বাজারে ঢোকার সময় তাওহীদের বাক্য পড়া নিয়ে একটি বর্ণনা আনেন, কিন্তু কোন গ্রন্থে আছে তা বলেন না। তাই এখানে শুধু তার উল্লেখ থাকল, এ লেখার কিছুই এর উপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "How Much Counts as Much",
          "bn": "কতটা হলে বেশি"
        },
        "p": [
          {
            "en": "What makes remembrance kathir, much? Ibn Kathir quotes Mujahid: a servant will not be among those who remember Allah often until he does so while standing, sitting and lying down. As-Sa'di glosses kathiran in nearly the same terms: in your standing, your sitting and on your sides, the wording of 3:191. On this reading, much is measured less by a count than by the states of the body, and the working hours are one of those states.",
            "bn": "জিকির কখন কাসীর, মানে বেশি হয়? ইবন কাসীর মুজাহিদের কথা আনেন: বান্দা আল্লাহকে বেশি স্মরণকারীদের দলে ততক্ষণ পড়ে না, যতক্ষণ না সে দাঁড়িয়ে, বসে আর শুয়ে তাঁকে স্মরণ করে। সা'দীও কাসীরার ব্যাখ্যা দেন প্রায় একই কথায়: দাঁড়ানো, বসা আর কাত হয়ে থাকা অবস্থায়, যা ৩:১৯১ আয়াতের ভাষা। এই পাঠে বেশি জিকির মাপা হয় গোনা দিয়ে নয়, শরীরের সব অবস্থা দিয়ে। আর কাজের সময়টাও সেই অবস্থাগুলোরই একটি।"
          },
          {
            "en": "Others measure it by obedience rather than by the tongue alone. Al-Qurtubi reports Sa'id ibn Jubayr: remembrance is obedience to Allah, so whoever obeys Allah has remembered Him, and whoever does not obey Him is no rememberer, even if his tasbih is plentiful. Al-Qurtubi's own gloss holds both together: remember Allah by obedience and by the tongue, and by thanking Him for the success He gave you in performing the obligations.",
            "bn": "কেউ কেউ জিকির মাপেন শুধু মুখের কথায় নয়, আনুগত্য দিয়ে। কুরতুবী সাঈদ ইবন জুবাইরের কথা আনেন: জিকির হলো আল্লাহর আনুগত্য। যে আল্লাহর আনুগত্য করল, সে তাঁকে স্মরণ করল। আর যে আনুগত্য করল না, সে জিকিরকারী নয়, তার তাসবীহ যত বেশিই হোক। কুরতুবীর নিজের ব্যাখ্যা দুটোকে একসঙ্গে ধরে: আনুগত্য দিয়ে আর মুখ দিয়ে আল্লাহকে স্মরণ করো, আর ফরযগুলো আদায়ের যে তাওফীক তিনি দিয়েছেন, তার শোকর আদায় করে।"
          },
          {
            "en": "At-Tabari's reading centres on thanks: remember Allah with praise of Him and gratitude for the favour of being enabled to perform His obligations. That fits the hour. The believer has just prayed the Friday prayer, itself an enabling, and the first remembrance owed is thanks for it. The commentators stress different sides of the one command, posture, obedience, the tongue, praise and thanks, and the verse leaves room for all of them.",
            "bn": "তাবারীর ব্যাখ্যার কেন্দ্রে শোকর: আল্লাহর প্রশংসা করে আর তাঁর ফরয আদায়ের তাওফীক পাওয়ার নিয়ামতের শোকর করে তাঁকে স্মরণ করো। সময়টার সঙ্গে কথাটা মিলে যায়। মুমিন এইমাত্র জুমুআর নামায আদায় করেছে, সেটাও তো তাওফীক। তাই প্রথম জিকির হলো সেই তাওফীকের শোকর। তাফসীরকারেরা একই আদেশের ভিন্ন ভিন্ন দিকে জোর দেন: শরীরের অবস্থা, আনুগত্য, মুখের কথা, প্রশংসা আর শোকর। আয়াতে সবগুলোরই জায়গা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Success at the End of It",
          "bn": "শেষে সাফল্যের আশা"
        },
        "p": [
          {
            "en": "La'allakum tuflihun: that you may succeed. Al-Qurtubi reads la'alla as purpose, kay tuflihu, so that you succeed. At-Tabari spells out what the success is: that you attain what you seek from your Lord and reach eternity in His gardens. The Muyassar widens it to winning the good of both this world and the Hereafter. As-Sa'di ties it to the command just before it: much remembrance of Allah is the greatest of the causes of success.",
            "bn": "লাআল্লাকুম তুফলিহুন: যাতে তোমরা সফল হও। কুরতুবী লাআল্লাকে উদ্দেশ্য অর্থে পড়েন, কাই তুফলিহু, যেন তোমরা সফল হও। সাফল্যটা কী, তাবারী তা খুলে বলেন: রবের কাছে তোমাদের চাওয়াগুলো পাওয়া আর তাঁর জান্নাতে চিরস্থায়ী জীবনে পৌঁছানো। মুয়াসসার একে আরও প্রশস্ত করে: দুনিয়া ও আখিরাত দুয়েরই কল্যাণ লাভ। সা'দী একে জুড়ে দেন ঠিক আগের আদেশের সঙ্গে: আল্লাহকে বেশি বেশি স্মরণ করাই সাফল্যের সবচেয়ে বড় উপায়।"
          },
          {
            "en": "So the verse ends on a word that reaches past the market. Success is not tied here to the trade alone, nor to the prayer alone, but to a day in which remembrance runs through both. The next verse, 62:11, speaks of people who saw trade or amusement and left the Prophet ﷺ standing. The tafsir fetched for this verse does not tell that incident, so it is only pointed to here. Its closing line answers this verse: what is with Allah is better.",
            "bn": "তাই আয়াত শেষ হয় এমন এক শব্দে, যা বাজার ছাড়িয়ে যায়। সাফল্য এখানে শুধু ব্যবসার সঙ্গে বাঁধা নয়, শুধু নামাযের সঙ্গেও নয়। বাঁধা এমন এক দিনের সঙ্গে, যার পুরোটা জুড়ে থাকে জিকির। পরের আয়াত ৬২:১১ এমন লোকদের কথা বলে, যারা ব্যবসা বা তামাশা দেখে নবী ﷺ-কে দাঁড়ানো অবস্থায় রেখে চলে গিয়েছিল। এ আয়াতের জন্য সংগ্রহ করা তাফসীরে সে ঘটনার বর্ণনা নেই, তাই এখানে শুধু দিকটা দেখিয়ে দেওয়া হলো। ওই আয়াতের শেষ কথাই এর জবাব: আল্লাহর কাছে যা আছে, তা-ই উত্তম।"
          },
          {
            "en": "Read together, 62:9 and 62:10 give the Friday its shape: stop when called, gather, pray, then go out, seek and remember. A reader can ask what his own Friday afternoon looks like. Does the mosque door mark the place where remembrance ends, or the place where it starts to travel? 'Irak ibn Malik's short prayer on the threshold offers one answer: name what you obeyed, ask for what you need, and remember who the best of providers is.",
            "bn": "৬২:৯ আর ৬২:১০ একসঙ্গে পড়লে জুমুআর একটা গড়ন দাঁড়ায়: ডাক এলে থামো, একত্র হও, নামায পড়ো, তারপর বের হও, খোঁজো আর স্মরণ করো। পাঠক নিজেকে জিজ্ঞেস করতে পারেন, তাঁর নিজের জুমুআর বিকেলটা কেমন। মসজিদের দরজা কি সেই জায়গা, যেখানে জিকির শেষ হয়ে যায়? নাকি সেখান থেকেই জিকির পথে নামে? দরজায় দাঁড়িয়ে ইরাক ইবন মালিকের ছোট্ট দোয়া একটা উত্তর দেয়: কোন আদেশ মেনেছেন তা বলুন, যা দরকার তা চান, আর মনে রাখুন শ্রেষ্ঠ রিযিকদাতা কে।"
          }
        ]
      }
    ]
  },
  "62:11": {
    "sections": [
      {
        "h": {
          "en": "How the Surah Closes",
          "bn": "সূরার শেষ দৃশ্য"
        },
        "p": [
          {
            "en": "Wa idha ra'aw tijaratan aw lahwan infaddu ilayha wa tarakuka qa'iman: and when they saw a trade or an amusement, they broke away to it and left you standing. In 62:9 the believers were told to leave selling at the Friday call, and in 62:10 they were allowed back to it once the prayer had ended. The surah's last verse shows a Friday on which the pull of the market came while the Prophet ﷺ was still on his feet.",
            "bn": "ওয়া ইযা রাআও তিজারাতান আও লাহওয়ানিনফাদ্দূ ইলাইহা ওয়া তারাকূকা কাইমা: আর যখন তারা কোনো ব্যবসা বা আমোদ দেখল, সেদিকে ছুটে গেল, আর আপনাকে রেখে গেল দাঁড়ানো অবস্থায়। ৬২:৯ আয়াতে মুমিনদের বলা হয়েছিল জুমুআর ডাক শুনলে বেচাকেনা ছেড়ে দিতে। ৬২:১০ আয়াতে নামায শেষে আবার সেখানে ফেরার অনুমতি এল। সূরার শেষ আয়াত দেখায় এমন এক জুমুআ, যেদিন বাজারের টান এসে পড়েছিল নবী ﷺ দাঁড়িয়ে থাকতেই।"
          },
          {
            "en": "The verse says only 'they'. At-Tabari opens his comment with 'when the believers saw', and al-Muyassar has 'some of the Muslims'. No name is given in the verse, and none is given here. The first half reports what happened; the second is an answer the Prophet ﷺ is told to give, beginning with 'Say', and that answer is about Allah and what is with Him. The remedy has the last word.",
            "bn": "আয়াতে শুধু আছে 'তারা'। তাবারী তাঁর ব্যাখ্যা শুরু করেন 'মুমিনরা যখন দেখল' বলে। মুয়াসসারের ভাষায়, 'মুসলমানদের কেউ কেউ'। আয়াত কারও নাম নেয়নি, এ লেখাতেও কারও নাম নেওয়া হচ্ছে না। প্রথম অর্ধেকে আছে ঘটনার বিবরণ। বাকি অর্ধেক এক জবাব, যা নবী ﷺ-কে দিতে বলা হয়েছে 'বলুন' শব্দ দিয়ে, আর সে জবাবের বিষয় আল্লাহ ও তাঁর কাছে যা আছে। শেষ কথাটা প্রতিকারের।"
          }
        ]
      },
      {
        "h": {
          "en": "Jabir Tells of That Friday",
          "bn": "জাবিরের মুখে সেই জুমুআ"
        },
        "p": [
          {
            "en": "The occasion of this verse is firmly reported, by a man who was there. Sahih Muslim (863) carries it through several routes, and al-Qurtubi quotes the first: 'Jabir b. Abdullah reported that the Apostle (ﷺ) was delivering the sermon on Friday in a standing posture when a caravan from Syria arrived. The people flocked towards it till no one was left (with the Holy Prophet) but twelve persons, and it was on this occasion that this verse in regard to Jumu'a was revealed.\" And when they see merchandise or sport. they break away to it and leave thee standing.\"'",
            "bn": "এ আয়াত নাযিলের উপলক্ষ মজবুত সূত্রে বর্ণিত, আর বর্ণনা করেছেন এমন একজন, যিনি নিজে সেখানে ছিলেন। সহীহ মুসলিমে (৮৬৩) এটি এসেছে কয়েকটি সনদে, প্রথমটি কুরতুবী উদ্ধৃত করেন: \"জাবির ইবন আবদুল্লাহ (রাঃ) থেকে বর্ণিত, নবী ﷺ জুমুআর দিন দাঁড়িয়ে খুতবা দিচ্ছিলেন। এমন সময় শাম থেকে একটি কাফেলা এল। লোকেরা সেদিকে চলে গেল, শেষে ১২ জন পুরুষ ছাড়া আর কেউ রইল না। তখন জুমুআ বিষয়ের এ আয়াত নাযিল হল: আর যখন তারা কোনো ব্যবসা বা আমোদ দেখল, সেদিকে ছুটে গেল, আর আপনাকে রেখে গেল দাঁড়ানো অবস্থায়।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "Al-Bukhari has the same report from Jabir (RA) in several places, 936 and 4899 among them: a caravan came, the people went out to it, twelve remained, and the verse was sent down. The moment is worded differently. In some of his entries they were praying with the Prophet ﷺ, in one they were simply with him on a Friday, while the first route in Muslim says he was giving the sermon. Ibn Kathir, as-Sa'di and al-Muyassar all explain the verse by the sermon.",
            "bn": "বুখারীতেও জাবির (রাঃ)-এর এই বর্ণনা আছে কয়েক জায়গায়, তার মধ্যে ৯৩৬ ও ৪৮৯৯ নম্বরে। মূল কথা একটাই: কাফেলা এল, লোকেরা বেরিয়ে সেদিকে গেলেন, রইলেন ১২ জন, আর আয়াতটি নাযিল হল। মুহূর্তটার বর্ণনায় শব্দের পার্থক্য আছে। বুখারীর কয়েকটি বর্ণনায় তাঁরা নবী ﷺ-এর সঙ্গে নামায পড়ছিলেন, একটিতে শুধু আছে যে জুমুআর দিন তাঁরা তাঁর সঙ্গে ছিলেন। আর মুসলিমের প্রথম সনদে তিনি খুতবা দিচ্ছিলেন। ইবন কাসীর, সা'দী ও মুয়াসসার সবাই আয়াতটি বোঝান খুতবার কথা দিয়ে।"
          },
          {
            "en": "Who stayed? Under the same number in Muslim, Jabir (RA) says in one route that he was one of the twelve, and another route names Abu Bakr and 'Umar (RA) among them. Twelve is the figure in the two Sahihs; the commentaries also relay other counts, from eight to forty. The routes quoted here name some of those who stayed. They name nobody who left.",
            "bn": "কারা থেকে গিয়েছিলেন? মুসলিমে একই নম্বরের এক সনদে জাবির (রাঃ) বলেন, সেই ১২ জনের একজন ছিলেন তিনি নিজে। আরেক সনদে তাঁদের মধ্যে আবু বকর ও উমর (রাঃ)-এর নাম আছে। দুই সহীহ গ্রন্থের সংখ্যা ১২। তাফসীরগুলোতে ৮ থেকে ৪০ পর্যন্ত অন্য সংখ্যাও বর্ণিত আছে। এখানে আনা সনদগুলোতে থেকে যাওয়া কয়েকজনের নাম আছে। যাঁরা উঠে গিয়েছিলেন, তাঁদের কারও নাম নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Hungry Season in Madinah",
          "bn": "মদীনায় তখন অভাবের দিন"
        },
        "p": [
          {
            "en": "The commentaries give reasons for the haste. Al-Hasan, in at-Tabari, says the people of Madinah had been struck by hunger and high prices when the caravan came, and they heard of it during the sermon. Abu Malik says they were afraid that others would reach it before them. Al-Qurtubi relays from al-Kalbi and others that it brought all that people needed, wheat and flour included, in a time of famine. Several reports say that the goods came with Dihyah ibn Khalifah (RA), and Muqatil adds that this was before he accepted Islam.",
            "bn": "এই তাড়ার কারণ তাফসীরগুলো খুলে বলে। তাবারীতে হাসান বলেন, মদীনার মানুষ তখন ক্ষুধা আর চড়া দামে কষ্ট পাচ্ছিল। এমন সময় কাফেলা এল, আর খুতবার মধ্যেই তাঁরা সে খবর শুনলেন। আবু মালিক বলেন, তাঁদের ভয় ছিল, অন্যরা আগে পৌঁছে যাবে। কালবী ও অন্যদের থেকে কুরতুবী আনেন, দুর্ভিক্ষের সেই সময়ে কাফেলায় ছিল মানুষের দরকারি সবকিছু, গম আর আটাও। কয়েকটি বর্ণনায় আছে, পণ্য এনেছিলেন দিহইয়া ইবন খলীফা (রাঃ)। মুকাতিল যোগ করেন, এটা তাঁর ইসলাম গ্রহণের আগের কথা।"
          },
          {
            "en": "A second reason concerns what they knew. Ibn Kathir and al-Qurtubi bring, from Abu Dawud's Marasil, an account by Muqatil ibn Hayyan: in those days the Friday prayer came before the sermon, as on the two 'Ids, so the prayer was already over. In al-Qurtubi's text they supposed that there was nothing wrong in leaving the sermon, and the sermon was afterwards placed before the prayer. Ma'arif al-Qur'an repeats this and sets beside it the scarcity and the fear of missing essential goods.",
            "bn": "আরেকটি কারণ তাঁদের জানা নিয়ে। আবু দাউদের মারাসীল থেকে ইবন কাসীর ও কুরতুবী আনেন মুকাতিল ইবন হাইয়ানের কথা: সেই সময় জুমুআর নামায হত খুতবার আগে, দুই ঈদের মতো। তাই নামায ততক্ষণে শেষ হয়ে গিয়েছিল। কুরতুবীর পাঠে আছে, তাঁরা ভেবেছিলেন খুতবা ছেড়ে যাওয়ায় দোষের কিছু নেই। পরে খুতবাকে নামাযের আগে আনা হয়। মাআরিফুল কুরআন এ কথা উল্লেখ করে, আর তার পাশে রাখে অভাবের কথা, জরুরি জিনিস হাতছাড়া হওয়ার ভয়ের কথা।"
          },
          {
            "en": "Both relay that second account without grading it themselves. Ibn Kathir introduces it with 'it has been said', and al-Qurtubi quotes as-Suhayli's remark on it: although it has not been transmitted by an established route, thinking well of the Prophet's Companions calls for it to be true. Al-Qurtubi himself says that, given their merit, it would have been fitting for them not to leave. So he keeps two things together, the excuse made for them and the high standard they were held to.",
            "bn": "এই দ্বিতীয় বিবরণটি দুজনেই এনেছেন, নিজেরা এর মান বলেননি। ইবন কাসীর এটি আনেন 'বলা হয়েছে' বলে। কুরতুবী এ নিয়ে সুহাইলীর মন্তব্য উদ্ধৃত করেন: প্রতিষ্ঠিত কোনো সূত্রে এটি না এলেও, নবী ﷺ-এর সাহাবীদের প্রতি সুধারণার দাবি হল কথাটি সত্য হওয়া। কুরতুবী নিজে বলেন, তাঁদের যে মর্যাদা, তাতে না যাওয়াটাই তাঁদের মানাত। অর্থাৎ তিনি দুটি কথাই ধরে রাখেন: তাঁদের পক্ষের ওজর, আর তাঁদের কাছ থেকে প্রত্যাশার উঁচু মান।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Amusement Was It?",
          "bn": "আমোদটা কী ছিল"
        },
        "p": [
          {
            "en": "Tijarah, trade, is the plainer word. At-Tabari takes it as a trading caravan and relays that its load was oil from Syria. Mujahid speaks more broadly, of men who used to get up to their watering camels and to journeys, seeking trade. Lahw, amusement, comes from the same root as the verb in 63:9, where the believers are told not to let wealth and children divert them. What kind of lahw is meant here is disputed, and at-Tabari says so in as many words.",
            "bn": "তিজারাহ, অর্থাৎ ব্যবসা, তুলনায় সহজ শব্দ। তাবারী একে ধরেন বাণিজ্য কাফেলা হিসেবে, আর বর্ণনা আনেন যে তাতে ছিল শামের তেল। মুজাহিদের কথা আরও বিস্তৃত: কিছু মানুষ ব্যবসার খোঁজে উঠে যেতেন পানি টানা উটের কাছে, সফরের দিকে। লাহও, অর্থাৎ আমোদ, এসেছে সেই একই ধাতু থেকে, যা আছে ৬৩:৯ আয়াতের ক্রিয়ায়। সেখানে মুমিনদের বলা হয়েছে, সম্পদ আর সন্তান যেন তাদের ভুলিয়ে না রাখে। এখানে কোন ধরনের লাহও বোঝানো হয়েছে, তা নিয়ে মতভেদ আছে, আর তাবারী কথাটা সোজাসুজি বলেন।"
          },
          {
            "en": "Some said drums and pipes: at-Tabari relays from Jabir (RA) that girls being married would pass by with them. Mujahid said the drum. At-Tabari prefers the report from Jabir, because he had lived among those people and seen their affairs. Al-Baghawi, after Muqatil's account, takes it as the drum beaten to announce the caravan. Al-Qurtubi also carries the view that watching the caravan go by was itself the amusement, blameless at another time, but weighty here because it meant turning from the Prophet ﷺ.",
            "bn": "কেউ বলেছেন ঢোল আর বাঁশি। তাবারী জাবির (রাঃ) থেকে বর্ণনা করেন, মেয়েদের বিয়ে হলে তারা এসব বাজিয়ে পাশ দিয়ে যেত। মুজাহিদ বলেছেন ঢোল। তাবারীর পছন্দ জাবিরের বর্ণনা, কারণ তিনি সেই মানুষদের মধ্যে ছিলেন, তাঁদের অবস্থা নিজে দেখেছেন। মুকাতিলের বিবরণ এনে বাগাভী একে ধরেন কাফেলার আগমন জানানোর ঢোল। কুরতুবী আরেকটি মত আনেন: কাফেলা যেতে দেখাটাই ছিল আমোদ। অন্য সময়ে তাতে গুনাহ ছিল না, কিন্তু এখানে তা গুরুতর, কারণ এতে নবী ﷺ-এর দিক থেকে মুখ ফেরানো হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Things, One Pronoun",
          "bn": "দুটো জিনিস, একটি সর্বনাম"
        },
        "p": [
          {
            "en": "Two things are seen, a trade or an amusement, yet they break away ilayha, to it: one pronoun, feminine like the word tijarah. Al-Baghawi and al-Qurtubi give the same reason: it returns to the trade because the trade is the more important of the two. At-Tabari's paraphrase goes the same way: they hurried to the trade. Al-Qurtubi adds another explanation under 'it is said'. The sentence is shortened: when they saw a trade they broke away to it, or an amusement, to that, and the second half was left out because the first points to it.",
            "bn": "দেখা হল দুটি জিনিস, ব্যবসা অথবা আমোদ। অথচ তারা ছুটে গেল ইলাইহা, 'সেটির দিকে'। সর্বনাম একটাই, আর তা তিজারাহ শব্দের মতোই স্ত্রীলিঙ্গ। বাগাভী ও কুরতুবী একই কারণ দেখান: সর্বনামটি ফিরেছে ব্যবসার দিকে, কারণ দুটোর মধ্যে সেটাই বেশি গুরুত্বের। তাবারীর ব্যাখ্যাও সেদিকে যায়: তারা দ্রুত গেল ব্যবসার দিকে। কুরতুবী 'বলা হয়' বলে আরেকটি ব্যাখ্যা দেন। বাক্যটি সংক্ষেপ করা হয়েছে: ব্যবসা দেখলে তারা সেদিকে ছুটল, আমোদ দেখলে সেদিকে। প্রথম অংশ থেকেই বোঝা যায় বলে দ্বিতীয় অংশ আর বলা হয়নি।"
          },
          {
            "en": "The verb is infaddu; at-Tabari glosses it as hurried, al-Muyassar as dispersed. What follows is our own observation, not from the commentaries read here: the same verb stands in 63:7, where scattering the people around the Prophet ﷺ is what the hypocrites want, and in 3:159, where Allah tells him that, had he been harsh, they would have scattered from around him. That verse goes straight on: so pardon them, and ask forgiveness for them.",
            "bn": "ক্রিয়াটি ইনফাদ্দূ। তাবারীর ব্যাখ্যায় এর মানে তারা দ্রুত গেল, মুয়াসসারের ব্যাখ্যায় তারা ছড়িয়ে পড়ল। এরপরের কথাটি আমাদের নিজেদের পর্যবেক্ষণ, এখানে পড়া তাফসীরগুলো থেকে নেওয়া নয়। একই ক্রিয়া আছে ৬৩:৭ আয়াতে, যেখানে নবী ﷺ-এর চারপাশের মানুষদের সরিয়ে দিতে চায় মুনাফিকরা। আছে ৩:১৫৯ আয়াতেও, যেখানে আল্লাহ তাঁকে বলেন, আপনি কঠোর হলে তারা আপনার চারপাশ থেকে সরে যেত। সে আয়াতে ঠিক তার পরেই আসে: তাই তাদের মাফ করে দিন, তাদের জন্য ক্ষমা চান।"
          }
        ]
      },
      {
        "h": {
          "en": "You, Still on the Minbar",
          "bn": "মিম্বারে তখনো আপনি"
        },
        "p": [
          {
            "en": "Wa tarakuka qa'iman: and they left you standing. Ibn Kathir explains, on the minbar, giving the sermon, and names Abu al-'Aliyah, al-Hasan, Zayd ibn Aslam and Qatadah for it. In al-Baghawi, 'Abdullah ibn 'Umar (RA) is asked whether the Prophet ﷺ gave the sermon standing or sitting, and answers by pointing to these words. Ibn Kathir adds Jabir ibn Samurah's report, which Muslim (862) records: there were two sermons with a sitting between them, and in them the Prophet ﷺ recited the Qur'an and reminded the people.",
            "bn": "ওয়া তারাকূকা কাইমা: আর তারা আপনাকে রেখে গেল দাঁড়ানো অবস্থায়। ইবন কাসীর বোঝান, মিম্বারে, খুতবা দেওয়া অবস্থায়। এ ব্যাখ্যার জন্য তিনি আবুল আলিয়া, হাসান, যায়দ ইবন আসলাম ও কাতাদার নাম নেন। বাগাভীতে আছে, আবদুল্লাহ ইবন উমর (রাঃ)-কে জিজ্ঞেস করা হল, নবী ﷺ খুতবা দিতেন দাঁড়িয়ে নাকি বসে। তিনি জবাবে এ শব্দগুলোই দেখিয়ে দেন। ইবন কাসীর জাবির ইবন সামুরা (রাঃ)-এর বর্ণনাও আনেন, যা মুসলিমে (৮৬২) আছে: খুতবা ছিল দুটি, মাঝখানে বসা। তাতে নবী ﷺ কুরআন পড়তেন আর মানুষকে উপদেশ দিতেন।"
          },
          {
            "en": "Jurists take up rulings on the Friday sermon at this verse and differ over several of them; those belong to the books of law. What any reader can notice is the change of address. The verse has been speaking about 'them', and here it speaks to him. It does not say that they left the mosque, or left the sermon. It says they left you, while you stood reciting the words of Allah to them.",
            "bn": "জুমুআর খুতবার নানা বিধান নিয়ে ফকীহরা এ আয়াতের কাছে আলোচনা করেন, কয়েকটিতে তাঁদের মতভেদও আছে। সে আলোচনার জায়গা ফিকহের কিতাব। তবে সম্বোধনের বদলটা যেকোনো পাঠকের চোখে পড়ে। আয়াত এতক্ষণ বলছিল 'তাদের' কথা, এখানে এসে সরাসরি তাঁর সঙ্গে কথা বলে। বলে না যে তারা মসজিদ ছেড়ে গেল, বা খুতবা ছেড়ে গেল। বলে, আপনাকে রেখে গেল, যিনি দাঁড়িয়ে তাদের আল্লাহর কালাম শোনাচ্ছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Better Than Both of Them",
          "bn": "দুটোর চেয়েই উত্তম"
        },
        "p": [
          {
            "en": "Qul ma 'inda-llahi khayr: say, what is with Allah is better. The answer does not call trade bad; 62:10 had just sent the worshippers out to seek Allah's bounty. It compares. At-Tabari takes 'what is with Allah' as the reward for whoever sat listening to the Prophet's sermon and admonition until he finished. Al-Baghawi has the reward for the prayer and for staying firm with the Prophet ﷺ. Ibn Kathir places it in the Hereafter. Ma'arif al-Qur'an agrees, and thinks it not far-fetched that those who set business aside for prayer and sermon find blessing in their provision here too.",
            "bn": "কুল মা ইনদাল্লাহি খাইর: বলুন, আল্লাহর কাছে যা আছে তা-ই উত্তম। এ জবাব ব্যবসাকে মন্দ বলে না। ৬২:১০ আয়াত তো একটু আগেই নামাযিদের আল্লাহর অনুগ্রহ খুঁজতে পাঠিয়েছে। এখানে আছে তুলনা। তাবারীর মতে 'আল্লাহর কাছে যা আছে' মানে তার সওয়াব, যে নবী ﷺ-এর খুতবা ও উপদেশ শেষ হওয়া পর্যন্ত বসে শুনেছে। বাগাভী বলেন, নামাযের আর নবী ﷺ-এর সঙ্গে অটল থাকার সওয়াব। ইবন কাসীর একে রাখেন আখিরাতে। মাআরিফুল কুরআন একমত, আর মনে করে, নামায ও খুতবার জন্য যারা কাজকারবার সরিয়ে রাখে, দুনিয়ার রিযিকেও তাদের বরকত পাওয়া অসম্ভব কিছু নয়।"
          },
          {
            "en": "Al-Qurtubi sets out two readings. By the first, the reward of your prayer is better than the pleasure of your amusement and the profit of your trade. By the second, the provision Allah has allotted you is better than what you gained from your amusement and your trade. So reward is weighed against gain, or provision against provision. As-Sa'di touches both sides: such gains are few and troubled, and they cost the good of the Hereafter, while patience in obeying Allah does not make anyone miss his provision.",
            "bn": "কুরতুবী দুটি অর্থ সামনে রাখেন। প্রথমটিতে, তোমাদের নামাযের সওয়াব তোমাদের আমোদের স্বাদ আর ব্যবসার লাভের চেয়ে উত্তম। দ্বিতীয়টিতে, আল্লাহ তোমাদের জন্য যে রিযিক ভাগ করে রেখেছেন, তা আমোদ আর ব্যবসা থেকে পাওয়া জিনিসের চেয়ে উত্তম। অর্থাৎ হয় সওয়াবকে মাপা হচ্ছে লাভের সঙ্গে, নয়তো রিযিককে রিযিকের সঙ্গে। সা'দীর কথা দুদিকই ছুঁয়ে যায়: এমন লাভ সামান্য, তাতে অশান্তি মেশানো, আর তার দামে হাতছাড়া হয় আখিরাতের কল্যাণ। অথচ আল্লাহর আনুগত্যে ধৈর্য ধরলে কারও রিযিক ছুটে যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Provision Sought in Its Time",
          "bn": "সময়মতো রিযিক খোঁজা"
        },
        "p": [
          {
            "en": "Wa-llahu khayru-r-raziqin: and Allah is the best of providers. If hunger drew people out, this line speaks to hunger. At-Tabari hears an invitation in it: turn to Him in seeking your provision, and ask Him to widen His bounty for you. Al-Baghawi gives the ground: He is the One who brings provisions into being, so ask Him. Al-Muyassar adds that obeying Him is itself the help to seek in reaching what is with Him. Ibn Kathir reads it of whoever relies on Him and seeks provision in its time.",
            "bn": "ওয়াল্লাহু খাইরুর রাযিকীন: আর আল্লাহ সবচেয়ে উত্তম রিযিকদাতা। ক্ষুধাই যদি মানুষকে টেনে নিয়ে থাকে, তবে শেষ বাক্যটি কথা বলে সেই ক্ষুধার সঙ্গেই। তাবারী এতে একটা আহ্বান শোনেন: রিযিকের খোঁজে তাঁর দিকেই ফেরো, তাঁর কাছেই চাও যেন তিনি অনুগ্রহ বাড়িয়ে দেন। বাগাভী কারণটা বলেন: রিযিক অস্তিত্বে আনেন তিনিই, তাই তাঁর কাছেই চাও। মুয়াসসার যোগ করে, তাঁর কাছে যা আছে তা পেতে সাহায্য নিতে হয় তাঁরই আনুগত্যের। ইবন কাসীর কথাটি বোঝেন তার জন্য, যে তাঁর উপর ভরসা করে আর সময়মতো রিযিক খোঁজে।"
          },
          {
            "en": "'In its time' could stand over the surah's closing verses together. 62:9 closes the market at the call, 62:10 opens it after the prayer, and 62:11 shows how hard the wait between them can be. The reflection on 62:10 gives the prayer 'Irak ibn Malik used to say at the mosque door, which ends on these same words. As-Sa'di closes the thought by recalling that whoever is mindful of Allah is provided for from where he does not expect, the promise made in 65:2 and 65:3.",
            "bn": "'সময়মতো' কথাটা সূরার শেষ আয়াতগুলোর উপরেই লিখে রাখা যায়। ৬২:৯ আয়াত ডাকের সময় বাজার বন্ধ করে, ৬২:১০ আয়াত নামাযের পর তা খুলে দেয়, আর ৬২:১১ আয়াত দেখায় মাঝের অপেক্ষাটুকু কত কঠিন হতে পারে। মসজিদের দরজায় দাঁড়িয়ে ইরাক ইবন মালিক যে দোয়া করতেন, তা আছে ৬২:১০ আয়াতের আলোচনায়, আর তার শেষেও আছে এই একই কথা। সা'দী মনে করিয়ে দেন, যে আল্লাহকে ভয় করে চলে, তিনি তাকে এমন জায়গা থেকে রিযিক দেন যা সে ভাবতেও পারে না। এ ওয়াদা আছে ৬৫:২ ও ৬৫:৩ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Corrected, and Still Honoured",
          "bn": "সংশোধন, তবু সম্মান অটুট"
        },
        "p": [
          {
            "en": "The people corrected here are also honoured in the Qur'an: in 9:100 Allah is pleased with the first forerunners of the Emigrants and the Helpers. This verse describes one incident, and it licenses nobody to belittle the Companions (RA), to guess at who left, or to sneer at a worshipper who slips out early today. At-Tabari, al-Baghawi and Ibn Kathir also relay a warning, raised to the Prophet ﷺ, about what would have followed had everyone gone. None of them grades it, so it is only mentioned here.",
            "bn": "এ আয়াত যাঁদের সংশোধন করছে, কুরআন তাঁদের সম্মানও দিয়েছে। ৯:১০০ আয়াতে আল্লাহ মুহাজির ও আনসারদের প্রথম অগ্রগামীদের উপর সন্তুষ্ট। এ আয়াতে আছে একটি ঘটনার বিবরণ। সাহাবীদের (রাঃ) ছোট করার, কে উঠে গিয়েছিলেন তা আন্দাজ করার, কিংবা আজ কোনো নামাযি আগে বেরিয়ে গেলে তাকে নিয়ে বিদ্রূপ করার কোনো অনুমতি এতে নেই। সবাই চলে গেলে কী হত, সে বিষয়ে নবী ﷺ-এর নামে একটি সতর্কবাণীও তাবারী, বাগাভী ও ইবন কাসীর আনেন। তাঁরা কেউ এর মান বলেননি, তাই এখানে শুধু উল্লেখটুকু থাকল।"
          },
          {
            "en": "As-Sa'di turns the verse on oneself. When someone has given himself to worship and the soul begins to pull towards amusement, trade and desire, he should remind it of the good that is with Allah. That can be practised in any Friday row, when the phone lights up or a customer is waiting. The need may be real, and the verse does not mock it. It names the One who provides. 24:37 praises men whom neither trade nor sale distracts; staying seated until the sermon ends is one small way to stand near them.",
            "bn": "সা'দী আয়াতটিকে ফিরিয়ে দেন নিজের দিকে। বান্দা যখন ইবাদতে মন দিয়েছে, আর নফস টানছে আমোদ, ব্যবসা আর কামনার দিকে, তখন নফসকে মনে করিয়ে দেওয়া দরকার আল্লাহর কাছে কী কল্যাণ আছে। জুমুআর যেকোনো কাতারে এর চর্চা করা যায়, যখন ফোনের পর্দা জ্বলে ওঠে কিংবা ক্রেতা অপেক্ষা করে। প্রয়োজনটা সত্যি হতে পারে, আয়াত তা নিয়ে উপহাস করে না। শুধু বলে দেয়, রিযিক কে দেন। ২৪:৩৭ আয়াতে সেই মানুষদের প্রশংসা আছে, ব্যবসা বা বেচাকেনা যাঁদের ভোলাতে পারে না। খুতবা শেষ হওয়া পর্যন্ত বসে থাকা তাঁদের কাছাকাছি দাঁড়ানোর ছোট একটা উপায়।"
          }
        ]
      }
    ]
  }
});
