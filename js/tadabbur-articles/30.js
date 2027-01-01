/**
 * Tadabbur long-form articles — surah 30.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "30:3": {
    "sections": [
      {
        "h": {
          "en": "A Date Set in Defeat",
          "bn": "পরাজয়ের দিনেই বেঁধে দেওয়া তারিখ"
        },
        "p": [
          {
            "en": "The surah opens with a report that sounds like bad news. Ghulibat al-Rum: the Byzantines have been defeated, fi adna al-ard, in the nearest land. The Persians, a fire-worshipping power, had broken the Christian empire of Rome, and word of it reached Makkah while the Prophet (ﷺ) was still there. As as-Sa'di notes, Persia and Rome were then among the strongest states on earth, and this was no border skirmish but a crushing loss for the side the believers felt closest to.",
            "bn": "সূরাটি শুরু হয় এমন এক খবর দিয়ে, যা শুনলে দুঃসংবাদই মনে হয়। গুলিবাতির রূম: রোমানরা পরাজিত হয়েছে, ফী আদনাল আরদ, নিকটতম ভূমিতে। আগুনপূজারি পারস্য খ্রিস্টান রোমান সাম্রাজ্যকে ভেঙে দিয়েছিল, আর নবী ﷺ তখনো মক্কায়, এমন সময় খবরটা সেখানে এসে পৌঁছল। সাদী বলেন, পারস্য আর রোম তখন দুনিয়ার সবচেয়ে শক্তিশালী রাষ্ট্রগুলোর মধ্যে ছিল। কাজেই এটা সীমান্তের কোনো ছোটখাটো সংঘর্ষ ছিল না। মুমিনরা যে পক্ষকে নিজেদের কাছের মনে করত, তারাই শোচনীয়ভাবে হেরে গিয়েছিল।"
          },
          {
            "en": "The lines that follow turn the defeat around. Wa-hum min ba'di ghalabihim sayaghlibun: and they, after their defeat, will themselves overcome, fi bid'i sinin, within a few years. Verse three is the hinge of the whole passage; it holds both halves, the fall and the promised rise, in a single breath. The parties mattered. The Persians were idolaters like the Quraysh; the Romans were People of the Book, nearer to the believers in creed. As-Sa'di: the Muslims loved a Roman victory, the idolaters a Persian win.",
            "bn": "এর পরের কথাগুলো পরাজয়ের ছবিটাই উল্টে দেয়। ওয়াহুম মিন বা'দি গালাবিহিম সাইয়াগলিবূন: আর তারা তাদের পরাজয়ের পর নিজেরাই জয়ী হবে, ফী বিদ'ই সিনীন, কয়েক বছরের মধ্যেই। পুরো অংশটা ঘোরে ৩ নম্বর আয়াতকে ঘিরে। পতন আর প্রতিশ্রুত উত্থান, দুটোই এই আয়াত এক নিঃশ্বাসে বলে দেয়। কোন পক্ষ কারা, সেটাও গুরুত্বপূর্ণ। পারসিকরা ছিল কুরাইশদের মতোই মূর্তিপূজারি, আর রোমানরা আহলে কিতাব, বিশ্বাসে মুমিনদের বেশি কাছের। সাদী বলেন, মুসলিমরা চাইত রোম জিতুক, আর মুশরিকরা চাইত পারস্য।"
          },
          {
            "en": "Al-Baghawi records how the defeat was thrown in the believers' faces. The idolaters of Makkah told the Muslims: you are People of the Book and so are the Christians, we are unlettered like the Persians, our side has beaten your side, and if you fight us we will beat you too. It was a taunt built on an analogy, and the revelation answered it not by denying the loss but by naming what would come after it.",
            "bn": "পরাজয়টা কীভাবে মুমিনদের মুখের ওপর ছুঁড়ে মারা হয়েছিল, বাগাভী তা তুলে ধরেন। মক্কার মুশরিকরা মুসলিমদের বলল: তোমরা আহলে কিতাব, খ্রিস্টানরাও আহলে কিতাব, আর আমরা পারসিকদের মতোই নিরক্ষর। আমাদের পক্ষ তোমাদের পক্ষকে হারিয়েছে, তোমরা আমাদের সঙ্গে লড়লে তোমাদেরও হারাব। এটা ছিল এক তুলনার ওপর গড়া খোঁচা। ওহি এর জবাব দিল পরাজয়কে অস্বীকার করে নয়, বরং এর পরে কী আসবে তা জানিয়ে দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Nearest Land",
          "bn": "নিকটতম সেই ভূমি"
        },
        "p": [
          {
            "en": "Fi adna al-ard, in the nearest land. Al-Qurtubi glosses adna plainly: its meaning is aqrab, nearest. But nearest to whom? At-Tabari reads the stretch from the land of Syria toward the land of Persia. The commentators then fix the spot differently. 'Ikrima places the battle at Adhri'at and Busra, which he calls the part of Syria closest to the lands of the Arabs, where the two armies met.",
            "bn": "ফী আদনাল আরদ, নিকটতম ভূমিতে। কুরতুবী আদনা শব্দের সোজা অর্থ বলেন: আকরাব, অর্থাৎ সবচেয়ে কাছের। কিন্তু কার সবচেয়ে কাছে? তাবারীর মতে, এ হলো শাম থেকে পারস্যের দিকে বিস্তৃত এলাকা। তবে জায়গাটা ঠিক কোথায়, তা নিয়ে তাফসীরকারদের মত ভিন্ন ভিন্ন। ইকরিমার মতে যুদ্ধ হয়েছিল আযরিআত আর বুসরায়। তিনি একে বলেন শামের সেই অংশ, যা আরবদের ভূমির সবচেয়ে কাছে। সেখানেই দুই বাহিনী মুখোমুখি হয়েছিল।"
          },
          {
            "en": "Others move the pin. Mujahid names al-Jazira, the region lying between Iraq and Syria. Muqatil puts it in Jordan and Palestine. Ibn 'Atiyya reconciles the reports by noticing that nearest shifts with the vantage point: if the clash was at Adhri'at it is the nearest land relative to Makkah; if in al-Jazira, nearest to the land of the Persian king; if in Jordan, nearest to the land of the Romans. One word, read from three cities, still fits.",
            "bn": "অন্যরা জায়গাটা দেখান অন্যত্র। মুজাহিদ বলেন জাযীরার কথা, ইরাক আর শামের মাঝের অঞ্চল। মুকাতিলের মতে তা জর্ডান আর ফিলিস্তিনে। ইবন আতিয়্যা বর্ণনাগুলো মিলিয়ে দেন এভাবে: কোথা থেকে দেখা হচ্ছে, তার ওপর নির্ভর করে 'নিকটতম' কথাটার অর্থ বদলায়। যুদ্ধ আযরিআতে হলে তা মক্কার হিসাবে নিকটতম ভূমি; জাযীরায় হলে পারস্য-সম্রাটের ভূমির নিকটতম; জর্ডানে হলে রোমের ভূমির নিকটতম। তিন শহর থেকে দেখলেও একই শব্দ ঠিকঠাক খাপ খেয়ে যায়।"
          },
          {
            "en": "There is a further sense folded into adna. Its root carries both nearness and lowness, and the ground Muqatil names, the Jordan valley running down toward the Dead Sea, is the lowest land on the face of the earth. The commentators quoted here settle on nearest, yet the word itself leaves the other sense standing, and the geography sits comfortably with either reading. A single term holds both the measure of distance and the lie of the land.",
            "bn": "আদনা শব্দের ভেতরে আরেকটি অর্থও লুকিয়ে আছে। এর ধাতুতে কাছে থাকা আর নিচু হওয়া, দুই অর্থই আছে। আর মুকাতিল যে ভূমির কথা বলেন, মৃত সাগরের দিকে নেমে যাওয়া জর্ডান উপত্যকা, সেটাই পৃথিবীর সবচেয়ে নিচু ভূমি। এখানে উদ্ধৃত তাফসীরকারেরা 'নিকটতম' অর্থটাই গ্রহণ করেন। তবু শব্দটা নিজে অন্য অর্থটাও বাতিল করে না, আর ভূগোলও দুই অর্থের সঙ্গেই মিলে যায়। একটি শব্দেই ধরা আছে দূরত্বের মাপ আর জমির ঢাল, দুটোই।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Readings, Two Prophecies",
          "bn": "দুই পাঠ, দুই ভবিষ্যদ্বাণী"
        },
        "p": [
          {
            "en": "The verse carries one of the most consequential variant readings in the Qur'an, and the commentators name it openly. The dominant reading is ghulibat al-Rum, passive, the Romans have been defeated, with a damma on the ghayn, paired with sayaghlibun in the active, they will overcome. Abu Ja'far an-Nahhas states flatly that this is the reading of most people. Ibn 'Atiyya calls the damma reading the more sound, and notes that people are agreed on sayaghlibun with a fatha, meaning the Romans.",
            "bn": "কুরআনের সবচেয়ে গুরুত্বপূর্ণ কিরাআত-ভিন্নতাগুলোর একটি আছে এই আয়াতে, আর তাফসীরকারেরা তা খোলাখুলিই বলেন। প্রধান পাঠ হলো গুলিবাতির রূম, গাইন অক্ষরে পেশ দিয়ে কর্মবাচ্যে: রোমানরা পরাজিত হয়েছে। এর সঙ্গে আছে কর্তৃবাচ্যে সাইয়াগলিবূন: তারা জয়ী হবে। আবু জাফর নাহহাস সোজাসুজি বলেন, অধিকাংশ মানুষ এভাবেই পড়েন। ইবন আতিয়্যা পেশের পাঠকেই বেশি সঠিক বলেন। তিনি আরও জানান, সাইয়াগলিবূন শব্দটি ইয়া অক্ষরে যবর দিয়ে পড়া এবং এর দ্বারা রোমানদের বোঝানো, এ নিয়ে সবাই একমত।"
          },
          {
            "en": "A minority read it the other way. Al-Qurtubi reports that Abu Sa'id al-Khudri, 'Ali ibn Abi Talib and Mu'awiya ibn Qurra recited ghalabat al-Rum, active, the Romans have conquered, and that Ibn 'Umar read sayughlabun in the passive, they will be defeated. Read this way the prophecy turns inside out: the Romans have just won, and it is now the other side whose fall is foretold. Ibn 'Atiyya says this reading inverts the meaning that the mass of reports corroborate.",
            "bn": "অল্প কিছু কারী পড়েছেন উল্টোভাবে। কুরতুবী জানান, আবু সাঈদ খুদরী, আলী ইবন আবি তালিব আর মুআবিয়া ইবন কুররা পড়তেন গালাবাতির রূম, কর্তৃবাচ্যে: রোমানরা জয়ী হয়েছে। আর ইবন উমর পড়তেন সাইয়ুগলাবূন, কর্মবাচ্যে: তারা পরাজিত হবে। এভাবে পড়লে ভবিষ্যদ্বাণীটা পুরোপুরি উল্টে যায়। রোমানরা সবেমাত্র জিতেছে, আর এবার আগাম বলা হচ্ছে অন্য পক্ষের পতনের কথা। ইবন আতিয়্যা বলেন, এই পাঠ অর্থটাকে উল্টে দেয়, অথচ অধিকাংশ বর্ণনা প্রথম অর্থটিকেই সমর্থন করে।"
          },
          {
            "en": "The grammar is what moves the referent. In the dominant reading the Romans are the object of the first verb, defeated, then the subject of the second, the ones who will overcome, so min ba'di ghalabihim means after their own defeat. An-Nahhas spells out the other path: whoever reads sayughlabun makes the sense and the Persians, after their victory, will be defeated. A single vowel decides who is beaten and who is beaten back. Both are transmitted; the first is what the chains overwhelmingly carry.",
            "bn": "কার কথা বলা হচ্ছে, তা ঠিক করে দেয় ব্যাকরণ। প্রধান পাঠে রোমানরা প্রথম ক্রিয়ার কর্ম, অর্থাৎ পরাজিত, আর দ্বিতীয় ক্রিয়ার কর্তা, অর্থাৎ যারা জয়ী হবে। তাই মিন বা'দি গালাবিহিম মানে নিজেদের পরাজয়ের পর। নাহহাস অন্য পথটাও খুলে বলেন: যে সাইয়ুগলাবূন পড়ে, তার পাঠে অর্থ দাঁড়ায়, আর পারসিকরা তাদের জয়ের পর পরাজিত হবে। একটিমাত্র স্বরচিহ্নই ঠিক করে দেয়, কে হারল আর কে পাল্টা মার খেল। দুটো পাঠই বর্ণিত, তবে সনদের বেশির ভাগই প্রথমটির পক্ষে।"
          }
        ]
      },
      {
        "h": {
          "en": "Abu Bakr's Wager",
          "bn": "আবু বকরের বাজি"
        },
        "p": [
          {
            "en": "The prophecy was so improbable that it was staked on camels. At-Tirmidhi records from Niyar ibn Mukram al-Aslami that when the verses came down, Persia was dominant over Rome, and the Muslims longed for a Roman victory because the Romans were People of the Book, while the Quraysh wanted Persia, who shared their idolatry and their denial of the Resurrection. Abu Bakr (RA) went out proclaiming the verses through the quarters of Makkah.",
            "bn": "ভবিষ্যদ্বাণীটা এতটাই অসম্ভব ছিল যে তার ওপর উটের বাজি ধরা হয়েছিল। তিরমিযী নিয়ার ইবন মুকরিম আসলামী থেকে বর্ণনা করেন, আয়াতগুলো নাজিল হওয়ার সময় পারস্য ছিল রোমের ওপর বিজয়ী। মুসলিমরা চাইত রোমের জয়, কারণ রোমানরা আহলে কিতাব; আর কুরাইশরা চাইত পারস্যের জয়, কারণ তারা কুরাইশদের মতোই মূর্তিপূজারি আর পুনরুত্থান অস্বীকারকারী। আবু বকর (রাঃ) বেরিয়ে পড়লেন মক্কার অলিগলিতে আয়াতগুলো ঘোষণা করতে করতে।"
          },
          {
            "en": "Some Quraysh challenged him to a bet, before betting was forbidden, and the narration runs: \"They said to Abu Bakr: Bid' means between three and nine years, so let us agree on the middle. So they agreed on six years. Then six years passed without the Romans being victorious, and the idolaters took what they won in the bet from Abu Bakr. When the seventh year came and the Romans finally beat the Persians, the Muslims rebuked Abu Bakr for agreeing to six years. He said: Because Allah said: In Bid' years. At that time, many people became Muslims.\" At-Tirmidhi graded it sahih hasan gharib.",
            "bn": "কিছু কুরাইশ তাঁকে বাজি ধরার চ্যালেঞ্জ দিল। এটা বাজি নিষিদ্ধ হওয়ার আগের ঘটনা। বর্ণনাটি এমন: \"তারা আবু বকরকে বলল: বিদ' মানে ৩ থেকে ৯ বছর, চলো মাঝামাঝি একটা মেয়াদ ঠিক করি। তারা ৬ বছর ঠিক করল। এরপর ৬ বছর কেটে গেল, রোমানরা জিতল না, আর মুশরিকরা বাজিতে জেতা মাল আবু বকরের কাছ থেকে নিয়ে নিল। সপ্তম বছরে রোমানরা শেষমেশ পারস্যকে হারাল। তখন মুসলিমরা ছয় বছর ঠিক করার জন্য আবু বকরকে দোষ দিল। তিনি বললেন: কারণ আল্লাহ বলেছেন, বিদ' বছরের মধ্যে। তখন বহু মানুষ ইসলাম গ্রহণ করল।\" তিরমিযী একে সহীহ হাসান গরীব বলেছেন।"
          },
          {
            "en": "Two things in the report deserve care. The bet was a form of gambling, and the narration itself marks it as before betting was forbidden; once it was prohibited in Madinah this was no longer open to anyone, and the commentators note the Prophet (ﷺ) later told Abu Bakr to give such winnings away in charity. And the lesson Abu Bakr drew was precise: he had fixed six years, but the word was bid', which the scholars gloss as between three and nine, the Qur'an's own margin and not his.",
            "bn": "বর্ণনাটির দুটি দিক খেয়াল রাখার মতো। প্রথমত, বাজিটা ছিল জুয়ারই একটা রূপ, আর বর্ণনা নিজেই জানিয়ে দেয় যে এটা বাজি নিষিদ্ধ হওয়ার আগের ঘটনা। মদিনায় তা হারাম হওয়ার পর এ পথ আর কারও জন্য খোলা থাকেনি। তাফসীরকারেরা বলেন, নবী ﷺ পরে আবু বকরকে এমন জেতা মাল সদকা করে দিতে বলেছিলেন। দ্বিতীয়ত, আবু বকর যে শিক্ষা নিলেন তা খুব নির্দিষ্ট। তিনি বেঁধেছিলেন ৬ বছর, কিন্তু কুরআনের শব্দ ছিল বিদ', আলেমরা যার অর্থ করেন ৩ থেকে ৯। এই সীমা কুরআনেরই দেওয়া, তাঁর নিজের নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Forecast Against the Odds",
          "bn": "অসম্ভবের বিরুদ্ধে ভবিষ্যদ্বাণী"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an draws out how unlikely the prediction was when it was made. The Persians had so thoroughly broken the Roman Empire that, in the ordinary world of cause and effect, no observer could have foreseen a reversal. It quotes Edward Gibbon, the historian of Rome, who wrote that at the time the prophecy was delivered no prophecy could be more distant from its accomplishment, since the early years of Heraclius announced the empire's approaching dissolution.",
            "bn": "ভবিষ্যদ্বাণীটা যখন করা হয়, তখন তা কতটা অবিশ্বাস্য ছিল, মাআরিফুল কুরআন তা খুলে দেখায়। পারস্য রোমান সাম্রাজ্যকে এমনভাবে ভেঙে দিয়েছিল যে স্বাভাবিক কার্যকারণের হিসাবে কোনো পর্যবেক্ষকই উল্টো ফলের কথা ভাবতে পারত না। তাফসীরটি রোমের ইতিহাসবিদ এডওয়ার্ড গিবনের কথা উদ্ধৃত করে। গিবন লিখেছেন, ভবিষ্যদ্বাণীটি যখন দেওয়া হয়, তখন বাস্তবায়ন থেকে এর চেয়ে দূরের কোনো ভবিষ্যদ্বাণী হতে পারত না। কারণ হিরাক্লিয়াসের শাসনের প্রথম বছরগুলো সাম্রাজ্যের আসন্ন বিলুপ্তিরই ইঙ্গিত দিচ্ছিল।"
          },
          {
            "en": "That is precisely why the commentators treat the verse as a proof. Ma'arif notes that for a claimant to prophethood to stake his standing on so improbable an event, and be vindicated, is among the solid signs of his truthfulness. An-Nahhas adds a second reason the believers rejoiced: not only that a kindred people won, but that Allah's promise was kept to the year, and the fulfilment itself was the evidence that the one who spoke it spoke from God.",
            "bn": "ঠিক এ কারণেই তাফসীরকারেরা আয়াতটিকে প্রমাণ হিসেবে দেখেন। মাআরিফুল কুরআন বলে, নবুয়তের কোনো দাবিদার যদি এমন অসম্ভব ঘটনার ওপর নিজের মর্যাদা বাজি রাখেন, আর পরে তা সত্য প্রমাণিত হয়, তবে সেটা তাঁর সত্যবাদিতার মজবুত আলামতগুলোর একটি। নাহহাস মুমিনদের খুশির আরেকটি কারণ যোগ করেন। শুধু যে কাছের এক জাতি জিতল তা নয়, আল্লাহর ওয়াদা বছরের হিসাবেও ঠিক ঠিক পূরণ হলো। আর ওয়াদা পূরণ হওয়াটাই ছিল প্রমাণ যে যিনি কথাটা বলেছেন, তিনি আল্লাহর পক্ষ থেকেই বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Believers Rejoiced",
          "bn": "মুমিনরা কেন খুশি হলো"
        },
        "p": [
          {
            "en": "Al-Qurtubi gathers the reasons the Muslims were glad, and they are not all the same. The plainest is kinship of creed: the Romans were People of the Book and the Persians idolaters, so a Roman win was the nearer thing to the believers. Ibn 'Atiyya offers a shrewder reading, that people naturally prefer the smaller adversary to prevail, since the larger side, once it wins, is the more to be feared.",
            "bn": "মুসলিমরা কেন খুশি হয়েছিল, কুরতুবী তার কারণগুলো একত্র করেন, আর সেগুলো সব এক নয়। সবচেয়ে সরল কারণ বিশ্বাসের নৈকট্য: রোমানরা আহলে কিতাব আর পারসিকরা মূর্তিপূজারি, তাই রোমের জয়টাই মুমিনদের বেশি কাছের। ইবন আতিয়্যা দেন আরও সূক্ষ্ম এক ব্যাখ্যা, মানুষ স্বভাবতই চায় ছোট প্রতিপক্ষ জিতুক, কারণ বড় পক্ষ একবার জিতে গেলে তাকে ভয় পাওয়ার কারণ আরও বেশি।"
          },
          {
            "en": "But al-Qurtubi records that the victory, when it came, fell on the very day of a Muslim deliverance, some say Badr and others al-Hudaybiya, so the believers' joy was layered: at a kindred people's triumph, at their own, and at the plain keeping of Allah's word. The Muyassar adds a sober note, that the Romans were People of the Book even though they had altered it, so the preference was relative, never an endorsement of their creed.",
            "bn": "তবে কুরতুবী লেখেন, বিজয়টা এসেছিল ঠিক সেই দিনে, যেদিন মুসলিমরাও এক বিপদ থেকে মুক্তি পায়। কেউ বলেন সেটা বদরের দিন, কেউ বলেন হুদায়বিয়ার। তাই মুমিনদের খুশি ছিল কয়েক স্তরের: কাছের এক জাতির জয়ে, নিজেদের জয়ে, আর আল্লাহর কথা স্পষ্টভাবে সত্য হতে দেখে। মুয়াসসার একটি সংযত কথা যোগ করে: রোমানরা আহলে কিতাব ছিল ঠিকই, কিন্তু তারা কিতাবকে বিকৃত করেছিল। তাই এই পছন্দ ছিল তুলনামূলক, তাদের ধর্মের প্রতি কোনো সমর্থন নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What This Verse Does Not Endorse",
          "bn": "এ আয়াত যা সমর্থন করে না"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse reports a war between two seventh-century empires and foretells its turn; it licenses nothing against Persians, Iranians or any living people, and it is no verdict on them as a nation. The believers' preference for Rome was narrow and specific, a nearness in two beliefs, the Resurrection and revealed scripture, and even that, the Muyassar reminds us, sat beside the Qur'an's own charge that they had distorted the Book they carried.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি সপ্তম শতকের দুই সাম্রাজ্যের যুদ্ধের খবর দেয় আর তার মোড় ঘোরার কথা আগাম জানায়। পারসিক, ইরানি বা আজকের কোনো জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না, জাতি হিসেবে তাদের ওপর কোনো রায়ও দেয় না। রোমের প্রতি মুমিনদের পছন্দ ছিল সীমিত ও নির্দিষ্ট: দুটি বিশ্বাসে কাছাকাছি থাকা, পুনরুত্থানে আর আসমানি কিতাবে। মুয়াসসার মনে করিয়ে দেয়, সেটুকু নৈকট্যের পাশেও ছিল কুরআনের এই অভিযোগ যে তারা নিজেদের কাছে থাকা কিতাবকে বিকৃত করেছিল।"
          },
          {
            "en": "Nor does the passage make worldly victory itself a mark of who is right. The command, the verse's own frame insists, belongs to Allah before the defeat and after it; empires rise and fall by His leave, not by their merit. What the believers were given was not a banner to wave over an army but a word to trust, a dated promise, spoken when the evidence pointed the other way.",
            "bn": "আর এই অনুচ্ছেদ দুনিয়ার জয়কেও কে সঠিক তার চিহ্ন বানায় না। আয়াতের নিজের কাঠামো জোর দিয়ে বলে, হুকুম আল্লাহরই, পরাজয়ের আগেও আর পরেও। সাম্রাজ্যগুলো ওঠে আর পড়ে তাঁর অনুমতিতে, নিজেদের যোগ্যতায় নয়। মুমিনদের যা দেওয়া হলো তা কোনো বাহিনীর ওপর ওড়ানোর পতাকা নয়, বরং ভরসা করার মতো এক কথা, তারিখ-বাঁধা এক ওয়াদা, যা বলা হয়েছিল যখন সব প্রমাণ উল্টো দিকে ইশারা করছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Holding to a Promise",
          "bn": "ওয়াদা আঁকড়ে ধরা"
        },
        "p": [
          {
            "en": "For the reader the verse is a lesson in where certainty comes from. The believers in Makkah were handed news that the visible world flatly denied, and told to count on it. They did not pretend the defeat had not happened; they held, through years in which the bet looked lost, to a single line of revelation, and the seventh year proved them right, and many entered Islam at the sight of it.",
            "bn": "নিশ্চয়তা আসলে কোথা থেকে আসে, পাঠককে এ আয়াত সেটাই শেখায়। মক্কার মুমিনদের এমন এক খবর দেওয়া হলো, চোখের সামনের দুনিয়া যাকে সরাসরি মিথ্যা বলছিল, আর বলা হলো এর ওপর ভরসা রাখতে। তারা ভান করেনি যে পরাজয় ঘটেনি। কিন্তু যে বছরগুলোতে মনে হচ্ছিল বাজিতে হার নিশ্চিত, সেই বছরগুলো জুড়েও তারা ওহির একটিমাত্র বাক্য আঁকড়ে ছিল। সপ্তম বছর প্রমাণ করল তারাই ঠিক, আর তা দেখে বহু মানুষ ইসলাম গ্রহণ করল।"
          },
          {
            "en": "The question the verse leaves is simple and sharp. When the headlines run against everything you were promised, which do you weigh more, what today reports or what your Lord has said will be? The defeat was real; so was the word that outlasted it. To live by the second without denying the first is the faith this passage asks of its reader.",
            "bn": "আয়াতটা যে প্রশ্ন রেখে যায়, তা সহজ, কিন্তু ধারালো। আপনাকে যা ওয়াদা করা হয়েছে, চারপাশের খবর যখন তার একেবারে উল্টো কথা বলে, তখন কোনটাকে বেশি ভারী মনে করেন? আজকের খবরকে, নাকি আপনার রব যা হবে বলে জানিয়েছেন তাকে? পরাজয়টা সত্যিই ঘটেছিল। যে কথা সেই পরাজয়কে ছাপিয়ে টিকে রইল, সেটাও সত্য। প্রথমটাকে অস্বীকার না করে দ্বিতীয়টার ওপর ভর দিয়ে বাঁচা, এই অনুচ্ছেদ পাঠকের কাছে এই ঈমানটাই চায়।"
          }
        ]
      }
    ]
  },
  "30:5": {
    "sections": [
      {
        "h": {
          "en": "Rejoicing, and in What",
          "bn": "আনন্দ, কিন্তু কীসে"
        },
        "p": [
          {
            "en": "Verse 30:4 ends on a promise of feeling: wa-yawma'idhin yafrahu al-mu'minun, and on that day the believers will rejoice. Verse 30:5 opens by naming the object of that joy: bi-nasri Llah, in the help of Allah. The two belong to one sentence, and Ibn Kathir reads them as one when he explains the clause, joining the believers' rejoicing directly to Allah's help. So 30:5 begins with the cause of the gladness rather than with the gladness itself.",
            "bn": "৩০:৪ আয়াত শেষ হয় একটি অনুভূতির প্রতিশ্রুতিতে: ওয়া ইয়াওমাইযিন ইয়াফরাহুল মু'মিনূন, সেদিন মু'মিনরা আনন্দ করবে। ৩০:৫ আয়াত শুরুতেই জানিয়ে দেয় সে আনন্দ কীসে: বিনাসরিল্লাহ, আল্লাহর সাহায্যে। দুটি মিলে আসলে একটাই বাক্য। ইবন কাসীর ব্যাখ্যা করার সময় এদের একসঙ্গেই পড়েন, মু'মিনদের আনন্দের সঙ্গে সরাসরি জুড়ে দেন আল্লাহর সাহায্য। ফলে ৩০:৫ শুরু হয় আনন্দ দিয়ে নয়, আনন্দের কারণ দিয়ে।"
          },
          {
            "en": "The verse is eight words in Arabic, and it moves in three steps. First the help, bi-nasri Llah. Then the rule behind it, yansuru man yasha', He helps whom He wills, where the noun nasr returns at once as the verb yansuru, so the help just named becomes His continuing act. Then two names close the verse: al-'Aziz, the Mighty, and ar-Rahim, the Merciful. This verse is about the joy, and whose gift it is.",
            "bn": "আরবিতে আয়াতটি আটটি শব্দের, আর তা এগোয় তিনটি ধাপে। প্রথমে সাহায্য: বিনাসরিল্লাহ। তারপর তার পেছনের নিয়ম: ইয়ানসুরু মাঁই ইয়াশা, তিনি যাকে চান সাহায্য করেন। এখানে নাসর বিশেষ্যটি সঙ্গে সঙ্গে ফিরে আসে ইয়ানসুরু ক্রিয়া হয়ে, ফলে যে সাহায্যের নাম এইমাত্র নেওয়া হলো, তা হয়ে ওঠে তাঁর চলমান কাজ। শেষে দুটি নাম: আল-আযীয, মহাপরাক্রমশালী, আর আর-রাহীম, পরম দয়ালু। এ আয়াতের বিষয় আনন্দটা, আর সে আনন্দ কার দান।"
          }
        ]
      },
      {
        "h": {
          "en": "Help Given to Whom?",
          "bn": "সাহায্য পেল কারা?"
        },
        "p": [
          {
            "en": "The plainest reading makes the help Rome's. Ibn Kathir glosses bi-nasri Llah as help for the Romans, the people of Caesar, against the Persians, the people of Chosroes, whom he calls Magians. Al-Baghawi says the same in three words: Allah's help to Rome over Persia. The Muyassar spells it out: on the day the Romans prevail over the Persians, the believers rejoice at Allah's help to the Romans. At-Tabari fixes the joy to a day, the day Rome was given the turn over Persia.",
            "bn": "সবচেয়ে সরল পাঠে সাহায্যটা রোমানদের। ইবন কাসীর বিনাসরিল্লাহর ব্যাখ্যা দেন এভাবে: পারস্যের বিরুদ্ধে রোমানদের সাহায্য। রোমানরা কায়সারের লোক, আর পারসিকরা কিসরার লোক, যাদের তিনি বলেন মাজূস বা অগ্নিপূজক। বাগাভী একই কথা বলেন তিনটি শব্দে: পারস্যের উপর রোমের প্রতি আল্লাহর সাহায্য। মুয়াসসার খুলে বলে, যেদিন রোমানরা পারসিকদের উপর জয়ী হবে, সেদিন মু'মিনরা রোমানদের প্রতি আল্লাহর সাহায্যে আনন্দ করবে। তাবারী আনন্দটাকে বেঁধে দেন একটা দিনের সঙ্গে: যেদিন পারস্যের উপর রোমের পালা এল।"
          },
          {
            "en": "Ma'arif al-Qur'an accepts that the wording points this way, and adds a note on why it is not strange. The Romans too were disbelievers, it says, but compared with others their unbelief was light, so Allah's helping them was nothing far-fetched, least of all when it was a cause of happiness for the Muslims. Then it opens a second possibility: that Allah's help here means His help to the Muslims themselves. It offers two grounds.",
            "bn": "মাআরিফুল কুরআন মেনে নেয় যে শব্দের ইঙ্গিত এদিকেই, আর সঙ্গে বলে দেয় কেন এটা অদ্ভুত কিছু নয়। রোমানরাও কাফির ছিল, তবে অন্যদের তুলনায় তাদের কুফর ছিল হালকা। তাই আল্লাহ তাদের সাহায্য করবেন, এতে আশ্চর্যের কিছু নেই, বিশেষ করে যখন তা মুসলমানদের খুশির কারণ। এরপর মাআরিফ আরেকটি সম্ভাবনার কথা তোলে। এখানে আল্লাহর সাহায্য মানে হয়তো খোদ মুসলমানদের প্রতি তাঁর সাহায্য। এ পাঠের পক্ষে সে দুটি কারণ দেখায়।"
          },
          {
            "en": "The first ground is that the Muslims had presented the promised Roman victory as a sign of the Qur'an's truth and of Islam, so when it came, the victory was in fact theirs. Second, there were two great powers of unbelief at that time, Persia and Rome, and by setting them to fight each other Allah weakened both, which later helped the Muslims overcome them. Ma'arif lays these out as possibilities, and does not close the question between them.",
            "bn": "প্রথম কারণ: প্রতিশ্রুত রোমান বিজয়কে মুসলমানরা কুরআন ও ইসলামের সত্যতার নিদর্শন হিসেবে তুলে ধরেছিল। তাই বিজয় যখন এল, আসলে তা ছিল তাদেরই বিজয়। দ্বিতীয় কারণ: সে সময় কুফরের দুটি বড় শক্তি ছিল, পারস্য আর রোম। তাদের পরস্পরের সঙ্গে লড়িয়ে আল্লাহ দুজনকেই দুর্বল করে দেন, আর পরে সেটাই মুসলমানদের তাদের উপর জয়ী হতে সাহায্য করে। মাআরিফ এগুলোকে সম্ভাবনা হিসেবে রাখে, কোনোটির পক্ষে রায় দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Lighter of Two Evils",
          "bn": "দুই মন্দের হালকাটি"
        },
        "p": [
          {
            "en": "Why should believers be glad when one unbelieving empire beats another? As-Sa'di faces the question directly. They rejoice at the Romans' victory over the Persians, he writes, even though all of them were disbelievers, because some evil is lighter than other evil; and on that day the idolaters of Makkah grieve. The joy does not bless the winner's creed. It notices that one outcome stands nearer to the truth than the other.",
            "bn": "এক কাফির সাম্রাজ্য আরেকটিকে হারালে মু'মিনরা খুশি হবে কেন? সা'দী প্রশ্নটার মুখোমুখি হন সরাসরি। তিনি লেখেন, পারসিকদের উপর রোমানদের বিজয়ে তারা আনন্দ করে, যদিও উভয় পক্ষই কাফির ছিল। কারণ, কিছু মন্দ অন্য মন্দের চেয়ে হালকা। আর সেদিন মক্কার মুশরিকরা দুঃখ পায়। বিজয়ীর আকীদাকে এ আনন্দ বৈধতা দেয় না। শুধু খেয়াল করে, একটা পরিণতি অন্যটার চেয়ে সত্যের বেশি কাছে।"
          },
          {
            "en": "Ibn Kathir names the nearness: the Romans are People of the Book in the main, and so closer to the believers than the Magians. He cites 5:82 and 5:83: the nearest in affection to the believers are those who say, we are Christians, because among them are priests and monks who are not arrogant, whose eyes overflow at what was sent down to the Messenger. The Muyassar adds the limit: People of the Book, though they had altered it.",
            "bn": "নৈকট্যটা কোথায়, ইবন কাসীর তা বলে দেন: রোমানরা মোটের উপর আহলে কিতাব, তাই মাজূসদের চেয়ে মু'মিনদের বেশি কাছের। তিনি উদ্ধৃত করেন ৫:৮২ ও ৫:৮৩ আয়াত: মু'মিনদের প্রতি ভালোবাসায় সবচেয়ে কাছের তারা, যারা বলে আমরা নাসারা। কারণ তাদের মধ্যে আছে আলেম ও সংসারত্যাগী, যারা অহংকার করে না, আর রসূলের উপর যা নাযিল হয়েছে তা শুনে যাদের চোখ অশ্রুতে উপচে পড়ে। মুয়াসসার সীমাটা টেনে দেয়: তারা আহলে কিতাব ঠিকই, যদিও কিতাবটা তারা বিকৃত করেছিল।"
          },
          {
            "en": "At-Tirmidhi records a narration from Niyar ibn Mukram al-Aslami that ties this preference to the verse by name. On the day the verses came down Persia had the upper hand, and the Muslims wanted Rome to win because they and the Romans were both people of a Book; about that, the narration says, Allah revealed 30:4 and 30:5. The Quraysh wanted Persia, since neither had a Book or belief in the Resurrection. At-Tirmidhi grades it sahih hasan gharib. Its second half, Abu Bakr's wager, belongs with 30:3.",
            "bn": "তিরমিযী নিয়ার ইবন মুকরাম আসলামী থেকে একটি বর্ণনা এনেছেন, যা এ পছন্দকে নাম ধরে আয়াতের সঙ্গে যুক্ত করে। যেদিন আয়াতগুলো নাযিল হয়, সেদিন পারস্যের হাত ছিল উপরে। মুসলমানরা চাইছিল রোম জিতুক, কারণ তারা আর রোমানরা দুই দলই কিতাবধারী। বর্ণনাটি বলে, এ নিয়েই আল্লাহ নাযিল করেন ৩০:৪ ও ৩০:৫ আয়াত। কুরাইশ চাইছিল পারস্য জিতুক, কারণ দুই দলের কারও কিতাব ছিল না, পুনরুত্থানে বিশ্বাসও ছিল না। তিরমিযী একে সহীহ হাসান গরীব বলেছেন। বর্ণনার দ্বিতীয় অংশ, আবু বকর (রাঃ)-এর বাজি, ৩০:৩ আয়াতের আলোচনায় এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Badr or al-Hudaybiyya?",
          "bn": "বদর, নাকি হুদায়বিয়া?"
        },
        "p": [
          {
            "en": "On which day did the believers rejoice? Ibn Kathir sets out a real disagreement and names both sides. A large group of scholars, among them Ibn 'Abbas, ath-Thawri and as-Suddi, held that the Romans' victory over Persia fell on the day of the Battle of Badr. Others said it came in the year of al-Hudaybiyya, and Ibn Kathir names 'Ikrima, az-Zuhri and Qatada among them.",
            "bn": "মু'মিনরা আনন্দ করেছিল কোন দিন? ইবন কাসীর এখানে একটি সত্যিকারের মতভেদ তুলে ধরেন, আর দুই পক্ষেরই নাম বলেন। আলেমদের এক বড় দল, যাঁদের মধ্যে আছেন ইবন আব্বাস (রাঃ), সাওরী ও সুদ্দী, মনে করতেন পারস্যের উপর রোমের বিজয় ঘটেছিল বদর যুদ্ধের দিন। অন্যরা বলেছেন, তা ঘটেছিল হুদায়বিয়ার বছরে। এ দলে ইবন কাসীর নাম নেন ইকরিমা, যুহরী ও কাতাদার।"
          },
          {
            "en": "Some who held the second view, Ibn Kathir reports, argued from Caesar's vow. He had vowed that if Allah gave him victory over Chosroes he would walk from Hims to Iliya, which is Bayt al-Maqdis, in thanks, and he did. While he was there the Prophet's ﷺ letter reached him, carried by Dihya ibn Khalifa. Questioning Abu Sufyan, he heard of a truce then in force, which Ibn Kathir identifies as the truce of al-Hudaybiyya. Since Caesar kept his vow only after it, they concluded the victory came that year.",
            "bn": "দ্বিতীয় মতের কেউ কেউ, ইবন কাসীর জানান, যুক্তি দিয়েছেন কায়সারের মানত থেকে। তিনি মানত করেছিলেন, আল্লাহ যদি তাঁকে কিসরার উপর বিজয় দেন, তবে শুকরিয়া হিসেবে তিনি হিমস থেকে ঈলিয়া, অর্থাৎ বায়তুল মাকদিস পর্যন্ত হেঁটে যাবেন। তিনি তা করেছিলেন। সেখানে থাকতেই নবী ﷺ-এর চিঠি তাঁর হাতে পৌঁছায়, যা নিয়ে গিয়েছিলেন দিহইয়া ইবন খলীফা (রাঃ)। আবু সুফিয়ানকে প্রশ্ন করে তিনি জানতে পারেন, তখন একটি সন্ধি চলছে। ইবন কাসীর বলেন, সেটি হুদায়বিয়ার সন্ধি। কায়সার মানত পূরণ করেছিলেন এর পরে, তাই তাঁদের সিদ্ধান্ত, বিজয় এসেছিল সে বছরই।"
          },
          {
            "en": "Ibn Kathir then gives those of the first view their answer. Caesar's lands had been ruined and left in disarray, so he could not keep his vow until he had repaired what needed repair and seen to his realm; he kept it four years after his victory. Ibn Kathir then declines to make much of the dispute: the matter here, he says, is easy and near. What he does not treat as doubtful is the joy itself, and the reason for it, which both sides share.",
            "bn": "এরপর ইবন কাসীর প্রথম মতের পক্ষে জবাবটাও দেন। কায়সারের দেশ তখন বিধ্বস্ত, এলোমেলো। যা মেরামত দরকার তা মেরামত না করে, নিজের রাজ্যের খোঁজখবর না নিয়ে মানত পূরণ করা তাঁর পক্ষে সম্ভব ছিল না। বিজয়ের ৪ বছর পরে তিনি তা পূরণ করেন। দুই পক্ষের কথা সাজিয়ে দিয়ে ইবন কাসীর মতভেদটাকে বড় করে দেখেন না। তিনি বলেন, এ বিষয়টি সহজ ও কাছাকাছি। যেটা নিয়ে তাঁর কোনো সংশয় নেই, তা হলো আনন্দটা নিজে, আর তার কারণ। দুই পক্ষই এতে একমত।"
          }
        ]
      },
      {
        "h": {
          "en": "The Report From Abu Sa'id",
          "bn": "আবু সাঈদ (রাঃ)-এর বর্ণনা"
        },
        "p": [
          {
            "en": "The Badr view has a narration behind it. At-Tirmidhi records it from 'Atiyya, from Abu Sa'id: \"On the Day of Badr, the Romans had a victory over the Persians. So the believers were pleased with that, then the following was revealed: 'Alif Lam Mim. The Romans have been defeated, up to His saying: the believers will rejoice, with the help of Allah.' He said: So the believers were happy with the victory of the Romans over the Persians.\" At-Tirmidhi grades it hasan gharib from this route.",
            "bn": "বদরের মতের পেছনে একটি বর্ণনা আছে। তিরমিযী তা এনেছেন আতিয়্যা থেকে, আবু সাঈদ (রাঃ) থেকে: \"বদরের দিন রোমানরা পারসিকদের উপর জয়ী হলো। তাতে মু'মিনরা খুশি হলো। তখন নাযিল হলো: আলিফ লাম মীম, রোমানরা পরাজিত হয়েছে, এখান থেকে তাঁর এ বাণী পর্যন্ত: মু'মিনরা আনন্দ করবে আল্লাহর সাহায্যে। তিনি বললেন: পারসিকদের উপর রোমানদের বিজয়ে মু'মিনরা আনন্দিত হলো।\" তিরমিযী বলেছেন, এই সূত্রে হাদীসটি হাসান গরীব।"
          },
          {
            "en": "Two notes travel with this report. At-Tirmidhi remarks that his teacher Nasr ibn 'Ali read the opening as ghalabat al-Rum, the Romans have conquered, and at-Tabari files the same report from Abu Sa'id under those who read it that way, for whom the verses came down as news of a Roman win already won. At-Tabari also carries a wording of Abu Sa'id that gives the reason: the victory pleased the believers because the Romans were People of the Book.",
            "bn": "এ বর্ণনার সঙ্গে দুটি টীকা জড়িয়ে আছে। তিরমিযী জানান, তাঁর শায়খ নাসর ইবন আলী শুরুর অংশটি পড়েছিলেন গালাবাতির রূম, অর্থাৎ রোমানরা জয়ী হয়েছে। তাবারীও আবু সাঈদ (রাঃ)-এর এ বর্ণনাকে রেখেছেন সেই পাঠের অনুসারীদের অধীনে। তাঁদের মতে আয়াতগুলো নাযিল হয়েছিল রোমের ইতিমধ্যে পাওয়া জয়ের খবর হিসেবে। তাবারী আবু সাঈদ (রাঃ)-এর আরেকটি ভাষ্যও এনেছেন, যাতে কারণটাও আছে: রোমানরা আহলে কিতাব ছিল বলেই বিজয়টা মু'মিনদের ভালো লেগেছিল।"
          },
          {
            "en": "A second Badr witness sits inside the wager narration. At-Tirmidhi records from Sa'id ibn Jubayr, from Ibn 'Abbas, the term Abu Bakr (RA) set and the Prophet's ﷺ question about it, ending with the recitation up to He helps whom He wills. At its close Sufyan says: I heard that they prevailed over them on the Day of Badr. At-Tirmidhi grades it hasan sahih gharib. That last line is Sufyan's report of what he heard.",
            "bn": "বাজির বর্ণনার ভেতরেও বদরের পক্ষে আরেকটি সাক্ষ্য আছে। তিরমিযী সাঈদ ইবন জুবাইর থেকে, ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেছেন আবু বকর (রাঃ)-এর বেঁধে দেওয়া মেয়াদের কথা, আর সে বিষয়ে নবী ﷺ-এর প্রশ্নের কথা। বর্ণনা শেষ হয় 'তিনি যাকে চান সাহায্য করেন' পর্যন্ত তিলাওয়াত দিয়ে। একেবারে শেষে সুফিয়ান বলেন: আমি শুনেছি, বদরের দিন তারা ওদের উপর জয়ী হয়েছিল। তিরমিযী একে হাসান সহীহ গরীব বলেছেন। শেষ বাক্যটি সুফিয়ানের শোনা কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Gladness Upon Gladness",
          "bn": "খুশির উপর খুশি"
        },
        "p": [
          {
            "en": "If the day was Badr, the joy was doubled. Al-Baghawi relays from as-Suddi that the Prophet ﷺ and the believers rejoiced at their own victory over the idolaters on the Day of Badr, and at the victory of the People of the Book over the people of shirk. On this account the gladness had two sources at once, one far away on the frontier of empires and one close at hand, in their own victory over the idolaters who had opposed them.",
            "bn": "দিনটা যদি বদর হয়, তবে আনন্দ ছিল দ্বিগুণ। বাগাভী সুদ্দী থেকে বর্ণনা করেন, বদরের দিন নবী ﷺ ও মু'মিনরা আনন্দ করেছিলেন দুই কারণে। মুশরিকদের উপর নিজেদের বিজয়ে, আর শিরকের অনুসারীদের উপর আহলে কিতাবের বিজয়ে। এ বর্ণনায় খুশির উৎস ছিল একসঙ্গে দুটি। একটি অনেক দূরে, দুই সাম্রাজ্যের সীমান্তে। অন্যটি একেবারে হাতের কাছে, তাদের বিরোধিতাকারী মুশরিকদের উপর নিজেদের বিজয়ে।"
          },
          {
            "en": "Ma'arif al-Qur'an carries a note by Muhammad Taqi Usmani giving another explanation, which he traces to Ibn 'Abbas and others. The news of the Romans' victory reached the Muslims on the very day they defeated the idolaters of Makkah at Badr, so it added to a delight they already had. On this reading, the believers' rejoicing in Allah's help refers to their own victory at Badr, and the good news of the passage is twofold: one part concerns the Romans, the other the Muslims themselves.",
            "bn": "মাআরিফুল কুরআনে মুহাম্মাদ তাকী উসমানীর একটি টীকায় আরেকটি ব্যাখ্যা আছে। তিনি তা ইবন আব্বাস (রাঃ) ও অন্যদের দিকে সম্পৃক্ত করেন। যেদিন মুসলমানরা বদরে মক্কার মুশরিকদের হারায়, ঠিক সেদিনই রোমানদের বিজয়ের খবর তাদের কাছে পৌঁছায়। ফলে আগে থেকে থাকা খুশির সঙ্গে আরেকটা খুশি যোগ হয়। এ ব্যাখ্যায় আল্লাহর সাহায্যে মু'মিনদের আনন্দ বলতে বোঝায় বদরে তাদের নিজেদের বিজয়। আর এ আয়াতগুলোর সুসংবাদ দুই ভাগে: একটি রোমানদের নিয়ে, অন্যটি খোদ মুসলমানদের নিয়ে।"
          },
          {
            "en": "Ibn Kathir closes with a report through Ibn Abi Hatim from al-'Ala' ibn az-Zubayr al-Kilabi, from his father: I saw Persia overcome Rome, then I saw Rome overcome Persia, then I saw the Muslims overcome Persia and Rome, all within fifteen years. Ibn Kathir gives it no grading, and it is one man's memory, not a saying of the Prophet ﷺ. The verse names only the first two turns. The third is history seen afterwards.",
            "bn": "ইবন কাসীর শেষ করেন ইবন আবী হাতিমের সূত্রে আলা ইবনুয যুবাইর কিলাবী থেকে, তাঁর পিতার একটি বর্ণনা দিয়ে: আমি দেখেছি পারস্য রোমকে হারাল, তারপর দেখেছি রোম পারস্যকে হারাল, তারপর দেখেছি মুসলমানরা পারস্য ও রোম দুটোকেই হারাল, সব মিলিয়ে পনেরো বছরের মধ্যে। ইবন কাসীর এর কোনো মান উল্লেখ করেননি। এটি একজন মানুষের স্মৃতি, নবী ﷺ-এর বাণী নয়। আয়াত শুধু প্রথম দুটি পালাবদলের কথা বলে। তৃতীয়টি পরে দেখা ইতিহাস।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Every Victory Is Help",
          "bn": "সব জয় সাহায্য নয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi reads yansuru man yasha' narrowly: He helps whom He wills, meaning from among His allies, because His help is specific to the victory of His allies over His enemies. As for the victory of His enemies over His allies, he says, that is not His help; it is a trial, ibtila', though it may be called zafar, gaining the upper hand. Not every victory the world records is, in al-Qurtubi's terms, the help of Allah.",
            "bn": "কুরতুবী ইয়ানসুরু মাঁই ইয়াশা কথাটিকে পড়েন সংকীর্ণ অর্থে: তিনি যাকে চান সাহায্য করেন, অর্থাৎ তাঁর বন্ধুদের মধ্য থেকে। কারণ তাঁর সাহায্য নির্দিষ্ট শুধু শত্রুদের উপর তাঁর বন্ধুদের বিজয়ের জন্য। আর তাঁর বন্ধুদের উপর তাঁর শত্রুদের বিজয়, কুরতুবী বলেন, সেটা তাঁর সাহায্য নয়, সেটা পরীক্ষা, ইবতিলা। যদিও তাকে যাফর, অর্থাৎ উপরে ওঠা বলা যেতে পারে। কুরতুবীর ভাষায়, দুনিয়া যত বিজয় লিখে রাখে, তার সবই আল্লাহর সাহায্য নয়।"
          },
          {
            "en": "This needs saying plainly. The verse speaks of the Romans and the Persians of the Prophet's ﷺ own time and their war. It does not identify them with any present-day state or people, and nothing in it should be carried over to them. It describes what the text describes, a war long over and the believers' gladness at its turn, and it licenses nothing against any living person or community. Nor does it make an army's success the proof of its cause: the help is Allah's, given as He wills.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বলছে নবী ﷺ-এর নিজের যুগের রোমান ও পারসিকদের কথা, আর তাদের যুদ্ধের কথা। বর্তমান কালের কোনো রাষ্ট্র বা জাতির সঙ্গে আয়াত তাদের এক করে না, আর আয়াতের কোনো কথা তাদের উপর চাপানোও ঠিক নয়। পাঠ যা বর্ণনা করে, আয়াত শুধু তা-ই বর্ণনা করে: বহু আগে শেষ হয়ে যাওয়া এক যুদ্ধ, আর তার পালাবদলে মু'মিনদের খুশি। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। কোনো বাহিনীর সাফল্যকেও এ আয়াত তার পক্ষের সত্যতার প্রমাণ বানায় না। সাহায্য আল্লাহর, তিনি যেমন চান তেমন দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Might That Cannot Be Stopped",
          "bn": "যে পরাক্রম কেউ ঠেকাতে পারে না"
        },
        "p": [
          {
            "en": "The verse closes on wa-huwa al-'Aziz ar-Rahim, and He is the Mighty, the Merciful. The commentators gloss al-'Aziz each in his own way. Ibn Kathir: mighty in His triumph and His vengeance on His enemies. Al-Qurtubi: mighty in His retribution. Al-Baghawi: al-ghalib, He who prevails. The Muyassar: He who is never overcome. As-Sa'di goes widest: the might by which He subdued all creatures, giving kingship to whom He wills and taking it from whom He wills, honouring and abasing whom He wills, in words that echo 3:26.",
            "bn": "আয়াত শেষ হয় ওয়া হুওয়াল আযীযুর রাহীম দিয়ে: তিনি মহাপরাক্রমশালী, পরম দয়ালু। আল-আযীযের ব্যাখ্যা প্রত্যেক মুফাসসির দেন নিজের মতো করে। ইবন কাসীর: নিজের বিজয়ে আর শত্রুদের থেকে প্রতিশোধ নেওয়ায় তিনি পরাক্রমশালী। কুরতুবী: শাস্তি দানে পরাক্রমশালী। বাগাভী: আল-গালিব, যিনি সবার উপর জয়ী। মুয়াসসার: যাঁকে কখনো পরাজিত করা যায় না। সা'দী সবচেয়ে প্রশস্ত অর্থ নেন: সেই ইজ্জত, যা দিয়ে তিনি সমস্ত সৃষ্টিকে বশ করেছেন। যাকে চান রাজত্ব দেন, যার থেকে চান কেড়ে নেন, যাকে চান সম্মান দেন, যাকে চান অপমানিত করেন। তাঁর এ শব্দগুলোতে ৩:২৬ আয়াতের প্রতিধ্বনি শোনা যায়।"
          },
          {
            "en": "Ar-Rahim is glossed with the same care about its object. Ibn Kathir and al-Baghawi: merciful to His believing servants. Al-Qurtubi: merciful to the people of His obedience. The Muyassar: merciful to whom He wills of His creation. As-Sa'di again goes further: merciful to His believing servants in that He arranged for them causes that bring them happiness and help, of a kind that never enters anyone's reckoning. Might turned the fortunes of an empire; mercy let a pressed community in Makkah be glad at it.",
            "bn": "আর-রাহীমের ব্যাখ্যাতেও তাঁরা একই যত্নে দেখান, দয়াটা কার প্রতি। ইবন কাসীর ও বাগাভী: তাঁর মু'মিন বান্দাদের প্রতি দয়ালু। কুরতুবী: তাঁর আনুগত্যকারীদের প্রতি দয়ালু। মুয়াসসার: নিজের সৃষ্টির মধ্যে যাকে চান তার প্রতি দয়ালু। সা'দী এখানেও আরেকটু এগিয়ে যান। মু'মিন বান্দাদের প্রতি তিনি দয়ালু, কারণ তাদের জন্য তিনি এমন সব উপায় সাজিয়ে দেন, যা তাদের সুখী করে, তাদের সাহায্য করে, আর যা কারও হিসাবের মধ্যেই আসে না। পরাক্রম এক সাম্রাজ্যের ভাগ্য উল্টে দিল। দয়া মক্কার চাপে থাকা এক ছোট দলকে সে খবরে খুশি হওয়ার সুযোগ দিল।"
          },
          {
            "en": "The next verse seals the passage, and here it is context only: wa'da Llah, it is the promise of Allah; Allah does not fail His promise, but most people do not know. For the reader the verse marks where joy should land. Good news has a visible cause, an army, a doctor, a friend. The verse does not deny the cause; it names the help behind it, and asks the believer to rejoice there, and to trust the choosing of the Mighty and the Merciful.",
            "bn": "পরের আয়াত এ অংশে সিলমোহর দেয়, তবে এখানে তা শুধু প্রসঙ্গ হিসেবে: ওয়া'দাল্লাহ, এটা আল্লাহর ওয়াদা। আল্লাহ তাঁর ওয়াদা ভঙ্গ করেন না, কিন্তু অধিকাংশ মানুষ জানে না। পাঠকের জন্য আয়াতটি দেখিয়ে দেয়, আনন্দ কোথায় গিয়ে থামা উচিত। প্রতিটি সুখবরের একটা চোখে দেখা উপলক্ষ থাকে: কোনো বাহিনী, কোনো চিকিৎসক, কোনো বন্ধু। আয়াত উপলক্ষকে অস্বীকার করে না। তার পেছনের সাহায্যের নাম বলে দেয়। মু'মিনকে বলে, আনন্দটা সেখানেই রাখুন, আর ভরসা রাখুন সেই মহাপরাক্রমশালী, পরম দয়ালুর বেছে নেওয়ার উপর।"
          }
        ]
      }
    ]
  },
  "30:7": {
    "sections": [
      {
        "h": {
          "en": "How Far Their Knowledge Goes",
          "bn": "জানার দৌড় কতটুকু"
        },
        "p": [
          {
            "en": "The verse before this one ends on a negative: most of the people la ya'lamun, do not know (30:6). This verse opens with the same verb and no negative: ya'lamun, they know. The two do not cancel each other. Al-Qurtubi reads the second as a measurement: here Allah made plain the extent of what they do know. As-Sa'di supplies what is missing from it. They do not know the inner side of things, nor where things end; what they know is an outward part of this life.",
            "bn": "আগের আয়াত শেষ হয়েছে না-বাচক কথায়: অধিকাংশ মানুষ লা ইয়া'লামূন, জানে না (৩০:৬)। এ আয়াত শুরু হয় সেই একই ক্রিয়া দিয়ে, তবে 'না' ছাড়া: ইয়া'লামূন, তারা জানে। দুই কথায় কোনো বিরোধ নেই। কুরতুবীর ব্যাখ্যায়, তারা কতটুকু জানে, আল্লাহ এখানে সেই মাপটাই স্পষ্ট করে দিয়েছেন। সেই মাপের বাইরে কী রয়ে গেল, তা বলেন সা'দী: জিনিসের ভেতরের দিক আর তার শেষ পরিণতি তারা জানে না। তাদের জানা এ জীবনের বাইরের একটা অংশ মাত্র।"
          },
          {
            "en": "Ten Arabic words carry two statements. Ya'lamuna zahiran mina l-hayati d-dunya: they know something outward of the life of this world. Wa-hum 'ani l-akhirati hum ghafilun: and of the Hereafter they are heedless. In the second half the pronoun hum, they, is said twice; none of the commentaries read here remarks on it, so it is only pointed out. The promise about Rome, and the joy it brought, are told in the reflections on 30:3 and 30:5. This verse turns from the promise to the kind of knowing that could not take it in.",
            "bn": "আরবি দশটি শব্দে দুটি কথা। ইয়া'লামূনা যাহিরাম মিনাল হায়াতিদ দুনইয়া: তারা দুনিয়ার জীবনের বাইরের কিছুটা জানে। ওয়া হুম আনিল আখিরাতি হুম গাফিলূন: আর আখিরাতের ব্যাপারে তারা গাফেল। দ্বিতীয় কথাটায় 'হুম', অর্থাৎ তারা, এসেছে দুবার। এখানে যেসব তাফসীর পড়া হয়েছে, তার কোনোটি এ নিয়ে মন্তব্য করেনি, তাই শুধু খেয়াল করিয়ে দেওয়া হলো। রোম নিয়ে প্রতিশ্রুতি আর তার আনন্দের কথা আছে ৩০:৩ ও ৩০:৫ আয়াতের আলোচনায়। এ আয়াত প্রতিশ্রুতি থেকে চোখ ফেরায় সেই জানার দিকে, যে জানা প্রতিশ্রুতিটাকে জায়গা দিতে পারেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Sowing, Selling and Building",
          "bn": "চাষ, ব্যবসা আর ঘর তোলা"
        },
        "p": [
          {
            "en": "What is it that they know? Most of the early answers at-Tabari collects point to everyday work. Ibn 'Abbas (RA), through 'Ikrima, says: their livelihoods, when to reap and when to plant. Al-Hasan says they know when their sowing is due and when their harvest. 'Ikrima and Ibrahim say: their livelihoods and what serves them well. Qatada speaks of this world's trades, its dealings and the pursuit of it, and Abu al-'Aliya of managing it to earn a living.",
            "bn": "তারা তাহলে কী জানে? তাবারী শুরুর যুগের যেসব মত জড়ো করেছেন, তার বেশির ভাগই রোজকার কাজের কথা বলে। ইকরিমার সূত্রে ইবন আব্বাস (রাঃ) বলেন: তাদের রুজি-রোজগার, কখন ফসল কাটতে হয় আর কখন চারা লাগাতে হয়। হাসান বলেন, কখন বোনার সময় আর কখন কাটার সময়, তা তারা জানে। ইকরিমা ও ইব্রাহীমের কথা: তাদের জীবিকা আর যাতে তাদের ভালো হয়। কাতাদা বলেন দুনিয়ার পেশা, লেনদেন আর তার পেছনে ছোটার কথা। আবুল আলিয়া বলেন রুজির জন্য দুনিয়াকে সামলানোর কথা।"
          },
          {
            "en": "Others picture particular hands at work. In several reports 'Ikrima names the saddlers, and in one of them the leather stitchers beside them. Al-Baghawi lists how they earn and trade, when they plant, sow and reap, and how they build and live. Al-Qurtubi quotes ad-Dahhak, who looks at larger works: building the world's palaces, cutting its rivers, planting its trees. Al-Qurtubi's verdict on the difference is short: the meaning is one. From the saddler's bench to the palace, each answer names competence in this life.",
            "bn": "কেউ কেউ একেবারে নির্দিষ্ট পেশার ছবি আঁকেন। কয়েকটি বর্ণনায় ইকরিমা নাম নেন ঘোড়ার জিন তৈরির কারিগরদের, একটিতে তাদের পাশে চামড়া সেলাইয়ের কারিগরদেরও। বাগাভীর তালিকায় আছে: কীভাবে আয় ও ব্যবসা করতে হয়, কখন চারা লাগাতে, বীজ বুনতে ও ফসল কাটতে হয়, কীভাবে ঘর তুলতে ও জীবন চালাতে হয়। কুরতুবী দাহহাকের কথা আনেন, যাঁর চোখ আরও বড় কাজের দিকে: দুনিয়ার প্রাসাদ গড়া, নদী-নালা কাটা, গাছ লাগানো। এ পার্থক্য নিয়ে কুরতুবীর রায় ছোট: অর্থ একই। ঘোড়ার জিনের কারিগর থেকে প্রাসাদের নির্মাতা, প্রতিটি মতই এ জীবনের দক্ষতার কথা বলছে।"
          },
          {
            "en": "Al-Qurtubi adds a royal example from al-Mubarrad: Kisra shared out his days by the weather, windy days for sleep, cloudy days for hunting, rainy days for drink and amusement, sunny days for business. Ibn Khalawayh remarked how well they knew the running of their worldly life, and added the words of this verse. Nobody in these lists is accused of knowing wrongly. The seed does go in at the right time, and the building does stand. The question the verse raises is what such knowing leaves out.",
            "bn": "কুরতুবী মুবাররাদের সূত্রে এক রাজার উদাহরণও আনেন: কিসরা দিন ভাগ করেছিলেন আবহাওয়া দেখে, বাতাসের দিন ঘুমের, মেঘলা দিন শিকারের, বৃষ্টির দিন পান আর আমোদের, রোদের দিন কাজকর্মের। ইবন খালাওয়াইহ বলেন, নিজেদের দুনিয়া চালানোর বিদ্যা তারা কত ভালোই না জানত, আর সঙ্গে জুড়ে দেন এ আয়াতের কথা। এসব তালিকার কাউকেই ভুল জানার দোষ দেওয়া হয়নি। বীজ ঠিক সময়েই মাটিতে পড়ে, দালানও ঠিকই দাঁড়িয়ে থাকে। আয়াতের প্রশ্ন অন্য জায়গায়: এই জানা থেকে কী বাদ পড়ে গেল?"
          }
        ]
      },
      {
        "h": {
          "en": "Two Answers Further Off",
          "bn": "আরও দুটি ভিন্ন মত"
        },
        "p": [
          {
            "en": "At-Tabari then records a different answer, under 'others said', from Sa'id, whom al-Qurtubi names in full as Sa'id ibn Jubayr. The devils steal a hearing and throw what they caught to their allies among people, who load lies upon it; the part that comes true is the part that was overheard. Al-Qurtubi shortens it: what the devils pass to them of this world's affairs when they eavesdrop at the lowest heaven. On this answer their knowledge of the world is partly borrowed, and from a bad source. The stealing itself is told at 72:9 and 26:222.",
            "bn": "এরপর তাবারী 'অন্যরা বলেছেন' বলে আরেকটি মত আনেন সাঈদের কাছ থেকে, কুরতুবী যাঁর পুরো নাম বলেন সাঈদ ইবন জুবাইর। শয়তানেরা আড়ি পেতে শোনে, তারপর যা ধরতে পারে তা ছুড়ে দেয় মানুষের মধ্যে তাদের বন্ধুদের কাছে। তারা এর উপর মিথ্যার বোঝা চাপায়। যেটুকু সত্যি হয়, সেটুকু ওই আড়ি পেতে শোনা অংশ। কুরতুবী কথাটা সংক্ষেপ করেন: দুনিয়ার আকাশে আড়ি পেতে শয়তানেরা দুনিয়ার যেসব খবর তাদের কাছে পৌঁছে দেয়। এ মতে দুনিয়া নিয়ে তাদের জানার একটা অংশ ধার করা, আর ধারটা মন্দ জায়গা থেকে। আড়ি পাতার কথা আছে ৭২:৯ ও ২৬:২২২ আয়াতের আলোচনায়।"
          },
          {
            "en": "Al-Qurtubi has one more, introduced with 'it is said' and given no name: the outward and the inward, as Allah says in another place, am bi-zahirin mina l-qawl, or in an outward show of words (13:33). He does not explain the comparison further, so it is left as he leaves it. Then he gives his own view: the saying of Ibn 'Abbas (RA) is the closest to 'the outward of the life of this world'. For al-Qurtubi, then, the plain reading stands first: they know how to make a living.",
            "bn": "কুরতুবী আরও একটি মত আনেন, 'বলা হয়' কথাটা দিয়ে, কারও নাম না নিয়ে: বাইরের দিক আর ভেতরের দিক। যেমন আল্লাহ আরেক জায়গায় বলেছেন, আম বিযাহিরিম মিনাল কাওল, নাকি কেবল কথার বাইরের খোলস (১৩:৩৩)। তুলনাটা তিনি আর খুলে বলেন না, তাই এখানেও সেভাবেই রাখা হলো। তারপর নিজের মত দেন: 'দুনিয়ার জীবনের বাইরের দিক' কথাটার সবচেয়ে কাছাকাছি ইবন আব্বাস (রাঃ)-এর ব্যাখ্যা। অর্থাৎ কুরতুবীর কাছে সোজা অর্থটাই আগে: তারা রুজি-রোজগার করতে জানে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Part, Even of This World",
          "bn": "পুরোটা নয়, একটা দিক"
        },
        "p": [
          {
            "en": "One small feature of the Arabic matters here. The word is zahiran, 'something outward', in the indefinite, not 'the outward side'. Ma'arif al-Qur'an says this form indicates that even the surface of worldly life is not fully known to them. What they know is one aspect; of its other aspects they are ignorant, and of the Hereafter they are wholly negligent. On this reading the verse is narrower than it first sounds. It does not grant them this world and deny them the next. It says that of this world, too, they hold only a part.",
            "bn": "আরবির একটা ছোট বিষয় এখানে বড় হয়ে ওঠে। শব্দটা যাহিরান, অনির্দিষ্ট রূপে, মানে 'বাইরের কিছু একটা'; 'বাইরের দিকটা' নয়। মাআরিফুল কুরআন বলে, এ রূপ বুঝিয়ে দেয় যে দুনিয়ার জীবনের উপরের স্তরটাও তাদের পুরোপুরি জানা নেই। তারা জানে একটা দিক, অন্য দিকগুলো তাদের অজানা, আর আখিরাত নিয়ে তারা একেবারেই গাফেল। এ ব্যাখ্যায় আয়াতের কথা প্রথমে যতটা মনে হয়, তার চেয়েও সূক্ষ্ম। দুনিয়ার জ্ঞান তাদের আছে, শুধু আখিরাতেরটা নেই, কথাটা এমন নয়। দুনিয়ারও তারা পেয়েছে কেবল একটা অংশ।"
          },
          {
            "en": "Which part is missing? Ma'arif names it: the side of this life that shows why it was made. A person is not a permanent resident here but a visitor on a short stay; the lasting home is the Hereafter, and this is the place to gather what will be of comfort there, true faith and righteous deeds. Read this way, the Hereafter is no separate subject that they happened not to study. It is the other side of the very life they thought they understood.",
            "bn": "কোন অংশটা বাদ পড়ল? মাআরিফুল কুরআন সেটা বলে দেয়: এ জীবনের সেই দিক, যা দেখায় জীবনটা কেন দেওয়া হয়েছে। মানুষ এখানকার স্থায়ী বাসিন্দা নয়, অল্প দিনের মেহমান। তার আসল ঠিকানা আখিরাত, আর সেখানে যা আরাম দেবে তা জোগাড় করতে হয় এখান থেকেই: খাঁটি ঈমান আর নেক আমল। এভাবে পড়লে আখিরাত এমন কোনো আলাদা বিষয় নয়, যা তাদের পড়া হয়ে ওঠেনি। যে জীবন তারা বুঝে ফেলেছে বলে ভাবত, আখিরাত তারই অন্য পিঠ।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Causes Stop",
          "bn": "কারণে এসে থেমে যাওয়া"
        },
        "p": [
          {
            "en": "As-Sa'di goes to the root of it. They look at causes, he says. When the causes of a thing seem to them to have come together, they declare that it will happen. When they have seen no cause that would bring a thing about, they are certain that it will not. So they are waqifuna ma'a l-asbab, standing with the causes, and do not look to Allah, who makes them causes and has them at His disposal. Their knowledge ends at the last thing they could see.",
            "bn": "সা'দী যান একেবারে গোড়ায়। তাঁর কথায়, তারা তাকায় কারণের দিকে। কোনো কিছুর কারণ জড়ো হয়েছে মনে হলে তারা বলে দেয়, এটা হবেই। আর কোনো কিছু ঘটানোর মতো কারণ চোখে না পড়লে তারা নিশ্চিত থাকে, এটা হবে না। এভাবে তারা ওয়াকিফূনা মা'আল আসবাব, কারণের কাছেই দাঁড়িয়ে থাকে। যিনি কারণকে কারণ বানিয়েছেন, যাঁর হাতে এর নিয়ন্ত্রণ, তাঁর দিকে আর তাকায় না। চোখ যেখানে শেষ, তাদের জানাও সেখানে শেষ।"
          },
          {
            "en": "It matters where he puts the fault. He does not say that causes are unreal, or that a believer should ignore them; the complaint is about standing still in front of them. A farmer who knows when to sow is using a cause that Allah placed in the world. On his reading, that knowledge falls short only when the farmer takes the season for the giver of the crop. 'I can see how this will happen' is an observation. 'I cannot see how, so it cannot happen' is a claim to have seen everything.",
            "bn": "দোষটা তিনি কোথায় রাখলেন, তা খেয়াল করার মতো। কারণ বলে কিছু নেই, কিংবা মুমিন যেন কারণকে পাত্তা না দেয়, এমন কথা তিনি বলেননি। আপত্তি শুধু কারণের সামনে এসে থেমে যাওয়া নিয়ে। যে কৃষক বোনার সময় চেনে, সে আল্লাহর রাখা একটা কারণই কাজে লাগায়। তাঁর ব্যাখ্যা ধরলে, সেই জানা খাটো পড়ে কেবল তখন, যখন সে মৌসুমকেই ফসলের দাতা ভেবে বসে। 'কীভাবে হবে তা দেখতে পাচ্ছি', এটা দেখার কথা। 'কীভাবে হবে দেখতে পাচ্ছি না, তাই হবেই না', এটা সব দেখে ফেলার দাবি।"
          }
        ]
      },
      {
        "h": {
          "en": "Rome, With No Cause Showing",
          "bn": "রোম উঠবে, কিন্তু কীভাবে?"
        },
        "p": [
          {
            "en": "Two of the commentaries tie the verse to the news that opened the surah. For at-Tabari, those who know only an outward part are the people who denied the truth of Allah's report that Rome would overcome Persia. Al-Muyassar runs 30:6 and 30:7 together: Allah gave the believers a firm promise of help for Rome, but most of the disbelievers of Makkah did not know that what He promised is true; they knew only the outward things of this world and its glitter.",
            "bn": "সূরার শুরুর খবরটার সঙ্গে আয়াতটিকে জুড়ে দেয় দুটি তাফসীর। তাবারীর মতে, যারা কেবল বাইরের কিছুটা জানে, তারা সেই লোকেরা, যারা আল্লাহর দেওয়া এ খবরকে মিথ্যা বলেছিল যে রোম পারস্যকে হারাবে। মুয়াসসার ৩০:৬ ও ৩০:৭ একসঙ্গে পড়ে: আল্লাহ মুমিনদের পাকা কথা দিয়েছেন যে রোম সাহায্য পাবে, কিন্তু মক্কার অধিকাংশ কাফির জানত না যে আল্লাহর এ প্রতিশ্রুতি সত্য। তারা জানত শুধু দুনিয়ার বাইরের দিক আর তার চাকচিক্য।"
          },
          {
            "en": "As-Sa'di does not mention Rome here, but his words and theirs meet; the joining is ours. Rome lay beaten. No cause of its recovery was in sight, and so the deniers were sure there would be none. How unlikely it looked is told at 30:3. Nor had they misread the surface: 30:2 itself says that the Romans had been defeated. What they left out is in 30:4: to Allah belongs the command, before and after. Every figure in their sum was right, and the answer was wrong.",
            "bn": "সা'দী এখানে রোমের নাম নেননি, তবে তাঁর কথা আর ওই দুই তাফসীরের কথা এক জায়গায় এসে মেলে। মেলানোটা আমাদের। রোম তখন পরাজিত। তার উঠে দাঁড়ানোর কোনো কারণ চোখে পড়ছিল না, তাই অস্বীকারকারীরা নিশ্চিত ছিল, সে আর উঠবে না। ব্যাপারটা কত অসম্ভব ঠেকছিল, তা আছে ৩০:৩ আয়াতের আলোচনায়। উপরের দিকটা তারা ভুলও পড়েনি, রোমের পরাজয়ের কথা ৩০:২ আয়াত নিজেই বলেছে। তারা বাদ দিয়েছিল ৩০:৪ আয়াতের কথাটা: আগে ও পরে সব ফয়সালা আল্লাহর। হিসাবের প্রতিটি অঙ্ক ঠিক ছিল, উত্তরটা ভুল।"
          }
        ]
      },
      {
        "h": {
          "en": "How Far 'They' Reaches",
          "bn": "'তারা' কথাটা কত দূর যায়"
        },
        "p": [
          {
            "en": "Who, then, are 'they'? The answers differ in width. At-Tabari has the deniers of the news about Rome, and al-Muyassar most of the disbelievers of Makkah. Ibn 'Abbas (RA), in both at-Tabari and Ibn Kathir, says the disbelievers: they know how to build up this world, and in the matter of religion they are ignorant. Ibn Kathir opens it widest, to most people: their only knowledge is of this world, its earnings and its affairs, in which they are skilled and sharp. All four stand here as they were given.",
            "bn": "তাহলে 'তারা' কারা? মতগুলোর পরিধি এক নয়। তাবারীর কাছে তারা রোমের খবর অস্বীকারকারী, মুয়াসসারের কাছে মক্কার অধিকাংশ কাফির। ইবন আব্বাস (রাঃ)-এর কথা তাবারী আর ইবন কাসীর দুজনেই এনেছেন: এরা কাফিররা, দুনিয়া আবাদ করতে জানে, কিন্তু দীনের ব্যাপারে অজ্ঞ। সবচেয়ে চওড়া অর্থ নেন ইবন কাসীর, অধিকাংশ মানুষ। দুনিয়া, তার আয়-রোজগার আর তার কাজকর্ম ছাড়া তাদের আর কোনো জ্ঞান নেই, আর সেখানে তারা দক্ষ ও চৌকস। চারটি মতই এখানে যেমন আছে তেমন রাখা হলো।"
          },
          {
            "en": "However wide it is read, the verse names no one. It describes a state of heart, and it licenses nothing against any living person or community: no contempt for a nation, no verdict on a neighbour's faith, no sneer at someone's learning or success. Nor does it give a way to tell from outside who is heedless. A stall, a degree or a full barn shows what a person knows about this life. It does not show what that person thinks about at night concerning the next one.",
            "bn": "অর্থ যত চওড়াই ধরা হোক, আয়াতে কারও নাম নেই। এতে আছে মনের একটা অবস্থার বর্ণনা। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। কোনো জাতিকে তুচ্ছ করা, প্রতিবেশীর ঈমান নিয়ে রায় দেওয়া, কারও বিদ্যা বা সাফল্য নিয়ে বিদ্রূপ করা, কোনোটারই নয়। কে গাফেল, বাইরে থেকে তা চেনার উপায়ও এখানে বলা হয়নি। দোকান, সনদ বা ভরা গোলা দেখে বোঝা যায়, একজন মানুষ এ জীবনের কী জানে। পরের জীবন নিয়ে রাতের নিরিবিলিতে সে কী ভাবে, তা বোঝা যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Things the Heedless Lack",
          "bn": "গাফেল থাকা মানে কী"
        },
        "p": [
          {
            "en": "Ghafilun, heedless. At-Tabari explains it by the mind: they do not think about their Hereafter, or about what in it would save them from Allah's punishment. Al-Baghawi says they are inattentive to it and ignorant of it, do not reflect on it and do not work for it. Al-Qurtubi keeps two of these: heedless of knowing it and of working for it. Put together, the word covers three absences: no thought, no knowledge, no work. A reader who believes in the Last Day can still ask which of the three is their own.",
            "bn": "গাফিলূন, অর্থাৎ গাফেল, বেখেয়াল। তাবারী একে ব্যাখ্যা করেন ভাবনা দিয়ে: নিজেদের আখিরাত নিয়ে, আর সেখানে আল্লাহর শাস্তি থেকে কী তাদের বাঁচাবে তা নিয়ে, তারা ভাবে না। বাগাভী বলেন, তারা এ ব্যাপারে অমনোযোগী ও অজ্ঞ, এ নিয়ে ভাবেও না, এর জন্য আমলও করে না। কুরতুবী এর দুটি বলেন এক কথায়: আখিরাতকে জানা আর তার জন্য আমল করা, দুটি থেকেই গাফেল। সব মিলিয়ে শব্দটায় তিনটি অভাব: ভাবনা নেই, জানা নেই, আমল নেই। শেষ দিনে বিশ্বাসী পাঠকও নিজেকে জিজ্ঞেস করতে পারেন, তিনটির কোনটি তাঁর নিজের।"
          },
          {
            "en": "As-Sa'di describes it from the inside. Their hearts, desires and wills have turned to this world, so that they work for it, run after it, and come and go with it. Then he lists what no longer happens: the Garden stirs no longing, the Fire no fear, and standing before Allah does not trouble them. He calls this a sign of misery and the mark of heedlessness. The next verse answers at once, with a question: have they not reflected within themselves? That question is taken up at 30:8.",
            "bn": "সা'দী দেখান ভেতরের ছবিটা। তাদের মন, চাওয়া আর ইচ্ছা সবই দুনিয়ামুখী। দুনিয়ার জন্যই তারা খাটে, দৌড়ায়, তার সঙ্গেই আসে আর যায়। তারপর তিনি গুনে দেন, কী কী আর ঘটে না: জান্নাতের জন্য মন টানে না, জাহান্নামের ভয় জাগে না, আল্লাহর সামনে দাঁড়ানোর কথাও অস্থির করে না। তাঁর ভাষায় এ হলো দুর্ভাগ্যের আলামত আর গাফলতের চিহ্ন। জবাবটা আসে ঠিক পরের আয়াতেই, প্রশ্নের আকারে: তারা কি নিজেদের মধ্যে ভেবে দেখেনি? সে আলোচনা আছে ৩০:৮ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Coin on a Fingernail",
          "bn": "নখের উপর একটি দিরহাম"
        },
        "p": [
          {
            "en": "Three of the commentaries keep a saying of al-Hasan al-Basri on this verse. In Ibn Kathir's wording, he swears by Allah that one of them goes so far in his worldly skill that he turns a dirham over on his fingernail and tells you its weight, yet does not know how to pray well. In al-Baghawi's wording the man taps the coin with the tip of his nail, names the weight and makes no mistake. Al-Qurtubi has him test the coin and tell you its weight. The ending is the same in all three.",
            "bn": "এ আয়াতে হাসান বসরীর একটি কথা ধরে রেখেছে তিনটি তাফসীর। ইবন কাসীরের ভাষায়, তিনি আল্লাহর কসম করে বলেন, দুনিয়ার কাজে তাদের কেউ কেউ এত পাকা যে নখের উপর দিরহাম উল্টে তার ওজন বলে দেয়, অথচ ঠিকমতো নামাজ পড়তে জানে না। বাগাভীর ভাষায়, লোকটা নখের ডগা দিয়ে মুদ্রায় টোকা দেয়, ওজন বলে দেয়, ভুলও করে না। কুরতুবীর ভাষায়, সে দিরহাম পরখ করে তার ওজন জানিয়ে দেয়। শেষ কথাটা তিন জায়গাতেই এক।"
          },
          {
            "en": "Al-Hasan does not say that weighing coins is a sin. The fault lies in the second half of his sentence, and the verse has the same shape: first what they know, then what they are heedless of. The sowing is not blamed, nor the trade, nor the knowledge, only the heedlessness beside them. This is al-Hasan's saying and not a hadith; the commentaries read here attach no hadith to the words of this verse, and none has been supplied.",
            "bn": "মুদ্রা ওজন করা গুনাহ, হাসান তা বলেননি। দোষ তাঁর বাক্যের দ্বিতীয় অংশে। আয়াতের গড়নও তেমন: আগে তারা যা জানে, তারপর যে ব্যাপারে তারা গাফেল। এখানে চাষের নিন্দা নেই, ব্যবসার নেই, জ্ঞানেরও নেই। নিন্দা শুধু এসবের পাশে থাকা গাফলতের। মনে রাখা দরকার, এটা হাসানের কথা, হাদীস নয়। এখানে পড়া তাফসীরগুলো এ আয়াতের কথার সঙ্গে কোনো হাদীস জোড়েনি, তাই এখানেও কিছু যোগ করা হলো না।"
          },
          {
            "en": "So the coin comes back to the reader's own hand. Most of us can weigh something on a fingernail: a price that is a little too high, a machine that sounds wrong, the mood in a room. That skill is a gift from Allah, and this week it will be used many times. Then comes the prayer. Do I know it as well as I know my work, its words, its stillness, and who it is I am speaking to? And when no way forward is in sight, do I stop at what I can see?",
            "bn": "মুদ্রাটা তাই ফিরে আসে পাঠকের নিজের হাতে। নখের উপর ওজন করার মতো কিছু না কিছু আমাদের প্রায় সবারই আছে: কোন দামটা একটু বেশি, মেশিনের কোন শব্দটা ঠিক নয়, ঘরের মানুষের মেজাজ কেমন। এ দক্ষতা আল্লাহর দান, এ সপ্তাহেও তা বহুবার কাজে লাগবে। তারপর আসে নামাজ। নিজের কাজ যত ভালো জানি, নামাজ কি ততটা জানি: তার কথা, তার স্থিরতা, কার সঙ্গে কথা বলছি? আর সামনে যখন কোনো পথ দেখা যায় না, তখন কি আমি চোখের দেখাতেই থেমে যাই?"
          }
        ]
      }
    ]
  },
  "30:8": {
    "sections": [
      {
        "h": {
          "en": "Below the Surface of Life",
          "bn": "জীবনের উপরিভাগের নিচে"
        },
        "p": [
          {
            "en": "The verse before this one passes a verdict: they know what is apparent of the life of this world, and of the Hereafter they are heedless (30:7). What follows is not a further charge but a question. Awa-lam yatafakkaru fi anfusihim: have they not reflected within themselves? Ma'arif al-Qur'an reads 30:8 and 30:9 as an appendix to that verdict. People sunk in the passing glitter of this world, it says, have forgotten what the world really is and how it ends.",
            "bn": "আগের আয়াত একটা রায় দিয়েছে: তারা দুনিয়ার জীবনের বাইরের দিকটা জানে, আর আখিরাতের ব্যাপারে তারা উদাসীন (৩০:৭)। এরপর যা আসে, তা নতুন কোনো অভিযোগ নয়, একটা প্রশ্ন। আওয়ালাম ইয়াতাফাক্কারূ ফী আনফুসিহিম: তারা কি নিজেদের মধ্যে ভেবে দেখেনি? মাআরিফুল কুরআন ৩০:৮ ও ৩০:৯ আয়াতকে পড়ে ওই রায়েরই পরিশিষ্ট হিসেবে। তার কথায়, দুনিয়ার ক্ষণিকের চাকচিক্যে যারা ডুবে আছে, তারা ভুলে গেছে এ দুনিয়া আসলে কী আর এর শেষ কোথায়।"
          },
          {
            "en": "The verse then moves in three steps. A question asks for thought. A statement gives the thought its matter: Allah did not create the heavens and the earth and what lies between them except bi-l-haqq, with truth, and a named term, ajalin musamma. A closing sentence names what follows when the thinking is skipped: many of the people are disbelievers in the meeting with their Lord. At-Tabari identifies those asked as the deniers of the Resurrection among the Prophet's ﷺ own people.",
            "bn": "আয়াতটা এগোয় তিনটি ধাপে। প্রথমে একটা প্রশ্ন, যা ভাবতে বলে। তারপর একটা বক্তব্য, যা ভাবনার বিষয়টা জোগায়: আল্লাহ আকাশমণ্ডলী, পৃথিবী আর এ দুয়ের মাঝের সবকিছু সৃষ্টি করেছেন কেবল বিল-হাক্ক, অর্থাৎ হক দিয়ে, আর আজালিম মুসাম্মা, অর্থাৎ নির্ধারিত এক মেয়াদ দিয়ে। শেষ বাক্যটা জানিয়ে দেয়, ভাবনা বাদ পড়লে কী দাঁড়ায়: অনেক মানুষ তাদের রবের সঙ্গে সাক্ষাৎকে অস্বীকার করে। তাবারী বলেন, যাদের প্রশ্ন করা হচ্ছে তারা নবী ﷺ-এর নিজের কওমের সেই লোকেরা, যারা পুনরুত্থানকে মিথ্যা বলত।"
          }
        ]
      },
      {
        "h": {
          "en": "Within Them, or About Them",
          "bn": "নিজেদের ভেতরে, না নিজেদের নিয়ে"
        },
        "p": [
          {
            "en": "The phrase fi anfusihim, in themselves, divides the commentators. For at-Tabari it gives the reflection its object. They are to think about Allah's creating them: that He made them when they were nothing, then turned them through state after state until they became men, so that they would know the One who did this is able to bring them back after their perishing as a new creation. Al-Muyassar keeps the same object. On this reading the first evidence for the return is the reader's own life.",
            "bn": "ফী আনফুসিহিম, অর্থাৎ নিজেদের মধ্যে, এই কথাটা নিয়ে তাফসীরকারেরা দুই ভাগ। তাবারীর মতে এটাই ভাবনার বিষয়। তাদের ভাবতে বলা হচ্ছে, আল্লাহ তাদের কীভাবে সৃষ্টি করেছেন। তারা কিছুই ছিল না, তিনি তাদের বানিয়েছেন। তারপর এক অবস্থা থেকে আরেক অবস্থায় ঘুরিয়ে এনে পূর্ণ মানুষ করেছেন। এ নিয়ে ভাবলে তারা বুঝত, যিনি এ কাজ করেছেন, তিনি তাদের ধ্বংসের পর আবার নতুন করে সৃষ্টি করতেও সক্ষম। মুয়াসসারও ভাবনার একই বিষয় ধরে রাখে। এ পাঠে ফিরে যাওয়ার প্রথম প্রমাণ পাঠকের নিজের জীবন।"
          },
          {
            "en": "Al-Qurtubi parses the phrase differently. Fi anfusihim, he says, is a zarf, the place where the thinking happens, and not its object. His reason: they were not commanded to reflect on the creation of their own selves, but to put reflection to work on the creation of the heavens and the earth and themselves, so that they would know Allah created none of it except with truth. Since his list still includes the selves, the dispute is over what the phrase does in the sentence, not over whether a person may think about his own making.",
            "bn": "কুরতুবী বাক্যটার গঠন পড়েন অন্যভাবে। তাঁর মতে ফী আনফুসিহিম হলো যারফ, অর্থাৎ ভাবনাটা কোথায় ঘটছে তার স্থান, ভাবনার বিষয় নয়। কারণ হিসেবে তিনি বলেন, তাদের নিজেদের সৃষ্টি নিয়ে ভাবতে আদেশ করা হয়নি। আদেশ করা হয়েছে আকাশ, পৃথিবী আর নিজেদের সৃষ্টি নিয়ে ভাবনাকে কাজে লাগাতে, যাতে তারা জানে আল্লাহ এসবের কিছুই হক ছাড়া সৃষ্টি করেননি। লক্ষ করার মতো বিষয়, তাঁর তালিকায় নিজেরাও আছে। তাই মতভেদটা হলো বাক্যে এই শব্দগুচ্ছের কাজ কী, তা নিয়ে। মানুষ নিজের সৃষ্টি নিয়ে ভাবতে পারে কি না, তা নিয়ে নয়।"
          },
          {
            "en": "Ibn Kathir does not parse the phrase, but his gloss points the thinking outward: looking, pondering and contemplating Allah's creation of the upper world and the lower, and the many kinds between them, which point to His existence and His being alone in creating. Al-Qurtubi relays az-Zajjaj that a word is left unsaid here, fa-ya'lamu, so that they would know, and at-Tabari and Ibn Kathir each supply that very verb in their paraphrase. The two readings stand, and no side is taken here.",
            "bn": "ইবন কাসীর শব্দগুচ্ছটির ব্যাকরণে যান না, তবে তাঁর ব্যাখ্যা ভাবনাকে বাইরের দিকে নিয়ে যায়। তাঁর মতে আয়াতটি আল্লাহর সৃষ্টি নিয়ে ভাবনার দিকে মনোযোগ টানে, যে সৃষ্টি তাঁর অস্তিত্বের আর একা সৃষ্টিকর্তা হওয়ার প্রমাণ। এখানে ভাবনা মানে দেখা, চিন্তা করা আর গভীরভাবে লক্ষ করা: ঊর্ধ্বজগৎ, নিম্নজগৎ আর এ দুয়ের মাঝের নানা জাতের সৃষ্টি আল্লাহ কীভাবে বানিয়েছেন। কুরতুবী যাজ্জাজের কথা উদ্ধৃত করেন যে এখানে একটা শব্দ উহ্য আছে, ফাইয়া'লামূ, যাতে তারা জানে। তাবারী আর ইবন কাসীর দুজনেই নিজেদের ব্যাখ্যায় ঠিক এই ক্রিয়াটাই বসিয়েছেন। দুটি পাঠই রইল, এখানে কোনো পক্ষ নেওয়া হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Argument From Stages",
          "bn": "ধাপে ধাপে গড়ার যুক্তি"
        },
        "p": [
          {
            "en": "As-Sa'di follows the first reading and turns it into an argument. In their own selves, he says, are signs by which they know that the One who brought them out of nothing will bring them back. He traces the stages in a single line, from a drop to a clinging clot to a lump of flesh, to a human into whom the spirit has been breathed, then child, youth, old man and the very old. The fuller list belongs to 51:20 and 51:21; what is new here is where as-Sa'di takes it.",
            "bn": "সা'দী প্রথম পাঠটা গ্রহণ করে একে একটা যুক্তিতে পরিণত করেন। তিনি বলেন, তাদের নিজেদের মধ্যেই এমন নিদর্শন আছে, যা দেখে তারা বুঝতে পারে: যিনি তাদের শূন্য থেকে অস্তিত্বে এনেছেন, তিনি পরে আবার ফিরিয়েও আনবেন। এক বাক্যেই তিনি ধাপগুলো গুনে যান। নুতফা থেকে আলাকা, আলাকা থেকে মুদগা, তারপর রূহ ফুঁকে দেওয়া মানুষ, তারপর শিশু, যুবক, বৃদ্ধ, শেষে অতিবৃদ্ধ। এ ধাপগুলোর পূর্ণ তালিকা আছে ৫১:২০ ও ৫১:২১ আয়াতের আলোচনায়। এখানে নতুন হলো, সা'দী ধাপগুলোকে কোথায় নিয়ে যান।"
          },
          {
            "en": "It does not befit the Maker who moved them through all of that, he concludes, to leave them suda, neglected and unattended: not forbidden and not commanded, not rewarded and not punished. Put plainly, the care shown in the making is itself the argument for the reckoning. On as-Sa'di's reading, the self that the verse asks people to think about already holds the answer to the denial with which the verse ends.",
            "bn": "তাঁর সিদ্ধান্ত: যিনি তাদের এতগুলো ধাপ পার করিয়েছেন, তাঁর পক্ষে মানায় না তাদের সুদা, অর্থাৎ অবহেলায় ফেলে রাখা। এমনভাবে ছেড়ে দেওয়া, যেখানে তাদের কোনো নিষেধ নেই, আদেশ নেই, পুরস্কার নেই, শাস্তিও নেই। সোজা কথায়, গড়ার মধ্যে যে যত্ন, সেটাই হিসাবের পক্ষে যুক্তি। সা'দীর পাঠে, আয়াত যে নিজেদের নিয়ে ভাবতে বলে, সেখানেই আয়াতের শেষে আসা অস্বীকারের জবাব আগে থেকে রাখা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Made for the Truth",
          "bn": "হকের জন্যই গড়া"
        },
        "p": [
          {
            "en": "The middle clause says the heavens, the earth and what is between them were made illa bi-l-haqq, only with truth. 45:22 and 46:3 work through the phrase; these are this verse's glosses. Al-Qurtubi gathers several. Al-Farra' reads it as li-l-haqq, for the truth, meaning reward and punishment. Others say: to establish the truth; with justice; with wisdom. Al-Qurtubi remarks that the meaning of these is close, then adds a further gloss: bi-l-haqq means that He is the Truth and created them for the truth, which is the evidence of His oneness and His power.",
            "bn": "মাঝের বাক্যটা বলে, আকাশ, পৃথিবী আর এ দুয়ের মাঝের সবকিছু তৈরি হয়েছে ইল্লা বিল-হাক্ক, কেবল হক দিয়ে। কথাটার বিস্তারিত আলোচনা হয়েছে ৪৫:২২ ও ৪৬:৩ আয়াতে। এখানে শুধু এ আয়াতের ব্যাখ্যাগুলো। কুরতুবী কয়েকটি মত একসঙ্গে আনেন। ফাররা পড়েন লিল-হাক্ক, হকের জন্য, আর হক মানে সওয়াব ও শাস্তি। অন্যরা বলেন: হক প্রতিষ্ঠার জন্য; ইনসাফ দিয়ে; হিকমত দিয়ে। কুরতুবী মন্তব্য করেন, এগুলোর অর্থ কাছাকাছি। তারপর আরেকটি মত যোগ করেন: বিল-হাক্ক মানে তিনি নিজেই হক, আর হকের জন্যই এসব সৃষ্টি করেছেন। সেই হক হলো তাঁর একত্ব ও তাঁর কুদরতের প্রমাণ।"
          },
          {
            "en": "Al-Baghawi keeps two of these: for the truth, or, it is said, to establish the truth. Al-Muyassar joins several in a single line: Allah created them only to establish justice and reward and punishment, and as a pointer to His oneness and His power. For Ibn Kathir they were not made suda wa-la batilan, neither aimless nor in falsehood, but with truth. As-Sa'di gives the clause a purpose in the words of another verse: li-yabluwakum ayyukum ahsanu 'amala, to test you as to which of you is best in deeds, the wording of 67:2.",
            "bn": "বাগাভী এর দুটি রাখেন: হকের জন্য, অথবা, বলা হয়, হক প্রতিষ্ঠার জন্য। মুয়াসসার এক বাক্যে কয়েকটিকে জুড়ে দেয়: আল্লাহ এসব সৃষ্টি করেছেন কেবল ইনসাফ এবং সওয়াব ও শাস্তি কায়েমের জন্য, আর তাঁর একত্ব ও কুদরতের দিকে ইশারা হিসেবে। ইবন কাসীরের মতে সৃষ্টিকে সুদা ওয়ালা বাতিলান বানানো হয়নি, অর্থাৎ উদ্দেশ্যহীন করে নয়, অসার করেও নয়, বরং হক দিয়ে। সা'দী বাক্যটির উদ্দেশ্য বলেন আরেক আয়াতের ভাষায়: লিইয়াবলুওয়াকুম আইয়ুকুম আহসানু আমালা, তোমাদের পরীক্ষা করার জন্য যে কে আমলে সবচেয়ে ভালো। এ হুবহু ৬৭:২ আয়াতের ভাষা।"
          },
          {
            "en": "At-Tabari glosses the phrase as bi-l-'adl wa-iqamat al-haqq, with justice and the establishing of truth, and his comment on the opening question spells it out. Once brought back, he writes, they are repaid, the doer of good for his good and the doer of evil for his evil. He wrongs none of them by punishing one for another's crime, and withholds from none the reward of his own deed, for He is the Just who does not oppress. In his reading, the truth of the sky reaches each person's own account.",
            "bn": "তাবারী কথাটার ব্যাখ্যা দেন বিল-আদলি ওয়া ইকামাতিল হাক্ক, অর্থাৎ ইনসাফ দিয়ে আর হক প্রতিষ্ঠা করে। শুরুর প্রশ্নের ব্যাখ্যাতেই তিনি দেখিয়ে দিয়েছেন সেই ইনসাফ দেখতে কেমন। তিনি লেখেন, ফিরিয়ে আনার পর তাদের প্রতিদান দেওয়া হবে। সৎকর্মশীল পাবে তার সৎকাজের প্রতিদান, মন্দকারী পাবে তার মন্দের প্রতিফল। আল্লাহ কারও উপর যুলম করেন না যে একজনকে অন্যের অপরাধে শাস্তি দেবেন। কাউকে তার নিজের আমলের প্রতিদান থেকে বঞ্চিতও করেন না। কারণ তিনি ন্যায়বিচারক, অবিচার করেন না। তাবারীর পাঠে, যে হকের উপর আকাশ দাঁড়িয়ে, তা নেমে এসেছে প্রত্যেক মানুষের নিজের হিসাব পর্যন্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Named Term Arrives",
          "bn": "নির্ধারিত মেয়াদ যখন আসে"
        },
        "p": [
          {
            "en": "Wa ajalin musamma, and a named term. The pairing also opens 46:3 and is discussed there. Most identify the term as the Day of Resurrection: Ibn Kathir, al-Muyassar, and al-Qurtubi, who calls it the term the heavens and the earth reach and end at. Al-Baghawi agrees: a known time at which, once reached, they pass away. At-Tabari describes the moment: when that time is reached He brings it all to nothing, the earth is changed for another earth, and the heavens, and they come forth to Allah, the One, the Subduer, in the wording of 14:48.",
            "bn": "ওয়া আজালিম মুসাম্মা, আর নির্ধারিত এক মেয়াদ। হক আর মেয়াদের এই জোড়া ৪৬:৩ আয়াতেও আছে, আলোচনা হয়েছে সেখানে। বেশিরভাগ তাফসীরকার মেয়াদটিকে কিয়ামতের দিন বলেছেন: ইবন কাসীর, মুয়াসসার আর কুরতুবী। কুরতুবীর ভাষায়, এ সেই মেয়াদ যেখানে পৌঁছে আকাশ ও পৃথিবী শেষ হয়ে যায়। বাগাভীও একই কথা বলেন। তাঁর বর্ণনায় এ এক জানা সময়, যেখানে পৌঁছলে সবকিছু বিলীন হয়ে যায়। তাবারী মুহূর্তটার ছবি আঁকেন: সে সময় এলে আল্লাহ সবকিছু বিলুপ্ত করে দেবেন, পৃথিবী বদলে যাবে অন্য পৃথিবীতে, আকাশও বদলে যাবে, আর সবাই হাজির হবে এক ও পরাক্রমশালী আল্লাহর সামনে। এ হলো ১৪:৪৮ আয়াতের ভাষা।"
          },
          {
            "en": "As-Sa'di says the remaining of the heavens and the earth is timed to a term by which this world is ended and the Resurrection comes, and the earth is changed for another, and the heavens. Al-Qurtubi then records a different reading, introduced with wa qila, and it is said: the named term is the time He named for each thing He created, in which that thing was to be made. On this reading the term marks a beginning, the appointed moment of a thing's making, rather than its end. Both readings are kept here.",
            "bn": "সা'দী বলেন, আকাশ ও পৃথিবীর টিকে থাকা বাঁধা আছে এমন এক মেয়াদ পর্যন্ত, যেখানে দুনিয়া শেষ হবে, কিয়ামত আসবে, আর পৃথিবী বদলে যাবে অন্য পৃথিবীতে, আকাশও বদলে যাবে। এরপর কুরতুবী ওয়া কীলা, অর্থাৎ 'বলা হয়' কথাটা দিয়ে ভিন্ন একটি পাঠ আনেন। সে পাঠে নির্ধারিত মেয়াদ হলো সেই সময়, যা আল্লাহ প্রতিটি সৃষ্টির জন্য ঠিক করে রেখেছেন, যাতে সেই সময়েই জিনিসটা সৃষ্টি হয়। এ পাঠে মেয়াদ কোনো কিছুর শেষ নয়, বরং শুরুর নির্ধারিত মুহূর্ত। এখানে দুটি পাঠই রাখা হলো।"
          },
          {
            "en": "Between the two, al-Qurtubi comments on the first. In this, he says, is tanbih 'ala l-fana', a warning of passing away; a warning that every created thing has a term; and a warning of reward for the doer of good and punishment for the doer of evil. The clause that dates the sky also dates the reader. To settle into a world that will end as though it never would is exactly what 30:7 described: knowing the surface of this life well, and nothing of what comes after it.",
            "bn": "দুটি পাঠের মাঝখানে কুরতুবী প্রথমটার উপর মন্তব্য করেন। তাঁর ভাষায়, এতে আছে তানবীহ আলাল ফানা, বিলীন হওয়ার ব্যাপারে সতর্কতা। আরও আছে এ সতর্কতা যে প্রতিটি সৃষ্টির একটা মেয়াদ আছে, আর আছে সৎকর্মশীলের পুরস্কার ও মন্দকারীর শাস্তির কথা। যে বাক্য আকাশের মেয়াদ বেঁধে দেয়, সেটাই পাঠকের মেয়াদও বেঁধে দেয়। যে দুনিয়া একদিন শেষ হবে, সেখানে এমনভাবে থিতু হয়ে বসা যেন তা কখনো শেষ হবে না, ঠিক এটাই ৩০:৭ আয়াতের বর্ণনা: এ জীবনের উপরিভাগ ভালোভাবে জানা, আর এর পরে কী আসছে সে বিষয়ে কিছুই না জানা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Denial Without Evidence",
          "bn": "দলিলহীন অস্বীকার"
        },
        "p": [
          {
            "en": "The verse ends: wa inna kathiran mina n-nasi bi-liqa'i rabbihim la-kafirun, and indeed many of the people, in the meeting with their Lord, are disbelievers. Al-Qurtubi's note on the grammar fits in one sentence: the lam on la-kafirun is for emphasis, and bi-liqa'i rabbihim has been brought forward from its natural place after that word, so that the sense is la-kafiruna bi-liqa'i rabbihim, disbelievers in the raising after death. The word order puts the meeting first, and the denial of it last.",
            "bn": "আয়াত শেষ হয় এভাবে: ওয়া ইন্না কাসীরাম মিনান নাসি বিলিকা'ই রাব্বিহিম লাকাফিরূন, আর নিশ্চয় অনেক মানুষ তাদের রবের সাক্ষাৎকে অস্বীকার করে। ব্যাকরণ নিয়ে কুরতুবীর মন্তব্য একটি বাক্যেই বলা যায়। লাকাফিরূন শব্দের লাম জোর দেওয়ার জন্য, আর বিলিকা'ই রাব্বিহিম অংশটা নিজের স্বাভাবিক জায়গা থেকে আগে এসেছে, ফলে অর্থ দাঁড়ায় লাকাফিরূনা বিলিকা'ই রাব্বিহিম, অর্থাৎ মৃত্যুর পর পুনরুত্থানকে অস্বীকারকারী। আরবি বাক্যে সাক্ষাতের কথা এসেছে আগে, আর তার অস্বীকার এসেছে একেবারে শেষে।"
          },
          {
            "en": "At-Tabari and al-Muyassar give the same gloss in the same words: jahidun munkirun, rejecting and denying, out of ignorance that their return is to Allah after they perish, and out of heedlessness of the Hereafter. That last word, ghafla, takes the reader back to ghafilun in 30:7: the heedless there are the same people here, their heedlessness now hardened into denial. Al-Muyassar names those asked to think as the deniers of Allah's messengers and of meeting Him, and as-Sa'di uses the same pair.",
            "bn": "তাবারী আর মুয়াসসার হুবহু একই ভাষায় ব্যাখ্যা দেন: জাহিদূন মুনকিরূন, অর্থাৎ প্রত্যাখ্যানকারী ও অস্বীকারকারী। কারণ তারা জানে না যে বিলীন হয়ে যাওয়ার পর তাদের ফিরে যেতে হবে আল্লাহর কাছে, আর তারা আখিরাত থেকে গাফেল। গাফলা শব্দটা পাঠককে ফিরিয়ে নেয় ৩০:৭ আয়াতের গাফিলূন শব্দে। সেখানে যারা উদাসীন, এখানেও তারাই। তফাত শুধু এই যে উদাসীনতা এখন শক্ত হয়ে অস্বীকারে পরিণত হয়েছে। মুয়াসসার যাদের ভাবতে বলা হচ্ছে তাদের পরিচয় দেয় আল্লাহর রাসূলদের ও তাঁর সাক্ষাৎকে অস্বীকারকারী হিসেবে, সা'দীও একই জোড়া ব্যবহার করেন।"
          },
          {
            "en": "As-Sa'di draws the practical result. Because they disbelieve in the meeting, they did not prepare for it, and did not believe the messengers who told of it. Then he judges the disbelief itself: it is kufr 'an ghayri dalil, disbelief without evidence, while the decisive proofs have pointed to the raising and the recompense. On this account the denial is not the end of an argument but the absence of any. Hence, perhaps, the opening question: a conclusion reached without thought is answered first by thought.",
            "bn": "সা'দী এর বাস্তব ফলটা দেখান। সাক্ষাতে বিশ্বাস করে না বলেই তারা তার জন্য প্রস্তুতি নেয়নি। যে রাসূলগণ এর খবর দিয়েছেন, তাঁদেরও বিশ্বাস করেনি। তারপর তিনি অস্বীকারটারই বিচার করেন: এ কুফর আন গাইরি দালীল, দলিল ছাড়াই কুফর। অথচ অকাট্য প্রমাণগুলো পুনরুত্থান আর প্রতিদানের দিকেই ইশারা করেছে। এ হিসেবে অস্বীকারটা কোনো যুক্তির উপসংহার নয়, বরং যুক্তির অনুপস্থিতি। হয়তো এ কারণেই আয়াতের শুরুতে ভাবনার প্রশ্ন। ভাবনা ছাড়া যে সিদ্ধান্তে পৌঁছানো হয়েছে, তার প্রথম জবাব ভাবনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Reason First, Then the Road",
          "bn": "আগে যুক্তি, তারপর পথ"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an builds its reading on justice. People are to recognise the Creator through His creation, then look for what He likes and dislikes. Good deeds should be rewarded and evil ones punished, since treating good and bad alike is against justice. Yet this world does not settle the account in full: very often the evil-doers thrive here, while those who keep away from evil suffer hardship. So a time must come when this order ends and every person's deeds are reckoned. Even the sky and the earth, it adds, would testify that they are not permanent.",
            "bn": "মাআরিফুল কুরআন নিজের ব্যাখ্যা দাঁড় করায় ইনসাফের উপর। মানুষের কাজ হলো সৃষ্টির ভেতর দিয়ে স্রষ্টাকে চেনা, তারপর খুঁজে দেখা তিনি কী পছন্দ করেন আর কী অপছন্দ করেন। নেক আমলের পুরস্কার আর মন্দ কাজের শাস্তি থাকা চাই, কারণ ভালো-মন্দকে এক পাল্লায় মাপা ইনসাফের বিরোধী। অথচ এ দুনিয়ায় হিসাব পুরোপুরি মেটে না। প্রায়ই দেখা যায়, অন্যায়কারী এখানে বেশ ভালো থাকে, আর যারা মন্দ থেকে দূরে থাকে তারা কষ্ট আর বিপদে ভোগে। তাই এমন এক সময় আসা জরুরি, যখন এ ব্যবস্থা শেষ হবে আর প্রত্যেকের আমলের হিসাব হবে। মাআরিফুল কুরআন আরও বলে, আকাশ আর পৃথিবী নিজেরাই সাক্ষ্য দিত যে এরা চিরস্থায়ী নয়।"
          },
          {
            "en": "Ma'arif then names the relation between this verse and the next. This verse, it says, is a matter of logical rationale; in 30:9, worldly thinking and experience are brought as testimony, and the Makkans are told to travel and look at the end of those before them. The pairing is worth keeping: first an argument the mind can make while sitting still, then evidence the feet can walk to. None of the commentaries fetched for this verse attaches a hadith to it.",
            "bn": "এরপর মাআরিফুল কুরআন এ আয়াত আর পরের আয়াতের সম্পর্কটা ধরিয়ে দেয়। তার ভাষায়, এ আয়াত বুদ্ধির যুক্তির বিষয়। আর ৩০:৯ আয়াতে দুনিয়ার চিন্তা ও অভিজ্ঞতাকে সাক্ষী হিসেবে আনা হয়েছে, মক্কাবাসীকে বলা হয়েছে সফর করে পূর্ববর্তীদের পরিণাম দেখে আসতে। জোড়াটা মনে রাখার মতো। প্রথমে এমন যুক্তি, যা মানুষ এক জায়গায় বসেই ভেবে নিতে পারে। তারপর এমন প্রমাণ, যার কাছে পায়ে হেঁটে যাওয়া যায়। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Thinking Before the Meeting",
          "bn": "সাক্ষাতের আগে ভাবনা"
        },
        "p": [
          {
            "en": "The verse says kathiran mina n-nas, many of the people, not all of them. It describes a stance; it names no one, and it licenses nothing against any living person or community. The commentators read the ones asked as those who denied the Resurrection, the messengers and the meeting, and the verse's answer to them is an invitation to think, not a sentence passed. A reader who uses it to sort his neighbours has skipped the question it opens with.",
            "bn": "আয়াত বলেছে কাসীরাম মিনান নাস, অনেক মানুষ, সব মানুষ নয়। আয়াতটি একটা মনোভাবের বর্ণনা দেয় মাত্র। এতে কারও নাম নেই, আর আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতিও এ আয়াত দেয় না। তাফসীরকারদের পাঠে প্রশ্নটা ছিল তাদের প্রতি, যারা পুনরুত্থান, রাসূলগণ আর রবের সাক্ষাৎকে অস্বীকার করত। তাদের প্রতি আয়াতের জবাব হলো ভাবনার আমন্ত্রণ, কোনো রায় নয়। কেউ যদি এ আয়াত দিয়ে প্রতিবেশীদের ভাগ করতে বসে, তবে আয়াতের শুরুর প্রশ্নটাই সে এড়িয়ে গেছে।"
          },
          {
            "en": "The question is put to the reader as well. On either reading of fi anfusihim, the work begins within: the self is what is thought about, or the place where the thinking happens. 41:53 promises signs in the horizons and within themselves until it becomes clear to them that it is the truth. What 30:8 asks is modest by comparison: an honest hour to set your own beginning beside the named term of the sky and ask whether you are ready to meet your Lord.",
            "bn": "প্রশ্নটা পাঠকের দিকেও আসে। ফী আনফুসিহিম যেভাবেই পড়া হোক, কাজটা শুরু হয় ভেতর থেকে। নিজের সত্তা হয় ভাবনার বিষয়, নয়তো ভাবনার জায়গা। ৪১:৫৩ আয়াত দিগন্তে আর মানুষের নিজেদের মধ্যে নিদর্শন দেখানোর প্রতিশ্রুতি দেয়, যতক্ষণ না তাদের কাছে স্পষ্ট হয় যে এটাই সত্য। সে তুলনায় ৩০:৮ আয়াত যা চায় তা সামান্যই। একটা সৎ, নিরিবিলি ঘণ্টা। সে সময়ে আপনি নিজের শুরুটা আকাশের নির্ধারিত মেয়াদের পাশে রেখে দেখবেন, আর নিজেকে জিজ্ঞেস করবেন, রবের সঙ্গে সাক্ষাতের জন্য আপনি কি প্রস্তুত?"
          }
        ]
      }
    ]
  },
  "30:9": {
    "sections": [
      {
        "h": {
          "en": "Sent Out to Look",
          "bn": "দেখার জন্য বের হওয়া"
        },
        "p": [
          {
            "en": "The verse opens with a challenge, not a description. Awalam yasīrū fī al-arḍ — have they not travelled through the earth? At-Tabari reads the ones addressed as the Quraysh who denied Allah and forgot the Hereafter, the very men who crossed those lands as traders. Ma'arif al-Qur'an sharpens the point: Makka itself had little farming, little industry and no grand buildings, yet its merchants rode to Syria and Yemen for commerce. The question is almost a taunt. You already make the journey; you have simply never looked at what you pass.",
            "bn": "আয়াত শুরু হয় চ্যালেঞ্জ দিয়ে, বর্ণনা দিয়ে নয়। আওয়ালাম ইয়াসীরূ ফিল আরদ — তারা কি পৃথিবীতে ভ্রমণ করে না? তাবারী বলেন, এখানে কথা বলা হচ্ছে সেই কুরাইশদের, যারা আল্লাহকে অস্বীকার করেছে আর আখিরাত ভুলে বসেছে। অথচ ব্যবসার কাজে এরাই ওই দেশগুলো পাড়ি দিত। মাআরিফুল কুরআন কথাটা আরও ধারালো করে। মক্কায় চাষবাস ছিল সামান্য, শিল্পও সামান্য, বড় কোনো ইমারতও ছিল না, তবু সেখানকার বণিকরা ব্যবসার জন্য সিরিয়া আর ইয়েমেনে যেত। প্রশ্নটা প্রায় খোঁচার মতো: সফর তো তোমরা করোই, শুধু পথে যা পড়ে, সেদিকে কখনো ভালো করে তাকাওনি।"
          },
          {
            "en": "And the looking that is asked for is not the traveller's idle glance. Al-Qurtubi says they are to look with their insight and their hearts, fa-yanẓurū bi-baṣā'irihim wa-qulūbihim, and not merely with their eyes. Ibn Kathir widens it further. To travel with one's understanding and intellect, and to hear the reports of those long gone, is itself a kind of journey. A man can cross a continent and see nothing, and another can sit still and read the past until it warns him. The verse is looking for the second traveller, the one who reads what he sees.",
            "bn": "আর যে দেখার কথা বলা হচ্ছে, তা পথিকের অলস দৃষ্টি নয়। কুরতুবী বলেন, তাদের দেখতে হবে অন্তর্দৃষ্টি আর হৃদয় দিয়ে, ফা-ইয়ানযুরূ বি-বাসা-ইরিহিম ওয়া কুলূবিহিম, কেবল চোখ দিয়ে নয়। ইবন কাসীর পরিধিটা আরও বাড়ান। নিজের বোধ আর বুদ্ধি নিয়ে সফর করা, আর বহু আগে চলে যাওয়া জাতিদের খবর কানে তোলা, সেটাও এক ধরনের ভ্রমণ। একজন গোটা মহাদেশ পেরিয়েও কিছু দেখে না, আবার কেউ এক জায়গায় বসে অতীত পড়তে পড়তে সতর্ক হয়ে যায়। আয়াত খুঁজছে দ্বিতীয় পথিককে, যে যা দেখে তা পড়তেও জানে।"
          }
        ]
      },
      {
        "h": {
          "en": "Reading an Ending",
          "bn": "পরিণতির পাঠ"
        },
        "p": [
          {
            "en": "What the eye is told to find is an ʿāqiba — an end, an outcome, the last chapter of a people's story. Fa-yanẓurū kayfa kāna ʿāqibatu alladhīna min qablihim: let them see how the end was of those before them. In the preceding sūra, a different gaze was commanded: travel the earth and see how He began creation (29:20), a proof of the resurrection read off creation's very first act. Here the direction reverses. The eye is turned not to how things begin but to how nations finish.",
            "bn": "চোখকে যা খুঁজতে বলা হচ্ছে তা হলো আকিবা: পরিণতি, শেষ অধ্যায়, কোনো জাতির গল্পের শেষ পাতা। ফা-ইয়ানযুরূ কাইফা কানা আকিবাতুল্লাযীনা মিন কাবলিহিম: তারা দেখুক, তাদের পূর্ববর্তীদের পরিণতি কেমন হয়েছিল। আগের সূরায় ভিন্ন এক দৃষ্টির হুকুম এসেছিল: পৃথিবীতে ভ্রমণ করো আর দেখো তিনি কীভাবে সৃষ্টির সূচনা করেছেন (২৯:২০), যা সৃষ্টির একেবারে প্রথম কাজ থেকে পুনরুত্থানের প্রমাণ। এখানে দৃষ্টির মুখ ঘুরে যায়। চোখ এখন তাকায় জিনিস কীভাবে শুরু হয় তাতে নয়, বরং জাতিরা কীভাবে শেষ হয় তাতে।"
          },
          {
            "en": "The pairing is deliberate, and the verses just after it prove so: Allah begins creation, then repeats it, then to Him you are returned (30:11). But this verse does not argue from creation's start. Its lesson is historical and moral. As-Sa'di calls the fate of the ruined nations a hastened recompense, a sample and a first instalment of the reckoning of the Hereafter. To read an ending rightly is to see, in a dead city, the outline of a Day that has not yet come. The ruins are not only old news; they are a preview.",
            "bn": "দুটো দৃষ্টিকে পাশাপাশি রাখা হয়েছে ইচ্ছা করেই, আর ঠিক পরের আয়াতগুলোই তার প্রমাণ: আল্লাহ সৃষ্টির সূচনা করেন, তারপর আবার তা সৃষ্টি করেন, তারপর তাঁর কাছেই তোমাদের ফিরিয়ে নেওয়া হবে (৩০:১১)। কিন্তু এই আয়াত সৃষ্টির সূচনা থেকে যুক্তি দেয় না। এর শিক্ষা ইতিহাসের, নৈতিকতার। সাদী ধ্বংস হয়ে যাওয়া জাতিদের পরিণতিকে বলেন দুনিয়াতেই আগাম দেওয়া প্রতিফল, আখিরাতের হিসাবের একটা নমুনা আর প্রথম কিস্তি। পরিণতি ঠিকভাবে পড়তে জানলে মৃত এক শহরের ভেতরেই দেখা যায় সেই দিনের আভাস, যা এখনো আসেনি। ধ্বংসস্তূপ কেবল পুরনো খবর নয়, আগামীর এক ঝলকও।"
          }
        ]
      },
      {
        "h": {
          "en": "Stronger, and Gone",
          "bn": "প্রবল, তবু নিশ্চিহ্ন"
        },
        "p": [
          {
            "en": "The verse then strips away the one excuse a proud people clings to, that they were too strong to fall. Kānū ashadda minhum quwwatan — they were greater than these in power. Ibn Kathir presses it on Muhammad's ﷺ own people: the earlier nations had more wealth and more sons, were granted what you were not given a tenth of, and were settled in the world with a firmness you have never reached. The men of Makka were not looking down on weaklings. They were looking up at their betters in every worldly measure there is.",
            "bn": "এরপর আয়াত গর্বিত জাতির আঁকড়ে ধরা একমাত্র অজুহাতটাও কেড়ে নেয় — এই ভরসা যে তারা পড়ে যাওয়ার মতো দুর্বল নয়। কানূ আশাদ্দা মিনহুম কুওয়্যাতান, তারা এদের চেয়ে শক্তিতে বড় ছিল। ইবন কাসীর কথাটা মুহাম্মদ ﷺ-এর নিজের জাতির ওপর চেপে ধরেন। আগের জাতিদের সম্পদ বেশি ছিল, সন্তান বেশি ছিল, তাদের যা দেওয়া হয়েছিল তার এক দশমাংশও তোমাদের দেওয়া হয়নি, আর দুনিয়ায় তারা এমন শক্ত ভিতে বসেছিল যা তোমরা কখনো ছুঁতে পারোনি। মক্কার লোকেরা কোনো দুর্বলের দিকে তাকিয়ে ছিল না। তারা তাকিয়ে ছিল দুনিয়ার প্রতিটি মাপে নিজেদের চেয়ে বড়দের দিকে।"
          },
          {
            "en": "And still those betters are gone. Ibn Kathir's abridged commentary keeps the sting: they stayed in this world longer than you will, were more advanced and more prosperous than you, and it bought them nothing. Al-Muyassar names the classic examples, ʿĀd and Thamūd, peoples stronger in body and better able to enjoy their lives. The verse lets the ruin answer the boast. Superior strength is not a defence against consequence. It is only a louder witness when the fall finally comes, a bigger name on a longer list of the vanished.",
            "bn": "তবু সেই বড়রা আজ নিশ্চিহ্ন। ইবন কাসীরের সংক্ষিপ্ত তাফসীরেও খোঁচাটা রয়ে গেছে: তারা তোমাদের চেয়ে বেশিদিন দুনিয়ায় ছিল, তোমাদের চেয়ে বেশি উন্নত আর সচ্ছল ছিল, অথচ কিছুই তাদের কাজে আসেনি। মুয়াসসার চিরচেনা দুটি উদাহরণের নাম বলে, আদ আর সামূদ। তারা শরীরে ছিল বেশি বলবান, জীবন উপভোগের সামর্থ্যেও এগিয়ে। গর্বের জবাব আয়াত দেয় ধ্বংসস্তূপ দিয়েই। বেশি শক্তি পরিণাম থেকে বাঁচার ঢাল নয়। পতন যখন আসে, তখন সেই শক্তি কেবল আরও জোরালো সাক্ষী হয়ে দাঁড়ায়, হারিয়ে যাওয়াদের লম্বা তালিকায় আরও বড় একটা নাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Plough or Pickaxe",
          "bn": "লাঙল, না গাঁইতি"
        },
        "p": [
          {
            "en": "At the centre of the verse sits a disputed phrase: wa-athārū al-arḍ. One reading makes it agriculture. Mujāhid, cited by at-Tabari, glosses it simply as ḥarathūhā, they ploughed it. Al-Qurtubi and al-Baghawi agree: they turned the soil over for cultivation, and both add a detail that makes the image bite — the people of Makka were not farmers at all. Al-Muyassar keeps this line too: those nations ploughed the land and sowed it. On this reading the earlier peoples were masters of a soil the Makkans barely scratched.",
            "bn": "আয়াতের ঠিক মাঝখানে আছে একটি বিতর্কিত শব্দগুচ্ছ: ওয়া আছারুল আরদ। এক ব্যাখ্যায় এটা কৃষিকাজ। তাবারী মুজাহিদের সূত্রে এর সোজা অর্থ আনেন হারাছূহা, তারা জমি চষেছে। কুরতুবী আর বাগাভীও একমত: চাষের জন্য তারা মাটি উল্টে দিয়েছে। দুজনেই এমন একটা কথা যোগ করেন, যাতে ছবিটা আরও গায়ে লাগে: মক্কার লোকেরা তো চাষীই ছিল না। মুয়াসসারও এই ব্যাখ্যা রেখেছে: ওই জাতিরা জমি চষেছে, ফসল বুনেছে। এই ব্যাখ্যায় আগের জাতিরা ছিল মাটির ওস্তাদ, আর মক্কাবাসী সে মাটিতে বড়জোর একটু আঁচড় কেটেছে।"
          },
          {
            "en": "A second reading digs deeper than the plough. At-Tabari's own gloss is istakhrajū al-arḍ, they drew the earth out, excavated and worked it. Ma'arif al-Qur'an spells out what that means: peoples skilled enough to raise underground water for their fields by excavation, and to dig out hidden minerals such as gold and silver and turn them to profit. The dispute is not idle. One picture is a farmer's furrow and the other a miner's shaft, and the Arabic athāra holds both the turning of soil and the stirring up of what lies beneath it.",
            "bn": "দ্বিতীয় ব্যাখ্যা লাঙলের চেয়েও গভীরে যায়। তাবারীর নিজের ব্যাখ্যা ইসতাখরাজূল আরদ: তারা মাটির ভেতর থেকে বের করে এনেছে, খুঁড়েছে, কাজে লাগিয়েছে। মাআরিফুল কুরআন খুলে বলে এর মানে কী। এরা এমন দক্ষ জাতি ছিল যে খনন করে মাটির নিচের পানি ক্ষেতে তুলতে পারত, আর সোনা-রুপার মতো লুকানো খনিজ খুঁড়ে বের করে লাভের কাজে লাগাত। মতভেদটা অকারণ নয়। একটা ছবি কৃষকের লাঙলের দাগ, অন্যটা খনিশ্রমিকের সুড়ঙ্গ। আর আরবি আছারা শব্দে দুটোই আছে: মাটি উল্টানো, আর নিচে যা লুকিয়ে আছে তা খুঁড়ে তোলা।"
          },
          {
            "en": "The next verb draws less argument. Wa-ʿamarūhā akthara mimmā ʿamarūhā: they built it up and settled it more than these have. As-Sa'di fills in the scene — palaces and workshops raised, trees planted, crops sown, rivers channelled across the land. Al-Muyassar has them build their mansions and dwell in them. At-Tabari even preserves the words of Ibn ʿAbbās, that they owned the earth and built it up. Whichever labour the verse is naming, its point is one and the same: these were builders, and all their building did not save them.",
            "bn": "পরের ক্রিয়াটা নিয়ে মতভেদ কম। ওয়া আমারূহা আকছারা মিম্মা আমারূহা: এরা যতটা আবাদ করেছে, তারা তার চেয়ে বেশি আবাদ করেছিল, বসতি গড়েছিল। সাদী দৃশ্যটা এঁকে দেন: প্রাসাদ আর কারখানা তোলা, গাছ লাগানো, ফসল বোনা, জমির বুক চিরে নদী বইয়ে নেওয়া। মুয়াসসারের বর্ণনায় তারা অট্টালিকা গড়ে তাতে বাস করত। তাবারী এমনকি ইবন আব্বাস (রাঃ)-এর কথাও সংরক্ষণ করেছেন: তারা জমির মালিক ছিল আর তা আবাদ করেছিল। আয়াত যে পরিশ্রমের কথাই বলুক, মূল কথা একটাই: এরা ছিল নির্মাতা, আর তাদের সব নির্মাণ মিলেও তাদের বাঁচাতে পারেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Even the Proof Came",
          "bn": "প্রমাণও পৌঁছেছিল"
        },
        "p": [
          {
            "en": "The sentence turns on a small, decisive clause: wa-jā'athum rusuluhum bil-bayyināt — and their messengers came to them with clear proofs. Al-Qurtubi reads al-bayyināt as the miracles the messengers brought, and adds a second possibility, that it means the rulings and commands they carried. Either way, the earlier nations were not destroyed in ignorance. The proof reached them. Ibn Kathir frames the whole verse around this: Allah is pointing His listeners toward the truthfulness of His messengers, a truthfulness confirmed by the very ruin of those who called them liars.",
            "bn": "পুরো বাক্যটা ঘোরে ছোট অথচ চূড়ান্ত একটি অংশকে ঘিরে: ওয়া জাআতহুম রুসুলুহুম বিল-বায়্যিনাত — আর তাদের কাছে তাদের রাসূলগণ স্পষ্ট প্রমাণ নিয়ে এসেছিলেন। কুরতুবী বায়্যিনাত বলতে বোঝেন রাসূলদের আনা মুজিজা। তিনি আরেকটি সম্ভাবনার কথাও বলেন: এর মানে তাঁদের বয়ে আনা বিধান ও হুকুম। যেভাবেই ধরা হোক, আগের জাতিরা না জেনে ধ্বংস হয়নি। প্রমাণ তাদের কাছে পৌঁছেছিল। ইবন কাসীর গোটা আয়াতটাই সাজান এ কথাকে ঘিরে: আল্লাহ শ্রোতাদের দৃষ্টি ফেরাচ্ছেন তাঁর রাসূলদের সত্যতার দিকে। যারা তাঁদের মিথ্যাবাদী বলেছিল, তাদের ধ্বংসই সেই সত্যতার প্রমাণ।"
          },
          {
            "en": "This closes the last door of excuse. A people cannot plead that no warner ever came, when the verse records that warners came with evidence plain enough to remove all doubt. Al-Qurtubi notes the response they gave, fa-kafarū wa-lam yu'minū, they disbelieved and would not believe. The strength was real, the building was real, and the messengers were real too. What was missing among them was not information. It was the willingness to bow to information once it had arrived and asked something of them.",
            "bn": "এতে অজুহাতের শেষ দরজাটাও বন্ধ হয়ে যায়। কোনো জাতি বলতে পারবে না যে তাদের কাছে কোনো সতর্ককারী আসেনি। আয়াত তো জানিয়েই দিচ্ছে, সতর্ককারীরা এসেছিলেন এমন প্রমাণ নিয়ে, যা সব সন্দেহ দূর করে দেয়। কুরতুবী তাদের জবাবটা ধরিয়ে দেন: ফা-কাফারূ ওয়া লাম ইউমিনূ, তারা কুফরি করল, ঈমান আনল না। শক্তি সত্য ছিল, নির্মাণ সত্য ছিল, রাসূলরাও সত্য ছিলেন। তাদের অভাব তথ্যের ছিল না। অভাব ছিল মেনে নেওয়ার ইচ্ছার: খবর এসে যখন তাদের কাছে কিছু দাবি করল, তখন তার সামনে মাথা নোয়াতে তারা রাজি হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Fault the Ruin",
          "bn": "ধ্বংসের দায় কার"
        },
        "p": [
          {
            "en": "Then comes the verse's great acquittal of God: fa-mā kāna Allāhu li-yaẓlimahum — Allah would never have wronged them. Al-Qurtubi explains it as destruction without sin, without a messenger sent, without a proof given; that, and only that, would have been injustice, and Allah does none of it. Al-Baghawi reads the wronging more precisely, as any shortchanging of their due, naqṣ ḥuqūqihim. The punishment that fell on them was not a cutting-short of their rights. It was the exact and earned answer to what their own hands had built up.",
            "bn": "এরপর আসে আয়াতের সেই মহান বাক্য, যা আল্লাহকে সব দায় থেকে মুক্ত ঘোষণা করে: ফা-মা কানাল্লাহু লি-ইয়াযলিমাহুম — আল্লাহ কখনোই তাদের ওপর জুলুম করার ছিলেন না। কুরতুবী ব্যাখ্যা করেন: গুনাহ ছাড়াই, রাসূল না পাঠিয়ে, প্রমাণ না দিয়ে ধ্বংস করা, কেবল সেটাই হতো জুলুম। আর আল্লাহ এর কিছুই করেন না। বাগাভী জুলুম শব্দটাকে আরও নির্দিষ্টভাবে বোঝেন: তাদের প্রাপ্য থেকে কিছু কমিয়ে দেওয়া, নাকস হুকূকিহিম। তাদের ওপর যে শাস্তি নেমেছিল, তাতে তাদের হক থেকে কিছুই কাটা হয়নি। সেটা ছিল তাদের নিজ হাতের কামাইয়ের ঠিক মাপমতো প্রতিফল।"
          },
          {
            "en": "The weight falls instead on the closing words: wa-lākin kānū anfusahum yaẓlimūn — but they were wronging themselves. Ibn Kathir names the self-wrong exactly: they denied the signs of Allah and mocked them, and so pulled the ruin down on their own heads. Al-Muyassar and al-Qurtubi both reduce it to two words, shirk and disobedience. The verse refuses the oldest complaint of the condemned, that heaven was unfair to them. The ledger was square. Every stroke of the loss had first been entered by the same hand that would later suffer it.",
            "bn": "ভার বরং গিয়ে পড়ে শেষ কথাগুলোর ওপর: ওয়া লাকিন কানূ আনফুসাহুম ইয়াযলিমূন — বরং তারা নিজেরাই নিজেদের ওপর জুলুম করছিল। এই নিজের ওপর জুলুম কী, ইবন কাসীর তা ঠিক ঠিক বলে দেন: তারা আল্লাহর নিদর্শন অস্বীকার করেছে, তা নিয়ে ঠাট্টা করেছে, আর এভাবে ধ্বংস নিজেদের মাথায় নিজেরাই টেনে এনেছে। মুয়াসসার আর কুরতুবী দুজনেই একে দুই কথায় বলেন: শিরক আর নাফরমানি। দণ্ডিতদের সবচেয়ে পুরনো নালিশ হলো, আসমান তাদের প্রতি অবিচার করেছে। আয়াত সেই নালিশ নাকচ করে দেয়। হিসাবে কোনো গরমিল ছিল না। ক্ষতির খাতায় প্রতিটি অঙ্ক আগে লিখেছিল সেই হাতই, পরে যাকে তার ফল ভোগ করতে হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Weep at the Ruins",
          "bn": "ধ্বংসস্তূপে কান্না"
        },
        "p": [
          {
            "en": "One sound narration brings the verse down onto the traveller's own feet. In Ṣaḥīḥ al-Bukhārī, Ibn ʿUmar reports that the Messenger of Allah ﷺ said, as he passed the ruined dwellings of Thamūd at al-Ḥijr, \"Do not enter the ruined dwellings of those who wronged themselves unless you are weeping, lest there befall you the like of what befell them.\" The closing phrase quotes the verse almost word for word, alladhīna ẓalamū anfusahum, those who wronged themselves. The Qur'an's lesson and the Prophet's ﷺ warning share one vocabulary.",
            "bn": "একটি সহীহ বর্ণনা আয়াতের কথাকে একেবারে পথিকের নিজের পথে এনে দাঁড় করায়। সহীহ বুখারীতে ইবন উমর (রাঃ) বর্ণনা করেন, সামূদের ধ্বংসপ্রাপ্ত আবাসভূমি হিজরের পাশ দিয়ে যাওয়ার সময় রাসূলুল্লাহ ﷺ বলেছিলেন, যারা নিজেদের ওপর জুলুম করেছে তাদের ধ্বংসপ্রাপ্ত ঘরে কেঁদে কেঁদে ছাড়া প্রবেশ কোরো না, নইলে তাদের যা হয়েছিল তেমন কিছু তোমাদেরও হতে পারে। শেষ কথাটা আয়াতেরই প্রায় হুবহু উদ্ধৃতি, আল্লাযীনা যালামূ আনফুসাহুম, যারা নিজেদের ওপর জুলুম করেছে। কুরআনের শিক্ষা আর নবী ﷺ-এর সতর্কবাণী কথা বলে একই ভাষায়।"
          },
          {
            "en": "The hadith, recorded by al-Bukhārī in his Ṣaḥīḥ, settles how a believer is to stand among such sites. Not as a sightseer and not as a boaster, but as a man who sees in them his own possible end. The ruin is not a monument to someone else's bad luck. It is a mirror held up to anyone strong, prosperous and busy enough to assume the warning must be meant for other people. The right posture at the ruins is tears for one's own soul, not a trophy taken home.",
            "bn": "ইমাম বুখারী তাঁর সহীহ গ্রন্থে এ হাদিস এনেছেন। এমন জায়গায় একজন মুমিন কীভাবে দাঁড়াবে, হাদিসটি তা ঠিক করে দেয়। দর্শনার্থী হয়ে নয়, বড়াই করতেও নয়, বরং এমন মানুষ হিসেবে, যে সেখানে নিজের সম্ভাব্য পরিণতি দেখতে পায়। ধ্বংসস্তূপ অন্য কারও দুর্ভাগ্যের স্মৃতিস্তম্ভ নয়। তা এক আয়না। যে কেউ নিজেকে যথেষ্ট শক্তিশালী, সচ্ছল আর ব্যস্ত ভেবে মনে করে, এ সতর্কবাণী বুঝি অন্যদের জন্য, আয়নাটা তার সামনেই ধরা। ধ্বংসস্তূপে মুমিনের আসল ভঙ্গি হলো নিজের জন্য চোখের পানি, ঘরে নিয়ে যাওয়ার মতো কোনো স্মারক নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Read It Against Yourself",
          "bn": "আয়াতটা নিজের দিকে ফিরিয়ে পড়ুন"
        },
        "p": [
          {
            "en": "A verse about destroyed nations must be handled with care, so let this be plain. The verse speaks only of what it names: particular peoples, named by the commentators as ʿĀd, Thamūd and their like, whom Allah ruined after they denied clear proof. It records a closed, just decree of God upon the dead. It licenses nothing against any living person or community. Nobody may read it as permission to despise, harm or expel a people today, nor to treat present-day loss as evidence of someone's guilt. That reading turns the verse inside out.",
            "bn": "ধ্বংস হয়ে যাওয়া জাতিদের নিয়ে আয়াত সাবধানে পড়তে হয়, তাই কথাটা সাফ বলে রাখি। আয়াত যা বলে, কেবল সেটুকুই বলে: নির্দিষ্ট কিছু জাতি, তাফসীরকারেরা যাদের নাম বলেন আদ, সামূদ আর তাদের মতো অন্যরা। স্পষ্ট প্রমাণ অস্বীকার করার পর আল্লাহ তাদের ধ্বংস করেছেন। এটা মৃতদের ব্যাপারে আল্লাহর এক চূড়ান্ত ও ন্যায্য ফয়সালার খবর। আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কিছুরই ছাড়পত্র দেয় না। আজ কোনো জাতিকে ঘৃণা করা, ক্ষতি করা বা তাড়িয়ে দেওয়ার অনুমতি হিসেবে কেউ একে পড়তে পারে না। আজকের কোনো বিপদকে কারও অপরাধের প্রমাণ বানানোও চলে না। এমন পাঠ আয়াতের অর্থটাকেই উল্টে দেয়।"
          },
          {
            "en": "The verse's own aim is inward, and the commentators keep it there. As-Sa'di says whoever looks at these traces finds only perished nations and desolate homes, a warning standing before the warning to come. Ma'arif al-Qur'an ends by asking the reader to ponder whether those peoples were wronged from above, or wronged themselves by piling up the causes of their own ruin. The honest traveller does not leave the ruins thinking about the dead. He leaves thinking about the proof that has reached him, and whether he himself is answering it.",
            "bn": "আয়াতের আসল লক্ষ্য মানুষের ভেতরের দিকে, আর তাফসীরকারেরাও লক্ষ্যটা সেখানেই রাখেন। সাদী বলেন, যে এই চিহ্নগুলোর দিকে তাকায়, সে কেবল নিশ্চিহ্ন জাতি আর জনশূন্য ঘরবাড়িই দেখে। সামনে যে সতর্কবার্তা আসছে, তার আগে এ যেন আরেক সতর্কবার্তা। মাআরিফুল কুরআন শেষে পাঠককে ভাবতে বলে: ওই জাতিদের ওপর কি ওপর থেকে জুলুম করা হয়েছিল, নাকি নিজেদের ধ্বংসের কারণ জমিয়ে জমিয়ে তারা নিজেরাই নিজেদের ওপর জুলুম করেছিল? সৎ পথিক ধ্বংসস্তূপ থেকে ফেরার সময় মৃতদের কথা ভাবে না। সে ভাবে তার কাছে যে প্রমাণ পৌঁছেছে তার কথা, আর সে নিজে তাতে সাড়া দিচ্ছে কি না।"
          }
        ]
      }
    ]
  },
  "30:10": {
    "sections": [
      {
        "h": {
          "en": "What Became of the Builders",
          "bn": "সেই নির্মাতাদের কী হলো"
        },
        "p": [
          {
            "en": "Thumma kana 'aqibata lladhina asa'u s-su'a: then the end of those who did evil was the worst. The sentence carries on from the verse before. In 30:9 the listener was told to travel and see the 'aqiba, the end, of earlier peoples who ploughed the earth, built on it and received messengers with clear proofs. That verse described their strength and said that Allah did not wrong them, but it left the end itself without a name. This verse takes up the same word, 'aqiba, and names it.",
            "bn": "সুম্মা কানা আকিবাতাল্লাযীনা আসাউস সূআ: তারপর যারা মন্দ করেছিল, তাদের পরিণাম হলো সবচেয়ে মন্দ। কথাটা আগের আয়াতেরই জের। ৩০:৯ আয়াতে শ্রোতাকে বলা হয়েছিল পৃথিবীতে ঘুরে আগের জাতিগুলোর আকিবা, অর্থাৎ শেষ পরিণতি, দেখে আসতে। তারা জমি চষেছিল, দালান তুলেছিল, স্পষ্ট প্রমাণ নিয়ে রাসূলও এসেছিলেন তাদের কাছে। আয়াতটি তাদের শক্তির কথা বলেছে, বলেছে আল্লাহ তাদের উপর জুলুম করেননি। কিন্তু পরিণতিটা কী, তার নাম নেয়নি। এ আয়াত সেই আকিবা শব্দটিই আবার তুলে আনে, আর এবার নামটা বলে দেয়।"
          },
          {
            "en": "At-Tabari joins the two verses in his paraphrase. Then, he says, the last of the affair of those among them who disbelieved, the ones who turned over the earth and built on it, whose messengers came to them with clear proofs and who called those messengers liars, was as-su'a; by that they did evil in what they did. So the evil he has in view here is first of all what they did with the proof once it reached them. The reflection on 30:9 covers their building and their ruins; here the subject is where it all led.",
            "bn": "তাবারী তাঁর ভাষ্যে দুই আয়াতকে এক সুতোয় গাঁথেন। তিনি বলেন, এরা সেই লোকেরাই, যারা জমি উল্টেছিল, আবাদ করেছিল, যাদের কাছে রাসূলগণ স্পষ্ট প্রমাণ নিয়ে এসেছিলেন। তাদের মধ্যে যারা কুফরি করল আর রাসূলদের মিথ্যাবাদী বলল, তারা এ কাজ দিয়েই মন্দ করল, আর তাদের ব্যাপারটার শেষ হলো আস-সূআ। অর্থাৎ তাঁর চোখে এখানকার মন্দ কাজটা সবার আগে এই: প্রমাণ হাতে পেয়ে তারা তার সঙ্গে কী আচরণ করল। তাদের দালানকোঠা আর ধ্বংসাবশেষের কথা ৩০:৯ আয়াতের আলোচনায় আছে। এখানে কথা শুধু এটুকু নিয়ে: সবকিছু শেষে কোথায় গিয়ে ঠেকল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Used Only Once",
          "bn": "যে শব্দ এসেছে একবারই"
        },
        "p": [
          {
            "en": "The word for that end is as-su'a, and this is the only verse of the Qur'an where it appears. Al-Qurtubi explains how it is built. It is the fu'la form from su', evil, the feminine of al-aswa', and it means what is ugliest, just as al-husna is the feminine of al-ahsan, the best. The word therefore ranks as well as describes. The verse does not stop at saying that their end was bad. It says that what they came to was the worst.",
            "bn": "সেই পরিণামের নাম আস-সূআ। গোটা কুরআনে শব্দটি এসেছে শুধু এই আয়াতেই। কুরতুবী এর গড়ন বুঝিয়ে দেন। সূ, অর্থাৎ মন্দ, থেকে এটি ফু'লা ছাঁচের শব্দ, আল-আসওয়া শব্দের স্ত্রীবাচক রূপ, অর্থ সবচেয়ে কদর্য। ঠিক যেমন আল-হুসনা হলো আল-আহসান, অর্থাৎ সবচেয়ে উত্তম, শব্দের স্ত্রীবাচক রূপ। শব্দটি তাই শুধু বর্ণনা দেয় না, মাত্রাও জানিয়ে দেয়। তাদের পরিণাম খারাপ ছিল, আয়াত এটুকু বলে থামে না। বলে, তারা যেখানে পৌঁছাল তা সবচেয়ে খারাপ।"
          },
          {
            "en": "Its opposite is far better known. Al-husna, the best, is what 10:26 promises to those who did good, and 53:31 sets two kinds of people side by side: those who did evil, repaid for what they did, and those who did good, repaid with the best. Here the evildoers meet a noun cut to the same pattern. Al-Qurtubi writes that as-su'a is a name of Jahannam as al-husna is a name of the Garden, and al-Baghawi records the same as something that has been said. The reflections on 10:26 and 53:31 follow the brighter word.",
            "bn": "এর বিপরীত শব্দটি অনেক বেশি চেনা। যারা ভালো করেছে, ১০:২৬ আয়াতে তাদের জন্য আল-হুসনার ওয়াদা আছে, যা সবচেয়ে উত্তম। আর ৫৩:৩১ আয়াত দুই রকম মানুষকে পাশাপাশি দাঁড় করায়: যারা মন্দ করেছে তারা পাবে নিজেদের কাজের প্রতিফল, আর যারা ভালো করেছে তারা পাবে আল-হুসনা। এখানে মন্দকারীদের সামনে এল একই ছাঁচের আরেকটি শব্দ। কুরতুবী লেখেন, আল-হুসনা যেমন জান্নাতের নাম, আস-সূআ তেমনি জাহান্নামের নাম। বাগাভীও কথাটা এনেছেন, তবে 'বলা হয়' বলে। উজ্জ্বল শব্দটির আলোচনা আছে ১০:২৬ ও ৫৩:৩১ আয়াতের পাতায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Fire, Said the Early Voices",
          "bn": "প্রথম যুগের কথায় তা আগুন"
        },
        "p": [
          {
            "en": "What is this worst end? The first answer makes it a punishment. At-Tabari spreads it over two abodes: in this world, ruin and destruction; in the Hereafter, the Fire, which they do not leave. He then gives two early voices. From Ibn 'Abbas (RA): those who disbelieved, their recompense is the punishment. From Qatada: those who associated partners with Allah have as-su'a, that is, the Fire. Al-Qurtubi also reports the Fire from Ibn 'Abbas (RA), and he explains asa'u, they did evil, as they associated partners.",
            "bn": "সবচেয়ে মন্দ এই পরিণামটা কী? প্রথম উত্তর: শাস্তি। তাবারী তা দেখান দুই জগতে। দুনিয়ায় সর্বনাশ আর ধ্বংস, আখিরাতে আগুন, যেখান থেকে তারা বের হবে না। এরপর তিনি প্রথম যুগের দুজনের কথা আনেন। ইবন আব্বাস (রাঃ) বলেন, যারা কুফরি করেছে, তাদের প্রতিফল আযাব। কাতাদা বলেন, যারা শিরক করেছে তাদের জন্য আস-সূআ, অর্থাৎ আগুন। কুরতুবীও ইবন আব্বাস (রাঃ) থেকে আগুনের কথাই আনেন। আর আসাউ, 'তারা মন্দ করেছে', কথাটির অর্থ তিনি করেন: তারা শিরক করেছে।"
          },
          {
            "en": "On this reading the words that follow give the reason. An kadhdhabu is taken as li-an kadhdhabu, because they denied; al-Qurtubi credits that to al-Kisa'i, and al-Baghawi gives it as well. At-Tabari says it in full: the worst was theirs because in the world they had denied the signs of Allah. Al-Muyassar follows the same line. The end of the people of evil, the tyrants and the disbelievers, was the worst and ugliest of ends, because they denied Allah and mocked His signs. The order is simple: first the denial, then the end it earned.",
            "bn": "এ পাঠে আয়াতের পরের কথাগুলো কারণ জানায়। আন কায্যাবূ মানে লিআন কায্যাবূ, 'কারণ তারা মিথ্যা বলেছিল'। কুরতুবী ব্যাখ্যাটি আনেন কিসাঈর নামে, বাগাভীও এটি দেন। তাবারী পুরোটা খুলে বলেন: সবচেয়ে মন্দ পরিণাম তাদের হলো, কারণ দুনিয়ায় তারা আল্লাহর নিদর্শনকে মিথ্যা বলেছিল। মুয়াসসার একই পথে হাঁটে। সীমালঙ্ঘনকারী ও কাফির এই মন্দ লোকদের পরিণাম হলো সবচেয়ে খারাপ ও কদর্য, কারণ তারা আল্লাহকে অস্বীকার করেছে আর তাঁর আয়াত নিয়ে উপহাস করেছে। ক্রমটা সোজা: আগে অস্বীকার, তারপর তার পাওনা পরিণাম।"
          },
          {
            "en": "Ibn Kathir credits this construction to at-Tabari, who carried it from Ibn 'Abbas (RA) and Qatada, and he adds that Ibn Abi Hatim relates it from both of them and from ad-Dahhak ibn Muzahim. Then he gives his own leaning: wa-huwa z-zahir, wa-llahu a'lam, it is the apparent meaning, and Allah knows best. That is a preference, worded with reserve by someone who has just set another reading in front of the reader and has not thrown it away. The other reading deserves a hearing too, because it changes what a reader would be afraid of.",
            "bn": "ইবন কাসীর জানান, বাক্যের এই বিন্যাস তাবারীর, যা তিনি এনেছেন ইবন আব্বাস (রাঃ) ও কাতাদা থেকে। ইবন আবী হাতিমও এটি বর্ণনা করেছেন ওই দুজন থেকে, সঙ্গে দাহহাক ইবন মুযাহিম থেকেও। এরপর ইবন কাসীর নিজের ঝোঁক জানান: ওয়া হুওয়ায যাহির, ওয়াল্লাহু আ'লাম, এটাই বাহ্যত স্পষ্ট অর্থ, আর আল্লাহই ভালো জানেন। তিনি একটিকে এগিয়ে রাখলেন, তবে সংযত ভাষায়। কারণ একটু আগেই তিনি পাঠকের সামনে আরেকটি পাঠ রেখেছেন, আর সেটিকে ফেলে দেননি। সেই পাঠও মন দিয়ে শোনা দরকার। কোন জিনিসকে ভয় করতে হবে, পাঠকের কাছে তা সেখানে বদলে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Or the Denial Was the End",
          "bn": "নাকি অস্বীকারটাই পরিণাম"
        },
        "p": [
          {
            "en": "The second reading moves the end closer. In it as-su'a is what they did: they did the worst of evil. The end they came to is then the thing named next, that they denied the signs of Allah. Ibn Kathir opens his comment with this reading. Al-Qurtubi allows it too: then denial was the end of those who did evil. Al-Baghawi records a view close to it, in which as-su'a is explained by the words after it, and he spells out the sense: those evil deeds carried them to the point of denying.",
            "bn": "দ্বিতীয় পাঠ পরিণামকে অনেক কাছে নিয়ে আসে। এ পাঠে আস-সূআ হলো তাদের করা কাজ: তারা জঘন্যতম মন্দ করেছিল। তাহলে তাদের পরিণাম কী? ঠিক পরেই যা বলা হলো, সেটাই: তারা আল্লাহর নিদর্শনকে মিথ্যা বলল। ইবন কাসীর তাঁর আলোচনা শুরুই করেন এ পাঠ দিয়ে। কুরতুবীও এর সুযোগ রাখেন: যারা মন্দ করেছিল, অস্বীকারই হলো তাদের পরিণাম। বাগাভী এর কাছাকাছি একটি মত আনেন, যেখানে আস-সূআর ব্যাখ্যা হলো তার পরের কথাগুলো। অর্থটাও তিনি খুলে বলেন: ওই মন্দ কাজগুলোই তাদের অস্বীকার পর্যন্ত টেনে নিয়ে গেছে।"
          },
          {
            "en": "Ibn Kathir sets three verses beside it. In 6:110 Allah turns their hearts and their eyes away, as they did not believe in it the first time, and leaves them wandering blindly in their transgression. In 61:5, when they swerved, Allah made their hearts swerve. In 5:49, if they turn away, then know that Allah wills to strike them for some of their sins. In each one a person's turning away is answered, and in the first two the answer falls on the heart itself. The reflection on 5:49 takes up the last of the three.",
            "bn": "এর পাশে ইবন কাসীর তিনটি আয়াত রাখেন। ৬:১১০ আয়াতে আল্লাহ তাদের অন্তর ও দৃষ্টি ঘুরিয়ে দেন, যেহেতু প্রথমবার তারা এতে ঈমান আনেনি, আর অবাধ্যতার ভেতর তাদের ছেড়ে দেন দিশাহারা ঘুরতে। ৬১:৫ আয়াতে তারা যখন বেঁকে গেল, আল্লাহ তাদের অন্তর বাঁকা করে দিলেন। ৫:৪৯ আয়াতে আছে, তারা মুখ ফিরিয়ে নিলে জেনে রাখুন, আল্লাহ তাদের কিছু গুনাহের কারণে তাদের বিপদে ফেলতে চান। প্রতিটি আয়াতেই মুখ ফেরানোর একটা জবাব আছে। প্রথম দুটিতে সেই জবাব এসে পড়ে খোদ অন্তরের উপর। শেষ আয়াতটির কথা আছে ৫:৪৯ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Evil Opening Another",
          "bn": "এক মন্দ থেকে আরেক মন্দ"
        },
        "p": [
          {
            "en": "As-Sa'di's note is short, and it holds both ends of the matter. He glosses as-su'a as the evil, hideous condition, and says that this became something that called them, da'iyan lahum, to deny the signs of Allah and mock them. This, he writes, is a punishment for their evil and their sins. Then he goes a step further: that mockery and denial become in their turn a cause of the greatest of punishments.",
            "bn": "সা'দীর কথা অল্প, কিন্তু বিষয়টার দুই মাথাই তাতে ধরা আছে। আস-সূআর অর্থ তিনি করেন মন্দ, কদর্য অবস্থা। তিনি বলেন, এই অবস্থাই তাদের ডেকে নিয়ে গেল, দাইয়ান লাহুম, আল্লাহর নিদর্শনকে মিথ্যা বলার দিকে, তা নিয়ে উপহাস করার দিকে। তাঁর কথায়, এ হলো তাদের মন্দ আচরণ আর গুনাহের শাস্তি। এরপর তিনি আরেক ধাপ এগোন: সেই উপহাস আর অস্বীকার আবার হয়ে দাঁড়ায় সবচেয়ে বড় শাস্তির কারণ।"
          },
          {
            "en": "Read slowly, that is a chain of three links. People do evil. The state they have settled into calls them to treat the truth as a lie and a joke. That denial then brings on the worst of punishments. The middle link is both a penalty for what came before it and a cause of what comes after it. Seen this way, the two readings of the verse need not shut each other out, since one looks at the last link and the other at the middle one. That joining is this article's own, drawn from as-Sa'di's words; he does not mention the disagreement himself.",
            "bn": "ধীরে পড়লে এটা একটা শিকল, তাতে তিনটি কড়া। মানুষ মন্দ কাজ করে। যে অবস্থায় সে থিতু হয়, সেই অবস্থাই তাকে ডাকে সত্যকে মিথ্যা আর তামাশা বানাতে। তারপর সেই অস্বীকার ডেকে আনে সবচেয়ে কঠিন শাস্তি। মাঝের কড়াটা একই সঙ্গে আগের কাজের সাজা, আবার পরেরটার কারণ। এভাবে দেখলে আয়াতের দুই পাঠের একটি অন্যটিকে বাতিল করবেই, এমন নয়। একটির চোখ শেষ কড়ায়, অন্যটির চোখ মাঝেরটায়। দুই পাঠকে এভাবে মেলানোটা এই লেখার নিজের, সা'দীর কথা ধরে করা। তিনি নিজে মতভেদের কথাটা তোলেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "The First Swerve Was Theirs",
          "bn": "আগে বেঁকেছিল তারাই"
        },
        "p": [
          {
            "en": "If denial can itself be a punishment, a fair question follows: were they pushed into it? The verse before has already answered. Allah would never have wronged them, but they were wronging themselves (30:9). As-Sa'di, commenting on 61:5, one of the verses Ibn Kathir cites, says how. They turned from the truth by their own intent, and Allah made their hearts swerve as a penalty for the swerving they had chosen for themselves and been content with. They are the ones, he says, who closed the door of guidance on themselves after they had come to know it.",
            "bn": "অস্বীকার যদি নিজেই শাস্তি হতে পারে, তাহলে একটা ন্যায্য প্রশ্ন ওঠে: তাদের কি ঠেলে দেওয়া হয়েছিল? উত্তর আগের আয়াতেই আছে। আল্লাহ তাদের উপর জুলুম করার নন, তারাই নিজেদের উপর জুলুম করছিল (৩০:৯)। ইবন কাসীরের আনা আয়াতগুলোর একটি ৬১:৫। তার ব্যাখ্যায় সা'দী দেখান কথাটা কীভাবে খাটে। তারা নিজের ইচ্ছায় সত্য থেকে সরে গিয়েছিল। যে বাঁকা পথ তারা নিজেরা বেছে নিয়েছিল আর তাতেই খুশি ছিল, তারই সাজা হিসেবে আল্লাহ তাদের অন্তর বাঁকা করে দিলেন। তিনি বলেন, হেদায়েতকে চেনার পর তারাই নিজেদের উপর তার দরজা বন্ধ করেছিল।"
          },
          {
            "en": "On 6:110 as-Sa'di speaks of a door and a road. The door was opened for them and they did not go in; the road was made clear to them and they did not take it; so if they were afterwards denied the help to believe, that suited their condition. He counts it as part of Allah's justice and wisdom. In both comments the order never changes: the call comes first, then the refusal, then the turning of the heart. And of the people in 61:5 he says that they had no aim of being guided. He is not describing someone who seeks the way and is refused it.",
            "bn": "৬:১১০ আয়াতের ব্যাখ্যায় সা'দী বলেন এক দরজা আর এক পথের কথা। তাদের জন্য দরজা খোলা হয়েছিল, তারা ঢোকেনি। পথ স্পষ্ট করে দেওয়া হয়েছিল, তারা সে পথে চলেনি। এরপর যদি ঈমানের তাওফীক থেকে তারা বঞ্চিত হয়, সেটা তাদের অবস্থার সঙ্গেই মানানসই। তিনি একে আল্লাহর ইনসাফ ও হিকমতের অংশ বলেন। দুই ব্যাখ্যাতেই ক্রমটা এক: আগে ডাক, তারপর ফিরিয়ে দেওয়া, তারপর অন্তর ঘুরে যাওয়া। আর ৬১:৫ আয়াতের লোকদের সম্পর্কে তিনি বলেন, হেদায়েত পাওয়ার কোনো ইচ্ছাই তাদের ছিল না। যে মানুষ পথ খোঁজে অথচ তাকে ফিরিয়ে দেওয়া হয়, তিনি তেমন কারও কথা বলছেন না।"
          },
          {
            "en": "The surah returns to this near its close. In 30:58 the disbelievers meet a sign by telling those who bring it that they are only people of falsehood, and 30:59 follows: thus does Allah seal the hearts of those who do not know. At-Tabari explains that such people do not know the reality of the lessons and clear signs brought to them, and so grasp no proof from Allah. As-Sa'di says of these hearts that they see truth as falsehood and falsehood as truth. A sign laughed at for long enough may stop looking like a sign at all.",
            "bn": "সূরার শেষ দিকে কথাটা আবার ফিরে আসে। ৩০:৫৮ আয়াতে কোনো নিদর্শন এলে কাফিররা তা যাঁরা আনেন তাঁদেরই বলে বসে, তোমরা তো শুধু বাতিলপন্থী। এরপর ৩০:৫৯ আয়াত: এভাবেই আল্লাহ তাদের অন্তরে মোহর মেরে দেন যারা জানে না। তাবারী বলেন, তাদের কাছে যে উপদেশ আর স্পষ্ট নিদর্শন আসে, তার আসল রূপ তারা জানে না। তাই আল্লাহর কোনো দলিলই তারা বোঝে না। এমন অন্তর সম্পর্কে সা'দী বলেন, তা সত্যকে দেখে মিথ্যা, আর মিথ্যাকে দেখে সত্য। নিদর্শন নিয়ে দীর্ঘদিন হাসতে থাকলে একসময় তাকে হয়তো আর নিদর্শন বলে চেনাই যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Signs They Laughed At",
          "bn": "কোন নিদর্শন নিয়ে তারা হাসত"
        },
        "p": [
          {
            "en": "Bi-ayati llah, the signs of Allah: the commentators fill the phrase differently. At-Tabari says that what they used to ridicule was the proofs of Allah, and that these are His prophets and His messengers. Al-Muyassar has the signs He sent down to His messengers. Al-Qurtubi lists three more answers. Al-Kalbi said Muhammad ﷺ and the Qur'an. Muqatil said the punishment, that it would come down on them. Ad-Dahhak said the miracles of Muhammad ﷺ. He places the three in a row and ranks none of them.",
            "bn": "বিআয়াতিল্লাহ, আল্লাহর নিদর্শন: কথাটার ভেতরে কী আছে, তাফসীরকারেরা তা নানাভাবে বলেন। তাবারীর মতে, তারা উপহাস করত আল্লাহর প্রমাণগুলো নিয়ে, আর সেই প্রমাণ হলেন তাঁর নবী ও রাসূলগণ। মুয়াসসার বলে, রাসূলদের উপর আল্লাহ যে আয়াত নাযিল করেছেন, সেগুলো। কুরতুবী আরও তিনটি উত্তর আনেন। কালবী বলেন, মুহাম্মাদ ﷺ ও কুরআন। মুকাতিল বলেন, তাদের উপর আযাব নেমে আসার কথাটা। দাহহাক বলেন, মুহাম্মাদ ﷺ-এর মুজিযা। কুরতুবী তিনটিকে পরপর রাখেন, কোনোটিকে এগিয়ে দেন না।"
          },
          {
            "en": "Two verbs close the verse, and their shapes differ. Kadhdhabu, they denied, states the act. Kanu biha yastahzi'un, they used to mock them, describes something they kept doing. Mockery also does a job for the denier that plain denial does not: it spares him from answering. The proof is not examined and found weak. It is made funny, and the talk moves on. These remarks are this article's own, resting on the wording of the verse; the commentaries read here do not make them.",
            "bn": "আয়াত শেষ হয় দুটি ক্রিয়া দিয়ে, আর দুটির গড়ন এক নয়। কায্যাবূ, তারা মিথ্যা বলল, কাজটা জানিয়ে দেয়। কানূ বিহা ইয়াস্তাহযিউন, তারা তা নিয়ে উপহাস করত, বলে এমন কিছুর কথা যা তারা করেই যেত। উপহাস অস্বীকারকারীকে বাড়তি একটা সুবিধাও দেয়: জবাব দেওয়ার দায় থেকে বাঁচিয়ে দেয়। প্রমাণ যাচাই করে দুর্বল পাওয়া গেছে, এমন নয়। তাকে হাসির জিনিস বানানো হলো, আর কথা অন্যদিকে চলে গেল। এ মন্তব্যগুলো এই লেখার নিজের, আয়াতের শব্দ থেকে নেওয়া; এখানে পড়া তাফসীরগুলোতে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Turning Back at the First Step",
          "bn": "প্রথম ধাপেই ফিরে আসা"
        },
        "p": [
          {
            "en": "None of the commentaries read here attaches a hadith to this verse or reports an occasion for its revelation. One thing needs saying plainly. The verse describes what the text describes: people who received clear proofs, denied them and mocked them, and the end they came to. It licenses nothing against any living person or community. It does not let a reader look at someone's sin and announce where it will end, or look at someone's doubt and decide which sin caused it. An honest question is not mockery, and how a living person's story ends is known to Allah.",
            "bn": "এখানে পড়া তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস জোড়ে না, নাযিল হওয়ার কোনো ঘটনাও জানায় না। একটা কথা সোজাসুজি বলা দরকার। আয়াতটি তাদেরই বর্ণনা দেয়, যাদের কাছে স্পষ্ট প্রমাণ এসেছিল, যারা তা অস্বীকার করেছিল, উপহাস করেছিল, আর বর্ণনা দেয় তাদের পরিণামের। কোনো জীবিত ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। কারও গুনাহ দেখে তার শেষ কোথায়, সে ঘোষণা দেওয়ার অধিকারও দেয় না। কারও সংশয় দেখে কোন গুনাহ থেকে তা এল, সে রায় দেওয়ারও নয়। সৎ প্রশ্ন উপহাস নয়। জীবিত মানুষের শেষটা কেমন হবে, তা আল্লাহই জানেন।"
          },
          {
            "en": "Turned toward oneself, the verse is a warning about direction. On the second reading a wrong is not only an entry to be counted; it is also going somewhere. The surah keeps the way back in view: people are made to taste some of what they have done, la'allahum yarji'un, so that they may return (30:41). And 4:110 promises that whoever does evil or wrongs himself, then seeks Allah's forgiveness, will find Allah forgiving and merciful. The word for evil there, su', shares its root with as-su'a. The reflection on 83:14 tells how a heart is covered over, and how it is polished again.",
            "bn": "নিজের দিকে ফেরালে আয়াতটি সতর্ক করে দেয়, আমি কোন দিকে চলেছি। দ্বিতীয় পাঠে গুনাহ শুধু খাতায় লেখা একটা হিসাব নয়, তার একটা গন্তব্যও আছে। ফেরার পথটাও সূরা চোখের সামনে রাখে। মানুষকে তার কাজের কিছুটা স্বাদ দেওয়া হয়, লাআল্লাহুম ইয়ারজিঊন, যাতে তারা ফিরে আসে (৩০:৪১)। আর ৪:১১০ আয়াতের ওয়াদা: যে মন্দ কাজ করে বা নিজের উপর জুলুম করে, তারপর আল্লাহর কাছে মাফ চায়, সে আল্লাহকে পাবে ক্ষমাশীল ও দয়ালু। সেখানে মন্দ বোঝাতে এসেছে সূ শব্দটি, আস-সূআ যে মূল থেকে, সে-ও সেখান থেকেই। অন্তর কীভাবে ঢেকে যায় আর কীভাবে আবার ঝকঝকে হয়, সে কথা আছে ৮৩:১৪ আয়াতের আলোচনায়।"
          },
          {
            "en": "So there are two things to watch. One is the deed itself, to be left while leaving it is still easy. The other is the tone in which I speak of what Allah has said: the joke that passes in company, the smile at a command I have not managed to keep. Someone who falls short and still lowers his head before the verse has kept hold of something precious. The next verse tells where every road leads: Allah begins creation, then He repeats it, then to Him you will be returned (30:11).",
            "bn": "তাই খেয়াল রাখার জিনিস দুটি। একটি হলো গুনাহটা নিজে, ছাড়া যতদিন সহজ আছে ততদিনের মধ্যেই তা ছেড়ে দেওয়া। অন্যটি আল্লাহর কথা নিয়ে আমার কথা বলার সুর: আড্ডায় চলে যাওয়া সেই ঠাট্টা, কিংবা যে হুকুম মানতে পারিনি তা শুনে ঠোঁটের কোণের সেই হাসি। যে মানুষ ত্রুটি করে, তবু আয়াতের সামনে মাথা নিচু রাখে, সে দামি একটা জিনিস ধরে রেখেছে। সব পথ শেষে কোথায় যায়, পরের আয়াত তা জানিয়ে দেয়: আল্লাহ সৃষ্টির সূচনা করেন, তারপর তা আবার করবেন, তারপর তাঁরই কাছে তোমাদের ফিরিয়ে নেওয়া হবে (৩০:১১)।"
          }
        ]
      }
    ]
  },
  "30:12": {
    "sections": [
      {
        "h": {
          "en": "Five Words After the Return",
          "bn": "ফিরে যাওয়ার পরের পাঁচ শব্দ"
        },
        "p": [
          {
            "en": "Wa yawma taqumu as-sa'atu yublisu al-mujrimun: and on the Day the Hour is established, the criminals will be struck dumb with despair. Five Arabic words, placed straight after 30:11, where Allah begins creation, then repeats it, and then to Him you are returned. Ibn Kathir's abridged commentary reads the two together: as He made creation the first time, He is able to repeat it, and on the Day of Resurrection each person is repaid for his deeds. Then, he says, Allah speaks of this Day.",
            "bn": "ওয়া ইয়াওমা তাকূমুস সা'আতু ইউবলিসুল মুজরিমূন: আর যেদিন ক্বিয়ামত কায়েম হবে, সেদিন অপরাধীরা হতাশায় বোবা হয়ে যাবে। আরবিতে মাত্র পাঁচটি শব্দ। আয়াতটি বসেছে ঠিক ৩০:১১ আয়াতের পরে, যেখানে বলা হয়েছে, আল্লাহ সৃষ্টির সূচনা করেন, তারপর তা আবার করবেন, তারপর তাঁর কাছেই তোমাদের ফিরিয়ে নেওয়া হবে। ইবন কাসীরের সংক্ষিপ্ত তাফসীর দুটিকে একসঙ্গে পড়ে। প্রথমবার যেমন সৃষ্টি করেছেন, তেমনি আবার করতেও তিনি সক্ষম, আর ক্বিয়ামতের দিন প্রত্যেকে নিজের আমলের প্রতিদান পাবে। এরপর, তিনি বলেন, আল্লাহ এই দিনের কথা বলছেন।"
          },
          {
            "en": "At-Tabari fills in what the Hour brings. It is the Hour in which Allah judges between His creatures, raises the dead from their graves and gathers them to the place where they stand for the reckoning. As-Sa'di puts it from the people's side: they stand for the Lord of the worlds, and they come to the Resurrection seeing it with their own eyes. The verb taqumu means stands or is established. At-Tabari glosses it simply as comes; as-Sa'di carries it over to the people, who are the ones standing.",
            "bn": "ক্বিয়ামত কী নিয়ে আসে, তাবারী তা খুলে বলেন। এ সেই মুহূর্ত, যখন আল্লাহ তাঁর সৃষ্টির মধ্যে ফয়সালা করবেন, মৃতদের কবর থেকে উঠাবেন, আর হিসাবের জন্য দাঁড়ানোর জায়গায় তাদের একত্র করবেন। সা'দী বলেন মানুষের দিক থেকে। মানুষ দাঁড়াবে জগতসমূহের রবের সামনে, আর ক্বিয়ামতের কাছে পৌঁছাবে নিজের চোখে তা দেখতে দেখতে। তাকূমু ক্রিয়ার অর্থ দাঁড়ানো বা কায়েম হওয়া। তাবারী একে সহজভাবে বলেন আসা। সা'দী ক্রিয়াটিকে নিয়ে যান মানুষের দিকে: দাঁড়াবে তারাই।"
          },
          {
            "en": "The opening phrase wa yawma taqumu as-sa'atu returns twice more in this surah. In 30:14 it introduces the parting of people into two companies, and in 30:55 it introduces the criminals swearing that they stayed no more than an hour. Both of those verses have their own articles. This verse comes first and says the least: before any oath, before any sorting, the first thing told about the criminals is that they fall into despair.",
            "bn": "শুরুর বাক্যাংশ ওয়া ইয়াওমা তাকূমুস সা'আহ এই সূরায় আরও দুবার ফিরে আসে। ৩০:১৪ আয়াতে তা মানুষের দুই দলে ভাগ হয়ে যাওয়ার সূচনা করে। ৩০:৫৫ আয়াতে তা নিয়ে আসে অপরাধীদের কসম, যে তারা এক মুহূর্তের বেশি থাকেনি। ওই দুই আয়াত নিয়ে আলাদা প্রবন্ধ আছে। এ আয়াত আসে সবার আগে, আর বলে সবচেয়ে কম। কসমের আগে, ভাগাভাগির আগে, অপরাধীদের সম্পর্কে প্রথম খবর হলো: তারা হতাশায় ডুবে যাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Early Readers Heard",
          "bn": "প্রথম যুগের ব্যাখ্যায় শব্দটি"
        },
        "p": [
          {
            "en": "Ibn Kathir collects three early glosses on yublisu in a single line. Ibn 'Abbas (RA) said: the criminals despair. Mujahid said: the criminals are exposed, and in another report from him, the criminals are grief-stricken. Al-Baghawi keeps Mujahid's first word, they are exposed. At-Tabari gives the second with its chains of narrators, through Ibn Abi Najih from Mujahid: yublisu means yakta'ibu, he is overcome with grief.",
            "bn": "ইউবলিসু শব্দের তিনটি প্রাচীন ব্যাখ্যা ইবন কাসীর এক লাইনে জড়ো করেন। ইবন আব্বাস (রাঃ) বলেছেন: অপরাধীরা নিরাশ হবে। মুজাহিদ বলেছেন: অপরাধীরা লাঞ্ছিত হবে, তাদের মুখোশ খুলে যাবে। তাঁর কাছ থেকে আরেক বর্ণনায় আছে: অপরাধীরা দুঃখে ভেঙে পড়বে। বাগাভী মুজাহিদের প্রথম কথাটিই রাখেন, তারা লাঞ্ছিত হবে। তাবারী দ্বিতীয়টি আনেন বর্ণনাকারীদের সূত্রসহ, ইবন আবী নাজীহের মাধ্যমে মুজাহিদ থেকে: ইউবলিসু মানে ইয়াকতাইবু, দুঃখে কাতর হয়ে পড়া।"
          },
          {
            "en": "Qatada appears twice, with two different emphases. Al-Baghawi reports from Qatada and al-Kalbi that the idolaters despair of every good. At-Tabari's report from Qatada adds only a location to the verse: yublisu al-mujrimun, that is, in the Fire. Ibn Zayd, also in at-Tabari, defines the word through what has happened to the man: al-mublis is the one upon whom evil has descended; when a man ablasa, a calamity has come down on him. Here the despair is not only a feeling but the mark of a blow already landed.",
            "bn": "কাতাদার নাম আসে দুবার, দুই ভিন্ন জোর দিয়ে। বাগাভী কাতাদা ও কালবী থেকে বর্ণনা করেন: মুশরিকরা সব রকম কল্যাণ থেকে নিরাশ হয়ে যাবে। তাবারীর বর্ণনায় কাতাদা আয়াতের সঙ্গে শুধু একটা জায়গার নাম জুড়ে দেন: ইউবলিসুল মুজরিমূন, অর্থাৎ জাহান্নামে। ইবন যায়দও তাবারীর কাছে আছেন। তিনি শব্দটা বোঝান মানুষটার উপর কী ঘটেছে তা দিয়ে। মুবলিস সেই লোক, যার উপর অমঙ্গল নেমে এসেছে। কেউ যখন আবলাসা হয়, বুঝতে হবে তার উপর বিপদ নেমেছে। এখানে হতাশা কেবল মনের অবস্থা নয়, পড়ে যাওয়া আঘাতের দাগও।"
          },
          {
            "en": "At-Tabari's own paraphrase holds several of these together. Yublisu, he says, means that those who associated partners with Allah, and earned in the world evil deeds of every kind, despair; they are grief-stricken and they regret. He then adds that the people of interpretation said much the same, before listing the reports above. Despair, grief and regret in a single sentence: hope ending, the weight of that ending, and the backward look at what caused it.",
            "bn": "তাবারীর নিজের ব্যাখ্যায় এগুলোর কয়েকটি একসঙ্গে ধরা আছে। তিনি বলেন, ইউবলিসু মানে যারা আল্লাহর সঙ্গে শরীক করেছে আর দুনিয়ায় সব রকম মন্দ আমল কামিয়েছে, তারা নিরাশ হবে, দুঃখে কাতর হবে, অনুতাপে পুড়বে। তারপর তিনি জানান, তাফসীরবিদরাও প্রায় এ কথাই বলেছেন, আর ওপরের বর্ণনাগুলো একে একে আনেন। এক বাক্যে হতাশা, শোক আর অনুতাপ। আশা ফুরিয়ে যাওয়া, সেই ফুরোনোর ভার, আর যে কারণে ফুরোল তার দিকে পেছন ফিরে তাকানো।"
          }
        ]
      },
      {
        "h": {
          "en": "Silent, With the Case Gone",
          "bn": "মুখ বন্ধ, যুক্তিও শেষ"
        },
        "p": [
          {
            "en": "Al-Qurtubi turns to the language. The well-known sense, he writes, is that ablasa ar-rajul is said of a man who falls silent and whose argument is cut off, with no hope left of having any; close to it is to be bewildered. He cites the rajaz couplet of al-'Ajjaj, which at-Tabari also quotes: O my companion, do you recognise a trace worn down? He said: yes, I recognise it, and ablasa. The speaker knows the place, says so, and then the word the commentators are explaining takes over.",
            "bn": "কুরতুবী যান ভাষার দিকে। তিনি লেখেন, প্রচলিত অর্থে আবলাসার রাজুলু বলা হয় সেই লোককে, যে চুপ হয়ে গেছে, যার যুক্তি কেটে গেছে, আর কোনো যুক্তি খুঁজে পাওয়ার আশাও যার নেই। এর কাছাকাছি অর্থ হতবুদ্ধি হয়ে যাওয়া। তিনি কবি আজ্জাজের রাজায ছন্দের দুই পঙক্তি উদ্ধৃত করেন, যা তাবারীও এনেছেন: হে সাথী, ক্ষয়ে যাওয়া এই চিহ্নটা কি চেনো? সে বলল, হ্যাঁ, চিনি। তারপর সে আবলাসা হলো। বক্তা জায়গাটা চেনে, মুখে স্বীকারও করে, তারপর যে শব্দটির ব্যাখ্যা চলছে সেটিই তার অবস্থা হয়ে দাঁড়ায়।"
          },
          {
            "en": "Two grammarians quoted inside the tafsirs say it more sharply. Az-Zajjaj, in al-Qurtubi: the mublis is the man who is silent, cut off in his argument, despairing of ever finding his way to it. Al-Farra', in al-Baghawi: their speech and their argument are cut off. The Muyassar, in its plain style, joins both sides of the word: on that Day the criminals despair of being saved from the punishment, bewilderment seizes them, and their argument is cut off.",
            "bn": "তাফসীরের ভেতরে উদ্ধৃত দুই ব্যাকরণবিদ কথাটা আরও ধারালো করে বলেন। কুরতুবীতে যাজ্জাজ বলেন: মুবলিস সেই, যে চুপ, যার যুক্তি কেটে গেছে, আর সে যুক্তির নাগাল কোনোদিন পাওয়ার আশাও যে ছেড়ে দিয়েছে। বাগাভীতে ফাররা বলেন: তাদের কথা আর যুক্তি দুটোই বন্ধ হয়ে যায়। মুয়াসসার তার সহজ ভাষায় শব্দের দুই দিক একসঙ্গে এনেছে: সেদিন অপরাধীরা শাস্তি থেকে রেহাই পাওয়ার আশা হারাবে, দিশেহারা হয়ে পড়বে, আর তাদের যুক্তি কেটে যাবে।"
          },
          {
            "en": "Al-Qurtubi also records a reading by Abu 'Abd ar-Rahman as-Sulami, yublasu, with a fatha on the lam, which reads the verb in the passive form. The plain reading stays yublisu. Either way the word has an inside and an outside: despair within, silence without. Read after 30:10, where those who did evil denied Allah's signs and mocked them, the contrast is plain. Mockery was their reply then; on this Day there is no reply at all.",
            "bn": "কুরতুবী আবু আব্দির রহমান সুলামীর একটি কিরাআতও উল্লেখ করেন: ইউবলাসু, লাম অক্ষরে যবর দিয়ে, যাতে ক্রিয়াটি কর্মবাচ্যের রূপে পড়া হয়। প্রচলিত পাঠ ইউবলিসুই থাকে। যেভাবেই পড়া হোক, শব্দটির একটা ভেতর আছে, একটা বাইরেও আছে। ভেতরে হতাশা, বাইরে নীরবতা। ৩০:১০ আয়াতের পরে পড়লে তফাতটা চোখে পড়ে। সেখানে যারা মন্দ কাজ করত, তারা আল্লাহর নিদর্শনকে মিথ্যা বলেছিল, সেগুলো নিয়ে ঠাট্টা করেছিল। তখন ঠাট্টাই ছিল তাদের জবাব। এদিন কোনো জবাবই নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Is Iblis Named From This?",
          "bn": "ইবলীস নামের উৎস কি এটাই?"
        },
        "p": [
          {
            "en": "The verb yublisu shares its letters, b-l-s, with the name Iblis, and al-Qurtubi records that the link has been drawn. Some grammarians, he writes, claimed that Iblis is derived from this word, and that he ablasa because his argument was cut off. On that view the name would describe him: he who was left without a case before his Lord, and despaired. It is a tempting reading, because it ties a verse about the criminals' silence to the figure the Qur'an shows refusing to prostrate when the angels did, in 2:34.",
            "bn": "ইউবলিসু ক্রিয়ার অক্ষরগুলো, ব-ল-স, ইবলীস নামেও আছে। কুরতুবী জানান, এ দুটির মধ্যে সম্পর্ক টানা হয়েছে। তিনি লেখেন, কোনো কোনো ব্যাকরণবিদের দাবি, ইবলীস নামটি এই শব্দ থেকেই এসেছে। তার যুক্তি কেটে গিয়েছিল বলেই সে আবলাসা হয়েছিল। এ মত মানলে নামটাই তার পরিচয় বলে দেয়: রবের সামনে যার কোনো যুক্তি অবশিষ্ট ছিল না, আর যে নিরাশ হয়ে গিয়েছিল। ব্যাখ্যাটা টানে, কারণ এতে অপরাধীদের নীরবতা নিয়ে এই আয়াত জুড়ে যায় সেই সত্তার সঙ্গে, যে ২:৩৪ আয়াতে ফেরেশতারা সিজদা করার সময় সিজদা করতে অস্বীকার করেছিল।"
          },
          {
            "en": "Al-Qurtubi then gives an-Nahhas's objection. Had it been as that grammarian said, the name would have had to be declinable, and in the Qur'an it is not declined. A fully declinable noun takes nunation, the -an or -in ending; Iblis never does. In 2:34 it is illa Iblisa, and in 26:95 junudu Iblisa, a genitive that still ends in a single fatha. That is the whole of an-Nahhas's argument: a name derived from the Arabic verb would have been declined, and this one is not.",
            "bn": "এরপর কুরতুবী আনেন নাহহাসের আপত্তি। ওই ব্যাকরণবিদের কথা ঠিক হলে নামটি পূর্ণ বিভক্তিযুক্ত, অর্থাৎ মুনসারিফ হওয়ার কথা ছিল। অথচ কুরআনে নামটি মুনসারিফ নয়। পূর্ণ বিভক্তির বিশেষ্যে তানবীন আসে, শেষে -আন বা -ইন। ইবলীস নামে তা কখনো আসে না। ২:৩৪ আয়াতে আছে ইল্লা ইবলীসা, আর ২৬:৯৫ আয়াতে জুনূদু ইবলীসা। দ্বিতীয়টি সম্বন্ধপদ, তবু শেষে কেবল একটি যবর। নাহহাসের পুরো যুক্তি এটুকুই: আরবি ক্রিয়া থেকে নাম তৈরি হলে তা মুনসারিফ হতো, অথচ এ নাম মুনসারিফ নয়।"
          },
          {
            "en": "Al-Qurtubi sets the claim and the objection side by side and does not rule between them in this passage, and neither will this article. It is a question about the origin of a name, not about faith, and nothing in the verse depends on it. Whatever the name's history, the meaning of yublisu is settled by the glosses already seen: despair, silence, a case that has run out. If the link holds, the criminals on that Day are shown in his condition; if it does not, the verse loses nothing.",
            "bn": "কুরতুবী দাবি আর আপত্তি পাশাপাশি রাখেন, এ অংশে কোনোটির পক্ষে রায় দেন না। এ প্রবন্ধও দেবে না। প্রশ্নটা একটা নামের উৎস নিয়ে, ঈমান নিয়ে নয়, আর আয়াতের অর্থ এর উপর নির্ভর করে না। নামের ইতিহাস যা-ই হোক, ইউবলিসুর অর্থ আগের ব্যাখ্যাগুলোতেই স্থির: হতাশা, নীরবতা, ফুরিয়ে যাওয়া যুক্তি। সম্পর্কটা টিকলে সেদিনের অপরাধীদের দেখা যায় তারই অবস্থায়। না টিকলেও আয়াতের কিছুই হারায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom Al-Mujrimun Covers",
          "bn": "আল-মুজরিমূন কাদের বোঝায়"
        },
        "p": [
          {
            "en": "The commentators define al-mujrimun from the verses around it. At-Tabari names them as those who associated partners with Allah and earned in the world evil deeds of every kind. Al-Baghawi's report from Qatada and al-Kalbi simply puts al-mushrikun, the idolaters, in the word's place. As-Sa'di explains ijram itself: the sins they sent ahead to that Day, of disbelief, associating partners and disobedience. The very next verse, 30:13, speaks of their partners failing to intercede, which is why shirk stands at the front of every definition.",
            "bn": "আশপাশের আয়াত দেখেই তাফসীরকারেরা আল-মুজরিমূন শব্দের অর্থ ঠিক করেন। তাবারীর কাছে তারা সেই লোক, যারা আল্লাহর সঙ্গে শরীক করেছে আর দুনিয়ায় সব রকম মন্দ আমল কামিয়েছে। কাতাদা ও কালবী থেকে বাগাভীর বর্ণনায় শব্দটির জায়গায় সরাসরি বসেছে আল-মুশরিকূন, অর্থাৎ মুশরিকরা। সা'দী ইজরাম শব্দটাই ব্যাখ্যা করেন: সেই সব গুনাহ, যা তারা ওই দিনের জন্য আগে পাঠিয়েছিল, কুফর, শিরক আর নাফরমানি। ঠিক পরের আয়াত ৩০:১৩ বলে, তাদের শরীকরা তাদের জন্য সুপারিশ করবে না। এ কারণেই প্রতিটি সংজ্ঞায় শিরক সবার সামনে।"
          },
          {
            "en": "As-Sa'di's list is wider, since it names disobedience alongside disbelief, but his condition narrows it again. They despaired, he says, because they sent forward the causes of punishment and did not mix them with anything from the causes of reward. The person the verse describes is not anyone who has ever sinned. It is the person whose account, when it is opened, holds nothing else. The three commentators differ in how they phrase the group, not in where its centre lies.",
            "bn": "সা'দীর তালিকা একটু চওড়া, কারণ কুফরের পাশে তিনি নাফরমানির কথাও বলেন। তবে তাঁর শর্ত তালিকাটাকে আবার সরু করে দেয়। তিনি বলেন, তারা নিরাশ হয়েছিল কারণ শাস্তির কারণগুলোই তারা আগে পাঠিয়েছিল, আর তার সঙ্গে সওয়াবের কোনো কারণ একটুও মেশায়নি। আয়াত যার ছবি আঁকে, সে এমন কেউ নয় যে জীবনে কখনো গুনাহ করেছে। সে সেই লোক, যার হিসাবের খাতা খুললে আর কিছুই পাওয়া যায় না। তিনজন তাফসীরকারের তফাত দলটাকে কোন ভাষায় বলছেন তাতে, দলের কেন্দ্র কোথায় তাতে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Despaired, and Bankrupt",
          "bn": "নিরাশ, আর নিঃস্ব"
        },
        "p": [
          {
            "en": "As-Sa'di closes his comment with three verbs in a row: ayisu wa ablasu wa aflasu. They despaired, they fell silent in despair, and they went bankrupt. Ablasa and aflasa differ by a single letter, and the pairing makes the point audible: the one who has run out of argument has also run out of credit. A bankrupt man is not short of words because he is shy. He is short of them because there is nothing in his hand to point to.",
            "bn": "সা'দী তাঁর ব্যাখ্যা শেষ করেন পরপর তিনটি ক্রিয়া দিয়ে: আয়িসূ ওয়া আবলাসূ ওয়া আফলাসূ। তারা নিরাশ হলো, হতাশায় চুপ হয়ে গেল, আর দেউলিয়া হয়ে গেল। আরবিতে আবলাসা আর আফলাসা শব্দে তফাত মাত্র একটি অক্ষরের। দুটিকে পাশাপাশি রাখায় কথাটা কানেও ধরা পড়ে: যুক্তি যার ফুরিয়েছে, তার পুঁজিও ফুরিয়েছে। দেউলিয়া মানুষ লাজুক বলে চুপ থাকে না। চুপ থাকে, কারণ দেখানোর মতো কিছুই তার হাতে নেই।"
          },
          {
            "en": "He adds one more loss: what they used to invent strayed away from them, namely the benefit they expected from their partners and their belief that those partners would intercede for them. That is where 30:13 takes up the thread, and 30:55 later shows the criminals swearing that they stayed no more than an hour. The hope they had placed in something other than Allah has simply gone missing.",
            "bn": "তিনি আরও একটি হারানোর কথা যোগ করেন: যা তারা মনগড়া বানিয়েছিল, তা তাদের কাছ থেকে হারিয়ে গেল। মানে শরীকদের কাছ থেকে উপকারের যে আশা, আর তারা সুপারিশ করবে বলে যে বিশ্বাস। ঠিক এখান থেকেই ৩০:১৩ আয়াত সুতো ধরে। পরে ৩০:৫৫ আয়াত দেখায়, অপরাধীরা কসম খেয়ে বলছে, তারা এক মুহূর্তের বেশি থাকেনি। আল্লাহ ছাড়া অন্য কিছুর উপর যে আশা তারা রেখেছিল, তা স্রেফ উধাও হয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Word Elsewhere",
          "bn": "অন্য আয়াতে একই শব্দ"
        },
        "p": [
          {
            "en": "The participle mublisun, in despair, appears in other verses of punishment. In 6:44 a people forgot what they were reminded of, were given the doors of everything, and were seized suddenly while rejoicing, and then they were mublisun. In 23:77 a door of severe punishment is opened on them, and at once they are mublisun within it. 43:75 uses it of those whose punishment is never lightened.",
            "bn": "মুবলিসূন, অর্থাৎ হতাশ, এই কর্তৃবাচক রূপটি শাস্তির আরও কয়েকটি আয়াতে এসেছে। ৬:৪৪ আয়াতে এক জাতি তাদের দেওয়া উপদেশ ভুলে গেল, তাদের জন্য সবকিছুর দরজা খুলে দেওয়া হলো, আর তারা যখন আনন্দে মেতে উঠল, হঠাৎ তাদের পাকড়াও করা হলো। তখন তারা মুবলিসূন। ২৩:৭৭ আয়াতে তাদের সামনে কঠিন শাস্তির দরজা খোলা হয়, আর সঙ্গে সঙ্গে তারা তাতে মুবলিসূন। ৪৩:৭৫ আয়াতে শব্দটি এসেছে তাদের বেলায়, যাদের শাস্তি কখনো হালকা হয় না।"
          },
          {
            "en": "This surah uses the same word once more, and in a different key. In 30:48 the rain reaches people and they rejoice, though, as 30:49 says, they had been mublisin before it came down. 30:50 then points to the earth revived after its death and says that He who does this will give life to the dead. Worldly despair can end in rain. The despair of 30:12 comes after that promise has been fulfilled, and no rain follows it.",
            "bn": "এই সূরা শব্দটা আরেকবার ব্যবহার করেছে, ভিন্ন সুরে। ৩০:৪৮ আয়াতে বৃষ্টি মানুষের কাছে পৌঁছায়, আর তারা খুশি হয়ে ওঠে। অথচ ৩০:৪৯ আয়াত বলে, বৃষ্টি নামার আগে তারা ছিল মুবলিসীন। এরপর ৩০:৫০ আয়াত দেখায়, মৃত মাটি আবার জীবিত হচ্ছে, আর বলে, যিনি এ কাজ করেন তিনিই মৃতদের জীবিত করবেন। দুনিয়ার হতাশার শেষে বৃষ্টি আসতে পারে। ৩০:১২ আয়াতের হতাশা আসে সেই প্রতিশ্রুতি পূরণ হওয়ার পরে, আর তার পরে কোনো বৃষ্টি নেই।"
          },
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith to it, and none is brought here. That absence is a finding, not a gap to be filled with a weaker report. What the commentaries offer instead is the chain of early glosses, from Ibn 'Abbas (RA) to Ibn Zayd, and the usage of the Arabs in a line of verse. That is enough to see the shape of the word.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এখানেও কোনো হাদীস আনা হয়নি। এই না-থাকাটাও একটা তথ্য। দুর্বল কোনো বর্ণনা দিয়ে সেই ফাঁক ভরানোর দরকার নেই। তার বদলে তাফসীরগুলো দেয় ইবন আব্বাস (রাঃ) থেকে ইবন যায়দ পর্যন্ত প্রাচীন ব্যাখ্যার ধারা, আর এক পঙক্তি কবিতায় আরবদের ভাষার ব্যবহার। শব্দটির চেহারা বুঝতে সেটুকুই যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "No Name on the List",
          "bn": "তালিকায় কারও নাম নেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: the state of the criminals when the Hour is established. It names no living person among them, and it licenses nothing against any living person or community. The commentators define the group by what it sent ahead and by its trust in false partners, and only Allah sees an account whole. Whoever uses this verse to call a neighbour, a rival or a people al-mujrimun claims a knowledge the verse keeps for that Day.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে কেবল ততটুকু, যতটুকু তার শব্দে আছে: ক্বিয়ামত কায়েম হওয়ার সময় অপরাধীদের অবস্থা। তাদের মধ্যে কোনো জীবিত মানুষের নাম এতে নেই। কোনো জীবিত ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতিও এ আয়াত দেয় না। তাফসীরকারেরা দলটিকে চিনিয়েছেন তারা কী আগে পাঠিয়েছে আর মিথ্যা শরীকদের উপর কতটা ভরসা করেছে তা দিয়ে। কারও হিসাবের পুরো খাতা দেখেন কেবল আল্লাহ। কেউ যদি এ আয়াত দিয়ে প্রতিবেশী, প্রতিদ্বন্দ্বী বা কোনো জাতিকে আল-মুজরিমূন বলে, তবে সে এমন জ্ঞানের দাবি করল, যা আয়াত রেখে দিয়েছে সেই দিনের জন্য।"
          },
          {
            "en": "Ibn 'Abbas (RA) explained yublisu with ya's, despair, and the Qur'an uses that same word elsewhere as a warning to the living. In 12:87 Ya'qub (AS) tells his sons not to despair of relief from Allah, for none despairs of it except the disbelieving people. In 39:53, with a different verb, those who have wronged themselves are told not to lose hope in Allah's mercy, for Allah forgives all sins. The despair of 30:12 belongs to a Day when accounts are closed. In this life, despair of Allah is itself forbidden.",
            "bn": "ইবন আব্বাস (রাঃ) ইউবলিসু শব্দটি বুঝিয়েছেন ইয়া'স দিয়ে, যার মানে নিরাশা। কুরআন অন্য জায়গায় সেই শব্দই ব্যবহার করেছে জীবিত মানুষকে সাবধান করতে। ১২:৮৭ আয়াতে ইয়াকূব (আঃ) ছেলেদের বলেন, আল্লাহর রহমত থেকে নিরাশ হয়ো না, কাফির সম্প্রদায় ছাড়া কেউ তা থেকে নিরাশ হয় না। ৩৯:৫৩ আয়াতে ভিন্ন এক ক্রিয়ায় বলা হয়েছে, যারা নিজেদের উপর বাড়াবাড়ি করেছে তারা যেন আল্লাহর রহমত থেকে আশা না হারায়, কারণ আল্লাহ সব গুনাহ মাফ করেন। ৩০:১২ আয়াতের হতাশা সেই দিনের, যেদিন হিসাবের খাতা বন্ধ। এ জীবনে আল্লাহর রহমত থেকে নিরাশ হওয়াই নিষেধ।"
          },
          {
            "en": "So the reader who is frightened by this verse is not yet its subject, as long as turning back is still possible. To borrow as-Sa'di's terms, the people who fall silent are those who mixed no cause of reward into what they sent ahead. The answer is not to argue better on that Day. It is to send something ahead now that can be pointed to: a repentance, a prayer, a wrong put right, so that the account is never only one thing.",
            "bn": "তাই যে পাঠক এ আয়াত পড়ে ভয় পান, ফেরার সুযোগ যতক্ষণ আছে, ততক্ষণ তিনি এর বিষয় নন। সা'দীর ভাষা ধার করে বলা যায়, যারা চুপ হয়ে যাবে, তারা আগে পাঠানো আমলে সওয়াবের কোনো কারণ মেশায়নি। সমাধান সেদিন ভালো যুক্তি দেওয়া নয়। সমাধান হলো এখনই এমন কিছু আগে পাঠানো, যা দেখানো যায়: একটা তওবা, একটা নামাজ, শুধরে দেওয়া একটা অন্যায়। যাতে হিসাবের খাতায় কেবল একটা জিনিসই না থাকে।"
          }
        ]
      }
    ]
  },
  "30:14": {
    "sections": [
      {
        "h": {
          "en": "A Day Announced Twice",
          "bn": "দুবার ঘোষিত এক দিন"
        },
        "p": [
          {
            "en": "The verse is five Arabic words: wa-yawma taqumu al-sa'atu yawma'idhin yatafarraqun, and the Day the Hour is established, that Day they will be separated. Its first three words have just been heard. Verse 30:12 opened with the same words and gave the criminals' despair, and 30:13 added that their partners would not intercede for them and that they would disown those partners. Surah ar-Rum uses the opening a third time at 30:55. Here the Day is announced, then named once more with yawma'idhin, that Day, before the verb arrives.",
            "bn": "আয়াতটি আরবিতে মাত্র পাঁচ শব্দের: ওয়া ইয়াওমা তাকূমুস সাআতু ইয়াওমাইযিন ইয়াতাফাররাকূন। অর্থ: যেদিন কিয়ামত কায়েম হবে, সেদিন তারা আলাদা হয়ে যাবে। প্রথম তিনটি শব্দ পাঠক একটু আগেই শুনেছেন। ৩০:১২ আয়াত ঠিক এ শব্দগুলো দিয়েই শুরু হয়ে অপরাধীদের হতাশার কথা বলেছে। ৩০:১৩ আয়াত যোগ করেছে, তাদের শরীকেরা তাদের জন্য সুপারিশ করবে না, আর তারা নিজেরাই সেই শরীকদের অস্বীকার করবে। সূরা আর-রূম এ শুরুটা তৃতীয়বার ব্যবহার করে ৩০:৫৫ আয়াতে। এখানে দিনটির ঘোষণা আসে, তারপর ক্রিয়াপদের আগেই ইয়াওমাইযিন, অর্থাৎ সেদিন, বলে দিনটিকে আরেকবার নাম ধরে ডাকা হয়।"
          },
          {
            "en": "Ibn Kathir's abridged English commentary sets out the two verses that come first. On the despair of 30:12, Ibn 'Abbas (RA) said the sinners will be filled with despair; Mujahid said they will be exposed, and in another report, that they will grieve. On 30:13 he explains that the gods they worshipped besides Allah will not intercede for them, and he speaks of rejection and betrayal arriving at the very moment the worshippers most need them. So the passage first shows one bond breaking, between worshipper and worshipped. Then the Day is announced again, and the verb now speaks of people parting.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর আগের দুটি আয়াতের ব্যাখ্যা দেয়। ৩০:১২ আয়াতের হতাশা প্রসঙ্গে ইবন আব্বাস (রাঃ) বলেছেন, গুনাহগারেরা নিরাশায় ডুবে যাবে। মুজাহিদ বলেছেন, তাদের মুখোশ খুলে যাবে। আরেক বর্ণনায় তিনি বলেছেন, তারা দুঃখে ভেঙে পড়বে। ৩০:১৩ আয়াত প্রসঙ্গে ইবন কাসীর ব্যাখ্যা করেন, আল্লাহকে বাদ দিয়ে তারা যাদের ইবাদত করত, সেই উপাস্যরা তাদের জন্য সুপারিশ করবে না। উপাসকদের যখন ওদের সবচেয়ে বেশি দরকার, ঠিক তখনই আসবে অস্বীকার আর বিশ্বাসঘাতকতা। তাই এ অংশে প্রথমে একটা বাঁধন ছিঁড়তে দেখা যায়, উপাসক আর উপাস্যের বাঁধন। তারপর দিনটির ঘোষণা আবার আসে, আর এবার ক্রিয়াপদ বলে মানুষের আলাদা হয়ে যাওয়ার কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Parted, and Told Apart",
          "bn": "আলাদা হওয়া, চিহ্নিত হওয়া"
        },
        "p": [
          {
            "en": "The verb has no named subject. The Arabic carries only the plural they, and the commentators supply it in almost the same words. Al-Qurtubi says it means the believers from the disbelievers. Al-Baghawi writes that the people of the Garden are distinguished from the people of the Fire. The Muyassar, which treats 30:14 and 30:15 together, says the people of faith and the people of disbelief part, and that the believers in Allah and His Messenger who do righteous deeds are in the Garden, honoured, gladdened and given bliss.",
            "bn": "ক্রিয়াপদের কর্তার নাম আয়াতে নেই। আরবিতে আছে শুধু বহুবচনের 'তারা'। তাফসীরকারেরা প্রায় একই ভাষায় সেই শূন্যস্থান পূরণ করেন। কুরতুবী বলেন, এর অর্থ মুমিনেরা কাফিরদের থেকে আলাদা হবে। বাগাভী লেখেন, জান্নাতবাসীরা জাহান্নামবাসীদের থেকে চিহ্নিত হয়ে আলাদা হবে। মুয়াসসার ৩০:১৪ ও ৩০:১৫ আয়াত একসঙ্গে ব্যাখ্যা করে। সেখানে বলা হয়েছে, ঈমানদার আর কুফরের লোকেরা ভাগ হয়ে যাবে। আল্লাহ ও তাঁর রসূলের প্রতি ঈমান এনে যারা নেক আমল করেছে, তারা থাকবে জান্নাতে, সম্মানে, আনন্দে আর নিয়ামতের মধ্যে।"
          },
          {
            "en": "The verb yatafarraqun comes from the root f-r-q, the root of parting. Look at the words the commentators chose to gloss it. As-Sa'di and the Muyassar use yaftariqu, they go apart. Al-Baghawi uses yatamayyazu, they are distinguished, the word for sorting one thing out from another. At-Tabari, as the next section shows, ends with Allah distinguishing the wicked from the good. Taken together, the glosses show two sides of one event: people move away from each other, and in moving they are told apart.",
            "bn": "ইয়াতাফাররাকূন ক্রিয়াটি এসেছে ফা-রা-কাফ ধাতু থেকে, যার মূল অর্থ আলাদা হওয়া। লক্ষ করুন, এর ব্যাখ্যায় তাফসীরকারেরা কোন শব্দ বেছে নিয়েছেন। সা'দী ও মুয়াসসার লিখেছেন ইয়াফতারিকু, অর্থাৎ তারা আলাদা হয়ে যায়। বাগাভী লিখেছেন ইয়াতামাইয়াযু, অর্থাৎ তারা চিহ্নিত হয়। এ শব্দ দিয়ে এক জিনিসকে আরেক জিনিস থেকে বেছে আলাদা করা বোঝায়। তাবারী, পরের অংশে যেমন দেখা যাবে, শেষ করেন আল্লাহর অপবিত্রকে পবিত্র থেকে পৃথক করার কথায়। সব মিলিয়ে একই ঘটনার দুটি দিক ধরা পড়ে। মানুষ একে অন্যের থেকে দূরে সরে যায়, আর সরতে সরতেই তাদের পরিচয় স্পষ্ট হয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Gathered First, Then Divided",
          "bn": "আগে সমাবেশ, তারপর ভাগ"
        },
        "p": [
          {
            "en": "At-Tabari begins with the Hour itself and describes it as the Hour on which creation is gathered to Allah. Only then does he explain the verb: on that Day the people of faith in Allah and the people of disbelief in Him separate. The order matters. Everyone is first brought together in one place, before one Lord, and the parting comes out of that gathering. The verse just before the passage, 30:11, had ended with then to Him you will be returned, so the return is complete before anyone is sent in either direction.",
            "bn": "তাবারী শুরু করেন কিয়ামত দিয়েই। তাঁর ভাষায়, এ সেই সময়, যখন সমস্ত সৃষ্টিকে আল্লাহর কাছে একত্র করা হবে। এরপরই তিনি ক্রিয়াপদটি খোলেন: সেদিন আল্লাহর প্রতি ঈমানদারেরা আর তাঁকে অস্বীকারকারীরা আলাদা হয়ে যাবে। এ ক্রমটা গুরুত্বপূর্ণ। আগে সবাইকে একই জায়গায়, একই রবের সামনে জড়ো করা হয়, আর সেই সমাবেশ থেকেই বিচ্ছেদ শুরু হয়। এ অংশের ঠিক আগের আয়াত ৩০:১১ শেষ হয়েছে এই কথায়: অতঃপর তাঁর দিকেই তোমাদের ফিরিয়ে নেওয়া হবে। অর্থাৎ কাউকে কোনো দিকে পাঠানোর আগেই সবার ফিরে আসা পূর্ণ হয়ে যায়।"
          },
          {
            "en": "Then at-Tabari draws the two roads. The people of faith are taken to the right, to the Garden; the people of disbelief are taken to the left, to the Fire. His verb is passive, yu'khadhu bihim, they are taken, and on that Day nobody chooses a direction any longer. He closes the sentence with fa-hunalika yamizu Allahu al-khabitha min al-tayyib: and there Allah distinguishes the wicked from the good. The phrase stays close to the Qur'an's own wording at 8:37, li-yamiza Allahu al-khabitha min al-tayyib.",
            "bn": "তারপর তাবারী দুটি পথের ছবি আঁকেন। ঈমানদারদের নিয়ে যাওয়া হবে ডান দিকে, জান্নাতের পথে। আর কুফরের লোকদের নিয়ে যাওয়া হবে বাম দিকে, জাহান্নামের পথে। তাঁর ক্রিয়াপদটি কর্মবাচ্যে: ইউ'খাযু বিহিম, তাদের নিয়ে যাওয়া হবে। সেদিন আর কেউ নিজের দিক বেছে নেয় না। বাক্যটি তিনি শেষ করেন এভাবে: ফাহুনালিকা ইয়ামীযুল্লাহুল খাবীসা মিনাত তাইয়িব, আর সেখানেই আল্লাহ অপবিত্রকে পবিত্র থেকে পৃথক করেন। কথাটি কুরআনের নিজের ভাষার খুব কাছাকাছি। ৮:৩৭ আয়াতে আছে: লিয়ামীযাল্লাহুল খাবীসা মিনাত তাইয়িব।"
          }
        ]
      },
      {
        "h": {
          "en": "A Parting Sworn to Last",
          "bn": "শপথ করে বলা চিরবিচ্ছেদ"
        },
        "p": [
          {
            "en": "At-Tabari then brings an early explanation with its chain: Bishr, from Yazid, from Sa'id, from Qatada, who said of this verse: firqatun wallahi la ijtima'a ba'daha, a separation, by Allah, after which there is no coming together. Qatada puts an oath into his explanation, and the oath carries the weight he felt in the word: this is not a parting like the ones people know. He does not say who goes where. He says only that whatever is divided on that Day will never be joined again.",
            "bn": "এরপর তাবারী সনদসহ একটি প্রাচীন ব্যাখ্যা আনেন। বিশর বর্ণনা করেছেন ইয়াযীদ থেকে, তিনি সাঈদ থেকে, তিনি কাতাদা থেকে। কাতাদা এ আয়াত সম্পর্কে বলেছেন: ফিরকাতুন ওয়াল্লাহি লা ইজতিমাআ বা'দাহা। আল্লাহর কসম, এমন বিচ্ছেদ, যার পরে আর মিলন নেই। আয়াতের ব্যাখ্যা দিতে গিয়ে কাতাদা কসম খাচ্ছেন। এ কসমেই বোঝা যায়, শব্দটির ভার তিনি কতটা অনুভব করেছিলেন: মানুষ যেসব বিচ্ছেদ চেনে, এটা তেমন নয়। কে কোথায় যাবে, তা তিনি বলেন না। শুধু বলেন, সেদিন যা ভাগ হবে, তা আর কখনো জোড়া লাগবে না।"
          },
          {
            "en": "Ibn Kathir quotes Qatada in the same words, it is, by Allah, the separation after which there is no reunion, and then explains it with a picture. When this one is raised to 'Illiyyin and that one is lowered to asfal al-safilin, the lowest of the low, fa-dhaka akhiru al-'ahdi baynahuma: that is the last of what was between the two. His words are singular, this one and that one, and so they describe two particular people who had something between them. The English abridgement renders the clause: that is the last they will ever see of one another.",
            "bn": "ইবন কাসীরও কাতাদার কথা একই ভাষায় উদ্ধৃত করেন: আল্লাহর কসম, এ সেই বিচ্ছেদ, যার পরে আর মিলন নেই। তারপর একটি ছবি দিয়ে কথাটা বুঝিয়ে দেন। একজনকে যখন ইল্লিয়্যীনে তুলে নেওয়া হবে, আর আরেকজনকে নামিয়ে দেওয়া হবে আসফালা সাফিলীনে, সবচেয়ে নিচের স্তরে, তখন ফাযাকা আখিরুল আহদি বাইনাহুমা। অর্থাৎ দুজনের মধ্যে যা কিছু ছিল, সেখানেই তার শেষ। তাঁর শব্দগুলো একবচনের: এই একজন, ওই একজন। তাই ছবিটা এমন দুজন মানুষের, যাদের মধ্যে একসময় কোনো সম্পর্ক ছিল। সংক্ষিপ্ত ইংরেজি সংস্করণ বাক্যটির অনুবাদ করেছে এভাবে: এরপর তারা আর কখনো একে অন্যকে দেখবে না।"
          },
          {
            "en": "Al-Baghawi adds a third voice. After his own gloss he reports Muqatil: they separate after the reckoning, to the Garden and to the Fire, fa-la yajtami'una abadan, and they will never come together again. Muqatil adds a moment that the others leave open: the parting follows the account. The three reports agree on the one thing the verse leaves for its reader to feel. None of the commentaries cited here softens the finality; none suggests that the two parties meet again.",
            "bn": "বাগাভী তৃতীয় একটি কণ্ঠ যোগ করেন। নিজের ব্যাখ্যার পর তিনি মুকাতিলের কথা আনেন: হিসাবের পর তারা আলাদা হয়ে যাবে, কেউ জান্নাতের দিকে, কেউ জাহান্নামের দিকে। ফালা ইয়াজতামিঊনা আবাদা, আর কখনো তারা একত্র হবে না। অন্যরা যে সময়টা খোলা রেখেছেন, মুকাতিল তা নির্দিষ্ট করে দেন: বিচ্ছেদ আসবে হিসাবের পরে। আয়াত যে কথাটা পাঠকের অনুভবের জন্য রেখে দেয়, তিনটি বর্ণনাই তাতে একমত। এখানে উদ্ধৃত তাফসীরগুলোর কোনোটিই এ চূড়ান্ততাকে নরম করে না। কোনোটিই বলে না যে দুই দল আবার কখনো মিলবে।"
          }
        ]
      },
      {
        "h": {
          "en": "As Their Deeds Went Apart",
          "bn": "আমল যেমন আলাদা পথে গিয়েছিল"
        },
        "p": [
          {
            "en": "As-Sa'di gives the verse a single sentence: on that Day the people of good and the people of evil part, kama iftaraqat a'maluhum fi al-dunya, just as their deeds parted in the world. The sentence is short, but it moves the separation backwards in time. What happens on the Day of the Hour is not a new division brought in from outside. It is the end, made visible, of a division that had already happened in what people did, day after day, while they still lived side by side.",
            "bn": "সা'দী আয়াতটির ব্যাখ্যা দেন একটি মাত্র বাক্যে: সেদিন ভালো আর মন্দের লোকেরা আলাদা হয়ে যাবে, কামাফতারাকাত আ'মালুহুম ফিদ দুনিয়া, যেমন দুনিয়াতে তাদের আমল আলাদা হয়ে গিয়েছিল। বাক্যটি ছোট, কিন্তু বিচ্ছেদটাকে তা সময়ের পেছন দিকে টেনে নেয়। কিয়ামতের দিন যা ঘটে, তা বাইরে থেকে চাপানো নতুন কোনো ভাগ নয়। এ সেই ভাগেরই শেষ পরিণতি, যা চোখের সামনে এসে পড়ে। ভাগটা আগেই হয়ে গিয়েছিল মানুষের রোজকার কাজে, যখন তারা পাশাপাশি বাস করছিল।"
          },
          {
            "en": "In the world the two groups are not separated. They share streets, markets, families and sometimes one roof, and from outside they can look alike. Yet each person's deeds were already taking a road. As-Sa'di's line explains why the parting of the Hour can be final: it does not cut a living bond at random; it follows a line the deeds had drawn. The verse that comes next names the deeds openly. The garden of 30:15 belongs to those who believed and did righteous deeds, and the verse keeps the two together.",
            "bn": "দুনিয়াতে এ দুই দল আলাদা থাকে না। একই গলি, একই বাজার, একই পরিবার, কখনো একই ছাদের নিচে তাদের বাস। বাইরে থেকে দেখলে তাদের একরকমই মনে হতে পারে। অথচ প্রত্যেকের আমল আগে থেকেই একটা পথ ধরে এগোচ্ছিল। কিয়ামতের বিচ্ছেদ কেন চূড়ান্ত হতে পারে, সা'দীর বাক্য তার ব্যাখ্যা দেয়। এ বিচ্ছেদ এলোমেলোভাবে কোনো জীবন্ত বাঁধন কেটে দেয় না। আমল যে রেখা টেনে রেখেছিল, তা সেই রেখা ধরেই চলে। পরের আয়াত আমলের নাম খোলাখুলি বলে দেয়। ৩০:১৫ আয়াতের বাগান তাদের জন্য, যারা ঈমান এনেছে আর নেক আমল করেছে। আয়াতটি এ দুটিকে একসঙ্গেই রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Explanation Comes Next",
          "bn": "ব্যাখ্যা আসে পরের আয়াতে"
        },
        "p": [
          {
            "en": "The verse stops at the word separated and does not say into what. The next two verses answer, each opening with amma, as for. As for those who believed and did righteous deeds, they will be in a garden, delighted (30:15). And as for those who disbelieved and denied Our signs and the meeting of the Hereafter, those will be brought into the punishment (30:16). Ibn Kathir marks the link himself: after explaining the separation he writes wa-li-hadha qala, and for this reason He said, and moves straight to 30:15.",
            "bn": "আয়াতটি থেমে যায় 'আলাদা হয়ে যাবে' কথায়, কোন দিকে তা বলে না। পরের দুটি আয়াত উত্তর দেয়, দুটিই শুরু হয় আম্মা দিয়ে, অর্থাৎ 'আর যারা'। যারা ঈমান এনেছে ও নেক আমল করেছে, তারা থাকবে এক বাগানে, আনন্দে (৩০:১৫)। আর যারা কুফরি করেছে এবং আমার আয়াতসমূহ ও আখিরাতের সাক্ষাৎকে মিথ্যা বলেছে, তাদের হাজির করা হবে আযাবের মধ্যে (৩০:১৬)। ইবন কাসীর নিজেই যোগসূত্রটা দেখিয়ে দেন। বিচ্ছেদের ব্যাখ্যা শেষ করে তিনি লেখেন ওয়ালিহাযা কালা, এ কারণেই তিনি বলেছেন। তারপর সরাসরি চলে যান ৩০:১৫ আয়াতে।"
          },
          {
            "en": "These two verses are the verse's own commentary, and they are best read as that rather than as a new subject. On the garden of 30:15, the abridged Ibn Kathir reports Mujahid and Qatada: this means they will enjoy a life of luxury. Notice what each verse names. The first describes what the believers receive. The second names what the deniers did: they disbelieved, they denied the signs, and they denied the meeting of the Hereafter. The surah had already said at 30:8 that many people disbelieve in the meeting with their Lord.",
            "bn": "এ দুটি আয়াত আসলে এ আয়াতেরই ব্যাখ্যা। নতুন কোনো বিষয় হিসেবে না পড়ে এগুলোকে সেভাবেই পড়া ভালো। ৩০:১৫ আয়াতের বাগান প্রসঙ্গে সংক্ষিপ্ত ইবন কাসীর মুজাহিদ ও কাতাদার কথা আনেন: এর অর্থ, তারা বিলাস আর স্বাচ্ছন্দ্যের জীবন উপভোগ করবে। খেয়াল করুন, কোন আয়াত কী নাম ধরে বলে। প্রথমটি বলে মুমিনেরা কী পাবে। দ্বিতীয়টি বলে অস্বীকারকারীরা কী করেছিল। তারা কুফরি করেছিল, আয়াতসমূহকে মিথ্যা বলেছিল, আর আখিরাতের সাক্ষাৎকে অস্বীকার করেছিল। সূরাটি ৩০:৮ আয়াতেই বলে রেখেছে, অনেক মানুষ তাদের রবের সাক্ষাতে অবিশ্বাসী।"
          }
        ]
      },
      {
        "h": {
          "en": "Sorting Left to Allah",
          "bn": "বাছাইয়ের ভার আল্লাহর"
        },
        "p": [
          {
            "en": "None of the commentaries cited here attaches a hadith to this verse, and none of them gives an occasion of revelation for it. What they offer instead is the explanation of the early generation: Qatada's oath, through at-Tabari and Ibn Kathir, and Muqatil's remark, through al-Baghawi. That is enough for the verse, which is short and clear. Its weight lies less in any report attached to it than in the single verb, and in the two verses that follow and fill it in.",
            "bn": "এখানে উদ্ধৃত তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি, কোনোটিই এর নাযিলের প্রেক্ষাপটও বলেনি। এর বদলে তারা দিয়েছে প্রথম যুগের ব্যাখ্যা। তাবারী ও ইবন কাসীরের মাধ্যমে কাতাদার কসম, আর বাগাভীর মাধ্যমে মুকাতিলের কথা। আয়াতটি ছোট আর স্পষ্ট, তার জন্য এটুকুই যথেষ্ট। এর ভার কোনো সংযুক্ত বর্ণনায় যতটা, তার চেয়ে বেশি ওই একটি ক্রিয়াপদে। আর সেই ক্রিয়াপদকে পূর্ণ করে দেয় পরের দুটি আয়াত।"
          },
          {
            "en": "This needs saying plainly. The verse describes a separation on the Day of the Hour, between two parties that 30:15 and 30:16 define by belief, deeds and denial. It places no living person in either party, and it licenses nothing against any living person or community. At-Tabari's own wording makes the distinguishing Allah's act, on that Day. As-Sa'di ties it to deeds, and the deeds of the living are not finished. Whoever uses the verse to sort neighbours into the Garden and the Fire has taken a work the verse leaves to Allah.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি কিয়ামতের দিনের এক বিচ্ছেদের বর্ণনা দেয়। দুই পক্ষের পরিচয় ৩০:১৫ ও ৩০:১৬ আয়াত ঠিক করে দেয় ঈমান, আমল আর অস্বীকারের ভিত্তিতে। কোনো জীবিত মানুষকে আয়াতটি কোনো দলে বসায় না। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতিও দেয় না। তাবারীর নিজের ভাষাতেই পৃথক করার কাজটা আল্লাহর, আর তা সেদিনের। সা'দী এটাকে আমলের সঙ্গে বেঁধেছেন, আর জীবিত মানুষের আমল এখনো শেষ হয়নি। যে এ আয়াত দিয়ে প্রতিবেশীদের জান্নাতে আর জাহান্নামে ভাগ করে, সে এমন কাজ হাতে তুলে নিয়েছে, যা আয়াতটি আল্লাহর জন্য রেখে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Choosing a Company Now",
          "bn": "সঙ্গী বেছে নেওয়ার সময় এখন"
        },
        "p": [
          {
            "en": "Qatada's oath is spoken to the living. The parting will be final on that Day, but it is not final yet. Every person a reader knows, a parent, a spouse, a friend, a neighbour, belongs to a world in which people still live mixed together. Ibn Kathir's picture of the last of what was between two people turns the verse into a question about one's own ties: what is each of them built on, and in which direction is it carrying both people? The answer can still change.",
            "bn": "কাতাদার কসম উচ্চারিত হয়েছে জীবিত মানুষের উদ্দেশে। সেদিন বিচ্ছেদ চূড়ান্ত হবে, কিন্তু এখনো তা চূড়ান্ত হয়নি। পাঠক যাদের চেনেন, বাবা-মা, স্বামী বা স্ত্রী, বন্ধু, প্রতিবেশী, সবাই এমন এক দুনিয়ার মানুষ, যেখানে সবাই এখনো মিলেমিশে থাকে। দুজনের মধ্যে যা ছিল তার শেষ, ইবন কাসীরের এই ছবি আয়াতটিকে নিজের সম্পর্কগুলো নিয়ে একটা প্রশ্নে বদলে দেয়। প্রতিটা সম্পর্ক কিসের উপর দাঁড়িয়ে আছে? আর তা দুজনকে কোন দিকে নিয়ে যাচ্ছে? এ প্রশ্নের উত্তর এখনো বদলানো যায়।"
          },
          {
            "en": "If as-Sa'di is right that the people part as their deeds parted, then the road of that Day is being laid now, one act at a time. The company a person keeps matters, and so does what that company does together. Helping someone toward good is one way of hoping not to be parted from them. The verse does not ask its reader to guess where anyone else will end. It asks the reader to walk toward the party that 30:15 describes, where belief and righteous deeds go together.",
            "bn": "সা'দীর কথামতো মানুষ যদি তাদের আমলের মতোই ভাগ হয়ে যায়, তাহলে সেদিনের পথ তৈরি হচ্ছে এখনই, একটা একটা কাজ দিয়ে। মানুষ কাদের সঙ্গে চলে, তা গুরুত্বপূর্ণ। সেই সঙ্গীরা মিলে কী করে, তাও গুরুত্বপূর্ণ। কাউকে ভালোর দিকে সাহায্য করা মানে তার থেকে আলাদা না হওয়ার আশা করা। কে কোথায় পৌঁছাবে, আয়াতটি তা অনুমান করতে বলে না। পাঠককে বলে সেই দলের দিকে হাঁটতে, যার কথা ৩০:১৫ আয়াতে আছে, যেখানে ঈমান আর নেক আমল একসঙ্গে চলে।"
          },
          {
            "en": "The surah itself turns at once from the Day to the day. After the two parties of 30:15 and 30:16 comes fa-subhana Allah, so exalted is Allah when you reach the evening and when you reach the morning (30:17), and 30:18 adds the afternoon and the noon. The reader who has just watched people part on the Day of the Hour is sent back to the ordinary hours of a single day. That is where the road toward one party or the other is walked, and where, while life lasts, a person can still turn.",
            "bn": "সূরাটি নিজেই সঙ্গে সঙ্গে কিয়ামতের দিন থেকে ফিরে আসে রোজকার দিনে। ৩০:১৫ ও ৩০:১৬ আয়াতের দুই দলের পরেই আসে ফাসুবহানাল্লাহ: অতএব আল্লাহ পবিত্র, যখন তোমরা সন্ধ্যায় উপনীত হও আর যখন সকালে (৩০:১৭)। ৩০:১৮ আয়াত তার সঙ্গে যোগ করে অপরাহ্ন আর দুপুরের সময়। যে পাঠক এইমাত্র কিয়ামতের দিন মানুষকে আলাদা হতে দেখলেন, তাঁকে ফিরিয়ে আনা হয় একটি সাধারণ দিনের প্রহরগুলোতে। এক দল বা অন্য দলের দিকে পথ হাঁটা হয় সেখানেই। আর যতদিন জীবন আছে, ততদিন মানুষ সেখানেই মুখ ফেরাতে পারে।"
          }
        ]
      }
    ]
  },
  "30:15": {
    "sections": [
      {
        "h": {
          "en": "Leave That, Take This",
          "bn": "আগেরটা ছাড়ো, এবার এটা ধরো"
        },
        "p": [
          {
            "en": "Fa-amma lladhina amanu wa-'amilu s-salihati fa-hum fi rawdatin yuhbarun: as for those who believed and did righteous deeds, they will be in a garden, made glad. The verse opens with amma, as for, and al-Qurtubi stops at that small word. An-Nahhas heard az-Zajjaj explain it this way: leave what we were in, and take up something else. Sibawayh, he adds, said much the same: whatever we were in, take up something other than it.",
            "bn": "ফা আম্মাল্লাযীনা আমানূ ওয়া আমিলুস সালিহাতি ফাহুম ফী রাওদাতিন ইউহবারূন: আর যারা ঈমান এনেছে ও নেক আমল করেছে, তারা থাকবে এক সবুজ বাগানে, আনন্দে ভরা। আয়াতের শুরু আম্মা দিয়ে, মানে 'আর যাদের কথা'। ছোট্ট এই শব্দে এসে কুরতুবী একটু থামেন। নাহহাস যাজ্জাজের মুখে এর ব্যাখ্যা শুনেছিলেন: আমরা যে কথায় ছিলাম তা ছাড়ো, এবার অন্য কথা ধরো। সীবাওয়াইহও প্রায় একই কথা বলেছেন: আমরা যে বিষয়েই থাকি না কেন, এবার তা ছেড়ে অন্যটা ধরো।"
          },
          {
            "en": "What is being left is heavy. The verses before spoke of the Hour, of wrongdoers in despair (30:12), of partners who will not intercede (30:13), and of people being parted (30:14). The reflection on 30:14 shows how this verse and the next explain that parting, so that is not repeated here. What belongs to this verse is its place in the order, and the remark is ours: once the parting has been announced, the first party described is the party made glad.",
            "bn": "যে কথা ছেড়ে আসা হচ্ছে তা বেশ ভারী। আগের আয়াতগুলোতে ছিল কিয়ামত, অপরাধীদের হতাশা (৩০:১২), সুপারিশ করতে না আসা শরীকেরা (৩০:১৩), আর মানুষের আলাদা হয়ে যাওয়া (৩০:১৪)। এ আয়াত আর পরের আয়াত মিলে সেই আলাদা হওয়ার ব্যাখ্যা কীভাবে দেয়, তা ৩০:১৪ আয়াতের আলোচনায় আছে, এখানে আর বলা হলো না। এ আয়াতের নিজের বিষয় হলো তার জায়গাটা। কথাটা আমাদের পর্যবেক্ষণ: আলাদা হওয়ার ঘোষণার পর প্রথমে যে দলের বর্ণনা আসে, সেটি আনন্দিতদের দল।"
          }
        ]
      },
      {
        "h": {
          "en": "Belief That Reached the Hands",
          "bn": "ঈমান যখন হাতে নামল"
        },
        "p": [
          {
            "en": "Who are they? At-Tabari takes the two descriptions in turn. They believed in Allah and His Messenger. And they did righteous deeds, which he explains as doing what Allah commanded them and keeping away from what He forbade them. So in his reading a righteous deed is not only a thing done. The thing left alone, because Allah forbade it, is counted inside the same phrase, even though nobody may ever notice it.",
            "bn": "এরা কারা? তাবারী দুটি পরিচয় একে একে খোলেন। তারা আল্লাহ ও তাঁর রাসূলের উপর ঈমান এনেছে। আর তারা নেক আমল করেছে, যার ব্যাখ্যায় তিনি বলেন: আল্লাহ যা আদেশ করেছেন তা পালন করেছে, যা নিষেধ করেছেন তা থেকে দূরে থেকেছে। তাহলে তাঁর কথায় নেক আমল মানে শুধু কিছু করা নয়। আল্লাহ নিষেধ করেছেন বলে যা ছেড়ে দেওয়া হলো, সেটাও এই এক কথার ভেতরেই গোনা হচ্ছে, কেউ কোনোদিন তা টের না পেলেও।"
          },
          {
            "en": "As-Sa'di joins the two descriptions more tightly. They believed with their hearts, he writes, and proved it true by righteous deeds. In his sentence the deed works as a witness to something nobody can see. The Muyassar also keeps the pair together: believers in Allah and His Messenger, doers of righteous deeds. The verse itself gives no list of those deeds and sets no number on them. It says only that the faith and the deeds were both there.",
            "bn": "সা'দী দুটি পরিচয়কে আরও শক্ত করে বাঁধেন। তিনি লেখেন, তারা অন্তর দিয়ে ঈমান এনেছে, আর নেক আমল দিয়ে সেই ঈমানকে সত্য প্রমাণ করেছে। ভেতরের যে জিনিস কেউ দেখতে পায় না, তাঁর এই বাক্যে আমল তার সাক্ষী। মুয়াসসারও জোড়াটা ভাঙে না: আল্লাহ ও তাঁর রাসূলে বিশ্বাসী, নেক আমলকারী। আয়াতটি কিন্তু সেসব আমলের কোনো তালিকা দেয় না, সংখ্যাও বেঁধে দেয় না। শুধু জানায়, ঈমান ছিল, আমলও ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "What Makes a Rawda",
          "bn": "রাওদা কাকে বলে"
        },
        "p": [
          {
            "en": "The place is called a rawda. Al-Baghawi explains it as a garden at the height of its freshness. Ad-Dahhak, in al-Qurtubi, says that the rawda is the Garden itself, and that riyad, its plural, are the gardens of Paradise. As-Sa'di fills it with every kind of plant and every sort of thing desired. By our count the noun comes only twice in the Qur'an, here and in 42:22, and the reflection there gives at-Tabari's definition of it.",
            "bn": "জায়গাটির নাম রাওদা। বাগাভী এর অর্থ করেন এমন বাগান, যার সজীবতা চূড়ায় পৌঁছেছে। কুরতুবী দাহহাকের কথা আনেন: রাওদা মানে জান্নাত, আর এর বহুবচন রিয়াদ মানে জান্নাতের বাগানগুলো। সা'দীর বর্ণনায় সেখানে আছে সব জাতের গাছপালা, মন যা চায় তার সব রকম। আমাদের গণনায় শব্দটি কুরআনে এসেছে মাত্র দুবার, এখানে আর ৪২:২২ আয়াতে। তাবারী রাওদার যে সংজ্ঞা দেন, তা ৪২:২২ আয়াতের আলোচনায় আছে।"
          },
          {
            "en": "Al-Qurtubi also records a disagreement about the ground. Abu 'Ubayd said that a rawda lies in a low place, and that raised ground is called a tur'a instead. Others said that a rawda is at its finest on high, rugged land. They added a condition, though: the name is given only where plants are growing, and high ground with nothing growing on it is a tur'a. Other things have been said about that second word, he notes, and he leaves the matter there.",
            "bn": "জমিটা কেমন হবে, তা নিয়ে একটা মতভেদও কুরতুবী তুলে ধরেন। আবু উবাইদ বলেছেন, রাওদা থাকে নিচু জায়গায়, আর জায়গাটা উঁচু হলে তার নাম তুরআ। অন্যরা বলেছেন, উঁচু আর শক্ত জমিতেই রাওদা সবচেয়ে সুন্দর হয়। তবে তাঁরা একটা শর্ত জুড়ে দেন: গাছপালা থাকলে তবেই রাওদা বলা যাবে। উঁচু জমিতে কিছু না জন্মালে সেটা তুরআ। তুরআ শব্দটি নিয়ে আরও কথা আছে, এটুকু জানিয়ে কুরতুবী প্রসঙ্গটা সেখানেই রেখে দেন।"
          },
          {
            "en": "Two more notes in al-Qurtubi bring water near the word. Al-Qushayri says that for the Arabs a rawda was the greenery that springs up around a pool, and that they had nothing more beautiful. Al-Jawhari reports that rawd is about half a waterskin of water, and that a basin has a rawda of water in it once the water covers its floor. Put together, and the joining is ours, the notes point to ground that is alive because water has reached it.",
            "bn": "কুরতুবীর আরও দুটি উদ্ধৃতি শব্দটির কাছে পানি এনে দেয়। কুশাইরী বলেন, আরবদের কাছে রাওদা ছিল জলাশয়ের চারপাশে গজিয়ে ওঠা সবুজ, আর তাদের চোখে এর চেয়ে সুন্দর কিছু ছিল না। জাওহারী জানান, মশকের প্রায় অর্ধেক পানিকে বলে রাওদ। আর চৌবাচ্চার তলা পানিতে ঢেকে গেলে বলা হয়, তাতে এক রাওদা পানি আছে। কথাগুলো পাশাপাশি রাখলে, আর এই মেলানোটা আমাদের, এমন এক জমির ছবি ভাসে যা পানি পেয়ে বেঁচে উঠেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why a Meadow",
          "bn": "কেন সবুজ মাঠের ছবি"
        },
        "p": [
          {
            "en": "At-Tabari answers a question the others leave alone: why is the rawda singled out for mention here? Because, he says, nothing was finer to look at, and nothing sweeter in scent, than such meadows. As evidence he brings three lines by the poet al-A'sha, who wants to praise a beauty and reaches for the highest comparison he has: a green meadow soaked by heavy rain, its flowers laughing with the sun, as evening draws near. Even that, says the poet, is not sweeter or lovelier.",
            "bn": "অন্যরা যে প্রশ্নে যাননি, তাবারী তার জবাব দেন: এত কিছু থাকতে এখানে রাওদার কথাই কেন? তাঁর জবাব, এমন সবুজ বাগানের চেয়ে সুন্দর দৃশ্য আর মিষ্টি সুবাস আর কিছুতে ছিল না। প্রমাণ হিসেবে তিনি কবি আ'শার তিনটি পঙক্তি আনেন। কবি এক রূপের প্রশংসা করতে গিয়ে হাতের কাছের সবচেয়ে বড় তুলনাটি খোঁজেন: ভারী বৃষ্টিতে ভেজা সবুজ মাঠ, রোদের সঙ্গে হাসছে তার ফুল, বিকেল গড়িয়ে আসছে। কবির কথায়, সেই মাঠও এর চেয়ে সুবাসিত নয়, সুন্দরও নয়।"
          },
          {
            "en": "From this at-Tabari draws the sense of the verse. By this word Allah let them know that those who believed and did righteous deeds have lovely sights, delicious scents and an easy, wholesome life, among things they love, that gladden them, and for which they are envied. The picture, then, is chosen for its listeners and begins from the best they had seen. It need not end there. The reflection on 42:22 gives as-Sa'di's reason for not measuring a meadow of Paradise by the meadows of this world.",
            "bn": "এখান থেকেই তাবারী আয়াতের মর্ম বের করেন। এ শব্দ দিয়ে আল্লাহ তাদের জানিয়ে দিলেন, যারা ঈমান এনেছে ও নেক আমল করেছে তারা পাবে মনকাড়া দৃশ্য, মধুর সুবাস আর নির্ঝঞ্ঝাট জীবন। থাকবে তাদের ভালোবাসার জিনিসের মাঝে, যা তাদের আনন্দ দেবে, যা দেখে অন্যরা ঈর্ষা করবে। ছবিটা তাই শ্রোতার কথা ভেবে বাছা, তার দেখা সেরা জিনিস থেকে শুরু। সেখানেই যে শেষ, তা নয়। জান্নাতের বাগানকে দুনিয়ার বাগান দিয়ে কেন মাপা যায় না, সা'দীর দেওয়া সেই কারণ ৪২:২২ আয়াতের আলোচনায় আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Several Glosses, One Gladness",
          "bn": "অনেক ব্যাখ্যা, এক আনন্দ"
        },
        "p": [
          {
            "en": "The last word, yuhbarun, is where the early voices part. At-Tabari says openly that the people of interpretation differed over it. Ibn 'Abbas (RA) said they are honoured, and al-Qurtubi gives ad-Dahhak the same view. Mujahid and Qatada said they are given bliss. Yahya ibn Abi Kathir said that it is delight and listening. Al-Baghawi adds Abu 'Ubayda, for whom they are made glad, and al-Qurtubi adds as-Suddi, for whom they rejoice.",
            "bn": "শেষ শব্দ ইউহবারূনে এসে পূর্বসূরিদের কথা আলাদা হয়ে যায়। তাবারী খোলাখুলি বলেন, এর অর্থ নিয়ে তাফসীরবিদদের মতভেদ আছে। ইবন আব্বাস (রাঃ) বলেছেন, তাদের সম্মান দেওয়া হবে। কুরতুবী দাহহাকের নামেও একই মত আনেন। মুজাহিদ ও কাতাদা বলেছেন, তাদের নিয়ামতে রাখা হবে। ইয়াহইয়া ইবন আবী কাসীর বলেছেন, এ হলো স্বাদ আর শোনা। বাগাভী যোগ করেন আবু উবাইদার মত, তাদের খুশি করা হবে। কুরতুবী যোগ করেন সুদ্দীর মত, তারা উল্লাস করবে।"
          },
          {
            "en": "Three commentators then weigh the list, each in his own way. At-Tabari gathers it: all these wordings return to the meaning he had already given, which was gladness, with the pleasure of listening and a wholesome life. Ibn Kathir widens it: al-habra is more general than all of this. Al-Qurtubi reconciles it: all of it is bliss, gladness and honour, so the sayings do not contradict each other. The reflection on 43:70, where the same verb is spoken to the believers themselves, follows at-Tabari and al-Qurtubi further.",
            "bn": "এরপর তিনজন তাফসীরকার তালিকাটি যাচাই করেন, যে যাঁর মতো করে। তাবারী সব এক জায়গায় আনেন: এসব কথা ফিরে যায় তাঁর আগে দেওয়া অর্থেই, অর্থাৎ আনন্দ, সঙ্গে শোনার স্বাদ আর সুন্দর জীবন। ইবন কাসীর অর্থটা আরও বড় করেন: আল-হাবরা এই সবকিছুর চেয়েও ব্যাপক। কুরতুবী সবগুলোকে মিলিয়ে দেন: এর সবই নিয়ামত, আনন্দ আর সম্মান, তাই কথাগুলোর মধ্যে বিরোধ নেই। ৪৩:৭০ আয়াতে একই ক্রিয়া সরাসরি মুমিনদের উদ্দেশে বলা হয়েছে। তাবারী ও কুরতুবীর কথা সেই আলোচনায় আরও বিস্তারিত আছে।"
          },
          {
            "en": "So the difference is real, and it is also a gentle one. The Muyassar simply sets three of the meanings side by side: they are honoured, gladdened and given bliss. A reader is not asked to choose. Someone who has been overlooked for most of a lifetime may hear the word honoured first. Someone worn down by want may hear bliss, and someone who has carried a long grief may hear gladness. That is our own reflection, but the word, as Ibn Kathir describes it, has room for all of them.",
            "bn": "মতভেদটা তাই সত্যি, তবে বড় কোমল। মুয়াসসার তিনটি অর্থ সোজা পাশাপাশি বসিয়ে দেয়: তাদের সম্মান দেওয়া হবে, খুশি করা হবে, নিয়ামতে রাখা হবে। পাঠককে কোনো একটা বেছে নিতে বলা হচ্ছে না। সারা জীবন যে মানুষ উপেক্ষা পেয়েছে, তার কানে হয়তো আগে বাজবে সম্মান কথাটি। অভাবে যে ক্লান্ত, সে শুনবে নিয়ামত। বহুদিনের শোক যে বয়ে চলেছে, সে শুনবে আনন্দ। কথাটা আমাদের নিজেদের ভাবনা। তবে ইবন কাসীর শব্দটিকে যত ব্যাপক বলেন, তাতে এদের সবারই জায়গা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Pleasure for the Ear",
          "bn": "কানেরও আনন্দ আছে"
        },
        "p": [
          {
            "en": "Yahya ibn Abi Kathir's gloss is the most particular of them, so it deserves a closer look. At-Tabari relays it by several chains. In one, 'Amir ibn Yasaf says that he asked Yahya about this verse, and the answer was: al-habra is delight and listening. In another, through al-Awza'i, the answer is listening, in the Garden. Ibn Kathir words it as the hearing of song. As-Sa'di has moving voices and stirring sounds in his own list, among the food and drink, the company, the sights and the scents.",
            "bn": "এসব ব্যাখ্যার মধ্যে সবচেয়ে সুনির্দিষ্ট ইয়াহইয়া ইবন আবী কাসীরের কথাটি, তাই একটু কাছ থেকে দেখা যাক। তাবারী এটি কয়েকটি সনদে আনেন। একটিতে আমির ইবন ইয়াসাফ বলেন, তিনি ইয়াহইয়াকে এ আয়াত সম্পর্কে জিজ্ঞেস করেছিলেন। জবাব এসেছিল: আল-হাবরা মানে স্বাদ আর শোনা। আওযাঈর সূত্রে আসা আরেকটিতে জবাব হলো: জান্নাতে শোনা। ইবন কাসীরের ভাষায়, গান শোনা। সা'দীর নিজের তালিকাতেও খাবার, পানীয়, সঙ্গী, দৃশ্য আর সুবাসের পাশে আছে মন দোলানো কণ্ঠ ও সুর।"
          },
          {
            "en": "Around this gloss, longer reports have gathered. Al-Baghawi and al-Qurtubi carry sayings of al-Awza'i about the trees of the Garden and the voice of Israfil (AS). Al-Qurtubi adds a long scene from al-Hakim at-Tirmidhi, a report that ath-Tha'labi relays from Abu d-Darda' (RA) and raises to the Prophet ﷺ, and another that az-Zamakhshari mentions. The commentaries read here give no grading for any of them. They are named so that a reader who meets them knows where they stand, and nothing here is built on them.",
            "bn": "এই ব্যাখ্যাকে ঘিরে কিছু লম্বা বর্ণনাও জমা হয়েছে। জান্নাতের গাছ আর ইসরাফীল (আঃ)-এর কণ্ঠ নিয়ে আওযাঈর কথা আনেন বাগাভী ও কুরতুবী। কুরতুবী আরও আনেন হাকীম তিরমিযীর উল্লেখ করা এক দীর্ঘ দৃশ্য। আনেন আবুদ দারদা (রাঃ)-এর সূত্রে নবী ﷺ-এর নামে সা'লাবীর একটি বর্ণনা, আর যামাখশারীর উল্লেখ করা আরেকটি। এখানে দেখা তাফসীরগুলো এর কোনোটিরই মান জানায় না। পাঠক কোথাও এগুলো পেলে যেন অবস্থাটা জানেন, তাই নামটুকু বলা হলো। এর উপর এখানে কিছু দাঁড় করানো হয়নি।"
          },
          {
            "en": "One boundary should be kept. Yahya's answer speaks about the Garden. The verse states no ruling on singing or music in this world, and this page draws none from it. What the gloss does offer is smaller and still lovely. At-Tabari's meadow is seen, and its scent is enjoyed; with Yahya's word it is also heard. On his reading, the gladness promised here reaches the ear as well as the eye.",
            "bn": "একটা সীমা মনে রাখা দরকার। ইয়াহইয়ার কথাটি জান্নাত সম্পর্কে। দুনিয়ার গান-বাজনা নিয়ে আয়াতটি কোনো বিধান দেয় না, এখানেও তা থেকে কোনো বিধান টানা হচ্ছে না। ব্যাখ্যাটি যা দেয় তা এর চেয়ে ছোট, তবু সুন্দর। তাবারীর সবুজ মাঠ চোখে দেখা যায়, তার সুবাস নেওয়া যায়। ইয়াহইয়ার কথায় তা কানেও শোনা যায়। তাঁর কথা ধরলে, এই আনন্দ চোখের মতো কানেও পৌঁছায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Gladness Leaves a Trace",
          "bn": "আনন্দ যেখানে ছাপ ফেলে"
        },
        "p": [
          {
            "en": "Al-Qurtubi also asks where the verb comes from. An-Nahhas heard 'Ali ibn Sulayman derive it from a saying of the Arabs, that there is a habra on someone's teeth, meaning a trace. On that view yuhbarun says that the trace of bliss becomes plain on them. Another view takes it from tahbir, to make beautiful, so that they are made beautiful. Al-Baghawi mentions tahbir in the same sense, and reports that in the language habra is every good blessing.",
            "bn": "ক্রিয়াটি কোথা থেকে এল, কুরতুবী সে কথাও তোলেন। নাহহাস শুনেছেন, আলী ইবন সুলাইমান একে আনেন আরবদের একটি কথা থেকে: অমুকের দাঁতে হাবরা আছে, মানে দাগ বা ছাপ আছে। সে হিসেবে ইউহবারূন মানে নিয়ামতের ছাপ তাদের গায়ে স্পষ্ট ফুটে উঠবে। আরেক মতে শব্দটি এসেছে তাহবীর থেকে, মানে সুন্দর করে তোলা। তখন অর্থ হবে, তাদের সুন্দর করে তোলা হবে। বাগাভীও তাহবীরের এই অর্থ বলেন, আর জানান যে ভাষায় হাবরা মানে প্রতিটি সুন্দর নিয়ামত।"
          },
          {
            "en": "On either view the gladness does not stay hidden inside. It can be seen on the person. The Qur'an says something close to this elsewhere: you will recognise in their faces the radiance of bliss (83:24). Setting the two verses together is our own step. There is a quiet match here with the start of the verse as well. As-Sa'di said that the belief in their hearts was proved by their deeds; now what Allah gives them shows outwardly too.",
            "bn": "দুই মতের যেটিই ধরা হোক, আনন্দটা ভেতরে লুকিয়ে থাকে না, মানুষটিকে দেখলেই বোঝা যায়। কুরআন আরেক জায়গায় এর কাছাকাছি কথা বলে: তুমি তাদের চেহারায় নিয়ামতের উজ্জ্বলতা চিনতে পারবে (৮৩:২৪)। দুটি আয়াত পাশাপাশি রাখাটা আমাদের কাজ। আয়াতের শুরুর সঙ্গেও এর এক নীরব মিল আছে। সা'দী বলেছিলেন, তাদের অন্তরের ঈমান সত্য প্রমাণ হয়েছিল আমলে। এবার আল্লাহ তাদের যা দিলেন, সেটাও বাইরে ফুটে উঠছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Between a House and a Pulpit",
          "bn": "ঘর আর মিম্বরের মাঝে"
        },
        "p": [
          {
            "en": "How much gladness is meant? Ma'arif al-Qur'an says that the Qur'an has not specified it but kept it general, and points to 32:17, where no soul knows what joy is hidden for them. Al-Qurtubi goes to the same verse, and to a saying of the Prophet ﷺ about what no eye has seen; the reflection on 4:67 quotes the full report from al-Bukhari (3244). As-Sa'di ends his long list by admitting that nobody is able to describe it.",
            "bn": "আনন্দটা কতখানি? মাআরিফুল কুরআন বলে, কুরআন তা নির্দিষ্ট করেনি, সাধারণ রেখে দিয়েছে। সেখানে ৩২:১৭ আয়াতের কথা আসে: তাদের জন্য কী আনন্দ লুকিয়ে রাখা আছে, কোনো প্রাণই তা জানে না। কুরতুবীও সেই আয়াতে যান, সঙ্গে আনেন চোখে না দেখা নিয়ামত নিয়ে নবী ﷺ-এর একটি বাণী। বুখারীর (৩২৪৪) পূর্ণ বর্ণনাটি ৪:৬৭ আয়াতের আলোচনায় আছে। আর সা'দী তাঁর লম্বা তালিকা শেষ করেন এই স্বীকারোক্তিতে যে এর বর্ণনা দেওয়ার সাধ্য কারও নেই।"
          },
          {
            "en": "One more narration uses this verse's own noun. It is general, and none of the commentaries read here ties it to the verse. 'Abdullah ibn Zayd al-Mazini (RA) narrated that the Messenger of Allah ﷺ said: \"Between my house and the pulpit there is a garden of the gardens of Paradise.\" It stands in Sahih al-Bukhari (1195), with no further grading from him. In Arabic the garden is a rawda and the gardens are riyad, the pair ad-Dahhak explained above. How that garden is to be understood is a separate question, left open here.",
            "bn": "আয়াতের রাওদা শব্দটি আরেকটি হাদিসেও আছে। হাদিসটি সাধারণ, এখানে দেখা কোনো তাফসীর একে এ আয়াতের সঙ্গে জোড়েনি। আবদুল্লাহ ইবন যায়দ আল-মাযিনী (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: \"আমার ঘর ও আমার মিম্বরের মাঝে যা আছে, তা জান্নাতের বাগানগুলোর একটি বাগান।\" (আমাদের অনুবাদ) এটি আছে সহীহ বুখারীতে (১১৯৫), তিনি আলাদা কোনো মান উল্লেখ করেননি। আরবিতে বাগানটি রাওদা আর বাগানগুলো রিয়াদ, উপরে দাহহাক যে জোড়ার অর্থ বলেছেন। সেই বাগানকে কীভাবে বুঝতে হবে, সে আলাদা প্রশ্ন, এখানে তা খোলাই থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "No Guest List Here",
          "bn": "অতিথির তালিকা নেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes a party by its belief and its righteous deeds, and it names nobody. It gives no one leave to announce that a particular living person is in that garden, or is shut out of it, and it licenses nothing against any living person or community. None of the commentaries read here gives an occasion of revelation for it either. The sorting belongs to Allah, as the reflection on 30:14 has already said.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি একটি দলের পরিচয় দেয় ঈমান আর নেক আমল দিয়ে, কারও নাম বলে না। জীবিত অমুক ব্যক্তি সেই বাগানে থাকবে, কিংবা সেখানে তার জায়গা নেই, এমন ঘোষণা দেওয়ার অনুমতি এ আয়াত কাউকে দেয় না। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতিও দেয় না। এখানে দেখা তাফসীরগুলো আয়াতটি নাযিলের কোনো বিশেষ উপলক্ষও জানায় না। বাছাইয়ের কাজ আল্লাহর, ৩০:১৪ আয়াতের আলোচনায় যেমন বলা হয়েছে।"
          },
          {
            "en": "What it gives instead is a pair to check in oneself. Where has my belief not yet become a deed? At-Tabari's two halves make the question practical: one command I keep putting off, and one forbidden thing I still keep near. Choosing one of each, and beginning today, is a fair way to answer the verse. As the deeds are not listed, a person with little money, little time or poor health can still find something among them that is within reach.",
            "bn": "এর বদলে আয়াতটি দেয় নিজের ভেতরে মিলিয়ে দেখার মতো দুটি জিনিস। আমার ঈমান কোথায় এখনো আমল হয়ে ওঠেনি? তাবারীর দুই ভাগ প্রশ্নটাকে হাতের কাছে এনে দেয়: একটা আদেশ, যা আমি বারবার পিছিয়ে দিচ্ছি, আর একটা নিষেধ, যার কাছ থেকে এখনো সরে আসিনি। দুটো থেকে একটা করে বেছে নিয়ে আজই শুরু করলে আয়াতের একটা জবাব দেওয়া হয়। আমলের তালিকা যেহেতু বেঁধে দেওয়া হয়নি, টাকা, সময় বা স্বাস্থ্য যার কম, সেও নিজের সাধ্যের মধ্যে কিছু না কিছু পেয়ে যাবে।"
          },
          {
            "en": "And for anyone reading this in a season without joy, the verse holds something gentle. It does not say that these people were cheerful in the world. It says that they believed and did good; the gladness is what they are given there. So a heavy heart is no sign of being left out. The surah's next step is small and near: glory be to Allah, when you reach the evening and when you reach the morning (30:17). That much can be said tonight.",
            "bn": "আর যিনি আনন্দহীন এক সময়ে বসে এটি পড়ছেন, তাঁর জন্যও আয়াতে নরম একটা কথা আছে। দুনিয়ায় এই মানুষগুলো হাসিখুশি ছিল, এমনটা আয়াত বলে না। বলে, তারা ঈমান এনেছিল আর ভালো কাজ করেছিল। আনন্দটা তাদের দেওয়া হবে সেখানে। মন ভারী হয়ে থাকা তাই বাদ পড়ে যাওয়ার লক্ষণ নয়। সূরার পরের পদক্ষেপ ছোট, আর খুব কাছের: আল্লাহর পবিত্রতা, যখন তোমাদের সন্ধ্যা হয় আর যখন তোমাদের সকাল হয় (৩০:১৭)। এটুকু তো আজ রাতেই বলা যায়।"
          }
        ]
      }
    ]
  },
  "30:16": {
    "sections": [
      {
        "h": {
          "en": "The Second Party Named",
          "bn": "দ্বিতীয় দলের পরিচয়"
        },
        "p": [
          {
            "en": "The reflection on 30:14 already shows how this verse and the one before it answer that verse's single word yatafarraqun, they will be separated, and that frame is not retold here. What 30:16 adds is the second answer in full: wa-amma alladhina kafaru wa-kadhdhabu bi-ayatina wa-liqa'i l-akhirati fa-ula'ika fi l-'adhabi muhdarun, and as for those who disbelieved and denied Our signs and the meeting of the Hereafter, those will be brought into the punishment. It runs to 11 Arabic words against the garden verse's nine.",
            "bn": "৩০:১৪ আয়াতের আলোচনায় দেখানো আছে, ওই আয়াতের একটিমাত্র শব্দ ইয়াতাফাররাকূন, অর্থাৎ তারা আলাদা হয়ে যাবে, তার জবাব দেয় এ আয়াত আর এর আগের আয়াত। সেই কাঠামোর কথা এখানে আবার তুলছি না। ৩০:১৬ যা যোগ করে, তা হলো দ্বিতীয় জবাবটি পুরোপুরি: ওয়া আম্মাল্লাযীনা কাফারূ ওয়া কায্যাবূ বিআয়াতিনা ওয়া লিকাইল আখিরাতি ফাউলাইকা ফিল আযাবি মুহদারূন। আর যারা কুফরি করেছে এবং আমার নিদর্শনগুলো ও আখিরাতের সাক্ষাৎকে মিথ্যা বলেছে, তাদের আযাবের মধ্যে হাজির করা হবে। আরবিতে আয়াতটি ১১ শব্দের, আর বাগানের আয়াতটি নয়টি শব্দের।"
          },
          {
            "en": "Clause for clause the two verses match: each opens with amma, as for, names its party with alladhina, those who, and closes by putting that party in a place. The two extra words in this verse both fall in the description of the party. The believers of 30:15 are named by two things they did, believing and doing righteous deeds. This party is named by two refusals, disbelieving and belying, and the belying takes two objects. The verse mentions no deed of theirs beyond denial. The sections below follow each object, then the word that closes the verse.",
            "bn": "দুটি আয়াত অংশে অংশে মিলে যায়। দুটিই শুরু হয় আম্মা শব্দ দিয়ে, দুটিই দলের পরিচয় দেয় আল্লাযীনা, অর্থাৎ 'যারা', দিয়ে, আর দুটিই শেষে দলটিকে একটি জায়গায় রাখে। এ আয়াতের বাড়তি দুটি শব্দের দুটিই পড়েছে দলের বর্ণনার ভেতরে। ৩০:১৫ আয়াত মুমিনদের চেনায় তাদের দুটি কাজ দিয়ে: ঈমান আনা আর নেক আমল করা। এ দলকে আয়াত চেনায় দুটি প্রত্যাখ্যান দিয়ে: কুফরি আর মিথ্যা বলা। আর তারা মিথ্যা বলেছে দুটি জিনিসকে। অস্বীকার ছাড়া তাদের আর কোনো কাজের উল্লেখ আয়াতে নেই। নিচের অংশগুলো একে একে সেই জিনিসগুলো ধরে এগোবে, তারপর আসবে আয়াতের শেষ শব্দ।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Denials, Three Objects",
          "bn": "তিন অস্বীকার, তিন বিষয়"
        },
        "p": [
          {
            "en": "At-Tabari reads the verse as three denials, each with its own object. Those who kafaru, disbelieved, are those who jahadu tawhida llah, rejected the oneness of Allah. Wa-kadhdhabu bi-ayatina, and denied Our signs, becomes wa-kadhdhabu rusulahu, and belied His messengers. Wa-liqa'i l-akhira, and the meeting of the Hereafter, becomes wa-ankaru l-ba'tha ba'da l-mamati wa-n-nushura li-d-dari l-akhira, and rejected the raising after death and the resurrection for the abode of the Hereafter. Oneness, messengers, return: in his paraphrase the three objects stand one after another.",
            "bn": "তাবারী আয়াতটিকে পড়েন তিনটি অস্বীকার হিসেবে, প্রতিটির নিজস্ব বিষয় আছে। কাফারূ, অর্থাৎ যারা কুফরি করেছে, তারা হলো যারা জাহাদূ তাওহীদাল্লাহ, আল্লাহর তাওহীদকে অস্বীকার করেছে। ওয়া কায্যাবূ বিআয়াতিনা, আমার নিদর্শনগুলোকে মিথ্যা বলেছে, তাঁর ভাষায় হয়ে যায় ওয়া কায্যাবূ রুসুলাহু: তারা তাঁর রাসূলদের মিথ্যাবাদী বলেছে। আর ওয়া লিকাইল আখিরাহ, আখিরাতের সাক্ষাৎ, হয়ে যায় ওয়া আনকারুল বা'সা বা'দাল মামাতি ওয়ান নুশূরা লিদ দারিল আখিরাহ: মৃত্যুর পর পুনরুত্থান আর আখিরাতের আবাসের জন্য উঠিয়ে আনাকে তারা অস্বীকার করেছে। তাওহীদ, রাসূল, ফিরে আসা: তাঁর ব্যাখ্যায় তিনটি বিষয় একটির পর একটি দাঁড়িয়ে আছে।"
          },
          {
            "en": "Al-Muyassar keeps the same three in plainer words: those who kafaru bi-llah, disbelieved in Allah, kadhdhabu bima ja'at bihi r-rusul, belied what the messengers brought, and ankaru l-ba'tha ba'da l-mawt, rejected the raising after death. The two differ only at the middle term. At-Tabari has the messengers themselves belied, al-Muyassar their message. Neither reads Our signs here as the signs in creation that the surah begins to list at 30:20 with wa-min ayatihi, and of His signs; both read them through the messengers who brought them.",
            "bn": "মুয়াসসার একই তিনটি কথা বলে আরও সহজ ভাষায়: যারা কাফারূ বিল্লাহ, আল্লাহর সঙ্গে কুফরি করেছে, কায্যাবূ বিমা জাআত বিহির রুসুল, রাসূলগণ যা নিয়ে এসেছেন তাকে মিথ্যা বলেছে, আর আনকারুল বা'সা বা'দাল মাওত, মৃত্যুর পর পুনরুত্থানকে অস্বীকার করেছে। দুজনের ফারাক শুধু মাঝের কথাটিতে। তাবারীর ভাষ্যে মিথ্যাবাদী বলা হয়েছে খোদ রাসূলদের, মুয়াসসারের ভাষ্যে তাঁদের আনা বার্তাকে। সূরাটি ৩০:২০ আয়াত থেকে ওয়া মিন আয়াতিহী, 'তাঁর নিদর্শনের মধ্যে', বলে সৃষ্টির নিদর্শন গুনতে শুরু করে। কিন্তু এখানে 'আমার নিদর্শন' বলতে কেউই সেগুলো বোঝেননি। দুজনেই নিদর্শনকে পড়েছেন সেই রাসূলদের হাত ধরে, যাঁরা তা নিয়ে এসেছিলেন।"
          },
          {
            "en": "The Arabic gives the meeting no verb of its own. Liqa'i carries the same case ending as ayatina, both governed by the one preposition bi-, so the single verb kadhdhabu, they belied, reaches both. At-Tabari and al-Muyassar each supply a fresh verb for the third term, ankaru, they rejected, which gives the denial of the return its own weight in their paraphrase. The verse itself keeps it under one verb, alongside the signs.",
            "bn": "আরবিতে সাক্ষাতের জন্য আলাদা কোনো ক্রিয়া নেই। লিকাই শব্দের শেষ স্বরচিহ্ন আয়াতিনা শব্দেরই মতো, দুটিই একই 'বি' শব্দাংশের অধীনে। ফলে একটিমাত্র ক্রিয়া কায্যাবূ, তারা মিথ্যা বলেছে, দুটিকেই ছুঁয়ে যায়। তাবারী আর মুয়াসসার দুজনেই তৃতীয় বিষয়ের জন্য নতুন একটি ক্রিয়া বসান: আনকারূ, তারা অস্বীকার করেছে। এতে তাঁদের ব্যাখ্যায় ফিরে আসাকে অস্বীকার করার কথাটি আলাদা ওজন পায়। আয়াত নিজে অবশ্য একে নিদর্শনের পাশেই, ওই একই ক্রিয়ার নিচে রেখেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Favours Met With Kufr",
          "bn": "নিয়ামতের জবাবে কুফরি"
        },
        "p": [
          {
            "en": "As-Sa'di opens the verse from another side. On alladhina kafaru he names no creed. He writes: wa-jahadu ni'amahu wa-qabaluha bi-l-kufr, they denied His favours and met them with kufr. In his reading the first refusal is ingratitude, a gift received and then disowned. The second clause he keeps close to the other commentators: bi-ayatina, Our signs, are those allati ja'athum biha rusuluna, which Our messengers brought them. So for him the verse moves from favours received to messages received, and both were turned back.",
            "bn": "সা'দী আয়াতটি খোলেন অন্য দিক থেকে। আল্লাযীনা কাফারূ-র ব্যাখ্যায় তিনি কোনো আকীদার নাম নেন না। তিনি লেখেন: ওয়া জাহাদূ নিআমাহূ ওয়া কাবালূহা বিল কুফর, তারা তাঁর নিয়ামতগুলো অস্বীকার করেছে আর সেগুলোর জবাব দিয়েছে কুফরি দিয়ে। তাঁর পাঠে প্রথম প্রত্যাখ্যানটি অকৃতজ্ঞতা: দান হাতে পেয়ে তা অস্বীকার করা। দ্বিতীয় অংশে তিনি অন্য তাফসীরকারদের কাছাকাছি থাকেন। বিআয়াতিনা, আমার নিদর্শন, মানে সেগুলো, আল্লাতী জাআতহুম বিহা রুসুলুনা, যা আমার রাসূলগণ তাদের কাছে নিয়ে এসেছিলেন। তাই তাঁর পাঠে আয়াত এগোয় পাওয়া নিয়ামত থেকে পাওয়া বার্তার দিকে, আর দুটিকেই ফিরিয়ে দেওয়া হয়েছে।"
          },
          {
            "en": "The surah's own vocabulary supports that pairing. At 30:33 people call on their Lord in hardship, and when He lets them taste mercy a party of them associate others with Him; 30:34 continues li-yakfuru bima ataynahum, so that they deny what We had given them. The object of that kufr is a gift. Elsewhere the Qur'an sets gratitude and kufr against each other outright: if you are grateful I will increase you, but if you deny, My punishment is severe (14:7). These links come from the wording, not from as-Sa'di.",
            "bn": "সূরার নিজের শব্দভান্ডারও এই জোড়ার পক্ষে কথা বলে। ৩০:৩৩ আয়াতে মানুষ বিপদে পড়ে রবকে ডাকে। তারপর তিনি যখন রহমতের স্বাদ দেন, তাদের একদল রবের সঙ্গে শরীক করতে শুরু করে। ৩০:৩৪ আয়াত এগিয়ে চলে: লিয়াকফুরূ বিমা আতাইনাহুম, যাতে আমি তাদের যা দিয়েছি তা তারা অস্বীকার করে। এখানে কুফরির বিষয়টা একটা দান। অন্য জায়গায় কুরআন শুকরিয়া আর কুফরকে সরাসরি মুখোমুখি দাঁড় করায়: যদি তোমরা কৃতজ্ঞ হও, আমি অবশ্যই তোমাদের আরও দেব, আর যদি অকৃতজ্ঞ হও, আমার শাস্তি বড় কঠিন (১৪:৭)। এ যোগসূত্রগুলো আয়াতের শব্দ থেকে নেওয়া, সা'দীর কথা নয়।"
          },
          {
            "en": "As-Sa'di's angle reaches a reader the creedal reading may pass by. Few readers of this page would say they reject Allah's oneness or His messengers. Many could admit to favours received and never acknowledged: health spent without a thought of its Giver, a rescue forgotten as soon as it passed. His gloss does not turn every ungrateful moment into the disbelief this verse describes. It does show the road that disbelief can travel, and a reader can check how much of that road he has already walked.",
            "bn": "আকীদার দিক থেকে পড়লে যে পাঠক আয়াতটি পাশ কাটিয়ে যেতেন, সা'দীর দৃষ্টিভঙ্গি তাঁকেও থামিয়ে দেয়। এ পাতার খুব কম পাঠকই বলবেন যে তিনি আল্লাহর তাওহীদ বা তাঁর রাসূলদের অস্বীকার করেন। কিন্তু অনেকেই মানবেন, এমন নিয়ামত পেয়েছেন যার শুকরিয়া কখনো আদায় হয়নি। সুস্থতা খরচ হয়ে গেছে, দাতার কথা একবারও মনে আসেনি। বিপদ থেকে বেঁচে গেছেন, আর বিপদ কাটতেই সে কথা ভুলে গেছেন। সা'দীর ব্যাখ্যা প্রতিটি অকৃতজ্ঞ মুহূর্তকে এ আয়াতের কুফরি বানিয়ে দেয় না। তবে সেই কুফরি কোন পথ ধরে আসতে পারে, তা দেখিয়ে দেয়। পাঠক মিলিয়ে দেখতে পারেন, সেই পথের কতটা তিনি এরই মধ্যে হেঁটে ফেলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Meeting Called a Lie",
          "bn": "সাক্ষাৎকেই মিথ্যা বলা"
        },
        "p": [
          {
            "en": "On liqa' al-akhira, the meeting of the Hereafter, the commentators who gloss it speak with one voice. Al-Qurtubi: bi-l-ba'th, that is, the raising. Al-Baghawi: al-ba'th yawm al-qiyama, the raising on the Day of Resurrection. At-Tabari, as quoted above, has the raising after death and the resurrection for the abode of the Hereafter, and al-Muyassar the raising after death. None reads the meeting as anything other than the return itself, and none records a disagreement over it.",
            "bn": "লিকাউল আখিরাহ, আখিরাতের সাক্ষাৎ, যাঁরা এর ব্যাখ্যা দিয়েছেন, তাঁরা সবাই একই কথা বলেন। কুরতুবী: বিল বা'স, অর্থাৎ পুনরুত্থান। বাগাভী: আল বা'সু ইয়াওমাল কিয়ামাহ, কিয়ামতের দিনের পুনরুত্থান। তাবারীর কথা আগেই এসেছে: মৃত্যুর পর পুনরুত্থান আর আখিরাতের আবাসের জন্য উঠিয়ে আনা। মুয়াসসার বলে, মৃত্যুর পর পুনরুত্থান। সাক্ষাৎ বলতে খোদ ফিরে আসা ছাড়া অন্য কিছু কেউ বোঝেননি, আর এ নিয়ে কোনো মতভেদের কথাও কেউ আনেননি।"
          },
          {
            "en": "That denial weighs heavily in this passage, because the return is what the passage has just announced. Five verses earlier comes Allahu yabda'u l-khalqa thumma yu'iduhu thumma ilayhi turja'un, Allah begins creation, then He will repeat it, then to Him you will be returned (30:11). The verses between describe the Day on which that return arrives. So this party is defined, in part, by having called a lie the very event the verse now places them in. The surah had already said, at 30:8, that many people disbelieve in the meeting with their Lord.",
            "bn": "এ প্রসঙ্গে এই অস্বীকার আরও ভারী হয়ে ওঠে, কারণ এই ফিরে আসার ঘোষণাই অংশটি একটু আগে দিয়েছে। পাঁচ আয়াত আগে আছে: আল্লাহু ইয়াবদাউল খালকা সুম্মা ইউঈদুহূ সুম্মা ইলাইহি তুরজাঊন, আল্লাহ সৃষ্টির সূচনা করেন, তারপর আবার তা সৃষ্টি করবেন, তারপর তাঁর কাছেই তোমাদের ফিরিয়ে নেওয়া হবে (৩০:১১)। মাঝের আয়াতগুলো সেই দিনের ছবি আঁকে, যেদিন এই ফেরা ঘটবে। তাহলে এ দলের পরিচয়ের একটা অংশ হলো, যে ঘটনার ভেতরে আয়াত এখন তাদের দাঁড় করিয়েছে, ঠিক সেটাকেই তারা মিথ্যা বলেছিল। সূরাটি ৩০:৮ আয়াতেও বলেছে, অনেক মানুষ তাদের রবের সাক্ষাৎকে অস্বীকার করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Brought In, and Kept There",
          "bn": "হাজির করা, সেখানেই রাখা"
        },
        "p": [
          {
            "en": "The closing word, muhdarun, those brought, is studied at length in the reflections on 28:61, 37:57 and 37:127, and that study is not repeated here. One difference from those verses deserves notice. There the participle ends the sentence and leaves the destination unsaid. Here the verse names the place before the word: fi l-'adhab, in the punishment, a phrase found with muhdarun again at 34:38. With the destination already given, the commentators on this verse spend their glosses on something else: what being brought there amounts to.",
            "bn": "শেষ শব্দ মুহদারূন, অর্থাৎ যাদের হাজির করা হয়, এর বিস্তারিত ব্যাখ্যা আছে ২৮:৬১, ৩৭:৫৭ ও ৩৭:১২৭ আয়াতের আলোচনায়। সেই আলোচনা এখানে আর করছি না। তবে ওই আয়াতগুলোর সঙ্গে একটি পার্থক্য চোখে পড়ার মতো। সেখানে শব্দটি দিয়েই বাক্য শেষ, কোথায় হাজির করা হবে তা বলা নেই। এখানে আয়াত শব্দটির আগেই জায়গার নাম বলে দেয়: ফিল আযাব, আযাবের মধ্যে। ৩৪:৩৮ আয়াতেও মুহদারূনের সঙ্গে ঠিক এই কথাটি আছে। গন্তব্য যেহেতু আগেই জানা, এ আয়াতের তাফসীরকারেরা তাঁদের ব্যাখ্যা খরচ করেন অন্য প্রশ্নে: সেখানে হাজির হওয়ার মানে আসলে কী।"
          },
          {
            "en": "At-Tabari writes: fa-ula'ika fi 'adhabi llahi muhdarun, wa-qad ahdarahumu llahu iyyaha fa-jama'ahum fiha, those will be brought into Allah's punishment; Allah has brought them into it and gathered them there. The participle leaves the one who brings unnamed; at-Tabari names Him, and adds the gathering. Al-Muyassar gives a single word of another kind: muqimun, remaining. In that reading the word describes not the moment of arrival but the stay that follows, and the gloss ends with jaza'a ma kadhdhabu bihi fi d-dunya, as recompense for what they belied in the world.",
            "bn": "তাবারী লেখেন: ফাউলাইকা ফী আযাবিল্লাহি মুহদারূন, ওয়া কাদ আহদারাহুমুল্লাহু ইয়্যাহা ফাজামাআহুম ফীহা। তারা আল্লাহর আযাবে হাজির থাকবে; আল্লাহ তাদের সেখানে হাজির করেছেন আর সেখানে একত্র করেছেন। শব্দটি নিজে বলে না কে হাজির করে। তাবারী তাঁর নাম বলে দেন, সঙ্গে যোগ করেন একত্র করার কথা। মুয়াসসার দেয় অন্য ধরনের একটিমাত্র শব্দ: মুকীমূন, অবস্থানকারী। এ পাঠে শব্দটি পৌঁছানোর মুহূর্তের কথা বলে না, বলে তার পরে থেকে যাওয়ার কথা। আর ব্যাখ্যা শেষ হয় এ কথায়: জাযাআ মা কায্যাবূ বিহী ফিদ দুনইয়া, দুনিয়াতে তারা যা মিথ্যা বলত তার প্রতিফল হিসেবে।"
          },
          {
            "en": "Al-Qurtubi lists the options without choosing. Muhdarun means muqimun, remaining; it is said, majmu'un, gathered; it is said, mu'adhdhabun, punished; and it is said, nazilun, alighting, a gloss he credits to Ibn Shajara and supports with idha hadara ahadakumu l-mawt, when death comes to one of you (the wording of 2:180 and 5:106), meaning that it alights on him. He closes the list with wa-l-ma'na mutaqarib, and the meaning is close. Four glosses, one picture, and he ranks none above the others. This page leaves them as he does.",
            "bn": "কুরতুবী বিকল্পগুলো সাজিয়ে দেন, কোনোটি বেছে নেন না। মুহদারূন মানে মুকীমূন, অবস্থানকারী। কারও মতে মাজমূঊন, একত্র করা। কারও মতে মুআযযাবূন, শাস্তিপ্রাপ্ত। আর কারও মতে নাযিলূন, এসে নামা। এই শেষ ব্যাখ্যাটি তিনি ইবন শাজারার নামে দেন, আর এর সমর্থন আনেন ইযা হাদারা আহাদাকুমুল মাওত থেকে, যখন তোমাদের কারও মৃত্যু উপস্থিত হয় (২:১৮০ ও ৫:১০৬ আয়াতের ভাষা), অর্থাৎ মৃত্যু তার উপর নেমে আসে। তালিকা শেষ করেন এ কথায়: ওয়াল মা'না মুতাকারিব, অর্থ কাছাকাছি। চারটি ব্যাখ্যা, ছবি একই, আর তিনি কোনোটিকে অন্যটির উপরে রাখেন না। এ পাতাও সেগুলো সেভাবেই রেখে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Tasting What They Belied",
          "bn": "যা মিথ্যা বলত, তারই স্বাদ"
        },
        "p": [
          {
            "en": "At-Tabari ends his paraphrase with a purpose: li-yadhuqu l-'adhaba lladhi kanu fi d-dunya yukadhdhibun, so that they taste the punishment which in the world they used to call a lie. His verb for their worldly stance is the verse's own, kadhdhaba, now turned on the punishment itself. In his reading those who belied the signs and the meeting also belied the outcome, and the verse ends by placing them inside the thing they had dismissed. Al-Muyassar's closing phrase, recompense for what they belied in the world, draws the same link in fewer words.",
            "bn": "তাবারী তাঁর ব্যাখ্যা শেষ করেন একটি উদ্দেশ্যের কথা বলে: লিয়াযূকুল আযাবাল্লাযী কানূ ফিদ দুনইয়া ইউকায্যিবূন, যাতে তারা সেই আযাবের স্বাদ নেয়, দুনিয়াতে যাকে তারা মিথ্যা বলত। দুনিয়ায় তাদের মনোভাব বোঝাতে তিনি আয়াতের নিজের ক্রিয়াটিই নেন, কায্যাবা, তবে এবার তা আযাবের দিকে ফেরানো। তাঁর পাঠে যারা নিদর্শন আর সাক্ষাৎকে মিথ্যা বলেছে, তারা পরিণামকেও মিথ্যা বলেছে। আর আয়াত শেষে তাদের রাখে ঠিক সেই জিনিসের ভেতরে, যাকে তারা উড়িয়ে দিয়েছিল। মুয়াসসারের শেষ কথাটি, দুনিয়াতে যা মিথ্যা বলত তার প্রতিফল, অল্প কথায় একই যোগসূত্র টানে।"
          },
          {
            "en": "The surah has set that verb beside an ending once before. At 30:10 the end of those who did evil is tied to the same words: an kadhdhabu bi-ayati llah, they belied the signs of Allah, and they used to ridicule them. The same verb with the same object, kadhdhabu bi-ayat, describes the party here. The pairing is an observation from the wording, offered as such; the commentators read for this verse do not draw it, and the reflection on 30:9 covers the ruined peoples that passage looks back on.",
            "bn": "এই ক্রিয়াকে সূরাটি আগেও একবার পরিণামের পাশে বসিয়েছে। ৩০:১০ আয়াতে যারা মন্দ কাজ করেছিল, তাদের পরিণামের সঙ্গে জুড়ে আছে এই কথা: আন কায্যাবূ বিআয়াতিল্লাহ, তারা আল্লাহর নিদর্শনগুলো মিথ্যা বলেছিল, আর সেগুলো নিয়ে ঠাট্টা করত। একই ক্রিয়া, একই বিষয়, কায্যাবূ বিআয়াত, এখানে এ দলের বর্ণনা দেয়। এই মিল শব্দ দেখে করা পর্যবেক্ষণ, তার বেশি কিছু নয়। এ আয়াতের জন্য আনা তাফসীরগুলো এ মিল টানে না। আর সেই অংশ যে ধ্বংস হওয়া জাতিগুলোর দিকে ফিরে তাকায়, তাদের কথা আছে ৩০:৯ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Garden and Punishment Compared",
          "bn": "বাগান আর আযাব, পাশাপাশি"
        },
        "p": [
          {
            "en": "As-Sa'di fills the word muhdarun with a scene. Qad ahatat bihim jahannamu min jami'i jihatihim: Jahannam has encompassed them from every side. The painful punishment has risen over their hearts; al-hamim, the boiling water, has scalded their faces and cut their bowels. Each clause has a counterpart in the Qur'an's own wording: Jahannam encompassing the disbelievers (29:54), a fire rising over the hearts (104:7), water that scalds the faces (18:29), boiling water that cuts the bowels (47:15). He cites none of them; the matches are noted here from the text.",
            "bn": "সা'দী মুহদারূন শব্দটি ভরে দেন একটি দৃশ্য দিয়ে। কাদ আহাতাত বিহিম জাহান্নামু মিন জামীই জিহাতিহিম: জাহান্নাম তাদের চারদিক থেকে ঘিরে ফেলেছে। যন্ত্রণাদায়ক আযাব তাদের হৃদয় পর্যন্ত উঠে এসেছে। হামীম, অর্থাৎ ফুটন্ত পানি, তাদের মুখ ঝলসে দিয়েছে আর নাড়িভুঁড়ি ছিন্ন করেছে। তাঁর প্রতিটি বাক্যাংশের প্রতিরূপ কুরআনের ভাষাতেই আছে: জাহান্নাম কাফিরদের ঘিরে রাখবে (২৯:৫৪), আগুন যা হৃদয় পর্যন্ত উঠে যায় (১০৪:৭), পানি যা মুখ ঝলসে দেয় (১৮:২৯), ফুটন্ত পানি যা নাড়িভুঁড়ি কেটে দেয় (৪৭:১৫)। তিনি এগুলোর কোনোটির উদ্ধৃতি দেন না। মিলগুলো এখানে কুরআনের পাঠ দেখে দেখানো হলো।"
          },
          {
            "en": "Then he turns the scene into a question with two halves: fa-ayna l-farqu bayna l-fariqayn, wa-ayna t-tasawi bayna l-mun'amina wa-l-mu'adhdhabin? The first half asks after the difference between the two parties. The second asks where any equality could lie between those given bliss and those punished. The question is rhetorical and needs no answer written out. It sends the reader back to 30:15 to measure the distance for himself, and of the commentators fetched for this verse he alone sets the two verses against each other.",
            "bn": "তারপর তিনি দৃশ্যটিকে দুই ভাগের একটি প্রশ্নে বদলে দেন: ফাআইনাল ফারকু বাইনাল ফারীকাইন, ওয়া আইনাত তাসাউই বাইনাল মুনআমীনা ওয়াল মুআযযাবীন? প্রথম ভাগ জানতে চায়, দুই দলের পার্থক্য কোথায়। দ্বিতীয় ভাগ জানতে চায়, নিয়ামতপ্রাপ্ত আর শাস্তিপ্রাপ্তদের মধ্যে সমতা আসবে কোথা থেকে। প্রশ্নটা অলংকারিক, এর জবাব লিখে দিতে হয় না। এটি পাঠককে ফেরত পাঠায় ৩০:১৫ আয়াতে, যাতে দূরত্বটা তিনি নিজেই মেপে নেন। এ আয়াতের জন্য আনা তাফসীরকারদের মধ্যে শুধু তিনিই দুটি আয়াতকে মুখোমুখি দাঁড় করান।"
          },
          {
            "en": "The wording invites that comparison. Fa-hum fi rawdatin yuhbarun, they will be in a garden, delighted (30:15); fa-ula'ika fi l-'adhabi muhdarun, those will be brought into the punishment. Each party is placed with fi, in, and each outcome ends on a passive form: yuhbarun, they are made glad; muhdarun, they are brought. In neither does the party act; something is done to it. Ma'arif al-Qur'an, in its note covering both verses, says the Qur'an leaves the garden's delight unspecified, and points to 32:17. The passive pairing is an observation from the wording only.",
            "bn": "শব্দগুলোও এই তুলনার দিকে ডাকে। ফাহুম ফী রাওদাতিন ইউহবারূন, তারা থাকবে বাগানে, আনন্দিত (৩০:১৫)। ফাউলাইকা ফিল আযাবি মুহদারূন, তাদের আযাবের মধ্যে হাজির করা হবে। দুই দলকেই জায়গা দেওয়া হয় ফী, অর্থাৎ 'মধ্যে', শব্দ দিয়ে। আর দুই পরিণামের শেষ শব্দই এমন রূপে, যেখানে কাজটা অন্য কেউ করে: ইউহবারূন, তাদের আনন্দিত করা হয়; মুহদারূন, তাদের হাজির করা হয়। কোনোটিতেই দল নিজে কিছু করে না, তাদের সঙ্গে কিছু করা হয়। মাআরিফুল কুরআন দুই আয়াতের একসঙ্গে লেখা টীকায় বলে, বাগানের আনন্দ কী, কুরআন তা খুলে বলেনি, আর ৩২:১৭ আয়াতের দিকে ইঙ্গিত করে। এই মিল কেবল শব্দ দেখে করা পর্যবেক্ষণ।"
          }
        ]
      },
      {
        "h": {
          "en": "No Living Name Placed",
          "bn": "কোনো জীবিত মানুষের নাম নেই"
        },
        "p": [
          {
            "en": "None of the commentaries read for this verse attaches a hadith to it or gives an occasion of revelation; its explanation rests on the paraphrases above. This also needs saying plainly. The verse describes a party on the Day, defined by what it disbelieved and denied, and it places no living person in either party. It licenses nothing against any living person or community. A living person's denials, like his gratitude, are not finished, and the sorting belongs to Allah, as the reflection on 30:14 already notes.",
            "bn": "এ আয়াতের জন্য আনা তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো হাদীস জোড়ে না, কোনো শানে নুযূলও দেয় না। এর ব্যাখ্যা দাঁড়িয়ে আছে ওপরের ভাষ্যগুলোর উপর। আরেকটি কথাও সোজাসুজি বলা দরকার। আয়াতটি সেই দিনের একটি দলের বর্ণনা দেয়, যাদের পরিচয় তারা কী অস্বীকার করেছিল তা দিয়ে। কোনো জীবিত মানুষকে আয়াত কোনো দলেই বসায় না। কোনো জীবিত ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতিও এ আয়াত দেয় না। জীবিত মানুষের অস্বীকার যেমন শেষ হয়নি, তার শুকরিয়াও তেমনি শেষ হয়নি। বাছাইয়ের কাজ আল্লাহর, যেমনটা ৩০:১৪ আয়াতের আলোচনায় আগেই বলা আছে।"
          },
          {
            "en": "The passage does not linger here. The next verse opens with fa-: fa-subhana llahi hina tumsuna wa-hina tusbihun, so exalted is Allah when you reach the evening and when you reach the morning (30:17). After the garden and the punishment comes glorification, fixed to the hours of an ordinary day, which the reflection on 30:18 continues. The order is in the text itself: a reader who has just seen the two parties is turned, without a pause, toward praise.",
            "bn": "অংশটি এখানে থেমে থাকে না। পরের আয়াত শুরু হয় 'ফা' দিয়ে: ফাসুবহানাল্লাহি হীনা তুমসূনা ওয়া হীনা তুসবিহূন, অতএব আল্লাহ পবিত্র, যখন তোমরা সন্ধ্যায় পৌঁছাও আর যখন সকালে পৌঁছাও (৩০:১৭)। বাগান আর আযাবের পর আসে তাসবীহ, সাধারণ একটা দিনের প্রহরগুলোর সঙ্গে বাঁধা। ৩০:১৮ আয়াতের আলোচনা সেই কথাই এগিয়ে নেয়। এই ক্রম পাঠের ভেতরেই আছে। যে পাঠক এইমাত্র দুই দলকে দেখলেন, কোনো বিরতি ছাড়াই তাঁর মুখ ফিরিয়ে দেওয়া হয় প্রশংসার দিকে।"
          }
        ]
      }
    ]
  },
  "30:18": {
    "sections": [
      {
        "h": {
          "en": "Where the Praise Falls",
          "bn": "প্রশংসাটা কোথায় নামে"
        },
        "p": [
          {
            "en": "The surah has just closed a scene of the Hour. The deniers fall into despair, and people are parted into two companies: one delighted in a garden, one brought into punishment (30:12 and 30:16). Then, with no pause, the tone turns upward, so glorify Allah when you reach the evening and when you reach the morning (30:17). The verse before us completes that turn. Ma'arif al-Qur'an notes that after the terror of the resurrection the passage lifts the hearer into remembrance, just before the signs of creation open in 30:19.",
            "bn": "সূরাটি এইমাত্র কিয়ামতের একটি দৃশ্য শেষ করেছে। অস্বীকারকারীরা হতাশায় ডুবে যায়, আর মানুষ দুই দলে ভাগ হয়ে যায়: এক দল জান্নাতে আনন্দে থাকবে, আরেক দলকে হাজির করা হবে শাস্তিতে (৩০:১২ ও ৩০:১৬)। তারপর কোনো বিরতি ছাড়াই সুর ওপরের দিকে ওঠে: অতএব আল্লাহর পবিত্রতা ঘোষণা কর যখন সন্ধ্যায় উপনীত হও আর যখন সকালে উপনীত হও (৩০:১৭)। আমাদের আয়াতটি সেই মোড় ঘোরানো পূর্ণ করে। মাআরিফুল কুরআন বলে, পুনরুত্থানের ভয়াবহতার পর আয়াতগুলো শ্রোতাকে জিকিরের দিকে তুলে আনে। এর ঠিক পরেই ৩০:১৯ আয়াতে শুরু হয় সৃষ্টির নিদর্শনের বর্ণনা।"
          },
          {
            "en": "The two verses work as a pair. The first commands tasbih, the declaring of Allah free of every defect, at evening and morning (30:17); the second answers it with hamd, the praise owed to Him, and extends both across the day. Al-Muyassar gathers the whole of it in one breath: glorify Him and praise Him at these times, for to Him belong praise and thanks in the heavens and the earth, and in the night and the day. The pairing of purity and praise is the frame the verse hangs on.",
            "bn": "আয়াত দুটি জোড়া বেঁধে কাজ করে। প্রথমটি আদেশ দেয় তাসবীহের, অর্থাৎ আল্লাহকে সব ত্রুটি থেকে পবিত্র ঘোষণা করার, সন্ধ্যায় ও সকালে (৩০:১৭)। দ্বিতীয়টি তার জবাব দেয় হামদ দিয়ে, অর্থাৎ তাঁর প্রাপ্য প্রশংসা দিয়ে, আর দুটিকেই ছড়িয়ে দেয় গোটা দিনজুড়ে। মুয়াসসার পুরো কথাটা এক নিঃশ্বাসে জড়ো করে: এই সময়গুলোতে তাঁর পবিত্রতা ও প্রশংসা কর, কারণ আসমান ও যমীনে, রাতে ও দিনে সমস্ত প্রশংসা আর কৃতজ্ঞতা একমাত্র তাঁরই। পবিত্রতা আর প্রশংসার এই জোড়াই আয়াতের কাঠামো।"
          }
        ]
      },
      {
        "h": {
          "en": "Praise Filling Earth and Sky",
          "bn": "প্রশংসায় ভরা আসমান-যমীন"
        },
        "p": [
          {
            "en": "Now the claim widens past any one worshipper. At-Tabari reads to Him is praise in the heavens and the earth as praise from the whole of His creation and from none besides: in the heavens from their dwellers among the angels, and on earth from its people and every kind of creature He made in it. The praise is not waiting to be begun. It is already rising from everything that exists, in every region of the cosmos, and the believer at prayer is one more voice entering a chorus that was never silent.",
            "bn": "এবার কথাটা কোনো এক ইবাদতকারীর গণ্ডি ছাড়িয়ে যায়। তাবারী 'আসমান ও যমীনে প্রশংসা তাঁরই' কথাটার অর্থ করেন এভাবে: প্রশংসা আসে তাঁর গোটা সৃষ্টি থেকে, আর তা তাঁরই প্রাপ্য, অন্য কারও নয়। আসমানে প্রশংসা করে সেখানকার বাসিন্দা ফেরেশতারা, আর যমীনে এর অধিবাসীরা এবং সেখানে তাঁর সৃষ্ট সব রকম প্রাণী। প্রশংসা শুরু হওয়ার অপেক্ষায় নেই। যা কিছু আছে, সবকিছু থেকে, সৃষ্টির প্রতিটি কোণ থেকে তা আগে থেকেই উঠছে। নামাজে দাঁড়ানো মুমিন সেই সমবেত সুরে যোগ হওয়া আরও একটি কণ্ঠ, যে সুর কখনো থামেনি।"
          },
          {
            "en": "The earlier authorities say the same in their own words. Al-Baghawi, citing Ibn Abbas, has the inhabitants of the heavens and the earth praising Him and praying to Him. Ibn Kathir, in both his Arabic and his abridged commentary, reads the clause as meaning He is the One praised for all that He created in the heavens and on earth. The praise, on this reading, is owed not for a single favour but for the standing fact of creation itself, the sky and the ground and all they hold.",
            "bn": "আগের যুগের আলেমরাও নিজেদের ভাষায় একই কথা বলেন। বাগভী ইবন আব্বাস থেকে আনেন, আসমান ও যমীনের অধিবাসীরা তাঁর প্রশংসা করে আর তাঁর উদ্দেশেই নামাজ পড়ে। ইবন কাসীর তাঁর আরবি তাফসীর আর সংক্ষিপ্ত তাফসীর, দুটোতেই বাক্যটির অর্থ করেন: আসমান ও যমীনে তিনি যা কিছু সৃষ্টি করেছেন, তার সবকিছুর জন্য প্রশংসিত একমাত্র তিনিই। এই অর্থে প্রশংসা কোনো একটি অনুগ্রহের জন্য নয়। প্রশংসা তাঁর প্রাপ্য সৃষ্টির জন্যই, যা সবসময় চোখের সামনে আছে: এই আকাশ, এই মাটি, আর এদের মধ্যে যা কিছু আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Clause Set Apart",
          "bn": "আলাদা করে বসানো বাক্য"
        },
        "p": [
          {
            "en": "Al-Qurtubi calls the clause an interjection dropped into the middle of the speech, a parenthesis of unceasing praise for His blessings and His favours. On this first reading the words are not a command at all but a statement: praise belongs to Him always, running on without pause. He records a second view, that to Him is praise means the prayer is His, since the prayer is marked out by the reciting of al-Fatiha, which opens with praise. Al-Qurtubi judges the first the more evident of the two.",
            "bn": "কুরতুবী এই বাক্যকে বলেন কথার মাঝখানে ঢুকে পড়া এক অন্তর্বর্তী মন্তব্য, তাঁর নিয়ামত আর অনুগ্রহের জন্য অবিরাম প্রশংসার এক টুকরো। এই প্রথম পাঠে কথাগুলো কোনো আদেশই নয়, বরং এক ঘোষণা: প্রশংসা সবসময় তাঁরই, থেমে না গিয়ে চলতে থাকে। তিনি দ্বিতীয় একটি মতও তুলে ধরেন, 'প্রশংসা তাঁরই' মানে নামাজ তাঁরই, কারণ নামাজকে আলাদা করে চেনায় সূরা ফাতিহার তিলাওয়াত, যা শুরু হয় প্রশংসা দিয়ে। কুরতুবী দুটির মধ্যে প্রথমটিকেই বেশি স্পষ্ট মনে করেন।"
          },
          {
            "en": "Al-Qurtubi passes on a fine distinction from al-Mawardi. The night prayer is called by the name of tasbih and the day prayer by the name of hamd, and for a reason. By day a person moves through dealings and states that call for the praise of God; by night he is in a seclusion that calls for declaring Him far above every fault. So praise suits the daylight hours and purity suits the dark, and the verse hands each its own word. The two halves of the day are given two different tongues.",
            "bn": "কুরতুবী মাওয়ার্দী থেকে একটি সূক্ষ্ম পার্থক্য তুলে আনেন। রাতের নামাজকে বলা হয় তাসবীহ, দিনের নামাজকে হামদ, আর এর পেছনে কারণ আছে। দিনের বেলা মানুষ নানা লেনদেন আর অবস্থার মধ্য দিয়ে যায়, যা তাকে আল্লাহর প্রশংসার দিকে ডাকে। রাতে সে থাকে নির্জনে, আর সেই নির্জনতা ডাকে আল্লাহকে সব ত্রুটির ঊর্ধ্বে ঘোষণা করার দিকে। তাই দিনের আলোয় মানায় প্রশংসা, আর আঁধারে পবিত্রতা ঘোষণা। আয়াত দুটোকেই তাদের নিজ নিজ শব্দ দিয়েছে। দিনের দুই ভাগের মুখে তাই দুই আলাদা বুলি।"
          },
          {
            "en": "There is a quiet force in reading the clause as an interruption. The passage is busy commanding the believer to glorify God at set hours, and into that stream of instruction it slips a plain fact, that the praise is His in the heavens and the earth, always. The command can lapse; a servant can miss his hour. The fact does not. So the duty to praise at fixed times rests on a praise that is unbroken behind it, and the worshipper is summoned to match in his small measure what the cosmos never lets fall.",
            "bn": "বাক্যটিকে মাঝখানের বিরতি হিসেবে পড়লে এর ভেতরের এক নীরব শক্তি চোখে পড়ে। আয়াতগুলো তখন মুমিনকে নির্দিষ্ট সময়ে আল্লাহর পবিত্রতা ঘোষণার আদেশ দিচ্ছে, আর সেই আদেশের ধারার মাঝেই গুঁজে দেয় এক সরল সত্য: আসমান ও যমীনে প্রশংসা সবসময় তাঁরই। আদেশ পালনে ঢিল পড়তে পারে, বান্দার ওয়াক্ত ছুটে যেতে পারে। কিন্তু সত্যটা কখনো ছুটে যায় না। তাই নির্দিষ্ট সময়ে প্রশংসার দায়িত্বের পেছনে আছে এক অবিরাম প্রশংসা। মহাবিশ্ব যে প্রশংসা কখনো থামতে দেয় না, বান্দাকে ডাকা হচ্ছে নিজের ছোট সাধ্যে তার সঙ্গে তাল মেলাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Marking the Hours",
          "bn": "ওয়াক্তের চিহ্ন"
        },
        "p": [
          {
            "en": "Four moments are named across the pair, and each is a joint in the day. Evening when you reach it and morning when you reach it stand in 30:17; then ashiyyan, the late part of the day, and hina tuzhiruna, when you enter the noon, close 30:18. At-Tabari reads ashiyyan as the glorifying due at the afternoon prayer and the last phrase as the entering of the time of zuhr. The sweep of the two verses lays a hand on the whole arc of a day, from its edges to its middle.",
            "bn": "দুই আয়াত মিলে চারটি মুহূর্তের নাম আসে, আর প্রতিটি মুহূর্ত দিনের একেকটি সন্ধিক্ষণ। সন্ধ্যায় উপনীত হওয়া আর সকালে উপনীত হওয়া আছে ৩০:১৭ আয়াতে। তারপর ৩০:১৮ আয়াত শেষ হয় দুটি কথায়: আশিয়্যান, অর্থাৎ দিনের শেষভাগ, আর হীনা তুযহিরূন, অর্থাৎ যখন তোমরা দুপুরে প্রবেশ করো। তাবারী আশিয়্যানকে ধরেন আসরের নামাজে প্রাপ্য তাসবীহ, আর শেষ কথাটিকে যুহরের ওয়াক্তে প্রবেশ। এভাবে দুই আয়াত গোটা দিনটাকেই ছুঁয়ে যায়, তার দুই প্রান্ত থেকে মাঝখান পর্যন্ত।"
          },
          {
            "en": "Al-Baghawi gives the same two readings: ashiyyan is to pray to God in the afternoon, the asr prayer, and when you enter the noon is the zuhr prayer. As-Sa'di gathers all of it: these are the five times of the five daily prayers, and at each God has commanded His servants both to glorify and to praise. He adds that the command reaches past the obligatory prayers to the recommended too, the morning and evening remembrances and the words said after the prayer.",
            "bn": "বাগভী একই দুটি ব্যাখ্যা দেন: আশিয়্যান মানে বিকেলে আল্লাহর উদ্দেশে নামাজ পড়া, অর্থাৎ আসরের নামাজ, আর 'যখন তোমরা দুপুরে প্রবেশ করো' মানে যুহরের নামাজ। সা'দী সবকিছু একসঙ্গে বলেন: এগুলো পাঁচ ওয়াক্ত নামাজের পাঁচটি সময়, আর প্রতিটি সময়ে আল্লাহ তাঁর বান্দাদের পবিত্রতা ঘোষণা আর প্রশংসা, দুটোরই আদেশ দিয়েছেন। তিনি আরও বলেন, এ আদেশ ফরজ নামাজ ছাড়িয়ে মুস্তাহাব আমল পর্যন্তও পৌঁছায়: সকাল-সন্ধ্যার জিকির, আর নামাজের পরে পড়ার জিকিরগুলো।"
          },
          {
            "en": "Al-Qurtubi lingers over the word ashiyy itself. Drawing on the lexicographer al-Jawhari, he notes that ashiyy and ashiyya name the span from the maghrib prayer to the dark of late evening, and he traces the fine shades the Arabs gave the hour. Qatada, for his part, reads the four words of the two verses as four prayers plainly: maghrib, then fajr, then asr, then zuhr. Whether the word is weighed for its grammar or its worship, it keeps pointing at a real, locatable time in the turning day.",
            "bn": "কুরতুবী 'আশিয়্য' শব্দটির ওপরেই খানিক থামেন। অভিধানবিদ জাওহারীর সূত্রে তিনি বলেন, আশিয়্য ও আশিয়্যা বোঝায় মাগরিবের নামাজ থেকে রাতের অন্ধকার গাঢ় হওয়া পর্যন্ত সময়টা। এ সময়ের নানা সূক্ষ্ম ভাগ আরবরা কীভাবে করত, তা-ও তিনি দেখান। অন্যদিকে কাতাদা দুই আয়াতের চারটি শব্দকে সোজাসুজি চার নামাজ হিসেবে পড়েন: মাগরিব, তারপর ফজর, তারপর আসর, তারপর যুহর। শব্দটিকে ব্যাকরণ দিয়ে মাপা হোক বা ইবাদত দিয়ে, প্রতিবারই তা দিনের এমন এক বাস্তব সময়ের দিকে ইশারা করে, যা চিনে নেওয়া যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Are the Prayers Named Here?",
          "bn": "এখানে কি নামাজের নাম আছে?"
        },
        "p": [
          {
            "en": "Here the commentators stake out a famous claim. At-Tabari reports that Nafi ibn al-Azraq asked Ibn Abbas whether the times of the five prayers are found in the Book of God, and he said yes. He then read these words onto them: when you reach the evening is maghrib, when you reach the morning is fajr, ashiyyan is asr, and when you enter the noon is zuhr. The fifth, isha, he drew from a separate verse that names the prayer of isha (24:58). Mujahid and others carry the same mapping.",
            "bn": "এখানে তাফসীরকারেরা এক বিখ্যাত দাবি তোলেন। তাবারী বর্ণনা করেন, নাফি ইবন আল-আযরাক ইবন আব্বাসকে জিজ্ঞেস করেছিলেন, পাঁচ ওয়াক্ত নামাজের সময় কি আল্লাহর কিতাবে আছে? তিনি বললেন, হ্যাঁ। তারপর তিনি আয়াতের শব্দগুলো একেকটি নামাজের সঙ্গে মিলিয়ে দেখালেন: 'যখন সন্ধ্যায় উপনীত হও' মানে মাগরিব, 'যখন সকালে' ফজর, আশিয়্যান আসর, আর 'যখন দুপুরে প্রবেশ করো' যুহর। পঞ্চম নামাজ এশা তিনি নেন আরেকটি আয়াত থেকে, যেখানে এশার নামাজের নাম আছে (২৪:৫৮)। মুজাহিদ ও অন্যরাও একইভাবে মিলিয়েছেন।"
          },
          {
            "en": "Yet this is tafsir reading a sense into the words, not the plain wording itself. Ma'arif al-Qur'an says as much: the prayer is not named as such in the verse, so every kind of worship, in act or in speech, falls within it, and the prayer is only the foremost of these. Ibn Kathir reads the same two time-words without naming a prayer at all, taking ashiyyan as the hour of deepest dark and izhar as the brightest point of the day, a glory owed to the Maker of light and shade. The command to praise Him holds either way.",
            "bn": "তবে এটা তাফসীর: শব্দের ভেতর থেকে একটি অর্থ বের করে আনা, শব্দের সরাসরি কথা নয়। মাআরিফুল কুরআনও তা-ই বলে: আয়াতে নামাজের নাম সরাসরি নেই, তাই কাজে বা কথায় সব রকম ইবাদতই এর ভেতরে পড়ে, আর নামাজ তার মধ্যে প্রধান। ইবন কাসীর এই দুটি সময়-বাচক শব্দ কোনো নামাজের নাম না নিয়েই পড়েন। আশিয়্যান তাঁর কাছে সবচেয়ে গাঢ় অন্ধকারের সময়, আর ইযহার দিনের সবচেয়ে উজ্জ্বল মুহূর্ত। দুটোই আলো ও ছায়ার স্রষ্টার মহিমা ঘোষণার সময়। তাঁর প্রশংসার আদেশ দুই ব্যাখ্যাতেই বহাল থাকে।"
          },
          {
            "en": "One more voice rounds out the count. Hasan al-Basri held that when you reach the evening takes in both the maghrib and the isha prayers at once, which lets the single phrase carry two of the five. The readings differ on which word holds which prayer, and on whether the prayers are in the wording at all. What none of them touches is the duty itself. Whether the verse maps five prayers or commands a praise without limit, the servant is left with the same charge: turn to God through the whole turning of the day.",
            "bn": "আরও একটি মত হিসাবটা পূর্ণ করে। হাসান আল-বসরী মনে করতেন, 'যখন সন্ধ্যায় উপনীত হও' কথাটা মাগরিব আর এশা দুই নামাজকেই একসঙ্গে ধরে। ফলে একটিমাত্র বাক্যেই পাঁচের মধ্যে দুই নামাজ এসে যায়। কোন শব্দে কোন নামাজ, আর শব্দের ভেতরে আদৌ নামাজের কথা আছে কি না, এ নিয়ে ব্যাখ্যাগুলো ভিন্ন। কিন্তু দায়িত্বটা নিয়ে কোনো দ্বিমত নেই। আয়াতে পাঁচ ওয়াক্ত নামাজের হিসাব থাকুক বা সীমাহীন প্রশংসার আদেশ, বান্দার কাঁধে একই দায়িত্ব: দিনের প্রতিটি পালাবদলে আল্লাহর দিকে ফেরা।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Evening Leads",
          "bn": "সন্ধ্যা কেন আগে"
        },
        "p": [
          {
            "en": "The order of the words repays attention. Evening is set before morning, and Ma'arif al-Qur'an gives the reason: in the reckoning of Islam the day turns at sunset, so evening comes first and the date changes at maghrib. Al-Qurtubi notes the same, that the sequence opens with the maghrib prayer because the night runs ahead of the day. He contrasts it with Surat al-Isra, which opens its own prayer-list with zuhr, since zuhr was the first prayer Jibril led the Prophet in.",
            "bn": "শব্দগুলোর ক্রমও খেয়াল করার মতো। আয়াতে সন্ধ্যা এসেছে সকালের আগে, আর মাআরিফুল কুরআন এর কারণ বলে: ইসলামের হিসাবে দিন শুরু হয় সূর্যাস্তে, তাই সন্ধ্যা আসে আগে, আর তারিখ বদলায় মাগরিবে। কুরতুবীও একই কথা বলেন: তালিকা শুরু হয়েছে মাগরিবের নামাজ দিয়ে, কারণ রাত দিনের আগে আসে। তিনি এর সঙ্গে তুলনা করেন সূরা বনী ইসরাইলের। সেখানে নামাজের তালিকা শুরু হয়েছে যুহর দিয়ে, কারণ জিবরীল নবী ﷺ-কে প্রথম যে নামাজ পড়িয়েছিলেন, তা ছিল যুহর।"
          },
          {
            "en": "The afternoon then comes before the noon, which also asks for an explanation. Ma'arif al-Qur'an points to the asr prayer being the middle prayer, the one the Qur'an singles out for special care in 2:238, and to its falling at an hour when people are deep in their work and most apt to let it slip. Putting asr ahead of zuhr in the verse lends it the very weight that its timing threatens to take away. The order is not loose; it teaches.",
            "bn": "এরপর বিকেল এসেছে দুপুরের আগে, এরও ব্যাখ্যা দরকার। মাআরিফুল কুরআন দেখায়, আসরই মধ্যবর্তী নামাজ, যার ব্যাপারে কুরআন ২:২৩৮ আয়াতে বিশেষ যত্ন নিতে বলেছে। তা ছাড়া আসরের সময়টা এমন, যখন মানুষ কাজে ডুবে থাকে আর নামাজ ছুটে যাওয়ার ভয় সবচেয়ে বেশি। আয়াতে আসরকে যুহরের আগে রাখায় আসর ঠিক সেই গুরুত্ব পায়, যা তার সময়ের কারণে হারিয়ে যাওয়ার আশঙ্কা থাকে। এই ক্রম এলোমেলো নয়, এর ভেতরেও শিক্ষা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Said at Dawn and Dusk",
          "bn": "সকাল-সন্ধ্যায় যা পড়া হয়"
        },
        "p": [
          {
            "en": "One narration ties these verses to a daily practice. Abu Dawud records it in his Sunan (5076), from Ibn Abbas, as words of the Prophet ﷺ about saying 30:17 to 30:19 in the morning and again in the evening. He gives no grading beside it, so it is mentioned here only for its topic, and nothing in this reflection is built on it. Ibn Kathir and Ma'arif al-Qur'an both bring the narration at this passage.",
            "bn": "একটি বর্ণনা এই আয়াতগুলোকে প্রতিদিনের এক আমলের সঙ্গে জুড়ে দেয়। আবু দাউদ তাঁর সুনানে (৫০৭৬) ইবন আব্বাস থেকে এটি এনেছেন, সকালে আর আবার সন্ধ্যায় ৩০:১৭ থেকে ৩০:১৯ পড়া নিয়ে নবী ﷺ-এর কথা হিসেবে। এর পাশে তিনি কোনো মান উল্লেখ করেননি। তাই এখানে শুধু বিষয়টুকুর উল্লেখ থাকল, এ আলোচনার কিছুই এর উপর দাঁড় করানো হয়নি। ইবন কাসীর আর মাআরিফুল কুরআন দুটিই এ অংশের আলোচনায় বর্ণনাটি এনেছে।"
          },
          {
            "en": "Two further threads sit around the verse without being fastened to it. Ibn Kathir relays from Ahmad, through Muadh ibn Anas, a report raised to the Prophet ﷺ about Ibrahim (AS) and the praise of him in 53:37, and Ma'arif al-Qur'an brings it too. Ibn Kathir gives no grading beside it, so only its topic is mentioned here, and nothing is built on it. And al-Baghawi, under the verse, gathers several reports on the general merit of glorifying and praising God, such as saying subhan Allah wa bihamdihi a hundred times; these are not tied to this verse in particular, but they breathe its spirit.",
            "bn": "আয়াতটির আশপাশে আরও দুটি প্রসঙ্গ আছে, যদিও সেগুলো এর সঙ্গে সরাসরি বাঁধা নয়। ইবন কাসীর আহমাদ থেকে, মুআয ইবন আনাসের সূত্রে, নবী ﷺ-এর কথা হিসেবে একটি বর্ণনা আনেন। বিষয় ইবরাহীম (আঃ) আর ৫৩:৩৭ আয়াতে তাঁর প্রশংসা। মাআরিফুল কুরআনও এটি এনেছে। ইবন কাসীর এর পাশে কোনো মান উল্লেখ করেননি। তাই এখানে শুধু বিষয়টুকুর উল্লেখ থাকল, এর উপর কিছু দাঁড় করানো হয়নি। আর বাগভী এই আয়াতের আলোচনায় আল্লাহর পবিত্রতা ও প্রশংসার সাধারণ ফযিলত নিয়ে কয়েকটি বর্ণনা জড়ো করেছেন, যেমন একশো বার 'সুবহানাল্লাহি ওয়া বিহামদিহি' বলা। এগুলো বিশেষভাবে এই আয়াতের সঙ্গে যুক্ত নয়, তবে এদের মধ্যে আয়াতেরই প্রাণ বইছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Joining What Never Stops",
          "bn": "অবিরাম প্রশংসায় শামিল হওয়া"
        },
        "p": [
          {
            "en": "Step back and the verse hands the believer a shape for the day. Its hours are not a flat stretch of time but a series of turnings, and at each turning there is a word to be said. The day is not asked to stop for worship; worship is woven into its joints, at its edges and at its heights, so that no long stretch passes with the heart turned away. A life lived like this is bracketed by remembrance and punctuated by it, never left to run on empty.",
            "bn": "একটু দূর থেকে দেখলে বোঝা যায়, আয়াত মুমিনের হাতে দিনটার একটা কাঠামো তুলে দেয়। দিনের সময়গুলো একটানা সমান কোনো বিস্তার নয়, বরং পরপর কয়েকটি মোড়, আর প্রতিটি মোড়ে বলার মতো একটা কথা আছে। ইবাদতের জন্য দিনকে থামিয়ে দিতে বলা হয়নি। ইবাদত বরং বোনা আছে দিনের জোড়ে জোড়ে, তার দুই প্রান্তে আর ভরদুপুরে, যাতে অন্তর আল্লাহ থেকে মুখ ফিরিয়ে লম্বা সময় কাটিয়ে না দেয়। এভাবে কাটানো জীবনের শুরু আর শেষ জিকিরে ঘেরা, মাঝেও থেমে থেমে জিকির। সে জীবন কখনো খালি হয়ে চলে না।"
          },
          {
            "en": "And the verse has already told the believer that he is not alone in it. The praise he offers belongs, first and last, to the One it names, and it is rising from the heavens and the earth whether he joins it or not. To say it at his own appointed hours is to fall into step with the angels above and every creature below, to let his small voice be carried on a praise that fills all space and keeps no silence. The day, rightly held, becomes a long act of worship with its seams showing.",
            "bn": "আর আয়াত মুমিনকে আগেই জানিয়ে দিয়েছে, এ কাজে সে একা নয়। সে যে প্রশংসা করে, তা শুরু থেকে শেষ পর্যন্ত সেই সত্তারই প্রাপ্য, আয়াত যাঁর কথা বলছে। আর সে যোগ দিক বা না দিক, সেই প্রশংসা আসমান ও যমীন থেকে উঠছেই। নিজের নির্ধারিত সময়ে তা বলা মানে ওপরের ফেরেশতা আর নিচের প্রতিটি সৃষ্টির সঙ্গে তাল মেলানো। নিজের ক্ষীণ কণ্ঠটা তখন মিশে যায় এমন এক প্রশংসায়, যা সারা মহাশূন্য ভরে রাখে, কখনো থামে না। দিনটাকে ঠিকভাবে ধরে রাখলে পুরো দিনটাই হয়ে ওঠে এক দীর্ঘ ইবাদত, যার প্রতিটি জোড় স্পষ্ট চোখে পড়ে।"
          }
        ]
      }
    ]
  },
  "30:20": {
    "sections": [
      {
        "h": {
          "en": "Proofs Laid Before the Doubter",
          "bn": "সন্দিহানের সামনে প্রমাণ"
        },
        "p": [
          {
            "en": "Wa min ayatihi an khalaqakum min turabin thumma idha antum basharun tantashirun: and of His signs is that He created you from dust; then, suddenly, you were human beings spreading out. It follows 30:19, which ends: and thus will you be brought out. That verse spoke of the living brought out of the dead and of dead earth given life. This verse turns to the listener's own beginning. Its subject is not something in the sky or in the field but the person hearing it.",
            "bn": "ওয়া মিন আয়াতিহী আন খালাকাকুম মিন তুরাবিন সুম্মা ইযা আনতুম বাশারুন তানতাশিরূন: তাঁর নিদর্শনের মধ্যে আছে এই যে, তিনি তোমাদের মাটি থেকে সৃষ্টি করেছেন, তারপর হঠাৎই তোমরা মানুষ হয়ে ছড়িয়ে পড়ছ। আয়াতটি এসেছে ৩০:১৯-এর ঠিক পরে, যার শেষ কথা: আর এভাবেই তোমাদের বের করা হবে। আগের আয়াতে ছিল মৃত থেকে জীবিত বের করার কথা, মরা মাটিকে প্রাণ দেওয়ার কথা। এ আয়াত চোখ ফেরায় শ্রোতার নিজের শুরুর দিকে। এর বিষয় আকাশের বা খেতের কোনো জিনিস নয়, যে শুনছে সে নিজেই।"
          },
          {
            "en": "At-Tabari glosses ayatihi as His hujaj, His proofs, and says what they prove: that He is able to do whatever He wills, O people, of bringing into being and causing to pass away, of creating and annihilating. Al-Qurtubi calls them marks of His lordship and His oneness. Ibn Kathir and al-Muyassar use one phrase: signs that point to His greatness and the perfection of His power. As-Sa'di notes that the enumeration of His signs begins here; the articles on 30:21 and 30:22 follow the rest.",
            "bn": "আয়াতিহী শব্দের ব্যাখ্যায় তাবারী বলেন হুজাজ, অর্থাৎ তাঁর প্রমাণসমূহ। এসব প্রমাণ কী প্রমাণ করে, তাও তিনি বলে দেন: হে মানুষ, অস্তিত্বে আনা আর বিলীন করা, সৃষ্টি করা আর নিশ্চিহ্ন করা, যা-ই তিনি চান, সবই তিনি করতে পারেন। কুরতুবী এগুলোকে বলেন তাঁর রুবুবিয়্যাত ও একত্বের চিহ্ন। ইবন কাসীর আর মুয়াসসারের ভাষা একই: এমন নিদর্শন, যা দেখিয়ে দেয় তাঁর মহত্ত্ব আর তাঁর ক্ষমতার পূর্ণতা। সা'দী জানান, তাঁর নিদর্শনগুলোর গণনা এখান থেকেই শুরু। সেই ধারার বাকিটা ৩০:২১ ও ৩০:২২ আয়াতের আলোচনায় আগেই এসেছে।"
          },
          {
            "en": "Ma'arif al-Qur'an places the verse inside the surah's argument. After the opening account of the war between the Romans and the Persians, it says, the surah named excessive love of material life as the cause of heedlessness, cleared away misgivings about the resurrection and the reckoning, and urged the reader to look first within himself and then at what became of those who lived before. Then come six manifestations of Allah's power and wisdom. Here, it says, signs means signs of divine omnipotence, and this verse gives the first.",
            "bn": "মাআরিফুল কুরআন আয়াতটিকে সূরার যুক্তির ধারায় বসিয়ে দেখে। সূরার শুরুতে রোম ও পারস্যের যুদ্ধের খবর। তারপর, মাআরিফুল কুরআনের ভাষায়, সূরাটি বলেছে মানুষের গাফলতির কারণ দুনিয়ার জীবনের প্রতি অতিরিক্ত ভালোবাসা। পুনরুত্থান আর হিসাব নিয়ে সংশয় দূর করেছে। পাঠককে বলেছে আগে নিজের ভেতরে তাকাতে, তারপর আগের লোকদের পরিণতির দিকে। এরপর আসে আল্লাহর ক্ষমতা ও প্রজ্ঞার ছয়টি প্রকাশ। এখানে নিদর্শন মানে ঐশী ক্ষমতার নিদর্শন, আর এ আয়াতে আছে তার প্রথমটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Said to You, Done to Adam",
          "bn": "বলা তোমাদের, করা আদমের সঙ্গে"
        },
        "p": [
          {
            "en": "Who was made from dust? Every commentary gathered for this verse gives the same answer: Adam (AS). At-Tabari reports it from Qatada, the creation of Adam from dust. Ibn Kathir and al-Muyassar write that He created your father Adam from dust. Al-Baghawi says He created your origin, meaning Adam; as-Sa'di, the origin of the progeny. There is no dispute on the point. What the commentators take time to explain is why a deed done to one man is addressed to all his descendants as you.",
            "bn": "মাটি থেকে কাকে বানানো হয়েছিল? এ আয়াতের জন্য সংগৃহীত সব তাফসীরের উত্তর এক: আদম (আঃ)-কে। তাবারী কাতাদা থেকে বর্ণনা করেন, এ হলো মাটি থেকে আদমের সৃষ্টি। ইবন কাসীর ও মুয়াসসার লেখেন, তিনি তোমাদের পিতা আদমকে মাটি থেকে সৃষ্টি করেছেন। বাগাভী বলেন, তোমাদের মূলকে, অর্থাৎ আদমকে। সা'দীর ভাষায়, বংশধারার মূলকে। এ নিয়ে কোনো মতভেদ নেই। তাফসীরকারেরা যেটা খুলে বলেন তা হলো, একজন মানুষের সঙ্গে করা কাজ কেন তাঁর সব বংশধরকে 'তোমাদের' বলে শোনানো হলো।"
          },
          {
            "en": "At-Tabari's answer is a habit of Arabic speech. He described them as created from dust, he says, because that was His act with their father Adam, in the way the Arabs address a person with what was done to his forebears, saying: we did to you, and we did. In that idiom, what was done to the forebears is told to their descendants as done to them, because the line is one. At-Tabari adds that he has explained this manner of address earlier.",
            "bn": "তাবারীর উত্তর আরবদের কথা বলার এক রীতি। তিনি বলেন, তাদের মাটি থেকে সৃষ্টি বলা হয়েছে, কারণ কাজটি আল্লাহ করেছিলেন তাদের পিতা আদমের সঙ্গে। আরবরা কাউকে সম্বোধন করে তার পূর্বপুরুষের সঙ্গে যা করা হয়েছে তা দিয়ে, যেমন তারা বলে: আমরা তোমাদের সঙ্গে এই করেছি, ওই করেছি। বংশধারা যেহেতু একটাই, বাপ-দাদার সঙ্গে যা ঘটেছে তা বংশধরদের শোনানো হয় তাদের নিজেদের ঘটনা হিসেবে। তাবারী জানান, এ ধরনের সম্বোধনের ব্যাখ্যা তিনি তাঁর তাফসীরে আগেই দিয়েছেন।"
          },
          {
            "en": "Al-Qurtubi makes the same point in a short clause: wa-l-far'u ka-l-asl, and the branch is like the root. For the fuller discussion he sends the reader back to Surah al-An'am, where 6:2 says it is He who created you from clay. He also parses the sentence. An khalaqakum, that He created you, stands in the nominative as its subject, the mubtada', and he says the same of an khalaqa lakum in the next verse. Read that way, what the sentence calls a sign is neither the dust nor Adam but an act: that He created.",
            "bn": "কুরতুবী একই কথা বলেন ছোট্ট এক বাক্যে: ওয়াল ফারউ কাল আসল, শাখা মূলেরই মতো। বিস্তারিত আলোচনার জন্য তিনি পাঠককে পাঠান সূরা আনআমে, যেখানে ৬:২ আয়াত বলছে, তিনিই তোমাদের মাটি থেকে সৃষ্টি করেছেন। বাক্যের গঠনও তিনি খুলে দেখান। আন খালাকাকুম, অর্থাৎ 'তিনি তোমাদের সৃষ্টি করেছেন', এ অংশটিই বাক্যের মুবতাদা, যাকে নিয়ে কথা। পরের আয়াতের আন খালাকা লাকুম সম্পর্কেও তাঁর একই কথা। তাহলে বাক্যটি যাকে নিদর্শন বলছে, তা মাটিও নয়, আদমও নয়। নিদর্শন হলো একটি কাজ: তাঁর সৃষ্টি করা।"
          }
        ]
      },
      {
        "h": {
          "en": "Earth, the Lowliest Element",
          "bn": "সবচেয়ে নিচু উপাদান মাটি"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an finds the sign in the material itself. Man, the most distinguished of creatures, whom it calls the ruler of the universe, is made from the most inferior of the elements. Of the four well-known elements, water, fire, air and earth, earth alone has not the slightest sense, sensation or movement; the others at least move. Yet this, it says, is the element Allah chose for the creation of human beings. The verse sets the most honoured creature beside the humblest stuff, and lets the gap speak.",
            "bn": "মাআরিফুল কুরআন নিদর্শনটা খোঁজে উপাদানের ভেতরেই। মানুষ সৃষ্টির মধ্যে সবচেয়ে মর্যাদাবান, মাআরিফুল কুরআনের ভাষায় বিশ্বজগতের শাসক। অথচ তাকে বানানো হয়েছে সবচেয়ে নিচু উপাদান থেকে। পরিচিত চারটি উপাদান হলো পানি, আগুন, বাতাস আর মাটি। এর মধ্যে কেবল মাটিরই সামান্যতম অনুভূতি, চেতনা বা নড়াচড়া নেই। বাকিগুলো অন্তত নড়ে। তবু মানুষ সৃষ্টির জন্য আল্লাহ বেছে নিয়েছেন এই উপাদানটিকেই। আয়াতটি সবচেয়ে সম্মানিত সৃষ্টিকে দাঁড় করায় সবচেয়ে সাধারণ উপাদানের পাশে, আর মাঝের ব্যবধানটাই কথা বলে।"
          },
          {
            "en": "The same passage turns to Iblis. He was misled by his arrogance, Ma'arif says, regarding himself as superior to man because he was made of fire. What he failed to understand was that greatness and superiority are awarded by Allah, who is free to give them to whomever He chooses. The Qur'an records the claim in 7:12: I am better than him; You created me from fire and created him from clay. On Ma'arif's reading the rank was never in the material at all, but in Allah's choice.",
            "bn": "একই আলোচনায় আসে ইবলীসের কথা। মাআরিফুল কুরআন বলে, অহংকারই তাকে পথভ্রষ্ট করেছিল। আগুনের তৈরি বলে সে নিজেকে মানুষের চেয়ে শ্রেষ্ঠ ভেবেছিল। সে বোঝেনি যে মর্যাদা আর শ্রেষ্ঠত্ব আল্লাহর দান, যাকে খুশি তিনি তা দেন। কুরআন ৭:১২ আয়াতে তার দাবিটা তুলে ধরেছে: আমি তার চেয়ে উত্তম, আমাকে সৃষ্টি করেছ আগুন থেকে আর তাকে সৃষ্টি করেছ কাদা থেকে। মাআরিফুল কুরআনের ব্যাখ্যায় মর্যাদা কখনো উপাদানে ছিলই না, ছিল আল্লাহর বেছে নেওয়ায়।"
          },
          {
            "en": "Ma'arif then gives two ways of reading you. Creation from earth is obvious with reference to Adam, the father of all mankind: he was made from clay, so all his progeny are created from it indirectly. It may also be said of every man and woman directly, since each is created from a drop whose ingredients have their origin, for the most part, in the earth. On either reading the verse speaks to each listener about their own body. The stages between the drop and the child are traced in 22:5 and 40:67.",
            "bn": "এরপর মাআরিফুল কুরআন 'তোমাদের' শব্দটি পড়ার দুটি পথ দেখায়। আদমের দিক থেকে মাটি থেকে সৃষ্টির কথা স্পষ্ট। তিনি সব মানুষের পিতা, তাঁকে বানানো হয়েছিল কাদা থেকে, তাই তাঁর বংশধরেরাও পরোক্ষভাবে কাদা থেকেই সৃষ্ট। আবার প্রত্যেক নারী-পুরুষের বেলায়ও কথাটা সরাসরি খাটে। প্রত্যেকের সৃষ্টি এমন এক বিন্দু থেকে, যার উপাদানের বেশিরভাগের উৎস মাটি। যেভাবেই পড়া হোক, আয়াতটি প্রত্যেক শ্রোতাকে তার নিজের দেহের কথাই বলছে। বিন্দু থেকে শিশু পর্যন্ত ধাপগুলোর বিবরণ আছে ২২:৫ ও ৪০:৬৭ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Then, All at Once, Spreading",
          "bn": "তারপর হঠাৎ ছড়িয়ে পড়া"
        },
        "p": [
          {
            "en": "Thumma idha antum basharun tantashirun. The English translation printed with the verse renders the opening then, suddenly; Ibn Kathir's abridged English has and then, behold. The commentators gloss the last verb in different words. At-Tabari says tatasarrafun, you move about and go about your affairs, and applies it to the offspring of the man made from dust; Qatada, in the report he cites, says simply: his offspring. Al-Baghawi says tanbasituna fi l-ard, you spread out in the earth.",
            "bn": "সুম্মা ইযা আনতুম বাশারুন তানতাশিরূন। আয়াতের সঙ্গে ছাপা ইংরেজি অনুবাদে শুরুটা এসেছে 'তারপর হঠাৎ' অর্থে, আর ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে 'তারপর দেখো'। শেষ ক্রিয়াটির ব্যাখ্যা তাফসীরকারেরা দেন ভিন্ন ভিন্ন শব্দে। তাবারী বলেন তাতাসাররাফূন: তোমরা চলাফেরা করো, নিজেদের কাজকর্মে লেগে থাকো। কথাটা তিনি খাটান মাটি থেকে সৃষ্ট সেই মানুষের বংশধরদের ওপর। তাঁর উদ্ধৃত বর্ণনায় কাতাদা শুধু বলেন: তাঁর বংশধরেরা। বাগাভী বলেন তানবাসিতূনা ফিল আরদ: তোমরা পৃথিবীতে ছড়িয়ে পড়ো।"
          },
          {
            "en": "Al-Muyassar adds a purpose: then you are human beings who multiply, spreading out in the earth, seeking of Allah's bounty. Its wording looks ahead to 30:23, where the seeking of His bounty is itself named a sign. As-Sa'di dwells on the unity behind the spread: the One who created you from a single origin and a single material, and scattered you through the regions of the earth and its corners. The glosses differ in emphasis, not in meaning; number, movement and livelihood all fit a single verb.",
            "bn": "মুয়াসসার এতে একটি উদ্দেশ্য যোগ করে: তারপর তোমরা মানুষ, বংশবৃদ্ধি করে পৃথিবীতে ছড়িয়ে পড়ছ, আল্লাহর অনুগ্রহ খুঁজে বেড়াচ্ছ। ৩০:২৩-এ অনুগ্রহ খোঁজাকেই আলাদা একটি নিদর্শন বলা হয়েছে, মুয়াসসারের ভাষা সেদিকেই আগাম ইশারা দেয়। সা'দী জোর দেন ছড়িয়ে পড়ার পেছনের ঐক্যের ওপর: যিনি তোমাদের এক মূল আর এক উপাদান থেকে সৃষ্টি করেছেন, আর ছড়িয়ে দিয়েছেন পৃথিবীর নানা অঞ্চলে, তার আনাচে-কানাচে। এসব ব্যাখ্যার পার্থক্য জোরের, অর্থের নয়। সংখ্যায় বাড়া, চলাফেরা আর জীবিকা, সবই এক ক্রিয়ার ভেতরে ধরে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "From Weak Infant to Builder",
          "bn": "দুর্বল শিশু থেকে নগরের নির্মাতা"
        },
        "p": [
          {
            "en": "Ibn Kathir draws the widest picture of the spreading. He names the dust and the stages after it, then stays with life after birth. The child leaves its mother's womb small, weak in strength and movement. The longer it lives, the more its powers are completed, until it builds cities and fortresses, travels the regions of the earth, rides the backs of the seas, goes round the world, earns and gathers wealth. It has thought and depth, shrewdness and cunning, opinion and knowledge, and breadth in the affairs of this world and the next, each by his own measure.",
            "bn": "ছড়িয়ে পড়ার সবচেয়ে বড় ছবিটা আঁকেন ইবন কাসীর। মাটি থেকে শুরু আর তার পরের ধাপগুলোর উল্লেখ করে তিনি থামেন জন্মের পরের জীবনে। শিশু মায়ের পেট থেকে বের হয় ছোট্ট হয়ে, শক্তিতে আর নড়াচড়ায় দুর্বল। যত দিন বাঁচে, তার শক্তি তত পূর্ণ হয়। একসময় সে নগর আর দুর্গ গড়ে, দেশ-দেশান্তরে সফর করে, সাগরের পিঠে চড়ে, পৃথিবী ঘুরে বেড়ায়, উপার্জন করে, সম্পদ জমায়। তার থাকে চিন্তা আর গভীরতা, বুদ্ধির ধার আর কৌশল, মত আর জ্ঞান, দুনিয়া ও আখিরাতের কাজে প্রশস্ততা, প্রত্যেকের নিজ নিজ মাপে।"
          },
          {
            "en": "Then he turns the picture into praise: glory to Him who empowered them, set them moving, put them to their tasks and turned them about in the many kinds of livelihood and earning, and made them differ in knowledge and thought, in beauty and ugliness, in wealth and poverty, in felicity and wretchedness. That is why, he says, Allah said: and of His signs is that He created you from dust. On his reading the sign is not only that dust became a person, but that it became so many different people.",
            "bn": "তারপর ছবিটাকে তিনি তাসবীহে পরিণত করেন: পবিত্র তিনি, যিনি তাদের সক্ষম করেছেন, চলার পথে নামিয়েছেন, কাজে লাগিয়েছেন, জীবিকা আর উপার্জনের নানা পথে ঘুরিয়েছেন। আর তাদের মধ্যে পার্থক্য রেখেছেন জ্ঞানে ও চিন্তায়, সৌন্দর্যে ও কদর্যতায়, প্রাচুর্যে ও দারিদ্র্যে, সৌভাগ্যে ও দুর্ভাগ্যে। এ জন্যই, তিনি বলেন, আল্লাহ বলেছেন: তাঁর নিদর্শনের মধ্যে আছে এই যে, তিনি তোমাদের মাটি থেকে সৃষ্টি করেছেন। তাঁর পাঠে নিদর্শন শুধু এটুকু নয় যে মাটি মানুষ হলো। নিদর্শন এও যে, সেই মাটি হলো এত রকমের মানুষ।"
          },
          {
            "en": "Ibn Kathir then cites the narration of Abu Musa (RA) about a handful taken from the whole earth, recorded by Ahmad, Abu Dawud and at-Tirmidhi, who grades it hasan sahih; the article on 15:28 quotes it in full from at-Tirmidhi. Neither the narration nor Ibn Kathir's list gives anyone licence to rank people by colour, lineage or looks. He names the differences as Allah's doing and a reason to glorify Him, not a scale for people to measure each other by. The article on 30:22 closes on the same point.",
            "bn": "এরপর ইবন কাসীর আবু মূসা (রাঃ)-এর সেই বর্ণনাটি আনেন, যেখানে আছে সারা পৃথিবী থেকে নেওয়া এক মুঠো মাটির কথা। আহমাদ, আবু দাউদ ও তিরমিযী এটি বর্ণনা করেছেন, আর তিরমিযী একে হাসান সহীহ বলেছেন। ১৫:২৮ আয়াতের আলোচনায় তিরমিযী থেকে পুরো বর্ণনাটি উদ্ধৃত আছে। এ বর্ণনা বা ইবন কাসীরের তালিকা, কোনোটাই গায়ের রং, বংশ বা চেহারা দিয়ে মানুষকে ছোট-বড় করার অনুমতি দেয় না। ইবন কাসীর পার্থক্যগুলোকে বলেন আল্লাহর কাজ, তাঁর তাসবীহের কারণ। একে অন্যকে মাপার দাঁড়িপাল্লা হিসেবে নয়। ৩০:২২ আয়াতের আলোচনাও শেষ হয়েছে এই কথায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Created for Nothing",
          "bn": "অনর্থক সৃষ্টি নয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi reads tantashirun from yet another side. Then you are, he says, 'uqala' natiqun, reasoning and speaking beings, going about what sustains your living. In his gloss the spreading is not of bodies alone. What rose out of the earth can think, speak and manage its own life, and the earth it came from can do none of these. From that he draws a conclusion in two steps: so He would not create you in vain; and whoever is able to do this is worthy of worship and of tasbih.",
            "bn": "কুরতুবী তানতাশিরূন শব্দটি পড়েন আরেক দিক থেকে। তাঁর ব্যাখ্যা: তারপর তোমরা উকালা নাতিকূন, বুদ্ধিসম্পন্ন ও বাকশক্তিসম্পন্ন মানুষ, যা দিয়ে তোমাদের জীবিকা টিকে থাকে সেসব কাজে তোমরা ব্যস্ত। তাঁর ব্যাখ্যায় ছড়িয়ে পড়া কেবল দেহের নয়। মাটি থেকে যা উঠে এসেছে, তা চিন্তা করে, কথা বলে, নিজের জীবন নিজে চালায়। অথচ যে মাটি থেকে সে এসেছে, তা এর কোনোটাই পারে না। এখান থেকে তিনি দুই ধাপে সিদ্ধান্ত টানেন। তিনি তোমাদের অনর্থক সৃষ্টি করার নন। আর যিনি এটা করতে পারেন, ইবাদত আর তাসবীহ তাঁরই প্রাপ্য।"
          },
          {
            "en": "That last word reaches back to 30:17, just above: so exalted is Allah when you reach the evening and when you reach the morning, a call to tasbih that 30:18 carries on with praise throughout the heavens and the earth. Al-Qurtubi's gloss supplies a reason for that call. The glorifying asked for at the turns of the day is owed to the One who brought reasoning, speaking people out of dust, and the verse gives that ground before the next sign is named.",
            "bn": "তাসবীহ শব্দটি ফিরিয়ে নিয়ে যায় একটু আগের ৩০:১৭ আয়াতে: অতএব আল্লাহর পবিত্রতা ঘোষণা করো যখন তোমরা সন্ধ্যায় উপনীত হও আর যখন সকালে। ৩০:১৮ আয়াত সেই ডাকের সঙ্গে জুড়ে দেয় আসমান ও যমীনজুড়ে তাঁর প্রশংসার কথা। কুরতুবীর ব্যাখ্যা সেই ডাকের একটা কারণ জুগিয়ে দেয়। দিনের নানা প্রহরে যে তাসবীহ চাওয়া হয়েছে, তা প্রাপ্য তাঁরই, যিনি মাটি থেকে চিন্তাশীল, কথা বলা মানুষ বের করে এনেছেন। পরের নিদর্শনের নাম আসার আগেই আয়াতটি সেই কারণ জানিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Back Out of the Same Ground",
          "bn": "একই মাটি থেকে আবার"
        },
        "p": [
          {
            "en": "As-Sa'di names what the sign is for. His opening lists what these signs point to: that Allah alone is God, the perfection of His greatness, the reach of His will, the strength of His power, the beauty of His making and the breadth of His mercy and kindness. On this verse he says that in it are signs that He who brought you into being from this origin and spread you through the regions of the earth is the worshipped Lord, the praised King, the Merciful, the Loving, who will bring you back by the raising after death.",
            "bn": "নিদর্শনটি কীসের জন্য, সা'দী তা বলে দেন। শুরুতেই তিনি জানান এসব নিদর্শন কী দেখায়: উপাস্য হিসেবে আল্লাহর একক হওয়া, তাঁর মহত্ত্বের পূর্ণতা, তাঁর ইচ্ছার কার্যকারিতা, তাঁর ক্ষমতার জোর, তাঁর সৃষ্টির সৌন্দর্য, আর তাঁর রহমত ও অনুগ্রহের প্রশস্ততা। এ আয়াত সম্পর্কে তিনি বলেন, এতে নিদর্শন আছে যে, যিনি এই মূল থেকে তোমাদের অস্তিত্বে এনেছেন আর পৃথিবীর নানা অঞ্চলে ছড়িয়ে দিয়েছেন, তিনিই উপাস্য রব, প্রশংসিত বাদশাহ, পরম দয়ালু, প্রেমময়। মৃত্যুর পর পুনরুত্থানের মাধ্যমে তিনিই তোমাদের আবার ফিরিয়ে আনবেন।"
          },
          {
            "en": "The verse sits between two statements of that return. Before it, 30:19 says: and thus will you be brought out. The run of signs ends at 30:25 with a call from the earth and the same turn of phrase, idha antum: at once you come forth. That verse is taken up in its own place. Then 30:27, already in this series, says He begins creation and then repeats it, and that is easier for Him. Dust that became a people once is the reader's evidence that it can again.",
            "bn": "আয়াতটি বসে আছে সেই ফিরে আসার দুটি ঘোষণার মাঝখানে। আগে ৩০:১৯ বলেছে: আর এভাবেই তোমাদের বের করা হবে। নিদর্শনের ধারা শেষ হয় ৩০:২৫-এ, যেখানে আছে মাটি থেকে এক ডাকের কথা, আর সেই একই শব্দবন্ধ, ইযা আনতুম: অমনি তোমরা বেরিয়ে আসবে। সে আয়াতের আলোচনা হবে তার নিজের জায়গায়। এরপর ৩০:২৭, যার আলোচনা এ সিরিজে আগেই এসেছে, বলছে: তিনিই সৃষ্টির সূচনা করেন, তারপর আবার তা করবেন, আর তা তাঁর জন্য আরও সহজ। যে মাটি একবার মানুষ হয়েছে, তা যে আবারও হতে পারে, পাঠক নিজেই তার প্রমাণ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sign Closest to Home",
          "bn": "সবচেয়ে কাছের নিদর্শন"
        },
        "p": [
          {
            "en": "Several signs in this run ask the reader to look outward, at the heavens, at lightning and rain. This first sign asks him to look at himself. The commentators agree on its plain sense and dwell on what follows from it: at-Tabari on the power to bring into being and to end, al-Qurtubi on purpose, as-Sa'di on the return, Ma'arif on the lowliness of the material, and Ibn Kathir on the reach of human ability and the glory of Him who gave it.",
            "bn": "এ ধারার কয়েকটি নিদর্শন পাঠককে বাইরে তাকাতে বলে: আসমানের দিকে, বিদ্যুৎ আর বৃষ্টির দিকে। প্রথম এই নিদর্শনটি বলে নিজের দিকে তাকাতে। এখানে সংগৃহীত তাফসীরগুলো এর সরল অর্থে একমত। তাদের মনোযোগ এর পরিণতিতে। তাবারী বলেন অস্তিত্বে আনা আর শেষ করে দেওয়ার ক্ষমতার কথা, কুরতুবী উদ্দেশ্যের কথা, সা'দী ফিরে আসার কথা। মাআরিফুল কুরআন বলে উপাদানের তুচ্ছতার কথা, আর ইবন কাসীর বলেন মানুষের সামর্থ্যের বিস্তার আর যিনি তা দিয়েছেন তাঁর মহিমার কথা।"
          },
          {
            "en": "Each of those readings becomes a question for the reader. A city, a ship, a fortune and a clever plan all began in a handful of earth that could not move by itself, so none of them is ground for the pride Ma'arif saw in Iblis. If He made thinking, speaking people out of that, He did not make them in vain, and bringing them back is no harder for Him. Tasbih at morning and evening is a fitting answer to a sign each person carries in their own body.",
            "bn": "প্রতিটি ব্যাখ্যা পাঠকের সামনে একেকটা প্রশ্ন হয়ে দাঁড়ায়। নগর, জাহাজ, ধনসম্পদ, চতুর পরিকল্পনা, সবকিছুর শুরু এক মুঠো মাটিতে, যা নিজে নড়তেও পারত না। তাই এর কোনোটাই সেই অহংকারের কারণ হতে পারে না, যা মাআরিফুল কুরআন ইবলীসের মধ্যে দেখেছে। যিনি সেই মাটি থেকে চিন্তাশীল, কথা বলা মানুষ বানিয়েছেন, তিনি তাদের অনর্থক বানাননি। তাদের ফিরিয়ে আনাও তাঁর জন্য কঠিন নয়। নিজের দেহে বয়ে বেড়ানো এ নিদর্শনের যথাযথ জবাব সকাল-সন্ধ্যার তাসবীহ।"
          }
        ]
      }
    ]
  },
  "30:21": {
    "sections": [
      {
        "h": {
          "en": "A Second Sign in the Run",
          "bn": "নিদর্শনের সারিতে দ্বিতীয়টি"
        },
        "p": [
          {
            "en": "Wa min ayatihi: and among His signs. Six sentences in a row in Surah ar-Rum open with these words. Creation from dust comes first, in 30:20, then this verse on spouses, then the heavens and the earth with the variety of tongues and colours (30:22), sleep by night and day with the seeking of His bounty (30:23), lightning and rain (30:24), and the sky and earth standing by His command (30:25). Ma'arif al-Qur'an calls this verse the second sign of divine power, and 30:22 the third.",
            "bn": "ওয়া মিন আয়াতিহী: আর তাঁর নিদর্শনের মধ্যে। সূরা রূমে পরপর ছয়টি বাক্য শুরু হয়েছে এই কথা দিয়ে। প্রথমটি ৩০:২০, মাটি থেকে সৃষ্টি আর মানুষের চারদিকে ছড়িয়ে পড়া। তারপর এই আয়াত, জীবনসঙ্গীর কথা। এরপর আসে আসমান-যমীন আর ভাষা ও বর্ণের বৈচিত্র্য (৩০:২২), রাত-দিনের ঘুম আর তাঁর অনুগ্রহ খোঁজা (৩০:২৩), বিদ্যুৎ ও বৃষ্টি (৩০:২৪), শেষে তাঁর হুকুমে আকাশ ও পৃথিবীর দাঁড়িয়ে থাকা (৩০:২৫)। মাআরিফুল কুরআন এই আয়াতকে বলে আল্লাহর কুদরতের দ্বিতীয় নিদর্শন, আর ৩০:২২-কে তৃতীয়।"
          },
          {
            "en": "The commentators read the first two signs as a pair. Ibn Kathir's abridged commentary treats 30:20 and 30:21 as one passage: Adam made from dust, then his wife from him. Al-Qurtubi joins them under it is said: the man's origin is from the earth and he carries its force, so he needs a sakan, a place of rest, and woman was created as that rest for him; At-Tabari opens by calling it another of Allah's proofs and evidences for the point the verses before it are making.",
            "bn": "তাফসীরকারেরা প্রথম দুটি নিদর্শনকে জোড়া হিসেবে পড়েন। ইবন কাসীরের সংক্ষিপ্ত তাফসীর ৩০:২০ ও ৩০:২১ একটি অংশ হিসেবে একসাথে আলোচনা করে: মাটি থেকে আদম (আঃ), তারপর তাঁর থেকে তাঁর স্ত্রী। কুরতুবী 'বলা হয়' কথাটি দিয়ে দুটিকে জুড়ে দেন। পুরুষের মূল মাটি থেকে, তার ভেতরে মাটির শক্তি। তাই তার দরকার এক সাকান, স্থির হওয়ার জায়গা, আর নারীকে সৃষ্টি করা হয়েছে তার সেই আশ্রয় করে। তাবারী শুরুতেই বলেন, আগের আয়াতগুলো যে কথা প্রমাণ করছে, এটিও তার পক্ষে আল্লাহর আরেকটি প্রমাণ ও দলিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Of Your Own Kind",
          "bn": "তোমাদেরই জাত থেকে"
        },
        "p": [
          {
            "en": "Khalaqa lakum min anfusikum azwajan: He created for you, from yourselves, spouses. The plain gloss of min anfusikum is from your own kind. Ibn Kathir explains it as females of your own genus, made to be your wives. The Muyassar says the same and names whom it addresses: from your kind, O men. Al-Qurtubi gives from the seed of men and from your kind. As-Sa'di frames it as a fit that runs both ways: spouses who suit you and whom you suit, who resemble you and whom you resemble.",
            "bn": "খালাকা লাকুম মিন আনফুসিকুম আযওয়াজা: তিনি তোমাদের জন্য তোমাদের থেকেই জোড়া সৃষ্টি করেছেন। মিন আনফুসিকুম কথাটির সহজ ব্যাখ্যা: তোমাদেরই জাত থেকে। ইবন কাসীর বলেন, তোমাদের নিজের জাতের নারী, যাতে তারা তোমাদের স্ত্রী হয়। মুয়াসসারও তাই বলে, আর কাকে সম্বোধন করছে তাও জানিয়ে দেয়: হে পুরুষেরা, তোমাদের জাত থেকে। কুরতুবীর ব্যাখ্যা: পুরুষের বীর্য থেকে আর তোমাদের জাত থেকে। সা'দী বিষয়টা দেখেন দুই দিক থেকে মিলে যাওয়ার কথা হিসেবে। তারা তোমাদের উপযুক্ত, তোমরাও তাদের উপযুক্ত। তারা তোমাদের মতো, তোমরাও তাদের মতো।"
          },
          {
            "en": "A second gloss reads the phrase through Adam (AS). At-Tabari explains it as Allah creating for your father Adam a wife from his own self, and reports from Qatada, with his chain, that she was created from one of his ribs. Ibn Kathir cites 7:189, He created you from a single soul and made from it its mate, that he might find rest in her, and says it refers to Hawwa, created from Adam's shortest left rib. These are the commentators' reports. Al-Qurtubi lists it second, as it is said, naming Qatada; al-Baghawi gives both glosses and picks neither.",
            "bn": "দ্বিতীয় এক ব্যাখ্যা বাক্যাংশটিকে পড়ে আদম (আঃ)-এর সূত্রে। তাবারীর ব্যাখ্যায়, আল্লাহ তোমাদের পিতা আদমের জন্য তাঁর নিজের থেকেই স্ত্রী সৃষ্টি করেছেন। নিজের সনদে তিনি কাতাদা থেকে বর্ণনা করেন, তাঁকে সৃষ্টি করা হয়েছিল আদমের পাঁজরের একটি হাড় থেকে। ইবন কাসীর ৭:১৮৯ উদ্ধৃত করেন: তিনিই তোমাদের সৃষ্টি করেছেন এক প্রাণ থেকে, আর তা থেকেই বানিয়েছেন তার জোড়া, যাতে সে তার কাছে শান্তি পায়। তাঁর মতে এখানে উদ্দেশ্য হাওয়া, যাঁকে আদমের বাম দিকের সবচেয়ে ছোট পাঁজর থেকে সৃষ্টি করা হয়েছে। এগুলো তাফসীরকারদের বর্ণনা। কুরতুবী মতটি আনেন দ্বিতীয় স্থানে, 'বলা হয়' দিয়ে, কাতাদার নাম উল্লেখ করে। বাগাভী দুটি ব্যাখ্যাই দেন, কোনোটিকে বেছে নেন না।"
          },
          {
            "en": "Ibn Kathir then asks the reader to imagine the alternative. Had Allah made all of Adam's children male and created their females from another kind, from the jinn or from animals, there would have been no harmony between them and their spouses, only aversion. It is from the completeness of His mercy, he says, that their wives are of their own kind. Ma'arif al-Qur'an adds the other half of the picture: man and woman are made of the same matter, yet differ widely in build, appearance, character and disposition, and even this, it says, shows His power.",
            "bn": "এরপর ইবন কাসীর পাঠককে উল্টোটা ভেবে দেখতে বলেন। আল্লাহ যদি আদমের সব সন্তানকে পুরুষ বানাতেন, আর তাদের নারীদের সৃষ্টি করতেন অন্য কোনো জাত থেকে, জিন বা পশু থেকে, তাহলে স্বামী-স্ত্রীর মধ্যে কোনো মিল গড়ে উঠত না। থাকত কেবল বিতৃষ্ণা। তাঁর ভাষায়, মানুষের প্রতি আল্লাহর পূর্ণ রহমতেরই অংশ যে তাদের স্ত্রীরা তাদেরই জাতের। মাআরিফুল কুরআন ছবির বাকি অর্ধেকটা যোগ করে। নারী ও পুরুষ একই উপাদানে গড়া, অথচ গড়ন, চেহারা, স্বভাব আর মেজাজে তাদের মধ্যে বিস্তর ফারাক। তার মতে এটুকুও আল্লাহর কুদরতের প্রমাণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Toward Her, at Rest",
          "bn": "তার কাছে গিয়ে স্থির হওয়া"
        },
        "p": [
          {
            "en": "Li-taskunu ilayha: so that you may find rest in them. The Muyassar unfolds the verb into two: so that your souls are at ease with them and settle. Ibn Kathir sets the clause beside 7:189, where the same verb returns in the singular, li-yaskuna ilayha, that he might find rest in her. As-Sa'di, listing what marriage brings, places this sukun beside enjoyment and the benefit of children and their upbringing.",
            "bn": "লিতাসকুনূ ইলাইহা: যাতে তোমরা তাদের কাছে প্রশান্তি পাও। মুয়াসসার ক্রিয়াটিকে দুই ভাগে খুলে বলে: যাতে তাদের কাছে তোমাদের মন নিশ্চিন্ত হয় আর স্থির হয়। ইবন কাসীর বাক্যাংশটিকে রাখেন ৭:১৮৯ আয়াতের পাশে। সেখানে একই ক্রিয়া এসেছে একবচনে, লিয়াসকুনা ইলাইহা, যাতে সে তার কাছে শান্তি পায়। বিয়ে থেকে যা যা পাওয়া যায় তার তালিকা দিতে গিয়ে সা'দী এই সুকূনকে রাখেন দাম্পত্যের আনন্দ, সন্তান লাভ ও তাদের লালনপালনের পাশাপাশি।"
          },
          {
            "en": "Ma'arif al-Qur'an makes much of the single word. If one ponders, it says, everything a man seeks from a woman ends in peace of mind and comfort, and the Qur'an gathered all of it into one word. So a couple that has this peace has reached the purpose of the bond, and a home deprived of it has failed in its married life. Ma'arif adds that the foundation of such peace is a lawful marriage, and that pleasure outside it may last a moment but brings no lasting rest.",
            "bn": "মাআরিফুল কুরআন এই একটি শব্দ থেকে অনেক কিছু বের করে আনে। তার কথা, একটু ভাবলেই দেখা যায়, নারীর কাছে পুরুষের যত চাওয়া, সবই গিয়ে শেষ হয় মনের শান্তি আর স্বস্তিতে। কুরআন সবটাকে এক শব্দে বেঁধে দিয়েছে। যে দম্পতি এই শান্তি পেয়েছে, তারা বিয়ের উদ্দেশ্যে সফল। যে পরিবার এই শান্তি থেকে বঞ্চিত, দাম্পত্যে তারা ব্যর্থ। মাআরিফ আরও বলে, এমন শান্তির ভিত্তি হলো বৈধ বিয়ে। বিয়ের বাইরের ভোগ ক্ষণিকের আনন্দ দিতে পারে, স্থায়ী প্রশান্তি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Set Between the Two",
          "bn": "দুজনের মাঝে রাখা দান"
        },
        "p": [
          {
            "en": "Wa ja'ala baynakum mawaddatan wa rahmah: and He placed between you affection and mercy. The verb is ja'ala, He made or placed, so the bond is credited to Allah; and the place is baynakum, between you, so it runs in both directions. Al-Baghawi brings out the reciprocity with two verbs of mutual action: they love each other and show mercy to each other, and nothing is dearer to either of them than the other, though there is no tie of kinship between them. The Muyassar names both parties: between the woman and her husband, love and compassion.",
            "bn": "ওয়া জাআলা বাইনাকুম মাওয়াদ্দাতান ওয়া রাহমাহ: আর তিনি তোমাদের মাঝে রেখে দিয়েছেন ভালোবাসা ও দয়া। ক্রিয়াটি জাআলা, তিনি বানিয়েছেন বা রেখেছেন। বন্ধনের কৃতিত্ব তাই আল্লাহর। আর জায়গাটা বাইনাকুম, তোমাদের মাঝে, ফলে তা চলে দুই দিকেই। বাগাভী এই পারস্পরিকতা ফুটিয়ে তোলেন দুটি ক্রিয়ায়, যার প্রতিটিতে কাজটা পরস্পরের: তারা একে অপরকে ভালোবাসে, একে অপরকে দয়া করে। তাঁর ভাষায়, রক্তের কোনো সম্পর্ক ছাড়াই দুজনের কারও কাছে অপরজনের চেয়ে প্রিয় আর কিছু নেই। মুয়াসসার দুই পক্ষেরই নাম নেয়: স্ত্রী ও তার স্বামীর মাঝে ভালোবাসা ও মমতা।"
          },
          {
            "en": "Ibn Kathir gives the two nouns their simplest equivalents: mawaddah is love, rahmah is tenderness. Ma'arif al-Qur'an notes that wudd and mawaddah mean a liking that ripens into love, and draws a comparison. Allah did not leave the bond between spouses as a legal and religious tie alone; He filled their hearts with love and compassion, just as He set in parents' hearts a natural love that moves them to protect their children more than themselves, and a measure of love in children for their parents.",
            "bn": "ইবন কাসীর দুটি শব্দের সবচেয়ে সরল অর্থ দেন: মাওয়াদ্দাহ মানে ভালোবাসা, রাহমাহ মানে কোমলতা। মাআরিফুল কুরআন বলে, উদ্দ ও মাওয়াদ্দাহর আসল অর্থ পছন্দ, যা পরে ভালোবাসায় রূপ নেয়। তারপর একটি তুলনা টানে। স্বামী-স্ত্রীর সম্পর্ককে আল্লাহ কেবল আইনি ও দ্বীনি বন্ধন হিসেবে রেখে দেননি, তাদের অন্তর ভরে দিয়েছেন ভালোবাসা ও মমতায়। ঠিক যেমন মা-বাবার অন্তরে তিনি এমন স্বাভাবিক মায়া রেখেছেন যে তাঁরা নিজেদের চেয়ে সন্তানকে বেশি আগলে রাখেন, আর সন্তানের অন্তরেও রেখেছেন মা-বাবার প্রতি খানিকটা টান।"
          }
        ]
      },
      {
        "h": {
          "en": "How the Pair Is Read",
          "bn": "জোড়া শব্দের নানা পাঠ"
        },
        "p": [
          {
            "en": "The commentators read the pair in several genuine ways and do not settle on one. Al-Qurtubi reports from Ibn Abbas and Mujahid, and says al-Hasan held it too, that mawaddah here is intimacy and rahmah is the child. Ibn Kathir's explanation leans partly the same way: a man keeps a woman, he says, either for his love of her, or out of mercy towards her because she has a child by him, or because she needs his provision, or for the familiarity between them, among other reasons.",
            "bn": "তাফসীরকারেরা জোড়াটিকে কয়েকটি প্রকৃত ভিন্ন উপায়ে পড়েন, আর কোনো একটিতে স্থির হন না। কুরতুবী ইবন আব্বাস (রাঃ) ও মুজাহিদ থেকে বর্ণনা করেন, আর বলেন আল-হাসানও একই মত দিয়েছেন: এখানে মাওয়াদ্দাহ মানে দাম্পত্য মিলন, আর রাহমাহ মানে সন্তান। ইবন কাসীরের ব্যাখ্যাও খানিকটা এই দিকে ঝোঁকে। তাঁর কথায়, পুরুষ নারীকে ধরে রাখে হয় তার প্রতি ভালোবাসার টানে, নয়তো দয়ায়, কারণ তার ঔরসে স্ত্রীর সন্তান হয়েছে। কিংবা খরচের জন্য সে তার মুখাপেক্ষী, কিংবা দুজনের মধ্যে গড়ে ওঠা মায়ার কারণে, আরও নানা কারণে।"
          },
          {
            "en": "A second reading keeps both words in the heart. As-Suddi, in al-Qurtubi's report, says mawaddah is love and rahmah is tenderness, and al-Qurtubi relates a like meaning from Ibn Abbas: mawaddah is a man's love for his wife, and rahmah his mercy towards her that keeps him from bringing harm on her. Al-Qurtubi also records, without naming anyone, that the two words together mean the inclining of their hearts towards each other. Here the pair describes two movements of the heart rather than two things a marriage produces.",
            "bn": "দ্বিতীয় পাঠ দুটি শব্দকেই অন্তরের ভেতরে রাখে। কুরতুবীর বর্ণনায় সুদ্দী বলেন, মাওয়াদ্দাহ মানে ভালোবাসা আর রাহমাহ মানে মমতা। ইবন আব্বাস (রাঃ) থেকেও কুরতুবী এমন অর্থ বর্ণনা করেন: মাওয়াদ্দাহ হলো স্ত্রীর প্রতি পুরুষের ভালোবাসা, আর রাহমাহ হলো তার প্রতি সেই দয়া, যা তাকে স্ত্রীর কোনো ক্ষতি করা থেকে বিরত রাখে। কারও নাম না নিয়ে কুরতুবী আরেকটি মতও লেখেন: দুটি শব্দ মিলে বোঝায় একে অপরের দিকে তাদের অন্তরের ঝুঁকে থাকা। এই পাঠে জোড়াটি দাম্পত্যের ফল নয়, অন্তরের দুটি টান।"
          },
          {
            "en": "A third reading spreads the pair across a lifetime. Ma'arif al-Qur'an, citing al-Qurtubi, suggests that mawaddah belongs to youth, when spouses are drawn to each other, and rahmah to old age, when passions subside and compassion takes over. A fourth looks at what joins two people who share no blood. At-Tabari says Allah placed between you, through marriage and the in-law ties it creates, an affection by which you love one another and keep ties, and a mercy by which He inclined you to each other. Al-Baghawi's no tie of kinship points the same way.",
            "bn": "তৃতীয় পাঠ জোড়াটিকে ছড়িয়ে দেয় গোটা জীবনের উপর। মাআরিফুল কুরআন কুরতুবীর বরাতে বলে, হতে পারে মাওয়াদ্দাহ যৌবনের, যখন স্বামী-স্ত্রী একে অপরের প্রতি আকর্ষণ বোধ করে। আর রাহমাহ বার্ধক্যের, যখন আবেগ থিতিয়ে আসে আর তার জায়গা নেয় পরস্পরের প্রতি মমতা। চতুর্থ পাঠের নজর সেই জিনিসের দিকে, যা রক্তের সম্পর্কহীন দুজনকে বেঁধে রাখে। তাবারী বলেন, বিয়ে আর তা থেকে গড়ে ওঠা বৈবাহিক আত্মীয়তার মাধ্যমে আল্লাহ তোমাদের মাঝে রেখেছেন এমন ভালোবাসা, যা দিয়ে তোমরা পরস্পরকে ভালোবাসো আর সম্পর্ক রক্ষা করো। আর রেখেছেন এমন রহমত, যা দিয়ে তিনি তোমাদের একে অপরের প্রতি সদয় করেছেন। বাগাভীর 'রক্তের সম্পর্ক ছাড়াই' কথাটিও একই দিকে ইঙ্গিত করে।"
          },
          {
            "en": "As-Sa'di folds several of these together. Allah placed love and mercy between spouses, he says, through the causes He attached to marriage: enjoyment and pleasure, the benefit of children and their upbringing, and rest in one another. He concludes that you will seldom find between any two people the like of the love and mercy between husband and wife. The readings do not cancel each other, and this article chooses none of them.",
            "bn": "সা'দী এগুলোর কয়েকটিকে এক জায়গায় মিলিয়ে দেন। তাঁর মতে, বিয়ের সাথে আল্লাহ যেসব উপকরণ জুড়ে দিয়েছেন, সেগুলোর মাধ্যমেই তিনি দুজনের মাঝে ভালোবাসা ও দয়া এনেছেন: দাম্পত্যের আনন্দ ও তৃপ্তি, সন্তান লাভ ও তাদের লালনপালন, আর একে অপরের কাছে প্রশান্তি। তাঁর উপসংহার, সাধারণত আর কোনো দুজন মানুষের মধ্যে স্বামী-স্ত্রীর মতো ভালোবাসা ও দয়া খুঁজে পাওয়া যায় না। পাঠগুলো একটি আরেকটিকে বাতিল করে না, আর এই লেখা কোনোটিকেই বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Signs, Not One Sign",
          "bn": "এক নয়, বহু নিদর্শন"
        },
        "p": [
          {
            "en": "The verse names one thing and then says: inna fi dhalika la-ayatin, in that are signs, in the plural. Ma'arif al-Qur'an stops on this. One sign is mentioned, yet the word is plural, because the bond of marriage has many aspects and many benefits, religious and worldly; taken together, it holds a number of signs of Allah's power. At-Tabari reads the plural as lessons and admonitions: from what Allah does here, people learn that He is the God whom nothing He wills can defeat, and for whom nothing He wishes is out of reach.",
            "bn": "আয়াত একটিমাত্র জিনিসের কথা বলে, তারপর বলে: ইন্না ফী যালিকা লাআয়াত, এতে আছে নিদর্শনসমূহ, বহুবচনে। মাআরিফুল কুরআন এখানে থামে। নিদর্শন একটির কথাই বলা হয়েছে, তবু শব্দটি বহুবচন। কারণ দাম্পত্য সম্পর্কের দিক অনেক, দ্বীনি ও দুনিয়াবি উপকারও অনেক। সব মিলিয়ে দেখলে এই এক সম্পর্কেই আল্লাহর কুদরতের বহু নিদর্শন। তাবারী বহুবচনটিকে পড়েন শিক্ষা ও উপদেশ হিসেবে। আল্লাহর এই কাজ দেখে মানুষ বুঝতে পারে, তিনিই সেই ইলাহ, যিনি কিছু চাইলে কোনো কিছুই তাঁকে অক্ষম করতে পারে না, আর যা তিনি ইচ্ছা করেন তা তাঁর জন্য কখনো কঠিন হয় না।"
          },
          {
            "en": "Then the audience: li-qawmin yatafakkarun, for a people who reflect. As-Sa'di describes them as people who put their thoughts to work, ponder Allah's signs and move on from thing to thing. Al-Baghawi says they reflect on Allah's greatness and power; the Muyassar, on signs that point to His power and His oneness. On this reading an ordinary household becomes a text. The calm two people find in each other, and the mercy that outlasts a quarrel, are evidence to be read and traced back to Him who placed it.",
            "bn": "এরপর শ্রোতা: লিকাওমিই ইয়াতাফাক্কারূন, সেই লোকদের জন্য যারা চিন্তা করে। সা'দী তাদের বর্ণনা দেন এভাবে: তারা নিজেদের চিন্তাকে কাজে লাগায়, আল্লাহর নিদর্শন নিয়ে ভাবে, এক বিষয় থেকে আরেক বিষয়ে এগিয়ে যায়। বাগাভী বলেন, তারা ভাবে আল্লাহর মহত্ত্ব ও কুদরত নিয়ে। মুয়াসসার বলে, তারা ভাবে সেই নিদর্শন নিয়ে যা তাঁর কুদরত ও একত্বের দিকে ইশারা করে। এভাবে পড়লে সাধারণ সংসারও হয়ে ওঠে পড়ার মতো এক লেখা। দুজন মানুষ একে অপরের কাছে যে স্থিরতা পায়, ঝগড়ার পরও যে দয়া টিকে থাকে, সবই সাক্ষ্য। তা পড়তে হয়, আর পৌঁছাতে হয় তাঁর কাছে, যিনি তা রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Courts Fall Short",
          "bn": "আদালত যেখানে পৌঁছায় না"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an draws a practical consequence from the word rest. Peace in a marriage, it says, comes only when each spouse recognises the other's rights and sincerely tries to fulfil them; when each demands only their own, quarrels follow and the peace breaks. Laws alone rarely correct people without taqwa nurtured in the heart, so the Qur'an pairs its social rulings with the command to fear Allah. The bond between husband and wife is so delicate that no law can secure it fully and no court can do it full justice.",
            "bn": "প্রশান্তি শব্দটি থেকে মাআরিফুল কুরআন একটি বাস্তব সিদ্ধান্ত টানে। তার কথা, দাম্পত্যে শান্তি আসে তখনই, যখন দুজনই অপরের হক চেনে আর আন্তরিকভাবে তা আদায়ের চেষ্টা করে। প্রত্যেকে যদি শুধু নিজের হক চায়, ঝগড়া বাধে, শান্তি ভেঙে যায়। কেবল আইন দিয়ে মানুষ সাধারণত শোধরায় না, যদি না অন্তরে তাকওয়া গড়ে তোলা হয়। এ কারণেই কুরআন সামাজিক বিধানের সাথে আল্লাহকে ভয় করার নির্দেশ জুড়ে দেয়। স্বামী-স্ত্রীর সম্পর্ক এত নাজুক যে কোনো আইন তা পুরোপুরি নিশ্চিত করতে পারে না, কোনো আদালতও তার পূর্ণ বিচার করতে পারে না।"
          },
          {
            "en": "For that reason, Ma'arif says, the Prophet ﷺ chose for the nikah sermon verses that stress piety, the fear of Allah and the Hereafter, since only these qualities in the spouses can stand guarantor for their rights. And Allah did not make those rights a matter of rules alone; He set love and mercy in the heart to carry them. Of the fetched commentaries, only al-Qurtubi attaches a narration here, inside a juristic aside on marital rights, and none attaches one to the affection and mercy the verse names, so this article quotes none.",
            "bn": "মাআরিফুল কুরআনের কথা, এ কারণেই নবী ﷺ বিয়ের খুতবার জন্য বেছে নিয়েছিলেন সেই আয়াতগুলো, যেখানে জোর দেওয়া হয়েছে তাকওয়া, আল্লাহর ভয় আর আখিরাতের উপর। কারণ স্বামী-স্ত্রীর ভেতরে এই গুণগুলোই কেবল পরস্পরের হক আদায়ের জামিন হতে পারে। তা ছাড়া আল্লাহ এই হকগুলোকে নিছক নিয়মকানুনে আটকে রাখেননি, সেগুলো বহন করার জন্য অন্তরে রেখেছেন ভালোবাসা ও দয়া। যেসব তাফসীর দেখা হয়েছে, তার মধ্যে কেবল কুরতুবী এখানে একটি বর্ণনা আনেন, তাও দাম্পত্য হক নিয়ে এক ফিকহি আলোচনার ভেতরে। আয়াতে বলা ভালোবাসা ও দয়ার সাথে কেউই কোনো বর্ণনা জোড়েননি, তাই এ লেখায় কোনো হাদীস উদ্ধৃত হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Reading the Sign at Home",
          "bn": "ঘরের ভেতরে নিদর্শন পড়া"
        },
        "p": [
          {
            "en": "The verse speaks of something placed between two people, so its first question is for each spouse about themselves, not about the other. Is my presence a place where the other can find rest? When affection runs thin, is mercy still there? Al-Baghawi's mutual verbs leave no room for one side to keep the account while the other pays it; love and mercy, in his wording, are given and received by both. Husband and wife read the same sentence, and it asks the same of each.",
            "bn": "আয়াতটি দুজন মানুষের মাঝে রাখা কোনো কিছুর কথা বলে। তাই এর প্রথম প্রশ্ন প্রত্যেক স্বামী ও স্ত্রীর কাছে নিজের সম্পর্কে, অপরজনের সম্পর্কে নয়। আমার উপস্থিতি কি এমন জায়গা, যেখানে অপরজন স্থির হতে পারে? ভালোবাসা যখন পাতলা হয়ে আসে, তখনো কি দয়াটুকু আছে? বাগাভীর পারস্পরিক ক্রিয়াগুলো এমন সুযোগ রাখে না যে একজন শুধু হিসাব রাখবে আর অন্যজন শুধু দেনা শোধ করবে। তাঁর ভাষায় ভালোবাসা ও দয়া দুজনই দেয়, দুজনই পায়। স্বামী ও স্ত্রী যখন এ আয়াত পড়েন, তাঁরা একই বাক্য পড়েন, আর তা দুজনের কাছে একই জিনিস চায়।"
          },
          {
            "en": "The commentators' readings can also be lived. Where the youth-and-age reading holds, a marriage carried by mercy in years when desire has quieted is not failing; it is living the second half of the clause. Ibn Kathir's list of what holds a marriage together, love, mercy, need and familiarity, need not be read as a ranking of better and worse bonds. It can describe how Allah keeps two people together through changing seasons. Gratitude for whichever of these is present is the fitting answer to a gift.",
            "bn": "তাফসীরকারদের পাঠগুলো জীবনেও খাটানো যায়। যৌবন ও বার্ধক্যের পাঠ ধরলে, কামনা থিতিয়ে আসার বছরগুলোতে যে বিয়ে দয়ার উপর টিকে আছে, তা ব্যর্থ নয়। সে বেঁচে আছে বাক্যের দ্বিতীয় অর্ধেক নিয়ে। বিয়ে টিকে থাকার যে কারণগুলো ইবন কাসীর গুনিয়েছেন, ভালোবাসা, দয়া, প্রয়োজন আর মায়া, সেগুলোকে ভালো-মন্দ বন্ধনের ক্রম ভাবার দরকার নেই। বরং বদলে যাওয়া ঋতুতে আল্লাহ কীভাবে দুজনকে একসাথে রাখেন, এ তারই বিবরণ। এর যেটিই উপস্থিত থাকুক, তার জন্য কৃতজ্ঞতাই দানের যোগ্য জবাব।"
          },
          {
            "en": "The verse also speaks to the reader who is not married, or no longer is. It is addressed to a people who reflect, not only to couples, and what it asks them to reflect on is that bonds of love and mercy are Allah's to place. Ma'arif al-Qur'an sets the love of parents and children on the same pattern, and that love is placed too. A single reader can thank Allah for the mercy He has set in any of their ties, and ask the One who places affection between hearts for whatever is still to come.",
            "bn": "যিনি বিবাহিত নন, বা আর নন, আয়াত তাঁর সাথেও কথা বলে। এর সম্বোধন চিন্তাশীল লোকদের প্রতি, শুধু দম্পতিদের প্রতি নয়। আর যা নিয়ে ভাবতে বলা হয়েছে তা এই: ভালোবাসা ও দয়ার বন্ধন রাখেন আল্লাহ। মাআরিফুল কুরআন মা-বাবা ও সন্তানের ভালোবাসাকে একই ছাঁচে দেখে, আর সেই ভালোবাসাও তাঁরই রাখা। একা মানুষও নিজের যেকোনো সম্পর্কে আল্লাহর রাখা দয়ার জন্য শুকরিয়া আদায় করতে পারেন। আর যিনি অন্তরে অন্তরে ভালোবাসা রাখেন, সামনে যা আসবে তার জন্য তাঁর কাছেই চাইতে পারেন।"
          }
        ]
      }
    ]
  },
  "30:22": {
    "sections": [
      {
        "h": {
          "en": "The Third of Six Signs",
          "bn": "ছয় নিদর্শনের তৃতীয়টি"
        },
        "p": [
          {
            "en": "Wa min ayatihi: and of His signs. Six verses in a row, 30:20 to 30:25, open with these words, and this is the third. The first named man created from dust and then spread across the earth. The second, 30:21, named spouses created from your own selves, with affection and mercy placed between them. Here the list takes in the sky and the listener in one sentence: the creation of the heavens and the earth, and the difference of your tongues and your colours. It closes on those who know.",
            "bn": "ওয়া মিন আয়াতিহি: আর তাঁর নিদর্শনের মধ্যে। ৩০:২০ থেকে ৩০:২৫ পর্যন্ত পরপর ছয়টি আয়াত এই কথা দিয়ে শুরু, আর এটি তার তৃতীয়। প্রথমটিতে ছিল মাটি থেকে মানুষের সৃষ্টি, তারপর পৃথিবীজুড়ে তার ছড়িয়ে পড়া। দ্বিতীয়টি, ৩০:২১, বলেছে তোমাদের নিজেদের মধ্য থেকে সৃষ্ট জীবনসঙ্গীর কথা, যাদের মাঝে ভালোবাসা ও দয়া রেখে দেওয়া হয়েছে। এখানে একটি বাক্যেই এসে গেছে আকাশ আর শ্রোতা দুটোই: আসমান ও যমীনের সৃষ্টি, আর তোমাদের ভাষা ও বর্ণের ভিন্নতা। শেষ কথাটি জ্ঞানীদের নিয়ে।"
          },
          {
            "en": "At-Tabari reads the verse as part of an argument. He glosses ayatihi as His proofs and evidences, hujajihi wa adillatihi, and says what they prove: that nothing is beyond His power, and that when He wills He causes the living among His creatures to die, then when He wills He raises them and returns them as they were before. The creation of the heavens and the earth from nothing, by a power nothing can resist, is one such proof. Read this way, the signs answer the line laid down in 30:19: and thus will you be brought out.",
            "bn": "তাবারী আয়াতটিকে একটি যুক্তির অংশ হিসেবে পড়েন। আয়াতিহি শব্দের ব্যাখ্যায় তিনি লেখেন: তাঁর হুজ্জত ও দলিল। আর এসব দলিল কী প্রমাণ করে, তাও বলে দেন। কোনো কিছুই তাঁকে অক্ষম করতে পারে না। তিনি চাইলে তাঁর সৃষ্টির জীবিতকে মৃত্যু দেন, আবার চাইলে তাকে উঠিয়ে আগের মতো ফিরিয়ে আনেন। শূন্য থেকে আসমান ও যমীন সৃষ্টি, এমন কুদরতে যার সামনে কিছুই বাধা হয়ে দাঁড়ায় না, সেই দলিলেরই একটি। এভাবে পড়লে নিদর্শনগুলো জবাব দেয় ৩০:১৯ আয়াতের কথার: আর এভাবেই তোমাদেরকে বের করা হবে।"
          },
          {
            "en": "The run continues after it. 30:23 names sleep by night and by day and the seeking of His bounty. Ibn Kathir, in the abridged English whose text here runs on into that verse, explains sleep as the rest in which tiredness and exhaustion leave, and the day as the time to earn a living and travel, and he glosses a people who listen as a people who understand. 30:24 names the lightning shown in fear and hope, and rain that revives the earth after its death. Each closing names a different hearer, which is taken up below.",
            "bn": "এরপরও সারিটি চলতে থাকে। ৩০:২৩ আয়াতে আছে রাতে ও দিনে ঘুম আর তাঁর অনুগ্রহ তালাশের কথা। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে এখানকার আলোচনা ওই আয়াত পর্যন্ত গড়িয়েছে। তিনি বলেন, ঘুম সেই বিশ্রাম যাতে ক্লান্তি ও অবসাদ দূর হয়, আর দিন রুজি রোজগার ও চলাফেরার সময়। যারা শোনে, তাঁর ব্যাখ্যায় তারা যারা বোঝে। ৩০:২৪ আয়াতে আছে ভয় ও আশা জাগানো বিদ্যুৎ, আর সেই বৃষ্টি যা মরা মাটিকে আবার জীবিত করে। প্রতিটি আয়াতের শেষে আলাদা শ্রোতার নাম। সে কথায় পরে আসা যাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Raised High, Spread Low",
          "bn": "উঁচুতে তোলা, নিচে বিছানো"
        },
        "p": [
          {
            "en": "Ibn Kathir calls these the signs of His tremendous power and spells out the first of them. The heavens in their height and breadth, the translucence of their bodies, the brilliance of their stars, the fixed ones and the planets; the earth in its lowness and density, with what it holds of mountains and valleys, seas and wastelands, animals and trees. The Muyassar adds the heavens raised without pillars and the earth in its breadth and extent. Both file the sky under evidence: Ibn Kathir under signs of power, the Muyassar under dala'il al-qudra, the proofs of the Lord's power.",
            "bn": "ইবন কাসীর এগুলোকে বলেন তাঁর মহা কুদরতের নিদর্শন, আর প্রথমটির বিস্তারিত ছবি আঁকেন। আসমান তার উচ্চতা ও বিস্তারে, তার দেহগুলোর স্বচ্ছতায়, তার তারকারাজির ঝলমলে আলোয়, স্থির তারা আর চলমান গ্রহ মিলিয়ে। যমীন তার নিচু অবস্থান ও ঘনত্বে, তার পাহাড় ও উপত্যকায়, সাগর ও মরুপ্রান্তরে, প্রাণী ও গাছপালায়। মুয়াসসার যোগ করে খুঁটি ছাড়া উঁচু করা আসমান, আর প্রশস্ত ও বিস্তৃত যমীনের কথা। দুজনেই আকাশকে রাখেন প্রমাণের খাতায়। ইবন কাসীরের ভাষায় কুদরতের নিদর্শন, মুয়াসসারের ভাষায় রব্বানী কুদরতের দলিল।"
          },
          {
            "en": "Al-Qurtubi is brief here, and says why: the creation of the heavens and the earth was discussed earlier, in his commentary on al-Baqara. He adds one note that sharpens the verse: they used to acknowledge that Allah is the Creator. The first hearers did not dispute that the sky had a Maker. The verse takes that agreed point and sets beside it something much nearer, the differences among the hearers themselves, and lists both as signs of the same kind. The rest of the verse, and most of what the commentators say about it, concerns that nearer sign.",
            "bn": "কুরতুবী এখানে সংক্ষেপে সারেন, আর কারণটাও বলেন: আসমান ও যমীনের সৃষ্টি নিয়ে আলোচনা আগেই হয়েছে, সূরা বাকারার তাফসীরে। তবে একটি কথা তিনি যোগ করেন, যাতে আয়াতের ধার বাড়ে: তারা স্বীকার করত যে আল্লাহই স্রষ্টা। আকাশের একজন স্রষ্টা আছেন, এ নিয়ে প্রথম শ্রোতাদের কোনো বিবাদ ছিল না। আয়াত সেই মেনে নেওয়া কথার পাশে রাখে আরও কাছের একটি জিনিস, খোদ শ্রোতাদের নিজেদের মধ্যকার ভিন্নতা। দুটিকে একই জাতের নিদর্শন বলে গণনা করে। আয়াতের বাকি অংশ আর তাফসীরকারদের বেশির ভাগ কথা সেই কাছের নিদর্শন নিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Sky Testifies To",
          "bn": "আকাশ যার সাক্ষ্য দেয়"
        },
        "p": [
          {
            "en": "As-Sa'di draws out what the creation of the heavens and the earth points to, and it comes as a list. It points to the greatness of Allah's dominion and the completeness of His power, which brought such vast creatures into being. It points to the completeness of His wisdom, from the precision found in them, and to the breadth of His knowledge, because a creator must know what he has created. Here he quotes 67:14: does He not know, He who created?",
            "bn": "আসমান ও যমীনের সৃষ্টি কোন কোন দিকে ইশারা করে, সা'দী তা খুলে বলেন একটি তালিকায়। প্রথমত, আল্লাহর রাজত্বের বিশালতা আর তাঁর পূর্ণ কুদরত, যা এত বিরাট সৃষ্টিকে অস্তিত্বে এনেছে। তারপর তাঁর পূর্ণ হিকমত, কারণ এগুলোর গড়নে আছে নিখুঁত দক্ষতা। তারপর তাঁর জ্ঞানের ব্যাপ্তি, কারণ যিনি সৃষ্টি করেন, তাঁকে জানতেই হয় তিনি কী সৃষ্টি করেছেন। এখানে তিনি ৬৭:১৪ আয়াত উদ্ধৃত করেন: যিনি সৃষ্টি করেছেন, তিনি কি জানবেন না?"
          },
          {
            "en": "The list goes on. The creation points to the reach of His mercy and bounty, because of the great benefits placed in it; to His being the One who wills, choosing what He pleases, because of the particular features and distinctions things have been given; and to His being alone worthy of worship, since the One who alone creates must alone be worshipped. As-Sa'di calls all of these rational proofs to which Allah has drawn the attention of minds, commanding them to reflect and to draw the lesson out.",
            "bn": "তালিকা এখানেই শেষ নয়। এই সৃষ্টি ইশারা করে তাঁর রহমত ও অনুগ্রহের ব্যাপকতার দিকে, কারণ এর ভেতরে রাখা আছে বড় বড় উপকার। ইশারা করে যে তিনিই ইচ্ছার মালিক, যা চান বেছে নেন, কারণ প্রতিটি জিনিসকে দেওয়া হয়েছে আলাদা বৈশিষ্ট্য ও স্বাতন্ত্র্য। আর ইশারা করে যে ইবাদতের হকদার একমাত্র তিনিই, কেননা সৃষ্টিতে যিনি একা, ইবাদতেও তাঁকেই একা রাখতে হয়। সা'দীর ভাষায় এগুলো সবই বুদ্ধির দলিল। আল্লাহ মানুষের বিবেককে এগুলোর দিকে মনোযোগী করেছেন, আর হুকুম দিয়েছেন চিন্তা করতে ও শিক্ষা বের করে আনতে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Tongue, Many Languages",
          "bn": "এক জিভ, অগণিত ভাষা"
        },
        "p": [
          {
            "en": "Alsinatikum is the plural of lisan, the tongue. Most of the commentators take it straight to languages: Ibn Kathir says it means al-lughat, the Muyassar writes your languages, and al-Baghawi says the difference of languages, Arabic, non-Arab speech and others. At-Tabari keeps both layers in a single gloss: the difference in the speech of your tongues and in their languages. Al-Qurtubi starts from the organ itself. The tongue is in the mouth, he says, and in it lies the difference of languages, Arabic, non-Arab, Turkish and the speech of the Rum.",
            "bn": "আলসিনাতিকুম শব্দটি লিসান অর্থাৎ জিভের বহুবচন। বেশির ভাগ তাফসীরকার একে সরাসরি ভাষা অর্থে নেন। ইবন কাসীর বলেন, এর মানে আল-লুগাত, ভাষাসমূহ। মুয়াসসার লেখে, তোমাদের ভাষা। বাগাভী বলেন, ভাষার ভিন্নতা: আরবি, অনারব ভাষা আর অন্যান্য। তাবারী একটিমাত্র ব্যাখ্যায় দুটো স্তরই ধরে রাখেন: তোমাদের জিভের উচ্চারণ ও তার ভাষার ভিন্নতা। কুরতুবী শুরু করেন খোদ অঙ্গটি থেকে। জিভ থাকে মুখের ভেতরে, তিনি বলেন, আর এতেই ভাষার ভিন্নতা: আরবি, অনারব, তুর্কি আর রোমানদের ভাষা।"
          },
          {
            "en": "Ibn Kathir makes the point concrete with the peoples of his own world. These speak Arabic, he says, and the Tatars have another language, and so do the Georgians, the Rum, the Franks, the Berbers, the Takrur, the Abyssinians, the Indians, the Persians, the Slavs, the Khazars, the Armenians and the Kurds, and so on, beyond what anyone but Allah knows of the difference among the languages of the children of Adam. The list ranks no one. It names neighbours and ends by handing the count back to Allah.",
            "bn": "ইবন কাসীর কথাটাকে বাস্তব করে তোলেন তাঁর নিজের চেনা দুনিয়ার জাতিগুলোর নাম দিয়ে। এরা আরবি বলে, তিনি লেখেন, তাতারদের আছে আরেক ভাষা। তেমনি জর্জিয়ান, রোমান, ফ্রাঙ্ক, বারবার, তাকরুর, হাবশী, হিন্দুস্তানি, পারসিক, স্লাভ, খাজার, আর্মেনীয় ও কুর্দিদেরও নিজ নিজ ভাষা। এর বাইরেও আদমসন্তানের ভাষার এত ভিন্নতা, যার খবর আল্লাহ ছাড়া কেউ রাখে না। তালিকাটা কাউকে উঁচু বা নিচু করে না। প্রতিবেশীদের নাম গুনে শেষে হিসাবটা আল্লাহর হাতেই ফিরিয়ে দেয়।"
          },
          {
            "en": "As-Sa'di finds the sign at a finer grain. You are many and varied, he says, though the origin is one and the points where letters are articulated are the same; yet you will not find two voices that agree in every respect, nor two colours alike in every respect, without some difference between them by which they are told apart. On his reading the sign of the tongue is not only that nations speak differently. It reaches down to the single voice, which belongs to one speaker and to no one else.",
            "bn": "সা'দী নিদর্শনটা খোঁজেন আরও সূক্ষ্ম স্তরে। তোমরা সংখ্যায় অনেক, পরস্পর থেকে ভিন্ন, অথচ মূল একই, অক্ষর উচ্চারণের জায়গাগুলোও একই। তবু এমন দুটি কণ্ঠ পাবে না যা সব দিক থেকে মিলে যায়, এমন দুটি রংও না যা সব দিক থেকে এক। কিছু না কিছু পার্থক্য থাকবেই, যা দিয়ে একটিকে আরেকটি থেকে আলাদা চেনা যায়। তাঁর পাঠে জিভের নিদর্শন শুধু এই নয় যে জাতিগুলো আলাদা ভাষায় কথা বলে। তা নেমে আসে প্রতিটি কণ্ঠ পর্যন্ত, যা কেবল একজনেরই।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Face Its Own",
          "bn": "প্রতিটি মুখ আপন গড়নে"
        },
        "p": [
          {
            "en": "Alwanikum, your colours, is read at two widths. At-Tabari glosses it as the difference in the colours of your bodies, and al-Qurtubi and al-Baghawi name them: white, black and red. Al-Qurtubi places the colours in the suwar, the forms, and adds that you hardly see anyone without being able to tell him apart from the next. Al-Baghawi attaches a short clause that carries the whole sign: and you are the children of one man and one woman.",
            "bn": "আলওয়ানিকুম, তোমাদের রং। এর পাঠ দুই রকম পরিসরের। তাবারী ব্যাখ্যা করেন তোমাদের দেহের রঙের ভিন্নতা বলে। কুরতুবী ও বাগাভী রংগুলোর নামও বলেন: সাদা, কালো ও লাল। কুরতুবী রংকে রাখেন সুরত বা গড়নের মধ্যে, আর যোগ করেন যে প্রায় কাউকেই এমন দেখবে না যাকে অন্যজন থেকে আলাদা করে চেনা যায় না। বাগাভী জুড়ে দেন ছোট্ট একটি বাক্য, যার মধ্যে গোটা নিদর্শনটাই ধরা: অথচ তোমরা একজন পুরুষ ও একজন নারীর সন্তান।"
          },
          {
            "en": "Ibn Kathir reads alwan more widely, as hula, the features by which a person is known. All the people of the earth, he says, from the time Allah created Adam (AS) until the Hour, have two eyes and two eyebrows, a nose and a forehead, a mouth and two cheeks, and not one of them resembles another. Something always sets each apart, in bearing, in form or in speech, whether plain to see or hidden until it shows itself on careful contemplation.",
            "bn": "ইবন কাসীর আলওয়ানকে আরও প্রশস্ত অর্থে পড়েন: হুলা, অর্থাৎ চেহারার সেই গড়ন যা দিয়ে মানুষকে চেনা যায়। আল্লাহ যখন আদম (আঃ)-কে সৃষ্টি করেছেন তখন থেকে কিয়ামত পর্যন্ত পৃথিবীর সব মানুষের আছে দুই চোখ, দুই ভুরু, নাক ও কপাল, মুখ ও দুই গাল। তবু একজন আরেকজনের মতো নয়। চালচলনে, অবয়বে বা কথায় কিছু না কিছু তাকে আলাদা করে দেয়ই। সেই পার্থক্য কখনো চোখে পড়ে সহজেই, কখনো লুকিয়ে থাকে, ধরা দেয় কেবল মনোযোগ দিয়ে দেখলে।"
          },
          {
            "en": "He presses the point to its limit. Every face has a style of its own and a form unlike any other, and even if a group shared some trait of beauty or ugliness, there would still be a difference between each of them and the next. Ma'arif al-Qur'an makes the same observation from the family: babies of different colour and hue are born to the same parents under the same circumstances, and it calls this the marvel of Allah's creation.",
            "bn": "কথাটাকে তিনি শেষ সীমা পর্যন্ত নিয়ে যান। প্রতিটি মুখের নিজস্ব ধরন, এমন গড়ন যা আর কারও সঙ্গে মেলে না। কোনো দল যদি সৌন্দর্য বা অসৌন্দর্যের কোনো বৈশিষ্ট্যে মিলেও যায়, তবু তাদের প্রত্যেকের সঙ্গে প্রত্যেকের কিছু তফাত থেকেই যায়। মাআরিফুল কুরআন একই কথা দেখায় পরিবারের ভেতর থেকে। একই বাবা-মায়ের ঘরে, একই অবস্থায়, ভিন্ন ভিন্ন রং ও আভার শিশু জন্ম নেয়। একে সে বলে আল্লাহর সৃষ্টির বিস্ময়।"
          }
        ]
      },
      {
        "h": {
          "en": "Not the Parents' Doing",
          "bn": "বাবা-মায়ের হাতের কাজ নয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi turns the observation into an argument. These differences, he says, are not the work of the drop of fluid from which a child begins, nor the work of the two parents. So there must be a doer, and it is known that the doer is Allah, exalted is He. He calls this one of the clearest proofs of the Disposer of affairs, the Maker. No parent chooses the face or the voice a child is born with, so the choosing lies elsewhere.",
            "bn": "কুরতুবী এই পর্যবেক্ষণকে যুক্তিতে রূপ দেন। এই ভিন্নতাগুলো সেই বীর্যবিন্দুর কাজ নয় যা থেকে শিশুর শুরু, বাবা-মা দুজনেরও কাজ নয়। তাহলে একজন কর্তা থাকতেই হবে, আর জানা কথা, সেই কর্তা মহান আল্লাহ। তাঁর মতে এটি সেই মুদাব্বির ও বারী, অর্থাৎ সবকিছুর পরিচালক ও স্রষ্টার পক্ষে সবচেয়ে স্পষ্ট দলিলগুলোর একটি। কোনো বাবা-মা ঠিক করে দেন না সন্তান কোন চেহারা বা কোন কণ্ঠ নিয়ে জন্মাবে। বেছে নেওয়ার কাজটা তাই অন্য কারও।"
          },
          {
            "en": "As-Sa'di draws two conclusions from the same difference. It shows the completeness of His power and the reach of His will. It also shows His care for His servants and His mercy toward them, for He decreed the difference so that likeness would not set in and cause confusion, with many purposes and needs lost as a result. Ma'arif al-Qur'an says the wisdom behind the colours would need a lengthy description beyond its scope, though much of it can be grasped with a little reflection; it names none. Of the commentaries quoted here, only as-Sa'di's spells a purpose out.",
            "bn": "একই ভিন্নতা থেকে সা'দী দুটি সিদ্ধান্ত টানেন। এতে দেখা যায় তাঁর কুদরতের পূর্ণতা আর তাঁর ইচ্ছার কার্যকারিতা। আবার দেখা যায় বান্দাদের প্রতি তাঁর যত্ন ও রহমত। তিনি এই ভিন্নতা নির্ধারণ করেছেন যাতে সবাই একরকম হয়ে বিভ্রান্তি না ঘটে, আর তাতে বহু উদ্দেশ্য ও প্রয়োজন নষ্ট না হয়। মাআরিফুল কুরআন বলে, রঙের ভিন্নতার পেছনের হিকমত বিস্তারিত বলতে দীর্ঘ আলোচনা লাগবে, তবে সামান্য চিন্তাতেই এর অনেকটা বোঝা যায়। কোনোটির নাম সে উল্লেখ করে না। এখানে উদ্ধৃত তাফসীরগুলোর মধ্যে স্পষ্ট করে উদ্দেশ্য বলেছেন কেবল সা'দী।"
          }
        ]
      },
      {
        "h": {
          "en": "The Knowers, or All the Worlds",
          "bn": "জ্ঞানীরা, নাকি সমগ্র জগৎ"
        },
        "p": [
          {
            "en": "The verse's last word has two readings. Al-Qurtubi first gives it as lil-'alamin, for the worlds, and explains: that is, for the righteous and the wicked alike. Then he notes that Hafs read lil-'alimin, with a kasra on the lam, the plural of 'alim, one who knows. Al-Baghawi records the same of Hafs. Neither argues for one reading over the other, and the article takes no side. The Arabic text and the translation on this page follow Hafs.",
            "bn": "আয়াতের শেষ শব্দটির দুই রকম কিরাআত আছে। কুরতুবী প্রথমে একে পড়েন লিল-আলামীন, সমগ্র জগতের জন্য, আর ব্যাখ্যা দেন: অর্থাৎ নেককার ও বদকার সবার জন্য। এরপর তিনি জানান, হাফস পড়েছেন লিল-আলিমীন, লামের নিচে যের দিয়ে, যা আলিম অর্থাৎ জ্ঞানীর বহুবচন। বাগাভীও হাফসের এই পাঠের কথা উল্লেখ করেন। দুজনের কেউই একটিকে অন্যটির উপর প্রাধান্য দেন না, এই লেখাও কোনো পক্ষ নেয় না। এই পাতার আরবি পাঠ ও অনুবাদ হাফসের কিরাআত অনুযায়ী।"
          },
          {
            "en": "On the Hafs reading, the commentators say who the knowers are. As-Sa'di: the people of knowledge who understand the lessons and ponder the signs. The Muyassar: everyone who has knowledge and insight. At-Tabari's gloss leans on reasoning: in His doing this there are lessons and proofs for His creatures who understand that it does not tire Him to bring them back, after they have perished, to the form they had before death.",
            "bn": "হাফসের কিরাআত ধরে তাফসীরকারেরা বলেন, জ্ঞানী কারা। সা'দীর মতে তারা আহলে ইলম, যারা শিক্ষা বোঝে আর নিদর্শন নিয়ে গভীরভাবে ভাবে। মুয়াসসারের ভাষায়, জ্ঞান ও অন্তর্দৃষ্টির অধিকারী প্রত্যেকে। তাবারীর ব্যাখ্যা ঝুঁকে আছে বুদ্ধির দিকে। তাঁর এই কাজে শিক্ষা ও দলিল আছে সেইসব সৃষ্টির জন্য, যারা বোঝে যে মৃত্যুর পর বিলীন হয়ে যাওয়া মানুষকে আগের গড়নে ফিরিয়ে আনা তাঁকে ক্লান্ত করে না। শব্দটির অর্থ যে তিনি আগেই ব্যাখ্যা করেছেন, সে কথাও জানিয়ে রাখেন।"
          },
          {
            "en": "Only one of the commentaries quoted here says why this sign is for those who know. Ma'arif al-Qur'an notes that the things listed, the sky, the earth, the difference of languages and dialects and of human colour, are signs of divine wisdom that can be recognised and understood with little attention, and hence the verse ends on the persons of knowledge. Its neighbours close differently: 30:21 on a people who give thought, 30:23 on a people who listen, 30:24 on a people who reason. None of these commentaries explains the whole pattern, so it stays an observation.",
            "bn": "এই নিদর্শন কেন জ্ঞানীদের জন্য, তার কারণ এখানে উদ্ধৃত তাফসীরগুলোর মধ্যে একটিমাত্র তাফসীর বলে। মাআরিফুল কুরআনের মতে আয়াতে যা যা এসেছে, আকাশ, পৃথিবী, ভাষা ও উপভাষার ভিন্নতা আর মানুষের রঙের ভিন্নতা, সবই আল্লাহর হিকমতের নিদর্শন, যা অল্প মনোযোগেই চেনা ও বোঝা যায়। তাই আয়াত শেষ হয়েছে জ্ঞানীদের কথা দিয়ে। পাশের আয়াতগুলোর সমাপ্তি অন্যরকম: ৩০:২১ শেষ হয় চিন্তাশীলদের কথায়, ৩০:২৩ যারা শোনে তাদের কথায়, ৩০:২৪ যারা বুদ্ধি খাটায় তাদের কথায়। পুরো এই বিন্যাসের ব্যাখ্যা এই তাফসীরগুলোর কোনোটিতে নেই, তাই এটুকু পর্যবেক্ষণ হিসেবেই থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "Reading Difference Back to Him",
          "bn": "ভিন্নতা থেকে তাঁর দিকে ফেরা"
        },
        "p": [
          {
            "en": "None of the tafsir texts gathered for this verse attaches a hadith to it, so none is quoted here. Nor does any of them rank one language or colour above another. Ibn Kathir lists nations and returns the count to Allah; al-Qurtubi and al-Baghawi name colours side by side; as-Sa'di finds mercy in the difference itself. What all of them do with human variety is read it as evidence: of power, of will, of wisdom, and of a Maker for whom the parents cannot stand in.",
            "bn": "এই আয়াতের জন্য সংগৃহীত তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এখানে কোনো হাদীস উদ্ধৃত হয়নি। একটি ভাষা বা রংকে অন্যটির উপরে স্থান দেয়, এমন কথাও তাদের কারও নেই। ইবন কাসীর জাতিগুলোর নাম গুনে হিসাব আল্লাহর হাতে ফিরিয়ে দেন। কুরতুবী ও বাগাভী রংগুলোর নাম বলেন পাশাপাশি। সা'দী রহমত খুঁজে পান খোদ ভিন্নতার মধ্যেই। মানুষের এই বৈচিত্র্যকে তাঁরা সবাই পড়েন দলিল হিসেবে: কুদরতের, ইচ্ছার, হিকমতের, আর এমন এক স্রষ্টার, যাঁর জায়গা বাবা-মা কখনো নিতে পারেন না।"
          },
          {
            "en": "That gives the verse a practical edge without adding to it. Ibn Kathir said the difference between two faces sometimes shows only on careful contemplation, so the sign is met every day: in a crowd, in a classroom, in a voice speaking an unknown language, in a face recognised across a street. Each is what al-Baghawi pointed to, people who are the children of one man and one woman, and yet no two the same. As-Sa'di's knowers are those who draw the lesson out, and the verse invites its reader to be one of them.",
            "bn": "এতে আয়াতে নতুন কিছু যোগ না করেও এর একটা বাস্তব দিক বেরিয়ে আসে। ইবন কাসীর বলেছেন, দুটি মুখের তফাত কখনো ধরা পড়ে কেবল মনোযোগ দিয়ে দেখলে। তাহলে এই নিদর্শনের দেখা মেলে প্রতিদিন: ভিড়ের মধ্যে, ক্লাসঘরে, অচেনা ভাষায় কথা বলা কোনো কণ্ঠে, রাস্তার ওপারে চিনে ফেলা কোনো মুখে। প্রতিটিই সেই কথা, যার দিকে বাগাভী ইশারা করেছেন: একজন পুরুষ ও একজন নারীর সন্তান, অথচ কোনো দুজন এক নয়। সা'দীর জ্ঞানীরা সেই মানুষ যারা শিক্ষাটা বের করে আনে। আয়াত তার পাঠককে তাদের একজন হতে ডাকে।"
          }
        ]
      }
    ]
  },
  "30:24-25": {
    "sections": [
      {
        "h": {
          "en": "Five Signs, Then Their Sum",
          "bn": "পাঁচ নিদর্শন, তারপর সারকথা"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an counts the lightning and the rain of 30:24 as the fifth sign of divine omnipotence in this passage, and the standing of heaven and earth in 30:25 as the sixth. The run opened at 30:20 and went on through 30:21 and 30:22. Just before these verses, 30:23 named your sleep by night and day and your seeking of His bounty, signs for a people who listen. Right after them, 30:26 gathers everything in: to Him belongs whoever is in the heavens and the earth, and all are devoutly obedient to Him.",
            "bn": "মাআরিফুল কুরআন এই অংশে আল্লাহর কুদরতের নিদর্শনগুলো গুনে গুনে দেখায়। তার হিসাবে ৩০:২৪ আয়াতের বিদ্যুৎ আর বৃষ্টি পঞ্চম নিদর্শন, আর ৩০:২৫ আয়াতে আসমান ও জমিনের টিকে থাকা ষষ্ঠ। ধারাটা শুরু হয়েছিল ৩০:২০ আয়াতে, তারপর এগিয়েছে ৩০:২১ ও ৩০:২২ আয়াত হয়ে। ঠিক আগে ৩০:২৩ বলেছে রাতে ও দিনে তোমাদের ঘুম আর তাঁর অনুগ্রহ তালাশের কথা, যারা শোনে তাদের জন্য নিদর্শন। আর ঠিক পরে ৩০:২৬ সবকিছু এক জায়গায় এনে দেয়: আসমান ও জমিনে যে আছে সবাই তাঁর, সবাই তাঁর অনুগত।"
          },
          {
            "en": "Ma'arif makes a further claim about the shape of the whole run: the sixth sign is in fact the sum and substance of the five before it, and those five were revealed to explain and elaborate it. On that reading, the passage moves from the body, the home, the tongue, the night and the weather toward one conclusion: everything that stands, stands by a command, and that command will one day call. The closings shift as well. The listening of 30:23 gives way here to ya'qilun, a people who use reason.",
            "bn": "গোটা ধারাটা নিয়ে মাআরিফুল কুরআন আরও একটা কথা বলে। ষষ্ঠ নিদর্শনটি আসলে আগের পাঁচটির সারকথা, আর ওই পাঁচটি নাযিল হয়েছে এটিকেই ব্যাখ্যা করতে, খুলে বলতে। এভাবে পড়লে ধারাটা মানুষের দেহ, ঘর, ভাষা, রাত আর আবহাওয়া পেরিয়ে একটি সিদ্ধান্তে গিয়ে থামে। যা কিছু টিকে আছে, একটি হুকুমেই টিকে আছে, আর সেই হুকুম একদিন ডাক দেবে। আয়াতের শেষ কথাগুলোও বদলায়। ৩০:২৩ শেষ হয়েছিল শোনার কথায়, আর এখানে আসে ইয়া'কিলূন: যারা বুদ্ধি খাটায়।"
          }
        ]
      },
      {
        "h": {
          "en": "He Shows You First",
          "bn": "আগে তিনি দেখান"
        },
        "p": [
          {
            "en": "The opening is unusual. Earlier in the run, of His signs leads into a noun or into an, that; here it runs straight into a verb, yurikum, He shows you. At-Tabari reports the grammarians' views. A Basran held that an is left out because the sense shows it; a Kufan made min stand for an omitted noun, of His signs is a sign He shows you, or read the order as He shows you the lightning, of His signs. His own verdict: min here means some of, so it points to the missing noun and the Arabs drop the noun with it.",
            "bn": "আয়াতের শুরুটা একটু ব্যতিক্রমী। এ ধারায় এতক্ষণ 'ওয়া মিন আয়াতিহী'র পরে এসেছে কোনো নাম-শব্দ, নয়তো 'আন' (যে)। এখানে সরাসরি একটি ক্রিয়া: ইউরীকুম, তিনি তোমাদের দেখান। তাবারী ব্যাকরণবিদদের মত তুলে ধরেন। বসরার এক ব্যাকরণবিদের মতে 'আন' বাদ পড়েছে, কারণ অর্থ থেকেই তা বোঝা যায়। কূফার এক ব্যাকরণবিদের মতে 'মিন' একটি উহ্য নাম-শব্দের জায়গা নিয়েছে: তাঁর নিদর্শনের মধ্যে একটি নিদর্শন, যা দিয়ে তিনি দেখান। অথবা বাক্যটা এভাবে সাজানো: তিনি তোমাদের বিদ্যুৎ দেখান, তাঁর নিদর্শনের মধ্য থেকে। তাবারীর নিজের রায়: 'মিন' এখানে অংশ বোঝায়, তাই উহ্য শব্দের দিকে ইঙ্গিত সে নিজেই করে, আর আরবরা তার সঙ্গে শব্দটি ফেলে দেয়।"
          },
          {
            "en": "Al-Qurtubi lists the same possibilities, cites a line by Tarafa that drops an in the same way, and adds az-Zajjaj's reading, which makes the verse one sentence joined to another. As-Sa'di then reads the verse in the order the weather keeps. Of His signs, he says, is that He sends down on you the rain by which lands and servants live, and before it falls He shows you its forerunners, thunder and lightning, which are feared and hoped in. The verse keeps the same order: the showing comes before the sending down.",
            "bn": "কুরতুবীও একই সম্ভাবনাগুলো উল্লেখ করেন। 'আন' এভাবে বাদ দেওয়ার নজির হিসেবে তিনি তারাফার একটি পঙক্তি আনেন, আর যাজ্জাজের মতটি যোগ করেন: এখানে এক বাক্যের সঙ্গে আরেক বাক্য জুড়ে দেওয়া হয়েছে। সা'দী আবার আয়াতটি পড়েন আবহাওয়ার নিজের ক্রমে। তাঁর ভাষায়, তাঁর নিদর্শনের মধ্যে আছে এই যে তিনি তোমাদের উপর বৃষ্টি নামান, যাতে জনপদ আর বান্দারা প্রাণ পায়। আর নামার আগে দেখান তার অগ্রদূত, মেঘের গর্জন আর বিদ্যুৎ, যা দেখে ভয়ও হয়, আশাও জাগে। আয়াতের ক্রমও তাই: আগে দেখানো, পরে নামানো।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Fear, Whose Hope",
          "bn": "কার ভয়, কার আশা"
        },
        "p": [
          {
            "en": "Khawfan wa-tama'an, in fear and in hope: the commentators name the objects of the two feelings in several ways. Qatada, whose reading at-Tabari makes his own and al-Qurtubi and al-Baghawi also carry, splits them between people, fear for the traveller and hope for the resident. Ad-Dahhak, in al-Qurtubi, splits them by outcome: fear of thunderbolts, hope of rain, and the Muyassar says the same. Yahya ibn Sallam, also in al-Qurtubi, places both in the field: fear that hail will ruin the crops, hope that rain will bring the crops to life.",
            "bn": "খাওফান ওয়া তামাআন, ভয় আর আশা। এই দুই অনুভূতি ঠিক কী নিয়ে, তাফসীরকারেরা তা কয়েকভাবে বলেছেন। কাতাদা দুটোকে ভাগ করেন মানুষ ধরে: ভয় মুসাফিরের জন্য, আশা ঘরে থাকা মানুষের জন্য। তাবারী এই ব্যাখ্যাকেই নিজের করে নিয়েছেন, কুরতুবী আর বাগাভীও এটি এনেছেন। দাহহাকের কথা কুরতুবী আনেন, তিনি ভাগ করেন পরিণতি ধরে: ভয় বজ্রপাতের, আশা বৃষ্টির। মুয়াসসারও তা-ই বলে। কুরতুবীতেই ইয়াহইয়া ইবন সাল্লামের মত আছে, যিনি দুটোকেই ক্ষেতে নিয়ে যান: ভয়, শিলা পড়ে ফসল নষ্ট হবে। আশা, বৃষ্টি এসে ফসলে প্রাণ ফেরাবে।"
          },
          {
            "en": "Ibn Kathir reads the fear as fear of what may follow the flash, rains that do harm or thunderbolts that destroy, and the hope as hope in its gleam and in the rain people need. Ma'arif al-Qur'an keeps both inside one flash: a risk of its striking, and so of destruction, and at the same moment hope of the rain that follows. Traveller or farmer, thunderbolt or hail, the verse itself names only the two feelings and leaves their objects open. The readings are best held side by side, none of them ranked above the others.",
            "bn": "ইবন কাসীরের মতে ভয়টা চমকের পরে যা আসতে পারে তার: ক্ষতি করা বৃষ্টি, কিংবা ধ্বংস করা বজ্রপাত। আর আশাটা তার ঝলকে, আর মানুষের যে বৃষ্টির দরকার তাতে। মাআরিফুল কুরআন দুটোকেই একটি চমকের ভেতরে রাখে। তাতে আঘাত হানার ঝুঁকি আছে, তাই ধ্বংসেরও। আবার একই মুহূর্তে পরে বৃষ্টি আসার আশাও আছে। মুসাফির হোক বা কৃষক, বজ্রপাত হোক বা শিলা, আয়াত নিজে শুধু দুই অনুভূতির নাম নেয়, কিসের ভয় আর কিসের আশা তা খোলা রাখে। তাই এ ব্যাখ্যাগুলো পাশাপাশি রাখাই ভালো, কোনোটাকে অন্যগুলোর উপরে না তুলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Lightning That Brings No Rain",
          "bn": "যে বিদ্যুতে বৃষ্টি নেই"
        },
        "p": [
          {
            "en": "Al-Qurtubi keeps one more reading, from Ibn Bahr, and it moves the fear somewhere new. The fear is that the lightning is barq khullab, a flash that brings no rain; the hope is that it does rain. He cites a poet: let your lightning not be a barren lightning, for the best lightning is the one that has rain with it. Another poet says he went down to the watering places with no provision except his reckoning on the lightning of the clouds. On this reading the danger is not the bolt but the disappointment.",
            "bn": "কুরতুবী আরও একটি ব্যাখ্যা রেখেছেন ইবন বাহরের কাছ থেকে, আর তাতে ভয়টা সরে যায় নতুন জায়গায়। ভয় এই যে, বিদ্যুৎটা হয়তো 'বারকুন খুল্লাব', এমন চমক যার পেছনে বৃষ্টি নেই। আশা এই যে, এবার বৃষ্টি হবে। তিনি এক কবির পঙক্তি আনেন: তোমার বিদ্যুৎ যেন ফাঁকা বিদ্যুৎ না হয়, সেরা বিদ্যুৎ তো সেটাই যার সঙ্গে বৃষ্টি আছে। আরেক কবি বলেন, তিনি পানির ঘাটে গেছেন কোনো পাথেয় ছাড়াই, সম্বল শুধু মেঘের বিদ্যুৎ দেখে গুনে রাখা ভরসা। এ পাঠে বিপদটা বজ্রপাতে নয়, আশাভঙ্গে।"
          },
          {
            "en": "Al-Qurtubi explains the word. Khullab lightning is the kind with no rain in it, as if it deceives, and so a person who promises and does not deliver is told: you are nothing but khullab lightning. The word is also used, he notes, for a cloud with no rain in it. On this reading the sign says something about hope itself. A flash can promise, but only the One who sends down water from the sky fulfils. Hope that rests on the flash can be let down; hope that rests on Him rests where it belongs.",
            "bn": "শব্দটার মানে কুরতুবী খুলে বলেন। খুল্লাব বিদ্যুৎ মানে যাতে বৃষ্টি নেই, যেন সে ধোঁকা দেয়। তাই কেউ কথা দিয়ে কথা না রাখলে তাকে বলা হয়: তুমি তো খুল্লাব বিদ্যুৎ ছাড়া কিছু নও। তিনি এটাও জানান, বৃষ্টিহীন মেঘকেও খুল্লাব বলা হয়। এ পাঠে নিদর্শনটি আশা সম্পর্কেই কিছু শেখায়। চমক কথা দিতে পারে, কিন্তু কথা রাখেন একমাত্র তিনিই, যিনি আকাশ থেকে পানি নামান। চমকের উপর রাখা আশা ভেঙে যেতে পারে। তাঁর উপর রাখা আশা ঠিক জায়গাতেই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Rain on Worn-Out Ground",
          "bn": "জীর্ণ মাটিতে বৃষ্টি"
        },
        "p": [
          {
            "en": "Then wa-yunazzilu mina s-sama'i ma'an, and He sends down water from the sky, fa-yuhyi bihi l-arda ba'da mawtiha, and by it gives life to the earth after its death. At-Tabari explains the earth's death as its drought and its wearing away: the rain brings the dead land to life, so it sprouts and its crops come out. Al-Baghawi has after its dryness and barrenness, and the Muyassar after its drought and parching. The same words, giving life to the earth after its death, already stood in 30:19, followed there by and thus you will be brought out.",
            "bn": "তারপর: ওয়া ইউনাযযিলু মিনাস সামায়ি মাআন, তিনি আকাশ থেকে পানি নামান, ফা ইউহয়ী বিহিল আরদা বা'দা মাওতিহা, আর তা দিয়ে জমিনকে তার মৃত্যুর পর জীবিত করেন। তাবারীর ব্যাখ্যায় জমিনের মৃত্যু মানে খরা আর ক্ষয়ে যাওয়া। বৃষ্টি মরা মাটিকে বাঁচিয়ে তোলে, তাতে অঙ্কুর গজায়, ফসল বেরিয়ে আসে। বাগাভী বলেন শুকিয়ে যাওয়া আর অনুর্বর হয়ে পড়ার পর, মুয়াসসার বলে খরা আর শুষ্কতার পর। জমিনকে তার মৃত্যুর পর জীবিত করার এই কথাটা ৩০:১৯ আয়াতেও এসেছে, আর সেখানে পরের কথাটি ছিল: এভাবেই তোমাদের বের করা হবে।"
          },
          {
            "en": "Ibn Kathir draws that conclusion here too. The earth was lifeless, with nothing growing in it; then the water reached it, and he quotes 22:5: it stirs and swells and puts forth every lovely kind. In that, he says, is a clear sign and proof of the Return and of the Hour's coming. As-Sa'di finds several things shown at once: His goodness reaching everyone, the breadth of His knowledge, the perfection of His making, the greatness of His wisdom, and that He gives life to the dead as He gave life to the earth after its death.",
            "bn": "ইবন কাসীর এখানেও সেই সিদ্ধান্তই টানেন। জমিন ছিল প্রাণহীন, কিছুই জন্মাত না। তারপর পানি পৌঁছাল, আর তিনি ২২:৫ উদ্ধৃত করেন: তা আন্দোলিত হয়, ফুলে ওঠে, আর সব রকমের সুন্দর উদ্ভিদ উৎপন্ন করে। তাঁর মতে এতে পুনরুত্থান আর কিয়ামত কায়েম হওয়ার স্পষ্ট নিদর্শন ও প্রমাণ আছে। সা'দী এখানে একসঙ্গে কয়েকটি জিনিস দেখতে পান: সবার কাছে পৌঁছানো তাঁর অনুগ্রহ, তাঁর জ্ঞানের বিস্তার, তাঁর সৃষ্টির নিখুঁত গড়ন, তাঁর হিকমতের মহত্ত্ব। আর এটাও যে, তিনি মৃতকে জীবিত করেন, যেমন জমিনকে তার মৃত্যুর পর জীবিত করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Keeping What the Eye Saw",
          "bn": "দেখাটুকু ধরে রাখা"
        },
        "p": [
          {
            "en": "Inna fi dhalika la-ayatin li-qawmin ya'qilun: in that are signs for a people who use reason. At-Tabari calls them lessons and evidences for those who understand from Allah His proofs. The Muyassar names what they prove, His complete power, His great wisdom and His kindness, for everyone with a mind that guides him. Ma'arif al-Qur'an says the mysteries of lightning and rain, and of the growth that follows, are grasped by those with intellect. As-Sa'di gives the fullest account: minds that grasp what they hear and see, keep it, and infer from it what it was made to point to.",
            "bn": "ইন্না ফী যালিকা লা আয়াতিল লি কাওমিই ইয়া'কিলূন: যারা বুদ্ধি খাটায়, তাদের জন্য এতে অবশ্যই নিদর্শন আছে। তাবারী এগুলোকে বলেন শিক্ষা আর প্রমাণ, তাদের জন্য যারা আল্লাহর কাছ থেকে তাঁর দলিলগুলো বোঝে। মুয়াসসার জানায় এগুলো কী প্রমাণ করে: তাঁর পূর্ণ কুদরত, তাঁর মহান হিকমত আর তাঁর অনুগ্রহ, যার এমন বুদ্ধি আছে যা তাকে পথ দেখায় তার জন্য। মাআরিফুল কুরআন বলে, বিদ্যুৎ আর বৃষ্টির রহস্য, আর তার পরে গজিয়ে ওঠা সবুজের রহস্য, বুদ্ধিমানরাই বোঝে। সবচেয়ে পূর্ণ বিবরণ সা'দীর: এমন বুদ্ধি, যা শোনা ও দেখা জিনিস বোঝে, মনে ধরে রাখে, আর তা থেকে সেই সত্যে পৌঁছায় যার দিকে ইশারা করতেই জিনিসটা বানানো।"
          }
        ]
      },
      {
        "h": {
          "en": "Held in Place by a Command",
          "bn": "এক হুকুমে স্থির"
        },
        "p": [
          {
            "en": "Wa-min ayatihi an taquma s-sama'u wa-l-ardu bi-amrihi: and of His signs is that the heaven and the earth stand by His command. At-Tabari reads it as one of His proofs of His power over whatever He wills: heaven and earth stand by His command, in submission and obedience to Him, without pillars that you see. Qatada, in at-Tabari, says they stood by His command without pillars, and al-Baghawi reports the same from Ibn Mas'ud. Al-Baghawi adds, under it is said, that their standing continues by His command.",
            "bn": "ওয়া মিন আয়াতিহী আন তাকূমাস সামাউ ওয়াল আরদু বি আমরিহী: তাঁর নিদর্শনের মধ্যে আছে এই যে, আসমান ও জমিন তাঁর হুকুমে দাঁড়িয়ে আছে। তাবারীর পাঠে এটি তাঁর একটি দলিল, যা দেখায় তিনি যা চান তা-ই করতে পারেন। আসমান আর জমিন তাঁর হুকুমে দাঁড়িয়ে, তাঁর প্রতি বিনীত ও অনুগত হয়ে, এমন কোনো খুঁটি ছাড়া যা তোমরা দেখো। তাবারীতে কাতাদা বলেন, দুটোই তাঁর হুকুমে খুঁটি ছাড়া দাঁড়িয়েছে। বাগাভী একই কথা আনেন ইবন মাসঊদ (রাঃ) থেকে। বাগাভী 'বলা হয়' বলে আরও যোগ করেন: তাদের এই দাঁড়িয়ে থাকা টিকে আছে তাঁর হুকুমেই।"
          },
          {
            "en": "Al-Qurtubi gives three glosses of bi-amrihi: by His power, holding them without pillars; by His management and wisdom, holding them for the good of creation; or by His leave. Then he adds: and the meaning is one. The Muyassar and as-Sa'di describe the standing as settled and firm: the earth has not quaked and the sky has not fallen on the earth. Ibn Kathir sets the verse beside 22:65 and 35:41 and glosses it as standing firm by His command to them and His subjecting of them. He also relays, without a chain, that 'Umar (RA) used this verse's wording in his emphatic oaths.",
            "bn": "বি আমরিহী কথাটির তিনটি ব্যাখ্যা দেন কুরতুবী: তাঁর কুদরতে, যা দিয়ে তিনি খুঁটি ছাড়াই এ দুটোকে ধরে রাখেন। অথবা তাঁর পরিচালনা আর হিকমতে, সৃষ্টির কল্যাণের জন্য ধরে রাখেন। অথবা তাঁর অনুমতিতে। তারপর বলেন: অর্থ একই। মুয়াসসার আর সা'দী এই দাঁড়িয়ে থাকাকে বলেন স্থির ও অটল থাকা: জমিন কেঁপে ওঠেনি, আকাশ জমিনের উপর ভেঙে পড়েনি। ইবন কাসীর আয়াতটিকে ২২:৬৫ ও ৩৫:৪১ আয়াতের পাশে রাখেন, আর বলেন, এ দুটো তাঁর হুকুমে আর তাঁর বশে রাখায় অটল দাঁড়িয়ে আছে। তিনি কোনো সনদ ছাড়া এটাও জানান যে উমর (রাঃ) জোর দিয়ে কসম খাওয়ার সময় এই আয়াতের শব্দ ব্যবহার করতেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Called Once, Out at Once",
          "bn": "এক ডাকেই বেরিয়ে আসা"
        },
        "p": [
          {
            "en": "Thumma idha da'akum da'watan mina l-ardi idha antum takhrujun: then when He calls you with one call from the earth, at once you come out. The words from the earth can attach to the call or to the coming out, and the sources name both. Ibn 'Abbas, in al-Baghawi, glosses them as from the graves, set beside the call. Al-Baghawi then says most scholars take the meaning as: when He calls you with one call, you come out from the earth. At-Tabari's wording runs that way, and he cites ad-Dahhak saying of you come out: from the earth.",
            "bn": "সুম্মা ইযা দাআকুম দা'ওয়াতাম মিনাল আরদি ইযা আনতুম তাখরুজূন: তারপর যখন তিনি তোমাদের মাটি থেকে একটি ডাক দেবেন, তখনই তোমরা বেরিয়ে আসবে। 'মাটি থেকে' কথাটা ডাকের সঙ্গেও যুক্ত হতে পারে, বেরিয়ে আসার সঙ্গেও। দুটো মতই সূত্রগুলোতে আছে। বাগাভীতে ইবন আব্বাস (রাঃ) ডাকের পাশে এর অর্থ করেন 'কবর থেকে'। তারপর বাগাভী জানান, বেশির ভাগ আলিমের মতে অর্থটা এই: তিনি যখন তোমাদের একটি ডাক দেবেন, তোমরা মাটি থেকে বেরিয়ে আসবে। তাবারীর ভাষাও এ পথে চলে, আর তিনি দাহহাকের কথা আনেন, যিনি 'তোমরা বেরিয়ে আসবে' প্রসঙ্গে বলেছেন: মাটি থেকে।"
          },
          {
            "en": "Al-Qurtubi reads the verse for its speed. He who did all these things can raise you from your graves, and what is meant is how fast it happens, with no pause and no lingering, as whoever is called by a caller who must be obeyed answers him. He quotes a poet: I called Kulayb by his name, and it was as if I had called the top of a mountain, or quicker still, meaning the echo, or a rock set rolling. Of the two idhas, he notes, the first is conditional and the second marks a sudden arrival. The Muyassar: you come out of the graves, hastening.",
            "bn": "কুরতুবী আয়াতটি পড়েন তার গতির দিক থেকে। যিনি এসব করেছেন, তিনি তোমাদের কবর থেকে উঠাতে পারেন, আর বলার উদ্দেশ্য হলো তা কত দ্রুত ঘটবে: কোনো বিরতি নেই, কোনো দেরি নেই, যেমন যাকে মানতেই হয় এমন কেউ ডাকলে ডাক শোনামাত্র মানুষ সাড়া দেয়। তিনি এক কবির পঙক্তি আনেন: আমি কুলাইবকে নাম ধরে ডাকলাম, যেন পাহাড়ের চূড়াকে ডাকলাম, কিংবা তারও চেয়ে দ্রুত। অর্থাৎ প্রতিধ্বনি, কিংবা গড়িয়ে পড়া পাথর। দুই 'ইযা' নিয়েও তিনি বলেন: প্রথমটি শর্ত বোঝায়, দ্বিতীয়টি হঠাৎ এসে পড়া। মুয়াসসারের ভাষায়: তোমরা কবর থেকে বেরিয়ে আসবে দ্রুত ছুটে।"
          }
        ]
      },
      {
        "h": {
          "en": "Coming Out, Not Brought Out",
          "bn": "বের হওয়া, বের করা নয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a point of reading. The readers, he says, agreed on takhrujun here, active: you come out. In 7:25 the Madinans read tukhrajun, you will be brought out, while the Iraqis read the active, which Abu 'Ubayd favoured. The meanings are close, but the Madinans told the two apart by the flow of each passage: the passive suits al-A'raf, since dying is not their own act and neither is being brought out; the active suits this verse, when He calls you, you come out, that is, you obey. He adds that az-Zamakhshari reports takhrujun read both ways, without that distinction.",
            "bn": "কুরতুবী এখানে কিরাআতের একটি বিষয় লিখে রাখেন। তাঁর ভাষায়, কারীরা এখানে একমত হয়ে পড়েছেন 'তাখরুজূন', কর্তৃবাচ্যে: তোমরা বেরিয়ে আসবে। ৭:২৫ আয়াতে মদীনার কারীরা পড়েছেন 'তুখরাজূন', তোমাদের বের করা হবে, আর ইরাকের কারীরা পড়েছেন কর্তৃবাচ্যে, আবু উবাইদের ঝোঁকও সেদিকে। অর্থ কাছাকাছি, তবু মদীনার কারীরা দুই জায়গায় পার্থক্য করেছেন কথার ধারা দেখে। আ'রাফে কর্মবাচ্য মানায়, কারণ মরে যাওয়া তাদের নিজের কাজ নয়, বের করে আনাও নয়। আর এ আয়াতে কর্তৃবাচ্য মানায়: তিনি ডাকলে তোমরা বেরিয়ে আসবে, মানে হুকুম মানবে। তিনি এটাও জানান, যামাখশারী লিখেছেন 'তাখরুজূন' দুইভাবেই পড়া হয়েছে, তবে এই পার্থক্যের কথা বলেননি।"
          },
          {
            "en": "Why thumma, then? Al-Qurtubi says the call is joined to the standing of heaven and earth with thumma because of how great that event is: He says, O people of the graves, rise, and not one soul of the first and the last remains but stands looking, as in 39:68. This coming out, he adds, is at the last blowing of Israfil. Ibn Kathir sets the verse beside 17:52, 79:13 and 36:53. As-Sa'di joins the two halves: the power that holds heaven and earth lest they cease is the power that calls creation out of the earth with a single call. He then cites 40:57.",
            "bn": "তাহলে 'সুম্মা' কেন? কুরতুবী বলেন, আসমান-জমিনের দাঁড়িয়ে থাকার কথার সঙ্গে ডাকের কথা 'সুম্মা' দিয়ে জোড়া হয়েছে সেই ঘটনার বিশালতার জন্য। তিনি বলবেন: হে কবরবাসীরা, ওঠো। আগের ও পরের এমন একটি প্রাণও বাকি থাকবে না, যে উঠে দাঁড়িয়ে তাকিয়ে থাকবে না, যেমন ৩৯:৬৮ আয়াতে আছে। তিনি আরও বলেন, এই বেরিয়ে আসা ঘটবে ইসরাফীলের শেষ ফুঁয়ের সময়। ইবন কাসীর আয়াতটিকে ১৭:৫২, ৭৯:১৩ ও ৩৬:৫৩ আয়াতের পাশে রাখেন। সা'দী আয়াতের দুই অংশ জুড়ে দেন: যে কুদরত আসমান আর জমিনকে টলে যাওয়া থেকে ধরে রেখেছে, সেই কুদরতই একটিমাত্র ডাকে সৃষ্টিকে মাটি থেকে বের করে আনবে। তারপর তিনি ৪০:৫৭ উল্লেখ করেন।"
          },
          {
            "en": "None of the tafsirs fetched for these two verses attaches a hadith to them, and none is needed for the point they make. The same sky sends the flash that frightens and the flash that raises hope, and the reader is asked to hold both before the One who sends it. The ground that looked finished was not beyond Him. The sky overhead keeps its place because He commands it to, and the same command will one day be a single call. A people who use reason, in as-Sa'di's sense, keep each sign and follow it to where it points.",
            "bn": "এ দুই আয়াতের জন্য যে তাফসীরগুলো আনা হয়েছে, তার কোনোটিই এগুলোর সঙ্গে কোনো হাদীস যুক্ত করেনি, আর আয়াতের মূল কথার জন্য তার দরকারও পড়ে না। একই আকাশ থেকে আসে ভয় জাগানো চমক, আশা জাগানো চমকও। পাঠককে বলা হচ্ছে দুটোকেই ধরে রাখতে, যিনি পাঠান তাঁর সামনে। যে মাটিকে শেষ মনে হচ্ছিল, তা তাঁর সাধ্যের বাইরে ছিল না। মাথার উপরের আকাশ জায়গায় আছে, কারণ তিনি হুকুম দিয়েছেন। আর সেই হুকুমই একদিন হবে একটিমাত্র ডাক। সা'দীর অর্থে বুদ্ধি খাটানো মানুষ প্রতিটি নিদর্শন ধরে রাখে, আর তা যেদিকে ইশারা করে সেদিকে এগিয়ে যায়।"
          }
        ]
      }
    ]
  },
  "30:27": {
    "sections": [
      {
        "h": {
          "en": "After the Call From the Earth",
          "bn": "মাটি থেকে ডাকের পরে"
        },
        "p": [
          {
            "en": "Wa-huwa alladhi yabda'u al-khalqa thumma yu'iduhu: and it is He who begins creation, then repeats it. The verse closes a long run of signs opening wa-min ayatihi, and of His signs. The last, 30:25, ended with the dead coming out of the earth at a single call; then 30:26 said that whoever is in the heavens and the earth belongs to Him, all devoutly obedient. This verse gathers the thread: the One who owns them all began them, and He will bring them back.",
            "bn": "ওয়া হুওয়াল্লাযী ইয়াবদাউল খালকা সুম্মা ইউঈদুহু: তিনিই সৃষ্টির সূচনা করেন, তারপর আবার তা সৃষ্টি করেন। আয়াতটি এসেছে নিদর্শনের লম্বা এক ধারার শেষে, যার প্রতিটি শুরু হয়েছে ওয়া মিন আয়াতিহী দিয়ে, অর্থাৎ তাঁর নিদর্শনের মধ্যে আছে। ধারার শেষটি ৩০:২৫, যেখানে একটিমাত্র ডাকে মৃতেরা মাটি থেকে বেরিয়ে আসে। তারপর ৩০:২৬ জানাল, আসমান ও যমীনে যে-ই আছে সে তাঁরই, আর সবাই তাঁর অনুগত। এ আয়াত সেই সুতো গুটিয়ে আনে। যিনি সবার মালিক, তিনিই তাদের শুরু করেছেন, আর তিনিই তাদের ফিরিয়ে আনবেন।"
          },
          {
            "en": "At-Tabari opens by binding the verse to what came before it: the One to whom these attributes belong, blessed and exalted, is the One who begins creation. The signs were never only about this world. Spouses and mercy, tongues and colours, sleep and the search for provision, lightning and rain on dead ground were laid out one after another, and this verse names what they lead to.",
            "bn": "তাবারী আয়াতটিকে আগের আলোচনার সঙ্গে জুড়ে দিয়ে শুরু করেন। তাঁর ভাষায়, যাঁর এসব গুণ, যিনি বরকতময় ও মহান, তিনিই সৃষ্টির সূচনা করেন। নিদর্শনগুলো তাই শুধু দুনিয়ার কথা ছিল না। স্বামী-স্ত্রী ও তাদের মাঝের দয়া, ভাষা ও গায়ের রং, ঘুম ও রিযিকের খোঁজ, বিদ্যুৎ আর মরা মাটিতে বৃষ্টি, একটার পর একটা সাজানো হয়েছে। এ আয়াত বলে দেয়, এগুলো কোন দিকে নিয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "From Nothing, Then Once More",
          "bn": "শূন্য থেকে, তারপর আরেকবার"
        },
        "p": [
          {
            "en": "What is begun, and what is repeated? At-Tabari reads the first verb broadly: He begins creation from no prior origin, producing it and bringing it into being after it had been nothing; then He makes it pass away; then He repeats it after its passing, as He first began it. Al-Baghawi is briefer: He creates them first, then brings them back after death for the resurrection.",
            "bn": "কী শুরু হয়, আর কী আবার করা হয়? তাবারী প্রথম ক্রিয়াটিকে বিস্তৃত অর্থে নেন। আগে কোনো মূল ছিল না, কিছুই ছিল না, সেখান থেকে তিনি সৃষ্টিকে গড়ে তোলেন, অস্তিত্বে আনেন। তারপর তাকে বিলীন করেন। বিলীন হওয়ার পর আবার তাকে সৃষ্টি করেন, যেমন প্রথমবার করেছিলেন। বাগাভী আরও সংক্ষেপে বলেন: তিনি প্রথমে তাদের সৃষ্টি করেন, তারপর মৃত্যুর পর পুনরুত্থানের জন্য আবার ফিরিয়ে আনেন।"
          },
          {
            "en": "Al-Qurtubi brings the verse down to the single person. The beginning of a man's creation is his clinging in the womb before he is born; the repetition is his being given life after death at the second blowing, for the resurrection. Then he names the method. Allah made what is known of the beginning into a proof of what is hidden of the return, reasoning from the witnessed to the unseen. And He confirmed it, al-Qurtubi adds, with the words that follow: and that is easier for Him.",
            "bn": "কুরতুবী আয়াতটিকে একজন মানুষের জীবনে নামিয়ে আনেন। মানুষের সৃষ্টির শুরু জন্মের আগে মায়ের গর্ভে তার আটকে থাকা। আর পুনরাবৃত্তি হলো মৃত্যুর পর দ্বিতীয় ফুঁৎকারে পুনরুত্থানের জন্য তাকে জীবিত করা। তারপর তিনি পদ্ধতিটার নাম বলেন। শুরুর যে অংশ মানুষ জানে, আল্লাহ সেটাকেই ফিরে আসার লুকানো অংশের প্রমাণ বানিয়েছেন। দেখা জিনিস থেকে না-দেখা জিনিসের দিকে যুক্তি টানা হয়েছে। কুরতুবী যোগ করেন, এরপর আল্লাহ কথাটাকে আরও পাকা করেছেন পরের বাক্যে: আর তা তাঁর জন্য সহজতর।"
          },
          {
            "en": "Al-Qurtubi also records a variant in the first verb: Ibn Mas'ud and Ibn Umar read yubdi'u, from abda'a, which he supports with innahu huwa yubdi'u wa-yu'id, it is He who originates and repeats, in 85:13. For the majority's yabda'u he points to kama bada'akum ta'udun, as He began you, so you will return, in 7:29. Either reading sets the same pair side by side: a beginning the hearer cannot deny, and a return that follows from it.",
            "bn": "প্রথম ক্রিয়াটির একটি ভিন্ন কিরাআতও কুরতুবী উল্লেখ করেন। ইবন মাসঊদ (রাঃ) ও ইবন উমর (রাঃ) পড়েছেন ইউবদিউ, আবদাআ থেকে। এর সমর্থনে তিনি আনেন ৮৫:১৩: ইন্নাহু হুওয়া ইউবদিউ ওয়া ইউঈদ, তিনিই সূচনা করেন এবং পুনরায় করেন। অধিকাংশের ইয়াবদাউ-র পক্ষে তিনি দেখান ৭:২৯: কামা বাদাআকুম তাঊদূন, তিনি যেভাবে তোমাদের শুরু করেছেন, সেভাবেই তোমরা ফিরে আসবে। যেভাবেই পড়া হোক, আয়াত একই জোড়া পাশাপাশি রাখে। একটি সূচনা, যা শ্রোতা অস্বীকার করতে পারে না, আর একটি প্রত্যাবর্তন, যা সেখান থেকেই আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Easier, by the Hearers' Reckoning",
          "bn": "শ্রোতার হিসাবে সহজতর"
        },
        "p": [
          {
            "en": "Wa-huwa ahwanu 'alayhi: and that is easier for Him. Ahwan has the shape Arabic uses for comparison, and at-Tabari states plainly that the people of interpretation differed over its meaning. One group kept the comparison. Ibn Abbas, in the report through Ali ibn Abi Talha, glossed it as aysar 'alayhi, easier for Him. Mujahid said: the repetition is easier for Him than the beginning, and the beginning is easy for Him. Ikrimah said the repeating of creation is easier for Him than its first making.",
            "bn": "ওয়া হুওয়া আহওয়ানু আলাইহি: আর তা তাঁর জন্য সহজতর। আহওয়ান শব্দের গড়ন আরবিতে তুলনার গড়ন। তাবারী সোজাসুজি জানান, এর অর্থ নিয়ে তাফসীরকারদের মধ্যে মতভেদ হয়েছে। একটি দল তুলনার অর্থ রেখেছেন। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) এর ব্যাখ্যা করেছেন আইসারু আলাইহি দিয়ে, অর্থাৎ তাঁর জন্য সহজতর। মুজাহিদ বলেছেন: শুরু করার চেয়ে আবার করা তাঁর জন্য সহজতর, আর শুরু করাও তাঁর জন্য সহজ। ইকরিমার কথা: প্রথমবার গড়ার চেয়ে সৃষ্টিকে আবার গড়া তাঁর জন্য সহজতর।"
          },
          {
            "en": "Each who keeps the comparison adds a guard to it, as Mujahid did. Qatada, in at-Tabari's report, says His repeating is easier than His beginning, and all is easy for Allah. Al-Qurtubi gives this view from Mujahid, Ikrimah and ad-Dahhak and adds, even if all of it is easy for Allah. The Muyassar holds both halves together: the return is easier than the first making, and both are easy for Him. No one in this group says that anything is hard for Allah.",
            "bn": "যাঁরা তুলনার অর্থ রেখেছেন, তাঁদের প্রত্যেকে সঙ্গে একটা রক্ষাকবচও জুড়ে দিয়েছেন, মুজাহিদ যেমন দিয়েছেন। তাবারীর বর্ণনায় কাতাদা বলেন: শুরু করার চেয়ে আবার করা তাঁর জন্য সহজতর, আর আল্লাহর কাছে সবই সহজ। কুরতুবী মতটি এনেছেন মুজাহিদ, ইকরিমা ও দাহহাক থেকে, সঙ্গে বলেছেন, যদিও আল্লাহর জন্য পুরোটাই সহজ। মুয়াসসার দুটো দিক একসঙ্গে ধরে রাখে: প্রথম সৃষ্টির চেয়ে ফিরিয়ে আনা সহজতর, আর দুটোই তাঁর কাছে সহজ। এই দলের কেউই বলেননি যে আল্লাহর কাছে কোনো কিছু কঠিন।"
          },
          {
            "en": "Al-Baghawi says the comparison comes by way of a likeness: easier according to what falls within your minds, since people hold that repeating a thing is easier than producing it the first time. Al-Qurtubi calls it a likeness Allah struck for His servants: among you, restoring is easier than starting, so by your own measure the raising should be easier still. As-Sa'di says the comparison is relative to minds and understandings: if He can begin, which you admit, His power over the easier return is all the more certain.",
            "bn": "বাগাভী বলেন, তুলনাটা এসেছে উপমা হিসেবে। তোমাদের বুদ্ধিতে যা ধরে, সেই হিসাবে সহজতর। কারণ মানুষ মনে করে, কোনো জিনিস প্রথমবার বানানোর চেয়ে দ্বিতীয়বার বানানো সহজ। কুরতুবী একে বলেন বান্দাদের জন্য আল্লাহর দেওয়া এক উপমা। তোমাদের মধ্যে শুরু করার চেয়ে আবার করা সহজ, কাজেই তোমাদের নিজেদের মাপেই পুনরুত্থান আরও সহজ হওয়ার কথা। সা'দী বলেন, তুলনাটা মানুষের মন ও বুদ্ধির হিসাবে। তোমরা তো মানো যে তিনি শুরু করতে পারেন। তাহলে সহজতর যে ফিরিয়ে আনা, তার উপর তাঁর ক্ষমতা আরও বেশি নিশ্চিত।"
          }
        ]
      },
      {
        "h": {
          "en": "A Comparative That Compares Nothing",
          "bn": "তুলনার গড়ন, তুলনা নেই"
        },
        "p": [
          {
            "en": "The other group read ahwan as hayyin, simply easy, with no comparison at all. At-Tabari gives it from al-Rabi' ibn Khuthaym: ma shay'un 'alayhi bi-'aziz, nothing is too hard for Him. He gives it from Ibn Abbas too, by another chain: everything is easy for Him. Al-Qurtubi names al-Rabi' and al-Hasan for this view and states the reason in a single line: because no thing is easier for Allah than another thing. Al-Baghawi adds Qatada and al-Kalbi, so Qatada stands on both sides: at-Tabari's report from him keeps the comparison.",
            "bn": "অন্য দল আহওয়ানকে পড়েছেন হাইয়িন অর্থে, শুধু সহজ, কোনো তুলনা ছাড়াই। তাবারী মতটি এনেছেন রাবী' ইবন খুসাইম থেকে: মা শাইউন আলাইহি বি-আযীয, কোনো কিছুই তাঁর কাছে কঠিন নয়। ভিন্ন এক সূত্রে ইবন আব্বাস (রাঃ) থেকেও এনেছেন: সব কিছুই তাঁর কাছে সহজ। কুরতুবী এ মতের পক্ষে রাবী' ও হাসানের নাম নেন, আর কারণটা এক লাইনে বলেন: আল্লাহর কাছে এক জিনিস অন্য জিনিসের চেয়ে সহজ, এমন কিছু নেই। বাগাভী এর সঙ্গে কাতাদা ও কালবীর নামও যোগ করেন। ফলে কাতাদার নাম দুই দিকেই পাওয়া যায়, কারণ তাবারী তাঁর থেকে যে বর্ণনা এনেছেন তাতে তুলনার অর্থ আছে।"
          },
          {
            "en": "This side rests on a habit of Arabic: the comparative form sometimes stands for the plain adjective. Al-Baghawi and al-Qurtubi both cite al-Farazdaq, who says of the One who raised the sky that He built for his people a house whose pillars are a'azzu wa-atwal, mightier and taller in form, mighty and tall in meaning. At-Tabari and al-Qurtubi add a familiar case: Allahu akbar, taken to mean Allah is great.",
            "bn": "এ মতের ভিত্তি আরবি ভাষার একটি রীতি: তুলনার গড়ন কখনো কখনো সাধারণ বিশেষণের কাজ করে। বাগাভী ও কুরতুবী দুজনেই ফারাযদাকের একটি পঙ্‌ক্তি আনেন। কবি বলেন, যিনি আকাশকে উঁচু করেছেন, তিনি আমাদের জন্য এমন ঘর বানিয়েছেন যার খুঁটি আআযযু ওয়া আতওয়াল। গড়নে শব্দ দুটো 'বেশি শক্ত, বেশি লম্বা', অর্থে শুধু 'শক্ত ও লম্বা'। তাবারী ও কুরতুবী একটি চেনা দৃষ্টান্তও যোগ করেন: আল্লাহু আকবার, যার অর্থ ধরা হয় আল্লাহ মহান।"
          },
          {
            "en": "Al-Qurtubi quotes Abu Ubayda against the comparative reading: whoever takes ahwan as ranking a thing above another is answered by the verse that calls such a thing easy for Allah, and by wa-la ya'uduhu hifzuhuma, their preservation does not weary Him, in 2:255. Two reported readings are brought in support. Al-Qurtubi relays from Qatada that the reading of Abdullah ibn Mas'ud was wa-huwa 'alayhi hayyin, and that is easy for Him. At-Tabari notes that a certain reading has wa-kullun 'ala Allahi hayyin, and all is easy for Allah.",
            "bn": "তুলনামূলক অর্থের বিরুদ্ধে কুরতুবী আবু উবাইদার কথা উদ্ধৃত করেন। যে আহওয়ানকে এক জিনিসকে অন্যটির উপরে রাখার অর্থে নেয়, তার জবাব সেই আয়াত, যেখানে এমন কাজকে আল্লাহর জন্য সহজ বলা হয়েছে। আরেক জবাব ২:২৫৫ আয়াত: ওয়া লা ইয়াঊদুহু হিফযুহুমা, এ দুটোর রক্ষণাবেক্ষণ তাঁকে ক্লান্ত করে না। সমর্থনে দুটি বর্ণিত কিরাআতও আনা হয়। কুরতুবী কাতাদা থেকে জানান, আব্দুল্লাহ ইবন মাসঊদ (রাঃ)-এর কিরাআত ছিল ওয়া হুওয়া আলাইহি হাইয়িন, আর তা তাঁর কাছে সহজ। তাবারী জানান, কোনো এক কিরাআতে আছে ওয়া কুল্লুন আলাল্লাহি হাইয়িন, আর আল্লাহর কাছে সবই সহজ।"
          }
        ]
      },
      {
        "h": {
          "en": "Easier on Those Raised",
          "bn": "যাদের ওঠানো হবে, তাদের জন্য সহজ"
        },
        "p": [
          {
            "en": "A third reading moves the pronoun. In 'alayhi, upon him, the him may be the creature rather than the Creator. Al-Qurtubi, giving it from Ibn Abbas and Qutrub, explains: they are called with one cry and they rise, they are told be and they are, and that is easier upon them than being drops, then clots, then lumps of flesh, and on through infancy and youth to men or women. Al-Baghawi gives the same sense through al-Kalbi from Abu Salih from Ibn Abbas, and at-Tabari allows it as a possible meaning.",
            "bn": "তৃতীয় এক ব্যাখ্যা সর্বনামটিকে সরিয়ে নেয়। আলাইহি, অর্থাৎ তার উপর, এখানে 'তার' বলতে স্রষ্টা নয়, সৃষ্টিও হতে পারে। কুরতুবী ইবন আব্বাস (রাঃ) ও কুতরুব থেকে এ মত এনে ব্যাখ্যা করেন: একটিমাত্র আওয়াজে তাদের ডাকা হবে আর তারা উঠে দাঁড়াবে। বলা হবে, হয়ে যাও, আর তারা হয়ে যাবে। শুক্রবিন্দু, তারপর জমাট রক্ত, তারপর মাংসপিণ্ড, এরপর শৈশব ও যৌবন পেরিয়ে পুরুষ বা নারী হওয়ার চেয়ে এটা তাদের জন্য সহজ। বাগাভী একই অর্থ এনেছেন কালবীর সূত্রে, আবু সালিহের মাধ্যমে ইবন আব্বাস (রাঃ) থেকে। তাবারীও একে একটি সম্ভাব্য অর্থ হিসেবে মেনে নেন।"
          },
          {
            "en": "Ibn Kathir sets out the comparative view first, then reports that others held both acts equal in relation to His power, and says that Ibn Jarir inclined to this and brought many witnesses for it. At-Tabari's own text, as fetched, lays out both views, adds the third as a possibility, and says only that the report from Ibn Abbas, everything is easy for Him, also has a sound basis; then it lists the grammarians' verses. They differ over the form of one word; none says anything is hard for Allah.",
            "bn": "ইবন কাসীর আগে তুলনামূলক মতটি তুলে ধরেন। তারপর জানান, অন্যরা বলেছেন তাঁর কুদরতের বিচারে দুটি কাজই সমান। তাঁর কথায়, ইবন জারীর এ মতের দিকে ঝুঁকেছেন এবং এর পক্ষে অনেক সাক্ষ্য এনেছেন। তবে হাতে পাওয়া তাবারীর নিজের পাঠে দুটি মত সাজানো আছে, তৃতীয়টি এসেছে সম্ভাবনা হিসেবে। তিনি শুধু এটুকু বলেন যে ইবন আব্বাস (রাঃ)-এর বর্ণনা, সব কিছুই তাঁর কাছে সহজ, এরও একটা যুক্তিসংগত ভিত্তি আছে। সঙ্গে ব্যাকরণবিদদের পঙ্‌ক্তিগুলোও তুলে দেন। মতভেদ একটি শব্দের গড়ন নিয়ে। কেউই বলেননি যে আল্লাহর কাছে কোনো কিছু কঠিন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Son of Adam's Denial",
          "bn": "আদমসন্তানের অস্বীকার"
        },
        "p": [
          {
            "en": "Ibn Kathir cites a hadith of al-Bukhari under this verse. Al-Bukhari's wording (Sahih al-Bukhari 4974) reads: Narrated Abu Huraira: The Prophet (ﷺ) said, \"Allah said: 'The son of Adam tells a lie against Me, though he hasn't the right to do so. He abuses me though he hasn't the right to do so. As for his telling a lie against Me, it is his saying that I will not recreate him as I created him for the first time. In fact, the first creation was not easier for Me than new creation.",
            "bn": "ইবন কাসীর এ আয়াতের আলোচনায় বুখারীর একটি হাদীস এনেছেন। বুখারীর ভাষ্য (সহীহ বুখারী ৪৯৭৪) এই: আবু হুরায়রা (রাঃ) থেকে বর্ণিত, নবী ﷺ বলেছেন, \"আল্লাহ বলেন: আদমসন্তান আমাকে মিথ্যা প্রতিপন্ন করেছে, অথচ এ অধিকার তার নেই। সে আমাকে গালি দিয়েছে, অথচ এ অধিকারও তার নেই। আমাকে তার মিথ্যা প্রতিপন্ন করা হলো তার এই কথা যে, তিনি আমাকে আবার সৃষ্টি করবেন না, যেভাবে প্রথমবার সৃষ্টি করেছিলেন। অথচ প্রথম সৃষ্টি আমার জন্য নতুন সৃষ্টির চেয়ে সহজতর ছিল না।"
          },
          {
            "en": "The narration continues: \"As for his abusing Me, it is his saying that Allah has begotten children, while I am the One, the Self-Sufficient Master Whom all creatures need, I beget not, nor was I begotten, and there is none like unto Me.\" Ibn Kathir says al-Bukhari alone recorded it, in his Sahih. The hadith does not name this verse; it is general, and Ibn Kathir brings it here because it shares the verse's own word, ahwan.",
            "bn": "বর্ণনাটি এরপর বলে: \"আর আমাকে তার গালি দেওয়া হলো তার এই কথা যে, আল্লাহ সন্তান গ্রহণ করেছেন। অথচ আমি এক, অমুখাপেক্ষী, সব সৃষ্টি যাঁর মুখাপেক্ষী। আমি কাউকে জন্ম দিইনি, আমাকেও জন্ম দেওয়া হয়নি, আর আমার সমকক্ষ একজনও নেই।\" ইবন কাসীর জানান, হাদীসটি কেবল বুখারীই এনেছেন, তাঁর সহীহ গ্রন্থে। হাদীসে এ আয়াতের নাম নেই, এটি সাধারণ বর্ণনা। ইবন কাসীর এটি এখানে এনেছেন, কারণ আয়াতের মূল শব্দ আহওয়ান এতেও আছে।"
          },
          {
            "en": "Laysa awwalu al-khalqi bi-ahwana 'alayya min i'adatihi: the first creation was not easier for Me than its repeating. The verse reasons from the hearer's own measure; the hadith closes the matter from the other side, for neither act is a strain on Him. As for Ikrimah's report, at-Tabari gives it through Shu'ba from Simak: the disbelievers wondered at Allah's giving life to the dead, and this verse came down. It is a Successor's statement, and no fetched source establishes it as a cause of revelation, so it reads as the verse's setting.",
            "bn": "লাইসা আওওয়ালুল খালকি বি-আহওয়ানা আলাইয়া মিন ইআদাতিহী: প্রথম সৃষ্টি আমার জন্য তার পুনরাবৃত্তির চেয়ে সহজতর নয়। আয়াত যুক্তি দেয় শ্রোতার নিজের মাপকাঠি দিয়ে। হাদীস কথাটা শেষ করে অন্য দিক থেকে: কোনো কাজই তাঁর উপর ভার নয়। আর ইকরিমার বর্ণনা তাবারী এনেছেন শু'বা থেকে, সিমাকের মাধ্যমে: মৃতদের আল্লাহ জীবিত করবেন, এ কথায় কাফিররা অবাক হয়েছিল, তখন এ আয়াত নাযিল হয়। কথাটা একজন তাবিঈর। হাতে পাওয়া কোনো উৎস একে নাযিলের প্রতিষ্ঠিত কারণ বলে প্রমাণ করে না। তাই একে আয়াতের পটভূমি হিসেবেই পড়া ভালো।"
          }
        ]
      },
      {
        "h": {
          "en": "Above Every Likeness",
          "bn": "সব উপমার ঊর্ধ্বে"
        },
        "p": [
          {
            "en": "Wa-lahu al-mathal al-a'la fi as-samawati wa-al-ard: and His is the highest description in the heavens and the earth. Al-Qurtubi gives al-Khalil's definition: mathal here means sifa, description, as in mathal al-jannah, meaning the garden's description. Al-Baghawi glosses it as the highest attribute, and the Muyassar as the highest description in everything He is described by. Ma'arif al-Qur'an adds a caution: mathal is used for something that resembles another without being exactly like it, and since Allah's being is beyond all resemblance, the word is rendered attribute.",
            "bn": "ওয়া লাহুল মাসালুল আ'লা ফিস সামাওয়াতি ওয়াল আরদ: আসমান ও যমীনে সর্বোচ্চ গুণ তাঁরই। কুরতুবী এখানে খলীলের সংজ্ঞা আনেন: মাসাল মানে সিফাত, অর্থাৎ গুণ বা বিবরণ, যেমন মাসালুল জান্নাহ মানে জান্নাতের বিবরণ। বাগাভী এর অর্থ করেন সর্বোচ্চ গুণ। মুয়াসসার বলে, যত গুণে তাঁকে গুণান্বিত করা হয়, সবকিছুতে সর্বোচ্চ গুণ তাঁর। মাআরিফুল কুরআন একটি সতর্কতা যোগ করে। মাসাল বলা হয় এমন জিনিসকে, যা অন্য কিছুর মতো, তবে হুবহু এক নয়। আল্লাহর সত্তা যেহেতু সব সাদৃশ্যের ঊর্ধ্বে, তাই শব্দটির অনুবাদ করা হয়েছে গুণ।"
          },
          {
            "en": "What is that description? Ibn Abbas, in the report through Ali ibn Abi Talha, said it is like laysa ka-mithlihi shay', there is nothing like Him, in 42:11, a report carried by at-Tabari, Ibn Kathir, al-Baghawi and al-Qurtubi. Qatada said His description is that there is no god but He and no Lord besides Him. Al-Qurtubi gives Mujahid: it is the saying la ilaha illa Allah, the description by oneness. Ibn Kathir gives the same from Muhammad ibn al-Munkadir, in the tafsir reported from Malik. At-Tabari joins the two: no god but He, alone without partner, and nothing like Him.",
            "bn": "সেই গুণটা কী? আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) বলেছেন, এটা ৪২:১১ আয়াতের মতো: লাইসা কামিসলিহী শাইউন, তাঁর মতো কিছুই নেই। তাবারী, ইবন কাসীর, বাগাভী ও কুরতুবী সবাই এ বর্ণনা এনেছেন। কাতাদা বলেছেন, তাঁর গুণ হলো, তিনি ছাড়া কোনো ইলাহ নেই, তিনি ছাড়া কোনো রব নেই। কুরতুবী মুজাহিদ থেকে আনেন: এটা লা ইলাহা ইল্লাল্লাহর বাণী, অর্থাৎ একত্বের গুণ। ইবন কাসীর মালিক থেকে বর্ণিত তাফসীরে মুহাম্মাদ ইবনুল মুনকাদির থেকে একই কথা আনেন। তাবারী দুটি কথাকে একসঙ্গে বলেন: তিনি ছাড়া কোনো ইলাহ নেই, তিনি একক, তাঁর কোনো শরীক নেই, আর তাঁর মতো কিছুই নেই।"
          },
          {
            "en": "Other glosses widen the circle. Al-Qurtubi's first is short: whatever He wills comes to be. Az-Zajjaj, whom al-Qurtubi quotes, takes the likeness to be the verse's own words, that is easier for Him, struck for the hearers as a likeness drawn from what they find hard and what they find easy. As-Sa'di makes it every attribute of perfection, together with the complete love and turning toward Him in the hearts of His sincere servants, and their remembrance and worship of Him.",
            "bn": "অন্য ব্যাখ্যাগুলো পরিধি আরও বাড়ায়। কুরতুবীর প্রথম ব্যাখ্যা ছোট: তিনি যা চান, তা-ই হয়। কুরতুবী যাজ্জাজের কথা উদ্ধৃত করেন। তাঁর মতে উপমাটা আয়াতের নিজের কথাই, আর তা তাঁর জন্য সহজতর। মানুষ কোনটাকে কঠিন আর কোনটাকে সহজ মনে করে, সেখান থেকে শ্রোতাদের জন্য এ উপমা টানা হয়েছে। সা'দীর কাছে এটা পূর্ণতার প্রতিটি গুণ। সঙ্গে আছে তাঁর মুখলিস বান্দাদের অন্তরে তাঁর প্রতি পূর্ণ ভালোবাসা ও রুজু, তাঁর জিকির ও ইবাদত।"
          }
        ]
      },
      {
        "h": {
          "en": "From the Lesser to the Greater",
          "bn": "ছোট থেকে বড়র দিকে যুক্তি"
        },
        "p": [
          {
            "en": "As-Sa'di draws a method from the phrase. Scholars, he says, apply to the Creator the argument from what is more fitting: every perfection found in creatures, their Creator is more entitled to, in a way that none shares with Him; and every deficiency from which a creature is kept clear, the Creator is all the more clear of it. The verse's first half moves the same way. The beginning the hearers admit proves the return, and the highest description reminds them that no such comparison makes Him like His creatures.",
            "bn": "সা'দী এ বাক্য থেকে একটি পদ্ধতি বের করেন। তিনি বলেন, আলেমরা স্রষ্টার ব্যাপারে 'অধিকতর উপযুক্ত'-এর যুক্তি ব্যবহার করেন। সৃষ্টির মধ্যে পূর্ণতার যে গুণই পাওয়া যায়, তার স্রষ্টা সে গুণের আরও বেশি হকদার, এমনভাবে যে তাতে কেউ তাঁর শরীক নয়। আর যে ত্রুটি থেকে সৃষ্টিকে মুক্ত রাখা হয়, স্রষ্টা তা থেকে আরও বেশি মুক্ত। আয়াতের প্রথম অংশও এভাবেই এগোয়। শ্রোতারা যে সূচনা মেনে নেয়, সেটাই প্রত্যাবর্তনের প্রমাণ। আর সর্বোচ্চ গুণের কথা মনে করিয়ে দেয়, এমন কোনো তুলনা তাঁকে সৃষ্টির মতো বানিয়ে দেয় না।"
          },
          {
            "en": "The verse then closes on wa-huwa al-'aziz al-hakim, and He is the Mighty, the Wise. At-Tabari: mighty in vengeance on His enemies, wise in managing His creation through life and death, raising and spreading forth. Ibn Kathir: the One who is not overcome or withstood, wise in His acts and words, in His law and His decree. Al-Baghawi: mighty in His dominion, wise in His creation. Al-mathal al-a'la is His in 16:60 as well, and 30:28 at once draws a likeness from the hearers' own lives.",
            "bn": "আয়াত শেষ হয় ওয়া হুওয়াল আযীযুল হাকীম দিয়ে, আর তিনি মহাপরাক্রমশালী, প্রজ্ঞাময়। তাবারীর ব্যাখ্যায় তিনি শত্রুদের থেকে প্রতিশোধ নেওয়ায় পরাক্রমশালী। আর জীবন ও মৃত্যু, পুনরুত্থান ও ছড়িয়ে দেওয়ার মধ্য দিয়ে সৃষ্টির ব্যবস্থাপনায় প্রজ্ঞাময়। ইবন কাসীরের কথায়, তাঁকে কেউ হারাতে পারে না, ঠেকাতেও পারে না। তিনি কাজে ও কথায় প্রজ্ঞাময়, শরীয়তে ও তাকদীরে। বাগাভী বলেন, রাজত্বে পরাক্রমশালী, সৃষ্টিতে প্রজ্ঞাময়। আল-মাসালুল আ'লা ১৬:৬০ আয়াতেও তাঁরই, আর ৩০:২৮ সঙ্গে সঙ্গে শ্রোতাদের নিজেদের জীবন থেকে একটি উপমা টানে।"
          }
        ]
      }
    ]
  },
  "30:28": {
    "sections": [
      {
        "h": {
          "en": "The Highest Likeness, Then Theirs",
          "bn": "সর্বোচ্চ উপমা, তারপর তাদেরটা"
        },
        "p": [
          {
            "en": "The verses before this verse are a run of signs, and 30:27 closes them: He begins creation and repeats it, repeating is easier for Him, and to Him belongs al-mathal al-a'la in the heavens and the earth. Ma'arif al-Qur'an, in a passage taking 30:27 to 30:29 together, explains mathal as something that resembles another without being exactly like it, and since Allah's being is beyond all resemblance, it renders the phrase as the highest attribute.",
            "bn": "এর আগের আয়াতগুলো নিদর্শনের এক ধারা, আর ৩০:২৭ তা শেষ করে এভাবে: তিনিই সৃষ্টির সূচনা করেন, আবার তা ফিরিয়ে আনেন, ফিরিয়ে আনা তাঁর জন্য আরও সহজ, আর আসমান ও যমীনে আল-মাসালুল আ'লা তাঁরই। মাআরিফুল কুরআন ৩০:২৭ থেকে ৩০:২৯ পর্যন্ত একসঙ্গে আলোচনা করে। সেখানে বলা হয়েছে, মাসাল এমন জিনিস যা অন্য কিছুর সঙ্গে মিল রাখে, কিন্তু হুবহু এক হওয়া জরুরি নয়। আল্লাহর সত্তা সব রকম সাদৃশ্যের ঊর্ধ্বে, তাই সেখানে শব্দটির অর্থ ধরা হয়েছে সর্বোচ্চ গুণ।"
          },
          {
            "en": "Then 30:28 opens with the same word in another form: daraba lakum mathalan, He has struck for you a likeness. Having said that the highest description is His, the passage draws a lower likeness from the hearers' own lives, to show them what cannot be true of Him. Ibn Kathir's abridged English, reading this verse with the next, says the idolaters worshipped others out of their own folly and ignorance, and 30:29 names the cause: those who do wrong follow their desires without knowledge. After that, 30:30 turns to the religion and the fitrah, a verse with its own article.",
            "bn": "এরপর ৩০:২৮ শুরু হয় সেই একই শব্দ দিয়ে, অন্য রূপে: দারাবা লাকুম মাসালান, তিনি তোমাদের জন্য একটি দৃষ্টান্ত পেশ করেছেন। সর্বোচ্চ গুণ তাঁর, এ কথা বলার পর আয়াত শ্রোতাদের নিজেদের জীবন থেকে একটা নিচের দৃষ্টান্ত তুলে আনে। উদ্দেশ্য, তাঁর বেলায় কী সত্য হতে পারে না তা দেখিয়ে দেওয়া। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এ আয়াত আর পরেরটি একসঙ্গে পড়ে বলে, মুশরিকরা অন্যের ইবাদত করত নিজেদের বোকামি আর অজ্ঞতা থেকে। ৩০:২৯ কারণটাও বলে দেয়: জালিমরা জ্ঞান ছাড়াই নিজেদের খেয়ালখুশির অনুসরণ করে। এর পরে ৩০:৩০ দ্বীন ও ফিতরাতের কথায় যায়। সে আয়াতের আলোচনা আলাদা প্রবন্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "Drawn From Nearest at Hand",
          "bn": "হাতের সবচেয়ে কাছ থেকে নেওয়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi notices that the preposition min comes three times in the opening question: in min anfusikum, from yourselves, in min ma malakat aymanukum, from what your right hands possess, and in min shuraka', any partners. The first, he says, marks a starting point, as if to say: He took a likeness and drew it from the nearest thing to you, which is your own selves. Of the other two, he takes one as partitive and the other as an extra particle that strengthens the question. The grammar makes the same point as the image: the evidence begins at home.",
            "bn": "প্রথম প্রশ্নটিতে মিন অব্যয়টি তিনবার এসেছে, কুরতুবী তা লক্ষ করেন। একবার মিন আনফুসিকুম, তোমাদের নিজেদের মধ্য থেকে। একবার মিন মা মালাকাত আইমানুকুম, তোমাদের ডান হাত যাদের মালিক। আরেকবার মিন শুরাকা, কোনো অংশীদার। তাঁর মতে প্রথমটি সূচনাবিন্দু বোঝায়। যেন বলা হচ্ছে, তিনি একটা দৃষ্টান্ত নিলেন তোমাদের সবচেয়ে কাছের জিনিস থেকে, আর তা হলো তোমাদের নিজেদের সত্তা। বাকি দুটির একটিকে তিনি আংশিকতা বোঝানোর জন্য ধরেন, অন্যটিকে প্রশ্নে জোর আনার অতিরিক্ত অব্যয় হিসেবে। ব্যাকরণ আর ছবি তাই একই কথা বলে: প্রমাণের শুরু নিজের ঘর থেকে।"
          },
          {
            "en": "The other commentators say the same in plainer terms. As-Sa'di calls it a likeness from yourselves that needs no setting out and travelling and no camels put to work: nobody has to go anywhere to test it. Ibn Kathir explains from yourselves as something you witness and understand from your own selves. Al-Baghawi says He made plain to you a resemblance to your own state, and then set the likeness out. Nothing in it needed a scholar or a journey. Every listener could check it against his own household before the recitation had finished.",
            "bn": "অন্য তাফসীরকারেরা কথাটা আরও সহজ করে বলেন। সা'দীর ভাষায়, এটি তোমাদের নিজেদের ভেতরের দৃষ্টান্ত। এর জন্য ঘর ছেড়ে সফরে বেরোতে হয় না, উটও খাটাতে হয় না। যাচাই করতে কাউকে কোথাও যেতে হয় না। ইবন কাসীর 'তোমাদের নিজেদের মধ্য থেকে' কথার ব্যাখ্যা দেন এভাবে: যা তোমরা নিজেদের মধ্যেই দেখ ও বোঝ। বাগাভী বলেন, তিনি তোমাদের অবস্থার সঙ্গে মেলে এমন একটা সাদৃশ্য স্পষ্ট করলেন, তারপর দৃষ্টান্তটা খুলে বললেন। এতে কোনো আলেম বা সফরের দরকার ছিল না। তিলাওয়াত শেষ হওয়ার আগেই প্রত্যেক শ্রোতা নিজের ঘরের সঙ্গে মিলিয়ে দেখতে পারত।"
          }
        ]
      },
      {
        "h": {
          "en": "Equal in What We Provided",
          "bn": "আমার দেওয়া রিযিকে সমান"
        },
        "p": [
          {
            "en": "The question itself is set out by the Muyassar. Do any of your slaves, men or women, share in your provision, so that you see yourselves and them as equals in it, and fear them as you fear free partners when wealth comes to be divided? You would never accept that, it answers; so how can you accept it where Allah is concerned, by giving Him a partner from His creation? Al-Baghawi glosses what your right hands possess as your male and female slaves, and what We provided for you as wealth. The verse itself calls that wealth a provision given, not something they made.",
            "bn": "প্রশ্নটা মুয়াসসার খুলে বলে। তোমাদের দাস-দাসীদের কেউ কি তোমাদের রিযিকে ভাগ বসায়, যাতে তোমরা মনে কর তোমরা আর তারা এতে সমান? সম্পদ ভাগাভাগির সময় স্বাধীন অংশীদারকে যেমন ভয় কর, তাদেরও কি তেমন ভয় কর? মুয়াসসারের জবাব, এটা তোমরা কখনো মেনে নেবে না। তাহলে আল্লাহর বেলায় তাঁর সৃষ্টি থেকে তাঁর শরিক বানিয়ে তা কীভাবে মেনে নাও? বাগাভী 'তোমাদের ডান হাত যাদের মালিক' কথার অর্থ করেন তোমাদের দাস ও দাসী, আর 'আমি তোমাদের যা রিযিক দিয়েছি' কথার অর্থ সম্পদ। আয়াত নিজেই সেই সম্পদকে বলছে দেওয়া রিযিক, তাদের নিজেদের বানানো কিছু নয়।"
          },
          {
            "en": "At-Tabari concludes in Allah's voice: if you do not accept that for yourselves, how have you accepted that the gods you worship should be My partners in your worship of Me, when you and they are My slaves and I am the owner of you all? As-Sa'di presses further. You did not create those slaves or provide for them, and they are owned as you are; yet you refuse them as equals, while giving Allah a partner from His creation, set in His place in worship. He counts this among the strangest of things.",
            "bn": "তাবারী উপসংহার টানেন আল্লাহর জবানিতে: নিজেদের বেলায় যখন এতে রাজি নও, তখন যে উপাস্যদের তোমরা পূজা কর, তাদের আমার ইবাদতে আমার শরিক হতে দিতে কীভাবে রাজি হলে? অথচ তোমরা আর তারা সবাই আমার বান্দা, আর আমিই তোমাদের সবার মালিক। সা'দী আরও এগিয়ে যান। ওই দাস-দাসীদের তোমরা সৃষ্টি করনি, রিযিকও দাওনি। তোমরা যেমন মালিকানাধীন, তারাও তেমনি। তবু তাদের নিজেদের সমান হতে দাও না, অথচ আল্লাহর জন্য তাঁর সৃষ্টি থেকে শরিক বানিয়ে ইবাদতে তাকে তাঁর আসনে বসাও। সা'দী একে সবচেয়ে আশ্চর্য বিষয়গুলোর একটি বলে গণ্য করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Fear Is Meant",
          "bn": "কোন ভয়ের কথা বলা হলো"
        },
        "p": [
          {
            "en": "Takhafunahum ka-khifatikum anfusakum: you would fear them as you fear yourselves. At-Tabari reports that the interpreters differed. Some read it as fearing that these partners from among your slaves would inherit your wealth after your death, as you inherit from each other; he gives this from Ibn Abbas through Ata al-Khurasani. Others read it as fearing they would divide your wealth with you; he gives this from Abu Mijlaz: you do not fear your slave dividing your wealth, and he has no right to it; just so, Allah has no partner.",
            "bn": "তাখাফূনাহুম কাখীফাতিকুম আনফুসাকুম: তোমরা তাদের ভয় করবে, যেমন ভয় কর নিজেদের। তাবারী জানান, এর ব্যাখ্যায় তাফসীরকারদের মধ্যে মতভেদ আছে। কারও মতে ভয়টা হলো, দাস-দাসীদের মধ্য থেকে বানানো এসব অংশীদার তোমাদের মৃত্যুর পর তোমাদের সম্পদের ওয়ারিস হবে, যেমন তোমরা একে অপরের ওয়ারিস হও। এ মত তিনি আনেন আতা আল-খুরাসানীর সূত্রে ইবন আব্বাস (রাঃ) থেকে। অন্যদের মতে ভয়টা হলো, তারা তোমাদের সম্পদ ভাগ করে নেবে। এটি তিনি আনেন আবু মিজলায থেকে: তোমার গোলাম তোমার সম্পদ ভাগ করে নেবে, এমন ভয় তুমি কর না, আর সে অধিকার তার নেইও। ঠিক তেমনি আল্লাহর কোনো শরিক নেই।"
          },
          {
            "en": "At-Tabari prefers the second reading as closer to the plain sense. Allah is rebuking people who made gods from His creation while admitting they were His slaves, and the verse speaks of partnership; partnership, he argues, points to a fear of separation and division, not of inheritance. Ibn Kathir takes the same reading and also quotes Abu Mijlaz. As-Sa'di explains the fear as that felt toward free men who are partners in fact, from whom division is feared.",
            "bn": "তাবারী দ্বিতীয় ব্যাখ্যাকে প্রাধান্য দেন, কারণ বাহ্যিক অর্থের সঙ্গে সেটাই বেশি মেলে। আল্লাহ এখানে তাদের তিরস্কার করছেন, যারা তাঁর সৃষ্টি থেকে উপাস্য বানাত, অথচ মানত যে ওরা তাঁরই বান্দা। আর আয়াত কথা বলছে অংশীদারি নিয়ে। তাবারীর যুক্তি, অংশীদারির উল্লেখ বিচ্ছেদ ও ভাগাভাগির ভয়ের দিকে ইঙ্গিত করে, উত্তরাধিকারের ভয়ের দিকে নয়। ইবন কাসীরও এই ব্যাখ্যা নেন, তিনিও আবু মিজলাযের কথা উদ্ধৃত করেন। সা'দী ভয়টা ব্যাখ্যা করেন স্বাধীন মানুষদের দিয়ে, যারা সত্যিকারের অংশীদার, যাদের কাছ থেকে ভাগাভাগির আশঙ্কা থাকে।"
          },
          {
            "en": "Al-Baghawi holds both readings together. The fear, he says, is that they would share and divide your wealth, as a free man fears that his free partner will act alone in what they hold in common, and as a man fears his partner in an inheritance he would rather keep whole; then he quotes Ibn Abbas on inheriting. He also explains anfusakum, yourselves, as your likes among the free, comparing 24:12, where the believers are told to think well of themselves, that is, of people like them. The fear meant is the ordinary wariness of equals. No master felt it toward the person he owned.",
            "bn": "বাগাভী দুটি ব্যাখ্যাই একসঙ্গে রাখেন। তাঁর মতে ভয়টা হলো, তারা তোমাদের সম্পদে শরিক হবে আর ভাগ বসাবে। একজন স্বাধীন মানুষ যেমন ভয় করে, তার স্বাধীন অংশীদার যৌথ সম্পদে একাই সিদ্ধান্ত নিয়ে ফেলবে। কিংবা কেউ যেমন মিরাসের অংশীদারকে ভয় করে, অথচ নিজে পুরোটা রাখতে চায়। এরপর তিনি উত্তরাধিকার নিয়ে ইবন আব্বাস (রাঃ)-এর কথা উদ্ধৃত করেন। আনফুসাকুম, নিজেদের, কথাটির অর্থও তিনি করেন স্বাধীনদের মধ্যে তোমাদের মতো মানুষ। তুলনা দেন ২৪:১২ আয়াতের, যেখানে মুমিনদের বলা হয়েছে নিজেদের সম্পর্কে, অর্থাৎ নিজেদের মতো মানুষদের সম্পর্কে, ভালো ধারণা রাখতে। ভয়টা তাই সমানে সমানে স্বাভাবিক সতর্কতা। কোনো মালিক নিজের মালিকানাধীন মানুষের প্রতি তা অনুভব করত না।"
          }
        ]
      },
      {
        "h": {
          "en": "Except a Partner Who Is Yours",
          "bn": "এক শরিক ছাড়া, যে তোমারই"
        },
        "p": [
          {
            "en": "Ibn Kathir opens with the idolaters' own admission. They gave Allah partners while conceding that those partners, the idols and rivals, were His slaves and His property, as they used to say in their talbiya: labbayka la sharika laka, illa sharikan huwa laka, tamlikuhu wa ma malak. Here I am at Your service, You have no partner, except a partner who is Yours: You own him and what he owns. The parable takes them at their word. If the partner is owned, the verse asks in effect, what owner shares his wealth with what he owns?",
            "bn": "ইবন কাসীর শুরু করেন মুশরিকদের নিজেদের স্বীকারোক্তি দিয়ে। তারা আল্লাহর শরিক বানাত, আবার মেনেও নিত যে ওই শরিকরা, মূর্তি আর প্রতিদ্বন্দ্বীরা, তাঁরই বান্দা, তাঁরই মালিকানাধীন। তাদের তালবিয়ায় তারা বলত: লাব্বাইকা লা শারীকা লাকা, ইল্লা শারীকান হুয়া লাকা, তামলিকুহু ওয়া মা মালাক। আমি হাজির, তোমার কোনো শরিক নেই, তবে এক শরিক আছে যে তোমারই। তুমি তার মালিক, আর সে যা কিছুর মালিক তারও। দৃষ্টান্তটি তাদের মুখের কথা ধরেই এগোয়। শরিক যদি মালিকানাধীনই হয়, তাহলে আয়াতের প্রশ্নটা দাঁড়ায় এই: কোন মালিক নিজের মালিকানাধীনকে নিজের সম্পদে ভাগ দেয়?"
          },
          {
            "en": "Two commentators tie the talbiya to the verse's coming down. Ibn Kathir cites at-Tabarani, with his chain through Sa'id ibn Jubayr to Ibn Abbas: the people of shirk used to say this in their talbiya, and Allah revealed this verse. Al-Qurtubi says it came down about the disbelievers of Quraysh, who said it in the talbiya, and names Sa'id ibn Jubayr as his source. Neither gives a grading, and at-Tabari, al-Baghawi and as-Sa'di do not mention it, so it stands here as the occasion some give, not as settled.",
            "bn": "দুজন তাফসীরকার এই তালবিয়াকে আয়াত নাযিলের উপলক্ষ বলেন। ইবন কাসীর তাবারানীর বর্ণনা আনেন, তাঁর সনদে সাঈদ ইবন জুবাইর হয়ে ইবন আব্বাস (রাঃ) পর্যন্ত: মুশরিকরা তালবিয়ায় এ কথা বলত, তখন আল্লাহ এ আয়াত নাযিল করলেন। কুরতুবী বলেন, আয়াতটি নাযিল হয়েছে কুরাইশের কাফিরদের সম্পর্কে, যারা তালবিয়ায় এ কথা বলত। সূত্র হিসেবে তিনি সাঈদ ইবন জুবাইরের নাম নেন। দুজনের কেউই বর্ণনাটির মান উল্লেখ করেননি, আর তাবারী, বাগাভী ও সা'দী এর উল্লেখই করেন না। তাই এখানে এটি কারও কারও বলা উপলক্ষ হিসেবেই থাকছে, প্রতিষ্ঠিত বিষয় হিসেবে নয়।"
          },
          {
            "en": "The talbiya itself is recorded by Muslim in his Sahih (Muslim 1185), from Ibn Abbas: the idolaters used to say, Here I am at Your service, You have no partner. And the Messenger of Allah ﷺ would say, Woe to you, enough, enough. Then they would say, except a partner who is Yours: You own him and what he owns. They would say this while going round the House (our translation). The narration describes their talbiya and does not mention this verse. No commentary read here ties a sound hadith directly to the verse.",
            "bn": "তালবিয়াটি মুসলিম তাঁর সহীহ গ্রন্থে (মুসলিম ১১৮৫) ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেছেন: মুশরিকরা বলত, আমি হাজির, তোমার কোনো শরিক নেই। তখন রাসূলুল্লাহ ﷺ বলতেন, তোমাদের সর্বনাশ হোক! থাম, এটুকুই যথেষ্ট। তারপর তারা বলত, তবে এক শরিক আছে যে তোমারই। তুমি তার মালিক, আর সে যা কিছুর মালিক তারও। কাবাঘর তাওয়াফ করতে করতে তারা এ কথা বলত (আমাদের অনুবাদ)। এ হাদীসে তাদের তালবিয়ার বর্ণনা আছে, কিন্তু এ আয়াতের কোনো উল্লেখ নেই। এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে সরাসরি কোনো সহীহ হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Partnership Is for the Needy",
          "bn": "অংশীদারি অভাবীদের প্রয়োজন"
        },
        "p": [
          {
            "en": "Ibn Kathir sets the verse beside 16:62, where they assign to Allah what they themselves dislike, which he explains as daughters: they called the angels daughters of Allah, while a man among them, told of a daughter's birth, went dark in the face. They ascribed to Him what they would not accept for themselves, and he calls this the grossest disbelief. Here it is the same, he says: they made His slaves His partners, while each of them utterly refused to make his own slave his equal in his wealth.",
            "bn": "ইবন কাসীর আয়াতটিকে ১৬:৬২-এর পাশে রাখেন, যেখানে বলা হয়েছে, তারা নিজেরা যা অপছন্দ করে তা আল্লাহর জন্য সাব্যস্ত করে। তাঁর ব্যাখ্যায় সেটা কন্যাসন্তান। ফেরেশতাদের তারা বলত আল্লাহর কন্যা, অথচ তাদের কাউকে কন্যা জন্মের খবর দিলে তার চেহারা কালো হয়ে যেত। নিজেদের জন্য যা মানত না, তা-ই তারা তাঁর প্রতি আরোপ করত। ইবন কাসীর একে সবচেয়ে জঘন্য কুফর বলেন। তাঁর মতে এখানেও একই ব্যাপার। তাঁর বান্দাদের তারা তাঁর শরিক বানাত, অথচ নিজের গোলামকে নিজের সম্পদে সমান করতে তাদের প্রত্যেকে চরমভাবে অস্বীকার করত।"
          },
          {
            "en": "The abridged English of Ibn Kathir states the logic: if humans have this characteristic, it is even less befitting for Allah to have a partner. Al-Qurtubi relays a fuller argument from some scholars. The verse, they say, grounds partnership among creatures, who need each other, and denies it of Allah: if partnership fails between slaves and masters, and all creation are Allah's slaves, nothing in the world shares in any of His acts. Partnership implies mutual help with wealth and labour, and the Eternal is beyond needing it.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ যুক্তিটা সোজা করে বলে: মানুষের মধ্যেই যদি এই স্বভাব থাকে, তাহলে আল্লাহর শরিক থাকা আরও বেশি অশোভন। কুরতুবী কিছু আলেমের কাছ থেকে আরও পূর্ণাঙ্গ যুক্তি আনেন। তাঁদের মতে এ আয়াত সৃষ্টির মধ্যে অংশীদারির ভিত্তি, কারণ তারা একে অপরের মুখাপেক্ষী, আর আল্লাহ থেকে তা নাকচ করারও ভিত্তি। দাস আর মালিকের মধ্যে অংশীদারি যদি না চলে, আর গোটা সৃষ্টি যদি আল্লাহর বান্দা হয়, তাহলে জগতের কিছুই তাঁর কোনো কাজে শরিক নয়। অংশীদারি মানে সম্পদে ও শ্রমে পরস্পরের সাহায্য, আর অনাদি সত্তা এমন প্রয়োজনের ঊর্ধ্বে।"
          },
          {
            "en": "Al-Qurtubi then adds a sentence of his own weight: this question is better for the student than memorising a whole volume of fiqh, because none of the acts of bodily worship are sound until it is set right in the heart. As-Sa'di draws the practical edge. From this likeness, he says, it is known that whoever takes a partner besides Allah, worshipping it and relying on it in his affairs, has nothing of the truth with him. The parable is about worship, but his words reach to reliance as well: where a heart leans for its affairs.",
            "bn": "এরপর কুরতুবী নিজের পক্ষ থেকে ভারী একটা কথা যোগ করেন। শিক্ষার্থীর জন্য এই মাসআলা ফিকহের পুরো একটা দীওয়ান মুখস্থ করার চেয়েও উত্তম। কারণ অন্তরে এ বিষয়টি ঠিক না হওয়া পর্যন্ত শারীরিক কোনো ইবাদতই সহীহ হয় না। সা'দী এর বাস্তব দিকটা সামনে আনেন। তাঁর কথায়, এ দৃষ্টান্ত থেকে জানা গেল, যে আল্লাহকে ছাড়া কাউকে শরিক বানিয়ে তার ইবাদত করে, নিজের কাজকর্মে তার উপর ভরসা করে, তার কাছে সত্যের কিছুই নেই। দৃষ্টান্তটি ইবাদত নিয়ে। কিন্তু তাঁর কথা ভরসা পর্যন্তও পৌঁছায়: নিজের কাজকর্মে অন্তর কার দিকে হেলে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Arguing From the Hearers' World",
          "bn": "শ্রোতাদের জগৎ থেকে যুক্তি"
        },
        "p": [
          {
            "en": "A word about the arrangement the parable uses. Owning slaves was part of the hearers' world, and the verse argues from inside that world. It takes a rule every master already kept, that the person he owned was not his equal partner, and holds the listeners to it. Its force rests on their own standard, not on any approval of the arrangement, and nothing in it holds up owning people as a model to admire. Read today, the part to keep is the argument: the place they refused to give what they owned, they gave to what Allah owns.",
            "bn": "দৃষ্টান্তে যে ব্যবস্থার কথা এসেছে, তা নিয়ে একটু বলা দরকার। দাস রাখা ছিল শ্রোতাদের জগতের অংশ, আর আয়াত যুক্তি দেয় সেই জগতের ভেতর থেকে। প্রত্যেক মালিক আগে থেকেই একটা নিয়ম মানত: নিজের মালিকানাধীন মানুষ তার সমান অংশীদার নয়। আয়াত শ্রোতাদের সেই নিয়মেই বেঁধে ফেলে। এর জোর তাদের নিজেদের মানদণ্ডে, ব্যবস্থাটির প্রতি কোনো সমর্থনে নয়। মানুষকে মালিকানায় রাখাকে অনুকরণীয় আদর্শ হিসেবে দেখানোর কিছুই এতে নেই। আজ পড়ার সময় ধরে রাখার জিনিস হলো যুক্তিটা: নিজের মালিকানাধীনকে যে আসন তারা দিত না, সেই আসনই দিত আল্লাহর মালিকানাধীনকে।"
          },
          {
            "en": "The verse also speaks to a particular audience. The commentators read here name them as the idolaters who worshipped others alongside Allah, and al-Qurtubi names the disbelievers of Quraysh. The verse describes what it describes, their worship and their talbiya, and licenses nothing against any living person or community. Its question is put to the reason of whoever hears it. The Muyassar addresses it to the idolaters, but a reader's first use of it is on himself: whether anything he owns or relies on has quietly been given the place that is Allah's.",
            "bn": "আয়াতের শ্রোতারাও নির্দিষ্ট। এখানে পড়া তাফসীরকারেরা তাদের চিহ্নিত করেন সেই মুশরিকদের হিসেবে, যারা আল্লাহর সঙ্গে অন্যদেরও ইবাদত করত। কুরতুবী নাম নেন কুরাইশের কাফিরদের। আয়াত যা বর্ণনা করে তা-ই বর্ণনা করে, তাদের ইবাদত আর তাদের তালবিয়া। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। এর প্রশ্নটা রাখা হয়েছে যে শোনে তার বুদ্ধির সামনে। মুয়াসসার প্রশ্নটা মুশরিকদের উদ্দেশে বলে। কিন্তু পাঠক প্রথমে প্রশ্নটা করবেন নিজেকেই: যা তার মালিকানায় বা যার উপর সে ভরসা করে, তার কোনোটিকে কি চুপিসারে আল্লাহর আসন দেওয়া হয়ে গেছে?"
          }
        ]
      },
      {
        "h": {
          "en": "Spelled Out for Thinking People",
          "bn": "চিন্তাশীলদের জন্য খুলে বলা"
        },
        "p": [
          {
            "en": "Kadhalika nufassilu al-ayat li-qawmin ya'qilun: thus do We detail the signs for a people who reason. At-Tabari reads it against the whole passage: as We have made clear in this surah Our proofs of Our power to bring into being, to end and to restore, and shown that worship befits none but the One, the Subduer, so We make clear Our proofs in every truth, for people who ponder them when they hear them. Al-Baghawi: people who look at these proofs with their minds.",
            "bn": "কাযালিকা নুফাসসিলুল আয়াতি লিকাওমিই ইয়া'কিলূন: এভাবে আমি বোধসম্পন্ন লোকদের জন্য নিদর্শনগুলো বিস্তারিত বলি। তাবারী কথাটা পড়েন পুরো অংশের আলোকে। এ সূরায় আমি যেমন আমার ক্ষমতার প্রমাণ স্পষ্ট করেছি, সৃষ্টি করার, শেষ করে দেওয়ার আর আবার ফিরিয়ে আনার ক্ষমতা, আর দেখিয়েছি যে ইবাদতের যোগ্য একমাত্র সেই মহাপরাক্রমশালী, তেমনি প্রতিটি সত্যে আমার প্রমাণ স্পষ্ট করি। তা তাদের জন্য, যারা শুনলে চিন্তা করে। বাগাভীর কথায়: যারা নিজেদের বুদ্ধি দিয়ে এসব প্রমাণের দিকে তাকায়।"
          },
          {
            "en": "As-Sa'di explains the detailing as making the signs plain through examples, for those who grasp realities; one without reason would not see them even laid out before him. Then he asks the question the parable leaves: once it is clear that a false partner has nothing of the truth, what drove them to a falsehood so plainly false? Following desire, he answers, the very word 30:29 uses next. The argument is complete in a single verse. What resists it is not the reasoning but the wanting.",
            "bn": "সা'দী 'বিস্তারিত বলা' কথাটির ব্যাখ্যা দেন এভাবে: দৃষ্টান্ত দিয়ে নিদর্শনগুলো স্পষ্ট করা, তাদের জন্য যারা বাস্তবতা বোঝে। যার বুদ্ধি নেই, তার সামনে সব খুলে রাখলেও সে দেখতে পাবে না। এরপর দৃষ্টান্তটি যে প্রশ্ন রেখে যায়, তিনি নিজেই তা তোলেন। মিথ্যা শরিকের কাছে সত্যের কিছুই নেই, এটা যখন স্পষ্ট, তখন যে বাতিলের অসারতা চোখের সামনে, তার দিকে তাদের ঠেলে দিল কিসে? তাঁর জবাব, খেয়ালখুশির অনুসরণ। পরের আয়াত ৩০:২৯ ঠিক এ কথাই বলে। যুক্তিটা একটিমাত্র আয়াতেই পূর্ণ। একে যা ঠেকায় তা বুদ্ধি নয়, চাওয়া।"
          }
        ]
      }
    ]
  },
  "30:30": {
    "sections": [
      {
        "h": {
          "en": "Straighten Your Face",
          "bn": "মুখটা সোজা করো"
        },
        "p": [
          {
            "en": "Fa-aqim wajhaka li'd-dini hanifan: so set your face toward the religion, inclining to truth. At-Tabari reads aqim wajhaka as saddid wajhaka, straighten your aim toward the path your Lord has turned you to, which is the religion. Ibn Kathir has the same sense: persevere on what Allah has prescribed, the millah of Ibrahim to which He guided you and which He perfected for you. The verb is an order, and the first word of the verse is a command to face one way and keep facing it.",
            "bn": "ফাআকিম ওয়াজহাকা লিদ্দীনি হানীফা: একনিষ্ঠভাবে দ্বীনের দিকে তোমার মুখ ফেরাও। তাবারী 'আকিম ওয়াজহাকা'-কে পড়েন 'সাদ্দিদ ওয়াজহাকা', অর্থাৎ রব তোমাকে যে পথের দিকে ফিরিয়েছেন সেদিকে তোমার লক্ষ্য সোজা করো। সেই পথই দ্বীন। ইবন কাসীরের কথাও একই: আল্লাহ তোমার জন্য যা বিধান করেছেন তার উপর অটল থাকো, সেই খাঁটি পথ, ইবরাহীম (আঃ)-এর মিল্লাত, যেদিকে তিনি তোমাকে পথ দেখিয়েছেন আর যা তোমার জন্য পূর্ণ করে দিয়েছেন। ক্রিয়াটি এক আদেশ। আয়াতের প্রথম শব্দই হুকুম দিচ্ছে এক দিকে মুখ ফেরাতে, আর সেই মুখ ফেরানো ধরে রাখতে।"
          },
          {
            "en": "Why single out the face? As-Sa'di answers that turning the face follows the turning of the heart, and when both turn, the body's effort follows after; the face stands for the whole self, aimed and gathered. Al-Qurtubi notes that the face gathers a person's senses and is the noblest part, which is why the command names it. Setting it toward the religion, he adds, means fixing the intention and the resolve to work at the religion's deeds, not merely facing a direction with the body.",
            "bn": "মুখকেই আলাদা করে বলা হলো কেন? সাদী জবাব দেন, মুখ ফেরানো আসে অন্তরের ফেরার পেছন পেছন। দুটোই যখন ফেরে, তখন শরীরের চেষ্টা তার পিছু নেয়। তাই মুখ এখানে গোটা মানুষটাকেই বোঝায়, যে এক লক্ষ্যে তাক করা। কুরতুবী বলেন, মুখেই মানুষের ইন্দ্রিয়গুলো জড়ো হয়, আর এটাই সবচেয়ে সম্মানিত অঙ্গ। সেজন্যই হুকুমে তারই নাম এলো। তাঁর কথায়, দ্বীনের দিকে মুখ ফেরানো মানে শুধু শরীর দিয়ে কোনো দিকে মুখ করা নয়, বরং নিয়ত আর সংকল্পকে দ্বীনের কাজে কঠিন পরিশ্রমের দিকে স্থির করা।"
          },
          {
            "en": "And hanifan: al-Qurtubi defines it as balanced, inclining away from all the distorted and abrogated religions toward the one straight way. As-Sa'di glosses it as turning to Allah in this and turning away from everything else. The address is to the Prophet, Ibn Kathir and at-Tabari agree, and al-Qurtubi records that the commentators are agreed his community is included in it. The command on his face is a command on every face that follows him.",
            "bn": "আর 'হানীফা': কুরতুবী একে বলেন ভারসাম্যপূর্ণ, বিকৃত আর রহিত হয়ে যাওয়া সব দ্বীন থেকে সরে এসে একটিমাত্র সোজা পথের দিকে হেলে থাকা। সাদী এর ব্যাখ্যায় বলেন, এ ব্যাপারে আল্লাহর দিকেই মুখ করা, আর বাকি সব কিছু থেকে মুখ ফিরিয়ে নেওয়া। সম্বোধনটা নবী ﷺ-এর উদ্দেশে, এ ব্যাপারে ইবন কাসীর ও তাবারী একমত। আর কুরতুবী লিখে রাখেন, তাফসীরকারেরা একমত যে তাঁর উম্মতও এর ভেতরে শামিল। তাঁর মুখের উপর যে হুকুম, তা তাঁর অনুসারী প্রতিটি মুখের উপরও হুকুম।"
          }
        ]
      },
      {
        "h": {
          "en": "The Pattern He Set",
          "bn": "যে ছাঁচে তিনি গড়েছেন"
        },
        "p": [
          {
            "en": "Fitrata'Llahi allati fatara'n-nasa alayha: the fitrah of Allah upon which He created mankind. At-Tabari renders fitrah as sina'at Allah, the handiwork on which He fashioned people, and explains the grammar: the word is accusative because the sense is that He created people upon it, fitrah. Al-Qurtubi records al-Zajjaj reading it as an implied command, adhere to the fitrah of Allah, so the clause is not loose description but a second order folded into the first. The pattern is no accident of each person; it is something Allah set.",
            "bn": "ফিতরাতাল্লাহিল্লাতী ফাতারান্নাসা আলাইহা: আল্লাহর সেই ফিতরাত, যার উপর তিনি মানুষকে সৃষ্টি করেছেন। তাবারী ফিতরাতকে অনুবাদ করেন 'সিনাআতুল্লাহ', অর্থাৎ আল্লাহর সেই কারিগরি, যে ছাঁচে তিনি মানুষ গড়েছেন। ব্যাকরণও তিনি খুলে দেন: শব্দটি কর্মকারকে বসেছে, কারণ অর্থ হলো তিনি মানুষকে এই ফিতরাতের উপর সৃষ্টি করেছেন। কুরতুবী আনেন যাজ্জাজের পাঠ, যেখানে এর ভেতরে একটা উহ্য হুকুম আছে: আল্লাহর ফিতরাত আঁকড়ে ধরো। তাহলে কথাটা আলগা বর্ণনা নয়, প্রথম হুকুমের ভেতরে ভাঁজ করা দ্বিতীয় এক হুকুম। এই ছাঁচ কোনো মানুষের নিজের দৈবঘটনা নয়। এ এমন কিছু, যা আল্লাহ স্থির করে দিয়েছেন।"
          },
          {
            "en": "What was set into it? Ibn Kathir says Allah created His creation upon knowing Him and His oneness, that there is no god but He, and points back to the covenant where He made them testify, Am I not your Lord? They said, Yes. As-Sa'di describes it from the inside: Allah placed in their minds the beauty of the truth and the ugliness of its opposite, and set in every heart a love for the truth and a leaning toward it; that leaning, he says, is the reality of the fitrah.",
            "bn": "এর ভেতরে কী বসানো হয়েছিল? ইবন কাসীর বলেন, আল্লাহ তাঁর সৃষ্টিকে গড়েছেন তাঁকে চেনা আর তাঁর একত্ব জানার উপর, যে তিনি ছাড়া কোনো ইলাহ নেই। তিনি ফিরে তাকান সেই অঙ্গীকারের দিকে, যেখানে আল্লাহ তাদের সাক্ষী বানিয়ে বলেছিলেন, আমি কি তোমাদের রব নই? তারা বলেছিল, হ্যাঁ। সাদী ভেতর থেকে ছবিটা আঁকেন: আল্লাহ মানুষের বুদ্ধিতে বসিয়ে দিয়েছেন সত্যের সৌন্দর্য আর তার উল্টোটার কদর্যতা, আর প্রতিটি অন্তরে রেখেছেন সত্যের প্রতি ভালোবাসা আর সেদিকে এক হেলে পড়া। তাঁর কথায়, সেই হেলে পড়াটাই ফিতরাতের আসল রূপ।"
          },
          {
            "en": "It is worth keeping this exact. The fitrah the commentators describe is the innate disposition to recognize the one Creator and lean toward worshipping Him; it is not a full creed printed on the newborn's heart. Al-Qurtubi notes the fitrah is called a religion here because people are made for it, citing I did not create jinn and mankind except to worship Me. The seed is the recognition and the pull; the shaped faith is what it is meant to grow into once a person uses it.",
            "bn": "কথাটা ঠিক জায়গায় রাখা দরকার। তাফসীরকারেরা যে ফিতরাতের বর্ণনা দেন, তা হলো একমাত্র স্রষ্টাকে চেনা আর তাঁর ইবাদতের দিকে হেলে থাকার জন্মগত এক প্রবণতা। নবজাতকের অন্তরে ছাপানো পুরো এক আকীদা নয় এটা। কুরতুবী বলেন, এখানে ফিতরাতকে দ্বীন বলা হয়েছে কারণ মানুষকে তারই জন্য গড়া হয়েছে, আর তিনি প্রমাণ আনেন এই আয়াত: আমি জিন আর মানুষকে কেবল আমার ইবাদতের জন্যই সৃষ্টি করেছি। বীজটা হলো সেই চেনা আর সেই টান। আর গড়ে ওঠা ঈমান হলো সেই বীজ কাজে লাগালে যা হয়ে ওঠার কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Born Muslim, or Born Able?",
          "bn": "মুসলিম হয়ে জন্ম, নাকি সামর্থ্য নিয়ে?"
        },
        "p": [
          {
            "en": "Here the commentators genuinely divide, and al-Qurtubi lays the readings side by side. The first: fitrah means Islam. He attributes this to Abu Hurayrah, Ibn Shihab and others, calling it the known view of most early authorities, backed by the verse and the hadith. On this reading every child is born in a state of submission, and only the surroundings make it otherwise. Ma'arif al-Qur'an reports the same as the first of two common interpretations: all humans are born Muslim by instinct, and the world leads them astray.",
            "bn": "এখানেই তাফসীরকারেরা সত্যিকারভাবে ভাগ হয়ে যান, আর কুরতুবী পাঠগুলো পাশাপাশি সাজিয়ে দেন। প্রথমটি: ফিতরাত মানে ইসলাম। তিনি এটি আবু হুরায়রা (রাঃ), ইবন শিহাব ও অন্যদের দিকে সম্পৃক্ত করেন, আর বলেন এটাই অধিকাংশ পূর্বসূরি আলেমের পরিচিত মত, যা আয়াত আর হাদিস দিয়ে সমর্থিত। এই পাঠে প্রতিটি শিশু জন্মায় আত্মসমর্পণের অবস্থায়, আর কেবল চারপাশই তাকে অন্যরকম বানায়। মাআরিফুল কুরআন দুটি প্রচলিত ব্যাখ্যার প্রথমটি হিসেবে একই কথা আনে: সব মানুষ স্বভাবতই মুসলিম হয়ে জন্মায়, আর দুনিয়া তাদের পথভ্রষ্ট করে।"
          },
          {
            "en": "The second reading narrows the claim. Ma'arif al-Qur'an reports that fitrah here means capacity, the built-in power to discern the Creator and believe in Him, which leads to submission if a person uses it. Al-Qurtubi records jurists and theologians to the same effect: the fitrah is the make by which a child will know his Lord when he reaches the age of knowing, unlike the make of beasts, which never reach such recognition. On this reading what is inborn is the power to recognize, not the finished belief.",
            "bn": "দ্বিতীয় পাঠ দাবিটা সংকীর্ণ করে আনে। মাআরিফুল কুরআন জানায়, এখানে ফিতরাত মানে সক্ষমতা, অর্থাৎ স্রষ্টাকে চিনে তাঁর প্রতি ঈমান আনার ভেতরকার যোগ্যতা, যা কাজে লাগালে আত্মসমর্পণের দিকে নিয়ে যায়। কুরতুবী একই অর্থে একদল ফকীহ ও মুতাকাল্লিমের কথা আনেন: ফিতরাত হলো সেই গড়ন, যা দিয়ে শিশু জ্ঞান হওয়ার বয়সে পৌঁছে তার রবকে চিনবে। এ এমন গড়ন, যা পশুর গড়নের মতো নয়, কারণ পশু কখনো সেই চেনায় পৌঁছায় না। এই পাঠে জন্মগত জিনিসটা হলো চেনার শক্তি, তৈরি হয়ে যাওয়া ঈমান নয়।"
          },
          {
            "en": "Ma'arif al-Qur'an presses reasons for the second over the first: the verse ends with no change in Allah's creation, yet the hadith says the parents make the child a Jew or Christian, so what changes cannot be a fixed Islam; disbelievers outnumber believers; and reward requires a free, voluntary act, not something fixed from birth. Al-Qurtubi adds a third view, that fitrah means the beginning Allah originated people upon, their appointed happiness or misery, which he says Imam Ahmad once held and then left. The verse carries all three; the article takes none against the others.",
            "bn": "মাআরিফুল কুরআন দ্বিতীয় মতটিকে প্রথমটির উপর প্রাধান্য দেওয়ার পক্ষে যুক্তি দেয়: আয়াত নিজেই শেষ হয় 'আল্লাহর সৃষ্টিতে কোনো পরিবর্তন নেই' দিয়ে, অথচ হাদিস বলে বাবা-মা শিশুকে ইহুদি বা খ্রিষ্টান বানায়। তাহলে যা বদলায়, তা স্থির কোনো ইসলাম হতে পারে না। আবার দুনিয়ায় অবিশ্বাসীর সংখ্যা বিশ্বাসীর চেয়ে বেশি। আর প্রতিদান চায় স্বাধীন, স্বেচ্ছায় করা আমল, জন্ম থেকে স্থির কিছু নয়। কুরতুবী একেবারে তৃতীয় এক মতও আনেন, যে ফিতরাত মানে সেই সূচনা যার উপর আল্লাহ মানুষকে আরম্ভ করেছেন, তাদের নির্ধারিত সৌভাগ্য বা দুর্ভাগ্য। তাঁর মতে ইমাম আহমাদ একসময় এ মত ধরেছিলেন, পরে ছেড়ে দেন। আয়াত তিনটিকেই ধরে রাখে, আর এ লেখা কোনোটির পক্ষে অন্যটির বিপক্ষে দাঁড়ায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Child and the Herd",
          "bn": "শিশু আর পশুর পাল"
        },
        "p": [
          {
            "en": "Every reading above leans on one hadith, which Abu Hurayrah used to recite this very verse after. In Muslim's wording: There is none born but is created to his true nature; it is his parents who make him a Jew or a Christian or a Magian, quite as beasts produce their young with their limbs perfect. Do you see anything deficient in them? The report is recorded in Sahih Muslim, and al-Bukhari records it too, so it carries the soundest grade the two Sahih collections give. After it, Abu Hurayrah would read, the fitrah of Allah upon which He created mankind.",
            "bn": "উপরের প্রতিটি পাঠ একটি হাদিসের উপর ভর করে, যে হাদিসের পরেই আবু হুরায়রা (রাঃ) এই আয়াতটি তিলাওয়াত করতেন। মুসলিমের শব্দে: প্রত্যেক নবজাতকই জন্মায় তার প্রকৃত স্বভাবের উপর; তারপর বাবা-মা তাকে ইহুদি, খ্রিষ্টান বা অগ্নিপূজক বানায়, ঠিক যেমন পশু জন্ম দেয় পূর্ণাঙ্গ অঙ্গবিশিষ্ট শাবক। তোমরা কি তাদের মধ্যে কোনো খুঁত দেখো? বর্ণনাটি সহীহ মুসলিমে আছে, বুখারীও এটি এনেছেন। তাই দুই সহীহ গ্রন্থের বিচারে এটি সবচেয়ে মজবুত মানের হাদিস। এর পরেই আবু হুরায়রা (রাঃ) পড়তেন, আল্লাহর সেই ফিতরাত, যার উপর তিনি মানুষকে সৃষ্টি করেছেন।"
          },
          {
            "en": "The image is exact. A herd animal is born whole, and if you later find one with a cropped ear or cut nose, that mutilation was done to it; it did not come that way. So with the newborn human: whole at the start, marked afterward. In the same narration someone asks about a child who dies before any of this, and the answer is left with God: Allah knows best what they would have done. The hadith gives the starting point and refuses to settle the rest, a lesson in where human knowledge stops.",
            "bn": "উপমাটা নিখুঁত। পালের পশু জন্মায় অক্ষত হয়ে। পরে যদি কোনোটার কান কাটা বা নাক কাটা দেখেন, বুঝবেন ওটা পরে কেউ করেছে; সে ওভাবে জন্মায়নি। মানবশিশুর বেলায়ও তাই: শুরুতে অক্ষত, দাগ পড়ে পরে। একই বর্ণনায় কেউ জিজ্ঞেস করে, যে শিশু এসবের আগেই মারা যায় তার কী হবে? জবাবটা আল্লাহর হাতেই ছেড়ে দেওয়া হয়: তারা কী করত, আল্লাহই ভালো জানেন। হাদিসটি শুরুর অবস্থাটা জানিয়ে দেয়, বাকিটার ফয়সালা করে না। এখানেই শিক্ষা: মানুষের জ্ঞান কোথায় গিয়ে থেমে যায়।"
          },
          {
            "en": "Ibn Kathir gathers alongside it a hadith in which Allah says, I created My servants inclined to truth, then the devils turned them from their religion. Together they draw the same map: the leaning is placed first, the turning away comes after, from outside. Neither report makes the newborn a finished believer later unmade. They call the starting point sound and locate the damage in what the world does to it. So the verse calls the fitrah fixed while the hadith speaks of parents who change the child, with no collision.",
            "bn": "ইবন কাসীর এর পাশে আরেকটি হাদিস জড়ো করেন, যেখানে আল্লাহ বলেন, আমি আমার বান্দাদের সত্যের দিকে হেলিয়ে সৃষ্টি করেছি, তারপর শয়তানেরা তাদের দ্বীন থেকে সরিয়ে দিয়েছে। দুটো মিলে একই মানচিত্র আঁকে: হেলে পড়াটা আগে বসানো, আর সরে যাওয়া আসে পরে, বাইরে থেকে। কোনো বর্ণনাই নবজাতককে তৈরি হয়ে যাওয়া মুমিন বানায় না, যাকে পরে ভেঙে ফেলা হয়। তারা সূচনাবিন্দুটাকে সুস্থ বলে, আর ক্ষতিটা রাখে দুনিয়া তার সঙ্গে যা করে তার ভেতরে। এজন্যই আয়াত ফিতরাতকে স্থির বলতে পারে আর হাদিস বলতে পারে বাবা-মা শিশুকে বদলে দেয়, অথচ দুটো সংঘাতে জড়ায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Ban or a Fact",
          "bn": "নিষেধ, নাকি বিবৃতি"
        },
        "p": [
          {
            "en": "La tabdila li-khalqi'Llah, no change in the creation of Allah, is read two ways, and both are worth holding. The first takes it as a statement with the force of a command. Ibn Kathir reports it as, do not change the creation of Allah, do not turn people away from the fitrah He set in them, and compares it to and whoever enters it is safe; he calls this a good and sound meaning. At-Tabari reads the clause as, there is no altering the religion of Allah, that is, it should not be done.",
            "bn": "'লা তাবদীলা লিখালকিল্লাহ', আল্লাহর সৃষ্টিতে কোনো পরিবর্তন নেই, এর দুটি পাঠ আছে, আর দুটোই ধরে রাখার মতো। প্রথমটি একে বিবৃতি হিসেবে নেয়, যে বিবৃতি হুকুমের জোর বহন করে। ইবন কাসীর একে আনেন এভাবে: আল্লাহর সৃষ্টিকে বদলিয়ো না, অর্থাৎ তিনি মানুষের ভেতরে যে ফিতরাত রেখেছেন তা থেকে তাদের সরিয়ো না। তিনি একে মেলান 'আর যে তাতে প্রবেশ করে সে নিরাপদ' আয়াতের সঙ্গে, যা বিবৃতি হয়েও নির্দেশের কাজ করে। ইবন কাসীর একে বলেন ভালো ও সহীহ অর্থ। তাবারী বাক্যটি পড়েন এভাবে: আল্লাহর দ্বীনে কোনো রদবদল নেই, অর্থাৎ তা করা চলবে না।"
          },
          {
            "en": "The second reading keeps it a plain statement. Ibn Kathir reports others who take the clause as it stands: Allah made all His creation equal in the upright fitrah, no one is born but upon it, and there is no disparity among people; the fitrah is fixed, nothing from the Creator's side alters it. Al-Qurtubi echoes this, that this fitrah admits no changing from the Maker's side. The difference is real and old. The article names both sides and takes neither; the verse has borne the weight of both.",
            "bn": "দ্বিতীয় পাঠ একে নিছক বিবৃতি হিসেবেই রাখে। ইবন কাসীর অন্যদের কথা আনেন, যারা বাক্যটিকে তার আসল চেহারায় নেন: আল্লাহ তাঁর সব সৃষ্টিকে সোজা ফিতরাতের উপর সমান করে বানিয়েছেন, কেউ এ ছাড়া জন্মায় না, আর এ ব্যাপারে মানুষে মানুষে কোনো তারতম্য নেই। ফিতরাত কেবল স্থির, স্রষ্টার দিক থেকে কিছুই তা বদলায় না। কুরতুবীও একই সুরে বলেন, এই ফিতরাতে গড়নদাতার দিক থেকে কোনো রদবদল চলে না। পার্থক্যটা আসল আর পুরোনো। এ লেখা দুই পক্ষের নামই বলে, কোনোটির পক্ষ নেয় না। আয়াত শত শত বছর ধরে দুটোরই ভার বইছে।"
          }
        ]
      },
      {
        "h": {
          "en": "When Creation Means the Body",
          "bn": "সৃষ্টি যখন দেহকেই বোঝায়"
        },
        "p": [
          {
            "en": "A third, minority reading takes creation in its plain physical sense. At-Tabari records it: no altering the creation of Allah among the animals, by castrating the males among them, so that the clause forbids gelding livestock. He traces it to Ikrimah and Mujahid, both glossing the words as castration, and al-Qurtubi adds that it is narrated from Ibn Abbas and Umar ibn al-Khattab to the same effect. At-Tabari notes that Ibn Abbas, asked about castrating animals, disliked it and recited this very verse in answer.",
            "bn": "তৃতীয় এক সংখ্যালঘু পাঠ 'সৃষ্টি'-কে তার সাদামাটা দৈহিক অর্থেই নেয়। তাবারী এটি আনেন: পশুদের মধ্যে আল্লাহর সৃষ্টিতে কোনো পরিবর্তন নয়, অর্থাৎ তাদের পুরুষগুলোকে খোজা করে নয়। তাহলে বাক্যটি গবাদি পশুকে খোজা করা নিষেধ করছে। তিনি এর সূত্র টানেন ইকরিমা আর মুজাহিদের দিকে, দুজনেই শব্দগুলোকে ব্যাখ্যা করেন 'খোজাকরণ' বলে। কুরতুবী যোগ করেন, একই অর্থে এটি ইবন আব্বাস (রাঃ) আর উমর ইবনুল খাত্তাব (রাঃ) থেকেও বর্ণিত। তাবারী বলেন, পশু খোজা করা নিয়ে জিজ্ঞেস করা হলে ইবন আব্বাস (রাঃ) তা অপছন্দ করেন আর জবাবে এই আয়াতটিই তিলাওয়াত করেন।"
          },
          {
            "en": "This reading is the smallest of the three, and those who carry it carry it as one view among several, not the verse's whole burden. But it widens the clause usefully. Whether creation means the religion set in the heart or the body given to the animal, both readings land on the same instinct: what Allah made, as He made it, is not ours to disfigure at will. The fitrah reading guards the soul from being bent; the castration reading guards the creature from being cut. The verse is large enough to say both.",
            "bn": "এই পাঠ তিনটির মধ্যে সবচেয়ে ছোট, আর যে তাফসীরকারেরা এটি বহন করেন, তাঁরা একে বহন করেন কয়েকটি মতের একটি হিসেবে, আয়াতের গোটা ভার হিসেবে নয়। তবু এ পাঠের একটা লাভ আছে: বাক্যটির পরিসর এতে বেড়ে যায়। 'সৃষ্টি' বলতে অন্তরে বসানো দ্বীন হোক বা পশুকে দেওয়া দেহ হোক, দুই পাঠই একই বোধে এসে নামে: আল্লাহ যা যেভাবে বানিয়েছেন, ইচ্ছেমতো তা বিকৃত করার মালিক আমরা নই। ফিতরাতের পাঠ আত্মাকে বেঁকে যাওয়া থেকে বাঁচায়; খোজার পাঠ প্রাণীকে কাটা পড়া থেকে বাঁচায়। আয়াত যথেষ্ট প্রশস্ত, দুটোই বলার মতো।"
          }
        ]
      },
      {
        "h": {
          "en": "The Standing Religion",
          "bn": "সুপ্রতিষ্ঠিত দ্বীন"
        },
        "p": [
          {
            "en": "Dhalika'd-dinu'l-qayyim: that is the upright religion. At-Tabari explains that setting your face to the religion as a hanif, unaltered and unchanged, is the straight religion, with no crookedness in it, no veering from pure monotheism into other paths and invented ways. Ibn Kathir reads it as adherence to the law and to the sound fitrah together; that, he says, is the true, standing religion. The word qayyim carries both senses, straight in itself and able to make other things stand straight.",
            "bn": "'জালিকাদ্দীনুল কাইয়িম': এটাই সুপ্রতিষ্ঠিত দ্বীন। তাবারী ব্যাখ্যা করেন, একনিষ্ঠভাবে দ্বীনের দিকে তোমার মুখ ফেরানো, কোনো রদবদল ছাড়া, এটাই সোজা দ্বীন, যার ভেতরে কোনো বক্রতা নেই, খাঁটি একত্ববাদ থেকে অন্য পথে বা বানানো রাস্তায় কোনো হেলে পড়া নেই। ইবন কাসীর একে পড়েন শরীয়ত আর সুস্থ ফিতরাত দুটোকে একসঙ্গে আঁকড়ে ধরা হিসেবে; তাঁর কথায়, সেটাই সত্য, সোজা দাঁড়ানো দ্বীন। 'কাইয়িম' শব্দটি দুই অর্থই বহন করে, নিজে সোজা, আর অন্য জিনিসকেও সোজা করে দাঁড় করাতে সক্ষম।"
          },
          {
            "en": "At-Tabari preserves a scene that fastens this down. Umar passed Mu'adh ibn Jabal and asked, what holds this community up? Mu'adh answered, three things that bring salvation: sincerity, which is the fitrah; prayer, which is the way; and obedience, which is the safeguard. Umar said, you have spoken the truth. The upright religion, on this telling, is no abstraction. It is the fitrah awakened, turned into worship, held in place by obedience, exactly the arc the verse traces from the face that is set to the nature it is set toward.",
            "bn": "তাবারী এমন একটা দৃশ্য ধরে রাখেন, যা পুরো কথাটাকে গেঁথে দেয়। উমর (রাঃ) মুআয ইবন জাবাল (রাঃ)-এর পাশ দিয়ে যাওয়ার সময় জিজ্ঞেস করেন, এই উম্মতকে দাঁড় করিয়ে রাখে কী? মুআয (রাঃ) জবাব দেন, তিনটি জিনিস, আর এগুলোই মুক্তি আনে: ইখলাস, যা হলো ফিতরাত; সালাত, যা হলো পথ; আর আনুগত্য, যা হলো রক্ষাকবচ। উমর (রাঃ) বলেন, তুমি সত্য বলেছ। এই বর্ণনায় সুপ্রতিষ্ঠিত দ্বীন কোনো বিমূর্ত ধারণা নয়। এ হলো জেগে ওঠা ফিতরাত, যা ইবাদতে রূপ নিয়েছে আর আনুগত্যে স্থির হয়ে আছে। আয়াতও ঠিক এই পথটাই আঁকে: মুখ স্থির করা থেকে শুরু করে, যে স্বভাবের দিকে মুখ স্থির করা হলো সেই পর্যন্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "Carried and Unknown",
          "bn": "বয়ে বেড়ানো, অথচ অজানা"
        },
        "p": [
          {
            "en": "Wa-lakinna akthara'n-nasi la ya'lamun: but most people do not know. At-Tabari reads it closely to the context, most do not know that the religion Allah commanded the Prophet to face is the true one and no other. Ibn Kathir widens it: most people do not know this and veer far from it, and he gathers other verses to the same point, that most of mankind will not believe however much you want it, and that if you obeyed most of those on earth they would lead you off the path of Allah.",
            "bn": "'ওয়ালাকিন্না আকসারান্নাসি লা ইয়ালামূন': কিন্তু অধিকাংশ মানুষ জানে না। তাবারী একে প্রসঙ্গের কাছাকাছি রেখে পড়েন, অধিকাংশ জানে না যে আল্লাহ নবী ﷺ-কে যে দ্বীনের দিকে মুখ ফেরাতে বলেছেন সেটাই সত্য, আর কোনোটা নয়। ইবন কাসীর একে আরও প্রশস্ত করেন: অধিকাংশ মানুষ এটা জানে না আর এ থেকে বহু দূরে সরে যায়। তিনি একই কথার পক্ষে আরও আয়াত জড়ো করেন, যে তুমি যতই চাও অধিকাংশ মানুষ ঈমান আনবে না, আর দুনিয়ার অধিকাংশ মানুষের কথা মানলে তারা তোমাকে আল্লাহর পথ থেকে সরিয়ে দেবে।"
          },
          {
            "en": "As-Sa'di closes the circle: such people never come to recognize the upright religion, and even those who recognize it do not walk it. That is the verse's quiet severity. The nature is in everyone; the knowing is rare. A thing can be carried a whole life and never noticed. So the command at the start of the verse and the sorrow at its end meet in the same task: not to acquire a foreign thing, but to clear away whatever has been laid over what you were already given, until you know what you have been carrying.",
            "bn": "সাদী বৃত্তটা পূর্ণ করেন: এমন মানুষ কখনো সুপ্রতিষ্ঠিত দ্বীনকে চিনে ওঠে না, আর যারা চেনে তারাও সে পথে চলে না। এটাই আয়াতের নীরব কঠোরতা। স্বভাবটা প্রত্যেকের ভেতরেই আছে; চেনাটাই দুর্লভ। কোনো জিনিস সারাজীবন বয়ে বেড়ানো যায়, অথচ একবারও টের পাওয়া যায় না। তাই আয়াতের শুরুর হুকুম আর শেষের আক্ষেপ এক কাজে এসে মেলে: বাইরের কিছু অর্জন করা নয়, বরং আগে থেকেই পাওয়া জিনিসটার উপর যা জমেছে তা সরিয়ে ফেলা, যতক্ষণ না আপনি টের পান কী বয়ে বেড়াচ্ছেন।"
          }
        ]
      }
    ]
  },
  "30:31": {
    "sections": [
      {
        "h": {
          "en": "Said to One, Meant for All",
          "bn": "বলা একজনকে, কিন্তু সবার জন্য"
        },
        "p": [
          {
            "en": "The verse opens without a verb of its own. Munibina ilayhi, turning to Him, is a description, and it leans on the command of 30:30: set your face toward the religion. Two commands follow, wa-ttaquhu, and fear Him, and wa-aqimu s-salah, and establish the prayer. Then comes a prohibition: wa la takunu mina l-mushrikin, and do not be among those who associate others with Allah. The Muyassar supplies the missing verb at the start and reads: and be people who return to Allah.",
            "bn": "আয়াতটির শুরুতে নিজস্ব কোনো ক্রিয়া নেই। মুনীবীনা ইলাইহি, তাঁর দিকে ফিরে: এ এক অবস্থার বর্ণনা, যা ভর দিয়ে আছে ৩০:৩০-এর আদেশের উপর, দ্বীনের দিকে মুখ স্থির করুন। তারপর আসে দুটি আদেশ: ওয়াত্তাকূহু, তাঁকে ভয় করো, আর ওয়া আকীমুস সালাহ, নামায কায়েম করো। শেষে নিষেধ: ওয়ালা তাকূনূ মিনাল মুশরিকীন, আর মুশরিকদের দলে থেকো না। শুরুর না-বলা ক্রিয়াটা মুয়াসসার বসিয়ে দেয় এভাবে: তোমরা হও আল্লাহর দিকে ফিরে আসা মানুষ।"
          },
          {
            "en": "At-Tabari puts a question to the sentence. The face in 30:30 belongs to the Prophet ﷺ alone, so how can the word describing him be plural? His answer is that Allah's command to him here is a command to him and to his community, as if it were said: set your face, you and your community, turning to Him. Al-Baghawi and al-Qurtubi say the same and point to 65:1, which calls on the Prophet ﷺ by himself and then speaks to many. So the reader is already inside the sentence.",
            "bn": "তাবারী বাক্যটির সামনে একটা প্রশ্ন রাখেন। ৩০:৩০-এ যে মুখের কথা, তা তো কেবল নবী ﷺ-এর। তাহলে তাঁর অবস্থা বোঝাতে বহুবচন এল কেন? তাবারীর জবাব: এখানে তাঁকে দেওয়া আল্লাহর আদেশ তাঁর জন্যও, তাঁর উম্মতের জন্যও। যেন বলা হলো, আপনি ও আপনার উম্মত মুখ স্থির করুন, তাঁর দিকে ফিরে। বাগাভী আর কুরতুবীও একই কথা বলেন, আর দেখান ৬৫:১ আয়াতটি। সেখানে ডাকা হয়েছে শুধু নবী ﷺ-কে, অথচ কথা বলা হয়েছে অনেকের সঙ্গে। কাজেই পাঠক শুরু থেকেই এ বাক্যের ভেতরে আছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Glosses, One Direction",
          "bn": "চার ব্যাখ্যা, দিক একটাই"
        },
        "p": [
          {
            "en": "What does munibin mean? Al-Qurtubi says its meaning was disputed and lists the answers: returning to Him with repentance and sincerity; turning to face Him, from Yahya ibn Sallam and al-Farra'; obeying Him, from Ibn Zayd; and repenting to Him from sins. Then he closes the list himself: the meaning is one. Naba, taba, thaba and aba, he says, all mean to return. The verbs sound alike in Arabic, and on his account they describe a single movement.",
            "bn": "মুনীবীন মানে কী? কুরতুবী বলেন, এর অর্থ নিয়ে মতভেদ হয়েছে। তারপর একে একে মতগুলো শোনান। তওবা আর ইখলাস নিয়ে তাঁর কাছে ফিরে আসা। তাঁর দিকে মুখ করা, যা ইয়াহইয়া ইবন সাল্লাম ও ফাররার কথা। তাঁর আনুগত্য করা, যা ইবন যায়দের কথা। আর গুনাহ থেকে তাঁর কাছে তওবা করা। শেষে তিনি নিজেই তালিকাটা গুটিয়ে আনেন: অর্থ একটাই। নাবা, তাবা, সাবা আর আবা, তাঁর মতে সবগুলোর মানেই ফিরে আসা। আরবিতে শব্দগুলো শুনতেও কাছাকাছি, আর তাঁর কথায় সবগুলো মিলে একই চলার বর্ণনা।"
          },
          {
            "en": "The others gather these glosses more than they choose between them. At-Tabari strings them together: repenting, returning to Allah, facing Him. Al-Baghawi pairs them: returning to Him with repentance, facing Him with obedience. Ibn Kathir relays the sense of returning from Ibn Zayd and Ibn Jurayj. At-Tabari keeps Ibn Zayd's fuller words: the munib is obedient to Allah, someone who has turned to obeying Him and has gone back from what he was on before. The people had been disbelievers, Ibn Zayd adds, and they gave that up and returned to Islam.",
            "bn": "অন্যরা এসব অর্থের মধ্যে বাছাই করার চেয়ে সেগুলো একসঙ্গে জড়ো করেন বেশি। তাবারী পরপর সাজিয়ে দেন: তওবাকারী, আল্লাহর কাছে ফিরে আসা, তাঁর দিকে মুখ করা। বাগাভী জোড়া মিলিয়ে বলেন: তওবা নিয়ে তাঁর কাছে ফেরা, আনুগত্য নিয়ে তাঁর দিকে মুখ করা। ইবন কাসীর ফিরে আসার অর্থটি আনেন ইবন যায়দ ও ইবন জুরাইজের কাছ থেকে। ইবন যায়দের পুরো কথাটা আছে তাবারীর কাছে: মুনীব হলো আল্লাহর অনুগত মানুষ, যে তাঁর আনুগত্যের দিকে ফিরেছে, আর আগে যা নিয়ে ছিল তা থেকে সরে এসেছে। ইবন যায়দ যোগ করেন, লোকগুলো ছিল কাফির, তারা তা ছেড়ে ইসলামে ফিরে এসেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Tooth and the Water Turn",
          "bn": "ধারালো দাঁত, পানির পালা"
        },
        "p": [
          {
            "en": "Al-Qurtubi then quotes al-Mawardi on where the word comes from, and there are two opinions. The first is that its origin is cutting. The canine tooth is called nab because it cuts, and so inaba is, as it were, cutting oneself off to Allah in obedience. The second is that its origin is returning, from naba yanubu, said of someone who comes back time after time. From this comes nawba, a turn, because a turn is a return to something customary.",
            "bn": "এরপর কুরতুবী শব্দটির মূল নিয়ে মাওয়ার্দীর কথা আনেন। সেখানে মত দুটি। প্রথম মতে এর মূল অর্থ কাটা। ছেদন-দাঁতকে আরবিতে নাব বলে, কারণ তা কাটে। সে হিসেবে ইনাবা যেন নিজেকে কেটে এনে আনুগত্য নিয়ে আল্লাহর হয়ে যাওয়া। দ্বিতীয় মতে এর মূল অর্থ ফেরা। নাবা ইয়ানূবু বলা হয় তার বেলায়, যে একবারের পর আরেকবার ফিরে আসে। এখান থেকেই নাওবা, মানে পালা, কারণ পালা হলো অভ্যস্ত একটা জিনিসের কাছে ফিরে আসা।"
          },
          {
            "en": "For that second sense al-Qurtubi adds al-Jawhari's example: people take turns among themselves, at water and at other things. He does not choose between the two origins. Setting them side by side is this article's own step, and they seem to describe two parts of the same life. The first picture is a break, where something is cut and left behind. The second is a rhythm, where a person comes back and, when the turn comes round, comes back again. Whoever cannot manage the clean break today can still begin with the return.",
            "bn": "দ্বিতীয় অর্থটির জন্য কুরতুবী জাওহারীর একটা উদাহরণ যোগ করেন: পানি আর অন্য অনেক কিছুতে লোকেরা নিজেদের মধ্যে পালা করে নেয়। দুই মূলের কোনোটিকে তিনি বেছে নেন না। দুটিকে পাশাপাশি রেখে দেখা এই লেখার নিজের কাজ, আর তাতে মনে হয় একই জীবনের দুটি দিকের কথা হচ্ছে। প্রথম ছবিতে আছে ছেদ: কিছু একটা কেটে পেছনে ফেলে আসা। দ্বিতীয় ছবিতে আছে ছন্দ: মানুষ ফিরে আসে, আবার পালা এলে আবার ফিরে আসে। আজ যিনি এক কোপে সব ছাড়তে পারছেন না, তিনিও ফেরাটা দিয়ে শুরু করতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Pull Before the Step",
          "bn": "আগে টান, তারপর পা"
        },
        "p": [
          {
            "en": "As-Sa'di reads the opening of the verse as an explanation of the command in 30:30. Setting the face toward the religion means this: the heart turns, and its motives are drawn toward what pleases Allah. From that it follows that the body is made to act on what is in the heart. So the words, he says, take in acts of worship both outward and inward. The same order, heart and then limbs, appears in his comment on following those who turn to Allah, under 31:15.",
            "bn": "সা'দীর কাছে আয়াতের এই শুরুটা ৩০:৩০-এর আদেশেরই ব্যাখ্যা। দ্বীনের দিকে মুখ স্থির করার মানে হলো, মন ফিরে আসে, আর মনের সব টান চলে যায় আল্লাহর সন্তুষ্টির দিকে। তার অনিবার্য ফল, মনে যা আছে শরীরও সে অনুযায়ী চলে। তাই তাঁর কথায়, প্রকাশ্য আর গোপন দুই রকম ইবাদতই এর ভেতরে পড়ে। আগে মন, পরে হাত-পা: এই একই ক্রম তাঁর আরেক জায়গার কথাতেও আছে, ৩১:১৫-এ, যেখানে আল্লাহর দিকে ফেরা মানুষদের পথ ধরার কথা এসেছে।"
          },
          {
            "en": "What follows is this article's reflection on his words. It is easy to hear set your face as a matter of posture, of standing in the right direction. In as-Sa'di's account the posture comes second. A person may stand in the row while the heart is still somewhere else, and another may feel the pull for a long time before the limbs follow. If you are the second person, the pull is worth noticing. It is the place where his explanation of the verse begins.",
            "bn": "এবার তাঁর কথার উপর এই লেখার নিজের একটু ভাবনা। মুখ স্থির করা শুনলে সহজেই মনে হয়, এ বুঝি দাঁড়ানোর ভঙ্গি, ঠিক দিকে মুখ করে থাকা। সা'দীর ব্যাখ্যায় ভঙ্গি আসে পরে। কেউ কাতারে দাঁড়িয়ে আছেন, মন পড়ে আছে অন্য কোথাও। আবার কেউ অনেক দিন ধরে টান অনুভব করছেন, হাত-পা এখনো সাড়া দেয়নি। আপনি যদি দ্বিতীয় জন হন, ওই টানটুকুকে হেলা করবেন না। সা'দীর ব্যাখ্যা শুরুই হয় ঠিক ওখান থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear That Stays Awake",
          "bn": "যে ভয় জেগে থাকে"
        },
        "p": [
          {
            "en": "Then wa-ttaquhu, and fear Him. As-Sa'di explains why it comes next: the turning is not complete without leaving sins, the outward and the inward, and so He said, and fear Him. Taqwa here, he says, includes doing what is commanded and leaving what is forbidden. The Muyassar names the same pair, carrying out the commands and keeping away from the prohibitions. Al-Qurtubi has: fear Him, and carry out what He has commanded you.",
            "bn": "তারপর ওয়াত্তাকূহু, আর তাঁকে ভয় করো। এ কথা এখানে কেন এল, সা'দী তা বুঝিয়ে দেন। প্রকাশ্য ও গোপন গুনাহ না ছাড়লে ফেরাটা পুরো হয় না, তাই আল্লাহ বললেন, তাঁকে ভয় করো। তাঁর মতে এখানে তাকওয়ার ভেতরে দুটোই আছে: যা করতে বলা হয়েছে তা করা, আর যা নিষেধ তা ছেড়ে দেওয়া। মুয়াসসারও এই জোড়াটাই বলে, আদেশ পালন আর নিষেধ থেকে দূরে থাকা। কুরতুবীর কথা: তাঁকে ভয় করো, আর তিনি যা আদেশ করেছেন তা পালন করো।"
          },
          {
            "en": "At-Tabari and Ibn Kathir set a second verb beside fear: raqibuhu, be watchful of Him. At-Tabari spells out what the watching is for: that you should not fall short in obeying Him or commit what disobeys Him. Ibn Kathir's abridged English puts it as fearing Him and remembering that He is always watching. So the fear meant here is attentive. And notice who is asked for it: people already described as turning back. This article reads it as a guard set over their return, not as a wall built in front of it.",
            "bn": "তাবারী আর ইবন কাসীর ভয়ের পাশে আরেকটি শব্দ রাখেন: রাকিবূহু, তাঁর ব্যাপারে সজাগ থাকো। কিসের জন্য এই সজাগ থাকা, তাবারী তা খুলে বলেন: যেন তাঁর আনুগত্যে কমতি না হয়, আর তাঁর নাফরমানিতে জড়িয়ে না পড়া হয়। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে আছে, তাঁকে ভয় করা আর মনে রাখা যে তিনি সব সময় দেখছেন। এ ভয় তাহলে জেগে থাকা ভয়। আর খেয়াল করুন, কাদের কাছে তা চাওয়া হচ্ছে: যারা ইতিমধ্যেই ফিরে আসছে। এই লেখার পাঠে তাই এ ভয় তাদের ফেরার পাহারাদার, পথ আটকানো দেয়াল নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Command Picked Out",
          "bn": "সব আদেশের মধ্যে একটি"
        },
        "p": [
          {
            "en": "If taqwa already takes in every command, why name the prayer separately? As-Sa'di answers from 29:45. The prayer is singled out because it calls to both of the things just mentioned. It restrains from indecency and wrong, and that is its help toward taqwa. The same verse goes on to say that the remembrance of Allah is greater, and that, he says, is its urging toward inaba. So the prayer serves the turning and the guarding together. How it restrains is taken up under 29:45.",
            "bn": "তাকওয়ার ভেতরে যদি সব আদেশই থাকে, তাহলে আলাদা করে নামাযের নাম কেন? সা'দী জবাব দেন ২৯:৪৫ থেকে। নামাযকে বেছে নেওয়া হয়েছে, কারণ একটু আগে বলা দুটো জিনিসের দিকেই সে ডাকে। নামায অশ্লীলতা আর মন্দ কাজ থেকে ফেরায়, এভাবে সে তাকওয়ায় সাহায্য করে। একই আয়াতে এরপর আছে, আল্লাহর জিকির আরও বড়। তাঁর মতে এভাবে নামায ইনাবার দিকে উৎসাহ দেয়। ফেরা আর সেই ফেরাকে পাহারা দেওয়া, নামায তাই দুই কাজেই লাগে। নামায কীভাবে মন্দ থেকে ফেরায়, সে আলোচনা আছে ২৯:৪৫-এর লেখায়।"
          },
          {
            "en": "Ibn Kathir calls the prayer the great act of obedience. Ma'arif al-Qur'an ties it to 30:30, where human nature was said to carry a capacity to accept the truth: establishing prayer is the first requisite of that acceptance, because it shows submission to the truth and affirms faith in practice. The Muyassar says how it is to be established: complete, with its pillars, obligations and conditions. And in the exchange between 'Umar and Mu'adh (RA), told under 30:30, prayer is among the things that hold this community up.",
            "bn": "ইবন কাসীর নামাযকে বলেন আনুগত্যের এক মহান কাজ। মাআরিফুল কুরআন একে জুড়ে দেয় ৩০:৩০-এর সঙ্গে। সেখানে বলা হয়েছিল, সত্যকে গ্রহণ করার যোগ্যতা মানুষের স্বভাবেই দেওয়া আছে। আর সেই গ্রহণের প্রথম দাবি হলো নামায কায়েম করা, কারণ নামাযে সত্যের সামনে নত হওয়া প্রকাশ পায়, ঈমানের স্বীকৃতি মেলে কাজে। কীভাবে কায়েম করতে হবে, মুয়াসসার তা বলে: রুকন, ওয়াজিব আর শর্তসহ পুরোপুরি। আর উমর ও মুআয (রাঃ)-এর যে কথোপকথন ৩০:৩০-এর লেখায় আছে, তাতেও এই উম্মতকে দাঁড় করিয়ে রাখা জিনিসগুলোর মধ্যে নামায রয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Second Aim in Worship",
          "bn": "ইবাদতে দ্বিতীয় কোনো চাওয়া নয়"
        },
        "p": [
          {
            "en": "Wa la takunu mina l-mushrikin: after what is commanded comes what is forbidden. Al-Qurtubi draws the point from the order of the words. Allah made clear, he says, that worship is of no benefit without sincerity, and that is why He said: and do not be among those who associate others with Allah. Ibn Kathir turns the prohibition into its opposite. Be instead among those who affirm His oneness, who make their worship purely for Him and want nothing by it except Him.",
            "bn": "ওয়ালা তাকূনূ মিনাল মুশরিকীন: যা করতে হবে তার পরে এল যা করা যাবে না। কুরতুবী কথার এই ক্রম থেকেই শিক্ষাটা বের করেন। তাঁর মতে আল্লাহ এখানে স্পষ্ট করে দিলেন, ইখলাস ছাড়া ইবাদত কোনো কাজে আসে না। সে জন্যই বললেন, মুশরিকদের দলে থেকো না। ইবন কাসীর নিষেধটাকে উল্টে তার ভালো দিকটা দেখান। বরং হও তাওহীদে বিশ্বাসীদের একজন, যারা ইবাদত করে খাঁটিভাবে শুধু তাঁরই জন্য, আর তা দিয়ে তাঁকে ছাড়া আর কিছু চায় না।"
          },
          {
            "en": "As-Sa'di matches this with his point about the prayer. From the commands the prayer was picked out, and from the prohibitions their root is picked out, the thing alongside which no deed is accepted. Shirk, he says, is opposed in every way to inaba, whose spirit is sincerity. On that reading the end of the verse answers its beginning. It opens with a heart turning to Allah, and it closes by refusing to let that turning be divided between Him and anyone else.",
            "bn": "নামায নিয়ে যে কথা সা'দী বলেছিলেন, এখানে তার জোড়া মেলান। আদেশগুলো থেকে বেছে নেওয়া হয়েছিল নামাযকে, আর নিষেধগুলো থেকে বেছে নেওয়া হলো তাদের গোড়াটাকে, যা থাকলে কোনো আমল কবুল হয় না। তিনি বলেন, ইনাবার প্রাণ হলো ইখলাস, আর শিরক সব দিক দিয়েই তার বিপরীত। এভাবে পড়লে আয়াতের শেষটা শুরুর জবাব দেয়। শুরুতে আছে আল্লাহর দিকে ফেরা একটা মন। শেষে বলা হলো, সেই ফেরায় তাঁর সঙ্গে আর কাউকে ভাগ দেওয়া চলবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Warning Without a Name",
          "bn": "সতর্কবাণী, কারও নাম ছাড়া"
        },
        "p": [
          {
            "en": "What is the warning about? The Muyassar says where the sharing would be, and it is in worship: do not be among those who associate others with Allah in worship. Ma'arif al-Qur'an takes the clause as a call not to join people given over to shirk, and finds its reason in 30:30. The natural capacity to accept the truth was theirs too, and they did not make use of it. Al-Qurtubi, after tying the clause to sincerity, notes that he has already explained the point under an-Nisa', al-Kahf and other places. This article hears in it one question for each reader: whom is my worship for?",
            "bn": "সতর্কবাণীটা কী নিয়ে? শরিক করার কথাটা কোন জায়গায়, মুয়াসসার তা বলে দেয়: ইবাদতে। ইবাদতে আল্লাহর সঙ্গে যারা অন্যকে শরিক করে, তোমরা তাদের দলে থেকো না। মাআরিফুল কুরআনে কথাটা এসেছে এভাবে: শিরকে ডুবে থাকা লোকদের সঙ্গে যোগ দিয়ো না। কারণটা সে খুঁজে পায় ৩০:৩০-এ। সত্যকে গ্রহণ করার স্বাভাবিক যোগ্যতা তাদেরও ছিল, তারা তা কাজে লাগায়নি। কুরতুবী এ অংশকে ইখলাসের সঙ্গে জুড়ে দেওয়ার পর জানান, কথাটা তিনি আগেই নিসা, কাহফ ও আরও কিছু জায়গায় বুঝিয়ে এসেছেন। এই লেখা এখানে প্রত্যেক পাঠকের জন্য একটাই প্রশ্ন শোনে: আমার ইবাদত কার জন্য?"
          },
          {
            "en": "This needs saying plainly. The idolaters in view are those of that time, who worshipped others beside Allah. The verse names no group among Muslims, and it licenses nothing against any living person or community: no label for a relative who does not pray, no suspicion of a neighbour's faith, no harshness toward people of another religion. None of the commentaries read here attaches a saying of the Prophet ﷺ to these words, or an occasion on which they came down. What they offer is a way for readers to examine themselves.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এখানে যে মুশরিকদের কথা, তারা সেই সময়ের মানুষ, যারা আল্লাহর পাশাপাশি অন্যের ইবাদত করত। মুসলমানদের কোনো দলের নাম আয়াতটি নেয় না। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুর অনুমতিও দেয় না। নামায পড়েন না এমন আত্মীয়ের গায়ে ছাপ মারা নয়, প্রতিবেশীর ঈমান নিয়ে সন্দেহ নয়, অন্য ধর্মের মানুষের সঙ্গে রূঢ়তাও নয়। এখানে পড়া তাফসীরগুলোর কোনোটি এ কথাগুলোর সঙ্গে নবী ﷺ-এর কোনো হাদীস বা নাযিলের কোনো ঘটনা যুক্ত করেনি। সেগুলো থেকে পাঠক যা পান, তা নিজেকে যাচাই করার উপায়।"
          }
        ]
      },
      {
        "h": {
          "en": "For Someone Who Stopped Praying",
          "bn": "নামায ছেড়ে দিয়েছেন যিনি"
        },
        "p": [
          {
            "en": "This last section is the article's own reflection, not a commentator's, and it gives no ruling. Perhaps you read establish the prayer and felt a door closing, because it has been weeks, or years. Look at the order again. The verse does not begin with the prayer. It begins with munibin, people coming back, and that word has room for someone who has been away. Al-Baghawi's gloss was returning to Him with repentance. And the other sense, the turn that comes round, has room for someone who came back once already and slipped.",
            "bn": "শেষের এই অংশটুকু এই লেখার নিজের ভাবনা। এটা কোনো মুফাসসিরের কথা নয়, কোনো ফতোয়াও নয়। হয়তো নামায কায়েম করো কথাটা পড়ে আপনার মনে হলো, একটা দরজা বন্ধ হয়ে গেল। কারণ নামায ছুটেছে অনেক সপ্তাহ, হয়তো অনেক বছর। ক্রমটা আরেকবার দেখুন। আয়াত নামায দিয়ে শুরু হয়নি। শুরু হয়েছে মুনীবীন দিয়ে, যারা ফিরে আসছে। যে দূরে ছিল, এ শব্দে তারও জায়গা আছে। বাগাভীর ব্যাখ্যাও ছিল তওবা নিয়ে তাঁর কাছে ফেরা। আর পালা ঘুরে আসার যে অর্থ, তাতে জায়গা আছে তারও, যে একবার ফিরে এসে আবার পিছলে গেছে।"
          },
          {
            "en": "And the return is welcomed. In a general narration, not attached to this verse, the Prophet ﷺ said that Allah's joy at a servant's repentance is greater than that of a traveller who finds the lost mount that carried his food and water. It is in Sahih Muslim (2747), and the reflection on 42:25 gives it in full. So begin with what is near: wudu, and the next prayer when its time comes in. Then the prayer after it. What to do about those already missed is a question for a scholar you trust; let it not keep you from starting.",
            "bn": "আর ফিরে আসা মানুষকে সাদরে নেওয়া হয়। এ আয়াতের সঙ্গে যুক্ত নয়, এমন একটি সাধারণ হাদীসে নবী ﷺ জানিয়েছেন, বান্দার তওবায় আল্লাহর খুশি সেই মুসাফিরের খুশির চেয়েও বেশি, যে খাবার-পানিসহ হারিয়ে যাওয়া বাহন আবার খুঁজে পায়। হাদীসটি আছে সহীহ মুসলিমে (২৭৪৭), আর ৪২:২৫-এর লেখায় তা পুরোটা দেওয়া আছে। তাই শুরু করুন হাতের কাছের জিনিস দিয়ে: ওযু, আর ওয়াক্ত হলে সামনের নামাযটা। তারপর তার পরেরটা। যেগুলো ছুটে গেছে সেগুলো নিয়ে কী করবেন, তা আপনার আস্থাভাজন কোনো আলেমকে জিজ্ঞেস করে নিন। শুধু এ প্রশ্ন যেন আপনাকে শুরু করা থেকে আটকে না রাখে।"
          },
          {
            "en": "If the person who stopped is someone you love, the verse gives you no name to call them by. It gives you an order in which to hope: the heart first, then the limbs. A kind word, a place kept beside you in the row, a prayer for them when they are out of the room: these keep the way back easy. Turning a heart is not in your hands. What you can do is be someone they would not be ashamed to come back and stand beside.",
            "bn": "আর যিনি নামায ছেড়েছেন তিনি যদি আপনার প্রিয় কেউ হন, তাঁকে ডাকার মতো কোনো খারাপ নাম এ আয়াত আপনার হাতে দেয় না। দেয় আশা করার একটা ক্রম: আগে মন, তারপর হাত-পা। একটা নরম কথা, কাতারে নিজের পাশে একটু জায়গা রাখা, তাঁর আড়ালে তাঁর জন্য দোয়া করা, এতে ফেরার পথটা সহজ থাকে। কারও মন ফেরানো আপনার হাতে নেই। কিন্তু আপনি এমন মানুষ হতে পারেন, যাঁর পাশে এসে দাঁড়াতে তাঁর লজ্জা লাগবে না।"
          }
        ]
      }
    ]
  },
  "30:32": {
    "sections": [
      {
        "h": {
          "en": "Where the Warning Lands",
          "bn": "সতর্কবাণী যেখানে এসে পড়ে"
        },
        "p": [
          {
            "en": "Surah ar-Rum is Makkan, and the verses just before this one gather the believer toward one thing. Set your face to the religion as a ḥanīf, 30:30 says, the fiṭrah of Allah upon which He made people; that is the upright religion. Then 30:31 presses it home: turning to Him in repentance, fear Him, establish prayer, and do not be of those who associate partners with Allah. Our verse completes that last clause by naming what those people are, those who split their religion and became sects, every faction rejoicing in what it has.",
            "bn": "সূরা আর-রূম মক্কী, আর এর ঠিক আগের আয়াতগুলো মুমিনকে একটি জিনিসের দিকে টেনে আনে। ৩০:৩০ আয়াত বলছে, একনিষ্ঠভাবে দ্বীনের দিকে তোমার মুখ ফেরাও, এটাই আল্লাহর সেই ফিতরাত যার উপর তিনি মানুষকে সৃষ্টি করেছেন, এটাই সুপ্রতিষ্ঠিত দ্বীন। এরপর ৩০:৩১ আয়াত কথাটা আরও জোর দিয়ে বলে: তওবা করে তাঁর দিকে ফেরো, তাঁকে ভয় করো, নামাজ কায়েম করো, আর মুশরিকদের অন্তর্ভুক্ত হয়ো না। আমাদের আয়াত সেই শেষ কথাটাই পূর্ণ করে, এই মুশরিকরা কারা তা বলে দিয়ে: যারা নিজেদের দ্বীনকে ভেঙে ফেলেছে আর বিভিন্ন দলে ভাগ হয়ে গেছে, প্রত্যেক দল নিজেদের কাছে যা আছে তাই নিয়ে উল্লসিত।"
          },
          {
            "en": "The commentators note two ways to read the join. At-Tabari and al-Qurtubi report that al-Farrā' allowed do not be of those who associate partners to stand complete in itself, with of those who split their religion beginning a fresh, resumed sentence; it may also be read as attached to the words before it. An-Naḥḥās, quoted by al-Qurtubi, explains the connected reading grammatically as a substitution with the particle repeated. Either way the picture does not change. The passage warns against a people who fractured the one religion they had been given.",
            "bn": "সংযোগটা পড়ার দুটি পথ তাফসীরকারেরা উল্লেখ করেন। তাবারী আর কুরতুবী জানান, ফাররা মনে করতেন মুশরিকদের অন্তর্ভুক্ত হয়ো না কথাটা নিজেই সম্পূর্ণ হতে পারে, আর যারা নিজেদের দ্বীনকে ভেঙেছে কথাটা দিয়ে নতুন একটি বাক্য শুরু হতে পারে। আবার এটাকে আগের কথার সঙ্গে জুড়ে পড়াও চলে। কুরতুবীর উদ্ধৃত নাহ্হাস সংযুক্ত পাঠটিকে ব্যাকরণের দিক থেকে ব্যাখ্যা করেন, হরফ পুনরাবৃত্তি করে বদল হিসেবে। যেভাবেই পড়া হোক ছবিটা বদলায় না। আয়াত সেই মানুষদের বিরুদ্ধে সতর্ক করছে, যারা নিজেদের পাওয়া এক দ্বীনকে টুকরো করে ফেলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Split It or Leave It",
          "bn": "ভাঙা, নাকি ছেড়ে যাওয়া"
        },
        "p": [
          {
            "en": "The widely recited reading is farraqū dīnahum, they divided their religion. Ibn Kathir glosses it as baddalūhu wa-ghayyarūhu, they altered and changed it, believing in part of it and disbelieving in part. At-Tabari reads it the same way, those who exchanged their religion and went against it. On this reading the fault is a cutting up from inside. The religion was one whole, and they kept the pieces that suited them and discarded the rest, so that what they held was no longer the thing entire.",
            "bn": "বহুল পঠিত কিরাআত হলো ফার্রাকূ দীনাহুম, তারা নিজেদের দ্বীনকে ভাগ করে ফেলেছে। ইবন কাসীর এর অর্থ করেন বাদ্দালূহু ওয়া গাইয়ারূহু, তারা দ্বীনকে পাল্টে ফেলেছে, বদলে ফেলেছে, এর কিছু অংশে ঈমান এনেছে আর কিছু অংশ অস্বীকার করেছে। তাবারীও একইভাবে পড়েন, যারা নিজেদের দ্বীনকে বদলে ফেলেছে আর তার বিরোধিতা করেছে। এই পাঠে দোষটা ভেতর থেকে কেটে টুকরো করা। দ্বীন ছিল এক অখণ্ড জিনিস, তারা নিজেদের পছন্দের অংশটুকু রেখে বাকিটা ফেলে দিয়েছে, ফলে তাদের হাতে যা রইল তা আর গোটা জিনিসটি নয়।"
          },
          {
            "en": "A second reading is fāraqū dīnahum. Al-Qurtubi reports that Hamza and al-Kisā'ī recited it so, and that 'Ali ibn Abi Talib (RA) read it this way too; the sense is that they parted from the religion that must be followed, which is tawhid. Ibn Kathir carries the same reading and explains it as tarakūhu warā'a ẓuhūrihim, they left it behind their backs. Here the fault is not a cutting up but a walking away, an abandonment of the whole rather than a sorting of its parts.",
            "bn": "দ্বিতীয় একটি পাঠ হলো ফারাকূ দীনাহুম। কুরতুবী জানান, হামযা আর কিসাঈ এভাবে পড়েছেন, আর আলী ইবন আবী তালিব (রাঃ)-ও এভাবেই পড়তেন। এর অর্থ, যে দ্বীন অনুসরণ করা অবশ্যকর্তব্য তারা তা থেকে সরে গেছে, আর সেই দ্বীন হলো তাওহিদ। ইবন কাসীর একই পাঠ আনেন আর ব্যাখ্যা করেন তারাকূহু ওয়ারাআ যুহূরিহিম, তারা দ্বীনকে পিঠের পেছনে ফেলে রেখে গেছে। এখানে দোষটা কেটে টুকরো করা নয়, বরং হেঁটে চলে যাওয়া, অংশে অংশে বাছাই নয়, গোটাটাকেই ছেড়ে দেওয়া।"
          },
          {
            "en": "The two readings press on the same wound from two sides. farraqū puts the harm inside the religion, a unity chopped into portions; fāraqū puts it outside, a people who turned their backs on it. At-Tabari's own wording actually holds both motions together, they changed their religion and opposed it so they parted from it. Neither reading softens the charge. Whether the one religion is broken into pieces or dropped altogether, what Allah gave as a single whole has been lost, and the loss is what the verse condemns.",
            "bn": "দুটি পাঠ একই ক্ষতে দুই দিক থেকে চাপ দেয়। ফার্রাকূ ক্ষতিটাকে দ্বীনের ভেতরে রাখে, এক অখণ্ডকে অংশে অংশে কেটে ফেলা; ফারাকূ সেটাকে বাইরে রাখে, এমন এক দল যারা দ্বীনের দিকে পিঠ ফিরিয়েছে। তাবারীর নিজের ভাষাতেই দুটি গতি একসঙ্গে ধরা আছে, তারা দ্বীনকে বদলেছে আর তার বিরোধিতা করে তা থেকে সরে গেছে। কোনো পাঠই অভিযোগটাকে হালকা করে না। এক দ্বীনকে টুকরো করা হোক বা পুরোটাই ফেলে দেওয়া হোক, আল্লাহ যা এক অখণ্ড হিসেবে দিয়েছিলেন তা হারিয়ে গেছে, আর এই হারানোটাই আয়াতের নিন্দার বিষয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Who the Verse Names",
          "bn": "কাদের উদ্দেশে এই নিন্দা"
        },
        "p": [
          {
            "en": "On the first reading the ones meant are the idolaters, taken with the preceding do not be of those who associate partners. As-Sa'di draws it out plainly. The religion is one, sincere worship of Allah alone, and these idolaters broke it apart. Some of them worship idols and images, some the sun and the moon, some the saints and the righteous, and among them are Jews and there are Christians. Al-Muyassar and the abridged Ibn Kathir read the verse the same way, as a direct description of the idolaters it has just warned against.",
            "bn": "প্রথম পাঠে এখানে মুশরিকদের কথাই বলা হচ্ছে; আগের বাক্য 'মুশরিকদের অন্তর্ভুক্ত হয়ো না'-এর সঙ্গে মিলিয়ে পড়লে তা-ই দাঁড়ায়। সাদী কথাটা খোলাসা করে বলেন। দ্বীন তো এক, কেবল আল্লাহর জন্য একনিষ্ঠ ইবাদত, আর এই মুশরিকরা সেটাকে ভেঙে ফেলেছে। তাদের কেউ মূর্তি আর প্রতিমার পূজা করে, কেউ সূর্য আর চাঁদের, কেউ আউলিয়া আর নেককারদের, আর তাদের মধ্যে কেউ ইহুদি কেউ খ্রিস্টান। মুয়াসসার আর সংক্ষিপ্ত ইবন কাসীরও আয়াতটি একইভাবে পড়েন: একটু আগেই যে মুশরিকদের ব্যাপারে আয়াত সতর্ক করল, এ তাদেরই সরাসরি বর্ণনা।"
          },
          {
            "en": "A second reading names the People of the Book. At-Tabari reports from Qatada, and again from Ibn Zayd, that those who split their religion and became sects are the Jews and the Christians. Al-Baghawi says the same, they became differing factions, and they are the Jews and the Christians. Al-Qurtubi adds ar-Rabi' ibn Anas, with Qatada and Ma'mar, for this view. On this reading the verse looks back at the communities before Islam, who received one revelation and then fell into rival parties over it.",
            "bn": "দ্বিতীয় পাঠে এখানে আহলে কিতাবের কথা বলা হচ্ছে। তাবারী কাতাদা থেকে, আবার ইবন যায়দ থেকে বর্ণনা করেন যে, যারা নিজেদের দ্বীনকে ভেঙেছে আর দলে ভাগ হয়েছে তারা ইহুদি আর খ্রিস্টান। বাগাভীও একই কথা বলেন: তারা ভিন্ন ভিন্ন দলে পরিণত হয়েছে, আর তারা ইহুদি আর খ্রিস্টান। কুরতুবী এই মতের পক্ষে কাতাদা আর মামারের সঙ্গে রাবী ইবন আনাসের নামও যোগ করেন। এই পাঠে আয়াত ফিরে তাকায় ইসলামের আগের জাতিগুলোর দিকে, যারা একই ওহি পেয়েছিল, তারপর তা নিয়েই প্রতিদ্বন্দ্বী দলে ভাগ হয়ে গিয়েছিল।"
          },
          {
            "en": "A third reading turns the verse toward the people of the qibla. Al-Qurtubi reports that Abu Hurayra, 'A'isha and Abu Umama (RA) understood it of the people of the qibla, the people of desires and innovations. Al-Baghawi carries this as a second possibility, it is said they are the people of innovation of this community. The commentators thus range across a wide field, from idolaters plainly outside the faith to a caution aimed within it. The verse is reported here as the mufassirūn report it, as a span of readings, without settling which is meant.",
            "bn": "তৃতীয় পাঠ আয়াতটিকে আহলে কিবলার দিকে ফেরায়। কুরতুবী জানান, আবু হুরায়রা, আয়েশা আর আবু উমামা (রাঃ) এটিকে বুঝেছেন আহলে কিবলা সম্পর্কে, অর্থাৎ খেয়াল-খুশি আর বিদআতে লিপ্ত লোকদের সম্পর্কে। বাগাভী এটিকে দ্বিতীয় সম্ভাবনা হিসেবে আনেন: বলা হয়, তারা এই উম্মতের বিদআতপন্থী লোক। তাহলে তাফসীরকারদের মত অনেক দূর পর্যন্ত ছড়ানো: এক প্রান্তে দ্বীনের স্পষ্টত বাইরের মুশরিক, অন্য প্রান্তে দ্বীনের ভেতরের মানুষের জন্য সতর্কবাণী। মুফাসসিরগণ যেভাবে বর্ণনা করেছেন, আয়াতটি এখানে সেভাবেই রাখা হলো: কয়েকটি পাঠ পাশাপাশি, কোনটি উদ্দিষ্ট তার ফয়সালা না করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sects and Parties",
          "bn": "দল আর উপদল"
        },
        "p": [
          {
            "en": "The word shiyaʿan carries the picture. Ma'arif al-Qur'an explains that it is the plural of shīʿah, and a shīʿah is a group of people who follow a leader. Al-Qurtubi collects the other glosses, al-Kalbī reads shiyaʿan as firaq, factions, and Muqātil reads it as adyān, religions, so that each party ends up with something like a creed of its own. The one religion does not merely crack; it multiplies into rival bodies, each with a head to follow and a banner to gather under.",
            "bn": "শিয়াআন শব্দটিই ছবিটা বয়ে আনে। মাআরিফুল কুরআন ব্যাখ্যা করে, এটি শীআ-র বহুবচন, আর শীআ মানে কোনো নেতার অনুসরণকারী একদল মানুষ। কুরতুবী বাকি ব্যাখ্যাগুলো জড়ো করেন: কালবী শিয়াআন পড়েন ফিরাক অর্থে, অর্থাৎ দল, আর মুকাতিল পড়েন আদইয়ান অর্থে, অর্থাৎ ধর্ম; যেন শেষ পর্যন্ত প্রত্যেক দলের নিজের মতো একটা আলাদা মতবাদ দাঁড়িয়ে যায়। এক দ্বীন কেবল ফেটে যায় না, ভেঙে ভেঙে অনেকগুলো প্রতিদ্বন্দ্বী দল হয়ে যায়। প্রত্যেকটার আছে মেনে চলার একজন নেতা আর জড়ো হওয়ার একটা ঝান্ডা।"
          },
          {
            "en": "The commentators then describe how such parties behave. As-Sa'di writes that each faction of shirk banded together and grew fanatical in defending the falsehood it held and in fighting everyone outside it. Al-Muyassar puts it the same way, they became groups and parties, partisans for their chiefs and their factions and their opinions, each helping the other along upon falsehood. Ma'arif traces the start of it, once people left the one faith for the private views of their leaders, and views differ from person to person, the groups could only multiply.",
            "bn": "এরপর তাফসীরকারেরা বর্ণনা করেন এমন দলগুলো কীভাবে চলে। সাদী লেখেন, শিরকের প্রত্যেক দল একজোট হয়ে নিজেদের ধরে রাখা বাতিলের পক্ষে গোঁড়া হয়ে ওঠে আর বাইরের সবার সঙ্গে লড়াই করে। মুয়াসসার একইভাবে বলেন, তারা দল আর উপদলে পরিণত হয়, নিজেদের নেতা আর দল আর মতের পক্ষে পক্ষপাতী হয়, একে অন্যকে বাতিলের উপর সাহায্য করে। মাআরিফ এর শুরুটা ধরিয়ে দেয়, মানুষ যখন এক দ্বীন ছেড়ে নেতাদের ব্যক্তিগত মতের দিকে গেল, আর মত তো একেকজনের একেক রকম, তখন দল বেড়ে যাওয়া ছাড়া উপায় রইল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Glad in Its Corner",
          "bn": "নিজের কোণ নিয়ে খুশি"
        },
        "p": [
          {
            "en": "Then the closing clause, every faction rejoicing in what it has. Al-Qurtubi reads fariḥūn as masrūrūn muʿjabūn, delighted and self-impressed, and gives the reason, because they never made the truth clear to themselves, though clarifying it was a duty laid on them. At-Tabari sharpens it, each party rejoices in the school it clings to, reckoning that the right is with them and with no one else. The gladness is not innocent pleasure in the truth; it is satisfaction in a portion, mistaken for the whole.",
            "bn": "তারপর শেষ কথাটা: প্রত্যেক দল নিজেদের কাছে যা আছে তাই নিয়ে উল্লসিত। কুরতুবী ফারিহূন পড়েন মাসরূরূন মুজাবূন অর্থে, আনন্দিত আর আত্মমুগ্ধ। কারণটাও তিনি বলেন: তারা কখনো সত্যকে নিজেদের কাছে স্পষ্ট করেনি, অথচ তা স্পষ্ট করা তাদের উপর কর্তব্য ছিল। তাবারী কথাটা আরও ধারালো করেন: প্রত্যেক দল নিজের আঁকড়ে ধরা মতবাদ নিয়ে উল্লসিত, ভাবে সঠিকটা কেবল তাদের কাছেই, আর কারও কাছে নয়। এ খুশি সত্য পাওয়ার নির্মল আনন্দ নয়। এ হলো একটা টুকরো হাতে পেয়ে তৃপ্তি, যে টুকরোকে তারা গোটা জিনিস ভেবে বসেছে।"
          },
          {
            "en": "As-Sa'di and Ma'arif both locate the disease in this self-satisfaction. Each party judges itself to be upon the truth and the others upon falsehood; Ma'arif adds that the Shaytan made every group believe it alone walked the right path. The verse does not merely record that the splitting happened. It names the smugness as the sickness, because the gladness is what seals the person in. A party content with its corner feels no need to look again, and so the very contentment keeps it from the whole it has lost.",
            "bn": "সাদী আর মাআরিফ দুজনেই রোগটা খুঁজে পান এই আত্মতুষ্টিতে। প্রত্যেক দল নিজেকে সত্যের উপর আর বাকিদের বাতিলের উপর বলে রায় দেয়; মাআরিফ যোগ করে, শয়তান প্রত্যেক দলকে বিশ্বাস করিয়েছে যে কেবল সে-ই সঠিক পথে চলছে। আয়াত শুধু এটুকু জানায় না যে ভাগ হওয়ার ঘটনাটা ঘটেছে। এটি আত্মতৃপ্তিকেই রোগ বলে নাম দেয়, কারণ এই আনন্দই মানুষকে ভেতরে আটকে ফেলে। নিজের কোণ নিয়ে সন্তুষ্ট দল আর নতুন করে তাকানোর দরকার বোধ করে না, ফলে এই তৃপ্তিই তাকে হারানো গোটা জিনিসটি থেকে দূরে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Narration on Splitting",
          "bn": "ভাগ হওয়া নিয়ে এক হাদিস"
        },
        "p": [
          {
            "en": "At-Tirmidhi records a narration (2641) from 'Abdullah ibn 'Amr (RA) that is often read beside this verse. Its subject is division in this Ummah after the division of the children of Isra'il. At-Tirmidhi graded it mufassar, well-explained, ḥasan gharīb, and says he knows it in this form only by this route. That grading is reported here as he gave it, not raised above it. For the same reason the narration is mentioned here and not quoted, and nothing in this article is built on it. The verse and what the commentators say of it stand without it.",
            "bn": "তিরমিযী আবদুল্লাহ ইবন আমর (রাঃ) থেকে একটি বর্ণনা (২৬৪১) এনেছেন, যা প্রায়ই এ আয়াতের পাশে পড়া হয়। তার বিষয় বনী ইসরাঈলের ভাগ হওয়ার পর এই উম্মতের ভেতরেও ভাগ হওয়া। তিরমিযী একে বলেছেন মুফাসসার, অর্থাৎ সুব্যাখ্যাত, হাসান গারীব, আর জানিয়েছেন, এভাবে তিনি এটি কেবল এই সূত্রেই জানেন। সেই মান এখানে তিনি যেমন দিয়েছেন তেমনই ধরা হলো, তার উপরে তোলা হলো না। একই কারণে বর্ণনাটি এখানে শুধু উল্লেখ করা হলো, উদ্ধৃত নয়, আর এ প্রবন্ধের কোনো কথা তার উপর দাঁড় করানো হয়নি। আয়াত আর তাফসীরকারদের কথা এটি ছাড়াই দাঁড়িয়ে থাকে।"
          },
          {
            "en": "What Ibn Kathir himself says under this verse gives the reader enough to hold. The people who keep to the truth, in his description, are those who hold fast to the Book of Allah and the Sunnah of His Messenger ﷺ, and to what the first generation of Companions and their successors were upon. That is a description, not a roster. It hands the reader a standard to measure himself against. It does not hand him a licence to count other people into the Fire, and nothing in the verse gives him one.",
            "bn": "এ আয়াতে ইবন কাসীর নিজে যা বলেন, পাঠকের ধরে রাখার জন্য তা-ই যথেষ্ট। তাঁর বর্ণনায় সত্যের উপর থাকা মানুষ তারা, যারা আল্লাহর কিতাব আর তাঁর রাসূল ﷺ-এর সুন্নাহ আঁকড়ে থাকে, আর ধরে থাকে সেই পথ, যার উপর ছিলেন সাহাবী ও তাবিয়ীদের প্রথম প্রজন্ম। এটা একটা বৈশিষ্ট্যের বর্ণনা, নামের তালিকা নয়। এটি পাঠকের হাতে একটা মাপকাঠি তুলে দেয়, যা দিয়ে সে নিজেকে মাপবে। অন্যদের গুনে গুনে জাহান্নামে পাঠানোর অনুমতি তাতে নেই, আয়াতেও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Mirror for the Believers",
          "bn": "মুমিনদের জন্য আয়না"
        },
        "p": [
          {
            "en": "As-Sa'di does not let the verse rest on other communities. In this, he writes, is a warning to the Muslims against their own scattering and splitting into factions, each party fanatical for the mixture of truth and falsehood it holds, so that by their division they come to resemble the very idolaters the passage warned against. His reason is the one the whole surah has been building. The religion is one, the Messenger is one, the God is one, and a single faith does not belong to rival parties that each take it as a possession.",
            "bn": "সাদী আয়াতটিকে কেবল অন্য জাতির উপর ছেড়ে রাখেন না। তিনি লেখেন, এতে মুসলমানদের জন্য সতর্কবাণী আছে: তারা যেন নিজেরা ছত্রভঙ্গ হয়ে দলে দলে ভাগ না হয়, যেখানে প্রত্যেক দল নিজের হাতের হক-বাতিলের মিশ্রণ নিয়ে গোঁড়ামি করে। নইলে এই ভাগাভাগির কারণে তারা সেই মুশরিকদেরই মতো হয়ে যাবে, যাদের ব্যাপারে আয়াত সতর্ক করেছিল। তাঁর যুক্তি সেটাই, যা গোটা সূরা ধরে গড়ে উঠছিল। দ্বীন তো একটাই, রাসূল একজনই, ইলাহ একজনই, আর এক ঈমান প্রতিদ্বন্দ্বী দলের সম্পত্তি নয় যে যার যার ভাগটুকু নিজের করে নেবে।"
          },
          {
            "en": "He then weighs what the quarrelling throws away. Most religious matters, as-Sa'di notes, are agreed upon among the scholars and the imams, and the brotherhood of faith is a bond Allah Himself has tied in the firmest knot. Why then let all of that be cancelled, and division built instead upon hidden questions or branch disagreements, by which some declare others astray? He calls this among the greatest of Shaytan's provocations against the Muslims, and he calls working to gather their word and heal the discord among the best of striving in the path of Allah.",
            "bn": "এরপর তিনি ওজন করে দেখান এই ঝগড়া কী ফেলে দিচ্ছে। সাদী বলেন, দ্বীনের অধিকাংশ বিষয়েই আলিম আর ইমামদের মধ্যে ইজমা আছে, আর ঈমানের ভ্রাতৃত্ব এমন এক বাঁধন যা আল্লাহ নিজেই সবচেয়ে মজবুত গিঁটে বেঁধে দিয়েছেন। তাহলে কেন এসবকে বাতিল করে দিয়ে গুপ্ত কিছু প্রশ্ন বা শাখাগত মতভেদের উপর ভাগাভাগি দাঁড় করানো হবে, যা দিয়ে একদল আরেক দলকে পথভ্রষ্ট বলে ঘোষণা করে? তিনি একে মুসলমানদের বিরুদ্ধে শয়তানের সবচেয়ে বড় উসকানিগুলোর একটি বলেন, আর তাদের ঐক্য গড়া আর বিভেদ মেটানোর চেষ্টাকে বলেন আল্লাহর পথে শ্রেষ্ঠ জিহাদগুলোর একটি।"
          }
        ]
      },
      {
        "h": {
          "en": "No Warrant to Excommunicate",
          "bn": "তাকফিরের কোনো অনুমতি নেই"
        },
        "p": [
          {
            "en": "This has to be said plainly. The verse condemns an act, the splitting of the one religion into factions and the self-satisfied partisanship that follows from it. The commentators treat that act in the abstract, the disease of tafriqa and smug party-feeling, and they do not place it in any reader's hand as a weapon. The verse names no living group, no living sect, school or community. It speaks only of what it names, and it licenses nothing against any living person or community whatever.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত একটি কাজের নিন্দা করে, এক দ্বীনকে দলে ভেঙে ফেলা আর তার পেছনে পেছনে আসা আত্মতুষ্ট দলবাজি। তাফসীরকারেরা সেই কাজটিকে বিমূর্তভাবে ধরেন, তাফরিকা আর আত্মতৃপ্ত দলপ্রীতির রোগ হিসেবে, আর কোনো পাঠকের হাতে এটিকে অস্ত্র হিসেবে তুলে দেন না। আয়াত কোনো জীবিত দল, কোনো জীবিত ফিরকা, মাযহাব বা সম্প্রদায়ের নাম নেয় না। আয়াত যা বর্ণনা করে তা-ই বর্ণনা করছে, আর কোনো জীবিত ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না।"
          },
          {
            "en": "Turned into a tool of takfir, the verse would become the very thing it warns against, one faction rejoicing that it alone is saved and the rest are in the Fire. That is the smugness the clause condemns, now wearing the clause as its banner. The honest use is the mirror as-Sa'di holds up. Read the verse first against your own gladness, whether your joy rests in Allah's religion or in the winning of your side, and let it move you to mend the division among the believers rather than to widen it.",
            "bn": "তাকফিরের হাতিয়ার বানিয়ে ফেললে আয়াত সেই জিনিসই হয়ে দাঁড়ায় যার বিরুদ্ধে সে সতর্ক করছে, একটি দল উল্লসিত যে কেবল সে-ই নাজাত পেয়েছে আর বাকি সবাই জাহান্নামে। এটাই তো সেই আত্মতৃপ্তি যার নিন্দা আয়াতটি করছে, এখন সেই আয়াতকেই নিজের ঝান্ডা বানিয়ে নিয়েছে। সৎ ব্যবহারটা হলো সাদীর তুলে ধরা সেই আয়না। আয়াতটি আগে নিজের আনন্দের বিরুদ্ধে পড়ুন, আপনার খুশি কি আল্লাহর দ্বীনে, নাকি নিজের দলের জয়ে, আর এটি আপনাকে মুমিনদের মধ্যকার বিভেদ চওড়া করার দিকে নয়, মেটানোর দিকে নিয়ে যাক।"
          }
        ]
      }
    ]
  },
  "30:34": {
    "sections": [
      {
        "h": {
          "en": "When the Danger Lifts",
          "bn": "বিপদ যখন কেটে যায়"
        },
        "p": [
          {
            "en": "Six Arabic words close a sentence that began in 30:33. When harm touches people, that verse says, they call on their Lord, munibina ilayhi, turning back to Him. Then when He lets them taste mercy from Him, at once a party of them associate others with their Lord. Li-yakfuru bima ataynahum: so that they deny what We gave them. Fa-tamatta'u fa-sawfa ta'lamun: so enjoy yourselves, for you will come to know. The verse opens no new scene. It names what the scene before it amounted to, and then it speaks.",
            "bn": "ছয়টি আরবি শব্দ এমন এক বাক্যের শেষ টানে, যার শুরু ৩০:৩৩ আয়াতে। সে আয়াত বলে, মানুষকে যখন দুঃখ-কষ্ট ছোঁয়, তারা রবকে ডাকে মুনীবীনা ইলাইহি, তাঁর দিকে ফিরে এসে। তারপর তিনি যখন নিজের পক্ষ থেকে রহমতের স্বাদ দেন, অমনি তাদের একদল রবের সঙ্গে শরিক করে বসে। লিয়াকফুরূ বিমা আতাইনাহুম: যাতে তারা অস্বীকার করে যা আমি তাদের দিয়েছি। ফাতামাত্তাঊ ফাসাওফা তা'লামূন: তাহলে ভোগ করে নাও, শীঘ্রই জানবে। আয়াতটি নতুন কোনো দৃশ্য খোলে না। আগের দৃশ্যটা আসলে কী ছিল, তার নাম বলে দেয়, তারপর সরাসরি কথা বলে।"
          },
          {
            "en": "The passage around it has been calling people back to the upright religion: in 30:31 the same word, munibina ilayhi, describes those who are told to turn to Him, fear Him, pray and not be among those who associate partners. In 30:33 that turning appears in people who will not keep it, a posture held only as long as the danger lasts. Ibn Kathir's abridged English heads the passage as man swaying between tawhid and shirk according to his circumstances: in straits he calls on Allah alone, and when ease comes some associate others with Him.",
            "bn": "চারপাশের আয়াতগুলো মানুষকে সরল দ্বীনের দিকে ডেকে আনছে। ৩০:৩১ আয়াতে ঠিক এই শব্দ, মুনীবীনা ইলাইহি, এসেছে তাদের বেলায়, যাদের বলা হচ্ছে তাঁর দিকে ফেরো, তাঁকে ভয় করো, নামাজ কায়েম করো, মুশরিকদের দলে যেয়ো না। ৩০:৩৩ আয়াতে সেই ফিরে আসাই দেখা যায় এমন লোকদের মধ্যে, যারা তা ধরে রাখবে না। বিপদ যতক্ষণ, ভঙ্গিটাও ততক্ষণ। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এ অংশের শিরোনাম দেয়: অবস্থা বদলের সঙ্গে মানুষের তাওহীদ আর শিরকের মাঝে দোল খাওয়া। সংকটে সে একা আল্লাহকে ডাকে, আর সুদিন এলে কেউ কেউ তাঁর সঙ্গে অন্যদের শরিক করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Purpose, Outcome or Command",
          "bn": "উদ্দেশ্য, পরিণাম, না আদেশ"
        },
        "p": [
          {
            "en": "Much turns on the lam of li-yakfuru. Ibn Kathir reports the division plainly: it is the lam of outcome, lam al-'aqiba, according to some, and the lam of cause, lam at-ta'lil, according to others. On the first reading the clause names where their conduct ends up rather than what they meant by it: associating partners after the rescue comes to denial of the favour. On the second it states a purpose. Ibn Kathir does not leave that reading bare. It is a cause, he adds, but a cause given for Allah's allotting that to them.",
            "bn": "লিয়াকফুরূ শব্দের লাম বা 'ল' অক্ষরটির উপর অনেক কিছু নির্ভর করে। ইবন কাসীর মতভেদটা সোজাসুজি জানিয়ে দেন। কারও মতে এটি লামুল আকিবা, পরিণামের লাম। অন্যদের মতে লামুত তা'লীল, কারণ বোঝানোর লাম। প্রথম পাঠে বাক্যটি বলে তাদের আচরণ শেষ পর্যন্ত কোথায় গিয়ে দাঁড়ায়, তারা কী মতলবে করেছিল তা নয়। উদ্ধার পাওয়ার পর শরিক করা মানেই অনুগ্রহ অস্বীকার করা। দ্বিতীয় পাঠে বাক্যটি উদ্দেশ্য জানায়। ইবন কাসীর এ পাঠকে খালি রেখে দেন না। তিনি যোগ করেন, এটি কারণই বটে, তবে আল্লাহ তাদের জন্য যা নির্ধারণ করে দিয়েছেন, সেই নির্ধারণের কারণ।"
          },
          {
            "en": "Al-Qurtubi records two views, each introduced with qila, it is said. One is that it is lam kay, the lam of purpose, meaning so that. The other is that it is lam al-amr, the lam of command, carrying the sense of threat: let them deny. He supports it with 18:29, fa-man sha'a fal-yu'min wa-man sha'a fal-yakfur, so whoever wills, let him believe, and whoever wills, let him disbelieve. Read this way, the clause is not an explanation of what came before. It already belongs to the warning that follows it.",
            "bn": "কুরতুবী দুটি মত উল্লেখ করেন, দুটিই কীলা, অর্থাৎ 'বলা হয়েছে' দিয়ে শুরু। একটি মত হলো এটি লামে কাই, উদ্দেশ্যের লাম, যার মানে 'যাতে'। অন্য মত হলো এটি লামুল আমর, আদেশের লাম, যার ভেতরে হুমকির সুর আছে: তবে তারা অস্বীকার করুক। এর সমর্থনে তিনি আনেন ১৮:২৯ আয়াত: ফামান শাআ ফালইউ'মিন ওয়ামান শাআ ফালইয়াকফুর, যার ইচ্ছা ঈমান আনুক, যার ইচ্ছা কুফরি করুক। এভাবে পড়লে বাক্যটি আগের কথার ব্যাখ্যা থাকে না। পরের সতর্কবাণীরই অংশ হয়ে যায়।"
          },
          {
            "en": "At-Tabari opens by saying that Allah speaks here as one threatening, mutawa''idan, these associators who, once the harm is lifted from them, disbelieve in Him. He then glosses the clause with kay: idha hum bi-rabbihim yushrikun, kay yakfuru, at once they associate partners with their Lord, so that they deny. He does not stop to argue over the particle. The difference stands as the commentators left it, purpose, outcome or command, and on every reading the clause lands on the same act: the denial of a favour just received.",
            "bn": "তাবারী শুরুতেই বলেন, আল্লাহ এখানে কথা বলছেন মুতাওয়াইদান, হুমকি দিয়ে, সেই মুশরিকদের উদ্দেশে, যাদের থেকে কষ্ট সরিয়ে নিলে তারা তাঁর সঙ্গে কুফরি করে। তারপর তিনি বাক্যটির অর্থ বোঝান 'কাই' দিয়ে: ইযা হুম বিরাব্বিহিম ইউশরিকূন, কাই ইয়াকফুরূ। অমনি তারা রবের সঙ্গে শরিক করে, যাতে অস্বীকার করে। অক্ষরটি নিয়ে তিনি তর্কে যান না। মতভেদটা তাফসীরকারেরা যেভাবে রেখে গেছেন সেভাবেই থাকুক: উদ্দেশ্য, পরিণাম, নাকি আদেশ। যে পাঠই নিন, বাক্যটি গিয়ে থামে একই কাজে, সদ্য পাওয়া অনুগ্রহ অস্বীকার করায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Relief Named as a Gift",
          "bn": "স্বস্তির নাম দান"
        },
        "p": [
          {
            "en": "Bima ataynahum, what We gave them, is defined by the commentators from the verse before. At-Tabari spells it out in Allah's own voice: the favour I bestowed on them by lifting from them the harm they were in, and giving them in its place ease, fertile land and good health. That ease and plenty, he says, is what is meant by what We gave them. The Muyassar names the removal of harm and the passing of hardship, and as-Sa'di says Allah rescued them, saved them from distress and took the burden from them.",
            "bn": "বিমা আতাইনাহুম, আমি তাদের যা দিয়েছি। কী দেওয়া হয়েছিল, তাফসীরকারেরা তা খুঁজে নেন আগের আয়াত থেকে। তাবারী আল্লাহর নিজের ভাষায় তা খুলে বলেন: যে কষ্টে তারা ছিল তা সরিয়ে দিয়ে, তার বদলে সচ্ছলতা, উর্বর জমি আর সুস্থতা দিয়ে আমি তাদের উপর যে অনুগ্রহ করেছি। তাঁর কথায়, এই সচ্ছলতা আর প্রাচুর্যই 'আমি যা দিয়েছি' কথাটির অর্থ। মুয়াসসার বলে কষ্ট দূর হওয়া আর সংকট কেটে যাওয়ার কথা। সা'দী বলেন, আল্লাহ তাদের রক্ষা করেছেন, বিপদ থেকে উদ্ধার করেছেন, কষ্টের বোঝা নামিয়ে দিয়েছেন।"
          },
          {
            "en": "So the kufr in li-yakfuru is first a denial of that gift. At-Tabari glosses it as yajhadu an-ni'mah, that they deny the favour, and Ibn Kathir's abridged English renders the clause, so as to be ungrateful for the graces which We have bestowed on them. The two glosses meet in the scene itself. To credit the rescue to anyone besides the Rescuer is to withhold thanks from Him and to deny who He is in the same act. The verse does not separate the ingratitude from the shirk; it treats them as one turning away.",
            "bn": "তাই লিয়াকফুরূ-র কুফর প্রথমত সেই দান অস্বীকার করা। তাবারী এর অর্থ করেন ইয়াজহাদুন নি'মাহ, অর্থাৎ তারা অনুগ্রহকে অস্বীকার করে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বাক্যটির অনুবাদ করে এভাবে: যাতে আমার দেওয়া অনুগ্রহের প্রতি তারা অকৃতজ্ঞ হয়। দৃশ্যটার ভেতরেই দুই ব্যাখ্যা মিলে যায়। যিনি উদ্ধার করলেন, তাঁকে বাদ দিয়ে অন্য কাউকে কৃতিত্ব দেওয়া মানে একই সঙ্গে তাঁর শুকরিয়া আটকে রাখা আর তিনি কে, তা অস্বীকার করা। আয়াতটি অকৃতজ্ঞতা আর শিরককে আলাদা করে না। দুটোকে একই মুখ ফিরিয়ে নেওয়া হিসেবে দেখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Turning to Face Them",
          "bn": "এবার মুখোমুখি কথা"
        },
        "p": [
          {
            "en": "Li-yakfuru speaks of them in the third person; fa-tamatta'u turns and addresses them. Al-Qurtubi names the move: on the script of the mushaf, he says, it is address following a report about the absent, as though to say, enjoy yourselves, you who do this. Al-Baghawi describes the same turn: then He addressed those who had done this with an address of threat. The listener who has just watched the scene from outside, as a report about others, finds the speaker now looking straight at the people in it.",
            "bn": "লিয়াকফুরূ তাদের কথা বলে এমনভাবে, যেন তারা সামনে নেই। ফাতামাত্তাঊ ঘুরে সরাসরি তাদের সম্বোধন করে। কুরতুবী এই বাঁকটার নাম দেন। তিনি বলেন, মুসহাফের লিখিত রূপ অনুযায়ী এটা অনুপস্থিতের খবর দেওয়ার পর সরাসরি সম্বোধন, যেন বলা হচ্ছে: এ কাজ যারা করছ, ভোগ করে নাও। বাগাভীও একই মোড়ের কথা বলেন: তারপর যারা এমন করেছে, তাদের তিনি হুমকির সুরে সম্বোধন করলেন। শ্রোতা এতক্ষণ দৃশ্যটা দেখছিল বাইরে থেকে, অন্যদের খবর হিসেবে। এবার দেখে, বক্তা সোজা তাকিয়ে আছেন দৃশ্যের মানুষগুলোর দিকে।"
          },
          {
            "en": "Both al-Qurtubi and at-Tabari record readings that keep the third person. Al-Qurtubi reports that the mushaf of 'Abdullah has wa-l-yatamatta'u, and let them enjoy, which he explains as: We enabled them in that so that they might enjoy, a report about the absent like li-yakfuru itself. At-Tabari reports that some read fa-sawfa ya'lamun, they will come to know, with the letter ya. On that reading the sense runs: so that they deny what We gave them; they have had their enjoyment, as a statement of fact; and they will come to know.",
            "bn": "কুরতুবী ও তাবারী দুজনেই এমন পাঠের কথা জানান, যেখানে শেষ পর্যন্ত তাদের কথা বলা হয় অনুপস্থিতের মতো করে। কুরতুবী বলেন, আবদুল্লাহর মুসহাফে আছে ওয়ালইয়াতামাত্তাঊ, আর তারা যেন ভোগ করে। তাঁর ব্যাখ্যা: আমি তাদের সে সুযোগ দিয়েছি যাতে তারা ভোগ করে। লিয়াকফুরূ-র মতো এটাও অনুপস্থিতের খবর। তাবারী জানান, কেউ কেউ ইয়া অক্ষর দিয়ে পড়েছেন ফাসাওফা ইয়া'লামূন, তারা জানতে পারবে। সে পাঠে অর্থ দাঁড়ায়: যাতে তারা আমার দেওয়া জিনিস অস্বীকার করে। তারা তো ভোগ করেই নিয়েছে, এটা খবর হিসেবে। আর শীঘ্রই তারা জানতে পারবে।"
          },
          {
            "en": "The Qur'an itself carries both shapes. The same six words close 16:55, after 16:54 describes harm removed and a party associating partners with their Lord. And after 29:65 shows people at sea calling on Allah sincerely and then associating others once He brings them safe to land, 29:66 reads li-yakfuru bima ataynahum wa-li-yatamatta'u fa-sawfa ya'lamun: so that they deny what We gave them, and so that they enjoy themselves; they will come to know. There the third person runs to the end. Here the speech turns, and the turning is itself part of the warning.",
            "bn": "কুরআনেই দুই রূপ পাওয়া যায়। হুবহু এই ছয়টি শব্দ আছে ১৬:৫৫ আয়াতের শেষে, যার আগে ১৬:৫৪ আয়াত বলে কষ্ট দূর হওয়ার পর একদলের রবের সঙ্গে শরিক করার কথা। আর ২৯:৬৫ আয়াতে মানুষ সাগরে খাঁটি মনে আল্লাহকে ডাকে, তিনি নিরাপদে ডাঙায় পৌঁছে দিলে শরিক করে বসে। তার পরে ২৯:৬৬ আয়াত: লিয়াকফুরূ বিমা আতাইনাহুম ওয়ালিয়াতামাত্তাঊ ফাসাওফা ইয়া'লামূন। যাতে তারা আমার দেওয়া জিনিস অস্বীকার করে আর ভোগ করে নেয়, শীঘ্রই তারা জানবে। সেখানে শেষ পর্যন্ত কথা চলে অনুপস্থিতদের নিয়ে। এখানে কথা ঘুরে যায়, আর সেই ঘুরে যাওয়াটাই সতর্কবাণীর অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "An Imperative That Grants Nothing",
          "bn": "যে আদেশে কিছুই দেওয়া হয় না"
        },
        "p": [
          {
            "en": "Fa-tamatta'u has the form of a command, and none of the commentators read for this verse takes it as an order to be obeyed. Al-Qurtubi calls fa-tamatta'u fa-sawfa ta'lamun tahdid wa-wa'id, a threat and a promise of punishment. Al-Baghawi calls the address khitab tahdid, speech of threat. At-Tabari, as already seen, frames the whole verse as Allah speaking mutawa''idan, in threat. The imperative grants no new permission. It describes what they are already doing, gives it back to them as a command, and fastens a consequence to it.",
            "bn": "ফাতামাত্তাঊ দেখতে আদেশ, কিন্তু এ আয়াতের যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটিই একে মানার মতো আদেশ হিসেবে পড়ে না। কুরতুবী ফাতামাত্তাঊ ফাসাওফা তা'লামূন অংশটিকে বলেন তাহদীদ ওয়া ওয়াঈদ, হুমকি আর শাস্তির ঘোষণা। বাগাভী এই সম্বোধনকে বলেন খিতাবু তাহদীদ, হুমকির ভাষা। আর তাবারী তো শুরুতেই পুরো আয়াতটিকে দেখেছেন আল্লাহর হুমকি হিসেবে। এই আদেশ নতুন কোনো অনুমতি দেয় না। তারা যা করেই যাচ্ছে, সেটাকেই আদেশের রূপে তাদের হাতে ফিরিয়ে দেয়, আর তার সঙ্গে বেঁধে দেয় পরিণাম।"
          },
          {
            "en": "What are they told to enjoy? At-Tabari: enjoy, O people, what We gave you of ease and plenty in this world. The Muyassar addresses them directly, O associators, enjoy the ease and plenty in this world. The enjoyment is the very relief that 30:33 called mercy, the same gift that was denied. Both glosses add fi hadhihi ad-dunya, in this world, and the phrase marks a horizon. Nothing in the verse says the gift will be withdrawn at once. What it says is that the gift is held for a time, and that the time is not the end.",
            "bn": "কী ভোগ করতে বলা হচ্ছে? তাবারী বলেন: হে লোকেরা, দুনিয়ায় তোমাদের যে সচ্ছলতা আর প্রাচুর্য দিয়েছি, তা ভোগ করে নাও। মুয়াসসার সরাসরি সম্বোধন করে: হে মুশরিকেরা, এই দুনিয়ার সচ্ছলতা আর প্রাচুর্য ভোগ করো। যে ভোগের কথা হচ্ছে, তা সেই স্বস্তিই, ৩০:৩৩ আয়াত যাকে রহমত বলেছে, আর যে দান তারা অস্বীকার করেছে। দুটি ব্যাখ্যাতেই আছে ফী হাযিহিদ দুনইয়া, এই দুনিয়ায়। কথাটা একটা সীমারেখা টেনে দেয়। দান যে এখনই কেড়ে নেওয়া হবে, আয়াত তা বলে না। বলে, দানটা কিছুকালের জন্য হাতে, আর সেই কাল শেষ কথা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Knowing Kept for Later",
          "bn": "যে জানা পরের জন্য তোলা"
        },
        "p": [
          {
            "en": "Fa-sawfa ta'lamun leaves its object unsaid, and the commentators supply it from the Hereafter. At-Tabari: you will come to know, when you come before your Lord, what you meet of His punishment and the greatness of His penalty for your kufr of Him in the world. Al-Baghawi: you will know your state in the Hereafter. The Muyassar: you will know the punishment and penalty you will meet. Sawfa looks ahead. The enjoyment is now and the knowing is later, and the verse does not say how much later.",
            "bn": "ফাসাওফা তা'লামূন বলে না কী জানবে। তাফসীরকারেরা সে ফাঁকটা পূরণ করেন আখিরাত দিয়ে। তাবারী বলেন: রবের কাছে যখন হাজির হবে, তখন জানবে দুনিয়ায় তাঁর সঙ্গে কুফরির জন্য কী শাস্তি আর কত বড় সাজা তোমাদের সামনে আসে। বাগাভী বলেন: আখিরাতে তোমাদের অবস্থা কী হবে, তা জানবে। মুয়াসসার বলে: কোন আজাব আর শাস্তির মুখোমুখি হবে, তা জানবে। সাওফা শব্দটি সামনের দিকে তাকায়। ভোগ এখন, জানা পরে। কত পরে, আয়াত তা বলে না।"
          },
          {
            "en": "Ibn Kathir calls the clause a threat and quotes an earlier voice, named only as qala ba'duhum, one of them said: by Allah, if the watchman of a lane threatened me I would be afraid of him, so what of this, when the One threatening is He who says to a thing, Be, and it is. The remark measures a warning by the one who gives it. A sentence that sounds mild, almost casual, enjoy yourselves, you will come to know, carries the whole weight of whoever speaks it, and here the Speaker is the One who had just lifted the harm.",
            "bn": "ইবন কাসীর এ অংশকে হুমকি বলেন, আর আগের এক অজ্ঞাতনামা ব্যক্তির কথা আনেন, শুধু কালা বা'দুহুম, তাদের একজন বলেছেন, এটুকু বলে: আল্লাহর কসম, গলির এক পাহারাদারও যদি আমাকে হুমকি দিত, আমি ভয় পেতাম। তাহলে এখানে কী অবস্থা, যখন হুমকিদাতা তিনি, যিনি কোনো কিছুকে বলেন 'হও', আর তা হয়ে যায়। কথাটা সতর্কবাণী মাপে তার বক্তাকে দিয়ে। ভোগ করে নাও, শীঘ্রই জানবে, শুনতে নরম, প্রায় হালকা। কিন্তু বাক্যটি বহন করে বক্তার পুরো ভার। আর এখানে বক্তা সেই সত্তা, যিনি এইমাত্র কষ্ট সরিয়ে দিয়েছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Words Address",
          "bn": "কথাগুলো কাদের উদ্দেশে"
        },
        "p": [
          {
            "en": "The next verse presses the point with a question, and Ibn Kathir moves straight on to it: Allah now rebukes the associators for what they invented in worshipping idols with no evidence, argument or proof. Or have We sent down to them an authority that speaks of what they associate with Him? His abridged English calls it a rhetorical question meant to denounce them, for they have no such thing. The rescue had a known Author; the partners credited afterwards have no warrant at all. The commentaries read for this verse attach no hadith to it.",
            "bn": "পরের আয়াত একটা প্রশ্ন দিয়ে কথাটা আরও চেপে ধরে, আর ইবন কাসীর সোজা সেখানে চলে যান। তাঁর কথায়, কোনো দলিল, যুক্তি বা প্রমাণ ছাড়া মূর্তিপূজা বানিয়ে নেওয়ার জন্য আল্লাহ এবার মুশরিকদের তিরস্কার করছেন: আমি কি তাদের কাছে এমন কোনো সনদ নাযিল করেছি, যা তাদের শরিকদের পক্ষে কথা বলে? তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণ বলে, এটা তাদের ভর্ৎসনা করার জন্য প্রশ্ন, কারণ এমন কিছু তাদের কাছে নেই। উদ্ধারকারী কে, তা জানা ছিল। পরে যাদের কৃতিত্ব দেওয়া হলো, তাদের পক্ষে কোনো সনদ নেই। এ আয়াতের যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি।"
          },
          {
            "en": "The verse describes what it describes: a party of people who called on Allah in harm and set partners beside Him in ease, and the warning addressed to them. At-Tabari calls them these associators, and al-Baghawi those who did this. It licenses nothing against any living person or community, and gives nobody a warrant to decide whose recovery was followed by shirk, or to treat a neighbour's good fortune as evidence against them. Its first reader is the person holding it, who has also been rescued and has also gone quiet afterwards.",
            "bn": "আয়াতটি যা বর্ণনা করে, ঠিক তাই বর্ণনা করে: একদল মানুষ, যারা কষ্টে আল্লাহকে ডেকেছিল আর স্বস্তিতে তাঁর সঙ্গে শরিক দাঁড় করিয়েছিল, আর তাদের প্রতি উচ্চারিত সতর্কবাণী। তাবারী তাদের বলেন এই মুশরিকেরা, বাগাভী বলেন যারা এমন করেছে। জীবিত কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে আয়াতটি কিছুরই অনুমতি দেয় না। কার সুস্থ হয়ে ওঠার পর শিরক এসেছে, তা ঠিক করার অধিকার কাউকে দেয় না। প্রতিবেশীর সুদিনকে তার বিরুদ্ধে প্রমাণ বানানোরও না। এর প্রথম পাঠক সে নিজে, যার হাতে আয়াতটি। সেও উদ্ধার পেয়েছে, আর পরে সেও চুপ হয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Thanks That Outlasts the Calm",
          "bn": "শান্ত দিনেও টিকে থাকা শুকরিয়া"
        },
        "p": [
          {
            "en": "As-Sa'di counts the whole pattern as ingratitude. All of this, he writes, is kufr of what Allah gave them and favoured them with, when He saved them, rescued them from hardship and removed their distress. Then he asks the question the verse leaves hanging: why did they not meet this great favour with gratitude, and with continued sincerity to Him in every state? His phrase fi jami' al-ahwal, in all states, sets the measure. The test is not the prayer offered in the storm. It is whether that prayer survives the calm.",
            "bn": "সা'দী পুরো ধারাটাকেই অকৃতজ্ঞতা গণ্য করেন। তিনি লেখেন, এ সবই আল্লাহর দেওয়া জিনিস আর তাঁর অনুগ্রহের সঙ্গে কুফরি, যখন তিনি তাদের বাঁচালেন, সংকট থেকে উদ্ধার করলেন, কষ্ট দূর করলেন। তারপর তিনি সেই প্রশ্নটা তোলেন, যা আয়াতটি ঝুলিয়ে রাখে: এত বড় অনুগ্রহের জবাব তারা কেন শুকরিয়া দিয়ে দিল না? কেন সব অবস্থায় তাঁর প্রতি খাঁটি আনুগত্য ধরে রাখল না? ফী জামীইল আহওয়াল, সব অবস্থায়, এই কথাটাই মাপকাঠি। পরীক্ষা ঝড়ের মধ্যে পড়া দোয়া নয়। পরীক্ষা হলো, ঝড় থামার পরেও সেই দোয়া টেকে কি না।"
          },
          {
            "en": "The verse's own sequence gives the reader an order to watch. The harm came, the call went up, mercy was tasted. What the verse condemns happens after that, in the stretch of ordinary days when nothing is wrong. That is where gratitude is tested: whether the person who prayed at the hospital door still prays at home, whether the rescue is told as Allah's doing or as good fortune, whether the du'as of the hard week find any echo in the easy month that follows it.",
            "bn": "আয়াতের নিজের ধারাবাহিকতাই পাঠককে দেখিয়ে দেয় কোন জায়গায় চোখ রাখতে হবে। কষ্ট এল, ডাক উঠল, রহমতের স্বাদ মিলল। আয়াত যা নিন্দা করে, তা ঘটে এর পরে, সাধারণ দিনগুলোতে, যখন কোনো সমস্যা নেই। শুকরিয়ার পরীক্ষা হয় সেখানেই। হাসপাতালের দরজায় যে দোয়া করেছিল, সে কি বাড়ি ফিরেও দোয়া করে? উদ্ধারের গল্পটা কি আল্লাহর কাজ হিসেবে বলা হয়, নাকি কপালের জোর হিসেবে? কঠিন সপ্তাহের দোয়াগুলোর কোনো রেশ কি পরের সহজ মাসটায় থেকে যায়?"
          },
          {
            "en": "Enjoy yourselves, the verse says to those it warns, and a believer too may enjoy the ease Allah gives. The difference is not in the enjoying but in remembering who gave it. A relief met with thanks stays a mercy; a relief met with forgetting is where this warning begins. So the threat can be turned into two questions the reader puts to himself or herself: what did I do with the last ease I was given, and to whom did I say it was owed?",
            "bn": "ভোগ করে নাও, আয়াত বলে তাদের, যাদের সে সতর্ক করছে। আল্লাহর দেওয়া স্বস্তি একজন মুমিনও ভোগ করতে পারে। তফাত ভোগ করায় নয়, কে দিলেন তা মনে রাখায়। শুকরিয়া দিয়ে গ্রহণ করা স্বস্তি রহমত হয়েই থাকে। ভুলে গিয়ে গ্রহণ করা স্বস্তি থেকেই এই সতর্কবাণীর শুরু। তাই হুমকিটাকে পাঠক নিজের দিকে দুটি প্রশ্ন বানিয়ে ঘুরিয়ে দিতে পারেন। শেষ যে স্বস্তি পেয়েছিলাম, তা দিয়ে আমি কী করেছি? আর সেটা কার দান বলে আমি স্বীকার করেছি?"
          }
        ]
      }
    ]
  },
  "30:36": {
    "sections": [
      {
        "h": {
          "en": "Two Seasons, Two Reflexes",
          "bn": "দুই মৌসুম, দুই প্রতিক্রিয়া"
        },
        "p": [
          {
            "en": "Wa-idha adhaqna an-nasa rahmatan farihu biha: and when We let the people taste mercy, they rejoice in it. Wa-in tusibhum sayyi'atun bima qaddamat aydihim idha hum yaqnatun: and if an evil befalls them for what their hands have put forth, at once they despair. The verse follows 30:35, which asked whether Allah had sent down to the associators an authority that speaks of what they associate with Him; Ibn Kathir's abridged English calls that a rhetorical question meant to denounce them, since they have no such thing. Now the passage returns to an-nas, the people, already named in 30:33.",
            "bn": "ওয়া ইযা আযাকনান নাসা রাহমাতান ফারিহূ বিহা: আর আমি যখন মানুষকে রহমতের স্বাদ দিই, তারা তাতে উল্লসিত হয়। ওয়া ইন তুসিবহুম সাইয়িআতুন বিমা কাদ্দামাত আইদীহিম ইযা হুম ইয়াকনাতূন: আর তাদের হাত যা আগে পাঠিয়েছে তার কারণে কোনো মন্দ যদি তাদের পেয়ে বসে, সঙ্গে সঙ্গে তারা হতাশ হয়ে পড়ে। আয়াতটি এসেছে ৩০:৩৫-এর পরে। সেখানে প্রশ্ন ছিল, আল্লাহ কি মুশরিকদের কাছে এমন কোনো দলীল নাযিল করেছেন, যা তাদের শিরকের পক্ষে কথা বলে? ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বলে, প্রশ্নটি তাদের ভর্ৎসনা করার জন্য, কারণ এমন কিছু তাদের কাছে নেই। এবার আলোচনা ফিরে আসে আন-নাস, অর্থাৎ মানুষের কথায়, যাদের নাম ৩০:৩৩-এ আগেই এসেছে।"
          },
          {
            "en": "Set the two verses about hardship side by side. In 30:33, when harm touches the people, they call upon their Lord, munibina ilayhi, turning to Him; then when He lets them taste mercy, at once a party of them associate others with their Lord. Here, when they taste mercy they rejoice, and when an evil befalls them, at once they despair. The same particle, idha, stands before both turns; the English rendering used here gives it as at once in the first verse and immediately in this one.",
            "bn": "বিপদের কথা আছে এমন দুটি আয়াত পাশাপাশি রাখুন। ৩০:৩৩-এ মানুষকে যখন কষ্ট স্পর্শ করে, তারা তাদের রবকে ডাকে, মুনীবীনা ইলাইহি, তাঁর দিকে ফিরে। তারপর তিনি যখন তাদের রহমতের স্বাদ দেন, তখনই তাদের একদল রবের সঙ্গে শরীক করে বসে। আর এখানে রহমতের স্বাদ পেলে তারা উল্লসিত হয়, মন্দ কিছু পেয়ে বসলে সঙ্গে সঙ্গে হতাশ হয়ে পড়ে। দুই জায়গাতেই মোড় ঘোরার আগে বসেছে একই শব্দ, ইযা। এখানে ব্যবহৃত ইংরেজি অনুবাদ দুই জায়গাতেই একে 'সঙ্গে সঙ্গে' অর্থে নিয়েছে।"
          },
          {
            "en": "None of the commentaries fetched for this verse explains how people can call on their Lord in hardship in 30:33 and despair in hardship here, and this article supplies no explanation of its own. Ibn Kathir's abridged English heads 30:33 to 30:37 as a single passage: how man sways between tawhid and shirk, and between joy and despair, according to his circumstances. Both pictures stand under that heading, and they are left standing there together.",
            "bn": "৩০:৩৩-এ বিপদে পড়ে মানুষ রবকে ডাকে, আর এখানে বিপদে পড়ে হতাশ হয়। দুটো কীভাবে মেলে, এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর তা ব্যাখ্যা করেনি। এই লেখাও নিজের পক্ষ থেকে কোনো ব্যাখ্যা জুড়ে দিচ্ছে না। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৩০:৩৩ থেকে ৩০:৩৭ পর্যন্ত অংশটিকে একই শিরোনামের নিচে রেখেছে: অবস্থা বুঝে মানুষ কীভাবে তাওহীদ আর শিরকের মাঝে, আনন্দ আর হতাশার মাঝে দোল খায়। দুটো ছবিই সেই শিরোনামের নিচে আছে, আর এখানেও সেভাবেই পাশাপাশি রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "Rain, Plenty, Security",
          "bn": "বৃষ্টি, প্রাচুর্য, নিরাপত্তা"
        },
        "p": [
          {
            "en": "What is the mercy they are made to taste? Al-Qurtubi gives three answers and names who gave two of them. Yahya ibn Sallam: al-khisb, as-sa'a and al-'afiya, fertility, plenty and wellbeing. An-Naqqash: blessing and rain. The third comes under the words it is said: security and ease. Then al-Qurtubi closes the list in his own words: wa-l-ma'na mutaqarib, the meaning is close. He does not choose among them; for him they are near enough to count as a single answer in different words.",
            "bn": "যে রহমতের স্বাদ তাদের দেওয়া হয়, তা কী? কুরতুবী তিনটি উত্তর দেন, তার দুটির সঙ্গে বক্তার নামও বলেন। ইয়াহইয়া ইবন সাল্লাম: আল-খিসব, আস-সাআ, আল-আফিয়া, অর্থাৎ ফসলের প্রাচুর্য, সচ্ছলতা আর সুস্থতা। নাক্কাশ: নিয়ামত আর বৃষ্টি। তৃতীয়টি আসে 'বলা হয়' কথাটি দিয়ে: নিরাপত্তা আর স্বস্তি। তারপর কুরতুবী নিজেই তালিকাটা শেষ করেন: ওয়াল মা'না মুতাকারিব, অর্থগুলো কাছাকাছি। তিনি কোনোটিকে বেছে নেন না। তাঁর কাছে এগুলো একই উত্তরের ভিন্ন ভিন্ন ভাষা।"
          },
          {
            "en": "The other commentators draw from the same store. At-Tabari: fertility, ease and wellbeing in bodies and in wealth. Al-Baghawi: fertility and abundant rain. As-Sa'di: health, wealth, victory and the like. Al-Muyassar: health, wellbeing and ease. Rain and harvest stand beside health and safety. The glosses stay with the goods of this life; none of them reads the mercy here as guidance or revelation. The verb of tasting is taken up under 30:46, and the joy, farah, which al-Muyassar and as-Sa'di call a joy of insolence and not of thanks, under 42:48.",
            "bn": "অন্য তাফসীরকারেরাও একই ভাণ্ডার থেকে নেন। তাবারী: ফসলের প্রাচুর্য, সচ্ছলতা, আর শরীর ও সম্পদে সুস্থতা। বাগাভী: ফসলের প্রাচুর্য আর প্রচুর বৃষ্টি। সা'দী: সুস্থতা, ধনসম্পদ, বিজয় ও এ জাতীয় কিছু। মুয়াসসার: সুস্থতা, ভালো থাকা আর সচ্ছলতা। বৃষ্টি আর ফসলের পাশেই আছে স্বাস্থ্য আর নিরাপত্তা। ব্যাখ্যাগুলো দুনিয়ার কল্যাণের মধ্যেই থাকে। এখানকার রহমতকে কেউ হেদায়াত বা ওহী অর্থে নেননি। স্বাদ দেওয়ার ক্রিয়াটি নিয়ে আলোচনা আছে ৩০:৪৬-এ। আর আনন্দ, অর্থাৎ ফারাহ, যাকে মুয়াসসার ও সা'দী বলেন অহংকারের আনন্দ, শুকরিয়ার নয়, তার আলোচনা আছে ৪২:৪৮-এ।"
          }
        ]
      },
      {
        "h": {
          "en": "What Grieves Them",
          "bn": "যা তাদের কষ্ট দেয়"
        },
        "p": [
          {
            "en": "Then the second half: wa-in tusibhum sayyi'atun, and if an evil befalls them. Al-Qurtubi again names his sources. Mujahid: bala' wa-'uquba, affliction and punishment. As-Suddi: qaht al-matar, the rain held back. At-Tabari holds both together: a hardship of drought and famine, and affliction in wealth and in bodies. Al-Baghawi has drought and little rain, and adds, with the words it is said, fear and affliction. Al-Muyassar lists sickness, poverty, fear and constriction.",
            "bn": "তারপর দ্বিতীয় অংশ: ওয়া ইন তুসিবহুম সাইয়িআতুন, আর কোনো মন্দ যদি তাদের পেয়ে বসে। কুরতুবী এখানেও সূত্রের নাম বলেন। মুজাহিদ: বালা ওয়া উকূবা, বিপদ আর শাস্তি। সুদ্দী: কাহতুল মাতার, বৃষ্টি বন্ধ হয়ে যাওয়া। তাবারী দুটোকেই একসঙ্গে ধরেন: খরা আর দুর্ভিক্ষের কষ্ট, সেই সঙ্গে সম্পদ ও শরীরের উপর বিপদ। বাগাভী বলেন খরা আর অল্প বৃষ্টি, তারপর 'বলা হয়' কথাটি দিয়ে যোগ করেন ভয় আর বিপদ। মুয়াসসারের তালিকায় আছে অসুখ, দারিদ্র্য, ভয় আর জীবনের সংকীর্ণতা।"
          },
          {
            "en": "As-Sa'di's gloss is the shortest and stays closest to the word: halun tasu'uhum, a state that grieves them, with the verb drawn from the same root as sayyi'a. Laid beside the mercy glosses, the lists answer each other almost item for item: fertility against drought, rain given against rain withheld, health against sickness, plenty against poverty, security against fear. The evil of this half is not first a wrong that someone commits. It is the bad season itself.",
            "bn": "সা'দীর ব্যাখ্যা সবচেয়ে ছোট, আর শব্দটির সবচেয়ে কাছাকাছি: হালুন তাসূউহুম, এমন অবস্থা যা তাদের কষ্ট দেয়। এ ক্রিয়াটি এসেছে সাইয়িআ শব্দের ধাতু থেকেই। রহমতের ব্যাখ্যাগুলোর পাশে রাখলে দুই তালিকা প্রায় জিনিসে জিনিসে মিলে যায়: ফসলের প্রাচুর্যের বিপরীতে খরা, বৃষ্টির বিপরীতে বৃষ্টি বন্ধ, সুস্থতার বিপরীতে অসুখ, সচ্ছলতার বিপরীতে দারিদ্র্য, নিরাপত্তার বিপরীতে ভয়। তাই এই অংশের মন্দ প্রথমত কারও করা অন্যায় নয়। এ হলো খারাপ সময়টাই।"
          }
        ]
      },
      {
        "h": {
          "en": "From Us, Sent Ahead by Them",
          "bn": "আল্লাহর পক্ষ থেকে, তাদের হাতের কারণে"
        },
        "p": [
          {
            "en": "The verse names an agent for the mercy, We, and none for the evil, which simply befalls them. Unlike 30:33, it does not add from Him after the mercy. At-Tabari's paraphrase supplies the phrase in both halves: when fertility and ease reach people minna, from Us, they rejoice in that, and when a hardship reaches them minna, from Us, of drought and famine. Al-Muyassar supplies it for the mercy alone. In at-Tabari's reading the lean season and the green come from the same Lord.",
            "bn": "রহমতের বেলায় আয়াতটি কর্তার নাম বলে: 'আমি'। মন্দের বেলায় কোনো কর্তা নেই, মন্দ শুধু তাদের পেয়ে বসে। ৩০:৩৩-এর মতো এখানে রহমতের পরে 'তাঁর পক্ষ থেকে' কথাটিও নেই। তাবারী তাঁর ব্যাখ্যায় কথাটি দুই অংশেই বসিয়ে দেন। ফসলের প্রাচুর্য আর সচ্ছলতা যখন মিন্না, আমার পক্ষ থেকে, মানুষের কাছে পৌঁছে, তারা খুশি হয়। আর খরা ও দুর্ভিক্ষের কষ্ট যখন মিন্না, আমার পক্ষ থেকে, তাদের পেয়ে বসে। মুয়াসসার কথাটি বসান কেবল রহমতের বেলায়। তাবারীর পাঠে অভাবের মৌসুম আর সবুজ মৌসুম আসে একই রবের কাছ থেকে।"
          },
          {
            "en": "Then at-Tabari gives the cause in the verse's own words. Bima qaddamat aydihim: for the evil deeds they had sent ahead, between themselves and Allah, and the sins they committed. Al-Qurtubi: for what they did of sins. Al-Baghawi writes min as-sayyi'at, of evil deeds, so that in his gloss a sayyi'a that befalls comes for sayyi'at that were done. Al-Muyassar and as-Sa'di say the same in other words. The hands return in 30:41, and the article there takes the phrase up.",
            "bn": "তারপর তাবারী কারণটি বলেন আয়াতের নিজের ভাষায়। বিমা কাদ্দামাত আইদীহিম: নিজেদের আর আল্লাহর মাঝে তারা যেসব মন্দ আমল আগে পাঠিয়েছে, আর যেসব গুনাহে জড়িয়েছে, তার কারণে। কুরতুবী: তারা যে গুনাহ করেছে, তার কারণে। বাগাভী লেখেন মিনাস সাইয়িআত, মন্দ কাজ থেকে। ফলে তাঁর ব্যাখ্যায় যে সাইয়িআ এসে পড়ে, তা আসে আগে করা সাইয়িআতের কারণে। মুয়াসসার আর সা'দীও অন্য ভাষায় একই কথা বলেন। হাতের কথা আবার এসেছে ৩০:৪১-এ, সেখানকার লেখায় কথাটির আলোচনা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Despair Gives Up",
          "bn": "হতাশা কিসের আশা ছাড়ে"
        },
        "p": [
          {
            "en": "Idha hum yaqnatun: at once they despair. At-Tabari defines the word plainly: al-qunut is al-iyas, giving up hope. For the usage he cites a half-line of Humayd al-Arqat: qad wajadu al-Hajjaja ghayra qanit, they have found al-Hajjaj not despairing. Ibn Kathir sets the verb beside a near synonym, qanata wa-ayisa: he despairs and loses hope. Al-Qurtubi records the readings of the verb, which differ in its vowels; the article on 15:56 sets them out, and they are not repeated here.",
            "bn": "ইযা হুম ইয়াকনাতূন: সঙ্গে সঙ্গে তারা হতাশ হয়ে পড়ে। তাবারী শব্দটির সংজ্ঞা দেন সোজা কথায়: আল-কুনূত মানে আল-ইয়াস, আশা ছেড়ে দেওয়া। শব্দটির ব্যবহার দেখাতে তিনি হুমাইদ আল-আরকাতের একটি চরণের অর্ধেক উদ্ধৃত করেন: কাদ ওয়াজাদুল হাজ্জাজা গাইরা কানিত, তারা হাজ্জাজকে পেয়েছে হতাশাহীন। ইবন কাসীর ক্রিয়াটির পাশে রাখেন কাছাকাছি অর্থের আরেকটি শব্দ: কানাতা ওয়া আইসা, সে হতাশ হয়, আশা হারায়। কুরতুবী ক্রিয়াটির বিভিন্ন কিরাআত উল্লেখ করেন, যেগুলোর পার্থক্য স্বরচিহ্নে। ১৫:৫৬-এর লেখায় সেগুলোর বিবরণ আছে, এখানে আর দোহরানো হলো না।"
          },
          {
            "en": "The commentators agree on giving up hope, but not on what the hope was for. At-Tabari: they despair of al-faraj, relief. Al-Qurtubi, as the view of al-jumhur, the majority: of mercy and relief. Al-Baghawi: of Allah's mercy. As-Sa'di and al-Muyassar narrow it to the hardship itself: they despair of that poverty or sickness ever lifting. Ibn Kathir stretches it across time: the man despairs that any good will come to him after that, bil-kulliyya, at all. The range runs from a trouble that will not end to a mercy that will not come.",
            "bn": "আশা ছেড়ে দেওয়ার কথায় সবাই একমত। কিন্তু কিসের আশা, সেখানে মত আলাদা। তাবারী: তারা আল-ফারাজ, অর্থাৎ মুক্তির আশা ছেড়ে দেয়। কুরতুবী, জুমহুর বা অধিকাংশের মত হিসেবে: রহমত আর মুক্তির আশা। বাগাভী: আল্লাহর রহমতের আশা। সা'দী আর মুয়াসসার একে কষ্টটার মধ্যেই সীমিত রাখেন: সেই দারিদ্র্য বা অসুখ কোনোদিন দূর হবে, এ আশা তারা ছেড়ে দেয়। ইবন কাসীর একে সময়ের দিকে ছড়িয়ে দেন: এরপর আর কোনো কল্যাণ তার কাছে আসবে, এ আশা সে বিল-কুল্লিয়্যা, একেবারেই হারায়। পরিসরটা তাই এক কষ্ট না কাটার হতাশা থেকে রহমত না আসার হতাশা পর্যন্ত।"
          },
          {
            "en": "Al-Qurtubi then records a gloss that stands apart from all of these. Al-Hasan said: al-qunut is tark fara'id Allah fi as-sirr, abandoning Allah's obligations in secret. On this reading the word names less a feeling than a practice: what a person quietly stops doing where no one sees. Al-Qurtubi places it after the majority's view and adds nothing to it. It is reported here as he reports it, a lone name set beside the majority.",
            "bn": "তারপর কুরতুবী এমন একটি ব্যাখ্যা উল্লেখ করেন, যা এদের সবার থেকে আলাদা। হাসান বলেছেন: আল-কুনূত হলো তারকু ফারাইদিল্লাহি ফিস সির, গোপনে আল্লাহর ফরজগুলো ছেড়ে দেওয়া। এ ব্যাখ্যায় শব্দটি মনের অবস্থার চেয়ে বেশি একটা আচরণের নাম: কেউ দেখছে না এমন জায়গায় মানুষ চুপচাপ যা করা বন্ধ করে দেয়। কুরতুবী এটিকে অধিকাংশের মতের পরে রাখেন, নিজে কিছু যোগ করেন না। এখানেও এটি সেভাবেই রইল, অধিকাংশের পাশে একক একটি নাম।"
          }
        ]
      },
      {
        "h": {
          "en": "You Find Them Despairing",
          "bn": "দেখবেন, তারা হতাশ"
        },
        "p": [
          {
            "en": "At-Tabari also stops on the grammar of the last clause. The sentence opens with in, if, and its answer is a nominal clause, hum yaqnatun, they are despairing, brought in by idha. He calls it jawab al-jaza', the answer of the condition, because idha stands in for a verb it points to. The sentence works as if it said: and if an evil befalls them, wajadtahum yaqnatun, you found them despairing; or you find them, or you saw them, or you see them.",
            "bn": "শেষ বাক্যাংশের ব্যাকরণেও তাবারী থামেন। বাক্যটি শুরু হয় ইন, অর্থাৎ 'যদি' দিয়ে। তার জবাব হুম ইয়াকনাতূন, তারা হতাশ, আর এ জবাব আসে ইযা শব্দটির পরে। তাবারী একে বলেন জাওয়াবুল জাযা, শর্তের জবাব। কারণ ইযা এখানে এমন এক ক্রিয়ার জায়গা নিয়েছে, যার দিকে সে ইঙ্গিত করে। বাক্যটি যেন বলছে: কোনো মন্দ যদি তাদের পেয়ে বসে, ওয়াজাদতাহুম ইয়াকনাতূন, আপনি তাদের পেলেন হতাশ অবস্থায়। কিংবা পাবেন, কিংবা দেখলেন, কিংবা দেখবেন।"
          },
          {
            "en": "He then records a second account. A Basran grammarian used to say that idha could serve as the answer because it is tied to the first statement, bi-manzilat al-fa', standing where the fa' would stand. At-Tabari reports this without arguing. What his own paraphrase adds is an onlooker: you look, and you find them despairing. The same particle stood before the turn to shirk in 30:33.",
            "bn": "তারপর তিনি আরেকটি ব্যাখ্যা উল্লেখ করেন। বসরার এক ব্যাকরণবিদ বলতেন, ইযা জবাবের কাজ করতে পারে, কারণ তা আগের কথার সঙ্গে জোড়া লাগানো, বিমানযিলাতিল ফা, অর্থাৎ ফা যেখানে বসত, সেখানে বসেছে। তাবারী মতটি উল্লেখ করেন, খণ্ডন করেন না। তাঁর নিজের ব্যাখ্যা যা যোগ করে, তা একজন দর্শক: আপনি তাকান, আর দেখেন তারা হতাশ। ৩০:৩৩-এ শিরকের দিকে মোড় ঘোরার আগেও এই একই শব্দ ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Fed, It Kicks; Hungry, It Brays",
          "bn": "পেট ভরলে লাথি, খালি পেটে চিৎকার"
        },
        "p": [
          {
            "en": "Who is being described? The commentators divide here as they do on 11:10 and 42:48, and the division is named without being settled. Al-Qurtubi: the verse is a description of al-kafir, the disbeliever, who despairs at hardship and grows insolent at blessing. Al-Baghawi: this is contrary to the description of the believer. Against them, Ibn Kathir calls it a censure of man as he is, except whom Allah protects and grants success, and as-Sa'di and al-Muyassar call it the nature of most people in ease and hardship.",
            "bn": "এখানে কাদের কথা বলা হচ্ছে? ১১:১০ আর ৪২:৪৮-এর মতো এখানেও তাফসীরকারেরা দুই ভাগে বিভক্ত। এখানে শুধু ভাগ দুটির নাম বলা হলো, কোনোটির পক্ষে রায় নয়। কুরতুবী: আয়াতটি আল-কাফির, অর্থাৎ অবিশ্বাসীর বর্ণনা, যে কষ্টে হতাশ হয় আর নিয়ামতে অহংকারী হয়ে ওঠে। বাগাভী: এটি মুমিনের বর্ণনার বিপরীত। অন্যদিকে ইবন কাসীর বলেন, এটি মানুষ হিসেবে মানুষের প্রতি ভর্ৎসনা, তবে আল্লাহ যাকে রক্ষা করেন ও তাওফীক দেন, সে ছাড়া। আর সা'দী ও মুয়াসসার বলেন, সুখে-দুঃখে এটাই অধিকাংশ মানুষের স্বভাব।"
          },
          {
            "en": "Al-Qurtubi gives his reading a proverb, introduced with as it was said: ka-himari as-su', like the bad donkey; if you feed it, it kicks people, and if it goes hungry, it brays. Then he widens his own reading: and many in whose hearts faith has not taken firm root are in this position. So the commentator who names the disbeliever still allows that a faith without roots can wear the same two faces, kicking when fed and braying when hungry.",
            "bn": "কুরতুবী তাঁর পাঠের সঙ্গে একটি প্রবাদ জুড়ে দেন, 'যেমন বলা হয়েছে' কথাটি দিয়ে: কা-হিমারিস সূ, মন্দ গাধার মতো। খেতে দিলে মানুষকে লাথি মারে, ক্ষুধা পেলে চেঁচায়। তারপর তিনি নিজের পাঠকেই প্রশস্ত করেন: যাদের অন্তরে ঈমান দৃঢ়ভাবে শিকড় গাড়েনি, তাদের অনেকেই এই অবস্থায়। অর্থাৎ যে তাফসীরকার কাফিরের নাম নেন, তিনিও মানেন যে শিকড়হীন ঈমানেরও এই দুই চেহারা হতে পারে: পেট ভরলে লাথি, খালি পেটে চিৎকার।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi then end on nearly the same sentence: the believer thanks his Lord at blessing and hopes in Him at hardship. It answers the verse half for half, thanks in place of insolence and hope in place of despair. Ibn Kathir closes with the narration of the believer whose every affair is good, which he cites from the Sahih; it is quoted under 30:51 and not repeated here. No other narration is attached to this verse in the commentaries fetched.",
            "bn": "কুরতুবী আর বাগাভী তারপর প্রায় একই বাক্যে শেষ করেন: মুমিন নিয়ামতের সময় রবের শুকরিয়া আদায় করে, আর কষ্টের সময় তাঁর কাছে আশা রাখে। বাক্যটি আয়াতের দুই অংশের জবাব দেয় অংশে অংশে: অহংকারের জায়গায় শুকরিয়া, হতাশার জায়গায় আশা। ইবন কাসীর শেষ করেন সেই বর্ণনা দিয়ে, যাতে মুমিনের সব অবস্থাই কল্যাণের। তিনি এটি সহীহ থেকে উদ্ধৃত করেন। ৩০:৫১-এর লেখায় হাদীসটি উদ্ধৃত আছে, এখানে আর দোহরানো হলো না। সংগৃহীত তাফসীরগুলোতে এ আয়াতের সঙ্গে অন্য কোনো বর্ণনা যুক্ত নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Ignorance, Then a Question",
          "bn": "অজ্ঞতার জবাবে প্রশ্ন"
        },
        "p": [
          {
            "en": "As-Sa'di ends his short comment with a judgement on the despair itself: wa-hadha jahlun minhum wa-'adamu ma'rifa, and this is ignorance on their part and a lack of knowledge. He does not say which knowledge is lacking. The next verse, 30:37, asks: do they not see that Allah extends provision for whom He wills and restricts it? Indeed in that are signs for a people who believe. It does not argue with the despair; it asks them to look.",
            "bn": "সা'দী তাঁর সংক্ষিপ্ত ব্যাখ্যা শেষ করেন হতাশা নিয়েই একটি রায় দিয়ে: ওয়া হাযা জাহলুন মিনহুম ওয়া আদামু মা'রিফা, এটা তাদের অজ্ঞতা আর জ্ঞানের অভাব। কোন জ্ঞানের অভাব, তা তিনি বলেন না। পরের আয়াত, ৩০:৩৭, প্রশ্ন করে: তারা কি দেখে না, আল্লাহ যার জন্য ইচ্ছা রিযক প্রশস্ত করেন আর সীমিত করেন? নিশ্চয়ই এতে বিশ্বাসী লোকদের জন্য নিদর্শন আছে। আয়াতটি হতাশার সঙ্গে তর্ক করে না, শুধু তাকিয়ে দেখতে বলে।"
          },
          {
            "en": "Ibn Kathir's abridged English glosses 30:37 briefly: it is He who controls and does that, by His wisdom and justice, expanding the provision for some and restricting it for others. Read straight after this verse, the widening and the narrowing are the two seasons again, now named as His doing. The despair treated a hard season as final; the next verse calls both seasons signs.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৩০:৩৭-এর ব্যাখ্যা দেয় অল্প কথায়: এটা তিনিই নিয়ন্ত্রণ করেন, তিনিই করেন, নিজের প্রজ্ঞা ও ন্যায় অনুযায়ী। কারও জন্য রিযক প্রশস্ত করেন, কারও জন্য সংকুচিত। এ আয়াতের ঠিক পরে পড়লে প্রশস্ত আর সংকুচিত হওয়া সেই দুই মৌসুমই, এবার তাঁর কাজ হিসেবে নাম পেয়েছে। হতাশা একটি কঠিন মৌসুমকে শেষ কথা ধরে নিয়েছিল। পরের আয়াত দুই মৌসুমকেই বলে নিদর্শন।"
          },
          {
            "en": "A plain word is needed here. The verse describes what it describes: people who rejoice in plenty and give up in want. Even on al-Qurtubi's reading it licenses no one to call a living person who is grieving, or who has lost hope in a hard season, a disbeliever, or to brand any community with it. Nor does its phrase about hands let anyone tell a sufferer that his hardship is the price of his sins. It is a portrait held up for the reader to look into.",
            "bn": "এখানে একটা কথা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, তা-ই বর্ণনা করে: যারা প্রাচুর্যে উল্লসিত হয় আর অভাবে হাল ছেড়ে দেয়। কুরতুবীর পাঠ ধরলেও আয়াতটি কাউকে এ অনুমতি দেয় না যে শোকে থাকা কোনো জীবিত মানুষকে, বা কঠিন সময়ে আশা হারিয়ে ফেলা কাউকে কাফির বলবে, কিংবা কোনো সম্প্রদায়ের গায়ে এ ছাপ লাগাবে। হাতের কথা আছে বলে কোনো বিপদগ্রস্তকে এ কথাও বলা যায় না যে তার কষ্ট তার গুনাহের দাম। এ এক ছবি, যা পাঠক তুলে ধরবেন নিজের দিকে তাকানোর জন্য।"
          },
          {
            "en": "What the verse leaves with the reader is two questions, one for each season. When ease comes, does my gladness still know who let me taste it? When hardship comes, have I already decided, without any knowledge, that it will never lift? The commentators' believer answers both with two habits, thanks at blessing and hope at hardship, and the verse teaches them by drawing people who have neither.",
            "bn": "আয়াতটি পাঠকের হাতে দুটি প্রশ্ন রেখে যায়, প্রতিটি মৌসুমের জন্য একটি। সুখ এলে আমার আনন্দ কি এখনো জানে, এ স্বাদ কে দিলেন? কষ্ট এলে আমি কি কোনো জ্ঞান ছাড়াই ঠিক করে ফেলেছি যে এটা আর কখনো কাটবে না? তাফসীরকারদের মুমিন দুটির জবাব দেয় দুটি অভ্যাসে: নিয়ামতে শুকরিয়া, কষ্টে আশা। আর আয়াতটি সেই অভ্যাস শেখায় এমন মানুষের ছবি এঁকে, যাদের মধ্যে দুটোর কোনোটিই নেই।"
          }
        ]
      }
    ]
  },
  "30:38": {
    "sections": [
      {
        "h": {
          "en": "After Widening and Narrowing",
          "bn": "রিজিক বাড়ানো-কমানোর পরে"
        },
        "p": [
          {
            "en": "The verse opens with fa, so: fa-ati dha l-qurba haqqahu, so give the relative his right. It hangs on the verse before it, where Allah extends provision for whom He wills and restricts it (30:37). Al-Qurtubi makes the link explicit. Since Allah had just said that He widens and narrows provision, He commanded him whose provision He had widened to pass on to the poor their sufficiency, in order to test the gratitude of the rich.",
            "bn": "আয়াতের শুরুতেই ফা, অর্থাৎ অতএব: ফাআতি যাল কুরবা হাক্কাহু, অতএব আত্মীয়কে তার হক দাও। কথাটা ঝুলে আছে আগের আয়াতের সঙ্গে, যেখানে আল্লাহ যাকে ইচ্ছা রিজিক প্রশস্ত করেন আর যাকে ইচ্ছা সংকুচিত করেন (৩০:৩৭)। কুরতুবী এই যোগসূত্র খুলে বলেন। আল্লাহ সবে জানিয়েছেন যে রিজিক বাড়ানো ও কমানো তাঁরই হাতে। তাই যাকে তিনি প্রশস্ত রিজিক দিয়েছেন, তাকে আদেশ দিলেন অভাবীর প্রয়োজন মতো তার কাছে পৌঁছে দিতে, যাতে ধনীর শোকর যাচাই হয়।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the same background. Provision belongs to Allah alone; whoever spends it in His way does not see it dwindle, and the miser who hoards does not see his holding expand. So the one granted abundance is told not to be close-fisted, but to spend on the needy cheerfully. Then the verse names where the spending goes: first the relative, second the needy, third the traveller.",
            "bn": "মাআরিফুল কুরআনও একই প্রেক্ষাপট থেকে পড়ে। রিজিক কেবল আল্লাহরই এখতিয়ারে। যে তা তাঁর পথে খরচ করে, তার রিজিক কমে যায় না। আর যে কৃপণ জমিয়ে রাখে, তার সম্পদ বাড়ে না। কাজেই যাকে প্রাচুর্য দেওয়া হয়েছে, তাকে বলা হচ্ছে হাত গুটিয়ে না রাখতে, খুশিমনে অভাবীর জন্য খরচ করতে। তারপর আয়াত খরচের খাতগুলোর নাম বলে দেয়: প্রথমে আত্মীয়, তারপর অভাবী, তারপর মুসাফির।"
          },
          {
            "en": "The verb ati is singular. At-Tabari takes it as addressed to the Prophet ﷺ: give, O Muhammad, the relative of yours his right over you, of keeping ties and kindness. Al-Qurtubi agrees the address is to the Prophet, but says the intent is him and his community, reasoning from the plural that follows: that is best for those who want the Face of Allah. Ma'arif relays from al-Hasan al-Basri that the advice reaches every person granted abundance, and al-Muyassar simply says: give, O believer.",
            "bn": "আতি ক্রিয়াটি একবচন। তাবারী একে নবী ﷺ-এর প্রতি সম্বোধন ধরেন: হে মুহাম্মাদ, তোমার আত্মীয়কে তার সেই হক দাও, যা তোমার উপর আছে, অর্থাৎ সম্পর্ক রক্ষা আর সদাচরণ। কুরতুবীও মানেন সম্বোধন নবীর প্রতি। তবে তাঁর মতে উদ্দেশ্য নবী ও তাঁর উম্মত দুই-ই। কারণ পরের অংশ বহুবচনে: যারা আল্লাহর চেহারা কামনা করে, এটা তাদের জন্য উত্তম। মাআরিফুল কুরআন হাসান বসরী থেকে উদ্ধৃত করে যে এ উপদেশ প্রাচুর্যপ্রাপ্ত প্রত্যেকের জন্য। আর মুয়াসসার সোজা বলে: হে মুমিন, তুমি দাও।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Kin Is Meant",
          "bn": "আত্মীয় বলতে কে"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a view that dhu l-qurba here means the relatives of the Prophet ﷺ. He does not adopt it. The first reading, that it means one's own kin, is more correct, he says, because the right of the Prophet's kin is already set out in the Book of Allah, in the verse on the fifth of the spoils: fa-anna lillahi khumusahu wa-lir-rasuli wa-li-dhi l-qurba, a fifth of it belongs to Allah, the Messenger and the near of kin (8:41).",
            "bn": "কুরতুবী একটি মত উল্লেখ করেন: এখানে যুল কুরবা মানে নবী ﷺ-এর আত্মীয়স্বজন, মতটি তিনি গ্রহণ করেন না। তাঁর মতে প্রথম ব্যাখ্যাই বেশি সঠিক, অর্থাৎ এখানে প্রত্যেকের নিজের আত্মীয় উদ্দেশ্য। কারণ নবীর আত্মীয়দের হক আল্লাহর কিতাবে আগেই স্পষ্ট বলা আছে, গনীমতের এক-পঞ্চমাংশের আয়াতে: ফাআন্না লিল্লাহি খুমুসাহু ওয়া লির রাসূলি ওয়া লিযিল কুরবা, তার এক-পঞ্চমাংশ আল্লাহর, রাসূলের ও নিকটাত্মীয়দের (৮:৪১)।"
          },
          {
            "en": "The other commentators fetched here read the relative as the giver's own. At-Tabari's wording is dha l-qarabati minka, your relation, and the right he names is ties and kindness. As-Sa'di says the relative near to you, given according to his nearness and his need. Al-Muyassar says your relative. Ibn Kathir names kindness and the keeping of ties. Ma'arif al-Qur'an states that kinsman here apparently means relatives in general, mahram or not, as the majority of commentators explain it.",
            "bn": "এখানে যে তাফসীরগুলো দেখা হয়েছে, বাকিগুলো আত্মীয় বলতে দাতার নিজের আত্মীয়ই বোঝে। তাবারীর শব্দ যাল কারাবাতি মিনকা, তোমার সঙ্গে যার আত্মীয়তা। তিনি যে হকের কথা বলেন তা সম্পর্ক রক্ষা ও সদাচরণ। সা'দী বলেন, তোমার নিকটজন, তাকে দেবে তার নৈকট্য আর প্রয়োজন বুঝে। মুয়াসসার বলে, তোমার আত্মীয়। ইবন কাসীর বলেন সদাচরণ আর আত্মীয়তার বন্ধন রক্ষার কথা। মাআরিফুল কুরআন জানায়, অধিকাংশ তাফসীরকারের ব্যাখ্যা অনুযায়ী এখানে আত্মীয় বলতে সাধারণ আত্মীয়স্বজন, মাহরাম হোক বা না হোক।"
          },
          {
            "en": "The Qur'an has said this before in almost the same words. Surat al-Isra carries wa-ati dha l-qurba haqqahu wal-miskina wabna s-sabil (17:26), with the same three people in the same order, followed there by a warning against squandering. Here the same command is followed instead by a statement of motive. One verse guards the giver's hand from waste; the other guards his heart, by asking what he wants when he gives.",
            "bn": "প্রায় হুবহু এই কথা কুরআনে আগেও এসেছে। সূরা বনী ইসরাঈলে আছে: ওয়া আতি যাল কুরবা হাক্কাহু ওয়াল মিসকীনা ওয়াবনাস সাবীল (১৭:২৬)। সেখানেও একই তিনজন, একই ক্রমে, তারপর অপচয়ের বিরুদ্ধে সতর্কবাণী। এখানে একই আদেশের পরে আসে নিয়তের কথা। এক আয়াত দাতার হাতকে অপচয় থেকে বাঁচায়। অন্য আয়াত বাঁচায় তার অন্তরকে, প্রশ্ন রেখে যে দেওয়ার সময় সে আসলে কী চায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Owed, or Offered?",
          "bn": "পাওনা, নাকি অনুগ্রহ?"
        },
        "p": [
          {
            "en": "Al-Qurtubi reports a disagreement over this verse. A first view holds that it was abrogated by the verses of inheritance. Another holds that nothing was abrogated, and that the relative has a binding right to kindness in every circumstance; al-Qurtubi calls this the sound view. He cites Mujahid and Qatada: keeping the ties of kinship is an obligation from Allah. Mujahid went so far as to say that no one's charity is accepted while his own kin are in need.",
            "bn": "কুরতুবী বলেন, এ আয়াত নিয়ে আলেমদের মতভেদ আছে। এক মত হলো, মীরাসের আয়াতগুলো দিয়ে এটি রহিত হয়ে গেছে। আরেক মত হলো, কিছুই রহিত হয়নি। আত্মীয়ের জন্য সদাচরণের হক সব অবস্থায় বহাল থাকে, আর কুরতুবীর ভাষায় এটাই সঠিক মত। তিনি মুজাহিদ ও কাতাদার কথা আনেন: আত্মীয়তার বন্ধন রক্ষা আল্লাহর পক্ষ থেকে ফরয। মুজাহিদ এতদূর বলেছেন যে, নিজের আত্মীয় অভাবে থাকলে কারও সদকা কবুল হয় না।"
          },
          {
            "en": "Al-Qurtubi then records a third view: that the command to give the relative is by way of recommendation, nadb, rather than obligation. So his own list holds three positions: abrogated, binding, and recommended. He names the one he holds. This article only reports them as he gives them, and does not rule between them; what any one family owes is a question for a qualified scholar who knows its circumstances.",
            "bn": "এরপর কুরতুবী তৃতীয় একটি মত আনেন: আত্মীয়কে দেওয়ার আদেশটি ফরয হিসেবে নয়, মুস্তাহাব হিসেবে, যাকে বলে নদব। তাহলে তাঁর নিজের তালিকাতেই তিনটি মত: রহিত, বাধ্যতামূলক, আর মুস্তাহাব। কোনটি তাঁর মত, তা তিনি বলে দেন। এ লেখা কেবল তাঁর বর্ণনা তুলে ধরছে, মতগুলোর মধ্যে ফয়সালা করছে না। কোনো নির্দিষ্ট পরিবারের উপর কী পাওনা, সেটা তার অবস্থা জানেন এমন যোগ্য আলেমের কাছে জিজ্ঞাসার বিষয়।"
          },
          {
            "en": "As-Sa'di folds both kinds into the word haqq: the right the Lawgiver made obligatory or urged. His list runs from obligatory maintenance, al-nafaqa al-wajiba, through charity, gifts, kindness, greeting and honour, to pardoning a relative's slip and overlooking his lapse. Ma'arif al-Qur'an likewise says his right covers obligatory rights, such as those of parents, children and other close relations, and voluntary beneficence too. At-Tabari, on the needy and the traveller, speaks of what Allah has made obligatory for them.",
            "bn": "সা'দী দুই ধরনকেই হক শব্দের ভেতরে রাখেন: শরীয়তপ্রণেতা যা ওয়াজিব করেছেন, অথবা যার প্রতি উৎসাহ দিয়েছেন। তাঁর তালিকা শুরু হয় ওয়াজিব ভরণপোষণ, আন-নাফাকাতুল ওয়াজিবা দিয়ে। তারপর সদকা, হাদিয়া, সদাচরণ, সালাম আর সম্মান। শেষে আত্মীয়ের ভুল ক্ষমা করা আর তার ত্রুটি উপেক্ষা করা। মাআরিফুল কুরআনও বলে, তার হক বলতে বাধ্যতামূলক হকগুলোও আছে, যেমন মা-বাবা, সন্তান ও অন্য নিকটাত্মীয়দের হক, আবার স্বেচ্ছায় করা সদাচরণও আছে। অভাবী ও মুসাফিরের বেলায় তাবারী বলেন সেই হকের কথা, যা আল্লাহ তাদের জন্য ফরয করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Purse Is Empty",
          "bn": "হাত যখন খালি"
        },
        "p": [
          {
            "en": "At-Tabari gives a report with its chain, from Ibn Waki', from Ghundar, from 'Awf, from al-Hasan: it is that you give them their right in full if you are in ease, and if you have nothing, then say to them a gentle word, qawlan maysuran; speak good to them. The phrase qawlan maysuran is the one the Qur'an uses in 17:28. Al-Qurtubi compresses al-Hasan's point: the right is sharing in ease, and a gentle word in hardship.",
            "bn": "তাবারী সনদসহ একটি বর্ণনা আনেন, ইবন ওয়াকী থেকে, তিনি গুনদার থেকে, তিনি আওফ থেকে, তিনি হাসান থেকে। হাসান বলেন: সচ্ছল থাকলে তাদের হক পুরোপুরি আদায় করবে। আর হাতে কিছু না থাকলে তাদের নরম কথা বলবে, কাওলান মাইসূরা, তাদের ভালো কথা বলবে। কাওলান মাইসূরা শব্দজোড়া কুরআন ১৭:২৮ আয়াতে ব্যবহার করেছে। কুরতুবী হাসানের কথাটা সংক্ষেপে বলেন: সচ্ছলতায় হক হলো ভাগ করে নেওয়া, আর অভাবের সময় নরম কথা।"
          },
          {
            "en": "Ma'arif al-Qur'an widens the point. The right of close relatives is not restricted to money; it includes looking after them and giving them physical service. If nothing else is within one's means, they should at least be treated with sympathy and consoled in their distress. The same principle, it adds, holds for the needy and the traveller. The right does not lapse when the purse is empty; it changes form.",
            "bn": "মাআরিফুল কুরআন কথাটা আরও বিস্তৃত করে। নিকটাত্মীয়ের হক শুধু টাকাপয়সায় সীমাবদ্ধ নয়। তাদের দেখাশোনা করা, শারীরিক সেবা দেওয়াও এর মধ্যে পড়ে। আর কিছুই সামর্থ্যে না থাকলে অন্তত তাদের প্রতি সহানুভূতি দেখানো, বিপদে সান্ত্বনা দেওয়া। একই নীতি অভাবী ও মুসাফিরের বেলাতেও খাটে। পকেট খালি হলে হক ফুরিয়ে যায় না, কেবল তার রূপ বদলায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Stilled by Need, Stranded Abroad",
          "bn": "অভাবে থমকে যাওয়া, পথে আটকে পড়া"
        },
        "p": [
          {
            "en": "On al-miskin, Ibn Kathir gives a two-part definition: whoever has nothing to spend on himself, or has something that does not meet his sufficiency. As-Sa'di reads the word from its root: he whom poverty and need have made still, askanahu. His right is whatever removes his need, by feeding him, giving him drink and clothing him. Al-Baghawi says his right is that charity be given to him, and al-Qurtubi relays from Ibn 'Abbas: feed the beggar who goes round asking.",
            "bn": "মিসকীন সম্পর্কে ইবন কাসীর দুই ভাগে সংজ্ঞা দেন: যার নিজের জন্য খরচ করার মতো কিছুই নেই, অথবা কিছু আছে কিন্তু তাতে প্রয়োজন মেটে না। সা'দী শব্দটা পড়েন তার মূল থেকে: দারিদ্র্য আর অভাব যাকে থামিয়ে দিয়েছে, আসকানাহু। তার হক হলো এমন কিছু, যা তার অভাব দূর করে: খাবার দেওয়া, পানি দেওয়া, কাপড় দেওয়া। বাগাভী বলেন, তার হক হলো তাকে সদকা দেওয়া। আর কুরতুবী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: ঘুরে ঘুরে চেয়ে বেড়ানো ভিক্ষুককে খাওয়াও।"
          },
          {
            "en": "On ibn al-sabil, the son of the road, Ibn Kathir says: the traveller who needs money and whatever else he needs on his journey. Al-Baghawi says the traveller, and adds a second reading under qila: the weak. Al-Qurtubi relays from Ibn 'Abbas that the wayfarer here is the guest, and his text adds that this makes hospitality a duty.",
            "bn": "ইবনুস সাবীল, অর্থাৎ পথের সন্তান সম্পর্কে ইবন কাসীর বলেন: সেই মুসাফির, সফরে যার টাকাপয়সা আর প্রয়োজনীয় জিনিসের দরকার। বাগাভী বলেন মুসাফির, তারপর 'কীলা' দিয়ে আরেকটি ব্যাখ্যা যোগ করেন: দুর্বল মানুষ। কুরতুবী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন যে এখানে মুসাফির মানে মেহমান, আর তাঁর লেখায় যোগ হয়, এতে মেহমানদারি ফরয সাব্যস্ত হলো।"
          },
          {
            "en": "As-Sa'di explains why the stranded stranger is named at all. Away from his own land he is likely in severe need, carrying no money and no earning he has arranged for his journey. The poor man at home differs: even without wealth he usually has a craft or trade that meets his need. For this reason, as-Sa'di says, Allah gave the miskin and the wayfarer a share in zakat.",
            "bn": "অচেনা মুসাফিরের নাম কেন আলাদা করে এল, সা'দী তা ব্যাখ্যা করেন। নিজের দেশ থেকে দূরে সে খুব সম্ভবত কঠিন অভাবে পড়ে। সঙ্গে টাকা নেই, সফরে চলার মতো কোনো উপার্জনের ব্যবস্থাও নেই। নিজের এলাকার গরিব মানুষ আলাদা। সম্পদ না থাকলেও সাধারণত তার কোনো পেশা বা কারিগরি থাকে, যা দিয়ে প্রয়োজন মেটে। সা'দী বলেন, এ কারণেই আল্লাহ যাকাতে মিসকীন ও মুসাফিরের জন্য অংশ রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Her Maternal Uncles First",
          "bn": "আগে মামাদের কথা"
        },
        "p": [
          {
            "en": "Why is the relative named first? Al-Qurtubi answers: because of the nearness of the tie of womb. The best charity, he says, is charity to a relative, since it also keeps the tie of kinship, and he notes that the Prophet ﷺ ranked charity to relatives above freeing slaves. The narration he refers to is in Sahih al-Bukhari (2592), from Kuraib, the freed slave of Ibn 'Abbas.",
            "bn": "আত্মীয়ের নাম সবার আগে কেন? কুরতুবীর উত্তর: রক্তের বন্ধনের নৈকট্যের কারণে। তিনি বলেন, সবচেয়ে উত্তম সদকা আত্মীয়কে দেওয়া সদকা, কারণ তাতে আত্মীয়তার বন্ধনও রক্ষা হয়। তিনি আরও উল্লেখ করেন, নবী ﷺ আত্মীয়কে সদকা দেওয়াকে দাসমুক্তির চেয়েও শ্রেষ্ঠ বলেছেন। যে বর্ণনার দিকে তিনি ইঙ্গিত করেন তা আছে সহীহ বুখারীতে (২৫৯২), ইবন আব্বাসের মুক্ত দাস কুরাইব থেকে।"
          },
          {
            "en": "In the collection's words: \"Narrated Kuraib: the freed slave of Ibn `Abbas, that Maimuna bint Al-Harith told him that she manumitted a slave-girl without taking the permission of the Prophet. On the day when it was her turn to be with the Prophet, she said, 'Do you know, O Allah's Messenger (ﷺ), that I have manumitted my slave-girl?' He said, 'Have you really?' She replied in the affirmative. He said, 'You would have got more reward if you had given her (i.e. the slave-girl) to one of your maternal uncles.'\" The grading is the collection's own: it is in al-Bukhari's Sahih.",
            "bn": "কুরাইব বর্ণনা করেন, মাইমুনা বিনতুল হারিস (রাঃ) তাঁকে জানিয়েছেন যে তিনি নবী ﷺ-এর অনুমতি না নিয়েই একটি দাসীকে মুক্ত করে দিয়েছিলেন। যেদিন নবীর কাছে তাঁর পালা এল, তিনি বললেন: হে আল্লাহর রাসূল, আপনি কি জানেন, আমি আমার দাসীকে মুক্ত করে দিয়েছি? তিনি বললেন: সত্যিই করেছ? তিনি বললেন: হ্যাঁ। নবী ﷺ বললেন: তুমি যদি তাকে তোমার মামাদের কাউকে দিয়ে দিতে, তবে তোমার সওয়াব আরও বেশি হতো। মান সংকলনেরই: বর্ণনাটি সহীহ বুখারীতে আছে।"
          },
          {
            "en": "The narration is general: al-Bukhari does not report it as connected to this verse, and al-Qurtubi brings it in as evidence for ranking gifts to kin, not as the verse's occasion. And none of the commentators fetched for 30:38 attaches a sound hadith or an occasion of revelation to the verse itself. The Prophet's words do not fault the freeing; they say that a different gift would have earned more.",
            "bn": "বর্ণনাটি সাধারণ। বুখারী একে এ আয়াতের সঙ্গে যুক্ত করে বর্ণনা করেননি। কুরতুবীও একে আনেন আত্মীয়কে দেওয়ার শ্রেষ্ঠত্বের দলিল হিসেবে, আয়াত নাযিলের উপলক্ষ হিসেবে নয়। আর ৩০:৩৮-এর জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো সহীহ হাদীস বা শানে নুযূল যুক্ত করেনি। নবী ﷺ-এর কথায় দাসমুক্তির কোনো নিন্দা নেই। তিনি কেবল বলেছেন, অন্যভাবে দিলে সওয়াব আরও বেশি হতো।"
          }
        ]
      },
      {
        "h": {
          "en": "For Those Who Want His Face",
          "bn": "যারা তাঁর চেহারা কামনা করে"
        },
        "p": [
          {
            "en": "Dhalika khayrun lilladhina yuriduna wajha llah: that is best for those who want the Face of Allah. Ibn Kathir says it means looking upon Him on the Day of Resurrection. At-Tabari says: those who want Allah by their giving. Al-Baghawi says: they seek the reward of Allah through what they do. Al-Qurtubi puts it as a comparison: giving the right is better than holding back, when the Face of Allah and nearness to Him are what is intended.",
            "bn": "যালিকা খাইরুল লিল্লাযীনা ইউরীদূনা ওয়াজহাল্লাহ: যারা আল্লাহর চেহারা কামনা করে, এটা তাদের জন্য উত্তম। ইবন কাসীর বলেন, এর অর্থ কিয়ামতের দিন তাঁর দিকে তাকানো। তাবারী বলেন: যারা দানের মাধ্যমে আল্লাহকেই চায়। বাগাভী বলেন: যারা নিজেদের আমলের বিনিময়ে আল্লাহর সওয়াব চায়। কুরতুবী তুলনা করে বলেন: আল্লাহর চেহারা আর তাঁর নৈকট্য উদ্দেশ্য হলে হক আদায় করা আটকে রাখার চেয়ে উত্তম।"
          },
          {
            "en": "As-Sa'di draws the edge of the condition sharply. For those who intend His Face, the giving is abundant good and great reward, being among the best of righteous deeds: a benefit that reaches others, placed where it belongs, joined with sincerity. If it is not done for the Face of Allah, it is not good for the giver, though it is still good and benefit for the one who receives. He cites 4:114, which promises a great reward to whoever enjoins such good seeking Allah's pleasure.",
            "bn": "সা'দী শর্তটার সীমারেখা স্পষ্ট করে টানেন। যারা তাঁর চেহারা চায়, তাদের জন্য এ দান অঢেল কল্যাণ আর বিপুল সওয়াব। কারণ এটি শ্রেষ্ঠ নেক আমলগুলোর একটি: এর উপকার অন্যের কাছে পৌঁছায়, ঠিক জায়গায় পড়ে, আর তার সঙ্গে থাকে ইখলাস। কিন্তু আল্লাহর চেহারার জন্য না হলে দাতার জন্য তাতে কল্যাণ নেই, যদিও গ্রহীতার জন্য তা কল্যাণ ও উপকারই থাকে। তিনি ৪:১১৪ আয়াত আনেন, যেখানে আল্লাহর সন্তুষ্টির আশায় এমন কল্যাণের আদেশ যে দেয়, তার জন্য মহা প্রতিদানের ওয়াদা আছে।"
          },
          {
            "en": "Ma'arif al-Qur'an adds a second guard, facing the receiver rather than Allah. Since this is the right of these people, obligated on your wealth, no favour should be shown to them while giving it; passing on someone's share to him is fairness and justice, not a favour. So the verse asks two things of one act. Toward Allah, want His Face. Toward the relative, the needy and the traveller, hand over what is theirs without the air of a benefactor.",
            "bn": "মাআরিফুল কুরআন আরেকটি পাহারা যোগ করে, যার মুখ আল্লাহর দিকে নয়, গ্রহীতার দিকে। এ তো তাদের হক, তোমার সম্পদের উপর ধার্য করা। কাজেই দেওয়ার সময় তাদের উপর দয়া দেখানো চলে না। কারও পাওনা তার হাতে পৌঁছে দেওয়া ন্যায় ও ইনসাফ, অনুগ্রহ নয়। তাহলে একটি কাজের কাছে আয়াত দুটি জিনিস চায়। আল্লাহর দিকে: তাঁর চেহারা কামনা করো। আর আত্মীয়, অভাবী ও মুসাফিরের দিকে: তাদের যা প্রাপ্য, তা দাও দাতার অহংকার ছাড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Success, Then the Contrast",
          "bn": "সাফল্য, তারপর বিপরীত ছবি"
        },
        "p": [
          {
            "en": "Wa-ula'ika humu l-muflihun: and it is they who are the successful. Ibn Kathir says: in this world and in the Hereafter. Al-Qurtubi places it in the Hereafter: those who win what they sought of reward there. At-Tabari: those who succeed, who attain what they seek from Allah, winning what they looked for by giving what they gave. As-Sa'di and al-Muyassar say the winners of Allah's reward, saved from His punishment.",
            "bn": "ওয়া উলাইকা হুমুল মুফলিহূন: আর তারাই সফলকাম। ইবন কাসীর বলেন: দুনিয়াতে এবং আখিরাতে। কুরতুবী সাফল্যটা রাখেন আখিরাতে: সেখানে যে সওয়াব তারা চেয়েছিল, তা লাভ করা। তাবারী বলেন: যারা সফল হয়, আল্লাহর কাছে যা চেয়েছে তা পায়, আর যা দিয়েছে তার বিনিময়ে যা খুঁজেছে তা অর্জন করে। সা'দী ও মুয়াসসার বলেন: যারা আল্লাহর সওয়াব লাভ করে আর তাঁর শাস্তি থেকে বেঁচে যায়।"
          },
          {
            "en": "The next verse says: what you give as riba to grow in people's wealth does not grow with Allah, but what you give in zakat, wanting the Face of Allah, those are the multipliers (30:39). Al-Qurtubi opens that verse by tying it back to 30:38: having mentioned what is done for His Face and rewarded, Allah mentions what is otherwise. The phrase yuriduna wajha llah sits in both verses. Ma'arif al-Qur'an, discussing 30:39, calls that verse Makkan, and the abridged Ibn Kathir heads the surah as revealed in Makkah.",
            "bn": "পরের আয়াত বলে: মানুষের সম্পদে বাড়ার জন্য তোমরা যে রিবা দাও, তা আল্লাহর কাছে বাড়ে না। আর আল্লাহর চেহারা কামনা করে যে যাকাত দাও, তারাই বহুগুণ লাভকারী (৩০:৩৯)। কুরতুবী সে আয়াতের আলোচনা শুরু করেন ৩০:৩৮-এর সঙ্গে জুড়ে দিয়ে: যা তাঁর চেহারার জন্য করা হয় আর যার সওয়াব মেলে, তার কথা বলার পর আল্লাহ অন্যটির কথা বলছেন। ইউরীদূনা ওয়াজহাল্লাহ কথাটা দুই আয়াতেই আছে। মাআরিফুল কুরআন ৩০:৩৯-এর আলোচনায় সেটিকে মক্কী আয়াত বলে, আর ইবন কাসীরের সংক্ষিপ্ত সংস্করণ সূরার শিরোনামে লেখে, এটি মক্কায় নাযিল হয়েছে।"
          },
          {
            "en": "None of the commentators fetched on 30:38 discusses the date of this verse, or whether zakat had yet been fixed when it came down, so that question stays open here. What the verse asks is plain enough. Look first at the people nearest you, then at the person with nothing, then at the stranger with no road home. Give what is theirs, in money if you have it and in kindness if you do not, and give it wanting His Face.",
            "bn": "৩০:৩৮-এর জন্য দেখা কোনো তাফসীরকার এ আয়াত নাযিলের সময় নিয়ে আলোচনা করেননি। নাযিলের সময় যাকাত নির্ধারিত হয়েছিল কি না, সে প্রশ্নও তোলেননি। তাই প্রশ্নটা এখানে খোলা থাকল। আয়াত যা চায়, তা অবশ্য পরিষ্কার। প্রথমে তাকান সবচেয়ে কাছের মানুষদের দিকে, তারপর যার কিছুই নেই তার দিকে, তারপর সেই অচেনা মুসাফিরের দিকে, যার ঘরে ফেরার পথ বন্ধ। তাদের যা প্রাপ্য তা দিন। টাকা থাকলে টাকায়, না থাকলে সদাচরণে। আর দিন কেবল তাঁর চেহারা কামনা করে।"
          }
        ]
      }
    ]
  },
  "30:39": {
    "sections": [
      {
        "h": {
          "en": "One Verb, Two Aims",
          "bn": "এক ক্রিয়া, দুই লক্ষ্য"
        },
        "p": [
          {
            "en": "Wa ma ataytum min riban li-yarbuwa fi amwali n-nasi fa-la yarbu 'inda llah: whatever you give of riba so that it may grow in people's wealth does not grow with Allah. The second half answers with the same verb: wa ma ataytum min zakatin turiduna wajha llah, and whatever you give of zakat, wanting the Face of Allah, fa-ula'ika humu l-mud'ifun, those are the multipliers. Both things leave the hand in the same way. What separates them is where the giver is looking as he gives.",
            "bn": "ওয়া মা আতাইতুম মিন রিবান লিয়ারবুওয়া ফী আমওয়ালিন নাসি ফালা ইয়ারবু ইনদাল্লাহ: মানুষের সম্পদের ভেতরে বাড়বে বলে তোমরা রিবা হিসেবে যা দাও, আল্লাহর কাছে তা বাড়ে না। দ্বিতীয় অর্ধেক জবাব দেয় সেই একই ক্রিয়া দিয়ে: ওয়া মা আতাইতুম মিন যাকাতিন তুরীদূনা ওয়াজহাল্লাহ, আল্লাহর চেহারা চেয়ে যাকাত হিসেবে যা দাও, ফা উলাইকা হুমুল মুদইফূন, তারাই বহুগুণকারী। দুটো জিনিসই হাত থেকে বেরোয় একইভাবে। তফাত গড়ে দেয় একটাই কথা: দেওয়ার সময় দাতার চোখ কোন দিকে।"
          },
          {
            "en": "As-Sa'di reads the pair from the verse before. Having named, in 30:38, the spending by which His Face is sought, Allah now names the deed done for a worldly aim. The root of growth, r-b-w, runs through the first half three times: riba itself, li-yarbuwa for the giver's hope, and la yarbu for the answer. The next verse, 30:40, turns from the gift to its source: Allah is He who created you, then provided for you, then will cause you to die, and then will give you life.",
            "bn": "সা'দী জোড়াটা পড়েন আগের আয়াতের সূত্র ধরে। ৩০:৩৮-এ আল্লাহ সেই খরচের কথা বলেছেন, যাতে তাঁর চেহারা চাওয়া হয়। এবার তিনি আনেন সেই কাজ, যা করা হয় দুনিয়ার কোনো উদ্দেশ্যে। বাড়ার ধাতু র-ব-ও প্রথম অর্ধেকে এসেছে তিনবার: খোদ রিবা শব্দে, দাতার আশায় লিয়ারবুওয়া, আর জবাবে লা ইয়ারবু। পরের আয়াত ৩০:৪০ দান থেকে চোখ ফেরায় তার উৎসের দিকে: আল্লাহই তোমাদের সৃষ্টি করেছেন, তারপর রিযক দিয়েছেন, তারপর মৃত্যু ঘটাবেন, তারপর আবার জীবিত করবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Giving to Get More Back",
          "bn": "বেশি ফেরত পেতে দেওয়া"
        },
        "p": [
          {
            "en": "What is the riba here? Most early authorities answer: a gift. At-Tabari: whatever you give each other so that it comes back to you with increase does not grow with Allah, because the giver did not seek His Face. His witnesses follow. Ibn 'Abbas (RA): a man gives another a gift wanting to be given more. Sa'id ibn Jubayr: a man gives so that he will be repaid. Mujahid, in a word: the presents. Ibrahim: a present sent so that the other repays it with better. Tawus: there is no reward in it and no sin.",
            "bn": "এখানে রিবা মানে কী? প্রথম যুগের বেশির ভাগ আলেমের জবাব: উপহার। তাবারী: তোমরা একে অন্যকে যা দাও, যাতে তা বাড়তি নিয়ে তোমার কাছে ফিরে আসে, আল্লাহর কাছে তা বাড়ে না, কারণ দাতা এতে তাঁর চেহারা চায়নি। তারপর তিনি সাক্ষীদের কথা আনেন। ইবন আব্বাস (রাঃ): মানুষ আরেকজনকে উপহার দেয়, চায় বিনিময়ে আরও বেশি পেতে। সাঈদ ইবন জুবাইর: মানুষ দেয়, যাতে তাকে প্রতিদান দেওয়া হয়। মুজাহিদ এক কথায়: হাদিয়াগুলো। ইবরাহীম: হাদিয়া পাঠায়, যাতে অন্যজন তার চেয়ে ভালো কিছু দিয়ে শোধ করে। তাউস: এতে না আছে সওয়াব, না গুনাহ।"
          },
          {
            "en": "Qatada sharpens it: whatever you give wanting a worldly return and people's repayment is the riba Allah does not accept and does not reward. At-Tabari chooses this view, he says, because it is the most apparent of the verse's meanings. Ibn Kathir names Ibn 'Abbas, Mujahid, ad-Dahhak, Qatada, 'Ikrima, Muhammad ibn Ka'b and ash-Sha'bi for it, and calls the practice permitted though unrewarded; al-Baghawi credits it to most of the commentators.",
            "bn": "কাতাদা কথাটা আরও ধারালো করেন: দুনিয়ার বিনিময় আর মানুষের প্রতিদান চেয়ে যা-ই দাও, সেটাই সেই রিবা, যা আল্লাহ কবুল করেন না, যার প্রতিদানও দেন না। তাবারী এ মতটিই বেছে নেন, কারণ তাঁর ভাষায় আয়াতের অর্থগুলোর মধ্যে এটাই সবচেয়ে স্পষ্ট। ইবন কাসীর এ মতের পক্ষে ইবন আব্বাস, মুজাহিদ, দাহহাক, কাতাদা, ইকরিমা, মুহাম্মাদ ইবন কা'ব ও শা'বীর নাম আনেন। তাঁর মতে কাজটি জায়েয, যদিও এতে সওয়াব নেই। বাগাভী একে বেশির ভাগ মুফাসসিরের মত বলেন।"
          },
          {
            "en": "Two reports split the word itself. Ibn Kathir relays Ibn 'Abbas: riba is of two kinds, one not valid, the riba of sale, and one with no harm in it, a man's gift by which he wants its surplus and multiples. Al-Qurtubi has the same from 'Ikrima, and concludes that riba is forbidden in al-Baqara and lawful here. He adds Ibn 'Atiyya, with Ibn al-'Arabi agreeing: whatever is done to be repaid, a greeting included, carries no sin, but no reward and no increase with Allah. For these commentators the verse forbids nothing to people at large; it weighs.",
            "bn": "দুটি বর্ণনা শব্দটিকেই দুই ভাগ করে। ইবন কাসীর ইবন আব্বাস (রাঃ)-এর কথা আনেন: রিবা দুই রকম। একটি বৈধ নয়, তা বেচাকেনার রিবা। অন্যটিতে দোষ নেই, তা মানুষের এমন উপহার, যার বদলে সে বাড়তি আর বহুগুণ ফেরত চায়। কুরতুবী একই কথা আনেন ইকরিমার কাছ থেকে, আর সিদ্ধান্ত টানেন: সূরা বাকারায় রিবা হারাম, এখানে হালাল। তিনি ইবন আতিয়্যার কথাও আনেন, ইবনুল আরাবীও তাতে একমত: প্রতিদান পাওয়ার জন্য যা-ই করা হয়, এমনকি সালাম দেওয়াও, তাতে গুনাহ নেই, তবে সওয়াবও নেই, আল্লাহর কাছে কোনো বৃদ্ধিও নেই। এই মুফাসসিরদের কাছে তাই সাধারণ মানুষের জন্য আয়াতটি কিছুই নিষেধ করে না, শুধু ওজন করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Service Paid, Kin Enriched",
          "bn": "সেবার দাম, আত্মীয়ের ধন"
        },
        "p": [
          {
            "en": "Others drew the line elsewhere. Ash-Sha'bi, in at-Tabari's chain, pictures a man who attaches himself to another, runs his errands, serves him and travels with him, and is given part of the profit on the other's wealth to repay him. The other gave only to secure his help, not wanting the Face of Allah. Al-Qurtubi reports ash-Sha'bi from the side of the service: the benefit that repays such worldly service does not grow with Allah. Ibn Kathir, by contrast, lists ash-Sha'bi with the gift view.",
            "bn": "অন্যেরা সীমারেখা টেনেছেন অন্য জায়গায়। তাবারীর সনদে শা'বী এক লোকের ছবি আঁকেন, যে আরেকজনের সঙ্গে লেগে থাকে, তার ফাইফরমাশ খাটে, সেবা করে, সফরে সঙ্গ দেয়। বিনিময়ে অন্যজন তাকে নিজের সম্পদের কিছু অংশের মুনাফা দিয়ে দেয়। সে দিয়েছে কেবল তার সাহায্য পাওয়ার আশায়, আল্লাহর চেহারা চেয়ে নয়। কুরতুবী শা'বীর কথা আনেন সেবার দিক থেকে: দুনিয়াবি এমন সেবার বদলে যে উপকার মেলে, আল্লাহর কাছে তা বাড়ে না। ইবন কাসীর অবশ্য শা'বীকে রাখেন উপহারের মতের দলে।"
          },
          {
            "en": "A further reading moves the gift into the family. At-Tabari relays Ibn 'Abbas, through Abu Husayn: a man says to another, I will make you wealthy, and gives to him; that does not grow with Allah, being given for other than Allah. Ibrahim an-Nakha'i said this was in the Jahiliyya, when one would give a relative wealth to swell it. Al-Qurtubi adds a caution. Helping a relative stand on his own is judged by intention: done for worldly show, it is not for Allah; done for the right of kinship, it is for His Face.",
            "bn": "আরেকটি পাঠ উপহারকে নিয়ে আসে পরিবারের ভেতরে। তাবারী আবু হুসাইনের সূত্রে ইবন আব্বাস (রাঃ)-এর কথা আনেন: লোকে আরেকজনকে বলে, আমি তোমাকে ধনী বানিয়ে দেব, তারপর তাকে দেয়। আল্লাহর কাছে তা বাড়ে না, কারণ দেওয়া হয়েছে আল্লাহ ছাড়া অন্য কিছুর জন্য। ইবরাহীম নাখঈ বলেন, এ ছিল জাহিলিয়্যাতের প্রথা: কেউ আত্মীয়কে সম্পদ দিত, যাতে তার সম্পদ বাড়ে। কুরতুবী এখানে একটা সতর্কতা জুড়ে দেন। আত্মীয়কে নিজের পায়ে দাঁড়াতে সাহায্য করার বিচার হয় নিয়ত দিয়ে। দুনিয়ার লোক-দেখানোর জন্য হলে তা আল্লাহর জন্য নয়। আত্মীয়তার হকের জন্য হলে তা তাঁরই চেহারার জন্য।"
          },
          {
            "en": "Ad-Dahhak narrowed the verse to one man. In at-Tabari's reports from him, the gift exchange is lawful for people generally, while wa la tamnun tastakthir (74:6) binds the Prophet ﷺ alone, who was to give only for Allah. Ibn Kathir glosses 74:6 for this view: do not give a gift wanting more than it. Al-Baghawi adds the same restriction to the majority reading, and al-Qurtubi records it under 'it has been said'.",
            "bn": "দাহহাক আয়াতটিকে একজন মানুষের মধ্যে সীমিত করেছেন। তাবারীর আনা তাঁর বর্ণনাগুলোতে উপহার দেওয়া-নেওয়া সাধারণ মানুষের জন্য হালাল, আর ওয়ালা তামনুন তাসতাকসির (৭৪:৬) কেবল নবী ﷺ-এর জন্য বাঁধা নিয়ম, যিনি দিতেন শুধু আল্লাহর জন্য। এ মতের জন্য ইবন কাসীর ৭৪:৬-এর অর্থ করেন: বেশি পাওয়ার আশায় কিছু দিয়ো না। বাগাভী সংখ্যাগরিষ্ঠের পাঠের সঙ্গেই এই সীমাবদ্ধতা জুড়ে দেন, আর কুরতুবী একে আনেন 'বলা হয়' শব্দে।"
          }
        ]
      },
      {
        "h": {
          "en": "Or the Forbidden Kind Itself",
          "bn": "নাকি নিষিদ্ধ রিবাই"
        },
        "p": [
          {
            "en": "A last reading takes the word at its usual weight. Al-Qurtubi records, under 'it has been said', that this is the forbidden riba, and that fa-la yarbu 'inda llah then means it is not judged to belong to its taker but to its owner. He adds as-Suddi: the verse came down about the riba of Thaqif, who practised it, as Quraysh did among them. Of the commentaries read here, al-Muyassar alone glosses the verse plainly as a loan given for riba, which Allah effaces; its verb, yamhaqu, is the verb of 2:276.",
            "bn": "শেষ পাঠটি শব্দটিকে নেয় তার চেনা ওজনেই। কুরতুবী 'বলা হয়' শব্দে উল্লেখ করেন, এ হলো নিষিদ্ধ রিবা। তখন ফালা ইয়ারবু ইনদাল্লাহর অর্থ দাঁড়ায়: যে নিয়েছে, তার নামে এ সম্পদের ফয়সালা হয় না, তা থাকে যার কাছ থেকে নেওয়া হয়েছে তারই। তিনি সুদ্দীর কথাও আনেন: আয়াতটি নাযিল হয়েছিল সাকীফের রিবা নিয়ে, তারা রিবার কারবার করত, আর কুরাইশও তাদের সঙ্গে তা করত। এখানে পড়া তাফসীরগুলোর মধ্যে কেবল মুয়াসসার সোজাসুজি বলে, এ হলো রিবার উদ্দেশ্যে দেওয়া ঋণ, যা আল্লাহ মুছে দেন। তার ক্রিয়াটি, ইয়ামহাকু, ২:২৭৬ আয়াতেরই ক্রিয়া।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the verse as aimed at gifts given to get more back, and a footnote by Muhammad Taqi 'Usmani gives the background. Many scholars hold that usury was forbidden in Madinah, and this verse is Makkan, so some read riba here as a gift to a relative made to get a costlier gift back. Others take it in al-Baqara's sense: usury was forbidden in Makkah too, and enforced as law in Madinah. The author, the footnote says, reconciled the two: the verse aims at the gift custom, and calls it riba to mark it as akin to usury.",
            "bn": "মাআরিফুল কুরআন আয়াতটিকে পড়ে বেশি ফেরত পাওয়ার আশায় দেওয়া উপহারের প্রসঙ্গে, আর মুহাম্মাদ তাকী উসমানীর এক পাদটীকা পেছনের প্রশ্নটা খুলে বলে। বহু আলেমের মতে সুদ নিষিদ্ধ হয়েছে মদীনায়, অথচ এ আয়াত মক্কী। তাই কেউ কেউ এখানে রিবা বলতে বোঝেন আত্মীয়কে দেওয়া এমন উপহার, যার বদলে আরও দামি উপহার পাওয়ার আশা থাকে। অন্যেরা শব্দটিকে নেন সূরা বাকারার অর্থেই। তাঁদের মতে সুদ মক্কাতেও নিষিদ্ধ ছিল, রাষ্ট্রীয় আইন হিসেবে কার্যকর হয়েছে মদীনায়। পাদটীকা জানায়, লেখক দুই মত মিলিয়েছেন এভাবে: আয়াতের সরাসরি লক্ষ্য উপহারের ওই প্রথা, আর রিবা নাম দিয়ে বোঝানো হয়েছে, প্রথাটি সুদেরই সমতুল্য।"
          },
          {
            "en": "The commentators leave the matter divided, and so does this page: at-Tabari's preference and al-Baghawi's majority on the gift side, al-Qurtubi's unnamed view, as-Suddi and al-Muyassar on the side of forbidden riba, and narrower lines between. On every reading the contrast holds: what is given to grow among people, and what is given for His Face.",
            "bn": "তাফসীরকারেরা বিষয়টি বিভক্তই রেখেছেন, এ লেখাও তাই রাখছে। উপহারের পক্ষে তাবারীর পছন্দ আর বাগাভীর সংখ্যাগরিষ্ঠ। নিষিদ্ধ রিবার পক্ষে কুরতুবীর নামহীন মত, সুদ্দী আর মুয়াসসার। মাঝখানে আরও সরু কয়েকটি রেখা। তবে যে পাঠই ধরা হোক, তুলনাটা টিকে থাকে: মানুষের মাঝে বাড়ার জন্য যা দেওয়া হয়, আর তাঁর চেহারার জন্য যা দেওয়া হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Reciters Part",
          "bn": "কারীরা যেখানে আলাদা"
        },
        "p": [
          {
            "en": "The reciters differ on two words. Most read ataytum, with the long vowel: what you gave. Ibn Kathir, here the Makkan reciter and not the commentator, read atitum without it, and al-Qurtubi adds Mujahid and Humayd: what you did of riba, as one says atayta sawaban, you did right. Al-Baghawi says the meaning comes back to the same. In the second clause, al-Qurtubi notes, all read the long vowel.",
            "bn": "দুটি শব্দে কারীদের পড়া আলাদা। বেশির ভাগ পড়েন আতাইতুম, দীর্ঘ স্বরে: তোমরা যা দিয়েছ। ইবন কাসীর, এখানে যিনি মক্কার কারী, তাফসীরকার নন, পড়েছেন আতীতুম, দীর্ঘ স্বর ছাড়া। কুরতুবী তাঁর সঙ্গে যোগ করেন মুজাহিদ ও হুমাইদকে। তখন অর্থ হয়: রিবার যে কাজ তোমরা করেছ, যেমন বলা হয় আতাইতা সাওয়াবান, তুমি ঠিক কাজ করেছ। বাগাভী বলেন, ঘুরে অর্থ একই জায়গায় দাঁড়ায়। কুরতুবী জানান, দ্বিতীয় বাক্যে সবাই দীর্ঘ স্বরেই পড়েন।"
          },
          {
            "en": "The other word is li-yarbuwa, so that the riba grows. At-Tabari gives it to the reciters of Kufa, Basra and some of Makkah, and li-turbu, so that you grow, to those of Madinah. Al-Baghawi adds Ya'qub, and al-Qurtubi names Nafi' alone of the seven, with Ibn 'Abbas, al-Hasan, Qatada and ash-Sha'bi. At-Tabari accepts both readings, their meanings being close: when owners grow wealth, the wealth grows. The mushaf text printed here reads ataytum and li-yarbuwa.",
            "bn": "অন্য শব্দটি লিয়ারবুওয়া, যাতে রিবা বাড়ে। তাবারী এ পড়া দেন কুফা, বসরা আর মক্কার কিছু কারীর নামে। মদীনার কারীরা পড়েন লিতুরবু, যাতে তোমরা বাড়ো। বাগাভী এঁদের সঙ্গে ইয়াকূবকে যোগ করেন, আর কুরতুবীর হিসাবে সাতজন কারীর মধ্যে কেবল নাফে' এভাবে পড়েছেন, সঙ্গে ইবন আব্বাস, হাসান, কাতাদা ও শা'বী। তাবারী দুটি পড়াই গ্রহণ করেন, কারণ অর্থ কাছাকাছি: মালিকেরা সম্পদ বাড়ালে সম্পদই বাড়ে। এখানে ছাপা মুসহাফের পাঠে আছে আতাইতুম আর লিয়ারবুওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "The People of Multiples",
          "bn": "বহুগুণের মালিকেরা"
        },
        "p": [
          {
            "en": "Al-mud'ifun has a wide reach. At-Tabari: those with the double of reward, on the pattern of the Arabs calling a people musminin when their camels have fattened. Al-Baghawi: the mud'if owns multiples of good deeds, ten for each. Al-Qurtubi gives two views, deeds multiplied, or people of multiples in good and bliss, and cites 2:245 and 2:265. He also notes the turn from you to those, fa-ula'ika, as in 10:22. As-Sa'di: those whose spending grows with Allah, and He grows it until it becomes a great deal.",
            "bn": "আল-মুদইফূন শব্দের পরিধি বড়। তাবারী: যাদের জন্য আছে দ্বিগুণ সওয়াব। উট মোটাতাজা হলে আরবরা কোনো গোত্রকে বলে মুসমিনীন, শব্দটির গড়ন সেরকম। বাগাভী: মুদইফ মানে বহুগুণ নেকির মালিক, প্রতিটি নেকির বদলে দশটি। কুরতুবী দুই মত আনেন: তাদের আমল বহুগুণ করা হয়, অথবা কল্যাণ আর নিয়ামতে তারা বহুগুণের অধিকারী। সঙ্গে তিনি ২:২৪৫ ও ২:২৬৫ উল্লেখ করেন। তিনি এটাও দেখান, আয়াত 'তোমরা' থেকে সরে বলে 'তারা', ফা উলাইকা, যেমন ১০:২২-এ। সা'দী: যাদের খরচ আল্লাহর কাছে বাড়ে, আর তিনি তা বাড়াতে থাকেন, শেষে তা অনেক হয়ে দাঁড়ায়।"
          },
          {
            "en": "Ibn Kathir cites a narration 'in the Sahih', without a number. Muslim records it (1014) from Abu Huraira (RA) in several wordings, one of which reads: \"If anyone gives as Sadaqa the equivalent of a date from that (earning) earned honestly, for Allah accepts that which is lawful, the Lord would accept it with His Right Hand, and even if it is a date, it would foster in the Hand of the lord, as one of you fosters his colt, till it becomes bigger than a mountain.\" Muslim gives it no separate grading. Its Arabic verb for fostering, tarbu, is this verse's verb.",
            "bn": "ইবন কাসীর এখানে একটি বর্ণনা জুড়ে দেন, বলেন তা 'সহীহে' আছে, তবে নম্বর দেন না। মুসলিম (১০১৪) আবু হুরাইরা (রাঃ) থেকে এটি কয়েকটি ভাষ্যে এনেছেন, তার একটি এরকম: “কেউ যদি হালাল উপার্জন থেকে একটি খেজুরের সমান সাদাকা করে, আর আল্লাহ তো হালাল ছাড়া কবুল করেন না, তবে রব তা ডান হাতে গ্রহণ করেন। একটি খেজুর হলেও তা রবের হাতে বাড়তে থাকে, যেমন তোমাদের কেউ তার ঘোড়ার বাচ্চা লালন করে, শেষে তা পাহাড়ের চেয়েও বড় হয়ে যায়।” মুসলিম এর আলাদা কোনো মান উল্লেখ করেননি। 'বাড়তে থাকে' কথাটির আরবি ক্রিয়া তারবু, এ আয়াতেরই ক্রিয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "When a Gift Expects Payment",
          "bn": "যে উপহার দাম চায়"
        },
        "p": [
          {
            "en": "Al-Qurtubi also treats the verse as law. Ibn al-'Arabi says its plain subject is the one who gives seeking more from people's wealth in return. Al-Muhallab records the scholars' difference over a giver who says afterwards that he wanted a return. Malik: if someone like him would seek one from such a recipient, as the poor from the rich or a servant from his master, he has it; this is one of ash-Shafi'i's two views. Abu Hanifa: none unless stipulated, ash-Shafi'i's other view; on that side a gift for return is void, a sale at an unknown price.",
            "bn": "কুরতুবী আয়াতটিকে আইনের প্রশ্ন হিসেবেও দেখেন। ইবনুল আরাবী বলেন, আয়াতের সরাসরি বিষয় সেই ব্যক্তি, যে প্রতিদানে মানুষের সম্পদ থেকে বাড়তি চেয়ে দান করে। মুহাল্লাব আলেমদের মতভেদ তুলে ধরেন এমন দাতাকে নিয়ে, যে পরে বলে, আমি আসলে বিনিময় চেয়েছিলাম। মালিক বলেন, তার মতো লোক যদি এমন গ্রহীতার কাছে বিনিময় আশা করে, যেমন গরিব ধনীর কাছে বা খাদেম মনিবের কাছে, তবে সে তা পাবে। শাফেয়ীর দুই মতের একটি এটাই। আবু হানীফা বলেন, শর্ত না করলে কিছুই পাবে না, শাফেয়ীর অন্য মতও তাই। এ পক্ষের মতে বিনিময়ের আশায় দেওয়া উপহার বাতিল, কারণ তা অজানা দামের বেচাকেনা।"
          },
          {
            "en": "Al-Qurtubi calls Malik's side 'ours' and cites the Muwatta': 'Umar (RA) held that whoever gives a gift he means for a return keeps his claim on it until he is satisfied. 'Ali (RA) divided gifts into three: for the Face of Allah, for people's faces, and for a return. From these al-Qurtubi draws three states. The giver seeking Allah's Face has his reward by Allah's grace, citing this verse; the giver seeking show gains nothing in either world, citing 2:264; the giver seeking a return gets what he sought. He grounds this in the hadith on intentions (al-Bukhari 1).",
            "bn": "কুরতুবী মালিকের মতকে বলেন 'আমাদের' মত, আর মুয়াত্তা থেকে উমার (রাঃ)-এর কথা আনেন: যে বিনিময়ের উদ্দেশ্যে উপহার দেয়, সন্তুষ্ট না হওয়া পর্যন্ত উপহারের উপর তার দাবি থেকে যায়। আলী (রাঃ) উপহারকে তিনটি ভাগে ভাগ করেছেন: আল্লাহর চেহারার জন্য, মানুষের চেহারার জন্য, আর বিনিময়ের জন্য। এ থেকে কুরতুবী দাতার তিন অবস্থা বের করেন। যে আল্লাহর চেহারা চায়, আল্লাহর অনুগ্রহে সে সওয়াব পায়, প্রমাণ হিসেবে তিনি এ আয়াতই আনেন। যে লোক দেখাতে দেয়, দুনিয়া-আখিরাত কোথাও সে কিছু পায় না, আর এখানে তিনি ২:২৬৪ আনেন। যে বিনিময় চায়, সে যা চেয়েছে তা-ই পায়। এর ভিত্তি তিনি দেন নিয়তের হাদীসে (বুখারী ১)।"
          }
        ]
      },
      {
        "h": {
          "en": "Gift or Sadaqa?",
          "bn": "হাদিয়া, নাকি সাদাকা?"
        },
        "p": [
          {
            "en": "Al-Qurtubi also places here a report in an-Nasa'i's Sunan (3758) from 'Abdur-Rahman bin 'Alqamah Ath-Thaqafi: \"The delegation of Thaqif came to the Messenger of Allah, bringing a gift with them. He said: 'Is it a gift or charity?' If it was a gift it would be for the sake of the Messenger of Allah and to have their needs met, and if it was charity then it would be in the cause of Allah. They said: 'It is a gift.' So he accepted it from them, and sat with them, and they asked questions, until he prayed Zuhr with 'Asr.\" An-Nasa'i gives it no grading.",
            "bn": "কুরতুবী এখানে নাসাঈর সুনান (৩৭৫৮) থেকে আব্দুর রহমান ইবন আলকামা সাকাফীর একটি বর্ণনাও আনেন: “সাকীফের প্রতিনিধিদল আল্লাহর রাসূল ﷺ-এর কাছে এল, সঙ্গে একটি উপহার। তিনি জিজ্ঞেস করলেন: এটা কি হাদিয়া, নাকি সাদাকা? হাদিয়া হলে তা আল্লাহর রাসূলের সন্তুষ্টি আর প্রয়োজন পূরণের জন্য, আর সাদাকা হলে তা আল্লাহর পথে। তারা বলল: হাদিয়া। তিনি তা গ্রহণ করলেন, তাদের সঙ্গে বসলেন, তারা প্রশ্ন করল, এভাবে তিনি যোহর আর আসর একসঙ্গে পড়লেন।” নাসাঈ এর কোনো মান উল্লেখ করেননি।"
          },
          {
            "en": "Ma'arif al-Qur'an gives an example of its own: the custom, at weddings especially, of noting what one gave a relative in the hope of an equal or larger gift back when one's own turn comes. For a giver to expect a return, it says, is contemptible and forbidden in this verse, a harder word than Tawus's 'no sin'. The receiver, though, should give back of his own accord when an occasion comes, without making it look like repayment, as the Prophet ﷺ did; that report is quoted at 12:62.",
            "bn": "মাআরিফুল কুরআন নিজের একটা উদাহরণ দেয়: বিশেষ করে বিয়েশাদিতে আত্মীয়কে কে কী দিল তা টুকে রাখার প্রথা, এই আশায় যে নিজের পালা এলে সমান বা আরও বড় উপহার ফেরত আসবে। তার মতে দাতার বিনিময় আশা করা ঘৃণ্য, আর এ আয়াতে তা নিষিদ্ধ। তাউসের 'গুনাহ নেই' কথার চেয়ে এ অনেক কড়া। তবে যে উপহার পেল, সুযোগ এলে নিজে থেকেই তার কিছু ফিরিয়ে দেওয়া উচিত, এমনভাবে যেন তা শোধ বলে মনে না হয়। নবী ﷺ এমনই করতেন, সে বর্ণনা ১২:৬২-এ উদ্ধৃত আছে।"
          },
          {
            "en": "As-Sa'di reads zakat here as giving that purifies the giver of base traits and his wealth of stinginess, and adds that giving for rank or show does not grow with Allah either, lacking sincerity; his rule on debts and dependants is discussed at 92:18. The verse weighs intentions, which only Allah sees, and licenses no one to judge why another gave. Before a gift leaves the hand, the question is what it is meant to bring back. If the answer is the Face of Allah, even a date may outgrow a mountain.",
            "bn": "সা'দী এখানে যাকাত বোঝেন এমন দান হিসেবে, যা দাতাকে হীন স্বভাব থেকে আর তার সম্পদকে কৃপণতা থেকে পবিত্র করে। তিনি যোগ করেন, পদমর্যাদা বা লোক দেখানোর জন্য দেওয়াও আল্লাহর কাছে বাড়ে না, কারণ তাতে ইখলাস নেই। দেনা আর পোষ্যদের নিয়ে তাঁর নিয়মটির আলোচনা আছে ৯২:১৮-এ। আয়াত ওজন করে নিয়ত, যা দেখেন কেবল আল্লাহ। অন্য কেউ কেন দিল, তার বিচার করার অনুমতি এ আয়াত কাউকে দেয় না। উপহার হাত থেকে বেরোনোর আগে প্রশ্ন একটাই: এটা ফেরত কী আনবে বলে দিচ্ছি? জবাব যদি হয় আল্লাহর চেহারা, তবে একটি খেজুরও পাহাড়কে ছাড়িয়ে যেতে পারে।"
          }
        ]
      }
    ]
  },
  "30:40": {
    "sections": [
      {
        "h": {
          "en": "One Name, Four Verbs",
          "bn": "এক নাম, চার কাজ"
        },
        "p": [
          {
            "en": "Allahu alladhi khalaqakum thumma razaqakum thumma yumitukum thumma yuhyikum: Allah is He who created you, then provided for you, then will cause you to die, then will give you life. The sentence opens on the Name. Al-Qurtubi notes its build, a subject and then what is said of it, and says that the speech returns here to making the case against those who set up partners: He is the Creator and the Provider, who gives death and gives life.",
            "bn": "আল্লাহুল্লাযী খালাকাকুম সুম্মা রাযাকাকুম সুম্মা ইউমীতুকুম সুম্মা ইউহয়ীকুম: আল্লাহই তোমাদের সৃষ্টি করেছেন, তারপর রিযিক দিয়েছেন, তারপর তোমাদের মৃত্যু দেবেন, তারপর জীবন দেবেন। বাক্যের শুরুতেই তাঁর নাম। কুরতুবী বাক্যের গড়নটা ধরিয়ে দেন: আগে যাঁর কথা, তারপর তাঁর সম্পর্কে যা বলা হচ্ছে। তিনি বলেন, কথা এখানে আবার ফিরে এসেছে মুশরিকদের বিরুদ্ধে দলিলে: আল্লাহই স্রষ্টা, রিযিকদাতা, তিনিই মৃত্যু দেন, তিনিই জীবন দেন।"
          },
          {
            "en": "At-Tabari hears the opening as an address: Allah, O people, the One for whom alone worship is fitting and for whom none else should have it, He is the one who did this. The words are spoken to the idolaters, he says, to let them see the ugliness of what they were doing. Al-Muyassar widens the call to O people. Between each act and the next stands thumma, then. A whole human story, from before birth to after the grave, is told in four steps, and one Name carries all of them.",
            "bn": "তাবারী শুরুটাকে শোনেন সম্বোধন হিসেবে: হে লোকেরা, আল্লাহ, ইবাদত শুধু যাঁর জন্যই মানায়, অন্য কারও জন্য যা হওয়া উচিত নয়, এসব তিনিই করেছেন। তাঁর মতে কথাগুলো মুশরিকদের বলা, যাতে তারা নিজেদের কাজের কদর্যতা চিনতে পারে। মুয়াসসার ডাকটাকে ছড়িয়ে দেয়: হে মানুষ। এক কাজ থেকে আরেক কাজের মাঝখানে বসেছে সুম্মা, তারপর। জন্মের আগে থেকে কবরের পর পর্যন্ত মানুষের পুরো কাহিনি চারটি ধাপে বলা হয়ে গেল, আর সব কটি ধাপ বহন করছে একটিই নাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Before You Owned a Thing",
          "bn": "যখন আপনার কিছুই ছিল না"
        },
        "p": [
          {
            "en": "At-Tabari gives each of the first two acts its before. He created you, wa lam takunu shay'an, when you were not anything. Then He provided for you and bestowed on you, wa lam takunu tamlikuna qabla dhalik, when before that you had owned nothing. Each gift is measured against the emptiness it came into. Existence was given to what did not exist, and belongings to those who had nothing to call their own.",
            "bn": "প্রথম দুটি কাজের আগে কী ছিল, তাবারী তা বলে দেন। তিনি তোমাদের সৃষ্টি করেছেন, ওয়া লাম তাকূনূ শাইআন, যখন তোমরা কিছুই ছিলে না। তারপর রিযিক দিয়েছেন, সম্পদ হাতে তুলে দিয়েছেন, ওয়া লাম তাকূনূ তামলিকূনা কাবলা যালিক, অথচ এর আগে তোমরা কোনো কিছুর মালিক ছিলে না। প্রতিটি দানের মাপ সেই শূন্যতা দিয়ে, যেখানে তা এসে পৌঁছেছে। যার অস্তিত্বই ছিল না সে অস্তিত্ব পেল, আর যার নিজের বলতে কিছু ছিল না সে পেল সম্পদ।"
          },
          {
            "en": "This changes how a possession looks. We usually start from what we have and notice what is missing. At-Tabari's two short clauses start from the other end, from the time when there was no one there to have anything. Al-Muyassar places the providing fi hadhihi l-hayah, in this life, so it takes in everything a person has lived on since. As-Sa'di puts the point in one word, al-munfarid: in creating you, providing for you, giving you death and giving you life, He stands alone.",
            "bn": "এতে নিজের জিনিসপত্রের দিকে তাকানোর চোখটাই বদলে যায়। আমরা সাধারণত হিসাব শুরু করি যা আছে তা থেকে, তারপর চোখে পড়ে কী নেই। তাবারীর ছোট দুটি বাক্য শুরু করে উল্টো দিক থেকে, সেই সময় থেকে যখন কিছু পাওয়ার মতো কেউই ছিল না। মুয়াসসার রিযিক দেওয়াকে রাখে ফী হাযিহিল হায়াহ, এই জীবনে। অর্থাৎ জন্মের পর থেকে মানুষ যা কিছুর উপর বেঁচে আছে, সবই এর ভেতরে। সা'দী একটি শব্দে বলেন, আল-মুনফারিদ: সৃষ্টি, রিযিক, মৃত্যু আর জীবন দেওয়ায় তিনি একা।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowledge, Sight, Strength, Then Wealth",
          "bn": "আগে জ্ঞান-দৃষ্টি-শক্তি, পরে সম্পদ"
        },
        "p": [
          {
            "en": "Ibn Kathir fills the word provided with a scene every family has watched. He brings the human being out of his mother's belly naked, with no knowledge, no hearing, no sight and no strength. Afterwards He provides him with all of that, and with furnishings, clothing, wealth, possessions and earnings. The list is wider than food and wider than money. Knowledge, hearing, sight and strength come first in it; wealth and earnings come at the end.",
            "bn": "রিযিক দেওয়ার কথাটাকে ইবন কাসীর এমন এক দৃশ্যে ভরে তোলেন, যা প্রতিটি পরিবার দেখেছে। আল্লাহ মানুষকে মায়ের পেট থেকে বের করেন উলঙ্গ অবস্থায়। তার না আছে জ্ঞান, না শ্রবণ, না দৃষ্টি, না শক্তি। পরে তিনি তাকে এর সবই দেন, সঙ্গে দেন আসবাব, পোশাক, টাকাপয়সা, সহায়সম্পত্তি আর রোজগার। তালিকাটা খাবারের চেয়ে বড়, টাকার চেয়েও বড়। জ্ঞান, শ্রবণ, দৃষ্টি আর শক্তি সেখানে সবার আগে, সম্পদ আর রোজগার আসে শেষে।"
          },
          {
            "en": "Another verse, 16:78, says nearly the same: Allah brought you out of your mothers' bellies not knowing a thing, and gave you hearing, sight and hearts, so that you might give thanks. Set beside it, Ibn Kathir's list means that nobody's provision began with a wage. Someone who owns very little has still been provided for, in whatever he has of sight, hearing, understanding and strength. That does not make need less real or hunger lighter. It means the giving started long before the counting did.",
            "bn": "১৬:৭৮ আয়াতেও প্রায় একই কথা: আল্লাহ তোমাদের মায়ের পেট থেকে বের করেছেন, তখন তোমরা কিছুই জানতে না, আর তোমাদের দিয়েছেন শ্রবণ, দৃষ্টি ও অন্তর, যাতে তোমরা শোকর করো। এর পাশে রাখলে ইবন কাসীরের তালিকা থেকে বোঝা যায়, কারও রিযিকই বেতন দিয়ে শুরু হয়নি। যার হাতে সম্পদ খুব সামান্য, তাকেও দেওয়া হয়েছে, দৃষ্টি, শ্রবণ, বোধ আর শক্তির যতটুকু তার আছে ততটুকুর ভেতরেই। এতে অভাব মিথ্যা হয়ে যায় না, ক্ষুধাও হালকা হয় না। কথাটা শুধু এই: আমরা গুনতে শেখার অনেক আগে থেকেই দেওয়া চলছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Earnings Are on the List",
          "bn": "রোজগারও সেই তালিকায়"
        },
        "p": [
          {
            "en": "Ibn Kathir's list closes with al-makasib, earnings. What a person works for is counted among the things given, beside the sight and strength he works with. At-Tabari sets a second verb beside the providing, khawwalakum, He bestowed on you. Neither of them says how much anyone will receive, and neither calls a small share a sign of weak faith. So the verse should never be turned into a rebuke for someone lying awake over rent, medicine or the next meal. Worry about provision is not a verdict on anyone's faith.",
            "bn": "ইবন কাসীরের তালিকা শেষ হয় আল-মাকাসিব দিয়ে, মানে রোজগার। মানুষ খেটে যা পায়, সেটাও এখানে দেওয়া জিনিসের মধ্যে গোনা, যে দৃষ্টি আর শক্তি দিয়ে সে খাটে তার পাশেই। তাবারী রিযিক দেওয়ার পাশে আরেকটি শব্দ বসান, খাওওয়ালাকুম, তিনি তোমাদের হাতে তুলে দিয়েছেন। কে কতটুকু পাবে, দুজনের কেউ তা বলেন না। কম পাওয়াকে দুর্বল ঈমানের চিহ্নও কেউ বলেন না। তাই ঘরভাড়া, ওষুধ বা পরের বেলার খাবারের চিন্তায় যার রাতে ঘুম আসে না, তাকে বকার জন্য এ আয়াত কখনো টেনে আনা চলে না। রিযিক নিয়ে দুশ্চিন্তা কারও ঈমানের রায় নয়।"
          },
          {
            "en": "Ibn Kathir also brings a report here from Imam Ahmad, by way of two brothers, Habba and Sawa', the sons of Khalid (RA). Its topic is hope in Allah's provision. Ibn Majah records it too (4165). Ibn Kathir does not grade it, and no grading stands beside it in the text of Ibn Majah read here. So it is only mentioned, as in the reflection on 51:57, and nothing is built on it. The other commentaries read here attach no narration from the Prophet ﷺ to this verse, and its meaning does not depend on this report.",
            "bn": "ইবন কাসীর এখানে ইমাম আহমাদ থেকে একটি বর্ণনাও আনেন, খালিদের দুই ছেলে হাব্বা ও সাওয়া (রাঃ)-এর সূত্রে। এর বিষয় আল্লাহর রিযিকের আশা। ইবন মাজাহও এটি বর্ণনা করেছেন (৪১৬৫)। ইবন কাসীর এর মান বলেননি। ইবন মাজাহর যে পাঠ এখানে দেখা হয়েছে, সেখানেও এর পাশে কোনো মান লেখা নেই। তাই ৫১:৫৭ আয়াতের আলোচনার মতো এখানেও শুধু উল্লেখ রইল, এর উপর কিছু দাঁড় করানো হয়নি। এখানে দেখা অন্য তাফসীরগুলো আয়াতটির সঙ্গে নবী ﷺ-এর কোনো বর্ণনা যুক্ত করে না, আর আয়াতের অর্থও এই বর্ণনার উপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Two Acts Still Ahead",
          "bn": "যে দুটি কাজ এখনো বাকি"
        },
        "p": [
          {
            "en": "The first two acts lie behind whoever hears the verse, and the next two lie ahead. Thumma yumitukum: at-Tabari says, He causes you to die after having created you alive; Ibn Kathir, after this life; al-Muyassar, when your appointed terms run out. Thumma yuhyikum: at-Tabari says, He gives you life after your death for the raising of the Resurrection, and he brings the same from Qatada, for the raising after death. Al-Muyassar adds what it is for: He raises you from the graves alive, for the reckoning and the recompense.",
            "bn": "আয়াতটি যে শুনছে, প্রথম দুটি কাজ তার পেছনে, পরের দুটি সামনে। সুম্মা ইউমীতুকুম: তাবারী বলেন, জীবিত সৃষ্টি করার পর তিনি তোমাদের মৃত্যু দেন। ইবন কাসীর বলেন, এই জীবনের পর। মুয়াসসার বলে, তোমাদের নির্ধারিত আয়ু ফুরালে। সুম্মা ইউহয়ীকুম: তাবারী বলেন, মৃত্যুর পর কিয়ামতের পুনরুত্থানের জন্য তিনি তোমাদের জীবন দেবেন। কাতাদা থেকেও তিনি একই কথা আনেন: মৃত্যুর পর পুনরুত্থানের জন্য। মুয়াসসার উদ্দেশ্যটাও বলে দেয়: তিনি তোমাদের কবর থেকে জীবিত ওঠাবেন, হিসাব আর প্রতিদানের জন্য।"
          },
          {
            "en": "On these four acts the commentators read here do not differ. What the order does is let the known stand beside the unseen. Whoever heard this verse knew that he was alive, that he had been fed, and that people die. The fourth act is the one this surah shows people denying (30:16), and it comes in the same sentence, from the same Name, in the same even tone as the first. The verse does not stop to argue for it. It simply goes on counting.",
            "bn": "এই চারটি কাজ নিয়ে এখানে দেখা তাফসীরকারদের মধ্যে কোনো মতভেদ নেই। ক্রমটা যা করে তা হলো, জানা জিনিসকে অদেখা জিনিসের পাশে দাঁড় করায়। যে এ আয়াত শুনেছে, সে জানত যে সে বেঁচে আছে, খেতে পেয়েছে, আর মানুষ একদিন মারা যায়। চতুর্থ কাজটিই সেই কাজ, যা মানুষ অস্বীকার করছিল বলে এ সূরা জানায় (৩০:১৬)। অথচ সেটাও আসে একই বাক্যে, একই নামের সঙ্গে, প্রথমটির মতোই শান্ত সুরে। আয়াত এর জন্য আলাদা করে তর্কে থামে না। শুধু গুনে যেতে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Does Any of Them Do Any?",
          "bn": "কেউ কি এর একটাও করে?"
        },
        "p": [
          {
            "en": "Then the verse turns and asks: hal min shuraka'ikum man yaf'alu min dhalikum min shay', is there among your partners anyone who does anything of that? At-Tabari spells it out: is there among your gods and idols any that does this, so that it creates, or provides, or gives death, or raises the dead? He calls it taqri', a rebuke. Al-Qurtubi says it comes in the form of a question, and supplies the answer: he does not. Qatada answers with an oath: la wallah, no, by Allah.",
            "bn": "এরপর আয়াত ঘুরে দাঁড়িয়ে প্রশ্ন করে: হাল মিন শুরাকাইকুম মান ইয়াফআলু মিন যালিকুম মিন শাই, তোমাদের শরীকদের মধ্যে কি এমন কেউ আছে, যে এর কোনো কিছু করে? তাবারী খুলে বলেন: তোমাদের উপাস্য আর মূর্তিগুলোর মধ্যে কি কেউ এর কিছু করে, যে সৃষ্টি করবে, বা রিযিক দেবে, বা মৃত্যু দেবে, বা মৃতকে ওঠাবে? তিনি একে বলেন তাকরী', তিরস্কার। কুরতুবী বলেন, কথাটা এসেছে প্রশ্নের ভঙ্গিতে, আর উত্তরটা নিজেই জুড়ে দেন: সে করে না। কাতাদার উত্তর কসম খেয়ে: লা ওয়াল্লাহ, না, আল্লাহর কসম।"
          },
          {
            "en": "The question asks for very little. It does not ask who does all four, only who does min shay', any of it at all. Ibn Kathir: not one of them is able to do any of that; Allah alone is independent in creating and providing, in giving life and giving death. As-Sa'di says the ones they call upon have no hand in these things bi-wajhin mina l-wujuh, in any way whatever. Where 30:28 argued by a likeness drawn from the hearers' own households, this verse uses no likeness, only a list of deeds.",
            "bn": "প্রশ্নটা চায় খুব সামান্য। চারটি কাজই কে করে, তা জিজ্ঞেস করে না। জিজ্ঞেস করে মিন শাই, এর কোনো একটা কিছুও কে করে। ইবন কাসীর: তাদের কেউই এর কিছু করতে পারে না। সৃষ্টি আর রিযিকে, জীবন আর মৃত্যু দেওয়ায় আল্লাহ একাই স্বয়ংসম্পূর্ণ। সা'দী বলেন, যাদের তারা ডাকে, এসব ব্যাপারে তাদের কোনো হাত নেই বিওয়াজহিম মিনাল উজূহ, কোনো দিক থেকেই না। ৩০:২৮ আয়াত শ্রোতাদের নিজেদের ঘর থেকে উপমা টেনে যুক্তি দিয়েছিল। এখানে কোনো উপমা নেই, আছে শুধু কাজের তালিকা।"
          },
          {
            "en": "At-Tabari then says what the question is for. Its meaning is that their partners do none of this, so how can one who does none of it be worshipped besides Allah? As-Sa'di asks the same in his own words: how do they join to the One who is alone in these acts those who have no part in them? The argument runs from deed to worship. Whoever made you, feeds you, and holds your death and your return is the One to whom your worship belongs.",
            "bn": "প্রশ্নটা কিসের জন্য, তাবারী এরপর সেটা বলেন। এর অর্থ হলো, তাদের শরীকেরা এর কিছুই করে না। তাহলে যে এর কিছুই করে না, আল্লাহকে ছেড়ে তার ইবাদত হয় কী করে? সা'দীও নিজের ভাষায় একই প্রশ্ন তোলেন: এসব কাজে যিনি একা, তাঁর সঙ্গে তারা এমন কাউকে কীভাবে শরীক করে, এসবে যার কোনো অংশই নেই? যুক্তিটা চলে কাজ থেকে ইবাদতের দিকে। যিনি আপনাকে বানিয়েছেন, খাওয়াচ্ছেন, আপনার মৃত্যু আর ফিরে ওঠা যাঁর হাতে, আপনার ইবাদতও তাঁরই পাওনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Partners of Their Own Naming",
          "bn": "তাদেরই দেওয়া নামের শরীক"
        },
        "p": [
          {
            "en": "The verse says shuraka'ikum, your partners. It does not call them His. Al-Qurtubi gives the reason they are ascribed to the people: they used to name them gods and partners, and set aside for them some of their wealth. Ibn Kathir glosses them as those whom you worship besides Allah, and at-Tabari as the gods and idols you make partners to Him in your worship. In all three the partnership lives in one place only, in what people said and what people did.",
            "bn": "আয়াত বলে শুরাকাইকুম, তোমাদের শরীকেরা। তাঁর শরীক বলে না। এদের কেন মানুষের দিকে সম্বন্ধ করা হলো, কুরতুবী তার কারণ দেন: তারাই এদের উপাস্য ও শরীক নাম দিত, আর নিজেদের সম্পদ থেকে এদের জন্য ভাগ রাখত। ইবন কাসীরের ব্যাখ্যায় এরা হলো আল্লাহকে ছেড়ে তোমরা যাদের ইবাদত করো। তাবারীর ব্যাখ্যায়, যেসব উপাস্য আর মূর্তিকে তোমরা ইবাদতে তাঁর শরীক বানাও। তিনজনের কথাতেই এই শরিকানা থাকে শুধু একটা জায়গায়, মানুষের মুখের কথায় আর মানুষের কাজে।"
          },
          {
            "en": "The second half of al-Qurtubi's reason sits close to the verse's second act. The wealth they set aside was itself provision: He provided for you, the verse has just said, and out of that a portion went to those who had provided nothing. The custom is told in the reflection on 6:136. Joining it to this verse's razaqakum is our own observation, not his. Yet it leaves anyone a fair question: when something good reaches me, whom do I thank for it, and where does it go from my hand?",
            "bn": "কুরতুবীর বলা কারণের দ্বিতীয় অংশটা আয়াতের দ্বিতীয় কাজের একেবারে গা ঘেঁষে আছে। যে সম্পদ তারা আলাদা করে রাখত, সেটাও তো রিযিক। আয়াত এইমাত্র বলল, তিনি তোমাদের রিযিক দিয়েছেন। আর সেখান থেকেই ভাগ চলে যেত তাদের কাছে, যারা কিছুই দেয়নি। সেই প্রথার কথা আছে ৬:১৩৬ আয়াতের আলোচনায়। এ আয়াতের রাযাকাকুম শব্দের সঙ্গে তাকে মেলানোটা আমাদের নিজেদের লক্ষ করা, কুরতুবীর কথা নয়। তবু প্রশ্নটা যে কারও জন্য খাটে: ভালো কিছু হাতে এলে আমি কাকে ধন্যবাদ দিই, আর আমার হাত থেকে তা কোথায় যায়?"
          }
        ]
      },
      {
        "h": {
          "en": "He Clears His Own Name",
          "bn": "নিজের পবিত্রতা নিজেই ঘোষণা"
        },
        "p": [
          {
            "en": "The verse does not wait for the listeners to reply. Subhanahu wa ta'ala 'amma yushrikun: glory be to Him, and high is He above what they associate. At-Tabari says Allah here cleared Himself of the falsehood they had invented about Him by claiming that their gods were His partners; subhanahu declares Him free of it, and ta'ala sets Him high above it. He then brings Qatada's short comment: yusabbihu nafsahu idh qila 'alayhi l-buhtan, He glorifies Himself when slander is spoken of Him.",
            "bn": "আয়াত শ্রোতাদের জবাবের জন্য বসে থাকে না। সুবহানাহু ওয়া তাআলা আম্মা ইউশরিকূন: তিনি পবিত্র, আর তারা যা শরীক করে তিনি তার অনেক ঊর্ধ্বে। তাবারী বলেন, তাদের উপাস্যরা আল্লাহর শরীক, এই দাবি করে তারা তাঁর নামে যে মিথ্যা বানিয়েছিল, আল্লাহ এখানে নিজেকে তা থেকে মুক্ত ঘোষণা করলেন। সুবহানাহু বলে, তিনি এসব থেকে পবিত্র। তাআলা বলে, তিনি এসবের বহু ওপরে। এরপর তিনি কাতাদার ছোট্ট মন্তব্যটা আনেন: ইউসাব্বিহু নাফসাহু ইয কীলা আলাইহিল বুহতান, তাঁর নামে অপবাদ দেওয়া হলে তিনি নিজের পবিত্রতা ঘোষণা করেন।"
          },
          {
            "en": "What is He cleared of? Al-Qurtubi lists rivals, opposites, a consort and children. Ibn Kathir lists a partner, a peer, an equal, a child or a parent. He is al-Ahad, al-Fard, as-Samad, Ibn Kathir writes, the Single, the Unique, the Self-Sufficient, and he closes in the words of Surah al-Ikhlas: He did not beget and was not begotten, and no one was ever equal to Him. As-Sa'di says where the harm falls: their associating does not harm Him at all, and its evil outcome is on them alone. Being denied takes nothing from Him who provides.",
            "bn": "কী থেকে তিনি পবিত্র? কুরতুবী বলেন সমকক্ষ, প্রতিপক্ষ, সঙ্গিনী ও সন্তান থেকে। ইবন কাসীর বলেন শরীক, সমতুল্য, সমান, সন্তান বা পিতা থেকে। তিনি লেখেন, আল্লাহ আল-আহাদ, আল-ফারদ, আস-সামাদ: এক, একক, কারও মুখাপেক্ষী নন। শেষ করেন সূরা ইখলাসের কথায়: তিনি কাউকে জন্ম দেননি, জন্ম নেনওনি, আর কেউ কখনো তাঁর সমান ছিল না। ক্ষতিটা কার ঘাড়ে পড়ে, সা'দী সেটা বলেন: তাদের শিরক আল্লাহর কোনো ক্ষতি করে না, এর মন্দ পরিণাম শুধু তাদেরই। যিনি রিযিক দেন, অস্বীকার করলে তাঁর কিছুই কমে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Said Back With Little in Hand",
          "bn": "অল্প হাতে নিয়েও বলা যায়"
        },
        "p": [
          {
            "en": "The people addressed, at-Tabari says, were the idolaters. The verse describes their worship and answers it; it names no one living today and licenses nothing against any person or community. Nor does it let anyone read a full table as Allah's approval, or an empty table as His anger. Three verses earlier, 30:37 has said that He widens provision for whom He wills and narrows it, and 30:38 follows with a command: give the relative, the needy and the traveller what is due to them.",
            "bn": "তাবারী বলেন, কথাগুলো বলা হয়েছিল মুশরিকদের। আয়াতটি তাদের ইবাদতের কথা বলে আর তার জবাব দেয়। আজকের কোনো জীবিত মানুষের নাম এখানে নেই, আর কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতিও এ আয়াত দেয় না। ভরা থালাকে আল্লাহর সন্তুষ্টি আর খালি থালাকে তাঁর রাগ বলে পড়ার সুযোগও এতে নেই। তিনটি আয়াত আগে ৩০:৩৭ বলেছে, তিনি যার জন্য চান রিযিক বাড়ান, আবার কমান। আর ঠিক পরেই ৩০:৩৮ আয়াতে আসে আদেশ: আত্মীয়, অভাবী আর মুসাফিরকে তাদের পাওনা দিয়ে দাও।"
          },
          {
            "en": "For a believer the four verbs can be said back to Allah. You made me when I was not anything. You provided for me when I owned nothing. My death is with You, and so is my rising. Someone with little can say this as truly as someone with much, since not one of the four was ever bought. Saying it does not replace looking for work, or asking for help, or taking help when it is offered. It gives the heart somewhere to stand while the hands do all of that.",
            "bn": "মুমিন এই চারটি কথা আল্লাহকেই ফিরিয়ে বলতে পারে। আমি যখন কিছুই ছিলাম না, আপনি আমাকে বানিয়েছেন। যখন আমার কিছুই ছিল না, আপনি আমাকে রিযিক দিয়েছেন। আমার মৃত্যু আপনার হাতে, আবার ওঠাও আপনার হাতে। যার অনেক আছে সে যতটা সত্যি করে এ কথা বলতে পারে, যার অল্প আছে সে-ও ততটাই পারে, কারণ চারটির একটিও কেউ কোনোদিন কিনে নেয়নি। এ কথা বললে কাজ খোঁজা, সাহায্য চাওয়া বা কেউ সাহায্য দিলে তা নেওয়ার দরকার ফুরায় না। শুধু হাত যখন এসব করে, অন্তর তখন দাঁড়ানোর একটা জায়গা পায়।"
          }
        ]
      }
    ]
  },
  "30:41": {
    "sections": [
      {
        "h": {
          "en": "After Life and Provision",
          "bn": "জীবন ও রিযিকের পরে"
        },
        "p": [
          {
            "en": "The preceding verse names four acts that belong to Allah alone: He created you, then provided for you, then will cause you to die, then will give you life; and 30:40 asks whether any of the partners people set up does any of that. Then 30:41 turns from what Allah gives to what people do: zahara al-fasadu fi al-barri wa al-bahri bima kasabat aydi an-nas, corruption has appeared on land and sea because of what the hands of people have earned.",
            "bn": "এর আগের আয়াতে চারটি কাজের কথা, যেগুলো কেবল আল্লাহর: তিনি তোমাদের সৃষ্টি করেছেন, তারপর রিযিক দিয়েছেন, তারপর মৃত্যু দেবেন, তারপর আবার জীবিত করবেন। ৩০:৪০ প্রশ্ন রাখে, মানুষ যাদের শরীক বানায়, তাদের কেউ কি এর কোনোটা করতে পারে? এরপর ৩০:৪১ আল্লাহর দান থেকে নজর সরিয়ে আনে মানুষের কাজের দিকে: যাহারাল ফাসাদু ফিল বাররি ওয়াল বাহরি বিমা কাসাবাত আইদিন নাস। মানুষের হাত যা কামাই করেছে, তার কারণে জলে-স্থলে বিপর্যয় দেখা দিয়েছে।"
          },
          {
            "en": "The sentence runs on to its purpose: li-yudhiqahum ba'da alladhi 'amilu la'allahum yarji'un, so that He may make them taste some of what they did, that perhaps they will return. As-Sa'di glosses zahara as ista'lana, it came out into the open. The next verse hands the listener a task: travel through the land and see how those before ended, most of them associators. Ibn Kathir explains: see what befell them when they rejected the messengers.",
            "bn": "বাক্যটা এগিয়ে গিয়ে তার উদ্দেশ্য জানায়: লিইউযীকাহুম বা'দাল্লাযী আমিলূ লাআল্লাহুম ইয়ারজিঊন। যাতে তিনি তাদের কৃতকর্মের কিছু অংশের স্বাদ তাদের চাখান, হয়তো তারা ফিরে আসবে। সা'দী যাহারা শব্দের অর্থ করেন ইসতা'লানা দিয়ে, মানে খোলাখুলি প্রকাশ পেল। পরের আয়াত শ্রোতার হাতে একটা কাজ তুলে দেয়: পৃথিবীতে ঘুরে দেখো, আগের লোকদের পরিণাম কেমন হয়েছিল, তাদের অধিকাংশই ছিল মুশরিক। ইবন কাসীর ব্যাখ্যা করেন: দেখো, রাসূলদের প্রত্যাখ্যান করার পর তাদের কী দশা হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "What Surfaced",
          "bn": "যা ভেসে উঠল"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens by saying the scholars differed over what the fasad is. A first line takes it as the ruin of livelihood. The Muyassar names drought, scarce rain, and many diseases and epidemics. As-Sa'di speaks of the spoiling and shrinking of people's means of living, blights that descend on them, and illness and plague in their own bodies. Al-Baghawi says the failure of rain and scarcity of plants; Ibn Kathir, the evident shortfall in fruits and crops because of sins.",
            "bn": "ফাসাদ বলতে কী বোঝায়, এ নিয়ে আলেমদের মতভেদ আছে; কুরতুবী কথাটা শুরুতেই বলে নেন। একদল একে দেখেন জীবিকার বিপর্যয় হিসেবে। মুয়াসসার বলে খরা, বৃষ্টির অভাব, আর রোগব্যাধি ও মহামারির প্রাদুর্ভাবের কথা। সা'দীর ভাষায়, মানুষের জীবিকা নষ্ট হয়ে কমে যাওয়া, তাতে নানা আপদ নেমে আসা, আর তাদের নিজেদের শরীরে রোগ ও মহামারি। বাগাভী বলেন বৃষ্টি বন্ধ হওয়া আর গাছপালা কমে যাওয়ার কথা। ইবন কাসীর বলেন, গুনাহের কারণে ফল ও ফসলের ঘাটতি স্পষ্ট হয়ে ওঠা।"
          },
          {
            "en": "A second line takes the fasad as the sins themselves. At-Tabari's own paraphrase is that acts of disobedience appeared on the land and sea of the earth through what people's hands earned of what Allah had forbidden. He carries Ibn Zayd: the sins. Al-Qurtubi reports that Qatada and as-Suddi said the fasad is shirk, the greatest corruption. Ibn Kathir reports that reading from Zayd ibn Aslam, through Malik, and adds a reservation: there is room for consideration in it.",
            "bn": "আরেক দল ফাসাদ বলতে খোদ গুনাহকেই বোঝান। তাবারীর নিজের ব্যাখ্যা হলো, আল্লাহ যা নিষেধ করেছিলেন, মানুষের হাত তা কামাই করেছে, আর তাতেই পৃথিবীর স্থলে ও জলে নাফরমানি প্রকাশ পেয়েছে। তিনি ইবন যায়দের কথা আনেন: এর মানে গুনাহ। কুরতুবী জানান, কাতাদা ও সুদ্দীর মতে ফাসাদ হলো শিরক, যা সবচেয়ে বড় ফাসাদ। ইবন কাসীর মালিকের সূত্রে যায়দ ইবন আসলাম থেকেও এই মত আনেন, তবে সঙ্গে আপত্তি জুড়ে দেন: এতে ভেবে দেখার অবকাশ আছে।"
          },
          {
            "en": "Al-Qurtubi also lists the slump of prices and scarcity of livelihood, and disobedience, highway robbery and injustice, which became a barrier to farming, building and trade; the whole meaning, he says, is close together. He reports an-Nahhas calling the report from Ibn Abbas (RA) the best thing said on the verse: it is the decrease of blessing through the deeds of servants, so that they repent. An-Nahhas also calls sins the fasad in its proper sense, with the withheld rain following from them.",
            "bn": "কুরতুবী আরও কয়েকটি মত গোনেন: বাজারে মন্দা আর জীবিকার টানাটানি; কিংবা নাফরমানি, রাহাজানি আর জুলুম, যা চাষাবাদ, ঘরবাড়ি গড়া আর ব্যবসার পথে বাধা হয়ে দাঁড়ায়। তাঁর মতে সব অর্থই কাছাকাছি। তিনি নাহহাসের কথা আনেন যে আয়াতটি নিয়ে সবচেয়ে ভালো কথা ইবন আব্বাস (রাঃ)-এর বর্ণনা: বান্দাদের আমলের কারণে বরকত কমে যাওয়া, যাতে তারা তওবা করে। নাহহাস এ-ও বলেন, প্রকৃত অর্থে ফাসাদ হলো গুনাহ, আর বৃষ্টি বন্ধ হওয়া আসে তারই পরিণামে।"
          }
        ]
      },
      {
        "h": {
          "en": "Qabil's Blood, a King's Seizure",
          "bn": "কাবিলের রক্ত, রাজার জবরদখল"
        },
        "p": [
          {
            "en": "A third line names two particular crimes. At-Tabari carries from Mujahid, by several chains, that the corruption on land was the son of Adam who killed his brother, and at sea the one who used to seize every ship by force; one chain makes him a king. Al-Qurtubi gives it from Ibn Abbas (RA), Ikrimah and Mujahid and names the brothers, Qabil killing Habil; al-Baghawi calls the seizer an unjust king.",
            "bn": "তৃতীয় একদল দুটি নির্দিষ্ট অপরাধের নাম নেন। তাবারী একাধিক সনদে মুজাহিদ থেকে আনেন: স্থলের ফাসাদ হলো আদমের সেই ছেলে, যে নিজের ভাইকে হত্যা করেছিল; আর সাগরের ফাসাদ হলো সেই লোক, যে প্রতিটি নৌকা জোর করে কেড়ে নিত। একটি সনদে তাকে বলা হয়েছে রাজা। কুরতুবী কথাটি আনেন ইবন আব্বাস (রাঃ), ইকরিমা ও মুজাহিদ থেকে, আর দুই ভাইয়ের নামও বলেন: কাবিল হাবিলকে হত্যা করেছিল। বাগাভী নৌকা কেড়ে নেওয়া লোকটিকে বলেন জালিম রাজা।"
          },
          {
            "en": "Al-Baghawi then carries a fuller picture from ad-Dahhak. The earth had been green and lovely, no son of Adam came to a tree without finding fruit on it, the sea's water was sweet, and the lion did not go after cattle and sheep. When Qabil killed Habil, the earth shuddered, the trees grew thorns, the sea turned bitter with salt, and animals turned on one another. It is a report al-Baghawi transmits; the verse itself does not narrate it.",
            "bn": "এরপর বাগাভী দাহহাক থেকে আরও বিস্তারিত এক ছবি আনেন। পৃথিবী তখন ছিল সবুজ আর মনোরম। আদমসন্তান যে গাছের কাছেই যেত, তাতে ফল পেত। সাগরের পানি ছিল মিঠা, আর সিংহ গরু-ছাগলের পিছু নিত না। কাবিল যখন হাবিলকে হত্যা করল, মাটি শিউরে উঠল, গাছে কাঁটা গজাল, সাগরের পানি হয়ে গেল তেতো লোনা, আর প্রাণীরা একে অন্যের উপর চড়াও হলো। এটা বাগাভীর বর্ণনা করা একটি রিওয়ায়াত; আয়াত নিজে এ কাহিনি বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Land, Which Sea",
          "bn": "কোন স্থল, কোন সাগর"
        },
        "p": [
          {
            "en": "The pair al-barr wa al-bahr also divided the early authorities. Ibn Kathir reports from Ibn Abbas (RA), Ikrimah, ad-Dahhak, as-Suddi and others that al-barr here is the empty wilderness and al-bahr the cities and villages; in one report from Ibn Abbas and Ikrimah, the towns beside a river. Others took the two words in their known sense. Ata' al-Khurasani made al-barr the cities and villages on land and al-bahr its islands. Ibn Kathir calls the first view the more apparent, held by most.",
            "bn": "বার ও বাহর, এই জোড়া শব্দ নিয়েও পূর্বসূরিদের মত এক নয়। ইবন কাসীর ইবন আব্বাস (রাঃ), ইকরিমা, দাহহাক, সুদ্দী প্রমুখ থেকে আনেন: এখানে বার মানে জনমানবহীন প্রান্তর, আর বাহর মানে শহর ও জনপদ। ইবন আব্বাস ও ইকরিমার একটি বর্ণনায় বাহর হলো নদীর তীরের জনপদ। অন্যরা শব্দ দুটিকে তাদের পরিচিত অর্থেই নিয়েছেন। আতা আল-খুরাসানীর মতে বার হলো স্থলের শহর ও গ্রাম, আর বাহর হলো তার দ্বীপগুলো। ইবন কাসীর প্রথম মতটিকেই বেশি স্পষ্ট বলেন, অধিকাংশ এ মতেই আছেন।"
          },
          {
            "en": "He supports it from Ibn Ishaq's Sira: the Messenger ﷺ made peace with the king of Ayla and wrote to him bi-bahrihi, meaning his land. At-Tabari carries Mujahid saying: by Allah, it is not this sea of yours, but every town on running water is a bahr; and Ikrimah: the Arabs call cities bahr. Qatada put it in terms of people: al-barr is the people of the tent-poles, al-bahr the people of villages and farmland.",
            "bn": "এ মতের পক্ষে তিনি ইবন ইসহাকের সীরাত থেকে প্রমাণ আনেন: রাসূলুল্লাহ ﷺ আইলার রাজার সঙ্গে সন্ধি করেছিলেন এবং তাকে তার বাহরের ব্যাপারে লিখে দিয়েছিলেন, আর বাহর মানে এখানে তার দেশ। তাবারী মুজাহিদের কথা আনেন: আল্লাহর কসম, এ তোমাদের এই সাগর নয়; বরং বহমান পানির ধারে যত জনপদ, সবই বাহর। ইকরিমা বলেন: আরবরা শহরকে বাহর বলে। কাতাদা কথাটা বলেন মানুষ দিয়ে: বার হলো তাঁবুর খুঁটিওয়ালা লোকেরা, আর বাহর হলো গ্রাম ও খেতখামারের লোকেরা।"
          },
          {
            "en": "At-Tabari's own conclusion takes in both. Allah did not single out one sea, and to the Arabs the sea is of two kinds, salt and sweet, so the word covers both and brings in the towns on rivers and seas: disobedience to Allah appeared in every place, land and sea. Al-Qurtubi holds that al-barr and al-bahr are the two well known in the language, and rejects the saying of some devout people that the land is the tongue and the sea the heart.",
            "bn": "তাবারীর নিজের সিদ্ধান্ত দুটোকেই ধারণ করে। আল্লাহ কোনো একটি সাগরকে আলাদা করে বলেননি। আরবদের কাছে সাগর দুই রকম, লোনা আর মিঠা, তাই শব্দটা দুটোকেই বোঝায়, আর তাতে নদী ও সাগরের ধারের জনপদগুলোও এসে যায়। অর্থাৎ জলে-স্থলে সব জায়গায় আল্লাহর নাফরমানি প্রকাশ পেয়েছে। কুরতুবীর মতে বার ও বাহর বলতে ভাষায় যে দুটি সুপরিচিত, এখানে সে দুটিই। কিছু আবেদের এই কথা তিনি নাকচ করেন যে স্থল মানে জিহ্বা আর সাগর মানে অন্তর।"
          }
        ]
      },
      {
        "h": {
          "en": "Earned by People's Hands",
          "bn": "মানুষের হাতের কামাই"
        },
        "p": [
          {
            "en": "Bima kasabat aydi an-nas gives the cause. At-Tabari reads it: by the sins of people, with injustice spreading on land and sea. Al-Baghawi: by the ill omen of their sins. Mujahid, in a report at-Tabari carries, joined cause and effect through 2:205: when such a man takes charge he strives in transgression and injustice, so Allah holds back the rain, and tillage and offspring perish. Then Mujahid recited this verse.",
            "bn": "বিমা কাসাবাত আইদিন নাস, এ অংশ কারণটা বলে দেয়। তাবারীর ব্যাখ্যায়: মানুষের গুনাহের কারণে, আর জলে-স্থলে জুলুম ছড়িয়ে পড়েছে। বাগাভী বলেন: তাদের গুনাহের অশুভ পরিণামে। তাবারীর আনা এক বর্ণনায় মুজাহিদ ২:২০৫ আয়াত দিয়ে কারণ আর ফলকে জুড়ে দেন: এমন লোক যখন ক্ষমতা পায়, সীমালঙ্ঘন আর জুলুমে লেগে যায়। তখন আল্লাহ বৃষ্টি আটকে দেন, ফলে ফসল আর বংশ ধ্বংস হয়। তারপর মুজাহিদ এই আয়াতটি তিলাওয়াত করেন।"
          },
          {
            "en": "Some narrowed the people. At-Tabari carries Qatada: this was before Allah sent His Prophet Muhammad ﷺ; the earth was filled with misguidance and injustice, and when He sent His Prophet, some people returned. Al-Baghawi repeats this and glosses the people as the disbelievers of Makkah. At-Tabari's own paraphrase keeps the word general, the sins of people. Ma'arif al-Qur'an sets beside the verse 42:30: whatever calamity befalls you is for what your hands have earned, and He pardons much.",
            "bn": "কেউ কেউ মানুষ বলতে নির্দিষ্ট লোকদের বুঝিয়েছেন। তাবারী কাতাদার কথা আনেন: এ ছিল আল্লাহ তাঁর নবী মুহাম্মাদ ﷺ-কে পাঠানোর আগের অবস্থা। পৃথিবী তখন গোমরাহি আর জুলুমে ভরে গিয়েছিল। তিনি যখন নবীকে পাঠালেন, মানুষের মধ্যে কিছু লোক ফিরে এল। বাগাভী কথাটা আবার আনেন এবং মানুষ বলতে মক্কার কাফিরদের বোঝান। তাবারীর নিজের ব্যাখ্যা অবশ্য শব্দটাকে সাধারণ রাখে: মানুষের গুনাহ। মাআরিফুল কুরআন আয়াতটির পাশে রাখে ৪২:৩০: তোমাদের যে বিপদই আসে, তা তোমাদের হাতের কামাইয়ের কারণে, আর তিনি অনেক কিছু মাফ করে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Obedience and the Earth's Blessing",
          "bn": "আনুগত্য ও মাটির বরকত"
        },
        "p": [
          {
            "en": "Ibn Kathir draws a principle from Abu al-Aliyah: whoever disobeys Allah in the earth has corrupted it, because the soundness of the earth and the heavens is through obedience. When sins are committed, he explains, they become a cause of blessings being wiped away from sky and earth, and the more justice is established, the more blessing and good increase. He cites a report in Imam Ahmad of wheat grains as big as date-stones, found in the time of Ziyad or Ibn Ziyad, labelled: this grew in a time when justice was practised.",
            "bn": "ইবন কাসীর আবুল আলিয়া থেকে একটি মূলনীতি আনেন: যে পৃথিবীতে আল্লাহর নাফরমানি করে, সে পৃথিবীতে ফাসাদ ঘটায়, কারণ আসমান ও জমিনের সুস্থতা আনুগত্যের উপর দাঁড়িয়ে। ইবন কাসীরের ব্যাখ্যা: গুনাহ করা হলে তা আসমান ও জমিনের বরকত মুছে যাওয়ার কারণ হয়, আর ন্যায় যত প্রতিষ্ঠিত হয়, বরকত ও কল্যাণ ততই বাড়ে। তিনি ইমাম আহমাদের একটি বর্ণনা আনেন: যিয়াদ বা ইবন যিয়াদের আমলে একটি থলেতে খেজুরের আঁটির মতো বড় গমের দানা পাওয়া গিয়েছিল, গায়ে লেখা ছিল: এ জন্মেছিল এমন এক সময়ে, যখন ন্যায়ের উপর আমল হতো।"
          },
          {
            "en": "Ibn Kathir then cites what is established in the Sahih. Al-Bukhari (6512) narrates from Abu Qatada: A funeral procession passed by Allah's Messenger ﷺ who said, “Relieved or relieving?” The people asked, “O Allah's Messenger! What is relieved and relieving?” He said, “A believer is relieved (by death) from the troubles and hardships of the world and leaves for the Mercy of Allah, while (the death of) a wicked person relieves the people, the land, the trees, (and) the animals from him.” It is in al-Bukhari's Sahih; it is not a report about this verse.",
            "bn": "এরপর ইবন কাসীর সহীহে প্রমাণিত একটি হাদীস আনেন। বুখারী (৬৫১২) আবু কাতাদা (রাঃ) থেকে বর্ণনা করেন: রাসূলুল্লাহ ﷺ-এর পাশ দিয়ে একটি জানাযা নিয়ে যাওয়া হলো। তিনি বললেন, “সে স্বস্তি পেল, অথবা তার থেকে স্বস্তি পাওয়া গেল।” লোকেরা জিজ্ঞেস করল, “হে আল্লাহর রাসূল, স্বস্তি পাওয়া আর তার থেকে স্বস্তি পাওয়া কী?” তিনি বললেন, “মুমিন বান্দা দুনিয়ার কষ্ট ও যন্ত্রণা থেকে স্বস্তি পেয়ে আল্লাহর রহমতের দিকে চলে যায়। আর পাপী বান্দার হাত থেকে স্বস্তি পায় আল্লাহর বান্দারা, জনপদ, গাছপালা আর পশুপাখি।” হাদীসটি সহীহ বুখারীতে আছে; এটি এই আয়াত সম্পর্কে কোনো বর্ণনা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sample, Not the Sum",
          "bn": "নমুনা, পুরো হিসাব নয়"
        },
        "p": [
          {
            "en": "At-Tabari reads li-yudhiqahum ba'da alladhi 'amilu as: so that He may strike them with the punishment of some of the deeds they did. Al-Qurtubi, with an-Nahhas, reads an ellipsis, the punishment of some of what they did, and gives the reason for some: the bulk of the recompense is in the Hereafter. Ibn Kathir: He tests them with loss of wealth, lives and fruits, as a trial from Him and a requital for what they did.",
            "bn": "লিইউযীকাহুম বা'দাল্লাযী আমিলূ, তাবারীর ব্যাখ্যায়: যাতে তিনি তাদের কিছু কাজের শাস্তি তাদের উপর পৌঁছে দেন। কুরতুবী নাহহাসের সঙ্গে এখানে একটি শব্দ উহ্য ধরেন: তাদের কিছু কাজের শাস্তি, যেখানে 'শাস্তি' শব্দটি বাদ পড়েছে। কেন কেবল কিছু অংশ, তারও কারণ বলেন: প্রতিদানের বড় অংশ আখিরাতে। ইবন কাসীর বলেন: তিনি তাদের পরীক্ষা করেন সম্পদ, প্রাণ ও ফলের ক্ষতি দিয়ে, যা তাঁর পক্ষ থেকে পরীক্ষা, আবার তাদের কাজের প্রতিফলও।"
          },
          {
            "en": "As-Sa'di turns the word some into a mercy. Allah hastened for them, in this world, a sample of the recompense of their deeds, so that they would know He is the One who requites. Glory be to the One who blesses by His trial and is generous in His punishment, he writes; had He made them taste all they earned, He would not leave a single creature on the earth's back. Ma'arif al-Qur'an says the same: many sins are pardoned, and only a few are met with calamities.",
            "bn": "সা'দী 'কিছু' শব্দটির মধ্যে রহমত দেখেন। আল্লাহ দুনিয়াতেই তাদের আমলের প্রতিদানের একটা নমুনা আগেভাগে দেখিয়ে দিলেন, যাতে তারা জানে যে তিনিই আমলের প্রতিফল দেন। সা'দী লেখেন: পবিত্র তিনি, যিনি বিপদ দিয়েও নিয়ামত দেন, শাস্তি দিয়েও অনুগ্রহ করেন। তারা যা কামাই করেছে তার সবটার স্বাদ যদি তিনি চাখাতেন, তবে পৃথিবীর বুকে একটি প্রাণীও রাখতেন না। মাআরিফুল কুরআনও একই কথা বলে: অনেক গুনাহ মাফ হয়ে যায়, অল্প কিছুর জন্যই বিপদ আসে।"
          },
          {
            "en": "There is a difference in reading as well. At-Tabari reports that most readers of the cities read li-yudhiqahum, so that He may make them taste, while Abu Abd ar-Rahman as-Sulami is reported to have read li-nudhiqahum, We make them taste, Allah speaking of Himself. Al-Qurtubi attributes this reading to Ibn Abbas (RA), and names it the reading of as-Sulami, Ibn Muhaysin, Qunbul and Ya'qub, in the plural of majesty.",
            "bn": "পাঠেও একটি ভিন্নতা আছে। তাবারী জানান, শহরগুলোর অধিকাংশ কারী পড়েছেন লিইউযীকাহুম, যাতে তিনি তাদের স্বাদ চাখান। আর আবু আবদির রহমান সুলামী সম্পর্কে বর্ণিত আছে যে তিনি পড়েছেন লিনুযীকাহুম, যাতে আমি তাদের স্বাদ চাখাই, অর্থাৎ আল্লাহ নিজের কথা নিজে বলছেন। কুরতুবী এই পাঠ ইবন আব্বাস (রাঃ)-এর বলে উল্লেখ করেন, আর বলেন এটি সুলামী, ইবন মুহায়সিন, কুনবুল ও ইয়াকুবেরও পাঠ, মর্যাদা বোঝাতে বহুবচনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Perhaps Someone Returns",
          "bn": "হয়তো কেউ ফিরে আসবে"
        },
        "p": [
          {
            "en": "At-Tabari reads la'allahum yarji'un as: so that they turn back to the truth, return to repentance and leave disobedience to Allah. He carries al-Hasan: they repent; Ibrahim: to the truth; and from Abd Allah, through Masruq: the day of Badr, that perhaps they repent. Qatada widened the hope into three: perhaps a returner will return, perhaps a repenter will repent, perhaps whoever seeks to make amends will seek it. Al-Baghawi: from disbelief and their foul deeds.",
            "bn": "লাআল্লাহুম ইয়ারজিঊন, তাবারীর ব্যাখ্যায়: যাতে তারা হকের দিকে ফেরে, তওবার দিকে ফিরে আসে আর আল্লাহর নাফরমানি ছেড়ে দেয়। তিনি হাসানের কথা আনেন: তারা তওবা করবে। ইবরাহীমের কথা: হকের দিকে। আর মাসরূকের সূত্রে আবদুল্লাহ থেকে: বদরের দিন, হয়তো তারা তওবা করবে। কাতাদা আশাটাকে তিনটি ভাগে ছড়িয়ে দেন: হয়তো ফেরার লোক ফিরে আসবে, হয়তো তওবাকারী তওবা করবে, হয়তো যে দোষ শুধরে নিতে চায় সে শুধরে নেবে। বাগাভী বলেন: কুফর আর তাদের মন্দ আমল থেকে।"
          },
          {
            "en": "One report gives the returning to others. At-Tabari carries al-Hasan, by a second chain: those after them return. Ibn Kathir glosses the return as turning back from acts of disobedience and sets beside it 7:168: and We tried them with good things and bad, that perhaps they would return. The Muyassar names the fruit of that return: their conditions are set right and their affairs made straight.",
            "bn": "একটি বর্ণনা ফিরে আসার ভার দেয় অন্যদের হাতে। তাবারী আরেক সনদে হাসানের কথা আনেন: তাদের পরে যারা আসবে, তারা ফিরে আসবে। ইবন কাসীর ফিরে আসার অর্থ করেন নাফরমানি থেকে ফিরে আসা, আর পাশে রাখেন ৭:১৬৮: আমি তাদের পরীক্ষা করেছি ভালো ও মন্দ দিয়ে, যাতে তারা ফিরে আসে। মুয়াসসার সেই ফেরার ফলটাও বলে দেয়: তাদের অবস্থা ঠিক হয়ে যায়, তাদের কাজকর্ম সোজা পথে চলে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Cause, Not a Verdict",
          "bn": "কারণ, রায় নয়"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an faces a doubt the verse raises: narrations it calls authentic say the prophets are tried most severely, and the righteous are often seen in hardship while others live at ease. Its answer is that the verse names sins as a cause of trouble, not the only one. An effect can be overtaken by another cause, and trouble can come without sin, to raise a person's rank. Hence, it says, it is not correct to call a person a sinner because a calamity has struck him.",
            "bn": "মাআরিফুল কুরআন আয়াতটি থেকে ওঠা একটি খটকার জবাব দেয়। যে হাদীসগুলোকে সে সহীহ বলে, সেগুলো বলে নবীদের পরীক্ষা সবচেয়ে কঠিন হয়। আবার দেখা যায়, নেককাররা প্রায়ই কষ্টে থাকে, অন্যরা থাকে আরামে। এর জবাবে মাআরিফ বলে, আয়াতটি গুনাহকে বিপদের একটি কারণ বলেছে, একমাত্র কারণ নয়। অন্য কোনো কারণ এসে ফলটাকে চাপা দিতে পারে, আবার গুনাহ ছাড়াও বিপদ আসতে পারে মর্যাদা বাড়ানোর জন্য। তাই মাআরিফের ভাষায়, কারও উপর বিপদ এলেই তাকে গুনাহগার বলা ঠিক নয়।"
          },
          {
            "en": "Some commentators named particular people: Qatada the age before the Prophet ﷺ, al-Baghawi the disbelievers of Makkah. That describes what those commentators say on this verse; it licenses nothing against any living person or community, and gives no one the right to read another's flood or famine as a sentence on them. Ma'arif al-Qur'an carries the harder thought in the other direction: some scholars held that one who sins harms all mankind and the animals, because the calamity his sin invites reaches them too.",
            "bn": "কিছু তাফসীরকার নির্দিষ্ট লোকদের নাম নিয়েছেন: কাতাদা নবী ﷺ-এর আগমনের আগের যুগের কথা বলেছেন, বাগাভী মক্কার কাফিরদের কথা। এটা কেবল এই আয়াত নিয়ে ওই তাফসীরকারদের বক্তব্যের বর্ণনা। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটা কোনো কিছুর অনুমতি দেয় না। অন্যের বন্যা বা দুর্ভিক্ষকে তার উপর নেমে আসা শাস্তির রায় বলে পড়ার অধিকারও কাউকে দেয় না। মাআরিফুল কুরআন উল্টো দিক থেকে আরও কঠিন একটি কথা আনে: কিছু আলেমের মতে যে গুনাহ করে, সে গোটা মানবজাতি আর পশুপাখির ক্ষতি করে, কারণ তার গুনাহ যে বিপদ ডেকে আনে, তা তাদের উপরও পড়ে।"
          },
          {
            "en": "So the verse is best held as a mirror. The fasad it names was earned by an-nas, people, and its taste comes as a summons to return, not a closed ledger. The question it leaves concerns the reader's own hands: which of the disorders I complain of did my own earning help bring into the open, and what would returning look like today? The surah closes at 30:60 on patience, for Allah's promise is true.",
            "bn": "তাই আয়াতটিকে আয়নার মতো ধরে রাখাই ভালো। যে ফাসাদের কথা এতে আছে, তা কামাই করেছে আন-নাস, মানুষ। আর তার স্বাদ আসে ফিরে আসার ডাক হয়ে, চূড়ান্ত হিসাব হয়ে নয়। আয়াতটি প্রশ্ন রেখে যায় নিজের হাত নিয়ে: যেসব বিশৃঙ্খলা নিয়ে আমি অভিযোগ করি, তার কোনগুলো প্রকাশ্যে আসার পেছনে আমার নিজের কামাইয়েরও হাত আছে? আর আজ ফিরে আসা বলতে আমার জন্য কী বোঝায়? সূরাটি শেষ হয় ৩০:৬০ আয়াতে সবরের কথায়: আল্লাহর ওয়াদা সত্য।"
          }
        ]
      }
    ]
  },
  "30:43": {
    "sections": [
      {
        "h": {
          "en": "The Same Order, a New Reason",
          "bn": "একই হুকুম, নতুন কারণ"
        },
        "p": [
          {
            "en": "Fa-aqim wajhaka li-d-dini al-qayyim: so set your face toward the upright religion. The sentence begins with fa, so, and what stands before it is a journey. In 30:41 disorder has appeared on land and sea because of what people's hands have earned. In 30:42 the Prophet ﷺ is told to say: travel through the earth and look at how those before you ended; most of them associated others with Allah. After the look at other people's endings comes an order about the hearer's own direction, given while an ending has not yet come.",
            "bn": "ফাআকিম ওয়াজহাকা লিদ্দীনিল কায়্যিম: অতএব সোজা দ্বীনের দিকে তোমার মুখ স্থির করো। বাক্যের শুরুতে ‘ফা’, অর্থাৎ অতএব। এর ঠিক আগে আছে এক সফরের কথা। ৩০:৪১ আয়াতে মানুষের হাতের কামাইয়ের কারণে স্থলে ও জলে বিপর্যয় দেখা দিয়েছে। ৩০:৪২ আয়াতে নবী ﷺ-কে বলতে বলা হয়েছে: জমিনে ঘুরে দেখো, আগের লোকদের শেষটা কেমন হয়েছিল। তাদের বেশির ভাগই ছিল মুশরিক। অন্যদের পরিণতি দেখানোর পর এবার এল নিজের দিক ঠিক করার হুকুম, নিজের শেষটা তখনো আসেনি।"
          },
          {
            "en": "The surah has given this order before. In 30:30 it said fa-aqim wajhaka li-d-dini hanifan, and what followed was the nature on which Allah made people. The reflection on 30:30 tells that story. Here the opening words return and the reason beside them is different: min qabli an ya'tiya yawmun, before there comes a Day. This is an observation from the two wordings, not a point the commentaries read here make: the first order rests on how a person was made, and the second on what a person is heading for.",
            "bn": "সূরাটি এই হুকুম আগেও একবার দিয়েছে। ৩০:৩০ আয়াতে ছিল ফাআকিম ওয়াজহাকা লিদ্দীনি হানীফা, আর তার পরে এসেছিল সেই স্বভাবের কথা, যার উপর আল্লাহ মানুষকে গড়েছেন। সে আলোচনা আছে ৩০:৩০ আয়াতের তাদাব্বুরে। এখানে শুরুর কথাগুলো ফিরে এসেছে, কিন্তু পাশের কারণটি আলাদা: মিন কাবলি আঁই ইয়া'তিয়া ইয়াওমুন, এক দিন আসার আগেই। এটি দুই আয়াতের শব্দ মিলিয়ে দেখা একটি কথা, এখানে পড়া তাফসীরগুলোর বক্তব্য নয়। প্রথম হুকুমের ভিত্তি মানুষ কীভাবে তৈরি, দ্বিতীয়টির ভিত্তি মানুষ কোথায় যাচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Heart First, Then Face",
          "bn": "আগে অন্তর, তারপর মুখ"
        },
        "p": [
          {
            "en": "What does it mean to set a face? At-Tabari answers with the word itself, turned over several times: fa-wajjih wajhaka, so direct your face, O Muhammad, toward the direction to which your Lord has directed you, to obedience to your Lord. The person does not choose the direction; it has already been given. What is asked of him is to turn. Al-Qurtubi quotes az-Zajjaj, who moves from the face to the will behind it: set your purpose, and make following the upright religion the way you face.",
            "bn": "মুখ স্থির করা মানে কী? তাবারী জবাব দেন মুখ ফেরানোর শব্দটিকেই ঘুরিয়ে ফিরিয়ে ব্যবহার করে: হে মুহাম্মদ, তোমার রব তোমাকে যে দিকে ফিরিয়েছেন, সেদিকেই তোমার মুখ ফেরাও, তোমার রবের আনুগত্যের দিকে। দিকটা মানুষ নিজে বেছে নেয় না, তা আগেই ঠিক করে দেওয়া। তার কাজ শুধু ফেরা। কুরতুবী যাজ্জাজের কথা আনেন, যিনি মুখ থেকে চলে যান তার পেছনের ইচ্ছার কাছে: তোমার উদ্দেশ্য স্থির করো, আর সোজা দ্বীনের অনুসরণকেই তোমার চলার দিক বানাও।"
          },
          {
            "en": "As-Sa'di spreads the command over the whole person, and he begins on the inside: come forward with your heart, turn with your face, and strive with your body to establish the religion. A face can be turned while the heart stays where it was, and his order of words leaves no room for that. The same phrase stands in 10:105, and there al-Qurtubi reports two short glosses on your face: Ibn 'Abbas (RA) said it means your work, and it is also said to mean your self. At-Tabari, on that verse, also says: set yourself upon the religion of Islam.",
            "bn": "সা'দী হুকুমটিকে গোটা মানুষের উপর ছড়িয়ে দেন, আর শুরু করেন ভেতর থেকে: অন্তর নিয়ে এগিয়ে এসো, মুখ ফেরাও, আর দ্বীন কায়েম করতে শরীর দিয়ে চেষ্টা করো। অন্তর আগের জায়গায় রেখেও মুখ ফেরানো যায়, কিন্তু তাঁর কথার ধারায় সেই সুযোগ নেই। একই কথা আছে ১০:১০৫ আয়াতে। সেখানে কুরতুবী ‘তোমার মুখ’ কথাটির দুটি ছোট ব্যাখ্যা আনেন: ইবন আব্বাস (রাঃ) বলেছেন, এর মানে তোমার আমল; আবার বলা হয়েছে, এর মানে তোমার নিজেকে। ওই আয়াতে তাবারীও বলেন: নিজেকে ইসলামের দ্বীনের উপর স্থির করো।"
          }
        ]
      },
      {
        "h": {
          "en": "Another Reading: Do Not Grieve",
          "bn": "আরেক ব্যাখ্যা: দুঃখ কোরো না"
        },
        "p": [
          {
            "en": "Al-Qurtubi then records a second reading, introduced only by it is said, with no name attached. On this reading the meaning is: make the truth plain, go to the full length in leaving no excuse, be occupied with what you are engaged in, and do not grieve over them. Here the face that is set is the face of a messenger at his task. He is told to finish delivering the message, and not to let the refusal of others pull his gaze away from it. Al-Qurtubi leaves this beside az-Zajjaj's reading and does not choose between them.",
            "bn": "কুরতুবী এরপর আরেকটি ব্যাখ্যা আনেন। শুরুতে শুধু ‘বলা হয়েছে’, কারও নাম নেই। এ ব্যাখ্যায় অর্থ দাঁড়ায়: সত্যকে স্পষ্ট করে দাও, কারও কোনো অজুহাত যেন বাকি না থাকে সে চেষ্টা পুরোপুরি করো, নিজের কাজে ব্যস্ত থাকো, আর তাদের জন্য দুঃখ কোরো না। এখানে স্থির মুখটি দায়িত্বে নিয়োজিত এক রাসূলের মুখ। তাঁকে বলা হচ্ছে, বার্তা পৌঁছানোর কাজ শেষ করো, অন্যদের প্রত্যাখ্যান যেন তোমার দৃষ্টি সরিয়ে না দেয়। কুরতুবী যাজ্জাজের ব্যাখ্যার পাশেই এটি রেখে দেন, কোনোটি বেছে নেন না।"
          },
          {
            "en": "Whom does the verse address? At-Tabari writes O Muhammad into his paraphrase, and the Muyassar writes O Messenger. Ibn Kathir, in contrast, opens by saying that Allah is commanding His servants. The Arabic is singular, your face, so the first hearer is plain, and Ibn Kathir's wording shows how far the order travels from him. The second reading travels too. Anyone who has watched a child or a friend turn away from the truth knows how grief can take up the strength that a person's own obedience needed.",
            "bn": "আয়াতটি কাকে বলা হচ্ছে? তাবারী তাঁর ব্যাখ্যায় লেখেন ‘হে মুহাম্মদ’, মুয়াসসার লেখে ‘হে রাসূল’। ইবন কাসীর কিন্তু শুরু করেন এই বলে যে, আল্লাহ তাঁর বান্দাদের হুকুম দিচ্ছেন। আরবিতে কথাটি একবচনে, ‘তোমার মুখ’, তাই প্রথম শ্রোতা কে তা পরিষ্কার। আর ইবন কাসীরের কথা দেখায়, সেখান থেকে হুকুমটি কত দূর পৌঁছায়। দ্বিতীয় ব্যাখ্যাটিও আমাদের কাছে পৌঁছায়। নিজের সন্তান বা বন্ধুকে সত্য থেকে মুখ ফেরাতে যিনি দেখেছেন, তিনি জানেন, নিজের ইবাদতের জন্য যে শক্তি দরকার ছিল, দুঃখ তা কীভাবে শুষে নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "No Bend in It",
          "bn": "যে দ্বীনে বাঁক নেই"
        },
        "p": [
          {
            "en": "The religion is described by one word, al-qayyim. At-Tabari explains it as the straight way, al-millah al-mustaqimah, in which there is no crookedness away from the truth. Al-Baghawi gives the same sense in a single word, the straight, and adds that it is the religion of Islam. At-Tabari also brings Qatada, through a chain, saying simply: Islam. The Muyassar says the same. On this word the commentaries read here do not differ, and the picture they share is a road that never leaves the truth it set out for.",
            "bn": "দ্বীনের পরিচয় এসেছে এক শব্দে, আল-কায়্যিম। তাবারী এর ব্যাখ্যা করেন সোজা মিল্লাত বলে, যার মধ্যে সত্য থেকে সরে যাওয়ার কোনো বাঁক নেই। বাগাভী এক শব্দে একই কথা বলেন, সোজা, আর যোগ করেন যে এটি ইসলামের দ্বীন। তাবারী সনদসহ কাতাদার কথাও আনেন, যিনি শুধু বলেন: ইসলাম। মুয়াসসারও তা-ই বলে। এ শব্দে এখানে পড়া তাফসীরগুলোর মধ্যে কোনো মতভেদ নেই। সবার আঁকা ছবিটা এক: এমন এক পথ, যা সত্যের দিক থেকে কোথাও সরে যায় না।"
          },
          {
            "en": "A straight road still has to be walked, and two of the commentaries say how. The Muyassar describes a face set toward the religion as one that carries out its commands, keeps away from what it forbids, and holds fast to it. As-Sa'di asks for the same with seriousness and effort, and adds a pair of words: perform its duties, az-zahirah wa-l-batinah, the outward and the inward. The outward can be seen by others. The inward is known to no one but Allah, and he lists it as a duty all the same.",
            "bn": "সোজা পথেও হাঁটতে হয়। কীভাবে, তা বলে দেয় দুটি তাফসীর। মুয়াসসারের ভাষায়, দ্বীনের দিকে মুখ স্থির করা মানে তার হুকুম পালন করা, নিষেধ থেকে দূরে থাকা, আর তাকে শক্ত করে ধরে রাখা। সা'দীও একই কথা বলেন, পূর্ণ মনোযোগ আর চেষ্টার সঙ্গে। তারপর একটি জোড়া শব্দ যোগ করেন: দ্বীনের দায়িত্বগুলো পালন করো, যাহিরা ও বাতিনা, বাইরের আর ভেতরের। বাইরেরটা মানুষ দেখতে পায়। ভেতরেরটা আল্লাহ ছাড়া কেউ জানে না, তবু তিনি সেটিকেও দায়িত্বের তালিকায় রাখেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Racing Your Own Youth",
          "bn": "নিজের যৌবনের সঙ্গে দৌড়"
        },
        "p": [
          {
            "en": "Min qabli, before, gives the order its urgency. Ibn Kathir hears it so strongly that he uses the word hastening twice in one line: Allah commands His servants to hasten to uprightness in obeying Him, and to hasten to good deeds. As-Sa'di turns the word on the reader's own life: race your time, your life and your youth. The three narrow as he goes. Time belongs to everyone, a life belongs to one person, and youth is only a part of that life, often spent before its owner has counted it.",
            "bn": "মিন কাবলি, অর্থাৎ আগেই। হুকুমের তাড়াটা এই শব্দে। ইবন কাসীর তা এত জোরে শোনেন যে, এক বাক্যেই দুবার দ্রুত এগিয়ে যাওয়ার কথা বলেন: আল্লাহ তাঁর বান্দাদের হুকুম দিচ্ছেন তাঁর আনুগত্যে সোজা থাকার দিকে দ্রুত এগোতে, আর নেক কাজের দিকে দ্রুত এগোতে। সা'দী কথাটা পাঠকের নিজের জীবনের উপর এনে ফেলেন: তোমার সময়, তোমার জীবন আর তোমার যৌবন ফুরোনোর আগেই কাজে নামো। তিনটি ধাপে ধাপে ছোট হয়ে আসে। সময় সবার, জীবন একজনের, আর যৌবন সেই জীবনের একটা অংশ মাত্র। হিসাব করার আগেই তা প্রায়ই খরচ হয়ে যায়।"
          },
          {
            "en": "The words before a Day comes from Allah that cannot be turned back stand in 42:47 as well, after the order to respond to your Lord. As-Sa'di draws a general lesson there: verses like this one censure al-amal, counting on more time, and they command a person to seize the chance in every deed that comes his way, fa-inna li-t-ta'khiri afat, for delay has its harms. He names no particular sin. What he warns against is quieter, the habit of leaving a good deed for a later that has not been promised.",
            "bn": "যে দিন ফেরানো যাবে না, আল্লাহর পক্ষ থেকে সেই দিন আসার আগেই: এ কথাগুলো ৪২:৪৭ আয়াতেও আছে, রবের ডাকে সাড়া দেওয়ার হুকুমের পরে। সেখানে সা'দী একটি সাধারণ শিক্ষা টানেন। এ ধরনের আয়াত ‘আমাল’, অর্থাৎ আরও সময় পাওয়ার ভরসায় বসে থাকার নিন্দা করে, আর সামনে আসা প্রতিটি আমলের সুযোগ লুফে নিতে বলে, ফাইন্না লিত-তা'খীরি আফাত, কারণ দেরি করার বিপদ আছে। তিনি নির্দিষ্ট কোনো গুনাহের নাম নেন না। তাঁর সতর্কতা আরও নীরব এক অভ্যাস নিয়ে: নেক কাজ এমন এক ‘পরে’-র জন্য তুলে রাখা, যার কোনো ওয়াদা নেই।"
          },
          {
            "en": "None of the commentaries read here attaches a hadith to this verse. A general narration, not tied to it, speaks to the same loss. In Sahih al-Bukhari (6412), Ibn 'Abbas (RA) narrates that the Prophet ﷺ said: \"There are two blessings that many people are deceived into losing: health and free time.\" Both are the kind of thing as-Sa'di tells the reader to race. They are held today, they feel as if they will stay, and a face can be set toward the religion while they last.",
            "bn": "এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস জুড়ে দেয়নি। তবে একটি সাধারণ বর্ণনা, যা এ আয়াতের সঙ্গে যুক্ত নয়, একই ক্ষতির কথা বলে। সহীহ বুখারীতে (৬৪১২) ইবন আব্বাস (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: \"দুটি নেয়ামত এমন, যার ব্যাপারে বহু মানুষ ঠকে যায়: সুস্থতা আর অবসর।\" (আমাদের অনুবাদ) সা'দী যে জিনিসগুলো ফুরোনোর আগে কাজে নামতে বলেন, এ দুটি সেই জাতের। আজ হাতে আছে, মনে হয় থেকেই যাবে। যতক্ষণ আছে, ততক্ষণ দ্বীনের দিকে মুখ স্থির করা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Day None Sends Back",
          "bn": "যে দিন ফেরত যায় না"
        },
        "p": [
          {
            "en": "La maradda lahu mina Allah: there is no turning it back, from Allah. The commentators explain the closing words from different sides. At-Tabari looks at the decree: it is a day among the days of Allah whose coming nothing can turn back, because Allah has decreed that it come, so it is coming without doubt. Al-Qurtubi looks at the One who could avert it: Allah will not turn it back from them, and if He does not, no one else is in a position to push it away. Al-Baghawi looks at everyone else: no one is able to turn it back from Allah.",
            "bn": "লা মারাদ্দা লাহু মিনাল্লাহ: আল্লাহর পক্ষ থেকে তাকে ফেরানোর কিছু নেই। শেষ কথাটুকু তাফসীরকারেরা ভিন্ন ভিন্ন দিক থেকে বোঝান। তাবারী তাকান ফয়সালার দিকে: এটি আল্লাহর দিনগুলোর একটি দিন, এর আসা কিছুতেই ফেরানো যাবে না, কারণ আল্লাহ এর আসার ফয়সালা করে দিয়েছেন, তাই তা আসবেই। কুরতুবী তাকান তাঁর দিকে, যিনি চাইলে তা সরাতে পারতেন: আল্লাহ তাদের থেকে সে দিন ফেরাবেন না, আর তিনি না ফেরালে ঠেকানোর সাধ্য আর কারও নেই। বাগাভী তাকান বাকি সবার দিকে: আল্লাহর কাছ থেকে তা ফিরিয়ে দেওয়ার ক্ষমতা কারও নেই।"
          },
          {
            "en": "These are three angles on one closed door. Al-Qurtubi and al-Baghawi both say that the Day meant is the Day of Resurrection. As-Sa'di asks what the closing means for someone who had meant to begin. When that Day comes, he says, those who work are given no delay in which to start work again; the deeds are finished, and nothing is left but the recompense of those who did them. So the sentence tells a person that the Day is certain, and also that the time for work has an end.",
            "bn": "একই বন্ধ দরজাকে তিনটি দিক থেকে দেখা। কুরতুবী ও বাগাভী দুজনেই বলেন, দিনটি হলো কিয়ামতের দিন। সা'দী প্রশ্নটা তোলেন তার জন্য, যে শুরু করবে বলে ভেবে রেখেছিল। তিনি বলেন, সে দিন এসে গেলে আমলকারীদের নতুন করে আমল শুরু করার কোনো অবকাশ দেওয়া হবে না। আমলের পালা শেষ, বাকি থাকবে শুধু আমলকারীদের প্রতিদান। তাই বাক্যটি দুটি কথা জানায়: দিনটি নিশ্চিত, আর কাজ করার সময়েরও একটা শেষ আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sheep, Friends and a Headache",
          "bn": "ভেড়ার পাল, বন্ধু আর মাথাব্যথা"
        },
        "p": [
          {
            "en": "The verse ends on one verb: yawma'idhin yassadda'un, on that Day they will split apart. Al-Qurtubi notes that its full form is yatasadda'un. At-Tabari reports from Ibn 'Abbas (RA) the plain meaning, they will separate, and he explains it himself from how the Arabs speak: sada'tu al-ghanama sad'atayn, I split the sheep into two, said when a person divides a flock into two parts. It is a picture from open ground. What was one moving crowd a moment ago is now two, with space between them.",
            "bn": "আয়াত শেষ হয় একটি ক্রিয়ায়: ইয়াওমাইযিইঁ ইয়াসসাদ্দাঊন, সেদিন তারা ভাগ হয়ে যাবে। কুরতুবী জানান, শব্দটির মূল রূপ ইয়াতাসাদ্দাঊন। তাবারী ইবন আব্বাস (রাঃ) থেকে সোজা অর্থটা আনেন, তারা আলাদা হয়ে যাবে। আর নিজে আরবদের মুখের কথা দিয়ে বোঝান: সাদা'তুল গানামা সাদ'আতাইন, আমি ভেড়ার পালকে দুই ভাগ করেছি। কেউ পালকে দুই দলে ভাগ করলে এ কথা বলে। ছবিটা খোলা মাঠের। একটু আগেও যা ছিল একটাই চলমান পাল, এখন তা দুটো, মাঝখানে ফাঁকা জায়গা।"
          },
          {
            "en": "Al-Qurtubi brings two other pictures. The first is a line of poetry about companionship: we were for an age of time like the two drinking companions of Jadhimah, until it was said, they will never be split apart. The poet uses this same verb for the parting that people thought would never come. The second is an ache. People say tasadda'a al-qawm when a group scatters, and from this, he says, the word suda', headache, is derived, because it splits the parts of the head.",
            "bn": "কুরতুবী আনেন আরও দুটি ছবি। প্রথমটি বন্ধুত্ব নিয়ে কবিতার একটি পঙ্‌ক্তি: দীর্ঘ এক কাল আমরা ছিলাম জাযীমার দুই পানসঙ্গীর মতো, শেষে লোকে বলল, এরা কখনো আলাদা হবে না। যে বিচ্ছেদ কখনো আসবে না বলে সবাই ভাবত, কবি তার জন্য এই ক্রিয়াটিই ব্যবহার করেছেন। দ্বিতীয় ছবিটি ব্যথার। কোনো দল ছড়িয়ে পড়লে আরবরা বলে তাসাদ্দাআল কাওম। কুরতুবী বলেন, সুদা' বা মাথাব্যথা শব্দটিও এখান থেকেই এসেছে, কারণ তা মাথার অংশগুলোকে যেন আলাদা করে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Flocks, Many Ranks",
          "bn": "দুই দল, নানা স্তর"
        },
        "p": [
          {
            "en": "Into how many parts do they split? At-Tabari says two, and gives the words of 42:7: a party in the Garden and a party in the Blaze. He reports the same from Qatada, and from Ibn Zayd that they part to the Garden and to the Fire. Al-Baghawi and Ibn Kathir also say two, and al-Qurtubi sets the verse beside 30:14, where the verb is yatafarraqun. What the early voices said about the finality of that parting is told in the reflection on 30:14.",
            "bn": "কয় ভাগে ভাগ হবে তারা? তাবারী বলেন দুই ভাগে, আর ৪২:৭ আয়াতের কথাগুলো আনেন: এক দল জান্নাতে, আরেক দল জ্বলন্ত আগুনে। কাতাদা থেকেও তিনি একই কথা বর্ণনা করেন, আর ইবন যায়দ থেকে আনেন যে, তারা আলাদা হয়ে যাবে জান্নাতের দিকে আর জাহান্নামের দিকে। বাগাভী ও ইবন কাসীরও দুই দলের কথাই বলেন। কুরতুবী আয়াতটিকে রাখেন ৩০:১৪ আয়াতের পাশে, যেখানে ক্রিয়াটি ইয়াতাফাররাকূন। সেই বিচ্ছেদ কতটা চূড়ান্ত, তা নিয়ে প্রথম যুগের কথাগুলো আছে ৩০:১৪ আয়াতের তাদাব্বুরে।"
          },
          {
            "en": "Two others describe the scene with different words. As-Sa'di says people disperse from that Day and come away ashtatan mutafawitin, in scattered groups of differing degrees, to be shown their deeds; the Muyassar says nearly the same. Their language is that of 99:6. Neither of them disputes the two parties. Their words add that people will not all come away alike. On 99:6 Ibn Kathir relays Ibn Jurayj using this very verb, yatasadda'una ashtatan, they split apart in scattered groups, so the verb of this verse and the word of 99:6 had already met in one early sentence.",
            "bn": "আরও দুটি তাফসীর দৃশ্যটি আঁকে অন্য শব্দে। সা'দী বলেন, মানুষ সেদিন ছড়িয়ে পড়বে আর ফিরবে আশতাতান মুতাফাউইতীন হয়ে, নানা স্তরের আলাদা আলাদা দলে, যেন তাদের আমল দেখানো হয়। মুয়াসসারও প্রায় একই কথা বলে। তাঁদের ভাষাটা ৯৯:৬ আয়াতের। দুই দলের কথা তাঁরা কেউ অস্বীকার করেন না। তাঁদের কথা শুধু যোগ করে যে, সবাই সেদিন একই অবস্থায় ফিরবে না। ৯৯:৬ আয়াতে ইবন কাসীর ইবন জুরাইজের যে কথা আনেন, তাতেও এই ক্রিয়াটিই আছে: ইয়াতাসাদ্দাঊনা আশতাতা, তারা আলাদা আলাদা দলে ভাগ হয়ে যাবে। এ আয়াতের ক্রিয়া আর ৯৯:৬ আয়াতের শব্দ তাই আগেই এক বাক্যে মিলেছিল।"
          },
          {
            "en": "This needs saying plainly. The verse describes what will happen to people on a Day that Allah brings, and it licenses nothing against any living person or community. It gives no one the task of splitting the flock now, and it names nobody for either side. The order in the verse has a single object: wajhaka, your own face. The next verse, 30:44, goes on to what each person brings to that Day, and there too the deeds are a person's own.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বলছে, আল্লাহ যে দিন আনবেন, সেদিন মানুষের কী হবে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। এখনই পাল ভাগ করার দায়িত্ব সে কাউকে দেয়নি, কোনো দলের জন্য কারও নামও বলেনি। আয়াতের হুকুম একটি জিনিস নিয়েই: ওয়াজহাকা, তোমার নিজের মুখ। পরের আয়াত ৩০:৪৪ বলে, কে কী নিয়ে সেদিন হাজির হবে। সেখানেও প্রত্যেকের আমল তার নিজের।"
          }
        ]
      },
      {
        "h": {
          "en": "While You Can Still Turn",
          "bn": "যতক্ষণ ফেরা যায়"
        },
        "p": [
          {
            "en": "Two kinds of turning meet in this verse. The Day cannot be turned back, and a face still can be turned. That is where a reader stands on any ordinary morning, with as-Sa'di's three things in hand: some time, a life, perhaps some youth. Setting the face may begin with something small, a prayer given the heart as well as the body, a duty nobody sees, a right returned this week instead of next. None of it waits for a quieter season, because the verse has already said what the waiting is racing against.",
            "bn": "এ আয়াতে দুই রকম ফেরানো পাশাপাশি আছে। সেই দিনকে ফেরানো যায় না, কিন্তু মুখ এখনো ফেরানো যায়। যেকোনো সাধারণ সকালে একজন পাঠক ঠিক এখানেই দাঁড়িয়ে, হাতে সা'দীর বলা তিনটি জিনিস: কিছু সময়, একটা জীবন, হয়তো কিছুটা যৌবন। মুখ স্থির করা শুরু হতে পারে ছোট কিছু দিয়ে। এক ওয়াক্ত নামাজ, যাতে শরীরের সঙ্গে অন্তরও হাজির। একটা দায়িত্ব, যা কেউ দেখে না। কারও একটা পাওনা, যা আগামী সপ্তাহে নয়, এ সপ্তাহেই ফেরত গেল। এর কোনোটাই নিরিবিলি সময়ের অপেক্ষায় থাকে না। অপেক্ষা করতে করতে কী এসে পড়বে, আয়াত তা আগেই বলে দিয়েছে।"
          }
        ]
      }
    ]
  },
  "30:44": {
    "sections": [
      {
        "h": {
          "en": "After the Day of Splitting",
          "bn": "ভাগ হয়ে যাওয়ার দিনের পর"
        },
        "p": [
          {
            "en": "Man kafara fa-'alayhi kufruhu, wa man 'amila salihan fa-li-anfusihim yamhadun: whoever disbelieves, his disbelief is upon him, and whoever does righteousness, it is for themselves that they are making ready. Nine Arabic words, two clauses, no ornament. The verse does not stand alone. The one before it, 30:43, says: set your face toward the upright religion before a Day comes from Allah that cannot be turned back. It closes on a single verb, yawma'idhin yassadda'un, on that Day they will be split apart.",
            "bn": "মান কাফারা ফাআলাইহি কুফরুহু, ওয়া মান আমিলা সালিহান ফালিআনফুসিহিম ইয়ামহাদূন: যে কুফরি করে, তার কুফরি তারই উপর। আর যে নেক কাজ করে, এমন লোকেরা নিজেদের জন্যই প্রস্তুতি নিচ্ছে। আরবিতে মাত্র নয়টি শব্দ, দুটি বাক্যাংশ, কোনো অলংকার নেই। তবে আয়াতটি একা দাঁড়িয়ে নেই। ঠিক আগের আয়াত, ৩০:৪৩, বলে: আল্লাহর পক্ষ থেকে এমন এক দিন আসার আগে, যাকে ফেরানো যাবে না, নিজের মুখ সরল দ্বীনের দিকে স্থির রাখো। আয়াতটি শেষ হয় একটি ক্রিয়ায়: ইয়াওমাইযিন ইয়াসসাদ্দাউন, সেদিন তারা ভাগ হয়ে যাবে।"
          },
          {
            "en": "Ibn Kathir reads 30:43 as Allah commanding His servants to hasten to obedience and good deeds, and he explains the splitting plainly: they will be separated, one group in Paradise and another in the Fire. Then he quotes 30:44 and 30:45 together and comments on them as one. Read in that sequence, 30:44 answers the question its neighbour leaves open. If people are divided on that Day, what divides them? The verse names only two things, each done by a person with his own life: disbelief on one side, righteous work on the other.",
            "bn": "ইবন কাসীর ৩০:৪৩-কে পড়েন আল্লাহর আদেশ হিসেবে: বান্দারা যেন আনুগত্য ও নেক কাজের দিকে তাড়াতাড়ি এগিয়ে যায়। ভাগ হয়ে যাওয়ার ব্যাখ্যাও তিনি সোজা কথায় দেন: মানুষ আলাদা হয়ে যাবে, একদল জান্নাতে, আরেকদল জাহান্নামে। এরপর তিনি ৩০:৪৪ ও ৩০:৪৫ একসঙ্গে উদ্ধৃত করে দুটির উপর একটিই আলোচনা করেন। এই ধারায় পড়লে আগের আয়াত যে প্রশ্ন খোলা রেখে যায়, ৩০:৪৪ তার জবাব দেয়। সেদিন মানুষ যদি ভাগ হয়ে যায়, তবে ভাগ করে কীসে? আয়াত মাত্র দুটি জিনিসের নাম নেয়, দুটিই মানুষ নিজের জীবন দিয়ে করে: একদিকে কুফরি, অন্যদিকে নেক আমল।"
          }
        ]
      },
      {
        "h": {
          "en": "One Name on the Load",
          "bn": "বোঝায় একজনেরই নাম"
        },
        "p": [
          {
            "en": "At-Tabari glosses fa-'alayhi kufruhu as the burdens of his disbelief and the sins of his denying the blessings of his Lord. The word he picks, juhud, is refusal to acknowledge, and he pairs it with ni'am, favours. In his wording, disbelief is also a refusal to recognise favours a person has been living on. Al-Qurtubi is shorter: the recompense of his disbelief. Al-Baghawi uses wabal, the bad outcome that falls back on a person, and the Muyassar names it outright: the punishment of his disbelief, which is remaining forever in the Fire.",
            "bn": "তাবারী ফাআলাইহি কুফরুহু-র ব্যাখ্যা দেন এভাবে: তার কুফরির বোঝা, আর রবের নিয়ামত অস্বীকার করার গুনাহ তারই উপর। তাঁর বেছে নেওয়া শব্দ জুহূদ, মানে জেনেও না মানা। সঙ্গে জুড়ে দেন নিআম, অর্থাৎ নিয়ামতরাজি। তাঁর ভাষায় তাই, যে নিয়ামতের উপর মানুষ বেঁচে আছে, সেগুলোকে স্বীকার না করাও কুফরি। কুরতুবী আরও সংক্ষেপে বলেন: তার কুফরির প্রতিফল। বাগাভী ব্যবহার করেন ওয়াবাল শব্দটি, অর্থাৎ যে মন্দ পরিণাম মানুষের উপরেই ফিরে আসে। আর মুয়াসসার খোলাখুলি বলে দেয়: তার কুফরির শাস্তি, আর তা হলো চিরকাল জাহান্নামে থাকা।"
          },
          {
            "en": "As-Sa'di draws a second point from the preposition 'alayhi, upon him. Whoever disbelieves is punished in his own person, he says, and he adds the Qur'anic words la taziru waziratun wizra ukhra, no bearer of burdens bears the burden of another, found in several places, among them 17:15 and 35:18. The clause cuts both ways. No one else will be made to carry a disbeliever's load, and no one else can lift it from him either. In 35:18 the Qur'an adds that a heavily laden soul calling for help will find none of its load carried, even by a close relative.",
            "bn": "আলাইহি, অর্থাৎ তার উপর, এই অব্যয় থেকে সা'দী আরেকটি কথা বের করেন। তিনি বলেন, যে কুফরি করে, শাস্তি পায় সে নিজেই। সঙ্গে তিনি কুরআনের এ বাক্যটি আনেন: লা তাযিরু ওয়াযিরাতুন উইযরা উখরা, কোনো বোঝা বহনকারী অন্যের বোঝা বইবে না। কথাটি কুরআনে কয়েক জায়গায় এসেছে, তার মধ্যে ১৭:১৫ ও ৩৫:১৮। বাক্যাংশটি তাই দুই দিকেই কাটে। কাফিরের বোঝা অন্য কাউকে বইতে বাধ্য করা হবে না, আবার অন্য কেউ তার কাঁধ থেকে তা নামিয়েও নিতে পারবে না। ৩৫:১৮ আরও বলে, ভারাক্রান্ত কেউ নিজের বোঝা বইয়ে দেওয়ার জন্য ডাকলেও তার কিছুই বহন করা হবে না, ডাকা লোকটি নিকটাত্মীয় হলেও।"
          }
        ]
      },
      {
        "h": {
          "en": "What Doing Good Covers",
          "bn": "নেক কাজের পরিধি"
        },
        "p": [
          {
            "en": "The second clause opens wa man 'amila salihan, and whoever does righteousness. At-Tabari defines it in two halves: whoever obeys Allah, acting on what He commanded in this world and stopping at what He forbade there. Doing good, in his gloss, is as much about what a person holds back from as about what he performs. The phrase fi al-dunya, in this world, matters too. The work is done here, though the place it prepares lies elsewhere.",
            "bn": "দ্বিতীয় বাক্যাংশ শুরু হয় ওয়া মান আমিলা সালিহান দিয়ে, আর যে নেক কাজ করে। তাবারী একে দুই ভাগে বোঝান: যে আল্লাহর আনুগত্য করে, দুনিয়াতে তিনি যা আদেশ করেছেন তা পালন করে, আর যা নিষেধ করেছেন তা থেকে থেমে যায়। তাঁর ব্যাখ্যায় তাই নেক কাজ যতটা করার ব্যাপার, ততটাই বিরত থাকার ব্যাপার। ফিদ দুনিয়া, অর্থাৎ দুনিয়াতে, কথাটিও গুরুত্বপূর্ণ। কাজটা হয় এখানে, যদিও যে জায়গার জন্য প্রস্তুতি, তা অন্য কোথাও।"
          },
          {
            "en": "As-Sa'di widens the field. Righteous work, he says, covers the rights that belong to Allah and the rights that belong to His servants, both the obligatory and the recommended. The Muyassar's paraphrase quietly adds faith to the clause: whoever believes and does righteous deeds. That is the pairing 30:45 then states openly, those who have believed and done righteous deeds, so the deeds of the second clause are never cut loose from the faith whose opposite the first clause named.",
            "bn": "সা'দী পরিধিটা আরও বড় করে দেখান। তাঁর মতে নেক কাজের মধ্যে পড়ে আল্লাহর হক আর বান্দার হক, দুটোই, ফরজ ও মুস্তাহাব উভয়ই। মুয়াসসার তার ব্যাখ্যায় নিঃশব্দে ঈমান যোগ করে দেয়: যে ঈমান আনে ও নেক কাজ করে। পরের আয়াত ৩০:৪৫ ঠিক এই জোড়াটাই খোলাখুলি বলে: যারা ঈমান এনেছে ও নেক কাজ করেছে। ফলে দ্বিতীয় বাক্যাংশের আমল কখনো সেই ঈমান থেকে বিচ্ছিন্ন হয় না, প্রথম বাক্যাংশে যার বিপরীতের নাম নেওয়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "From Cradle to Bedding",
          "bn": "দোলনা থেকে বিছানা"
        },
        "p": [
          {
            "en": "The verb at the end, yamhadun, carries the verse's picture, and al-Qurtubi lays out its family. Mahd al-sabi is a child's cradle. Al-mihad is a bed, and mahadtu al-firash means I spread the bedding out and smoothed it. From there the root moves into ordinary affairs: tamhid al-umur is levelling matters and setting them right, tamhid al-'udhr is laying out an excuse and having it accepted, and tamahhud is becoming firmly settled. The common thread is a surface made level and ready, so that something can rest on it.",
            "bn": "শেষ ক্রিয়াটি, ইয়ামহাদূন, আয়াতের ছবিটা বহন করে। কুরতুবী এর শব্দ-পরিবার মেলে ধরেন। মাহদুস সাবী মানে শিশুর দোলনা। আল-মিহাদ মানে বিছানা। মাহাদতুল ফিরাশ মানে আমি বিছানা পেতে সমান করে দিয়েছি। সেখান থেকে ধাতুটি রোজকার কাজের দিকে যায়। তামহীদুল উমূর মানে কাজকর্ম সমান করে গুছিয়ে দেওয়া। তামহীদুল উযর মানে ওজর মেলে ধরা আর তা কবুল হওয়া। তামাহহুদ মানে মজবুত হয়ে বসে যাওয়া। সবগুলোর ভেতরের সুতো একটাই: একটা জায়গা সমান ও তৈরি করা, যাতে তার উপর কিছু স্থির হয়ে থাকতে পারে।"
          },
          {
            "en": "Al-Qurtubi then applies the picture: through righteous work they are preparing for themselves, in the Hereafter, a bed, a dwelling and a settled abode. The image is domestic and calm. Nothing in the verb suggests a fortress or a trophy. It suggests someone who goes ahead of a traveller to make up the room where he will sleep. The difference is that here the traveller and the one who makes up the room are the same person.",
            "bn": "এরপর কুরতুবী ছবিটা আয়াতের উপর বসান: নেক আমলের মাধ্যমে তারা আখিরাতে নিজেদের জন্য বিছানা, বাসস্থান আর স্থায়ী ঠিকানা তৈরি করে রাখছে। ছবিটা ঘরোয়া, শান্ত। ক্রিয়াটির মধ্যে কোনো দুর্গ বা জয়ের স্মারকের ইঙ্গিত নেই। মনে আসে এমন কারও কথা, যে মুসাফিরের আগে পৌঁছে তার ঘুমানোর ঘরটা গুছিয়ে রাখে। তফাত শুধু এই যে এখানে মুসাফির আর ঘর গোছানো লোক একই মানুষ।"
          },
          {
            "en": "At-Tabari renders yamhadun with two verbs: yasta'iddun, they make themselves ready, and yusawwun al-madja', they level the place where a person lies, so as to be safe from their Lord's punishment and escape His torment. He supports the usage with a line of poetry: imhad li-nafsika hana al-suqmu wa-l-talafu, wa la tudayyi'anna nafsan ma laha khalafu. Prepare for yourself, sickness and ruin have drawn near, and do not squander a self that has no replacement. At-Tabari adds that the people of interpretation said much the same.",
            "bn": "তাবারী ইয়ামহাদূন বোঝাতে দুটি ক্রিয়া আনেন। ইয়াসতাইদ্দূন, তারা নিজেদের তৈরি করে রাখে। আর ইউসাওয়ূনাল মাদজা, শোয়ার জায়গাটা সমান করে রাখে, যাতে রবের শাস্তি থেকে নিরাপদ থাকে আর তাঁর আযাব থেকে রক্ষা পায়। শব্দটির এ ব্যবহারের পক্ষে তিনি এক কবির পঙক্তি আনেন: ইমহাদ লিনাফসিকা হানাস সুকমু ওয়াত তালাফু, ওয়া লা তুদাইয়িআন্না নাফসান মা লাহা খালাফু। নিজের জন্য বিছানা পেতে রাখো, অসুখ আর বিনাশ কাছে এসে গেছে। আর যে প্রাণের কোনো বিকল্প নেই, তাকে নষ্ট কোরো না। তাবারী যোগ করেন, তাফসীরের আলেমরাও প্রায় এ কথাই বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "In the Grave, Then the Garden",
          "bn": "প্রথমে কবর, তারপর জান্নাত"
        },
        "p": [
          {
            "en": "Where is this bed spread? At-Tabari brings Mujahid in four reports, all through Ibn Abi Najih. In one, Mujahid says they are levelling their resting places; in the others he says, more pointedly, in the grave, and in one wording, for the grave. Al-Qurtubi relays in the grave from Mujahid through Ibn Abi Najih, and al-Baghawi builds it into his own gloss: they smooth out their beds and level them in the graves. On this reading the first night after death is already furnished by the life that came before it.",
            "bn": "বিছানাটা পাতা হচ্ছে কোথায়? তাবারী মুজাহিদের কথা আনেন চারটি বর্ণনায়, সবগুলোই ইবন আবী নাজীহের সূত্রে। একটিতে মুজাহিদ বলেন, তারা নিজেদের শোয়ার জায়গা সমান করছে। বাকিগুলোতে আরও নির্দিষ্ট করে বলেন: কবরে। আর এক বর্ণনায়: কবরের জন্য। কুরতুবীও ইবন আবী নাজীহের সূত্রে মুজাহিদের 'কবরে' কথাটি আনেন। বাগাভী কথাটা নিজের ব্যাখ্যার ভেতরেই গেঁথে দেন: তারা কবরে নিজেদের বিছানা পেতে সমান করে রাখে। এ পাঠে মৃত্যুর পরের প্রথম রাতের ঘরটা আগের জীবনই সাজিয়ে রেখে যায়।"
          },
          {
            "en": "Others look further ahead. Al-Qurtubi's own gloss, quoted above, places the bed, the dwelling and the abode in the Hereafter. The Muyassar says they are preparing the dwellings of Paradise, because they held fast to obeying their Lord. As-Sa'di says they are making ready and building up their Hereafter, getting themselves prepared to win its stations and its chambers. Here the bed becomes a home with rooms, and the doer of good is its builder as well as its resident.",
            "bn": "কেউ কেউ আরও সামনে তাকান। কুরতুবীর নিজের ব্যাখ্যা, যা আগে বলা হয়েছে, বিছানা, বাসস্থান আর ঠিকানাকে রাখে আখিরাতে। মুয়াসসার বলে, রবের আনুগত্য আঁকড়ে থাকার কারণে তারা জান্নাতের মনজিলগুলো তৈরি করে রাখছে। সা'দী বলেন, তারা প্রস্তুতি নিচ্ছে, নিজেদের আখিরাত আবাদ করছে, তার মনজিল আর কক্ষগুলো জয় করার জন্য তৈরি হচ্ছে। এখানে বিছানা হয়ে যায় অনেক কামরার এক ঘর। আর নেক আমলকারী সে ঘরের নির্মাতা, আবার বাসিন্দাও।"
          },
          {
            "en": "These read less like rival positions than like stations on one road. None of the commentators fetched here argues against another, and nothing in the verb ties it to a single place. The grave comes first and the Garden after it, and a bed smoothed in the one belongs to the home built in the other. What the readings share is the direction of the work. It is done now, by the person who will need it, and it is waiting when that person arrives.",
            "bn": "এগুলো পরস্পরবিরোধী মত বলে মনে হয় না, বরং একই পথের কয়েকটি মনজিল। এখানে যাঁদের তাফসীর দেখা হয়েছে, তাঁদের কেউ অন্যের মত খণ্ডন করেননি। ক্রিয়াটিও কোনো এক জায়গায় বাঁধা নয়। আগে কবর, পরে জান্নাত। একটিতে সমান করা বিছানা অন্যটিতে গড়া ঘরেরই অংশ। সব ব্যাখ্যায় যা মেলে, তা হলো কাজের দিক। কাজটা হচ্ছে এখন, যার দরকার হবে সে নিজেই করছে। আর সে যখন পৌঁছাবে, কাজটা তার জন্য অপেক্ষা করে থাকবে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Alone, Many at Work",
          "bn": "একজন একা, অনেকে কাজে"
        },
        "p": [
          {
            "en": "The shape of the verse rewards a slow reading. The first clause is singular throughout: man kafara, fa-'alayhi, kufruhu, he and his. The second begins the same way, man 'amila salihan, and then turns plural: fa-li-anfusihim yamhadun, for themselves they prepare. One word, man, governs both clauses, and the verse lets it be heard as one person in the first and as many in the second. That is an observation from the wording, not a ruling drawn by the commentators fetched here, but it is hard to miss: the one stands alone with his load, the many are at work.",
            "bn": "আয়াতের গড়নটা ধীরে পড়লে কিছু চোখে পড়ে। প্রথম বাক্যাংশ পুরোটাই একবচন: মান কাফারা, ফাআলাইহি, কুফরুহু, সে আর তার। দ্বিতীয়টাও শুরু হয় একইভাবে, মান আমিলা সালিহান, তারপর হঠাৎ বহুবচন: ফালিআনফুসিহিম ইয়ামহাদূন, তারা নিজেদের জন্য প্রস্তুতি নেয়। দুই বাক্যাংশেই একটি শব্দ, মান, আর আয়াত প্রথমটিতে তাকে একজন হিসেবে, দ্বিতীয়টিতে অনেকজন হিসেবে শোনায়। এটা শব্দের গড়ন থেকে পাওয়া একটা পর্যবেক্ষণ, এখানে দেখা তাফসীরগুলোর কোনো সিদ্ধান্ত নয়। তবু চোখ এড়ানো কঠিন: একজন নিজের বোঝা নিয়ে একা দাঁড়িয়ে, অনেকে মিলে কাজে ব্যস্ত।"
          },
          {
            "en": "The order inside the second clause matters too. Fa-li-anfusihim, for themselves, comes before the verb, and as-Sa'di draws the sense from it: for themselves, not for anyone else. The same two-sided frame appears elsewhere with other wording. In 41:46, whoever does righteousness, it is for his own soul, and whoever does evil does so against it. In 45:15 the same two halves are followed by: then to your Lord you will be returned. Here in ar-Rum, the evil half is named as disbelief, and the good half is given its picture of a bed.",
            "bn": "দ্বিতীয় বাক্যাংশের ভেতরের ক্রমটাও লক্ষ করার মতো। ফালিআনফুসিহিম, নিজেদের জন্য, কথাটা ক্রিয়ার আগে এসেছে। সা'দী এখান থেকেই অর্থ টানেন: নিজেদের জন্য, অন্য কারও জন্য নয়। একই দুই দিকের কাঠামো কুরআনের অন্য জায়গাতেও আছে, অন্য শব্দে। ৪১:৪৬ বলে, যে নেক কাজ করে, নিজের কল্যাণেই করে, আর যে মন্দ করে, তার ফল তার নিজের উপরেই। ৪৫:১৫-তেও একই দুই ভাগ, তারপর: অতঃপর তোমাদের রবের কাছেই তোমাদের ফিরিয়ে নেওয়া হবে। সূরা রূমের এই আয়াতে মন্দ দিকটার নাম কুফরি, আর ভালো দিকটা পেয়েছে বিছানার ছবি।"
          }
        ]
      },
      {
        "h": {
          "en": "Paid From His Bounty",
          "bn": "তাঁর অনুগ্রহ থেকে প্রতিদান"
        },
        "p": [
          {
            "en": "The next verse, 30:45, gives the purpose: li-yajziya alladhina amanu wa 'amilu al-salihati min fadlihi, that He may reward those who believed and did righteous deeds out of His bounty. Ibn Kathir, who comments on the two verses as one, explains that He rewards them with the reward of bounty: a good deed with ten like it, up to 700 times, up to whatever Allah wills. The bed is their own work; the home they find is larger than that work could pay for.",
            "bn": "পরের আয়াত, ৩০:৪৫, উদ্দেশ্যটা বলে দেয়: লিইয়াজযিয়াল্লাযীনা আমানূ ওয়া আমিলুস সালিহাতি মিন ফাদলিহী, যাতে তিনি নিজ অনুগ্রহে তাদের প্রতিদান দেন, যারা ঈমান এনেছে ও নেক কাজ করেছে। ইবন কাসীর দুই আয়াতের উপর একসঙ্গে আলোচনা করেন। তিনি বলেন, আল্লাহ তাদের প্রতিদান দেন অনুগ্রহের হিসেবে: একটি নেকির বদলে দশটি, ৭০০ গুণ পর্যন্ত, আর আল্লাহ যত চান ততদূর। বিছানাটা তাদের নিজেদের আমল। কিন্তু যে ঘর তারা পায়, তা সেই আমলের দামের চেয়ে অনেক বড়।"
          },
          {
            "en": "Ibn Kathir cites no narration here, but his numbers match a general report in Sahih al-Bukhari (6491), from Ibn Abbas (RA), which is not attached to this verse. There the Prophet ﷺ relates from his Lord how deeds are written. A good deed only intended counts as one complete good deed, and one carried out counts as ten, up to 700 times and many times more. A bad deed intended and left counts as a good deed, and one carried out counts as one bad deed. The full wording is in the reflection on 6:160.",
            "bn": "ইবন কাসীর এখানে কোনো বর্ণনা উল্লেখ করেননি। তবে তাঁর সংখ্যাগুলো ইবন আব্বাস (রাঃ) থেকে সহীহ বুখারীর (৬৪৯১) একটি সাধারণ হাদীসের সঙ্গে মেলে, যা এ আয়াতের সঙ্গে যুক্ত নয়। সেখানে নবী ﷺ তাঁর রবের পক্ষ থেকে জানান, আমল কীভাবে লেখা হয়। নেক কাজের শুধু ইচ্ছা করলে তা একটি পূর্ণ নেকি। করে ফেললে দশটি, ৭০০ গুণ পর্যন্ত, আরও বহু গুণ পর্যন্ত। মন্দ কাজের ইচ্ছা করে তা ছেড়ে দিলে সেটিও একটি নেকি। আর করে ফেললে একটিমাত্র গুনাহ। পুরো ভাষ্য আছে ৬:১৬০ আয়াতের আলোচনায়।"
          },
          {
            "en": "Sahih Muslim (2577) has a longer narration from Abu Dharr (RA), also general and not attached to this verse, which ends on the same ground. The deeds that are counted there are the servants' own, and they are the ones repaid for them; its closing words are quoted in the reflection on 41:46. That is the sense at-Tabari gives the bed in this verse: people level it for themselves, to be safe from their Lord's punishment. No tafsir read for 30:44 attaches a hadith to the verse.",
            "bn": "সহীহ মুসলিমে (২৫৭৭) আবূ যার (রাঃ) থেকে আরও দীর্ঘ একটি বর্ণনা আছে। সেটিও সাধারণ, এ আয়াতের সঙ্গে যুক্ত নয়, তবে তার শেষ কথা একই জায়গায় এসে দাঁড়ায়। সেখানে যে আমল গোনা হয় তা বান্দাদের নিজেদের, আর তার প্রতিদানও পায় তারাই। শেষ অংশটি উদ্ধৃত আছে ৪১:৪৬ আয়াতের আলোচনায়। এ আয়াতের বিছানার অর্থও তাবারী এভাবেই করেন: মানুষ তা নিজের জন্যই পেতে রাখে, যেন রবের শাস্তি থেকে নিরাপদ থাকে। ৩০:৪৪-এর জন্য দেখা তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verdict That Stays With Him",
          "bn": "যে ফয়সালা তাঁরই হাতে"
        },
        "p": [
          {
            "en": "On the close of 30:45, innahu la yuhibbu al-kafirin, He does not love the disbelievers, Ibn Kathir adds a line that governs how the first clause of 30:44 should be heard: and with this He is the Just among them, who does not wrong. The disbeliever's load is his own, measured and never inflated. The believer's reward is beyond measure. Whatever is uneven in the verse leans towards generosity, never towards injustice.",
            "bn": "৩০:৪৫-এর শেষ কথা, ইন্নাহূ লা ইউহিব্বুল কাফিরীন, তিনি কাফিরদের ভালোবাসেন না, এর উপর ইবন কাসীর একটি বাক্য যোগ করেন। ৩০:৪৪-এর প্রথম বাক্যাংশ কীভাবে শুনতে হবে, সেটা এ বাক্যই ঠিক করে দেয়: এর পরও তিনি তাদের ব্যাপারে ন্যায়পরায়ণ, কারও উপর জুলুম করেন না। কাফিরের বোঝা তার নিজের, মাপা, কখনো বাড়ানো নয়। মুমিনের প্রতিদান মাপের বাইরে। আয়াতে যেটুকু অসমতা, তা ঝুঁকে আছে উদারতার দিকে, কখনো অবিচারের দিকে নয়।"
          },
          {
            "en": "This needs saying plainly. The verse describes what Allah sets for disbelief and for righteous work on a Day that He alone brings. It names no one, and it licenses nothing against any living person or community: no contempt, no harm, no verdict passed in advance. Who will be found on which side is not known to the reader, and the verse turns the reader towards his own deeds. Its practical weight falls on the second clause, where every hearer is told what his days are already doing.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। যে দিন কেবল আল্লাহই আনবেন, সেদিন কুফরি আর নেক আমলের জন্য তিনি কী নির্ধারণ করে রেখেছেন, আয়াতটি তারই বর্ণনা দেয়। এতে কারও নাম নেই। আর আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না: অবজ্ঞার নয়, ক্ষতি করার নয়, আগেভাগে রায় দিয়ে দেওয়ারও নয়। কে কোন দলে পড়বে, পাঠক তা জানে না। আয়াত বরং পাঠককে ফিরিয়ে দেয় তার নিজের আমলের দিকে। এর আসল ভার দ্বিতীয় বাক্যাংশে, যেখানে প্রত্যেক শ্রোতাকে জানানো হয়, তার দিনগুলো এখনই কী করে চলেছে।"
          },
          {
            "en": "Read slowly, the verse turns ordinary acts into housekeeping for a home not yet seen. A prayer offered when it is inconvenient, a right paid to someone who could not have demanded it, a sin left alone when no one would have known: in at-Tabari's words, each levels the place where a person will lie. Mujahid's answer, in the grave, makes the timetable short. The bed is being made now, by the person who will sleep in it.",
            "bn": "ধীরে পড়লে আয়াতটি রোজকার সাধারণ কাজগুলোকে বানিয়ে দেয় না-দেখা এক ঘরের গৃহস্থালি। অসুবিধার মধ্যেও পড়া নামায, এমন কারও হক আদায় করা যে নিজে দাবি করতেও পারত না, এমন গুনাহ ছেড়ে দেওয়া যা কেউ জানতেও পারত না: তাবারীর ভাষায়, প্রতিটিই শোয়ার জায়গাটা সমান করে। মুজাহিদের জবাব, কবরে, সময়টাকে আরও কাছে এনে দেয়। বিছানাটা পাতা হচ্ছে এখনই, আর যে শোবে সে নিজেই পাতছে।"
          }
        ]
      }
    ]
  },
  "30:46": {
    "sections": [
      {
        "h": {
          "en": "A Sign in the Wind",
          "bn": "বাতাসে এক নিদর্শন"
        },
        "p": [
          {
            "en": "The verse opens the way a whole run of verses in this surah open: wa-min ayatihi, and of His signs. At-Tabari reads ayat here as His evidences and proofs of His oneness, that He alone is the God of everything. As-Sa'di widens it: the wind is among the proofs that point to His mercy, to His raising of the dead, and to His being the only God worthy of worship. The sign chosen is not a mountain or a star but moving air, something no one sees and everyone feels.",
            "bn": "আয়াতটি শুরু হয় ঠিক সেভাবে, যেভাবে এই সূরার পর পর কয়েকটি আয়াত শুরু হয়েছে, ওয়া মিন আয়াতিহি, আর তাঁর নিদর্শনসমূহের মধ্যে। তাবারী এখানে আয়াত শব্দের অর্থ করেন তাঁর একত্বের প্রমাণ ও দলিল, যে তিনিই সবকিছুর একমাত্র ইলাহ। সাদী অর্থটাকে আরও বিস্তৃত করেন। বাতাস সেই প্রমাণগুলোর একটি, যা ইঙ্গিত করে তাঁর রহমতের দিকে, মৃতকে তাঁর জীবিত করার দিকে, আর তিনিই যে একমাত্র ইবাদতের যোগ্য তার দিকে। নিদর্শন হিসেবে বেছে নেওয়া হয়েছে পাহাড় বা তারা নয়, বরং চলমান বাতাস, যা কেউ দেখে না অথচ সবাই টের পায়।"
          },
          {
            "en": "What follows is a single act of Allah unfolded into a chain of mercies. He sends the winds; the winds herald rain; the rain is a mercy you are made to taste; ships run on that same wind; trade and livelihood travel with the ships; and the sentence closes on gratitude. One thing you cannot hold is traced outward until it touches your food, your work and your sea routes. The reader is asked to follow the chain link by link and see one Hand behind all of it.",
            "bn": "এরপর আল্লাহর একটিমাত্র কাজ খুলে খুলে রহমতের এক লম্বা শিকল হয়ে যায়। তিনি বাতাস পাঠান; বাতাস বৃষ্টির সুসংবাদ আনে; সেই বৃষ্টি এমন রহমত, যার স্বাদ আপনাকে চাখানো হয়; সেই বাতাসেই চলে নৌযান; নৌযানের সঙ্গে চলে ব্যবসা আর জীবিকা; আর বাক্যটি শেষ হয় শুকরিয়ায়। যে জিনিস হাতে ধরা যায় না, তার সূত্র ধরে টেনে আনা হয় আপনার খাবার, আপনার কাজ আর আপনার সমুদ্রপথ পর্যন্ত। পাঠককে বলা হচ্ছে, শিকলটা একটা একটা কড়া ধরে এগোন, আর দেখুন সবকিছুর পেছনে একটিমাত্র হাত।"
          }
        ]
      },
      {
        "h": {
          "en": "Heralds Before the Gift",
          "bn": "দানের আগে আসে খবর"
        },
        "p": [
          {
            "en": "Mubashshirat is the first word of function: the winds are sent as bringers of good tidings. At-Tabari, citing Mujahid, reads the glad tidings plainly as rain, so the winds are sent bearing tidings of the downpour and the mercy. Al-Qurtubi gives the reason the winds can count as good news at all: they are heralds because they come before it, ahead of the rain they announce. The herald is not the gift. It is the sign that the gift is on its way.",
            "bn": "বাতাস কী কাজ করে, তা বলার প্রথম শব্দ মুবাশশিরাত: বাতাস পাঠানো হয় সুসংবাদদাতা হিসেবে। তাবারী মুজাহিদের সূত্রে সুসংবাদটাকে সোজাসুজি বৃষ্টি বলে ধরেন; অর্থাৎ বাতাস আসে বর্ষণ আর রহমতের খবর নিয়ে। বাতাসকে আদৌ সুসংবাদ বলা যায় কেন, কুরতুবী তার কারণও বলে দেন: বাতাস খবর আনে, কারণ সে আসে আগে, যে বৃষ্টির ঘোষণা দেয় তারও আগে। খবরবাহক নিজে দান নয়। সে কেবল জানান দেয় যে দান পথে আছে।"
          },
          {
            "en": "Al-Muyassar and as-Sa'di describe how the wind carries its message: it stirs up the clouds and gathers them, and at that the hearts of people rejoice before a single drop has fallen. As-Sa'di's phrase is that souls take glad tidings from it before its descent. The good news, in other words, is built into the waiting. You are given the hope first, on purpose, so that the mercy meets a heart already turned upward and expectant rather than a heart caught off guard.",
            "bn": "মুয়াসসার আর সাদী বলেন বাতাস কীভাবে তার খবর বহন করে। সে মেঘ জাগিয়ে তোলে আর তাদের একত্র করে, আর তাতেই মানুষের মন এক ফোঁটা পড়ার আগেই আনন্দে ভরে ওঠে। সাদীর কথায়, তা নামার আগেই মন তা থেকে সুসংবাদ নেয়। অর্থাৎ সুসংবাদটা অপেক্ষার ভেতরেই গেঁথে দেওয়া। আশাটা আপনাকে আগে দেওয়া হয়, ইচ্ছে করেই, যাতে রহমত এসে পায় এমন এক হৃদয় যা আগেই উপরে তাকিয়ে প্রতীক্ষায় আছে, হঠাৎ অপ্রস্তুত অবস্থায় ধরা পড়া নয়।"
          },
          {
            "en": "There is a mercy in that order worth pausing on. Allah could have sent the rain without warning. Instead He sends a messenger ahead of it, a shift in the air that the farmer and the traveller learn to read. The gift is announced before it arrives. For a people taught throughout this surah to read His signs, the wind is a daily rehearsal: notice the herald, trust the promise, and let the hope itself be counted among the kindnesses.",
            "bn": "এই ক্রম নিয়ে একটু থামা যায়, এর মধ্যে এক রহমত আছে। আল্লাহ বিনা খবরে বৃষ্টি পাঠাতে পারতেন। তার বদলে তিনি তার আগে একজন খবরবাহক পাঠান, বাতাসের এক পরিবর্তন যা চাষি আর পথিক পড়তে শেখে। দান আসার আগেই তার ঘোষণা হয়ে যায়। যে জাতিকে এই সূরা জুড়ে তাঁর নিদর্শন পড়তে শেখানো হচ্ছে, তাদের কাছে বাতাস রোজকার এক অনুশীলন। খবরবাহককে খেয়াল করুন, প্রতিশ্রুতিতে ভরসা রাখুন, আর আশাটুকুকেও দয়ার তালিকায় গুনে নিন।"
          }
        ]
      },
      {
        "h": {
          "en": "Made to Taste Mercy",
          "bn": "রহমত আস্বাদন করানো"
        },
        "p": [
          {
            "en": "The second purpose is to let you taste His mercy. Every commentator here reads the mercy as the rain itself. At-Tabari and Ibn Kathir gloss it as the rain He sends down, by which He revives the land and the servants. The land that was dead greens again; the people who were waiting are fed. What is striking is the verb. Allah does not say He gives you His mercy; He says He lets you taste it, and tasting is partial, immediate, personal, the first contact of something larger on the tongue.",
            "bn": "দ্বিতীয় উদ্দেশ্য, যাতে তিনি তোমাদের তাঁর রহমত আস্বাদন করান। এখানে প্রত্যেক তাফসীরকার রহমত বলতে বৃষ্টিকেই বোঝেন। তাবারী আর ইবন কাসীর এর ব্যাখ্যা দেন, সেই বৃষ্টি যা তিনি নামান, যা দিয়ে তিনি জমিন আর বান্দাদের জীবিত করেন। যে জমিন মরে ছিল তা আবার সবুজ হয়, যে মানুষ অপেক্ষায় ছিল তারা খাবার পায়। চমকপ্রদ হল ক্রিয়াটা। আল্লাহ বলেন না যে তিনি তাঁর রহমত দিয়ে দেন, বলেন তিনি তা আস্বাদন করান, আর আস্বাদন তো আংশিক, তাৎক্ষণিক, ব্যক্তিগত, বড় কিছুর প্রথম ছোঁয়া জিভের ডগায়।"
          },
          {
            "en": "The wording is min rahmatihi, of His mercy, a portion and not the whole. As-Sa'di draws the lesson out: you are made to taste enough of His mercy to recognise what it is, that His mercy is the thing which rescues His servants and draws their provision to them. The taste is meant to teach. A sip of rain on dry ground is a small sign pointing at an ocean, and the one who tastes it rightly reads past the water to the One who sent it down.",
            "bn": "শব্দটা মিন রহমাতিহি, তাঁর রহমতের কিছু অংশ, গোটাটা নয়। সাদী শিক্ষাটা টেনে বের করেন। আপনাকে তাঁর রহমতের ততটুকু আস্বাদন করানো হয় যাতে আপনি চিনতে পারেন তা আসলে কী, যে তাঁর রহমতই বান্দাদের রক্ষা করে আর তাদের কাছে রিযিক টেনে আনে। আস্বাদনটা শেখানোর জন্য। শুকনো মাটিতে এক চুমুক বৃষ্টি এক ছোট নিদর্শন, যা দেখায় এক সাগরের দিকে, আর যে ঠিকভাবে তা আস্বাদন করে সে পানি পেরিয়ে পড়ে নেয় সেই একমাত্র সত্তাকে, যিনি তা নামিয়েছেন।"
          },
          {
            "en": "As-Sa'di takes the taste one step further, toward action. Having tasted that His mercy is what saves and supplies, he says, the servant begins to long to do more of the righteous deeds that open the treasuries of that mercy. The rain, then, is not only food for the body. It is an argument. It shows a man in a single season what Allah's mercy does, so that he wants to live in a way that keeps drawing on it.",
            "bn": "সাদী আস্বাদনের কথাটা আরও এক ধাপ এগিয়ে নেন, আমলের দিকে। তিনি বলেন, বান্দা যখন চেখে দেখে যে তাঁর রহমতই বাঁচায় আর রিযিক জোগায়, তখন তার মনে আগ্রহ জাগে সেই নেক আমল আরও বেশি করার, যা এই রহমতের ভান্ডার খুলে দেয়। তাহলে বৃষ্টি কেবল দেহের খাবার নয়, এ এক যুক্তিও। একটি মৌসুমেই বৃষ্টি মানুষকে দেখিয়ে দেয় আল্লাহর রহমত কী করে, যাতে সে এমনভাবে বাঁচতে চায় যে এই রহমত বারবার তার ভাগে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ships at His Command",
          "bn": "তাঁর হুকুমে চলে নৌযান"
        },
        "p": [
          {
            "en": "The third purpose moves from land to sea: so the ships may sail at His command. Ibn Kathir notes the obvious mechanism and then names its driver: the ships run on the sea, and their movement is only by the wind. The same air that herded the clouds now fills the sails. One cause, sent once, reaches the farmer's field and the merchant's deck at the same time. The verse keeps widening the circle of who the wind serves.",
            "bn": "তৃতীয় উদ্দেশ্য স্থল ছেড়ে সমুদ্রে যায়: যাতে তাঁর হুকুমে নৌযান চলে। ইবন কাসীর প্রথমে চোখের সামনের ব্যাপারটা বলেন, তারপর বলেন কে একে চালায়: নৌযান সাগরে চলে, আর চলে কেবল বাতাসের জোরে। যে বাতাস মেঘ তাড়িয়ে এনেছিল, সে-ই এখন পাল ভরায়। একবার পাঠানো একটি কারণ একই সঙ্গে পৌঁছে যায় চাষির ক্ষেতে আর বণিকের জাহাজে। বাতাস কার কার কাজে লাগে, আয়াত সেই বৃত্ত ক্রমেই বড় করে চলে।"
          },
          {
            "en": "Al-Qurtubi asks why the verse adds at His command, and his answer keeps the wind from ever becoming an independent power. The winds blow, he says, but are not always favourable, so ships must be anchored and held in place by effort; and sometimes a gale rises and sinks them, and that too is by His command. The sentence that promises the wind as a servant will not let you forget that the servant obeys only Allah. The breeze that carries you and the storm that could drown you answer to one word.",
            "bn": "কুরতুবী প্রশ্ন করেন, আয়াত কেন জুড়ে দেয় তাঁর হুকুমে, আর তাঁর জবাব বাতাসকে কখনো স্বাধীন শক্তি হতে দেয় না। বাতাস বয়, তিনি বলেন, কিন্তু সব সময় অনুকূল নয়, তাই নৌযান নোঙর করে বেঁধে রাখতে হয় কষ্ট করে, আর কখনো ঝড় ওঠে আর তা ডুবিয়ে দেয়, সেটাও তাঁর হুকুমে। যে বাক্য বাতাসকে সেবক হিসেবে পেশ করে, সেটাই আপনাকে ভুলতে দেয় না যে সেবক কেবল আল্লাহরই হুকুম মানে। যে বাতাস আপনাকে বয়ে নেয় আর যে ঝড় আপনাকে ডোবাতে পারে, দুটোই একই কথার অধীন।"
          }
        ]
      },
      {
        "h": {
          "en": "Trade on the Wind",
          "bn": "বাতাসে ভর করে ব্যবসা"
        },
        "p": [
          {
            "en": "The fourth purpose is human work: so you may seek of His bounty. Ibn Kathir reads fadl here as provision through trade, earning a living, and travelling from region to region and land to land. Al-Baghawi narrows it to seeking provision by trade across the sea; at-Tabari widens it to the provisions and livelihoods He apportioned among you. The wind that announced rain and drove the ships is now underwriting commerce. What begins as weather ends as a man's income.",
            "bn": "চতুর্থ উদ্দেশ্য মানুষের পরিশ্রম, যাতে তোমরা তাঁর অনুগ্রহ সন্ধান কর। ইবন কাসীর এখানে ফদল বলতে বোঝেন ব্যবসার মাধ্যমে রিযিক, জীবিকা নির্বাহ, আর এক অঞ্চল থেকে আরেক অঞ্চলে, এক দেশ থেকে আরেক দেশে সফর। বাগাভী একে সীমিত করেন সাগরপথে ব্যবসায় রিযিক খোঁজায়, তাবারী একে বিস্তৃত করেন সেই রিযিক আর জীবিকায় যা তিনি তোমাদের মধ্যে ভাগ করে দিয়েছেন। যে বাতাস বৃষ্টির খবর দিল আর নৌযান চালাল, সে-ই এখন ব্যবসার ভিত জোগায়। যা শুরু হয় আবহাওয়া হিসেবে, তা শেষ হয় একজন মানুষের আয়ে।"
          },
          {
            "en": "Notice the word the verse chooses for the human part: tabtaghu, you seek, you go out and look for it. Allah sends the wind; the mercy and the ships are His doing, stated as His purposes. But the bounty is something you are sent out to pursue. The effort is real and the verse honours it. Yet it is called of His bounty, so even the striving is set inside a gift. You work for your provision, and what you work within was sent to you before you lifted a hand.",
            "bn": "খেয়াল করুন আয়াত মানুষের অংশের জন্য কোন শব্দ বেছে নেয়, তাবতাগূ, তোমরা সন্ধান কর, বেরিয়ে পড় আর খোঁজ। আল্লাহ বাতাস পাঠান, রহমত আর নৌযান তাঁরই কাজ, তাঁর উদ্দেশ্য হিসেবে বলা। কিন্তু অনুগ্রহ এমন জিনিস যার পেছনে আপনাকে পাঠানো হয়। পরিশ্রমটা সত্যি, আর আয়াত তাকে মর্যাদা দেয়। তবু তাকে বলা হয় তাঁর অনুগ্রহ, তাই চেষ্টাটুকুও বসানো থাকে এক দানের ভেতরে। আপনি রিযিকের জন্য খাটেন, আর যার ভেতরে থেকে খাটেন তা হাত তোলার আগেই আপনার কাছে পাঠানো হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "From Certain to Perhaps",
          "bn": "নিশ্চিত থেকে হয়তো"
        },
        "p": [
          {
            "en": "The sentence changes gear at the end. Three purposes are stated with a plain lam of purpose: to let you taste, so the ships may sail, so you may seek. The last is different: la'allakum tashkurun, that perhaps you may be grateful. The mercies are certain; they are what the wind is for. Gratitude is not stated as a certainty but held out as the hoped-for response. Allah guarantees the gift and leaves the thanks open, because thanks that could not be withheld would not be thanks at all.",
            "bn": "শেষে এসে বাক্যের সুর বদলে যায়। তিনটি উদ্দেশ্য বলা হয়েছে সাধারণ কারণবাচক লাম দিয়ে: আস্বাদন করাতে, নৌযান চালাতে, অনুগ্রহ খুঁজতে। শেষটি আলাদা: লাআল্লাকুম তাশকুরূন, যাতে হয়তো তোমরা কৃতজ্ঞ হও। রহমতগুলো নিশ্চিত, বাতাস সেগুলোর জন্যই। কিন্তু শুকরিয়াকে নিশ্চিত বলে ঘোষণা করা হয়নি; একে সামনে রাখা হয়েছে প্রত্যাশিত জবাব হিসেবে। আল্লাহ দানের নিশ্চয়তা দেন আর শুকরিয়াকে খোলা রাখেন, কারণ যে শুকরিয়া আটকে রাখা যায় না তা তো আর শুকরিয়াই নয়।"
          },
          {
            "en": "As-Sa'di reads this closing clause as the whole point of the favours. The intent behind the blessings, he writes, is that they be met with the gratitude of Allah, so that He may increase them for you and keep them upon you. Ibn Kathir fills in what there is to thank for: the favours of Allah, outward and inward, that can be neither counted nor enumerated. The rain you can see; the thousand hidden mercies you cannot. Gratitude is simply the honest reading of a life held up by both.",
            "bn": "সাদী এই শেষ অংশটাকে পড়েন গোটা নিয়ামতের আসল উদ্দেশ্য হিসেবে। তিনি লেখেন, নিয়ামতের পেছনের মকসুদ হলো, তা আল্লাহর শুকরিয়া দিয়ে বরণ করা হোক, যাতে তিনি তা তোমাদের জন্য বাড়িয়ে দেন আর তোমাদের উপর টিকিয়ে রাখেন। কীসের শুকরিয়া, ইবন কাসীর তা বলে দেন: আল্লাহর নিয়ামত, প্রকাশ্য আর গোপন, যা গোনাও যায় না, হিসাবও করা যায় না। বৃষ্টি আপনি দেখেন, হাজারো গোপন রহমত দেখেন না। যে জীবন এই দুই রকম রহমতের উপর দাঁড়িয়ে আছে, তাকে সৎভাবে পড়লে যা দাঁড়ায় তা-ই শুকরিয়া।"
          },
          {
            "en": "As-Sa'di also names the other road. To meet a favour with ingratitude and disobedience, he says, is the state of whoever turns Allah's blessing into a trial and his gift into something he is now liable to lose, exposed to its removal. The warning is quiet but exact. The wind that was sent as mercy does not stay mercy in a heart that refuses to read it. What the verse offers as a gift can be forfeited by whoever will not say thank you.",
            "bn": "সাদী অন্য পথটার কথাও বলেন। নিয়ামত পেয়ে যে অকৃতজ্ঞ হয় আর নাফরমানি করে, সে আল্লাহর নিয়ামতকে বানিয়ে ফেলে বিপদ, আর তাঁর দানকে বানায় এমন কিছু, যা যেকোনো সময় হাতছাড়া হতে পারে, যা কেড়ে নেওয়ার মুখে দাঁড়িয়ে আছে। সতর্কবাণীটা নিচু স্বরে, তবু নিখুঁত। যে বাতাস রহমত হয়ে এসেছিল, যে হৃদয় তা পড়তে রাজি নয়, সেখানে তা আর রহমত থাকে না। আয়াত যা দান হিসেবে দেয়, শুকরিয়া জানাতে যে রাজি নয় সে তা হারাতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Gets the Credit",
          "bn": "কৃতিত্ব কার"
        },
        "p": [
          {
            "en": "One sound hadith turns this verse into a test of the tongue. Al-Bukhari records from Zayd ibn Khalid al-Juhani that the Prophet ﷺ led the dawn prayer at al-Hudaybiyyah after a night of rain, then turned and asked, Do you know what your Lord has said? He told them Allah said that among His servants that morning were a believer and a disbeliever: whoever said, We were given rain by the bounty of Allah and His mercy, believes in Me and disbelieves in the stars; and whoever said, by such-and-such a star, disbelieves in Me and believes in the star.",
            "bn": "একটি সহীহ হাদিস এই আয়াতকে মুখের কথার পরীক্ষা বানিয়ে দেয়। বুখারী জায়েদ ইবনে খালিদ আল-জুহানী (রাঃ) থেকে বর্ণনা করেন: রাতে বৃষ্টি হওয়ার পর নবী ﷺ হুদায়বিয়ায় ফজরের নামাজ পড়ালেন, তারপর লোকদের দিকে ফিরে জিজ্ঞেস করলেন, তোমরা কি জানো তোমাদের রব কী বলেছেন? এরপর জানালেন, আল্লাহ বলেছেন, আজ সকালে আমার বান্দাদের কেউ মুমিন হয়ে উঠল, কেউ কাফির। যে বলল, আল্লাহর অনুগ্রহ ও রহমতে আমরা বৃষ্টি পেয়েছি, সে আমার উপর ঈমান আনল আর তারকাকে অস্বীকার করল। আর যে বলল, অমুক অমুক তারকার কারণে বৃষ্টি পেয়েছি, সে আমাকে অস্বীকার করল আর তারকার উপর ঈমান আনল।"
          },
          {
            "en": "The believer's words in the hadith are the verse's own words put back on human lips. The rain in this verse is His mercy, and the livelihood it feeds is His bounty; the man Allah calls a believer attributes the rain to exactly that, bi-fadlillahi wa-rahmatihi, the bounty of Allah and His mercy. The difference between faith and its opposite, here, is not whether the rain fell. It is who you name when it does. Gratitude, the verse's final purpose, begins the moment you credit the right Giver.",
            "bn": "হাদিসে মুমিনের মুখের কথাটি আসলে আয়াতেরই কথা, মানুষের মুখে ফিরে এসেছে। এ আয়াতে বৃষ্টি তাঁর রহমত, আর সেই বৃষ্টি যে রিজিক জোগায়, তা তাঁর অনুগ্রহ। আল্লাহ যাকে মুমিন বলেছেন, সে বৃষ্টির কৃতিত্ব দেয় ঠিক এই দুটিকেই: বিফাদলিল্লাহি ওয়া রহমাতিহি, আল্লাহর অনুগ্রহ ও তাঁর রহমতে। এখানে ঈমান আর কুফরের তফাত বৃষ্টি হলো কি হলো না, তাতে নয়। তফাত হলো, বৃষ্টি হলে আপনি কার নাম নেন। আয়াতের শেষ লক্ষ্য শুকরিয়া, আর তা শুরু হয় সেই মুহূর্তে, যখন আপনি আসল দাতাকে কৃতিত্ব দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "One Wind, Many Mercies",
          "bn": "এক বাতাস, বহু রহমত"
        },
        "p": [
          {
            "en": "Stand back and the verse is one sentence doing a great deal of work. A single thing is sent, the wind, and from it Allah draws a herald, a rainfall, a revived land, a sailing fleet, a trade route and a living. The commentators we have followed each take one link and hold it to the light; read together they show a single cause fanning out into most of what a person needs. The miracle is not only the rain. It is that so much hangs on something so weightless.",
            "bn": "একটু দূর থেকে দেখলে বোঝা যায়, আয়াতটি মাত্র একটি বাক্য, অথচ কত কাজ করছে। পাঠানো হয় একটিমাত্র জিনিস, বাতাস। আর তা থেকেই আল্লাহ বের করে আনেন সুসংবাদের বার্তাবাহক, বৃষ্টি, নতুন করে জেগে ওঠা জমিন, পাল তোলা নৌবহর, ব্যবসার পথ আর জীবিকা। আমরা যে তাফসীরকারদের সঙ্গে চলেছি, তাঁদের প্রত্যেকে এই শিকলের একেকটি কড়া তুলে আলোয় ধরেন। সবগুলো একসঙ্গে পড়লে দেখা যায়, একটি কারণ ছড়িয়ে পড়ছে মানুষের প্রায় সব প্রয়োজনে। মুজিজা শুধু বৃষ্টি নয়। মুজিজা হলো, এত কিছু ঝুলে আছে এমন ওজনহীন একটা জিনিসের উপর।"
          },
          {
            "en": "And the whole chain is built to end somewhere. Three of its clauses describe what the wind does for you; the last describes what is hoped from you. Everything flows toward that quiet perhaps you will be grateful. The verse is not merely explaining the weather. It is teaching a way to stand inside a world of gifts, with the eyes open to where they come from and the tongue ready to name the One who sends them.",
            "bn": "আর এই গোটা শিকলের একটা গন্তব্য আছে। এর তিনটি অংশ বলে, বাতাস আপনার জন্য কী করে। শেষ অংশটি বলে, আপনার কাছে কী আশা করা হয়। সবকিছু গিয়ে থামে সেই মৃদু কথাটিতে: হয়তো তোমরা কৃতজ্ঞ হবে। আয়াত শুধু আবহাওয়ার ব্যাখ্যা দিচ্ছে না। শেখাচ্ছে, দানে ভরা এই দুনিয়ায় কীভাবে দাঁড়াতে হয়। চোখ খোলা রাখতে হয়, দান কোথা থেকে আসে তা দেখার জন্য, আর জিভ তৈরি রাখতে হয়, যিনি এসব পাঠান তাঁর নাম নেওয়ার জন্য।"
          },
          {
            "en": "The hardest thing the verse asks is also the smallest. Not to perform some great act, but to stop treating the wind and the rain as background. The farmer who watches the sky, the trader who waits for a fair breeze, the traveller fed by a harvest a thousand miles off, are all living on one mercy they did not make. To notice that, and to say so, is the whole of what is asked. The gap left at the end of the verse is closed one grateful glance at a time.",
            "bn": "আয়াত যা চায়, তার মধ্যে সবচেয়ে কঠিন কাজটাই আবার সবচেয়ে ছোট। কোনো বড় কাজ করতে হবে না। শুধু বাতাস আর বৃষ্টিকে নিছক পটভূমি ভাবা বন্ধ করতে হবে। যে চাষি আকাশের দিকে চেয়ে থাকে, যে ব্যবসায়ী অনুকূল বাতাসের অপেক্ষায় থাকে, হাজার মাইল দূরের ফসলে যে মুসাফিরের পেট ভরে, সবাই বেঁচে আছে এমন এক রহমতে, যা তারা নিজেরা বানায়নি। এটুকু খেয়াল করা, আর মুখে স্বীকার করা, এই তো পুরো চাওয়া। আয়াতের শেষে যে ফাঁকটুকু খোলা রাখা হয়েছে, তা ভরে ওঠে একেকবার কৃতজ্ঞ চোখে তাকানোয়।"
          }
        ]
      }
    ]
  },
  "30:48": {
    "sections": [
      {
        "h": {
          "en": "The Name Before the Wind",
          "bn": "বাতাসের আগে তাঁর নাম"
        },
        "p": [
          {
            "en": "Allahu alladhi yursilu ar-riyaha fa-tuthiru sahaban: it is Allah who sends the winds, and they stir up cloud. At twenty-eight Arabic words this is the longest verse from 30:42 to 30:54, and it moves link by link: wind, cloud, a cloud spread out, a cloud broken up, rain coming out of it, rain reaching people, people glad. Before any link, the verse names Him who is behind all of them. Two verses back, 30:46 began wa-min ayatihi, and of His signs; this verse begins with the Name itself.",
            "bn": "আল্লাহুল্লাযী ইউরসিলুর রিয়াহা ফাতুসীরু সাহাবা: আল্লাহ, যিনি বাতাস পাঠান, আর সে বাতাস মেঘ তুলে আনে। আরবিতে আয়াতটি ২৮টি শব্দের, ৩০:৪২ থেকে ৩০:৫৪ পর্যন্ত আয়াতগুলোর মধ্যে সবচেয়ে দীর্ঘ। এগোয় শিকলের মতো, কড়ার পর কড়া: বাতাস, মেঘ, ছড়িয়ে দেওয়া মেঘ, টুকরো হওয়া মেঘ, তার ভেতর থেকে বেরিয়ে আসা বৃষ্টি, মানুষের কাছে পৌঁছানো বৃষ্টি, আর খুশি মানুষ। কোনো কড়া শুরু হওয়ার আগেই আয়াত তাঁর নাম নেয়, যিনি সবগুলোর পেছনে আছেন। দুই আয়াত আগে ৩০:৪৬ শুরু হয়েছিল ওয়া মিন আয়াতিহী দিয়ে, অর্থাৎ তাঁর নিদর্শনের মধ্যে। এ আয়াত শুরু হয় সরাসরি তাঁর নাম দিয়ে।"
          },
          {
            "en": "The same opening, Allahu alladhi, comes at 30:40, over creating, providing, causing death and giving life, and again at 30:54, over creating people from weakness. The rain is set among those acts, under the same Name. Ibn Kathir opens by saying that here Allah explains how He creates the cloud from which the water comes down. As-Sa'di opens on a pair: the verse tells of the perfection of His power and the completeness of His favour. Read along the verse, the power is in the making of the cloud, and the favour in where its water lands.",
            "bn": "একই সূচনা, আল্লাহুল্লাযী, আরও আসে ৩০:৪০ আয়াতে, যেখানে কথা সৃষ্টি, রিজিক, মৃত্যু ও জীবনদান নিয়ে। আবার আসে ৩০:৫৪ আয়াতে, যেখানে কথা মানুষকে দুর্বলতা থেকে সৃষ্টি করা নিয়ে। বৃষ্টিকেও সূরা রেখেছে এই কাজগুলোর সারিতে, একই নামের অধীনে। ইবন কাসীর শুরুতেই বলেন, এখানে আল্লাহ জানাচ্ছেন কীভাবে তিনি সেই মেঘ সৃষ্টি করেন, যা থেকে পানি নামে। সা'দী শুরু করেন জোড়া কথায়: আয়াতটি জানায় তাঁর কুদরতের পূর্ণতা আর তাঁর নিয়ামতের পরিপূর্ণতার কথা। আয়াত ধরে পড়লে কুদরত দেখা যায় মেঘ বানানোয়, আর নিয়ামত দেখা যায় সেই মেঘের পানি কোথায় গিয়ে পড়ে তাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sea, Earth, or His Will",
          "bn": "সাগর, মাটি, নাকি তাঁর ইচ্ছা"
        },
        "p": [
          {
            "en": "Fa-tuthiru sahaban: and they stir up cloud. The verb belongs to the winds; they are what raises it. At-Tabari glosses it as the winds bringing cloud into being, fa-tunshi'u ar-riyahu sahaban, and notes that sahab is the plural of sahaba, a single cloud. Al-Baghawi glosses the clause with one word, yanshuruhu, spreading it out. The Muyassar describes what rises as cloud weighed down with water. None of these three says where the cloud is drawn from, and the verse does not say either.",
            "bn": "ফাতুসীরু সাহাবা: আর বাতাস মেঘ তুলে আনে। ক্রিয়াটি বাতাসের, মেঘ তোলার কাজটা বাতাসই করে। তাবারী এর ব্যাখ্যা দেন এভাবে: বাতাস মেঘের সূচনা ঘটায়, ফাতুনশিউর রিয়াহু সাহাবা। তিনি আরও জানান, সাহাব শব্দটি সাহাবার বহুবচন, আর সাহাবা মানে একটি মেঘ। বাগাভী পুরো বাক্যাংশের ব্যাখ্যা দেন একটি শব্দে: ইয়ানশুরুহু, তা ছড়িয়ে দেওয়া। মুয়াসসার বলে, যে মেঘ ওঠে তা পানির ভারে ভারী। মেঘ কোথা থেকে টেনে আনা হয়, এই তিনজনের কেউ তা বলেন না। আয়াতও বলে না।"
          },
          {
            "en": "Two others do say, and they answer differently. Ibn Kathir: either from the sea, as more than one scholar has mentioned, or from whatever Allah wills. He adds that at times the cloud comes from the direction of the sea, heavy and full of water, and cites 7:57, where the winds carry heavy cloud and He drives it to a dead land. As-Sa'di says in passing that the winds raise the cloud min al-ard, from the earth. Neither writer argues against the other, and this page does not choose between them. Ibn Kathir's own sentence ends on His will: the sea, or whatever He wills.",
            "bn": "অন্য দুজন বলেন, তবে দুরকম উত্তর দেন। ইবন কাসীর বলেন: হয় সাগর থেকে, যেমনটা একজন নয়, একাধিক আলেম উল্লেখ করেছেন, নয়তো আল্লাহ যেখান থেকে চান সেখান থেকে। তিনি আরও বলেন, কখনো কখনো মেঘ আসে সাগরের দিক থেকে, পানিতে ভরা, ভারী হয়ে। এ প্রসঙ্গে তিনি ৭:৫৭ আয়াত উদ্ধৃত করেন, যেখানে বাতাস ভারী মেঘ বয়ে আনে আর আল্লাহ তা হাঁকিয়ে নেন মৃত ভূমির দিকে। সা'দী প্রসঙ্গক্রমে বলেন, বাতাস মেঘ তোলে মিনাল আরদ, মাটি থেকে। দুজনের কেউ অন্যজনের বিরুদ্ধে যুক্তি দেননি, এ লেখাও তাঁদের মধ্যে কোনো পক্ষ বেছে নেয় না। ইবন কাসীরের নিজের বাক্যটিই শেষ হয় তাঁর ইচ্ছায়: সাগর, নয়তো তিনি যেখান থেকে চান।"
          }
        ]
      },
      {
        "h": {
          "en": "The Wind Raises, He Spreads",
          "bn": "বাতাস তোলে, তিনি ছড়ান"
        },
        "p": [
          {
            "en": "Then the subject changes. Fa-yabsutuhu fi s-sama'i kayfa yasha'u: and He spreads it in the sky however He wills. Tuthiru, stir up, is the winds' verb; yabsutuhu, He spreads it, is His. At-Tabari makes the change plain in his paraphrase, fa-yanshuruhu Allahu: Allah spreads it out, and gathers it in the sky however He wills. Qatada, in a chain at-Tabari gives, glosses the phrase with wa-yajma'uhu, and gathers it. Spreading and gathering pull in opposite directions, and both are done by the same Hand.",
            "bn": "এরপর কর্তা বদলে যায়। ফাইয়াবসুতুহু ফিস সামায়ি কাইফা ইয়াশা: আর তিনি তা আকাশে ছড়িয়ে দেন, যেভাবে চান। তুসীরু, তুলে আনা, এ ক্রিয়া বাতাসের। ইয়াবসুতুহু, তিনি তা ছড়িয়ে দেন, এ ক্রিয়া আল্লাহর। তাবারীর ব্যাখ্যায় বদলটা স্পষ্ট: ফাইয়ানশুরুহুল্লাহ, আল্লাহ তা বিছিয়ে দেন, আর আকাশে যেভাবে চান সেভাবে তা জড়ো করেন। তাবারীর দেওয়া এক সনদে কাতাদা এর অর্থ বলেন ওয়া ইয়াজমাউহু, আর তিনি তা জড়ো করেন। ছড়ানো আর জড়ো করা, দুটো কাজ টানে দুই উল্টো দিকে। অথচ দুটোই করেন একই সত্তা।"
          },
          {
            "en": "Ibn Kathir describes the spreading as it looks from below. Yamudduhu fa-yukaththiruhu wa-yunammihi: He stretches it, increases it and makes it grow, making much out of little. He brings a cloud into being that looks to the eye like a shield, then spreads it until it fills the reaches of the horizon. Al-Baghawi gives the scale in travel: a day's journey, or two, or more, over whom He wills. As-Sa'di glosses it as He extends and widens it, and reads kayfa yasha'u as in whatever state He wants it. The size and shape the cloud takes are His to decide.",
            "bn": "নিচ থেকে দেখলে ছড়ানোটা কেমন দেখায়, ইবন কাসীর তা বর্ণনা করেন। ইয়ামুদ্দুহু ফাইউকাসসিরুহু ওয়া ইউনাম্মীহি: তিনি তা টেনে লম্বা করেন, বাড়িয়ে দেন, বড় করে তোলেন। অল্পকে বানান অনেক। তিনি এমন মেঘের সূচনা করেন, চোখের দেখায় যা ঢালের মতো। তারপর সেটাকে এমনভাবে ছড়িয়ে দেন যে দিগন্তের সব প্রান্ত ভরে যায়। বাগাভী মাপ দেন পথের হিসাবে: এক দিনের বা দুই দিনের পথ, কিংবা আরও বেশি, যাদের উপর তিনি চান। সা'দীর ব্যাখ্যা: তিনি তা টেনে বিস্তৃত ও প্রশস্ত করেন। তাঁর মতে কাইফা ইয়াশা মানে, তিনি যে অবস্থায় চান সে অবস্থায়। মেঘ কত বড় হবে, কী আকার নেবে, তা ঠিক করার এখতিয়ার তাঁরই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Plural Cloud, a Singular It",
          "bn": "বহু মেঘ, এক সর্বনাম"
        },
        "p": [
          {
            "en": "A small point of grammar sits inside fa-yabsutuhu. At-Tabari has already said that sahab is a plural. Yet the pronoun hu, it, attached to the verb is singular and masculine. He explains that the pronoun follows the form of the word sahab, not its plural sense, just as one says hadha tamrun jayyid, this is good dates, with a singular for a word that names many. The cloud is many clouds, and the verse speaks of it as one.",
            "bn": "ফাইয়াবসুতুহু শব্দের ভেতরে ব্যাকরণের ছোট্ট একটা কথা আছে। তাবারী আগেই বলেছেন, সাহাব বহুবচন। অথচ ক্রিয়ার সঙ্গে জোড়া সর্বনাম হু, অর্থাৎ 'তা', একবচন ও পুংলিঙ্গ। তাবারী ব্যাখ্যা করেন, সর্বনামটি সাহাব শব্দের বাহ্যিক রূপ ধরে চলেছে, তার বহুবচন অর্থ ধরে নয়। ঠিক যেমন আরবরা বলে হাযা তামরুন জায়্যিদ, এ খেজুর ভালো। শব্দটা অনেক খেজুর বোঝায়, অথচ কথা হয় একবচনে। মেঘ আসলে অনেক মেঘ, আর আয়াত তাকে ধরে একটা হিসেবে।"
          },
          {
            "en": "Al-Qurtubi carries the same question to the next clause. He records that al-Hasan, Abu Ja'far, 'Abd ar-Rahman al-A'raj and Ibn 'Amir read kisfan, with the middle letter unvoiced, also a plural of kisfa, a piece, as sidr is of sidra. On that reading the pronoun in min khilalihi, from within it, refers to the pieces, since a plural that differs from its singular only by the final ha may well take a masculine pronoun. Whoever reads kisafan has it refer to the cloud.",
            "bn": "কুরতুবী একই প্রশ্ন নিয়ে যান পরের বাক্যাংশে। তিনি জানান, হাসান, আবু জা'ফর, আবদুর রহমান আল-আ'রাজ ও ইবন আমির পড়েছেন কিসফান, মাঝের অক্ষরে সাকিন দিয়ে। এটিও কিসফার বহুবচন, আর কিসফা মানে টুকরো, যেমন সিদরার বহুবচন সিদর। এই কিরাআতে মিন খিলালিহী, তার ভেতর থেকে, কথাটির সর্বনাম ফেরে টুকরোগুলোর দিকে। কারণ যে বহুবচন তার একবচন থেকে কেবল শেষের হা অক্ষরে আলাদা, তার জন্য পুংলিঙ্গ সর্বনাম ভালোভাবেই চলে। আর যাঁরা কিসাফান পড়েন, তাঁদের পাঠে সর্বনাম ফেরে মেঘের দিকে।"
          },
          {
            "en": "Al-Qurtubi also notes that Ibn Muhaysin, Ibn Kathir the Qur'an reader, Hamza and al-Kisa'i read ar-rih, the wind, in the singular here, a split the article on 35:9 records for that verse, and relays Abu 'Amr's rule that wind meaning mercy comes plural and wind meaning punishment singular. None of this alters who sends the rain or where it falls, but it shows how closely the commentators listened to the verse's smallest words.",
            "bn": "কুরতুবী আরও জানান, ইবন মুহাইসিন, কারী ইবন কাসীর, হামযা ও কিসাঈ এখানে পড়েছেন আর-রীহ, অর্থাৎ বাতাস, একবচনে। ৩৫:৯ আয়াতের লেখায় সে আয়াতের বেলায় একই রকম ভিন্নতার কথা আছে। সঙ্গে তিনি আবু আমরের একটি নিয়ম জানান: রহমতের অর্থে বাতাস এলে বহুবচন, আজাবের অর্থে এলে একবচন। বৃষ্টি কে পাঠান বা কোথায় পড়ে, এসব কথায় তার কিছুই বদলায় না। তবে বোঝা যায়, তাফসীরকারেরা আয়াতের ছোট ছোট শব্দও কত মনোযোগ দিয়ে শুনতেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Pieces, or Layer on Layer",
          "bn": "টুকরো, নাকি থরে থরে"
        },
        "p": [
          {
            "en": "Wa-yaj'aluhu kisafan: and He makes it kisaf. What shape is meant? Ibn Kathir gathers the answers. Mujahid, Abu 'Amr ibn al-'Ala', Matar al-Warraq and Qatada said it means pieces. Ad-Dahhak said piled up. A third view, left unnamed, is black from the abundance of water: you see it dark and heavy, close to the earth. At-Tabari's own gloss is scattered pieces, qita'an mutafarriqa, and he backs it with Qatada's pieces; al-Baghawi and the Muyassar use the same two words.",
            "bn": "ওয়া ইয়াজআলুহু কিসাফা: আর তিনি তাকে কিসাফ বানান। কী আকারের কথা বলা হচ্ছে? ইবন কাসীর মতগুলো এক জায়গায় জড়ো করেন। মুজাহিদ, আবু আমর ইবনুল আলা, মাতার আল-ওয়াররাক ও কাতাদা বলেছেন, এর অর্থ টুকরো। দাহহাক বলেছেন, স্তূপ হয়ে জমা। তৃতীয় এক মত, যার বক্তার নাম তিনি দেননি: পানির আধিক্যে কালো, দেখতে গাঢ় অন্ধকার, ভারী, মাটির কাছাকাছি নেমে আসা। তাবারীর নিজের ব্যাখ্যা: কিতাআন মুতাফাররিকা, ছড়ানো-ছিটানো টুকরো। সমর্থনে তিনি কাতাদার 'টুকরো' ব্যাখ্যাটি সনদসহ আনেন। বাগাভী ও মুয়াসসারও ঠিক এই দুটি শব্দই ব্যবহার করেন।"
          },
          {
            "en": "As-Sa'di reads it the other way. For him kisaf is that wide cloud made sahaban thakhinan qad tubbiqa ba'duhu fawqa ba'd, a thick cloud, part of it laid in layers over part. So the commentators divide between broken, scattered pieces and a mass stacked and heavy. Ibn Kathir sets pieces and piled up side by side without ruling, and this page keeps the difference as he leaves it. What both pictures share is a cloud changed from what the wind first raised.",
            "bn": "সা'দী পড়েন উল্টো দিক থেকে। তাঁর মতে কিসাফ মানে সেই বিস্তৃত মেঘকে বানানো সাহাবান সাখীনান কাদ তুব্বিকা বা'দুহু ফাওকা বা'দ: পুরু মেঘ, যার এক অংশ আরেক অংশের উপর থরে থরে সাজানো। তাফসীরকারেরা তাই দুই ভাগে: একদিকে ভাঙা, ছড়ানো টুকরো, অন্যদিকে ভারী, স্তূপ করা মেঘের রাশি। ইবন কাসীর 'টুকরো' আর 'স্তূপ' পাশাপাশি রাখেন, কোনোটির পক্ষে রায় দেন না। এ লেখাও মতভেদটা সেভাবেই রেখে দেয়। দুই ছবিতেই মিল একটা জায়গায়: বাতাস প্রথমে যে মেঘ তুলেছিল, তা এখন বদলে গেছে।"
          },
          {
            "en": "The next words show it ready to give: fa-tara al-wadqa yakhruju min khilalihi, and you see the rain coming out from within it. Mujahid, in at-Tabari, glosses al-wadq with one word, al-qatr, the drops. Other details of this clause are told elsewhere: at-Tabari brings again 'Ubayd ibn 'Umayr's report of four winds, given on 24:43, which also treats the gaps the drops fall through and the singular reading min khalalihi; 52:44 treats kisaf as a word.",
            "bn": "আয়াতের পরের কথাই দেখায়, মেঘ এবার দেওয়ার জন্য তৈরি: ফাতারাল ওয়াদকা ইয়াখরুজু মিন খিলালিহী, আর আপনি দেখতে পান তার ভেতর থেকে বৃষ্টি বেরিয়ে আসছে। তাবারীর বর্ণনায় মুজাহিদ আল-ওয়াদকের অর্থ বলেন একটি শব্দে: আল-কাতর, ফোঁটা। এই বাক্যাংশের আরও কিছু দিক অন্য জায়গায় বলা হয়েছে, এখানে আবার বলা হলো না। চারটি বাতাস নিয়ে উবায়দ ইবন উমায়রের যে বর্ণনা, তাবারী এখানে তা আবার আনেন। সেটি আছে ২৪:৪৩ আয়াতের লেখায়। মেঘের যে ফাঁক দিয়ে ফোঁটা ঝরে, আর একবচনের কিরাআত মিন খালালিহী, সেগুলোও সেখানে আছে। কিসাফ শব্দটির আলোচনা আছে ৫২:৪৪ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom He Wills, and Where",
          "bn": "কার ভাগে, কোন মাটিতে"
        },
        "p": [
          {
            "en": "Fa-idha asaba bihi man yasha'u min 'ibadihi: and when He makes it fall on whom He wills of His servants. Yasha'u has now come twice in the verse: first kayfa yasha'u, however He wills, about the cloud's shape, and now man yasha'u, whom He wills, about where its water lands. At-Tabari's paraphrase turns on a verb of direction: when He turns, sarafa, that rain to the land of whomever He wills to turn it to, and where the verse says His servants he writes khalqihi, His creation. The Muyassar uses another verb: when Allah drives it, saqahu, to His servants.",
            "bn": "ফাইযা আসাবা বিহী মান ইয়াশাউ মিন ইবাদিহী: আর যখন তিনি তা পৌঁছে দেন তাঁর বান্দাদের মধ্যে যাদের কাছে চান। এক আয়াতে ইয়াশা এল দুবার। প্রথমবার কাইফা ইয়াশা, যেভাবে চান: মেঘের আকার নিয়ে। এবার মান ইয়াশা, যাকে চান: পানি কোথায় নামবে তা নিয়ে। তাবারীর ব্যাখ্যা দাঁড়িয়ে আছে দিক ফেরানোর একটি ক্রিয়ার উপর: যখন তিনি সেই বৃষ্টিকে ফিরিয়ে দেন, সারাফা, যার ভূমির দিকে ফেরাতে চান সেদিকে। আয়াত যেখানে বলে তাঁর বান্দারা, তাবারী সেখানে লেখেন খালকিহী, তাঁর সৃষ্টি। মুয়াসসার আনে আরেকটি ক্রিয়া: আল্লাহ যখন তা হাঁকিয়ে নেন, সাকাহু, তাঁর বান্দাদের দিকে।"
          },
          {
            "en": "Al-Baghawi had already put the same choice into the spreading: a cloud stretched over whom He wills. The verse comes back to it at the end. Rain does not fall on every field a cloud passes over. One valley is soaked while the next one waits, and the verse gives the difference to His will without stating a reason; the commentators fetched here do not supply one either. It would go beyond them, and beyond the verse, to read a dry season as a verdict on the people who live through it.",
            "bn": "বাগাভী এই বাছাইয়ের কথা আগেই এনেছিলেন ছড়িয়ে দেওয়ার প্রসঙ্গে: মেঘ বিছানো হয় তাদের উপর, যাদের উপর তিনি চান। আয়াত শেষের দিকে আবার সেখানে ফেরে। মেঘ যে মাঠের উপর দিয়েই যাক, সব মাঠে বৃষ্টি পড়ে না। একটি উপত্যকা ভিজে যায়, পাশেরটা তখনো অপেক্ষায়। এই তফাতকে আয়াত তাঁর ইচ্ছার উপর ছেড়ে দেয়, কারণ বলে না। এখানে পড়া তাফসীরগুলোও কোনো কারণ দেয় না। তাই খরার কোনো মৌসুমকে সেখানকার মানুষের বিরুদ্ধে রায় বলে পড়লে তাফসীরকারদের ছাড়িয়ে যাওয়া হবে, আয়াতকেও।"
          }
        ]
      },
      {
        "h": {
          "en": "Good News as It Lands",
          "bn": "নামতেই সুসংবাদ"
        },
        "p": [
          {
            "en": "Idha hum yastabshirun: there they are, rejoicing. The verse leaves no gap between the rain's arrival and the gladness; the English rendering of the verse marks it with immediately, and the English abridgement of Ibn Kathir with lo. Yastabshirun shares its root, b-sh-r, with mubashshirat in 30:46, where the winds are sent bringing glad tidings. There the news travels ahead of the rain; here people take it in as the rain lands. As-Sa'di reads the verb as news passed between people: yubashshiru ba'duhum ba'dan bi-nuzulihi, they give one another the good news of its coming down.",
            "bn": "ইযা হুম ইয়াসতাবশিরূন: অমনি তারা আনন্দে ভরে ওঠে। বৃষ্টি পৌঁছানো আর খুশি হওয়ার মাঝে আয়াত কোনো ফাঁক রাখে না। আয়াতের ইংরেজি অনুবাদে এখানে 'তৎক্ষণাৎ' অর্থের শব্দ বসেছে, ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে বসেছে বিস্ময়ের 'দেখো'। ইয়াসতাবশিরূন আর ৩০:৪৬ আয়াতের মুবাশশিরাত এসেছে একই ধাতু ব-শ-র থেকে। সেখানে বাতাস পাঠানো হয় সুসংবাদ নিয়ে, খবর ছোটে বৃষ্টির আগে আগে। এখানে বৃষ্টি নামার সঙ্গে সঙ্গে মানুষ সে খবর বুকে টেনে নেয়। সা'দী ক্রিয়াটিকে পড়েন মানুষের মুখে মুখে ছড়ানো খবর হিসেবে: ইউবাশশিরু বা'দুহুম বা'দান বিনুযূলিহী, বৃষ্টি নামার সুসংবাদ একজন আরেকজনকে দেয়।"
          },
          {
            "en": "Ibn Kathir and as-Sa'di both give the gladness a cause, and it is the same cause: need. Ibn Kathir: li-hajatihim ilayhi, because of their need for it, they rejoice at its coming down on them and its reaching them. As-Sa'di: because of the severity of their need and their necessity, darura, for it. At-Tabari and the Muyassar name what they are glad of: that it was turned to them, bi-annahu surifa dhalika ilayhim. None of them faults the joy; they record it as the natural answer of people in need.",
            "bn": "ইবন কাসীর ও সা'দী দুজনেই এই খুশির একটা কারণ দেখান, আর কারণটা একই: প্রয়োজন। ইবন কাসীর বলেন, লিহাজাতিহিম ইলাইহি: বৃষ্টির প্রতি প্রয়োজনের কারণেই বৃষ্টি তাদের উপর নামায় আর তাদের কাছে পৌঁছানোয় তারা খুশি হয়। সা'দী বলেন, বৃষ্টির প্রতি তাদের তীব্র প্রয়োজন আর ঠেকা, দারূরা, থেকেই এই খুশি। তাবারী আর মুয়াসসার বলে দেন খুশিটা কী নিয়ে: বৃষ্টি যে তাদের দিকেই ফেরানো হয়েছে, বিআন্নাহু সুরিফা যালিকা ইলাইহিম। তাঁদের কেউ এই আনন্দকে দোষ দেন না। প্রয়োজনে থাকা মানুষের স্বাভাবিক সাড়া হিসেবেই তাঁরা একে তুলে ধরেন।"
          },
          {
            "en": "The next verse gives the measure: though before it was sent down on them, before that, they had been in despair (30:49). Ibn Kathir, commenting on the group from 30:48 to 30:51, says the rain came at the time of their greatest need, after they had begun to despair. The gladness is as deep as the despair was long. Then 30:50 turns the eye to the traces of that mercy, and 30:51 asks whether the joy will last; those belong to their own verses.",
            "bn": "পরের আয়াতই মাপকাঠি দেয়: যদিও এর আগে, তাদের উপর বৃষ্টি নামার আগে, তারা ছিল একেবারে হতাশ (৩০:৪৯)। ৩০:৪৮ থেকে ৩০:৫১ আয়াতের দলটির আলোচনায় ইবন কাসীর বলেন, বৃষ্টি এসেছিল তাদের সবচেয়ে বড় প্রয়োজনের সময়ে, যখন তারা আশা ছাড়তে শুরু করেছিল। হতাশা যত দীর্ঘ ছিল, খুশিও তত গভীর। এরপর ৩০:৫০ চোখ ফেরায় সেই রহমতের চিহ্নের দিকে, আর ৩০:৫১ প্রশ্ন তোলে এই আনন্দ টিকবে কি না। সে কথা যার যার আয়াতের জন্য তোলা থাক।"
          }
        ]
      },
      {
        "h": {
          "en": "Causes Kept, Credit Given",
          "bn": "কারণ থাকে, কৃতিত্ব তাঁর"
        },
        "p": [
          {
            "en": "What does this verse ask of someone who reads weather maps? It does not take the winds' work from them: tuthiru is their verb. Ibn Kathir does not take the sea out of the picture; he names it, then adds, or whatever Allah wills. The causes stay in place. But the sentence begins with Allahu, and every verb that settles the outcome, the spreading, the breaking, the sending to whom, is His. A forecast can say where the cloud is likely to go. The verse says who sends it there.",
            "bn": "যিনি আবহাওয়ার মানচিত্র পড়েন, তাঁর কাছে এ আয়াত কী চায়? বাতাসের কাজ আয়াত বাতাসের কাছ থেকে কেড়ে নেয় না: তুসীরু বাতাসেরই ক্রিয়া। ইবন কাসীরও ছবি থেকে সাগরকে সরিয়ে দেন না। তিনি সাগরের নাম নেন, তারপর যোগ করেন: নয়তো আল্লাহ যেখান থেকে চান। কারণগুলো নিজ জায়গায় থাকে। কিন্তু বাক্য শুরু হয় আল্লাহু দিয়ে। আর ফল যে ক্রিয়াগুলো ঠিক করে দেয়, ছড়ানো, টুকরো করা, কার কাছে পাঠানো হবে, সবই তাঁর। পূর্বাভাস বলতে পারে মেঘ সম্ভবত কোন দিকে যাবে। আয়াত বলে, কে তাকে সেদিকে পাঠান।"
          },
          {
            "en": "Then the joy. The verse records the gladness of those who receive the rain without a word of blame, and the commentators read it as the answer of need. What the verse leaves open is where that gladness points: at the cloud, at the season, or at the One the verse named first. Being glad of rain is no fault. The verses that follow test whether the gladness reaches the Giver; this verse sets the scene in which it can.",
            "bn": "তারপর আনন্দের কথা। বৃষ্টি যারা পায়, তাদের খুশির কথা আয়াত বলে দোষের একটি শব্দও উচ্চারণ না করে। তাফসীরকারেরাও একে প্রয়োজনের সাড়া হিসেবেই পড়েন। আয়াত যে প্রশ্নটা খোলা রাখে তা হলো, খুশিটা কোন দিকে মুখ করে আছে: মেঘের দিকে, মৌসুমের দিকে, নাকি তাঁর দিকে, যাঁর নাম আয়াত সবার আগে নিয়েছে। বৃষ্টিতে খুশি হওয়া দোষের কিছু নয়। খুশিটা দাতার কাছে পৌঁছায় কি না, পরের আয়াতগুলো তা যাচাই করে। এ আয়াত কেবল সেই মঞ্চটা সাজিয়ে দেয়।"
          },
          {
            "en": "None of the tafsirs fetched for this verse attaches a hadith to it, so this page quotes none. What is left is a habit anyone can keep. When rain comes after a long dry spell, or any relief after a long wait, trace back along the chain the verse lays out: wind, cloud, spreading, breaking, falling, reaching. At its head stands the Name with which the verse began, Allahu alladhi yursilu ar-riyah, and the thanks belongs there.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো হাদীস জুড়ে দেয়নি, তাই এ লেখাতেও কোনো হাদীস উদ্ধৃত হলো না। যা থাকে তা একটা অভ্যাস, যে কেউ যা ধরে রাখতে পারেন। দীর্ঘ খরার পর বৃষ্টি এলে, কিংবা দীর্ঘ অপেক্ষার পর যেকোনো স্বস্তি এলে, আয়াতের সাজানো শিকল ধরে পেছনে হাঁটুন: বাতাস, মেঘ, ছড়িয়ে পড়া, টুকরো হওয়া, ঝরে পড়া, পৌঁছে যাওয়া। শিকলের মাথায় সেই নাম, যা দিয়ে আয়াত শুরু হয়েছিল, আল্লাহুল্লাযী ইউরসিলুর রিয়াহ। শোকরটা সেখানেই প্রাপ্য।"
          }
        ]
      }
    ]
  },
  "30:49": {
    "sections": [
      {
        "h": {
          "en": "Joy Told First, Despair After",
          "bn": "আগে খুশি, পরে হতাশার কথা"
        },
        "p": [
          {
            "en": "Wa-in kanu min qabli an yunazzala 'alayhim min qablihi la-mublisin: although they were, before it was sent down upon them, before that, in despair. The verse has ten Arabic words and leans wholly on the verse before it. It names no rain, no cloud and no people. They are the servants of 30:48, whom the rain has just reached and who are rejoicing. At-Tabari fills in both: these were those of His servants whom Allah had reached with this rain, before this rain was sent down upon them.",
            "bn": "ওয়া ইন কানূ মিন কাবলি আন ইউনাযযালা আলাইহিম মিন কাবলিহী লামুবলিসীন: যদিও তাদের উপর তা নামার আগে, তারও আগে, তারা ছিল হতাশ। আয়াতটি দশটি আরবি শব্দের, আর পুরোটাই ভর দিয়ে আছে আগের আয়াতের উপর। এতে বৃষ্টির নাম নেই, মেঘের নাম নেই, মানুষেরও পরিচয় নেই। তারা ৩০:৪৮ আয়াতের সেই বান্দারা, যাদের কাছে এইমাত্র বৃষ্টি পৌঁছেছে, যারা খুশিতে ভরে উঠেছে। তাবারী দুটোই খুলে বলেন: এরা আল্লাহর সেই বান্দা, যাদের কাছে তিনি এই বৃষ্টি পৌঁছে দিয়েছেন, আর কথাটা এই বৃষ্টি তাদের উপর নামার আগের।"
          },
          {
            "en": "The order is worth noticing. In life the despair came first and the rain after it. The telling reverses them: 30:48 ends with the people glad, and only then does this verse go back and say what they had been. The word for their despair, la-mublisin, is held to the very end. As-Sa'di reads the two states together: they had lost hope because the time of its coming was late, and when it came down in that condition it had a great effect, with joy and gladness.",
            "bn": "কথার ক্রমটা খেয়াল করার মতো। জীবনে হতাশা এসেছিল আগে, বৃষ্টি পরে। বলার সময় ক্রমটা উল্টে গেছে। ৩০:৪৮ শেষ হয় মানুষের খুশি দিয়ে। তারপর এই আয়াত পেছনে ফিরে বলে, এর আগে তারা কেমন ছিল। হতাশার শব্দটি, লামুবলিসীন, তোলা থাকে একেবারে শেষের জন্য। সা'দী দুই অবস্থাকে একসঙ্গে পড়েন। বৃষ্টি আসার সময় পিছিয়ে যাওয়ায় তারা আশা হারিয়েছিল। সেই অবস্থায় যখন তা নামল, তার প্রভাব হলো বিরাট, সঙ্গে এল আনন্দ আর খুশি।"
          }
        ]
      },
      {
        "h": {
          "en": "Had Been, or Nothing But",
          "bn": "ছিল, নাকি কেবল তা-ই ছিল"
        },
        "p": [
          {
            "en": "The verse opens with wa-in, and in is not the ordinary if here. Al-Baghawi gives two ways of hearing it. In the first, wa-in kanu means wa-qad kanu, and they had indeed been: the clause states a fact about the past and presses it. In the second, which he introduces with qila, it is said, the word works as a negative: wa-ma kanu illa mublisin, and they were nothing but despairing. He names no one for the second view and does not argue for either.",
            "bn": "আয়াত শুরু হয় ওয়া ইন দিয়ে, আর এখানে ইন সাধারণ 'যদি' নয়। বাগাভী এটি পড়ার দুটি পথ দেখান। প্রথমটিতে ওয়া ইন কানূ মানে ওয়া কাদ কানূ, তারা সত্যিই ছিল। বাক্যটি অতীতের একটি ঘটনা জানায়, আর জোর দিয়ে জানায়। দ্বিতীয়টি তিনি আনেন কীলা, অর্থাৎ 'বলা হয়', কথাটি দিয়ে। সেখানে শব্দটি না-বাচক: ওয়া মা কানূ ইল্লা মুবলিসীন, তারা হতাশ ছাড়া আর কিছুই ছিল না। দ্বিতীয় মতটি কার, তিনি তা বলেন না। কোনোটির পক্ষে যুক্তিও দেন না।"
          },
          {
            "en": "The two reach nearly the same place by different roads. The first affirms that the despair was real. The second leaves no room for anything beside it: whatever else these people were in the dry time, the verse sums them up in that one word. The other commentaries read here do not stop on the particle; at-Tabari's paraphrase simply begins wa-kana ha'ula'i, and these people were. On either hearing, the sentence is not a supposition. Nobody here treats the despair as something that might have been.",
            "bn": "দুটি পথ আলাদা, কিন্তু পৌঁছায় প্রায় একই জায়গায়। প্রথমটি নিশ্চিত করে যে হতাশাটা সত্যি ছিল। দ্বিতীয়টি তার পাশে আর কিছুর জায়গা রাখে না। শুকনো দিনগুলোতে তারা আর যা-ই হোক, আয়াত ওই একটি শব্দেই তাদের পরিচয় দেয়। এখানে পড়া অন্য তাফসীরগুলো এই শব্দে থামে না। তাবারীর ব্যাখ্যা সোজা শুরু হয় ওয়া কানা হাউলায়ি দিয়ে, মানে 'আর এরা ছিল'। যেভাবেই শোনা হোক, বাক্যটি কোনো অনুমান নয়। হতাশাটা হয়তো ছিল, হয়তো ছিল না, এমন কথা এখানে কেউ বলেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Grief You Could See",
          "bn": "যে দুঃখ চোখে দেখা যায়"
        },
        "p": [
          {
            "en": "Mublisin is the word the whole verse waits for, and the commentaries do not all weigh it alike. Al-Baghawi gives one word, ayisin, having lost hope. As-Sa'di gives two, ayisin qanitin, and the Muyassar two nouns, ya's and qunut, both of them despair. Qatada, in a chain at-Tabari gives, says qanitin. All of these describe an expectation that has ended. The English abridgement of Ibn Kathir, commenting on 30:48 to 30:51 together, spells the thought out: they had come to think that rain would never fall.",
            "bn": "পুরো আয়াত যে শব্দের অপেক্ষায় থাকে তা হলো মুবলিসীন। তাফসীরগুলো শব্দটিকে একই ওজনে মাপে না। বাগাভী দেন একটি শব্দ, আয়িসীন, যারা আশা হারিয়েছে। সা'দী দেন দুটি, আয়িসীন কানিতীন। মুয়াসসার দেয় দুটি বিশেষ্য, ইয়া'স আর কুনূত, দুটোর মানেই নিরাশা। তাবারীর আনা এক সনদে কাতাদা বলেন, কানিতীন। এ সবই এমন এক প্রত্যাশার কথা, যা ফুরিয়ে গেছে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৩০:৪৮ থেকে ৩০:৫১ একসঙ্গে আলোচনা করতে গিয়ে ভাবনাটা খুলে বলে: তারা ধরে নিয়েছিল, বৃষ্টি আর কখনো নামবে না।"
          },
          {
            "en": "At-Tabari's own gloss leans another way: la-mukta'ibin hazinin bi-htibasihi 'anhum, dejected and grieving because it had been held back from them. He brings Qatada's word in support and sees no conflict, yet his own words are about the weight on the heart. Al-Qurtubi joins the two and adds what an onlooker would notice: ya'isin mukta'ibin, despairing and dejected, qad zahara al-huznu 'alayhim, grief had become visible on them. The despair of 30:49 had a face, then, as the gladness of 30:48 has one. The word's wider history is told on 30:12.",
            "bn": "তাবারীর নিজের ব্যাখ্যা ঝোঁকে অন্য দিকে: লামুকতাইবীনা হাযিনীনা বিহতিবাসিহী আনহুম, তাদের কাছ থেকে বৃষ্টি আটকে রাখায় তারা ছিল বিষণ্ন ও দুঃখিত। কাতাদার কথাটি তিনি সমর্থনেই আনেন, কোনো বিরোধ দেখেন না। তবু তাঁর নিজের শব্দ দুটি মনের ভারের কথা বলে। কুরতুবী দুটোকে মেলান, আর যোগ করেন বাইরে থেকে যা চোখে পড়ত: ইয়া-ইসীনা মুকতাইবীন, নিরাশ ও বিষণ্ন, কাদ যাহারাল হুযনু আলাইহিম, দুঃখ তাদের উপর ফুটে উঠেছিল। ৩০:৪৮ আয়াতের খুশির যেমন একটা চেহারা আছে, ৩০:৪৯ আয়াতের হতাশারও তেমনি ছিল। শব্দটির বাকি ইতিহাস বলা আছে ৩০:১২ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Word, Opposite Directions",
          "bn": "একই শব্দ, উল্টো যাত্রা"
        },
        "p": [
          {
            "en": "Set this verse beside 6:44. There a people forgot what they had been reminded of, the doors of every thing were opened to them, and when they rejoiced in what they had been given they were seized suddenly, and at once they were mublisun. Joy comes first in that scene and this word closes it. In ar-Rum the word belongs to the time before, and the joy comes after. Both passages put gladness and despair side by side, but they travel in opposite directions.",
            "bn": "আয়াতটিকে ৬:৪৪ আয়াতের পাশে রাখুন। সেখানে এক জাতি তাদের দেওয়া উপদেশ ভুলে গিয়েছিল। তাদের জন্য সবকিছুর দরজা খুলে দেওয়া হলো। যা পেয়েছে তা নিয়ে যখন তারা আনন্দে মাতল, তখন হঠাৎ তাদের ধরা হলো, আর অমনি তারা মুবলিসূন। সে দৃশ্যে আনন্দ আসে আগে, আর এই শব্দ দিয়ে দৃশ্য শেষ হয়। সূরা রূমে শব্দটি আগের সময়ের, খুশি আসে পরে। দুই জায়গাতেই আনন্দ আর হতাশা পাশাপাশি আছে, কিন্তু তাদের যাত্রা উল্টো দিকে।"
          },
          {
            "en": "At-Tabari lets each setting decide the shade. On 6:44 he explains mublisun as perishing, their arguments cut off, regretting that they had denied their messengers. On 43:75, about those in the punishment of Hell, he says the mublis in this passage is a person who has despaired of rescue and given in to the punishment. On 30:49 he mentions no argument, no regret and no surrender, only dejection and grief because rain was held back. Those verses describe the people they describe; they license nothing against anyone living, least of all people waiting for rain.",
            "bn": "কোথায় শব্দটি বসেছে, তাবারী তা দেখেই তার রং ঠিক করেন। ৬:৪৪ আয়াতে তিনি মুবলিসূনের ব্যাখ্যা দেন: তারা ধ্বংস হচ্ছে, তাদের যুক্তি ফুরিয়ে গেছে, রাসূলদের অস্বীকার করেছিল বলে তারা অনুতপ্ত। ৪৩:৭৫ আয়াত জাহান্নামের শাস্তিতে থাকা লোকদের কথা। সেখানে তিনি বলেন, এই আয়াতে মুবলিস মানে সে, যে উদ্ধারের আশা ছেড়ে শাস্তির কাছে নিজেকে সঁপে দিয়েছে। ৩০:৪৯ আয়াতে তিনি যুক্তি, অনুতাপ বা আত্মসমর্পণের কথা তোলেন না। আছে শুধু বৃষ্টি আটকে থাকার বিষণ্নতা ও দুঃখ। ওই আয়াতগুলো যাদের কথা বলে, তাদেরই কথা বলে। জীবিত কারও বিরুদ্ধে তা কোনো কিছুর অনুমতি দেয় না, বৃষ্টির অপেক্ষায় থাকা মানুষের বিরুদ্ধে তো নয়ই।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Say Before Twice",
          "bn": "আগে কথাটা দুবার কেন"
        },
        "p": [
          {
            "en": "Now the small puzzle that takes up most of what the commentaries say here. The verse has min qabli an yunazzala 'alayhim, before it was sent down upon them, and then min qablihi, before it. Four of its ten words go to saying before twice. At-Tabari and Ibn Kathir both report that the scholars of Arabic differed over it. One answer is tawkid, emphasis. Al-Qurtubi gives it as the view of al-Akhfash and relays from an-Nahhas that most grammarians hold it; al-Baghawi states it in his own voice.",
            "bn": "এবার সেই ছোট ধাঁধা, এ আয়াতে তাফসীরগুলোর বেশির ভাগ কথা যা নিয়ে। আয়াতে আছে মিন কাবলি আন ইউনাযযালা আলাইহিম, তাদের উপর তা নামার আগে। তারপর আবার মিন কাবলিহী, তার আগে। দশটি শব্দের চারটিই খরচ হয়েছে দুবার 'আগে' বলতে। তাবারী ও ইবন কাসীর দুজনেই জানান, আরবি ভাষার পণ্ডিতেরা এ নিয়ে ভিন্ন ভিন্ন মত দিয়েছেন। একটি উত্তর হলো তাওকীদ, অর্থাৎ জোর দেওয়া। কুরতুবী একে আখফাশের মত হিসেবে আনেন, আর নাহহাসের সূত্রে জানান, অধিকাংশ ব্যাকরণবিদ এ মতেই আছেন। বাগাভী কথাটা বলেন কারও নাম না নিয়ে, নিজের কথা হিসেবে।"
          },
          {
            "en": "At-Tabari records how some grammarians of Basra defended it: the second phrase is brought back to stress the first, as in kulluhum ajma'un, all of them together, said of the angels' prostration in 15:30. Then he records an objection from someone else. The two phrases are not alike, because the first carries an element the second lacks, as if the verse said: before the sending down, before the rain. In kulluhum ajma'un, the objector adds, the second word does stress the first, since kull can be a noun as well as an emphasis.",
            "bn": "বসরার কয়েকজন ব্যাকরণবিদ এ মতের পক্ষে কী বলতেন, তাবারী তা তুলে ধরেন। দ্বিতীয় অংশটি ফিরে আসে প্রথমটিতে জোর দিতে, যেমন ১৫:৩০ আয়াতে ফেরেশতাদের সিজদার বর্ণনায় কুল্লুহুম আজমাঊন, সবাই একসঙ্গে। এরপর তিনি আরেকজনের আপত্তি আনেন। অংশ দুটি এক নয়, কারণ প্রথমটিতে এমন একটি উপাদান আছে, যা দ্বিতীয়টিতে নেই। আয়াত যেন বলছে: নামানোর আগে, বৃষ্টির আগে। আপত্তিকারী আরও বলেন, কুল্লুহুম আজমাঊনে দ্বিতীয় শব্দটি সত্যিই প্রথমটিতে জোর দেয়, কারণ কুল্ল যেমন জোর দেওয়ার শব্দ হতে পারে, তেমনি বিশেষ্যও হতে পারে।"
          },
          {
            "en": "Having set out both, at-Tabari gives his verdict in a line: wa-l-qawlu 'indi, the view I hold, is that min qablihi is there for emphasis. Ibn Kathir reports that verdict under his name. The commentaries do not say what the emphasis adds to the scene, but a reader can hear it. Before it came down on them, yes, before it: the sentence keeps the listener in the dry time a beat longer, and only then lets the word despair arrive.",
            "bn": "দুই পক্ষের কথা সাজিয়ে তাবারী এক লাইনে রায় দেন: ওয়াল কাওলু ইনদী, আমার মতে, মিন কাবলিহী এসেছে জোর দেওয়ার জন্যই। ইবন কাসীর তাঁর নাম নিয়ে এই রায়ের কথা জানান। এই জোর দৃশ্যটিতে কী যোগ করে, তাফসীরগুলো তা বলে না। তবে পাঠক তা কানে শুনতে পান। তাদের উপর নামার আগে, হ্যাঁ, তারও আগে। বাক্যটি শ্রোতাকে শুকনো সময়টাতে আরও এক মুহূর্ত ধরে রাখে। তারপরই কেবল হতাশার শব্দটিকে আসতে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Rain, Crop or Cloud",
          "bn": "বৃষ্টি, ফসল, নাকি মেঘ"
        },
        "p": [
          {
            "en": "Others hear something new in the second before. Qutrub, in al-Qurtubi, said the first belongs to the sending down and the second to the rain: before the sending down, before the rain. That is the same wording as the objection at-Tabari records without a name. Ibn Kathir reports others who share the two out the other way: before the rain was sent down upon them, and min qablihi, before the sending down. In both, one before looks at the water and the other at the act of sending it.",
            "bn": "অন্যরা দ্বিতীয় 'আগে'-তে নতুন কিছু শোনেন। কুরতুবীর উদ্ধৃতিতে কুতরুব বলেন, প্রথমটি নামানোর সঙ্গে, দ্বিতীয়টি বৃষ্টির সঙ্গে: নামানোর আগে, বৃষ্টির আগে। তাবারী নাম না বলে যে আপত্তি এনেছেন, তার ভাষাও এটাই। ইবন কাসীর আরও কয়েকজনের কথা জানান, যাঁরা ভাগটা করেন উল্টোভাবে: তাদের উপর বৃষ্টি নামার আগে, আর মিন কাবলিহী, মানে নামানোর আগে। দুই ব্যাখ্যাতেই একটি 'আগে' তাকিয়ে আছে পানির দিকে, অন্যটি তা পাঠানোর কাজের দিকে।"
          },
          {
            "en": "Al-Qurtubi adds two more, each under qila, it is said. One sends the second before to the crops: before the rain was sent down upon them, before the crops. The verse does not mention crops, but the rain points to them, since it is through rain that they come to be. He finds another pointer two verses on, in 30:51, fa-ra'awhu musfarran, and they see it turned yellow. On this reading, the people in 30:49 were looking at an empty field as well as an empty sky.",
            "bn": "কুরতুবী আরও দুটি মত যোগ করেন, দুটোই কীলা, 'বলা হয়', কথাটি দিয়ে। একটিতে দ্বিতীয় 'আগে' যায় ফসলের দিকে: তাদের উপর বৃষ্টি নামার আগে, ফসলের আগে। আয়াতে ফসলের কথা নেই, কিন্তু বৃষ্টিই ফসলের দিকে ইশারা করে, কারণ বৃষ্টির মাধ্যমেই ফসল হয়। আরেকটি ইশারা তিনি পান দুই আয়াত পরে, ৩০:৫১ আয়াতে: ফারাআওহু মুসফাররান, তারা তা হলদে হয়ে যেতে দেখে। এভাবে পড়লে ৩০:৪৯ আয়াতের মানুষগুলোর সামনে ছিল খালি আকাশ, আর সেই সঙ্গে খালি মাঠও।"
          },
          {
            "en": "The other turns to the cloud: before the cloud, before the sight of it. An-Nahhas chose this one, al-Qurtubi says, though it was an-Nahhas who reported that most grammarians hold to emphasis. Al-Baghawi has a neighbouring view, again under qila: the first before goes back to the sending down of the rain, the second to the forming of the clouds. The despair then reaches back behind the first drop, to a time when nothing had yet gathered overhead. At-Tabari chose one answer and an-Nahhas another; this page takes neither side.",
            "bn": "অন্য মতটি তাকায় মেঘের দিকে: মেঘের আগে, মেঘ চোখে দেখার আগে। কুরতুবী বলেন, নাহহাস এটিই বেছে নিয়েছেন। অথচ অধিকাংশ ব্যাকরণবিদ যে জোর দেওয়ার মতে আছেন, সে খবরও নাহহাসেরই দেওয়া। বাগাভীর কাছে কাছাকাছি একটি মত আছে, সেটিও 'বলা হয়' দিয়ে: প্রথমটি ফেরে বৃষ্টি নামানোর দিকে, দ্বিতীয়টি মেঘ সৃষ্টির দিকে। তাহলে হতাশাটা প্রথম ফোঁটারও পেছনে চলে যায়, এমন এক সময়ে যখন মাথার উপর কিছুই জমেনি। তাবারী বেছেছেন এক উত্তর, নাহহাস আরেকটি। এ লেখা কোনো পক্ষ নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Season That Kept Slipping",
          "bn": "যে মৌসুম বারবার পিছিয়ে গেল"
        },
        "p": [
          {
            "en": "Ibn Kathir offers one more possibility, and in it the two befores become a story. It may be, he says, that the second phrase lays down a new meaning instead of stressing the old one. They were in need of the rain before it came down, and before that, too, its coming had passed them by, time after time. They watched for it in its season and it was late. A stretch went by, they watched for it again, and again it was late. Then it came to them suddenly, after they had lost hope of it.",
            "bn": "ইবন কাসীর আরেকটি সম্ভাবনার কথা বলেন, আর তাতে দুটি 'আগে' মিলে একটা কাহিনি হয়ে ওঠে। তাঁর কথায়, হতে পারে দ্বিতীয় অংশটি পুরোনো অর্থে জোর না দিয়ে নতুন অর্থ দাঁড় করায়। বৃষ্টি নামার আগে তাদের তা দরকার ছিল। আর তারও আগে, একের পর এক সময় পেরিয়ে গেছে, বৃষ্টি আসেনি। মৌসুমে তারা পথ চেয়ে ছিল, বৃষ্টি দেরি করল। কিছুকাল গেল, আবার তারা পথ চেয়ে রইল, আবার দেরি হলো। তারপর যখন তারা আশা ছেড়ে দিয়েছে, তখন হঠাৎ তা এসে গেল।"
          },
          {
            "en": "On this reading the despair has a history. It was built up by looking at the sky and being disappointed more than once. The word he uses for the season is ibban, the proper time of a thing, so these people were not foolish to expect rain when they did. When it came, he says, it came to them 'ala faqa, in the midst of need, and so it fell on them with great effect. Ground that had been shrivelled and lifeless stirred, swelled and put out every delightful kind, words that echo 22:5, and from there he passes to 30:50.",
            "bn": "এভাবে পড়লে হতাশাটার একটা ইতিহাস আছে। আকাশের দিকে তাকিয়ে একাধিকবার নিরাশ হতে হতে তা জমেছে। মৌসুম বোঝাতে তিনি বলেন ইব্বান, মানে কোনো কিছুর ঠিক সময়। কাজেই ওই সময়ে বৃষ্টির আশা করা তাদের বোকামি ছিল না। তিনি বলেন, বৃষ্টি এল আলা ফাকাহ, অভাবের মাঝখানে, তাই তাদের উপর তার প্রভাব হলো বিরাট। যে মাটি ছিল কুঁকড়ে যাওয়া, নিষ্প্রাণ, তা নড়ে উঠল, ফুলে উঠল, আর সব রকম মনোরম উদ্ভিদ জন্মাল। কথাগুলোয় ২২:৫ আয়াতের প্রতিধ্বনি আছে। সেখান থেকে তিনি চলে যান ৩০:৫০ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Reported, Not Recommended",
          "bn": "বর্ণনা আছে, উৎসাহ নেই"
        },
        "p": [
          {
            "en": "What does the verse say about despairing itself? It reports it, with neither blame nor praise. The commentaries read here do not turn it into a reproach; where they give a cause, it is the rain, held back or late. Elsewhere the Qur'an does warn: in 12:87 Ya'qub (AS) tells his sons not to despair of relief from Allah. How losing hope of rain differs from losing hope in Him is taken up on 42:28. Nor does this verse say why the rain was delayed, so it gives no one grounds to read another people's drought as a verdict on them.",
            "bn": "হতাশ হওয়া নিয়ে আয়াত নিজে কী বলে? শুধু জানায় যে তারা হতাশ ছিল। দোষও দেয় না, প্রশংসাও করে না। এখানে পড়া তাফসীরগুলোও একে তিরস্কার বানায় না। যেখানে কারণ বলা আছে, কারণটা বৃষ্টি: তা আটকে ছিল, কিংবা দেরি করছিল। কুরআন অন্য জায়গায় সাবধান করে। ১২:৮৭ আয়াতে ইয়াকূব (আঃ) ছেলেদের বলেন, আল্লাহর দেওয়া স্বস্তি থেকে নিরাশ হয়ো না। বৃষ্টির আশা হারানো আর আল্লাহর উপর আশা হারানো কোথায় আলাদা, সে কথা আছে ৪২:২৮ আয়াতের আলোচনায়। বৃষ্টি কেন দেরি করেছিল, এ আয়াত তা-ও বলে না। তাই অন্য কোনো জনপদের খরাকে তাদের বিরুদ্ধে রায় বলে পড়ার সুযোগ এখানে নেই।"
          },
          {
            "en": "None of the commentaries read here attaches a hadith to this verse. A general narration, not tied to it, tells what the Prophet ﷺ did when rain came. Al-Bukhari records it from Aisha (RA) in his Sahih (1032): on seeing rain, he used to ask Allah to make it a rain that does good. The words of the prayer are given with 6:99. It is a request made while the gift is already in sight. Rain that has arrived still has to do its good, and that too is asked of Allah.",
            "bn": "এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি। তবে একটি সাধারণ বর্ণনা আছে, যা এ আয়াতের সঙ্গে বাঁধা নয়। তাতে জানা যায়, বৃষ্টি এলে নবী ﷺ কী করতেন। বুখারী তাঁর সহীহ গ্রন্থে (১০৩২) আয়েশা (রাঃ) থেকে এনেছেন: বৃষ্টি দেখলে তিনি আল্লাহর কাছে চাইতেন, বৃষ্টিটা যেন উপকারী হয়। দোয়ার শব্দগুলো আছে ৬:৯৯ আয়াতের আলোচনায়। এই চাওয়া এমন সময়ের, যখন দান চোখের সামনে এসে গেছে। বৃষ্টি এসে গেলেও তার উপকারটুকু বাকি থাকে, আর সেটাও আল্লাহর কাছেই চাইতে হয়।"
          },
          {
            "en": "What a reader can take from ten words is a habit of honest memory. Once relief comes, it is easy to speak as if it had never been in doubt. This verse sets the despair right beside the joy, so the gift keeps its true size. When something long awaited reaches you, recall the hour before it: what you had stopped expecting, perhaps what you had stopped asking for. And if you are still in that hour, notice what happened to these people. They had given up, and their giving up did not keep the rain away.",
            "bn": "দশটি শব্দ থেকে পাঠক যা নিতে পারেন তা হলো সৎভাবে মনে রাখার অভ্যাস। স্বস্তি এসে গেলে এমনভাবে কথা বলা সহজ, যেন কোনোদিন সন্দেহই ছিল না। এ আয়াত হতাশাকে রাখে আনন্দের ঠিক পাশে, তাই দানটা যত বড়, তত বড়ই দেখায়। বহুদিনের চাওয়া কিছু হাতে এলে তার আগের সময়টা মনে করুন। কিসের আশা ছেড়ে দিয়েছিলেন? হয়তো চাওয়াটাও ছেড়ে দিয়েছিলেন। আর আপনি যদি এখনো সেই সময়েই থাকেন, এই মানুষগুলোর কী হয়েছিল দেখুন। তারা হাল ছেড়ে দিয়েছিল, কিন্তু তাতে বৃষ্টি আসা আটকায়নি।"
          }
        ]
      }
    ]
  },
  "30:50": {
    "sections": [
      {
        "h": {
          "en": "Told to Look, After Despair",
          "bn": "হতাশার পরে দেখার হুকুম"
        },
        "p": [
          {
            "en": "The verses before this one tell a short story of weather. Allah sends the winds, they stir the clouds, the rain falls on whom He wills, and the people rejoice (30:48), though just before it came they had been in despair (30:49). Ibn Kathir, reading 30:48 to 30:51 together, says the rain was late and a long time passed, and then it came suddenly, at the time of greatest need. Now 30:50 opens with fa, so: fa-nzur ila āthāri rahmati llah, so look at the traces of Allah's mercy.",
            "bn": "এর আগের আয়াতগুলো আবহাওয়ার একটা ছোট গল্প বলে। আল্লাহ বাতাস পাঠান, বাতাস মেঘ জাগায়, যাদের উপর তিনি চান তাদের উপর বৃষ্টি নামে, আর মানুষগুলো খুশি হয়ে ওঠে (৩০:৪৮)। অথচ বৃষ্টি আসার ঠিক আগেও তারা ছিল হতাশ (৩০:৪৯)। ইবন কাসীর ৩০:৪৮ থেকে ৩০:৫১ একসঙ্গে ব্যাখ্যা করতে গিয়ে বলেন, বৃষ্টি দেরি করেছিল, অনেক দিন কেটে গিয়েছিল। তারপর হঠাৎ এল, ঠিক যখন প্রয়োজন সবচেয়ে বেশি। এবার ৩০:৫০ শুরু হয় 'ফা' দিয়ে, অর্থাৎ সুতরাং: ফানযুর ইলা আসারি রাহমাতিল্লাহ, সুতরাং আল্লাহর রহমতের চিহ্নগুলোর দিকে তাকাও।"
          },
          {
            "en": "The verse stops describing those people and speaks to someone directly. Who is told to look? The commentaries read for this verse answer in three ways. At-Tabari has the command addressed to the Prophet ﷺ: look, O Muhammad, at the traces of the rain. The Muyassar widens it to anyone watching: look, O onlooker. Al-Qurtubi glosses it in the plural, look, all of you, and at once turns the look into a task: infer from this. The imperative itself is singular. None of the three argues against the others, and nothing here chooses among them.",
            "bn": "আয়াতটি এখানে ওই মানুষদের বর্ণনা থামিয়ে সরাসরি কাউকে সম্বোধন করে। তাকাতে বলা হচ্ছে কাকে? এ আয়াতের যেসব তাফসীর পড়া হয়েছে, তাতে তিন রকম উত্তর পাওয়া যায়। তাবারীর মতে হুকুমটা নবী ﷺ-কে করা: হে মুহাম্মাদ, বৃষ্টির চিহ্নগুলোর দিকে তাকাও। মুয়াসসার একে ছড়িয়ে দেয় যে-ই দেখছে তার দিকে: হে দর্শক, তাকাও। কুরতুবী ব্যাখ্যা করেন বহুবচনে, তোমরা সবাই তাকাও, আর সঙ্গে সঙ্গে তাকানোটাকে একটা কাজে পরিণত করেন: এ থেকে দলিল নাও। আয়াতের আদেশসূচক ক্রিয়াটি নিজে একবচন। তিনজনের কেউ অন্যদের খণ্ডন করেননি, আর এখানেও তাঁদের মধ্যে কাউকে বেছে নেওয়া হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Trace or Many",
          "bn": "এক চিহ্ন, নাকি অনেক"
        },
        "p": [
          {
            "en": "The readers differed over the word for traces. At-Tabari reports that most readers of Madinah and Basra, with some Kufans, read the singular, trace of Allah's mercy, meaning the trace of the rain Allah brought down on whichever of His servants it reached; most readers of Kufa read the plural, traces. Al-Baghawi gives the singular to the people of the Hijaz and Basra and to Abu Bakr, and the plural to the rest. Al-Qurtubi names the readers of the plural: Ibn 'Amir, Hafs, Hamza and al-Kisa'i. The plural, āthār, is the Hafs text printed with this verse.",
            "bn": "চিহ্ন শব্দটি নিয়ে কারীদের পাঠে ভিন্নতা আছে। তাবারী জানান, মদীনা ও বসরার অধিকাংশ কারী এবং কূফার কয়েকজন পড়েছেন একবচনে: আল্লাহর রহমতের চিহ্ন। অর্থাৎ আল্লাহ তাঁর বান্দাদের মধ্যে যাদের উপর বৃষ্টি নামিয়েছেন, সেই বৃষ্টির চিহ্ন। আর কূফার অধিকাংশ কারী পড়েছেন বহুবচনে: চিহ্নগুলো। বাগাভীর হিসাবে একবচন হিজায ও বসরার লোকদের এবং আবু বকরের পাঠ, বহুবচন বাকিদের। কুরতুবী বহুবচনের কারীদের নাম বলেন: ইবন আমির, হাফস, হামযা ও কিসাঈ। এ আয়াতের সঙ্গে যে হাফসের পাঠ ছাপা আছে, তাতে শব্দটি বহুবচন।"
          },
          {
            "en": "At-Tabari will not choose between them. Both, he says, are well-known readings in the cities, close in meaning, and whoever reads either reads correctly. Al-Qurtubi gives each a reason. The singular, because the word is joined to a singular, rahmah, mercy. The plural, because Allah's mercy may be meant as something abundant, and he cites the words of 14:34 and 16:18: if you count the blessing of Allah, you could not number it. On that reasoning, the single word mercy already holds more than anyone can count.",
            "bn": "তাবারী দুটির মধ্যে কোনোটিকে বাছাই করেন না। তাঁর কথা, দুটিই বিভিন্ন শহরে প্রসিদ্ধ পাঠ, অর্থে কাছাকাছি, আর যে যেটাই পড়ুক, ঠিক পড়েছে। কুরতুবী দুটির পক্ষেই কারণ দেখান। একবচন, কারণ শব্দটি যুক্ত হয়েছে একবচন 'রাহমাহ' অর্থাৎ রহমতের সঙ্গে। বহুবচন, কারণ আল্লাহর রহমত বলতে প্রাচুর্য বোঝানো যেতে পারে। এর সমর্থনে তিনি আনেন ১৪:৩৪ ও ১৬:১৮-এর কথা: তোমরা আল্লাহর নিয়ামত গুনতে চাইলে গুনে শেষ করতে পারবে না। এ যুক্তিতে রহমত শব্দটি একা থেকেও এত কিছু ধারণ করে, যা কেউ গুনে শেষ করতে পারে না।"
          },
          {
            "en": "Al-Qurtubi records one more reading, which is not the Hafs text: al-Jahdari, Abu Haywa and others read tuhyi, with the feminine prefix. He explains that the feminine goes back to the word mercy, because the trace of mercy stands in its place and is as though it were the mercy itself; the sense becomes how the mercy, or the traces, give life to the earth. That raises a question the commentators take up directly: who, in this verse, is the subject of the verb that gives life?",
            "bn": "কুরতুবী আরও একটি পাঠ উল্লেখ করেন, যা হাফসের পাঠ নয়। জাহদারী, আবু হাইওয়া ও আরও কয়েকজন পড়েছেন 'তুহয়ি', স্ত্রীলিঙ্গের উপসর্গ দিয়ে। কুরতুবী বুঝিয়ে দেন, এই স্ত্রীলিঙ্গ ফিরে যায় 'রহমত' শব্দের দিকে। কারণ রহমতের চিহ্ন রহমতের জায়গাই নেয়, যেন সেটাই রহমত। তখন অর্থ দাঁড়ায়: রহমত, কিংবা তার চিহ্নগুলো, কীভাবে মাটিকে জীবন দেয়। এখান থেকেই একটা প্রশ্ন ওঠে, যা তাফসীরকারেরা সরাসরি আলোচনা করেছেন: এ আয়াতে জীবন দেওয়ার ক্রিয়াটির কর্তা আসলে কে?"
          }
        ]
      },
      {
        "h": {
          "en": "Rain, or What It Leaves",
          "bn": "বৃষ্টি, নাকি তার ছাপ"
        },
        "p": [
          {
            "en": "First, what are the traces? Ibn Kathir and al-Qurtubi gloss the phrase traces of Allah's mercy with a single word: the rain. For them the rain itself is what mercy leaves behind. Al-Baghawi agrees that by Allah's mercy the rain is meant, then moves the eye a step further: look at the fine effect it has on the earth. He also relays Muqatil, for whom the trace of Allah's mercy is His blessing, and that blessing is the plants. The trace, then, may be the water as it falls, or what the water leaves standing in the soil.",
            "bn": "আগে দেখা যাক, চিহ্নগুলো কী। ইবন কাসীর ও কুরতুবী আল্লাহর রহমতের চিহ্ন কথাটির ব্যাখ্যা দেন এক শব্দে: বৃষ্টি। তাঁদের কাছে বৃষ্টিই সেই জিনিস, যা রহমত রেখে যায়। বাগাভীও মানেন যে আল্লাহর রহমত বলতে বৃষ্টি বোঝানো হয়েছে। তবে তিনি চোখকে আরেক ধাপ এগিয়ে নেন: মাটিতে বৃষ্টির সুন্দর প্রভাবের দিকে তাকাও। তিনি মুকাতিলের মতও আনেন। মুকাতিলের কাছে আল্লাহর রহমতের চিহ্ন হলো তাঁর নিয়ামত, আর সেই নিয়ামত হলো গাছপালা। তাহলে চিহ্ন হতে পারে ঝরে পড়া পানি, কিংবা সেই পানি মাটিতে যা দাঁড় করিয়ে রেখে যায়।"
          },
          {
            "en": "The Muyassar and at-Tabari take the second line. The Muyassar's traces are those of the rain in the plants, the crops and the trees. At-Tabari's are the traces of the rain Allah sends down from the clouds, by which He revives the dead earth, so that it sprouts and grows grass after its death and its wearing away. As-Sa'di pictures the same ground in words the Qur'an uses elsewhere: it stirred, it swelled, and it brought forth every noble kind. The texts give both answers, and this article takes neither side.",
            "bn": "মুয়াসসার ও তাবারী দ্বিতীয় পথটি ধরেন। মুয়াসসারের কাছে চিহ্নগুলো হলো গাছপালা, ফসল আর বৃক্ষে বৃষ্টির ছাপ। তাবারীর কাছে চিহ্নগুলো সেই বৃষ্টির, যা আল্লাহ মেঘ থেকে নামান। এর দ্বারাই তিনি মরা মাটিকে জীবন দেন, ফলে মৃত্যু আর ক্ষয়ে যাওয়ার পর মাটিতে চারা গজায়, ঘাস জন্মায়। সা'দী একই মাটির ছবি আঁকেন এমন শব্দে, যা কুরআনের অন্য জায়গায় আছে: মাটি নড়ে ওঠে, ফুলে ওঠে, আর সব রকম উৎকৃষ্ট জোড়া উদ্গত করে। তাফসীরগুলো দুটি উত্তরই দেয়, আর এ লেখা কোনো পক্ষ নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Look That Draws Conclusions",
          "bn": "যে দেখা সিদ্ধান্তে পৌঁছায়"
        },
        "p": [
          {
            "en": "The verb is unzur, look, but the commentators do not mean a glance. The Muyassar specifies a look of reflection and tadabbur at the traces of the rain in the plants, the crops and the trees. Al-Qurtubi calls it a look of insight and inference, nazar istibsar wa-stidlal, and then states the inference: draw from this the conclusion that whoever is able to do it is able to give life to the dead. In both, the eye is where a thought begins, not where it ends.",
            "bn": "ক্রিয়াটি 'উনযুর', তাকাও। কিন্তু তাফসীরকারেরা এখানে এক ঝলক দেখা বোঝান না। মুয়াসসার স্পষ্ট করে দেয়, এ হলো চিন্তা ও তাদাব্বুরের দৃষ্টি, গাছপালা, ফসল আর বৃক্ষে বৃষ্টির ছাপের দিকে। কুরতুবী একে বলেন অন্তর্দৃষ্টি ও দলিল গ্রহণের দৃষ্টি, নাযারু ইসতিবসারিন ওয়াসতিদলাল। তারপর দলিলটাও বলে দেন: এ থেকে এই সিদ্ধান্ত টানো যে, যিনি এটা করতে পারেন, তিনি মৃতকে জীবন দিতেও সক্ষম। দুজনের কাছেই চোখ হলো চিন্তার শুরু, শেষ নয়।"
          },
          {
            "en": "Al-Qurtubi closes his comment on the verse with a phrase that names the whole method: istidlal bi-sh-shahid 'ala l-gha'ib, reasoning from the seen to the unseen. The seen is the field after rain. The unseen is the dead in their graves and the day they are raised. The verse does not ask anyone to picture the resurrection out of nothing. It hands over a working sample, one that every farmer and traveller has watched, and asks that the conclusion be drawn from it.",
            "bn": "কুরতুবী আয়াতের আলোচনা শেষ করেন এমন একটি কথায়, যাতে পুরো পদ্ধতিটার নাম এসে যায়: ইসতিদলালুন বিশ-শাহিদি আলাল গাইব, অর্থাৎ দৃশ্যমান থেকে অদৃশ্যের দলিল নেওয়া। দৃশ্যমান হলো বৃষ্টির পরের মাঠ। অদৃশ্য হলো কবরের মৃতরা, আর যেদিন তাদের ওঠানো হবে সেই দিন। আয়াত কাউকে শূন্য থেকে পুনরুত্থান কল্পনা করতে বলে না। বরং হাতে তুলে দেয় একটা চালু নমুনা, যা প্রত্যেক কৃষক আর পথিক নিজের চোখে দেখেছে। তারপর বলে, এখান থেকেই সিদ্ধান্তটা টানো।"
          },
          {
            "en": "The Muyassar's word for this look, tadabbur, is the name of what this module tries to do with verses. To read a verse slowly is to treat words the way this verse asks a field to be treated: to stay at the surface long enough to see what it points to. Grass after rain is ordinary. The verse does not make it less ordinary; it asks that the ordinary be read as a sign.",
            "bn": "এই দেখার জন্য মুয়াসসার যে শব্দ ব্যবহার করেছে, তাদাব্বুর, আয়াত নিয়ে এই বিভাগটি ঠিক সেই কাজটাই করতে চায়। ধীরে আয়াত পড়া মানে শব্দের সঙ্গে তেমন আচরণ করা, যেমনটা এ আয়াত মাঠের সঙ্গে করতে বলে। উপরিভাগে ততক্ষণ থেমে থাকা, যতক্ষণ না চোখে পড়ে সেটা কীসের দিকে ইশারা করছে। বৃষ্টির পর ঘাস গজানো খুব সাধারণ ঘটনা। আয়াত একে অসাধারণ বানায় না। শুধু বলে, এই সাধারণকেই নিদর্শন হিসেবে পড়ো।"
          }
        ]
      },
      {
        "h": {
          "en": "Through the Rain, by Him",
          "bn": "বৃষ্টির মাধ্যমে, তাঁরই হাতে"
        },
        "p": [
          {
            "en": "Kayfa yuhyi l-arda: how he, or it, gives life to the earth. The Arabic verb carries its subject inside it, and al-Qurtubi lists the candidates. First he makes the trace the subject of yuhyi, adding that the subject may also be the name of Allah; further on he gives three: Allah, Mighty and Majestic, or the rain, or the trace, for those who read with the masculine prefix. He also reads kayfa yuhyi as a circumstantial phrase, though its form is a question: look at the trace of Allah's mercy, giving life to the earth after its death.",
            "bn": "কাইফা ইউহয়িল আরদ: কীভাবে তিনি, কিংবা সেটি, মাটিকে জীবন দেয়। আরবি ক্রিয়ার কর্তা ক্রিয়ার ভেতরেই লুকানো থাকে, আর কুরতুবী সম্ভাব্য কর্তাদের তালিকা দেন। প্রথমে তিনি চিহ্নকে 'ইউহয়ি'-র কর্তা বলেন, সঙ্গে যোগ করেন যে কর্তা আল্লাহর নামও হতে পারে। একটু পরে তিনটি সম্ভাবনা দেন: মহান আল্লাহ, কিংবা বৃষ্টি, কিংবা চিহ্ন, যাঁরা পুংলিঙ্গের উপসর্গ দিয়ে পড়েন তাঁদের পাঠে। তিনি 'কাইফা ইউহয়ি'-কে অবস্থাবাচক বাক্যাংশ হিসেবেও পড়েন, যদিও এর গঠন প্রশ্নের। তখন অর্থ দাঁড়ায়: আল্লাহর রহমতের চিহ্নের দিকে তাকাও, যা মৃত্যুর পর মাটিকে জীবন দিচ্ছে।"
          },
          {
            "en": "At-Tabari settles the matter his own way, inside his discussion of the two readings. When Allah revives the earth by a rain He sends down on it, he says, the rain revived it by Allah's reviving it with the rain; and if the rain revived it, it is Allah who revives by it. The sentence lets the rain be the means without letting it be the source. A few verses earlier, 30:24 names the instrument outright, fa-yuhyi bihi, and by it He gives life to the earth. Here there is no bihi, and the verb stands on its own.",
            "bn": "তাবারী দুই পাঠের আলোচনার ভেতরেই বিষয়টার নিজস্ব মীমাংসা দেন। তাঁর কথা, আল্লাহ যখন মাটির উপর বৃষ্টি নামিয়ে তাকে জীবিত করেন, তখন বৃষ্টি মাটিকে জীবিত করেছে আল্লাহরই জীবিত করার মাধ্যমে। আর বৃষ্টি যদি মাটিকে জীবিত করে থাকে, তবে আল্লাহই তার দ্বারা জীবন দানকারী। এ কথায় বৃষ্টি মাধ্যম থাকে, উৎস হয়ে ওঠে না। কয়েক আয়াত আগে ৩০:২৪ মাধ্যমটা সরাসরি বলে দিয়েছে: ফাইউহয়ি বিহি, আর এর দ্বারা তিনি মাটিকে জীবন দেন। এখানে 'বিহি' নেই, ক্রিয়াটি একা দাঁড়িয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Times in Ar-Rum",
          "bn": "আর-রূমে তিনবার"
        },
        "p": [
          {
            "en": "The words yuhyi l-arda ba'da mawtiha, He gives life to the earth after its death, occur three times in this surah. In 30:19 they follow His bringing the living out of the dead and the dead out of the living, and end: and thus you will be brought out. In 30:24 they follow the lightning and the rain, and end: in that are signs for a people who reason. In 30:50 they come after a whole scene of wind, cloud, rain, despair and rejoicing, and they open with a command: look.",
            "bn": "ইউহয়িল আরদা বা'দা মাওতিহা, তিনি মাটিকে তার মৃত্যুর পর জীবন দেন, এই কথাগুলো এ সূরায় তিনবার এসেছে। ৩০:১৯ আয়াতে এগুলো আসে মৃত থেকে জীবিত আর জীবিত থেকে মৃত বের করার কথার পরে, আর শেষ হয় এভাবে: এভাবেই তোমাদের বের করা হবে। ৩০:২৪ আয়াতে আসে বিদ্যুৎ চমক আর বৃষ্টির পরে, আর শেষ হয়: এতে নিদর্শন আছে সেই লোকদের জন্য, যারা বুদ্ধি খাটায়। ৩০:৫০ আয়াতে আসে বাতাস, মেঘ, বৃষ্টি, হতাশা আর আনন্দের পুরো একটা দৃশ্যের পরে, আর শুরু হয় একটি হুকুম দিয়ে: তাকাও।"
          },
          {
            "en": "Read side by side, the three endings differ. The first states the conclusion as a fact about the listeners: thus you will be brought out. The second names the faculty that grasps it: reason. The third makes the sign an act the reader must perform, and then states the outcome as a description of Him: inna dhalika la-muhyi l-mawta, that One is surely the Giver of life to the dead. The verb yuhyi, He gives life, seen every rainy season, is answered by the participle muhyi, the One who gives life.",
            "bn": "তিনটি পাশাপাশি রাখলে সমাপ্তিগুলো আলাদা দেখায়। প্রথমটি সিদ্ধান্তটা শ্রোতাদের সম্পর্কে একটা তথ্য হিসেবে জানায়: এভাবেই তোমাদের বের করা হবে। দ্বিতীয়টি বলে দেয়, কোন শক্তি দিয়ে এটা বোঝা যায়: বুদ্ধি। তৃতীয়টি নিদর্শনকে এমন একটা কাজ বানায়, যা পাঠককে নিজে করতে হবে। তারপর ফলাফলটা জানায় তাঁর পরিচয় হিসেবে: ইন্না যালিকা লামুহয়িল মাওতা, নিশ্চয় তিনিই মৃতদের জীবনদাতা। 'ইউহয়ি', তিনি জীবন দেন, যা প্রতি বর্ষায় চোখে পড়ে, তার জবাবে আসে 'মুহয়ি', জীবনদাতা।"
          }
        ]
      },
      {
        "h": {
          "en": "The One Who Did This",
          "bn": "যিনি এ কাজটি করেছেন"
        },
        "p": [
          {
            "en": "Inna dhalika la-muhyi l-mawta: indeed, that One will surely give life to the dead. The commentators agree on who that One is. Ibn Kathir: the One who did this is able to give life to the dead. At-Tabari: the One who revives this earth after its death with this rain will give life to the dead after their death. Al-Baghawi and as-Sa'di gloss dhalika the same way, as the One who gave life to the earth. The pointer reaches back past the rain and past the field.",
            "bn": "ইন্না যালিকা লামুহয়িল মাওতা: নিশ্চয় তিনিই মৃতদের জীবন দেবেন। 'তিনি' বলতে কে, এ নিয়ে তাফসীরকারেরা একমত। ইবন কাসীর বলেন, যিনি এটা করেছেন, তিনি মৃতদের জীবন দিতে সক্ষম। তাবারী বলেন, যিনি এই বৃষ্টি দিয়ে এই মাটিকে তার মৃত্যুর পর জীবিত করেন, তিনিই মৃতদের মৃত্যুর পর জীবন দেবেন। বাগাভী ও সা'দীও 'যালিকা'-র একই ব্যাখ্যা দেন: যিনি মাটিকে জীবিত করেছেন। ইশারাটা বৃষ্টি পেরিয়ে, মাঠ পেরিয়ে, পৌঁছে যায় তাঁর কাছে।"
          },
          {
            "en": "Ibn Kathir is plain about what is being revived. By the earth, he says, Allah drew attention to the reviving of bodies after their death, their scattering and their being torn apart. A field after drought still has its soil, while a body in the grave does not keep even its shape. The argument does not hide that difference; it places both under one power. The same line of reasoning runs through 7:57, 35:9, 41:39 and 22:5, and each of those verses carries its own discussion.",
            "bn": "কাকে জীবিত করা হবে, ইবন কাসীর তা খোলাখুলি বলেন। তাঁর কথা, মাটির উদাহরণ দিয়ে আল্লাহ দেহগুলোকে আবার জীবিত করার দিকে মনোযোগ টেনেছেন, মৃত্যুর পর, ছড়িয়ে-ছিটিয়ে আর ছিন্নভিন্ন হয়ে যাওয়ার পর। খরার পরের মাঠে অন্তত মাটিটা থাকে। কবরের দেহ তার আকারটুকুও ধরে রাখে না। যুক্তিটা এই পার্থক্য লুকায় না, বরং দুটিকেই একই ক্ষমতার অধীনে রাখে। একই যুক্তি এসেছে ৭:৫৭, ৩৫:৯, ৪১:৩৯ ও ২২:৫ আয়াতে, আর প্রতিটির আলোচনা সেখানেই আছে।"
          },
          {
            "en": "None of the tafsirs read for this verse attaches a hadith to it, and none gives an occasion of revelation; the verse is read in its place, at the close of the scene of rain and just before the withering wind of 30:51. What it asks is not that the raising be believed on report alone. It asks for a look at something already seen many times, and for that sight to be allowed to testify.",
            "bn": "এ আয়াতের যেসব তাফসীর পড়া হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, নাযিলের কোনো প্রেক্ষাপটও বলেনি। তাই আয়াতটি পড়া হয় তার নিজের জায়গায়: বৃষ্টির দৃশ্যের শেষে, আর ৩০:৫১-এর শস্য শুকিয়ে দেওয়া বাতাসের ঠিক আগে। আয়াত চায় না যে পুনরুত্থানে কেউ শুধু শোনা কথার ভিত্তিতে বিশ্বাস করুক। সে চায়, বহুবার দেখা একটা জিনিসের দিকে আবার তাকানো হোক, আর সেই দেখাকে সাক্ষ্য দিতে দেওয়া হোক।"
          }
        ]
      },
      {
        "h": {
          "en": "Past What Minds Can Hold",
          "bn": "বুদ্ধি যেখানে থই পায় না"
        },
        "p": [
          {
            "en": "Wa huwa 'ala kulli shay'in qadir: and He has power over all things. At-Tabari reads the clause as widening the one before it: along with His power to give life to the dead, He is able to do everything; nothing He wants is hard for Him, and nothing He wills to do is withheld from Him. The Muyassar puts it briefly: nothing renders Him incapable. Giving life to the dead is not an exception carved out of His power. It is one instance of it.",
            "bn": "ওয়া হুয়া আলা কুল্লি শাইয়িন কাদীর: আর তিনি সব কিছুর উপর ক্ষমতাবান। তাবারী এ অংশটিকে আগের কথার বিস্তার হিসেবে পড়েন: মৃতকে জীবন দেওয়ার ক্ষমতার পাশাপাশি তিনি সব কিছু করতে সক্ষম। তিনি যা চান তার কিছুই তাঁর জন্য কঠিন নয়, আর যা করতে চান তা থেকে তাঁকে কিছুই আটকাতে পারে না। মুয়াসসার কথাটা বলে অল্প কথায়: কোনো কিছুই তাঁকে অক্ষম করতে পারে না। মৃতকে জীবন দেওয়া তাঁর ক্ষমতার বাইরের কোনো ব্যতিক্রম নয়। এটা সেই ক্ষমতারই একটা দৃষ্টান্ত।"
          },
          {
            "en": "As-Sa'di adds the sentence most worth carrying away. His power, he says, is not resisted by anything, even when that thing resists the power of His creatures, is too fine for their understanding, and leaves their minds bewildered. For a person, the raising of the dead may be all three at once: beyond what anyone can do, beyond what anyone can picture, and beyond what reason alone can work out. None of that is a limit on Him.",
            "bn": "সা'দী এমন একটি কথা যোগ করেন, যা মনে রাখার মতো। তাঁর কথা, তাঁর ক্ষমতার সামনে কোনো কিছুই অবাধ্য হয়ে দাঁড়াতে পারে না। যদিও সেটা তাঁর সৃষ্টির ক্ষমতাকে হার মানায়, তাদের বোঝার পক্ষে অতি সূক্ষ্ম হয়, আর তাদের বুদ্ধিকে দিশেহারা করে দেয়। একজন মানুষের কাছে মৃতদের আবার ওঠানো একসঙ্গে এই তিনটিই হতে পারে: কারও সাধ্যের বাইরে, কারও কল্পনার বাইরে, আর শুধু বুদ্ধি খাটিয়ে বের করারও বাইরে। এর কোনোটিই তাঁর জন্য সীমা নয়।"
          },
          {
            "en": "The people of 30:49 were in despair just before the rain, and the verse that follows does not scold them; it tells someone to look. A reader may carry the same look to dry ground of another kind, a stalled hope or a hardened habit, though the verse's own subject is the earth and the raising of the dead. The evidence that Allah gives life to what has died is not hidden. It grows by the roadside after every rain, waiting for a look that slows down and draws its conclusion.",
            "bn": "৩০:৪৯-এর মানুষগুলো বৃষ্টির ঠিক আগে হতাশ ছিল। পরের আয়াত তাদের ধমক দেয় না, বরং কাউকে তাকাতে বলে। পাঠক এই দেখাকে অন্য রকম শুকনো জমির দিকেও নিয়ে যেতে পারেন: থেমে যাওয়া কোনো আশা, শক্ত হয়ে যাওয়া কোনো অভ্যাস। তবে আয়াতের নিজের বিষয় মাটি আর মৃতদের পুনরুত্থান। আল্লাহ যে মরা জিনিসকে জীবন দেন, তার প্রমাণ লুকানো নেই। প্রতিটি বৃষ্টির পর পথের ধারেই তা গজিয়ে ওঠে, আর অপেক্ষা করে এমন এক দৃষ্টির জন্য, যা থামে, ভাবে, তারপর সিদ্ধান্তে পৌঁছায়।"
          }
        ]
      }
    ]
  },
  "30:51": {
    "sections": [
      {
        "h": {
          "en": "After the Rejoicing, One Wind",
          "bn": "আনন্দের পরেই এক বাতাস"
        },
        "p": [
          {
            "en": "These verses have just shown mercy arriving. Allah sends the winds, stirs the clouds, and lets the rain fall on whom He wills, and the people rejoice (30:48); before it came they had been in despair (30:49); and the eye is told to look at the effects of that mercy, how He revives the dead earth (30:50). Ibn Kathir reads 30:48 through 30:50 as one unbroken scene of relief, and only then does the verse turn: and if We send a wind, and they see the crop turned yellow (30:51).",
            "bn": "এর আগের আয়াতগুলো এইমাত্র দেখাল, রহমত কীভাবে আসে। আল্লাহ বাতাস পাঠান, মেঘ জমান, যাকে ইচ্ছা তার উপর বৃষ্টি বর্ষান, আর মানুষ খুশি হয়ে ওঠে (৩০:৪৮)। বৃষ্টি আসার আগে তারা ছিল হতাশ (৩০:৪৯)। তারপর চোখকে বলা হয় সেই রহমতের ফল দেখতে: তিনি কীভাবে মৃত মাটিকে জীবন দেন (৩০:৫০)। ইবন কাসীরের পাঠে ৩০:৪৮ থেকে ৩০:৫০ স্বস্তির একটানা একটি দৃশ্য। ঠিক তারপরই আয়াত মোড় নেয়: আর আমি যদি বাতাস পাঠাই, আর তারা ফসল হলদে হয়ে যেতে দেখে (৩০:৫১)।"
          },
          {
            "en": "The verse is a single conditional: but if We send a wind and they see their crops turned yellow, they would thereafter remain disbelieving. At-Tabari glosses the wind as one that spoils what the rain had grown, so that the green crop turns yellow and ruined; and he fixes the moment of the turning precisely — it is after their rejoicing and their joy in the rain that they would disbelieve in their Lord. The gladness and the denial belong to the same people.",
            "bn": "আয়াতটি একটিমাত্র শর্তবাক্য: আমি যদি বাতাস পাঠাই আর তারা তাদের ফসল হলদে হয়ে যেতে দেখে, তবে এরপর তারা অস্বীকারেই লেগে থাকবে। তাবারীর ব্যাখ্যায় এ বাতাস বৃষ্টিতে গজানো ফসল নষ্ট করে দেয়, ফলে সবুজ খেত হলদে হয়ে বরবাদ হয়ে যায়। মোড়টা ঠিক কখন আসে, তাও তিনি নিখুঁতভাবে বলে দেন: বৃষ্টি পেয়ে তাদের আনন্দ আর খুশির পরেই তারা তাদের রবের সঙ্গে কুফরি করে। খুশি যারা হয়েছিল, অস্বীকারও করে তারাই।"
          },
          {
            "en": "As-Sa'di draws out why the turn is so damning. He sets the yellowing against the mercy just described — the earth revived after its death — and says that at the sight of the blighted crop they would forget the blessings already past and rush straight into disbelief. The failure is not that they grieve a lost harvest; grief is human. The failure is that one setback cancels the whole ledger of mercy, as though the rain that fed them had never been sent at all.",
            "bn": "এই মোড় কেন এত গুরুতর, সাদী তা খুলে দেখান। তিনি হলদে হয়ে যাওয়াকে রাখেন এইমাত্র বলা রহমতের মুখোমুখি, যে রহমতে মরা মাটি আবার জীবন পেয়েছিল। তিনি বলেন, নষ্ট ফসল দেখামাত্র তারা আগের সব নিয়ামত ভুলে যাবে আর সোজা কুফরিতে ঝাঁপিয়ে পড়বে। দোষটা এই নয় যে হারানো ফসলের জন্য তারা কষ্ট পায়। কষ্ট পাওয়া তো মানুষের স্বভাব। দোষটা হলো, একটিমাত্র ধাক্কায় রহমতের গোটা হিসাব মুছে যায়, যেন যে বৃষ্টি তাদের মুখে খাবার তুলে দিয়েছিল, তা কখনো পাঠানোই হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Wind, What Yellows",
          "bn": "কোন বাতাস, কী হলদে"
        },
        "p": [
          {
            "en": "The commentators differ over what kind of wind this is, and the difference is worth naming. Ibn Kathir describes a dry wind that strikes the crop after it has grown, matured and stood firm on its stalks. Al-Baghawi calls it a cold, harmful wind that spoils the standing grain. At-Tabari and al-Muyassar read it simply as a corrupting wind. As-Sa'di widens it to any wind that harms, destroys or merely diminishes the growth. Whether cold or scorching, its work is the same: it turns a field of mercy into a field of loss.",
            "bn": "এটা কোন ধরনের বাতাস, তা নিয়ে তাফসীরকারদের মত আলাদা, আর সেই মতভেদটা জেনে রাখার মতো। ইবন কাসীর বলেন, এ এক শুকনো বাতাস, যা আঘাত হানে ফসল বেড়ে উঠে, পেকে, কাণ্ডের উপর শক্ত হয়ে দাঁড়ানোর পর। বাগভী বলেন, এ ঠান্ডা, ক্ষতিকর বাতাস, যা খেতে দাঁড়িয়ে থাকা ফসল নষ্ট করে দেয়। তাবারী ও মুয়াসসারের কাছে এটা সোজা কথায় নষ্ট করে দেওয়া বাতাস। সাদী একে আরও বড় করে দেখেন: যে বাতাস ক্ষতি করে, ধ্বংস করে, কিংবা শুধু ফসলের বাড় কমিয়ে দেয়, সবই এর মধ্যে পড়ে। ঠান্ডা হোক বা ঝলসানো গরম, কাজ একটাই: রহমতের খেতকে সে লোকসানের খেত বানিয়ে দেয়।"
          },
          {
            "en": "The next dispute is over what exactly turns yellow — the word says they saw it yellowed, but it does not spell out the it. Al-Qurtubi records the options. Some said they saw the cloud; Ibn Abbas said it is the crop, the visible trace of the rain. Al-Qurtubi then reads each sign the same way: a crop yellowing after its green points to its drying out, a cloud yellowing points to its holding no rain, and the wind itself points to its failing to pollinate. Every reading lands on the same message of withdrawal.",
            "bn": "পরের মতভেদ: ঠিক কী হলদে হয়? আয়াতের শব্দ বলছে, তারা সেটিকে হলদে দেখল, কিন্তু 'সেটি' কী, তা খুলে বলে না। কুরতুবী মতগুলো তুলে ধরেন। কেউ বলেছেন, তারা মেঘ দেখল; ইবন আব্বাস বলেছেন, এ হলো ফসল, বৃষ্টির চোখে দেখা চিহ্ন। তারপর কুরতুবী প্রতিটি নিদর্শন একইভাবে পড়েন। সবুজের পর ফসল হলদে হওয়া মানে তা শুকিয়ে যাচ্ছে। মেঘ হলদে হওয়া মানে তাতে বৃষ্টি নেই। আর বাতাসের বেলায় এর মানে, তা আর পরাগ বয়ে নেবে না। যে পাঠই ধরুন, বার্তা একই: রহমত গুটিয়ে নেওয়া হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Word That Means Both",
          "bn": "যে শব্দে দুই অর্থ"
        },
        "p": [
          {
            "en": "That last word, yakfurūn, carries two senses at once, and the commentators keep both. Al-Muyassar spells them side by side: after seeing the ruined crop they would remain disbelieving in Allah and denying His blessings. At-Tabari takes the first of these plainly — they would disbelieve in their Lord. On this reading the yellowing wind does not merely sour a mood; it exposes a rejection of God that the good season had kept hidden.",
            "bn": "ওই শেষ শব্দটা, 'ইয়াকফুরূন', একসঙ্গে দুটি অর্থ বহন করে, আর তাফসীরকারেরা দুটোই ধরে রাখেন। মুয়াসসার দুটিকে পাশাপাশি খুলে বলেন: নষ্ট ফসল দেখার পর তারা আল্লাহর সঙ্গে কুফরিতে থেকে যাবে আর তাঁর নিয়ামত অস্বীকার করবে। তাবারী এর প্রথমটি সোজাসুজি নেন, তারা তাদের রবের সঙ্গে কুফরি করবে। এই পাঠে হলদে বাতাস শুধু মন তেতো করে দেয় না। আল্লাহকে অস্বীকারের যে মনোভাব সুদিনে ঢাকা পড়ে ছিল, সেটাই সে ফাঁস করে দেয়।"
          },
          {
            "en": "The second sense is kufr of blessing — ingratitude. Ibn Kathir glosses yakfurūn as denying the blessings that came to them before, and al-Baghawi says the same: they would deny the earlier favour. Held together, the two readings describe one slide: the ingratitude that forgets the gift shades into the unbelief that forgets the Giver. The Arabic does not force a choice, and neither should the reader; the verse lets the small forgetting and the large one stand as versions of the same turning away.",
            "bn": "দ্বিতীয় অর্থটি হলো নিয়ামতের কুফর, অর্থাৎ অকৃতজ্ঞতা। ইবন কাসীর 'ইয়াকফুরূন'-এর ব্যাখ্যায় বলেন, আগে তাদের কাছে আসা নিয়ামতগুলো অস্বীকার করা, আর বাগভীও একই কথা বলেন: তারা আগের অনুগ্রহ অস্বীকার করবে। দুটি পাঠ একসঙ্গে ধরলে একটি পিছলে পড়ার ছবি ফোটে। যে অকৃতজ্ঞতা দানকে ভুলে যায়, তা গড়িয়ে যায় সেই অবিশ্বাসে যা দাতাকে ভুলে যায়। আরবি কোনো একটি পাঠ বেছে নিতে বাধ্য করে না, পাঠকেরও করা উচিত নয়। ছোট ভুলে যাওয়া আর বড় ভুলে যাওয়া, দুইকেই আয়াত একই মুখ ফেরানোর দুই রূপ হিসেবে দাঁড় করায়।"
          }
        ]
      },
      {
        "h": {
          "en": "They Would Keep On",
          "bn": "তারা লেগেই থাকবে"
        },
        "p": [
          {
            "en": "The phrase la-ẓallū min baʿdihi says more than that they would be ungrateful; it says how the ingratitude settles in. Al-Baghawi reads la-ẓallū as la-ṣārū, they would become — a change of state, not a flash of temper. Al-Qurtubi notes that the past-tense verb ẓallū stands here for the future, they would surely remain; the past is used, he says on the authority of al-Khalīl and others, because the sentence carries the force of a conditional, and a conditional looks forward. The grammar itself insists the turning is not momentary.",
            "bn": "'লাজাল্লূ মিন বাদিহি' কথাটা কেবল এটুকু বলে না যে তারা অকৃতজ্ঞ হবে; এটি বলে অকৃতজ্ঞতা কীভাবে থিতু হয়ে বসে। বাগভী 'লাজাল্লূ'-কে পড়েন 'লাসারূ' অর্থে, তারা হয়ে যাবে, অর্থাৎ অবস্থার বদল, মেজাজের ক্ষণিক ঝলক নয়। কুরতুবী বলেন, অতীত কালের ক্রিয়া 'জাল্লূ' এখানে ভবিষ্যতের কথা বলছে: তারা অবশ্যই লেগে থাকবে। খালীল ও অন্যদের বরাতে তিনি জানান, অতীত কাল এসেছে কারণ বাক্যটিতে শর্তের জোর আছে, আর শর্ত সব সময় সামনের দিকে তাকায়। ব্যাকরণ নিজেই বলে দিচ্ছে, এই মুখ ফেরানো ক্ষণিকের নয়।"
          },
          {
            "en": "The little phrase min baʿdihi — after that — pins the turning to a specific trigger. Al-Baghawi reads it as after the yellowing of the crop: the sight itself is the hinge. Al-Muyassar sharpens the staying power with a second verb, saying they would remain after seeing it disbelieving in Allah and denying His gifts. Ibn Kathir agrees that it is after this state that they deny what came before. So the picture is not a sigh and a recovery; it is a single glance at the blighted field, and then a denial that sets and holds.",
            "bn": "ছোট্ট কথাটা 'মিন বাদিহি', অর্থাৎ এরপর, মুখ ফেরানোকে একটা নির্দিষ্ট ঘটনার সঙ্গে বেঁধে দেয়। বাগভীর ব্যাখ্যায় এর মানে ফসল হলদে হওয়ার পর: ওই দৃশ্যটাই মোড় ঘোরায়। মুয়াসসার আরেকটি ক্রিয়া যোগ করে লেগে থাকার ভাবটা আরও স্পষ্ট করেন: তা দেখার পর তারা আল্লাহর সঙ্গে কুফরি আর তাঁর দান অস্বীকার করেই যেতে থাকবে। ইবন কাসীরও বলেন, এই অবস্থার পরেই তারা আগের নিয়ামত অস্বীকার করে। তাই ছবিটা দীর্ঘশ্বাস ফেলে আবার সামলে ওঠার নয়। নষ্ট খেতের দিকে একবার তাকানো, তারপর এমন অস্বীকার, যা জমে বসে যায়, আর নড়ে না।"
          },
          {
            "en": "As-Sa'di catches the other half of the motion — its speed. The ruined crop, he says, has tumbled toward total loss, and at that they rush headlong into kufr, forgetting the mercies behind them. Put the two observations together and the heart in this verse moves in one abrupt arc: a sudden onset at the first bad sign, and then a stubborn persistence in the denial. It is the opposite of a tested patience that waits to see what the loss will teach. It is a verdict passed on God in an afternoon.",
            "bn": "এই মুখ ফেরানোর বাকি অর্ধেকটা ধরেন সাদী: তার গতি। তিনি বলেন, নষ্ট ফসল পুরো ধ্বংসের দিকে গড়িয়ে গেছে, আর তা দেখেই তারা পেছনের সব রহমত ভুলে হুড়মুড় করে কুফরিতে ঝাঁপিয়ে পড়ে। দুটি কথা মিলিয়ে দেখলে এ আয়াতের অন্তরটি চলে এক ঝটকায়: প্রথম খারাপ লক্ষণেই হঠাৎ মুখ ফেরানো, তারপর অস্বীকারে জেদ ধরে থাকা। পরীক্ষায় পোড় খাওয়া ধৈর্য এর ঠিক উল্টো। সে ধৈর্য অপেক্ষা করে, ক্ষতিটা কী শিক্ষা দেয় তা দেখার জন্য। আর এ হলো এক বিকেলের মধ্যেই আল্লাহর বিরুদ্ধে রায় দিয়ে বসা।"
          }
        ]
      },
      {
        "h": {
          "en": "Joy That Does Not Hold",
          "bn": "যে আনন্দ টেকে না"
        },
        "p": [
          {
            "en": "Set this verse beside the rejoicing a few lines earlier and the point sharpens. Al-Baghawi reads the whole stretch as one picture of a conditional heart: these are people who rejoice when the land is fertile, but if a punishment were sent on their crop they would deny the favour that went before. Their faith rises with the green and falls with the yellow. It is pinned to the harvest, and a faith pinned to the harvest is at the mercy of the next wind.",
            "bn": "এই আয়াতটা কয়েক লাইন আগের আনন্দের পাশে রাখলে কথাটা আরও ধারালো হয়। বাগভী গোটা অংশটাকে পড়েন একটি শর্তসাপেক্ষ অন্তরের ছবি হিসেবে: এরা এমন মানুষ, জমি উর্বর হলে যারা আনন্দ করে, কিন্তু তাদের ফসলের উপর শাস্তি পাঠানো হলে আগের অনুগ্রহ তারা অস্বীকার করবে। সবুজের সঙ্গে তাদের ঈমান ওঠে, হলদের সঙ্গে নামে। এ ঈমান ফসলের সঙ্গে গাঁথা, আর ফসলের সঙ্গে গাঁথা ঈমান পরের বাতাসের দয়ার উপর ঝুলে থাকে।"
          },
          {
            "en": "At-Tabari puts the clock on it. The denial comes, he says, straight after their rejoicing and their joy in the rain — the same mouths that praised the downpour now reject the Lord who sent it. Weeks, perhaps, separate the gladness from the grumbling, but no change of heart justifies the reversal; only a change in the weather. That is the exact failure the verse exposes: gratitude that was never really for God, only for the good He happened to be giving at the time.",
            "bn": "সময়টাও তাবারী মেপে দেন। তিনি বলেন, অস্বীকার আসে বৃষ্টি পেয়ে তাদের আনন্দ আর খুশির ঠিক পরেই। যে মুখ ঝুম বৃষ্টির প্রশংসা করেছিল, সেই মুখই এখন বৃষ্টি যিনি পাঠিয়েছেন সেই রবকে অস্বীকার করছে। খুশি আর অভিযোগের মাঝে হয়তো কয়েক সপ্তাহের ফারাক। কিন্তু এই উল্টে যাওয়ার পক্ষে অন্তরে নতুন কোনো কারণ জন্মায়নি, বদলেছে শুধু আবহাওয়া। আয়াত ঠিক এই দোষটাই ফাঁস করে দেয়: সেই কৃতজ্ঞতা আসলে কখনো আল্লাহর জন্য ছিল না। ছিল শুধু সে সময় তিনি যে ভালোটা দিচ্ছিলেন, তার জন্য।"
          },
          {
            "en": "Ibn Kathir reaches for a sister verse to make the same point. In Sūrat al-Wāqiʿa, at 56:63, Allah points to the very seed a farmer sows and asks who makes it grow: were He to will, He could turn the standing crop to brittle debris and leave them exclaiming over the loss. Twice, then, the Qur'an uses the crop as a test of the heart — the field that is received as a gift when it thrives, and resented as a wrong when it fails.",
            "bn": "একই কথা বোঝাতে ইবন কাসীর কাছাকাছি অর্থের আরেকটি আয়াত টেনে আনেন। সূরা আল-ওয়াকিয়ার ৫৬:৬৩ আয়াতে আল্লাহ কৃষকের বোনা বীজের দিকেই ইশারা করে জিজ্ঞেস করেন, কে তা গজায়? তিনি চাইলে দাঁড়ানো ফসলকে ভঙ্গুর খড়কুটো বানিয়ে দিতে পারতেন, আর তারা লোকসানের আফসোসে হায় হায় করত। এভাবে দুই জায়গাতেই কুরআন ফসলকে অন্তরের পরীক্ষা বানায়। খেত যখন ফলে ভরে, মানুষ তাকে উপহার বলে গ্রহণ করে। আর যখন নষ্ট হয়, তখন তাকে নিজের প্রতি অন্যায় ভেবে মনে ক্ষোভ পোষে।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Affair Is Good",
          "bn": "সব অবস্থাতেই কল্যাণ"
        },
        "p": [
          {
            "en": "Set against this fickle heart, a sound hadith draws the believer the verse's people are not. Suhayb reported that the Messenger of Allah said: Strange are the ways of a believer, for there is good in every affair of his, and that belongs to no one but the believer: if good fortune reaches him he gives thanks, and that is good for him, and if hardship reaches him he bears it patiently, and that too is good for him. The report is in Sahih Muslim, sound by its compiler's standard.",
            "bn": "আয়াতের লোকেরা যা হতে পারেনি, এই চঞ্চল অন্তরের উল্টো দিকে সেই মুমিনের ছবি আঁকে একটি সহীহ হাদিস। সুহাইব (রাঃ) বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: মুমিনের ব্যাপারটা আশ্চর্য, তার প্রতিটি অবস্থাতেই কল্যাণ আছে, আর এটা একমাত্র মুমিন ছাড়া আর কারও নেই। তার কাছে সুখ পৌঁছলে সে শোকর করে, আর তা তার জন্য কল্যাণ; আর কষ্ট পৌঁছলে সে ধৈর্য ধরে, আর তাও তার জন্য কল্যাণ। বর্ণনাটি সহীহ মুসলিমে আছে, তার সংকলকের মানদণ্ডে সহীহ।"
          },
          {
            "en": "This hadith is a general word on the believer's temper, not a comment the collectors tied to this verse; still, read beside it the two paint opposite hearts. The people of the verse found good in the rain and only evil in the drought; the believer, says the Prophet, finds good in both, thankfulness in the ease and patience in the loss. The yellowing wind does not create an ungrateful heart. It only reveals which kind of heart was already there, and the grateful one it leaves standing.",
            "bn": "হাদিসটি মুমিনের স্বভাব নিয়ে একটি সাধারণ কথা; সংকলকেরা একে এই আয়াতের সঙ্গে জুড়ে দেননি। তবু আয়াতের পাশে রাখলে দুটি বিপরীত অন্তরের ছবি ফুটে ওঠে। আয়াতের লোকেরা বৃষ্টিতে কল্যাণ দেখেছিল, আর খরায় দেখেছিল শুধু অকল্যাণ। নবী ﷺ বলছেন, মুমিন দুটোতেই কল্যাণ পায়: সচ্ছলতায় শোকর, আর ক্ষতিতে ধৈর্য। হলদে বাতাস অকৃতজ্ঞ অন্তর বানায় না। সে শুধু দেখিয়ে দেয়, সেখানে আগে থেকে কেমন অন্তর ছিল। আর কৃতজ্ঞ অন্তর সেই বাতাসেও দাঁড়িয়ে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Tendency, Not a Verdict",
          "bn": "স্বভাব, কোনো রায় নয়"
        },
        "p": [
          {
            "en": "A word of care is due here. The verse describes a human tendency; it does not hand down a verdict on any living person or community. It paints how an ungrateful heart behaves when the harvest fails, and it licenses nothing against anyone — no group may be branded with it, no neighbour measured by it. The Qur'an is holding up a pattern of the soul, not issuing a charge for the reader to carry out against others.",
            "bn": "এখানে একটু সাবধান করে দেওয়া দরকার। আয়াত মানুষের একটা স্বভাবের কথা বলছে; জীবিত কোনো মানুষ বা সম্প্রদায়ের উপর রায় দিচ্ছে না। ফসল নষ্ট হলে অকৃতজ্ঞ অন্তর কেমন আচরণ করে, আয়াত সেই ছবি আঁকে। কারও বিরুদ্ধে কিছু করার অনুমতি এতে নেই। কোনো দলের গায়ে এই তকমা লাগানো যাবে না, কোনো প্রতিবেশীকে এ দিয়ে মাপা যাবে না। কুরআন এখানে মানুষের মনের একটা ধরন তুলে ধরছে, পাঠকের হাতে অন্যের বিরুদ্ধে চালানোর মতো কোনো অভিযোগ তুলে দিচ্ছে না।"
          },
          {
            "en": "Turned the right way, the verse is a mirror, not a window. The they who fall apart at the yellowing wind is the reader on a hard day, not some other people safely out there. The honest question it leaves is not whose gratitude failed, but whether mine would survive a lean season — whether, if what I lean on were pulled away this year, I would still know the Giver by name. That is the only use of the verse that does not turn it into the very ingratitude it warns against.",
            "bn": "ঠিকভাবে ধরলে আয়াতটি আয়না, জানালা নয়। হলদে বাতাসে যে 'তারা' ভেঙে পড়ে, তারা নিরাপদ দূরত্বের অন্য কোনো লোক নয়; তারা কঠিন দিনে পাঠক নিজেই। আয়াত যে সৎ প্রশ্নটা রেখে যায়, তা এই নয় যে কার কৃতজ্ঞতা ভেঙে পড়েছিল। প্রশ্নটা হলো, অভাবের মৌসুমে আমার কৃতজ্ঞতা টিকবে তো? যার উপর আমি ভর দিয়ে আছি, এ বছর তা কেড়ে নেওয়া হলে আমি কি তখনও দাতাকে নাম ধরে চিনব? আয়াতের এটাই একমাত্র ব্যবহার, যা একে সেই অকৃতজ্ঞতায় পরিণত করে না, যার বিরুদ্ধে আয়াত নিজেই সাবধান করছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Anchor Beyond the Weather",
          "bn": "আবহাওয়ার বাইরে নোঙর"
        },
        "p": [
          {
            "en": "If the verse diagnoses the illness, it also points to the cure by contrast. As-Sa'di located the danger precisely — forgetting the blessings already past and racing into denial — which means the remedy is to keep the past in view: to refuse to let the newest loss erase a long record of mercy. The practical step is small and plain. Count the standing blessings now, while the field is still green, so that the account is already written when the wind arrives.",
            "bn": "আয়াত যদি রোগটা ধরিয়ে দেয়, উল্টো দিক থেকে ওষুধটাও দেখিয়ে দেয়। বিপদটা ঠিক কোথায়, সাদী তা নিখুঁতভাবে দেখিয়েছিলেন: আগের নিয়ামত ভুলে গিয়ে অস্বীকারের দিকে ছুটে যাওয়া। তাহলে ওষুধ হলো অতীতকে চোখের সামনে রাখা, নতুন কোনো ক্ষতিকে রহমতের লম্বা হিসাব মুছে দিতে না দেওয়া। কাজটা ছোট আর সহজ। হাতে যে নিয়ামতগুলো আছে, সেগুলো এখনই গুনে রাখুন, খেত যখন এখনও সবুজ। যাতে বাতাস আসার আগেই হিসাবটা লেখা হয়ে থাকে।"
          },
          {
            "en": "Then, when the wind does come — and the verse quietly assumes it will — the thankfulness does not go yellow along with the crop. A heart anchored in the Lord of the rain, who is also the Lord of the dry wind, keeps its footing whichever season it stands in. That is the whole aim of this passage, set among the signs of mercy: not to secure better weather, but to grow a gratitude that no weather can reach, and a faith the next wind cannot turn.",
            "bn": "তারপর বাতাস যখন সত্যিই আসবে, আর আয়াত চুপচাপ ধরেই নিয়েছে যে আসবে, তখন ফসলের সঙ্গে কৃতজ্ঞতাও হলদে হয়ে যাবে না। যে অন্তর বৃষ্টির রবের কাছে নোঙর ফেলেছে, যিনি শুকনো বাতাসেরও রব, সে যে মৌসুমেই থাকুক, তার পা টলে না। রহমতের নিদর্শনগুলোর মাঝে রাখা এই অংশের পুরো লক্ষ্য এটাই: ভালো আবহাওয়ার নিশ্চয়তা পাওয়া নয়, বরং এমন কৃতজ্ঞতা গড়ে তোলা, যার নাগাল কোনো আবহাওয়া পায় না, আর এমন ঈমান, যা পরের বাতাসে উল্টে যায় না।"
          }
        ]
      }
    ]
  },
  "30:52": {
    "sections": [
      {
        "h": {
          "en": "After the Yellowed Fields",
          "bn": "হলুদ খেতের পরের কথা"
        },
        "p": [
          {
            "en": "Fa-innaka la tusmi'u al-mawta wa la tusmi'u as-summa ad-du'a'a idha wallaw mudbirin: so indeed, you cannot make the dead hear, nor make the deaf hear the call when they turn their backs, retreating. The opening fa, so, ties the verse to what came just before it. From 30:46 the surah has been speaking of winds that carry rain, of people who despair until it falls and then rejoice, and, in 30:51, of the same people turning thankless the moment a wind yellows their crops.",
            "bn": "ফা ইন্নাকা লা তুসমিউল মাওতা ওয়া লা তুসমিউস সুম্মাদ দুআআ ইযা ওয়াল্লাও মুদবিরীন: সুতরাং তুমি মৃতকে শোনাতে পারবে না, আর বধির যখন পিঠ ফিরিয়ে চলে যায়, তাকেও ডাক শোনাতে পারবে না। শুরুর ফা, অর্থাৎ সুতরাং, আয়াতটিকে ঠিক আগের কথার সঙ্গে বেঁধে দেয়। ৩০:৪৬ থেকে সূরাটি বলে আসছে বৃষ্টি বয়ে আনা বাতাসের কথা। বলছে সেই মানুষদের কথা, যারা বৃষ্টি নামার আগ পর্যন্ত হতাশ থাকে, আর নামলে খুশি হয়। তারপর ৩০:৫১ আয়াতে সেই মানুষেরাই এক দমকা হাওয়ায় ফসল হলুদ হতে দেখে অকৃতজ্ঞ হয়ে যায়।"
          },
          {
            "en": "As-Sa'di reads the link directly. He opens his comment with the people just described: these, he says, are people in whom no admonition and no warning does any good. Then he quotes the verse. Its words are almost those of 27:80, whose article already treats al-Baghawi's question about the turning back and the variant reading of the second clause, so they are not retold here. In ar-Rum the verse closes a passage about rain, revived earth and fickle thanks, and that setting gives it a weight of its own.",
            "bn": "সা'দী সংযোগটা সরাসরি ধরেন। তাঁর আলোচনা শুরু হয় সদ্য বর্ণিত লোকদের দিয়ে: এরা এমন মানুষ, যাদের কোনো উপদেশ বা ধমক কাজে আসে না। তারপর তিনি আয়াতটি উদ্ধৃত করেন। এর শব্দগুলো প্রায় হুবহু ২৭:৮০ আয়াতের। সেখানকার প্রবন্ধে পিঠ ফেরানোর প্রসঙ্গে বাগাভীর প্রশ্ন আর দ্বিতীয় বাক্যাংশের ভিন্ন কিরাআত নিয়ে আলোচনা আছে, তাই এখানে তা আর বলা হচ্ছে না। সূরা রূমে আয়াতটি এসেছে বৃষ্টি, জেগে ওঠা মাটি আর ক্ষণস্থায়ী কৃতজ্ঞতার এক আলোচনার শেষে। এই প্রেক্ষাপটই এখানে আয়াতটিকে আলাদা ভার দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Likeness, Not a Graveyard",
          "bn": "উপমা, কবরস্থান নয়"
        },
        "p": [
          {
            "en": "At-Tabari begins with the verb. La tusmi'u al-mawta, he says, means you do not give them a hearing by which they understand from you what you tell them. Then he names the device: this is a likeness, a mathal. Its sense is that you, Muhammad, cannot make these polytheists understand, for Allah has sealed their hearing and taken from them the understanding of the admonitions of His revelation recited to them, just as you cannot make the dead understand by giving them hearing.",
            "bn": "তাবারী শুরু করেন ক্রিয়াপদটি দিয়ে। লা তুসমিউল মাওতা মানে, তিনি বলেন, তুমি তাদের এমন শ্রবণশক্তি দিতে পার না, যা দিয়ে তারা তোমার কথা বুঝবে। তারপর তিনি কৌশলটির নাম বলেন: এটি একটি উপমা, মাসাল। এর মর্ম হলো, হে মুহাম্মাদ, এই মুশরিকদের তুমি বোঝাতে পারবে না। আল্লাহ তাদের শ্রবণে মোহর এঁটে দিয়েছেন, তাঁর নাযিল করা যে উপদেশ তাদের পড়ে শোনানো হয় তা বোঝার ক্ষমতা কেড়ে নিয়েছেন। মৃতকে কান দিয়ে বোঝানো যেমন তোমার সাধ্যে নেই, এদের বোঝানোও তেমনি নেই।"
          },
          {
            "en": "He treats the second clause the same way. As you cannot make the deaf, who have lost their hearing, hear the call when they turn away from you, so you cannot bring those whom Allah has deprived of understanding His Book to hear it and grasp it. He adds that the people of interpretation said the like, and cites Qatada: this is a likeness Allah struck for the disbeliever. As the dead man does not hear the call, so the disbeliever does not hear.",
            "bn": "দ্বিতীয় বাক্যাংশও তিনি একইভাবে ব্যাখ্যা করেন। যাদের শোনার শক্তি চলে গেছে, সেই বধিরেরা পিঠ ফিরিয়ে চলে গেলে তুমি যেমন তাদের ডাক শোনাতে পার না, তেমনি আল্লাহ যাদের তাঁর কিতাব বোঝার ক্ষমতা থেকে বঞ্চিত করেছেন, তাদেরও তা শোনার ও বোঝার তাওফীক দিতে পার না। তিনি জানান, তাফসীরকারেরা এমনটাই বলেছেন, আর কাতাদার কথা উদ্ধৃত করেন: এটি কাফিরের জন্য আল্লাহর দেওয়া এক উপমা। মৃত যেমন ডাক শোনে না, কাফিরও তেমনি শোনে না।"
          },
          {
            "en": "Qatada goes on to the second image. If a deaf man turned and walked away and you then called out to him, he would not hear. In the same way, he says, the disbeliever does not hear, and does not benefit from what he hears. That last clause carries the weight. Qatada does not say the sound fails to reach the man. He says that nothing in it reaches him in a way that helps.",
            "bn": "কাতাদা এরপর দ্বিতীয় ছবিটিতে যান। কোনো বধির যদি পিঠ ফিরিয়ে হাঁটা ধরে, আর তখন তুমি তাকে ডাকো, সে শুনবে না। কাফিরও ঠিক তেমনি, তিনি বলেন: সে শোনে না, আর যা শোনে তাতেও তার কোনো উপকার হয় না। আসল ভার শেষ কথাটিতেই। কাতাদা বলছেন না যে আওয়াজ লোকটির কানে পৌঁছায় না। তিনি বলছেন, আওয়াজের কিছুই তার কাছে এমনভাবে পৌঁছায় না, যাতে তার উপকার হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Minds That Died of Habit",
          "bn": "অভ্যাসে মরে যাওয়া বুদ্ধি"
        },
        "p": [
          {
            "en": "Al-Qurtubi puts the cause in a single sentence. The proofs had been made clear, he writes, addressing the Prophet ﷺ; but because they were attached to imitating their forefathers in disbelief, their minds died and their inner sight was blinded, so it was not possible for you to make them hear or to guide them. The death he describes is not of the body. It is what happens to a mind that has handed its judgement to inherited custom and stopped weighing what it hears.",
            "bn": "কুরতুবী কারণটা বলেন এক বাক্যে। নবী ﷺ-কে সম্বোধন করে তিনি লেখেন, প্রমাণগুলো তো স্পষ্ট করে দেওয়া হয়েছিল। কিন্তু কুফরিতে বাপ-দাদার অন্ধ অনুকরণে তারা এত অভ্যস্ত ছিল যে তাদের বুদ্ধি মরে গিয়েছিল, অন্তরের দৃষ্টি অন্ধ হয়ে গিয়েছিল। তাই তাদের শোনানো বা পথ দেখানো তোমার পক্ষে সম্ভব হয়নি। তিনি যে মৃত্যুর কথা বলেন, তা শরীরের নয়। এ সেই বুদ্ধির দশা, যা নিজের বিচার উত্তরাধিকারে পাওয়া রীতির হাতে তুলে দিয়েছে, আর যা শোনে তা যাচাই করা ছেড়ে দিয়েছে।"
          },
          {
            "en": "He closes with one short line: this is a reply to a group of theologians, and he says no more about them here. The Muyassar names two causes in one breath. You cannot make hear, it says, one whose heart has died, or one who has stopped his ear against hearing the truth. The first is a condition; the second is an act. Both end in the same silence, and the Muyassar places them side by side without ranking them.",
            "bn": "শেষে তিনি ছোট্ট একটি লাইন জুড়ে দেন: এতে একদল কালামবিদের জবাব রয়েছে। এখানে তাদের নিয়ে তিনি আর কিছু বলেন না। মুয়াসসার এক নিঃশ্বাসে দুটি কারণের নাম নেয়। যার অন্তর মরে গেছে, অথবা সত্য শোনা থেকে যে নিজের কান বন্ধ করে রেখেছে, তাকে তুমি শোনাতে পারবে না। প্রথমটি একটি দশা, দ্বিতীয়টি একটি কাজ। দুটোরই শেষ একই নীরবতায়। মুয়াসসার দুটোকে পাশাপাশি রাখে, কোনোটাকে আগে-পিছে করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Walking Off Makes It Worse",
          "bn": "চলে গেলে আরও দূরে"
        },
        "p": [
          {
            "en": "Then the condition: idha wallaw mudbirin, when they turn their backs, retreating. As-Sa'di reads it as a step further. You cannot make the dead hear, nor the deaf hear the call, and all the more so when they turn away. His reason is a comparison of obstacles. Barriers against submitting and against beneficial hearing have gathered in these people, he says, just as the barriers named in the verse gather against hearing a sound with the ear.",
            "bn": "তারপর শর্তটি: ইযা ওয়াল্লাও মুদবিরীন, যখন তারা পিঠ ফিরিয়ে চলে যায়। সা'দী একে দেখেন আরও এক ধাপ হিসেবে। তুমি মৃতকে শোনাতে পার না, বধিরকে ডাক শোনাতে পার না, আর তারা মুখ ফিরিয়ে চলে গেলে তো আরও পার না। তাঁর যুক্তি বাধাগুলোর তুলনা। আনুগত্য আর উপকারী শ্রবণের পথে এই লোকদের মধ্যে অনেক বাধা জমে গেছে, তিনি বলেন, ঠিক যেমন আয়াতে বলা বাধাগুলো কানে আওয়াজ শোনার পথে জমে থাকে।"
          },
          {
            "en": "The Muyassar takes the same step with a question. They are like the deaf and the dead, it says: they do not hear and do not perceive even when they are present, so how could they when they are absent from you, turning away? The picture has two distances in it. A deaf man in the room still misses the words. A deaf man walking out of it is beyond even a gesture. The turning, in the verse, is something the listener does.",
            "bn": "মুয়াসসার একই ধাপটি তোলে একটি প্রশ্ন দিয়ে। তারা বধির আর মৃতের মতো: সামনে উপস্থিত থেকেও শোনে না, টেরও পায় না। তাহলে মুখ ফিরিয়ে তোমার কাছ থেকে দূরে চলে গেলে কীভাবে শুনবে? ছবিটিতে দুটি দূরত্ব আছে। ঘরের ভেতরে বসা বধিরও কথাগুলো ধরতে পারে না। আর যে বধির ঘর ছেড়ে বেরিয়ে যাচ্ছে, তার কাছে ইশারাও পৌঁছায় না। আয়াতে এই মুখ ফেরানো কাজটা শ্রোতার নিজের।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Word, Two Verses Apart",
          "bn": "দুই আয়াত আগের সেই শব্দ"
        },
        "p": [
          {
            "en": "Read the verse beside 30:50 and one word stands out. There Allah tells the reader to look at the traces of His mercy, how He gives life to the earth after its death, and adds: inna dhalika la-muhyi al-mawta, indeed, that same One will give life to the dead. Two verses later the same word returns: you cannot make al-mawta hear. The dead earth is revived by the rain Allah sends. The dead of this verse are revived by no one's voice.",
            "bn": "আয়াতটি ৩০:৫০-এর পাশে রেখে পড়লে একটি শব্দ চোখে পড়ে। সেখানে আল্লাহ পাঠককে বলেন তাঁর রহমতের চিহ্নগুলো দেখতে, কীভাবে তিনি মাটিকে তার মৃত্যুর পর জীবিত করেন। তারপর যোগ করেন: ইন্না যালিকা লামুহয়িল মাওতা, নিশ্চয় তিনিই মৃতদের জীবিত করবেন। দুই আয়াত পরে সেই শব্দই ফিরে আসে: তুমি আল-মাওতাকে শোনাতে পারবে না। মরা মাটি জেগে ওঠে আল্লাহর পাঠানো বৃষ্টিতে। আর এ আয়াতের মৃতেরা জেগে ওঠে না কারও কণ্ঠস্বরে।"
          },
          {
            "en": "Ibn Kathir draws the line between the two powers. As it is not in your power, he writes, to make the dead in their graves hear, or to make your words reach the deaf who do not hear and are turning away from you, so you cannot guide those who are blind to the truth and bring them back from their error. That belongs to Allah, for by His power He makes the dead hear the voices of the living if He wills, and guides whom He wills.",
            "bn": "দুই ক্ষমতার মাঝের রেখাটা ইবন কাসীর টেনে দেন। তিনি লেখেন, কবরে থাকা মৃতদের শোনানো তোমার সাধ্যে নেই। যে বধিরেরা শোনে না, তার উপর তোমার দিক থেকে মুখ ফিরিয়ে নিচ্ছে, তাদের কানে তোমার কথা পৌঁছে দেওয়াও তোমার সাধ্যে নেই। ঠিক তেমনি সত্যের ব্যাপারে যারা অন্ধ, তাদের পথ দেখানো আর পথভ্রষ্টতা থেকে ফিরিয়ে আনাও তোমার সাধ্যে নেই। এ কাজ আল্লাহর। তিনি চাইলে নিজ কুদরতে মৃতদের জীবিতদের আওয়াজ শোনান, আর যাকে চান পথ দেখান।"
          },
          {
            "en": "Commenting on the next verse, he sets the other side against it. Those who believe in Our signs are the submissive, who respond and obey, and they are the ones who listen to the truth and follow it. He cites 6:36: only those who hear will respond, while the dead, Allah will raise them. At-Tabari, on 30:53, calls theirs the hearing by which the hearer benefits. That verse adds the blind as a third likeness; the point here is only where hearing comes from.",
            "bn": "পরের আয়াতের আলোচনায় তিনি অপর পক্ষটি সামনে আনেন। যারা আমার আয়াতে ঈমান আনে, তারা বিনয়ী, সাড়া দেয়, আনুগত্য করে। তারাই সত্য মন দিয়ে শোনে আর মেনে চলে। তিনি উদ্ধৃত করেন ৬:৩৬: সাড়া দেয় কেবল তারাই, যারা শোনে, আর মৃতদের আল্লাহ পুনরুত্থিত করবেন। ৩০:৫৩ আয়াতের আলোচনায় তাবারী এদের শোনাকে বলেন সেই শোনা, যাতে শ্রোতার উপকার হয়। ওই আয়াত তৃতীয় উপমা হিসেবে অন্ধের কথা যোগ করে। এখানে কথা কেবল এটুকু: শোনার শক্তি আসে কোথা থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Companions, One Well",
          "bn": "এক কূপ, দুই সাহাবীর বর্ণনা"
        },
        "p": [
          {
            "en": "Under 30:53 Ibn Kathir turns to a dispute in which these words were cited. 'A'isha, he writes, used innaka la tusmi'u al-mawta to argue that 'Abdullah ibn 'Umar was mistaken in reporting that the Prophet ﷺ addressed the slain thrown into the well of Badr on the third day after the battle. The words she recited match 27:80 letter for letter; 30:52 adds the opening fa. The article on 27:80 gives Abu Talha's long account, so two shorter reports are given here instead.",
            "bn": "৩০:৫৩ আয়াতের আলোচনায় ইবন কাসীর এমন এক মতভেদের দিকে যান, যেখানে এই কথাগুলো দলিল হিসেবে এসেছিল। তিনি লেখেন, আব্দুল্লাহ ইবন উমর (রাঃ) বর্ণনা করেছিলেন, বদর যুদ্ধের তৃতীয় দিনে নবী ﷺ কূপে ফেলা নিহতদের সম্বোধন করেছিলেন। আয়েশা (রাঃ) ইন্নাকা লা তুসমিউল মাওতা দিয়ে যুক্তি দেন যে এ বর্ণনায় ইবন উমর (রাঃ)-র ভুল হয়েছে। তিনি যে শব্দগুলো পড়েছিলেন, তা হুবহু ২৭:৮০ আয়াতের, আর ৩০:৫২ শুরুতে একটি ফা যোগ করে। ২৭:৮০-এর প্রবন্ধে আবূ তালহা (রাঃ)-র দীর্ঘ বর্ণনা আছে, তাই এখানে অন্য দুটি ছোট বর্ণনা দেওয়া হলো।"
          },
          {
            "en": "Ibn 'Umar's report, in Sahih al-Bukhari (1370): \"The Prophet ﷺ looked at the people of the well and said, 'Have you found true what your Lord promised you?' Somebody said to him, 'You are addressing dead people.' He replied, 'You do not hear better than they, but they cannot reply.'\" 'A'isha's answer stands at 1371: \"The Prophet ﷺ said, 'They now realize that what I used to tell them was the truth.' And Allah has said, 'You cannot make the dead hear.'\"",
            "bn": "সহীহ বুখারীতে (১৩৭০) ইবন উমর (রাঃ)-র বর্ণনা: \"নবী ﷺ কূপের লোকদের দিকে তাকিয়ে বললেন, 'তোমাদের রব তোমাদের যে ওয়াদা দিয়েছিলেন, তোমরা কি তা সত্য পেয়েছ?' কেউ তাঁকে বলল, 'আপনি মৃতদের ডাকছেন।' তিনি বললেন, 'তোমরা তাদের চেয়ে বেশি শোনো না, কিন্তু তারা জবাব দিতে পারে না।'\" আয়েশা (রাঃ)-র জবাব আছে ১৩৭১ নম্বরে: \"নবী ﷺ বলেছিলেন, 'তারা এখন জানে, আমি তাদের যা বলতাম, তা-ই সত্য।' আর আল্লাহ বলেছেন, 'তুমি মৃতকে শোনাতে পারবে না।'\""
          },
          {
            "en": "In a third report, at 3978, 'A'isha recites this verse together with 35:22, you cannot make those in the graves hear, and says that what he said was that they now know. Qatada, as Ibn Kathir relays him, explains the hearing instead: Allah brought them back to life for him so that they heard his words, as rebuke and reproach. Ibn Kathir then gives his own judgement. The sound position among the scholars, he writes, is Ibn 'Umar's report, because many lines of evidence support it.",
            "bn": "তৃতীয় এক বর্ণনায়, ৩৯৭৮ নম্বরে, আয়েশা (রাঃ) এ আয়াতের সঙ্গে ৩৫:২২ আয়াতও পড়েন: কবরে যারা আছে, তুমি তাদের শোনাতে পার না। আর বলেন, নবী ﷺ বলেছিলেন, তারা এখন জানে। ইবন কাসীরের উদ্ধৃতিতে কাতাদা বরং শোনাটারই ব্যাখ্যা দেন: আল্লাহ তাঁর জন্য তাদের জীবিত করেছিলেন, যাতে তারা ভর্ৎসনা ও তিরস্কার হিসেবে তাঁর কথা শোনে। তারপর ইবন কাসীর নিজের মত জানান। তিনি লেখেন, আলেমদের কাছে সঠিক হলো ইবন উমর (রাঃ)-র বর্ণনা, কারণ বহু দিক থেকে এর পক্ষে সাক্ষ্য আছে।"
          },
          {
            "en": "Among that evidence he cites, through Ibn 'Abd al-Barr, a narration from Ibn 'Abbas raised to the Prophet ﷺ on greeting the grave of a brother one knew. It reaches us only as relayed by a later scholar, is not graded here, and is neither quoted nor built on. The Ma'arif al-Qur'an declines to settle the question under this verse. It refers the reader to its commentary on Surat an-Naml and to the author's book on the hearing of the people of the graves, Takmil al-Hubur bi-Sama' Ahl al-Qubur.",
            "bn": "সেই সাক্ষ্যের মধ্যে তিনি ইবন আবদিল বারের সূত্রে ইবন আব্বাস (রাঃ)-র একটি বর্ণনা আনেন, যা নবী ﷺ পর্যন্ত পৌঁছানো বলে বলা হয়। বিষয়: পরিচিত ভাইয়ের কবরে সালাম দেওয়া। বর্ণনাটি আমাদের কাছে এসেছে কেবল পরবর্তী এক আলেমের উদ্ধৃতিতে। এখানে এর কোনো মান যাচাই করা হয়নি, তাই এটি উদ্ধৃত করা হচ্ছে না, এর উপর কিছু দাঁড় করানোও হচ্ছে না। মাআরিফুল কুরআন এ আয়াতের অধীনে প্রশ্নটির মীমাংসায় যায় না। পাঠককে পাঠায় সূরা নামলের আলোচনায়, আর কবরবাসীদের শোনা নিয়ে লেখকের নিজের বই তাকমীলুল হুবূর বিসামাই আহলিল কুবূর-এর দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Greeting the People of Graves",
          "bn": "কবরবাসীদের সালাম দেওয়া"
        },
        "p": [
          {
            "en": "The printed text of Ibn Kathir goes on inside brackets, and that passage presses two further points. It is established, it says, that the dead man hears the beat of the sandals of those who leave him after the burial; and the Prophet ﷺ taught his community to greet the people of the graves as you would greet someone you are speaking to. The first is found in Sahih al-Bukhari (1338), in Anas's longer narration of the questioning in the grave, which begins as the companions walk away.",
            "bn": "ইবন কাসীরের মুদ্রিত পাঠ এরপর বন্ধনীর ভেতরে এগোয়, আর সেই অংশে আরও দুটি যুক্তি আসে। বলা হয়, এ কথা প্রমাণিত যে দাফনের পর লোকেরা ফিরে যাওয়ার সময় মৃত ব্যক্তি তাদের জুতার আওয়াজ শোনে। আর নবী ﷺ তাঁর উম্মতকে শিখিয়েছেন কবরবাসীদের এমনভাবে সালাম দিতে, যেভাবে সামনের কাউকে সম্বোধন করে সালাম দেওয়া হয়। প্রথম কথাটি আছে সহীহ বুখারীতে (১৩৩৮), কবরের প্রশ্নোত্তর নিয়ে আনাস (রাঃ)-র দীর্ঘ বর্ণনায়। বর্ণনাটি শুরু হয় সঙ্গীরা ফিরে যাওয়ার মুহূর্ত থেকে।"
          },
          {
            "en": "The second is in Sahih Muslim (975), from Buraida: the Messenger of Allah ﷺ used to teach them, when they went out to the graveyard, to say, in Zuhair's wording, \"Peace be upon you, the inhabitants of the city, among the believers and Muslims, and God willing we shall join you. I beg of Allah peace for us and for you.\" The bracketed passage then gathers dream accounts and sayings of later generations. Those are not hadith, and nothing here rests on them.",
            "bn": "দ্বিতীয়টি আছে সহীহ মুসলিমে (৯৭৫), বুরাইদা (রাঃ)-র সূত্রে। লোকেরা কবরস্থানে গেলে আল্লাহর রাসূল ﷺ তাদের শিখিয়ে দিতেন কী বলতে হবে। যুহাইরের বর্ণনার শব্দে: \"হে এই বসতির মুমিন ও মুসলিম বাসিন্দারা, তোমাদের উপর সালাম। আল্লাহ চাইলে আমরাও তোমাদের সঙ্গে মিলিত হব। আমি আল্লাহর কাছে আমাদের ও তোমাদের জন্য নিরাপত্তা চাই।\" বন্ধনীর অংশটি এরপর স্বপ্নের নানা বিবরণ আর পরবর্তী যুগের মানুষের কথা জড়ো করে। সেগুলো হাদীস নয়, আর এ লেখার কোনো কথা তার উপর দাঁড়িয়ে নেই।"
          },
          {
            "en": "So two readings stand side by side, each with a Companion's name on it. 'A'isha read the verse as ruling out the hearing and took the Prophet's ﷺ words at the well as knowing. Ibn 'Umar's report keeps them as hearing, Qatada explains it as a special reviving, and Ibn Kathir holds that reading the sounder. The commentaries quoted above, meanwhile, apply the verse itself to living people who would not listen. This article reports the dispute and does not decide it.",
            "bn": "তাই দুটি বোঝাপড়া পাশাপাশি দাঁড়িয়ে আছে, প্রত্যেকটির গায়ে একজন সাহাবীর নাম। আয়েশা (রাঃ) আয়াতটিকে শোনার বিপক্ষে নিয়েছেন, আর কূপের পাশে নবী ﷺ-এর কথাকে বুঝেছেন জানা অর্থে। ইবন উমর (রাঃ)-র বর্ণনায় কথাটি শোনা অর্থেই আছে। কাতাদা একে ব্যাখ্যা করেন বিশেষভাবে জীবিত করা হিসেবে, আর ইবন কাসীর এ মতকেই বেশি সঠিক মনে করেন। অন্যদিকে ওপরে উদ্ধৃত তাফসীরগুলো আয়াতটিকে প্রয়োগ করে জীবিত সেই মানুষদের উপর, যারা শুনতে চায়নি। এ লেখা মতভেদটি তুলে ধরে, মীমাংসা করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "No One Called Dead Today",
          "bn": "আজ কাউকে মৃত বলা নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: people who heard the Prophet ﷺ and turned their backs, whom at-Tabari names as the polytheists of his day. It licenses nothing against any living person or community, and gives no reader the right to call anyone dead or deaf, or to stop calling him. The Muyassar's own words point the other way: do not be anxious, it tells the Prophet ﷺ, and do not grieve that these polytheists did not believe in you.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, কেবল তা-ই বর্ণনা করে: সেই লোকেরা, যারা নবী ﷺ-এর কথা শুনেও পিঠ ফিরিয়ে নিয়েছিল। তাবারী তাদের চিহ্নিত করেন তাঁর সময়ের মুশরিক হিসেবে। জীবিত কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। কাউকে মৃত বা বধির বলার, কিংবা তাকে ডাকা বন্ধ করার অধিকার কোনো পাঠককে দেয় না। মুয়াসসারের নিজের কথাই উল্টো দিকে ইশারা করে। নবী ﷺ-কে সে বলে, এই মুশরিকরা আপনার উপর ঈমান আনেনি বলে অস্থির হবেন না, দুঃখও করবেন না।"
          },
          {
            "en": "That is the verse's gift to the caller. His task was to speak clearly, and the hearing was never his to give. For the listener it leaves a harder question. Two verses earlier the dead earth drank the rain and came alive. The man who rejoiced at the rain and turned thankless at a yellowed field had seen the same signs as anyone. What decided the matter was whether he faced the call or walked away from it, and the way back begins with turning round.",
            "bn": "আহ্বানকারীর জন্য এটাই আয়াতের উপহার। তাঁর কাজ ছিল স্পষ্ট করে বলা। শোনার শক্তি দেওয়া কখনোই তাঁর হাতে ছিল না। শ্রোতার জন্য আয়াতটি রেখে যায় আরও কঠিন এক প্রশ্ন। দুই আয়াত আগে মরা মাটি বৃষ্টি শুষে নিয়ে জেগে উঠেছিল। যে মানুষ বৃষ্টিতে খুশি হয়েছিল আর হলুদ খেত দেখে অকৃতজ্ঞ হয়ে গিয়েছিল, সে-ও তো সবার মতো একই নিদর্শন দেখেছিল। ফয়সালা হয়েছিল এতে যে সে ডাকের মুখোমুখি হলো, নাকি তা থেকে হেঁটে চলে গেল। ফেরার পথ শুরু হয় ঘুরে দাঁড়ানো থেকে।"
          }
        ]
      }
    ]
  },
  "30:53": {
    "sections": [
      {
        "h": {
          "en": "The Third Likeness",
          "bn": "তৃতীয় উপমা"
        },
        "p": [
          {
            "en": "Wa ma anta bi-hadi-l-'umyi 'an dalalatihim: and you cannot guide the blind away from their error. The verse before it told the Prophet ﷺ that he cannot make the dead hear, nor the deaf who turn their backs. This verse adds a third likeness, the blind, and then does something 30:52 did not do. It names someone who does hear. In tusmi'u illa man yu'minu bi-ayatina fa-hum muslimun: you make none hear except those who believe in Our signs, and so they submit.",
            "bn": "ওয়া মা আনতা বিহাদিল উমই আন দালালাতিহিম: আর তুমি অন্ধদের তাদের পথভ্রষ্টতা থেকে ফিরিয়ে আনতে পারো না। আগের আয়াত নবী ﷺ-কে জানিয়েছিল, মৃতকে তিনি শোনাতে পারবেন না, পিঠ ফিরিয়ে চলে যাওয়া বধিরকেও না। এ আয়াত যোগ করে তৃতীয় উপমা, অন্ধ। তারপর এমন কিছু বলে, যা ৩০:৫২ বলেনি: কে শোনে, তার পরিচয়। ইন তুসমিউ ইল্লা মাই ইউমিনু বিআয়াতিনা ফাহুম মুসলিমূন: তুমি শোনাতে পারো কেবল তাদের, যারা আমার নিদর্শনে ঈমান রাখে, ফলে তারা আত্মসমর্পণকারী।"
          },
          {
            "en": "Ibn Kathir's abridged English, covering the two verses together, joins the likenesses in a single sentence: just as the Prophet ﷺ cannot make the dead hear in their graves, or make his words reach the deaf, so too he cannot guide the blind to the truth. The dead, the deaf and the Companions' discussion of whether the dead hear are treated in the reflection on 30:52. What follows stays with what is new here. Of the verse's fourteen Arabic words, six are about the blind and eight about those who hear.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীরে দুই আয়াতের আলোচনা একসঙ্গে। সেখানে উপমাগুলো এক বাক্যে গাঁথা: নবী ﷺ যেমন কবরের মৃতকে শোনাতে পারেন না, বধিরের কাছে কথা পৌঁছাতে পারেন না, তেমনি অন্ধকেও সত্যের পথ দেখাতে পারেন না। মৃত ও বধিরের কথা, আর মৃতেরা শোনে কি না তা নিয়ে সাহাবীদের আলোচনা আছে ৩০:৫২ আয়াতের লেখায়। এখানে থাকছে এ আয়াতের নতুন কথাটুকু। আয়াতের চৌদ্দটি আরবি শব্দের ছয়টি অন্ধদের নিয়ে, আটটি যারা শোনে তাদের নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not in Your Hand",
          "bn": "তোমার হাতে নয়"
        },
        "p": [
          {
            "en": "At-Tabari unfolds the first clause as Allah's address to His Prophet ﷺ. You, Muhammad, do not set straight a person whom Allah has blinded to uprightness and to the high road of truth, and has not granted success in reaching right guidance, so as to turn him from the error he is in, and from riding the crooked roads, to the path of right conduct. Then he adds: that is not in your hand, nor is it up to you, and nobody is able to do it except Me, for I have power over everything.",
            "bn": "প্রথম অংশটি তাবারী খুলে বলেন নবী ﷺ-এর প্রতি আল্লাহর সম্বোধন হিসেবে। হে মুহাম্মাদ, আল্লাহ যাকে সোজা পথ আর সত্যের রাজপথ থেকে অন্ধ করে দিয়েছেন, সঠিক দিশা পাওয়ার তাওফীক যাকে দেননি, তুমি তাকে সোজা করে দিতে পারো না। সে যে ভুলে আছে, যে বাঁকা পথে চলছে, সেখান থেকে তাকে হেদায়েতের পথে ঘুরিয়ে আনা তোমার কাজ নয়। এরপর তিনি যোগ করেন: এটা তোমার হাতে নেই, তোমার উপর ছেড়েও দেওয়া হয়নি। আমি ছাড়া আর কেউ তা পারে না, কারণ সবকিছুর উপর ক্ষমতা আমারই।"
          },
          {
            "en": "As-Sa'di comes at the same clause from the other end. They are not guided, he writes, because they do not accept being made to see, on account of their blindness; there is no receptiveness to it in them. At-Tabari speaks of the success Allah did not grant, as-Sa'di of the readiness that is not there. Neither answers the other, and this reflection leaves the two side by side. What kind of guiding a prophet does do, showing the road and calling to it, is set out in the reflection on 28:56.",
            "bn": "একই অংশে সা'দী আসেন অন্য দিক থেকে। তিনি লেখেন, তারা পথ পায় না, কারণ নিজেদের অন্ধত্বের দরুন তারা দেখতে পাওয়াটাই গ্রহণ করে না। গ্রহণ করার যোগ্যতা তাদের ভেতরে নেই। তাবারী বলছেন সেই তাওফীকের কথা, যা আল্লাহ দেননি। সা'দী বলছেন সেই প্রস্তুতির কথা, যা তাদের মধ্যে অনুপস্থিত। কেউ কারও জবাব দিচ্ছেন না, এ লেখাও দুটি কথা পাশাপাশিই রাখছে। নবী যে পথ দেখান, অর্থাৎ রাস্তা চিনিয়ে দেওয়া আর সেদিকে ডাকা, তার কথা আছে ২৮:৫৬ আয়াতের লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Preposition Is 'An",
          "bn": "'আন' শব্দটি কেন"
        },
        "p": [
          {
            "en": "At-Tabari then stops at a small word. The verse says 'an dalalatihim, away from their error, where a listener might have expected min, from. He explains that the sentence carries the sense he has just described: you do not turn them away from it. The verb of guiding has been given the meaning of turning someone aside, and the preposition follows that meaning. In Arabic, he says, min would also have been correct, with the sense: you do not hold them back from their error.",
            "bn": "এরপর তাবারী থামেন ছোট্ট একটি শব্দে। আয়াতে আছে আন দালালাতিহিম, তাদের ভ্রষ্টতা থেকে সরিয়ে। শ্রোতা হয়তো এখানে মিন শব্দটি আশা করতেন, যার সাধারণ অর্থ 'থেকে'। তাঁর ব্যাখ্যা, বাক্যটি সেই অর্থই বহন করছে যা তিনি একটু আগে বলেছেন: তুমি তাদের ওখান থেকে ঘুরিয়ে দেওয়ার কেউ নও। পথ দেখানোর ভেতরে ঘুরিয়ে দেওয়ার অর্থ ঢুকেছে, আর অব্যয়টি এসেছে সেই অর্থ ধরে। তিনি বলেন, আরবি ভাষায় মিন হলেও ঠিক হতো। তখন অর্থ দাঁড়াত: তুমি তাদের ভ্রষ্টতা থেকে আটকে রাখার কেউ নও।"
          },
          {
            "en": "He is speaking there about how Arabic works, not reporting another reading of the verse. His point helps the picture. The people described are not standing at a fork, waiting for someone to tell them which way to go. They are already on a road, and at-Tabari has just called it crooked. To guide them would mean turning them round in the middle of it. That is why, in our reading, the verse speaks of their error as a place they would have to be brought away from, and why showing them a map does not do it.",
            "bn": "এখানে তিনি আরবি ভাষার নিয়মের কথা বলছেন, আয়াতের অন্য কোনো পাঠের কথা নয়। তবে তাঁর কথায় ছবিটা পরিষ্কার হয়। যাদের কথা বলা হচ্ছে, তারা কোনো মোড়ে দাঁড়িয়ে নেই যে কেউ এসে বলে দেবে কোন দিকে যেতে হবে। তারা পথে নেমে গেছে, আর সে পথকে তাবারী একটু আগেই বাঁকা বলেছেন। তাদের হেদায়েত মানে মাঝপথ থেকে ঘুরিয়ে আনা। আমাদের পাঠে তাই আয়াতটি তাদের ভ্রষ্টতাকে এমন এক জায়গা হিসেবে দেখায়, যেখান থেকে তাদের সরিয়ে আনতে হবে। শুধু মানচিত্র হাতে দিলে সে কাজ হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Letter Apart From an-Naml",
          "bn": "আন-নামলের সঙ্গে এক হরফের ফারাক"
        },
        "p": [
          {
            "en": "Surat an-Naml has the same sentence. Set 27:81 beside 30:53 and the words match from beginning to end; in the written text the difference is a single letter. There bi-hadi is written with its final ya, and here, al-Qurtubi notes, it comes without one. On 27:81 he says what reciters do with that when they stop on the word. All of them stop with the ya in an-Naml and without it in ar-Rum, following the written mushaf, except Ya'qub, who stops with the ya in both places.",
            "bn": "সূরা আন-নামলেও এই একই বাক্য আছে। ২৭:৮১ আর ৩০:৫৩ পাশাপাশি রাখলে শুরু থেকে শেষ পর্যন্ত শব্দগুলো মিলে যায়, লেখায় ফারাক কেবল একটি হরফের। ওখানে বিহাদী শব্দের শেষে ইয়া লেখা আছে। এখানে শব্দটি এসেছে ইয়া ছাড়া, কুরতুবী তা লক্ষ করেন। শব্দটিতে থামলে কারীরা কী করেন, তা তিনি বলেছেন ২৭:৮১ আয়াতে। মুসহাফের লেখা অনুসরণ করে সবাই আন-নামলে থামেন ইয়াসহ, আর আর-রূমে ইয়া ছাড়া। ব্যতিক্রম ইয়াকুব, তিনি দুই জায়গাতেই ইয়াসহ থামেন।"
          },
          {
            "en": "There is also a second reading, and al-Baghawi says it applies in both surahs. Hamza reads tahdi-l-'umya, with a verb: you do not guide the blind. The others read bi-hadi-l-'umyi, with a noun: you are not a guide of the blind. At-Tabari, on 27:81, gives the sense of the verb form as: you do not guide them, but Allah guides them if He wills. He judges the two close in meaning and both well known among the reciters of the great cities, so that whoever recites either is right.",
            "bn": "আরেকটি কিরাআতও আছে, আর বাগাভী বলেন তা দুই সূরাতেই প্রযোজ্য। হামযা পড়েন তাহদিল উমইয়া, ক্রিয়াপদ দিয়ে: তুমি অন্ধদের পথ দেখাও না। অন্যরা পড়েন বিহাদিল উমই, বিশেষ্য দিয়ে: তুমি অন্ধদের পথপ্রদর্শক নও। ২৭:৮১ আয়াতে তাবারী ক্রিয়াপদের পাঠটির অর্থ বলেন এভাবে: তুমি তাদের হেদায়েত দাও না, আল্লাহ চাইলে তিনিই দেন। তাঁর বিচারে দুটি পাঠ অর্থে কাছাকাছি, আর বড় বড় শহরের কারীদের মধ্যে দুটিই সুপরিচিত। যে যেটিই পড়ুক, সে ঠিক পড়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "People Who Could See Him",
          "bn": "যারা তাঁকে দেখতে পেত"
        },
        "p": [
          {
            "en": "Who are the blind? Al-Baghawi leaves 30:53 without comment, but on 27:81 he writes: you are not a guide for a person whom Allah has blinded to guidance, and whose heart He has blinded to faith. On 10:43, where the Prophet ﷺ is asked whether he could guide the blind, he says it in three words: He means blindness of the heart. That verse opens with people who look at the Prophet ﷺ, and al-Baghawi says they look with their outward eyes. The eyes work. The reflection on 22:46 follows this thought further.",
            "bn": "এই অন্ধ কারা? ৩০:৫৩ আয়াতে বাগাভী কোনো মন্তব্য করেননি। তবে ২৭:৮১ আয়াতে তিনি লেখেন, আল্লাহ যাকে হেদায়েত থেকে অন্ধ করেছেন, যার অন্তরকে ঈমান থেকে অন্ধ করেছেন, তুমি তার পথপ্রদর্শক নও। ১০:৪৩ আয়াতে নবী ﷺ-কে প্রশ্ন করা হয়, তিনি কি অন্ধদের পথ দেখাতে পারবেন? সেখানে বাগাভী তিনটি শব্দে বলে দেন, উদ্দেশ্য অন্তরের অন্ধত্ব। সে আয়াত শুরুই হয় এমন লোকদের দিয়ে, যারা নবী ﷺ-এর দিকে তাকিয়ে থাকে। বাগাভী বলেন, তারা তাকায় বাইরের চোখ দিয়ে। চোখ তাদের ঠিকই আছে। ২২:৪৬ আয়াতের লেখায় এ কথাটি আরও এগিয়েছে।"
          },
          {
            "en": "What were they looking at? At-Tabari, on 10:43, says they saw the signs and proofs of his prophethood. As-Sa'di draws a lesson from it: to look at the state of the Prophet ﷺ, his guidance, his character, his deeds and what he called to, is among the greatest proofs of his truthfulness, and is enough for a person of insight without any other. So the blindness in these verses is not a lack of light or of something to see. The clearest sight was in front of them, and it did them no good.",
            "bn": "তারা কী দেখছিল? ১০:৪৩ আয়াতে তাবারী বলেন, তারা দেখছিল তাঁর নবুয়তের নিদর্শন আর প্রমাণ। সা'দী সেখান থেকে একটি শিক্ষা নেন। নবী ﷺ-এর অবস্থা, তাঁর আদর্শ, চরিত্র, কাজ আর তিনি যেদিকে ডাকেন, সেদিকে তাকানো তাঁর সত্যতার সবচেয়ে বড় প্রমাণগুলোর একটি। অন্তর্দৃষ্টি যার আছে, তার জন্য এটুকুই যথেষ্ট, অন্য প্রমাণ লাগে না। তাহলে এসব আয়াতের অন্ধত্ব আলোর অভাব নয়, দেখার মতো কিছুর অভাবও নয়। সবচেয়ে স্পষ্ট দৃশ্যটি তাদের সামনেই ছিল, অথচ তাতে তাদের কোনো উপকার হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Blind Man's Call to Prayer",
          "bn": "এক অন্ধ সাহাবীর আযান"
        },
        "p": [
          {
            "en": "So the verse says nothing about people who live without eyesight, and it should never be read in their hearing as if it did. Ibn Kathir brings the Badr report here, but for the words about the dead; no commentary read here attaches a hadith to the words about the blind. A general narration, not tied to the verse, shows how little the eyes decide. 'A'isha (RA) says in Sahih Muslim (381): \"Ibn Umm Maktum used to pronounce Adhan at the behest of the Messenger of Allah ﷺ (despite the fact) that he was blind.\" The bracketed words are the translator's; the Arabic says simply, and he was blind.",
            "bn": "কাজেই যাঁরা দৃষ্টিশক্তি ছাড়া জীবন কাটান, আয়াতটি তাঁদের নিয়ে কিছুই বলছে না। তাঁদের সামনে এমনভাবে এটি পড়াও উচিত নয়, যেন কথাটা তাঁদের। ইবন কাসীর এখানে বদরের বর্ণনাটি আনেন ঠিকই, তবে তা মৃতদের নিয়ে বলা কথাটির সূত্রে। অন্ধদের নিয়ে বলা কথার সঙ্গে এখানে দেখা কোনো তাফসীরই হাদীস যুক্ত করেনি। আয়াতের সঙ্গে সম্পর্ক নেই, এমন একটি সাধারণ বর্ণনা দেখিয়ে দেয় চোখ কত কম জিনিসের ফয়সালা করে। সহীহ মুসলিমে (৩৮১) আয়েশা (রাঃ) বলেন: \"ইবন উম্মে মাকতুম রাসূলুল্লাহ ﷺ-এর নির্দেশে আযান দিতেন, আর তিনি ছিলেন অন্ধ।\" ছাপা ইংরেজি অনুবাদে বন্ধনীর ভেতরে 'তা সত্ত্বেও' ধরনের কথা আছে, সেটি অনুবাদকের। আরবিতে শুধু আছে, আর তিনি ছিলেন অন্ধ।"
          },
          {
            "en": "Put that beside the verse. There were people in Makka with sound eyes and ears who looked at the Prophet ﷺ and listened to him, and nothing reached their hearts. And there was Ibn Umm Maktum (RA), who could not see the sky lighten, and whose voice told a whole town that it was time to stand before Allah. The comparison is ours, not a commentator's. The reflection on 80:10 tells how someone would let him know that dawn had come. Losing one's sight closes nothing between a person and Allah.",
            "bn": "এবার বর্ণনাটি আয়াতের পাশে রাখুন। মক্কায় এমন লোক ছিল, যাদের চোখ-কান দুটোই ভালো। তারা নবী ﷺ-কে দেখত, তাঁর কথা শুনত, অথচ অন্তরে কিছুই পৌঁছাত না। আবার ছিলেন ইবন উম্মে মাকতুম (রাঃ), যিনি আকাশ ফর্সা হতে দেখতে পেতেন না, কিন্তু তাঁর কণ্ঠেই গোটা শহর জানত আল্লাহর সামনে দাঁড়ানোর সময় হয়েছে। এ তুলনা আমাদের, কোনো তাফসীরকারের নয়। ভোর হলে কেউ একজন তাঁকে জানিয়ে দিত, সে কথা আছে ৮০:১০ আয়াতের লেখায়। চোখের আলো হারালে বান্দা আর আল্লাহর মাঝখানে কোনো দরজা বন্ধ হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "From the Ear to the Limits",
          "bn": "কান থেকে আমল পর্যন্ত"
        },
        "p": [
          {
            "en": "In tusmi'u illa man yu'minu bi-ayatina: you make none hear except those who believe in Our signs. Yet those who refused had heard the words too. Ma'arif al-Qur'an, on 27:81, takes this as proof that sound is not the subject: the disbelievers listened and even answered in order to reject, so if plain hearing were meant, the statement would contradict what everyone could observe. What is meant, it says, is hearing that benefits. The Muyassar puts that into its gloss here: you do not give a hearing of benefit except to those who believe.",
            "bn": "ইন তুসমিউ ইল্লা মাই ইউমিনু বিআয়াতিনা: তুমি শোনাতে পারো কেবল তাদের, যারা আমার নিদর্শনে ঈমান রাখে। অথচ যারা প্রত্যাখ্যান করেছিল, কথা তো তারাও শুনেছিল। ২৭:৮১ আয়াতে মাআরিফুল কুরআন এ থেকেই প্রমাণ নেয় যে আওয়াজ শোনা এখানে আলোচ্য নয়। কাফিররা শুনেছে, এমনকি প্রত্যাখ্যান করতে গিয়ে জবাবও দিয়েছে। কেবল শোনাই উদ্দেশ্য হলে কথাটা সবার চোখে দেখা বাস্তবের উল্টো হতো। মাআরিফ বলে, উদ্দেশ্য সেই শোনা, যা উপকারে আসে। মুয়াসসারও এ আয়াতের ব্যাখ্যায় কথাটা বসিয়ে দেয়: উপকারের শোনা তুমি শোনাতে পারো কেবল তাদের, যারা ঈমান রাখে।"
          },
          {
            "en": "At-Tabari describes that hearing from the inside. You do not give the hearing by which a hearer benefits, so that he grasps it, except to a person who believes in Our signs. The reason is what such a person does next. When he hears the Book of Allah he ponders it, understands it, grasps it with his mind, acts on what is in it, and stops at the limits Allah has set in it. He, at-Tabari concludes, is the hearer whose hearing benefits. His list starts at the ear and finishes with a person standing still at a boundary.",
            "bn": "সেই শোনাকে তাবারী ভেতর থেকে দেখান। যে শোনায় শ্রোতার উপকার হয়, যা সে বুঝে নেয়, তা তুমি শোনাতে পারো কেবল তাকে, যে আমার নিদর্শনে ঈমান রাখে। কারণটা লুকিয়ে আছে শোনার পরে সে কী করে, তার মধ্যে। আল্লাহর কিতাব শুনলে সে তা নিয়ে ভাবে, অর্থ বোঝে, বুদ্ধি দিয়ে ধরে, তাতে যা আছে সেই অনুযায়ী আমল করে, আর আল্লাহ যে সীমা বেঁধে দিয়েছেন সেখানে এসে থেমে যায়। তাবারীর শেষ কথা, উপকারের শোনা সে-ই শোনে। তাঁর তালিকা শুরু হয় কান দিয়ে, আর শেষ হয় সীমারেখায় থেমে দাঁড়ানো এক মানুষকে দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Strong Caller Within",
          "bn": "ভেতরের জোরালো আহ্বায়ক"
        },
        "p": [
          {
            "en": "A reader may ask how this works in order. People come to believe by hearing, so how can it be that only those who believe are made to hear? The question is ours, and the commentators do not put it in those words, but what they say bears on it. As-Sa'di says these people have with them the strong caller to accepting advice and admonition, and he says what that caller is: their readiness to believe in each of Allah's signs, and their readiness to carry out what they are able to of His commands and prohibitions.",
            "bn": "পাঠকের মনে প্রশ্ন জাগতে পারে, কোনটা আগে? মানুষ তো শুনেই ঈমান আনে। তাহলে কেবল ঈমানদারকেই শোনানো যায়, এ কেমন কথা? প্রশ্নটি আমাদের। তাফসীরকারেরা এভাবে তোলেননি, তবে তাঁদের কথায় এর উপর আলো পড়ে। সা'দী বলেন, নসিহত আর উপদেশ কবুল করার এক জোরালো আহ্বায়ক এই মানুষদের সঙ্গেই থাকে। সেই আহ্বায়ক কী, তা-ও তিনি বলেন: আল্লাহর প্রতিটি আয়াতে ঈমান আনার প্রস্তুতি, আর তাঁর আদেশ-নিষেধের যতটুকু সাধ্যে কুলায়, ততটুকু পালন করার প্রস্তুতি।"
          },
          {
            "en": "Al-Qurtubi adds something prior to that readiness. You make none hear the admonitions of Allah, he writes, except the believers, who lend their ears to the proofs of His oneness, and for whom guidance was created. On 27:81 he relays a gloss from Ibn 'Abbas (RA), without giving a chain: except those whom I created for happiness. So as-Sa'di names what the hearer brings, and al-Qurtubi also names what Allah gave. Both are said about this same clause, and how the two meet in a heart is not something the verse explains here.",
            "bn": "কুরতুবী যোগ করেন এমন কিছু, যা সেই প্রস্তুতিরও আগের। তিনি লেখেন, আল্লাহর উপদেশ তুমি শোনাতে পারো কেবল মুমিনদের, যারা তাওহীদের প্রমাণের দিকে কান পাতে, আর যাদের জন্য হেদায়েত সৃষ্টি করা হয়েছে। ২৭:৮১ আয়াতে তিনি ইবন আব্বাস (রাঃ) থেকে একটি ব্যাখ্যা আনেন, সনদ উল্লেখ না করে: কেবল সে, যাকে আমি সৌভাগ্যের জন্য সৃষ্টি করেছি। সা'দী তাহলে বলছেন শ্রোতা কী নিয়ে আসে, আর কুরতুবী সেই সঙ্গে বলছেন আল্লাহ কী দিয়েছেন। দুটি কথাই এসেছে এই বাক্যের ব্যাখ্যায়। অন্তরে দুটি কীভাবে মেলে, আয়াত এখানে তা খুলে বলে না।"
          },
          {
            "en": "The verse ends with what such hearing turns into: fa-hum muslimun, and so they submit. At-Tabari: they are humble before Allah in obeying Him, lowly before the admonitions of His Book. Ibn Kathir uses three words, humble, responding, obeying, and adds that these are the ones who listen to the truth and follow it. The sentence began with one person, man yu'minu, whoever believes, and it closes in the plural, they. Each one hears alone, and they end up standing together.",
            "bn": "এমন শোনা শেষে কী হয়ে দাঁড়ায়, আয়াত শেষ হয় তা দিয়ে: ফাহুম মুসলিমূন, ফলে তারা আত্মসমর্পণকারী। তাবারী বলেন, তারা আনুগত্য করে আল্লাহর সামনে বিনীত হয়, তাঁর কিতাবের উপদেশের সামনে নত হয়। ইবন কাসীর তিনটি শব্দ ব্যবহার করেন: বিনীত, সাড়া দেয়, মেনে চলে। তিনি যোগ করেন, এরাই সত্য শোনে আর তার অনুসরণ করে। বাক্যটি শুরু হয়েছিল একজনকে দিয়ে, মাই ইউমিনু, যে ঈমান রাখে। শেষ হলো বহুবচনে, তারা। শোনে প্রত্যেকে একা একা, আর শেষে দাঁড়ায় সবাই একসঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Heart Diagnosed From Outside",
          "bn": "বাইরে থেকে কারও অন্তরের রায় নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: people who were shown the truth by the Prophet ﷺ himself and would not take it. It licenses nothing against any living person or community. Nobody may point at a named man or woman and call them blind of heart, or stop speaking kindly to them on the strength of this verse. At-Tabari places the power to turn a heart with Allah alone, and a person who seems far off today may be the one who hears tomorrow.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যাদের বর্ণনা দেয়, কেবল তাদেরই বর্ণনা দেয়: স্বয়ং নবী ﷺ যাদের সত্য দেখিয়েছিলেন, অথচ তারা নেয়নি। জীবিত কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। কোনো নির্দিষ্ট নারী বা পুরুষের দিকে আঙুল তুলে তাকে অন্তরের অন্ধ বলার অধিকার কারও নেই। এ আয়াতের দোহাই দিয়ে তার সঙ্গে নরম সুরে কথা বলা ছেড়ে দেওয়ারও অধিকার নেই। তাবারীর কথায় অন্তর ঘোরানোর ক্ষমতা একমাত্র আল্লাহর। আজ যাকে অনেক দূরের মনে হয়, কাল হয়তো সে-ই শুনবে।"
          },
          {
            "en": "For the Prophet ﷺ the words are a comfort. At-Tabari says so of the twin verse, 10:43: it is a consolation from Allah to His Prophet over those of his people who turned away and denied him. Parents, teachers and friends can take a share of it, in our reading. If the best of guides was told that turning hearts was not his work, it is not ours either. What remains ours is to show the road clearly and gently, to pray, and to come to Allah's words ourselves as people who mean to obey them.",
            "bn": "নবী ﷺ-এর জন্য এ কথা সান্ত্বনা। এর জোড়া আয়াত ১০:৪৩ নিয়ে তাবারী তা-ই বলেন: তাঁর জাতির যারা মুখ ফিরিয়ে নিয়েছিল আর তাঁকে মিথ্যাবাদী বলেছিল, তাদের ব্যাপারে এটি আল্লাহর পক্ষ থেকে তাঁর নবীর জন্য সান্ত্বনা। আমাদের পাঠে মা-বাবা, শিক্ষক, বন্ধুরাও এর একটু ভাগ নিতে পারেন। সবচেয়ে উত্তম পথপ্রদর্শককেই যখন বলা হলো অন্তর ঘোরানো তাঁর কাজ নয়, তখন তা আমাদেরও কাজ নয়। আমাদের কাজ পথটা স্পষ্ট করে, কোমলভাবে দেখানো, দোয়া করা, আর আল্লাহর কথার কাছে নিজেরা আসা মানার নিয়ত নিয়ে।"
          }
        ]
      }
    ]
  },
  "30:54": {
    "sections": [
      {
        "h": {
          "en": "A Proof Within Oneself",
          "bn": "নিজের ভেতরেই প্রমাণ"
        },
        "p": [
          {
            "en": "The verses before it move from rain that revives dead earth to people who cannot be made to hear. 30:53 closes that run: you will only make hear those who believe in Our verses, so they are Muslims. Then the surah turns from the sky to the listener's own body: Allahu alladhi khalaqakum min da'fin, it is Allah who created you from weakness. Al-Qurtubi calls this another proof of His power, set this time in man's own self, so that he may take heed.",
            "bn": "এর আগের আয়াতগুলো বৃষ্টি দিয়ে মৃত ভূমিকে জীবিত করার কথা বলে, তারপর আসে এমন লোকদের কথা, যাদের শোনানো যায় না। ৩০:৫৩ সেই ধারাটা শেষ করে এভাবে: তুমি কেবল তাদেরকেই শোনাতে পারবে, যারা আমার আয়াতে ঈমান আনে, ফলে তারা আত্মসমর্পণকারী। এরপর সূরা আকাশ থেকে চোখ ফিরিয়ে আনে শ্রোতার নিজের শরীরের দিকে: আল্লাহুল্লাযী খালাকাকুম মিন দা'ফ, আল্লাহ তিনিই, যিনি তোমাদের সৃষ্টি করেছেন দুর্বলতা থেকে। কুরতুবী একে বলেন তাঁর কুদরতের আরেকটি প্রমাণ, এবার রাখা হয়েছে মানুষের নিজের সত্তার ভেতরে, যাতে সে শিক্ষা নেয়।"
          },
          {
            "en": "At-Tabari names the first audience. Allah, he says, is addressing those of the Quraysh idolaters who denied the Raising, arguing against them that He is able to do it, and whatever else He wills. Ma'arif al-Qur'an opens on the same note: the greater part of this surah aims at removing the doubts of those who deny the Hereafter. 30:55, on the Hour that follows, has its own article.",
            "bn": "প্রথম শ্রোতা কারা, তাবারী তা বলে দেন। তাঁর মতে আল্লাহ এখানে কথা বলছেন কুরাইশের সেই মুশরিকদের সঙ্গে, যারা পুনরুত্থান অস্বীকার করত। তিনি তাদের বিরুদ্ধে যুক্তি দাঁড় করাচ্ছেন যে, তিনি তা করতে সক্ষম, আর যা চান তা-ও। মাআরিফুল কুরআনের আলোচনাও শুরু হয় একই সুরে: এ সূরার বড় অংশের লক্ষ্য আখিরাত অস্বীকারকারীদের সংশয় দূর করা। এর পরে আসা কিয়ামতের প্রসঙ্গ নিয়ে ৩০:৫৫-এর আলাদা প্রবন্ধ আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Stages in One Breath",
          "bn": "এক নিঃশ্বাসে তিন পর্ব"
        },
        "p": [
          {
            "en": "The verse in full: Allahu alladhi khalaqakum min da'fin thumma ja'ala min ba'di da'fin quwwatan thumma ja'ala min ba'di quwwatin da'fan wa-shaybatan, yakhluqu ma yasha'u wa-huwa al-'alimu al-qadir. It is Allah who created you from weakness, then made after weakness strength, then made after strength weakness and white hair. He creates what He wills, and He is the Knowing, the Competent. The word for weakness comes three times and the word for strength twice, and each of the two later stages opens with thumma, then.",
            "bn": "পুরো আয়াতটি এই: আল্লাহুল্লাযী খালাকাকুম মিন দা'ফিন সুম্মা জাআলা মিন বা'দি দা'ফিন কুওয়াতান সুম্মা জাআলা মিন বা'দি কুওয়াতিন দা'ফাওঁ ওয়া শাইবাহ, ইয়াখলুকু মা ইয়াশা, ওয়া হুওয়াল আলীমুল কাদীর। আল্লাহ তিনিই, যিনি তোমাদের সৃষ্টি করেছেন দুর্বলতা থেকে, তারপর দুর্বলতার পর দিয়েছেন শক্তি, তারপর শক্তির পর দিয়েছেন দুর্বলতা ও পাকা চুল। তিনি যা চান সৃষ্টি করেন, আর তিনি সর্বজ্ঞ, সর্বশক্তিমান। দুর্বলতার শব্দটি এসেছে তিনবার, শক্তির শব্দ দুবার। আর পরের দুটি পর্বের প্রতিটি শুরু হয়েছে 'সুম্মা' দিয়ে, মানে তারপর।"
          },
          {
            "en": "The verbs shift as well. The first stage takes khalaqa, created; the two after it take ja'ala, made. The final weakness has shaybah, white hair, joined to it, a mark that others can see. Al-Qurtubi adds a note of grammar. Shaybah is a masdar, a verbal noun, like shayb, and a masdar is fit to stand for the whole; the same, he says, holds for the words for weakness and strength.",
            "bn": "ক্রিয়াও বদলে যায়। প্রথম পর্বে 'খালাকা', সৃষ্টি করেছেন। পরের দুটিতে 'জাআলা', বানিয়েছেন বা দিয়েছেন। শেষের দুর্বলতার সঙ্গে জুড়ে দেওয়া হয়েছে 'শাইবাহ', পাকা চুল, এমন এক চিহ্ন, যা অন্যরাও দেখতে পায়। কুরতুবী এখানে শব্দ নিয়ে একটা কথা যোগ করেন। শাইবাহ শব্দটি মাসদার, 'শাইব'-এর মতো, আর মাসদার গোটা বিষয়টাকে বোঝাতে পারে। তাঁর মতে দুর্বলতা আর শক্তির শব্দ দুটির বেলায়ও একই কথা খাটে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Weakness Came First",
          "bn": "শুরুর দুর্বলতা কোনটি"
        },
        "p": [
          {
            "en": "Most of the commentators take the first weakness to be the drop. At-Tabari glosses min da'f as from a nutfa and despised water, from which He produced you as well-formed human beings; Qatada, in his chain, says simply: from a nutfa. Al-Muyassar has weak, despised water, which is the nutfa. Al-Baghawi spells out the phrase: from something possessed of weakness, meaning water possessed of weakness, and cites 77:20, have We not created you from a despised water? That verse has its own article.",
            "bn": "অধিকাংশ তাফসীরকারের মতে প্রথম দুর্বলতা হলো শুক্রবিন্দু। তাবারী 'মিন দা'ফ'-এর ব্যাখ্যা দেন: নুতফা ও তুচ্ছ পানি থেকে, যা থেকে তিনি তোমাদের পূর্ণাঙ্গ মানুষ করে গড়েছেন। তাঁর সনদে কাতাদা সংক্ষেপে বলেন: নুতফা থেকে। মুয়াসসার বলে, দুর্বল ও তুচ্ছ পানি, অর্থাৎ নুতফা। বাগাভী শব্দবন্ধটা খুলে বলেন: দুর্বলতার অধিকারী কিছু থেকে, মানে দুর্বলতাসম্পন্ন পানি থেকে। সঙ্গে তিনি আনেন ৭৭:২০: আমি কি তোমাদের তুচ্ছ পানি থেকে সৃষ্টি করিনি? সে আয়াত নিয়ে আলাদা প্রবন্ধ আছে।"
          },
          {
            "en": "Al-Qurtubi gives the drop first, then, under the words it is said, a second reading: min da'f means in a state of weakness, the condition people were in at the start, infancy and smallness. As-Sa'di joins the two. The weakness, for him, is the first stages of creation, from nutfa to clot to lump, until the child became a living thing in the womb and was born; in childhood it is in utmost weakness, with no strength or ability.",
            "bn": "কুরতুবী আগে শুক্রবিন্দুর কথা বলেন, তারপর 'বলা হয়' কথাটি দিয়ে দ্বিতীয় একটি ব্যাখ্যা আনেন: মিন দা'ফ মানে দুর্বল অবস্থায়, শুরুতে মানুষ যে অবস্থায় ছিল, অর্থাৎ শৈশব আর ছোট বয়স। সা'দী দুটিকে এক করে দেখেন। তাঁর কাছে এই দুর্বলতা হলো সৃষ্টির প্রথম পর্বগুলো: নুতফা থেকে আলাকা, আলাকা থেকে মুদগা, তারপর মায়ের গর্ভে প্রাণী হয়ে ওঠা, তারপর জন্ম। আর শৈশবে সে থাকে চরম দুর্বলতায়, শক্তি বা সামর্থ্য বলতে কিছুই থাকে না।"
          },
          {
            "en": "Ma'arif al-Qur'an lingers over that infant. Its origin, it says, is a drop with neither strength nor sense nor life. Once born, the child is made sick by a little cold or heat, and can neither ask for its needs nor remove its own distress. Even crying for its parents and sucking at the breast had to be taught, by none other than the Power that created it. From there to youth, Ma'arif says, the slow growth of life and strength is a clear sign of His power, if people would only reflect.",
            "bn": "মাআরিফুল কুরআন সেই শিশুটির কাছে একটু থামে। তার মূল, সেখানে বলা হয়েছে, এমন এক ফোঁটা, যার না আছে শক্তি, না বোধ, না প্রাণ। জন্মের পর সামান্য ঠান্ডা বা গরমেই সে অসুস্থ হয়ে পড়ে। নিজের প্রয়োজনের কথা বলতে পারে না, নিজের কষ্টও দূর করতে পারে না। মা-বাবার জন্য কাঁদা, বুকের দুধ টেনে খাওয়া, এটুকুও তাকে শেখাতে হয়েছে। আর শিখিয়েছেন সেই সত্তাই, যিনি তাকে সৃষ্টি করেছেন। মাআরিফুল কুরআনের ভাষায়, সেখান থেকে যৌবন পর্যন্ত প্রাণ ও শক্তির এই ধীর বেড়ে ওঠা তাঁর কুদরতের স্পষ্ট নিদর্শন, যদি মানুষ ভেবে দেখে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Middle Years and After",
          "bn": "মাঝবয়স ও তার পরে"
        },
        "p": [
          {
            "en": "At-Tabari reads the middle stage as strength to act, given after your weakness in smallness and childhood. Then He brought about weakness through decrepitude and age, away from the strength you had in your youth, and with it shaybah. Qatada, in his chain, names the second weakness al-haram, decrepitude, and glosses shaybah as ash-shamat, grey mixing into dark hair. Al-Qurtubi calls the strength ash-shabibah, youth, and the later weakness al-haram. Al-Muyassar sets the weakness of childhood against the strength of manhood, then the weakness of age.",
            "bn": "তাবারী মাঝের পর্বটিকে বলেন কাজকর্মের শক্তি, যা এসেছে ছোট বয়স আর শৈশবের দুর্বলতার পর। তারপর তিনি আনেন জরা ও বার্ধক্যের দুর্বলতা, যৌবনে যে শক্তি ছিল তা থেকে ফিরিয়ে, সঙ্গে শাইবাহ। তাঁর সনদে কাতাদা দ্বিতীয় দুর্বলতার নাম দেন 'আল-হারাম', জরা। আর শাইবাহর ব্যাখ্যা দেন 'আশ-শামাত', কালো চুলে পাক ধরা। কুরতুবীর কাছে শক্তি মানে যৌবন, আর পরের দুর্বলতা মানে জরা। মুয়াসসার শৈশবের দুর্বলতার পাশে রাখে পুরুষের পূর্ণ শক্তিকে, তারপর বার্ধক্যের দুর্বলতা।"
          },
          {
            "en": "Ibn Kathir walks through the stages from dust to senility, a list told in the articles on 22:5, 23:14 and 40:67. On this verse he adds what the last stage takes: resolve, movement and grip weaken, the hair turns grey, and qualities outward and inward change. Nothing in the wording makes that stage a disgrace. The verb that gave the strength also gives the weakness, and as-Sa'di reads He creates what He wills as according to His wisdom. The old stand where a long life ends up.",
            "bn": "ইবন কাসীর মাটি থেকে অতিবার্ধক্য পর্যন্ত পর্বগুলো একে একে গুনে যান। সেই তালিকা ২২:৫, ২৩:১৪ ও ৪০:৬৭-এর প্রবন্ধে বলা আছে। এ আয়াতে তিনি যোগ করেন, শেষ পর্ব কী কেড়ে নেয়: মনোবল, নড়াচড়া আর হাতের জোর দুর্বল হয়, চুল পেকে যায়, ভেতর-বাইরের গুণাবলি বদলে যায়। আয়াতের শব্দে সেই পর্বকে লজ্জার কিছু বলা হয়নি। যে ক্রিয়া দিয়ে শক্তি দেওয়া হয়েছে, দুর্বলতাও এসেছে সেই ক্রিয়ায়। আর সা'দী 'তিনি যা চান সৃষ্টি করেন' কথাটির অর্থ করেন: তাঁর হিকমত অনুযায়ী। দীর্ঘ জীবন যেখানে গিয়ে পৌঁছায়, বয়স্করা দাঁড়িয়ে আছেন সেখানেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Da'f or Du'f",
          "bn": "দা'ফ না দু'ফ"
        },
        "p": [
          {
            "en": "The word itself is read two ways. Al-Qurtubi reports that 'Asim and Hamza read it with fath, da'f, in all three places, and the rest with damm, du'f. They are two dialects, he says, and the damm is the dialect of the Prophet ﷺ. He also reports al-Jahdari reading fath in the first two and damm in the third, intending to join the two dialects. The Arabic printed here reads da'f, with fath, and the transliteration here follows it.",
            "bn": "শব্দটি নিজেই দুইভাবে পড়া হয়। কুরতুবী জানান, আসিম ও হামযা তিনটি জায়গাতেই পড়েছেন যবর দিয়ে, 'দা'ফ', আর বাকিরা পেশ দিয়ে, 'দু'ফ'। তাঁর মতে এ দুটি দুই আঞ্চলিক ভাষারীতি, আর পেশ হলো নবী ﷺ-এর ভাষারীতি। জাহদারীর পড়ার কথাও তিনি বলেন: প্রথম দুটিতে যবর, তৃতীয়টিতে পেশ, দুই রীতিকে একসঙ্গে মেলানোর উদ্দেশ্যে। এখানে ছাপা আরবি পাঠে আছে 'দা'ফ', যবর দিয়ে। এখানকার প্রতিবর্ণীকরণও সেটাই অনুসরণ করেছে।"
          },
          {
            "en": "Whose dialect is whose? Al-Qurtubi relays al-Farra': the damm is the dialect of Quraysh and the fath that of Tamim. Al-Baghawi says the same without naming him. On meaning, al-Qurtubi quotes al-Jawhari: da'f and du'f alike are the opposite of strength. Then, under it is said, a distinction: fath for weakness of judgement, damm for weakness of the body. For this usage he cites, with no source or grading, a narration about a man who was often cheated in his trading. It is mentioned here, not quoted.",
            "bn": "কোন রীতি কাদের? কুরতুবী ফাররার কথা আনেন: পেশ কুরাইশের রীতি, আর যবর তামীম গোত্রের। বাগাভীও একই কথা বলেন, তবে ফাররার নাম নেন না। অর্থের দিক থেকে কুরতুবী জাওহারীকে উদ্ধৃত করেন: দা'ফ আর দু'ফ, দুটিই শক্তির বিপরীত। তারপর 'বলা হয়' দিয়ে একটি পার্থক্য আনেন: যবর দিলে বুদ্ধি-বিবেচনার দুর্বলতা, পেশ দিলে শরীরের দুর্বলতা। এ ব্যবহারের নজির হিসেবে তিনি কোনো সূত্র বা মান উল্লেখ না করে একটি বর্ণনা আনেন, এক লোকের ব্যাপারে, যে কেনাবেচায় প্রায়ই ঠকে যেত। এখানে শুধু তার উল্লেখ থাকল, উদ্ধৃতি নয়।"
          },
          {
            "en": "Al-Qurtubi records one more form, from the Kufan grammarians, who allowed da'af, with fath on the middle letter, as they did for any word whose second or third letter is a guttural. The articles on 56:55 and 70:43 already use the pair da'f and du'f to explain other words. Here the pair sits inside the verse itself. On al-Jawhari's account, either vowel leaves the meaning where it was.",
            "bn": "কুরতুবী আরও একটি রূপের কথা লেখেন, কূফার ব্যাকরণবিদদের সূত্রে। তাঁরা মাঝের হরফে যবর দিয়ে 'দাআফ' পড়াও বৈধ বলেছেন, যেমন বলেছেন এমন যেকোনো শব্দের বেলায়, যার দ্বিতীয় বা তৃতীয় হরফটি কণ্ঠনালীর হরফ। দা'ফ আর দু'ফ জোড়াটি দিয়ে অন্য শব্দ বোঝানোর কাজ ৫৬:৫৫ ও ৭০:৪৩-এর প্রবন্ধে আগেই হয়েছে। এখানে জোড়াটি বসে আছে খোদ এ আয়াতের ভেতরেই। জাওহারীর কথা অনুযায়ী, যে স্বরেই পড়া হোক, অর্থ একই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Recitation Set Right",
          "bn": "এক তিলাওয়াতের সংশোধন"
        },
        "p": [
          {
            "en": "Ibn Kathir attaches a narration to this very word. Abu Dawud has it from 'Atiyya ibn Sa'd al-'Awfi through Ibn 'Umar (RA) (3978), and through Abu Sa'id al-Khudri (RA) (3979); both concern how the word is voiced, and Abu Dawud grades neither. At-Tirmidhi relays the report through Fudayl ibn Marzuq and calls it hasan gharib, known to him only through Fudayl. Ibn Kathir also gives a chain from Ahmad. Under that grading the reports are mentioned here, not quoted.",
            "bn": "ঠিক এই শব্দটির সঙ্গে ইবন কাসীর একটি বর্ণনা জুড়ে দেন। আবু দাউদ তা এনেছেন আতিয়্যা ইবন সা'দ আল-আওফী থেকে, ইবন উমার (রাঃ)-এর সূত্রে (৩৯৭৮), আর আবু সাঈদ খুদরী (রাঃ)-এর সূত্রে (৩৯৭৯)। দুটোই শব্দটির উচ্চারণ নিয়ে, আর আবু দাউদ কোনোটিরই মান উল্লেখ করেননি। তিরমিযী বর্ণনাটি ফুদাইল ইবন মারযূকের সূত্রে এনে একে হাসান গরীব বলেন, ফুদাইলের সূত্র ছাড়া এটি তাঁর জানা নেই। ইবন কাসীর আহমাদের একটি সনদও উল্লেখ করেন। এই মানের কারণে বর্ণনাগুলো এখানে শুধু উল্লেখ করা হলো, উদ্ধৃত করা হলো না।"
          },
          {
            "en": "Al-Qurtubi, in his own passage on the word, calls the damm the dialect of the Prophet ﷺ, and lists 'Asim and Hamza reading fath, with al-Jahdari's mix besides; in his account both stand as dialects. This article settles nothing between the readings. Both voicings name the same weakness, the weakness the verse places at the start of a life and again at its end, after the strength between them.",
            "bn": "কুরতুবী শব্দটির আলোচনায় পেশকে নবী ﷺ-এর ভাষারীতি বলেন, আর আসিম ও হামযার যবরের পাঠ এবং জাহদারীর মিশ্র পাঠও উল্লেখ করেন; তাঁর বর্ণনায় দুটোই ভাষারীতি হিসেবে স্বীকৃত। এ লেখা পাঠগুলোর মধ্যে কোনো মীমাংসা করে না। দুই উচ্চারণই একই দুর্বলতার নাম, যে দুর্বলতা আয়াতটি জীবনের শুরুতে রাখে, আর মাঝের শক্তির পরে আবার শেষে।"
          }
        ]
      },
      {
        "h": {
          "en": "Strength Between Two Weaknesses",
          "bn": "দুই দুর্বলতার মাঝে শক্তি"
        },
        "p": [
          {
            "en": "As-Sa'di reads yakhluqu ma yasha'u, He creates what He wills, as according to His wisdom, and then names part of that wisdom. He shows the servant his own weakness: that his strength is surrounded by two weaknesses, and that he has nothing of himself but deficiency. Had Allah not strengthened him, he would never have reached strength and ability at all. And had his strength gone on increasing, as-Sa'di says, he would have transgressed, oppressed and grown insolent.",
            "bn": "সা'দী 'ইয়াখলুকু মা ইয়াশা', তিনি যা চান সৃষ্টি করেন, কথাটির অর্থ করেন: তাঁর হিকমত অনুযায়ী। তারপর সেই হিকমতের একটা দিক খুলে বলেন। আল্লাহ বান্দাকে তার নিজের দুর্বলতা দেখিয়ে দেন: তার শক্তি দুই দুর্বলতা দিয়ে ঘেরা, আর নিজের পক্ষ থেকে তার কাছে ঘাটতি ছাড়া কিছু নেই। আল্লাহ শক্তি না দিলে সে কখনো শক্তি ও সামর্থ্যে পৌঁছাত না। আর তার শক্তি যদি বাড়তেই থাকত, সা'দী বলেন, তবে সে সীমা ছাড়িয়ে যেত, জুলুম করত, ঔদ্ধত্যে মেতে উঠত।"
          },
          {
            "en": "The other half of his comment turns from the servant to his Lord. It is so that the servants may know the perfection of Allah's power, which never ceases, by which He creates things and manages affairs, and which no tiring, weakness or deficiency touches in any way. The verse lets the two stand side by side. Human strength rises and falls inside a single lifetime. On as-Sa'di's reading, His power is the one strength with no second weakness waiting for it.",
            "bn": "তাঁর কথার বাকি অর্ধেক বান্দা থেকে ফিরে যায় তার রবের দিকে। এসবের উদ্দেশ্য, বান্দারা যেন আল্লাহর কুদরতের পূর্ণতা জানতে পারে। সে কুদরত কখনো থামে না। তা দিয়েই তিনি সবকিছু সৃষ্টি করেন, সব কাজের ব্যবস্থাপনা করেন, আর কোনো ক্লান্তি, দুর্বলতা বা ঘাটতি কোনোভাবেই তাকে ছুঁতে পারে না। আয়াতটি এ দুটিকে পাশাপাশি দাঁড় করায়। মানুষের শক্তি একটিমাত্র জীবনের ভেতরেই ওঠে আর নামে। সা'দীর ব্যাখ্যায় তাঁর কুদরতই একমাত্র শক্তি, যার পেছনে দ্বিতীয় কোনো দুর্বলতা অপেক্ষা করে না।"
          },
          {
            "en": "Ma'arif al-Qur'an gives the same warning from the side of temperament. Man, it says, gets so absorbed in the present that he forgets the past and the future. At the peak of his strength he shows off his powers, forgets his Creator and His commands, and cries out the words of 41:15: who is stronger than us in might? It is in his own interest, Ma'arif says, to keep the coming weakness in mind while he is still strong, and not to forget how he reached strength gradually from weakness.",
            "bn": "মাআরিফুল কুরআন একই সতর্কবাণী দেয় মানুষের স্বভাবের দিক থেকে। সেখানে বলা হয়েছে, মানুষ বর্তমান নিয়ে এতটাই ডুবে থাকে যে অতীত আর ভবিষ্যৎ দুটোই ভুলে যায়। শক্তি যখন তুঙ্গে, তখন সে নিজের ক্ষমতা জাহির করে, স্রষ্টা আর তাঁর হুকুম ভুলে বসে, আর ৪১:১৫-এর সেই কথাটাই বলে ওঠে: শক্তিতে আমাদের চেয়ে বড় কে? মাআরিফুল কুরআনের মতে মানুষের নিজের স্বার্থেই উচিত, শক্ত থাকতেই সামনের দুর্বলতার কথা মনে রাখা, আর ভুলে না যাওয়া যে দুর্বলতা থেকে ধাপে ধাপে সে কীভাবে শক্তিতে পৌঁছেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Knowing, the Competent",
          "bn": "জ্ঞানী ও ক্ষমতাবান"
        },
        "p": [
          {
            "en": "The verse closes on two names: wa-huwa al-'alimu al-qadir, and He is the Knowing, the Competent. At-Tabari glosses them as knowing in the management of His creation, and able to do whatever He wills, with nothing He wants beyond Him. Al-Muyassar has knowing His creation, able over all things. Ibn Kathir takes He creates what He wills to mean that He does what He wills and disposes of His servants as He wishes. Al-Baghawi's list of what He creates is brief: weakness and strength, youth and grey hair.",
            "bn": "আয়াত শেষ হয় দুটি নামে: ওয়া হুওয়াল আলীমুল কাদীর, আর তিনি সর্বজ্ঞ, সর্বশক্তিমান। তাবারীর ব্যাখ্যায়, তিনি নিজ সৃষ্টির ব্যবস্থাপনা সম্পর্কে জ্ঞানী, আর যা চান তাতে সক্ষম। যা তিনি চান, তার কিছুই তাঁর নাগালের বাইরে নয়। মুয়াসসার বলে, তিনি নিজ সৃষ্টি সম্পর্কে জ্ঞানী, সবকিছুর উপর ক্ষমতাবান। ইবন কাসীর 'তিনি যা চান সৃষ্টি করেন' কথাটির অর্থ করেন: তিনি যা চান তা-ই করেন, আর নিজের বান্দাদের যেভাবে চান পরিচালনা করেন। বাগাভীর তালিকা ছোট: তিনি সৃষ্টি করেন দুর্বলতা ও শক্তি, যৌবন ও পাকা চুল।"
          },
          {
            "en": "Then at-Tabari ties the verse back to its first audience. As He did these things, he writes, so He causes His creation to die and gives them life when He wills; know that the One who did these acts by His power gives life to the dead when He wills. Ma'arif al-Qur'an ends the same way: knowing all this, is there any room for doubt that He can resurrect the dead whenever He likes? The argument needs no distant evidence. Every reader has already passed through the first stage of the verse.",
            "bn": "এরপর তাবারী আয়াতটিকে তার প্রথম শ্রোতাদের কাছে ফিরিয়ে নেন। তিনি লেখেন, যেভাবে তিনি এসব করেছেন, সেভাবেই তিনি যখন চান নিজের সৃষ্টিকে মৃত্যু দেন, আবার জীবিত করেন। জেনে রাখো, যিনি নিজ কুদরতে এসব কাজ করেছেন, তিনি যখন চান মৃতকে জীবিত করেন। মাআরিফুল কুরআনও শেষ করে একই কথায়: এত কিছু জানার পরও কি সন্দেহের কোনো অবকাশ থাকে যে তিনি যখন ইচ্ছা মৃতকে আবার জীবিত করতে পারেন? এ যুক্তির জন্য দূরের কোনো প্রমাণ লাগে না। প্রত্যেক পাঠক আয়াতের প্রথম পর্বটা ইতিমধ্যেই পার হয়ে এসেছেন।"
          },
          {
            "en": "What the verse asks of a reader is modest and concrete. Strength is on loan, and a loan is spent with care: the strong years are for learning, serving and carrying what others cannot. The weakness at the end is no disgrace in the verse. It comes from the Giver of the strength, and whoever lives long will reach it. Those already there were once where the strong are now, and honouring them is part of remembering where your own strength came from.",
            "bn": "পাঠকের কাছে আয়াতটির চাওয়া ছোট, কিন্তু বাস্তব। শক্তি ধার করা জিনিস, আর ধারের জিনিস খরচ করতে হয় হিসাব করে। শক্তির বছরগুলো শেখার, খেদমতের, আর অন্যেরা যে বোঝা বইতে পারে না তা বয়ে দেওয়ার জন্য। আয়াতে শেষের দুর্বলতা কোনো লজ্জার বিষয় নয়। শক্তির দাতাই দুর্বলতারও দাতা, আর যে দীর্ঘ জীবন পাবে, সে-ই সেখানে পৌঁছাবে। আজ যাঁরা সেখানে আছেন, তাঁরাও একদিন ছিলেন আজকের শক্তিমানদের জায়গায়। তাঁদের সম্মান করা মানে মনে রাখা, নিজের শক্তি কোথা থেকে এসেছে।"
          }
        ]
      }
    ]
  },
  "30:55": {
    "sections": [
      {
        "h": {
          "en": "Two Hours in One Verse",
          "bn": "এক আয়াতে দুই সাআত"
        },
        "p": [
          {
            "en": "The verse comes straight after 30:54, where Allah traces a human life from weakness to strength and back to weakness and white hair. Then comes the end of every life: wa-yawma taqumu as-sa'atu yuqsimu al-mujrimuna ma labithu ghayra sa'atin, and on the Day the Hour is established, the criminals will swear they stayed no more than an hour. One word, sa'ah, names both the Hour that ends the world and the hour to which they shrink their stay. The verse closes on a verdict: kadhalika kanu yu'fakun, thus they were deluded.",
            "bn": "আয়াতটি এসেছে ৩০:৫৪-এর ঠিক পরে। সেখানে আল্লাহ মানুষের জীবনের পুরো পথটা দেখিয়েছেন: দুর্বলতা থেকে শক্তি, তারপর আবার দুর্বলতা আর পাকা চুল। এরপর দৃশ্য চলে যায় সব জীবনের শেষ প্রান্তে: ওয়া ইয়াওমা তাকূমুস সাআতু ইউকসিমুল মুজরিমূনা মা লাবিসূ গাইরা সাআহ। যেদিন কিয়ামত সংঘটিত হবে, অপরাধীরা কসম খেয়ে বলবে, তারা এক সাআতের বেশি থাকেনি। একই শব্দ সাআহ দুটো জিনিসের নাম। একটি সেই মহাক্ষণ, যা দুনিয়ার ইতি টানে। অন্যটি সেই ছোট্ট সময়টুকু, যাতে তারা নিজেদের থাকাকে গুটিয়ে আনে। আয়াতটি শেষ হয় এক রায় দিয়ে: কাযালিকা কানূ ইউ'ফাকূন, এভাবেই তারা বিভ্রান্ত হতো।"
          },
          {
            "en": "At-Tabari reads the opening as the coming of the Hour of the raising, when creation is brought out of their graves. As-Sa'di begins with what the verse tells of the Day itself and of how swiftly it comes. The next verse gives the reply of those who were given knowledge and faith, and 30:57 closes the scene: that Day their excuse will not benefit those who did wrong.",
            "bn": "তাবারী শুরুর অংশটি পড়েন পুনরুত্থানের সাআতের আগমন হিসেবে, যখন সৃষ্টিকে কবর থেকে বের করে আনা হবে। সা'দী শুরু করেন সেই দিনটির কথা দিয়ে, আর কত দ্রুত তা এসে পড়বে সে কথা দিয়ে। পরের আয়াতে আছে যাদেরকে জ্ঞান ও ঈমান দেওয়া হয়েছিল তাদের জবাব। আর ৩০:৫৭ দৃশ্যটির পর্দা টানে: সেদিন জালিমদের কোনো ওজর কাজে আসবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Oath of the Guilty",
          "bn": "অপরাধীদের কসম"
        },
        "p": [
          {
            "en": "Who are al-mujrimun? At-Tabari defines them as those who used to disbelieve in Allah in the world and earn sins in it. Al-Qurtubi and al-Baghawi gloss the word with a single term, al-mushrikun, those who ascribed partners to Allah, and the Muyassar uses the same word. The verb yuqsimu is an oath, and at-Tabari, Ibn Kathir and as-Sa'di each specify that they swear by Allah. These are people who, in the Muyassar's words, denied in the world the truth the messengers brought, and now they swear by His name in His presence.",
            "bn": "আল-মুজরিমূন কারা? তাবারীর সংজ্ঞায় তারা সেই লোক, যারা দুনিয়াতে আল্লাহকে অস্বীকার করত আর সেখানে গুনাহ কামাত। কুরতুবী ও বাগাভী শব্দটির ব্যাখ্যা দেন এক কথায়: আল-মুশরিকূন, অর্থাৎ যারা আল্লাহর সঙ্গে শরিক করত। মুয়াসসারও একই শব্দ ব্যবহার করে। ইউকসিমু ক্রিয়াটি কসমের। তাবারী, ইবন কাসীর ও সা'দী প্রত্যেকেই খুলে বলেন, তারা কসম খাবে আল্লাহর নামে। মুয়াসসারের ভাষায়, দুনিয়াতে এরাই রাসূলদের আনা সত্যকে অস্বীকার করত। আর এখন তাঁরই সামনে দাঁড়িয়ে তাঁরই নামে কসম খাচ্ছে।"
          },
          {
            "en": "The oath is sworn in earnest, and the commentators agree that it is false. At-Tabari says they lied in their saying and their oath, we stayed but an hour. The Muyassar puts it bluntly: they lied in their oath, as they used to lie in the world. As-Sa'di calls their claim a lie with no reality behind it. They part ways only over which stretch of time the oath shrinks.",
            "bn": "কসমটা তারা খাবে পুরো জোর দিয়ে, আর তাফসীরকারেরা একমত যে কসমটা মিথ্যা। তাবারী বলেন, 'আমরা এক সাআতের বেশি থাকিনি', এই কথায় ও কসমে তারা মিথ্যা বলেছে। মুয়াসসার কথাটা সোজাসুজি বলে: কসমে তারা মিথ্যা বলেছে, যেমন দুনিয়াতে মিথ্যা বলত। সা'দী তাদের দাবিকে বলেন এমন মিথ্যা, যার পেছনে কোনো বাস্তবতা নেই। তাঁদের মতভেদ শুধু এক জায়গায়: কসমটা কোন সময়টুকুকে ছোট করে দেখাচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Hour Spent Where?",
          "bn": "এক সাআত, কিন্তু কোথায়?"
        },
        "p": [
          {
            "en": "Two readings run through the commentaries, and they divide over where the criminals stayed. The first reads it as this world. Ibn Kathir says they swear by Allah that they stayed in the world no more than a single hour. Al-Baghawi gives the same as his own gloss: they stayed in the world but an hour, reckoning its term small once they saw the Hereafter. As-Sa'di reads it the same way, and so does the Muyassar, which renders ghayra sa'ah as a short stretch of time.",
            "bn": "তাফসীরগুলোতে দুটি পাঠ পাশাপাশি চলে। তফাতটা এক জায়গায়: অপরাধীরা থেকেছিল কোথায়। প্রথম পাঠ বলে, দুনিয়ায়। ইবন কাসীর বলেন, তারা আল্লাহর নামে কসম খাবে যে দুনিয়াতে তারা একটিমাত্র সাআতের বেশি থাকেনি। বাগাভী নিজের ব্যাখ্যাতেও একই কথা বলেন: দুনিয়ায় তারা এক সাআতই থেকেছে। আখিরাত চোখে দেখার পর দুনিয়ার মেয়াদ তাদের কাছে অল্প মনে হয়েছে। সা'দীও এভাবেই পড়েন, মুয়াসসারও। মুয়াসসার গাইরা সাআহ কথাটির অর্থ করে সামান্য একটু সময়।"
          },
          {
            "en": "The second reads it as the grave. At-Tabari, who opens with creation raised from their graves, says they swear that they did not stay in their graves more than a single hour. Al-Baghawi relays the same from Muqatil and al-Kalbi and supports it with 46:35: as though they had not remained except an hour of a day. Al-Qurtubi gives both as two sayings. On the first, there must be a khamda, a stillness, before the Day of Resurrection, and that is why they say, we stayed but an hour.",
            "bn": "দ্বিতীয় পাঠ বলে, কবরে। তাবারী শুরুই করেছেন কবর থেকে সৃষ্টির উঠে আসার কথা দিয়ে। তিনি বলেন, তারা কসম খাবে যে কবরে তারা একটিমাত্র সাআতের বেশি থাকেনি। বাগাভী মুকাতিল ও কালবী থেকে একই কথা বর্ণনা করেন, আর সমর্থনে আনেন ৪৬:৩৫: যেন তারা দিনের এক সাআতের বেশি থাকেনি। কুরতুবী দুটোকেই দুই মত হিসেবে উল্লেখ করেন। প্রথম মতে, কিয়ামতের আগে এক 'খামদা' অবশ্যই আছে, অর্থাৎ এক নিস্তব্ধ নিথর অবস্থা। সে কারণেই তারা বলবে, আমরা এক সাআতের বেশি থাকিনি।"
          },
          {
            "en": "On the second saying, al-Qurtubi explains, they mean the world, because it has passed away and been cut off, and he brings 79:46, as though they had not remained except an afternoon or its morning, beside 46:35. Even so, he adds, they swore about something unseen, about what they did not know. Ma'arif al-Qur'an sets out both probabilities, the world and the barzakh, and leaves both standing. The commentators read here do not settle it, and neither does this article. Both readings agree on what the verse stresses: a long stay, sworn down to an hour.",
            "bn": "কুরতুবী বলেন, দ্বিতীয় মতে তারা বোঝাচ্ছে দুনিয়া, কারণ দুনিয়া ফুরিয়ে গেছে, ছিন্ন হয়ে গেছে। এর সঙ্গে তিনি ৪৬:৩৫-এর পাশে আনেন ৭৯:৪৬: যেন তারা এক সন্ধ্যা বা এক সকালের বেশি থাকেনি। তিনি আরও বলেন, তবু তারা কসম খেয়েছে অদৃশ্য বিষয়ে, এমন জিনিস নিয়ে যা তারা জানত না। মাআরিফুল কুরআন দুটো সম্ভাবনাই তুলে ধরে, দুনিয়া আর বারযাখ, এবং দুটোকেই খোলা রাখে। এখানে পড়া তাফসীরগুলো এর মীমাংসা করে না, এ লেখাও করবে না। তবে আয়াতটি যে কথার উপর জোর দেয়, তাতে দুই পাঠই একমত: দীর্ঘ এক অবস্থান, কসম খেয়ে যাকে নামিয়ে আনা হলো এক সাআতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Years Shrink",
          "bn": "বছরগুলো কেন ছোট হয়ে আসে"
        },
        "p": [
          {
            "en": "The commentators also ask why anyone would swear to so short a stay. Al-Baghawi's answer is the shock of the sight: they reckoned the term of the world small when they saw the Hereafter with their own eyes. Ma'arif al-Qur'an describes the deniers swearing as though they had lost their senses at the horrors around them, and it points to a habit of human nature. A person regards the comfortable stretch of his life as very short once hardship overtakes him, and the Hereafter brings these people nothing but hardship.",
            "bn": "এত অল্প থাকার কসম কেউ কেন খাবে, তাফসীরকারেরা সে প্রশ্নও তোলেন। বাগাভীর উত্তর হলো দৃশ্যের ধাক্কা। আখিরাত নিজের চোখে দেখার পর দুনিয়ার মেয়াদ তাদের কাছে সামান্য মনে হয়েছে। মাআরিফুল কুরআন ছবিটা আঁকে এভাবে: চারপাশের বিভীষিকা দেখে অস্বীকারকারীরা যেন হুঁশ হারিয়ে কসম খেতে থাকবে। সঙ্গে সে মানুষের এক স্বভাবের দিকে ইশারা করে। বিপদে পড়লে মানুষ নিজের জীবনের আরামের দিনগুলোকে খুব অল্প মনে করে। আর আখিরাত এদের জন্য বিপদ ছাড়া কিছুই আনবে না।"
          },
          {
            "en": "Ma'arif applies the same habit to the second reading. The barzakh is also a place of punishment for the disbelievers, it says, yet far lighter than what they meet at the Resurrection, so its long years seem brief. Ibn Kathir and as-Sa'di see a motive in the oath as well. Ibn Kathir says they mean by it that the proof was never established against them, that they were not given respite long enough to be left without excuse. As-Sa'di calls it an excuse offered in the hope that it might benefit them, and a shortening of the world's duration.",
            "bn": "মাআরিফ একই স্বভাবের কথা দ্বিতীয় পাঠেও খাটায়। সে বলে, অস্বীকারকারীদের জন্য বারযাখও আজাবের জায়গা, তবে কিয়ামতে তারা যা দেখবে তার তুলনায় তা অনেক হালকা। তাই বারযাখের দীর্ঘ বছরগুলোও তাদের কাছে ছোট মনে হবে। ইবন কাসীর ও সা'দী কসমটির পেছনে একটা উদ্দেশ্যও দেখেন। ইবন কাসীর বলেন, এ দিয়ে তারা বোঝাতে চায় যে তাদের বিরুদ্ধে প্রমাণ দাঁড় করানোই হয়নি, এত সময় তাদের দেওয়া হয়নি যাতে কোনো ওজর আর বাকি না থাকে। সা'দীর ভাষায় এটা এক ওজর, এই আশায় পেশ করা যে হয়তো কাজে লাগবে। সঙ্গে দুনিয়ার মেয়াদকেও ছোট করে দেখানো।"
          }
        ]
      },
      {
        "h": {
          "en": "Turned Aside, Then and Now",
          "bn": "তখনও ফেরানো, এখনও ফেরানো"
        },
        "p": [
          {
            "en": "Kadhalika kanu yu'fakun. Al-Qurtubi gives the root sense of the verb: afaka a man is said when he is turned away from truthfulness and from good. He adds an image from the land, ard ma'fukah, a land withheld from rain. At-Tabari reports Qatada: they used to lie in the world, and yu'fakun means turned away from truthfulness and diverted to lying. The verb is passive, they were turned, and kanu points back to a habit of the past, which at-Tabari spells out with the words fi ad-dunya, in the world.",
            "bn": "কাযালিকা কানূ ইউ'ফাকূন। কুরতুবী ক্রিয়াটির মূল অর্থ বলেন: কাউকে সত্য ও কল্যাণ থেকে ফিরিয়ে দেওয়া হলে বলা হয়, আফাকা। সঙ্গে তিনি মাটি থেকে একটা ছবি আনেন: আরদুন মা'ফূকাহ, এমন জমি যাকে বৃষ্টি থেকে বঞ্চিত রাখা হয়েছে। তাবারী কাতাদা থেকে বর্ণনা করেন: দুনিয়াতে তারা মিথ্যা বলত, আর ইউ'ফাকূন মানে সত্য থেকে ফিরিয়ে মিথ্যার দিকে সরিয়ে দেওয়া হতো। ক্রিয়াটি কর্মবাচ্যে, তাদের ফেরানো হতো। আর কানূ শব্দটি অতীতের এক অভ্যাসের দিকে ইঙ্গিত করে। তাবারী সেটা খুলে বলেন 'ফিদ দুনইয়া', দুনিয়াতে, শব্দ দিয়ে।"
          },
          {
            "en": "Kadhalika, thus, ties the two moments together. At-Tabari reads it as Allah's comment: just so, in the world, they were turned away. They lied in their oath, we stayed but an hour, as in the world they used to lie and swear to lies while they knew. Al-Qurtubi draws the same line between the oath and the world. Al-Baghawi relays from al-Kalbi and Muqatil that they lied in saying but an hour, as they lied in the world in saying there is no resurrection.",
            "bn": "কাযালিকা, অর্থাৎ এভাবেই, শব্দটি দুটি মুহূর্তকে এক সুতোয় গাঁথে। তাবারী একে পড়েন আল্লাহর নিজের মন্তব্য হিসেবে: দুনিয়াতেও ঠিক এভাবেই তাদের ফেরানো হতো। 'আমরা এক সাআতের বেশি থাকিনি', কসমের এই কথায় তারা মিথ্যা বলেছে। দুনিয়াতেও তারা এভাবে মিথ্যা বলত, জেনেবুঝে মিথ্যার উপর কসম খেত। কুরতুবীও কসম আর দুনিয়ার মধ্যে একই তুলনা টানেন। বাগাভী কালবী ও মুকাতিল থেকে বর্ণনা করেন: 'এক সাআতের বেশি নয়' বলে তারা মিথ্যা বলেছে, যেমন দুনিয়াতে মিথ্যা বলেছিল যে পুনরুত্থান বলে কিছু নেই।"
          },
          {
            "en": "As-Sa'di draws the lesson in a few lines. In the world they denied the truth the messengers brought them; in the Hereafter they deny what they can plainly sense, their long stay in the world. This is their ugly character, he says, and the servant is raised on what he died upon. Al-Baghawi adds another layer. Allah willed to expose them, so they swore to something the people of the gathering could see was false, and this happened by Allah's decree and measure, as the passive verb yu'fakun shows.",
            "bn": "সা'দী কয়েক কথায় শিক্ষাটা বের করে আনেন। দুনিয়াতে রাসূলরা যে সত্য নিয়ে এসেছিলেন, তারা তা অস্বীকার করেছে। আখিরাতে তারা অস্বীকার করছে চোখের সামনের বাস্তবতা, দুনিয়ায় তাদের দীর্ঘ অবস্থান। তিনি বলেন, এটাই তাদের কুৎসিত স্বভাব, আর বান্দাকে উঠানো হয় সেই অবস্থার উপর, যার উপর সে মারা গেছে। বাগাভী আরেকটি স্তর যোগ করেন। আল্লাহ তাদের লাঞ্ছিত করতে চেয়েছেন। তাই তারা এমন কিছুর উপর কসম খেল, হাশরের ময়দানের সবাই যার মিথ্যা হওয়া স্পষ্ট দেখতে পেল। আর এটা ঘটেছে আল্লাহর ফায়সালা ও তাকদীর অনুযায়ী, যার প্রমাণ কর্মবাচ্যের ক্রিয়া ইউ'ফাকূন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Lie Told Before Allah",
          "bn": "আল্লাহর সামনেও মিথ্যা"
        },
        "p": [
          {
            "en": "The verse raises a question the commentators faced directly: can anyone lie on the Day of Resurrection? Al-Qurtubi notes that a group of theorists claimed no lie is possible there, given what people will be facing. The Qur'an indicates otherwise, he says, and he points to this verse and to two others: the Day Allah raises them all, and they swear to Him as they swear to you (58:18); and their plea, by Allah, our Lord, we were not those who associated, followed by see how they lie about themselves (6:23 and 6:24).",
            "bn": "আয়াতটি এমন এক প্রশ্ন তোলে, তাফসীরকারেরা যার সরাসরি মোকাবিলা করেছেন: কিয়ামতের দিনেও কি কেউ মিথ্যা বলতে পারবে? কুরতুবী জানান, একদল চিন্তাবিদ দাবি করেছিলেন, মানুষ সেখানে যে অবস্থায় থাকবে তাতে মিথ্যা বলা সম্ভব নয়। তিনি বলেন, কুরআন অন্য কথা বলে। প্রমাণ হিসেবে তিনি এই আয়াতের সঙ্গে আরও দুটি জায়গা দেখান। একটি ৫৮:১৮: যেদিন আল্লাহ তাদের সবাইকে উঠাবেন, তারা তাঁর কাছে সেভাবেই কসম খাবে যেভাবে তোমাদের কাছে খায়। অন্যটি ৬:২৩ ও ৬:২৪: তাদের একমাত্র জবাব হবে, আমাদের রব আল্লাহর কসম, আমরা মুশরিক ছিলাম না। তারপর: দেখো, নিজেদের ব্যাপারে তারা কেমন মিথ্যা বলছে।"
          },
          {
            "en": "Ma'arif al-Qur'an explains how such a lie can be spoken. It is Allah's court, and He lets each person say what he wishes, true or false, for He needs no one to tell Him which is which. When a liar speaks, his mouth is sealed and his own limbs give evidence, as in 36:65: that Day We will seal over their mouths, and their hands will speak to Us. On another occasion of that Day, it adds, none will speak but those the Most Merciful permits (78:38).",
            "bn": "এমন মিথ্যা মুখে আসে কীভাবে, মাআরিফুল কুরআন তা ব্যাখ্যা করে। সেটা আল্লাহর আদালত। সত্য হোক বা মিথ্যা, তিনি প্রত্যেককে যা খুশি বলতে দেবেন। কোনটা সত্য আর কোনটা মিথ্যা, তা জানতে তিনি কারও মুখাপেক্ষী নন। কেউ মিথ্যা বললে তার মুখ বন্ধ করে দেওয়া হবে, আর তার নিজের অঙ্গপ্রত্যঙ্গ সাক্ষ্য দেবে। যেমন ৩৬:৬৫ বলছে: আজ আমি তাদের মুখে মোহর লাগিয়ে দেব, আর তাদের হাত আমার সঙ্গে কথা বলবে। মাআরিফ আরও বলে, সেদিনের আরেক পর্বে দয়াময় যাকে অনুমতি দেবেন সে ছাড়া কেউ কথাই বলতে পারবে না (৭৮:৩৮)।"
          }
        ]
      },
      {
        "h": {
          "en": "No Argument Against the Grave",
          "bn": "কবরের আজাবের অস্বীকার নয়"
        },
        "p": [
          {
            "en": "If they swear they stayed in the grave no more than an hour, does that mean the grave held nothing for them? Al-Qurtubi answers at once: there is no rejection of the punishment of the grave in this, since it is soundly reported from the Prophet ﷺ, by several routes, that he sought refuge from it and commanded that refuge be sought from it. No tafsir read for this verse attaches a sound hadith to the verse itself.",
            "bn": "কবরে তারা এক সাআতের বেশি থাকেনি বলে কসম খেলে কি বোঝায় যে কবরে তাদের জন্য কিছুই ছিল না? কুরতুবী সঙ্গে সঙ্গে উত্তর দেন: এতে কবরের আজাব অস্বীকারের কিছু নেই। কারণ নবী ﷺ থেকে একাধিক সূত্রে বিশুদ্ধভাবে বর্ণিত আছে যে তিনি এ থেকে আশ্রয় চেয়েছেন এবং আশ্রয় চাইতে আদেশ দিয়েছেন। এ আয়াতের জন্য পড়া কোনো তাফসীর আয়াতটির সঙ্গে সরাসরি কোনো সহীহ হাদীস যুক্ত করেনি।"
          },
          {
            "en": "Among the narrations al-Qurtubi names is one from 'Abdullah ibn Mas'ud (RA), recorded in Sahih Muslim (2663). It is a general narration and is not attached to this verse. Umm Habibah (RA), the wife of the Prophet ﷺ, prayed: O Allah, enable me to derive benefit from my husband, the Messenger of Allah, and from my father Abu Sufyan and from my brother Mu'awiya. In the wording narrated through Waki', as the English rendering gives it, the Prophet ﷺ answered her as follows.",
            "bn": "কুরতুবী যে বর্ণনাগুলোর কথা বলেন, তার একটি আবদুল্লাহ ইবন মাসউদ (রাঃ) থেকে, যা সহীহ মুসলিমে আছে (২৬৬৩)। এটি একটি সাধারণ বর্ণনা, এ আয়াতের সঙ্গে যুক্ত নয়। নবী ﷺ-এর স্ত্রী উম্মু হাবীবা (রাঃ) দোয়া করেছিলেন: হে আল্লাহ, আমার স্বামী আল্লাহর রাসূল, আমার বাবা আবূ সুফইয়ান আর আমার ভাই মুআবিয়া থেকে আমাকে উপকৃত হওয়ার সুযোগ দিন। ওয়াকী'র সূত্রে বর্ণিত শব্দে নবী ﷺ তাঁকে যা বলেছিলেন, তা এরকম।"
          },
          {
            "en": "\"You have asked from Allah about durations of life already set, and the length of days already allotted and the sustenances the share of which has been fixed. Allah would not do anything earlier before its due time, or He would not delay anything beyond its due time. And if you were to ask Allah to provide you refuge from the torment of the Hell-Fire, or from the torment of the grave, it would have good in store for you and better for you also.\" Muslim records it in his Sahih, and no further grading is claimed here.",
            "bn": "\"তুমি আল্লাহর কাছে চেয়েছ এমন আয়ুর ব্যাপারে, যা আগেই নির্ধারিত, এমন দিনগুলোর ব্যাপারে, যা আগেই গোনা, আর এমন রিজিকের ব্যাপারে, যা আগেই বণ্টিত। কোনো কিছুকে তিনি তার নির্ধারিত সময়ের আগে আনবেন না, আর নির্ধারিত সময় থেকে পিছিয়েও দেবেন না। তুমি যদি আল্লাহর কাছে চাইতে, তিনি যেন তোমাকে জাহান্নামের আজাব থেকে কিংবা কবরের আজাব থেকে আশ্রয় দেন, তবে সেটাই হতো উত্তম ও শ্রেষ্ঠ।\" মুসলিম বর্ণনাটি তাঁর সহীহ গ্রন্থে এনেছেন। এখানে এর বাইরে কোনো মান দাবি করা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom This Scene Describes",
          "bn": "এ দৃশ্য কাদের ছবি"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: the criminals, whom at-Tabari defines as those who disbelieved in Allah and earned sins in the world, swearing a false oath when the Hour is established. It describes that scene and licenses nothing against any living person or community. It gives no one the right to number a neighbour among the mujrimun, or to hear another person's words today as that oath. Its warning is turned toward the reader, who still has time to answer differently.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি তা-ই বর্ণনা করে, যা এর শব্দে আছে। অপরাধী তারা, তাবারীর সংজ্ঞায় যারা দুনিয়াতে আল্লাহকে অস্বীকার করত আর গুনাহ কামাত। কিয়ামত সংঘটিত হলে তারা মিথ্যা কসম খাবে। আয়াত সেই দৃশ্যের বর্ণনা দেয়, আর আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি দেয় না। প্রতিবেশীকে মুজরিমদের দলে গোনার অধিকার এটি কাউকে দেয় না। আজ কারও কথা শুনে তাকে সেই কসমের সঙ্গে মিলিয়ে দেওয়ারও না। এর সতর্কবাণী পাঠকের নিজের দিকে, যার হাতে এখনো অন্যরকম জবাব দেওয়ার সময় আছে।"
          },
          {
            "en": "Read beside 30:54, the verse has a quiet arithmetic. A life that ran from weakness to strength and back to weakness and white hair will be sworn down to an hour. As-Sa'di's sentence carries the point: the servant is raised on what he died upon. The habit of turning from the truth was not formed on that Day. It was carried there from the world. The speech a person keeps true now is the speech he takes with him.",
            "bn": "৩০:৫৪-এর পাশে রেখে পড়লে আয়াতটিতে নিঃশব্দ এক হিসাব চোখে পড়ে। যে জীবন দুর্বলতা থেকে শক্তি, তারপর আবার দুর্বলতা আর পাকা চুলে গিয়ে থেমেছে, কসম খেয়ে তাকে নামিয়ে আনা হবে এক সাআতে। সা'দীর একটি বাক্যেই কথাটা ধরা আছে: বান্দাকে উঠানো হয় সেই অবস্থার উপর, যার উপর সে মারা গেছে। সত্য থেকে মুখ ফেরানোর অভ্যাস সেদিন তৈরি হয়নি। তা বয়ে আনা হয়েছে দুনিয়া থেকে। মানুষ আজ যে কথাকে সত্য রাখে, সেই কথাই সে সঙ্গে নিয়ে যায়।"
          },
          {
            "en": "The reply in 30:56 does not argue over the length of the stay: you remained, by the decree of Allah, until the Day of Resurrection, and this is the Day of Resurrection, but you did not know. Ibn Kathir's abridged English reads it as the believers answering them, just as they established Allah's proof against them in the world. The verse lets the contrast speak. One group measured its time by how short it felt, the other by what Allah had written. The reader is still inside the stay, and can still choose a measure.",
            "bn": "৩০:৫৬-এর জবাব থাকার মেয়াদ নিয়ে তর্কে যায় না: আল্লাহর বিধান অনুযায়ী তোমরা পুনরুত্থান দিবস পর্যন্ত থেকেছ, আর এটাই পুনরুত্থান দিবস, কিন্তু তোমরা জানতে না। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বলে, এ হলো মুমিনদের জবাব, ঠিক যেভাবে দুনিয়াতে তাঁরা তাদের বিরুদ্ধে আল্লাহর প্রমাণ দাঁড় করিয়েছিলেন। আয়াত তফাতটা নিজেই বলতে দেয়। একটি দল নিজেদের সময় মেপেছে কত ছোট লাগল তা দিয়ে। আরেক দল মেপেছে আল্লাহ যা লিখে রেখেছেন তা দিয়ে। পাঠক এখনো সেই অবস্থানের ভেতরেই আছেন। কোন মাপে চলবেন, তা বেছে নেওয়ার সুযোগ এখনো তাঁর হাতে।"
          }
        ]
      }
    ]
  },
  "30:57": {
    "sections": [
      {
        "h": {
          "en": "The Exchange Reaches Its End",
          "bn": "কথোপকথনের শেষ কথা"
        },
        "p": [
          {
            "en": "Fa-yawma'idhin la yanfa'u alladhina zalamu ma'dhiratuhum wa la hum yusta'tabun: so on that Day their excuse will not benefit those who did wrong, nor will they be asked to appease Him. Nine Arabic words, and the last verse of a short scene. In 30:55 the criminals swear they stayed no more than an hour. In 30:56 those given knowledge and faith answer them. This verse is the third turn, and it is spoken by neither side. It is the verdict on the whole exchange.",
            "bn": "ফাইয়াওমাইযিল লা ইয়ানফাউল্লাযীনা যালামূ মা'যিরাতুহুম ওয়ালা হুম ইউসতা'তাবূন: সেদিন অন্যায়কারীদের ওজর কোনো কাজে আসবে না, আর আল্লাহকে সন্তুষ্ট করার কিছু তাদের কাছে চাওয়াও হবে না। আরবিতে নয়টি শব্দ, ছোট্ট এক দৃশ্যের শেষ আয়াত। ৩০:৫৫ আয়াতে অপরাধীরা কসম খেয়ে বলে, তারা এক মুহূর্তের বেশি থাকেনি। ৩০:৫৬ আয়াতে জ্ঞান ও ঈমান যাদের দেওয়া হয়েছিল, তারা জবাব দেন। এ আয়াত তৃতীয় ধাপ, আর কথাটা দুই পক্ষের কারও মুখের নয়। পুরো কথোপকথনের উপর এটাই রায়।"
          },
          {
            "en": "The reply in 30:56 ends on a clause worth holding onto: wa lakinnakum kuntum la ta'lamun, but you did not used to know. The verse that follows opens with fa, so, a particle that ties what comes after it to what came before. Read in that order, the talk of excuse arrives just after the reply has named the one thing they lacked. The surah does not linger in the scene. In 30:58 it turns back to this world: We have certainly presented to the people in this Qur'an every kind of example.",
            "bn": "৩০:৫৬ আয়াতের জবাব শেষ হয় এমন এক বাক্যে, যা মনে রাখার মতো: ওয়ালাকিন্নাকুম কুনতুম লা তা'লামূন, কিন্তু তোমরা জানতে না। পরের আয়াতটি শুরু হয় 'ফা' দিয়ে, যার অর্থ 'সুতরাং'। এই অক্ষর আগের কথার সঙ্গে পরের কথাকে বেঁধে দেয়। এই ক্রমে পড়লে দেখা যায়, যে একটা জিনিসের ঘাটতির কথা জবাবে বলা হলো, ঠিক তার পরেই আসে ওজরের প্রসঙ্গ। সূরাটি অবশ্য দৃশ্যে আটকে থাকে না। ৩০:৫৮ আয়াতে ফিরে আসে এই দুনিয়ায়: আমি মানুষদের জন্য এ কুরআনে যাবতীয় দৃষ্টান্ত বর্ণনা করেছি।"
          }
        ]
      },
      {
        "h": {
          "en": "That Day, Those Who Wronged",
          "bn": "সেদিন, আর যারা অন্যায় করেছে"
        },
        "p": [
          {
            "en": "The commentators place fa-yawma'idhin, on that Day, in slightly different terms. Ibn Kathir and al-Muyassar call it the Day of Resurrection. At-Tabari is more exact: the day they are raised from their graves. His gloss sits close to the wording of 30:56, where the believers twice name the Day as yawm al-ba'th, the Day of Raising. The two glosses do not contradict each other. At-Tabari's simply holds the verse at the moment of the raising, with the reply still hanging in the air.",
            "bn": "ফাইয়াওমাইযিন, সেদিন: দিনটাকে তাফসীরকাররা একটু ভিন্ন ভাষায় চিহ্নিত করেন। ইবন কাসীর ও মুয়াসসার বলেন, কিয়ামতের দিন। তাবারী আরও নির্দিষ্ট: যেদিন তাদের কবর থেকে ওঠানো হবে। তাঁর ব্যাখ্যা ৩০:৫৬ আয়াতের শব্দের খুব কাছে, কারণ সেখানে মুমিনরা দিনটিকে দুবার ইয়াওমুল বা'স, পুনরুত্থানের দিন বলে উল্লেখ করেন। দুই ব্যাখ্যা একে অন্যের বিরোধী নয়। তাবারী শুধু আয়াতটিকে ধরে রাখেন ওঠানোর সেই মুহূর্তে, যখন জবাবের কথাগুলো তখনো বাতাসে ভাসছে।"
          },
          {
            "en": "Who are alladhina zalamu, those who did wrong? At-Tabari names them: those who denied the Raising in the world. The reading fits the scene, since the whole exchange is about the Raising and how long they waited for it. Al-Muyassar keeps the general word, the wrongdoers, and adds where their road ends: rather, they are punished for their evil deeds and their sins. Al-Qurtubi, Ibn Kathir, al-Baghawi and as-Sa'di give the phrase no separate definition. The verse itself stops at a past-tense verb: those who did wrong.",
            "bn": "আল্লাযীনা যালামূ, অন্যায় যারা করেছে, তারা কারা? তাবারী নাম ধরে বলেন: যারা দুনিয়াতে পুনরুত্থানকে মিথ্যা বলত। দৃশ্যের সঙ্গে এ ব্যাখ্যা মিলে যায়, কারণ পুরো কথোপকথনটাই পুনরুত্থান আর তার অপেক্ষার মেয়াদ নিয়ে। মুয়াসসার সাধারণ শব্দটাই রাখেন, যালিমরা। সঙ্গে বলে দেন তাদের পথ কোথায় গিয়ে থামে: বরং তাদের মন্দ কাজ আর গুনাহের জন্য তাদের শাস্তি দেওয়া হবে। কুরতুবী, ইবন কাসীর, বাগাভী ও সা'দী শব্দগুচ্ছটির আলাদা কোনো সংজ্ঞা দেননি। আয়াত নিজে থেমে থাকে অতীতকালের এক ক্রিয়ায়: যারা অন্যায় করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Excuse Made of Not Knowing",
          "bn": "না-জানার ওজর"
        },
        "p": [
          {
            "en": "What is the excuse? Here the commentators differ in how much they say, and the difference is worth keeping. At-Tabari gives it words. Their ma'dhira, he says, is their saying: we did not know that it would happen, nor that we would be raised. It is an excuse of ignorance, and on his reading it is made on the Day of Raising itself, the Day the believers have just described with the words, but you did not used to know. Plea and reply meet on the same root, to know.",
            "bn": "ওজরটা কী? এ প্রশ্নে তাফসীরকাররা কতখানি বলেন, তাতে তফাত আছে, আর সেই তফাতটা ধরে রাখার মতো। তাবারী ওজরটাকে ভাষা দেন। তাঁর মতে তাদের মা'যিরা হলো এই কথা: আমরা জানতাম না যে এমনটা ঘটবে, জানতাম না যে আমাদের আবার ওঠানো হবে। এ হলো অজ্ঞতার ওজর। তাঁর পাঠে এ ওজর পেশ হয় পুনরুত্থানের দিনেই, যে দিনের কথা বলতে গিয়ে মুমিনরা এইমাত্র বলেছেন, কিন্তু তোমরা জানতে না। ওজর আর জবাব এসে মেলে একই ধাতুতে: জানা।"
          },
          {
            "en": "Ibn Kathir's gloss is wider and turns from belief to deeds: their excuses for what they did. Al-Baghawi simply puts the plainer word in its place, 'udhruhum, their excuse. Al-Muyassar makes it as broad as it can be: whatever excuses they put forward. The verse says ma'dhiratuhum, in the singular, and al-Muyassar's plural spreads it over every plea they might bring. One commentator names a particular excuse, one ties it to their acts, and one leaves the list open. None of them overrules the others.",
            "bn": "ইবন কাসীরের ব্যাখ্যা আরও বিস্তৃত, আর তাতে দৃষ্টি সরে যায় বিশ্বাস থেকে কাজের দিকে: তারা যা করেছে, তার জন্য তাদের ওজর-আপত্তি। বাগাভী শব্দটার জায়গায় বসান তার সহজ রূপ, উযরুহুম, তাদের ওজর। মুয়াসসার পরিধিটা সবচেয়ে বড় করে দেন: তারা যত ওজরই পেশ করুক। আয়াতে আছে একবচন, মা'যিরাতুহুম। মুয়াসসারের বহুবচন সেটাকে ছড়িয়ে দেয় তাদের সম্ভাব্য সব ওজরের উপর। একজন নির্দিষ্ট একটি ওজরের কথা বলেন, একজন ওজরকে বাঁধেন তাদের কাজের সঙ্গে, আরেকজন তালিকা খোলা রাখেন। কেউ কারও কথা বাতিল করেন না।"
          },
          {
            "en": "The excuse at-Tabari records is a plea people reach for in every age: I never knew it would come to this. The verse does not argue with it. It reports only that on that Day it brings no benefit. At-Tabari's own wording, though, sets the excuse beside something else. He has already named these people deniers of the Raising, and in his gloss on the closing words they are not asked to turn back from what they used to deny in the world. On his reading, then, the claim of not knowing stands next to a record of denial.",
            "bn": "তাবারী যে ওজরের কথা বলেন, সব যুগের মানুষই তার আশ্রয় নেয়: আমি তো জানতাম না, ব্যাপারটা এতদূর গড়াবে। আয়াত এ ওজরের সঙ্গে তর্কে যায় না। শুধু জানায়, সেদিন এতে কোনো লাভ হবে না। তাবারীর নিজের ভাষাতেই অবশ্য ওজরের পাশে আরেকটা জিনিস এসে দাঁড়ায়। এই লোকদের তিনি আগেই পুনরুত্থান অস্বীকারকারী বলে চিহ্নিত করেছেন। আর আয়াতের শেষ অংশের ব্যাখ্যায় বলেন, দুনিয়াতে যা তারা মিথ্যা বলত, সেদিন তা থেকে ফিরে আসতে তাদের বলা হবে না। তাঁর পাঠে তাই না-জানার দাবির ঠিক পাশেই রয়ে গেছে অস্বীকারের খতিয়ান।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowing That Comes Too Late",
          "bn": "দেরিতে আসা জ্ঞান"
        },
        "p": [
          {
            "en": "Al-Qurtubi reads the first clause with two things inside it: neither their knowledge of the Resurrection nor their excuse benefits them on that Day. The phrase knowledge of the Resurrection is striking. On that Day they do know. The Raising is happening to them, and the reply of 30:56 has told them where they stand. But the knowing comes when nothing can be done with it. In al-Qurtubi's gloss the knowledge and the excuse are named side by side, and both fail together.",
            "bn": "কুরতুবী প্রথম বাক্যাংশে দুটি জিনিস পড়েন: সেদিন কিয়ামত সম্পর্কে তাদের জ্ঞানও কাজে আসবে না, ওজরও না। 'কিয়ামত সম্পর্কে জ্ঞান' কথাটা থমকে দেয়। সেদিন তো তারা জানে। পুনরুত্থান তখন তাদের সঙ্গেই ঘটছে, আর ৩০:৫৬ আয়াতের জবাব তাদের জানিয়ে দিয়েছে তারা কোথায় দাঁড়িয়ে। কিন্তু জ্ঞান আসে এমন সময়ে, যখন তা দিয়ে আর কিছুই করার নেই। কুরতুবীর ব্যাখ্যায় জ্ঞান আর ওজর পাশাপাশি নাম পায়, আর দুটোই একসঙ্গে ব্যর্থ হয়।"
          },
          {
            "en": "He then adds a second line, introduced with qila, it was said: when the believers answered them, they asked to be returned to the world and excused themselves, and they were not excused. This saying does what the particle fa suggests. It joins the verse to the reply just before it, so that the excuse becomes their response to the believers' words: told that this is the Day of Raising, they ask to go back. Al-Qurtubi gives the saying without naming who said it, and this article leaves it as he gives it.",
            "bn": "এরপর তিনি 'কীলা', বলা হয়েছে, শব্দ দিয়ে আরেকটি মত আনেন: মুমিনরা যখন তাদের জবাব দিলেন, তারা দুনিয়ায় ফিরে যেতে চাইল আর ওজর পেশ করল, কিন্তু তাদের ওজর মানা হলো না। 'ফা' অক্ষর যেদিকে ইঙ্গিত করে, এ মত ঠিক সেই কাজটাই করে। আয়াতটিকে জুড়ে দেয় ঠিক আগের জবাবের সঙ্গে। ফলে ওজরটা হয়ে দাঁড়ায় মুমিনদের কথার প্রত্যুত্তর: এটাই পুনরুত্থানের দিন, এ কথা শোনার পর তারা ফিরে যেতে চায়। কথাটা কে বলেছেন, কুরতুবী তা জানাননি। এ লেখাও কথাটা তাঁর দেওয়া রূপেই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Pleas, Two Answers",
          "bn": "দুই আরজি, দুই জবাব"
        },
        "p": [
          {
            "en": "As-Sa'di opens the excuse into two cases. In the first, they lie: they claim the proof was never established against them, or that they were not able to believe. Then their lie is exposed by two kinds of witness. One is the testimony of the people of knowledge and faith, the same pairing of words as in 30:56, which places the speakers of the reply among the witnesses against the plea. The other is the testimony of their own skins, hands and feet. For hands and feet that speak, see 36:65.",
            "bn": "সা'দী ওজরটাকে দুই ভাগে খুলে দেখান। প্রথম ক্ষেত্রে তারা মিথ্যা বলে। দাবি করে, তাদের বিরুদ্ধে প্রমাণ কখনো দাঁড় করানো হয়নি, অথবা ঈমান আনার সামর্থ্যই তাদের ছিল না। তখন দুই ধরনের সাক্ষী তাদের মিথ্যা ফাঁস করে দেয়। একটি হলো জ্ঞান ও ঈমানের অধিকারীদের সাক্ষ্য। জ্ঞান আর ঈমান, ৩০:৫৬ আয়াতের সেই একই শব্দজোড়া। ফলে যারা জবাব দিয়েছিলেন, তারাও গিয়ে দাঁড়ান ওজরের বিরুদ্ধে সাক্ষীদের কাতারে। অন্যটি তাদের নিজেদের চামড়া, হাত আর পায়ের সাক্ষ্য। হাত-পায়ের কথা বলার প্রসঙ্গ দেখুন ৩৬:৬৫ আয়াতে।"
          },
          {
            "en": "In the second case, they seek to excuse themselves by asking to be sent back, promising not to return to what they were forbidden. They are not given it, as-Sa'di says, for the time of excuse has passed, and so their excuse is not accepted. His phrase fata waqt al-i'dhar, the time of excuse has passed, assumes that such a time once existed. He does not say whether the promise is sincere. The reason he gives is the clock.",
            "bn": "দ্বিতীয় ক্ষেত্রে তারা ফিরে যাওয়ার আরজি জানিয়ে ওজর পেশ করে। কথা দেয়, যে কাজ থেকে নিষেধ করা হয়েছিল, আর সেদিকে ফিরবে না। সা'দী বলেন, সে সুযোগ তাদের দেওয়া হবে না, কারণ ওজর পেশের সময় পার হয়ে গেছে, তাই তাদের ওজর কবুল হবে না। 'ফাতা ওয়াকতুল ই'যার', ওজরের সময় পার হয়ে গেছে: এ কথার ভেতরেই ধরা আছে যে এমন একটা সময় একদিন ছিল। প্রতিশ্রুতিটা আন্তরিক কি না, সা'দী সে বিচারে যান না। তিনি যে কারণ দেখান, তা সময়।"
          },
          {
            "en": "The two cases differ in what the wrongdoers do. In the first they deny what happened and are contradicted by witnesses. In the second they ask for another chance instead, and are refused on account of time alone. In as-Sa'di's account the first plea fails because it is false and the second because it is late. Between them they cover the two ways a person caught out tends to speak: it was not my fault, or let me try again.",
            "bn": "দুই ক্ষেত্রের তফাত তাদের আচরণে। প্রথমটিতে তারা ঘটনাই অস্বীকার করে, আর সাক্ষীরা তাদের কথা খণ্ডন করে। দ্বিতীয়টিতে তারা বরং আরেকটা সুযোগ চায়, আর শুধু সময়ের কারণেই তা ফিরিয়ে দেওয়া হয়। সা'দীর বর্ণনায় প্রথম আরজি ব্যর্থ, কারণ তা মিথ্যা। দ্বিতীয়টি ব্যর্থ, কারণ তা দেরিতে। ধরা পড়া মানুষ সাধারণত দুভাবেই কথা বলে: দোষ আমার ছিল না, অথবা আমাকে আরেকবার সুযোগ দিন। দুই ক্ষেত্র মিলে এ দুটোকেই ঢেকে ফেলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Verbs, Briefly",
          "bn": "দুই ক্রিয়া, সংক্ষেপে"
        },
        "p": [
          {
            "en": "The verb that opens the verdict has two readings. Al-Qurtubi reports that 'Asim, Hamza and al-Kisa'i read la yanfa'u, with ya, and the rest la tanfa'u, with ta. Al-Baghawi puts it as the reciters of Kufa reading ya here and in Ha Mim al-Mu'min, where Nafi' joins them, while the rest read ta in both places. The other verse he means is 40:52: the Day their excuse will not benefit the wrongdoers. Neither commentator draws any difference of meaning from the two readings.",
            "bn": "রায়ের শুরুর ক্রিয়াটি দুইভাবে পড়া হয়। কুরতুবী জানান, আসিম, হামযা ও কিসাঈ পড়েছেন 'লা ইয়ানফাউ', ইয়া দিয়ে, আর বাকিরা 'লা তানফাউ', তা দিয়ে। বাগাভী কথাটা বলেন কূফার কারীদের নামে: তাঁরা এখানে আর হা-মীম আল-মুমিন সূরায় ইয়া দিয়ে পড়েছেন, আর ওই সূরায় নাফি' তাঁদের সঙ্গে যোগ দেন। বাকিরা দুই জায়গাতেই পড়েছেন তা দিয়ে। তিনি যে আয়াতের কথা বলছেন, সেটি ৪০:৫২: যেদিন যালিমদের ওজর-আপত্তি কোনো উপকারে আসবে না। এই দুই কিরাআত থেকে অর্থের কোনো তফাত তাঁদের কেউই টানেননি।"
          },
          {
            "en": "The closing verb, yusta'tabun, is discussed at length at 16:84 and 45:35, so this article keeps it to a sentence: Ibn Kathir reads it as their not being returned to the world, citing 41:24; al-Baghawi as neither amends nor a return being asked of them in the Hereafter; al-Muyassar as their not being asked to please Allah; and at-Tabari as their not being asked, that Day, to turn back from what they used to deny. Ending on it, the verse shuts two doors. The first clause shuts what they bring; the second shuts what might be asked of them.",
            "bn": "শেষ ক্রিয়া ইউসতা'তাবূন নিয়ে বিস্তারিত আলোচনা আছে ১৬:৮৪ ও ৪৫:৩৫ আয়াতে, তাই এখানে সংক্ষেপে বলা হলো। ইবন কাসীরের মতে এর অর্থ, তাদের দুনিয়ায় ফেরত পাঠানো হবে না, আর তিনি সঙ্গে আনেন ৪১:২৪ আয়াত। বাগাভীর মতে, আখিরাতে তাদের কাছে সন্তুষ্ট করার চেষ্টাও চাওয়া হবে না, ফিরে আসাও না। মুয়াসসারের মতে, আল্লাহকে সন্তুষ্ট করার কিছু তাদের কাছে চাওয়া হবে না। তাবারীর মতে, দুনিয়াতে যা তারা মিথ্যা বলত, সেদিন তা থেকে ফিরে আসতে তাদের বলা হবে না। এ ক্রিয়ায় শেষ হয়ে আয়াত দুই দরজাই বন্ধ করে দেয়। প্রথম বাক্যাংশ বন্ধ করে তারা যা নিয়ে আসে, দ্বিতীয়টি বন্ধ করে তাদের কাছে যা চাওয়া যেত।"
          }
        ]
      },
      {
        "h": {
          "en": "While Excuses Still Count",
          "bn": "ওজরের সময় থাকতে থাকতে"
        },
        "p": [
          {
            "en": "Read from this side of that Day, the verse is a warning about timing. As-Sa'di's phrase, the time of excuse has passed, draws a border, and the reader still stands on the near side of it. Al-Muyassar names what will no longer be asked of the wrongdoers then: to please Allah by repentance and obedience. On that Day it is not asked. Here, before the border, it is still the road. The verse says what will not benefit, and leaves the reader to see what still can.",
            "bn": "সেই দিনের এপার থেকে পড়লে আয়াতটা সময় নিয়ে এক সতর্কবার্তা। সা'দীর কথা, ওজরের সময় পার হয়ে গেছে, একটা সীমারেখা টেনে দেয়। পাঠক এখনো সেই রেখার এপারে দাঁড়িয়ে। মুয়াসসার বলে দেন, সেদিন যালিমদের কাছে কী আর চাওয়া হবে না: তওবা আর আনুগত্য দিয়ে আল্লাহকে সন্তুষ্ট করা। সেদিন তা চাওয়া হবে না। কিন্তু এপারে, সীমারেখার আগে, পথ এখনো সেটাই। আয়াত বলে দেয় কী কাজে আসবে না। কী এখনো কাজে আসে, তা দেখে নেওয়ার ভার পাঠকের।"
          },
          {
            "en": "The verses around this verse keep returning to knowing. The reply in 30:56 says, you did not know. The excuse at-Tabari records says, we did not know. And 30:59 speaks of those who do not know, whose hearts Allah seals. Between them, 30:58 stands on this side of the Day: We have certainly presented to the people in this Qur'an every kind of example. The examples are given now, while learning from them is still possible. The plain question for the reader is which of them he has not yet stopped to learn.",
            "bn": "এ আয়াতের আশপাশের আয়াতগুলো বারবার ফিরে আসে জানার প্রসঙ্গে। ৩০:৫৬ আয়াতের জবাব বলে, তোমরা জানতে না। তাবারীর উদ্ধৃত ওজর বলে, আমরা জানতাম না। আর ৩০:৫৯ আয়াত বলে তাদের কথা, যাদের জ্ঞান নেই, আল্লাহ যাদের হৃদয় মোহরাঙ্কিত করে দেন। এদের মাঝখানে ৩০:৫৮ আয়াত দাঁড়িয়ে আছে সেই দিনের এপারে: আমি মানুষদের জন্য এ কুরআনে যাবতীয় দৃষ্টান্ত বর্ণনা করেছি। দৃষ্টান্তগুলো দেওয়া হচ্ছে এখনই, যখন তা থেকে শেখা এখনো সম্ভব। পাঠকের সামনে সোজা প্রশ্ন: এর কোনটা আমি এখনো থেমে শিখে নিইনি?"
          },
          {
            "en": "There is a smaller lesson here about excuses between people. After a fault, the excuse is often the first thing offered, and the repair comes later, if it comes at all. The verse shows a court in which that order no longer works: the excuse is heard, and it does not help. A reader who takes the verse to heart can practise the reverse order now, setting the wrong right first and explaining afterwards, if explaining is still needed. The habit costs little here, and the verse points toward it without commanding it.",
            "bn": "মানুষে মানুষে ওজরের ব্যাপারেও এখানে ছোট একটা শিক্ষা আছে। কোনো ভুলের পর প্রায়ই সবার আগে আসে ওজর, শুধরানো আসে পরে, যদি আদৌ আসে। আয়াতটি এমন এক আদালতের ছবি দেখায়, যেখানে এই ক্রম আর চলে না: ওজর শোনা হয়, কিন্তু কাজে আসে না। আয়াতটিকে যিনি মনে গেঁথে নেন, তিনি এখনই উল্টো ক্রমটা অভ্যাস করতে পারেন। আগে ভুলটা শুধরে নেওয়া, তারপর দরকার থাকলে ব্যাখ্যা। দুনিয়াতে এ অভ্যাসের দাম সামান্য। আয়াত হুকুম দিয়ে নয়, ইঙ্গিতে এর দিকে ডাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Describing, Not Naming Anyone",
          "bn": "বর্ণনা, কারও নামে রায় নয়"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, and this article quotes none. Nor do they give an occasion of revelation, so the verse is read in its place in the scene. What it describes is the end of those it calls alladhina zalamu, whom at-Tabari identifies as those who denied the Raising in the world. It describes them on that Day and under that Day's terms. It licenses nothing against any living person or community, and no reader may hang its description on anyone.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, এ লেখাও কোনো হাদীস উদ্ধৃত করছে না। শানে নুযূলও সেগুলোতে নেই, তাই আয়াতটিকে পড়া হয়েছে দৃশ্যের ভেতরে তার নিজের জায়গায়। আয়াত বর্ণনা করে আল্লাযীনা যালামূ, অন্যায় যারা করেছে, তাদের পরিণতি। তাবারী তাদের চিহ্নিত করেন দুনিয়াতে পুনরুত্থান অস্বীকারকারী হিসেবে। বর্ণনাটা সেই দিনের, সেই দিনের শর্তে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে আয়াত কিছুরই অনুমতি দেয় না, আর এ বর্ণনা কারও গায়ে সেঁটে দেওয়ার অধিকারও কোনো পাঠকের নেই।"
          },
          {
            "en": "No reader is in a position to decide whose excuse will fail on that Day, since the verse gives that knowledge to no one. What it gives the reader is a look at his own habits while the time of excuse is still open. The scene of 30:55 to 30:57 ends in a closed exchange, but the surah does not end there. It turns back to the Qur'an's examples, and finally, in 30:60, to patience and the truth of Allah's promise.",
            "bn": "সেদিন কার ওজর ব্যর্থ হবে, তা ঠিক করার অবস্থানে কোনো পাঠক নেই, কারণ আয়াত এ জ্ঞান কাউকে দেয়নি। পাঠককে আয়াত দেয় নিজের অভ্যাসের দিকে তাকানোর সুযোগ, ওজরের সময় যতক্ষণ খোলা আছে। ৩০:৫৫ থেকে ৩০:৫৭ পর্যন্ত দৃশ্যটা শেষ হয় একটা বন্ধ কথোপকথনে। কিন্তু সূরা সেখানে থামে না। ফিরে যায় কুরআনের দৃষ্টান্তের দিকে, আর শেষে ৩০:৬০ আয়াতে ধৈর্য আর আল্লাহর ওয়াদার সত্যতার দিকে।"
          }
        ]
      }
    ]
  },
  "30:60": {
    "sections": [
      {
        "h": {
          "en": "The Last Verse of ar-Rum",
          "bn": "সূরা রূমের শেষ আয়াত"
        },
        "p": [
          {
            "en": "Fa-sbir inna wa'da llahi haqqun wa la yastakhiffannaka lladhina la yuqinun: so be patient, the promise of Allah is truth, and let not those who have no certainty make you light. This is the sixtieth and last verse of ar-Rum, and its first letter, the fa, ties it to what was just said. Ibn Kathir reads it that way. He quotes 30:59 and this verse as one passage, thus does Allah seal the hearts of those who do not know, so be patient, and explains them together.",
            "bn": "ফাসবির ইন্না ওয়া'দাল্লাহি হাক্কুন ওয়ালা ইয়াসতাখিফফান্নাকাল্লাযীনা লা ইউকিনূন: অতএব ধৈর্য ধরো, আল্লাহর ওয়াদা সত্য, আর যাদের দৃঢ় বিশ্বাস নেই তারা যেন তোমাকে হালকা করে না ফেলে। সূরা রূমের ষাটতম ও শেষ আয়াত এটি। শুরুর 'ফা' অক্ষরটি একে ঠিক আগের কথার সঙ্গে বেঁধে দেয়। ইবন কাসীরও এভাবেই পড়েন। ৩০:৫৯ আর এই আয়াত তিনি একসঙ্গে উদ্ধৃত করেন, যেন একটাই বক্তব্য: এভাবেই আল্লাহ যারা জানে না তাদের হৃদয়ে মোহর মেরে দেন, অতএব ধৈর্য ধরো। ব্যাখ্যাও দেন দুটির একসঙ্গে।"
          },
          {
            "en": "The two verses before it set the scene. In the abridged English Ibn Kathir, 30:58 means that the truth has been explained and made clear, with parables set out so that people may understand it and follow it. Yet if a sign came to them, the disbelievers would call it magic and falsehood, as they did when the moon was split. He pairs this with 10:96 and 10:97: those against whom the word of your Lord has come true will not believe, even if every sign comes to them. The command to be patient comes after that.",
            "bn": "আগের দুটি আয়াত প্রেক্ষাপট তৈরি করে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীরে ৩০:৫৮-এর অর্থ এই: সত্যকে ব্যাখ্যা করে স্পষ্ট করা হয়েছে, দৃষ্টান্ত দেওয়া হয়েছে, যাতে মানুষ বোঝে আর মেনে চলে। তবু কোনো নিদর্শন এলে কাফিররা একে জাদু আর বাতিল বলেই চালিয়ে দিত, যেমন চাঁদ দ্বিখণ্ডিত হওয়ার সময় বলেছিল। এর পাশে তিনি রাখেন ১০:৯৬ ও ১০:৯৭: যাদের উপর তোমার রবের বাণী সত্য হয়ে গেছে তারা ঈমান আনবে না, সব নিদর্শন তাদের কাছে এলেও না। ধৈর্যের আদেশ আসে এরপরই।"
          }
        ]
      },
      {
        "h": {
          "en": "Patience With What",
          "bn": "ধৈর্য কীসের উপর"
        },
        "p": [
          {
            "en": "Fa-sbir is one word, addressed to the Prophet ﷺ, and the commentators supply its object. At-Tabari: be patient, O Muhammad, with the harm that reaches you from them, and convey to them the message of your Lord. Ibn Kathir: be patient with their opposition and their stubbornness. The Muyassar: with the harm your people do you and their denial of you. Al-Qurtubi keeps it shortest, be patient with their harm. In all four the patience faces outward, towards what other people are doing.",
            "bn": "ফাসবির একটিমাত্র শব্দ, বলা হয়েছে নবী ﷺ-কে। কীসের উপর ধৈর্য, সেটা জুড়ে দেন তাফসীরকারেরা। তাবারী বলেন: হে মুহাম্মাদ, তাদের পক্ষ থেকে যে কষ্ট আসে তাতে ধৈর্য ধরুন, আর তাদের কাছে রবের রিসালাত পৌঁছে দিন। ইবন কাসীর বলেন: তাদের বিরোধিতা আর একগুঁয়েমির উপর ধৈর্য ধরুন। মুয়াসসারের ভাষায়: কওমের দেওয়া কষ্ট আর তাদের অস্বীকারের উপর। কুরতুবী সবচেয়ে সংক্ষেপে বলেন, তাদের কষ্টের উপর ধৈর্য ধরুন। চারজনের কাছেই ধৈর্যের মুখ বাইরের দিকে, অন্যরা যা করছে সেদিকে।"
          },
          {
            "en": "As-Sa'di turns the object around. Be patient, he writes, with what you were commanded and with calling them to Allah, and if you see them turning away, let that not hold you back. Patience here is first a staying power at one's own task. At-Tabari's gloss already holds both halves, since his 'be patient' is followed by 'and convey'. Al-Qurtubi adds that the address is to the Prophet ﷺ and what is meant is his community, so whoever carries the same message is spoken to here.",
            "bn": "সা'দী বিষয়টা উল্টো দিক থেকে দেখেন। তাঁর কথায়: আপনাকে যা আদেশ করা হয়েছে তার উপর, আর তাদের আল্লাহর দিকে ডাকার কাজে ধৈর্য ধরুন। তারা মুখ ফিরিয়ে নিচ্ছে দেখলেও তা যেন আপনাকে থামিয়ে না দেয়। এখানে ধৈর্য আগে নিজের কাজে টিকে থাকার শক্তি। তাবারীর ব্যাখ্যায়ও দুটো দিকই আছে, কারণ তাঁর 'ধৈর্য ধরুন'-এর পরেই আসে 'পৌঁছে দিন'। কুরতুবী যোগ করেন, সম্বোধন নবী ﷺ-কে, কিন্তু উদ্দেশ্য তাঁর উম্মত। তাই একই বার্তা যে বহন করে, এ আয়াত তাকেও বলছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Promise Is Meant",
          "bn": "কোন ওয়াদার কথা"
        },
        "p": [
          {
            "en": "Inna wa'da llahi haqq: the promise of Allah is truth. At-Tabari names its content fully: the promise Allah made you of victory over them, of triumph over them, and of establishing you, your companions and your followers in the land. Al-Baghawi: in His helping you and making you prevail over your enemy. Al-Qurtubi: Allah will help you. For these three the promise is near and historical, the outcome of the struggle with the people who called every sign falsehood.",
            "bn": "ইন্না ওয়া'দাল্লাহি হাক্ক: আল্লাহর ওয়াদা সত্য। ওয়াদার বিষয়বস্তু তাবারী পুরোটা খুলে বলেন: তাদের বিরুদ্ধে সাহায্য, তাদের উপর বিজয়, আর আপনাকে, আপনার সাহাবিদের ও অনুসারীদের জমিনে প্রতিষ্ঠিত করার যে ওয়াদা আল্লাহ দিয়েছেন। বাগাভী বলেন: আপনাকে সাহায্য করা আর শত্রুর উপর বিজয়ী করার ওয়াদা। কুরতুবীর কথায়: আল্লাহ আপনাকে সাহায্য করবেন। এই তিনজনের কাছে ওয়াদাটা কাছের, ইতিহাসের মাটিতে ঘটার মতো। যারা প্রতিটি নিদর্শনকে বাতিল বলত, তাদের সঙ্গে লড়াইয়ের পরিণতি।"
          },
          {
            "en": "Ibn Kathir extends it. Allah will fulfil what He promised you of His help, and will make the good outcome, al-'aqiba, yours and your followers', in this world and the Hereafter. The Muyassar lists victory, establishment and reward, so that thawab, paid in the next life, stands beside the worldly items. As-Sa'di names no content at all; for him the clause works on the person who waits, a point taken up below. The readings differ in reach, not in direction.",
            "bn": "ইবন কাসীর ওয়াদাটাকে আরও বিস্তৃত করেন। আল্লাহ আপনাকে সাহায্যের যে ওয়াদা দিয়েছেন তা পূরণ করবেন, আর শেষ পরিণতি, আল-আকিবা, আপনার ও আপনার অনুসারীদের পক্ষে রাখবেন, দুনিয়াতেও, আখিরাতেও। মুয়াসসার তিনটি জিনিস গোনে: সাহায্য, প্রতিষ্ঠা আর সওয়াব। সওয়াব মেলে পরকালে, তাই দুনিয়ার প্রাপ্তির পাশে সেটাও জায়গা পায়। সা'দী ওয়াদার কোনো বিষয়বস্তুই বলেন না। তাঁর কাছে এ বাক্য কাজ করে অপেক্ষমাণ মানুষটির ভেতরে, সে কথা সামনে আসছে। ব্যাখ্যাগুলোর পার্থক্য পরিসরে, দিকে নয়।"
          },
          {
            "en": "The phrase has sounded once before in this surah. At 30:6, after the promise of 30:2 to 30:4 that the defeated Romans would overcome within a few years, the surah said: the promise of Allah, Allah does not break His promise, but most people do not know. That opening is treated under 30:3. None of the commentators fetched for this verse draws a line back to it; the echo is the text's own, noted here without their support.",
            "bn": "শব্দবন্ধটি এই সূরায় আগেও একবার এসেছে। ৩০:২ থেকে ৩০:৪ আয়াতে ওয়াদা ছিল, পরাজিত রোমানরা কয়েক বছরের মধ্যে বিজয়ী হবে। তারপর ৩০:৬ বলেছিল: এ আল্লাহর ওয়াদা, আল্লাহ তাঁর ওয়াদা ভঙ্গ করেন না, কিন্তু বেশিরভাগ মানুষ জানে না। সূরার সেই সূচনা নিয়ে আলোচনা আছে ৩০:৩-এর অধীনে। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই শেষ আয়াত থেকে সেদিকে রেখা টানে না। প্রতিধ্বনিটা কুরআনের নিজের পাঠে, তাঁদের সমর্থন ছাড়াই এখানে উল্লেখ করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verb That Makes You Light",
          "bn": "যে ক্রিয়া মানুষকে হালকা করে"
        },
        "p": [
          {
            "en": "Wa la yastakhiffannaka: let them not make you light. At-Tabari: let not these people make light of your forbearance and your judgment, hilmaka wa ra'yaka, and so hold you back from Allah's command and from conveying the message He charged you with. Al-Baghawi first glosses it la yastajhilannaka, let them not carry you into ignorance and into following them in error, then adds under 'it is said' at-Tabari's sense: let them not make light of your judgment and forbearance.",
            "bn": "ওয়ালা ইয়াসতাখিফফান্নাকা: তারা যেন তোমাকে হালকা করে না ফেলে। তাবারী বলেন: এরা যেন আপনার সহনশীলতা আর বিচারবুদ্ধিকে, হিলমাকা ওয়া রা'য়াকা, তুচ্ছ করে না ফেলে। তাহলে তারা আপনাকে আল্লাহর আদেশ থেকে, আর তাঁর দেওয়া দায়িত্ব অনুযায়ী রিসালাত পৌঁছানো থেকে পিছিয়ে দেবে। বাগাভী প্রথমে এর অর্থ করেন লা ইয়াসতাজহিলান্নাকা: তারা যেন আপনাকে মূর্খতার দিকে আর পথভ্রষ্টতায় তাদের অনুসরণের দিকে টেনে না নেয়। তারপর 'বলা হয়' বলে তাবারীর অর্থটিও আনেন: তারা যেন আপনার বিচারবুদ্ধি ও সহনশীলতাকে হালকা না করে।"
          },
          {
            "en": "Al-Qurtubi and the Muyassar use a third verb: la yastafizzannaka 'an dinika, let them not stir you up and away from your religion. Al-Qurtubi also gives the usage: one says istakhaffa fulanun fulanan when a man takes another for a fool until he brings him to follow him in error. The verb holds a sequence, first judged light, then moved, then following. Ibn Kathir states the remedy instead: stand firm on what Allah sent you with, for it is the truth, and all of truth is confined to it.",
            "bn": "কুরতুবী ও মুয়াসসার তৃতীয় একটি ক্রিয়া ব্যবহার করেন: লা ইয়াসতাফিযযান্নাকা আন দীনিকা, তারা যেন আপনাকে উসকে দিয়ে দীন থেকে সরিয়ে না দেয়। কুরতুবী শব্দটির প্রয়োগও দেখান: কেউ কাউকে বোকা ঠাউরে শেষ পর্যন্ত পথভ্রষ্টতায় নিজের পেছনে টেনে নিলে আরবরা বলে, ইসতাখাফফা ফুলানুন ফুলানান। ক্রিয়াটির ভেতরে তাই একটা ধারাবাহিকতা আছে। আগে হালকা ভাবা, তারপর নাড়িয়ে দেওয়া, শেষে পেছনে টেনে নেওয়া। ইবন কাসীর বিপদের বদলে প্রতিকারের কথা বলেন: আল্লাহ আপনাকে যা দিয়ে পাঠিয়েছেন তাতে অটল থাকুন, কারণ সেটাই সত্য, আর সমস্ত সত্য তাতেই সীমাবদ্ধ।"
          },
          {
            "en": "Al-Qurtubi notes the grammar as well. The verb is jussive, governed by the prohibition, and strengthened with the heavy nun of emphasis, which builds it on a fatha the way two words are built when they are joined together. Alladhina la yuqinun stands in the nominative, the grammatical subject. The prohibition is formally laid on them, though the verse is spoken to him. No variant reading of the verb appears in the texts fetched for this verse.",
            "bn": "কুরতুবী ব্যাকরণের দিকটাও দেখান। নিষেধের কারণে ক্রিয়াটি জাযম অবস্থায়, আর তাকে জোরালো করেছে ভারী নূনে তাকীদ। ফলে দুটি শব্দ জুড়ে গেলে যেমন হয়, তেমনি ক্রিয়াটি ফাতহার উপর স্থির হয়ে গেছে। আল্লাযীনা লা ইউকিনূন আছে রফ অবস্থায়, অর্থাৎ বাক্যের কর্তা তারাই। কাজেই নিষেধটা বাহ্যত চাপানো হয়েছে তাদের উপর, অথচ কথা বলা হচ্ছে নবী ﷺ-কে। এ আয়াতের জন্য সংগৃহীত লেখাগুলোতে ক্রিয়াটির কোনো ভিন্ন কিরাআত পাওয়া যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Without Certainty",
          "bn": "যাদের ইয়াকীন নেই"
        },
        "p": [
          {
            "en": "Alladhina la yuqinun: those who are not certain. Certain of what? At-Tabari: the polytheists who have no certainty of the Return and do not believe in the resurrection after death. Al-Baghawi: of the resurrection and the reckoning. The Muyassar: of the appointed meeting, the resurrection and the recompense. Their reading fits the scene the surah has just painted in 30:55 to 30:57, where the Hour arrives and those given knowledge and faith say: this is the Day of Resurrection, but you did not know.",
            "bn": "আল্লাযীনা লা ইউকিনূন: যারা দৃঢ় বিশ্বাস রাখে না। কীসের উপর বিশ্বাস? তাবারী বলেন: সেই মুশরিকরা, যাদের আখিরাতে ফিরে যাওয়ার ইয়াকীন নেই, মৃত্যুর পর পুনরুত্থানে যারা বিশ্বাস করে না। বাগাভীর কথায়: পুনরুত্থান আর হিসাবের উপর। মুয়াসসার বলে: নির্ধারিত সাক্ষাৎ, পুনরুত্থান আর প্রতিদানের উপর। ৩০:৫৫ থেকে ৩০:৫৭ আয়াতে সূরাটি এইমাত্র যে দৃশ্য এঁকেছে, তাঁদের ব্যাখ্যা তার সঙ্গে মেলে। সেখানে কিয়ামত এসে পড়ে, আর যাদের জ্ঞান ও ঈমান দেওয়া হয়েছিল তারা বলে: এই তো পুনরুত্থানের দিন, কিন্তু তোমরা জানতে না।"
          },
          {
            "en": "Al-Qurtubi records, with the distancing word qila, it is said, that the one meant is an-Nadr ibn al-Harith. He gives no source, and no other commentator fetched here names anyone. As-Sa'di describes a condition rather than a person: those whose faith has weakened and whose certainty has grown small, so that their minds became light and their patience little. On his reading the phrase is less about who lacked certainty than about what its lack does to a person.",
            "bn": "কুরতুবী 'কীলা', অর্থাৎ 'বলা হয়', এই দূরত্ব রাখা শব্দ দিয়ে উল্লেখ করেন যে এখানে উদ্দেশ্য নাদর ইবনুল হারিস। কোনো সূত্র তিনি দেন না, আর এখানে দেখা অন্য কোনো তাফসীরকার কারও নাম নেন না। সা'দী কোনো ব্যক্তির বদলে একটা অবস্থার বর্ণনা দেন: যাদের ঈমান দুর্বল হয়ে গেছে, ইয়াকীন কমে গেছে, ফলে বুদ্ধি হালকা হয়ে গেছে আর ধৈর্য কমে গেছে। তাঁর পাঠে প্রশ্নটা কার ইয়াকীন ছিল না তা নয়। প্রশ্ন হলো, ইয়াকীনের অভাব মানুষকে কী বানিয়ে দেয়।"
          },
          {
            "en": "This needs saying plainly. The verse describes, as the commentators explain it, those who denied the resurrection and opposed the Prophet ﷺ in his own time, and the description is Allah's. It licenses nothing against any living person or community: no labelling of a neighbour, a relative or a group as 'those without certainty', and no leave to treat anyone with contempt. Its instruction runs inward, towards guarding the reader's own steadiness.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। তাফসীরকারদের ব্যাখ্যা অনুযায়ী আয়াতটি বর্ণনা দেয় তাদের, যারা নবী ﷺ-এর নিজের যুগে পুনরুত্থান অস্বীকার করত আর তাঁর বিরোধিতা করত। বর্ণনাটা আল্লাহর। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। প্রতিবেশী, আত্মীয় বা কোনো দলকে 'যাদের ইয়াকীন নেই' বলে দাগিয়ে দেওয়ার অনুমতি নেই, কাউকে তুচ্ছ করার অনুমতিও নেই। আয়াতের নির্দেশ ভেতরের দিকে: নিজের দৃঢ়তা রক্ষা করা।"
          }
        ]
      },
      {
        "h": {
          "en": "Kernel and Husk",
          "bn": "শাঁস আর খোসা"
        },
        "p": [
          {
            "en": "As-Sa'di gives the fullest account of how the lightening happens. Beware, he writes, lest these people make you light; unless you keep them in mind and stay on guard against them, they will make you light and carry you into not standing firm on the commands and prohibitions. Then a sharp observation: the self helps them in this, because it seeks to resemble others and to agree with them. The danger he names is not an argument that defeats you. It is the wish to fit in.",
            "bn": "মানুষ কীভাবে হালকা হয়ে যায়, তার সবচেয়ে পূর্ণ বিবরণ দেন সা'দী। তিনি লেখেন: সাবধান, এরা যেন আপনাকে হালকা করে না ফেলে। আপনি যদি তাদের ব্যাপারে সজাগ না থাকেন, তাদের থেকে সতর্ক না থাকেন, তাহলে তারা আপনাকে হালকা করে ফেলবে। আদেশ-নিষেধের উপর অটল না থাকার দিকে টেনে নেবে। তারপর একটা তীক্ষ্ণ পর্যবেক্ষণ: এ কাজে নফস তাদের সাহায্য করে, কারণ নফস অন্যের মতো হতে চায়, অন্যের সঙ্গে মিলে যেতে চায়। তিনি যে বিপদের কথা বলেন, তা হারিয়ে দেওয়ার মতো কোনো যুক্তি নয়। বিপদটা দলে মিশে যাওয়ার ইচ্ছা।"
          },
          {
            "en": "From this he draws a rule. Every believer who is certain and steady of mind finds patience easy, and everyone weak in certainty is weak in mind and light. The first, he says, is like the kernel and the second like the husks, and Allah is the One whose help is sought. In his reading the two halves of the verse meet. Patience is commanded in the first half, and certainty, named by its absence in the second, is what makes that patience bearable.",
            "bn": "এখান থেকে তিনি একটা নিয়ম টানেন। যে মুমিনের ইয়াকীন আছে, যার বুদ্ধি স্থির, তার জন্য ধৈর্য সহজ। আর যার ইয়াকীন দুর্বল, তার বুদ্ধিও দুর্বল, হালকা। প্রথমজন শাঁসের মতো, দ্বিতীয়জন খোসার মতো, আর আল্লাহই সাহায্যস্থল। তাঁর পাঠে আয়াতের দুই অংশ এসে মেলে। প্রথম অংশে ধৈর্যের আদেশ। দ্বিতীয় অংশে ইয়াকীনের কথা এসেছে তার অভাবের নাম ধরে, আর এই ইয়াকীনই ধৈর্যকে বহনযোগ্য করে।"
          },
          {
            "en": "His comment on the middle clause makes the same link. The promise of Allah is true, without doubt, and this, he says, is among the things that help patience. When a servant knows that his deed is not lost, that he will find it complete, the hardships he meets become light to him, every difficulty eases, and he counts even much of his work as little. Certainty about the promise gives a person weight; doubt about it leaves him easy to push.",
            "bn": "মাঝের বাক্যটি নিয়ে তাঁর মন্তব্যও একই সূত্রে বাঁধা। আল্লাহর ওয়াদা সত্য, তাতে কোনো সন্দেহ নেই, আর তাঁর মতে এটা ধৈর্যে সাহায্য করে এমন জিনিসগুলোর একটি। বান্দা যখন জানে তার আমল বৃথা যাবে না, পুরোটাই সে ফিরে পাবে, তখন সামনে আসা কষ্টগুলো তার কাছে সহজ হয়ে যায়। প্রতিটি কঠিন কাজ সহজ হয়, আর নিজের অনেক আমলকেও সে সামান্য মনে করে। ওয়াদার উপর ইয়াকীন মানুষকে ভার দেয়। সন্দেহ তাকে এমন হালকা রাখে যে সহজেই ঠেলে সরানো যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "An Answer Inside the Prayer",
          "bn": "নামাযের ভেতরেই জবাব"
        },
        "p": [
          {
            "en": "At-Tabari and Ibn Kathir both close their commentary on ar-Rum with a report about 'Ali (RA). In the version at-Tabari gives from Qatada, a man of the Khawarij, behind 'Ali in the dawn prayer, called out 39:65: it has been revealed to you and to those before you that if you associate others with Allah your deeds will come to nothing and you will be among the losers. 'Ali listened in silence until he understood, then answered him, still in the prayer, with this verse.",
            "bn": "তাবারী ও ইবন কাসীর দুজনেই সূরা রূমের তাফসীর শেষ করেন আলী (রাঃ)-কে নিয়ে একটি বর্ণনা দিয়ে। কাতাদা থেকে তাবারী যে রূপটি আনেন, তাতে আছে: ফজরের নামাযে আলী (রাঃ)-এর পেছনে খারিজিদের এক লোক উচ্চস্বরে ৩৯:৬৫ পড়ে উঠল: তোমার প্রতি ও তোমার পূর্ববর্তীদের প্রতি ওহী পাঠানো হয়েছে যে, তুমি শিরক করলে তোমার আমল নিষ্ফল হবে আর তুমি ক্ষতিগ্রস্তদের একজন হবে। আলী (রাঃ) চুপ করে শুনলেন, যতক্ষণ না কথাটা বুঝলেন। তারপর নামাযের ভেতরেই এই আয়াত পড়ে তাকে জবাব দিলেন।"
          },
          {
            "en": "At-Tabari gives it through three chains, and Ibn Kathir adds another through Ibn Abi Hatim, all with the same core: a charge of shirk thrown at 'Ali in the middle of the prayer, and this verse given back in reply. Neither commentator grades the report. It is recorded here as they give it, a report of how the verse was used, not of why it was revealed. In it the verse does what it says: it answers a provocation without letting it move the man at prayer.",
            "bn": "তাবারী বর্ণনাটি আনেন তিনটি সনদে, আর ইবন কাসীর ইবন আবী হাতিমের সূত্রে আরেকটি যোগ করেন। সবগুলোর মূল কথা এক: নামাযের মাঝখানে আলী (রাঃ)-এর দিকে শিরকের অভিযোগ ছুড়ে দেওয়া হলো, আর জবাবে ফিরে এল এই আয়াত। দুজনের কেউই বর্ণনাটির মান নির্ণয় করেননি। তাঁরা যেভাবে এনেছেন এখানে সেভাবেই রাখা হলো। এটি আয়াতটি কীভাবে ব্যবহৃত হয়েছিল তার বর্ণনা, কেন নাযিল হয়েছিল তার নয়। এখানে আয়াতটি ঠিক নিজের কথামতো কাজ করে: উসকানির জবাব দেয়, কিন্তু নামাযরত মানুষটিকে নড়তে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Surah Read at Dawn",
          "bn": "ফজরে পড়া সূরা"
        },
        "p": [
          {
            "en": "No hadith is attached to this verse in the commentaries fetched for it. Ibn Kathir does end the surah with a report about ar-Rum as a whole. Sunan an-Nasa'i (947) has it from Shabib Abi Rawh, from a man among the Companions: the Prophet ﷺ prayed Subh and recited Ar-Rum, but he stumbled in his recitation. When he had finished praying he said: 'What is the matter with people who pray with us without purifying themselves properly? Those people make us stumble in reciting Quran.'",
            "bn": "এ আয়াতের জন্য দেখা তাফসীরগুলোতে আয়াতটির সঙ্গে কোনো হাদীস জুড়ে দেওয়া নেই। তবে ইবন কাসীর সূরাটি শেষ করেন পুরো সূরা রূম নিয়ে একটি বর্ণনা দিয়ে। সুনান নাসাঈ (৯৪৭) বর্ণনাটি এনেছে শাবীব আবী রাওহ থেকে, তিনি এক সাহাবি থেকে: নবী ﷺ ফজরের নামায পড়ালেন এবং সূরা রূম পড়লেন, কিন্তু তিলাওয়াতে আটকে গেলেন। নামায শেষ করে তিনি বললেন: 'লোকদের কী হলো যে তারা ঠিকমতো পবিত্রতা অর্জন না করেই আমাদের সঙ্গে নামায পড়ে? এরাই কুরআন তিলাওয়াতে আমাদের আটকে দেয়।'"
          },
          {
            "en": "Ibn Kathir cites it from Imam Ahmad in close wording and says its chain is hasan and its text hasan; the an-Nasa'i text consulted shows no grading. He finds a remarkable point in it: the Prophet ﷺ was affected by the faulty wudu of some of those he led, which shows that the follower's prayer is bound to the imam's. The report belongs to the surah, not to this verse, and stands here only because Ibn Kathir places it at the surah's end.",
            "bn": "ইবন কাসীর কাছাকাছি শব্দে বর্ণনাটি আনেন ইমাম আহমাদ থেকে, আর বলেন এর সনদ হাসান, মতনও হাসান। নাসাঈর যে পাঠ দেখা হয়েছে, তাতে কোনো মান উল্লেখ নেই। ইবন কাসীর এতে একটা বিস্ময়কর দিক খুঁজে পান: যাদের নিয়ে নবী ﷺ নামায পড়াচ্ছিলেন, তাদের কয়েকজনের ত্রুটিপূর্ণ ওযুর প্রভাব তাঁর উপর পড়েছিল। এতে বোঝা যায়, মুক্তাদির নামায ইমামের নামাযের সঙ্গে বাঁধা। বর্ণনাটি সূরার, এ আয়াতের নয়। এখানে আছে শুধু এজন্য যে ইবন কাসীর একে সূরার শেষে রেখেছেন।"
          },
          {
            "en": "Read in order, the verse gives three things and no date: a command to keep going, a promise that is true, and a warning about those who would make the command feel weightless. The commentators fill each part from what they found, victory and reward, forbearance that must not be made light, a thin certainty that spreads. What the verse asks of a reader now is the weight they describe: to stay at the task, keep the promise in view, and notice whose restlessness is moving them.",
            "bn": "ক্রমানুসারে পড়লে আয়াতটি তিনটি জিনিস দেয়, কোনো তারিখ দেয় না। এগিয়ে চলার আদেশ, সত্য এক ওয়াদা, আর তাদের ব্যাপারে সতর্কবাণী, যারা আদেশটাকে ওজনহীন করে দিতে চায়। তাফসীরকারেরা প্রতিটি অংশ ভরেছেন তাঁদের পাওয়া অর্থে। সাহায্য আর সওয়াব, এমন সহনশীলতা যাকে হালকা হতে দেওয়া চলে না, আর এমন দুর্বল ইয়াকীন যা অন্যের মধ্যেও ছড়ায়। আজকের পাঠকের কাছে আয়াতটি চায় সেই ভার। নিজের কাজে টিকে থাকা, ওয়াদাকে চোখের সামনে রাখা, আর খেয়াল করা কার অস্থিরতা তাকে নাড়িয়ে দিচ্ছে।"
          }
        ]
      }
    ]
  }
});
