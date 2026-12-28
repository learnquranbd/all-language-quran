/**
 * Tadabbur long-form articles — surah 33.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "33:1": {
    "sections": [
      {
        "h": {
          "en": "Called by Station, Not Name",
          "bn": "নাম নয়, মর্যাদা ধরে ডাক"
        },
        "p": [
          {
            "en": "Ya ayyuha an-nabiyyu ittaqi Allaha wa la tuti'i al-kafirina wal-munafiqin: O Prophet, fear Allah and do not obey the disbelievers and the hypocrites. Indeed, Allah is ever Knowing and Wise. Al-Qurtubi records that Surat al-Ahzab is Madani by the statement of all of them, and that it came down concerning the hypocrites and the harm they did the Messenger ﷺ, attacking him and his marriages. Ma'arif al-Qur'an adds that most of its subjects concern his person and his special place with Allah.",
            "bn": "ইয়া আইয়ুহান নাবিয়্যু ইত্তাকিল্লাহা ওয়ালা তুতিইল কাফিরীনা ওয়াল মুনাফিকীন: হে নবী, আল্লাহকে ভয় করুন, আর কাফির ও মুনাফিকদের আনুগত্য করবেন না। নিশ্চয় আল্লাহ সর্বজ্ঞ, প্রজ্ঞাময়। কুরতুবী লেখেন, সবার কথামতেই সূরা আহযাব মাদানী। তিনি আরও জানান, সূরাটি নাযিল হয়েছে মুনাফিকদের নিয়ে। তারা রাসূল ﷺ-কে কষ্ট দিত, তাঁর নিন্দা করত, তাঁর বিয়ে নিয়েও খোঁচা দিত। মাআরিফুল কুরআন যোগ করে, সূরার বেশির ভাগ বিষয় তাঁর ব্যক্তিত্ব আর আল্লাহর কাছে তাঁর বিশেষ মর্যাদাকে ঘিরে।"
          },
          {
            "en": "So the surah's first word to him is a title. Ma'arif al-Qur'an notes that the Qur'an calls other prophets by name: ya Adam, ya Nuh, ya Ibrahim, ya Musa. The final Prophet is never addressed by his name, only by a title such as nabiyy or rasul. His name appears in four places, 3:144, 33:40, 47:2 and 48:29, where the purpose was to declare that he is the Messenger of Allah. Ma'arif calls the form of this address a singular honour.",
            "bn": "তাই সূরার প্রথম ডাকটাই একটি উপাধি। মাআরিফুল কুরআন লক্ষ করে, কুরআন অন্য নবীদের নাম ধরে ডাকে: ইয়া আদম, ইয়া নূহ, ইয়া ইবরাহীম, ইয়া মূসা। কিন্তু শেষ নবীকে কোথাও নাম ধরে সম্বোধন করা হয়নি, ডাকা হয়েছে নবী বা রাসূলের মতো উপাধিতে। তাঁর নাম এসেছে চারটি জায়গায়: ৩:১৪৪, ৩৩:৪০, ৪৭:২ ও ৪৮:২৯। সেখানে উদ্দেশ্যই ছিল ঘোষণা করা যে তিনি আল্লাহর রাসূল। মাআরিফ এই সম্বোধনকে এক অনন্য সম্মান বলে।"
          },
          {
            "en": "As-Sa'di hears the whole title in the call: O you on whom Allah bestowed prophethood, whom He singled out with His revelation and preferred over the rest of creation. Then he turns the title into a duty. Thank your Lord's favour by practising His taqwa, which you are worthier of than anyone else, and of which more is required of you than of others. The honour and the command arrive together; the higher the station, the heavier what it carries.",
            "bn": "সা'দী এই ডাকে পুরো উপাধিটাই শুনতে পান: হে সেই মানুষ, যাঁকে আল্লাহ নবুওয়াত দিয়ে অনুগ্রহ করেছেন, নিজের ওয়াহীর জন্য বেছে নিয়েছেন, আর সমস্ত সৃষ্টির উপর মর্যাদা দিয়েছেন। তারপর উপাধিটাকেই তিনি দায়িত্বে রূপ দেন। রবের এই নিয়ামতের শোকর আদায় করুন তাকওয়া দিয়ে। এর হকদার আপনিই সবচেয়ে বেশি, আর অন্য কারও চেয়ে আপনার কাছেই এর দাবি বড়। সম্মান আর আদেশ তাই একসঙ্গে আসে। মর্যাদা যত উঁচু, তার বোঝাও তত ভারী।"
          }
        ]
      },
      {
        "h": {
          "en": "Told to Stay Standing",
          "bn": "দাঁড়িয়ে থাকারই আদেশ"
        },
        "p": [
          {
            "en": "Why command the fear of Allah to the one who already lived by it? The Muyassar answers in its first word: dum, persist. Keep to the fear of Allah by acting on His commands and avoiding what He forbade. Al-Baghawi gives the same gloss, dum 'ala at-taqwa, and an everyday image. A man says to someone who is already standing, stand here, meaning stay standing. The command does not suggest the posture was lost; it asks that it be held.",
            "bn": "যিনি আগে থেকেই আল্লাহভীতির উপর জীবন কাটাচ্ছেন, তাঁকে আবার আল্লাহকে ভয় করার আদেশ কেন? মুয়াসসার প্রথম শব্দেই উত্তর দেয়: দুম, অটল থাকুন। আল্লাহর আদেশ মেনে আর তাঁর নিষেধ এড়িয়ে তাকওয়ার উপর টিকে থাকুন। বাগাভীও একই ব্যাখ্যা দেন, দুম আলাত তাকওয়া। সঙ্গে দেন রোজকার কথাবার্তা থেকে একটা উদাহরণ। কেউ দাঁড়িয়ে থাকা লোককে বলে, এখানে দাঁড়াও। মানে, দাঁড়িয়েই থাকো। আদেশটি বোঝায় না যে অবস্থানটা হারিয়ে গিয়েছিল। বোঝায়, সেটা ধরে রাখতে হবে।"
          },
          {
            "en": "Ma'arif al-Qur'an raises the question openly. The Prophet ﷺ was protected from sin, so what was the need for such an order? It answers from Ruh al-Ma'ani: the orders carry the sense of an instruction to abide by this conduct in future as well, as he did in the event concerned. Explaining a point from Ibn Kathir, Ma'arif adds that there was no probability he would do what they asked. None of the fetched commentaries reads the verse as saying he had obeyed them.",
            "bn": "মাআরিফুল কুরআন প্রশ্নটা খোলাখুলি তোলে। নবী ﷺ তো গুনাহ থেকে সুরক্ষিত ছিলেন, তাহলে এমন আদেশের দরকার কী? উত্তর আসে রূহুল মাআনী থেকে: এ আদেশের অর্থ, ঘটনার সময় তিনি যেভাবে চলেছেন, ভবিষ্যতেও সেভাবেই চলবেন। ইবন কাসীরের একটি কথার ব্যাখ্যায় মাআরিফ যোগ করে: তারা যা চাইছিল, তা তিনি করে ফেলবেন, এমন কোনো সম্ভাবনাই ছিল না। এখানে পড়া কোনো তাফসীরই আয়াতটির এমন অর্থ করে না যে তিনি তাদের কথা মেনে নিয়েছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Through Him to Every Believer",
          "bn": "তাঁর মাধ্যমে প্রত্যেক মুমিনের কাছে"
        },
        "p": [
          {
            "en": "Ibn Kathir names the device: tanbih bil-a'la 'ala al-adna, pointing to the lower by way of the higher. If Allah commands His servant and Messenger with this, then those beneath him are all the more bound to follow it. The Muyassar makes the same move in its own words: persist in the fear of Allah, and let the believers follow your example, for they need it more than you do. The command passes through the Prophet ﷺ and lands on everyone.",
            "bn": "ইবন কাসীর কৌশলটার নাম দেন: উঁচুকে দেখিয়ে নিচুকে সতর্ক করা। আল্লাহ যদি তাঁর বান্দা ও রাসূলকেই এ আদেশ দেন, তবে যারা তাঁর চেয়ে নিচে, তাদের উপর এটা মানার দায় আরও বেশি। মুয়াসসার নিজের ভাষায় একই কথা বলে: তাকওয়ার উপর অটল থাকুন, আর মুমিনরা আপনাকে অনুসরণ করুক। কারণ আপনার চেয়ে এর প্রয়োজন তাদেরই বেশি। আদেশটি নবী ﷺ-এর ভেতর দিয়ে গিয়ে সবার কাছে পৌঁছায়।"
          },
          {
            "en": "The commentators weigh the two addressees differently. Al-Baghawi reports, under the words it is said, that the address is to the Prophet ﷺ while the community is what is meant. Al-Qurtubi closes his passage with a view, also introduced by it is said, that the address is to him and to his community together. Ma'arif al-Qur'an cites some commentators: he was protected, but the law is for everyone, so addressing the Messenger himself raised the order's weight. If even he is addressed, who in the community could claim exemption?",
            "bn": "দুই শ্রোতাকে তাফসীরকারেরা আলাদা ওজনে মাপেন। বাগাভী 'বলা হয়' কথাটি দিয়ে একটি মত আনেন: সম্বোধন নবী ﷺ-কে, কিন্তু উদ্দেশ্য উম্মাহ। কুরতুবী আলোচনা শেষ করেন আরেকটি মত দিয়ে, সেটিও 'বলা হয়' বলে: সম্বোধন তাঁকে এবং তাঁর উম্মাহকে, দুজনকেই। মাআরিফুল কুরআন কয়েকজন তাফসীরকারের কথা আনে। তিনি সুরক্ষিত ছিলেন, কিন্তু বিধান সবার জন্য। তাই স্বয়ং রাসূলকে সম্বোধন করায় আদেশের গুরুত্ব বহুগুণ বেড়ে যায়। তিনিই যখন আদেশের লক্ষ্য, উম্মাহর কোন মানুষ নিজেকে এর বাইরে ভাবতে পারে?"
          }
        ]
      },
      {
        "h": {
          "en": "The Fear Being Asked For",
          "bn": "যে ভয় চাওয়া হয়েছে"
        },
        "p": [
          {
            "en": "At-Tabari unpacks ittaqi Allah into its parts: fear Him by obeying Him, by fulfilling what He has made obligatory and the rights He is owed from you, by stopping at what He has forbidden, and by not violating His limits. Al-Qurtubi keeps it to two words, khaf Allah, fear Allah. Ibn Kathir quotes Talq ibn Habib: taqwa is to act in obedience to Allah, on a light from Allah, hoping for Allah's reward, and to leave disobedience to Allah, on a light from Allah, fearing Allah's punishment.",
            "bn": "তাবারী ইত্তাকিল্লাহকে খুলে বলেন অংশে অংশে। তাঁর আনুগত্য করে তাঁকে ভয় করুন। তিনি যা ফরজ করেছেন আর আপনার উপর তাঁর যে হক, তা আদায় করুন। তিনি যা হারাম করেছেন, সেখানে থেমে যান, তাঁর সীমা লঙ্ঘন করবেন না। কুরতুবী রাখেন দুই শব্দে: খাফিল্লাহ, আল্লাহকে ভয় করুন। ইবন কাসীর তালক ইবন হাবীবের কথা উদ্ধৃত করেন: তাকওয়া হলো আল্লাহর দেওয়া আলোয় তাঁর আনুগত্য করা, তাঁর সওয়াবের আশায়। আর আল্লাহর দেওয়া আলোয় তাঁর নাফরমানি ছেড়ে দেওয়া, তাঁর শাস্তির ভয়ে।"
          },
          {
            "en": "As-Sa'di fills the word with the Prophet's own work. Carry out His commands and prohibitions, convey His messages, deliver His revelation to His servants, and give sincere counsel to people. Then he turns to the second half of the verse: let nothing bar you from this aim and no one turn you back from it. In his reading the two commands are one. Taqwa is the mission, and obeying its opponents would be the thing that blocks it.",
            "bn": "সা'দী শব্দটিকে ভরে দেন নবীর নিজের কাজ দিয়ে। আল্লাহর আদেশ-নিষেধ মেনে চলুন, তাঁর বার্তা পৌঁছে দিন, তাঁর বান্দাদের কাছে তাঁর ওয়াহী পৌঁছান, আর মানুষের প্রতি আন্তরিক কল্যাণকামী হোন। তারপর তিনি আসেন আয়াতের দ্বিতীয় অংশে। এই লক্ষ্য থেকে কেউ যেন আপনাকে আটকাতে না পারে, কেউ যেন ফিরিয়ে দিতে না পারে। তাঁর পাঠে দুটি আদেশ আসলে একটাই। তাকওয়াই মিশন। আর এর বিরোধীদের কথা মানা মানে সেই মিশনের পথেই বাধা দাঁড় করানো।"
          },
          {
            "en": "A further reading gives the fear of Allah a pointed object. Al-Baghawi reports ad-Dahhak: the meaning is fear Allah and do not break the covenant between you and them. Ma'arif al-Qur'an reads the first command the same way, as forbidding the breach of a pledge, which it counts as a grave sin. On this reading the verse that forbids obeying opponents opens by protecting their rights under an agreement. Taqwa here guards a promise even toward an enemy.",
            "bn": "আরেকটি ব্যাখ্যায় আল্লাহভীতির একটি নির্দিষ্ট লক্ষ্য আছে। বাগাভী দাহহাকের মত আনেন: অর্থ হলো, আল্লাহকে ভয় করুন, আর আপনার ও তাদের মধ্যে যে চুক্তি আছে, তা ভাঙবেন না। মাআরিফুল কুরআনও প্রথম আদেশকে এভাবেই পড়ে: অঙ্গীকার ভঙ্গ করা নিষেধ, আর তা বড় গুনাহ। এই পাঠে যে আয়াত বিরোধীদের আনুগত্য নিষেধ করছে, তার শুরুটাই চুক্তির ভিত্তিতে পাওয়া তাদের হক রক্ষা করে। এখানে তাকওয়া শত্রুর সঙ্গে দেওয়া কথাও পাহারা দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Obedience Quietly Begins",
          "bn": "আনুগত্য যেখানে চুপচাপ শুরু হয়"
        },
        "p": [
          {
            "en": "Wa la tuti'i, and do not obey. Ibn Kathir explains the obedience forbidden in two short verbs: la tasma' minhum wa la tastashirhum, do not listen to them and do not consult them. At-Tabari says much the same: accept no opinion from them, and do not consult them as if seeking their good counsel, for they are your enemies. Al-Qurtubi adds a limit and a warning: in what you have been forbidden, and do not incline toward them.",
            "bn": "ওয়ালা তুতি', আর আনুগত্য করবেন না। কোন আনুগত্য নিষেধ, ইবন কাসীর তা বোঝান দুটি ছোট ক্রিয়ায়: তাদের কথা শুনবেন না, তাদের সঙ্গে পরামর্শ করবেন না। তাবারীর কথাও প্রায় একই: তাদের কোনো মত গ্রহণ করবেন না, আর হিতাকাঙ্ক্ষী ভেবে তাদের কাছে পরামর্শ চাইবেন না, কারণ তারা আপনার শত্রু। কুরতুবী একটা সীমা আর একটা সতর্কবাণী যোগ করেন: যে বিষয়ে আপনাকে নিষেধ করা হয়েছে, সেখানে তাদের কথা মানবেন না, আর তাদের দিকে ঝুঁকবেন না।"
          },
          {
            "en": "Ma'arif al-Qur'an, explaining Ibn Kathir, draws out why the verse says obey when it means consult. Consultation and frequent sitting together generally end in a disposition that favours accepting what the other side proposes. There was no probability that the Prophet ﷺ would obey them; what is forbidden is the path that leads there. So ita'ah, obedience, names the first steps, since they usually end in acceptance.",
            "bn": "মাআরিফুল কুরআন ইবন কাসীরের ব্যাখ্যা করতে গিয়ে দেখায়, পরামর্শের কথা বলতে আয়াত কেন আনুগত্য শব্দ বেছে নিল। পরামর্শ আর ঘন ঘন একসঙ্গে বসা সাধারণত মনকে এমন জায়গায় নিয়ে যায়, যেখানে অন্য পক্ষের প্রস্তাব মেনে নেওয়ার ঝোঁক তৈরি হয়। নবী ﷺ তাদের আনুগত্য করবেন, এমন সম্ভাবনা ছিল না। নিষেধ করা হয়েছে সেই পথ, যা আনুগত্যের দিকে নিয়ে যায়। তাই প্রথম ধাপগুলোকেই বলা হয়েছে ইতাআত, কারণ এ ধাপগুলোর শেষে সাধারণত মেনে নেওয়াই থাকে।"
          },
          {
            "en": "As-Sa'di marks where the line runs. Do not obey them in those matters that undo taqwa and contradict it, and do not follow their desires, or they will lead you away from what is right. The prohibition is not on hearing any word from another person. It is on handing them the steering of matters that belong to Allah. The believer's question is practical: whose counsel shapes the decisions that touch my religion?",
            "bn": "সীমারেখা কোথায়, সা'দী তা চিহ্নিত করেন। যে বিষয়গুলো তাকওয়াকে ভেঙে দেয়, তার বিপরীতে যায়, সেখানে তাদের আনুগত্য করবেন না। তাদের খেয়ালখুশির পেছনে চলবেন না, তাহলে তারা আপনাকে সঠিক পথ থেকে সরিয়ে নেবে। নিষেধটা অন্য মানুষের কোনো কথা কানে নেওয়ার উপর নয়। নিষেধ হলো, যে বিষয় আল্লাহর, তার হাল তাদের হাতে তুলে দেওয়া। মুমিনের কাছে প্রশ্নটা তাই একেবারে বাস্তব: দ্বীনের সঙ্গে জড়ানো আমার সিদ্ধান্তগুলো কার পরামর্শে গড়ে ওঠে?"
          }
        ]
      },
      {
        "h": {
          "en": "Open Enmity and Hidden Enmity",
          "bn": "প্রকাশ্য শত্রুতা, গোপন শত্রুতা"
        },
        "p": [
          {
            "en": "The verse names two parties, and at-Tabari gives each its typical voice. The disbelievers are those who say to you: drive away your followers from among the weak believers, so that we may sit with you. The hypocrites are those who show you faith in Allah and good counsel, while they spare no effort to corrupt you, your companions and your religion. As-Sa'di draws the same line: one has shown open enmity to Allah and His Messenger; the other has hidden denial and shown its opposite.",
            "bn": "আয়াতটি দুই দলের নাম নেয়, আর তাবারী প্রত্যেকের চেনা কণ্ঠটা তুলে ধরেন। কাফির তারা, যারা আপনাকে বলে: দুর্বল মুমিনদের মধ্যে যারা আপনার অনুসারী, তাদের তাড়িয়ে দিন, তাহলে আমরা আপনার কাছে বসব। মুনাফিক তারা, যারা আপনার সামনে আল্লাহর প্রতি ঈমান আর কল্যাণকামিতা দেখায়। অথচ আপনার, আপনার সাথীদের আর আপনার দ্বীনের ক্ষতি করতে তারা কোনো চেষ্টা বাকি রাখে না। সা'দীও একই রেখা টানেন। একদল আল্লাহ ও তাঁর রাসূলের সঙ্গে শত্রুতা প্রকাশ্যে দেখিয়েছে। অন্যদল অস্বীকার লুকিয়ে রেখে বাইরে উল্টোটা দেখিয়েছে।"
          },
          {
            "en": "Al-Baghawi and al-Qurtubi place the two groups: the disbelievers from the people of Makkah, the hypocrites from the people of Madinah. Ma'arif al-Qur'an asks why the hypocrites need naming at all, since any openly anti-Islamic proposal would make them plain disbelievers. Its answer: they may have spoken in support of the other disbelievers without openly opposing Islam. Hidden enmity rarely announces itself; it speaks as a friend making a sensible suggestion.",
            "bn": "বাগাভী ও কুরতুবী দুই দলের ঠিকানা দেন: কাফিররা মক্কার লোক, মুনাফিকরা মদীনার। মাআরিফুল কুরআন প্রশ্ন তোলে, মুনাফিকদের আলাদা করে নাম নেওয়ার দরকার কী? প্রকাশ্যে ইসলামবিরোধী প্রস্তাব দিলে তো তারা সোজাসুজি কাফিরই হয়ে যেত। উত্তর: হয়তো তারা প্রকাশ্যে ইসলামের বিরোধিতা না করে অন্য কাফিরদের পক্ষে কথা বলেছিল। গোপন শত্রুতা নিজের পরিচয় দিয়ে আসে না। সে আসে বন্ধুর বেশে, যুক্তিসংগত পরামর্শ নিয়ে।"
          },
          {
            "en": "This needs saying plainly. The verse describes two parties as they stood toward the Prophet ﷺ in his own time, and at-Tabari calls them your enemies because of what they did. It licenses nothing against any living person or community. It gives no one the right to brand a fellow Muslim a hypocrite, or to treat non-Muslim neighbours as enemies. Its warning is turned inward: watch whom you let steer your religion. And, on ad-Dahhak's reading, it opens by commanding a kept promise.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নবী ﷺ-এর নিজের সময়ে তাঁর প্রতি দুই দলের অবস্থানের বর্ণনা দেয়। তারা যা করেছিল, তার কারণেই তাবারী তাদের বলেন আপনার শত্রু। জীবিত কোনো মানুষ বা কোনো জনগোষ্ঠীর বিরুদ্ধে আয়াতটি কোনো কিছুরই অনুমতি দেয় না। কোনো মুসলিম ভাইকে মুনাফিক তকমা দেওয়ার অধিকার এ আয়াত কাউকে দেয় না। অমুসলিম প্রতিবেশীকে শত্রু ভাবারও অনুমতি দেয় না। এর সতর্কবাণী নিজের দিকে ফেরানো: দ্বীনের হাল কার হাতে তুলে দিচ্ছেন, খেয়াল রাখুন। আর দাহহাকের পাঠে আয়াতটির শুরুই হয় অঙ্গীকার রক্ষার আদেশ দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Occasions Told Without Chains",
          "bn": "সনদ ছাড়া বর্ণিত প্রেক্ষাপট"
        },
        "p": [
          {
            "en": "Several reports are offered as the occasion of revelation, and none comes with a chain that the fetched commentators grade. Al-Baghawi opens with one about leaders of Quraysh who came to Madinah after Uhud under a guarantee of safety and pressed for a concession over their idols. Al-Qurtubi relays it as told by al-Wahidi, al-Qushayri, ath-Tha'labi and al-Mawardi, with az-Zamakhshari's variant that ties the verse to breaking a truce. Ma'arif al-Qur'an says ath-Tha'labi and al-Wahidi give it with no ascription of authority.",
            "bn": "নাযিলের প্রেক্ষাপট হিসেবে কয়েকটি বর্ণনা আসে, কিন্তু এখানে পড়া তাফসীরকারদের কেউ কোনোটির সনদের মান বলেননি। বাগাভী শুরু করেন এমন একটি দিয়ে: উহুদের পর কুরাইশের কয়েকজন নেতা নিরাপত্তার প্রতিশ্রুতি নিয়ে মদীনায় আসে, আর তাদের মূর্তি নিয়ে ছাড় আদায়ের চাপ দেয়। কুরতুবী এটি আনেন ওয়াহিদী, কুশাইরী, সা'লাবী ও মাওয়ারদীর বরাতে। সঙ্গে আনেন যামাখশারীর ভিন্ন বর্ণনা, যেখানে আয়াতকে যুক্ত করা হয়েছে সন্ধি ভাঙার সঙ্গে। মাআরিফুল কুরআন জানায়, সা'লাবী ও ওয়াহিদী এটি এনেছেন কোনো সূত্র উল্লেখ না করে।"
          },
          {
            "en": "Al-Qurtubi also gives, with the passive it is reported, two further accounts. One concerns the Jewish tribes of Madinah, whose Islam the Prophet ﷺ hoped for, and some of whom followed him in hypocrisy. The other concerns an offer from Makkah and threats from hypocrites in Madinah. Ma'arif al-Qur'an relays a version of the second, citing Ruh al-Ma'ani, which credits it to Ibn Jarir from Ibn 'Abbas; the at-Tabari text fetched for this verse does not carry it.",
            "bn": "কুরতুবী 'বর্ণিত আছে' বলে আরও দুটি বিবরণ দেন। একটি মদীনার ইহুদি গোত্রগুলো নিয়ে। নবী ﷺ তাদের ইসলাম গ্রহণের আশা করতেন, আর তাদের কেউ কেউ মুনাফিকি নিয়ে তাঁর অনুসরণ করেছিল। অন্যটি মক্কা থেকে আসা একটি প্রস্তাব আর মদীনার মুনাফিকদের হুমকি নিয়ে। মাআরিফুল কুরআন দ্বিতীয়টির একটি রূপ আনে রূহুল মাআনীর বরাতে। রূহুল মাআনী এটিকে ইবন জারীরের মাধ্যমে ইবন আব্বাস (রাঃ)-এর বর্ণনা বলে। কিন্তু এ আয়াতের যে তাবারী পাঠ এখানে পড়া হয়েছে, তাতে এটি নেই।"
          },
          {
            "en": "Ma'arif al-Qur'an holds that the reports do not contradict each other and that each could be a cause of the verse. Because none is graded in the sources read here, this article treats them only as reports and builds nothing on their details. No fetched commentary attaches a sound hadith to this verse. What is certain is the placement: the verse opens a surah that al-Qurtubi says came down about the hypocrites' harm to the Messenger ﷺ.",
            "bn": "মাআরিফুল কুরআনের মতে বর্ণনাগুলো পরস্পরবিরোধী নয়, প্রতিটিই আয়াতের কারণ হতে পারে। এখানে পড়া কোনো উৎসে এগুলোর মান বলা হয়নি, তাই এ লেখা এগুলোকে কেবল বর্ণনা হিসেবেই দেখে, এদের খুঁটিনাটির উপর কিছু দাঁড় করায় না। এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। নিশ্চিত শুধু আয়াতের অবস্থান। কুরতুবীর ভাষায় যে সূরা মুনাফিকদের হাতে রাসূল ﷺ-এর কষ্ট নিয়ে নাযিল হয়েছে, এ আয়াত সেই সূরার শুরু।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowledge Behind the Command",
          "bn": "আদেশের পেছনে জ্ঞান ও প্রজ্ঞা"
        },
        "p": [
          {
            "en": "Inna Allaha kana 'aliman hakima: indeed Allah is ever Knowing and Wise. Ibn Kathir reads the close as the reason for the command: He is more deserving that His commands be followed, for He knows the outcomes of affairs and is wise in His words and deeds. At-Tabari makes the knowledge specific. Allah knows what their souls conceal and what they intend by showing you good counsel, and He is wise in managing your affair, your companions and your religion.",
            "bn": "ইন্নাল্লাহা কানা আলীমান হাকীমা: নিশ্চয় আল্লাহ সর্বজ্ঞ, প্রজ্ঞাময়। ইবন কাসীর শেষাংশটিকে আদেশের কারণ হিসেবে পড়েন। তাঁর আদেশ মানাই বেশি সংগত, কারণ সব বিষয়ের পরিণাম তিনি জানেন, আর তাঁর কথা ও কাজ প্রজ্ঞায় ভরা। তাবারী জ্ঞানটিকে নির্দিষ্ট করে দেন। তাদের মনে কী লুকানো আছে, আপনার প্রতি কল্যাণকামিতা দেখিয়ে তারা আসলে কী চায়, আল্লাহ জানেন। আর আপনার, আপনার সাথীদের ও আপনার দ্বীনের ব্যাপার সামলাতে তিনি প্রজ্ঞাময়।"
          },
          {
            "en": "Al-Baghawi says Allah knew His creation before He created them and is wise in what He arranged for them; al-Qurtubi, that He knows their disbelief and is wise in what He does with them. Both glosses meet at-Tabari's: the names answer the hidden side of the parties just named, who could show good counsel while concealing enmity. What a counsellor hides from the person he advises is never hidden from Allah. That is why His command, and not their advice, is the safer guide for the decisions it touches.",
            "bn": "বাগাভী বলেন, সৃষ্টি করার আগেই আল্লাহ তাঁর সৃষ্টিকে জানতেন, আর তাদের জন্য যা ঠিক করেছেন, তাতে তিনি প্রজ্ঞাময়। কুরতুবী বলেন, তিনি তাদের কুফর জানেন, আর তাদের সঙ্গে যা করেন, তাতে প্রজ্ঞাময়। দুটি ব্যাখ্যাই এসে মেলে তাবারীর কথায়। নাম দুটি জবাব দেয় সদ্য উল্লেখ করা দুই দলের গোপন দিকের, যারা শত্রুতা লুকিয়ে রেখে কল্যাণকামিতা দেখাতে পারত। পরামর্শদাতা যাকে পরামর্শ দেয়, তার কাছে যা লুকায়, আল্লাহর কাছে তা কখনো লুকানো থাকে না। তাই যে সিদ্ধান্তে আদেশটি প্রযোজ্য, সেখানে তাদের পরামর্শ নয়, তাঁর আদেশই নিরাপদ পথনির্দেশ।"
          },
          {
            "en": "The next two verses supply what replaces the forbidden counsel. Follow what is revealed to you from your Lord (33:2), which Ibn Kathir explains as the Qur'an and the Sunnah, and rely upon Allah, sufficient as Disposer of affairs (33:3), a Trustee for whoever turns to Him. The surah then moves to 33:4, which opens on an image worth keeping beside this verse: Allah has not made for any man two hearts in his chest.",
            "bn": "পরের দুই আয়াত জানায়, নিষিদ্ধ পরামর্শের জায়গায় কী আসবে। আপনার রবের কাছ থেকে আপনার প্রতি যা ওয়াহী করা হয়, তার অনুসরণ করুন (৩৩:২)। ইবন কাসীরের ব্যাখ্যায় তা কুরআন ও সুন্নাহ। আর আল্লাহর উপর ভরসা করুন, কর্মবিধায়ক হিসেবে তিনিই যথেষ্ট (৩৩:৩)। যে তাঁর দিকে ফেরে, তার জন্য তিনিই অভিভাবক। এরপর সূরা যায় ৩৩:৪ আয়াতে। তার শুরুর ছবিটা এ আয়াতের পাশে রেখে পড়ার মতো: আল্লাহ কোনো মানুষের বুকে দুটি হৃদয় দেননি।"
          }
        ]
      }
    ]
  },
  "33:3": {
    "sections": [
      {
        "h": {
          "en": "The Last of Three Commands",
          "bn": "তিনটি আদেশের শেষ কথা"
        },
        "p": [
          {
            "en": "Wa tawakkal 'ala Allah, wa kafa bi-llahi wakila: and rely upon Allah, and sufficient is Allah as Disposer of affairs. Six Arabic words close the surah's opening run of commands to the Prophet ﷺ. In 33:1 he is told to fear Allah and not to obey the disbelievers and the hypocrites; in 33:2, to follow what is revealed to him from his Lord; and here, to rely upon Allah. Ibn Kathir's English abridgment sets all three verses under a single heading: the command to defy the disbelievers and hypocrites by following the revelation of Allah and putting one's trust in Him.",
            "bn": "ওয়া তাওয়াক্কাল আলাল্লাহ, ওয়া কাফা বিল্লাহি ওয়াকীলা: আর আল্লাহর উপর ভরসা করো, কাজের ভার নেওয়ার জন্য আল্লাহই যথেষ্ট। সূরার শুরুতে নবী ﷺ-কে পরপর কয়েকটি আদেশ দেওয়া হয়েছে, আর সেই সারি শেষ হয়েছে আরবি ছয়টি শব্দে। ৩৩:১ আয়াতে তাঁকে বলা হয় আল্লাহকে ভয় করতে, কাফির ও মুনাফিকদের কথা না মানতে। ৩৩:২ আয়াতে বলা হয় রবের কাছ থেকে যা ওহি আসে তা অনুসরণ করতে। আর এখানে, আল্লাহর উপর ভরসা করতে। ইবন কাসীরের ইংরেজি সংক্ষেপ তিনটি আয়াতকেই একটিমাত্র শিরোনামের নিচে রাখে: আল্লাহর ওহি অনুসরণ করে আর তাঁর উপর ভরসা রেখে কাফির ও মুনাফিকদের অগ্রাহ্য করার আদেশ।"
          },
          {
            "en": "Ma'arif al-Qur'an calls this last statement a complement of the same order. Its paraphrase runs: pay no heed to what they say and, to succeed in your objective, trust no one but Allah, for He, in Himself and by Himself, is the ultimate doer, maker and fixer of all matters and things. With Him there, you do not need to acquiesce in the opinion of anyone. Ibn Kathir runs the close of 33:2 straight into it: nothing at all is hidden from Him, and put your trust in Allah. First a refusal, then a guide, then a support to lean on.",
            "bn": "মাআরিফুল কুরআন এই শেষ বাক্যটিকে একই আদেশের পরিপূরক বলে। তার ব্যাখ্যা মোটামুটি এ রকম: ওরা কী বলে তাতে কান দিয়ো না। লক্ষ্যে পৌঁছাতে আল্লাহ ছাড়া কারও উপর ভরসা কোরো না, কারণ সব বিষয়ের আসল কর্তা, গড়ে তোলার মালিক আর সব কিছু ঠিক করে দেওয়ার মালিক তিনিই, নিজেই এবং নিজের শক্তিতেই। তিনি যখন আছেন, কারও মতের কাছে মাথা নোয়ানোর দরকার নেই। ইবন কাসীর ৩৩:২-এর শেষাংশকে সরাসরি এ আয়াতের সঙ্গে জুড়ে দেন: তাঁর কাছে কিছুই গোপন নয়, তাই আল্লাহর উপর ভরসা করো। প্রথমে প্রত্যাখ্যান, তারপর পথনির্দেশ, তারপর ভর দেওয়ার খুঁটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Verbs for One Command",
          "bn": "এক আদেশে তিন ক্রিয়া"
        },
        "p": [
          {
            "en": "Tawakkal 'ala is a command, and the commentators explain it with different verbs. At-Tabari uses two: fawwid ila Allahi amraka ya Muhammad, wa thiq bihi, hand your affair over to Allah, O Muhammad, and trust Him. Al-Baghawi keeps only the second, thiq bi-llah, trust Allah. Al-Qurtubi reaches for another: i'tamid 'alayhi, depend on Him, put your weight on Him. The Muyassar joins two of them: depend on your Lord, and hand all your affairs over to Him.",
            "bn": "তাওয়াক্কাল আলা আদেশসূচক ক্রিয়া। তাফসীরকারেরা এর ব্যাখ্যায় ভিন্ন ভিন্ন ক্রিয়া বেছে নেন। তাবারী আনেন দুটি: ফাউয়িদ ইলাল্লাহি আমরাকা ইয়া মুহাম্মাদ, ওয়া সিক বিহি। অর্থাৎ হে মুহাম্মাদ, তোমার বিষয় আল্লাহর হাতে সঁপে দাও, আর তাঁর উপর আস্থা রাখো। বাগাভী রাখেন শুধু দ্বিতীয়টি: সিক বিল্লাহ, আল্লাহর উপর আস্থা রাখো। কুরতুবী বেছে নেন আরেকটি: ই'তামিদ আলাইহি, তাঁর উপর নির্ভর করো, নিজের ভার তাঁর উপর রাখো। মুয়াসসার দুটিকে একসঙ্গে আনে: তোমার রবের উপর নির্ভর করো, আর তোমার সব বিষয় তাঁর হাতে সঁপে দাও।"
          },
          {
            "en": "Each verb catches a different side of the act. Tafwid is the handing over: the matter passes out of your hands into His. Thiqa is the confidence that goes with it, the settled heart of someone who knows where the matter now rests. I'timad is the weight: what you lean on is what holds you up. The glosses do not compete; they widen. Together they describe a person who has passed the matter on, is at ease about it, and stands on that ease while still at work.",
            "bn": "প্রতিটি ক্রিয়া কাজটার আলাদা আলাদা দিক ধরে। তাফউয়ীদ মানে হাতবদল: বিষয়টা আপনার হাত থেকে তাঁর হাতে চলে যায়। সিকা মানে তার সঙ্গে থাকা আস্থা। বিষয়টা এখন কোথায় আছে, যে জানে, তার মন স্থির থাকে। ই'তিমাদ মানে ভার: যার উপর ভর দেন, সে-ই আপনাকে দাঁড় করিয়ে রাখে। ব্যাখ্যাগুলো একে অপরের সঙ্গে লড়ে না, বরং পরিধি বাড়ায়। সব মিলিয়ে ছবিটা এমন মানুষের, যিনি বিষয়টা সঁপে দিয়েছেন, তা নিয়ে নিশ্চিন্ত আছেন, আর কাজে লেগে থেকেও সেই নিশ্চিন্ততার উপর দাঁড়িয়ে আছেন।"
          },
          {
            "en": "The commentators also measure how far the command reaches. Al-Qurtubi says fi kulli ahwalik, in all your states; Ibn Kathir, in all your affairs and states; the Muyassar, all your affairs. Al-Jalalayn ties it to the moment: put your trust in God regarding this affair of yours. The readings sit together. The command came inside a particular trial, the pressure named in 33:1, and those who widen it keep it for every state that follows.",
            "bn": "আদেশটা কতদূর পৌঁছায়, তাফসীরকারেরা তাও মেপে দেখেন। কুরতুবী বলেন ফী কুল্লি আহওয়ালিক, তোমার সব অবস্থায়। ইবন কাসীর বলেন, তোমার সব বিষয়ে ও সব অবস্থায়। মুয়াসসার বলে, তোমার সব বিষয়। জালালাইন আদেশটাকে সেই মুহূর্তের সঙ্গে বাঁধে: তোমার এই বিষয়টিতে আল্লাহর উপর ভরসা করো। পাঠগুলো পাশাপাশি টিকে থাকে। আদেশটা এসেছিল নির্দিষ্ট এক পরীক্ষার ভেতরে, ৩৩:১ আয়াতে বলা চাপের মুখে। আর যাঁরা এর পরিধি বাড়ান, তাঁরা পরের প্রতিটি অবস্থার জন্যও তা রেখে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Fears Answered in Advance",
          "bn": "আগেভাগেই দুই ভয়ের জবাব"
        },
        "p": [
          {
            "en": "As-Sa'di's comment on this verse begins at the end of his remarks on 33:2, and it names what the reliance is for. If it occurs in your heart, he writes, that by not obeying them in their misleading desires some harm will reach you from them, or some shortfall will come in guiding people, push that away from yourself. Use what resists it and resists everything else: tawakkul on Allah, depending on your Lord as a person depends who owns no harm or benefit for himself, no death, no life and no raising.",
            "bn": "এ আয়াত নিয়ে সা'দীর আলোচনা শুরু হয় ৩৩:২-এর ব্যাখ্যার শেষ দিকে, আর সেখানেই তিনি বলে দেন ভরসাটা কীসের জন্য। তিনি লেখেন, তোমার মনে যদি আসে যে ওদের বিপথগামী খেয়ালখুশি না মানলে ওদের দিক থেকে কোনো ক্ষতি তোমার উপর আসবে, কিংবা মানুষকে পথ দেখানোর কাজে ঘাটতি দেখা দেবে, তবে সে চিন্তা নিজের থেকে সরিয়ে দাও। এমন জিনিস কাজে লাগাও, যা এর মোকাবিলা করে, অন্য সব কিছুরও মোকাবিলা করে। সেটা আল্লাহর উপর তাওয়াক্কুল। রবের উপর এমনভাবে নির্ভর করো, যেমন নির্ভর করে সেই মানুষ, যে নিজের জন্য কোনো ক্ষতি বা উপকারের মালিক নয়, মৃত্যু, জীবন বা পুনরুত্থানেরও মালিক নয়।"
          },
          {
            "en": "He then names the two things that reliance is for: your safety from their evil, and the establishing of the religion you were commanded. On 33:3 itself he continues: trust Allah that this will come about, whatever its state. The two fears deserve a second look. The first is for oneself. The second is for the mission: if I refuse them, perhaps fewer people will be guided. That fear sounds the more righteous of the two, and as-Sa'di answers it with the same reliance.",
            "bn": "তারপর তিনি বলেন, ভরসাটা দুটি জিনিসের জন্য: ওদের অনিষ্ট থেকে তোমার নিরাপত্তা, আর যে দ্বীন কায়েমের আদেশ তোমাকে দেওয়া হয়েছে, তার প্রতিষ্ঠা। ৩৩:৩ আয়াতে এসে তিনি বলেন, অবস্থা যেমনই হোক, বিষয়টা যে ঘটবে, সে ব্যাপারে আল্লাহর উপর আস্থা রাখো। দুই ভয়ের দিকে আরেকবার তাকানো দরকার। প্রথমটা নিজেকে নিয়ে। দ্বিতীয়টা দাওয়াতের কাজ নিয়ে: আমি ওদের ফিরিয়ে দিলে হয়তো কম মানুষ হিদায়াত পাবে। দুটির মধ্যে এই ভয়টাই বেশি নেক শোনায়। অথচ সা'দী এর জবাবও দেন সেই একই ভরসা দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Enough for What He Asks",
          "bn": "যা আদেশ করেন, তাতেই যথেষ্ট"
        },
        "p": [
          {
            "en": "Wa kafa bi-llahi wakila. At-Tabari paraphrases: wa hasbuka bi-llahi fima ya'muruka wakilan wa hafizan bika, Allah is enough for you, in what He commands you, as Wakil and as guardian over you. The phrase fima ya'muruka sets the sufficiency inside a task. The person promised that Allah is enough is carrying out an order just given: refuse the opponents, follow the revelation. Al-Qurtubi adds the grammar in a line: bi-llah stands as the subject, and wakilan is accusative as a specification or a state.",
            "bn": "ওয়া কাফা বিল্লাহি ওয়াকীলা। তাবারী ব্যাখ্যা করেন: ওয়া হাসবুকা বিল্লাহি ফীমা ইয়া'মুরুকা ওয়াকীলান ওয়া হাফীযান বিকা। অর্থাৎ আল্লাহ তোমাকে যা আদেশ করেন, তাতে কার্যনির্বাহক ও তোমার রক্ষক হিসেবে তিনিই তোমার জন্য যথেষ্ট। ফীমা ইয়া'মুরুকা, যা তিনি আদেশ করেন তাতে, এ কথাটুকু যথেষ্ট হওয়াকে একটা দায়িত্বের ভেতরে বসিয়ে দেয়। আল্লাহ যথেষ্ট, এই আশ্বাস যিনি পাচ্ছেন, তিনি সদ্য পাওয়া আদেশ পালন করছেন: বিরোধীদের কথা না মানা, ওহি অনুসরণ করা। কুরতুবী এক লাইনে ব্যাকরণটাও বলে দেন: বিল্লাহ এখানে কর্তা, আর ওয়াকীলান মানসূব, হয় বিষয়টা খোলাসা করতে, নয়তো অবস্থা বোঝাতে।"
          },
          {
            "en": "Maududi, in Tafhim al-Qur'an, builds his reading of the verse on the same link. The Prophet ﷺ is told: carry out the duty that is being entrusted to you with full confidence in Allah, and do not care at all even if the whole world turns hostile to you. When a man comes to know with certainty that a command is from Allah, Maududi writes, it is not for him to see and understand its wisdom, but he should carry it out with full confidence in Allah. He is enough for his guidance as well as help.",
            "bn": "মওদূদী তাফহীমুল কুরআনে আয়াতটির পাঠ এই সংযোগের উপরই দাঁড় করান। নবী ﷺ-কে বলা হচ্ছে: তোমার উপর যে দায়িত্ব অর্পণ করা হচ্ছে, আল্লাহর উপর পূর্ণ আস্থা রেখে তা পালন করো, গোটা দুনিয়া শত্রু হয়ে গেলেও একটুও পরোয়া কোরো না। মওদূদী লেখেন, কোনো আদেশ আল্লাহর কাছ থেকে এসেছে, এ কথা কেউ নিশ্চিতভাবে জানলে তার হিকমত দেখে বুঝে নেওয়া তার কাজ নয়। বরং আল্লাহর উপর পূর্ণ আস্থা রেখে সে তা পালন করবে। তার পথনির্দেশের জন্যও তিনি যথেষ্ট, সাহায্যের জন্যও।"
          }
        ]
      },
      {
        "h": {
          "en": "Keeper, Guarantor, Helper",
          "bn": "রক্ষক, জামিন, সাহায্যকারী"
        },
        "p": [
          {
            "en": "What the Wakil does for whoever relies on Him, the glosses spell out in several ways. Al-Qurtubi and al-Baghawi both say hafiz, a keeper; al-Baghawi has hafizan laka, keeping you, and al-Jalalayn, Guardian to preserve you. Al-Baghawi then adds a reading introduced by qila, it is said: kafilan bi-rizqik, a guarantor of your provision. Tanwir al-Miqbas, the commentary attributed to Ibn 'Abbas, reads it as sufficient to fulfil His promise to you, to give you victory and the upper hand, and, it is also said, sufficient to protect you from them.",
            "bn": "যে তাঁর উপর ভরসা করে, তার জন্য ওয়াকীল কী করেন, ব্যাখ্যাগুলো তা নানাভাবে খুলে বলে। কুরতুবী ও বাগাভী দুজনেই বলেন হাফীয, রক্ষক। বাগাভীর ভাষায় হাফীযান লাকা, তোমার রক্ষাকারী। জালালাইন বলে, তোমাকে রক্ষা করার অভিভাবক। এরপর বাগাভী 'কীলা', অর্থাৎ 'বলা হয়' কথাটি দিয়ে আরেকটি পাঠ আনেন: কাফীলান বিরিযকিক, তোমার রিজিকের জামিন। ইবন আব্বাস (রাঃ)-এর নামে প্রচলিত তাফসীর তানবীরুল মিকবাস বলে, তোমাকে দেওয়া প্রতিশ্রুতি পূরণে তিনি যথেষ্ট: তোমাকে বিজয় ও প্রাধান্য দেবেন। সেখানে এও বলা হয়েছে যে, ওদের হাত থেকে তোমাকে রক্ষা করতে তিনি যথেষ্ট।"
          },
          {
            "en": "Al-Qurtubi, in a passage taken up below, glosses it as kafiyan laka ma takhafuhu minhum, sufficing you against what you fear from them. Ibn Kathir and the Muyassar add whom the promise is for: li-man tawakkala 'alayhi wa anaba ilayh, whoever relies on Him and turns to Him. Set side by side, the glosses answer what pressure from opponents usually threatens: safety, provision, the outcome of a person's work. Each is named here as His to keep, and turning to Him is the way in.",
            "bn": "নিচে যে বর্ণনার কথা আসবে, সেখানে কুরতুবী একে ব্যাখ্যা করেন কাফিয়ান লাকা মা তাখাফুহু মিনহুম বলে। অর্থাৎ ওদের কাছ থেকে তুমি যা ভয় করো, তার মোকাবিলায় তিনি তোমার জন্য যথেষ্ট। ইবন কাসীর ও মুয়াসসার জুড়ে দেন প্রতিশ্রুতিটা কার জন্য: লিমান তাওয়াক্কালা আলাইহি ওয়া আনাবা ইলাইহ, যে তাঁর উপর ভরসা করে আর তাঁর দিকে ফিরে আসে। ব্যাখ্যাগুলো পাশাপাশি রাখলে দেখা যায়, বিরোধীদের চাপ সাধারণত যেসব জিনিসের ভয় দেখায়, তারই জবাব এখানে: নিরাপত্তা, রিজিক আর কাজের পরিণাম। প্রতিটিই এখানে তাঁর হেফাজতে। আর সেখানে ঢোকার পথ হলো তাঁর দিকে ফিরে আসা।"
          }
        ]
      },
      {
        "h": {
          "en": "Kinder Than One's Parents",
          "bn": "বাবা-মায়ের চেয়েও দয়ালু"
        },
        "p": [
          {
            "en": "As-Sa'di explains why He is enough. Affairs are entrusted to Him, and He takes them up, together with what is best for the servant. He gives three grounds. Allah knows His servant's good from where the servant does not know it. He has the power to bring it to him from where the servant has no power. And He is more merciful to His servant than the servant's own self and his parents, and kinder to him than anyone else.",
            "bn": "তিনি কেন যথেষ্ট, সা'দী তা ব্যাখ্যা করেন। বিষয়গুলো তাঁর হাতে সঁপে দেওয়া হয়, আর তিনি সেগুলোর দায়িত্ব নেন, সঙ্গে নেন বান্দার জন্য যা সবচেয়ে কল্যাণকর তারও ভার। এর পেছনে সা'দী তিনটি কারণ দেখান। বান্দার কল্যাণ কোথায়, আল্লাহ তা জানেন এমন দিক থেকে, যেদিক থেকে বান্দা জানে না। সেই কল্যাণ তার কাছে পৌঁছে দেওয়ার ক্ষমতা তাঁর আছে এমন পথে, যে পথে বান্দার কোনো সাধ্য নেই। আর বান্দার প্রতি তিনি তার নিজের চেয়ে, তার বাবা-মায়ের চেয়েও বেশি দয়ালু, অন্য যে কারও চেয়ে বেশি মমতাময়।"
          },
          {
            "en": "He then draws a closer circle: especially His chosen servants, whom He never ceases to nurture with His kindness and on whom He pours His blessings, outward and inward; and especially, as in this verse, when He has commanded the servant to cast his affairs onto Him and has promised him. Mercy is what makes the other two safe to lean on. Knowledge and power could belong to someone indifferent to you. As-Sa'di's point is that He to whom the matter is entrusted wants your good more than you do.",
            "bn": "এরপর তিনি বৃত্তটা আরও কাছে টেনে আনেন: বিশেষ করে তাঁর খাস বান্দারা, যাঁদের তিনি অনবরত নিজের অনুগ্রহে লালন করেন, যাঁদের উপর ঢেলে দেন প্রকাশ্য ও গোপন বরকত। আর বিশেষ করে তখন, যখন তিনি বান্দাকে আদেশ করেছেন নিজের বিষয়গুলো তাঁর উপর ছেড়ে দিতে, আর প্রতিশ্রুতিও দিয়েছেন, যেমনটি এই আয়াতে। দয়ার কারণেই বাকি দুটির উপর নিশ্চিন্তে ভর দেওয়া যায়। জ্ঞান আর ক্ষমতা এমন কারও থাকতে পারে, যে আপনার ব্যাপারে উদাসীন। সা'দীর কথার সারমর্ম হলো, যাঁর হাতে বিষয়টা সঁপে দিলেন, তিনি আপনার কল্যাণ আপনার চেয়েও বেশি চান।"
          }
        ]
      },
      {
        "h": {
          "en": "What a Weak Servant Carries",
          "bn": "দুর্বল বান্দা যা বয়ে নেয়"
        },
        "p": [
          {
            "en": "Then as-Sa'di describes what follows. Fa-hunaka, there, he says, do not ask about every matter that becomes easy: the hard thing made simple, the grave matter made light, the distress that passes, the states and needs that are met, the blessings that come down, the afflictions held back and the evils lifted away. The list runs in both directions, what reliance brings into a life and what it keeps out of it, and it reaches past inner calm to outward affairs.",
            "bn": "তারপর সা'দী বলেন, এর পরে কী ঘটে। ফা-হুনাকা, তখন, তিনি বলেন, জিজ্ঞেসই কোরো না কত বিষয় সহজ হয়ে যায়। কঠিন কাজ সহজ হয়, বড় বড় বিপদ হালকা হয়, দুশ্চিন্তা কেটে যায়। নানা অবস্থা সামলে যায়, প্রয়োজন পূরণ হয়, বরকত নেমে আসে। বালা-মুসিবত ঠেকে যায়, অনিষ্ট সরে যায়। তালিকাটা চলে দুই দিকেই। ভরসা জীবনে কী নিয়ে আসে আর কী দূরে রাখে, দুটোই এতে আছে। আর তা শুধু মনের প্রশান্তিতে থেমে থাকে না, বাইরের কাজকর্ম পর্যন্ত পৌঁছায়।"
          },
          {
            "en": "Then comes his image. Wa hunaka tara al-'abda ad-da'if: there you see the weak servant who handed his affair to his Master, having carried matters that a whole community of people could not carry, and Allah has made easy for him what was hard for the strongest of men. He closes: wa bi-llahi al-musta'an, and it is Allah whose help is sought. The servant stays weak in the sentence. What has changed is who carries the matter.",
            "bn": "তারপর আসে তাঁর আঁকা ছবিটা। ওয়া হুনাকা তারাল আবদাদ দাঈফ: তখন তুমি দেখবে সেই দুর্বল বান্দাকে, যে নিজের বিষয় তার মনিবের হাতে সঁপে দিয়েছে। গোটা এক জনগোষ্ঠী যা বইতে পারত না, সে তা বয়ে নিয়েছে। আর যা বড় বড় বীরপুরুষের পক্ষেও কঠিন ছিল, আল্লাহ তার জন্য তা সহজ করে দিয়েছেন। তিনি শেষ করেন এই বলে: ওয়া বিল্লাহিল মুসতাআন, আর সাহায্য চাওয়া হয় আল্লাহরই কাছে। বাক্যের ভেতরে বান্দা দুর্বলই থেকে যায়। বদলেছে শুধু এটুকু: বিষয়টার ভার এখন কার কাঁধে।"
          }
        ]
      },
      {
        "h": {
          "en": "Settings Offered, None Graded",
          "bn": "প্রেক্ষাপট আছে, সনদ নেই"
        },
        "p": [
          {
            "en": "Al-Qurtubi adds a report he gives from an unnamed shaykh of the people of ash-Sham: a delegation of Thaqif asked the Prophet ﷺ to let them keep their idol al-Lat for a year, and the verse came down. It is there that he gives the gloss quoted above. The report has no chain and no collection, and none of the fetched sources grades it, so this article mentions it and builds nothing on it. Maududi ties the opening verses to a different moment: the command told in 33:37, which, in his account, the disbelievers and the hypocrites stood ready to turn into a campaign against the Prophet ﷺ.",
            "bn": "কুরতুবী নাম না জানা এক শামী শায়খের সূত্রে একটি বর্ণনা যোগ করেন: সাকীফ গোত্রের এক প্রতিনিধিদল নবী ﷺ-এর কাছে আবেদন করেছিল, তাদের মূর্তি লাতকে যেন এক বছরের জন্য রেখে দিতে দেওয়া হয়, আর তখন আয়াতটি নাযিল হয়। ওপরে উদ্ধৃত ব্যাখ্যাটি কুরতুবী সেখানেই দেন। বর্ণনাটির কোনো সনদ নেই, কোনো হাদীসগ্রন্থেও তা নেই, আর সংগৃহীত কোনো উৎস এর মান যাচাই করেনি। তাই এ লেখা শুধু এর উল্লেখ করে, এর উপর কিছু দাঁড় করায় না। মওদূদী সূরার শুরুর আয়াতগুলো জোড়েন অন্য এক সময়ের সঙ্গে: ৩৩:৩৭ আয়াতে বলা সেই আদেশ, যা নিয়ে তাঁর বর্ণনায় কাফির ও মুনাফিকরা নবী ﷺ-এর বিরুদ্ধে প্রচারণা চালাতে তৈরি ছিল।"
          },
          {
            "en": "None of the fetched commentaries attaches a hadith to this verse, and the article on 33:1 has already weighed the other reported occasions. What is certain is the verse's place, closing three commands. Ma'arif al-Qur'an draws a ruling of its own from it, that consulting disbelievers in religious matters is not permissible while technical or practical matters carry no harm; this article gives no ruling. The verse describes those who opposed the Prophet ﷺ in his own time and licenses nothing against any living person or community.",
            "bn": "সংগৃহীত কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি। নাযিলের অন্য যেসব প্রেক্ষাপট বর্ণিত আছে, ৩৩:১ আয়াতের প্রবন্ধে সেগুলো আগেই যাচাই করা হয়েছে। নিশ্চিত শুধু আয়াতের অবস্থান: তিনটি আদেশের সমাপ্তি। মাআরিফুল কুরআন এ থেকে নিজস্ব বিধান বের করে: দ্বীনি বিষয়ে কাফিরদের সঙ্গে পরামর্শ করাও জায়েয নয়, তবে প্রযুক্তিগত বা ব্যবহারিক বিষয়ে তাতে দোষ নেই। এ লেখা কোনো বিধান দেয় না। আয়াতটি বলছে নবী ﷺ-এর নিজের যুগে যারা তাঁর বিরোধিতা করেছিল তাদের কথা। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুরই অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Words Return",
          "bn": "যেখানে কথাগুলো ফিরে আসে"
        },
        "p": [
          {
            "en": "The closing words, wa kafa bi-llahi wakila, occur five times in the Qur'an: 4:81, 4:132, 4:171, 33:3 and 33:48. In three of them, 4:81, 33:3 and 33:48, they follow the same command, wa tawakkal 'ala Allah, and each time a word about setting opponents aside comes first. In 4:81 people pledge obedience to the Prophet ﷺ, then a party of them plots by night, and he is told to turn away from them. Here the reliance follows do not obey the disbelievers and the hypocrites. In 33:48 that prohibition returns word for word, joined to leave their harm.",
            "bn": "শেষের কথাটুকু, ওয়া কাফা বিল্লাহি ওয়াকীলা, কুরআনে পাঁচ জায়গায় এসেছে: ৪:৮১, ৪:১৩২, ৪:১৭১, ৩৩:৩ ও ৩৩:৪৮। এর তিনটিতে, ৪:৮১, ৩৩:৩ ও ৩৩:৪৮ আয়াতে, কথাটির আগে আছে একই আদেশ: ওয়া তাওয়াক্কাল আলাল্লাহ। আর প্রতিবার তারও আগে আসে বিরোধীদের পাশ কাটিয়ে চলার কথা। ৪:৮১ আয়াতে কিছু লোক নবী ﷺ-এর সামনে আনুগত্যের কথা বলে, তারপর তাদের একদল রাতে বসে উল্টো পরিকল্পনা করে। তাঁকে বলা হয় ওদের থেকে মুখ ফিরিয়ে নিতে। এখানে ভরসার আদেশ এসেছে কাফির ও মুনাফিকদের কথা না মানার নিষেধের পরে। ৩৩:৪৮ আয়াতে সেই নিষেধ হুবহু ফিরে আসে, সঙ্গে যোগ হয়: ওদের দেওয়া কষ্ট উপেক্ষা করো।"
          },
          {
            "en": "The pattern carries into an ordinary life. Refusing a pressure leaves a gap: the safety, approval or help the other side was offering is no longer coming. Reliance is what the verse puts in that gap, beside the revelation to follow. A believer facing a decision where the right course will cost something can take the passage's three steps in order. Whose voice am I declining? What has Allah said about this? And on whom am I leaning for what happens next?",
            "bn": "এই ধারা সাধারণ জীবনেও খাটে। কোনো চাপ ফিরিয়ে দিলে একটা ফাঁকা জায়গা তৈরি হয়। অন্য পক্ষ যে নিরাপত্তা, সমর্থন বা সাহায্য দিচ্ছিল, তা আর আসবে না। ওহির অনুসরণের পাশাপাশি আয়াতটি সেই ফাঁকে বসিয়ে দেয় ভরসা। সঠিক পথে চলতে গেলে কিছু হারাতে হবে, এমন সিদ্ধান্তের মুখে মুমিন এই অংশের তিনটি ধাপ পরপর পার হতে পারেন। কার কথা আমি ফিরিয়ে দিচ্ছি? এ বিষয়ে আল্লাহ কী বলেছেন? আর এরপর যা ঘটবে, তার জন্য আমি কার উপর ভর দিচ্ছি?"
          }
        ]
      }
    ]
  },
  "33:4": {
    "sections": [
      {
        "h": {
          "en": "Three Things Never Made",
          "bn": "যা তিনি কখনো বানাননি"
        },
        "p": [
          {
            "en": "The surah opens by telling the Prophet ﷺ to fear Allah and not to obey the disbelievers and the hypocrites, in 33:1 to 33:3. Then come three sentences, each beginning ma ja'ala, He has not made. He has not made two hearts for a man inside him; He has not made your wives, whom you declare to be like your mothers, your mothers; and He has not made your adopted sons your sons.",
            "bn": "সূরার শুরুতে ৩৩:১ থেকে ৩৩:৩ আয়াতে নবী ﷺ-কে বলা হয়: আল্লাহকে ভয় করুন, কাফির ও মুনাফিকদের কথা মানবেন না। এরপর আসে তিনটি বাক্য, প্রতিটির শুরু মা জাআলা দিয়ে, অর্থাৎ তিনি বানাননি। তিনি কোনো মানুষের ভেতরে দুটি অন্তর বানাননি। যে স্ত্রীদের তোমরা মায়ের মতো বলে ঘোষণা দাও, তাদের তিনি তোমাদের মা বানাননি। আর তোমাদের পালকপুত্রদের তিনি তোমাদের পুত্র বানাননি।"
          },
          {
            "en": "Why begin with the heart? Ibn Kathir says Allah lays down a known, physical fact before the meaning He intends: just as one person cannot have two hearts in his chest, and a wife does not become a mother through zihar, so an adopted boy does not become a man's son by being called one. Of the third sentence he says, this is the negation that is intended. Ma'arif al-Qur'an agrees that the first claim, plainly false to everyone, most likely serves as a prologue to the other two.",
            "bn": "অন্তরের কথা দিয়ে শুরু কেন? ইবন কাসীর বলেন, আল্লাহ উদ্দিষ্ট অর্থের আগে চোখে দেখা, সবার জানা একটি বাস্তবতা সামনে রাখেন। একজন মানুষের বুকে যেমন দুটি অন্তর থাকে না, জিহারের কারণে স্ত্রী যেমন মা হয়ে যায় না, তেমনি কাউকে ছেলে বলে ডাকলেই পালকপুত্র তার ছেলে হয়ে যায় না। তৃতীয় বাক্যটি সম্পর্কে তিনি বলেন, আসল নাকচ এটিই। মাআরিফুল কুরআনও মনে করে, প্রথম দাবিটির মিথ্যা হওয়া সবার কাছে স্পষ্ট ছিল, তাই খুব সম্ভব সেটি বাকি দুটির ভূমিকা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Man Called Two-Hearted",
          "bn": "যাকে বলা হত দুই অন্তরওয়ালা"
        },
        "p": [
          {
            "en": "At-Tabari says the interpreters differed over what the first sentence was aimed at, and he sets out three views with their chains. Some said it gives the lie to hypocrites who described the Prophet ﷺ as having two hearts. Others said it concerns a man of Quraysh called Dhu l-Qalbayn, the two-hearted, for his cleverness. Others again said it is a parable about Zayd ibn Harithah, whom the Prophet ﷺ had adopted, and at-Tabari gives az-Zuhri's words: the son of another man is not your son.",
            "bn": "তাবারী বলেন, প্রথম বাক্যটি কাকে লক্ষ্য করে, তা নিয়ে মুফাসসিরদের মধ্যে মতভেদ আছে। সনদসহ তিনি তিনটি মত উল্লেখ করেন। কারও মতে এখানে সেই মুনাফিকদের মিথ্যা ধরিয়ে দেওয়া হয়েছে, যারা বলত নবী ﷺ-এর দুটি অন্তর। কারও মতে আয়াতটি কুরাইশের এক লোককে নিয়ে, বুদ্ধির জোরের কারণে যাকে ডাকা হত যুল কালবাইন, দুই অন্তরওয়ালা। আবার কারও মতে এটি যায়েদ ইবন হারিসা (রাঃ)-কে নিয়ে এক উপমা, যাঁকে নবী ﷺ পালকপুত্র করেছিলেন। তাবারী এখানে যুহরীর কথাটি আনেন: অন্য লোকের ছেলে তোমার ছেলে নয়।"
          },
          {
            "en": "For the Qurashi, at-Tabari's chain runs to Ibn Abbas, and Mujahid supplies the boast: a man of Banu Fihr said, in my chest are two hearts, and with each I reason better than Muhammad reasons; and he lied, Mujahid adds. Al-Qurtubi and al-Baghawi name him Jamil ibn Ma'mar al-Fihri, a man who kept whatever he heard, so that Quraysh said only two hearts could hold it.",
            "bn": "কুরাইশি লোকটির ব্যাপারে তাবারীর সনদ পৌঁছেছে ইবন আব্বাস (রাঃ) পর্যন্ত। আর তার অহংকারের কথাটি দিয়েছেন মুজাহিদ। বনু ফিহরের এক লোক বলেছিল, আমার বুকে দুটি অন্তর, প্রতিটি দিয়ে আমি মুহাম্মাদের চেয়ে ভালো বুঝি। মুজাহিদ যোগ করেন, সে মিথ্যা বলেছিল। কুরতুবী ও বাগাভী তার নাম বলেন জামীল ইবন মা'মার আল-ফিহরী। যা শুনত তা-ই সে মনে রাখত, তাই কুরাইশরা বলত, দুটি অন্তর ছাড়া এত কিছু ধরে রাখা যায় না।"
          },
          {
            "en": "The Zayd reading draws a real disagreement. Ibn Kathir, after citing az-Zuhri, says it agrees with the explanation he gave first. Al-Baghawi reports that az-Zuhri and Muqatil took the heart as a parable for both the man who pronounces zihar and the man who adopts: as no man has two hearts, no wife becomes a second mother and no child becomes the son of two men. Al-Qurtubi, however, relays an-Nahhas: a weak view, unsound in the language, and one of az-Zuhri's interrupted reports.",
            "bn": "যায়েদ (রাঃ)-কে নিয়ে উপমার মতটি নিয়ে সত্যিকারের মতভেদ আছে। যুহরীর কথা উদ্ধৃত করে ইবন কাসীর বলেন, এটি তাঁর আগে দেওয়া ব্যাখ্যার সঙ্গে মিলে যায়। বাগাভী জানান, যুহরী ও মুকাতিলের মতে অন্তরের কথাটি জিহারকারী ও পালকপুত্র গ্রহণকারী, দুজনের জন্যই উপমা। কোনো মানুষের যেমন দুটি অন্তর নেই, তেমনি কোনো স্ত্রী দ্বিতীয় মা হয়ে যায় না, আর কোনো সন্তান দুই পুরুষের ছেলে হয় না। অন্যদিকে কুরতুবী উল্লেখ করেন নাহহাসের মত: এটি দুর্বল কথা, ভাষার দিক থেকে টেকে না, আর এটি যুহরীর বিচ্ছিন্ন সনদের বর্ণনাগুলোর একটি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Lapse in the Prayer",
          "bn": "নামাজের মাঝে এক মুহূর্তের ভুল"
        },
        "p": [
          {
            "en": "The hypocrites' report comes with a chain at-Tabari and Ibn Kathir both carry, and at-Tirmidhi recorded it in his Jami' (3199): We said to Ibn Abbas: What is the meaning of the saying of Allah: Allah has not made for any man two hearts inside his body? He said: The Prophet of Allah ﷺ stood one day for prayer, then he was unsure. The hypocrites who prayed with him said: Don't you see that he has two hearts, a heart with you and another with them? So Allah revealed it. At-Tirmidhi graded it hasan.",
            "bn": "মুনাফিকদের ঘটনাটি যে সনদে এসেছে, তাবারী ও ইবন কাসীর দুজনেই তা বর্ণনা করেছেন। তিরমিযী তাঁর জামি'তে (৩১৯৯) এটি সংকলন করেছেন: আমরা ইবন আব্বাস (রাঃ)-কে বললাম, আল্লাহর এ বাণীর অর্থ কী: আল্লাহ কোনো মানুষের ভেতরে দুটি অন্তর বানাননি? তিনি বললেন, একদিন আল্লাহর নবী ﷺ নামাজে দাঁড়ালেন, তারপর তাঁর একটু সংশয় হল। যে মুনাফিকরা তাঁর সঙ্গে নামাজ পড়ছিল, তারা বলল: দেখছ না, তার দুটি অন্তর, একটি তোমাদের সঙ্গে, আরেকটি ওদের সঙ্গে? তখন আল্লাহ এ আয়াত নাযিল করলেন। তিরমিযী একে হাসান বলেছেন।"
          },
          {
            "en": "Which occasion is right? At-Tabari's own verdict is careful. The soundest view, he says, is that this is Allah's denial of the claim that a man has two hearts with which he reasons, as reported from Ibn Abbas. It may answer those who described the Messenger ﷺ that way, or those who called the Qurashi two-hearted; whichever it was, Allah denies that any of His creatures among men is so. Ibn Kathir, for his part, lists at-Tabari among those who chose the Qurashi report. The reports describe those particular men; they license no suspicion of anyone living.",
            "bn": "কোন ঘটনাটি ঠিক? তাবারীর নিজের রায় খুব সাবধানী। তিনি বলেন, সবচেয়ে সঠিক কথা হল, যে দাবি করে কোনো মানুষের দুটি অন্তর আছে আর সে দুটি দিয়ে সে বোঝে, আল্লাহ এখানে তার দাবি মিথ্যা প্রমাণ করেছেন, যেমন ইবন আব্বাস (রাঃ) থেকে বর্ণিত। হতে পারে এ জবাব তাদের, যারা রাসূল ﷺ-কে এভাবে বর্ণনা করেছিল। আবার হতে পারে তাদের, যারা কুরাইশি লোকটিকে দুই অন্তরওয়ালা বলত। যেটাই হোক, আল্লাহ জানিয়ে দিলেন, তাঁর সৃষ্ট কোনো মানুষ এমন নয়। অন্যদিকে ইবন কাসীর তাবারীকে তাঁদের মধ্যে গণ্য করেন, যাঁরা কুরাইশি লোকটির বর্ণনাকেই বেছে নিয়েছেন। এসব বর্ণনা কেবল সেই নির্দিষ্ট লোকদের ছবি দেয়। আজকের কোনো মানুষকে সন্দেহ করার অনুমতি এ থেকে মেলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Room for Two Loyalties",
          "bn": "দুই আনুগত্যের জায়গা নেই"
        },
        "p": [
          {
            "en": "At-Tabari has Qatada recall al-Hasan: a man used to tell me, I have a self that commands me and a self that forbids me, and Allah revealed about him what you hear. Al-Qurtubi records two related readings. In one, a hypocrite would say, I have a heart that tells me this and a heart that tells me that, so the two-hearted man is the hypocrite and the aim is to refute hypocrisy. In the other, faith and disbelief cannot meet in one heart, as two hearts cannot meet in one body.",
            "bn": "তাবারীর বর্ণনায় কাতাদা হাসানের কথা স্মরণ করেন: এক লোক আমাকে বলত, আমার একটা নফস আমাকে আদেশ দেয়, আরেকটা নিষেধ করে। আল্লাহ তার ব্যাপারেই নাযিল করলেন যা তোমরা শুনছ। কুরতুবী এর কাছাকাছি দুটি ব্যাখ্যা উল্লেখ করেন। একটিতে মুনাফিক বলত, আমার এক অন্তর আমাকে এটা বলে, আরেক অন্তর ওটা বলে। তাই দুই অন্তরওয়ালা আসলে মুনাফিক, আর আয়াতের উদ্দেশ্য নিফাকের খণ্ডন। অন্যটিতে, এক দেহে যেমন দুই অন্তর একসঙ্গে থাকে না, তেমনি এক অন্তরে ঈমান আর কুফর একসঙ্গে থাকে না।"
          },
          {
            "en": "Al-Qurtubi then speaks in his own voice. There is only one heart, he says, holding either faith or disbelief, and hypocrisy, which poses as a middle station, is denied by the verse. The heart does not gather guidance and misguidance, or turning back to Allah and stubborn persistence. As-Sa'di keeps to the plain sense: this does not exist, so beware of saying of anyone that he has two hearts.",
            "bn": "এরপর কুরতুবী নিজের কথা বলেন। অন্তর একটিই, তাতে হয় ঈমান থাকে, নয়তো কুফর। নিফাক নিজেকে মাঝামাঝি এক অবস্থান বলে দেখায়, আয়াত সেটিকেই নাকচ করে। এক অন্তরে হেদায়েত আর গোমরাহি একসঙ্গে জমে না, আল্লাহর দিকে ফেরা আর জেদ ধরে থাকাও না। সা'দী সরল অর্থেই থাকেন। এমন কিছুর অস্তিত্ব নেই, তাই সাবধান, কারও সম্পর্কে বলবেন না যে তার দুটি অন্তর আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Likened to a Mother's Back",
          "bn": "মায়ের পিঠের সঙ্গে তুলনা"
        },
        "p": [
          {
            "en": "Zihar, as at-Tabari, al-Qurtubi and al-Baghawi define it, is a man's saying to his wife: you are to me like my mother's back. Al-Muyassar notes that in the age of ignorance this counted as a divorce, and Ma'arif al-Qur'an that they took it to make her unlawful forever. As-Sa'di shows why the comparison collapses: your mother is she who bore you, the most sacred of women to you, and your wife is the most lawful of women to you. How can one of two opposites be likened to the other?",
            "bn": "তাবারী, কুরতুবী ও বাগাভীর সংজ্ঞায় জিহার হল স্ত্রীকে স্বামীর এ কথা বলা: তুমি আমার কাছে আমার মায়ের পিঠের মতো। মুয়াসসার জানায়, জাহিলিয়াতে এটাকে তালাক ধরা হত। মাআরিফুল কুরআন বলে, তারা মনে করত এতে স্ত্রী চিরকালের জন্য হারাম হয়ে যায়। তুলনাটা কেন টেকে না, সা'দী তা দেখান। আপনার মা তিনি, যিনি আপনাকে জন্ম দিয়েছেন, নারীদের মধ্যে আপনার কাছে সবচেয়ে সম্মানিত ও সবচেয়ে নিষিদ্ধ। আর আপনার স্ত্রী নারীদের মধ্যে আপনার জন্য সবচেয়ে হালাল। দুটি বিপরীত জিনিসের একটিকে অন্যটির সঙ্গে তুলনা করা যায় কীভাবে?"
          },
          {
            "en": "At-Tabari puts the clause bluntly: Allah did not make such wives your mothers; He made the saying a lie on your part, and bound you to an expiation as a penalty. Qatada, in his report, says the same: Allah did not make her his mother, but He placed the expiation in it. Ibn Kathir and as-Sa'di set beside it 58:2, where their mothers are only those who gave birth to them, while al-Baghawi, al-Qurtubi and Ma'arif al-Qur'an leave the ruling's detail to Surah al-Mujadalah, 58:2 to 58:4.",
            "bn": "তাবারী বাক্যটিকে সোজাসুজি ব্যাখ্যা করেন। আল্লাহ এমন স্ত্রীদের তোমাদের মা বানাননি। বরং কথাটিকে তিনি তোমাদের পক্ষ থেকে মিথ্যা সাব্যস্ত করেছেন, আর শাস্তি হিসেবে তোমাদের উপর কাফফারা চাপিয়ে দিয়েছেন। কাতাদার বর্ণনাতেও একই কথা: আল্লাহ তাকে তার মা বানাননি, তবে এতে কাফফারা রেখেছেন। ইবন কাসীর ও সা'দী এর পাশে রাখেন ৫৮:২ আয়াত, যেখানে বলা হয়েছে, তাদের মা কেবল তারাই, যারা তাদের জন্ম দিয়েছে। বিধানের খুঁটিনাটি বাগাভী, কুরতুবী ও মাআরিফুল কুরআন রেখে দিয়েছেন সূরা মুজাদালার ৫৮:২ থেকে ৫৮:৪ আয়াতের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "The Name Zayd ibn Muhammad",
          "bn": "যায়েদ ইবন মুহাম্মাদ নামটি"
        },
        "p": [
          {
            "en": "On the third sentence the occasion is widely agreed. Al-Qurtubi reports that the people of tafsir agree it came down about Zayd ibn Harithah. Ibn Kathir explains: the Prophet ﷺ had adopted Zayd, his freed man, before prophethood, and he was called Zayd ibn Muhammad. Allah wished to cut off that attachment and that ascription, as He says later in the surah, at 33:40: Muhammad is not the father of any of your men.",
            "bn": "তৃতীয় বাক্যটির প্রেক্ষাপট নিয়ে প্রায় সবাই একমত। কুরতুবী জানান, তাফসীরবিদরা একমত যে এটি নাযিল হয়েছে যায়েদ ইবন হারিসা (রাঃ)-কে নিয়ে। ইবন কাসীর ব্যাখ্যা করেন: নবুওয়াতের আগেই নবী ﷺ তাঁর মুক্ত করা গোলাম যায়েদকে পালকপুত্র করে নিয়েছিলেন, আর লোকে তাঁকে ডাকত যায়েদ ইবন মুহাম্মাদ। আল্লাহ চাইলেন এই জুড়ে দেওয়া সম্পর্ক আর এই পরিচয় কেটে দিতে, যেমন সূরার পরের দিকে ৩৩:৪০ আয়াতে তিনি বলেছেন: মুহাম্মাদ তোমাদের কোনো পুরুষের পিতা নন।"
          },
          {
            "en": "Al-Qurtubi tells how the bond began, as reported from Anas ibn Malik and others. Zayd was taken captive from Syria, and came through Khadijah to the Prophet ﷺ, who freed and adopted him. When Zayd's father and uncle came to ransom him, the Prophet ﷺ, before his mission, said: let him choose. Zayd chose to stay with him over his freedom and his people, and the Prophet ﷺ called Quraysh to witness: he is my son.",
            "bn": "সম্পর্কটি কীভাবে শুরু হয়েছিল, কুরতুবী তা বলেন আনাস ইবন মালিক (রাঃ) ও অন্যদের সূত্রে বর্ণিত বিবরণ থেকে। যায়েদ শাম থেকে বন্দী হয়ে আসেন। খাদীজা (রাঃ)-এর হাত হয়ে তিনি পৌঁছান নবী ﷺ-এর কাছে। নবী ﷺ তাঁকে মুক্ত করে পালকপুত্র করে নেন। পরে যায়েদের বাবা ও চাচা মুক্তিপণ নিয়ে এলেন। তখনো নবুওয়াত আসেনি। নবী ﷺ বললেন, ওকে বেছে নিতে দাও। নিজের স্বাধীনতা আর আপনজনদের চেয়ে যায়েদ তাঁর কাছে থাকাকেই বেছে নিলেন। তখন নবী ﷺ কুরাইশকে সাক্ষী রেখে বললেন: এ আমার ছেলে।"
          },
          {
            "en": "Al-Qurtubi then cites a report the imams narrated from Abdullah ibn Umar, which al-Bukhari recorded (4782): We used not to call Zayd ibn Harithah, the freed slave of Allah's Messenger ﷺ, except Zayd ibn Muhammad, till the Qur'anic verse was revealed: Call them by the names of their fathers; that is more just in the sight of Allah. The words it names are from 33:5. Al-Baghawi says the clause abrogated adoption, under which an adopted man was called by the adopter's name and inherited from him.",
            "bn": "এরপর কুরতুবী আবদুল্লাহ ইবন উমর (রাঃ)-এর একটি বর্ণনা আনেন, যা ইমামরা বর্ণনা করেছেন। বুখারী এটি সংকলন করেছেন (৪৭৮২): আল্লাহর রাসূল ﷺ-এর মুক্ত করা গোলাম যায়েদ ইবন হারিসাকে আমরা যায়েদ ইবন মুহাম্মাদ ছাড়া অন্য নামে ডাকতাম না, যতক্ষণ না কুরআনের এ আয়াত নাযিল হল: তাদের ডাকো তাদের পিতার নামে, আল্লাহর কাছে এটাই অধিক ন্যায়সংগত। বর্ণনায় উল্লিখিত বাণীটি ৩৩:৫ আয়াতের। বাগাভী বলেন, এ বাক্য পালকপুত্র প্রথাকে রহিত করেছে। সে প্রথায় পালকপুত্রকে ডাকা হত গ্রহণকারীর নামে, আর সে তার মিরাসও পেত।"
          }
        ]
      },
      {
        "h": {
          "en": "Only Words in the Mouth",
          "bn": "শুধুই মুখের বুলি"
        },
        "p": [
          {
            "en": "Dhalikum qawlukum bi-afwahikum: that is your saying, with your mouths. At-Tabari applies it to both customs: a man's telling his wife she is like his mother's back, and his calling someone who is not his son his son, are mere words with no reality behind them. No lineage is established by the claim, and no wife becomes a mother. Al-Qurtubi says the phrase with your mouths underlines the falsity: a saying that exists only on the tongue.",
            "bn": "যালিকুম কাওলুকুম বিআফওয়াহিকুম: এগুলো তোমাদের মুখের কথা মাত্র। তাবারী কথাটি দুটি প্রথার উপরই খাটান। স্ত্রীকে মায়ের পিঠের মতো বলা, আর যে নিজের ছেলে নয় তাকে ছেলে বলে দাবি করা, দুটোই নিছক কথা, পেছনে কোনো বাস্তবতা নেই। এমন দাবিতে কারও বংশ প্রমাণিত হয় না, কোনো স্ত্রীও মা হয়ে যায় না। কুরতুবী বলেন, বিআফওয়াহিকুম, অর্থাৎ মুখ দিয়ে, শব্দটি কথাটির অসারতা আরও জোরালো করে। এ এমন কথা, যার অস্তিত্ব কেবল জিহ্বায়।"
          },
          {
            "en": "Ibn Kathir ties the phrase back to the opening image. Your adoption of him is a word that does not make him a real son, for he was created from the loins of another man, and he cannot have two fathers, just as one human being cannot have two hearts. As-Sa'di widens it into a general rule: to speak of anything as existing or happening when Allah has not made it so is falsehood, and such speech brings in its wake things the law rejects.",
            "bn": "ইবন কাসীর কথাটিকে আবার শুরুর উপমার সঙ্গে জুড়ে দেন। তোমার পালকপুত্র বানানো একটি কথা মাত্র, এতে সে আসল ছেলে হয়ে যায় না। কারণ তার জন্ম আরেক পুরুষের ঔরস থেকে। একজন মানুষের যেমন দুটি অন্তর হতে পারে না, তেমনি একজনের দুই পিতাও হতে পারে না। সা'দী একে একটি সাধারণ নীতিতে বিস্তৃত করেন। আল্লাহ যা বানাননি, তাকে আছে বা ঘটেছে বলে প্রচার করা মিথ্যা। এমন কথার পেছন পেছন আসে এমন সব বিষয়, যা শরীয়ত প্রত্যাখ্যান করে।"
          },
          {
            "en": "Against those words stands another: wa-llahu yaqulu l-haqq, and Allah says the truth. Sa'id ibn Jubayr, in Ibn Kathir, takes the truth as justice; as-Sa'di as certainty and truthfulness, which is why Allah commands that it be followed. At-Tabari adds that it is by His word that a lineage is established. Then wa huwa yahdi s-sabil, and He guides to the way: the straight path, says Qatada, while at-Tabari has Him making plain to His servants the way of truth.",
            "bn": "মানুষের এই কথার বিপরীতে আছে আরেক কথা: ওয়াল্লাহু ইয়াকূলুল হাক্ক, আর আল্লাহ বলেন সত্য কথা। ইবন কাসীরের বর্ণনায় সাঈদ ইবন জুবাইর হাক্ক অর্থ করেন ন্যায়। সা'দীর মতে এর অর্থ নিশ্চিত সত্য, আর সে কারণেই আল্লাহ তা অনুসরণের আদেশ দিয়েছেন। তাবারী যোগ করেন, কারও বংশ প্রমাণিত হয় আল্লাহর কথাতেই। এরপর ওয়া হুয়া ইয়াহদিস সাবীল, আর তিনিই পথ দেখান। কাতাদার মতে সে পথ সিরাতুল মুস্তাকীম। তাবারীর ব্যাখ্যায় আল্লাহ তাঁর বান্দাদের সামনে সত্যের পথ স্পষ্ট করে দেন।"
          },
          {
            "en": "Qatada, in at-Tabari, closes the clause on adoption with a saying of the Prophet ﷺ that he says reached him. Al-Bukhari recorded it from Sa'd (6766): Whoever claims to be the son of a person other than his father, and he knows that person is not his father, then Paradise will be forbidden for him. Al-Bukhari does not attach it to this verse. Its warning falls on a knowing false claim of descent, and the next verse, 33:5, lifts the blame for an honest mistake.",
            "bn": "তাবারীর বর্ণনায় কাতাদা পালকপুত্রের বাক্যটির আলোচনা শেষ করেন নবী ﷺ-এর একটি বাণী দিয়ে, যা তাঁর কাছে পৌঁছেছে বলে তিনি জানান। বুখারী সা'দ (রাঃ) থেকে এটি সংকলন করেছেন (৬৭৬৬): যে ব্যক্তি নিজের পিতা ছাড়া অন্য কারও সন্তান বলে নিজেকে দাবি করে, অথচ সে জানে লোকটি তার পিতা নয়, তার জন্য জান্নাত হারাম। বুখারী একে এ আয়াতের সঙ্গে যুক্ত করেননি। এর সতর্কবাণী জেনেবুঝে মিথ্যা বংশপরিচয় দাবি করার উপর। আর ঠিক পরের আয়াত, ৩৩:৫, অনিচ্ছাকৃত ভুলের দায় তুলে নিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Lineage Kept, Care Untouched",
          "bn": "বংশ অটুট, মমতাও অটুট"
        },
        "p": [
          {
            "en": "What the verse denies is a name and a lineage, not affection. Ibn Kathir, treating 33:4 and 33:5 together, writes that calling someone son as a mark of honour and endearment is not what it forbids, and recalls the Prophet ﷺ addressing the young boys of Banu Abd al-Muttalib at the Jamarat as my little sons. Muslim recorded from Anas (2151): Allah's Messenger ﷺ addressed me: O my son. Ma'arif al-Qur'an is more cautious: such a word from plain affection is permissible, it says, but not the better choice, since it outwardly resembles what was forbidden.",
            "bn": "আয়াতটি যা নাকচ করে তা হল নাম ও বংশপরিচয়, মমতা নয়। ৩৩:৪ ও ৩৩:৫ আয়াতের একসঙ্গে আলোচনায় ইবন কাসীর লেখেন, সম্মান ও স্নেহ বোঝাতে কাউকে ছেলে বলে ডাকা এ আয়াতের নিষেধের আওতায় পড়ে না। তিনি স্মরণ করিয়ে দেন, জামরাতে নবী ﷺ বনু আবদুল মুত্তালিবের ছোট ছেলেদের ডেকেছিলেন আমার বাছারা বলে। মুসলিম আনাস (রাঃ) থেকে সংকলন করেছেন (২১৫১): আল্লাহর রাসূল ﷺ আমাকে বললেন, হে আমার বাছা। মাআরিফুল কুরআন এখানে একটু বেশি সাবধানী। নিছক স্নেহ থেকে এমন ডাক জায়েয, তবে উত্তম নয়, কারণ বাহ্যিকভাবে তা নিষিদ্ধ বিষয়ের মতো দেখায়।"
          },
          {
            "en": "Ibn Kathir adds that a foster son through nursing is, in the Shari'a, like a son of a man's own loins in what it makes unlawful, citing the saying in the two Sahihs that nursing makes unlawful what lineage makes unlawful. And Zayd lost nothing of his place. Al-Qurtubi records that the Prophet ﷺ made him commander at Mu'tah, where he was killed in the year 8, and that when news came of Zayd and Ja'far he wept and said: my two brothers, my companions, my companions in talk.",
            "bn": "ইবন কাসীর আরও বলেন, দুধপানের মাধ্যমে যে দুধছেলে, হারামের বিধানে শরীয়ত তাকে ঔরসজাত ছেলের মতোই গণ্য করে। এর দলিল হিসেবে তিনি দুই সহীহ গ্রন্থের সেই বাণী আনেন: বংশের কারণে যা হারাম হয়, দুধপানের কারণেও তা হারাম হয়। আর যায়েদ (রাঃ)-এর মর্যাদা একটুও কমেনি। কুরতুবী জানান, নবী ﷺ তাঁকে মুতার যুদ্ধে সেনাপতি করেছিলেন, আর ৮ হিজরিতে সেখানেই তিনি শহীদ হন। যায়েদ ও জাফরের মৃত্যুসংবাদ এলে নবী ﷺ কেঁদে বলেছিলেন: আমার দুই ভাই, আমার দুই সঙ্গী, আমার দুই আলাপের সাথী।"
          },
          {
            "en": "So the verse speaks to names and descent, and this article draws no ruling beyond it; how a particular family should arrange its affairs is a question for a scholar who knows them. Nothing in the tafsirs read here treats the care that adoptive and foster families give as blameworthy. The verse's own lesson is wider: no man has two hearts, a harsh word does not make a mother, and a name does not make a son. Allah says the truth, and He guides to the way.",
            "bn": "তাই আয়াতটির কথা নাম ও বংশপরিচয় নিয়ে, আর এ লেখা এর বাইরে কোনো বিধান টানে না। কোনো নির্দিষ্ট পরিবার কীভাবে নিজেদের বিষয় সাজাবে, সে প্রশ্ন এমন আলেমের কাছে, যিনি তাদের অবস্থা জানেন। এখানে পড়া তাফসীরগুলোর কোথাও পালক বা দুধসম্পর্কের পরিবারের দেওয়া যত্ন ও লালনপালনকে দোষের বলা হয়নি। আয়াতটির নিজের শিক্ষা আরও বড়। কোনো মানুষের দুটি অন্তর নেই, কঠোর এক কথায় কেউ মা হয়ে যায় না, আর নাম দিলেই কেউ ছেলে হয়ে যায় না। আল্লাহ বলেন সত্য কথা, আর তিনিই পথ দেখান।"
          }
        ]
      }
    ]
  },
  "33:5": {
    "sections": [
      {
        "h": {
          "en": "What to Say Instead",
          "bn": "তাহলে কী বলে ডাকব"
        },
        "p": [
          {
            "en": "The verse before this, 33:4, took something away: Allah has not made your adopted sons your sons; that is only a saying in your mouths. This verse tells people what to say instead. Ud'uhum li-aba'ihim: call them by their fathers. As-Sa'di describes the movement: Allah now states openly that they are to leave the earlier practice, which carried a false statement, and to call these sons by the fathers who begot them.",
            "bn": "আগের আয়াত, ৩৩:৪, একটা জিনিস সরিয়ে নিয়েছিল: তোমাদের পালকপুত্রদের আল্লাহ তোমাদের পুত্র বানাননি, ওটা কেবল তোমাদের মুখের কথা। তাহলে মানুষ তাদের কী বলে ডাকবে? এ আয়াত সেটাই শেখায়। উদঊহুম লিআবাইহিম: তাদের ডাকো তাদের পিতার নামে। সা'দী এই এগিয়ে যাওয়াটা ধরিয়ে দেন। আগের রীতির ভেতরে একটা মিথ্যা কথা ছিল, আল্লাহ এবার খোলাখুলি সেটা ছাড়তে বলছেন। ডাকতে বলছেন সেই পিতাদের নামে, যাঁরা তাদের জন্ম দিয়েছেন।"
          },
          {
            "en": "At-Tabari makes it concrete. Trace those whom you joined to your own lineage back to their fathers, he says, and he hears the Prophet ﷺ himself addressed: join Zayd's lineage to his father Harithah, and do not call him Zayd ibn Muhammad. How Zayd came to carry that name is told in the reflection on 33:4, and the marriage that followed in the reflection on 33:37.",
            "bn": "তাবারী কথাটাকে হাতে ধরা যায় এমন করে দেন। যাদের বংশ তোমরা নিজেদের সঙ্গে জুড়ে নিয়েছিলে, তাদের ফিরিয়ে দাও তাদের পিতার দিকে। তাঁর ব্যাখ্যায় এ সম্বোধন স্বয়ং নবী ﷺ-এর প্রতিও: যায়েদের বংশ তার পিতা হারিসার সঙ্গে যুক্ত করুন, তাকে যায়েদ ইবন মুহাম্মাদ বলে ডাকবেন না। যায়েদ (রাঃ) কীভাবে ওই নাম পেয়েছিলেন, তা আছে ৩৩:৪ আয়াতের আলোচনায়। পরের বিয়ের কথা আছে ৩৩:৩৭ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Custom Being Undone",
          "bn": "যে রীতি ভাঙা হল"
        },
        "p": [
          {
            "en": "What was the old practice? Al-Qurtubi passes on a description. In the age of ignorance, when a man admired another's toughness and wit, he would join him to himself, assign him a male child's share of his inheritance, and the man would be called after him, so-and-so son of so-and-so. In that description it is a person's descent that changes hands. The care of a child in need is not what it describes.",
            "bn": "পুরোনো রীতিটা আসলে কেমন ছিল? কুরতুবী একটা বর্ণনা তুলে ধরেন। জাহিলিয়াতে কোনো পুরুষের শক্তি-সামর্থ্য আর বুদ্ধি-চাতুর্য কারও ভালো লেগে গেলে সে তাকে নিজের সঙ্গে জুড়ে নিত। নিজের মিরাস থেকে তাকে দিত ছেলের সমান ভাগ। লোকেও তাকে ডাকত তারই ছেলে বলে, অমুকের ছেলে অমুক। এ বর্ণনায় যা হাতবদল হচ্ছে তা একজন মানুষের বংশপরিচয়। অসহায় কোনো শিশুর লালনপালনের কথা এখানে নেই।"
          },
          {
            "en": "'A'ishah (RA) recalls the change from inside a household. In al-Bukhari (5088) she tells how Abu Hudhayfa adopted Salim, as the Prophet ﷺ had adopted Zayd, and how an adopted man used to be called after his adopter and inherit from him, until Allah revealed these words. Then such men were returned to their fathers, and whoever had no known father became a mawla and a brother in religion. This is a summary, not a quotation. An-Nahhas, in al-Qurtubi, says the verse abrogated the adoption people had practised; Ibn Kathir says it abrogated what had been allowed at the beginning of Islam.",
            "bn": "একটা পরিবারের ভেতর থেকে এই বদলের কথা শোনান আয়েশা (রাঃ)। বুখারীর বর্ণনায় (৫০৮৮) তিনি বলেন, নবী ﷺ যেমন যায়েদকে পালকপুত্র করেছিলেন, আবু হুযাইফা (রাঃ)-ও তেমনি সালিমকে করেছিলেন। তখন পালকপুত্রকে ডাকা হত গ্রহণকারীর নামে, সে তার মিরাসও পেত। তারপর আল্লাহ এ কথাগুলো নাযিল করলেন। তখন তাদের ফিরিয়ে দেওয়া হল নিজ নিজ পিতার পরিচয়ে। যার পিতা জানা গেল না, সে হল মাওলা ও দ্বীনি ভাই। এটি সারকথা, হুবহু উদ্ধৃতি নয়। কুরতুবীর উদ্ধৃতিতে নাহহাস বলেন, পালকপুত্র গ্রহণের যে চর্চা মানুষের মধ্যে ছিল, আয়াতটি তা রহিত করেছে। ইবন কাসীর বলেন, রহিত করেছে সেটা, ইসলামের শুরুতে যার অনুমতি ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "More Just, and Also Truer",
          "bn": "বেশি ন্যায্য, বেশি সত্য"
        },
        "p": [
          {
            "en": "Huwa aqsatu 'inda llah: that is more just with Allah. Qatada, in at-Tabari, explains aqsat as more just, and al-Qurtubi and al-Baghawi say the same. At-Tabari adds two words of his own: calling them by their fathers is more just with Allah, truer and more correct than calling them by others and tracing them to men who claimed them though they were not their sons. As-Sa'di has more just, more upright and better guided.",
            "bn": "হুয়া আকসাতু ইনদাল্লাহ: আল্লাহর কাছে এটাই বেশি ন্যায়সংগত। তাবারীর বর্ণনায় কাতাদা আকসাত শব্দের অর্থ করেন বেশি ইনসাফপূর্ণ। কুরতুবী ও বাগাভীও তা-ই বলেন। তাবারী নিজে আরও দুটি কথা যোগ করেন। যারা তাদের জন্ম না দিয়েও নিজের বলে দাবি করেছে, তাদের নামে ডাকার চেয়ে পিতার নামে ডাকা আল্লাহর কাছে বেশি ইনসাফের, বেশি সত্য আর বেশি সঠিক। সা'দী বলেন, বেশি ন্যায্য, বেশি সোজা, হেদায়েতের বেশি কাছে।"
          },
          {
            "en": "The phrase aqsatu 'inda llah stands in 2:282 as well, where it describes writing down a debt, small or large, with its term. Setting them side by side is this reflection's own observation, not something the commentaries read here say. In both places a true record protects people. There it is a lender and a borrower; here it is a person whose descent would otherwise be written over by someone else's.",
            "bn": "আকসাতু ইনদাল্লাহ কথাটি ২:২৮২ আয়াতেও আছে। সেখানে কথা হচ্ছে ঋণ নিয়ে, ছোট হোক বা বড়, মেয়াদসহ তা লিখে রাখার ব্যাপারে। আয়াত দুটিকে পাশাপাশি রাখা এ লেখার নিজস্ব পর্যবেক্ষণ। এখানে পড়া তাফসীরগুলো কথাটা বলেনি। দুই জায়গাতেই সঠিক তথ্য মানুষকে রক্ষা করে। সেখানে রক্ষা পায় ঋণদাতা আর ঋণগ্রহীতা। এখানে রক্ষা পায় এমন একজন, যার বংশপরিচয় নইলে অন্যের নামের নিচে চাপা পড়ে যেত।"
          }
        ]
      },
      {
        "h": {
          "en": "If No Father's Name Survives",
          "bn": "পিতার নাম যখন অজানা"
        },
        "p": [
          {
            "en": "Fa-in lam ta'lamu aba'ahum: and if you do not know their fathers. The verse foresees the gap, and an-Nahhas, in al-Qurtubi, sets out an order for it. People were told to call the man by his known father. If he had no known father, they traced him to his wala', the tie with whoever had freed him. If he had no known wala' either, the speaker would say to him: my brother, meaning in religion. The passage then quotes 49:10, that the believers are but brothers.",
            "bn": "ফাইন লাম তা'লামূ আবাআহুম: আর যদি তোমরা তাদের পিতাদের না জানো। এমন ফাঁক যে থাকবে, আয়াত তা আগেই ধরে নিয়েছে। কুরতুবীর উদ্ধৃতিতে নাহহাস এর একটা ক্রম দেখান। মানুষকে বলা হল, জানা পিতার নামে ডাকো। পিতা জানা না থাকলে তারা তাকে যুক্ত করত তার ওয়ালার সঙ্গে, মানে যে তাকে মুক্ত করেছে তার সঙ্গের সম্পর্কে। সেই ওয়ালাও জানা না থাকলে বলত: হে আমার ভাই, অর্থাৎ দ্বীনের ভাই। এরপর সেখানে উদ্ধৃত হয়েছে ৪৯:১০ আয়াত, মু'মিনরা তো পরস্পর ভাই।"
          },
          {
            "en": "As-Sa'di turns the clause into a discipline of speech. If their fathers are known, they are called by them; if not, one stops at what is known of them, which is brotherhood in religion and allegiance. Do not suppose, he warns, that not knowing their fathers excuses calling them after those who adopted them, for the objection is not removed by that. He holds that leaving the old form is binding. The ruling is his, and it concerns descent.",
            "bn": "সা'দী এ বাক্য থেকে কথা বলার একটা শৃঙ্খলা বের করেন। পিতা জানা থাকলে পিতার নামেই ডাকা হবে। জানা না থাকলে যতটুকু জানা আছে ততটুকুতেই থামতে হবে, আর তা হল দ্বীনি ভ্রাতৃত্ব ও বন্ধুত্ব। তিনি সাবধান করেন, পিতাকে না জানাটা যেন পালনকারীর নামে ডাকার অজুহাত না হয়, কারণ আপত্তির জায়গাটা এতে দূর হয় না। তাঁর মতে পুরোনো ডাক ছেড়ে দেওয়া বাধ্যতামূলক। বিধানটি তাঁর, আর এর বিষয় বংশপরিচয়।"
          },
          {
            "en": "Ibn Kathir hears a kindness in it. They are your brothers in religion and your mawali, he says, in place of the lineage they missed. A father's name can be lost in many ways, and a child has no hand in any of them. The verse does not ask how it was lost. It gives a word of belonging at once, the same word believers use for each other.",
            "bn": "ইবন কাসীর এখানে একটা মমতার সুর শোনেন। তাঁর কথায়, যে বংশপরিচয় তারা পায়নি, তার বদলে তারা পেল এই পরিচয়: তোমাদের দ্বীনি ভাই ও মাওলা। পিতার নাম কত ভাবেই না হারাতে পারে, আর তার কোনোটিতেই সন্তানের হাত থাকে না। আয়াত জানতে চায় না নামটা কীভাবে হারাল। সঙ্গে সঙ্গে তাকে আপন করে নেওয়ার একটা শব্দ দেয়, যে শব্দে মু'মিনরা একে অন্যকে ডাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Two Senses of Mawali",
          "bn": "মাওয়ালী শব্দের দুই অর্থ"
        },
        "p": [
          {
            "en": "Wa-mawalikum: and your mawali. The word has more than a single sense, and the commentators choose between them. At-Tabari reads each half with its own condition: they are your brothers in religion if they belong to your faith, and your mawali if you are the ones who freed them, and they are not your sons. Al-Baghawi begins with freed men too, then records another view under the words it is said: your mawali are your allies in religion.",
            "bn": "ওয়া মাওয়ালীকুম: আর তোমাদের মাওয়ালী। শব্দটির একাধিক অর্থ আছে, আর মুফাসসিররা তার মধ্য থেকে বেছে নেন। তাবারী দুই অংশকে দুটি শর্তসহ পড়েন। তারা তোমাদের দ্বীনি ভাই, যদি তারা তোমাদের ধর্মের মানুষ হয়। আর তোমাদের মাওয়ালী, যদি তোমরাই তাদের মুক্ত করে থাকো। তবে তারা তোমাদের ছেলে নয়। বাগাভীও শুরু করেন মুক্ত করা মানুষের অর্থ দিয়ে। এরপর 'বলা হয়' কথাটি দিয়ে আরেকটি মত আনেন: তোমাদের মাওয়ালী মানে দ্বীনের ক্ষেত্রে তোমাদের বন্ধু ও সহায়।"
          },
          {
            "en": "As-Sa'di and the Muyassar take the second path. Your mawali in that, as-Sa'di writes, meaning in Allah's religion, so call them by the sincere brotherhood of faith and by allegiance upon it. On the first reading the word remembers that a person was once freed; on the second it speaks only of loyalty in faith. The two stand side by side in the commentaries, and on either of them the person is not left without a tie.",
            "bn": "সা'দী ও মুয়াসসার ধরেন দ্বিতীয় পথটি। সা'দী লেখেন, এ ব্যাপারে তারা তোমাদের মাওয়ালী, অর্থাৎ আল্লাহর দ্বীনের ব্যাপারে। তাই তাদের ডাকো ঈমানের খাঁটি ভ্রাতৃত্বের নামে, আর সেই ভিত্তিতে গড়া বন্ধুত্বের নামে। প্রথম অর্থে শব্দটি মনে রাখে যে মানুষটি একদিন মুক্তি পেয়েছিল। দ্বিতীয় অর্থে এর কথা শুধু দ্বীনের বন্ধন নিয়ে। তাফসীরে দুটি মতই পাশাপাশি আছে। আর যেটিই ধরা হোক, মানুষটি সম্পর্কহীন থেকে যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Our Brother and Our Mawla",
          "bn": "আমাদের ভাই, আমাদের মাওলা"
        },
        "p": [
          {
            "en": "Ibn Kathir finds both words of the verse in a scene from the life of the Prophet ﷺ, which al-Bukhari (2699) records from al-Bara' within a long account. As the Prophet ﷺ was leaving Makkah, Hamza's daughter ran after them, calling: O uncle, O uncle. 'Ali took her by the hand and gave her to Fatimah. Then 'Ali, Ja'far and Zayd each claimed the right to raise her. She was the daughter of their uncle, said 'Ali and Ja'far, and Ja'far added that her aunt was his wife; she was his brother's daughter, said Zayd.",
            "bn": "আয়াতের শব্দ দুটিকেই ইবন কাসীর খুঁজে পান নবী ﷺ-এর জীবনের একটি দৃশ্যে। বুখারী (২৬৯৯) বারা (রাঃ) থেকে এক দীর্ঘ বর্ণনার ভেতরে তা এনেছেন। নবী ﷺ তখন মক্কা ছেড়ে যাচ্ছেন। হামযা (রাঃ)-এর মেয়ে তাঁদের পেছনে ছুটল, ডাকতে লাগল: চাচা, ও চাচা! আলী (রাঃ) তার হাত ধরে তাকে ফাতিমা (রাঃ)-এর কাছে দিলেন। এরপর আলী, জা'ফর ও যায়েদ (রাঃ) প্রত্যেকেই তাকে লালন করার হক দাবি করলেন। আলী ও জা'ফর বললেন, সে আমার চাচার মেয়ে। জা'ফর আরও বললেন, তার খালা আমার স্ত্রী। যায়েদ বললেন, সে আমার ভাইয়ের মেয়ে।"
          },
          {
            "en": "The Prophet ﷺ gave her to her aunt, saying that a mother's sister holds a mother's place, and then he had a word for each of the three men. To Zayd, in the published English, he said: \"You are our brother (in faith) and our freed slave.\" The bracket is the translator's. The Arabic is akhuna wa-mawlana, our brother and our mawla, and Ibn Kathir says it is just as Allah says here: your brothers in religion and your mawali. He admires the judgement too: it was right, and it left each of them content.",
            "bn": "নবী ﷺ মেয়েটিকে দিলেন তার খালার কাছে, বললেন, খালা মায়ের জায়গায়। তারপর তিনজনের প্রত্যেককে তিনি একটি করে কথা বললেন। যায়েদকে বললেন: \"তুমি আমাদের ভাই ও আমাদের মাওলা।\" (আমাদের অনুবাদ) প্রকাশিত ইংরেজি অনুবাদে বন্ধনীতে 'দ্বীনের' কথাটি আছে, সেটি অনুবাদকের যোগ করা। আরবিতে আছে আখূনা ওয়া মাওলানা। ইবন কাসীর বলেন, এ আয়াতে আল্লাহ যেমন বলেছেন, এ ঠিক তেমনই: তোমাদের দ্বীনি ভাই ও তোমাদের মাওয়ালী। ফয়সালাটিরও তিনি প্রশংসা করেন। তা হক ছিল, আবার প্রত্যেককে খুশিও করেছিল।"
          },
          {
            "en": "The dispute itself deserves a second look. Three Companions were asking for the right to bring up a girl who was not their own daughter, and the report has no word of blame for their wanting it. Al-Bukhari does not connect the report to this verse; the link is Ibn Kathir's. Still, anyone who has opened a home to another family's child may recognise that eagerness, and may take heart from the honour given to the aunt who received her.",
            "bn": "তাঁদের এই দাবি-পাল্টা দাবিটাও আরেকবার দেখার মতো। তিনজন সাহাবী একটি মেয়েকে বড় করার হক চাইছেন, অথচ সে তাঁদের কারও নিজের মেয়ে নয়। এমন চাওয়ার জন্য বর্ণনাটিতে তাঁদের প্রতি একটি দোষের কথাও নেই। বুখারী হাদিসটিকে এ আয়াতের সঙ্গে জোড়েননি, জুড়েছেন ইবন কাসীর। তবু অন্য পরিবারের সন্তানের জন্য যিনি নিজের ঘরের দরজা খুলে দিয়েছেন, তিনি হয়তো এই ব্যাকুলতা চিনতে পারবেন। যে খালা মেয়েটিকে পেলেন, তাঁকে দেওয়া সম্মান থেকে তিনি সাহসও পেতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Abu Bakra Finds His Place",
          "bn": "আবু বাকরা নিজের জায়গা খুঁজে পান"
        },
        "p": [
          {
            "en": "At-Tabari carries, with a chain, a saying of the Companion Abu Bakra. He recited this verse and said: I am among those whose father is not known, and I am among your brothers in religion (our translation). In al-Qurtubi's telling he says: I am your brother in religion and your mawla; and al-Qurtubi notes that the hadith scholars list him as Nufay' ibn al-Harith. He saw the place the verse had kept for him, and said so aloud.",
            "bn": "সাহাবী আবু বাকরা (রাঃ)-এর একটি কথা তাবারী সনদসহ এনেছেন। তিনি এ আয়াত পড়ে বললেন: আমি তাদেরই একজন, যাদের পিতা অজানা, আর আমি তোমাদের দ্বীনি ভাইদের একজন (আমাদের অনুবাদ)। কুরতুবীর বর্ণনায় তাঁর কথা: আমি তোমাদের দ্বীনি ভাই ও তোমাদের মাওলা। কুরতুবী এটাও জানান যে হাদিসের আলেমরা তাঁর নাম লেখেন নুফাই' ইবনুল হারিস। আয়াতে তাঁর জন্য রাখা জায়গাটা তিনি দেখলেন, আর সে কথা মুখ ফুটে বললেন।"
          },
          {
            "en": "Al-Baghawi ends his comment on this verse with a warning narrated by Sa'd and by this same Abu Bakra, about anyone who knowingly claims a father other than his own. Al-Bukhari records it (6766), and its wording is in the reflection on 33:4. Al-Qurtubi adds a narration of Abu Dharr, found in al-Bukhari (3508), which is severe. Ibn Kathir explains its kind: a stern threat about disowning a lineage that is known. It is not aimed at a person who does not know, nor is it repeated here against adopted children or those who raise them, and it gives nobody a licence to judge another's faith.",
            "bn": "বাগাভী এ আয়াতের আলোচনা শেষ করেন একটি সতর্কবাণী দিয়ে, যা বর্ণনা করেছেন সা'দ (রাঃ) ও এই আবু বাকরা (রাঃ)-ই। কথাটা তার ব্যাপারে, যে জেনেশুনে নিজের পিতা ছাড়া অন্য কাউকে পিতা বলে দাবি করে। বুখারী এটি সংকলন করেছেন (৬৭৬৬), এর ভাষ্য আছে ৩৩:৪ আয়াতের আলোচনায়। কুরতুবী সঙ্গে আনেন আবু যার (রাঃ)-এর একটি বর্ণনা, যা বুখারীতে আছে (৩৫০৮) এবং বেশ কঠোর। এর ধরনটা ইবন কাসীর বুঝিয়ে দেন: জানা বংশপরিচয় অস্বীকার করার ব্যাপারে এ এক কড়া হুমকি। যে জানেই না, তার দিকে এ কথা তাক করা নয়। পালক সন্তান কিংবা যাঁরা তাদের বড় করেন, তাঁদের বিরুদ্ধেও কথাটা এখানে আনা হয়নি। আর এ থেকে অন্যের ঈমান বিচার করার অনুমতিও কারও মেলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Slip, a Guess, a Habit",
          "bn": "মুখ ফসকানো, ভুল ধারণা, পুরোনো অভ্যাস"
        },
        "p": [
          {
            "en": "Wa-laysa 'alaykum junahun fima akhta'tum bih: there is no blame on you for what you erred in. Which error? Qatada, in at-Tabari and al-Baghawi, says it is calling a man after someone other than his father while believing it to be so. Al-Qurtubi first describes a slip of the tongue, the old name coming out unintended, and as-Sa'di names both kinds. Ibn Kathir describes a mistake made after effort, when a person has done all he can to find the true parentage and still gets it wrong.",
            "bn": "ওয়া লাইসা আলাইকুম জুনাহুন ফীমা আখতা'তুম বিহ: তোমরা যা ভুল করে ফেলো, তাতে তোমাদের কোনো গুনাহ নেই। কোন ভুল? তাবারী ও বাগাভীর উদ্ধৃতিতে কাতাদা বলেন, কাউকে তার পিতা ছাড়া অন্যের নামে ডাকা, অথচ যে ডাকছে সে সেটাকেই ঠিক মনে করছে। কুরতুবী আগে বলেন মুখ ফসকে যাওয়ার কথা, না চাইতেই পুরোনো নামটা বেরিয়ে আসা। সা'দী দুই রকমের কথাই বলেন। ইবন কাসীর বলেন চেষ্টার পরের ভুলের কথা: আসল পরিচয় খুঁজতে মানুষটি সাধ্যমতো সব করেছে, তবু ভুল হয়ে গেছে।"
          },
          {
            "en": "Al-Baghawi's first reading divides by time: the error is what was done before the prohibition, and what your hearts intended is calling them so after it. Mujahid, in at-Tabari, likewise says the deliberate is what comes after the clarification and prohibition, in this matter and in others. Al-Qurtubi also records that 'Ata' and many scholars took the words generally, of any mistake, and applied them to certain oaths.",
            "bn": "বাগাভীর প্রথম ব্যাখ্যায় ভাগটা সময়ের। ভুল হল নিষেধ আসার আগে যা হয়ে গেছে, আর অন্তরের ইচ্ছাকৃত কাজ হল নিষেধের পরেও ওই নামে ডাকা। তাবারীর বর্ণনায় মুজাহিদও বলেন, ইচ্ছাকৃত সেটাই, যা স্পষ্ট বর্ণনা ও নিষেধের পরে ঘটে, এ বিষয়ে হোক বা অন্য বিষয়ে। কুরতুবী আরও জানান, আতা ও বহু আলেম কথাটিকে সাধারণ অর্থে নিয়েছেন, যেকোনো ভুলের বেলায়, আর কিছু শপথের ক্ষেত্রেও তা প্রয়োগ করেছেন।"
          },
          {
            "en": "What of a name that has simply stuck? Al-Qurtubi gives the case of al-Miqdad ibn 'Amr, whom al-Aswad had adopted in the age of ignorance and who was hardly known except as al-Miqdad ibn al-Aswad. When the verse came down he said: I am the son of 'Amr. The familiar name stayed in use all the same, and al-Qurtubi says nobody in the past was heard to call its users sinful. For Zayd he holds otherwise: he may not be called Zayd ibn Muhammad.",
            "bn": "আর যে নাম লোকের মুখে মুখে বসে গেছে, তার কী হবে? কুরতুবী আনেন মিকদাদ ইবন আমর (রাঃ)-এর উদাহরণ। জাহিলিয়াতে আসওয়াদ তাঁকে পালকপুত্র করেছিল, আর মিকদাদ ইবনুল আসওয়াদ ছাড়া অন্য নামে তাঁকে প্রায় কেউ চিনতই না। আয়াত নাযিল হলে তিনি বললেন: আমি আমরের ছেলে। তবু চেনা নামটা চালু থেকে গেল। কুরতুবী বলেন, এ নামে ডাকার জন্য আগের যুগের কেউ কাউকে গুনাহগার বলেছেন বলে শোনা যায়নি। যায়েদ (রাঃ)-এর বেলায় তাঁর মত আলাদা: তাঁকে যায়েদ ইবন মুহাম্মাদ বলা যাবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Name Corrected, Love Untouched",
          "bn": "নাম শুধরাল, ভালোবাসা রইল"
        },
        "p": [
          {
            "en": "Wa-lakin ma ta'ammadat qulubukum: but what your hearts intended. The sin, says at-Tabari, is in tracing a man to someone other than his father while knowing better. Ibn Kathir sets beside it 2:225, where Allah does not take people to task for idle words in their oaths but for what their hearts have earned. He also recalls the prayer about forgetting and error, treated in the reflection on 2:286, and the judge who errs after effort, in the reflection on 21:79.",
            "bn": "ওয়া লাকিম মা তাআম্মাদাত কুলূবুকুম: তবে তোমাদের অন্তর যা ইচ্ছা করে করেছে। তাবারী বলেন, গুনাহ হল জেনেশুনে কাউকে তার পিতা ছাড়া অন্যের সঙ্গে জুড়ে দেওয়া। ইবন কাসীর এর পাশে রাখেন ২:২২৫ আয়াত। সেখানে আল্লাহ শপথের বেখেয়াল কথার জন্য ধরেন না, ধরেন অন্তর যা অর্জন করেছে তার জন্য। ভুলে যাওয়া ও ভুল করা নিয়ে দোয়াটিও তিনি মনে করিয়ে দেন, যার কথা আছে ২:২৮৬ আয়াতের আলোচনায়। আর চেষ্টার পরেও যে বিচারকের ভুল হয়, তাঁর কথা আছে ২১:৭৯ আয়াতের আলোচনায়।"
          },
          {
            "en": "Then two names close the verse, Ghafur and Rahim, and the commentators share them out differently. Al-Qurtubi: Forgiving of the deliberate act, Merciful in lifting the sin of the mistake. The Muyassar: Forgiving to whoever erred, Merciful to whoever repented. As-Sa'di: He did not punish you for what was past, and in mercy He made clear the rulings that set your religion and your worldly life right.",
            "bn": "আয়াত শেষ হয় দুটি নামে, গাফূর ও রাহীম। মুফাসসিররা নাম দুটির ভাগ করেন ভিন্ন ভিন্নভাবে। কুরতুবী: ইচ্ছাকৃত কাজের জন্য ক্ষমাশীল, আর ভুলের গুনাহ তুলে নিয়ে দয়ালু। মুয়াসসার: যে ভুল করেছে তার জন্য ক্ষমাশীল, যে তওবা করেছে তার জন্য দয়ালু। সা'দী: যা হয়ে গেছে তার জন্য তিনি তোমাদের শাস্তি দেননি। আর দয়া করে তিনি স্পষ্ট করে দিয়েছেন সেই বিধান, যা তোমাদের দ্বীন ও দুনিয়া দুটোই ঠিক করে দেয়।"
          },
          {
            "en": "The verse describes how descent is to be spoken of. It licenses nothing against adopted children, against people whose parentage is unknown, or against those who raise them: no teasing, no prying, no lower seat. No ruling is drawn here for any family's arrangements; that belongs to a scholar who knows them. Of orphans, 2:220 says that if you mix your affairs with theirs, they are your brothers; setting it here is this reflection's own link. Feeding, teaching and loving a child born to others is not what was corrected here. A name was.",
            "bn": "আয়াতটির বিষয় হল কারও বংশপরিচয় কীভাবে বলা হবে। পালক সন্তান, যাদের পিতামাতা অজানা, কিংবা যাঁরা তাদের বড় করেন, তাঁদের কারও বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। খোঁটা দেওয়া নয়, খুঁচিয়ে জানতে চাওয়া নয়, নিচু আসনে বসানোও নয়। কোনো পরিবারের ব্যবস্থা কেমন হবে, সে বিধানও এখানে টানা হচ্ছে না। তা বলবেন এমন আলেম, যিনি তাদের অবস্থা জানেন। এতিমদের নিয়ে ২:২২০ আয়াত বলে, তোমরা তাদের সঙ্গে মিলেমিশে থাকলে তারা তো তোমাদেরই ভাই। আয়াতটি এখানে আনা এ লেখার নিজস্ব সংযোগ। অন্যের ঘরে জন্মানো শিশুকে খাওয়ানো, শেখানো, ভালোবাসা, এগুলো এখানে শুধরানো হয়নি। শুধরানো হয়েছে একটা নাম।"
          }
        ]
      }
    ]
  },
  "33:6": {
    "sections": [
      {
        "h": {
          "en": "After the Three Denials",
          "bn": "তিন অস্বীকৃতির পর"
        },
        "p": [
          {
            "en": "Surah al-Ahzab opens on the pain inflicted on the Prophet ﷺ by the disbelievers and the hypocrites, and Ma'arif al-Qur'an reads the verses just before it as cutting away three customs of the age of ignorance: that a man might carry two hearts in a single chest, that a wife put away by zihar becomes a mother, and that an adopted son becomes a real son, in 33:4 and 33:5. Each false tie is severed, and the verse then raises the true ties in their place, the first being the believer's bond to the Prophet.",
            "bn": "সূরা আহযাব শুরু হয় কাফির ও মুনাফিকদের হাতে নবী ﷺ-এর পাওয়া কষ্টের কথা দিয়ে। মাআরিফুল কুরআন বলছে, এ আয়াতের ঠিক আগে ৩৩:৪ ও ৩৩:৫ আয়াত জাহিলিয়্যাতের তিনটি রীতি বাতিল করে দেয়: এক বুকে কারও দুটি অন্তর থাকতে পারে; জিহার করলে স্ত্রী মা হয়ে যায়; আর পালকপুত্র আসল ছেলে হয়ে যায়। এভাবে প্রতিটি মিথ্যা বাঁধন কেটে দেওয়ার পর এ আয়াত সেই জায়গায় সত্যিকারের বাঁধনগুলো দাঁড় করায়। তার প্রথমটি হলো নবীর সঙ্গে মু'মিনের বাঁধন।"
          },
          {
            "en": "Ma'arif al-Qur'an states the point of the verse plainly: reverence for the Prophet ﷺ and obedience to him, above the whole of creation, is wajib, a duty of the strongest degree. The clauses that follow do not wander from it. They fix where the believer's deepest loyalty sits, who stands in the place of a mother to the community, and how a family's wealth passes on. Each answer corrects something the old order had placed wrongly.",
            "bn": "মাআরিফুল কুরআন আয়াতের মূল কথাটা সোজাসুজি বলে: গোটা সৃষ্টির উপরে নবী ﷺ-কে সম্মান করা আর তাঁর আনুগত্য করা ওয়াজিব, সবচেয়ে জোরালো স্তরের কর্তব্য। পরের বাক্যগুলোও এ কথা থেকে সরে যায় না। সেগুলো ঠিক করে দেয় মু'মিনের সবচেয়ে গভীর টান কোথায় থাকবে, উম্মাহর কাছে মায়ের জায়গায় কারা, আর পরিবারের সম্পদ কীভাবে উত্তরাধিকারে যায়। পুরোনো ব্যবস্থা যা ভুল জায়গায় বসিয়েছিল, প্রতিটি জবাব তা ঠিক করে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Nearer Than One's Own Self",
          "bn": "নিজের চেয়েও কাছে"
        },
        "p": [
          {
            "en": "An-Nabiyyu awla bi'l-mu'minina min anfusihim: the Prophet has a greater claim on the believers than they have on themselves. Al-Baghawi reads awla here as the carrying-out of his command and the duty of obeying him. As-Sa'di sets the weight of it in a single line: the nearest thing to a person, and what holds the first claim on him, is his own self, yet the Messenger ﷺ has a greater claim on him than that self has. The word speaks of precedence, not of ownership.",
            "bn": "আন-নাবিয়্যু আওলা বিল-মু'মিনীনা মিন আনফুসিহিম: মু'মিনদের উপর তাদের নিজেদের চেয়েও নবীর দাবি বেশি। বাগাভী এখানে 'আওলা'-র অর্থ করেন তাঁর হুকুম পালন করা আর তাঁর আনুগত্য ফরজ হওয়া। সা'দী এক বাক্যেই কথাটার ওজন বুঝিয়ে দেন: মানুষের সবচেয়ে কাছের, আর তার উপর সবার আগে যার দাবি, সে তার নিজের সত্তা; অথচ সেই সত্তার চেয়েও তার উপর রাসূল ﷺ-এর দাবি বেশি। শব্দটা অগ্রাধিকারের কথা বলে, মালিকানার নয়।"
          },
          {
            "en": "The commentators give the rule a working edge. Al-Baghawi cites Ibn Abbas and Ata: when the Prophet ﷺ calls a man to a thing while his own self calls him to its opposite, obeying the Prophet is more entitled to him than obeying himself. Al-Qurtubi adds that he is more worthy to rule over the believers; Ibn Kathir ties this to 4:65, where faith is withheld until they make him judge and find no resistance within. Ibn Zayd likens it to the binding force of a master's decree, an image of command, not of possession.",
            "bn": "তাফসীরকারেরা নিয়মটাকে বাস্তব জীবনে নামিয়ে আনেন। বাগাভী ইবন আব্বাস (রাঃ) ও আতার কথা আনেন: নবী ﷺ যখন কাউকে এক কাজের দিকে ডাকেন আর তার মন ডাকে উল্টো দিকে, তখন নিজের মনের কথা মানার চেয়ে নবীর আনুগত্যই তার উপর বেশি হক রাখে। কুরতুবী যোগ করেন, মু'মিনদের উপর হুকুম চালানোর তিনিই বেশি যোগ্য। ইবন কাসীর একে ৪:৬৫ আয়াতের সঙ্গে মেলান। সে আয়াত বলছে, তাঁকে বিচারক না মানা আর মনে কোনো আপত্তি না রাখা পর্যন্ত তারা মু'মিন হতে পারে না। ইবন যায়দ একে তুলনা করেন মনিবের হুকুমের সঙ্গে, যা মানতেই হয়। এটা হুকুমের ছবি, মালিকানার নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Holding Us by the Waistband",
          "bn": "কোমর ধরে রাখা"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a reason for the greater claim that goes to its heart. Ibn Atiyya reports from some of the knowing scholars: he is more entitled to them than their own selves because their selves call them to destruction, while he calls them to deliverance. Ibn Atiyya strengthens this with a hadith, and al-Qurtubi notes that Muslim recorded it in his Sahih from Abu Hurayra: the Prophet ﷺ likened himself to a man who kindled a fire into which the moths kept falling, while he held them back by their waistbands. From Jabir come the words, and you are slipping out of my hands.",
            "bn": "কুরতুবী এই বড় দাবির এমন এক কারণ তুলে ধরেন, যা একেবারে মূলে গিয়ে পৌঁছায়। ইবন আতিয়্যা কিছু জ্ঞানী আলিমের কথা আনেন: তাদের উপর তাদের নিজের সত্তার চেয়ে তাঁর হক বেশি, কারণ নিজের সত্তা তাদের ডাকে ধ্বংসের দিকে, আর তিনি ডাকেন মুক্তির দিকে। ইবন আতিয়্যা একটি হাদিস দিয়ে কথাটা মজবুত করেন, আর কুরতুবী জানান, মুসলিম তাঁর সহীহ গ্রন্থে এটি আবু হুরায়রা (রাঃ) থেকে এনেছেন: নবী ﷺ নিজেকে তুলনা করেছেন এমন একজনের সঙ্গে, যে আগুন জ্বালাল আর পোকা-পতঙ্গ বারবার সেই আগুনে ঝাঁপিয়ে পড়ছে, আর তিনি কোমর ধরে তাদের টেনে রাখছেন। জাবির (রাঃ)-এর বর্ণনায় আছে: আর তোমরা আমার হাত ফসকে বেরিয়ে যাচ্ছ।"
          },
          {
            "en": "As-Sa'di gathers the same truth from the other side. The Messenger ﷺ, he writes, was the most merciful and most tender of all creation toward them, and not the weight of an atom of good ever reached them, nor was the like of it in harm ever turned away from them, except by his hand and through him. A claim like that is earned, not merely announced. The response as-Sa'di draws from it is to set his love above all people, and never to go ahead of him.",
            "bn": "সা'দী একই সত্যে পৌঁছান উল্টো দিক থেকে। তিনি লেখেন, রাসূল ﷺ ছিলেন গোটা সৃষ্টির মধ্যে তাদের প্রতি সবচেয়ে দয়ালু, সবচেয়ে কোমল। এক অণু পরিমাণ কল্যাণও তাদের কাছে পৌঁছেনি, এক অণু পরিমাণ অকল্যাণও তাদের থেকে সরেনি, তাঁর হাত দিয়ে আর তাঁর মাধ্যমে ছাড়া। এমন দাবি শুধু ঘোষণা করে পাওয়া যায় না, অর্জন করতে হয়। সা'দী এ থেকে যে শিক্ষা টানেন তা হলো, সব মানুষের উপরে তাঁর ভালোবাসাকে রাখা, আর কখনো তাঁর আগে না বাড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Dearer Than Everything",
          "bn": "সবকিছুর চেয়ে প্রিয়"
        },
        "p": [
          {
            "en": "The verse carries its own hadith. Ibn Kathir, at-Tabari and al-Baghawi each narrate, by their chains back to Abu Hurayra, that the Prophet ﷺ said: there is no believer but that I am the closest of all people to him, in this world and the next; recite if you wish, The Prophet is closer to the believers than themselves. Ibn Kathir reports it as recorded by al-Bukhari alone, and placed also in the Book of Loans; al-Qurtubi says the two Sahihs carry it.",
            "bn": "এ আয়াতের সঙ্গে একটি হাদিসও এসেছে। ইবন কাসীর, তাবারী ও বাগাভী প্রত্যেকে নিজ নিজ সনদে আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: দুনিয়া ও আখিরাতে আমিই প্রত্যেক মু'মিনের সবচেয়ে কাছের মানুষ; চাইলে পড়ে নাও, 'নবী মু'মিনদের নিকট তাদের নিজেদের চেয়েও ঘনিষ্ঠ।' ইবন কাসীর জানান, এটি কেবল বুখারী বর্ণনা করেছেন, আর কিতাবুল ইসতিকরাদেও এনেছেন; কুরতুবী বলেন, দুই সহীহ গ্রন্থেই এটি আছে।"
          },
          {
            "en": "The same hadith draws out the inheritance clause before the verse itself reaches it: whoever leaves wealth, let his kin inherit it; and whoever leaves a debt or dependents with no support, let him come to me, for I am his guardian. So the Prophet's prior claim is not a demand laid on the believer but a care taken up for him. Ibn Kathir sets beside it the sound report that none of you truly believes until the Prophet ﷺ is dearer to him than his own self, his wealth, his children and all people.",
            "bn": "একই হাদিস আয়াত সেখানে পৌঁছানোর আগেই মীরাসের কথাটা টেনে আনে: যে সম্পদ রেখে যায়, তার আত্মীয়রাই তা পাবে; আর যে ঋণ বা অসহায় পরিজন রেখে যায়, সে আমার কাছে আসুক, কারণ আমিই তার অভিভাবক। তাই নবীর অগ্রাধিকার মু'মিনের উপর চাপানো কোনো দাবি নয়, বরং তার জন্য নেওয়া এক দায়িত্ব। ইবন কাসীর এর পাশে রাখেন সেই সহীহ বর্ণনা: তোমাদের কেউ পূর্ণ মু'মিন হয় না, যতক্ষণ না নবী ﷺ তার কাছে তার নিজের সত্তা, সম্পদ, সন্তান আর সব মানুষের চেয়ে প্রিয় হন।"
          },
          {
            "en": "Ibn Kathir records how Umar learned its measure. Umar said, by Allah, you are dearer to me than everything except myself; the Prophet ﷺ answered, no, Umar, not until I am dearer to you than your own self. Umar returned: now, by Allah, you are dearer to me than everything, even myself, and the Prophet said, now, Umar. The love this verse requires is the love Umar reached only once he had set the Prophet ﷺ above his own self.",
            "bn": "উমর (রাঃ) কীভাবে এ ভালোবাসার মাপ বুঝলেন, ইবন কাসীর তা লিখে রেখেছেন। উমর (রাঃ) বললেন, আল্লাহর কসম, আমার নিজের প্রাণ ছাড়া আর সবকিছুর চেয়ে আপনি আমার কাছে প্রিয়। নবী ﷺ বললেন, না উমর, যতক্ষণ না আমি তোমার কাছে তোমার নিজের প্রাণের চেয়েও প্রিয় হই। উমর (রাঃ) আবার বললেন, আল্লাহর কসম, এখন আপনি আমার কাছে সবকিছুর চেয়ে প্রিয়, আমার নিজের প্রাণের চেয়েও। নবী ﷺ বললেন, এখন হলো, উমর। এ আয়াত যে ভালোবাসা চায়, উমর (রাঃ) তাতে পৌঁছালেন তখনই, যখন নবী ﷺ-কে নিজের প্রাণের উপরে স্থান দিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Mothers in Honour",
          "bn": "সম্মানে মা"
        },
        "p": [
          {
            "en": "Wa azwajuhu ummahatuhum: and his wives are their mothers. Every commentator consulted here guards the sense carefully. Ibn Kathir, al-Baghawi, as-Sa'di and al-Qurtubi agree that they are mothers in reverence, honour and veneration, and in the permanent unlawfulness of marrying them, which Allah states outright in 33:53. They are not mothers in the remaining rulings: not in seclusion or mahram status, not in inheritance, not in the lifting of the hijab. Ma'arif al-Qur'an says this plainly, and points to the close of the verse itself.",
            "bn": "ওয়া আযওয়াজুহু উম্মাহাতুহুম: আর তাঁর স্ত্রীগণ তাদের মা। এখানে যাঁদের তাফসীর দেখা হয়েছে, তাঁরা প্রত্যেকে অর্থটা খুব সাবধানে আগলে রাখেন। ইবন কাসীর, বাগাভী, সা'দী ও কুরতুবী একমত: তাঁরা মা সম্মানে, মর্যাদায় ও শ্রদ্ধায়, আর এই অর্থে যে তাঁদের বিয়ে করা চিরকালের জন্য হারাম, যা আল্লাহ ৩৩:৫৩ আয়াতে স্পষ্ট বলে দিয়েছেন। বাকি বিধানে তাঁরা মা নন: তাঁদের সঙ্গে নির্জনে থাকা বা মাহরাম হওয়ার বিধানে নন, মীরাসে নন, পর্দা উঠে যাওয়ার বিধানেও নন। মাআরিফুল কুরআন কথাটা সাফ বলে, আর প্রমাণ হিসেবে আয়াতের শেষ অংশের দিকেই ইশারা করে।"
          },
          {
            "en": "The fiqh is kept exact, so that nothing is overreached. Ibn Kathir notes, by consensus, that this motherhood does not pass to their daughters or sisters; al-Baghawi cites ash-Shafi'i, that az-Zubayr married Asma bint Abi Bakr, the sister of a Mother of the Believers, and none called her an aunt of the believers. Al-Baghawi reports Aisha's own words to a woman who addressed her as mother: I am not a mother to you; I am the mother of your men, which shows, he says, that this motherhood carries the meaning of the prohibition of marriage.",
            "bn": "ফিকহের সীমাও এখানে মেপে রাখা, যাতে কোথাও বাড়াবাড়ি না হয়। ইবন কাসীর বলেন, ইজমা অনুযায়ী এ মাতৃত্ব তাঁদের মেয়ে বা বোনদের পর্যন্ত গড়ায় না। বাগাভী ইমাম শাফিঈর কথা আনেন: যুবায়র (রাঃ) বিয়ে করেছিলেন আসমা বিনতে আবু বকর (রাঃ)-কে, যিনি এক উম্মুল মু'মিনীনের বোন, অথচ কেউ তাঁকে মু'মিনদের খালা বলেননি। বাগাভী আয়িশা (রাঃ)-এর নিজের কথাও আনেন। এক নারী তাঁকে 'মা' বলে ডাকলে তিনি বলেন, আমি তোমার মা নই, আমি তোমাদের পুরুষদের মা। বাগাভী বলেন, এতে বোঝা যায়, এ মাতৃত্বের অর্থ হলো তাঁদের বিয়ে করা হারাম।"
          },
          {
            "en": "One thing must be said with the reverence the subject is owed. The honour of the Mothers of the Believers is a matter of creed; al-Muyassar closes the verse by noting that whoever reviles them has come away in loss. To hold them in esteem is simply to obey the verse, and it carries nothing against any living person or community.",
            "bn": "একটি কথা বলা দরকার, এ বিষয়ের প্রাপ্য পূর্ণ শ্রদ্ধা নিয়েই। উম্মাহাতুল মু'মিনীনের সম্মান আকিদার বিষয়। মুয়াসসার এ আয়াতের ব্যাখ্যা শেষ করেছে এই কথায়: যে তাঁদের গালি দেয়, সে ক্ষতি নিয়েই ফেরে। তাঁদের সম্মান করা মানে স্রেফ আয়াতটি মেনে চলা, আর এতে জীবিত কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছুই নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Disputed Fatherhood",
          "bn": "বিতর্কিত পিতৃত্ব"
        },
        "p": [
          {
            "en": "Two genuine disagreements sit in this clause, and the commentators let them stand. The first: are the wives mothers of the believing women as well as the men? Al-Baghawi and al-Qurtubi report that Aisha, answering a woman who called her mother, said, I am the mother of your men, which some read as restricting the title to men; Ibn al-Arabi held that report sound. Al-Qurtubi himself inclined the other way, that they are mothers of men and women alike, out of honour for their right over both.",
            "bn": "এ বাক্য নিয়ে দুটি সত্যিকারের মতভেদ আছে, আর তাফসীরকারেরা কোনোটিকেই চাপা দেননি। প্রথমটি: স্ত্রীগণ কি পুরুষদের মতো মু'মিন নারীদেরও মা? বাগাভী ও কুরতুবী বর্ণনা করেন, এক নারী আয়িশা (রাঃ)-কে 'মা' বলে ডাকলে তিনি বলেন, আমি তোমাদের পুরুষদের মা। কেউ কেউ এ থেকে বোঝেন, উপাধিটা শুধু পুরুষদের জন্য; ইবনুল আরাবী এ বর্ণনাকে সহীহ মনে করতেন। কুরতুবী নিজে উল্টো মতের দিকে ঝুঁকেছেন: নারী-পুরুষ উভয়ের উপর তাঁদের যে হক, তার সম্মানে তাঁরা সবারই মা।"
          },
          {
            "en": "The second turns on a word not in the recited text. At-Tabari, al-Qurtubi and Ibn Kathir note a reading in the codices of Ubayy ibn Ka'b and Ibn Abbas, the Prophet is closer to the believers than themselves, and he is a father to them, and his wives are their mothers. Al-Qurtubi reports that Umar heard this reading and objected, and that Ubayy answered him sharply, standing by what was in his codex. The clause he is a father to them is not part of the recited Uthmanic text.",
            "bn": "দ্বিতীয়টি ঘোরে এমন এক শব্দ নিয়ে, যা তিলাওয়াতের পাঠে নেই। তাবারী, কুরতুবী ও ইবন কাসীর জানান, উবাই ইবন কা'ব (রাঃ) ও ইবন আব্বাস (রাঃ)-এর মুসহাফে একটি পাঠ ছিল: নবী মু'মিনদের নিকট তাদের নিজেদের চেয়ে ঘনিষ্ঠ, আর তিনি তাদের পিতা, আর তাঁর স্ত্রীগণ তাদের মা। কুরতুবী বলেন, উমর (রাঃ) এ পাঠ শুনে আপত্তি করেন, আর উবাই (রাঃ) নিজের মুসহাফে যা ছিল তা আগলে কড়াভাবে জবাব দেন। 'তিনি তাদের পিতা' অংশটি উম্মাহর তিলাওয়াত করা উসমানী পাঠের অংশ নয়।"
          },
          {
            "en": "So may the Prophet ﷺ be called a father to the believers? Al-Qurtubi records both views. Some refused it, citing 33:40, Muhammad is not the father of any of your men. The sounder position, he says, allows it in the sense of reverence and sanctity, while 33:40 denies it in the sense of lineage. As-Sa'di reads the same balance into the verse: the believers are, in a sense, all his children, raised by him as a father raises his own, yet no descent is claimed through him.",
            "bn": "তাহলে নবী ﷺ-কে কি মু'মিনদের পিতা বলা যায়? কুরতুবী দুটো মতই তুলে ধরেন। কেউ কেউ তা নাকচ করেছেন, দলিল হিসেবে ৩৩:৪০ আয়াত এনে: মুহাম্মদ তোমাদের পুরুষদের কারও পিতা নন। কুরতুবী বলেন, বেশি সঠিক মত হলো, সম্মান ও মর্যাদার অর্থে তা বলা যায়; ৩৩:৪০ আয়াত যা নাকচ করে, তা বংশের অর্থে পিতৃত্ব। সা'দীও আয়াত থেকে একই ভারসাম্য বের করেন: এক অর্থে মু'মিনরা সবাই তাঁর সন্তান, বাবা যেমন নিজের সন্তানকে গড়ে তোলেন, তিনিও তাদের তেমনি গড়েছেন; তবু তাঁর মাধ্যমে কোনো বংশ দাবি করা হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Blood Reclaims Inheritance",
          "bn": "রক্তের কাছে ফিরল মীরাস"
        },
        "p": [
          {
            "en": "Wa ulu al-arham ba'duhum awla bi-ba'd fi kitabi -llah: and those of blood kinship are more entitled to each other in the decree of Allah. The same word awla returns, now for relatives. Al-Baghawi, Ibn Kathir and at-Tabari explain that this abrogated an earlier practice by which believers inherited not by blood but by the bond the Prophet ﷺ had tied between the Emigrants and the Helpers. On where the earlier rule came from, al-Qurtubi records two readings: that the verse abrogated inheritance by the hijra, or by the pact of brotherhood.",
            "bn": "ওয়া উলুল-আরহামি বা'দুহুম আওলা বিবা'দিন ফী কিতাবিল্লাহ: আর আল্লাহর বিধানে রক্তের আত্মীয়রা একে অন্যের উপর বেশি হকদার। সেই 'আওলা' শব্দটাই আবার আসে, এবার আত্মীয়দের বেলায়। বাগাভী, ইবন কাসীর ও তাবারী বলেন, এ আয়াত আগের একটি রীতি রহিত করেছে। তখন মু'মিনরা রক্তের সম্পর্কে নয়, বরং নবী ﷺ মুহাজির ও আনসারদের মধ্যে যে ভ্রাতৃত্ব বেঁধে দিয়েছিলেন, তার ভিত্তিতে একে অন্যের ওয়ারিস হতেন। আগের নিয়মটি কিসের ভিত্তিতে ছিল, তা নিয়ে কুরতুবী দুটি ব্যাখ্যা আনেন: আয়াতটি রহিত করেছে হিজরতের ভিত্তিতে উত্তরাধিকার, নাকি ভ্রাতৃত্ব-চুক্তির ভিত্তিতে উত্তরাধিকার।"
          },
          {
            "en": "Ibn Kathir and al-Qurtubi carry az-Zubayr's own account. We of Quraysh, he said, reached Madina with no property, and found in the Ansar the best of brothers; we made brotherhood with them and inherited from each other. Abu Bakr was paired with Kharija ibn Zayd, and az-Zubayr with Ka'b ibn Malik; had Ka'b died then, az-Zubayr alone would have inherited him, until Allah sent down this verse and they returned to inheriting by kin. The decree of Allah here, al-Qurtubi notes, may mean the Qur'an or the Preserved Tablet; by the believers and the emigrants some early readers understood the Ansar and the Quraysh.",
            "bn": "ইবন কাসীর ও কুরতুবী যুবায়র (রাঃ)-এর নিজের বর্ণনা আনেন। তিনি বলেন, আমরা কুরাইশরা মদীনায় পৌঁছেছিলাম কোনো সম্পদ ছাড়া, আর আনসারদের পেয়েছিলাম সবচেয়ে ভালো ভাই হিসেবে; আমরা তাঁদের সঙ্গে ভ্রাতৃত্বের বন্ধন করি আর একে অন্যের ওয়ারিস হই। আবু বকর (রাঃ)-এর জোড়া হন খারিজা ইবন যায়দ, আর যুবায়রের জোড়া কা'ব ইবন মালিক। তখন কা'ব মারা গেলে একা যুবায়রই তাঁর ওয়ারিস হতেন। শেষে আল্লাহ এ আয়াত নাজিল করলেন, আর তাঁরা আবার রক্তের সম্পর্কে উত্তরাধিকারে ফিরে গেলেন। কুরতুবী বলেন, এখানে 'আল্লাহর বিধান' মানে কুরআনও হতে পারে, লাওহে মাহফুজও হতে পারে; আর 'মু'মিন ও মুহাজির' বলতে প্রথম যুগের কেউ কেউ বুঝেছেন আনসার ও কুরাইশকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Kindness by Bequest",
          "bn": "অসিয়তের মাধ্যমে অনুগ্রহ"
        },
        "p": [
          {
            "en": "Illa an taf'alu ila awliya'ikum ma'rufan: except that you do some kindness to your close allies. Inheritance by the old pact is gone, yet a door stays open. Al-Baghawi explains the ma'ruf as a bequest to those bound to you by alliance, for when Allah ended inheritance by pact and migration He permitted a man to will to such an ally whatever he wished, up to a third of his estate. Mujahid read the ma'ruf differently, as support and the keeping of the bond's honour rather than a transfer of wealth.",
            "bn": "ইল্লা আন তাফ'আলূ ইলা আওলিয়াইকুম মা'রূফা: তবে তোমরা তোমাদের ঘনিষ্ঠ বন্ধুদের প্রতি কোনো অনুগ্রহ করতে চাইলে, তা পার। পুরোনো চুক্তির জোরে উত্তরাধিকার আর নেই, তবু একটা পথ খোলা রইল। বাগাভী 'মা'রূফ'-এর অর্থ করেন চুক্তির বন্ধনে বাঁধা লোকদের জন্য অসিয়ত। কারণ আল্লাহ যখন চুক্তি ও হিজরতের ভিত্তিতে উত্তরাধিকার তুলে দিলেন, তখন মানুষকে অনুমতি দিলেন, এমন বন্ধুর জন্য নিজের সম্পদের এক-তৃতীয়াংশ পর্যন্ত যা ইচ্ছা অসিয়ত করতে পারে। মুজাহিদ 'মা'রূফ'-এর অর্থ নেন ভিন্নভাবে: সম্পদ দিয়ে দেওয়া নয়, বরং পাশে দাঁড়ানো আর বন্ধনের মর্যাদা রক্ষা করা।"
          },
          {
            "en": "Here the mufassirun differ, and the difference is kept. Ibn al-Hanafiyya and Qatada, by at-Tabari's report, took the allies to include non-Muslim kin, so that a man might bequeath even to a relative outside the faith, though such a relative does not inherit. At-Tabari himself preferred that the allies meant are those the Prophet ﷺ had made brothers, since a polytheist, he reasoned, is kin but not a wali, Allah having forbidden the believers to take His enemies as allies. Both readings are old, and both are named with their holders.",
            "bn": "এ জায়গায় মুফাসসিরগণের মতভেদ আছে, আর দুটো মতই এখানে থাকছে। তাবারীর বর্ণনায় ইবনুল হানাফিয়্যা ও কাতাদা মনে করতেন, 'বন্ধু'-র মধ্যে অমুসলিম আত্মীয়ও পড়ে। তাই কেউ চাইলে ঈমানের বাইরের আত্মীয়ের জন্যও অসিয়ত করতে পারে, যদিও এমন আত্মীয় মীরাস পায় না। তাবারী নিজে পছন্দ করেছেন অন্য মত: এখানে 'বন্ধু' মানে তাঁরা, নবী ﷺ যাঁদের মধ্যে ভ্রাতৃত্ব বেঁধে দিয়েছিলেন। তাঁর যুক্তি, মুশরিক আত্মীয় হতে পারে, কিন্তু ওয়ালী হতে পারে না, কারণ আল্লাহ মু'মিনদের নিষেধ করেছেন তাঁর শত্রুদের বন্ধু বানাতে। দুটো মতই পুরোনো, আর কোন মত কার, নামসহ তা জানা আছে।"
          },
          {
            "en": "The verse seals itself: kana dhalika fi -l-kitabi masturan, that was in the Book, inscribed. Mujahid and others read the Book as the Preserved Tablet, where this ruling was written before it was lived; al-Qurazi said it was in the Torah. Taken whole, the verse arranges a believer's deepest loyalty, the honour owed a household, and the passing-on of wealth, and settles each with precision rather than sentiment, leaving no licence for harm to anyone.",
            "bn": "আয়াতটি শেষ হয় এই কথায়: কানা যালিকা ফিল-কিতাবি মাসতূরা, এটা কিতাবে লেখা ছিল। মুজাহিদ ও অন্যরা বলেন, 'কিতাব' মানে লাওহে মাহফুজ, যেখানে এ বিধান মানুষের জীবনে আসার আগেই লেখা ছিল; আর কুরাজী বলেন, এটা ছিল তাওরাতে। পুরো আয়াতটি মিলিয়ে দেখলে তা সাজিয়ে দেয় মু'মিনের সবচেয়ে গভীর আনুগত্য, নবী-পরিবারের প্রাপ্য সম্মান আর সম্পদের উত্তরাধিকার। প্রতিটি বিষয় মীমাংসা করে আবেগ দিয়ে নয়, নিখুঁত মাপে, আর কারও ক্ষতি করার কোনো সুযোগ রাখে না।"
          }
        ]
      }
    ]
  },
  "33:8": {
    "sections": [
      {
        "h": {
          "en": "What the Covenant Was For",
          "bn": "অঙ্গীকার কেন নেওয়া হয়েছিল"
        },
        "p": [
          {
            "en": "Li-yas'ala s-sadiqina 'an sidqihim: that He may ask the truthful about their truth. The verse opens with li, so that, and leans on the verse before it. In 33:7 Allah took from the prophets their covenant; 33:8 says what the taking was for. At-Tabari joins the two in one sentence: We took their covenant from these prophets so that I may ask the messengers how their nations answered them. Al-Muyassar has the same link, and al-Baghawi restates it briefly: We took their covenant so that We may ask the truthful about their truth.",
            "bn": "লিয়াসআলাস সাদিকীনা আন সিদকিহিম: যাতে তিনি সত্যবাদীদের জিজ্ঞেস করেন তাঁদের সত্যবাদিতা সম্পর্কে। আয়াতের শুরুতেই 'লি', মানে 'যাতে'। তাই আয়াতটি দাঁড়িয়ে আছে আগের আয়াতের উপর ভর দিয়ে। ৩৩:৭ আয়াতে আল্লাহ নবীদের কাছ থেকে অঙ্গীকার নিলেন, আর ৩৩:৮ জানায় কেন নিলেন। তাবারী দুটিকে একটি বাক্যে জুড়ে দেন: এই নবীদের কাছ থেকে আমি অঙ্গীকার নিয়েছি, যাতে রাসূলদের জিজ্ঞেস করি তাঁদের উম্মত তাঁদের কী জবাব দিয়েছিল। মুয়াসসারেও একই যোগসূত্র। বাগাভী ছোট করে বলেন: আমি তাঁদের অঙ্গীকার নিয়েছি সত্যবাদীদের তাঁদের সত্যবাদিতা সম্পর্কে জিজ্ঞেস করার জন্য।"
          },
          {
            "en": "The verse is eight words in Arabic, in two halves. The first faces the truthful and speaks of a question; the second faces the disbelievers and speaks of a punishment. Who gave the covenant, and why it is called solemn, belongs to 33:7. What 33:8 adds is that the trust was given with its questioning already in view. The commentaries read here attach no occasion of revelation and no hadith to this verse itself, so this article rests on its words and on what the commentators say about them.",
            "bn": "আরবিতে আয়াতটি আটটি শব্দের, আর তার দুটি অংশ। প্রথম অংশের মুখ সত্যবাদীদের দিকে, সেখানে আছে জিজ্ঞাসা। দ্বিতীয় অংশের মুখ কাফিরদের দিকে, সেখানে আছে শাস্তি। কারা অঙ্গীকার দিয়েছিলেন, আর কেন তাকে দৃঢ় বলা হলো, সে আলোচনা ৩৩:৭ আয়াতের। ৩৩:৮ যোগ করে এই কথা: আমানত দেওয়ার সময়ই তার জবাবদিহি সামনে রাখা ছিল। এখানে পড়া তাফসীরগুলো এ আয়াতের সঙ্গে আলাদা কোনো নাযিলের ঘটনা বা হাদিস জুড়ে দেয়নি। তাই এ লেখা দাঁড়িয়ে আছে আয়াতের শব্দ আর তা নিয়ে তাফসীরকারদের কথার উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Named Truthful Before Being Asked",
          "bn": "প্রশ্নের আগেই নাম সত্যবাদী"
        },
        "p": [
          {
            "en": "Who are as-sadiqin, the truthful? At-Tabari records Mujahid's answer in three reports: those of the messengers who convey and deliver, or, in the third, the messengers who deliver and convey. Ibn Kathir words his answer differently: those who convey from the messengers. Al-Baghawi says the prophets are meant, asked about their conveying of the message. In the first three of the four meanings al-Qurtubi lists, it is again the prophets who are asked. On this reading their truth is a task carried out: what they were given to say to people, they said.",
            "bn": "আস-সাদিকীন, সত্যবাদীরা, কারা? তাবারী তিনটি বর্ণনায় মুজাহিদের জবাব এনেছেন: রাসূলদের মধ্যে যাঁরা পৌঁছে দেন ও আদায় করেন। তৃতীয় বর্ণনায় কথাটি এভাবে এসেছে: সেই রাসূলগণ, যাঁরা আদায় করেন ও পৌঁছে দেন। ইবন কাসীরে মুজাহিদের কথাটি এসেছে অন্যভাবে: যাঁরা রাসূলদের পক্ষ থেকে পৌঁছে দেন। বাগাভী বলেন, উদ্দেশ্য নবীগণ, তাঁদের জিজ্ঞেস করা হবে রিসালাত পৌঁছানো সম্পর্কে। কুরতুবী যে চারটি অর্থ গুনেছেন, তার প্রথম তিনটিতেও জিজ্ঞাসিত হচ্ছেন নবীরাই। এ ব্যাখ্যায় তাঁদের সত্যবাদিতা মানে পালন করা দায়িত্ব: মানুষকে যা বলতে দেওয়া হয়েছিল, তাঁরা তা বলেছেন।"
          },
          {
            "en": "As-Sa'di draws a wider circle. Allah will ask the prophets and their followers about this weighty covenant, he says: did they keep it, and were they true? Then he recites from 33:23, of the believers: men who were true to what they pledged to Allah. The verb there, sadaqu, comes from the same root as our verse's sadiqin and sidq. On his reading, a believer who was never sent with a message still stands inside this verse, with a pledge to answer for.",
            "bn": "সা'দী বৃত্তটা আরও বড় করেন। তিনি বলেন, এই ভারী অঙ্গীকার নিয়ে আল্লাহ নবীদের জিজ্ঞেস করবেন, তাঁদের অনুসারীদেরও: তাঁরা কি তা রেখেছেন, তাঁরা কি সত্য ছিলেন? এরপর তিনি মুমিনদের নিয়ে ৩৩:২৩ থেকে পড়েন: এমন পুরুষ, যারা আল্লাহকে দেওয়া কথায় সত্য প্রমাণিত হয়েছে। সেখানকার ক্রিয়া সাদাকূ আর আমাদের আয়াতের সাদিকীন ও সিদক একই ধাতুর শব্দ। তাঁর ব্যাখ্যায় যে মুমিন কখনো রাসূল হয়ে আসেননি, তিনিও এ আয়াতের ভেতরে আছেন, নিজের অঙ্গীকারের জবাব নিয়ে।"
          },
          {
            "en": "Notice the order of the words. The people here are called truthful before any question reaches them. Al-Baghawi says it outright: Allah asks them while knowing that they are truthful. So the asking casts no doubt on the messengers. The name comes first, from Him who will ask, and the question goes to people He has already described. That is a gentler scene than the word questioning may first bring to mind.",
            "bn": "শব্দের ক্রমটা খেয়াল করুন। কোনো প্রশ্ন পৌঁছানোর আগেই এ মানুষদের সত্যবাদী বলা হয়ে গেছে। বাগাভী কথাটা সোজাসুজি বলেন: তাঁরা সত্যবাদী, এ কথা জেনেই আল্লাহ তাঁদের জিজ্ঞেস করবেন। কাজেই এ জিজ্ঞাসা রাসূলদের উপর কোনো সন্দেহের ছায়া ফেলে না। যিনি প্রশ্ন করবেন, নামটা আগে তিনিই দিয়েছেন। প্রশ্ন যাচ্ছে তাঁদের কাছে, যাঁদের পরিচয় তিনি আগেই জানিয়ে দিয়েছেন। জিজ্ঞাসাবাদ শুনলে প্রথমে যে ছবি মনে আসে, এ দৃশ্য তার চেয়ে অনেক কোমল।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked About What, Exactly",
          "bn": "ঠিক কী জিজ্ঞেস করা হবে"
        },
        "p": [
          {
            "en": "Al-Qurtubi counts four meanings here and names a source for three. From an-Naqqash: He asks the prophets about conveying the message to their people. From Ali ibn Isa: He asks the prophets what their people answered them. From Ibn Shajarah: He asks the prophets, peace be upon them, about keeping the covenant He took from them. The fourth he gives without a name. It turns from prophets to mouths and hearts, and the next section takes it up.",
            "bn": "কুরতুবী এখানে চারটি অর্থ গোনেন, তার তিনটির সূত্রের নামও দেন। নাক্কাশ থেকে: তিনি নবীদের জিজ্ঞেস করবেন নিজ নিজ কওমের কাছে রিসালাত পৌঁছানো নিয়ে। আলী ইবন ঈসা থেকে: তিনি নবীদের জিজ্ঞেস করবেন, তাঁদের কওম কী জবাব দিয়েছিল। ইবন শাজারা থেকে: তিনি নবীদের (আঃ) জিজ্ঞেস করবেন, যে অঙ্গীকার তিনি নিয়েছিলেন তা রক্ষা করা নিয়ে। চতুর্থ অর্থটি তিনি কারও নাম ছাড়াই বলেন। সেটি নবীদের থেকে ঘুরে যায় মুখ আর অন্তরের দিকে, পরের অংশে সে কথা আসছে।"
          },
          {
            "en": "The other commentaries fall along these lines. Al-Baghawi puts the conveying first. At-Tabari takes the reply: how the nations answered, and what their people did with the message brought to them from their Lord. Al-Muyassar takes the reply too. As-Sa'di's question, whether they kept the covenant, stands close to the third meaning. Al-Baghawi adds one more under the words it is said: He asks the truthful about their work for Allah, Mighty and Majestic.",
            "bn": "অন্য তাফসীরগুলোও এসব রেখা ধরেই চলে। বাগাভী আগে রাখেন পৌঁছে দেওয়ার কথা। তাবারী নেন জবাবের দিকটা: উম্মতেরা কী জবাব দিয়েছিল, আর রবের কাছ থেকে আনা বার্তা নিয়ে তাদের কওম কী করেছিল। মুয়াসসারও জবাবের দিকটাই নেয়। সা'দীর প্রশ্ন, তাঁরা অঙ্গীকার রেখেছেন কি না, তৃতীয় অর্থের কাছাকাছি। 'বলা হয়েছে' কথার অধীনে বাগাভী আরও একটি অর্থ যোগ করেন: তিনি সত্যবাদীদের জিজ্ঞেস করবেন মহান আল্লাহর জন্য করা তাঁদের আমল সম্পর্কে।"
          },
          {
            "en": "These are different questions. One looks at the delivery, one at the listener's reply, one at loyalty to the pledge, one at the work and whom it was for. Al-Qurtubi sets his four side by side without choosing, and this article does the same. In each of them truth is more than an opinion held inside. It has left something behind that can be asked about: a message delivered, an answer received, a promise kept, a deed done for Allah.",
            "bn": "প্রশ্নগুলো আলাদা আলাদা। একটি দেখে পৌঁছে দেওয়া, একটি শ্রোতার জবাব, একটি অঙ্গীকারের প্রতি বিশ্বস্ততা, আর একটি দেখে আমল ও তা কার জন্য ছিল। কুরতুবী তাঁর চারটি অর্থ পাশাপাশি রেখেছেন, কোনোটি বেছে নেননি। এ লেখাও তা-ই করছে। প্রতিটিতেই সত্য মানে মনের ভেতরে ধরে রাখা মতের চেয়ে বেশি কিছু। সে এমন কিছু রেখে গেছে, যা নিয়ে জিজ্ঞেস করা যায়: পৌঁছানো বার্তা, পাওয়া জবাব, রাখা কথা, আল্লাহর জন্য করা কাজ।"
          }
        ]
      },
      {
        "h": {
          "en": "From the Mouth to the Heart",
          "bn": "মুখ থেকে অন্তর পর্যন্ত"
        },
        "p": [
          {
            "en": "Al-Qurtubi's fourth meaning turns the question inward: He asks the truthful mouths about the sincere hearts. Al-Baghawi, again under it is said, words it this way: He asks those who are truthful with their mouths about their truth in their hearts. Both wordings leave the tongue's truth standing. The question goes to what lay beneath it, and whether the heart held what the mouth was saying.",
            "bn": "কুরতুবীর চতুর্থ অর্থে প্রশ্নটা ভেতরের দিকে ঘুরে যায়: তিনি সত্যবাদী মুখগুলোকে জিজ্ঞেস করবেন একনিষ্ঠ অন্তরগুলো সম্পর্কে। বাগাভী এটিও 'বলা হয়েছে' কথার অধীনে এনেছেন, তাঁর ভাষায়: যারা মুখে সত্যবাদী, তিনি তাদের জিজ্ঞেস করবেন তাদের অন্তরের সত্যতা নিয়ে। দুই বর্ণনাতেই মুখের সত্য নিজের জায়গায় ঠিক থাকে। প্রশ্ন যায় তার নিচে কী ছিল সেদিকে: মুখ যা বলছিল, অন্তরও কি তা ধারণ করছিল?"
          },
          {
            "en": "The surah has already touched this distance. In 33:4 Allah says of certain claims, that is your saying by your mouths, and then, Allah says the truth. Those words had nothing behind them; the reflection on 33:4 follows them. Here, on the fourth reading, the words are true and the question still goes further in. A person may say every right sentence about faith or regret and be asked how deep it went. Setting the two verses together is our own observation, not a comment quoted from the commentaries.",
            "bn": "এই দূরত্বের কথা সূরাটি আগেই ছুঁয়ে গেছে। ৩৩:৪ আয়াতে কিছু দাবি নিয়ে আল্লাহ বলেন, এগুলো তোমাদের মুখের কথা, তারপর বলেন, আল্লাহ সত্য বলেন। সেসব কথার পেছনে কিছুই ছিল না, ৩৩:৪ আয়াতের আলোচনায় তা এসেছে। আর এখানে, চতুর্থ অর্থে, মুখের কথা সত্য, তবু প্রশ্ন আরও ভেতরে যায়। ঈমান বা অনুতাপ নিয়ে কেউ সব ঠিক কথাই বলতে পারে, তারপরও তাকে জিজ্ঞেস করা হতে পারে কথাটা কত গভীরে নেমেছিল। দুই আয়াতকে পাশাপাশি রাখা আমাদের নিজেদের পর্যবেক্ষণ, তাফসীর থেকে তোলা মন্তব্য নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question That Silences Others",
          "bn": "যে প্রশ্ন অন্যদের চুপ করিয়ে দেয়"
        },
        "p": [
          {
            "en": "If Allah knows they are truthful, why ask them? Al-Baghawi raises this and answers it: the wisdom in asking, though He knows, is a silencing rebuke of those they were sent to. Al-Qurtubi passes on a similar answer under the words it is said: the benefit of asking them is to rebuke the disbelievers. He compares 5:116, where Isa (AS) is asked, did you say to the people. The question is put to the truthful, and the rebuke in it falls on others.",
            "bn": "তাঁরা সত্যবাদী, আল্লাহ যখন তা জানেনই, তবে জিজ্ঞেস করা কেন? বাগাভী প্রশ্নটা তুলে নিজেই জবাব দেন: জেনেও জিজ্ঞেস করার হিকমত হলো, যাদের কাছে তাঁদের পাঠানো হয়েছিল, তাদের এমন ভর্ৎসনা করা যাতে তারা নির্বাক হয়ে যায়। কুরতুবীও 'বলা হয়েছে' কথার অধীনে কাছাকাছি জবাব আনেন: তাঁদের জিজ্ঞেস করার ফায়দা কাফিরদের ভর্ৎসনা করা। তিনি ৫:১১৬ আয়াতের সঙ্গে মিলিয়ে দেখান, যেখানে ঈসা (আঃ)-কে জিজ্ঞেস করা হয়, তুমি কি মানুষকে বলেছিলে। প্রশ্ন করা হয় সত্যবাদীকে, আর তার ভেতরের ভর্ৎসনা গিয়ে পড়ে অন্যদের উপর।"
          },
          {
            "en": "Al-Qurtubi also recites 7:6 here: We will surely ask those to whom a message was sent, and We will surely ask the messengers. So two parties are questioned. Other reflections carry this further: 7:7 on asking without needing to know, 5:109 on the reply the messengers give, and 5:116 on the question put to Isa (AS). What 33:8 adds to them is a name. In this verse the ones being asked are called neither messengers nor prophets, but the truthful.",
            "bn": "কুরতুবী এখানে ৭:৬ আয়াতও পড়েন: যাদের কাছে রাসূল পাঠানো হয়েছিল তাদের আমি অবশ্যই জিজ্ঞেস করব, আর রাসূলদেরও অবশ্যই জিজ্ঞেস করব। তাহলে জিজ্ঞাসিত হবে দুই পক্ষই। অন্য কয়েকটি আলোচনায় এ কথা আরও এগিয়েছে: ৭:৭ আয়াতে জানা বিষয় জিজ্ঞেস করা নিয়ে, ৫:১০৯ আয়াতে রাসূলদের জবাব নিয়ে, আর ৫:১১৬ আয়াতে ঈসা (আঃ)-কে করা প্রশ্ন নিয়ে। ৩৩:৮ তার সঙ্গে যোগ করে নাম। এ আয়াতে যাঁদের জিজ্ঞেস করা হচ্ছে, তাঁদের রাসূল বা নবী বলে ডাকা হয়নি, ডাকা হয়েছে সত্যবাদী বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "If Even Prophets Are Asked",
          "bn": "নবীরাও যদি জিজ্ঞাসিত হন"
        },
        "p": [
          {
            "en": "Beside the first of his four meanings al-Qurtubi sets a short remark. In this, he says, is an alert: if the prophets are asked, then what of those besides them? He leaves it there, and the sentence does its own work. The most faithful carriers of Allah's message will be asked about what they carried. No one below them can suppose that a good name, a long record or a respected place will excuse them from the question.",
            "bn": "চারটি অর্থের প্রথমটির পাশে কুরতুবী ছোট্ট এক মন্তব্য রাখেন। তিনি বলেন, এতে সতর্ক হওয়ার কথা আছে: নবীরাই যখন জিজ্ঞাসিত হবেন, তখন বাকিদের কী অবস্থা? এর বেশি তিনি বলেন না, বাক্যটা নিজেই নিজের কাজ করে। আল্লাহর বার্তার সবচেয়ে বিশ্বস্ত বাহকদেরও জিজ্ঞেস করা হবে তাঁরা যা বহন করেছেন তা নিয়ে। তাঁদের নিচের কেউ ভাবতে পারে না যে সুনাম, বহু বছরের আমল বা সম্মানের আসন তাকে এ প্রশ্ন থেকে রেহাই দেবে।"
          },
          {
            "en": "The remark needs to be kept in its right direction. It does not lower the prophets; it measures the rest of us. They are asked about a trust they delivered. We will be asked about smaller trusts with less certainty in our answer: a message we promised to pass on, a child we were meant to teach, money kept for someone else, knowledge we had and never shared. These examples are ours, not al-Qurtubi's, but his question leaves room for each reader to fill in their own.",
            "bn": "মন্তব্যটা কোন দিকে যাচ্ছে, তা ঠিক রাখা দরকার। এতে নবীদের মর্যাদা কমে না, মাপা হয় আমাদের। তাঁদের জিজ্ঞেস করা হবে এমন আমানত নিয়ে, যা তাঁরা পৌঁছে দিয়েছেন। আমাদের জিজ্ঞেস করা হবে আরও ছোট আমানত নিয়ে, অথচ জবাবে আমাদের ভরসা কম: যে কথা পৌঁছে দেব বলেছিলাম, যে সন্তানকে শেখানোর কথা ছিল, অন্যের যে টাকা আমার কাছে রাখা, যে ইলম জেনেও কাউকে জানাইনি। উদাহরণগুলো আমাদের, কুরতুবীর নয়। তবে তাঁর প্রশ্নে এতটা জায়গা আছে যে প্রত্যেক পাঠক নিজের উদাহরণ বসিয়ে নিতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked, Rewarded, Benefited",
          "bn": "জিজ্ঞাসা, প্রতিদান, উপকার"
        },
        "p": [
          {
            "en": "The truthful and their own truth, as-sadiqin and sidq, are named together in three verses of the Qur'an. In 5:119 it is the Day when their truth will benefit the truthful. In 33:24, later in this surah, it is so that Allah may reward the truthful for their truth. In ours it is so that He may ask them about it. The pair of words stays the same and the verb changes: asking, rewarding, benefiting. Who the truthful are is for each verse's own setting to say; the shared words do not make them one group.",
            "bn": "সত্যবাদী আর তাঁদের নিজেদের সত্যবাদিতা, সাদিকীন আর সিদক, কুরআনের তিনটি আয়াতে একসঙ্গে এসেছে। ৫:১১৯ আয়াতে সেটা এমন দিন, যেদিন সত্যবাদীদের সত্যবাদিতা তাঁদের উপকারে আসবে। এই সূরারই পরের দিকে ৩৩:২৪ আয়াতে, যাতে আল্লাহ সত্যবাদীদের তাঁদের সত্যবাদিতার প্রতিদান দেন। আর আমাদের আয়াতে, যাতে তিনি সে সম্পর্কে তাঁদের জিজ্ঞেস করেন। শব্দজোড়া একই থাকে, বদলায় ক্রিয়া: জিজ্ঞেস করা, প্রতিদান দেওয়া, উপকারে আসা। সত্যবাদী কারা, তা বলে দেয় প্রতিটি আয়াতের নিজের প্রসঙ্গ। শব্দ এক বলেই সবখানে একই দল বোঝায় না।"
          },
          {
            "en": "The two verses of this surah even begin alike: li-yas'ala, that He may ask, and li-yajziya, that He may reward. Between them comes the siege, and the men of 33:23 whom as-Sa'di recites under our verse. Read in order, the surah says that truth will be asked about, shows believers being true when it was hard, and then says that truth will be rewarded. The reflection on 33:23 tells of those men. This reading of the order is ours, not the commentators', and it does not settle whether the truthful of 33:8 are the prophets alone.",
            "bn": "এ সূরার দুটি আয়াতের শুরুটাও একই রকম: লিয়াসআলা, যাতে তিনি জিজ্ঞেস করেন, আর লিয়াজযিয়া, যাতে তিনি প্রতিদান দেন। মাঝখানে আছে অবরোধের কাহিনি, আর ৩৩:২৩ আয়াতের সেই মানুষেরা, যাঁদের কথা সা'দী আমাদের আয়াতের নিচে পড়েন। পরপর পড়লে দেখা যায়, সূরাটি আগে বলে সত্যবাদিতা নিয়ে জিজ্ঞেস করা হবে। তারপর দেখায়, কঠিন সময়ে মুমিনেরা সত্য থেকেছেন। শেষে বলে, সত্যবাদিতার প্রতিদান মিলবে। ৩৩:২৩ আয়াতের আলোচনায় সেই মানুষদের কথা আছে। এই ক্রমের পাঠ আমাদের নিজেদের, তাফসীরকারদের নয়। ৩৩:৮ আয়াতের সত্যবাদীরা শুধু নবীগণ কি না, এতে তার মীমাংসা হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Has Been Made Ready",
          "bn": "যা প্রস্তুত করে রাখা হয়েছে"
        },
        "p": [
          {
            "en": "The second half turns: wa-a'adda lil-kafirina 'adhaban alima, and He has prepared for the disbelievers a painful punishment. At-Tabari takes them as those of the nations who disbelieved in Allah, and Ibn Kathir as those from the messengers' nations. Al-Qurtubi says it is the punishment of Hell. Ibn Kathir then bears witness: the messengers conveyed their Lord's messages, advised the nations, and made plain to them the clear truth, in which there is no confusion and no doubt.",
            "bn": "দ্বিতীয় অংশে কথা ঘুরে যায়: ওয়া আআদ্দা লিল কাফিরীনা আযাবান আলীমা, আর তিনি কাফিরদের জন্য প্রস্তুত রেখেছেন যন্ত্রণাদায়ক শাস্তি। তাবারীর মতে এরা উম্মতগুলোর সেইসব লোক, যারা আল্লাহকে অস্বীকার করেছে। ইবন কাসীরও বলেন, রাসূলদের উম্মতের কাফিরেরা। কুরতুবী বলেন, এটি জাহান্নামের শাস্তি। এরপর ইবন কাসীর সাক্ষ্য দেন: রাসূলগণ তাঁদের রবের বার্তা পৌঁছে দিয়েছেন, উম্মতদের কল্যাণ চেয়ে উপদেশ দিয়েছেন, আর তাদের সামনে স্পষ্ট সত্য খুলে ধরেছেন, যাতে কোনো অস্পষ্টতা নেই, কোনো সন্দেহও নেই।"
          },
          {
            "en": "The verse names only this outcome. Al-Muyassar supplies the other: Allah repays the believers with Paradise. As-Sa'di too speaks of gardens of bliss for those who kept the covenant and were true. The surah itself holds both. The verb a'adda, He has prepared, comes in it six times in exactly this form: three times for punishment, in 33:8, 33:57 and 33:64, and three times for reward, in 33:29, 33:35 and 33:44. Truthful men and truthful women are among those for whom 33:35 says forgiveness and a great reward are prepared.",
            "bn": "আয়াতে শুধু এই পরিণতির কথাই আছে। অন্যটি জানিয়ে দেয় মুয়াসসার: আল্লাহ মুমিনদের প্রতিদান দেবেন জান্নাত। সা'দীও নেয়ামতভরা জান্নাতের কথা বলেন তাদের জন্য, যারা অঙ্গীকার রেখেছে এবং সত্য থেকেছে। সূরাটি নিজেও দুই দিকই ধরে রাখে। আআদ্দা, তিনি প্রস্তুত রেখেছেন, ক্রিয়াটি ঠিক এই রূপে এ সূরায় ছয়টি জায়গায় এসেছে। তিনটি শাস্তির জন্য: ৩৩:৮, ৩৩:৫৭ ও ৩৩:৬৪। আর তিনটি প্রতিদানের জন্য: ৩৩:২৯, ৩৩:৩৫ ও ৩৩:৪৪। ৩৩:৩৫ আয়াতে যাদের জন্য ক্ষমা আর মহাপ্রতিদান প্রস্তুত, তাদের মধ্যে আছেন সত্যবাদী পুরুষ ও সত্যবাদী নারী।"
          },
          {
            "en": "This should be said plainly. The verse describes those who disbelieved after messengers had brought them the truth, and it leaves their case with Allah, who asks and who judges. It licenses nothing against any living person or community: no insult, no harm, and no verdict from us on where anyone will end. A reader who turns its second half into a weapon has forgotten the first half, in which the reader too may be waiting to be asked.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করছে তাদের কথা, যাদের কাছে রাসূলগণ সত্য নিয়ে আসার পরও যারা কুফরি করেছে। তাদের ফয়সালা আয়াতটি ছেড়ে দেয় আল্লাহর হাতে, যিনি জিজ্ঞেস করবেন, যিনি বিচার করবেন। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না: অপমান নয়, ক্ষতি নয়, কার শেষ কোথায় হবে সে রায়ও নয়। যে পাঠক দ্বিতীয় অংশকে অস্ত্র বানায়, সে প্রথম অংশ ভুলে গেছে। সেখানে সে নিজেও হয়তো জিজ্ঞাসার অপেক্ষায় দাঁড়িয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Answer Worth Carrying",
          "bn": "সঙ্গে নেওয়ার মতো জবাব"
        },
        "p": [
          {
            "en": "What can a person do with a question that is certain to come? The readings above can be turned into a short list and asked tonight. Did I pass on what I was trusted to pass on? Did I keep what I pledged to Allah? Was the work for Him, or for the people watching? Did my heart stand behind my words? As-Sa'di reads the asking as reaching the prophets' followers too, so the list is fairly ours.",
            "bn": "যে প্রশ্ন আসবেই, তা নিয়ে মানুষ কী করতে পারে? উপরের ব্যাখ্যাগুলো থেকে ছোট এক তালিকা বানিয়ে আজ রাতেই নিজেকে জিজ্ঞেস করা যায়। যা পৌঁছে দেওয়ার ভার আমার ছিল, তা কি পৌঁছে দিয়েছি? আল্লাহকে যে কথা দিয়েছি, তা কি রেখেছি? কাজটা কি তাঁর জন্য ছিল, নাকি যারা দেখছিল তাদের জন্য? মুখের কথার পেছনে কি অন্তর ছিল? সা'দীর ব্যাখ্যায় এই জিজ্ঞাসা নবীদের অনুসারীদের কাছেও পৌঁছায়। তাই তালিকাটা আমাদেরও।"
          },
          {
            "en": "There is comfort in this as well as weight. The One who will ask already knows. A person whose honest effort was doubted, or was never noticed, has not lost it: 33:8 says truth is asked about, and 33:24 says it is rewarded. Nobody is asked here to be a messenger. What the verse leaves with us is smaller and daily: to keep what we say and what we are close together, so that the question, when it comes, finds them in one place.",
            "bn": "এতে যেমন ভার আছে, তেমনি সান্ত্বনাও আছে। যিনি জিজ্ঞেস করবেন, তিনি আগে থেকেই জানেন। যার খাঁটি চেষ্টাকে মানুষ সন্দেহ করেছে, বা কেউ খেয়ালই করেনি, তার সে চেষ্টা হারিয়ে যায়নি। ৩৩:৮ বলে, সত্যবাদিতা নিয়ে জিজ্ঞেস করা হবে, আর ৩৩:২৪ বলে, তার প্রতিদান দেওয়া হবে। এখানে কাউকে রাসূল হতে বলা হচ্ছে না। আয়াতটি আমাদের হাতে যা রেখে যায় তা আরও ছোট, রোজকার কাজ: মুখে যা বলি আর ভেতরে যা আছি, দুটিকে কাছাকাছি রাখা। যাতে প্রশ্ন যখন আসবে, দুটিকে একই জায়গায় পায়।"
          }
        ]
      }
    ]
  },
  "33:9": {
    "sections": [
      {
        "h": {
          "en": "The Command to Recall",
          "bn": "স্মরণ করার আদেশ"
        },
        "p": [
          {
            "en": "The verse opens not with the battle but with an order: O you who have believed, remember the favour of Allah upon you. As-Sa'di reads the whole āyah as Allah reminding His believing servants of His blessing and urging them to be grateful for it. The command is adhkurū, remember; the object is niʿmah, favour. Before a single detail of the siege is named, the listener is told what the story is for. It is not an account to be relived but a mercy to be counted.",
            "bn": "আয়াতটি যুদ্ধের বর্ণনা দিয়ে শুরু হয় না, শুরু হয় একটা আদেশ দিয়ে: হে মু’মিনগণ, তোমাদের প্রতি আল্লাহর অনুগ্রহের কথা স্মরণ কর। সা’দীর কাছে গোটা আয়াতটাই এই: আল্লাহ তাঁর মু’মিন বান্দাদের নিজের নিয়ামতের কথা মনে করিয়ে দিচ্ছেন, আর সেজন্য শুকরিয়া আদায়ের তাগিদ দিচ্ছেন। আদেশের শব্দটি আযকুরূ, স্মরণ কর; আর যা স্মরণ করতে হবে তা নিয়ামত, অনুগ্রহ। অবরোধের একটি খুঁটিনাটিও বলার আগে শ্রোতাকে জানিয়ে দেওয়া হয়, কাহিনিটা কিসের জন্য। এটা সেই ভয়ের দিনগুলো আবার মনে মনে ভোগ করার গল্প নয়; এটা গুনে রাখার মতো এক রহমত।"
          },
          {
            "en": "This matters because fear is easy to remember and rescue is easy to forget. The confederate armies that pressed Madinah left a deep mark, and the next verses describe eyes that shifted and hearts that reached the throats. Yet Allah does not begin there. He begins with the favour, and only afterwards recalls the hardship that the favour answered. As-Sa'di notes that the siege dragged on a long while and the trial was severe. The opening word reorders the memory: gratitude first, and the terror set inside it.",
            "bn": "কথাটা গুরুত্বপূর্ণ, কারণ ভয়ের কথা সহজেই মনে থাকে, আর উদ্ধারের কথা সহজেই ভুলে যাই। মদীনাকে চেপে ধরা সম্মিলিত বাহিনী গভীর দাগ রেখে গিয়েছিল; পরের আয়াতগুলো বলে, চোখ ঘুরে গিয়েছিল আর প্রাণ কণ্ঠাগত হয়েছিল। তবু আল্লাহ সেখান থেকে শুরু করেন না। তিনি শুরু করেন অনুগ্রহ দিয়ে, আর যে কষ্ট থেকে সেই অনুগ্রহ উদ্ধার করেছিল, তার কথা আনেন পরে। সা’দী বলেন, অবরোধ অনেক দিন ধরে চলেছিল আর পরীক্ষাটা ছিল কঠিন। শুরুর শব্দটাই স্মৃতির ক্রম বদলে দেয়: আগে শুকরিয়া, আর সেই আতঙ্ক তার ভেতরে রাখা।"
          }
        ]
      },
      {
        "h": {
          "en": "Ten Thousand at the Gate",
          "bn": "দুয়ারে দশ হাজার"
        },
        "p": [
          {
            "en": "The junūd, the armies, were a coalition. At-Tabari names them as Quraysh, Ghatafān and the Jews of Banū an-Naḍīr; Ibn Kathīr traces how it formed, when leaders of Banū an-Naḍīr whom the Prophet ﷺ had expelled to Khaybar went to Makkah and incited Quraysh, then Ghatafān, to war. In all, Ibn Kathīr reports, they numbered close to ten thousand. When news of their march reached Madinah, the Muslims dug a trench around the city on the advice of Salmān al-Fārisī, and the Prophet ﷺ carried earth and dug alongside them.",
            "bn": "জুনূদ, অর্থাৎ সৈন্যবাহিনী, ছিল এক জোট। তাবারী তাদের নাম দেন কুরাইশ, গাতফান আর বনূ নাদীরের ইহুদীরা। ইবন কাসীর দেখান জোটটা কীভাবে গড়ে উঠল: বনূ নাদীরের যেসব নেতাকে নবী ﷺ খায়বারে বের করে দিয়েছিলেন তারা মক্কায় গিয়ে কুরাইশকে, এরপর গাতফানকে, যুদ্ধে উসকে দিল। ইবন কাসীরের বর্ণনায় তাদের সংখ্যা ছিল প্রায় ১০ হাজার। তাদের অভিযানের খবর মদীনায় পৌঁছালে মুসলমানরা সালমান ফারসী (রাঃ)-এর পরামর্শে শহরের চারপাশে পরিখা খুঁড়ল, আর নবী ﷺ নিজে মাটি বয়ে এনে তাদের সঙ্গে খুঁড়লেন।"
          },
          {
            "en": "Ibn Kathīr places the event in Shawwāl of the fifth year after the Hijrah, calling this the well-known and correct view, while noting that Mūsā ibn ʿUqbah and others held it to be the fourth year. The siege, by his report, lasted almost a month without a pitched battle. At-Tabari adds that the Jews of Banū Qurayẓah, bound by a treaty, were persuaded to break it and join the attackers, so that the city was pressed from above and below at once. Human means had been stretched to their very limit.",
            "bn": "ইবন কাসীর ঘটনাটিকে রাখেন হিজরতের পঞ্চম বছরের শাওয়াল মাসে, আর বলেন, এটাই প্রসিদ্ধ ও সঠিক মত; তবে জানান, মূসা ইবন উকবা ও অন্যরা একে চতুর্থ বছরের ঘটনা বলে মনে করতেন। তাঁর বর্ণনায় অবরোধ প্রায় এক মাস চলেছিল, অথচ সামনাসামনি কোনো লড়াই হয়নি। তাবারী যোগ করেন, বনূ কুরাইযার ইহুদীরা চুক্তিতে বাঁধা ছিল, কিন্তু তাদের বুঝিয়ে চুক্তি ভাঙানো হলো, আর তারা আক্রমণকারীদের দলে যোগ দিল। ফলে শহরটা একসঙ্গে উপর আর নিচ দুই দিক থেকে চাপে পড়ল। মানুষের সাধ্যে যা ছিল, তা তখন শেষ সীমায় পৌঁছে গিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Wind They Called Ṣabā",
          "bn": "যে হাওয়ার নাম সবা"
        },
        "p": [
          {
            "en": "Then came the turn: fa-arsalnā ʿalayhim rīḥan, and We sent against them a wind. At-Tabari reports, on the authority of ʿIkrimah and Mujāhid, that this was rīḥ aṣ-ṣabā, the east wind. Mujāhid describes what it did: it overturned their cooking pots onto their mouths and tore up their tents until it drove them away. Al-Muyassar sums it plainly, a fierce wind that uprooted their tents and flung down their pots. The besiegers' camp came apart not by the sword but by the weather. At-Tabari keeps a witness to its force, who said the wind drove his iron-bound shield against him until it forced the metal into the ground.",
            "bn": "তারপর এল মোড়: ফা-আরসালনা আলাইহিম রীহান, তখন আমি তাদের বিরুদ্ধে পাঠালাম এক হাওয়া। তাবারী ইকরিমা ও মুজাহিদের সূত্রে বর্ণনা করেন, এটা ছিল রীহুস সবা, পুবের হাওয়া। হাওয়াটা কী করেছিল, মুজাহিদ তা বলেন: তাদের রান্নার হাঁড়ি মুখের উপর উল্টে দিল, তাঁবু ছিঁড়ে উপড়ে ফেলল, শেষে তাদের তাড়িয়েই দিল। মুয়াসসার সোজা কথায় সারকথা বলে: প্রচণ্ড এক হাওয়া তাদের তাঁবু উপড়ে ফেলল আর হাঁড়িগুলো ছুঁড়ে ফেলে দিল। অবরোধকারীদের শিবির ভেঙে পড়ল তলোয়ারে নয়, আবহাওয়ায়। এর প্রচণ্ডতার একজন সাক্ষীর কথাও তাবারী রেখেছেন। তিনি বলেছিলেন, হাওয়া তাঁর লোহা-বাঁধানো ঢাল তাঁর গায়ে এমনভাবে আছড়ে ফেলছিল যে শেষে লোহাটা মাটিতে গেঁথে গেল।"
          },
          {
            "en": "The naming of the wind is itself attested. Al-Qurtubi and al-Baghawi both report, from Ibn ʿAbbās, the Prophet's words: I was given victory by the east wind, and ʿĀd were destroyed by the west wind. Al-Qurtubi draws out a further wonder. The Prophet ﷺ and the Muslims lay close to that storm, with only the width of the trench between them and it, yet they were kept safe from it and no news of it even reached them. The same wind that scattered one camp passed the other by.",
            "bn": "হাওয়ার নামটাও বর্ণনায় প্রমাণিত। কুরতুবী ও বাগাভী দুজনেই ইবন আব্বাস (রাঃ) থেকে নবীর কথা আনেন: আমাকে পুবের হাওয়া দিয়ে সাহায্য করা হয়েছে, আর আদ জাতিকে ধ্বংস করা হয়েছে পশ্চিমের হাওয়া দিয়ে। কুরতুবী আরও একটা বিস্ময় টেনে আনেন। নবী ﷺ আর মুসলমানরা সেই ঝড়ের কাছেই ছিলেন, তাঁদের আর ঝড়ের মাঝে ছিল কেবল পরিখার চওড়াটুকু, তবু তাঁরা তা থেকে নিরাপদ থাকলেন, এমনকি এর কোনো খবরও তাঁদের কাছে পৌঁছাল না। যে হাওয়া এক শিবির ছত্রভঙ্গ করল, সে অন্য শিবিরকে পাশ কাটিয়ে গেল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Night Told by Ḥudhayfah",
          "bn": "হুযায়ফার বলা সেই রাত"
        },
        "p": [
          {
            "en": "Sahih Muslim preserves what that night felt like from inside the believers' lines. Ḥudhayfah ibn al-Yamān, answering a man who imagined he would have fought bravely had he lived in the Prophet's day, told him not to be so sure, and then described the cold and the fear that gripped them all. The narration, graded sound by its place in Muslim's Ṣaḥīḥ, is given here in his collector's wording, quoted as a single report rather than blended with any other version. The man's boast, that he would have striven hard beside the Prophet ﷺ, is the frame Ḥudhayfah answers, and the answer is a night of cold, not of glory.",
            "bn": "সেই রাতটা মু’মিনদের কাতারের ভেতর থেকে কেমন ছিল, সহীহ মুসলিম তা ধরে রেখেছে। এক লোকের ধারণা ছিল, নবীর যুগে থাকলে সে খুব সাহসের সঙ্গে লড়ত। হুযায়ফা ইবনুল ইয়ামান (রাঃ) তাকে বললেন, অত নিশ্চিত হয়ো না। তারপর বর্ণনা করলেন সেই ঠান্ডা আর সেই ভয়ের কথা, যা তাঁদের সবাইকে চেপে ধরেছিল। মুসলিমের সহীহ গ্রন্থে থাকায় বর্ণনাটি সহীহ। এখানে তা সংকলকের ভাষাতেই একটি বর্ণনা হিসেবে দেওয়া হলো, অন্য কোনো বর্ণনার সঙ্গে মেশানো হয়নি। নবী ﷺ-এর পাশে থেকে প্রাণপণ লড়ার যে বড়াই লোকটি করেছিল, হুযায়ফার জবাব সেটারই উত্তর। আর সে জবাব হলো গৌরবের কোনো রাত নয়, ঠান্ডার এক রাত।"
          },
          {
            "en": "On the night of the Confederates, Ḥudhayfah said, a violent wind and bitter cold took hold of them. The Prophet ﷺ asked three times, Is there a man who will bring me news of the enemy? Allah will place him with me on the Day of Resurrection. Each time, gripped by cold and dread, none answered. At last he called by name, Get up, Ḥudhayfah, and bring us news of the enemy. Called directly, Ḥudhayfah had no choice but to rise and go.",
            "bn": "হুযায়ফা বলেন, আহযাবের সেই রাতে প্রচণ্ড হাওয়া আর তীব্র ঠান্ডা তাঁদের ঘিরে ধরেছিল। নবী ﷺ তিনবার জিজ্ঞেস করলেন, এমন কেউ কি আছে, যে আমাকে শত্রুদের খবর এনে দেবে? কিয়ামতের দিন আল্লাহ তাকে আমার সঙ্গে রাখবেন। ঠান্ডা আর ভয়ে সবাই এমন জমে ছিল যে প্রতিবারই কেউ সাড়া দিল না। শেষে তিনি নাম ধরে ডাকলেন, ওঠো হুযায়ফা, আমাদের শত্রুদের খবর এনে দাও। সরাসরি নাম ধরে ডাকায় হুযায়ফার আর উঠে যাওয়া ছাড়া উপায় রইল না।"
          },
          {
            "en": "The Prophet ﷺ sent him with one restraint: Go and bring me news of the people, but do not alarm them against me. Ḥudhayfah reached the camp and saw Abū Sufyān warming his back at the fire. He fitted an arrow to his bow and could have struck him, then remembered the order and held his hand. Returning, he found the Prophet ﷺ praying, who wrapped him in the spare cloak he used to pray in. Ḥudhayfah slept until morning, when the Prophet ﷺ woke him, Get up, O sleeper.",
            "bn": "নবী ﷺ তাঁকে একটা শর্ত দিয়ে পাঠালেন: যাও, লোকদের খবর এনে দাও, কিন্তু তাদের আমার বিরুদ্ধে খেপিয়ে দিয়ো না। হুযায়ফা শিবিরে পৌঁছে দেখলেন আবু সুফিয়ান আগুনে পিঠ গরম করছে। তিনি ধনুকে তীর বসালেন, চাইলে মেরে ফেলতে পারতেন, তারপর আদেশটা মনে পড়ল আর হাত থামিয়ে নিলেন। ফিরে এসে দেখলেন নবী ﷺ নামাজে দাঁড়িয়ে, তিনি হুযায়ফাকে নিজের নামাজে পরার বাড়তি চাদরে জড়িয়ে নিলেন। হুযায়ফা সকাল পর্যন্ত ঘুমালেন, আর সকালে নবী ﷺ তাঁকে জাগালেন, ওঠো, ঘুমকাতুরে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Army No Eye Saw",
          "bn": "যে বাহিনী চোখে পড়েনি"
        },
        "p": [
          {
            "en": "Wa junūdan lam tarawhā, and armies you did not see. On this the commentators are agreed: the hidden armies were the angels. Mujāhid, Qatādah and Yazīd ibn Rūmān, all cited by at-Tabari, read junūd here as al-malāʾikah, the angels. Mujāhid adds a striking qualification, that the angels did not fight that day. Their presence alone, unseen and without clashing, was the help. The decisive army in the decisive hour never once drew a weapon, and still the siege broke. That the unseen army never struck a blow yet decided the day is the heart of the favour the verse tells them to remember.",
            "bn": "ওয়া জুনূদান লাম তারাওহা, আর এমন বাহিনী, যাদের তোমরা দেখোনি। এ ব্যাপারে তাফসীরকারেরা একমত: অদৃশ্য বাহিনী মানে ফেরেশতা। তাবারী মুজাহিদ, কাতাদা আর ইয়াযীদ ইবন রূমানের কথা এনেছেন; তাঁরা সবাই বলেছেন, এখানে জুনূদ মানে আল-মালাইকা, অর্থাৎ ফেরেশতা। মুজাহিদ আরেকটি লক্ষ করার মতো কথা যোগ করেন: সেদিন ফেরেশতারা লড়াই করেননি। চোখের আড়ালে, কোনো সংঘর্ষ ছাড়া, শুধু তাঁদের উপস্থিতিই ছিল সাহায্য। চূড়ান্ত মুহূর্তের চূড়ান্ত বাহিনী একবারও অস্ত্র তোলেনি, তবু অবরোধ ভেঙে গেল। অদৃশ্য বাহিনী একটি আঘাতও না করে দিনের ফয়সালা করে দিল; আয়াত যে অনুগ্রহ মনে রাখতে বলছে, তার মূল কথা এটাই।"
          },
          {
            "en": "What the angels did, the mufassirūn describe through the wind's effects. Al-Qurtubi reports that Allah sent the angels, who pulled out the tent pegs, cut the ropes, put out the fires, overturned the pots and sent the horses bolting into each other. Al-Baghawi adds that the angels' takbīr multiplied through the enemy camp, until each chieftain was calling his clan to gather, then crying, Flee, flee. Qatādah, in at-Tabari, says Allah cast terror, ruʿb, among them, so that every fire they lit was put out. By dawn the camp was breaking up, each clan told to flee, and the Confederates withdrew without a battle won.",
            "bn": "ফেরেশতারা কী করলেন, মুফাসসিরগণ তা বর্ণনা করেন হাওয়ার ফলাফলের ভেতর দিয়ে। কুরতুবী বলেন, আল্লাহ ফেরেশতা পাঠালেন, যাঁরা তাঁবুর খুঁটি উপড়ে ফেললেন, দড়ি কেটে দিলেন, আগুন নিভিয়ে দিলেন, হাঁড়ি উল্টে দিলেন আর ঘোড়াগুলোকে একে অন্যের গায়ে ছুটিয়ে দিলেন। বাগাভী যোগ করেন, শত্রুশিবিরে ফেরেশতাদের তাকবীর বেড়ে উঠল, শেষে প্রতিটি গোত্রপতি নিজের গোত্রকে ডাকতে লাগল একত্র হতে, তারপর চিৎকার করল, পালাও, পালাও। তাবারীতে কাতাদা বলেন, আল্লাহ তাদের মধ্যে আতঙ্ক, রু’ব, ঢেলে দিলেন, ফলে তাদের জ্বালানো প্রতিটি আগুন নিভে গেল। ভোরের মধ্যে শিবির গুটিয়ে যাচ্ছিল, প্রতিটি গোত্রকে পালাতে বলা হলো, আর মিত্রবাহিনী কোনো যুদ্ধ না জিতেই ফিরে গেল।"
          }
        ]
      },
      {
        "h": {
          "en": "When They Asked for Words",
          "bn": "যখন তারা দোয়ার কথা জানতে চাইল"
        },
        "p": [
          {
            "en": "At-Tabari records, through Abū Saʿīd, what the believers reached for as the pressure mounted. They came to the Prophet ﷺ and said, Our hearts have reached our throats; is there anything we may say? He answered, Yes: say, O Allah, cover our weaknesses and calm our fears. At-Tabari's narration then says that Allah struck the faces of His enemies with the wind and routed them with the wind. Ibn Kathīr reports the same, from Ibn Abī Ḥātim. The prayer and the rescue sit in a single breath.",
            "bn": "চাপ যখন বাড়ছিল, মু’মিনরা তখন কিসের আশ্রয় খুঁজেছিলেন, তাবারী আবু সাঈদ (রাঃ)-এর সূত্রে তা বর্ণনা করেন। তাঁরা নবী ﷺ-এর কাছে এসে বললেন, আমাদের প্রাণ কণ্ঠাগত হয়ে গেছে; আমরা বলতে পারি, এমন কিছু কি আছে? তিনি বললেন, হ্যাঁ, বলো: হে আল্লাহ, আমাদের দুর্বলতাগুলো ঢেকে দিন, আর আমাদের ভয় দূর করে নিরাপত্তা দিন। তাবারীর বর্ণনায় এরপর আছে, আল্লাহ হাওয়া দিয়ে তাঁর শত্রুদের মুখে আঘাত করলেন, আর হাওয়া দিয়েই তাদের পরাজিত করলেন। ইবন কাসীরও ইবন আবী হাতিম থেকে একই কথা এনেছেন। দোয়া আর উদ্ধার যেন একই নিঃশ্বাসে।"
          },
          {
            "en": "The sequence is the point. The believers did not first see the angels or command the wind; they asked, in plain words, to be covered and calmed. The answer came from a quarter they could not reach. As-Sa'di frames the whole episode as one the servants are called to be grateful for, not one they engineered. Their part was to hold on, to dig, to pray and to send a scout into the dark; the turning of that night was not their doing but Allah's. The scout sent into the dark was a human act; the rout that followed was not.",
            "bn": "ক্রমটাই আসল কথা। মু’মিনরা আগে ফেরেশতা দেখেননি, হাওয়াকেও হুকুম করেননি; তাঁরা সোজা ভাষায় চেয়েছিলেন, তাঁদের দুর্বলতা যেন ঢাকা পড়ে, মন যেন শান্ত হয়। জবাব এল এমন দিক থেকে, যেখানে তাঁদের হাত পৌঁছায় না। সা’দী গোটা ঘটনাটিকে দেখেন এমন এক নিয়ামত হিসেবে, যার জন্য বান্দাদের শুকরিয়া আদায় করতে বলা হচ্ছে; এটা তাঁদের নিজেদের ঘটানো কিছু নয়। তাঁদের কাজ ছিল টিকে থাকা, পরিখা খোঁড়া, দোয়া করা আর অন্ধকারে একজন গোয়েন্দা পাঠানো। সেই রাতের মোড় ঘুরিয়েছেন আল্লাহ, তাঁরা নন। অন্ধকারে গোয়েন্দা পাঠানো ছিল মানুষের কাজ; এরপর শত্রুদের যে ছত্রভঙ্গ দশা, তা মানুষের কাজ ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Seeing of What You Do",
          "bn": "তোমরা যা কর তিনি দেখেন"
        },
        "p": [
          {
            "en": "The verse closes, wa kāna llāhu bimā taʿmalūna baṣīran, and Allah is ever, of what you do, Seeing. At-Tabari explains the deeds in view: Allah was Seeing of your actions that day, meaning your patience under the hardship and distress you were in, and your steadfastness before your enemy. The rescue was not blind. It answered a people whom Allah had watched endure. The closing name, Baṣīr, the All-Seeing, ties the help to the seen effort of those who received it. At-Tabari adds that He saw it in order to requite them for it, so the seeing is not bare observation but the ground of reward.",
            "bn": "আয়াত শেষ হয় এভাবে: ওয়া কানাল্লাহু বিমা তা’মালূনা বাসীরা, আর তোমরা যা কর, আল্লাহ তা দেখেন। কোন আমলের কথা বলা হচ্ছে, তাবারী তা খুলে বলেন: সেদিন আল্লাহ তোমাদের কাজ দেখছিলেন, মানে যে কষ্ট আর সংকটে তোমরা ছিলে তাতে তোমাদের সবর, আর শত্রুর সামনে তোমাদের অটল থাকা। উদ্ধারটা অন্ধভাবে আসেনি। আল্লাহ যে দলকে এতক্ষণ কষ্ট সয়ে যেতে দেখছিলেন, উদ্ধার এসেছিল তাদেরই জন্য। শেষের নাম বাসীর, সর্বদ্রষ্টা, সাহায্যটাকে জুড়ে দেয় সাহায্যপ্রাপ্তদের সেই চেষ্টার সঙ্গে, যা তিনি দেখছিলেন। তাবারী যোগ করেন, তিনি তা দেখেছিলেন তাদের প্রতিদান দেওয়ার জন্য। তাই এ দেখা নিছক তাকিয়ে থাকা নয়, প্রতিদানের ভিত্তি।"
          },
          {
            "en": "This guards the lesson from a lazy reading. The unseen help did not descend on a people doing nothing; it met believers who had dug the trench, kept the watch and prayed through the cold while being watched by the Lord who sends the wind. Gratitude for the hidden hand and seriousness in the visible work are not rivals here. The same āyah that remembers the wind and the angels also remembers what the besieged themselves did, and tells them Allah saw it.",
            "bn": "এ কথা শিক্ষাটাকে আলসেমির ব্যাখ্যা থেকে বাঁচায়। অদৃশ্য সাহায্য হাত গুটিয়ে বসে থাকা কোনো দলের উপর নামেনি। সাহায্য এসেছিল এমন মু’মিনদের কাছে, যাঁরা পরিখা খুঁড়েছিলেন, পাহারা দিয়েছিলেন, ঠান্ডার মধ্যে দোয়া করে গেছেন, আর যিনি হাওয়া পাঠান, সেই রব তাঁদের দেখছিলেন। অদৃশ্য হাতের জন্য শুকরিয়া আর চোখের সামনের কাজে আন্তরিক চেষ্টা এখানে পরস্পরের প্রতিদ্বন্দ্বী নয়। যে আয়াত হাওয়া আর ফেরেশতার কথা মনে করায়, সেই আয়াতই মনে করায় অবরুদ্ধ মানুষগুলো নিজেরা কী করেছিলেন, আর জানিয়ে দেয় যে আল্লাহ তা দেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Remembering the Hidden Hand",
          "bn": "অদৃশ্য হাত মনে রাখা"
        },
        "p": [
          {
            "en": "Return, then, to the command the āyah opened with: remember. The favour to be remembered is not merely that the siege lifted, but how it lifted, from a direction no eye was watching. The believers had spent every human means and come to the end of them. The help that broke the siege was a wind they did not raise and an army they did not see. As-Sa'di reads the āyah as a summons to gratitude, and gratitude here means recounting exactly this: the rescue that came from the unseen. That is why the command is to remember, dhikr, and not merely to feel relieved that it ended.",
            "bn": "তাহলে ফিরে যাই আয়াতের শুরুর সেই আদেশে: স্মরণ কর। যে অনুগ্রহ মনে রাখতে হবে, তা শুধু এটুকু নয় যে অবরোধ উঠে গিয়েছিল; বরং কীভাবে উঠেছিল, এমন এক দিক থেকে, যেদিকে কারও চোখ ছিল না। মানুষের সাধ্যে যত উপায় ছিল, মু’মিনরা সব খরচ করে শেষ সীমায় পৌঁছে গিয়েছিলেন। অবরোধ ভাঙল এমন এক হাওয়ায়, যা তাঁরা তোলেননি, আর এমন এক বাহিনীতে, যাদের তাঁরা দেখেননি। সা’দী আয়াতটিকে দেখেন শুকরিয়ার ডাক হিসেবে, আর এখানে শুকরিয়া মানে ঠিক এ কথাটাই গুনে গুনে বলা: উদ্ধার এসেছিল গায়েব থেকে। এজন্যই আদেশটা স্মরণের, জিকিরের; বিপদ কেটে গেছে বলে শুধু হাঁফ ছেড়ে বাঁচার নয়।"
          },
          {
            "en": "For the listener, the lesson is not to court danger or to neglect the trench. It is to place the final weight of trust where the decisive help actually comes from. When means are exhausted and the walls feel close, this āyah does not ask us to relive the fear of those nights, which belongs to the verses that follow. It asks us to remember the favour, and to keep remembering it, so that gratitude for the unseen becomes the very shape of our trust. A favour once counted reshapes the next fear, which is met not with despair but with the memory of a wind that came unbidden.",
            "bn": "শ্রোতার জন্য শিক্ষাটা বিপদ ডেকে আনা বা পরিখা খোঁড়ায় অবহেলা করা নয়। শিক্ষা হলো, চূড়ান্ত সাহায্য আসলে যেখান থেকে আসে, ভরসার শেষ ভারটা সেখানেই রাখা। উপায় যখন ফুরিয়ে যায় আর মনে হয় চারদিক থেকে দেয়াল চেপে আসছে, এ আয়াত আমাদের সেই রাতগুলোর ভয় আবার ভোগ করতে বলে না; সে ভয়ের কথা তো পরের আয়াতগুলোতে। এ আয়াত বলে অনুগ্রহটা মনে রাখতে, আর মনে রাখতেই থাকতে, যেন অদৃশ্যের জন্য শুকরিয়াই হয়ে ওঠে আমাদের ভরসার আসল চেহারা। যে অনুগ্রহ একবার গুনে রাখা হয়েছে, তা পরের ভয়টাকে বদলে দেয়। তখন সে ভয়ের সামনে মানুষ দাঁড়ায় হতাশা নিয়ে নয়, বরং না-ডাকতেই এসে পড়া সেই হাওয়ার স্মৃতি নিয়ে।"
          }
        ]
      }
    ]
  },
  "33:10": {
    "sections": [
      {
        "h": {
          "en": "When, Then When Again",
          "bn": "যখন, তারপর আবার যখন"
        },
        "p": [
          {
            "en": "Verse 33:9 told the whole favour in a single breath: armies came, and Allah sent against them a wind and hosts no one saw. Verse 33:10 slows down and goes back inside the siege. It opens with idh, when, and uses the word again halfway through: first the arrival of the enemy, then what that arrival did inside the besieged. At-Tabari ties the opening idh to the close of the previous verse: Allah was Seeing of what you did when the confederate armies came at you from above and below.",
            "bn": "৩৩:৯ আয়াত গোটা অনুগ্রহের কথা বলেছে এক নিঃশ্বাসে: বাহিনী এল, আর আল্লাহ তাদের উপর পাঠালেন ঝড়ো হাওয়া আর এমন সৈন্য, যাদের কেউ দেখেনি। ৩৩:১০ আয়াত গতি কমিয়ে আবার অবরোধের ভেতরে ফিরে যায়। শুরু হয় ইয, অর্থাৎ যখন দিয়ে, মাঝপথে শব্দটা আবার আসে। ফলে শ্রোতাকে দুটি মুহূর্তের ভেতর দিয়ে নেওয়া হয়। প্রথমটা শত্রুর আগমন, দ্বিতীয়টা সেই আগমন অবরুদ্ধদের ভেতরে কী ঘটাল। তাবারী শুরুর ইয-কে জুড়ে দেন আগের আয়াতের শেষের সঙ্গে: তোমরা যা করছিলে আল্লাহ তা দেখছিলেন, যখন সম্মিলিত বাহিনী উপর আর নিচ, দুই দিক থেকে তোমাদের দিকে ধেয়ে এসেছিল।"
          },
          {
            "en": "Al-Qurtubi gives the word a different grammatical home. For him idh stands in the accusative with the sense of remember, as it does again in 33:13, and when a faction of them said. The two readings do not pull the meaning apart. On at-Tabari's account the verse fills in what Allah saw; on al-Qurtubi's it is a fresh summons to recall. Either way, the believers are asked to look back at the worst hours of their lives as hours Allah had watched.",
            "bn": "কুরতুবী শব্দটির ব্যাকরণগত অবস্থান দেখেন অন্যভাবে। তাঁর মতে ইয এখানে নসবের অবস্থানে, আর অর্থ হলো স্মরণ কর। ৩৩:১৩ আয়াতের শুরুতে 'আর যখন তাদের একদল বলেছিল' কথাটাতেও তিনি একই ব্যাখ্যা দেন। দুই ব্যাখ্যায় অর্থ আলাদা হয়ে যায় না। তাবারীর হিসেবে আয়াতটি খুলে বলছে আল্লাহ কী দেখছিলেন। কুরতুবীর হিসেবে এটা স্মরণের নতুন ডাক। যেভাবেই পড়া হোক, মু’মিনদের বলা হচ্ছে নিজেদের জীবনের সবচেয়ে কঠিন প্রহরগুলোর দিকে ফিরে তাকাতে, আর মনে রাখতে যে সেই প্রহরগুলো আল্লাহর চোখের সামনেই কেটেছে।"
          },
          {
            "en": "The day is named in a short report in al-Bukhari (4103) from 'A'ishah. She recited when they came at you from above you and from below you, and when the eyes swerved, and said: that was the day of al-Khandaq. Muslim has it by the same route (3020). It is her own statement, not a saying of the Prophet ﷺ. The one prophetic narration Ibn Kathir places under these words, about what the Companions asked to say that day, he relays from Ibn Abi Hatim and Ahmad ungraded; it is only mentioned here.",
            "bn": "প্রহরগুলো কোন দিনের, তা জানিয়ে দেয় বুখারীতে (৪১০৩) আয়িশা (রাঃ) থেকে বর্ণিত ছোট একটি বর্ণনা। তিনি তিলাওয়াত করলেন: যখন তারা তোমাদের উপর থেকে আর তোমাদের নিচ থেকে এসেছিল, আর যখন চোখ বাঁকা হয়ে গিয়েছিল। তারপর বললেন: সেটা ছিল খন্দকের দিন। মুসলিমও একই সূত্রে বর্ণনাটি এনেছেন (৩০২০)। কথাটা তাঁর নিজের, নবী ﷺ-এর বাণী নয়। এ অংশের নিচে ইবন কাসীর নবী ﷺ-এর নামে একটি বর্ণনা আনেন, সেদিন সাহাবিরা কী বলবেন সে বিষয়ে। সেটি তিনি ইবন আবী হাতিম ও আহমাদ থেকে উদ্ধৃত করেন, কোনো মান উল্লেখ না করে। তাই এখানে শুধু তার উল্লেখটুকুই থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Valley's Head and Bed",
          "bn": "উপত্যকার মাথা আর তলা"
        },
        "p": [
          {
            "en": "Fawqikum, above you, and asfala minkum, below you, are read by several commentators as a map of the ground. Al-Baghawi says from above means from the top of the valley on the side of the east, and names Asad and Ghatafan. From below means the bed of the valley on the side of the west: Quraysh and Kinanah, under Abu Sufyan ibn Harb. Al-Qurtubi draws the same two directions: Najd and Banu Asad from the east, Abu Sufyan with the people of Makkah from the west.",
            "bn": "ফাওকিকুম, তোমাদের উপর থেকে, আর আসফালা মিনকুম, তোমাদের নিচ থেকে: কয়েকজন তাফসীরকার এ দুটি শব্দে মাটির নকশা দেখেন। বাগাভী বলেন, উপর থেকে মানে উপত্যকার উঁচু দিক, পূর্ব দিক থেকে। সেদিক থেকে এসেছিল আসাদ ও গাতাফান। নিচ থেকে মানে উপত্যকার তলদেশ, পশ্চিম দিক থেকে। সেদিক থেকে এসেছিল কুরাইশ ও কিনানা, কুরাইশের নেতৃত্বে আবু সুফিয়ান ইবন হারব। কুরতুবীও একই দুই দিক আঁকেন। পূর্ব দিক থেকে আসে নাজদের লোকেরা আর বনু আসাদ, পশ্চিম দিক থেকে মক্কাবাসীদের নিয়ে আবু সুফিয়ান।"
          },
          {
            "en": "The Muyassar keeps the same picture in plain words. The two sides matter. Ibn Kathir places the Muslims, about 3,000 by one report and 700 by another, with their backs to the hill of Sal' and their faces to the enemy, a dry trench between them that kept horse and foot back. The women and children were placed in the fortified houses of Madinah. An army in front can be watched. One that comes from two sides leaves the eye nowhere to rest.",
            "bn": "মুয়াসসারও সাদা কথায় একই ছবি রাখে। দুই দিকের এই কথাটা গুরুত্বপূর্ণ। ইবন কাসীর মুসলমানদের অবস্থান বর্ণনা করেন। এক বর্ণনায় তাঁরা প্রায় ৩,০০০, আরেক বর্ণনায় ৭০০। পিঠ সাল পাহাড়ের দিকে, মুখ শত্রুর দিকে। মাঝখানে পানিহীন এক খন্দক, যা পদাতিক আর অশ্বারোহী কাউকেই তাঁদের কাছে পৌঁছাতে দেয়নি। নারী ও শিশুদের রাখা হয়েছিল মদীনার দুর্গঘরগুলোতে। সামনে থেকে আসা বাহিনীর উপর চোখ রাখা যায়। দুই দিক থেকে এলে চোখ আর কোথাও থামার জায়গা পায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Other Hands, Other Maps",
          "bn": "অন্য বর্ণনা, অন্য নকশা"
        },
        "p": [
          {
            "en": "Not every report arranges the two sides the same way. At-Tabari relays from Mujahid that above was 'Uyaynah with the people of Najd and below was Abu Sufyan, while Qurayzah faced the Muslims. From Yazid ibn Ruman he relays a different arrangement: those who came from above were Qurayzah, and those from below were Quraysh and Ghatafan together. At-Tabari himself does not choose between them. He says only that the confederate armies came from both sides, and that it was said those below were Abu Sufyan and Quraysh.",
            "bn": "সব বর্ণনা দুই দিককে একইভাবে সাজায় না। তাবারী মুজাহিদ থেকে আনেন: উপর থেকে এসেছিল নাজদবাসীদের নিয়ে উয়াইনা, নিচ থেকে আবু সুফিয়ান, আর কুরাইযা মুসলমানদের মুখোমুখি দাঁড়িয়েছিল। ইয়াযীদ ইবন রূমান থেকে তিনি আনেন ভিন্ন এক বিন্যাস: উপর থেকে যারা এসেছিল তারা কুরাইযা, আর নিচ থেকে কুরাইশ ও গাতাফান একসঙ্গে। তাবারী নিজে এর কোনোটাকে বেছে নেন না। তিনি শুধু বলেন, সম্মিলিত বাহিনী দুই দিক থেকেই এসেছিল। আর বলা হয়, নিচ থেকে যারা এসেছিল তারা আবু সুফিয়ান ও কুরাইশ।"
          },
          {
            "en": "Ibn Kathir reads above as the confederates in general and below as Banu Qurayzah. He points back to a report from Hudhayfah, which he relays from al-Hakim and al-Bayhaqi without grading it: on the night of the confederates, Hudhayfah recalled, Abu Sufyan and his allies were above them and Qurayzah below them, and they feared for their families. As-Sa'di, alone among the commentators fetched here, turns the map over. For him the armies of Makkah and the Hijaz came from above, and the people of Najd from below.",
            "bn": "ইবন কাসীরের কাছে উপর থেকে মানে সাধারণভাবে সম্মিলিত বাহিনী, আর নিচ থেকে মানে বনু কুরাইযা। এখানে তিনি হুযাইফা (রাঃ)-এর একটি বর্ণনার দিকে ফিরে যান, যা তিনি হাকিম ও বায়হাকী থেকে উদ্ধৃত করেন, কোনো মান উল্লেখ না করে। হুযাইফা (রাঃ) স্মরণ করেন, আহযাবের রাতে আবু সুফিয়ান ও তার মিত্ররা ছিল তাঁদের উপরে, কুরাইযা নিচে, আর পরিবার-পরিজনের জন্য তাঁরা ভয় পাচ্ছিলেন। এখানে যাঁদের তাফসীর দেখা হয়েছে, তাঁদের মধ্যে কেবল সা’দী নকশাটা উল্টে দেন। তাঁর মতে মক্কা ও হিজাযের বাহিনী এসেছিল উপর থেকে, আর নাজদের লোকেরা নিচ থেকে।"
          },
          {
            "en": "This is a genuine difference, and it is kept here as a difference. All of them see the city pressed from two sides at once. The accounts in at-Tabari and Ibn Kathir also tell of a treaty partner close at hand breaking its pledge during the siege, so that danger stood behind the Muslims as well as before them. The verse itself names no party. It names the experience of being surrounded, and leaves the names to the reports.",
            "bn": "মতভেদটা সত্যিকারের, তাই এখানে তা মতভেদ হিসেবেই রাখা হলো। সবাই দেখেন, শহরটা একসঙ্গে দুই দিক থেকে চাপের মুখে। তাবারী ও ইবন কাসীরের বর্ণনায় আরও আছে, অবরোধের মধ্যেই কাছের এক চুক্তিবদ্ধ পক্ষ তাদের অঙ্গীকার ভেঙে ফেলে। ফলে বিপদ শুধু সামনে নয়, মুসলমানদের পেছনেও দাঁড়িয়ে যায়। আয়াতটি নিজে কোনো পক্ষের নাম নেয় না। সে নাম দেয় ঘেরাও হয়ে পড়ার অভিজ্ঞতাকে, আর নামগুলো ছেড়ে দেয় বর্ণনার হাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Eyes That Would Not Settle",
          "bn": "যে চোখ স্থির থাকেনি"
        },
        "p": [
          {
            "en": "Wa-idh zaghat al-absar: and when the eyes swerved. At-Tabari explains it as the eyes leaving their resting place and staring up, fixed, and he relays from Qatadah a single word, shakhasat, they stared. Al-Qurtubi gives the same meaning first, then a second introduced with it is said: the eyes leaned aside, so that they turned to nothing but the enemy, dazed by the extremity of the terror. The Muyassar has it in one line: the eyes stared from the force of bewilderment and shock.",
            "bn": "ওয়া ইয যাগাতিল আবসার: আর যখন চোখ বাঁকা হয়ে গিয়েছিল। তাবারীর ব্যাখ্যায় চোখ তার স্বাভাবিক জায়গা ছেড়ে উপরের দিকে স্থির হয়ে তাকিয়ে থাকে। কাতাদা থেকে তিনি আনেন একটি মাত্র শব্দ, শাখাসাত, অর্থাৎ চোখ ফ্যালফ্যাল করে তাকিয়ে রইল। কুরতুবীও প্রথমে এ অর্থই দেন। তারপর 'বলা হয়' দিয়ে আনেন দ্বিতীয় অর্থ: চোখ একপাশে হেলে গিয়েছিল, আতঙ্কের চরমে দিশেহারা হয়ে শত্রু ছাড়া আর কোনো দিকে ফিরছিল না। মুয়াসসার এক বাক্যে বলে: তীব্র বিহ্বলতা আর হতভম্ব ভাবের কারণে চোখ স্থির হয়ে গিয়েছিল।"
          },
          {
            "en": "Al-Baghawi reports a second reading that runs the other way. The eyes leaned and stared out of terror, he says, and then, it is said, they turned away from everything, so that they did not look at their enemy. These two lesser readings picture opposite gestures: the eye locked on the danger, and the eye that cannot bear to face it. Both describe a gaze that is no longer its own master.",
            "bn": "বাগাভী একটি দ্বিতীয় ব্যাখ্যা আনেন, যা চলে উল্টো দিকে। তিনি বলেন, আতঙ্কে চোখ হেলে গিয়ে স্থির হয়ে গিয়েছিল। তারপর 'বলা হয়' দিয়ে যোগ করেন: চোখ সবকিছু থেকে সরে গিয়েছিল, শত্রুর দিকেও তাকাচ্ছিল না। দুই বর্ণনার এই দ্বিতীয় অর্থ দুটি দুই বিপরীত ভঙ্গি আঁকে। এক চোখ বিপদের উপর আটকে আছে, আরেক চোখ বিপদের দিকে তাকাতেই পারছে না। দুটোতেই দৃষ্টি আর নিজের বশে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Heart at the Throat",
          "bn": "কলিজা উঠে এল গলায়"
        },
        "p": [
          {
            "en": "Wa-balaghat al-qulub al-hanajir: and the hearts reached the throats. Al-hanajir is the plural of hanjarah, which al-Qurtubi and al-Baghawi both define as the throat; al-Baghawi specifies the hollow of the windpipe. At-Tabari reads them literally: the hearts rose from their places out of terror and fear and reached the throats, and he relays from 'Ikrimah that it was from fright. Al-Qurtubi cites Qatadah for the most physical reading: had the throats not been too narrow for them, the hearts would have come out.",
            "bn": "ওয়া বালাগাতিল কুলূবুল হানাজির: আর কলিজা পৌঁছে গিয়েছিল কণ্ঠনালিতে। হানাজির শব্দটি হানজারার বহুবচন। কুরতুবী ও বাগাভী দুজনেই এর অর্থ করেন গলা, আর বাগাভী আরও নির্দিষ্ট করে বলেন, শ্বাসনালির ভেতরের ফাঁপা অংশ। তাবারী কথাটা পড়েন যেমন শোনায় তেমনই: আতঙ্ক আর ভয়ে কলিজা নিজের জায়গা থেকে উঠে গলা পর্যন্ত পৌঁছে গিয়েছিল। ইকরিমা থেকে তিনি আনেন, এটা ছিল ভীতির কারণে। সবচেয়ে শারীরিক অর্থটা কুরতুবী আনেন কাতাদা থেকে: গলা যদি সরু না হতো, কলিজা বেরিয়েই আসত।"
          },
          {
            "en": "Others take the phrase as a figure. Al-Baghawi calls it tamthil, a likeness used to express the intensity of fear, and relays from al-Farra' that when a coward's fear grows hard his lung swells, and the swollen lung lifts the heart towards the throat. Al-Qurtubi adds the view that this is hyperbole in the Arab manner with an implied almost, the hearts all but reached the throats, quoting a line of poetry about blood that all but dripped.",
            "bn": "অন্যরা কথাটাকে দেখেন উপমা হিসেবে। বাগাভী একে বলেন তামসীল, ভয়ের তীব্রতা বোঝাতে আনা এক তুলনা। ফাররা থেকে তিনি আনেন: ভীরু মানুষের ভয় যখন চরমে ওঠে, তার ফুসফুস ফুলে যায়, আর ফোলা ফুসফুস কলিজাকে গলার দিকে ঠেলে তোলে। কুরতুবী আরেকটি মত যোগ করেন। আরবদের রীতিতে এটা অতিশয়োক্তি, যেখানে 'প্রায়' শব্দটা না বলেও বোঝানো হয়: কলিজা প্রায় গলায় পৌঁছে গিয়েছিল। এর নজির হিসেবে তিনি এমন এক কবিতার চরণ আনেন, যেখানে রক্ত প্রায় ঝরে পড়ার কথা আছে।"
          },
          {
            "en": "Al-Qurtubi then gives his own preference: the most apparent meaning is the agitation and pounding of the heart, as though from the force of its beating it had reached the throat. He also relays from 'Ikrimah, through Hammad ibn Zayd and Ayyub, that it was the heart's fright that reached so far. Either way, the verse chose a bodily sign every human knows. It does not say that the believers felt uneasy. It says where the fear was felt.",
            "bn": "এরপর কুরতুবী নিজের পছন্দের মত জানান: সবচেয়ে স্পষ্ট অর্থ হলো কলিজার অস্থিরতা আর ধুকপুকানি। স্পন্দন এত জোরে যে মনে হয় তা গলা পর্যন্ত পৌঁছে গেছে। হাম্মাদ ইবন যায়দ ও আইয়ুবের সূত্রে ইকরিমা থেকেও তিনি আনেন, আসলে কলিজার ভীতিই অতদূর পৌঁছেছিল। যে অর্থই নেওয়া হোক, আয়াতটি বেছে নিয়েছে শরীরের এমন এক আলামত, যা প্রত্যেক মানুষ চেনে। আয়াত বলে না যে মু’মিনেরা একটু অস্বস্তিতে ছিলেন। বলে, ভয়টা ঠিক কোথায় টের পাওয়া যাচ্ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Thoughts in the Plural",
          "bn": "ধারণা, বহুবচনে"
        },
        "p": [
          {
            "en": "The verse ends wa-tazunnuna billahi al-zununa: and you were thinking thoughts about Allah. The commentators read the plural noun differently. At-Tabari takes them as false thoughts, such as the thought of some who were with the Messenger of Allah ﷺ in his camp that he would be overcome, and that the help Allah had promised would not come. The Muyassar and as-Sa'di gloss them as evil thoughts: that Allah would not help His religion, nor raise His word (the Muyassar) or complete it (as-Sa'di).",
            "bn": "আয়াত শেষ হয় এভাবে: ওয়া তাযুন্নূনা বিল্লাহিয যুনূনা, আর তোমরা আল্লাহ সম্পর্কে নানা ধারণা করছিলে। বিশেষ্যটি বহুবচন, আর এই বহুবচন তাফসীরকারেরা পড়েন ভিন্ন ভিন্নভাবে। তাবারীর কাছে এগুলো মিথ্যা ধারণা। যেমন, রাসূলুল্লাহ ﷺ-এর শিবিরে তাঁর সঙ্গে থাকা কারও কারও ধারণা হয়েছিল যে তিনি পরাজিত হবেন, আর আল্লাহ যে সাহায্যের ওয়াদা করেছেন তা আসবে না। মুয়াসসার ও সা’দী এগুলোকে বলেন মন্দ ধারণা: আল্লাহ তাঁর দ্বীনকে সাহায্য করবেন না। মুয়াসসারের ভাষায় তিনি তাঁর বাণীকে উঁচু করবেন না, সা’দীর ভাষায় তা পূর্ণ করবেন না।"
          },
          {
            "en": "Al-Hasan, whom at-Tabari, Ibn Kathir and al-Qurtubi all relay, reads the plural as a division in the camp: thoughts of different kinds. In at-Tabari's wording, the hypocrites thought that Muhammad and his Companions would be wiped out, and the believers were certain that what Allah had promised them was true, and that He would make it prevail over all religion, though the idolaters hate it. Al-Baghawi agrees: the thoughts differed, the hypocrites expecting the destruction of the Prophet ﷺ and his Companions, and the believers expecting help and victory.",
            "bn": "তাবারী, ইবন কাসীর ও কুরতুবী তিনজনই হাসানের একটি ব্যাখ্যা আনেন। তাঁর কাছে এই বহুবচন শিবিরের ভেতরের এক বিভাজন, নানা রকমের ধারণা। তাবারীর বর্ণনায় হাসানের কথা এমন: মুনাফিকরা ধরে নিয়েছিল মুহাম্মাদ ﷺ আর তাঁর সাহাবিরা নির্মূল হয়ে যাবেন। আর মু’মিনদের দৃঢ় বিশ্বাস ছিল, আল্লাহ তাঁদের যে ওয়াদা দিয়েছেন তা সত্য। তিনি এই দ্বীনকে সব দ্বীনের উপর বিজয়ী করবেন, মুশরিকরা যতই অপছন্দ করুক। বাগাভী একই কথা বলেন নিজের ভাষায়: ধারণাগুলো ছিল ভিন্ন ভিন্ন। মুনাফিকরা অপেক্ষা করছিল নবী ﷺ ও তাঁর সাহাবিদের ধ্বংসের, আর মু’মিনেরা অপেক্ষা করছিলেন সাহায্য ও বিজয়ের।"
          },
          {
            "en": "Al-Qurtubi records one more view, that the clause is addressed to the hypocrites alone, as though saying: you declared Muhammad and his Companions finished. The account of the siege that at-Tabari relays from Ibn Ishaq points the other way, saying that the Muslims themselves thought every kind of thought, and that hypocrisy surfaced among some of the hypocrites. Verse 33:11 then says that there the believers were tested and severely shaken, and 33:12 gives the hypocrites' own words, that the promise had been nothing but delusion. Both begin in the thoughts of this verse.",
            "bn": "কুরতুবী আরও একটি মত উল্লেখ করেন: এ অংশের সম্বোধন কেবল মুনাফিকদের প্রতি, যেন বলা হচ্ছে, তোমরা তো বলে বেড়িয়েছিলে মুহাম্মাদ আর তাঁর সাহাবিরা শেষ হয়ে গেছেন। কিন্তু তাবারী ইবন ইসহাক থেকে অবরোধের যে বিবরণ আনেন, তা ইশারা করে অন্য দিকে। সেখানে আছে, মুসলমানেরা নিজেরাই নানা রকম ধারণা করছিলেন, আর কিছু মুনাফিকের ভেতরের নিফাক বেরিয়ে এসেছিল। এরপর ৩৩:১১ আয়াত বলে, সেখানে মু’মিনদের পরীক্ষা করা হয়েছিল আর তাঁরা প্রবলভাবে প্রকম্পিত হয়েছিলেন। আর ৩৩:১২ আয়াত তুলে ধরে মুনাফিকদের নিজেদের কথা: ওয়াদাটা ধোঁকা ছাড়া কিছুই ছিল না। দুটোরই শুরু এ আয়াতের ধারণাগুলোতে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Alif at the Line's End",
          "bn": "শেষ শব্দের আলিফ"
        },
        "p": [
          {
            "en": "Al-zununa ends in an alif that is written in the copies of the mushaf, as are al-rasula and al-sabila near the surah's close (33:66 and 33:67). At-Tabari reports three practices. Most readers of Madinah and some of Kufah pronounced the alif both in pause and in joining, because every copy of the mushaf writes it. Some Kufans pronounced it only in pause, as Arab poets lengthen the end of a rhyme. And some readers of Basrah and Kufah dropped it in both cases.",
            "bn": "আয-যুনূনা শব্দের শেষে একটি আলিফ আছে, যা মুসহাফের কপিগুলোতে লেখা থাকে। সূরার শেষের দিকে আর-রাসূলা ও আস-সাবীলা শব্দেও তাই (৩৩:৬৬ ও ৩৩:৬৭)। তাবারী তিনটি চর্চার কথা জানান। মদীনার অধিকাংশ কারী আর কূফার কয়েকজন থামার সময়ও আলিফটি উচ্চারণ করতেন, মিলিয়ে পড়ার সময়ও, কারণ মুসলমানদের সব কপিতেই তা লেখা। কূফার কেউ কেউ শুধু থামার সময় উচ্চারণ করতেন, যেভাবে আরব কবিরা ছন্দের শেষ ধ্বনি টেনে লম্বা করেন। আর বসরা ও কূফার কিছু কারী দুই অবস্থাতেই তা বাদ দিতেন।"
          },
          {
            "en": "At-Tabari prefers dropping the alif in both cases, as the familiar speech of the Arabs and the well-known reading in Kufah and Basrah, and ranks keeping it in both second. Al-Qurtubi lists the readers more fully, and notes that Abu 'Ubayd chose to keep the alif while advising the reciter to pause on these words rather than run past them. He also quotes Ibn al-Anbari: whoever reads them without the alif has not gone against the mushaf. The disagreement is over which reading to prefer.",
            "bn": "তাবারীর পছন্দ দুই অবস্থাতেই আলিফ বাদ দেওয়া। এটাই আরবদের পরিচিত ভাষা, আর কূফা ও বসরায় এ কিরাআতই প্রসিদ্ধ। দ্বিতীয় স্থানে তিনি রাখেন দুই অবস্থাতেই আলিফ রাখার কিরাআত। কুরতুবী কারীদের তালিকা আরও বিস্তারিত দেন। তিনি জানান, আবু উবাইদ আলিফ রাখার মত বেছে নিয়েছিলেন, তবে পরামর্শ দিয়েছিলেন, কারী যেন এ শব্দগুলোতে থামেন, না থেমে পরের অংশে চলে না যান। ইবনুল আনবারীর কথাও তিনি উদ্ধৃত করেন: আলিফ ছাড়া যে পড়েছে, সে মুসহাফের বিরোধিতা করেনি। মতভেদটা তাই কোন কিরাআত বেশি পছন্দনীয়, তা নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear Recorded, Not Faulted",
          "bn": "ভয় লেখা হলো, দোষ নয়"
        },
        "p": [
          {
            "en": "The verse sets the swerving eyes and the hearts in the throats inside a passage that began, in 33:9, with remember the favour of Allah upon you, and as-Sa'di reads the account as a reminder of blessing that calls for thanks. The fear is not listed as a charge; it is the measure of the rescue. What the commentators weigh is the thought. At-Tabari calls the bad thoughts false, and al-Hasan places the expectation of ruin with the hypocrites.",
            "bn": "বাঁকা চোখ আর কণ্ঠাগত প্রাণের ছবি সে রাখে এমন এক অংশের ভেতরে, যা ৩৩:৯ আয়াতে শুরু হয়েছিল এই আদেশ দিয়ে: তোমাদের প্রতি আল্লাহর অনুগ্রহ স্মরণ কর। সা’দীও বিবরণটা পড়েন নিয়ামতের স্মরণ হিসেবে, যার দাবি শুকরিয়া। ভয়কে এখানে অভিযোগের তালিকায় তোলা হয়নি। ভয় বরং মাপকাঠি, উদ্ধার কত বড় ছিল তা বোঝার। তাফসীরকারেরা হিসাব করেন ধারণার। তাবারী মন্দ ধারণাগুলোকে বলেন মিথ্যা, আর হাসান ধ্বংসের প্রত্যাশাটা রাখেন মুনাফিকদের ঘরে।"
          },
          {
            "en": "This must be said firmly. The verse describes one siege of Madinah. The tribes and leaders named in the reports, on whichever side of the map a commentator puts them, belong to that history. The verse licenses nothing against any living person, tribe, faith community or nation, gives no warrant to read any present-day war through it, and invites no one to cast today's opponents as the armies above and below. Nor may any reader use it to decide whose fear today is faith and whose is hypocrisy.",
            "bn": "কথাটা দৃঢ়ভাবে বলা দরকার। আয়াতটি মদীনার একটি অবরোধের বর্ণনা দেয়। বর্ণনাগুলোতে যেসব গোত্র ও নেতার নাম এসেছে, কোনো তাফসীরকার তাদের নকশার যে দিকেই বসান, তারা সেই ইতিহাসের অংশ। কোনো জীবিত মানুষ, গোত্র, ধর্মীয় সম্প্রদায় বা জাতির বিরুদ্ধে আয়াতটি কিছুরই অনুমতি দেয় না। আজকের কোনো যুদ্ধকে এর আলোয় পড়ার কোনো ভিত্তিও দেয় না। আজকের প্রতিপক্ষকে উপর আর নিচ থেকে আসা সেই বাহিনী বানিয়ে দেওয়ার দাওয়াতও এতে নেই। আর আজ কার ভয় ঈমান, কার ভয় নিফাক, সেটা ঠিক করার কাজেও কোনো পাঠক একে ব্যবহার করতে পারেন না।"
          },
          {
            "en": "So the mirror turns inward. Danger from two sides, the eye that will not settle, the heart that seems to climb into the throat: the verse treats these as human, and the believers of that day felt them. What it presses on is the last clause. When pressure closes in, which thoughts about Allah do I let my fear write? Al-Hasan's division is the test. The same siege produced, in one camp, the expectation of ruin and the certainty of His promise. The siege is rarely mine to choose. The thought is.",
            "bn": "তাই আয়নাটা ঘুরে আসে নিজের দিকে। দুই দিক থেকে বিপদ, যে চোখ স্থির হতে চায় না, যে কলিজা যেন গলায় উঠে আসে: আয়াতটি এগুলোকে মানুষের স্বাভাবিক অবস্থা হিসেবেই দেখে, আর সেদিনের মু’মিনেরাও তা অনুভব করেছিলেন। আয়াতের চাপটা পড়ে শেষ অংশে। চাপ যখন ঘিরে ধরে, আল্লাহ সম্পর্কে কোন ধারণাগুলো আমি আমার ভয়কে লিখতে দিই? হাসানের ভাগ করাটাই পরীক্ষা। একই অবরোধ, একই শিবির, অথচ সেখান থেকে জন্ম নিয়েছিল ধ্বংসের প্রত্যাশা, আবার তাঁর ওয়াদার উপর দৃঢ় বিশ্বাসও। অবরোধ বেছে নেওয়া সাধারণত আমার হাতে থাকে না। ধারণা বেছে নেওয়াটা থাকে।"
          }
        ]
      }
    ]
  },
  "33:11": {
    "sections": [
      {
        "h": {
          "en": "A There Set Far Back",
          "bn": "দূরের এক ‘সেখানে’"
        },
        "p": [
          {
            "en": "Hunalika ubtuliya-l-mu'minun: there the believers were tested. Al-Qurtubi begins with the pointing word. Arabic, he says, has huna for what is near, hunaka for what lies in between, and hunalika for what is far. The word points to a place, but he adds that it can also point to a time, and so he reads it here: at that, the believers were tested. At-Tabari and al-Baghawi gloss it the same way. The pointer gathers up everything 33:10 has just described and sets it at a distance. The reflection on 3:38 meets the same word.",
            "bn": "হুনালিকাবতুলিয়াল মু’মিনূন: সেখানে মু’মিনদের পরীক্ষা করা হয়েছিল। কুরতুবী শুরু করেন ইশারার শব্দটি দিয়ে। তিনি বলেন, আরবিতে কাছের জন্য আছে হুনা, মাঝামাঝির জন্য হুনাকা, আর দূরের জন্য হুনালিকা। শব্দটি জায়গা দেখায়, তবে সময়ের দিকেও ইশারা করতে পারে। এখানে তিনি সেভাবেই পড়েন: ঠিক সেই সময়ে মু’মিনদের পরীক্ষা হলো। তাবারী ও বাগাভীও একই অর্থ করেন। ৩৩:১০ আয়াতে যা কিছু বলা হলো, এই এক শব্দ তার সবটা গুটিয়ে নিয়ে দূরে রেখে দেখায়। ৩:৩৮ আয়াতের আলোচনাতেও এ শব্দটি এসেছে।"
          },
          {
            "en": "Where does a reciter pause? Al-Qurtubi allows two answers. If hunalika is governed by were tested, it belongs with what follows and there is no pause on it: there the believers were tested. If it is governed by the closing words of 33:10, and you were thinking thoughts about Allah, then the pause falls on hunalika: you were thinking those thoughts there. He calls both possible and prefers neither. Either way it is one siege.",
            "bn": "পড়তে গিয়ে থামতে হবে কোথায়? কুরতুবী দুটি উত্তরেরই সুযোগ রাখেন। হুনালিকা যদি ‘পরীক্ষা করা হয়েছিল’ কথাটির সঙ্গে যুক্ত হয়, তবে তা পরের অংশের শব্দ, তার উপর থামা চলে না: সেখানে মু’মিনদের পরীক্ষা করা হয়েছিল। আর যদি যুক্ত হয় ৩৩:১০ আয়াতের শেষ কথার সঙ্গে, ‘তোমরা আল্লাহ সম্পর্কে নানা ধারণা করছিলে’, তবে থামতে হবে হুনালিকার উপর: সেখানেই তোমরা ওই ধারণাগুলো করছিলে। তিনি দুটোকেই সম্ভব বলেন, কোনোটিকে এগিয়ে রাখেন না। যেভাবেই পড়ুন, অবরোধ একটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Test Brought Out",
          "bn": "পরীক্ষায় যা বেরিয়ে এল"
        },
        "p": [
          {
            "en": "At-Tabari explains the first clause in three steps: at that, the faith of the believers was tested, the people were sifted, and the believer was known from the hypocrite. He supports this with Mujahid, whose whole comment is one word, muhhisu, they were sifted. The Muyassar follows him closely. In this reading, what the siege examined was faith. Sifting has its own discussion in the reflection on 3:154, where the same idea is spoken of Uhud.",
            "bn": "প্রথম অংশটি তাবারী তিনটি ধাপে খুলে বলেন। সেই সময়ে মু’মিনদের ঈমানের পরীক্ষা হলো, লোকদের ছেঁকে নেওয়া হলো, আর কে মু’মিন কে মুনাফিক তা চেনা গেল। এর পক্ষে তিনি মুজাহিদের কথা আনেন। মুজাহিদের গোটা মন্তব্য একটিমাত্র শব্দ, মুহ্‌হিসূ: তাদের ছেঁকে নেওয়া হয়েছিল। মুয়াসসারও প্রায় একই কথা বলে। এ পাঠে অবরোধ যা যাচাই করেছিল তা ঈমান। ছেঁকে নেওয়ার আলোচনা আছে ৩:১৫৪ আয়াতের লেখায়, সেখানে কথাটা এসেছে উহুদ প্রসঙ্গে।"
          },
          {
            "en": "The commentators state the purpose in two ways. Al-Qurtubi and al-Baghawi share one clause: so that the sincere might be made clear from the hypocrite. As-Sa'di keeps his eye on the believers alone: so that their faith might become clear and their certainty increase. The Muyassar has both, the sorting first and the growth after it. The difference is one of emphasis, yet it changes how a trial looks from inside. In the first account it tells people apart. In the second it does something for the one being tested, who comes out with more than he brought in.",
            "bn": "উদ্দেশ্যটা তাফসীরকারেরা বলেন দুই ভাবে। কুরতুবী ও বাগাভীর কথা একই: যাতে মুনাফিক থেকে খাঁটি মানুষটি স্পষ্ট হয়ে যায়। সা’দীর নজর কেবল মু’মিনদের দিকে: যাতে তাঁদের ঈমান প্রকাশ পায় আর ইয়াকীন বাড়ে। মুয়াসসারে দুটোই আছে, আগে আলাদা করা, তারপর বেড়ে ওঠা। পার্থক্যটা জোর কোথায় পড়ছে তার। তবু এতে ভেতর থেকে পরীক্ষার চেহারা বদলে যায়। প্রথম ব্যাখ্যায় পরীক্ষা মানুষকে আলাদা করে চেনায়। দ্বিতীয় ব্যাখ্যায় পরীক্ষা তাঁকেই কিছু দেয় যিনি পরীক্ষায় পড়েছেন। যা নিয়ে তিনি ঢুকেছিলেন, বেরিয়ে আসেন তার চেয়ে বেশি নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Siege, Hunger and Worry",
          "bn": "অবরোধ, ক্ষুধা আর দুশ্চিন্তা"
        },
        "p": [
          {
            "en": "The verse does not say what the trial was made of. The commentators fill that in, and their lists differ. Al-Baghawi names two things, the siege and the fighting. Al-Qurtubi names five: fear, fighting, hunger, siege and meeting the enemy in combat. As-Sa'di names three, fear, worry and hunger, and the Muyassar two, fear and worry. They attach them to different words as well. Al-Baghawi and al-Qurtubi are explaining were tested; as-Sa'di and the Muyassar are explaining were shaken.",
            "bn": "পরীক্ষাটা কী দিয়ে তৈরি ছিল, আয়াত তা বলে না। সেই জায়গাটা পূরণ করেন তাফসীরকারেরা, আর তাঁদের তালিকা এক নয়। বাগাভী বলেন দুটি জিনিস, অবরোধ আর লড়াই। কুরতুবী বলেন পাঁচটি: ভয়, লড়াই, ক্ষুধা, অবরোধ আর শত্রুর মুখোমুখি মোকাবিলা। সা’দীর তালিকায় তিনটি, ভয়, দুশ্চিন্তা ও ক্ষুধা। মুয়াসসারে দুটি, ভয় ও দুশ্চিন্তা। কোন শব্দের ব্যাখ্যায় এগুলো আসছে, তা-ও আলাদা। বাগাভী ও কুরতুবী বোঝাচ্ছেন ‘পরীক্ষা করা হয়েছিল’, আর সা’দী ও মুয়াসসার বোঝাচ্ছেন ‘প্রকম্পিত করা হয়েছিল’।"
          },
          {
            "en": "Ma'arif al-Qur'an, which treats this verse together with 33:10, adds the season: the time was hard winter, and the Muslims were very ill-equipped. It calls this battle the severest the Prophet ﷺ and his Companions faced when set beside the others. It lists three phrases in which the Qur'an conveys that severity: the eyes that were distracted, the hearts that reached the throats, and this one, they were shaken. The first two belong to the reflection on 33:10. The third alone names no single part of the body. It speaks of the whole person.",
            "bn": "মাআরিফুল কুরআন এ আয়াতকে ৩৩:১০ আয়াতের সঙ্গে মিলিয়ে আলোচনা করে, আর জানায় ঋতুর কথা। তখন কঠিন শীত। মুসলমানদের হাতিয়ার-সরঞ্জামও খুব কম। মাআরিফ বলে, অন্য যুদ্ধগুলোর পাশে রাখলে নবী ﷺ ও তাঁর সাহাবীদের জন্য এটাই ছিল সবচেয়ে কঠিন। সেই কঠিনতা কুরআন যেসব কথায় ফুটিয়ে তোলে, মাআরিফ তার তিনটি তুলে ধরে: চোখ বিভ্রান্ত হওয়া, প্রাণ কণ্ঠে পৌঁছে যাওয়া, আর এই আয়াতের প্রকম্পিত হওয়া। প্রথম দুটির আলোচনা আছে ৩৩:১০ আয়াতের লেখায়। কেবল তৃতীয়টিতেই শরীরের কোনো একটি অঙ্গের নাম নেই। কথাটা গোটা মানুষকে নিয়ে।"
          },
          {
            "en": "Ibn Kathir has one detail the other lists leave out. The Muslims were besieged, in the utmost strain and hardship, and the Messenger of Allah ﷺ was in their midst. It was not his absence that exposed them to the test. They were beside him, where they ought to have been, and the test reached them there. Being near him did not spare them the siege. It meant that he was inside it with them.",
            "bn": "ইবন কাসীর এমন একটি কথা বলেন, যা অন্যদের তালিকায় নেই। মুসলমানেরা অবরুদ্ধ, কষ্ট আর সংকট চরমে, আর আল্লাহর রসূল ﷺ তাঁদেরই মাঝখানে। এই মু’মিনেরা নবীকে ছাড়া একা পড়ে গিয়েছিলেন বলে পরীক্ষায় পড়েননি। তাঁরা ছিলেন তাঁর পাশেই, যেখানে তাঁদের থাকার কথা। পরীক্ষা এল সেখানেই। তাঁর কাছে থাকা মানে অবরোধ থেকে রেহাই পাওয়া ছিল না। মানে ছিল এই যে, অবরোধের ভেতরে তিনিও তাঁদের সঙ্গে আছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "One Very Cold Morning",
          "bn": "কনকনে শীতের এক সকাল"
        },
        "p": [
          {
            "en": "A general narration, not tied to this verse, shows the trench. Al-Bukhari (2834) records from Anas: \"Allah's Messenger (ﷺ) went towards the Khandaq (i.e. Trench) and saw the Emigrants and the Ansar digging in a very cold morning as they did not have slaves to do that for them. When he noticed their fatigue and hunger he said, 'O Allah! The real life is that of the Here-after, (so please) forgive the Ansar and the Emigrants.' In its reply the Emigrants and the Ansar said, 'We are those who have given a pledge of allegiance to Muhammad that we will carry on Jihad as long as we live.'\"",
            "bn": "একটি সাধারণ বর্ণনায় সেই পরিখার দেখা মেলে, যদিও তা এ আয়াতের সঙ্গে যুক্ত নয়। বুখারী (২৮৩৪) আনাস (রাঃ) থেকে বর্ণনা করেন: “আল্লাহর রসূল ﷺ খন্দকের (অর্থাৎ পরিখার) দিকে গেলেন। দেখলেন, খুব ঠান্ডা এক সকালে মুহাজির ও আনসাররা মাটি খুঁড়ছেন, কারণ তাঁদের হয়ে এ কাজ করে দেওয়ার মতো কোনো দাস তাঁদের ছিল না। তাঁদের ক্লান্তি ও ক্ষুধা দেখে তিনি বললেন, ‘হে আল্লাহ! আখিরাতের জীবনই আসল জীবন, তাই আনসার ও মুহাজিরদের মাফ করে দিন।’ জবাবে মুহাজির ও আনসাররা বললেন, ‘আমরা তো তারাই, যারা মুহাম্মাদের হাতে বাইআত করেছি যে যতদিন বাঁচব জিহাদ করে যাব।’”"
          },
          {
            "en": "None of the commentaries read here attaches a sound hadith to this verse. Yet the hunger that al-Qurtubi and as-Sa'di list is in this report, and so is the cold that Ma'arif al-Qur'an mentions. So is what was done about them: he saw how tired and hungry they were and prayed for them, and they answered with their pledge. The report belongs to the digging, before the siege closed in, and says nothing of anyone being shaken. These are the people the verse calls believers, already cold and hungry, with the hardest days still ahead.",
            "bn": "এখানে পড়া তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। তবু কুরতুবী ও সা’দী যে ক্ষুধার কথা বলেন, এ বর্ণনায় তা আছে। মাআরিফুল কুরআন যে শীতের কথা বলে, আছে তা-ও। আর আছে সেই কষ্টের মুখে কী করা হলো তার কথা। তাঁরা কত ক্লান্ত আর ক্ষুধার্ত, নবী ﷺ তা দেখে তাঁদের জন্য দোয়া করলেন। তাঁরা জবাব দিলেন নিজেদের বাইআতের কথা বলে। বর্ণনাটি মাটি খোঁড়ার সময়ের, অবরোধ তখনো চেপে বসেনি। কারও কেঁপে ওঠার কথাও এতে নেই। এঁরাই সেই মানুষ, আয়াত যাঁদের মু’মিন বলে ডাকে। তখনই তাঁরা শীতে আর ক্ষুধায় কাতর, অথচ সবচেয়ে কঠিন দিনগুলো সামনে পড়ে আছে।"
          },
          {
            "en": "A second general narration comes closer to the shaking itself. Al-Bara' ibn 'Azib saw the Prophet ﷺ carrying earth on the day of the trench, and heard him ask Allah to send down calm and to make their feet firm when they met the enemy. The reflection on 7:89 gives al-Bukhari's wording (6620). He asked for firm feet as something Allah gives, while carrying the earth himself. The shaking came all the same, and 33:25 tells how the siege ended.",
            "bn": "দ্বিতীয় একটি সাধারণ বর্ণনা কেঁপে ওঠার প্রসঙ্গের আরও কাছে আসে। বারা ইবন আযিব (রাঃ) খন্দকের দিন নবী ﷺ-কে মাটি বইতে দেখেছেন। শুনেছেন, তিনি আল্লাহর কাছে চাইছেন প্রশান্তি নাযিল হোক, আর শত্রুর মুখোমুখি হলে তাঁদের পা যেন অবিচল থাকে। বুখারীর শব্দগুলো (৬৬২০) দেওয়া আছে ৭:৮৯ আয়াতের লেখায়। অবিচল পা তিনি চেয়েছেন আল্লাহর দান হিসেবে, আর তখন মাটি বইছেন নিজেই। তারপরও কাঁপুনি এসেছিল। অবরোধ কীভাবে শেষ হলো, তা বলে ৩৩:২৫ আয়াত।"
          }
        ]
      },
      {
        "h": {
          "en": "Shaken in Which Sense?",
          "bn": "কোন অর্থে কেঁপে ওঠা?"
        },
        "p": [
          {
            "en": "Wa-zulzilu zilzalan shadida: and they were shaken with a severe shaking. No commentator read here says that the ground moved, so what did? At-Tabari answers that they were moved hard by the trial, and adds that they were tried and put to the test; for him the second clause speaks of the same trial as the first. Al-Baghawi says only that they were moved with a severe movement. Ibn Sallam, whom al-Qurtubi quotes, names the cause: they were moved severely by fear.",
            "bn": "ওয়া যুলযিলূ যিলযালান শাদীদা: আর তাদের প্রচণ্ড কাঁপুনিতে কাঁপিয়ে দেওয়া হয়েছিল। মাটি নড়েছিল, এমন কথা এখানে পড়া কোনো তাফসীরে নেই। তাহলে নড়ল কী? তাবারীর উত্তর, ফিতনা তাঁদের প্রবলভাবে নাড়া দিয়েছিল। সঙ্গে যোগ করেন, তাঁদের পরীক্ষা করা হয়েছিল, ফিতনায় ফেলা হয়েছিল। অর্থাৎ তাঁর কাছে দ্বিতীয় অংশটিও প্রথম অংশের সেই একই পরীক্ষার কথা। বাগাভী শুধু বলেন, তাঁদের প্রচণ্ডভাবে নাড়ানো হয়েছিল। কুরতুবী ইবন সাল্লামের কথা আনেন, তিনি কারণটাও বলেন: ভয় তাঁদের প্রবলভাবে নাড়িয়ে দিয়েছিল।"
          },
          {
            "en": "Al-Qurtubi then relays two readings that go another way. Ad-Dahhak takes the shaking as a matter of place: they were driven from their positions until they had nothing left but the site of the trench. Al-Qurtubi also mentions, with only it is said and no name, a view that they were unsettled from the state they had been in, some in themselves and some in their religion. He does not choose among the readings.",
            "bn": "এরপর কুরতুবী আরও দুটি ব্যাখ্যা আনেন, যেগুলোর পথ আলাদা। দাহহাকের কাছে কাঁপুনিটা জায়গার ব্যাপার। তাঁদের নিজেদের অবস্থান থেকে সরিয়ে দেওয়া হয়েছিল, শেষে পরিখার জায়গাটুকু ছাড়া তাঁদের আর কিছু রইল না। কুরতুবী আরও একটি মত উল্লেখ করেন, শুধু ‘বলা হয়’ বলে, কারও নাম না দিয়ে: তাঁরা আগে যে অবস্থায় ছিলেন তা টলে গিয়েছিল, কারও নিজের ভেতরে, কারও দ্বীনের দিকে। ব্যাখ্যাগুলোর মধ্যে কোনোটিকে তিনি বেছে নেন না।"
          },
          {
            "en": "The two named readings can stand side by side. Ad-Dahhak's shaking could be seen from outside, as men losing ground. Ibn Sallam's was felt within, as fear. The verse does not say which it means, but it does say who was shaken. They are the believers of its first clause, and the second clause gives them no other name. What 33:22 reports of the believers in this same siege is an increase in faith and submission. The reflection on 33:10 shows how the passage records their fear without faulting it.",
            "bn": "নাম জানা দুটি ব্যাখ্যা পাশাপাশি থাকতে পারে। দাহহাকের কাঁপুনি বাইরে থেকে দেখা যায়, মানুষ পায়ের নিচের জায়গা হারাচ্ছে। ইবন সাল্লামের কাঁপুনি টের পাওয়া যায় ভেতরে, ভয় হয়ে। আয়াত কোনটি বোঝাচ্ছে তা বলে না, তবে কারা কেঁপেছিলেন তা বলে। তাঁরা প্রথম অংশের সেই মু’মিনেরাই, দ্বিতীয় অংশ তাঁদের আর কোনো নাম দেয় না। এই একই অবরোধে মু’মিনদের সম্পর্কে ৩৩:২২ আয়াত জানায়, তাঁদের ঈমান ও আত্মসমর্পণ বেড়েছিল। এই আয়াতগুলো কীভাবে দোষ না দিয়ে তাঁদের ভয়ের কথা লিখে রাখে, তা আছে ৩৩:১০ আয়াতের লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Word Said Twice",
          "bn": "একই শব্দ দুবার"
        },
        "p": [
          {
            "en": "The clause says its word twice, first as a verb and then as the noun that belongs to it: zulzilu, zilzalan. Then it adds shadidan, severe. When the commentators explain it, they keep the doubling. At-Tabari writes hurriku bi-l-fitnati tahrikan shadidan, moved by the trial with a severe moving, and al-Qurtubi and al-Baghawi double the same root in their own glosses. The same verb and the same noun open 99:1, where it is the earth that is shaken. The reflection on 22:1 follows the root itself.",
            "bn": "এ অংশে শব্দটি আসে দুবার। একবার ক্রিয়া হয়ে, আরেকবার সেই ক্রিয়ারই বিশেষ্য হয়ে: যুলযিলূ, যিলযালান। তার সঙ্গে জোড়ে শাদীদান, প্রচণ্ড। ব্যাখ্যা করতে গিয়ে তাফসীরকারেরাও এই জোড়াটা ধরে রাখেন। তাবারী লেখেন হুর্‌রিকূ বিল-ফিতনাতি তাহরীকান শাদীদান, ফিতনায় ফেলে প্রচণ্ড নাড়ায় নাড়ানো হলো। কুরতুবী ও বাগাভীও নিজেদের ব্যাখ্যায় সেই একই মূল দুবার আনেন। ৯৯:১ আয়াত শুরু হয় এই একই ক্রিয়া আর একই বিশেষ্য দিয়ে, সেখানে কাঁপে পৃথিবী। শব্দের মূল নিয়ে আলোচনা আছে ২২:১ আয়াতের লেখায়।"
          },
          {
            "en": "The verb is used of people in 2:214 too. That verse asks the believers whether they thought they would enter the Garden while nothing had yet come to them like what came to those before. Hardship touched those people, and they were shaken, until the messenger and those who believed with him said: when is the help of Allah? The answer comes at once: His help is near. The reflection on 33:21 reports the view of Ibn 'Abbas and Qatadah that this was the promise the believers recognised in 33:22. On that view, the shaking was itself among the things they had been told to expect.",
            "bn": "মানুষের জন্য এই ক্রিয়াটি এসেছে ২:২১৪ আয়াতেও। সে আয়াত মু’মিনদের জিজ্ঞেস করে, তোমরা কি ভেবেছ জান্নাতে ঢুকে যাবে, অথচ আগের লোকদের উপর যেমন এসেছিল তেমন কিছু এখনো তোমাদের উপর আসেনি? সেই লোকদের কষ্ট ছুঁয়েছিল, তাদের কাঁপিয়ে দেওয়া হয়েছিল। শেষে রসূল ও তাঁর সঙ্গের মু’মিনেরা বলে উঠেছিলেন, আল্লাহর সাহায্য কখন? জবাব আসে সঙ্গে সঙ্গেই: তাঁর সাহায্য কাছেই। ৩৩:২১ আয়াতের লেখায় ইবন আব্বাস (রাঃ) ও কাতাদার মত দেওয়া আছে, ৩৩:২২ আয়াতে মু’মিনেরা এই ওয়াদাই চিনতে পেরেছিলেন। সেই মতে কেঁপে ওঠাটাও ছিল এমন এক বিষয়, যার কথা তাঁদের আগেই জানানো হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Certainty Before the Eye",
          "bn": "ইয়াকীন যখন চোখের দেখা"
        },
        "p": [
          {
            "en": "As-Sa'di does not stop at the shaking. What appeared, he says, and praise belongs to Allah, was a faith and a strength of certainty in which they surpassed the first and the last. When the distress tightened and the hardships mounted, their faith became 'ayn al-yaqin, certainty as of a thing seen with the eye. For this he quotes 33:22: when the believers saw the confederates they said, this is what Allah and His Messenger promised us, and Allah and His Messenger spoke the truth, and it only increased them in faith and submission.",
            "bn": "সা’দী কাঁপুনিতে এসে থেমে যান না। তিনি বলেন, প্রকাশ পেল এমন ঈমান আর এমন দৃঢ় ইয়াকীন, যাতে তাঁরা আগের ও পরের সবাইকে ছাড়িয়ে গেলেন। কথার মাঝখানেই তিনি বলে নেন, প্রশংসা আল্লাহরই। সংকট যখন চেপে বসল, বিপদ যখন একের পর এক বাড়তে লাগল, তাঁদের ঈমান হয়ে গেল আইনুল ইয়াকীন, চোখে দেখা জিনিসের মতো নিশ্চয়তা। এর জন্য তিনি তুলে আনেন ৩৩:২২ আয়াত। মু’মিনেরা সম্মিলিত বাহিনী দেখে বললেন, এ তো তা-ই, যার ওয়াদা আল্লাহ ও তাঁর রসূল আমাদের দিয়েছিলেন, আর আল্লাহ ও তাঁর রসূল সত্য বলেছেন। এতে তাঁদের ঈমান আর আত্মসমর্পণই কেবল বাড়ল।"
          },
          {
            "en": "He writes this under the verse of the shaking itself. It is easy to suppose that certainty is what remains once the trembling has stopped. As-Sa'di puts the two in the same hour: it was when the distress tightened that faith became like sight. The army outside the trench was a cause of terror, and it was also the promised thing arriving. A person could be shaken by the first and sure of the second. The passage lets both stand, 33:11 and 33:22, and says believers of each.",
            "bn": "কথাটা তিনি লেখেন কাঁপুনির আয়াতের নিচেই। আমরা সহজেই ভেবে নিই, কাঁপুনি থামলে তবেই ইয়াকীন আসে। সা’দী দুটোকে রাখেন একই মুহূর্তে। সংকট যখন চেপে বসল, ঈমান তখনই চোখে দেখার মতো হয়ে উঠল। পরিখার ওপারের বাহিনী ছিল আতঙ্কের কারণ, আবার সেটাই ছিল ওয়াদার জিনিস সামনে এসে দাঁড়ানো। প্রথমটায় কেঁপে উঠেও দ্বিতীয়টায় নিশ্চিত থাকা যায়। ৩৩:১১ আর ৩৩:২২, সূরা দুটোকেই থাকতে দেয়, আর দুই জায়গাতেই তাঁদের ডাকে মু’মিন বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Ours to Sift",
          "bn": "ছেঁকে দেখা আমাদের কাজ নয়"
        },
        "p": [
          {
            "en": "The next verse shows what else came to the surface. Ibn Kathir joins the verses: in that state hypocrisy appeared, and those with a disease in their hearts spoke what was in themselves. As-Sa'di borrows this verse's own opening word: and there, hunalika, the hypocrisy of the hypocrites became plain, and what they had been hiding showed. The words spoken in 33:12 and the believers' words in 33:22 are about one promise, and the reflection on 33:21 sets them side by side.",
            "bn": "আর কী ভেসে উঠল, তা দেখায় পরের আয়াত। ইবন কাসীর দুটোকে জুড়ে দেন: সেই অবস্থায় নিফাক প্রকাশ পেল, আর যাদের অন্তরে রোগ ছিল তারা মনের কথা মুখে আনল। সা’দী ধার নেন এ আয়াতেরই প্রথম শব্দটি: আর সেখানে, হুনালিকা, মুনাফিকদের নিফাক স্পষ্ট হয়ে গেল, যা তারা লুকিয়ে রাখত তা বেরিয়ে পড়ল। ৩৩:১২ আয়াতের কথা আর ৩৩:২২ আয়াতে মু’মিনদের কথা একই ওয়াদা নিয়ে, আর ৩৩:২১ আয়াতের লেখায় দুটো পাশাপাশি রাখা আছে।"
          },
          {
            "en": "This needs saying plainly. The verse describes one siege of Madinah, and what the sifting showed was disclosed by Allah in revelation. It licenses nothing against any living person or community. It gives no one the right to call another person a hypocrite, to devise tests of other people's faith, or to treat someone's panic, silence or tears in a crisis as proof of what the heart holds. If anything it warns against that, since the people it shows severely shaken are the ones it names believers.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি মদীনার একটি অবরোধের বর্ণনা, আর ছেঁকে নেওয়ার পর কী দেখা গেল তা আল্লাহ নিজে ওহীতে জানিয়েছেন। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। কাউকে মুনাফিক বলার অধিকার দেয় না, অন্যের ঈমান মাপার পরীক্ষা বানানোর অধিকারও না। বিপদের সময় কারও আতঙ্ক, চুপ করে থাকা বা চোখের পানিকে তার অন্তরের প্রমাণ ধরে নেওয়ারও সুযোগ নেই। আয়াতটি বরং এ কাজে সাবধান করে। যাঁদের সে প্রচণ্ডভাবে কেঁপে উঠতে দেখায়, মু’মিন নামটা সে তাঁদেরই দেয়।"
          },
          {
            "en": "What remains is for oneself. The commentators give the hardships of this verse ordinary names: fear, hunger, worry, being hemmed in. Most lives meet some of them with no army at the gate. The verse does not ask me to pretend I was steady. It lets me look back and say: I was tested there, and I was shaken hard. Then as-Sa'di's two purposes can be turned into questions. What did that hour show about my faith? And did my certainty grow in it, or was I only glad when it was over?",
            "bn": "বাকিটা নিজের জন্য। এ আয়াতের কষ্টগুলোর যেসব নাম তাফসীরকারেরা দেন, সেগুলো খুব চেনা: ভয়, ক্ষুধা, দুশ্চিন্তা, চারদিক থেকে আটকে পড়া। দরজায় কোনো বাহিনী না থাকলেও বেশির ভাগ জীবনে এর কোনো না কোনোটা আসে। আমি অটল ছিলাম, এমন ভান করতে আয়াতটি আমাকে বলে না। পেছন ফিরে বলতে দেয়: সেখানে আমার পরীক্ষা হয়েছিল, আর আমি ভীষণ কেঁপে উঠেছিলাম। এরপর সা’দীর বলা দুই উদ্দেশ্য হয়ে যায় দুটি প্রশ্ন। সেই সময়টা আমার ঈমান সম্পর্কে কী দেখাল? আর তাতে কি আমার ইয়াকীন বেড়েছিল, নাকি শেষ হয়েছে দেখে আমি শুধু হাঁফ ছেড়ে বেঁচেছি?"
          }
        ]
      }
    ]
  },
  "33:13": {
    "sections": [
      {
        "h": {
          "en": "Two Parties in the Ranks",
          "bn": "কাতারের ভেতরে দুই দল"
        },
        "p": [
          {
            "en": "The verse stands inside the account of the Trench. Verse 33:10 has already told of the enemy coming from above and below, of eyes swerving and hearts reaching the throats, and 33:11 says that there the believers themselves were tested and shaken with a severe shaking. Verse 33:12 then gives the hypocrites' charge that Allah and His Messenger had promised nothing but delusion. Verse 33:13 turns from that charge to two further groups, one that spoke and one that asked.",
            "bn": "আয়াতটি খন্দকের ঘটনার বর্ণনার মাঝখানে। ৩৩:১০ আয়াত আগেই বলে দিয়েছে, শত্রু এসেছিল উপর থেকে আর নিচ থেকে, চোখ বিস্ফারিত হয়েছিল, প্রাণ উঠে এসেছিল কণ্ঠে। ৩৩:১১ আয়াত জানায়, সেখানে মু'মিনরা নিজেরাই পরীক্ষায় পড়েছিলেন, তাঁদের ভীষণভাবে কাঁপিয়ে দেওয়া হয়েছিল। এরপর ৩৩:১২ আয়াতে মুনাফিকদের অভিযোগ: আল্লাহ ও তাঁর রাসূল ধোঁকা ছাড়া কিছুই দেননি। ৩৩:১৩ আয়াত সেই অভিযোগ থেকে চোখ ফেরায় আরও দুটি দলের দিকে। একটি দল মুখে ঘোষণা দিয়েছিল, অন্যটি অনুমতি চেয়েছিল।"
          },
          {
            "en": "Ma'arif al-Qur'an describes both as hypocrites who were practically part of the effort alongside the Muslims, though only outwardly. One group left without any permission, calling on others to go back; the other asked the Prophet ﷺ for leave on the basis of false excuses, and the Qur'an exposed those excuses as lies. The Muyassar reads it the same way: one party of the hypocrites called to the believers of Madinah, and another party sought permission to return to their homes.",
            "bn": "মাআরিফুল কুরআনের ভাষায় দুই দলই মুনাফিক। তারা বাহ্যত মুসলমানদের সঙ্গে প্রচেষ্টায় শামিল ছিল, তবে শুধু বাইরে থেকে। এক দল কোনো অনুমতি ছাড়াই সরে পড়ে, অন্যদেরও ফিরে যেতে ডাকে। আরেক দল মিথ্যা অজুহাত দেখিয়ে নবী ﷺ-এর কাছে ফিরে যাওয়ার অনুমতি চায়, আর কুরআন সেই অজুহাতগুলোকে মিথ্যা বলে ফাঁস করে দেয়। মুয়াসসারও একইভাবে পড়ে: মুনাফিকদের এক দল মদীনার মু'মিনদের ডেকে কথা বলেছিল, আরেক দল ঘরে ফেরার অনুমতি চেয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Calling Out the Old Name",
          "bn": "পুরোনো নামে ডাক"
        },
        "p": [
          {
            "en": "Ya ahla Yathrib: O people of Yathrib. The Muyassar glosses Yathrib as the old name of Madinah. At-Tabari says Yathrib is the name of a land, and it is said that the city of the Messenger of Allah ﷺ lies in one part of it; al-Qurtubi and al-Baghawi give the same remark in the name of Abu Ubaydah. For the origin of the name, Ibn Kathir and al-Qurtubi both relay as-Suhayli: a man of the Amalekites named Yathrib settled there. Al-Qurtubi adds that some of the names in his lineage are disputed.",
            "bn": "ইয়া আহলা ইয়াসরিব: হে ইয়াসরিববাসী। মুয়াসসার বলে, ইয়াসরিব মদীনার পুরোনো নাম। তাবারীর মতে ইয়াসরিব একটি ভূখণ্ডের নাম, আর বলা হয়, রাসূলুল্লাহ ﷺ-এর শহর তারই এক অংশে। কুরতুবী আর বাগাভী একই কথা আনেন আবু উবায়দার নামে। নামটি কোথা থেকে এল, সে বিষয়ে ইবন কাসীর ও কুরতুবী দুজনেই সুহাইলীর বক্তব্য উদ্ধৃত করেন: আমালেকা জাতির ইয়াসরিব নামের এক লোক সেখানে বসতি গড়েছিল। কুরতুবী যোগ করেন, তার বংশতালিকার কয়েকটি নাম নিয়ে মতভেদ আছে।"
          },
          {
            "en": "As-Sa'di sees a point in the choice of word. They meant O people of Madinah, he says, but they called them by the name of the homeland, and in that lies a sign that the religion and the brotherhood of faith had no weight in their hearts; what drove them was nothing more than natural faintness of heart. The appeal was to soil and household, not to the Messenger standing among them. Whoever wants a people to abandon a cause often begins by renaming what binds them.",
            "bn": "সা'দী শব্দ বাছাইয়ের ভেতরে একটা ইঙ্গিত দেখেন। তাদের উদ্দেশ্য ছিল মদীনাবাসীকে ডাকা, কিন্তু তারা ডেকেছে জন্মভূমির নামে। সা'দীর মতে এতে বোঝা যায়, দ্বীন আর ঈমানের ভ্রাতৃত্বের কোনো মূল্য তাদের অন্তরে ছিল না। তাদের চালাচ্ছিল নিছক স্বভাবগত ভীরুতা। ডাকটা ছিল মাটি আর ঘরের নামে, তাদের মাঝে দাঁড়িয়ে থাকা রাসূলের নামে নয়। কাউকে কোনো আদর্শ থেকে সরিয়ে আনতে চাইলে মানুষ প্রায়ই শুরু করে তাদের বেঁধে রাখা বন্ধনটার নাম বদলে দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Tabah, and a Weak Chain",
          "bn": "তাবাহ, আর এক দুর্বল সনদ"
        },
        "p": [
          {
            "en": "Al-Qurtubi notes that the Messenger of Allah ﷺ named the city Tayyibah and Tabah. Al-Baghawi says that in some reports the Prophet ﷺ forbade calling Madinah Yathrib and said it is Tabah, as though he disliked the word. Ibn Kathir names one such report: it was recorded by Imam Ahmad, telling whoever calls Madinah Yathrib to seek Allah's forgiveness. Ibn Kathir adds his own verdict, that Ahmad alone narrated it and that there is weakness in its chain. This article builds nothing on it.",
            "bn": "কুরতুবী জানান, রাসূলুল্লাহ ﷺ শহরটির নাম রেখেছিলেন তাইয়িবা ও তাবাহ। বাগাভী বলেন, কিছু বর্ণনায় আছে নবী ﷺ মদীনাকে ইয়াসরিব বলতে নিষেধ করেছেন এবং বলেছেন, এ হলো তাবাহ। যেন শব্দটি তাঁর অপছন্দ ছিল। ইবন কাসীর এমন একটি বর্ণনার উল্লেখ করেন, যা ইমাম আহমাদ সংকলন করেছেন: যে মদীনাকে ইয়াসরিব বলে, সে যেন আল্লাহর কাছে ইস্তিগফার করে। সঙ্গে ইবন কাসীর নিজের রায়ও দেন: এটি শুধু আহমাদই বর্ণনা করেছেন, আর এর সনদে দুর্বলতা আছে। এ প্রবন্ধ তাই এর উপর কিছু দাঁড় করায় না।"
          },
          {
            "en": "What is sound is a narration al-Bukhari recorded in his Sahih (1871), from Abu Hurayrah: the Messenger of Allah ﷺ said, \"I was commanded to go to a town that will consume the towns. They call it Yathrib, and it is al-Madinah. It expels people as the bellows expels the dross of iron.\" This narration is general and not attached to this verse. It shows the Prophet ﷺ himself naming what people called the town and then giving its own name. None of the tafsirs read for this verse attaches a sound hadith to the event the verse describes.",
            "bn": "সহীহ সূত্রে যা আছে তা হলো বুখারী তাঁর সহীহ গ্রন্থে (১৮৭১) আবু হুরায়রা (রাঃ) থেকে যে বর্ণনা এনেছেন: রাসূলুল্লাহ ﷺ বলেছেন, \"আমাকে এমন এক জনপদের দিকে যাওয়ার আদেশ দেওয়া হয়েছে, যা অন্য জনপদগুলোকে গ্রাস করবে। লোকে তাকে বলে ইয়াসরিব, অথচ সে হলো মদীনা। কামারের হাপর যেমন লোহার ময়লা বের করে দেয়, সে তেমনি মানুষকে বের করে দেয়।\" বর্ণনাটি সাধারণ, এই আয়াতের সঙ্গে যুক্ত নয়। এতে দেখা যায়, নবী ﷺ নিজেই লোকের দেওয়া নামটি উল্লেখ করে তারপর শহরের আসল নাম বলে দিয়েছেন। এ আয়াতের জন্য পড়া কোনো তাফসীর আয়াতে বর্ণিত ঘটনার সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "No Ground to Hold",
          "bn": "টিকে থাকার মাটি নেই"
        },
        "p": [
          {
            "en": "La maqama lakum, read with the mim open, means there is no place for you to stand. At-Tabari holds to this reading alone, because the authoritative reciters agree on it. Al-Qurtubi and al-Baghawi report that as-Sulami and Hafs read muqama, with the mim closed, meaning there is no staying for you; that is the vowelling of the Hafs text printed above. Al-Qurtubi allows muqam to mean either the act of staying or the place where people stay, so the two readings meet: no ground here, and no point remaining.",
            "bn": "লা মাকামা লাকুম, মীমে যবর দিয়ে পড়লে অর্থ: তোমাদের দাঁড়ানোর কোনো জায়গা নেই। তাবারী কেবল এই কিরাআতই গ্রহণ করেন, কারণ নির্ভরযোগ্য কারীরা এতে একমত। কুরতুবী ও বাগাভী জানান, সুলামী ও হাফস পড়েছেন মুকামা, মীমে পেশ দিয়ে। তখন অর্থ: তোমাদের থাকার কোনো সুযোগ নেই। উপরে ছাপা হাফসের পাঠে এই পেশই আছে। কুরতুবীর মতে মুকাম মানে থাকা, আবার থাকার জায়গাও হতে পারে। তাই দুই কিরাআত এক বিন্দুতে মেলে: এখানে দাঁড়ানোর মাটি নেই, থেকে যাওয়ারও কোনো মানে নেই।"
          },
          {
            "en": "Where was this place? Ibn Kathir says it means here, beside the Prophet ﷺ, at the post of standing guard. As-Sa'di explains that they had camped outside the city, short of the trench, so the call was to return into Madinah. At-Tabari reads fa-rji'u as an order to flee the camp of the Messenger of Allah ﷺ and leave him. Al-Baghawi gives two senses: go back from following Muhammad ﷺ, or, as others said, go back from the fighting to your homes.",
            "bn": "জায়গাটা কোথায় ছিল? ইবন কাসীর বলেন, এখানে, নবী ﷺ-এর পাশে, পাহারার চৌকিতে। সা'দী ব্যাখ্যা করেন, তারা শহরের বাইরে খন্দকের এপারে শিবির করেছিল, তাই ডাকটা ছিল মদীনার ভেতরে ফিরে যাওয়ার। তাবারী ফারজিঊ (ফিরে যাও) কথাটিকে পড়েন রাসূলুল্লাহ ﷺ-এর শিবির থেকে পালিয়ে যাওয়ার আর তাঁকে ছেড়ে যাওয়ার আদেশ হিসেবে। বাগাভী দুটি অর্থ দেন: মুহাম্মাদ ﷺ-এর অনুসরণ ছেড়ে ফিরে যাও, অথবা কারও কারও মতে লড়াই ছেড়ে ঘরে ফিরে যাও।"
          },
          {
            "en": "To show what maqam means, at-Tabari quotes a line of verse. The poet tells another man: whichever of us two is the worse, may he be led to the maqamah, the place where people stand together, and not see it. The word is about a spot where a person has his footing. By saying there was none, the callers were telling the men at the trench that their stand was already over. Al-Qurtubi and Ibn Kathir both complete the next word, go back, in the same way: to your own houses. The call offered a house in exchange for a post.",
            "bn": "মাকাম শব্দের অর্থ দেখাতে তাবারী কবিতার একটি পঙক্তি আনেন। কবি আরেকজনকে বলছেন: আমাদের দুজনের মধ্যে যে বেশি মন্দ, তাকে যেন মাকামায়, অর্থাৎ মানুষ যেখানে একসঙ্গে দাঁড়ায় সেখানে, টেনে নেওয়া হয়, আর সে যেন তা দেখতে না পায়। শব্দটি তাহলে এমন এক জায়গার কথা বলে, যেখানে মানুষের পা রাখার ঠাঁই আছে। তেমন ঠাঁই নেই বলে ডাকনেওয়ালারা খন্দকের লোকদের বোঝাতে চাইছিল, তাদের দাঁড়িয়ে থাকার পালা শেষ। পরের শব্দ 'ফিরে যাও' কথাটিকে কুরতুবী ও ইবন কাসীর একইভাবে পূর্ণ করেন: নিজেদের ঘরে। ডাকটা পাহারার চৌকির বদলে সামনে ধরেছিল একটা ঘর।"
          }
        ]
      },
      {
        "h": {
          "en": "Aws, Harithah and Salamah",
          "bn": "আওস, হারিসা আর সালামা"
        },
        "p": [
          {
            "en": "Who spoke, and who asked? The reports differ, and the differences are worth keeping. For the call to the people of Yathrib, at-Tabari relays from Ibn Ishaq, through Yazid ibn Ruman, that it was Aws ibn Qayzi and those of his people who shared his view; al-Baghawi says the same. Al-Qurtubi notes that ta'ifah can mean one person or more, and names Aws ibn Qayzi, the father of Arabah ibn Aws. Ibn Kathir leaves the first speakers unnamed, calling them only other people.",
            "bn": "কে বলেছিল, আর কে অনুমতি চেয়েছিল? বর্ণনাগুলো এক নয়, আর এই ভিন্নতা ধরে রাখার মতো। ইয়াসরিববাসীকে ডাকার কথাটি সম্পর্কে তাবারী ইবন ইসহাক থেকে ইয়াযীদ ইবন রূমানের সূত্রে আনেন: সে ছিল আওস ইবন কাইযী এবং তার গোত্রের যারা তার মতের শরিক ছিল। বাগাভীও তাই বলেন। কুরতুবী জানান, তায়িফা শব্দটি একজন বা তার বেশি সবার উপরই খাটে, আর তিনি নাম নেন আওস ইবন কাইযীর, যিনি আরাবা ইবন আওসের পিতা। ইবন কাসীর প্রথম দলের কারও নাম নেন না, শুধু বলেন অন্য কিছু লোক।"
          },
          {
            "en": "For the request, Ibn Abbas is reported through al-Awfi, in at-Tabari and Ibn Kathir, as saying they were Banu Harithah, who said they feared their houses would be robbed; at-Tabari's wording adds that the houses stood empty. Al-Qurtubi names the same clan from Ibn Abbas. Al-Baghawi names Banu Harithah and Banu Salamah. Ibn Kathir then says Ibn Ishaq named Aws ibn Qayzi as the one who said it, and al-Qurtubi has Yazid ibn Ruman say Aws spoke for a group of his people. The same name thus stands behind the call in one book and the request in another.",
            "bn": "অনুমতি চাওয়ার ব্যাপারে তাবারী ও ইবন কাসীর আওফীর সূত্রে ইবন আব্বাস (রাঃ)-এর কথা আনেন: তারা ছিল বনু হারিসা। তারা বলেছিল, ঘরগুলো চুরি হয়ে যাওয়ার ভয় করছে। তাবারীর পাঠে আরও আছে, ঘরগুলো খালি পড়ে ছিল। কুরতুবীও ইবন আব্বাস (রাঃ) থেকে একই গোত্রের নাম আনেন। বাগাভী নাম নেন বনু হারিসা ও বনু সালামার। এরপর ইবন কাসীর বলেন, ইবন ইসহাকের মতে এ কথা যে বলেছিল সে আওস ইবন কাইযী। কুরতুবীতে ইয়াযীদ ইবন রূমান বলেন, আওস কথাটি বলেছিল তার গোত্রের একদল লোকের পক্ষ থেকে। ফলে একই নাম এক গ্রন্থে ডাকের পেছনে, আরেক গ্রন্থে অনুমতি চাওয়ার পেছনে।"
          },
          {
            "en": "The numbers vary as much as the names. Al-Qurtubi relays as-Suddi: those who asked leave were two men of the Ansar from Banu Harithah, Abu Arabah ibn Aws and Aws ibn Qayzi. He then relays ad-Dahhak: eighty men went back without his permission. A clan named in a report is not a verdict on every member of it, and the verse itself says only a party of them. These names belong to that one hour of the siege and settle nothing about anyone's descendants.",
            "bn": "নামের মতো সংখ্যাতেও ভিন্নতা আছে। কুরতুবী সুদ্দীর বক্তব্য আনেন: অনুমতি চেয়েছিল বনু হারিসার দুজন আনসারী, আবু আরাবা ইবন আওস আর আওস ইবন কাইযী। তারপর আনেন দাহহাকের কথা: আশিজন লোক তাঁর অনুমতি ছাড়াই ফিরে গিয়েছিল। কোনো বর্ণনায় একটি গোত্রের নাম এলে তা সেই গোত্রের প্রত্যেক মানুষের বিরুদ্ধে রায় নয়, আর আয়াত নিজে বলে শুধু তাদের একটি দল। এই নামগুলো অবরোধের সেই এক মুহূর্তের, কারও বংশধর সম্পর্কে এগুলো কিছুই স্থির করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A House Left Open",
          "bn": "খোলা পড়ে থাকা ঘর"
        },
        "p": [
          {
            "en": "Inna buyutana 'awrah: our houses are exposed. At-Tabari gathers what the early teachers said. Mujahid: we fear theft for them. Qatadah: they lie on the side facing the enemy, and we fear thieves for them. The father of Abu Talut gives a single gloss, neglected. Al-Qurtubi defines the phrase as unguarded, neglected and not fortified, lying on the side facing the enemy; and it is said, open to thieves because the men were away. Al-Baghawi has the houses empty and neglected on the enemy's side.",
            "bn": "ইন্না বুয়ূতানা আওরাহ: আমাদের ঘরবাড়ি অরক্ষিত। তাবারী আগের যুগের আলেমদের কথা জড়ো করেন। মুজাহিদ বলেন, আমরা ঘরগুলোর চুরির ভয় করি। কাতাদা বলেন, ঘরগুলো শত্রুর দিকে, আমরা চোরের ভয় করি। আবু তালূতের পিতা এক শব্দে বলেন: অবহেলায় পড়ে থাকা। কুরতুবীর ব্যাখ্যায় অর্থ দাঁড়ায় পাহারাহীন, অবহেলিত, সুরক্ষিত নয়, শত্রুর দিকে খোলা। আরেক মতে, পুরুষরা না থাকায় চোরের জন্য সহজ। বাগাভীর কথায় ঘরগুলো খালি, অবহেলিত, শত্রুর দিকে খোলা।"
          },
          {
            "en": "The word's range is wide. Al-Qurtubi relays al-Harawi: every place that is neither defended nor covered is an 'awrah. He relays al-Jawhari: 'awrah is every gap feared at a frontier or in war. Ibn Abbas, Ikrimah, Mujahid and Abu Raja' al-Utaridi read 'awirah, with a kasrah, meaning short-walled houses with breaches in them; al-Baghawi gives the same reading from Abu Raja' alone. Al-Mahdawi, in al-Qurtubi, calls that reading irregular. Ibn Kathir's gloss is the plainest: nothing stood between the houses and the enemy to screen them.",
            "bn": "শব্দটির পরিধি অনেক বড়। কুরতুবী হারাভীর কথা আনেন: যে জায়গা সুরক্ষিতও নয়, ঢাকাও নয়, তা-ই আওরাহ। জাওহারীর কথাও আনেন: সীমান্তে বা যুদ্ধে যে কোনো ফাঁক নিয়ে ভয় থাকে, তা-ই আওরাহ। ইবন আব্বাস (রাঃ), ইকরিমা, মুজাহিদ আর আবু রাজা আল-উতারিদী পড়েছেন আওয়িরাহ, ওয়াওয়ে যের দিয়ে। অর্থ: নিচু দেয়ালের ঘর, যার জায়গায় জায়গায় ফাটল। বাগাভী এই কিরাআত আনেন শুধু আবু রাজার নামে। কুরতুবীতে মাহদাবী এই কিরাআতকে বিরল বলেছেন। ইবন কাসীরের ব্যাখ্যা সবচেয়ে সরল: ঘর আর শত্রুর মাঝে আড়াল করার মতো কিছু ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Excuse Answered Directly",
          "bn": "অজুহাতের সরাসরি জবাব"
        },
        "p": [
          {
            "en": "Wa ma hiya bi-'awrah: and they were not exposed. Al-Qurtubi calls the clause a giving of the lie to them and a rebuttal of what they had claimed. Ibn Kathir says simply that it was not as they alleged. Qatadah, in at-Tabari, adds a detail: the Prophet ﷺ sent someone to look, and he found no enemy there. The claim was tested and failed. Then comes the verdict on the motive: in yuriduna illa firara, they wanted nothing but to flee.",
            "bn": "ওয়ামা হিয়া বিআওরাহ: অথচ ঘরগুলো অরক্ষিত ছিল না। কুরতুবী এ বাক্যকে বলেন তাদের মিথ্যাবাদী সাব্যস্ত করা, তাদের দাবির জবাব। ইবন কাসীর সোজা বলেন: তারা যেমন দাবি করছিল, ব্যাপারটা তেমন ছিল না। তাবারীতে কাতাদা একটি তথ্য যোগ করেন: নবী ﷺ খোঁজ নিতে লোক পাঠিয়েছিলেন, সেখানে কোনো শত্রু পাওয়া যায়নি। দাবিটা যাচাই হয়েছিল, টেকেনি। তারপর আসে উদ্দেশ্য নিয়ে রায়: ইন ইউরীদূনা ইল্লা ফিরারা, পালানো ছাড়া তারা আর কিছু চায়নি।"
          },
          {
            "en": "Flee from what? Ibn Kathir says from the advancing battle line. Al-Qurtubi records two views without choosing: from being killed, or from the religion. As-Sa'di describes this second party as below the first in harm: men overtaken by cowardice and alarm, who wanted to slip out of the ranks and began offering false excuses. They were lying in this, he says; they made the talk of their houses a means and a cover. Their faith was little and had no firmness when the trials grew severe.",
            "bn": "কী থেকে পালানো? ইবন কাসীর বলেন, এগিয়ে আসা যুদ্ধের সারি থেকে। কুরতুবী দুটি মত আনেন, কোনোটিকে বেছে নেন না: নিহত হওয়া থেকে, অথবা দ্বীন থেকে। সা'দী এই দ্বিতীয় দলকে ক্ষতির দিক থেকে প্রথম দলের নিচে রাখেন। তারা ছিল ভীরুতা আর অস্থিরতায় পেয়ে বসা লোক, কাতার থেকে চুপিসারে সরে পড়তে চাইছিল, তাই মিথ্যা অজুহাত দিতে শুরু করে। সা'দীর ভাষায় এতে তারা মিথ্যাবাদী ছিল। ঘরের কথাটিকে তারা বানিয়েছিল উপায় আর আড়াল। তাদের ঈমান ছিল সামান্য, বিপদ কঠিন হলে তা আর টিকে থাকত না।"
          },
          {
            "en": "As-Sa'di ranks the first party, those who told others to go back, as the worst and most harmful of the groups: they neither held firm themselves nor spared the people their harm, telling them they had no strength to fight their enemy. The next verses, 33:14 and 33:15, carry the portrait further: had the city been entered from every side and they been asked for fitnah, they would have given it; and they had already pledged to Allah not to turn their backs.",
            "bn": "প্রথম দল, যারা অন্যদের ফিরে যেতে বলেছিল, সা'দী তাদের রাখেন সব দলের মধ্যে সবচেয়ে মন্দ আর সবচেয়ে ক্ষতিকর হিসেবে। তারা নিজেরাও ধৈর্য ধরেনি, মানুষকেও নিজেদের অনিষ্ট থেকে রেহাই দেয়নি। লোকদের বুঝিয়েছে, শত্রুর সঙ্গে লড়ার শক্তি তাদের নেই। পরের দুই আয়াত, ৩৩:১৪ ও ৩৩:১৫, ছবিটাকে আরও স্পষ্ট করে। চারদিক থেকে শহরে শত্রু ঢুকে পড়লে আর তাদের কাছে ফিতনা চাওয়া হলে তারা তা-ই করত। অথচ পিঠ না দেখানোর অঙ্গীকার তারা আগেই আল্লাহর সঙ্গে করেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear Is Not the Charge",
          "bn": "অভিযোগ ভয়ের বিরুদ্ধে নয়"
        },
        "p": [
          {
            "en": "It matters what the verse does not say. It does not fault these men for being afraid. In 33:10 the eyes of the believers swerved and their hearts reached their throats, and in 33:11 they were shaken with a severe shaking; fear was the common condition of the camp. Nor does the verse fault asking the Prophet ﷺ for leave as such. What it answers is the claim, and what it exposes is the motive: a wish to run, dressed as a duty to guard the house.",
            "bn": "আয়াতটি কী বলে না, সেটা বোঝা জরুরি। ভয় পাওয়ার জন্য আয়াত এই লোকদের দোষ দেয় না। ৩৩:১০ আয়াতে মু'মিনদের চোখ বিস্ফারিত হয়েছিল, প্রাণ উঠে এসেছিল কণ্ঠে। ৩৩:১১ আয়াতে তাঁদের ভীষণভাবে কাঁপিয়ে দেওয়া হয়েছিল। ভয় ছিল গোটা শিবিরের সাধারণ অবস্থা। নবী ﷺ-এর কাছে অনুমতি চাওয়াকেও আয়াত নিজে থেকে দোষ বলে না। আয়াত জবাব দেয় দাবিটার, আর খুলে দেখায় উদ্দেশ্যটা: পালানোর ইচ্ছা, যাকে পরানো হয়েছিল ঘর পাহারার দায়িত্বের পোশাক।"
          },
          {
            "en": "This must also be said plainly. The verse describes what its text describes: words spoken by a party of hypocrites during one siege, and a motive that Allah alone could expose. It licenses nothing against any living person or community, not against the descendants of any clan named in the reports, not against the people of Madinah, and not against anyone today who asks to be excused from a hard task. No reader can see another heart the way this verse saw theirs; judging people by it is no part of its lesson.",
            "bn": "এ কথাও সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে যা তার ভাষায় আছে: এক অবরোধের সময় মুনাফিকদের একটি দলের মুখের কথা, আর এমন এক উদ্দেশ্য যা কেবল আল্লাহই ফাঁস করতে পারেন। বর্তমানের কোনো মানুষ বা কোনো জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। বর্ণনায় নাম আসা কোনো গোত্রের বংশধরদের বিরুদ্ধে নয়, মদীনাবাসীর বিরুদ্ধে নয়, আজ কঠিন কোনো কাজ থেকে অব্যাহতি চাওয়া কারও বিরুদ্ধেও নয়। এ আয়াত যেভাবে তাদের অন্তর দেখেছে, কোনো পাঠক সেভাবে অন্যের অন্তর দেখতে পারে না। একে দিয়ে মানুষকে বিচার করা এর শিক্ষার অংশ নয়।"
          },
          {
            "en": "The mirror points inward. Most of us have asked for leave at some point with a reason that was true enough to say and not quite the real reason. The verse invites an honest naming: if I am afraid, I can say that I am afraid, and ask Allah for steadiness, rather than building a respectable excuse around the fear. And if others are holding a line, I can at least keep from being the voice that tells them there is no ground left to stand on.",
            "bn": "আয়নাটা ঘুরে আসে নিজের দিকে। আমাদের অনেকেই কখনো না কখনো এমন কারণ দেখিয়ে ছুটি চেয়েছি, যা বলার মতো সত্য ছিল, কিন্তু আসল কারণ ছিল না। আয়াতটি ডাকে সৎভাবে নাম ধরে বলতে। ভয় পেলে আমি বলতে পারি যে ভয় পাচ্ছি, আর আল্লাহর কাছে অবিচলতা চাইতে পারি। ভয়ের চারপাশে ভদ্র এক অজুহাতের দেয়াল তোলার দরকার নেই। আর অন্যরা যখন নিজের জায়গা আঁকড়ে আছে, অন্তত আমি যেন সেই কণ্ঠ না হই, যে তাদের বলে দাঁড়ানোর মাটি আর নেই।"
          }
        ]
      }
    ]
  },
  "33:14": {
    "sections": [
      {
        "h": {
          "en": "A Scene That Never Happened",
          "bn": "যে দৃশ্য কখনো ঘটেনি"
        },
        "p": [
          {
            "en": "Verse 33:13 ended with men who asked for leave because, they said, their houses lay exposed, and with the judgement that they wanted only to flee. The reflection on 33:13 tells that request. Verse 33:14 leaves the excuse behind and builds a scene in fourteen Arabic words. Wa-law dukhilat 'alayhim: if it had been entered upon them from all its sides, and they had then been asked for al-fitna, they would have given it, and would not have stayed over it but a little.",
            "bn": "৩৩:১৩ আয়াত শেষ হয়েছিল একদল লোকের কথায়। তারা বলেছিল, তাদের ঘরবাড়ি অরক্ষিত, তাই ছুটি চাই। আর আল্লাহ জানিয়ে দিয়েছিলেন, তারা শুধু পালাতে চায়। সেই ছুটি চাওয়ার কথা আছে ৩৩:১৩ আয়াতের লেখায়। ৩৩:১৪ আয়াত অজুহাতটা পেছনে ফেলে চৌদ্দটি আরবি শব্দে একটি দৃশ্য আঁকে। ওয়ালাও দুখিলাত আলাইহিম: যদি চারদিক থেকে তাদের উপর ঢুকে পড়া হতো, তারপর তাদের কাছে ফিতনা চাওয়া হতো, তবে তারা তা দিয়ে দিত, আর তাতে সামান্যই দেরি করত।"
          },
          {
            "en": "None of this took place. As-Sa'di marks the point with an aside in the middle of his own sentence: if the disbelievers had come in from its sides and taken control of it, and may that not be, then this is what would have followed. Later the surah closes the account of the siege by saying that Allah turned the disbelievers back in their rage (33:25). So the verse reports what one group would have done, in an event Allah did not let happen.",
            "bn": "এর কিছুই ঘটেনি। সা'দী নিজের বাক্যের মাঝখানে ছোট্ট একটা কথা ঢুকিয়ে সেটা মনে করিয়ে দেন: কাফিররা যদি চারদিক থেকে ঢুকে শহর দখল করে নিত, আর তা যেন না হয়, তবে এই হতো। পরে সূরাটি অবরোধের কথা শেষ করে এ কথা বলে যে, আল্লাহ কাফিরদের তাদের রাগসহ ফিরিয়ে দিয়েছেন (৩৩:২৫)। আয়াত তাই জানাচ্ছে একদল লোক কী করত, এমন এক ঘটনায় যা আল্লাহ ঘটতেই দেননি।"
          },
          {
            "en": "At-Tabari and Ibn Kathir keep the subject where 33:13 left it: these are the same people who said that their houses lay exposed. Ibn Kathir calls the verse blame of them to the utmost degree, and a reader can see for themselves the step up from the last verse. There, they were ready to leave a post. Here, on the meaning most commentators give to al-fitna, they were ready to leave the religion.",
            "bn": "কথাটা কাদের নিয়ে? তাবারী আর ইবন কাসীর দুজনেই বলেন, ৩৩:১৩ আয়াতে যারা ঘরবাড়ি অরক্ষিত বলেছিল, এরা তারাই। ইবন কাসীরের ভাষায় এ আয়াতে তাদের চূড়ান্ত নিন্দা করা হয়েছে। আগের আয়াতের চেয়ে কথাটা কতটা এগিয়ে গেল, পাঠক নিজেই তা দেখতে পান। সেখানে তারা পাহারার জায়গা ছাড়তে তৈরি ছিল। এখানে, ফিতনার যে অর্থ বেশির ভাগ তাফসীরকার করেন সে হিসেবে, তারা দ্বীন ছাড়তেই তৈরি।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Side Open at Once",
          "bn": "একসঙ্গে সব দিক খোলা"
        },
        "p": [
          {
            "en": "The verse says that it was entered, and does not name what. At-Tabari, al-Baghawi and as-Sa'di all supply the city: if Madinah had been entered upon these men. Al-Qurtubi allows two answers, the houses or Madinah. None of them draws the link, but the first answer would tie the scene closely to the excuse in 33:13, since the houses were the very thing they had said they feared for.",
            "bn": "কোথায় ঢুকে পড়া হতো, আয়াত তা নাম ধরে বলে না। তাবারী, বাগাভী আর সা'দী তিনজনই বলেন শহরের কথা: যদি এই লোকদের উপর মদীনায় ঢুকে পড়া হতো। কুরতুবী দুটি উত্তরের জায়গা রাখেন, ঘরবাড়ি অথবা মদীনা। যোগসূত্রটা তাঁরা কেউ টানেননি, তবে প্রথম উত্তরটি ধরলে দৃশ্যটা ৩৩:১৩ আয়াতের অজুহাতের সঙ্গে একেবারে জুড়ে যায়, কারণ ঘরবাড়ি নিয়েই তো তারা ভয়ের কথা বলেছিল।"
          },
          {
            "en": "Who comes in? Al-Baghawi says the armies who wanted to fight them, that is, the Confederates, and al-Muyassar also names the army of the Confederates. Ibn Kathir speaks more widely of enemies entering from every side of Madinah. Min aqtariha, from its sides: at-Tabari explains the word as its flanks and regions. The singular is qutr, and he records a second form of it with the light letter ta in place of the heavy one. The same plural is used of the heavens and the earth in 55:33.",
            "bn": "কারা ঢুকত? বাগাভী বলেন, যে বাহিনীগুলো তাদের সঙ্গে লড়তে এসেছিল, অর্থাৎ আহযাব বা সম্মিলিত বাহিনী। মুয়াসসারও আহযাবের বাহিনীর কথাই বলে। ইবন কাসীরের কথা আরও ব্যাপক: মদীনার সব দিক থেকে শত্রুরা ঢুকে পড়ত। মিন আকতারিহা, তার চারপাশ থেকে: তাবারীর ব্যাখ্যায় এর অর্থ তার সব পাশ আর সব এলাকা। একবচনে শব্দটি কুতর। তাবারী এর আরেকটি রূপও জানান, যেখানে ভারী তোয়া হরফের জায়গায় আসে হালকা তা। এই একই বহুবচন ৫৫:৩৩ আয়াতে এসেছে আসমান ও জমিনের বেলায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Demand Was For",
          "bn": "দাবিটা ছিল কীসের"
        },
        "p": [
          {
            "en": "Then they are asked for al-fitna. Most of the commentators read here take the word as shirk or disbelief. At-Tabari explains it as going back from faith to shirk, and relays shirk from Qatada. Al-Qurtubi relays the same from al-Hasan, who adds that they would have answered quickly. Al-Baghawi says shirk, Ibn Kathir says entering into disbelief, and al-Muyassar joins the two halves: associating others with Allah, and turning back from Islam.",
            "bn": "তারপর তাদের কাছে চাওয়া হয় আল-ফিতনা। এখানে পড়া তাফসীরকারদের বেশির ভাগ শব্দটির অর্থ করেন শিরক বা কুফর। তাবারীর ব্যাখ্যায় এর মানে ঈমান ছেড়ে শিরকে ফিরে যাওয়া, আর কাতাদা থেকেও তিনি শিরক অর্থটি আনেন। কুরতুবী একই কথা আনেন হাসান থেকে, যিনি সঙ্গে বলেন, তারা তাড়াতাড়িই সাড়া দিত। বাগাভী বলেন শিরক। ইবন কাসীর বলেন কুফরে ঢুকে পড়া। মুয়াসসার দুই দিক একসঙ্গে বলে: আল্লাহর সঙ্গে শরিক করা, আর ইসলাম থেকে ফিরে যাওয়া।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari, says disbelief, and supports it with the words of 2:191, that fitna is graver than killing; the reflection on 2:190 to 2:193 takes that verse up. He also says what would have moved them: fear of the armies, together with the foulness of the hypocrisy they were already in. As-Sa'di describes a change of sides. They would have turned from their religion and gone over to the religion of whoever had taken control and won.",
            "bn": "তাবারীর বর্ণনায় ইবন যায়দ বলেন, ফিতনা মানে কুফর। দলিল হিসেবে তিনি আনেন ২:১৯১ আয়াতের কথা, ফিতনা হত্যার চেয়েও গুরুতর। সে আয়াতের আলোচনা আছে ২:১৯০ থেকে ২:১৯৩ আয়াতের লেখায়। কীসের টানে তারা এমন করত, ইবন যায়দ তাও বলেন: বাহিনীগুলোর ভয়, আর তার সঙ্গে আগে থেকেই ভেতরে থাকা নিফাকের নোংরামি। সা'দীর বর্ণনায় এ হলো পক্ষ বদল। নিজেদের দ্বীন থেকে ঘুরে তারা চলে যেত তাদের দ্বীনে, যারা দখল নিয়েছে আর জিতেছে।"
          },
          {
            "en": "Al-Qurtubi records another view beside this. Ad-Dahhak said that what they were asked for was fighting out of 'asabiyya, partisanship for a person's own group, and that they would have hurried to it. His words stop there. Read that way, the sting seems to lie elsewhere: the men who pleaded to be let off the line would have run to join a different fight, once the cause was their own side's pride. Al-Qurtubi lists both views and sets neither aside.",
            "bn": "এর পাশে কুরতুবী আরেকটি মতও আনেন। দাহহাক বলেছেন, তাদের কাছে চাওয়া হতো আসাবিয়্যার লড়াই, মানে নিজের দলের টানে লড়া, আর তারা সেদিকে ছুটে যেত। তাঁর কথা এটুকুই। এই অর্থ ধরলে মনে হয় খোঁচাটা অন্য জায়গায়: কাতার থেকে ছুটি পেতে যারা অনুনয় করছিল, নিজের দলের অহংকারের প্রশ্ন উঠলে তারাই দৌড়ে গিয়ে অন্য লড়াইয়ে নামত। কুরতুবী দুটি মতই রাখেন, কোনোটি সরিয়ে দেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "They Came to It, or Gave",
          "bn": "কাছে গেল, নাকি দিয়ে দিল"
        },
        "p": [
          {
            "en": "The next word is recited in two ways, and a long vowel makes the difference. With a short vowel, la-atawha, it means they would have come to it; with the long, la-aatawha, they would have given it. Al-Qurtubi names Nafi' and Ibn Kathir for the short form, this Ibn Kathir being the reciter and not the commentator, and says the rest read the long. At-Tabari sorts them by city: most of Madinah and some of Makkah on one side, some of Makkah with most of Kufa and Basra on the other.",
            "bn": "পরের শব্দ লাআতাওহা পড়ার দুই রীতি আছে, তফাত শুধু আলিফের টানে। টান ছাড়া পড়লে অর্থ দাঁড়ায়, তারা তার কাছে চলে আসত। টেনে পড়লে অর্থ, তারা তা দিয়ে দিত। কুরতুবী টান ছাড়া পড়ার জন্য নাম নেন নাফি ও ইবন কাসীরের। এই ইবন কাসীর একজন কারী, তাফসীরকার ইবন কাসীর নন। বাকিরা টেনে পড়েছেন। তাবারী ভাগ করেন শহর ধরে: একদিকে মদীনার বেশির ভাগ কারী আর মক্কার কেউ কেউ, অন্যদিকে মক্কার কেউ কেউ আর কুফা ও বসরার বেশির ভাগ কারী।"
          },
          {
            "en": "At-Tabari likes the long form better, for the reason its readers gave: where there is asking there is giving, and the verse has just said that they were asked. He adds that the other is allowed. Al-Qurtubi finds a support for each. For giving, he points to a hadith taken up below; for coming, to the next verse, with its pledge not to turn their backs. The two readings meet: they walk towards what is demanded, or they hand it over.",
            "bn": "তাবারীর বেশি পছন্দ টেনে পড়া। কারণটা সেই কারীদেরই দেওয়া: যেখানে চাওয়া আছে, সেখানে দেওয়াও থাকে, আর আয়াত তো এইমাত্র বলেছে তাদের কাছে চাওয়া হতো। অন্য পাঠটিও চলে, এ কথাও তিনি বলেন। কুরতুবী দুটির পক্ষেই দলিল দেখান। দেওয়ার পক্ষে একটি হাদীস, যার কথা নিচে আসছে। কাছে আসার পক্ষে পরের আয়াত, যেখানে পিঠ না দেখানোর অঙ্গীকারের কথা আছে। দুই পাঠ এসে মেলে একই জায়গায়: তারা দাবির দিকে হেঁটে যায়, কিংবা তা হাতে তুলে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Moment's Pause, or Short-Lived Safety",
          "bn": "ক্ষণিক থামা, নাকি ক্ষণিক নিরাপত্তা"
        },
        "p": [
          {
            "en": "Wa-ma talabbathu biha illa yasira: and they would not have stayed in it but a little. In what? Most commentators, as al-Baghawi and al-Qurtubi both note, take the clause of the shirk asked of them: they would have held back only for a moment. At-Tabari says that they would have hurried to it. Qatada, relayed in at-Tabari's book, describes the mood of that surrender. They would have given it with their own hearts content, keeping nothing back.",
            "bn": "ওয়ামা তালাব্বাসূ বিহা ইল্লা ইয়াসীরা: আর তাতে তারা থাকত না, সামান্য ছাড়া। কীসে থাকত না? বাগাভী ও কুরতুবী দুজনেই জানান, বেশির ভাগ তাফসীরকারের মতে কথাটি তাদের কাছে চাওয়া সেই শিরক নিয়ে: তারা থামত কেবল এক মুহূর্ত। তাবারী বলেন, তারা সেদিকে তাড়াহুড়ো করেই যেত। এই আত্মসমর্পণের সময় মনের অবস্থা কেমন হতো, তাবারীর গ্রন্থে কাতাদা তা বলেন: তারা দিত খুশি মনে, কিছুই আটকে না রেখে।"
          },
          {
            "en": "Al-Qurtubi relays a second reading from as-Suddi, al-Qutabi, al-Hasan and al-Farra'. In it means in Madinah: after giving the disbelief asked of them, they would have stayed in the city only a little before they perished. Al-Hasan is thus cited on both questions, shirk for what was asked and this for how long. Al-Qurtubi adds no comment, but read this way the surrender buys nothing. The faith is gone, and the safety it was traded for is soon gone too. The next verses speak of how little flight gains, and the reflection on 33:15 and 33:16 takes that up.",
            "bn": "কুরতুবী আরেকটি ব্যাখ্যা আনেন সুদ্দী, কুতাবী, হাসান আর ফাররা থেকে। এ মতে 'তাতে' মানে মদীনায়: চাওয়া কুফরটুকু দিয়ে দেওয়ার পর তারা শহরে অল্পদিনই থাকত, তারপর ধ্বংস হয়ে যেত। হাসানের কথা তাহলে দুই প্রশ্নেই এসেছে: কী চাওয়া হতো, তার উত্তরে শিরক, আর কতদিন টিকত, তার উত্তরে এই কথা। কুরতুবী আর কিছু যোগ করেন না, তবে এভাবে পড়লে আত্মসমর্পণে কোনো লাভ নেই। ঈমান গেছে, আর যে নিরাপত্তার জন্য তা দেওয়া, সেটাও দেখতে দেখতে গেছে। পালিয়ে কত সামান্য পাওয়া যায়, পরের আয়াতগুলো তা বলে। সে আলোচনা আছে ৩৩:১৫ ও ৩৩:১৬ আয়াতের লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Words Wrung From Pain",
          "bn": "যন্ত্রণায় আদায় করা কথা নয়"
        },
        "p": [
          {
            "en": "A reader may think here of believers who were tortured until they said what their tormentors wanted. Al-Qurtubi mentions a hadith about Companions tormented for the sake of Allah, but names no collection for it and gives no grading, so it is only mentioned here. He uses it for one point of language, the verb of giving in the long recitation, and does not liken those Companions to the people of this verse. The commentaries read here bring no other hadith on it.",
            "bn": "এখানে কারও মনে পড়তে পারে সেই মু'মিনদের কথা, নির্যাতন করে যাদের মুখ থেকে কথা আদায় করা হয়েছিল। আল্লাহর জন্য নির্যাতিত সাহাবীদের নিয়ে একটি হাদীসের কথা কুরতুবী তোলেন। তবে কোন গ্রন্থের তা বলেন না, মানও জানান না। তাই এখানে শুধু উল্লেখটুকুই থাকল। হাদীসটি তিনি আনেন ভাষার একটি প্রশ্নে, টেনে পড়ার পাঠে দেওয়া ক্রিয়াটির পক্ষে। সেই সাহাবীদের তিনি এ আয়াতের লোকদের সঙ্গে তুলনা করেন না। এখানে পড়া তাফসীরগুলোতে এ আয়াতে আর কোনো হাদীস নেই।"
          },
          {
            "en": "The two cases have to be kept apart. Verse 16:106 excuses whoever is forced while his heart is at rest in faith, and its reflection tells of 'Ammar and Bilal (RA). There the tongue may give way while the heart holds. Here, from what the commentators say, it seems the heart itself lets go: Ibn Kathir says these people do not guard their faith or hold on to it at the least fear and alarm. The verse blames faith given up at the first fright, not words forced out by torture. Whoever was forced like that will find their case in 16:106, not here.",
            "bn": "দুটি ব্যাপার আলাদা রাখতে হবে। ১৬:১০৬ আয়াত তাকে ছাড় দেয়, যাকে বাধ্য করা হয়েছে অথচ যার অন্তর ঈমানে স্থির। আম্মার (রাঃ) আর বিলাল (রাঃ)-এর কথা আছে সে আয়াতের লেখায়। সেখানে মুখ হার মানতে পারে, অন্তর মানে না। এখানে তাফসীরকারদের কথা থেকে মনে হয়, অন্তরই হাত ছেড়ে দেয়। ইবন কাসীর বলেন, সামান্য ভয় আর আতঙ্কেই এরা ঈমান আগলে রাখে না, আঁকড়েও থাকে না। আয়াত দোষ দেয় প্রথম ধাক্কাতেই ঈমান ছেড়ে দেওয়াকে, নির্যাতন করে আদায় করা কথাকে নয়। যাঁকে এভাবে বাধ্য করা হয়েছে, তিনি নিজের কথা পাবেন ১৬:১০৬ আয়াতে, এখানে নয়।"
          },
          {
            "en": "As-Sa'di puts the lack in two words: they have no power to resist, and no firmness in the religion. As soon as the turn of power passes to the enemy, they give what is wanted and go along with them in their disbelief. Al-Qurtubi's account names weak intentions and deep hypocrisy, and says that had the Confederates mingled with them, they would have shown their disbelief. On that account, the armies would only have brought out what was already there.",
            "bn": "ঘাটতিটা কোথায়, সা'দী তা দুই কথায় বলেন: তাদের বাধা দেওয়ার জোর নেই, দ্বীনের উপর দৃঢ়তাও নেই। ক্ষমতার পালা শত্রুর হাতে গেলেই তারা যা চাওয়া হয় দিয়ে দেয়, আর কুফরেও তাদের সঙ্গে সায় দেয়। কুরতুবীর বর্ণনায় আসে দুর্বল নিয়ত আর গভীর নিফাকের কথা। সেখানে আরও আছে, আহযাব তাদের সঙ্গে মিশে গেলে তারা নিজেদের কুফর প্রকাশ করে দিত। এই বর্ণনা ধরলে, ভেতরে যা আগে থেকেই ছিল, বাহিনীগুলো এসে শুধু সেটাই বের করে আনত।"
          }
        ]
      },
      {
        "h": {
          "en": "What No Reader Can Say",
          "bn": "পাঠক যা বলতে পারে না"
        },
        "p": [
          {
            "en": "The whole verse stands on knowledge that no human being has. It says what people would have done on a day that never came. Allah can say that, because He knows what a heart holds before anything draws it out. No reader can say it of anyone. If this had happened to them, they would have sold their faith: that sentence belongs to Allah alone, and it is not ours to finish with the name of a relative, a rival or a stranger.",
            "bn": "গোটা আয়াত দাঁড়িয়ে আছে এমন এক জ্ঞানের উপর, যা কোনো মানুষের নেই। যে দিন কখনো আসেনি, সে দিন কিছু লোক কী করত, আয়াত তা বলছে। আল্লাহ তা বলতে পারেন, কারণ কিছু ঘটার আগেই তিনি জানেন অন্তরে কী আছে। কোনো পাঠক কারও সম্পর্কে এমন কথা বলতে পারে না। ওদের উপর এমন বিপদ এলে ওরা ঈমান বেচে দিত: এ বাক্য কেবল আল্লাহর। কোনো আত্মীয়, প্রতিপক্ষ বা অচেনা মানুষের নাম বসিয়ে তা পূরণ করার অধিকার আমাদের নেই।"
          },
          {
            "en": "This needs saying plainly. The verse describes one party in one siege, men who had asked for leave with a false excuse. It names nobody, and this reflection names no clan and no Companion under it. It licenses nothing against any living person or community: not calling anyone a hypocrite, not testing people's loyalty, not guessing at hidden disbelief. Nor is fear itself the mark of these men, for 33:10 and 33:11 show the believers in the same siege with their hearts in their throats, severely shaken.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি এক অবরোধের সময় একটি দলের কথা বলে, যারা মিথ্যা অজুহাতে ছুটি চেয়েছিল। কারও নাম সে নেয় না, এ লেখাও এর নিচে কোনো গোত্র বা সাহাবীর নাম বসায় না। আজকের কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। কাউকে মুনাফিক বলার নয়, কারও আনুগত্যের পরীক্ষা নেওয়ার নয়, গোপন কুফর আন্দাজ করারও নয়। ভয় পাওয়াটাও এই লোকদের চিহ্ন নয়। ৩৩:১০ ও ৩৩:১১ আয়াতে একই অবরোধে মু'মিনদেরও প্রাণ কণ্ঠে উঠে এসেছিল, তাঁরাও ভীষণভাবে কেঁপে উঠেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Firm Before Anyone Asks",
          "bn": "কেউ চাওয়ার আগেই দৃঢ় হওয়া"
        },
        "p": [
          {
            "en": "What is left for the reader is a question to turn inward. Faith that has never been asked for anything can feel very firm. The firmness as-Sa'di speaks of shows itself only when someone does ask, and in this verse its absence looks like a quick yes. Most of us will meet smaller demands than an army's: to laugh along, to hide a prayer, to approve of a wrong because the room expects it. How long do I hold before I hand it over?",
            "bn": "পাঠকের জন্য থেকে যায় নিজেকে করার মতো একটা প্রশ্ন। যে ঈমানের কাছে কেউ কখনো কিছু চায়নি, তাকে খুব মজবুত মনে হতে পারে। সা'দী যে দৃঢ়তার কথা বলেন, তার খবর মেলে কেউ যখন সত্যিই চেয়ে বসে। আর এ আয়াতে সেই দৃঢ়তা না থাকার চেহারা হলো চট করে হ্যাঁ বলা। আমাদের বেশির ভাগের সামনে কোনো বাহিনী আসবে না, আসবে ছোট ছোট দাবি: একটু হেসে সায় দাও, নামাজটা লুকাও, সবাই চাইছে তাই অন্যায়টাকে ভালো বলো। দিয়ে দেওয়ার আগে আমি কতক্ষণ ধরে রাখি?"
          },
          {
            "en": "The other side of the picture comes in 33:23, with believers who were true to what they had pledged to Allah and did not alter; its own reflection tells of them. No one can promise in advance to stand where they stood. What a person can do is ask. In 3:8 the believers pray that Allah not let their hearts deviate after He has guided them. That is a prayer for quiet days, long before anything is at the gate.",
            "bn": "ছবির অন্য পিঠ আসে ৩৩:২৩ আয়াতে। সেখানে আছেন সেই মু'মিনরা, যাঁরা আল্লাহর সঙ্গে করা অঙ্গীকারে সত্য থেকেছেন, কিছুই বদলাননি। তাঁদের কথা আছে সে আয়াতের লেখায়। আগে থেকে কেউ কথা দিতে পারে না যে সেও তাঁদের জায়গায় দাঁড়াতে পারত। মানুষ যা পারে তা হলো চাওয়া। ৩:৮ আয়াতে মু'মিনরা দোয়া করেন, হিদায়াত দেওয়ার পর আল্লাহ যেন তাঁদের অন্তর বাঁকা হতে না দেন। এ দোয়া শান্ত দিনের, দরজায় কিছু এসে দাঁড়ানোর অনেক আগের।"
          }
        ]
      }
    ]
  },
  "33:15-16": {
    "sections": [
      {
        "h": {
          "en": "A Promise Older Than the Fear",
          "bn": "ভয়ের চেয়ে পুরোনো অঙ্গীকার"
        },
        "p": [
          {
            "en": "These two verses sit inside the account of the Trench. In 33:13 a party had asked the Prophet ﷺ for leave, saying our houses lie exposed, and the Qur'an answered that they did not; that request has its own article. Then 33:14 presses further: had the city been entered upon them from all its sides and fitnah been demanded of them, they would have given it and lingered only briefly. The next sentence turns to their past.",
            "bn": "আয়াত দুটি খন্দকের ঘটনার বর্ণনার ভেতরেই আছে। ৩৩:১৩ আয়াতে একদল লোক নবী ﷺ-এর কাছে অনুমতি চেয়েছিল, বলেছিল আমাদের ঘরগুলো অরক্ষিত। কুরআন জবাব দিয়েছিল, সেগুলো অরক্ষিত নয়। সেই অনুমতি চাওয়ার কাহিনি আলাদা প্রবন্ধে আছে। ৩৩:১৪ আয়াত আরও এক ধাপ এগোয়। শহরের চারদিক থেকে শত্রু ঢুকে পড়ে যদি তাদের কাছে ফিতনা দাবি করত, তারা তা দিয়েই দিত, দেরি করত সামান্যই। এরপরের বাক্য ফিরে তাকায় তাদের অতীতের দিকে।"
          },
          {
            "en": "Wa-laqad kanu 'ahadu llaha min qablu: and they had already pledged to Allah before. Ibn Kathir reads the verse as a reminder: Allah reminds them of what they had pledged to Him before this fear. At-Tabari names the subject plainly. Those who were asking the Messenger ﷺ for leave to depart, saying our houses lie exposed, had pledged to Allah before that not to turn their backs to their enemy, and they did not keep their pledge. The verse sets a promise made in safety beside a request made in fear.",
            "bn": "ওয়া লাকাদ কানূ আহাদুল্লাহা মিন কাবলু: অথচ তারা আগেই আল্লাহর সঙ্গে অঙ্গীকার করেছিল। ইবন কাসীর আয়াতটিকে পড়েন স্মরণ করিয়ে দেওয়া হিসেবে। এই ভয় আসার আগে তারা আল্লাহকে যে কথা দিয়েছিল, আল্লাহ তা তাদের মনে করিয়ে দিচ্ছেন। তাবারী কারা, সেটা সরাসরি বলে দেন। যারা রাসূল ﷺ-এর কাছে চলে যাওয়ার অনুমতি চাইছিল আর বলছিল আমাদের ঘর অরক্ষিত, তারাই এর আগে আল্লাহর কাছে অঙ্গীকার করেছিল যে শত্রুকে পিঠ দেখাবে না। সে অঙ্গীকার তারা রাখেনি। নিরাপদ সময়ের এক প্রতিশ্রুতিকে আয়াতটি দাঁড় করায় ভয়ের সময়ের এক আবদারের পাশে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Pledge Contained",
          "bn": "অঙ্গীকারে কী ছিল"
        },
        "p": [
          {
            "en": "La yuwalluna l-adbar: they would not turn their backs. Al-Baghawi glosses it as not turning their backs on their enemy, that is, not breaking in rout. Ibn Kathir hears two promises in it: that they would not turn their backs, and would not flee from the advancing line. Al-Muyassar widens it: these men, he says, had pledged to Allah, at the hand of His Messenger, that they would not flee if they were present at war, and would not hang back when called to jihad. Then they betrayed their pledge.",
            "bn": "লা ইউওয়াল্লূনাল আদবার: তারা পিঠ ফেরাবে না। বাগাভীর ব্যাখ্যায় এর মানে শত্রুর সামনে পিঠ না দেখানো, অর্থাৎ হেরে গিয়ে ছত্রভঙ্গ না হওয়া। ইবন কাসীর এর ভেতরে দুটি প্রতিশ্রুতি শোনেন: পিঠ ফেরাবে না, আর এগিয়ে আসা শত্রুসারি থেকে পালাবে না। মুয়াসসার পরিসরটা বড় করেন। তাঁর ভাষায় এরা আল্লাহর রাসূলের হাতে আল্লাহর কাছে অঙ্গীকার করেছিল: যুদ্ধে উপস্থিত থাকলে পালাবে না, জিহাদের ডাক এলে পিছিয়ে থাকবে না। তারপর তারা নিজেদের অঙ্গীকারের খেয়ানত করে।"
          },
          {
            "en": "Min qablu, before, leaves the time open, and the commentators fill it in differently. Al-Baghawi and al-Muyassar say before the expedition of the Trench. Al-Qurtubi narrows the window: before the Trench and after Badr. Ibn Kathir measures it by a feeling rather than a date: before this fear. At-Tabari says only before that, meaning before they asked leave. Which window is right depends on who the pledgers were, and that is exactly where the reports part company.",
            "bn": "মিন কাবলু, অর্থাৎ আগে। কতটা আগে, শব্দটি তা খোলা রাখে, আর তাফসীরকারেরা ফাঁকটা ভরেন নানাভাবে। বাগাভী ও মুয়াসসার বলেন, খন্দক অভিযানের আগে। কুরতুবী সময়টা আরও সরু করেন: খন্দকের আগে, বদরের পরে। ইবন কাসীর মাপেন তারিখ দিয়ে নয়, অনুভূতি দিয়ে: এই ভয়ের আগে। তাবারী শুধু বলেন, তার আগে, মানে অনুমতি চাওয়ার আগে। কোন সময়টা ঠিক, তা নির্ভর করে অঙ্গীকারকারীরা কারা ছিল তার উপর। আর ঠিক সেখানেই বর্ণনাগুলো আলাদা পথে চলে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Answers to Who Pledged",
          "bn": "কারা কথা দিয়েছিল, তিন জবাব"
        },
        "p": [
          {
            "en": "The first answer comes from Yazid ibn Ruman. At-Tabari relays it through Ibn Ishaq, and al-Qurtubi and al-Baghawi carry it as well: they were Banu Harithah, the clan who, together with Banu Salamah, had been on the point of losing heart on the day of Uhud. Al-Qurtubi and al-Baghawi add that when what came down about them came down, they pledged to Allah never to return to the like. At-Tabari's and al-Qurtubi's wording closes: so Allah reminded them of what they had given of themselves.",
            "bn": "প্রথম জবাব ইয়াযীদ ইবন রূমানের। তাবারী তা আনেন ইবন ইসহাকের সূত্রে, কুরতুবী ও বাগাভীতেও তা আছে। এরা ছিল বনু হারিসা, যে গোত্র উহুদের দিন বনু সালামার সঙ্গে মিলে প্রায় সাহস হারিয়ে ফেলেছিল। কুরতুবী ও বাগাভী যোগ করেন, তাদের ব্যাপারে যা নাযিল হওয়ার তা যখন নাযিল হল, তারা আল্লাহর কাছে অঙ্গীকার করল, আর কখনো এমনটি করবে না। তাবারী ও কুরতুবীর পাঠ শেষ হয় এভাবে: তারা নিজেদের পক্ষ থেকে যে কথা দিয়েছিল, আল্লাহ তা তাদের মনে করিয়ে দিলেন।"
          },
          {
            "en": "The second is Qatada's, found in at-Tabari, al-Qurtubi and al-Baghawi. There were people who had been absent from the battle of Badr. They saw the honour Allah had given the people of Badr and said: if Allah lets us witness a fight, we will surely fight. In at-Tabari's and al-Baghawi's wording, Allah then drove that fight to them, and at-Tabari adds: until it stood at the edge of Madinah.",
            "bn": "দ্বিতীয় জবাব কাতাদার। তাবারী, কুরতুবী ও বাগাভী তিনজনই তা আনেন। কিছু লোক বদর যুদ্ধে অনুপস্থিত ছিল। বদরের লোকদের আল্লাহ যে সম্মান দিয়েছিলেন, তা দেখে তারা বলেছিল: আল্লাহ যদি আমাদের কোনো লড়াইয়ে হাজির করেন, আমরা অবশ্যই লড়ব। তাবারী ও বাগাভীর পাঠে আছে, আল্লাহ তখন সেই লড়াই তাদের কাছে টেনে আনলেন। তাবারী যোগ করেন, শেষে তা এসে দাঁড়াল মদীনার এক প্রান্তে।"
          },
          {
            "en": "The third is from Muqatil and al-Kalbi, relayed by al-Qurtubi and al-Baghawi: they were the seventy men who pledged allegiance to the Prophet ﷺ on the night of al-'Aqabah. Both books carry with it, without a chain, an account of the terms he set that night; it is ungraded and is not quoted here. Al-Baghawi rejects the identification outright: this view is not acceptable, for the seventy at al-'Aqabah had no doubter among them, and no one who would say such words. The verse, he says, concerns people who pledged to fight and not flee, then broke it.",
            "bn": "তৃতীয় জবাব মুকাতিল ও কালবীর, কুরতুবী ও বাগাভী তা উদ্ধৃত করেন। এরা ছিল সেই সত্তরজন, যারা আকাবার রাতে নবী ﷺ-এর হাতে বাইআত করেছিল। দুই গ্রন্থেই এর সঙ্গে সেই রাতে তাঁর দেওয়া শর্তের একটি বিবরণ আছে, কোনো সনদ ছাড়া। বিবরণটির কোনো মান নির্ণয় করা নেই, তাই এখানে উদ্ধৃত করা হল না। বাগাভী এই মত সরাসরি নাকচ করেন: এ মত গ্রহণযোগ্য নয়, কারণ আকাবার সত্তরজনের মধ্যে কোনো সন্দেহকারী ছিল না, এমন কথা বলার মতো কেউও ছিল না। তাঁর মতে আয়াতটি তাদের নিয়ে, যারা লড়াই করার আর না পালানোর অঙ্গীকার করে পরে তা ভেঙেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Each Label Kept in Its Book",
          "bn": "প্রতিটি নাম তার নিজের গ্রন্থে"
        },
        "p": [
          {
            "en": "None of the tafsirs read for these two verses attaches a sound hadith to them, so who the pledgers were rests on these reports alone. Each label stays with its author. Al-Muyassar calls them these hypocrites, who had pledged at the hand of His Messenger before the Trench. At-Tabari keeps to the verse's own frame, those who asked leave saying our houses lie exposed, and adds, under the words it is mentioned, that the verse came down about Banu Harithah, for what they did at the Trench after what had come from them at Uhud.",
            "bn": "এই দুই আয়াতের জন্য পড়া কোনো তাফসীরই আয়াত দুটির সঙ্গে কোনো সহীহ হাদীস যুক্ত করে না। তাই অঙ্গীকারকারীরা কারা ছিল, সে প্রশ্ন দাঁড়িয়ে আছে কেবল এই বর্ণনাগুলোর উপর। প্রতিটি বিশেষণ থাকে তার বক্তার নামে। মুয়াসসার তাদের বলেন 'এই মুনাফিকরা', যারা খন্দকের আগে আল্লাহর রাসূলের হাতে অঙ্গীকার করেছিল। তাবারী আয়াতের নিজের কাঠামোর ভেতরেই থাকেন: যারা আমাদের ঘর অরক্ষিত বলে অনুমতি চাইছিল। তারপর 'উল্লেখ করা হয়' বলে তিনি যোগ করেন, আয়াতটি নাযিল হয়েছিল বনু হারিসা সম্পর্কে, উহুদে তাদের যা ঘটেছিল তার পর খন্দকে তারা যা করেছিল সে কারণে।"
          },
          {
            "en": "This article calls no named clan and no Companion a hypocrite. Yazid ibn Ruman's report itself points back to Uhud, and there the Qur'an, in 3:122, speaks of two parties among you who nearly lost heart, and closes the clause: and Allah was their protector. The article on 33:13 has already set the guard: a clan named in a report is not a verdict on every member of it. These two verses describe what a party did in one hour of one siege, and they license nothing against any living person or community, or against anyone's descendants.",
            "bn": "এই প্রবন্ধ কোনো নাম নেওয়া গোত্রকে বা কোনো সাহাবীকে মুনাফিক বলে না। ইয়াযীদ ইবন রূমানের বর্ণনা নিজেই উহুদের দিকে ইঙ্গিত করে। আর সেখানে কুরআন, ৩:১২২ আয়াতে, তোমাদের মধ্যকার দুটি দলের কথা বলে, যারা প্রায় সাহস হারিয়ে ফেলেছিল, আর বাক্যটি শেষ করে এভাবে: আল্লাহ ছিলেন তাদের অভিভাবক। ৩৩:১৩ আয়াতের প্রবন্ধ আগেই এই সীমা টেনে দিয়েছে: কোনো বর্ণনায় একটি গোত্রের নাম এলে তা সেই গোত্রের প্রত্যেকের বিরুদ্ধে রায় নয়। এই দুই আয়াত একটি অবরোধের এক মুহূর্তে একটি দলের কাজের বর্ণনা দেয়। কোনো জীবিত মানুষ বা সম্প্রদায়, কিংবা কারও বংশধরের বিরুদ্ধে কিছু করার অনুমতি এগুলো দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Pledge That Is Questioned",
          "bn": "যে অঙ্গীকারের জবাব দিতে হবে"
        },
        "p": [
          {
            "en": "Wa-kana 'ahdu llahi mas'ula: and a pledge to Allah is ever asked about. Al-Qurtubi and al-Baghawi both supply the unspoken word, mas'ulan 'anhu, asked about: the pledge is what is questioned, and the one who gave it answers. At-Tabari says it in a clause: Allah asks it of whoever gave it from himself. Al-Muyassar joins the asking to the reckoning: Allah will hold them to account and ask them about that pledge, for a pledge to Allah is asked about and reckoned.",
            "bn": "ওয়া কানা আহদুল্লাহি মাসঊলা: আর আল্লাহর সঙ্গে করা অঙ্গীকার সম্পর্কে জিজ্ঞাসা হবেই। কুরতুবী ও বাগাভী দুজনেই উহ্য শব্দটা জুড়ে দেন: মাসঊলান আনহু, যার সম্পর্কে জিজ্ঞেস করা হবে। প্রশ্ন হবে অঙ্গীকার নিয়ে, আর জবাব দেবে সে, যে তা দিয়েছিল। তাবারী একই কথা বলেন এক বাক্যে: যে নিজের পক্ষ থেকে এই কথা দিয়েছে, আল্লাহ তার কাছে তা চেয়ে নেবেন। মুয়াসসার জিজ্ঞাসার সঙ্গে হিসাবকে মিলিয়ে দেন। আল্লাহ তাদের হিসাব নেবেন, সেই অঙ্গীকার সম্পর্কে জিজ্ঞেস করবেন, কারণ আল্লাহর অঙ্গীকার নিয়ে প্রশ্ন হবে, হিসাবও হবে।"
          },
          {
            "en": "Ibn Kathir adds certainty: Allah will ask them about that pledge, and it cannot be otherwise. Al-Qurtubi, in the line he relays from Muqatil and al-Kalbi, sets the asking on the Day of Resurrection. As-Sa'di carries it to the moment of the question itself: He will ask them about that pledge and find they have broken it, so what then do they think of their Lord? 17:34 closes on nearly the same words about every pledge. The reply to 33:15 comes in 33:23, with those who kept theirs.",
            "bn": "ইবন কাসীর যোগ করেন নিশ্চয়তা: আল্লাহ তাদের সেই অঙ্গীকার সম্পর্কে জিজ্ঞেস করবেনই, অন্যথা হওয়ার নয়। কুরতুবী মুকাতিল ও কালবীর সূত্রে যে বর্ণনা আনেন, তাতে এই জিজ্ঞাসা কিয়ামতের দিন। সা'দী কথাটাকে নিয়ে যান ঠিক প্রশ্নের মুহূর্তে। তিনি তাদের সেই অঙ্গীকার সম্পর্কে জিজ্ঞেস করবেন, আর দেখবেন তারা তা ভেঙে ফেলেছে। তাহলে নিজেদের রব সম্পর্কে তাদের ধারণা কী? ১৭:৩৪ আয়াত প্রায় একই শব্দে শেষ হয়, সেখানে কথা সব অঙ্গীকার নিয়ে। ৩৩:১৫ আয়াতের জবাব আসে ৩৩:২৩ আয়াতে, যারা নিজেদের অঙ্গীকার রেখেছিল তাদের কথায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Flight That Profits Nothing",
          "bn": "যে পালানো কোনো কাজে আসে না"
        },
        "p": [
          {
            "en": "Then the Prophet ﷺ is told what to say. At-Tabari names the audience: say, O Muhammad, to those who ask your leave to depart and say our houses lie exposed. Fleeing will not profit you if you flee from death or killing, he explains, because that, or whichever of the two Allah has written, will reach you in every case, whether you dislike it or love it. Al-Qurtubi and al-Baghawi give the reason in a line: whoever's term has come dies or is killed, so fleeing is of no use.",
            "bn": "এরপর নবী ﷺ-কে বলে দেওয়া হয় কী বলতে হবে। তাবারী শ্রোতাদের চিনিয়ে দেন: হে মুহাম্মাদ, তাদের বলুন, যারা আপনার কাছ থেকে চলে যাওয়ার অনুমতি চায় আর বলে আমাদের ঘর অরক্ষিত। তাঁর ব্যাখ্যায়, মৃত্যু বা নিহত হওয়া থেকে পালালে পালানো কোনো কাজে আসবে না। কারণ এ দুটির যেটা আল্লাহ লিখে রেখেছেন, তা সব অবস্থায় তোমাদের কাছে পৌঁছাবে, তোমরা তা অপছন্দ কর বা পছন্দ কর। কুরতুবী ও বাগাভী কারণটা দেন এক কথায়: যার নির্ধারিত সময় এসে গেছে, সে হয় মারা যায়, নয় নিহত হয়। তাই পালিয়ে লাভ নেই।"
          },
          {
            "en": "Ibn Kathir carries it further. Their flight, he says, neither delays their appointed terms nor lengthens their lives; it may even be the cause of their being taken sooner, and suddenly. Al-Muyassar addresses them directly, inside the verse's own setting: fleeing from the battle for fear of death or killing will not profit you, for it does not put off your terms. The same truth about appointed terms is drawn out under 4:78, 62:8 and 2:243, and is not repeated here.",
            "bn": "ইবন কাসীর কথাটা আরও এগিয়ে নেন। তাঁর মতে এই পালানো তাদের নির্ধারিত সময় পিছিয়ে দেয় না, আয়ুও বাড়ায় না। বরং হয়তো সেটাই হয়ে দাঁড়ায় আগেভাগে, অতর্কিতে পাকড়াও হওয়ার কারণ। মুয়াসসার আয়াতের নিজের প্রেক্ষাপটেই তাদের সরাসরি সম্বোধন করেন: মৃত্যু বা নিহত হওয়ার ভয়ে রণক্ষেত্র থেকে পালানো তোমাদের কোনো উপকার করবে না, কারণ তা তোমাদের নির্ধারিত সময় পিছিয়ে দেয় না। নির্ধারিত সময়ের এই সত্য ৪:৭৮, ৬২:৮ ও ২:২৪৩ আয়াতের আলোচনায় বিস্তারিত এসেছে। এখানে তা আর দোহরানো হল না।"
          }
        ]
      },
      {
        "h": {
          "en": "When Every Means Gives Way",
          "bn": "যখন সব উপায় ফুরিয়ে যায়"
        },
        "p": [
          {
            "en": "As-Sa'di reads the command as a reproach: say it to them, blaming their flight and telling them it gains them nothing. He then brings in the words of 3:154, that had they stayed in their houses, those for whom killing was written would have gone out to where they would lie; that verse has its own article. His freshest line follows. Means are of benefit when decree and qadar do not oppose them; when decree and qadar come, every means vanishes, and every device a person thought would save him comes to nothing.",
            "bn": "সা'দী এই আদেশে তিরস্কার দেখেন: পালানোর জন্য দোষ ধরে তাদের বলুন, আর জানিয়ে দিন যে এতে তাদের কোনো লাভ নেই। তারপর তিনি ৩:১৫৪ আয়াতের কথাগুলো টেনে আনেন: তারা ঘরে থেকে গেলেও যাদের জন্য নিহত হওয়া লেখা ছিল, তারা নিজেরাই বেরিয়ে যেত সেই জায়গায়, যেখানে তারা লুটিয়ে পড়বে। সে আয়াতের আলাদা প্রবন্ধ আছে। এরপর আসে তাঁর সবচেয়ে তাজা কথা। উপায়-উপকরণ কাজে আসে, যতক্ষণ কাযা ও কদর তার বিপরীতে না দাঁড়ায়। কাযা ও কদর এসে গেলে সব উপায় মিলিয়ে যায়, আর মানুষ যে কৌশলকে বাঁচার পথ ভেবেছিল, তা অকেজো হয়ে পড়ে।"
          },
          {
            "en": "The verse that follows, 33:17, closes the same door from the other side: say, who is it that can protect you from Allah if He intends for you an ill, or intends for you a mercy? And they will not find for themselves besides Allah any protector or any helper. Ibn Kathir's gloss is brief: they have no one but Allah to answer their cry. Those who ran imagined a shelter elsewhere; 33:17 says there is none.",
            "bn": "পরের আয়াত ৩৩:১৭ অন্য দিক থেকে একই দরজা বন্ধ করে দেয়: বলুন, আল্লাহ যদি তোমাদের অকল্যাণ চান, কিংবা তোমাদের প্রতি রহমত চান, তবে তাঁর হাত থেকে কে তোমাদের রক্ষা করবে? আর তারা আল্লাহ ছাড়া নিজেদের জন্য কোনো অভিভাবক বা সাহায্যকারী পাবে না। ইবন কাসীরের ব্যাখ্যা ছোট: তাদের ডাকে সাড়া দেওয়ার মতো আল্লাহ ছাড়া আর কেউ নেই। যারা পালাচ্ছিল, তারা ভেবেছিল আশ্রয় অন্য কোথাও মিলবে। ৩৩:১৭ জানিয়ে দেয়, তেমন আশ্রয় নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "How Long Is a Little",
          "bn": "সামান্য মানে কতটুকু"
        },
        "p": [
          {
            "en": "Wa-idhan la tumatta'una illa qalila: and then you would be given enjoyment only a little. How little? At-Tabari relays ar-Rabi' ibn Khuthaym through several chains, all by way of Abu Razin: until their terms, in one wording; what lies between them and their terms, in another. Qatada, in at-Tabari, widens it: the whole of this world is little. Al-Baghawi joins the two: after the flight you enjoy only the span of your terms, and that is little. Al-Qurtubi adds a line: and all that is coming is near.",
            "bn": "ওয়া ইযান লা তুমাত্তাঊনা ইল্লা কালীলা: আর তখন তোমাদের ভোগ করতে দেওয়া হবে সামান্যই। সামান্য মানে কতটুকু? তাবারী একাধিক সূত্রে, সবগুলোই আবু রাযীনের মাধ্যমে, রাবী' ইবন খুসাইমের কথা আনেন। এক পাঠে: তাদের নির্ধারিত সময় পর্যন্ত। আরেক পাঠে: তাদের আর তাদের নির্ধারিত সময়ের মাঝখানে যেটুকু। তাবারীতে কাতাদা পরিসরটা বড় করেন: গোটা দুনিয়াটাই সামান্য। বাগাভী দুই কথাকে মেলান: পালানোর পর তোমরা ভোগ করবে শুধু তোমাদের আয়ুর মেয়াদটুকু, আর তা সামান্য। কুরতুবী একটি বাক্য যোগ করেন: যা কিছু আসছে, তা কাছেই।"
          },
          {
            "en": "Others measure the little against the Hereafter. Al-Muyassar: if you flee, you will enjoy this world only to the measure of your limited lives, a very short time beside the Hereafter. Ibn Kathir reads the little as the time after the flight and cites 4:77: the enjoyment of this world is little, and the Hereafter is better for whoever fears Allah. As-Sa'di weighs what the runner gains: an enjoyment not worth your flight, your leaving Allah's command, and your losing the everlasting enjoyment of unending bliss.",
            "bn": "অন্যরা এই সামান্যকে মাপেন আখিরাতের পাশে রেখে। মুয়াসসার বলেন, পালালে তোমরা দুনিয়া ভোগ করবে শুধু তোমাদের সীমিত আয়ুর মাপে, আর আখিরাতের তুলনায় তা খুবই অল্প সময়। ইবন কাসীর সামান্যকে পড়েন পালানোর পরের সময় হিসেবে, আর উদ্ধৃত করেন ৪:৭৭: দুনিয়ার ভোগ সামান্য, আর যে তাকওয়া অবলম্বন করে তার জন্য আখিরাতই উত্তম। সা'দী ওজন করে দেখেন পলাতকের হাতে আসলে কী আসে। এমন এক ভোগ, যা তোমাদের পালানো, আল্লাহর আদেশ ছেড়ে দেওয়া আর অফুরন্ত নিয়ামতের চিরস্থায়ী ভোগ হাতছাড়া করার যোগ্য নয়।"
          },
          {
            "en": "The small word idhan carries a point of grammar. Al-Qurtubi gives the rule: at the head of a sentence idhan puts the verb in the subjunctive, as in idhan ukrimaka; after waw or fa it may be left idle or made to govern. Here tumatta'una stays raised, and at-Tabari explains why: with the waw, idhan counts as if placed after the verb, as though it said, and if they fled they would enjoy only a little, then. Al-Qurtubi also records la yumatta'una, with ya, from Ya'qub al-Hadrami via as-Saji, and la tumatta'u in the subjunctive in some narrations.",
            "bn": "ছোট্ট শব্দ ইযান এখানে ব্যাকরণের একটি প্রশ্ন তোলে। কুরতুবী নিয়মটা বলেন: বাক্যের শুরুতে বসলে ইযান পরের ক্রিয়াকে নসব দেয়, যেমন ইযান উকরিমাকা। আগে ওয়াও বা ফা থাকলে তাকে অকার্যকর রাখা যায়, আবার কার্যকরও করা যায়। এখানে তুমাত্তাঊনা রফা অবস্থায় আছে, আর তাবারী কারণ বলেন। ওয়াও থাকায় ইযান যেন ক্রিয়ার পরে বসেছে, যেন বলা হচ্ছে: আর পালালে তারা সামান্যই ভোগ করবে, তখন। কুরতুবী দুটি পাঠও জানান। সাজীর সূত্রে ইয়াকুব আল-হাদরামী থেকে ইয়া দিয়ে লা ইউমাত্তাঊনা, আর কিছু বর্ণনায় নসব অবস্থায় লা তুমাত্তাঊ।"
          }
        ]
      },
      {
        "h": {
          "en": "Promises Made Far From Danger",
          "bn": "বিপদ থেকে দূরে দেওয়া কথা"
        },
        "p": [
          {
            "en": "The reader of these verses stands at no trench, and they give no ruling on battle for anyone today. What carries across is the shape of the moment. A promise is easy to make while the test is far off: a wish spoken after someone else's victory, in one report, or a resolve taken after one's own near failure, in another. The verse does not weigh how sincere the promise felt when it was made. It says only that the promise will be asked about.",
            "bn": "এই আয়াতগুলোর পাঠক আজ কোনো পরিখার পাশে দাঁড়িয়ে নেই, আর আজকের কারও জন্য যুদ্ধ নিয়ে কোনো বিধান এগুলো দেয় না। যা পার হয়ে আসে, তা সেই মুহূর্তটার গড়ন। পরীক্ষা দূরে থাকলে কথা দেওয়া সহজ। একটি বর্ণনায় তা অন্যের বিজয় দেখে মুখে আসা এক আকাঙ্ক্ষা, আরেকটি বর্ণনায় নিজের প্রায়-ব্যর্থতার পর নেওয়া এক সংকল্প। দেওয়ার সময় কথাটা কতটা আন্তরিক মনে হয়েছিল, আয়াত তা মাপে না। আয়াত শুধু বলে, এর জবাব দিতে হবে।"
          },
          {
            "en": "The second verse speaks to the fear that breaks such promises. Running from what is written, at-Tabari says, adds nothing to a life or its term; the runner enjoys this world only until the time already written for him. As-Sa'di's question stays with the reader after the siege lifts: what do they think of their Lord? Whatever a person has pledged to Allah, in hard years or easy ones, these verses ask that it be kept even when keeping it begins to cost.",
            "bn": "দ্বিতীয় আয়াত কথা বলে সেই ভয়ের সঙ্গে, যা এমন প্রতিশ্রুতি ভাঙিয়ে দেয়। তাবারী বলেন, লেখা জিনিস থেকে পালালে আয়ু বা নির্ধারিত সময়ে কিছুই যোগ হয় না। পলাতক দুনিয়া ভোগ করে কেবল সেই সময় পর্যন্ত, যা তার জন্য আগেই লেখা হয়ে আছে। অবরোধ উঠে যাওয়ার পরও সা'দীর প্রশ্নটা পাঠকের সঙ্গে থেকে যায়: নিজেদের রব সম্পর্কে তাদের ধারণা কী? কঠিন বছরে হোক বা সহজ বছরে, আল্লাহকে যে কথাই দেওয়া হোক, এই আয়াতগুলো চায় তা রাখা হোক, রাখতে গিয়ে দাম দিতে হলেও।"
          }
        ]
      }
    ]
  },
  "33:18": {
    "sections": [
      {
        "h": {
          "en": "Set in the Siege",
          "bn": "ঘেরাওয়ের দিনের আয়াত"
        },
        "p": [
          {
            "en": "Sūra al-Ahzab opens onto the Battle of the Trench, when allied armies had pressed Madina to a siege. Ma'arif al-Qur'an reads the run of verses before this one as an exposure of the hypocrites: first their claim that Allah and His Messenger ﷺ had promised them only delusion, then two groups who were part of the defence in name only. One group called out, O people of Yathrib, there is no place for you, so go back (33:13). Verse eighteen turns to a quieter sabotage.",
            "bn": "সূরা আহযাব শুরু হয় খন্দকের যুদ্ধ দিয়ে, যখন মিত্রবাহিনী মদীনাকে ঘেরাও করে ফেলেছিল। মাআরিফুল কুরআন এ আয়াতের আগের আয়াতগুলোকে মুনাফিকদের মুখোশ খোলা হিসেবে পড়ে। প্রথমে তাদের দাবি, আল্লাহ ও তাঁর রাসূল ﷺ তাদের ধোঁকা ছাড়া কিছুই দেননি। তারপর দুটি দল, যারা প্রতিরক্ষায় ছিল কেবল নামেই। একটি দল হাঁক দিল, হে ইয়াসরিববাসী, তোমাদের এখানে থাকার জায়গা নেই, ফিরে যাও (৩৩:১৩)। আঠারো নম্বর আয়াত ফেরে আরও চুপচাপ এক অন্তর্ঘাতের দিকে।"
          },
          {
            "en": "The verse itself falls into two movements. Already Allah knows the hinderers among you, and those who say to their brothers, Come to us; and they do not come to the fight except a little (33:18). The first names a kind of person; the second quotes their whispered invitation; the closing clause measures what they actually contribute. The commentators read each part against the siege, and together they draw a precise anatomy of how fear and faithlessness behave when an effort turns costly.",
            "bn": "আয়াতটি দুই ভাগে এগোয়। আল্লাহ তোমাদের মধ্যকার বাধাদানকারীদের ভালো করেই জানেন, আর তাদেরও, যারা নিজেদের ভাইদের বলে, আমাদের কাছে চলে এসো; আর তারা যুদ্ধে আসে সামান্যই (৩৩:১৮)। প্রথম অংশ এক ধরনের মানুষকে চিনিয়ে দেয়। দ্বিতীয় অংশ তাদের ফিসফিসে ডাকটা তুলে ধরে। শেষ অংশ মেপে দেখায়, তারা আসলে কতটুকু দেয়। তাফসীরকারেরা প্রতিটি অংশ ঘেরাওয়ের পটভূমিতে পড়েন। সব মিলিয়ে ফুটে ওঠে এক নিখুঁত ছবি: কোনো কাজে যখন দাম দিতে হয়, তখন ভয় আর ঈমানহীনতা কেমন আচরণ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Men Who Sapped Resolve",
          "bn": "যারা মনোবল ভাঙত"
        },
        "p": [
          {
            "en": "At-Tabari takes al-muʿawwiqīn as those who hold people back from the Messenger ﷺ, steering them away from standing with him in the fight, out of hypocrisy and a wish to dishearten the Muslims from Islam itself. Al-Qurtubi fixes the word's root. It comes, he says, from ʿāqanī ʿan kadhā, he turned me away from such a thing, and the form ʿawwaqa carries intensity, the act done again and again. The plain sense of al-ʿawq, he adds, is prevention and diversion: to block a man and steer him off his course.",
            "bn": "তাবারী আল-মুআওয়িকীন বলতে বোঝেন তাদের, যারা মানুষকে রাসূল ﷺ-এর কাছ থেকে টেনে রাখে, যুদ্ধে তাঁর পাশে দাঁড়ানো থেকে সরিয়ে দেয়, আর তা করে মুনাফিকি থেকে এবং মুসলিমদের ইসলাম থেকেই নিরুৎসাহ করার মতলবে। কুরতুবী শব্দটির মূল ধরিয়ে দেন। তিনি বলেন, এটি এসেছে 'আ-কানী আন কাযা' থেকে, মানে সে আমাকে কোনো কিছু থেকে ফিরিয়ে দিল। আর 'আওয়াকা' গড়নটি জোর বহন করে, কাজটা বারবার করার অর্থ। আল-আওক কথাটার সোজা মানে, তিনি যোগ করেন, বাধা দেওয়া আর সরিয়ে দেওয়া: কাউকে আটকে তার পথ থেকে ঘুরিয়ে দেওয়া।"
          },
          {
            "en": "The other commentators reach for near-synonyms that fill out the portrait. As-Sa'di pairs the word with al-mukhadhilīn, those who spread discouragement, and notes that they hold people back from going out at all. Al-Baghawi reads al-muʿawwiqīn as al-muthabbiṭīn, the ones who weigh others down and damp their will. Al-Muyassar keeps the same sense: they dishearten people from striving in the path of Allah. Across all of them the figure is not the loud traitor but the man who drains the resolve out of those around him.",
            "bn": "বাকি তাফসীরকারেরা কাছাকাছি প্রতিশব্দ এনে ছবিটা পূর্ণ করেন। সা'দী শব্দটির সঙ্গে জোড়েন আল-মুখাযযিলীন, মানে যারা মানুষের মনে হতাশা ছড়ায়, আর বলেন, তারা মানুষকে বেরোনো থেকেই আটকে রাখে। বাগভী আল-মুআওয়িকীন পড়েন আল-মুসাব্বিতীন অর্থে, যারা অন্যের মন ভারী করে দেয় আর তার উদ্যম নিভিয়ে দেয়। মুয়াসসার একই অর্থ রাখেন: তারা মানুষকে আল্লাহর পথে চেষ্টা-সংগ্রাম থেকে নিরুৎসাহ করে। সবার বর্ণনায় লোকটা উঁচু গলার বিশ্বাসঘাতক নয়, বরং সেই মানুষ, যে চারপাশের লোকের মনোবল শুষে নেয়।"
          },
          {
            "en": "Two details sharpen the charge. The verb is intensive, so this is not one slip of cowardice but a settled habit of pulling others down. And the Qur'an places them minkum, among you, inside the believing ranks rather than across the trench with the enemy. That is what makes the hindrance dangerous. It wears the dress of counsel, comes from a familiar face, and reaches a brother's ear before the louder dangers outside the wall ever could.",
            "bn": "দুটি খুঁটিনাটি অভিযোগটাকে আরও ধারালো করে। ক্রিয়াটি জোরালো গড়নের, তাই এটা ভীরুতার একবারের হোঁচট নয়, বরং অন্যকে টেনে নামানোর পাকা অভ্যাস। আর কুরআন তাদের রাখে 'মিনকুম', তোমাদের মধ্যেই: পরিখার ওপারে শত্রুর কাতারে নয়, মুমিনদের কাতারের ভেতরে। এ কারণেই এ বাধা এত বিপজ্জনক। এটা আসে উপদেশের পোশাকে, চেনা মুখ থেকে, আর দেয়ালের বাইরের উঁচু গলার বিপদ পৌঁছানোর আগেই ভাইয়ের কানে পৌঁছে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Whispered Come Over",
          "bn": "ফিসফিসিয়ে ডাকা"
        },
        "p": [
          {
            "en": "Halumma ilaynā means simply, come over to us. At-Tabari fills in the rest of the sentence as the hinderers meant it: come to us, leave Muhammad, do not stand with him at his post, for we fear you will be destroyed when he is. Ibn Kathir hears the same pull toward comfort, come to where we are, to our ease in the shade and the fruit. As-Sa'di reads the call as return to us, the very word the deserters used in verse thirteen, O people of Yathrib, so go back (33:13).",
            "bn": "হালুম্মা ইলাইনা মানে সোজা কথায়, আমাদের কাছে চলে এসো। বাধাদানকারীরা কথাটা যেভাবে বোঝাত, তাবারী বাক্যের বাকিটা সেভাবে ভরে দেন: আমাদের কাছে এসো, মুহাম্মাদকে ছাড়ো, তাঁর পাশে তাঁর ঘাঁটিতে দাঁড়িয়ো না, কারণ আমাদের ভয় হয়, তিনি ধ্বংস হলে তোমরাও তাঁর সঙ্গে ধ্বংস হবে। ইবন কাসীরও এতে আরামের দিকে একই টান শুনতে পান: আমরা যেখানে আছি সেখানে চলে এসো, ছায়া আর ফলমূলের আরামে। সা'দী ডাকটাকে পড়েন 'ফিরে এসো' অর্থে, ঠিক যে কথা পলাতকেরা তেরো নম্বর আয়াতে বলেছিল: হে ইয়াসরিববাসী, ফিরে যাও (৩৩:১৩)।"
          },
          {
            "en": "Al-Qurtubi pauses on the word itself. Halumma, he notes, is the usage of the people of the Hijaz, who keep one form whether they address a man, a woman, or a crowd; other Arabs say halummū to a group and halummī to a woman. He traces it to hā, a particle of drawing attention, joined to lum, with the vowel then lightened, and he glosses its meaning as aqbil, come forward. A small word, and the commentator weighs it, because everything turns on where that beckoning hand points.",
            "bn": "কুরতুবী শব্দটার ওপরেই একটু থামেন। তিনি বলেন, হালুম্মা হিজাযবাসীদের ব্যবহার: তারা পুরুষ, নারী বা দল, যাকেই ডাকুক, একই রূপ রাখে; অন্য আরবরা দলকে বলে হালুম্মূ আর নারীকে হালুম্মী। তাঁর মতে শব্দটির উৎস 'হা', যা মনোযোগ টানার অব্যয়, তার সঙ্গে 'লুম' জুড়ে, পরে উচ্চারণ হালকা করা হয়েছে। এর অর্থ তিনি বলেন 'আকবিল', মানে এগিয়ে এসো। ছোট্ট একটা শব্দ, তবু তাফসীরকার তা মেপে দেখেন, কারণ ইশারার হাতটা কোন দিকে ডাকছে, সবকিছু তার উপরই নির্ভর করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Voices Were These",
          "bn": "কাদের মুখের কথা"
        },
        "p": [
          {
            "en": "Al-Qurtubi notes that the verse may describe two sets of people: those who hold back, and those who call others away. On the identity of the callers he records three views, and keeps them as views. The first: they are the hypocrites, who told the Muslims that Muhammad and his companions were no more than a morsel for the eating, a doomed man and whoever stood with him, so come over to us. At-Tabari and al-Baghawi carry the same report from Qatada, in his blunt image of the morsel.",
            "bn": "কুরতুবী বলেন, আয়াতটি হয়তো দুই ধরনের মানুষের কথা বলছে: যারা নিজেরা পিছিয়ে থাকে, আর যারা অন্যদের ডেকে সরিয়ে নেয়। যারা ডাকছিল তারা কারা, এ নিয়ে তিনি তিনটি মত এনেছেন, আর তিনটিকে মত হিসেবেই রেখেছেন। প্রথম মত: তারা মুনাফিক। তারা মুসলিমদের বলত, মুহাম্মাদ আর তাঁর সঙ্গীরা তো এক গ্রাস খাবার মাত্র, ধ্বংস হতে চলা এক লোক আর তার সঙ্গে যারা আছে; তাই আমাদের কাছে চলে এসো। তাবারী ও বাগভী কাতাদা থেকে একই বর্ণনা এনেছেন, গ্রাসের সেই কাটা-কাটা উপমাসহ।"
          },
          {
            "en": "The second view makes the callers the Jews of Banu Qurayza, who said to their allies among the hypocrites, come over to us, part from Muhammad, for he is doomed, and if Abu Sufyan wins he will leave none of you alive. Al-Baghawi tells it more fully on the authority of Muqatil: the Jews sent word asking why the hypocrites would throw their lives away, you are our brothers and neighbours, come to us. So Abdullah ibn Ubayy and his circle turned to the believers to unsettle them, and the believers only grew in faith.",
            "bn": "দ্বিতীয় মতে, যারা ডাকছিল তারা বনু কুরাইযার ইহুদি। তারা মুনাফিকদের মধ্যে নিজেদের মিত্রদের বলত, আমাদের কাছে চলে এসো, মুহাম্মাদকে ছাড়ো, সে তো ধ্বংস হতে চলেছে, আর আবু সুফিয়ান জিতলে তোমাদের একজনকেও বাঁচিয়ে রাখবে না। বাগভী মুকাতিলের সূত্রে ঘটনাটা আরও বিস্তারিত বলেন: ইহুদিরা খবর পাঠাল, তোমরা কেন নিজেদের জান খোয়াবে? তোমরা তো আমাদের ভাই আর প্রতিবেশী, আমাদের কাছে চলে এসো। তখন আবদুল্লাহ ইবন উবাই আর তার দলবল মুমিনদের মন টলাতে তাদের দিকে ফিরল, আর তাতে মুমিনদের ঈমান উল্টো আরও বেড়ে গেল।"
          },
          {
            "en": "The third view, from Ibn Zayd, is a single scene rather than a party. On the day of the Confederates a man left the Prophet ﷺ and found his own brother at ease with roast meat, bread and drink. He said, you sit here while the Messenger ﷺ is among the spears and swords? The brother answered, come over to this instead; Muhammad will not come through it. The man refused, swore he would report it to the Prophet ﷺ, and went. At-Tabari and al-Qurtubi relate that he found Jibril had already brought down this very verse.",
            "bn": "তৃতীয় মত, ইবন যায়দের বর্ণনায়, কোনো দল নয়, বরং একটিমাত্র দৃশ্য। আহযাবের দিনে এক লোক নবী ﷺ-এর কাছ থেকে ফিরে এসে দেখল তার নিজের ভাই আয়েশ করছে ভুনা গোশত, রুটি আর পানীয় নিয়ে। সে বলল, তুমি এখানে বসে, আর রাসূল ﷺ বর্শা আর তলোয়ারের মাঝে? ভাই জবাব দিল, বরং এর কাছে চলে এসো; মুহাম্মাদ এ থেকে বেরোতে পারবে না। লোকটি রাজি হলো না, কসম খেল যে সে নবী ﷺ-কে এ কথা জানাবে, আর রওনা দিল। তাবারী ও কুরতুবী বলেন, সে গিয়ে দেখল জিবরীল এরই মধ্যে এই আয়াতটিই নামিয়ে এনেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Present, But Barely Fighting",
          "bn": "যুদ্ধে আসে সামান্যই"
        },
        "p": [
          {
            "en": "The closing clause weighs their worth to the fight. Al-Baghawi glosses al-baʾs plainly as war, and the verse says they do not come to it except a little. At-Tabari explains that even when they turn up, it is only taʿdhīr, a token appearance to make an excuse and to shield themselves from the believers' blame. Al-Muyassar sharpens the motive: they attend the fighting only rarely, and then for show, for a name, and from fear of being exposed as absent.",
            "bn": "শেষ অংশটি মাপে যুদ্ধে তাদের দাম কতটুকু। বাগভী আল-বাস শব্দের সোজা মানে দেন যুদ্ধ, আর আয়াত বলছে তারা তাতে আসে সামান্যই। তাবারী বোঝান, তারা যখন হাজিরও হয়, সেটা নিছক 'তাজির', মানে অজুহাত বানাতে আর মুমিনদের ভর্ৎসনা থেকে নিজেদের বাঁচাতে লোক-দেখানো উপস্থিতি। মুয়াসসার মতলবটা আরও স্পষ্ট করেন: তারা যুদ্ধে আসে কালেভদ্রে, তাও লোক-দেখানোর জন্য, নাম কুড়ানোর জন্য, আর গরহাজির বলে ধরা পড়ার ভয়ে।"
          },
          {
            "en": "Two commentators turn the little back on the reader. Al-Baghawi adds a line that lifts the verse above mere blame: had that little been done for Allah, it would have counted as much. The problem was never the quantity of the effort but the heart behind it. Al-Qurtubi gives the reasons they held back: fear of death, and the wish to be seen, for the little they did was for show and reputation rather than for the sake of Allah.",
            "bn": "দুই তাফসীরকার এই 'সামান্য' কথাটা পাঠকের দিকেই ঘুরিয়ে দেন। বাগভী এমন একটা কথা জোড়েন যা আয়াতটাকে নিছক দোষারোপের ওপরে তোলে: ওই সামান্যটুকুও যদি আল্লাহর জন্য হতো, তবে তা অনেক বলে গণ্য হতো। সমস্যাটা কখনোই চেষ্টার পরিমাণ ছিল না, ছিল তার পেছনের অন্তর। কুরতুবী তাদের পিছিয়ে থাকার কারণ দেন: মৃত্যুর ভয়, আর লোকের চোখে পড়ার শখ। কারণ যতটুকু তারা করত তা ছিল দেখানো আর নাম কুড়ানোর জন্য, আল্লাহর সন্তুষ্টির জন্য নয়।"
          },
          {
            "en": "As-Sa'di gathers the clause into a single judgement. These, he says, are the keenest of all people to stay behind, because the thing that would drive a believer forward, faith and patient endurance, is missing in them, while the thing that drives a man to cowardice, hypocrisy and the absence of faith, is fully present. The little they offer is not a lapse in otherwise willing servants. It is the most their hearts can spare.",
            "bn": "সা'দী এ অংশটুকু এক রায়ে গুছিয়ে আনেন। তিনি বলেন, পিছিয়ে থাকার আগ্রহ এদের মতো আর কারও নেই। কারণ যে জিনিস একজন মুমিনকে সামনে ঠেলে দেয়, অর্থাৎ ঈমান আর সবর, তা তাদের মধ্যে নেই; আর যে জিনিস মানুষকে ভীরু বানায়, অর্থাৎ মুনাফিকি আর ঈমানের অভাব, তা তাদের মধ্যে পুরোপুরি আছে। তারা যে সামান্যটুকু দেয়, তা মনেপ্রাণে রাজি কোনো বান্দার সাময়িক ত্রুটি নয়। ওটুকুই তাদের অন্তর বড়জোর দিতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Known Before It Was Reported",
          "bn": "খবর আসার আগেই জানা"
        },
        "p": [
          {
            "en": "The verse opens, not with an accusation to the Prophet ﷺ, but with a statement about Allah's knowledge: qad yaʿlamu Allah, already Allah knows the hinderers among you. As-Sa'di reads the whole verse as a threat and a warning aimed straight at the discouragers. The hindrance was done in low voices, in private tents, under the cover of concern for a brother's safety. The answer does not come from the ranks catching them out. It comes from above, naming the thing exactly as it was done.",
            "bn": "আয়াতটি শুরু হয় নবী ﷺ-এর কাছে কোনো নালিশ দিয়ে নয়, বরং আল্লাহর জ্ঞানের ঘোষণা দিয়ে: কাদ ইয়া'লামুল্লাহ, আল্লাহ তোমাদের মধ্যে বাধাদানকারীদের আগেই জানেন। সা'দীর চোখে গোটা আয়াতটা মনোবল ভাঙানো এই লোকদের প্রতি সরাসরি এক হুমকি আর হুঁশিয়ারি। বাধা দেওয়ার কাজটা চলছিল নিচু গলায়, আড়ালের তাঁবুতে, ভাইয়ের নিরাপত্তার চিন্তার ছদ্মবেশে। কাতারের লোকেরা তাদের হাতেনাতে ধরেনি; জবাব এসেছে ওপর থেকে, কাজটা যেভাবে হয়েছিল ঠিক সেভাবেই তার নাম ধরে।"
          },
          {
            "en": "The scene Ibn Zayd reported makes the point vivid. The faithful brother hurried off to tell the Prophet ﷺ what he had heard, and arrived to learn that Jibril had already come down with this verse. Human report was overtaken by divine knowledge. Whatever the hinderers murmured and to whomever, it was logged before any witness could carry it. That is the quiet terror and the quiet mercy of the line: nothing done in the dark around the effort stays hidden from the Lord the effort is for.",
            "bn": "ইবন যায়দের বর্ণিত দৃশ্যটি কথাটাকে জীবন্ত করে তোলে। বিশ্বাসী ভাইটি যা শুনেছিল তা নবী ﷺ-কে জানাতে ছুটে গেল, আর গিয়ে জানল জিবরীল এরই মধ্যে এই আয়াত নামিয়ে এনেছেন। মানুষের খবরকে ছাপিয়ে গেল আল্লাহর জ্ঞান। বাধাদানকারীরা যা-ই ফিসফিসিয়ে বলুক, যাকেই বলুক, কোনো সাক্ষী তা বয়ে আনার আগেই তা লেখা হয়ে গিয়েছিল। এখানেই আয়াতের চুপচাপ ভয় আর চুপচাপ দয়া: চেষ্টাকে ঘিরে অন্ধকারে যা কিছু করা হয়, যাঁর জন্য সেই চেষ্টা, তাঁর কাছে তার কিছুই গোপন থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Portrait Darkens Further",
          "bn": "ছবিটা আরও গাঢ় হয়"
        },
        "p": [
          {
            "en": "The next verse continues the same portrait, and a glance at it sharpens verse eighteen. It calls them ashiḥḥatan ʿalaykum, grudging toward you (33:19). Ibn Kathir explains this as men with no love or mercy for the believers, while as-Suddi reads the grudging as being over the spoils. Then, when fear comes, you see their eyes rolling like a man fainting in death, which Ibn Kathir attributes to the sheer depth of a coward's terror of the fight. The hinderer and the trembler are one man.",
            "bn": "পরের আয়াতেও একই ছবি চলতে থাকে, আর সেদিকে এক নজর তাকালে আঠারো নম্বর আয়াত আরও স্পষ্ট হয়। সে আয়াত তাদের বলে 'আশিহ্হাতান আলাইকুম', তোমাদের প্রতি কৃপণ (৩৩:১৯)। ইবন কাসীর ব্যাখ্যা করেন, এরা এমন লোক, মুমিনদের প্রতি যাদের কোনো ভালোবাসা বা দয়া নেই; আর সুদ্দীর মতে এ কৃপণতা গনিমতের মাল নিয়ে। তারপর আয়াত বলে, ভয় এলে দেখবে, মৃত্যুর ঘোরে বেহুঁশ মানুষের মতো তাদের চোখ ঘুরছে। ইবন কাসীর বলেন, যুদ্ধের প্রতি ভীরুর গভীর আতঙ্কই এর কারণ। যে বাধা দেয় আর যে ভয়ে কাঁপে, তারা একই লোক।"
          },
          {
            "en": "When the danger passes, the same verse says, they lash you with sharp tongues. Ibn Kathir carries Ibn Abbas's reading, that they start to run you down in talk, and Qatada's, that when the spoils are shared they crowd in with give us, give us, we were there with you, though in the fighting they were the first to fail. They are grudging toward any good. The deeds of such men, the passage ends, Allah renders worthless. The whisper to come away and the loud claim afterward belong to the same empty account.",
            "bn": "বিপদ কেটে গেলে, একই আয়াত বলে, তারা ধারালো জিভে তোমাদের আক্রমণ করে। ইবন কাসীর ইবন আব্বাসের ব্যাখ্যা আনেন: তারা কথায় কথায় তোমাদের ছোট করতে শুরু করে। আর কাতাদার ব্যাখ্যা: গনিমত ভাগের সময় তারা ভিড় করে এসে বলে, 'আমাদের দাও, আমাদের দাও, আমরাও তো তোমাদের সঙ্গে ছিলাম', অথচ লড়াইয়ের সময় তারাই সবার আগে পিছু হটেছিল। যেকোনো কল্যাণের বেলায় তারা কৃপণ। আয়াতের শেষে আছে, এমন লোকদের আমল আল্লাহ নিষ্ফল করে দেন। সরে আসার ফিসফিস আর পরে জোর গলার দাবি, দুটোই একই শূন্য খাতার হিসাব।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Marks and a Mirror",
          "bn": "তিন চিহ্ন ও আয়না"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for this verse attaches a sound, verse-specific hadith to it, so none is forced into the gap. One well-known narration, though not tied to this verse, draws the same figure from another angle. Abu Huraira (RA) reported the hadith in which the Prophet ﷺ counts three marks of a hypocrite: lying in speech, breaking a promise and betraying a trust (Sahih al-Bukhari 33; the wording is in the reflection on 63:1). The whispered come to us, the false alarm, the hollow after-boast all live along those three marks.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে নির্দিষ্টভাবে এ আয়াত-সংক্রান্ত কোনো সহিহ হাদিস জোড়েনি, তাই জোর করে সে ফাঁক ভরা হয়নি। তবে একটি সুপরিচিত বর্ণনা, এ আয়াতের সঙ্গে সরাসরি যুক্ত না হলেও, একই ধরনের মানুষকে আরেক দিক থেকে দেখায়। আবু হুরাইরা (রাঃ) বর্ণনা করেন, নবী ﷺ মুনাফিকের তিনটি চিহ্ন গুনে দিয়েছেন: কথায় মিথ্যা, ওয়াদা ভাঙা আর আমানতের খিয়ানত (সহিহ বুখারি ৩৩; ভাষ্যটি আছে ৬৩:১ আয়াতের আলোচনায়)। 'আমাদের কাছে চলে এসো' বলে সেই ফিসফিস, মিথ্যা ভয় দেখানো, পরে ফাঁপা বড়াই: সবই ওই তিন চিহ্নের মধ্যেই পড়ে।"
          },
          {
            "en": "One thing must be said plainly. The verse describes a particular behaviour at a particular siege, as the Qur'an and the commentators describe it, and the Qur'an itself leaves the final verdict on these people to Allah, who may punish them or turn to them in mercy (33:24). It gives no one a licence to hang the label munafiq on a named living person, group or community, or to turn a charge of hypocrisy into a weapon. Reading it that way repeats the very sin it exposes.",
            "bn": "একটি কথা সোজাসুজি বলা দরকার। আয়াতটি এক নির্দিষ্ট ঘেরাওয়ের সময়কার এক নির্দিষ্ট আচরণের বর্ণনা দেয়, যেভাবে কুরআন ও তাফসীরকারেরা তা বর্ণনা করেছেন। আর এসব লোকের চূড়ান্ত ফয়সালা কুরআন নিজেই আল্লাহর হাতে ছেড়ে দিয়েছে: তিনি চাইলে তাদের শাস্তি দেবেন, চাইলে দয়া করে তাদের দিকে ফিরবেন (৩৩:২৪)। কোনো জীবিত ব্যক্তি, দল বা সম্প্রদায়ের গায়ে 'মুনাফিক' তকমা সাঁটার, কিংবা নিফাকের অভিযোগকে অস্ত্র বানানোর কোনো অনুমতি এ আয়াত কাউকে দেয় না। সেভাবে পড়লে আয়াত যে গুনাহ ধরিয়ে দেয়, সেটাই আবার করা হয়।"
          },
          {
            "en": "What the verse does license is a hard look inward. Every believer carries a small hinderer and a small whisperer, the voice that talks a friend out of the harder good and spares itself the cost. The siege of Madina is long over, but the test it staged is not. The verse hands the reader a mirror, not a list of names. It asks who I quietly pull back, where my come to us hides behind concern, and how much of the real effort I ever turn up for.",
            "bn": "তবে আয়াতটি থেকে যা নেওয়া যায়, তা হলো কড়া চোখে নিজের ভেতরে তাকানো। প্রত্যেক মুমিনের ভেতরেই একটা ছোট্ট বাধাদানকারী আর একটা ছোট্ট ফিসফিসে কণ্ঠ থাকে। সেই কণ্ঠ বন্ধুকে কঠিন ভালো কাজ থেকে বুঝিয়ে-সুঝিয়ে সরিয়ে আনে, আর নিজেও দাম দেওয়া থেকে বেঁচে যায়। মদীনার ঘেরাও বহু আগে শেষ, কিন্তু সে ঘেরাও যে পরীক্ষা নিয়েছিল, তা শেষ হয়নি। আয়াতটি পাঠকের হাতে তুলে দেয় একটা আয়না, নামের তালিকা নয়। সে আয়না জিজ্ঞেস করে: আমি চুপিসারে কাকে পিছু টানি, আমার 'আমাদের কাছে চলে এসো' কোথায় দরদের আড়ালে লুকিয়ে থাকে, আর সত্যিকারের চেষ্টায় আমি আদৌ কতটুকু হাজির হই।"
          }
        ]
      }
    ]
  },
  "33:20": {
    "sections": [
      {
        "h": {
          "en": "Armies Gone, Fear Still Camped",
          "bn": "চলে যাওয়া বাহিনী, রয়ে যাওয়া ভয়"
        },
        "p": [
          {
            "en": "Yahsabuna l-ahzaba lam yadhhabu: they think the confederates have not gone. Verse 33:9 has already told of the wind and the unseen hosts sent against those armies. This verse looks back at a group whose minds had not caught up with the event. At-Tabari says they are the hypocrites this passage has been describing. They suppose the armies have not withdrawn, although they had withdrawn, and they suppose it out of cowardice and panic. Al-Baghawi says the same, and al-Muyassar adds that these were the very armies on whom Allah had brought the worst of defeats.",
            "bn": "ইয়াহসাবূনাল আহযাবা লাম ইয়াযহাবূ: তারা মনে করে, সম্মিলিত বাহিনী এখনো চলে যায়নি। বাহিনীর বিরুদ্ধে পাঠানো ঝড়ো হাওয়া আর অদেখা সৈন্যদের কথা ৩৩:৯ আয়াতেই বলা হয়ে গেছে। এ আয়াত ফিরে তাকায় এমন একদল লোকের দিকে, যাদের মন ঘটনার নাগাল পায়নি। তাবারী বলেন, এরা সেই মুনাফিকরাই, যাদের কথা এ অংশে চলছে। তারা ধরে নিয়েছে বাহিনী ফিরে যায়নি, অথচ বাহিনী ফিরে গেছে। এমন ভাবনার উৎস তাদের ভীরুতা আর আতঙ্ক। বাগাভীর কথাও তা-ই। মুয়াসসার যোগ করে, এ সেই বাহিনী, আল্লাহ যাদের শোচনীয়ভাবে পরাজিত করেছিলেন।"
          },
          {
            "en": "How far off were the armies in this way of thinking? Mujahid, in at-Tabari, puts it briefly: they think them near. Al-Qurtubi leaves room for a grain of fact, since the armies had left, he says, but had not yet travelled far. Ibn Kathir looks ahead: in their minds the confederates are still close by and will be coming back. On all these accounts the siege goes on in only one place, inside the person who fears it. The army is on the road home, and he is still counting it.",
            "bn": "এ ভাবনায় বাহিনী কত দূরে ছিল? মুজাহিদের কথা তাবারী এনেছেন অল্প কয়েক শব্দে: তারা মনে করে ওরা কাছেই আছে। কুরতুবী এর মধ্যে একটুখানি বাস্তবের জায়গা রাখেন। তাঁর মতে বাহিনী ফিরে গিয়েছিল ঠিকই, তবে পথ চলে তখনো বেশি দূরে যায়নি। ইবন কাসীর তাকান সামনের দিকে: তাদের ধারণায় বাহিনী এখনো কাছেই আছে, আবার ফিরেও আসবে। এসব ব্যাখ্যায় অবরোধ টিকে আছে শুধু একটা জায়গায়, ভীত মানুষটার মনের ভেতর। বাহিনী ফেরার পথ ধরেছে, আর সে এখনো শত্রু গুনছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Reckoning That Came to Nothing",
          "bn": "যে হিসাব মেলেনি"
        },
        "p": [
          {
            "en": "As-Sa'di hears something different in the same clause. On his reading it is about a forecast. They had supposed that these confederates, banded together for war on the Messenger of Allah ﷺ and his Companions, would not leave until they had wiped them out. Then he says what became of the forecast: their supposition failed and their reckoning came to nothing. The first reading describes a fear that outlived its cause. This one describes a judgement, made early, about how the siege would end, and the ending went the other way.",
            "bn": "একই কথায় সা'দী শোনেন অন্য কিছু। তাঁর ব্যাখ্যায় কথাটা আগে থেকে কষে রাখা একটা হিসাব নিয়ে। তারা ধরে নিয়েছিল, রাসূলুল্লাহ ﷺ ও তাঁর সাহাবীদের বিরুদ্ধে যুদ্ধে জোট বাঁধা এ বাহিনী তাঁদের নিশ্চিহ্ন না করে ফিরবে না। সেই হিসাবের কী হলো, তা-ও তিনি বলেন: তাদের ধারণা ব্যর্থ হলো, হিসাব বাতিল হয়ে গেল। প্রথম ব্যাখ্যায় আছে এমন ভয়, যার কারণ ফুরিয়ে গেলেও ভয় ফুরায়নি। এ ব্যাখ্যায় আছে অবরোধের শেষ নিয়ে এক আগাম রায়, আর শেষটা হলো উল্টো।"
          },
          {
            "en": "Who were these confederates? At-Tabari explains the word itself as groups, the singular being hizb, and relays through Ibn Ishaq from Yazid ibn Ruman that here they are Quraysh and Ghatafan. How Mujahid used this verse to explain the word is told in the reflection on 13:36. The names belong to the history of one siege. The verse does not stop to describe the armies at all. It shows what a group inside Madinah had made of them in their own minds.",
            "bn": "এই বাহিনী কারা? তাবারী শব্দটার মানে বলেন দলসমূহ, একবচনে হিযব। আর ইবন ইসহাকের সূত্রে তিনি ইয়াযীদ ইবন রূমানের কথা আনেন: এখানে তারা কুরাইশ ও গাতাফান। মুজাহিদ এ আয়াত দিয়ে আহযাব শব্দটি কীভাবে বুঝিয়েছেন, ১৩:৩৬ আয়াতের আলোচনায় তা আছে। নামগুলো একটি অবরোধের ইতিহাসের অংশ। আয়াতটি বাহিনীর বর্ণনা দিতে থামে না। সে দেখায়, মদীনার ভেতরের একদল লোক মনে মনে সেই বাহিনীকে কী বানিয়ে রেখেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "If They Came a Second Time",
          "bn": "যদি আবার ফিরে আসে"
        },
        "p": [
          {
            "en": "Wa in ya'ti l-ahzab: and if the confederates should come. The armies have gone, and now the verse imagines them back. Al-Qurtubi takes it as their returning to fight, al-Baghawi as their coming back after having left, and as-Sa'di as a second time, just as they had come before. It is a test put to the heart without the event. Once a danger passes, people find it easy to say how firmly they would meet the next. Here Allah tells how these men would meet it. They would be no braver. They would wish they were somewhere else.",
            "bn": "ওয়া ইন ইয়া'তিল আহযাব: আর যদি সম্মিলিত বাহিনী আসে। বাহিনী চলে গেছে, এবার আয়াত তাদের আবার হাজির করে কল্পনায়। কুরতুবীর কাছে এর মানে যুদ্ধের জন্য তাদের ফিরে আসা। বাগাভীর কাছে একবার চলে যাওয়ার পর আবার ফেরা। সা'দী বলেন, এবারের মতোই দ্বিতীয়বার আসা। ঘটনা ছাড়াই এ যেন অন্তরের পরীক্ষা। বিপদ কেটে গেলে মানুষ সহজেই বলে, পরেরবার সে কেমন শক্ত থাকবে। এখানে আল্লাহ জানিয়ে দিচ্ছেন, এ লোকগুলো পরেরবার কী করত। তাদের সাহস বাড়ত না। তারা চাইত অন্য কোথাও থাকতে।"
          },
          {
            "en": "The wish is described closely. At-Tabari says they would long, out of fear and cowardice, to be away from the believers, in the desert with the bedouins, because they feared being killed. Ibn Kathir says they would wish not to be present with you in Madinah. As-Sa'di widens the distance: not in Madinah, and not near it either. Al-Qurtubi gives two motives together, caution against being killed and waiting for the turns of fortune. In 33:13 a party asked leave to go back to their homes. Here even home is too close to the danger.",
            "bn": "ইচ্ছাটার বর্ণনা বেশ খুঁটিয়ে দেওয়া। তাবারী বলেন, ভয়ে আর ভীরুতায় তারা কামনা করত মুমিনদের কাছ থেকে দূরে, মরুভূমিতে আ'রাবদের সঙ্গে থাকতে, কারণ নিহত হওয়ার ভয় ছিল তাদের। ইবন কাসীরের ভাষায়, তারা চাইত মদীনায় তোমাদের সঙ্গে হাজির না থাকতে। সা'দী দূরত্ব আরও বাড়ান: মদীনায় নয়, মদীনার কাছেও নয়। কুরতুবী দুটি উদ্দেশ্য একসঙ্গে বলেন: প্রাণ বাঁচানোর সতর্কতা, আর দিন কোন দিকে মোড় নেয় সেই অপেক্ষা। ৩৩:১৩ আয়াতে একদল ঘরে ফেরার অনুমতি চেয়েছিল। এখানে সেই ঘরও তাদের কাছে বিপদের বড় বেশি কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Against the Desert",
          "bn": "দোষ মরুভূমির নয়"
        },
        "p": [
          {
            "en": "Baduna fi l-a'rab: out in the desert among the bedouins. At-Tabari and al-Baghawi explain the verb in much the same way: it is used of someone who has gone out to the desert country. Al-Qurtubi also goes to the root, badw, which means appearing. And who are the a'rab? At-Tabari says the word is for the people of the desert, as 'arab is for the people of the towns, and that the two names were made to tell them apart. So the word speaks of where people live. The reflection on 9:97 treats it at more length.",
            "bn": "বাদূনা ফিল আ'রাব: মরুভূমিতে আ'রাবদের মাঝে থাকা। ক্রিয়াটার মানে তাবারী ও বাগাভী কাছাকাছি কথায় বলেন: কেউ মরু অঞ্চলে বেরিয়ে গেলে তার বেলায় এ শব্দ চলে। কুরতুবী শব্দের মূলেও যান। মূল হলো বাদও, মানে প্রকাশ পাওয়া। আর আ'রাব কারা? তাবারী বলেন, মরু অঞ্চলের বাসিন্দাদের বলা হয় আ'রাব, আর শহরের বাসিন্দাদের আরব। দুই দলকে আলাদা করে চেনাতেই দুই নাম। শব্দটা তাই বলে মানুষ কোথায় থাকে সেই কথা। ৯:৯৭ আয়াতের আলোচনায় এ নিয়ে আরও বিস্তারিত আছে।"
          },
          {
            "en": "Nothing here is said against the desert or its people. They are not blamed in this verse; they are only the company these men would have liked to hide among. What is blamed is the wish to be absent in the hour one is needed, and it would be the same wish if the hiding place were a palace or a market. None of the commentaries read here uses these words to belittle desert dwellers. And 9:99 speaks of bedouins who believe in Allah and the Last Day and take what they give as a means of nearness to Him.",
            "bn": "মরুভূমি বা সেখানকার মানুষের বিরুদ্ধে এখানে কোনো কথা নেই। এ আয়াতে দোষ তাদের নয়। এ লোকগুলো শুধু তাদের ভিড়ে লুকাতে চাইত। দোষের জায়গা হলো প্রয়োজনের মুহূর্তে একজন মানুষের গরহাজির থাকার ইচ্ছা। লুকানোর জায়গাটা প্রাসাদ বা বাজার হলেও ইচ্ছাটা একই থাকত। এখানে যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ কথা ধরে মরুবাসীদের ছোট করেনি। আর ৯:৯৯ আয়াতে এমন আ'রাবদের কথাও আছে, যারা আল্লাহ ও শেষ দিনে ঈমান রাখে আর নিজেদের দানকে আল্লাহর নৈকট্যের উপায় মনে করে।"
          }
        ]
      },
      {
        "h": {
          "en": "News Without Being There",
          "bn": "না থেকে শুধু খবর নেওয়া"
        },
        "p": [
          {
            "en": "Yas'aluna 'an anba'ikum: asking about your news. On the first reading these words belong to the wish: they would be far away, and would ask from there. Al-Baghawi explains, your news and how your affair turned out. Al-Muyassar and Ibn Kathir leave the question neutral; for Ibn Kathir it is what happened between you and your enemy. At-Tabari hears something darker: have Muhammad ﷺ and his Companions perished? They would wish, he says, to hear the news of your destruction, and not to be present beside you where you fought.",
            "bn": "ইয়াসআলূনা আন আম্বাইকুম: তোমাদের খবর জিজ্ঞেস করত। প্রথম ব্যাখ্যায় কথাটা সেই ইচ্ছারই অংশ। তারা দূরে থাকবে, আর সেখান থেকে খোঁজ নেবে। বাগাভী বলেন, তোমাদের খবর, আর তোমাদের ব্যাপারটা শেষে কোথায় গিয়ে দাঁড়াল। মুয়াসসার ও ইবন কাসীর প্রশ্নটাকে সাদামাটাই রাখেন। ইবন কাসীরের কাছে প্রশ্নটা হলো, শত্রুর সঙ্গে তোমাদের কী হলো। তাবারী এতে আরও অন্ধকার কিছু শোনেন: মুহাম্মাদ ﷺ ও তাঁর সাহাবীরা কি ধ্বংস হয়ে গেছেন? তাঁর মতে, তারা চাইত তোমাদের ধ্বংসের খবর শুনতে, আর চাইত লড়াইয়ের জায়গায় তোমাদের পাশে না থাকতে।"
          },
          {
            "en": "Al-Qurtubi, too, first takes the asking as part of the wish: so great was their cowardice that they would rather ask than see the fighting. Then, under the words it is said, he adds two more views. One is that this is no imagined scene but their constant state: out of cowardice they are always asking for news of the believers and whether they have been struck. The other is that some of them were at the edges of Madinah and never came to the trench, and they kept asking about you and hoping for the Muslims' defeat. He does not weigh the two.",
            "bn": "কুরতুবীও প্রথমে খবর নেওয়াকে ওই ইচ্ছার অংশ হিসেবেই ধরেন: ভীরুতা তাদের এত বেশি যে লড়াই চোখে দেখার বদলে তারা শুধু খবর নিতে চাইত। এরপর 'বলা হয়' বলে তিনি আরও দুটি মত আনেন। একটি মতে এটা কল্পনার দৃশ্য নয়, এটাই তাদের সব সময়ের অবস্থা: ভীরুতার কারণে তারা মুমিনদের খবর নিতেই থাকে, তাঁদের উপর কোনো আঘাত এল কি না। অন্য মতে, তাদের কেউ কেউ ছিল মদীনার প্রান্তে, খন্দকে তারা আসেনি। সেখান থেকে তারা তোমাদের খবর জিজ্ঞেস করত আর মুসলমানদের পরাজয় কামনা করত। দুই মতের কোনটা ভারী, তিনি তা বলেন না।"
          },
          {
            "en": "There is also a second way of reciting the verb. Al-Baghawi gives it from Ya'qub, and al-Qurtubi from Ya'qub through Ruways: yassa'aluna, they ask each other. Al-Qurtubi fills in the talk: has Muhammad ﷺ not perished with his Companions, have the confederates not won? At-Tabari mentions this form only from 'Asim al-Jahdari. In the recitation of the great cities, he says, they ask the people who come to them for news of the believers' camp, and he holds to it because the reciters agree on it. Either the question goes to a traveller, or it goes round among themselves.",
            "bn": "ক্রিয়াটি পড়ার আরেকটি কিরাআতও আছে। বাগাভী তা আনেন ইয়াকুব থেকে, কুরতুবী রুওয়াইসের সূত্রে ইয়াকুব থেকে: ইয়াসসাআলূনা, তারা একে অন্যকে জিজ্ঞেস করে। তাদের আলাপটাও কুরতুবী বলে দেন: মুহাম্মাদ ﷺ ও তাঁর সাহাবীরা কি ধ্বংস হননি, সম্মিলিত বাহিনী কি জেতেনি? তাবারী এ পাঠ উল্লেখ করেন শুধু আসিম জাহদারী থেকে। বড় শহরগুলোর কারীদের পাঠে তাঁর কাছে অর্থ হলো, যারা তাদের কাছে আসে, তাদের কাছ থেকে তারা মুমিনদের শিবিরের খবর জানতে চায়। কারীদের ঐকমত্যের কারণে এ পাঠই তিনি ধরে রাখেন। প্রশ্নটা হয় আগন্তুকের কাছে যায়, নয়তো নিজেদের মধ্যেই ঘোরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Enough to Say, We Fought",
          "bn": "'আমরাও লড়েছি' বলার মতোটুকু"
        },
        "p": [
          {
            "en": "Wa law kanu fikum: and even if they were among you. The verse now sets the wish aside and keeps them in the city, and little changes: they would fight only a little. At-Tabari reads it as spoken to the believers: they would have been of no use to you, and would have fought the idolaters only to have an excuse, because they do not fight seeking Allah's reward or hoping for it. Al-Baghawi spells the excuse out. They would do just enough to be able to say, we fought.",
            "bn": "ওয়া লাও কানূ ফীকুম: আর তারা যদি তোমাদের মধ্যেই থাকত। আয়াত এবার ইচ্ছার কথা সরিয়ে রেখে তাদের শহরেই রাখে। তাতেও বিশেষ কিছু বদলায় না, তারা লড়ত সামান্যই। তাবারীর ব্যাখ্যায় কথাটা মুমিনদের বলা হচ্ছে: তারা তোমাদের কোনো উপকারে আসত না। মুশরিকদের বিরুদ্ধে তাদের লড়াই হতো শুধু ওজর দেখানোর জন্য, কারণ তারা আল্লাহর কাছে সওয়াবের আশায় লড়ে না। ওজরটা কেমন, বাগাভী তা খুলে বলেন। এতটুকু লড়া, যাতে বলা যায়, আমরা তো লড়েছি।"
          },
          {
            "en": "How little is a little? Al-Baghawi relays from al-Kalbi that it means throwing stones, and from Muqatil that it means for show and reputation, with no thought of reward. Al-Qurtubi speaks of arrows and stones, sent for people to see and hear about. Ibn Kathir looks for the cause: much cowardice and weak certainty. Verse 33:18 closed on nearly the same words, and the reflection there tells what such a little would weigh if it were done for Allah. Here the little follows a wish to be absent. The body would be in the line, and the heart far away.",
            "bn": "সামান্য মানে কতটুকু? বাগাভী কালবীর কথা আনেন: পাথর ছোড়া। মুকাতিলের কথা আনেন: সওয়াবের নিয়ত ছাড়া, লোক দেখানো আর নাম কুড়ানোর জন্য। কুরতুবী বলেন তীর আর পাথর ছোড়ার কথা, তা-ও মানুষকে দেখাতে আর শোনাতে। ইবন কাসীর কারণ খোঁজেন: বেশি ভীরুতা আর দুর্বল ইয়াকীন। ৩৩:১৮ আয়াতের শেষেও প্রায় একই কথা ছিল। আল্লাহর জন্য হলে এমন সামান্যের ওজন কত হতো, সে কথা ওই আয়াতের আলোচনায় আছে। এখানে সামান্য কথাটা এসেছে গরহাজির থাকার ইচ্ছার পরে। শরীর থাকত কাতারে, মন থাকত অনেক দূরে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Loss to the Line",
          "bn": "কাতারের কোনো ক্ষতি হয়নি"
        },
        "p": [
          {
            "en": "As-Sa'di then turns to the believers, and the comfort of the verse lies there. These, he says, are not people whose presence is worth minding about. And after the words they would fight only a little, he adds: so do not mind them, and do not grieve over them. People under siege count heads, and every empty place in the line can feel like a loss. As-Sa'di's words suggest that nothing was really lost here. What they would have given, had they come, is the little that the verse has just measured.",
            "bn": "সা'দী এবার মুখ ফেরান মুমিনদের দিকে, আর আয়াতের সান্ত্বনাটা সেখানেই। তিনি বলেন, এরা এমন লোক নয় যাদের হাজিরা নিয়ে ভাবতে হবে। আর 'তারা সামান্যই লড়ত' কথাটার পর তিনি যোগ করেন: তাই তোমরা তাদের পরোয়া কোরো না, তাদের জন্য দুঃখও কোরো না। অবরোধের সময় মানুষ মাথা গোনে। কাতারে একটা জায়গা খালি দেখলেও মনে হয়, কিছু হারিয়ে গেল। সা'দীর কথা থেকে বোঝা যায়, এখানে আসলে কিছু হারায়নি। তারা এলে যতটুকু দিত, আয়াত তা এইমাত্র মেপে দেখিয়েছে।"
          },
          {
            "en": "Nor does the passage keep the believers staring at those who held back. The very next verse, 33:21, turns them to the pattern they have in the Messenger ﷺ. The abridged English Ibn Kathir ends its comment on these men by saying that Allah knows best about them, and a reader does well to stop there too. As for narrations, none of the commentaries read for this verse attaches a hadith to its words, or a separate occasion of revelation, so none is given here.",
            "bn": "যারা সরে রইল, তাদের দিকে মুমিনদের চোখ আটকে রাখে না এই বর্ণনা। ঠিক পরের আয়াত ৩৩:২১ তাঁদের ফিরিয়ে দেয় রাসূল ﷺ-এর আদর্শের দিকে, যা তাঁদের সামনেই আছে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এ লোকদের আলোচনা শেষ করে এই বলে যে তাদের ব্যাপারে আল্লাহই সবচেয়ে ভালো জানেন। পাঠকেরও সেখানেই থামা ভালো। আর বর্ণনার কথা বললে, এখানে দেখা কোনো তাফসীরই এ আয়াতের সঙ্গে কোনো হাদীস বা নাযিলের আলাদা উপলক্ষ জোড়েনি। তাই এখানেও কোনোটি আনা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Hearing of It, or Doing It",
          "bn": "শুধু শোনা, নাকি নিজে করা"
        },
        "p": [
          {
            "en": "This has to be said plainly. The verse describes what a group hid in their hearts during one siege, and it was Allah who disclosed it. Nobody today has such knowledge of another heart. The verse licenses nothing against any living person or community. It gives no one the right to call a named person a hypocrite because they were afraid, stayed away or asked for news from a distance. Illness, other duties and ordinary fear keep people away too. It says nothing against desert people, and it is no measure for the wars or politics of our own day.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। একটি অবরোধের সময় একদল লোকের মনে কী লুকানো ছিল, আয়াতটি তা-ই বলছে, আর তা প্রকাশ করেছেন আল্লাহ নিজে। অন্যের অন্তরের এমন খবর আজ কারও হাতে নেই। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কেউ ভয় পেয়েছে, আসেনি বা দূর থেকে খবর নিয়েছে বলে নাম ধরে তাকে মুনাফিক বলার অধিকারও কাউকে দেয় না। অসুস্থতা, অন্য দায়িত্ব আর সাধারণ ভয়ও মানুষকে দূরে রাখে। মরুবাসীদের বিরুদ্ধেও এখানে কিছু নেই, আর আজকের যুদ্ধ বা রাজনীতি মাপার মাপকাঠিও এ আয়াত নয়।"
          },
          {
            "en": "What stays with the reader is a mirror, and it shows only the reader's own face. There is a wish many of us know: let the hard thing get done, let it be over, and let me hear afterwards how it went. A parent's illness, a quarrel waiting for a peacemaker, the work at the mosque that always falls to the same few people: I can ask after all of it and be absent from all of it. Asking costs very little. So the verse leaves me with a question about my own duties only. Which of them am I content just to hear about?",
            "bn": "পাঠকের জন্য থাকে আয়নাটা, আর তাতে দেখা যায় শুধু নিজের মুখ। একটা ইচ্ছা আমাদের অনেকেরই চেনা: কঠিন কাজটা হয়ে যাক, ঝামেলা মিটুক, আর আমি পরে শুনে নেব কেমন হলো। মা-বাবার অসুখ, মিটমাটের অপেক্ষায় থাকা কোনো ঝগড়া, মসজিদের যে কাজ প্রতিবার হাতেগোনা কয়েকজনের কাঁধে পড়ে: সবকিছুর খোঁজ আমি রাখতে পারি, আবার সবকিছু থেকে দূরেও থাকতে পারি। খবর নিতে তেমন কিছু লাগে না। তাই আয়াতটি আমার সামনে শুধু আমার নিজের দায়িত্ব নিয়ে প্রশ্ন রেখে যায়। কোন দায়িত্বের শুধু খবর শুনেই আমি সন্তুষ্ট আছি?"
          }
        ]
      }
    ]
  },
  "33:21": {
    "sections": [
      {
        "h": {
          "en": "A Pattern Named Under Siege",
          "bn": "অবরোধের মাঝে ঘোষিত আদর্শ"
        },
        "p": [
          {
            "en": "Laqad kana lakum fi rasuli-llahi uswatun hasanah: there has certainly been for you in the Messenger of Allah an excellent pattern. The sentence does not stand apart from its setting. It comes in the middle of Surah al-Ahzab's account of the confederate siege of Madinah. Just before it, 33:10 describes eyes that swerved and hearts that rose to the throats, 33:12 quotes the hypocrites saying that Allah and His Messenger had promised them only delusion, and 33:13 reports a party asking leave to go home because their houses lay exposed.",
            "bn": "লাকাদ কানা লাকুম ফী রাসূলিল্লাহি উসওয়াতুন হাসানাহ: আল্লাহর রসূলের মধ্যে তোমাদের জন্য অবশ্যই রয়েছে উত্তম আদর্শ। বাক্যটি তার প্রেক্ষাপট থেকে আলাদা নয়। সূরা আহযাবে মদীনা অবরোধের যে বিবরণ, এটি এসেছে ঠিক তার মাঝখানে। এর আগে ৩৩:১০ আয়াতে চোখ বিস্ফারিত হওয়া আর প্রাণ কণ্ঠাগত হওয়ার ছবি। ৩৩:১২ আয়াতে মুনাফিকদের কথা উদ্ধৃত হয়েছে: আল্লাহ ও তাঁর রসূল আমাদের প্রতারণা ছাড়া কিছুই দেননি। আর ৩৩:১৩ আয়াতে একদল লোক ঘরে ফেরার অনুমতি চায়, অজুহাত দেয় যে তাদের ঘরবাড়ি অরক্ষিত।"
          },
          {
            "en": "Ibn Kathir reads the verse against that background. He calls it a great foundation for taking the Messenger of Allah ﷺ as a model in his words, his deeds and his states. That, he says, is why people were told to model themselves on him on the day of al-Ahzab: in his patience, his endurance, his holding of the line, his striving, and his waiting for relief from his Lord. The words were addressed to those who had grown anxious, restless and shaken that day, as if to ask them: why did you not follow him and take on his ways?",
            "bn": "ইবন কাসীর আয়াতটি পড়েন এই পটভূমিতেই। তাঁর মতে আল্লাহর রসূল ﷺ-এর কথা, কাজ ও অবস্থা অনুসরণের ক্ষেত্রে এ আয়াত এক বড় মূলনীতি। এ কারণেই আহযাবের দিনে মানুষকে বলা হয়েছিল তাঁকে আদর্শ হিসেবে নিতে। তাঁর সবর ও অবিচলতায়, পাহারায় টিকে থাকায়, জিহাদে, আর রবের কাছ থেকে মুক্তির অপেক্ষায়। ইবন কাসীর বলেন, সেদিন যারা অস্থির হয়ে পড়েছিল, বিরক্ত হয়েছিল, কেঁপে উঠেছিল, কথাটা তাদেরকেই বলা। যেন জিজ্ঞেস করা হচ্ছে: তোমরা কেন তাঁর অনুসরণ করলে না, কেন তাঁর স্বভাবকে নিজের করে নিলে না?"
          },
          {
            "en": "Ma'arif al-Qur'an, which treats 33:13 to 33:22 as one passage, traces the same movement: two groups of hypocrites, one running off without permission and one asking leave on false excuses, then the sincere believers and their firmness, and then this verse, which it calls a strong assertion of the need to follow the Prophet ﷺ. Those verses describe what that group did in that siege. They license nothing against any living person or community, and they hand no reader the task of deciding who today is a hypocrite.",
            "bn": "মাআরিফুল কুরআন ৩৩:১৩ থেকে ৩৩:২২ পর্যন্ত আয়াতগুলোকে এক অংশ হিসেবে আলোচনা করে, আর সেখানেও একই ধারা দেখায়। প্রথমে মুনাফিকদের দুটি দল। একদল অনুমতি ছাড়াই পালিয়ে যায়, আরেকদল মিথ্যা অজুহাতে অনুমতি চায়। তারপর খাঁটি মুমিনদের দৃঢ়তা। তারপর এই আয়াত, যাকে মাআরিফুল কুরআন বলে নবী ﷺ-এর অনুসরণের প্রয়োজনীয়তার জোরালো ঘোষণা। ওই আয়াতগুলো সেই অবরোধে সেই দলটির আচরণের বিবরণ। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এগুলো কিছুরই অনুমতি দেয় না। আজ কে মুনাফিক, তা ঠিক করার দায়িত্বও কোনো পাঠকের হাতে তুলে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Rebuke to Those Who Lagged",
          "bn": "যারা পিছিয়ে ছিল, তাদের প্রতি তিরস্কার"
        },
        "p": [
          {
            "en": "At-Tabari hears reproach in the verse. It is, he says, a rebuke from Allah to those believers who stayed behind from the Messenger of Allah ﷺ and his camp at Madinah: you had in him a pattern, that you should follow him and be with him wherever he was, and not lag behind him. He reads the condition the same way. Whoever hopes for Allah's reward and mercy in the Hereafter does not hold his own life too dear, but takes him as a pattern by being with him wherever he is.",
            "bn": "তাবারী আয়াতটিতে তিরস্কারের সুর শোনেন। তাঁর মতে মুমিনদের মধ্যে যারা আল্লাহর রসূল ﷺ ও মদীনায় তাঁর বাহিনী থেকে পিছিয়ে ছিল, এটি তাদের প্রতি আল্লাহর ভর্ৎসনা। অর্থাৎ তাঁর মধ্যে তোমাদের জন্য আদর্শ ছিল। তোমাদের উচিত ছিল তাঁকে অনুসরণ করা, তিনি যেখানে থাকেন সেখানে তাঁর সঙ্গে থাকা, তাঁকে ছেড়ে পেছনে না থাকা। শর্তটিও তাবারী একইভাবে বোঝেন। আখিরাতে যে আল্লাহর সওয়াব ও রহমতের আশা রাখে, সে নিজের প্রাণকে বেশি দামি মনে করে না। তিনি যেখানে, সে-ও সেখানে থেকে তাঁকে আদর্শ বানায়।"
          },
          {
            "en": "At-Tabari supports this with a report from Ibn Ishaq through Yazid ibn Ruman: then He turned to the believers and said, there has certainly been for you in the Messenger of Allah an excellent pattern, meaning that they should not prefer their own lives to his, nor any place to the place where he stood. Al-Qurtubi likewise calls the verse a reproach to those who held back from the fighting, since the Prophet ﷺ gave himself to the support of Allah's religion when he went out to the trench.",
            "bn": "এর সমর্থনে তাবারী ইবন ইসহাক থেকে ইয়াযীদ ইবন রূমানের সূত্রে একটি বর্ণনা আনেন। তারপর তিনি মুমিনদের দিকে ফিরে বললেন, আল্লাহর রসূলের মধ্যে তোমাদের জন্য অবশ্যই রয়েছে উত্তম আদর্শ। মানে, তারা যেন নিজেদের প্রাণকে তাঁর প্রাণের চেয়ে প্রিয় না ভাবে, আর তিনি যেখানে দাঁড়িয়ে, তার চেয়ে অন্য কোনো জায়গাকে পছন্দ না করে। কুরতুবীও আয়াতটিকে বলেন যুদ্ধ থেকে পিছিয়ে থাকা লোকদের প্রতি ভর্ৎসনা। কারণ খন্দকের দিকে বেরিয়ে নবী ﷺ আল্লাহর দীনের সাহায্যে নিজেকে উজাড় করে দিয়েছিলেন।"
          },
          {
            "en": "As-Sa'di puts the point as a question. The Prophet ﷺ was present in the thick of battle in person, the noble and complete one, the brave hero; how then can you be stingy with yourselves in a matter for which he spent himself? So follow him in this and in everything else. Al-Qurtubi records a difference over who is addressed. One view says the hypocrites, since the address continues from the verses before; the other says the believers, because of the words for whoever hopes in Allah and the Last Day.",
            "bn": "সা'দী কথাটা রাখেন প্রশ্নের আকারে। নবী ﷺ নিজে যুদ্ধের ময়দানে হাজির ছিলেন, সরাসরি লড়াইয়ের জায়গায় দাঁড়িয়েছিলেন। অথচ তিনি সম্মানিত, পরিপূর্ণ, নির্ভীক বীর। যে কাজে তিনি নিজেকে বিলিয়ে দিলেন, সেখানে তোমরা নিজেদের প্রাণ নিয়ে কৃপণতা কর কীভাবে? সুতরাং এ ব্যাপারে এবং অন্য সব ব্যাপারে তাঁকে অনুসরণ কর। কাদের সম্বোধন করা হয়েছে, এ নিয়ে কুরতুবী দুটি মত উল্লেখ করেন। একটি মতে মুনাফিকদের, কারণ আগের আয়াতগুলোর সম্বোধনই এখানে চলছে। অন্য মতে মুমিনদের, কারণ পরেই আছে: যে আল্লাহ ও শেষ দিনের আশা রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Uswah or Iswah",
          "bn": "উসওয়াহ, না ইসওয়াহ"
        },
        "p": [
          {
            "en": "At-Tabari opens with a difference among the readers over the first vowel of the key word. Most of the readers of the great cities read iswah, with an i, except 'Asim ibn Abi n-Najud, who read uswah, with a u. Yahya ibn Waththab, he adds, read this verse with i but read laqad kana lakum fihim uswah, which is 60:6, with u. At-Tabari's verdict is that both are dialects of the language: the i is reported as the usage of the people of the Hijaz and the u as that of Qays.",
            "bn": "তাবারী শুরু করেন মূল শব্দটির প্রথম স্বর নিয়ে কারীদের মতভেদ দিয়ে। বড় বড় শহরের অধিকাংশ কারী পড়েছেন ইসওয়াহ, অর্থাৎ যের দিয়ে। ব্যতিক্রম শুধু আসিম ইবন আবিন নাজূদ, তিনি পড়েছেন উসওয়াহ, পেশ দিয়ে। তাবারী আরও জানান, ইয়াহইয়া ইবন ওয়াসসাব এ আয়াত পড়তেন যের দিয়ে, কিন্তু লাকাদ কানা লাকুম ফীহিম উসওয়াহ, অর্থাৎ ৬০:৬ আয়াত পড়তেন পেশ দিয়ে। তাবারীর সিদ্ধান্ত, দুটোই আরবি ভাষার প্রচলিত রূপ। বর্ণিত আছে, যের হিজাযবাসীর উচ্চারণ, আর পেশ কায়স গোত্রের।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi report the same split, 'Asim with u and the rest with i, and both call the two forms dialects. Al-Baghawi adds that 'Asim read it with u wherever the word occurs. Al-Qurtubi cites al-Jawhari for the plurals, usa and isa, and glosses the word itself as qudwah, a model one takes after. Al-Baghawi explains its form: a noun from i'tisa', taking after someone, as qudwah comes from iqtida', and set in the place of a verbal noun, so the sense is that in him there is a fine following for you.",
            "bn": "কুরতুবী ও বাগাভীও একই বিভাজন জানান: আসিম পেশ দিয়ে, বাকিরা যের দিয়ে। দুজনেই বলেন, দুটি রূপই আরবদের ভাষায় চালু। বাগাভী যোগ করেন, শব্দটি যেখানেই এসেছে, আসিম সেখানেই পেশ দিয়ে পড়েছেন। বহুবচনের জন্য কুরতুবী জাওহারীর উদ্ধৃতি দেন: উসা ও ইসা। আর শব্দটির অর্থ বলেন কুদওয়াহ, অর্থাৎ যাকে দেখে মানুষ চলে। বাগাভী শব্দের গঠন ব্যাখ্যা করেন। ই'তিসা, মানে কাউকে দেখে চলা, তা থেকে এই বিশেষ্য, যেমন ইকতিদা থেকে কুদওয়াহ। ক্রিয়াবাচক বিশেষ্যের জায়গায় এটি বসেছে। ফলে অর্থ দাঁড়ায়: তাঁর মধ্যে তোমাদের জন্য আছে অনুসরণের সুন্দর পথ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Model and a Consolation",
          "bn": "অনুসরণের আদর্শ, সান্ত্বনার আশ্রয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi's second point turns on the word itself. An uswah, he says, is a model, and it is also that by which a person is consoled. So the Prophet ﷺ is followed in all his acts and offers consolation in all his states. His face was wounded, his front tooth was broken, his uncle Hamzah (RA) was killed, his stomach went hungry, and in none of it was he found other than patient and hoping for reward, grateful and content with what came.",
            "bn": "কুরতুবীর দ্বিতীয় আলোচনা শব্দটিকে ঘিরেই। তাঁর মতে উসওয়াহ মানে আদর্শ, আবার উসওয়াহ মানে এমন কিছু, যা দেখে মানুষ সান্ত্বনা পায়। তাই নবী ﷺ-এর সব কাজে তাঁর অনুসরণ করা হয়, আর তাঁর সব অবস্থা থেকে সান্ত্বনা নেওয়া হয়। তাঁর চেহারা রক্তাক্ত হয়েছে, সামনের দাঁত ভেঙেছে, চাচা হামযা (রাঃ) শহীদ হয়েছেন, পেটে ক্ষুধা লেগেছে। অথচ এর কোনোটিতেই তাঁকে সবর আর সওয়াবের আশা ছাড়া পাওয়া যায়নি। তিনি ছিলেন কৃতজ্ঞ, যা এসেছে তাতেই সন্তুষ্ট।"
          },
          {
            "en": "Al-Baghawi spells out what following meant in that siege. The fine following is that you support Allah's religion, stand by the Messenger and do not stay behind from him, and bear what befalls you as he bore it when his front tooth was broken, his face wounded, his uncle killed and he was harmed in many kinds of harm. Even so, he says, the Prophet ﷺ shared your hardship with his own person. So do the same yourselves, and walk by his Sunnah.",
            "bn": "সেই অবরোধে অনুসরণের মানে কী ছিল, বাগাভী তা খুলে বলেন। সুন্দর অনুসরণ হলো আল্লাহর দীনের সাহায্য করা, রসূলের পাশে দাঁড়ানো, তাঁকে ছেড়ে পিছিয়ে না থাকা। আর যে বিপদ আসে তাতে সবর করা, যেমন তিনি সবর করেছেন। তাঁর সামনের দাঁত ভেঙেছে, চেহারা জখম হয়েছে, চাচা নিহত হয়েছেন, নানাভাবে তাঁকে কষ্ট দেওয়া হয়েছে। বাগাভী বলেন, এত কিছুর পরও নবী ﷺ নিজে তোমাদের কষ্টের অংশীদার হয়েছেন। সুতরাং তোমরাও তা-ই কর, আর তাঁর সুন্নাহর পথে চল।"
          },
          {
            "en": "The Muyassar widens the frame from the battle to the whole of life: in the sayings, actions and states of the Messenger of Allah ﷺ there is a fine model for you, so hold fast to his Sunnah. Ibn Kathir's three words, sayings, deeds and states, point the same way, and as-Sa'di's phrase, in this and in everything else, carries the instruction beyond the trench. The occasion of the verse is a siege, but each of these commentators reads its reach as the whole conduct of a life.",
            "bn": "মুয়াসসার ছবিটাকে যুদ্ধের ময়দান থেকে পুরো জীবনে ছড়িয়ে দেয়। আল্লাহর রসূল ﷺ-এর কথা, কাজ ও অবস্থায় তোমাদের জন্য আছে সুন্দর আদর্শ, সুতরাং তাঁর সুন্নাহকে আঁকড়ে ধর। ইবন কাসীরের তিনটি শব্দ, কথা, কাজ ও অবস্থা, একই দিকে ইশারা করে। সা'দীর কথা, এ ব্যাপারে এবং অন্য সব ব্যাপারে, নির্দেশটিকে খন্দকের বাইরে নিয়ে যায়। আয়াতের উপলক্ষ একটি অবরোধ। কিন্তু এই তাফসীরকারদের প্রত্যেকেই এর পরিধি দেখেন গোটা জীবনের আচরণ জুড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hunger Among His Hardships",
          "bn": "তাঁর কষ্টের ভেতরে ক্ষুধা"
        },
        "p": [
          {
            "en": "Al-Qurtubi attaches two narrations about hunger. The first comes from 'Uqbah ibn Hassan al-Hajari, from Malik, from Nafi', from Ibn 'Umar (RA), who said of this verse: in the hunger of the Prophet ﷺ. Al-Qurtubi notes that al-Khatib Abu Bakr Ahmad recorded it and remarked that 'Uqbah ibn Hassan alone narrated it from Malik, and that he had written it down only with this chain. It is reported here as al-Qurtubi gives it, with that caution kept attached.",
            "bn": "ক্ষুধা নিয়ে কুরতুবী দুটি বর্ণনা যুক্ত করেন। প্রথমটি উকবা ইবন হাসসান আল-হাজারী থেকে, তিনি মালিক থেকে, তিনি নাফি থেকে, তিনি ইবন উমর (রাঃ) থেকে। ইবন উমর (রাঃ) এ আয়াত সম্পর্কে বলেছেন: নবী ﷺ-এর ক্ষুধায়। কুরতুবী জানান, খতীব আবু বকর আহমাদ বর্ণনাটি লিপিবদ্ধ করে মন্তব্য করেছেন, মালিক থেকে এটি একা উকবা ইবন হাসসানই বর্ণনা করেছেন, আর তিনি নিজে এটি কেবল এই সনদেই লিখেছেন। কুরতুবী যেভাবে এনেছেন, এখানে সেভাবেই রাখা হলো, সেই সতর্কবাণীসহ।"
          },
          {
            "en": "The second he credits to at-Tirmidhi. It is Jami' at-Tirmidhi 2371, narrated by Anas ibn Malik (RA) from Abu Talhah (RA), and its topic is the hunger that the Companions and the Prophet ﷺ went through together. At-Tirmidhi's own grading follows it: the hadith is gharib, and he knows it only through this chain. For that reason it is named here by its topic alone, and nothing in this article rests on it.",
            "bn": "দ্বিতীয়টি কুরতুবী তিরমিযীর বরাতে আনেন। এটি জামি তিরমিযীর ২৩৭১ নম্বর বর্ণনা, আনাস ইবন মালিক (রাঃ) বর্ণনা করেন আবু তালহা (রাঃ) থেকে। বিষয় সেই ক্ষুধা, যা সাহাবীরা ও নবী ﷺ একসঙ্গে সয়েছিলেন। এরপরই তিরমিযীর নিজের মূল্যায়ন: হাদীসটি গরীব, এই একটি সূত্র ছাড়া তিনি এটি জানেন না। তাই এখানে শুধু এর বিষয়টুকু বলা হলো, এ লেখার কোনো কথা এর উপর দাঁড়িয়ে নেই।"
          },
          {
            "en": "Neither narration names the trench, and neither is upgraded here: the first is marked as isolated by al-Khatib's own remark, the second is called gharib by its collector. None of the commentaries read for this verse attaches a report from al-Bukhari or Muslim to it, so the trench-digging narrations and 'A'ishah's (RA) description of his character are not brought in. The point does not hang on either report. Al-Qurtubi had already counted hunger, in his own words, among the hardships the Prophet ﷺ met with patience and gratitude.",
            "bn": "কোনো বর্ণনাতেই খন্দকের নাম নেই, আর এখানে কোনোটির মান বাড়িয়ে বলা হচ্ছে না। প্রথমটি যে একক সূত্রের, তা খতীবের নিজের মন্তব্যেই আছে। দ্বিতীয়টিকে এর সংকলক নিজেই গরীব বলেছেন। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই বুখারী বা মুসলিমের কোনো বর্ণনা এ আয়াতের সঙ্গে যুক্ত করেনি। তাই খন্দক খননের বর্ণনাগুলো বা তাঁর চরিত্র নিয়ে আয়েশা (রাঃ)-এর বক্তব্য এখানে আনা হয়নি। মূল কথাটা অবশ্য এ দুটি বর্ণনার উপর নির্ভর করে না। নবী ﷺ যেসব কষ্ট ধৈর্য ও কৃতজ্ঞতা নিয়ে সয়েছেন, কুরতুবী নিজের ভাষাতেই আগে তার মধ্যে ক্ষুধাকেও গুনেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Carries the Pattern Home",
          "bn": "আদর্শটি কে জীবনে নিতে পারে"
        },
        "p": [
          {
            "en": "Li-man kana yarju-llaha wal-yawma-l-akhir: for whoever hopes in Allah and the Last Day. Al-Qurtubi gives Sa'id ibn Jubayr's reading, whoever hopes to meet Allah through his faith and affirms the resurrection in which deeds are repaid, and another, whoever hopes for Allah's reward on the Last Day. Al-Baghawi gives Ibn 'Abbas, hopes for Allah's reward, and Muqatil, fears Allah, and reads the Last Day as fear of the day of rising. As-Sa'di says only such a person is granted this path, since his faith, fear and hope drive him to follow.",
            "bn": "লিমান কানা ইয়ারজুল্লাহা ওয়াল ইয়াওমাল আখির: যে আল্লাহ ও শেষ দিনের আশা রাখে। কুরতুবী সাঈদ ইবন জুবায়রের ব্যাখ্যা আনেন: যে ঈমানের মাধ্যমে আল্লাহর সাক্ষাতের আশা রাখে আর সেই পুনরুত্থানে বিশ্বাস করে, যেদিন আমলের প্রতিদান দেওয়া হবে। আরেক মত: যে শেষ দিনে আল্লাহর সওয়াবের আশা রাখে। বাগাভী আনেন ইবন আব্বাস (রাঃ)-এর কথা, আল্লাহর সওয়াবের আশা রাখে। আর মুকাতিলের কথা, আল্লাহকে ভয় করে। শেষ দিন বলতে তিনি বোঝেন পুনরুত্থান দিবসের ভয়। সা'দী বলেন, এমন মানুষকেই এ পথের তাওফীক দেওয়া হয়। তার ঈমান, ভয় ও আশাই তাকে অনুসরণের দিকে ঠেলে দেয়।"
          },
          {
            "en": "Wa dhakara-llaha kathira: and remembers Allah much. At-Tabari says in fear, in hardship and in ease; al-Baghawi, in every situation, in good times and bad; al-Qurtubi, out of fear of His punishment and hope for His reward. The Muyassar adds asking His forgiveness and thanking Him in every state. On the grammar they differ. Al-Baghawi takes li-man as standing in for lakum, narrowing the address to the believers, while al-Qurtubi notes that the Basran grammarians reject this and attach it to hasanah instead.",
            "bn": "ওয়া যাকারাল্লাহা কাসীরা: আর আল্লাহকে বেশি বেশি স্মরণ করে। তাবারী বলেন, ভয়ে, কষ্টে ও স্বচ্ছলতায়। বাগাভী বলেন, সব জায়গায়, সুখে ও দুঃখে। কুরতুবী বলেন, তাঁর শাস্তির ভয়ে আর তাঁর সওয়াবের আশায়। মুয়াসসার এর সঙ্গে যোগ করে সব অবস্থায় ইস্তিগফার ও শুকরিয়া। ব্যাকরণ নিয়ে তাঁদের মত ভিন্ন। বাগাভী লিমান-কে লাকুম-এর স্থলাভিষিক্ত ধরেন, ফলে সম্বোধন মুমিনদের মধ্যে সীমিত হয়। কুরতুবী জানান, বসরার ব্যাকরণবিদেরা এটা মানেন না। তাঁরা একে যুক্ত করেন হাসানাহ শব্দের সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Binding or Commended",
          "bn": "আবশ্যক, না উত্তম"
        },
        "p": [
          {
            "en": "Al-Qurtubi reports two views on whether taking him as a pattern is obligatory or recommended. One holds it obligatory until evidence shows it is only recommended; the other holds it recommended until evidence shows it is obligatory. He adds a possibility of his own: obligatory in matters of religion and recommended in worldly matters. As-Sa'di says the scholars of usul took this verse as proof that the Prophet's ﷺ acts are evidence, and that by default his community follows him in rulings, except where evidence shows something was specific to him.",
            "bn": "তাঁকে আদর্শ হিসেবে নেওয়া ওয়াজিব, না মুস্তাহাব, এ নিয়ে কুরতুবী দুটি মত উল্লেখ করেন। একটি মতে ওয়াজিব, যতক্ষণ না দলিল দেখায় যে তা কেবল মুস্তাহাব। অন্য মতে মুস্তাহাব, যতক্ষণ না দলিল দেখায় যে তা ওয়াজিব। নিজের পক্ষ থেকে তিনি একটি সম্ভাবনাও যোগ করেন: দীনের বিষয়ে ওয়াজিব, দুনিয়ার বিষয়ে মুস্তাহাব। সা'দী বলেন, উসূলবিদেরা এ আয়াত থেকে প্রমাণ নিয়েছেন যে রসূল ﷺ-এর কাজও শরীয়তের দলিল। আর মূলনীতি হলো, বিধানের ক্ষেত্রে উম্মত তাঁকেই অনুসরণ করবে, যদি না দলিল দেখায় যে বিষয়টি শুধু তাঁর জন্য নির্দিষ্ট।"
          },
          {
            "en": "Ma'arif al-Qur'an sets out degrees. An act he did as an obligation is followed as obligatory; one he did as preferable conduct is followed as commendable, so leaving it is not declared a sin. For detail it refers the reader to al-Jassas's Ahkam al-Qur'an. As-Sa'di ends with a contrast: there is a good pattern and a bad one, and the bad one is following others against him, as in the words of those who said in 43:22 that they had found their fathers upon a way and were guided by their footsteps.",
            "bn": "মাআরিফুল কুরআন অনুসরণের স্তর ভাগ করে দেখায়। যে কাজ তিনি ফরয হিসেবে করেছেন, তা মানতে হবে ওয়াজিব হিসেবে। যে কাজ তিনি উত্তম আচরণ হিসেবে করেছেন, তা মানা হবে মুস্তাহাব হিসেবে। তা ছেড়ে দিলে গুনাহ বলে ঘোষণা করা হয় না। বিস্তারিত জানতে মাআরিফুল কুরআন পাঠককে জাসসাসের আহকামুল কুরআন দেখতে বলে। সা'দী শেষ করেন একটি তুলনা দিয়ে। আদর্শ দুই রকম, ভালো ও মন্দ। মন্দ আদর্শ হলো তাঁর বিপরীতে অন্যের অনুসরণ। যেমন ৪৩:২২ আয়াতে কাফিরদের কথা: আমরা আমাদের বাপদাদাকে এক পথে পেয়েছি, আর তাদেরই পদচিহ্ন ধরে আমরা পথ পাচ্ছি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Armies, Another Word",
          "bn": "একই বাহিনী, ভিন্ন উচ্চারণ"
        },
        "p": [
          {
            "en": "The next verse, 33:22, shows the pattern taken up. When the believers saw the confederates they said: this is what Allah and His Messenger promised us, and Allah and His Messenger spoke the truth. Ibn Kathir reports from Ibn 'Abbas and Qatadah that the promise meant 2:214, where those before were shaken until they asked when Allah's help would come, and were told it is near. He reads it only added to their faith and submission as showing, with the majority of scholars, that faith increases and decreases.",
            "bn": "পরের আয়াত, ৩৩:২২, দেখায় আদর্শটি কীভাবে গ্রহণ করা হলো। মুমিনরা সম্মিলিত বাহিনী দেখে বলল: এ তো তা-ই, যার ওয়াদা আল্লাহ ও তাঁর রসূল আমাদের দিয়েছিলেন, আর আল্লাহ ও তাঁর রসূল সত্য বলেছেন। ইবন কাসীর ইবন আব্বাস (রাঃ) ও কাতাদা থেকে বর্ণনা করেন, ওয়াদা বলতে বোঝানো হয়েছে ২:২১৪ আয়াত। সেখানে আগের লোকেরা এমনভাবে প্রকম্পিত হয়েছিল যে তারা জিজ্ঞেস করেছিল, আল্লাহর সাহায্য কখন আসবে। জবাব এসেছিল, তা কাছেই। এতে তাদের ঈমান ও আনুগত্যই বেড়েছে, এ কথা থেকে ইবন কাসীর অধিকাংশ আলেমের সঙ্গে একমত হয়ে বলেন, ঈমান বাড়ে এবং কমে।"
          },
          {
            "en": "The same sight that drew from the hypocrites of 33:12 the word delusion drew from these believers the word truth. On the verse's own terms, what turns an admired example into a followed one is the three marks it names: hope in Allah, hope in the Last Day, and much remembrance. The pattern stood in the open at the trench for all to see. The question Ibn Kathir heard in the verse is still put to every reader who has seen it: why not follow him?",
            "bn": "যে দৃশ্য দেখে ৩৩:১২ আয়াতের মুনাফিকদের মুখে এসেছিল প্রতারণা শব্দটি, সেই একই দৃশ্য দেখে এই মুমিনদের মুখে এল সত্য শব্দটি। আয়াতের নিজের ভাষায়, প্রশংসিত দৃষ্টান্তকে অনুসৃত দৃষ্টান্তে পরিণত করে তিনটি গুণ: আল্লাহর আশা, শেষ দিনের আশা, আর বেশি বেশি জিকির। খন্দকে আদর্শটি সবার চোখের সামনেই ছিল। ইবন কাসীর আয়াতে যে প্রশ্ন শুনেছিলেন, তা আজও প্রত্যেক পাঠকের সামনে, যিনি সেই আদর্শের কথা জেনেছেন: কেন তাঁর অনুসরণ করবেন না?"
          }
        ]
      }
    ]
  },
  "33:23": {
    "sections": [
      {
        "h": {
          "en": "Set Against a Broken Pledge",
          "bn": "ভাঙা অঙ্গীকারের বিপরীতে"
        },
        "p": [
          {
            "en": "The verse is built as a reply. Ibn Kathir opens it this way: having told how the hypocrites broke the covenant they had made with Allah not to turn their backs, He describes the believers as holding to their covenant and their pledge. As-Sa'di frames it the same: Allah mentioned that the hypocrites pledged not to turn their backs and broke it, then mentioned the believers' keeping of it. The broken pledge is in 33:15; this is its answer, with the siege still around Madinah.",
            "bn": "আয়াতটি গড়া হয়েছে এক জবাব হিসেবে। ইবন কাসীর শুরু করেন এভাবে: মুনাফিকরা আল্লাহর সঙ্গে অঙ্গীকার করেছিল যে পিঠ দেখাবে না, তারপর সে অঙ্গীকার ভেঙেছিল। সে কথা বলার পর আল্লাহ মুমিনদের পরিচয় দেন, যারা নিজেদের অঙ্গীকার আর প্রতিশ্রুতিতে অটল থেকেছে। সা'দীর কাঠামোও একই। মুনাফিকদের কথা দেওয়া আর কথা ভাঙার উল্লেখের পর আল্লাহ মুমিনদের কথা রাখার উল্লেখ করেছেন। ভাঙা অঙ্গীকারের কথা আছে ৩৩:১৫ আয়াতে। এ আয়াত তারই জবাব, আর মদিনার চারপাশে তখনো ঘেরাও।"
          },
          {
            "en": "At-Tabari says what the pledge contained: they fulfilled what they had promised of patience in hardship and distress, and at the time of battle. The verse just before, 33:22, has already shown these believers seeing the confederate armies and finding in them only more faith. Now what they did is named. And at-Tabari reads the last clause, they did not change, against the passage itself: unlike the hinderers of 33:18, who told their brothers come over to us, and those of 33:13, who said our houses lie exposed.",
            "bn": "অঙ্গীকারে কী ছিল, তাবারী তা বলে দেন: কষ্টে, দুর্দশায় আর যুদ্ধের মুহূর্তে ধৈর্য ধরার যে কথা তারা দিয়েছিল, তা তারা পুরো করেছে। ঠিক আগের আয়াত ৩৩:২২ দেখিয়েছে, এই মুমিনরা সম্মিলিত বাহিনী দেখে কেবল ঈমানই বাড়িয়েছে। এখন বলা হচ্ছে, তারা কাজে কী করে দেখিয়েছে। শেষ বাক্যাংশ, তারা বদলায়নি, তাবারী পড়েন এই আলোচনার ভেতরেই মিলিয়ে। ৩৩:১৮ আয়াতের বাধাদানকারীরা ভাইদের বলত, আমাদের দিকে চলে এসো। ৩৩:১৩ আয়াতের লোকেরা বলত, আমাদের ঘর অরক্ষিত। এরা তাদের মতো বদলায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Found With Khuzaymah Alone",
          "bn": "শুধু খুযাইমার কাছে পাওয়া"
        },
        "p": [
          {
            "en": "This verse has a story of its own in how the Qur'an was written down. Al-Bukhari records from Zayd ibn Thabit (4784): \"When we copied the sheets into the copies, I missed a verse of Surat al-Ahzab which I used to hear the Messenger of Allah ﷺ recite. I did not find it with anyone except Khuzaymah al-Ansari, whose testimony the Messenger of Allah ﷺ made equal to the testimony of two men: Among the believers are men true to what they promised Allah.\"",
            "bn": "কুরআন লিখে সংরক্ষণের ইতিহাসে এ আয়াতের নিজস্ব একটা ঘটনা আছে। বুখারী (৪৭৮৪) যায়েদ ইবনে সাবিত (রাঃ) থেকে বর্ণনা করেন: \"আমরা যখন পাতাগুলো থেকে মুসহাফে কপি করছিলাম, সূরা আহযাবের একটি আয়াত আমি পাচ্ছিলাম না, যা আমি রাসূলুল্লাহ ﷺ-কে পড়তে শুনতাম। খুযাইমা আনসারী ছাড়া আর কারও কাছে তা পাইনি, যাঁর সাক্ষ্যকে রাসূলুল্লাহ ﷺ দুজন পুরুষের সাক্ষ্যের সমান গণ্য করেছিলেন। আয়াতটি হলো: মুমিনদের মধ্যে এমন কিছু পুরুষ আছে, যারা আল্লাহকে দেওয়া কথা সত্য করে দেখিয়েছে।\""
          },
          {
            "en": "Ibn Kathir brings this report at the head of his discussion and notes that al-Bukhari has it and Muslim does not. Zayd's own words carry the point: he already knew the verse from hearing the Prophet ﷺ recite it, and what he searched for was the verse in someone's keeping during the copying. There is a quiet fit in it. A verse in praise of men who kept their word to Allah reached the written copies through a man whose single word the Prophet ﷺ had counted as two.",
            "bn": "ইবন কাসীর এ বর্ণনাটি আলোচনার শুরুতেই আনেন, আর উল্লেখ করেন যে বুখারী এটি বর্ণনা করেছেন, মুসলিম করেননি। যায়েদ (রাঃ)-এর নিজের কথাতেই আসল বিষয়টি আছে। আয়াতটি তিনি আগে থেকেই জানতেন, নবী ﷺ-এর মুখে শুনে। কপি করার সময় তিনি খুঁজছিলেন কার কাছে আয়াতটি সংরক্ষিত আছে। এর মধ্যে একটা নীরব মিল আছে। আল্লাহকে দেওয়া কথা রাখা মানুষদের প্রশংসার আয়াত লিখিত মুসহাফে পৌঁছেছে এমন একজনের হাত ধরে, যাঁর একার কথাকে নবী ﷺ দুজনের সমান ধরেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Many Senses of Nahb",
          "bn": "নাহব শব্দের নানা অর্থ"
        },
        "p": [
          {
            "en": "Fa-minhum man qada nahbahu: so among them is he who has fulfilled his nahb. Al-Qurtubi defines the word first: an-nahb is the vow and the covenant, and he gives the verb, nahabtu, anhubu, with three lines of poetry for it. At-Tabari agrees that in the speech of the Arabs an-nahb is the vow, and then lists the other faces the word has: death, as in a line by Dhu ar-Rummah where a man qada nahbahu where the horsemen met; great peril, in a line by Jarir; a march held all day and night without dismounting; and a wager.",
            "bn": "ফামিনহুম মান কাদা নাহবাহু: তাদের কেউ নিজের নাহব পূরণ করেছে। কুরতুবী আগে শব্দটার সংজ্ঞা দেন: নাহব মানে মানত আর অঙ্গীকার। ক্রিয়ারূপও তিনি দেখান, নাহাবতু, আনহুবু, আর সমর্থনে তিনটি কবিতার চরণ আনেন। তাবারীও বলেন, আরবদের ভাষায় নাহব মানে মানত। তারপর তিনি শব্দটার অন্য দিকগুলো গুনে দেন। এক, মৃত্যু, যেমন যুর রুম্মার এক চরণে অশ্বারোহীদের মুখোমুখি হওয়ার জায়গায় এক লোকের নাহব পূরণ হয়। দুই, ভীষণ ঝুঁকি, জারীরের এক চরণে। তিন, দিনরাত না থেমে একটানা পথ চলা। চার, বাজি।"
          },
          {
            "en": "Al-Qurtubi adds the sense of an appointed time, so that qada nahbahu is said of a man who has died, and the sense of a need or aim, which he says is not what the verse means. Then he settles it: the meaning of nahb in this place is the vow, as stated first. Some of them spent their full effort in keeping their covenant until they were killed; others await martyrdom. He also records, introduced with it is said, that an-nahb here is death, and traces that to Ibn 'Abbas.",
            "bn": "কুরতুবী আরও দুটি অর্থ যোগ করেন। একটি নির্ধারিত সময়, তাই কেউ মারা গেলে বলা হয় তার নাহব পূরণ হয়েছে। আরেকটি প্রয়োজন বা লক্ষ্য, তবে তিনি বলেন আয়াতে এ অর্থ উদ্দেশ্য নয়। তারপর তিনি সিদ্ধান্ত দেন: এখানে নাহব মানে মানত, যেমন শুরুতে বলা হয়েছে। তাদের কেউ অঙ্গীকার রাখতে নিজের সবটুকু চেষ্টা ঢেলে দিয়েছে, শেষে নিহত হয়েছে। কেউ শাহাদাতের অপেক্ষায় আছে। 'বলা হয়' কথাটি দিয়ে তিনি আরেকটি মতও আনেন: এখানে নাহব মানে মৃত্যু। এ মত তিনি ইবনে আব্বাস (রাঃ)-এর দিকে সম্পর্কিত করেন।"
          },
          {
            "en": "Ibn Kathir notes that some glossed it as his term of life and that al-Bukhari glossed it as his covenant, and remarks that this comes back to the first. Al-Baghawi keeps both, the vow and death, cites Muqatil for his term, and adds a third sense: he spent his utmost effort in keeping the covenant, from the Arab phrase nahaba in his march, said of a rider who pressed on without halting. The senses lean together. A nahb is a pledge that a person carries to its end, whatever the end turns out to be.",
            "bn": "ইবন কাসীর উল্লেখ করেন, কেউ এর অর্থ করেছেন আয়ুর নির্ধারিত সীমা, আর বুখারী অর্থ করেছেন অঙ্গীকার। তাঁর মন্তব্য, এ অর্থটি প্রথম অর্থেই ফিরে যায়। বাগাভী দুটো অর্থই রাখেন, মানত ও মৃত্যু, মুকাতিল থেকে আনেন নির্ধারিত সময়ের অর্থ। সঙ্গে যোগ করেন তৃতীয় এক অর্থ: অঙ্গীকার রাখতে সে নিজের সর্বোচ্চ চেষ্টা ব্যয় করেছে। এটা এসেছে আরবদের সেই কথা থেকে, যে সওয়ার না থেমে একটানা চলতে থাকে তার বেলায় বলা হয়, সে পথে নাহব করেছে। অর্থগুলো একে অপরের দিকে ঝুঁকে আছে। নাহব হলো এমন অঙ্গীকার, যা মানুষ শেষ পর্যন্ত বয়ে নিয়ে যায়, শেষটা যেমনই হোক।"
          }
        ]
      },
      {
        "h": {
          "en": "Some Gone, Some Still Waiting",
          "bn": "কেউ চলে গেছেন, কেউ অপেক্ষায়"
        },
        "p": [
          {
            "en": "At-Tabari reads the two halves in sequence. Among them is he who finished the work he had vowed to Allah and made binding on himself, and was martyred: some at Badr, some at Uhud, some on other fields. And among them is he who awaits its fulfilment, as those before him fulfilled their loyalty to Allah's covenant, and awaits help from Allah and victory over his enemy. Ibn Ishaq, in at-Tabari's chain, puts the first half simply: he finished his work and returned to his Lord.",
            "bn": "তাবারী দুই অংশ পরপর পড়েন। তাদের কেউ আল্লাহর জন্য যে কাজের মানত করেছিল আর নিজের ওপর অবশ্যকর্তব্য করে নিয়েছিল, তা শেষ করেছে এবং শহীদ হয়েছে। কেউ বদরে, কেউ উহুদে, কেউ অন্য কোনো রণক্ষেত্রে। আর কেউ সে মানত পূরণের অপেক্ষায় আছে, যেমন আগের জনেরা আল্লাহর সঙ্গে অঙ্গীকার পূরণ করে গেছে। সে অপেক্ষা করছে আল্লাহর সাহায্য আর শত্রুর ওপর বিজয়েরও। তাবারীর সনদে ইবনে ইসহাক প্রথম অংশটি সহজ করে বলেন: সে নিজের কাজ শেষ করে রবের কাছে ফিরে গেছে।"
          },
          {
            "en": "Must fulfilling it mean being killed? The early glosses do not all say so. Mujahid, in at-Tabari, says his covenant, so he was killed or lived. Al-Hasan says his death upon truthfulness and loyalty, and Ibn 'Abbas says death upon what he pledged to Allah. As-Sa'di writes killed in Allah's path, or died having discharged his due without lessening it, and the Muyassar likewise has martyred, or died upon truthfulness. Al-Qurtubi, having taken nahb as the vow, explains it as striving until killed. The two framings stand side by side.",
            "bn": "পূরণ করা মানেই কি নিহত হওয়া? প্রথম যুগের ব্যাখ্যাগুলো সবাই তা বলে না। তাবারীতে মুজাহিদ বলেন, নাহব তার অঙ্গীকার, এরপর সে নিহত হোক বা বেঁচে থাকুক। হাসান বলেন, সত্যনিষ্ঠা আর বিশ্বস্ততার ওপর তার মৃত্যু। ইবনে আব্বাস (রাঃ) বলেন, আল্লাহকে যে কথা দিয়েছিল তার ওপর মৃত্যু। সা'দী লেখেন, আল্লাহর পথে নিহত হয়েছে, অথবা নিজের দায় এতটুকু কম না করে আদায় করে মারা গেছে। মুয়াসসারও বলে, শহীদ হয়েছে অথবা সত্যের ওপর মারা গেছে। কুরতুবী নাহবকে মানত ধরে এর ব্যাখ্যা দেন নিহত হওয়া পর্যন্ত চেষ্টা হিসেবে। দুই ধরনের ব্যাখ্যা পাশাপাশিই থাকে।"
          },
          {
            "en": "What is being awaited? Al-Baghawi says martyrdom, and relays Ibn Ishaq: those believers who remained await one of two things, martyrdom or victory. The Muyassar names them as the two best things. Qatadah, in at-Tabari, turns it inward: he awaits truthfulness and loyalty from his own self. As-Sa'di's reading gives the waiting its dignity. The one who waits has already begun to discharge what he owes and has not yet completed it; he hopes to complete it, and he is striving and earnest in it.",
            "bn": "অপেক্ষা কিসের? বাগাভী বলেন, শাহাদাতের। তিনি ইবনে ইসহাক থেকেও আনেন: যে মুমিনরা বেঁচে রইলেন, তারা দুটির একটির অপেক্ষায়, শাহাদাত অথবা বিজয়। মুয়াসসার এ দুটিকে বলে দুই কল্যাণ। তাবারীতে কাতাদা প্রশ্নটা ভেতরের দিকে ঘুরিয়ে দেন: সে নিজের কাছ থেকেই সত্যনিষ্ঠা আর বিশ্বস্ততার অপেক্ষা করছে। সা'দীর ব্যাখ্যা অপেক্ষাকে মর্যাদা দেয়। যে অপেক্ষায় আছে, সে নিজের দায় শোধ করা শুরু করে দিয়েছে, শুধু এখনো শেষ করেনি। শেষ করার আশা রাখে, আর সেজন্য খেটে চলেছে, পূর্ণ আন্তরিকতায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Scent Short of Uhud",
          "bn": "উহুদের এপারে জান্নাতের ঘ্রাণ"
        },
        "p": [
          {
            "en": "One name is tied to this verse more than any other. Al-Bukhari records from Anas ibn Malik (4783): \"We think that this verse was revealed concerning Anas ibn an-Nadr: Among the believers are men true to what they promised Allah.\" The verb is nura, we think. Anas presents it in the language of opinion, as what they understood the verse to be about. Ibn Kathir notes that al-Bukhari alone has it by this route, and that it has supporting reports by other chains.",
            "bn": "এ আয়াতের সঙ্গে একটি নাম সবচেয়ে বেশি জড়িয়ে আছে। বুখারী (৪৭৮৩) আনাস ইবনে মালিক (রাঃ) থেকে বর্ণনা করেন: \"আমাদের ধারণা, এ আয়াত নাযিল হয়েছে আনাস ইবনুন নাদর সম্পর্কে: মুমিনদের মধ্যে এমন কিছু পুরুষ আছে, যারা আল্লাহকে দেওয়া কথা সত্য করে দেখিয়েছে।\" ক্রিয়াটি নুরা, আমাদের ধারণা। আনাস (রাঃ) কথাটা বলছেন ধারণার ভাষায়, আয়াতটি কাদের নিয়ে বলে তাঁরা যা বুঝেছিলেন সে হিসেবে। ইবন কাসীর উল্লেখ করেন, এই সূত্রে কেবল বুখারীই এটা এনেছেন, তবে অন্য সনদে এর সমর্থক বর্ণনা আছে।"
          },
          {
            "en": "The story behind it is in al-Bukhari as well (2805). Anas ibn an-Nadr had missed Badr and said that if Allah let him witness a fight with the idolaters, Allah would see what he would do. At Uhud, when the Muslims fell back, he asked Allah to excuse what his companions had done and disowned what the idolaters had done. He met Sa'd ibn Mu'adh and swore by the Lord of an-Nadr that he could smell Paradise short of Uhud. Sa'd told the Prophet ﷺ that he could not do what Anas did.",
            "bn": "এর পেছনের ঘটনাও বুখারীতে আছে (২৮০৫)। আনাস ইবনুন নাদর (রাঃ) বদরে অংশ নিতে পারেননি। তিনি বলেছিলেন, আল্লাহ যদি তাঁকে মুশরিকদের সঙ্গে কোনো যুদ্ধে হাজির করেন, আল্লাহ দেখবেন তিনি কী করেন। উহুদে মুসলমানরা যখন পিছু হটলেন, তিনি সঙ্গীদের কাজের জন্য আল্লাহর কাছে ওজর পেশ করলেন, আর মুশরিকদের কাজ থেকে নিজের দায়মুক্তি ঘোষণা করলেন। সা'দ ইবনে মুআয (রাঃ)-এর সঙ্গে দেখা হলে নাদরের রবের কসম খেয়ে বললেন, উহুদের এপারেই তিনি জান্নাতের ঘ্রাণ পাচ্ছেন। সা'দ (রাঃ) নবী ﷺ-কে বলেছিলেন, আনাস যা করেছেন, তা তিনি পারেননি।"
          },
          {
            "en": "They found more than eighty wounds on him, from swords, spears and arrows; he had been mutilated, and only his sister knew him, by his fingertips. Anas ends: we used to think, or suppose, that this verse came down about him and those like him. Muslim's version (1903) keeps one more detail: after his first words he feared to say anything beyond them. He promised Allah only one sentence, and kept it. At-Tirmidhi records the account too (3200) and grades it hasan sahih.",
            "bn": "তাঁর দেহে আশিটিরও বেশি আঘাত পাওয়া গেল, তরবারি, বর্শা আর তীরের। মুশরিকরা তাঁর দেহ বিকৃত করেছিল। শুধু তাঁর বোন আঙুলের ডগা দেখে তাঁকে চিনতে পেরেছিলেন। আনাস (রাঃ) শেষ করেন এভাবে: আমরা মনে করতাম, কিংবা ধারণা করতাম, এ আয়াত নাযিল হয়েছে তাঁর আর তাঁর মতো মানুষদের সম্পর্কে। মুসলিমের বর্ণনা (১৯০৩) আরেকটি খুঁটিনাটি ধরে রাখে: প্রথম কথাটুকু বলার পর এর বেশি কিছু বলতে তিনি ভয় পেয়েছিলেন। আল্লাহকে তিনি কথা দিয়েছিলেন মাত্র একটি বাক্যে, আর সেটাই রেখেছিলেন। তিরমিযীও (৩২০০) ঘটনাটি বর্ণনা করে একে হাসান সহীহ বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Other Names Under the Verse",
          "bn": "আয়াতের সঙ্গে আরও যাঁদের নাম"
        },
        "p": [
          {
            "en": "The commentators widen the circle. Al-Qurtubi gives as examples of those who strove to keep their covenant until they were killed Hamzah, Sa'd ibn Mu'adh, Anas ibn an-Nadr and others. Al-Baghawi cites Muqatil for Hamzah and his companions, and Ibn Ishaq for those martyred at Badr and Uhud. Anas's own words in al-Bukhari already pointed this way: about him and those like him. The verse says rijal, men, in the plural, and the reports read it as a description that many fit, not a label for one.",
            "bn": "তাফসীরকারেরা পরিধিটা বড় করেন। অঙ্গীকার রাখতে গিয়ে যাঁরা নিহত হওয়া পর্যন্ত চেষ্টা করেছেন, কুরতুবী তাঁদের উদাহরণ দেন হামযা, সা'দ ইবনে মুআয, আনাস ইবনুন নাদর (রাঃ) ও অন্যদের নাম দিয়ে। বাগাভী মুকাতিল থেকে আনেন হামযা (রাঃ) ও তাঁর সঙ্গীদের কথা, আর ইবনে ইসহাক থেকে বদর ও উহুদের শহীদদের কথা। বুখারীতে আনাস (রাঃ)-এর নিজের কথাও এদিকেই ইঙ্গিত করে: তাঁর আর তাঁর মতো মানুষদের সম্পর্কে। আয়াত বলছে রিজাল, বহুবচনে। বর্ণনাগুলোও একে পড়ে এমন এক বর্ণনা হিসেবে, যা অনেকের সঙ্গে মেলে, কোনো একজনের নামফলক হিসেবে নয়।"
          },
          {
            "en": "Al-Baghawi also brings, under this verse, the words of Khabbab ibn al-Aratt, which al-Bukhari records (1276). They emigrated with the Prophet ﷺ seeking Allah's face, so their reward fell due with Allah. Some died having taken nothing of it in this world, among them Mus'ab ibn 'Umayr, killed at Uhud; only a cloak could be found to shroud him, and the Prophet ﷺ told them to cover his head and lay idhkhir grass over his feet. Al-Bukhari's narration does not mention the verse; the link is al-Baghawi's placing.",
            "bn": "এ আয়াতের আলোচনায় বাগাভী খাব্বাব ইবনুল আরাত (রাঃ)-এর কথাও আনেন, যা বুখারী বর্ণনা করেছেন (১২৭৬)। তাঁরা আল্লাহর সন্তুষ্টি চেয়ে নবী ﷺ-এর সঙ্গে হিজরত করেছিলেন, তাই তাঁদের প্রতিদান আল্লাহর দায়িত্বে গেল। কেউ কেউ দুনিয়ায় তার কিছুই ভোগ না করে চলে গেলেন। তাঁদের একজন মুসআব ইবনে উমাইর (রাঃ), উহুদে নিহত। কাফনের জন্য একটা চাদর ছাড়া কিছু মেলেনি। নবী ﷺ বললেন মাথা ঢেকে দিতে আর পায়ের ওপর ইযখির ঘাস বিছিয়ে দিতে। বুখারীর বর্ণনায় আয়াতের উল্লেখ নেই। এই সংযোগ বাগাভীর বিন্যাস থেকে।"
          },
          {
            "en": "Talhah ibn 'Ubaydullah is named often in these reports. Al-Bukhari records from Qays (4063): \"I saw Talhah's hand paralysed; he had shielded the Prophet ﷺ with it on the day of Uhud.\" Several narrations go further and attach Talhah's name to qada nahbahu through words raised to the Prophet ﷺ. At-Tirmidhi records two of them, grading one hasan gharib and the other gharib, and grades a third related report gharib with a remark on its narrators' memory. They are mentioned here and not quoted.",
            "bn": "এসব বর্ণনায় তালহা ইবনে উবাইদুল্লাহ (রাঃ)-এর নাম বারবার আসে। বুখারী (৪০৬৩) কায়স থেকে বর্ণনা করেন: \"আমি তালহার হাত অবশ দেখেছি। উহুদের দিন সেই হাত দিয়ে তিনি নবী ﷺ-কে আড়াল করেছিলেন।\" কয়েকটি বর্ণনা আরও এগিয়ে নবী ﷺ-এর বাণী হিসেবে কাদা নাহবাহু কথাটির সঙ্গে তালহা (রাঃ)-এর নাম জুড়ে দেয়। তিরমিযী এর দুটি বর্ণনা করেছেন, একটিকে বলেছেন হাসান গরীব, অন্যটিকে গরীব। সংশ্লিষ্ট তৃতীয় আরেকটি বর্ণনাকেও তিনি গরীব বলেছেন এবং বর্ণনাকারীদের স্মৃতিশক্তি নিয়ে আপত্তির কথা উল্লেখ করেছেন। তাই এখানে এগুলোর শুধু উল্লেখ রইল, উদ্ধৃতি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Altered by Any Alteration",
          "bn": "তিল পরিমাণও বদল নেই"
        },
        "p": [
          {
            "en": "Wa ma baddalu tabdila: and they did not alter by any alteration. Ibn Kathir: they did not change their covenant or exchange loyalty for treachery, but held to what they had pledged, unlike the hypocrites of 33:13 and 33:15. Qatadah, in at-Tabari, describes it from within: they did not doubt or waver in their religion, nor take another in its place. Ibn Zayd: they did not change their religion as the hypocrites changed. The waiting ones are included in this clause as fully as the fallen.",
            "bn": "ওয়া মা বাদ্দালু তাবদীলা: আর তারা কোনো রকম বদলই করেনি। ইবন কাসীর বলেন, তারা নিজেদের অঙ্গীকার পাল্টায়নি, বিশ্বস্ততার বদলে বিশ্বাসঘাতকতা নেয়নি। যে কথা দিয়েছিল, তার ওপরই টিকে ছিল, ৩৩:১৩ ও ৩৩:১৫ আয়াতের মুনাফিকদের মতো নয়। তাবারীতে কাতাদা ব্যাপারটা ভেতর থেকে দেখান: দ্বীন নিয়ে তারা সন্দেহ করেনি, দোদুল্যমান হয়নি, তার বদলে অন্য কিছুও গ্রহণ করেনি। ইবনে যায়দ বলেন, মুনাফিকরা যেভাবে দ্বীন বদলেছে, এরা সেভাবে বদলায়নি। যারা চলে গেছেন আর যারা অপেক্ষায় আছেন, এ বাক্যাংশ দুই দলকেই সমানভাবে ধারণ করে।"
          },
          {
            "en": "As-Sa'di closes the verse on the same note: they never left the covenant, never swerved and never changed, as others had changed. These, he says, are men in truth; others bear the outward form of men, while their qualities fall short of men's. His word answers the verse's own rijal. The measure he gives is not lineage, number or rank, but the pledge that was kept when keeping it cost something, under the same siege that exposed the excuses of 33:13.",
            "bn": "সা'দী আয়াতটির আলোচনা শেষ করেন একই সুরে: তারা কখনো অঙ্গীকার ছাড়েনি, বাঁকেনি, অন্যরা যেভাবে বদলেছে সেভাবে বদলায়নি। তাঁর ভাষায়, এরাই আসল পুরুষ। বাকিদের চেহারা পুরুষের মতো হলেও গুণে তারা পুরুষের স্তরে পৌঁছায়নি। তাঁর এ কথা আয়াতের রিজাল শব্দেরই জবাব। তিনি যে মাপকাঠি দেন, তা বংশ, সংখ্যা বা পদমর্যাদা নয়। মাপকাঠি হলো সেই অঙ্গীকার, যা রাখতে দাম দিতে হয়েছিল, সেই একই ঘেরাওয়ে, যেখানে ৩৩:১৩ আয়াতের অজুহাতগুলো ধরা পড়ে গিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Promising Only What You Mean",
          "bn": "যা রাখবেন, শুধু তা-ই কথা দিন"
        },
        "p": [
          {
            "en": "This should be said plainly. The verse describes what its text describes: believers who kept their pledge during the siege, set beside hypocrites who broke theirs. It licenses nothing against any living person or community. It is no scale for ranking the Companions, and no warrant for calling anyone today a breaker of covenant; the verse itself praises them. The next verse, 33:24, leaves the reckoning with Allah: He rewards the truthful for their truth, and punishes the hypocrites if He wills, or turns to them in mercy.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: এক ঘেরাওয়ের সময় কিছু মুমিন কথা রেখেছিলেন, আর তাঁদের পাশে রাখা হয়েছে কথা ভাঙা মুনাফিকদের। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। সাহাবিদের মান যাচাইয়ের দাঁড়িপাল্লাও এটা নয়, আজকের কাউকে অঙ্গীকার ভঙ্গকারী বলার সনদও নয়। আয়াতটি তো তাঁদের প্রশংসাই করে। পরের আয়াত ৩৩:২৪ হিসাবের ভার আল্লাহর হাতেই রাখে: তিনি সত্যবাদীদের সত্যের প্রতিদান দেবেন, আর চাইলে মুনাফিকদের শাস্তি দেবেন, নয়তো তাদের তওবা কবুল করবেন।"
          },
          {
            "en": "What the verse asks of a reader is quieter. Anas ibn an-Nadr made Allah a promise in a single sentence and feared to say more. The vows that hold are often those spoken carefully. As-Sa'di's waiting man is also a model: his test has not come, yet he is already paying what he owes. Most of us live in that second half of the verse. The question it leaves is whether, when our day arrives, we will be found unchanged, or will discover that we altered the pledge long before.",
            "bn": "পাঠকের কাছে আয়াতটির দাবি আরও নীরব। আনাস ইবনুন নাদর (রাঃ) আল্লাহকে এক বাক্যের কথা দিয়েছিলেন, এর বেশি বলতে ভয় পেয়েছিলেন। যে অঙ্গীকার টিকে থাকে, প্রায়ই তা মেপে বলা অঙ্গীকার। সা'দী যে অপেক্ষমাণ মানুষের ছবি আঁকেন, সে-ও এক আদর্শ। তার পরীক্ষা এখনো আসেনি, তবু সে নিজের দায় শোধ করে চলেছে। আমাদের বেশিরভাগের জীবন কাটে আয়াতের এই দ্বিতীয় অংশে। প্রশ্নটা তাই থেকে যায়: আমাদের দিন যখন আসবে, তখন কি আমাদের অপরিবর্তিত পাওয়া যাবে? নাকি দেখা যাবে, অঙ্গীকারটা আমরা অনেক আগেই বদলে ফেলেছি?"
          }
        ]
      }
    ]
  },
  "33:25": {
    "sections": [
      {
        "h": {
          "en": "How the Siege Account Closes",
          "bn": "অবরোধের বিবরণ যেভাবে শেষ হয়"
        },
        "p": [
          {
            "en": "Wa radda-llahu-lladhina kafaru bi-ghayzihim lam yanalu khayra: and Allah turned back those who disbelieved, in their rage, having gained no good. The verse closes the account of the Trench that opened at 33:9. In between, the surah has drawn the hypocrites who slipped away and the believers who saw the confederate armies and said, this is what Allah and His Messenger promised us. Verse 24 gave the purpose of the trial: that Allah may reward the truthful for their truthfulness. Verse 25 now tells how it ended, in three short clauses and a closing pair of divine names.",
            "bn": "ওয়া রাদ্দাল্লাহুল্লাযীনা কাফারূ বিগাইযিহিম লাম ইয়ানালূ খাইরা: আর আল্লাহ কাফিরদের তাদের রাগসহই ফিরিয়ে দিলেন, তারা কোনো কল্যাণ পায়নি। পরিখার যুদ্ধের যে বিবরণ ৩৩:৯ আয়াতে শুরু হয়েছিল, এ আয়াতে তা শেষ হলো। মাঝখানে সূরাটি দুই দলের ছবি এঁকেছে। একদিকে মুনাফিকরা, যারা চুপিসারে সরে পড়েছিল। অন্যদিকে মু'মিনরা, যারা সম্মিলিত বাহিনী দেখে বলেছিলেন, এ তো সেই জিনিস, যার ওয়াদা আল্লাহ ও তাঁর রসূল আমাদের দিয়েছিলেন। ২৪ নম্বর আয়াত পরীক্ষার উদ্দেশ্য জানিয়েছে: সত্যবাদীদের আল্লাহ যেন তাদের সত্যের প্রতিদান দেন। এবার ২৫ নম্বর আয়াত জানায় ঘটনার শেষটা। তিনটি ছোট বাক্যাংশ, তারপর আল্লাহর দুটি নাম।"
          },
          {
            "en": "The grammar carries its own lesson. Allah is the subject of both verbs: He turned them back, and He spared the believers the fighting. Nothing in the clause credits the trench, the night watches or the numbers on either side. The siege that 33:10 described through swerving eyes and hearts risen to the throats ends without a single human deed named. The two verses that follow turn to a different party and a different outcome. Their events belong to those verses, and this article leaves them there.",
            "bn": "বাক্যের গঠনেই এখানে একটা শিক্ষা লুকিয়ে আছে। দুটি ক্রিয়ারই কর্তা আল্লাহ। তিনিই তাদের ফিরিয়ে দিলেন, তিনিই মু'মিনদের যুদ্ধ থেকে রেহাই দিলেন। পরিখা, রাত জেগে পাহারা বা দুই পক্ষের সৈন্যসংখ্যা, কোনোটার কৃতিত্ব এ বাক্যে নেই। ৩৩:১০ আয়াত যে অবরোধের ছবি এঁকেছিল বিস্ফারিত চোখ আর কণ্ঠনালীতে উঠে আসা হৃদয় দিয়ে, তা শেষ হলো কোনো মানুষের কোনো কাজের নাম না নিয়েই। পরের দুই আয়াত অন্য এক দল আর অন্য এক পরিণতির কথা বলে। সেসব ঘটনা ওই আয়াতগুলোরই বিষয়, এ লেখায় সেগুলো তোলা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Carrying Only Their Rage",
          "bn": "সঙ্গে শুধু নিজেদের ক্রোধ"
        },
        "p": [
          {
            "en": "Who are those who disbelieved here? At-Tabari answers: those who disbelieved in Allah and His Messenger, of Quraysh and Ghatafan. He cites Yazid ibn Ruman, through Ibn Ishaq, for the same two names, and al-Baghawi gives them too. Mujahid, in at-Tabari's report, says simply: the confederates. Qatadah makes it personal: that was the day of Abu Sufyan and the confederates, and Allah turned back Abu Sufyan and his companions in their rage, having gained no good.",
            "bn": "এখানে 'যারা কুফরি করেছিল' বলতে কারা? তাবারীর উত্তর: যারা আল্লাহ ও তাঁর রসূলকে অস্বীকার করেছিল, কুরাইশ ও গাতাফান গোত্রের লোকেরা। ইবন ইসহাকের সূত্রে ইয়াযীদ ইবন রূমান থেকেও তিনি এই দুই নাম আনেন, বাগাভীও একই কথা বলেন। তাবারীর বর্ণনায় মুজাহিদ শুধু বলেন: সম্মিলিত বাহিনী। কাতাদা আরও নির্দিষ্ট করে বলেন, সেটা ছিল আবু সুফিয়ান ও তার মিত্রদের দিন। আবু সুফিয়ান ও তার সঙ্গীদের আল্লাহ তাদের রাগসহই ফিরিয়ে দিলেন, তারা কোনো কল্যাণ পায়নি।"
          },
          {
            "en": "Al-Qurtubi relays, from Muhammad ibn 'Amr, who traces it back to 'Aishah, a narrower identification: those who disbelieved here are Abu Sufyan and 'Uyaynah ibn Badr. Abu Sufyan went back to Tihamah, and 'Uyaynah went back to Najd. Al-Qurtubi gives no chain beyond those names. The picture is still telling. An alliance that had arrived as one mass outside Madinah left as two leaders riding off to two separate homelands.",
            "bn": "কুরতুবী মুহাম্মাদ ইবন আমর থেকে একটি বর্ণনা আনেন, যা তিনি আয়িশা (রাঃ) পর্যন্ত পৌঁছান। সেখানে পরিচয় আরও সংকীর্ণ: এখানে কাফির বলতে আবু সুফিয়ান আর উয়াইনা ইবন বদর। আবু সুফিয়ান ফিরে গেল তিহামায়, উয়াইনা ফিরে গেল নাজদে। এই নামগুলোর বাইরে কুরতুবী কোনো সনদ উল্লেখ করেননি। তবু ছবিটা অর্থবহ। যে জোট মদীনার বাইরে এসেছিল এক বিশাল দল হয়ে, সে ফিরল দুই নেতার দুই আলাদা দেশের পথে।"
          },
          {
            "en": "Then bi-ghayzihim, in their rage. At-Tabari glosses it as their distress and gloom, at missing the victory they had hoped for and being disappointed of the conquest they had coveted. Al-Baghawi puts it as a wound left open: Allah did not heal their breasts by letting them reach what they wanted. In as-Sa'di's telling they had come furious, certain the turn of fortune would be theirs, deceived by their gathered crowds, pleased with their alliance, glad of their numbers and equipment. They went away with their rage, he says, and that too was Allah's help to His believing servants.",
            "bn": "তারপর বিগাইযিহিম, তাদের ক্রোধসহ। তাবারী এর ব্যাখ্যা দেন তাদের মনঃকষ্ট আর বিষাদ দিয়ে। যে বিজয়ের আশা করেছিল তা হাতছাড়া হলো, যে জয়ের লোভ করেছিল তাতে ব্যর্থ হলো। বাগাভীর কথায় এ যেন না-সারা এক ক্ষত: তারা যা চেয়েছিল তা পাইয়ে দিয়ে আল্লাহ তাদের বুক ঠান্ডা করেননি। সা'দী বর্ণনা দেন, তারা কোন মেজাজে এসেছিল। রাগে ফুঁসছিল, নিশ্চিত ছিল যে পাল্লা তাদের দিকেই ভারী হবে। নিজেদের ভিড় দেখে ধোঁকায় পড়েছিল, জোট বাঁধতে পেরে মুগ্ধ ছিল, লোকবল আর অস্ত্রশস্ত্র দেখে খুশি ছিল। সা'দী বলেন, তারা ফিরে গেল রাগ নিয়েই, আর এটাও মু'মিন বান্দাদের প্রতি আল্লাহর সাহায্য।"
          }
        ]
      },
      {
        "h": {
          "en": "No Good in Either World",
          "bn": "দুই জগতের কোথাও কল্যাণ নেই"
        },
        "p": [
          {
            "en": "Lam yanalu khayra, they gained no good. The commentators measure that good on different scales. At-Tabari keeps it close to the field: they took from the Muslims neither wealth nor captives. Al-Baghawi gives a single word, zafar, victory. Ibn Kathir and the Muyassar widen it to both worlds: no good in this life and none in the next. In this world they missed the triumph and the spoils they had set their hearts on. In the Hereafter they gained nothing, because of the sins they took on by openly fighting the Messenger ﷺ, resolving to kill him and to wipe out his army.",
            "bn": "লাম ইয়ানালূ খাইরা, তারা কোনো কল্যাণ পায়নি। এই কল্যাণ তাফসীরকারেরা মাপেন ভিন্ন ভিন্ন মাপকাঠিতে। তাবারী কথাটা রণক্ষেত্রেই রাখেন: মুসলমানদের কাছ থেকে তারা না কোনো সম্পদ পেয়েছে, না কোনো বন্দী। বাগাভী বলেন একটিমাত্র শব্দে, যাফার, অর্থাৎ বিজয়। ইবন কাসীর ও মুয়াসসার একে ছড়িয়ে দেন দুই জগতে: দুনিয়াতেও কোনো কল্যাণ নেই, আখিরাতেও নেই। দুনিয়াতে তারা হারাল সেই জয় আর গনীমত, যার আশায় বুক বেঁধেছিল। আখিরাতেও কিছু পেল না, কারণ রসূল ﷺ-এর বিরুদ্ধে প্রকাশ্য শত্রুতায় নেমে, তাঁকে হত্যা আর তাঁর বাহিনীকে নির্মূল করার সংকল্প করে তারা গুনাহের বোঝা কাঁধে তুলেছিল।"
          },
          {
            "en": "Ibn Kathir then states the principle behind the second half: whoever resolves on a thing and makes his resolve real by acting on it is, in truth, like its doer. The confederates never crossed the trench, yet the march and the siege had already turned intention into deed. The readings differ in reach more than they conflict. At-Tabari counts what the attackers failed to carry away; Ibn Kathir counts what they carried with them. For the reader, the point is sober: an intention pursued to the edge of action is not weightless.",
            "bn": "দ্বিতীয় অংশের পেছনের নীতিটাও ইবন কাসীর বলে দেন: কেউ কোনো কিছুর সংকল্প করে কাজের মধ্য দিয়ে সেই সংকল্পকে সত্যি করে তুললে, আসলে সে কাজটা যে করেছে তার মতোই। সম্মিলিত বাহিনী পরিখা পার হতে পারেনি। কিন্তু এই অভিযান আর অবরোধেই তাদের নিয়ত কাজে রূপ নিয়ে ফেলেছিল। দুই ব্যাখ্যার তফাতটা পরিধির, বিরোধের নয়। তাবারী হিসাব করেন আক্রমণকারীরা কী নিয়ে যেতে পারেনি। ইবন কাসীর হিসাব করেন তারা কী বয়ে নিয়ে গেল। পাঠকের জন্য কথাটা গুরুগম্ভীর: যে নিয়ত কাজের দোরগোড়া পর্যন্ত টেনে নেওয়া হয়েছে, তা ওজনহীন নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Spared the Clash of Arms",
          "bn": "অস্ত্রের মুখোমুখি হতে হয়নি"
        },
        "p": [
          {
            "en": "Wa kafa-llahu-l-mu'minina-l-qital: and Allah spared the believers the fighting. At-Tabari says He did it with hosts of angels and the wind He sent against them, and Qatadah, in his report, says the same; al-Baghawi names the angels and the wind. The wind and the unseen armies were already told at 33:9. What this clause adds is the verb kafa, to suffice, to stand in for. Ibn Kathir draws it out: they did not need to meet the enemy in open combat and single duels to drive them from their land. Allah alone sufficed; He helped His servant and honoured His troops.",
            "bn": "ওয়া কাফাল্লাহুল মু'মিনীনাল কিতাল: আর মু'মিনদের যুদ্ধের জন্য আল্লাহই যথেষ্ট হলেন। তাবারী বলেন, তিনি তা করেছেন ফেরেশতাদের বাহিনী আর তাদের উপর পাঠানো বাতাস দিয়ে। কাতাদার বর্ণনাতেও একই কথা, বাগাভীও ফেরেশতা আর বাতাসের নাম নেন। বাতাস আর অদৃশ্য বাহিনীর কাহিনি ৩৩:৯ আয়াতে আগেই বলা হয়েছে। এ বাক্যাংশ নতুন যা যোগ করে, তা হলো কাফা ক্রিয়াটি: যথেষ্ট হওয়া, কারও জায়গায় নিজে দাঁড়িয়ে যাওয়া। ইবন কাসীর কথাটা খুলে বলেন। শত্রুকে তাদের দেশ থেকে হটাতে মু'মিনদের সম্মুখ লড়াই বা দ্বন্দ্বযুদ্ধে নামতে হয়নি। আল্লাহ একাই যথেষ্ট হয়েছেন। তিনি তাঁর বান্দাকে সাহায্য করেছেন, আর তাঁর বাহিনীকে মর্যাদা দিয়েছেন।"
          },
          {
            "en": "As-Sa'di widens the means. Allah sufficed them, he says, by what He arranged for them of means, both the ordinary kind and the kind that comes by His decree alone. The Muyassar is briefer: by the means with which He supported them. That phrasing leaves room for the trench that was dug and the posts that were held, alongside the wind no one could summon. Al-Qurtubi adds one more strand: the wind and the hosts drove the attackers back, Banu Qurayzah returned to their fortresses, and their matter too was settled by terror.",
            "bn": "সা'দী উপায়ের পরিধিটা বাড়িয়ে দেন। তাঁর ভাষায়, আল্লাহ তাদের জন্য যথেষ্ট হয়েছেন সেসব উপায় দিয়ে, যা তিনি তাদের জন্য সাজিয়ে দিয়েছিলেন। তার কিছু ছিল স্বাভাবিক উপায়, আর কিছু এসেছিল কেবল তাঁর তাকদীর থেকে। মুয়াসসার আরও সংক্ষেপে বলে, যেসব উপায় দিয়ে তিনি তাদের শক্তি জুগিয়েছেন। এ কথায় জায়গা থাকে খুঁড়ে রাখা পরিখার জন্য, আঁকড়ে ধরে রাখা পাহারার জন্যও, পাশাপাশি সেই বাতাসের জন্য, যা ডেকে আনার সাধ্য কারও ছিল না। কুরতুবী আরও একটি দিক যোগ করেন। বাতাস আর বাহিনী আক্রমণকারীদের হটিয়ে দিল, বনু কুরাইযা ফিরে গেল নিজেদের দুর্গে, আর তাদের বিষয়টাও মীমাংসা হলো ভীতি দিয়ে।"
          },
          {
            "en": "Ibn Kathir also finds a fit between the means and the men. They had gathered out of hawa, whim: a mixture of scattered tribes, parties and opinions. So it suited that Allah should send hawa', moving air, to break up what whim had assembled. He adds that had Allah not made His Messenger a mercy to the worlds, that wind would have been harsher on them than the barren wind sent on 'Ad, and the English abridgement of his tafsir cites 8:33 here: Allah would not punish them while you are among them.",
            "bn": "ইবন কাসীর উপায় আর মানুষগুলোর মধ্যে একটা মিলও দেখান। এখানে আরবি দুটি শব্দের ধ্বনির মিল আছে। তারা জড়ো হয়েছিল হাওয়া, অর্থাৎ প্রবৃত্তির টানে: নানা গোত্র, নানা দল আর নানা মতের এক জগাখিচুড়ি। তাই মানানসই ছিল যে আল্লাহ পাঠাবেন হাওয়া', অর্থাৎ বয়ে চলা বাতাস, যা প্রবৃত্তির জড়ো করা জিনিস ছত্রভঙ্গ করে দেবে। তিনি আরও বলেন, আল্লাহ যদি তাঁর রসূলকে বিশ্বজগতের জন্য রহমত না বানাতেন, তবে আদ জাতির উপর পাঠানো বন্ধ্যা বাতাসের চেয়েও কঠিন হতো এ বাতাস। তাঁর তাফসীরের ইংরেজি সংক্ষেপ এখানে ৮:৩৩ আয়াত উদ্ধৃত করে: তুমি তাদের মাঝে থাকা অবস্থায় আল্লাহ তাদের শাস্তি দেবেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Prayers Made Up in Order",
          "bn": "ক্রমানুসারে কাযা নামাজ"
        },
        "p": [
          {
            "en": "An-Nasa'i (661) records from Abu Sa'id al-Khudri: \"On the day of al-Khandaq the idolaters kept us from praying Zuhr until the sun had gone down; that was before the revelation concerning fighting was revealed. Then Allah, the Mighty and Sublime, revealed: Allah sufficed for the believers in the fighting. The Messenger of Allah ﷺ commanded Bilal to say the iqamah for Zuhr, and he offered it just as he used to offer it on time. Then he said the iqamah for 'Asr and he offered it just as he used to offer it on time. Then he called the adhan for Maghrib and offered it on time.\"",
            "bn": "নাসাঈ তাঁর সুনানে (৬৬১) আবু সাঈদ খুদরী (রাঃ)-এর একটি বর্ণনা এনেছেন, যা এই বাক্যাংশকে এক কঠিন দিনের সঙ্গে বেঁধে দেয়: \"খন্দকের দিন মুশরিকরা আমাদের যোহরের নামাজ থেকে আটকে রেখেছিল, এমনকি সূর্য ডুবে গেল। এটা ছিল যুদ্ধ বিষয়ে যা নাযিল হওয়ার তা নাযিল হওয়ার আগের ঘটনা। তখন মহিমান্বিত আল্লাহ নাযিল করলেন: যুদ্ধে মু'মিনদের জন্য আল্লাহই যথেষ্ট হলেন। রসূলুল্লাহ ﷺ বিলালকে নির্দেশ দিলেন, তিনি যোহরের ইকামত দিলেন। নবী ﷺ তা আদায় করলেন ঠিক যেভাবে সময়মতো আদায় করতেন। তারপর আসরের ইকামত দিয়ে তা আদায় করলেন যেভাবে সময়মতো করতেন। তারপর মাগরিবের আযান দিয়ে তা সময়মতো আদায় করলেন।\""
          },
          {
            "en": "The page we fetched shows no grading from an-Nasa'i. At-Tabari relays the same report from Abu Sa'id through Ibn Abi Dhi'b, with a different count: Zuhr, 'Asr, Maghrib and 'Isha' were all held back until well into the night, when, in his wording, we were sufficed. Each prayer then had its own iqamah, and he notes this was before the prayer of fear was revealed, quoting 2:239. What both show is what relief looked like: the first thing done once the danger lifted was prayer, offered with the same care as in its time.",
            "bn": "আমরা যে পাতা দেখেছি, তাতে নাসাঈর কোনো মান-নির্ধারণ নেই। তাবারীও ইবন আবী যি'বের সূত্রে আবু সাঈদ (রাঃ) থেকে একই বর্ণনা আনেন, তবে সংখ্যাটা আলাদা। সেখানে যোহর, আসর, মাগরিব ও এশা চার ওয়াক্তই আটকে ছিল, রাত অনেকটা গড়িয়ে যাওয়া পর্যন্ত। তারপর, তাঁর বর্ণনার ভাষায়, আমাদের জন্য যথেষ্ট করা হলো। প্রতিটি নামাজের জন্য আলাদা ইকামত দেওয়া হয়। তাবারী জানান, এটা ছিল ভয়ের সময়ের নামাজের বিধান নাযিল হওয়ার আগে, আর এখানে তিনি ২:২৩৯ আয়াত উদ্ধৃত করেন। তবে দুটোই দেখায় স্বস্তির চেহারাটা কেমন ছিল। বিপদ কাটার পর প্রথম কাজ ছিল নামাজ, সময়মতো যে যত্নে পড়া হতো সেই যত্নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "He Alone Defeated the Clans",
          "bn": "দলগুলোকে তিনি একাই হারালেন"
        },
        "p": [
          {
            "en": "Ibn Kathir links the clause on sufficing to a praise the Prophet ﷺ used to repeat, and says al-Bukhari and Muslim both record it from Abu Hurayrah. Al-Bukhari's wording (4114) is: \"Allah's Messenger ﷺ used to say, None has the right to be worshipped except Allah Alone (Who) honoured His warriors and made His slave victorious, and He (Alone) defeated the clans; so there is nothing after Him.\" We quote al-Bukhari's text, which he includes in his Sahih.",
            "bn": "ইবন কাসীর যথেষ্ট হওয়ার এই বাক্যাংশের সঙ্গে নবী ﷺ-এর বারবার বলা এক প্রশংসাকে যুক্ত করেন। তিনি জানান, বুখারী ও মুসলিম দুজনেই আবু হুরায়রা (রাঃ) থেকে তা বর্ণনা করেছেন। বুখারীর (৪১১৪) ভাষ্য এরকম: \"রসূলুল্লাহ ﷺ বলতেন, এক আল্লাহ ছাড়া কোনো উপাস্য নেই। তিনি তাঁর বাহিনীকে মর্যাদা দিয়েছেন, তাঁর বান্দাকে বিজয়ী করেছেন, আর দলগুলোকে তিনি একাই পরাস্ত করেছেন। তাঁর পরে আর কিছুই নেই।\" আমরা বুখারীর ভাষ্যই রাখছি, যা তিনি তাঁর সহীহ গ্রন্থে এনেছেন।"
          },
          {
            "en": "Ibn Kathir sets beside it the supplication made before the relief, which he cites from the two Sahihs through 'Abdullah ibn Abi Awfa. Al-Bukhari's wording (4115): \"Allah's Messenger ﷺ invoked evil upon the clans saying, Allah, the Revealer of the Holy Book, the Quick Taker of the accounts! Please defeat the clans. O Allah! Defeat them and shake them.\" Neither narration is a report of the verse's revelation. Read together, though, they frame it: a plea for defeat beforehand, and afterwards a praise that gives the defeat to Allah alone, exactly as the verse's grammar does.",
            "bn": "এর পাশে ইবন কাসীর রাখেন স্বস্তি আসার আগের দোয়াটি, যা তিনি আবদুল্লাহ ইবন আবী আওফা (রাঃ)-এর সূত্রে দুই সহীহ গ্রন্থ থেকে উদ্ধৃত করেন। বুখারীর (৪১১৫) ভাষ্য: \"রসূলুল্লাহ ﷺ দলগুলোর বিরুদ্ধে বদদোয়া করে বললেন, হে আল্লাহ, কিতাব নাযিলকারী, দ্রুত হিসাব গ্রহণকারী! দলগুলোকে পরাজিত করুন। হে আল্লাহ, তাদের পরাজিত করুন, তাদের প্রকম্পিত করুন।\" দুটি বর্ণনার কোনোটিই এ আয়াত নাযিলের ঘটনা নয়। তবে একসঙ্গে পড়লে আয়াতটি যেন দুই দিক থেকে বাঁধা পড়ে। আগে পরাজয়ের জন্য মিনতি, পরে এমন প্রশংসা, যা পরাজয়ের কৃতিত্ব দেয় কেবল আল্লাহকে। আয়াতের বাক্যগঠনও ঠিক তাই করে।"
          }
        ]
      },
      {
        "h": {
          "en": "From Defending to Setting Out",
          "bn": "আত্মরক্ষা থেকে অভিযানের পথে"
        },
        "p": [
          {
            "en": "Ibn Kathir finds a second meaning in the same clause: a sign that the war between the believers and Quraysh had been laid down, and that is what followed. The idolaters did not march on them again; the Muslims went out to them in their own land. Al-Bukhari (4110) records from Sulayman ibn Surad: \"When the clans were driven away, I heard the Prophet ﷺ saying, From now onwards we will go to attack them and they will not come to attack us, but we will go to them.\" Al-Bukhari includes it in his Sahih.",
            "bn": "একই বাক্যাংশে ইবন কাসীর আরেকটি অর্থ খুঁজে পান। এতে ইঙ্গিত আছে যে মু'মিনদের সঙ্গে কুরাইশের যুদ্ধ এখানেই থামল, আর পরে ঘটেছেও তাই। মুশরিকরা আর তাদের উপর চড়াও হয়নি, বরং মুসলমানরাই তাদের দেশে গিয়ে অভিযান চালিয়েছে। বুখারী (৪১১০) সুলাইমান ইবন সুরাদ (রাঃ) থেকে বর্ণনা করেন: \"দলগুলো যখন হটে গেল, আমি নবী ﷺ-কে বলতে শুনলাম, এখন থেকে আমরাই তাদের উপর অভিযান চালাব, তারা আর আমাদের উপর আসবে না, আমরাই তাদের দিকে যাব।\" বুখারী এটি তাঁর সহীহ গ্রন্থে এনেছেন।"
          },
          {
            "en": "This needs saying plainly. The verse tells how one coalition, which the commentators name as Quraysh and Ghatafan, was turned back from one city in one war, and the verses after it concern a party of the People of the Book in that same war. None of it licenses anything against any living person or community, Jewish or otherwise. It is no charter for any present-day war and no warrant to name an enemy today. The Prophet's words, we will go to them, reported a turn in that conflict; they are not an instruction to the reader.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বলে, এক যুদ্ধে একটি জোটকে কীভাবে একটি শহর থেকে ফিরিয়ে দেওয়া হলো। তাফসীরকারেরা সেই জোটের নাম বলেন কুরাইশ ও গাতাফান। পরের আয়াতগুলো একই যুদ্ধে আহলে কিতাবের একটি দলের কথা বলে। এর কোনো কিছুই আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কোনো অনুমতি দেয় না, ইহুদি হোক বা অন্য কেউ। আজকের কোনো যুদ্ধের সনদও এটা নয়, আজ কাউকে শত্রু ঠিক করে নেওয়ার ছাড়পত্রও নয়। 'আমরাই তাদের দিকে যাব', নবী ﷺ-এর এ কথা ছিল সেই সংঘাতের মোড় ঘোরার খবর। পাঠকের জন্য এটা কোনো নির্দেশ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Strength That Needs No Ally",
          "bn": "যে শক্তির কোনো সহায় লাগে না"
        },
        "p": [
          {
            "en": "Wa kana-llahu qawiyyan 'aziza: and Allah is ever Strong, Mighty. At-Tabari explains qawiyy as strong to do whatever He wills with His creation, giving victory to whom He wills over whom He wills to forsake, overcome by no one; and 'aziz as severe in vengeance on those of His enemies He punishes. Al-Baghawi has strong in His dominion, mighty in His retribution. Al-Qurtubi: strong in His command, mighty and never overcome. The Muyassar: strong, never overpowered or subdued, mighty in His dominion and authority.",
            "bn": "ওয়া কানাল্লাহু কাওয়িয়্যান আযীযা: আর আল্লাহ সর্বশক্তিমান, মহাপরাক্রমশালী। তাবারী কাওয়ী নামের ব্যাখ্যা দেন এভাবে: সৃষ্টির সঙ্গে যা ইচ্ছা তা করার শক্তি তাঁর আছে। যাকে চান, যাকে পরিত্যাগ করতে চান তার উপর তাকে বিজয় দেন, আর কেউ তাঁকে হারাতে পারে না। আযীয মানে, তাঁর শত্রুদের যাদের তিনি শাস্তি দেন, তাদের প্রতি তাঁর প্রতিশোধ কঠোর। বাগাভী বলেন: রাজত্বে শক্তিমান, প্রতিশোধে পরাক্রমশালী। কুরতুবী বলেন: আদেশে শক্তিমান, পরাক্রমশালী, কেউ তাঁকে পরাভূত করতে পারে না। মুয়াসসারের ভাষায়: তাঁকে কেউ হারাতে পারে না, দমাতে পারে না, আর রাজত্ব ও কর্তৃত্বে তিনি পরাক্রমশালী।"
          },
          {
            "en": "As-Sa'di turns the two names toward the reader. No one contends with Him without being overcome, and no one seeks His help without prevailing. Nothing He wills is beyond Him, and the strength and might of the strong avail them nothing unless He aids them with His own strength and might. Ibn Kathir closes on the same note: by His power and might He sent them back disappointed, having gained nothing, honoured Islam and its people, kept His promise and helped His Messenger and servant. The names explain the verse: a coalition that trusted its numbers met One whose strength is not counted.",
            "bn": "সা'দী এই দুই নামকে পাঠকের দিকে ফিরিয়ে দেন। যে-ই তাঁর সঙ্গে পাল্লা দিতে আসে, সে হেরে যায়। আর যে-ই তাঁর কাছে সাহায্য চায়, সে জয়ী হয়। তিনি যা চান, কোনো কিছুই তাঁর সাধ্যের বাইরে নয়। শক্তিমান আর ক্ষমতাবানদের শক্তি ও ক্ষমতা তাদের কোনো কাজে আসে না, যদি না তিনি নিজের শক্তি ও ক্ষমতা দিয়ে তাদের সাহায্য করেন। ইবন কাসীরও শেষ করেন এই সুরে। নিজের শক্তি ও ক্ষমতায় আল্লাহ তাদের ব্যর্থ করে ফিরিয়ে দিলেন, তারা কিছুই পেল না। তিনি ইসলাম ও তার অনুসারীদের মর্যাদা দিলেন, ওয়াদা পূরণ করলেন, তাঁর রসূল ও বান্দাকে সাহায্য করলেন। নাম দুটিই আয়াতের ব্যাখ্যা। যে জোট নিজের সংখ্যায় ভরসা করেছিল, তার মুখোমুখি হলেন এমন একজন, যাঁর শক্তি গোনা যায় না।"
          },
          {
            "en": "What does the reader carry from this? Not a licence to neglect means; as-Sa'di counts the ordinary ones among what Allah used, and the trench was dug before the wind came. The point is where the final weight rests. When effort is spent and the walls feel close, the verse says Allah is enough for the believers. It also says that rage aimed at His servants buys nothing, in this world or the next. And it shows what relief should look like: prayer made up with care, and a praise that says, He alone.",
            "bn": "পাঠক এখান থেকে কী নিয়ে যাবেন? উপায়-উপকরণ অবহেলা করার অনুমতি নয়। সা'দী স্বাভাবিক উপায়গুলোকেও আল্লাহর ব্যবহার করা উপায়ের মধ্যে গোনেন, আর বাতাস আসার আগেই পরিখা খোঁড়া হয়েছিল। আসল কথা হলো, শেষ ভরসাটা কোথায় রাখবেন। চেষ্টা ফুরিয়ে এলে, চারপাশের দেয়াল কাছে চেপে এলে আয়াত বলে, মু'মিনদের জন্য আল্লাহই যথেষ্ট। আয়াত এটাও বলে, তাঁর বান্দাদের বিরুদ্ধে তাক করা রাগ কিছুই এনে দেয় না, দুনিয়াতেও না, আখিরাতেও না। আর স্বস্তির চেহারাটা কেমন হওয়া উচিত, তাও দেখায়: যত্ন করে আদায় করা কাযা নামাজ, আর এমন প্রশংসা, যা বলে, তিনি একাই।"
          }
        ]
      }
    ]
  },
  "33:26": {
    "sections": [
      {
        "h": {
          "en": "The Siege Account Turns Closer",
          "bn": "অবরোধের কাহিনি এবার কাছের দিকে"
        },
        "p": [
          {
            "en": "Wa anzala-lladhina zaharuhum min ahli-l-kitabi min sayasihim: and He brought down those who backed them, from among the People of the Scripture, from their strongholds. The verse before it, 33:25, sent the confederate armies home with their rage and nothing gained. This one stays inside the same war and turns to a party much nearer, who lived, Ibn Kathir says, some miles from Madinah. The land named in 33:27 is left to that verse.",
            "bn": "ওয়া আনযালাল্লাযীনা যাহারূহুম মিন আহলিল কিতাবি মিন সায়াসীহিম: আহলে কিতাবের মধ্যে যারা তাদের সাহায্য করেছিল, তিনি তাদের নামিয়ে আনলেন তাদের দুর্গ থেকে। আগের আয়াত, ৩৩:২৫, সম্মিলিত বাহিনীকে খালি হাতে, বুকভরা রাগ নিয়ে ঘরে ফিরিয়ে দিয়েছে। এ আয়াত একই যুদ্ধের ভেতরে থেকে মুখ ফেরায় অনেক কাছের এক দলের দিকে। ইবন কাসীর বলেন, তারা থাকত মদীনা থেকে কয়েক মাইল দূরে। ৩৩:২৭ আয়াতে যে জমির কথা আছে, সে আলোচনা ওই আয়াতের জন্যই থাকল।"
          },
          {
            "en": "It is a grave verse, and it asks to be read slowly. Behind it stand a treaty, a city under siege, and a day that ended in deaths and captivity. The commentators surround its few words with long reports, which this article does not retell in full. It stays close to the words themselves, and to a few people in the reports who kept a promise or let one go.",
            "bn": "আয়াতটি ভারী, ধীরে পড়ার মতো। এর পেছনে আছে একটি চুক্তি, একটি অবরুদ্ধ শহর, আর এমন এক দিন, যার শেষে ছিল মৃত্যু আর বন্দিত্ব। আয়াতের অল্প কটা শব্দের চারপাশে তাফসীরকারেরা দীর্ঘ বর্ণনা এনে রাখেন। এ লেখা সেসব পুরোটা শোনায় না। এখানে থাকবে আয়াতের নিজের শব্দগুলো, আর বর্ণনার কয়েকজন মানুষ, যাদের কেউ কথা রেখেছিল, কেউ রাখেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Known by an Act of Backing",
          "bn": "পরিচয় এল একটি কাজ দিয়ে"
        },
        "p": [
          {
            "en": "The party is introduced by a verb. Zaharuhum, at-Tabari says, means that they helped the confederates of Quraysh and Ghatafan against the Messenger of Allah ﷺ and his Companions. Al-Qurtubi, al-Baghawi, Ibn Kathir and as-Sa'di give the same sense. At-Tabari, al-Qurtubi, al-Baghawi, Ibn Kathir and the Muyassar all name a single clan, Banu Qurayza, and at-Tabari has the name from Mujahid and Qatada. From among the People of the Scripture then says which community the clan came from: people of the Torah, in at-Tabari's words. The charge sits in the verb.",
            "bn": "দলটিকে আয়াত চিনিয়ে দেয় একটি ক্রিয়া দিয়ে। তাবারী বলেন, যাহারূহুম মানে তারা আল্লাহর রাসূল ﷺ ও তাঁর সাহাবিদের বিরুদ্ধে কুরাইশ ও গাতাফানের সম্মিলিত বাহিনীকে সাহায্য করেছিল। কুরতুবী, বাগাভী, ইবন কাসীর ও সা'দীও একই অর্থ দেন। তাবারী, কুরতুবী, বাগাভী, ইবন কাসীর ও মুয়াসসার একটিমাত্র গোত্রের নাম নেন: বনু কুরাইযা। তাবারী নামটি আনেন মুজাহিদ ও কাতাদা থেকে। আহলে কিতাবের মধ্যে কথাটি এরপর জানায়, গোত্রটি কোন সম্প্রদায়ের। তাবারীর ভাষায়, তাওরাতের অনুসারী। কিন্তু অভিযোগটা আছে ক্রিয়াটিতে।"
          },
          {
            "en": "Qatada, in at-Tabari, says what the backing was: they sided with Abu Sufyan, exchanged messages with him, and so broke the covenant that stood between them and the Prophet of Allah ﷺ. Ibn Kathir's account also begins from the treaty: when the confederate armies came and camped against Madinah, Banu Qurayza broke what had been agreed between them and the Messenger ﷺ. So the matter, as they tell it, is a treaty broken in the middle of a siege.",
            "bn": "সাহায্যটা কেমন ছিল, তাবারীর বর্ণনায় কাতাদা তা বলেন: তারা আবু সুফিয়ানের পক্ষ নিয়েছিল, তার সঙ্গে বার্তা চালাচালি করেছিল, আর এভাবে আল্লাহর নবী ﷺ-এর সঙ্গে তাদের যে চুক্তি ছিল তা ভেঙেছিল। ইবন কাসীরের বর্ণনাও শুরু হয় চুক্তি থেকে। সম্মিলিত বাহিনী এসে মদীনার সামনে শিবির গাড়লে বনু কুরাইযা রাসূল ﷺ-এর সঙ্গে করা অঙ্গীকার ভেঙে ফেলে। অর্থাৎ তাঁদের বর্ণনায় বিষয়টা হলো অবরোধের মাঝখানে ভাঙা একটি চুক্তি।"
          }
        ]
      },
      {
        "h": {
          "en": "How a Pledge Was Talked Away",
          "bn": "কথায় কথায় ভাঙল অঙ্গীকার"
        },
        "p": [
          {
            "en": "Ibn Kathir tells how it came about. Huyayy ibn Akhtab, of Banu an-Nadir, entered their fortress and worked on their chief, Ka'b ibn Asad. I have brought you the glory of the age, he said: Quraysh and Ghatafan with all their followers, who would not leave until they had finished Muhammad ﷺ and his Companions. Ka'b saw it otherwise. No, by Allah, he answered, you have brought me the humiliation of the age. He called him a man of ill omen and asked to be left alone.",
            "bn": "কীভাবে তা ঘটল, ইবন কাসীর সে কথা বলেন। বনু নাযীরের হুয়াই ইবন আখতাব তাদের দুর্গে ঢুকে তাদের সর্দার কা'ব ইবন আসাদকে বোঝাতে শুরু করে। সে বলে, আমি তোমার কাছে যুগের সম্মান নিয়ে এসেছি: কুরাইশ আর গাতাফান, সঙ্গে তাদের সব অনুসারী। মুহাম্মাদ ﷺ ও তাঁর সঙ্গীদের শেষ না করে তারা যাবে না। কা'ব ব্যাপারটা দেখেছিল অন্যভাবে। তার জবাব: না, আল্লাহর কসম, তুমি আমার কাছে এনেছ যুগের লাঞ্ছনা। সে হুয়াইকে অশুভ লোক বলে, আর বলে তাকে ছেড়ে দিতে।"
          },
          {
            "en": "Huyayy did not leave him alone. He kept on, Ibn Kathir says, until Ka'b gave in, with a promise in return: if the confederates went away with nothing done, Huyayy would enter the fortress and share whatever befell them. When news of the broken treaty reached the Messenger of Allah ﷺ, it grieved him and weighed heavily on the Muslims. Ibn Kathir gives no chain for the account at this place. What it shows is painfully ordinary: someone who saw clearly at first, and was worn down by being asked again.",
            "bn": "হুয়াই তাকে ছাড়েনি। ইবন কাসীর বলেন, সে লেগেই থাকল, শেষ পর্যন্ত কা'ব রাজি হয়ে গেল। বিনিময়ে হুয়াই কথা দিল, সম্মিলিত বাহিনী কিছু না করে ফিরে গেলে সে নিজে এসে তাদের দুর্গে ঢুকবে, তাদের যা হয় তারও তা-ই হবে। চুক্তি ভাঙার খবর আল্লাহর রাসূল ﷺ-এর কাছে পৌঁছালে তিনি কষ্ট পান, মুসলমানদের উপরও তা খুব ভারী হয়ে ওঠে। ইবন কাসীর এ জায়গায় কোনো সনদ দেননি। এতে যা দেখা যায় তা খুব চেনা, আর কষ্টের: একজন মানুষ শুরুতেই ঠিক দেখেছিল, কিন্তু বারবার চাপে সে নরম হয়ে গেল।"
          }
        ]
      },
      {
        "h": {
          "en": "Horn, Spur and Weaver's Spike",
          "bn": "শিং, নখর আর তাঁতির কাঁটা"
        },
        "p": [
          {
            "en": "Then comes sayasi, a word the Qur'an uses only here. The commentators agree that it means fortresses; Ibn Kathir cites Mujahid, 'Ikrima, 'Ata', Qatada and as-Suddi for it. At-Tabari's reports vary only in shade: Qatada says their forts and towers, and Mujahid their palaces. But the word had a life far from war. Al-Baghawi says that a horn, a cock's spur and the weaver's spike were all called by its singular. Al-Qurtubi explains the last of these: the tool with which the weaver evens out the warp and the weft.",
            "bn": "এরপর আসে সায়াসী শব্দটি, কুরআনে যা শুধু এখানেই আছে। এখানে এর অর্থ যে দুর্গ, সে বিষয়ে তাফসীরকারেরা একমত। ইবন কাসীর এ অর্থের পক্ষে নাম নেন মুজাহিদ, ইকরিমা, আতা, কাতাদা ও সুদ্দীর। তাবারীর বর্ণনাগুলোতে তফাত সামান্য: কাতাদা বলেন তাদের কেল্লা ও উঁচু দুর্গঘর, আর মুজাহিদ বলেন তাদের প্রাসাদ। তবে শব্দটির জীবন ছিল যুদ্ধ থেকে অনেক দূরেও। বাগাভী বলেন, শিং, মোরগের পায়ের নখর আর তাঁতির কাঁটা, সবই ডাকা হতো এর একবচন দিয়ে। শেষেরটা কুরতুবী বুঝিয়ে দেন: এ সেই যন্ত্র, যা দিয়ে তাঁতি টানা আর পোড়েনের সুতা সমান করে।"
          },
          {
            "en": "They link the meanings differently. Al-Qurtubi says the horns of cattle are called sayasi because the animals defend themselves with them; Ibn Kathir, because horns are the highest thing on them. At-Tabari adds that the Arabs used the word for the edge of a mountain and for the root of a thing. Both he and al-Qurtubi recall a poet's line in which spears strike \"like the fall of the spikes on stretched cloth\" (our translation). Height, defence, root: a stronghold is all three to the people inside it. It is where they climb, fight from and feel rooted.",
            "bn": "অর্থগুলোর যোগসূত্র তাঁরা একেকভাবে দেখান। কুরতুবী বলেন, গরুর শিংকে সায়াসী বলা হয়, কারণ এ দিয়েই সে নিজেকে রক্ষা করে। ইবন কাসীর বলেন, কারণ শিং-ই তার শরীরের সবচেয়ে উঁচু জিনিস। তাবারী যোগ করেন, আরবরা পাহাড়ের কিনারা আর কোনো জিনিসের মূল বোঝাতেও শব্দটি ব্যবহার করত। তিনি ও কুরতুবী দুজনেই এক কবির পঙ্‌ক্তি মনে করিয়ে দেন, যেখানে বর্শা এসে লাগে \"টানটান কাপড়ে কাঁটা পড়ার মতো\" (আমাদের অনুবাদ)। উচ্চতা, প্রতিরক্ষা, মূল: ভেতরের মানুষের কাছে দুর্গ এই তিনটিই। সেখানে তারা ওঠে, সেখান থেকে লড়ে, আর সেখানেই নিজেদের শিকড় টের পায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Walls They Thought Would Hold",
          "bn": "যে দেয়াল টিকবে ভেবেছিল"
        },
        "p": [
          {
            "en": "Ibn Zayd, in at-Tabari, adds what the people inside believed: these were their fortresses, which they supposed would protect them from Allah, Blessed and Exalted. The reflection on 59:2 meets the same thought in another account. Against it stands the first verb of the verse, anzala, He brought down. The height that was meant to keep them safe is the very place they come down from, and the verse gives that act to Allah, not to the strength of those outside.",
            "bn": "ভেতরের মানুষেরা কী ভেবেছিল, তাবারীর বর্ণনায় ইবন যায়দ তা যোগ করেন: এগুলো ছিল তাদের সেই দুর্গ, যা আল্লাহ তাবারাকা ওয়া তাআলার হাত থেকে তাদের বাঁচাবে বলে তারা ধরে নিয়েছিল। ৫৯:২ আয়াতের আলোচনায় আরেক ঘটনায় একই ভাবনার দেখা মেলে। এর বিপরীতে দাঁড়ায় আয়াতের প্রথম ক্রিয়া, আনযালা, তিনি নামিয়ে আনলেন। যে উচ্চতা তাদের নিরাপদ রাখার কথা, সেখান থেকেই তারা নেমে আসে। আর কাজটি আয়াত আল্লাহর বলে জানায়, বাইরে দাঁড়ানো মানুষের শক্তির নয়।"
          },
          {
            "en": "Wa qadhafa fi qulubihimu-r-ru'b: and He cast terror into their hearts. At-Tabari explains it as fear of the believers. As-Sa'di says they had no strength left for fighting and surrendered. In Ibn Ishaq's account, which at-Tabari and al-Baghawi relay, the siege had lasted twenty-five nights, and Ibn Kathir gives the same number. The verse names no breach in any wall. It names what happened inside the people behind it.",
            "bn": "ওয়া কাযাফা ফী কুলূবিহিমুর রু'ব: আর তিনি তাদের অন্তরে ভীতি ঢেলে দিলেন। তাবারীর ব্যাখ্যায় এ হলো মু'মিনদের ভয়। সা'দী বলেন, লড়াই করার শক্তি তাদের আর রইল না, তারা আত্মসমর্পণ করল। তাবারী ও বাগাভী ইবন ইসহাকের যে বর্ণনা আনেন, তাতে অবরোধ চলেছিল ২৫ রাত। ইবন কাসীরও একই সংখ্যা দেন। আয়াত কোনো দেয়ালে ফাটলের কথা বলে না। বলে দেয়ালের আড়ালের মানুষগুলোর ভেতরে কী ঘটল।"
          },
          {
            "en": "How did the march begin? Al-Bukhari (4117) records from 'A'isha (RA) that when the Prophet ﷺ came back from the Trench, laid down his arms and washed, Jibril (AS) came to him, told him to go out again, and pointed towards Banu Qurayza. In this report, given here in gist, the Prophet ﷺ does not plan the day; he is sent. The Companions' well-known difference over where to pray 'Asr belongs to the same march, and the reflection on 2:239 tells it.",
            "bn": "অভিযানটা শুরু হলো কীভাবে? বুখারী (৪১১৭) আয়িশা (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ খন্দক থেকে ফিরে অস্ত্র নামিয়ে রেখে গোসল করলেন। তখন জিবরীল (আঃ) এসে তাঁকে আবার বের হতে বললেন আর বনু কুরাইযার দিকে ইশারা করলেন। বর্ণনাটির সারকথাই এখানে বলা হলো। এতে দেখা যায়, দিনটির পরিকল্পনা নবী ﷺ করেননি, তাঁকে পাঠানো হয়েছে। আসর কোথায় পড়া হবে, তা নিয়ে সাহাবিদের পরিচিত মতভেদটিও এই পথেরই ঘটনা। ২:২৩৯ আয়াতের আলোচনায় তা বলা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Judge They Agreed To",
          "bn": "যাঁর ফয়সালায় তারা রাজি হলো"
        },
        "p": [
          {
            "en": "How it ended is told in two ways. Ibn Kathir says they accepted the judgement of Sa'd ibn Mu'adh (RA), chief of the Aws, by their own choice, because the Aws had been their allies before Islam and they hoped he would be kind. Al-Bukhari (4121), from Abu Sa'id al-Khudri (RA), also says they agreed to Sa'd's verdict. Al-Bukhari's other report (4122), from 'A'isha (RA), has a step before it: they surrendered to the judgement of the Prophet ﷺ, and he passed it to Sa'd. Ibn Ishaq's account in at-Tabari agrees with that, adding that the Aws had pleaded for their old allies.",
            "bn": "শেষটা কীভাবে হলো, তা দুই ভাবে বলা হয়েছে। ইবন কাসীর বলেন, তারা নিজেদের ইচ্ছাতেই আওসের সর্দার সা'দ ইবন মুআয (রাঃ)-এর ফয়সালা মেনে নেয়। ইসলামের আগে আওস ছিল তাদের মিত্র, তাই তারা আশা করেছিল তিনি সদয় হবেন। বুখারীতে (৪১২১) আবু সাঈদ খুদরী (রাঃ)-এর বর্ণনাও বলে, তারা সা'দের ফয়সালায় রাজি হয়েছিল। বুখারীর আরেক বর্ণনায় (৪১২২) আয়িশা (রাঃ) এর আগের একটি ধাপ জানান: তারা নবী ﷺ-এর ফয়সালার কাছে আত্মসমর্পণ করে, আর তিনি তা সা'দের হাতে দেন। তাবারীতে ইবন ইসহাকের বর্ণনাও এর সঙ্গে মেলে। সেখানে আরও আছে, আওস তাদের পুরোনো মিত্রদের জন্য অনুরোধ করেছিল।"
          },
          {
            "en": "Sa'd, wounded at the Trench, was brought from the tent where he was being nursed. His people, Ibn Kathir and Ibn Ishaq relate, urged him to be good to his allies; he answered that the time had come for him to heed no one's reproach where Allah was concerned. In al-Bukhari's report (4121) the Prophet ﷺ told him that he had judged by Allah's judgement. The outcome is what the verse itself says: a party you kill, and you take captive a party. The commentators explain these as the men who fought, and the women and children. The reports say more; this article stops where the verse stops.",
            "bn": "সা'দ খন্দকের যুদ্ধে আহত হয়েছিলেন। যে তাঁবুতে তাঁর সেবা চলছিল, সেখান থেকে তাঁকে আনা হলো। ইবন কাসীর ও ইবন ইসহাকের বর্ণনায় আছে, তাঁর নিজের লোকেরা তাঁকে মিত্রদের প্রতি সদয় হতে অনুরোধ করল। তিনি জবাব দিলেন, আল্লাহর ব্যাপারে কারও নিন্দার পরোয়া না করার সময় এখন তাঁর এসেছে। বুখারীর বর্ণনায় (৪১২১) নবী ﷺ তাঁকে বললেন, তিনি আল্লাহর ফয়সালা অনুযায়ীই ফয়সালা করেছেন। পরিণতি আয়াত নিজেই বলে: একদলকে তোমরা হত্যা করছ, আর একদলকে বন্দি করছ। তাফসীরকারদের ব্যাখ্যায় প্রথম দল যারা লড়েছিল সেই পুরুষেরা, দ্বিতীয় দল নারী ও শিশুরা। বর্ণনাগুলোতে আরও কথা আছে। আয়াত যেখানে থেমেছে, এ লেখাও সেখানেই থামল।"
          },
          {
            "en": "Nothing in this is offered to be enjoyed. Ibn Ishaq's account does not hide the human side of it. When Abu Lubaba (RA), a man of their allies, came to them during the siege, the women and children wept before him, and his heart softened towards them; the reflection on 8:27 tells what he did next. Sorrow is not disloyalty to the verse. It is part of reading it as something that happened to people.",
            "bn": "এর কোনো কিছুই আনন্দ পাওয়ার জন্য বলা হয়নি। ঘটনার মানবিক দিকটা ইবন ইসহাকের বর্ণনা লুকায় না। অবরোধের সময় তাদের মিত্রপক্ষের আবু লুবাবা (রাঃ) যখন তাদের কাছে গেলেন, নারী ও শিশুরা তাঁর সামনে কাঁদতে লাগল, আর তাঁর মন তাদের জন্য নরম হয়ে গেল। এরপর তিনি কী করলেন, তা আছে ৮:২৭ আয়াতের আলোচনায়। দুঃখ পাওয়া মানে আয়াতের অবাধ্য হওয়া নয়। ঘটনাটা যে মানুষের জীবনেই ঘটেছিল, দুঃখ সেটাই মনে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Man Who Kept Faith",
          "bn": "একজন কথা রেখেছিলেন"
        },
        "p": [
          {
            "en": "The same account, in at-Tabari and al-Baghawi, keeps the name of a man of Qurayza who would not go with the rest. 'Amr ibn Su'da had refused to join the breach: I will never betray Muhammad, he said. On the night the clan surrendered he came out and passed the Prophet's guard, where Muhammad ibn Maslama (RA) recognised him and let him go. He spent the night in the Prophet's mosque and left, no one knows where. Some told it differently, Ibn Ishaq notes. The account also relays a remark of the Prophet ﷺ about him, with no grading, so it is only mentioned.",
            "bn": "একই বর্ণনা, তাবারী ও বাগাভীতে, কুরাইযার এমন একজনের নাম ধরে রেখেছে, যিনি বাকিদের সঙ্গে যাননি। আমর ইবন সু'দা চুক্তি ভাঙায় যোগ দিতে অস্বীকার করেছিলেন। বলেছিলেন, আমি কখনো মুহাম্মাদের সঙ্গে বিশ্বাসঘাতকতা করব না। গোত্রটি যে রাতে নেমে আসে, সে রাতে তিনি বেরিয়ে নবী ﷺ-এর প্রহরীদের সামনে দিয়ে যান। মুহাম্মাদ ইবন মাসলামা (রাঃ) তাঁকে চিনতে পেরে ছেড়ে দেন। তিনি নবী ﷺ-এর মসজিদে রাত কাটান, তারপর চলে যান। কোথায় গেলেন, কেউ জানে না। ইবন ইসহাক জানান, কেউ কেউ তাঁর চলে যাওয়ার কথা অন্যভাবে বলত। বর্ণনায় তাঁর সম্পর্কে নবী ﷺ-এর একটি মন্তব্যও আছে। তার কোনো মান উল্লেখ নেই, তাই এখানে শুধু উল্লেখ করা হলো।"
          },
          {
            "en": "He was not quite alone. Ibn Ishaq's account names three men, kin of the clan though not of it, who accepted Islam that same night. Al-Bukhari (4028) records from Ibn 'Umar (RA), in a longer report about the clans of Madinah, that some of Qurayza joined the Prophet ﷺ, that he gave them safety, and that they accepted Islam. The reflection on 59:3 speaks of that hadith too. A clan is not a single will: inside this one a man said never, and he was let go.",
            "bn": "তিনি একেবারে একা ছিলেন না। ইবন ইসহাকের বর্ণনায় আরও তিনজনের নাম আছে। তাঁরা এ গোত্রের ছিলেন না, তবে আত্মীয় ছিলেন, আর সেই রাতেই ইসলাম গ্রহণ করেন। বুখারী (৪০২৮) ইবন উমার (রাঃ) থেকে মদীনার গোত্রগুলো নিয়ে দীর্ঘ এক বর্ণনা আনেন। তাতে আছে, কুরাইযার কিছু লোক নবী ﷺ-এর সঙ্গে এসে যোগ দেয়, তিনি তাদের নিরাপত্তা দেন, আর তারা ইসলাম গ্রহণ করে। ৫৯:৩ আয়াতের আলোচনাতেও হাদীসটির কথা আছে। একটি গোত্র মানে একটিমাত্র ইচ্ছা নয়। এই গোত্রের ভেতরেও একজন বলেছিলেন কখনো না, আর তাঁকে যেতে দেওয়া হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "One Clan, One Broken Treaty",
          "bn": "একটি গোত্র, একটি ভাঙা চুক্তি"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse tells of one clan, in one place, and of one treaty broken in one war of the Prophet's lifetime ﷺ. It says nothing about Jews as a people, and nothing about any people of any later time. It licenses no hatred, no suspicion, no punishment and no claim against any living person or community, and no one today can borrow it as a warrant. The judgement was given by a named judge, on one day, in the presence of the Prophet ﷺ. No reader inherits it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বলে নবী ﷺ-এর জীবনকালের এক যুদ্ধে, এক জায়গায়, একটি গোত্র আর একটি ভাঙা চুক্তির কথা। জাতি হিসেবে ইহুদিদের সম্পর্কে এ আয়াত কিছুই বলে না, পরের কোনো যুগের কোনো জাতি সম্পর্কেও না। আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে ঘৃণা, সন্দেহ, শাস্তি বা কোনো দাবির অনুমতি এতে নেই, আর আজ কেউ একে নিজের কাজের সনদ বানাতে পারে না। ফয়সালাটি দিয়েছিলেন নাম জানা একজন বিচারক, এক নির্দিষ্ট দিনে, নবী ﷺ-এর সামনে। কোনো পাঠক তার উত্তরাধিকারী নয়।"
          },
          {
            "en": "The Qur'an guards this reading itself. Its words here are those who backed them from among the People of the Scripture: a deed, and some people out of a community. 3:75 says that among the People of the Scripture is one who, trusted with a great amount, returns it. 5:8 commands the believers: \"do not let the hatred of a people prevent you from being just.\" And 60:8 says that Allah does not forbid kindness and fairness towards those who have not fought you over religion or driven you from your homes.",
            "bn": "এই পাঠকে কুরআন নিজেই আগলে রাখে। এখানে তার শব্দ হলো, আহলে কিতাবের মধ্যে যারা তাদের সাহায্য করেছিল: একটি কাজ, আর একটি সম্প্রদায়ের কিছু মানুষ। ৩:৭৫ বলে, আহলে কিতাবের মধ্যে এমন মানুষও আছে, যার কাছে বিপুল সম্পদ আমানত রাখলেও সে তা ফেরত দেবে। ৫:৮ মু'মিনদের আদেশ দেয়, কোনো জাতির প্রতি বিদ্বেষ যেন তোমাদের ইনসাফ থেকে সরিয়ে না দেয়। আর ৬০:৮ বলে, দ্বীনের কারণে যারা তোমাদের সঙ্গে লড়েনি, তোমাদের ঘরছাড়াও করেনি, তাদের সঙ্গে সদয় ও ন্যায্য আচরণ করতে আল্লাহ নিষেধ করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Promise When the Wind Turns",
          "bn": "হাওয়া ঘুরলে ওয়াদার কী হয়"
        },
        "p": [
          {
            "en": "What stays with the reader is the promise. Ka'b's treaty gave way when a stronger side stood near and a guest would not stop asking. That is the hour a promise is made for. An agreement when a better offer arrives, a secret, a loan, a word given to a child: each meets its siege sooner or later. 17:34 says that every commitment will be asked about. The reflection on 8:58 shows how, even with a party whose treachery is feared, a treaty is ended openly and never by stealth.",
            "bn": "পাঠকের কাছে যা থেকে যায়, তা হলো ওয়াদা। কা'বের চুক্তি টলে গেল তখন, যখন বেশি শক্তিশালী পক্ষ কাছে এসে দাঁড়িয়েছে আর এক মেহমান অনুরোধ থামাচ্ছে না। ওয়াদা আসলে সেই মুহূর্তটার জন্যই করা হয়। ভালো প্রস্তাব এলে পুরোনো চুক্তি, গোপন কথা, ধার, সন্তানকে দেওয়া কথা: আগে বা পরে সবগুলোর সামনেই অবরোধ আসে। ১৭:৩৪ বলে, প্রতিটি অঙ্গীকার সম্পর্কে জিজ্ঞাসা করা হবে। আর ৮:৫৮ আয়াতের আলোচনা দেখায়, যাদের বিশ্বাসঘাতকতার ভয় আছে, তাদের সঙ্গেও চুক্তি শেষ করতে হয় প্রকাশ্যে, গোপনে কখনো নয়।"
          },
          {
            "en": "Two questions follow. Whose voice keeps coming back after I have said no? Ka'b knew the answer the first time; knowing was not enough while the conversation stayed open. And what is my stronghold, the thing I think would hold even if I did wrong behind it: money, connections, the fact that nobody has noticed? 'Amr ibn Su'da walked out with no fortress at all, only a word he had kept. That is the quieter way out of this story, and it is open to anyone, of any people, on any side.",
            "bn": "এরপর আসে দুটি প্রশ্ন। আমি না বলার পরও কার কণ্ঠ বারবার ফিরে আসে? কা'ব প্রথমবারেই উত্তরটা জানত। কিন্তু আলাপের দরজা খোলা রেখে শুধু জানা যথেষ্ট হয়নি। আর আমার দুর্গ কোনটা? কোন জিনিস দেখে ভাবি, এর আড়ালে অন্যায় করলেও এটা আমাকে বাঁচাবে: টাকা, চেনাজানা মানুষ, নাকি কেউ টের পায়নি এই স্বস্তি? আমর ইবন সু'দা বেরিয়ে এসেছিলেন কোনো দুর্গ ছাড়াই, সঙ্গে ছিল শুধু রাখা একটি কথা। এ কাহিনি থেকে বেরোনোর এটাই শান্ত পথ। যে কোনো জাতির, যে কোনো পক্ষের মানুষের জন্য তা খোলা।"
          }
        ]
      }
    ]
  },
  "33:28": {
    "sections": [
      {
        "h": {
          "en": "Where the Choice Falls",
          "bn": "পছন্দের প্রশ্নটি কোথায় এল"
        },
        "p": [
          {
            "en": "These words open a long passage addressed to the Prophet's household, set just after the account of the confederate siege. Ma'arif al-Qur'an notes that a central concern of Surah al-Ahzab is that nothing from those closest to the Prophet should cause him pain, and that they obey Allah and His Messenger wholeheartedly. The siege verses had shown the hurt the disbelievers and hypocrites inflicted on him; now the lens turns inward, to his own home, with the same tenderness and the same high standard.",
            "bn": "এ আয়াত দিয়ে শুরু হয় নবী-পরিবারকে উদ্দেশ করে একটি দীর্ঘ আলোচনা, আর তা এসেছে সম্মিলিত বাহিনীর অবরোধের বর্ণনার ঠিক পরেই। মাআরিফুল কুরআন বলে, সূরা আহযাবের একটি বড় লক্ষ্য হলো, নবী ﷺ-এর সবচেয়ে কাছের মানুষদের কাছ থেকে যেন তিনি কোনো কষ্ট না পান, আর তাঁরা যেন মনেপ্রাণে আল্লাহ ও তাঁর রাসূলের আনুগত্য করেন। অবরোধের আয়াতগুলো দেখিয়েছিল, কাফির ও মুনাফিকদের হাতে তিনি কত কষ্ট পেয়েছেন। এবার দৃষ্টি ফেরে ভেতরের দিকে, তাঁর নিজের ঘরে, সেই একই কোমলতা আর একই উঁচু মান নিয়ে।"
          },
          {
            "en": "The passage does not scold. It lays out two roads and lets each wife walk the road she chooses. If she wants the worldly life and its adornment, she will be provided for and released with honour; if she wants Allah, His Messenger, and the home of the Hereafter, a great reward is prepared for the doers of good among them, as the following verse says. Reading 33:28 without 33:29 breaks the sentence in half; the choice is only a choice because both sides are named.",
            "bn": "আয়াত কাউকে তিরস্কার করে না। দুটি পথ সামনে রেখে দেয়, আর প্রত্যেক স্ত্রীকে নিজের পথ নিজে বেছে নিতে দেয়। কেউ যদি দুনিয়ার জীবন আর তার সাজসজ্জা চান, তাঁকে কিছু সম্পদ দিয়ে সম্মানের সঙ্গে বিদায় দেওয়া হবে; আর কেউ যদি আল্লাহ, তাঁর রাসূল আর আখিরাতের ঘর চান, তবে পরের আয়াত বলছে, তাঁদের মধ্যে যাঁরা নেককার, তাঁদের জন্য মহা পুরস্কার প্রস্তুত। ৩৩:২৮ আয়াতকে ৩৩:২৯ ছাড়া পড়লে বাক্যটা মাঝখানে ভেঙে যায়। দুই দিকই নাম ধরে বলা আছে বলেই পছন্দটা সত্যিকারের পছন্দ।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Wives Had Asked",
          "bn": "স্ত্রীরা যা চেয়েছিলেন"
        },
        "p": [
          {
            "en": "The commentators tie the verse to a request. As-Sa'di relates that the Prophet's wives had asked for greater spending and clothing, pressing for what he could not always give, until the matter weighed on him. Ibn Kathir and al-Qurtubi record the same background: some had asked for a wider share of the world, others for an increase in maintenance. The reports differ in detail, and they agree on the heart of it. This was about provision, not about any fault in faith or affection.",
            "bn": "তাফসীরকারেরা আয়াতটিকে একটি আবদারের সঙ্গে জুড়ে দেন। সা'দী বর্ণনা করেন, নবী ﷺ-এর স্ত্রীরা আরও খরচ আর পোশাক চেয়েছিলেন, এমন কিছু চেয়ে বসেছিলেন যা তিনি সব সময় দিতে পারতেন না, আর তা তাঁর মনে ভার হয়ে বসেছিল। ইবন কাসীর ও কুরতুবী একই পটভূমি তুলে ধরেন: কেউ দুনিয়ার আরও বড় ভাগ চেয়েছিলেন, কেউ চেয়েছিলেন খরচের বাড়তি। বর্ণনাগুলোর খুঁটিনাটিতে ভিন্নতা আছে, মূল কথায় তারা একমত। ব্যাপারটা ছিল সংসারের খরচ নিয়ে, ঈমান বা ভালোবাসার কোনো ঘাটতি নিয়ে নয়।"
          },
          {
            "en": "Ma'arif al-Qur'an, drawing on Abu Hayyan, sets the scene. After the campaigns that followed the siege, a measure of ease had spread among the Muslims, and the wives supposed a share had come to the Prophet too. They appealed together, mentioning how the wives of kings lived adorned and served. They never imagined their words would grieve him; they had only wished for what those around them now had. It is a human moment, reported without a hint of blame toward the Mothers of the Believers.",
            "bn": "মাআরিফুল কুরআন আবু হাইয়ানের সূত্রে দৃশ্যটা আঁকে। অবরোধের পরের অভিযানগুলোর পর মুসলিমদের মধ্যে কিছুটা সচ্ছলতা ছড়িয়েছিল, আর স্ত্রীরা ভেবেছিলেন তার একটা ভাগ হয়তো নবী ﷺ-এর কাছেও এসেছে। তাঁরা একসঙ্গে আবদার জানালেন, মনে করিয়ে দিলেন রাজা-বাদশাহর স্ত্রীরা কেমন সাজসজ্জা আর সেবায় থাকেন। তাঁরা কল্পনাও করেননি এ কথা তাঁকে কষ্ট দেবে; তাঁরা কেবল চেয়েছিলেন আশপাশের মানুষের হাতে এখন যা আছে তাই। এ এক মানবিক মুহূর্ত, উম্মুল মু'মিনীনদের প্রতি সামান্যতম দোষারোপ ছাড়াই বর্ণিত।"
          },
          {
            "en": "As-Sa'di adds that the strain reached the point where the Prophet withdrew from his wives for a time. Yet the Qur'an does not freeze the moment as a quarrel. Allah willed, as-Sa'di puts it, to make the matter easy for His Messenger, to raise the rank of his wives, and to remove from them anything that would lessen their reward. What began as a request about the world was lifted, by revelation, into an invitation to the highest station a woman could hold.",
            "bn": "সা'দী আরও বলেন, টানাপোড়েন এতদূর গড়িয়েছিল যে নবী ﷺ কিছুদিনের জন্য স্ত্রীদের থেকে আলাদা থাকেন। তবু কুরআন ঘটনাটাকে একটা ঝগড়া হিসেবে আটকে রাখে না। সা'দীর ভাষায়, আল্লাহ চাইলেন তাঁর রাসূলের জন্য ব্যাপারটা সহজ করে দিতে, তাঁর স্ত্রীদের মর্যাদা বাড়াতে, আর যা কিছু তাঁদের প্রতিদান কমিয়ে দিতে পারে, তা তাঁদের থেকে দূর করে দিতে। শুরুটা ছিল দুনিয়ার কিছু চাওয়া দিয়ে; ওহি সেটাকে তুলে নিয়ে গেল এক দাওয়াতে, একজন নারী যত উঁচু মর্যাদা পেতে পারেন, সেই মর্যাদার দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Invitation, Not a Threat",
          "bn": "ধমক নয়, মর্যাদার ডাক"
        },
        "p": [
          {
            "en": "Ibn Kathir frames the command plainly: Allah ordered His Messenger to let his wives choose between parting from him, to seek elsewhere the world they wanted, and patience with the narrowness of his home, for which a great reward awaited them with Allah. The verse does not demand that they stay. It honours them with a decision. To be given a true choice, with both outcomes laid out honestly, is itself a mark of respect, and here the one offering it is the Messenger of Allah.",
            "bn": "ইবন কাসীর আদেশটা সোজা ভাষায় বুঝিয়ে দেন। আল্লাহ তাঁর রাসূলকে আদেশ দিলেন স্ত্রীদের দুটির একটি বেছে নেওয়ার সুযোগ দিতে: তাঁকে ছেড়ে গিয়ে অন্য কোথাও নিজেদের কাঙ্ক্ষিত দুনিয়া খোঁজা, অথবা তাঁর ঘরের টানাটানিতে সবর করা, যার জন্য আল্লাহর কাছে তাঁদের অপেক্ষায় আছে মহা প্রতিদান। আয়াত তাঁদের থেকে যেতে বাধ্য করে না। বরং সিদ্ধান্তের ভার তাঁদের হাতে দিয়ে তাঁদের সম্মান করে। দুই দিকের পরিণাম সততার সঙ্গে সামনে রেখে সত্যিকারের বাছাইয়ের সুযোগ দেওয়াটাই এক সম্মান। আর এখানে সেই সুযোগ দিচ্ছেন স্বয়ং আল্লাহর রাসূল।"
          },
          {
            "en": "The worldly side is named here: the life of this world and its adornment, az-zina, the finery and ease a home can hold. The other side is named in 33:29: Allah, His Messenger, and the home of the Hereafter, with a great reward prepared for the doers of good. The pairing is deliberate. The world is set not against poverty but against Allah Himself, so the wives are not asked to choose hardship for its own sake, but to choose what hardship is worth.",
            "bn": "দুনিয়ার দিকটা এই আয়াতেই নাম ধরে বলা আছে: দুনিয়ার জীবন আর তার শোভা, আয-যীনাহ, অর্থাৎ একটা ঘরে যত সাজসজ্জা আর আরাম থাকতে পারে। অন্য দিকটা আসে ৩৩:২৯ আয়াতে: আল্লাহ, তাঁর রাসূল আর আখিরাতের ঘর, সঙ্গে সৎকর্মশীলদের জন্য তৈরি রাখা মহা প্রতিদান। এই জোড়া ইচ্ছা করেই বাঁধা। দুনিয়াকে দাঁড় করানো হয়েছে দারিদ্র্যের মুখোমুখি নয়, স্বয়ং আল্লাহর মুখোমুখি। তাই স্ত্রীদের কষ্টের জন্যই কষ্ট বেছে নিতে বলা হচ্ছে না; বলা হচ্ছে সেটাই বেছে নিতে, যার জন্য কষ্ট সওয়া সার্থক।"
          }
        ]
      },
      {
        "h": {
          "en": "A Provision Named",
          "bn": "ভোগসামগ্রীর প্রতিশ্রুতি"
        },
        "p": [
          {
            "en": "Umattiʿkunna, 'I will provide for you,' names a specific thing. At-Tabari explains it as the muta'ah, the parting gift Allah made a due upon men for women they divorce, and he reads it through 2:236, where provision is set 'upon the wealthy according to his means and upon the straitened according to his means.' Al-Baghawi says the same in a word: this is the muta'ah of divorce. The release, if chosen, would not leave a woman empty-handed; it carried a settlement that Allah Himself had legislated.",
            "bn": "উমাত্তি'কুন্না, 'তোমাদের ভোগসামগ্রী দিয়ে দেব', কথাটি একটি নির্দিষ্ট জিনিস বোঝায়। তাবারী বলেন, এ হলো মুতআহ: তালাক দেওয়া স্ত্রীকে বিদায়ের সময় যে উপহার দেওয়া আল্লাহ পুরুষের ওপর ওয়াজিব করেছেন। তিনি একে বোঝেন ২:২৩৬ আয়াতের আলোকে, যেখানে এই ভোগসামগ্রী ঠিক করা হয়েছে 'সচ্ছলের ওপর তার সাধ্যমতো আর অসচ্ছলের ওপর তার সাধ্যমতো।' বাগভী এক কথায় একই কথা বলেন: এটা তালাকের মুতআহ। তাই কেউ বিদায় বেছে নিলেও খালি হাতে যেতেন না; সঙ্গে থাকত আল্লাহর নিজের দেওয়া বিধানে ঠিক করা পাওনা।"
          },
          {
            "en": "At-Tabari then reads wa-usarrihkunna, 'and I will release you,' through the law of parting Allah taught in 65:1: 'When you divorce women, divorce them for their waiting period.' The verb is not a man losing his temper and sending a woman away. It is a release ordered and shaped by revelation, with its timing, its waiting period, and its rights all observed. Even the ending of a marriage, in this telling, is an act of worship bounded by Allah's instruction, not a private storm.",
            "bn": "এরপর তাবারী 'ওয়া উসাররিহকুন্না', অর্থাৎ 'আর তোমাদের বিদায় দেব', কথাটি বোঝেন ৬৫:১ আয়াতে আল্লাহর শেখানো বিচ্ছেদের বিধান দিয়ে: 'তোমরা যখন নারীদের তালাক দাও, তাদের ইদ্দতের হিসাব রেখে তালাক দাও।' এখানে ক্রিয়াটি এমন কোনো পুরুষের ছবি নয়, যে রাগের মাথায় স্ত্রীকে বের করে দেয়। এ বিদায়ের হুকুম এসেছে ওহি থেকে, তার রূপও ওহিই ঠিক করে দিয়েছে: কখন হবে, ইদ্দত কীভাবে, কার কী হক, সবকিছু মেনে। এই ব্যাখ্যায় বিয়ে ভাঙাও আল্লাহর নির্দেশে বাঁধা এক ইবাদত, মনের ঝড়ে নেওয়া কোনো ব্যক্তিগত সিদ্ধান্ত নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Gracious Release",
          "bn": "সুন্দর বিদায়ের আদব"
        },
        "p": [
          {
            "en": "Sarahan jamilan, 'a gracious release,' is the phrase the verse lingers on. Al-Qurtubi defines it as a release along the sunnah, with no harm and no withholding of what is owed to her. Al-Muyassar renders it 'I will part from you without harm or injury.' As-Sa'di adds the inner tone: without anger or abuse, but with an open heart and a settled mind, before matters ever reach what is unbecoming. The parting is not merely permitted; it is required to be kind.",
            "bn": "সারাহান জামীলান, 'সুন্দর বিদায়': আয়াত এই কথাটির ওপর বিশেষ করে থামে। কুরতুবী বলেন, এ হলো সুন্নাহ মোতাবেক বিদায়, যাতে স্ত্রীর কোনো ক্ষতি করা হয় না, তার পাওনাও আটকে রাখা হয় না। মুয়াসসার অর্থ করে: 'কোনো ক্ষতি বা কষ্ট না দিয়ে তোমাদের থেকে আলাদা হব।' সা'দী ভেতরের সুরটাও ধরিয়ে দেন: রাগ বা গালমন্দ ছাড়া, খোলা মনে আর ঠান্ডা মাথায়, ব্যাপারটা অশোভন কিছুতে গড়ানোর আগেই। অর্থাৎ বিদায় শুধু জায়েজ নয়, সে বিদায় সদয় হওয়াও জরুরি।"
          },
          {
            "en": "There is a quiet teaching here that reaches far beyond this household. Ma'arif al-Qur'an draws from the verse that when a husband and wife cannot find ease together, the fitting path is to give her the choice to stay content or to leave with honour, sent off graciously and with a gift, as the sunnah directs. Islam does not pretend every marriage will hold. What it insists on is that if a bond is loosed, it be loosed with dignity, and never turned into a weapon.",
            "bn": "এখানে একটা চুপচাপ শিক্ষা আছে, যা এই এক পরিবারের গণ্ডি ছাড়িয়ে বহু দূর পৌঁছায়। মাআরিফুল কুরআন আয়াত থেকে এই শিক্ষা বের করে: স্বামী-স্ত্রী যখন একসঙ্গে শান্তি পান না, তখন সঠিক পথ হলো স্ত্রীকে বেছে নিতে দেওয়া। চাইলে তিনি সন্তুষ্ট মনে থেকে যাবেন, নয়তো সম্মানের সঙ্গে বিদায় নেবেন, আর সুন্নাহর নির্দেশমতো তাঁকে বিদায় দেওয়া হবে সৌজন্য আর উপহারসহ। ইসলাম এমন ভান করে না যে প্রতিটি বিয়ে টিকে থাকবে। তার জোর এক জায়গায়: বাঁধন যদি খুলতেই হয়, তবে মর্যাদার সঙ্গে খুলতে হবে, কখনো তাকে অস্ত্র বানানো চলবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Readings of the Choice",
          "bn": "পছন্দের দুই ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Al-Qurtubi records that the scholars read the nature of this choice in two ways. On the first, held by Aisha, Mujahid, Ikrimah and others, the wives were given a choice between remaining in the marriage and being released, and they chose to remain. On the second, reported from al-Hasan and Qatada, they were offered only the choice between the world and the Hereafter, to be kept or let go, with no power of divorce placed in their hands. Al-Qurtubi himself judges the first the stronger.",
            "bn": "কুরতুবী জানান, এই বাছাইয়ের ধরন আলিমরা দুইভাবে বুঝেছেন। প্রথম মতটি আয়িশা, মুজাহিদ, ইকরিমা ও আরও অনেকের: স্ত্রীদের সুযোগ দেওয়া হয়েছিল বিয়েতে থেকে যাওয়া আর বিদায় নেওয়ার মধ্যে একটি বেছে নেওয়ার, আর তাঁরা থেকে যাওয়াই বেছে নেন। দ্বিতীয় মতটি হাসান ও কাতাদা থেকে বর্ণিত: তাঁদের সামনে রাখা হয়েছিল কেবল দুনিয়া আর আখিরাতের মধ্যে বাছাই, যার ভিত্তিতে তাঁদের রাখা হবে বা ছেড়ে দেওয়া হবে; তালাকের কোনো ক্ষমতা তাঁদের হাতে দেওয়া হয়নি। কুরতুবী নিজে প্রথম মতটিকেই বেশি শক্তিশালী মনে করেন।"
          },
          {
            "en": "The difference is not idle. Aisha said that the Messenger of Allah gave them the choice and they chose him, and he did not count it as a divorce; al-Bukhari and Muslim both record this. Al-Qurtubi reasons that the instruction to consult her parents cannot have been about preferring the Hereafter over the world, for no believer needs counsel to choose Allah. It must have concerned the parting itself. The wives, choosing him, lost nothing of their marriage; the choice only proved where their hearts lay.",
            "bn": "এই মতভেদ নিছক কথার কথা নয়। আয়িশা বলেছেন, আল্লাহর রাসূল তাঁদের বাছাইয়ের সুযোগ দিয়েছিলেন, তাঁরা তাঁকেই বেছে নিয়েছিলেন, আর তিনি একে তালাক হিসেবে গণ্য করেননি; বুখারী ও মুসলিম দুজনেই এটি বর্ণনা করেছেন। কুরতুবীর যুক্তি: বাবা-মায়ের পরামর্শ নিতে বলাটা দুনিয়ার বদলে আখিরাত বেছে নেওয়ার ব্যাপারে হতে পারে না, কারণ আল্লাহকে বেছে নিতে কোনো মু'মিনের কারও পরামর্শ লাগে না। কাজেই কথাটা নিশ্চয়ই বিচ্ছেদ নিয়েই ছিল। স্ত্রীরা তাঁকে বেছে নিয়ে নিজেদের বিয়ের কিছুই হারাননি; এই বাছাই শুধু দেখিয়ে দিল তাঁদের মন কোথায় বাঁধা।"
          }
        ]
      },
      {
        "h": {
          "en": "She Chose First",
          "bn": "তিনি আগে বেছে নিলেন"
        },
        "p": [
          {
            "en": "The soundest report of what happened comes from Aisha herself, and al-Bukhari preserves it with a short chain. When the command came, the Prophet did not gather his wives for a verdict. He went to each in turn, and he began with Aisha, telling her first not to rush, as a kindness, since he knew which way her parents would guide her. Here is how she remembered that morning, in the wording recorded by al-Bukhari.",
            "bn": "যা ঘটেছিল তার সবচেয়ে সহীহ বর্ণনা এসেছে স্বয়ং আয়িশার মুখ থেকে, আর বুখারী তা সংরক্ষণ করেছেন সংক্ষিপ্ত সনদে। আদেশ আসার পর নবী ﷺ রায় শোনার জন্য স্ত্রীদের একসঙ্গে ডাকেননি। তিনি একে একে প্রত্যেকের কাছে গেলেন, শুরু করলেন আয়িশাকে দিয়ে। মমতা থেকেই তাঁকে আগে বলে নিলেন তাড়াহুড়ো না করতে, কারণ তিনি জানতেন তাঁর বাবা-মা তাঁকে কোন দিকে পরামর্শ দেবেন। সেই সকালের কথা আয়িশা যেভাবে মনে রেখেছিলেন, বুখারীর বর্ণনার ভাষায় তা এই:"
          },
          {
            "en": "She said: 'Allah's Messenger came to me when Allah ordered him to give option to his wives. So Allah's Messenger started with me, saying: I am going to mention to you something, but you should not hasten to give your reply unless you consult your parents. He knew that my parents would not order me to leave him. Then he said: Allah says, O Prophet, say to your wives. On that I said to him: Then why should I consult my parents? Verily, I seek Allah, His Apostle and the Home of the Hereafter.'",
            "bn": "তিনি বলেন: 'আল্লাহ যখন তাঁর রাসূলকে স্ত্রীদের এখতিয়ার দেওয়ার আদেশ দিলেন, তখন আল্লাহর রাসূল আমার কাছে এলেন। তিনি আমাকে দিয়েই শুরু করলেন, বললেন: তোমাকে একটা কথা বলব, তবে বাবা-মায়ের সঙ্গে পরামর্শ না করে জবাব দিতে তাড়াহুড়ো কোরো না। তিনি জানতেন, আমার বাবা-মা কখনো আমাকে তাঁকে ছেড়ে যেতে বলবেন না। তারপর তিনি বললেন: আল্লাহ বলছেন, হে নবী, তোমার স্ত্রীদের বলে দাও। তখন আমি তাঁকে বললাম: এ ব্যাপারে আমি আবার বাবা-মায়ের পরামর্শ নেব কেন? আমি তো আল্লাহ, তাঁর রাসূল আর আখিরাতের ঘরই চাই।'"
          },
          {
            "en": "Her answer was immediate, and it set the pattern. The same report adds that all of the Prophet's wives then did as Aisha had done, each choosing Allah and His Messenger. This hadith stands in Sahih al-Bukhari and is recorded by Muslim as well. In another sound narration the Prophet told Aisha that Allah had not sent him to be harsh, but as a gentle teacher who makes things easy. The choice honoured them, and the manner of asking honoured them too.",
            "bn": "আয়িশার জবাব এল সঙ্গে সঙ্গে, আর সেটাই হয়ে গেল সবার পথ। একই বর্ণনায় আছে, এরপর নবী ﷺ-এর সব স্ত্রী আয়িশার মতোই করলেন; প্রত্যেকে আল্লাহ ও তাঁর রাসূলকেই বেছে নিলেন। এ হাদিস সহীহ বুখারীতে আছে, মুসলিমও এটি বর্ণনা করেছেন। আরেকটি সহীহ বর্ণনায় নবী ﷺ আয়িশাকে বলেন, আল্লাহ তাঁকে কঠোর করে পাঠাননি; পাঠিয়েছেন কোমল শিক্ষক করে, যিনি সবকিছু সহজ করে দেন। বাছাইয়ের সুযোগটা যেমন তাঁদের সম্মান করেছিল, জিজ্ঞেস করার ধরনটাও তেমনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Honour, Not a Template",
          "bn": "সম্মান, কোনো ছাঁচ নয়"
        },
        "p": [
          {
            "en": "This passage must be read with care, and said plainly: it describes the household of the Prophet at a unique moment, under direct revelation, and it licenses nothing against anyone living. It is not a script a man may wave at his wife, nor a verse to belittle women who ask for their needs, nor a club against the Prophet's family, whom Allah Himself purified and whom every believer is bound to honour. The wives who asked were the Mothers of the Believers, and the asking was no sin.",
            "bn": "এই অংশ পড়তে হবে সাবধানে, আর একটা কথা পরিষ্কার করে বলে রাখা দরকার। এখানে নবী ﷺ-এর পরিবারের এক অনন্য সময়ের বর্ণনা, যখন সরাসরি ওহি নাজিল হচ্ছিল। আজ বেঁচে থাকা কারও বিরুদ্ধে এ আয়াত কিছুই বৈধ করে না। এটা এমন কোনো ছক নয়, যা কোনো পুরুষ স্ত্রীর মুখের সামনে নেড়ে দেখাবে। নিজের প্রয়োজনের কথা মুখে আনেন যে নারীরা, তাঁদের ছোট করার জন্যও এ আয়াত নয়। নবী-পরিবারের বিরুদ্ধে লাঠি হিসেবেও নয়, যাঁদের আল্লাহ নিজে পবিত্র করেছেন আর যাঁদের সম্মান করা প্রতিটি মু'মিনের কর্তব্য। যাঁরা চেয়েছিলেন, তাঁরা উম্মুল মু'মিনীন; আর তাঁদের চাওয়াটা কোনো গুনাহ ছিল না।"
          },
          {
            "en": "What it does leave us is a mirror and a measure. The quiet question put to that household is put, in softer form, to every heart: when the world offers its adornment on easy terms, what is it worth beside Allah, His Messenger, and the home of the Hereafter? And when something must be let go, a job, a friendship, a marriage, the verse sets the manner: release it graciously, with no harm and no bitterness. To choose the higher thing, and to part from the lesser with dignity, is the whole of what these words teach.",
            "bn": "আমাদের জন্য এ আয়াত রেখে যায় একটা আয়না আর একটা মাপকাঠি। ওই পরিবারকে যে নীরব প্রশ্ন করা হয়েছিল, একটু নরম করে সেই প্রশ্ন প্রতিটি অন্তরকেই করা হয়: দুনিয়া যখন সহজ শর্তে তার শোভা সামনে এনে ধরে, আল্লাহ, তাঁর রাসূল আর আখিরাতের ঘরের পাশে তার দাম কতটুকু? আর যখন কিছু ছাড়তেই হয়, হোক তা চাকরি, বন্ধুত্ব বা বিয়ে, আয়াত শিখিয়ে দেয় কীভাবে ছাড়তে হয়: সুন্দরভাবে ছাড়ুন, কারও ক্ষতি না করে, মনে তিক্ততা না রেখে। উঁচুটাকে বেছে নেওয়া আর নিচুটা থেকে মর্যাদার সঙ্গে সরে আসা, এই দুটিই এ আয়াতের পুরো শিক্ষা।"
          }
        ]
      }
    ]
  },
  "33:29": {
    "sections": [
      {
        "h": {
          "en": "The Second Condition",
          "bn": "দ্বিতীয় শর্তটি"
        },
        "p": [
          {
            "en": "Wa-in kuntunna turidna Allaha wa-rasulahu wa-d-dara al-akhirah: and if you desire Allah and His Messenger and the home of the Hereafter. The verse opens with the same frame as 33:28, in kuntunna turidna, if you desire, so the two conditions stand side by side and the wives hear both before they answer. This verse is the half that every one of them chose.",
            "bn": "ওয়া ইন কুনতুন্না তুরিদনাল্লাহা ওয়া রাসূলাহু ওয়াদ্দারাল আখিরাহ: আর তোমরা যদি আল্লাহ, তাঁর রাসূল ও আখিরাতের ঘর চাও। আয়াতটি শুরু হয়েছে ৩৩:২৮-এর হুবহু একই কাঠামোয়, ইন কুনতুন্না তুরিদনা, যদি তোমরা চাও। ফলে দুটি শর্ত পাশাপাশি দাঁড়ায়, আর জবাব দেওয়ার আগে স্ত্রীগণ দুটিই শুনে নেন। এ আয়াত সেই দিকের কথা, যা তাঁদের প্রত্যেকে বেছে নিয়েছিলেন।"
          },
          {
            "en": "Against the world the verse sets not poverty or hardship, but three things joined under one verb: Allah, His Messenger, and the home of the Hereafter. Ibn Kathir describes this side of the choice as patience with the narrowness of the Prophet's circumstances, for which there is abundant reward with Allah. The verse itself names no hardship at all; it names whom they would be choosing. The verses that follow, 33:30 and 33:31, then address the wives as a household whose deeds weigh double, in warning and in reward.",
            "bn": "দুনিয়ার বিপরীতে আয়াত দারিদ্র্য বা কষ্ট রাখেনি, রেখেছে একটি ক্রিয়ার নিচে তিনটি জিনিস: আল্লাহ, তাঁর রাসূল আর আখিরাতের ঘর। ইবন কাসীর এ দিকটিকে বলেন নবী ﷺ-এর অভাবের সংসারে ধৈর্য ধরে থাকা, যার জন্য আল্লাহর কাছে আছে বিপুল সওয়াব। কিন্তু আয়াত নিজে কোনো কষ্টের নামই নেয়নি। নাম নিয়েছে তাঁদের, যাঁদের তাঁরা বেছে নিচ্ছেন। এরপর ৩৩:৩০ ও ৩৩:৩১ আয়াত স্ত্রীগণকে সম্বোধন করে এমন এক পরিবার হিসেবে, যাঁদের আমলের ওজন দ্বিগুণ, সতর্কবাণীতেও, পুরস্কারেও।"
          }
        ]
      },
      {
        "h": {
          "en": "Wanting Allah Himself",
          "bn": "চাওয়া যখন আল্লাহকেই"
        },
        "p": [
          {
            "en": "What does it mean to desire Allah? At-Tabari answers in one line: if you desire the pleasure of Allah and the pleasure of His Messenger, and obedience to them both, then obey them. Al-Muyassar gives the same three objects, the pleasure of Allah, the pleasure of His Messenger, and what Allah has prepared for them in the home of the Hereafter, and then states what that desire asks of them: be patient with the state you are in, and obey Allah and His Messenger. For neither is the wanting a mere feeling.",
            "bn": "আল্লাহকে চাওয়ার মানে কী? তাবারী এক বাক্যে উত্তর দেন: তোমরা যদি আল্লাহর সন্তুষ্টি, তাঁর রাসূলের সন্তুষ্টি আর তাঁদের দুজনের আনুগত্য চাও, তবে তাঁদের আনুগত্য করো। মুয়াসসারও একই তিনটি জিনিসের নাম নেয়: আল্লাহর সন্তুষ্টি, রাসূলের সন্তুষ্টি, আর আখিরাতের ঘরে আল্লাহ তাঁদের জন্য যা প্রস্তুত রেখেছেন। তারপর বলে দেয় এ চাওয়া তাঁদের কাছে কী দাবি করে: যে অবস্থায় আছ, তাতে ধৈর্য ধরো, আর আল্লাহ ও তাঁর রাসূলের আনুগত্য করো। দুজনের কারও কাছেই এ চাওয়া শুধু মনের অনুভূতি নয়।"
          },
          {
            "en": "As-Sa'di reads the verb as naming a final aim: these things are what you want, and the furthest end of your purpose. Once Allah, His Messenger and Paradise are yours, he says, you would not mind whether the world is wide or narrow, easy or hard. You would be content with whatever came easily from the Messenger of Allah, and would not ask of him what weighs on him. On this reading the size of the provision stops being the question.",
            "bn": "সা'দী ক্রিয়াটিকে পড়েন চূড়ান্ত লক্ষ্যের নাম হিসেবে: এগুলোই তোমাদের চাওয়া, তোমাদের উদ্দেশ্যের শেষ সীমা। তিনি বলেন, আল্লাহ, তাঁর রাসূল আর জান্নাত যখন তোমাদের হয়ে যায়, তখন দুনিয়া প্রশস্ত না সংকীর্ণ, সহজ না কঠিন, তাতে তোমাদের কিছু যায় আসে না। রাসূলুল্লাহ ﷺ-এর কাছ থেকে সহজে যা আসে, তাতেই তোমরা তুষ্ট থাকবে, আর তাঁর কাছে এমন কিছু চাইবে না, যা তাঁর জন্য ভারী। এ পাঠে বরাদ্দ কতটুকু, সে প্রশ্নই আর থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Reward Named for Doing Good",
          "bn": "পুরস্কারের শর্ত সৎকর্ম"
        },
        "p": [
          {
            "en": "Then the promise: fa-inna Allaha a'adda lil-muhsinati minkunna ajran 'aziman, then Allah has prepared for the doers of good among you a great reward. At-Tabari glosses al-muhsinat as those of them who act by the command of Allah and the command of His Messenger. The verb a'adda, has prepared, is in the past tense, so the reward is spoken of as already made ready. What lies beyond their choice is already set aside.",
            "bn": "তারপর প্রতিশ্রুতি: ফাইন্নাল্লাহা আআদ্দা লিলমুহসিনাতি মিনকুন্না আজরান আযীমা, তবে তোমাদের মধ্যে যারা সৎকর্মশীল, আল্লাহ তাদের জন্য মহা পুরস্কার প্রস্তুত রেখেছেন। তাবারী মুহসিনাতের ব্যাখ্যা দেন: তাঁদের মধ্যে যাঁরা আল্লাহর আদেশ ও তাঁর রাসূলের আদেশ মেনে আমল করেন। আআদ্দা, প্রস্তুত রেখেছেন, অতীত কালের ক্রিয়া। অর্থাৎ পুরস্কারের কথা বলা হচ্ছে আগে থেকেই তৈরি করে রাখা জিনিস হিসেবে। সিদ্ধান্তের ওপারে যা আছে, তা আগেই তুলে রাখা।"
          },
          {
            "en": "As-Sa'di notices where the reward is attached. Allah set it upon their being described by ihsan, he says, because that is the cause that calls for it, and not upon their being the Messenger's wives; that alone does not suffice, and without ihsan it would benefit nothing. He adds at once that all of them chose Allah, His Messenger and the home of the Hereafter, and not one stayed behind. This casts no doubt on them; even the highest honour rests on deeds, and the same words, ajran 'aziman, close 33:35 for every believing man and woman.",
            "bn": "পুরস্কারটা কিসের সঙ্গে বাঁধা, সা'দী সেদিকে নজর দেন। তিনি বলেন, আল্লাহ পুরস্কার রেখেছেন তাঁদের ইহসানের গুণের উপর, কারণ সেটাই পুরস্কারের আসল কারণ। রাসূলের স্ত্রী হওয়ার উপর রাখেননি। শুধু স্ত্রী হওয়া যথেষ্ট নয়, ইহসান না থাকলে তাতে কোনো লাভই হতো না। সঙ্গে সঙ্গেই তিনি যোগ করেন, তাঁরা সবাই আল্লাহ, তাঁর রাসূল ও আখিরাতের ঘর বেছে নিয়েছিলেন, একজনও পিছিয়ে থাকেননি। এতে তাঁদের কারও প্রতি সন্দেহ নেই। সর্বোচ্চ মর্যাদাও দাঁড়িয়ে থাকে আমলের উপর। আর একই শব্দ, আজরান আযীমা, ৩৩:৩৫ আয়াতের শেষে এসেছে প্রত্যেক মু'মিন পুরুষ ও নারীর জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Her Reply as Muslim Records",
          "bn": "মুসলিমের বর্ণনায় তাঁর উত্তর"
        },
        "p": [
          {
            "en": "Muslim records Aishah's account in his Sahih (1475), and in his wording, given here alone, the Prophet ﷺ recites this verse in full. Aishah said: 'When the Messenger of Allah ﷺ was commanded to give his wives the choice, he began with me and said: I am going to mention a matter to you, and there is no blame on you if you do not hasten until you have consulted your parents. She said: He knew that my parents would never tell me to leave him. She said: Then he said:'",
            "bn": "মুসলিম তাঁর সহীহ গ্রন্থে (১৪৭৫) আয়িশা (রাঃ)-এর বর্ণনাটি এনেছেন। তাঁর শব্দে নবী ﷺ এ আয়াতটি পুরোটা তিলাওয়াত করেন, তাই এখানে শুধু সেই শব্দই দেওয়া হলো। আয়িশা (রাঃ) বলেন: 'রাসূলুল্লাহ ﷺ-কে যখন তাঁর স্ত্রীদের ইখতিয়ার দেওয়ার আদেশ দেওয়া হলো, তিনি আমাকে দিয়ে শুরু করলেন। বললেন: আমি তোমাকে একটা বিষয় বলব। তোমার বাবা-মায়ের সঙ্গে পরামর্শ না করা পর্যন্ত তাড়াহুড়া না করলে তোমার কোনো দোষ নেই। তিনি বলেন: তিনি জানতেন, আমার বাবা-মা কখনো আমাকে তাঁকে ছেড়ে যেতে বলবেন না। তিনি বলেন: তারপর তিনি বললেন,'"
          },
          {
            "en": "'Allah, Mighty and Majestic, has said: O Prophet, say to your wives, If you desire the life of this world and its adornment, then come, I will provide for you and release you with a gracious release. And if you desire Allah and His Messenger and the home of the Hereafter, then Allah has prepared for the doers of good among you a great reward. She said: So I said: About which of this should I consult my parents? For I desire Allah and His Messenger and the home of the Hereafter. She said: Then the wives of the Messenger of Allah ﷺ did as I had done.'",
            "bn": "'মহান ও মহিমান্বিত আল্লাহ বলেছেন: হে নবী, তোমার স্ত্রীদের বলো, তোমরা যদি দুনিয়ার জীবন ও তার জৌলুস চাও, তবে এসো, আমি তোমাদের ভোগসামগ্রী দিই আর সুন্দরভাবে বিদায় দিই। আর যদি তোমরা আল্লাহ, তাঁর রাসূল ও আখিরাতের ঘর চাও, তবে তোমাদের মধ্যে যারা সৎকর্মশীল, আল্লাহ তাদের জন্য মহা পুরস্কার প্রস্তুত রেখেছেন। তিনি বলেন: আমি বললাম, এর কোন ব্যাপারে আমি বাবা-মায়ের পরামর্শ নেব? আমি তো আল্লাহ, তাঁর রাসূল ও আখিরাতের ঘরই চাই। তিনি বলেন: তারপর রাসূলুল্লাহ ﷺ-এর স্ত্রীগণ আমার মতোই করলেন।'"
          },
          {
            "en": "Notice the shape of her reply: fa-inni uridu Allaha wa-rasulahu wa-d-dara al-akhirah. She answered in the verse's own words, turning turidna, you desire, into uridu, I desire, and adding nothing to the three things it names. At-Tabari's other routes vary slightly; in one she says she will not consult her parents, Abu Bakr and Umm Ruman, over it, and the Prophet ﷺ laughed. The reply was not a negotiation. It was the verse, returned to the one who recited it.",
            "bn": "তাঁর উত্তরের গড়নটা খেয়াল করুন: ফাইন্নী উরীদুল্লাহা ওয়া রাসূলাহু ওয়াদ্দারাল আখিরাহ। তিনি জবাব দিয়েছেন আয়াতেরই শব্দে। তুরিদনা, তোমরা চাও, হয়ে গেল উরীদু, আমি চাই। আয়াত যে তিনটি জিনিসের নাম নিয়েছে, তার সঙ্গে তিনি কিছুই যোগ করেননি। তাবারীর অন্য সূত্রগুলোতে শব্দ সামান্য আলাদা। একটি বর্ণনায় তিনি বলেন, এ ব্যাপারে তিনি তাঁর বাবা-মা আবু বকর ও উম্মে রূমানের পরামর্শ নেবেন না, আর তাতে নবী ﷺ হেসে ফেলেন। এ উত্তর কোনো দর কষাকষি ছিল না। যিনি আয়াত পড়ে শোনালেন, আয়াতটিই তাঁকে ফিরিয়ে দেওয়া হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "One Answer From Every Room",
          "bn": "প্রতিটি ঘর থেকে একই উত্তর"
        },
        "p": [
          {
            "en": "At-Tabari and Ibn Kathir carry reports of how the others answered. In one route from Abu Salamah, after Aishah's reply the Prophet ﷺ went round the rooms, saying that Aishah had said such and such, and they said: we say what Aishah said. Qatadah, in at-Tabari, says that he began with Aishah, the most beloved of them to him, and when she chose Allah, His Messenger and the home of the Hereafter, joy was seen in the face of the Messenger of Allah ﷺ, and the others followed one after another.",
            "bn": "অন্যরা কীভাবে উত্তর দিলেন, তা এসেছে তাবারী ও ইবন কাসীরের আনা বর্ণনায়। আবু সালামার এক সূত্রে আছে, আয়িশা (রাঃ)-এর উত্তরের পর নবী ﷺ একে একে কামরাগুলোতে গেলেন আর বললেন, আয়িশা এমন এমন বলেছে। তাঁরা বললেন: আয়িশা যা বলেছে, আমরাও তা-ই বলি। তাবারীতে কাতাদা বলেন, তিনি শুরু করেছিলেন আয়িশা (রাঃ)-কে দিয়ে, যিনি ছিলেন তাঁর সবচেয়ে প্রিয়। তিনি যখন আল্লাহ, তাঁর রাসূল ও আখিরাতের ঘর বেছে নিলেন, রাসূলুল্লাহ ﷺ-এর চেহারায় আনন্দ দেখা গেল। তারপর বাকিরা একের পর এক একই পথে এলেন।"
          },
          {
            "en": "The reports name the nine who were with him then. At-Tabari from Ikrimah and from Qatadah, and al-Baghawi, list five of Quraysh, Aishah, Hafsah, Umm Habibah, Sawdah and Umm Salamah, and with them Safiyyah bint Huyayy, Maymunah bint al-Harith, Zaynab bint Jahsh and Juwayriyah bint al-Harith. Ibn Kathir counts it among Aishah's distinctions that the rest of his wives took her as their example and said as she had said. None is lessened by it: in at-Tabari's report each heard the verses recited to her in turn and gave the same answer.",
            "bn": "সে সময় যে ৯ জন তাঁর সঙ্গে ছিলেন, বর্ণনাগুলো তাঁদের নাম বলে। তাবারী ইকরিমা ও কাতাদা থেকে, আর বাগাভী, কুরাইশের পাঁচজনের নাম দেন: আয়িশা, হাফসা, উম্মে হাবীবা, সাওদা ও উম্মে সালামা। তাঁদের সঙ্গে সাফিয়্যা বিনতে হুয়াই, মাইমূনা বিনতে হারিস, যাইনাব বিনতে জাহশ ও জুওয়াইরিয়া বিনতে হারিস (রাঃ)। ইবন কাসীর আয়িশা (রাঃ)-এর বৈশিষ্ট্যের মধ্যে গণ্য করেন যে বাকি স্ত্রীগণ তাঁকে দৃষ্টান্ত হিসেবে নিলেন আর তিনি যা বলেছিলেন, তা-ই বললেন। এতে কারও মর্যাদা কমে না। তাবারীর বর্ণনায় প্রত্যেককে আলাদা করে আয়াত পড়ে শোনানো হয়, আর প্রত্যেকে একই উত্তর দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Choice Allah Thanked",
          "bn": "যে সিদ্ধান্তের কদর করলেন আল্লাহ"
        },
        "p": [
          {
            "en": "Qatadah, from al-Hasan in at-Tabari and in his own words in al-Baghawi, says that when they chose Allah and His Messenger, Allah thanked them for it and revealed: 'It is not lawful for you to take women after this, nor to exchange them for other wives, even if their beauty pleases you' (33:52). He restricted him to them, at-Tabari's report adds, and they were the nine who had chosen Allah and His Messenger. Revelation, on this reading, answered their choice.",
            "bn": "কাতাদা, তাবারীতে হাসান থেকে আর বাগাভীতে নিজের কথায়, বলেন: তাঁরা যখন আল্লাহ ও তাঁর রাসূলকে বেছে নিলেন, আল্লাহ এর জন্য তাঁদের প্রতি কৃতজ্ঞতা জানালেন এবং নাযিল করলেন: 'এরপর তোমার জন্য আর কোনো নারী হালাল নয়, তাঁদের বদলে অন্য স্ত্রী গ্রহণও নয়, যদিও তাদের সৌন্দর্য তোমাকে মুগ্ধ করে' (৩৩:৫২)। তাবারীর বর্ণনা যোগ করে, আল্লাহ তাঁকে তাঁদের মধ্যেই সীমিত করে দিলেন, আর তাঁরা সেই ৯ জন, যাঁরা আল্লাহ ও তাঁর রাসূলকে বেছে নিয়েছিলেন। এ পাঠে তাঁদের সিদ্ধান্তের জবাব দিয়েছে ওহি নিজে।"
          },
          {
            "en": "Ibn Kathir says that after this Allah joined for them the good of this world and the happiness of the Hereafter. By this choice, as-Sa'di says, they were made ready for the best degrees of Paradise, and to be his wives in this world and the next; the choice became a cause for their reward to grow and be multiplied, and for a rank no other women share. For this reason, he says, the verses after it follow, where 33:31 promises that whoever of them obeys Allah and His Messenger and does good will be given her reward twice.",
            "bn": "ইবন কাসীর বলেন, এরপর আল্লাহ তাঁদের জন্য দুনিয়ার কল্যাণ আর আখিরাতের সৌভাগ্য একসঙ্গে মিলিয়ে দিলেন। সা'দীর মতে এ সিদ্ধান্তের মধ্য দিয়ে তাঁরা জান্নাতের শ্রেষ্ঠ স্তরের জন্য প্রস্তুত হলেন, দুনিয়া ও আখিরাত দুই জায়গাতেই তাঁর স্ত্রী থাকার জন্যও। এ সিদ্ধান্ত হলো তাঁদের সওয়াব বেড়ে বহুগুণ হওয়ার কারণ, আর এমন এক মর্যাদার কারণ, যা অন্য কোনো নারীর নেই। তিনি বলেন, এ জন্যই পরের আয়াতগুলো এসেছে। সেখানে ৩৩:৩১ প্রতিশ্রুতি দেয়, তাঁদের মধ্যে যে আল্লাহ ও তাঁর রাসূলের অনুগত থাকবে আর সৎকাজ করবে, তাকে দ্বিগুণ পুরস্কার দেওয়া হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Choice Secured",
          "bn": "এ ইখতিয়ারে যা সুরক্ষিত হলো"
        },
        "p": [
          {
            "en": "As-Sa'di lists many benefits in this choice. One is Allah's care for His Messenger, sparing him the weight of his wives' many worldly requests. Another is that it freed him from the burden of their claims, giving if he wished and withholding if he wished; here he cites 33:38, that there is no blame upon the Prophet in what Allah has ordained for him. A third is that it kept his household clear of any wife who might put the world before Allah, His Messenger and the Hereafter.",
            "bn": "সা'দী এ ইখতিয়ারের অনেকগুলো উপকার গুনে দেখান। একটি হলো তাঁর রাসূলের প্রতি আল্লাহর যত্ন। স্ত্রীদের অনেক দুনিয়াবি চাওয়ার ভার থেকে আল্লাহ তাঁকে রেহাই দিলেন। আরেকটি হলো, তাঁদের পাওনার দায় থেকে তিনি মুক্ত হলেন, ইচ্ছা হলে দেবেন, ইচ্ছা হলে দেবেন না। এখানে সা'দী ৩৩:৩৮ আয়াত উদ্ধৃত করেন: আল্লাহ নবীর জন্য যা নির্ধারণ করেছেন, তাতে তাঁর কোনো দোষ নেই। তৃতীয়টি হলো, দুনিয়াকে আল্লাহ, তাঁর রাসূল ও আখিরাতের উপরে রাখবে, এমন কোনো স্ত্রী থেকে তাঁর ঘর মুক্ত রইল।"
          },
          {
            "en": "Other benefits concern the wives themselves. As-Sa'di says the choice kept them safe from sin and from exposure to the displeasure of Allah and His Messenger, cutting off any discontent before it could take root. It showed their high standing and the height of their aims, since Allah, His Messenger and the Hereafter were what they wanted, rather than the world and its debris. And it called them to contentment, in which the heart is settled and the chest opened, and the greed of craving falls away.",
            "bn": "অন্য উপকারগুলো স্ত্রীগণের নিজেদের। সা'দী বলেন, এ ইখতিয়ার তাঁদের গুনাহ থেকে আর আল্লাহ ও তাঁর রাসূলের অসন্তুষ্টির মুখে পড়া থেকে রক্ষা করল। কোনো অসন্তোষ শিকড় গাড়ার আগেই তা কেটে দিল। এতে প্রকাশ পেল তাঁদের উঁচু মর্যাদা আর উঁচু লক্ষ্য, কারণ তাঁদের চাওয়া ছিল আল্লাহ, তাঁর রাসূল ও আখিরাত, দুনিয়া আর তার তুচ্ছ সামগ্রী নয়। আর এটি তাঁদের ডাকল অল্পে তুষ্টির দিকে। সেই তুষ্টিতে মন স্থির হয়, বুক খুলে যায়, আর লোভের অস্থির তাড়না ঝরে পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Was Choosing Him a Divorce?",
          "bn": "তাঁকে বেছে নেওয়া কি তালাক?"
        },
        "p": [
          {
            "en": "What happened to the wives themselves Aishah states plainly. Al-Bukhari (5262) records from Masruq that she said: 'The Messenger of Allah ﷺ gave us the choice, and we chose Allah and His Messenger, and he did not count that against us as anything.' Al-Baghawi cites the same narration through al-Bukhari's chain. Their marriages went on exactly as before. The jurists' long differences concern the wider law of a husband who gives his wife such a choice; only an outline belongs here.",
            "bn": "স্ত্রীগণের নিজেদের বেলায় কী ঘটেছিল, আয়িশা (রাঃ) তা পরিষ্কার বলে দিয়েছেন। বুখারী (৫২৬২) মাসরূক থেকে বর্ণনা করেন, তিনি বলেছেন: 'রাসূলুল্লাহ ﷺ আমাদের ইখতিয়ার দিয়েছিলেন, আমরা আল্লাহ ও তাঁর রাসূলকে বেছে নিয়েছিলাম, আর তিনি সেটাকে আমাদের বিপক্ষে কিছুই গণ্য করেননি।' বাগাভী বুখারীর সনদেই একই বর্ণনা আনেন। তাঁদের বিয়ে যেমন ছিল তেমনই রইল। তাফসীরকারেরা বিস্তারিত যে মতভেদ লিখেছেন, তা আরও বড় একটি বিধান নিয়ে: কোনো স্বামী যদি স্ত্রীকে এ ধরনের ইখতিয়ার দেন। এখানে তার শুধু একটা রূপরেখাই আসবে।"
          },
          {
            "en": "First, what kind of choice was this? Al-Baghawi reports that al-Hasan, Qatadah and most scholars held it was not a handing over of divorce to the wives, only a promise that he would part from them if they chose the world; their sign is that he told Aishah not to hasten, while a delegated divorce calls for an answer on the spot. Others held that it was, so that choosing themselves would have been a divorce. Ma'arif al-Qur'an cites Bayan ul-Qur'an: the verse bears both, and that neither need be fixed without a decisive text.",
            "bn": "প্রথম প্রশ্ন, এটি কোন ধরনের ইখতিয়ার ছিল। বাগাভী জানান, হাসান, কাতাদা ও অধিকাংশ আলিমের মতে এটি স্ত্রীদের হাতে তালাকের ক্ষমতা তুলে দেওয়া ছিল না। এটি ছিল শুধু এ প্রতিশ্রুতি যে তাঁরা দুনিয়া বেছে নিলে তিনি তাঁদের থেকে আলাদা হয়ে যাবেন। তাঁদের দলিল, তিনি আয়িশা (রাঃ)-কে তাড়াহুড়া করতে নিষেধ করেছিলেন, অথচ তালাকের ক্ষমতা অর্পণ করলে উত্তর দিতে হয় তখনই। অন্যদের মতে এটি সেই অর্পণই ছিল, ফলে নিজেদের বেছে নিলে তালাক হয়ে যেত। মাআরিফুল কুরআন বায়ানুল কুরআনের লেখকের কথা আনে: আয়াতে দুই সম্ভাবনাই আছে, আর অকাট্য দলিল ছাড়া কোনোটি নির্দিষ্ট করার দরকার নেই।"
          },
          {
            "en": "Second, what if a wife given such a choice chooses her husband? Al-Qurtubi reports that the majority of the early authorities and the jurists held that no divorce falls at all, the view of Umar, Ali, Ibn Mas'ud, Zayd ibn Thabit, Ibn Abbas and Aishah; it is also reported from Ali and Zayd that it counts as one final divorce, the view of al-Hasan al-Basri and al-Layth. Al-Baghawi likewise gives the first as the view of most scholars. Both record further differences over a wife who chooses herself. This article gives no ruling; a reader facing the question should ask a qualified scholar.",
            "bn": "দ্বিতীয় প্রশ্ন, এমন ইখতিয়ার পেয়ে স্ত্রী যদি স্বামীকেই বেছে নেন, তখন কী হয়। কুরতুবী জানান, পূর্বসূরিদের ও ফকীহদের অধিকাংশের মতে তখন কোনো তালাকই হয় না। এ মত উমর, আলী, ইবন মাসঊদ, যায়দ ইবন সাবিত, ইবন আব্বাস ও আয়িশা (রাঃ)-এর। আলী ও যায়দ থেকে এ কথাও বর্ণিত যে তা এক বায়েন তালাক গণ্য হবে, আর এ মত হাসান বসরী ও লাইসের। বাগাভীও প্রথম মতটিকে অধিকাংশ আলিমের মত বলেন। যে স্ত্রী নিজেকে বেছে নেন, তাঁর ব্যাপারে দুজনেই আরও মতভেদ লিখেছেন। এ প্রবন্ধ কোনো ফয়সালা দেয় না। যাঁর সামনে এ প্রশ্ন আছে, তিনি একজন যোগ্য আলিমের কাছে জিজ্ঞেস করবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Wanting Beneath the Words",
          "bn": "কথার নিচের আসল চাওয়া"
        },
        "p": [
          {
            "en": "This verse was spoken to one household, at one moment, under revelation. Nothing in it faults the wives for having asked; the commentators who record the request also record that every one of them chose as the verse invites, and was thanked for it. It gives no licence to speak of the Mothers of the Believers with anything but honour, and no licence to turn this offer into a threat inside a marriage.",
            "bn": "এ আয়াত বলা হয়েছিল একটি পরিবারকে, একটি নির্দিষ্ট মুহূর্তে, ওহির মাধ্যমে। স্ত্রীগণ যে কিছু চেয়েছিলেন, তার জন্য আয়াত তাঁদের দোষ দেয় না। যে তাফসীরকারেরা সেই চাওয়ার কথা লিখেছেন, তাঁরাই লিখেছেন যে তাঁদের প্রত্যেকে এ আয়াতের আহ্বান মেনে বেছে নিয়েছিলেন, আর আল্লাহ এর জন্য তাঁদের কদর করেছেন। মু'মিনদের মায়েদের কথা সম্মান ছাড়া অন্যভাবে বলার কোনো অনুমতি এ আয়াত দেয় না। দাম্পত্যের ভেতরে এ প্রস্তাবকে হুমকি বানানোরও কোনো অনুমতি দেয় না।"
          },
          {
            "en": "For the reader the verse leaves a question about wanting rather than doing. As-Sa'di called these three things the furthest end of their purpose, and every life has some such end, whether or not it is ever said aloud. The verse names the one worth having, and it ties the reward to doing good, so that no one is carried by a name or a place. Aishah's answer shows what it looks like when that end is already settled: there was nothing to consult about, and no time was needed to decide.",
            "bn": "পাঠকের জন্য আয়াতটি একটা প্রশ্ন রেখে যায়, কাজ নিয়ে নয়, চাওয়া নিয়ে। সা'দী এই তিনটি জিনিসকে বলেছেন তাঁদের উদ্দেশ্যের শেষ সীমা। প্রত্যেক জীবনেরই এমন একটা শেষ সীমা থাকে, মুখে বলা হোক বা না হোক। আয়াত সেই লক্ষ্যের নাম বলে দেয়, যা পাওয়ার মতো। আর পুরস্কারকে বাঁধে সৎকর্মের সঙ্গে, যাতে কেউ শুধু নাম বা অবস্থানের জোরে পার না পায়। আয়িশা (রাঃ)-এর উত্তর দেখায়, লক্ষ্যটা আগে থেকেই স্থির থাকলে কেমন হয়: পরামর্শ করার কিছু ছিল না, সিদ্ধান্ত নিতে সময়ও লাগেনি।"
          }
        ]
      }
    ]
  },
  "33:31": {
    "sections": [
      {
        "h": {
          "en": "Justice First, Then Bounty",
          "bn": "আগে ইনসাফ, তারপর অনুগ্রহ"
        },
        "p": [
          {
            "en": "Wa-man yaqnut minkunna lillahi wa-rasulihi wa-ta'mal salihan nu'tiha ajraha marratayn: and whoever of you devoutly obeys Allah and His Messenger and does righteousness, We will give her her reward twice. The verse completes a pair. Just before it, 33:30 addresses the wives of the Prophet ﷺ directly: whoever of you should commit a clear immorality, the punishment would be doubled for her, and that is easy for Allah. Ibn Kathir introduces this verse with a single line: then He mentioned His justice and His bounty.",
            "bn": "ওয়া মাঁই ইয়াকনুত মিনকুন্না লিল্লাহি ওয়া রাসূলিহী ওয়া তা'মাল সালিহান নু'তিহা আজরাহা মাররাতাইন: তোমাদের মধ্যে যে আল্লাহ ও তাঁর রাসূলের অনুগত থাকবে আর নেক আমল করবে, আমি তাকে তার প্রতিদান দুবার দেব। আয়াতটি জোড়ার দ্বিতীয় অংশ। ঠিক আগে ৩৩:৩০ আয়াত নবী ﷺ-এর স্ত্রীদের সরাসরি সম্বোধন করে বলে: তোমাদের কেউ প্রকাশ্য অশ্লীল কাজ করলে তার শাস্তি দ্বিগুণ করা হবে, আর আল্লাহর পক্ষে তা সহজ। ইবন কাসীর এ আয়াতের সূচনা করেন ছোট্ট এক বাক্যে: তারপর আল্লাহ তাঁর ইনসাফ আর তাঁর অনুগ্রহের কথা বললেন।"
          },
          {
            "en": "The pair follows the Verse of Choice in 33:28 and 33:29. Ibn Kathir opens his comment on 33:30 by saying it is addressed to the wives who chose Allah, His Messenger and the home of the Hereafter, and remained married to the Messenger ﷺ. Of the warning itself he says it is a conditional sentence and does not imply that what it names would actually happen. He sets it beside 39:65, where the Prophet ﷺ is told that if he associated anything with Allah his work would become worthless, and beside 6:88, 43:81 and 39:4, framed the same way.",
            "bn": "জোড়াটি এসেছে বেছে নেওয়ার আয়াত, অর্থাৎ ৩৩:২৮ ও ৩৩:২৯-এর পরপরই। ৩৩:৩০ আয়াতের আলোচনা ইবন কাসীর শুরু করেন এই বলে যে, এর সম্বোধন সেই স্ত্রীদের প্রতি, যাঁরা আল্লাহ, তাঁর রাসূল ও আখিরাতের ঘর বেছে নিয়েছিলেন এবং রাসূল ﷺ-এর সংসারেই থেকে গিয়েছিলেন। সতর্কবাণীটি সম্পর্কে তিনি বলেন, এটি শর্তযুক্ত বাক্য। যার কথা এতে বলা হয়েছে, তা সত্যিই ঘটবে, এমন কিছু এ থেকে বোঝায় না। তিনি এর পাশে রাখেন ৩৯:৬৫ আয়াত, যেখানে নবী ﷺ-কে বলা হয়েছে, আল্লাহর সঙ্গে কিছু শরীক করলে তাঁর আমল নিষ্ফল হয়ে যেত। একই ধাঁচের আরও তিনটি আয়াত তিনি আনেন: ৬:৮৮, ৪৩:৮১ ও ৩৯:৪।"
          }
        ]
      },
      {
        "h": {
          "en": "Qunut Read as Obedience",
          "bn": "কুনূত মানে আনুগত্য"
        },
        "p": [
          {
            "en": "Yaqnut, from qunut, carries the verse's first condition, and the commentators read it with one word. Ibn Kathir: she obeys Allah and His Messenger and responds. At-Tabari, al-Baghawi, as-Sa'di and al-Muyassar all gloss it as obedience, and al-Qurtubi says plainly that qunut is obedience, as he has explained before. Qatada, in at-Tabari, says the same. The word carries other senses elsewhere, which 2:238, 3:43 and 66:12 bring out; on this verse the commentators keep to one.",
            "bn": "ইয়াকনুত এসেছে কুনূত থেকে, আর এতেই আয়াতের প্রথম শর্ত। তাফসীরকারেরা একে একটি শব্দেই ব্যাখ্যা করেন। ইবন কাসীর বলেন: সে আল্লাহ ও তাঁর রাসূলের আনুগত্য করে এবং ডাকে সাড়া দেয়। তাবারী, বাগভী, সা'দী ও মুয়াসসার সবাই এর অর্থ করেন আনুগত্য। কুরতুবী সোজাসুজি বলেন, কুনূত মানে আনুগত্য, যা আগেও ব্যাখ্যা করা হয়েছে। তাবারীর বর্ণনায় কাতাদাও একই কথা বলেন। অন্য জায়গায় শব্দটির আরও অর্থ আছে, ২:২৩৮, ৩:৪৩ ও ৬৬:১২ আয়াতে তা খুলে যায়। এ আয়াতে তাফসীরকারেরা একটি অর্থেই থাকেন।"
          },
          {
            "en": "At-Tabari keeps a short exchange that shows the gloss being handed on. Ibn 'Awn asked 'Amir about qunut, and 'Amir asked: and what is that? Ibn 'Awn recited 2:238, wa-qumu lillahi qanitin, stand before Allah devoutly obedient, and 'Amir said: obedient. Then he recited this verse, and 'Amir said: they obey. Ma'arif al-Qur'an renders the verb as staying obedient, which makes the condition something kept over time rather than met once, at the moment of choosing.",
            "bn": "তাবারী একটি ছোট্ট কথোপকথন ধরে রেখেছেন, তাতে দেখা যায় ব্যাখ্যাটা কীভাবে এক প্রজন্ম থেকে আরেক প্রজন্মে গেছে। ইবন আওন আমিরকে কুনূত সম্পর্কে জিজ্ঞেস করলেন। আমির পাল্টা জানতে চাইলেন: সেটা আবার কী? ইবন আওন পড়লেন ২:২৩৮: ওয়া কূমূ লিল্লাহি কানিতীন, আল্লাহর সামনে বিনীত অনুগত হয়ে দাঁড়াও। আমির বললেন: অর্থাৎ অনুগত হয়ে। এরপর তিনি এই আয়াত পড়লেন। আমির বললেন: অর্থাৎ তাঁরা আনুগত্য করবেন। মাআরিফুল কুরআন ক্রিয়াটির অনুবাদ করেছে 'অনুগত থাকে'। এতে শর্তটা দাঁড়ায় এমন কিছু, যা বেছে নেওয়ার মুহূর্তে একবার পূরণ করলেই শেষ হয় না, ধরে রাখতে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Conditions, One Promise",
          "bn": "দুই শর্ত, এক প্রতিশ্রুতি"
        },
        "p": [
          {
            "en": "Wa-ta'mal salihan, and does righteousness, adds a second condition, and Ma'arif al-Qur'an notices the imbalance this creates between the two verses. The doubled punishment in 33:30 is tied to one thing only, a clear fahisha. The doubled reward is tied to two: qunut, staying obedient to Allah and His Messenger ﷺ, and then acting righteously. Ma'arif gives the reason in a single sentence: reward comes only when obedience is perfect, while for punishment even a single sin is enough.",
            "bn": "ওয়া তা'মাল সালিহান, আর নেক আমল করবে: এখানে যুক্ত হলো দ্বিতীয় শর্ত। মাআরিফুল কুরআন দুই আয়াতের মধ্যে এতে একটা অসমতা লক্ষ করে। ৩৩:৩০ আয়াতে দ্বিগুণ শাস্তি নির্ভর করে মাত্র একটি জিনিসের উপর: প্রকাশ্য ফাহিশা। কিন্তু দ্বিগুণ প্রতিদানের শর্ত দুটি। প্রথমটি কুনূত, অর্থাৎ আল্লাহ ও তাঁর রাসূল ﷺ-এর অনুগত থাকা। দ্বিতীয়টি নেক আমল। কারণটা মাআরিফ এক বাক্যে বলে দেয়: আনুগত্য পূর্ণ হলেই কেবল প্রতিদান আসে, অথচ শাস্তির জন্য একটা গুনাহই যথেষ্ট।"
          },
          {
            "en": "The commentators also say what the righteous deed is. At-Tabari and al-Muyassar: she acts on what Allah has commanded. As-Sa'di adds two words that change its feel: salihan, little or much. On his reading the condition is a deed of the right kind, not a deed of great size. Read beside Ma'arif's point, the verse looks for obedience made whole in practice, and yet it does not ask that the practice be large.",
            "bn": "নেক আমল বলতে কী বোঝায়, তাফসীরকারেরা তাও বলেন। তাবারী ও মুয়াসসার: আল্লাহ যা আদেশ করেছেন, সে অনুযায়ী আমল করা। সা'দী দুটি শব্দ যোগ করেন, আর তাতেই কথাটার স্বাদ বদলে যায়: সালিহান, অল্প হোক বা বেশি। তাঁর পাঠে শর্তটা আমলের আকার নিয়ে নয়, আমলের ধরন নিয়ে। মাআরিফের কথার পাশে রাখলে দাঁড়ায়: আয়াত চায় এমন আনুগত্য, যা বাস্তব আমলে পূর্ণতা পায়। কিন্তু সেই আমল বড় মাপের হতেই হবে, এমন দাবি করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ya or Ta: Two Readings",
          "bn": "ইয়া না তা: দুই পাঠ"
        },
        "p": [
          {
            "en": "A small turn in the language runs through the verse. Man, whoever, is masculine and singular in form, whoever it refers to. Yaqnut follows that form; ta'mal, with ta, follows the sense, since minkunna, of you women, has just said who is meant. At-Tabari reports that the readers differed over it. Most readers of the Hijaz and Basra read wa-ta'mal with ta, taking man by its sense after minkunna; most readers of Kufa read wa-ya'mal with ya, joining it to yaqnut so that the whole runs on ya.",
            "bn": "আয়াতের ভাষায় একটা ছোট্ট মোড় আছে। মান, অর্থাৎ 'যে', শব্দটির গড়ন পুরুষের এবং একজনের, সে যাকেই বোঝাক। ইয়াকনুত চলেছে সেই গড়ন ধরে। কিন্তু তা দিয়ে শুরু তা'মাল চলেছে অর্থ ধরে, কারণ ঠিক আগে মিনকুন্না, 'তোমাদের মধ্য থেকে', জানিয়ে দিয়েছে যে কথা নারীদের নিয়ে। তাবারী জানান, এখানে কারীদের মধ্যে মতভেদ আছে। হিজায ও বসরার অধিকাংশ কারী পড়েছেন ওয়া তা'মাল, তা দিয়ে, মিনকুন্নার পরে মান-কে অর্থ ধরে। কূফার অধিকাংশ কারী পড়েছেন ওয়া ইয়া'মাল, ইয়া দিয়ে, ইয়াকনুতের সঙ্গে মিলিয়ে, যাতে পুরোটা ইয়া-তেই চলে।"
          },
          {
            "en": "At-Tabari will not choose between them. Both are well-known readings and both are sound Arabic, he says, so whichever a reader recites is right, because the Arabs make what follows man agree sometimes with its form, singular and masculine, and sometimes with its meaning. He finds both in one passage: wa-minhum man yastami'una ilayk, among them are those who listen to you, in the plural (10:42), and wa-minhum man yanzuru ilayk, among them are those who look at you, in the singular (10:43).",
            "bn": "তাবারী কোনোটিকে বাদ দেন না। তাঁর মতে দুটোই সুপরিচিত পাঠ, দুটোই আরবদের চেনা ভাষা, তাই কারী যেটাই পড়ুন, ঠিক পড়েছেন। কারণ আরবরা মান-এর পরের শব্দকে কখনো মেলায় তার গড়নের সঙ্গে, একজন ও পুরুষ ধরে, আবার কখনো তার অর্থের সঙ্গে। একই প্রসঙ্গে তিনি দুটোরই নজির দেখান: ওয়া মিনহুম মাঁই ইয়াসতামিঊনা ইলাইক, তাদের মধ্যে কেউ কেউ তোমার কথা শোনে, এখানে বহুবচন (১০:৪২); আর ওয়া মিনহুম মাঁই ইয়ানযুরু ইলাইক, তাদের মধ্যে কেউ কেউ তোমার দিকে তাকায়, এখানে একবচন (১০:৪৩)।"
          },
          {
            "en": "Al-Baghawi names readers. Hamza and al-Kisa'i read ya'mal and yu'tiha, both with ya, carrying on from wa-man ya'ti and yaqnut; the rest read ta'mal with ta. Ya'qub went the other way and read man ta'ti and taqnut, with ta in both. Al-Qurtubi gives the same picture: the majority read yaqnut by the form of man, Ya'qub taqnut by its sense. The text printed here reads wa-ta'mal with ta and nu'tiha with nun, so that the promise comes in Allah's own voice: We will give.",
            "bn": "বাগভী কারীদের নাম বলেন। হামযা ও কিসাঈ পড়েছেন ইয়া'মাল ও ইউ'তিহা, দুটোই ইয়া দিয়ে, আগের ওয়া মাঁই ইয়া'তি ও ইয়াকনুতের ধারা ধরে। বাকিরা তা'মাল পড়েছেন তা দিয়ে। ইয়াকুব গেছেন উল্টো পথে: তিনি পড়েছেন মান তা'তি ও তাকনুত, দুটোতেই তা। কুরতুবীও একই ছবি দেন: অধিকাংশ কারী মান-এর গড়ন ধরে পড়েছেন ইয়াকনুত, আর ইয়াকুব অর্থ ধরে তাকনুত। এখানে ছাপা পাঠে আছে ওয়া তা'মাল, তা দিয়ে, আর নু'তিহা, নূন দিয়ে। ফলে ওয়াদাটি আসে সরাসরি আল্লাহর নিজের মুখে: আমি দেব।"
          }
        ]
      },
      {
        "h": {
          "en": "How Much Is Twice?",
          "bn": "দ্বিগুণ মানে কতখানি"
        },
        "p": [
          {
            "en": "Nu'tiha ajraha marratayn: We will give her her reward twice. Most of the commentators measure the doubling against other women. At-Tabari: Allah gives her the reward of her deed, twice the reward of the deed of the rest of women. Al-Muyassar says the same, and al-Baghawi puts it in three words, mithlay ajri ghayriha, twice the reward of others. As-Sa'di: like what We give others, twice. Ma'arif al-Qur'an makes it concrete: one good deed done by them will stand for two.",
            "bn": "নু'তিহা আজরাহা মাররাতাইন: আমি তাকে তার প্রতিদান দুবার দেব। বেশির ভাগ তাফসীরকার এই দ্বিগুণকে মাপেন অন্য নারীদের সঙ্গে তুলনা করে। তাবারী: আল্লাহ তাকে তার আমলের সওয়াব দেবেন, বাকি সব নারীর আমলের সওয়াবের দ্বিগুণ। মুয়াসসারও তাই বলে। বাগভী বলেন তিনটি শব্দে: মিসলাই আজরি গাইরিহা, অন্যদের প্রতিদানের দ্বিগুণ। সা'দী: অন্যদের যা দিই, তার দুবার। মাআরিফুল কুরআন কথাটা হাতে-কলমে বুঝিয়ে দেয়: তাঁদের একটি নেক আমল গণ্য হবে দুটির সমান।"
          },
          {
            "en": "Al-Baghawi then relays a sharper figure from Muqatil: in place of every good deed, twenty good deeds. Muqatil does not show how he reached it. Read beside 6:160, where a good deed is repaid tenfold, twenty is that tenfold measure doubled; but that link is ours, not his. The verse also helped settle a word in the verse before it. Al-Qurtubi reports that Abu 'Ubayda, and Abu 'Amr as at-Tabari relates, took di'fayn in 33:30 to mean three punishments, and that at-Tabari judged the view weak.",
            "bn": "এরপর বাগভী মুকাতিলের সূত্রে আরও নির্দিষ্ট একটা হিসাব দেন: প্রতিটি নেকির বদলে বিশটি নেকি। মুকাতিল বলেননি এই সংখ্যায় তিনি কীভাবে পৌঁছালেন। ৬:১৬০ আয়াতের পাশে রাখলে, যেখানে একটি নেকির প্রতিদান দশ গুণ, বিশ হলো সেই দশ গুণের দ্বিগুণ। তবে এই যোগসূত্র আমাদের, মুকাতিলের নয়। আগের আয়াতের একটি শব্দের অর্থ ঠিক করতেও এই আয়াত কাজে লেগেছে। কুরতুবী জানান, আবু উবাইদা, আর তাবারীর বর্ণনামতে আবু আমর, ৩৩:৩০ আয়াতের দি'ফাইন শব্দকে ধরেছিলেন তিনটি শাস্তি অর্থে। কুরতুবী এও জানান যে তাবারী এ মতকে দুর্বল বলেছেন।"
          },
          {
            "en": "Against that, al-Qurtubi gathers those who read the doubling through this verse. Ibn 'Atiyya says the reward being twice is what undoes the threefold view, since the punishment for a fahisha stands opposite the reward for obedience. An-Nahhas says the verb means made two-fold, and that nu'tiha ajraha marratayn points to it, for the punishment is not greater than the reward. Al-Qushayri reaches the same view from the same words. On this reading the promise in 33:31 is the measure by which the warning in 33:30 is understood.",
            "bn": "এর বিপরীতে কুরতুবী তাঁদের কথা জড়ো করেন, যাঁরা দ্বিগুণ শাস্তিকে এই আয়াতের আলোয় পড়েছেন। ইবন আতিয়্যা বলেন, প্রতিদান দুবার হওয়াই তিন গুণের মতকে বাতিল করে দেয়, কারণ ফাহিশার শাস্তি আনুগত্যের প্রতিদানের মুখোমুখি দাঁড়িয়ে। নাহহাস বলেন, ক্রিয়াটির অর্থ দ্বিগুণ করা, আর নু'তিহা আজরাহা মাররাতাইন সে দিকেই ইঙ্গিত করে, কেননা শাস্তি প্রতিদানের চেয়ে বেশি হয় না। কুশাইরীও একই শব্দ থেকে একই সিদ্ধান্তে পৌঁছান। এই পাঠে ৩৩:৩১-এর ওয়াদাই সেই মাপকাঠি, যা দিয়ে ৩৩:৩০-এর সতর্কবাণী বোঝা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Theirs Was Doubled",
          "bn": "তাঁদের প্রতিদান কেন দ্বিগুণ"
        },
        "p": [
          {
            "en": "Why should their reward be doubled at all? Ma'arif al-Qur'an reads the verse as a recompense. When the Verse of Choice came down, the wives chose to remain married to the Prophet ﷺ and gave up whatever worldly benefit lay the other way, and in return Allah gave each good deed of theirs the standing of two. Al-Qurtubi relays the scholars' account in the same direction: when the wives chose the Messenger ﷺ, Allah thanked them, and He made the reward for their obedience greater than other women's. That thanks is traced at 33:29.",
            "bn": "তাঁদের প্রতিদান দ্বিগুণ হবে কেন? মাআরিফুল কুরআন আয়াতটিকে দেখে বিনিময় হিসেবে। বেছে নেওয়ার আয়াত নাজিল হলে নবীপত্নীরা নবী ﷺ-এর সংসারেই থেকে যাওয়া বেছে নেন, আর অন্য পথে দুনিয়ার যত সুবিধা ছিল, তা ছেড়ে দেন। তার বদলে আল্লাহ তাঁদের প্রতিটি নেক আমলকে দুটির মর্যাদা দেন। কুরতুবী আলেমদের বরাতে একই দিকের কথা আনেন: নবীপত্নীরা যখন রাসূল ﷺ-কে বেছে নিলেন, আল্লাহ তার কদর করলেন, আর তাঁদের আনুগত্যের সওয়াব অন্য নারীদের চেয়ে বাড়িয়ে দিলেন। সেই কদরের কথা এসেছে ৩৩:২৯ আয়াতের আলোচনায়।"
          },
          {
            "en": "A second reason looks at where they lived. Al-Qurtubi gives it under the words it was said: the Prophet's wives lived where revelation came down, in the house of Allah's commands and prohibitions, so more was required of them, and reward and punishment were both doubled. Ma'arif says much the same in its own way: revelation kept descending in their homes, and 33:34 points to it, remember what is recited in your houses. Ibn Kathir, on 33:30, ties the weight of the warning to their high standing, as a protection for them.",
            "bn": "দ্বিতীয় কারণটি তাঁদের বসবাসের জায়গা ঘিরে। কুরতুবী তা আনেন 'বলা হয়েছে' বলে: নবীপত্নীরা থাকতেন যেখানে ওহি নামত, যেখানে আল্লাহর আদেশ-নিষেধ আসত। তাই তাঁদের উপর দায় ছিল বেশি, আর সওয়াব ও শাস্তি দুটোই দ্বিগুণ হলো। মাআরিফও নিজের ভাষায় প্রায় একই কথা বলে: তাঁদের ঘরে ওহি নামতেই থাকত, আর ৩৩:৩৪ আয়াত সে দিকেই ইঙ্গিত করে: তোমাদের ঘরে যা পাঠ করা হয়, তা স্মরণ রাখো। ইবন কাসীরও ৩৩:৩০ আয়াতে সতর্কবাণীর ভারকে জুড়ে দেন তাঁদের উঁচু মর্যাদার সঙ্গে, তাঁদের সুরক্ষার জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "A Provision Called Noble",
          "bn": "সম্মানিত রিযকের ঠিকানা"
        },
        "p": [
          {
            "en": "Wa-a'tadna laha rizqan kariman: and We have prepared for her a noble provision. Here the commentators agree. Qatada, in at-Tabari, says it is the Garden; al-Muyassar and as-Sa'di say the same, and al-Baghawi glosses kariman as good, meaning the Garden. At-Tabari adds a touch of his own: a pleasant life in the Garden, in the Hereafter. Al-Qurtubi notes that the people of tafsir hold the noble provision to be the Garden, as an-Nahhas mentioned. None of them reads it as provision in this world.",
            "bn": "ওয়া আ'তাদনা লাহা রিযকান কারীমা: আর আমি তার জন্য সম্মানজনক রিযক প্রস্তুত রেখেছি। এখানে তাফসীরকারেরা একমত। তাবারীর বর্ণনায় কাতাদা বলেন, এটা জান্নাত। মুয়াসসার ও সা'দীও তাই বলেন। বাগভী কারীমের অর্থ করেন উত্তম, অর্থাৎ জান্নাত। তাবারী নিজে একটু রং যোগ করেন: আখিরাতে জান্নাতের সুখের জীবন। কুরতুবী জানান, তাফসীরবিদদের মত হলো সম্মানজনক রিযক মানে জান্নাত, যেমনটি নাহহাস উল্লেখ করেছেন। তাঁদের কেউই একে দুনিয়ার রিযক হিসেবে পড়েননি।"
          },
          {
            "en": "Ibn Kathir goes further and names a place. They will be in the dwellings of the Messenger of Allah ﷺ, he says, in the highest 'Illiyyin, above the dwellings of all creation, in al-Wasila, the station of the Garden nearest to the Throne. These are his own words; he gives no hadith for them at this verse, and al-Wasila itself is taken up at 5:35. None of the commentaries fetched for this verse attaches a sound hadith to it, so none is brought here.",
            "bn": "ইবন কাসীর আরও এগিয়ে একটি ঠিকানার নাম বলেন। তাঁর কথায়, তাঁরা থাকবেন রাসূলুল্লাহ ﷺ-এর আবাসে, সর্বোচ্চ ইল্লিয়্যীনে, সমস্ত সৃষ্টির আবাসের উপরে, ওয়াসীলায়, জান্নাতের যে আবাস আরশের সবচেয়ে কাছে। কথাগুলো তাঁর নিজের। এ আয়াতে তিনি এর পক্ষে কোনো হাদীস আনেননি, আর ওয়াসীলা নিয়ে আলোচনা আছে ৫:৩৫ আয়াতে। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো সহীহ হাদীস জুড়ে দেয়নি। তাই এখানে কোনো বর্ণনা আনা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Theirs Alone",
          "bn": "শুধু তাঁদের জন্য নয়"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an adds a note: the wives' twofold reward does not mean that no one else can receive one. The Qur'an says of those of the People of the Book who believed, ula'ika yu'tawna ajrahum marratayn, those will be given their reward twice (28:54), and the reflection on that verse already sets it beside this one. Ma'arif adds the Prophet's ﷺ letter to the Byzantine emperor. Al-Bukhari (7) records it within Abu Sufyan's long account; it says that if he accepts Islam he will be safe, and Allah will double his reward.",
            "bn": "মাআরিফুল কুরআন এখানে একটি টীকা যোগ করে: নবীপত্নীরা দ্বিগুণ প্রতিদান পাবেন বলে আর কেউ পাবে না, ব্যাপারটা এমন নয়। আহলে কিতাবের যারা ঈমান এনেছিল, তাদের সম্পর্কে কুরআন বলে: উলাইকা ইউ'তাওনা আজরাহুম মাররাতাইন, তাদের প্রতিদান দুবার দেওয়া হবে (২৮:৫৪)। সেই আয়াতের আলোচনায় এ আয়াতকে পাশাপাশি রাখা হয়েছে। মাআরিফ আরও উল্লেখ করে বাইজান্টাইন সম্রাটের কাছে নবী ﷺ-এর চিঠির কথা। বুখারী (৭) চিঠিটি এনেছেন আবু সুফিয়ানের দীর্ঘ বিবরণের ভেতরে। তাতে আছে, তিনি ইসলাম গ্রহণ করলে নিরাপদ থাকবেন, আর আল্লাহ তাঁর প্রতিদান দ্বিগুণ করবেন।"
          },
          {
            "en": "Ma'arif then relays an inference from Abu Bakr al-Jassas. The wives' deeds weigh double, he argues, because they received the Prophet's knowledge and the revelation at first hand, and that reason is present in a scholar of the religion as well: one whose practice matches his knowledge will find his reward greater than others', and if he sins, his punishment greater too. That is al-Jassas's reasoning by analogy, not a ruling the verse states. The Qur'an itself, in 57:28, promises believers who fear Allah and believe in His Messenger a double portion of His mercy.",
            "bn": "এরপর মাআরিফ আবু বকর জাসসাসের একটি সিদ্ধান্ত তুলে ধরে। জাসসাসের যুক্তি: নবীপত্নীদের আমলের ওজন দ্বিগুণ, কারণ তাঁরা নবুওয়াতের জ্ঞান আর ওহি পেয়েছিলেন সরাসরি। এই কারণ দ্বীনের আলেমের মধ্যেও আছে। যে আলেমের আমল তাঁর ইলমের সঙ্গে মেলে, তাঁর সওয়াব অন্যদের চেয়ে বেশি হবে, আর তিনি গুনাহ করলে শাস্তিও হবে বেশি। এটি জাসসাসের কিয়াস, আয়াতের ঘোষিত কোনো বিধান নয়। কুরআন নিজেও ৫৭:২৮ আয়াতে ওয়াদা করেছে, যে মু'মিনরা আল্লাহকে ভয় করে আর তাঁর রাসূলের প্রতি ঈমান আনে, আল্লাহ তাদের নিজ রহমতের দ্বিগুণ অংশ দেবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Honour, Our Mirror",
          "bn": "তাঁদের মর্যাদা, আমাদের আয়না"
        },
        "p": [
          {
            "en": "This verse was spoken to particular women at a particular moment, and that needs saying plainly. Ibn Kathir says these rulings applied to the Prophet's wives and not to other women, so the verse sets no ruling for women today, gives no doubled scale for anyone to apply, and licenses nothing against anyone living. Nor does the warning before it imply any fault in them. Ma'arif says fahisha there cannot mean an act of shame, since Allah kept the wives of every prophet from it; it means ordinary sins or causing the Prophet ﷺ pain. Al-Qurtubi relays Ibn 'Abbas: no prophet's wife ever committed adultery.",
            "bn": "কথাটা সোজাসুজি বলা দরকার: আয়াতটি নির্দিষ্ট কয়েকজন নারীকে বলা হয়েছিল, নির্দিষ্ট এক সময়ে। ইবন কাসীর বলেন, এই বিধানগুলো ছিল কেবল নবীপত্নীদের জন্য, অন্য নারীদের জন্য নয়। তাই আজকের নারীদের জন্য আয়াতটি কোনো বিধান দেয় না, অন্যের উপর খাটানোর মতো দ্বিগুণের কোনো মাপকাঠি দেয় না, আর জীবিত কারও বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। আগের আয়াতের সতর্কবাণীও তাঁদের কোনো দোষের ইঙ্গিত নয়। মাআরিফ বলে, সেখানে ফাহিশা মানে লজ্জাজনক কাজ হতে পারে না, কারণ আল্লাহ প্রত্যেক নবীর স্ত্রীকে তা থেকে রক্ষা করেছেন। এর অর্থ সাধারণ গুনাহ, কিংবা নবী ﷺ-কে কষ্ট দেওয়া। কুরতুবী ইবন আব্বাস (রাঃ)-এর কথা আনেন: কোনো নবীর স্ত্রী কখনো ব্যভিচার করেননি।"
          },
          {
            "en": "For the reader the verse leaves a measure rather than a rule. As-Sa'di ends his comment by saying what became of the condition: so they obeyed Allah and His Messenger and did good, and by that their reward was known. The wives met it. What carries over to anyone else is the shape of the promise: an obedience that keeps going, joined to deeds that may be small, answered by a Lord who gives beyond the measure of the deed. And the nearer one stands to what Allah has sent, the more each act weighs, in either direction.",
            "bn": "পাঠকের জন্য আয়াতটি রেখে যায় একটি মাপকাঠি, কোনো বিধান নয়। সা'দী তাঁর আলোচনা শেষ করেন শর্তটির পরিণতি জানিয়ে: তাঁরা আল্লাহ ও তাঁর রাসূলের আনুগত্য করেছেন, নেক আমল করেছেন, আর তাতেই তাঁদের প্রতিদান জানা হয়ে গেছে। নবীপত্নীরা শর্ত পূরণ করেছিলেন। অন্যদের জন্য যা থেকে যায়, তা ওয়াদার গড়ন: থেমে না যাওয়া আনুগত্য, তার সঙ্গে আমল, তা ছোট হলেও, আর এমন এক রব, যিনি আমলের মাপ ছাড়িয়ে দেন। আর আল্লাহ যা পাঠিয়েছেন, তার যত কাছে কেউ দাঁড়ায়, ভালো-মন্দ দুই দিকেই তার প্রতিটি কাজের ওজন তত বাড়ে।"
          }
        ]
      }
    ]
  },
  "33:32": {
    "sections": [
      {
        "h": {
          "en": "Honour Named Before the Instruction",
          "bn": "নির্দেশের আগে মর্যাদার ডাক"
        },
        "p": [
          {
            "en": "Ya nisa'a n-nabiyyi lastunna ka-ahadin mina n-nisa': O wives of the Prophet, you are not like anyone among women. The verse has an instruction to give, and it does not begin with it. It begins with rank. As-Sa'di notes that the address is to all of them. Ibn 'Abbas (RA), in al-Baghawi, explains the sense: their standing with Allah is not that of other righteous women; they are more honoured with Him, and their reward with Him is greater. Ibn Kathir says that when they have taqwa as Allah commanded, no woman resembles them or reaches them in virtue and station.",
            "bn": "ইয়া নিসাআন নাবিয়্যি লাসতুন্না কাআহাদিম মিনান নিসা: হে নবীর স্ত্রীগণ, তোমরা অন্য কোনো নারীর মতো নও। আয়াতে একটা নির্দেশ আছে, কিন্তু শুরুটা নির্দেশ দিয়ে নয়, মর্যাদা দিয়ে। সা'দী খেয়াল করিয়ে দেন, ডাকটা তাঁদের সবার প্রতি। বাগভীর তাফসীরে ইবন আব্বাস (রাঃ) অর্থটা খুলে বলেন: আল্লাহর কাছে তাঁদের কদর অন্য নেককার নারীদের মতো নয়। তাঁর কাছে তাঁরা বেশি সম্মানিত, তাঁদের সওয়াবও বেশি। ইবন কাসীর বলেন, আল্লাহর আদেশমতো তাকওয়া রাখলে ফজিলতে ও মর্যাদায় কোনো নারী তাঁদের মতো নন, তাঁদের নাগালও পান না।"
          },
          {
            "en": "What follows is an instruction in manners, so one thing must be said plainly at the start. To be told not to do a thing does not mean it was done. None of the commentaries read here reports, on this verse, that any of the Prophet's ﷺ wives had spoken in the way it forbids, and none gives an incident behind it. Ma'arif al-Qur'an places it after the choice they had made: once they chose to stay with him their rank was raised, and from this verse on they are taught the conduct that befits wives living with him. The choice itself is told at 33:28 and 33:29.",
            "bn": "এরপর আসছে আদবের নির্দেশ, তাই শুরুতেই একটা কথা সোজাসুজি বলা দরকার। কোনো কাজ থেকে বারণ করা মানে এই নয় যে কাজটা করা হয়েছে। আয়াতে যেভাবে কথা বলতে মানা করা হচ্ছে, নবী ﷺ-এর কোনো স্ত্রী সেভাবে কথা বলেছিলেন, এমন কোনো বর্ণনা এখানে পড়া তাফসীরগুলো এ আয়াতে আনে না। এর পেছনে কোনো ঘটনার কথাও বলে না। মাআরিফুল কুরআন আয়াতটিকে রাখে তাঁদের বেছে নেওয়ার পরে। তাঁরা তাঁর সঙ্গে থাকাই বেছে নিলেন, তাঁদের মর্যাদা উঁচু হলো। আর এ আয়াত থেকে তাঁদের শেখানো হচ্ছে সেই আচরণ, যা তাঁর ঘরের স্ত্রীদের মানায়। বেছে নেওয়ার কাহিনি আছে ৩৩:২৮ ও ৩৩:২৯ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Ahad and Not Wahida",
          "bn": "ওয়াহিদা নয়, আহাদ কেন"
        },
        "p": [
          {
            "en": "A small choice of word carries part of the meaning. The verse says ka-ahadin, like anyone, and not ka-wahidatin, like one woman. Al-Baghawi explains that ahad is general: it serves for one, two and many, for masculine and feminine. He cites 2:285, where no distinction is made between any, ahad, of His messengers, and 69:47, where not one, ahad, of you could have held it back. Al-Qurtubi gives the same reason and adds that the word is used even of what is not human: there is not one in it, neither sheep nor camel. The comparison, then, is not with this woman or that one, but with any.",
            "bn": "ছোট্ট একটা শব্দ বাছাইয়ের মধ্যেও অর্থ আছে। আয়াত বলেছে কাআহাদিন, 'কারও মতো'। বলেনি কাওয়াহিদাতিন, 'একজন নারীর মতো'। বাগভী বোঝান, আহাদ শব্দটা ব্যাপক। একজন, দুজন, অনেকজন, পুরুষ, নারী সবার বেলায় তা খাটে। তিনি দুটি আয়াত আনেন। ২:২৮৫ আয়াতে আছে রাসূলদের কারও (আহাদ) মধ্যে পার্থক্য না করার কথা। ৬৯:৪৭ আয়াতে আছে, তোমাদের কেউই (আহাদ) তা ঠেকাতে পারতে না। কুরতুবীও একই কারণ দেন। তিনি যোগ করেন, মানুষ নয় এমন কিছুর বেলায়ও শব্দটা চলে: সেখানে একটাও নেই, না ভেড়া, না উট। অর্থাৎ তুলনাটা এই নারী বা ওই নারীর সঙ্গে নয়, যে কারও সঙ্গে।"
          },
          {
            "en": "How far does the word women reach? At-Tabari answers: the women of this community, and he brings the same from Qatada. Al-Qurtubi says women were singled out for mention because among those who came before were Asiya and Maryam (AS). He says that Qatada pointed to this, and for the disagreement over who is preferred among them he sends the reader back to what he wrote on Al 'Imran.",
            "bn": "'নারী' বলতে এখানে কতদূর বোঝায়? তাবারীর জবাব: এই উম্মতের নারীরা। কাতাদা থেকেও তিনি একই কথা আনেন। কুরতুবী বলেন, আলাদা করে নারীদের কথা বলা হয়েছে, কারণ আগের যুগের মানুষদের মধ্যে আসিয়া ও মারইয়াম (আঃ) ছিলেন। তাঁর মতে কাতাদাও এদিকে ইশারা করেছেন। তাঁদের মধ্যে কার ফজিলত বেশি, সে মতভেদের জন্য তিনি পাঠককে ফেরত পাঠান সূরা আলে ইমরানে তাঁর আলোচনার কাছে।"
          },
          {
            "en": "Ma'arif al-Qur'an asks the question outright. The wording seems to place them above the women of the whole world, yet 3:42 says Allah chose Maryam (AS) over the women of the worlds. It also cites the narration in at-Tirmidhi (3878) that names Maryam, Khadijah, Fatimah and Asiya; the reflection on 66:12 gives its wording. The answer it gives is that the precedence here belongs to one standing, that of being the Prophet's ﷺ wives. In that they are above all women, but the verse does not prove an absolute ranking. Nothing in this reflection ranks one honoured woman over another.",
            "bn": "মাআরিফুল কুরআন প্রশ্নটা সরাসরি তোলে। আয়াতের শব্দ থেকে মনে হয়, তাঁরা সারা দুনিয়ার নারীদের উপরে। অথচ ৩:৪২ আয়াত বলছে, আল্লাহ মারইয়াম (আঃ)-কে বিশ্বের নারীদের উপর বেছে নিয়েছেন। মাআরিফ তিরমিযীর (৩৮৭৮) একটি বর্ণনাও আনে, তাতে মারইয়াম, খাদীজা, ফাতিমা ও আসিয়ার নাম আছে। বর্ণনাটির শব্দ পাবেন ৬৬:১২ আয়াতের আলোচনায়। তার জবাব: এখানকার শ্রেষ্ঠত্ব একটা বিশেষ পরিচয়ে, নবী ﷺ-এর স্ত্রী হওয়ার পরিচয়ে। সেখানে তাঁরা সব নারীর উপরে, তবে আয়াতটি সব দিক থেকে শ্রেষ্ঠত্বের প্রমাণ নয়। সম্মানিত এই নারীদের কাউকে কারও উপরে তোলা এ আলোচনার কাজ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Condition That Completes It",
          "bn": "যে শর্তে মর্যাদা পূর্ণ হয়"
        },
        "p": [
          {
            "en": "Ini ttaqaytunna: if you have taqwa, if you are mindful of Allah. At-Tabari spells it out: mindful of Allah, and so obeying Him in what He commanded you and forbade you. Al-Qurtubi says Allah made clear that this merit is completed for them only on the condition of taqwa, and he names what they had been granted: the companionship of the Messenger ﷺ, a great place with him, and the Qur'an coming down concerning them. Gifts as great as these, and still the verse asks for taqwa beside them.",
            "bn": "ইনিত্তাকাইতুন্না: যদি তোমরা তাকওয়া রাখো, আল্লাহকে মনে রেখে চলো। তাবারী কথাটা খুলে দেন: আল্লাহকে ভয় করে তাঁর আদেশ আর নিষেধ মেনে চলো। কুরতুবী বলেন, আল্লাহ স্পষ্ট করে দিয়েছেন যে তাকওয়ার শর্তেই তাঁদের এই ফজিলত পূর্ণ হয়। তাঁরা কী কী পেয়েছিলেন, তাও তিনি বলেন: রাসূল ﷺ-এর সাহচর্য, তাঁর কাছে বড় মর্যাদা, আর তাঁদের ব্যাপারে কুরআন নাযিল হওয়া। এত বড় বড় নিয়ামত, তবু আয়াত তার পাশে তাকওয়া চায়।"
          },
          {
            "en": "Ma'arif reads the condition as a caution against relying on the tie to the Prophet ﷺ alone, without taqwa and obedience. As-Sa'di hears encouragement in it: with taqwa you surpass other women and none of them reaches you, so complete your taqwa, by all its means and in all its aims. And on the verse before, 33:31, he says what came of it: they obeyed Allah and His Messenger and did good. The doubled reward promised them is treated there. For everyone else the measure is plain: no tie of family, however noble, stands in for being mindful of Allah.",
            "bn": "মাআরিফ এ শর্তকে পড়ে এক সতর্কতা হিসেবে: তাকওয়া আর আনুগত্য ছাড়া শুধু নবী ﷺ-এর সঙ্গে সম্পর্কের উপর যেন ভরসা না করা হয়। সা'দী এর মধ্যে শোনেন উৎসাহ: তাকওয়া দিয়ে তোমরা অন্য নারীদের ছাড়িয়ে যাও, কেউ তোমাদের নাগাল পায় না। তাই সব উপায়ে, সব লক্ষ্যে তাকওয়াকে পূর্ণ করো। আর এর ফল কী হয়েছিল, তিনি তা বলেন আগের আয়াত ৩৩:৩১-এ: তাঁরা আল্লাহ ও তাঁর রাসূলের আনুগত্য করেছেন, নেক আমল করেছেন। তাঁদের দ্বিগুণ প্রতিদানের আলোচনাও সেখানেই। বাকি সবার জন্য মাপটা সোজা: বংশ বা আত্মীয়তা যত সম্মানেরই হোক, তা তাকওয়ার জায়গা নিতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Yielding Is Not Gentleness",
          "bn": "নতি আর নম্রতা এক নয়"
        },
        "p": [
          {
            "en": "Fa-la takhda'na bi-l-qawl: so do not be yielding in speech. Ibn 'Abbas, in at-Tabari, puts it as not being lax in speech and not yielding in talk. As-Suddi and others, in Ibn Kathir, take it as making speech delicate when addressing men. Ibn Zayd says it is what is disliked in women's speech to men, of the kind that enters men's hearts. At-Tabari's own gloss marks the limit: do not soften speech to men in what the people of indecency seek from you. He and Ibn Zayd both explain the word with the listener in view.",
            "bn": "ফালা তাখদা'না বিলকাওল: তাই কথায় নত হয়ো না। তাবারীর বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, কথায় ঢিলেমি কোরো না, কথায় নতি এনো না। ইবন কাসীরে সুদ্দী ও অন্যরা বলেন, পুরুষের সঙ্গে কথা বলার সময় স্বর মোলায়েম করা। ইবন যায়দের মতে, এ হলো পুরুষের সঙ্গে নারীর কথায় সেই অপছন্দের দিক, যা পুরুষের মনে গিয়ে বসে। তাবারীর নিজের ব্যাখ্যায় সীমাটা বোঝা যায়: অশ্লীলতার লোকেরা তোমাদের কাছে যা চায়, সে ব্যাপারে পুরুষের সঙ্গে কথা নরম কোরো না। তিনি আর ইবন যায়দ দুজনেই শব্দটা বোঝান শ্রোতাকে সামনে রেখে।"
          },
          {
            "en": "As-Sa'di stops at the choice of verb. Consider, he says, how Allah said do not yield in speech, and did not say do not be gentle in speech. What is forbidden is soft speech with submission in it, a kind of brokenness before the man addressed, because it is a yielding person that others set their hopes on. Gentle speech with no yielding in it, he says, may even carry loftiness and overpower an opponent, and an opponent finds nothing in it to hope for.",
            "bn": "সা'দী থেমে যান ক্রিয়াপদটির কাছে। তিনি বলেন, ভেবে দেখুন, আল্লাহ বলেছেন কথায় নত হয়ো না। বলেননি, কথায় নরম হয়ো না। মানা করা হয়েছে সেই নরম কথা, যার মধ্যে আছে নতি, যে পুরুষের সঙ্গে কথা তার সামনে একরকম ভেঙে পড়া। কারণ যে নত হয়, লোকে তার কাছেই আশা করে বসে। কিন্তু কেউ যদি নরম করে কথা বলে আর তাতে নতি না থাকে, সেটা আলাদা ব্যাপার। তাঁর মতে এমন কথায় কখনো কখনো উঁচু মর্যাদা ফুটে ওঠে, প্রতিপক্ষও হার মানে। প্রতিপক্ষ সেখানে আশা করার মতো কিছু পায় না।"
          },
          {
            "en": "His proof is the Qur'an's own praise of gentleness. Of the Messenger ﷺ it says that by a mercy from Allah he was gentle with them (3:159), and Musa and Harun (AS) are told to speak a gentle word even to Pharaoh (20:44); each verse has its own reflection. So gentleness is not what is being taken away here. As-Sa'di adds that softness in speech is, in origin, permitted, and that it was held back because it is a road to something forbidden. The concern, as he explains it, is where yielding may lead, and not speech itself.",
            "bn": "তাঁর দলিল কুরআনে নম্রতার প্রশংসা। রাসূল ﷺ সম্পর্কে বলা হয়েছে, আল্লাহর রহমতেই তিনি তাদের প্রতি কোমল হয়েছিলেন (৩:১৫৯)। আর মূসা ও হারূন (আঃ)-কে বলা হয়েছে ফেরাউনের সঙ্গেও নরম কথা বলতে (২০:৪৪)। দুটি আয়াতেরই আলাদা আলোচনা আছে। তাই এখানে নম্রতা কেড়ে নেওয়া হচ্ছে না। সা'দী আরও বলেন, কথার কোমলতা মূলে জায়েজ। হারামের দিকে যাওয়ার একটা রাস্তা বলেই তা মানা করা হয়েছে। তাঁর ব্যাখ্যায় চিন্তাটা এই যে নতি কোথায় নিয়ে যেতে পারে, কথা বলা নিয়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Rough nor Yielding",
          "bn": "রূঢ়ও নয়, নতও নয়"
        },
        "p": [
          {
            "en": "Wa-qulna qawlan ma'rufa: and speak a fitting word. As-Sa'di explains why the verse does not stop at the prohibition. Having been told not to yield in speech, they might have supposed they were being told to be harsh. These words remove that thought: speech that is neither coarse nor rough, just as it is not soft and yielding. Notice too that this is a command to speak. The sentence does not end by asking the Prophet's ﷺ wives for silence. It ends by asking them for words, and by saying of what kind.",
            "bn": "ওয়া কুলনা কাওলাম মা'রূফা: আর তোমরা সংগত কথা বলো। আয়াত শুধু মানা করেই থামে না কেন, সা'দী তা বোঝান। কথায় নত হতে মানা শুনে মনে হতে পারত, তাঁদের বুঝি কড়া কথা বলতে বলা হচ্ছে। এই শব্দগুলো সে ধারণা সরিয়ে দেয়। কথা কর্কশ হবে না, রূঢ় হবে না, আবার নরম হয়ে নুয়েও পড়বে না। আরেকটা জিনিস খেয়াল করুন, এটা কথা বলার আদেশ। বাক্যটা নবী ﷺ-এর স্ত্রীদের কাছে নীরবতা চেয়ে শেষ হয় না। শেষ হয় তাঁদের কাছে কথা চেয়ে, আর কেমন কথা, তা বলে দিয়ে।"
          },
          {
            "en": "What makes a word ma'ruf? Ibn Zayd: good and beautiful speech, known for good. At-Tabari: speech that Allah has permitted. Ibn 'Abbas, in al-Qurtubi: they were commanded to enjoin what is right and forbid what is wrong. Al-Qurtubi sums it up as the right word, which neither the Law nor people's souls reject, and earlier he describes the speech asked of them as firm and clear-cut. Al-Baghawi: spoken for the sake of religion and Islam, openly and clearly, without yielding. Al-Muyassar: far from anything doubtful.",
            "bn": "কোন কথা মা'রূফ? ইবন যায়দ বলেন, সুন্দর ও ভালো কথা, কল্যাণের কথা বলেই যার পরিচয়। তাবারী বলেন, যে কথার অনুমতি আল্লাহ দিয়েছেন। কুরতুবীর তাফসীরে ইবন আব্বাস (রাঃ) বলেন, তাঁদের আদেশ করা হয়েছে সৎকাজের আদেশ দিতে আর মন্দ কাজে মানা করতে। কুরতুবীর সারকথা: ঠিক কথা, যা শরিয়তও ফেরায় না, মানুষের মনও না। তার আগে তিনি বলেন, তাঁদের কথা হবে জোরালো ও পরিষ্কার। বাগভী বলেন, দ্বীন ও ইসলামের খাতিরে খোলাখুলি, স্পষ্ট কথা, যাতে নতি নেই। মুয়াসসার বলে, সন্দেহ জাগায় না এমন কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Heart Has the Disease",
          "bn": "রোগটা আসলে কার অন্তরে"
        },
        "p": [
          {
            "en": "Fa-yatma'a lladhi fi qalbihi marad: lest he in whose heart is a disease should hope. The verse places the sickness exactly. It is in his heart, not in hers, and the hoping is his. What is the disease? Qatada, in at-Tabari and al-Qurtubi, says hypocrisy, and al-Qurtubi gives as-Suddi for the same. 'Ikrima, in at-Tabari, says the desire for zina, and as-Sa'di reads it so. Al-Muyassar speaks of immorality and a sickness of forbidden desire. Al-Baghawi puts immorality and desire first, then adds hypocrisy under the words it is said.",
            "bn": "ফাইয়াতমাআল্লাযী ফী কালবিহী মারাদ: তাহলে যার অন্তরে রোগ আছে, সে আশা করে বসবে। রোগটা কোথায়, আয়াত তা ঠিক ঠিক বলে দেয়। রোগ সেই পুরুষের অন্তরে, নারীর অন্তরে নয়, আর আশাটাও তারই। কী সেই রোগ? তাবারী ও কুরতুবীর বর্ণনায় কাতাদা বলেন, মুনাফিকি। কুরতুবী সুদ্দী থেকেও একই কথা আনেন। তাবারীর বর্ণনায় ইকরিমা বলেন, যিনার কামনা। সা'দীও তা-ই বলেন। মুয়াসসার বলে, পাপাচার আর হারাম কামনার রোগ। বাগভী আগে রাখেন পাপাচার ও কামনা, তারপর 'বলা হয়' কথাটি দিয়ে যোগ করেন মুনাফিকি।"
          },
          {
            "en": "Al-Qurtubi takes a side: 'Ikrima's reading is more correct, and hypocrisy has no part in this verse. At-Tabari makes room for both: the man's faith is weak, so he is either a doubter and hypocrite who takes Allah's limits lightly, or someone careless about indecency. Ma'arif joins them differently. A sincere believer who leans towards the unlawful may be no hypocrite, but his faith is weak, and that weakness is an offshoot of hypocrisy. On 33:60, in at-Tabari, Ibn Zayd recites this very verse about those with disease in their hearts. The disagreement stands, and on none of these readings does the disease pass to the woman who spoke.",
            "bn": "কুরতুবী একটা পক্ষ নেন: ইকরিমার কথাই বেশি সঠিক, এ আয়াতে মুনাফিকির কোনো জায়গা নেই। তাবারী দুটোকেই জায়গা দেন। লোকটার ঈমান দুর্বল। হয় সে সন্দেহে ভোগা মুনাফিক, আল্লাহর সীমাকে হালকা করে দেখে, নয়তো অশ্লীলতার ব্যাপারে বেপরোয়া। মাআরিফ দুটোকে মেলায় অন্যভাবে। খাঁটি মুমিনও হারামের দিকে ঝুঁকলে সে হয়তো মুনাফিক নয়, তবে তার ঈমান দুর্বল, আর এই দুর্বলতা মুনাফিকিরই একটা শাখা। ৩৩:৬০ আয়াতে অন্তরে রোগ থাকা লোকদের প্রসঙ্গে তাবারীর বর্ণনায় ইবন যায়দ এ আয়াতটিই পড়েন। মতভেদ থেকে যায়। তবে কোনো মতেই রোগটা সেই নারীর ঘাড়ে যায় না, যিনি কথা বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "If the Sickness Is Mine",
          "bn": "রোগটা যদি আমার হয়"
        },
        "p": [
          {
            "en": "As-Sa'di dwells longest on this part of the verse. The sick heart, he says, stands ready, watching for the least thing that might move it, because it is not sound. A sound heart holds no desire for what Allah has forbidden; such causes hardly bend it or stir it, because it is healthy and free of the disease. The sick heart cannot bear what the healthy one bears, and when the smallest cause calls it to the forbidden, it answers. Two men may hear the same courteous sentence. What becomes of it depends on the heart it falls into.",
            "bn": "আয়াতের এ অংশে সা'দী সবচেয়ে বেশি সময় দেন। তিনি বলেন, অসুস্থ অন্তর তৈরি হয়েই থাকে, সামান্য কী এসে তাকে নাড়া দেবে সেই অপেক্ষায়, কারণ সে সুস্থ নয়। সুস্থ অন্তরে আল্লাহর হারাম করা জিনিসের কামনা থাকে না। এসব কারণ তাকে সহজে টলাতে বা নাড়াতে পারে না, কারণ সে সুস্থ, রোগমুক্ত। সুস্থ অন্তর যা সইতে পারে, অসুস্থ অন্তর তা পারে না। ছোট্ট একটা কারণ হারামের দিকে ডাকলেই সে সাড়া দিয়ে বসে। দুজন মানুষ একই ভদ্র কথা শুনতে পারে। কথাটার পরিণতি কী হবে, তা নির্ভর করে কেমন অন্তরে গিয়ে সেটা পড়ল তার উপর।"
          },
          {
            "en": "Then he turns to counsel, and he speaks of the servant of Allah in general. Whoever sees in himself that he brightens at a forbidden act when he sees or hears someone he desires, and finds his longing turned towards the unlawful, let him know that this is a sickness. Let him strive to weaken it, cut off the bad thoughts, struggle with himself to be safe from it, and ask Allah for protection and help. That, as-Sa'di says, is part of the guarding of chastity that was commanded. At 24:30, too, the command to lower the gaze is given to the men first.",
            "bn": "এরপর তিনি পরামর্শ দেন, আর সেটা আল্লাহর যেকোনো বান্দার জন্য। কেউ যদি নিজের মধ্যে দেখে, যাকে সে কামনা করে তাকে দেখলে বা তার কথা শুনলে হারাম কাজের জন্য তার মন নেচে ওঠে, আর টের পায় তার টানটা হারামের দিকে ঘুরে গেছে, তবে সে জেনে নিক, এটা রোগ। সে এ রোগকে দুর্বল করতে চেষ্টা করুক, খারাপ চিন্তা কেটে ফেলুক, বাঁচার জন্য নিজের সঙ্গে লড়ুক, আর আল্লাহর কাছে হেফাজত ও তাওফীক চাক। সা'দী বলেন, লজ্জাস্থান হেফাজতের যে আদেশ, এ তারই অংশ। ২৪:৩০ আয়াতেও দৃষ্টি নামানোর আদেশ আগে এসেছে পুরুষদের প্রতি।"
          }
        ]
      },
      {
        "h": {
          "en": "No Weapon Against Any Woman",
          "bn": "কোনো নারীর বিরুদ্ধে হাতিয়ার নয়"
        },
        "p": [
          {
            "en": "Do these manners reach beyond the Prophet's ﷺ household? The commentators carry them to other women: Ibn Kathir says the women of the community follow them in this, al-Muyassar calls it a binding courtesy for every believing woman, and Ma'arif says the instructions are not confined to the wives. How far that goes, and in what form, is for qualified scholars, and this reflection gives no ruling on it. What can be said plainly is that the verse licenses no one to shame, silence or suspect any woman, or to judge her by how her voice sounds. Nor does it excuse any man for what he hoped, said or did.",
            "bn": "এই আদব কি নবী ﷺ-এর ঘরের বাইরেও পৌঁছায়? তাফসীরকারেরা অন্য নারীদের পর্যন্ত তা নিয়ে যান। ইবন কাসীর বলেন, উম্মতের নারীরা এ ব্যাপারে তাঁদের অনুসারী। মুয়াসসার একে বলে প্রত্যেক মুমিন নারীর জন্য জরুরি আদব। মাআরিফ বলে, নির্দেশগুলো শুধু নবীপত্নীদের জন্য নয়। তা কতদূর যায়, কীভাবে যায়, সেটা যোগ্য আলেমদের বিষয়। এ আলোচনা সে ব্যাপারে কোনো ফতোয়া দেয় না। তবে একটা কথা সোজাসুজি বলা যায়। কোনো নারীকে লজ্জা দেওয়ার, চুপ করানোর বা সন্দেহ করার অনুমতি এ আয়াত কাউকে দেয় না। গলার স্বর শুনে তাঁকে বিচার করার অনুমতিও দেয় না। আর কোনো পুরুষ যা আশা করেছে, বলেছে বা করেছে, তার অজুহাতও এখানে নেই।"
          },
          {
            "en": "Read the verse with the respect it shows the Mothers of the Believers. They were given a rank, asked to complete it with taqwa, and asked for good words. Two habits are there for a reader today, man or woman. Let what you say be clear and good, without roughness. And when someone's ordinary kindness stirs a hope in you that you know is wrong, do not go looking for the fault in their voice. Look at the heart that heard it, call the sickness by its name, and ask Allah to heal it.",
            "bn": "আয়াতটি মুমিনদের মায়েদের যে সম্মান দেখায়, সেই সম্মান নিয়েই তা পড়ুন। তাঁদের মর্যাদা দেওয়া হয়েছে, তাকওয়া দিয়ে তা পূর্ণ করতে বলা হয়েছে, আর চাওয়া হয়েছে ভালো কথা। আজকের পাঠক, পুরুষ হোন বা নারী, এখান থেকে দুটি অভ্যাস নিয়ে যেতে পারেন। আপনার কথা হোক স্পষ্ট আর সুন্দর, তাতে রূঢ়তা না থাকুক। আর কারও সাধারণ ভদ্রতায় যদি মনে এমন আশা জাগে যা ভুল বলে আপনি জানেন, তবে তাঁর গলার স্বরে দোষ খুঁজতে যাবেন না। যে অন্তর কথাটা শুনেছে, সেটার দিকে তাকান। রোগকে রোগ বলেই মানুন, আর আল্লাহর কাছে শিফা চান।"
          }
        ]
      }
    ]
  },
  "33:33": {
    "sections": [
      {
        "h": {
          "en": "Settle, or Be Still",
          "bn": "স্থির থাকা, নাকি শান্ত থাকা"
        },
        "p": [
          {
            "en": "Wa-qarna fi buyutikunna: and settle in your houses. The verse carries on the address begun in 33:32, still spoken to the wives of the Prophet ﷺ, and its very first word has two readings. Al-Baghawi and al-Qurtubi report that the people of Madinah and Asim read wa-qarna, with a after the qaf, as the text above does, while most others read wa-qirna. Read with a, al-Baghawi explains, the word comes from qarar, staying in a place: keep to your houses. Read with i, it may come from the same root, or from waqar, dignity and calm.",
            "bn": "ওয়া কারনা ফী বুয়ূতিকুন্না: আর নিজেদের ঘরে স্থির থাকো। ৩৩:৩২ আয়াতে যে সম্বোধন শুরু হয়েছিল, এ আয়াত তারই ধারাবাহিকতা। কথা এখনো নবী ﷺ-এর স্ত্রীগণের সঙ্গে। আর প্রথম শব্দটিরই দুই রকম কিরাআত আছে। বাগাভী ও কুরতুবী জানান, মদীনার কারীগণ ও আসিম পড়েছেন ওয়া কারনা, কাফে যবর দিয়ে। উপরের পাঠও তা-ই। অন্য বেশিরভাগ কারী পড়েছেন ওয়া কিরনা, যের দিয়ে। বাগাভী বুঝিয়ে বলেন, যবরের পাঠে শব্দটি এসেছে কারার থেকে, মানে এক জায়গায় থেকে যাওয়া: ঘরেই থাকো। যেরের পাঠে শব্দটি একই মূল থেকেও আসতে পারে, আবার ওয়াকার থেকেও, যার অর্থ গাম্ভীর্য ও প্রশান্তি।"
          },
          {
            "en": "At-Tabari prefers wa-qirna and takes it from waqar: be people of dignity and calm in your houses. Al-Baghawi likewise calls the waqar derivation of that reading the more correct. Al-Qurtubi lays out both derivations with the grammarians' arguments, and adds that once a reading is established from the Prophet ﷺ, it is itself proof of sound Arabic, whatever a grammarian objects. Al-Muyassar gives the plain sense: keep to your houses and do not go out of them except for a need. As-Sa'di gives the reason: it is safer for you and guards you better.",
            "bn": "তাবারী যেরের পাঠকেই অগ্রাধিকার দেন এবং একে ওয়াকার থেকে নেন: নিজেদের ঘরে গাম্ভীর্য আর প্রশান্তি নিয়ে থাকো। বাগাভীও বলেন, এ পাঠে ওয়াকার থেকে আসার ব্যাখ্যাটাই বেশি সঠিক। কুরতুবী ব্যাকরণবিদদের যুক্তিসহ দুটি ব্যাখ্যাই তুলে ধরেন। সঙ্গে যোগ করেন, কোনো কিরাআত নবী ﷺ থেকে প্রমাণিত হলে সেটাই আরবি ভাষার শুদ্ধতার দলিল, কোনো ব্যাকরণবিদ আপত্তি তুললেও। মুয়াসসার সাদামাটা অর্থটা দেয়: নিজেদের ঘরে থাকো, প্রয়োজন ছাড়া বের হয়ো না। সা'দী কারণটা বলেন: এতে তোমাদের নিরাপত্তা বেশি, সুরক্ষাও বেশি।"
          }
        ]
      },
      {
        "h": {
          "en": "Showing What Is Better Hidden",
          "bn": "যা ঢেকে রাখাই শোভন"
        },
        "p": [
          {
            "en": "Wa-la tabarrajna: and do not display yourselves. The commentators define the display in several ways. Mujahid, in Ibn Kathir, says a woman would go out and walk about in front of men, and that was the display of the jahiliyyah. Qatadah, in at-Tabari, describes a swaying, coquettish gait when they left their houses, which Allah forbade. Ibn Abi Najih calls it strutting. Others, as at-Tabari and al-Baghawi report, make it the showing of adornment, a woman bringing her charms out before men.",
            "bn": "ওয়া লা তাবাররাজনা: আর নিজেদের প্রদর্শন করে বেড়িও না। এ প্রদর্শনের ব্যাখ্যা তাফসীরকারেরা কয়েকভাবে দিয়েছেন। ইবন কাসীরে মুজাহিদ বলেন, নারীরা বেরিয়ে পুরুষদের সামনে দিয়ে হেঁটে বেড়াত, সেটাই ছিল জাহিলিয়াতের প্রদর্শন। তাবারীতে কাতাদা বলেন, ঘর থেকে বের হলে তাদের হাঁটায় থাকত দোলানো আর ছলাকলা, আল্লাহ তা নিষেধ করেছেন। ইবন আবী নাজীহ একে বলেন দম্ভভরে চলা। তাবারী ও বাগাভী আরেকটি মতও আনেন: সাজসজ্জা প্রকাশ করা, পুরুষদের সামনে নিজের সৌন্দর্য মেলে ধরা।"
          },
          {
            "en": "Muqatil ibn Hayyan, in Ibn Kathir, is concrete: a woman would throw her head-covering over her head without fastening it, so that her necklaces, earrings and neck all showed. Al-Qurtubi gives the root sense: tabarruj is showing what is better kept covered, from a word for wideness, as al-Mubarrad says of teeth set wide apart. As-Sa'di reads it as going out often, adorned or perfumed, in the way of those who had neither knowledge nor religion, and he calls the whole instruction a warding off of harm and of the causes that lead to it.",
            "bn": "ইবন কাসীরে মুকাতিল ইবন হাইয়ান বিষয়টা স্পষ্ট করে বলেন: নারী মাথায় ওড়না ফেলে রাখত, কিন্তু বাঁধত না। ফলে তার গলার হার, কানের দুল আর গলা সবই দেখা যেত। কুরতুবী শব্দের মূল অর্থটা বলেন: তাবাররুজ মানে যা ঢেকে রাখাই সুন্দর, তা প্রকাশ করা। শব্দটা এসেছে প্রশস্ততা অর্থ থেকে, যেমন মুবাররাদ ফাঁক ফাঁক দাঁতের বেলায় এ শব্দ ব্যবহারের কথা বলেন। সা'দীর পাঠে এর মানে সেজেগুজে বা সুগন্ধি মেখে ঘন ঘন বাইরে যাওয়া, সেই লোকদের ধরনে, যাদের না ছিল জ্ঞান, না দ্বীন। তাঁর মতে পুরো নির্দেশটাই অনিষ্ট আর অনিষ্টের পথ ঠেকানোর ব্যবস্থা।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Ignorance Came First",
          "bn": "প্রথম জাহিলিয়াত কোনটি"
        },
        "p": [
          {
            "en": "Tabarruj al-jahiliyyah al-ula: the display of the first ignorance. Which age is meant? At-Tabari records that ash-Sha'bi said the period between Isa (AS) and Muhammad ﷺ; that al-Hakam said between Adam and Nuh (AS), 800 years; and a report from Ikrimah from Ibn Abbas placing it between Nuh and Idris (AS), a thousand years, with a long story of two clans and a festival. Al-Baghawi adds Abu l-Aliyah's view, the time of Dawud and Sulayman (AS), and Qatadah's: simply what came before Islam.",
            "bn": "তাবাররুজাল জাহিলিয়্যাতিল উলা: প্রথম জাহিলিয়াতের প্রদর্শন। কোন যুগের কথা বলা হচ্ছে? তাবারী শা'বীর মত আনেন: ঈসা (আঃ) ও মুহাম্মাদ ﷺ-এর মাঝের সময়। হাকামের মত: আদম (আঃ) ও নূহ (আঃ)-এর মাঝের ৮০০ বছর। আর ইকরিমার সূত্রে ইবন আব্বাস (রাঃ)-এর এক বর্ণনা এ যুগকে রাখে নূহ (আঃ) ও ইদরীস (আঃ)-এর মাঝে, এক হাজার বছর। সঙ্গে আছে দুই গোত্র আর এক উৎসবের লম্বা কাহিনি। বাগাভী যোগ করেন আবুল আলিয়ার মত, দাউদ (আঃ) ও সুলাইমান (আঃ)-এর যুগ। আর কাতাদার মত: ইসলামের আগের সময়, এটুকুই।"
          },
          {
            "en": "At-Tabari declines to fix the date. Each period is possible, he says, so the right course is to say what Allah said: He forbade the display of the first jahiliyyah. Asked whether Islam has a jahiliyyah, so that one could speak of a first, he answers that it still holds some of the jahiliyyah's habits. He also records Ibn Abbas answering Umar with a question: is there a first that has no last? Al-Baghawi notes the opposite reading, that first may be said where no second exists, as with Ad the first in 53:50.",
            "bn": "তাবারী নির্দিষ্ট কোনো কাল বেঁধে দেন না। তাঁর মতে প্রতিটি সময়ই হতে পারে, তাই সঠিক পথ হলো আল্লাহ যা বলেছেন তা-ই বলা: তিনি প্রথম জাহিলিয়াতের প্রদর্শন নিষেধ করেছেন। কেউ যদি প্রশ্ন তোলে, ইসলামেও কি জাহিলিয়াত আছে যে একটিকে প্রথম বলা হবে? তাবারীর জবাব: ইসলামের ভেতরেও জাহিলিয়াতের কিছু স্বভাব রয়ে যায়। তিনি উমর (রাঃ)-কে দেওয়া ইবন আব্বাস (রাঃ)-এর জবাবও আনেন, যা ছিল এক পাল্টা প্রশ্ন: শেষ নেই এমন প্রথম কি কিছু আছে? বাগাভী উল্টো ব্যাখ্যাটাও জানান। দ্বিতীয় না থাকলেও প্রথম বলা যায়, যেমন ৫৩:৫০ আয়াতে প্রথম আদ জাতির কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "From Refraining to Doing",
          "bn": "বর্জনের পর আমল"
        },
        "p": [
          {
            "en": "Wa-aqimna s-salata wa-atina z-zakata wa-ati'na Allaha wa-rasulah: and establish the prayer, give the zakah, and obey Allah and His Messenger. Ibn Kathir notes the order. He first forbade them what is evil, then commanded them what is good. Prayer, he says, is the worship of Allah alone with no partner, and zakah is kindness to His creatures; obedience to Allah and His Messenger then follows as the general after the specific. At-Tabari glosses the first two as the obligatory prayer and the zakah due on their own wealth.",
            "bn": "ওয়া আকিমনাস সালাতা ওয়া আতীনায যাকাতা ওয়া আতি'নাল্লাহা ওয়া রাসূলাহ: আর নামায কায়েম করো, যাকাত দাও, আল্লাহ ও তাঁর রাসূলের আনুগত্য করো। ইবন কাসীর ক্রমটা খেয়াল করেন। আল্লাহ আগে তাঁদের মন্দ থেকে নিষেধ করেছেন, তারপর ভালোর আদেশ দিয়েছেন। তাঁর ভাষায়, নামায হলো শরীকহীন এক আল্লাহর ইবাদত, আর যাকাত হলো সৃষ্টির প্রতি সদাচরণ। তারপর আসে আল্লাহ ও রাসূলের আনুগত্য, নির্দিষ্টের পর সাধারণ। তাবারী প্রথম দুটির ব্যাখ্যা দেন ফরয নামায আর তাঁদের নিজেদের সম্পদের ওপর ওয়াজিব যাকাত হিসেবে।"
          },
          {
            "en": "As-Sa'di explains why these two are named out of all the acts of obedience. Every person needs them and is bound to them, and they are the greatest acts of worship and the most exalted. In prayer lies sincerity towards Him who is worshipped; in zakah, kindness towards His servants. Then comes obedience in general, which, he says, takes in every command Allah and His Messenger have given, whether binding or recommended.",
            "bn": "এত আনুগত্যের মধ্যে বিশেষ করে এ দুটির নাম কেন এল, সা'দী তা বুঝিয়ে দেন। প্রত্যেক মানুষের এ দুটির প্রয়োজন, কেউ এ থেকে মুক্ত নয়। এ দুটিই সবচেয়ে বড় ইবাদত, সবচেয়ে মহৎ আনুগত্য। নামাযে আছে যাঁর ইবাদত করা হয় তাঁর প্রতি ইখলাস, আর যাকাতে আছে তাঁর বান্দাদের প্রতি সদাচরণ। তারপর আসে সাধারণ আনুগত্য। সা'দী বলেন, আল্লাহ ও তাঁর রাসূলের প্রতিটি আদেশই এর মধ্যে পড়ে, তা ফরয হোক বা মুস্তাহাব।"
          },
          {
            "en": "Who else does this bind? Ma'arif al-Qur'an holds that all of it, the instructions on speech and on staying at home included, applies to every Muslim woman, the wives being asked for greater care. Al-Muyassar calls it an address to believing women in every age. Al-Qurtubi says others enter it by its meaning, though the words are spoken to the wives, and that Allah addressed them so to honour them.",
            "bn": "এ আদেশ আর কার জন্য? মাআরিফুল কুরআনের মতে কথা বলার ধরন আর ঘরে থাকার নির্দেশসহ সবই প্রত্যেক মুসলিম নারীর জন্য, তবে স্ত্রীগণের কাছে চাওয়া হয়েছে আরও বেশি যত্ন। মুয়াসসার বলে, এ সম্বোধন সব যুগের মু'মিন নারীদের প্রতি। কুরতুবীর মতে কথাগুলো স্ত্রীগণকে বলা হলেও অর্থের দিক থেকে অন্যরাও এতে শামিল। আর আল্লাহ তাঁদের এভাবে সম্বোধন করেছেন তাঁদের সম্মান দিতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Cleansed Through the Commands",
          "bn": "আদেশের পথেই পবিত্রতা"
        },
        "p": [
          {
            "en": "Innama yuridu Allahu li-yudhhiba 'ankumu r-rijsa ahla l-bayt: Allah only wishes to remove impurity from you, people of the House. What is the rijs? Al-Baghawi gathers the answers. Muqatil says the sin Allah had forbidden the women; Ibn Abbas, the work of Satan and whatever does not please Allah; Qatadah, evil; Mujahid, doubt. At-Tabari glosses it as evil and indecency, and records Ibn Zayd saying it means Satan here. Ma'arif al-Qur'an, citing al-Bahr al-Muhit, takes the word in its widest sense: whatever is held detestable.",
            "bn": "ইন্নামা ইউরীদুল্লাহু লিইউযহিবা আনকুমুর রিজসা আহলাল বাইত: হে নবীর ঘরের মানুষেরা, আল্লাহ শুধু চান তোমাদের থেকে অপবিত্রতা দূর করতে। রিজস জিনিসটা কী? বাগাভী উত্তরগুলো একসঙ্গে করেছেন। মুকাতিলের মতে, যে গুনাহ থেকে আল্লাহ নারীদের নিষেধ করেছেন। ইবন আব্বাস (রাঃ)-এর মতে, শয়তানের কাজ আর যাতে আল্লাহর সন্তুষ্টি নেই। কাতাদার মতে মন্দ, আর মুজাহিদের মতে সংশয়। তাবারী এর ব্যাখ্যা দেন মন্দ আর অশ্লীলতা দিয়ে, আর ইবন যায়দের কথা আনেন যে এখানে রিজস মানে শয়তান। মাআরিফুল কুরআন আল-বাহরুল মুহীতের বরাতে শব্দটিকে নেয় সবচেয়ে বিস্তৃত অর্থে: যা কিছু ঘৃণ্য বলে গণ্য।"
          },
          {
            "en": "As-Sa'di ties the purification to the commands just given. By commanding you what He commanded and forbidding you what He forbade, he says, Allah wishes to remove from you harm, evil and filth. So praise and thank your Lord for these commands, which are purely for your good: He did not mean them as hardship, but so that your souls grow pure, your character is cleansed, and your reward is made great. Al-Muyassar says the same in brief: Allah counselled you with this only to purify you.",
            "bn": "সা'দী এ পবিত্রতাকে জুড়ে দেন ঠিক আগের আদেশগুলোর সঙ্গে। তাঁর ভাষায়, যা আদেশ করার তা আদেশ করে আর যা নিষেধ করার তা নিষেধ করে আল্লাহ তোমাদের থেকে কষ্ট, মন্দ আর নোংরামি দূর করতে চান। তাই এসব আদেশের জন্য তোমাদের রবের প্রশংসা করো, শুকরিয়া আদায় করো, কারণ এগুলো পুরোপুরি তোমাদেরই কল্যাণের জন্য। কষ্টে ফেলার জন্য তিনি এগুলো দেননি। দিয়েছেন যেন তোমাদের অন্তর পবিত্র হয়, চরিত্র পরিশুদ্ধ হয়, প্রতিদান বড় হয়। মুয়াসসারও সংক্ষেপে একই কথা বলে: আল্লাহ এ উপদেশ দিয়েছেন শুধু তোমাদের পবিত্র করতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the House Includes",
          "bn": "এ ঘরের মানুষ কারা"
        },
        "p": [
          {
            "en": "Then comes the question the verse is best known for: who are ahl al-bayt here? The commentators give two answers and a third that joins them. The first is the Prophet's ﷺ wives alone. At-Tabari records that Ikrimah used to call out in the market that it was revealed about the wives of the Prophet ﷺ specifically, and Ibn Kathir adds his challenge to meet any who disagreed in mutual imprecation. Al-Baghawi gives the same from Ibn Abbas through Sa'id ibn Jubayr, who recited the next verse, 'remember what is recited in your houses', as proof.",
            "bn": "এরপর সেই প্রশ্ন, যার জন্য আয়াতটি সবচেয়ে বেশি পরিচিত: এখানে আহলে বাইত কারা? তাফসীরকারেরা দুটি উত্তর দেন, আর তৃতীয় একটি মত দুটিকে মিলিয়ে নেয়। প্রথম মত, শুধু নবী ﷺ-এর স্ত্রীগণ। তাবারী জানান, ইকরিমা বাজারে ঘোষণা দিয়ে বেড়াতেন, আয়াতটি নাযিল হয়েছে বিশেষভাবে নবী ﷺ-এর স্ত্রীদের ব্যাপারে। ইবন কাসীর তাঁর এ চ্যালেঞ্জও আনেন: যে দ্বিমত করবে, তার সঙ্গে তিনি মুবাহালা করতে প্রস্তুত। বাগাভী একই মত আনেন সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস (রাঃ) থেকে। তিনি দলিল হিসেবে পরের আয়াতটি পড়েছিলেন: 'তোমাদের ঘরে যা তিলাওয়াত করা হয়, তা স্মরণ করো।'"
          },
          {
            "en": "The second answer is Ali, Fatimah, al-Hasan and al-Husayn. At-Tabari opens his list with it, naming the Prophet ﷺ with them, and al-Baghawi attributes it to Abu Sa'id al-Khudri and a group of the Successors, among them Mujahid and Qatadah; al-Qurtubi names al-Kalbi. Their argument from the wording, as al-Qurtubi gives it, is the pronoun. The verse says 'ankum and yutahhirakum, in the masculine plural; had it been for the women alone, it would have said 'ankunna and yutahhirakunna, the feminine forms used in the verses around it.",
            "bn": "দ্বিতীয় উত্তর, আলী (রাঃ), ফাতিমা (রাঃ), হাসান (রাঃ) ও হুসাইন (রাঃ)। তাবারী তাঁর তালিকা এ মত দিয়েই শুরু করেন, তাঁদের সঙ্গে নবী ﷺ-এর নামও রাখেন। বাগাভী মতটি আবু সাঈদ খুদরী (রাঃ) এবং মুজাহিদ ও কাতাদাসহ তাবেয়ীদের একটি দলের বলে উল্লেখ করেন। কুরতুবী নাম নেন কালবীর। শব্দের দিক থেকে তাঁদের যুক্তি, কুরতুবী যেভাবে তুলে ধরেন, সর্বনামে। আয়াতে আছে আনকুম ও ইউতাহহিরাকুম, পুংলিঙ্গ বহুবচনে। শুধু নারীদের জন্য হলে বলা হতো আনকুন্না ও ইউতাহহিরাকুন্না, আশপাশের আয়াতগুলোতে যেমন স্ত্রীলিঙ্গের রূপ এসেছে।"
          },
          {
            "en": "The third answer includes both. Al-Qurtubi says the apparent sense is general, all the people of the House, the wives and others; the masculine came because the Prophet ﷺ, Ali, al-Hasan and al-Husayn were among them, and when men and women are addressed together the masculine prevails. He also answers the pronoun argument: the word ahl is itself masculine, as the angels' words to the wife of Ibrahim (AS) in 11:73, 'upon you, people of the House', show. Al-Muyassar names among the people of the House his wives and his offspring, and Ma'arif al-Qur'an likewise includes both.",
            "bn": "তৃতীয় উত্তর দুই দলকেই শামিল করে। কুরতুবীর মতে আয়াতের বাহ্যিক অর্থ সাধারণ, ঘরের সব মানুষ, স্ত্রীগণ ও অন্যরা। পুংলিঙ্গ এসেছে কারণ নবী ﷺ, আলী (রাঃ), হাসান (রাঃ) ও হুসাইন (রাঃ) তাঁদের মধ্যে ছিলেন, আর নারী-পুরুষকে একসঙ্গে সম্বোধন করলে পুংলিঙ্গই প্রাধান্য পায়। সর্বনামের যুক্তিরও তিনি জবাব দেন। আহল শব্দটাই পুংলিঙ্গ, যেমন ১১:৭৩ আয়াতে ইবরাহীম (আঃ)-এর স্ত্রীকে ফেরেশতারা বলেছিলেন: 'তোমাদের ওপর, হে এ ঘরের মানুষেরা।' মুয়াসসার আহলে বাইতের মধ্যে নবীর স্ত্রীগণ ও তাঁর বংশধর দুই দলেরই নাম নেয়। মাআরিফুল কুরআনও দুই দলকে শামিল করে।"
          },
          {
            "en": "Ibn Kathir weighs the first view. The wives are surely included, he says, since they are the cause of the revelation, alone according to some, or with others on the sound view. If Ikrimah meant only that they were the cause, he is right; if he meant they alone are intended, that needs examination, for hadiths have come showing the meaning is wider. At-Tabari glosses the phrase as the people of Muhammad's ﷺ house and records both views without settling between them.",
            "bn": "প্রথম মতটি ইবন কাসীর যাচাই করেন। তাঁর মতে স্ত্রীগণ নিঃসন্দেহে এর অন্তর্ভুক্ত, কারণ আয়াত নাযিলের উপলক্ষ তাঁরাই। কারও মতে তাঁরা একাই, আর সঠিক মতে অন্যদের সঙ্গে। ইকরিমা যদি শুধু এটুকু বোঝাতে চান যে উপলক্ষ তাঁরাই, তবে কথাটা ঠিক। আর যদি বোঝাতে চান শুধু তাঁরাই উদ্দেশ্য, তবে তা ভেবে দেখার বিষয়, কারণ এমন হাদীস এসেছে যা দেখায় অর্থ আরও বিস্তৃত। তাবারী শব্দটির ব্যাখ্যা দেন মুহাম্মাদ ﷺ-এর ঘরের মানুষ হিসেবে, আর দুটি মতই উল্লেখ করেন, কোনোটির পক্ষে রায় না দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Under the Black Hair Cloak",
          "bn": "কালো পশমের চাদরের নিচে"
        },
        "p": [
          {
            "en": "The hadith behind the second and third views is in Muslim's Sahih (2424), from Aishah, quoted here in his wording alone: 'The Prophet ﷺ went out early in the morning wearing a patterned cloak of black hair. Al-Hasan ibn Ali came, and he took him in. Then al-Husayn came and went in with him. Then Fatimah came, and he took her in. Then Ali came, and he took him in. Then he said: Allah only wishes to remove impurity from you, people of the House, and to purify you thoroughly.' Ibn Kathir and al-Baghawi both relay it.",
            "bn": "দ্বিতীয় ও তৃতীয় মতের পেছনের হাদীসটি আছে মুসলিমের সহীহ গ্রন্থে (২৪২৪), আয়িশা (রাঃ) থেকে। এখানে শুধু তাঁর শব্দই দেওয়া হলো: 'নবী ﷺ ভোরবেলা বের হলেন, গায়ে কালো পশমের নকশাদার চাদর। হাসান ইবন আলী এলেন, তিনি তাঁকে ভেতরে নিলেন। তারপর হুসাইন এলেন, তিনিও তাঁর সঙ্গে ঢুকে গেলেন। তারপর ফাতিমা এলেন, তিনি তাঁকে ভেতরে নিলেন। তারপর আলী এলেন, তিনি তাঁকেও ভেতরে নিলেন। তারপর বললেন: হে নবীর ঘরের মানুষেরা, আল্লাহ শুধু চান তোমাদের থেকে অপবিত্রতা দূর করতে আর তোমাদের পুরোপুরি পবিত্র করতে।' ইবন কাসীর ও বাগাভী দুজনেই হাদীসটি এনেছেন।"
          },
          {
            "en": "Many further reports, through Umm Salamah, Wathilah ibn al-Asqa', Anas and others, are relayed by at-Tabari through his own chains and by Ibn Kathir from Ahmad and Ibn Jarir. Ibn Kathir says some of their chains need examination; he notes an unnamed narrator in one and calls a narrator in another a liar, and al-Qurtubi records that at-Tirmidhi graded one gharib. They are mentioned here, not quoted. Al-Qurtubi reads the scene under the cloak as a supplication the Prophet ﷺ made for them after the verse came down, wishing to bring them into a verse addressed to his wives.",
            "bn": "উম্মে সালামা (রাঃ), ওয়াসিলা ইবনুল আসকা (রাঃ), আনাস (রাঃ) ও অন্যদের সূত্রে আরও অনেক বর্ণনা এনেছেন তাবারী নিজের সনদে, আর ইবন কাসীর আহমাদ ও ইবন জারীর থেকে। ইবন কাসীর নিজেই বলেন, এগুলোর কিছু সনদ যাচাইসাপেক্ষ। একটিতে তিনি নামহীন এক বর্ণনাকারীর কথা বলেন, আরেকটির এক বর্ণনাকারীকে বলেন মিথ্যাবাদী। কুরতুবী জানান, তিরমিযী এর একটিকে গরীব বলেছেন। তাই এখানে এগুলোর শুধু উল্লেখ, উদ্ধৃতি নয়। কুরতুবী চাদরের নিচের দৃশ্যটিকে পড়েন নবী ﷺ-এর এক দোয়া হিসেবে, যা আয়াত নাযিলের পর তিনি তাঁদের জন্য করেছিলেন। তিনি চেয়েছিলেন, তাঁর স্ত্রীদের উদ্দেশে নাযিল হওয়া আয়াতে এঁরাও শামিল হোন।"
          },
          {
            "en": "Muslim also records (2408), in a narration not attached to this verse, Zayd ibn Arqam's reply when asked whether the Prophet's ﷺ wives were of his household: 'His wives are of his household, but his household are those for whom charity was forbidden after him', naming the families of Ali, Aqil, Ja'far and Abbas. In another route in the same place Zayd answers no. Ibn Kathir prefers the first and joins the two: the household is the wives together with his kin. The answer is Zayd's own, not words of the Prophet ﷺ.",
            "bn": "মুসলিম (২৪০৮) আরেকটি বর্ণনাও এনেছেন, যা এ আয়াতের সঙ্গে যুক্ত নয়। যায়দ ইবন আরকাম (রাঃ)-কে জিজ্ঞেস করা হয়েছিল, নবী ﷺ-এর স্ত্রীগণ কি তাঁর আহলে বাইত নন? তিনি বলেন: 'তাঁর স্ত্রীগণ তাঁর আহলে বাইতের অন্তর্ভুক্ত, তবে তাঁর আহলে বাইত তাঁরা, যাঁদের জন্য তাঁর পরে সদকা হারাম করা হয়েছে।' তারপর তিনি আলী, আকীল, জা'ফর ও আব্বাসের পরিবারের নাম নেন। একই স্থানে আরেক সূত্রে যায়দ (রাঃ) উত্তর দেন, না। ইবন কাসীর প্রথমটিকে অগ্রাধিকার দেন এবং দুটিকে মিলিয়ে নেন: আহলে বাইত মানে স্ত্রীগণ, সঙ্গে তাঁর আত্মীয়স্বজন। উত্তরটা যায়দ (রাঃ)-এর নিজের, নবী ﷺ-এর কথা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Honour for the Whole Household",
          "bn": "গোটা পরিবারের প্রতি সম্মান"
        },
        "p": [
          {
            "en": "Two things need saying plainly. First, these commands were spoken to the Mothers of the Believers, and the commentators who extend them to other women also name lawful needs: Ibn Kathir names prayer in the mosque, and Ma'arif al-Qur'an names Hajj, parents, visiting sick relatives and, for a woman without support, earning an honourable living. How far the command reaches is a question for qualified scholars. The verse licenses no one to confine, shame or harm any woman.",
            "bn": "দুটি কথা সোজাসুজি বলা দরকার। প্রথমত, এ আদেশগুলো বলা হয়েছিল মু'মিনদের মায়েদের। যে তাফসীরকারেরা এগুলোকে অন্য নারীদের পর্যন্ত বিস্তৃত করেন, তাঁরাই বৈধ প্রয়োজনের কথাও বলেন। ইবন কাসীর মসজিদে নামাযের কথা বলেন। মাআরিফুল কুরআন বলে হজ, বাবা-মা, অসুস্থ আত্মীয়কে দেখতে যাওয়া, আর ভরণপোষণের ব্যবস্থা না থাকলে সম্মানজনক উপার্জনের কথা। আদেশটা কতদূর পর্যন্ত যায়, তা যোগ্য আলেমদের বিচারের বিষয়। কোনো নারীকে আটকে রাখা, লজ্জা দেওয়া বা কষ্ট দেওয়ার অনুমতি এ আয়াত কাউকে দেয় না।"
          },
          {
            "en": "Second, the disagreement over ahl al-bayt licenses contempt for no one. On every view cited here the verse honours someone in the Prophet's ﷺ house, and on the view that joins them it honours all: his wives, the Mothers of the Believers, and his daughter Fatimah, Ali, al-Hasan and al-Husayn. Whoever holds one reading has no warrant from it to belittle those the other reading names. The verse closes on purification; it is poorly served by a reader who leaves it with a grudge.",
            "bn": "দ্বিতীয়ত, আহলে বাইত নিয়ে মতভেদ কাউকে অবজ্ঞা করার অনুমতি দেয় না। এখানে উল্লেখ করা প্রতিটি মতেই আয়াতটি নবী ﷺ-এর ঘরের কাউকে না কাউকে সম্মান দেয়। আর যে মত দুটিকে মিলিয়ে নেয়, তাতে সম্মান পান সবাই: তাঁর স্ত্রীগণ, মু'মিনদের মায়েরা, আর তাঁর কন্যা ফাতিমা (রাঃ), আলী (রাঃ), হাসান (রাঃ) ও হুসাইন (রাঃ)। যিনি একটি মত ধরেন, অন্য মত যাঁদের নাম নেয়, তাঁদের ছোট করার কোনো দলিল তিনি এ আয়াত থেকে পান না। আয়াতটি শেষ হয়েছে পবিত্রতার কথায়। মনে বিদ্বেষ নিয়ে এ আয়াত থেকে উঠে যাওয়া পাঠক এর হক আদায় করেন না।"
          }
        ]
      }
    ]
  },
  "33:35": {
    "sections": [
      {
        "h": {
          "en": "Heard From the Minbar",
          "bn": "মিম্বার থেকে শোনা জবাব"
        },
        "p": [
          {
            "en": "Ibn Kathir opens with a report from Imam Ahmad. Umm Salamah (RA), wife of the Prophet ﷺ, said: I asked the Prophet why we are not mentioned in the Qur'an as men are. Then one day nothing startled me but his call from the minbar while I was combing my hair. I gathered my hair, went to a room of my house and put my ear to the palm-stalk wall, and he was saying: O people, Allah says, Indeed the Muslim men and Muslim women, the believing men and believing women, to the end of the verse.",
            "bn": "ইবন কাসীর শুরু করেন ইমাম আহমাদের সূত্রে একটি বর্ণনা দিয়ে। নবী ﷺ-এর স্ত্রী উম্মে সালামা (রাঃ) বলেন, আমি নবীকে জিজ্ঞেস করেছিলাম, পুরুষদের কথা যেভাবে কুরআনে আসে, আমাদের কথা সেভাবে আসে না কেন? তারপর একদিন হঠাৎ মিম্বার থেকে তাঁর ডাক শুনে চমকে উঠলাম। আমি তখন চুল আঁচড়াচ্ছিলাম। চুল গুছিয়ে নিয়ে ঘরের একটি কামরায় গেলাম, খেজুরডালের বেড়ায় কান পাতলাম। তিনি বলছিলেন: হে লোকসকল, আল্লাহ বলছেন, নিশ্চয়ই মুসলিম পুরুষ ও মুসলিম নারী, মুমিন পুরুষ ও মুমিন নারী, আয়াতের শেষ পর্যন্ত।"
          },
          {
            "en": "Ibn Kathir adds that an-Nasa'i and Ibn Jarir recorded it by the same route; neither he nor at-Tabari grades the chains here. At-Tabari's other chains vary the asker. Through Mujahid, Umm Salamah asks why women are not mentioned alongside men in righteousness. Through Ibn 'Abbas (RA), the Prophet's wives together ask why believing men are mentioned and believing women are not. In Qatada's version, other women came to the wives and said: Allah has mentioned you in the Qur'an and has not mentioned us in anything; is there nothing in us worth mentioning?",
            "bn": "ইবন কাসীর জানান, নাসাঈ ও ইবন জারীরও একই সূত্রে এটি বর্ণনা করেছেন। এখানে তিনি বা তাবারী কেউই সনদগুলোর মান নিয়ে কিছু বলেননি। তাবারীর অন্য সনদগুলোতে প্রশ্নকারী বদলে যায়। মুজাহিদের সূত্রে উম্মে সালামা (রাঃ) জানতে চান, নেক আমলের আলোচনায় পুরুষদের সঙ্গে নারীদের নাম আসে না কেন। ইবন আব্বাস (রাঃ)-এর সূত্রে প্রশ্নটা করেন নবী ﷺ-এর স্ত্রীরা মিলে: মুমিন পুরুষদের কথা আসে, মুমিন নারীদের কথা আসে না কেন? কাতাদার বর্ণনায় কিছু নারী এসে নবীপত্নীদের বললেন: আল্লাহ কুরআনে আপনাদের কথা বলেছেন, আমাদের কথা কিছুই বলেননি। আমাদের মধ্যে কি উল্লেখ করার মতো কিছু নেই?"
          }
        ]
      },
      {
        "h": {
          "en": "Other Askers, Other Chains",
          "bn": "আরও প্রশ্নকারী, আরও সনদ"
        },
        "p": [
          {
            "en": "Al-Qurtubi cites another asker from at-Tirmidhi, whose Jami' carries the report at number 3211. Umm 'Umarah al-Ansariyyah (RA) came to the Prophet ﷺ and said: I do not see but that everything is for the men, and I do not see the women mentioned in anything. So this verse was revealed: Indeed the Muslim men and the Muslim women, the believing men and the believing women. At-Tirmidhi grades it hasan gharib and says it is known only through this route, and al-Qurtubi repeats that grading.",
            "bn": "কুরতুবী তিরমিযী থেকে আরেকজন প্রশ্নকারীর কথা আনেন। জামি তিরমিযীতে বর্ণনাটি আছে ৩২১১ নম্বরে। উম্মে উমারা আনসারিয়্যা (রাঃ) নবী ﷺ-এর কাছে এসে বললেন: আমি দেখি সবকিছুই পুরুষদের জন্য, নারীদের কথা কোনো কিছুতেই আসে না। তখন এ আয়াত নাজিল হলো: নিশ্চয়ই মুসলিম পুরুষ ও মুসলিম নারী, মুমিন পুরুষ ও মুমিন নারী। তিরমিযী একে হাসান গরীব বলেছেন, আর জানিয়েছেন, হাদীসটি কেবল এই সূত্রেই পরিচিত। কুরতুবীও সেই মানই উল্লেখ করেন।"
          },
          {
            "en": "Al-Baghawi gathers more names. Without a chain, he has the Prophet's wives fear that no obedience of theirs would be accepted, since Allah had not mentioned women with any good. From Muqatil he names Umm Salamah and an Ansari woman, a daughter of Ka'b. Under the formula it is narrated, he tells of Asma' bint 'Umays (RA), back from Abyssinia with Ja'far ibn Abi Talib (RA), telling the Prophet ﷺ that women were in loss, not being mentioned with good as men were.",
            "bn": "বাগাভী আরও কয়েকটি নাম জড়ো করেন। সনদ ছাড়াই তিনি বর্ণনা করেন, নবীপত্নীদের ভয় হচ্ছিল তাঁদের কোনো ইবাদত হয়তো কবুল হবে না, কারণ আল্লাহ নারীদের কোনো ভালো দিকের কথা বলেননি। মুকাতিলের সূত্রে তিনি উম্মে সালামা (রাঃ) আর কাবের কন্যা এক আনসারী নারীর নাম নেন। এরপর 'বর্ণিত আছে' বলে তিনি আনেন আসমা বিনতে উমাইস (রাঃ)-এর কথা, যিনি জাফর ইবন আবী তালিব (রাঃ)-এর সঙ্গে হাবশা থেকে ফিরেছিলেন। তিনি নবী ﷺ-কে বললেন, নারীরা তো ক্ষতির মধ্যে আছে, কারণ পুরুষদের মতো ভালো কথায় তাদের উল্লেখ করা হয় না।"
          },
          {
            "en": "Ma'arif al-Qur'an reads these reports together and notes that in all of them the women's question is named as the cause of revelation. The Qur'an usually addresses men and includes women within the address, which it takes as a mark of honour, yet women would naturally feel some unease. Its conclusion is that the measure of acceptance with Allah is righteous deeds and obedience, with no discrimination between man and woman.",
            "bn": "মাআরিফুল কুরআন এসব বর্ণনা একসঙ্গে পড়ে, আর লক্ষ করে, প্রতিটিতেই নাজিলের কারণ নারীদের এই প্রশ্ন। কুরআন সাধারণত পুরুষদের সম্বোধন করে, নারীরা তার ভেতরেই শামিল থাকেন। মাআরিফ এতে নারীদের সম্মান দেখতে পায়, তবু মানে যে তাঁদের মনে কিছুটা অস্বস্তি জাগা স্বাভাবিক ছিল। তার সিদ্ধান্ত: আল্লাহর কাছে কবুল হওয়ার মাপকাঠি নেক আমল আর আনুগত্য, এখানে নারী-পুরুষে কোনো ভেদ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "From the Wives to All",
          "bn": "নবীপত্নীদের থেকে সবার দিকে"
        },
        "p": [
          {
            "en": "As-Sa'di reads the verse from its place. Allah had mentioned the reward of the Prophet's wives, their punishment were they to fall short, and that no other women are like them; then He mentioned the rest of women. Because their ruling and that of men is one, he says, the ruling was made shared. The address to the wives alone in 33:28 to 33:34 opens here to every Muslim man and woman.",
            "bn": "সাদী আয়াতটি পড়েন তার অবস্থান থেকে। আল্লাহ নবীপত্নীদের পুরস্কারের কথা বলেছেন, ত্রুটি হলে তাঁদের শাস্তির কথাও বলেছেন, আর বলেছেন অন্য কোনো নারী তাঁদের মতো নন। এরপর তিনি বাকি নারীদের কথা আনলেন। সাদীর ব্যাখ্যা: নারী আর পুরুষের বিধান যেহেতু একই, তাই বিধানটাও দেওয়া হলো যৌথভাবে। ৩৩:২৮ থেকে ৩৩:৩৪ পর্যন্ত সম্বোধন ছিল শুধু নবীপত্নীদের প্রতি। এখানে এসে তা খুলে গেল প্রত্যেক মুসলিম পুরুষ ও নারীর জন্য।"
          },
          {
            "en": "The neighbours need a line each. At 33:31 the wife who is devoutly obedient, yaqnut, was promised a double reward; here the same root names every qanit and qanitah. At 33:36 the believing man and woman are told they have no choice once Allah and His Messenger have decided a matter. And 33:41 and 33:42 command the believers to remember Allah much and glorify Him morning and evening.",
            "bn": "পাশের আয়াতগুলোর জন্য এক লাইন করেই যথেষ্ট। ৩৩:৩১ আয়াতে যে নবীপত্নী অনুগত থাকবেন, ইয়াকনুত, তাঁর জন্য দ্বিগুণ পুরস্কারের কথা ছিল। এখানে একই ধাতু থেকে নাম এসেছে প্রত্যেক অনুগত পুরুষ ও নারীর। ৩৩:৩৬ আয়াতে মুমিন পুরুষ ও মুমিন নারীকে বলা হয়: আল্লাহ ও তাঁর রসূল কোনো বিষয়ে ফয়সালা দিলে তাদের আর ভিন্ন পথ বেছে নেওয়ার অধিকার থাকে না। আর ৩৩:৪১ ও ৩৩:৪২ আয়াত মুমিনদের আদেশ দেয় আল্লাহকে বেশি বেশি স্মরণ করতে আর সকাল-সন্ধ্যা তাঁর তাসবীহ পড়তে।"
          }
        ]
      },
      {
        "h": {
          "en": "Islam, Then Iman",
          "bn": "ইসলাম, তারপর ঈমান"
        },
        "p": [
          {
            "en": "The list opens with two pairs that the commentators do not treat as synonyms. Al-Qurtubi says Allah began with islam, which comprises faith and the action of the limbs, then named iman to single it out as the greatest part of islam and its pillar. Ibn Kathir takes the pairing as proof that iman is other than islam and more specific, citing 49:14: the Bedouins say we believe, and are told to say rather we have submitted, for faith has not yet entered their hearts.",
            "bn": "তালিকা শুরু হয় এমন দুটি জোড়া দিয়ে, যাদের তাফসীরকারেরা সমার্থক ধরেন না। কুরতুবী বলেন, আল্লাহ শুরু করেছেন ইসলাম দিয়ে, যার ভেতরে ঈমানও আছে, অঙ্গপ্রত্যঙ্গের আমলও আছে। তারপর আলাদা করে ঈমানের নাম নিয়েছেন, কারণ ঈমানই ইসলামের সবচেয়ে বড় অংশ, তার খুঁটি। ইবন কাসীরের কাছে এই জোড়া প্রমাণ যে ঈমান ইসলাম থেকে ভিন্ন, আর তার চেয়ে বেশি নির্দিষ্ট। তিনি ৪৯:১৪ আয়াত আনেন। সেখানে বেদুইনরা বলে, আমরা ঈমান এনেছি। তাদের বলা হয়: বরং বলো, আমরা আত্মসমর্পণ করেছি, ঈমান এখনো তোমাদের অন্তরে প্রবেশ করেনি।"
          },
          {
            "en": "As-Sa'di draws the same line by where each lives: islam concerns the outward laws, when people carry them out; iman, the inward matters, the heart's beliefs and its actions. At-Tabari keeps the two apart in his own way: the muslimun humble themselves before Allah in obedience, and the mu'minun affirm the Messenger of Allah ﷺ in what he brought from Allah. The Muyassar says those who yield to Allah's commands, and those who affirm.",
            "bn": "সাদী দুটির পার্থক্য টানেন কোনটির জায়গা কোথায় তা দিয়ে। এখানে ইসলাম মানে বাইরের বিধিবিধান, যখন মানুষ সেগুলো পালন করে। আর ঈমান মানে ভেতরের বিষয়: অন্তরের আকীদা আর অন্তরের আমল। তাবারীও দুটিকে নিজের মতো করে আলাদা রাখেন। মুসলিম তারা, যারা আনুগত্যের মাধ্যমে আল্লাহর সামনে নিজেদের বিনীত করে। মুমিন তারা, যারা আল্লাহর রসূল ﷺ আল্লাহর কাছ থেকে যা এনেছেন তাতে তাঁকে সত্য বলে মেনে নেয়। মুয়াসসার বলে: যারা আল্লাহর আদেশের কাছে নত হয়, আর যারা বিশ্বাস করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Obedient, Truthful, Steadfast",
          "bn": "অনুগত, সত্যবাদী, অবিচল"
        },
        "p": [
          {
            "en": "Al-qanitin wal-qanitat. At-Tabari, Qatada, Ibn Zayd and 'Amir gloss it as the obedient; al-Qurtubi, the worshipper who obeys. Ibn Kathir sharpens it: qunut is obedience in stillness. He sets the word beside 39:9, whoever is qanit through the night, prostrating and standing; 3:43, where Maryam (AS) is told to be qanit to her Lord; and 2:238, stand before Allah qanitin. Most of his witnesses concern prayer. Beyond islam, he says, lies a higher rank, iman, and qunut grows out of both.",
            "bn": "আল-কানিতীনা ওয়াল-কানিতাত। তাবারী, কাতাদা, ইবন যায়দ আর আমির এর অর্থ করেন অনুগত। কুরতুবী বলেন, আনুগত্যশীল ইবাদতকারী। ইবন কাসীর অর্থটা আরও ধারালো করেন: কুনূত হলো স্থিরতার সঙ্গে আনুগত্য। শব্দটির পাশে তিনি রাখেন ৩৯:৯ আয়াত, যে রাতভর সিজদায় ও দাঁড়িয়ে কানিত থাকে। রাখেন ৩:৪৩, যেখানে মারইয়াম (আঃ)-কে রবের প্রতি কানিত হতে বলা হয়েছে। আর ২:২৩৮, আল্লাহর সামনে কানিত হয়ে দাঁড়াও। তাঁর সাক্ষ্যগুলোর বেশিরভাগই নামাযের কথা। তিনি বলেন, ইসলামের পরে আছে আরও উঁচু স্তর ঈমান, আর কুনূত জন্মায় দুটি থেকেই।"
          },
          {
            "en": "As-sadiqin was-sadiqat. Here the commentators differ over what truth is measured against. At-Tabari and al-Qurtubi read it as truthfulness to Allah in what was pledged to Him. Ibn Kathir reads it of speech, a praiseworthy trait and a sign of faith, as lying is a mark of hypocrisy. As-Sa'di widens it to words and deeds; the Muyassar keeps to words. Al-Baghawi says truthful in their faith, and in what grieved them and what pleased them.",
            "bn": "আস-সাদিকীনা ওয়াস-সাদিকাত। সত্যকে কিসের সঙ্গে মিলিয়ে মাপা হবে, এখানে তাফসীরকারদের মত আলাদা। তাবারী ও কুরতুবী এর অর্থ করেন আল্লাহর সঙ্গে করা অঙ্গীকারে সত্যনিষ্ঠ থাকা। ইবন কাসীর একে কথার সত্যতা ধরেন। তাঁর মতে এটি প্রশংসনীয় গুণ আর ঈমানের আলামত, যেমন মিথ্যা মুনাফিকির চিহ্ন। সাদী একে কথা ও কাজ দুটিতেই ছড়িয়ে দেন, আর মুয়াসসার থাকে কথার মধ্যেই। বাগাভী বলেন, ঈমানে সত্যনিষ্ঠ, আর যা তাদের কষ্ট দিয়েছে বা খুশি করেছে তাতেও।"
          },
          {
            "en": "As-sabirin was-sabirat. At-Tabari's patience is for Allah in hardship and affliction, holding firm to His religion, and in battle. Al-Qurtubi and the Muyassar name patience away from desires and upon acts of obedience; the Muyassar adds patience through what is hated, and as-Sa'di names hardships and calamities. Ibn Kathir calls it the trait of the steadfast, who meet calamity knowing that what is decreed will surely come. Patience, he explains, is hardest at the first blow, and easier afterwards.",
            "bn": "আস-সাবিরীনা ওয়াস-সাবিরাত। তাবারীর কাছে ধৈর্য মানে আল্লাহর জন্য দুঃখ-কষ্টে তাঁর দ্বীনের উপর অটল থাকা, যুদ্ধের সময়েও। কুরতুবী ও মুয়াসসার বলেন প্রবৃত্তির চাহিদা থেকে বিরত থাকার ধৈর্য আর আনুগত্যের উপর টিকে থাকার ধৈর্য। মুয়াসসার যোগ করে অপছন্দনীয় বিষয়ে ধৈর্যও, আর সাদী বলেন কঠিন সময় আর বিপদের কথা। ইবন কাসীরের কাছে এটি অবিচল মানুষের স্বভাব, যারা বিপদের মুখোমুখি হয় এই জেনে যে যা তাকদীরে আছে তা ঘটবেই। তিনি ব্যাখ্যা করেন, ধৈর্য সবচেয়ে কঠিন প্রথম আঘাতের সময়, তারপর তা সহজ হয়ে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Disciplines of Heart and Body",
          "bn": "অন্তর ও দেহের সাধনা"
        },
        "p": [
          {
            "en": "Al-khashi'in wal-khashi'at. At-Tabari: those whose hearts are humbled in awe of Allah and of His punishment; Qatada and al-Qurtubi: those who fear Him. Al-Baghawi gives the humble, adding that it is said to mean khushu' in prayer, part of which is not turning aside. Ibn Kathir defines khushu' as stillness, calm, dignity and humility, driven by fear of Allah and awareness that He watches. As-Sa'di places it in every state, especially in worship, and most of all in prayer.",
            "bn": "আল-খাশিঈনা ওয়াল-খাশিআত। তাবারী বলেন, যাদের অন্তর আল্লাহর ভয়ে আর তাঁর শাস্তির ভয়ে বিনীত। কাতাদা ও কুরতুবী বলেন, যারা আল্লাহকে ভয় করে। বাগাভী অর্থ করেন বিনয়ী, তারপর জানান, কেউ কেউ বলেন এর মানে নামাযের খুশু, যার একটা অংশ হলো এদিক-ওদিক না তাকানো। ইবন কাসীরের সংজ্ঞায় খুশু মানে স্থিরতা, প্রশান্তি, গাম্ভীর্য ও বিনয়। এর পেছনে থাকে আল্লাহর ভয় আর এই সচেতনতা যে তিনি দেখছেন। সাদী একে রাখেন সব অবস্থায়, বিশেষ করে ইবাদতে, আর সবচেয়ে বেশি নামাযে।"
          },
          {
            "en": "Al-mutasaddiqin wal-mutasaddiqat. At-Tabari makes them those who pay Allah's dues from their wealth, and the fasting pair those who fast Ramadan, which Allah made obligatory: both are read of the obligation. Al-Qurtubi reports two views, obligatory and voluntary, or the obligatory alone, and judges the first more praiseworthy; as-Sa'di and the Muyassar include both. Ibn Kathir describes sadaqah as kindness to the needy who have no earnings and no one to earn for them, given from surplus wealth in obedience to Allah.",
            "bn": "আল-মুতাসাদ্দিকীনা ওয়াল-মুতাসাদ্দিকাত। তাবারীর মতে এরা সেই লোক, যারা নিজেদের সম্পদ থেকে আল্লাহর হক আদায় করে। আর রোযার জোড়া তাঁর কাছে তারা, যারা রমযানের রোযা রাখে, যা আল্লাহ ফরজ করেছেন। দুটিকেই তিনি পড়েন ফরজের অর্থে। কুরতুবী দুটি মত আনেন: ফরজ ও নফল দুটোই, অথবা শুধু ফরজ। তাঁর বিচারে প্রথম মতটি বেশি প্রশংসার যোগ্য। সাদী আর মুয়াসসার দুটোকেই অন্তর্ভুক্ত করেন। ইবন কাসীরের বর্ণনায় সদকা মানে অভাবী মানুষের প্রতি দয়া, যাদের নিজের রোজগার নেই, রোজগার করে দেওয়ার কেউও নেই। আল্লাহর আনুগত্যে উদ্বৃত্ত সম্পদ থেকে তাদের দেওয়া হয়।"
          },
          {
            "en": "On fasting, Ibn Kathir reports Sa'id ibn Jubayr: whoever fasts Ramadan and three days of every month enters this phrase. Fasting being among the greatest aids in breaking desire, he says, the guarding of private parts fittingly comes next: guarding them from the forbidden except what is permitted, as in 23:5 to 23:7. The Muyassar adds the approaches to zina and uncovering what must stay covered. Al-Qurtubi notes that the women who guard is left without its object, understood from the men's phrase.",
            "bn": "রোযার ব্যাপারে ইবন কাসীর সাঈদ ইবন জুবাইরের কথা আনেন: যে রমযানের রোযা রাখে আর প্রতি মাসে তিনটি রোযা রাখে, সে এ কথার অন্তর্ভুক্ত। তিনি বলেন, রোযা প্রবৃত্তির তাড়না ভাঙার সবচেয়ে বড় সহায়কগুলোর একটি। তাই এর পরেই লজ্জাস্থান হেফাজতের কথা আসা মানানসই। এর মানে হারাম থেকে তা রক্ষা করা, শুধু হালাল ছাড়া, যেমন ২৩:৫ থেকে ২৩:৭ আয়াতে। মুয়াসসার যোগ করে যিনার দিকে নিয়ে যাওয়া কাজ আর ঢেকে রাখার অঙ্গ খোলা থেকেও বিরত থাকা। কুরতুবী দেখান, হেফাজতকারী নারীদের বেলায় কর্মপদ বাদ পড়েছে, পুরুষদের অংশ থেকেই তা বোঝা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Remembering Without Count",
          "bn": "গুনে শেষ না হওয়া জিকির"
        },
        "p": [
          {
            "en": "Only the last pair carries a measure: adh-dhakirina-llaha kathiran wadh-dhakirat. At-Tabari: those who remember Allah with heart, tongue and limbs. Mujahid, in al-Qurtubi and al-Baghawi: a servant is not among those who remember Allah much until he remembers Him standing, sitting and lying down. Al-Qurtubi adds what has been said: after the prayers, morning and evening, in bed and on waking. As-Sa'di says in most hours, especially the set litanies of morning and evening and after the obligatory prayers.",
            "bn": "শুধু শেষ জোড়াটির সঙ্গে একটা পরিমাণ জুড়ে আছে: আয-যাকিরীনাল্লাহা কাসীরান ওয়ায-যাকিরাত। তাবারী বলেন, যারা আল্লাহকে স্মরণ করে অন্তর, জিহ্বা আর অঙ্গপ্রত্যঙ্গ দিয়ে। কুরতুবী ও বাগাভী দুজনেই মুজাহিদের কথা আনেন: বান্দা ততক্ষণ আল্লাহকে বেশি স্মরণকারীদের মধ্যে গণ্য হয় না, যতক্ষণ না সে দাঁড়িয়ে, বসে আর শুয়ে তাঁকে স্মরণ করে। কুরতুবী আরও কিছু মত উল্লেখ করেন: নামাযের পরে, সকাল-সন্ধ্যায়, বিছানায়, ঘুম ভাঙার সময়। সাদী বলেন, বেশিরভাগ সময়ে, বিশেষ করে সকাল-সন্ধ্যার নির্ধারিত জিকিরে আর ফরজ নামাযের পরে।"
          },
          {
            "en": "The commentators attach two narrations to the phrase. Sahih Muslim has the first at number 2676, from Abu Hurayrah (RA): \"The Messenger of Allah ﷺ was travelling on the road to Makkah and passed a mountain called Jumdan. He said: Proceed, this is Jumdan; the mufarridun have gone ahead. They said: And who are the mufarridun, Messenger of Allah? He said: The men who remember Allah much, and the women who remember.\" (our translation) Al-Baghawi cites it too, and Ibn Kathir notes that Muslim omits the closing part of Ahmad's version.",
            "bn": "তাফসীরকারেরা এ বাক্যের সঙ্গে দুটি বর্ণনা জুড়েছেন। প্রথমটি সহীহ মুসলিমে, ২৬৭৬ নম্বরে, আবু হুরায়রা (রাঃ) থেকে: \"আল্লাহর রসূল ﷺ মক্কার পথে চলছিলেন। জুমদান নামের এক পাহাড়ের পাশ দিয়ে যাওয়ার সময় বললেন: চলো, এ হলো জুমদান। মুফাররিদরা এগিয়ে গেছে। সাহাবীরা জিজ্ঞেস করলেন: হে আল্লাহর রসূল, মুফাররিদ কারা? তিনি বললেন: আল্লাহকে বেশি স্মরণকারী পুরুষ আর স্মরণকারী নারীরা।\" (আমাদের অনুবাদ) বাগাভীও হাদীসটি উল্লেখ করেন, আর ইবন কাসীর জানান, আহমাদের বর্ণনার শেষাংশটুকু মুসলিমে নেই।"
          },
          {
            "en": "The second is in Sunan Abu Dawud at number 1451, from Abu Sa'id al-Khudri and Abu Hurayrah (RA): the Messenger of Allah ﷺ said, whoever wakes at night and wakes his wife, and they pray two rak'ahs together, they are written among the men who remember Allah much and the women who remember. Abu Dawud adds no grading to it. In a parallel route, at 1309, he notes that Sufyan's transmission stops at the Companion rather than reaching the Prophet ﷺ.",
            "bn": "দ্বিতীয়টি সুনানে আবু দাউদে, ১৪৫১ নম্বরে, আবু সাঈদ খুদরী ও আবু হুরায়রা (রাঃ) থেকে: আল্লাহর রসূল ﷺ বলেছেন, যে রাতে জেগে ওঠে আর তার স্ত্রীকে জাগায়, তারপর দুজনে একসঙ্গে দুই রাকাত নামায পড়ে, তাদের লেখা হয় আল্লাহকে বেশি স্মরণকারী পুরুষ ও স্মরণকারী নারীদের মধ্যে। আবু দাউদ এর সঙ্গে কোনো মান উল্লেখ করেননি। ১৩০৯ নম্বরে একই হাদীসের আরেক সূত্রে তিনি জানান, সুফইয়ানের বর্ণনা সাহাবী পর্যন্ত গিয়ে থেমেছে, নবী ﷺ পর্যন্ত পৌঁছায়নি।"
          },
          {
            "en": "Ma'arif al-Qur'an asks why only this pair is measured. Prayer, zakah, fasting, Hajj and jihad are nowhere in the Qur'an commanded to be done abundantly, while remembrance is, at 8:45, at 62:10 and here. Remembrance, it answers, is the spirit of every act of worship and the easiest of them, needing neither wudu nor free time, and possible lying, sitting or walking.",
            "bn": "শুধু এই জোড়াটির সঙ্গেই পরিমাণ কেন, মাআরিফুল কুরআন সে প্রশ্ন তোলে। নামায, যাকাত, রোযা, হজ বা জিহাদ, কোনোটিকেই কুরআন বেশি বেশি করার আদেশ দেয়নি। জিকিরের বেলায় দিয়েছে, ৮:৪৫ আয়াতে, ৬২:১০ আয়াতে আর এখানে। মাআরিফের জবাব: জিকির সব ইবাদতের প্রাণ, আবার সবচেয়ে সহজ ইবাদতও। অজু লাগে না, অবসর লাগে না, শুয়ে, বসে বা হাঁটতে হাঁটতেও করা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Whole Religion in a List",
          "bn": "এক তালিকায় পুরো দ্বীন"
        },
        "p": [
          {
            "en": "As-Sa'di steps back to look at the ten together. They range, he says, over beliefs, actions of the heart, actions of the limbs and words of the tongue; over benefit that reaches others and benefit that stays with oneself; over doing good and leaving evil. Whoever carries them out has carried out the whole religion, its outward and its inward, with islam, iman and ihsan.",
            "bn": "সাদী একটু পিছিয়ে দাঁড়িয়ে দশটিকে একসঙ্গে দেখেন। তাঁর ভাষায়, এগুলোর মধ্যে আছে আকীদা, অন্তরের আমল, অঙ্গপ্রত্যঙ্গের আমল আর জিহ্বার কথা। আছে এমন উপকার যা অন্যের কাছে পৌঁছায়, আবার এমন উপকার যা নিজের মধ্যেই থাকে। আছে ভালো কাজ করা আর মন্দ কাজ ছেড়ে দেওয়া। যে এগুলো পালন করে, সে পুরো দ্বীনই পালন করল, তার বাইরের দিক ও ভেতরের দিক, ইসলাম, ঈমান আর ইহসান সহ।"
          },
          {
            "en": "'Ata' ibn Abi Rabah, quoted by al-Baghawi, gives every pair a test within reach. Entrusting one's affair to Allah places a person among the Muslims; affirming Allah as Lord and Muhammad ﷺ as Messenger, the heart not contradicting the tongue, among the believers; obeying Allah in the obligations and the Messenger in the Sunnah, among the obedient. Praying unaware of who stands at one's right and left marks the humble; a dirham each week, the givers; the thirteenth to the fifteenth of each month, the fasting; the five prayers with their rights, those who remember.",
            "bn": "বাগাভীর উদ্ধৃতিতে আতা ইবন আবী রাবাহ প্রতিটি জোড়ার জন্য নাগালের মধ্যে একটা মাপ ঠিক করে দেন। নিজের সব বিষয় আল্লাহর হাতে সঁপে দিলে মানুষ মুসলিমদের মধ্যে গণ্য। আল্লাহকে রব আর মুহাম্মাদ ﷺ-কে রসূল বলে স্বীকার করলে, আর অন্তর মুখের বিরোধিতা না করলে, সে মুমিনদের মধ্যে। ফরজে আল্লাহর আর সুন্নাতে রসূলের আনুগত্য করলে অনুগতদের মধ্যে। নামাযে ডানে-বাঁয়ে কে আছে টের না পাওয়া বিনয়ীর চিহ্ন। সপ্তাহে এক দিরহাম দান করলে দানশীলদের মধ্যে, প্রতি মাসের তেরো থেকে পনেরো তারিখ রোযা রাখলে রোযাদারদের মধ্যে, আর হক আদায় করে পাঁচ ওয়াক্ত নামায পড়লে জিকিরকারীদের মধ্যে।"
          },
          {
            "en": "Then the promise: forgiveness and a great reward. At-Tabari, Ibn Kathir and the Muyassar name the reward as Paradise and the forgiveness as forgiveness of sins; as-Sa'di grounds it in 11:114, good deeds remove bad deeds. The verse began as an answer to a question about being named, and it answers by naming, pair by pair, with one promise for both. The women who asked whether their worship counted were told from the minbar, before all the people, that it does.",
            "bn": "তারপর প্রতিশ্রুতি: ক্ষমা ও মহাপ্রতিদান। তাবারী, ইবন কাসীর আর মুয়াসসার বলেন, প্রতিদান মানে জান্নাত, আর ক্ষমা মানে গুনাহের মাগফিরাত। সাদী ক্ষমার ভিত্তি দেখান ১১:১১৪ আয়াতের কথায়: নেক কাজ মন্দ কাজকে মুছে দেয়। আয়াতটির শুরু নাম না আসা নিয়ে এক প্রশ্নের জবাব হিসেবে, আর জবাবটা এল নাম ধরে ধরে, জোড়ায় জোড়ায়, দুজনের জন্য একই প্রতিশ্রুতি দিয়ে। যে নারীরা জানতে চেয়েছিলেন তাঁদের ইবাদত গণ্য হয় কি না, মিম্বার থেকে সব মানুষের সামনে তাঁদের জানিয়ে দেওয়া হলো: হ্যাঁ, গণ্য হয়।"
          }
        ]
      }
    ]
  },
  "33:37": {
    "sections": [
      {
        "h": {
          "en": "After a Decided Matter",
          "bn": "ফয়সালার পরের আয়াত"
        },
        "p": [
          {
            "en": "Neighbouring verses frame it. Just before it, 33:36 says that when Allah and His Messenger have decided a matter, no believing man or woman keeps a choice in it. Just after it, 33:38 says there is no blame on the Prophet ﷺ in what Allah has ordained for him, and 33:40 that Muhammad is not the father of any of your men. Between them comes wa-idh taqulu, and when you were saying: a call to remember a conversation the Prophet ﷺ himself once had.",
            "bn": "আশপাশের আয়াতগুলো একে ঘিরে রেখেছে। ঠিক আগে ৩৩:৩৬ বলে, আল্লাহ ও তাঁর রসূল কোনো বিষয়ে ফয়সালা দিলে কোনো মু'মিন পুরুষ বা নারীর আর নিজের পছন্দ খাটানোর সুযোগ থাকে না। ঠিক পরে ৩৩:৩৮ বলে, আল্লাহ নবী ﷺ-এর জন্য যা নির্ধারণ করেছেন তাতে তাঁর কোনো দোষ নেই। আর ৩৩:৪০ বলে, মুহাম্মাদ তোমাদের কোনো পুরুষের পিতা নন। এর মাঝখানে আসে ওয়া ইয তাকূলু: আর যখন তুমি বলছিলে। নবী ﷺ নিজে একসময় যে কথোপকথনে ছিলেন, সেটা মনে করিয়ে দেওয়া হচ্ছে।"
          },
          {
            "en": "At-Tabari reads the opening as remember, O Muhammad, and calls the whole address an 'itab from Allah to His Prophet, a reproach; Ma'arif al-Qur'an, writing in English, calls it an endearing reprimand. The commentators agree on whom it concerns. Al-Bukhari records in his Sahih (4787) from Anas ibn Malik that the words and you were concealing within yourself what Allah is to disclose came down concerning Zaynab bint Jahsh and Zayd ibn Harithah, may Allah be pleased with them both.",
            "bn": "তাবারী শুরুর অংশটা পড়েন এভাবে: হে মুহাম্মাদ, স্মরণ কর। পুরো সম্বোধনকে তিনি বলেন আল্লাহর পক্ষ থেকে তাঁর নবীর প্রতি 'ইতাব, অর্থাৎ অনুযোগ। মাআরিফুল কুরআনের ইংরেজি পাঠ একে বলে স্নেহমাখা তিরস্কার। আয়াতটি কাদের নিয়ে, তাতে তাফসীরকারেরা একমত। বুখারী তাঁর সহীহ গ্রন্থে (৪৭৮৭) আনাস ইবন মালিক (রাঃ) থেকে সংকলন করেছেন: আর তুমি নিজের মনে লুকিয়ে রাখছিলে যা আল্লাহ প্রকাশ করবেন, এই অংশটি নাযিল হয়েছে যায়নাব বিনতে জাহশ (রাঃ) ও যায়েদ ইবন হারিসা (রাঃ)-এর ব্যাপারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Twice Favoured, Then Named",
          "bn": "দুই অনুগ্রহ, তারপর নাম"
        },
        "p": [
          {
            "en": "The man addressed is described before he is named: alladhi an'ama llahu 'alayhi wa-an'amta 'alayhi, him on whom Allah bestowed favour and on whom you bestowed favour. Ibn Kathir, al-Baghawi and the Muyassar take Allah's favour as Islam, at-Tabari as guidance, and al-Qurtubi as Islam and, elsewhere, as faith. All of them take the Prophet's favour ﷺ as freeing him from slavery. Ibn Kathir calls Zayd a leader of high rank, so beloved to the Prophet ﷺ that he was called al-hibb, the beloved.",
            "bn": "আয়াতে মানুষটির নাম আসার আগে আসে তাঁর পরিচয়: আল্লাযী আন'আমাল্লাহু 'আলাইহি ওয়া আন'আমতা 'আলাইহি, যাঁকে আল্লাহ অনুগ্রহ করেছেন আর তুমিও অনুগ্রহ করেছ। ইবন কাসীর, বাগাভী ও মুয়াসসারের মতে আল্লাহর অনুগ্রহ হলো ইসলাম। তাবারীর মতে হিদায়াত। কুরতুবী এক জায়গায় একে ইসলাম, আরেক জায়গায় ঈমান বলেছেন। নবী ﷺ-এর অনুগ্রহ কী, তাতে সবাই একমত: তাঁকে গোলামি থেকে মুক্ত করা। ইবন কাসীর যায়েদ (রাঃ)-কে বলেন উঁচু মর্যাদার নেতা। নবী ﷺ তাঁকে এত ভালোবাসতেন যে তাঁকে ডাকা হতো আল-হিব্ব, অর্থাৎ প্রিয়জন।"
          },
          {
            "en": "Later in the verse the name itself arrives: falamma qada Zaydun, so when Zayd had ended. As-Sa'di draws two praises from this. Allah named him in the Qur'an, and named no other Companion; and His saying that He favoured him is a testimony that Zayd was a Muslim and a believer, outwardly and inwardly. Al-Qurtubi, citing as-Suhayli, sees a recompense here. When the name Zayd ibn Muhammad was taken from him, Allah gave him a name recited in the prayer niches for ever, an honour al-Qurtubi says no believer's name shares except a prophet's.",
            "bn": "আয়াতের পরের দিকে নামটাই চলে আসে: ফালাম্মা কাদা যায়দুন, অতঃপর যায়েদ যখন সম্পর্ক শেষ করল। সা'দী এখান থেকে দুটি প্রশংসা বের করেন। আল্লাহ কুরআনে তাঁর নাম নিয়েছেন, আর কোনো সাহাবীর নাম এভাবে নেননি। আর আল্লাহ যে বলেছেন তিনি তাঁকে অনুগ্রহ করেছেন, এটাই সাক্ষ্য যে যায়েদ (রাঃ) ভেতরে-বাইরে মুসলিম ও মু'মিন ছিলেন। কুরতুবী সুহাইলীর বরাতে এতে এক ক্ষতিপূরণ দেখেন। যায়েদ ইবন মুহাম্মাদ নামটি যখন তাঁর কাছ থেকে নিয়ে নেওয়া হলো, আল্লাহ তাঁকে দিলেন এমন নাম, যা মিহরাবে মিহরাবে চিরকাল তিলাওয়াত হবে। কুরতুবী বলেন, নবী ছাড়া আর কোনো মু'মিনের নাম এ মর্যাদা পায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Counsel From a True Friend",
          "bn": "সত্যিকারের বন্ধুর পরামর্শ"
        },
        "p": [
          {
            "en": "Ibn Kathir says the Prophet ﷺ had married Zayd to Zaynab bint Jahsh, the daughter of his paternal aunt, and that she stayed with him about a year or a little more before difficulty arose between them. Zayd came to complain, and the Prophet ﷺ kept telling him: amsik 'alayka zawjaka wa-ttaqi llah, keep your wife and fear Allah. Ma'arif al-Qur'an puts the cause gently: their temperaments did not settle together. Both are honoured figures, and the verse does not linger over the complaint.",
            "bn": "ইবন কাসীর বলেন, নবী ﷺ তাঁর ফুফাতো বোন যায়নাব বিনতে জাহশ (রাঃ)-কে যায়েদ (রাঃ)-এর সঙ্গে বিয়ে দিয়েছিলেন। প্রায় এক বছর বা তার কিছু বেশি তিনি তাঁর ঘরে ছিলেন, তারপর দুজনের মধ্যে টানাপোড়েন শুরু হয়। যায়েদ (রাঃ) অভিযোগ নিয়ে এলেন, আর নবী ﷺ বারবার তাঁকে বলতে থাকলেন: আমসিক 'আলাইকা যাওজাকা ওয়াত্তাকিল্লাহ, তোমার স্ত্রীকে রেখে দাও আর আল্লাহকে ভয় কর। মাআরিফুল কুরআন কারণটা বলে নরম ভাষায়: দুজনের মেজাজ মেলেনি। স্বামী-স্ত্রী দুজনই সম্মানিত মানুষ, আর আয়াত অভিযোগের খুঁটিনাটিতে থামে না।"
          },
          {
            "en": "What did fear Allah mean? At-Tabari: fear Allah in what you owe your wife. Al-Qurtubi gives fear Allah in divorcing her, a counsel of what is better rather than a prohibition, and also fear Allah and do not blame her; al-Baghawi calls the words an enjoining of good. As-Sa'di draws lessons. Whoever is consulted holds a trust and must advise what is best for the person asking, even against an interest of his own. And when someone asks about leaving his wife, the better counsel is to keep her while things can still be mended.",
            "bn": "আল্লাহকে ভয় কর, এখানে এর মানে কী? তাবারী বলেন: স্ত্রীর যে হক তোমার উপর আছে, তাতে আল্লাহকে ভয় কর। কুরতুবী এক অর্থ দেন: তালাকের ব্যাপারে আল্লাহকে ভয় কর। এটা নিষেধ নয়, উত্তম কী তার পরামর্শ। আরেক অর্থ: আল্লাহকে ভয় কর, তার দোষ গেয়ো না। বাগাভী কথাটাকে বলেন সৎকাজের আদেশ। সা'দী এখান থেকে শিক্ষা বের করেন। যার কাছে পরামর্শ চাওয়া হয়, সে আমানতদার। নিজের কোনো স্বার্থ থাকলেও তাকে সেই পরামর্শই দিতে হবে যা প্রশ্নকারীর জন্য সবচেয়ে ভালো। আর কেউ স্ত্রীকে ছাড়ার ব্যাপারে জানতে চাইলে, সংসার জোড়া লাগার আশা যতক্ষণ আছে, রেখে দেওয়ার পরামর্শই উত্তম।"
          }
        ]
      },
      {
        "h": {
          "en": "Hidden, Then Disclosed",
          "bn": "যা লুকানো, যা প্রকাশিত"
        },
        "p": [
          {
            "en": "Wa-tukhfi fi nafsika ma llahu mubdihi: and you were concealing within yourself what Allah is to disclose. What was it? At-Tabari, Ibn Kathir, al-Baghawi and al-Qurtubi all carry an answer from 'Ali ibn al-Husayn, known as Zayn al-'Abidin. In Ibn Kathir's version, with a chain through Ibn Abi Hatim, 'Ali asked what al-Hasan said about the clause, heard it, and replied: no; Allah had informed His Prophet that she would be one of his wives before he married her. Ibn Kathir adds that as-Suddi said much the same.",
            "bn": "ওয়া তুখফী ফী নাফসিকা মাল্লাহু মুবদীহি: আর তুমি নিজের মনে লুকিয়ে রাখছিলে যা আল্লাহ প্রকাশ করবেন। সেটা কী ছিল? তাবারী, ইবন কাসীর, বাগাভী ও কুরতুবী চারজনই এর এক উত্তর এনেছেন আলী ইবন হুসাইন থেকে, যিনি যাইনুল আবিদীন নামে পরিচিত। ইবন কাসীর ইবন আবী হাতিমের সনদে বর্ণনা করেন, আলী জানতে চাইলেন হাসান এ অংশের কী ব্যাখ্যা দেন। শুনে তিনি বললেন: না। বরং বিয়ের আগেই আল্লাহ তাঁর নবীকে জানিয়ে দিয়েছিলেন যে যায়নাব (রাঃ) তাঁর স্ত্রীদের একজন হবেন। ইবন কাসীর যোগ করেন, সুদ্দীও প্রায় একই কথা বলেছেন।"
          },
          {
            "en": "Al-Qurtubi gives the fuller form. Allah had revealed that Zayd would divorce Zaynab and that He would marry her to His Prophet ﷺ. When Zayd complained, the Prophet ﷺ advised him by way of courtesy and counsel, not wishing to tell him to divorce when he knew he would marry her himself. Al-Qurtubi reports that his scholars call this the best said on the verse, held by the careful commentators, naming az-Zuhri, Bakr ibn al-'Ala' al-Qushayri and Abu Bakr ibn al-'Arabi, and quotes al-Hakim at-Tirmidhi calling 'Ali's answer a jewel from the treasury of knowledge.",
            "bn": "কুরতুবী এর পূর্ণাঙ্গ রূপ দেন। আল্লাহ ওহী দিয়ে জানিয়েছিলেন, যায়েদ যায়নাবকে তালাক দেবেন, আর আল্লাহ তাঁকে নবী ﷺ-এর সঙ্গে বিয়ে দেবেন। যায়েদ (রাঃ) যখন অভিযোগ করলেন, নবী ﷺ আদব ও উপদেশের ভঙ্গিতে তাঁকে পরামর্শ দিলেন। নিজে বিয়ে করবেন জেনেও তাঁকে তালাকের কথা বলতে চাননি। কুরতুবী জানান, তাঁর আলেমগণ একে এ আয়াতের সবচেয়ে সুন্দর ব্যাখ্যা বলেন। গভীর পর্যবেক্ষণের তাফসীরকারেরা এ মতেই আছেন, যেমন যুহরী, বাকর ইবনুল আলা আল-কুশাইরী ও আবু বকর ইবনুল আরাবী। হাকীম তিরমিযী আলীর এ জবাবকে বলেছেন জ্ঞানের ভাণ্ডার থেকে আনা এক রত্ন।"
          },
          {
            "en": "Al-Baghawi argues from the wording. Allah said He would disclose what was hidden, and what He disclosed was the marriage: zawwajnakaha, We married her to you. Had the hidden thing been something else, it too would have been disclosed, for Allah does not say He will bring a thing out and then leave it hidden. So the reproach, he concludes, was for concealing what Allah had told him, out of shyness at telling Zayd that the wife still in his marriage would become his own. He calls this the more fitting view for prophets, and Ma'arif al-Qur'an makes the same argument.",
            "bn": "বাগাভী যুক্তি দেন আয়াতের শব্দ থেকে। আল্লাহ বলেছেন, লুকানো জিনিস তিনি প্রকাশ করবেন। আর তিনি প্রকাশ করেছেন বিয়েটাই: যাওয়াজনাকাহা, আমি তাকে তোমার সঙ্গে বিয়ে দিলাম। লুকানো জিনিসটা অন্য কিছু হলে সেটাও প্রকাশ পেত। কারণ আল্লাহ কোনো কিছু প্রকাশ করবেন বলে তা লুকিয়ে রাখবেন, এমন হতে পারে না। তাই বাগাভীর সিদ্ধান্ত, অনুযোগ ছিল আল্লাহর জানানো কথাটা লুকানোর জন্য। আর তা লুকানো হয়েছিল লজ্জা থেকে: যে স্ত্রী এখনো যায়েদের বিয়েতে আছেন, তিনি পরে নবীর স্ত্রী হবেন, এ কথা যায়েদকে বলতে সংকোচ। বাগাভী বলেন, নবীদের মর্যাদার সঙ্গে এ মতই বেশি মানানসই। মাআরিফুল কুরআনও একই যুক্তি দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Reports Left Unrepeated",
          "bn": "যে বর্ণনা আর বলা হয়নি"
        },
        "p": [
          {
            "en": "A second reading exists, and al-Qurtubi names its holders: Qatada, Ibn Zayd and a group of commentators, at-Tabari among them, who took the hidden thing to be the Prophet's wish ﷺ that Zayd would part from her so that he might marry her. Qatada's words in at-Tabari are that he hid his wish that Zayd had divorced her. As-Sa'di takes it, more simply, as the thought that if Zayd divorced her he would marry her.",
            "bn": "দ্বিতীয় একটি ব্যাখ্যাও আছে, আর কুরতুবী তার ধারকদের নাম বলেন: কাতাদা, ইবন যায়দ এবং তাফসীরকারদের একটি দল, তাবারীও তাঁদের একজন। তাঁদের মতে লুকানো জিনিসটা ছিল নবী ﷺ-এর এই ইচ্ছা যে যায়েদ তাঁকে ছেড়ে দিন, যাতে তিনি তাঁকে বিয়ে করতে পারেন। তাবারীতে কাতাদার ভাষা: তিনি মনে লুকিয়ে রেখেছিলেন, যায়েদ তালাক দিলে ভালো হতো। সা'দী আরও সরলভাবে বলেন: মনে এই ভাবনা ছিল যে যায়েদ তালাক দিলে তিনি তাঁকে বিয়ে করবেন।"
          },
          {
            "en": "Those who give this reading do not treat it as a fault. As-Sa'di says love in the heart, joined to nothing forbidden, carries no sin, even with the hope that a husband might divorce, so long as no step is taken to part the couple. Al-Baghawi says it does not impugn the prophets, for no servant is blamed for what enters the heart without intent of wrong. And al-Qurtubi relays from an-Nahhas that some scholars said it was no sin at all: he was not told to repent or seek forgiveness.",
            "bn": "যাঁরা এ ব্যাখ্যা দেন, তাঁরাও একে দোষ গণ্য করেন না। সা'দী বলেন, মনের ভালোবাসার সঙ্গে হারাম কিছু যুক্ত না হলে তাতে গুনাহ নেই। স্বামী তালাক দিক, এমন আশা থাকলেও না, যদি দম্পতিকে আলাদা করার কোনো পদক্ষেপ না নেওয়া হয়। বাগাভী বলেন, এ ব্যাখ্যাও নবীদের মর্যাদায় দাগ ফেলে না। খারাপ উদ্দেশ্য ছাড়া মনে যা আসে, তার জন্য কোনো বান্দাকে দোষ দেওয়া হয় না। আর কুরতুবী নাহহাসের বরাতে জানান, কিছু আলেম বলেছেন এটা আদৌ গুনাহ ছিল না। তাঁকে তওবা বা ইস্তিগফারের আদেশ দেওয়া হয়নি।"
          },
          {
            "en": "Behind the second reading lie narratives of how such a feeling arose, and here the commentators part sharply. At-Tabari and al-Baghawi carry such accounts, at-Tabari prefacing one with fima dhukira, as was mentioned. Ibn Kathir writes that Ibn Jarir and Ibn Abi Hatim cite reports here from some of the early generations which he passes over because they are not sound, and that a narration in Ahmad from Anas has an oddity, so he leaves out its wording. Al-Qurtubi says the claim that the Prophet ﷺ was enamoured of her comes only from one ignorant of his protection or careless of his honour. This article does not repeat those reports.",
            "bn": "দ্বিতীয় ব্যাখ্যার পেছনে আছে কিছু কাহিনি, এমন অনুভূতি কীভাবে জন্মাল তা নিয়ে। এখানে তাফসীরকারেরা স্পষ্টভাবে আলাদা পথ নেন। তাবারী ও বাগাভী এমন বর্ণনা এনেছেন। তাবারী একটির শুরুতে বলেন ফীমা যুকিরা, অর্থাৎ যেমনটা বলা হয়ে থাকে। ইবন কাসীর লেখেন, ইবন জারীর ও ইবন আবী হাতিম এখানে পূর্বসূরিদের কারও কারও কিছু বর্ণনা এনেছেন। সেগুলো সহীহ নয় বলে তিনি এড়িয়ে যান। আনাস থেকে আহমাদের একটি বর্ণনায় অস্বাভাবিকতা আছে বলে তার ভাষ্যও তিনি বাদ দেন। কুরতুবী বলেন, নবী ﷺ তাঁর প্রতি অনুরক্ত হয়ে পড়েছিলেন, এমন দাবি আসে কেবল তাঁর নিষ্পাপতা সম্পর্কে অজ্ঞ কিংবা তাঁর সম্মানকে হালকা করে দেখা লোকের কাছ থেকে। এ প্রবন্ধ সেসব বর্ণনা আর উল্লেখ করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Fearing What People Would Say",
          "bn": "লোকে কী বলবে, সেই ভয়"
        },
        "p": [
          {
            "en": "Wa-takhsha n-nas: and you were fearing the people. Fearing what? At-Tabari: that people would say he told a man to divorce his wife and then married her once he had. The Muyassar names the speakers as the hypocrites, with their line: Muhammad has married the divorced wife of his adopted son. Al-Qurtubi, on the reading his scholars prefer, calls it the hypocrites' rumour-mongering. Ibn Abbas, in al-Baghawi and al-Qurtubi, softens the verb further: you felt shy before them.",
            "bn": "ওয়া তাখশান নাস: আর তুমি মানুষকে ভয় করছিলে। কিসের ভয়? তাবারী বলেন: লোকে বলবে, তিনি এক লোককে স্ত্রী তালাক দিতে বললেন, তারপর তালাক হতেই নিজে তাকে বিয়ে করলেন। মুয়াসসার বক্তাদের চিনিয়ে দেয়: তারা মুনাফিক, আর তাদের কথাটা হলো, মুহাম্মাদ তাঁর পালকপুত্রের তালাকপ্রাপ্তা স্ত্রীকে বিয়ে করেছেন। কুরতুবী, তাঁর আলেমগণ যে ব্যাখ্যা পছন্দ করেন সে অনুযায়ী, একে বলেন মুনাফিকদের গুজব রটানো। বাগাভী ও কুরতুবীতে ইবন আব্বাস (রাঃ) ক্রিয়াটিকে আরও নরম করে পড়েন: তুমি তাদের সামনে সংকোচ বোধ করছিলে।"
          },
          {
            "en": "Then: wa-llahu ahaqqu an takhshah, and Allah has more right that you fear Him. Al-Baghawi guards against a wrong inference: it does not mean the Prophet ﷺ had not feared Allah before. He recalls the Prophet's words, I am the most God-fearing of you and the most mindful of Him, which al-Bukhari records within a longer hadith (5063) on another matter, not tied to this verse. The next verses, 33:38 and 33:39, describe the prophets as those who convey Allah's messages and fear none but Him.",
            "bn": "তারপর: ওয়াল্লাহু আহাক্কু আন তাখশাহ, অথচ আল্লাহই বেশি হকদার যে তুমি তাঁকে ভয় করবে। বাগাভী এখানে ভুল সিদ্ধান্ত থেকে পাঠককে সাবধান করেন। এর মানে এই নয় যে নবী ﷺ আগে আল্লাহকে ভয় করতেন না। তিনি নবী ﷺ-এর নিজের কথা মনে করিয়ে দেন: আমি তোমাদের মধ্যে আল্লাহকে সবচেয়ে বেশি ভয় করি, আর সবচেয়ে বেশি তাকওয়া রাখি। বুখারী এ কথা এক দীর্ঘ হাদীসের ভেতরে (৫০৬৩) সংকলন করেছেন, অন্য এক প্রসঙ্গে, এ আয়াতের সঙ্গে যুক্ত করে নয়। পরের আয়াত ৩৩:৩৮ ও ৩৩:৩৯ নবীদের বর্ণনা দেয় এভাবে: তাঁরা আল্লাহর বাণী পৌঁছে দেন আর আল্লাহ ছাড়া কাউকে ভয় করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Even This Withheld",
          "bn": "এ আয়াতও গোপন রাখা হয়নি"
        },
        "p": [
          {
            "en": "The verse speaks to the Prophet ﷺ about himself, and he recited it. Al-Bukhari records in his Sahih (7420) from Anas: Zayd ibn Harithah came complaining, and the Prophet ﷺ kept saying, Fear Allah, and keep your wife. 'A'ishah said: Were the Messenger of Allah ﷺ concealing anything, he would have concealed this. Zaynab used to boast over the wives of the Prophet ﷺ, saying: Your families married you off, and Allah the Exalted married me from above seven heavens. And from Thabit: and you conceal within yourself what Allah is to disclose, and you fear the people, came down concerning Zaynab and Zayd ibn Harithah.",
            "bn": "আয়াতটি নবী ﷺ-কে তাঁর নিজের ব্যাপারেই বলছে, আর তিনি তা সবার সামনে তিলাওয়াত করেছেন। বুখারী তাঁর সহীহ গ্রন্থে (৭৪২০) আনাস (রাঃ) থেকে সংকলন করেছেন: যায়েদ ইবন হারিসা অভিযোগ নিয়ে এলেন। নবী ﷺ বারবার বলতে লাগলেন, আল্লাহকে ভয় কর, আর তোমার স্ত্রীকে রেখে দাও। আয়িশা (রাঃ) বলেন: আল্লাহর রসূল ﷺ যদি কিছু গোপন করতেন, তবে এটাই গোপন করতেন। যায়নাব নবী ﷺ-এর অন্য স্ত্রীদের সামনে গর্ব করে বলতেন: তোমাদের বিয়ে দিয়েছে তোমাদের পরিবার, আর আমাকে বিয়ে দিয়েছেন মহান আল্লাহ, সাতটি আসমানের উপর থেকে। আর সাবিত থেকে বর্ণিত: আর তুমি নিজের মনে লুকিয়ে রাখছিলে যা আল্লাহ প্রকাশ করবেন, আর তুমি মানুষকে ভয় করছিলে, এ অংশ নাযিল হয়েছে যায়নাব ও যায়েদ ইবন হারিসার ব্যাপারে।"
          },
          {
            "en": "The tafsirs feel the weight of that sentence. At-Tabari has Qatada report al-Hasan: no verse was sent down on him harder for him than this one. Al-Baghawi records the same from 'Umar, Ibn Mas'ud and 'A'ishah. As-Sa'di draws the conclusion. The Messenger ﷺ conveyed the message in full and left nothing revealed to him untold, even this matter in which he is reproached. That, as-Sa'di says, shows he is Allah's Messenger, who says only what is revealed to him and does not seek to exalt himself.",
            "bn": "তাফসীরগুলোতে সেই কথাটির ভার স্পষ্ট টের পাওয়া যায়। তাবারীতে কাতাদা হাসানের কথা বর্ণনা করেন: তাঁর উপর এর চেয়ে কঠিন কোনো আয়াত নাযিল হয়নি। বাগাভী একই কথা আনেন উমার, ইবন মাসউদ ও আয়িশা (রাঃ) থেকে। সা'দী এখান থেকে সিদ্ধান্ত টানেন। রসূল ﷺ বার্তা পুরোপুরি পৌঁছে দিয়েছেন। তাঁর কাছে যা ওহী এসেছে, তার কিছুই বাদ রাখেননি, এমনকি যে বিষয়ে তাঁকে অনুযোগ করা হয়েছে সেটাও না। সা'দী বলেন, এটাই প্রমাণ যে তিনি আল্লাহর রসূল। তিনি কেবল ওহীর কথাই বলেন, আর নিজের বড়ত্ব জাহির করতে চান না।"
          }
        ]
      },
      {
        "h": {
          "en": "Married From Above the Heavens",
          "bn": "সাত আসমানের উপর থেকে বিয়ে"
        },
        "p": [
          {
            "en": "Falamma qada Zaydun minha wataran zawwajnakaha: so when Zayd had ended his need of her, We married her to you. At-Tabari glosses watar as need, ended here by divorce and her separation from him. Ibn Kathir says Allah Himself gave her in marriage, revealing that the Prophet ﷺ should go in to her without guardian, dower, contract or human witnesses; al-Qurtubi calls this his privilege alone, by the consensus of the Muslims. Ma'arif al-Qur'an notes a second reading: that Allah commanded the marriage, to be made on the usual terms.",
            "bn": "ফালাম্মা কাদা যায়দুন মিনহা ওয়াতারান যাওয়াজনাকাহা: অতঃপর যায়েদ যখন তার প্রয়োজন শেষ করল, আমি তাকে তোমার সঙ্গে বিয়ে দিলাম। তাবারী ওয়াতারের অর্থ করেন প্রয়োজন। এখানে তা শেষ হয়েছে তালাক আর বিচ্ছেদের মাধ্যমে। ইবন কাসীর বলেন, আল্লাহ নিজেই তাঁকে বিয়ে দিয়েছেন। তিনি ওহী পাঠালেন, নবী ﷺ অভিভাবক, মোহর, আকদ বা মানুষ সাক্ষী ছাড়াই তাঁর কাছে যাবেন। কুরতুবী বলেন, মুসলমানদের ঐকমত্যে এ বৈশিষ্ট্য কেবল তাঁরই। মাআরিফুল কুরআন আরেকটি সম্ভাব্য অর্থও উল্লেখ করে: আল্লাহ বিয়ের আদেশ দিয়েছেন, আর তা হয়েছে প্রচলিত শর্ত মেনে।"
          },
          {
            "en": "Al-Qurtubi gives, in Muslim's wording from Anas, how the proposal reached her. When her waiting period ended, the Prophet ﷺ sent Zayd himself to mention him to her. Zayd found her kneading dough, and reverence filled him so that he could not look at her; he turned his back to give the message. She said she would do nothing until she had consulted her Lord, rose to her place of prayer, and the Qur'an came down. Al-Qurtubi's scholars read the errand as a trial that showed Zayd's patience and obedience.",
            "bn": "প্রস্তাব কীভাবে তাঁর কাছে পৌঁছাল, কুরতুবী তা আনেন আনাস (রাঃ) থেকে মুসলিমের ভাষায়। ইদ্দত শেষ হলে নবী ﷺ যায়েদকেই পাঠালেন তাঁর কাছে নিজের কথা তুলতে। যায়েদ (রাঃ) গিয়ে দেখলেন, তিনি আটা খামির করছেন। মনে এমন সম্ভ্রম জাগল যে তিনি তাঁর দিকে তাকাতেই পারলেন না। পিঠ ফিরিয়ে দাঁড়িয়ে বার্তাটা দিলেন। যায়নাব (রাঃ) বললেন, রবের কাছে পরামর্শ না চেয়ে তিনি কিছুই করবেন না। তারপর নামাযের জায়গায় গিয়ে দাঁড়ালেন, আর কুরআন নাযিল হলো। কুরতুবীর আলেমগণ এ দায়িত্বকে যায়েদের পরীক্ষা হিসেবে দেখেন, যাতে তাঁর ধৈর্য ও আনুগত্য প্রকাশ পায়।"
          },
          {
            "en": "The verse names its own purpose: li-kay la yakuna 'ala l-mu'minina harajun fi azwaji ad'iya'ihim, so that there be no difficulty for the believers concerning the wives of their adopted sons. The adoptive name had already been ended in 33:4 and 33:5. As-Sa'di says Allah willed the law to come from His Messenger in word and in deed, since a settled custom hardly ends without a great event, and teaching by deed is more eloquent than teaching by word.",
            "bn": "আয়াত নিজেই তার উদ্দেশ্য জানিয়ে দেয়: লিকাই লা ইয়াকূনা 'আলাল মু'মিনীনা হারাজুন ফী আযওয়াজি আদ'ইয়াইহিম, যাতে পালকপুত্রদের স্ত্রীদের ব্যাপারে মু'মিনদের কোনো সংকোচ না থাকে। পালকপুত্রকে নিজের নামে ডাকার প্রথা আগেই ৩৩:৪ ও ৩৩:৫ আয়াতে শেষ হয়ে গিয়েছিল। সা'দী বলেন, আল্লাহ চেয়েছিলেন বিধানটা আসুক তাঁর রসূলের মুখের কথা আর কাজ, দুটো থেকেই। কারণ বহুদিনের প্রথা বড় কোনো ঘটনা ছাড়া সহজে যায় না। আর কাজ দিয়ে শেখানো কথার চেয়ে বেশি গভীরে পৌঁছায়।"
          },
          {
            "en": "Wa-kana amru llahi maf'ula: and the command of Allah is ever done. At-Tabari says Allah's decree that His Messenger ﷺ would marry Zaynab was bound to come to pass. The verse tells of one household and one decree. It licenses nothing against Zayd or Zaynab, both honoured in it, permits no light talk about the Prophet ﷺ or his family, and settles no one's present marriage; those questions belong to a scholar.",
            "bn": "ওয়া কানা আমরুল্লাহি মাফ'উলা: আর আল্লাহর আদেশ কার্যকর হবেই। তাবারী বলেন, তাঁর রসূল ﷺ যায়নাবকে বিয়ে করবেন, আল্লাহর এ ফয়সালা ঘটারই ছিল। আয়াতটি একটি পরিবার আর একটি ফয়সালার কথা বলে। যায়েদ (রাঃ) বা যায়নাব (রাঃ)-এর বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না, দুজনকেই এখানে সম্মানিত করা হয়েছে। নবী ﷺ বা তাঁর পরিবার নিয়ে হালকা কথা বলারও অনুমতি দেয় না। আজকের কারও দাম্পত্যের ফয়সালাও এ আয়াত করে দেয় না। সে প্রশ্ন আলেমের কাছে নিয়ে যাওয়ার।"
          }
        ]
      }
    ]
  },
  "33:38": {
    "sections": [
      {
        "h": {
          "en": "The Same Word, Lifted Twice",
          "bn": "একই শব্দ, দুবার তুলে নেওয়া"
        },
        "p": [
          {
            "en": "Ma kana 'ala n-nabiyyi min haraj: there is no blame on the Prophet. The verse follows 33:37 directly. That verse told how Zayd ended his need of his wife and how Allah married her to the Prophet ﷺ, and it named its purpose: so that there be no haraj on the believers concerning the wives of their adopted sons. Now the same word, haraj, is lifted from the Prophet ﷺ himself. What 33:37 removed for the believers at large, 33:38 removes for him, so the passage closes the question from both sides.",
            "bn": "মা কানা 'আলান নাবিয়্যি মিন হারাজ: নবীর উপর কোনো দোষ নেই। আয়াতটি এসেছে ঠিক ৩৩:৩৭-এর পরে। সেখানে বলা হয়েছিল, যায়েদ (রাঃ) কীভাবে স্ত্রীর সঙ্গে সম্পর্ক শেষ করলেন আর আল্লাহ কীভাবে যায়নাব (রাঃ)-কে নবী ﷺ-এর সঙ্গে বিয়ে দিলেন। উদ্দেশ্যটাও সেখানে বলা ছিল: পালকপুত্রদের স্ত্রীদের ব্যাপারে মু'মিনদের উপর যেন কোনো হারাজ না থাকে। এবার সেই হারাজ শব্দটিই তুলে নেওয়া হলো খোদ নবী ﷺ-এর উপর থেকে। ৩৩:৩৭ যা সাধারণ মু'মিনদের জন্য সরিয়েছে, ৩৩:৩৮ তা সরাল খোদ তাঁর জন্য। প্রশ্নটা তাই দুদিক থেকেই বন্ধ হয়ে গেল।"
          },
          {
            "en": "The two verses also end alike. 33:37 closes with wa-kana amru llahi maf'ula, and the command of Allah is ever done; 33:38 closes with wa-kana amru llahi qadaran maqdura, and the command of Allah is ever a decree decreed. Between its opening and that close stand three clauses: a blame denied, a precedent named, a decree affirmed. After it, 33:39 describes the prophets who went before, and 33:40 says Muhammad is the father of none of your men.",
            "bn": "দুটি আয়াতের শেষটাও এক রকম। ৩৩:৩৭ শেষ হয় ওয়া কানা আমরুল্লাহি মাফ'উলা দিয়ে: আল্লাহর আদেশ কার্যকর হয়েই থাকে। আর ৩৩:৩৮ শেষ হয় ওয়া কানা আমরুল্লাহি কাদারাম মাকদূরা দিয়ে: আল্লাহর আদেশ নির্ধারিত এক ফয়সালা। আয়াতের ভেতরে তিনটি অংশ। প্রথমে দোষ অস্বীকার, তারপর পূর্ববর্তীদের দৃষ্টান্ত, শেষে ফয়সালার ঘোষণা। এর পরে ৩৩:৩৯ বর্ণনা করে আগের নবীদের কথা, আর ৩৩:৪০ বলে, মুহাম্মাদ তোমাদের কোনো পুরুষের পিতা নন।"
          }
        ]
      },
      {
        "h": {
          "en": "Haraj Read as Sin",
          "bn": "হারাজ মানে গুনাহ"
        },
        "p": [
          {
            "en": "What is the haraj that is denied? At-Tabari answers min ithm, of sin: there is no sin on the Prophet ﷺ in what Allah made lawful for him, namely marrying the wife of the man he had adopted, after that man had parted from her. As-Sa'di gives two words, ithm wa-dhanb, sin and wrongdoing. The Muyassar uses dhanb alone and frames the clause the same way: no wrongdoing on the Prophet Muhammad ﷺ in what Allah made lawful for him, the marriage of the wife of the one he had adopted, after her divorce.",
            "bn": "যে হারাজ অস্বীকার করা হলো, তা আসলে কী? তাবারীর উত্তর: মিন ইসম, অর্থাৎ গুনাহ। আল্লাহ নবী ﷺ-এর জন্য যা হালাল করেছেন, তাতে তাঁর কোনো গুনাহ নেই। সেই হালাল জিনিসটি হলো পালকপুত্রের কাছ থেকে আলাদা হয়ে যাওয়ার পর তাঁর সাবেক স্ত্রীকে বিয়ে করা। সা'দী দুটি শব্দ দেন: ইসম ও যানব, গুনাহ ও অপরাধ। মুয়াসসার শুধু যানব শব্দটি নেয়, আর কথাটা সাজায় একইভাবে। পালকপুত্রের তালাক দেওয়া স্ত্রীকে বিয়ে করা আল্লাহ নবী মুহাম্মাদ ﷺ-এর জন্য হালাল করেছেন, তাই এতে তাঁর কোনো অপরাধ নেই।"
          },
          {
            "en": "Three of the commentators fetched for this verse gloss haraj, and all three reach for a word of wrongdoing rather than of mere hardship. The verse is read as an acquittal, not a consolation: the question it settles is whether anything blameworthy attached to the marriage, and it says that nothing did. The Muyassar adds a phrase that leads into the rest of the verse, kama abahahu li-l-anbiya'i qablahu, just as He permitted it to the prophets before him.",
            "bn": "এ আয়াতের যে তাফসীরগুলো হাতে আছে, তার তিনটি হারাজ শব্দের ব্যাখ্যা দিয়েছে। তিনটিই বেছে নিয়েছে অপরাধ বোঝায় এমন শব্দ, নিছক কষ্ট বা অস্বস্তি বোঝায় এমন নয়। তাই আয়াতটি পড়া হয় সান্ত্বনা হিসেবে নয়, দায়মুক্তির ঘোষণা হিসেবে। প্রশ্ন ছিল, এই বিয়েতে দোষের কিছু ছিল কি না। আয়াত সোজাসুজি বলে দেয়, কিছুই ছিল না। মুয়াসসার এর সঙ্গে একটি কথা জোড়ে, যা আয়াতের পরের অংশের দিকে নিয়ে যায়: কামা আবাহাহু লিল আম্বিয়াই কাবলাহু, যেমন তিনি তাঁর আগের নবীদের জন্যও তা বৈধ করেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Permitted, and Also Commanded",
          "bn": "বৈধ, সঙ্গে আদেশও"
        },
        "p": [
          {
            "en": "Fima farada llahu lahu: in what Allah has ordained for him. Qatada, in at-Tabari, glosses it with a different verb: ahalla llahu lah, what Allah made lawful for him. Al-Baghawi gives the same gloss, and so does the Muyassar. On this reading the clause names a permission, and the verse says that acting on it carried no blame. Ibn Kathir widens the gloss by one phrase: what was permitted to him and what he was commanded to do. He names it as his marrying Zaynab, whom his adopted son Zayd ibn Harithah had divorced.",
            "bn": "ফীমা ফারাদাল্লাহু লাহু: আল্লাহ তাঁর জন্য যা নির্ধারণ করেছেন তাতে। তাবারীর বর্ণনায় কাতাদা এর ব্যাখ্যা দেন অন্য একটি ক্রিয়া দিয়ে: আহাল্লাল্লাহু লাহু, আল্লাহ তাঁর জন্য যা হালাল করেছেন। বাগাভী একই ব্যাখ্যা দেন, মুয়াসসারও তাই। এ পাঠে বাক্যাংশটি একটি অনুমতির কথা বলে, আর আয়াত জানায়, সেই অনুমতি কাজে লাগানোয় কোনো দোষ ছিল না। ইবন কাসীর ব্যাখ্যায় আরেকটু যোগ করেন: যা তাঁর জন্য বৈধ করা হয়েছে এবং যার আদেশ তাঁকে দেওয়া হয়েছে। সেটা কী, তাও তিনি বলে দেন: যায়নাব (রাঃ)-কে বিয়ে করা, যাঁকে নবী ﷺ-এর পালকপুত্র যায়েদ ইবন হারিসা (রাঃ) তালাক দিয়েছিলেন।"
          },
          {
            "en": "The difference is small but real. A permission leaves room to choose; a command does not, and on Ibn Kathir's wording the marriage was both. As-Sa'di reads the clause more widely again: what Allah decreed for him of wives. For him the verse is not about Zaynab alone. It answers whoever faulted the Messenger ﷺ for the number of his wives, and he calls that an attack made with what gives no ground for attack. So the commentators set the verse's reach differently: one marriage for at-Tabari, Ibn Kathir and the Muyassar, the marriages of the Prophet ﷺ as a whole for as-Sa'di.",
            "bn": "পার্থক্যটা ছোট, কিন্তু আছে। অনুমতি থাকলে বেছে নেওয়ার সুযোগ থাকে, আদেশ থাকলে থাকে না। ইবন কাসীরের ভাষায় এই বিয়ে ছিল দুটোই। সা'দী বাক্যাংশটিকে পড়েন আরও বিস্তৃত করে: স্ত্রী হিসেবে আল্লাহ তাঁর জন্য যাঁদের নির্ধারণ করেছেন। তাঁর মতে আয়াতটি শুধু যায়নাব (রাঃ)-কে নিয়ে নয়। রসূল ﷺ-এর স্ত্রীর সংখ্যা নিয়ে যারা খোঁটা দিত, আয়াত তাদের জবাব। সা'দী বলেন, তাদের আক্রমণ ছিল এমন বিষয়ে, যেখানে আক্রমণের কোনো সুযোগই নেই। আয়াতের পরিধি তাই তাফসীরকারেরা ভিন্নভাবে টানেন। তাবারী, ইবন কাসীর ও মুয়াসসারের কাছে এটি একটি বিয়ের কথা, সা'দীর কাছে নবী ﷺ-এর সব বিয়ের।"
          }
        ]
      },
      {
        "h": {
          "en": "A Defect Only Imagined",
          "bn": "ত্রুটি ছিল শুধু কল্পনায়"
        },
        "p": [
          {
            "en": "Who needed the answer? Ibn Kathir says the verse is a refutation of those of the hypocrites who imagined a defect in his marrying the wife of Zayd, his freed man and the son he had adopted. As-Sa'di frames it as the repelling of an attack. Ma'arif al-Qur'an calls the sentence on Allah's sunna a preface to the doubts that would follow this marriage, especially over why it drew so much concern when there were already other wives in the household. Each reads the verse as a reply to something said, not as a ruling given into silence.",
            "bn": "জবাবটা কাদের জন্য দরকার ছিল? ইবন কাসীর বলেন, আয়াতটি সেই মুনাফিকদের খণ্ডন, যারা কল্পনা করেছিল যে যায়েদ (রাঃ)-এর স্ত্রীকে বিয়ে করায় নবী ﷺ-এর কোনো ত্রুটি হয়েছে। যায়েদ (রাঃ) ছিলেন তাঁর আযাদ করা গোলাম, আর তাঁকেই তিনি পালকপুত্র করেছিলেন। সা'দী একে দেখেন একটি আক্রমণ ঠেকানো হিসেবে। মাআরিফুল কুরআনের মতে আয়াতের সুন্নাহ-বিষয়ক বাক্যটি সেই সব সংশয়ের জবাবের ভূমিকা, যা এই বিয়ের পর উঠবে। বিশেষ করে প্রশ্ন উঠবে, ঘরে আরও স্ত্রী থাকতে এই বিয়ে নিয়ে এত গুরুত্ব কেন। সবাই আয়াতটিকে পড়েন কোনো কথার জবাব হিসেবে, শূন্য থেকে আসা নতুন বিধান হিসেবে নয়।"
          },
          {
            "en": "Ibn Kathir's verb is tawahhama, to imagine: the defect existed only in the mind of whoever saw it. The verse describes what critics said in their own time and answers it there. It licenses nothing against any living person or community, and it is no warrant to call anyone today a hypocrite for asking a question. Nothing in it lowers Zayd or Zaynab. Nor does it give the reader a ruling on his or her own marriage, or on how many wives anyone may take; those are questions for the scholars of law.",
            "bn": "ইবন কাসীর যে ক্রিয়াটি ব্যবহার করেন, তা তাওয়াহহামা, অর্থাৎ কল্পনা করা। ত্রুটিটা ছিল শুধু যে দেখেছে তার মনের ভেতরে। আয়াত বর্ণনা করে সেই সময়ের সমালোচকেরা কী বলেছিল, আর জবাবও দেয় সেখানেই। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। প্রশ্ন করলেই আজ কাউকে মুনাফিক বলার সনদও এটি নয়। যায়েদ (রাঃ) বা যায়নাব (রাঃ), কারও মর্যাদা এতে এতটুকু কমে না। নিজের বিয়ে নিয়ে, বা কে কয়জন স্ত্রী রাখতে পারে তা নিয়ে, পাঠক এ আয়াত থেকে কোনো বিধান পান না। সেসব প্রশ্ন ফিকহবিদদের কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Earlier Messengers Not Held Sinful",
          "bn": "আগের রসূলেরাও দায়মুক্ত"
        },
        "p": [
          {
            "en": "Sunnata llahi fi lladhina khalaw min qabl: the way of Allah with those who passed on before. At-Tabari explains it as a parallel. Allah was not going to hold His Prophet ﷺ sinful in what He made lawful for him, just as He dealt with the messengers who went before him: He did not hold them sinful for what He made lawful to them. Al-Baghawi gives the same sense. Ibn Kathir: this is Allah's ruling among the prophets before him; He would not command them anything that brought them blame.",
            "bn": "সুন্নাতাল্লাহি ফিল্লাযীনা খালাও মিন কাবল: যাঁরা আগে গত হয়েছেন, তাঁদের বেলায় আল্লাহর নিয়ম। তাবারী একে ব্যাখ্যা করেন একটি তুলনা হিসেবে। আল্লাহ তাঁর নবী ﷺ-এর জন্য যা হালাল করেছেন, তাতে তাঁকে গুনাহগার সাব্যস্ত করবেন না। আগের রসূলদের সঙ্গেও তিনি এমনই করেছেন: তাঁদের জন্য যা হালাল করেছিলেন, তার জন্য তাঁদের গুনাহগার ধরেননি। বাগাভীও একই অর্থ দেন। ইবন কাসীর বলেন, আগের নবীদের বেলায় আল্লাহর বিধান এটাই। তিনি তাঁদের এমন কিছুর আদেশ দিতেন না, যাতে তাঁদের উপর দোষ আসে।"
          },
          {
            "en": "At-Tabari then draws a consequence that echoes wa-takhsha n-nas, and you feared the people, in 33:37: it was not for His Prophet ﷺ to fear people in what Allah commanded him or made lawful for him. The very next verse, 33:39, describes the prophets in those terms: alladhina yuballighuna risalati llahi wa-yakhshawnahu wa-la yakhshawna ahadan illa llah, those who convey the messages of Allah and fear Him and fear no one but Allah. On at-Tabari's reading, then, what Allah has permitted His Prophet ﷺ is no place for fearing what people will say.",
            "bn": "এরপর তাবারী একটি সিদ্ধান্ত টানেন। আল্লাহ যা আদেশ করেছেন বা হালাল করেছেন, তাতে মানুষকে ভয় করা তাঁর নবী ﷺ-এর কাজ নয়। কথাটা মনে করিয়ে দেয় ৩৩:৩৭-এর ওয়া তাখশান নাস, আর তুমি মানুষকে ভয় করছিলে। ঠিক পরের আয়াত ৩৩:৩৯ নবীদের বর্ণনা দেয় এ ভাষাতেই: আল্লাযীনা ইউবাল্লিগূনা রিসালাতিল্লাহি ওয়া ইয়াখশাওনাহু ওয়া লা ইয়াখশাওনা আহাদান ইল্লাল্লাহ, যাঁরা আল্লাহর বাণী পৌঁছে দেন, তাঁকে ভয় করেন, আর আল্লাহ ছাড়া কাউকে ভয় করেন না। তাবারীর পাঠে তাই আল্লাহ নবী ﷺ-এর জন্য যা বৈধ করেছেন, সেখানে লোকে কী বলবে, সেই ভয়ের কোনো জায়গা নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Marriage Itself, or Its Number",
          "bn": "বিয়ে নিজেই, নাকি সংখ্যা"
        },
        "p": [
          {
            "en": "Al-Baghawi records two further readings, each under qila, it has been said. One takes the sunna to be marriage itself, since marriage is among the ways of the prophets (AS). The other takes it to be the number of wives, as with Dawud and Sulayman (AS). Al-Qurtubi gives the second as his own explanation: Allah laid down for Muhammad ﷺ a widening in marriage, the practice of the earlier prophets such as Dawud and Sulayman. Ma'arif al-Qur'an follows it, saying such marriages were permitted under beneficial religious considerations and run against neither a prophet's dignity nor zuhd and taqwa.",
            "bn": "বাগাভী আরও দুটি পাঠ উল্লেখ করেন, দুটিই কীলা দিয়ে, অর্থাৎ 'বলা হয়েছে'। একটি পাঠে সুন্নাহ মানে বিয়ে নিজেই, কারণ বিয়ে নবীদের (আঃ) সুন্নাহর অংশ। অন্যটিতে সুন্নাহ মানে একাধিক স্ত্রী, যেমনটা ছিল দাউদ (আঃ) ও সুলাইমান (আঃ)-এর বেলায়। কুরতুবী দ্বিতীয়টিকেই নিজের ব্যাখ্যা হিসেবে দেন: আল্লাহ মুহাম্মাদ ﷺ-এর জন্য বিয়েতে প্রশস্ততা রেখেছেন, আর এটাই দাউদ ও সুলাইমানের মতো আগের নবীদের রীতি। মাআরিফুল কুরআনও এ পথে চলে। সেখানে বলা হয়, দ্বীনের কল্যাণের বিবেচনায় এমন বিয়ের অনুমতি দেওয়া হয়েছিল। তা নবীর মর্যাদার পরিপন্থী নয়, যুহদ ও তাকওয়ারও বিরোধী নয়।"
          },
          {
            "en": "Both al-Qurtubi and Ma'arif give numbers for the two prophets without citing a source, and they are left out here. What remains is a real difference. At-Tabari and Ibn Kathir explain the sunna as the ruling that earlier prophets bore no blame for what Allah allowed them; al-Qurtubi and Ma'arif lean to the widening in marriage; al-Baghawi gives the first plainly and the other two under qila.",
            "bn": "কুরতুবী ও মাআরিফুল কুরআন দুটিই এই দুই নবী সম্পর্কে কিছু সংখ্যা দেয়, কিন্তু কোনো সূত্র উল্লেখ করে না, তাই সংখ্যাগুলো এখানে রাখা হলো না। বাকি থাকে সত্যিকারের এক মতভেদ। তাবারী ও ইবন কাসীরের কাছে সুন্নাহ মানে এই বিধান যে, আল্লাহ যা বৈধ করেছেন তাতে আগের নবীদের কোনো দোষ ছিল না। কুরতুবী ও মাআরিফ ঝোঁকেন বিয়েতে প্রশস্ততার দিকে। বাগাভী প্রথম পাঠটি দেন সরাসরি, বাকি দুটি 'বলা হয়েছে' দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Case of Sunnata",
          "bn": "সুন্নাতা শব্দের ব্যাকরণ"
        },
        "p": [
          {
            "en": "The word sunnata is in the accusative, and the commentators account for it in several ways, each shading the sense. At-Tabari takes it to mean a truth from Allah, as though Allah said: We did that as a sunna from Us. Al-Qurtubi takes it as a verbal noun: Allah laid down for him a wide sunna. Al-Baghawi reads it as like the sunna of Allah, with the preposition dropped, and records under qila that it is a call to hold fast: keep to the sunna of Allah.",
            "bn": "সুন্নাতা শব্দটি মানসূব, অর্থাৎ যবরযুক্ত। কেন, তা তাফসীরকারেরা কয়েকভাবে ব্যাখ্যা করেন। প্রতিটি ব্যাখ্যায় অর্থের রং একটু বদলায়। তাবারীর মতে এর মানে আল্লাহর পক্ষ থেকে এক সত্য, যেন আল্লাহ বলছেন: আমি এটা করেছি আমার পক্ষ থেকে এক সুন্নাহ হিসেবে। কুরতুবী একে ধরেন মাসদার হিসেবে: আল্লাহ তাঁর জন্য এক প্রশস্ত সুন্নাহ নির্ধারণ করেছেন। বাগাভীর পাঠে এর মানে আল্লাহর সুন্নাহর মতো, মাঝখানের অব্যয়টি বাদ পড়েছে। 'বলা হয়েছে' দিয়ে তিনি আরেকটি মতও আনেন: এটি আঁকড়ে ধরার আহ্বান, আল্লাহর সুন্নাহকে ধরে রাখো।"
          },
          {
            "en": "Al-Qurtubi adds that the sentence is Allah's address to the whole Umma, telling them that this and its like is the oldest practice among the prophets: that they receive what He made lawful for them. Who are alladhina khalaw, those who passed on? Al-Baghawi says the past prophets. Al-Qurtubi agrees and takes his evidence from the next words, which describe them as alladhina yuballighuna risalati llah, those who convey the messages of Allah. The same phrase, sunnata llahi fi lladhina khalaw min qabl, returns at 33:62 on another matter, followed there by: and you will not find in the way of Allah any change.",
            "bn": "কুরতুবী আরও বলেন, বাক্যটি গোটা উম্মাহর প্রতি আল্লাহর সম্বোধন। এতে তিনি তাদের জানিয়ে দিচ্ছেন, এটা এবং এ জাতীয় বিষয় নবীদের মধ্যে সবচেয়ে পুরোনো রীতি: আল্লাহ যা তাঁদের জন্য হালাল করেছেন, তাঁরা তা লাভ করেন। আল্লাযীনা খালাও, যাঁরা গত হয়েছেন, তাঁরা কারা? বাগাভী বলেন, অতীতের নবীগণ। কুরতুবীও তাই বলেন, আর প্রমাণ নেন ঠিক পরের শব্দগুলো থেকে, যেখানে তাঁদের পরিচয় আল্লাযীনা ইউবাল্লিগূনা রিসালাতিল্লাহ, যাঁরা আল্লাহর বাণী পৌঁছে দেন। হুবহু এই বাক্যাংশ, সুন্নাতাল্লাহি ফিল্লাযীনা খালাও মিন কাবল, ৩৩:৬২-তে আবার আসে ভিন্ন এক প্রসঙ্গে। সেখানে এর পরে আছে: আর আল্লাহর নিয়মে তুমি কোনো পরিবর্তন পাবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Decree Carried Through",
          "bn": "যে ফয়সালা ঘটবেই"
        },
        "p": [
          {
            "en": "Wa-kana amru llahi qadaran maqdura: and the command of Allah is ever a decree decreed. At-Tabari glosses it qada'an maqdiyya, a judgement judged. Al-Baghawi repeats that and adds ka'inan madiya, coming to be and carried through. Ibn Kathir: His command which He decrees is bound to be, happening with no escape and no turning aside from it; what Allah wills is, and what He does not will is not. The Muyassar and as-Sa'di say simply that it must happen.",
            "bn": "ওয়া কানা আমরুল্লাহি কাদারাম মাকদূরা: আল্লাহর আদেশ নির্ধারিত এক ফয়সালা। তাবারী এর ব্যাখ্যা দেন কাদাআম মাকদিয়্যা, মীমাংসিত এক মীমাংসা। বাগাভী একই কথা বলে যোগ করেন কাইনাম মাদিয়া, যা ঘটবেই এবং পূর্ণ হবেই। ইবন কাসীর বলেন, আল্লাহ যে আদেশ নির্ধারণ করেন তা হবেই। তা থেকে পালানোর পথ নেই, পাশ কাটানোর উপায় নেই। আল্লাহ যা চান তা হয়, যা চান না তা হয় না। মুয়াসসার ও সা'দী সংক্ষেপে বলেন, তা ঘটতেই হবে।"
          },
          {
            "en": "At-Tabari also gives a longer account from Ibn Zayd. Allah's knowledge was with Him before He created anything. He settled in His knowledge that He would create a creation, command and forbid them, and appoint reward for the obedient and punishment for the disobedient. When He resolved on that He decreed it, and when He decreed it He wrote it, and it was hidden; He named it the unseen and the Mother of the Book. On that writing He created creation: their provisions, their terms, their deeds, and the ease and hardship that reach them.",
            "bn": "তাবারী ইবন যায়দের একটি দীর্ঘ বক্তব্যও আনেন। সব কিছু সৃষ্টির আগেই আল্লাহর জ্ঞান তাঁর সঙ্গে ছিল। সেই জ্ঞানে তিনি স্থির করলেন, এক সৃষ্টি বানাবেন, তাদের আদেশ ও নিষেধ করবেন, আনুগত্যকারীর জন্য পুরস্কার আর নাফরমানের জন্য শাস্তি রাখবেন। বিষয়টি স্থির করার পর তিনি তা নির্ধারণ করলেন। নির্ধারণের পর লিখে রাখলেন, আর তা গোপন রইল। তিনি এর নাম দিলেন গায়ব এবং উম্মুল কিতাব। তারপর সেই লেখার উপর তিনি সৃষ্টি করলেন সৃষ্টিকে: তাদের রিযিক, তাদের আয়ু, তাদের আমল, আর তাদের জীবনে আসা সচ্ছলতা ও কষ্ট।"
          },
          {
            "en": "Ibn Zayd goes on through 7:37 and other verses to an argument this article leaves aside. Ma'arif al-Qur'an applies the clause to the marriage itself. Marriage, it says, is like provision: who will marry whom is decided by Allah, and what is written in the eternal destiny has to occur. In the story of Zayd and Zaynab it counts their differing temperaments, Zayd's displeasure and then his resolve to divorce as links in that chain. It assigns blame to neither; each step sits inside a matter Allah had already settled.",
            "bn": "ইবন যায়দ এরপর ৭:৩৭ ও আরও কিছু আয়াত টেনে এমন এক যুক্তিতে যান, যা এ লেখায় আনা হলো না। মাআরিফুল কুরআন বাক্যাংশটিকে খোদ এই বিয়ের উপর প্রয়োগ করে। তার মতে বিয়েও রিযিকের মতো। কার সঙ্গে কার বিয়ে হবে, তা আল্লাহর ফয়সালা, আর চিরন্তন তাকদীরে যা লেখা আছে তা ঘটবেই। যায়েদ (রাঃ) ও যায়নাব (রাঃ)-এর ঘটনায় দুজনের মেজাজের অমিল, যায়েদের অসন্তোষ, তারপর তালাকের সিদ্ধান্ত, সবগুলোকেই মাআরিফ দেখে সেই এক শিকলের কড়া হিসেবে। কাউকে সে দোষ দেয় না। প্রতিটি ধাপ এমন এক বিষয়ের ভেতরে, যা আল্লাহ আগেই স্থির করে রেখেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Weighing Talk by the Lawful",
          "bn": "হালালের পাল্লায় লোকের কথা"
        },
        "p": [
          {
            "en": "None of the tafsirs fetched for this verse attaches a hadith to it. What the verse offers the reader is a way of weighing talk. It separates what is blameworthy from what is merely unfamiliar, and it measures blame by what Allah has made lawful, not by custom or rumour. That measure is first a defence of the Prophet ﷺ; for the reader it is a caution against calling a fault what Allah has not called one.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। আয়াতটি পাঠককে দেয় লোকের কথা মাপার একটি পাল্লা। যা দোষের, আর যা শুধু অপরিচিত, এ দুটোকে আয়াত আলাদা করে। দোষ মাপে আল্লাহ যা হালাল করেছেন তা দিয়ে, রীতি বা গুজব দিয়ে নয়। এই মাপকাঠি প্রথমত নবী ﷺ-এর পক্ষে আল্লাহর জবাব। পাঠকের জন্য এটা এক সতর্কবার্তা: আল্লাহ যাকে দোষ বলেননি, তাকে দোষ বলবেন না।"
          },
          {
            "en": "The last clause turns from talk to decree. The command of Allah was going to happen whether people approved or not, and here it did. The reader may draw steadiness from that when a matter is right and settled. But the verse speaks about the Prophet ﷺ and one decision Allah made for him. It does not tell anyone what to do in his or her own household, and it should never be used to silence an honest question.",
            "bn": "শেষ বাক্যাংশটি লোকের কথা থেকে সরে যায় আল্লাহর ফয়সালার দিকে। মানুষ মেনে নিক বা না নিক, আল্লাহর আদেশ ঘটারই ছিল, আর এখানে তা ঘটেছে। কোনো বিষয় যখন ন্যায্য এবং মীমাংসিত, পাঠক এখান থেকে স্থিরতা নিতে পারেন। তবে আয়াতটি নবী ﷺ এবং তাঁর জন্য আল্লাহর নেওয়া একটি সিদ্ধান্ত নিয়ে। কারও নিজের সংসারে কী করতে হবে, তা এ আয়াত বলে না। আর আন্তরিক কোনো প্রশ্নের মুখ বন্ধ করতে একে কখনো ব্যবহার করা উচিত নয়।"
          }
        ]
      }
    ]
  },
  "33:40": {
    "sections": [
      {
        "h": {
          "en": "One Tie Cut, Another Named",
          "bn": "এক সম্পর্ক কাটল, আরেকটি এল"
        },
        "p": [
          {
            "en": "Ma kana Muhammadun aba ahadin min rijalikum: Muhammad is not the father of any of your men. Wa-lakin rasula llahi wa-khatama n-nabiyyin: but he is the Messenger of Allah and the seal of the prophets. The verse says what he is not, then what he is, and closes on Allah: wa-kana llahu bi-kulli shay'in 'alima, and Allah is ever Knowing of all things. What it denies is a matter of family. What it affirms is a mission, and that reaches far beyond any family.",
            "bn": "মা কানা মুহাম্মাদুন আবা আহাদিম মির রিজালিকুম: মুহাম্মাদ তোমাদের কোনো পুরুষের পিতা নন। ওয়া লাকির রাসূলাল্লাহি ওয়া খাতামান নাবিয়্যীন: তিনি বরং আল্লাহর রাসূল ও নবীদের মোহর। তিনি কী নন, আয়াত আগে তা বলে। তারপর বলে তিনি কী। শেষ কথাটি আল্লাহকে নিয়ে: ওয়া কানাল্লাহু বিকুল্লি শাইয়িন আলীমা, আল্লাহ সবকিছু জানেন। যা নাকচ হলো তা পরিবারের বিষয়। যা সাব্যস্ত হলো তা এক দায়িত্ব, আর তার সীমানা যেকোনো পরিবার ছাড়িয়ে বহুদূর।"
          },
          {
            "en": "The verses before it deal with a marriage and the talk around it. 33:37 tells the event, 33:38 lifts blame from the Prophet ﷺ, and 33:39 praises those who convey Allah's messages and fear no one but Him. Elsewhere the surah calls to him by his office, O Prophet, as in 33:1 and 33:45. Here it speaks about him to the people, and it uses his name, Muhammad, which the Qur'an does in only three other verses: 3:144, 47:2 and 48:29. The name fits the matter. A man had been known as Zayd, son of Muhammad.",
            "bn": "আগের আয়াতগুলোর বিষয় একটি বিয়ে আর তা নিয়ে লোকের কথা। ৩৩:৩৭ ঘটনাটি বলে, ৩৩:৩৮ নবী ﷺ-এর উপর থেকে দোষের কথা সরিয়ে দেয়, আর ৩৩:৩৯ প্রশংসা করে তাঁদের, যাঁরা আল্লাহর বাণী পৌঁছে দেন আর তাঁকে ছাড়া কাউকে ভয় করেন না। এ সূরার অন্য জায়গায় তাঁকে ডাকা হয় পদবি ধরে, হে নবী, যেমন ৩৩:১ ও ৩৩:৪৫ আয়াতে। এখানে কথা হচ্ছে মানুষের সঙ্গে, তাঁকে নিয়ে, আর এসেছে তাঁর নাম। কুরআনে এ নাম আছে আর মাত্র তিনটি আয়াতে: ৩:১৪৪, ৪৭:২ ও ৪৮:২৯। প্রসঙ্গের সঙ্গে নামটি মিলে যায়। একজন মানুষকে তো লোকে যায়েদ ইবন মুহাম্মাদ বলেই চিনত।"
          }
        ]
      },
      {
        "h": {
          "en": "What People Had Been Saying",
          "bn": "লোকে তখন যা বলছিল"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives the setting in a line. When the Prophet ﷺ married Zaynab (RA), people said that he had married his son's wife, and the verse came down: Zayd is not his son, so the woman who had been Zayd's wife was not forbidden to him. By this verse, al-Qurtubi says, Allah took away what had settled in the minds of the hypocrites and others. At-Tabari reports from Qatada and from 'Ali ibn al-Husayn that it came down about Zayd ibn Harithah (RA). The marriage itself is told under 33:37.",
            "bn": "প্রেক্ষাপটটা কুরতুবী এক লাইনে বলেন। নবী ﷺ যায়নাব (রাঃ)-কে বিয়ে করলে লোকে বলল, তিনি ছেলের স্ত্রীকে বিয়ে করেছেন। তখন আয়াতটি নাযিল হয়: যায়েদ তাঁর ছেলে নন, তাই যিনি যায়েদের স্ত্রী ছিলেন, তিনি তাঁর জন্য হারাম নন। কুরতুবী বলেন, মুনাফিক ও অন্যদের মনে যে কথা বসে গিয়েছিল, এ আয়াত দিয়ে আল্লাহ তা দূর করে দিলেন। তাবারী কাতাদা ও আলী ইবনুল হুসাইন থেকে বর্ণনা করেন, আয়াতটি নাযিল হয়েছে যায়েদ ইবন হারিসা (রাঃ)-কে নিয়ে। বিয়ের ঘটনাটি আছে ৩৩:৩৭ আয়াতের আলোচনায়।"
          },
          {
            "en": "At-Tirmidhi (3207) also records a report on this occasion from 'A'isha (RA), but he calls it gharib, so it is only mentioned here. Ibn Kathir draws the practical result. After this verse it was forbidden to say Zayd ibn Muhammad, because the Prophet ﷺ was not his father, even though he had adopted him. As-Sa'di likewise says that the verse cuts off Zayd's ascription to him on this side. How that name began, and how Zayd (RA) came to live in his house, is told under 33:4.",
            "bn": "এ প্রসঙ্গে তিরমিযী (৩২০৭) আয়েশা (রাঃ) থেকেও একটি বর্ণনা এনেছেন, তবে তিনি নিজেই একে গরীব বলেছেন। তাই এখানে শুধু উল্লেখটুকু রইল। ইবন কাসীর দেখান কাজের ফলটা। এ আয়াতের পর যায়েদ ইবন মুহাম্মাদ বলা নিষেধ হয়ে গেল। নবী ﷺ তাঁকে পালকপুত্র করেছিলেন ঠিকই, কিন্তু তিনি তাঁর পিতা ছিলেন না। সা'দীও বলেন, এ দিক থেকে যায়েদের সঙ্গে তাঁর বংশের সম্বন্ধ আয়াতটি কেটে দিয়েছে। নামটি কীভাবে চালু হয়েছিল, আর যায়েদ (রাঃ) কীভাবে তাঁর ঘরে এলেন, সে কথা আছে ৩৩:৪ আয়াতের আলোচনায়।"
          },
          {
            "en": "Ma'arif al-Qur'an notices how wide the answer is. It would have been enough to say that Zayd's father was Harithah. For emphasis the statement was made general instead: he is not the father of any of your men. A single man's case is settled by a sentence that covers them all, and the ruling rests on a plain fact, not on a name people had grown used to. What ends here is a label. The sentence says nothing against Zayd (RA) himself.",
            "bn": "জবাবটা কত ব্যাপক, মাআরিফুল কুরআন সেদিকে নজর দেয়। যায়েদের পিতা হারিসা, এটুকু বললেই চলত। কিন্তু জোর দেওয়ার জন্য কথাটি বলা হলো সবাইকে জড়িয়ে: তিনি তোমাদের কোনো পুরুষেরই পিতা নন। যে বাক্য সবার বেলায় খাটে, তা দিয়েই মিটে গেল একজনের বিষয়। বিধানটা দাঁড়াল সোজা সত্যের উপর, লোকের মুখে চলে আসা নামের উপর নয়। এখানে শেষ হলো একটা পরিচয়ের তকমা। যায়েদ (রাঃ)-এর নিজের বিরুদ্ধে আয়াতে কোনো কথা নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Why It Says Your Men",
          "bn": "কেন বলা হলো তোমাদের পুরুষ"
        },
        "p": [
          {
            "en": "The Prophet ﷺ did have children, sons among them, and al-Qurtubi says so outright: the verse does not mean that no child was born to him. Boys were born, but none of them lived long enough to become a man. Qatada, in at-Tabari, also stresses that sons were born to him. The names are given differently. Qatada and al-Qurtubi list al-Qasim, Ibrahim, at-Tayyib and al-Mutahhar; Ibn Kathir and al-Baghawi have at-Tahir where they have al-Mutahhar. A longer list, with its own count, is given under 42:50.",
            "bn": "নবী ﷺ-এর সন্তান ছিল, ছেলেও ছিল। কুরতুবী কথাটা খোলাখুলি বলেন: তাঁর কোনো সন্তান জন্মায়নি, আয়াতের উদ্দেশ্য তা নয়। ছেলে তাঁর হয়েছিল, কিন্তু পুরুষ হয়ে ওঠার বয়স পর্যন্ত কেউ বাঁচেননি। তাবারীর বর্ণনায় কাতাদাও জোর দিয়ে বলেন যে তাঁর ছেলে হয়েছিল। নামগুলো অবশ্য সবাই এক রকম বলেননি। কাতাদা ও কুরতুবীর তালিকায় আছেন কাসিম, ইবরাহীম, তাইয়িব ও মুতাহহার। ইবন কাসীর ও বাগাভী মুতাহহারের জায়গায় বলেন তাহির। আরও লম্বা একটি তালিকা, নিজস্ব গণনাসহ, আছে ৪২:৫০ আয়াতের আলোচনায়।"
          },
          {
            "en": "Ibn Kathir fills in the human side. Al-Qasim, at-Tayyib and at-Tahir, the sons of Khadija (RA), died small. Ibrahim, the son of Mariya, died while still being nursed. There were four daughters, Zaynab, Ruqayya, Umm Kulthum and Fatima (RA). Three died in his lifetime; Fatima lived to lose him, and followed him six months later. So the man of whom this verse speaks outlived every son he had and most of his daughters. The word is men, and it takes nothing away from his fatherhood of them.",
            "bn": "মানুষ হিসেবে তাঁর জীবনের ছবিটা দেন ইবন কাসীর। খাদীজা (রাঃ)-এর গর্ভের ছেলে কাসিম, তাইয়িব ও তাহির ছোট বয়সেই মারা যান। মারিয়ার গর্ভের ইবরাহীম মারা যান দুধের শিশু থাকতেই। মেয়ে ছিলেন চারজন: যায়নাব, রুকাইয়া, উম্মু কুলসূম ও ফাতিমা (রাঃ)। তাঁর জীবদ্দশাতেই তিনজন চলে যান। ফাতিমা (রাঃ) তাঁকে হারানোর শোক পান, আর ৬ মাস পরে নিজেও বিদায় নেন। যাঁকে নিয়ে এ আয়াত, নিজের সব ছেলে আর বেশির ভাগ মেয়ের মৃত্যুশোক তিনি জীবদ্দশাতেই পেয়েছেন। আয়াতের শব্দ হলো পুরুষ। ওই সন্তানদের পিতা হওয়ার মর্যাদা থেকে তা কিছুই কমায় না।"
          },
          {
            "en": "What of his grandsons? Al-Baghawi raises al-Hasan and al-Husayn (RA), since the Prophet ﷺ once called al-Hasan his son, in a report al-Bukhari also records (2704). An answer he passes on is that they were children then, not men, and al-Qurtubi says the same of the two boys. Al-Baghawi himself holds another answer to be the sound one: the sentence means men whom the Prophet ﷺ had not fathered. At-Tabari explains the words in that way too. On either answer the verse denies a claim about other people's sons, not his own family.",
            "bn": "আর নাতিরা? বাগাভী হাসান ও হুসাইন (রাঃ)-এর কথা তোলেন, কারণ নবী ﷺ একবার হাসানকে নিজের ছেলে বলেছিলেন। বর্ণনাটি বুখারীও এনেছেন (২৭০৪)। বাগাভী একটি জবাব উদ্ধৃত করেন: তাঁরা তখন শিশু ছিলেন, পুরুষ নন। কুরতুবীও এ দুজনের বেলায় একই কথা বলেন। তবে বাগাভী নিজে সঠিক মনে করেন অন্য জবাবটি: এখানে সেই পুরুষদের কথা, যাঁরা নবী ﷺ-এর ঔরসজাত নন। তাবারীও কথাটির ব্যাখ্যা এভাবেই করেন। যে জবাবই নেওয়া হোক, আয়াত নাকচ করছে অন্যের ছেলেদের নিয়ে করা দাবি, তাঁর নিজের পরিবারকে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Work of One Small But",
          "bn": "ছোট্ট 'কিন্তু'র কাজ"
        },
        "p": [
          {
            "en": "Wa-lakin, but, is a small word with a job to do. Ma'arif al-Qur'an explains that Arabic uses it to clear away a doubt that the words before it might raise. The doubt here is this. Every prophet is in some sense a father to his people, so a listener might think that denying the fatherhood comes close to denying the prophethood. The second half answers at once: he is the Messenger of Allah. The rules of marriage follow fatherhood by blood. A prophet's fatherhood of his community is of another kind, and those rules do not follow from it.",
            "bn": "ওয়া লাকিন, অর্থাৎ কিন্তু। শব্দটি ছোট, তবে তার কাজ আছে। মাআরিফুল কুরআন বোঝায়, আগের কথা থেকে কোনো সংশয় জাগতে পারলে আরবিতে এ শব্দ তা দূর করে। সংশয়টা এই: প্রত্যেক নবী এক অর্থে তাঁর উম্মতের পিতা। তাই পিতা নন শুনে কেউ ভাবতে পারে, তাঁর নবুওয়াতই বুঝি নাকচ হয়ে যাচ্ছে। আয়াতের পরের অংশ সঙ্গে সঙ্গে জবাব দেয়: তিনি আল্লাহর রাসূল। বিয়ের বিধান চলে রক্তের পিতৃত্ব ধরে। উম্মতের সঙ্গে নবীর পিতৃত্ব অন্য রকম, সেখান থেকে ওই বিধান আসে না।"
          },
          {
            "en": "As-Sa'di reads the turn in the same way. He takes the denial as general, covering fatherhood by lineage and fatherhood by claim. But it was already settled earlier that the Messenger ﷺ is a father to all the believers and that his wives are their mothers, so the verse guards that bond from being swept away with the rest. His rank, as-Sa'di says, is that of the one who is obeyed and followed, whose love must come before the love of anyone else, and whose goodness and sincere counsel make him as a father to them.",
            "bn": "সা'দীও মোড়টাকে এভাবেই পড়েন। তাঁর মতে অস্বীকৃতিটা ব্যাপক: বংশের পিতৃত্বও এতে পড়ে, দাবি করা পিতৃত্বও পড়ে। কিন্তু আগেই স্থির হয়ে গেছে যে রাসূল ﷺ সব মুমিনের পিতা, আর তাঁর স্ত্রীরা তাদের মা। তাই ওই সম্পর্কটাও যেন বাকিগুলোর সঙ্গে নাকচ না হয়ে যায়, আয়াত সেদিকে খেয়াল রাখে। সা'দী বলেন, তাঁর মর্যাদা এমন একজনের, যাঁকে মানা হয়, যাঁর পেছনে চলা হয়, যাঁর ভালোবাসা সবার ভালোবাসার আগে রাখতে হয়। মুমিনদের প্রতি তাঁর দরদ আর খাঁটি উপদেশের কারণে তিনি যেন তাদের পিতা।"
          },
          {
            "en": "So the verse does not leave an empty place where a father had been. Al-Qurtubi calls him the father of his community in reverence and honour; whether the title itself may be used is an old question, set out under 33:6. Ma'arif al-Qur'an hears a reply here to those who mocked him for having no surviving son. A message is carried on by the people who follow it, not by male heirs, and those people are his children in spirit. That taunt, and the answer to it, belong to 108:3.",
            "bn": "আয়াতটি তাই পিতার জায়গাটা শূন্য রেখে যায় না। কুরতুবী তাঁকে বলেন সম্মান ও মর্যাদার দিক থেকে উম্মতের পিতা। তাঁর জন্য শব্দটি ব্যবহার করা যাবে কি না, সেটি পুরোনো প্রশ্ন, আলোচনা আছে ৩৩:৬ আয়াতে। তাঁর কোনো ছেলে বেঁচে নেই বলে যারা বিদ্রূপ করত, মাআরিফুল কুরআন এখানে তাদের জবাবও শুনতে পায়। কোনো বার্তা এগিয়ে নেয় তার অনুসারীরা, ছেলে উত্তরাধিকারীরা নয়। আর সেই অনুসারীরাই আত্মিক দিক থেকে তাঁর সন্তান। সেই বিদ্রূপ আর তার জবাবের আলোচনা আছে ১০৮:৩ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Khatam, Khatim: Two Recitations",
          "bn": "খাতাম ও খাতিম: দুই কিরাআত"
        },
        "p": [
          {
            "en": "The last title is recited in two ways. 'Asim reads khatam, with a fatha on the ta, and at-Tabari adds another reader, named al-Hasan; the majority read khatim, with a kasra. Al-Qurtubi explains the first to mean that the prophets were sealed by him, so that he is to them like a signet ring or a stamp. The second means that he sealed them: he came as the last of them. He also passes on a view that both are forms of a single word, as Arabs say both taba' and tabi' for a stamp.",
            "bn": "শেষ উপাধিটি দুইভাবে তিলাওয়াত হয়। আসিম পড়েন খাতাম, তা অক্ষরে যবর দিয়ে; তাবারী তাঁর সঙ্গে হাসান নামে আরেকজন কারীর কথাও বলেন। অধিকাংশ পড়েন খাতিম, যের দিয়ে। প্রথমটির অর্থ কুরতুবী এভাবে বোঝান: তাঁকে দিয়ে নবীদের উপর মোহর পড়েছে, তাই তিনি তাঁদের জন্য মোহরের আংটি বা সিলের মতো। দ্বিতীয়টির অর্থ, তিনি তাঁদের মোহর করে দিয়েছেন, অর্থাৎ সবার শেষে এসেছেন। তিনি আরেকটি মতও আনেন: দুটো আসলে একই শব্দের দুই রূপ, আরবরা যেমন সিল বোঝাতে তাবা' আর তাবি' দুটোই বলে।"
          },
          {
            "en": "At-Tabari takes khatim as he who sealed the prophets and khatam as the last of them. For the second he compares the drink of Paradise in 83:26, where those who read the same form took it to mean that its last is musk. Al-Baghawi explains the pair much as he does. Ma'arif al-Qur'an sums up: whichever way it is recited, the word holds both last and seal, because a seal is set on something when it is meant to stay closed.",
            "bn": "তাবারীর কাছে খাতিম মানে যিনি নবীদের মোহর করেছেন, আর খাতাম মানে তাঁদের শেষজন। দ্বিতীয় অর্থের জন্য তিনি তুলনা দেন ৮৩:২৬ আয়াতের জান্নাতি পানীয়ের সঙ্গে। সেখানে যাঁরা এ রূপেই পড়েছেন, তাঁরা অর্থ নিয়েছেন: তার শেষটা মিশক। বাগাভীর ব্যাখ্যাও প্রায় এক রকম। মাআরিফুল কুরআন সারকথাটা বলে: যেভাবেই পড়া হোক, শব্দটিতে শেষ আর মোহর দুটো অর্থই আছে। কারণ কোনো কিছু বন্ধ রাখতে চাইলে তবেই তার উপর মোহর দেওয়া হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Opened Again Until the Hour",
          "bn": "কিয়ামতের আগে আর খুলবে না"
        },
        "p": [
          {
            "en": "At-Tabari states the meaning without hesitation: he sealed prophethood and set a stamp on it, so it will not be opened to anyone after him until the Hour comes. Qatada's gloss is brief: the last of them. The Muyassar says there is no prophethood after him until the Day of Resurrection. Al-Qurtubi relays from Ibn 'Atiyya that the scholars of the community, early and late, received these words in their full generality, as a clear text that no prophet comes after him ﷺ. On this the commentators read here do not differ.",
            "bn": "অর্থটা তাবারী কোনো দ্বিধা ছাড়াই বলেন: তিনি নবুওয়াতের সমাপ্তি টেনেছেন আর তার উপর সিল দিয়েছেন। তাই কিয়ামত পর্যন্ত তাঁর পরে কারও জন্য তা আর খোলা হবে না। কাতাদার ব্যাখ্যা ছোট: তাঁদের শেষজন। মুয়াসসার বলে, কিয়ামতের দিন পর্যন্ত তাঁর পরে আর নবুওয়াত নেই। কুরতুবী ইবন আতিয়্যার কথা আনেন: উম্মতের আগের ও পরের আলেমরা এ শব্দগুলো পুরো ব্যাপক অর্থেই গ্রহণ করেছেন। তাঁদের কাছে এটি স্পষ্ট দলিল যে তাঁর ﷺ পরে কোনো নবী নেই। এখানে পড়া তাফসীরগুলোতে এ নিয়ে কোনো মতভেদ নেই।"
          },
          {
            "en": "Why seal of the prophets, when the title just before it is Messenger? Every messenger is a prophet, Ibn Kathir answers, but not every prophet is a messenger. If no prophet follows him, then all the more no messenger does. Ma'arif al-Qur'an adds that the return of 'Isa (AS) does not touch this, since he was made a prophet before Muhammad ﷺ. And al-Baghawi relates from Ibn 'Abbas (RA), without a chain, how the verse's two halves meet: had Allah not sealed the prophets with him, He would have given him a son to be a prophet after him.",
            "bn": "ঠিক আগের উপাধিটি রাসূল, তাহলে মোহর কেন নবীদের? ইবন কাসীরের জবাব: প্রত্যেক রাসূলই নবী, কিন্তু প্রত্যেক নবী রাসূল নন। তাঁর পরে যখন কোনো নবীই নেই, তখন রাসূল না থাকা তো আরও নিশ্চিত। মাআরিফুল কুরআন যোগ করে, ঈসা (আঃ)-এর ফিরে আসায় এতে কোনো হেরফের হয় না, কারণ তিনি নবুওয়াত পেয়েছিলেন মুহাম্মাদ ﷺ-এর আগেই। আয়াতের দুই অংশ কোথায় মেলে, বাগাভী তা সনদ ছাড়া ইবন আব্বাস (রাঃ) থেকে আনেন: তাঁকে দিয়ে নবীদের ধারা শেষ না করলে আল্লাহ তাঁকে এমন এক ছেলে দিতেন, যে তাঁর পরে নবী হতো।"
          }
        ]
      },
      {
        "h": {
          "en": "One Brick in the Corner",
          "bn": "কোণের সেই একটি ইট"
        },
        "p": [
          {
            "en": "Al-Baghawi, al-Qurtubi and Ibn Kathir all bring the same parable here. Al-Bukhari records it (3535) from Abu Hurayra (RA), that Allah's Messenger ﷺ said: \"My likeness, and the likeness of the prophets before me, is that of a man who built a house and made it fine and beautiful, except for the place of one brick in a corner. People began to go around it and admire it, and to say: Why was this brick not set in place? He said: So I am the brick, and I am the seal of the prophets.\" (our translation)",
            "bn": "বাগাভী, কুরতুবী ও ইবন কাসীর, সবাই এখানে একই উপমা আনেন। বুখারী (৩৫৩৫) আবু হুরাইরা (রাঃ) থেকে বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: \"আমার আর আমার আগের নবীদের দৃষ্টান্ত এমন এক ব্যক্তির মতো, যে একটি ঘর বানাল এবং তা সুন্দর ও মনোরম করে গড়ল, শুধু এক কোণে একটি ইটের জায়গা ছাড়া। মানুষ ঘরটি ঘুরে ঘুরে দেখতে লাগল, মুগ্ধ হতে লাগল আর বলতে লাগল: এই ইটটি বসানো হলো না কেন? তিনি বলেন: আমিই সেই ইট, আর আমিই নবীদের মোহর।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "He does not run down what stood before him. The house is already admired, and he calls himself a brick in its corner. Ma'arif al-Qur'an draws the plain sense: the house is prophethood, the last space in it was filled, and no space is left. Al-Bukhari also has the parable from Jabir (3534), and Muslim from Abu Hurayra and Abu Sa'id (2286) and Jabir (2287). Ibn Kathir sets other reports beside it: the Prophet's ﷺ names, told under 61:6; the six gifts, under 2:253; and the good dream that remains, under 10:64.",
            "bn": "আগে যা গড়া হয়েছে, তাকে তিনি ছোট করেন না। ঘরটি আগে থেকেই মানুষের চোখ জুড়ায়, আর নিজেকে তিনি বলেন তার কোণের ইট। সোজা অর্থটা বলে মাআরিফুল কুরআন: ঘরটি হলো নবুওয়াত, তার শেষ খালি জায়গাটি ভরে গেছে, আর কোনো জায়গা বাকি নেই। উপমাটি বুখারী জাবির (রাঃ) থেকেও এনেছেন (৩৫৩৪)। মুসলিম এনেছেন আবু হুরাইরা ও আবু সাঈদ (রাঃ) থেকে (২২৮৬), আর জাবির (রাঃ) থেকে (২২৮৭)। ইবন কাসীর এর পাশে আরও বর্ণনা রাখেন: নবী ﷺ-এর নামগুলো, যা আছে ৬১:৬ আয়াতের আলোচনায়; ছয়টি বিশেষ দান, ২:২৫৩ আয়াতে; আর যে ভালো স্বপ্ন এখনো বাকি আছে, ১০:৬৪ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Known Before It Was Sealed",
          "bn": "মোহরের আগেই যা জানা ছিল"
        },
        "p": [
          {
            "en": "Why close on knowledge? At-Tabari turns it towards the listeners: Allah knows your deeds, your words and all else, and nothing is hidden from Him. After a verse that answers talk, that lands close to home. Ibn Kathir and as-Sa'di turn it towards the choice. Ibn Kathir sets beside it 6:124, Allah knows best where He places His message; as-Sa'di says He knows who is fit for His favour and who is not. Allah knew whose son Zayd was, and He knew whom to make the last.",
            "bn": "শেষে জ্ঞানের কথা কেন? তাবারী কথাটা ফেরান শ্রোতাদের দিকে: তোমাদের কাজ, তোমাদের কথা, সবই আল্লাহ জানেন, কিছুই তাঁর কাছে গোপন থাকে না। যে আয়াত লোকের কথার জবাব দিচ্ছে, তার শেষে এ বাক্য গায়ে এসে লাগে। ইবন কাসীর ও সা'দী কথাটা ফেরান বাছাইয়ের দিকে। ইবন কাসীর পাশে রাখেন ৬:১২৪ আয়াত: আল্লাহই ভালো জানেন, তাঁর বার্তা কোথায় রাখবেন। সা'দী বলেন, কে তাঁর অনুগ্রহের যোগ্য আর কে নয়, তা তিনি জানেন। যায়েদ কার ছেলে তা যিনি জানতেন, কাকে শেষ নবী করবেন তাও তিনিই জানতেন।"
          },
          {
            "en": "This needs saying plainly. The verse tells who Muhammad ﷺ is and answers what was being said in his own lifetime. It judges no living person or community and licenses nothing against any. Nor is it a word against adopted or fostered children, or those who raise them; it speaks of lineage and of a name. Ibn Kathir reads the sealing as mercy and honour: Allah sent him to people, closed the line of prophets with him, and completed the religion for him.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি জানায় মুহাম্মাদ ﷺ কে, আর জবাব দেয় তাঁর জীবদ্দশায় লোকে যা বলছিল তার। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিচার এ আয়াত করে না, কারও বিরুদ্ধে কিছুর অনুমতিও দেয় না। পালক সন্তান বা যাঁরা তাদের বড় করেন, তাঁদের বিরুদ্ধেও এতে কিছু নেই; কথাটা বংশ আর নাম নিয়ে। ইবন কাসীর এই সমাপ্তিকে দেখেন রহমত ও সম্মান হিসেবে: আল্লাহ তাঁকে মানুষের কাছে পাঠিয়েছেন, তাঁকে দিয়ে নবীদের ধারা শেষ করেছেন, আর তাঁর জন্য দ্বীন পূর্ণ করেছেন।"
          },
          {
            "en": "What it asks of me is quiet. A tie of blood is not something anyone can choose. The other tie is open to all: to obey him, to love him before others, to pass on what he brought. Nothing further is coming that would make it reasonable to wait. The house is finished and the last brick is in its place. What remains is to live in it.",
            "bn": "আমার কাছে এ আয়াতের চাওয়াটা নীরব। রক্তের সম্পর্ক কেউ বেছে নিতে পারে না। অন্য সম্পর্কটি সবার জন্য খোলা: তাঁকে মানা, সবার আগে তাঁকে ভালোবাসা, তিনি যা এনেছেন তা অন্যের কাছে পৌঁছে দেওয়া। নতুন কিছু আর আসবে না, যার আশায় বসে থাকা চলে। ঘর গড়া শেষ, শেষ ইটটিও জায়গামতো বসেছে। এখন বাকি শুধু সেই ঘরে বাস করা।"
          }
        ]
      }
    ]
  },
  "33:41-42": {
    "sections": [
      {
        "h": {
          "en": "Placed After the Seal",
          "bn": "খাতামুন নাবিয়্যীনের ঠিক পরে"
        },
        "p": [
          {
            "en": "Seven Arabic words, then three: O you who have believed, remember Allah with much remembrance, and glorify Him morning and evening. They come straight after 33:40, which says that Muhammad ﷺ is not the father of any of your men but the Messenger of Allah and the seal of the prophets. Ma'arif al-Qur'an reads the order as deliberate. The Prophet's person and qualities, it says, are the greatest blessing Muslims have in this world, and the command to remember Allah in abundance comes as gratitude for that blessing.",
            "bn": "প্রথম আয়াতে আরবি সাতটি শব্দ, দ্বিতীয়টিতে তিনটি: হে ঈমানদারগণ, আল্লাহকে বেশি বেশি স্মরণ কর, আর সকাল-সন্ধ্যায় তাঁর পবিত্রতা ঘোষণা কর। ঠিক আগের আয়াত ৩৩:৪০ বলেছে, মুহাম্মাদ ﷺ তোমাদের কোনো পুরুষের পিতা নন, তিনি আল্লাহর রাসূল ও শেষ নবী। মাআরিফুল কুরআন এই ধারাবাহিকতাকে কাকতালীয় মনে করে না। তার ভাষায়, নবী ﷺ-এর সত্তা ও গুণাবলি দুনিয়াতে মুসলিমদের পাওয়া সবচেয়ে বড় নিয়ামত। সেই নিয়ামতের শোকর আদায়ের জন্যই আল্লাহকে বেশি বেশি স্মরণের এই হুকুম।"
          },
          {
            "en": "Ibn Kathir opens on the same note of favour: Allah commands His believing servants to remember their Lord often, the Lord who has given them every kind of blessing, because of the great reward and fine return it holds for them. Al-Qurtubi ties remembering to thanking: Allah ordered His servants to remember Him and thank Him, and to do much of it, for what He has bestowed. And 33:35 has just praised the men and women who remember Allah much. Ibn Kathir notes that his first hadith here was already given at that verse.",
            "bn": "ইবন কাসীরও শুরু করেন নিয়ামতের কথা দিয়ে। আল্লাহ তাঁর মু'মিন বান্দাদের হুকুম দিচ্ছেন রবকে বেশি বেশি স্মরণ করতে, যে রব তাদের নানা রকম নিয়ামত দিয়েছেন। কারণ এতে তাদের জন্য আছে বিরাট সওয়াব আর সুন্দর পরিণাম। কুরতুবী স্মরণের সঙ্গে শোকরকে এক বাক্যে জুড়ে দেন: আল্লাহ বান্দাদের আদেশ করেছেন, তাঁর দেওয়া নিয়ামতের জন্য তাঁকে স্মরণ করো, শোকর করো, আর তা বেশি করে করো। এর আগে ৩৩:৩৫ আয়াত আল্লাহকে বেশি স্মরণকারী পুরুষ ও নারীর প্রশংসা করেছে। ইবন কাসীর জানান, এখানে তাঁর আনা প্রথম হাদীসটি তিনি সেই আয়াতেই একবার উল্লেখ করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Heart, Tongue and Limbs",
          "bn": "অন্তর, জবান আর অঙ্গপ্রত্যঙ্গ"
        },
        "p": [
          {
            "en": "At-Tabari glosses the address first: O you who have believed means those who affirmed the truth of Allah and His Messenger. Then the command: remember Allah with your hearts, your tongues and your limbs, a great deal of remembrance, so that your bodies are never empty of His remembrance in any state, as far as your capacity reaches. And the closing phrase sets the measure at what a person can bear, not beyond it.",
            "bn": "তাবারী প্রথমে সম্বোধনটার ব্যাখ্যা দেন: হে ঈমানদারগণ মানে যারা আল্লাহ ও তাঁর রাসূলকে সত্য বলে মেনেছে। তারপর হুকুম: অন্তর দিয়ে, জবান দিয়ে, অঙ্গপ্রত্যঙ্গ দিয়ে আল্লাহকে স্মরণ কর, খুব বেশি করে। যেন সাধ্যের ভেতরে কোনো অবস্থাতেই তোমাদের দেহ তাঁর জিকির থেকে খালি না থাকে। আর শেষের কথাটি মাপও ঠিক করে দেয়: মানুষ যতটুকু পারে ততটুকু, তার বেশি নয়।"
          },
          {
            "en": "Al-Muyassar keeps at-Tabari's heart, tongue and limbs, and adds acting on His law to its picture of the believers. It then says where the remembrance should go: fill your times with it in the morning and the evening, after the obligatory prayers, and at the things that befall you and the occasions that arise. As-Sa'di names its content. Much remembrance is made of tahlil, tahmid, tasbih and takbir, and of every other word that brings a person near to Allah.",
            "bn": "মুয়াসসারও তাবারীর মতো অন্তর, জবান ও অঙ্গপ্রত্যঙ্গের কথা বলে, আর মু'মিনের পরিচয়ে যোগ করে: যারা তাঁর শরীয়ত মেনে আমল করেছে। তারপর জানায় জিকিরের জায়গা কোথায়। সকালে ও সন্ধ্যায়, ফরয নামাযের পরে, আর জীবনে যা ঘটে ও যে উপলক্ষ আসে তার সময়ে নিজের সময়গুলো আল্লাহর জিকিরে ভরে রাখো। সা'দী বলেন জিকিরে কী থাকে: তাহলীল, তাহমীদ, তাসবীহ, তাকবীর, আর এমন যেকোনো কথা যা আল্লাহর নৈকট্য এনে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Duty With No Measure",
          "bn": "যে ইবাদতের কোনো মাপ নেই"
        },
        "p": [
          {
            "en": "The best-known comment on the verse comes from Ibn 'Abbas (RA); Ibn Kathir gives it through 'Ali ibn Abi Talhah, and al-Baghawi gives it as well. Allah never imposed an obligation without setting it a known limit and then excusing its people when they had a real excuse, except remembrance. For that He set no limit at which it ends, and He excused no one for leaving it. Then Ibn 'Abbas cites 4:103: remember Allah standing, sitting and lying on your sides.",
            "bn": "এ আয়াতের সবচেয়ে পরিচিত ব্যাখ্যাটি ইবন আব্বাস (রাঃ)-এর। ইবন কাসীর তা এনেছেন আলী ইবন আবী তালহার সূত্রে, বাগাভীও এনেছেন। আল্লাহ যত ফরয দিয়েছেন, প্রত্যেকটির একটা জানা সীমা ঠিক করেছেন, আর সত্যিকারের ওজর থাকলে পালনকারীকে ছাড় দিয়েছেন। ব্যতিক্রম শুধু জিকির। এর জন্য তিনি কোনো শেষসীমা রাখেননি, আর তা ছেড়ে দেওয়ার কোনো ওজরও কারও জন্য মানেননি। তারপর ইবন আব্বাস ৪:১০৩ আয়াত পড়েন: দাঁড়িয়ে, বসে ও শুয়ে আল্লাহকে স্মরণ কর।"
          },
          {
            "en": "Ibn Kathir's text carries the report on with a list: by night and by day, on land and at sea, travelling and at home, in wealth and in poverty, in health and in sickness, in secret and in the open, and in every state. Ma'arif al-Qur'an fills the principle in with examples of its own. Prayer has fixed times and counted rak'ahs, fasting a set month, Hajj a set place and season, zakah a set rate. Remembrance, it adds, does not even require ablution.",
            "bn": "ইবন কাসীরের পাঠে বর্ণনাটি একটা তালিকা নিয়ে এগোয়: রাতে ও দিনে, স্থলে ও সাগরে, সফরে ও ঘরে, সচ্ছলতায় ও অভাবে, সুস্থতায় ও অসুস্থতায়, গোপনে ও প্রকাশ্যে, সব অবস্থায়। মাআরিফুল কুরআন নিজের উদাহরণ দিয়ে নীতিটা বুঝিয়ে দেয়। নামাযের সময় বাঁধা, রাকআতও গোনা। রোযার জন্য নির্দিষ্ট মাস, হজ্জের জন্য নির্দিষ্ট জায়গা ও মৌসুম, যাকাতের নির্দিষ্ট হার। জিকিরের বেলায় এসবের কিছুই নেই, তার জন্য অযুরও শর্ত নেই।"
          },
          {
            "en": "The texts differ on a single phrase. Al-Baghawi's wording excuses no one except a person overcome in his reason, and al-Qurtubi's has the same sense: no one is excused for leaving it except someone whose mind has been overcome. Ibn Kathir's Arabic reads instead overcome in leaving it, without naming the mind. Al-Qurtubi also gives reasons. Allah left it without limit because it is easy for the servant, and it was because its reward is so great, he says, that Ibn 'Abbas spoke as he did.",
            "bn": "একটি শব্দবন্ধে পাঠগুলোর মধ্যে তফাত আছে। বাগাভীর পাঠে ছাড় পায় শুধু সে, যার বুদ্ধি-বিবেক লোপ পেয়েছে। কুরতুবীর পাঠেও একই কথা: যার আকল আচ্ছন্ন হয়ে গেছে, সে ছাড়া জিকির ছাড়ার ওজর কারও নেই। ইবন কাসীরের আরবি পাঠে আকলের উল্লেখ নেই। সেখানে আছে: যে জিকির ছাড়তে বাধ্য হয়েছে। কুরতুবী কারণও বলেন। কাজটা বান্দার জন্য সহজ, তাই আল্লাহ এর কোনো সীমা বেঁধে দেননি। আর এর সওয়াব বিশাল বলেই ইবন আব্বাস অমন কথা বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "When Remembrance Counts as Much",
          "bn": "কখন জিকিরকে বেশি বলা যায়"
        },
        "p": [
          {
            "en": "How much is much? Al-Baghawi reports Mujahid's answer in a few words: much remembrance is that you never forget Him. That turns a quantity into a state. The list al-Baghawi carries inside Ibn 'Abbas's report points the same way: by night and by day, on land and at sea, in health and in sickness, in private and in public. The measure is whether the heart ever lets go of Allah, close to at-Tabari's body never left empty of His remembrance.",
            "bn": "বেশি মানে কতটা? বাগাভী মুজাহিদের জবাব আনেন অল্প কথায়: বেশি জিকির হলো তাঁকে কখনো না ভোলা। এতে সংখ্যার প্রশ্নটা অবস্থার প্রশ্ন হয়ে যায়। ইবন আব্বাসের বর্ণনার ভেতরে বাগাভী যে তালিকা রাখেন, সেটিও একই দিকে ইশারা করে: রাতে ও দিনে, স্থলে ও সাগরে, সুস্থতায় ও অসুস্থতায়, গোপনে ও প্রকাশ্যে। মাপকাঠি হলো, অন্তর কখনো আল্লাহকে ছেড়ে দেয় কি না। তাবারীর সেই কথার সঙ্গে এর মিল স্পষ্ট: দেহ যেন কখনো তাঁর জিকির থেকে খালি না থাকে।"
          },
          {
            "en": "Al-Qurtubi records a second view, introduced with it is said, that measures by sincerity rather than by count. Much remembrance is what flows from the heart with sincerity; little remembrance is what falls under the rule of hypocrisy, like remembrance with the tongue alone. On this view a person could repeat many phrases and still be remembering little, if the heart was absent. Al-Qurtubi neither adopts nor rejects it. He sets it after Ibn 'Abbas, and the two stand side by side in his text.",
            "bn": "কুরতুবী 'বলা হয়' বলে আরেকটি মত আনেন। এই মত গোনে না, মাপে ইখলাস দিয়ে। অন্তর থেকে খাঁটি নিয়তে যে জিকির বেরোয়, সেটাই বেশি জিকির। আর যা মুনাফেকির হুকুমে পড়ে, যেমন শুধু মুখে মুখে জিকির, সেটা কম। এই মতে কেউ অনেক শব্দ আওড়েও কম জিকিরকারী থেকে যেতে পারে, যদি তার অন্তর সেখানে না থাকে। কুরতুবী মতটিকে গ্রহণও করেননি, বাতিলও করেননি। ইবন আব্বাসের কথার পরে রেখে দিয়েছেন, দুটি তাঁর পাঠে পাশাপাশি আছে।"
          },
          {
            "en": "As-Sa'di sets the floor. The least of it, he says, is that a person keeps the morning and evening litanies, the remembrances after the five prayers, and those said at what befalls him and the occasions that arise. Beyond that it ought to be kept up at all times and in every state. He calls it a worship by which the doer gets ahead while he is at rest. It calls to the love and knowledge of Allah, helps towards good, and holds the tongue back from ugly speech.",
            "bn": "সা'দী সর্বনিম্ন সীমাটা দেখিয়ে দেন। অন্তত এটুকু যেন থাকে: সকাল-সন্ধ্যার ওযীফা, পাঁচ ওয়াক্ত নামাযের পরের জিকির, আর জীবনে কিছু ঘটলে বা কোনো উপলক্ষ এলে যে জিকির পড়া হয়। এর ওপরে সব সময়, সব অবস্থায় তা চালিয়ে যাওয়া উচিত। তাঁর ভাষায়, এ এমন ইবাদত যা দিয়ে আমলকারী আরাম করতে করতেই অন্যদের ছাড়িয়ে যায়। জিকির আল্লাহর মহব্বত আর তাঁর পরিচয়ের দিকে ডাকে, ভালো কাজে সাহায্য করে, আর জবানকে খারাপ কথা থেকে বিরত রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Narrations Ibn Kathir Brings",
          "bn": "ইবন কাসীরের আনা দুটি হাদীস"
        },
        "p": [
          {
            "en": "Ibn Kathir's first hadith is from Abu ad-Darda' (RA). He gives it from Imam Ahmad and notes that at-Tirmidhi and Ibn Majah have it too; Ma'arif al-Qur'an repeats it from him. At-Tirmidhi's wording (3377): the Prophet ﷺ said, “Should I not inform you of the best of your deeds, and the purest of them with your Master, and the highest of them in your ranks, and what is better for you than spending gold and silver, and better for you than meeting your enemy and striking their necks, and they strike your necks?” They said, “Of course.” He said, “The remembrance of Allah.”",
            "bn": "ইবন কাসীরের প্রথম হাদীসটি আবুদ দারদা (রাঃ) থেকে। তিনি তা ইমাম আহমাদের সূত্রে এনেছেন এবং জানিয়েছেন, তিরমিযী ও ইবন মাজাহতেও আছে। মাআরিফুল কুরআন তাঁর বরাতেই হাদীসটি উদ্ধৃত করে। তিরমিযীর ৩৩৭৭ নম্বরের পাঠ এই: নবী ﷺ বললেন, “আমি কি তোমাদের জানাব না, তোমাদের সবচেয়ে উত্তম আমল কোনটি, তোমাদের মালিকের কাছে সবচেয়ে পবিত্র কোনটি, তোমাদের মর্যাদা সবচেয়ে উঁচু করে কোনটি? যা সোনা-রুপা খরচ করার চেয়েও ভালো, আর শত্রুর মুখোমুখি হয়ে তোমরা তাদের গর্দানে আঘাত করবে, তারা তোমাদের গর্দানে আঘাত করবে, তার চেয়েও ভালো?” তারা বললেন, “অবশ্যই।” তিনি বললেন, “আল্লাহ তাআলার জিকির।”"
          },
          {
            "en": "The narration ends with a remark of Mu'adh ibn Jabal (RA): there is nothing that brings more salvation from the punishment of Allah than the remembrance of Allah. At-Tirmidhi gives the hadith no grade. He notes only that some transmitted it with this chain and some transmitted it mursal. Ibn Kathir quotes that note and adds that Ahmad has it through Ziyad, as a report reaching him from Mu'adh. Further reports he cites from Ahmad and at-Tabarani are left aside here.",
            "bn": "বর্ণনার শেষে মুআয ইবন জাবাল (রাঃ)-এর একটি কথা আছে: আল্লাহর আযাব থেকে বাঁচাতে আল্লাহর জিকিরের চেয়ে কার্যকর আর কিছু নেই। তিরমিযী হাদীসটির কোনো মান উল্লেখ করেননি। তিনি শুধু জানিয়েছেন, কেউ কেউ এটি এই সনদেই বর্ণনা করেছেন, আর কেউ কেউ মুরসাল হিসেবে। ইবন কাসীর তিরমিযীর এই মন্তব্য উদ্ধৃত করেন এবং যোগ করেন, আহমাদেও যিয়াদের সূত্রে হাদীসটি আছে, মুআয (রাঃ) থেকে তাঁর কাছে পৌঁছানো বর্ণনা হিসেবে। আহমাদ ও তাবারানী থেকে তাঁর আনা অন্য বর্ণনাগুলো এখানে বাদ রাখা হলো।"
          },
          {
            "en": "The second is from 'Abdullah ibn Busr (RA). Ibn Kathir gives Ahmad's fuller version, in which two Bedouins come with questions, and says at-Tirmidhi and Ibn Majah recorded its second part. That part is about a man who asked for one thing he could hold on to, and its topic is the remembrance of Allah. At-Tirmidhi (3375) grades it hasan gharib from this route, so it is only mentioned here, without its words, and nothing in this reflection is built on it.",
            "bn": "দ্বিতীয় হাদীসটি আবদুল্লাহ ইবন বুসর (রাঃ) থেকে। ইবন কাসীর আহমাদের পূর্ণ বর্ণনাটি আনেন, যেখানে দুজন বেদুইন এসে প্রশ্ন করে। তিনি জানান, তিরমিযী ও ইবন মাজাহ এর দ্বিতীয় অংশটি এনেছেন। সেই অংশ এমন এক ব্যক্তিকে নিয়ে, যিনি আঁকড়ে ধরার মতো একটি জিনিস চেয়েছিলেন; এর বিষয় আল্লাহর জিকির। তিরমিযী (৩৩৭৫) একে এই সূত্রে হাসান গরীব বলেছেন। তাই এখানে শুধু এর উল্লেখ রইল, শব্দগুলো নয়, আর এই আলোচনার কোনো কথা এর উপর দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Glorify: Words or Prayer?",
          "bn": "তাসবীহ: মুখের কথা, না নামায?"
        },
        "p": [
          {
            "en": "The second verse turns to a particular remembrance: wa-sabbihuhu, glorify Him, declare Him free of every flaw. Al-Qurtubi's first gloss keeps it on the tongue: occupy your tongues, in most of your states, with tasbih, tahlil, tahmid and takbir. He quotes Mujahid that these are words said by the person in purity, by whoever has broken his ablution and by whoever is in major impurity. Al-Baghawi has Mujahid list them: subhan Allah, al-hamdu lillah, la ilaha illa-llah, Allahu akbar, and la hawla wa la quwwata illa billah, with tasbih standing for its sisters.",
            "bn": "দ্বিতীয় আয়াত নির্দিষ্ট এক ধরনের জিকিরের দিকে যায়: ওয়া সাব্বিহূহু, তাঁর তাসবীহ কর, ঘোষণা কর যে তিনি সব ত্রুটির ঊর্ধ্বে। কুরতুবীর প্রথম ব্যাখ্যা একে মুখের কাজ হিসেবেই রাখে: বেশির ভাগ অবস্থায় জবানকে তাসবীহ, তাহলীল, তাহমীদ ও তাকবীরে ব্যস্ত রাখো। তিনি মুজাহিদের কথা আনেন যে, এই বাক্যগুলো পবিত্র অবস্থায় থাকা লোক বলতে পারে, অযুহীন লোকও বলতে পারে, গোসল ফরয হওয়া লোকও বলতে পারে। বাগাভীর বর্ণনায় মুজাহিদ বাক্যগুলোর নাম বলেন: সুবহানাল্লাহ, আলহামদুলিল্লাহ, লা ইলাহা ইল্লাল্লাহ, আল্লাহু আকবার, লা হাওলা ওয়ালা কুওয়াতা ইল্লা বিল্লাহ। তাসবীহ শব্দটি এখানে তার সব সঙ্গীর প্রতিনিধি।"
          },
          {
            "en": "The other reading is prayer. At-Tabari glosses the verse that way alone: pray to Him in the early morning, the dawn prayer, and in the late afternoon, the 'asr prayer. Al-Baghawi puts it first: sabbihuhu means pray to Him. Al-Qurtubi records it with it is said, and gives its basis, that prayer is itself called tasbih; he also records a view that it means call upon Him. For some, then, the verse names words said at two times, and for others it names prayers. The texts keep both readings.",
            "bn": "আরেকটি ব্যাখ্যা হলো নামায। তাবারী আয়াতটির শুধু এই ব্যাখ্যাই দেন: ভোরে তাঁর জন্য ফজরের নামায পড়ো, আর বিকেলে আসরের নামায। বাগাভী এটাকেই প্রথমে রাখেন: সাব্বিহূহু মানে তাঁর জন্য নামায পড়ো। কুরতুবী 'বলা হয়' বলে মতটি আনেন এবং এর ভিত্তিও জানান: নামাযকেও তাসবীহ বলা হয়। তিনি আরেকটি মতও উল্লেখ করেন, যে এর অর্থ তাঁকে ডাকো। ফলে কারও কাছে আয়াতটি দুই সময়ের জিকিরের কথা বলে, কারও কাছে নামাযের কথা। তাফসীরগুলো দুটি ব্যাখ্যাই রেখে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Morning, Which Evening",
          "bn": "কোন সকাল, কোন সন্ধ্যা"
        },
        "p": [
          {
            "en": "Bukrah is the early morning; asil, al-Qurtubi says, is the late afternoon, 'ashiyy. Those who read the verse as prayer differ on which prayers. Qatadah and at-Tabari, in al-Qurtubi's report, name the dawn and 'asr prayers, while al-Qurtubi also writes that fajr, maghrib and 'isha were singled out because they adjoin the edges of the night. Al-Kalbi, in al-Baghawi, makes asil cover zuhr, 'asr, maghrib and 'isha. And al-Qurtubi notes that the verse is Madinan, so it cannot support the claim, from a report he calls weak, that prayer was first prescribed as two prayers at the ends of the day.",
            "bn": "বুকরা মানে ভোরবেলা। কুরতুবী বলেন, আসীল হলো দিনের শেষভাগ, আশিয়্য। যারা আয়াতটিকে নামায অর্থে নেন, তাঁরা আবার কোন নামায তা নিয়ে ভিন্নমত পোষণ করেন। কুরতুবীর বর্ণনায় কাতাদা ও তাবারী বলেন ফজর ও আসরের কথা। কুরতুবী এ-ও লেখেন, ফজর, মাগরিব ও এশাকে আলাদা করে বলা হয়েছে, কারণ এগুলো রাতের দুই প্রান্তের সঙ্গে লাগোয়া। বাগাভীর বর্ণনায় কালবী আসীলের মধ্যে যোহর, আসর, মাগরিব ও এশা সবই ধরেন। কুরতুবী আরও বলেন, আয়াতটি মাদানী। তাই কেউ যদি দাবি করে যে নামায প্রথমে দিনের দুই প্রান্তে দুই ওয়াক্ত ফরয হয়েছিল, এ আয়াত তার পক্ষে যায় না। ওই দাবির বর্ণনাকে তিনি দুর্বল বলেছেন।"
          },
          {
            "en": "Those who read it as words keep the plain times. Ibn Kathir says at the morning and the evening, and sets it beside 30:17 and 30:18: so glorify Allah when you reach the evening and when you reach the morning. As-Sa'di says the beginning of the day and its end, for their merit, their honour and the ease of work in them. Ma'arif al-Qur'an allows two readings: morning and evening as a figure for all time, or named to stress remembrance at hours of greater blessing, while dhikr itself is bound to no hour.",
            "bn": "যারা একে জিকিরের বাক্য অর্থে নেন, তাঁরা সময় দুটি সোজা অর্থেই রাখেন। ইবন কাসীর বলেন, সকালে ও সন্ধ্যায়। এর পাশে তিনি রাখেন ৩০:১৭ ও ৩০:১৮ আয়াত: অতএব আল্লাহর তাসবীহ কর যখন তোমরা সন্ধ্যায় পৌঁছাও আর যখন সকালে পৌঁছাও। সা'দী বলেন, দিনের শুরু আর শেষ। কারণ এ দুই সময়ের ফযীলত আছে, মর্যাদা আছে, আর এ সময়ে আমল করাও সহজ। মাআরিফুল কুরআন দুই রকম পড়ার সুযোগ রাখে। হয়তো সকাল-সন্ধ্যা মানে রূপকভাবে সারাক্ষণ। নয়তো এ দুই সময়ের বরকত বেশি বলে জোর দিতেই নাম নেওয়া হয়েছে। জিকির নিজে কোনো সময়ে বাঁধা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "When He Sends Blessings",
          "bn": "যখন তিনি রহমত পাঠান"
        },
        "p": [
          {
            "en": "Ibn 'Abbas's report ends with a promise. In Ibn Kathir's text, after the words and glorify Him morning and evening, it says: if you do that, He and His angels will send blessings upon you. That is the next verse, 33:43: He it is who sends blessings upon you, and His angels, to bring you out of darkness into light. Ibn Kathir reads 33:43 as encouragement to remember: He will remember you, so remember Him. He sets it beside 2:152, remember Me and I will remember you.",
            "bn": "ইবন আব্বাসের বর্ণনা শেষ হয় একটি প্রতিশ্রুতিতে। ইবন কাসীরের পাঠে 'সকাল-সন্ধ্যায় তাঁর তাসবীহ কর' কথাটির পরেই আছে: তোমরা এটা করলে তিনি নিজে ও তাঁর ফেরেশতারা তোমাদের ওপর সালাত পাঠাবেন। এটাই পরের আয়াত ৩৩:৪৩: তিনিই তোমাদের ওপর সালাত পাঠান, তাঁর ফেরেশতারাও, যেন তোমাদের অন্ধকার থেকে আলোতে বের করে আনেন। ইবন কাসীর ৩৩:৪৩ আয়াতকে জিকিরের প্রতি উৎসাহ হিসেবে পড়েন: তিনি তোমাদের স্মরণ করবেন, তাই তোমরা তাঁকে স্মরণ কর। এর পাশে তিনি রাখেন ২:১৫২ আয়াত: তোমরা আমাকে স্মরণ কর, আমিও তোমাদের স্মরণ করব।"
          },
          {
            "en": "On what Allah's salah means, Ibn Kathir reports two sayings: His praise of His servant before the angels, which he says al-Bukhari recorded from Abu al-'Aliyah, and mercy, which others said. He sees no contradiction between them. The angels' salah is their supplication and their asking forgiveness for the believers, as in 40:7. The darkness, he says, is ignorance and misguidance, and the light is guidance and certainty. On 33:44 he takes the greeting salam as Allah's own, citing 36:58, and reports that Qatadah read it as the believers greeting each other.",
            "bn": "আল্লাহর সালাতের অর্থ নিয়ে ইবন কাসীর দুটি কথা আনেন। এক, ফেরেশতাদের সামনে বান্দার প্রশংসা করা; তিনি জানান, বুখারী এটি আবুল আলিয়া থেকে উদ্ধৃত করেছেন। দুই, রহমত, যা অন্যরা বলেছেন। তাঁর মতে দুই কথার মধ্যে কোনো বিরোধ নেই। ফেরেশতাদের সালাত হলো মু'মিনদের জন্য তাদের দোয়া ও ক্ষমাপ্রার্থনা, যেমন ৪০:৭ আয়াতে। তিনি বলেন, অন্ধকার মানে অজ্ঞতা ও গোমরাহি, আর আলো মানে হিদায়াত ও ইয়াকীন। ৩৩:৪৪ আয়াতের সালামকে তিনি আল্লাহর পক্ষ থেকে অভিবাদন ধরেন, দলিল ৩৬:৫৮। আর জানান, কাতাদা একে মু'মিনদের পরস্পরের অভিবাদন হিসেবে পড়েছেন।"
          },
          {
            "en": "So the passage moves from command to answer. The believers are told to remember much and to glorify Him at both ends of the day, and the next verse tells them who has been sending blessings on them. Two nearby verses share the thread. 33:21 names those who hope in Allah and the Last Day and remember Allah much as the ones for whom the Messenger is an excellent pattern. And 33:45 turns to the Prophet ﷺ himself, sent as a witness, a bringer of good tidings and a warner.",
            "bn": "এভাবে অংশটি হুকুম থেকে জবাবের দিকে এগোয়। মু'মিনদের বলা হলো বেশি বেশি জিকির করতে, দিনের দুই প্রান্তে তাঁর তাসবীহ করতে। আর পরের আয়াত জানিয়ে দেয়, কে তাদের ওপর সালাত পাঠিয়ে আসছেন। কাছের দুটি আয়াতেও একই সুতো আছে। ৩৩:২১ আয়াত বলে, রাসূল উত্তম আদর্শ তাদের জন্য, যারা আল্লাহ ও আখিরাতের আশা রাখে এবং আল্লাহকে বেশি স্মরণ করে। আর ৩৩:৪৫ আয়াত ফেরে নবী ﷺ-এর দিকে, যাঁকে পাঠানো হয়েছে সাক্ষী, সুসংবাদদাতা ও সতর্ককারী হিসেবে।"
          }
        ]
      }
    ]
  },
  "33:44": {
    "sections": [
      {
        "h": {
          "en": "Mercy Carried Into the Next Life",
          "bn": "আখিরাতে পৌঁছানো রহমত"
        },
        "p": [
          {
            "en": "The verse is eight Arabic words: tahiyyatuhum yawma yalqawnahu salam, wa-a'adda lahum ajran kariman. Their greeting on the day they meet Him is peace, and He has prepared for them a noble reward. The verse before it, 33:43, closes by saying that He is ever merciful to the believers. As-Sa'di reads this verse as the same mercy carried into the next life. His mercy to them in the Hereafter, he writes, is the greatest mercy and the best reward, and that is why Allah said these words.",
            "bn": "আয়াতটিতে আরবি শব্দ আটটি: তাহিয়্যাতুহুম ইয়াওমা ইয়ালকাওনাহু সালাম, ওয়া আআদ্দা লাহুম আজরান কারীমা। যেদিন তারা তাঁর সঙ্গে সাক্ষাৎ করবে, সেদিন তাদের অভিবাদন হবে সালাম, আর তিনি তাদের জন্য তৈরি রেখেছেন সম্মানজনক প্রতিদান। আগের আয়াত ৩৩:৪৩ শেষ হয়েছে এ কথায় যে তিনি মুমিনদের প্রতি পরম দয়ালু। সা'দীর চোখে এ আয়াতে সেই রহমতই আখিরাতে গিয়ে পৌঁছেছে। তিনি লেখেন, আখিরাতে তাদের প্রতি আল্লাহর রহমত সবচেয়ে বড় রহমত, সবচেয়ে ভালো প্রতিদান। আর এ জন্যই আল্লাহ কথাগুলো বলেছেন।"
          },
          {
            "en": "Al-Qurtubi makes the same join in the first view he lists. Allah was merciful to the believers, so He makes them safe from His punishment on the Day of Resurrection, and that is the day they meet Him. Ma'arif al-Qur'an ties the greeting to the blessing Allah sends on the believers in 33:43 and calls it an explanation of that blessing. So the two verses can be read as one care at two stages. In this life it brings people out of darkness into light. In the next it meets them with a word.",
            "bn": "কুরতুবী প্রথম যে মতটি আনেন, তাতেও এই যোগসূত্র আছে। আল্লাহ মুমিনদের প্রতি দয়ালু, তাই কিয়ামতের দিন তিনি তাদের নিজের আযাব থেকে নিরাপদ রাখবেন, আর সেদিনই তারা তাঁর সঙ্গে সাক্ষাৎ করবে। ৩৩:৪৩ আয়াতে আল্লাহ মুমিনদের উপর যে রহমত পাঠান, মাআরিফুল কুরআন এই সালামকে তারই ব্যাখ্যা বলে। দুটি আয়াতকে তাই একই যত্নের দুই ধাপ হিসেবে পড়া যায়। দুনিয়ায় সে যত্ন মানুষকে অন্ধকার থেকে আলোতে আনে। আখিরাতে তা একটি শব্দ নিয়ে তাদের সামনে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Speaks the Greeting?",
          "bn": "সালামটা কে দেবেন?"
        },
        "p": [
          {
            "en": "Their greeting could be a greeting they receive or a greeting they give, and the commentators differ. Ibn Kathir says the apparent meaning, and Allah knows best, is a greeting from Allah: on the day they meet Him, He greets them with peace. He supports it with 36:58, peace, a word from a merciful Lord. Al-Baghawi says the same, that Allah greets them. Al-Muyassar also speaks of the greeting of these believers from Allah in the Garden. The reflection on 36:58 treats that verse in full.",
            "bn": "তাদের অভিবাদন বলতে তারা যে সালাম পাবে তা-ও হতে পারে, যে সালাম দেবে তা-ও হতে পারে। এখানেই তাফসীরকারদের মত আলাদা। ইবন কাসীর বলেন, বাহ্যত অর্থ হলো আল্লাহর পক্ষ থেকে সালাম, আর আল্লাহই ভালো জানেন: যেদিন তারা তাঁর সঙ্গে সাক্ষাৎ করবে, তিনি তাদের সালাম দেবেন। দলিল হিসেবে তিনি আনেন ৩৬:৫৮, পরম দয়ালু রবের পক্ষ থেকে বলা কথা, সালাম। বাগাভীও বলেন, আল্লাহ তাদের সালাম দেবেন। মুয়াসসারের কথাও তা-ই: জান্নাতে আল্লাহর পক্ষ থেকে এই মুমিনদের অভিবাদন। ৩৬:৫৮ আয়াতের পুরো আলোচনা আছে সেই আয়াতের লেখায়।"
          },
          {
            "en": "At-Tabari reads it the other way. It is the greeting of these believers in the Garden on the Day of Resurrection, he says, and they say it to each other. He rests this on Qatada, whose words he gives with a chain: the greeting of the people of the Garden is peace. Ibn Kathir reports this as Qatada's view and at-Tabari's choice. Then, though he prefers the other reading, he adds that 10:10 might be brought as evidence, where it is said of the people of the Garden that their greeting in it is peace.",
            "bn": "তাবারী পড়েন উল্টো দিক থেকে। তিনি বলেন, এ হলো কিয়ামতের দিন জান্নাতে এই মুমিনদের অভিবাদন, যা তারা একে অন্যকে বলবে। তাঁর ভরসা কাতাদার কথায়, যা তিনি সনদসহ আনেন: জান্নাতবাসীদের অভিবাদন সালাম। ইবন কাসীর জানান, এটা কাতাদার মত, আর তাবারী এটাই বেছে নিয়েছেন। নিজে অন্য অর্থটিকে এগিয়ে রাখলেও তিনি যোগ করেন যে ১০:১০ আয়াত এখানে দলিল হিসেবে আনা যেতে পারে। সেখানে জান্নাতবাসীদের সম্পর্কে বলা হয়েছে, জান্নাতে তাদের অভিবাদন হবে সালাম।"
          },
          {
            "en": "A third view appears in al-Baghawi, introduced only with it is said: the angels greet them and give them good news when they come out of their graves. Ma'arif al-Qur'an, reporting those who place the meeting at the entry to Paradise, has the greeting come from Allah and from the angels too. Al-Qurtubi sets down both main views, the believers to one another and Allah to them, and chooses neither. The difference is left standing here as well. On each of these views the word is the same, and so are the people who hear it.",
            "bn": "তৃতীয় একটি মত আছে বাগাভীর তাফসীরে, শুধু 'বলা হয়' কথাটি দিয়ে: তারা যখন কবর থেকে বের হবে, ফেরেশতারা তাদের সালাম দেবেন আর সুসংবাদ শোনাবেন। যাঁরা এই সাক্ষাৎকে জান্নাতে ঢোকার সময়ের বলে মনে করেন, তাঁদের মত তুলে ধরে মাআরিফুল কুরআন বলে, সালাম আসবে আল্লাহর পক্ষ থেকে, ফেরেশতাদের পক্ষ থেকেও। কুরতুবী প্রধান দুটি মতই লেখেন, মুমিনরা একে অন্যকে আর আল্লাহ তাদেরকে, কিন্তু কোনোটি বেছে নেন না। এখানেও মতভেদটি যেমন আছে তেমনই থাকল। প্রতিটি মতেই শব্দ একটাই, আর যারা শুনবে তারাও একই মানুষ।"
          }
        ]
      },
      {
        "h": {
          "en": "When Does the Meeting Happen?",
          "bn": "সাক্ষাৎটা কখন হবে?"
        },
        "p": [
          {
            "en": "The verse names a day without fixing it, and here too there is more than one reading. At-Tabari says the Day of Resurrection, in the Garden. Al-Qurtubi has the Day of Resurrection after the entry into the Garden, gives that sense to az-Zajjaj, and says he cited the words their greeting in it is peace, which are from 10:10. Al-Muyassar also places the meeting in the Garden. Al-Baghawi explains what meeting means: they see Allah. As-Sa'di counts the sight of Him among the mercies of the Hereafter, next to hearing His speech.",
            "bn": "আয়াতে একটি দিনের কথা আছে, কিন্তু দিনটা ঠিক কবে তা বলা নেই। এখানেও একাধিক মত পাওয়া যায়। তাবারী বলেন, কিয়ামতের দিন, জান্নাতে। কুরতুবীর লেখায় আছে, কিয়ামতের দিন জান্নাতে ঢোকার পরে। এ অর্থ তিনি যাজ্জাজের বলে জানান, যিনি দলিল দিয়েছেন ১০:১০ আয়াতের এই কথা দিয়ে যে সেখানে তাদের অভিবাদন সালাম। মুয়াসসারও সাক্ষাৎটিকে জান্নাতেই রাখে। আর সাক্ষাৎ মানে কী, তা বলেন বাগাভী: তারা আল্লাহকে দেখবে। আখিরাতের রহমত গুনতে গিয়ে সা'দী আল্লাহকে দেখার কথা রাখেন তাঁর কথা শোনার পাশেই।"
          },
          {
            "en": "Al-Qurtubi notes that the difference turns on the pronoun in yalqawnahu, they meet Him. Some take it as Allah. Others take it as the angel of death, so that the day becomes each believer's own last day. Ma'arif al-Qur'an gathers the opinions into three: the Day of Judgement, which it gives from Imam Raghib; the entry into Paradise; and the day of death, when a person leaves this world to be present before Allah. It then says that the word meeting is true of all three, that peace is sent on each occasion, and that there is no contradiction.",
            "bn": "কুরতুবী ধরিয়ে দেন, মতভেদটা দাঁড়িয়ে আছে ইয়ালকাওনাহু শব্দের সর্বনামের উপর: তারা কার সঙ্গে সাক্ষাৎ করবে? কারও মতে আল্লাহর সঙ্গে। কারও মতে মৃত্যুর ফেরেশতার সঙ্গে, তখন দিনটি হয়ে যায় প্রত্যেক মুমিনের নিজের শেষ দিন। মাআরিফুল কুরআন মতগুলোকে তিনটি ভাগে সাজায়। প্রথমটি কিয়ামতের দিন, যা সে ইমাম রাগিবের সূত্রে আনে। দ্বিতীয়টি জান্নাতে ঢোকার সময়। তৃতীয়টি মৃত্যুর দিন, যখন মানুষ দুনিয়া ছেড়ে আল্লাহর সামনে হাজির হয়। তারপর সে বলে, সাক্ষাৎ শব্দটি তিনটি জায়গাতেই খাটে, তিন সময়েই সালাম পাঠানো হয়, তাই এখানে কোনো বিরোধ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Peace at the Last Breath",
          "bn": "শেষ নিঃশ্বাসে সালাম"
        },
        "p": [
          {
            "en": "The reading about death comes from two Companions. From al-Bara' ibn 'Azib (RA), al-Qurtubi and al-Baghawi both relate that the verse speaks of meeting the angel of death, who does not take the soul of a believer without greeting him with peace. From Ibn Mas'ud (RA), al-Baghawi relates that when the angel of death comes to take the believer's soul, he tells him that his Lord sends him peace; Ma'arif al-Qur'an has it too. These are the words of Companions, not of the Prophet ﷺ, and the commentaries read here name no collection and give no grading for them.",
            "bn": "মৃত্যুর সময়ের এই অর্থ এসেছে দুজন সাহাবী থেকে। বারা ইবন আযিব (রাঃ) থেকে কুরতুবী আর বাগাভী দুজনেই বর্ণনা করেন যে আয়াতে মৃত্যুর ফেরেশতার সঙ্গে সাক্ষাতের কথা বলা হয়েছে, যিনি সালাম না দিয়ে কোনো মুমিনের রূহ কবজ করেন না। ইবন মাসউদ (রাঃ) থেকে বাগাভী বর্ণনা করেন, মৃত্যুর ফেরেশতা মুমিনের রূহ নিতে এসে তাকে জানান যে তার রব তাকে সালাম পাঠিয়েছেন। মাআরিফুল কুরআনেও কথাটি আছে। এগুলো সাহাবীদের কথা, নবী ﷺ-এর নয়। এখানে পড়া তাফসীরগুলো এসবের জন্য কোনো হাদীসগ্রন্থের নাম বা মান জানায়নি।"
          },
          {
            "en": "A sound narration touches the same moment, though it is general and none of these commentaries attaches it to this verse. Al-Bukhari (6507) records from 'Ubada ibn as-Samit (RA) that the Prophet ﷺ spoke of loving to meet Allah. When one of his wives said that they disliked death, he explained that he meant something else: as death comes to a believer, he is given good news of Allah's pleasure, and then nothing is dearer to him than what lies ahead. The reflection on 56:89 quotes Muslim's version from 'A'isha (RA). Neither mentions a greeting, but both place good news at that hour.",
            "bn": "একটি সহীহ হাদীস এই মুহূর্তের কথাই বলে, তবে সেটি সাধারণ বর্ণনা, এ তাফসীরগুলোর কোনোটি তাকে এ আয়াতের সঙ্গে জোড়েনি। বুখারী (৬৫০৭) উবাদা ইবন সামিত (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ আল্লাহর সঙ্গে সাক্ষাৎ ভালোবাসার কথা বলেছিলেন। তাঁর এক স্ত্রী বললেন, মৃত্যু তো আমাদের অপছন্দ। তিনি বুঝিয়ে দিলেন, কথাটা তা নয়। মুমিনের মৃত্যু যখন আসে, তাকে আল্লাহর সন্তুষ্টির সুসংবাদ দেওয়া হয়, তখন সামনে যা আছে তার চেয়ে প্রিয় তার কাছে আর কিছু থাকে না। আয়েশা (রাঃ) থেকে মুসলিমের বর্ণনাটি ৫৬:৮৯ আয়াতের আলোচনায় উদ্ধৃত আছে। কোনোটিতেই সালামের কথা নেই, তবে দুটিতেই সেই সময়ে সুসংবাদের কথা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Safe From What?",
          "bn": "কোন ভয় থেকে নিরাপত্তা?"
        },
        "p": [
          {
            "en": "At-Tabari unfolds the word as the believers' own speech: safety for us and for you, now that we have entered here, from Allah ever punishing us with the Fire. Al-Qurtubi's wording of that view is close, safety for us and for you from the punishment of Allah. Read this way, salam is more than a courtesy. It says that the danger they feared most is behind them, and each tells the other so. Two people who once worried about the same end now give each other the news that it did not come.",
            "bn": "তাবারী শব্দটিকে খুলে দেখান মুমিনদের মুখের কথা হিসেবে: আমরা এখানে ঢুকে পড়েছি, তাই আল্লাহ আমাদের আর কখনো আগুনের আযাব দেবেন না, এ নিরাপত্তা আমাদেরও, তোমাদেরও। কুরতুবীও এ মতটি কাছাকাছি ভাষায় আনেন: আল্লাহর আযাব থেকে আমাদেরও নিরাপত্তা, তোমাদেরও। এভাবে পড়লে সালাম শুধু ভদ্রতা থাকে না। যে বিপদকে তারা সবচেয়ে বেশি ভয় পেত তা পেছনে পড়ে গেছে, এ কথাই তারা একে অন্যকে জানায়। একই পরিণতির ভয়ে যে দুজন দিন কাটিয়েছে, তারাই এখন পরস্পরকে খবর দেয় যে সেই পরিণতি আসেনি।"
          },
          {
            "en": "When the greeting is Allah's, the commentators hear the word doing what it says. Al-Baghawi writes that Allah greets them and keeps them safe from every harm. Al-Qurtubi gives two shades: He makes them safe from afflictions, or He gives them the good news of safety from all that is feared. Al-Muyassar sets the two side by side, peace, and security for them from the punishment of Allah. When we say salam to a friend we are asking for a safety we cannot hand over. Here He who says it also gives it.",
            "bn": "সালাম যখন আল্লাহর পক্ষ থেকে, তখন তাফসীরকারদের কথায় শব্দটি নিজের অর্থ নিজেই ঘটিয়ে দেয়। বাগাভী লেখেন, আল্লাহ তাদের সালাম দেন আর সব রকম ক্ষতি থেকে নিরাপদ রাখেন। কুরতুবী দুটি দিক দেখান: তিনি তাদের বিপদ-আপদ থেকে বাঁচিয়ে রাখেন, অথবা ভয়ের সবকিছু থেকে নিরাপত্তার সুসংবাদ দেন। মুয়াসসার দুটি কথা পাশাপাশি রাখে, সালাম, আর আল্লাহর আযাব থেকে তাদের নিরাপত্তা। বন্ধুকে সালাম দিয়ে আমরা এমন নিরাপত্তা চাই, যা নিজের হাতে তুলে দেওয়ার সাধ্য আমাদের নেই। এখানে যিনি সালাম বলছেন, নিরাপত্তা দেওয়ার মালিকও তিনিই।"
          }
        ]
      },
      {
        "h": {
          "en": "One Word Along the Whole Road",
          "bn": "পুরো পথ জুড়ে একটি শব্দ"
        },
        "p": [
          {
            "en": "The commentators bring two other verses here, 36:58 and 10:10. Some further verses, which they do not cite and which are offered only as parallels, use the same word. At 14:23 those who believed and did good are admitted to gardens where their greeting is peace. At 19:62 the people of the Garden hear no idle talk in it, only peace. At 56:25 and 56:26 they hear nothing vain and nothing sinful, only a saying: peace, peace. In these pictures of the Garden, the talk itself has become safe.",
            "bn": "তাফসীরকারেরা এখানে আরও দুটি আয়াত আনেন, ৩৬:৫৮ আর ১০:১০। এর বাইরেও কয়েকটি আয়াতে একই শব্দ আছে। সেগুলো তাঁরা উল্লেখ করেননি, এখানে শুধু মিল দেখানোর জন্য আনা হলো। ১৪:২৩ আয়াতে ঈমানদার ও নেককারদের এমন বাগানে ঢোকানো হয়, যেখানে তাদের অভিবাদন সালাম। ১৯:৬২ আয়াতে জান্নাতবাসীরা সেখানে কোনো বাজে কথা শোনে না, শোনে শুধু সালাম। ৫৬:২৫ ও ৫৬:২৬ আয়াতে তারা অসার কথা শোনে না, গুনাহের কথাও না, শোনে শুধু সালাম, সালাম। জান্নাতের এসব ছবিতে মুখের কথাটাও নিরাপদ হয়ে গেছে।"
          },
          {
            "en": "Angels say it too. At 16:32 they say peace be upon you to good people as they take them in death. At 39:73 the keepers of the Garden say it when its gates stand open, and at 13:23 and 13:24 angels say it to the patient as they come in from every gate. So the Qur'an has the word at death, at the entry and inside the Garden, three of the points where the commentators place the meeting of 33:44. That does not decide whose greeting our verse means. It shows how often this word waits on that road.",
            "bn": "ফেরেশতারাও এ শব্দ বলেন। ১৬:৩২ আয়াতে নেক মানুষদের মৃত্যু দেওয়ার সময় তাঁরা বলেন, তোমাদের উপর সালাম। ৩৯:৭৩ আয়াতে জান্নাতের দরজা যখন খোলা, তখন তার রক্ষীরা সালাম বলেন। ১৩:২৩ ও ১৩:২৪ আয়াতে ফেরেশতারা প্রতিটি দরজা দিয়ে এসে ধৈর্যশীলদের সালাম দেন। তাহলে কুরআনে শব্দটি আছে মৃত্যুর সময়, জান্নাতে ঢোকার মুখে, আবার জান্নাতের ভেতরেও। ৩৩:৪৪ আয়াতের সাক্ষাৎকে তাফসীরকারেরা যেসব জায়গায় রাখেন, এ তিনটি তার মধ্যেই পড়ে। এতে ঠিক হয়ে যায় না যে আমাদের আয়াতে সালামটা কার। তবে বোঝা যায়, ওই পথে এ শব্দ কতবার অপেক্ষা করে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Prepared Already, and Called Noble",
          "bn": "আগেই তৈরি, নাম তার সম্মানজনক"
        },
        "p": [
          {
            "en": "Then comes the second promise: wa-a'adda lahum ajran kariman, and He has prepared for them a noble reward. The verse says has prepared, not will prepare. The same wording of a reward already prepared stands earlier in the surah, at 33:29 for those of the Prophet's ﷺ wives who do good, and at 33:35 for the believing men and women; there the reward is called great. Here it is called karim, noble. The surah has used that adjective once before, for the noble provision promised to his wives at 33:31.",
            "bn": "এরপর দ্বিতীয় প্রতিশ্রুতি: ওয়া আআদ্দা লাহুম আজরান কারীমা, আর তিনি তাদের জন্য তৈরি রেখেছেন সম্মানজনক প্রতিদান। আয়াত বলছে তৈরি রেখেছেন, তৈরি করবেন নয়। তৈরি রাখা প্রতিদানের এই কথা সূরায় আগেও এসেছে। ৩৩:২৯ আয়াতে নবী ﷺ-এর সেই স্ত্রীদের জন্য যাঁরা নেক কাজ করেন, আর ৩৩:৩৫ আয়াতে মুমিন পুরুষ ও নারীদের জন্য। সেখানে প্রতিদানকে বলা হয়েছে মহা প্রতিদান। এখানে বলা হলো কারীম, সম্মানজনক। এ বিশেষণ সূরায় আগে একবারই এসেছে, ৩৩:৩১ আয়াতে, তাঁর স্ত্রীদের জন্য সম্মানজনক রিযিকের প্রতিশ্রুতিতে।"
          },
          {
            "en": "What is it? Qatada's answer, in at-Tabari, is the Garden, and at-Tabari calls it a reward for their obedience to Him in this world. Al-Baghawi and al-Muyassar also say the Garden. Ibn Kathir opens the word out: the Garden and what it holds of food and drink, clothing and homes, spouses, delights and sights, and what no eye has seen, no ear has heard and no human heart has imagined. He names no source for that last phrase here. It matches a hadith in al-Bukhari (3244), whose wording is given in the reflection on 4:67.",
            "bn": "সেটা কী? তাবারীর তাফসীরে কাতাদার উত্তর: জান্নাত। তাবারী বলেন, দুনিয়ায় তারা আল্লাহর যে আনুগত্য করেছে, এ তারই প্রতিদান। বাগাভী আর মুয়াসসারও বলে জান্নাত। ইবন কাসীর কথাটি আরও খুলে বলেন: জান্নাত, আর সেখানকার খাবার ও পানীয়, পোশাক ও ঘরবাড়ি, জীবনসঙ্গী, স্বাদ-আনন্দ আর দেখার মতো দৃশ্য, আর এমন কিছু যা কোনো চোখ দেখেনি, কোনো কান শোনেনি, কোনো মানুষের মনে যার কল্পনাও আসেনি। শেষ কথাটির কোনো সূত্র তিনি এখানে দেননি। বুখারীর একটি হাদীসের (৩২৪৪) সঙ্গে তা মিলে যায়, যার ভাষা আছে ৪:৬৭ আয়াতের আলোচনায়।"
          },
          {
            "en": "As-Sa'di's list begins elsewhere. He names winning the pleasure of their Lord, His greeting, listening to His majestic speech, seeing His beautiful face, and gaining the great reward, whose true nature no one knows except the One who gave it to them. In that list the greeting is no mere welcome at the door before the reward begins. It is counted among the gifts themselves. Whoever thinks of Paradise only as gardens and comfort has left out what as-Sa'di puts first: that Allah is pleased with them, and greets them.",
            "bn": "সা'দীর তালিকা শুরু হয় অন্য জায়গা থেকে। তিনি বলেন রবের সন্তুষ্টি পাওয়ার কথা, তাঁর সালাম, তাঁর মহিমাময় কথা শোনা, তাঁর সুন্দর চেহারা দেখা, আর সেই বিরাট প্রতিদান পাওয়া, যার আসল রূপ কেউ জানে না, জানেন শুধু তিনি যিনি তা দিয়েছেন। এ তালিকায় সালাম মানে প্রতিদান শুরুর আগে দরজায় দাঁড়িয়ে একটু অভ্যর্থনা নয়। সালাম নিজেই একটি উপহার। জান্নাত বলতে যে শুধু বাগান আর আরাম বোঝে, সা'দী যা সবার আগে রেখেছেন সেটাই তার হিসাব থেকে বাদ পড়ে যায়: আল্লাহ তাদের উপর সন্তুষ্ট, আর তিনি তাদের সালাম দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Greeting Him, Then Greeting Others",
          "bn": "আগে তাঁকে, তারপর মানুষকে"
        },
        "p": [
          {
            "en": "None of the commentaries read here attaches a hadith of the Prophet ﷺ to this verse. A general narration brings its two words, greeting and peace, into our daily prayer. Sahih al-Bukhari (7381) has it: Narrated `Abdullah: We used to pray behind the Prophet (ﷺ) and used to say: \"As-Salamu 'Al-Allah. The Prophet (ﷺ) said, \"Allah himself is As-Salam (Name of Allah), so you should say: 'at-Tahiyatu lil-lahi was-sala-watu wattaiyibatu, as-salamu `alaika aiyyuha-n-nabiyyu wa rahmatu-l-lahi wa barakatuhu, as-salamu `alaina wa `ala `ibadi-l-lahi as-salihin. Ashhadu an la ilaha il-lallah, wa ash-hadu anna Muhammadan `abduhu wa rasuluhu.\"'",
            "bn": "এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস জোড়েনি। তবে একটি সাধারণ বর্ণনায় আয়াতের দুটি শব্দ, তাহিয়্যা আর সালাম, আমাদের প্রতিদিনের নামাযে এসে মেলে। সহীহ বুখারীতে (৭৩৮১) আবদুল্লাহ (রাঃ) বলেন: আমরা নবী ﷺ-এর পেছনে নামায পড়তাম আর বলতাম, আসসালামু আলাল্লাহ। নবী ﷺ বললেন, \"আল্লাহ নিজেই আস-সালাম। তোমরা বরং বলো: আত্তাহিয়্যাতু লিল্লাহি ওয়াস সালাওয়াতু ওয়াত্তাইয়্যিবাত, আসসালামু আলাইকা আইয়্যুহান নাবিয়্যু ওয়া রাহমাতুল্লাহি ওয়া বারাকাতুহ, আসসালামু আলাইনা ওয়া আলা ইবাদিল্লাহিস সালিহীন। আশহাদু আল্লা ইলাহা ইল্লাল্লাহ, ওয়া আশহাদু আন্না মুহাম্মাদান আবদুহু ওয়া রাসূলুহ।\""
          },
          {
            "en": "Peace, then, is not something servants wish upon Allah, for He Himself is As-Salam. Greetings are offered to Him, and peace is asked for the Prophet ﷺ, for ourselves and for His righteous servants. Set beside 33:44, the direction is worth noticing. In the prayer it is the servant who brings greetings to Allah. On the day of meeting, in the reading Ibn Kathir prefers, it is Allah who greets the servant. The commentaries read here do not make this link; it is this article's own reflection, offered only as a thought to carry into the next prayer.",
            "bn": "তাহলে সালাম এমন কিছু নয় যা বান্দা আল্লাহর জন্য কামনা করবে, কারণ তিনি নিজেই আস-সালাম। তাহিয়্যা নিবেদন করা হয় তাঁর কাছে, আর সালাম চাওয়া হয় নবী ﷺ-এর জন্য, আমাদের জন্য, তাঁর নেক বান্দাদের জন্য। ৩৩:৪৪ আয়াতের পাশে রাখলে দিকটা চোখে পড়ে। নামাযে বান্দা আল্লাহর কাছে তাহিয়্যা নিয়ে যায়। আর সাক্ষাতের দিন, ইবন কাসীর যে অর্থকে এগিয়ে রাখেন সে অনুযায়ী, আল্লাহ বান্দাকে সালাম দেন। এখানে পড়া তাফসীরগুলো এ সম্পর্ক টানেনি। এটি এ লেখার নিজের ভাবনা, শুধু পরের নামাযে সঙ্গে নেওয়ার মতো একটি কথা।"
          },
          {
            "en": "Ma'arif al-Qur'an closes with a note: from this verse, when Muslims meet, their greeting should be assalamu 'alaykum, whether the older says it to the younger or the younger to the older. That is where the verse comes within reach. The day of meeting is not ours to hurry, but the word is already ours to give. To say it first to someone we have been avoiding, and then to let that person be safe from our tongue and our temper, is a small rehearsal for the day we hope to hear it.",
            "bn": "মাআরিফুল কুরআন শেষে একটি কথা যোগ করে: এ আয়াত থেকে বোঝা যায়, মুসলমানদের দেখা হলে তাদের অভিবাদন হওয়া উচিত আসসালামু আলাইকুম, বড় ছোটকে বলুক বা ছোট বড়কে। আয়াতটি এখানেই আমাদের নাগালে আসে। সাক্ষাতের দিন এগিয়ে আনা আমাদের হাতে নেই, কিন্তু শব্দটি দেওয়া এখনই আমাদের হাতে আছে। যাকে এড়িয়ে চলছি তাকে আগে সালাম দেওয়া, তারপর আমার জবান আর মেজাজ থেকে তাকে নিরাপদ রাখা, এ হলো সেই দিনের ছোট্ট প্রস্তুতি, যেদিন এ শব্দ আমরা নিজেরা শুনতে চাই।"
          }
        ]
      }
    ]
  },
  "33:45": {
    "sections": [
      {
        "h": {
          "en": "A Verse of Honour Amid Trial",
          "bn": "সংকটের ভেতরে এক সম্মানের আয়াত"
        },
        "p": [
          {
            "en": "Sūrat al-Aḥzāb takes its name from the Confederates who besieged Madīnah, and much of it moves through trial — the siege, the slander against the household, the testing of the believers. In the middle of that pressure the address suddenly lifts: Yā ayyuhā an-Nabī, O Prophet. As-Saʿdi notes that what follows is no incidental praise but the very heart of the Messenger's ﷺ mission, its essence and its foundations. When a community is shaken, Allah steadies it by reminding it who stands at its head and what he was sent to be.",
            "bn": "সূরা আল-আহযাব নাম পেয়েছে সেই জোটবদ্ধ শত্রুদের থেকে যারা মদীনা ঘেরাও করেছিল, আর সূরার অনেকটাই চলে পরীক্ষার ভেতর দিয়ে—ঘেরাও, নবীপরিবারের বিরুদ্ধে অপবাদ, ঈমানদারদের কঠিন পরীক্ষা। সেই চাপের মাঝখানেই সম্বোধনটা হঠাৎ উঁচু হয়ে ওঠে: ইয়া আইয়ুহান নাবী, হে নবী। সাদী বলেন, এরপর যা আসে তা নিছক প্রশংসা নয়, বরং রাসূল ﷺ-এর দায়িত্বের একেবারে কেন্দ্র, তার সারমর্ম আর ভিত্তি। কোনো সমাজ যখন কেঁপে ওঠে, আল্লাহ তাকে স্থির করেন এই মনে করিয়ে দিয়ে যে তার শীর্ষে কে দাঁড়িয়ে আছেন আর তাঁকে কী হওয়ার জন্য পাঠানো হয়েছে।"
          },
          {
            "en": "Two verses earlier Allah had said He brings the believers out of darkness into light (33:43); two verses on, He tells the Prophet ﷺ to give the believers glad tidings of great bounty (33:47). Between them sits this naming. At-Tabari reads the whole as Allah speaking directly to Muḥammad ﷺ: We have sent you as a witness, a bearer of good news, a warner. The roles are not titles of rank but a description of work — what this man is in the world.",
            "bn": "দুই আয়াত আগে আল্লাহ বলেছেন, তিনি ঈমানদারদের অন্ধকার থেকে বের করে আলোতে আনেন (৩৩:৪৩); দুই আয়াত পরে তিনি নবী ﷺ-কে বলেন ঈমানদারদের বড় অনুগ্রহের সুসংবাদ দিতে (৩৩:৪৭)। এই দুইয়ের মাঝখানে বসে আছে এই নামকরণ। তাবারী গোটা কথাটিকে পড়েন আল্লাহ সরাসরি মুহাম্মাদ ﷺ-কে বলছেন বলে: আমি তোমাকে পাঠিয়েছি সাক্ষীরূপে, সুসংবাদদাতা আর সতর্ককারীরূপে। এগুলো পদমর্যাদার উপাধি নয়, বরং কাজের বর্ণনা। এই মানুষটি দুনিয়ায় আসলে কী, তারই পরিচয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Offices in One Breath",
          "bn": "এক নিঃশ্বাসে তিন দায়িত্ব"
        },
        "p": [
          {
            "en": "Three words carry three offices: shāhid, a witness; mubashshir, a bringer of glad tidings; nadhīr, a warner. Each is an active participle, naming not a single act but a standing role. The Muyassar links them to what follows in 33:46 — dāʿī ilā Allāh, a caller to Allah by His leave, and sirāj munīr, an illuminating lamp — so the fuller portrait holds five attributes in all. Yet the weight of this verse rests on the first three, which gather the Messenger's ﷺ work toward his people into a single line.",
            "bn": "তিনটি শব্দ বহন করছে তিনটি দায়িত্ব: শাহিদ, একজন সাক্ষী; মুবাশশির, সুসংবাদদাতা; নাযীর, সতর্ককারী। প্রতিটি কর্তৃবাচক বিশেষণ, যা কোনো একটা কাজ নয়, বরং একটা স্থায়ী ভূমিকার নাম দেয়। মুয়াসসার এগুলোকে জুড়ে দেয় ৩৩:৪৬-এ যা আসে তার সঙ্গে: দাঈ ইলাল্লাহ, আল্লাহর অনুমতিক্রমে তাঁর পথে আহবানকারী, আর সিরাজ মুনীর, আলোকপ্রদ প্রদীপ। তাই পূর্ণ ছবিতে মোট পাঁচটি গুণ ধরা পড়ে। তবু এই আয়াতের ভার থাকে প্রথম তিনটিতে, যা রাসূল ﷺ-এর উম্মতমুখী কাজকে এক লাইনে জড়ো করে দেয়।"
          },
          {
            "en": "The order itself teaches. He is first a witness, one who sees and will testify; then a bearer of good news, before he is a warner. As-Saʿdi observes that naming the glad tidings and the warning entails naming who receives each, what they are promised or warned of, and the deeds that earn either. The one verse opens onto the whole of the revealed law, since the detail of its promise and its caution is what the Book and the Sunnah spell out.",
            "bn": "ক্রমটাই শেখায়। তিনি প্রথমে সাক্ষী, যিনি দেখেন আর সাক্ষ্য দেবেন; এরপর সুসংবাদদাতা, তারপর সতর্ককারী। সাদী লক্ষ করেন, সুসংবাদ আর সতর্কবাণীর নাম নিলে আপনাআপনি এসে পড়ে কারা তা পায়, কী নিয়ে তাদের সুসংবাদ বা সতর্ক করা হয়, আর কোন আমল তা অর্জন করায়। এই একটি আয়াত খুলে দেয় গোটা শরীয়তের দিকে, কারণ এর প্রতিশ্রুতি আর সতর্কতার খুঁটিনাটিই কুরআন ও সুন্নাহ বিস্তারিত বলে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Witness For and Witness Over",
          "bn": "পক্ষেও সাক্ষী, উপরেও সাক্ষী"
        },
        "p": [
          {
            "en": "The first office, shāhid, carries a double sense the commentators draw out. At-Tabari explains it as a witness over the Prophet's ﷺ community by having delivered to them the message he was sent with. As-Saʿdi widens it: a witness over his ummah for what they did, of good and evil alike, and he calls the Messenger ﷺ a just and accepted witness. The believer is therefore both represented and observed — the one who conveyed the truth will also speak to how it was received.",
            "bn": "প্রথম দায়িত্ব শাহিদ বহন করে এক দ্বৈত অর্থ, যা তাফসীরকারেরা খুলে বলেন। তাবারী একে বোঝান এভাবে: তিনি তাঁর উম্মতের উপর সাক্ষী, কারণ যে বার্তা নিয়ে তাঁকে পাঠানো হয়েছিল তা তিনি তাদের কাছে পৌঁছে দিয়েছেন। সাদী একে আরও প্রশস্ত করেন: তিনি তাঁর উম্মতের আমলের উপর সাক্ষী, ভালো-মন্দ সবকিছুর, আর রাসূল ﷺ-কে তিনি বলেন একজন ন্যায়পরায়ণ, গ্রহণযোগ্য সাক্ষী। তাই ঈমানদারের পক্ষেও বলা হয়, আবার তার দিকে চোখও থাকে। যিনি সত্য পৌঁছে দিয়েছেন, তিনিই বলবেন তা কীভাবে গ্রহণ করা হলো।"
          },
          {
            "en": "Ibn Kathir joins a third strand: shāhid means a witness to Allah's Oneness, that there is no god but He, and a witness against mankind for their deeds on the Day of Resurrection. He anchors this in two verses. One has Allah say, And We bring you as a witness against these (4:41). The other makes the pattern mutual: that you be witnesses over mankind and the Messenger be a witness over you (2:143). The witnessing runs in both directions.",
            "bn": "ইবন কাসীর এর সঙ্গে তৃতীয় একটি সুর যোগ করেন: শাহিদ মানে আল্লাহর একত্বের সাক্ষী, যে তিনি ছাড়া কোনো ইলাহ নেই, আর কিয়ামতের দিন মানুষের আমলের ব্যাপারে তাদের বিরুদ্ধে সাক্ষী। তিনি একে দুটি আয়াতের উপর দাঁড় করান। একটিতে আল্লাহ বলেন, আর আমি তোমাকে এদের উপর সাক্ষীরূপে আনব (৪:৪১)। অন্যটি সম্পর্কটাকে পারস্পরিক করে দেয়: যাতে তোমরা মানুষের উপর সাক্ষী হও আর রাসূল তোমাদের উপর সাক্ষী হন (২:১৪৩)। সাক্ষ্য তাই দুই দিকেই বয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Witness Is He?",
          "bn": "তিনি কার সাক্ষী?"
        },
        "p": [
          {
            "en": "Here the mufassirūn differ, and the difference is worth keeping. Qatāda, reported by both at-Tabari and al-Qurtubi, gives two objects for the witnessing: the Prophet ﷺ is a witness over his own community by his conveyance to them, and a witness over all the earlier nations by the conveyance their prophets made to them. On this reading he testifies that every messenger before him discharged the trust. The witness of the last prophet reaches back across every prophet who came before.",
            "bn": "এখানে তাফসীরকারেরা মতভেদ করেন, আর এই মতভেদটা রেখে দেওয়ার মতো। কাতাদা, যাঁর কথা তাবারী আর কুরতুবী দুজনেই আনেন, সাক্ষ্যের দুটি বিষয় দেন: নবী ﷺ তাঁর নিজের উম্মতের উপর সাক্ষী, কারণ তিনি তাদের কাছে পৌঁছে দিয়েছেন; আবার আগের সব জাতির উপরও সাক্ষী, কারণ তাদের নবীরা তাদের কাছে পৌঁছে দিয়েছিলেন। এই পাঠে তিনি সাক্ষ্য দেন যে তাঁর আগের প্রত্যেক রাসূল আমানত আদায় করেছেন। শেষ নবীর সাক্ষ্য তাই পেছনে ফিরে ছুঁয়ে যায় আগের প্রতিটি নবীকে।"
          },
          {
            "en": "Al-Baghawi leans to that second sense plainly, glossing shāhid as a witness for the messengers that they delivered their message. Others, as we have seen, keep the eye on his own ummah and its deeds. The verse does not force a choice, and the commentators do not resolve it into one; both readings stand on the single word. What is common to them is that his seeing is never idle — it is testimony that will one day be spoken.",
            "bn": "বাগাভী স্পষ্টভাবে এই দ্বিতীয় অর্থের দিকেই ঝোঁকেন, শাহিদের ব্যাখ্যা দেন রাসূলদের পক্ষে সাক্ষী হিসেবে যে তাঁরা নিজ নিজ বার্তা পৌঁছে দিয়েছেন। অন্যরা, যেমন আমরা দেখেছি, চোখ রাখেন তাঁর নিজের উম্মত আর তার আমলের উপর। আয়াতটি কোনো একটা বেছে নিতে বাধ্য করে না, আর তাফসীরকারেরাও একে এক পাঠে মিলিয়ে ফেলেন না; দুটি পাঠই দাঁড়িয়ে থাকে এই একটি শব্দের উপর। দুয়ের মধ্যে মিল এটুকু যে তাঁর দেখা কখনো অকেজো নয়। একদিন তা সাক্ষ্য হয়ে উচ্চারিত হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Promise and the Caution",
          "bn": "প্রতিশ্রুতি আর সতর্কতা"
        },
        "p": [
          {
            "en": "The second and third offices move together: mubashshir and nadhīr, glad tidings and warning. At-Tabari pairs them with their audiences — good news of Paradise for those who believe the Messenger ﷺ and act on what he brought from their Lord, and warning of the Fire for those who deny him and oppose it. Al-Qurtubi frames the glad tidings as mercy and Paradise for the believers, and the warning as the Fire and lasting punishment for the defiant and the deniers.",
            "bn": "দ্বিতীয় আর তৃতীয় দায়িত্ব চলে একসঙ্গে: মুবাশশির আর নাযীর, সুসংবাদ আর সতর্কবাণী। তাবারী এ দুটিকে তাদের শ্রোতাদের সঙ্গে জুড়ে দেন—যারা রাসূল ﷺ-কে বিশ্বাস করে আর রবের কাছ থেকে তিনি যা এনেছেন তার উপর আমল করে, তাদের জন্য জান্নাতের সুসংবাদ; আর যারা তাঁকে অস্বীকার করে ও বিরোধিতা করে, তাদের জন্য জাহান্নামের সতর্কবাণী। কুরতুবী সুসংবাদকে বোঝান ঈমানদারদের জন্য আল্লাহর রহমত ও জান্নাত হিসেবে, আর সতর্কবাণীকে অবাধ্য ও অস্বীকারকারীদের জন্য আগুন ও চিরস্থায়ী শাস্তি হিসেবে।"
          },
          {
            "en": "As-Saʿdi draws the two portraits fully. Those who receive the good news are the believers who fear Allah, joining faith to righteous deeds and the leaving of sins; theirs is glad tidings in this life and lasting bliss in the next. Those who are warned are the wrongdoers given to injustice and ignorance; theirs is caution against punishment here and a long, severe punishment hereafter. The one Messenger ﷺ holds out both at once, and the balance is deliberate.",
            "bn": "সাদী দুটি ছবিই পুরোপুরি এঁকে দেন। যারা সুসংবাদ পায় তারা সেই মুত্তাকী ঈমানদার, যারা ঈমানের সঙ্গে নেক আমল আর গুনাহ ছেড়ে দেওয়াকে মিলিয়ে নিয়েছে; তাদের জন্য সুসংবাদ এই জীবনে, আর পরকালে চিরস্থায়ী নিয়ামত। আর যাদের সতর্ক করা হয় তারা সেই জালিম, যারা জুলুম আর অজ্ঞতায় ডুবে আছে; তাদের জন্য সতর্কতা এখানে শাস্তির, আর আখিরাতে দীর্ঘ কঠিন আযাবের। একই রাসূল ﷺ দুটিকেই একসঙ্গে বাড়িয়ে ধরেন, আর এই ভারসাম্য উদ্দেশ্যমূলক।"
          },
          {
            "en": "Neither office cancels the other. Hope without warning turns careless; warning without hope turns to despair. The believer is meant to live between them — carried forward by the promise, kept honest by the caution. That the glad tidings is named first, here and in the Torah description, tilts the balance gently toward mercy, without letting go of the warning that makes the mercy worth seeking.",
            "bn": "কোনো দায়িত্ব অন্যটিকে বাতিল করে না। সতর্কতা ছাড়া আশা মানুষকে বেপরোয়া করে; আশা ছাড়া সতর্কতা নিয়ে যায় নিরাশার দিকে। ঈমানদারের থাকার কথা এ দুইয়ের মাঝখানে। প্রতিশ্রুতি তাকে সামনে টানে, আর সতর্কতা তাকে সৎ রাখে। এখানে আর তাওরাতের বর্ণনাতেও সুসংবাদের কথা আগে এসেছে। এতে পাল্লা আলতো করে রহমতের দিকে ঝোঁকে, তবু সেই সতর্কতা ছেড়ে দেওয়া হয় না, যার কারণেই রহমত খোঁজার মতো জিনিস হয়ে ওঠে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Caller and the Lamp",
          "bn": "আহবানকারী ও প্রদীপ"
        },
        "p": [
          {
            "en": "The next verse completes the picture, and it helps to read it alongside: wa dāʿiyan ilā Allāh bi-idhnihi wa sirājan munīran — a caller to Allah by His leave and an illuminating lamp (33:46). Ibn Kathir explains the calling: you summon mankind to worship their Lord because He has commanded you to do so. The Muyassar adds that the call is to Allah's Oneness and to worshipping Him alone, carried out by His command — the mission is His, entrusted to the Messenger ﷺ.",
            "bn": "পরের আয়াত ছবিটা পূর্ণ করে, আর একে পাশাপাশি পড়লে সুবিধা হয়: ওয়া দাঈয়ান ইলাল্লাহি বিইযনিহি ওয়া সিরাজান মুনীরা, আল্লাহর অনুমতিক্রমে তাঁর পথে আহবানকারী আর আলোকপ্রদ প্রদীপ (৩৩:৪৬)। ইবন কাসীর এই আহবানের ব্যাখ্যা দেন: তুমি মানুষকে তাদের রবের ইবাদতের দিকে ডাকো, কারণ তিনি তোমাকে সে আদেশ দিয়েছেন। মুয়াসসার যোগ করে, এই ডাক আল্লাহর একত্বের দিকে আর কেবল তাঁরই ইবাদতের দিকে, আর তা হয় তাঁরই আদেশে। দায়িত্বটা তাঁর, রাসূল ﷺ-এর হাতে সঁপে দেওয়া।"
          },
          {
            "en": "The last image is light. Ibn Kathir reads sirāj munīr to mean that the message the Prophet ﷺ brings is as clear as the sun in its brightness, and none denies it but the stubborn. The Muyassar speaks of a lamp for whoever seeks light by him. It answers the earlier verse: He who brings the believers from darkness into light (33:43) sends among them a lamp. The guidance has a source they can see by.",
            "bn": "শেষ ছবিটা আলোর। ইবন কাসীর সিরাজ মুনীর পড়েন এই অর্থে যে নবী ﷺ যে বার্তা আনেন তা সূর্যের উজ্জ্বলতার মতোই স্পষ্ট, একগুঁয়ে ছাড়া কেউ তা অস্বীকার করে না। মুয়াসসার বলে, যে তাঁর আলোয় আলোকিত হতে চায় তার জন্য এক প্রদীপ। এ যেন আগের আয়াতেরই জবাব: যিনি ঈমানদারদের অন্ধকার থেকে আলোতে আনেন (৩৩:৪৩), তিনিই তাদের মাঝে পাঠান এক প্রদীপ। হেদায়েতের এমন এক উৎস আছে যার আলোয় তারা দেখতে পায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Foretold in the Torah",
          "bn": "তাওরাতে আগাম বর্ণনা"
        },
        "p": [
          {
            "en": "A sound report ties the verse to a striking fact. Al-Bukhārī records, on the authority of ʿAbdullāh ibn ʿAmr ibn al-ʿĀṣ, that ʿAṭāʾ ibn Yasār asked him about the description of the Messenger ﷺ in the Torah. He answered, By Allah, he is described in the Torah with some of the qualities attributed to him in the Qurʾān: 'O Prophet, We have sent you as a witness and a bearer of glad tidings and a warner, and a guardian for the unlettered.' Being in al-Bukhārī's collection, the report is ṣaḥīḥ.",
            "bn": "একটি সহীহ বর্ণনা আয়াতটিকে এক চমকপ্রদ সত্যের সঙ্গে বেঁধে দেয়। বুখারী আবদুল্লাহ ইবন আমর ইবনুল আস (রাঃ) থেকে বর্ণনা করেন যে আতা ইবন ইয়াসার তাঁকে জিজ্ঞেস করেছিলেন তাওরাতে রাসূল ﷺ-এর বর্ণনা নিয়ে। তিনি উত্তর দিলেন, আল্লাহর কসম, কুরআনে তাঁর যেসব গুণ বলা হয়েছে তার কিছু তাওরাতেও তাঁর ব্যাপারে বলা আছে: 'হে নবী, আমি তোমাকে পাঠিয়েছি সাক্ষী, সুসংবাদদাতা আর সতর্ককারীরূপে, এবং নিরক্ষরদের রক্ষাকারীরূপে।' বুখারীর সংকলনে থাকায় বর্ণনাটি সহীহ।"
          },
          {
            "en": "The same narration continues in the Torah's words: You are My servant and My Messenger; I have named you al-Mutawakkil, the one who relies on Me. You are not harsh, nor coarse, nor loud in the markets; you do not repay an evil deed with its like, but pardon and forgive. The very titles of this verse, it says, were written before the Qurʾān was sent down — the witness, the bearer of good news, the warner — a mission foretold, not improvised.",
            "bn": "একই বর্ণনা তাওরাতের ভাষায় চলতে থাকে: তুমি আমার বান্দা ও আমার রাসূল; আমি তোমার নাম রেখেছি আল-মুতাওয়াক্কিল, যে আমার উপর ভরসা করে। তুমি রূঢ় নও, কর্কশ নও, বাজারে হট্টগোলকারীও নও; তুমি মন্দের বদলা মন্দ দিয়ে দাও না, বরং ক্ষমা করো আর মাফ করে দাও। এই আয়াতের নামগুলোই, বর্ণনাটি বলছে, কুরআন নাজিল হওয়ার আগেই লেখা ছিল। সাক্ষী, সুসংবাদদাতা, সতর্ককারী—এ এমন এক দায়িত্ব যা আগেই জানানো, হঠাৎ গড়ে ওঠা নয়।"
          },
          {
            "en": "Ibn Kathir and al-Qurtubi also report, from Ibn ʿAbbās, that when this verse came down the Prophet ﷺ sent ʿAlī and Muʿādh toward Yemen with the charge, Give glad tidings and do not repel; make things easy and do not make them hard. The office of mubashshir was not left as a word on a page; it was handed on, as a manner, to those he sent out in his name.",
            "bn": "ইবন কাসীর আর কুরতুবী ইবন আব্বাস (রাঃ) থেকে আরও বর্ণনা করেন যে এই আয়াত যখন নাজিল হয়, নবী ﷺ আলী আর মুআয (রাঃ)-কে ইয়ামানের দিকে পাঠান এই নির্দেশ দিয়ে: সুসংবাদ দাও, বিমুখ করো না; সহজ করো, কঠিন করো না। মুবাশশিরের দায়িত্ব পাতায় লেখা একটা শব্দ হয়ে পড়ে থাকেনি। এক আচরণ হিসেবে তা তাঁর নামে পাঠানো মানুষদের হাতে তুলে দেওয়া হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Many Names, One Steadying",
          "bn": "বহু নাম, এক ভরসা"
        },
        "p": [
          {
            "en": "Al-Qurtubi pauses on how many of the Messenger's ﷺ names this single verse holds, and how many he bears in all. He recalls the Prophet's ﷺ own words that he has several names — Muḥammad, Aḥmad, and others — and notes that scholars gathered them at length: Qāḍī ʿIyāḍ in ash-Shifāʾ, Ibn al-ʿArabī who counted dozens from this passage, and a report from Ibn ʿAbbās of many more. A man described from so many sides was sent for a work that touched every side of life.",
            "bn": "কুরতুবী থামেন এই ভেবে যে এই একটি আয়াতই রাসূল ﷺ-এর কত নাম ধরে রেখেছে, আর মোট কত নাম তিনি বহন করেন। তিনি নবী ﷺ-এর নিজের কথা মনে করান যে তাঁর কয়েকটি নাম আছে—মুহাম্মাদ, আহমাদ, আরও কিছু। আর তিনি বলেন, আলেমরা এগুলো বিস্তারিত জড়ো করেছেন: কাযী ইয়ায তাঁর 'আশ-শিফা' গ্রন্থে, ইবনুল আরাবী যিনি এই আয়াত থেকেই অনেকগুলো নাম গুনেছেন, আর ইবন আব্বাস (রাঃ) থেকে আসা আরও বহু নামের বর্ণনা। এত দিক থেকে যাঁর বর্ণনা, তাঁকে পাঠানো হয়েছিল এমন এক কাজের জন্য যা জীবনের প্রতিটি দিক ছুঁয়ে যায়।"
          },
          {
            "en": "For the one who follows him, the three offices are a steadying. In a surah of siege and strain, the believer is told that he walks behind a witness who sees his days, a bearer of glad tidings who points to mercy worth reaching for, and a warner whose caution is itself a kindness. To take all three to heart is to live watched, hopeful, and awake — which is exactly what a season of trial asks of a believer.",
            "bn": "যে তাঁকে অনুসরণ করে, তার জন্য এই তিন দায়িত্ব এক ভরসা। ঘেরাও আর টানাপোড়েনের এই সূরায় ঈমানদারকে জানানো হচ্ছে, সে কার পেছনে হাঁটছে: এমন এক সাক্ষী, যিনি তার দিনগুলো দেখেন; এমন এক সুসংবাদদাতা, যিনি দেখিয়ে দেন কোন রহমতের জন্য চেষ্টা করা সার্থক; আর এমন এক সতর্ককারী, যাঁর সতর্ক করাটাই দয়া। তিনটিকেই অন্তরে নেওয়ার মানে, কেউ দেখছেন জেনে বাঁচা, বুকে আশা রাখা আর সজাগ থাকা। পরীক্ষার মৌসুমে ঈমানদারের কাছে ঠিক এটাই চাওয়া হয়।"
          }
        ]
      }
    ]
  },
  "33:47": {
    "sections": [
      {
        "h": {
          "en": "A Title Turned Into a Command",
          "bn": "উপাধি থেকে আদেশ"
        },
        "p": [
          {
            "en": "Two verses earlier Allah addressed the Prophet ﷺ by his offices: a witness, a bringer of good tidings, a warner, a caller to Allah by His leave, and a lamp that gives light (33:45 and 33:46). Then the passage turns from naming to ordering. Wa-bashshiri al-mu'minina bi-anna lahum mina Allahi fadlan kabiran: and give glad tidings to the believers that they will have from Allah a great bounty. The noun mubashshir, the bringer of good news, becomes the verb bashshir, bring it. What he was called, he is now told to do.",
            "bn": "দুই আয়াত আগে আল্লাহ নবী ﷺ-কে ডেকেছেন তাঁর দায়িত্বগুলোর নামে: সাক্ষী, সুসংবাদদাতা, সতর্ককারী, আল্লাহর অনুমতিক্রমে তাঁর দিকে আহ্বানকারী, আর আলো ছড়ানো প্রদীপ (৩৩:৪৫ ও ৩৩:৪৬)। এবার কথা নাম থেকে সরে আসে আদেশে। ওয়া বাশশিরিল মুমিনীনা বিআন্না লাহুম মিনাল্লাহি ফাদলান কাবীরা: আর মুমিনদের সুসংবাদ দাও যে, তাদের জন্য আল্লাহর কাছ থেকে আছে বিরাট অনুগ্রহ। মুবাশশির মানে যিনি সুসংবাদ আনেন। সেই শব্দই এখানে হয়ে গেছে বাশশির, অর্থাৎ সুসংবাদ দাও। যে নামে তাঁকে ডাকা হয়েছিল, সেই কাজটাই এখন তাঁকে করতে বলা হচ্ছে।"
          },
          {
            "en": "Al-Qurtubi marks the joint in the grammar. The and that opens the verse, he says, joins sentence to sentence, and the meaning is cut off from what precedes it: Allah commands His Prophet to give the believers glad tidings of the great bounty. So this is not a sixth title but a fresh instruction, landing in a stretch already full of good news. The believers have just been told to remember Allah much; He and His angels send blessings on them; their greeting on the Day they meet Him is peace; and He has prepared for them a noble reward (33:41 to 33:44).",
            "bn": "ব্যাকরণের জোড়াটা কুরতুবী দেখিয়ে দেন। তাঁর মতে আয়াতের শুরুর 'ওয়া' একটি বাক্যকে আরেকটি বাক্যের সঙ্গে জোড়ে, আর অর্থের দিক থেকে আগের কথা থেকে এটি আলাদা। আল্লাহ তাঁর নবীকে আদেশ দিচ্ছেন, মুমিনদের বিরাট অনুগ্রহের সুসংবাদ দাও। তাই এটি ষষ্ঠ উপাধি নয়, নতুন এক নির্দেশ। আর নির্দেশটা এসেছে এমন কয়েকটি আয়াতের পরে, যেগুলো আগে থেকেই সুসংবাদে ভরা। মুমিনদের একটু আগেই বলা হয়েছে আল্লাহকে বেশি বেশি স্মরণ করতে। তিনি ও তাঁর ফেরেশতারা তাদের উপর রহমত পাঠান। যেদিন তারা তাঁর সঙ্গে সাক্ষাৎ করবে, সেদিন তাদের অভিবাদন হবে সালাম। আর তিনি তাদের জন্য প্রস্তুত রেখেছেন সম্মানজনক প্রতিদান (৩৩:৪১ থেকে ৩৩:৪৪)।"
          }
        ]
      },
      {
        "h": {
          "en": "Named by Their Faith",
          "bn": "ঈমানই তাদের পরিচয়"
        },
        "p": [
          {
            "en": "The tidings have a named audience, al-mu'minin, the believers, and the verse sets no other condition: no tribe, no rank, no lineage. As-Sa'di draws a rule from that single word. When faith is mentioned on its own, he says, righteous deeds enter into it. The verse has no need to add 'and those who do good', because the faith it speaks of already carries the deeds inside it. The good news is not for a label worn on the tongue but for a faith that shows in what a person does.",
            "bn": "সুসংবাদের শ্রোতা কারা, আয়াত নাম ধরে বলে দিয়েছে: আল-মুমিনীন, মুমিনরা। আর কোনো শর্ত নেই। গোত্র নয়, পদমর্যাদা নয়, বংশ নয়। এই একটি শব্দ থেকে সা'দী একটি নিয়ম বের করেন। তিনি বলেন, ঈমানের কথা যখন একা আসে, তখন নেক আমলও তার ভেতরে ঢুকে পড়ে। তাই আয়াতকে আলাদা করে বলতে হয়নি, 'আর যারা নেক আমল করে'। যে ঈমানের কথা এখানে, তা আমলকে নিজের ভেতরেই বহন করে। মুখে লাগানো নামের জন্য এই সুসংবাদ নয়। এ সুসংবাদ সেই ঈমানের জন্য, যা মানুষের কাজে ধরা পড়ে।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the verse as the passage moving from description to duty. After attributing these qualities to the Prophet ﷺ, it says, the Qur'an asks him to carry on his functions: to give the faithful the good news that they are going to receive great bounties and mercy from Allah, and not to obey the desires of the disbelievers and the hypocrites. On that reading 33:47 and 33:48 are two halves of one charge, a message to deliver and a pressure to resist.",
            "bn": "মাআরিফুল কুরআন আয়াতটিকে দেখে গুণের বর্ণনা থেকে দায়িত্বের দিকে যাওয়া হিসেবে। তাদের ভাষ্য, নবী ﷺ-এর এই গুণগুলো বলার পর কুরআন তাঁকে নিজের কাজ চালিয়ে যেতে বলছে। মুমিনদের খবর দিতে হবে যে, আল্লাহর কাছ থেকে তারা পাবে বিরাট অনুগ্রহ ও রহমত। আর কাফির ও মুনাফিকদের মনের ইচ্ছা মানা যাবে না। এভাবে পড়লে ৩৩:৪৭ ও ৩৩:৪৮ একই দায়িত্বের দুই অংশ। একদিকে পৌঁছে দেওয়ার বার্তা, অন্যদিকে প্রতিরোধ করার চাপ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Bounty Beyond the Wage",
          "bn": "পারিশ্রমিকের চেয়ে বেশি"
        },
        "p": [
          {
            "en": "Look closely at what the news says. Lahum: it is theirs, stated as a settled fact. Mina Allahi: it comes from Allah, not from anyone's estimate of what they are worth. And it is called fadl, bounty, with the adjective kabir, great. Just before, the same believers were promised ajran kariman, a noble reward (33:44), and in 33:35 forgiveness and ajran 'aziman, a great reward. Here the passage uses a different word, and at-Tabari's explanation of it shows what the change adds.",
            "bn": "খবরটার শব্দগুলো খেয়াল করুন। লাহুম: এটা তাদের, পাকা কথা হিসেবে বলা। মিনাল্লাহ: এটা আসে আল্লাহর কাছ থেকে, কারও মূল্যায়নে তারা কত দামি, সেই হিসাব থেকে নয়। আর এর নাম ফাদল, অনুগ্রহ, সঙ্গে বিশেষণ কাবীর, বিরাট। একটু আগেই এই মুমিনদের প্রতিশ্রুতি দেওয়া হয়েছিল আজরান কারীমা, সম্মানজনক প্রতিদান (৩৩:৪৪)। আর ৩৩:৩৫ আয়াতে মাগফিরাত ও আজরান আযীমা, মহাপ্রতিদান। এখানে শব্দটা বদলে গেছে। এই বদলে নতুন কী যোগ হলো, তাবারীর ব্যাখ্যা তা দেখিয়ে দেয়।"
          },
          {
            "en": "At-Tabari explains: give the people of faith in Allah the good news, O Muhammad, that they will have from Allah's reward for their obedience to Him a great multiplying, and that is the great bounty from Allah to them. For him the bounty is not a second gift standing beside the reward. It is the reward itself, multiplied far beyond the obedience that earned it. The deed is real and it counts. But the size of what comes back is set by the Giver, not by the size of the deed.",
            "bn": "তাবারী বলেন, হে মুহাম্মাদ, আল্লাহর প্রতি ঈমান আনা লোকদের সুসংবাদ দাও যে, আল্লাহর আনুগত্যের বিনিময়ে তাঁর দেওয়া প্রতিদান থেকে তারা পাবে বহু গুণ বৃদ্ধি। এটাই তাদের প্রতি আল্লাহর বিরাট অনুগ্রহ। তাঁর মতে অনুগ্রহ প্রতিদানের পাশে দাঁড়ানো আলাদা কোনো উপহার নয়। প্রতিদানটাই অনুগ্রহ, যা আনুগত্যের তুলনায় বহু গুণ বাড়িয়ে দেওয়া হয়েছে। আমল সত্যি, তার হিসাবও আছে। কিন্তু বিনিময়ে কত আসবে, তা ঠিক করেন দাতা। আমলের মাপে তা ঠিক হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verse That Opens It",
          "bn": "যে আয়াত খুলে বলে"
        },
        "p": [
          {
            "en": "Al-Qurtubi relays a remark from Ibn 'Atiyya, who said: my father said to us, this is among the most hopeful verses in the Book of Allah to me. His reason: Allah commanded His Prophet to give the believers the news that they have with Him a great bounty, and Allah has made clear elsewhere what that great bounty is, in 42:22: and those who believed and did righteous deeds are in the lush meadows of the gardens; they will have whatever they wish with their Lord; that is the great bounty.",
            "bn": "কুরতুবী ইবন আতিয়্যার একটি কথা উদ্ধৃত করেন। ইবন আতিয়্যা বলেন, আমার বাবা আমাদের বলেছিলেন, আমার কাছে আল্লাহর কিতাবে এটি সবচেয়ে আশা জাগানো আয়াতগুলোর একটি। কারণ হিসেবে তিনি বলেন, আল্লাহ তাঁর নবীকে আদেশ দিয়েছেন মুমিনদের খবর দিতে যে, তাঁর কাছে তাদের জন্য আছে বিরাট অনুগ্রহ। আর সেই বিরাট অনুগ্রহ কী, তা আল্লাহ অন্য জায়গায় স্পষ্ট করে দিয়েছেন, ৪২:২২ আয়াতে: যারা ঈমান এনেছে ও নেক আমল করেছে, তারা থাকবে জান্নাতের বাগিচায়। তারা যা চাইবে, তাদের রবের কাছে তা-ই পাবে। এটাই বিরাট অনুগ্রহ।"
          },
          {
            "en": "The phrase that closes 42:22 is the very phrase of this verse, al-fadl al-kabir, now with the definite article. So, the father concluded, the verse in this surah is a report, and the verse in Ha Mim 'Ain Sin Qaf, Surah 42, is its explanation. The first verse announces the gift and the second opens it. There is a second echo too. Verse 42:22 names its people as those who believed and did righteous deeds, the very pairing as-Sa'di said the single word believers already holds.",
            "bn": "৪২:২২ আয়াত যে কথায় শেষ হয়েছে, সেটাই এই আয়াতের কথা: আল-ফাদলুল কাবীর, এবার নির্দিষ্টবাচক 'আল' যুক্ত হয়ে। তাই ইবন আতিয়্যার বাবার সিদ্ধান্ত, এই সূরার আয়াতটি সংবাদ, আর হা-মীম আইন-সীন-কাফ, অর্থাৎ ৪২ নম্বর সূরার আয়াতটি তার ব্যাখ্যা। প্রথম আয়াত উপহারের ঘোষণা দেয়, দ্বিতীয়টি মোড়ক খোলে। আরেকটি মিলও আছে। ৪২:২২ আয়াত তার মানুষদের পরিচয় দেয় ঈমান ও নেক আমল একসঙ্গে জুড়ে। সা'দী বলেছিলেন, শুধু 'মুমিন' শব্দটির ভেতরেই এই জোড়া রয়ে গেছে।"
          },
          {
            "en": "Al-Muyassar, without naming the other verse, reaches for its words. It glosses the great bounty as a great reward from Allah, and then says what that reward is: rawdat al-jannat, the meadows of the gardens, the same phrase 42:22 uses. Two readings, then, send the reader of 33:47 to the same place. The great bounty is not left vague. It has a name and a setting, and the believer who hears this verse is meant to picture it.",
            "bn": "মুয়াসসার অন্য আয়াতটির নাম নেয় না, তবে তার শব্দই ব্যবহার করে। সে বিরাট অনুগ্রহের ব্যাখ্যা দেয় আল্লাহর কাছ থেকে বিরাট প্রতিদান বলে। তারপর বলে দেয় সেই প্রতিদান কী: রাওদাতুল জান্নাত, জান্নাতের বাগিচা। ৪২:২২ আয়াতে ঠিক এই শব্দই আছে। তাহলে দুটি ব্যাখ্যা ৩৩:৪৭-এর পাঠককে একই জায়গায় নিয়ে যায়। বিরাট অনুগ্রহকে অস্পষ্ট রেখে দেওয়া হয়নি। তার নাম আছে, ঠিকানা আছে। যে মুমিন এই আয়াত শোনে, তাকে সেই ছবি মনে আঁকতে ডাকা হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Drawn in a Wider Circle",
          "bn": "আরও বড় বৃত্তে"
        },
        "p": [
          {
            "en": "As-Sa'di draws the circle wider. The great bounty, he says, is immense and majestic, beyond any estimate of its measure, and he lists what it holds: help in this world, the guidance of hearts, the forgiveness of sins, the lifting of distress, abundant and flowing provision, blessings that gladden, the winning of their Lord's pleasure and His reward, and rescue from His anger and His punishment. Some of that list belongs to the life after death. Much of it belongs to this life.",
            "bn": "সা'দী বৃত্তটা আরও বড় করে আঁকেন। তাঁর ভাষায়, এই বিরাট অনুগ্রহ এত মহান ও মহিমাময় যে তার পরিমাণ আন্দাজ করা যায় না। এর ভেতরে কী কী আছে, তিনি তার তালিকা দেন: দুনিয়াতে সাহায্য ও বিজয়, অন্তরের হিদায়াত, গুনাহের মাগফিরাত, বিপদ দূর হওয়া, অবিরাম প্রচুর রিজিক, মন খুশি করা নিয়ামত, রবের সন্তুষ্টি ও তাঁর প্রতিদান লাভ, আর তাঁর ক্রোধ ও শাস্তি থেকে মুক্তি। এই তালিকার কিছু অংশ মৃত্যুর পরের জীবনের। তবে অনেকটাই এই জীবনের।"
          },
          {
            "en": "Here the commentators differ in scope. At-Tabari places the bounty in the multiplied reward for obedience; al-Muyassar and Ibn 'Atiyya's father point to the gardens of 42:22. As-Sa'di includes the reward and Allah's pleasure, but also the help, the guidance, the relief and the provision that reach a believer before death. The verse itself names neither a time nor a place, only that the bounty is great and that it is from Allah. Each reading stands as its author gave it.",
            "bn": "এখানে তাফসীরকারদের মধ্যে পরিসরের পার্থক্য আছে। তাবারী অনুগ্রহকে দেখেন আনুগত্যের বহু গুণ বাড়ানো প্রতিদানে। মুয়াসসার আর ইবন আতিয়্যার বাবা দেখান ৪২:২২-এর জান্নাতের দিকে। সা'দী প্রতিদান ও আল্লাহর সন্তুষ্টি তো রাখেনই, সঙ্গে রাখেন সেই সাহায্য, হিদায়াত, স্বস্তি আর রিজিক, যা মুমিন মৃত্যুর আগেই পায়। আয়াত নিজে সময় বা স্থানের কথা বলেনি। বলেছে শুধু এটুকু, অনুগ্রহটা বিরাট আর তা আল্লাহর কাছ থেকে। প্রতিটি ব্যাখ্যা তার বক্তা যেভাবে দিয়েছেন, সেভাবেই থাকুক।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Promise Is Spoken",
          "bn": "সুসংবাদ কেন শোনানো হয়"
        },
        "p": [
          {
            "en": "As-Sa'di also asks why the news is told at all. To mention to those who work the reward Allah gives for their deeds, he says, gives them energy, and helps them keep to the straight path. That is part of the wisdom of the Law, he adds, just as it is part of its wisdom to mention, where warning is meant, the punishments that follow on what is warned against, so that they help a person hold back from what Allah has forbidden. Good news is not decoration. It is a means.",
            "bn": "সা'দী আরেকটি প্রশ্নও তোলেন: সুসংবাদটা শোনানো হয় কেন? তাঁর উত্তর, যারা আমল করে, তাদের আমলের বিনিময়ে আল্লাহর প্রতিদানের কথা শোনালে তারা উদ্যম পায়। সিরাতুল মুস্তাকীমে টিকে থাকতে সেটা তাদের সাহায্য করে। তিনি যোগ করেন, এটা শরীয়তের হিকমতের অংশ। ঠিক যেমন ভয় দেখানোর জায়গায় নিষিদ্ধ কাজের শাস্তির কথা বলাও তার হিকমত, যাতে আল্লাহ যা হারাম করেছেন, তা থেকে মানুষ বিরত থাকতে পারে। সুসংবাদ তাই সাজসজ্জা নয়। এটা পথ চলার সহায়।"
          },
          {
            "en": "Notice what this stretch does with the warning. In 33:45 the Prophet ﷺ was named both mubashshir and nadhir, bringer of good tidings and warner. Of the two, only the good tidings come back here as a command addressed to him. The next verse does speak of the disbelievers and the hypocrites, but it carries no threat against them. It tells the Prophet ﷺ not to obey them and to leave their harm. In these verses, the word handed to the believers is hope.",
            "bn": "লক্ষ করুন, এই অংশে সতর্কবাণীর কী হলো। ৩৩:৪৫ আয়াতে নবী ﷺ-কে বলা হয়েছিল মুবাশশির ও নাযীর, সুসংবাদদাতা ও সতর্ককারী। দুটির মধ্যে শুধু সুসংবাদই এখানে তাঁর প্রতি আদেশ হয়ে ফিরে এসেছে। পরের আয়াতে কাফির ও মুনাফিকদের কথা আছে ঠিকই, তবে তাদের বিরুদ্ধে কোনো হুমকি নেই। নবী ﷺ-কে শুধু বলা হয়েছে তাদের কথা না মানতে আর তাদের দেওয়া কষ্ট উপেক্ষা করতে। এই আয়াতগুলোতে মুমিনদের হাতে যে কথা তুলে দেওয়া হলো, তা আশা।"
          },
          {
            "en": "None of the tafsir texts fetched for this verse attaches a hadith to it. A general narration, not tied to this verse, shows how the Prophet ﷺ wanted good news to be carried. Al-Bukhari records in his Sahih from Anas ibn Malik (RA) that the Prophet ﷺ said: \"Facilitate things to people (concerning religious matters), and do not make it hard for them and give them good tidings and do not make them run away (from Islam).\" Giving glad tidings stands beside making things easy, and against driving people off.",
            "bn": "এই আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো হাদীস জোড়েনি। তবে একটি সাধারণ বর্ণনা আছে, যা এই আয়াতের সঙ্গে যুক্ত নয়। নবী ﷺ সুসংবাদ কীভাবে পৌঁছাতে চাইতেন, তা এতে দেখা যায়। বুখারী তাঁর সহীহ গ্রন্থে আনাস ইবন মালিক (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: \"তোমরা সহজ করো, কঠিন করো না। সুসংবাদ দাও, বিমুখ করো না।\" সুসংবাদ দেওয়ার পাশে দাঁড়িয়ে আছে সহজ করা, আর তার উল্টো দিকে মানুষকে দূরে তাড়িয়ে দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Then, Leave Their Harm",
          "bn": "তাদের কষ্ট উপেক্ষা করা"
        },
        "p": [
          {
            "en": "The next verse completes the charge: wa-la tuti'i al-kafirina wa-al-munafiqina wa-da' adhahum wa-tawakkal 'ala Allah, do not obey the disbelievers and the hypocrites, leave their harm, and rely on Allah (33:48). At-Tabari explains the obedience that is forbidden: do not listen to a disbeliever or a hypocrite who calls you to fall short in delivering Allah's messages. Leave their harm, he says, means turn away from the harm they do you and bear it patiently, and do not let it keep you from Allah's command.",
            "bn": "পরের আয়াত দায়িত্বটা পূর্ণ করে: ওয়া লা তুতিইল কাফিরীনা ওয়াল মুনাফিকীনা ওয়া দা' আযাহুম ওয়া তাওয়াক্কাল আলাল্লাহ, কাফির ও মুনাফিকদের কথা মেনো না, তাদের দেওয়া কষ্ট উপেক্ষা করো, আর আল্লাহর উপর ভরসা রাখো (৩৩:৪৮)। কোন আনুগত্য নিষেধ, তাবারী তা খুলে বলেন। কোনো কাফির বা মুনাফিক যদি আল্লাহর বার্তা পৌঁছাতে ঢিলেমির দিকে ডাকে, তার কথা শুনো না। আর কষ্ট উপেক্ষা করার মানে, তারা যে কষ্ট দেয় তা থেকে মুখ ফিরিয়ে নাও, সবর করো, আর সেই কষ্ট যেন আল্লাহর আদেশ পালনে বাধা না হয়।"
          },
          {
            "en": "On wa-da' adhahum the grammar can run two ways, and al-Qurtubi sets out both. In one, the harm is the Prophet's ﷺ to give: leave off harming them in return for their harming you, an order to forgo punishing them and to pardon their slips. Al-Baghawi gives a similar line from az-Zajjaj: do not repay them for it. In the other, the harm is theirs: turn away from what they say and the hurt they cause you, and do not be taken up with it. Al-Qurtubi names this second reading as Mujahid's.",
            "bn": "ওয়া দা' আযাহুম কথাটার ব্যাকরণ দুই দিকে যেতে পারে, আর কুরতুবী দুটোই তুলে ধরেন। এক অর্থে কষ্ট দেওয়ার কাজটা নবী ﷺ-এর দিক থেকে: তারা তোমাকে কষ্ট দিয়েছে বলে বদলা হিসেবে তুমি তাদের কষ্ট দিয়ো না। অর্থাৎ শাস্তি দেওয়া ছেড়ে দাও, তাদের ভুলত্রুটি মাফ করো। বাগাভীও যাজ্জাজের কাছাকাছি একটি কথা আনেন: এর জন্য তাদের প্রতিফল দিয়ো না। অন্য অর্থে কষ্টটা তাদের দেওয়া: তাদের কথাবার্তা আর তারা যে কষ্ট দেয় তা থেকে মুখ ফিরিয়ে নাও, তা নিয়ে ব্যস্ত হয়ো না। কুরতুবী এই দ্বিতীয় অর্থকে মুজাহিদের ব্যাখ্যা বলে উল্লেখ করেন।"
          },
          {
            "en": "As-Sa'di joins the two commands. Not obeying them, he says, does not call for harming them: do not obey them, and leave their harm, for that draws them in, invites them to accept Islam, and holds back much of their harm from him and from his people. Ibn Kathir reads it the same way: pardon and overlook them, and leave their matter to Allah, for He is enough to deal with them. Ma'arif al-Qur'an adds that if harm does come to him in the course of preaching, it is in reality a gain.",
            "bn": "সা'দী দুই আদেশকে একসঙ্গে মেলান। তাঁর কথা, তাদের না মানার মানে এই নয় যে তাদের কষ্ট দিতে হবে। তাদের কথা মেনো না, আর তাদের দেওয়া কষ্ট উপেক্ষা করো। কারণ এটাই তাদের কাছে টানে, ইসলাম কবুলের দিকে ডাকে, আর নবী ও তাঁর লোকদের উপর তাদের অনেক কষ্ট দেওয়া থামিয়ে দেয়। ইবন কাসীরও একই রকম পড়েন: তাদের মাফ করো, এড়িয়ে যাও, আর তাদের ব্যাপারটা আল্লাহর হাতে ছেড়ে দাও। তাদের সামলাতে তিনিই যথেষ্ট। মাআরিফুল কুরআন যোগ করে, দাওয়াতের পথে যদি কোনো কষ্ট আসেও, আসলে তা লাভ।"
          },
          {
            "en": "This needs saying plainly. The verse describes what the text describes: the Prophet's ﷺ stance toward those who opposed him in his own time. It licenses nothing against any living person or community. Its own instruction runs the other way: refuse whatever pulls you away from the message, and leave the harm; as-Sa'di adds that refusing to obey them does not call for harming them. Whoever reaches for this verse to justify hostility has kept the words do not obey and dropped the words leave their harm.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত সেটুকুই বর্ণনা করে, যা তার ভাষায় আছে: নবী ﷺ-এর নিজের যুগে যারা তাঁর বিরোধিতা করেছিল, তাদের প্রতি তাঁর অবস্থান। আজকের কোনো জীবিত মানুষ বা কোনো জনগোষ্ঠীর বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। আয়াতের নিজের নির্দেশ বরং উল্টো দিকে যায়। বার্তা থেকে যা সরিয়ে নেয় তা প্রত্যাখ্যান করো, আর কষ্ট উপেক্ষা করো। সা'দী যোগ করেন, তাদের কথা না মানার মানে তাদের কষ্ট দেওয়া নয়। কেউ যদি শত্রুতার পক্ষে এই আয়াত টেনে আনে, তবে সে 'মেনো না' কথাটা রেখেছে, আর 'কষ্ট উপেক্ষা করো' কথাটা ফেলে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Allah Suffices as Guardian",
          "bn": "আল্লাহই যথেষ্ট অভিভাবক"
        },
        "p": [
          {
            "en": "The passage closes: wa-kafa billahi wakila, and Allah is sufficient as a guardian of affairs. At-Tabari explains: hand your affairs over to Allah and trust Him, for He will suffice you against everyone besides Him until His command and decree arrive; Allah is enough as the manager of your affairs, your guard and your keeper. Al-Qurtubi hears in the force of the words a promise of help. So the good news of 33:47 and the trust of 33:48 lean on each other. The bounty is from Allah, and so is the protection.",
            "bn": "অংশটি শেষ হয়: ওয়া কাফা বিল্লাহি ওয়াকীলা, কার্যনির্বাহী হিসেবে আল্লাহই যথেষ্ট। তাবারী বলেন, তোমার সব কাজ আল্লাহর হাতে সঁপে দাও, তাঁর উপর আস্থা রাখো। তাঁর আদেশ ও ফয়সালা আসা পর্যন্ত তিনি তোমাকে তাঁকে ছাড়া আর সবার থেকে রক্ষা করবেন। তোমার কাজের তত্ত্বাবধায়ক, রক্ষক ও পাহারাদার হিসেবে আল্লাহই যথেষ্ট। কুরতুবী কথাটার জোরের ভেতরে সাহায্যের প্রতিশ্রুতি শুনতে পান। এভাবে ৩৩:৪৭-এর সুসংবাদ আর ৩৩:৪৮-এর তাওয়াক্কুল একে অন্যের উপর ভর দিয়ে দাঁড়ায়। অনুগ্রহ আসে আল্লাহর কাছ থেকে, সুরক্ষাও আসে তাঁরই কাছ থেকে।"
          },
          {
            "en": "For the believer reading now, the verse is first a word to receive. Whatever one's deeds, the news is that what comes from Allah will be great: the reward multiplied beyond the deed in at-Tabari's reading, the meadows of 42:22 in the words of Ibn 'Atiyya's father, help and guidance in this life as well in the reading of as-Sa'di. It is also a manner to learn. Whoever speaks about the faith can lead with hope as this verse does, make things easy and not hard, and keep going when others mock, leaving them to Allah.",
            "bn": "আজকের পাঠক মুমিনের কাছে আয়াতটি প্রথমত গ্রহণ করার মতো একটি কথা। আমল যেমনই হোক, খবরটা হলো, আল্লাহর কাছ থেকে যা আসবে তা বিরাট। তাবারীর ব্যাখ্যায় তা আমলের চেয়ে বহু গুণ বাড়ানো প্রতিদান। ইবন আতিয়্যার বাবার কথায় ৪২:২২-এর জান্নাতের বাগিচা। আর সা'দীর ব্যাখ্যায় এই জীবনেও সাহায্য ও হিদায়াত। আয়াতটি একটি আদবও শেখায়। দ্বীনের কথা যে বলে, সে এই আয়াতের মতো আশা দিয়ে শুরু করতে পারে, কঠিন না করে সহজ করতে পারে। আর অন্যরা বিদ্রূপ করলে তাদের আল্লাহর হাতে ছেড়ে দিয়ে নিজের কাজ চালিয়ে যেতে পারে।"
          }
        ]
      }
    ]
  },
  "33:49": {
    "sections": [
      {
        "h": {
          "en": "A Rule Set Before His Rules",
          "bn": "তাঁর বিধানের আগে সবার বিধান"
        },
        "p": [
          {
            "en": "The verse just before this one closes a passage spoken to the Prophet ﷺ: 'And do not obey the disbelievers and the hypocrites and disregard their annoyance, and rely upon Allāh. And sufficient is Allāh as Disposer of affairs' (33:48). Then the address changes: ya ayyuha alladhina amanu, O you who have believed. The verse after it, 33:50, turns back to the Prophet ﷺ and the marriages permitted to him alone. A ruling for every believer thus sits between two passages about him, and the commentators ask why it stands here.",
            "bn": "এর ঠিক আগের আয়াতে নবী ﷺ-কে সম্বোধন করা একটি অংশ শেষ হয়েছে: 'তুমি কাফির ও মুনাফিকদের কথা মান্য করো না। তাদের যন্ত্রণাকে মনে স্থান দিও না, আর নির্ভর কর আল্লাহর উপর, কার্যনির্বাহীরূপে আল্লাহ্ই যথেষ্ট' (৩৩:৪৮)। এরপর সম্বোধন বদলে যায়: ইয়া আইয়ুহাল্লাযীনা আমানূ, হে মু'মিনগণ। পরের আয়াত ৩৩:৫০ আবার নবী ﷺ-এর দিকে ফেরে, সেই বিয়েগুলোর কথায়, যা কেবল তাঁর জন্যই বৈধ। ফলে প্রত্যেক মু'মিনের জন্য একটি বিধান বসে আছে তাঁকে নিয়ে দুটি অংশের মাঝখানে। তাফসীরকারেরা তাই জিজ্ঞেস করেন, বিধানটি এখানে কেন।"
          },
          {
            "en": "They give two answers. Al-Qurtubi ties the verse to the story of Zayd and Zaynab, told in 33:37. That marriage had been consummated, and after Zayd divorced her, Allah addressed the believers with the ruling for a wife divorced before consummation and made it plain for the whole community. Ma'arif al-Qur'an reads the order another way. Having spoken of the Prophet's ﷺ special eminence, the surah is about to give rules in marriage and divorce that belong to him alone, and before them it sets down, as a prologue, a general rule for all Muslims.",
            "bn": "তাঁরা দুটি উত্তর দেন। কুরতুবী আয়াতটিকে জুড়ে দেন ৩৩:৩৭-এ বলা যায়দ ও যায়নাবের ঘটনার সঙ্গে। সে বিয়েতে দাম্পত্য মিলন হয়েছিল। যায়দ তাঁকে তালাক দেওয়ার পর আল্লাহ মু'মিনদের সম্বোধন করে জানিয়ে দিলেন, মিলনের আগে তালাক পাওয়া স্ত্রীর বিধান কী, আর গোটা উম্মাতের কাছে তা স্পষ্ট করলেন। মাআরিফুল কুরআন বিন্যাসটা পড়ে অন্যভাবে। নবী ﷺ-এর বিশেষ মর্যাদার কথা বলার পর সূরাটি এখন বিয়ে ও তালাকের এমন কিছু বিধান দিতে যাচ্ছে, যা কেবল তাঁর। সেগুলোর আগে ভূমিকা হিসেবে সব মুসলমানের জন্য একটি সাধারণ বিধান রাখা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "When Nikah Means the Contract",
          "bn": "নিকাহ যখন শুধুই আকদ"
        },
        "p": [
          {
            "en": "Idha nakahtum al-mu'minat thumma tallaqtumuhunna min qabli an tamassuhunna: when you marry believing women and then divorce them before you have touched them. Ibn Kathir says the verse holds many rulings, and the first is that nikah is used here for the contract alone; no verse in the Qur'an, he says, is clearer on this. Scholars differ on what the word means in itself, he notes, with three views: the contract, intercourse, or both. The Qur'an's usage, in his account, is the contract followed by intercourse, except in this verse, where marriage and divorce both come before any touching.",
            "bn": "ইযা নাকাহতুমুল মু'মিনাতি সুম্মা তাল্লাকতুমূহুন্না মিন কাবলি আন তামাসসূহুন্না: তোমরা যখন মু'মিন নারীদের বিয়ে কর, তারপর তাদের স্পর্শ করার আগেই তালাক দাও। ইবন কাসীর বলেন, এ আয়াতে অনেক বিধান আছে। প্রথমটি হলো, এখানে নিকাহ শব্দটি এসেছে কেবল আকদ, অর্থাৎ বিয়ের চুক্তি অর্থে। তাঁর ভাষায়, এ বিষয়ে কুরআনে এর চেয়ে স্পষ্ট আয়াত আর নেই। শব্দটির মূল অর্থ নিয়ে আলিমদের তিনটি মত তিনি উল্লেখ করেন: শুধু আকদ, শুধু মিলন, অথবা দুটোই। তাঁর বিবরণে কুরআন শব্দটি ব্যবহার করে আকদ আর তার পরের মিলন মিলিয়ে। ব্যতিক্রম এই আয়াত, কারণ এখানে বিয়ে ও তালাক দুটোই ঘটছে স্পর্শের আগে।"
          },
          {
            "en": "Al-Qurtubi starts from the other end. In its proper sense, he says, nikah means intercourse, and the contract borrows the name because it is the road to it, just as wine is called ithm, sin, because it leads to sin. Yet in the Book of Allah, he adds, the word occurs only in the sense of the contract, for it is part of the Qur'an's courtesy to speak of intercourse by allusion: mulamasa and mumassa, touching, qurban, nearing, taghashshi, covering, and ityan, coming to. They agree on this verse and differ over the rest of the Qur'an.",
            "bn": "কুরতুবী শুরু করেন উল্টো দিক থেকে। তাঁর মতে নিকাহর আসল অর্থ মিলন। আকদকে নিকাহ বলা হয়, কারণ আকদই সেখানে পৌঁছানোর পথ। যেমন মদকে ইসম বা গুনাহ বলা হয়, কারণ তা গুনাহের দিকে টেনে নেয়। তবু তিনি যোগ করেন, আল্লাহর কিতাবে শব্দটি এসেছে কেবল আকদের অর্থেই। কারণ মিলনের কথা ইঙ্গিতে বলা কুরআনের আদবের অংশ: মুলামাসা ও মুমাসসা, অর্থাৎ স্পর্শ; কুরবান, কাছে যাওয়া; তাগাশশী, ঢেকে নেওয়া; আর ইতয়ান, আসা। এই আয়াতে দুজন একমত, মতভেদ কুরআনের বাকি জায়গাগুলো নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Touch, or a Closed Door?",
          "bn": "স্পর্শ, নাকি বন্ধ দরজা?"
        },
        "p": [
          {
            "en": "Al-mu'minat, believing women, describes the usual case, Ibn Kathir explains: by agreement, a woman of the People of the Book falls under the same ruling. He also draws from the verse that divorcing a woman before consummation is permitted. As-Sa'di finds the permission of divorce itself in the verse's tone: Allah tells of it among the believers without blaming or rebuking them, and opens by addressing them as believers. Then comes the condition, min qabli an tamassuhunna, before you have touched them. At-Tabari, al-Baghawi and al-Muyassar all gloss it as before you have intercourse with them.",
            "bn": "আল-মু'মিনাত, মু'মিন নারী, কথাটি এসেছে সাধারণ অবস্থা হিসেবে, ইবন কাসীর ব্যাখ্যা করেন। এ বিধানে আহলে কিতাবের নারীও একই রকম, এতে সবাই একমত। আয়াত থেকে তিনি এটাও বের করেন যে মিলনের আগে স্ত্রীকে তালাক দেওয়া জায়েয। সা'দী তালাক জায়েয হওয়ার কথাটি পান আয়াতের সুর থেকে। আল্লাহ মু'মিনদের এ কাজের কথা জানাচ্ছেন, অথচ তাদের দোষ দিচ্ছেন না, ভর্ৎসনাও করছেন না। আয়াত শুরুই হয়েছে তাদের মু'মিন বলে ডেকে। এরপর আসে শর্তটি: মিন কাবলি আন তামাসসূহুন্না, তাদের স্পর্শ করার আগে। তাবারী, বাগাভী ও মুয়াসসার তিনজনই এর অর্থ করেন: তাদের সঙ্গে মিলনের আগে।"
          },
          {
            "en": "As-Sa'di says that touching means intercourse is agreed, then asks the question the word leaves open: does seclusion count as well, when a husband has been alone with his wife and nothing passed between them? His answer is yes, as the Rightly Guided Caliphs ruled, 'and it is the correct view': whoever was alone with her, whether he lay with her or not, the waiting period falls on her. Ma'arif al-Qur'an holds the same under the name al-khalwa as-sahiha, valid privacy: a meeting alone, with no fear of anyone entering and nothing to prevent intimacy, carries the legal consequences of intercourse.",
            "bn": "সা'দী বলেন, স্পর্শ মানে মিলন, এতে ঐকমত্য আছে। তারপর তিনি সেই প্রশ্ন তোলেন, যা শব্দটি খোলা রেখে দেয়: স্বামী যদি স্ত্রীর সঙ্গে একান্তে থেকে থাকে, অথচ মিলন হয়নি, সেই নির্জনতাও কি গণ্য হবে? তাঁর উত্তর, হ্যাঁ। খুলাফায়ে রাশিদীন এমনই ফতোয়া দিয়েছিলেন, 'আর এটাই সঠিক।' যে স্বামী স্ত্রীর সঙ্গে নির্জনে থেকেছে, মিলন হোক বা না হোক, স্ত্রীর উপর ইদ্দত ওয়াজিব। মাআরিফুল কুরআনের মতও এটাই, সেখানে এর নাম আল-খালওয়া আস-সহীহা, বৈধ নির্জনতা। কারও ঢুকে পড়ার আশঙ্কা নেই, ঘনিষ্ঠতায় কোনো বাধাও নেই, এমন একান্ত সাক্ষাতের আইনি ফল মিলনেরই মতো।"
          }
        ]
      },
      {
        "h": {
          "en": "No Days Left to Count",
          "bn": "গোনার মতো কোনো দিন নেই"
        },
        "p": [
          {
            "en": "Fa-ma lakum 'alayhinna min 'iddatin ta'taddunaha: then you have no waiting period to count against them. At-Tabari explains: no tally of menstrual cycles and no months reckoned against them. Ibn 'Abbas, in his report there, says that a single divorce parts her from him; she has no waiting and may marry whom she wishes. Ibn Kathir calls this agreed among the scholars: she may go and marry at once. Al-Qurtubi says the same, by the text of the Book and the consensus of the community, and adds that once a marriage has been consummated, the waiting is owed, also by consensus.",
            "bn": "ফামা লাকুম আলাইহিন্না মিন ইদ্দাতিন তা'তাদ্দূনাহা: তখন তাদের ব্যাপারে তোমাদের গোনার মতো কোনো ইদ্দত নেই। তাবারী বুঝিয়ে বলেন: হায়েযের হিসাব নেই, তাদের উপর গুনে রাখার মতো মাসও নেই। সেখানে ইবন আব্বাস (রাঃ)-এর বর্ণনায় আছে, একটি তালাকেই সে স্বামী থেকে আলাদা হয়ে যায়। তার কোনো ইদ্দত নেই, যাকে ইচ্ছা বিয়ে করতে পারে। ইবন কাসীর বলেন, এ বিষয়ে আলিমরা একমত: সে চাইলে তখনই গিয়ে বিয়ে করতে পারে। কুরতুবীও তা-ই বলেন, কিতাবের স্পষ্ট বক্তব্য আর উম্মাতের ইজমার ভিত্তিতে। তিনি যোগ করেন, বিয়েতে মিলন হয়ে গেলে ইদ্দত ওয়াজিব, এটাও ইজমা।"
          },
          {
            "en": "Ibn Kathir names a single exception, again by consensus: a widow keeps a waiting period of four months and ten days even if the marriage was never consummated. As-Sa'di draws something from the small word lakum, for you. The waiting is the husband's right, and the verse implies that had he divorced her after touching her, that right over her would have been his. Al-Qurtubi notes that this verse narrows two others, the three-period waiting of 2:228 and the three months of 65:4, which are treated in their own places.",
            "bn": "ইবন কাসীর একটিমাত্র ব্যতিক্রমের কথা বলেন, সেটিও ইজমার ভিত্তিতে: যে নারীর স্বামী মারা গেছে, মিলন না হলেও তাকে ৪ মাস ১০ দিন ইদ্দত পালন করতে হয়। সা'দী ছোট্ট শব্দ লাকুম, তোমাদের জন্য, থেকে একটি কথা বের করেন। ইদ্দত স্বামীর হক। আয়াতের ইঙ্গিত হলো, স্পর্শের পর তালাক দিলে স্ত্রীর উপর এ হক তারই থাকত। কুরতুবী লক্ষ করেন, এ আয়াত আরও দুটি আয়াতের বিধানকে সীমিত করে: ২:২২৮-এর তিনটি কুরু আর ৬৫:৪-এর তিন মাস। সেগুলোর আলোচনা নিজ নিজ জায়গায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Marriage First, Then Divorce",
          "bn": "আগে বিয়ে, তারপর তালাক"
        },
        "p": [
          {
            "en": "The word thumma, then, opened a long debate. Can a man pronounce a divorce on a woman before he has married her, for example by saying, if I marry so-and-so, she is divorced? A large group answered no, arguing from the order of the verse: Allah placed divorce after marriage, so before marriage a divorce has nowhere to fall. Ibn Kathir names Ibn 'Abbas, Sa'id ibn al-Musayyib, al-Hasan al-Basri, 'Ali ibn al-Husayn Zayn al-'Abidin and a group of the early generations, and says this is the position of ash-Shafi'i, Ahmad ibn Hanbal and many others.",
            "bn": "সুম্মা, তারপর, এই ছোট্ট শব্দ থেকে দীর্ঘ এক বিতর্ক শুরু হয়েছে। বিয়ের আগেই কি কোনো পুরুষ কোনো নারীকে তালাক দিতে পারে? যেমন কেউ বলল, অমুককে বিয়ে করলে সে তালাক। একটি বড় দল বলেছে, না। তাদের দলিল আয়াতের বিন্যাস: আল্লাহ তালাককে রেখেছেন বিয়ের পরে, তাই বিয়ের আগে তালাক পড়ার কোনো জায়গাই নেই। ইবন কাসীর নাম নেন ইবন আব্বাস, সাঈদ ইবনুল মুসাইয়্যিব, হাসান বসরী, আলী ইবনুল হুসাইন যাইনুল আবিদীন আর পূর্বসূরিদের একটি দলের। তিনি বলেন, এটিই শাফিঈ, আহমাদ ইবন হাম্বল এবং আরও অনেকের মাযহাব।"
          },
          {
            "en": "Al-Baghawi's list is longer: among the Companions 'Ali, Ibn 'Abbas, Jabir, Mu'adh and 'A'isha; after them Sa'id ibn al-Musayyib, 'Urwa, Shurayh, Sa'id ibn Jubayr, Tawus, 'Ikrima, 'Ata', Mujahid, ash-Sha'bi, Qatada and others, with most scholars and ash-Shafi'i. Al-Qurtubi counts more than thirty Companions, Successors and imams, and says al-Bukhari named twenty-two of them. As-Sa'di carries the reasoning further. If divorce, a complete separation, cannot fall before marriage, then a lesser prohibition such as zihar or ila' cannot either, and he calls this the sounder of the two views.",
            "bn": "বাগাভীর তালিকা আরও লম্বা। সাহাবীদের মধ্যে আলী, ইবন আব্বাস, জাবির, মুআয ও আয়েশা (রাঃ); তাঁদের পরে সাঈদ ইবনুল মুসাইয়্যিব, উরওয়া, শুরাইহ, সাঈদ ইবন জুবাইর, তাউস, ইকরিমা, আতা, মুজাহিদ, শা'বী, কাতাদা প্রমুখ; সঙ্গে অধিকাংশ আলিম ও শাফিঈ। কুরতুবীর হিসাবে সাহাবী, তাবেঈ ও ইমাম মিলিয়ে এ মতের লোক ত্রিশজনেরও বেশি, যাঁদের বাইশজনের নাম বুখারী উল্লেখ করেছেন। সা'দী যুক্তিটাকে আরও এগিয়ে নেন। তালাক মানে পূর্ণ বিচ্ছেদ। সেটাই যদি বিয়ের আগে না পড়ে, তবে জিহার বা ঈলার মতো আংশিক নিষেধ বিয়ের আগে পড়বে না, এ তো আরও সহজে বোঝা যায়। তাঁর মতে আলিমদের দুই মতের মধ্যে এটিই বিশুদ্ধতর।"
          }
        ]
      },
      {
        "h": {
          "en": "Named Woman, Any Woman",
          "bn": "নির্দিষ্ট নারী, নাকি যে কেউ"
        },
        "p": [
          {
            "en": "Al-Baghawi records a report from Ibn Mas'ud that such a divorce does take effect, and calls it the view of Ibrahim an-Nakha'i and the jurists known as ashab ar-ra'y. Rabi'a, Malik and al-Awza'i drew a line: if the man names a particular woman, it takes effect; if he speaks in general, it does not. Ibn Kathir sets out how Malik and Abu Hanifa split. Both held that 'if I marry so-and-so, she is divorced' takes effect when he marries her. For 'every woman I marry is divorced', Malik required a named woman; Abu Hanifa held it reached every woman he married afterwards.",
            "bn": "অন্য পক্ষের কথাও বাগাভী উল্লেখ করেন, ইবন মাসউদ (রাঃ) থেকে বর্ণিত আছে যে এমন তালাক কার্যকর হয়। তাঁর ভাষায় এটি ইবরাহীম নাখঈ ও আসহাবুর রায় নামে পরিচিত ফকীহদের মত। রাবীআ, মালিক ও আওযাঈ মাঝখানে একটি রেখা টেনেছেন: নির্দিষ্ট কোনো নারীর নাম নিলে তালাক কার্যকর, সাধারণভাবে বললে নয়। মালিক ও আবু হানীফার মতভেদ ইবন কাসীর এভাবে দেখান। দুজনেই মনে করতেন, 'অমুককে বিয়ে করলে সে তালাক' বললে বিয়ের সঙ্গে সঙ্গে তালাক পড়ে যায়। কিন্তু 'যাকেই বিয়ে করি সে তালাক' বললে মালিক নির্দিষ্ট নারীর শর্ত রাখেন। আবু হানীফার মতে এরপর সে যাকেই বিয়ে করবে, সে-ই তালাক হয়ে যাবে।"
          },
          {
            "en": "Al-Qurtubi records that Malik, all his companions and a great body of scholars held such a divorce binding when it named a person, a tribe or a town, and explains why a general statement binds nothing: holding him to it would bar him from marriage and push him into hardship. The sharpest reply comes from Ibn 'Abbas, through 'Ikrima, in al-Baghawi: 'They lied about Ibn Mas'ud. If he said it, it is a scholar's slip,' about the man who says, if I marry so-and-so, she is divorced. 'Allah says, when you marry believing women then divorce them; He did not say, when you divorce them then marry them.'",
            "bn": "কুরতুবী লিখে রাখেন, মালিক, তাঁর সব শিষ্য এবং আলিমদের এক বিরাট দল মনে করতেন, কোনো ব্যক্তি, গোত্র বা শহর নির্দিষ্ট করে বিয়ের আগে দেওয়া তালাক বাধ্যকর। সাধারণভাবে বলা কথায় কেন কিছুই বাধ্যকর হয় না, তারও কারণ তিনি দেন: তা মানতে বাধ্য করলে লোকটির বিয়ের পথ বন্ধ হয়ে যেত, আর সে কষ্টে পড়ত। সবচেয়ে কড়া জবাব আসে ইবন আব্বাস (রাঃ) থেকে, ইকরিমার সূত্রে, বাগাভীতে: 'তারা ইবন মাসউদের নামে মিথ্যা বলেছে। তিনি যদি বলেও থাকেন, তবে সেটা এক আলিমের পদস্খলন।' কথাটা সেই লোককে নিয়ে, যে বলে, অমুককে বিয়ে করলে সে তালাক। 'আল্লাহ বলেছেন, যখন তোমরা মু'মিন নারীদের বিয়ে কর, তারপর তালাক দাও। তিনি বলেননি, যখন তালাক দাও, তারপর বিয়ে কর।'"
          },
          {
            "en": "Al-Qurtubi also takes up cases the verse does not name, such as a man who takes his wife back during her waiting and then parts from her before touching her; Dawud, 'Ata' and Malik answer it differently. Every position above belongs to the scholar named and is reported as he gave it. This article settles none of them, gives no ruling for any present-day marriage, court or country, and licenses nothing against any woman or man.",
            "bn": "আয়াতে নেই এমন কিছু অবস্থাও কুরতুবী আলোচনা করেন। যেমন কেউ ইদ্দতের মধ্যে স্ত্রীকে ফিরিয়ে নিল, তারপর স্পর্শ না করেই আলাদা হয়ে গেল। এ প্রশ্নে দাউদ, আতা ও মালিকের উত্তর ভিন্ন ভিন্ন। ওপরের প্রতিটি মত যাঁর নামে এসেছে তাঁরই, আর যেভাবে তিনি বলেছেন সেভাবেই তুলে ধরা হলো। এ লেখা এর কোনোটির মীমাংসা করে না। আজকের কোনো বিয়ে, আদালত বা দেশের জন্য কোনো বিধান দেয় না, আর কোনো নারী বা পুরুষের বিরুদ্ধে কিছুর অনুমতিও দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing He Does Not Own",
          "bn": "যা তার মালিকানায় নেই"
        },
        "p": [
          {
            "en": "Ibn Kathir adds that a hadith has come to the same effect, from 'Amr ibn Shu'ayb, from his father, from his grandfather, recorded by Ahmad, Abu Dawud, at-Tirmidhi and Ibn Majah. At-Tirmidhi's wording (1181) is: \"There is no vow for the son of Adam over what he has no control, and there is no emancipating he can do for one whom he does not own, and there is no divorce for him regarding that which he has no control over.\" At-Tirmidhi's own page (1181) grades it hasan sahih.",
            "bn": "ইবন কাসীর যোগ করেন, এ অর্থে একটি হাদীসও এসেছে, আমর ইবন শুআইব থেকে, তিনি তাঁর পিতা থেকে, তিনি তাঁর দাদা থেকে। আহমাদ, আবু দাউদ, তিরমিযী ও ইবন মাজাহ এটি বর্ণনা করেছেন। তিরমিযীর (১১৮১) ভাষ্য: \"যে বিষয়ে আদম সন্তানের কোনো অধিকার নেই, তাতে তার মানত চলে না; যার সে মালিক নয়, তাকে সে আযাদ করতে পারে না; আর যার উপর তার কোনো অধিকার নেই, তাতে তার তালাকও চলে না।\" তিরমিযীর নিজের পাতায় (১১৮১) এর মান হাসান সহীহ।"
          },
          {
            "en": "Ibn Kathir also cites Ibn Majah. From 'Ali (2049) Ibn Majah records: \"There is no divorce before marriage.\" From al-Miswar ibn Makhrama (2048) he records a version that adds manumission. Ibn Majah grades neither. Al-Baghawi relays a report on the same subject from Jabir through his own chain; no collector grades it here, so it is only mentioned. These narrations speak of divorce in general. None of the commentators presents them as the occasion of this verse; they bring them in support of the ruling drawn from thumma.",
            "bn": "ইবন কাসীর ইবন মাজাহর বর্ণনাও উল্লেখ করেন। আলী (রাঃ) থেকে ইবন মাজাহ (২০৪৯) বর্ণনা করেন: \"বিয়ের আগে কোনো তালাক নেই।\" মিসওয়ার ইবন মাখরামা থেকে (২০৪৮) তিনি এমন একটি ভাষ্য আনেন, যাতে দাস আযাদ করার কথাও যুক্ত। ইবন মাজাহ এর কোনোটিরই মান বলেননি। বাগাভী নিজের সনদে জাবির (রাঃ) থেকে এ বিষয়ে একটি বর্ণনা আনেন। কোনো সংকলক এখানে তার মান বলেননি, তাই শুধু উল্লেখ করা হলো। এসব বর্ণনা তালাক নিয়ে সাধারণ কথা বলে। কোনো তাফসীরকার এগুলোকে এ আয়াত নাযিলের প্রেক্ষাপট হিসেবে আনেননি। এনেছেন সুম্মা থেকে পাওয়া বিধানের সমর্থনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Half the Dower, or a Gift?",
          "bn": "অর্ধেক মোহর, নাকি উপহার?"
        },
        "p": [
          {
            "en": "Fa-matti'uhunna, so provide for them: give them something to enjoy, goods or property, at-Tabari explains. Whether the gift is still owed when a dower was named is disputed; the main debate, with the report of Umayma bint Sharahil that Ibn Kathir cites here, is told at 2:236. On this verse, at-Tabari reports through Qatada that Sa'id ibn al-Musayyib held the gift abrogated by 2:237, which gives half a named dower. Al-Qurtubi cites Sa'id for this too, and al-Baghawi gives it as Qatada's view.",
            "bn": "ফামাত্তিঊহুন্না, তাই তাদের কিছু সামগ্রী দাও। তাবারীর ব্যাখ্যায়: তাদের এমন কিছু দাও যা তারা ভোগ করতে পারে, পণ্য হোক বা নগদ সম্পদ। মোহর ধার্য থাকলেও এ উপহার পাওনা কি না, তা নিয়ে মতভেদ আছে। মূল বিতর্ক, আর ইবন কাসীর এখানে উমাইমা বিনতে শারাহীলের যে বর্ণনা আনেন, দুটোই ২:২৩৬-এর আলোচনায় বলা হয়েছে। এ আয়াতে তাবারী কাতাদার সূত্রে সাঈদ ইবনুল মুসাইয়্যিবের মত আনেন: এখানকার উপহারের বিধান রহিত হয়েছে ২:২৩৭ দিয়ে, যেখানে ধার্য মোহরের অর্ধেক দেওয়ার কথা আছে। কুরতুবীও সাঈদের নামে এটি আনেন, আর বাগাভী একে কাতাদার মত বলেন।"
          },
          {
            "en": "Ibn 'Abbas, in at-Tabari and Ibn Kathir, divides the cases: if a dower was named, she has only the half; if not, he gives her a gift by his means, and that is the gracious release. Al-Baghawi adds a view, given as 'it is said', that the gift is a recommendation alongside the half, and another that it is owed in every case, by the verse's outward wording. As-Sa'di takes the division: the halved dower suffices in place of the gift. Ibn Kathir reads mut'a here as wider than the half or the gift alone, covering both.",
            "bn": "ইবন আব্বাস (রাঃ), তাবারী ও ইবন কাসীরের বর্ণনায়, অবস্থাকে দুই ভাগ করেন। মোহর ধার্য থাকলে সে কেবল অর্ধেক পাবে। না থাকলে স্বামী নিজের সামর্থ্য অনুযায়ী তাকে উপহার দেবে, আর সেটাই সুন্দর বিদায়। বাগাভী 'বলা হয়' বলে একটি মত আনেন, যাতে অর্ধেক মোহরের সঙ্গে উপহারটি মুস্তাহাব। আরেকটি মতে আয়াতের বাহ্যিক ভাষা অনুযায়ী উপহার সব অবস্থাতেই পাওনা। সা'দী ভাগ করার মতটি নেন: অর্ধেক মোহরই উপহারের জায়গা পূরণ করে। ইবন কাসীরের পাঠে এখানকার মুত'আ শুধু অর্ধেক মোহর বা শুধু উপহারের চেয়ে প্রশস্ত, দুটোকেই তা ধারণ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Parting Without a Quarrel",
          "bn": "ঝগড়া ছাড়াই বিদায়"
        },
        "p": [
          {
            "en": "Wa-sarrihuhunna sarahan jamilan, and release them with a gracious release. At-Tabari: let them go their way in what is fair. Al-Qurtubi gives two readings and a third: for Ibn 'Abbas, the gift by the man's means; for Qatada, divorcing her while she is pure, without intercourse; and, as 'it is said', sending them back to their families, so that the man and the divorced woman do not stay in one place. Al-Muyassar says the gift mends their hearts, and they go with gracious discretion, without hurt or harm.",
            "bn": "ওয়া সাররিহূহুন্না সারাহান জামীলা, আর তাদের বিদায় দাও উত্তম বিদায়ে। তাবারী: ন্যায়সংগতভাবে তাদের পথ ছেড়ে দাও। কুরতুবী দুটি ব্যাখ্যা দেন, সঙ্গে তৃতীয় একটি। ইবন আব্বাস (রাঃ)-এর মতে এটি স্বামীর সামর্থ্য অনুযায়ী উপহার। কাতাদার মতে, স্ত্রী পবিত্র অবস্থায় থাকতে মিলন ছাড়াই তালাক দেওয়া। আর 'বলা হয়' বলে আনা মতে, তাদের নিজ পরিবারের কাছে ফিরিয়ে দেওয়া, যাতে পুরুষটি আর তালাকপ্রাপ্তা নারী এক জায়গায় না থাকে। মুয়াসসার বলে, উপহারটি তাদের মনের কষ্ট লাঘব করে, আর তারা বিদায় নেয় সুন্দর আড়াল রেখে, কোনো কষ্ট বা ক্ষতি ছাড়া।"
          },
          {
            "en": "As-Sa'di gives the phrase its widest reach. The parting should come without dispute, insults or claims; whoever parts from a wife, before consummation or after it, should part beautifully, each praising the other, because an ugly parting breeds much harm as each runs the other down. Ma'arif al-Qur'an adds that the command bars even harsh words and taunts. Whatever the legal details, the manner asked for is plain: an ending that leaves her free, puts something in her hand, and leaves no story told against anyone.",
            "bn": "সা'দী কথাটিকে সবচেয়ে দূর পর্যন্ত নিয়ে যান। বিচ্ছেদ হবে বিবাদ ছাড়া, গালাগাল ছাড়া, দাবি-দাওয়া ছাড়া। মিলনের আগে হোক বা পরে, যে-ই স্ত্রী থেকে আলাদা হয়, তার বিদায় হওয়া চাই সুন্দর, যেখানে দুজনই একে অপরের প্রশংসা করে। কুৎসিত বিচ্ছেদে অনেক অনিষ্ট জন্মায়, কারণ তখন দুজনই একে অপরের নিন্দা করে বেড়ায়। মাআরিফুল কুরআন যোগ করে, এ আদেশ কটু কথা আর খোঁটাও নিষেধ করে। আইনের খুঁটিনাটি যেমনই হোক, চাওয়া আচরণটি স্পষ্ট: এমন বিদায়, যা তাকে মুক্ত করে দেয়, তার হাতে কিছু তুলে দেয়, আর কারও বিরুদ্ধে কোনো গল্প রেখে যায় না।"
          }
        ]
      }
    ]
  },
  "33:50": {
    "sections": [
      {
        "h": {
          "en": "Set Among Personal Rulings",
          "bn": "ব্যক্তিগত বিধানের মাঝে"
        },
        "p": [
          {
            "en": "The fiftieth verse of al-Ahzab sits inside a run of rulings that touch the Prophet ﷺ and his household directly. The verses just before had named his offices — witness, bearer of good tidings, warner, and caller to Allah — and had given the believers a rule of their own about releasing a wife divorced before the marriage was consummated in 33:49. Now the address turns fully to him. Allah sets out, almost name by name, the women whom marriage has made lawful to His Messenger, and the verses in 33:51 and 33:52 will first order and then narrow that circle.",
            "bn": "আল-আহযাবের পঞ্চাশতম আয়াত এমন একগুচ্ছ বিধানের ভেতরে বসে আছে, যেগুলো সরাসরি নবী ﷺ ও তাঁর ঘরকে স্পর্শ করে। ঠিক আগের আয়াতগুলো তাঁর দায়িত্বগুলো নাম ধরে বলেছিল: সাক্ষী, সুসংবাদদাতা, সতর্ককারী ও আল্লাহর পথে আহ্বানকারী। আর মুমিনদের দিয়েছিল তাদের নিজেদের বিধান—স্পর্শের আগে তালাক পাওয়া স্ত্রীকে কীভাবে বিদায় দিতে হয়, ৩৩:৪৯ আয়াতে। এবার সম্বোধন পুরোপুরি তাঁর দিকে ফেরে। আল্লাহ প্রায় নাম ধরে ধরে জানিয়ে দেন, বিয়ের দিক থেকে কোন নারীরা তাঁর রাসূলের জন্য বৈধ। আর পরের ৩৩:৫১ ও ৩৩:৫২ আয়াত সেই বৃত্তকে আগে সাজাবে, তারপর সংকুচিত করবে।"
          },
          {
            "en": "Al-Qurtubi points out that the words made lawful imply that something had first been withheld. Before this, he relays from Ibn ʿAbbas, the Prophet ﷺ could marry among the people as he wished, and his wives felt that keenly; then Allah restricted him to those named here, and they were glad of it. Al-Qurtubi adds that although this verse stands earlier in the recited order, it was sent down after the verse that limited him, much as the two verses on widows in al-Baqarah are placed in one order and were revealed in another.",
            "bn": "কুরতুবী বলেন, 'বৈধ করেছি' কথাটি বুঝিয়ে দেয় যে আগে কিছু একটা আটকে রাখা ছিল। ইবন আব্বাস থেকে তিনি বর্ণনা করেন, এর আগে নবী ﷺ মানুষের মধ্যে যাকে ইচ্ছে বিয়ে করতে পারতেন, আর তাঁর স্ত্রীদের কাছে তা ভারী ঠেকত। তারপর আল্লাহ তাঁকে এখানে উল্লেখ করা নারীদের মধ্যেই সীমিত করে দেন, আর এতে তাঁরা স্বস্তি পান। কুরতুবী আরও বলেন, তিলাওয়াতের ক্রমে এ আয়াত আগে থাকলেও নাজিল হয়েছে সেই আয়াতের পরে যা তাঁকে সীমিত করেছিল—যেমন আল-বাকারায় বিধবাদের নিয়ে দুটি আয়াত এক ক্রমে সাজানো, অথচ নাজিল হয়েছে অন্য ক্রমে।"
          }
        ]
      },
      {
        "h": {
          "en": "Wives Whose Dues Were Paid",
          "bn": "যাদের মোহর দেওয়া হয়েছে"
        },
        "p": [
          {
            "en": "The verse opens with your wives to whom you have given their due. At-Tabari and Ibn Kathir read the word rendered compensation as the mahr, the marriage-gift, citing Mujahid that it means their dowries. These are not women he is now being told to seek; they are the wives already in his house, whose bridal dues he had already settled. The permission gathers them up and affirms them rather than opening a new door — a reassurance set before the clauses that do open new doors.",
            "bn": "আয়াত শুরু হয় 'তোমার স্ত্রীগণ, যাদের মোহর তুমি দিয়ে দিয়েছ' দিয়ে। তাবারী ও ইবন কাসীর 'উজূর' শব্দটিকে মোহর অর্থে পড়েন, বিয়ের দেনমোহর, আর মুজাহিদ থেকে তাঁরা আনেন যে এর মানে তাদের মোহরানা। এরা এমন কোনো নারী নন যাদের এখন খুঁজে নিতে বলা হচ্ছে। এরা তাঁর ঘরে থাকা স্ত্রীরাই, যাদের দেনমোহর তিনি আগেই চুকিয়ে দিয়েছেন। অনুমতিটি তাঁদের একসঙ্গে ধরে নিশ্চিত করে, নতুন কোনো দরজা খোলে না। যে ধারাগুলো সত্যিই নতুন দরজা খোলে, তার আগে এ যেন এক আশ্বাস।"
          },
          {
            "en": "Ma'arif al-Qur'an makes a careful point here. The phrase to whom you have given their due is not a condition on which wife is lawful; it states a fact — that the Prophet ﷺ had paid each wife her mahr promptly and in full, never leaving it an unpaid debt, and that this is a practice for the community to imitate. What is genuinely particular to him appears only by implication: at the time these words came down he already had more than four wives, which is lawful for him though not for the believers.",
            "bn": "মাআরিফুল কুরআন এখানে একটি সূক্ষ্ম কথা তোলে। 'যাদের মোহর তুমি দিয়ে দিয়েছ'—এটি কোন স্ত্রী বৈধ তার শর্ত নয়, বরং একটি বাস্তবতা জানায়: নবী ﷺ প্রত্যেক স্ত্রীর মোহর তৎক্ষণাৎ ও পুরোপুরি আদায় করেছেন, কখনো তা বকেয়া রেখে দেননি, আর এটি উম্মতের অনুসরণের জন্য আদর্শ। সত্যিকার অর্থে তাঁর নিজস্ব যা, তা কেবল ইঙ্গিতে আসে: এ কথা যখন নাজিল হয় তখনই তাঁর ঘরে চারজনের বেশি স্ত্রী ছিলেন, যা তাঁর জন্য বৈধ হলেও মুমিনদের জন্য নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Read in Its Own Century",
          "bn": "নিজের শতকের আলোয়"
        },
        "p": [
          {
            "en": "Next comes and those your right hand possesses from what Allah has returned to you. At-Tabari and al-Baghawi explain this of the bondwomen who came into his keeping through what war returned to the Muslims, and al-Qurtubi notes that fayʾ means what Allah gave back from the disbelievers. This is a clause that must be read inside its own world: the institution of captivity was part of warfare across the whole of the seventh-century Near East, and the Qur'an addresses a reality it did not invent.",
            "bn": "এরপর আসে 'আর আল্লাহ তোমাকে যা ফিরিয়ে দিয়েছেন তার মধ্য থেকে তোমার মালিকানাধীন যারা'। তাবারী ও বাগভী এটিকে ব্যাখ্যা করেন সেই দাসীদের দিয়ে, যারা যুদ্ধের মাধ্যমে মুসলিমদের হাতে এসে তাঁর তত্ত্বাবধানে এসেছিল। কুরতুবী বলেন, 'ফায়' মানে আল্লাহ কাফিরদের কাছ থেকে যা ফিরিয়ে দিয়েছেন। এ ধারা অবশ্যই তার নিজের কালের ভেতরে রেখে পড়তে হবে: বন্দিত্বের প্রথা তখন গোটা সপ্তম শতকের নিকট-প্রাচ্যজুড়ে যুদ্ধেরই অংশ ছিল। কুরআন এমন এক বাস্তবতাকে সম্বোধন করছে, যা সে নিজে তৈরি করেনি।"
          },
          {
            "en": "Ibn Kathir's examples show the direction the law actually moved: Safiyyah bint Huyayy, taken among the captives of Khaybar, he set free and made her freedom her bridal gift, and Juwayriyah bint al-Harith he likewise freed and then married. The whole weight of the Qur'an falls on chastity and dignity, and here the movement runs toward liberation and lawful marriage. So the clause needs stating plainly: it describes a law of its own age and licenses nothing against any living person, is no warrant for cruelty or seizure, and its trajectory ran toward the freeing of slaves the Qur'an urges as worship.",
            "bn": "ইবন কাসীরের উদাহরণগুলো দেখিয়ে দেয়, বিধান আসলে কোন দিকে এগিয়েছে: খায়বারের বন্দিদের মধ্য থেকে পাওয়া সাফিয়্যা বিনতে হুয়াই-কে তিনি মুক্ত করে তাঁর মুক্তিকেই দেনমোহর বানান, আর জুওয়াইরিয়া বিনতে হারিসকেও একইভাবে মুক্ত করে তারপর বিয়ে করেন। কুরআনের গোটা ভার পড়ে সতীত্ব ও মর্যাদার ওপর, আর এখানে গতিটা চলে মুক্তি ও বৈধ বিয়ের দিকে। তাই ধারাটি নিয়ে একটা কথা পরিষ্কার বলে রাখা দরকার। এটি নিজের যুগের এক বিধানের বর্ণনা। আজ বেঁচে থাকা কারও বিরুদ্ধে এটি কিছুই বৈধ করে না, নিষ্ঠুরতা বা কাউকে ধরে নিয়ে যাওয়ার ছাড়পত্রও এটি নয়। এর গতিপথ ছিল দাসমুক্তির দিকে, যাকে কুরআন ইবাদত হিসেবে উৎসাহ দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Cousins Who Emigrated",
          "bn": "হিজরতকারী চাচাত-মামাত বোনেরা"
        },
        "p": [
          {
            "en": "The verse then names the daughters of your paternal uncles and aunts and of your maternal uncles and aunts who emigrated with you. Ibn Kathir reads the permission of cousin-marriage as a balanced middle: the Shariah, he argues, allows marriage to a cousin while forbidding the nearer unions some peoples permitted and the far distance others imposed. Al-Baghawi glosses the paternal line as the women of Quraysh and the maternal line as the women of Banu Zuhrah, the Prophet's ﷺ own kin on both sides.",
            "bn": "এরপর আয়াত নাম নেয় তোমার চাচা ও ফুফুর কন্যাদের, আর তোমার মামা ও খালার কন্যাদের, যারা তোমার সঙ্গে হিজরত করেছে। ইবন কাসীর চাচাত-মামাত বিবাহের অনুমতিকে পড়েন ভারসাম্যপূর্ণ এক মধ্যপন্থা হিসেবে: শরীয়ত চাচাত বোনকে বিয়ের অনুমতি দেয়, অথচ কেউ কেউ যে নিকটতর সম্পর্কের অনুমতি দিত আর কেউ যে বহু দূরত্ব চাপিয়ে দিত, তা নিষেধ করে। বাগভী চাচার দিকটিকে ব্যাখ্যা করেন কুরাইশের নারী বলে, আর মামার দিকটিকে বানু যুহরার নারী বলে, দুই দিক থেকেই নবী ﷺ-এর আপন আত্মীয়।"
          },
          {
            "en": "The restriction who emigrated with you drew disagreement that the commentators preserve. Al-Qurtubi records two readings: that only those kinswomen who made the hijrah to Medina were lawful to him, or that the word points to those who embraced Islam. As-Sa'di holds the migration to be a genuine restriction laid on the Prophet ﷺ, the sounder of the two views, while noting it was never a condition of a valid marriage for anyone else. Al-Baghawi reports that the hijrah condition was later lifted.",
            "bn": "'যারা তোমার সঙ্গে হিজরত করেছে'—এই শর্ত নিয়ে মতভেদ ছিল, যা তাফসীরকারেরা ধরে রেখেছেন। কুরতুবী দুটি পাঠ উল্লেখ করেন: হয় তাঁর আত্মীয়াদের মধ্যে কেবল যারা মদীনায় হিজরত করেছিলেন তারাই তাঁর জন্য বৈধ, নয়তো শব্দটি তাদের বোঝায় যারা ইসলাম গ্রহণ করেছিলেন। সা'দী মনে করেন, হিজরত নবী ﷺ-এর ওপর রাখা একটি প্রকৃত শর্ত, আর এটিই দুটি মতের মধ্যে অধিক সঠিক; তবে তিনি বলেন, অন্য কারও বৈধ বিবাহের জন্য এ কখনো শর্ত ছিল না। বাগভী জানান, হিজরতের শর্ত পরে তুলে নেওয়া হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Offered Without a Dower",
          "bn": "মোহর ছাড়া নিবেদন"
        },
        "p": [
          {
            "en": "Then the clause the verse itself marks as unique: a believing woman, if she offers herself to the Prophet, if the Prophet wishes to marry her — exclusively for you, not for the believers. A woman might give herself in marriage without a dower, and he might accept, should he wish; and then the fence, khalisatan laka, this alone is for you. The Qur'an does not leave the exclusivity to be inferred. It says it in the sentence itself, so no reader can mistake a special permission for a common rule.",
            "bn": "তারপর সেই ধারা, যাকে আয়াত নিজেই আলাদা বলে চিহ্নিত করে: কোনো মুমিন নারী যদি নিজেকে নবীর কাছে নিবেদন করে, আর নবী যদি তাকে বিয়ে করতে চান—এটা কেবল তোমার জন্য, মুমিনদের জন্য নয়। কোনো নারী মোহর ছাড়াই নিজেকে বিয়ের জন্য নিবেদন করতে পারে, আর তিনি চাইলে কবুল করতে পারেন। তারপরই বেড়া, খালিসাতান লাকা, এটা একমাত্র তোমার জন্য। কুরআন এই বিশেষত্বকে অনুমানের ওপর ছাড়ে না। বাক্যের ভেতরেই তা বলে দেয়, যাতে কোনো পাঠক বিশেষ অনুমতিকে সাধারণ বিধান বলে ভুল না করে।"
          },
          {
            "en": "Ma'arif al-Qur'an shows how sharp the exception is. For every other Muslim a dower is essential, so essential that if the couple agree to waive it the agreement is void and a customary dower falls due anyway. Only the Prophet ﷺ was permitted to marry on a gift, without any dower, when a woman desired it. Ibn Kathir cites Ikrimah and Qatadah that no woman may offer herself to any man without a guardian and a dower — the one exception in all of this being the Messenger of Allah.",
            "bn": "মাআরিফুল কুরআন দেখায়, এই ব্যতিক্রম কতটা তীক্ষ্ণ। অন্য প্রত্যেক মুসলিমের জন্য মোহর অপরিহার্য, এতটাই যে দম্পতি তা মাফ করে দিতে রাজি হলেও সে চুক্তি বাতিল আর প্রচলিত মোহর তবুও বর্তায়। কেবল নবী ﷺ-কেই অনুমতি দেওয়া হয়েছিল মোহর ছাড়া, হিবার ভিত্তিতে বিয়ে করার, যখন কোনো নারী তা চাইত। ইবন কাসীর ইকরিমা ও কাতাদা থেকে আনেন যে, অভিভাবক ও মোহর ছাড়া কোনো নারী কোনো পুরুষের কাছে নিজেকে নিবেদন করতে পারে না—এই গোটা বিষয়ে একমাত্র ব্যতিক্রম আল্লাহর রাসূল।"
          },
          {
            "en": "As-Sa'di draws the same line from the words themselves. Khalisatan laka, he says, means that the permission of marriage by gift is the Prophet's ﷺ alone; the believers may not marry a woman merely because she has offered herself. So even here, inside a privilege, the verse keeps the believers' ordinary law in view. The honour widens his path where theirs stays fixed, and the text is at pains to keep the two from blurring into each other.",
            "bn": "সা'দী শব্দগুলো থেকেই একই সীমারেখা টানেন। তিনি বলেন, খালিসাতান লাকা মানে হিবার মাধ্যমে বিয়ের অনুমতি কেবল নবী ﷺ-এরই; কোনো নারী নিজেকে নিবেদন করেছে বলেই মুমিনরা তাকে বিয়ে করতে পারে না। তাই এই বিশেষ অধিকারের ভেতরেও আয়াত মুমিনদের সাধারণ বিধানকে চোখের সামনে রাখে। সম্মান তাঁর পথ প্রশস্ত করে, যেখানে তাদের পথ যেমন ছিল তেমনই থাকে। আর আয়াতের ভাষা বিশেষভাবে খেয়াল রাখে, যাতে দুটি পথ মিশে এক না হয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "An Unsettled Permission",
          "bn": "অমীমাংসিত এক অনুমতি"
        },
        "p": [
          {
            "en": "Did the Prophet ﷺ ever act on this clause? The commentators disagree, and they keep the disagreement open rather than settling it. At-Tabari and al-Qurtubi relay from Ibn ʿAbbas, and from Mujahid, that he never took a wife by gift at all — that every wife came to him by a marriage contract or through lawful ownership, and that the words if she offers herself state a condition that need not have come to pass. On this view the clause grants a permission he simply never used.",
            "bn": "নবী ﷺ কি কখনো এ ধারা অনুযায়ী আমল করেছিলেন? এ নিয়ে তাফসীরকারদের মধ্যে মতভেদ আছে, আর তাঁরা মতভেদটা মিটিয়ে না দিয়ে খোলাই রেখেছেন। তাবারী ও কুরতুবী ইবন আব্বাস ও মুজাহিদ থেকে বর্ণনা করেন, হিবা হিসেবে, অর্থাৎ কোনো নারীর নিজেকে দান করার মাধ্যমে, তিনি কখনো কোনো স্ত্রী গ্রহণ করেননি। তাঁর প্রত্যেক স্ত্রী এসেছেন বিয়ের আকদের মাধ্যমে, নয়তো বৈধ মালিকানার সূত্রে। আর 'যদি নিজেকে নিবেদন করে' কথাটি একটি শর্ত মাত্র; শর্তটি বাস্তবে ঘটতেই হবে, এমন নয়। এই মত অনুযায়ী ধারাটি তাঁকে এমন এক অনুমতি দিয়েছে, যা তিনি কখনো কাজে লাগাননি।"
          },
          {
            "en": "Others held that he did have such a wife, but then they differ over who she was. Al-Baghawi and al-Qurtubi gather the names that were proposed: Maymunah bint al-Harith, Zaynab bint Khuzaymah, Umm Sharik, and Khawla bint Hakim, with az-Zamakhshari counting four such women in all. Al-Qurtubi himself observes that the reports conflict. The honest conclusion is the one the sources leave us: the ruling stands in the Qur'an whether or not it was ever exercised, and no single woman can be named as the one beyond dispute.",
            "bn": "অন্য একদল আলিমের মতে, এমন স্ত্রী তাঁর ছিলেন; কিন্তু তিনি কে, তা নিয়ে আবার তাঁদের মধ্যে মতভেদ। যেসব নাম এসেছে, বাগভী ও কুরতুবী সেগুলো একত্র করেছেন: মাইমূনা বিনতে হারিস, যাইনাব বিনতে খুযাইমা, উম্মে শারিক আর খাওলা বিনতে হাকিম। যামাখশারীর হিসাবে এমন নারী মোট চারজন। কুরতুবী নিজেই বলেছেন, বর্ণনাগুলো একটি আরেকটির সঙ্গে মেলে না। তাই সূত্রগুলো আমাদের যেখানে রেখে যায়, সৎভাবে সেখানেই থামতে হয়: অনুমতিটি কাজে লাগানো হোক বা না হোক, বিধানটি কুরআনে আছে; আর কোনো একজন নারীকে নিঃসন্দেহে 'সেই নারী' বলা যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "What ʿĀʾishah Witnessed",
          "bn": "আয়েশা যা দেখেছেন"
        },
        "p": [
          {
            "en": "One sound report ties the whole clause to a scene in the Prophet's ﷺ own house. Al-Bukhari records in his Sahih, from ʿĀʾishah: Khawla bint Hakim was one of those ladies who presented themselves to the Prophet ﷺ for marriage. ʿĀʾishah said, Doesn't a lady feel ashamed for presenting herself to a man? But when the verse You may postpone the turn of any of them you please (33:51) was revealed, ʿĀʾishah said, O Allah's Messenger ﷺ, I do not see but that your Lord hurries in pleasing you.",
            "bn": "একটি সহীহ বর্ণনা গোটা ধারাটিকে নবী ﷺ-এর নিজের ঘরের একটি ঘটনার সঙ্গে জুড়ে দেয়। ইমাম বুখারী তাঁর সহীহ গ্রন্থে আয়েশা থেকে বর্ণনা করেছেন: খাওলা বিনতে হাকিম ছিলেন সেই নারীদের একজন, যাঁরা বিয়ের জন্য নবী ﷺ-এর কাছে নিজেদের পেশ করেছিলেন। আয়েশা বললেন, একজন নারী পুরুষের কাছে নিজেকে পেশ করতে লজ্জা পায় না? কিন্তু যখন নাজিল হলো, 'তাদের মধ্যে যাকে ইচ্ছে তুমি পিছিয়ে রাখতে পার' (৩৩:৫১), তখন আয়েশা বললেন, হে আল্লাহর রাসূল ﷺ, আমি তো দেখছি, আপনার রব আপনার ইচ্ছা পূরণে একটুও দেরি করেন না।"
          },
          {
            "en": "The report settles several things at once. The offering of oneself in marriage was real and known in Medina, not a mere hypothesis; more than one woman did it, for ʿĀʾishah speaks of those ladies; and yet it remained the Prophet's ﷺ exclusive permission, never a door opened for the believers. ʿĀʾishah's own frankness, her surprise and even her jealousy, is preserved in the Sahih without embarrassment, a mark of how honestly the household's life was recorded for later readers.",
            "bn": "এই এক বর্ণনা থেকেই কয়েকটি বিষয় পরিষ্কার হয়ে যায়। বিয়ের জন্য নিজেকে পেশ করার ঘটনা মদীনায় সত্যিই ঘটত, সবাই তা জানত; এটা নিছক কোনো অনুমান নয়। একজনের বেশি নারী এমন করেছিলেন, কারণ আয়েশা 'সেই নারীদের' কথা বলছেন। তবু এ অনুমতি ছিল কেবল নবী ﷺ-এর জন্য খাস; অন্য মুমিনদের জন্য এ পথ কখনো খোলা হয়নি। আয়েশার খোলামেলা কথা, তাঁর বিস্ময়, এমনকি তাঁর ঈর্ষাও সহীহ গ্রন্থে কোনো সংকোচ ছাড়াই সংরক্ষিত আছে। এতে বোঝা যায়, পরের পাঠকদের জন্য নবী-পরিবারের জীবন কতটা সততার সঙ্গে লিখে রাখা হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Believers' Settled Rule",
          "bn": "মুমিনদের নির্ধারিত বিধান"
        },
        "p": [
          {
            "en": "Having set out what is special to him, the verse turns to the community: We certainly know what We have obligated upon them concerning their wives and those their right hands possess. At-Tabari and Ibn Kathir read this as the settled law for the believers — no more than four free wives, and marriage only with a guardian, two witnesses, and a dower, as 4:3 lays down the limit. The Prophet's ﷺ permissions are named as exceptions precisely so the norm is not mistaken for them.",
            "bn": "নবী ﷺ-এর জন্য যা বিশেষ, তা বলে দেওয়ার পর আয়াত সাধারণ মুমিনদের দিকে ফেরে: 'মুমিনদের ওপর তাদের স্ত্রী ও মালিকানাধীন দাসীদের ব্যাপারে আমি যা ফরজ করেছি, তা আমি ভালোই জানি।' তাবারী ও ইবন কাসীর এখানে মুমিনদের জন্য স্থির হয়ে থাকা বিধানটি দেখেন: স্বাধীন স্ত্রী চারজনের বেশি নয়, আর বিয়ে হবে কেবল অভিভাবক, দুজন সাক্ষী ও মোহর দিয়ে; ৪:৩ আয়াত এই সীমা বেঁধে দিয়েছে। নবী ﷺ-এর অনুমতিগুলোকে কুরআন আলাদা করে ব্যতিক্রম বলে চিনিয়ে দিয়েছে ঠিক এ কারণেই, যাতে কেউ সাধারণ নিয়মকে সেগুলোর সঙ্গে গুলিয়ে না ফেলে।"
          },
          {
            "en": "The verse closes its address to him with so that there be no hardship upon you. Ma'arif al-Qur'an draws out the subtlety: some of these rulings plainly ease his way, such as more than four wives and marriage without a dower, while others add conditions that look harder, such as the requirement that his wife be a believer who had emigrated. Yet all of them are gathered under the lifting of hardship, because the stricter clauses spared him a distress that laxity would have brought.",
            "bn": "নবী ﷺ-কে সম্বোধন শেষ হয় এই কথায়: 'যাতে তোমার ওপর কোনো অসুবিধা না থাকে।' মাআরিফুল কুরআন এখানে একটি সূক্ষ্ম কথা ধরিয়ে দেয়। এসব বিধানের কিছু স্পষ্টই তাঁর পথ সহজ করে দেয়, যেমন চারজনের বেশি স্ত্রী আর মোহর ছাড়া বিয়ে। আবার কিছু বিধান এমন শর্ত জুড়ে দেয়, যা দেখতে বেশি কঠিন, যেমন তাঁর স্ত্রীকে মুমিন ও হিজরতকারী হতে হবে। তবু সবগুলোকেই 'অসুবিধা দূর করা'র মধ্যে ধরা হয়েছে, কারণ কড়া শর্তগুলো তাঁকে এমন এক কষ্ট থেকে বাঁচিয়েছে, যা ঢিলেঢালা নিয়ম থাকলে আসত।"
          }
        ]
      },
      {
        "h": {
          "en": "Burden, Not Indulgence",
          "bn": "ভার, ভোগ নয়"
        },
        "p": [
          {
            "en": "Behind the legal clauses lies a life shaped by mission, not appetite. The Prophet's ﷺ marriages carried the work of prophethood: alliances that knit tribes to the new community, the care of widows left after battle, and above all the teaching of the ummah through the Mothers of the Believers, who carried his household's guidance to the world. The commentators note restraint, not indulgence; soon after this verse, 33:52 forbade him further wives, and al-Qurtubi lists marriage among the few things made lawful to him while far more was made forbidden or obligatory.",
            "bn": "এসব বিধানের পেছনে আছে এমন এক জীবন, যা গড়ে উঠেছিল দাওয়াতের দায়িত্বে, প্রবৃত্তির টানে নয়। নবী ﷺ-এর বিয়েগুলোও ছিল নবুয়তের কাজেরই অংশ: এতে বিভিন্ন গোত্র নতুন মুসলিম সমাজের সঙ্গে বাঁধা পড়েছে, যুদ্ধে স্বামী হারানো বিধবারা আশ্রয় পেয়েছেন। সবচেয়ে বড় কথা, উম্মুল মুমিনীনদের মাধ্যমে উম্মত দ্বীন শিখেছে; তাঁরাই তাঁর ঘরের শিক্ষা দুনিয়ার কাছে পৌঁছে দিয়েছেন। তাফসীরকারেরা এখানে সংযম দেখেন, ভোগ নয়। এ আয়াতের অল্প পরেই ৩৩:৫২ তাঁকে আর কোনো বিয়ে করতে নিষেধ করে। আর কুরতুবী দেখান, তাঁর জন্য যে অল্প কয়েকটি জিনিস বিশেষভাবে হালাল করা হয়েছিল, বিয়ে তার একটি; অথচ তাঁর জন্য হারাম বা ফরজ করা বিষয় ছিল এর চেয়ে অনেক বেশি।"
          },
          {
            "en": "This needs saying without hedging. The verse concerns the Prophet's ﷺ unique station before Allah, and it licenses nothing against any living person. It is not a template for men today, who are held to the believers' law of a dower, a guardian, and witnesses; and it is not a demeaning of women, whose dignity the verse guards — in the mahr paid, in the faith required, in the honour of the marriages it names. To read it as a permission for oneself is to miss the one word the Qur'an placed there to prevent exactly that: khalisatan.",
            "bn": "এ কথা কোনো রাখঢাক ছাড়াই বলা দরকার। আয়াতটি আল্লাহর কাছে নবী ﷺ-এর অনন্য মর্যাদার কথা বলে; আজকের কোনো জীবিত মানুষের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। আজকের পুরুষদের জন্য এটা অনুসরণের নমুনা নয়; তারা মুমিনদের সাধারণ বিধানেই বাঁধা: মোহর, অভিভাবক আর সাক্ষী। নারীর অবমাননাও এতে নেই। বরং আয়াত নারীর মর্যাদা রক্ষা করে: আদায় করা মোহরে, শর্ত করা ঈমানে, আর যে বিয়েগুলোর কথা বলে সেগুলোর সম্মানে। একে নিজের জন্য অনুমতি ভেবে পড়লে সেই শব্দটিই চোখ এড়িয়ে যায়, যা কুরআন ঠিক এই ভুল ঠেকাতে সেখানে বসিয়েছে: খালিসাতান।"
          },
          {
            "en": "And then the verse rests on mercy: and ever is Allah Forgiving and Merciful. As-Sa'di reads the closing as part of Allah's special care for His Messenger, widening for him what was not widened for others; al-Muyassar hears in it forgiveness for the believers' sins and mercy in the ease granted them. For the reader the lesson travels home: an honour from Allah is a trust to be carried, its limits kept and its weight borne, and never an excuse turned loose on other people.",
            "bn": "তারপর আয়াত এসে থামে রহমতে: 'আল্লাহ বড়ই ক্ষমাশীল, পরম দয়ালু।' সা'দীর মতে এই শেষ কথাটি তাঁর রাসূলের প্রতি আল্লাহর বিশেষ যত্নেরই অংশ: অন্যদের জন্য যা প্রশস্ত করা হয়নি, তাঁর জন্য তা প্রশস্ত করা হয়েছে। আর মুয়াসসার এতে শোনেন মুমিনদের গুনাহের মাগফিরাত, আর তাদের যে সহজতা দেওয়া হয়েছে তাতে রহমত। পাঠকের জন্যও শিক্ষাটা ঘরের কথা: আল্লাহর দেওয়া সম্মান একটি আমানত। তার সীমা মানতে হয়, তার ভার বইতে হয়; অন্যের ওপর চড়াও হওয়ার অজুহাত হিসেবে তাকে কখনো ব্যবহার করা চলে না।"
          }
        ]
      }
    ]
  },
  "33:52": {
    "sections": [
      {
        "h": {
          "en": "Gratitude Drawn as a Limit",
          "bn": "সীমার রূপে কদর"
        },
        "p": [
          {
            "en": "La yahillu laka n-nisa'u min ba'd: women are not lawful to you after this, nor may you exchange them for other wives, even if their beauty pleases you, except what your right hand possesses; and Allah is ever, over all things, a Watcher. Verse 33:50 had named the women who were lawful to the Prophet ﷺ, and 33:51 had given him latitude with regard to his wives. This verse closes the passage by drawing a line. In 33:53 the address turns to the believers and their manners at his door.",
            "bn": "লা ইয়াহিল্লু লাকান নিসাউ মিন বাদ: এরপর আর কোনো নারী তোমার জন্য হালাল নয়, তাঁদের বদলে অন্য স্ত্রী গ্রহণও নয়, অন্যদের সৌন্দর্য তোমাকে মুগ্ধ করলেও নয়। ব্যতিক্রম শুধু তোমার ডান হাত যাদের মালিক। আর আল্লাহ সবকিছুর উপর নজর রাখেন। ৩৩:৫০ আয়াত একে একে বলেছিল নবী ﷺ-এর জন্য কারা হালাল। ৩৩:৫১ স্ত্রীদের ব্যাপারে তাঁকে কিছুটা স্বাধীনতা দিয়েছিল। এ আয়াত সীমা টেনে সেই আলোচনা শেষ করে। এরপর ৩৩:৫৩ আয়াতে কথা ঘুরে যায় মুমিনদের দিকে, তাঁর দরজায় তাদের আদব নিয়ে।"
          },
          {
            "en": "As-Sa'di hears the line as thanks. This, he writes, is gratitude from Allah, who has never ceased to be Shakur, appreciative of good, toward the wives of His Messenger, may Allah be pleased with them. They had chosen Allah, His Messenger and the home of the Hereafter, so He had mercy on them and kept His Messenger to them alone. Al-Muyassar says it in its own words: an honour to them, and thanks for the goodness of what they had done. The choice itself is told in 33:28 and 33:29.",
            "bn": "সা'দী এই সীমার মধ্যে শোনেন কৃতজ্ঞতা। তিনি লেখেন, এ হলো আল্লাহর পক্ষ থেকে কদর, যিনি চিরকালই শাকূর, বান্দার ভালো কাজের কদর করেন। এ কদর তাঁর রাসূলের স্ত্রীদের জন্য, আল্লাহ তাঁদের উপর সন্তুষ্ট হোন। তাঁরা আল্লাহ, তাঁর রাসূল আর আখিরাতের ঘর বেছে নিয়েছিলেন। তাই আল্লাহ তাঁদের প্রতি রহম করলেন, আর রাসূলকে কেবল তাঁদের মধ্যেই সীমিত রাখলেন। মুয়াসসার নিজের ভাষায় বলে: এ তাঁদের জন্য সম্মান, আর তাঁদের সুন্দর কাজের কদর। সেই বেছে নেওয়ার কথা আছে ৩৩:২৮ ও ৩৩:২৯ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Fears Taken Away",
          "bn": "দুটি ভয় দূর হলো"
        },
        "p": [
          {
            "en": "What did the line give them? As-Sa'di counts two securities. They were safe from having another wife brought in beside them, and they were safe from divorce. The ground he gives: Allah had decreed that they are the Prophet's ﷺ wives in this world and in the Hereafter, with no parting between him and them. On this reading, what might have changed in their home on any day was now settled by Allah's own word.",
            "bn": "এ সীমা তাঁদের কী দিল? সা'দী দুটি নিরাপত্তার কথা বলেন। তাঁদের পাশে আর কোনো স্ত্রী আনা হবে না, এ ব্যাপারে তাঁরা নিশ্চিন্ত হলেন। নিশ্চিন্ত হলেন তালাক থেকেও। কারণটাও তিনি বলেন: আল্লাহ ফয়সালা করে দিয়েছেন, তাঁরা দুনিয়া ও আখিরাতে নবী ﷺ-এরই স্ত্রী, তাঁর আর তাঁদের মধ্যে কোনো বিচ্ছেদ নেই। এ পাঠে, তাঁদের ঘরে যা যেকোনো দিন বদলে যেতে পারত, আল্লাহর কথায় তা এখন স্থির।"
          },
          {
            "en": "At-Tabari reads the opening words differently, yet he reaches a like assurance through the second clause. Allah had made them the Mothers of the Believers and had given them the choice between the life of this world and the home of the Hereafter, and they chose Allah and His Messenger. For that, he says, they became unlawful to any other man, and the Prophet ﷺ was kept from parting with them by divorce. The bond was held from both sides.",
            "bn": "আয়াতের শুরুর কথাগুলো তাবারী অন্যভাবে পড়েন। তবু দ্বিতীয় বাক্যাংশ থেকে তিনি কাছাকাছি নিশ্চয়তায় পৌঁছান। আল্লাহ তাঁদের বানিয়েছেন মুমিনদের মা। দুনিয়ার জীবন আর আখিরাতের ঘরের মধ্যে বেছে নেওয়ার সুযোগ দিয়েছেন, আর তাঁরা বেছে নিয়েছেন আল্লাহ ও তাঁর রাসূলকে। তাবারী বলেন, এ কারণেই তাঁরা অন্য সবার জন্য হারাম হয়ে গেলেন, আর তালাক দিয়ে তাঁদের ছেড়ে দেওয়া থেকে নবী ﷺ-কেও বিরত রাখা হলো। বন্ধনটা ধরে রাখা হলো দুই দিক থেকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "After Whom, or After What?",
          "bn": "কার পরে, নাকি কীসের পরে?"
        },
        "p": [
          {
            "en": "The words min ba'd, after this, leave something unsaid: after what? At-Tabari begins by noting that the interpreters differed. One group reads: after the wives you have now, the nine who were given the choice and chose Allah and His Messenger. He relays this from Ibn 'Abbas (RA) and from Qatada; al-Qurtubi gives it from al-Hasan, Ibn Sirin and Abu Bakr ibn 'Abd ar-Rahman. As-Sa'di and al-Muyassar follow it. On this reading the verse limits the number: these wives, and no more.",
            "bn": "মিন বাদ, অর্থাৎ 'এরপর'। কিন্তু কীসের পর, আয়াত তা খুলে বলে না। তাবারী শুরুতেই জানান, তাফসীরকারেরা এ নিয়ে একমত নন। একটি দলের মতে অর্থ হলো: এখন যাঁরা তোমার স্ত্রী, তাঁদের পর। অর্থাৎ সেই ৯ জন, যাঁদের ইখতিয়ার দেওয়া হলে তাঁরা আল্লাহ ও তাঁর রাসূলকে বেছে নিয়েছিলেন। তাবারী এ মত আনেন ইবন আব্বাস (রাঃ) ও কাতাদা থেকে। কুরতুবী আনেন হাসান, ইবন সীরীন ও আবু বকর ইবন আবদুর রহমান থেকে। সা'দী ও মুয়াসসারও এ পথেই চলেন। এ পাঠে আয়াত সংখ্যার সীমা বেঁধে দেয়: এই স্ত্রীরাই, আর কেউ নন।"
          },
          {
            "en": "A second group reads: after the kinds of women just named in 33:50. Ubayy ibn Ka'b (RA) was asked whether the Prophet ﷺ could have married again had his wives passed away, and he answered: what would have prevented him? Shown this verse, he explained that Allah had made certain kinds of women lawful to him, recited 33:50, and said that only then was he told that women after this were not. 'Ikrima and ad-Dahhak are reported with the same view. At-Tirmidhi (3215) also carries a report from Ibn 'Abbas (RA) on this subject, which he grades hasan and knows only through 'Abd al-Hamid ibn Bahram.",
            "bn": "দ্বিতীয় দলের মতে অর্থ হলো: ৩৩:৫০ আয়াতে যেসব শ্রেণির নারীর কথা এইমাত্র বলা হলো, তাদের পর। উবাই ইবন কাব (রাঃ)-কে জিজ্ঞেস করা হয়েছিল, নবী ﷺ-এর স্ত্রীরা ইন্তেকাল করলে তিনি কি আবার বিয়ে করতে পারতেন? তিনি বললেন, তাতে বাধা কীসের? তখন এ আয়াতের কথা তোলা হলে তিনি বুঝিয়ে দিলেন, আল্লাহ তাঁর জন্য কয়েক শ্রেণির নারী হালাল করেছিলেন। ৩৩:৫০ পড়ে শোনালেন, তারপর বললেন, এর পরেই তাঁকে বলা হয়েছে: এরপর আর কোনো নারী তোমার জন্য হালাল নয়। ইকরিমা ও দাহহাক থেকেও একই মত বর্ণিত। এ বিষয়ে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা তিরমিযীতেও (৩২১৫) আছে, তিনি সেটিকে হাসান বলেছেন আর জানিয়েছেন, কেবল আবদুল হামীদ ইবন বাহরামের সূত্রেই তা তাঁর জানা।"
          },
          {
            "en": "At-Tabari prefers the second reading, because these words follow directly on We have made lawful to you your wives, and he finds no proof that either verse cancels the other. Ibn Kathir takes at-Tabari's position to cover both the kinds of women named and the nine who were then his wives. He calls it good and thinks many of the early scholars may have meant just that, since many of them are reported with both readings and the two do not conflict. The question is left open here.",
            "bn": "তাবারী দ্বিতীয় পাঠটি বেছে নেন। তাঁর যুক্তি, কথাটা এসেছে 'আমি তোমার জন্য হালাল করেছি তোমার স্ত্রীদের' এই ঘোষণার ঠিক পরে, আর এক আয়াত অন্যটিকে রহিত করেছে, এমন কোনো প্রমাণ তিনি পান না। ইবন কাসীরের মতে তাবারীর কথায় দুটোই ধরা পড়ে: নাম নেওয়া শ্রেণিগুলো, আর তখন যে ৯ জন তাঁর স্ত্রী ছিলেন তাঁরাও। মতটিকে তিনি ভালো বলেন। তাঁর ধারণা, সালাফের অনেকে হয়তো এটাই বুঝিয়েছেন, কারণ তাঁদের অনেকের কাছ থেকে দুই রকম কথাই বর্ণিত আছে, আর দুটির মধ্যে বিরোধ নেই। প্রশ্নটা এখানে খোলাই রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "What Mujahid and Abu Umama Heard",
          "bn": "মুজাহিদ ও আবু উমামার পাঠ"
        },
        "p": [
          {
            "en": "Mujahid is reported with a third reading: after this means outside the circle of Muslim women, so that no woman of another faith would become a Mother of the Believers. At-Tabari does not accept it. The verse before, he argues, never mentions a permission covering all Muslim women, only particular groups, so after this cannot point back to something that was not said. Al-Qurtubi calls the reading remote for the same reason. The dispute is over what a phrase refers to; it passes no judgement on any person or community now.",
            "bn": "মুজাহিদ থেকে তৃতীয় একটি পাঠ বর্ণিত: 'এরপর' মানে মুসলিম নারীদের বাইরে, যাতে অন্য ধর্মের কোনো নারী মুমিনদের মা না হন। তাবারী এটি মানেন না। তাঁর যুক্তি, আগের আয়াতে সব মুসলিম নারীকে হালাল করার কথা কোথাও নেই, আছে কেবল নির্দিষ্ট কয়েকটি শ্রেণি। যা বলাই হয়নি, 'এরপর' শব্দটা তার দিকে ফিরতে পারে না। কুরতুবীও একই কারণে পাঠটিকে দূরের বলে মনে করেন। বিতর্কটা একটি শব্দের ইঙ্গিত নিয়ে। আজকের কোনো মানুষ বা সম্প্রদায় সম্পর্কে এতে কোনো রায় নেই।"
          },
          {
            "en": "A fourth comes from Abu Umama ibn Sahl ibn Hunayf, in al-Qurtubi: since they were forbidden to marry after him, he was forbidden to marry anyone besides them. Ma'arif al-Qur'an relays a similar balance from Ibn 'Abbas (RA): the wives were kept for the Prophet ﷺ alone, and he was kept for them. The ruling about them comes in the very next verse, 33:53, which forbids marrying them after him. On this reading the two verses answer each other: what was asked of them was asked of him too.",
            "bn": "চতুর্থ মত আবু উমামা ইবন সাহল ইবন হুনাইফের, কুরতুবী তা এনেছেন: তাঁর পরে অন্য কাউকে বিয়ে করা তাঁদের জন্য হারাম হয়েছিল, তাই তাঁদের ছাড়া অন্য কাউকে বিয়ে করা তাঁর জন্যও হারাম হলো। মাআরিফুল কুরআন ইবন আব্বাস (রাঃ) থেকে প্রায় একই ভারসাম্যের কথা আনে: স্ত্রীরা কেবল নবী ﷺ-এর জন্য, আর তিনিও কেবল তাঁদের জন্য। তাঁদের বিধানটি এসেছে ঠিক পরের আয়াতে, ৩৩:৫৩, যেখানে তাঁর পরে তাঁদের বিয়ে করা নিষিদ্ধ হয়েছে। এ পাঠে আয়াত দুটি একে অন্যের জবাব: তাঁদের কাছে যা চাওয়া হয়েছে, তাঁর কাছেও তা-ই চাওয়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "No One in Their Place",
          "bn": "তাঁদের জায়গায় আর কেউ নয়"
        },
        "p": [
          {
            "en": "Wa-la an tabaddala bihinna min azwaj: nor that you exchange them for other wives. At-Tabari again records several readings and prefers this: the Prophet ﷺ may not divorce the wives who chose Allah, His Messenger and the home of the Hereafter and put others in their place. He relays it from ad-Dahhak, and al-Muyassar and as-Sa'di explain the clause in the same way. Al-Baghawi, also from ad-Dahhak, adds the reason met above: Allah had made them the Mothers of the Believers.",
            "bn": "ওয়া লা আন তাবাদ্দালা বিহিন্না মিন আযওয়াজ: আর তাঁদের বদলে অন্য স্ত্রী গ্রহণও নয়। তাবারী এখানেও কয়েকটি পাঠ আনেন, আর বেছে নেন এটি: যে স্ত্রীরা আল্লাহ, তাঁর রাসূল ও আখিরাতের ঘর বেছে নিয়েছিলেন, তাঁদের তালাক দিয়ে সে জায়গায় অন্য কাউকে আনা নবী ﷺ-এর জন্য বৈধ নয়। এ অর্থ তিনি আনেন দাহহাক থেকে। মুয়াসসার ও সা'দীও কথাটা এভাবেই বোঝান। বাগাভী দাহহাক থেকেই কারণটা যোগ করেন, যা উপরে এসেছে: আল্লাহ তাঁদের মুমিনদের মা বানিয়েছেন।"
          },
          {
            "en": "Ma'arif al-Qur'an weighs this clause under two readings of after this. If the verse closed all further marriage, he could neither add a wife nor put another in the place of one he had. If the kinds of women named in 33:50 stayed open to him, it was still not lawful to part with a wife in order to replace her. Ibn Kathir reads the words narrowly: they forbid adding to the wives and exchanging any of them, and he takes them no further. On each of these readings, no wife of his was to be replaced.",
            "bn": "মাআরিফুল কুরআন এ বাক্যাংশটি 'এরপর' কথাটির দুই পাঠের সঙ্গেই মিলিয়ে দেখে। আয়াত যদি পরের সব বিয়ে বন্ধ করে থাকে, তবে তিনি নতুন স্ত্রী আনতে পারতেন না, কারও জায়গায় অন্য কাউকেও নয়। আর ৩৩:৫০ আয়াতে বলা শ্রেণিগুলো যদি তাঁর জন্য খোলা থেকে থাকে, তবু কোনো স্ত্রীকে বিদায় দিয়ে তাঁর জায়গায় অন্য কাউকে আনা বৈধ ছিল না। ইবন কাসীর কথাটা সীমিত অর্থে পড়েন: এতে নিষেধ আছে স্ত্রীদের সংখ্যা বাড়ানোর, আর তাঁদের কারও বদলে অন্য কাউকে আনার। এর বেশি কিছু তিনি এ থেকে নেন না। প্রতিটি পাঠেই একটি কথা এক: তাঁর কোনো স্ত্রীর জায়গায় অন্য কেউ আসবেন না।"
          },
          {
            "en": "Wa-law a'jabaka husnuhunna: even if their beauty were to please you. The beauty meant, as as-Sa'di and al-Muyassar make clear, is that of other women, not of the wives themselves. The clause is a supposition. It takes the case in which people most easily look for an exception and says that the rule holds there too. The words name no event and no person, and they say nothing against the wives. Their place in his house did not hang on comparison with anyone.",
            "bn": "ওয়া লাও আ'জাবাকা হুসনুহুন্না: তাদের সৌন্দর্য তোমাকে মুগ্ধ করলেও। সা'দী ও মুয়াসসার স্পষ্ট করে দেন, এখানে অন্য নারীদের সৌন্দর্যের কথা বলা হচ্ছে, স্ত্রীদের নয়। কথাটা ধরে নেওয়া এক অবস্থার। যে অবস্থায় মানুষ সবচেয়ে সহজে নিয়মে ছাড় খোঁজে, সেখানেও নিয়ম বহাল, এটুকুই বলা হলো। শব্দগুলোতে কোনো ঘটনার উল্লেখ নেই, কারও নাম নেই, স্ত্রীদের বিরুদ্ধেও কিছু নেই। তাঁর ঘরে তাঁদের জায়গা কারও সঙ্গে তুলনার উপর দাঁড়িয়ে ছিল না।"
          },
          {
            "en": "The opening verb is recited in two ways. Al-Baghawi records that Abu 'Amr and Ya'qub read la tahillu, with a ta', and the others la yahillu, with a ya'. Al-Qurtubi passes on al-Mubarrad's explanation: with the ta' the women are taken as a group, with the ya' as all women together. That the ruling of the verse stays the same under both is this article's own inference, not something quoted from either of them.",
            "bn": "আয়াতের প্রথম ক্রিয়াটি দুইভাবে তিলাওয়াত হয়। বাগাভী জানান, আবু আমর ও ইয়াকুব পড়েন লা তাহিল্লু, 'তা' দিয়ে। অন্যরা পড়েন লা ইয়াহিল্লু, 'ইয়া' দিয়ে। কুরতুবী মুবাররাদের ব্যাখ্যা উদ্ধৃত করেন: 'তা' দিয়ে পড়লে নারীদের ধরা হয় একটি দল হিসেবে, 'ইয়া' দিয়ে পড়লে সব নারীকে একসঙ্গে। দুই পাঠেই আয়াতের বিধান একই থাকে, এটি এই লেখার নিজের অনুমান, তাঁদের কারও কথা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Did the Restriction Last?",
          "bn": "নিষেধ কি শেষ পর্যন্ত ছিল?"
        },
        "p": [
          {
            "en": "Whether the limit stayed in force is a separate question. At-Tirmidhi (3216) records from 'A'isha (RA): \"The Messenger of Allah (ﷺ) did not die until the women had been made lawful for him.\" He grades it hasan sahih. Beside her word al-Baghawi sets that of Anas (RA), that he died with the prohibition still standing. Al-Baghawi notes that they differed over this, gives both answers and chooses neither.",
            "bn": "সীমাটা বহাল ছিল কি না, সেটা আলাদা প্রশ্ন। তিরমিযী (৩২১৬) আয়িশা (রাঃ) থেকে বর্ণনা করেন: \"নারীদের তাঁর জন্য হালাল করে দেওয়ার আগে আল্লাহর রাসূল ﷺ ইন্তেকাল করেননি।\" হাদীসটিকে তিনি হাসান সহীহ বলেছেন। আয়িশা (রাঃ)-এর কথার পাশে বাগাভী রাখেন আনাস (রাঃ)-এর কথা: নিষেধ বহাল থাকতেই তিনি ইন্তেকাল করেছেন। বাগাভী শুরুতেই বলে নেন, এ নিয়ে মতভেদ আছে। তারপর দুটি জবাবই দেন, কোনোটিকে বেছে নেন না।"
          },
          {
            "en": "If it was lifted, what lifted it? Al-Qurtubi records one view that the Sunna did, as 'A'isha's (RA) report shows, and another that a verse did. For the second he cites Umm Salama (RA), through at-Tahawi and without a grading, who pointed to 33:51. An-Nahhas thought this the most fitting thing said about the verse. Some objected that 33:51 stands before it. Ibn Kathir compares the waiting-period verses of al-Baqarah, 2:234 and 2:240, where the one recited first lifts the one after it.",
            "bn": "যদি তুলে নেওয়া হয়ে থাকে, তবে কীসে? কুরতুবী একটি মত আনেন যে সুন্নাহ তা তুলে নিয়েছে, যেমনটা আয়িশা (রাঃ)-এর বর্ণনায় দেখা যায়। আরেক মতে তুলে নিয়েছে কুরআনেরই আয়াত। এর পক্ষে তিনি তহাবী থেকে উম্মে সালামা (রাঃ)-এর কথা আনেন, তবে বর্ণনার মান বলেন না। উম্মে সালামা (রাঃ) দেখিয়েছিলেন ৩৩:৫১ আয়াতের দিকে। নাহহাসের কাছে এ আয়াত নিয়ে বলা কথার মধ্যে এটাই সবচেয়ে মানানসই। কেউ কেউ আপত্তি তোলেন, ৩৩:৫১ তো এর আগে। ইবন কাসীর তুলনা টানেন সূরা বাকারার ইদ্দতের দুই আয়াতের সঙ্গে, ২:২৩৪ ও ২:২৪০। সেখানে যেটি আগে পড়া হয়, সেটিই পরেরটিকে রহিত করেছে।"
          },
          {
            "en": "At-Tabari sees no cancelling between 33:50 and this verse. Marriage to others among the women made lawful there, he says, was not closed to the Prophet ﷺ, and he then brings 'A'isha's (RA) report. Ibn Kathir holds that the limit was lifted, and then notices what followed: the Prophet ﷺ was permitted to marry, and no marriage took place after it. This was, he writes, so that the favour toward his wives would be the Messenger's ﷺ own. On his telling, what had first been kept by command went on being kept by choice. The commentators do not agree on the history, and no verdict is offered here.",
            "bn": "তাবারীর মতে ৩৩:৫০ আর এ আয়াতের কোনোটি অন্যটিকে রহিত করেনি। তিনি বলেন, সেখানে যাঁদের হালাল করা হয়েছে, তাঁদের মধ্য থেকে অন্য কাউকে বিয়ে করা নবী ﷺ-এর জন্য বন্ধ হয়নি। এরপর তিনি আনেন আয়িশা (রাঃ)-এর বর্ণনাটি। ইবন কাসীরের মতে সীমা তুলে নেওয়া হয়েছিল। তারপর কী হলো, সেটাও তিনি লক্ষ করেন: নবী ﷺ বিয়ের অনুমতি পেলেন, অথচ এরপর আর কোনো বিয়ে হলো না। ইবন কাসীর লেখেন, এমনটা হলো যাতে স্ত্রীদের প্রতি অনুগ্রহটা হয় রাসূল ﷺ-এর নিজের। তাঁর বর্ণনায় যা শুরুতে মানা হয়েছিল আদেশে, পরে তা বজায় থাকল নিজের ইচ্ছায়। ইতিহাসটা নিয়ে তাফসীরকারেরা একমত নন, এখানেও কোনো রায় দেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Words for One Household",
          "bn": "একটি ঘরের জন্য বলা কথা"
        },
        "p": [
          {
            "en": "Illa ma malakat yaminuka, except what your right hand possesses, refers to women held in bondage, a condition that belonged to the law and warfare of that century; the reflection on 33:50 looks at it in its own time. At-Tabari reads the words as an exception from the women mentioned at the start of the verse. The clause speaks of that age, and it gives nobody today a claim over any human being.",
            "bn": "ইল্লা মা মালাকাত ইয়ামীনুক, তোমার ডান হাত যাদের মালিক তারা ছাড়া। এ কথায় বোঝানো হয়েছে দাসত্বে থাকা নারীদের। সে অবস্থা ছিল ওই শতকের আইন ও যুদ্ধের অংশ। ৩৩:৫০ আয়াতের আলোচনায় বিষয়টি তার নিজের সময়ের ভেতরে রেখে দেখা হয়েছে। তাবারী কথাটিকে পড়েন আয়াতের শুরুতে বলা নারীদের থেকে ব্যতিক্রম হিসেবে। বাক্যটি সেই যুগের কথা বলে। আজ কোনো মানুষের উপর মালিকানার দাবি এ থেকে কেউ পায় না।"
          },
          {
            "en": "The rest of the verse needs the same care. It was addressed to the Prophet ﷺ alone, about his own household, and it is no model for anyone's marriage today; the believers have their own rulings, as 33:50 itself says. It licenses nothing against any woman: no ranking of wives, no talk of replacing them, no threat held over a home. Nor does it license a careless word about the Mothers of the Believers, whom it speaks of as wives to be kept and not exchanged.",
            "bn": "আয়াতের বাকি অংশও একই যত্ন চায়। কথাটা বলা হয়েছে কেবল নবী ﷺ-কে, তাঁর নিজের ঘর নিয়ে। আজ কারও দাম্পত্যের জন্য এটি নমুনা নয়। মুমিনদের নিজস্ব বিধান আছে, ৩৩:৫০ নিজেই তা বলে। কোনো নারীর বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না: স্ত্রীদের মধ্যে উঁচু-নিচু করা নয়, বদলে ফেলার কথা তোলা নয়, সংসারের উপর হুমকি ঝুলিয়ে রাখাও নয়। মুমিনদের মায়েদের নিয়ে অসাবধান কথা বলার অনুমতিও দেয় না। আয়াতটি তাঁদের কথা বলে এমন স্ত্রী হিসেবে, যাঁদের ধরে রাখতে হয়, বদলানো যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Keeper Who Never Tires",
          "bn": "যে রক্ষক ক্লান্ত হন না"
        },
        "p": [
          {
            "en": "Wa-kana llahu 'ala kulli shay'in raqiba: and Allah is ever, over all things, a Watcher. Al-Hasan and Qatada explained raqib as hafiz, a keeper, and al-Baghawi glosses it in the same way. At-Tabari fills it out: over what He made lawful to you, what He forbade you and all things besides, Allah is a keeper from whom knowledge of none of it slips away, and keeping it all does not weary Him. So the name covers both the permissions of 33:50 and the limit of this verse.",
            "bn": "ওয়া কানাল্লাহু আলা কুল্লি শাইয়িন রাকীবা: আর আল্লাহ সবকিছুর উপর রাকীব। হাসান ও কাতাদা রাকীবের অর্থ করেছেন হাফীয, যিনি আগলে রাখেন। বাগাভীও একই অর্থ দেন। তাবারী কথাটা আরও খুলে বলেন: তোমার জন্য তিনি যা হালাল করেছেন, যা হারাম করেছেন, আর বাকি সবকিছু, সবই আল্লাহ আগলে রাখেন। তার কোনো কিছুর জ্ঞান তাঁর কাছ থেকে হারায় না, আর এত কিছু আগলে রাখা তাঁকে ক্লান্তও করে না। তাই নামটির আওতায় আছে দুটোই: ৩৩:৫০ আয়াতের অনুমতি, আর এ আয়াতের সীমা।"
          },
          {
            "en": "As-Sa'di adds where things lead. Allah watches over affairs, he says, knows what they will come to, and conducts them in the most complete order and with the most excellent precision. People who choose cannot see the end of what they choose; He sees it. On as-Sa'di's reading, the wives' choice led to this verse and to Allah's own thanks. Anyone who keeps faith at some cost can take heart from that ending. The cost is seen, and so is the place it is going.",
            "bn": "সা'দী এর সঙ্গে জোড়েন পরিণতির কথা। তিনি বলেন, আল্লাহ সব বিষয়ের উপর নজর রাখেন, কোনটা কোথায় গিয়ে ঠেকবে তা জানেন, আর সবচেয়ে পূর্ণ শৃঙ্খলায়, সবচেয়ে নিখুঁতভাবে তা চালান। মানুষ যা বেছে নেয়, তার শেষ দেখতে পায় না। আল্লাহ দেখেন। সা'দীর পাঠে স্ত্রীদের সেই বেছে নেওয়া গিয়ে পৌঁছেছিল এ আয়াতে, আল্লাহর নিজের কদরে। কিছু হারিয়েও যে মানুষ বিশ্বস্ত থাকে, এ সমাপ্তি থেকে সে সাহস পেতে পারে। তার ত্যাগটুকু আল্লাহ দেখছেন, সে ত্যাগ কোথায় পৌঁছাবে তা-ও।"
          }
        ]
      }
    ]
  },
  "33:53": {
    "sections": [
      {
        "h": {
          "en": "Manners at the Prophet's Door",
          "bn": "নবীগৃহের দরজায় আদব"
        },
        "p": [
          {
            "en": "Before this verse come rulings on the Prophet's ﷺ own marriages: what was made lawful to him in 33:50, the latitude among his wives in 33:51, and the closing of further marriages in 33:52. Here the address turns to the believers and their conduct at his door. Ibn Kathir names it the verse of the ḥijāb, holding legal rulings and points of etiquette together. Al-Qurtubi divides it into two matters: the etiquette of the meal and of sitting, and the matter of the screen.",
            "bn": "এর আগের আয়াতগুলো নবী ﷺ-এর নিজের বিয়ে নিয়ে। ৩৩:৫০ আয়াতে তাঁর জন্য কী হালাল করা হয়েছে, ৩৩:৫১ আয়াতে স্ত্রীদের মাঝে তাঁকে দেওয়া ছাড়, আর ৩৩:৫২ আয়াতে নতুন বিয়ের পথ বন্ধ হওয়া। এখানে এসে সম্বোধন ফিরেছে মু’মিনদের দিকে: তাঁর দরজায় তারা কেমন আচরণ করবে। ইবন কাসীর একে বলেন হিজাবের আয়াত, যাতে শরীয়তের বিধান ও আদব দুটোই একসঙ্গে আছে। কুরতুবী আয়াতটিকে দুই ভাগে দেখেন। এক, খাবার ও বসে থাকার আদব। দুই, পর্দার বিষয়।"
          },
          {
            "en": "The verses after it frame it as well. 33:54 reminds the listener that Allah knows whatever is shown or hidden, and 33:55 names the relatives before whom the Prophet's wives carry no blame. Read so, the verse is less a list of prohibitions than a lesson in honouring a household. Its first half teaches guests when to arrive and when to leave; its second places a screen between men who need something and the Prophet's wives. It closes on the gravest matter: marrying his wives after him is forbidden forever.",
            "bn": "পরের আয়াতগুলোও একে ঘিরে রেখেছে। ৩৩:৫৪ মনে করিয়ে দেয়, যা প্রকাশ করা হয় আর যা গোপন রাখা হয়, আল্লাহ সবই জানেন। ৩৩:৫৫ সেই আত্মীয়দের নাম বলে, যাদের সামনে নবীর স্ত্রীদের কোনো দোষ নেই। এভাবে পড়লে আয়াতটি নিষেধের তালিকার চেয়ে বেশি একটা শিক্ষা: একটি পরিবারকে কীভাবে সম্মান করতে হয়। প্রথম অংশ মেহমানকে শেখায় কখন আসতে হবে আর কখন উঠতে হবে। দ্বিতীয় অংশ, যাদের কিছু দরকার সেই পুরুষদের আর নবীর স্ত্রীদের মাঝে একটি আড়াল রাখে। শেষে আসে সবচেয়ে গুরুতর কথা: তাঁর পরে তাঁর স্ত্রীদের বিয়ে করা চিরকালের জন্য নিষিদ্ধ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Morning After Zaynab's Wedding",
          "bn": "যয়নবের বিয়ের পরের সকাল"
        },
        "p": [
          {
            "en": "Al-Baghawi says most commentators tied the verse to the wedding feast of Zaynab bint Jahsh. In al-Bukhari's Ṣaḥīḥ (4792), Anas ibn Malik says: I know this verse, the verse of the ḥijāb, better than anyone. When Zaynab was brought to the Messenger of Allah ﷺ, she was with him in the house. He made food and invited the people, and they sat talking. The Prophet ﷺ kept going out and coming back while they sat talking. Then Allah revealed the verse up to from behind a screen. The screen was put up, and the people rose.",
            "bn": "বাগাভী বলেন, বেশির ভাগ মুফাসসির এ আয়াতকে যুক্ত করেছেন যয়নব বিনত জাহশের বিয়ের ওয়ালিমার সঙ্গে। সহীহ বুখারীতে (৪৭৯২) আনাস ইবন মালিক বলেন: এই আয়াত, অর্থাৎ হিজাবের আয়াত, আমি সবার চেয়ে ভালো জানি। যয়নবকে যখন আল্লাহর রাসূল ﷺ-এর কাছে পাঠানো হলো, তিনি তাঁর সঙ্গে ঘরে ছিলেন। তিনি খাবার তৈরি করে লোকদের দাওয়াত দিলেন। তারা বসে গল্প করতে লাগল। নবী ﷺ বারবার বেরিয়ে যাচ্ছিলেন আর ফিরে আসছিলেন, তারা তখনো বসে গল্প করছিল। তখন আল্লাহ এই আয়াত 'পর্দার আড়াল থেকে' পর্যন্ত নাযিল করলেন। পর্দা টানানো হলো, আর লোকেরা উঠে গেল।"
          },
          {
            "en": "At-Tabari records that scholars differed over the occasion. A second account, also in al-Bukhari (4790), has Anas report ʿUmar saying: I said, O Messenger of Allah, the righteous and the wicked come in to you; if only you would command the Mothers of the Believers to observe the ḥijāb. Then Allah revealed the verse of the ḥijāb. Al-Qurtubi judges the reports of Anas and ʿUmar the soundest, calls the rest weak, and sees no difficulty in one verse descending upon more than one cause.",
            "bn": "তাবারী জানান, নাযিলের উপলক্ষ নিয়ে আলেমদের মতভেদ আছে। বুখারীতেই (৪৭৯০) দ্বিতীয় আরেকটি বর্ণনায় আনাস উমরের (রাঃ) কথা বর্ণনা করেন: আমি বললাম, হে আল্লাহর রাসূল, আপনার কাছে ভালো-মন্দ সব রকম লোক আসে। আপনি যদি উম্মুল মু’মিনীনদের হিজাব পালনের নির্দেশ দিতেন! তখন আল্লাহ হিজাবের আয়াত নাযিল করলেন। কুরতুবীর বিচারে আনাস ও উমরের বর্ণনা দুটিই সবচেয়ে বিশুদ্ধ, বাকিগুলো দুর্বল। আর একটি আয়াত একাধিক কারণে নাযিল হওয়ায় তিনি কোনো অসুবিধা দেখেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Watching the Pot",
          "bn": "হাঁড়ির দিকে চেয়ে বসে থাকা নয়"
        },
        "p": [
          {
            "en": "Ghayra nāẓirīna ināhu: not waiting for its readiness. At-Tabari explains ināhu as the food's being done, a verbal noun from anā, to come due, and cites Mujahid: watching for its ripeness. Al-Baghawi adds that the Arabs said anā al-ḥamīm when water reached its full heat. The picture is a guest who arrives early and sits watching the cooking. Ibn ʿAṭiyyah, quoted by al-Qurtubi, says this was the custom: people came early to a feast to wait for the food, and sat on the same way afterwards.",
            "bn": "গায়রা নাযিরীনা ইনাহু: খাবার তৈরি হওয়ার অপেক্ষায় না থেকে। তাবারী বলেন, ইনাহু মানে খাবার পুরো হয়ে যাওয়া। শব্দটি আনা ক্রিয়ার মাসদার, যার অর্থ সময় হয়ে আসা। তিনি মুজাহিদের ব্যাখ্যা আনেন: খাবার কখন পাকবে, তার অপেক্ষায় থাকা। বাগাভী যোগ করেন, পানি পুরো গরম হয়ে গেলে আরবরা বলত আনাল হামীম। ছবিটা এমন এক মেহমানের, যে আগেভাগে এসে রান্নার দিকে চেয়ে বসে থাকে। কুরতুবী ইবন আতিয়্যার কথা উদ্ধৃত করেন: তখনকার রীতিই ছিল এমন। লোকে খাবারের অপেক্ষায় দাওয়াতে আগে চলে আসত, আর খাওয়ার পরও তেমনি বসে থাকত।"
          },
          {
            "en": "Ibn ʿAṭiyyah adds that the prohibition came for the Prophet's house, yet all the believers were included in it. Ibn Kathir draws from the clause that taṭfīl, turning up uninvited at another's meal, is forbidden, and notes that al-Khaṭīb al-Baghdādī wrote a book censuring such people. Al-Qurtubi relays Ibn al-ʿArabī's point that an invitation is not by itself leave to enter: when you are invited and given leave, then enter. As-Sa'di reduces it to two conditions, permission to come in and a stay only as long as the need.",
            "bn": "ইবন আতিয়্যা আরও বলেন, নিষেধটা এসেছিল নবীর ঘর নিয়ে, তবে সব মু’মিনই এর আওতায় পড়ে। ইবন কাসীর এ অংশ থেকে সিদ্ধান্ত টানেন যে তাতফীল, অর্থাৎ দাওয়াত ছাড়া অন্যের খাবারে গিয়ে হাজির হওয়া, হারাম। তিনি জানান, খতীব বাগদাদী এমন লোকদের নিন্দায় একটি বই লিখেছিলেন। কুরতুবী ইবনুল আরাবীর একটি সূক্ষ্ম কথা আনেন: শুধু দাওয়াত পাওয়াই ঢোকার অনুমতি নয়। দাওয়াত পেয়ে অনুমতি পেলে তবেই প্রবেশ কর। সা’দী পুরো বিষয়টিকে দুটি শর্তে বেঁধে দেন: ভেতরে আসার অনুমতি, আর প্রয়োজন যতটুকু ততটুকুই বসা।"
          }
        ]
      },
      {
        "h": {
          "en": "Rising Once the Plates Are Cleared",
          "bn": "খাওয়া শেষে উঠে পড়া"
        },
        "p": [
          {
            "en": "Fa-idhā ṭaʿimtum fa-ntashirū: when you have eaten, disperse. At-Tabari glosses it as scatter and leave his dwelling, and wa-lā mustaʾnisīna li-ḥadīth as not staying on after the meal to entertain each other with talk. Al-Qurtubi gives the reasoning. Entering was forbidden and became allowed only for the sake of the meal, so once the meal is finished, the cause that permitted it is gone and the prohibition returns.",
            "bn": "ফা ইযা তাইমতুম ফানতাশিরূ: খাওয়া শেষ হলে ছড়িয়ে পড়। তাবারীর ব্যাখ্যায়, আলাদা হয়ে তাঁর ঘর থেকে বেরিয়ে যাও। আর ওয়া লা মুসতা’নিসীনা লিহাদীস মানে, খাওয়ার পর গল্প জমিয়ে বসে থেকো না। কুরতুবী এ নির্দেশের যুক্তিটা খুলে বলেন। প্রবেশ করা ছিল নিষিদ্ধ, শুধু খাওয়ার জন্যই তা বৈধ হয়েছিল। খাওয়া শেষ হলে যে কারণে অনুমতি মিলেছিল তা-ও শেষ, তাই নিষেধ আবার ফিরে আসে।"
          },
          {
            "en": "What exactly troubled the Prophet ﷺ? Ibn Kathir reads it of the three who were carried away by their talk and forgot themselves, then adds, under it is said, that the harm was people entering his houses without leave, which his great modesty kept him from forbidding. At-Tabari's gloss keeps both. Al-Qurtubi records Ismāʿīl ibn Abī Ḥakīm calling this a manner Allah taught to tiresome guests, and Ibn Abī ʿĀʾishah remarking that it is enough, about such guests, that the Sharīʿah itself could not bear them.",
            "bn": "নবী ﷺ-কে ঠিক কোন জিনিসটা কষ্ট দিচ্ছিল? ইবন কাসীর এটিকে সেই তিনজনের ব্যাপারে পড়েন, যারা গল্পে ভেসে গিয়ে নিজেদের কথা ভুলে গিয়েছিল। তারপর 'বলা হয়' কথাটি দিয়ে আরেকটি মত আনেন: কষ্টটা ছিল অনুমতি ছাড়া তাঁর ঘরে লোকদের ঢুকে পড়া, যা প্রবল লজ্জার কারণে তিনি নিষেধ করতেন না। তাবারীর ব্যাখ্যায় দুটোই আছে। কুরতুবী লেখেন, ইসমাঈল ইবন আবী হাকীম একে বলেছেন বিরক্তিকর মেহমানদের জন্য আল্লাহর শেখানো আদব। আর ইবন আবী আয়েশার মন্তব্য: এমন মেহমানদের ব্যাপারে এটুকুই যথেষ্ট যে শরীয়ত নিজেই তাদের সহ্য করেনি।"
          },
          {
            "en": "Ma'arif al-Qur'an takes the measure from the verse's own reason. The rule against lingering holds where staying on burdens the host, because his work waits or others must be fed; where custom makes long talk after a meal no trouble to him, it would not apply, since the verse names the trouble to the Prophet ﷺ as its ground. The verse describes a few guests on one day in one house, remembered as tiresome, not as enemies. It licenses no contempt for any guest or any person now.",
            "bn": "মাআরিফুল কুরআন আয়াতের নিজের বলা কারণ থেকেই মাপকাঠি টানে। তার মতে বসে থাকার নিষেধ খাটে সেখানে, যেখানে দেরি করাটা মেজবানের উপর বোঝা হয়, কারণ তার কাজ পড়ে আছে কিংবা আরও লোককে খাওয়াতে হবে। যেখানে রীতি এমন যে খাওয়ার পর লম্বা আলাপে মেজবানের কষ্ট হয় না, সেখানে এ নিষেধ খাটবে না। কারণ আয়াত নিজেই বলেছে, এ আচরণ নবী ﷺ-কে কষ্ট দিত। আয়াতটি একদিন একটি ঘরে কয়েকজন মেহমানের কথা বলে, যাদের মনে রাখা হয়েছে বিরক্তিকর হিসেবে, শত্রু হিসেবে নয়। আজকের কোনো মেহমান বা কোনো মানুষকে তুচ্ছ করার অনুমতি এতে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "His Modesty, and Allah's Plain Word",
          "bn": "তাঁর লজ্জা, আল্লাহর স্পষ্ট কথা"
        },
        "p": [
          {
            "en": "Fa-yastaḥyī minkum: and he is shy of you. In al-Bukhari's longer report (4793) Anas calls him shadīd al-ḥayāʾ, very shy; in a report Ibn Kathir brings from Ibn Abī Ḥātim, he is the most modest of people. There the bride sat among the guests with her face to the wall, and the Prophet ﷺ went out to greet his other wives rather than ask anyone to go. As-Sa'di calls this the ordinary way of people, above all the generous: they are ashamed to put anyone out of their homes.",
            "bn": "ফা ইয়াসতাহয়ী মিনকুম: আর সে তোমাদের ব্যাপারে লজ্জা পায়। বুখারীর দীর্ঘ বর্ণনায় (৪৭৯৩) আনাস তাঁকে বলেন শাদীদুল হায়া, অর্থাৎ খুবই লাজুক। ইবন কাসীর ইবন আবী হাতিম থেকে যে বর্ণনা আনেন, তাতে তিনি মানুষের মধ্যে সবচেয়ে লাজুক। সেখানে নববধূ মেহমানদের মাঝে দেয়ালের দিকে মুখ ফিরিয়ে বসে ছিলেন। কাউকে চলে যেতে বলার বদলে নবী ﷺ বেরিয়ে গিয়ে অন্য স্ত্রীদের সালাম দিয়ে আসেন। সা’দী একে বলেন মানুষের স্বাভাবিক রীতি, বিশেষত উদার মানুষের। কাউকে নিজের ঘর থেকে বের করে দিতে তাদের লজ্জা লাগে।"
          },
          {
            "en": "Wa-llāhu lā yastaḥyī mina l-ḥaqq: but Allah is not shy of the truth. At-Tabari reads it as Allah is not shy to make it clear to you, though your Prophet was shy and did not say he disliked it. Al-Qurtubi explains that in people shyness arises from a cause, and the verse denies of Allah the cause that produces it in humans. He also recalls that Umm Sulaym opened a question to the Prophet ﷺ with these very words, a report in al-Bukhari (130) on another matter, not on this verse.",
            "bn": "ওয়াল্লাহু লা ইয়াসতাহয়ী মিনাল হাক্ক: কিন্তু আল্লাহ সত্যের ব্যাপারে লজ্জা করেন না। তাবারী এর অর্থ করেন, তোমাদের কাছে বিষয়টি খুলে বলতে আল্লাহ লজ্জা করেন না, যদিও তোমাদের নবী লজ্জায় নিজের অপছন্দের কথা বলেননি। কুরতুবী বুঝিয়ে বলেন, মানুষের মধ্যে লজ্জা আসে কোনো একটা কারণ থেকে, আর আয়াত আল্লাহর ক্ষেত্রে সেই কারণটিকেই নাকচ করে। তিনি এটাও মনে করিয়ে দেন যে উম্মে সুলাইম ঠিক এই কথা দিয়েই নবী ﷺ-এর কাছে একটি প্রশ্ন শুরু করেছিলেন। বর্ণনাটি বুখারীতে আছে (১৩০), তবে তা অন্য বিষয়ে, এ আয়াত নিয়ে নয়।"
          },
          {
            "en": "Two lessons are drawn from the pairing. Ma'arif al-Qur'an sees how far a host honours his guests: teaching was among the Prophet's duties, yet he put off teaching his own guests, lest they feel shamed, until Allah taught it in the Qur'an. As-Sa'di draws the other side. Someone may imagine that leaving a command of the Sharīʿah unsaid is good manners and modesty, but firmness lies in following the command, and whatever goes against it is no part of good manners.",
            "bn": "এই জোড়া থেকে দুটি শিক্ষা টানা হয়েছে। মাআরিফুল কুরআন এতে দেখে মেজবান মেহমানকে কতটা সম্মান করে। মানুষকে শেখানো নবী ﷺ-এর দায়িত্বের অংশ ছিল। তবু নিজের মেহমানরা লজ্জা পাবে ভেবে তিনি শেখানোটা পিছিয়ে রেখেছিলেন, যতক্ষণ না আল্লাহ নিজেই কুরআনে তা শিখিয়ে দিলেন। সা’দী অন্য দিকটা দেখান। কেউ ভাবতে পারে, শরীয়তের কোনো হুকুম না বলাটাই ভদ্রতা আর লজ্জাশীলতা। অথচ দৃঢ়তা হলো হুকুম মেনে চলা, আর যা তার বিরোধী, তা আদবের কিছুই নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Request Through the Curtain",
          "bn": "পর্দার ওপাশ থেকে চাওয়া"
        },
        "p": [
          {
            "en": "Wa-idhā saʾaltumūhunna matāʿan fa-sʾalūhunna min warāʾi ḥijāb: and when you ask them for something, ask from behind a screen. At-Tabari explains it as a curtain between you and them, and you do not go in to them in their rooms. On matāʿ, al-Qurtubi lists what was proposed: household things lent, a legal answer, copies of the Qur'an. His own view is that it covers everything that may be asked, of utensils and every need of religion and this world.",
            "bn": "ওয়া ইযা সাআলতুমূহুন্না মাতাআন ফাসআলূহুন্না মিন ওয়ারাই হিজাব: আর তাদের কাছে কিছু চাইলে পর্দার আড়াল থেকে চাও। তাবারীর ব্যাখ্যায়, তোমাদের আর তাদের মাঝে একটি পর্দা থাকবে, আর তাদের ঘরে ঢুকবে না। মাতা শব্দ নিয়ে কুরতুবী কয়েকটি মত উল্লেখ করেন: ধার দেওয়া গৃহস্থালি জিনিস, কোনো ফতোয়া, কিংবা কুরআনের কপি। তাঁর নিজের মত হলো, চাওয়া যায় এমন সবই এর মধ্যে পড়ে, ঘরের বাসনপত্র থেকে শুরু করে দীন ও দুনিয়ার যেকোনো প্রয়োজন।"
          },
          {
            "en": "Dhālikum aṭharu li-qulūbikum wa-qulūbihinna: that is purer for your hearts and their hearts. At-Tabari says purer from the passing thoughts that arise in men's breasts about women and in women's about men, leaving Satan less way to either. As-Sa'di adds that the further a person stays from what invites wrong, the safer and purer the heart. Al-Qurtubi concludes that no one should trust himself alone with someone not lawful to him. The verse names the hearts of both sides and lays the purity on both.",
            "bn": "যালিকুম আতহারু লিকুলূবিকুম ওয়া কুলূবিহিন্না: এটা তোমাদের অন্তর ও তাদের অন্তরের জন্য বেশি পবিত্র। তাবারী বলেন, পবিত্র সেই সব খেয়াল থেকে, যা নারীদের নিয়ে পুরুষের মনে আর পুরুষদের নিয়ে নারীর মনে উঁকি দেয়। এতে শয়তানের পথও সরু হয়ে আসে। সা’দী যোগ করেন, মন্দের দিকে ডাকে এমন জিনিস থেকে মানুষ যত দূরে থাকে, তার অন্তর তত নিরাপদ ও পবিত্র থাকে। কুরতুবীর সিদ্ধান্ত, যে কারও জন্য হালাল নয়, তার সঙ্গে একান্তে নিজের উপর ভরসা করা উচিত নয়। আয়াত দুই পক্ষের অন্তরের কথাই বলেছে, আর পবিত্রতার দায় রেখেছে দুজনের উপরেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Wives Alone, or All Women?",
          "bn": "শুধু নবীপত্নী, নাকি সব নারী?"
        },
        "p": [
          {
            "en": "The pronoun them points to the Prophet's wives, and the commentators differ over how far the screen reaches beyond them. Some speak only of the wives and stress what is particular to them. Al-Baghawi says that after the verse no one could look at any wife of the Prophet ﷺ, veiled or not. Ibn Kathir reads it as: just as you may not go in to them, do not look at them at all. As-Sa'di says looking at them became forbidden in every case.",
            "bn": "'তাদের' সর্বনামটি নবী ﷺ-এর স্ত্রীদের দিকেই ইঙ্গিত করে। এই আড়ালের বিধান তাঁদের ছাড়িয়ে কতদূর যায়, তা নিয়ে মুফাসসিরদের মধ্যে ভিন্নতা আছে। কেউ কেউ কথা বলেন শুধু স্ত্রীদের নিয়েই, আর জোর দেন তাঁদের বিশেষ অবস্থানের উপর। বাগাভী বলেন, এ আয়াতের পর নবী ﷺ-এর কোনো স্ত্রীর দিকে তাকানোর অধিকার আর কারও রইল না, তাঁর মুখ ঢাকা থাকুক বা না থাকুক। ইবন কাসীরের ব্যাখ্যা: তাঁদের কাছে যেমন ঢুকতে পারবে না, তেমনি তাঁদের দিকে একেবারেই তাকাবে না। সা’দী বলেন, তাঁদের দিকে তাকানো সব অবস্থায় নিষিদ্ধ হয়ে গেল।"
          },
          {
            "en": "Others widen it. At-Tabari's gloss reads: when you ask the wives of the Messenger of Allah ﷺ, and the women of the believers who are not your wives, for something, ask from behind a curtain. Al-Qurtubi holds that all women enter the ruling by its meaning. Ma'arif al-Qur'an says the rule arose from an incident involving the Prophet's wives but holds for the whole community. None of the commentaries read here argues that the screen binds the wives alone; the difference is between those who extend it in words and those who speak only of the wives.",
            "bn": "অন্যরা বিধানটিকে আরও বিস্তৃত করেন। তাবারীর ব্যাখ্যা এমন: তোমরা যখন আল্লাহর রাসূল ﷺ-এর স্ত্রীদের কাছে, এবং মু’মিনদের সেই নারীদের কাছে যারা তোমাদের স্ত্রী নয়, কিছু চাও, তখন পর্দার আড়াল থেকে চাও। কুরতুবীর মতে আয়াতের মর্মের দিক থেকে সব নারীই এ বিধানের মধ্যে পড়েন। মাআরিফুল কুরআন বলে, বিধানটি নবীপত্নীদের এক ঘটনা থেকে এলেও তা গোটা উম্মাহর জন্য। এখানে পড়া কোনো তাফসীর বলেনি যে আড়ালের বিধান শুধু স্ত্রীদের জন্য। পার্থক্য হলো, কেউ স্পষ্ট ভাষায় একে বিস্তৃত করেন, কেউ কথা বলেন শুধু স্ত্রীদের নিয়ে।"
          },
          {
            "en": "Here the article stops. What other women owe in dress and in speech with men is a question for jurists, argued across many verses and reports, and this verse alone does not settle it; the article records what each commentator said and rules on nothing. The verse's own words are measured: it speaks of asking for a need, not of shutting women away, and gives as its reason the purity of two sets of hearts. The covering women wear outdoors comes later, in 33:59.",
            "bn": "এ লেখা এখানেই থামছে। অন্য নারীদের পোশাক কেমন হবে, পুরুষের সঙ্গে কথা বলার নিয়ম কী, এগুলো ফকীহদের আলোচনার বিষয়। বহু আয়াত ও বর্ণনা নিয়ে তাঁরা তা বিচার করেছেন, এই একটি আয়াত একাই তার মীমাংসা করে না। এ লেখা কোনো ফয়সালা দেয় না, শুধু প্রত্যেক মুফাসসির কী বলেছেন তা তুলে ধরে। আয়াতের নিজের ভাষা মাপা। এতে প্রয়োজনে কিছু চাওয়ার কথা আছে, নারীদের আটকে রাখার কথা নেই, আর কারণ হিসেবে আছে দুই পক্ষের অন্তরের পবিত্রতা। ঘরের বাইরে নারীদের আবরণের প্রসঙ্গ আসে পরে, ৩৩:৫৯ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "His Wives, Forever His",
          "bn": "চিরকাল তাঁরই স্ত্রী"
        },
        "p": [
          {
            "en": "Wa-mā kāna lakum an tuʾdhū rasūla llāh: it is not for you to harm the Messenger of Allah. As-Sa'di calls this a comprehensive word and a general rule, covering harm in speech or deed. Al-Qurtubi calls it a repetition of the reason that strengthens the ruling. Then comes the one thing named: nor ever to marry his wives after him. At-Tabari's reason is that they are your mothers, and a man may not marry his mother. As-Sa'di adds that they are his wives in this world and the next, so the bond remains.",
            "bn": "ওয়া মা কানা লাকুম আন তু’যূ রাসূলাল্লাহ: আল্লাহর রাসূলকে কষ্ট দেওয়া তোমাদের কাজ নয়। সা’দী একে বলেন সর্বব্যাপী কথা ও সাধারণ মূলনীতি, যা কথা বা কাজে কষ্ট দেওয়া সবকিছুকে শামিল করে। কুরতুবীর মতে এখানে কারণটা আবার বলা হয়েছে বিধানকে মজবুত করতে। তারপর নাম ধরে আসে একটিমাত্র বিষয়: তাঁর পরে তাঁর স্ত্রীদের কখনো বিয়ে করবে না। তাবারীর কারণ, তাঁরা তোমাদের মা, আর কোনো পুরুষ নিজের মাকে বিয়ে করতে পারে না। সা’দী যোগ করেন, তাঁরা দুনিয়া ও আখিরাত দুই জগতেই তাঁর স্ত্রী, তাই বন্ধনটি অটুট থাকে।"
          },
          {
            "en": "Ibn Kathir reports that the scholars agreed without exception that the wives he left at his death are forbidden to anyone after him. He records two views on a wife he married and then divorced in his lifetime, turning on whether after him reaches her. Al-Qurtubi counts the prohibition among the Prophet's own distinctions, marking his honour and his rank. Al-Muyassar and as-Sa'di both close by noting that the community obeyed this command and kept away from what Allah forbade in it.",
            "bn": "ইবন কাসীর জানান, ইন্তিকালের সময় যে স্ত্রীরা তাঁর বিয়েতে ছিলেন, তাঁর পরে অন্য কারও জন্য তাঁরা হারাম, এ ব্যাপারে আলেমরা একমত। কোনো স্ত্রীকে বিয়ের পর তাঁর জীবদ্দশায় তালাক দেওয়া হলে তার কী হুকুম, এ নিয়ে তিনি দুটি মত উল্লেখ করেন। মতভেদের মূল প্রশ্ন, 'তাঁর পরে' কথাটি তাঁকেও শামিল করে কি না। কুরতুবী এই নিষেধকে গণ্য করেন নবী ﷺ-এর বিশেষ বৈশিষ্ট্যগুলোর একটি হিসেবে, যা তাঁর মর্যাদা ও স্থানকে চিহ্নিত করে। মুয়াসসার ও সা’দী দুজনেই শেষে বলেন, উম্মাহ এই হুকুম মেনে চলেছে আর এতে আল্লাহর নিষেধ থেকে দূরে থেকেছে।"
          },
          {
            "en": "The tafsirs also report that this clause came down about a man who said he would marry a wife of the Prophet ﷺ after his death. Al-Qurtubi relays Ibn ʿAṭiyyah rejecting the attribution of such words to a named Companion, and his own teacher saying such talk befits only ignorant hypocrites. The clause describes what is unthinkable and licenses nothing against any named person. The verse ends: that would be, in Allah's sight, an enormity, which at-Tabari reads as a great sin before Allah.",
            "bn": "তাফসীরগুলোতে এ বর্ণনাও আছে যে এক ব্যক্তি বলেছিল, নবী ﷺ-এর ইন্তিকালের পর সে তাঁর এক স্ত্রীকে বিয়ে করবে, তার প্রসঙ্গেই এ অংশ নাযিল হয়। কুরতুবী জানান, ইবন আতিয়্যা এমন কথা নাম ধরে কোনো সাহাবীর ঘাড়ে চাপানোকে প্রত্যাখ্যান করেছেন। আর কুরতুবীর নিজের উস্তাদ বলেছেন, এমন কথা কেবল অজ্ঞ মুনাফিকদের মুখেই মানায়। তাই এ অংশ যা অকল্পনীয় তারই বর্ণনা দেয়, নাম ধরে কারও বিরুদ্ধে কিছুর অনুমতি দেয় না। আয়াত শেষ হয়: আল্লাহর কাছে এ এক গুরুতর ব্যাপার। তাবারীর ব্যাখ্যায়, আল্লাহর কাছে এ এক বড় গুনাহ।"
          }
        ]
      }
    ]
  },
  "33:55": {
    "sections": [
      {
        "h": {
          "en": "Straight After the Screen",
          "bn": "পর্দার আদেশের ঠিক পরেই"
        },
        "p": [
          {
            "en": "Two verses earlier the screen was set: when you ask the Prophet's wives for something, ask from behind a partition, purer for your hearts and theirs. 33:54 then reminded the hearers that Allah knows whatever they show or hide. Our verse answers the question that ruling left open. As-Sa'di puts it directly. The wording about asking from behind a screen was general, reaching anyone at all, so the close relatives named here had to be excepted from it, and there is no blame on the wives in not screening themselves from them.",
            "bn": "দুই আয়াত আগে পর্দার বিধান এসেছে: নবীর স্ত্রীদের কাছে কিছু চাইলে পর্দার আড়াল থেকে চাও, এতে তোমাদের ও তাঁদের অন্তর বেশি পবিত্র থাকে। ৩৩:৫৪ আয়াত তারপর মনে করিয়ে দিয়েছে, মানুষ যা প্রকাশ করে বা লুকায়, আল্লাহ সবই জানেন। সেই বিধান যে প্রশ্নটা খোলা রেখেছিল, আমাদের আয়াত তার জবাব দেয়। সা'দী কথাটা সোজাসুজি বলেন। আড়াল থেকে চাওয়ার কথাটা ছিল ব্যাপক, যে-কোনো মানুষের বেলায় খাটে। তাই এখানে যে নিকটাত্মীয়দের নাম এসেছে, তাদের আলাদা করে বাদ দেওয়ার দরকার ছিল। তাদের সামনে পর্দা না করলে নবীপত্নীদের কোনো দোষ নেই।"
          },
          {
            "en": "Al-Qurtubi opens with a report that when the verse of the screen came down, the fathers, sons and relatives said to the Messenger of Allah ﷺ: shall we too speak with them from behind a screen? Then this verse was revealed. He gives no chain and names no reporter, none of the other commentaries fetched repeats it, and the tafsir page for 33:55 at quranx carries no entry from al-Wahidi. It is a report one commentator relays, not an established occasion, so the placement is the context.",
            "bn": "কুরতুবী শুরু করেন একটি বর্ণনা দিয়ে। পর্দার আয়াত নাযিল হলে বাবা, ছেলে ও আত্মীয়রা আল্লাহর রাসূল ﷺ-কে জিজ্ঞেস করেছিল: আমরাও কি তাঁদের সঙ্গে পর্দার আড়াল থেকে কথা বলব? তখন এ আয়াত নাযিল হয়। তিনি এর কোনো সনদ দেননি, কোনো বর্ণনাকারীর নামও বলেননি। সংগৃহীত অন্য কোনো তাফসীরে বর্ণনাটি নেই, আর quranx-এ ৩৩:৫৫ আয়াতের তাফসীর পাতায় ওয়াহিদীর কিছু নেই। তাই এটি একজন তাফসীরকারের উদ্ধৃত বর্ণনা, প্রতিষ্ঠিত শানে নুযূল নয়। আয়াতের অবস্থানই তার প্রেক্ষাপট।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Blame Is Lifted",
          "bn": "কোন দায় তুলে নেওয়া হলো"
        },
        "p": [
          {
            "en": "Lā junāḥa ʿalayhinna: there is no blame on them. At-Tabari names them: no fault and no sin on the wives of the Messenger of Allah ﷺ, the mothers of the believers. Al-Jalalayn, on the quranx page, also reads them as the Prophet's wives. Tanwir al-Miqbas, the commentary attributed to Ibn Abbas, widens it to his wives and the wives of the believers. Ibn Kathir frames it generally: Allah commanded women to screen themselves from men not related to them, then explained the relatives before whom they need not.",
            "bn": "লা জুনাহা আলাইহিন্না: তাঁদের কোনো দোষ নেই। তাঁরা কারা, তাবারী নাম ধরে বলেন: আল্লাহর রাসূল ﷺ-এর স্ত্রীগণ, মু'মিনদের মা। তাঁদের কোনো দোষ বা গুনাহ নেই। quranx পাতার জালালাইনও তাঁদের নবীর স্ত্রী হিসেবেই পড়েন। ইবন আব্বাসের নামে প্রচলিত তাফসীর তানবীরুল মিকবাস পরিধি বাড়িয়ে নবীর স্ত্রীদের সঙ্গে মু'মিনদের স্ত্রীদেরও ধরে। ইবন কাসীর কথাটা বলেন সাধারণভাবে। আল্লাহ নারীদের আদেশ দিয়েছিলেন অনাত্মীয় পুরুষের সামনে পর্দা করতে, তারপর জানিয়ে দিলেন কোন আত্মীয়দের সামনে পর্দার দরকার নেই।"
          },
          {
            "en": "What blame, exactly, is removed? At-Tabari records that the people of interpretation differed. Mujahid said, by one chain, that it is putting down the jilbāb before them, and by another, that they may see the women. Qatada said the women were given leave not to screen themselves from them. At-Tabari judges the second the sounder, because the verse comes straight after the verse of the screen. Taking it as an exception from those told to ask from behind a partition is, he says, more fitting than taking it as a fresh statement about something else.",
            "bn": "ঠিক কোন দায়টা তুলে নেওয়া হলো? তাবারী জানান, ব্যাখ্যাকারেরা এখানে ভিন্নমত পোষণ করেছেন। মুজাহিদ একটি সনদে বলেছেন, এর অর্থ তাদের সামনে জিলবাব নামিয়ে রাখা। আরেক সনদে বলেছেন, তারা নারীদের দেখতে পারবে। কাতাদা বলেছেন, নারীদের ছাড় দেওয়া হয়েছে যেন তাদের সামনে পর্দা না করেন। তাবারীর বিচারে দ্বিতীয় মতটিই বেশি সঠিক, কারণ আয়াতটি এসেছে পর্দার আয়াতের ঠিক পরে। যাদের আড়াল থেকে চাইতে বলা হয়েছিল, তাদের ভেতর থেকে এটাকে ব্যতিক্রম ধরাই বেশি মানানসই, অন্য কোনো বিষয়ে নতুন কথা ধরার চেয়ে।"
          },
          {
            "en": "The others gloss it in the same sense. Al-Baghawi says no sin on them in leaving the screen before these. Al-Muyassar says the same, and closes its list with a reason: the great need for these people in service. Al-Jalalayn spells out what the permission covers, seeing them or conversing with them without a screen. At-Tabari's paraphrase also has the wives giving their fathers leave to come in. The household keeps its door, and the verse names who may come through it.",
            "bn": "অন্যরাও একই অর্থে ব্যাখ্যা করেন। বাগাভী বলেন, এদের সামনে পর্দা ছেড়ে দিলে তাঁদের গুনাহ নেই। মুয়াসসারও তাই বলে, আর তালিকার শেষে একটা কারণ জুড়ে দেয়: সেবা ও কাজকর্মে এদের খুব দরকার পড়ে। ছাড়টা কতদূর, জালালাইন খুলে বলেন: পর্দা ছাড়াই তাদের দেখা দেওয়া বা তাদের সঙ্গে কথা বলা। তাবারীর ব্যাখ্যায় আরও আছে, নবীপত্নীরা তাঁদের বাবাদের ভেতরে আসার অনুমতি দেন। ঘরের দরজা থাকেই, আয়াত শুধু বলে দেয় কারা সে দরজা দিয়ে আসতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Five Kinds of Kin",
          "bn": "পাঁচ রকম আত্মীয়"
        },
        "p": [
          {
            "en": "The men are listed in order: their fathers, their sons, their brothers, their brothers' sons, their sisters' sons. At-Tabari pauses on a point of grammar. Ikhwān here means brothers by birth, and he explains the form: akh takes the plural ikhwān just as fatā takes fityān, while ikhwa follows the other pattern, as fitya does. The meaning is the same either way. Arabic allows both plurals, and the verse uses one.",
            "bn": "পুরুষদের তালিকা আসে ক্রমানুসারে: তাদের বাবা, তাদের ছেলে, তাদের ভাই, ভাইয়ের ছেলে, বোনের ছেলে। তাবারী এখানে একটু ব্যাকরণের কথা বলেন। এখানে ইখওয়ান মানে আপন ভাই। শব্দের গঠনটাও তিনি বুঝিয়ে দেন: ফাতা থেকে যেমন বহুবচন ফিতইয়ান, তেমনি আখ থেকে ইখওয়ান। আর ইখওয়া হলো অন্য ছাঁচের বহুবচন, যেমন ফিতইয়া। অর্থ দুই ক্ষেত্রেই এক। আরবি দুটো বহুবচনই চলে, আয়াত একটিকে বেছে নিয়েছে।"
          },
          {
            "en": "Ibn Kathir sets the verse beside 24:31, which lists those before whom a woman may show her adornment, and notes that the verse in an-Nur has additions over this one. Al-Qurtubi says the same in his own words: this verse names some of the mahram relatives, those a woman may never marry, while an-Nur names them all, and he discussed them fully there. That verse has its own entry in this module and is not retold here. Maududi, on the quranx page, quotes al-Alusi that the brothers and the sons of brothers and sisters include such relatives by fosterage as well as by blood.",
            "bn": "ইবন কাসীর আয়াতটিকে ২৪:৩১ আয়াতের পাশে রাখেন। সেখানে আছে, কাদের সামনে নারী তার সাজ প্রকাশ করতে পারে। তিনি বলেন, সূরা নূরের আয়াতে এর চেয়ে বেশি নাম আছে। কুরতুবীও নিজের ভাষায় একই কথা বলেন। এ আয়াতে এসেছে কয়েকজন মাহরাম আত্মীয়ের নাম, অর্থাৎ যাদের সঙ্গে নারীর বিয়ে কখনো বৈধ নয়। সূরা নূরে এসেছে সবার নাম, আর সেখানেই তিনি বিস্তারিত আলোচনা করেছেন। সে আয়াতের আলাদা লেখা এই অংশে আছে, এখানে তার পুনরাবৃত্তি করা হলো না। quranx পাতায় মওদূদী আলূসীর কথা উদ্ধৃত করেন: ভাই, ভাইয়ের ছেলে ও বোনের ছেলের মধ্যে রক্তের আত্মীয়ের মতো দুধের সম্পর্কের আত্মীয়রাও পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Uncles Left Unnamed",
          "bn": "চাচা ও মামার নাম নেই কেন"
        },
        "p": [
          {
            "en": "Someone among the early generations, Ibn Kathir reports, asked why the paternal and maternal uncles are not mentioned in either verse. At-Tabari gives the exchange with its chain, through Dawud from ash-Sha'bi and Ikrimah. The narrator asked what was the matter with the uncle and the maternal uncle, that they were left out. The answer was that the two might describe her to their own sons. Ash-Sha'bi and Ikrimah disliked her putting down her headcover before her maternal or paternal uncle. A second chain at-Tabari gives carries the same, without the clause about describing.",
            "bn": "ইবন কাসীর জানান, পূর্বসূরিদের কেউ প্রশ্ন তুলেছিলেন: দুই আয়াতের কোনোটিতেই চাচা আর মামার নাম নেই কেন? তাবারী সনদসহ কথোপকথনটি এনেছেন, দাউদের সূত্রে শা'বী ও ইকরিমা থেকে। বর্ণনাকারী জিজ্ঞেস করলেন, চাচা আর মামার কী হলো যে তাদের নাম বাদ পড়ল? উত্তর এল, তারা হয়তো তার বর্ণনা নিজেদের ছেলেদের কাছে দিয়ে দেবে। শা'বী ও ইকরিমা অপছন্দ করতেন যে নারী তার চাচা বা মামার সামনে ওড়না নামিয়ে রাখবে। তাবারী আরেকটি সনদে একই কথা এনেছেন, তবে সেখানে বর্ণনা দেওয়ার অংশটুকু নেই।"
          },
          {
            "en": "The worry turns on the cousins. Al-Qurtubi relays az-Zajjaj: an uncle may describe the woman to his son, and since she is lawful in marriage to the son of her uncle, seeing her was disliked for the two. Al-Qurtubi also records that ash-Sha'bi and Ikrimah disliked her removing her headcover before them. But he opens with a different explanation. The uncles are not named because they run in the place of parents, and an uncle may even be called a father: in 2:133 the sons of Ya'qub (AS) speak of the god of your fathers Ibrahim, Isma'il and Ishaq, and Isma'il was his uncle.",
            "bn": "চিন্তাটা আসলে চাচাতো আর মামাতো ভাইদের নিয়ে। কুরতুবী যাজ্জাজের কথা আনেন: চাচা বা মামা হয়তো নারীর বর্ণনা নিজের ছেলেকে দেবেন। আর চাচাতো বা মামাতো ভাইয়ের সঙ্গে তার বিয়ে বৈধ, তাই এই দুজনের তাকে দেখা অপছন্দ করা হয়েছে। শা'বী ও ইকরিমার অপছন্দের কথাও কুরতুবী লিখে রাখেন। তবে তিনি শুরু করেন অন্য এক ব্যাখ্যা দিয়ে। চাচা ও মামার নাম আসেনি, কারণ তাঁরা বাবা-মায়ের জায়গায়। চাচাকে বাবাও বলা যায়। ২:১৩৩ আয়াতে ইয়াকুব (আঃ)-এর ছেলেরা বলে, আপনার পিতৃপুরুষ ইবরাহীম, ইসমাঈল ও ইসহাকের ইলাহ। অথচ ইসমাঈল (আঃ) ছিলেন ইয়াকুব (আঃ)-এর চাচা।"
          },
          {
            "en": "As-Sa'di reasons from the stronger case. The women do not screen themselves from their nephews, to whom they are aunts and over whom they stand higher; all the more, then, they need not screen themselves from their own uncles. He adds that the explicit wording of the other verse naming the uncles takes precedence over anything inferred from this verse. Maududi relays al-Alusi with two reasons: uncles are like parents, or they needed no mention once their sons were named. The early report counsels caution; the later reasons treat the uncles as included. Both stand here, side by side.",
            "bn": "সা'দী যুক্তি দেন জোরালো দৃষ্টান্ত থেকে। ভাতিজা-ভাগনের কাছে নারীরা ফুফু বা খালা, তাদের চেয়ে মর্যাদায় উপরে। তবু তাদের সামনে তাঁরা পর্দা করেন না। তাহলে নিজের চাচা-মামার সামনে পর্দা না করার কথা তো আরও স্বাভাবিক। তিনি আরও বলেন, চাচা-মামার নাম স্পষ্ট করে বলেছে যে অন্য আয়াত, তার সরাসরি ভাষ্য এ আয়াত থেকে টেনে আনা যে-কোনো অনুমানের আগে আসে। মওদূদী আলূসীর দুটো কারণ উদ্ধৃত করেন: চাচা-মামা বাবা-মায়ের মতো, অথবা তাদের ছেলেদের নাম আসার পর তাদের নাম আলাদা করে বলার দরকার ছিল না। পুরোনো বর্ণনাটি সতর্কতার পরামর্শ দেয়, পরের যুক্তিগুলো চাচা-মামাকে তালিকার ভেতরেই ধরে। দুই মতই এখানে পাশাপাশি থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "Women of Their Own",
          "bn": "তাঁদের নিজেদের নারীরা"
        },
        "p": [
          {
            "en": "Wa-lā nisāʾihinna: nor their women. Ibn Kathir says it means not screening from the believing women, and at-Tabari likewise: no blame on them in not screening themselves from the women of the believers. Ibn Zayd, in at-Tabari's chain, said the free believing women may see that adornment, that all of this concerns adornment, and that a woman still may not look at any part of another woman's awra. Al-Jalalayn has their own believing women.",
            "bn": "ওয়া লা নিসাইহিন্না: তাদের নিজেদের নারীদের সামনেও দোষ নেই। ইবন কাসীর বলেন, এর অর্থ মু'মিন নারীদের সামনে পর্দা না করা। তাবারীও তাই বলেন: মু'মিনদের নারীদের সামনে পর্দা না করলে তাঁদের দোষ নেই। তাবারীর সনদে ইবন যায়দ বলেছেন, স্বাধীন মু'মিন নারীরা সেই সাজ দেখতে পারে। তাঁর মতে এর সবটাই সাজসজ্জা নিয়ে, আর এক নারীও অন্য নারীর আওরাতের কোনো অংশের দিকে তাকাতে পারে না। জালালাইন বলেন, তাদের নিজেদের মু'মিন নারীরা।"
          },
          {
            "en": "Al-Baghawi and as-Sa'di both record that the word can be read two ways. Al-Baghawi gives, under it is said, that it means Muslim women, and then, again under it is said, that it covers Muslim women and women of the People of the Book alike, called their women because they are of their kind. As-Sa'di leans to those of their kind in religion, then allows that it may mean women as such, since a woman does not screen herself from a woman. The article records the reading and rules on neither; nothing here licenses suspicion of any woman of another faith.",
            "bn": "বাগাভী ও সা'দী দুজনেই জানান, শব্দটি দুইভাবে পড়া যায়। বাগাভী 'বলা হয়' বলে প্রথমে আনেন, এর অর্থ মুসলিম নারী। তারপর আবার 'বলা হয়' বলে আনেন, এতে মুসলিম নারী আর আহলে কিতাবের নারী দুই-ই পড়ে। তাদের নারী বলা হয়েছে, কারণ তারা তাদেরই জাতের। সা'দী ঝোঁকেন দ্বীনের দিক থেকে যারা তাদের মতো, সেই অর্থের দিকে। তারপর মেনে নেন, এর অর্থ নারী জাতি সাধারণভাবেও হতে পারে, কারণ নারী নারীর সামনে পর্দা করে না। এখানে শুধু ব্যাখ্যাগুলো লিখে রাখা হলো, কোনোটির পক্ষে রায় দেওয়া হলো না। অন্য ধর্মের কোনো নারীকে সন্দেহের চোখে দেখার অনুমতি এখান থেকে মেলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Their Right Hands Hold",
          "bn": "যারা তাঁদের মালিকানায় ছিল"
        },
        "p": [
          {
            "en": "The last group is mā malakat aymānuhunna, those their right hands possess, and here the commentators divide plainly. At-Tabari's gloss is from the men and the women; others, he notes, said from the women only. Ibn Kathir reads it as their male and female slaves, then gives Sa'id ibn al-Musayyib, from Ibn Abi Hatim, that it means female slaves only. Tanwir al-Miqbas says women slaves, not male slaves, and al-Jalalayn has slave-girls or male servants. Ibn Zayd, in at-Tabari, adds that the Prophet's wives did not screen themselves from those they owned.",
            "bn": "শেষ দল মা মালাকাত আইমানুহুন্না, তাঁদের ডান হাত যাদের মালিক। এখানে তাফসীরকারদের মত স্পষ্টভাবে ভাগ হয়ে যায়। তাবারীর ব্যাখ্যা: পুরুষ ও নারী দুই-ই। তবে তিনি জানান, অন্যরা বলেছেন শুধু নারী। ইবন কাসীরের মতে এরা তাদের দাস ও দাসী। তারপর তিনি ইবন আবী হাতিমের সূত্রে সাঈদ ইবনুল মুসাইয়িবের কথা আনেন, এর অর্থ শুধু দাসী। তানবীরুল মিকবাস বলে দাসী, দাস নয়। জালালাইন বলেন দাসী অথবা পুরুষ খাদেম। তাবারীতে ইবন যায়দ যোগ করেন, নবীপত্নীরা তাঁদের মালিকানাধীনদের সামনে পর্দা করতেন না।"
          },
          {
            "en": "Al-Baghawi names the question underneath. They differed, he says, over whether a woman's male slave is her mahram. Some said he is, on the strength of this very clause. Others said he is like any stranger, and that the verse means female slaves rather than male. As-Sa'di attaches one condition: the exemption holds so long as the slave is wholly in her ownership. The disagreement stays here as the commentators left it. No commentary fetched attaches a hadith to this verse; Ibn Kathir, on this clause, only points back to one he cited earlier.",
            "bn": "ভেতরের প্রশ্নটা বাগাভী খুলে বলেন। নারীর মালিকানাধীন পুরুষ দাস তার মাহরাম কি না, এ নিয়ে মতভেদ হয়েছে। কেউ বলেছেন, সে মাহরাম, প্রমাণ এই অংশটুকুই। অন্যরা বলেছেন, সে অন্য যে-কোনো অনাত্মীয়ের মতো, আর আয়াতে দাস নয়, দাসী বোঝানো হয়েছে। সা'দী একটি শর্ত জুড়ে দেন: দাস যতদিন পুরোপুরি তার মালিকানায় থাকে, ততদিনই এই ছাড়। মতভেদটা তাফসীরকারেরা যেমন রেখে গেছেন, এখানেও তেমনই থাকল। সংগৃহীত কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি। ইবন কাসীর এই অংশে শুধু আগে উল্লেখ করা একটি হাদীসের দিকে ইঙ্গিত করেন।"
          },
          {
            "en": "These lines describe the households the verse was first spoken to, and the article reports them as readings of its words. It draws from them no ruling for any present arrangement. Nor does anything in the verse license restricting, confining or harming any woman. Its own movement runs the other way. A screen was set for the sake of purer hearts, and two verses later it was lifted for the people a woman lives among. The verse sets the household's limits; it does not make any woman a prisoner within them.",
            "bn": "এই কথাগুলো সেই ঘরগুলোর বর্ণনা, যেখানে আয়াতটি প্রথম শোনানো হয়েছিল। এখানে এগুলো আয়াতের শব্দের ব্যাখ্যা হিসেবেই তুলে ধরা হলো। আজকের কোনো ব্যবস্থার জন্য এখান থেকে কোনো বিধান টানা হচ্ছে না। কোনো নারীকে আটকে রাখা, তার চলাফেরা সীমিত করা বা তার ক্ষতি করার অনুমতিও আয়াতের কোথাও নেই। আয়াতের নিজের গতি বরং উল্টো দিকে। অন্তরের পবিত্রতার জন্য একটি পর্দা টানা হলো, আর দুই আয়াত পরেই নারী যাদের মাঝে থাকে, তাদের জন্য তা তুলে নেওয়া হলো। আয়াত ঘরের সীমা ঠিক করে দেয়, কিন্তু কোনো নারীকে সেই সীমার ভেতরে বন্দি বানায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Then Spoken To Directly",
          "bn": "এবার সরাসরি সম্বোধন"
        },
        "p": [
          {
            "en": "The grammar turns in mid-verse. The list speaks of the women in the third person, no blame on them; then comes wa-ttaqīna llāh, a command in the feminine plural: and fear Allah, you women. Al-Qurtubi admires the joining. Once the concession for these classes was stated and the permission settled, he says, a command to taqwa was attached as a fresh sentence, in the utmost eloquence and concision, as if it said: keep to this, and fear Allah in it, lest you go beyond it to others.",
            "bn": "আয়াতের মাঝখানে এসে বাক্যের ধরন বদলে যায়। তালিকায় নারীদের কথা বলা হচ্ছিল নাম পুরুষে: তাঁদের দোষ নেই। তারপর আসে ওয়াত্তাকীনাল্লাহ, স্ত্রীলিঙ্গ বহুবচনের আদেশ: হে নারীরা, আল্লাহকে ভয় করো। এই জোড়া লাগানোটা কুরতুবীর চোখে পড়ে। তিনি বলেন, এই দলগুলোর জন্য ছাড়ের কথা বলা হলো, অনুমতি পাকা হলো, তারপর নতুন বাক্য হিসেবে তাকওয়ার আদেশ জুড়ে দেওয়া হলো। এ হলো অলংকার আর সংক্ষেপের চূড়ান্ত রূপ। যেন বলা হচ্ছে: এটুকুতেই থেমে থাকো, আর এ ব্যাপারে আল্লাহকে ভয় করো, যেন এর সীমা পেরিয়ে অন্যদের দিকে না যাও।"
          },
          {
            "en": "At-Tabari spells out what the fear guards against: exceeding the limit Allah set for them, showing adornment they may not show, or leaving the screen He told them to keep, except where He allowed it to be left. Al-Muyassar follows him closely, and al-Baghawi has lest anyone other than these see you. As-Sa'di makes it general: having lifted the blame for these, Allah made taqwa the condition in this and in all else. Maududi, on the quranx page, adds a meaning of his own: a wife must not keep the screen while her husband is present and drop it before other men when he is away.",
            "bn": "এই ভয় কী থেকে রক্ষা করে, তাবারী খুলে বলেন। আল্লাহর ঠিক করে দেওয়া সীমা পেরিয়ে যাওয়া, যে সাজ দেখানোর অনুমতি নেই তা দেখানো, কিংবা যে পর্দা তিনি বজায় রাখতে বলেছেন তা ছেড়ে দেওয়া, শুধু যেখানে ছাড়ার অনুমতি দিয়েছেন সেখানে ছাড়া। মুয়াসসার তাঁর কথাই প্রায় হুবহু বলে। বাগাভী বলেন, যেন এরা ছাড়া অন্য কেউ তোমাদের না দেখে। সা'দী কথাটাকে ব্যাপক করেন: এদের বেলায় দোষ তুলে নিয়ে আল্লাহ এখানে আর সবখানে তাকওয়াকে শর্ত করে দিলেন। quranx পাতায় মওদূদী আরেকটি অর্থ যোগ করেন। স্বামী উপস্থিত থাকলে পর্দা রাখা আর স্বামী না থাকলে অন্য পুরুষের সামনে তা ছেড়ে দেওয়া, স্ত্রীর এমন আচরণ চলবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Witness in Private and Public",
          "bn": "একান্তে ও প্রকাশ্যে সাক্ষী"
        },
        "p": [
          {
            "en": "Inna llāha kāna ʿalā kulli shayʾin shahīdā: Allah is ever, over all things, witness. Ibn Kathir reads the closing as the reason for the command: fear Him in private and in public, for He witnesses everything and nothing hidden is hidden from Him, so keep watch of the Watcher. At-Tabari makes the witness specific. Allah sees their screening, their leaving it for those it was permitted, and all their other affairs, so they should not meet Him in disobedience while He witnesses it. Maududi makes the same point: such conduct may stay hidden from the husband, but not from Allah.",
            "bn": "ইন্নাল্লাহা কানা আলা কুল্লি শাইইন শাহীদা: আল্লাহ সবকিছুর উপর সাক্ষী। ইবন কাসীর এই সমাপ্তিকে আদেশের কারণ হিসেবে পড়েন। একান্তে ও প্রকাশ্যে তাঁকে ভয় করো, কারণ তিনি সবকিছু দেখেন, কোনো গোপন কথাই তাঁর কাছে গোপন নয়। তাই যিনি পাহারা দেন, তাঁর কথা মনে রেখে চলো। তাবারী সাক্ষ্যকে নির্দিষ্ট করে বলেন। তাঁদের পর্দা করা, যাদের বেলায় অনুমতি আছে তাদের সামনে পর্দা ছেড়ে দেওয়া, আর তাঁদের অন্য সব কাজ আল্লাহ দেখেন। কাজেই তিনি সাক্ষী থাকা অবস্থায় নাফরমানি নিয়ে যেন তাঁর সামনে হাজির না হন। মওদূদীও একই কথা বলেন: এমন আচরণ স্বামীর কাছে গোপন থাকতে পারে, আল্লাহর কাছে নয়।"
          },
          {
            "en": "As-Sa'di widens the witness to all that people do. He sees the deeds of His servants, outward and inward, hears what they say, sees how they move, then repays them in full. Read with its neighbours, the closing completes a small pattern. 33:52 ended on Allah as watcher over all things, raqīb, and 33:54 on Him as knowing of all things, ʿalīm. Here He is witness over all things, shahīd. Three rulings about one household, and each is handed back to the One whom no door or curtain keeps out.",
            "bn": "সা'দী সাক্ষ্যের পরিধি ছড়িয়ে দেন মানুষের সব কাজে। তিনি বান্দাদের ভেতর-বাইরের সব আমল দেখেন, তাদের কথা শোনেন, তাদের চলাফেরা দেখেন, তারপর পুরোপুরি প্রতিদান দেন। আশপাশের আয়াতের সঙ্গে মিলিয়ে পড়লে একটা ছোট নকশা চোখে পড়ে। ৩৩:৫২ আয়াত শেষ হয়েছে আল্লাহ সবকিছুর পর্যবেক্ষক, রাকীব, এই কথায়। ৩৩:৫৪ শেষ হয়েছে তিনি সবকিছু জানেন, আলীম, এই কথায়। আর এখানে তিনি সবকিছুর সাক্ষী, শাহীদ। একই ঘর নিয়ে তিনটি বিধান, আর প্রতিটিকে সঁপে দেওয়া হয়েছে তাঁর হাতে, যাঁকে কোনো দরজা বা পর্দা আটকাতে পারে না।"
          }
        ]
      }
    ]
  },
  "33:56": {
    "sections": [
      {
        "h": {
          "en": "An Act Already Under Way",
          "bn": "যে কাজ আগে থেকেই চলছে"
        },
        "p": [
          {
            "en": "Inna llaha wa-mala'ikatahu yusalluna 'ala n-nabi: indeed Allah and His angels send salah upon the Prophet ﷺ. Salah here is the blessing that Muslims also call durud, not the ritual prayer. The verse stands among verses about his household: 33:53 and 33:55 set manners and permissions at his door, and 33:57 warns those who harm him. Ma'arif al-Qur'an explains the place it holds. The verses before it named distinctions given to the Prophet ﷺ, and this verse asks for what those distinctions are for: that his high station be recognised, and that reverence, love and obedience take root in the believer.",
            "bn": "ইন্নাল্লাহা ওয়া মালাইকাতাহু ইউসাল্লূনা আলান নাবী: নিশ্চয়ই আল্লাহ ও তাঁর ফেরেশতারা নবী ﷺ-এর উপর সালাত পাঠান। এখানে সালাত বলতে নামাজ নয়, আমরা যাকে দরুদ বলি, তা-ই বোঝানো হচ্ছে। আয়াতটি এসেছে তাঁর ঘর-সংসারের আলোচনার মাঝখানে। ৩৩:৫৩ ও ৩৩:৫৫ তাঁর ঘরের আদব আর অনুমতির কথা বলে, আর ৩৩:৫৭ সাবধান করে তাদের, যারা তাঁকে কষ্ট দেয়। এ জায়গায় আয়াতটি কেন, মাআরিফুল কুরআন তা বুঝিয়ে দেয়। আগের আয়াতগুলোতে নবী ﷺ-এর কিছু বিশেষ মর্যাদার কথা এসেছে। সেসব মর্যাদা যে জন্য, এ আয়াত ঠিক সেটাই চায়: তাঁর উঁচু মাকাম মানুষ চিনুক, আর মুমিনের ভেতরে তাঁর প্রতি শ্রদ্ধা, ভালোবাসা ও আনুগত্য শিকড় গাড়ুক।"
          },
          {
            "en": "The order of the sentence carries a lesson too. The command does not come first. The verse tells what Allah and His angels already do, and only then turns to its hearers: ya ayyuha lladhina amanu sallu 'alayhi, O you who believe, send salah upon him. Ma'arif draws two points from this. The Prophet's ﷺ station is so high that what believers are asked to do for him is something Allah Himself does, and the angels with Him. And the believer who answers is honoured as well, given a share in that same act.",
            "bn": "বাক্যের বিন্যাসেও শিক্ষা আছে। আদেশটা শুরুতে আসেনি। আল্লাহ ও তাঁর ফেরেশতারা আগে থেকেই যা করছেন, আয়াত প্রথমে তা জানায়। তারপর শ্রোতাদের দিকে ফেরে: ইয়া আইয়ুহাল্লাযীনা আমানূ সাল্লূ আলাইহি, হে মুমিনগণ, তোমরা তাঁর উপর দরুদ পাঠাও। মাআরিফ এখান থেকে দুটি কথা বের করে। নবী ﷺ-এর মর্যাদা এত উঁচু যে, মুমিনদের কাছে তাঁর জন্য যা চাওয়া হচ্ছে, আল্লাহ নিজেই তা করেন, ফেরেশতারাও করেন। আর যে মুমিন সাড়া দেয়, সম্মান সে-ও পায়, কারণ সেই একই কাজে তাকে শরিক করে নেওয়া হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Praise, Mercy or Blessing",
          "bn": "প্রশংসা, রহমত, নাকি বরকত"
        },
        "p": [
          {
            "en": "What is salah when Allah is the one who sends it? The early scholars answer in more than one way. Ibn Kathir begins with what al-Bukhari relays, without its chain, from Abu al-'Aliyah: Allah's salah is His praise of the Prophet ﷺ before the angels, and the angels' salah is du'a. As-Sa'di explains it the same way: Allah praises him among the angels, in the highest company, because of His love for him. The Muyassar says that Allah praises him in the presence of the angels brought near. On this reading the verse lets us know of a praise we cannot hear.",
            "bn": "সালাত যখন আল্লাহ পাঠান, তখন তার মানে কী? প্রথম যুগের আলেমরা একাধিক উত্তর দিয়েছেন। ইবন কাসীর শুরু করেন আবুল আলিয়ার কথা দিয়ে, যা বুখারী সনদ উল্লেখ না করে এনেছেন: আল্লাহর সালাত হলো ফেরেশতাদের সামনে নবী ﷺ-এর প্রশংসা, আর ফেরেশতাদের সালাত হলো দোয়া। সা'দীর ব্যাখ্যাও একই। আল্লাহ তাঁকে ভালোবাসেন, তাই ফেরেশতাদের মাঝে, সর্বোচ্চ মজলিসে তাঁর প্রশংসা করেন। মুয়াসসার বলে, নৈকট্যপ্রাপ্ত ফেরেশতাদের কাছে আল্লাহ তাঁর প্রশংসা করেন। এই অর্থে আয়াতটি আমাদের এমন এক প্রশংসার খবর দেয়, যা আমাদের কানে পৌঁছায় না।"
          },
          {
            "en": "Others answer with another word. Ibn Kathir relays from at-Tirmidhi that Sufyan ath-Thawri and other people of knowledge said that the Lord's salah is mercy, and al-Qurtubi writes that it is His mercy and good pleasure. At-Tabari puts first a reading he carries from Ibn 'Abbas (RA), that they bless the Prophet ﷺ, and then allows that the meaning may be that Allah has mercy on him. Al-Baghawi sets several of these readings down without choosing. Praise, mercy and blessing each name a good that comes to him from Allah, and this reflection leaves them side by side.",
            "bn": "অন্যরা উত্তর দেন অন্য শব্দে। ইবন কাসীর তিরমিযী থেকে আনেন, সুফিয়ান সাওরী ও আরও কয়েকজন আলেম বলেছেন, রবের সালাত হলো রহমত। কুরতুবী লেখেন, তা আল্লাহর রহমত ও সন্তুষ্টি। তাবারী প্রথমে রাখেন ইবন আব্বাস (রাঃ) থেকে আনা ব্যাখ্যাটি: তাঁরা নবী ﷺ-এর উপর বরকত পাঠান। এরপর তিনি বলেন, অর্থ এও হতে পারে যে আল্লাহ তাঁকে রহম করেন। বাগাভী কয়েকটি মত পাশাপাশি তুলে ধরেন, কোনোটি বেছে নেন না। প্রশংসা, রহমত, বরকত: প্রতিটিই আল্লাহর কাছ থেকে তাঁর কাছে আসা কল্যাণের নাম। এ লেখাও তাই সেগুলো পাশাপাশিই রেখে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Verb or Two?",
          "bn": "এক ক্রিয়া, নাকি দুই?"
        },
        "p": [
          {
            "en": "The verb yusalluna, they send salah, is plural, and al-Qurtubi records that scholars differed over who stands behind it. One group said it is Allah and the angels together, and that by these words Allah honoured His angels; it is for Him to join others to His mention as He wills. Another group said that something is left unspoken: Allah sends salah, and His angels send salah, so that the verse does not gather them under one pronoun. Al-Qurtubi lays out the arguments of both, and this reflection does not settle between them. Either way, the commentators explain His salah and theirs differently.",
            "bn": "ইউসাল্লূনা ক্রিয়াটি বহুবচন: তাঁরা সালাত পাঠান। এই 'তাঁরা' কারা, কুরতুবী জানান, তা নিয়ে আলেমদের মধ্যে মতভেদ আছে। এক দল বলেন, এখানে আল্লাহ ও ফেরেশতারা একসঙ্গে। এ কথায় আল্লাহ তাঁর ফেরেশতাদের সম্মানিত করেছেন, আর নিজের উল্লেখের সঙ্গে অন্যকে যুক্ত করা তাঁরই এখতিয়ার। আরেক দল বলেন, কিছু কথা এখানে উহ্য আছে: আল্লাহ সালাত পাঠান, আর তাঁর ফেরেশতারাও সালাত পাঠান। তাহলে একটি সর্বনামে সবাইকে একত্র করা হয়নি। কুরতুবী দুই পক্ষের যুক্তিই তুলে ধরেন, আর এ লেখা তার মীমাংসা করছে না। যেভাবেই পড়া হোক, আল্লাহর সালাত আর ফেরেশতাদের সালাতের ব্যাখ্যা তাফসীরকারেরা আলাদা করেই দেন।"
          },
          {
            "en": "Of the angels' part they speak in much the same terms. At-Tabari explains that salah from anyone other than Allah is, in the speech of the Arabs, du'a; the angels pray for the Prophet ﷺ and ask forgiveness for him. Al-Qurtubi says the same, du'a and asking forgiveness, and as-Sa'di writes that the angels praise him, pray for him and plead humbly. The believers' salah stands on the same ground. At-Tabari turns the command into plain words, pray for Allah's Prophet Muhammad ﷺ, and al-Qurtubi calls it du'a and honouring the Prophet's command.",
            "bn": "ফেরেশতাদের অংশ নিয়ে তাঁদের কথা প্রায় একই। তাবারী বুঝিয়ে বলেন, আরবদের ভাষায় আল্লাহ ছাড়া অন্য কারও সালাত মানে দোয়া। ফেরেশতারা নবী ﷺ-এর জন্য দোয়া করেন, তাঁর জন্য ক্ষমা চান। কুরতুবীও তা-ই বলেন: দোয়া ও ইস্তিগফার। সা'দী লেখেন, ফেরেশতারা তাঁর প্রশংসা করেন, তাঁর জন্য দোয়া করেন, মিনতি জানান। মুমিনদের সালাতও এই একই ভিতের উপর। তাবারী আদেশটাকে সোজা কথায় বলে দেন: আল্লাহর নবী মুহাম্মাদ ﷺ-এর জন্য দোয়া করো। আর কুরতুবীর ভাষায়, তা দোয়া আর তাঁর আদেশের সম্মান।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Worlds Joined in Praise",
          "bn": "দুই জগতের মিলিত প্রশংসা"
        },
        "p": [
          {
            "en": "Ibn Kathir says plainly what he takes the verse to be for. Allah told His servants of the station that His servant and Prophet ﷺ has with Him in the highest company: He praises him before the angels brought near, and the angels send salah upon him. Then He commanded the people of the lower world to send salah and peace upon him, so that the praise of the people of both worlds, the upper and the lower, should come together for him. A believer who says the words on an ordinary morning adds a small voice to a praise already being given.",
            "bn": "আয়াতটির উদ্দেশ্য কী, ইবন কাসীর তা খোলাখুলি বলেন। সর্বোচ্চ মজলিসে আল্লাহর কাছে তাঁর বান্দা ও নবী ﷺ-এর কী মর্যাদা, আল্লাহ তা নিজের বান্দাদের জানিয়ে দিলেন: তিনি নৈকট্যপ্রাপ্ত ফেরেশতাদের সামনে তাঁর প্রশংসা করেন, আর ফেরেশতারা তাঁর উপর দরুদ পাঠান। তারপর তিনি নিচের জগতের বাসিন্দাদের আদেশ দিলেন তাঁর উপর দরুদ ও সালাম পাঠাতে, যাতে উপরের ও নিচের, দুই জগতের প্রশংসা তাঁর জন্য এক জায়গায় মেলে। সাধারণ কোনো সকালে যে মুমিন দরুদ পড়ে, সে আগে থেকেই চলতে থাকা সেই প্রশংসায় নিজের ছোট্ট কণ্ঠটুকু মিলিয়ে দেয়।"
          },
          {
            "en": "Al-Qurtubi carries a saying of Sahl ibn 'Abdullah that draws out what this means. Sending salah upon Muhammad ﷺ, he said, is the best of the acts of worship, because Allah took it up Himself, with His angels, and then commanded the believers to do it, and the other acts of worship are not like that. This is one scholar's view. The same surah also speaks of a salah that comes down to the believers: in 33:43 Allah and His angels send it upon them. The reflection on 33:41 and 33:42 takes that verse up.",
            "bn": "এর মানে কোথায় গিয়ে দাঁড়ায়, সাহল ইবন আবদুল্লাহর একটি উক্তি তা দেখায়। উক্তিটি এনেছেন কুরতুবী। মুহাম্মাদ ﷺ-এর উপর দরুদ পাঠানো সেরা ইবাদত, কারণ আল্লাহ নিজে তাঁর ফেরেশতাদের নিয়ে এ কাজ করেছেন, তারপর মুমিনদের তা করতে আদেশ দিয়েছেন। অন্য ইবাদত এমন নয়। এটি একজন আলেমের মত। এই সূরাতেই আবার এমন সালাতের কথা আছে, যা মুমিনদের উপর নেমে আসে। ৩৩:৪৩ আয়াতে আল্লাহ ও তাঁর ফেরেশতারা মুমিনদের উপর সালাত পাঠান। ৩৩:৪১ ও ৩৩:৪২ নিয়ে লেখাটিতে সে আয়াতের আলোচনা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Greeting They Already Knew",
          "bn": "সালাম তো জানাই ছিল"
        },
        "p": [
          {
            "en": "The first hearers understood half of the command at once and asked about the rest. Al-Bukhari (4797) brings this, Ibn Kathir notes, in explaining this very verse, from Ka'b ibn 'Ujrah (RA). They knew how to greet him with peace, the Prophet ﷺ was told, but how was the salah to be sent? He taught them to ask Allah for two things, salah and then blessing, for Muhammad ﷺ and his family, as He had given the family of Ibrahim (AS), and to close each request with two names, Praiseworthy and Glorious. Another narration from Ka'b (3370) stands in full in the reflection on 11:73.",
            "bn": "প্রথম শ্রোতারা আদেশের অর্ধেকটা সঙ্গে সঙ্গেই বুঝেছিলেন, জানতে চেয়েছিলেন বাকিটা। ইবন কাসীর জানান, বুখারী এ আয়াতের ব্যাখ্যাতেই হাদীসটি (৪৭৯৭) এনেছেন, কা'ব ইবন উজরা (রাঃ) থেকে। নবী ﷺ-কে বলা হলো, তাঁকে সালাম কীভাবে দিতে হয় তা তো জানা আছে, কিন্তু সালাত কীভাবে পাঠাতে হবে? তিনি তাঁদের শেখালেন আল্লাহর কাছে দুটি জিনিস চাইতে, প্রথমে সালাত, তারপর বরকত, মুহাম্মাদ ﷺ ও তাঁর পরিবারের জন্য, যেমন তিনি ইবরাহীম (আঃ)-এর পরিবারকে দিয়েছেন। আর প্রতিটি চাওয়া শেষ করতে শেখালেন তাঁর দুটি নাম দিয়ে: প্রশংসিত, মহিমান্বিত। কা'ব (রাঃ)-এর এ হাদীসের আরেকটি রেওয়ায়াত (৩৩৭০) পুরোটা আছে ১১:৭৩ নিয়ে লেখায়।"
          },
          {
            "en": "What they already knew, Ibn Kathir explains, was the greeting in the tashahhud, which the Prophet ﷺ taught them as he taught them a surah of the Qur'an: peace be upon you, O Prophet, and the mercy of Allah and His blessings. Abu Mas'ud al-Ansari (RA) tells of the same question in Sahih Muslim (405), where Bashir ibn Sa'd asks it. The Prophet ﷺ stayed silent until those present wished he had not been asked; then he taught them, and said that the greeting of peace was as they already knew. On the lasting praise of Ibrahim (AS), see the reflections on 26:84 and 37:110.",
            "bn": "আগে থেকে যা জানা ছিল, ইবন কাসীরের ব্যাখ্যায় তা তাশাহহুদের সালাম। নবী ﷺ কুরআনের সূরা শেখানোর মতো করেই তাঁদের তা শেখাতেন: হে নবী, আপনার উপর সালাম, আর আল্লাহর রহমত ও তাঁর বরকত। একই প্রশ্নের কথা সহীহ মুসলিমে (৪০৫) বলেন আবু মাসউদ আনসারী (রাঃ)। সেখানে প্রশ্নটা করেন বাশীর ইবন সা'দ। নবী ﷺ চুপ করে রইলেন, এমনকি উপস্থিত সবাই ভাবলেন, প্রশ্নটা না করলেই ভালো হতো। তারপর তিনি তাঁদের শিখিয়ে দিলেন, আর বললেন, সালাম তো তোমরা যেমন জেনেছ তেমনই। ইবরাহীম (আঃ)-এর টিকে থাকা সুনামের কথা আছে ২৬:৮৪ ও ৩৭:১১০ নিয়ে লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Why We Turn Back to Allah",
          "bn": "আবার আল্লাহর কাছেই চাওয়া"
        },
        "p": [
          {
            "en": "Something in that answer is easy to miss. The verse tells believers to send salah, and the words they are taught hand the act back to Allah: O Allah, send salah upon Muhammad. Ma'arif al-Qur'an, citing Ruh al-Ma'ani, finds a hint in this. Giving the Prophet ﷺ the honour he is due is beyond the power of any of us, and so we are told to ask Allah for it instead. As-Sa'di looks at the same debt from the other side: our salah repays him some of his rights over us, and he says only some.",
            "bn": "ওই জবাবে একটা ব্যাপার সহজেই চোখ এড়িয়ে যায়। আয়াত মুমিনদের বলছে সালাত পাঠাতে, অথচ শেখানো কথাগুলো কাজটা ফিরিয়ে দিচ্ছে আল্লাহর হাতে: হে আল্লাহ, মুহাম্মাদের উপর সালাত পাঠান। মাআরিফুল কুরআন রূহুল মাআনীর সূত্রে এখানে একটি ইশারা খুঁজে পায়। নবী ﷺ-এর যে সম্মান প্রাপ্য, তা পুরোপুরি আদায় করার সাধ্য আমাদের কারও নেই। তাই আমাদের বলা হয়েছে আল্লাহর কাছে তা চাইতে। একই ঋণের কথা সা'দী বলেন অন্য দিক থেকে: আমাদের দরুদ তাঁর কিছু হকের প্রতিদান। তিনি 'কিছু' বলেছেন, সব নয়।"
          },
          {
            "en": "Then comes wa-sallimu taslima, and greet him with peace. At-Tabari and al-Baghawi read it as greeting him with the greeting of Islam, and al-Qurtubi relays from al-Qushayri that taslim is your saying, peace be upon you. Ma'arif opens up the word: salam is safety, so the greeting asks that he be in peace and safe from loss, defect and calamity. It adds that some early commentators took as-Salam here as one of Allah's beautiful names, so that the greeting means that Allah is enough to look after him.",
            "bn": "এরপর ওয়া সাল্লিমূ তাসলীমা: আর তাঁকে সালাম জানাও। তাবারী ও বাগাভীর ব্যাখ্যায় এর মানে, ইসলামের অভিবাদন দিয়ে তাঁকে অভিবাদন জানাও। কুরতুবী কুশাইরী থেকে আনেন, তাসলীম মানে তোমার এ কথা বলা: আপনার উপর সালাম। মাআরিফ শব্দটা খুলে দেখায়। সালাম মানে নিরাপত্তা। তাই এ অভিবাদনে চাওয়া হয়, তিনি যেন শান্তিতে থাকেন, ক্ষতি, ত্রুটি ও বিপদ থেকে নিরাপদ থাকেন। মাআরিফ আরও জানায়, প্রথম যুগের কিছু তাফসীরকার এখানে আস-সালামকে আল্লাহর সুন্দর নামগুলোর একটি হিসেবে নিয়েছেন। তখন অভিবাদনের মানে দাঁড়ায়, তাঁর হেফাজতের জন্য আল্লাহই যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "How Often It Is Asked",
          "bn": "কখন আর কতবার"
        },
        "p": [
          {
            "en": "When does the command bind? The scholars differ, and what follows is their views, not a ruling. Al-Qurtubi says there is no disagreement that it is required once in a lifetime, and that at all other times it is among the firmly stressed sunnas. He quotes az-Zamakhshari on the range: some required it every time the Prophet ﷺ is mentioned, some once in each sitting even if he is mentioned often, and some once in a lifetime, while caution calls for it at every mention. Ma'arif writes that most jurists hold it necessary when his name is mentioned, and that once may suffice within a single sitting.",
            "bn": "আদেশটা কখন বাধ্যতামূলক হয়? আলেমদের মধ্যে মতভেদ আছে। এখানে তাঁদের মতগুলোই বলা হচ্ছে, কোনো ফতোয়া নয়। কুরতুবী বলেন, জীবনে একবার দরুদ পড়া যে ফরজ, তাতে কোনো দ্বিমত নেই। আর অন্য সব সময়ে তা জোর দেওয়া সুন্নতের মধ্যে পড়ে। মতগুলোর পরিসর বোঝাতে তিনি যামাখশারীকে উদ্ধৃত করেন। কারও মতে নবী ﷺ-এর উল্লেখ যতবার আসে, ততবারই তা ওয়াজিব। কারও মতে এক মজলিসে একবার, উল্লেখ বারবার এলেও। কারও মতে জীবনে একবার। তবে সতর্কতার দাবি হলো প্রতিবারই পড়া। মাআরিফ লেখে, বেশির ভাগ ফকীহের মতে তাঁর নাম এলে তা ওয়াজিব, আর এক মজলিসে একবার পড়লেও আদায় হতে পারে।"
          },
          {
            "en": "On the prayer itself the views part again. Al-Qurtubi reports that the great majority count it among the sunnas and recommended acts of the prayer, while ash-Shafi'i held it required in the last tashahhud. Ibn Kathir defends ash-Shafi'i against those who said he stood alone, and names Ibn Mas'ud, Abu Mas'ud al-Badri and Jabir ibn 'Abdullah (RA) among the Companions from whom the same view is reported. Ma'arif sums up both sides: a stressed sunna for most of the imams, necessary for ash-Shafi'i and Ahmad. Whoever needs to act on one of these views can ask a scholar they trust.",
            "bn": "নামাজের ভেতরে দরুদ পড়া নিয়েও মত ভাগ হয়ে যায়। কুরতুবী জানান, বিপুল সংখ্যাগরিষ্ঠের মতে তা নামাজের সুন্নত ও মুস্তাহাব কাজের মধ্যে, আর শাফিঈর মতে শেষ তাশাহহুদে তা আবশ্যক। যাঁরা বলেছেন শাফিঈ এ মতে একা, ইবন কাসীর তাঁদের জবাব দেন। তিনি জানান, একই মত বর্ণিত হয়েছে সাহাবিদের মধ্যে ইবন মাসউদ, আবু মাসউদ বদরী ও জাবির ইবন আবদুল্লাহ (রাঃ) থেকে। মাআরিফ দুই পক্ষের কথা সংক্ষেপে বলে: অধিকাংশ ইমামের কাছে সুন্নতে মুয়াক্কাদা, শাফিঈ ও আহমাদের কাছে ওয়াজিব। এর কোনো একটি মেনে চলতে হলে নিজের আস্থার আলেমের কাছে জিজ্ঞেস করা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Words Chosen Like Sound Coins",
          "bn": "খাঁটি মুদ্রার মতো শব্দ"
        },
        "p": [
          {
            "en": "After setting out several wordings, al-Qurtubi passes on a comparison from Ibn al-'Arabi. Some of these narrations are sound and some are not, he says, and people should look into their religion as they look into their money. No one takes a defective dinar in a sale; they choose the coin that is whole and good. In the same way, only what has a sound chain should be taken from the Prophet ﷺ, so that a person seeking merit does not slip into ascribing to him what is false.",
            "bn": "কয়েকটি রেওয়ায়াত সাজানোর পর কুরতুবী ইবনুল আরাবীর একটি তুলনা শোনান। এসব বর্ণনার কিছু সহীহ, কিছু দুর্বল। মানুষ নিজের টাকাপয়সা যেভাবে দেখেশুনে নেয়, দ্বীনের ব্যাপারেও তেমনি দেখেশুনে নেওয়া উচিত। কেনাবেচায় কেউ খুঁতওয়ালা দিনার নেয় না, বেছে নেয় নিখুঁত, ভালো মুদ্রা। তেমনি নবী ﷺ-এর নামে শুধু সেটুকুই নেওয়া উচিত, যার সনদ সহীহ। নইলে সওয়াবের খোঁজে বেরিয়ে মানুষ তাঁর নামে মিথ্যা কথা জুড়ে দেওয়ার মধ্যে পড়ে যেতে পারে।"
          },
          {
            "en": "Within what is sound there is room. The Muyassar says that the manner of sending salah is established in the Sunnah in several forms, and the wording in Sahih Muslim has fi l-'alamin, in all the worlds, a phrase that al-Bukhari's wording above (4797) does not have. Ma'arif says the command can be met with any words that carry salah and salam, though the reported ones are more blessed. It also recalls the scholars of hadith, who kept saying or writing the blessing each time his name came, even where it comes every line or two.",
            "bn": "সহীহ বর্ণনার ভেতরেও জায়গা আছে। মুয়াসসার বলে, দরুদের পদ্ধতি সুন্নাহতে কয়েকভাবে প্রমাণিত। সহীহ মুসলিমের রেওয়ায়াতে আছে ফিল আলামীন, অর্থাৎ সব জগতের মাঝে। উপরে বলা বুখারীর রেওয়ায়াতে (৪৭৯৭) এ কথাটি নেই। মাআরিফ বলে, সালাত ও সালামের শব্দ আছে এমন যেকোনো বাক্যেই আদেশ পালিত হতে পারে, যদিও হাদীসে আসা শব্দগুলো বেশি বরকতময়। মাআরিফ হাদীসের আলেমদের কথাও মনে করিয়ে দেয়। তাঁর নাম যতবার এসেছে, ততবারই তাঁরা দরুদ পড়েছেন বা লিখেছেন, এক-দুই লাইন পরপর এলেও।"
          }
        ]
      },
      {
        "h": {
          "en": "What Returns to the Sender",
          "bn": "যে পাঠায়, সে যা পায়"
        },
        "p": [
          {
            "en": "Al-Baghawi and Ibn Kathir bring here a short hadith from Abu Hurayrah (RA), which Muslim records (408): whoever sends salah upon the Prophet ﷺ once, Allah sends salah upon that person ten times. The believer asked Allah for something on another's behalf, and it comes back in the same word. As-Sa'di lists what the command holds for the one who obeys it: following Allah and His angels, repaying some of the Prophet's ﷺ rights, completing one's faith, honouring and loving him, an increase in good deeds and a wiping away of bad ones.",
            "bn": "বাগাভী ও ইবন কাসীর এখানে আবু হুরাইরা (রাঃ)-এর একটি ছোট হাদীস আনেন, যা মুসলিম বর্ণনা করেছেন (৪০৮)। কেউ নবী ﷺ-এর উপর একবার সালাত পাঠালে আল্লাহ তার উপর দশটি সালাত পাঠান। মুমিন আল্লাহর কাছে চেয়েছিল অন্যের জন্য, আর তা ফিরে আসে সেই একই শব্দে। যে এ আদেশ পালন করে, তার জন্য এতে কী আছে, সা'দী তার তালিকা দেন: আল্লাহ ও ফেরেশতাদের অনুসরণ, নবী ﷺ-এর কিছু হক আদায়, ঈমানের পূর্ণতা, তাঁর প্রতি সম্মান ও ভালোবাসা, নেকি বাড়া আর গুনাহ মাফ হওয়া।"
          },
          {
            "en": "This verse gives believers an order; it accuses none of them. It does not say who speaks these words often or seldom, and it licenses no one to measure another believer's love for the Prophet ﷺ by what they hear, or to look down on someone who uses another sound wording. What it offers is a place in a praise that was there first. When his name is next read or spoken, the reader can say the words slowly, knowing what they ask for, and from whom.",
            "bn": "এ আয়াত মুমিনদের একটি আদেশ দেয়, তাঁদের কাউকে দোষ দেয় না। কে এ কথাগুলো বেশি বলে, কে কম, আয়াত তা বলেনি। কারও মুখে যা শোনা যায় তা দিয়ে নবী ﷺ-এর প্রতি তার ভালোবাসা মাপার অনুমতিও এ আয়াত দেয় না। কেউ অন্য কোনো সহীহ রেওয়ায়াতের দরুদ পড়লে তাকে খাটো করার অনুমতিও না। আয়াত বরং ডাকে এমন এক প্রশংসায় শরিক হতে, যা আগে থেকেই চলছে। এরপর যখন তাঁর নাম পড়া বা শোনা হবে, পাঠক ধীরে ধীরে কথাগুলো বলতে পারেন, কী চাইছেন আর কার কাছে চাইছেন তা জেনে।"
          }
        ]
      }
    ]
  },
  "33:57": {
    "sections": [
      {
        "h": {
          "en": "From Blessing to Its Opposite",
          "bn": "দরুদের পরেই উল্টো কথা"
        },
        "p": [
          {
            "en": "Inna lladhina yu'dhuna llaha wa-rasulahu: indeed, those who harm Allah and His Messenger, Allah has cursed them in this world and the Hereafter, and has prepared for them a humiliating punishment. It follows directly on 33:56, in which Allah and His angels send blessings on the Prophet ﷺ and the believers are told to send blessings and peace on him. As-Sa'di ties the two together: once Allah had commanded that His Messenger be honoured and blessed, He forbade harming him and attached a threat to it.",
            "bn": "ইন্নাল্লাযীনা ইউ'যূনাল্লাহা ওয়া রাসূলাহু: যারা আল্লাহ ও তাঁর রাসূলকে কষ্ট দেয়, আল্লাহ দুনিয়া ও আখিরাতে তাদের লানত করেছেন, আর তাদের জন্য প্রস্তুত রেখেছেন অপমানজনক শাস্তি। এর ঠিক আগে ৩৩:৫৬ আয়াত। সেখানে আল্লাহ ও তাঁর ফেরেশতারা নবী ﷺ-এর উপর দরুদ পাঠান, আর মুমিনদের বলা হয় তাঁর উপর দরুদ ও সালাম পাঠাতে। সা'দী দুটি কথাকে এক সুতোয় বাঁধেন। আল্লাহ যখন তাঁর রাসূলকে সম্মান করতে আর তাঁর উপর দরুদ পাঠাতে আদেশ দিলেন, তারপরই তাঁকে কষ্ট দিতে নিষেধ করলেন, আর তার সঙ্গে জুড়ে দিলেন কঠিন হুঁশিয়ারি।"
          },
          {
            "en": "The surah has used this word before and will use it again. 33:53 has already told the believers that it is not for them to harm the Messenger of Allah, and 33:69 will tell them not to be like those who harmed Musa (AS). Here the harm is named without any qualifier. In the next verse, 33:58, harm done to believing men and women comes with one: bi-ghayri ma ktasabu, without their having earned it. Al-Qurtubi explains the difference; it is taken up near the end.",
            "bn": "এই শব্দ সূরায় আগেও এসেছে, পরেও আসবে। ৩৩:৫৩ আয়াত আগেই মুমিনদের বলে দিয়েছে, আল্লাহর রাসূলকে কষ্ট দেওয়া তাদের কাজ নয়। আর ৩৩:৬৯ আয়াত তাদের সাবধান করবে, মূসা (আঃ)-কে যারা কষ্ট দিয়েছিল, তারা যেন তাদের মতো না হয়। এখানে কষ্টের কথা এসেছে কোনো শর্ত ছাড়া। কিন্তু পরের আয়াত ৩৩:৫৮-এ মুমিন নারী-পুরুষকে কষ্ট দেওয়ার কথা এসেছে একটি শর্তসহ: বিগাইরি মাকতাসাবূ, অর্থাৎ তারা কোনো অপরাধ না করা সত্ত্বেও। এই ছোট্ট পার্থক্যের ব্যাখ্যা কুরতুবী দিয়েছেন। লেখার শেষ দিকে সে কথায় ফিরব।"
          }
        ]
      },
      {
        "h": {
          "en": "Harm That Cannot Reach Him",
          "bn": "যে কষ্ট তাঁর কাছে পৌঁছায় না"
        },
        "p": [
          {
            "en": "How can Allah be harmed at all? Al-Baghawi answers directly. Allah, he writes, is far above any harm reaching Him from anyone; He spoke of harm in the way people speak of it among themselves. In al-Baghawi's account the harm consists in going against Allah's command and committing what He has forbidden. The word, then, does not describe anything that touches Allah. It describes what the doer has done, and how gravely Allah regards it.",
            "bn": "আল্লাহকে কষ্ট দেওয়া আবার কীভাবে সম্ভব? বাগাভী সরাসরি এর জবাব দেন। তিনি লেখেন, কারও কাছ থেকে কোনো কষ্ট আল্লাহর কাছে পৌঁছাবে, এ থেকে তিনি সম্পূর্ণ পবিত্র। মানুষ নিজেদের মধ্যে যেভাবে কষ্টের কথা বলে, আল্লাহ সেভাবেই শব্দটা ব্যবহার করেছেন। বাগাভীর ব্যাখ্যায় এই কষ্ট মানে আল্লাহর আদেশের বিরোধিতা করা আর তাঁর নিষেধ করা গুনাহে লিপ্ত হওয়া। অর্থাৎ শব্দটা আল্লাহকে স্পর্শ করে এমন কিছুর বর্ণনা নয়। এটা বলে দেয় কাজটা কী, আর আল্লাহর কাছে তা কত গুরুতর।"
          },
          {
            "en": "Qatada, in at-Tabari, voices the astonishment the verse invites: glory be to Allah, ignorant people among the children of Adam went so far as to take up harming their Lord. Al-Qurtubi notes that the scholars differed over what harming Allah consists in, and sets out their views. The same usage appears in a divine saying that Ibn Kathir, al-Qurtubi and al-Baghawi all bring under this verse, in which Allah says that the son of Adam harms Him. It is quoted below.",
            "bn": "তাবারী কাতাদার একটি উক্তি এনেছেন, আয়াতটা পড়ে মনে যে বিস্ময় জাগে, তাতে সেটাই ফুটে ওঠে: সুবহানাল্লাহ! আদমসন্তানের কিছু অজ্ঞ মানুষ এতদূর গেল যে নিজেদের রবকেই কষ্ট দিতে লেগে গেল। কুরতুবী জানান, আল্লাহকে কষ্ট দেওয়া বলতে কী বোঝায়, তা নিয়ে আলেমদের মধ্যে মতভেদ আছে। মতগুলো তিনি একে একে সাজিয়েছেন। একই ব্যবহার পাওয়া যায় এক হাদীসে কুদসীতে, যা ইবন কাসীর, কুরতুবী ও বাগাভী সবাই এ আয়াতের আলোচনায় এনেছেন। সেখানে আল্লাহ বলছেন, আদমসন্তান তাঁকে কষ্ট দেয়। হাদীসটি নিচে উদ্ধৃত হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Readings of Harming Allah",
          "bn": "আল্লাহকে কষ্ট দেওয়ার নানা ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives the first reading to the majority of scholars: Allah is harmed by disbelief, by ascribing to Him a consort, a child or a partner, and by describing Him with what does not befit Him. Al-Baghawi gives the same reading from Ibn 'Abbas, who points to particular sayings about Allah current in the Prophet's ﷺ time: that He has a son, that His hand is chained, that He is poor, that the angels are His daughters and the idols His partners. The Qur'an reports some of these words and answers them, as in 5:64 and 9:30.",
            "bn": "প্রথম ব্যাখ্যাটিকে কুরতুবী অধিকাংশ আলেমের মত বলে উল্লেখ করেন: কুফর দিয়ে, আল্লাহর প্রতি স্ত্রী, সন্তান বা শরীক আরোপ করে, আর তাঁর শানের অনুপযুক্ত গুণে তাঁকে বর্ণনা করে আল্লাহকে কষ্ট দেওয়া হয়। বাগাভী একই ব্যাখ্যা আনেন ইবন আব্বাস (রাঃ) থেকে। নবী ﷺ-এর যুগে আল্লাহ সম্পর্কে প্রচলিত কিছু নির্দিষ্ট উক্তির দিকে তিনি ইঙ্গিত করেন: আল্লাহর পুত্র আছে, তাঁর হাত বাঁধা, তিনি দরিদ্র, ফেরেশতারা তাঁর কন্যা, মূর্তিগুলো তাঁর শরীক। এর কয়েকটি কথা কুরআন নিজেই উদ্ধৃত করে জবাব দিয়েছে, যেমন ৫:৬৪ ও ৯:৩০ আয়াতে।"
          },
          {
            "en": "A second reading makes the harm disobedience. At-Tabari explains the verse as those who harm their Lord by disobeying Him and committing what He has made unlawful for them. Ibn Kathir reads it as a threat against whoever harms Allah by going against His commands and doing what He forbids, and adds: and persisting in it. The Muyassar holds the two readings together, saying they harm Allah by shirk or by other sins. Al-Baghawi, as seen above, explains the harm in the same terms.",
            "bn": "দ্বিতীয় ব্যাখ্যায় কষ্ট মানে নাফরমানি। তাবারীর ব্যাখ্যায় এরা সেই লোক, যারা রবের নাফরমানি করে আর তাঁর হারাম করা কাজে লিপ্ত হয়ে তাঁকে কষ্ট দেয়। ইবন কাসীর আয়াতটিকে পড়েন এক হুঁশিয়ারি হিসেবে, তাদের প্রতি যারা আল্লাহর আদেশের বিরোধিতা করে আর তাঁর নিষেধ করা কাজ করে তাঁকে কষ্ট দেয়। সঙ্গে তিনি যোগ করেন: আর তাতে অটল থাকে। মুয়াসসার দুটি ব্যাখ্যাকে একসঙ্গে ধরে রাখে: তারা আল্লাহকে কষ্ট দেয় শিরক দিয়ে, কিংবা অন্য গুনাহ দিয়ে। আগেই দেখা গেছে, বাগাভীও কষ্টের অর্থ এভাবেই ব্যাখ্যা করেন।"
          },
          {
            "en": "Al-Baghawi records two further readings, each as what others said. One, introduced with it was said, is that harming Allah means deviating in His names and attributes. The other, from some scholars, supposes an elided word: those who harm the friends of Allah, just as ask the town (12:82) means ask its people. Al-Qurtubi attributes this elision to a group. Al-Baghawi supports it with a divine saying about hostility to Allah's friends, which he introduces only with we have narrated, naming no collection.",
            "bn": "বাগাভী আরও দুটি ব্যাখ্যা উল্লেখ করেন, দুটিই অন্যদের মত হিসেবে। একটি আসে 'বলা হয়েছে' কথাটি দিয়ে: আল্লাহকে কষ্ট দেওয়া মানে তাঁর নাম ও গুণাবলিতে বিকৃতি ঘটানো। অন্যটি কিছু আলেমের মত, যাতে একটি শব্দ উহ্য ধরা হয়েছে: অর্থাৎ যারা আল্লাহর ওলিদের কষ্ট দেয়। যেমন ১২:৮২ আয়াতে 'জনপদকে জিজ্ঞেস করো' মানে জনপদের লোকদের জিজ্ঞেস করো। কুরতুবী এই মতকে একটি দলের মত বলে উল্লেখ করেন। বাগাভী এর সমর্থনে আল্লাহর ওলিদের সঙ্গে শত্রুতা নিয়ে একটি হাদীসে কুদসী আনেন। তবে তিনি শুধু বলেন 'আমরা বর্ণনা করেছি', কোনো সংকলনের নাম দেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Who Copy His Creating",
          "bn": "যারা তাঁর সৃষ্টির নকল করতে চায়"
        },
        "p": [
          {
            "en": "'Ikrima gave a narrower answer: those who harm Allah and His Messenger are the makers of images. At-Tabari introduces this with it has been said, records it with his chain to 'Ikrima, and gives the reason: such people attempt to form a creation like the creation of Allah. Al-Qurtubi reports 'Ikrima's meaning as image-making and taking on what only Allah does, by carving figures and the like. Ibn Kathir reports 'Ikrima as saying that the verse came down about the image-makers.",
            "bn": "ইকরিমার জবাব আরও সংকীর্ণ: যারা আল্লাহ ও তাঁর রাসূলকে কষ্ট দেয়, তারা ছবি নির্মাতারা। তাবারী মতটি আনেন 'বলা হয়েছে' কথা দিয়ে, ইকরিমা পর্যন্ত নিজের সনদে তা বর্ণনা করেন, আর কারণও বলেন: এরা আল্লাহর সৃষ্টির মতো সৃষ্টি গড়ার চেষ্টা করে। কুরতুবীর বর্ণনায় ইকরিমার কথার অর্থ হলো ছবি বানানো, আর মূর্তি খোদাই ইত্যাদির মাধ্যমে এমন কাজে হাত দেওয়া, যা কেবল আল্লাহই করেন। ইবন কাসীর ইকরিমার বক্তব্য আনেন এভাবে: আয়াতটি ছবি নির্মাতাদের সম্পর্কে নাযিল হয়েছে।"
          },
          {
            "en": "Al-Baghawi brings, through his chain to al-Bukhari, a divine saying found in Sahih al-Bukhari (7559). Abu Hurayra said he heard the Prophet ﷺ say: \"Allah, Mighty and Majestic, said: And who does greater wrong than one who sets out to create as I create? Then let them create a tiny ant, or let them create a grain, or a barley-corn\" (our translation). The challenge carries the point of 'Ikrima's reading: creating belongs to Allah alone. Which pictures are permitted is a question of law treated elsewhere, and this article gives no ruling on it.",
            "bn": "বাগাভী নিজের সনদে বুখারী পর্যন্ত পৌঁছে একটি হাদীসে কুদসী আনেন। হাদীসটি সহীহ বুখারীতে আছে (৭৫৫৯)। আবু হুরায়রা (রাঃ) বলেন, তিনি নবী ﷺ-কে বলতে শুনেছেন: \"মহান ও পরাক্রমশালী আল্লাহ বলেন: তার চেয়ে বড় জালিম আর কে, যে আমার সৃষ্টির মতো সৃষ্টি করতে যায়? তাহলে তারা একটা ছোট্ট পিঁপড়া সৃষ্টি করুক, কিংবা একটা শস্যদানা বা একটা যবের দানা সৃষ্টি করুক\" (আমাদের অনুবাদ)। এই চ্যালেঞ্জেই ইকরিমার ব্যাখ্যার মূল কথা: সৃষ্টি করা কেবল আল্লাহর কাজ। কোন ধরনের ছবি বৈধ, সেটা ফিকহের আলাদা প্রশ্ন, অন্য জায়গায় তার আলোচনা। এ লেখা সে বিষয়ে কোনো বিধান দিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Cursing the Times",
          "bn": "জমানাকে গালি দেওয়া"
        },
        "p": [
          {
            "en": "Ibn Kathir brings the divine saying that uses the verse's own verb, and says it is in the two Sahihs, by way of Sufyan from az-Zuhri from Ibn al-Musayyib from Abu Hurayra. Al-Bukhari's wording (4826) is this: Allah's Messenger (ﷺ) said, \"Allah said, 'The son of Adam hurts me for he abuses Time though I am Time: in My Hands are all things, and I cause the revolution of day and night.'\" Muslim records it as well (2246), and al-Qurtubi quotes Muslim's versions. Yu'dhini, he harms Me, is the verse's yu'dhuna.",
            "bn": "ইবন কাসীর সেই হাদীসে কুদসীটি আনেন, যাতে আয়াতের ক্রিয়াটিই এসেছে। তিনি বলেন, এটি দুই সহীহ গ্রন্থে আছে, সুফিয়ান যুহরী থেকে, যুহরী ইবনুল মুসাইয়্যিব থেকে, আর তিনি আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেছেন। বুখারীর ভাষ্য (৪৮২৬) এরকম: আল্লাহর রাসূল ﷺ বলেছেন, \"আল্লাহ বলেন: আদমসন্তান আমাকে কষ্ট দেয়, সে জমানাকে গালি দেয়, অথচ আমিই জমানা। সব বিষয় আমার হাতে, রাত আর দিন আমিই ঘোরাই।\" মুসলিমও হাদীসটি বর্ণনা করেছেন (২২৪৬), আর কুরতুবী মুসলিমের বর্ণনাগুলো উদ্ধৃত করেন। ইউ'যীনী, সে আমাকে কষ্ট দেয়: এ সেই ক্রিয়া, যা আয়াতে এসেছে ইউ'যূনা রূপে।"
          },
          {
            "en": "Ibn Kathir explains what it means. In the Jahiliyya people would say, O the ruin of time, it did such and such to us. They credited Allah's acts to time and then reviled it, when the One who did those things was Allah, and so He forbade it. Ash-Shafi'i, Abu 'Ubayd and other scholars explained it this way, he says. The Qur'an records the same habit of mind in 45:24.",
            "bn": "ইবন কাসীর এর অর্থ খুলে বলেন। জাহিলিয়াতের লোকেরা বলত: হায় পোড়া জমানা, আমাদের সঙ্গে এই এই করল! আল্লাহর কাজগুলো তারা জমানার ঘাড়ে চাপাত, তারপর জমানাকেই গালি দিত। অথচ সেসব যিনি করেছেন, তিনি আল্লাহ। তাই তিনি এ থেকে নিষেধ করলেন। ইবন কাসীর বলেন, শাফিঈ, আবু উবাইদ ও অন্য আলেমরা এভাবেই এর ব্যাখ্যা করেছেন। একই মনোভাবের কথা কুরআন উল্লেখ করেছে ৪৫:২৪ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Words, Wounds and a Marriage",
          "bn": "কটূক্তি, আঘাত আর একটি বিয়ে"
        },
        "p": [
          {
            "en": "For the Messenger ﷺ the commentators name the harm concretely. Ibn Kathir speaks of fault-finding and belittling him. The Muyassar says by words or deeds, and as-Sa'di takes in every harm of either kind: reviling, insult, belittling him or his religion, or anything that comes back on him as harm. Al-Qurtubi divides it. The words were sorcerer, poet, soothsayer, madman. The deeds included his front tooth broken and his face cut at Uhud, and in Makka a camel's afterbirth thrown on his back while he was in prostration.",
            "bn": "রাসূল ﷺ-এর ক্ষেত্রে তাফসীরকারেরা কষ্টের কথা বলেন একেবারে নির্দিষ্ট করে। ইবন কাসীর বলেন তাঁর দোষ ধরা আর তাঁকে খাটো করার কথা। মুয়াসসার বলে কথা বা কাজের মাধ্যমে। সা'দী দুই ধরনের সব কষ্টকেই এর মধ্যে ধরেন: গালি, কটুবাক্য, তাঁকে বা তাঁর দ্বীনকে তুচ্ছ করা, কিংবা এমন কিছু যা ঘুরে তাঁকেই কষ্ট দেয়। কুরতুবী ভাগ করে দেখান। কথাগুলো ছিল: জাদুকর, কবি, গণক, পাগল। কাজের মধ্যে ছিল উহুদের দিনে তাঁর সামনের দাঁত ভেঙে দেওয়া আর চেহারা জখম করা, আর মক্কায় সিজদারত অবস্থায় তাঁর পিঠে উটের গর্ভফুল চাপিয়ে দেওয়া।"
          },
          {
            "en": "Al-Baghawi gives the Uhud wounds as Ibn 'Abbas's explanation. Another report names an occasion. Al-'Awfi relates from Ibn 'Abbas that the verse came down about those who spoke against the Prophet ﷺ when he married Safiyya bint Huyayy ibn Akhtab (RA). At-Tabari gives it with its chain, Ibn Kathir through al-'Awfi, and al-Qurtubi from Ibn 'Abbas. Qatada, in at-Tabari, says the same and adds as was mentioned, marking it as something reported to him. 'Ikrima's report, seen above, ties the verse to the image-makers instead. The two reports simply differ.",
            "bn": "বাগাভী উহুদের জখমকে ইবন আব্বাস (রাঃ)-এর ব্যাখ্যা হিসেবে আনেন। আরেকটি বর্ণনায় নাযিলের উপলক্ষ এসেছে। আওফী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ যখন সাফিয়্যা বিনতে হুয়াই ইবন আখতাব (রাঃ)-কে বিয়ে করেন, তখন যারা এ নিয়ে তাঁর বিরুদ্ধে কটূক্তি করেছিল, তাদের সম্পর্কে আয়াতটি নাযিল হয়। তাবারী এটি সনদসহ আনেন, ইবন কাসীর আওফীর সূত্রে, আর কুরতুবী ইবন আব্বাস (রাঃ) থেকে। তাবারীতে কাতাদাও একই কথা বলেন, তবে সঙ্গে জুড়ে দেন 'যেমন উল্লেখ করা হয়েছে', অর্থাৎ কথাটা তাঁর কাছে অন্যের মুখে পৌঁছেছে। আগে দেখা ইকরিমার বর্ণনা আবার আয়াতটিকে ছবি নির্মাতাদের সঙ্গে যুক্ত করে। দুটি বর্ণনা আলাদা।"
          },
          {
            "en": "Ibn Kathir does not settle the occasion. He says the apparent sense is that the verse is general for everyone who harms the Prophet ﷺ in anything. He then cites a narration of Ahmad about harming the Prophet's Companions, which at-Tirmidhi also records with his own grading, hasan gharib, known only by this one route. It is mentioned here, and nothing is built on it.",
            "bn": "উপলক্ষ নিয়ে ইবন কাসীর চূড়ান্ত কিছু বলেন না। তিনি বলেন, বাহ্যত আয়াতটি সাধারণ, যে-ই নবী ﷺ-কে কোনো কিছু দিয়ে কষ্ট দেয়, তার সবার জন্য। এরপর তিনি সাহাবীদের কষ্ট দেওয়া নিয়ে আহমাদের একটি বর্ণনা আনেন। তিরমিযীও সেটি বর্ণনা করেছেন, আর নিজের মান দিয়েছেন হাসান গারীব, কেবল এই একটি সূত্রেই জানা যায়। এখানে শুধু উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "When Usama Was Given Command",
          "bn": "উসামা (রাঃ)-র নেতৃত্ব নিয়ে কথা"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives an instance: our scholars said, he writes, that disparaging the appointment of Usama ibn Zayd was harm to him. Al-Bukhari (3730) records it from 'Abdullah ibn 'Umar: \"The Prophet (ﷺ) sent an army under the command of Usama bin Zaid. When some people criticized his leadership, the Prophet (ﷺ) said, 'If you are criticizing Usama's leadership, you used to criticize his father's leadership before. By Allah! He was worthy of leadership and was one of the dearest persons to me, and (now) this (i.e. Usama) is one of the dearest to me after him (i.e. Zaid).'\"",
            "bn": "কুরতুবী একটি দৃষ্টান্ত দেন। তিনি লেখেন, আমাদের আলেমরা বলেছেন, উসামা ইবন যায়দ (রাঃ)-কে সেনাপতি করায় খোঁটা দেওয়া ছিল নবী ﷺ-কে কষ্ট দেওয়া। বুখারী (৩৭৩০) আবদুল্লাহ ইবন উমর (রাঃ) থেকে ঘটনাটি বর্ণনা করেন: \"নবী ﷺ একটি বাহিনী পাঠালেন, আর উসামা ইবন যায়দকে তাদের আমীর বানালেন। কিছু লোক তাঁর নেতৃত্ব নিয়ে আপত্তি তুলল। তখন নবী ﷺ বললেন, 'তোমরা যদি তার নেতৃত্ব নিয়ে আপত্তি তোলো, তবে এর আগে তোমরা তার বাবার নেতৃত্ব নিয়েও আপত্তি তুলতে। আল্লাহর কসম! সে নেতৃত্বের যোগ্য ছিল, আর আমার কাছে সবচেয়ে প্রিয় মানুষদের একজন ছিল। আর তার পরে এ (উসামা) আমার কাছে সবচেয়ে প্রিয় মানুষদের একজন।'\""
          },
          {
            "en": "Al-Qurtubi says why the appointment drew talk: Usama was a mawla, of a freed man's line, and young, eighteen at the time. He then relates, without giving a source, that 'Umar set Usama's stipend above that of his own son 'Abdullah. When 'Abdullah objected, 'Umar told him that Usama had been dearer to the Messenger of Allah ﷺ than he was, and Usama's father dearer than 'Umar himself. Al-Qurtubi draws the lesson: whoever the Messenger ﷺ loved must be loved. Belittling those he honoured, on this reading, reaches him too.",
            "bn": "নেতৃত্ব নিয়ে কথা কেন উঠেছিল, কুরতুবী তা-ও বলেন: উসামা ছিলেন মাওলা, মুক্ত করা দাসের বংশের, আর বয়সে তরুণ, তখন তাঁর বয়স আঠারো বছর। এরপর তিনি কোনো সূত্র উল্লেখ না করে বর্ণনা করেন, উমর (রাঃ) উসামার ভাতা নিজের ছেলে আবদুল্লাহর চেয়ে বেশি ধার্য করেছিলেন। আবদুল্লাহ আপত্তি করলে উমর তাঁকে বলেন, আল্লাহর রাসূল ﷺ-এর কাছে উসামা তোমার চেয়ে প্রিয় ছিল, আর তার বাবা ছিল আমার চেয়ে প্রিয়। কুরতুবী এ থেকে শিক্ষা টানেন: রাসূল ﷺ যাকে ভালোবাসতেন, তাকে ভালোবাসতে হবে। এই ব্যাখ্যায় তিনি যাদের সম্মান দিয়েছেন, তাদের তুচ্ছ করাও গিয়ে তাঁকেই কষ্ট দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Left Without a Condition",
          "bn": "যে কষ্টের কোনো শর্ত নেই"
        },
        "p": [
          {
            "en": "Al-Qurtubi notices what separates this verse from the next. Here harm to Allah and His Messenger is stated without any qualification. In 33:58 harm to believing men and women is qualified: without their having earned it. The reason, he says, is that harming Allah and His Messenger is never by right, whereas harm that falls on believers can be of either kind. The missing condition is part of the meaning.",
            "bn": "এ আয়াত আর পরের আয়াতের মধ্যে পার্থক্য কোথায়, কুরতুবী তা লক্ষ করেন। এখানে আল্লাহ ও তাঁর রাসূলকে কষ্ট দেওয়ার কথা এসেছে কোনো শর্ত ছাড়া। আর ৩৩:৫৮ আয়াতে মুমিন নারী-পুরুষকে কষ্ট দেওয়ার কথায় শর্ত আছে: তারা কোনো অপরাধ না করা সত্ত্বেও। তাঁর মতে কারণ হলো, আল্লাহ ও তাঁর রাসূলকে কষ্ট দেওয়া কখনো ন্যায্য হয় না। কিন্তু মুমিনদের উপর যে কষ্ট আসে, তা কখনো ন্যায্য, কখনো অন্যায্য। তাই শর্ত না থাকাটাই অর্থের অংশ।"
          },
          {
            "en": "As-Sa'di explains why harming the Messenger ﷺ is not like harming anyone else. No servant believes in Allah until he believes in His Messenger ﷺ, and the reverence owed to him is among the requirements of faith; that reverence demands that he not be treated like others. Ibn Kathir joins the two names from another side: whoever harms the Prophet ﷺ has harmed Allah, just as whoever obeys him has obeyed Allah. In the verse itself the two names share a single verb.",
            "bn": "রাসূল ﷺ-কে কষ্ট দেওয়া কেন অন্য কাউকে কষ্ট দেওয়ার মতো নয়, সা'দী তা ব্যাখ্যা করেন। কোনো বান্দা আল্লাহর উপর ঈমান আনতে পারে না, যতক্ষণ না সে তাঁর রাসূল ﷺ-এর উপর ঈমান আনে। আর তাঁর প্রতি যে সম্মান প্রাপ্য, তা ঈমানেরই অপরিহার্য অংশ। সেই সম্মানই দাবি করে, তাঁকে অন্যদের মতো গণ্য করা যাবে না। ইবন কাসীর অন্য দিক থেকে দুই নামকে এক করেন: যে নবী ﷺ-কে কষ্ট দেয়, সে আল্লাহকেই কষ্ট দেয়, যেমন যে তাঁর আনুগত্য করে, সে আল্লাহরই আনুগত্য করে। আয়াতেও দুই নাম এসেছে একটিমাত্র ক্রিয়ার অধীনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Far From Every Good",
          "bn": "সব কল্যাণ থেকে দূরে"
        },
        "p": [
          {
            "en": "La'anahumu llah: Allah has cursed them. At-Tabari explains it as Allah putting them far from His mercy in this world and the Hereafter. Al-Qurtubi says they were put far from every good, because la'n in the language means distancing, and li'an, the oath of mutual cursing, takes its name from it. The Muyassar says Allah distanced them and drove them out from every good in both worlds. On the humiliating punishment, at-Tabari says it humiliates them by their abiding in it forever, and as-Sa'di calls it a recompense for the harm: whoever harmed is harmed by a painful punishment.",
            "bn": "লাআনাহুমুল্লাহ: আল্লাহ তাদের লানত করেছেন। তাবারীর ব্যাখ্যায় এর মানে, আল্লাহ দুনিয়া ও আখিরাতে তাদের নিজের রহমত থেকে দূরে সরিয়ে দিয়েছেন। কুরতুবী বলেন, তাদের সব কল্যাণ থেকে দূরে সরানো হয়েছে, কারণ আরবি ভাষায় লা'ন মানে দূরে সরিয়ে দেওয়া। পারস্পরিক লানতের শপথ 'লি'আন' নামটিও এখান থেকেই। মুয়াসসার বলে, আল্লাহ দুই জগতেই তাদের দূরে ঠেলে দিয়েছেন, সব কল্যাণ থেকে তাড়িয়ে দিয়েছেন। অপমানজনক শাস্তি সম্পর্কে তাবারী বলেন, তাতে চিরকাল থাকার মধ্য দিয়েই তা তাদের অপমানিত করবে। সা'দী একে বলেন কষ্টের প্রতিদান: যে কষ্ট দিয়েছে, যন্ত্রণাদায়ক শাস্তিতে তাকেই কষ্ট পেতে হবে।"
          },
          {
            "en": "Some things need saying plainly. The verse names a deed, not a community: no faith community and no living person is its target, and it licenses nothing against anyone. The curse is pronounced by Allah, and the punishment is one He Himself has prepared. Jurists discuss legal consequences in their own works, and this article states none of them. Several of the readings above, disobedience persisted in, cursing time, belittling someone the Prophet ﷺ honoured, describe things a believer can fall into, and that is where the verse's lesson lands.",
            "bn": "কিছু কথা সোজাসুজি বলা দরকার। আয়াতটি একটি কাজের নাম বলে, কোনো সম্প্রদায়ের নয়। কোনো ধর্মীয় সম্প্রদায় বা কোনো জীবিত মানুষ এর লক্ষ্য নয়, আর এ আয়াত কারও বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। লানত আল্লাহর ঘোষণা, আর শাস্তিও তিনি নিজেই প্রস্তুত রেখেছেন। ফকীহরা নিজেদের গ্রন্থে এর আইনি দিক নিয়ে আলোচনা করেন, এ লেখা তার কোনোটিই বলছে না। ওপরের কয়েকটি ব্যাখ্যা, যেমন নাফরমানিতে অটল থাকা, জমানাকে গালি দেওয়া, নবী ﷺ যাঁকে সম্মান দিয়েছেন তাঁকে তুচ্ছ করা, এমন কাজের কথা বলে যাতে একজন মুমিনও জড়িয়ে পড়তে পারে। আয়াতের শিক্ষা এসে পড়ে সেখানেই।"
          },
          {
            "en": "So the verse is best read beside the command before it. The tongue that obeys 33:56 is the same tongue that can fall into what this verse warns against. Guarding it means speaking of Allah only with what befits Him, meeting His decree without cursing the days, and speaking of the Messenger ﷺ, his religion and the people he loved with the honour that faith requires.",
            "bn": "তাই আয়াতটি পড়া ভালো তার আগের আদেশের পাশে রেখে। যে জিহ্বা ৩৩:৫৬ আয়াত মেনে দরুদ পড়ে, সেই জিহ্বাই এ আয়াতের সতর্ক করা কাজে জড়িয়ে পড়তে পারে। তাকে সামলে রাখা মানে আল্লাহর ব্যাপারে কেবল তাঁর শান অনুযায়ী কথা বলা, দিনগুলোকে গালি না দিয়ে তাঁর ফয়সালা মেনে নেওয়া, আর রাসূল ﷺ, তাঁর দ্বীন ও তাঁর প্রিয় মানুষদের কথা সেই সম্মানের সঙ্গে বলা, যা ঈমান দাবি করে।"
          }
        ]
      }
    ]
  },
  "33:59": {
    "sections": [
      {
        "h": {
          "en": "Placed Among Warnings",
          "bn": "সতর্কবাণীর মাঝে বসানো"
        },
        "p": [
          {
            "en": "This verse sits in a run of al-Ahzab about harm and its prevention. Just before it, 33:57 warns those who abuse Allah and His Messenger, and 33:58 condemns those who harm believing men and women for no fault they have earned. Then comes a practical measure. Ma'arif al-Qur'an reads the sequence as a single thread: the surah has just forbidden causing pain to any Muslim, and now it moves to shield a group who were being made to suffer in the streets of Madinah.",
            "bn": "আয়াতটি সূরা আহযাবের এমন এক অংশে বসেছে, যেখানে কষ্ট দেওয়া আর তা ঠেকানোর কথা চলছে। এর ঠিক আগে ৩৩:৫৭ আয়াত সতর্ক করে তাদের, যারা আল্লাহ ও তাঁর রাসূলকে কষ্ট দেয়, আর ৩৩:৫৮ আয়াত নিন্দা করে তাদের, যারা মু'মিন নর-নারীকে বিনা দোষে কষ্ট দেয়। এরপর আসে এক হাতেকলমে ব্যবস্থা। মাআরিফুল কুরআন গোটা ধারাটাকে এক সুতোয় গাঁথা দেখে: সূরা এইমাত্র কোনো মুসলিমকে কষ্ট দেওয়া নিষেধ করল, আর এখন সে এগিয়ে যায় এমন একদল মানুষকে আড়াল দিতে, যাদের মদিনার পথে কষ্ট পেতে হচ্ছিল।"
          },
          {
            "en": "Ma'arif al-Qur'an names two kinds of harm the hypocrites were causing. Loose men would molest bondwomen as they came out on household errands, and at times they mistreated free women, taking them for bondwomen. This verse answers the second harm directly, by a sign that free believing women could carry. The verse that follows, 33:60, answers the first by a stern warning to the offenders. Read together, the two verses close the street from both ends.",
            "bn": "মাআরিফুল কুরআন মুনাফিকদের দুই ধরনের কষ্টের কথা বলে। বখাটে লোকেরা ঘরের কাজে বেরোনো দাসীদের উত্যক্ত করত, আর কখনো স্বাধীন নারীদেরও দাসী ভেবে বিরক্ত করত। এ আয়াত সরাসরি দ্বিতীয় কষ্টের জবাব দেয়, এমন এক চিহ্ন দিয়ে যা স্বাধীন মু'মিন নারীরা বহন করতে পারতেন। পরের আয়াত, ৩৩:৬০, প্রথম কষ্টের জবাব দেয় অপরাধীদের প্রতি কড়া হুঁশিয়ারি দিয়ে। দুই আয়াত একসঙ্গে পড়লে বোঝা যায়, এরা দুই দিক থেকেই পথটা বন্ধ করে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is Addressed First",
          "bn": "প্রথমে ডাক কাদের কাছে"
        },
        "p": [
          {
            "en": "The command is routed through the Prophet ﷺ: O Prophet, tell your wives and your daughters and the women of the believers. Ibn Kathir notes that his wives and daughters are named first because of their honour, so that the believing women would follow the lead of the Prophet's ﷺ own household. The address then widens outward in three rings, from the closest to the whole community, so that the teaching reaches every believing woman and not a single household.",
            "bn": "আদেশটা দেওয়া হয়েছে নবী ﷺ-এর মাধ্যমে: হে নবী, তোমার স্ত্রীদের, তোমার কন্যাদের আর মু'মিনদের নারীদের বলে দাও। ইবন কাসীর বলেন, তাঁর স্ত্রী ও কন্যাদের নাম প্রথমে এসেছে তাঁদের সম্মানের কারণে, যাতে মু'মিন নারীরা নবী ﷺ-এর নিজের ঘরকে দেখে পথ ধরেন। এরপর সম্বোধন তিনটি বলয়ে বাইরের দিকে ছড়িয়ে যায়, সবচেয়ে কাছের জন থেকে গোটা সমাজ পর্যন্ত, যাতে শিক্ষাটা শুধু এক পরিবারে নয়, প্রতিটি মু'মিন নারীর কাছে পৌঁছায়।"
          },
          {
            "en": "As-Sa'di draws out why the household comes first. Whoever commands others, he writes, should begin with his own family before anyone else, and he reads the order against Allah's words, guard yourselves and your families against a Fire (66:6). The lesson sits inside the grammar: reform asked of the wider community is asked first of whoever carries it, and of those closest to him. No believer is told to impose on others what has not reached their own door.",
            "bn": "ঘর থেকে কেন শুরু, সা'দী তা খুলে বলেন। তিনি লেখেন, যে অন্যকে আদেশ করে, তার উচিত সবার আগে নিজের পরিবার দিয়ে শুরু করা। এই ক্রমটি তিনি মিলিয়ে দেখেন আল্লাহর সেই বাণীর সঙ্গে: নিজেদের আর নিজেদের পরিবারকে আগুন থেকে বাঁচাও (৬৬:৬)। শিক্ষাটা আয়াতের গঠনের ভেতরেই আছে: গোটা সমাজের কাছে যে সংশোধন চাওয়া হয়, তা আগে চাওয়া হয় যে এই আহ্বান বয়ে নিয়ে যায় তার কাছে, আর তার সবচেয়ে কাছের মানুষদের কাছে। যা নিজের ঘরে পৌঁছায়নি, তা অন্যের ওপর চাপাতে কোনো মু'মিনকে বলা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Jilbāb Is",
          "bn": "জিলবাব জিনিসটা কী"
        },
        "p": [
          {
            "en": "The word at the centre of the verse is the jilbāb, drawn here in the plural, jalābīb. Ibn Kathir defines it as the ridā', the wrap worn over the khimār or headscarf, and he lists a line of early authorities for this reading: Ibn Mas'ud, 'Ubayda, Qatada, al-Hasan al-Basri, Sa'id bin Jubayr, Ibrahim an-Nakha'i and 'Ata' al-Khurasani. It is, he says, like the izār of his own day, and he quotes al-Jawhari that the jilbāb is the milḥafa, the large outer sheet.",
            "bn": "আয়াতের কেন্দ্রে যে শব্দ, তা হলো জিলবাব, এখানে বহুবচনে জালাবীব। ইবন কাসীর একে বলেন রিদা, অর্থাৎ খিমার বা মাথার ওড়নার উপর পরা চাদর, আর এ অর্থের পক্ষে তিনি সারি বেঁধে আনেন প্রাচীন মনীষীদের নাম: ইবন মাসউদ (রাঃ), উবায়দা, কাতাদা, হাসান বসরি, সাঈদ ইবন জুবায়র, ইবরাহীম নাখায়ী আর আতা খুরাসানী। তাঁর ভাষায় এটি তাঁর সময়ের ইযারের মতো, আর তিনি জাওহারির কথা তুলে ধরেন যে জিলবাব হলো মিলহাফা, বড় বাইরের চাদর।"
          },
          {
            "en": "The other commentators circle the same object. Al-Baghawi calls it the mulā'a, the sheet a woman wraps about herself over her shift and her khimār. As-Sa'di describes the jalābīb as what is worn above the clothes, a milḥafa or khimār or ridā' and the like, with which she covers herself. Al-Muyassar renders the verse with their wraps and sheets, drawn down to screen the head, face and chest. The jilbāb, in short, is the large outer garment pulled over the everyday clothes.",
            "bn": "বাকি তাফসীরকারেরা একই জিনিসকেই ঘিরে বলেন। বাগভী একে বলেন মুলাআ, যে চাদর নারী তার জামা আর খিমারের উপর নিজের গায়ে জড়িয়ে নেয়। সা'দী জালাবীবের বর্ণনা দেন পোশাকের উপরে পরা কাপড় হিসেবে, মিলহাফা বা খিমার বা রিদা জাতীয় কিছু, যা দিয়ে নারী নিজেকে ঢাকে। মুয়াসসার আয়াতটিকে অনুবাদ করেন তাদের চাদর ও ওড়না হিসেবে, যা মাথা, মুখ আর বুক ঢাকতে নামিয়ে নেওয়া হয়। সোজা কথায়, জিলবাব হলো প্রতিদিনের পোশাকের উপর টেনে নেওয়া বড় বাইরের কাপড়।"
          },
          {
            "en": "Al-Qurtubi states it as a garment larger than the khimār, and reports the reading that it is the ridā', and another that it is the qinā' or veil. His own preference is plain: the sound view, he writes, is that the jilbāb is the garment that covers the whole body. For all the shades of definition, the commentators agree on the core: not an ornament but a covering, loose and outer, meant to be drawn down over whatever a woman is already wearing.",
            "bn": "কুরতুবী বলেন, এটি খিমারের চেয়ে বড় কাপড়। তিনি একটি মত আনেন যে এটি রিদা, আরেকটি মত যে এটি 'কিনা', অর্থাৎ মুখাবরণ। তবে তাঁর নিজের পছন্দ স্পষ্ট। তিনি লেখেন, সঠিক মত হলো: জিলবাব সেই কাপড়, যা গোটা শরীর ঢেকে দেয়। সংজ্ঞায় খুঁটিনাটি পার্থক্য থাকলেও মূল কথায় তাফসীরকারেরা একমত: এটা সাজের জিনিস নয়, আবরণ। ঢিলেঢালা, বাইরের কাপড়, যা নারী আগে থেকে যা পরে আছেন তার ওপর টেনে দেবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "How Far It Is Drawn",
          "bn": "কতদূর টেনে নামানো হবে"
        },
        "p": [
          {
            "en": "On how far the garment is to be drawn, the commentators preserve a real disagreement, and it is worth keeping as one. At-Tabari records two main readings. The first, from Ibn 'Abbas and from 'Ubayda as-Salmani, is that a woman covers her face and head and shows only a single eye to see her way; Ibn Sirin relates that when he asked 'Ubayda about the verse, the old scholar demonstrated by wrapping his own face and leaving the left eye clear.",
            "bn": "কাপড়টা কতদূর টেনে নামাতে হবে, এ নিয়ে তাফসীরকারদের মধ্যে সত্যিকারের মতভেদ আছে, আর একে মতভেদ হিসেবেই রাখা উচিত। তাবারী দুটি প্রধান ব্যাখ্যা উল্লেখ করেন। প্রথমটি ইবন আব্বাস (রাঃ) ও উবায়দা সালমানি থেকে: নারী মুখ ও মাথা ঢেকে রাখবেন, শুধু পথ দেখার জন্য একটি চোখ খোলা থাকবে। ইবন সিরিন বলেন, তিনি উবায়দাকে আয়াতটি সম্পর্কে জিজ্ঞেস করলে প্রবীণ এই আলিম নিজের মুখ কাপড়ে জড়িয়ে বাঁ চোখটি খোলা রেখে দেখিয়ে দিলেন।"
          },
          {
            "en": "The second reading at-Tabari carries, again from Ibn 'Abbas and from Qatada, is that she binds the wrap above the forehead and folds it across, so that it covers the chest and most of the face though the eyes may still show. Al-Qurtubi collects the same spread and adds al-Hasan al-Basri's view that she covers half her face. The difference is not about whether to cover, but about how much, and the texts hand it down as a spread of honest opinion.",
            "bn": "তাবারী দ্বিতীয় যে ব্যাখ্যা আনেন, সেটিও ইবন আব্বাস (রাঃ) ও কাতাদা থেকে: নারী চাদরটি কপালের ওপর বেঁধে ঘুরিয়ে আনবেন, ফলে বুক আর মুখের বেশির ভাগ ঢাকা পড়বে, যদিও চোখ খোলা থাকতে পারে। কুরতুবীও এই মতগুলো একত্র করেছেন, আর সঙ্গে যোগ করেছেন হাসান বসরির মত: নারী মুখের অর্ধেক ঢাকবেন। অর্থাৎ মতভেদটা ঢাকা হবে কি না তা নিয়ে নয়, কতটা ঢাকা হবে তা নিয়ে। সূত্রগুলো একে আন্তরিক আলিমদের নানা মত হিসেবেই আমাদের হাতে তুলে দিয়েছে।"
          },
          {
            "en": "Ma'arif al-Qur'an sets this within the wider juristic debate: the majority held that even the face and hands, though not strictly part of what must be covered, should be screened where temptation is feared, while it notes that Ibn Hazm and others read the verse without requiring the face to be veiled. This article takes no side between them and declares neither sinful. A genuine difference among the scholars is reported here as a difference, which is how the early commentators themselves left it.",
            "bn": "মাআরিফুল কুরআন বিষয়টিকে আরও বড় ফিকহি আলোচনার মধ্যে রাখে। অধিকাংশ আলিমের মত ছিল, মুখ ও হাত মূলত সতরের অংশ না হলেও ফিতনার আশঙ্কা থাকলে সেগুলোও ঢেকে রাখা উচিত। আবার কিতাবটি এ কথাও উল্লেখ করে যে ইবন হাযম ও অন্য কেউ কেউ আয়াতটি থেকে মুখ ঢাকা জরুরি মনে করেন না। এ লেখা এঁদের কারও পক্ষ নেয় না, কাউকে গুনাহগারও বলে না। আলিমদের মধ্যে সত্যিকারের মতভেদকে এখানে মতভেদ হিসেবেই তুলে ধরা হলো; প্রথম যুগের তাফসীরকারেরাও একে এভাবেই রেখে গেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Known, and Not Harmed",
          "bn": "চেনা যাবে, কষ্ট পাবে না"
        },
        "p": [
          {
            "en": "Then the verse gives its reason: that is more fitting that they be known and not be harmed. Ibn Kathir explains being known to mean recognised as free, chaste women, not as slaves or women of the street, so that no corrupt man would trouble them. As-Suddi fills in the scene: immoral men of Madinah would go out after dark to the lanes; the houses were cramped, so women went out at night for their needs, and these men would accost any woman they took for a slave.",
            "bn": "এরপর আয়াত কারণটা জানায়: এতে তাদের চেনা সহজ হবে, ফলে তাদের কষ্ট দেওয়া হবে না। ইবন কাসীর বোঝান, চেনা যাওয়ার মানে হলো তাঁদের স্বাধীন ও সতী নারী বলে চেনা যাবে, দাসী বা রাস্তার মেয়ে বলে নয়; তাই কোনো নষ্ট লোক তাঁদের বিরক্ত করবে না। সুদ্দী পুরো দৃশ্যটা এঁকে দেন: মদিনার বখাটে লোকেরা অন্ধকার নামলে গলিতে বেরিয়ে পড়ত। ঘরগুলো ছিল ছোট আর ঘিঞ্জি, তাই নারীরা প্রয়োজন সারতে রাতে বাইরে যেতেন, আর এরা যাকেই দাসী ভাবত, তাকেই উত্যক্ত করত।"
          },
          {
            "en": "Mujahid reads it the same way: when a woman wore the jilbāb it was known she was free, and no corrupt man would trouble her with harm or suspicion. Al-Qurtubi, with al-Hasan, records how it began: before the verse came down a believing woman would go out for some need, a loose man would accost her thinking her a slave, she would cry out and he would flee; they brought the complaint to the Prophet ﷺ, and the verse was revealed in answer to it.",
            "bn": "মুজাহিদও একই কথা বলেন: কোনো নারী জিলবাব পরলে বোঝা যেত তিনি স্বাধীন, তখন কোনো নষ্ট লোক তাঁকে কষ্ট দিত না, বাজে সন্দেহও করত না। কুরতুবী হাসানের সূত্রে ঘটনার শুরুটা বর্ণনা করেন: আয়াত নাজিলের আগে কোনো মু'মিন নারী প্রয়োজনে বাইরে গেলে কোনো বখাটে তাঁকে দাসী ভেবে উত্যক্ত করত; তিনি চিৎকার করলে লোকটা পালিয়ে যেত। তাঁরা নবী ﷺ-এর কাছে এ নিয়ে অভিযোগ জানালেন, আর এর জবাবেই আয়াতটি নাজিল হলো।"
          },
          {
            "en": "As-Sa'di draws the point out: the covering cuts off the designs of those who prey on women, for where there is no covering, the diseased of heart suppose a woman is not chaste and move against her. Al-Qurtubi adds a careful qualification: to be known here means to be known as a free, protected woman, not that any particular woman be identified by name. The aim throughout is dignity and safety, a God-given honour, not surveillance.",
            "bn": "সা'দী কথাটা আরও খুলে বলেন: এই আবরণ নারীদের পেছনে লেগে থাকা লোকদের মতলব নষ্ট করে দেয়। কারণ আবরণ না থাকলে যাদের অন্তরে রোগ আছে, তারা ভাবে এ নারী হয়তো সতী নয়, আর তার দিকে হাত বাড়ায়। কুরতুবী সাবধানে একটি শর্ত যোগ করেন: এখানে চেনা মানে স্বাধীন, সুরক্ষিত নারী হিসেবে চেনা; কোনো নির্দিষ্ট নারীকে নাম ধরে শনাক্ত করা নয়। পুরো বিষয়টার লক্ষ্য সম্মান আর নিরাপত্তা, আল্লাহর দেওয়া মর্যাদা; নজরদারি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What This Does Not License",
          "bn": "আয়াত যার অনুমতি দেয় না"
        },
        "p": [
          {
            "en": "This has to be said plainly, in the verse's own spirit. The aim stated in the words is that women not be harmed; it cannot be turned into a warrant to shame, coerce or harass any woman over her dress, which would be the very harm the verse came to end. The burden is not laid on women alone. The same scripture tells believing men to lower their gaze and guard their modesty first (24:30). Decency is a shared duty, and the gaze is named before the garment.",
            "bn": "কথাটা সোজাসুজি বলা দরকার, আয়াতের নিজের সুরেই। আয়াত নিজেই লক্ষ্যটা বলে দিয়েছে: নারীরা যেন কষ্ট না পান। তাই একে কোনো নারীকে তার পোশাক নিয়ে লজ্জা দেওয়া, জোর খাটানো বা হয়রানি করার ছাড়পত্র বানানো যায় না; সেটাই তো সেই কষ্ট, যা থামাতে আয়াতটি এসেছে। ভারটা শুধু নারীর কাঁধে চাপানো হয়নি। একই কুরআন আগে মু'মিন পুরুষদের বলেছে দৃষ্টি নিচু রাখতে আর লজ্জাস্থান হেফাজত করতে (২৪:৩০)। শালীনতা দুই পক্ষেরই দায়িত্ব, আর পোশাকের আগে দৃষ্টির কথাই বলা হয়েছে।"
          },
          {
            "en": "The historical frame should also be read as history. The commentators describe a seventh-century Madinan setting in which free women and bondwomen were treated differently by predatory men, and the verse used a sign to protect the women being attacked. Describing that setting licenses nothing against any person or community today, and passes no verdict on any woman's worth by her clothing. The verse ennobles and protects women; it does not hand anyone a rod to measure or punish them.",
            "bn": "ঐতিহাসিক পটভূমিটাকেও ইতিহাস হিসেবেই পড়া উচিত। তাফসীরকারেরা সপ্তম শতকের মদিনার এমন এক পরিবেশের বর্ণনা দেন, যেখানে শিকারি স্বভাবের লোকেরা স্বাধীন নারী আর দাসীদের সঙ্গে আলাদা আচরণ করত, আর আয়াত এক চিহ্ন দিয়ে আক্রান্ত নারীদের রক্ষা করেছিল। সেই পরিবেশের বর্ণনা আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি দেয় না, আর কোনো নারীর মূল্য তার পোশাক দিয়ে বিচারও করে না। আয়াত নারীকে মর্যাদা দেয় আর রক্ষা করে; কাউকে মাপার বা শাস্তি দেওয়ার লাঠি এটি কারও হাতে তুলে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Women Who Answered",
          "bn": "যে নারীরা সাড়া দিলেন"
        },
        "p": [
          {
            "en": "Two narrations show how the first community received the verse. Umm Salamah said that when the words to draw their outer garments over themselves were revealed, the women of the Ansar came out so wrapped in dark cloaks that it was as if crows sat upon their heads. This is recorded in Sunan Abi Dawud (4101), and the same chain, through Safiyya bint Shayba from Umm Salamah, is cited by Ibn Kathir from Ibn Abi Hatim; Abu Dawud passes it on without attaching his own grade.",
            "bn": "প্রথম যুগের মুসলিমরা আয়াতটা কীভাবে গ্রহণ করেছিলেন, দুটি বর্ণনায় তা দেখা যায়। উম্মু সালামা (রাঃ) বলেন, যখন নাজিল হলো 'তারা যেন নিজেদের ওপর চাদরের কিছু অংশ টেনে দেয়', তখন আনসার নারীরা কালো চাদরে এমনভাবে জড়িয়ে বেরোলেন, যেন তাঁদের মাথার ওপর কাক বসে আছে। বর্ণনাটি সুনানে আবু দাউদে (৪১০১) আছে। ইবন কাসীরও ইবন আবি হাতিমের সূত্রে একই সনদে এটি উদ্ধৃত করেছেন: সাফিয়্যা বিনতে শায়বা, তিনি উম্মু সালামা (রাঃ) থেকে। আবু দাউদ নিজে এর কোনো মান উল্লেখ না করেই বর্ণনা করেছেন।"
          },
          {
            "en": "The second is firmly sound. Umm 'Atiyya reported that the Prophet ﷺ commanded the women to come out to the two Eid prayers, and she said, Messenger of Allah, one of us has no jilbāb; he answered, let her sister clothe her from her own jilbāb. It is recorded in Sahih Muslim (890), so it carries the collection's grade of ṣaḥīḥ, and al-Qurtubi cites it on this very verse. The word jilbāb here is the garment the verse names.",
            "bn": "দ্বিতীয় বর্ণনাটি নিঃসন্দেহে সহিহ। উম্মু আতিয়্যা (রাঃ) বলেন, নবী ﷺ নারীদের দুই ঈদের নামাজে বের হতে আদেশ করলেন। উম্মু আতিয়্যা বললেন, হে আল্লাহর রাসূল, আমাদের একজনের তো জিলবাব নেই। তিনি বললেন, তার বোন যেন নিজের জিলবাব থেকে তাকে পরিয়ে দেয়। হাদিসটি সহিহ মুসলিমে (৮৯০) আছে, তাই এটি ওই গ্রন্থের সহিহ মান বহন করে; আর কুরতুবী এই আয়াতের আলোচনাতেই এটি উদ্ধৃত করেছেন। এখানে জিলবাব বলতে সেই কাপড়ই বোঝানো হয়েছে, যার নাম আয়াতে এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Mercy at the Close",
          "bn": "শেষে এসে রহমত"
        },
        "p": [
          {
            "en": "The verse ends not on warning but on mercy: and ever is Allah Forgiving and Merciful. Ibn Kathir reads the forgiveness as covering what passed in the days before, when the women had no knowledge of this command. At-Tabari says the same and adds the mercy: that Allah would not punish them, after they repented and drew their garments close, for the covering they had left off earlier. As-Sa'di and al-Muyassar both tie the mercy to His having made the lawful and the forbidden clear.",
            "bn": "আয়াত শেষ হয় হুঁশিয়ারিতে নয়, রহমতে: আল্লাহ অতি ক্ষমাশীল, পরম দয়ালু। ইবন কাসীর এ ক্ষমাকে পড়েন আগের দিনগুলোর জন্য, যখন নারীরা এ আদেশ সম্পর্কে জানতেন না। তাবারী একই কথা বলেন আর যোগ করেন সেই দয়ার দিক: তারা তওবা করে চাদর টেনে নেওয়ার পর আগের না-ঢাকার জন্য আল্লাহ তাদের শাস্তি দেবেন না। সা'দী ও মুয়াসসার দুজনেই এ রহমতকে জুড়ে দেন আল্লাহর হালাল-হারাম স্পষ্ট করে দেওয়ার সঙ্গে।"
          },
          {
            "en": "Al-Qurtubi calls the closing words a reassurance to the women for having gone without the jilbāb before this was legislated. The command, in other words, opens a door rather than closing it. It does not reach back to condemn anyone for a past lived without it; it sets a way forward and wraps even that in forgiveness. A ruling that could have ended on fear ends instead on the two names of gentleness, and that is where the believer is meant to rest.",
            "bn": "কুরতুবী বলেন, শেষের কথাগুলো নারীদের জন্য সান্ত্বনা: এ বিধান আসার আগে তাঁরা যে জিলবাব ছাড়া চলেছেন, তার জন্য তাঁদের ভয়ের কিছু নেই। অর্থাৎ আদেশটি দরজা বন্ধ করে না, খুলে দেয়। জিলবাব ছাড়া কাটানো অতীতের জন্য কাউকে পেছন ফিরে দোষ দেয় না; সামনে চলার পথ দেখায়, আর সেই পথকেও ক্ষমায় মুড়ে দেয়। যে বিধান ভয়ের কথায় শেষ হতে পারত, তা শেষ হয়েছে কোমলতার দুটি নামে, আর মু'মিনের মন সেখানেই স্থির হওয়ার কথা।"
          }
        ]
      }
    ]
  },
  "33:60": {
    "sections": [
      {
        "h": {
          "en": "Turning to Those Who Harm",
          "bn": "এবার যারা কষ্ট দেয় তাদের কথা"
        },
        "p": [
          {
            "en": "The verses just before this one are about harm: harm aimed at Allah and His Messenger in 33:57, harm done to believing men and women in 33:58, and in 33:59 the outer garment by which believing women would be known and not harmed. This verse turns to those doing the harming. As-Sa'di marks the turn: 'as for the people of evil, He has threatened them' with this verse. Ibn Kathir opens the same way: here Allah threatens the hypocrites, who show faith and hide disbelief.",
            "bn": "এর ঠিক আগের আয়াতগুলোর বিষয় কষ্ট দেওয়া। ৩৩:৫৭ আয়াতে আল্লাহ ও তাঁর রসূলকে কষ্ট দেওয়ার কথা। ৩৩:৫৮ আয়াতে মুমিন নারী-পুরুষকে কষ্ট দেওয়ার কথা। আর ৩৩:৫৯ আয়াতে চাদরের কথা, যাতে মুমিন নারীদের চেনা যায় এবং কেউ তাদের উত্যক্ত না করে। এ আয়াত এবার মুখ ফেরায় যারা কষ্ট দিচ্ছে তাদের দিকে। সা'দী মোড়টা স্পষ্ট করে দেন: আর মন্দ লোকদের ব্যাপারে বলতে গেলে, আল্লাহ এ আয়াত দিয়ে তাদের হুমকি দিয়েছেন। ইবন কাসীরও শুরু করেন একইভাবে: এখানে আল্লাহ মুনাফিকদের সতর্ক করছেন, যারা ঈমান দেখায় আর কুফর লুকিয়ে রাখে।"
          },
          {
            "en": "The verse names three: al-munafiqun, the hypocrites; alladhina fi qulubihim marad, those in whose hearts is disease; and, from the word irjaf, those who spread alarm fi l-madina, in the city. It sets a condition, la-in lam yantahi, if they do not cease, and answers it with a promise to the Prophet ﷺ, bound by an oath, and then: they will not be your neighbours in it except a little. The warning runs on into 33:61 and 33:62, and the commentators discuss what it entailed; this article stays with the words of this verse.",
            "bn": "আয়াতটিতে তিনটি দলের নাম আছে: আল-মুনাফিকূন, অর্থাৎ মুনাফিকরা; আল্লাযীনা ফী কুলূবিহিম মারাদ, যাদের অন্তরে রোগ আছে; আর ইরজাফ শব্দ থেকে আসা নামটি, যারা ফিল মাদীনা, অর্থাৎ শহরে আতঙ্ক ছড়ায়। শর্তটি হলো লাইন লাম ইয়ানতাহি, যদি তারা বিরত না হয়। এর জবাবে আসে নবী ﷺ-এর প্রতি কসমে বাঁধা এক প্রতিশ্রুতি, তারপর: তারা সেখানে তোমার প্রতিবেশী হয়ে থাকতে পারবে না, অল্প কিছু ছাড়া। সতর্কবাণীটি ৩৩:৬১ ও ৩৩:৬২ পর্যন্ত গড়িয়েছে, আর তার তাৎপর্য নিয়ে তাফসীরকারেরা আলোচনা করেছেন। এ লেখা থাকছে এই আয়াতের শব্দগুলোর ভেতরেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Names, One Company?",
          "bn": "তিন নাম, একই দল?"
        },
        "p": [
          {
            "en": "Are these three groups or one? Al-Qurtubi reports that the people of tafsir hold the three descriptions to belong to a single thing. He brings Abu Razin's words: the hypocrites, those with disease in their hearts and the alarm-spreaders 'are one thing', that is, the same people combined all these traits. On this reading the 'and' between the names adds no new group. Al-Qurtubi calls it muqhama, inserted, and cites a line of verse in which four titles joined by 'and' all name one man.",
            "bn": "এরা কি তিনটি আলাদা দল, নাকি একটিই? কুরতুবী জানান, তাফসীরবিদদের মত হলো, তিনটি বিশেষণই একই লোকদের। তিনি আবু রাযীনের কথা আনেন: মুনাফিকরা, যাদের অন্তরে রোগ আছে তারা, আর শহরে আতঙ্ক ছড়ানো লোকেরা, 'এরা একই'। অর্থাৎ এসব স্বভাব একই লোকেরা নিজেদের মধ্যে জড়ো করেছিল। এভাবে পড়লে নামগুলোর মাঝের 'ওয়া' (এবং) নতুন কোনো দল যোগ করে না। কুরতুবী একে বলেন মুকহামা, বাড়তি বসানো। প্রমাণে তিনি একটি কবিতার চরণ আনেন, যেখানে 'এবং' দিয়ে জোড়া চারটি উপাধি একজন মানুষেরই।"
          },
          {
            "en": "Al-Qurtubi then gives the other view, introduced with 'it is said': among them were some who spread alarm, some who followed women for suspicion, and some who sowed doubt among the Muslims. That makes three kinds, not one. A further view he records joins only the first two: the hypocrites and those with disease are one thing named with two words. For this he points to the passage on the hypocrites at the opening of al-Baqara; within it, 2:10 speaks of a disease in their hearts.",
            "bn": "এরপর কুরতুবী 'বলা হয়' দিয়ে অন্য মতটি আনেন: তাদের কেউ আতঙ্ক ছড়াত, কেউ সন্দেহজনক মতলবে নারীদের পিছু নিত, আর কেউ মুসলিমদের মনে সংশয় ঢোকাত। তাহলে দল তিনটি, একটি নয়। আরেকটি মত তিনি উল্লেখ করেন, যা কেবল প্রথম দুটিকে এক করে: মুনাফিক আর যাদের অন্তরে রোগ, তারা একই লোক, শুধু দুই শব্দে বলা। এর সমর্থনে তিনি দেখান সূরা বাকারার শুরুতে মুনাফিকদের নিয়ে আলোচনাটি। তার মধ্যে ২:১০ আয়াতে তাদের অন্তরের রোগের কথাই এসেছে।"
          },
          {
            "en": "At-Tabari relays from Ibn Zayd a reading close to the first: 'these are a kind of the hypocrites.' Those with disease, he says, are the people of zina among the hypocrites, who pursue women. He recited 33:32, which warns of 'he in whose heart is disease'. 'The hypocrites are ten kinds in Bara'a,' Ibn Zayd added, and this was one kind, with a disease 'concerning women'. The alarm-spreaders, he says, 'are the people of hypocrisy too'.",
            "bn": "তাবারী ইবন যায়দ থেকে প্রথম মতের কাছাকাছি একটি ব্যাখ্যা আনেন: 'এরা মুনাফিকদেরই এক শ্রেণি।' তাঁর মতে যাদের অন্তরে রোগ, তারা মুনাফিকদের মধ্যে যিনায় আসক্ত লোক, যারা নারীদের পিছু নেয়। তিনি পড়েন ৩৩:৩২, যেখানে 'যার অন্তরে রোগ আছে' তার ব্যাপারে সতর্ক করা হয়েছে। ইবন যায়দ যোগ করেন, 'সূরা বারাআতে মুনাফিকরা দশটি শ্রেণিতে বিভক্ত।' এরা তাদের একটি শ্রেণি, যাদের রোগ 'নারীদের ব্যাপারে'। আর আতঙ্ক ছড়ানো লোকেরাও, তাঁর ভাষায়, 'মুনাফিকদেরই দল'।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sickness of Doubt or Desire",
          "bn": "সংশয়ের রোগ, না লালসার?"
        },
        "p": [
          {
            "en": "What is the disease? At-Tabari's own gloss is riba, an uneasy suspicion, 'from the desire for zina and the love of fujur', licentiousness,. His chains bring 'Ikrima: 'they are the zunat', those given to zina; Qatada: 'the desire for zina'; Abu Salih: 'the zunat'. Ibn Kathir gives 'Ikrima and others: they are the zunat 'here'. Al-Baghawi glosses fujur. In al-Qurtubi, 'Ikrima and Shahr ibn Hawshab say the same; Tawus says the verse came down 'concerning the matter of women'; Salama ibn Kuhayl, concerning 'the people of indecencies'. The meaning, al-Qurtubi notes, is close.",
            "bn": "রোগটা কী? তাবারীর নিজের ব্যাখ্যা: রীবা, এক অস্বস্তিকর সন্দেহ, যা জন্মায় 'যিনার কামনা আর ফুজূরের প্রতি ভালোবাসা থেকে'। তাঁর সনদে ইকরিমা বলেন, 'এরা যিনাকারী'; কাতাদা বলেন, 'যিনার কামনা'; আবু সালিহ বলেন, 'যিনাকারী'। ইবন কাসীর ইকরিমা ও অন্যদের কথা আনেন: 'এখানে' এরা যিনাকারী। বাগাভী এর ব্যাখ্যা করেন ফুজূর, অর্থাৎ অনাচার। কুরতুবীতে ইকরিমা ও শাহর ইবন হাওশাব একই কথা বলেন। তাউস বলেন, আয়াতটি নাযিল হয়েছে 'নারীদের ব্যাপারে', আর সালামা ইবন কুহাইল বলেন, 'অশ্লীল কাজে লিপ্ত লোকদের ব্যাপারে'। কুরতুবী মন্তব্য করেন, অর্থগুলো কাছাকাছি।"
          },
          {
            "en": "Other tafsirs read the word more widely. Al-Muyassar has shakk wa riba, doubt and suspicion, with nothing about desire. As-Sa'di joins the two: 'a disease of doubt or desire.' The word can hold a sickness of belief or of appetite; most of the early names above heard the second. None of these tafsirs offers a profile by which a reader could pick out the sick of heart in a crowd. The disease they describe sits in hearts, and no reader can see into a heart.",
            "bn": "অন্য তাফসীরগুলো শব্দটিকে আরও বিস্তৃত করে পড়ে। মুয়াসসার বলে শাক্ক ও রীবা, সংশয় আর সন্দেহ, কামনার কোনো উল্লেখ সেখানে নেই। সা'দী দুটিকে মিলিয়ে বলেন, 'সংশয়ের রোগ অথবা কামনার রোগ'। ফলে শব্দটি বিশ্বাসের রোগও হতে পারে, প্রবৃত্তির রোগও। উপরে যে প্রথম যুগের নামগুলো এসেছে, তাঁদের বেশির ভাগ দ্বিতীয় অর্থটাই বুঝেছেন। তবে এ তাফসীরগুলোর কোনোটিই এমন কোনো ছক দেয় না, যা দিয়ে ভিড়ের মধ্যে কার অন্তরে রোগ তা চিনে ফেলা যায়। যে রোগের কথা তারা বলে, তার জায়গা অন্তরে, আর কারও অন্তরে উঁকি দেওয়ার সাধ্য কোনো পাঠকের নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Ground That Will Not Stay Still",
          "bn": "যে মাটি স্থির থাকে না"
        },
        "p": [
          {
            "en": "The third name comes from irjaf, and al-Qurtubi traces it to rajafa. The earth rajafat when it moved and quaked; rajafan is violent agitation; and ar-rajjaf is a name for the sea, 'named for its agitation'. He quotes a poet on hosts who served meat each evening 'until the sun sets in the rajjaf'. One view he records calls irjaf 'the stirring of hearts'. The image is of news that does to a community what a tremor does to the ground: nothing is struck, yet nothing stays still.",
            "bn": "তৃতীয় নামটি এসেছে ইরজাফ থেকে, আর কুরতুবী এর মূল খুঁজে পান রাজাফা ক্রিয়ায়। মাটি নড়ে উঠলে, কেঁপে উঠলে আরবরা বলে রাজাফাতিল আরদ। রাজাফান মানে প্রচণ্ড অস্থিরতা। আর আর-রাজ্জাফ সাগরের একটি নাম, 'তার অস্থিরতার কারণেই এ নাম'। এক কবির পঙক্তিও তিনি আনেন, যেখানে এমন অতিথিপরায়ণদের প্রশংসা আছে যারা প্রতি সন্ধ্যায় মাংস খাওয়াত, 'যতক্ষণ না সূর্য রাজ্জাফে ডুবে যায়'। একটি মতে ইরজাফ মানে 'অন্তরকে নাড়িয়ে দেওয়া'। ছবিটা এমন খবরের, যা একটি সমাজের সঙ্গে তাই করে যা ভূকম্পন করে মাটির সঙ্গে: কিছুই ভাঙে না, তবু কিছুই স্থির থাকে না।"
          },
          {
            "en": "Al-Qurtubi gives two definitions. Ibn 'Abbas: irjaf is iltimas al-fitna, seeking out trial and discord. And: irjaf is spreading lies and falsehood so that people are grieved by them. Irjaf, he adds, is the singular of arajif, items of news, and 'they did irjaf in a matter' means they plunged into it. At-Tabari glosses the phrase as 'the people of irjaf in the city, with lies and falsehood'; al-Baghawi adds only 'with lies'. Between them they name both the falsehood and the aim of unsettling.",
            "bn": "কুরতুবী দুটি সংজ্ঞা দেন। ইবন আব্বাস (রাঃ) বলেন, ইরজাফ হলো ইলতিমাসুল ফিতনা, অর্থাৎ ফিতনা খুঁজে বেড়ানো। আরেক সংজ্ঞায় ইরজাফ মানে মিথ্যা আর বাতিল কথা ছড়ানো, যাতে মানুষ দুশ্চিন্তায় পড়ে। তিনি আরও বলেন, ইরজাফ হলো আরাজীফের একবচন, অর্থাৎ খবরাখবর, আর 'কোনো বিষয়ে ইরজাফ করল' মানে তাতে মেতে উঠল। তাবারী অংশটির ব্যাখ্যা করেন 'শহরে মিথ্যা ও বাতিল কথা নিয়ে ইরজাফকারী লোকেরা'; বাগাভী শুধু যোগ করেন 'মিথ্যা দিয়ে'। সব মিলিয়ে সংজ্ঞাগুলো দুটো দিকই ধরে: খবরটা মিথ্যা, আর উদ্দেশ্য শ্রোতাকে অস্থির করা।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Raiding Parties Left",
          "bn": "বাহিনী অভিযানে বেরোলে"
        },
        "p": [
          {
            "en": "Al-Baghawi, and al-Qurtubi citing Qatada and others, give the same picture. When the Messenger's ﷺ raiding parties went out, some would put it about that the men had been killed or routed, and say, 'the enemy has come upon you.' In at-Tabari, Qatada calls irjaf 'the lie the people of hypocrisy used to spread', and quotes their line, 'numbers and arms have come against you.' Ibn Kathir has 'the enemies have come' and 'wars have come', and calls it 'a lie and a fabrication'. As-Sa'di describes them as those who frighten people with the enemy, talking of its numbers and strength and of the Muslims' weakness.",
            "bn": "বাগাভী, আর কাতাদা ও অন্যদের বরাতে কুরতুবী, একই ছবি আঁকেন। রসূল ﷺ-এর ছোট ছোট বাহিনী অভিযানে বেরোলে কিছু লোক মানুষের মধ্যে রটিয়ে দিত, ওরা নিহত হয়েছে কিংবা হেরে গেছে। তারা বলত, 'শত্রু তোমাদের ঘাড়ের উপর এসে পড়েছে।' তাবারীর বর্ণনায় কাতাদা ইরজাফকে বলেন 'সেই মিথ্যা, যা মুনাফিকরা ছড়াত', আর তাদের বুলিও তুলে ধরেন: 'বিশাল লোকবল আর অস্ত্রশস্ত্র তোমাদের দিকে আসছে।' ইবন কাসীরের ভাষায় তারা বলত 'শত্রুরা এসে গেছে', 'যুদ্ধ এসে গেছে', আর তিনি একে বলেন 'মিথ্যা ও বানোয়াট'। সা'দী তাদের পরিচয় দেন এভাবে: যারা শত্রুর ভয় দেখায়, শত্রুর সংখ্যা আর শক্তির গল্প শোনায়, আর মুসলিমদের দুর্বলতার কথা বলে।"
          },
          {
            "en": "Others add motives. Al-Baghawi brings al-Kalbi: they loved that indecency should spread among those who believe, and they broadcast the news, words drawn from 24:19. Under 'it is said', al-Qurtubi records that some said the people of the Suffa were unmarried men and were the ones who accosted women. He also records that some were Muslims who repeated false news out of love of fitna, and notes that among those who took part in the ifk there were Muslims who 'plunged in out of love of fitna'. On these reports the habit was not confined to hypocrites.",
            "bn": "অন্যরা উদ্দেশ্যের কথাও যোগ করেন। বাগাভী কালবীর কথা আনেন: তারা চাইত মুমিনদের মধ্যে অশ্লীলতা ছড়িয়ে পড়ুক, আর খবর রটিয়ে বেড়াত। কথাটি নেওয়া ২৪:১৯ আয়াতের ভাষা থেকে। 'বলা হয়' দিয়ে কুরতুবী জানান, কেউ কেউ বলত সুফফাবাসীরা অবিবাহিত পুরুষ, নারীদের উত্যক্ত করে তারাই। তিনি এ-ও উল্লেখ করেন যে তাদের কেউ কেউ ছিল মুসলিম, যারা ফিতনার প্রতি ভালোবাসা থেকে মিথ্যা খবর বলে বেড়াত। তিনি আরও বলেন, ইফকের ঘটনায় যারা জড়িয়েছিল তাদের মধ্যেও কিছু মুসলিম ছিল, যারা 'ফিতনার প্রতি ভালোবাসা থেকে তাতে মেতে উঠেছিল'। এসব বর্ণনা অনুযায়ী অভ্যাসটা কেবল মুনাফিকদের মধ্যে সীমাবদ্ধ ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Cease From What, Exactly?",
          "bn": "বিরত হবে কিসের থেকে?"
        },
        "p": [
          {
            "en": "The verse says 'if they do not cease' and never says from what. As-Sa'di reads the silence as deliberate: the object is left unstated 'so that it takes in' every evil their own selves suggest, whisper and call them to. He lists some of it: hinting insults at Islam and its people, irjaf against the Muslims, weakening their strength, and accosting believing women with evil and indecency. Others supply an object. Al-Baghawi: if the hypocrites do not cease 'from their hypocrisy'. Ibn Kathir: if they do not cease 'from that, and return to the truth'.",
            "bn": "আয়াত বলে 'যদি তারা বিরত না হয়', কিন্তু কিসের থেকে, তা বলে না। সা'দী এই নীরবতাকে উদ্দেশ্যমূলক বলে পড়েন। যে কাজ থেকে বিরত হতে হবে, তার উল্লেখ বাদ রাখা হয়েছে 'যাতে তা সবকিছুকে শামিল করে', যে মন্দের দিকে তাদের নফস তাদের ইঙ্গিত দেয়, কুমন্ত্রণা দেয় আর ডাকে। তার কিছু তিনি গুনিয়েও দেন: ইশারা-ইঙ্গিতে ইসলাম ও মুসলিমদের গালমন্দ, মুসলিমদের নিয়ে ইরজাফ, তাদের শক্তি দুর্বল করা, আর মুমিন নারীদের মন্দ ও অশ্লীল উদ্দেশ্যে উত্যক্ত করা। অন্যরা উহ্য অংশটি পূরণ করে দেন। বাগাভীর মতে, মুনাফিকরা যদি 'তাদের নিফাক থেকে' বিরত না হয়। ইবন কাসীরের মতে, যদি তারা 'এসব থেকে বিরত না হয় আর সত্যের দিকে ফিরে না আসে'।"
          },
          {
            "en": "Al-Qurtubi draws a direct lesson: irjaf is haram, he says, because it involves idha'a, harm, so the verse shows that harming people by irjaf is forbidden. His word for harm shares its root with yu'dhuna, the verb for harming in 33:57 and 33:58. Ibn Kathir's 'and return to the truth' sets the other side beside it. The condition is a warning, and it is also a way back: whoever stops before the threat falls has done exactly what the verse asked of him.",
            "bn": "কুরতুবী এখান থেকে সরাসরি একটি শিক্ষা বের করেন: ইরজাফ হারাম, কারণ তাতে ইযাআ, অর্থাৎ কষ্ট দেওয়া আছে। তাই আয়াতটি দেখায়, ইরজাফ দিয়ে মানুষকে কষ্ট দেওয়া নিষিদ্ধ। কষ্টের জন্য তিনি যে শব্দ ব্যবহার করেন, তার ধাতু আর ৩৩:৫৭ ও ৩৩:৫৮ আয়াতে কষ্ট দেওয়ার ক্রিয়া ইউযূনা-র ধাতু একই। ইবন কাসীরের 'সত্যের দিকে ফিরে আসা' কথাটি এর পাশে অন্য দিকটা তুলে ধরে। শর্তটি একদিকে সতর্কবাণী, অন্যদিকে ফেরার পথও। হুমকি নেমে আসার আগে যে থেমে যায়, আয়াত তার কাছে যা চেয়েছে সে ঠিক তাই করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Promise Bound by Oath",
          "bn": "কসমে বাঁধা প্রতিশ্রুতি"
        },
        "p": [
          {
            "en": "Lanughriyannaka bihim opens with an oath. Al-Qurtubi explains that its lam is the lam of an oath, the oath falling on it, and that the lam on in, 'if', at the head of the verse was added to prepare for it. Ibn 'Abbas, through 'Ali ibn Abi Talha, in at-Tabari and Ibn Kathir: 'We will surely give you power over them'; al-Muyassar says the same. Qatada: 'We will surely urge you against them', and in at-Tabari also, 'We will surely set you against them'.",
            "bn": "লানুগরিয়ান্নাকা বিহিম কথাটি শুরু হয় কসম দিয়ে। কুরতুবী বুঝিয়ে বলেন, এর লাম হলো কসমের লাম, কসমটি এর উপরই পড়েছে। আর আয়াতের শুরুতে 'ইন' (যদি)-এর সঙ্গে যে লাম জুড়েছে, তা এই কসমের জন্য জমি তৈরি করতে। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) বলেন, তাবারী ও ইবন কাসীর দুজনের বর্ণনাতেই: 'আমি অবশ্যই তোমাকে তাদের উপর ক্ষমতা দেব।' মুয়াসসারও একই কথা বলে। কাতাদা বলেন, 'আমি অবশ্যই তোমাকে তাদের বিরুদ্ধে উসকে দেব', আর তাবারীতে তিনি এ-ও বলেন, 'আমি অবশ্যই তোমাকে তাদের বিরুদ্ধে দাঁড় করাব'।"
          },
          {
            "en": "As-Suddi, in Ibn Kathir, reads the verb differently: 'We will surely inform you about them.' On his reading what is promised first is knowledge, so that what they hid would be made known to the Prophet ﷺ. The tafsirs record both senses without settling between them. Either way the speaker is Allah and the addressee is His Messenger. The promise is made to him directly, and it hands the reader no share in it.",
            "bn": "সুদ্দী, ইবন কাসীরের বর্ণনায়, ক্রিয়াটি পড়েন অন্যভাবে: 'আমি অবশ্যই তোমাকে তাদের সম্পর্কে জানিয়ে দেব।' তাঁর পাঠে প্রথম প্রতিশ্রুতি জ্ঞানের, অর্থাৎ তারা যা লুকিয়ে রাখত, তা নবী ﷺ-কে জানিয়ে দেওয়া হবে। তাফসীরগুলো দুটি অর্থই লিখে রেখেছে, কোনোটির পক্ষে রায় দেয়নি। যেভাবেই পড়া হোক, বক্তা আল্লাহ আর সম্বোধিত তাঁর রসূল। প্রতিশ্রুতিটি সরাসরি তাঁকেই দেওয়া। এতে কোনো পাঠকের কোনো ভাগ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Neighbours for a Little While",
          "bn": "অল্প দিনের প্রতিবেশী"
        },
        "p": [
          {
            "en": "Thumma la yujawirunaka fiha: then they will not be your neighbours in it. 'In it', Qatada says in at-Tabari, means in Madinah, and Ibn Kathir and al-Qurtubi say the same. The verb shares its root with jar, neighbour, and al-Qurtubi draws from it that whoever lives with you in Madinah is your jar. The verse speaks of those it warns as neighbours of the Prophet ﷺ, a reminder that the alarm came from inside the city, not from the enemy outside it.",
            "bn": "সুম্মা লা ইউজাবিরূনাকা ফীহা: তারপর তারা সেখানে তোমার প্রতিবেশী হয়ে থাকতে পারবে না। তাবারীর বর্ণনায় কাতাদা বলেন, 'সেখানে' মানে মদীনায়। ইবন কাসীর ও কুরতুবীও তাই বলেন। ক্রিয়াটির ধাতু আর জার (প্রতিবেশী) শব্দের ধাতু একই। কুরতুবী এখান থেকে বের করেন, মদীনায় যে তোমার সঙ্গে বাস করে, সে তোমার জার, তোমার প্রতিবেশী। আয়াতটি যাদের সতর্ক করছে, তাদের নবী ﷺ-এর প্রতিবেশী বলেই উল্লেখ করে। এতে মনে পড়ে, আতঙ্কটা এসেছিল শহরের ভেতর থেকে, বাইরের শত্রুর কাছ থেকে নয়।"
          },
          {
            "en": "Illa qalila, 'except a little', is read two ways, and al-Qurtubi gives both as answers of al-Farra'. The first, which al-Farra' preferred, takes the word as a hal, describing their state: they will not be your neighbours except while few. Al-Qurtubi's text comments, 'and the matter was as He said, for they were only few.' The second reads it as time, a short while, qualifying a word left unstated. At-Tabari takes it as time, 'a little of the span and term', and al-Muyassar as 'a short time'.",
            "bn": "ইল্লা কালীলা, 'অল্প ছাড়া', দুভাবে পড়া হয়, আর কুরতুবী দুটিকেই ফাররার দুই জবাব হিসেবে আনেন। প্রথমটি ফাররার নিজের কাছে বেশি পছন্দের। এতে শব্দটি 'হাল', অর্থাৎ তাদের অবস্থার বর্ণনা: তারা তোমার প্রতিবেশী থাকবে কেবল সংখ্যায় অল্প অবস্থায়। কুরতুবীর লেখায় মন্তব্যও আছে: 'আর ব্যাপারটা তেমনই হয়েছিল যেমন তিনি বলেছেন, কারণ তারা অল্পই ছিল।' দ্বিতীয় জবাবে শব্দটি সময় বোঝায়, অল্প কিছুকাল, আর তা একটি উহ্য শব্দের বিশেষণ। তাবারী একে সময় হিসেবেই নেন, 'মেয়াদ ও সময়ের অল্প কিছু', আর মুয়াসসার বলে 'অল্প সময়'।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Warning Was Heard",
          "bn": "সতর্কবাণী যখন কানে গেল"
        },
        "p": [
          {
            "en": "What came of the warning? Two reports suggest it did its work. Al-Qurtubi records, under 'it is said', that they did stop the irjaf, 'so he was not set against them'. At-Tabari relays from Qatada that the hypocrites had wanted to bring out the hypocrisy in their hearts; Allah threatened them with this verse, 'and when Allah threatened them with this verse, they concealed it and kept it secret.' On both reports the opening condition, if they do not cease, was met by ceasing.",
            "bn": "সতর্কবাণীর ফল কী হলো? দুটি বর্ণনা বলে, তা কাজ করেছিল। কুরতুবী 'বলা হয়' দিয়ে উল্লেখ করেন, তারা ইরজাফ থেকে বিরত হয়েছিল, 'তাই তাঁকে তাদের বিরুদ্ধে লাগানো হয়নি'। তাবারী কাতাদা থেকে আনেন: মুনাফিকরা অন্তরের নিফাক প্রকাশ্যে আনতে চেয়েছিল, আল্লাহ এ আয়াত দিয়ে তাদের হুমকি দিলেন, 'আর আল্লাহ যখন এ আয়াত দিয়ে তাদের হুমকি দিলেন, তারা তা চেপে গেল, গোপন করে রাখল।' দুটি বর্ণনাতেই শুরুর শর্ত, যদি তারা বিরত না হয়, পূরণ হয়েছে বিরত হওয়ার মধ্য দিয়ে।"
          },
          {
            "en": "This verse describes particular people in Madinah in the Prophet's ﷺ lifetime, and the warning in it was Allah's, addressed to His Messenger. It licenses nothing against any living person or community. It gives no reader the right to call a neighbour, a group, a party or a newspaper 'hypocrites' or 'rumour-mongers', and no warrant for any action against anyone. Hypocrisy and a diseased heart are hidden things. The tafsirs describe them, and none of them hands the reader a test to apply to other people.",
            "bn": "এ আয়াত নবী ﷺ-এর জীবদ্দশায় মদীনার নির্দিষ্ট কিছু মানুষের বর্ণনা দেয়, আর এর সতর্কবাণী আল্লাহর, তাঁর রসূলকে উদ্দেশ করে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। কোনো প্রতিবেশী, দল, রাজনৈতিক সংগঠন বা পত্রিকাকে 'মুনাফিক' বা 'গুজব রটনাকারী' বলার অধিকার এ আয়াত কোনো পাঠককে দেয় না, কারও বিরুদ্ধে কোনো পদক্ষেপ নেওয়ার ছাড়পত্রও দেয় না। নিফাক আর অন্তরের রোগ গোপন জিনিস। তাফসীরগুলো এদের বর্ণনা দেয়, কিন্তু অন্যের উপর খাটানোর মতো কোনো মাপকাঠি পাঠকের হাতে তুলে দেয় না।"
          },
          {
            "en": "No tafsir fetched for this verse attaches a sound hadith to it, so none is quoted here. Before passing on news that frightens or shames, ask whether it is true and why you want to share it; al-Qurtubi's statement that irjaf is forbidden applies first to the reader's own tongue. A few verses on, 33:70 asks the believers for words that are straight. And when the word 'cease' reaches you, hear in it the chance to stop while stopping is all that is asked.",
            "bn": "এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর এর সঙ্গে কোনো সহীহ হাদীস জোড়েনি, তাই এখানে কোনো হাদীস উদ্ধৃত হয়নি। ভয় ধরানো বা কাউকে লজ্জায় ফেলা খবর আরেকজনকে দেওয়ার আগে নিজেকে জিজ্ঞেস করুন: এটা কি সত্য, আর আমি কেন এটা ছড়াতে চাই? ইরজাফ হারাম, কুরতুবীর এ কথা সবার আগে খাটে নিজের জিভের উপর। কয়েক আয়াত পরে ৩৩:৭০ মুমিনদের কাছে চায় সোজা, সঠিক কথা। আর 'বিরত হও' ডাকটি যখন আপনার কানে পৌঁছায়, তখন তাতে শুনুন থামার সুযোগ, যতক্ষণ থামাটুকুই কেবল চাওয়া হচ্ছে।"
          }
        ]
      }
    ]
  },
  "33:63": {
    "sections": [
      {
        "h": {
          "en": "The Question Everyone Keeps Asking",
          "bn": "বারবার আসা সেই প্রশ্ন"
        },
        "p": [
          {
            "en": "Al-Ahzab has moved through the Confederates' siege, the Prophet's ﷺ household, the slander the believers suffered, and the hypocrites who spread rumours in Madinah. Now, near the surah's close, it turns to a question people keep bringing: yas'aluka an-nas 'ani s-sa'ah, the people ask you about the Hour. At-Tabari reads the plain sense: they are asking when it will stand, when the world will end and the reckoning begin. It is the oldest human curiosity, and the verse meets it head on, not with data but with redirection.",
            "bn": "সূরা আল-আহযাব একে একে পার হয়ে এসেছে সম্মিলিত বাহিনীর অবরোধ, নবী ﷺ-এর পরিবারের প্রসঙ্গ, মু'মিনদের ওপর চাপানো অপবাদ, আর মদীনায় গুজব ছড়ানো মুনাফিকদের কথা। এবার সূরার শেষের দিকে এসে সে এমন এক প্রশ্নে ফেরে, যা মানুষ বারবার নিয়ে আসে: ইয়াসআলুকান নাসু আনিস সাআহ, লোকে তোমাকে ক্বিয়ামত সম্পর্কে জিজ্ঞেস করে। তাবারী সোজা অর্থটাই ধরেন: তারা জানতে চায়, ক্বিয়ামত কবে কায়েম হবে, কবে দুনিয়া শেষ হয়ে হিসাব শুরু হবে। এটা মানুষের সবচেয়ে পুরোনো কৌতূহল, আর আয়াত সরাসরি এর মুখোমুখি হয়; তবে তথ্য দিয়ে নয়, প্রশ্নের মোড় ঘুরিয়ে দিয়ে।"
          },
          {
            "en": "The question is natural, but the answer the Prophet ﷺ is told to give refuses to satisfy its surface. He is not handed a date to pass on, nor a sign to compute. Instead he is told where the knowledge sits and then made to turn the question back on whoever brought it. The whole verse is three movements: its knowledge is only with Allah, what would make you perceive, and perhaps the Hour is near. Each movement takes something away from the questioner and gives back something harder to hold.",
            "bn": "প্রশ্নটা স্বাভাবিক, কিন্তু নবী ﷺ-কে যে জবাব দিতে বলা হয়, তা প্রশ্নের বাইরের চাহিদা মেটায় না। লোকদের জানিয়ে দেওয়ার মতো কোনো তারিখ তাঁকে দেওয়া হয়নি, হিসাব কষার মতো কোনো আলামতও নয়। বরং তাঁকে জানানো হয়, এ জ্ঞান কোথায় আছে; তারপর প্রশ্নটা যে এনেছে, তার দিকেই ফিরিয়ে দিতে বলা হয়। গোটা আয়াতটি তিন ধাপে চলে: তার জ্ঞান কেবল আল্লাহর কাছে; কিসে তোমাকে জানাবে; আর হয়তো ক্বিয়ামত কাছেই। প্রতিটি ধাপ প্রশ্নকারীর হাত থেকে কিছু একটা নিয়ে নেয়, আর বদলে এমন কিছু দেয়, যা বহন করা আরও কঠিন।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Was Really Asking",
          "bn": "আসলে কারা জিজ্ঞেস করত"
        },
        "p": [
          {
            "en": "Who was asking, and why? The commentators give a range rather than one answer. Al-Qurtubi ties the question to the people just condemned for hurting the Messenger ﷺ: threatened with punishment, they asked about the Hour out of disbelief and scorn, istib'adan wa takdhiban, hinting that it would never come at all. Al-Muyassar reads the same two motives into the asking, saying they raised it reckoning the Hour far-fetched and calling it a lie. The detail matters: the question is not posed in good faith but as a taunt, a way of brushing the warning aside.",
            "bn": "কারা জিজ্ঞেস করত, আর কেন? তাফসীরকারেরা এক জবাব দেন না, কয়েক রকম জবাব দেন। কুরতুবী প্রশ্নটাকে জুড়ে দেন সেই লোকদের সঙ্গে, রাসূল ﷺ-কে কষ্ট দেওয়ার জন্য একটু আগেই যাদের নিন্দা করা হয়েছে। শাস্তির হুমকি শুনে তারা ক্বিয়ামত নিয়ে প্রশ্ন তুলত অবিশ্বাস আর তাচ্ছিল্য থেকে, ইসতিবআদান ওয়া তাকযীবান; ভাবখানা এমন, যেন তা কোনোদিন আসবেই না। মুয়াসসারও এই প্রশ্নে একই দুটি উদ্দেশ্য দেখেন: তারা ক্বিয়ামতকে অসম্ভব মনে করত আর মিথ্যা বলত। খুঁটিনাটিটা গুরুত্বপূর্ণ: প্রশ্নটা সরল মনে করা হয়নি, করা হয়েছে খোঁচা দিতে, সতর্কবাণীটা উড়িয়ে দেওয়ার কৌশল হিসেবে।"
          },
          {
            "en": "As-Sa'di widens it further. Some asked while trying to hurry the Hour on, isti'jalan, as if daring the Lord who had promised it; others asked to deny it outright. Ma'arif al-Qur'an sets the mockery against the surah's warnings: factions who denied any resurrection would ask, when will this Day come? So the askers run from sneering deniers to the merely impatient, and one answer meets them both: each has fixed on the wrong thing, and the verse refuses to feed either appetite.",
            "bn": "সা'দী পরিসরটা আরও বড় করেন। কেউ কেউ জিজ্ঞেস করত ক্বিয়ামতকে তাড়াতাড়ি ডেকে এনে, ইসতিজালান; যেন যে রব এর ওয়াদা দিয়েছেন, তাঁকেই চ্যালেঞ্জ করছে। আবার কেউ জিজ্ঞেস করত একেবারে অস্বীকার করার জন্য। মাআরিফুল কুরআন এই ঠাট্টাকে সূরার সতর্কবাণীর পাশে রেখে দেখায়: যে দলগুলো পুনরুত্থান মানতই না, তারা বলত, এই দিন কবে আসবে? তাহলে প্রশ্নকারীদের মধ্যে ছিল বিদ্রূপকারী অস্বীকারকারী থেকে শুরু করে নিছক অধৈর্য মানুষ পর্যন্ত, আর একটিমাত্র জবাবই দুই দলের কাছে পৌঁছায়: দুই দলই ভুল জিনিস নিয়ে পড়ে আছে, আর আয়াত কারও এই খিদে মেটাতে রাজি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Its Knowledge Is Only with Allah",
          "bn": "জ্ঞান কেবল আল্লাহর কাছে"
        },
        "p": [
          {
            "en": "Qul innama 'ilmuha 'inda-llah: say, its knowledge is only with Allah. The word innama fences the knowledge in, with Allah and nowhere else. At-Tabari puts it flatly: none knows the time of its standing but He. This is the same reply the Prophet ﷺ had already been given in Meccan revelation, Ibn Kathir notes, and the Medinan verse holds the line without moving it an inch. The timing is not a secret waiting to leak; it is knowledge that was never lodged with any creature.",
            "bn": "কুল ইন্নামা ইলমুহা ইনদাল্লাহ: বল, তার জ্ঞান কেবল আল্লাহর কাছে। ইন্নামা শব্দটি এই জ্ঞানের চারপাশে বেড়া দিয়ে দেয়: তা আছে শুধু আল্লাহর কাছে, আর কোথাও নয়। তাবারী সোজাসুজি বলেন: ক্বিয়ামত কবে কায়েম হবে, তিনি ছাড়া কেউ জানে না। ইবন কাসীর মনে করিয়ে দেন, মক্কী ওহিতেই নবী ﷺ-কে এই একই জবাব দেওয়া হয়েছিল; মাদানী এই আয়াত সেই সীমা থেকে এক চুলও সরেনি। সময়টা এমন কোনো গোপন কথা নয়, যা একদিন ফাঁস হয়ে যাবে। এ এমন জ্ঞান, যা কোনো সৃষ্টির কাছে কখনো রাখাই হয়নি।"
          },
          {
            "en": "Al-Qurtubi draws out what this does not mean. Allah's keeping the Hour hidden from His Prophet ﷺ takes nothing from his prophethood, for a prophet is not required to know the unseen except as Allah teaches him. Prophethood is about what God discloses, not about a stockpile of hidden facts the prophet carries. So the honest answer, I do not know, is not a crack in his authority. It is the exact shape of a servant who speaks only what he is given. To admit the limit is itself an act of worship, marking the line between the Creator who knows and the servant who waits.",
            "bn": "কুরতুবী খুলে বলেন, এর মানে কী নয়। আল্লাহ ক্বিয়ামতের সময় নবী ﷺ-এর কাছ থেকে গোপন রেখেছেন, এতে তাঁর নবুয়তের কিছুই কমে না; কারণ আল্লাহ যা শেখান তার বাইরে গায়েব জানা নবীর জন্য জরুরি নয়। নবুয়তের ভিত্তি আল্লাহ যা জানান তার ওপর, নবীর বুকে জমা থাকা গোপন তথ্যের ভাণ্ডারের ওপর নয়। তাই সৎ জবাবটা, 'আমি জানি না', তাঁর কর্তৃত্বে কোনো ফাটল ধরায় না। বরং এটাই সেই বান্দার আসল চেহারা, যে শুধু ততটুকুই বলে, যতটুকু তাকে দেওয়া হয়েছে। নিজের সীমা স্বীকার করাও এক ইবাদত। এতে স্রষ্টা আর বান্দার মাঝের রেখাটা স্পষ্ট হয়: তিনি জানেন, বান্দা অপেক্ষা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Will Make You Perceive?",
          "bn": "কিসে তোমাকে জানাবে"
        },
        "p": [
          {
            "en": "Wa ma yudrika: and what would make you perceive? At-Tabari glosses it as wa ma ash'araka, what would make you aware; al-Baghawi presses harder, asking what thing could possibly teach you the matter of the Hour and when it comes. You do not know it. The rhetoric lifts the question off the asker's lips and sets it back in his hands. The turn is gentle but total: curiosity is not answered, it is converted into self-examination. He came looking for a date; he leaves holding the fact that the very man he asked was told no more than he was.",
            "bn": "ওয়া মা ইউদরীকা: আর কিসে তোমাকে জানাবে? তাবারী এর ব্যাখ্যা দেন ওয়া মা আশআরাকা দিয়ে, অর্থাৎ কিসে তোমাকে টের পাওয়াবে। বাগভী আরও জোর দিয়ে বলেন: কোন জিনিস তোমাকে ক্বিয়ামতের ব্যাপারটা আর তা কবে আসবে, তা শেখাতে পারে? তুমি তা জানো না। প্রশ্নটা প্রশ্নকারীর মুখ থেকে তুলে নিয়ে কুরআন তার নিজের হাতেই ফিরিয়ে দেয়। মোড়টা কোমল, কিন্তু পুরোপুরি: কৌতূহলের জবাব দেওয়া হয় না, কৌতূহলকেই আত্মজিজ্ঞাসায় বদলে দেওয়া হয়। সে এসেছিল তারিখ জানতে; ফিরে যায় এই সত্য নিয়ে যে, যাঁকে সে জিজ্ঞেস করেছিল, তাঁকেও তার চেয়ে বেশি কিছু জানানো হয়নি।"
          },
          {
            "en": "The Prophet ﷺ lived this answer. In the hadith of Jibril, reported by Abu Hurayra in Sahih al-Bukhari, the angel came in human form and asked, when is the Hour? The Prophet ﷺ replied that the answerer knows no more about it than the questioner, and then recited that with Allah is the knowledge of the Hour, 31:34. The messenger who received the Qur'an answered the Hour's date with the same empty hands the verse hands every questioner. What he could give was its signs, not its day.",
            "bn": "নবী ﷺ নিজের জীবনেই এই জবাব দেখিয়ে গেছেন। আবু হুরায়রা (রাঃ) থেকে সহীহ বুখারীতে বর্ণিত জিবরীলের হাদিসে ফেরেশতা মানুষের রূপে এসে জিজ্ঞেস করলেন, ক্বিয়ামত কবে? নবী ﷺ বললেন, যাকে জিজ্ঞেস করা হচ্ছে, সে এ ব্যাপারে জিজ্ঞাসাকারীর চেয়ে বেশি জানে না। তারপর তিনি তিলাওয়াত করলেন: আল্লাহর কাছেই ক্বিয়ামতের জ্ঞান (৩১:৩৪)। যে রাসূলের ওপর কুরআন নাজিল হয়েছে, ক্বিয়ামতের তারিখের প্রশ্নে তিনিও খালি হাতে জবাব দিলেন, ঠিক যেমন আয়াত প্রতিটি প্রশ্নকারীকে খালি হাতে ফেরায়। তিনি দিতে পেরেছিলেন এর আলামত, এর দিনক্ষণ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Perhaps It Is Near",
          "bn": "হয়তো তা নিকটেই"
        },
        "p": [
          {
            "en": "La'alla s-sa'ata takunu qariban: perhaps the Hour is near. Having withheld the date, the verse does not leave the questioner with nothing. It presses a single certainty into his hand, nearness. At-Tabari paraphrases: perhaps its standing is near to you; its time has drawn close, the moment of its coming is at hand. The date stays sealed, but the direction is fixed. Whatever you cannot calculate, you have no warrant to assume is far. Certainty of nearness without certainty of timing is the exact posture the verse wants: sure that it comes, unsure when, and therefore never off guard.",
            "bn": "লাআল্লাস সাআতা তাকূনু কারীবা: হয়তো ক্বিয়ামত কাছেই। তারিখ গোপন রাখলেও আয়াত প্রশ্নকারীকে খালি হাতে ফেরায় না। তার হাতে একটি নিশ্চিত কথা গুঁজে দেয়: ক্বিয়ামত কাছে। তাবারী ব্যাখ্যা করেন: হয়তো তার কায়েম হওয়া তোমার খুব কাছে; তার সময় ঘনিয়ে এসেছে, আসার মুহূর্ত দোরগোড়ায়। তারিখ বন্ধ খামেই থেকে যায়, কিন্তু দিকটা ঠিক হয়ে আছে। যা আপনি হিসাব করতে পারেন না, তাকে দূরে ভেবে নেওয়ার কোনো অধিকার আপনার নেই। কাছে যে, তা নিশ্চিত; কবে, তা অজানা। আয়াত ঠিক এই অবস্থাই চায়: আসবে, এ ব্যাপারে নিশ্চিত; কবে, তা জানা নেই; তাই কখনো অসতর্ক থাকা চলে না।"
          },
          {
            "en": "Ibn Kathir reads qarib alongside the Qur'an's other announcements of nearness: the Hour has drawn near and the moon was split, 54:1; the reckoning for mankind has drawn near while they turn away heedless, 21:1; the command of Allah is coming, so do not seek to hasten it, 16:1. Laid together, these verses make nearness a settled theme, not a passing remark. The end is spoken of as something already leaning over the present, not a far horizon. The pattern is deliberate; the Qur'an returns to the theme of nearness so that no reader can file the Hour away as a distant rumour.",
            "bn": "ইবন কাসীর কারীব শব্দটিকে পড়েন কুরআনের নিকটত্ব ঘোষণার অন্য আয়াতগুলোর পাশে রেখে: ক্বিয়ামত ঘনিয়ে এসেছে আর চাঁদ ফেটে গেছে, ৫৪:১; মানুষের হিসাব ঘনিয়ে এসেছে অথচ তারা উদাসীন হয়ে মুখ ফিরিয়ে আছে, ২১:১; আল্লাহর হুকুম এসে পড়ছে, তাই তা তাড়াতাড়ি চেয়ো না, ১৬:১। পাশাপাশি রাখলে এই আয়াতগুলো নিকটত্বকে একটা থিতু বিষয় বানায়, কেবল চলতি কোনো মন্তব্য নয়। শেষকে এমনভাবে বলা হয় যেন তা এখনই বর্তমানের উপর ঝুঁকে আছে, দূরের কোনো দিগন্ত নয়। ধরনটা ইচ্ছাকৃত; কুরআন নিকটত্বের প্রসঙ্গে বারবার ফিরে আসে, যাতে কোনো পাঠক ক্বিয়ামতকে দূরের গুজব বলে তুলে রাখতে না পারে।"
          },
          {
            "en": "The Messenger ﷺ drew the nearness as a picture. In Sahih al-Bukhari, Sahl reports that he said, I have been sent, and the Hour, like these two, and he held up his index and middle fingers, stretching them out side by side. Al-Qurtubi cites the same hadith to gloss qarib. The gap between the Prophet's ﷺ mission and the end is the gap between two fingers raised together: not touching, yet with nothing of substance set between them.",
            "bn": "রাসূল ﷺ এই নৈকট্য একটি ছবি দিয়ে বুঝিয়েছেন। সহীহ বুখারীতে সাহল (রাঃ) বর্ণনা করেন, তিনি বলেছেন: আমি আর ক্বিয়ামত এই দুটির মতো পাঠানো হয়েছি। বলে তিনি শাহাদাত আঙুল আর মধ্যমা পাশাপাশি মেলে ধরলেন। কুরতুবী কারীব শব্দের ব্যাখ্যায় এই হাদিসটিই আনেন। নবী ﷺ-এর নবুয়ত আর দুনিয়ার শেষের মধ্যে দূরত্ব যেন পাশাপাশি তোলা দুই আঙুলের ফাঁক: একটি আরেকটিকে ছুঁয়ে নেই, তবু মাঝখানে উল্লেখ করার মতো কিছুই নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Qarīban, Not Qarība",
          "bn": "কারীবান, কারীবা নয়"
        },
        "p": [
          {
            "en": "A small grammatical knot sits in the word qariban. The Hour, as-sa'ah, is feminine, so the ear expects qariba; the Qur'an says qariban, as though the subject were masculine. Al-Qurtubi explains that the feminine ending is dropped because as-sa'ah is being treated by its sense as al-yawm, the Day. He sets beside it a parallel: the mercy of Allah is near, qarib, to the doers of good, 7:56, where mercy, rahmah, also takes the masculine form because it is read in the sense of pardon.",
            "bn": "কারীবান শব্দে ছোট্ট একটা ব্যাকরণের গিঁট আছে। সাআহ শব্দটি স্ত্রীবাচক, তাই কান আশা করে কারীবা; কুরআন বলে কারীবান, যেন কর্তাটি পুংবাচক। কুরতুবী ব্যাখ্যা করেন, স্ত্রীবাচক শেষাংশ ফেলে দেওয়া হয়েছে, কারণ সাআহকে এখানে অর্থের দিক থেকে ইয়াওম তথা দিন ধরা হচ্ছে। তিনি পাশে রাখেন একটি নজির: আল্লাহর রহমত সৎকর্মশীলদের কাছে কারীব তথা নিকটবর্তী, ৭:৫৬, যেখানে রহমতও পুংবাচক রূপ নেয়, কারণ তা মাফের অর্থে পড়া হয়।"
          },
          {
            "en": "Al-Qurtubi notes another reading too: some take la'alla in the sense of a wish, as if to say, would that the Hour were near. He leaves both on the table without forcing a choice, which is how a careful reader keeps a genuine ambiguity open. Either way the drift is the same. Whether the verse states the nearness or longs for it, it will not let the Hour be pushed off to a comfortable distance. Holding the two readings side by side is itself a lesson in restraint before the text, refusing to flatten what the language leaves open.",
            "bn": "কুরতুবী আরেকটি ব্যাখ্যাও উল্লেখ করেন: কেউ কেউ লাআল্লা শব্দটিকে আকাঙ্ক্ষার অর্থে নেন, যেন বলা হচ্ছে, আহা, ক্বিয়ামত যদি কাছে হতো! তিনি দুটো ব্যাখ্যাই রেখে দেন, কোনো একটি বেছে নিতে জোর করেন না। সতর্ক পাঠক এভাবেই সত্যিকারের দ্ব্যর্থতাকে খোলা রাখেন। যেভাবেই ধরুন, মূল কথা একই। আয়াত নিকটত্বের খবর দিক বা তার জন্য আকুতি জানাক, ক্বিয়ামতকে নিশ্চিন্ত কোনো দূরত্বে ঠেলে রাখতে দেয় না। দুটি ব্যাখ্যা পাশাপাশি রেখে দেওয়াটাও কুরআনের সামনে সংযমের শিক্ষা: ভাষা যা খোলা রেখেছে, তাকে জোর করে এক অর্থে বেঁধে না ফেলা।"
          }
        ]
      },
      {
        "h": {
          "en": "Readiness at Every Moment",
          "bn": "প্রতি মুহূর্তে প্রস্তুতি"
        },
        "p": [
          {
            "en": "Why hide the date at all? Al-Qurtubi gives the reason in a line: the Hour's time was concealed so that the servant would stay ready for it at every moment. A known date would invite delay, repentance deferred to the final year, worship saved for the end. A hidden date closes that escape. If it could fall today, then today is the only safe time to be prepared, and so is every day after it. The hidden date is thus a mercy, not a withholding; it keeps the heart awake where a fixed deadline would have lulled it to sleep.",
            "bn": "তারিখটা আড়ালে রাখা হলো কেন? কুরতুবী এক কথায় কারণ দেন: ক্বিয়ামতের সময় গোপন রাখা হয়েছে যাতে বান্দা প্রতি মুহূর্তে তার জন্য প্রস্তুত থাকে। জানা তারিখ দেরিকে ডেকে আনত। তওবা ঠেলে দেওয়া হতো শেষ বছরটার জন্য, ইবাদত জমিয়ে রাখা হতো একদম শেষে। গোপন তারিখ সেই পালানোর পথ বন্ধ করে দেয়। যদি তা আজই নেমে আসতে পারে, তবে প্রস্তুত থাকার একমাত্র নিরাপদ সময় আজকেই, আর তার পরের প্রতিটি দিনও। তাই গোপন তারিখ এক রহমত, কিছু আটকে রাখা নয়; নির্ধারিত সময়সীমা যেখানে অন্তরকে ঘুম পাড়িয়ে দিত, সেখানে এটি অন্তরকে জাগিয়ে রাখে।"
          },
          {
            "en": "Ma'arif al-Qur'an reaches the same place from the reader's side: because nobody knows the exact day, everyone should live as though it were very close. It adds a further thought, that set against the Hour's own terrors, the whole of worldly life, even stretched across thousands of years, will later look brief, and so the Hour will seem to have been near all along. Distance in time is not distance in weight. Measured against what follows, the longest life is short. Felt rightly, this shrinks the grip of the world and enlarges the weight of what waits beyond it.",
            "bn": "মাআরিফুল কুরআন পাঠকের দিক থেকে একই জায়গায় পৌঁছায়: যেহেতু সঠিক দিন কেউ জানে না, সবার উচিত এমনভাবে বাঁচা যেন তা একেবারে কাছে। সে আরেকটি কথা যোগ করে। ক্বিয়ামতের নিজের ভয়াবহতার সামনে দাঁড় করালে গোটা দুনিয়ার জীবন, হাজার হাজার বছর ধরে বিস্তৃত হলেও, পরে সংক্ষিপ্ত মনে হবে, আর তাই ক্বিয়ামতকে মনে হবে সারাক্ষণই কাছে ছিল। সময়ের দূরত্ব ওজনের দূরত্ব নয়। যা আসছে তার সঙ্গে মাপলে দীর্ঘতম জীবনও সংক্ষিপ্ত। ঠিকভাবে অনুভব করলে এটি দুনিয়ার দখল ছোট করে দেয় আর তার ওপারে যা অপেক্ষা করছে তার ওজন বড় করে তোলে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Better Question",
          "bn": "আসল প্রশ্নটা অন্য"
        },
        "p": [
          {
            "en": "As-Sa'di turns the whole exchange on its edge. The bare arrival of the Hour, near or far, carries no benefit in itself; nothing hangs on the date as such. What carries weight is the other question entirely: does a servant earn punishment, or earn reward? That, he says, is what the verses go on to answer, describing who deserves the Fire and who deserves the garden. The questioner asked about a time; the Qur'an redirects him to a state. Timing is a fact about the world; readiness is a fact about you, and only the second is within your reach to change.",
            "bn": "সা'দী পুরো আলাপটাকে অন্য দিক থেকে দেখেন। ক্বিয়ামত কাছে আসুক বা দূরে, শুধু তার আসার খবরে নিজে থেকে কোনো লাভ নেই; তারিখের ওপর কিছুই নির্ভর করে না। আসল গুরুত্ব সম্পূর্ণ আরেকটি প্রশ্নের: বান্দা শাস্তির যোগ্য হচ্ছে, নাকি পুরস্কারের? তিনি বলেন, পরের আয়াতগুলো ঠিক এরই জবাব দেয়, কে জাহান্নামের উপযুক্ত আর কে জান্নাতের, তা বলে দিয়ে। প্রশ্নকারী জানতে চেয়েছিল সময়; কুরআন তাকে নিয়ে গেল তার নিজের অবস্থার দিকে। সময়টা দুনিয়ার ব্যাপার; প্রস্তুতি আপনার নিজের ব্যাপার, আর বদলানো আপনার হাতে আছে শুধু দ্বিতীয়টিই।"
          },
          {
            "en": "That is why the verse unsettles rather than informs. It takes away a date the asker was never going to get, and hands back a summons he cannot shelve. The Hour may be near; you will not be told when; therefore live now as the ready live. Read on from here and the surah names the unready, the disbelievers cursed and awaiting the Fire, 33:64, but the verse itself asks only this of its reader: not to date the end, but to meet it prepared. Nothing here invites fear for its own sake; the aim is a life arranged now around a meeting that is certain to come.",
            "bn": "এ কারণেই আয়াতটি তথ্য দেয় না, নাড়া দেয়। প্রশ্নকারী যে তারিখ কোনোদিন পেতই না, তা সরিয়ে নেয়, আর বদলে দেয় এমন এক ডাক, যা ফেলে রাখা যায় না। ক্বিয়ামত হয়তো কাছে; কবে, তা জানানো হবে না; তাই এখনই প্রস্তুত মানুষের মতো জীবন কাটান। আরও পড়লে দেখবেন, সূরা অপ্রস্তুতদের কথা বলে: কাফিররা অভিশপ্ত, তাদের জন্য অপেক্ষা করছে জাহান্নাম (৩৩:৬৪)। কিন্তু এই আয়াত পাঠকের কাছে শুধু এটুকুই চায়: শেষের তারিখ বের করা নয়, প্রস্তুত হয়ে তার মুখোমুখি হওয়া। এখানে ভয় দেখানোর জন্য ভয় দেখানো হয়নি; লক্ষ্য হলো, যে সাক্ষাৎ নিশ্চিত আসবে, তাকে সামনে রেখে এখনই জীবন গুছিয়ে নেওয়া।"
          }
        ]
      }
    ]
  },
  "33:66": {
    "sections": [
      {
        "h": {
          "en": "No Protector on That Day",
          "bn": "সেদিন কোনো অভিভাবক নেই"
        },
        "p": [
          {
            "en": "Near the close of al-Ahzab, after the question about the Hour, two short verses state a verdict. Allah has cursed the disbelievers and prepared for them a Blaze, 33:64; they will abide in it forever and find neither protector nor helper, 33:65. Then comes this verse of eleven Arabic words, opening on yawma, the Day: the Day their faces are turned about in the Fire, they will say, would that we had obeyed Allah and obeyed the Messenger. The verdict has been given; now the verse lets us hear the people inside it.",
            "bn": "সূরা আহযাবের শেষের দিকে, কিয়ামতের সময় নিয়ে প্রশ্নের পর, ছোট দুটি আয়াতে রায় ঘোষণা হয়। আল্লাহ কাফিরদের লানত করেছেন এবং তাদের জন্য জ্বলন্ত আগুন তৈরি রেখেছেন, ৩৩:৬৪। সেখানে তারা চিরকাল থাকবে, না পাবে কোনো অভিভাবক, না কোনো সাহায্যকারী, ৩৩:৬৫। এরপর আসে আরবি ১১ শব্দের এই আয়াত, শুরু ইয়াওমা দিয়ে, অর্থাৎ সেদিন: যেদিন আগুনে তাদের মুখ উল্টে-পাল্টে দেওয়া হবে, তারা বলবে, হায়, আমরা যদি আল্লাহর আনুগত্য করতাম, রসূলের আনুগত্য করতাম! রায় শোনানো শেষ। এবার আয়াতটি সেই রায়ের ভেতরে থাকা মানুষগুলোর কণ্ঠ আমাদের শোনায়।"
          },
          {
            "en": "At-Tabari ties the opening word to the verse before it: these disbelievers find no protector and no helper on the Day their faces are turned in the Fire. Read that way, the turning of the faces is the moment when the absence of any helper is felt. Al-Qurtubi allows a second construction, in which the Day belongs to the verb that follows: they say, on the Day their faces are turned, would that we had obeyed. The Muyassar reads 33:64 to 33:66 together: no ally to defend them, no helper to bring them out of the Fire.",
            "bn": "তাবারী প্রথম শব্দটিকে আগের আয়াতের সঙ্গে জুড়ে পড়েন। তাঁর ব্যাখ্যায় অর্থ দাঁড়ায়: যেদিন আগুনে এই কাফিরদের মুখ উল্টানো হবে, সেদিন তারা কোনো অভিভাবক বা সাহায্যকারী পাবে না। এভাবে পড়লে মুখ উল্টানোর মুহূর্তটাই সেই সময়, যখন সাহায্যকারী না থাকার কষ্ট টের পাওয়া যায়। কুরতুবী আরেকটি গঠনও সম্ভব বলে মনে করেন। তাতে 'সেদিন' শব্দটি পরের ক্রিয়ার সঙ্গে যুক্ত: যেদিন তাদের মুখ উল্টানো হবে, সেদিন তারা বলবে, হায়, যদি আনুগত্য করতাম! মুয়াসসার ৩৩:৬৪ থেকে ৩৩:৬৬ পর্যন্ত একসঙ্গে পড়ে। সেখানে তাদের রক্ষা করার মতো কোনো বন্ধু নেই, আগুন থেকে বের করে আনার মতো কোনো সাহায্যকারীও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Turned From Back to Belly",
          "bn": "পিঠ থেকে পেটের দিকে"
        },
        "p": [
          {
            "en": "Tuqallabu comes from the root q-l-b, to turn a thing over, and its form here suggests turning again and again. Ibn Kathir explains it bodily: they are dragged into the Fire on their faces, and their faces are twisted about in Jahannam, and it is while they are in that state that they speak. Al-Baghawi gives the shortest gloss of all, two words, zahran li-batn, back to belly, when they are dragged across it. In both pictures the face, the part of a person that carried their dignity among people, is the part that is turned.",
            "bn": "তুকাল্লাবু শব্দটি এসেছে ক-ল-ব ধাতু থেকে, যার অর্থ কোনো কিছু উল্টে দেওয়া। এখানকার রূপটি বারবার উল্টানোর ইঙ্গিত দেয়। ইবন কাসীর এর ব্যাখ্যা দেন শরীরের দিক থেকে: তাদের মুখের উপর ভর দিয়ে আগুনে টেনে নেওয়া হবে, জাহান্নামে তাদের মুখ মুচড়ে দেওয়া হবে, আর ঠিক সেই অবস্থাতেই তারা কথাগুলো বলবে। বাগাভীর ব্যাখ্যা সবচেয়ে ছোট, মাত্র দুটি শব্দ: যাহরান লি-বাতন, পিঠ থেকে পেটের দিকে, যখন তাদের আগুনের উপর দিয়ে টানা হবে। দুই ছবিতেই উল্টানো হচ্ছে মুখ, মানুষের সেই অঙ্গ, যা দিয়ে লোকসমাজে তার মান-সম্মান চেনা যেত।"
          },
          {
            "en": "Others read the turning as a sequence. At-Tabari says the faces are turned in the Fire hal ba'da hal, state after state, so the torment is not a single blow but a succession. Al-Qurtubi gives it colour: this turning is the change of their complexions under the scorching blast of the Fire, so that the faces now blacken and now turn green. As-Sa'di describes what the turning brings: they taste the Fire's heat, its grip on them grows harder, and they grieve over what they sent ahead of them.",
            "bn": "কেউ কেউ এই উল্টানোকে দেখেন একের পর এক অবস্থা হিসেবে। তাবারী বলেন, আগুনে তাদের মুখ উল্টানো হবে হালান বা'দা হাল, এক অবস্থার পর আরেক অবস্থায়। শাস্তিটা তাই একবারের আঘাত নয়, বরং চলতেই থাকে। কুরতুবী এতে রঙের কথা আনেন। তাঁর মতে এই উল্টানো হলো আগুনের ঝলসানো তাপে তাদের চেহারার রং বদলে যাওয়া: কখনো কালো হয়ে যায়, কখনো সবুজ। সা'দী জানান এর ফলে কী ঘটে। তারা আগুনের তাপের স্বাদ নেয়, আগুনের কষ্ট তাদের উপর আরও কঠিন হয়ে ওঠে, আর যা আমল আগে পাঠিয়েছিল তার জন্য তারা আফসোস করতে থাকে।"
          },
          {
            "en": "These glosses do not cancel one another. A face can be dragged over and over, pass through state after state, and change its colour in the same Fire, and each commentator has fixed on one side of the picture. What they share is the verse's own point. The words that follow are not spoken at leisure, after reflection, in some quiet place. They are spoken from inside the turning, by people who can no longer hold their faces still, let alone change where they stand.",
            "bn": "এসব ব্যাখ্যা একটা আরেকটাকে বাতিল করে না। একই আগুনে একটা মুখকে বারবার টেনে উল্টানো যায়, তা এক অবস্থা থেকে আরেক অবস্থায় যেতে পারে, তার রংও বদলাতে পারে। প্রত্যেক মুফাসসির ছবিটার একেকটা দিক ধরেছেন। তবে সবার কথা আয়াতের মূল কথাতেই মেলে। পরের কথাগুলো কেউ শান্ত কোনো জায়গায় বসে, ভেবেচিন্তে, অবসরে বলছে না। বলছে ওই উল্টানোর ভেতর থেকে। যারা বলছে, তারা নিজেদের মুখটুকুও আর স্থির রাখতে পারছে না, নিজের অবস্থান বদলানো তো দূরের কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Does the Turning",
          "bn": "মুখ উল্টায় কে"
        },
        "p": [
          {
            "en": "The verb is passive, and al-Qurtubi records that this is how the generality of reciters read it: tuqallabu, with a damma on the ta' and a fatha on the lam, their faces are turned, with no turner named. He then reports two other readings. 'Isa al-Hamdani and Ibn Ishaq read nuqallibu, with a nun and a kasra on the lam, and wujuhahum in the accusative: We turn their faces. 'Isa is also reported to have read tuqallibu with a kasra, which al-Qurtubi explains as the Blaze turning their faces.",
            "bn": "ক্রিয়াটি কর্মবাচ্যে, আর কুরতুবী জানান সাধারণ কারীরা এভাবেই পড়েছেন: তুকাল্লাবু, তা-তে পেশ আর লাম-এ যবর দিয়ে। অর্থ, তাদের মুখ উল্টানো হবে। কে উল্টাবে, তা বলা নেই। এরপর তিনি আরও দুটি কিরাআত উল্লেখ করেন। ঈসা আল-হামদানী ও ইবন ইসহাক পড়েছেন নুকাল্লিবু, নূন দিয়ে আর লাম-এ যের দিয়ে, সঙ্গে উজূহাহুম যবরযুক্ত কর্ম হিসেবে। অর্থ, আমি তাদের মুখ উল্টে দেব। ঈসা থেকে আরেকটি পাঠও বর্ণিত আছে, তুকাল্লিবু, লাম-এ যের দিয়ে। কুরতুবী এর ব্যাখ্যা দেন এভাবে: জ্বলন্ত আগুন তাদের মুখ উল্টে দেয়।"
          },
          {
            "en": "Each reading brings forward a different part of the same truth. The common passive leaves the agent unspoken, which puts all the weight on what happens to the faces. The reading with the nun names the One who decrees it. The reading that makes the Blaze the subject reaches back to sa'ir, the word for the Fire in 33:64, so that the very Fire prepared for them does the work. Al-Qurtubi lists these without debating them, and the meaning of the verse is the same under each of them.",
            "bn": "প্রতিটি পাঠ একই সত্যের আলাদা একটা দিক সামনে আনে। প্রচলিত কর্মবাচ্য পাঠে কর্তার নাম নেই, তাই পুরো ভার পড়ে মুখগুলোর উপর কী ঘটছে সেই কথায়। নূনওয়ালা পাঠে সামনে আসেন সেই সত্তা, যিনি এর ফয়সালা করেন। আর যে পাঠে জ্বলন্ত আগুনই কর্তা, তা ফিরে যায় ৩৩:৬৪ আয়াতের সাঈর শব্দে, আগুনের সেই নামে। যে আগুন তাদের জন্য তৈরি রাখা হয়েছিল, সেটিই কাজটা করে। কুরতুবী এগুলো নিয়ে তর্কে যান না, শুধু উল্লেখ করেন। তিন পাঠেই আয়াতের অর্থ একই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "If Only We Had Listened",
          "bn": "হায়, যদি মানতাম"
        },
        "p": [
          {
            "en": "Ya laytana: would that we. It is the language of a wish, and the content of the wish is a single word said twice, ata'na, we obeyed. Ibn Kathir paraphrases it as a longing to have been, in the life of this world, among those who obeyed Allah and obeyed the Messenger. Al-Baghawi adds only the two words that matter most, fi d-dunya, in the world. The obedience they wish for belongs to a place they have already left; nothing they could do in the Fire would count as the obedience they mean.",
            "bn": "ইয়া লাইতানা: হায়, আমরা যদি! এ হলো আকাঙ্ক্ষার ভাষা, আর আকাঙ্ক্ষার বিষয় একটিমাত্র শব্দ, দুবার বলা: আতা'না, আমরা আনুগত্য করতাম। ইবন কাসীর এর অর্থ করেন এভাবে: তারা কামনা করবে, দুনিয়ার জীবনে যদি তারা আল্লাহ ও রসূলের আনুগত্যকারীদের দলে থাকত! বাগাভী যোগ করেন কেবল দুটি শব্দ, যা সবচেয়ে জরুরি: ফিদ-দুনইয়া, দুনিয়াতে। যে আনুগত্যের জন্য তারা আফসোস করছে, তার জায়গা ছিল এমন এক ঘরে, যা তারা ছেড়ে এসেছে। আগুনের ভেতরে তারা যা-ই করুক, তা আর সেই আনুগত্য হবে না।"
          },
          {
            "en": "At-Tabari spells out what obeying the Messenger would have meant: obeying him in what he brought them from Allah of His command and His prohibition. In this gloss the Messenger is not a second authority set beside Allah; obeying him means obeying what he conveyed. Then at-Tabari finishes their sentence for them, and then we would have been with the people of Paradise, in Paradise, and breaks off with an exclamation of his own: what regret and remorse that is, how great and how heavy it is.",
            "bn": "রসূলের আনুগত্য বলতে কী বোঝায়, তাবারী তা খুলে বলেন: আল্লাহর পক্ষ থেকে তিনি যে আদেশ ও নিষেধ নিয়ে এসেছিলেন, তাতে তাঁর কথা মানা। এ ব্যাখ্যায় রসূল আল্লাহর পাশে দাঁড়ানো দ্বিতীয় কোনো কর্তৃত্ব নন। তাঁর আনুগত্য মানে তিনি যা পৌঁছে দিয়েছেন তার আনুগত্য। এরপর তাবারী তাদের অসমাপ্ত কথাটা শেষ করে দেন: তাহলে আমরা জান্নাতবাসীদের সঙ্গে জান্নাতে থাকতাম। তারপর নিজেই বলে ওঠেন: কী আফসোস আর অনুশোচনা! কত বড়, কত ভারী!"
          },
          {
            "en": "The other commentators complete the wish in their own words. Al-Qurtubi reads it as meaning, had we not disbelieved, we would have been saved from this punishment as the believers were saved; and he places the wish at the moment their skins are replaced with other skins, the image of 4:56. The Muyassar says they speak nadimin mutahayyirin, remorseful and bewildered. As-Sa'di gives the wish two halves: we would have been safe from this punishment and, like the obedient, would have earned an abundant reward.",
            "bn": "অন্য মুফাসসিররাও নিজের ভাষায় আকাঙ্ক্ষাটা পূর্ণ করেন। কুরতুবীর ব্যাখ্যায় এর অর্থ: আমরা যদি কুফরি না করতাম, তবে মুমিনরা যেমন বেঁচে গেছে, আমরাও এই আযাব থেকে বেঁচে যেতাম। তিনি এই আকাঙ্ক্ষার সময়টাও বলেন: যখন তাদের চামড়া বদলে নতুন চামড়া দেওয়া হবে, ৪:৫৬ আয়াতের সেই ছবি। মুয়াসসার বলে, তারা কথাটা বলবে অনুতপ্ত আর দিশেহারা হয়ে। সা'দী আকাঙ্ক্ষাটির দুটি দিক দেখান: আমরা এই আযাব থেকে রক্ষা পেতাম, আর আনুগত্যকারীদের মতো বিপুল সওয়াবের হকদার হতাম।"
          }
        ]
      },
      {
        "h": {
          "en": "A Wish Past Its Time",
          "bn": "সময় পেরোনো আকাঙ্ক্ষা"
        },
        "p": [
          {
            "en": "As-Sa'di closes his comment with the sentence that gives the verse its edge: but it is a wish whose time has passed, so it brings them nothing but sorrow and remorse, worry, grief and pain. The wish is not false. Everything in it is true: Allah should have been obeyed, the Messenger should have been obeyed, and obedience would have saved them. What it lacks is a moment in which it can still be acted on. A true sentence spoken too late becomes one more part of the punishment.",
            "bn": "সা'দী তাঁর ব্যাখ্যা শেষ করেন এমন এক বাক্যে, যা আয়াতটিকে ধারালো করে তোলে: কিন্তু এ এমন এক আকাঙ্ক্ষা, যার সময় পেরিয়ে গেছে। তাই তা তাদের কিছুই দেয় না, দেয় শুধু আফসোস, অনুশোচনা, দুশ্চিন্তা, দুঃখ আর যন্ত্রণা। আকাঙ্ক্ষাটা মিথ্যা নয়। এর প্রতিটি কথা সত্যি: আল্লাহর আনুগত্য করা উচিত ছিল, রসূলের আনুগত্য করা উচিত ছিল, আর সেই আনুগত্যই তাদের বাঁচাত। ঘাটতি শুধু একটা জায়গায়। এমন কোনো মুহূর্ত আর বাকি নেই, যখন এ অনুযায়ী কাজ করা যায়। দেরিতে বলা সত্য কথাও তখন শাস্তিরই আরেকটা অংশ হয়ে যায়।"
          },
          {
            "en": "Ibn Kathir shows that this is not the first time the Qur'an records the wish. On the plains of judgement, before the Fire, the wrongdoer bites his hands and says, would that I had taken a path with the Messenger; woe to me, would that I had not taken so-and-so as a close friend; he led me astray from the reminder after it had come to me, 25:27 to 25:29. And in 15:2: how much those who disbelieved will wish that they had been Muslims. Here, he says, the same wish is spoken again, now from inside the Fire.",
            "bn": "ইবন কাসীর দেখান, কুরআনে এই আকাঙ্ক্ষার কথা এই প্রথম নয়। আগুনে ঢোকার আগে, বিচারের ময়দানে, জালিম নিজের হাত কামড়াবে আর বলবে: হায়, আমি যদি রসূলের সঙ্গে পথ ধরতাম! হায় আমার দুর্ভাগ্য, অমুককে যদি বন্ধু না বানাতাম! উপদেশ আমার কাছে আসার পরও সে আমাকে তা থেকে বিপথে নিয়ে গেছে। এ কথা আছে ২৫:২৭ থেকে ২৫:২৯ আয়াতে। আর ১৫:২ আয়াতে আছে: কাফিররা বারবার কামনা করবে, হায়, যদি তারা মুসলিম হতো! ইবন কাসীর বলেন, এখানে সেই একই আকাঙ্ক্ষা আবার উচ্চারিত হচ্ছে, এবার আগুনের ভেতর থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Alif That Draws Out",
          "bn": "টেনে লম্বা করা আলিফ"
        },
        "p": [
          {
            "en": "The verse ends on ar-rasula, with an extra alif after the final vowel, where ordinary grammar would stop at ar-rasul. Al-Qurtubi notes that this alif falls at the verse-endings and is a place to pause, not to run on into the next verse, and that as-sabila in 33:67 is the same. He refers back to the start of the surah, and there, on az-zununa in 33:10, he sets out the whole question: the alif is written in the copy of 'Uthman and in all the copies in every land, and the reciters differed over pronouncing it.",
            "bn": "আয়াতটি শেষ হয়েছে আর-রসূলা শব্দে। শেষ স্বরের পর এখানে বাড়তি একটা আলিফ আছে, যেখানে সাধারণ ব্যাকরণে আর-রসূল বলেই থামার কথা। কুরতুবী বলেন, এই আলিফ আসে আয়াতের শেষে। এখানে থামতে হয়, পরের আয়াতের সঙ্গে মিলিয়ে পড়তে হয় না। ৩৩:৬৭ আয়াতের আস-সাবীলা শব্দও একই রকম। তিনি পাঠককে সূরার শুরুর দিকে ফিরিয়ে দেন। সেখানে ৩৩:১০ আয়াতের আয-যুনূনা শব্দে তিনি পুরো বিষয়টি খুলে বলেছেন। উসমান (রাঃ)-এর মুসহাফে এবং সব দেশের সব মুসহাফে এই আলিফ লেখা আছে, তবে উচ্চারণ নিয়ে কারীদের মধ্যে মতভেদ হয়েছে।"
          },
          {
            "en": "Nafi' and Ibn 'Amir kept the alif both when pausing and when joining, holding to the written copy; Hamza and Ya'qub, among others, dropped it in both; a third group kept it only in pause. Al-Qurtubi also cites the Arabs' practice of lengthening the rhymes of their poetry. Whatever the recitation, the sound lingers on the Messenger at the very end of their sentence. It is the last word they say, and the verb before it is repeated: ata'na-llaha wa ata'na-r-rasula, we obeyed Allah and we obeyed the Messenger.",
            "bn": "নাফি' ও ইবন আমির থামার সময় এবং মিলিয়ে পড়ার সময়, দুই অবস্থাতেই আলিফটি উচ্চারণ করেছেন, লিখিত মুসহাফকে ধরে রেখে। হামযা ও ইয়াকূবসহ কয়েকজন দুই অবস্থাতেই তা বাদ দিয়েছেন। আরেক দল শুধু থামার সময় তা রেখেছেন। কুরতুবী আরবদের কবিতার রীতির কথাও আনেন, যেখানে ছন্দের শেষ ধ্বনি টেনে লম্বা করা হয়। পাঠ যেভাবেই হোক, তাদের বাক্যের একেবারে শেষে ধ্বনিটা রসূলের নামের উপর থমকে থাকে। এটাই তাদের শেষ শব্দ। আর তার আগের ক্রিয়াটি দুবার এসেছে: আতা'নাল্লাহা ওয়া আতা'নার রসূলা, আমরা আল্লাহর আনুগত্য করতাম, আর রসূলের আনুগত্য করতাম।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Verb, Other Masters",
          "bn": "একই ক্রিয়া, ভিন্ন মনিব"
        },
        "p": [
          {
            "en": "The next verse continues their speech, and it uses the same verb: and they will say, our Lord, we obeyed our masters and our great ones, and they led us astray from the way; our Lord, give them double the punishment and curse them with a great curse, 33:67 and 33:68. They were not people who obeyed no one. They obeyed, and the verse names whom. Ibn Kathir reports from Tawus that the masters are their nobles and the great ones their scholars, and he glosses the double punishment as one for their disbelief and one for misleading others.",
            "bn": "পরের আয়াতে তাদের কথা চলতে থাকে, আর সেখানেও একই ক্রিয়া: তারা বলবে, হে আমাদের রব, আমরা আমাদের নেতা ও বড়দের আনুগত্য করেছিলাম, তারাই আমাদের পথ থেকে বিপথে নিয়েছে। হে আমাদের রব, তাদের দ্বিগুণ শাস্তি দিন, আর তাদের উপর বড় লানত করুন। কথাগুলো আছে ৩৩:৬৭ ও ৩৩:৬৮ আয়াতে। এরা এমন লোক নয়, যারা কারও কথাই মানেনি। মেনেছিল ঠিকই, আর আয়াত বলে দেয় কাদের। ইবন কাসীর তাউস থেকে বর্ণনা করেন, নেতা মানে তাদের অভিজাত লোকেরা, আর বড়রা মানে তাদের আলিমরা। দ্বিগুণ শাস্তির ব্যাখ্যা তিনি দেন এভাবে: একটা তাদের নিজেদের কুফরির জন্য, আরেকটা অন্যদের বিপথে নেওয়ার জন্য।"
          },
          {
            "en": "These verses describe the people of the Fire as the text describes them. They license nothing against any living person or community, and they name no present-day leader, scholar or group; no reader is given the right to place anyone in these ranks. The warning points inward. Whoever follows answers for whom they followed, and blaming the great ones does not lift the punishment from them. Whoever is followed, as a parent, a teacher or an elder, answers as well for the direction in which they led.",
            "bn": "এ আয়াতগুলো জাহান্নামবাসীদের সেভাবেই বর্ণনা করে, যেভাবে কুরআনের ভাষ্যে তারা এসেছে। এগুলো কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি দেয় না। আজকের কোনো নেতা, আলিম বা দলের নামও এখানে নেই। কাউকে এই কাতারে বসানোর অধিকার কোনো পাঠককে দেওয়া হয়নি। সতর্কবাণীটা বরং নিজের দিকে ফেরে। যে অনুসরণ করে, কাকে অনুসরণ করল তার জবাব তাকে দিতে হবে। বড়দের ঘাড়ে দোষ চাপিয়ে নিজের শাস্তি থেকে বাঁচা যায় না। আর যাকে অনুসরণ করা হয়, বাবা-মা, শিক্ষক বা মুরব্বি, কোন দিকে নিয়ে গেল তার জবাব তাকেও দিতে হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "While Obeying Still Counts",
          "bn": "আনুগত্যের দাম থাকতে থাকতে"
        },
        "p": [
          {
            "en": "None of the commentaries consulted here attaches a hadith to this verse. A general narration, not tied to the verse, says plainly what the verse leaves implied. In Sahih al-Bukhari, Abu Hurayra reports that the Messenger of Allah ﷺ said: all my followers will enter Paradise except those who refuse. They said, O Messenger of Allah, and who will refuse? He said: whoever obeys me will enter Paradise, and whoever disobeys me has refused. Obedience here is not something the believer can postpone and recover later.",
            "bn": "এখানে দেখা কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি। তবে একটি সাধারণ বর্ণনা আছে, যা এ আয়াতের সঙ্গে সরাসরি যুক্ত নয়, অথচ আয়াত যা ইঙ্গিতে রেখেছে তা পরিষ্কার বলে দেয়। সহীহ বুখারীতে আবু হুরায়রা (রাঃ) বর্ণনা করেন, আল্লাহর রসূল ﷺ বলেছেন: আমার উম্মতের সবাই জান্নাতে যাবে, শুধু যে অস্বীকার করে সে ছাড়া। সাহাবীরা জিজ্ঞেস করলেন, হে আল্লাহর রসূল, কে অস্বীকার করবে? তিনি বললেন: যে আমার আনুগত্য করে সে জান্নাতে যাবে, আর যে আমার অবাধ্য হয় সে-ই অস্বীকার করল। এখানে আনুগত্য এমন জিনিস নয়, যা মুমিন পিছিয়ে রেখে পরে উসুল করে নিতে পারে।"
          },
          {
            "en": "The surah itself soon answers the wish from the other side: whoever obeys Allah and His Messenger has attained a great success, 33:71. The pair the people of the Fire name too late is the pair the believers are offered now. The verse is told to us while the wish can still be made into a deed. The practical question is small and exact: which command of Allah, or which teaching of His Messenger ﷺ, do I already know and keep deferring? Today it can still be obeyed; on that Day it can only be wished for.",
            "bn": "সূরা নিজেই একটু পরে অপর দিক থেকে এই আকাঙ্ক্ষার জবাব দেয়: যে আল্লাহ ও তাঁর রসূলের আনুগত্য করে, সে মহাসাফল্য লাভ করেছে, ৩৩:৭১। জাহান্নামবাসীরা যে দুজনের নাম নেয় অনেক দেরিতে, মুমিনদের সামনে সেই দুজনের আনুগত্যই আজ খোলা আছে। আয়াতটি আমাদের শোনানো হচ্ছে এমন সময়ে, যখন আকাঙ্ক্ষাকে এখনো আমলে বদলানো যায়। বাস্তব প্রশ্নটা ছোট, কিন্তু নির্দিষ্ট: আল্লাহর কোন হুকুম, বা তাঁর রসূল ﷺ-এর কোন শিক্ষা আমি জানি, অথচ বারবার পিছিয়ে দিচ্ছি? আজ তা মানা যায়। সেদিন তার জন্য শুধু আফসোসই করা যাবে।"
          }
        ]
      }
    ]
  },
  "33:68": {
    "sections": [
      {
        "h": {
          "en": "Asking, Too Late, Against Others",
          "bn": "দেরিতে চাওয়া, অন্যের বিরুদ্ধে"
        },
        "p": [
          {
            "en": "Rabbana atihim di'fayni mina l-'adhabi wa-l'anhum la'nan kabira: our Lord, give them double of the punishment, and curse them with a great curse. The verse has eight Arabic words, and all of them are still inside the speech that began in 33:66. There the people of the Fire wished they had obeyed Allah and the Messenger. In 33:67 they named the masters and the great ones they had obeyed instead. Here they stop explaining and ask for something.",
            "bn": "রব্বানা আতিহিম দি'ফাইনি মিনাল আযাবি ওয়ালআনহুম লা'নান কাবীরা: হে আমাদের রব, তাদেরকে দ্বিগুণ শাস্তি দিন আর তাদেরকে মহা অভিশাপ দিন। আরবিতে আয়াতটি আট শব্দের। ৩৩:৬৬ আয়াতে যে কথা শুরু হয়েছিল, এই আটটি শব্দও সেই কথারই অংশ। সেখানে আগুনের বাসিন্দারা আফসোস করেছিল, যদি আল্লাহ ও রাসূলকে মানতাম! ৩৩:৬৭ আয়াতে তারা জানাল, এর বদলে কোন নেতা আর বড়দের মেনেছিল। এবার আর ব্যাখ্যা নয়, এবার তারা কিছু চাইছে।"
          },
          {
            "en": "What they ask for is worth noticing. Rabbana, our Lord, opens their words in 33:67 and opens them again here, so twice in two verses they call on the Lord they had not obeyed. Yet their speech, across three verses, holds a wish, an accusation and a request, and no plea for their own forgiveness. That is an observation on the passage, not a commentator's remark. As-Sa'di does describe their mood: once they knew that they and their great ones alike deserved punishment, they wanted to get satisfaction from those who had misled them.",
            "bn": "কী চাইছে, সেটা খেয়াল করার মতো। ৩৩:৬৭ আয়াতে তাদের কথা শুরু হয়েছিল রব্বানা বলে, এখানেও তাই। যে রবকে তারা মানেনি, পরপর দুই আয়াতে দুবার তাঁকেই ডাকছে। অথচ তিনটি আয়াতজুড়ে তাদের কথায় আছে এক আফসোস, এক অভিযোগ আর এক আবদার; নিজেদের জন্য মাফ চাওয়া কোথাও নেই। এটুকু আয়াতগুলো পড়ে আমাদের লক্ষ করা, কোনো তাফসীরকারের মন্তব্য নয়। তাদের মনের অবস্থাটা অবশ্য সা'দী বলেছেন: যখন তারা বুঝল যে তারা আর তাদের বড়রা সবাই শাস্তির যোগ্য, তখন যারা পথ ভুলিয়েছে তাদের উপর মনের ঝাল মেটাতে চাইল।"
          }
        ]
      },
      {
        "h": {
          "en": "Double, but Double of What?",
          "bn": "দ্বিগুণ, তবে কিসের দ্বিগুণ?"
        },
        "p": [
          {
            "en": "The request turns on one word, di'fayn, and the commentators measure it differently. At-Tabari measures it from where the speakers stand: punish them with twice the punishment with which You punish us. Al-Muyassar, reading 33:67 and 33:68 together, says nearly the same, twice our punishment. On this reading the followers' own pain is the unit. They know what one share feels like, and they ask for two such shares to be laid on the people they used to follow.",
            "bn": "পুরো আবদার দাঁড়িয়ে আছে দি'ফাইন শব্দটির উপর, আর তাফসীরকারেরা এর মাপ নেন একেক জায়গা থেকে। তাবারী মাপেন বক্তাদের নিজেদের অবস্থা দিয়ে: আমাদের যে শাস্তি দিচ্ছেন, তাদের দিন তার দুই গুণ। মুয়াসসার ৩৩:৬৭ ও ৩৩:৬৮ একসঙ্গে পড়ে প্রায় একই কথা বলে, আমাদের শাস্তির দ্বিগুণ। এভাবে পড়লে অনুসারীদের নিজের যন্ত্রণাই মাপকাঠি। এক ভাগ কেমন লাগে তা তারা জানে। যাদের পেছনে চলত, তাদের উপর তারা চাইছে এমন দুই ভাগ।"
          },
          {
            "en": "Al-Baghawi measures against everyone else: double the punishment of others. Al-Qurtubi reports two further answers, and these count kinds rather than amounts. Qatada said the two are the punishment of this world and the punishment of the Hereafter. Another view, which he gives without a name, is that they are the punishment for disbelief and the punishment for leading astray. He unfolds it this way: punish them with twice what You punish us with, for they went astray themselves and they led others astray.",
            "bn": "বাগাভী মাপেন বাকিদের সঙ্গে তুলনা করে: অন্যদের শাস্তির দ্বিগুণ। কুরতুবী আরও দুটি উত্তর এনেছেন, আর সেখানে পরিমাণ নয়, গোনা হচ্ছে শাস্তির ধরন। কাতাদা বলেছেন, দুটি মানে দুনিয়ার শাস্তি আর আখিরাতের শাস্তি। আরেকটি মত কুরতুবী কারও নাম না নিয়ে উল্লেখ করেন: একটি কুফরির শাস্তি, অন্যটি পথভ্রষ্ট করার শাস্তি। কথাটা তিনি খুলে বলেন এভাবে: আমাদের যে শাস্তি দিচ্ছেন তাদের দিন তার দুই গুণ, কারণ তারা নিজেরাও পথ হারিয়েছে, অন্যদেরও পথ হারিয়েছে।"
          },
          {
            "en": "Ibn Kathir's gloss is close to that last view: for their disbelief and for their misleading us. Does the word fix the number at two? On 33:30, where the same word appears, al-Qurtubi quotes an-Nahhas, who says of the present verse that di'fayn means two likes, and who gives an everyday example: if you pay me a dirham I will pay you its double, meaning two dirhams. He also quotes al-Azhari, that in Arab speech di'f is a like and whatever goes beyond it, not limited to two. The debate over 33:30 itself is told in the reflection on 33:31.",
            "bn": "ইবন কাসীরের ব্যাখ্যা এই শেষ মতের কাছাকাছি: তাদের কুফরির জন্য, আর আমাদের পথভ্রষ্ট করার জন্য। শব্দটা কি ঠিক দুইয়েই আটকে থাকে? একই শব্দ আছে ৩৩:৩০ আয়াতে। সেখানে কুরতুবী নাহহাসের কথা এনেছেন। আমাদের এই আয়াত নিয়ে নাহহাস বলেন, দি'ফাইন মানে সমান দুটি। রোজকার একটা উদাহরণও দেন: তুমি আমাকে এক দিরহাম দিলে আমি তোমাকে তার দ্বিগুণ দেব, মানে দুই দিরহাম। কুরতুবী আযহারীর কথাও আনেন: আরবদের ভাষায় দি'ফ হলো সমান একটি আর তার চেয়ে যা বাড়ে, দুইয়ে তা সীমাবদ্ধ নয়। ৩৩:৩০ নিয়ে মূল আলোচনাটা আছে ৩৩:৩১ আয়াতের ভাবনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A True Charge, Half Told",
          "bn": "সত্য অভিযোগ, তবে অর্ধেকটা"
        },
        "p": [
          {
            "en": "There is a truth inside the complaint. The second share is asked for because these people led others off the way. At-Tabari, on 33:67, spells out what the followers say was taken from them: they moved us off the road of truth and the path of guidance, off faith in You, affirming Your oneness and obeying You sincerely in the world. The Qur'an itself treats that as an added weight. In 16:25, those who mislead others carry their own burdens in full, and some of the burdens of the people they misled.",
            "bn": "অভিযোগটার ভেতরে সত্য আছে। বাড়তি ভাগটা চাওয়া হচ্ছে এ কারণে যে এরা অন্যদের পথ থেকে সরিয়েছিল। অনুসারীরা কী হারানোর কথা বলছে, ৩৩:৬৭ আয়াতে তাবারী তা খুলে বলেন: তারা আমাদের সরিয়ে দিয়েছিল সত্যের রাস্তা আর হিদায়াতের পথ থেকে, আপনার প্রতি ঈমান থেকে, আপনার একত্ব মেনে নেওয়া আর দুনিয়ায় খাঁটি মনে আপনার আনুগত্য করা থেকে। কুরআন নিজেও একে বাড়তি বোঝা হিসেবে দেখে। ১৬:২৫ আয়াতে আছে, যারা অন্যদের পথভ্রষ্ট করে তারা নিজেদের বোঝা পুরোটাই বইবে, সঙ্গে বইবে যাদের ভুল পথে নিয়েছে তাদের বোঝারও কিছুটা।"
          },
          {
            "en": "But the complaint leaves something out. One verse earlier the speakers said ata'na, we obeyed. Al-Qurtubi completes the phrase for them: we obeyed them in disobeying You and in what they called us to. As-Sa'di's completion is, and we imitated them in their misguidance. The masters did the calling; the obeying was done by the ones now speaking. They ask for the masters' share to be raised, and in this verse they say nothing of their own.",
            "bn": "তবে অভিযোগে একটা কথা বাদ পড়ে গেছে। এক আয়াত আগেই তারা বলেছে আতা'না, আমরা মেনেছি। কুরতুবী তাদের হয়ে বাক্যটা পুরো করেন: আপনার অবাধ্য হতে আমরা তাদের মেনেছি, তারা যেদিকে ডেকেছে সেদিকে গিয়েছি। সা'দীর ভাষায়, তাদের গোমরাহীতে আমরা তাদেরই অনুকরণ করেছি। ডাকটা ছিল নেতাদের, কিন্তু মানার কাজটা করেছে তারাই, যারা এখন কথা বলছে। নেতাদের ভাগ বাড়ানোর কথা তারা তুলছে। নিজেদের ভাগের কথা এ আয়াতে একবারও বলছে না।"
          },
          {
            "en": "Al-Muyassar draws the lesson out in its closing lines on the two verses. They show, it says, that obeying anyone other than Allah in what goes against His command and the command of His Messenger brings Allah's displeasure and punishment, and that the follower and the one followed share in that punishment; so let the Muslim beware of this. The warning is addressed to the one who follows. Being led is part of the story, but it is not the whole of it.",
            "bn": "দুই আয়াতের আলোচনা শেষ করতে গিয়ে মুয়াসসার শিক্ষাটা সামনে আনে। তার কথায়, এখানে প্রমাণ আছে যে আল্লাহ ও তাঁর রাসূলের হুকুমের বিরুদ্ধে গিয়ে অন্য কাউকে মানলে আল্লাহর অসন্তোষ ও শাস্তি নেমে আসে। অনুসারী আর যার অনুসরণ করা হয়েছে, শাস্তিতে দুজনেই শরিক। মুসলিম যেন এ থেকে সাবধান থাকে। হুঁশিয়ারিটা যে অনুসরণ করে, তাকেই শোনানো। কেউ আমাকে টেনে নিয়ে গেছে, কথাটা কাহিনির একটা অংশ, পুরো কাহিনি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "An Answer Heard in Another Surah",
          "bn": "জবাবটা শোনা যায় অন্য সূরায়"
        },
        "p": [
          {
            "en": "This passage records the request and gives no reply to it; the next verse, 33:69, turns to the believers. As-Sa'di supplies the reply all the same: Allah says, for each there is double. Those are the words of 7:38, where the last to enter the Fire ask for a double punishment for the first. He explains it in his own words: all of you took part in disbelief and in acts of disobedience, so you will share in the penalty, even though the punishment of some will differ from that of others as their crimes differ.",
            "bn": "এখানে আবদারটা আছে, জবাব নেই। পরের আয়াত ৩৩:৬৯ কথা ঘুরিয়ে নেয় মু'মিনদের দিকে। জবাবটা তবু সা'দী জানিয়ে দেন: আল্লাহ বলেন, প্রত্যেকের জন্যই দ্বিগুণ। কথাটা ৭:৩৮ আয়াতের, যেখানে আগুনে শেষে আসা দল আগে আসা দলের জন্য দ্বিগুণ শাস্তি চায়। সা'দী নিজের ভাষায় ব্যাখ্যা করেন: কুফরি আর নাফরমানিতে তোমরা সবাই শরিক ছিলে, তাই শাস্তিতেও শরিক হবে; তবে অপরাধ যেমন কমবেশি, একজনের শাস্তি আরেকজনের চেয়ে তেমনি কমবেশি হবে।"
          },
          {
            "en": "Al-Qurtubi, commenting on 7:38, names this verse as its parallel. Set beside each other, the pleas show a small difference. 7:38 asks for 'adhaban di'fan, a double punishment. So does 38:61, where people in the Fire say: our Lord, whoever brought this upon us, increase for him double punishment in the Fire. Here the word becomes di'fayn, and a curse is added after it. That comparison is ours. How the commentators explain a double share for the followers too is set out in the reflection on 7:38.",
            "bn": "৭:৩৮ আয়াতের আলোচনায় কুরতুবী এ আয়াতকে তার জোড়া হিসেবে উল্লেখ করেন। আবদারগুলো পাশাপাশি রাখলে ছোট একটা তফাত চোখে পড়ে। ৭:৩৮ আয়াতে চাওয়া হয় আযাবান দি'ফান, দ্বিগুণ শাস্তি। ৩৮:৬১ আয়াতেও তাই। সেখানে আগুনের লোকেরা বলে: হে আমাদের রব, যে আমাদের এর সামনে এনেছে, আগুনে তার শাস্তি দ্বিগুণ বাড়িয়ে দিন। আর এখানে শব্দটা হয়ে যায় দি'ফাইন, তার পরে যোগ হয় অভিশাপ। এ তুলনা আমাদের। অনুসারীদের ভাগেও দ্বিগুণ কেন, তাফসীরকারদের সেই ব্যাখ্যা আছে ৭:৩৮ আয়াতের ভাবনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Curse Would Do",
          "bn": "অভিশাপে তারা কী চায়"
        },
        "p": [
          {
            "en": "The second request is wa-l'anhum la'nan kabira: and curse them with a great curse. What exactly are they asking for? At-Tabari answers, disgrace them with a great disgrace. Al-Muyassar answers, drive them out of Your mercy with a severe driving out. Al-Baghawi relays from al-Kalbi that it means much punishment. One hears shame in the word, one hears distance, and one hears more of the pain already asked for. The three are given as explanations of the same phrase, and none of them argues against the others.",
            "bn": "দ্বিতীয় আবদার, ওয়ালআনহুম লা'নান কাবীরা: আর তাদেরকে মহা অভিশাপ দিন। এতে তারা ঠিক কী চাইছে? তাবারীর উত্তর: তাদেরকে লাঞ্ছিত করুন, বড় লাঞ্ছনায়। মুয়াসসারের উত্তর: আপনার রহমত থেকে তাদের কঠোরভাবে তাড়িয়ে দিন। বাগাভী কালবীর সূত্রে জানান, এর মানে অনেক শাস্তি। শব্দটিতে একজন শোনেন লাঞ্ছনা, একজন দূরত্ব, আর একজন সেই যন্ত্রণারই বাড়তি অংশ যা আগেই চাওয়া হয়েছে। একই কথার তিনটি ব্যাখ্যা, কেউ কারও বিরুদ্ধে যুক্তি দেননি।"
          },
          {
            "en": "Ibn Kathir explains the curse in 33:64, four verses earlier, as Allah having put the disbelievers far from His mercy. Read with that, the request turns bitter. The people asking for this curse belong to the group 33:64 has already described as cursed. They want others sent far from a mercy they are far from themselves, and nothing in the passage says that asking for it brings them any nearer. This is our reading of the two verses together. The word la'nah is weighed at more length in the reflection on 2:161.",
            "bn": "চারটি আয়াত আগে ৩৩:৬৪ আয়াতের অভিশাপ বোঝাতে ইবন কাসীর বলেন, আল্লাহ কাফিরদের তাঁর রহমত থেকে দূরে সরিয়ে দিয়েছেন। সেটা মাথায় রেখে পড়লে আবদারটা তেতো ঠেকে। যারা এ অভিশাপ চাইছে, ৩৩:৬৪ আয়াত তাদের দলকেই আগে অভিশপ্ত বলেছে। যে রহমত থেকে নিজেরাই দূরে, অন্যদেরও তারা সেখান থেকে দূরে পাঠাতে চায়। আর এ চাওয়া যে তাদের একটুও কাছে আনে, আয়াতগুলোতে তেমন কোনো কথা নেই। দুই আয়াত মিলিয়ে এ আমাদের পাঠ। লা'নত শব্দটি নিয়ে আরও আলোচনা আছে ২:১৬১ আয়াতের ভাবনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Letter: Great or Many",
          "bn": "এক হরফের তফাত: মহা, না বহু"
        },
        "p": [
          {
            "en": "The last word is recited in two ways. 'Asim read kabiran, with a ba', great; the other reading is kathiran, with a tha', many or much. At-Tabari and al-Baghawi name 'Asim alone for the ba', while al-Qurtubi also names Ibn Mas'ud (RA) and his companions, and Yahya. At-Tabari reports the tha' from the general body of reciters in the great cities and prefers it because of their agreement. Al-Qurtubi says Abu Hatim, Abu 'Ubayd and an-Nahhas chose it too.",
            "bn": "শেষ শব্দটি দুই ভাবে পড়া হয়। আসিম পড়েছেন কাবীরান, বা হরফ দিয়ে, মানে মহা বা বড়। অন্য কিরাআত কাসীরান, সা হরফ দিয়ে, মানে বহু বা অনেক। বা দিয়ে পড়ার বেলায় তাবারী ও বাগাভী শুধু আসিমের নাম নেন। কুরতুবী সঙ্গে যোগ করেন ইবন মাসঊদ (রাঃ) ও তাঁর সঙ্গীদের নাম, আর ইয়াহইয়ার নাম। তাবারী জানান, বড় শহরগুলোর সাধারণ কারীরা পড়েছেন সা দিয়ে, আর তাঁদের ঐকমত্যের কারণে তিনি সেটাকেই প্রাধান্য দেন। কুরতুবী বলেন, আবূ হাতিম, আবূ উবাইদ ও নাহহাসও সেটাই বেছে নিয়েছেন।"
          },
          {
            "en": "Those who read many point to other verses for support. Al-Baghawi cites 2:161, where the curse of Allah, the angels and all the people is upon those who die disbelieving, and says this bears witness to muchness: time after time. Al-Qurtubi cites 2:159, those whom Allah curses and whom the cursers curse. Yet he does not leave the two readings as rivals. The ba', he says, comes back in meaning to the tha', because what is great is also abundant and mighty in measure.",
            "bn": "যাঁরা বহু পড়েন, তাঁরা অন্য আয়াত থেকে সমর্থন আনেন। বাগাভী আনেন ২:১৬১, যেখানে কুফরি নিয়ে মারা যাওয়া লোকদের উপর আল্লাহর, ফেরেশতাদের ও সব মানুষের লা'নতের কথা আছে। তিনি বলেন, এতে আধিক্যের সাক্ষ্য মেলে: বারবার, একের পর এক। কুরতুবী আনেন ২:১৫৯, যাদেরকে আল্লাহ লা'নত করেন, লা'নতকারীরাও লা'নত করে। তবে দুই কিরাআতকে তিনি প্রতিপক্ষ বানিয়ে রাখেন না। তাঁর কথায়, বা দিয়ে পড়লেও অর্থ ঘুরে সা-এর কাছেই আসে, কারণ যা বড় তা পরিমাণেও অনেক আর বিশাল।"
          },
          {
            "en": "Ibn Kathir does not choose between them. The two are close in meaning, he writes, and the reciter is free to take either; whichever he recites is good, but he is not to join both. There is a courtesy in that rule which reaches past this one word. A difference handed down with care does not have to be settled by blending it, or by running one side down. One person recites great, another recites many, and each can leave the other's word whole.",
            "bn": "ইবন কাসীর কোনো একটিকে বেছে নেন না। তিনি লেখেন, দুটির অর্থ কাছাকাছি। কারী যেটা ইচ্ছা পড়তে পারেন, যেটাই পড়ুন সুন্দর, তবে দুটি একসঙ্গে জুড়ে পড়বেন না। এ নিয়মে একটা সৌজন্য আছে, আর তা এই এক শব্দেই ফুরিয়ে যায় না। যত্ন করে পৌঁছে দেওয়া মতভেদ মেটাতে গিয়ে দুটিকে মিশিয়ে ফেলতে হয় না, এক পক্ষকে খাটোও করতে হয় না। কেউ পড়েন মহা, কেউ পড়েন বহু। একজন আরেকজনের শব্দ অক্ষত রেখেই চলতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Word in Another Prayer",
          "bn": "একই শব্দ, আরেক দোয়ায়"
        },
        "p": [
          {
            "en": "To show how near the two words are, Ibn Kathir brings a hadith about prayer, not about this verse. In al-Bukhari's wording (834), 'Abdullah ibn 'Amr reports from Abu Bakr as-Siddiq (RA) that he said to the Messenger of Allah ﷺ: “Teach me a supplication to make in my prayer.” He said: “Say: O Allah, I have wronged myself with much wrong, and none forgives sins but You, so forgive me with a forgiveness from Yourself and have mercy on me. Indeed You are the Forgiving, the Merciful” (our translation).",
            "bn": "শব্দ দুটি কত কাছাকাছি, তা দেখাতে ইবন কাসীর একটি হাদীস আনেন। হাদীসটি নামাজের দোয়া নিয়ে, এ আয়াত নিয়ে নয়। বুখারীর বর্ণনায় (৮৩৪) আবদুল্লাহ ইবন আমর আবূ বকর সিদ্দীক (রাঃ) থেকে জানান, তিনি রাসূলুল্লাহ ﷺ-কে বললেন: “আমাকে একটি দোয়া শিখিয়ে দিন, যা আমি আমার নামাজে পড়ব।” তিনি বললেন: “বলো: হে আল্লাহ, আমি নিজের উপর অনেক জুলুম করেছি, আর আপনি ছাড়া গুনাহ মাফ করার কেউ নেই। তাই আপনার পক্ষ থেকে আমাকে মাফ করে দিন, আমার উপর রহম করুন। নিশ্চয়ই আপনি ক্ষমাশীল, পরম দয়ালু” (আমাদের অনুবাদ)।"
          },
          {
            "en": "The word for much there is kathiran. Muslim (2705) records the same prayer with kabiran, great wrong, and notes that Qutaybah, one of the two men he heard it from, said kathiran. Ibn Kathir calls both sound in meaning. Some, he says, liked the person praying to say the two words together; he questions this, and thinks it better to say one at one time and the other at another, just as the reciter does with the two readings. None of the commentaries read here offers a hadith that explains the verse itself.",
            "bn": "সেখানে অনেক বোঝাতে শব্দটি কাসীরান। মুসলিম (২৭০৫) একই দোয়া এনেছেন কাবীরান শব্দে, বড় জুলুম। সঙ্গে জানিয়ে দিয়েছেন, যে দুজনের কাছে তিনি এটি শুনেছেন তাঁদের একজন, কুতাইবা, বলেছেন কাসীরান। ইবন কাসীরের মতে অর্থের দিক থেকে দুটিই সঠিক। তিনি জানান, কেউ কেউ দোয়ায় দুটি শব্দ একসঙ্গে বলা পছন্দ করতেন। এ নিয়ে তিনি প্রশ্ন তোলেন। তাঁর কাছে ভালো হলো কখনো এটি, কখনো ওটি বলা, কারী যেমন দুই কিরাআতের বেলায় করেন। আয়াতটিকেই ব্যাখ্যা করে, এমন কোনো হাদীস এখানে পড়া তাফসীরগুলোতে নেই।"
          },
          {
            "en": "Put the two prayers side by side, and one word falls in two very different places. In the Fire, great or much describes the curse they want for someone else. In the prayer taught to Abu Bakr (RA), it describes the wrong a person has done to himself, and what follows is a plea for forgiveness and mercy. Ibn Kathir was comparing words; the contrast between the prayers is ours. Still, it shows what the speech in these verses never arrives at: a sentence that begins with I, and asks to be forgiven.",
            "bn": "দোয়া দুটি পাশাপাশি রাখুন। একই শব্দ বসেছে একেবারে আলাদা দুই জায়গায়। আগুনে মহা বা বহু কথাটা সেই অভিশাপের মাপ, যা তারা অন্যের জন্য চায়। আবূ বকর (রাঃ)-কে শেখানো দোয়ায় তা নিজের উপর নিজের করা জুলুমের মাপ, আর তার পরেই আসে মাফ আর রহমত চাওয়া। ইবন কাসীর মিলিয়ে দেখছিলেন শব্দ, দোয়া দুটির এ তুলনা আমাদের। তবু এতে ধরা পড়ে, এই আয়াতগুলোর বক্তারা কোন কথাটায় পৌঁছায়ই না: যে কথা শুরু হয় আমি দিয়ে, আর শেষ হয় মাফ চেয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Before I Name Who Misled Me",
          "bn": "দোষ দেওয়ার আগে নিজের হিসাব"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse reports what people in the Fire say, as the text describes them. It is not a supplication handed to the reader, and it licenses nothing against any living person or community: no curse on a leader, a scholar or a group, and no claim to know who will stand in that place. Nor does it tell anyone who was deceived or pressured that the wrong done to them was nothing. What it shows is that pointing to whoever led us does not settle our own account.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আগুনের লোকেরা কী বলবে, আয়াত তা-ই জানাচ্ছে, আর তাদের কথা বলছে কুরআন যেমন বলেছে তেমনভাবেই। পাঠকের হাতে তুলে দেওয়া কোনো দোয়া এটি নয়। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না: কোনো নেতা, আলেম বা দলকে অভিশাপ দেওয়ার নয়, কে সেখানে থাকবে তা জানার দাবিরও নয়। যাকে ঠকানো হয়েছে বা চাপ দেওয়া হয়েছে, তার উপর করা অন্যায়টা কিছুই না, এমন কথাও আয়াত বলে না। শুধু দেখায়, কে আমাদের নিয়ে গেছে তা আঙুল তুলে দেখালেই নিজের হিসাব চুকে যায় না।"
          },
          {
            "en": "What remains is close to home, and it has two ends. I follow people: a teacher, a friend, a voice I have come to trust. What they ask of me can be measured now against what Allah and His Messenger ﷺ have asked, and left alone where it goes against that. People also follow me: a child, a student, a younger colleague. If I lead them somewhere wrong, my share does not stop at my own deed. Both checks can be made today, and neither needs anybody to be cursed.",
            "bn": "যা থাকে তা একেবারে ঘরের কথা, আর তার দুটি দিক। আমি মানুষের পেছনে চলি: কোনো শিক্ষক, কোনো বন্ধু, ভরসা করি এমন কোনো কণ্ঠ। তারা আমার কাছে যা চায়, আল্লাহ ও তাঁর রাসূল ﷺ যা চেয়েছেন তার সঙ্গে সেটা এখনই মিলিয়ে দেখা যায়, উল্টো হলে ছেড়েও দেওয়া যায়। আবার আমার পেছনেও মানুষ চলে: সন্তান, ছাত্র, বয়সে ছোট সহকর্মী। তাদের ভুল দিকে নিলে আমার ভাগ শুধু নিজের কাজটুকুতে থামে না। দুটো যাচাই আজই করা যায়, আর এর কোনোটির জন্যই কাউকে অভিশাপ দিতে হয় না।"
          }
        ]
      }
    ]
  },
  "33:69": {
    "sections": [
      {
        "h": {
          "en": "From the Cursed to the Called",
          "bn": "অভিশপ্তদের পরে মু'মিনদের ডাক"
        },
        "p": [
          {
            "en": "Ya ayyuha-lladhina amanu, la takunu ka-lladhina adhaw Musa: O you who believe, do not be like those who hurt Musa (AS). From 33:57 the surah speaks of those who hurt Allah and His Messenger, and 33:64 to 33:68 show the disbelievers cursed in the Fire. Al-Qurtubi joins the two: having named those who hurt the Messenger ﷺ and the believers, Allah warned the believers off such hurt and forbade them to resemble the Children of Israel in hurting their prophet.",
            "bn": "ইয়া আইয়ুহাল্লাযীনা আমানূ, লা তাকূনূ কাল্লাযীনা আযাও মূসা: হে মু'মিনগণ, তোমরা তাদের মতো হয়ো না, যারা মূসা (আঃ)-কে কষ্ট দিয়েছিল। ৩৩:৫৭ থেকে সূরা কথা বলছে তাদের নিয়ে, যারা আল্লাহ ও তাঁর রাসূলকে কষ্ট দেয়। ৩৩:৬৪ থেকে ৩৩:৬৮ পর্যন্ত দেখা যায় আগুনে অভিশপ্ত কাফিরদের। কুরতুবী দুই অংশকে জুড়ে দেন। যারা রাসূল ﷺ ও মু'মিনদের কষ্ট দিয়েছিল, তাদের কথা বলার পর আল্লাহ মু'মিনদের এমন কষ্ট দেওয়া থেকে সাবধান করলেন। নিজেদের নবীকে কষ্ট দেওয়ায় বনী ইসরাঈলের মতো হতেও নিষেধ করলেন।"
          },
          {
            "en": "At-Tabari hears the address as spoken to the Companions: do not hurt the Messenger of Allah by a word he dislikes or a deed he does not love, and do not be like those who hurt Musa, the prophet of Allah, and charged him falsely with a defect. The Muyassar keeps almost the same words. As-Sa'di describes the forbidden thing as meeting the kind and merciful Prophet ﷺ with the opposite of the honour and respect he is owed.",
            "bn": "তাবারীর মতে সম্বোধনটা সাহাবীদের প্রতি: এমন কথা বলে রাসূলুল্লাহকে কষ্ট দিয়ো না যা তিনি অপছন্দ করেন, এমন কাজ করেও না যা তিনি ভালোবাসেন না। আর তাদের মতো হয়ো না, যারা আল্লাহর নবী মূসাকে কষ্ট দিয়েছিল, মিথ্যা করে তাঁর গায়ে খুঁতের অপবাদ দিয়েছিল। মুয়াসসার প্রায় একই শব্দে কথাটা বলে। সা'দীর ভাষায় নিষিদ্ধ কাজটা হলো, দয়ালু ও স্নেহশীল নবী ﷺ-এর যে সম্মান ও শ্রদ্ধা প্রাপ্য, তার উল্টো আচরণ নিয়ে তাঁর সামনে দাঁড়ানো।"
          },
          {
            "en": "Ma'arif al-Qur'an adds a caution. It does not follow, it says, that Muslims had actually done such a thing; they were forewarned as a precaution. Where a narration reports a Companion's remark that pained the Prophet ﷺ, Ma'arif thinks the speaker likely did not realise it would hurt, and holds that every deliberate hurt done to him belongs to the hypocrites. That is Ma'arif's own reading; none of the other commentators read here takes up the question.",
            "bn": "মাআরিফুল কুরআন একটা সাবধানতা যোগ করে। তার মতে এ থেকে ধরে নেওয়া যায় না যে মুসলিমরা সত্যিই এমন কিছু করেছিল। আগেভাগে সাবধান করে রাখা হয়েছে মাত্র। কোনো বর্ণনায় সাহাবীর এমন কথা এলে যাতে নবী ﷺ কষ্ট পেয়েছেন, মাআরিফের ধারণা, বক্তা সম্ভবত বোঝেননি যে কথাটা আঘাত করবে। জেনেবুঝে তাঁকে কষ্ট দেওয়ার যত ঘটনা, তার সবই মুনাফিকদের। এটা মাআরিফের নিজস্ব পাঠ। এখানে পড়া অন্য কোনো তাফসীরকার প্রশ্নটা তোলেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Shyness Mistaken for a Flaw",
          "bn": "লজ্জাশীলতাকে খুঁত ভেবে নেওয়া"
        },
        "p": [
          {
            "en": "Al-Bukhari's chapter on this surah has a short form from Abu Hurayrah (RA): the Messenger of Allah ﷺ said that Musa was a shy man, and that this is what the verse means (4799). The full wording, by the same chain, is among his narrations on the prophets (3404), and begins: \"Musa was a shy man who kept himself covered; nothing of his skin was seen, out of modesty. Those of the Children of Israel who hurt him said: He covers himself like this only because of some defect in his skin, leprosy, or a swelling of the scrotum, or some other affliction.\"",
            "bn": "এই সূরার তাফসীর অধ্যায়ে বুখারী আবূ হুরায়রা (রাঃ) থেকে একটি সংক্ষিপ্ত রূপ এনেছেন: রাসূলুল্লাহ ﷺ বলেছেন, মূসা ছিলেন লাজুক মানুষ, আর আয়াতটি এ কথাই বোঝায় (৪৭৯৯)। একই সনদে পূর্ণ বর্ণনাটি আছে নবীদের প্রসঙ্গের হাদীসগুলোর মধ্যে (৩৪০৪)। তার শুরু এমন: \"মূসা ছিলেন লাজুক, সবসময় নিজেকে ঢেকে রাখতেন। লজ্জার কারণে তাঁর গায়ের চামড়ার কিছুই দেখা যেত না। বনী ইসরাঈলের মধ্যে যারা তাঁকে কষ্ট দিল, তারা বলল: এত ঢেকেঢুকে থাকার কারণ নিশ্চয় তার চামড়ার কোনো খুঁত। হয় কুষ্ঠ, নয় অণ্ডকোষের ফোলা, নয়তো অন্য কোনো রোগ।\""
          },
          {
            "en": "Here the narration turns from the slander to the clearing, and it is Allah who wills it: \"And Allah wanted to clear him of what they said about Musa. Once, when he was alone, he put his clothes on the stone and bathed. When he had finished, he came towards his clothes to take them, and the stone ran off with his garment. Musa took up his staff and went after the stone, saying: My garment, stone! My garment, stone! until he reached a gathering of the Children of Israel.\"",
            "bn": "এখান থেকে বর্ণনা অপবাদ ছেড়ে নির্দোষ প্রমাণের দিকে মোড় নেয়, আর সেটা চেয়েছেন আল্লাহ নিজেই: \"আর আল্লাহ চাইলেন, মূসা সম্পর্কে তারা যা বলেছিল তা থেকে তাঁকে মুক্ত করতে। এক দিন তিনি একা ছিলেন। কাপড় খুলে পাথরের উপর রাখলেন, তারপর গোসল করলেন। গোসল শেষে কাপড় নিতে এগিয়ে গেলেন, আর পাথরটা তাঁর কাপড় নিয়ে ছুটে পালাল। মূসা লাঠি হাতে নিয়ে পাথরের পেছনে ছুটলেন, বলতে লাগলেন: আমার কাপড়, হে পাথর! আমার কাপড়, হে পাথর! শেষে তিনি পৌঁছে গেলেন বনী ইসরাঈলের এক সমাবেশে।\""
          },
          {
            "en": "It ends: \"They saw him unclothed, the finest of what Allah created, and He cleared him of what they were saying. The stone stood still; he took his garment and put it on, and began striking the stone with his staff. By Allah, there are marks on the stone from his striking, three or four or five. That is His saying: O you who believe, do not be like those who hurt Musa; then Allah cleared him of what they said, and he was honoured with Allah.\" Al-Bukhari placed it in his Sahih, which is its grading.",
            "bn": "শেষটা এমন: \"তারা তাঁকে বস্ত্রহীন অবস্থায় দেখল, আল্লাহর সৃষ্টির মধ্যে সবচেয়ে সুন্দর গড়নের মানুষ। তারা যা বলছিল তা থেকে আল্লাহ তাঁকে মুক্ত করলেন। পাথরটা থেমে দাঁড়াল। তিনি কাপড় নিয়ে পরলেন, তারপর লাঠি দিয়ে পাথরটাকে মারতে লাগলেন। আল্লাহর কসম, তাঁর মারের দাগ পাথরের গায়ে রয়ে গেছে, তিনটি বা চারটি বা পাঁচটি। এ-ই তাঁর বাণী: হে মু'মিনগণ, তোমরা তাদের মতো হয়ো না যারা মূসাকে কষ্ট দিয়েছিল। তারা যা বলেছিল তা থেকে আল্লাহ তাঁকে মুক্ত করলেন, আর তিনি আল্লাহর কাছে সম্মানিত ছিলেন।\" বুখারী এটি তাঁর সহীহ গ্রন্থে রেখেছেন, সেটাই এর মান।"
          },
          {
            "en": "The story also reaches Muslim (339) by another line, Hammam ibn Munabbih from Abu Hurayrah, which al-Bukhari gives in his chapter on bathing (278): the Children of Israel bathed naked, looking at one another, while Musa bathed alone, and they said only a swelling kept him from bathing with them. There Abu Hurayrah swears the stone bears six or seven marks. At-Tabari carries the story from Ibn Abbas as his own words, and as-Sa'di retells it briefly.",
            "bn": "ঘটনাটা মুসলিমেও (৩৩৯) এসেছে আরেক সূত্রে: আবূ হুরায়রা থেকে হাম্মাম ইবন মুনাব্বিহ। বুখারী গোসলের অধ্যায়ে এই সূত্রটি এনেছেন (২৭৮)। সেখানে আছে, বনী ইসরাঈল একে অপরকে দেখে দেখে বস্ত্রহীন হয়ে গোসল করত, আর মূসা গোসল করতেন একা। তারা বলত, অণ্ডকোষের ফোলা ছাড়া আর কিছুই তাঁকে আমাদের সঙ্গে গোসল করা থেকে আটকায় না। সেখানে আবূ হুরায়রা কসম করে বলেন, পাথরের গায়ে ছয়টি বা সাতটি দাগ আছে। তাবারী একই ঘটনা ইবন আব্বাসের নিজের কথা হিসেবে আনেন, আর সা'দী সংক্ষেপে তা আবার বলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Other Charges They Laid",
          "bn": "অপবাদের আরও কিছু বর্ণনা"
        },
        "p": [
          {
            "en": "The verse does not name the hurt, and at-Tabari reports that the interpreters differed. Some said they called him a leper. Another account comes from Ali ibn Abi Talib (RA) through Ibn Abbas, relayed by Ibn Abi Hatim and at-Tabari: Musa and Harun (AS) climbed the mountain, and Harun died there. The Children of Israel said to Musa: You killed him; he was gentler with us than you. So Allah commanded the angels, who carried Harun past them and spoke of his death, until they knew he had not been killed.",
            "bn": "কষ্টটা কী ছিল, আয়াত তা বলে না। তাবারী জানান, তাফসীরকারেরা এ নিয়ে ভিন্নমত পোষণ করেছেন। কেউ বলেন, তারা তাঁকে কুষ্ঠরোগী বলত। আরেকটি বর্ণনা আলী ইবন আবী তালিব (রাঃ) থেকে, ইবন আব্বাসের মাধ্যমে, যা ইবন আবী হাতিম ও তাবারী দুজনেই এনেছেন। মূসা ও হারূন (আঃ) পাহাড়ে উঠলেন, সেখানে হারূন মারা গেলেন। বনী ইসরাঈল মূসাকে বলল: তুমিই তাকে মেরেছ, সে তো তোমার চেয়ে আমাদের প্রতি বেশি নরম ছিল। তখন আল্লাহর হুকুমে ফেরেশতারা হারূনকে বহন করে তাদের পাশ দিয়ে নিয়ে গেলেন এবং তাঁর মৃত্যুর কথা জানালেন। শেষে তারা বুঝল, তাঁকে হত্যা করা হয়নি।"
          },
          {
            "en": "Al-Qurtubi adds, from al-Qushayri, a report from Ali that Allah revived Harun to tell them Musa had not killed him, and that he then died. Al-Baghawi records from Abu al-Aliya that Qarun hired a woman of ill repute to accuse Musa before the assembly, and that Allah kept her from it, cleared Musa and destroyed Qarun. Al-Qurtubi also mentions, as something said, a charge of sorcery and madness. None of these comes as a word of the Prophet ﷺ, and the commentators give them no grading.",
            "bn": "কুরতুবী কুশাইরীর সূত্রে আলী (রাঃ)-এর একটি বর্ণনা যোগ করেন: আল্লাহ হারূনকে আবার জীবিত করেছিলেন, তিনি তাদের জানালেন যে মূসা তাঁকে হত্যা করেননি, তারপর তিনি মারা গেলেন। বাগাভী আবুল আলিয়া থেকে বর্ণনা করেন, কারূন এক দুশ্চরিত্রা নারীকে ভাড়া করেছিল, যাতে সে লোকসমাবেশে মূসার বিরুদ্ধে অপবাদ দেয়। আল্লাহ তাকে সে কাজ থেকে বিরত রাখলেন, মূসাকে নির্দোষ প্রমাণ করলেন, আর কারূনকে ধ্বংস করলেন। 'বলা হয়' বলে কুরতুবী আরও উল্লেখ করেন, তারা তাঁকে জাদুকর ও পাগল বলেছিল। এর কোনোটিই নবী ﷺ-এর কথা হিসেবে আসেনি, আর তাফসীরকারেরা এগুলোর কোনো মান উল্লেখ করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Hurt Did Allah Mean?",
          "bn": "কোন কষ্টের কথা বোঝানো হলো?"
        },
        "p": [
          {
            "en": "The commentators weigh these accounts differently. At-Tabari does not choose. The soundest thing to say, in his judgement, is that the Children of Israel hurt the prophet of Allah with something he disliked, and Allah cleared him of it. It may have been calling him a leper, or the claim that he killed his brother Harun, or all of it, since all of it is reported. No statement, he says, is closer to the truth than what Allah Himself said.",
            "bn": "এই বর্ণনাগুলোকে তাফসীরকারেরা ভিন্ন ভিন্ন ওজন দেন। তাবারী কোনোটিকে বেছে নেন না। তাঁর বিচারে সবচেয়ে সঠিক কথা এটুকুই: বনী ইসরাঈল আল্লাহর নবীকে এমন কিছু দিয়ে কষ্ট দিয়েছিল যা তিনি অপছন্দ করতেন, আর আল্লাহ তাঁকে তা থেকে মুক্ত করেছেন। হতে পারে সেটা ছিল তাঁকে কুষ্ঠরোগী বলা, কিংবা ভাই হারূনকে হত্যার অভিযোগ, কিংবা সবগুলোই, কারণ সবগুলোর কথাই বর্ণিত আছে। তাবারী বলেন, আল্লাহ নিজে যা বলেছেন, তার চেয়ে সত্যের কাছাকাছি কোনো কথা নেই।"
          },
          {
            "en": "Ibn Kathir goes a step further: all of it may be meant, and something else besides. Al-Qurtubi states that the sound account is the first, the bathing, while allowing that they did all of it and Allah cleared him of all of it. Ma'arif al-Qur'an grants that another story comes from the Companions, but holds that the weightier explanation is the hadith from the Prophet ﷺ himself. So the open phrase, what they said, is left open by one scholar and narrowed by others.",
            "bn": "ইবন কাসীর আরও এক ধাপ এগিয়ে বলেন: সবগুলোই উদ্দেশ্য হতে পারে, তার সঙ্গে আরও কিছুও। কুরতুবী বলেন, সঠিক হলো প্রথম বর্ণনা, অর্থাৎ গোসলের ঘটনা। তবে এ সম্ভাবনাও তিনি রাখেন যে তারা এর সবই করেছিল, আর আল্লাহ সবকিছু থেকেই তাঁকে মুক্ত করেছেন। মাআরিফুল কুরআন মানে যে সাহাবীদের থেকে আরেকটি ঘটনাও এসেছে, তবু তার মতে বেশি ভারী ব্যাখ্যা স্বয়ং নবী ﷺ-এর হাদীসেরটাই। তাই আয়াতের খোলা শব্দ, 'তারা যা বলেছিল', একজন আলেম খোলাই রেখেছেন, অন্যরা সেটাকে নির্দিষ্ট করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "My Garment, O Stone",
          "bn": "আমার কাপড়, হে পাথর"
        },
        "p": [
          {
            "en": "Al-Qurtubi draws a ruling from the story: that Musa entered the water unclothed shows it is permitted when alone, and that is the view of the majority. Ibn Abi Layla forbade it, citing a narration that al-Qurtubi says is not sound and al-Qadi Iyad calls weak; it is mentioned here, not quoted. Al-Qurtubi still holds covering to be recommended, citing al-Hasan ibn Ali, who entered a pool wrapped in a cloak and said he covered himself from those who see him whom he does not see, meaning his Lord and the angels.",
            "bn": "কুরতুবী ঘটনাটি থেকে একটি বিধান বের করেন: মূসা বস্ত্রহীন অবস্থায় পানিতে নেমেছিলেন, তাই একা থাকলে এটা জায়েয, আর এটাই অধিকাংশ আলেমের মত। ইবন আবী লায়লা একে নিষেধ করেছেন। তাঁর দলিল এমন এক বর্ণনা, যাকে কুরতুবী অশুদ্ধ বলেন আর কাযী ইয়ায বলেন দুর্বল। এখানে শুধু তার উল্লেখ রইল, উদ্ধৃতি নয়। তবু কুরতুবীর মতে ঢেকে রাখা মুস্তাহাব। দলিল হিসেবে তিনি আনেন হাসান ইবন আলী (রাঃ)-এর ঘটনা: তিনি চাদর জড়িয়ে একটি জলাশয়ে নেমেছিলেন, আর বলেছিলেন, আমি তাঁদের থেকে আড়াল নিয়েছি যাঁরা আমাকে দেখেন অথচ আমি তাঁদের দেখি না, অর্থাৎ আমার রব ও ফেরেশতারা।"
          },
          {
            "en": "He also answers a question: why would Musa call to a stone as one calls a thinking being? Because, he says, the stone had done what only a thinking being does. Hajar is a vocative whose particle has been dropped, as in Yusufu a'rid an hadha, Yusuf, turn away from this, in 12:29. Thawbi, my garment, is governed by an implied verb, give my garment or leave my garment, left out because the situation makes it plain. Urgency speaks in fragments, and the Arabic keeps them.",
            "bn": "কুরতুবী একটি প্রশ্নের জবাবও দেন: বোধসম্পন্ন কাউকে যেভাবে ডাকা হয়, মূসা পাথরকে সেভাবে ডাকলেন কেন? কারণ, তাঁর মতে, পাথরটা এমন কাজ করেছিল যা কেবল বোধসম্পন্ন কেউই করে। 'হাজার' সম্বোধিত শব্দ, ডাকার অব্যয়টি বাদ পড়েছে, যেমন ১২:২৯ আয়াতে 'ইউসুফু আ'রিদ আন হাযা', ইউসুফ, এ ব্যাপারটা ছেড়ে দাও। আর 'সাওবী', আমার কাপড়, একটি উহ্য ক্রিয়ার কর্ম: আমার কাপড় দাও, কিংবা আমার কাপড় ছাড়ো। অবস্থাই কথাটা বুঝিয়ে দেয়, তাই ক্রিয়াটি বাদ পড়েছে। তাড়াহুড়োর মুহূর্তে মানুষ ভাঙা ভাঙা কথা বলে, আর আরবি বাক্যটি সেই ভাঙা কথাই ধরে রেখেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Wajih, and Where It Counts",
          "bn": "ওয়াজীহ, আর সে মর্যাদার ঠিকানা"
        },
        "p": [
          {
            "en": "The verse closes, wa kana inda-llahi wajiha: and he was, in the sight of Allah, wajih. At-Tabari explains it as a man whose requests Allah grants, with face and rank before Him through his obedience; Ibn Zayd, in at-Tabari, glosses al-wajih in Arab speech as the beloved, the accepted. Al-Baghawi gives the root sense, of generous standing, and reports Ibn Abbas: Musa never asked Allah anything without being given it. Al-Qurtubi defines al-wajih among the Arabs as a person of great worth and high rank.",
            "bn": "আয়াত শেষ হয় এভাবে: ওয়া কানা ইনদাল্লাহি ওয়াজীহা, আর তিনি আল্লাহর কাছে ছিলেন ওয়াজীহ। তাবারীর ব্যাখ্যায় ওয়াজীহ সেই মানুষ, যাঁর চাওয়া আল্লাহ পূরণ করেন, আনুগত্যের কারণে যিনি তাঁর কাছে মুখ ও মর্যাদার অধিকারী। তাবারীতেই ইবন যায়দের ব্যাখ্যা আছে: আরবদের ভাষায় ওয়াজীহ মানে প্রিয় ও গ্রহণযোগ্য। বাগাভী শব্দমূলের অর্থ দেন, সম্মানিত ও মর্যাদাবান, আর ইবন আব্বাসের কথা আনেন: মূসা আল্লাহর কাছে যা চাইতেন তা-ই পেতেন। কুরতুবীর সংজ্ঞায় আরবদের কাছে ওয়াজীহ মানে বিরাট মূল্যের, উঁচু মর্যাদার মানুষ।"
          },
          {
            "en": "Ibn Kathir quotes al-Hasan al-Basri that his prayers were answered, and reports from others of the early generations that he was refused nothing he asked, except the sight of Allah, withheld as Allah willed. Some saw his great standing in his plea for his brother, answered in 19:53: And We granted him, out of Our mercy, his brother Harun as a prophet. Ma'arif al-Qur'an, citing Ibn Kathir, remarks that prophethood is not given on anyone's recommendation.",
            "bn": "ইবন কাসীর হাসান বসরীর কথা উদ্ধৃত করেন: তাঁর দোয়া কবুল হতো। পূর্বসূরিদের আরও কারও কারও কাছ থেকে তিনি আনেন, মূসা যা চেয়েছেন তা-ই পেয়েছেন, কেবল আল্লাহকে দেখার আবেদন ছাড়া, যা আল্লাহ নিজের ইচ্ছায় মঞ্জুর করেননি। কেউ কেউ তাঁর বড় মর্যাদা দেখেছেন ভাইয়ের জন্য করা আবেদনে, যার জবাব ১৯:৫৩ আয়াতে: আর আমি নিজ রহমতে তাকে দান করলাম তার ভাই হারূনকে, নবী করে। মাআরিফুল কুরআন ইবন কাসীরের বরাতে মনে করিয়ে দেয়, কারও সুপারিশে নবুওয়াত দেওয়া হয় না।"
          },
          {
            "en": "As-Sa'di turns the description back on the slanderers: Musa was honoured and brought near by Allah, among the chosen messengers, and still his virtues did not hold them back. Al-Qurtubi records a reading attributed to Ibn Mas'ud, wa kana abdan lillahi wajiha, and quotes Abu Bakr al-Anbari's reply to a man who used it to claim the received text was miscopied: in the sight of Allah fixes where the praise lies, and altering it would strip Musa of the highest praise.",
            "bn": "সা'দী বর্ণনাটাকে অপবাদদাতাদের দিকেই ফিরিয়ে দেন: মূসা আল্লাহর কাছে সম্মানিত ও নৈকট্যপ্রাপ্ত, বাছাই করা রাসূলদের অন্যতম, তবু তাঁর এত গুণ তাদের থামাতে পারেনি। কুরতুবী ইবন মাসঊদের নামে বর্ণিত একটি কিরাআত উল্লেখ করেন: ওয়া কানা আবদান লিল্লাহি ওয়াজীহা। কেউ এটাকে দেখিয়ে দাবি করেছিল যে প্রচলিত পাঠ ভুল লেখা হয়েছে, আর তার জবাবে কুরতুবী আবূ বকর আনবারীর কথা আনেন। আনবারীর যুক্তি, 'আল্লাহর কাছে' কথাটিই প্রশংসার জায়গা নির্দিষ্ট করে দেয়। শব্দটা বদলালে মূসা সবচেয়ে বড় প্রশংসা থেকে বঞ্চিত হতেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Hurt With More Than This",
          "bn": "এর চেয়েও বেশি কষ্ট পেয়েছিলেন"
        },
        "p": [
          {
            "en": "Al-Qurtubi reports from Abu Wa'il that the hurt done to Muhammad ﷺ was a remark about a distribution; al-Baghawi and Ibn Kathir bring the narration, which al-Bukhari records from Abdullah ibn Mas'ud (RA) (3405): \"The Prophet ﷺ made a distribution, and a man said: This is a distribution by which the face of Allah was not sought. I came to the Prophet ﷺ and told him, and he became angry until I saw the anger in his face. Then he said: May Allah have mercy on Musa; he was hurt with more than this, and he was patient.\"",
            "bn": "কুরতুবী আবূ ওয়াইল থেকে বর্ণনা করেন, মুহাম্মাদ ﷺ-কে দেওয়া কষ্ট ছিল একটি বণ্টন নিয়ে কারও মন্তব্য। বাগাভী ও ইবন কাসীর সেই বর্ণনাটি আনেন, আর বুখারী তা আবদুল্লাহ ইবন মাসঊদ (রাঃ) থেকে বর্ণনা করেছেন (৩৪০৫): \"নবী ﷺ কিছু জিনিস বণ্টন করলেন। এক লোক বলল: এ এমন বণ্টন, যাতে আল্লাহর সন্তুষ্টি চাওয়া হয়নি। আমি নবী ﷺ-এর কাছে এসে তাঁকে জানালাম। তিনি এত রাগ করলেন যে আমি তাঁর চেহারায় রাগ দেখতে পেলাম। তারপর বললেন: আল্লাহ মূসার উপর রহম করুন। তাঁকে এর চেয়েও বেশি কষ্ট দেওয়া হয়েছিল, আর তিনি সবর করেছিলেন।\""
          },
          {
            "en": "Ibn Kathir says both Sahihs carry it. Al-Qurtubi also records from an-Naqqash that the hurt was people saying Zayd ibn Muhammad, a matter the surah settles in 33:5 and 33:40. Ibn Kathir adds a second line through Imam Ahmad, with shorter forms in Abu Dawud and at-Tirmidhi, and at-Tirmidhi calls one of his routes gharib; it is mentioned here, not quoted. None of the commentators read here makes the distribution the occasion of the verse's revelation.",
            "bn": "ইবন কাসীর বলেন, দুই সহীহ গ্রন্থেই এটি আছে। কুরতুবী নাক্কাশ থেকে আরও উল্লেখ করেন, কষ্টটা ছিল লোকের মুখে 'যায়দ ইবন মুহাম্মাদ' বলা, যে বিষয়ের মীমাংসা সূরাটি করেছে ৩৩:৫ ও ৩৩:৪০ আয়াতে। ইবন কাসীর ইমাম আহমাদের মাধ্যমে আরেকটি সূত্র আনেন। আবূ দাঊদ ও তিরমিযীতে তার সংক্ষিপ্ত রূপ আছে, আর তিরমিযী তাঁর একটি সূত্রকে গরীব বলেছেন। এখানে শুধু তার উল্লেখ রইল, উদ্ধৃতি নয়। এখানে পড়া কোনো তাফসীরকার বণ্টনের ঘটনাকে আয়াত নাযিলের উপলক্ষ বলেননি।"
          },
          {
            "en": "Look at what the narration records of how the Prophet ﷺ bore the hurt. The anger showed in his face; then he turned to Musa, asked Allah's mercy for him, and named his patience. It records no word thrown back at the speaker. The verse forbids the believers to be those who wound; the narration shows how the wounded carry it, taking comfort from a prophet who was slandered and then cleared by Allah.",
            "bn": "বর্ণনাটি দেখায়, নবী ﷺ কষ্টটা কীভাবে বহন করেছিলেন। রাগ তাঁর চেহারায় ফুটে উঠেছিল। তারপর তিনি মূসার দিকে মন ফেরালেন, তাঁর জন্য আল্লাহর রহমত চাইলেন, আর তাঁর সবরের কথা বললেন। বক্তার দিকে পাল্টা কোনো কথা ছুড়ে দেওয়ার উল্লেখ বর্ণনায় নেই। আয়াত মু'মিনদের নিষেধ করে আঘাতকারী হতে, আর বর্ণনা দেখায় আঘাত পাওয়া মানুষ সেটা কীভাবে বয়ে নেয়: সান্ত্বনা খোঁজে এমন এক নবীর দৃষ্টান্তে, যাঁকে অপবাদ দেওয়া হয়েছিল, পরে আল্লাহ নির্দোষ প্রমাণ করেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Leaving the Clearing to Allah",
          "bn": "নির্দোষ প্রমাণের ভার আল্লাহর"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what some of the Children of Israel said about Musa (AS) in his own time, and the hadith itself says those of them who hurt him. It licenses nothing against any living Jewish person or community, and gives no one a warrant to speak of a people as the slanderers spoke of a prophet. Its warning is addressed to the believers, about their own tongues.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে, মূসা (আঃ)-এর নিজের যুগে বনী ইসরাঈলের কিছু লোক তাঁর সম্পর্কে কী বলেছিল। হাদীসটিও বলে, তাদের মধ্যে যারা তাঁকে কষ্ট দিয়েছিল। আজকের কোনো জীবিত ইহুদি ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কিছুই করার অনুমতি এ আয়াত দেয় না। কোনো জাতি সম্পর্কে সেভাবে কথা বলারও অধিকার দেয় না, যেভাবে অপবাদদাতারা একজন নবী সম্পর্কে বলেছিল। এর সতর্কবাণী মু'মিনদের প্রতি, তাদের নিজেদের জিহ্বা নিয়ে।"
          },
          {
            "en": "Read whole, the verse holds three things together. A man's modesty was taken for a hidden defect, and a guess spread as talk. The hurt was real, and the clearing came from Allah, by His means and at His time. And Musa's standing never rested on what they said: he was wajih with Allah before the stone moved and after it stopped. The next verse, 33:70, turns the warning into a command, to have taqwa of Allah and to speak a word that is straight.",
            "bn": "পুরো আয়াতটি একসঙ্গে তিনটি কথা ধরে রাখে। একজন মানুষের লজ্জাশীলতাকে লুকানো খুঁত ভেবে নেওয়া হয়েছিল, আর একটা আন্দাজ মুখে মুখে ছড়িয়ে পড়েছিল। কষ্টটা ছিল সত্যিকারের, আর নির্দোষ প্রমাণ এসেছিল আল্লাহর কাছ থেকে, তাঁর উপায়ে, তাঁর সময়ে। আর মূসার মর্যাদা কখনো তাদের কথার উপর নির্ভর করেনি। পাথর নড়ার আগেও তিনি আল্লাহর কাছে ওয়াজীহ ছিলেন, পাথর থামার পরেও। পরের আয়াত, ৩৩:৭০, সতর্কবাণীকে হুকুমে বদলে দেয়: আল্লাহর তাকওয়া অবলম্বন করো, আর সোজা, সঠিক কথা বলো।"
          }
        ]
      }
    ]
  },
  "33:70": {
    "sections": [
      {
        "h": {
          "en": "Straight After Musa's Clearing",
          "bn": "মূসা (আঃ)-এর নির্দোষ ঘোষণার পর"
        },
        "p": [
          {
            "en": "The verse opens with the same call as the one before it: ya ayyuha-lladhina amanu, O you who believe. Its eight Arabic words hold two commands, ittaqu-llah, have taqwa of Allah, and qulu qawlan sadida, say a word that is sadid. What comes just before matters. In 33:69 the call warned believers not to be like those who harmed Musa (AS), and said that Allah cleared him of what they said and that he was held in honour with Allah. A warning about wounding talk is followed at once by a command about upright talk.",
            "bn": "আয়াতটি শুরু হয়েছে আগের আয়াতের সেই একই ডাক দিয়ে: ইয়া আইয়্যুহাল্লাযীনা আমানূ, হে মুমিনগণ। আরবি আটটি শব্দে দুটি আদেশ। একটি ইত্তাকুল্লাহ, আল্লাহর তাকওয়া অবলম্বন করো। অন্যটি কূলূ কাওলান সাদীদা, সাদীদ কথা বলো। ঠিক আগে কী আছে, সেটা গুরুত্বপূর্ণ। ৩৩:৬৯ আয়াতে একই ডাক দিয়ে মুমিনদের সাবধান করা হয়েছিল, তোমরা তাদের মতো হয়ো না যারা মূসা (আঃ)-কে কষ্ট দিয়েছিল। আল্লাহ তাঁকে তাদের কথা থেকে নির্দোষ প্রমাণ করেছিলেন, আর তিনি ছিলেন আল্লাহর কাছে সম্মানিত। আঘাত করা কথার ব্যাপারে সতর্কবাণীর পরপরই এল সোজা কথার আদেশ।"
          },
          {
            "en": "Ma'arif al-Qur'an, just before turning to this verse, recalls how that clearing came: by a miracle in which a rock ran off with Musa's clothes, absolving him before his people of the blame they had imputed. Al-Bukhari, in his commentary chapter, records from Abu Hurayrah (RA) that the Messenger of Allah ﷺ said: \"Musa was a shy man, and that is what the statement of Allah means: O you who believe, be not like those who annoyed Musa, but Allah proved his innocence of that which they alleged, and he was honourable in Allah's sight.\" Al-Bukhari placed it in his Sahih, which is its grading.",
            "bn": "মাআরিফুল কুরআন এই আয়াতে আসার ঠিক আগে মনে করিয়ে দেয়, সেই নির্দোষ প্রমাণ কীভাবে এসেছিল। এসেছিল এক মুজিযার মাধ্যমে: একটি পাথর মূসা (আঃ)-এর কাপড় নিয়ে ছুটে পালিয়েছিল, ফলে তাঁর কওম তাঁর উপর যে দোষ চাপিয়েছিল, তাদের সামনেই তিনি তা থেকে মুক্ত প্রমাণিত হলেন। ইমাম বুখারী তাঁর তাফসীর অধ্যায়ে আবু হুরাইরা (রাঃ) থেকে বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: \"মূসা ছিলেন লাজুক মানুষ। আল্লাহর এই বাণীর অর্থ সেটাই: হে মুমিনগণ, তোমরা তাদের মতো হয়ো না যারা মূসাকে কষ্ট দিয়েছিল; অতঃপর তারা যা বলেছিল আল্লাহ তা থেকে তাঁকে নির্দোষ প্রমাণ করলেন, আর তিনি ছিলেন আল্লাহর কাছে মর্যাদাবান।\" বুখারী হাদীসটি তাঁর সহীহ গ্রন্থে রেখেছেন, সেটাই এর মান।"
          }
        ]
      },
      {
        "h": {
          "en": "Taqwa Before the Tongue",
          "bn": "জিভের আগে তাকওয়া"
        },
        "p": [
          {
            "en": "At-Tabari reads the address as a call to those who affirmed the truth of Allah and His Messenger, and the first command as a warning with its reason attached: fear Allah lest you disobey Him and so deserve His punishment. The Muyassar unpacks the command into two movements, act in obedience to Him and keep away from disobeying Him, for the same reason. Its address is wider by one clause: those who believed in Allah and His Messenger and acted by His law. In both readings, faith is what the command presumes, not what it creates.",
            "bn": "তাবারীর মতে এই ডাক তাদের প্রতি, যারা আল্লাহ ও তাঁর রাসূলকে সত্য বলে মেনে নিয়েছে। প্রথম আদেশটি তাঁর কাছে কারণসহ এক সতর্কবাণী: আল্লাহকে ভয় করো, যাতে তাঁর নাফরমানি করে তোমরা তাঁর শাস্তির উপযুক্ত না হয়ে পড়ো। মুয়াসসার আদেশটিকে দুই ভাগে খুলে বলে: তাঁর আনুগত্যের কাজ করো, আর তাঁর নাফরমানি থেকে দূরে থাকো, একই কারণে। তার সম্বোধনে একটি কথা বেশি আছে: যারা আল্লাহ ও তাঁর রাসূলকে বিশ্বাস করেছে এবং তাঁর শরীয়ত অনুযায়ী আমল করেছে। দুই ব্যাখ্যাতেই ঈমান আগে থেকেই ধরে নেওয়া। আদেশ ঈমান তৈরি করে না, ঈমানের উপর দাঁড়িয়ে কথা বলে।"
          },
          {
            "en": "Ibn Kathir gives taqwa an inward measure: Allah commands His believing servants to fear Him and to worship Him as one who, as it were, sees Him. As-Sa'di sets its range: taqwa in all their states, in private and in public. He then notes that the verse singles out one part of that taqwa and urges it by name, which is the straight word. The structure matters for the reader. Speech here is not a second subject set beside taqwa. On as-Sa'di's reading it is a portion of taqwa, given a command of its own.",
            "bn": "ইবন কাসীর তাকওয়ার একটি ভেতরের মাপ দেন। আল্লাহ তাঁর মুমিন বান্দাদের আদেশ করছেন তাঁকে ভয় করতে, আর এমনভাবে ইবাদত করতে যেন তারা তাঁকে দেখছে। সা'দী দেন তাকওয়ার পরিধি: সব অবস্থায়, গোপনে ও প্রকাশ্যে। তারপর তিনি লক্ষ করেন, আয়াতটি সেই তাকওয়ার একটি অংশকে আলাদা করে নাম ধরে উৎসাহ দিয়েছে। সেটি হলো সঠিক কথা। পাঠকের জন্য এই গঠনটা জরুরি। এখানে কথা তাকওয়ার পাশে রাখা আলাদা কোনো বিষয় নয়। সা'দীর ব্যাখ্যায় কথা তাকওয়ারই একটি অংশ, যাকে আলাদা একটি আদেশ দেওয়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Arrow Aimed True",
          "bn": "লক্ষ্যভেদী তীর"
        },
        "p": [
          {
            "en": "Ibn Kathir defines qawl sadid in one line: mustaqim, straight, with no crookedness in it and no deviation. Al-Qurtubi opens with two words, qasd and haqq, speech that holds to its course and is true, and later gives the word's origin: it is taken from tasdid as-sahm, aiming the arrow so that it strikes the target. The image is his, and it suits the first gloss. A straight word goes where it was sent. It neither falls short of the truth nor flies past it into exaggeration.",
            "bn": "ইবন কাসীর কাওলে সাদীদের সংজ্ঞা দেন একটিমাত্র লাইনে: মুস্তাকীম, সোজা, যাতে কোনো বক্রতা নেই, কোনো বিচ্যুতি নেই। কুরতুবী শুরু করেন দুটি শব্দ দিয়ে, কাসদ ও হক: এমন কথা যা নিজের পথ ধরে চলে এবং সত্য। পরে তিনি শব্দটির উৎসও বলেন। এটি এসেছে তাসদীদুস সাহম থেকে, অর্থাৎ তীর এমনভাবে তাক করা যাতে নিশানায় লাগে। উপমাটি তাঁর, আর তা প্রথম ব্যাখ্যার সঙ্গে খাপ খায়। সোজা কথা সেখানেই পৌঁছায় যেখানে তাকে পাঠানো হয়েছে। সত্যের আগে থেমে যায় না, আবার বাড়াবাড়ি করে তা ছাড়িয়েও যায় না।"
          },
          {
            "en": "At-Tabari pairs each quality with its opposite: qasid ghayr ja'ir, on course and not swerving, and haqq ghayr batil, true and not false. Ma'arif al-Qur'an lists what exegetes have said the word means, the truth, straight, correct, and reports that Ibn Kathir, quoting all of these, calls them all true. It then argues that the Qur'an chose sadid rather than sadiq, truthful, or mustaqim, straight, because this one word holds all those qualities of ideal speech within itself. The single adjective is doing the work of several.",
            "bn": "তাবারী প্রতিটি গুণের পাশে তার বিপরীতটা রাখেন: কাসিদ গাইরু জাইর, পথে স্থির, বিপথগামী নয়; হক্কুন গাইরু বাতিল, সত্য, মিথ্যা নয়। মাআরিফুল কুরআন মুফাসসিরদের দেওয়া অর্থগুলো একত্র করে: সত্য, সোজা, সঠিক। সে জানায়, ইবন কাসীর এগুলো সব উদ্ধৃত করে বলেছেন, সবগুলোই ঠিক। তারপর মাআরিফুল কুরআনের যুক্তি, কুরআন সাদিক (সত্যবাদী) বা মুস্তাকীম (সোজা) না বলে সাদীদ বেছে নিয়েছে, কারণ আদর্শ কথার এই সব গুণ এই একটি শব্দের মধ্যেই আছে। একটি বিশেষণ এখানে কয়েকটির কাজ করছে।"
          },
          {
            "en": "The arrow image also explains why the early glosses differ without contradicting one another. Truth, justice, correctness and rightness are different ways of describing a hit. A report can strike the facts and still miss fairness; a fair verdict can be correct in substance and still be phrased so that it wounds. Sadid asks for the whole hit at once. That is a high standard, and the verse places it inside taqwa, where a person answers to Allah for the aim as well as the words.",
            "bn": "তীরের উপমা আরও একটা জিনিস বুঝিয়ে দেয়: প্রথম যুগের ব্যাখ্যাগুলো কেন আলাদা, অথচ পরস্পরবিরোধী নয়। সত্য, ন্যায়, সঠিকতা, যথার্থতা: এগুলো নিশানায় লাগার ভিন্ন ভিন্ন বর্ণনা। কোনো খবর তথ্যে ঠিক হয়েও ইনসাফ থেকে সরে যেতে পারে। কোনো ন্যায্য রায় মূল কথায় ঠিক হয়েও এমনভাবে বলা হতে পারে যে তা আঘাত করে। সাদীদ চায় পুরো লক্ষ্যভেদ, একসঙ্গে। মাপকাঠিটা উঁচু। আর আয়াত তাকে রেখেছে তাকওয়ার ভেতরে, যেখানে মানুষ শুধু শব্দের জন্য নয়, নিশানার জন্যও আল্লাহর কাছে জবাবদিহি করে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the First Readers Heard",
          "bn": "পূর্বসূরিরা যা শুনেছিলেন"
        },
        "p": [
          {
            "en": "Behind the definitions stand the early authorities, and their answers differ in emphasis. At-Tabari, with his chains, gives Mujahid's: sadad, rightness. He gives al-Kalbi's: sidq, truthfulness, and al-Baghawi reports the same word from al-Hasan. Ibn Abbas, in the reports of both al-Qurtubi and al-Baghawi, said sawab, what is correct. Qatada, in at-Tabari and al-Baghawi, said 'adl, justice, and at-Tabari preserves his explanation: he meant it in a person's speech and in all his conduct, adding that sadid is truthfulness.",
            "bn": "সংজ্ঞাগুলোর পেছনে আছেন প্রথম যুগের আলিমরা, আর তাঁদের উত্তরে জোর পড়েছে ভিন্ন ভিন্ন জায়গায়। তাবারী নিজের সনদে মুজাহিদের কথা আনেন: সাদাদ, অর্থাৎ যথার্থতা। কালবীর কথা আনেন: সিদক, সত্যবাদিতা। বাগাভী একই শব্দ বর্ণনা করেন হাসান থেকে। কুরতুবী ও বাগাভী দুজনের বর্ণনায় ইবন আব্বাস (রাঃ) বলেছেন: সাওয়াব, যা সঠিক। তাবারী ও বাগাভীর বর্ণনায় কাতাদা বলেছেন: আদল, ন্যায়। তাবারী তাঁর ব্যাখ্যাটিও রেখে দিয়েছেন। কাতাদার মতে এটা মানুষের কথায় এবং তার সব কাজে প্রযোজ্য। সঙ্গে তিনি বলেন, সাদীদ মানে সত্য।"
          },
          {
            "en": "Ikrima gave the answer furthest from the others: say la ilaha illa-llah. At-Tabari and al-Baghawi report it from him, and al-Qurtubi reports it from Ikrima and, in a second report, from Ibn Abbas as well. Read that way, the straightest of all words is the testimony of tawhid, and every other straight word stands on it. None of the three commentators sets this reading against the others. Al-Qurtubi, as the next section shows, folds every one of these readings into a single general meaning.",
            "bn": "ইকরিমার উত্তর বাকিদের থেকে সবচেয়ে দূরে: বলো, লা ইলাহা ইল্লাল্লাহ। তাবারী ও বাগাভী তাঁর থেকে এটি বর্ণনা করেন। কুরতুবী বর্ণনা করেন ইকরিমা থেকে, আর আরেক বর্ণনায় ইবন আব্বাস (রাঃ) থেকেও। এভাবে পড়লে সবচেয়ে সোজা কথা হলো তাওহীদের সাক্ষ্য, আর বাকি সব সোজা কথা দাঁড়িয়ে আছে তার উপর। তিনজন মুফাসসিরের কেউই এই ব্যাখ্যাকে অন্যগুলোর বিরুদ্ধে দাঁড় করাননি। পরের অংশে দেখা যাবে, কুরতুবী এই সবগুলো ব্যাখ্যাকে একটি সাধারণ অর্থের ভেতরে জায়গা দিয়েছেন।"
          },
          {
            "en": "Al-Qurtubi adds three more readings under the formula it is said. Qawl sadid is speech whose outward matches its inward. It is speech by which only the face of Allah is intended. It is the word that makes peace between two people who are quarrelling. These move the straightness from the sentence to the speaker and to what the sentence does. A statement can be accurate and still crooked, if the heart behind it means something else, or if it is said for an audience other than Allah.",
            "bn": "কুরতুবী 'বলা হয়' কথাটির অধীনে আরও তিনটি ব্যাখ্যা যোগ করেন। কাওলে সাদীদ সেই কথা, যার বাইরের রূপ ভেতরের সঙ্গে মেলে। সেই কথা, যা দিয়ে কেবল আল্লাহর সন্তুষ্টিই উদ্দেশ্য। সেই কথা, যা ঝগড়ায় লিপ্ত দুজনের মধ্যে মীমাংসা করে দেয়। এই ব্যাখ্যাগুলো সোজা হওয়ার গুণকে বাক্য থেকে সরিয়ে নিয়ে যায় বক্তার দিকে, আর বাক্যটি কী কাজ করে তার দিকে। একটা কথা তথ্যে নির্ভুল হয়েও বাঁকা হতে পারে। হতে পারে পেছনের মন অন্য কিছু চাইছে, কিংবা কথাটা বলা হচ্ছে আল্লাহ ছাড়া অন্য কোনো শ্রোতার জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Words About the Messenger",
          "bn": "রাসূল ﷺ-কে নিয়ে কথা"
        },
        "p": [
          {
            "en": "On the reach of the command, the commentators differ. At-Tabari reads it from the context: say about the Messenger of Allah and the believers a word that is on course and true. Al-Qurtubi reports from Qatada and Muqatil a narrower reading still: speak straight in the matter of Zaynab and Zayd, which the surah treats in 33:37, and do not ascribe to the Prophet what is not lawful. Al-Qurtubi also observes that the verse's apparent sense points to the opposite of the harm that had been said against the Messenger and the believers.",
            "bn": "আদেশটি কতদূর পর্যন্ত যায়, এ নিয়ে মুফাসসিরদের মত ভিন্ন। তাবারী প্রসঙ্গ থেকে পড়েন: রাসূলুল্লাহ ﷺ ও মুমিনদের সম্পর্কে এমন কথা বলো, যা পথে স্থির এবং সত্য। কুরতুবী কাতাদা ও মুকাতিল থেকে আরও সংকীর্ণ এক ব্যাখ্যা বর্ণনা করেন: যায়নাব ও যায়দের বিষয়ে সোজা কথা বলো, যে প্রসঙ্গ সূরাটি ৩৩:৩৭ আয়াতে এনেছে, আর নবী ﷺ-এর প্রতি এমন কিছু আরোপ কোরো না যা হালাল নয়। কুরতুবী আরও বলেন, আয়াতের বাহ্যিক অর্থ ইঙ্গিত করে সেই কষ্টদায়ক কথার বিপরীতের দিকে, যা রাসূল ﷺ ও মুমিনদের নিয়ে বলা হয়েছিল।"
          },
          {
            "en": "The other reading is general. The Muyassar says: speak in all your states and affairs a straight word, agreeing with what is right, free of lying and falsehood. Al-Qurtubi himself, after listing the narrow readings, states that the straight word encompasses all good things and is general across everything mentioned and beyond it. Qatada appears on both sides, general in at-Tabari's report and specific in al-Qurtubi's. One reading stresses the occasion, talk against the Prophet ﷺ and the believers; the other stresses the reach of the wording. Both stand here, as the commentators left them.",
            "bn": "অন্য ব্যাখ্যাটি সাধারণ। মুয়াসসার বলে: তোমাদের সব অবস্থায়, সব কাজে সোজা কথা বলো, যা সঠিকের সঙ্গে মেলে এবং মিথ্যা ও বাতিল থেকে মুক্ত। সংকীর্ণ ব্যাখ্যাগুলো উল্লেখ করার পর কুরতুবী নিজেও বলেন, সোজা কথা সব কল্যাণকে শামিল করে। উল্লিখিত সব কিছুতে এবং তার বাইরেও তা সাধারণ। কাতাদাকে দুই দিকেই পাওয়া যায়: তাবারীর বর্ণনায় সাধারণ অর্থে, কুরতুবীর বর্ণনায় নির্দিষ্ট অর্থে। একটি ব্যাখ্যা জোর দেয় প্রসঙ্গের উপর, অর্থাৎ নবী ﷺ ও মুমিনদের বিরুদ্ধে কথার উপর। অন্যটি জোর দেয় শব্দের ব্যাপকতার উপর। মুফাসসিররা যেভাবে রেখে গেছেন, দুটিই এখানে সেভাবে রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "Correct, or Nearest to It",
          "bn": "সঠিক, নয়তো তার কাছাকাছি"
        },
        "p": [
          {
            "en": "As-Sa'di defines the straight word as speech that agrees with what is right, or comes close to it when certainty cannot be had. That second clause is generous to ordinary speakers, who often cannot be sure. He then lists where such speech lives: recitation, dhikr, enjoining good and forbidding wrong, learning knowledge and teaching it, striving to reach what is right in questions of knowledge, and taking every path and every means that leads there. On his reading, straight speech includes the effort to find out before speaking.",
            "bn": "সা'দীর সংজ্ঞায় সোজা কথা হলো যা সঠিকের সঙ্গে মেলে, আর নিশ্চিত হওয়া সম্ভব না হলে যা সঠিকের কাছাকাছি থাকে। দ্বিতীয় অংশটা সাধারণ মানুষের জন্য বড় ছাড়, কারণ অনেক সময় তারা নিশ্চিত হতে পারে না। এরপর তিনি গুনে দেন এমন কথার জায়গাগুলো: তিলাওয়াত, জিকির, সৎকাজের আদেশ ও অসৎকাজে নিষেধ, ইলম শেখা ও শেখানো, ইলমের প্রশ্নে সঠিকটায় পৌঁছানোর আগ্রহ, আর সেখানে পৌঁছে দেয় এমন প্রতিটি পথ ও উপায় ধরা। তাঁর ব্যাখ্যা অনুযায়ী, বলার আগে জেনে নেওয়ার চেষ্টাও সোজা কথার অংশ।"
          },
          {
            "en": "He closes with manner. Among the straight word, he writes, is gentleness and softness of speech in addressing people, and speech that carries sincere counsel and points to what is best. Ma'arif al-Qur'an quotes a similar definition from Ruh al-Bayan, crediting Kashifi: qawl sadid is saying what is true, with no trace of falsehood; correct, with no trace of error; the right thing, not jest or idle fun; and spoken softly, not harshly. Both definitions end in the same place. A true word delivered harshly has missed part of its target.",
            "bn": "শেষে তিনি আসেন বলার ধরনে। তিনি লেখেন, মানুষের সঙ্গে কথায় নম্রতা ও কোমলতা সোজা কথারই অংশ। তেমনি সেই কথাও, যাতে আন্তরিক নসিহত থাকে এবং যা সবচেয়ে ভালোটার দিকে দেখিয়ে দেয়। মাআরিফুল কুরআন রূহুল বায়ান থেকে কাছাকাছি একটি সংজ্ঞা উদ্ধৃত করে, কাশিফীর নামে: কাওলে সাদীদ এমন কথা, যা সত্য, তাতে মিথ্যার লেশ নেই; সঠিক, তাতে ভুলের লেশ নেই; যথাযথ, তা ঠাট্টা বা তামাশা নয়; আর নরম সুরে বলা, কর্কশভাবে নয়। দুই সংজ্ঞাই শেষ হয় একই জায়গায়। সত্য কথাও কঠোরভাবে বললে তার নিশানার একটা অংশ ফসকে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Commands, Two Gifts",
          "bn": "দুই আদেশ, দুই উপহার"
        },
        "p": [
          {
            "en": "The next verse completes the sentence. Ibn Kathir, whose abridged commentary takes 33:70 and 33:71 together, reads them as command and promise: if the believers keep taqwa and speak straight, Allah will reward them by setting their deeds right and forgiving their sins. Two commands, then two gifts. He explains the first gift as enabling them to do righteous deeds, and the second as forgiveness of their past sins; for sins they may commit later, he says, Allah will inspire them to repent. The forgiveness reaches forward as well as back.",
            "bn": "পরের আয়াতটি কথাটা পূর্ণ করে। ইবন কাসীরের সংক্ষিপ্ত তাফসীর ৩৩:৭০ ও ৩৩:৭১ একসঙ্গে আলোচনা করে, আর দুটিকে পড়ে আদেশ ও প্রতিশ্রুতি হিসেবে। মুমিনরা যদি তাকওয়া রাখে আর সোজা কথা বলে, আল্লাহ তার প্রতিদানে তাদের আমল শুধরে দেবেন এবং গুনাহ মাফ করবেন। দুই আদেশের পর দুই উপহার। প্রথম উপহারের ব্যাখ্যা তিনি দেন এভাবে: নেক আমল করার তাওফীক দেওয়া। দ্বিতীয়টি অতীতের গুনাহ মাফ। আর ভবিষ্যতে যে গুনাহ তারা করতে পারে, সেগুলোর ব্যাপারে আল্লাহ তাদের তওবার প্রেরণা দেবেন। মাগফিরাত তাই পেছনের দিকেও যায়, সামনের দিকেও।"
          },
          {
            "en": "The verse then widens: whoever obeys Allah and His Messenger has attained a great success. Ibn Kathir explains that success as being saved from the Fire and enjoying everlasting delight. Ma'arif al-Qur'an renders the first gift as Allah will correct your deeds for your benefit. Why should speech, of all things, carry this promise? The commentaries on 33:70 do not explain it, but Ma'arif al-Qur'an does so on the next verse, and the reflection on 33:71 sets out its answer. What the two verses themselves show is the order: the believer is asked to set a word straight, and Allah undertakes to set the deeds straight.",
            "bn": "এরপর আয়াতটি আরও বিস্তৃত হয়: যে আল্লাহ ও তাঁর রাসূলের আনুগত্য করে, সে মহাসাফল্য লাভ করেছে। ইবন কাসীর এই সাফল্যের ব্যাখ্যা দেন জাহান্নাম থেকে মুক্তি আর চিরস্থায়ী নিয়ামত ভোগ দিয়ে। মাআরিফুল কুরআন প্রথম উপহারের অনুবাদ করে: আল্লাহ তোমাদের কল্যাণে তোমাদের আমল ঠিক করে দেবেন। এত কিছুর মধ্যে কথাকেই কেন এই প্রতিশ্রুতির সঙ্গে জোড়া হলো? ৩৩:৭০ আয়াতের তাফসীরগুলোতে এর ব্যাখ্যা নেই। তবে মাআরিফুল কুরআন পরের আয়াতে গিয়ে তা দিয়েছে, আর সেই উত্তর আছে ৩৩:৭১ আয়াতের আলোচনায়। দুই আয়াত নিজেরা যা দেখায় তা হলো ক্রম: বান্দাকে বলা হচ্ছে কথা সোজা করতে, আর আমল সোজা করার দায়িত্ব আল্লাহ নিজে নিচ্ছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Just Before the Trust",
          "bn": "আমানতের ঠিক আগে"
        },
        "p": [
          {
            "en": "No hadith is attached to this verse in the commentaries consulted here, so none is quoted. The verse does not need one to be practical. Before repeating a report, it asks whether the word is true or only interesting. Before a promise, whether it is sized to what will actually be done. In a dispute, whether the sentence aims at the problem or at the person. As-Sa'di's clause about coming close when certainty fails gives one more check: have I tried to find out, or have I only assumed?",
            "bn": "এখানে দেখা তাফসীরগুলোতে এই আয়াতের সঙ্গে কোনো হাদীস যুক্ত নেই, তাই কোনো হাদীস উদ্ধৃত করা হলো না। বাস্তব জীবনে কাজে লাগাতে আয়াতটির হাদীসের দরকারও পড়ে না। কোনো খবর ছড়ানোর আগে আয়াত জিজ্ঞেস করে: কথাটা কি সত্য, নাকি শুধু মুখরোচক? কথা দেওয়ার আগে: যতটুকু সত্যিই করব, কথাটা কি সেই মাপে? ঝগড়ার সময়: এই কথার নিশানা কি সমস্যাটা, নাকি মানুষটা? নিশ্চিত না হলে সঠিকের কাছাকাছি থাকার যে কথা সা'দী বলেছেন, তা থেকে আরও একটি প্রশ্ন আসে: আমি কি জানার চেষ্টা করেছি, নাকি শুধু ধরে নিয়েছি?"
          },
          {
            "en": "Then the surah turns, in 33:72, to the trust offered to the heavens, the earth and the mountains, which they declined and the human being carried. This verse stands just before it, and just after a warning about words that wounded a prophet. Read in that place, taqwa and the straight word look like the daily form of carrying what was accepted: one sentence at a time, aimed and true, said gently where it can be, with the promise of 33:71 standing behind each one.",
            "bn": "এরপর ৩৩:৭২ আয়াতে সূরাটি আসে আমানতের কথায়। সেই আমানত পেশ করা হয়েছিল আসমান, জমিন আর পাহাড়ের কাছে। তারা তা বহন করতে অস্বীকার করল, আর মানুষ তা বহন করল। আমাদের আয়াতটি দাঁড়িয়ে আছে ঠিক তার আগে, আর একজন নবীকে আঘাত করা কথার সতর্কবাণীর ঠিক পরে। এই জায়গায় রেখে পড়লে তাকওয়া আর সোজা কথাকে মনে হয় সেই গ্রহণ করা আমানত বহনের প্রতিদিনের রূপ। এক এক করে প্রতিটি বাক্য, নিশানায় তাক করা আর সত্য, যতটা পারা যায় নরম করে বলা। আর প্রতিটি বাক্যের পেছনে দাঁড়িয়ে থাকে ৩৩:৭১ আয়াতের প্রতিশ্রুতি।"
          }
        ]
      }
    ]
  },
  "33:71": {
    "sections": [
      {
        "h": {
          "en": "What Two Commands Bring",
          "bn": "দুই আদেশের পর যা আসে"
        },
        "p": [
          {
            "en": "The sentence that began in 33:70 is finished here. There the believers were told to fear Allah and speak a straight word; here they are told what follows. Yuslih lakum a'malakum: He will set your deeds right for you. Wa-yaghfir lakum dhunubakum: and He will forgive you your sins. The Muyassar joins the verses with a plain condition: if you fear Allah and say a straight word, Allah sets your deeds right for you and forgives your sins.",
            "bn": "৩৩:৭০ আয়াতে যে কথা শুরু হয়েছিল, তা এখানে এসে পূর্ণ হলো। সেখানে মুমিনদের বলা হয়েছিল আল্লাহকে ভয় করতে আর সোজা কথা বলতে। তাতে কী হবে, সেটা বলা হচ্ছে এখানে। ইউসলিহ লাকুম আ'মালাকুম: তিনি তোমাদের জন্য তোমাদের আমল শুধরে দেবেন। ওয়া ইয়াগফির লাকুম যুনূবাকুম: আর তোমাদের গুনাহ মাফ করে দেবেন। মুয়াসসার আয়াত দুটিকে জোড়ে সোজা এক শর্ত দিয়ে: তোমরা আল্লাহকে ভয় করলে আর সোজা কথা বললে আল্লাহ তোমাদের আমল শুধরে দেন এবং গুনাহ মাফ করে দেন।"
          },
          {
            "en": "Al-Qurtubi calls this a promise. Allah, he writes, has promised to repay straight speech with the setting right of deeds and the forgiving of sins, and he adds a short remark: that is enough for you as a degree, an elevation and a standing. The word lakum, for you, comes twice in the Arabic, beside the deeds and again beside the sins. The gift is for the very people who were commanded, and it reaches both what they do and what they have done wrong.",
            "bn": "কুরতুবী একে বলেন প্রতিশ্রুতি। তিনি লেখেন, আল্লাহ ওয়াদা করেছেন, সোজা কথার প্রতিদান দেবেন আমল শুধরে দিয়ে আর গুনাহ মাফ করে। তারপর ছোট একটি মন্তব্য জুড়ে দেন: মর্যাদা, উচ্চতা ও অবস্থান হিসেবে এটুকুই তোমার জন্য যথেষ্ট। আরবিতে লাকুম, অর্থাৎ তোমাদের জন্য, শব্দটি এসেছে দুইবার। একবার আমলের পাশে, আবার গুনাহের পাশে। যাদের আদেশ করা হয়েছে, উপহারও তাদেরই জন্য। তাদের কাজ আর তাদের অপরাধ, দুটোই এর আওতায় পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "How a Deed Is Mended",
          "bn": "আমল কীভাবে শুধরায়"
        },
        "p": [
          {
            "en": "What does it mean for Allah to set a deed right? At-Tabari answers with guidance: fear Allah and say what is right, and He will grant you success in righteous deeds, and so set your deeds right. Ibn Kathir says it in fewer words: He enables them to do righteous deeds. On this reading the gift comes ahead of the deed. Good works are opened to a person, and the repair shows in what he is now able to do.",
            "bn": "আল্লাহ আমল শুধরে দেবেন, এর মানে কী? তাবারীর উত্তর তাওফীক: আল্লাহকে ভয় করো, সঠিক কথা বলো, তিনি তোমাদের নেক আমলের তাওফীক দেবেন, আর এভাবেই তোমাদের আমল শুধরে দেবেন। ইবন কাসীর আরও অল্প কথায় বলেন: তিনি তাদের নেক আমল করার তাওফীক দেন। এ ব্যাখ্যায় উপহারটা আসে আমলের আগে। মানুষের সামনে নেক কাজের পথ খুলে যায়। আগে যা পারত না, এখন তা পারে, আর তাতেই বোঝা যায় শুধরানো শুরু হয়েছে।"
          },
          {
            "en": "Al-Baghawi reports two early answers that look at the deed once it is done. Ibn 'Abbas (RA) said: He accepts your good deeds. Muqatil said: He purifies your deeds. Here the works already exist, and what they need is to be received, or to be made clean. At-Tabari spoke of being led to the deed; these speak of what becomes of it with Allah. Al-Baghawi sets the sayings side by side and does not choose between them.",
            "bn": "বাগাভী প্রথম যুগের দুটি উত্তর আনেন, যেখানে দৃষ্টি পড়ে করা হয়ে যাওয়া আমলের দিকে। ইবন আব্বাস (রাঃ) বলেছেন: তিনি তোমাদের নেকিগুলো কবুল করেন। মুকাতিল বলেছেন: তিনি তোমাদের আমল পবিত্র করেন। আমল এখানে আগে থেকেই আছে। দরকার শুধু তা কবুল হওয়া, কিংবা পরিচ্ছন্ন হওয়া। তাবারী বলেছিলেন আমল পর্যন্ত পৌঁছে দেওয়ার কথা। এঁরা বলছেন আল্লাহর কাছে গিয়ে আমলের কী হয়, সেই কথা। বাগাভী কথাগুলো পাশাপাশি রেখেছেন, কোনোটিকে বেছে নেননি।"
          },
          {
            "en": "As-Sa'di holds several of these together. Taqwa and the straight word, he says, are a cause of deeds being sound and a road to their acceptance, and he quotes 5:27, that Allah accepts only from those who fear Him. A person is also guided to righteous work. And Allah sets deeds right by guarding them from what spoils them, and by keeping their reward and multiplying it. The reflection on 5:27 gives the commentators' readings.",
            "bn": "সা'দী এর কয়েকটি অর্থ একসঙ্গে ধরেন। তাঁর মতে তাকওয়া আর সোজা কথা আমল শুদ্ধ হওয়ার কারণ, আর তা কবুল হওয়ার পথ। প্রমাণ হিসেবে তিনি ৫:২৭ আয়াত আনেন: আল্লাহ কবুল করেন কেবল মুত্তাকীদের কাছ থেকে। এতে মানুষ নেক আমলের তাওফীকও পায়। আবার আল্লাহ আমল শুধরে দেন যা তাকে নষ্ট করে তা থেকে বাঁচিয়ে রেখে, আর তার সওয়াব হেফাজত করে ও বাড়িয়ে দিয়ে। ৫:২৭ আয়াতটি মুফাসসিররা কীভাবে পড়েছেন, তা আছে সেই আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Hard Command Made Easier",
          "bn": "কঠিন আদেশ সহজ করার পথ"
        },
        "p": [
          {
            "en": "Why should a promise about deeds hang on speech? Ma'arif al-Qur'an offers an answer. Taqwa, it says, is total obedience, doing everything enjoined and leaving everything forbidden, and that is no easy task for human beings. So straight after the broad command comes a particular instruction, the correcting of speech. This too is only a part of taqwa, yet it is such a part that once it comes under control, the remaining parts begin to be achieved as well.",
            "bn": "আমল নিয়ে প্রতিশ্রুতি, অথচ তা কথার সঙ্গে জোড়া কেন? মাআরিফুল কুরআনে এর উত্তর মেলে। সেখানে বলা হয়েছে, তাকওয়া মানে পুরোপুরি আনুগত্য: যা আদেশ করা হয়েছে সব করা, যা নিষেধ করা হয়েছে সব ছাড়া। মানুষের জন্য কাজটা সহজ নয়। তাই ব্যাপক আদেশটির ঠিক পরেই এল নির্দিষ্ট একটি নির্দেশ: কথা ঠিক করো। এটাও তাকওয়ারই অংশ। তবে এমন অংশ, যা আয়ত্তে এলে বাকি অংশগুলোও হাসিল হতে শুরু করে।"
          },
          {
            "en": "It then adds a wider observation. Where the Qur'an commands taqwa, it generally sets beside the command something that makes it easier to carry out. Among its examples are the company of the truthful in 9:119, and looking at what a soul has sent ahead for tomorrow in 59:18. Here the help is the tongue. The believer who finds the whole of religion too much to mend in a day is given a place to start: hold back the wrong word, and grow used to the right one.",
            "bn": "এরপর সেখানে আরও বড় একটি কথা বলা হয়েছে। কুরআন যেখানে তাকওয়ার আদেশ দেয়, সেখানে সাধারণত পাশেই এমন কিছু রাখে যা আদেশটি মানা সহজ করে। উদাহরণের মধ্যে আছে ৯:১১৯ আয়াতে সত্যবাদীদের সঙ্গ, আর ৫৯:১৮ আয়াতে আগামীকালের জন্য কে কী পাঠিয়েছে তা দেখা। এখানে সেই সহায় হলো জিভ। গোটা দ্বীন এক দিনে শুধরানো যার কাছে অসম্ভব মনে হয়, সে শুরু করার একটা জায়গা পেল: ভুল কথাটা আটকে রাখা, আর সঠিক কথায় অভ্যস্ত হওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "He Took Hold of His Tongue",
          "bn": "নিজের জিভ ধরে দেখালেন"
        },
        "p": [
          {
            "en": "Ibn Kathir brings two reports here about the Prophet ﷺ passing on the command of 33:70 or reciting that verse, through Ibn Abi Hatim from Abu Musa (RA) and through Ibn Abi ad-Dunya from 'A'isha (RA). They could not be confirmed for this page, so they are only named. No confirmed hadith explaining this promise was found in the commentaries read here. The narration that follows is general and was not said about this verse, but it shows how much rests on the tongue.",
            "bn": "ইবন কাসীর এখানে দুটি বর্ণনা আনেন, যার বিষয় নবী ﷺ-এর ৩৩:৭০ আয়াতের আদেশ পৌঁছে দেওয়া বা আয়াতটি তিলাওয়াত করা। একটি ইবন আবী হাতিমের সূত্রে আবু মূসা (রাঃ) থেকে, অন্যটি ইবন আবিদ দুনিয়ার সূত্রে আয়িশা (রাঃ) থেকে। এ লেখার জন্য সেগুলো যাচাই করা যায়নি, তাই শুধু নামটুকু বলা হলো। এই প্রতিশ্রুতির ব্যাখ্যায় নিশ্চিত কোনো হাদীস এখানে পড়া তাফসীরগুলোতে পাওয়া যায়নি। নিচের বর্ণনাটি সাধারণ, এ আয়াত নিয়ে বলা নয়। তবু জিভের উপর কতখানি নির্ভর করে, তা এতে বোঝা যায়।"
          },
          {
            "en": "At-Tirmidhi (2410) records it and calls it hasan sahih. Sufyan bin 'Abdullah Ath-Thaqafi said: I said: \"O Messenger of Allah! Inform me about a matter that I may hold fast to.\" He said: 'Say: My Lord is Allah, then be steadfast.' I said: \"O Messenger of Allah! What do you fear most for me?\" So he took hold of his tongue and said: 'This.' The second answer is a single word and a gesture, and it comes straight after the call to be steadfast.",
            "bn": "তিরমিযী (২৪১০) এটি বর্ণনা করে বলেছেন, হাদীসটি হাসান সহীহ। সুফিয়ান ইবন আব্দুল্লাহ আস-সাকাফী (রাঃ) বলেন: আমি বললাম, \"হে আল্লাহর রাসূল! আমাকে এমন একটি বিষয় বলুন, যা আমি আঁকড়ে ধরে থাকব।\" তিনি বললেন, 'বলো: আমার রব আল্লাহ, তারপর অবিচল থাকো।' আমি বললাম, \"হে আল্লাহর রাসূল! আমার ব্যাপারে আপনি সবচেয়ে বেশি কিসের ভয় করেন?\" তখন তিনি নিজের জিভ ধরে বললেন, 'এটা।' দ্বিতীয় উত্তরটি একটিমাত্র শব্দ আর একটি ইশারা। আর তা এসেছে অবিচল থাকার আহ্বানের ঠিক পরেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Sharp Tongues, Emptied Deeds",
          "bn": "ধারালো জিভ, নিষ্ফল আমল"
        },
        "p": [
          {
            "en": "Earlier in this surah stands an opposite picture. Setting it beside this verse is this page's own step, not a commentator's. 33:19, whose scene is told in the reflection on 33:18, speaks of people who are gripped by fear when danger comes, and who lash the believers with sharp tongues when it has passed. They did not believe, it says, so Allah made their deeds worthless. As-Sa'di explains their talk as cutting words and claims that were not true. The reason given is their lack of faith, not their speech alone. Still, false talk and emptied deeds meet there, as straight talk and mended deeds meet here.",
            "bn": "এই সূরারই আগের দিকে আছে উল্টো এক ছবি। এ আয়াতের পাশে সেটি রাখা এই লেখার নিজের কাজ, এখানে পড়া কোনো মুফাসসির তা করেননি। ৩৩:১৯ আয়াতের দৃশ্যটি বলা আছে ৩৩:১৮ আয়াতের আলোচনায়। সেখানে এমন লোকদের কথা এসেছে, বিপদ এলে যারা ভয়ে জমে যায়, আর বিপদ কেটে গেলে ধারালো জিভে মুমিনদের বিঁধতে থাকে। আয়াত বলছে, তারা ঈমান আনেনি, তাই আল্লাহ তাদের আমল নিষ্ফল করে দিয়েছেন। সা'দীর ব্যাখ্যায় তাদের কথা ছিল ধারালো, আর দাবিগুলো ছিল অসত্য। কারণ হিসেবে বলা হয়েছে তাদের ঈমান না থাকা, শুধু কথা নয়। তবু সেই আয়াতে মিথ্যা কথা আর নিষ্ফল আমল পাশাপাশি এসেছে, যেমন এ আয়াতে পাশাপাশি এসেছে সোজা কথা আর শুধরানো আমল।"
          },
          {
            "en": "On our verse as-Sa'di states the reverse side in general terms, without mentioning 33:19. Failing in taqwa and in the straight word, he says, is a cause of deeds being spoiled, not accepted, and left without their effects. In a search of the Arabic text, the verb aslaha, to set right, has Allah as its doer and people's work, 'amal, as its object in just two verses, here and at 10:81. There Musa (AS) tells the magicians that Allah does not set right the work of corrupters. What is withheld there is promised here.",
            "bn": "আমাদের আয়াতের ব্যাখ্যায় সা'দী উল্টো দিকটা বলেন সাধারণভাবে, ৩৩:১৯ আয়াতের উল্লেখ না করে। তিনি বলেন, তাকওয়ায় আর সোজা কথায় ত্রুটি করা আমল নষ্ট হওয়ার, কবুল না হওয়ার আর ফল না মেলার একটি কারণ। আরবি পাঠে খুঁজলে দেখা যায়, আসলাহা, অর্থাৎ শুধরে দেওয়া, ক্রিয়াটি যেখানে কর্তা আল্লাহ আর কর্ম মানুষের আমল, এসেছে মাত্র দুটি আয়াতে: এখানে আর ১০:৮১ আয়াতে। সেখানে মূসা (আঃ) জাদুকরদের বলেন, আল্লাহ ফাসাদ সৃষ্টিকারীদের কাজ শুধরে দেন না। ওখানে যা দেওয়া হয়নি, এখানে তারই প্রতিশ্রুতি।"
          },
          {
            "en": "33:19 speaks of people whose hearts Allah knew. It gives nobody leave to pin that description on a living person or community, or to announce that someone else's deeds are void. What it leaves a reader with is a question to ask in private. When the danger is over and it costs nothing to speak, does my tongue claim more than I did? The verse before us keeps the better answer open, since its promise is addressed to believers who still have words to set straight.",
            "bn": "৩৩:১৯ আয়াত যাদের কথা বলছে, তাদের অন্তরের খবর আল্লাহ জানতেন। কোনো জীবিত মানুষ বা সম্প্রদায়ের গায়ে সেই বর্ণনা সেঁটে দেওয়ার অনুমতি এ আয়াত কাউকে দেয় না। অন্যের আমল বরবাদ হয়ে গেছে, এমন ঘোষণা দেওয়ার অনুমতিও দেয় না। পাঠকের জন্য থাকে শুধু একান্তে নিজেকে করার মতো প্রশ্ন। বিপদ কেটে গেলে, যখন কথা বলতে কোনো দাম লাগে না, আমার জিভ কি আমার কাজের চেয়ে বেশি দাবি করে? ভালো উত্তরের পথ আমাদের আয়াত খোলা রেখেছে। এর প্রতিশ্রুতি সেই মুমিনদের জন্য, যাদের কথা সোজা করার সুযোগ এখনো আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Does Daily Work Count Too?",
          "bn": "দুনিয়ার কাজও কি এর মধ্যে?"
        },
        "p": [
          {
            "en": "Which deeds are meant? Ma'arif al-Qur'an relates that Shah 'Abdul-Qadir of Delhi translated the verse in a way that leads to a wide answer: the promise is not restricted to religious deeds, and what a person does in this world is included. It describes the one who gains it as someone who never lies, speaks with deliberation, deceives nobody and says nothing that would hurt. Such a person's deeds for the Hereafter come right, and worldly affairs turn for the better too.",
            "bn": "কোন আমলের কথা বলা হচ্ছে? মাআরিফুল কুরআন জানায়, দিল্লির শাহ আব্দুল কাদির আয়াতটির এমন অনুবাদ করেছেন, যা থেকে বড় একটা উত্তর বেরিয়ে আসে। প্রতিশ্রুতিটা শুধু দ্বীনি আমলে আটকে নেই, দুনিয়ার কাজও এর ভেতরে পড়ে। কে এই প্রতিশ্রুতি পাবে, তার বর্ণনাও সেখানে আছে: যে কখনো মিথ্যা বলে না, ভেবেচিন্তে কথা বলে, কাউকে ঠকায় না, আর মনে আঘাত লাগে এমন কথা বলে না। এমন মানুষের আখিরাতের আমল ঠিক হয়ে যায়, দুনিয়ার কাজও ভালোর দিকে মোড় নেয়।"
          },
          {
            "en": "A related promise uses the same verb. In 47:2 Allah removes the misdeeds of those who believe and do righteous deeds, and sets right their bal. At-Tabari reports Ibn 'Abbas (RA) explaining bal as their affair and Qatada as their state. As-Sa'di spreads it over their religion and their world, their hearts and their deeds. Al-Baghawi relates another saying of Ibn 'Abbas, that Allah guarded them all their lives, and explains that this mending comes back to their deeds, so that they do not disobey.",
            "bn": "একই ক্রিয়া দিয়ে কাছাকাছি আরেকটি প্রতিশ্রুতি আছে ৪৭:২ আয়াতে। যারা ঈমান আনে ও নেক আমল করে, আল্লাহ তাদের মন্দ কাজ মুছে দেন, আর তাদের 'বাল' শুধরে দেন। তাবারীর বর্ণনায় ইবন আব্বাস (রাঃ) বালের অর্থ বলেছেন তাদের বিষয়, আর কাতাদা বলেছেন তাদের অবস্থা। সা'দী একে ছড়িয়ে দেন তাদের দ্বীন ও দুনিয়ায়, অন্তর ও আমলে। বাগাভী ইবন আব্বাসের আরেকটি কথা আনেন: আল্লাহ সারা জীবন তাদের হেফাজত করেছেন। এর ব্যাখ্যা তিনি দেন এভাবে: এই শুধরানো ফিরে যায় তাদের আমলের দিকে, যাতে তারা নাফরমানি না করে।"
          },
          {
            "en": "The wider reading should not be turned into a formula. None of the commentators read here says that an honest person will be paid in wealth, and a straight word can cost a sale, a friendship or a post. What the verse promises is that Allah will set the deeds right. When that is seen, and in what shape, is not stated. The believer is asked for the words and the fear of Allah behind them, and the outcome rests with Him.",
            "bn": "তবে এই বড় অর্থকে কোনো সূত্র বানিয়ে ফেলা ঠিক হবে না। সৎ মানুষ টাকাপয়সায় প্রতিদান পাবে, এখানে পড়া কোনো মুফাসসির এমন কথা বলেননি। সোজা কথা বলতে গিয়ে বিক্রি হাতছাড়া হতে পারে, বন্ধুত্ব ভাঙতে পারে, পদও যেতে পারে। আয়াতের প্রতিশ্রুতি হলো, আল্লাহ আমল শুধরে দেবেন। সেটা কখন চোখে পড়বে, কী চেহারায় আসবে, তা বলা হয়নি। মুমিনের কাছে চাওয়া হয়েছে কথাটুকু, আর তার পেছনে আল্লাহর ভয়। ফল তাঁর হাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sins That Would Have Ruined You",
          "bn": "যে গুনাহ ধ্বংস ডেকে আনত"
        },
        "p": [
          {
            "en": "The second gift is forgiveness. At-Tabari explains it as pardon that reaches the penalty: He will pardon you your sins, and so will not punish you for them. Ibn Kathir's note about time, past sins forgiven and repentance inspired for later ones, is set out in the reflection on 33:70. Placed beside his reading of the first gift, it shows how close the two are. To be moved to repent is itself a righteous deed that a person has been enabled to do.",
            "bn": "দ্বিতীয় উপহার মাগফিরাত। তাবারীর ব্যাখ্যায় এ এমন ক্ষমা, যা শাস্তিকেও সরিয়ে দেয়: তিনি তোমাদের গুনাহ মাফ করবেন, তাই সেগুলোর জন্য তোমাদের শাস্তি দেবেন না। সময় নিয়ে ইবন কাসীরের কথাটি, অর্থাৎ আগের গুনাহ মাফ আর পরের গুনাহের জন্য তওবার প্রেরণা, আছে ৩৩:৭০ আয়াতের আলোচনায়। প্রথম উপহার নিয়ে তাঁর ব্যাখ্যার পাশে একে রাখলে বোঝা যায়, দুটি কত কাছাকাছি। তওবার দিকে মন ফেরাও তো একটি নেক আমল, যার তাওফীক মানুষকে দেওয়া হয়েছে।"
          },
          {
            "en": "As-Sa'di says why this gift is needed. Your sins, he writes, are the cause of your ruin. Then he gathers the promise together: by taqwa matters are put straight, and by it everything feared is driven away, and for this reason, he says, the verse goes on to speak of obedience and a great success. His sentence has two movements, putting right and keeping away. So has the promise. The deeds are mended, and the thing that would have destroyed their owner is taken off him.",
            "bn": "এই উপহার কেন দরকার, সা'দী তা বলে দেন। তিনি লেখেন, গুনাহই তোমাদের ধ্বংসের কারণ। তারপর গোটা প্রতিশ্রুতিকে এক জায়গায় আনেন: তাকওয়ায় সব বিষয় সোজা হয়, আর তাকওয়াতেই সব আশঙ্কার জিনিস দূর হয়। তাঁর মতে এ কারণেই আয়াত এরপর আনুগত্য আর মহাসাফল্যের কথায় যায়। তাঁর বাক্যে দুটি দিক: ঠিক করা আর দূরে সরানো। প্রতিশ্রুতিতেও তাই। আমল শুধরে দেওয়া হয়, আর যা আমলের মালিককে ধ্বংস করত, তা তার উপর থেকে সরিয়ে নেওয়া হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "From You to Whoever",
          "bn": "'তোমরা' থেকে 'যে কেউ'"
        },
        "p": [
          {
            "en": "Now the address opens out. After the repeated for you, the verse says wa-man, and whoever: whoever obeys Allah and His Messenger has attained a great success. At-Tabari spells out the obeying. Such a person does what he was commanded, stops at what he was forbidden, and says what is straight. By naming speech again he ties this general sentence back to 33:70. Al-Qurtubi and the Muyassar keep to the broad line, obedience in what was commanded and what was forbidden.",
            "bn": "এবার সম্বোধন ছড়িয়ে পড়ে। দুবার 'তোমাদের জন্য' বলার পর আয়াত বলে ওয়া মান, আর যে কেউ: যে আল্লাহ ও তাঁর রাসূলের আনুগত্য করে, সে মহাসাফল্য লাভ করেছে। আনুগত্য কী, তাবারী তা খুলে বলেন। যা আদেশ করা হয়েছে তা করে, যা নিষেধ করা হয়েছে তা থেকে থামে, আর সোজা কথা বলে। কথার প্রসঙ্গ আবার তুলে তিনি এই সাধারণ বাক্যকে ৩৩:৭০ আয়াতের সঙ্গে বেঁধে দেন। কুরতুবী ও মুয়াসসার থাকেন ব্যাপক অর্থে: আদেশ ও নিষেধ দুটিতেই আনুগত্য।"
          },
          {
            "en": "What has such a person won? The greatest honour from Allah, says at-Tabari. All good, says al-Baghawi. Ibn Kathir says he is sheltered from the Fire and comes to lasting bliss. The Muyassar places that same greatest honour in this world and in the Hereafter. In 33:66 people in the Fire wish they had obeyed Allah and obeyed the Messenger; here, as the reflection on 33:66 notes, the same obedience can still be given. How often the Qur'an uses this closing phrase is counted in the reflection on 85:11.",
            "bn": "এমন মানুষ কী পেল? তাবারী বলেন, আল্লাহর কাছ থেকে সবচেয়ে বড় সম্মান। বাগাভী বলেন, সব কল্যাণ। ইবন কাসীর বলেন, সে আগুন থেকে রক্ষা পায় আর পৌঁছে যায় চিরস্থায়ী নিয়ামতে। মুয়াসসার সেই সবচেয়ে বড় সম্মানকেই রাখে দুনিয়া ও আখিরাত দুই জায়গাতেই। ৩৩:৬৬ আয়াতে আগুনের মানুষেরা আফসোস করে, যদি আল্লাহকে মানতাম, যদি রাসূলকে মানতাম। সেই একই আনুগত্যের ডাক এখানে এমন সময়ে, যখন তা করার সুযোগ আছে। এই যোগসূত্রের কথা আছে ৩৩:৬৬ আয়াতের আলোচনায়। শেষের এই বাক্যাংশ কুরআনে কতবার এসেছে, সে হিসাব আছে ৮৫:১১ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Recited Before a New Beginning",
          "bn": "নতুন শুরুর আগে তিলাওয়াত"
        },
        "p": [
          {
            "en": "The verse also has a place in an address the Prophet ﷺ taught, the sermon of need, which the reflection on 4:1 says is recited at many marriage contracts. Abu Dawud (2118) and Ibn Majah (1892) relate it from 'Abdullah ibn Mas'ud (RA): praise of Allah, asking His help and forgiveness, the testimony of faith, then passages that command taqwa, the last of them 33:70 with this verse. Abu Dawud's narration mentions marriage and other occasions. Neither gives a grading there. In at-Tirmidhi's version (1105) three verses are recited, and Sufyan ath-Thawri names them, 33:70 among them. At-Tirmidhi calls it hasan and says both its routes are sound.",
            "bn": "নবী ﷺ-এর শেখানো একটি খুতবাতেও এ আয়াতের জায়গা আছে। সেটি খুতবাতুল হাজাহ। ৪:১ আয়াতের আলোচনায় আছে, অনেক বিয়ের আকদে এটি পড়া হয়। আবু দাউদ (২১১৮) ও ইবন মাজাহ (১৮৯২) এটি বর্ণনা করেন আব্দুল্লাহ ইবন মাসউদ (রাঃ) থেকে: আল্লাহর প্রশংসা, তাঁর কাছে সাহায্য ও মাগফিরাত চাওয়া, শাহাদাতের সাক্ষ্য, তারপর তাকওয়ার আদেশ আছে এমন কয়েকটি আয়াত। সবশেষে ৩৩:৭০, তার সঙ্গে এ আয়াত। আবু দাউদের বর্ণনায় বিয়ে ও অন্যান্য উপলক্ষের উল্লেখ আছে। দুজনের কেউই সেখানে হাদীসটির মান বলেননি। তিরমিযীর (১১০৫) বর্ণনায় তিনটি আয়াত পড়ার কথা আছে। সুফিয়ান আস-সাওরী সেগুলোর নাম বলেছেন, তার মধ্যে ৩৩:৭০ আছে। তিরমিযী হাদীসটিকে হাসান বলেছেন, আর বলেছেন এর দুটি সূত্রই সহীহ।"
          },
          {
            "en": "So a couple may hear this promise on the day their life together begins, when so much will depend on what they say to each other. It suits smaller beginnings too: a hard conversation, a report at work, an apology long delayed. The order is given. Fear Allah, make the sentence straight, and leave the mending to Him. Which of my deeds am I struggling to repair while the words around it are still bent? That may be the place to start today.",
            "bn": "তাই নতুন সংসার শুরুর দিনেই স্বামী-স্ত্রী হয়তো এই প্রতিশ্রুতি শোনে। সামনের দিনগুলোর অনেক কিছুই তো নির্ভর করবে তারা একে অন্যকে কী বলে তার উপর। ছোট ছোট শুরুতেও এটি মানায়: একটা কঠিন আলাপ, অফিসের একটা প্রতিবেদন, অনেক দিন ফেলে রাখা ক্ষমা চাওয়া। ক্রমটা বলেই দেওয়া আছে। আল্লাহকে ভয় করুন, কথাটা সোজা করুন, শুধরে দেওয়ার ভার তাঁর উপর ছাড়ুন। আমার কোন আমলটা শুধরাতে গিয়ে হিমশিম খাচ্ছি, অথচ তাকে ঘিরে কথাগুলো এখনো বাঁকা? আজ শুরুটা হয়তো সেখান থেকেই।"
          }
        ]
      }
    ]
  },
  "33:73": {
    "sections": [
      {
        "h": {
          "en": "The Sentence That Ends al-Ahzab",
          "bn": "যে বাক্যে আহযাব শেষ হয়"
        },
        "p": [
          {
            "en": "This is the last verse of Surat al-Ahzab, and it does not stand alone. It opens with li-, so that, and the sentence it completes is the verse before it, 33:72: \"Indeed, We offered the Trust to the heavens and the earth and the mountains, and they declined to bear it and feared it; but man [undertook to] bear it. Indeed, he was unjust and ignorant.\" Then, with no break, comes this verse: so that Allah may punish the hypocrites and the associators, men and women, and accept repentance from the believers, men and women.",
            "bn": "এটি সূরা আহযাবের শেষ আয়াত, তবে একা দাঁড়ানো কোনো বাক্য নয়। শুরু হয়েছে লি- দিয়ে, যার অর্থ 'যাতে'। এই 'যাতে' গিয়ে জোড়া লাগে আগের আয়াতের সঙ্গে, ৩৩:৭২: \"আমি আসমান, যমীন ও পাহাড়ের সামনে আমানত পেশ করেছিলাম। তারা তা বহন করতে অস্বীকার করল, তাতে ভয় পেল, আর মানুষ তা বহন করল। নিশ্চয়ই সে বড় জালিম, বড় অজ্ঞ।\" এরপর কোনো বিরতি ছাড়াই আসে এ আয়াত: যাতে আল্লাহ মুনাফিক ও মুশরিক নারী-পুরুষকে শাস্তি দেন, আর মু'মিন নারী-পুরুষের তওবা কবুল করেন।"
          },
          {
            "en": "The commentators mark the place. At-Tabari closes his comment with the words \"the end of Surat al-Ahzab, and to Allah belong praise and favour\"; Ibn Kathir, as-Sa'di and Ma'arif al-Qur'an each end their commentary on the surah here. Just before the trust stand the commands of 33:70 and 33:71, to fear Allah and speak straight words, and the article on 33:70 already reads them as the daily shape of carrying what was accepted. This verse finishes the thought by saying what becomes of those who took it up.",
            "bn": "তাফসীরকারেরা জায়গাটা চিহ্নিত করে দেন। তাবারী তাঁর আলোচনা শেষ করেন এই কথায়: \"সূরা আহযাব শেষ, সমস্ত প্রশংসা ও অনুগ্রহ আল্লাহর।\" ইবন কাসীর, সা'দী আর মাআরিফুল কুরআনও এখানেই সূরার তাফসীর শেষ করেছেন। আমানতের ঠিক আগে আছে ৩৩:৭০ ও ৩৩:৭১ আয়াতের আদেশ: আল্লাহকে ভয় করো, সঠিক কথা বলো। ৩৩:৭০-এর প্রবন্ধে সেগুলোকে পড়া হয়েছে মেনে নেওয়া বোঝা প্রতিদিন বয়ে চলার রূপ হিসেবে। এ আয়াত কথাটা পূর্ণ করে: যারা সেই বোঝা কাঁধে নিল, তাদের শেষটা কী হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Obedience, Duties, or Religion",
          "bn": "আনুগত্য, ফরজ, নাকি দ্বীন"
        },
        "p": [
          {
            "en": "Since this verse is what follows from the trust, it helps to know what the trust was. Ibn Kathir, on 33:72 and 33:73 together, gathers the early answers. Al-'Awfi reports from Ibn 'Abbas that it is obedience, offered to the heavens, the earth and the mountains before Adam (AS); they could not bear it, and Adam took it and bore it. 'Ali ibn Abi Talha reports from him that it is the obligatory duties, which they declined and feared, \"not because their intention was sinful, but because of their respect for the religion of Allah.\"",
            "bn": "এ আয়াত যেহেতু আমানতেরই পরিণতি, তাই আমানতটা আসলে কী, তা জানা দরকার। ইবন কাসীর ৩৩:৭২ ও ৩৩:৭৩ আয়াত একসঙ্গে ব্যাখ্যা করতে গিয়ে পূর্বসূরিদের উত্তরগুলো এক জায়গায় এনেছেন। আওফী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, আমানত মানে আনুগত্য। আদম (আঃ)-এর আগে তা আসমান, যমীন ও পাহাড়ের সামনে রাখা হয়েছিল, তারা তা বইতে পারেনি। আদম (আঃ) তা নিলেন এবং বহন করলেন। আলী ইবন আবী তালহা তাঁর থেকেই বর্ণনা করেন, আমানত মানে ফরজ দায়িত্বগুলো। আসমান, যমীন ও পাহাড় তা নিতে চায়নি, ভয় পেয়েছিল, \"তাদের নিয়ত গুনাহের ছিল বলে নয়, বরং আল্লাহর দ্বীনের প্রতি সম্মানের কারণে।\""
          },
          {
            "en": "Ibn Kathir names Mujahid, Sa'id ibn Jubayr, ad-Dahhak and al-Hasan al-Basri among those who said obligatory duties. Ubayy ibn Ka'b said that part of the trust is that a woman was entrusted with her own chastity; Qatada, that it is the religion, the duties and the prescribed punishments; Zayd ibn Aslam, as Malik narrates, that it is prayer, fasting and the ghusl after major impurity. Then Ibn Kathir: \"There is no contradiction between all of these views\"; each means taking on commands and prohibitions, rewarded if fulfilled and punished if neglected. The articles on 8:27 and 23:8 carry the word into daily dealings.",
            "bn": "ইবন কাসীর জানান, আমানতকে যাঁরা ফরজ দায়িত্ব বলেছেন, তাঁদের মধ্যে আছেন মুজাহিদ, সাঈদ ইবন জুবাইর, দাহহাক ও হাসান বসরী। উবাই ইবন কা'ব (রাঃ) বলেন, নারীকে তার নিজের সতীত্বের আমানতদার করাও আমানতের অংশ। কাতাদার মতে আমানত হল দ্বীন, ফরজ দায়িত্ব আর হুদুদ বা নির্ধারিত শাস্তিগুলো। ইমাম মালিকের বর্ণনায় যায়দ ইবন আসলামের মতে তা নামাজ, রোজা আর জানাবাতের গোসল। তারপর ইবন কাসীর বলেন: \"এসব মতের মধ্যে কোনো বিরোধ নেই।\" সবগুলোর মূল কথা আদেশ-নিষেধের দায় কাঁধে নেওয়া: পালন করলে পুরস্কার, অবহেলা করলে শাস্তি। শব্দটিকে দৈনন্দিন লেনদেনের দিকে আরও টেনে নিয়েছে ৮:২৭ ও ২৩:৮ আয়াতের প্রবন্ধ।"
          }
        ]
      },
      {
        "h": {
          "en": "Hung on Which Verb?",
          "bn": "লাম কোন ক্রিয়ায় বাঁধা?"
        },
        "p": [
          {
            "en": "Much turns on the first letter. What does the li- of li-yu'adhdhiba, so that He may punish, hang on? Al-Qurtubi's first answer attaches it to hamala, he bore: man bore the trust so that Allah would punish the disobedient and reward the obedient. He calls it the lam of cause, lam at-ta'lil, \"because the punishment is the result of bearing the trust.\" At-Tabari reads it the same way: man bore the trust kayma, in order that, Allah punish the hypocrites in it. Ibn Kathir has the son of Adam bearing the trust, which is the duties, so that Allah punish.",
            "bn": "অনেক কিছু নির্ভর করে প্রথম হরফটির উপর। লি-ইউআযযিবা, 'যাতে তিনি শাস্তি দেন', এর লি- কোন শব্দের সঙ্গে যুক্ত? কুরতুবীর প্রথম জবাব: এটি যুক্ত হামালা, অর্থাৎ 'সে বহন করল'-এর সঙ্গে। মানুষ আমানত বহন করল, যাতে আল্লাহ নাফরমানকে শাস্তি দেন আর অনুগতকে পুরস্কার দেন। তিনি একে বলেন কারণ বোঝানোর লাম, লামুত তা'লীল, \"কেননা শাস্তি আমানত বহনেরই ফল।\" তাবারীও একইভাবে পড়েন: মানুষ আমানত বহন করল কাইমা, অর্থাৎ যাতে আল্লাহ আমানতের ক্ষেত্রে মুনাফিকদের শাস্তি দেন। ইবন কাসীরের ভাষায়, আদমসন্তান আমানত বহন করল, আর আমানত মানে শরীয়তের দায়িত্বগুলো, যাতে আল্লাহ শাস্তি দেন।"
          },
          {
            "en": "Al-Qurtubi then gives a second view, introduced with \"it is said\": the letter hangs on 'aradna, We offered. We offered the trust to all, then laid it on man, so that the associator's shirk and the hypocrites' hypocrisy would show and Allah punish them, and the believer's faith would show and Allah reward him. Al-Baghawi reports the same from Ibn Qutayba: We offered the trust so that the hypocrite's hypocrisy and the associator's shirk would appear and Allah punish them both. On this reading the purpose sits in the offer itself: the offer is what brings each person's shirk, hypocrisy or faith into the open.",
            "bn": "এরপর কুরতুবী 'বলা হয়' কথাটি দিয়ে দ্বিতীয় মত আনেন: হরফটি যুক্ত আরাদনা, অর্থাৎ 'আমি পেশ করলাম'-এর সঙ্গে। আমি সবার সামনে আমানত পেশ করলাম, তারপর তা মানুষের উপর অর্পণ করলাম, যাতে মুশরিকের শিরক আর মুনাফিকদের নিফাক প্রকাশ পায় এবং আল্লাহ তাদের শাস্তি দেন, আর মু'মিনের ঈমান প্রকাশ পায় এবং আল্লাহ তাকে পুরস্কার দেন। বাগাভী ইবন কুতাইবা থেকে একই কথা আনেন: আমি আমানত পেশ করলাম, যাতে মুনাফিকের নিফাক আর মুশরিকের শিরক প্রকাশ পায়, আর আল্লাহ দুজনকেই শাস্তি দেন। এ পাঠে উদ্দেশ্যটা পেশ করার মধ্যেই। পেশ করাটাই প্রত্যেকের শিরক, নিফাক বা ঈমানকে সামনে নিয়ে আসে।"
          },
          {
            "en": "Ma'arif al-Qur'an takes a third road. The lam here, it says, is not for mentioning cause or aim but is the lam of 'aqiba, of outcome, and it cites a line of Arabic verse: \"Be born only to be dead and build only to be ruined.\" Nobody is born in order to die and no house is raised in order to fall, yet that is where each ends. Al-Muyassar's wording leans the same way: so that the outcome, the 'aqiba, of man's bearing the trust is that Allah punish. The articles on 28:8, 30:34 and 14:30 explain this letter; here the three readings stand side by side, unsettled.",
            "bn": "মাআরিফুল কুরআন ধরে তৃতীয় পথ। তার মতে এ লাম কারণ বা উদ্দেশ্য বোঝাতে আসেনি, এটি লামুল আকিবা, অর্থাৎ পরিণতির লাম। সেখানে আরবি কবিতার একটি চরণও উদ্ধৃত আছে: \"জন্ম নাও শুধু মরার জন্য, গড়ো শুধু ধ্বংস হওয়ার জন্য।\" কেউ মরার উদ্দেশ্যে জন্মায় না, কোনো ঘর ভেঙে পড়ার উদ্দেশ্যে কেউ তোলে না, তবু শেষটা গিয়ে দাঁড়ায় সেখানেই। মুয়াসসারের ভাষাও সেদিকে ঝুঁকে আছে: যাতে মানুষের আমানত বহনের আকিবা, অর্থাৎ পরিণতি হয় এই যে আল্লাহ শাস্তি দেন। এই হরফের ব্যাখ্যা আছে ২৮:৮, ৩০:৩৪ ও ১৪:৩০ আয়াতের প্রবন্ধে। এখানে তিনটি ব্যাখ্যা পাশাপাশি থাকছে, কোনোটিকে চূড়ান্ত না করে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Two Who Betrayed It",
          "bn": "যে দুজন খেয়ানত করল"
        },
        "p": [
          {
            "en": "At-Tabari says the people of interpretation read the verse as he did, and gives two of them with their chains. Al-Hasan used to recite from \"Indeed, We offered the trust\" through to this verse and then say: \"The two who betrayed it, the two who wronged it: the hypocrite and the associator.\" Qatada divided the verse down the middle. Of the hypocrites and associators he said, \"these two are the ones who betrayed it\"; of the believing men and women, \"these two are the ones who fulfilled it.\" Al-Baghawi brings Muqatil: they are punished for betraying the trust and breaking the covenant.",
            "bn": "তাবারী বলেন, তাফসীরের আলেমরাও আয়াতটি এভাবেই বুঝেছেন, আর তাঁদের দুজনের কথা সনদসহ আনেন। হাসান 'নিশ্চয়ই আমি আমানত পেশ করেছিলাম' থেকে এ আয়াত পর্যন্ত পড়তেন, তারপর বলতেন: \"যে দুজন এর খেয়ানত করেছে, যে দুজন এর উপর জুলুম করেছে: মুনাফিক আর মুশরিক।\" কাতাদা আয়াতটিকে মাঝখান থেকে দুই ভাগ করেন। মুনাফিক আর মুশরিকদের সম্পর্কে বলেন, \"এরাই সেই দুই দল, যারা এর খেয়ানত করেছে।\" আর মু'মিন নারী-পুরুষ সম্পর্কে, \"এরাই সেই দুই দল, যারা তা আদায় করেছে।\" বাগাভী আনেন মুকাতিলের কথা: আমানতের খেয়ানত আর অঙ্গীকার ভাঙার কারণেই তাদের শাস্তি।"
          },
          {
            "en": "Muqatil completes the other half: Allah guides the believers and has mercy on them for what they fulfilled of the trust. As-Sa'di introduces the verse as Allah's mention of the deeds of \"these three categories\" and of what reward or punishment is theirs; the verse names them as hypocrites, associators and believers. Ma'arif al-Qur'an finds in this split added support for reading zalum and jahul, unjust and ignorant, in 33:72 as said not of all mankind but of those who wasted the trust. Ibn Kathir puts it from the other side: man accepted it though weak, ignorant and unjust, except for those whom Allah helps.",
            "bn": "বাকি অর্ধেকটা মুকাতিলই পূর্ণ করেন: মু'মিনরা আমানতের যতটুকু আদায় করেছে, তার কারণে আল্লাহ তাদের হেদায়েত দেন, তাদের উপর রহম করেন। সা'দী আয়াতটির পরিচয় দেন এভাবে: আল্লাহ এখানে \"এই তিনটি শ্রেণির\" আমল আর তাদের প্রাপ্য পুরস্কার বা শাস্তির কথা বলেছেন। আয়াত নিজেই তাদের নাম বলে দেয়: মুনাফিক, মুশরিক আর মু'মিন। মাআরিফুল কুরআন এই ভাগের মধ্যে ৩৩:৭২ আয়াতের জালূম ও জাহূল, অর্থাৎ 'বড় জালিম, বড় অজ্ঞ' শব্দ দুটি বোঝার বাড়তি সমর্থন পায়। তার মতে শব্দ দুটি গোটা মানবজাতির কথা নয়, যারা আমানত নষ্ট করেছে, তাদের কথা। ইবন কাসীর বলেন উল্টো দিক থেকে: মানুষ দুর্বল, অজ্ঞ ও জালিম হয়েও তা গ্রহণ করেছে, তবে আল্লাহ যাদের সাহায্য করেন, তারা এর বাইরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Faith Shown, Unbelief Hidden",
          "bn": "বাইরে ঈমান, ভেতরে কুফর"
        },
        "p": [
          {
            "en": "The commentators define the two punished groups by the gap between outside and inside, or by its absence. Ibn Kathir: the hypocrites show faith out of fear of the believers and hide unbelief, following the disbelievers; the associators are those whose outward and inward are both on shirk with Allah and on opposing His messengers. At-Tabari ties the hypocrisy to the trust itself: they show that they perform Allah's obligations, believing in them, while concealing unbelief in them. Al-Muyassar has the hypocrites showing Islam and hiding unbelief, and the associators worshipping others besides Allah.",
            "bn": "শাস্তির কথা যাদের নিয়ে, সেই দুই দলকে তাফসীরকারেরা চেনান বাইরে আর ভেতরের ফারাক দিয়ে, কিংবা সেই ফারাক না থাকা দিয়ে। ইবন কাসীরের ভাষায়, মুনাফিকরা মু'মিনদের ভয়ে ঈমান দেখায়, আর কাফিরদের অনুসরণে কুফর লুকিয়ে রাখে। মুশরিকদের বাইরে-ভেতরে সবটাই দাঁড়িয়ে আছে আল্লাহর সঙ্গে শিরক আর তাঁর রসূলদের বিরোধিতার উপর। তাবারী নিফাককে আমানতের সঙ্গেই বেঁধে দেন: তারা দেখায় যে আল্লাহর ফরজগুলো বিশ্বাস নিয়ে আদায় করছে, অথচ ভেতরে সেগুলোর প্রতি কুফর গোপন রাখে। মুয়াসসারের ব্যাখ্যায় মুনাফিকরা ইসলাম দেখায়, কুফর লুকায়, আর মুশরিকরা আল্লাহর ইবাদতে অন্যকে শরিক করে।"
          },
          {
            "en": "None of the commentaries fetched here says why the hypocrites are named before the associators, or why each group is named as men and women, so nothing is built on either; the article on 9:68 looks at a similar order. And this needs saying plainly. The verse describes what the text describes: the end Allah assigns to these groups. It sets no worldly penalty, licenses nothing against any living person or community, and gives no reader leave to call a living Muslim a hypocrite. The article on 9:67 draws the same line for the traits named there.",
            "bn": "মুনাফিকদের নাম মুশরিকদের আগে কেন, কিংবা প্রতিটি দলকে পুরুষ ও নারী আলাদা করে কেন বলা হল, এখানে পড়া কোনো তাফসীর তার ব্যাখ্যা দেয় না। তাই এর কোনোটির উপর কিছু দাঁড় করানো হচ্ছে না। এমন ক্রমের আলোচনা আছে ৯:৬৮ আয়াতের প্রবন্ধে। আর কথাটা সোজাসুজি বলা দরকার। আয়াতটি শুধু তা-ই বলে, যা এর শব্দে আছে: এই দলগুলোর জন্য আল্লাহর নির্ধারিত পরিণতি। এ আয়াত দুনিয়ার কোনো শাস্তি ঠিক করে না, জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুর অনুমতি দেয় না, কোনো পাঠককে অধিকার দেয় না কোনো জীবিত মুসলিমকে মুনাফিক বলার। ৯:৬৭ আয়াতের প্রবন্ধও সেখানে বলা স্বভাবগুলোর ব্যাপারে একই সীমা টেনেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Brought Back Until It Is Paid",
          "bn": "আদায় না হওয়া পর্যন্ত ফিরিয়ে আনা"
        },
        "p": [
          {
            "en": "Then the verse turns: wa-yatuba Allahu 'ala l-mu'minina wa-l-mu'minat. At-Tabari explains the turning as Allah returning the believing men and women to His obedience and to fulfilling the trusts He bound them to, until they fulfil them. Al-Baghawi gives Ibn Qutayba's sense: He comes back to the believer with mercy and forgiveness if some shortfall occurred in some acts of obedience. Ibn Kathir glosses it as His mercy on the believers who believe in Allah, His angels, Books and messengers, and act in obedience to Him. Al-Muyassar: by covering their sins and leaving their punishment.",
            "bn": "এরপর আয়াতের মোড় ঘোরে: ওয়া ইয়াতূবাল্লাহু আলাল মু'মিনীনা ওয়াল মু'মিনাত। তাবারী এই ফিরে আসার ব্যাখ্যা দেন এভাবে: আল্লাহ মু'মিন নারী-পুরুষকে তাঁর আনুগত্যের দিকে ফিরিয়ে আনেন, তাদের উপর যে আমানতগুলো তিনি অপরিহার্য করেছেন সেগুলো আদায়ের দিকে, যতক্ষণ না তারা তা আদায় করে। বাগাভী আনেন ইবন কুতাইবার অর্থ: কোনো কোনো ইবাদতে ঘাটতি হয়ে থাকলে আল্লাহ রহমত আর মাগফিরাত নিয়ে মু'মিনের দিকে ফিরে আসেন। ইবন কাসীরের ব্যাখ্যায় এ হল সেই মু'মিনদের উপর তাঁর রহমত, যারা আল্লাহ, তাঁর ফেরেশতা, কিতাব ও রসূলদের উপর ঈমান আনে এবং তাঁর আনুগত্যে আমল করে। মুয়াসসার বলে: তাদের গুনাহ ঢেকে দিয়ে আর শাস্তি মাফ করে।"
          },
          {
            "en": "So the believers here are not drawn as people who never fall short. Ibn Qutayba's gloss allows for the shortfall, and at-Tabari's has Allah bringing them back until the trust is paid. The verb's ending carries something too. As the verse is written, wa-yatuba shares the ending of li-yu'adhdhiba and falls under the same so that. Al-Qurtubi reports that al-Hasan read it wa-yatubu, in the nominative, cutting it off from what comes before, with the sense that Allah turns to them in every state.",
            "bn": "তাহলে এখানে মু'মিনদের ছবি এমন মানুষের নয়, যাদের কখনো ঘাটতি হয় না। ইবন কুতাইবার ব্যাখ্যায় ঘাটতির জায়গা রাখা আছে, আর তাবারীর ব্যাখ্যায় আমানত আদায় না হওয়া পর্যন্ত আল্লাহ তাদের ফিরিয়ে আনেন। ক্রিয়াটির শেষ স্বরেও একটা কথা আছে। মুসহাফে যেভাবে লেখা, তাতে ওয়া ইয়াতূবা আর লি-ইউআযযিবার শেষ স্বর একই, ফলে দুটিই একই 'যাতে'-র অধীনে। কুরতুবী জানান, হাসান একে পড়তেন ওয়া ইয়াতূবু, পেশ দিয়ে, আগের অংশ থেকে আলাদা করে। তখন অর্থ দাঁড়ায়: আল্লাহ সর্বাবস্থায় তাদের দিকে ফিরে আসেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Trace Like a Blister",
          "bn": "ফোসকার মতো একটি দাগ"
        },
        "p": [
          {
            "en": "No fetched commentary attaches a hadith to 33:73 itself. Under 33:72 Ibn Kathir relays from Ahmad a narration of 'Abdullah ibn 'Amr about keeping trusts, ungraded there, so it is only mentioned, and Hudhayfa's narration, which he says the Two Sahihs also record. Al-Bukhari's wording (6497) renders al-amana as honesty: \"Allah's Messenger (ﷺ) narrated to us two narrations, one of which I have seen (happening) and I am waiting for the other. He narrated that honesty was preserved in the roots of the hearts of men (in the beginning) and then they learnt it (honesty) from the Qur'an, and then they learnt it from the (Prophet's) Sunna (tradition).\"",
            "bn": "এখানে পড়া কোনো তাফসীর ৩৩:৭৩ আয়াতের সঙ্গে সরাসরি কোনো হাদীস যুক্ত করেনি। ৩৩:৭২ আয়াতের আলোচনায় ইবন কাসীর ইমাম আহমদ থেকে আবদুল্লাহ ইবন আমর (রাঃ)-এর একটি বর্ণনা আনেন আমানত রক্ষা নিয়ে। সেখানে এর কোনো মান বলা নেই, তাই এখানে শুধু উল্লেখ। তিনি হুযাইফা (রাঃ)-এর বর্ণনাও আনেন এবং বলেন, দুই সহীহ গ্রন্থেও এটি আছে। বুখারীর (৬৪৯৭) ভাষ্যে হুযাইফা (রাঃ) বলেন: \"আল্লাহর রসূল ﷺ আমাদের দুটি কথা বলেছিলেন। তার একটি আমি ঘটতে দেখেছি, অন্যটির অপেক্ষায় আছি। তিনি বলেছিলেন, আমানত নেমে এসেছিল মানুষের হৃদয়ের গভীর মূলে। তারপর তারা তা শিখল কুরআন থেকে, তারপর সুন্নাহ থেকে।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "Hudhayfa goes on: \"He also told us about its disappearance, saying, 'A man will go to sleep whereupon honesty will be taken away from his heart, and only its trace will remain, resembling the traces of fire. He then will sleep whereupon the remainder of the honesty will also be taken away (from his heart) and its trace will resemble a blister which is raised over the surface of skin, when an ember touches one's foot; and in fact, this blister does not contain anything.'\"",
            "bn": "তারপর তিনি আমানত উঠে যাওয়ার কথা বললেন: \"একজন মানুষ এক ঘুম ঘুমাবে, আর তার হৃদয় থেকে আমানত তুলে নেওয়া হবে। শুধু তার চিহ্ন থেকে যাবে, হালকা দাগের মতো। তারপর সে আবার ঘুমাবে, আমানতের বাকিটুকুও তুলে নেওয়া হবে। এবার তার চিহ্ন হবে ফোসকার মতো, যেমন পায়ে জ্বলন্ত অঙ্গার গড়িয়ে দিলে চামড়া ফুলে ওঠে। দেখতে উঁচু, অথচ ভেতরে কিছুই নেই।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "And the words continue: \"So there will come a day when people will deal in business with each other but there will hardly be any trustworthy persons among them. Then it will be said that in such-and-such a tribe there is such-and-such person who is honest, and a man will be admired for his intelligence, good manners and strength, though indeed he will not have belief equal to a mustard seed in his heart.\" Hudhayfa then adds a remark of his own about whom he could still trade with. The narration is not about this verse, but it shows what losing the trust can look like.",
            "bn": "\"তখন মানুষ পরস্পর বেচাকেনা করবে, কিন্তু আমানত আদায় করার মতো লোক প্রায় থাকবে না। শেষে বলা হবে, অমুক গোত্রে একজন আমানতদার লোক আছে। কোনো লোক সম্পর্কে বলা হবে, কী বুদ্ধিমান, কী রুচিশীল, কী শক্তিশালী! অথচ তার হৃদয়ে সরিষার দানা পরিমাণ ঈমানও নেই।\" (আমাদের অনুবাদ) এরপর হুযাইফা (রাঃ) নিজের একটা মন্তব্য যোগ করেন, এখন তিনি কার সঙ্গে লেনদেন করতে পারেন, সে বিষয়ে। বর্ণনাটি এ আয়াত নিয়ে নয়, তবে আমানত হারানোর চেহারা কেমন হতে পারে, তা দেখিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Ending on Two Names",
          "bn": "দুটি নামে সমাপ্তি"
        },
        "p": [
          {
            "en": "Wa-kana Allahu ghafuran rahima: and ever is Allah Forgiving and Merciful. At-Tabari reads both names toward the believers: Forgiving of their sins by covering them and leaving their punishment, Merciful in not punishing them for those sins after their repentance. Al-Muyassar has Him forgiving to those of His servants who repent, and merciful to them. Al-Qurtubi adds the grammar: rahim may be a second predicate of kana, a description of ghafur, or a circumstantial word.",
            "bn": "ওয়া কানাল্লাহু গাফূরার রাহীমা: আর আল্লাহ সর্বদা ক্ষমাশীল, পরম দয়ালু। তাবারী দুটি নামই মু'মিনদের দিকে ফিরিয়ে পড়েন। গাফূর, কারণ তিনি তাদের গুনাহ ঢেকে রাখেন, তার শাস্তি ছেড়ে দেন। রাহীম, কারণ তওবার পর সেই গুনাহের জন্য তাদের শাস্তি দেন না। মুয়াসসারের ভাষায়, বান্দাদের মধ্যে যারা তওবা করে, তিনি তাদের প্রতি ক্ষমাশীল, তাদের প্রতি দয়ালু। কুরতুবী ব্যাকরণের দিকটা যোগ করেন: রাহীম শব্দটি কানা-র দ্বিতীয় খবর হতে পারে, গাফূরের বিশেষণ হতে পারে, কিংবা হাল হতে পারে।"
          },
          {
            "en": "As-Sa'di closes his commentary on the surah with praise: to Him belongs the praise, \"in that He sealed this verse with these two noble names, which point to the completeness of Allah's forgiveness, the breadth of His mercy and the reach of His generosity, although of those judged, many did not merit forgiveness and mercy, because of their hypocrisy and shirk.\" No ruling about anyone's end is drawn from that here. What a reader can take is the shape of the close: a surah whose last verse names the punished still ends on the two names a returning servant most needs.",
            "bn": "সা'দী সূরার তাফসীর শেষ করেন প্রশংসা দিয়ে: সমস্ত প্রশংসা তাঁরই, \"কারণ তিনি এ আয়াত শেষ করেছেন এই দুটি সম্মানিত নামে, যা আল্লাহর মাগফিরাতের পূর্ণতা, তাঁর রহমতের প্রশস্ততা আর তাঁর দানের ব্যাপকতা বুঝিয়ে দেয়। অথচ যাদের সম্পর্কে ফয়সালা এসেছে, তাদের অনেকেই নিফাক ও শিরকের কারণে মাগফিরাত ও রহমতের যোগ্য ছিল না।\" এ থেকে কারও শেষ পরিণতি নিয়ে এখানে কোনো ফয়সালা টানা হচ্ছে না। পাঠক যা নিতে পারেন, তা হল সমাপ্তির গড়ন। যে সূরার শেষ আয়াতে শাস্তিপ্রাপ্তদের নাম আসে, সে সূরাও শেষ হয় এমন দুটি নামে, ফিরে আসা বান্দার যা সবচেয়ে বেশি দরকার।"
          }
        ]
      }
    ]
  }
});
