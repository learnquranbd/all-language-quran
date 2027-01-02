/**
 * Tadabbur long-form articles — surah 78.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "78:1": {
    "sections": [
      {
        "h": {
          "en": "Two Words Open an-Naba",
          "bn": "দুই শব্দে সূরা নাবার সূচনা"
        },
        "p": [
          {
            "en": "Surah an-Naba does not open with an oath or with a call to the listener. It opens with two Arabic words that make a question: 'amma yatasa'alun, about what are they asking one another? Al-Qurtubi notes at the head of the surah that it was revealed in Makkah, that it goes by two names, 'Amma, after this first word, and an-Naba, the News, and that it has 40 or 41 verses. One name is taken from the question, the other from the answer that follows it.",
            "bn": "সূরা নাবা শপথ দিয়ে শুরু হয় না, শ্রোতাকে ডাক দিয়েও না। শুরু হয় দুটি আরবি শব্দে গড়া একটি প্রশ্নে: আম্মা ইয়াতাসাআলূন, তারা একে অন্যকে কী নিয়ে জিজ্ঞেস করছে? কুরতুবী সূরার শুরুতেই জানান, এটি মক্কায় নাজিল হয়েছে। এর দুটি নাম: প্রথম শব্দ থেকে 'আম্মা', আর 'আন-নাবা', মানে সংবাদ। আয়াতসংখ্যা ৪০ বা ৪১। একটি নাম এসেছে প্রশ্ন থেকে, অন্যটি প্রশ্নের পরে আসা উত্তর থেকে।"
          },
          {
            "en": "That answer does not keep the listener waiting. 78:2 gives it at once, 'an an-naba' al-'azim, about the great news, and 78:3 describes the news by the disagreement around it. Ma'arif al-Qur'an puts it simply: Allah Himself replies to the question. Which news is meant, and how its hearers split, belong to the page on 78:3. This page stays with the question itself: its first word, the people it points to, the asking its verb describes, and what a question does when the Asker already knows.",
            "bn": "উত্তরের জন্য শ্রোতাকে অপেক্ষা করতে হয় না। ৭৮:২ সঙ্গে সঙ্গেই তা দিয়ে দেয়: আনিন নাবাইল আযীম, সেই মহা সংবাদ নিয়ে। আর ৭৮:৩ সংবাদটার পরিচয় দেয় তাকে ঘিরে থাকা মতভেদ দিয়ে। মাআরিফুল কুরআন সোজা কথায় বলে: প্রশ্নের জবাব আল্লাহ নিজেই দিচ্ছেন। কোন সংবাদের কথা বলা হচ্ছে, শ্রোতারা কীভাবে ভাগ হয়ে গেল, সে আলোচনা ৭৮:৩ আয়াতের পাতায়। এ পাতা থাকবে প্রশ্নটার কাছেই: এর প্রথম শব্দ, যাদের দিকে এটি ইশারা করে, এর ক্রিয়াপদ যে জিজ্ঞাসার ছবি আঁকে, আর যিনি আগে থেকেই জানেন, তাঁর প্রশ্নের কাজটা আসলে কী।"
          }
        ]
      },
      {
        "h": {
          "en": "A Preposition Meets a Question",
          "bn": "অব্যয় আর প্রশ্নবোধকের মিলন"
        },
        "p": [
          {
            "en": "'Amma is two words fused into one. Ma'arif al-Qur'an names them: the preposition 'an, about, and the interrogative ma, what. Al-Baghawi says the same and describes the joining. The original form is 'an ma; the nun was merged into the mim, and the alif of ma was dropped. Al-Qurtubi gives the reason for the merging from az-Zajjaj: the nun was assimilated into the mim because the two letters share ghunna, the nasal sound carried through the nose. Two letters that sound alike in part become one doubled letter.",
            "bn": "'আম্মা' আসলে দুটি শব্দ জুড়ে একটি। মাআরিফুল কুরআন শব্দ দুটির নাম বলে দেয়: অব্যয় 'আন', অর্থ বিষয়ে, আর প্রশ্নবোধক 'মা', অর্থ কী। বাগাভীও একই কথা বলেন, আর জোড়া লাগার ধরনটা খুলে দেখান। মূল রূপ ছিল 'আন মা'। নূন মিশে গেছে মীমের ভেতরে, আর 'মা'-এর আলিফ পড়ে গেছে। নূন কেন মীমে মিশল, কুরতুবী তার কারণ আনেন যাজ্জাজের কাছ থেকে: দুই হরফেই গুন্নাহ আছে, নাক দিয়ে বেরোনো সেই অনুনাসিক আওয়াজ। আংশিক মিল থাকা দুটি হরফ তাই এক হয়ে দাঁড়ায় একটি দ্বিত্ব হরফে।"
          },
          {
            "en": "The second change is the missing alif. Al-Qurtubi explains it in one clause: 'amma is a word of questioning, and for that reason the alif of ma fell away, so that the statement, khabar, may be told apart from the question, istifham. The same happens, he adds, with fima and mimma when one asks, and al-Baghawi sets fima and bima beside it. Small as it is, the spelling carries part of the meaning: before the listener has weighed the sentence, the shape of its first word has already told him that a question is being asked.",
            "bn": "দ্বিতীয় পরিবর্তন হলো আলিফ না থাকা। কুরতুবী এক বাক্যে তা বুঝিয়ে দেন: 'আম্মা' প্রশ্নের শব্দ, আর এ কারণেই 'মা'-এর আলিফ বাদ পড়েছে, যাতে বিবৃতি (খবর) আর প্রশ্ন (ইস্তিফহাম) আলাদা করে চেনা যায়। তিনি যোগ করেন, প্রশ্ন করার সময় 'ফীমা' আর 'মিম্মা'-তেও একই ঘটনা ঘটে। বাগাভী পাশে রাখেন 'ফীমা' আর 'বিমা'। ছোট্ট এই বানানের মধ্যেও অর্থের একটা অংশ ধরা আছে। শ্রোতা পুরো বাক্যটা ভেবে দেখার আগেই প্রথম শব্দের গড়ন তাকে জানিয়ে দেয় যে এখানে প্রশ্ন করা হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Turned Towards the Messenger",
          "bn": "প্রশ্নের মুখ রাসূলের দিকে"
        },
        "p": [
          {
            "en": "At-Tabari reads the verse as words said to the Prophet ﷺ. His paraphrase runs: about what thing are these mushrikun from Quraysh asking each other, O Muhammad? And he states plainly that this was said to him ﷺ. On his reading the question is not thrown into the air. It is turned to him who had brought the message, and it concerns the people who were talking the message over among themselves.",
            "bn": "তাবারী আয়াতটিকে পড়েন নবী ﷺ-কে বলা কথা হিসেবে। তাঁর ব্যাখ্যা এরকম: হে মুহাম্মাদ, কুরাইশের এই মুশরিকরা একে অন্যকে কোন বিষয়ে জিজ্ঞেস করছে? তিনি পরিষ্কার জানিয়ে দেন, কথাটা বলা হয়েছিল তাঁকেই ﷺ। তাবারীর পাঠে প্রশ্নটা শূন্যে ছুড়ে দেওয়া হয়নি। এর মুখ ফেরানো সেই মানুষের দিকে, যিনি বার্তাটা নিয়ে এসেছিলেন। আর প্রশ্নের বিষয় সেই লোকেরা, যারা বার্তাটা নিয়ে নিজেদের মধ্যে আলাপ করছিল।"
          },
          {
            "en": "He then restates the question with a different preposition and a second verb: fima yatasa'alu ha'ula'i al-qawm wa yakhtasimun, over what are these people asking one another and disputing? Fi and 'an, he says, carry one meaning in this place. The restatement shows how he hears the verse: the asking it describes had already become a dispute. That second verb matters, because the commentators do not all give the asking the same weight, and the difference is set out further down this page.",
            "bn": "এরপর তিনি প্রশ্নটা আবার বলেন, অন্য একটি অব্যয় আর বাড়তি একটি ক্রিয়া দিয়ে: ফীমা ইয়াতাসাআলু হাউলাইল কাওমু ওয়া ইয়াখতাসিমূন, এই লোকেরা কোন বিষয়ে একে অন্যকে জিজ্ঞেস করছে আর বিবাদ করছে? তাঁর কথা, এ জায়গায় 'ফী' আর 'আন' একই অর্থ বহন করে। নতুন করে বলার ধরন থেকেই বোঝা যায় তিনি আয়াতটা কীভাবে শোনেন: যে জিজ্ঞাসার কথা আয়াতে, তা ততদিনে ঝগড়ায় রূপ নিয়েছিল। এই দ্বিতীয় ক্রিয়াটা গুরুত্বপূর্ণ। কারণ জিজ্ঞাসাটাকে সব তাফসীরকার সমান ওজন দেন না। সেই পার্থক্য এ পাতার পরের অংশে আসছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked by the All-Knowing",
          "bn": "সর্বজ্ঞের মুখে প্রশ্ন"
        },
        "p": [
          {
            "en": "Allah does not ask in order to find something out, and the commentators say what the question does instead. Al-Baghawi reports az-Zajjaj: the wording is the wording of a question, and its meaning is tafkhim, magnifying. It is like saying ayyu shay'in Zayd? what a thing is Zayd!, when the speaker wants to make much of a man and his standing. On this reading the verse does not ask what the subject is. It announces that the subject is too large to be passed over in idle talk.",
            "bn": "আল্লাহ কিছু জানার জন্য প্রশ্ন করেন না। তাহলে প্রশ্নটা কী কাজ করছে, তাফসীরকারেরা সেটা বলেন। বাগাভী যাজ্জাজের কথা উদ্ধৃত করেন: শব্দ প্রশ্নের, কিন্তু অর্থ তাফখীম, মানে বিষয়টাকে বড় করে দেখানো। যেমন কেউ বলে, আইয়ু শাইয়িন যাইদ? যাইদ কী জিনিস! উদ্দেশ্য থাকে লোকটার মর্যাদা আর অবস্থান ফুটিয়ে তোলা। এই পাঠে আয়াতটি জানতে চাইছে না বিষয়টা কী। বরং ঘোষণা দিচ্ছে, বিষয়টা এত বড় যে আলগা আলাপে তাকে পার করে দেওয়া যায় না।"
          },
          {
            "en": "Ibn Kathir's Arabic gives the question a second edge. Allah says it, he writes, munkiran, disavowing the mushrikun in their asking about the Day of Resurrection, an asking that came from denying it would ever take place. His gloss of the words follows: about what thing are they asking one another, concerning the matter of the Resurrection. The abridged English of his tafsir keeps the same frame and heads the passage as a refutation of the idolaters' denial that the Day of Judgement will occur.",
            "bn": "ইবন কাসীরের আরবি তাফসীর প্রশ্নটার আরেকটা দিক দেখায়। তিনি লেখেন, আল্লাহ কথাটা বলছেন মুনকিরান, অর্থাৎ প্রত্যাখ্যানের সুরে। মুশরিকরা কিয়ামত দিবস নিয়ে জিজ্ঞাসাবাদ করছিল, আর সেই জিজ্ঞাসার উৎস ছিল কিয়ামত যে ঘটবে, সেটাই অস্বীকার করা। এরপর তিনি শব্দগুলোর অর্থ দেন: কিয়ামতের বিষয়ে তারা কোন জিনিস নিয়ে একে অন্যকে জিজ্ঞেস করছে? তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণও একই কাঠামো রাখে। সেখানে অংশটির শিরোনামই হলো, বিচার দিবস ঘটবে না বলে মুশরিকদের যে অস্বীকার, তার খণ্ডন।"
          },
          {
            "en": "The two readings sit together rather than against each other. Az-Zajjaj looks at the subject of the question and finds it magnified; Ibn Kathir looks at the askers and finds them reproached. A verse of two words can do both at once: it raises the news to its true size and rebukes the way the news was being handled. Neither commentator says the other is wrong, and nothing in the texts consulted for this verse sets the two in opposition. They are two sides of one question.",
            "bn": "দুটি পাঠ একে অন্যের বিপক্ষে দাঁড়ায় না, পাশাপাশি থাকে। যাজ্জাজের চোখ প্রশ্নের বিষয়ের দিকে, আর তিনি সেখানে দেখেন বিষয়টাকে বড় করে তোলা। ইবন কাসীরের চোখ প্রশ্নকারীদের দিকে, আর তিনি দেখেন তাদের প্রতি তিরস্কার। দুই শব্দের একটি আয়াত দুটো কাজই একসঙ্গে করতে পারে। সংবাদটাকে তার আসল উচ্চতায় তুলে ধরে, আবার সংবাদটা নিয়ে যেভাবে নাড়াচাড়া চলছিল, তাকে ভর্ৎসনাও করে। কেউ অন্যজনকে ভুল বলেননি। এ আয়াতের জন্য দেখা তাফসীরগুলোর কোনোটিতেই দুটিকে মুখোমুখি দাঁড় করানো হয়নি। একই প্রশ্নের এ দুই দিক।"
          }
        ]
      },
      {
        "h": {
          "en": "A 'They' Without a Name",
          "bn": "নামহীন এক 'তারা'"
        },
        "p": [
          {
            "en": "The verse names no one. Its subject sits inside the verb, a 'they' the first listeners in Makkah would have recognised, and the commentators fill it in. At-Tabari: the mushrikun from Quraysh. Al-Qurtubi: the pronoun in yatasa'alun refers to Quraysh. Al-Baghawi: these mushrikun. Al-Muyassar narrows it to some of the disbelievers of Quraysh asking others of them. Ibn Kathir speaks of the mushrikun and their asking about the Resurrection. Five commentators, then, tie the verse to the people who first heard it.",
            "bn": "আয়াতে কারও নাম নেই। কর্তা লুকিয়ে আছে ক্রিয়ার ভেতরে, এক 'তারা', মক্কার প্রথম শ্রোতারা যাদের চিনে ফেলত সহজেই। তাফসীরকারেরা সেই শূন্যস্থান পূরণ করেন। তাবারী বলেন: কুরাইশের মুশরিকরা। কুরতুবী বলেন: ইয়াতাসাআলূন-এর সর্বনাম কুরাইশকে বোঝায়। বাগাভী বলেন: এই মুশরিকরা। মুয়াসসার আরও সরু করে আনে: কুরাইশের কিছু কাফির অন্য কিছু কাফিরকে জিজ্ঞেস করছে। ইবন কাসীর বলেন মুশরিকদের কথা, কিয়ামত নিয়ে তাদের জিজ্ঞাসার কথা। অর্থাৎ ৫ জন তাফসীরকার আয়াতটিকে বাঁধেন সেই মানুষদের সঙ্গে, যারা প্রথম এটি শুনেছিল।"
          },
          {
            "en": "As-Sa'di fills the gap another way. His whole comment on the verse is a single line: about what thing are those who belie the signs of Allah asking each other? He names no tribe and no city. He describes the askers by their stance towards the signs rather than by their people. The two approaches answer different questions. The others say who was talking in Makkah when the surah came down; as-Sa'di says what kind of talker the verse has in view. Nothing in either contradicts the other.",
            "bn": "সা'দী শূন্যস্থান পূরণ করেন অন্যভাবে। আয়াতটির উপর তাঁর পুরো মন্তব্য এক লাইনের: যারা আল্লাহর আয়াতগুলোকে মিথ্যা বলে, তারা একে অন্যকে কোন বিষয়ে জিজ্ঞেস করছে? কোনো গোত্রের নাম নেই, কোনো শহরের নামও নেই। প্রশ্নকারীদের তিনি চেনান তাদের বংশ দিয়ে নয়, আয়াতগুলোর প্রতি তাদের অবস্থান দিয়ে। দুই ধারা আসলে দুই ভিন্ন প্রশ্নের জবাব দেয়। অন্যরা বলেন, সূরা নাজিলের সময় মক্কায় কারা কথা বলছিল। সা'দী বলেন, আয়াতের চোখে কোন ধরনের আলাপকারী। কোনোটিই অন্যটিকে খণ্ডন করে না।"
          },
          {
            "en": "One thing must be said plainly. The verse describes what certain listeners in Makkah did with the message in their own time, and the commentators name them for that reason. It licenses nothing against any living person or community. It gives no reader a label to pin on a neighbour, a relative or a whole people today, Arab or otherwise. Its use for a reader runs the other way: a description held up so that he can measure his own asking against it, and see which side of it he stands on.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করছে, মক্কার কিছু শ্রোতা নিজেদের সময়ে বার্তাটা নিয়ে কী করেছিল। তাফসীরকারেরা তাদের নাম বলেন সে কারণেই। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না। আজকের দিনে প্রতিবেশী, আত্মীয় বা গোটা কোনো জাতির গায়ে, আরব হোক বা অন্য কেউ, লাগিয়ে দেওয়ার মতো কোনো তকমা এ আয়াত পাঠকের হাতে তুলে দেয় না। পাঠকের কাজে এটি আসে উল্টো দিক থেকে। বর্ণনাটা সামনে রাখা হয়েছে, যাতে তিনি নিজের জিজ্ঞাসাকে এর সঙ্গে মেপে দেখেন, আর বোঝেন নিজে কোন দিকে দাঁড়িয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Enquiry Passed Around, or Quarrel?",
          "bn": "মুখে মুখে জিজ্ঞাসা, নাকি ঝগড়া?"
        },
        "p": [
          {
            "en": "Yatasa'alun is a reciprocal verb, and al-Qurtubi's gloss spells that out: about what thing are some of them asking others? Al-Muyassar uses the same wording for the disbelievers of Quraysh. Al-Baghawi even supplies the words they said to each other: madha ja'a bihi Muhammad, what has Muhammad brought? On this reading the verse catches a town in conversation, the question passing from one person to the next. The picture is of people turning to each other about the message, each asking his neighbour what the new preaching amounted to.",
            "bn": "ইয়াতাসাআলূন পারস্পরিক ক্রিয়া, আর কুরতুবীর ব্যাখ্যা সেটা খুলে বলে: তাদের কেউ কেউ অন্যদের কী নিয়ে জিজ্ঞেস করছে? কুরাইশের কাফিরদের বেলায় মুয়াসসারও একই শব্দ ব্যবহার করে। বাগাভী তো তাদের মুখের কথাটাই এনে দেন: মাযা জাআ বিহী মুহাম্মাদ, মুহাম্মাদ কী নিয়ে এসেছে? এই পাঠে আয়াতটি গোটা একটা শহরকে ধরে ফেলে আলাপের মাঝখানে। প্রশ্ন ঘুরছে এক মুখ থেকে আরেক মুখে। ছবিটা এমন: লোকেরা বার্তাটা নিয়ে একে অন্যের দিকে ফিরছে, প্রত্যেকে পাশের জনকে জিজ্ঞেস করছে, এই নতুন দাওয়াতের মানে কী।"
          },
          {
            "en": "Al-Baghawi also gives the occasion for the talk, without a chain. When the Prophet ﷺ called them to tawhid, told them of the raising after death and recited the Qur'an to them, they began asking among themselves. His account names three things the Prophet ﷺ brought, and the asking takes in all of them, not one piece alone. Ibn Kathir, by contrast, keeps the subject of the asking to the Resurrection, which he sees the askers denying. The verse itself leaves the subject unnamed until 78:2.",
            "bn": "কথাবার্তার প্রেক্ষাপটও বাগাভী জানান, কোনো সনদ ছাড়া। নবী ﷺ যখন তাদের তাওহীদের দিকে ডাকলেন, মৃত্যুর পর আবার জীবিত হওয়ার খবর দিলেন, আর কুরআন পড়ে শোনালেন, তখন তারা নিজেদের মধ্যে জিজ্ঞাসাবাদ শুরু করল। তাঁর বর্ণনায় নবী ﷺ-এর আনা তিনটি বিষয়ের নাম আছে, আর জিজ্ঞাসা ঘিরে ছিল তিনটিকেই, কোনো একটিকে আলাদা করে নয়। ইবন কাসীর অবশ্য জিজ্ঞাসার বিষয় রাখেন কিয়ামতের মধ্যে, যাকে তাঁর মতে প্রশ্নকারীরা অস্বীকার করছিল। আয়াত নিজে বিষয়টার নাম রেখে দেয় ৭৮:২ পর্যন্ত।"
          },
          {
            "en": "At-Tabari reads the verb harder. Quraysh, he says, as is reported of them, took to disputing and arguing, takhtasimu wa tatajadalu, over what the Messenger ﷺ called them to: affirming his prophethood, believing what he brought from Allah, and believing in the raising. Al-Qurtubi records a similar reading under qila, it was said, with no name: 'amma here means, over what do the mushrikun grow harsh and quarrel? So the sides are clear. Al-Qurtubi's own gloss, al-Muyassar and al-Baghawi picture people asking one another; at-Tabari and al-Qurtubi's unnamed view picture people already quarrelling.",
            "bn": "তাবারী ক্রিয়াটাকে পড়েন আরও কড়া করে। তিনি বলেন, কুরাইশ সম্পর্কে যেমন বর্ণিত আছে, রাসূল ﷺ তাদের যেদিকে ডাকছিলেন তা নিয়ে তারা বিবাদ আর তর্কে মেতে উঠেছিল (তাখতাসিমু ওয়া তাতাজাদালু): তাঁর নবুওয়াত মেনে নেওয়া, আল্লাহর কাছ থেকে তিনি যা এনেছেন তা সত্য বলে মানা, আর পুনরুত্থানে ঈমান আনা। কুরতুবী 'কীলা', অর্থাৎ 'বলা হয়েছে' শব্দে নাম ছাড়াই কাছাকাছি একটি পাঠ উল্লেখ করেন: এখানে 'আম্মা' মানে, মুশরিকরা কোন বিষয়ে কঠোর হচ্ছে আর ঝগড়া করছে? পক্ষ দুটো তাই পরিষ্কার। কুরতুবীর নিজের ব্যাখ্যা, মুয়াসসার আর বাগাভী দেখান পরস্পরকে জিজ্ঞেস করতে থাকা মানুষ। তাবারী আর কুরতুবীর উল্লেখ করা নামহীন মত দেখায় ততদিনে ঝগড়ায় জড়িয়ে পড়া মানুষ।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Reports, Left Ungraded",
          "bn": "দুটি বর্ণনা, মান ছাড়া"
        },
        "p": [
          {
            "en": "Two reports place the verse in a moment. At-Tabari carries one with its chain, through Waki' and Mis'ar, from al-Hasan: when the Prophet ﷺ was sent, they began asking one another, and Allah sent down 78:1 and 78:2. Al-Qurtubi relays another from Abu Salih from Ibn Abbas (RA): when the Qur'an came down, Quraysh would sit and talk among themselves, some affirming it and some denying it, and the verse was revealed. Neither commentator grades his report, and this page gives no grading either.",
            "bn": "দুটি বর্ণনা আয়াতটিকে একটা নির্দিষ্ট মুহূর্তে বসায়। একটি তাবারী আনেন সনদসহ, ওয়াকী' আর মিস'আরের মাধ্যমে, হাসান থেকে: নবী ﷺ প্রেরিত হলে তারা একে অন্যকে জিজ্ঞেস করতে শুরু করল, আর আল্লাহ নাজিল করলেন ৭৮:১ ও ৭৮:২। অন্যটি কুরতুবী উল্লেখ করেন আবু সালিহের সূত্রে, ইবন আব্বাস (রাঃ) থেকে: কুরআন নাজিল হলে কুরাইশ বসে নিজেদের মধ্যে আলাপ করত, কেউ সত্য বলে মানত, কেউ মিথ্যা বলত, আর তখন আয়াতটি নাজিল হলো। দুই তাফসীরকারের কেউ নিজের বর্ণনার মান বলেননি। এ পাতাও কোনো মান দিচ্ছে না।"
          },
          {
            "en": "Both are reports about the setting, not words of the Prophet ﷺ, and they are not treated here as an established occasion of revelation; nothing else on this page rests on them. None of the commentaries consulted attaches a sound hadith to 78:1 itself. What the commentators share needs no report: the surah is Makkan, and its first verse speaks into a conversation already under way among Quraysh about what the Messenger ﷺ had brought. Those who describe the setting all say that much, each in his own words.",
            "bn": "দুটোই প্রেক্ষাপট নিয়ে বর্ণনা, নবী ﷺ-এর বাণী নয়। এখানে এগুলোকে নাজিলের প্রতিষ্ঠিত কারণ হিসেবে ধরা হচ্ছে না, আর এ পাতার আর কোনো কথা এগুলোর উপর দাঁড়িয়ে নেই। যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই ৭৮:১ আয়াতের সঙ্গে কোনো সহীহ হাদীস জুড়ে দেয়নি। তাফসীরকারেরা যে বিষয়ে একমত, তার জন্য কোনো বর্ণনার দরকার পড়ে না। সূরাটি মাক্কী, আর এর প্রথম আয়াত কথা বলে কুরাইশের মধ্যে আগে থেকে চলা এক আলাপের ভেতরে, রাসূল ﷺ যা এনেছিলেন তা নিয়ে। প্রেক্ষাপটের কথা যাঁরা বলেন, তাঁরা সবাই এটুকু নিজের নিজের ভাষায় বলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Your Questions Go",
          "bn": "আপনার প্রশ্ন কোথায় যায়"
        },
        "p": [
          {
            "en": "The surah does not leave the asking alone for long. After the answer in 78:2 and 78:3, the next two verses, 78:4 and 78:5, say twice: kalla sa-ya'lamun, no, they are going to know. Talk can go round a town for years, but it ends where knowing takes its place. The opening question and that doubled warning frame the same people from two sides: asked about now, and certain to know later. Between them stands the news itself, which the rest of the surah sets out.",
            "bn": "জিজ্ঞাসাটাকে সূরা বেশিক্ষণ একা ছেড়ে রাখে না। ৭৮:২ ও ৭৮:৩ আয়াতের উত্তরের পর পরের দুই আয়াত, ৭৮:৪ ও ৭৮:৫, দুবার বলে: কাল্লা সাইয়া'লামূন, কক্ষনো না, তারা শীঘ্রই জানতে পারবে। কথা একটা শহরে বছরের পর বছর ঘুরতে পারে। কিন্তু যেখানে জানা এসে যায়, সেখানে কথা থেমে যায়। শুরুর প্রশ্ন আর দুবারের সতর্কবাণী একই মানুষদের দুই দিক থেকে ঘিরে ধরে: এখন তাদের নিয়ে প্রশ্ন, পরে তারা নিশ্চিত জানবে। মাঝখানে দাঁড়িয়ে আছে সংবাদটা নিজেই, যা বাকি সূরা খুলে বলে।"
          },
          {
            "en": "For a reader today, the verse is a mirror held up to a habit. Questions about the Hereafter are easy to pass around: how the Day will come, when it will come, what will happen to whom. In the commentators' account, the people of Makkah asked one another and argued, rather than taking the matter to the message itself. A sincere question goes to the source and waits for the answer. A question meant to keep things open goes sideways, from one doubter to the next. It helps to know which kind one is asking.",
            "bn": "আজকের পাঠকের জন্য আয়াতটি একটা অভ্যাসের সামনে ধরা আয়না। আখিরাত নিয়ে প্রশ্ন হাতে হাতে ঘোরানো সহজ: দিনটা কীভাবে আসবে, কবে আসবে, কার কী হবে। তাফসীরকারদের বিবরণে মক্কার লোকেরা বিষয়টা বার্তার কাছে নিয়ে যায়নি, বরং একে অন্যকে জিজ্ঞেস করেছে আর তর্ক করেছে। আন্তরিক প্রশ্ন উৎসের কাছে যায়, তারপর উত্তরের জন্য অপেক্ষা করে। আর যে প্রশ্নের উদ্দেশ্য বিষয়টাকে ঝুলিয়ে রাখা, সেটা পাশের দিকে যায়, এক সন্দেহকারী থেকে আরেকজনের কাছে। নিজের প্রশ্নটা কোন জাতের, সেটা জানা থাকা ভালো।"
          },
          {
            "en": "The test is simple. The next time the subject comes up, notice where the question goes. If it is real, take it to the Qur'an, read the verses that answer it, and ask someone who knows them well. If it is only talk, let it go and read on in the surah, where the evidence begins at 78:6 with the earth spread out as a resting place. And when Allah's own question is recited, about what are they asking each other, hear it as addressed to your own conversations too.",
            "bn": "পরীক্ষাটা সহজ। এরপর যখন প্রসঙ্গটা উঠবে, খেয়াল করুন প্রশ্নটা কোথায় যাচ্ছে। প্রশ্ন যদি সত্যিকারের হয়, তবে তা কুরআনের কাছে নিয়ে যান, যে আয়াতগুলো এর জবাব দেয় সেগুলো পড়ুন, আর যিনি সেগুলো ভালো বোঝেন তাঁকে জিজ্ঞেস করুন। আর যদি তা শুধুই কথার কথা হয়, তবে ছেড়ে দিন, সূরাটা পড়ে যান। ৭৮:৬ থেকে প্রমাণ শুরু হয়, বিশ্রামের জন্য বিছিয়ে দেওয়া জমিন দিয়ে। আর যখন আল্লাহর নিজের প্রশ্নটা তিলাওয়াত হয়, তারা একে অন্যকে কী নিয়ে জিজ্ঞেস করছে, তখন তা শুনুন নিজের আলাপগুলোর উদ্দেশেও।"
          }
        ]
      }
    ]
  },
  "78:3": {
    "sections": [
      {
        "h": {
          "en": "A Question Answered at Once",
          "bn": "প্রশ্নের পরেই জবাব"
        },
        "p": [
          {
            "en": "Surah an-Naba, revealed in Makkah, opens with a question: 'amma yatasa'alun, about what are they asking one another? It does not wait for a reply. 78:2 answers, 'an an-naba' al-'azim, about the great news, and 78:3 completes the answer in four Arabic words: alladhi hum fihi mukhtalifun, the one over which they are in disagreement. The verse is therefore not a fresh statement. It is the description that tells the hearer which great news is meant: the one already dividing the very people who are asking about it.",
            "bn": "সূরা আন-নাবা মক্কায় নাজিল হয়েছে, আর এর শুরু একটা প্রশ্ন দিয়ে: আম্মা ইয়াতাসাআলূন, তারা একে অন্যকে কী নিয়ে জিজ্ঞেস করছে? জবাবের জন্য অপেক্ষা করতে হয় না। ৭৮:২ বলে দেয়, আনিন নাবায়িল আযীম, মহাসংবাদ নিয়ে। আর ৭৮:৩ আরবি চারটি শব্দে জবাবটা পূর্ণ করে: আল্লাযী হুম ফীহি মুখতালিফূন, যে বিষয়ে তাদের মধ্যে মতভেদ। তাই আয়াতটি নতুন কোনো ঘোষণা নয়। এ হলো সংবাদটির পরিচয়, যাতে শ্রোতা চিনতে পারে কোন মহাসংবাদের কথা হচ্ছে: যে সংবাদ নিয়ে প্রশ্নকারীরা নিজেরাই আগে থেকে দুই ভাগ হয়ে আছে।"
          },
          {
            "en": "What follows is a warning given twice, in 78:4 and 78:5: kalla sa-ya'lamun, no, they are going to know, then the same words again after thumma, then. Ibn Kathir calls it a severe threat and a direct warning, and reads 78:6 onward as Allah setting out His power as proof that He can do whatever He wills concerning the Hereafter. So 78:3 sits at a hinge. It names the dispute, and everything after it answers the dispute: first a warning, then evidence taken from the earth, the mountains, human pairs and sleep.",
            "bn": "এরপর ৭৮:৪ ও ৭৮:৫ আয়াতে দুবার সতর্কবাণী: কাল্লা সাইয়া'লামূন, কক্ষনো না, তারা শীঘ্রই জানবে। দ্বিতীয়বার একই কথা আসে ছুম্মা, অর্থাৎ 'তারপর', শব্দটি জুড়ে। ইবন কাসীর একে বলেন কঠোর হুমকি ও সরাসরি সতর্কবার্তা। ৭৮:৬ থেকে পরের আয়াতগুলোকে তিনি পড়েন আল্লাহর কুদরতের বর্ণনা হিসেবে, যা প্রমাণ করে আখিরাতের ব্যাপারে তিনি যা চান তা-ই করতে পারেন। তাই ৭৮:৩ আয়াতটি দুই অংশের সংযোগস্থলে দাঁড়িয়ে। এ আয়াত বিবাদটার নাম বলে দেয়, আর এর পরের সবকিছু সেই বিবাদের জবাব। প্রথমে সতর্কবাণী, তারপর প্রমাণ: যমীন, পাহাড়, জোড়ায় জোড়ায় মানুষ আর ঘুম।"
          }
        ]
      },
      {
        "h": {
          "en": "Weighty News, Divided Hearers",
          "bn": "ভারী সংবাদ, বিভক্ত শ্রোতা"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an notes that naba' means news, but not every piece of news is a naba'; the word is kept for momentous news of a great event. Ibn Kathir, in his Arabic, glosses an-naba' al-'azim as al-khabar al-ha'il al-mufzi' al-bahir: the dreadful, alarming, overwhelming report. The adjective 'azim, great, then adds to that weight. Whatever the news turns out to be, both commentators agree on how heavy it is. This is not idle talk passed around a town; it is the kind of report that changes everything for whoever believes it.",
            "bn": "মাআরিফুল কুরআন বলে, নাবা মানে সংবাদ, তবে সব সংবাদ নাবা নয়। শব্দটা রাখা হয় কোনো বড় ঘটনার গুরুতর সংবাদের জন্য। ইবন কাসীর তাঁর আরবি তাফসীরে আন-নাবাউল আযীমের ব্যাখ্যা দেন আল-খাবারুল হায়িলুল মুফযিউল বাহির বলে: ভয়ংকর, আতঙ্ক জাগানো, অভিভূত করে দেওয়া খবর। তার ওপর বিশেষণ আযীম, মহা, ভারটা আরও বাড়িয়ে দেয়। সংবাদটা শেষ পর্যন্ত যা-ই হোক, এর ওজন নিয়ে দুই তাফসীরকারই একমত। শহরের অলস গালগল্প এটা নয়। এ এমন খবর, যে বিশ্বাস করে, তার জীবনের সবকিছু বদলে যায়।"
          },
          {
            "en": "Mukhtalifun is a participle from the root kh-l-f, here carrying the sense of differing and taking opposite sides. At-Tabari glosses the clause with a verb of becoming: the thing over which they became two parties, one party affirming it and one party denying it. Al-Qurtubi gives the mutual sense: yukhalifu fihi ba'duhum ba'dan, some of them oppose others over it, so that one affirms and another denies. The relative word alladhi ties the whole verse back to the news, so that the news is identified by the quarrel that has gathered around it.",
            "bn": "মুখতালিফূন শব্দটি খ-ল-ফ ধাতু থেকে আসা কর্তাবাচক রূপ। এখানে এর অর্থ মতভেদ, দুই বিপরীত পক্ষে ভাগ হয়ে যাওয়া। তাবারী বাক্যটির ব্যাখ্যায় 'হয়ে যাওয়া' অর্থের একটি ক্রিয়া আনেন: যে বিষয়ে তারা দুই দলে ভাগ হয়ে গেছে, এক দল তা সত্য বলে মানে, আরেক দল মিথ্যা বলে। কুরতুবী পারস্পরিক অর্থটা সামনে আনেন: ইউখালিফু ফীহি বা'দুহুম বা'দান, তাদের একদল অন্যদলের বিরোধিতা করে, একজন সত্য বলে তো আরেকজন মিথ্যা বলে। আল্লাযী শব্দটি গোটা আয়াতকে সংবাদের সঙ্গে বেঁধে দেয়। ফলে সংবাদটার পরিচয় মেলে তাকে ঘিরে জমে ওঠা বিবাদ দিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "Which News Is Meant",
          "bn": "কোন সংবাদের কথা"
        },
        "p": [
          {
            "en": "The commentators do not agree on what the great news is, and at-Tabari, on 78:2, opens the question with the words: the people of interpretation differed. One group said the Qur'an, and he reports it from Mujahid. Al-Qurtubi, on 78:3, reports the same from Ibn Abbas (RA) through Abu Salih, and gives the proof text 38:67 and 38:68: say, it is great news from which you turn away. The Qur'an, he says, is naba', report and story, and a report of great standing. Al-Baghawi says this is the view of Mujahid and of most commentators.",
            "bn": "মহাসংবাদ বলতে কী বোঝানো হয়েছে, সে বিষয়ে তাফসীরকারেরা একমত নন। তাবারী ৭৮:২-এর তাফসীরে প্রশ্নটা শুরুই করেন এ কথা বলে: ব্যাখ্যাকারেরা এখানে মতভেদ করেছেন। একদল বলেছেন, এ হলো কুরআন। তাবারী মতটি বর্ণনা করেন মুজাহিদ থেকে। কুরতুবী ৭৮:৩-এর তাফসীরে একই কথা আনেন ইবন আব্বাস (রাঃ) থেকে, আবু সালিহের সূত্রে। প্রমাণ হিসেবে তিনি দেখান ৩৮:৬৭ ও ৩৮:৬৮: বলো, এ এক মহাসংবাদ, যা থেকে তোমরা মুখ ফিরিয়ে নিচ্ছ। তাঁর কথায়, কুরআন নিজেই নাবা, খবর আর কাহিনি, আর তা অতি মর্যাদাপূর্ণ খবর। বাগাভী বলেন, এটি মুজাহিদ এবং অধিকাংশ তাফসীরকারের মত।"
          },
          {
            "en": "A second group said the resurrection after death. At-Tabari reports it from Qatada by two chains, and from Ibn Zayd in the form Yawm al-Qiyama, the Day of Resurrection. Ibn Kathir's Arabic names Qatada and Ibn Zayd for the resurrection and Mujahid for the Qur'an, side by side, and does not rank them there. His abridged English and Ma'arif al-Qur'an both take the news to be the Day of Judgement. Al-Qurtubi then adds a third view under qila, it was said: the matter of the Prophet ﷺ, with no name attached to it.",
            "bn": "আরেক দল বলেছেন, এ হলো মৃত্যুর পরের পুনরুত্থান। তাবারী মতটি কাতাদা থেকে দুটি সনদে বর্ণনা করেন, আর ইবন যায়দ থেকে আনেন এই শব্দে: ইয়াওমুল কিয়ামাহ, কিয়ামতের দিন। ইবন কাসীর আরবি তাফসীরে পাশাপাশি দুটো মতই রাখেন: পুনরুত্থানের পক্ষে কাতাদা ও ইবন যায়দ, কুরআনের পক্ষে মুজাহিদ। সেখানে তিনি কোনোটিকে অগ্রাধিকার দেন না। তবে তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণ এবং মাআরিফুল কুরআন দুটোই সংবাদটিকে বিচার দিবস বলে ধরেছে। কুরতুবী এরপর 'কীলা', অর্থাৎ বলা হয়েছে, শব্দ দিয়ে তৃতীয় একটি মত আনেন: নবী ﷺ-এর বিষয়। এ মতের সঙ্গে কারও নাম জোড়া নেই।"
          },
          {
            "en": "Al-Muyassar joins the first two: the great news is the Qur'an, which brings word of the resurrection that the disbelievers of Quraysh doubted and denied. At-Tabari lists both groups with their chains and states no preference between them. Al-Qurtubi also preserves a different report, from ad-Dahhak from Ibn Abbas (RA): that the Jews asked the Prophet ﷺ about many things, and Allah informed him of their disagreement. None of these readings is set aside here. The verse itself names the news by its effect, and every reading keeps that effect: people split over it.",
            "bn": "মুয়াসসার প্রথম দুটো মতকে এক করে: মহাসংবাদ হলো কুরআন, আর কুরআন খবর দেয় পুনরুত্থানের। কুরাইশের কাফিররা এই পুনরুত্থান নিয়েই সন্দেহ করত, একে মিথ্যা বলত। তাবারী সনদসহ দুই দলের মতই তুলে ধরেন, কোনোটির পক্ষে নিজের রায় দেন না। কুরতুবী আরেকটি ভিন্ন বর্ণনাও রেখে দেন, দাহহাকের সূত্রে ইবন আব্বাস (রাঃ) থেকে: ইহুদিরা নবী ﷺ-কে অনেক বিষয়ে প্রশ্ন করেছিল, আর আল্লাহ তাঁকে তাদের মতভেদের খবর জানিয়ে দেন। এখানে কোনো মতকেই বাদ দেওয়া হচ্ছে না। আয়াত নিজেই সংবাদটাকে চিনিয়েছে তার ফল দিয়ে, আর প্রতিটি ব্যাখ্যাতেই সেই ফল অটুট: মানুষ এ নিয়ে ভাগ হয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Kinds of Disagreement",
          "bn": "মতভেদের দুই চেহারা"
        },
        "p": [
          {
            "en": "The second question is who was disagreeing with whom. Most of the commentators read mukhtalifun as a split between those who believed and those who denied. Ibn Kathir's Arabic is brief: the people hold two positions on it, believer and disbeliever. Al-Baghawi says only: so one affirms and one denies. At-Tabari reports Qatada with a sharp observation. The people became two men over it, an affirmer and a denier. As for death, they all acknowledged it, because they had seen it with their own eyes; they differed over the rising after death.",
            "bn": "দ্বিতীয় প্রশ্ন: মতভেদটা কার সঙ্গে কার? বেশিরভাগ তাফসীরকার মুখতালিফূন পড়েছেন বিশ্বাসী আর অস্বীকারকারীর মধ্যকার বিভক্তি হিসেবে। ইবন কাসীরের আরবি তাফসীর এখানে সংক্ষিপ্ত: এ বিষয়ে মানুষের দুটো অবস্থান, কেউ মুমিন, কেউ কাফির। বাগাভী শুধু এটুকু বলেন: একজন সত্য বলে মানে, আরেকজন মিথ্যা বলে। তাবারী কাতাদার একটি তীক্ষ্ণ পর্যবেক্ষণ বর্ণনা করেন। এ বিষয়ে মানুষ দুই রকম হয়ে গেল, একজন বিশ্বাস করে, আরেকজন অস্বীকার করে। মৃত্যুকে অবশ্য সবাই মেনে নিয়েছিল, কারণ নিজের চোখে তা দেখেছিল। তাদের মতভেদ ছিল মৃত্যুর পরে আবার জীবিত হওয়া নিয়ে।"
          },
          {
            "en": "Another strand places the differing among those who did not believe. Ibn Zayd, in at-Tabari on 78:2, has them say: this is the day you claim we and our fathers will live again; and they are in disagreement over it, not believing in it. As-Sa'di describes a dispute that grew long and a disagreement that spread by way of takdhib and istib'ad, denial and dismissing it as far-fetched. Al-Muyassar pairs doubt and denial in one sentence. Ma'arif al-Qur'an reports that some commentators saw the asking as half mockery and half doubt.",
            "bn": "আরেকটি ধারার মতে, মতভেদটা ছিল অবিশ্বাসীদের নিজেদের মধ্যেই। ৭৮:২-এর তাফসীরে তাবারী ইবন যায়দের যে কথা আনেন, তাতে তারা বলে: এই সেই দিন, যেদিন নাকি তোমাদের দাবি অনুযায়ী আমরা আর আমাদের বাপদাদারা আবার জীবিত হব। তারা এ নিয়ে মতভেদে আছে, আর তাতে বিশ্বাস করে না। সা'দী বলেন, বিবাদটা দীর্ঘ হয়েছিল, আর মতভেদ ছড়িয়ে পড়েছিল তাকযীব ও ইস্তিব'আদের পথে, অর্থাৎ মিথ্যা বলা আর অসম্ভব ভেবে উড়িয়ে দেওয়া। মুয়াসসার একটি বাক্যেই সন্দেহ আর অস্বীকার পাশাপাশি রাখে। মাআরিফুল কুরআন জানায়, কিছু তাফসীরকারের মতে তাদের প্রশ্নটা ছিল অর্ধেক ঠাট্টা, অর্ধেক সন্দেহ।"
          },
          {
            "en": "These are two different claims, and they are kept apart here with the names of those who hold them. The identification of the questioners with Quraysh or with the people of Makkah comes from al-Muyassar, from Ma'arif al-Qur'an and from the scholars of Arabic whom at-Tabari cites. The verse describes what those listeners did with the news in their own time. It licenses nothing against any living person or community, and it hands no reader a label to fix on anyone today, whether a neighbour, a relative or a whole people.",
            "bn": "এ দুটি আলাদা দাবি। তাই এখানে দুটিকে আলাদা রাখা হলো, যাঁরা যে মত দিয়েছেন তাঁদের নামসহ। প্রশ্নকারীরা কুরাইশ বা মক্কার লোক, এই পরিচয় এসেছে মুয়াসসার, মাআরিফুল কুরআন আর তাবারীর উদ্ধৃত কয়েকজন আরবি ভাষাবিদের কাছ থেকে। আয়াতটি বর্ণনা করছে, সেই শ্রোতারা তাদের নিজেদের সময়ে সংবাদটার সঙ্গে কী আচরণ করেছিল। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। প্রতিবেশী, আত্মীয় বা গোটা কোনো জাতির গায়ে সেঁটে দেওয়ার মতো কোনো তকমাও এ আয়াত পাঠকের হাতে তুলে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Narration on the Verse",
          "bn": "আয়াতের সঙ্গে জোড়া হাদিস নেই"
        },
        "p": [
          {
            "en": "None of the commentaries consulted here attaches a sound hadith to 78:3. Ma'arif al-Qur'an relates from Ibn Abbas (RA), without giving a chain, that when the revelation began the pagan Arabs would sit in circles discussing and criticising it, above all its talk of resurrection and judgement, which they held to be impossible. That describes the setting, offered as a report. It is not treated here as an established occasion of revelation, and al-Qurtubi's report from ad-Dahhak, mentioned above, stands beside it as one more view.",
            "bn": "এখানে যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই ৭৮:৩ আয়াতের সঙ্গে কোনো সহীহ হাদিস জুড়ে দেয়নি। মাআরিফুল কুরআন সনদ উল্লেখ না করে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করে: ওহি নাজিল শুরু হলে মুশরিক আরবরা গোল হয়ে বসে তা নিয়ে আলোচনা আর সমালোচনা করত। বিশেষ করে পুনরুত্থান আর বিচারের কথা তাদের কাছে অসম্ভব মনে হতো। এ বর্ণনা তখনকার পরিবেশের একটা ছবি দেয়, তবে শুধু খবর হিসেবেই। এখানে একে প্রমাণিত শানে নুযূল বলে ধরা হচ্ছে না। আগে উল্লেখ করা দাহহাকের সূত্রে কুরতুবীর বর্ণনাও এর পাশে আরেকটি মত হিসেবেই থাকছে।"
          },
          {
            "en": "There is a general narration about the surah, not attached to this verse. At-Tirmidhi narrates from Ibn Abbas (RA): Abu Bakr (RA) said, 'O Messenger of Allah! You have become grey.' He said: 'I have gone grey from Hud, al-Waqi'ah, al-Mursalat, 'Amma yatasa'alun and Idha ash-shamsu kuwwirat.' At-Tirmidhi grades it hasan gharib, saying it is known from Ibn Abbas only by this route, and he notes other versions of it, one of them mursal. It speaks of the surah as a whole, a surah that opens on this dispute.",
            "bn": "সূরা সম্পর্কে একটি সাধারণ বর্ণনা আছে, যা এ আয়াতের সঙ্গে জোড়া নয়। তিরমিযী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: আবু বকর (রাঃ) বললেন, 'হে আল্লাহর রাসূল! আপনার চুল তো পেকে গেছে।' তিনি বললেন: 'আমার চুল পাকিয়ে দিয়েছে হূদ, আল-ওয়াকিআ, আল-মুরসালাত, আম্মা ইয়াতাসাআলূন আর ইযাশ শামসু কুওভিরাত।' তিরমিযী একে হাসান গরীব বলেছেন। তাঁর কথায়, ইবন আব্বাস থেকে এটি কেবল এই সূত্রেই জানা যায়। এর অন্য কয়েকটি বর্ণনার কথাও তিনি উল্লেখ করেন, যার একটি মুরসাল। বর্ণনাটি পুরো সূরা নিয়ে, আর সে সূরার শুরুই এই বিবাদ দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Other Verses on the Dispute",
          "bn": "একই বিবাদ, অন্য আয়াতে"
        },
        "p": [
          {
            "en": "38:67 and 38:68 are the verses al-Qurtubi and al-Baghawi cite for the Qur'an reading: say, it is great news from which you turn away. Ibn Zayd, in at-Tabari, cites the same passage for the Day of Resurrection. 16:38 and 16:39 use almost the wording of 78:3. The deniers swear that Allah will not raise the dead; the reply is that He will, so as to make clear to them alladhi yakhtalifuna fihi, that over which they differ. There the differing is plainly about the resurrection, and the answer is that the rising itself will settle it.",
            "bn": "৩৮:৬৭ ও ৩৮:৬৮ আয়াতকে কুরতুবী ও বাগাভী কুরআন-মতের দলীল হিসেবে আনেন: বলো, এ এক মহাসংবাদ, যা থেকে তোমরা মুখ ফিরিয়ে নিচ্ছ। আবার তাবারীর বর্ণনায় ইবন যায়দ একই আয়াত টেনে আনেন কিয়ামতের দিন প্রসঙ্গে। ১৬:৩৮ ও ১৬:৩৯ আয়াতের শব্দ প্রায় ৭৮:৩ আয়াতের মতোই। অস্বীকারকারীরা কসম খেয়ে বলে, যে মরে আল্লাহ তাকে আর জীবিত করবেন না। জবাব আসে, অবশ্যই করবেন, যাতে তিনি তাদের সামনে স্পষ্ট করে দেন আল্লাযী ইয়াখতালিফূনা ফীহ, যা নিয়ে তারা মতভেদ করে। সেখানে মতভেদটা যে পুনরুত্থান নিয়ে, তা পরিষ্কার। আর জবাব হলো, পুনরুত্থান নিজেই এর মীমাংসা করে দেবে।"
          },
          {
            "en": "51:8 and 51:9 tell the deniers they are in qawl mukhtalif, differing speech, and that whoever is turned from it has been turned away. 27:66 traces their knowledge of the Hereafter running out, then doubt, then blindness, a sequence close to al-Muyassar's pairing of doubt with denial. 39:46 carries the question to its final court: You will judge between Your servants concerning that over which they used to differ. And within an-Naba itself, 78:17 names the Day of Decision as an appointed time, the date the dispute was always heading towards.",
            "bn": "৫১:৮ ও ৫১:৯ আয়াত অস্বীকারকারীদের বলে, তোমরা কাওলিম মুখতালিফ, পরস্পরবিরোধী কথার মধ্যে আছ। আর এ থেকে যে ফিরে যায়, তাকে আসলে ফিরিয়ে দেওয়া হয়েছে। ২৭:৬৬ আয়াত দেখায়, আখিরাত নিয়ে তাদের জ্ঞান ফুরিয়ে গেছে, তারপর এসেছে সন্দেহ, তারপর অন্ধত্ব। মুয়াসসার সন্দেহ আর অস্বীকারকে যেভাবে পাশাপাশি রেখেছে, এ ধাপগুলো তার কাছাকাছি। ৩৯:৪৬ প্রশ্নটাকে শেষ আদালতে নিয়ে যায়: আপনিই আপনার বান্দাদের মধ্যে ফয়সালা করবেন, যে বিষয়ে তারা মতভেদ করত। আর আন-নাবা সূরাতেই ৭৮:১৭ আয়াত বিচারের দিনকে বলে নির্ধারিত সময়। বিবাদটা শুরু থেকেই সেই তারিখের দিকে এগোচ্ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Living as if It Were Settled",
          "bn": "মীমাংসিত বিষয়ের মতো জীবন"
        },
        "p": [
          {
            "en": "Qatada's remark is the place to begin. No one in Makkah argued about death, because everyone had watched it happen; the quarrel began at what comes after. Many people today hold the same line in practice. Death is certain and planned for, with wills, savings and burial plots arranged in advance, while the rising is left as something to discuss. A believer can test himself here. Which of my plans assume that the news is true? Which of them would look exactly the same if I were one of those still arguing?",
            "bn": "শুরু করা যায় কাতাদার কথাটা দিয়ে। মক্কায় কেউ মৃত্যু নিয়ে তর্ক করেনি, কারণ সবাই তা ঘটতে দেখেছে। ঝগড়া শুরু হয়েছে তার পরের অংশ নিয়ে। আজও অনেক মানুষ কাজেকর্মে ঠিক এই সীমারেখাই মেনে চলে। মৃত্যু নিশ্চিত, তাই তার প্রস্তুতিও আছে: ওসিয়ত, সঞ্চয়, কবরের জায়গা আগেভাগে ঠিক করা। অথচ পুনরুত্থান থেকে যায় আলোচনার বিষয় হয়ে। একজন মুমিন এখানে নিজেকে যাচাই করতে পারেন। আমার কোন পরিকল্পনাগুলো ধরে নেয় যে সংবাদটা সত্য? আর কোনগুলো হুবহু একই থাকত, যদি আমিও তর্ক করতে থাকা লোকদের একজন হতাম?"
          },
          {
            "en": "The verse also describes a kind of talk. They were asking one another, and as-Sa'di calls it a dispute that grew long. Talk about the Hereafter can become a substitute for preparing for it: debates about signs, timetables and details, with no change in prayer, debts or speech. A practical week might look like this. Settle one debt or one wrong you owe someone. Pray one prayer as a person who will be raised and asked about it. And when the subject comes up among friends, close the conversation with something to do rather than something to argue over.",
            "bn": "আয়াতটি এক ধরনের আলাপেরও ছবি আঁকে। তারা একে অন্যকে জিজ্ঞেস করছিল, আর সা'দী বলেন, সে বিবাদ দীর্ঘ হয়ে গিয়েছিল। আখিরাত নিয়ে কথা বলাটাই কখনো কখনো আখিরাতের প্রস্তুতির জায়গা দখল করে নেয়। আলামত, সময়সূচি আর খুঁটিনাটি নিয়ে বিতর্ক চলে, অথচ নামাজ, দেনা বা মুখের কথায় কোনো বদল আসে না। একটা বাস্তব সপ্তাহ হতে পারে এরকম। কারও কাছে একটা দেনা বা একটা অন্যায়ের দায় থাকলে তা মিটিয়ে দিন। এক ওয়াক্ত নামাজ এমনভাবে পড়ুন, যেন জানেন, আপনাকে আবার ওঠানো হবে আর এই নামাজ সম্পর্কে জিজ্ঞেস করা হবে। আর বন্ধুদের মধ্যে প্রসঙ্গটা উঠলে আলাপ শেষ করুন করণীয় কিছু দিয়ে, তর্কের নতুন বিষয় দিয়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking to Be Guided Through",
          "bn": "মতভেদের মাঝে পথ চাওয়া"
        },
        "p": [
          {
            "en": "Muslim narrates that Abu Salama ibn Abd ar-Rahman asked A'isha (RA) how the Prophet ﷺ opened his prayer when he rose at night. She said he would open it with: 'O Allah, Lord of Jibril, Mika'il and Israfil, Originator of the heavens and the earth, Knower of the unseen and the seen, You judge between Your servants in what they used to differ over. Guide me, by Your leave, to the truth in what has been differed over, for You guide whom You will to a straight path.' It is not attached to 78:3, but it turns the verse's word for differing into a request.",
            "bn": "মুসলিম বর্ণনা করেন, আবু সালামা ইবন আবদির রহমান আয়েশা (রাঃ)-কে জিজ্ঞেস করেছিলেন, নবী ﷺ রাতে উঠে কী দিয়ে নামাজ শুরু করতেন। উত্তরে তিনি বলেন, এই দুআ দিয়ে: 'হে আল্লাহ, জিবরীল, মীকাঈল ও ইসরাফীলের রব, আসমান ও যমীনের স্রষ্টা, গায়েব ও প্রকাশ্যের জ্ঞানী! আপনার বান্দারা যে বিষয়ে মতভেদ করত, আপনিই তার ফয়সালা করেন। যে সত্য নিয়ে মতভেদ হয়েছে, আপনার অনুমতিতে আমাকে সেদিকে পথ দেখান। নিশ্চয়ই আপনি যাকে চান, সরল পথে পরিচালিত করেন।' এ দুআ ৭৮:৩ আয়াতের সঙ্গে জোড়া নয়। তবে আয়াতে মতভেদের যে শব্দ, এ দুআ সেটাকেই একটা প্রার্থনায় বদলে দেয়।"
          },
          {
            "en": "Some questions to carry from the verse. What part of the great news do I affirm in words while my week argues the other side? When I hear people quarrel over the truth, does their quarrel become my excuse for standing aside? Do I come to the Qur'an expecting news meant for me, or a subject to have views about? And if Qatada is right that no one disputes the death they have seen, what would I change if I held what follows it with the same certainty?",
            "bn": "আয়াত থেকে সঙ্গে নেওয়ার মতো কয়েকটি প্রশ্ন। মহাসংবাদের কোন অংশ আমি মুখে স্বীকার করি, অথচ সপ্তাহজুড়ে আমার কাজকর্ম বলে উল্টো কথা? সত্য নিয়ে মানুষকে ঝগড়া করতে শুনলে কি সেই ঝগড়াই আমার দূরে সরে থাকার অজুহাত হয়ে যায়? কুরআনের কাছে আমি কি যাই আমার জন্য পাঠানো খবরের আশায়, নাকি মতামত দেওয়ার মতো একটা বিষয় হিসেবে? আর কাতাদার কথাই যদি ঠিক হয় যে চোখে দেখা মৃত্যু নিয়ে কেউ তর্ক করে না, তবে তার পরের অংশকেও একই নিশ্চয়তায় ধরলে আমি কী বদলাতাম?"
          }
        ]
      }
    ]
  },
  "78:6": {
    "sections": [
      {
        "h": {
          "en": "Signs After the Double Warning",
          "bn": "দুবার সতর্ক করার পর নিদর্শন"
        },
        "p": [
          {
            "en": "Surah an-Naba', which Ibn Kathir's abridged English heads as revealed in Makkah, opens with people questioning each other about the great news, the matter over which they disagree. Twice comes the reply kalla, no, they will come to know (78:4 and 78:5). Then, with no word of transition, the surah asks: a-lam naj'ali al-arda mihada, have We not made the earth a resting place? These four Arabic words open a list of making and building that runs to 78:16, before 78:17 announces that the Day of Decision is an appointed time.",
            "bn": "সূরা আন-নাবা, ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ যাকে মক্কায় অবতীর্ণ বলে চিহ্নিত করে, শুরু হয় একদল লোকের কথা দিয়ে। তারা মহাসংবাদ নিয়ে একে অন্যকে জিজ্ঞেস করছে, যে বিষয়ে তাদের মতভেদ। জবাব আসে দুবার: কাল্লা, কক্ষনো না, তারা শীঘ্রই জানবে (৭৮:৪ ও ৭৮:৫)। তারপর কোনো ভূমিকা ছাড়াই সূরা প্রশ্ন তোলে: আলাম নাজআলিল আরদা মিহাদা, আমি কি যমীনকে শয্যা বানাইনি? আরবির এই চারটি শব্দ দিয়ে শুরু হয় বানানো আর গড়ে তোলার এক তালিকা, যা চলে ৭৮:১৬ পর্যন্ত। এরপর ৭৮:১৭ ঘোষণা করে, মীমাংসার দিন নির্ধারিত হয়ে আছে।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the kalla of 78:4 and 78:5 as a closing of the debate: this matter cannot be understood by question and answer or by dispute and debate, and its reality will be understood when they face it. Then, it says, the Qur'an points to demonstrations of His power, to show that it is not impossible for Allah to destroy this world and create it again, and the earth comes first among them. The reflections on 78:3 and 78:9 take up the news itself and the frame of the list; this article stays with the first exhibit.",
            "bn": "মাআরিফুল কুরআন ৭৮:৪ ও ৭৮:৫-এর কাল্লাকে পড়ে তর্কের ইতি টানা হিসেবে। প্রশ্নোত্তর কিংবা বাদানুবাদ দিয়ে এ বিষয় বোঝা যায় না। এর বাস্তবতা তারা বুঝবে যখন তার মুখোমুখি হবে। তারপর, মাআরিফের ভাষায়, কুরআন আল্লাহর কুদরতের নানা নিদর্শনের দিকে ইশারা করে, যাতে বোঝা যায় এই জগৎ ধ্বংস করে আবার সৃষ্টি করা আল্লাহর পক্ষে অসম্ভব নয়। সেসব নিদর্শনের প্রথমটি যমীন। ৭৮:৩ ও ৭৮:৯-এর আলোচনায় সংবাদটি আর তালিকার কাঠামো নিয়ে কথা হয়েছে। এ লেখা থাকবে প্রথম নিদর্শনটির কাছেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Mihad: Ground Made Ready",
          "bn": "মিহাদ: প্রস্তুত করে রাখা মাটি"
        },
        "p": [
          {
            "en": "The verse is a question with a negative inside it: a-lam, have We not. As-Sa'di unfolds it as a reminder of favour: did We not bestow great blessings on you, and make the earth a mihad for you? Al-Muyassar keeps the question mark in its own paraphrase: have We not made the earth smoothed for you, like bedding? Neither turns it into a bare statement. The hearer is asked to answer, and whoever is asked has slept on the ground in question the night before.",
            "bn": "শুরুতেই আলাম: না-বোধক শব্দ জুড়ে দেওয়া প্রশ্ন, আমি কি করিনি? সা'দী একে খুলে বলেন অনুগ্রহের কথা মনে করিয়ে দেওয়া হিসেবে: আমি কি তোমাদের বড় বড় নিয়ামত দিইনি, তোমাদের জন্য যমীনকে মিহাদ বানাইনি? মুয়াসসার নিজের ব্যাখ্যাতেও প্রশ্নটা প্রশ্নই রাখে: আমি কি যমীনকে তোমাদের জন্য বিছানার মতো সমান করে দিইনি? দুজনের কেউই একে নিছক বিবৃতি বানিয়ে ফেলেননি। শ্রোতাকে জবাব দিতে বলা হচ্ছে। আর যাকে প্রশ্নটা করা হচ্ছে, সে আগের রাতেই ঘুমিয়েছে ঠিক সেই মাটির উপর।"
          },
          {
            "en": "What is a mihad? The glosses fetched for this verse circle a single picture. At-Tabari: a mihad for you, which you stretch yourselves out upon and spread as bedding; and he reports through his chain from Qatada the single word bisat, a spread carpet. Al-Qurtubi: al-wita' wal-firash, what is laid underfoot and what is spread to lie on. Al-Baghawi gives one word, firash, a bed. Each of them defines the word by its use: not what the earth is made of, but what a person does on it.",
            "bn": "মিহাদ জিনিসটা কী? এ আয়াতের জন্য সংগ্রহ করা ব্যাখ্যাগুলো একটা ছবিকেই ঘিরে থাকে। তাবারী বলেন: তোমাদের জন্য মিহাদ, যার উপর তোমরা গা এলিয়ে দাও, যাকে বিছানা করে বিছিয়ে নাও। নিজের সনদে তিনি কাতাদা থেকে একটিমাত্র শব্দ বর্ণনা করেন: বিসাত, বিছানো গালিচা। কুরতুবী বলেন: আল-ওয়িতা ওয়াল-ফিরাশ, পায়ের নিচে যা পাতা থাকে আর শোয়ার জন্য যা বিছানো হয়। বাগাভী দেন এক শব্দ: ফিরাশ, বিছানা। সবাই শব্দটির অর্থ বলেন তার ব্যবহার দিয়ে। যমীন কী দিয়ে তৈরি, তা নয়। মানুষ তার উপর কী করে, সেটাই তাঁদের কথা।"
          },
          {
            "en": "Two commentators add qualities. Ibn Kathir, in the Arabic, calls the earth mumahhada, smoothed, for all creatures, and dhalul for them, tractable; then three words, qarra, sakina, thabita: settled, still and firm. As-Sa'di adds the purpose: mumahhada and muhayya'a, smoothed and made ready, for you and for your interests, and he names three of them: tilled fields, dwellings and roads. The tafsirs fetched here say nothing about what lies beneath the surface, and this article adds nothing to them.",
            "bn": "দুজন তাফসীরকার কিছু গুণ যোগ করেন। ইবন কাসীর আরবিতে যমীনকে বলেন মুমাহহাদা, সব সৃষ্টির জন্য সমান করে দেওয়া, আর তাদের জন্য যালূল, বশ মানানো। তারপর তিনটি শব্দ: কাররা, সাকিনা, সাবিতা, অর্থাৎ স্থির, শান্ত ও মজবুত। সা'দী যোগ করেন উদ্দেশ্য: মুমাহহাদা ও মুহাইয়াআ, সমান করা আর প্রস্তুত, তোমাদের জন্য ও তোমাদের প্রয়োজনের জন্য। প্রয়োজনের তিনটি তিনি নাম ধরে বলেন: চাষের জমি, বাসস্থান আর পথঘাট। মাটির নিচে কী আছে, সে বিষয়ে এখানে সংগ্রহ করা তাফসীরগুলো কিছু বলে না, আর এই লেখাও তাদের কথায় কিছু জোড়ে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Read as Mahd, a Cradle",
          "bn": "মাহদ পাঠে দোলনার ছবি"
        },
        "p": [
          {
            "en": "Al-Qurtubi records one more thing. After citing 2:22, the One who made the earth a firash for you, he notes that the word has also been read mahdan, without naming who read it. Its meaning, he says, is that the earth is to people as the mahd is to an infant: the thing smoothed out for him, on which he is laid down to sleep. Mahd is the Qur'an's word for a cradle elsewhere too: in 19:29 Maryam's people ask how they can speak to one who is in the mahd, a child.",
            "bn": "কুরতুবী আরও একটি কথা লিখে রাখেন। ২:২২ উদ্ধৃত করার পর, যেখানে আছে তিনি তোমাদের জন্য যমীনকে ফিরাশ বানিয়েছেন, তিনি জানান শব্দটি মাহদান হিসেবেও পড়া হয়েছে। কে পড়েছেন, তা তিনি বলেননি। তাঁর ভাষায় এর অর্থ: শিশুর জন্য মাহদ যেমন, মানুষের জন্য যমীন তেমন। মাহদ হলো যা শিশুর জন্য সমান করে পাতা হয়, আর যার উপর তাকে শুইয়ে ঘুম পাড়ানো হয়। কুরআনের অন্য জায়গাতেও মাহদ মানে দোলনা। ১৯:২৯ আয়াতে মারইয়ামের কওম বলে, যে শিশু মাহদে আছে, তার সঙ্গে আমরা কীভাবে কথা বলব?"
          },
          {
            "en": "In 20:53 and 43:10, which say the same of the earth as a statement rather than a question, the text printed here has mahdan; the reflection on 20:53 sets out the reciters' forms there. The picture al-Qurtubi gives is worth staying with. A cradle is prepared by someone else, before the child can ask for it, and the child does nothing to earn it. He is set down in it and he sleeps. The reading asks the grown hearer to see the ground beneath him the same way.",
            "bn": "২০:৫৩ আর ৪৩:১০ যমীন সম্পর্কে একই কথা বলে, তবে প্রশ্নের আকারে নয়, বিবৃতির আকারে। এখানে ছাপা পাঠে সেখানে আছে মাহদান। ক্বারীদের ভিন্ন ভিন্ন রূপের কথা ২০:৫৩-এর আলোচনায় বলা হয়েছে। কুরতুবীর আঁকা ছবিটার কাছে একটু থামা যায়। দোলনা তৈরি করে অন্য কেউ, শিশু চাওয়ার আগেই। শিশু তা পাওয়ার জন্য কিছুই করে না। তাকে শুধু তাতে শুইয়ে দেওয়া হয়, আর সে ঘুমিয়ে পড়ে। বড় হয়ে যাওয়া শ্রোতাকেও এই পাঠ ডাকে নিজের পায়ের নিচের মাটিকে ঠিক এভাবে দেখতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Proof, Favour or Oneness",
          "bn": "প্রমাণ, অনুগ্রহ, নাকি তাওহীদ"
        },
        "p": [
          {
            "en": "Why does the answer to a dispute about the Day begin with the ground? The commentators fetched for this verse give the list more than a single task. Al-Qurtubi is direct: He pointed them to His power over the raising; that is, Our power in bringing these things into being is greater than Our power in bringing back. Ibn Kathir's Arabic says that Allah begins to show His great power to create strange and wondrous things, which point to His power over whatever He wills of the Return and other matters.",
            "bn": "কিয়ামত নিয়ে বিবাদের জবাব মাটি দিয়ে শুরু হয় কেন? এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলো তালিকাটিকে কেবল একটি কাজ দেয় না। কুরতুবী সোজাসুজি বলেন: তিনি তাদের পুনরুত্থানের উপর তাঁর কুদরতের দিকে পথ দেখিয়েছেন। অর্থাৎ এসব জিনিস অস্তিত্বে আনার যে কুদরত আমার, তা ফিরিয়ে আনার কুদরতের চেয়ে বড়। ইবন কাসীরের আরবি পাঠ বলে, আল্লাহ এখানে বিস্ময়কর ও অভিনব জিনিস সৃষ্টির মহা কুদরত দেখাতে শুরু করেন। এসব জিনিস দেখিয়ে দেয়, আখিরাতে ফিরিয়ে আনা হোক বা অন্য কিছু, যা-ই তিনি চান, তার উপর তাঁর ক্ষমতা আছে।"
          },
          {
            "en": "At-Tabari puts the weight elsewhere. Allah, he says, is counting out against these idolaters His favours and kindnesses to them, and their ingratitude for what He gave them, while threatening them with the kinds of punishment He has prepared for them when they come to Him. On his reading the earth is evidence of a different sort: less that the Return is possible than that its deniers have lived on a gift they never thanked for. As-Sa'di's paraphrase, did We not bestow great blessings on you, sits close to his.",
            "bn": "তাবারী জোর দেন অন্য জায়গায়। তাঁর মতে আল্লাহ এখানে এই মুশরিকদের বিরুদ্ধে গুনে গুনে তুলে ধরছেন তাদের প্রতি তাঁর নিয়ামত আর অনুগ্রহ, আর যা তিনি দিয়েছেন তার প্রতি তাদের অকৃতজ্ঞতা। সেই সঙ্গে তাদের হুঁশিয়ার করছেন সেই নানা রকম শাস্তির ব্যাপারে, যা তাঁর কাছে ফেরার সময় তাদের জন্য তৈরি রাখা আছে। তাঁর পাঠে যমীন ভিন্ন ধরনের সাক্ষী। আখিরাত যে সম্ভব, সেটা ততটা নয়। বরং এটা যে, যারা আখিরাত অস্বীকার করে, তারা এমন এক দানের উপর বেঁচে আছে, যার জন্য কখনো শুকরিয়া জানায়নি। সা'দীর ব্যাখ্যা, আমি কি তোমাদের বড় বড় নিয়ামত দিইনি, তাঁর কথার কাছাকাছি।"
          },
          {
            "en": "Al-Baghawi gives a third purpose in a single clause: then He mentioned His works so that they would know His oneness. These are not rival readings that cancel each other, and none of the commentators here argues against another. They are three emphases on one list: the power that can repeat what it began, the kindness that was met with ingratitude, and the oneness of the Maker. The verse lets the earth carry all three.",
            "bn": "বাগাভী এক বাক্যে তৃতীয় এক উদ্দেশ্যের কথা বলেন: তারপর তিনি নিজের সৃষ্টিকর্মের উল্লেখ করলেন, যাতে তারা তাঁর তাওহীদ জানতে পারে। এগুলো পরস্পরকে বাতিল করে দেওয়া প্রতিদ্বন্দ্বী মত নয়। এখানে কোনো তাফসীরকার অন্যজনের বিরুদ্ধে কথা বলেননি। একই তালিকার উপর তিনটি ভিন্ন জোর: যে কুদরত শুরু করা জিনিস আবার ফিরিয়ে আনতে পারে, যে অনুগ্রহের জবাব এসেছে অকৃতজ্ঞতায়, আর স্রষ্টার একত্ব। আয়াতটি যমীনের কাঁধে তিনটিই তুলে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "No Report, Many Echoes",
          "bn": "বর্ণনা নেই, প্রতিধ্বনি অনেক"
        },
        "p": [
          {
            "en": "None of the commentators fetched for this verse attaches a hadith to it, so this article quotes none. The Qur'an supplies the companions. 2:22, which al-Qurtubi cites, calls the earth a firash in the same breath as the sky a structure, and draws from both the command not to set up rivals to Allah. In 71:19 Nuh (AS) reminds his people that Allah made the earth a bisat for them, the word at-Tabari reports from Qatada. 67:15 calls it dhalul, Ibn Kathir's word, and ends: and to Him is the rising.",
            "bn": "এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীরে এর সঙ্গে কোনো হাদীস জোড়া নেই, তাই এ লেখাতেও কোনো হাদীস উদ্ধৃত হয়নি। সঙ্গী আয়াত কুরআন নিজেই জোগায়। ২:২২, যা কুরতুবী উদ্ধৃত করেন, একই নিঃশ্বাসে যমীনকে বলে ফিরাশ আর আকাশকে বলে ছাদ। দুটো থেকেই সে টেনে আনে আদেশ: আল্লাহর সমকক্ষ দাঁড় করিয়ো না। ৭১:১৯ আয়াতে নূহ (আঃ) তাঁর কওমকে মনে করিয়ে দেন, আল্লাহ তোমাদের জন্য যমীনকে বিসাত বানিয়েছেন। কাতাদা থেকে তাবারী ঠিক এই শব্দটিই বর্ণনা করেছেন। ৬৭:১৫ একে বলে যালূল, ইবন কাসীরের শব্দ, আর শেষ হয় এই কথায়: তাঁর কাছেই পুনরুত্থান।"
          },
          {
            "en": "51:48 turns the same picture into praise: the earth, We spread it out, fa-ni'ma al-mahidun, and how excellent are those who smooth it. The word is from the root of our verse, m-h-d, and Allah names Himself by the act. 30:27 speaks to the argument al-Qurtubi makes: He begins creation, then repeats it, and that is easier for Him. Our verse offers the first making, still under the listener's feet, as the ground for accepting the second.",
            "bn": "৫১:৪৮ একই ছবিকে প্রশংসায় রূপ দেয়: আর যমীন, আমি তা বিছিয়েছি, ফানি'মাল মাহিদূন, কত চমৎকার বিছিয়ে দেনেওয়ালা আমি! শব্দটি আমাদের আয়াতের ধাতু ম-হ-দ থেকেই, আর আল্লাহ এই কাজ দিয়েই নিজের পরিচয় দেন। কুরতুবী যে যুক্তি দেন, ৩০:২৭ সে কথাই বলে: তিনিই সৃষ্টির সূচনা করেন, তারপর তা আবার করবেন, আর সেটা তাঁর জন্য আরও সহজ। আমাদের আয়াত প্রথম সৃষ্টিকে, যা এখনো শ্রোতার পায়ের নিচে, দ্বিতীয়টিকে মেনে নেওয়ার ভিত্তি হিসেবে সামনে রাখে।"
          },
          {
            "en": "The same root runs in two further directions. 30:44 says that those who do righteous work are yamhadun for themselves: they are smoothing out a place for their own selves. And mihad, the very noun of 78:6, is used in 7:41 and 2:206 for what the wrongdoers will have in Hell: a resting place of it, and how wretched a resting place. The earth was smoothed for everyone without being asked. What comes after it is a place each person prepares by what he does.",
            "bn": "একই ধাতু আরও দুই দিকে গেছে। ৩০:৪৪ বলে, যারা নেক আমল করে, তারা নিজেদের জন্য ইয়ামহাদূন: নিজেদের জন্যই জায়গা সমান করে প্রস্তুত করছে। আর ৭৮:৬-এর এই মিহাদ শব্দটিই ৭:৪১ ও ২:২০৬ আয়াতে এসেছে জাহান্নামে যালিমদের জন্য যা থাকবে, তার বর্ণনায়: সেখানকার শয্যা, আর কত নিকৃষ্ট সে শয্যা! যমীন সবার জন্য সমান করে দেওয়া হয়েছিল, কেউ চাওয়ার আগেই। এর পরে যা আসে, সে জায়গা প্রত্যেকে প্রস্তুত করে নিজের আমল দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Standing on the Answer",
          "bn": "জবাবের উপর দাঁড়িয়ে"
        },
        "p": [
          {
            "en": "The askers of 78:1 argued while standing on the first exhibit. Ibn Kathir describes them as rejecting the Day, and at-Tabari as idolaters who met favours with ingratitude. The verse describes them as its text describes them, and licenses nothing against any living person or community. Its question reaches the reader as well, because a person can believe in the Return in words and still treat the ground beneath him as a thing that simply happens to be there.",
            "bn": "৭৮:১ আয়াতের প্রশ্নকারীরা তর্ক করছিল প্রথম নিদর্শনটির উপর দাঁড়িয়েই। ইবন কাসীর তাদের বর্ণনা দেন কিয়ামত অস্বীকারকারী হিসেবে, আর তাবারী বলেন তারা এমন মুশরিক, যারা নিয়ামতের জবাব দিয়েছে অকৃতজ্ঞতায়। আয়াত তাদের সম্পর্কে ততটুকুই বলে, যতটুকু এর পাঠে আছে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর বৈধতা এটি দেয় না। এর প্রশ্নটি পাঠকের কাছেও পৌঁছায়। কারণ মুখে আখিরাতে বিশ্বাস রেখেও মানুষ পায়ের নিচের মাটিকে ভাবতে পারে এমন কিছু, যা কেবল ঘটনাক্রমে সেখানে পড়ে আছে।"
          },
          {
            "en": "Lived, the verse is a habit of noticing. Before getting up in the morning, register what held you all night: a floor that did not move, a building standing on settled ground. On the way to work, the road is one of as-Sa'di's three interests; at the table, the field is another; coming home, the dwelling is the third. None of it is background. Each is a line in at-Tabari's count of favours, and each, on al-Qurtubi's reading, is also an argument: the One who made this can make it again.",
            "bn": "জীবনে এ আয়াত মানে খেয়াল করার অভ্যাস। সকালে ওঠার আগে লক্ষ করুন, সারারাত আপনাকে কী ধরে রেখেছিল: এমন মেঝে, যা নড়েনি, স্থির মাটির উপর দাঁড়ানো একটা দালান। কাজে যাওয়ার পথটা সা'দীর বলা তিনটি প্রয়োজনের একটি। খাবারের সময় মনে পড়ুক ক্ষেতের কথা, সেটা আরেকটি। ঘরে ফিরলে বাসস্থান, সেটা তৃতীয়টি। এর কোনোটাই নিছক পটভূমি নয়। প্রতিটি তাবারীর গোনা নিয়ামতের তালিকার একেকটি লাইন। আর কুরতুবীর পাঠে প্রতিটিই একেকটি যুক্তিও: যিনি এটা বানিয়েছেন, তিনি আবার বানাতে পারেন।"
          },
          {
            "en": "In a hard season the verse speaks more gently. Someone who has lost his footing in work, health or family can still count what has not moved. The cradle reading helps here: the infant does not hold the cradle up; he is held. The ground was made ready before you needed it, and it is still under you. That is no promise that nothing will shake. It is a reminder that you were provided for before you could ask.",
            "bn": "কঠিন সময়ে আয়াতটি আরও কোমল সুরে কথা বলে। কাজে, স্বাস্থ্যে বা পরিবারে যার পায়ের নিচের মাটি সরে গেছে, সেও গুনে দেখতে পারে কী কী এখনো সরেনি। দোলনার পাঠ এখানে কাজে আসে। শিশু দোলনাকে ধরে রাখে না, দোলনাই তাকে ধরে রাখে। আপনার দরকার হওয়ার আগেই মাটি প্রস্তুত করা ছিল, আর তা এখনো আপনার পায়ের নিচে আছে। এর মানে এই নয় যে কিছুই আর কাঁপবে না। এর মানে, চাওয়ার আগেই আপনার জন্য ব্যবস্থা করে রাখা হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer From the Bedding",
          "bn": "বিছানা থেকে একটি দোয়া"
        },
        "p": [
          {
            "en": "No Sunnah supplication is attached to this verse in the sources fetched. What follows is a short supplication in the verse's own vocabulary, offered as such and not as a narration: O Allah, You made the earth a resting place for me before I knew to ask. Make me grateful for the ground I stand on, and do not let me dispute what my own feet bear witness to. Make my deeds a good resting place for me in the life to come, and raise me among those who believed the great news.",
            "bn": "এখানে সংগ্রহ করা উৎসগুলোতে এ আয়াতের সঙ্গে কোনো মাসনূন দোয়া জোড়া নেই। নিচের দোয়াটি আয়াতের নিজের শব্দ দিয়ে সাজানো। এটি কোনো বর্ণনা নয়, শুধু দোয়া হিসেবেই দেওয়া হলো: হে আল্লাহ, আমি চাইতে শেখার আগেই তুমি যমীনকে আমার জন্য শয্যা বানিয়েছ। যে মাটির উপর দাঁড়িয়ে আছি, তার জন্য আমাকে কৃতজ্ঞ বানাও। আমার নিজের পা যার সাক্ষ্য দেয়, তা নিয়ে আমাকে বিবাদে জড়াতে দিয়ো না। পরকালে আমার আমলকে আমার জন্য উত্তম শয্যা বানাও, আর যারা মহাসংবাদে বিশ্বাস করেছে, তাদের সঙ্গে আমাকে ওঠাও।"
          },
          {
            "en": "When you lie down tonight, the words can be shorter: You smoothed this ground for me; smooth for me what comes after it. The prayer asks for nothing the verse does not already point to. The first resting place was given without being asked for. The second is the place that 30:44 says a person smooths out for himself by righteous work, and the prayer asks for help in doing it.",
            "bn": "আজ রাতে শোয়ার সময় কথাগুলো আরও ছোট হতে পারে: এই মাটি তুমি আমার জন্য সমান করেছ, এর পরে যা আসে, তাও আমার জন্য সমান করে দাও। আয়াত যার দিকে ইশারা করে না, এমন কিছু এ দোয়া চায় না। প্রথম শয্যা দেওয়া হয়েছিল না চাইতেই। দ্বিতীয়টি সেই জায়গা, যা ৩০:৪৪ অনুযায়ী মানুষ নিজের নেক আমল দিয়ে নিজের জন্য সমান করে নেয়। দোয়াটি সেই কাজে সাহায্য চায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Floor Keeps Asking",
          "bn": "মেঝে বারবার যা জিজ্ঞেস করে"
        },
        "p": [
          {
            "en": "Some questions to carry. What did I stand on, sit on and sleep on today without once thinking that it had been made ready for me? When doubt about the Return comes, have I looked down at what is holding me up? Which of the three, the field, the house or the road, have I treated as mine by right rather than as given? And if those who do good are smoothing out a place for themselves, what did I lay down this week?",
            "bn": "সঙ্গে রাখার মতো কয়েকটি প্রশ্ন। আজ কিসের উপর দাঁড়িয়েছি, বসেছি, ঘুমিয়েছি, অথচ একবারও ভাবিনি যে তা আমার জন্য প্রস্তুত করে রাখা হয়েছিল? আখিরাত নিয়ে সন্দেহ জাগলে আমি কি একবার নিচে তাকিয়ে দেখেছি, কী আমাকে ধরে রেখেছে? ক্ষেত, ঘর আর পথ, এই তিনটির কোনটিকে আমি দান না ভেবে নিজের পাওনা বলে ধরে নিয়েছি? আর যারা ভালো কাজ করে, তারা যদি নিজেদের জন্য জায়গা সমান করে নেয়, এ সপ্তাহে আমি কী বিছিয়ে রেখেছি?"
          },
          {
            "en": "The verse is four words and a question mark. It does not argue at length; it points at the floor and waits. The surah goes on to the mountains, the pairs, sleep, night and day, the heavens, the lamp and the rain, and then to the Day itself. But the first thing it asked the disputers to look at was the thing they could never stop touching. Each time you rest your weight on the ground, the question is put again.",
            "bn": "আয়াতটি চারটি শব্দ আর একটি প্রশ্নবোধক চিহ্ন। লম্বা যুক্তি নেই। মেঝের দিকে আঙুল তুলে সে অপেক্ষা করে। এরপর সূরা যাবে পাহাড়, জোড়া, ঘুম, রাত ও দিন, আকাশ, প্রদীপ আর বৃষ্টির কথায়, তারপর সেই দিনটির কথায়। কিন্তু বিবাদকারীদের প্রথম যে জিনিসের দিকে তাকাতে বলা হয়েছিল, সেটা এমন জিনিস, যার ছোঁয়া থেকে তারা কখনো সরে থাকতে পারত না। যতবার আপনি মাটিতে শরীরের ভার রাখেন, প্রশ্নটা আবার করা হয়।"
          }
        ]
      }
    ]
  },
  "78:8": {
    "sections": [
      {
        "h": {
          "en": "From Mountains to the Listener",
          "bn": "পাহাড় থেকে শ্রোতার দিকে"
        },
        "p": [
          {
            "en": "Wa-khalaqnakum azwaja: and We created you in pairs. In Arabic it is two words. The first fuses verb, subject and object into a single word, khalaqna-kum, We created you; the second, azwaja, says how. It is the third of the reminders that follow the double warning of 78:4 and 78:5, and the first that is about people rather than the ground under them. Ibn Kathir's abridged English text names what the whole run is for in a single line: proof of Allah's ability to do whatever He wishes concerning the Hereafter.",
            "bn": "ওয়া খালাকনাকুম আযওয়াজা: আর আমি তোমাদের সৃষ্টি করেছি জোড়ায় জোড়ায়। আরবিতে মাত্র দুটি শব্দ। প্রথম শব্দে ক্রিয়া, কর্তা আর কর্ম মিলে এক হয়ে গেছে: খালাকনা-কুম, আমি তোমাদের সৃষ্টি করেছি। দ্বিতীয় শব্দ আযওয়াজা বলে দেয়, কীভাবে। ৭৮:৪ ও ৭৮:৫ আয়াতের দুবারের হুঁশিয়ারির পর যে স্মরণগুলো আসে, এটি তার তৃতীয়। আগের দুটি ছিল পায়ের নিচের মাটি নিয়ে, এটিই প্রথম মানুষকে নিয়ে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি পাঠ গোটা ধারার উদ্দেশ্য এক কথায় বলে দেয়: আখিরাতের ব্যাপারে আল্লাহ যা চান তা-ই করতে পারেন, এ তারই প্রমাণ।"
          },
          {
            "en": "Ma'arif al-Qur'an, commenting on 78:4 to 78:8 as a single block, names the aim of the run: the Qur'an points to demonstrations of His power to prove that it is not impossible for Allah to destroy this entire world and re-create it once again. Among them it lists the creation of earth, mountains, human beings, males and females. The hinge between threat and proof is treated in the article on 78:3, and the earth as a resting place has its own at 78:6. The list now reaches the people who are listening to it.",
            "bn": "মাআরিফুল কুরআন ৭৮:৪ থেকে ৭৮:৮ পর্যন্ত এক সঙ্গে আলোচনা করে এই ধারার উদ্দেশ্যটা বলে দেয়। কুরআন আল্লাহর ক্ষমতার নানা নিদর্শনের দিকে ইশারা করছে, যাতে বোঝা যায়, গোটা দুনিয়া ধ্বংস করে আবার নতুন করে সৃষ্টি করা তাঁর পক্ষে অসম্ভব নয়। সেই নিদর্শনের তালিকায় সে গুনে দেয় যমীন, পাহাড়, মানুষ, নারী ও পুরুষের সৃষ্টি। হুমকি আর প্রমাণের মাঝের সেই মোড় নিয়ে কথা হয়েছে ৭৮:৩ আয়াতের প্রবন্ধে, আর শয্যার মতো যমীনের আলাদা প্রবন্ধ আছে ৭৮:৬ আয়াতে। তালিকা এবার পৌঁছে যায় সেই মানুষদের কাছে, যারা নিজেরাই এ কথা শুনছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Still Inside the Question",
          "bn": "প্রশ্নটা এখনো চলছে"
        },
        "p": [
          {
            "en": "The verse has no question word of its own, yet the Muyassar ends its one-line gloss with a question mark: and created you kinds, male and female? The wa joins it to the question that opened at 78:6, have We not made the earth a resting place, so the hearer is still being asked rather than told. A question of this kind presses for an answer that can go in only a single direction. It asks about something no hearer could deny, and builds the argument on exactly what he already grants.",
            "bn": "আয়াতে আলাদা কোনো প্রশ্নবোধক শব্দ নেই। তবু মুয়াসসার তার এক লাইনের ব্যাখ্যা শেষ করে প্রশ্নচিহ্ন দিয়ে: আর তোমাদের সৃষ্টি করেছি নানা প্রকারে, নারী ও পুরুষ? শুরুর 'ওয়া' শব্দটি আয়াতটিকে জুড়ে দেয় ৭৮:৬ আয়াতে শুরু হওয়া প্রশ্নের সঙ্গে: আমি কি যমীনকে শয্যা বানাইনি? ফলে শ্রোতাকে এখনো কিছু জানানো হচ্ছে না, জিজ্ঞেস করা হচ্ছে। এমন প্রশ্নের জবাব একদিকেই যেতে পারে। যা কোনো শ্রোতা অস্বীকার করতে পারে না, প্রশ্নটা ঠিক সেটা নিয়েই। আর সে নিজে যা মেনে নেয়, যুক্তিটা দাঁড়িয়ে থাকে সেই ভিতের উপর।"
          },
          {
            "en": "The verb changes as well. The earth was 'made', naj'al from ja'ala, and the sleep, night and day that follow in 78:9 to 78:11 are each 'made' with the same verb. Here alone in this stretch the word is khalaqna, We created, and its object is the hearers themselves. Things set in place give way for a moment to persons brought into being. The direct 'you' runs on through the passage and is noted again at 78:12, where the heavens are built above you. Here it lands closest of all, on the listener's own birth.",
            "bn": "ক্রিয়াও বদলে যায়। যমীনের বেলায় শব্দ ছিল 'নাজআল', জাআলা থেকে, মানে বানানো। পরে ৭৮:৯ থেকে ৭৮:১১ আয়াতে ঘুম, রাত আর দিনের বেলাতেও প্রতিবার সেই একই ক্রিয়া। এই অংশে শুধু এখানেই শব্দটা 'খালাকনা', আমি সৃষ্টি করেছি, আর তার কর্ম শ্রোতারা নিজেরাই। জায়গামতো বসানো জিনিসের কথা এক মুহূর্তের জন্য থেমে যায়, সামনে আসে অস্তিত্বে আনা মানুষ। সরাসরি 'তোমরা' সম্বোধন গোটা অংশ জুড়ে চলতে থাকে। ৭৮:১২ আয়াতে আবার তা চোখে পড়ে, যেখানে আকাশ বানানো হয়েছে তোমাদের উপরে। এখানে সম্বোধনটা এসে পড়ে সবচেয়ে কাছে, শ্রোতার নিজের জন্মের উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Male and Female, One Kind",
          "bn": "নারী ও পুরুষ, একই জাত"
        },
        "p": [
          {
            "en": "What does azwaj mean here? The shortest answers share a core. Ibn Kathir's Arabic text glosses it in two words, dhakaran wa untha, male and female. Al-Baghawi writes asnafan dhukuran wa inathan, kinds, males and females. The Muyassar has kinds, male and female, and al-Qurtubi opens with the same pair: asnafan, kinds, meaning male and female. Four commentators, four short clauses, and each of them puts the two sexes at the centre of the word. For all four the plain sense of the verse is the human pair.",
            "bn": "এখানে আযওয়াজ মানে কী? সবচেয়ে ছোট জবাবগুলো একই কেন্দ্রে মেলে। ইবন কাসীরের আরবি পাঠ দুই শব্দে অর্থ বলে দেয়: যাকারান ওয়া উনসা, পুরুষ ও নারী। বাগাভী লেখেন: আসনাফান যুকূরান ওয়া ইনাসান, নানা প্রকার, পুরুষ ও নারী। মুয়াসসারেও আছে নানা প্রকার, পুরুষ ও নারী। কুরতুবীও শুরু করেন একই জোড় দিয়ে: আসনাফ, প্রকারভেদ, অর্থাৎ পুরুষ ও নারী। চারজন মুফাসসির, চারটি ছোট বাক্য, আর প্রত্যেকে শব্দটির কেন্দ্রে রাখেন দুই লিঙ্গকে। চারজনের কাছেই আয়াতের সরল অর্থ মানুষের জোড়।"
          },
          {
            "en": "As-Sa'di adds a phrase the others leave unsaid: dhukuran wa inathan min jinsin wahid, males and females of one kind. The pair is not two different creatures yoked together but two forms of a single nature. In his commentary the next words follow directly from that phrase: so that each may find rest in the other. Ibn Kathir points to a related verse, 30:21, on mates created for you from yourselves. 'From yourselves' there and 'of one kind' here lean the same way, towards a likeness that makes nearness possible.",
            "bn": "সা'দী এমন একটি কথা যোগ করেন, যা অন্যরা বলেননি: যুকূরান ওয়া ইনাসান মিন জিনসিন ওয়াহিদ, একই জাতের পুরুষ ও নারী। জোড়টা তাহলে দুই আলাদা প্রাণীকে এক জোয়ালে বাঁধা নয়। এক স্বভাবেরই দুই রূপ। তাঁর ব্যাখ্যায় পরের কথাটা আসে এই বাক্য থেকে সোজা: যাতে একজন অন্যজনের কাছে প্রশান্তি পায়। ইবন কাসীর এর সঙ্গে মিলিয়ে দেখান ৩০:২১ আয়াত, যেখানে তোমাদের মধ্য থেকেই তোমাদের সঙ্গী সৃষ্টির কথা আছে। সেখানে 'তোমাদের মধ্য থেকে', এখানে 'একই জাতের'। দুটোই ঝোঁকে একই দিকে: এমন মিল, যা কাছে আসা সম্ভব করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Tall and Short, Plain and Fair",
          "bn": "লম্বা-খাটো, সাদামাটা-সুশ্রী"
        },
        "p": [
          {
            "en": "At-Tabari keeps male and female but does not stop there. His gloss reads: dhukranan wa inathan, wa tiwalan wa qisaran, aw dhawi damamatin wa jamal, males and females, tall and short, or people of plainness and of beauty. On this reading azwaj means sorts that come in contrasting pairs, and the sexes are the first such pair among several. He then sets the verse beside 37:22, 'those who did wrong and their azwaj', as a like use of the word; the English translation used here renders azwajahum there as 'their kinds'.",
            "bn": "তাবারী পুরুষ ও নারীর কথা রাখেন, কিন্তু সেখানে থামেন না। তাঁর ব্যাখ্যা: যুকরানান ওয়া ইনাসান, ওয়া তিওয়ালান ওয়া কিসারান, আও যাওয়ী দামামাতিন ওয়া জামাল। অর্থাৎ পুরুষ ও নারী, লম্বা ও খাটো, কিংবা সাদামাটা চেহারার ও সুন্দর চেহারার মানুষ। এ ব্যাখ্যায় আযওয়াজ মানে এমন সব প্রকার, যারা বিপরীত জোড়ায় আসে। নারী-পুরুষ সেসব জোড়ার প্রথমটি মাত্র। এরপর তিনি আয়াতটিকে রাখেন ৩৭:২২ আয়াতের পাশে, 'যারা জুলুম করেছে আর তাদের আযওয়াজ', শব্দটির একই রকম ব্যবহার হিসেবে। এখানে ব্যবহৃত ইংরেজি অনুবাদ সেখানে আযওয়াজাহুম শব্দকে লিখেছে 'তাদের সমগোত্রীয়রা'।"
          },
          {
            "en": "Al-Qurtubi records wider readings after his own, each under qila, it was said. One says alwanan, colours. Another says that every pair enters the verse, ugly and fair, tall and short, and gives a reason: so that conditions differ and reflection takes place, and the one who is favoured gives thanks while the one less favoured is patient. In the text fetched for this verse he adopts neither 'it was said' reading. He reports them after giving kinds, male and female, as the meaning.",
            "bn": "কুরতুবী নিজের ব্যাখ্যার পর আরও বিস্তৃত কিছু মত উল্লেখ করেন, প্রতিটি 'কীলা', বলা হয়েছে, দিয়ে। একটি মত বলে: আলওয়ান, নানা রং। আরেকটি মত বলে, সব রকম জোড়াই এ আয়াতের আওতায় পড়ে, অসুন্দর ও সুন্দর, লম্বা ও খাটো। কারণও সে মত দেয়: যাতে অবস্থা ভিন্ন হয়, আর মানুষ তা থেকে শিক্ষা নেয়। যাকে বেশি দেওয়া হয়েছে সে শোকর করে, যাকে কম দেওয়া হয়েছে সে সবর করে। এ আয়াতের যে পাঠ আনা হয়েছে, তাতে কুরতুবী 'বলা হয়েছে' দিয়ে আনা কোনো মতই নিজের বলে গ্রহণ করেননি। তিনি অর্থ হিসেবে আগে দিয়েছেন প্রকারভেদ, পুরুষ ও নারী, তারপর এগুলো উল্লেখ করেছেন।"
          },
          {
            "en": "So the commentators stand at two widths. Ibn Kathir, al-Baghawi, the Muyassar and as-Sa'di keep azwaj to the male and female pair. At-Tabari widens it in his own voice to height and looks, and al-Qurtubi reports a still wider reading, colours and every contrast, without making it his. The verse is two words long and carries both. This article does not choose between them, and what follows draws on each reading only in the form its holder gave it.",
            "bn": "মুফাসসিরেরা তাহলে দুই রকম পরিসরে দাঁড়িয়ে। ইবন কাসীর, বাগাভী, মুয়াসসার আর সা'দী আযওয়াজকে পুরুষ-নারীর জোড়ের মধ্যে রাখেন। তাবারী নিজের কথায় একে টেনে নেন উচ্চতা আর চেহারা পর্যন্ত। কুরতুবী আরও বিস্তৃত একটি মত উল্লেখ করেন, নানা রং আর সব রকম বৈপরীত্য, তবে নিজের মত বানান না। আয়াতটি দুই শব্দের, দুটো অর্থই তাতে ধরে। এ প্রবন্ধ কোনো একটিকে বেছে নেয় না। সামনে যা আসবে, তাতে প্রতিটি ব্যাখ্যা নেওয়া হবে ঠিক সেভাবে, যেভাবে তার প্রবক্তা দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Pairing Is For",
          "bn": "জোড় কেন, কীসের জন্য"
        },
        "p": [
          {
            "en": "Ibn Kathir explains the purpose in the same breath as the meaning: male and female, each of them enjoying the other, and by this means procreation comes about. Then he cites 30:21, the verse on mates created from yourselves with affection and mercy placed between them, as a parallel. His order runs from the pair, to the enjoyment each has of the other, to the children who follow. The rest and affection of ar-Rum are not spelled out in his own words here; he lets the cited verse carry them.",
            "bn": "ইবন কাসীর অর্থ বলার সঙ্গে সঙ্গেই উদ্দেশ্যও বলে দেন: পুরুষ ও নারী, একজন অন্যজনের কাছ থেকে আনন্দ পায়, আর এর মাধ্যমেই বংশধারা চলে। তারপর মিল হিসেবে তিনি উল্লেখ করেন ৩০:২১ আয়াত, যেখানে তোমাদের মধ্য থেকেই সঙ্গী সৃষ্টি আর তোমাদের মাঝে ভালোবাসা ও দয়া রেখে দেওয়ার কথা আছে। তাঁর ক্রম এমন: প্রথমে জোড়, তারপর একে অন্যের কাছে পাওয়া আনন্দ, তারপর সন্তান। সূরা রূমের প্রশান্তি আর ভালোবাসার কথা তিনি এখানে নিজের ভাষায় খুলে বলেননি। উদ্ধৃত আয়াতটিই সে কথা বহন করে।"
          },
          {
            "en": "As-Sa'di gives the same goods in a different order. First rest: li-yaskuna kullun minhuma ila al-akhar, so that each may find rest in the other. Then fa-takuna al-mawaddatu wa-r-rahma, and so there come affection and mercy. Then wa-tansha'u 'anhuma adh-dhurriyya, and offspring arise from the two of them. Last, he notes that within this lies a favour Allah reminds them of, the pleasure of marriage. He names that pleasure plainly and briefly, as a gift, and moves on, and so does this article.",
            "bn": "সা'দী একই নিয়ামতগুলো বলেন ভিন্ন ক্রমে। প্রথমে প্রশান্তি: লি ইয়াসকুনা কুল্লুন মিনহুমা ইলাল আখার, যাতে একজন অন্যজনের কাছে প্রশান্তি পায়। তারপর ফাতাকূনাল মাওয়াদ্দাতু ওয়ার রাহমা, ফলে আসে ভালোবাসা আর দয়া। তারপর ওয়া তানশাউ আনহুমায যুররিয়্যা, আর দুজন থেকে জন্ম নেয় সন্তান। শেষে তিনি বলেন, এর ভেতরেই আছে এক অনুগ্রহ, যা আল্লাহ মনে করিয়ে দিচ্ছেন: দাম্পত্যের আনন্দ। সে আনন্দের কথা তিনি বলেন সোজাসুজি, অল্প কথায়, দান হিসেবে, তারপর এগিয়ে যান। এ প্রবন্ধও তা-ই করে।"
          },
          {
            "en": "The two differ in emphasis, not in substance. Ibn Kathir leads with the shared enjoyment and the continuance of the race, and reaches rest through the verse he cites. As-Sa'di leads with rest, and lets rest give rise to affection, mercy and children. Neither treats the pairing as a mere means to numbers, and neither treats it as a private pleasure that bears no fruit. Both tie it to a sign, and in this surah it stands in a run of proofs.",
            "bn": "দুজনের পার্থক্য জোরের জায়গায়, মূল কথায় নয়। ইবন কাসীর শুরু করেন পারস্পরিক আনন্দ আর বংশধারা দিয়ে, প্রশান্তিতে পৌঁছান উদ্ধৃত আয়াতের মাধ্যমে। সা'দী শুরু করেন প্রশান্তি দিয়ে, আর সেই প্রশান্তি থেকেই আসে ভালোবাসা, দয়া আর সন্তান। কেউই এই জোড়কে শুধু সংখ্যা বাড়ানোর উপায় মনে করেন না। আবার ফলহীন একান্ত ভোগ হিসেবেও দেখেন না। দুজনেই একে বাঁধেন নিদর্শনের সঙ্গে। আর এ সূরায় আয়াতটির জায়গা প্রমাণের এক সারির ভেতরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Thanks and Patience, Not Rank",
          "bn": "শোকর আর সবর, মর্যাদার মাপ নয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi's reported line, that differences exist so the favoured may give thanks and the less favoured be patient, is easy to misuse. It is a reading he relays under 'it was said', not a view he states as his own, and it speaks of conditions given by Allah, not of worth earned by anyone. Height and looks are not deeds. Nothing in it ranks men above women or women above men, and nothing in it licenses judging a person's standing with Allah by the face or frame they were born with.",
            "bn": "কুরতুবীর উল্লেখ করা কথাটি, যে ভিন্নতা আছে যাতে বেশি-পাওয়া মানুষ শোকর করে আর কম-পাওয়া মানুষ সবর করে, সহজেই ভুলভাবে ব্যবহার হতে পারে। কথাটি তিনি এনেছেন 'বলা হয়েছে' দিয়ে, নিজের মত হিসেবে বলেননি। আর কথাটি আল্লাহর দেওয়া অবস্থা নিয়ে, কারও অর্জিত মর্যাদা নিয়ে নয়। উচ্চতা বা চেহারা কারও আমল নয়। এখানে পুরুষকে নারীর উপরে বা নারীকে পুরুষের উপরে রাখার কিছু নেই। জন্মসূত্রে পাওয়া মুখ বা দেহের গড়ন দেখে আল্লাহর কাছে কারও অবস্থান বিচার করার অনুমতিও এতে নেই।"
          },
          {
            "en": "Read on its own terms, the line asks something of both sides. Whoever has more of what people admire is asked for thanks, and thanks leaves no room for pride, since it admits the thing was given. Whoever has less is asked for patience, not resentment. Each is tested by the side of the pair he did not choose. The verse describes how people were created; it licenses no mockery or contempt for anyone, living or dead, on account of how they were made.",
            "bn": "কথাটিকে তার নিজের জায়গায় রেখে পড়লে দেখা যায়, দুই পক্ষের কাছেই তার দাবি আছে। মানুষ যা পছন্দ করে, তার বেশি যে পেয়েছে, তার কাছে চাওয়া হয় শোকর। আর শোকরে অহংকারের জায়গা থাকে না, কারণ শোকর মানেই স্বীকার করা যে জিনিসটা দেওয়া হয়েছে। যে কম পেয়েছে, তার কাছে চাওয়া হয় সবর, ক্ষোভ নয়। জোড়ের যে পাশ কেউ নিজে বেছে নেয়নি, সেটা দিয়েই তার পরীক্ষা। আয়াতটি বর্ণনা করে মানুষকে কীভাবে সৃষ্টি করা হয়েছে। গড়নের কারণে জীবিত বা মৃত কাউকে ঠাট্টা বা তুচ্ছ করার অনুমতি এতে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "An Argument Built From Gifts",
          "bn": "দান দিয়ে গড়া যুক্তি"
        },
        "p": [
          {
            "en": "The commentaries fetched for this verse describe its work in two registers. Ibn Kathir's English text and Ma'arif al-Qur'an read the whole run as proof: He who made the earth, the mountains and the human pair can bring the dead back. As-Sa'di's word, when he reaches the pleasure of marriage, is imtinan, a reminder of favour. The two do not compete. An argument made out of gifts asks the hearer to accept the Giver's power and His kindness in the same moment, and to answer both.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর আনা হয়েছে, সেগুলো আয়াতটির কাজকে দেখে দুই সুরে। ইবন কাসীরের ইংরেজি পাঠ আর মাআরিফুল কুরআন গোটা ধারাটিকে পড়ে প্রমাণ হিসেবে: যিনি যমীন, পাহাড় আর মানুষের জোড় বানিয়েছেন, তিনি মৃতকে ফিরিয়ে আনতে পারেন। সা'দী দাম্পত্যের আনন্দের কথায় এসে যে শব্দ ব্যবহার করেন, তা 'ইমতিনান', অনুগ্রহের কথা মনে করিয়ে দেওয়া। দুটোর মধ্যে কোনো টানাপোড়েন নেই। দান দিয়ে গড়া যুক্তি শ্রোতার কাছে একসঙ্গে দুটো জিনিস চায়: দাতার ক্ষমতা মেনে নেওয়া আর তাঁর দয়া মেনে নেওয়া, আর দুটোরই জবাব দেওয়া।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it or reports an occasion of revelation, so this article quotes no narration. The commentators' cross-references stay inside the Qur'an: 30:21 from Ibn Kathir and 37:22 from at-Tabari. That suits a verse whose evidence is meant to be seen without a report. Every hearer of 78:8 had a father and a mother. He could test the claim against his own family, and against the faces of his own children.",
            "bn": "এ আয়াতের জন্য আনা কোনো তাফসীরেই আয়াতটির সঙ্গে কোনো হাদীস যুক্ত করা হয়নি, নাযিলের কোনো প্রেক্ষাপটও বলা হয়নি। তাই এ প্রবন্ধ কোনো বর্ণনা উদ্ধৃত করে না। মুফাসসিরদের দেওয়া সূত্রগুলো কুরআনের ভেতরেই থাকে: ইবন কাসীরের ৩০:২১, তাবারীর ৩৭:২২। যে আয়াতের প্রমাণ কোনো বর্ণনা ছাড়াই চোখে দেখার কথা, তার জন্য এটাই মানানসই। ৭৮:৮ আয়াতের প্রত্যেক শ্রোতার একজন বাবা ছিলেন, একজন মা ছিলেন। দাবিটা সে মিলিয়ে দেখতে পারত নিজের পরিবারের সঙ্গে, নিজের সন্তানদের মুখের সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Counting Yourself Among the Signs",
          "bn": "নিজেকেও নিদর্শনের তালিকায় ধরা"
        },
        "p": [
          {
            "en": "The earth lies under you and the mountains stand at a distance; this verse comes closer than either. It asks you to look at the plain fact that you exist as one of a pair, were born of a pair, and may be joined to another. The deniers in 78:3 disputed whether the dead would rise. The verse answers by pointing at their own beginnings: two people, who did not design a child's face or height, and from whom that child came all the same.",
            "bn": "যমীন আপনার পায়ের নিচে, পাহাড় দূরে দাঁড়িয়ে। এ আয়াত দুটোর চেয়েই কাছে আসে। এটি আপনাকে তাকাতে বলে একটি সরল সত্যের দিকে: আপনি নিজে এক জোড়ের একজন, জন্মেছেন এক জোড় থেকে, হয়তো আরেকজনের সঙ্গে জোড় বেঁধেছেন। ৭৮:৩ আয়াতের অস্বীকারকারীরা তর্ক করত, মৃতরা আবার উঠবে কি না। আয়াতটি জবাব দেয় তাদের নিজেদের শুরুর দিকে আঙুল তুলে। দুজন মানুষ, যারা সন্তানের মুখ বা উচ্চতা নিজেরা নকশা করেনি, তবু সেই সন্তান তাদের থেকেই এসেছে।"
          },
          {
            "en": "There is a practical turn here. If rest, affection and mercy between spouses are counted among the gifts, then they are to be thanked for and guarded, not treated as debts. If height, looks or being a man or a woman is the side of the pair one was given, then the reading al-Qurtubi relays asks for thanks or patience, never contempt for another's side. And if the One who did all this is the One the Day is disputed about, the only sound answer to His question is yes.",
            "bn": "এখান থেকে একটা বাস্তব শিক্ষা বেরিয়ে আসে। স্বামী-স্ত্রীর মাঝের প্রশান্তি, ভালোবাসা আর দয়া যদি দানের তালিকায় পড়ে, তাহলে এগুলোর জন্য শোকর করতে হবে, আগলে রাখতে হবে, পাওনা ভেবে দাবি করা চলবে না। উচ্চতা, চেহারা, পুরুষ বা নারী হওয়া যদি জোড়ের সেই পাশ হয়, যা আপনাকে দেওয়া হয়েছে, তাহলে কুরতুবীর উল্লেখ করা মতটি চায় শোকর অথবা সবর, অন্যের পাশকে তুচ্ছ করা কখনো নয়। আর যিনি এ সব করেছেন, তিনিই যদি সেই দিনের মালিক, যা নিয়ে তর্ক চলছে, তাহলে তাঁর প্রশ্নের একমাত্র সঠিক জবাব: হ্যাঁ।"
          }
        ]
      }
    ]
  },
  "78:9": {
    "sections": [
      {
        "h": {
          "en": "Asking About the Great News",
          "bn": "মহাসংবাদ নিয়ে জিজ্ঞাসাবাদ"
        },
        "p": [
          {
            "en": "Surah an-Naba opens with a question: 'amma yatasa'alun, what are they asking one another about? 78:2 answers, about the great news, and 78:3 adds that it is the thing they are in disagreement over. Ibn Kathir, in the abridged English, takes the news to be the Day of Judgement and calls it dreadful and overwhelming, and he says people split into two camps over it, those who believe in it and those who reject it. 78:4 and 78:5 then repeat no, they will come to know, which he calls a severe threat and a direct warning.",
            "bn": "সূরা নাবা শুরু হয় একটা প্রশ্ন দিয়ে: আম্মা ইয়াতাসাআলূন, তারা পরস্পরকে কী নিয়ে জিজ্ঞেস করছে? ৭৮:২ উত্তর দেয়, মহাসংবাদ নিয়ে। ৭৮:৩ যোগ করে, এ সেই বিষয় যা নিয়ে তাদের মতভেদ। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীরে এই সংবাদ হলো কিয়ামতের দিন। তিনি একে ভয়ংকর ও সর্বগ্রাসী খবর বলেছেন, আর বলেছেন, এ নিয়ে মানুষ দুই দলে ভাগ হয়ে গেছে: একদল বিশ্বাস করে, আরেক দল অস্বীকার করে। এরপর ৭৮:৪ ও ৭৮:৫ দুবার বলে, কক্ষনো না, তারা শীঘ্রই জানবে। ইবন কাসীরের ভাষায় এ কঠোর হুমকি, সরাসরি সতর্কবাণী।"
          },
          {
            "en": "Then, in his words, Allah begins to explain His great ability to create strange things and amazing matters, and brings this as proof that He can do whatever He wishes concerning the Hereafter and other matters too. That is the frame he gives for 78:6 to 78:16, and it is the only frame this article claims for the list. The reflection on 78:3 asks which news is meant. The question here is narrower: why sleep, three words of it, stands among the exhibits offered in reply, next to the earth, the mountains and the sky.",
            "bn": "তারপর, ইবন কাসীর বলেন, আল্লাহ তাঁর সেই মহাক্ষমতার বিবরণ শুরু করেন, যা দিয়ে তিনি বিস্ময়কর ও অদ্ভুত সব জিনিস সৃষ্টি করেন। আখিরাতের ব্যাপারে এবং অন্য সব ব্যাপারেও তিনি যা চান তা-ই করতে পারেন, এ তারই প্রমাণ। ৭৮:৬ থেকে ৭৮:১৬ পর্যন্ত তালিকার জন্য ইবন কাসীর এই কাঠামোই দেন, আর এ লেখা তালিকাটিকে এর বাইরে টানবে না। ৭৮:৩-এর আলোচনায় প্রশ্ন ছিল, কোন সংবাদের কথা বলা হচ্ছে। এখানকার প্রশ্ন আরও ছোট: জবাবে যে নিদর্শনগুলো সাজানো হলো, তার মধ্যে মাটি, পাহাড় আর আকাশের পাশে তিনটি শব্দের ঘুম কেন?"
          }
        ]
      },
      {
        "h": {
          "en": "Fourth in a Run of Makings",
          "bn": "সৃষ্টির সারিতে চতুর্থ"
        },
        "p": [
          {
            "en": "78:6 asks: have We not made the earth a resting place? The run then goes on without a break: the mountains as stakes, you created in pairs, your sleep made subat, the night as clothing, the day for livelihood, seven strong heavens built above you, a blazing lamp, and water pouring from the rain clouds, through which 78:15 and 78:16 bring up grain, vegetation and dense gardens. Our verse is the fourth item, three words long, set straight after the pairs of 78:8 and straight before the night and the day.",
            "bn": "৭৮:৬ জিজ্ঞেস করে: আমি কি জমিনকে শয্যা বানাইনি? তারপর তালিকা থামে না। পাহাড় হলো কীলক, তোমরা সৃষ্টি হলে জোড়ায় জোড়ায়, তোমাদের ঘুমকে করা হলো সুবাত, রাত হলো আবরণ, দিন হলো জীবিকার সময়। মাথার উপর গড়া হলো সাতটি মজবুত আকাশ, জ্বালানো হলো জ্বলন্ত প্রদীপ, বৃষ্টিভরা মেঘ থেকে নামল অঝোর পানি। সেই পানিতে ৭৮:১৫ ও ৭৮:১৬ ফলায় শস্য, উদ্ভিদ আর ঘন বাগান। আমাদের আয়াতটি এই সারির চতুর্থ, মাত্র তিনটি শব্দের। ঠিক আগে ৭৮:৮-এর জোড়া, ঠিক পরে রাত আর দিন।"
          },
          {
            "en": "Wa ja'alna, and We made, opens 78:9, 78:10, 78:11 and 78:13, and 78:6 uses the same verb inside its question, a-lam naj'al. Al-Qurtubi stops on that verb. Ja'alna here means sayyarna, We turned one thing into another, and that is why it takes two objects. Nawmakum, your sleep, is the first object; subata is the second, the thing sleep was made into. On his reading the sentence does not merely say that sleep exists. It says that sleep was given a particular character by the One who made it.",
            "bn": "ওয়া জাআলনা, আর আমি বানিয়েছি: এ কথা দিয়ে শুরু হয় ৭৮:৯, ৭৮:১০, ৭৮:১১ আর ৭৮:১৩। ৭৮:৬-ও প্রশ্নের ভেতরে একই ক্রিয়া ব্যবহার করে: আলাম নাজআল। কুরতুবী এই ক্রিয়ায় এসে থামেন। তাঁর মতে এখানে জাআলনা মানে সাইয়ারনা, অর্থাৎ এক জিনিসকে আরেক জিনিসে পরিণত করা। এ কারণেই ক্রিয়াটি দুটি কর্ম নেয়। নাওমাকুম, তোমাদের ঘুম, প্রথম কর্ম। সুবাতা দ্বিতীয়, অর্থাৎ ঘুমকে যা বানানো হলো। কাজেই বাক্যটি শুধু ঘুম থাকার খবর দেয় না। বলে, যিনি ঘুম বানিয়েছেন, তিনিই তাকে একটা বিশেষ স্বভাব দিয়েছেন।"
          },
          {
            "en": "Al-Muyassar carries the question of 78:6 into this verse. Its gloss reads: and We made your sleep a rest for your bodies, in which you become calm and still? It ends on a question mark. On that reading 78:9 is not a new statement standing alone but another clause the hearer is asked to concede, held under the same have We not that governs the earth and the mountains. The listener is not told about sleep so much as asked whether he can deny what happens to him every night.",
            "bn": "মুয়াসসার ৭৮:৬-এর প্রশ্নটাকে এই আয়াত পর্যন্ত টেনে আনে। তার ব্যাখ্যা: আর আমি তোমাদের ঘুমকে কি তোমাদের দেহের বিশ্রাম বানাইনি, যাতে তোমরা শান্ত ও স্থির হও? বাক্যটি শেষ হয় প্রশ্নবোধক চিহ্নে। এভাবে পড়লে ৭৮:৯ আলাদা কোনো নতুন ঘোষণা নয়। মাটি আর পাহাড়ের উপর যে 'আমি কি বানাইনি' প্রশ্ন, এ আয়াতও তারই অধীন, শ্রোতাকে আরেকটি কথা মেনে নিতে বলা হচ্ছে। তাকে ঘুম সম্পর্কে খবর দেওয়া হচ্ছে না, বরং জিজ্ঞেস করা হচ্ছে: রোজ রাতে নিজের সঙ্গে যা ঘটে, তা কি সে অস্বীকার করতে পারে?"
          }
        ]
      },
      {
        "h": {
          "en": "Rest Given to the Body",
          "bn": "দেহের জন্য বিশ্রাম"
        },
        "p": [
          {
            "en": "The commonest gloss of subat is rest. At-Tabari writes: We made your sleep for you raha and da'a, rest and ease, in which you settle down and grow still. Al-Muyassar, al-Qurtubi and al-Baghawi all use the same phrase, raha li-abdanikum, a rest for your bodies. The body is named outright. The favour is located in the limbs and muscles that carried the day, not first in the mood, and the verse counts that daily repair among the same evidences as the heavens built overhead.",
            "bn": "সুবাতের সবচেয়ে প্রচলিত অর্থ বিশ্রাম। তাবারী লেখেন: আমি তোমাদের ঘুমকে তোমাদের জন্য বানিয়েছি রাহা ও দাআ, অর্থাৎ বিশ্রাম ও স্বস্তি, যাতে তোমরা থিতু হও, স্থির হও। মুয়াসসার, কুরতুবী আর বাগাভী তিনজনই একই কথা বলেন: রাহাতান লি-আবদানিকুম, তোমাদের দেহের বিশ্রাম। দেহের নাম এখানে স্পষ্ট। অনুগ্রহটা আগে মনের ভেতরে নয়, বরং সারা দিনের ভার বয়ে বেড়ানো হাত-পা আর পেশির ভেতরে। আর প্রতিদিনের এই মেরামতকে আয়াতটি মাথার উপরের আকাশের মতোই প্রমাণের তালিকায় তোলে।"
          },
          {
            "en": "As-Sa'di keeps the rest and adds a second half to it: a rest for you, and a cutting off of your occupations, which, if they went on and on, would harm your bodies. His gloss makes the break itself part of the gift. Work that never stopped would damage the one doing it, and sleep is the stop built in from outside, which does not wait for the worker to decide that he has done enough. The pause is not left to the worker's own judgement of when to stop.",
            "bn": "সা'দীও বিশ্রামের কথা রাখেন, তবে সঙ্গে আরেকটা অংশ জুড়ে দেন: তোমাদের জন্য বিশ্রাম, আর তোমাদের কাজকর্মের ছেদ। কাজগুলো যদি একটানা চলতেই থাকত, তোমাদের দেহের ক্ষতি করত। তাঁর ব্যাখ্যায় থেমে যাওয়াটাই উপহারের অংশ। যে কাজ কখনো থামে না, সে কাজ কর্মীকেই ভেঙে ফেলে। ঘুম সেই বিরতি, যা বাইরে থেকে বসিয়ে দেওয়া। কর্মী কখন ভাববে যে যথেষ্ট হয়েছে, ঘুম তার অপেক্ষায় থাকে না। কখন থামতে হবে, সে বিচার পুরোপুরি কর্মীর হাতে ছেড়ে রাখা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Severed From the Day's Traffic",
          "bn": "দিনের ছোটাছুটি থেকে ছেদ"
        },
        "p": [
          {
            "en": "Ibn Kathir, in the Arabic, makes the second strand his main gloss. Subat is qat'an lil-haraka, a cutting off of movement, so that rest is reached after much going to and fro and striving for a living through the length of the day. On this reading rest is the result and the cutting off is the meaning. Sleep is named for what it stops: the coming and going of the working day. He then notes that a verse like this one has already passed in Surat al-Furqan.",
            "bn": "ইবন কাসীর তাঁর আরবি তাফসীরে দ্বিতীয় অর্থটিকেই প্রধান করেন। সুবাত মানে কাতআন লিল-হারাকা, চলাফেরার ছেদ। সারা দিন জীবিকার খোঁজে বারবার যাওয়া-আসা আর দৌড়ঝাঁপের পর যেন বিশ্রাম মেলে, সে জন্যই এই ছেদ। এভাবে দেখলে বিশ্রাম হলো ফল, আর ছেদটাই শব্দের অর্থ। ঘুমের নাম হয়েছে সে যা থামিয়ে দেয় তা দিয়ে: কর্মদিবসের আসা-যাওয়া। এরপর ইবন কাসীর মনে করিয়ে দেন, এ রকম একটি আয়াত সূরা ফুরকানে আগেই এসেছে।"
          },
          {
            "en": "Al-Baghawi lists the same view as a second opinion: it is said that the meaning is We made your sleep a cutting off of your work, because the root of sabt is cutting. Al-Qurtubi supplies the usage behind it: one says sabata sha'rahu, he shaved his head, cutting the hair right off. Ma'arif al-Qur'an takes the same derivation and turns it inward. Sleep cuts off the worries and tensions a person carries, it says, and so gives a rest nothing else can give, which is why some scholars translate subat simply as rest.",
            "bn": "বাগাভী এই মতটিকে দ্বিতীয় মত হিসেবে আনেন: বলা হয়েছে, এর অর্থ আমি তোমাদের ঘুমকে তোমাদের কাজের ছেদ বানিয়েছি, কারণ সাবত শব্দের মূল অর্থ কাটা। কুরতুবী এর পেছনের ভাষাগত ব্যবহার দেখান। আরবরা বলে সাবাতা শা'রাহু, অর্থাৎ সে মাথা মুড়িয়ে চুল একেবারে কেটে ফেলল। মাআরিফুল কুরআন একই উৎস ধরে কথাটাকে মনের দিকে নিয়ে যায়। তার মতে, মানুষ যে দুশ্চিন্তা আর টানাপোড়েন বয়ে বেড়ায়, ঘুম তা কেটে দেয়। তাই ঘুম এমন বিশ্রাম দেয়, যা আর কিছু দিতে পারে না। এ কারণেই কোনো কোনো আলেম সুবাতের অনুবাদ করেছেন সোজা বিশ্রাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Saturday, and an Objection",
          "bn": "শনিবার, আর একটি আপত্তি"
        },
        "p": [
          {
            "en": "At-Tabari ties the word to the week. Sabt and subat, he says, both mean sukun, stillness, and that is why Saturday is called as-Sabt: it is a day of rest and ease. Al-Qurtubi reports the same link and gives it a setting. Yawm as-sabt is the day of rest, he writes, meaning that the Children of Israel were told: rest on this day, and do no work in it. On this reading the noun for the night's sleep and the name of a weekday share one idea.",
            "bn": "তাবারী শব্দটিকে সপ্তাহের একটি দিনের সঙ্গে জুড়ে দেন। তাঁর মতে সাবত আর সুবাত দুটোরই অর্থ সুকূন, স্থিরতা। এ কারণেই শনিবারের নাম আস-সাবত, কেননা সেটি বিশ্রাম ও স্বস্তির দিন। কুরতুবীও একই সম্পর্কের কথা বলেন এবং তার পটভূমি জানান। তিনি লেখেন, ইয়াওমুস সাবত মানে বিশ্রামের দিন, অর্থাৎ বনী ইসরাঈলকে বলা হয়েছিল: এই দিনে বিশ্রাম নাও, এতে কোনো কাজ কোরো না। এভাবে পড়লে রাতের ঘুমের নাম আর সপ্তাহের একটি দিনের নাম একই ভাবনা থেকে এসেছে।"
          },
          {
            "en": "Al-Qurtubi does not leave the derivation unchallenged. Directly after it he records that Ibn al-Anbari rejected it and said that rest is not called subat. The two positions stand side by side in his text, and this article leaves them there without choosing. At-Tabari gives the Saturday link with no qualification; al-Qurtubi gives it together with the objection to it. A reader who meets the claim that subat simply means rest should know that al-Qurtubi records Ibn al-Anbari disputing exactly that point.",
            "bn": "কুরতুবী এই ব্যুৎপত্তিকে বিনা প্রশ্নে ছেড়ে দেন না। ঠিক পরেই তিনি উল্লেখ করেন, ইবনুল আনবারী এটি মানেননি। তিনি বলেছেন, বিশ্রামকে সুবাত বলা হয় না। দুটি মতই কুরতুবীর লেখায় পাশাপাশি আছে, আর এ লেখাও কোনোটিকে বেছে না নিয়ে সেভাবেই রেখে দিচ্ছে। তাবারী শনিবারের সম্পর্কটি কোনো শর্ত ছাড়াই বলেন। কুরতুবী সেটি বলেন, সঙ্গে আপত্তিটাও জানান। কেউ যদি শোনেন সুবাত মানে সোজা বিশ্রাম, তাঁর জানা থাকা ভালো যে কুরতুবী ঠিক এই কথাটির বিরুদ্ধেই ইবনুল আনবারীর আপত্তি লিখে রেখেছেন।"
          },
          {
            "en": "Al-Qurtubi then adds two further roots. One is stretching out: sabatat al-mar'a sha'raha is said of a woman who undoes her hair and lets it hang loose, and a man of drawn-out build is masbut al-khalq. Since a person who wants to rest stretches out, rest came to be called sabt. The other is ease: sayr sabt is a smooth and gentle pace. He quotes a poet on a lean-flanked she-camel whose daytime going is sabt, set against dhamil, the word for her travel by night.",
            "bn": "এরপর কুরতুবী আরও দুটি মূল অর্থ যোগ করেন। একটি হলো টানটান হয়ে ছড়িয়ে পড়া। কোনো নারী চুলের বাঁধন খুলে ছেড়ে দিলে আরবরা বলে, সাবাতাতিল মারআতু শা'রাহা। লম্বা গড়নের পুরুষকে বলে মাসবূতুল খালক। বিশ্রাম নিতে চাইলে মানুষ হাত-পা ছড়িয়ে দেয়, তাই বিশ্রামের নাম হয়েছে সাবত। অন্যটি হলো সহজতা: সাইরুন সাবত মানে মসৃণ, ধীর চলা। এখানে তিনি এক কবির পঙ্‌ক্তি আনেন। কবি এক সরু কোমরের উটনীর কথা বলেন, দিনের বেলায় যার চলা সাবত, আর রাতের চলার জন্য শব্দটি যামীল।"
          }
        ]
      },
      {
        "h": {
          "en": "Like Death, Yet Not Death",
          "bn": "মৃত্যুর মতো, তবু মৃত্যু নয়"
        },
        "p": [
          {
            "en": "Three of the commentators carry the cutting-off reading toward a comparison. At-Tabari says that in sleep you become still as though you were dead, perceiving nothing, while you are alive and your souls have not left you. Al-Qurtubi, under the root of cutting, writes that a sleeper is cut off from people and from his concerns, so subat resembles death, except that the soul has not parted from him. Al-Baghawi cites az-Zajjaj: subat is to be cut off from movement while the soul is still in the body.",
            "bn": "তিনজন তাফসীরকার ছেদের অর্থটিকে একটি তুলনার দিকে নিয়ে যান। তাবারী বলেন, ঘুমে তোমরা এমন স্থির হয়ে যাও, যেন মৃত, কিছুই টের পাও না। অথচ তোমরা জীবিত, রূহ তোমাদের ছেড়ে যায়নি। কুরতুবী কাটার অর্থের আলোচনায় লেখেন, ঘুমন্ত মানুষ লোকজন আর কাজকর্ম থেকে বিচ্ছিন্ন হয়ে যায়। তাই সুবাত মৃত্যুর মতো, শুধু রূহ তার থেকে আলাদা হয়নি। বাগাভী যাজ্জাজের কথা আনেন: সুবাত হলো চলাফেরা থেকে বিচ্ছিন্ন হওয়া, অথচ রূহ তখনও দেহের ভেতরেই থাকে।"
          },
          {
            "en": "Each statement carries its own limit. None says that sleep is death. Each says it looks like death and then names the difference at once: the soul stays. The likeness lies in the stillness and the loss of awareness, not in any parting. 25:47 sets the same word beside the night as clothing and the day as nushur, a rising, and its own article takes up waking. None of the fetched commentaries on 78:9 attaches a hadith to this verse, so no narration is quoted here.",
            "bn": "প্রতিটি কথার ভেতরেই তার সীমা বাঁধা আছে। কেউ বলেননি ঘুম মানেই মৃত্যু। সবাই বলেছেন, ঘুম দেখতে মৃত্যুর মতো, আর সঙ্গে সঙ্গে পার্থক্যটাও বলে দিয়েছেন: রূহ থেকে যায়। মিল শুধু স্থিরতায় আর চেতনা হারানোয়, বিচ্ছেদে নয়। ২৫:৪৭ একই শব্দকে রাখে রাতের আবরণ আর দিনের নুশূর, অর্থাৎ জেগে ওঠার পাশে। জেগে ওঠার আলোচনা সেই আয়াতের নিজস্ব লেখায় আছে। ৭৮:৯-এর যে তাফসীরগুলো সংগ্রহ করা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি। তাই এখানে কোনো বর্ণনা উদ্ধৃত হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Gift Nobody Buys",
          "bn": "যে উপহার কেউ কেনে না"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an calls sleep a great divine gift and dwells on its reach. It is a source of relaxation for the whole of creation: for rich and poor, learned and unlettered, kings and labourers, given equally and at the same time. Experience shows, it says, that the gift comes most readily to the poor and the labouring, compared with the affluent, who have comfortable homes, mattresses and pillows. Sleep does not depend on any of these. It is given directly by Allah.",
            "bn": "মাআরিফুল কুরআন ঘুমকে আল্লাহর এক মহা দান বলে, আর এর বিস্তার নিয়ে লম্বা কথা বলে। ঘুম গোটা সৃষ্টির আরামের উৎস। ধনী-গরিব, শিক্ষিত-অশিক্ষিত, রাজা-মজুর, সবাই তা পায় সমানভাবে, একই সময়ে। অভিজ্ঞতা বলে, এই দান গরিব আর খেটে খাওয়া মানুষের কাছে সবচেয়ে সহজে আসে। অথচ সচ্ছলদের আছে আরামের ঘর, গদি আর বালিশ। ঘুম এসবের কোনোটির উপর নির্ভর করে না। এ সরাসরি আল্লাহর দেওয়া।"
          },
          {
            "en": "The same commentary notes that people of means sometimes suffer from sleeplessness and reach for pills, which may fail as well, while the poor, with no bed or bedding, often sleep best in the open. Sleep is given to humans and animals alike, free of charge, without work to earn it. And it is imposed. Even someone who wants to stay awake under a load of work is overtaken by sleep, through Allah's mercy, so that his tiredness lifts and he is refreshed to work again.",
            "bn": "একই তাফসীর বলে, সচ্ছল লোকেরা অনেক সময় অনিদ্রায় ভোগে, ঘুমের বড়ি খায়, তাতেও প্রায়ই কাজ হয় না। আর গরিব মানুষ বিছানা-বালিশ ছাড়াই খোলা জায়গায় দিব্যি ঘুমায়। মানুষ ও প্রাণী সবাই এ দান পায় বিনা মূল্যে, কোনো খাটুনি ছাড়াই। তা ছাড়া ঘুম চাপিয়েও দেওয়া হয়। কাজের চাপে কেউ জেগে থাকতে চাইলেও আল্লাহর রহমতে ঘুম তাকে ধরে ফেলে। এতে তার ক্লান্তি দূর হয়, আর সে আবার কাজের জন্য তাজা হয়ে ওঠে।"
          }
        ]
      },
      {
        "h": {
          "en": "Lying Down Inside the Argument",
          "bn": "যুক্তির ভেতরেই শুয়ে পড়া"
        },
        "p": [
          {
            "en": "Read in Ibn Kathir's frame, the list ends where 78:17 says it ends: indeed the Day of Decision is an appointed time. The surah does not draw an explicit line from sleep to resurrection, and this article does not supply it. What it does is set the nightly stopping and restarting of every person among the proofs that its Maker can do what He wills. Ibn Kathir calls the askers of 78:1 deniers of the Day; that describes them, and licenses nothing against any living person or community.",
            "bn": "ইবন কাসীরের কাঠামোয় পড়লে তালিকাটি সেখানেই শেষ হয়, যেখানে ৭৮:১৭ শেষ করে: নিশ্চয় ফয়সালার দিন নির্ধারিত সময়। ঘুম থেকে পুনরুত্থান পর্যন্ত সূরাটি কোনো সরাসরি রেখা টানেনি, এ লেখাও নিজে থেকে টানবে না। সূরাটি যা করে তা হলো, প্রতিটি মানুষের রোজ রাতে থেমে যাওয়া আর আবার চালু হওয়াকে সে প্রমাণের সারিতে রাখে, যে প্রমাণ বলে তার স্রষ্টা যা চান তা-ই করতে পারেন। ইবন কাসীর ৭৮:১-এর প্রশ্নকারীদের কিয়ামত অস্বীকারকারী বলেছেন। এ কেবল তাদের বর্ণনা। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ কিছুরই অনুমতি দেয় না।"
          },
          {
            "en": "After the sleep, the night and the day, the list lifts its eyes to the seven strong heavens and the blazing lamp, and then brings down the water of 78:14, which the reflection on that verse hears as rain held and released by Allah. From there the surah turns to the appointed Day and the blowing of the Horn in 78:18. Sleep sits in the middle of that run, the one item the hearer cannot watch from outside, because it happens to him while he is absent from it.",
            "bn": "ঘুম, রাত আর দিনের পর তালিকা চোখ তোলে সাতটি মজবুত আকাশ আর জ্বলন্ত প্রদীপের দিকে, তারপর নামিয়ে আনে ৭৮:১৪-এর পানি। সেই আয়াতের আলোচনা একে দেখে আল্লাহর হাতে আটকে রাখা আর ছেড়ে দেওয়া বৃষ্টি হিসেবে। সেখান থেকে সূরা চলে যায় নির্ধারিত দিনের দিকে, আর ৭৮:১৮-এ শিঙায় ফুঁ দেওয়ার কথায়। এই সারির মাঝখানে বসে আছে ঘুম। তালিকার এই একটি জিনিস শ্রোতা বাইরে দাঁড়িয়ে দেখতে পারে না, কারণ যখন তা ঘটে, তখন সে নিজেই সেখানে থাকে না।"
          },
          {
            "en": "The glosses give three handles for tonight. Rest for the body: the limbs that carried the day are owed their repair. A cutting off: the work, the worry and the screen are meant to stop, and the stop is a favour, not a defeat. A stillness that looks like death while the soul stays: you will lie down without knowing what happens next, and rise because you were returned. Put the day down deliberately, thank Him who made sleep what it is, and count the waking as received.",
            "bn": "তাফসীরের ব্যাখ্যাগুলো আজ রাতের জন্য তিনটি অবলম্বন দেয়। দেহের বিশ্রাম: সারা দিনের ভার বয়ে বেড়ানো হাত-পায়ের মেরামত তাদের প্রাপ্য। ছেদ: কাজ, দুশ্চিন্তা আর পর্দার দিকে তাকিয়ে থাকা, সবই থামার কথা। আর এই থেমে যাওয়া পরাজয় নয়, অনুগ্রহ। মৃত্যুর মতো স্থিরতা, অথচ রূহ রয়ে যায়: আপনি শুয়ে পড়বেন, পরে কী হবে না জেনেই। আর জাগবেন, কারণ আপনাকে ফিরিয়ে দেওয়া হয়েছে। দিনটাকে সচেতনভাবে নামিয়ে রাখুন। যিনি ঘুমকে এমন বানিয়েছেন, তাঁর শুকরিয়া আদায় করুন। আর জেগে ওঠাকে গণ্য করুন পাওয়া জিনিস হিসেবে।"
          }
        ]
      }
    ]
  },
  "78:12": {
    "sections": [
      {
        "h": {
          "en": "The Catalogue Turns Upward",
          "bn": "তালিকার চোখ এবার উপরে"
        },
        "p": [
          {
            "en": "The run of reminders that begins at 78:6 has so far stayed within arm's reach of the listener: the earth spread for rest, the mountains as stakes, people created in pairs, sleep, the night as clothing and the day for earning a living. With 78:12 the eye is lifted. Wa banayna fawqakum sab'an shidada: and We built above you seven strong. Four Arabic words turn the catalogue from the ground to the sky. The next verse, 78:13, sets a blazing lamp there, and 78:14 brings down rain; each has its own page.",
            "bn": "৭৮:৬ থেকে যে স্মরণ-তালিকা শুরু, এতক্ষণ তা শ্রোতার হাতের নাগালেই ঘুরেছে। বিশ্রামের জন্য বিছানো জমিন, খুঁটির মতো পাহাড়, জোড়ায় জোড়ায় মানুষ, ঘুম, পোশাকের মতো রাত, আর রুজির জন্য দিন। ৭৮:১২ আয়াতে এসে চোখ উপরে ওঠে। ওয়া বানাইনা ফাওকাকুম সাব'আন শিদাদা: আর আমি তোমাদের উপরে বানিয়েছি সাতটি মজবুত। আরবিতে মাত্র চারটি শব্দ, আর তাতেই তালিকা মাটি ছেড়ে আকাশে উঠে যায়। পরের আয়াত ৭৮:১৩ সেখানে জ্বলন্ত প্রদীপ রাখে, ৭৮:১৪ নামিয়ে আনে বৃষ্টি। ও দুটির আলাপ নিজ নিজ পাতায়।"
          },
          {
            "en": "One change in the wording is easy to miss. Ja'alna, We made, carries 78:9, 78:10 and 78:11, and it returns in 78:13. Only here, in the whole run, is the verb banayna, We built. None of the commentaries fetched for this verse stops on the switch itself, so it is offered here only as something the text shows: of all the things in the list, the sky is the one spoken of in a builder's verb. What at-Tabari does say about that verb is the subject of the next section.",
            "bn": "শব্দচয়নে একটা বদল সহজেই চোখ এড়িয়ে যায়। ৭৮:৯, ৭৮:১০ ও ৭৮:১১ আয়াত চলেছে জা'আলনা দিয়ে, অর্থাৎ আমি বানিয়েছি বা করেছি। ৭৮:১৩ আয়াতে সেই ক্রিয়াই আবার ফিরে আসে। গোটা তালিকায় শুধু এখানেই ক্রিয়াটি বানাইনা, আমি নির্মাণ করেছি। এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর এই বদলের উপর আলাদা করে থামেনি। তাই কথাটা এখানে রাখা হলো কেবল পাঠ থেকে যা দেখা যায় সেটুকু হিসেবে: তালিকার সব জিনিসের মধ্যে আকাশের কথাই বলা হয়েছে নির্মাতার ক্রিয়ায়। ওই ক্রিয়া নিয়ে তাবারী আসলে কী বলেন, তা পরের অংশে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Roof in the Arabs' Speech",
          "bn": "আরবের মুখের ভাষায় ছাদ"
        },
        "p": [
          {
            "en": "At-Tabari glosses banayna fawqakum as saqqafna fawqakum: We roofed over you. He then explains why a verb of building can mean roofing. The Arabs, he says, called the roofs of houses, which are a house's sama', its overhead, bina', a building. And the sky was a roof for the earth. So the Qur'an took the word the listeners already used for the cover over their heads and applied it to the cover over the whole earth.",
            "bn": "তাবারী বানাইনা ফাওকাকুম-এর ব্যাখ্যা দেন সাক্কাফনা ফাওকাকুম দিয়ে: আমি তোমাদের উপরে ছাদ দিয়েছি। নির্মাণের ক্রিয়া কেন ছাদ দেওয়া বোঝাবে, তাও তিনি খুলে বলেন। আরবেরা ঘরের ছাদকে বলত বিনা, মানে নির্মাণ। আর ঘরের ছাদই ছিল সে ঘরের সামা, তার মাথার উপরের অংশ। এদিকে আকাশ হলো গোটা পৃথিবীর ছাদ। ফলে শ্রোতারা মাথার উপরের আবরণকে যে শব্দে ডাকত, কুরআন সেই শব্দই ব্যবহার করল সারা পৃথিবীর উপরের আবরণের জন্য।"
          },
          {
            "en": "His reason is short and pointed: fa-khatabahum bi-lisanihim, He addressed them in their own tongue, since the revelation came down in their tongue. Nothing exotic is being asked of the hearer. A man who has put a roof over his family knows what a roof is for. It keeps off the sun and the rain, it stays where it was set, and it is the part of a house no one wants to see crack. The verse borrows that ordinary knowledge and stretches it from one house to the world.",
            "bn": "তাঁর যুক্তি ছোট, কিন্তু ধারালো: ফা খাতাবাহুম বি লিসানিহিম, তিনি তাদের সঙ্গে তাদের নিজের ভাষাতেই কথা বলেছেন, কারণ ওহী নেমেছিল তাদের ভাষায়। শ্রোতার কাছে অচেনা কিছু চাওয়া হচ্ছে না। পরিবারের মাথার উপর যে ছাদ তুলেছে, ছাদের কাজ কী তা সে জানে। ছাদ রোদ আর বৃষ্টি ঠেকায়, যেখানে বসানো হয়েছে সেখানেই থাকে। আর ঘরের এই অংশে কেউ ফাটল দেখতে চায় না। আয়াতটি এই সাধারণ জানাশোনাকেই ধার নিয়ে একটা ঘর থেকে টেনে নিয়ে যায় গোটা জগৎ পর্যন্ত।"
          },
          {
            "en": "As-Sa'di arrives at the same picture in his own words. Allah, he writes, ja'alaha saqfan lil-ard, made them a roof for the earth. The two commentators give the image different jobs. For at-Tabari the roof explains a word: it is why banayna is the right verb. For as-Sa'di the roof leads to a favour, because a roof is put up for those who live beneath it, and he goes straight on to name what it holds for them. The sixth section follows that thread.",
            "bn": "সা'দীও নিজের ভাষায় একই ছবিতে পৌঁছান। তিনি লেখেন, আল্লাহ সেগুলোকে বানিয়েছেন পৃথিবীর ছাদ, জা'আলাহা সাকফান লিল আরদ। তবে দুই মুফাসসির ছবিটাকে দুই কাজে লাগান। তাবারীর কাছে ছাদ একটি শব্দের ব্যাখ্যা: এ কারণেই বানাইনা এখানে যথার্থ ক্রিয়া। সা'দীর কাছে ছাদ অনুগ্রহের দিকে নিয়ে যায়। ছাদ তো তোলা হয় নিচে যারা থাকে তাদের জন্য, আর তিনি সঙ্গে সঙ্গে বলে দেন তাতে তাদের জন্য কী কী আছে। ষষ্ঠ অংশে সেই সুতো ধরা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Overhead, and Addressed to You",
          "bn": "মাথার উপরে, আপনাকেই বলা"
        },
        "p": [
          {
            "en": "At-Tabari calls the sky a roof for the earth; the verse itself says fawqakum, above you. Both are true, but the verse chooses the second. It keeps the direct address that ran through the verses before it: khalaqnakum, We created you, in 78:8, and nawmakum, your sleep, in 78:9. The fetched commentaries do not comment on fawqakum separately, so this is again only an observation from the wording. The sky is located not on a map of the cosmos but by its place over the person being spoken to.",
            "bn": "তাবারী আকাশকে বলেন পৃথিবীর ছাদ। আয়াত নিজে বলে ফাওকাকুম, তোমাদের উপরে। দুটোই সত্য, তবে আয়াত বেছে নিয়েছে দ্বিতীয়টি। আগের আয়াতগুলোতে যে সরাসরি সম্বোধন চলছিল, এখানেও তা থামেনি। ৭৮:৮ আয়াতে খালাকনাকুম, আমি তোমাদের সৃষ্টি করেছি। ৭৮:৯ আয়াতে নাওমাকুম, তোমাদের ঘুম। সংগ্রহ করা তাফসীরগুলো ফাওকাকুম নিয়ে আলাদা কিছু বলেনি, তাই এটিও শুধু শব্দ থেকে পাওয়া একটা লক্ষ করার বিষয়। আকাশের অবস্থান এখানে মহাবিশ্বের কোনো নকশায় দেখানো হয়নি। দেখানো হয়েছে যাকে বলা হচ্ছে, তার মাথার উপরে।"
          },
          {
            "en": "As-Sa'di's gloss keeps the same direction. The heavens hold, in his words, 'iddat manafi' lahum, a number of benefits for them. The firmness is not described for its own sake, as a fact about the sky that would be just as true if no one lived under it. It is described as something done for the listener. That is why the verse can stand in a list that otherwise speaks of beds, clothing and a day for work: the sky is one more provision, only larger than the rest and further out of reach.",
            "bn": "সা'দীর ব্যাখ্যাও একই দিকে চলে। তাঁর ভাষায় আকাশগুলোতে আছে ইদ্দাতু মানাফি'আ লাহুম, তাদের জন্য নানা উপকার। মজবুতির কথা এখানে নিছক আকাশ সম্পর্কে এক তথ্য হিসেবে আসেনি, যা নিচে কেউ না থাকলেও একই রকম সত্য থাকত। এসেছে শ্রোতার জন্য করা কাজ হিসেবে। এজন্যই আয়াতটি এমন তালিকায় জায়গা পায়, যেখানে বাকি কথা বিছানা, পোশাক আর কাজের দিন নিয়ে। আকাশও সেই রসদেরই একটি, শুধু বাকিগুলোর চেয়ে বড়, আর হাতের নাগালের অনেক বাইরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Seven, With the Noun Unsaid",
          "bn": "সাত বলা হলো, আকাশ উহ্য"
        },
        "p": [
          {
            "en": "Sab'an, seven, stands in the verse without the thing being counted. Every commentary fetched here supplies the same noun. Al-Baghawi's entire note on the verse is two words after the quotation: yurid sab' samawat, He means seven heavens. Al-Muyassar and al-Qurtubi both open with sab' samawat, and as-Sa'di does the same. Ibn Kathir writes as-samawat as-sab', the seven heavens. There is no disagreement to record here. The listener was expected to supply the word, and the commentators record that they did.",
            "bn": "সাব'আন, সাত। আয়াতে সংখ্যাটা আছে, কিন্তু কী গোনা হচ্ছে তা বলা নেই। এখানে সংগ্রহ করা প্রতিটি তাফসীর একই বিশেষ্য বসিয়ে দেয়। বাগাভীর পুরো টীকা আয়াত উদ্ধৃত করার পর মাত্র দুই শব্দ: ইউরীদু সাব'আ সামাওয়াত, তিনি সাতটি আকাশ বোঝাচ্ছেন। মুয়াসসার আর কুরতুবী দুজনেই শুরু করেন সাব'আ সামাওয়াত দিয়ে, সা'দীও তাই। ইবন কাসীর লেখেন আস-সামাওয়াতুস সাব', সাত আকাশ। এখানে কোনো মতভেদ নেই। শ্রোতা নিজেই শব্দটা বসিয়ে নেবে, এটাই ধরে নেওয়া হয়েছিল, আর মুফাসসিরেরা সেটাই লিখে রেখেছেন।"
          },
          {
            "en": "At-Tabari does not write the noun in his gloss of this verse, but he has just called the sky a roof for the earth, and from there he speaks of the seven as a plural 'they': no cracks in them, nothing that wears them out. Ma'arif al-Qur'an, whose comment runs across 78:11 to 78:13, passes from the day straight to the lamp and gives this verse no separate treatment. Its silence is worth noting only so that nothing is put in its mouth.",
            "bn": "তাবারী এ আয়াতের ব্যাখ্যায় বিশেষ্যটা লেখেননি। তবে তিনি সবে আকাশকে পৃথিবীর ছাদ বলেছেন, আর সেখান থেকে সাতটির কথা বলেন বহুবচনে, 'সেগুলো' বলে: সেগুলোতে কোনো ফাটল নেই, কিছুই সেগুলোকে জীর্ণ করে না। মাআরিফুল কুরআনের আলোচনা ৭৮:১১ থেকে ৭৮:১৩ পর্যন্ত একসঙ্গে চলে। সেখানে দিনের কথা থেকে সোজা প্রদীপের কথায় যাওয়া হয়েছে, এ আয়াত আলাদা করে আলোচনা পায়নি। কথাটা উল্লেখ করা হলো কেবল এজন্য, যাতে মাআরিফের নামে এমন কিছু না বসে যা সেখানে নেই।"
          },
          {
            "en": "What none of the fetched texts does is just as clear. None measures the seven, describes the distances between them, or speaks in the language of modern astronomy. Their interest is in two things only: that the heavens were made firm and that they stand as a roof. This article stays inside that limit. The number is given by the verse, the noun is supplied by the listener, and everything the commentators add concerns strength and shelter, not structure.",
            "bn": "সংগ্রহ করা লেখাগুলো কী করেনি, সেটাও সমান পরিষ্কার। কেউ সাতটিকে মাপেননি, সেগুলোর মাঝের দূরত্ব বর্ণনা করেননি, আধুনিক জ্যোতির্বিজ্ঞানের ভাষাতেও কথা বলেননি। তাঁদের মনোযোগ কেবল দুটি বিষয়ে: আকাশগুলো মজবুত করে বানানো, আর সেগুলো ছাদ হয়ে দাঁড়িয়ে আছে। এ লেখাও সেই সীমার ভেতরেই থাকছে। সংখ্যাটা দিয়েছে আয়াত, বিশেষ্যটা বসিয়ে নেয় শ্রোতা। আর মুফাসসিরেরা যা যোগ করেন, তার সবই শক্তি আর আশ্রয় নিয়ে, গঠন নিয়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Shidad, Gloss by Gloss",
          "bn": "শিদাদ, এক এক ব্যাখ্যায়"
        },
        "p": [
          {
            "en": "Shidad, strong, is the verse's last word, and here the commentators say the most. At-Tabari explains it in a single sentence with four parts. The seven are wathaq, tightly bound; muhkamat al-khalq, precisely made; la sudu' fihinna wa la futur, with no cracks in them and no rifts; and la yublihinna marr al-layali wa-l-ayyam, the passing of the nights and the days does not wear them out. The first two describe how they were made. The last two describe how they have lasted.",
            "bn": "শিদাদ, মজবুত, আয়াতের শেষ শব্দ। মুফাসসিরেরা সবচেয়ে বেশি কথা বলেছেন এটি নিয়েই। তাবারী এক বাক্যে চারটি ভাগে এর ব্যাখ্যা দেন। সাতটি আকাশ ওয়িসাক, শক্ত করে বাঁধা। মুহকামাতুল খালক, নিখুঁতভাবে গড়া। লা সুদূ'আ ফীহিন্না ওয়ালা ফুতূর, সেগুলোতে কোনো ফাটল নেই, কোনো চিড়ও নেই। আর লা ইউবলীহিন্না মাররুল লায়ালী ওয়াল আইয়াম, রাত আর দিনের আসা-যাওয়া সেগুলোকে জীর্ণ করে না। প্রথম দুটি কথা বলে কীভাবে বানানো হয়েছে। শেষ দুটি বলে কীভাবে টিকে আছে।"
          },
          {
            "en": "Al-Muyassar is close to at-Tabari, sometimes word for word. It calls the seven heavens matinat al-bina', sturdy in their build, and muhkamat al-khalq, precisely made, and then repeats his two negatives: la sudu' laha wa la futur, no cracks and no rifts. Al-Qurtubi is the briefest of the three. He reads shidad as muhkamat, then glosses that in turn as muhkamat al-khalq wathiqat al-bunyan: precisely made, firm in their structure. All three join the idea of strength to the idea of skill.",
            "bn": "মুয়াসসার তাবারীর খুব কাছাকাছি, কোথাও কোথাও হুবহু একই শব্দে। সাতটি আকাশকে সেখানে বলা হয়েছে মাতীনাতুল বিনা, গঠনে মজবুত, আর মুহকামাতুল খালক, নিখুঁতভাবে গড়া। তারপর তাবারীর সেই দুটি না-বাচক কথাই ফিরে আসে: লা সুদূ'আ লাহা ওয়ালা ফুতূর, কোনো ফাটল নেই, কোনো চিড় নেই। তিনজনের মধ্যে কুরতুবী সবচেয়ে সংক্ষিপ্ত। তিনি শিদাদ পড়েন মুহকামাত হিসেবে, তারপর সেটারও ব্যাখ্যা দেন মুহকামাতুল খালক ওয়াসীকাতুল বুনয়ান: নিখুঁতভাবে গড়া, কাঠামোয় দৃঢ়। তিনজনই শক্তির ধারণার সঙ্গে দক্ষতার ধারণা জুড়ে দেন।"
          },
          {
            "en": "As-Sa'di stacks three nouns of force: fi ghayat al-quwwa wa-s-salaba wa-sh-shidda, at the utmost of strength, hardness and firmness. Ibn Kathir widens the frame. He speaks of the heavens' vastness and height, their firm making and perfection, and their adornment with stars, both the fixed ones and the ones that move. These are not rival readings. Each commentator draws out a different side of one word, and the verse is roomy enough for all of them. No side needs to be chosen.",
            "bn": "সা'দী শক্তির তিনটি বিশেষ্য পরপর সাজান: ফী গায়াতিল কুওয়্যাতি ওয়াস সালাবাতি ওয়াশ শিদ্দাহ, শক্তি, কাঠিন্য আর দৃঢ়তার চূড়ান্ত মাত্রায়। ইবন কাসীর ফ্রেমটা আরও বড় করেন। তিনি বলেন আকাশগুলোর বিস্তার আর উচ্চতার কথা, সেগুলোর মজবুত গড়ন আর নিখুঁততার কথা, আর তারকারাজি দিয়ে সাজানোর কথা, স্থির তারা আর চলমান তারা দুই-ই। এগুলো পরস্পরবিরোধী ব্যাখ্যা নয়। প্রত্যেক মুফাসসির একটি শব্দের ভিন্ন এক দিক তুলে ধরেছেন, আর আয়াতে সবগুলোরই জায়গা আছে। কোনো একটিকে বেছে নেওয়ার দরকার পড়ে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Kept Aloft by His Power",
          "bn": "তাঁর কুদরতে ধরে রাখা"
        },
        "p": [
          {
            "en": "Between his nouns of strength and his roof, as-Sa'di places one clause that changes how the strength is read: wa qad amsakaha Allahu bi-qudratihi, and Allah has held them by His power. The heavens are firm, but their firmness is not left standing on its own. They are held. A builder of houses finishes his work and walks away, and the roof then depends on its beams. On as-Sa'di's wording, the One who built the sky has not walked away from it; its holding is His act, continuing.",
            "bn": "শক্তির বিশেষ্যগুলো আর ছাদের কথার মাঝখানে সা'দী একটি বাক্যাংশ বসান, যা শক্তির পাঠটাই বদলে দেয়: ওয়া কাদ আমসাকাহাল্লাহু বি কুদরাতিহী, আল্লাহ নিজের কুদরতে সেগুলোকে ধরে রেখেছেন। আকাশ মজবুত ঠিকই, কিন্তু সে মজবুতি নিজের ভরে দাঁড়িয়ে নেই। তাকে ধরে রাখা হয়েছে। ঘরের মিস্ত্রি কাজ শেষ করে চলে যায়, তারপর ছাদ টিকে থাকে কড়িকাঠের ভরসায়। সা'দীর ভাষা অনুযায়ী, যিনি আকাশ বানিয়েছেন তিনি তা ছেড়ে চলে যাননি। ধরে রাখাটা তাঁরই কাজ, এবং তা চলমান।"
          },
          {
            "en": "Then as-Sa'di draws the line to the next verse in so many words. The heavens hold many benefits for people, wa li-hadha, and for this reason, He named among those benefits the sun, saying: and We made a blazing lamp. For him 78:12 and 78:13 are one thought, a roof and the first good thing hung under it. Ma'arif al-Qur'an makes a similar turn from its own side. After the night and the day, it says, attention is drawn to the comforts we get from the sky, and the most useful of them is the light of the sun.",
            "bn": "এরপর সা'দী পরিষ্কার ভাষায় পরের আয়াতের সঙ্গে সংযোগ টানেন। আকাশে মানুষের জন্য অনেক উপকার আছে, ওয়া লি হাযা, আর এ কারণেই সেসব উপকারের মধ্যে তিনি সূর্যের নাম নিয়েছেন: আর আমি বানিয়েছি জ্বলন্ত প্রদীপ। তাঁর কাছে ৭৮:১২ আর ৭৮:১৩ একই চিন্তার দুই অংশ, একটি ছাদ আর তার নিচে ঝোলানো প্রথম কল্যাণ। মাআরিফুল কুরআনও নিজের দিক থেকে একই রকম মোড় নেয়। রাত আর দিনের পর, সেখানে বলা হয়েছে, এবার মনোযোগ যায় আকাশ থেকে আমরা যে আরাম পাই তার দিকে, আর তার মধ্যে সবচেয়ে উপকারী সূর্যের আলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Nights and Days Leave No Mark",
          "bn": "রাত-দিন দাগ ফেলে না"
        },
        "p": [
          {
            "en": "Return to the last clause of at-Tabari's sentence: the passing of the nights and the days does not wear them out. In the verses just before, 78:10 and 78:11, the night was made clothing and the day a time for earning a living. At-Tabari does not draw the connection himself, but a reader setting his gloss beside those two verses can. The same night and day that wear out every body and every house pass over this roof, again and again, and leave no mark on it.",
            "bn": "তাবারীর বাক্যের শেষ অংশে ফেরা যাক: রাত আর দিনের আসা-যাওয়া সেগুলোকে জীর্ণ করে না। ঠিক আগের দুই আয়াত, ৭৮:১০ ও ৭৮:১১, রাতকে বলেছে পোশাক আর দিনকে রুজি রোজগারের সময়। তাবারী নিজে এ সংযোগ টানেননি। তবে তাঁর ব্যাখ্যাকে ওই দুই আয়াতের পাশে রাখলে পাঠক তা দেখতে পান। যে রাত আর দিন প্রতিটি শরীর আর প্রতিটি ঘরকে ক্ষইয়ে দেয়, সেই রাত-দিনই বারবার এ ছাদের উপর দিয়ে বয়ে যায়, অথচ গায়ে কোনো দাগ রেখে যায় না।"
          },
          {
            "en": "Set that against the roofs we know. A house roof is inspected after the rains, patched where it leaks, and replaced within a lifetime or two. Its builder's skill is measured by how long the repairs can wait. The verse speaks of a roof over every generation that has ever slept, and the commentators' first word for it is the very thing ours lack: no cracks, no rifts, no wearing out. The comparison is not drawn in the sources; it is what their words invite in anyone who has mended a ceiling.",
            "bn": "এবার এর পাশে রাখুন আমাদের চেনা ছাদগুলো। বর্ষার পর ঘরের ছাদ পরখ করতে হয়, যেখানে চুঁইয়ে পড়ে সেখানে তালি দিতে হয়, আর এক-দুই পুরুষের মধ্যেই বদলাতে হয়। মিস্ত্রির দক্ষতা মাপা হয়, মেরামত কতদিন ঠেকিয়ে রাখা গেল তা দিয়ে। আয়াত বলছে এমন এক ছাদের কথা, যার নিচে আজ পর্যন্ত প্রতিটি প্রজন্ম ঘুমিয়েছে। আর মুফাসসিরেরা তার বেলায় প্রথমেই বলেন সেই জিনিসের কথা, যা আমাদের ছাদে নেই: ফাটল নেই, চিড় নেই, জীর্ণতা নেই। তুলনাটা উৎসগুলোতে নেই। ছাদ মেরামত করেছেন এমন যে কেউ তাঁদের কথা পড়লে আপনিই তুলনাটা করে ফেলবেন।"
          },
          {
            "en": "Here the sources end, and that should be said plainly. None of the commentaries fetched for this verse attaches a hadith to it, none reports an occasion of revelation, and none cites a parallel verse in its comment on this verse. This article adds none of its own. What the verse carries, it carries in four words and in the glosses already quoted, and that is enough to work with.",
            "bn": "উৎসগুলো এখানেই থামে, আর সেটা সোজাসুজি বলা দরকার। এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি। কেউ নাযিলের কোনো প্রেক্ষাপট বর্ণনা করেনি। এ আয়াতের আলোচনায় কেউ অন্য কোনো আয়াতও উদ্ধৃত করেনি। এ লেখাও নিজের থেকে কিছু যোগ করছে না। আয়াতের যা বলার, তা আছে ওই চারটি শব্দে আর ওপরে উদ্ধৃত ব্যাখ্যাগুলোতে। কাজ চালানোর জন্য সেটুকুই যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "Lying Down Under the Seven",
          "bn": "সাত আকাশের নিচে শুয়ে"
        },
        "p": [
          {
            "en": "The run of reminders stands inside a surah about the great news and the Day of Sorting, which 78:17 names as an appointed time just after this passage. The sky appears there as one more thing the listener can see for himself and cannot honestly deny. Someone who lies down each night under a roof that was built, made firm, held up and never worn out has before him daily evidence of a Builder whose work does not fail, and whose promise of a further making deserves the same trust.",
            "bn": "এ স্মরণ-তালিকা এমন এক সূরার ভেতরে, যার বিষয় মহাসংবাদ আর ফয়সালার দিন। এ অংশের ঠিক পরেই ৭৮:১৭ আয়াত সেই দিনকে বলে নির্ধারিত সময়। সেখানে আকাশ আসে আরও এক জিনিস হিসেবে, যা শ্রোতা নিজের চোখে দেখে, আর সৎভাবে অস্বীকার করতে পারে না। প্রতি রাতে যে মানুষ এমন ছাদের নিচে শোয়, যা বানানো, মজবুত করা, ধরে রাখা, আর কখনো জীর্ণ হয়নি, তার সামনে রোজই এক কারিগরের প্রমাণ আছে, যাঁর কাজ কখনো ভেঙে পড়ে না। আবার সৃষ্টি করার যে প্রতিশ্রুতি তিনি দিয়েছেন, তা-ও একই ভরসার দাবি রাখে।"
          },
          {
            "en": "So the verse can be carried out of the page and into an ordinary evening. Step outside, or look through a window, and name what you see the way the commentators named it: built, a roof, firm, without a crack, held up by His power, a source of benefit. Then thank Him for a shelter you never paid for and never have to mend. And when sleep comes, as 78:9 says it was made to, lie down under the seven trusting Him who keeps them standing over you.",
            "bn": "তাই আয়াতটিকে পাতা থেকে তুলে নেওয়া যায় এক সাধারণ সন্ধ্যায়। বাইরে বেরিয়ে বা জানালা দিয়ে তাকিয়ে যা দেখছেন, তার নাম দিন মুফাসসিরদের ভাষায়: বানানো, ছাদ, মজবুত, ফাটলহীন, তাঁর কুদরতে ধরে রাখা, কল্যাণের উৎস। তারপর শোকর করুন এমন আশ্রয়ের জন্য, যার দাম আপনি কখনো দেননি, যা কখনো মেরামতও করতে হয় না। আর ঘুম যখন আসবে, ৭৮:৯ আয়াত যে উদ্দেশ্যে ঘুমকে বানানোর কথা বলে, তখন সেই সাতটি আকাশের নিচে শুয়ে পড়ুন, ভরসা রাখুন তাঁর উপর, যিনি সেগুলোকে আপনার মাথার উপর দাঁড় করিয়ে রেখেছেন।"
          }
        ]
      }
    ]
  },
  "78:14": {
    "sections": [
      {
        "h": {
          "en": "After the Lamp, the Water",
          "bn": "প্রদীপের পরে পানি"
        },
        "p": [
          {
            "en": "Wa-anzalna mina al-mu'sirati ma'an thajjajan: and We sent down from al-mu'sirat water pouring on. The verse is five Arabic words. Wa-anzalna is and We sent down; min is from; al-mu'sirat is a feminine plural whose meaning the commentators dispute; ma'an is water; and thajjajan describes how that water falls. The verse stands in the run that began at 78:6 with the question, have We not made the earth a resting place, and it follows straight on from 78:13, where Allah says He made a blazing lamp.",
            "bn": "ওয়া আনযালনা মিনাল মু'সিরাতি মাআন সাজ্জাজা: আর আমি মু'সিরাত থেকে নামিয়েছি অবিরাম ঝরা পানি। আয়াতটি আরবিতে পাঁচ শব্দের। ওয়া আনযালনা মানে আর আমি নামিয়েছি। মিন মানে থেকে। আল-মু'সিরাত স্ত্রীলিঙ্গ বহুবচন, এর অর্থ নিয়ে তাফসীরকারদের মধ্যে মতভেদ আছে। মাআন মানে পানি। আর সাজ্জাজান বলে সেই পানি কীভাবে ঝরে। ৭৮:৬ আয়াতে যে ধারা শুরু হয়েছিল, আমি কি জমিনকে বিছানা বানাইনি, এ আয়াত তারই অংশ। ঠিক আগের আয়াত ৭৮:১৩-এ আল্লাহ বলেছেন, তিনি বানিয়েছেন জ্বলন্ত প্রদীপ।"
          },
          {
            "en": "Until here the list has named things that stay where they are put: the ground, the mountains, the pairs, sleep, night, day, seven firm heavens and a lamp. With 78:14 something moves from above to below. The verb is anzalna, We sent down, and the speaker is the same We who made and built through the earlier verses. 78:15 and 78:16, the next verses, say what the water is for. That is their ground, and this article stays with the water itself, the source it comes from and the way it falls.",
            "bn": "এ পর্যন্ত তালিকায় যা এসেছে, সবই নিজের জায়গায় স্থির: জমিন, পাহাড়, জোড়া, ঘুম, রাত, দিন, সাতটি মজবুত আকাশ আর একটি প্রদীপ। ৭৮:১৪-তে এসে প্রথম কিছু একটা উপর থেকে নিচে নামে। ক্রিয়াটি আনযালনা, আমি নামিয়েছি। বক্তা সেই একই 'আমি', যিনি আগের আয়াতগুলোতে বানিয়েছেন আর গড়েছেন। এ পানি কীসের জন্য, তা বলবে পরের দুই আয়াত, ৭৮:১৫ ও ৭৮:১৬। সেটা ওদের আলোচনার জায়গা। এ লেখা থাকবে পানির কাছেই: পানি কোথা থেকে আসে, আর কীভাবে ঝরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Winds, Clouds or Heavens",
          "bn": "বাতাস, মেঘ নাকি আকাশ"
        },
        "p": [
          {
            "en": "The commentators consulted here record three answers to what al-mu'sirat are. The first is the winds. At-Tabari describes them as winds that squeeze as they blow, and gives the view from Ibn Abbas, Mujahid, Qatada and Ibn Zayd. Ibn Kathir has it from Ibn Abbas through al-'Awfi and through Sa'id ibn Jubayr, and names 'Ikrima, Mujahid, Qatada, Muqatil, al-Kalbi, Zayd ibn Aslam and his son 'Abd ar-Rahman with them. The sense, he explains, is that the winds draw the rain out of the cloud. Al-Qurtubi reports Ibn Abbas saying it is as though they squeeze the cloud.",
            "bn": "এখানে যে তাফসীরগুলো দেখা হয়েছে, তাতে আল-মু'সিরাত নিয়ে তিনটি জবাব পাওয়া যায়। প্রথম জবাব: বাতাস। তাবারী এদের বলেন সেই বাতাস, যা বইতে বইতে নিংড়ায়। মতটি তিনি আনেন ইবন আব্বাস, মুজাহিদ, কাতাদা ও ইবন যায়দ থেকে। ইবন কাসীর এটি আনেন ইবন আব্বাস থেকে দুই সূত্রে, আওফীর মাধ্যমে আর সাঈদ ইবন জুবাইরের মাধ্যমে। সঙ্গে নাম দেন ইকরিমা, মুজাহিদ, কাতাদা, মুকাতিল, কালবী, যায়দ ইবন আসলাম ও তাঁর ছেলে আবদুর রহমানের। তাঁর ব্যাখ্যায় অর্থটা হলো, বাতাস মেঘ থেকে বৃষ্টি টেনে বের করে। কুরতুবী ইবন আব্বাসের কথা আনেন এভাবে: যেন বাতাস মেঘকে নিংড়ে দেয়।"
          },
          {
            "en": "The second answer is the clouds. Ibn Kathir has it from Ibn Abbas through 'Ali ibn Abi Talha, from 'Ikrima as well, and from Abu al-'Aliya, ad-Dahhak, al-Hasan, ar-Rabi' ibn Anas and ath-Thawri. At-Tabari gives it from Sufyan, from Ibn Abbas by the same 'Ali line and from ar-Rabi'. Al-Baghawi calls the Ibn Abbas version the report of al-Walibi. So Ibn Abbas stands on both sides, by different lines of transmission. As-Sa'di glosses the word plainly as the clouds, al-Muyassar as the raining clouds, and Ma'arif al-Qur'an as rain-laden clouds.",
            "bn": "দ্বিতীয় জবাব: মেঘ। ইবন কাসীর এটি আনেন ইবন আব্বাস থেকে আলী ইবন আবী তালহার সূত্রে। ইকরিমা থেকেও আনেন, আরও আনেন আবুল আলিয়া, দাহহাক, হাসান, রাবী ইবন আনাস ও সাওরী থেকে। তাবারী মতটি আনেন সুফিয়ান থেকে, ইবন আব্বাস থেকে সেই আলীর সূত্রেই, আর রাবী থেকে। বাগাভী ইবন আব্বাসের এই বর্ণনাকে বলেন ওয়ালিবীর বর্ণনা। তাহলে দুই পক্ষেই ইবন আব্বাসের নাম আছে, ভিন্ন ভিন্ন বর্ণনাসূত্রে। সা'দী শব্দটির ব্যাখ্যা দেন এক কথায়: মেঘ। মুয়াসসার বলে বৃষ্টি ঝরানো মেঘ, আর মাআরিফুল কুরআন বলে বৃষ্টিভরা মেঘ।"
          },
          {
            "en": "The third answer is the heavens. At-Tabari reports al-Hasan saying from the sky, and Qatada by two routes, once from the heavens and once from the sky. Al-Qurtubi gives from the heavens on the authority of Ubayy ibn Ka'b, al-Hasan, Sa'id ibn Jubayr, Zayd ibn Aslam and Muqatil ibn Hayyan, and al-Baghawi lists the same names without Ubayy. The lists do not match from book to book: Ibn Kathir places a report through Sa'id ibn Jubayr, and Zayd ibn Aslam, among the winds. Al-Baghawi also keeps a fourth line, from Ibn Kaysan: al-mu'sirat are the rain-givers.",
            "bn": "তৃতীয় জবাব: আকাশ। তাবারী হাসানের কথা আনেন, আকাশ থেকে। কাতাদার কথা আনেন দুই সূত্রে, একবার আকাশমণ্ডলী থেকে, আরেকবার আকাশ থেকে। কুরতুবী 'আকাশমণ্ডলী থেকে' অর্থটি আনেন উবাই ইবন কা'ব, হাসান, সাঈদ ইবন জুবাইর, যায়দ ইবন আসলাম ও মুকাতিল ইবন হাইয়ানের নামে। বাগাভী উবাইকে বাদ দিয়ে একই নামগুলো দেন। তবে এক বই থেকে আরেক বইয়ে তালিকা মেলে না। ইবন কাসীর সাঈদ ইবন জুবাইরের সূত্রে আসা একটি বর্ণনা আর যায়দ ইবন আসলামকে রেখেছেন বাতাসের পক্ষে। বাগাভী এর বাইরে চতুর্থ একটি মতও রেখেছেন, ইবন কায়সান থেকে: মু'সিরাত মানে বৃষ্টিদাতা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Cloud Near Its Time",
          "bn": "সময় ঘনিয়ে আসা মেঘ"
        },
        "p": [
          {
            "en": "Behind the clouds reading sits an image from ordinary speech. At-Tabari gives it without a name, while Ibn Kathir and al-Baghawi credit al-Farra': the mu'sirat are clouds filling with rain that have not yet released it, as a girl is called mu'sir when her first menses is near and has not yet come. Al-Qurtubi carries the same gloss from Sufyan, ar-Rabi', Abu al-'Aliya and ad-Dahhak, and quotes lines of old Arabic verse in which mu'sir describes such a girl. On this reading the cloud is full, ripe and on the verge.",
            "bn": "মেঘের পক্ষের ব্যাখ্যার পেছনে আছে আরবদের রোজকার কথার একটি ছবি। তাবারী ছবিটা আনেন কারও নাম ছাড়া। ইবন কাসীর আর বাগাভী এটি ফাররার নামে আনেন। মু'সিরাত সেই মেঘ, যা বৃষ্টিতে ভরে উঠছে কিন্তু এখনো ঝরায়নি। কিশোরী মেয়ের প্রথম ঋতু যখন কাছে এসেছে অথচ এখনো আসেনি, আরবরা তাকে বলত মু'সির। কুরতুবী একই ব্যাখ্যা আনেন সুফিয়ান, রাবী, আবুল আলিয়া ও দাহহাক থেকে। পুরোনো আরবি কবিতার কয়েকটি চরণও উদ্ধৃত করেন, যেখানে এমন মেয়েকেই মু'সির বলা হয়েছে। এ পাঠে মেঘটি ভরপুর, পরিণত, ঝরার একেবারে মুখে।"
          },
          {
            "en": "Al-Qurtubi gathers more from the language. A cloud is called mu'sir when its time to rain has come, as is said of crops that have reached their stage. Al-Mubarrad says a mu'sir cloud holds its water, so that it is pressed out of it a little at a time, and al-Qurtubi links the root to 'asar, a refuge to run to. The winds too are called mu'sirat, he notes, from a'sarat ar-rih, said when wind raises a whirl of dust. Al-Baghawi reports al-Azhari calling them winds of whirlwinds.",
            "bn": "কুরতুবী ভাষা থেকে আরও কিছু কথা জড়ো করেন। বৃষ্টি নামানোর সময় হয়ে এলে মেঘকে বলা হয় মু'সির, যেমন ফসল তার নির্দিষ্ট পর্যায়ে পৌঁছালে তা নিয়ে এমন কথা বলা হয়। মুবাররাদ বলেন, মু'সির মেঘ পানি ধরে রাখে, আর তা থেকে একটু একটু করে পানি নিংড়ে বের হয়। কুরতুবী শব্দমূলটিকে মিলিয়ে দেন আসার শব্দের সঙ্গে, যার অর্থ আশ্রয়, যার দিকে মানুষ ছুটে যায়। তিনি আরও বলেন, বাতাসকেও মু'সিরাত বলা হয়। বাতাস যখন ধুলোর ঘূর্ণি তোলে, আরবরা বলে আ'সারাতির রীহ। বাগাভী আযহারীর কথা আনেন: এরা ঘূর্ণিঝড়ওয়ালা বাতাস।"
          }
        ]
      },
      {
        "h": {
          "en": "From, Not With",
          "bn": "দিয়ে নয়, থেকে"
        },
        "p": [
          {
            "en": "At-Tabari weighs the three and prefers the clouds that have filled with water. His reason is the preposition. The winds hold no water to be sent down from them; water is sent down by them. Had the reading been bi-l-mu'sirat, by means of the mu'sirat, the winds would fit. He records that 'Ikrima read it that way, and that Qatada said it appears so in some readings. Since the reading is mina al-mu'sirat, from them, he takes the clouds. He grants that the sky could be meant, but says rain mostly comes from cloud.",
            "bn": "তাবারী তিনটি মত মেপে দেখেন, আর পানিতে ভরে ওঠা মেঘকেই বেছে নেন। তাঁর যুক্তি অব্যয়টি নিয়ে। বাতাসের ভেতরে পানি নেই যে তা থেকে পানি নামবে। পানি নামে বাতাসের সাহায্যে। আয়াতে যদি থাকত বিল-মু'সিরাত, মু'সিরাত দিয়ে, তবে বাতাস অর্থটা খাটত। তিনি জানান, ইকরিমা এভাবেই পড়তেন, আর কাতাদা বলেছেন কোনো কোনো কিরাআতে এমন আছে। কিন্তু পাঠটি মিনাল মু'সিরাত, মু'সিরাত থেকে। তাই তিনি মেঘ ধরেন। আকাশ অর্থ হওয়াও সম্ভব, তিনি মানেন। তবে তাঁর কথা, বৃষ্টি সাধারণত মেঘ থেকেই নামে।"
          },
          {
            "en": "He anticipates a reply, that min can stand in for bi, and answers that even granting it, the commoner meaning of min is otherwise, and interpretation goes by the commoner meaning. Al-Baghawi reports that very move from the winds' side: on that reading, he says, min carries the sense of bi, since the wind draws the rain out. Al-Qurtubi gives the bi- reading to Ibn Abbas and 'Ikrima, notes that the copies of the mushaf have min, and says that had it been bi-, the wind would have been the better fit.",
            "bn": "তাবারী একটি আপত্তি আগেই ধরে ফেলেন: মিন তো বি-র জায়গায়ও বসতে পারে। তাঁর জবাব, তা মেনে নিলেও মিন শব্দের বেশি প্রচলিত অর্থ ভিন্ন, আর ব্যাখ্যা চলে বেশি প্রচলিত অর্থ ধরে। বাতাসের পক্ষ থেকে ঠিক এই কথাটাই বাগাভী তুলে ধরেন। ওই ব্যাখ্যায়, তিনি বলেন, মিন এসেছে বি-র অর্থে, কারণ বাতাসই বৃষ্টি টেনে আনে। কুরতুবী বি-যুক্ত পাঠটি ইবন আব্বাস ও ইকরিমার বলে উল্লেখ করেন। তিনি জানান, মুসহাফের কপিগুলোতে আছে মিন। আর বলেন, পাঠ বি দিয়ে হলে বাতাস অর্থটাই বেশি মানাত।"
          },
          {
            "en": "Their own verdicts differ in strength. At-Tabari calls the clouds the most correct, al-Qurtubi the soundest of the sayings, and Ibn Kathir the most apparent, while calling the heavens reading strange. Yet al-Qurtubi also quotes an-Nahhas saying that all these sayings are sound: winds that bring rain are called mu'sirat, the winds fertilise the cloud and the rain follows. The passage adds that the sayings may even be one. So the books record a preference and a reconciliation side by side, and this article leaves the three readings standing as they do.",
            "bn": "মেঘের পক্ষে তাঁদের রায়ের জোরও এক রকম নয়। তাবারীর কাছে মেঘ অর্থটাই সবচেয়ে সঠিক। কুরতুবীর কাছে মতগুলোর মধ্যে সবচেয়ে বিশুদ্ধ। ইবন কাসীরের কাছে সবচেয়ে স্পষ্ট, আর আকাশ অর্থটিকে তিনি বলেন অদ্ভুত মত। তবু কুরতুবী নাহহাসের কথাও উদ্ধৃত করেন: এ সব মতই সঠিক। বৃষ্টি আনা বাতাসকে মু'সিরাত বলা হয়, বাতাস মেঘকে উর্বর করে, তারপর বৃষ্টি হয়। সেখানে আরও বলা হয়েছে, মতগুলো আসলে একই হতে পারে। বইগুলোতে তাই একটা পছন্দ আর একটা সমন্বয় পাশাপাশি আছে। এ লেখাও তিনটি মতকে সেভাবেই রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Pouring That Keeps Coming",
          "bn": "থামতে না জানা বর্ষণ"
        },
        "p": [
          {
            "en": "Then ma'an thajjajan, two words: water, and the way it falls. At-Tabari reads thajjaj as poured out, one part following another, like the pouring of the blood of sacrificial camels when they are slaughtered. He gives munsabb, poured, from Ibn Abbas by two lines, from Mujahid, from Qatada and from ar-Rabi', and mutatabi', in succession, from Sufyan. Ibn Kathir gives the same from Mujahid, Qatada and ar-Rabi', and in succession from ath-Thawri. Al-Baghawi adds Mujahid's midrar, copious, and Qatada's successive, each part following the last.",
            "bn": "তারপর মাআন সাজ্জাজা, দুটি শব্দ: পানি, আর তা ঝরার ধরন। তাবারীর ব্যাখ্যায় সাজ্জাজ মানে ঢেলে দেওয়া পানি, যার এক অংশের পেছনে আরেক অংশ আসে। কুরবানির উট জবাই করলে যেভাবে রক্ত ঝরে, তেমন। ঢেলে দেওয়া, মুনসাব্ব, এ অর্থ তিনি আনেন ইবন আব্বাস থেকে দুই সূত্রে, আর মুজাহিদ, কাতাদা ও রাবী থেকে। আর লাগাতার, মুতাতাবি, অর্থটি আনেন সুফিয়ান থেকে। ইবন কাসীরও মুজাহিদ, কাতাদা ও রাবী থেকে একই কথা আনেন, আর সাওরী থেকে আনেন লাগাতার অর্থ। বাগাভী যোগ করেন মুজাহিদের মিদরার, অঝোর, আর কাতাদার কথা: এক অংশের পেছনে আরেক অংশ।"
          },
          {
            "en": "Ibn Zayd glossed it as abundant, and here at-Tabari objects. The Arabs, he says, do not use thajj to describe quantity; thajj is pouring in succession. Al-Qurtubi, after reporting Ibn Zayd, says the meaning is one. As-Sa'di reads it as very abundant, and al-Muyassar joins both senses: poured out in abundance. Al-Qurtubi also cites az-Zajjaj, for whom the word means pouring, as though the water pours itself, and he notes that the verb thajja is used both with an object and without one, of blood and of water alike.",
            "bn": "ইবন যায়দ এর অর্থ করেছেন প্রচুর। এখানে তাবারী আপত্তি তোলেন। তাঁর কথা, আরবরা পরিমাণের বেশি বোঝাতে সাজ্জ শব্দ ব্যবহার করে না। সাজ্জ মানে লাগাতার ঢালা। কুরতুবী ইবন যায়দের কথা উল্লেখ করে বলেন, অর্থ আসলে একই। সা'দী এর অর্থ করেন অনেক বেশি। মুয়াসসার দুটো অর্থ একসঙ্গে জুড়ে দেয়: প্রচুর পরিমাণে ঢেলে দেওয়া। কুরতুবী যাজ্জাজের কথাও আনেন। তাঁর মতে শব্দটির অর্থ ঢালা, যেন পানি নিজেই নিজেকে ঢেলে দেয়। কুরতুবী আরও জানান, সাজ্জা ক্রিয়াটি কর্মসহ আর কর্ম ছাড়া, দুইভাবেই চলে। রক্তের বেলায়ও, পানির বেলায়ও।"
          }
        ]
      },
      {
        "h": {
          "en": "A Narration Behind One Word",
          "bn": "এক শব্দের পেছনে একটি বর্ণনা"
        },
        "p": [
          {
            "en": "None of the commentators consulted attaches a hadith to this verse itself. One narration appears in their pages as a witness to how thajj was used, not as an explanation of the verse. At-Tabari, and Ibn Kathir after him, cite the saying that the best hajj is al-'ajj and ath-thajj, taking thajj as the pouring of sacrificial blood. At-Tirmidhi records it (827) from Abu Bakr as-Siddiq: the Messenger of Allah ﷺ was asked, which hajj is the most virtuous? He said: that with raised voices, al-'ajj, and the flow of blood of the sacrifice, ath-thajj. The text consulted shows no grading from at-Tirmidhi, so none is given here.",
            "bn": "যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে সরাসরি কোনো হাদিস জোড়েনি। তাঁদের পাতায় একটি বর্ণনা এসেছে শুধু এটা দেখাতে যে সাজ্জ শব্দটি কীভাবে ব্যবহৃত হতো। আয়াতের ব্যাখ্যা হিসেবে আসেনি। তাবারী, আর তাঁর সূত্রে ইবন কাসীর, সেই বাণী উল্লেখ করেন, যাতে বলা হয়েছে শ্রেষ্ঠ হজ আল-আজ্জ ও আস-সাজ্জ। তাঁদের ব্যাখ্যায় সাজ্জ মানে কুরবানির রক্ত ঝরানো। তিরমিযী বর্ণনাটি এনেছেন (৮২৭) আবু বকর সিদ্দীক (রাঃ) থেকে: আল্লাহর রাসূল ﷺ-কে জিজ্ঞেস করা হলো, কোন হজ সবচেয়ে উত্তম? তিনি বললেন: যাতে আছে উচ্চস্বর, আল-আজ্জ, আর কুরবানির রক্তপ্রবাহ, আস-সাজ্জ। যে পাঠটি দেখা হয়েছে, তাতে তিরমিযীর কোনো মান-নির্ণয় নেই। তাই এখানেও কোনো মান উল্লেখ করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Verse, Both Sides",
          "bn": "এক আয়াত, দুই পক্ষ"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an notices a question the verse raises. Here rain comes down from clouds, yet other verses speak of water sent down from the sky. Its answer is that those verses probably mean the upper atmosphere, since the Qur'an often uses sama' in that sense. At-Tabari, from the other direction, grants that the sky could be meant here but holds that rain mostly falls from cloud, so the common case decides the word. Each in its own way keeps the cloud in view without denying that the water comes from above.",
            "bn": "মাআরিফুল কুরআন এ আয়াত থেকে ওঠা একটি প্রশ্ন খেয়াল করে। এখানে বৃষ্টি নামছে মেঘ থেকে, অথচ অন্য অনেক আয়াতে বলা হয়েছে আকাশ থেকে পানি নামানোর কথা। তার জবাব, ওই আয়াতগুলোতে সম্ভবত উপরের বায়ুমণ্ডল বোঝানো হয়েছে, কারণ কুরআনে সামা শব্দটি প্রায়ই এই অর্থে আসে। তাবারী উল্টো দিক থেকে আসেন। এখানে আকাশ অর্থ হতে পারে, তিনি মানেন। কিন্তু বৃষ্টি বেশির ভাগ সময় মেঘ থেকেই নামে, তাই সাধারণ ঘটনাই শব্দের অর্থ ঠিক করে দেয়। দুজনেই নিজের মতো করে মেঘকে সামনে রাখেন, আর পানি যে উপর থেকে আসে, সেটাও অস্বীকার করেন না।"
          },
          {
            "en": "Two other verses come up in these pages. Ibn Zayd recited 30:48 for the winds reading, and Ibn Kathir cites the same verse for the clouds: Allah sends the winds, they stir up cloud, He spreads it in the sky as He wills and breaks it into pieces, and you see the rain come out from within it. One verse serves both sides because it holds wind, cloud and sky in a single sentence. Ibn Kaysan's link, reported by al-Baghawi, is 12:49, the year in which people are given rain and in which they press.",
            "bn": "এসব পাতায় আরও দুটি আয়াতের কথা আসে। ইবন যায়দ বাতাসের পক্ষে পড়েছিলেন ৩০:৪৮। ইবন কাসীর একই আয়াত আনেন মেঘের পক্ষে। আয়াতটি বলে, আল্লাহ বাতাস পাঠান, বাতাস মেঘ তোলে। তিনি যেমন চান, আকাশে তা ছড়িয়ে দেন, টুকরো টুকরো করেন। তারপর আপনি দেখেন, তার ফাঁক দিয়ে বৃষ্টি বেরিয়ে আসছে। একই আয়াত দুই পক্ষের কাজে লাগে, কারণ এক বাক্যেই তাতে আছে বাতাস, মেঘ আর আকাশ। বাগাভী ইবন কায়সানের যে মত আনেন, তার ভিত্তি ১২:৪৯: সেই বছর, যখন মানুষকে বৃষ্টি দেওয়া হবে আর তারা রস নিংড়াবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hearing the Next Downpour",
          "bn": "পরের বৃষ্টির শব্দে"
        },
        "p": [
          {
            "en": "Whatever al-mu'sirat are, the verb does not change: water comes down, and Allah says it is He who sends it. That gives a believer something simple to practise. When rain begins, the verse supplies the sentence to say inwardly: this was sent down. A person who has read 78:14 a few times starts to hear the sound on the roof differently. It is no longer only weather happening to him. It is water held and released by Allah, at a time he did not choose, in an amount he did not set.",
            "bn": "মু'সিরাত যা-ই হোক, ক্রিয়াটি বদলায় না। পানি নামে, আর আল্লাহ বলেন, তিনিই তা নামান। এ থেকে মুমিনের হাতে আসে একটা সহজ অভ্যাস। বৃষ্টি শুরু হলে মনে মনে বলার কথাটা আয়াতই দিয়ে দেয়: এটা নামানো হয়েছে। যে ৭৮:১৪ কয়েকবার পড়েছে, ছাদের উপর বৃষ্টির শব্দ সে অন্যভাবে শুনতে শুরু করে। তখন তা আর শুধু আবহাওয়া নয়, যা তার উপর এসে পড়ছে। তা আল্লাহর আটকে রাখা আর ছেড়ে দেওয়া পানি। সময়টা সে বেছে নেয়নি, পরিমাণটাও সে ঠিক করেনি।"
          },
          {
            "en": "The cloud that has reached its time, in al-Qurtubi's pages, and al-Mubarrad's cloud that gives up its water a little at a time both describe something held and then let go by measure. Much of what reaches a person comes in the same way: provision, ease, the answer to a dua. It was kept somewhere out of sight and arrived when it arrived. The verse sets that pattern in the sky where it can be watched, and the pouring that keeps coming, part after part, shows a giving that does not stop at the first time.",
            "bn": "কুরতুবীর পাতায় সময় ঘনিয়ে আসা মেঘ, আর মুবাররাদের সেই মেঘ, যা একটু একটু করে পানি ছাড়ে, দুটোই এমন কিছুর ছবি যা আটকানো ছিল, তারপর মেপে ছাড়া হয়েছে। মানুষের কাছে যা পৌঁছায়, তার অনেক কিছুই আসে এভাবে: রিজিক, স্বস্তি, দোয়ার জবাব। সবই চোখের আড়ালে কোথাও রাখা ছিল, তারপর যখন আসার তখন এসেছে। আয়াতটি এই ধরনটাকে আকাশে তুলে ধরে, যেখানে চোখ মেলে দেখা যায়। আর এক অংশের পেছনে আরেক অংশ হয়ে যে বর্ষণ চলতেই থাকে, তা জানিয়ে দেয়, এই দান একবার দিয়েই থেমে যায় না।"
          },
          {
            "en": "In this surah the list is an argument, and 78:17 will state where it leads. Yet the argument is made with things a person can hold in a cupped hand. A practical week might look like this. Notice the next rain and name the One who sent it. Use water as something given rather than bought: close the tap, fix the leak, leave some out for a thirsty animal. And when rain is late and the ground stays dry, ask for it from the One the verse names, rather than only complaining about the weather.",
            "bn": "এ সূরায় তালিকাটি একটি যুক্তি, আর ৭৮:১৭ জানাবে সেই যুক্তি কোথায় গিয়ে থামে। তবু যুক্তিটা গড়া হয়েছে এমন জিনিস দিয়ে, যা আঁজলা ভরে হাতে নেওয়া যায়। এক সপ্তাহের কাজ হতে পারে এ রকম। পরের বৃষ্টিটা খেয়াল করুন, আর মনে মনে নাম নিন তাঁর, যিনি তা পাঠালেন। পানিকে কেনা জিনিস নয়, পাওয়া জিনিস হিসেবে খরচ করুন: কল বন্ধ করুন, ফুটো সারান, তৃষ্ণার্ত কোনো প্রাণীর জন্য একটু রেখে দিন। আর বৃষ্টি দেরি করলে, মাটি শুকনো থাকলে, শুধু আবহাওয়া নিয়ে অভিযোগ না করে আয়াত যাঁর নাম নেয়, তাঁর কাছেই বৃষ্টি চান।"
          }
        ]
      }
    ]
  },
  "78:16": {
    "sections": [
      {
        "h": {
          "en": "Where the Catalogue of Makings Ends",
          "bn": "সৃষ্টির তালিকা যেখানে থামে"
        },
        "p": [
          {
            "en": "Wa-jannatin alfafa: and gardens of entwined growth. In Arabic it is only two words, and with them a long run of verses comes to its close. From 78:6 onward the surah has named one making after another: the ground spread out, the mountains as pegs, people in pairs, sleep, night and day, the seven strong heavens, the blazing lamp, and the water poured down from the clouds. The run ends here, not in the sky, but in an orchard thick with trees.",
            "bn": "ওয়া জান্নাতিন আলফাফা: আর ঘন, জড়াজড়ি করা উদ্যান। আরবিতে মাত্র দুটি শব্দ, আর এ দুই শব্দেই একটানা চলে আসা আয়াতের সারি থামে। ৭৮:৬ থেকে সূরাটি একের পর এক সৃষ্টির কথা বলে এসেছে: বিছানো জমিন, খুঁটির মতো পাহাড়, জোড়ায় জোড়ায় মানুষ, ঘুম, রাত আর দিন, সাতটি মজবুত আকাশ, জ্বলন্ত প্রদীপ, আর মেঘ থেকে ঝরানো পানি। তালিকার শেষটা আকাশে নয়, গাছে ঠাসা এক বাগানে।"
          },
          {
            "en": "The verse before it gives the purpose of that rain: that We may bring forth thereby grain and plants. The Muyassar, reading 78:15 and 78:16 together, glosses the grain as what people live on and the plants as the herbage that animals eat, and then adds gardens whose trees are entwined with each other. After 78:16 the subject changes at once. Ma'arif al-Qur'an notes that, having named these blessings, the surah returns to its original theme of the Resurrection and the Judgement, which 78:17 opens.",
            "bn": "আগের আয়াতে সেই বৃষ্টির উদ্দেশ্য বলা হয়েছে: যাতে তা দিয়ে আমি শস্য আর উদ্ভিদ বের করি। মুয়াসসার ৭৮:১৫ ও ৭৮:১৬ একসঙ্গে পড়ে ব্যাখ্যা দেয়: শস্য হলো যা খেয়ে মানুষ বাঁচে, আর উদ্ভিদ হলো পশুর খাওয়ার ঘাস-লতা। তারপর যোগ হয় এমন উদ্যান, যার গাছগুলো একটা আরেকটার সঙ্গে জড়িয়ে আছে। ৭৮:১৬-এর পরেই প্রসঙ্গ বদলে যায়। মাআরিফুল কুরআন লক্ষ করে, এসব নিয়ামতের কথা বলার পর সূরাটি তার মূল বিষয়ে ফিরে যায়: পুনরুত্থান আর বিচার। ৭৮:১৭ সেখান থেকেই শুরু।"
          }
        ]
      },
      {
        "h": {
          "en": "Orchards, and the Fruit Unsaid",
          "bn": "বাগান আর না-বলা ফল"
        },
        "p": [
          {
            "en": "What are the jannat here? Not the Garden of the next life, but the orchards of this world. At-Tabari, al-Qurtubi and as-Sa'di all gloss the word as basatin, orchards, and Ibn Kathir as basatin and hada'iq, orchards and enclosed gardens. At-Tabari reads the verse as still governed by the verb of 78:15: and so that We bring out by that rain gardens. A garden, then, is yet another thing the water draws out of the ground, alongside the grain and the plants.",
            "bn": "এখানে জান্নাত বলতে কী বোঝানো হয়েছে? পরকালের জান্নাত নয়, এই দুনিয়ার বাগান। তাবারী, কুরতুবী ও সা'দী তিনজনই শব্দটির অর্থ করেন বাসাতীন, অর্থাৎ ফলের বাগান। ইবন কাসীর বলেন বাসাতীন ও হাদাইক, ফলের বাগান আর ঘেরা উদ্যান। তাবারীর পাঠে আয়াতটি এখনো ৭৮:১৫-এর ক্রিয়ার অধীনে: আর যাতে সেই বৃষ্টি দিয়ে আমি উদ্যানও বের করি। তাহলে বাগানও সেই পানির টেনে আনা আরেকটি জিনিস, শস্য আর উদ্ভিদের পাশাপাশি।"
          },
          {
            "en": "He then makes a further point. Allah said and gardens, but the meaning, at-Tabari explains, is and the fruit of gardens: the word fruit was left out because the speech itself points to it. A garden is not eaten; what it yields is. Al-Qurtubi records a different supplying of the gap, under it is said: the implied sense is and We bring out by it gardens, alfafa, the verb dropped because the context shows it. So at-Tabari supplies a missing noun, while al-Qurtubi's report supplies a missing verb.",
            "bn": "এরপর তিনি আরেকটি কথা যোগ করেন। আল্লাহ বলেছেন 'আর উদ্যান', কিন্তু তাবারীর ব্যাখ্যায় অর্থ হলো 'আর উদ্যানের ফল'। 'ফল' শব্দটি বাদ পড়েছে, কারণ বাক্যটি নিজেই সেদিকে ইশারা করে। বাগান তো কেউ খায় না, খায় বাগানের ফল। কুরতুবী 'বলা হয়' বলে ফাঁকটা অন্যভাবে পূরণের কথা আনেন: মূল কথা হলো 'আর তা দিয়ে আমি বের করি ঘন উদ্যান', প্রসঙ্গ বুঝিয়ে দেয় বলে ক্রিয়াটি বাদ দেওয়া হয়েছে। অর্থাৎ তাবারী উহ্য ধরেন একটি বিশেষ্য, আর কুরতুবীর বর্ণনা উহ্য ধরে একটি ক্রিয়া।"
          },
          {
            "en": "The two do not cancel each other. Both see the verse leaning on the sentence before it, and both say the hearer can fill in what is unspoken without help. At-Tabari's version keeps the eye on the harvest, the thing that is actually eaten; the second keeps it on the act of bringing out, the same act that 78:15 named for grain and plants. Either way, the two Arabic words carry more than they say aloud, and the listener is trusted to hear the rest.",
            "bn": "দুটি ব্যাখ্যা একটা আরেকটাকে বাতিল করে না। দুজনেই দেখেন আয়াতটি আগের বাক্যের উপর ভর দিয়ে আছে, আর দুজনেই বলেন, না-বলা অংশটা শ্রোতা নিজেই বুঝে নিতে পারে। তাবারীর ব্যাখ্যা চোখ রাখে ফসলের উপর, যা আসলে খাওয়া হয়। দ্বিতীয়টি চোখ রাখে বের করে আনার কাজটির উপর, ৭৮:১৫ শস্য ও উদ্ভিদের বেলায় যে কাজের কথা বলেছে। যেভাবেই পড়ি, দুটি আরবি শব্দ যতটা মুখে বলে, বহন করে তার চেয়ে বেশি। বাকিটা শোনার ভার শ্রোতার উপর ছেড়ে দেওয়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Branches That Close Together",
          "bn": "ডালে ডালে মিশে যাওয়া"
        },
        "p": [
          {
            "en": "Then the word that gives the verse its colour: alfafa. At-Tabari glosses it as multaffa mujtami'a, entwined and gathered together, and adds that the people of interpretation said the same. He then lists them by name and chain. Ibn 'Abbas, through 'Ali ibn Abi Talha, said gathered. Ibn 'Abbas again, through a second chain, said gardens entwined with each other. Mujahid said entwined, Qatada by two routes said they entwined with each other, and Sufyan said entwined.",
            "bn": "এবার সেই শব্দ, যা আয়াতটিকে তার রং দেয়: আলফাফা। তাবারী এর অর্থ করেন মুলতাফ্ফা মুজতামিআ, অর্থাৎ জড়াজড়ি করা ও একত্রে জমাট। তিনি যোগ করেন, তাফসীরকারেরাও এমনই বলেছেন, তারপর সনদসহ তাঁদের নাম গুনিয়ে দেন। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) বলেছেন: একত্রে জমাট। আরেকটি সূত্রে ইবন আব্বাস (রাঃ)-এর কথা: এমন উদ্যান, যা একটা আরেকটার সঙ্গে জড়িয়ে গেছে। মুজাহিদ বলেছেন: জড়াজড়ি করা। কাতাদা থেকে দুটি সূত্রে এসেছে: একটা আরেকটার সঙ্গে জড়িয়ে গেছে। সুফিয়ান বলেছেন: জড়াজড়ি করা।"
          },
          {
            "en": "The last voice at-Tabari brings adds height to the picture. Ibn Zayd said they are the entwined gardens, some above others. Ibn Kathir keeps to the shortest gloss, gathered, and gives it from Ibn 'Abbas and others. Al-Baghawi says entwined with trees. Across these reports there is no real disagreement about what the word means. The gardens are dense, their trees close, their growth woven together; the reports differ only in which part of that picture each one names.",
            "bn": "তাবারীর আনা শেষ বর্ণনাটি ছবিতে উচ্চতা যোগ করে। ইবন যায়দ বলেছেন: এগুলো জড়াজড়ি করা উদ্যান, কিছু আরেক কিছুর উপরে। ইবন কাসীর সবচেয়ে ছোট অর্থটিই রাখেন, একত্রে জমাট, আর তা আনেন ইবন আব্বাস (রাঃ) ও অন্যদের থেকে। বাগাভী বলেন: গাছে গাছে জড়ানো। এসব বর্ণনায় শব্দের অর্থ নিয়ে আসল কোনো মতভেদ নেই। উদ্যানগুলো ঘন, গাছগুলো কাছাকাছি, বৃদ্ধি একটার সঙ্গে আরেকটা বোনা। বর্ণনাগুলোর পার্থক্য শুধু এটুকু: ছবির কোন অংশটা কে তুলে ধরেছেন।"
          },
          {
            "en": "Why do the trees entwine? The Muyassar and al-Qurtubi give the same reason in almost the same words: the gardens are entwined with each other because their branches spread out. Al-Qurtubi then explains what that entwining amounts to. The trees in such orchards stand close to each other, and the branches of every tree crowd near one another from their vigour. It is a picture of strength and abundance, not of neglect: growth so full that it closes the gaps between trees.",
            "bn": "গাছগুলো জড়ায় কেন? মুয়াসসার আর কুরতুবী প্রায় একই ভাষায় একই কারণ দেন: ডালপালা ছড়িয়ে পড়ে বলেই উদ্যানগুলো একটা আরেকটার সঙ্গে জড়িয়ে যায়। কুরতুবী তারপর বুঝিয়ে বলেন এই জড়াজড়ির মানে কী। এমন বাগানে গাছগুলো দাঁড়িয়ে থাকে কাছাকাছি, আর প্রতিটি গাছের ডালপালা নিজের তেজে ঘন হয়ে আসে। এ অযত্নের ছবি নয়, শক্তি আর প্রাচুর্যের ছবি: বৃদ্ধি এত ভরপুর যে গাছে গাছে ফাঁক বুজে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Plural Hunting for Its Singular",
          "bn": "বহুবচন খোঁজে তার একবচন"
        },
        "p": [
          {
            "en": "If the meaning is settled, the form is not. Alfaf is a plural, and the scholars of Arabic, at-Tabari says, differed over what its singular is. Some grammarians of Basra said the singular is a short form, laff. Some grammarians of Kufa said it is that short form or lafif. One of those Kufans added a second possibility: alfaf may be the plural of a word that is itself a plural. A thick garden is janna laffa', many such gardens are jannat luff, and luff is then pluralised again as alfaf.",
            "bn": "অর্থ মীমাংসিত হলেও শব্দের গঠন নিয়ে কথা থেকে যায়। আলফাফ বহুবচন, আর তাবারী বলেন, আরবি ভাষাবিদেরা এর একবচন কী, তা নিয়ে মতভেদ করেছেন। বসরার কিছু ব্যাকরণবিদ বলেছেন, এর একবচন ছোট একটি রূপ: লাফ্ফ। কূফার কিছু ব্যাকরণবিদ বলেছেন: সেই ছোট রূপটি অথবা লাফীফ। সেই কূফীদের একজন দ্বিতীয় আরেকটি সম্ভাবনাও যোগ করেন: আলফাফ হতে পারে এমন শব্দের বহুবচন, যা নিজেই বহুবচন। ঘন একটি বাগান হলো জান্নাতুন লাফ্ফা, এমন অনেক বাগান জান্নাতুন লুফ্ফ, তারপর লুফ্ফ-কে আবার বহুবচন করে বলা হয় আলফাফ।"
          },
          {
            "en": "Another of them, at-Tabari continues, said they had never heard a feminine singular of it used for a tree, so the singular must be laffa', its plural luff, and the plural of luff alfaf: a plural of a plural. Al-Baghawi gives the same two lines in brief. He names the short form and lafif as the singular, and then, under it is said, the plural of a plural through janna laffa' and luff. Neither line strains the meaning; they disagree only about how the word was built.",
            "bn": "তাবারী আরও জানান, তাঁদের আরেকজন বলেছেন, গাছের বেলায় এ শব্দের স্ত্রীবাচক একবচন তাঁরা কখনো শোনেননি। কাজেই একবচন হলো লাফ্ফা, তার বহুবচন লুফ্ফ, আর লুফ্ফের বহুবচন আলফাফ: বহুবচনের বহুবচন। বাগাভী সংক্ষেপে এই দুটি মতই আনেন। একবচন হিসেবে তিনি সেই ছোট রূপ ও লাফীফের নাম বলেন, তারপর 'বলা হয়' বলে জান্নাতুন লাফ্ফা ও লুফ্ফের পথ ধরে বহুবচনের বহুবচনের কথা আনেন। কোনো মতই অর্থে টান দেয় না। মতভেদ শুধু এ নিয়ে যে শব্দটি কীভাবে গড়া।"
          },
          {
            "en": "Al-Qurtubi widens the field. His own first statement is that the word has no singular at all, like the plurals awza' and akhyaf. Then, under it is said, he gives al-Kisa'i's two singulars, lif with a kasra and luff with a damma, with a line of verse that applies the word to a garden; and from al-Kisa'i and Abu 'Ubayda, lafif, on the pattern of sharif and ashraf. He also has al-Kisa'i relate the plural-of-a-plural view.",
            "bn": "কুরতুবী আলোচনার পরিসর আরও বাড়ান। তাঁর নিজের প্রথম কথা: শব্দটির কোনো একবচনই নেই, যেমন আওযা আর আখইয়াফ বহুবচন দুটির একবচন নেই। তারপর 'বলা হয়' বলে তিনি আনেন কিসাঈর দুটি একবচন: যেরসহ লিফ্ফ আর পেশসহ লুফ্ফ, সঙ্গে এক লাইন কবিতা, যেখানে শব্দটি বাগানের বেলায় এসেছে। কিসাঈ ও আবু উবায়দা থেকে তিনি আনেন লাফীফ, শারীফ থেকে আশরাফের ধাঁচে। বহুবচনের বহুবচনের মতটিও তিনি কিসাঈর সূত্রে উল্লেখ করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Dense Trees, or Merely Thick?",
          "bn": "জড়ানো, নাকি শুধু মোটা?"
        },
        "p": [
          {
            "en": "At-Tabari does not leave the question open. The correct view, he says, is that alfaf is the plural of the short form or of lafif. His reason comes from meaning, not from grammar alone. The people of interpretation agree that the word means entwined. But laffa', the form on which the plural-of-a-plural view rests, means thick or stout, and entwining has nothing to do with thickness. So a derivation through laffa' would pull the word away from what every early gloss says it means.",
            "bn": "তাবারী প্রশ্নটি খোলা রাখেন না। তাঁর মতে সঠিক কথা হলো, আলফাফ সেই ছোট রূপের বা লাফীফের বহুবচন। তাঁর যুক্তি শুধু ব্যাকরণের নয়, অর্থের। তাফসীরকারেরা একমত যে শব্দটির অর্থ জড়াজড়ি করা। অথচ লাফ্ফা, যার উপর বহুবচনের বহুবচনের মতটি দাঁড়িয়ে, তার অর্থ মোটা বা পুরু। আর জড়াজড়ি হওয়ার সঙ্গে মোটা হওয়ার কোনো সম্পর্ক নেই। কাজেই লাফ্ফা থেকে শব্দটিকে বের করলে তা সরে যায় সেই অর্থ থেকে, যা প্রথম যুগের সব ব্যাখ্যা দিয়েছে।"
          },
          {
            "en": "He then leaves a door half open. The derivation could stand, he adds, only if it is taken to mean thickness of entwining, and in that case it becomes a valid reading. Al-Qurtubi's pages show why the question arises: a tree is called laffa' and trees luff, and the same word describes a woman thick in the shank and full in body, that is, dense. Az-Zamakhshari, quoted by al-Qurtubi, offers yet another derivation: had it been called a plural of multaffa, with the added letters dropped, that would have been sound.",
            "bn": "তারপর তিনি দরজাটা আধখোলা রাখেন। তিনি বলেন, লাফ্ফা থেকে আসা মতটি টিকতে পারে কেবল তখন, যদি এর মানে ধরা হয় জড়াজড়ির ঘনত্ব। তখন সেটাও একটি গ্রহণযোগ্য দিক। প্রশ্নটা কেন ওঠে, কুরতুবীর আলোচনায় তা বোঝা যায়। গাছকে বলা হয় লাফ্ফা, অনেক গাছকে লুফ্ফ। আর একই শব্দে বোঝানো হয় এমন নারীকে, যার পায়ের গোছা মোটা আর দেহ ভরাট, অর্থাৎ ঘন ও জমাট। কুরতুবী যামাখশারীর আরেকটি মতও উদ্ধৃত করেন: শব্দটিকে মুলতাফ্ফার বহুবচন ধরে বাড়তি অক্ষরগুলো বাদ পড়েছে বললে সেটাও যুক্তিসঙ্গত হতো।"
          }
        ]
      },
      {
        "h": {
          "en": "Many Fruits in One Patch",
          "bn": "এক টুকরো জমিতে নানা ফল"
        },
        "p": [
          {
            "en": "Ibn Kathir draws a different lesson from the same density. The gardens, he says, are orchards of varied fruits, of different colours, and of tastes and scents that differ from each other, even though all of this is gathered together in a single patch of earth. That, in his reading, is why Allah said alfafa: the word holds the variety and the closeness at once. The picture invites a further thought of our own: what might have been scattered across distant lands grows here side by side, from one soil.",
            "bn": "একই ঘনত্ব থেকে ইবন কাসীর ভিন্ন একটি শিক্ষা টানেন। তাঁর কথায়, এসব উদ্যানে আছে নানা রকম ফল, ভিন্ন ভিন্ন রং, আর একটার থেকে আরেকটা আলাদা স্বাদ ও ঘ্রাণ। অথচ সবকিছু জমা হয়ে আছে জমিনের একটিমাত্র টুকরোয়। তাঁর পাঠে এ কারণেই আল্লাহ বলেছেন আলফাফা: শব্দটির মধ্যে বৈচিত্র্য আর ঘনিষ্ঠতা দুটোই একসঙ্গে ধরা। ছবিটা আমাদের আরেকটি ভাবনার দিকেও নিয়ে যায়: যা দূর দূর দেশে ছড়িয়ে থাকতে পারত, তা এখানে পাশাপাশি জন্মায়, একই মাটি থেকে।"
          },
          {
            "en": "He sets beside it 13:4, which describes neighbouring plots of land and gardens of vines, crops and palms, watered with one water, while Allah makes some of them better than others in what they yield. As-Sa'di's gloss points the same way from another side: entwined orchards with every kind of delicious fruit in them. Taken together, these readings let the word speak of plenty in two directions, density of growth and variety of harvest, both coming out of the one rain of 78:14.",
            "bn": "এর পাশে তিনি রাখেন ১৩:৪, যেখানে আছে পাশাপাশি জমির টুকরো, আর আঙুর, শস্য ও খেজুরের বাগান। সবাইকে একই পানি দেওয়া হয়, অথচ ফলনে আল্লাহ একটাকে আরেকটার চেয়ে ভালো করেন। সা'দীর ব্যাখ্যা অন্য দিক থেকে একই দিকে ইশারা করে: জড়াজড়ি করা বাগান, যাতে আছে সব রকমের সুস্বাদু ফল। দুটি ব্যাখ্যা মিলিয়ে পড়লে শব্দটি প্রাচুর্যের কথা বলে দুই দিক থেকে: বৃদ্ধির ঘনত্বে আর ফলনের বৈচিত্র্যে। আর দুটোই আসে ৭৮:১৪-এর সেই একই বৃষ্টি থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "From Favour to Hard Question",
          "bn": "নিয়ামত থেকে কঠিন প্রশ্নে"
        },
        "p": [
          {
            "en": "As-Sa'di does not let the list end as a description. Having glossed the gardens, he turns to the reader with a question. The One who has blessed you with these immense favours, whose worth cannot be measured and whose number cannot be counted: how do you deny what He has told you of the raising and the resurrection? Or how do you use His favours as help in disobeying Him, and deny them? In his reading the whole list serves as an argument, and this verse brings it to its point.",
            "bn": "সা'দী তালিকাটিকে শুধু বর্ণনা হিসেবে শেষ হতে দেন না। উদ্যানের অর্থ বলার পর তিনি পাঠকের দিকে ফিরে প্রশ্ন রাখেন। যিনি তোমাদের এমন বিশাল সব নিয়ামত দিয়েছেন, যার মূল্য মাপা যায় না, যার সংখ্যা গোনা যায় না, তিনি পুনরুত্থান আর কবর থেকে ওঠার যে খবর দিয়েছেন, তোমরা তা অস্বীকার করো কীভাবে? কিংবা তাঁরই নিয়ামতকে তাঁর নাফরমানির কাজে লাগাও কীভাবে, আর নিয়ামতগুলোকে অস্বীকার করো? তাঁর পাঠে পুরো তালিকাটাই একটি যুক্তি, আর এ আয়াতে এসে যুক্তিটা তার আসল কথায় পৌঁছায়।"
          },
          {
            "en": "His two questions point in different directions. The first is aimed at the denier of the Resurrection, and it is the question the surah itself is about to answer, since 78:17 opens with the Day of Decision as an appointed time. The second, as we read it, can reach anyone, believer included, who eats the fruit and then spends its strength on what Allah has forbidden. A garden can be received with thanks or used as fuel for ingratitude, and the question leaves each reader to say which.",
            "bn": "তাঁর দুটি প্রশ্ন দুই দিকে তাক করা। প্রথমটি পুনরুত্থান অস্বীকারকারীর দিকে, আর সূরাটি নিজেই সে প্রশ্নের জবাব দিতে যাচ্ছে, কারণ ৭৮:১৭ শুরু হয় মীমাংসার দিনকে নির্ধারিত সময় বলে ঘোষণা দিয়ে। দ্বিতীয়টি, আমাদের পাঠে, যে কারও কাছে পৌঁছাতে পারে, মুমিনও এর বাইরে নয়, যে ফল খায় আর তার শক্তি খরচ করে আল্লাহর নিষেধ করা কাজে। বাগানকে শোকরের সঙ্গে গ্রহণ করা যায়, আবার নাশোকরির জ্বালানিও বানানো যায়। প্রশ্নটি প্রত্যেক পাঠকের কাছে জানতে চায়: আপনি কোনটা করছেন?"
          },
          {
            "en": "None of the commentators consulted here attaches a hadith to this verse, and none records an occasion of revelation for it. That is no gap to be filled. The verse belongs to a passage that argues from what anyone can see, and its evidence is the orchard itself. The surah will mention gardens again, at 78:32, where walled gardens are among the reward of the God-fearing; the gardens of this world come first, as things people already know.",
            "bn": "এখানে যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করে না, কোনোটিই নাযিলের কোনো প্রেক্ষাপটও উল্লেখ করে না। এটা পূরণ করার মতো কোনো ফাঁক নয়। আয়াতটি এমন এক অংশের, যার যুক্তি দাঁড়িয়ে আছে সবার চোখে দেখা জিনিসের উপর, আর তার প্রমাণ বাগানটি নিজেই। সূরাটি ৭৮:৩২-এ আবার বাগানের কথা বলবে, যেখানে মুত্তাকীদের পুরস্কারের মধ্যে আছে প্রাচীরঘেরা উদ্যান। দুনিয়ার বাগান আসে আগে, মানুষের চেনা জিনিস হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sitting Under Entwined Branches",
          "bn": "জড়ানো ডালের ছায়ায় বসে"
        },
        "p": [
          {
            "en": "Read slowly, the verse asks the reader to look at an ordinary orchard as the commentators did. The trees stand close, their branches spread and meet, and the fruit hangs in different colours, tastes and scents, fed by the same water. Nothing in that scene is unusual, which is the point. The argument of the surah rests on what is in front of everyone, and its question is whether the one who looks will see the Giver behind the gift.",
            "bn": "ধীরে পড়লে আয়াতটি পাঠককে বলে, সাধারণ একটি বাগানকে দেখুন তাফসীরকারদের চোখে। গাছগুলো কাছাকাছি দাঁড়িয়ে, ডালপালা ছড়িয়ে মিলে গেছে, আর ভিন্ন ভিন্ন রং, স্বাদ ও ঘ্রাণের ফল ঝুলছে, সবই একই পানিতে পুষ্ট। দৃশ্যটিতে অস্বাভাবিক কিছু নেই, আর আসল কথা সেটাই। সূরার যুক্তি দাঁড়িয়ে আছে সবার চোখের সামনে থাকা জিনিসের উপর। তার প্রশ্ন হলো, যে দেখছে সে কি নিয়ামতের পেছনে নিয়ামতদাতাকে দেখতে পায়?"
          },
          {
            "en": "There are practical ways to hold this. Eat fruit with the name of Allah and thank Him after it. Look at a crowded tree or a neighbour's garden and remember that it came out of dry ground by His leave, as people will come out of the ground on the Day of 78:17. Plant something, or tend what is already planted, so that the favour passes on. And ask as-Sa'di's second question honestly: is any blessing in my hands being spent against the One who gave it?",
            "bn": "কথাটা জীবনে ধরে রাখার কিছু বাস্তব উপায় আছে। আল্লাহর নাম নিয়ে ফল খান, খাওয়ার পর তাঁর শোকর আদায় করুন। ঘন কোনো গাছ বা প্রতিবেশীর বাগান দেখলে মনে করুন, তাঁর হুকুমে তা শুকনো মাটি থেকে বেরিয়ে এসেছে, যেমন ৭৮:১৭-এর সেই দিনে মানুষ মাটি থেকে বেরিয়ে আসবে। কিছু একটা লাগান, বা যা লাগানো আছে তার যত্ন নিন, যাতে নিয়ামত অন্যের কাছেও পৌঁছায়। আর সা'দীর দ্বিতীয় প্রশ্নটি নিজেকে সততার সঙ্গে করুন: আমার হাতের কোনো নিয়ামত কি তাঁর বিরুদ্ধেই খরচ হচ্ছে, যিনি তা দিয়েছেন?"
          }
        ]
      }
    ]
  },
  "78:18": {
    "sections": [
      {
        "h": {
          "en": "How the Appointment Arrives",
          "bn": "নির্ধারিত সময় যেভাবে আসে"
        },
        "p": [
          {
            "en": "Yawma yunfakhu fi al-suri fa-ta'tuna afwaja: the Day the Horn is blown and you come in crowds. Six Arabic words, and the first of them looks back. The verse before, 78:17, said that the Day of Decision is an appointed time. At-Tabari says the new 'day' renders that Day of Decision in other words, so the sense runs: the Day of Decision was a term for what We promised these people, the day the Horn is blown. Al-Qurtubi makes the same link in grammar, reading the second yawm as a substitute for the first.",
            "bn": "ইয়াওমা ইউনফাখু ফিস সূরি ফাতা'তূনা আফওয়াজা: যেদিন শিঙ্গায় ফুঁক দেওয়া হবে, আর তোমরা দলে দলে আসবে। আরবিতে মাত্র ছয়টি শব্দ, আর প্রথম শব্দটিই পেছনের দিকে ইঙ্গিত করে। আগের আয়াত ৭৮:১৭ বলেছে, মীমাংসার দিন এক নির্ধারিত সময়। তাবারী বলেন, এখানকার 'দিন' সেই মীমাংসার দিনেরই ব্যাখ্যা। অর্থাৎ কথাটা দাঁড়ায় এমন: এই লোকদের যা ওয়াদা করা হয়েছে, মীমাংসার দিন তার মেয়াদ, আর সেটা সেই দিন, যেদিন শিঙ্গায় ফুঁক দেওয়া হবে। কুরতুবী একই সম্পর্ক দেখান ব্যাকরণ দিয়ে। তাঁর মতে দ্বিতীয় 'ইয়াওম' প্রথমটির স্থলাভিষিক্ত।"
          },
          {
            "en": "So the verse opens no new subject; it shows the appointment falling due. The verb is passive, yunfakhu, is blown, and the verse does not say who blows. The Muyassar supplies the agent in its paraphrase: the angel blows into the horn to announce the raising of the dead, and you come as nations, each nation with its leader. Al-Qurtubi likewise reads the blowing as being for the resurrection, and the coming as a coming to the place where all are presented.",
            "bn": "তাই আয়াতটি নতুন প্রসঙ্গ শুরু করছে না। নির্ধারিত সময়টা যখন এসে পড়বে, তখনকার ছবিই দেখাচ্ছে। ক্রিয়াটি কর্মবাচ্যে, ইউনফাখু, ফুঁক দেওয়া হবে। কে ফুঁক দেবেন, আয়াত তা বলে না। মুয়াসসার তার সরল ব্যাখ্যায় সেই ফাঁকটা পূরণ করে: ফেরেশতা শিঙ্গায় ফুঁক দেবেন পুনরুত্থানের ঘোষণা হিসেবে, আর তোমরা আসবে জাতি হয়ে, প্রত্যেক জাতি তার নেতার সঙ্গে। কুরতুবীও ফুঁককে পুনরুত্থানের জন্য বলে পড়েন। আর আসাটা তাঁর মতে সেই জায়গার দিকে, যেখানে সবাইকে হাজির করা হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Instrument, or Creation?",
          "bn": "যন্ত্র, নাকি সৃষ্টি নিজেই"
        },
        "p": [
          {
            "en": "What is the sur? At-Tabari says he has already explained the word, and the disagreement over it, earlier in his tafsir, so he will not repeat it here. He then states his own position in a few words: it is a horn that is blown into, in our view. He supports it with a report through his own chain from Abdullah ibn Amr (RA), from the Prophet ﷺ: the sur is a horn. Directly after it he records a different gloss from Qatada: al-sur is al-khalq, the creation.",
            "bn": "সূর কী? তাবারী বলেন, শব্দটির অর্থ আর এ নিয়ে মতভেদ তিনি তাফসীরের আগের অংশে বুঝিয়ে দিয়েছেন, তাই এখানে আর পুনরাবৃত্তি করবেন না। তারপর অল্প কথায় নিজের মত জানান: আমাদের মতে এটি শিং, যাতে ফুঁক দেওয়া হয়। এর সমর্থনে নিজের সনদে আবদুল্লাহ ইবন আমর (রাঃ)-এর সূত্রে নবী ﷺ থেকে একটি বর্ণনা আনেন: সূর হলো শিং। ঠিক তার পরেই কাতাদার ভিন্ন এক ব্যাখ্যা লিখে রাখেন: সূর মানে আল-খালক, অর্থাৎ সৃষ্টি।"
          },
          {
            "en": "The two readings stand side by side in at-Tabari's own text. On his reading the verse names an instrument; on Qatada's the word points to the creation itself, and Qatada's line, as at-Tabari gives it, says no more than that. At-Tabari does not argue against Qatada here; he gives his own view first and Qatada's after it. Of the other commentators consulted, only the Muyassar glosses the word, and it names the horn outright.",
            "bn": "দুটি ব্যাখ্যাই তাবারীর নিজের লেখায় পাশাপাশি রয়েছে। তাঁর ব্যাখ্যায় আয়াতটি একটি যন্ত্রের কথা বলছে। কাতাদার ব্যাখ্যায় শব্দটি ইঙ্গিত করে সৃষ্টির দিকেই। তাবারী কাতাদার যে কথাটুকু এনেছেন, তাতে এর বেশি কিছু নেই। তাবারী এখানে কাতাদার বিরুদ্ধে যুক্তি দেননি। আগে নিজের মত রেখেছেন, পরে কাতাদারটা। এ আয়াতের জন্য দেখা অন্য তাফসীরগুলোর মধ্যে শুধু মুয়াসসার শব্দটির ব্যাখ্যা দেয়, আর সোজাসুজি শিংয়ের কথাই বলে।"
          },
          {
            "en": "The narration at-Tabari cites survives, through the same line from Sulayman at-Taymi, in Jami' at-Tirmidhi, number 2430. Abdullah ibn Amr ibn al-As (RA) said: A Bedouin came to the Prophet ﷺ and said: What is the Sur? He said: A horn that will be blown into. In the Arabic text at-Tirmidhi grades it hasan and says it is known only through Sulayman at-Taymi's narration; the published English reads hasan sahih, and this article keeps the lower grade. The article on 20:102 discusses the same report.",
            "bn": "তাবারী যে বর্ণনাটি এনেছেন, সুলাইমান আত-তাইমির একই সূত্রে তা জামি' তিরমিযীতে আছে, নম্বর ২৪৩০। আবদুল্লাহ ইবন আমর ইবনুল আস (রাঃ) বলেন: এক বেদুইন নবী ﷺ-এর কাছে এসে জিজ্ঞেস করল, সূর কী? তিনি বললেন: একটি শিং, যাতে ফুঁক দেওয়া হবে। আরবি পাঠে তিরমিযী একে হাসান বলেছেন, আর জানিয়েছেন যে সুলাইমান আত-তাইমির বর্ণনা ছাড়া এটি তাঁর জানা নেই। প্রকাশিত ইংরেজি অনুবাদে লেখা হাসান সহীহ। এ লেখা নিচের মানটাই রাখছে। ২০:১০২ আয়াতের আলোচনায় এ বর্ণনা নিয়ে আরও কথা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "And So You Come",
          "bn": "তারপর আপনারা আসবেন"
        },
        "p": [
          {
            "en": "Fa-ta'tuna: and so you come. The fa ties the coming to the blowing: the Horn sounds, and the arrival follows. The verb speaks to the listeners directly: the same 'you' addressed through the surah's list of favours is now told where it is heading. Al-Baghawi's whole comment fills in the picture: crowds upon crowds, from every place, for the reckoning.",
            "bn": "ফাতা'তূনা: তারপর তোমরা আসবে। 'ফা' অক্ষরটি আসাকে ফুঁকের সঙ্গে জুড়ে দেয়। শিঙ্গা বাজবে, তার পরেই আগমন। ক্রিয়াটি সরাসরি শ্রোতাদের সম্বোধন করে। নিয়ামতের তালিকা জুড়ে সূরা যে 'তোমাদের' সঙ্গে কথা বলে আসছে, এবার তাদেরই জানানো হচ্ছে, তারা কোথায় চলেছে। বাগাভীর পুরো মন্তব্য এক লাইনের, আর তাতেই ছবিটা পূর্ণ হয়: দলের পর দল, সব জায়গা থেকে, হিসাবের জন্য।"
          },
          {
            "en": "Ma'arif al-Qur'an notes that other verses indicate the trumpet will be blown twice. At the first blowing the whole world comes to an end. At the second, the people of the whole world, earlier generations and later ones alike, are raised and come in multitudes and droves. Ibn Kathir, on the verse before, adds that the appointed time can be neither lengthened nor shortened, and that none knows it but Allah, citing 11:104: And We delay it only for a term fixed.",
            "bn": "মাআরিফুল কুরআন জানায়, অন্যান্য আয়াত থেকে বোঝা যায় শিঙ্গায় দুবার ফুঁক দেওয়া হবে। প্রথম ফুঁকে গোটা দুনিয়া শেষ হয়ে যাবে। দ্বিতীয় ফুঁকে সারা দুনিয়ার মানুষ, আগের প্রজন্ম আর পরের প্রজন্ম সবাই, জীবিত হয়ে উঠবে এবং দলে দলে ঝাঁকে ঝাঁকে আসবে। ইবন কাসীর আগের আয়াতের আলোচনায় যোগ করেন, নির্ধারিত সময়টা একটুও বাড়ানো বা কমানো যাবে না, আর আল্লাহ ছাড়া কেউ তা জানে না। প্রমাণ হিসেবে তিনি আনেন ১১:১০৪: আমি তা পিছিয়ে রাখি শুধু এক নির্দিষ্ট মেয়াদ পর্যন্ত।"
          },
          {
            "en": "As-Sa'di gives no gloss on the words at all. What he adds is weight. On that day, he writes, there will be convulsions and upheavals that would turn a newborn's hair grey and set hearts trembling. The verse states the event in six calm words, with no image of terror; his single line tells the reader how heavily they are meant to land.",
            "bn": "সা'দী শব্দগুলোর কোনো ব্যাখ্যাই দেন না। তিনি যোগ করেন ভার। তিনি লেখেন, সেদিন এমন কম্পন আর অস্থিরতা ঘটবে, যাতে নবজাতকের চুলও পেকে যায় আর অন্তর কেঁপে ওঠে। আয়াতটি ঘটনাটা বলেছে শান্ত ছয়টি শব্দে, ভয়ের কোনো ছবি না এঁকেই। সা'দীর এই লাইনটুকু পাঠককে বুঝিয়ে দেয়, শব্দগুলো কতটা ভারী হয়ে মনে বসার কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Throng After Throng",
          "bn": "ভিড়ের পর ভিড়"
        },
        "p": [
          {
            "en": "Afwaja is the plural of fawj, as al-Qurtubi notes, and the commentators consulted for this verse gloss it in two ways. The first is a plain crowd. Mujahid, in at-Tabari's chain through Ibn Abi Najih, said: zumaran zumaran, throng upon throng. Ibn Kathir opens his comment on the verse with Mujahid's word. At-Tabari's own paraphrase doubles the picture: they come throng after throng, company after company. He adds that the people of interpretation said the same as he did.",
            "bn": "আফওয়াজ শব্দটি ফাওজের বহুবচন, কুরতুবী তা উল্লেখ করেছেন। এ আয়াতের জন্য দেখা তাফসীরগুলো শব্দটির দুই রকম ব্যাখ্যা দেয়। প্রথমটি সাধারণ ভিড়। ইবন আবী নাজীহের মাধ্যমে তাবারীর সনদে মুজাহিদ বলেছেন: যুমারান যুমারা, ভিড়ের পর ভিড়। ইবন কাসীর আয়াতের আলোচনা শুরুই করেন মুজাহিদের এ শব্দ দিয়ে। তাবারীর নিজের ভাষ্যে ছবিটা দুবার আসে: তারা আসবে ভিড়ের পর ভিড়, দলের পর দল। তিনি আরও জানান, তাফসীরবিদেরাও তাঁর মতোই বলেছেন।"
          },
          {
            "en": "Al-Baghawi keeps the same doubled word and adds the two things any crowd has: a starting point and a destination. They come from every place, and they come for the reckoning. Al-Qurtubi lists this reading too, though second and under the formula it is said: throngs and companies. Zumar is also the word the Qur'an uses in 39:73, for those who feared their Lord as they are driven to the Garden. Mujahid's gloss lends this verse the same picture of people arriving in bands.",
            "bn": "বাগাভী একই শব্দ দুবার রাখেন, আর যোগ করেন যেকোনো ভিড়ের দুটি জিনিস: কোথা থেকে আসছে, আর কোথায় যাচ্ছে। তারা আসবে সব জায়গা থেকে, আসবে হিসাবের জন্য। কুরতুবীও এ ব্যাখ্যা উল্লেখ করেন, তবে দ্বিতীয় স্থানে, 'বলা হয়েছে' কথাটি দিয়ে: ভিড় আর দল। যুমার শব্দটি কুরআন ৩৯:৭৩ আয়াতেও ব্যবহার করেছে, যেখানে রবকে ভয় করে চলা লোকদের দলে দলে জান্নাতের দিকে নিয়ে যাওয়া হয়। মুজাহিদের ব্যাখ্যা এ আয়াতেও দলবদ্ধ মানুষের আগমনের সেই ছবিটাই এনে দেয়।"
          },
          {
            "en": "The second gloss is nations. Al-Qurtubi puts it first: afwaja means umam, nations, each nation with its imam, and the Muyassar paraphrases the verse in the same terms. A crowd and a nation are not quite the same picture. A crowd is many people moving together; a nation is a people held together by something they share. What holds each one together is where at-Tabari goes next.",
            "bn": "দ্বিতীয় ব্যাখ্যা হলো জাতি। কুরতুবী এটাকেই আগে রাখেন: আফওয়াজ মানে উমাম, জাতিসমূহ, প্রত্যেক জাতি তার ইমামের সঙ্গে। মুয়াসসারও আয়াতের ভাষ্য দেয় একই কথায়। ভিড় আর জাতি ঠিক এক ছবি নয়। ভিড় মানে একসঙ্গে চলা অনেক মানুষ। জাতি মানে এমন মানুষ, যাদের কোনো অভিন্ন বন্ধন একসূত্রে বেঁধে রেখেছে। সেই বন্ধনটা কী, তাবারী পরের কথায় সেদিকেই যান।"
          }
        ]
      },
      {
        "h": {
          "en": "Each Nation With Its Messenger",
          "bn": "প্রত্যেক জাতি তার রাসূলের সঙ্গে"
        },
        "p": [
          {
            "en": "At-Tabari explains why the verse says afwaja at all. It is said, he writes, because every nation to which Allah sent a messenger will come with the messenger sent to it, as Allah said in 17:71: the Day We call every people by their imam. Ibn Kathir quotes this from Ibn Jarir, at-Tabari's own name, and lets it stand. So at-Tabari holds both glosses at once: the crowds are real crowds, and what forms each crowd is the messenger its people were given.",
            "bn": "আয়াতে আফওয়াজ শব্দটি কেন এল, তাবারী তা ব্যাখ্যা করেন। তিনি লেখেন, এটা বলা হয়েছে কারণ আল্লাহ যে জাতির কাছে রাসূল পাঠিয়েছেন, সে জাতি আসবে তার কাছে পাঠানো সেই রাসূলের সঙ্গে। যেমন আল্লাহ ১৭:৭১ আয়াতে বলেছেন: যেদিন আমি প্রত্যেক দলকে তাদের ইমামসহ ডাকব। ইবন কাসীর এ ব্যাখ্যা ইবন জারীর থেকে উদ্ধৃত করেন, আর ইবন জারীর তাবারীরই নাম। তিনি এর সঙ্গে দ্বিমত করেন না। তাহলে তাবারী দুটি ব্যাখ্যাই একসঙ্গে ধরে রাখেন। ভিড়গুলো সত্যিকারের ভিড়, আর প্রতিটি ভিড় গড়ে ওঠে সেই রাসূলকে ঘিরে, যাঁকে সে জাতির কাছে পাঠানো হয়েছিল।"
          },
          {
            "en": "This ties the verse back to the surah's opening. The surah began with people questioning each other about the great news over which they differ, the subject of 78:3. On at-Tabari's reading, that disagreement ends in a sorting: each people arrives with the messenger who brought it the news. The arrival does not invent new groups; it gathers those already formed in the life before. The verse itself says nothing yet about the outcome for any crowd.",
            "bn": "এতে আয়াতটি সূরার শুরুর সঙ্গে জুড়ে যায়। সূরার শুরুতে লোকেরা একে অন্যকে প্রশ্ন করছিল সেই মহাসংবাদ নিয়ে, যা নিয়ে তারা মতভেদ করে। ৭৮:৩ আয়াতের বিষয় সেটাই। তাবারীর ব্যাখ্যায় সেই মতভেদের শেষ হয় বাছাইয়ে। প্রত্যেক জাতি আসে সেই রাসূলের সঙ্গে, যিনি তাদের কাছে সংবাদটা এনেছিলেন। সেদিনের আগমন নতুন দল বানায় না। দুনিয়ার জীবনে যে দল আগেই তৈরি হয়ে গেছে, তাদেরই একত্র করে। কোন ভিড়ের পরিণাম কী, আয়াতটি নিজে এখনো তা বলে না।"
          },
          {
            "en": "Ma'arif al-Qur'an approaches the groups from another angle. It reports that some scholars divide the crowds of the gathering according to their deeds and character, and it concludes that the various narrations about the groups do not conflict and may all be true. It mentions one narration describing three groups and others describing ten kinds, without grading them. This article does not build on those narrations. The grouping by messenger is the one the tafsirs consulted here tie to the verse's own wording.",
            "bn": "মাআরিফুল কুরআন দলগুলোকে দেখে অন্য দিক থেকে। সেখানে বলা হয়েছে, কিছু আলেম হাশরের দলগুলোকে ভাগ করেন আমল আর চরিত্র অনুযায়ী। আর দলের বিষয়ে আসা বিভিন্ন বর্ণনার মধ্যে কোনো বিরোধ নেই, সবগুলোই সত্য হতে পারে। একটি বর্ণনায় তিনটি দলের কথা, আরও কিছু বর্ণনায় দশটি শ্রেণির কথা তারা উল্লেখ করে, তবে মান যাচাই করে দেয় না। এ লেখা ওই বর্ণনাগুলোর উপর কিছু দাঁড় করাচ্ছে না। দেখা তাফসীরগুলো আয়াতের শব্দের সঙ্গে যে ভাগটা জুড়ে দেয়, তা রাসূল অনুযায়ী ভাগ।"
          }
        ]
      },
      {
        "h": {
          "en": "Forty, and a Refusal",
          "bn": "চল্লিশ, আর একটি অস্বীকৃতি"
        },
        "p": [
          {
            "en": "Ibn Kathir notes that al-Bukhari brings one report under this very verse, so here it is attached to 78:18 rather than borrowed from elsewhere. In Sahih al-Bukhari, number 4935, al-A'mash narrates: Abu Huraira said, Allah's Messenger ﷺ said, 'Between the two sounds of the trumpet, there will be forty.' Somebody asked Abu Huraira, 'Forty days?' But he refused to reply. Then he asked, 'Forty months?' He refused to reply. Then he asked, 'Forty years?' Again, he refused to reply.",
            "bn": "ইবন কাসীর জানান, বুখারী ঠিক এ আয়াতের অধীনেই একটি বর্ণনা এনেছেন। তাই এখানে বর্ণনাটি অন্য জায়গা থেকে ধার করা নয়, ৭৮:১৮ আয়াতের সঙ্গেই যুক্ত। সহীহ বুখারী, নম্বর ৪৯৩৫-এ আ'মাশ বর্ণনা করেন: আবু হুরায়রা (রাঃ) বলেন, আল্লাহর রাসূল ﷺ বলেছেন, 'দুই ফুঁকের মাঝে থাকবে চল্লিশ।' একজন আবু হুরায়রাকে জিজ্ঞেস করল, 'চল্লিশ দিন?' তিনি জবাব দিতে অস্বীকার করলেন। তারপর জিজ্ঞেস করল, 'চল্লিশ মাস?' তিনি জবাব দিলেন না। আবার জিজ্ঞেস করল, 'চল্লিশ বছর?' এবারও তিনি জবাব দিতে অস্বীকার করলেন।"
          },
          {
            "en": "The narration continues: Abu Huraira added, 'Then (after this period) Allah will send water from the sky and then the dead bodies will grow like vegetation grows. There is nothing of the human body that does not decay except one bone; that is the little bone at the end of the coccyx of which the human body will be recreated on the Day of Resurrection.' Its place in his Sahih is al-Bukhari's own mark of its soundness, and that is the grading this article reports.",
            "bn": "বর্ণনাটি এভাবে এগোয়: আবু হুরায়রা আরও বলেন, 'তারপর (এই সময়ের পর) আল্লাহ আকাশ থেকে পানি নামাবেন, আর মৃতদেহগুলো এমনভাবে গজিয়ে উঠবে, যেমন উদ্ভিদ গজায়। মানুষের দেহের সবকিছুই পচে যায়, শুধু একটি হাড় ছাড়া। সেটা মেরুদণ্ডের শেষ প্রান্তের ছোট্ট হাড়, যা থেকে কিয়ামতের দিন মানুষের দেহ আবার গড়া হবে।' বুখারী যে বর্ণনাকে নিজের সহীহ গ্রন্থে স্থান দিয়েছেন, সেটাই তাঁর নিজের দেওয়া বিশুদ্ধতার স্বীকৃতি। এ লেখা সেই মানটাই উল্লেখ করছে।"
          },
          {
            "en": "The verse names one blowing and moves straight to the crowds; Ma'arif al-Qur'an, as noted above, takes it as the second. The report shows what surrounds it: forty between the two blasts, rain from the sky, and bodies growing like plants from the one bone that does not decay. Abu Hurayra would not say forty of what; in the Arabic his answer each time is abaytu, I refuse. The article on 36:51 takes up the unit, and this article leaves the number as he left it.",
            "bn": "আয়াতটি একটিমাত্র ফুঁকের কথা বলে সোজা চলে যায় দলে দলে আগমনে। আগেই বলা হয়েছে, মাআরিফুল কুরআন একে দ্বিতীয় ফুঁক বলে ধরে। বর্ণনাটি তার আশপাশের ছবি দেখায়: দুই ফুঁকের মাঝে চল্লিশ, আকাশ থেকে বৃষ্টি, আর না-পচা সেই একটি হাড় থেকে উদ্ভিদের মতো দেহ গজিয়ে ওঠা। চল্লিশ কিসের, আবু হুরায়রা তা বলেননি। আরবিতে প্রতিবার তাঁর জবাব আবাইতু, আমি অস্বীকার করছি। এককের প্রশ্ন নিয়ে আলোচনা আছে ৩৬:৫১ আয়াতের লেখায়। এ লেখা সংখ্যাটা সেভাবেই রাখছে, যেভাবে তিনি রেখে গেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What Holds, What Was Set Aside",
          "bn": "যা টিকে থাকে, যা বাদ গেল"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an rests its two blowings on other verses without naming them here. 39:68 is the plainest, with a first blowing and then a second after which people stand looking on. This article does not retell it, nor 17:71 on calling each people by their imam, nor 39:73 on the bands driven to the Garden; each carries its own discussion. The verse under study keeps its eyes on the arrival and on those who arrive.",
            "bn": "মাআরিফুল কুরআন দুই ফুঁকের কথা বলে অন্যান্য আয়াতের ভিত্তিতে, তবে এখানে সেগুলোর নাম বলে না। সবচেয়ে স্পষ্ট ৩৯:৬৮, যেখানে প্রথম ফুঁক, তারপর দ্বিতীয় ফুঁক, আর তখনই মানুষ দাঁড়িয়ে তাকিয়ে থাকে। এ লেখা সে আয়াতের আলোচনা নতুন করে করছে না। প্রত্যেক দলকে ইমামসহ ডাকার কথা ১৭:৭১ আয়াতে, আর দলে দলে জান্নাতে নিয়ে যাওয়ার কথা ৩৯:৭৩ আয়াতে, সেগুলোর আলোচনাও আলাদা। আলোচ্য আয়াতের নজর শুধু আগমনের দিকে, আর যারা আসবে তাদের দিকে।"
          },
          {
            "en": "Al-Qurtubi also brings, under the words it is narrated, a long report attributed to Mu'adh ibn Jabal (RA), in which the Prophet ﷺ is asked about this verse and describes ten kinds of people from his community gathered in altered forms, each tied to a particular sin. Al-Qurtubi names no collection for it and gives no grading, and it could not be confirmed in a hadith collection for this article. It is therefore left out, and nothing written here rests on it.",
            "bn": "কুরতুবী 'বর্ণিত আছে' কথাটি দিয়ে মুআয ইবন জাবাল (রাঃ)-এর নামে একটি দীর্ঘ বর্ণনাও আনেন। তাতে নবী ﷺ-কে এ আয়াত সম্পর্কে জিজ্ঞেস করা হয়, আর তিনি তাঁর উম্মতের দশটি শ্রেণির মানুষের কথা বলেন, যাদের চেহারা বদলে দিয়ে হাশরে আনা হবে, প্রত্যেক শ্রেণি নির্দিষ্ট এক গুনাহর সঙ্গে যুক্ত। কুরতুবী এর কোনো হাদিসগ্রন্থের নাম বলেননি, মানও জানাননি। এ লেখার জন্য হাদিসগ্রন্থে এটি যাচাই করাও যায়নি। তাই বর্ণনাটি বাদ রাখা হলো, আর এখানে লেখা কিছুই এর উপর দাঁড়িয়ে নেই।"
          },
          {
            "en": "Set aside what could not be confirmed, and the sources consulted here still agree on a good deal. The Day of Decision is the day of the Horn, blown to raise the dead. The coming is to a place of presentation and reckoning, and it is in groups, pictured as throngs from every place or as nations walking with their messengers. Only the meaning of sur, and the length of the forty, stay open in the texts read here.",
            "bn": "যা যাচাই করা যায়নি তা সরিয়ে রাখলেও দেখা তাফসীরগুলো অনেক কথায় একমত। মীমাংসার দিনই শিঙ্গার দিন, আর ফুঁক দেওয়া হবে মৃতদের জীবিত করতে। আসা হবে হাজিরা আর হিসাবের জায়গায়, দলে দলে। কেউ তা দেখেন সব জায়গা থেকে আসা ভিড় হিসেবে, কেউ দেখেন নিজ নিজ রাসূলের সঙ্গে চলা জাতি হিসেবে। এখানে পড়া লেখাগুলোতে খোলা প্রশ্ন শুধু দুটি: সূর শব্দের অর্থ, আর চল্লিশের দৈর্ঘ্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Choosing a Crowd in Advance",
          "bn": "আগে থেকেই দল বেছে নেওয়া"
        },
        "p": [
          {
            "en": "The verse's 'you' has not changed since the surah began. The same listeners who were shown the sky, the lamp and the rain are now told that they too will come, and in crowds. Nothing in the six words lets anyone stand outside them as a spectator. Reading about the Last Day as something that happens to other people is a comfortable habit, and the direct address takes that comfort away.",
            "bn": "সূরার শুরু থেকে আয়াতের 'তোমরা' একই আছে। যে শ্রোতাদের আকাশ, প্রদীপ আর বৃষ্টি দেখানো হয়েছিল, তাদেরই এখন বলা হচ্ছে: তোমরাও আসবে, দলে দলে। এ ছয়টি শব্দের বাইরে দাঁড়িয়ে দর্শক হয়ে থাকার সুযোগ কারও নেই। শেষ দিনের কথা পড়ে মনে করা যে এটা অন্যদের ব্যাপার, বড় আরামের অভ্যাস। সরাসরি সম্বোধন সেই আরামটুকু কেড়ে নেয়।"
          },
          {
            "en": "On at-Tabari's reading, the crowd a person arrives in is formed by whom that person followed. That is not a choice made on the day; it is made now, in what one obeys, imitates and trusts. The Muyassar's phrase, each nation with its leader, puts the same question in plain words. Whose example shapes my choices when no one is watching? Whose word settles my arguments? The answers are already drawing the outline of a crowd.",
            "bn": "তাবারীর ব্যাখ্যায় মানুষ কোন ভিড়ে আসবে, তা ঠিক হয় সে কার অনুসরণ করেছে তা দিয়ে। এ সিদ্ধান্ত সেদিন নেওয়া হবে না। নেওয়া হচ্ছে এখনই, কার কথা মানি, কাকে দেখে চলি, কার উপর ভরসা রাখি, তার মধ্য দিয়ে। মুয়াসসারের কথাটা, প্রত্যেক জাতি তার নেতার সঙ্গে, একই প্রশ্ন তোলে সোজা ভাষায়। কেউ না দেখলে কার আদর্শ আমার সিদ্ধান্ত গড়ে দেয়? তর্কে শেষ কথা কার কথা? এসব প্রশ্নের উত্তরই এখন থেকে একটা ভিড়ের রেখা আঁকছে।"
          },
          {
            "en": "And the day itself is fixed. Ibn Kathir's note that it can be neither lengthened nor shortened leaves preparation as the only thing still open. The forty that Abu Hurayra would not measure is not ours to measure either. What is ours is the time before the first blast, which is this time, and the company kept in it, which is today's company.",
            "bn": "আর দিনটি নিজে নির্ধারিত। ইবন কাসীর বলেছেন, তা বাড়ানো বা কমানো যাবে না। তাহলে খোলা থাকে শুধু প্রস্তুতি। আবু হুরায়রা যে চল্লিশ মাপেননি, তা মাপা আমাদেরও কাজ নয়। আমাদের হাতে আছে প্রথম ফুঁকের আগের সময়টা, মানে এই সময়টা। আর সে সময়ে যাদের সঙ্গ নিই, মানে আজকের সঙ্গীরা।"
          }
        ]
      }
    ]
  },
  "78:20": {
    "sections": [
      {
        "h": {
          "en": "Gates Above, Mirage Below",
          "bn": "ওপরে দরজা, নিচে মরীচিকা"
        },
        "p": [
          {
            "en": "Wa suyyirat al-jibalu fa-kanat saraba: and the mountains are set moving, and they become a mirage. The verse belongs to a run of scenes from the Day that 78:17 has just called an appointed time. The Horn is blown and people come in crowds (78:18); the sky is opened and becomes gates (78:19); then this verse turns from the sky to the mountains. The verses after it, 78:21 and 78:22, turn again, to the Fire lying in wait for the transgressors.",
            "bn": "ওয়া সুয়্যিরাতিল জিবালু ফাকানাত সারাবা: আর পাহাড়গুলোকে চালিয়ে দেওয়া হবে, ফলে সেগুলো হয়ে যাবে মরীচিকা। ৭৮:১৭ আয়াত সবে যে দিনটিকে নির্ধারিত সময় বলেছে, এ আয়াত সেই দিনের ধারাবাহিক দৃশ্যগুলোর একটি। শিঙ্গায় ফুঁক পড়ে, মানুষ দলে দলে আসে (৭৮:১৮)। আকাশ খুলে দেওয়া হয়, তা হয়ে যায় অনেক দরজা (৭৮:১৯)। তারপর এ আয়াত আকাশ থেকে চোখ ফেরায় পাহাড়ের দিকে। এর পরের দুই আয়াত, ৭৮:২১ ও ৭৮:২২, আবার মোড় নেয় সীমালঙ্ঘনকারীদের জন্য ওঁৎ পেতে থাকা জাহান্নামের দিকে।"
          },
          {
            "en": "The verse is built like the verse before it. Each opens with a passive verb whose doer is not named, and each closes with fa-kanat and a single noun: the sky was opened, fa-kanat abwaba; the mountains were set moving, fa-kanat saraba. The pairing sits in the Arabic wording of the two verses themselves. Above, what was closed becomes open; below, what was heavy and fixed becomes something the eye can barely hold. This article stays with the second half of that pair.",
            "bn": "আগের আয়াত আর এ আয়াতের গড়ন একই রকম। আরবিতে দুটিরই শুরু এমন এক ক্রিয়া দিয়ে, যেখানে কাজটা কে করছেন তা বলা হয়নি। আর দুটিরই শেষ ফাকানাত আর একটিমাত্র বিশেষ্য দিয়ে। আকাশ খুলে দেওয়া হলো, ফাকানাত আবওয়াবা। পাহাড় চালিয়ে দেওয়া হলো, ফাকানাত সারাবা। জোড়টা দুই আয়াতের আরবি শব্দেই দেখা যায়। ওপরে যা বন্ধ ছিল তা খুলে যায়। নিচে যা ভারী আর অনড় ছিল, তা এমন কিছু হয়ে যায় যাকে চোখ ঠিকমতো ধরে রাখতে পারে না। এই লেখা থাকবে জোড়ের দ্বিতীয় অংশটি নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Moved, or Blasted Away?",
          "bn": "চালানো, নাকি উপড়ে ফেলা?"
        },
        "p": [
          {
            "en": "Suyyirat is a passive verb from the root s-y-r, to go or travel, and Ma'arif al-Qur'an renders it set in motion. It explains that the mountains, which are taken as the very example of firmness and strength, will be shifted from their positions and become like particles of dust flying in the air. Al-Baghawi gives the direction in a short phrase: moved from the face of the earth. As-Sa'di also keeps the verb of motion: the mountains move until they become like scattered dust.",
            "bn": "সুয়্যিরাত ক্রিয়াটি এসেছে স-য়-র ধাতু থেকে, যার অর্থ চলা বা ভ্রমণ করা। কাজটা কে করছেন, ক্রিয়ার গঠনে তা বলা নেই। মাআরিফুল কুরআন এর অর্থ করে: গতিশীল করা হবে। তার ব্যাখ্যায়, যে পাহাড়কে দৃঢ়তা আর শক্তির উদাহরণ হিসেবে ধরা হয়, তাকে তার জায়গা থেকে সরিয়ে দেওয়া হবে, আর তা হয়ে যাবে বাতাসে উড়ে বেড়ানো ধূলিকণার মতো। বাগাভী অল্প কথায় দিক বলে দেন: পৃথিবীর বুক থেকে সরিয়ে নেওয়া হবে। সা'দীও চলার ক্রিয়াটাই ধরে রাখেন: পাহাড় চলতে থাকবে, শেষে হয়ে যাবে ছড়ানো ধুলোর মতো।"
          },
          {
            "en": "At-Tabari reads the verb more violently. In his words the mountains were blasted, nusifat, and so torn out from their roots. Al-Muyassar uses the same verb and adds a clause that sharpens it: the mountains were blasted after they had stood firm. Al-Qurtubi records both lines without choosing between them. It is said, he writes, that suyyirat means blasted from their roots; and it is said that it means removed from their places. He names no authority for either view.",
            "bn": "তাবারী ক্রিয়াটিকে পড়েন আরও প্রচণ্ড অর্থে। তাঁর ভাষায় পাহাড়গুলোকে নুসিফাত করা হলো, চূর্ণ করে উড়িয়ে দেওয়া হলো, আর এভাবে শিকড় থেকে উপড়ে ফেলা হলো। মুয়াসসার একই ক্রিয়া ব্যবহার করে, সঙ্গে জুড়ে দেয় একটা কথা, যাতে অর্থটা আরও ধারালো হয়: অটল থাকার পর পাহাড়গুলোকে চূর্ণ করে উড়িয়ে দেওয়া হলো। কুরতুবী দুটো মতই উল্লেখ করেন, কোনোটিকে বেছে নেন না। তিনি লেখেন, বলা হয়েছে, সুয়্যিরাত মানে শিকড়সহ চূর্ণ করে উড়িয়ে দেওয়া। আবার বলা হয়েছে, এর মানে নিজ নিজ জায়গা থেকে সরিয়ে দেওয়া। কোনো মতের সঙ্গেই তিনি কারও নাম জুড়ে দেননি।"
          },
          {
            "en": "The two readings are close, but they are not the same. The first dwells on movement: mountains leaving the places where they stood. The second dwells on destruction: mountains pulled up and broken. The texts fetched for this verse set them side by side without arguing for either, and this article leaves them there. The verse, like 78:19, does not say who sets the mountains moving; in 18:47 the same verb is spoken by Allah in the first person: the Day We set the mountains moving.",
            "bn": "দুটি ব্যাখ্যা কাছাকাছি, কিন্তু হুবহু এক নয়। প্রথমটির জোর চলার উপর: পাহাড় যেখানে দাঁড়িয়ে ছিল, সেখান থেকে সরে যাচ্ছে। দ্বিতীয়টির জোর ধ্বংসের উপর: পাহাড় উপড়ে ফেলে ভেঙে দেওয়া হচ্ছে। এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলো মত দুটো পাশাপাশি রেখেছে, কোনোটির পক্ষে যুক্তি দেয়নি। এই লেখাও সেগুলোকে সেভাবেই রেখে দিচ্ছে। ৭৮:১৯ আয়াতের মতো এ আয়াতও বলে না পাহাড় কে চালাবেন। ১৮:৪৭ আয়াতে আল্লাহ নিজে 'আমি' বলে একই ক্রিয়া ব্যবহার করেছেন: যেদিন আমি পাহাড়গুলোকে চালিয়ে দেব।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word for Vanishing Water",
          "bn": "মিলিয়ে যাওয়া পানির নাম"
        },
        "p": [
          {
            "en": "Then fa-kanat saraba. Ma'arif al-Qur'an, citing two classical dictionaries, the Sihah and ar-Raghib, says the word sarab literally means to disappear, and that it also names the mirage: the illusion of a sheet of water seen in a desert, which looks like water from a distance and disappears when a person comes near it. On that account the noun holds both halves of the picture in itself, the seeming from far away and the vanishing up close.",
            "bn": "তারপর ফাকানাত সারাবা। মাআরিফুল কুরআন দুটি প্রাচীন অভিধান, সিহাহ আর রাগিবের বরাত দিয়ে বলে, সারাব শব্দের আক্ষরিক অর্থ অদৃশ্য হয়ে যাওয়া। আবার মরীচিকাকেও সারাব বলে। মরুভূমিতে দূর থেকে মনে হয় পানির চাদর বিছানো, কাছে গেলে তা মিলিয়ে যায়। এই ব্যাখ্যা মানলে একটি শব্দের মধ্যেই পুরো ছবিটা ধরা আছে: দূর থেকে দেখা দেওয়া, আর কাছে গেলে হারিয়ে যাওয়া।"
          },
          {
            "en": "Al-Qurtubi gives the plainest gloss: the mountains became nothing, as a mirage is nothing; whoever sees it thinks it water, and it is not water. Al-Muyassar says only that the mountains became like the mirage. As-Sa'di does not use the word mirage in his comment at all. He says the mountains become like scattered dust, and moves straight on to Allah deciding between His creatures by a judgement that does not wrong anyone.",
            "bn": "কুরতুবীর ব্যাখ্যা সবচেয়ে সোজা: পাহাড়গুলো কিছুই রইল না, যেমন মরীচিকা কিছুই না। যে দেখে সে ভাবে পানি, অথচ তা পানি নয়। মুয়াসসার শুধু এটুকু বলে যে পাহাড়গুলো মরীচিকার মতো হয়ে গেল। সা'দী তাঁর ব্যাখ্যায় মরীচিকা শব্দটাই আনেননি। তিনি বলেন, পাহাড় হয়ে যাবে ছড়ানো ধুলোর মতো। তারপর সরাসরি চলে যান পরের কথায়: আল্লাহ তাঁর সৃষ্টির মধ্যে এমন ফয়সালা করবেন, যাতে কারও উপর জুলুম হবে না।"
          },
          {
            "en": "A small difference between the verse and its explainers is worth noticing. The verse does not say the mountains became like a mirage; it says they became a mirage, with no word of comparison. At-Tabari, al-Baghawi, al-Qurtubi and al-Muyassar all unpack it as a likeness, with ka or kama, like. The Qur'an's own other use of the word sarab, which this article comes to below, does carry the ka of comparison.",
            "bn": "আয়াত আর তার ব্যাখ্যাকারীদের মধ্যে ছোট্ট একটা তফাত লক্ষ করার মতো। আয়াত বলে না যে পাহাড় মরীচিকার মতো হয়ে গেল। বলে, পাহাড় মরীচিকা হয়ে গেল, তুলনার কোনো শব্দ ছাড়াই। তাবারী, বাগাভী, কুরতুবী আর মুয়াসসার সবাই একে খুলে বলেছেন উপমা হিসেবে, কা বা কামা, অর্থাৎ 'মতো' শব্দ দিয়ে। কুরআনে সারাব শব্দের আরেকটি ব্যবহার আছে, সামনে সে কথায় আসছি। সেখানে তুলনার কা শব্দটি আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Dust to the Onlooker's Eye",
          "bn": "দর্শকের চোখে ধুলোর মেঘ"
        },
        "p": [
          {
            "en": "At-Tabari joins the two images in a single sentence. The blasted mountains, he says, were made haba'an munbaththan, scattered dust, to the eye of the onlooker, like the mirage that whoever sees it from afar thinks is water, while in truth it is dust. Al-Baghawi says almost the same in fewer words: scattered dust to the eye of the onlooker, like the mirage. For both of them, what the watcher takes for something is a haze of dust; the mirage names how it looks, the dust names what it is.",
            "bn": "তাবারী দুটো ছবিকে এক বাক্যে জুড়ে দেন। তিনি বলেন, চূর্ণ করে উড়িয়ে দেওয়া পাহাড়গুলোকে বানানো হলো হাবাআন মুনবাসসান, ছড়ানো ধুলো, দর্শকের চোখে। যেন সেই মরীচিকা, দূর থেকে যে দেখে সে ভাবে পানি, অথচ আসলে তা ধুলো। বাগাভীও প্রায় একই কথা বলেন, আরও কম শব্দে: দর্শকের চোখে ছড়ানো ধুলো, মরীচিকার মতো। দুজনের কাছেই দর্শক যাকে কিছু একটা ভাবছে, তা আসলে ধুলোর ঝাপসা মেঘ। মরীচিকা বলে দেয় সেটা দেখতে কেমন, আর ধুলো বলে দেয় সেটা আসলে কী।"
          },
          {
            "en": "The phrase haba'an munbaththan is word for word the Qur'an's own at 56:6. There, after the mountains are crumbled in 56:5, they become haba'an munbaththa, scattered dust, and that verse opens with the same fa-kanat as this one. As-Sa'di's al-haba' al-mabthuth is the same pair of words in another grammatical form. Setting the two verses side by side is the commentators' work, not a statement in either verse, and 56:6 is cited here as a parallel only.",
            "bn": "হাবাআন মুনবাসসান কথাটা হুবহু কুরআনেরই, ৫৬:৬ আয়াতে। সেখানে ৫৬:৫ আয়াতে পাহাড় গুঁড়িয়ে দেওয়ার পর বলা হয়েছে, সেগুলো হয়ে যাবে হাবাআন মুনবাসসা, ছড়ানো ধুলো। আর সে আয়াতের শুরুও এ আয়াতের মতো ফাকানাত দিয়ে। সা'দীর আল-হাবাউল মাবসুস একই শব্দজোড়, শুধু রূপটা আলাদা। দুই আয়াতকে পাশাপাশি রাখা তাফসীরকারদের কাজ। কোনো আয়াত নিজে এ কথা বলে না। তাই ৫৬:৬ এখানে শুধু সমান্তরাল আয়াত হিসেবে উল্লেখ করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Something, Then Nothing Left",
          "bn": "আগে কিছু, পরে কিছুই না"
        },
        "p": [
          {
            "en": "Ibn Kathir gives the verse two stages. First, fa-kanat saraba means that the mountains are made to seem to the onlooker as though they were something, when they are not anything. Then, after this, they go entirely, so that there is neither substance nor trace of them: fa-la 'ayna wa-la athar. On his reading the mirage is not the end of the mountains but a moment on the way to it, the last time anyone sees them as anything at all.",
            "bn": "ইবন কাসীর আয়াতটিকে দুই ধাপে দেখেন। প্রথমে ফাকানাত সারাবা মানে, দর্শকের চোখে পাহাড়গুলোকে কিছু একটা মনে হবে, অথচ সেগুলো আর কিছুই নয়। তারপর, এর পরে, সেগুলো পুরোপুরি চলে যাবে। না থাকবে তাদের কোনো অস্তিত্ব, না কোনো চিহ্ন: ফালা আইনা ওয়ালা আসার। তাঁর ব্যাখ্যায় মরীচিকা পাহাড়ের শেষ নয়, শেষের পথে একটা মুহূর্ত। কেউ শেষবারের মতো সেগুলোকে কিছু একটা হিসেবে দেখছে, এই সেই মুহূর্ত।"
          },
          {
            "en": "He frames the verse with four others, given here as references only: 27:88, where the mountains are thought solid yet pass as clouds pass; 101:5, where they are like carded wool; 20:105 to 20:107, where Allah blasts them and leaves a level plain with no dip or rise in it; and 18:47, the Day the mountains are set moving and the earth is seen laid bare. The stages that commentators build from verses like these are taken up under 20:105 and are not retold here.",
            "bn": "তিনি আয়াতটির পাশে আরও চারটি আয়াত রাখেন, যেগুলো এখানে শুধু বরাত হিসেবে দেওয়া হলো। ২৭:৮৮, যেখানে পাহাড়কে অনড় ভাবা হয়, অথচ তা মেঘের মতো চলে যায়। ১০১:৫, যেখানে পাহাড় হবে ধুনা পশমের মতো। ২০:১০৫ থেকে ২০:১০৭, যেখানে আল্লাহ পাহাড়কে চূর্ণ করে উড়িয়ে দেবেন আর মাটিকে রেখে দেবেন এমন সমতল করে, যাতে কোনো খাদ বা উঁচু জায়গা থাকবে না। আর ১৮:৪৭, যেদিন পাহাড় চালিয়ে দেওয়া হবে আর পৃথিবীকে দেখা যাবে উন্মুক্ত। এমন আয়াত থেকে তাফসীরকারেরা যে ধাপগুলো সাজান, তার আলোচনা আছে ২০:১০৫ আয়াতের লেখায়। এখানে তা আর বলা হচ্ছে না।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it. The narration in Ibn Kathir's passage on these verses, about the interval between the two blowings of the Horn, belongs to 78:18 and is discussed there. Nor do the sources give a cause of revelation for this verse. It is read in its place in the sequence, as one of the sights of the appointed Day, and that is how this article reads it.",
            "bn": "এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীরে এর সঙ্গে কোনো হাদীস যুক্ত নেই। এই আয়াতগুলো নিয়ে ইবন কাসীরের আলোচনায় শিঙ্গায় দুইবার ফুঁক দেওয়ার মাঝের সময় নিয়ে যে বর্ণনা আছে, তা ৭৮:১৮ আয়াতের সঙ্গে সম্পর্কিত, আর সেখানেই তার আলোচনা হয়েছে। এ আয়াতের কোনো শানে নুযূলও এসব উৎসে নেই। আয়াতটিকে তাই পড়া হয় ধারাবাহিকতার ভেতরে তার নিজের জায়গায়, নির্ধারিত দিনের দৃশ্যগুলোর একটি হিসেবে। এই লেখাও সেভাবেই পড়ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Stakes Earlier, Moving Now",
          "bn": "আগে কীলক, এখন চলমান"
        },
        "p": [
          {
            "en": "The verb of this verse returns elsewhere in the Qur'an. Wa idha al-jibalu suyyirat, and when the mountains are set moving, is 81:3, in the same passive form. In 18:47 Allah speaks in the first person: the Day We set the mountains moving. In 52:10 the mountains themselves are the subject: they move, a moving. So the doer this verse leaves unnamed is named in 18:47. In 13:31 the same passive appears in a different setting altogether, a supposition about a recitation by which mountains might be moved, and it does not belong with these scenes.",
            "bn": "এ আয়াতের ক্রিয়াটি কুরআনের অন্য জায়গাতেও এসেছে। ওয়া ইযাল জিবালু সুয়্যিরাত, আর যখন পাহাড়গুলোকে চালিয়ে দেওয়া হবে: এটি ৮১:৩, ক্রিয়ার রূপও হুবহু এক। ১৮:৪৭ আয়াতে আল্লাহ নিজে বলেন: যেদিন আমি পাহাড়গুলোকে চালিয়ে দেব। ৫২:১০ আয়াতে পাহাড় নিজেই চলে, প্রবল চলা। ফলে এ আয়াত যাঁর নাম বলেনি, ১৮:৪৭ তাঁর নাম বলে দেয়। ১৩:৩১ আয়াতেও একই রূপ আছে, তবে প্রসঙ্গ একেবারে ভিন্ন। সেখানে কথা হচ্ছে এমন এক তিলাওয়াত নিয়ে, যা দিয়ে পাহাড় সরানো যেত বলে ধরে নেওয়া হচ্ছে। সে আয়াত এই দৃশ্যগুলোর সঙ্গে মেলে না।"
          },
          {
            "en": "The surah itself sets up a contrast. In 78:7, among the things Allah lists as His making, the mountains are called awtad, stakes. Later in the same surah those mountains are set moving and become a mirage. The surah does not comment on the contrast; it puts the stakes and the mirage in a single recitation and lets the listener hold both. The commentaries fetched for this verse do not draw the line back to 78:7, so it is offered here as an observation on the text, not as anyone's reading.",
            "bn": "সূরাটি নিজেই একটা বৈপরীত্য তৈরি করে রেখেছে। ৭৮:৭ আয়াতে আল্লাহ তাঁর সৃষ্টির যে তালিকা দেন, সেখানে পাহাড়কে বলা হয়েছে আওতাদ, কীলক। একই সূরার পরের দিকে সেই পাহাড়ই চালিয়ে দেওয়া হয়, আর তা হয়ে যায় মরীচিকা। সূরা এ বৈপরীত্য নিয়ে কোনো মন্তব্য করে না। কীলক আর মরীচিকা দুটোকেই এক তিলাওয়াতের ভেতরে রেখে দেয়, আর শ্রোতার হাতে ছেড়ে দেয় দুটোকে একসঙ্গে ধরে রাখার ভার। এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলো ৭৮:৭ আয়াতের সঙ্গে এই যোগসূত্র টানেনি। তাই এটা এখানে রাখা হলো আয়াতের শব্দ নিয়ে একটা পর্যবেক্ষণ হিসেবে, কারও ব্যাখ্যা হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Thirsty Traveller's Mirage",
          "bn": "তৃষ্ণার্ত পথিকের মরীচিকা"
        },
        "p": [
          {
            "en": "The noun sarab appears in only a single other verse of the Qur'an, 24:39. There it describes the deeds of those who disbelieved: like a mirage in a lowland, which the thirsty traveller takes for water, until he reaches it and finds it nothing, and finds Allah there, who pays him his account in full. That verse uses the comparison ka-sarabin, like a mirage. The commentaries fetched on 78:20 do not mention 24:39; what follows reads the two verses side by side, and is not attributed to any of them.",
            "bn": "কুরআনে সারাব শব্দটি আর মাত্র একটি আয়াতে এসেছে, ২৪:৩৯। সেখানে কাফিরদের আমলের বর্ণনা: যেন নিচু প্রান্তরের মরীচিকা। তৃষ্ণার্ত পথিক তাকে পানি ভাবে। কাছে গিয়ে দেখে, তা কিছুই নয়। বরং সেখানে পায় আল্লাহকে, যিনি তার হিসাব পুরোপুরি চুকিয়ে দেন। সে আয়াতে আছে তুলনার শব্দ, কা-সারাবিন, মরীচিকার মতো। ৭৮:২০ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলো ২৪:৩৯ আয়াতের কথা তোলেনি। তাই নিচের কথাগুলো দুই আয়াত পাশাপাশি রেখে পড়া, এগুলো কোনো তাফসীরকারের নামে নয়।"
          },
          {
            "en": "Placed together, the two verses use a single word for two things that look solid and are not. In 24:39 it is the deeds a person counted on; here it is the mountains. The wording of al-Qurtubi's gloss on this verse, that the onlooker thinks it water and it is not, comes close to the wording of 24:39, though he does not cite it. Ma'arif al-Qur'an calls the mountains the example of firmness and strength, and that is why the picture lands: if the firmest thing in sight can end as an appearance, so can anything a person leans on in place of Allah.",
            "bn": "দুই আয়াত পাশাপাশি রাখলে দেখা যায়, একই শব্দ দিয়ে দুটো জিনিসের কথা বলা হয়েছে, যা দেখতে মজবুত অথচ আসলে তা নয়। ২৪:৩৯ আয়াতে তা মানুষের ভরসার আমল, এখানে পাহাড়। এ আয়াতে কুরতুবীর ব্যাখ্যার ভাষা, দর্শক ভাবে পানি অথচ তা পানি নয়, ২৪:৩৯ আয়াতের ভাষার খুব কাছাকাছি, যদিও তিনি সে আয়াতের বরাত দেননি। মাআরিফুল কুরআন পাহাড়কে বলে দৃঢ়তা আর শক্তির উদাহরণ। ছবিটা তাই গভীরে গিয়ে লাগে। চোখের সামনের সবচেয়ে মজবুত জিনিসও যদি শেষে চোখের ভুল হয়ে যায়, তাহলে আল্লাহকে বাদ দিয়ে মানুষ যার উপর ভর দেয়, তারও একই পরিণতি হতে পারে।"
          },
          {
            "en": "Neither verse is a verdict on anyone alive. The verse in An-Nur describes the deeds of those it describes, as Allah judges them, and this verse describes the mountains on the Last Day. Neither gives a reader licence to call another living person's work a mirage, or to pronounce on any person or community. The deeds a reader is able to test against these verses are their own, and that is where the verses point.",
            "bn": "কোনো আয়াতই জীবিত কোনো মানুষের ব্যাপারে রায় নয়। সূরা নূরের আয়াতটি বর্ণনা করে সে যাদের কথা বলে তাদের আমল, আল্লাহ যেভাবে তার বিচার করেন। আর এ আয়াত বর্ণনা করে শেষ দিনে পাহাড়ের অবস্থা। জীবিত কারও কাজকে মরীচিকা বলে দেওয়ার, কিংবা কোনো ব্যক্তি বা সম্প্রদায়ের ব্যাপারে রায় দেওয়ার অনুমতি কোনো আয়াতই পাঠককে দেয় না। পাঠক এই আয়াতের সামনে যাচাই করতে পারেন কেবল নিজের আমল, আর আয়াতগুলোর ইশারাও সেদিকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Where to Rest Your Weight",
          "bn": "ভর রাখবেন কোথায়"
        },
        "p": [
          {
            "en": "What the verse leaves with the listener is a question of weight. People lean on what looks immovable: a house, a salary, a name, a family's standing, health that has never failed them. The verse condemns none of these, and none is evil in itself. But it shows the most immovable thing on earth ending as something the eye takes for solid while there is nothing in it. Whatever a person has set on the same footing as the mountains will not outlast them.",
            "bn": "আয়াতটি শ্রোতার কাছে রেখে যায় একটা প্রশ্ন: ভর রাখছেন কিসের উপর? মানুষ ভর দেয় সেসব জিনিসের উপর, যা অনড় মনে হয়। বাড়ি, বেতন, নাম, পরিবারের মর্যাদা, কখনো ভেঙে না পড়া স্বাস্থ্য। আয়াত এর কোনোটিকেই নিন্দা করে না, আর এগুলো নিজে থেকে খারাপও নয়। কিন্তু আয়াত দেখায়, পৃথিবীর সবচেয়ে অনড় জিনিসটিও শেষে এমন কিছু হয়ে যায়, যাকে চোখ মজবুত ভাবে অথচ ভেতরে কিছু নেই। পাহাড়ের সমান ভরসা যার উপর রাখা হয়েছে, তা পাহাড়ের চেয়ে বেশি দিন টিকবে না।"
          },
          {
            "en": "The surah answers what does last within a few verses, and the answer is a record rather than a substance. 78:29 says that everything has been counted in writing, and 78:40 shows a person looking at what their own hands sent ahead. Those verses have their own places and are pointed to here only. Between them and this verse stands 78:21, the Fire lying in wait, so the mirage is no curiosity of landscape. It is the last view before the reckoning.",
            "bn": "কী টিকে থাকে, সূরা কয়েক আয়াতের মধ্যেই তার জবাব দেয়, আর সে জবাব কোনো বস্তু নয়, একটা লিখিত হিসাব। ৭৮:২৯ বলে, সবকিছু লিখে গুনে রাখা হয়েছে। ৭৮:৪০ দেখায়, মানুষ তাকিয়ে আছে নিজের হাতে আগে পাঠানো আমলের দিকে। সেসব আয়াতের আলোচনা তাদের নিজ নিজ জায়গায়, এখানে শুধু ইশারা দেওয়া হলো। এদের আর এ আয়াতের মাঝখানে আছে ৭৮:২১, ওঁৎ পেতে থাকা জাহান্নাম। তাই মরীচিকা এখানে প্রকৃতির কোনো কৌতূহলী দৃশ্য নয়। হিসাবের আগে এটাই শেষ দৃশ্য।"
          },
          {
            "en": "A practical way to carry the verse is to look once a week at what you are quietly counting on, and ask of each thing whether it would still be there when the mountains are set moving. A prayer offered, a debt paid, a wrong put right, a kindness nobody saw: these belong to what the surah says is counted in writing. The mountains are held in place by the One who will move them, and He is the One to lean on.",
            "bn": "আয়াতটিকে সঙ্গে রাখার একটা সহজ উপায়: সপ্তাহে একবার দেখে নিন, চুপচাপ কিসের উপর ভরসা করে আছেন। প্রতিটি জিনিস নিয়ে নিজেকে জিজ্ঞেস করুন, পাহাড় যেদিন চালিয়ে দেওয়া হবে, সেদিন কি এটা থাকবে? আদায় করা নামাজ, শোধ করা ঋণ, শুধরে নেওয়া অন্যায়, কেউ দেখেনি এমন দয়া, এগুলো সেই সবকিছুর মধ্যে পড়ে, যা লিখে রাখা হচ্ছে বলে সূরা জানায়। পাহাড়কে যিনি জায়গায় ধরে রেখেছেন, তিনিই একদিন তা চালিয়ে দেবেন। ভর রাখার জায়গা তিনিই।"
          }
        ]
      }
    ]
  },
  "78:22": {
    "sections": [
      {
        "h": {
          "en": "Lying in Wait, Then Named",
          "bn": "ওঁৎ পাতার পর নাম"
        },
        "p": [
          {
            "en": "Li-t-taghina ma'aba: for the transgressors, a place of return. The verse is two Arabic words, and it completes a sentence opened in 78:21, indeed Hell has been lying in wait. The verses before it pass through the scenes of the Day of Decision: the appointed time, the Horn, the heaven opened into gateways, the mountains turned to a mirage in 78:20. Here the passage turns from that Day to the place prepared at its end, and to the people for whom it waits.",
            "bn": "লিত-তাগীনা মাআবা: সীমালঙ্ঘনকারীদের জন্য ফেরার ঠিকানা। আরবিতে আয়াতটি মাত্র দুটি শব্দ। বাক্যটা শুরু হয়েছিল ৭৮:২১-এ: নিশ্চয়ই জাহান্নাম ওঁৎ পেতে আছে। এই আয়াত সেটাকে পূর্ণ করে। আগের আয়াতগুলো মীমাংসার দিনের দৃশ্যগুলো একে একে দেখিয়ে গেছে। নির্ধারিত সময়, শিঙ্গার ফুঁক, দরজায় দরজায় খুলে যাওয়া আকাশ, আর ৭৮:২০-এ মরীচিকা হয়ে যাওয়া পাহাড়। এখানে এসে কথা সেই দিন থেকে সরে যায় দিনশেষের প্রস্তুত ঠিকানার দিকে, আর যাদের জন্য সেটা অপেক্ষা করছে তাদের দিকে।"
          },
          {
            "en": "Mirsad, in the verse before, names a place of lying in wait; Ibn Kathir glosses it as waiting in preparation. Al-Qurtubi then gives the grammar that binds the two verses: li-t-taghina ma'aban is a badal, an apposition, standing in for mirsadan. In apposition the second phrase takes the place of the first, so the Hell that lies in wait is, for these people, their place of return. Two descriptions, one subject, and the second says what the waiting is for.",
            "bn": "আগের আয়াতের মিরসাদ শব্দের মানে ওঁৎ পেতে থাকার জায়গা। ইবন কাসীর এর ব্যাখ্যা দেন: প্রস্তুত হয়ে অপেক্ষা করা। দুই আয়াতকে যে ব্যাকরণ একসঙ্গে বাঁধে, কুরতুবী তা জানান। তাঁর মতে লিত-তাগীনা মাআবান হলো মিরসাদান শব্দের বদল, অর্থাৎ তার স্থলাভিষিক্ত অংশ। বদলে পরের অংশটি আগের অংশের জায়গায় বসে। ফলে যে জাহান্নাম ওঁৎ পেতে আছে, এই লোকদের জন্য সেটাই তাদের ফেরার ঠিকানা। বর্ণনা দুটি, বিষয় একটিই। দ্বিতীয় বর্ণনাটা বলে দেয়, অপেক্ষাটা কীসের জন্য।"
          },
          {
            "en": "The Muyassar reads the pair the same way in its own words: Hell on that Day lies in wait for the people of kufr for whom it was prepared, a place of return for the disbelievers. As-Sa'di joins them too. The Fire of Jahannam is kindled, he says, which Allah has set in wait and made ready for at-taghin, and has made for them a dwelling and a place of return. At-Tabari's paraphrase and Ma'arif al-Qur'an, which speaks of the combined sense of the two verses, also read them as one statement.",
            "bn": "মুয়াসসার নিজের ভাষায় দুই আয়াতকে একইভাবে পড়ে: সেদিন জাহান্নাম ওঁৎ পেতে থাকবে কুফরের লোকদের জন্য, যাদের জন্য তা প্রস্তুত করা হয়েছে। কাফিরদের জন্য তা ফেরার ঠিকানা। সা'দীও দুটিকে জুড়ে দেন। তিনি বলেন, জাহান্নামের আগুন জ্বালানো হবে, যা আল্লাহ তাগীনদের জন্য ওঁৎ পেতে রেখেছেন ও প্রস্তুত করেছেন। আর সেটাকে তিনি তাদের বাসস্থান ও ফেরার ঠিকানা বানিয়েছেন। তাবারীর ব্যাখ্যা আর মাআরিফুল কুরআনও, যা দুই আয়াতের সম্মিলিত অর্থের কথা বলে, এ দুটিকে একটি বক্তব্য হিসেবেই পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Overstepping in Arrogance",
          "bn": "অহংকারে সীমা ডিঙানো"
        },
        "p": [
          {
            "en": "At-taghin is a plural. Ma'arif al-Qur'an explains that the singular is taghi, derived from tughyan, rebellion, and that a taghi is a person who exceeds the limit in disobeying the authority of Allah. At-Tabari's paraphrase fills in what the limit is and how it is crossed: Jahannam is for those who transgressed in the world, overstepping the bounds of Allah in arrogance towards their Lord. Three things meet in his sentence: a place, the world; an act, overstepping bounds; and a motive, arrogance.",
            "bn": "আত-তাগীন বহুবচন। মাআরিফুল কুরআন জানায়, এর একবচন তাগী, এসেছে তুগইয়ান থেকে, যার অর্থ বিদ্রোহ। তাগী সেই লোক, যে আল্লাহর হুকুম অমান্য করতে গিয়ে সীমা ছাড়িয়ে যায়। সীমাটা কী আর কীভাবে তা পেরোনো হয়, তাবারীর ব্যাখ্যা তা স্পষ্ট করে। তাঁর ভাষায়, জাহান্নাম তাদের জন্য, যারা দুনিয়াতে সীমালঙ্ঘন করেছে, রবের প্রতি অহংকারে আল্লাহর বেঁধে দেওয়া সীমা পেরিয়ে গেছে। তাঁর এক বাক্যে তিনটি জিনিস মিলেছে। জায়গা দুনিয়া, কাজ সীমা ডিঙানো, আর চালিকা শক্তি অহংকার।"
          },
          {
            "en": "The Qur'an uses the same root for figures and moods a reader will recognise. Musa (AS) is sent with the words, go to Pharaoh, indeed he has transgressed, in 20:24 and again in 79:17. In 96:6 and 96:7 the verb is applied to the human being in general: man transgresses because he sees himself as self-sufficient. The word therefore does not name a distant species of person. It names a direction any self can drift in, once it stops feeling its need of its Lord.",
            "bn": "একই ধাতু কুরআন এমন মানুষ ও মনোভাবের বেলায় ব্যবহার করেছে, যাদের পাঠক চেনেন। ২০:২৪-এ, আবার ৭৯:১৭-এ, মূসা (আঃ)-কে পাঠানো হয় এই কথা দিয়ে: ফেরাউনের কাছে যাও, সে সীমালঙ্ঘন করেছে। আর ৯৬:৬ ও ৯৬:৭-এ ক্রিয়াটি এসেছে সাধারণভাবে মানুষের ব্যাপারে: মানুষ সীমালঙ্ঘন করে, কারণ সে নিজেকে অভাবমুক্ত মনে করে। কাজেই শব্দটা দূরের কোনো আলাদা জাতের মানুষের নাম নয়। এটা এমন এক দিক, যেদিকে যে কোনো মন সরে যেতে পারে, যখন সে রবের প্রতি নিজের প্রয়োজন আর অনুভব করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Name's Edge Falls",
          "bn": "নামটির সীমানা কোথায়"
        },
        "p": [
          {
            "en": "The commentators consulted do not all draw the word's edge in the same place. Al-Baghawi glosses at-taghin with a single word, the disbelievers, and the Muyassar says the same. Ibn Kathir describes them as the defiant and disobedient who oppose the messengers. At-Tabari's definition, quoted above, rests on overstepping Allah's bounds in arrogance towards Him. These readings stay close together, and each ties the word to a stance taken against Allah or His messengers.",
            "bn": "যে তাফসীরগুলো দেখা হয়েছে, সেগুলো শব্দটির সীমানা সবাই একই জায়গায় টানে না। বাগাভী এক শব্দে আত-তাগীনের অর্থ বলেন: কাফিররা। মুয়াসসারও তাই বলে। ইবন কাসীরের বর্ণনায় তারা অবাধ্য নাফরমান, যারা রাসূলদের বিরোধিতা করে। তাবারীর সংজ্ঞা আগেই এসেছে: রবের প্রতি অহংকারে আল্লাহর সীমা ডিঙানো। এই পাঠগুলো কাছাকাছি থাকে। প্রত্যেকটি শব্দটাকে বাঁধে আল্লাহ বা তাঁর রাসূলদের বিরুদ্ধে নেওয়া এক অবস্থানের সঙ্গে।"
          },
          {
            "en": "Al-Qurtubi gives the widest statement: what is meant by at-taghin is whoever transgressed in his religion through kufr, or in his worldly life through zulm, wrongdoing. His sentence sets the two side by side with the word or. Ma'arif al-Qur'an reasons in the other direction, from the word itself. To exceed the limit in disobedience, it says, is possible only when a person gives up his faith; hence in this context the word refers to the disbelievers.",
            "bn": "সবচেয়ে প্রশস্ত বক্তব্য কুরতুবীর। তাঁর মতে আত-তাগীন বলতে বোঝায় সেই লোককে, যে দ্বীনের ব্যাপারে কুফরির মাধ্যমে সীমা ছাড়িয়েছে, অথবা দুনিয়ার ব্যাপারে জুলুমের মাধ্যমে। তাঁর বাক্যে দুটি কথা পাশাপাশি বসেছে, মাঝখানে শুধু একটা 'অথবা'। মাআরিফুল কুরআন যুক্তি টানে উল্টো দিক থেকে, শব্দটা থেকেই। তার কথা হলো, নাফরমানিতে সীমা ছাড়ানো তখনই সম্ভব, যখন মানুষ ঈমান ছেড়ে দেয়। তাই এ প্রসঙ্গে শব্দটা কাফিরদের বোঝায়।"
          },
          {
            "en": "Ma'arif then adds, citing al-Mazhari, that the word may also cover groups of Muslims who have left the limits of the Qur'an and Sunna without openly adopting kufr. So the sources give a narrower reading, the disbelievers, and wider ones that reach worldly wrongdoing or deviation short of open kufr. The verse's own continuation, in 78:27 and 78:28, describes the people meant as those who expected no reckoning and denied Allah's signs. This article reports the readings and settles none of them.",
            "bn": "এরপর মাআরিফুল কুরআন মাযহারীর বরাতে যোগ করে, শব্দটা সেই মুসলিম দলগুলোকেও বোঝাতে পারে, যারা খোলাখুলি কুফরি না করলেও কুরআন ও সুন্নাহর সীমা ছেড়ে বেরিয়ে গেছে। তাহলে সূত্রগুলোতে একটা সংকীর্ণ পাঠ আছে, কাফিররা। আর আছে প্রশস্ত পাঠ, যা দুনিয়াবি জুলুম কিংবা প্রকাশ্য কুফরের নিচের পথভ্রষ্টতা পর্যন্ত পৌঁছায়। আয়াতের নিজের ধারাবাহিকতায়, ৭৮:২৭ ও ৭৮:২৮-এ, এই লোকদের বর্ণনা আছে: তারা কোনো হিসাবের আশা করত না, আর আল্লাহর নিদর্শনগুলোকে মিথ্যা বলেছিল। এই প্রবন্ধ পাঠগুলো তুলে ধরে, কোনোটির পক্ষে রায় দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Built on a Verb of Returning",
          "bn": "আবা, ইয়াউবু: সে ফিরে এল"
        },
        "p": [
          {
            "en": "Ma'ab is built on a verb of returning. Al-Qurtubi defines al-ma'ab as al-marji', the place of return, meaning a place they return to, and cites the usage behind it: one says aba ya'ubu awbatan when a person has come back. Al-Baghawi gives the same gloss in almost the same words, a place of return that they return to. Both treat the word as a noun of place: not the act of coming back, but the spot where the coming back ends.",
            "bn": "মাআব শব্দের ভিত্তি ফিরে আসার একটি ক্রিয়া। কুরতুবী আল-মাআবের অর্থ বলেন আল-মারজি', অর্থাৎ ফেরার জায়গা, যেখানে তারা ফিরে যায়। এর পেছনের ব্যবহারটাও তিনি উল্লেখ করেন: কেউ ফিরে এলে আরবরা বলে, আবা ইয়াউবু আওবাতান। বাগাভী প্রায় হুবহু একই ব্যাখ্যা দেন: ফেরার জায়গা, যেখানে তারা ফিরে যায়। দুজনেই শব্দটাকে স্থানবাচক বিশেষ্য হিসেবে নেন। ফিরে আসার কাজটা নয়, বরং সেই জায়গা, যেখানে গিয়ে ফেরা শেষ হয়।"
          },
          {
            "en": "At-Tabari gathers several words around it. Jahannam, he says, was for them a manzil, a lodging, and a marji', a place of return they come back to, and a masir, a destination they arrive at and dwell in. He adds that the people of interpretation said the like, and gives two early glosses. Through Bishr, from Yazid, from Sa'id, Qatada says the word means a lodging and a shelter. Through Ibn Humayd, from Mihran, Sufyan says a place of return and a lodging.",
            "bn": "তাবারী শব্দটির চারপাশে কয়েকটি শব্দ জড়ো করেন। তাঁর ভাষায়, জাহান্নাম তাদের জন্য মানযিল, অর্থাৎ অবস্থানের জায়গা। মারজি', যেখানে তারা ফিরে আসে। আর মাসীর, যে গন্তব্যে পৌঁছে তারা বাস করে। তিনি জানান, তাফসীরবিদেরাও এমনই বলেছেন, এবং প্রথম যুগের দুটি ব্যাখ্যা আনেন। বিশর, ইয়াযীদ ও সাঈদের সূত্রে কাতাদা বলেন, শব্দটির অর্থ অবস্থানস্থল ও আশ্রয়। ইবন হুমাইদ ও মিহরানের সূত্রে সুফিয়ান বলেন, ফেরার জায়গা ও অবস্থানস্থল।"
          },
          {
            "en": "Al-Qurtubi relays Qatada's gloss as well: a shelter and a lodging. The two early glosses share manzil, a place where a traveller alights and stays, and differ in their other word. Ma'wa, Qatada's word, is the very word the next surah uses for the end of whoever transgressed: in 79:37 to 79:39, as for whoever transgressed and preferred the life of this world, the Hellfire will be his refuge. The verb there, tagha, is the verb behind at-taghin here.",
            "bn": "কুরতুবীও কাতাদার ব্যাখ্যা উদ্ধৃত করেন: আশ্রয় ও অবস্থানস্থল। প্রথম যুগের দুই ব্যাখ্যায় মানযিল শব্দটা মিলে যায়, মানে যেখানে নেমে থেকে যাওয়া হয়। তফাত শুধু অন্য শব্দটায়। কাতাদার শব্দ মা'ওয়া, আর পরের সূরা সীমালঙ্ঘনকারীর পরিণাম বোঝাতে এই শব্দটাই ব্যবহার করেছে। ৭৯:৩৭ থেকে ৭৯:৩৯ পর্যন্ত বলা হয়েছে: যে সীমালঙ্ঘন করেছে আর দুনিয়ার জীবনকে প্রাধান্য দিয়েছে, জাহান্নামই হবে তার আশ্রয়। সেখানকার ক্রিয়া তাগা, আর এখানকার আত-তাগীন শব্দটি এসেছে সেই ক্রিয়া থেকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Hospitality Turned Inside Out",
          "bn": "আগে থেকে সাজানো আপ্যায়ন"
        },
        "p": [
          {
            "en": "Ibn Kathir's Arabic gloss lines up four nouns for ma'ab: marji', a place of return; mutaqallab, from a root of turning; masir, a final destination; and nuzul. The abridged English edition renders the set as a place of return, final destination, final outcome and residence. The last word, nuzul, is the Arabic for what is made ready for someone who arrives: a lodging, and the hospitality set before a guest. It is a word of welcome, placed here at the end of a description of the Fire.",
            "bn": "মাআবের ব্যাখ্যায় ইবন কাসীরের আরবি তাফসীর চারটি বিশেষ্য সাজিয়ে দেয়। মারজি', ফেরার জায়গা। মুতাকাল্লাব, যার মূলে আছে ঘোরা বা ফেরার অর্থ। মাসীর, শেষ গন্তব্য। আর নুযুল। সংক্ষিপ্ত ইংরেজি সংস্করণে চারটির অনুবাদ: ফেরার জায়গা, শেষ গন্তব্য, শেষ পরিণতি ও বাসস্থান। শেষ শব্দ নুযুল আরবিতে বোঝায় আগন্তুকের জন্য যা প্রস্তুত রাখা হয়, অর্থাৎ থাকার জায়গা আর মেহমানের সামনে সাজানো আপ্যায়ন। শব্দটা স্বাগত জানানোর, অথচ এখানে তা বসেছে আগুনের বর্ণনার শেষে।"
          },
          {
            "en": "The Qur'an itself uses nuzul of Hell. In 18:102 Allah says He has prepared Jahannam for the disbelievers as a lodging. In Surat al-Waqi'ah, after the trees of zaqqum in 56:52 and the scalding water in 56:54, comes 56:56: that is their accommodation on the Day of Recompense. Read beside those verses, the word nuzul carries a grim reversal of hospitality. The guest has arrived, the place has been readied long before, and what is served is the Fire.",
            "bn": "কুরআন নিজেই জাহান্নামের বেলায় নুযুল শব্দ ব্যবহার করেছে। ১৮:১০২-এ আল্লাহ বলেন, তিনি কাফিরদের মেহমানদারির জন্য জাহান্নাম প্রস্তুত করে রেখেছেন। সূরা আল-ওয়াকিআয় ৫৬:৫২-এ যাক্কুম গাছ, ৫৬:৫৪-এ ফুটন্ত পানির পর আসে ৫৬:৫৬: প্রতিফল দিবসে এই হবে তাদের আপ্যায়ন। এই আয়াতগুলোর পাশে রেখে পড়লে নুযুল শব্দটা আতিথেয়তার এক ভয়াবহ উল্টো ছবি তুলে ধরে। মেহমান এসে পৌঁছেছে, জায়গা বহু আগে থেকেই তৈরি। আর পরিবেশন করা হচ্ছে আগুন।"
          },
          {
            "en": "As-Sa'di's word is mathwa, a dwelling where one stays. The Qur'an uses it of Hell in 39:60, is there not in Hell a residence for the arrogant, and in 16:29 and 39:72, wretched is the residence of the arrogant. Arrogance is also the word at-Tabari reached for when he defined at-taghin: overstepping Allah's bounds istikbaran, in arrogance. He does not draw this connection on this verse. It is simply that the Qur'an's words for the Fire keep meeting the same trait.",
            "bn": "সা'দীর শব্দ মাসওয়া, অর্থাৎ যেখানে থেকে যাওয়া হয় সেই আবাস। কুরআন জাহান্নামের বেলায় শব্দটা ব্যবহার করেছে ৩৯:৬০-এ: অহংকারীদের আবাসস্থল কি জাহান্নামে নয়? আর ১৬:২৯ ও ৩৯:৭২-এ: অহংকারীদের আবাসস্থল কতই না নিকৃষ্ট! আত-তাগীনের সংজ্ঞা দিতে গিয়ে তাবারীও এই অহংকারের কথাই এনেছিলেন: ইস্তিকবারান, অহংকারবশত আল্লাহর সীমা ডিঙানো। এই আয়াতের আলোচনায় তিনি এ যোগসূত্র টানেননি। ব্যাপারটা শুধু এই যে, আগুনের জন্য কুরআনের শব্দগুলো বারবার একই স্বভাবের সঙ্গে গিয়ে মেলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Good Return, Evil Return",
          "bn": "উত্তম ফেরা, নিকৃষ্ট ফেরা"
        },
        "p": [
          {
            "en": "Elsewhere the same noun takes an adjective that says which return is meant. 38:55 joins this verse's two words: indeed for the transgressors is an evil place of return. Six verses earlier, 38:49 uses the same construction of the righteous: indeed for the muttaqin is a good place of return. 13:29 promises those who believe and do righteous deeds a good state and a good return, and 3:14, after listing what people love in this world, closes: but Allah has with Him the best return.",
            "bn": "অন্য জায়গায় একই বিশেষ্যের সঙ্গে একটা বিশেষণ যুক্ত হয়, যা বলে দেয় কোন ফেরার কথা হচ্ছে। ৩৮:৫৫-এ এই আয়াতের দুই শব্দ একসঙ্গে এসেছে: নিশ্চয়ই সীমালঙ্ঘনকারীদের জন্য আছে নিকৃষ্ট প্রত্যাবর্তনস্থল। তার ছয়টি আয়াত আগে, ৩৮:৪৯-এ, একই গঠনে মুত্তাকীদের কথা: তাদের জন্য আছে উত্তম প্রত্যাবর্তনস্থল। ১৩:২৯ ঈমান এনে নেক আমলকারীদের জন্য সৌভাগ্য আর উত্তম পরিণামের ওয়াদা দেয়। আর ৩:১৪ দুনিয়ার যত প্রিয় জিনিসের তালিকা দিয়ে শেষে বলে: আল্লাহর কাছেই আছে উত্তম আশ্রয়স্থল।"
          },
          {
            "en": "So ma'ab is not in itself a word of punishment. It is a word of destination, paired with good or evil according to who arrives. In 78:22 it stands bare, and the verses around it give it its character. The surah then uses it a second time, seventeen verses later, in 78:39: that is the True Day, so whoever wills may take to his Lord a way of return. The commentators consulted here do not link the two; the link is the Qur'an's own repetition of the word.",
            "bn": "অর্থাৎ মাআব নিজে শাস্তির শব্দ নয়। এটা গন্তব্যের শব্দ। কে পৌঁছাচ্ছে, তার ওপর নির্ভর করে এর সঙ্গে ভালো বা মন্দ জোড়া লাগে। ৭৮:২২-এ শব্দটা একা দাঁড়িয়ে, আশপাশের আয়াতগুলোই একে চেহারা দেয়। সূরাটি সতেরো আয়াত পরে, ৭৮:৩৯-এ, শব্দটা দ্বিতীয়বার আনে: এ দিনটি সত্য, অতএব যার ইচ্ছা, সে তার রবের দিকে ফেরার পথ ধরুক। এখানে দেখা তাফসীরগুলো দুটিকে জোড়েনি। যোগসূত্রটা কুরআনের নিজেরই, একই শব্দের পুনরাবৃত্তিতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Crossed by All, Home to Some",
          "bn": "পারাপার সবার, ঠিকানা কারও কারও"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an reads 78:21 and 78:22 together and draws a distinction from them. Their combined sense, it says, is that the bridge of Hell is set in ambush for all, the good and the bad, who will have to go over it; but Hell is the abode of the rebellious. On this reading the first verse speaks of a passage that everyone faces, and the second of a dwelling where only some remain. Ma'arif attaches no narration to this point in the passage consulted.",
            "bn": "মাআরিফুল কুরআন ৭৮:২১ ও ৭৮:২২ একসঙ্গে পড়ে দুইয়ের মধ্যে একটা পার্থক্য টানে। তার কথা, দুই আয়াতের সম্মিলিত অর্থ হলো: জাহান্নামের সেতু ভালো-মন্দ সবার জন্য ওঁৎ পেতে আছে, সবাইকেই তা পার হতে হবে। কিন্তু জাহান্নাম ঠিকানা কেবল বিদ্রোহীদের। এই পাঠে প্রথম আয়াত এমন এক পারাপারের কথা বলে, যার মুখোমুখি সবাই হবে। দ্বিতীয়টি বলে এমন আবাসের কথা, যেখানে থেকে যাবে কেবল কিছু মানুষ। এখানে দেখা অংশে মাআরিফ এ কথার সঙ্গে কোনো বর্ণনা জুড়ে দেয়নি।"
          },
          {
            "en": "No hadith is attached to this verse in any of the tafsirs fetched for it, and none is quoted here. Ibn Kathir's grouped treatment of 78:17 to 78:26 does carry a narration from al-Bukhari, but it concerns 78:18 and the interval between the two blowings of the Horn, not the place of return. The verse's meaning in these sources rests on the Arabic words, on the early glosses of Qatada and Sufyan, and on how the verse is read with its neighbours.",
            "bn": "এই আয়াতের জন্য যে তাফসীরগুলো আনা হয়েছে, তার কোনোটিতেই এর সঙ্গে কোনো হাদীস যুক্ত নেই, তাই এখানে কোনো হাদীস উদ্ধৃত হয়নি। ৭৮:১৭ থেকে ৭৮:২৬ পর্যন্ত ইবন কাসীরের একত্র আলোচনায় বুখারীর একটি বর্ণনা আছে বটে, কিন্তু তা ৭৮:১৮ নিয়ে, শিঙ্গার দুই ফুঁকের মাঝের সময় নিয়ে, ফেরার ঠিকানা নিয়ে নয়। এই সূত্রগুলোতে আয়াতের অর্থ দাঁড়িয়ে আছে আরবি শব্দের ওপর, কাতাদা ও সুফিয়ানের প্রথম যুগের ব্যাখ্যার ওপর, আর পাশের আয়াতগুলোর সঙ্গে মিলিয়ে পড়ার ওপর।"
          },
          {
            "en": "One thing must be said plainly. The verse describes at-taghin and what awaits them, and it licenses nothing against any living person or community. It hands no reader a list of names and no right to assign anyone to the Fire, whether a non-Muslim neighbour or a Muslim whose views one rejects. The commentators' own differences over how far the name reaches should be enough to check that confidence. Each person's end is with Allah, and the verse addresses the reader's own steps first.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। আয়াতটি আত-তাগীন আর তাদের জন্য অপেক্ষমাণ পরিণামের বর্ণনা দেয়। এটি কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। কোনো পাঠকের হাতে নামের তালিকা ধরিয়ে দেয় না, কাউকে জাহান্নামে পাঠানোর অধিকারও দেয় না। সে অমুসলিম প্রতিবেশী হোক, কিংবা এমন মুসলিম, যার মত আপনি মানেন না। নামটি কত দূর পৌঁছায়, তা নিয়ে তাফসীরকারদের নিজেদের মতভেদই এমন আত্মবিশ্বাস থামানোর জন্য যথেষ্ট। প্রত্যেকের পরিণাম আল্লাহর হাতে। আয়াতটি আগে পাঠকের নিজের পদক্ষেপের দিকেই আঙুল তোলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Setting the Direction Now",
          "bn": "দিক ঠিক করার সময় এখনই"
        },
        "p": [
          {
            "en": "Between the waiting in 78:21 and the long stay in 78:23, this verse names the place and the people. The surah gives the reason in 78:27 and 78:28: they expected no reckoning, and they denied Allah's signs. The recompense, 78:26 says, is fitting. At-Tabari located the transgression in the world, in arrogance towards the Lord, and 96:6 and 96:7 name its seed, a person seeing himself as self-sufficient. The end described matches a road already walked.",
            "bn": "৭৮:২১-এর অপেক্ষা আর ৭৮:২৩-এর দীর্ঘ অবস্থানের মাঝখানে এই আয়াত জায়গার নাম বলে, মানুষগুলোর পরিচয়ও দেয়। কারণটা সূরা জানায় ৭৮:২৭ ও ৭৮:২৮-এ: তারা হিসাবের আশা করত না, আর আল্লাহর নিদর্শনগুলোকে মিথ্যা বলত। ৭৮:২৬ বলে, প্রতিফলটা উপযুক্ত। তাবারী সীমালঙ্ঘনকে রেখেছিলেন দুনিয়াতে, রবের প্রতি অহংকারে। আর ৯৬:৬ ও ৯৬:৭ এর বীজের নাম বলে: নিজেকে অভাবমুক্ত ভাবা। যে পরিণতির বর্ণনা এখানে, তা আগে থেকে হেঁটে আসা পথেরই শেষ মাথা।"
          },
          {
            "en": "So the questions are practical. Where have I stopped feeling my need of Allah? Which limit do I now cross without noticing? Which wrong to another person have I made ordinary? None of these is yet a ma'ab; each is still a step, and steps can turn. The surah does not leave the word with the Fire. It offers it again in 78:39 as a return anyone may take to their Lord, and that return is open only while there is still time to choose it.",
            "bn": "তাই প্রশ্নগুলো একেবারে কাজের। কোথায় আমি আল্লাহর প্রতি নিজের প্রয়োজন টের পাওয়া বন্ধ করে দিয়েছি? কোন সীমা এখন টের না পেয়েই পেরিয়ে যাই? অন্যের ওপর কোন অন্যায়কে আমি স্বাভাবিক বানিয়ে ফেলেছি? এগুলোর কোনোটাই এখনো মাআব নয়। প্রত্যেকটা এখনো একটা পদক্ষেপ, আর পদক্ষেপের দিক ঘোরানো যায়। সূরাটি শব্দটাকে আগুনের কাছে ফেলে রাখে না। ৭৮:৩৯-এ আবার তা সামনে আনে, রবের দিকে এমন এক ফেরা হিসেবে, যা যে কেউ বেছে নিতে পারে। আর সে ফেরার দরজা খোলা থাকে কেবল ততক্ষণ, যতক্ষণ বেছে নেওয়ার সময় আছে।"
          }
        ]
      }
    ]
  },
  "78:23": {
    "sections": [
      {
        "h": {
          "en": "Staying Where the Ambush Waits",
          "bn": "ওঁৎ পাতা ঠিকানায় দীর্ঘ বাস"
        },
        "p": [
          {
            "en": "Labithina fiha ahqaba: remaining in it for ages. The verse is three Arabic words, and it completes a sentence begun two verses earlier. Hell has been lying in wait (78:21), a place of return for at-taghin, the transgressors (78:22), and now three words say how long they stay. Labithin means those who remain or tarry; fiha, in it, points back to Jahannam; ahqab is the plural of a noun for a long stretch of time. At-Tabari paraphrases plainly: these who transgressed in the world remain in Jahannam, staying in it ahqab.",
            "bn": "লাবিসীনা ফীহা আহকাবা: সেখানে তারা থাকবে যুগ যুগ ধরে। আরবিতে আয়াতটি মাত্র তিন শব্দের, আর দুই আয়াত আগে যে বাক্য শুরু হয়েছিল, এখানে এসে তা পূর্ণ হয়। জাহান্নাম ওঁৎ পেতে আছে (৭৮:২১), সীমালঙ্ঘনকারী আত-তাগীনদের ফেরার ঠিকানা হয়ে (৭৮:২২)। এবার তিনটি শব্দ জানায়, তারা সেখানে কতকাল থাকবে। লাবিসীন মানে যারা অবস্থান করে, থেকে যায়। ফীহা মানে তার ভেতরে, অর্থাৎ জাহান্নামে। আর আহকাব এমন এক বিশেষ্যের বহুবচন, যা দীর্ঘ সময়কে বোঝায়। তাবারী সহজ ভাষায় বলেন: দুনিয়ায় যারা সীমা ছাড়িয়েছিল, তারা জাহান্নামে থেকে যাবে, সেখানে অবস্থান করবে আহকাব জুড়ে।"
          },
          {
            "en": "The first word has two readings. At-Tabari reports lābithīn, with the long vowel, from most readers of Medina and Basra and some of Kufa, and labithīn, without it, from most Kufan readers. He judges the long form the more eloquent and better grounded in Arabic, yet says he does not disallow the other. Al-Baghawi names Hamza and Ya'qub for the short form; al-Qurtubi names Hamza and al-Kisa'i. Both call the two forms dialect variants, and al-Qurtubi adds a shade: the short form describes a person for whom staying has become his settled condition.",
            "bn": "প্রথম শব্দটির দুটি কিরাআত আছে। তাবারী জানান, মদীনা ও বসরার অধিকাংশ কারী এবং কুফার কয়েকজন পড়েছেন লা-বিসীন, দীর্ঘ স্বরে। আর কুফার অধিকাংশ কারী পড়েছেন লাবিসীন, দীর্ঘ স্বর ছাড়া। তাঁর বিচারে দীর্ঘ রূপটি বেশি প্রাঞ্জল, আরবি ব্যাকরণেও বেশি মজবুত। তবু অন্য পাঠটিকে তিনি অবৈধ বলেননি। ছোট রূপটির কারী হিসেবে বাগাভী নাম নেন হামযা ও ইয়াকুবের, কুরতুবী নাম নেন হামযা ও কিসাঈর। দুজনেই বলেন, এ দুটি আরবির দুই আঞ্চলিক রূপ। কুরতুবী একটু সূক্ষ্মতাও যোগ করেন: ছোট রূপটি বোঝায় সেই লোককে, থেকে যাওয়াটাই যার স্থায়ী অবস্থা হয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word for the Long Stretch",
          "bn": "দীর্ঘ কাল বোঝানোর শব্দ"
        },
        "p": [
          {
            "en": "Ibn Kathir glosses ahqab as the plural of huqb, and huqb as a period of time, then adds at once that the commentators differed over its measure. At-Tabari separates two related words. Hiqab is the plural of hiqba, as in a line of poetry about two companions who stayed together a hiqba of time, a line al-Qurtubi credits to Mutammim ibn Nuwayra. Ahqab is the plural of huqb, and at-Tabari points to the singular in 18:60, where Musa (AS) says aw amdiya huquba, or I will go on for a long stretch.",
            "bn": "ইবন কাসীর বলেন, আহকাব হলো হুকবের বহুবচন, আর হুকব মানে সময়ের একটা মেয়াদ। তারপরই যোগ করেন, এর পরিমাণ নিয়ে মুফাসসিরদের মধ্যে মতভেদ আছে। তাবারী কাছাকাছি দুটি শব্দকে আলাদা করেন। হিকাব হলো হিকবার বহুবচন, যেমন এক কবিতার চরণে দুই সঙ্গীর কথা আছে, যারা এক হিকবা কাল একসঙ্গে কাটিয়েছিল। কুরতুবী চরণটিকে মুতাম্মিম ইবন নুওয়াইরার বলে উল্লেখ করেন। আর আহকাব হলো হুকবের বহুবচন। একবচনটি তাবারী দেখান ১৮:৬০ আয়াতে, যেখানে মূসা (আঃ) বলেন: আও আমদিয়া হুকুবা, অথবা আমি দীর্ঘকাল চলতেই থাকব।"
          },
          {
            "en": "Ma'arif al-Qur'an gives the singular as hiqbah and the meaning as ages or a long time; on at-Tabari's distinction, that singular belongs with the other plural. Al-Qurtubi sets out the dictionary layer. Huqub, with two u-vowels, is dahr, an age, and ahqab are ages; hiqba, with an i, is a year. Huqb with a silent second letter he gives as eighty years, adding that more and less have been said. He also cites Qutrub: the huqb is a long age without limit. From the start the word pulls two ways: a measured span, or time without an edge.",
            "bn": "মাআরিফুল কুরআন একবচনটি লেখে হিকবাহ, আর অর্থ বলে যুগ বা দীর্ঘ সময়। তাবারীর পার্থক্য মানলে এ একবচন আসলে অন্য বহুবচনটির। কুরতুবী অভিধানের দিকটা খুলে বলেন। দুই পেশ দিয়ে হুকুব মানে দাহর, অর্থাৎ যুগ, আর আহকাব মানে যুগসমূহ। যের দিয়ে হিকবা মানে এক বছর। আর দ্বিতীয় অক্ষর সাকিন রেখে হুকব, তাঁর ভাষায়, আশি বছর, যদিও এর চেয়ে বেশি বা কম কথাও বলা হয়েছে। তিনি কুতরুবের কথাও আনেন: হুকব হলো সীমাহীন দীর্ঘ যুগ। শুরু থেকেই তাই শব্দটি দুই দিকে টানে। এক দিকে মাপা একটা মেয়াদ, অন্য দিকে কিনারাহীন সময়।"
          }
        ]
      },
      {
        "h": {
          "en": "Figures the Early Reports Give",
          "bn": "পূর্বসূরিদের দেওয়া নানা অঙ্ক"
        },
        "p": [
          {
            "en": "Several of the consulted books record numbers, and they do not agree. At-Tabari's chain has 'Ali ibn Abi Talib ask Hilal al-Hajari what they find the huqb to be in the revealed book; Hilal answers eighty years, each year twelve months, each month thirty days, each day a thousand years. At-Tabari carries eighty years from Abu Hurayra, Ibn 'Abbas and Sa'id ibn Jubayr, with a doubt marked in Sa'id's report over whether the day is a year or a thousand years. Qatada says it reached him that a huqb is eighty years of the years of the Hereafter.",
            "bn": "যে তাফসীরগুলো দেখা হয়েছে, তার কয়েকটিতে সংখ্যা আছে, আর সংখ্যাগুলো মেলে না। তাবারীর এক সনদে আলী ইবন আবী তালিব (রাঃ) হিলাল আল-হাজারীকে জিজ্ঞেস করেন, নাজিল হওয়া কিতাবে তোমরা হুকবের পরিমাণ কত পাও? হিলাল বলেন, আশি বছর। প্রতি বছরে ১২ মাস, প্রতি মাসে ৩০ দিন, আর প্রতিটি দিন হাজার বছরের। আশি বছরের কথা তাবারী আবূ হুরায়রা (রাঃ), ইবন আব্বাস (রাঃ) ও সাঈদ ইবন জুবাইর থেকেও আনেন। সাঈদের বর্ণনায় অবশ্য একটা সংশয় চিহ্নিত আছে: দিনটি এক বছরের, নাকি হাজার বছরের। কাতাদা বলেন, তাঁর কাছে খবর পৌঁছেছে যে হুকব হলো আখিরাতের হিসাবে আশি বছর।"
          },
          {
            "en": "Other figures sit beside these. Bashir ibn Ka'b says it reached him that a huqb is 300 years of 360 days, each day a thousand years. Ibn Kathir reports seventy years from al-Hasan and as-Suddi, and forty from 'Abdullah ibn 'Amr; al-Qurtubi gives the forty from Ibn 'Umar. Al-Baghawi reports seventeen thousand years from Muqatil ibn Hayyan. A long compound reckoning of 43 ahqab, each of seventy autumns, is credited to Mujahid by al-Baghawi and to al-Qurazi by al-Qurtubi. As-Suddi, in Ibn Kathir, counts 700 ahqab.",
            "bn": "এর পাশাপাশি আরও হিসাব আছে। বাশীর ইবন কা'ব বলেন, তিনি শুনেছেন হুকব ৩০০ বছর, প্রতি বছর ৩৬০ দিনের, আর প্রতিটি দিন হাজার বছরের। ইবন কাসীর হাসান ও সুদ্দী থেকে সত্তর বছরের কথা আনেন, আর আবদুল্লাহ ইবন আমর (রাঃ) থেকে চল্লিশ বছরের। কুরতুবী চল্লিশের কথাটি আনেন ইবন উমর (রাঃ) থেকে। বাগাভী মুকাতিল ইবন হাইয়ান থেকে আনেন সতেরো হাজার বছর। ৪৩ হুকবের একটা লম্বা গুণফলের হিসাবও আছে, প্রতিটি হুকব সত্তর শরৎকালের। বাগাভী এটিকে মুজাহিদের কথা বলেন, কুরতুবী বলেন কুরাযীর। আর ইবন কাসীরের বর্ণনায় সুদ্দী গোনেন ৭০০ হুকব।"
          },
          {
            "en": "Even one name can carry two numbers. In at-Tabari's two chains from al-Hasan, a single huqb is seventy thousand years; in the same report as Ibn Kathir quotes it, seventy years. Ma'arif al-Qur'an, citing Ibn Kathir, puts Abu Hurayra, Ibn 'Umar and Ibn 'Abbas at seventy, where Ibn Kathir's Arabic lists Abu Hurayra and Ibn 'Abbas with the eighty. As-Sa'di keeps it short: the ahqab are many, and a huqb, on what many commentators said, is eighty years. This article sets these figures side by side and chooses none of them.",
            "bn": "একই নামের সঙ্গে দুই রকম সংখ্যাও জুড়ে আছে। হাসান থেকে তাবারীর দুই সনদে এক হুকব সত্তর হাজার বছর। অথচ ইবন কাসীর যখন একই বর্ণনা উদ্ধৃত করেন, তাতে সত্তর বছর। মাআরিফুল কুরআন ইবন কাসীরের বরাতে আবূ হুরায়রা (রাঃ), ইবন উমর (রাঃ) ও ইবন আব্বাস (রাঃ)-এর মত বলে সত্তর বছর। কিন্তু ইবন কাসীরের আরবি পাঠে আবূ হুরায়রা ও ইবন আব্বাসের নাম আছে আশির তালিকায়। সা'দী অল্প কথায় সারেন: আহকাব অনেক, আর বহু মুফাসসিরের মতে এক হুকব আশি বছর। এ লেখা সংখ্যাগুলো পাশাপাশি রাখছে, কোনোটিকেই বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Age Following Another",
          "bn": "এক যুগের পিছে আরেক যুগ"
        },
        "p": [
          {
            "en": "Alongside the counting runs a reading that refuses to stop counting. Qatada, in at-Tabari, says ahqab is what has no break: whenever one huqb passes, another comes after it. Ar-Rabi' ibn Anas says no one knows the number of these ahqab except Allah. Al-Hasan, asked about the verse, says the ahqab have no count except eternity in the Fire, and in al-Baghawi he swears that Allah set no term for the people of the Fire: as one huqb passes another enters, then another, forever. The Muyassar paraphrases: ages following one another that do not end.",
            "bn": "গোনার পাশাপাশি আরেকটা ব্যাখ্যা চলে, যা গোনা থামাতে রাজি নয়। তাবারীর বর্ণনায় কাতাদা বলেন, আহকাব হলো যার কোনো ছেদ নেই। একটি হুকব পার হলে তার পরে আরেকটি হুকব আসে। রাবী ইবন আনাস বলেন, এই আহকাবের সংখ্যা আল্লাহ ছাড়া কেউ জানে না। হাসানকে আয়াতটি সম্পর্কে জিজ্ঞেস করা হলে তিনি বলেন, জাহান্নামে চিরকাল থাকা ছাড়া আহকাবের আর কোনো গণনা নেই। বাগাভীর বর্ণনায় তিনি কসম খেয়ে বলেন, জাহান্নামীদের জন্য আল্লাহ কোনো মেয়াদ রাখেননি। এক হুকব যায়, আরেকটা ঢোকে, তারপর আরেকটা, চিরকাল। মুয়াসসার সংক্ষেপে বলে: একের পর এক আসা যুগ, যা কখনো থামে না।"
          },
          {
            "en": "Al-Qurtubi argues the point from the language. The verse means the ages of the Hereafter, which have no end, much as people say the days of the Hereafter. It would mark a limit only if it said five ahqab or ten. The huqb, he says, was the farthest span the Arabs knew, so they were addressed in terms their minds could reach, as an idiom for perpetuity; others say ahqab was chosen over days because it weighs more heavily on hearts. He quotes Ibn Kaysan: ages with no final limit, as though the verse said forever.",
            "bn": "কুরতুবী ভাষা থেকেই যুক্তি দেন। আয়াতের মানে আখিরাতের যুগসমূহ, যার কোনো শেষ নেই, যেমন লোকে বলে আখিরাতের দিনগুলো। আয়াত যদি বলত পাঁচটি হুকব বা দশটি হুকব, তবেই সেখানে মেয়াদ বোঝাত। তাঁর মতে আরবদের জানা সবচেয়ে দূরের সময় ছিল হুকব। তাই তাদের বোধের নাগালে থাকা শব্দেই তাদের সম্বোধন করা হয়েছে। চিরকাল বোঝাতে এটা ছিল তাদের ভাষার এক বাগধারা। অন্যরা বলেন, দিনের বদলে আহকাব বলা হয়েছে, কারণ মনের উপর তার ভার বেশি। তিনি ইবন কাইসানের কথা আনেন: এমন যুগ যার কোনো শেষ সীমা নেই, যেন আয়াত বলছে চিরকাল।"
          },
          {
            "en": "Al-Qurtubi then weighs the figures themselves: they conflict, and fixing a duration for the stay would need a transmitted text that settles the question, which is not established from the Prophet ﷺ. Ma'arif al-Qur'an reaches a similar point: what the reports share is that a huqb is an extremely long time, and it quotes al-Baydawi's gloss of long periods following one another. Al-Baghawi adds a saying through as-Suddi and Murra from 'Abdullah: if the people of the Fire knew they would stay as long as the number of the world's pebbles, they would rejoice, and the people of the Garden would grieve.",
            "bn": "এরপর কুরতুবী সংখ্যাগুলোকেই মেপে দেখেন। তাঁর কথা, এগুলো পরস্পরবিরোধী। থাকার মেয়াদ বেঁধে দিতে হলে এমন বর্ণিত দলিল লাগবে যা প্রশ্নটার মীমাংসা করে দেয়, আর নবী ﷺ থেকে তেমন কিছু প্রমাণিত নয়। মাআরিফুল কুরআনও প্রায় একই জায়গায় পৌঁছায়: বর্ণনাগুলোর অভিন্ন কথা হলো, হুকব অত্যন্ত দীর্ঘ সময়। সেখানে বায়যাভীর ব্যাখ্যাও আছে: একের পর এক আসা দীর্ঘ মেয়াদ। বাগাভী সুদ্দী ও মুররার সূত্রে আবদুল্লাহর একটি উক্তি আনেন। জাহান্নামীরা যদি জানত যে তারা দুনিয়ার সব নুড়িপাথরের সংখ্যার সমান কাল থাকবে, তারা খুশি হতো। আর জান্নাতীরা একই কথা জানলে দুঃখ পেত।"
          }
        ]
      },
      {
        "h": {
          "en": "Ages of a Single Torment",
          "bn": "এক ধরনের আযাবের মেয়াদ"
        },
        "p": [
          {
            "en": "At-Tabari takes a further step. He agrees that Qatada and ar-Rabi' were right that these ahqab have no ending. Then he proposes that the verse may mean ahqab in one particular kind of punishment, the one the next verse goes on to name, after which other kinds follow. He cites 38:55 to 38:58, which uses the same two words as 78:22, at-taghin and ma'ab, and closes with others of its kind, in pairs. This reading, he says, is to him the closest to the meaning of the verse.",
            "bn": "তাবারী আরেক ধাপ এগোন। কাতাদা ও রাবী যে বলেছেন এই আহকাবের কোনো শেষ নেই, তিনি তা সঠিক মানেন। তারপর তিনি একটা সম্ভাবনা সামনে আনেন। আয়াতের আহকাব হয়তো নির্দিষ্ট এক ধরনের শাস্তির মেয়াদ, যার কথা পরের আয়াত বলবে। সে মেয়াদ ফুরোলে আসবে অন্য ধরনের শাস্তি। দলিল হিসেবে তিনি আনেন ৩৮:৫৫ থেকে ৩৮:৫৮ আয়াত। সেখানে ৭৮:২২-এর সেই দুটি শব্দই আছে, আত-তাগীন আর মাআব, আর শেষে আছে একই রকম আরও নানা জোড়া শাস্তির কথা। তাবারী বলেন, তাঁর কাছে এ ব্যাখ্যাই আয়াতের অর্থের সবচেয়ে কাছাকাছি।"
          },
          {
            "en": "Ibn Kathir summarises at-Tabari in an order worth noting: first this possibility of another kind of punishment, then the statement that the sound view is that the ahqab have no ending, as Qatada and ar-Rabi' said. Al-Qurtubi lists the reading under it has been said, and Ma'arif al-Qur'an presents it as a third interpretation held by a group of commentators. Read this way, the ahqab measure one stage of the punishment, not the whole stay. What that stage contains belongs to the next verses, and is left to them here.",
            "bn": "ইবন কাসীর তাবারীর কথা যে ক্রমে সাজান, সেটা লক্ষ করার মতো। প্রথমে অন্য ধরনের শাস্তির এই সম্ভাবনা। তারপর এই কথা যে সঠিক মত হলো, আহকাবের কোনো শেষ নেই, যেমন কাতাদা ও রাবী বলেছেন। কুরতুবী ব্যাখ্যাটি আনেন 'বলা হয়েছে' দিয়ে। মাআরিফুল কুরআন একে বলে একদল মুফাসসিরের তৃতীয় ব্যাখ্যা। এভাবে পড়লে আহকাব পুরো অবস্থানের মাপ নয়, শাস্তির একটি পর্যায়ের মাপ। সে পর্যায়ে কী আছে, তা পরের আয়াতগুলোর আলোচনা, তাই এখানে সে প্রসঙ্গ তোলা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Abrogated, or Narrowed?",
          "bn": "রহিত, নাকি সীমিত?"
        },
        "p": [
          {
            "en": "Two older opinions limit the verse in other ways. Muqatil ibn Hayyan held that it is abrogated by 78:30, so taste it, for We will only increase you in punishment; al-Baghawi explains his meaning as the count being lifted and eternity established. Al-Qurtubi gives the abrogation view from Ibn Zayd and Muqatil. At-Tabari rejects it outright: the verse is a report, and reports are not abrogated, since abrogation falls only on command and prohibition. Al-Qurtubi calls it far-fetched for the same reason where disbelievers are concerned, citing 7:40, the camel and the needle's eye.",
            "bn": "আরও দুটি পুরোনো মত আয়াতটিকে অন্যভাবে সীমিত করে। মুকাতিল ইবন হাইয়ান বলতেন, আয়াতটি রহিত হয়ে গেছে ৭৮:৩০ দিয়ে: অতএব স্বাদ নাও, আমি তোমাদের শাস্তিই কেবল বাড়াব। বাগাভী তাঁর কথার ব্যাখ্যা দেন এভাবে: সংখ্যা উঠে গেছে, চিরস্থায়িত্ব সাব্যস্ত হয়েছে। কুরতুবী রহিত হওয়ার মতটি আনেন ইবন যায়দ ও মুকাতিল থেকে। তাবারী সরাসরি তা নাকচ করেন। আয়াতটি সংবাদ, আর সংবাদ রহিত হয় না। রহিত হয় কেবল আদেশ ও নিষেধ। কাফেরদের ক্ষেত্রে কুরতুবীও একই কারণে মতটিকে দূরবর্তী বলেন, আর প্রমাণ দেন ৭:৪০ থেকে, সুইয়ের ছিদ্রে উট ঢোকার কথা।"
          },
          {
            "en": "Khalid ibn Ma'dan read the verse, together with 11:107, except what your Lord wills, as concerning the people of tawhid among the people of the qibla. At-Tabari answers that what Qatada and ar-Rabi' said is more correct. Al-Qurtubi allows a narrower version: the eternity is for the mushrikun, and the verse could be carried to sinning believers who leave the Fire after ahqab; for them, he says, abrogation is sound if it means specification. Ma'arif al-Qur'an says Ibn Kathir mentions this possibility, al-Qurtubi supports it and al-Mazhari adopts it.",
            "bn": "খালিদ ইবন মা'দান এ আয়াত আর ১১:১০৭ আয়াতের 'তবে তোমার রব যা চান' অংশটিকে বুঝেছেন কিবলার অনুসারী তাওহিদপন্থীদের ব্যাপারে। তাবারীর জবাব, কাতাদা ও রাবীর কথাই বেশি সঠিক। কুরতুবী একটা সংকীর্ণ রূপ মেনে নেন। চিরস্থায়িত্ব মুশরিকদের জন্য। তবে আয়াতটিকে সেই গুনাহগার মুমিনদের উপরও প্রয়োগ করা যায়, যারা আহকাবের পর জাহান্নাম থেকে বের হবে। তাদের বেলায়, তিনি বলেন, রহিত হওয়ার কথা ঠিক, যদি তার মানে হয় নির্দিষ্টকরণ। মাআরিফুল কুরআন জানায়, এ সম্ভাবনার কথা ইবন কাসীর উল্লেখ করেছেন, কুরতুবী সমর্থন করেছেন, আর মাযহারী গ্রহণ করেছেন।"
          },
          {
            "en": "Abu Hayyan, as Ma'arif al-Qur'an reports him, disputes this from the verses that follow: 78:27 and 78:28 describe people who expected no reckoning and denied Allah's signs outright, which does not fit believers. Ma'arif itself holds that the disbelievers are never released, citing the Qur'an's phrase khalidina fiha abadan, abiding in it forever, and claiming the consensus of the Ummah. Ibn Kathir's abridged English names the taghin as rejectors who oppose the Messengers. These positions are reported here as their holders' own, side by side, with no verdict added.",
            "bn": "মাআরিফুল কুরআনের বর্ণনায় আবূ হাইয়ান পরের আয়াত দিয়ে এর বিরোধিতা করেন। ৭৮:২৭ ও ৭৮:২৮ আয়াতে এমন লোকদের কথা, যারা কোনো হিসাবের আশা করত না আর আল্লাহর নিদর্শনগুলো পুরোপুরি অস্বীকার করেছিল। এ বর্ণনা মুমিনদের সঙ্গে মেলে না। মাআরিফুল কুরআন নিজে মনে করে, কাফেরদের কখনো মুক্তি দেওয়া হবে না। প্রমাণ হিসেবে আনে কুরআনের বাক্যাংশ খালিদীনা ফীহা আবাদা, সেখানে তারা চিরকাল থাকবে, আর দাবি করে উম্মাহর ইজমা। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে তাগীন হলো তারা, যারা রাসূলদের অস্বীকার করে আর তাঁদের বিরোধিতা করে। এ মতগুলো এখানে যার যার নিজের মত হিসেবেই পাশাপাশি রাখা হলো, কোনো রায় যোগ করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Narrations Left Unquoted",
          "bn": "যে বর্ণনাগুলো উদ্ধৃত হয়নি"
        },
        "p": [
          {
            "en": "Several narrations traced to the Prophet ﷺ on the length of a huqb, or of the stay, appear in these tafsirs. Ibn Kathir carries one through Ibn Abi Hatim from Abu Umama and calls it very munkar, saying that al-Qasim and the man who narrates from him, Ja'far ibn az-Zubayr, are both abandoned. Others come from Musnad al-Bazzar and, in al-Qurtubi, through ath-Tha'labi and al-Mahdawi. None could be confirmed for this article in a hadith collection, so none is quoted here, and no sound hadith attached to this verse was found.",
            "bn": "হুকবের দৈর্ঘ্য বা জাহান্নামে থাকার মেয়াদ নিয়ে নবী ﷺ-এর নামে কয়েকটি বর্ণনা এসব তাফসীরে আছে। ইবন কাসীর একটি আনেন ইবন আবী হাতিমের সূত্রে আবূ উমামা (রাঃ) থেকে, আর বলেন সেটি অত্যন্ত মুনকার। তাঁর কথা, কাসিম এবং তাঁর থেকে বর্ণনাকারী জা'ফর ইবন যুবাইর দুজনই পরিত্যক্ত। অন্যগুলো এসেছে মুসনাদ আল-বাযযার থেকে, আর কুরতুবীর কাছে সা'লাবী ও মাহদাভীর সূত্রে। এ লেখার জন্য কোনোটিই কোনো হাদিস সংকলনে যাচাই করা যায়নি। তাই কোনোটি এখানে উদ্ধৃত হয়নি। এ আয়াতের সঙ্গে যুক্ত কোনো সহীহ হাদিসও পাওয়া যায়নি।"
          },
          {
            "en": "A further point must be said plainly. The verse describes at-taghin, those who overstepped every bound and who, as 78:27 and 78:28 go on to say, denied Allah's signs. It speaks only of what it names, and it licenses nothing against any living person or community. It hands no reader a list of names, and nobody may assign another human being to these ages. Each person's end is with Allah. The commentators' own disagreement over who is meant should be enough to check any confidence about other people.",
            "bn": "আরেকটা কথা সোজাসুজি বলা দরকার। আয়াতটি আত-তাগীনদের কথা বলে, যারা সব সীমা ছাড়িয়ে গিয়েছিল। ৭৮:২৭ ও ৭৮:২৮ আয়াত জানায়, তারা আল্লাহর নিদর্শনগুলো অস্বীকার করেছিল। আয়াতটি কেবল সেটুকুই বর্ণনা করে, যা তার পাঠে আছে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু বলার বা করার অনুমতি এ আয়াত দেয় না। কোনো পাঠকের হাতে এটি নামের তালিকা তুলে দেয় না। অন্য কোনো মানুষকে এই যুগ যুগের ঠিকানায় পাঠিয়ে দেওয়ার অধিকারও কারও নেই। প্রত্যেকের শেষ পরিণতি আল্লাহর হাতে। আয়াতে কারা উদ্দেশ্য, তা নিয়ে মুফাসসিরদের নিজেদেরই মতভেদ আছে। অন্য মানুষ সম্পর্কে নিশ্চিত হয়ে কিছু বলার আগে থমকে দাঁড়াতে এটুকুই যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "Countable Days, Uncounted Ages",
          "bn": "গোনা দিন, অগণিত যুগ"
        },
        "p": [
          {
            "en": "What remains for the reader is the contrast the word sets up. Every human life is countable. Its years can be written down, and even when describing the ahqab, the early reports reached for years, months and days. Yet the verse itself names no number, and al-Qurtubi notes it would have said five or ten if it meant a fixed limit. The span on the far side is described in a word that defeats the counting mind. That leaves the countable span on this side as the span that can still be used.",
            "bn": "পাঠকের জন্য থেকে যায় শব্দটির দেখানো এক বৈপরীত্য। মানুষের জীবন গোনা যায়। তার বছরগুলো লিখে রাখা যায়। এমনকি আহকাবের বর্ণনা দিতে গিয়েও পূর্বসূরিদের বর্ণনাগুলো বছর, মাস আর দিনেরই আশ্রয় নিয়েছে। অথচ আয়াত নিজে কোনো সংখ্যা বলেনি। কুরতুবী মনে করিয়ে দেন, নির্দিষ্ট মেয়াদ বোঝালে আয়াত পাঁচটি বা দশটি হুকব বলত। ওপারের সময়টা বলা হয়েছে এমন শব্দে, যার সামনে গোনার বুদ্ধি হার মানে। তাহলে এপারের গোনা সময়টাই থাকে, যা এখনো কাজে লাগানো যায়।"
          },
          {
            "en": "So the verse returns a practical question. Which repentance have I been postponing on the assumption that time is plentiful? Which wrong done to another person am I leaving unrepaired, as though there will always be a later? The commentators' long arithmetic, whatever its worth, agrees with the verse on one thing: the stay is long beyond any easy reckoning. The time to act is the short, countable one we are in now, and the right place to apply a verse like this is to oneself, before anyone else.",
            "bn": "তাই আয়াতটি পাঠকের সামনে একটা বাস্তব প্রশ্ন রেখে যায়। সময় অঢেল আছে ভেবে কোন তওবাটা আমি পিছিয়ে রাখছি? কারও প্রতি করা কোন অন্যায়ের প্রতিকার না করে ফেলে রেখেছি, যেন পরে করার সময় সবসময়ই থাকবে? মুফাসসিরদের লম্বা হিসাবের মূল্য যা-ই হোক, এক জায়গায় তা আয়াতের সঙ্গে একমত: থাকার মেয়াদ সহজ কোনো হিসাবের অনেক বাইরে। কাজের সময় তো এই ছোট, গোনা সময়টাই, যার ভেতরে আমরা এখন আছি। আর এমন আয়াত অন্য কারও ওপর খাটানোর আগে খাটাতে হয় নিজের ওপর।"
          }
        ]
      }
    ]
  },
  "78:25": {
    "sections": [
      {
        "h": {
          "en": "An Exception That Gives Nothing",
          "bn": "যে ব্যতিক্রমে কিছুই মেলে না"
        },
        "p": [
          {
            "en": "Illa hamiman wa ghassaqa: except scalding water and ghassaq. The verse has three Arabic words, and the first carries the shape of the passage. The verse before, 78:24, has said that the transgressors will taste there neither coolness nor drink. Then an exception follows, and in ordinary speech an exception opens a door. Here it opens onto two things that make the lack worse, not better. The verse after, 78:26, gathers the whole into two words, jaza'an wifaqa: a recompense that fits.",
            "bn": "ইল্লা হামীমান ওয়া গাসসাকা: ফুটন্ত পানি আর গাসসাক ছাড়া। আরবিতে আয়াতটি মাত্র তিনটি শব্দের, আর গোটা অংশের গড়ন ধরা আছে প্রথম শব্দটিতেই। আগের আয়াত ৭৮:২৪ বলেছে, সীমালঙ্ঘনকারীরা সেখানে শীতলতাও পাবে না, পানীয়ও পাবে না। তারপর আসে একটা ব্যতিক্রম। সাধারণ কথায় ব্যতিক্রম মানে কোথাও একটা দরজা খোলা। কিন্তু এখানে সেই দরজা খোলে এমন দুটি জিনিসের দিকে, যা অভাবকে কমায় না, আরও বাড়ায়। পরের আয়াত ৭৮:২৬ পুরো ব্যাপারটাকে দুই শব্দে বেঁধে দেয়: জাযাআন ওয়িফাকা, মাপমতো প্রতিফল।"
          },
          {
            "en": "Much of what the commentators say about these two words has already been set out on 38:57, the only other verse that pairs hamim with ghassaq: the two recitations of ghassaq, the full range of its meanings, and how the scholars weigh them. That ground is not walked again here. This article stays with what the commentaries fetched for 78:25 itself say: how the exception is built, which lack each of the two things answers, and how at-Tabari draws the meanings of ghassaq together.",
            "bn": "এই দুই শব্দ নিয়ে তাফসীরকারদের অনেক কথা ৩৮:৫৭-এর আলোচনায় আগেই এসে গেছে। কুরআনে হামীম আর গাসসাক একসঙ্গে আছে কেবল ওই আয়াতে আর এখানে। গাসসাকের দুই রকম কিরাআত, এর অর্থের পুরো তালিকা, আর আলেমরা কোন অর্থকে কতটা ভারী মনে করেন, সবই সেখানে আছে। এখানে সে পথে আবার হাঁটা হবে না। এ লেখা থাকবে ৭৮:২৫-এর জন্য আনা তাফসীরগুলোর কথার মধ্যে: ব্যতিক্রমটা কীভাবে গড়া, দুটি জিনিস কোন অভাবের জবাবে এসেছে, আর তাবারী গাসসাকের অর্থগুলোকে কীভাবে এক জায়গায় আনেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Lack Each One Answers",
          "bn": "কোন অভাবের জবাবে কোনটি"
        },
        "p": [
          {
            "en": "Two things are denied in 78:24 and two are named in 78:25, and the commentators ask how they line up. Ibn Kathir reports Abu al-'Aliya: the hamim is excepted from the coolness, and the ghassaq from the drink. He adds that ar-Rabi' ibn Anas said the same, and the abridged English Ibn Kathir carries the pairing in the same form. On this reading the two verses run in parallel order, coolness then drink, hamim then ghassaq, so that the hottest of things stands exactly where coolness was refused.",
            "bn": "৭৮:২৪ আয়াতে দুটি জিনিস অস্বীকার করা হয়েছে, আর ৭৮:২৫ আয়াতে দুটি জিনিসের নাম এসেছে। তাফসীরকাররা প্রশ্ন তোলেন, কোনটা কোনটার সঙ্গে মেলে? ইবন কাসীর আবুল আলিয়ার কথা আনেন: শীতলতা থেকে ব্যতিক্রম হামীম, আর পানীয় থেকে ব্যতিক্রম গাসসাক। তিনি জানান, রাবী' ইবন আনাসও একই কথা বলেছেন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণেও জোড়াটা এভাবেই আছে। এ পাঠে দুই আয়াতের ক্রম পাশাপাশি চলে: আগে শীতলতা, পরে পানীয়; আগে হামীম, পরে গাসসাক। ফলে যেখানে শীতলতা চাওয়া হয়েছিল, ঠিক সেখানেই দাঁড়িয়ে যায় সবচেয়ে গরম জিনিসটি।"
          },
          {
            "en": "At-Tabari pairs them the other way. His paraphrase reads: they will taste there neither coolness nor drink, except hamim that has been boiled until its heat reached its end, and no coolness except ghassaq. On his wording the scalding water is the only drink and the ghassaq is the only coolness, which suits those early voices, met below, who make ghassaq a cold beyond bearing. The fetched commentaries do not set the two pairings against each other, and this article leaves both standing as they were given.",
            "bn": "তাবারী জোড়া মেলান উল্টো দিক থেকে। তাঁর ব্যাখ্যার ভাষা এমন: তারা সেখানে শীতলতা বা পানীয় কিছুই আস্বাদন করবে না, শুধু এমন হামীম ছাড়া যা ফুটিয়ে ফুটিয়ে উত্তাপের শেষ সীমায় নেওয়া হয়েছে; আর শীতলতা বলতে পাবে কেবল গাসসাক। তাঁর এ কথায় ফুটন্ত পানিই একমাত্র পানীয়, আর গাসসাকই একমাত্র শীতলতা। প্রথম যুগের যাঁরা গাসসাককে সহ্যের অতীত ঠান্ডা বলেছেন, তাঁদের কথার সঙ্গে এ পাঠ মিলে যায়; তাঁদের কথা নিচে আসছে। আনা তাফসীরগুলো দুই জোড়াকে মুখোমুখি দাঁড় করায়নি। এ লেখাও দুটোকেই যেমন বলা হয়েছে তেমন রেখে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Cut Off, or Standing In",
          "bn": "বিচ্ছিন্ন, নাকি বদলি"
        },
        "p": [
          {
            "en": "Al-Qurtubi asks what kind of exception this is, and his answer turns on one word in the verse before. For those who take bard in 78:24 to mean sleep, he says, the exception is munqati', cut off: what follows except is not of the same kind as what was denied, so the word works more like but. For those who take bard as coolness, hamim and ghassaq are a badal, a substitute put in the place of what was refused. The grammar of 78:25 is settled by how one reads 78:24.",
            "bn": "কুরতুবী জানতে চান, এ ব্যতিক্রম কোন ধরনের। তাঁর উত্তর ঝুলে আছে আগের আয়াতের একটি শব্দের উপর। যাঁরা ৭৮:২৪-এর 'বার্দ' শব্দের অর্থ ঘুম ধরেন, তাঁদের মতে এখানে ব্যতিক্রমটি মুনকাতি', মানে বিচ্ছিন্ন। 'ছাড়া'-র পরে যা আসে তা অস্বীকার করা জিনিসের জাতের নয়, তাই শব্দটা কাজ করে 'বরং'-এর মতো। আর যাঁরা 'বার্দ' মানে শীতলতা ধরেন, তাঁদের মতে হামীম আর গাসসাক বাদাল, অর্থাৎ যা দেওয়া হয়নি তার জায়গায় বসানো বদলি। ৭৮:২৫-এর ব্যাকরণ তাই ঠিক হয় ৭৮:২৪ কীভাবে পড়া হচ্ছে তা দিয়ে।"
          },
          {
            "en": "The sleep reading is carried by those who report it, not argued for by them. Ibn Kathir says Ibn Jarir mentions it with it was said, citing a line of verse by al-Kindi in which bard means drowsiness and sleep, and assigns it to no one. Ibn Kathir adds that Ibn Abi Hatim narrated it through as-Suddi from Murra at-Tayyib, that it is also transmitted from Mujahid, and that al-Baghawi reported it from Abu 'Ubayda and al-Kisa'i. The reading belongs to 78:24; here it bears only on the grammar.",
            "bn": "ঘুমের অর্থটা যাঁরা এনেছেন, তাঁরা তা বর্ণনা করেছেন, পক্ষে যুক্তি দাঁড় করাননি। ইবন কাসীর বলেন, ইবন জারীর 'বলা হয়' বলে কথাটি উল্লেখ করেছেন, সঙ্গে কিন্দীর একটি কবিতার পঙক্তি দিয়েছেন, যেখানে 'বার্দ' মানে তন্দ্রা ও ঘুম। কিন্তু কার মত, তা তিনি বলেননি। ইবন কাসীর আরও জানান, ইবন আবী হাতিম এটি সুদ্দীর সূত্রে মুররা আত-তাইয়িব থেকে বর্ণনা করেছেন, মুজাহিদ থেকেও এটি এসেছে, আর বাগাভী এটি আবু উবাইদা ও কিসাঈ থেকে উল্লেখ করেছেন। মতটির আসল জায়গা ৭৮:২৪। এখানে এর প্রভাব শুধু ব্যাকরণে।"
          }
        ]
      },
      {
        "h": {
          "en": "Heat Taken to Its Limit",
          "bn": "উত্তাপের শেষ সীমা"
        },
        "p": [
          {
            "en": "The first of the two raises little dispute. At-Tabari describes hamim as water boiled until its heat has reached its end, like al-muhl that roasts the faces, the words of 18:29. As-Sa'di calls it hot water that roasts their faces and cuts through their bowels, close to the wording of 47:15. Al-Qurtubi gives Abu 'Ubayda's plain gloss, hot water, and al-Muyassar says the same. Ma'arif al-Qur'an describes intensely boiling water that would burn the face brought near it and cut the organs it entered.",
            "bn": "দুটির মধ্যে প্রথমটি নিয়ে মতভেদ সামান্য। তাবারী বলেন, হামীম এমন পানি যা ফুটিয়ে উত্তাপের শেষ সীমায় নেওয়া হয়েছে। তা যেন 'মুহল', যা মুখমণ্ডল ঝলসে দেয়; কথাটি ১৮:২৯ আয়াতের। সা'দীর ভাষায়, এ গরম পানি তাদের মুখ ঝলসে দেয় আর নাড়িভুঁড়ি কেটে ফেলে, যা ৪৭:১৫ আয়াতের কথার খুব কাছাকাছি। কুরতুবী আবু উবাইদার সাদামাটা ব্যাখ্যা আনেন: গরম পানি। মুয়াসসারও তা-ই বলে। মাআরিফুল কুরআনের বর্ণনায় এ পানি এত ফুটন্ত যে মুখের কাছে আনলে মুখের মাংস পুড়ে যায়, আর পেটে গেলে ভেতরের অঙ্গ টুকরো টুকরো করে দেয়।"
          },
          {
            "en": "Al-Qurtubi adds a note from an-Nahhas on the root. The origin of hamim, an-Nahhas says, is hot water, and from it were drawn hammam, the bathhouse, and humma, fever, and the word yahmum in 56:43; what is meant by all of them is heat at its extreme. Ibn Zayd, in at-Tabari and al-Qurtubi, reads hamim differently, as the tears of their own eyes, gathered in trenches of the Fire in at-Tabari's wording and in pools in al-Qurtubi's, and given them to drink. That reading has its place in the article on 38:57.",
            "bn": "কুরতুবী শব্দমূল নিয়ে নাহহাসের একটি কথা যোগ করেন। নাহহাস বলেন, হামীমের মূল অর্থ গরম পানি। এখান থেকেই এসেছে 'হাম্মাম', গোসলখানা; 'হুম্মা', জ্বর; আর ৫৬:৪৩ আয়াতের 'ইয়াহমূম' শব্দটি। এদের সবগুলো দিয়েই বোঝানো হয় উত্তাপের চরম মাত্রা। ইবন যায়দ, তাবারী ও কুরতুবী দুজনের বর্ণনায়, হামীমকে পড়েন ভিন্নভাবে। তাঁর মতে এ হলো তাদেরই চোখের পানি, যা জমিয়ে তাদের পান করতে দেওয়া হয়। তাবারীর ভাষায় তা জমে জাহান্নামের খাদে, কুরতুবীর ভাষায় পুকুরে। এ মতের আলোচনা ৩৮:৫৭-এর লেখায় আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Discharge, Bitter Cold, Stench",
          "bn": "পুঁজ, তীব্র ঠান্ডা, দুর্গন্ধ"
        },
        "p": [
          {
            "en": "On ghassaq, at-Tabari says outright that the people of interpretation differed, and he sorts them into three groups. The first say it is what flowed from the pus of the people of Hell. 'Atiyya ibn Sa'd: what flows from their skins. 'Ikrima: what comes out of their eyes, of pus and blood. Ibrahim and Abu Razin: the washings of the people of the Fire, or in another report of the same words, what flows of their pus. Qatada: we used to be told it is what flows between his skin and his flesh. Sufyan, within the same list, adds: it reached me that it is what flows of their tears.",
            "bn": "গাসসাক নিয়ে তাবারী সোজাসুজি বলেন, ব্যাখ্যাকারদের মধ্যে মতভেদ হয়েছে। তিনি তাঁদের তিনটি দলে ভাগ করেন। প্রথম দলের মতে এ হলো জাহান্নামবাসীদের পুঁজ থেকে যা গড়িয়ে পড়ে। আতিয়্যা ইবন সা'দ বলেন: তাদের চামড়া থেকে যা ঝরে। ইকরিমা বলেন: তাদের চোখ থেকে যে পুঁজ আর রক্ত বের হয়। ইবরাহীম ও আবু রাযীন বলেন: জাহান্নামবাসীদের ধোয়ানি; একই কথার আরেক বর্ণনায়, তাদের পুঁজ থেকে যা গড়ায়। কাতাদা বলেন: আমাদের বলা হতো, গাসসাক হলো চামড়া আর মাংসের মাঝখান থেকে যা ঝরে। এই তালিকাতেই সুফিয়ান যোগ করেন: আমার কাছে পৌঁছেছে, এ হলো তাদের চোখের পানি থেকে যা গড়ায়।"
          },
          {
            "en": "The second group make it the zamharir, the bitter cold. At-Tabari reports this from Ibn Abbas (RA), and from Abu al-'Aliya and ar-Rabi'. Mujahid, in three chains: what they cannot bear to taste for its cold. Al-Baghawi gives Ibn Abbas (RA) the fuller wording: the zamharir that burns them with its cold. The third group make it the stinking. At-Tabari reports 'Abd Allah ibn Burayda: ghassaq is the stinking, and the word is Tukhari.",
            "bn": "দ্বিতীয় দলের মতে গাসসাক হলো যামহারীর, হাড়কাঁপানো ঠান্ডা। তাবারী এ মত বর্ণনা করেন ইবন আব্বাস (রাঃ) থেকে, আর আবুল আলিয়া ও রাবী' থেকে। মুজাহিদ তিনটি সূত্রে বলেন: এমন জিনিস, যার ঠান্ডার জন্য তারা তা মুখে নিতে পারে না। বাগাভী ইবন আব্বাস (রাঃ)-এর কথা আরেকটু পূর্ণ করে আনেন: এমন যামহারীর, যা তার ঠান্ডা দিয়ে তাদের পুড়িয়ে দেয়। তৃতীয় দলের মতে গাসসাক মানে দুর্গন্ধময়। তাবারী আবদুল্লাহ ইবন বুরাইদার কথা আনেন: গাসসাক মানে দুর্গন্ধযুক্ত, আর শব্দটি তুখারী ভাষার।"
          },
          {
            "en": "The other commentators mostly choose. Al-Qurtubi gives the pus and discharge of the people of the Fire first, and the zamharir only under it was said. As-Sa'di calls it the discharge of the people of the Fire, at the utmost of stench and loathsome to taste; al-Muyassar and Ma'arif al-Qur'an keep to discharge alone. Al-Qurtubi also notes that Hamza and al-Kisa'i read the word with the sin doubled, and refers back to Surah Sad, where 38:57 takes up the two recitations in full.",
            "bn": "অন্য তাফসীরকাররা সাধারণত একটি বেছে নেন। কুরতুবী আগে বলেন জাহান্নামবাসীদের পুঁজ ও রস, আর যামহারীরের কথা আনেন শুধু 'বলা হয়' বলে। সা'দীর মতে এ হলো জাহান্নামবাসীদের পুঁজ, যার দুর্গন্ধ চরমে আর স্বাদ ঘৃণ্য। মুয়াসসার আর মাআরিফুল কুরআন কেবল পুঁজের অর্থটাই রাখে। কুরতুবী আরও জানান, হামযা ও কিসাঈ শব্দটি পড়েছেন সীন হরফে তাশদীদ দিয়ে। এ নিয়ে তিনি পাঠককে সূরা সোয়াদে ফেরত পাঠান, যেখানে ৩৮:৫৭ আয়াতে দুই কিরাআতের পুরো আলোচনা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari Joins the Three",
          "bn": "তিন অর্থ এক সুতোয়"
        },
        "p": [
          {
            "en": "At-Tabari then gives his own view, and on this verse he does not simply pick one group. Ghassaq, he says, is of the pattern fa''al, from the Arab saying ghasaqat 'aynu fulan, when a man's eye runs with tears, and ghasaqa al-jurh, when a wound runs with pus. From the same root, he says, comes ghasiq in 113:3, the night when it settles: night that covers things, the point being its rush upon them like the rush of a flowing flood.",
            "bn": "এরপর তাবারী নিজের মত দেন, আর এ আয়াতে তিনি শুধু একটা দল বেছে নিয়ে থামেন না। তিনি বলেন, গাসসাক শব্দটি 'ফাআল' ছাঁচের। এর মূলে আরবদের কথা: 'গাসাকাত আইনু ফুলান', যখন কারও চোখ দিয়ে পানি গড়ায়; আর 'গাসাকাল জুরহ', যখন ক্ষত থেকে পুঁজ ঝরে। তাঁর মতে একই মূল থেকে এসেছে ১১৩:৩ আয়াতের 'গাসিক', রাত যখন নেমে আসে। রাত সবকিছু ঢেকে দেয়। আর বোঝানো হয়েছে তার ঝাঁপিয়ে পড়া, ঠিক যেভাবে গড়িয়ে আসা স্রোত সবকিছুর উপর আছড়ে পড়ে।"
          },
          {
            "en": "If ghassaq is a flowing thing, at-Tabari concludes, then what Allah has promised these people they will taste of drink in the Hereafter is the flow from the zamharir in Hell, which joins stench to the severity of its cold. He then raises an objection against himself: the zamharir is the utmost of cold, so how can it flow? His answer is that a cold which cannot be borne or endured belongs to the description of what flows from their bodies, of pus and discharge.",
            "bn": "তাবারীর সিদ্ধান্ত: গাসসাক যদি গড়িয়ে পড়া কিছু হয়, তবে আখিরাতে এ লোকদের যে পানীয় আস্বাদনের কথা আল্লাহ জানিয়েছেন, তা হলো জাহান্নামের যামহারীর থেকে গড়িয়ে আসা রস। তাতে প্রচণ্ড ঠান্ডার সঙ্গে মিশে আছে দুর্গন্ধ। এরপর তিনি নিজেই একটা আপত্তি তোলেন: যামহারীর তো ঠান্ডার শেষ সীমা, তা আবার গড়ায় কী করে? তাঁর উত্তর: যে ঠান্ডা সহ্য করা যায় না, বয়ে নেওয়া যায় না, সেটাই তাদের শরীর থেকে ঝরে পড়া পুঁজ আর রসের বৈশিষ্ট্য।"
          },
          {
            "en": "Ibn Kathir, in the Arabic text on this verse, reaches a similar joined picture by another road. Ghassaq, he says, is what gathers from the pus of the people of the Fire, their sweat, their tears and their wounds; it is cold beyond bearing for its cold, and not to be faced for its stench. He says he has already spoken on ghassaq in Surah Sad and will not repeat it, and asks Allah's protection from it. The single-sense readings above and these joined ones stand side by side.",
            "bn": "এ আয়াতে ইবন কাসীরের আরবি তাফসীরও অন্য পথে প্রায় একই রকম মেলানো ছবিতে পৌঁছায়। তিনি বলেন, গাসসাক হলো জাহান্নামবাসীদের পুঁজ, ঘাম, চোখের পানি আর ক্ষতের রস, যা এক জায়গায় জমে। এর ঠান্ডা এমন যে সহ্য করা যায় না, আর দুর্গন্ধ এমন যে সামনে দাঁড়ানো যায় না। তিনি জানান, গাসসাক নিয়ে সূরা সোয়াদে আগেই বলেছেন, তাই এখানে আর বলছেন না। সঙ্গে তিনি এ থেকে আল্লাহর আশ্রয় চান। ওপরের এক-অর্থের পাঠগুলো আর এই মেলানো পাঠগুলো পাশাপাশিই থাকছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Named, Then Set Aside",
          "bn": "উল্লেখ আছে, ভিত্তি নেই"
        },
        "p": [
          {
            "en": "Straight after his conclusion, at-Tabari carries a narration traced to the Prophet ﷺ from Abu Sa'id al-Khudri (RA) about ghassaq, through 'Abd Allah ibn al-Mubarak and Rishdin ibn Sa'd. At-Tirmidhi records a report on ghassaq from Abu Sa'id, traced to the Prophet ﷺ (2584), also through Ibn al-Mubarak and Rishdin. He himself says that he knows it only through Rishdin ibn Sa'd, that there is criticism of Rishdin, and that he has been spoken against for his memory. With that reservation from its own collector, it is mentioned here and nothing is built on it.",
            "bn": "নিজের সিদ্ধান্ত জানানোর ঠিক পরেই তাবারী গাসসাক নিয়ে একটি বর্ণনা আনেন, যা আবু সাঈদ খুদরী (রাঃ)-এর মাধ্যমে নবী ﷺ পর্যন্ত পৌঁছানো হয়েছে। এর সূত্রে আছেন আবদুল্লাহ ইবনুল মুবারক ও রিশদীন ইবন সা'দ। তিরমিযীও আবু সাঈদ (রাঃ) থেকে নবী ﷺ পর্যন্ত পৌঁছানো গাসসাক বিষয়ক একটি বর্ণনা এনেছেন (২৫৮৪), সেটিও ইবনুল মুবারক ও রিশদীনের সূত্রে। তিরমিযী নিজেই বলেন, এটি তিনি কেবল রিশদীন ইবন সা'দের সূত্রেই চেনেন, রিশদীনকে নিয়ে আপত্তি আছে, আর স্মৃতিশক্তির কারণে তাঁর সমালোচনা হয়েছে। সংকলকের নিজের এই আপত্তির কারণে বর্ণনাটির শুধু উল্লেখ থাকছে, এর উপর কিছু দাঁড় করানো হচ্ছে না।"
          },
          {
            "en": "At-Tabari also has a saying of 'Abd Allah ibn 'Amr (RA) describing ghassaq, which reaches him only by I was told, without naming who told him, and then through Ibn Lahi'a; it is the Companion's own speech, not a word of the Prophet ﷺ, and the article on 38:57 already gives it. None of the commentaries fetched for this verse attaches to it a hadith that its collector graded sound, and none gives an occasion of revelation. The verse is read in its place, within the passage running from 78:21 to 78:30.",
            "bn": "তাবারী গাসসাকের বর্ণনায় আবদুল্লাহ ইবন আমর (রাঃ)-এর একটি কথাও আনেন। তবে তা তাঁর কাছে পৌঁছেছে শুধু 'আমাকে বলা হয়েছে' বলে, কে বলেছেন তার নাম ছাড়া, আর তারপর ইবন লাহীআর সূত্রে। এটি সাহাবীর নিজের কথা, নবী ﷺ-এর বাণী নয়, আর ৩৮:৫৭-এর লেখায় এটি আগেই এসেছে। এ আয়াতের জন্য আনা কোনো তাফসীর এর সঙ্গে এমন কোনো হাদীস জোড়েনি, যাকে তার সংকলক সহীহ বলেছেন। কোনো শানে নুযূলও তারা দেয়নি। আয়াতটিকে তাই পড়তে হয় তার নিজের জায়গায়, ৭৮:২১ থেকে ৭৮:৩০ পর্যন্ত বর্ণনার ভেতরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Measured Against the Deeds",
          "bn": "আমলের মাপে মাপা"
        },
        "p": [
          {
            "en": "The next verse names what all this is: jaza'an wifaqa, a recompense in agreement. Ibn Kathir explains that what befalls them of this punishment accords with the evil deeds they used to do in this life, and says Mujahid, Qatada and others said so. Al-Muyassar, which treats 78:21 to 78:26 as one passage, calls it a just recompense, matching the deeds they used to do in the world. Then 78:27 and 78:28 give the reason: they did not expect a reckoning, and they denied Allah's signs outright.",
            "bn": "পরের আয়াত এর নাম দেয়: জাযাআন ওয়িফাকা, সামঞ্জস্যপূর্ণ প্রতিফল। ইবন কাসীর বুঝিয়ে বলেন, এই শাস্তির যা কিছু তাদের উপর আসবে, তা দুনিয়ায় তাদের করা মন্দ আমলের সঙ্গে মিলিয়ে। তিনি জানান, মুজাহিদ, কাতাদা ও অন্যরা এমনই বলেছেন। মুয়াসসার ৭৮:২১ থেকে ৭৮:২৬ আয়াতকে একটি অংশ ধরে একসঙ্গে ব্যাখ্যা করে, আর একে বলে ন্যায্য প্রতিফল, দুনিয়ায় তারা যা করত তার সঙ্গে মানানসই। এরপর ৭৮:২৭ ও ৭৮:২৮ আয়াত কারণটা জানিয়ে দেয়: তারা কোনো হিসাবের আশা করত না, আর আল্লাহর নিদর্শনগুলোকে পুরোপুরি অস্বীকার করেছিল।"
          },
          {
            "en": "This needs saying plainly. The verse describes the drink of at-taghin, the transgressors named in 78:22, whom 78:27 and 78:28 describe as deniers of the reckoning and of Allah's signs. It describes what it describes, and licenses nothing against any living person or community. It hands no reader a list of names, and gives no one the right to say who will taste these things. Each person's end is with Allah. The commentators' details are reported above only as far as they go, and nothing is added to them.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বলছে আত-তাগীনের পানীয়ের কথা, অর্থাৎ ৭৮:২২ আয়াতে যাদের সীমালঙ্ঘনকারী বলা হয়েছে, আর ৭৮:২৭ ও ৭৮:২৮ আয়াত যাদের বর্ণনা দেয় হিসাব আর আল্লাহর নিদর্শন অস্বীকারকারী হিসেবে। আয়াত যা বলে, শুধু তা-ই বলে। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। পাঠকের হাতে এটি কারও নামের তালিকা তুলে দেয় না, আর কে এসব আস্বাদন করবে তা বলার অধিকারও কাউকে দেয় না। প্রত্যেকের শেষ পরিণতি আল্লাহর হাতে। তাফসীরকারদের কথা এখানে ততটুকুই আনা হয়েছে, যতটুকু তাঁরা বলেছেন; এর সঙ্গে কিছু যোগ করা হয়নি।"
          },
          {
            "en": "What, then, does the verse leave a reader who is not there but here? The coolness and the drink that 78:24 withholds are the very things most of us take several times a day without a thought. To thank Allah for them is the first answer. The second is what 78:26 points to: if the recompense is cut to fit the deeds, the deeds can still be changed while hearing is still in this world. And at 78:31 the surah turns at once to the God-fearing and their attainment.",
            "bn": "তাহলে যে পাঠক সেখানে নয়, এখানে আছেন, তাঁর জন্য আয়াতটি কী রেখে যায়? ৭৮:২৪ আয়াত যে শীতলতা আর পানীয় থেকে বঞ্চিত করার কথা বলে, আমরা বেশিরভাগ মানুষ দিনে কয়েকবার তা পাই, কোনো ভাবনা ছাড়াই। এর জন্য আল্লাহর শুকরিয়া আদায় করা প্রথম জবাব। দ্বিতীয় জবাবের দিকে ইশারা করে ৭৮:২৬: প্রতিফল যদি আমলের মাপে কাটা হয়, তবে এই দুনিয়ায় সতর্কবাণী শোনার সময় থাকতেই আমল বদলানো যায়। আর ৭৮:৩১ আয়াতে সূরাটি সঙ্গে সঙ্গে ফিরে যায় মুত্তাকীদের দিকে, তাদের সাফল্যের কথায়।"
          }
        ]
      }
    ]
  },
  "78:28": {
    "sections": [
      {
        "h": {
          "en": "The Second Half of a Reason",
          "bn": "কারণের দ্বিতীয় অর্ধেক"
        },
        "p": [
          {
            "en": "Wa kadhdhabu bi-ayatina kidhdhaba: and they denied Our signs with a thorough denying. The verse is three Arabic words: a verb, its object, and a noun built from the same root as the verb. It follows the description of the Fire prepared for the transgressors in 78:21 to 78:26, and comes straight after 78:27, which says they were not expecting a reckoning. Together the two verses give the cause of what was described before them. The article on 78:25 has already traced that link, so it is only noted here.",
            "bn": "ওয়া কাযযাবু বিআয়াতিনা কিযযাবা: আর তারা আমার নিদর্শনগুলোকে অস্বীকার করেছিল, পুরোপুরি অস্বীকার। আয়াতটি মাত্র তিনটি আরবি শব্দ: একটি ক্রিয়া, তার কর্ম, আর একই ধাতু থেকে গড়া একটি শব্দ। ৭৮:২১ থেকে ৭৮:২৬ আয়াতে সীমালঙ্ঘনকারীদের জন্য প্রস্তুত জাহান্নামের বর্ণনা এসেছে। তার ঠিক পরে ৭৮:২৭ বলেছে, তারা কোনো হিসাবের আশা করত না। এ দুই আয়াত মিলে আগের বর্ণনার কারণ জানায়। ৭৮:২৫ আয়াতের প্রবন্ধে এই যোগসূত্র আগেই দেখানো হয়েছে, তাই এখানে শুধু মনে করিয়ে দেওয়া হলো।"
          },
          {
            "en": "The Muyassar reads 78:27 to 78:30 as a single passage. They did not fear the Day of Reckoning, it says, so they did not work for it; they denied what the messengers brought them, a denying; and everything was known and written in the Preserved Tablet. The verse at hand is therefore the second of two charges. The first concerns what the deniers expected, the second what they did with what reached them. The sections below look at both parts of the verse: the signs, and the unusual word for denying.",
            "bn": "মুয়াসসার ৭৮:২৭ থেকে ৭৮:৩০ পর্যন্ত এক সঙ্গে পড়ে। তার ভাষ্যে, তারা হিসাবের দিনকে ভয় করত না, তাই সেদিনের জন্য আমলও করেনি। রাসূলগণ যা নিয়ে এসেছিলেন, তা তারা অস্বীকার করেছিল। আর সবকিছু জানা আছে, লাওহে মাহফুজে লেখা আছে। তাহলে এ আয়াত দুই অভিযোগের দ্বিতীয়টি। প্রথমটি তাদের প্রত্যাশা নিয়ে। দ্বিতীয়টি, তাদের কাছে যা পৌঁছেছিল তার সঙ্গে তারা কী করেছিল। সামনের অংশগুলো আয়াতের দুই দিক দেখবে: নিদর্শন, আর অস্বীকারের জন্য বেছে নেওয়া ব্যতিক্রমী শব্দটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Proofs, or What Messengers Brought",
          "bn": "প্রমাণ, নাকি রাসূলদের আনা বার্তা"
        },
        "p": [
          {
            "en": "Bi-ayatina, Our signs: the commentators fill the word in along two lines. At-Tabari glosses it as hujajina wa adillatina, Our proofs and Our evidences, and Ibn Kathir uses the same pair, Allah's proofs and evidences to His creation. On this line the signs are arguments, things that show the truth to anyone who looks at them. Al-Qurtubi, al-Baghawi and the Muyassar take the other line. For them the signs are what came through the prophets: bi-ma ja'at bihi al-anbiya' in al-Qurtubi and al-Baghawi, and what the messengers brought in the Muyassar.",
            "bn": "বিআয়াতিনা, আমার নিদর্শনগুলো: তাফসীরকারেরা শব্দটির অর্থ দুই দিক থেকে খোলেন। তাবারী এর ব্যাখ্যা করেন হুজাজিনা ওয়া আদিল্লাতিনা, আমার প্রমাণ ও দলিল। ইবন কাসীরও একই জোড়া নেন: সৃষ্টির সামনে আল্লাহর প্রমাণ ও দলিল। এ ব্যাখ্যায় নিদর্শন মানে যুক্তি, যে তাকায় তাকেই যা সত্য দেখিয়ে দেয়। কুরতুবী, বাগাভী ও মুয়াসসার অন্য দিকে যান। তাঁদের কাছে নিদর্শন হলো নবীদের মাধ্যমে যা এসেছে। কুরতুবী ও বাগাভীর ভাষায় বিমা জাআত বিহিল আম্বিয়া, নবীগণ যা নিয়ে এসেছেন। মুয়াসসারের ভাষায়, রাসূলগণ যা এনেছেন।"
          },
          {
            "en": "Al-Qurtubi adds a second view, introduced with it is said: the books that We sent down. Ibn Kathir's wording sits between the two lines, since the proofs he names are those Allah revealed to His messengers. As-Sa'di does not define the word on its own; he says only that the bayyinat, the clear proofs, came to them. None of these commentators argues against another here. The texts read for this verse set the meanings side by side, and this article leaves them in that order without ranking them.",
            "bn": "কুরতুবী 'বলা হয়' কথাটি দিয়ে আরেকটি মত আনেন: আমি যেসব কিতাব নাযিল করেছি। ইবন কাসীরের ভাষ্য দুই দিকের মাঝামাঝি। কারণ যে প্রমাণের কথা তিনি বলেন, তা আল্লাহ নাযিল করেছেন তাঁর রাসূলদের উপর। সা'দী শব্দটির আলাদা সংজ্ঞা দেন না। তিনি শুধু বলেন, বাইয়িনাত, অর্থাৎ সুস্পষ্ট প্রমাণ তাদের কাছে এসেছিল। এখানে কোনো তাফসীরকার অন্যের মত খণ্ডন করেন না। এ আয়াতের জন্য পড়া তাফসীরগুলো অর্থগুলো পাশাপাশি রাখে, আর এ প্রবন্ধও কোনোটিকে আগে-পরে না সাজিয়ে সেভাবেই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Resisted, Not Merely Doubted",
          "bn": "সন্দেহ নয়, জেদি প্রতিরোধ"
        },
        "p": [
          {
            "en": "The commentators also say how the denying was done, and here they add to each other rather than differ. Ibn Kathir says the deniers met Allah's proofs with takdhib and mu'anada, rejection and obstinacy. As-Sa'di calls it a denial that was wadih and sarih, clear and open, and explains it in a short clause: the clear proofs came to them, and they resisted them. Al-Qurtubi glosses the verse as takdhiban kabiran, a great denying. At-Tabari's paraphrase is the plainest: these disbelievers denied Our proofs and evidences, a denying.",
            "bn": "অস্বীকারটা কেমন ছিল, তাফসীরকারেরা সেটাও বলেন। এখানে তাঁরা একে অন্যের কথায় যোগ করেন, বিরোধ করেন না। ইবন কাসীর বলেন, তারা আল্লাহর প্রমাণের মোকাবিলা করত তাকযীব ও মুআনাদা দিয়ে, অর্থাৎ অস্বীকার আর জেদ দিয়ে। সা'দী একে বলেন ওয়াদিহ ও সারীহ অস্বীকার, স্পষ্ট ও খোলাখুলি। ব্যাখ্যা দেন ছোট্ট এক বাক্যে: সুস্পষ্ট প্রমাণ তাদের কাছে এসেছিল, আর তারা জেদ ধরে তা ঠেকিয়েছিল। কুরতুবী আয়াতের অর্থ করেন তাকযীবান কাবীরা, বড় অস্বীকার। তাবারীর ভাষ্য সবচেয়ে সরল: এই কাফিররা আমার প্রমাণ ও দলিল অস্বীকার করেছিল।"
          },
          {
            "en": "Put together, the sources describe something more than doubt. Doubt hesitates in front of a proof; obstinacy turns to face it and pushes back. As-Sa'di's clause makes the order explicit: first the proofs arrived, then the resistance. Nothing in these glosses says the deniers lacked evidence. The fault the verse names lies in the response, and the heavy noun at its end is where the commentators hear that the response was complete. The next two sections look at that noun closely, as the grammarians did.",
            "bn": "সব মিলিয়ে উৎসগুলো সন্দেহের চেয়ে বেশি কিছুর ছবি আঁকে। সন্দেহ প্রমাণের সামনে থমকে দাঁড়ায়। জেদ প্রমাণের মুখোমুখি হয়ে উল্টো ধাক্কা দেয়। সা'দীর বাক্যে ক্রমটা পরিষ্কার: আগে প্রমাণ এসেছে, তারপর প্রতিরোধ। এসব ব্যাখ্যার কোথাও বলা নেই যে তাদের কাছে প্রমাণের অভাব ছিল। আয়াত যে দোষের কথা বলে, তা তাদের সাড়া দেওয়ার ধরনে। আর শেষের ভারী শব্দটি থেকেই তাফসীরকারেরা বোঝেন, সেই সাড়া ছিল পুরোদস্তুর। পরের দুই অংশ ব্যাকরণবিদদের মতো করে ওই শব্দটিকে কাছ থেকে দেখবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Noun Off the Usual Pattern",
          "bn": "চেনা ছাঁচের বাইরের শব্দ"
        },
        "p": [
          {
            "en": "The usual verbal noun of kadhdhaba, to call something a lie, is takdhib, and most of the commentators use that word to paraphrase the verse. The Qur'an instead has kidhdhab: an i after the first letter, a doubled dhal, then a long a. At-Tabari notes the choice directly: the verse says kidhdhaban and not takdhiban, giving the verb a verbal noun of its own. Ibn Kathir puts it in a few words: kidhdhab means takdhib, and it is a masdar min ghayr al-fi'l, a verbal noun that does not follow its verb's ordinary pattern.",
            "bn": "কাযযাবা, অর্থাৎ কোনো কিছুকে মিথ্যা বলা, এই ক্রিয়ার সাধারণ মাসদার হলো তাকযীব। বেশির ভাগ তাফসীরকার আয়াতের ব্যাখ্যায় এই শব্দটিই ব্যবহার করেন। অথচ কুরআনে এসেছে কিযযাব: প্রথম অক্ষরে যের, যাল দ্বিত্ব, তারপর দীর্ঘ আ। তাবারী বিষয়টি সরাসরি উল্লেখ করেন: আয়াতে কিযযাবান বলা হয়েছে, তাকযীবান নয়, আর এভাবে ক্রিয়াটিকে তার নিজস্ব মাসদার দেওয়া হয়েছে। ইবন কাসীর অল্প কথায় বলেন: কিযযাব মানে তাকযীব, আর এটি মাসদার মিন গাইরিল ফি'ল, অর্থাৎ এমন মাসদার যা ক্রিয়ার চেনা ছাঁচ মেনে গড়া নয়।"
          },
          {
            "en": "At-Tabari then reports how a Basran grammarian explained the form. The verb kadhdhaba has four letters, the doubled dhal counted as two. This grammarian said it was treated like verbs of the pattern af'altu, whose verbal noun is if'al, and so its noun was built to match that pattern's number of letters. By the same measure, he said, one says qatala qitalan, he fought a fighting. He added that this is found in the speech of the Arabs.",
            "bn": "এরপর তাবারী জানান, বসরার এক ব্যাকরণবিদ শব্দটির গড়ন কীভাবে ব্যাখ্যা করেছেন। কাযযাবা ক্রিয়ায় চারটি অক্ষর, দ্বিত্ব যালকে দুই ধরে। ওই ব্যাকরণবিদের মতে একে আফআলতু ছাঁচের ক্রিয়ার মতো ধরা হয়েছে, যার মাসদার হয় ইফআল। তাই এর মাসদারও গড়া হয়েছে সেই ছাঁচের অক্ষরসংখ্যা মিলিয়ে। একই হিসাবে, তিনি বলেন, বলা হয় কাতালা কিতালান, সে লড়াই করল। তিনি যোগ করেন, আরবদের কথায় এমন ব্যবহার আছে।"
          },
          {
            "en": "Al-Qurtubi quotes the dictionary al-Sihah, which lists the doubled verb's several verbal nouns. One is taf'il, as in taklim, speaking. One is fi''al, as in this verse's kidhdhab. One is taf'ila, as in tawsiya, enjoining. And one is mufa''al, as in 34:19, wa mazzaqnahum kulla mumazzaq, and We dispersed them in total dispersion. On this account kidhdhab is not a stray form but one of four recognised shapes for the same kind of verb, and the verse has used this one.",
            "bn": "কুরতুবী অভিধান আস-সিহাহ থেকে উদ্ধৃতি দেন, যেখানে দ্বিত্বযুক্ত ক্রিয়ার কয়েকটি মাসদারের তালিকা আছে। একটি তাফঈল, যেমন তাকলীম, কথা বলা। একটি ফিঈআল, যেমন এ আয়াতের কিযযাব। একটি তাফইলা, যেমন তাওসিয়া, উপদেশ দেওয়া। আরেকটি মুফাআল, যেমন ৩৪:১৯ আয়াতে ওয়া মাযযাকনাহুম কুল্লা মুমাযযাক, আর আমি তাদের পুরোপুরি ছিন্নভিন্ন করে দিলাম। এ হিসাবে কিযযাব কোনো বিচ্ছিন্ন রূপ নয়। একই ধরনের ক্রিয়ার চারটি স্বীকৃত রূপের একটি, আর আয়াত এই রূপটিই বেছে নিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Heard From the People of Yemen",
          "bn": "ইয়ামানবাসীর মুখের ভাষা"
        },
        "p": [
          {
            "en": "A Kufan grammarian, also reported by at-Tabari, gave a different explanation: this is lugha yamaniyya fasiha, an eloquent usage of the people of Yemen. They say kadhdhabtu bihi kidhdhaban, I called it a lie, and kharraqtu al-qamisa khirraqan, I tore the shirt to shreds. In their dialect, he said, every verb of the pattern fa''altu takes a verbal noun of the pattern fi''al, with the doubled letter kept. On this view the form is not borrowed from another pattern. It is simply how one group of Arabs speaks.",
            "bn": "তাবারী কুফার এক ব্যাকরণবিদের ভিন্ন ব্যাখ্যাও আনেন: এ হলো লুগা ইয়ামানিয়্যা ফাসীহা, ইয়ামানবাসীদের এক বিশুদ্ধ বাকরীতি। তারা বলে কাযযাবতু বিহী কিযযাবান, আমি একে মিথ্যা বললাম। আরও বলে খাররাকতুল কামীসা খিররাকান, আমি জামাটা ছিঁড়ে টুকরো টুকরো করলাম। তাঁর মতে, তাদের ভাষায় মাঝের অক্ষর দ্বিত্ব এমন প্রতিটি ক্রিয়ার মাসদার হয় ফিঈআল ছাঁচে, দ্বিত্ব রেখেই। এ ব্যাখ্যায় রূপটি অন্য ছাঁচ থেকে ধার করা নয়। আরবদের একটি গোষ্ঠী এভাবেই কথা বলে।"
          },
          {
            "en": "He gave two pieces of evidence. A Bedouin once came to him at al-Marwah asking for a ruling, and said: al-hilliq ahabbu ilayka am al-qissar? Which is dearer to you, shaving the head or shortening the hair? Both nouns are in the fi''al pattern. He also cites a line recited to him by a man of Banu Kilab: long have you held me back from my companions, and from needs whose qiddha', whose settling, would be my cure. The last noun again keeps the doubled letter.",
            "bn": "প্রমাণ হিসেবে তিনি দুটি জিনিস আনেন। একবার মারওয়ায় এক বেদুইন তাঁর কাছে ফতোয়া জানতে এসে বলেছিল: আল-হিল্লাক আহাব্বু ইলাইকা আমিল কিসসার? আপনার কাছে কোনটা প্রিয়, মাথা মুণ্ডানো, নাকি চুল ছাঁটা? দুটি শব্দই ফিঈআল ছাঁচে গড়া। তিনি বনু কিলাবের এক ব্যক্তির শোনানো একটি পঙক্তিও আনেন: তুমি অনেক দিন আমাকে আটকে রেখেছ আমার সঙ্গীদের থেকে, আর এমন সব প্রয়োজন থেকে, যেগুলোর কিদ্দা, অর্থাৎ মিটিয়ে ফেলা, আমার আরোগ্য। শেষ শব্দটিতেও দ্বিত্ব অক্ষর অটুট।"
          },
          {
            "en": "At-Tabari does not name this Kufan grammarian. Al-Qurtubi and al-Baghawi both attribute the remark about the Yemeni usage to al-Farra', and al-Baghawi repeats the story of the Bedouin at al-Marwah in his words. Ibn Kathir tells the same story from the outside: a Bedouin was heard asking al-Farra' for a ruling at al-Marwah, and he quotes the same line of verse without saying who recited it. The two grammatical accounts give different reasons for the form, but both treat the doubled noun as sound Arabic.",
            "bn": "তাবারী কুফার এই ব্যাকরণবিদের নাম বলেন না। কুরতুবী ও বাগাভী দুজনেই ইয়ামানি বাকরীতির কথাটি ফাররার বলে উল্লেখ করেন, আর বাগাভী মারওয়ার বেদুইনের ঘটনাও তাঁর মুখেই শোনান। ইবন কাসীর একই ঘটনা বলেন বাইরের দিক থেকে: মারওয়ায় এক বেদুইনকে ফাররার কাছে ফতোয়া চাইতে শোনা গিয়েছিল। একই পঙক্তিটিও তিনি আনেন, তবে কে শুনিয়েছিল তা বলেন না। দুই ব্যাকরণগত ব্যাখ্যা শব্দটির গড়নের কারণ আলাদাভাবে দেয়, কিন্তু দুটিতেই দ্বিত্বযুক্ত শব্দটি খাঁটি আরবি।"
          }
        ]
      },
      {
        "h": {
          "en": "Lighter and Plural Forms Reported",
          "bn": "হালকা ও বহুবচন রূপের বর্ণনা"
        },
        "p": [
          {
            "en": "On how the word is recited, at-Tabari is brief: the readers agree on doubling the dhal of kidhdhab in this place. He adds that al-Kisa'i, who read the same word lightly at 78:35, doubled it here, because the verb kadhdhabu ties the noun to itself; the article on 78:35 tells that story, so it is not repeated. Al-Qurtubi likewise calls the doubled form qira'at al-'amma, the reading of the generality. He then records two other forms reported from Companions, with the grammarians' accounts of them.",
            "bn": "শব্দটি কীভাবে পড়া হয়, সে বিষয়ে তাবারী সংক্ষেপে বলেন: এ জায়গায় কিযযাব শব্দের যাল দ্বিত্ব করে পড়ায় কারীগণ একমত। তিনি যোগ করেন, কিসাঈ ৭৮:৩৫ আয়াতে একই শব্দ হালকা করে পড়লেও এখানে দ্বিত্ব করেছেন, কারণ কাযযাবু ক্রিয়াটি শব্দটিকে নিজের সঙ্গে বেঁধে দেয়। সে আলোচনা ৭৮:৩৫ আয়াতের প্রবন্ধে আছে, তাই এখানে আর বলা হলো না। কুরতুবীও দ্বিত্বযুক্ত রূপকে বলেন কিরাআতুল আম্মা, সাধারণের পাঠ। তারপর তিনি সাহাবিদের থেকে বর্ণিত আরও দুটি রূপ লিপিবদ্ধ করেন, সঙ্গে ব্যাকরণবিদদের ব্যাখ্যাও।"
          },
          {
            "en": "'Ali (RA), al-Qurtubi reports, read kidhaban, with a single dhal, and this too is a verbal noun. Abu 'Ali held that the light and the doubled forms are both verbal nouns of mukadhaba, two sides calling each other liars, and cited a line of the poet al-A'sha that uses the light form. Abu al-Fath said both forms come from both verbs, kadhaba, to lie, and kadhdhaba, to call a liar.",
            "bn": "কুরতুবী জানান, আলী (রাঃ) পড়েছেন কিযাবান, এক যাল দিয়ে, আর এটিও মাসদার। আবু আলীর মতে হালকা ও দ্বিত্বযুক্ত দুটি রূপই মুকাযাবার মাসদার, অর্থাৎ দুই পক্ষ যখন পরস্পরকে মিথ্যাবাদী বলে। প্রমাণে তিনি কবি আ'শার একটি পঙক্তি আনেন, যেখানে হালকা রূপটি আছে। আবুল ফাতহ বলেন, দুটি রূপই দুই ক্রিয়া থেকে আসতে পারে: কাযাবা, মিথ্যা বলা, আর কাযযাবা, মিথ্যাবাদী বলা।"
          },
          {
            "en": "Az-Zamakhshari, in al-Qurtubi's account, takes the light form as the noun of kadhaba, to lie, and compares 71:17, anbatakum min al-ardi nabata. The sense, as al-Qurtubi spells it out, would be: they denied Our signs, and so they lied a lying. Or the noun depends on kadhdhabu itself, because that verb already contains lying: everyone who belies the truth is a liar. Each side held the other to be lying, the account adds, so between them there was mukadhaba, a trading of the charge.",
            "bn": "কুরতুবীর বর্ণনায় যামাখশারী হালকা রূপকে ধরেন কাযাবা, অর্থাৎ মিথ্যা বলা, ক্রিয়ার মাসদার। তুলনা দেন ৭১:১৭ আয়াতের সঙ্গে: আনবাতাকুম মিনাল আরদি নাবাতা। কুরতুবী অর্থটা খুলে বলেন এভাবে: তারা আমার নিদর্শন অস্বীকার করল, ফলে মিথ্যাই বলল। অথবা শব্দটি কাযযাবু ক্রিয়ার অধীনেই, কারণ এ ক্রিয়ার ভেতরেই মিথ্যার অর্থ আছে: সত্যকে যে অস্বীকার করে, সে নিজেই মিথ্যাবাদী। বর্ণনায় আরও আছে, দুই পক্ষ পরস্পরকে মিথ্যাবাদী ভাবত, তাই তাদের মধ্যে ছিল মুকাযাবা, অভিযোগের পাল্টাপাল্টি।"
          },
          {
            "en": "Ibn 'Umar (RA), al-Qurtubi continues, read kuddhaban, with a u and a doubled dhal. Abu Hatim explained it as the plural of kadhib, a liar, and az-Zamakhshari read it as describing the deniers' state: they denied Our signs, being liars. A last suggestion in al-Qurtubi takes kidhdhab as the intensive word for a great liar, as people say hassan or bakhkhal, and makes it describe the denying itself: a denying that lied to the extreme. What is recited, as at-Tabari states, is the doubled kidhdhab.",
            "bn": "কুরতুবী আরও জানান, ইবন উমর (রাঃ) পড়েছেন কুযযাবান, প্রথম অক্ষরে পেশ আর যাল দ্বিত্ব। আবু হাতিম একে বলেন কাযিব, অর্থাৎ মিথ্যাবাদী, শব্দের বহুবচন। যামাখশারী একে ধরেন অস্বীকারকারীদের অবস্থার বর্ণনা: তারা মিথ্যাবাদী হয়ে আমার নিদর্শন অস্বীকার করল। কুরতুবীর শেষ প্রস্তাবে কিযযাব হলো বড় মিথ্যুকের জন্য অতিশয়বাচক শব্দ, যেমন বলা হয় হাসসান বা বাখখাল। তখন শব্দটি অস্বীকারেরই বিশেষণ: এমন অস্বীকার, যা মিথ্যায় সীমা ছাড়িয়ে গেছে। তবে তাবারী যেমন বলেন, পড়া হয় দ্বিত্বযুক্ত কিযযাবই।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Charge Names",
          "bn": "অভিযোগ কাদের দিকে"
        },
        "p": [
          {
            "en": "The verse names its subjects only with a pronoun. They are the taghin, the transgressors, of 78:22, whose dwelling, drink and recompense fill 78:21 to 78:26, and the same people who in 78:27 expected no reckoning. At-Tabari calls them simply these disbelievers. The verse describes what the text describes: a group that met proofs with denial and obstinacy and is told its outcome. It names no living person or community, and it licenses no verdict against anyone today, whatever their beliefs.",
            "bn": "আয়াতটি যাদের কথা বলে, তাদের চেনায় শুধু সর্বনাম দিয়ে। তারা ৭৮:২২ আয়াতের তাগীন, সীমালঙ্ঘনকারী, যাদের ঠিকানা, পানীয় আর প্রতিফলের কথা ৭৮:২১ থেকে ৭৮:২৬ জুড়ে। তারাই ৭৮:২৭ আয়াতে কোনো হিসাবের আশা করত না। তাবারী তাদের বলেন শুধু 'এই কাফিররা'। আয়াত যা বর্ণনা করে, কেবল তা-ই বর্ণনা করে: একটি দল, যারা প্রমাণের জবাব দিয়েছিল অস্বীকার আর জেদ দিয়ে, আর যাদের পরিণতি জানিয়ে দেওয়া হলো। কোনো জীবিত মানুষ বা সম্প্রদায়ের নাম এতে নেই। আজ কারও বিরুদ্ধে রায় দেওয়ার অনুমতিও আয়াতটি দেয় না, সে যে বিশ্বাসেরই হোক।"
          },
          {
            "en": "None of the tafsir texts read for this verse attaches a hadith to it, and none reports an occasion of revelation, so the verse is read from its place in the surah. What comes next is left to its own pages: 78:29 says that everything has been recorded in writing, and 78:30 gives the command to taste. The same root returns at 78:35, in the description of the garden, as something no one there will hear.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। নাযিলের কোনো উপলক্ষের বর্ণনাও সেখানে নেই, তাই আয়াতটি পড়তে হয় সূরায় তার নিজের জায়গা থেকে। পরের আয়াতগুলো নিজ নিজ পাতার জন্য রইল: ৭৮:২৯ বলে, সবকিছু লিখে রাখা হয়েছে, আর ৭৮:৩০ শোনায় স্বাদ নেওয়ার আদেশ। একই ধাতু আবার ফেরে ৭৮:৩৫ আয়াতে, জান্নাতের বর্ণনায়, এমন কিছু হিসেবে যা সেখানে কেউ শুনবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Weighing Before Answering",
          "bn": "জবাবের আগে ওজন করা"
        },
        "p": [
          {
            "en": "The verse is a verdict on others, yet a reader can still take a warning from its shape. As-Sa'di's order, proofs first and resistance after, can happen in small ways to anyone: a sound reminder arrives, and the answer is ready before the reminder has been weighed. The remark that al-Qurtubi relays from az-Zamakhshari, that everyone who belies the truth is a liar, turns the charge inward. To push away what one knows is true is to say something false about it, even in silence.",
            "bn": "আয়াতটি অন্যদের সম্পর্কে রায়, তবু এর গড়ন থেকে পাঠক নিজের জন্য সতর্কবার্তা নিতে পারেন। সা'দীর ক্রম, আগে প্রমাণ আর পরে প্রতিরোধ, ছোট আকারে যে কারও জীবনে ঘটতে পারে। একটা সঠিক উপদেশ আসে, আর তা ওজন করার আগেই জবাব তৈরি হয়ে যায়। কুরতুবীর উদ্ধৃত যামাখশারীর কথাটি, সত্যকে যে অস্বীকার করে সে মিথ্যাবাদী, অভিযোগটিকে নিজের দিকে ঘুরিয়ে দেয়। যা সত্য বলে জানি, তা ঠেলে সরানো মানে তার সম্পর্কে মিথ্যা বলা, মুখে কিছু না বললেও।"
          },
          {
            "en": "The opposite habit is simple to name. When a verse, a teacher or a friend brings a clear proof, stop before answering and look at it. Ask whether any objection comes from the evidence or from what accepting it would cost. The Qur'an calls its verses ayat, and the commentators saw in that word proofs, messages and books. Giving them attention is the reverse of kidhdhab, and it can begin with the next verse read. The end of other people stays with Allah.",
            "bn": "উল্টো অভ্যাসটির নাম দেওয়া সহজ। কোনো আয়াত, শিক্ষক বা বন্ধু যখন স্পষ্ট প্রমাণ নিয়ে আসে, জবাব দেওয়ার আগে থামুন, ভালো করে দেখুন। নিজেকে জিজ্ঞেস করুন, আপত্তিটা আসছে প্রমাণ থেকে, নাকি মেনে নিলে যা ছাড়তে হবে তার ভয় থেকে। কুরআন নিজের বাক্যগুলোকে বলে আয়াত, আর তাফসীরকারেরা এ শব্দে দেখেছেন প্রমাণ, রাসূলদের বার্তা আর কিতাব। মন দিয়ে সেগুলোর সামনে দাঁড়ানোই কিযযাবের উল্টো। শুরুটা হতে পারে পরের আয়াতটি পড়ার সময়ই। অন্যদের পরিণতির ভার আল্লাহর হাতেই থাকুক।"
          }
        ]
      }
    ]
  },
  "78:30": {
    "sections": [
      {
        "h": {
          "en": "Where the Account Closes",
          "bn": "খাতা বন্ধের পর পাঁচ শব্দ"
        },
        "p": [
          {
            "en": "Fa-dhuqu fa-lan nazidakum illa 'adhaba: so taste, for We will not increase you except in punishment. In Arabic it is five words, and it closes the passage of Surat an-Naba' that opened at 78:21 with Jahannam lying in wait. The verses just before it give the reasons. 78:27 says these people expected no reckoning, and 78:28 that they denied Allah's signs with a stubborn denial, a word the article on that verse takes up. Then 78:29 adds a single line: everything We have counted in writing. This verse follows from that record.",
            "bn": "ফাযূকূ ফালান নাযীদাকুম ইল্লা আযাবা: অতএব স্বাদ নাও, আমি তোমাদের শাস্তি ছাড়া আর কিছুই বাড়াব না। আরবিতে পাঁচটি শব্দ। সূরা নাবার যে অংশ ৭৮:২১ আয়াতে ওত পেতে থাকা জাহান্নামের কথা দিয়ে শুরু হয়েছিল, তার সমাপ্তি এখানে। ঠিক আগের আয়াতগুলো কারণ জানিয়ে দেয়। ৭৮:২৭ বলে, এরা কোনো হিসাবের আশা করত না। ৭৮:২৮ বলে, আল্লাহর নিদর্শনকে তারা অস্বীকার করেছিল জেদ ধরে। সে শব্দটির আলোচনা ওই আয়াতের প্রবন্ধে আছে। তারপর ৭৮:২৯ যোগ করে একটিমাত্র লাইন: সবকিছুই আমি লিখে গুনে রেখেছি। এ আয়াত আসে সেই খাতার পরিণাম হিসেবে।"
          },
          {
            "en": "The opening fa ties the command to what came before, and the way of speaking changes with it. Up to 78:29 the verses talk about these people from outside: they expected, they denied. Here the speech turns and faces them directly: taste, We will not increase you. What was a description becomes a sentence pronounced to the ones described. The commentators read it as words said to the people of the Fire inside the Fire, as the next section shows, and with it the account of the transgressors ends; 78:31 opens on the God-fearing.",
            "bn": "শুরুর 'ফা' আদেশটিকে আগের কথার সঙ্গে বেঁধে দেয়। সেই সঙ্গে বলার ভঙ্গিও বদলে যায়। ৭৮:২৯ পর্যন্ত আয়াতগুলো এদের সম্পর্কে বলছিল বাইরে থেকে: তারা আশা করত না, তারা অস্বীকার করেছিল। এখানে এসে কথা সরাসরি তাদের মুখোমুখি: স্বাদ নাও, আমি তোমাদের বাড়াব না। যা ছিল বিবরণ, তা হয়ে গেল যাদের বিবরণ, তাদেরকেই শুনিয়ে দেওয়া রায়। তাফসীরকারেরা একে পড়েন জাহান্নামের ভেতরে জাহান্নামবাসীদের বলা কথা হিসেবে, পরের অংশে তা দেখা যাবে। আর এখানেই সীমালঙ্ঘনকারীদের বিবরণ শেষ। ৭৮:৩১ শুরু হয় মুত্তাকীদের কথা দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Said to Them Inside Jahannam",
          "bn": "জাহান্নামের ভেতরে শোনানো কথা"
        },
        "p": [
          {
            "en": "Who speaks, and when? The verse does not name the speaker, and the commentators supply only a passive. Ibn Kathir opens with the words it is said to the people of the Fire, and al-Baghawi likewise: it is said to them, so taste. At-Tabari fixes the moment more closely. It is said, he writes, to these disbelievers in Jahannam when they drink the hamim and the ghassaq, the scalding water and the foul discharge that 78:25 names as their only drink. The article on that verse explains both words; here they mark the hour of the address.",
            "bn": "কে বলছেন, কখন বলছেন? আয়াতে বক্তার নাম নেই, তাফসীরকারেরাও শুধু কর্মবাচ্যে বলেন: বলা হবে। ইবন কাসীর শুরু করেন এভাবে: জাহান্নামবাসীদের বলা হবে। বাগাভীও একই কথা বলেন: তাদের বলা হবে, অতএব স্বাদ নাও। মুহূর্তটা তাবারী আরও নির্দিষ্ট করে দেন। তাঁর ভাষায়, জাহান্নামে এই কাফিরদের এ কথা বলা হবে যখন তারা হামীম আর গাসসাক পান করবে। ৭৮:২৫ আয়াত এ দুটিকেই তাদের একমাত্র পানীয় বলেছে: টগবগে ফুটন্ত পানি আর দুর্গন্ধময় পুঁজ-রস। শব্দ দুটির ব্যাখ্যা ওই আয়াতের প্রবন্ধে আছে। এখানে এরা শুধু জানিয়ে দেয়, কথাটা কোন সময়ে বলা হবে।"
          },
          {
            "en": "The form of address changes with the commentator. Al-Muyassar inserts ayyuha al-kafirun, O disbelievers, into its paraphrase. As-Sa'di writes ayyuha al-mukadhdhibun, O you deniers, a word from the same root as the verb of 78:28, wa-kadhdhabu bi-ayatina kidhdhaba. Both are glosses: the Arabic of the verse has only the plural command. But they agree on who stands before the words. These are the people the preceding verses described, who did not expect a reckoning and met the signs with denial, now hearing the outcome spoken to their faces.",
            "bn": "কাকে ডাকা হচ্ছে, সে ডাকের ভাষা তাফসীরভেদে বদলায়। মুয়াসসার তার ব্যাখ্যায় জুড়ে দেয় 'আইয়ুহাল কাফিরূন', হে কাফিররা। সা'দী লেখেন 'আইয়ুহাল মুকাযযিবূন', হে মিথ্যা প্রতিপন্নকারীরা। শব্দটি এসেছে ৭৮:২৮ আয়াতের ক্রিয়া 'ওয়া কাযযাবূ বিআয়াতিনা কিযযাবা'-র একই ধাতু থেকে। দুটোই ব্যাখ্যাকারের সংযোজন। আয়াতের আরবিতে আছে শুধু বহুবচনের আদেশটুকু। তবে কথাগুলো কাদের সামনে, তাতে দুজনেই একমত। এরা সেই লোক, যাদের কথা আগের আয়াতগুলো বলেছে। তারা হিসাবের আশা করেনি, নিদর্শন এলে অস্বীকার করেছে। এখন পরিণামের কথা তাদের মুখের ওপর শোনানো হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Tasting the Thing Denied",
          "bn": "অস্বীকার করা জিনিসের স্বাদ"
        },
        "p": [
          {
            "en": "Dhuqu is a command to taste, and the verse does not say what is to be tasted. The commentators fill in the object in different words. At-Tabari: taste Allah's punishment, which you used to call a lie in the world. Ibn Kathir: taste what you are in. Al-Muyassar: taste the recompense of your deeds. As-Sa'di: taste this painful punishment and the lasting disgrace. None of them brings a new thing into the scene. Each names something the passage has already set out, from the boiling drink back to the denial that earned it.",
            "bn": "যূকূ মানে স্বাদ নাও। কীসের স্বাদ, আয়াত তা বলে না। তাফসীরকারেরা সে ফাঁকটা পূরণ করেন ভিন্ন ভিন্ন শব্দে। তাবারী বলেন: আল্লাহর সেই শাস্তির স্বাদ নাও, দুনিয়ায় যাকে তোমরা মিথ্যা বলতে। ইবন কাসীর বলেন: যার ভেতরে আছ, তার স্বাদ নাও। মুয়াসসার বলে: তোমাদের আমলের প্রতিফলের স্বাদ নাও। সা'দী বলেন: এই যন্ত্রণাদায়ক শাস্তি আর স্থায়ী লাঞ্ছনার স্বাদ নাও। কেউই দৃশ্যে নতুন কিছু আনেন না। প্রত্যেকে এমন কিছুরই নাম নেন, যা এ অংশে আগেই বলা হয়ে গেছে, ফুটন্ত পানীয় থেকে শুরু করে যে অস্বীকারের কারণে তা জুটেছে সেই অস্বীকার পর্যন্ত।"
          },
          {
            "en": "Al-Muyassar's word jaza', recompense, reaches back to 78:26, jaza'an wifaqa, a recompense that fits. Its paraphrase of 78:27 to 78:30 runs as a single sentence: they did not fear the Day of Reckoning, so they did not work for it; they denied what the messengers brought; everything was known to Us and written in the Preserved Tablet; so taste. At-Tabari's clause points the same way from another side. What they taste is the very punishment they called a lie, so the tasting answers the denial. What was once heard and rejected is now met.",
            "bn": "মুয়াসসারের 'জাযা', অর্থাৎ প্রতিফল শব্দটি ফিরে যায় ৭৮:২৬ আয়াতের দিকে: জাযাআন ওয়িফাকা, যথাযথ প্রতিফল। ৭৮:২৭ থেকে ৭৮:৩০ পর্যন্ত আয়াতগুলোর ব্যাখ্যা মুয়াসসার দেয় একটানা এক বাক্যে। তারা হিসাবের দিনকে ভয় করত না, তাই তার জন্য আমল করেনি। রাসূলগণ যা এনেছিলেন, তা মিথ্যা বলেছিল। সবকিছু আমি জানতাম এবং লাওহে মাহফুযে লিখে রেখেছিলাম। অতএব স্বাদ নাও। তাবারীর কথাও অন্য দিক থেকে সেদিকেই ইঙ্গিত করে। যে শাস্তিকে তারা মিথ্যা বলত, সেটারই স্বাদ তারা নিচ্ছে। অস্বীকারের জবাব হয়ে এসেছে স্বাদ। একদিন যা শুনে প্রত্যাখ্যান করেছিল, আজ তার মুখোমুখি।"
          }
        ]
      },
      {
        "h": {
          "en": "Increase Pointing One Way",
          "bn": "বৃদ্ধি কেবল এক দিকে"
        },
        "p": [
          {
            "en": "Fa-lan nazidakum illa 'adhaba. Lan denies the future, and illa after a denial restricts: there will be no increase for you except punishment. The sentence is built so that the increase has only one possible content. At-Tabari spells it out: We will not increase you except in punishment upon the punishment you are in, la takhfifan minhu wa-la tarfihan, no lightening of it and no relief. Al-Muyassar says the same in three Arabic words, 'adhaban fawqa 'adhabikum, punishment above your punishment. Neither leaves room for an increase of anything else.",
            "bn": "ফালান নাযীদাকুম ইল্লা আযাবা। 'লান' ভবিষ্যতের অস্বীকার জানায়, আর অস্বীকারের পরে 'ইল্লা' এসে সীমা টেনে দেয়: তোমাদের জন্য শাস্তি ছাড়া আর কোনো বৃদ্ধি নেই। বাক্যটা এমনভাবে গড়া যে বৃদ্ধির ভেতরে আর একটাই জিনিস থাকতে পারে। তাবারী খুলে বলেন: যে শাস্তিতে তোমরা আছ, তার ওপর আরও শাস্তি ছাড়া কিছুই বাড়াব না। লা তাখফীফান মিনহু ওয়া লা তারফীহান: তাতে কোনো লাঘব নেই, কোনো স্বস্তিও নেই। মুয়াসসার একই কথা বলে আরবির তিনটি শব্দে: আযাবান ফাওকা আযাবিকুম, তোমাদের শাস্তির ওপর শাস্তি। অন্য কিছু বাড়ার জায়গা দুজনের কেউই রাখেননি।"
          },
          {
            "en": "As-Sa'di reads the increase through time: at every time and every moment their punishment grows. Ibn Kathir reads it through kind. We will not increase you, he says, except in punishment min jinsihi, of its kind, and he cites 38:58 for it. The abridged English edition of Ibn Kathir renders the phrase as according to its type and then adds (of sin) in a bracket. That bracket is the translator's. The Arabic of Ibn Kathir has only of its kind, with no word for sin, so a reader of the English should not take the bracket as his.",
            "bn": "সা'দী বৃদ্ধিটাকে দেখেন সময়ের হিসাবে: প্রতিটি সময়ে, প্রতিটি ক্ষণে তাদের শাস্তি বাড়তে থাকে। ইবন কাসীর দেখেন ধরনের হিসাবে। তিনি বলেন, আমি তোমাদের বাড়াব না, শুধু শাস্তি ছাড়া, মিন জিনসিহি, একই ধরনের শাস্তি। এর পক্ষে তিনি ৩৮:৫৮ আয়াত উল্লেখ করেন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ কথাটির অনুবাদ করেছে 'তার ধরন অনুযায়ী', তারপর বন্ধনীতে জুড়ে দিয়েছে 'গুনাহের'। বন্ধনীটা অনুবাদকের। ইবন কাসীরের আরবিতে আছে শুধু 'একই ধরনের', গুনাহ বোঝায় এমন কোনো শব্দ নেই। তাই ইংরেজি পাঠক বন্ধনীর কথাটিকে ইবন কাসীরের কথা ভাববেন না।"
          },
          {
            "en": "So the commentators do not quarrel here; they look at the increase from different sides. At-Tabari and al-Muyassar measure it in amount, as-Sa'di in time, Ibn Kathir in kind. At-Tabari alone says in so many words that there will be no lightening and no relief, and the others say nothing that softens it. Whether this verse bears on the ahqab, the ages of 78:23, is a separate question: the article on that verse reports the claim that it abrogates them and the answer given to that claim, and it is not repeated here.",
            "bn": "তাই এখানে তাফসীরকারদের মধ্যে বিরোধ নেই। তাঁরা একই বৃদ্ধিকে দেখছেন ভিন্ন ভিন্ন দিক থেকে। তাবারী আর মুয়াসসার মাপেন পরিমাণে, সা'দী সময়ে, ইবন কাসীর ধরনে। লাঘব নেই, স্বস্তি নেই, এ কথা স্পষ্ট শব্দে বলেছেন শুধু তাবারী। বাকিরাও এমন কিছু বলেননি যা তা নরম করে। এ আয়াত ৭৮:২৩ আয়াতের 'আহকাব' অর্থাৎ যুগের পর যুগের সঙ্গে কোনো সম্পর্ক রাখে কি না, সেটা আলাদা প্রশ্ন। এ আয়াত সেগুলোকে রহিত করেছে, এমন দাবি এবং সে দাবির জবাব ওই আয়াতের প্রবন্ধে আছে। এখানে তার পুনরাবৃত্তি করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Adding Met With Adding",
          "bn": "বাড়ানোর জবাবে বাড়ানো"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an gives the increase a reason drawn from the life before. In the world, it says, they kept adding disbelief, and had death not overtaken them by force they would have gone on adding it; today their punishment is increased. The logic is a matching: the people who kept adding are met with adding. Ma'arif names no earlier authority for this reading in its passage on the verse, so it stands here as its own explanation, beside al-Muyassar's recompense of your deeds and the jaza'an wifaqa of 78:26.",
            "bn": "মাআরিফুল কুরআন এ বৃদ্ধির কারণ খুঁজে পায় আগের জীবনে। তার ভাষায়, দুনিয়ায় তারা কুফর বাড়িয়েই চলছিল। মৃত্যু জোর করে থামিয়ে না দিলে তারা বাড়াতেই থাকত। তাই আজ তাদের শাস্তি বাড়ানো হচ্ছে। যুক্তিটা মিলিয়ে দেওয়ার: যারা কেবল বাড়িয়েই গেছে, তাদের জবাবও আসে বাড়িয়ে। এ আয়াতের আলোচনায় মাআরিফুল কুরআন এ ব্যাখ্যার জন্য পূর্ববর্তী কোনো আলিমের নাম নেয়নি। তাই এখানে এটি তার নিজের ব্যাখ্যা হিসেবেই রইল, মুয়াসসারের 'তোমাদের আমলের প্রতিফল' আর ৭৮:২৬ আয়াতের জাযাআন ওয়িফাকার পাশে।"
          },
          {
            "en": "In each of these readings the increase answers something: the denial in at-Tabari, the deeds in al-Muyassar, the persistence in Ma'arif. The verse names no new sin of its own. The charge has already been laid out in the verses before it, and the last of them, 78:29, says only that everything has been counted in writing. The command then arrives with fa, so: the tasting follows from the record. As-Sa'di's every time and moment adds that the matching does not lapse with time, and at-Tabari's no relief adds that it is not eased.",
            "bn": "প্রতিটি ব্যাখ্যায় বৃদ্ধি কোনো না কোনো কিছুর জবাব। তাবারীর কাছে অস্বীকারের, মুয়াসসারের কাছে আমলের, মাআরিফুল কুরআনের কাছে লেগে থাকার। আয়াতটি নিজে নতুন কোনো গুনাহের নাম নেয় না। অভিযোগ আগের আয়াতগুলোতেই সাজানো হয়ে গেছে। তার শেষটি, ৭৮:২৯, শুধু বলে যে সবকিছু লিখে গুনে রাখা হয়েছে। এরপর আদেশ আসে 'ফা' দিয়ে, অর্থাৎ অতএব। স্বাদ নেওয়াটা আসছে খাতা থেকেই। সা'দীর 'প্রতিটি সময়ে ও ক্ষণে' জানায়, এই মিলিয়ে দেওয়া সময়ের সঙ্গে ফুরিয়ে যায় না। আর তাবারীর 'স্বস্তি নেই' জানায়, তা হালকাও হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Companion Weighs the Verse",
          "bn": "এক সাহাবীর চোখে আয়াতটি"
        },
        "p": [
          {
            "en": "The early report most closely tied to this verse is a Companion's judgement of it. At-Tabari gives it through Qatada, from Abu Ayyub al-Azdi, from 'Abd Allah ibn 'Amr: no verse came down upon the people of the Fire harsher than this one, so taste, for We will not increase you except in punishment. And he said: so they are in ever-increasing punishment forever. Ibn Kathir cites the same words from Qatada by the same route. It is the saying of 'Abd Allah ibn 'Amr himself, not a word raised to the Prophet ﷺ, and neither commentator grades it.",
            "bn": "এ আয়াতের সঙ্গে সবচেয়ে ঘনিষ্ঠভাবে জড়ানো প্রাচীন বর্ণনাটি এক সাহাবীর মূল্যায়ন। তাবারী তা এনেছেন কাতাদা থেকে, তিনি আবু আইয়ুব আল-আযদী থেকে, তিনি আবদুল্লাহ ইবন আমর (রাঃ) থেকে: জাহান্নামবাসীদের ব্যাপারে এর চেয়ে কঠিন কোনো আয়াত নাযিল হয়নি, অতএব স্বাদ নাও, আমি তোমাদের শাস্তি ছাড়া আর কিছুই বাড়াব না। তিনি আরও বলেন: তারা চিরকাল শাস্তির বৃদ্ধির মধ্যেই থাকবে। ইবন কাসীর একই সূত্রে কাতাদা থেকে একই কথা উদ্ধৃত করেন। কথাটি আবদুল্লাহ ইবন আমর (রাঃ)-এর নিজের, নবী ﷺ পর্যন্ত পৌঁছানো কোনো বাণী নয়। আর দুই তাফসীরকারের কেউই এর মান নির্ণয় করেননি।"
          },
          {
            "en": "At-Tabari adds a second route, also from Qatada, in which the link to the Companion is not named: dhukira lana, it was mentioned to us, that 'Abd Allah ibn 'Amr used to say no verse harsher than it had come down upon the people of the Fire. The closing clause differs slightly in this version: so they are in increase from Allah forever, where the first route has increase of punishment. Both routes, then, carry the same judgement, and both stop at the Companion. Neither puts the words in the Prophet's ﷺ mouth.",
            "bn": "তাবারী কাতাদা থেকেই আরেকটি সূত্র আনেন। সেখানে সাহাবী পর্যন্ত মাঝের বর্ণনাকারীর নাম নেই, আছে শুধু 'যুকিরা লানা', আমাদের কাছে উল্লেখ করা হয়েছে। বলা হয়েছে, আবদুল্লাহ ইবন আমর (রাঃ) বলতেন, জাহান্নামবাসীদের ব্যাপারে এর চেয়ে কঠিন আয়াত নাযিল হয়নি। এ বর্ণনায় শেষ বাক্যটি একটু আলাদা: তারা চিরকাল আল্লাহর পক্ষ থেকে বৃদ্ধির মধ্যে থাকবে। প্রথম সূত্রে আছে শাস্তির বৃদ্ধি। দুই সূত্রই তাহলে একই মূল্যায়ন বহন করে, আর দুটোই থেমে যায় সাহাবী পর্যন্ত এসে। কোনোটিই কথাটা নবী ﷺ-এর মুখে তুলে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Raised Report, a Weak Narrator",
          "bn": "নবী ﷺ পর্যন্ত টানা দুর্বল সূত্র"
        },
        "p": [
          {
            "en": "A second report raises the judgement to the Prophet ﷺ, and here Ibn Kathir himself warns against it. Ibn Kathir gives it from Ibn Abi Hatim, through Jasr ibn Farqad from al-Hasan, who said he asked Abu Barza al-Aslami about the harshest verse on the people of the Fire; in it Abu Barza names this verse and relates a comment of the Prophet ﷺ on it. Ibn Kathir closes with his own verdict: Jasr ibn Farqad is weak in hadith altogether. So the words attributed to the Prophet ﷺ in it are not quoted here, and nothing is built on them.",
            "bn": "আরেকটি বর্ণনা এই মূল্যায়নকে নবী ﷺ পর্যন্ত নিয়ে যায়। কিন্তু এখানে ইবন কাসীর নিজেই সাবধান করে দেন। ইবন কাসীর এটি এনেছেন ইবন আবী হাতিম থেকে, জাসর ইবন ফারকাদের মাধ্যমে, তিনি হাসান থেকে। হাসান বলেন, তিনি আবু বারযা আল-আসলামী (রাঃ)-কে জাহান্নামবাসীদের জন্য সবচেয়ে কঠিন আয়াত সম্পর্কে জিজ্ঞেস করেছিলেন। বর্ণনায় আবু বারযা (রাঃ) এই আয়াতের নাম নেন এবং এ নিয়ে নবী ﷺ-এর একটি মন্তব্য বর্ণনা করেন। ইবন কাসীর শেষ করেন নিজের রায় দিয়ে: জাসর ইবন ফারকাদ হাদীসে পুরোপুরি দুর্বল। তাই এতে নবী ﷺ-এর নামে যে কথা আছে, তা এখানে উদ্ধৃত করা হলো না, তার ওপর কিছু দাঁড় করানোও হলো না।"
          },
          {
            "en": "Al-Qurtubi gives the report in a shorter form, with no chain and no collection named, and follows it by citing 4:56 and 17:97, two verses on a punishment that is renewed. A bare report in a commentary does not establish a saying of the Prophet ﷺ, and Ibn Kathir's verdict on the chained version stands. No commentary fetched for this verse attaches a sound hadith to it, and none of them gives it an occasion of revelation. What the verse carries, it carries in its own words and in the Companion's judgement on them.",
            "bn": "কুরতুবী বর্ণনাটি এনেছেন আরও সংক্ষেপে, কোনো সনদ বা সংকলনের নাম ছাড়া। তারপর তিনি ৪:৫৬ ও ১৭:৯৭ আয়াত উল্লেখ করেন, যে দুটি আয়াত বারবার নতুন হয়ে ওঠা শাস্তির কথা বলে। তাফসীরের পাতায় সনদহীন একটি বর্ণনা নবী ﷺ-এর বাণী প্রমাণ করে না। আর সনদসহ রূপটির ব্যাপারে ইবন কাসীরের রায় বহাল থাকে। এ আয়াতের জন্য যত তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি, কোনোটিই এর শানে নুযূলও বলেনি। আয়াতের যা বলার, তা বলে তার নিজের শব্দ, আর সেই শব্দ নিয়ে সাহাবীর মূল্যায়ন।"
          }
        ]
      },
      {
        "h": {
          "en": "While the Record Stays Open",
          "bn": "খাতা খোলা থাকতে থাকতেই"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an marks what comes next: thus far the punishment of the disbelievers was depicted, and from here the reward and blessings of the righteous believers. The very next verse, 78:31, begins inna lil-muttaqina mafaza, for the God-fearing there is a place of winning, and the gardens of 78:32 and the speech without falsehood of 78:35 follow; the articles on those verses take them up. The surah sets the two endings side by side, and the verse of increase is heard with its opposite close behind it.",
            "bn": "মাআরিফুল কুরআন জানিয়ে দেয় এরপর কী আসছে: এতক্ষণ কাফিরদের শাস্তির ছবি আঁকা হলো, এবার নেককার মুমিনদের প্রতিদান আর নিয়ামতের কথা। ঠিক পরের আয়াত ৭৮:৩১ শুরু হয় 'ইন্না লিলমুত্তাকীনা মাফাযা' দিয়ে: মুত্তাকীদের জন্য আছে সাফল্যের ঠিকানা। তারপর আসে ৭৮:৩২ আয়াতের বাগান আর ৭৮:৩৫ আয়াতের মিথ্যা-অসারতাহীন কথাবার্তা। সেগুলোর আলোচনা ওই আয়াতগুলোর প্রবন্ধে আছে। সূরাটি দুটি পরিণাম পাশাপাশি রাখে। ফলে বৃদ্ধির এই আয়াত শোনার পরপরই কানে আসে তার বিপরীত চিত্র।"
          },
          {
            "en": "This needs saying plainly. The verse describes what will be said on the Day to the people of the Fire, as the passage describes them: those who expected no reckoning and denied Allah's signs. It licenses nothing against any living person or community. It gives no one the right to decide who those people will be, to hurl its words at a neighbour, or to treat anyone in this world as already sentenced. That judgement belongs to Allah alone, on the Day, according to the record He has kept.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে, সেদিন জাহান্নামবাসীদের কী বলা হবে। আর জাহান্নামবাসী বলতে এ অংশ যাদের বর্ণনা দিয়েছে, তারা হিসাবের আশা করেনি, আল্লাহর নিদর্শন অস্বীকার করেছে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে আয়াতটি কোনো কিছুরই অনুমতি দেয় না। কারা সেই লোক হবে, তা ঠিক করার অধিকার এ আয়াত কাউকে দেয় না। প্রতিবেশীর দিকে এর শব্দ ছুড়ে মারার, কিংবা দুনিয়ার কাউকে আগেভাগেই দণ্ডিত ধরে নেওয়ার অধিকারও দেয় না। সে বিচার কেবল আল্লাহর, সেই দিনে, তাঁর রাখা খাতা অনুযায়ী।"
          },
          {
            "en": "For the reader, the verse stands at a point its hearers can no longer step back from. They are told to taste; the time for answering has gone. The listener today still has what they lost: days in which the record is open and turning back to Allah is still possible. Ma'arif's reading gives the lesson its shape. If persistence in denial is what the increase answers, then what a person keeps adding to, day after day, is the thing to watch. A verse that 'Abd Allah ibn 'Amr called the harshest is best heard while it can still change something.",
            "bn": "পাঠকের জন্য আয়াতটি এমন এক জায়গায় দাঁড়িয়ে, যেখান থেকে এর শ্রোতারা আর পিছিয়ে আসতে পারে না। তাদের বলা হচ্ছে স্বাদ নিতে। জবাব দেওয়ার সময় চলে গেছে। আজকের শ্রোতার হাতে কিন্তু এখনো সেটা আছে, যা তারা হারিয়েছে: এমন দিন, যখন খাতা খোলা, আল্লাহর দিকে ফেরার পথও খোলা। মাআরিফুল কুরআনের ব্যাখ্যা শিক্ষাটাকে একটা আকার দেয়। অস্বীকারে লেগে থাকাই যদি বৃদ্ধির কারণ হয়, তবে দিনের পর দিন মানুষ কীসের পাল্লা ভারী করছে, নজর রাখার জিনিস সেটাই। যে আয়াতকে আবদুল্লাহ ইবন আমর (রাঃ) সবচেয়ে কঠিন বলেছেন, তা শোনার সবচেয়ে ভালো সময় এখন, যখন তা এখনো কিছু বদলাতে পারে।"
          }
        ]
      }
    ]
  },
  "78:32": {
    "sections": [
      {
        "h": {
          "en": "Turning From the Transgressors",
          "bn": "সীমালঙ্ঘনকারীদের থেকে মুখ ফিরিয়ে"
        },
        "p": [
          {
            "en": "Hada'iqa wa a'naba: gardens and grapevines. The verse is two Arabic words long, and it carries the first item of a list. The verse before it, 78:31, opened that list with a promise: inna li-l-muttaqina mafaza, for the God-fearing there is a winning. What the winning holds begins here, and it begins with plants. The list runs on to 78:36. This article stays with its first two words and leaves the rest for their own pages.",
            "bn": "হাদায়িকা ওয়া আ'নাবা: বাগান আর আঙুরলতা। আয়াতটি আরবিতে মাত্র দুটি শব্দের, আর এতে আছে একটি তালিকার প্রথম কথা। তালিকাটা খুলেছে আগের আয়াত, ৭৮:৩১, এক প্রতিশ্রুতি দিয়ে: ইন্না লিলমুত্তাকীনা মাফাযা, মুত্তাকীদের জন্য আছে সাফল্য। সেই সাফল্যে কী কী আছে, তার শুরু এখানে, আর শুরুটা গাছপালা দিয়ে। তালিকা চলে ৭৮:৩৬ পর্যন্ত। এ লেখা থাকবে কেবল প্রথম দুটি শব্দের সঙ্গে। বাকিগুলোর আলোচনা যার যার জায়গায়।"
          },
          {
            "en": "The turn is sharp. From 78:21 to 78:30 the surah described the transgressors and their end; those verses speak only of what they name and license no verdict on any living person or community. Ma'arif al-Qur'an marks the hinge in plain words: thus far the punishment of the disbelievers was depicted, and as opposed to this, the reward and blessings of the righteous believers are depicted below. The Bengali Ahsanul Bayaan says the same: after the unfortunate come the fortunate, and the blessings they will enjoy in the Hereafter.",
            "bn": "এখানে সূরা হঠাৎ মোড় নেয়। ৭৮:২১ থেকে ৭৮:৩০ পর্যন্ত সূরাটি সীমালঙ্ঘনকারীদের আর তাদের পরিণতির কথা বলেছে। সেই আয়াতগুলো যা বলে, কেবল তা-ই বলে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে রায় দেওয়ার অনুমতি দেয় না। মাআরিফুল কুরআন জোড়ের জায়গাটা চিনিয়ে দেয় সোজা কথায়: এ পর্যন্ত এল কাফেরদের শাস্তির ছবি, এর বিপরীতে এবার আসছে নেককার মুমিনদের পুরস্কার আর নিয়ামতের ছবি। বাংলা আহসানুল বয়ানও একই কথা বলে: দুর্ভাগাদের কথার পর এবার সৌভাগ্যবানদের কথা, আর আখিরাতে তারা যে নিয়ামত ভোগ করবে তার বিবরণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Winning, Spelled Out in Gardens",
          "bn": "বাগানের ভাষায় সাফল্যের ব্যাখ্যা"
        },
        "p": [
          {
            "en": "At-Tabari reads the gardens as that winning restated. His term is tarjama wa bayan: a rendering and an explanation of al-mafaz. This is allowed, he says, because mafaz is a verbal noun from the expression faza fulan bi-hadha al-shay', said of someone who sought a thing and obtained it. So the sense runs, in his paraphrase: for the God-fearing there is an obtaining of what they sought, of gardens and grapes. The winning is not left abstract for more than a single verse.",
            "bn": "তাবারীর মতে বাগানগুলো সেই সাফল্যেরই নতুন করে বলা। তাঁর শব্দ তারজামা ওয়া বায়ান, মানে আল-মাফাযের অনুবাদ ও ব্যাখ্যা। তিনি বলেন, এমনটা চলে, কারণ মাফায শব্দটি মাসদার, মূল কাজের নাম। আরবরা বলে, ফাযা ফুলানুন বিহাযাশ শাই। কেউ কোনো জিনিস চেয়ে তা পেয়ে গেলে এ কথা বলা হয়। তাবারীর ব্যাখ্যায় অর্থ দাঁড়ায়: মুত্তাকীরা যা চেয়েছিল, তা তারা পেয়েছে, বাগান আর আঙুর। সাফল্যের কথাটা তাই এক আয়াতের বেশি বিমূর্ত থাকে না।"
          },
          {
            "en": "Al-Qurtubi opens his note on the verse with the same judgement in three words: hadha tafsir al-fawz, this is the explanation of the winning. He then records, under qila, it is said, a reading that joins the two verses into one sentence: inna li-l-muttaqina mafaza means inna li-l-muttaqina hada'iq, for the God-fearing there are gardens. The Bengali Ahsanul Bayaan calls the verse a badal of mafazan, a word standing in its place to restate it: the details of the success. Three commentaries, one structure.",
            "bn": "কুরতুবী আয়াতের আলোচনা শুরু করেন একই রায় দিয়ে, মাত্র তিনটি শব্দে: হাযা তাফসীরুল ফাওয, এ হলো সাফল্যের ব্যাখ্যা। তারপর 'বলা হয়' কথাটি দিয়ে তিনি এমন এক পাঠ আনেন, যা দুই আয়াতকে এক বাক্যে জুড়ে দেয়: ইন্না লিলমুত্তাকীনা মাফাযা মানে ইন্না লিলমুত্তাকীনা হাদায়িক, মুত্তাকীদের জন্য আছে বাগান। বাংলা আহসানুল বয়ান আয়াতটিকে বলে মাফাযান শব্দের বদল, অর্থাৎ সাফল্যেরই বিবরণ। তিনটি তাফসীর, কাঠামো একটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Place, or a Rescue?",
          "bn": "জায়গা, নাকি মুক্তি?"
        },
        "p": [
          {
            "en": "The word mafaz itself drew two readings among the early authorities, and Ibn Kathir, in the abridged English of his commentary, records both. Ibn 'Abbas and ad-Dahhak said it means a place of enjoyable recreation. Mujahid and Qatadah said it means that they are successful and thus saved from the Hellfire. The first reading looks forward, to what the God-fearing will enter. The second looks back, to what they escaped: the Fire the surah has just finished describing.",
            "bn": "মাফায শব্দটি নিয়েই প্রথম যুগের আলেমদের দুটি পাঠ আছে। ইবন কাসীরের তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ দুটোই উল্লেখ করে। ইবন আব্বাস (রাঃ) ও দাহহাক বলেছেন, এর মানে আনন্দে বেড়ানোর জায়গা। মুজাহিদ ও কাতাদা বলেছেন, এর মানে তারা সফল হয়েছে, তাই জাহান্নাম থেকে রক্ষা পেয়েছে। প্রথম পাঠ তাকায় সামনে, মুত্তাকীরা কোথায় প্রবেশ করবে সেদিকে। দ্বিতীয় পাঠ তাকায় পেছনে, কী থেকে তারা বেঁচে গেল সেদিকে: সেই আগুন, যার বর্ণনা সূরাটি এইমাত্র শেষ করেছে।"
          },
          {
            "en": "Ibn Kathir does not leave the two side by side. He calls the reading of Ibn 'Abbas the most obvious meaning, and his reason is our verse: Allah says after this, hada'iq. A word that is explained at once by gardens is, on his reasoning, most naturally a place. That is Ibn Kathir's own weighing, reported here as his. The Muyassar paraphrases the promise as a winning through their entry into Paradise. This article does not settle between the two readings.",
            "bn": "ইবন কাসীর দুটো পাঠ পাশাপাশি রেখেই থেমে যান না। ইবন আব্বাস (রাঃ)-এর পাঠকে তিনি বলেন সবচেয়ে স্পষ্ট অর্থ, আর কারণ হিসেবে দেখান আমাদের এ আয়াতকেই: এর পরেই আল্লাহ বলছেন, হাদায়িক। তাঁর যুক্তিতে, যে শব্দের ব্যাখ্যা সঙ্গে সঙ্গে বাগান দিয়ে আসে, তা স্বাভাবিকভাবেই একটা জায়গা। এ বিচার ইবন কাসীরের নিজের, তাঁর নামেই রইল। মুয়াসসার প্রতিশ্রুতিটির অর্থ করে এভাবে: জান্নাতে প্রবেশের মধ্য দিয়ে সাফল্য। দুই পাঠের মধ্যে এ লেখা কোনো ফয়সালা দিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Wall Inside the Word",
          "bn": "শব্দের ভেতরের দেয়াল"
        },
        "p": [
          {
            "en": "Hada'iq is the plural of hadiqa, and at-Tabari defines it closely: orchards of date-palms, vines and other trees, with walls built around them that enclose them. The name comes from that enclosing, he says, from the walls' ihdaq, their ringing the ground on every side. Then he adds a limit worth noticing: if the walls do not surround it, it is not called a hadiqa. An open stand of trees, on his account, is something else. The boundary is carried inside the word.",
            "bn": "হাদায়িক শব্দটি হাদীকার বহুবচন। তাবারী এর সংজ্ঞা দেন খুঁটিয়ে: খেজুর, আঙুরলতা আর নানা গাছের বাগান, যার চারপাশে দেয়াল তুলে ঘিরে রাখা। নামটাও এসেছে সেই ঘেরাও থেকে, তিনি বলেন। দেয়াল জমিটাকে চারদিক থেকে বেষ্টন করে রাখে বলেই এর নাম হাদীকা। তারপর তিনি একটা সীমা টেনে দেন, যা খেয়াল করার মতো: চারপাশে দেয়াল না থাকলে তাকে হাদীকা বলে না। তাঁর হিসাবে খোলা জায়গায় দাঁড়ানো গাছের সারি অন্য জিনিস। সীমানাটা শব্দের ভেতরেই আছে।"
          },
          {
            "en": "Al-Qurtubi agrees in fewer words: al-bustan al-muhawwat 'alayh, the orchard with a wall around it, and he names the verb behind it, ahdaqa bihi, meaning ahata, it encircled. The other commentators gloss the word without the wall. Ibn Kathir: orchards of palms and other things. The Muyassar: great orchards, basatin 'azima. As-Sa'di: orchards that gather every kind of tree bright with fruit, with rivers breaking out between them. The wall is at-Tabari's and al-Qurtubi's detail, and none of the others contests it.",
            "bn": "কুরতুবী একই কথা বলেন আরও কম শব্দে: আল-বুস্তানুল মুহাওওয়াতু আলাইহ, যে বাগানের চারপাশে দেয়াল তোলা। পেছনের ক্রিয়াটাও তিনি দেখিয়ে দেন: আহদাকা বিহী, অর্থাৎ আহাতা, চারদিক থেকে ঘিরে ফেলল। অন্য তাফসীরকারেরা দেয়ালের কথা না তুলেই শব্দের অর্থ বলেন। ইবন কাসীর: খেজুর আর অন্যান্য গাছের বাগান। মুয়াসসার: বিশাল বাগান, বাসাতীন আযীমা। সা'দী: নানা জাতের গাছে ভরা বাগান, ফলে ফলে ঝলমলে, ফাঁকে ফাঁকে নদী ফুটে বেরোয়। দেয়ালের খুঁটিনাটি তাবারী আর কুরতুবীর। অন্যরা এ নিয়ে কোনো আপত্তি তোলেন না।"
          },
          {
            "en": "Held beside the definition, the verse gains weight. A walled garden is a guarded place: what is inside is kept, and what would spoil it stays out. The God-fearing are, in the Muyassar's words, those who fear their Lord and do righteous deeds. They kept watch over themselves in this life, and the reward that answers them begins with a garden that is kept. That match is a reader's observation, not a claim any of the commentators makes, but once the definition is in hand it is hard to miss.",
            "bn": "সংজ্ঞাটা মনে রেখে পড়লে আয়াতটির ওজন বাড়ে। দেয়ালঘেরা বাগান মানে সুরক্ষিত জায়গা। ভেতরে যা আছে তা থেকে যায়, আর যা নষ্ট করতে পারে তা বাইরে থাকে। মুয়াসসারের ভাষায় মুত্তাকী তারাই, যারা রবকে ভয় করে আর নেক আমল করে। দুনিয়ায় তারা নিজেদের পাহারা দিয়ে চলেছে, আর তাদের পুরস্কারের শুরুও এমন এক বাগানে, যাকে পাহারা দিয়ে রাখা হয়। এ মিল পাঠকের নিজের পর্যবেক্ষণ, কোনো তাফসীরকারের দাবি নয়। তবে সংজ্ঞাটা জানা থাকলে চোখ এড়ানো কঠিন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Grape Stands for the Vine",
          "bn": "নাম আঙুরের, বোঝায় লতা"
        },
        "p": [
          {
            "en": "The second word is a'nab, the plural of 'inab, grape. At-Tabari and al-Qurtubi both read it as shorthand. Al-Qurtubi says it means kurum a'nab, vines of grapes, and that the first word was dropped. At-Tabari says the same in his own way: naming the grapes was enough, and the vines did not need to be named. So the verse names the fruit and means the plant that bears it, which suits a list that has just begun with gardens. The grape is on the vine here, not on a plate.",
            "bn": "দ্বিতীয় শব্দ আ'নাব, ইনাব বা আঙুরের বহুবচন। তাবারী আর কুরতুবী দুজনেই একে সংক্ষেপ হিসেবে পড়েন। কুরতুবী বলেন, এর অর্থ কুরূমু আ'নাব, আঙুরের লতা, আগের শব্দটি বাদ পড়েছে। তাবারী নিজের মতো করে একই কথা বলেন: আঙুরের নাম নিলেই চলে, লতার নাম আলাদা করে নেওয়ার দরকার পড়ে না। ফলে আয়াত নাম নেয় ফলের, কিন্তু বোঝায় সেই গাছকে, যাতে ফলটা ধরে। যে তালিকা সবে বাগান দিয়ে শুরু হলো, তার সঙ্গে এটাই মানানসই। এখানে আঙুর ঝুলছে লতায়, থালায় নয়।"
          },
          {
            "en": "Why grapes, out of every fruit a garden might hold? As-Sa'di gives two reasons in one phrase: the grapes are singled out li-sharafiha wa kathratiha, for their nobility and for how plentiful they are in those gardens. Al-Baghawi reads the pair together and briefly: he means the trees of Paradise and their fruits. The article on 36:34 has already weighed why the Qur'an names the palm and the vine side by side, drawing on al-Qurtubi and as-Sa'di on that verse, and that discussion is not repeated here.",
            "bn": "বাগানে তো কত রকম ফল থাকতে পারে, তবু আঙুর কেন? সা'দী একটিমাত্র বাক্যাংশে দুটি কারণ দেন: আঙুরের নাম আলাদা করে এসেছে লিশারাফিহা ওয়া কাসরাতিহা, অর্থাৎ এর মর্যাদার জন্য, আর সেই বাগানগুলোতে এর প্রাচুর্যের জন্য। বাগাভী দুটি শব্দ একসঙ্গে পড়েন, অল্প কথায়: এখানে উদ্দেশ্য জান্নাতের গাছপালা আর তার ফলমূল। কুরআন কেন খেজুর আর আঙুরলতার নাম পাশাপাশি নেয়, সে আলোচনা ৩৬:৩৪ আয়াতের লেখায় আগেই হয়েছে, সেখানে কুরতুবী ও সা'দীর ব্যাখ্যা ধরে। এখানে তার পুনরাবৃত্তি নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Eleven Verses With Grapes",
          "bn": "আঙুরের এগারো আয়াত"
        },
        "p": [
          {
            "en": "A count from the Arabic text sharpens the point. The grape word, singular or plural, occurs in eleven verses of the Qur'an. In ten of them the grape belongs to this world. It is provision brought out of the earth in 6:99, 16:11, 23:19, 36:34 and 80:28; a sign for people who reason in 13:4 and 16:67; part of a parable in 2:266 and 18:32; and part of a garden the deniers demand in 17:91. Of the eleven, 78:32 alone sets the grape in the life to come.",
            "bn": "আরবি পাঠে শব্দটি গুনে দেখলে কথাটা আরও স্পষ্ট হয়। আঙুর শব্দটি, একবচনে বা বহুবচনে, কুরআনের ১১টি আয়াতে এসেছে। এর দশটিতে আঙুর এই দুনিয়ার জিনিস। মাটি থেকে বের করে আনা রিজিক হিসেবে আছে ৬:৯৯, ১৬:১১, ২৩:১৯, ৩৬:৩৪ আর ৮০:২৮ আয়াতে। বুদ্ধিমানদের জন্য নিদর্শন হিসেবে ১৩:৪ ও ১৬:৬৭ আয়াতে। উপমার অংশ হয়ে ২:২৬৬ ও ১৮:৩২ আয়াতে। আর ১৭:৯১ আয়াতে অস্বীকারকারীরা যে বাগান দাবি করে, তার অংশ হয়ে। ১১টির মধ্যে কেবল ৭৮:৩২ আঙুরকে রাখে আখিরাতে।"
          },
          {
            "en": "The word hada'iq is rarer still, in three verses. In 27:60 Allah sends down water and causes to grow by it hada'iqa dhata bahja, gardens of joyful beauty, whose trees you could not have grown yourselves. In 80:30 the hada'iq are ghulb, dense, listed among the plants grown as provision. Here, the third time, the gardens are the reward. The first listeners were asked to recognise the promise in the vocabulary of their own fields, the words they already used for orchards they had watered and walked through.",
            "bn": "হাদায়িক শব্দটি আরও বিরল, এসেছে তিনটি আয়াতে। ২৭:৬০ আয়াতে আল্লাহ পানি নামান আর তা দিয়ে উৎপন্ন করেন হাদায়িকা যাতা বাহজা, মনোরম সৌন্দর্যের বাগান, যার গাছ মানুষ নিজে উৎপন্ন করতে পারত না। ৮০:৩০ আয়াতে হাদায়িক গুলব, ঘন, রিজিক হিসেবে গজানো উদ্ভিদের তালিকায়। আর এখানে, তৃতীয়বার, বাগানই পুরস্কার। প্রথম শ্রোতাদের কাছে প্রতিশ্রুতি এসেছে তাদের নিজেদের খেতখামারের ভাষায়। যে বাগানে তারা পানি দিয়েছে, যার ভেতর দিয়ে হেঁটেছে, তার নামেই তারা চিনবে পুরস্কারকে।"
          },
          {
            "en": "The count shows one more thing. In nine of the other ten grape verses the date-palm stands in the same verse; in 78:32 it is not named. The glosses of at-Tabari and Ibn Kathir account for that, since both place palms inside the word hada'iq itself: at-Tabari's orchards of palms, vines and other trees, and Ibn Kathir's orchards of palms and other things. On their reading the gardens hold the palms, and the grapes are named beside them, so two Arabic words carry a whole orchard.",
            "bn": "গণনায় আরেকটা জিনিস ধরা পড়ে। আঙুরের বাকি দশটি আয়াতের নয়টিতে একই আয়াতে খেজুর গাছও আছে। ৭৮:৩২ আয়াতে খেজুরের নাম নেই। তাবারী আর ইবন কাসীরের ব্যাখ্যায় এর জবাব মেলে, কারণ দুজনেই খেজুরকে রাখেন হাদায়িক শব্দের ভেতরেই। তাবারীর সংজ্ঞায় খেজুর, আঙুরলতা আর নানা গাছের বাগান। ইবন কাসীরের সংজ্ঞায় খেজুর আর অন্যান্য গাছের বাগান। তাঁদের পাঠে বাগানই খেজুর ধরে রাখে, আর আঙুরের নাম আসে তার পাশে। এভাবে দুটি আরবি শব্দে পুরো একটা বাগান এঁটে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Sources Leave Out",
          "bn": "সূত্রগুলোতে যা নেই"
        },
        "p": [
          {
            "en": "Some things are absent, and the absence is reported plainly. None of the eight tafsir texts consulted for this verse cites a hadith on these two words: at-Tabari, Ibn Kathir in Arabic and in abridged English, al-Qurtubi, as-Sa'di, al-Baghawi, the Muyassar and Ma'arif al-Qur'an. So this article quotes no narration for the verse, rather than attaching a narration from another setting. None of them gives an occasion of revelation either; the verse's setting is simply its place in the surah's sequence.",
            "bn": "কিছু জিনিস সূত্রগুলোতে নেই, আর সে কথাও সোজাসুজি জানিয়ে রাখা দরকার। এ আয়াতের জন্য সংগ্রহ করা আটটি তাফসীর পাঠের কোনোটিই এই দুটি শব্দের ব্যাখ্যায় কোনো হাদিস আনেনি: তাবারী, আরবি ও সংক্ষিপ্ত ইংরেজিতে ইবন কাসীর, কুরতুবী, সা'দী, বাগাভী, মুয়াসসার আর মাআরিফুল কুরআন। তাই অন্য প্রসঙ্গ থেকে কোনো বর্ণনা টেনে এনে জুড়ে না দিয়ে এ লেখা আয়াতটির জন্য কোনো হাদিস উদ্ধৃত করছে না। শানে নুযূলও কেউ উল্লেখ করেননি। সূরার ধারাবাহিকতায় আয়াতটির অবস্থানই তার প্রেক্ষাপট।"
          },
          {
            "en": "The list also keeps going, and it is left alone here on purpose. The verses that follow name further gifts, and they deserve their own reading rather than a hurried paragraph at the end of this article. What 78:32 gives on its own is a beginning. The first concrete thing named in the description of the winning is ground that grows: enclosed, planted and bearing fruit. Before anything else on that list, the God-fearing are told where they will be.",
            "bn": "তালিকাটাও এখানে থামে না, আর তাকে ইচ্ছা করেই এখানে ছুঁয়ে দেখা হচ্ছে না। এর পরের আয়াতগুলো আরও উপহারের কথা বলে। এ লেখার শেষে তাড়াহুড়ো করে এক অনুচ্ছেদে নয়, সেগুলোর প্রাপ্য আলাদা আলোচনা। ৭৮:৩২ নিজে যা দেয়, তা এক শুরু। সাফল্যের বর্ণনায় প্রথম যে বাস্তব জিনিসের নাম আসে, তা ফসল ফলানো জমি: ঘেরা, গাছ লাগানো, ফলে ভরা। তালিকার আর সবকিছুর আগে মুত্তাকীদের জানিয়ে দেওয়া হয়, তারা কোথায় থাকবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Tending Toward a Garden",
          "bn": "বাগানের আশায় পরিচর্যা"
        },
        "p": [
          {
            "en": "What does a verse of two words ask of a reader today? The Muyassar has already named who these gardens are for: those who fear their Lord and do righteous deeds. Both halves are work done now. A garden in this world is not had by wishing. Someone digs, plants and waters, then waits through seasons before the first cluster hangs. A vine set in the ground this year does not fill a basket this year. The God-fearing keep tending while the harvest is still out of sight.",
            "bn": "দুই শব্দের একটি আয়াত আজকের পাঠকের কাছে কী চায়? এ বাগান কাদের জন্য, মুয়াসসার তা আগেই বলে দিয়েছে: যারা রবকে ভয় করে আর নেক আমল করে। দুটো কাজই এখনকার। দুনিয়ার বাগানও শুধু চাইলেই পাওয়া যায় না। কাউকে মাটি খুঁড়তে হয়, চারা লাগাতে হয়, পানি দিতে হয়, তারপর মৌসুমের পর মৌসুম অপেক্ষা, তবে গিয়ে প্রথম থোকাটা ঝোলে। এ বছর লাগানো লতা এ বছরই ঝুড়ি ভরায় না। মুত্তাকীরা যত্ন চালিয়ে যায়, ফসল তখনো চোখের আড়ালে থাকলেও।"
          },
          {
            "en": "Then there is the wall. If at-Tabari is right that a hadiqa is a garden only when walls surround it, the image carries a second instruction beside the first: what you plant, you also protect. The Qur'an itself warns in 2:264 against invalidating charity with reminders or injury, which is a good deed spoiled after it was done. The application to this verse is the reader's own, not the commentators'. But someone who hopes for a walled garden there has reason to build a few walls here.",
            "bn": "তারপর দেয়ালের কথা। তাবারীর কথামতো হাদীকা যদি কেবল সেই বাগান হয় যার চারপাশে দেয়াল আছে, তাহলে ছবিটা প্রথম নির্দেশের পাশে আরেকটা নির্দেশও দেয়: যা লাগান, তা আগলেও রাখুন। কুরআন নিজেই ২:২৬৪ আয়াতে সতর্ক করে, খোঁটা দিয়ে বা কষ্ট দিয়ে নিজের দান নষ্ট কোরো না। অর্থাৎ নেক কাজ করে ফেলার পরেও তা নষ্ট হয়ে যেতে পারে। এ আয়াতের সঙ্গে কথাটা মেলানো পাঠকের নিজের কাজ, তাফসীরকারদের নয়। তবে যে ওখানে দেয়ালঘেরা বাগানের আশা করে, এখানে কিছু দেয়াল গড়ার কারণ তার আছে।"
          },
          {
            "en": "Last, the fruit on your own table. The grapes you eat carry the same name the Qur'an gave to this reward. That does not make a bunch of grapes a piece of Paradise, and none of the commentators says so. It can make it a reminder. Eat it with thanks, and let it carry the mind for a moment from the vine you can see to the garden you cannot, and from there to the deeds that the Muyassar names as the way in.",
            "bn": "শেষ কথা, আপনার নিজের থালার ফল। যে আঙুর আপনি খান, কুরআন এ পুরস্কারকে সেই নামেই ডেকেছে। তাই বলে এক থোকা আঙুর জান্নাতের টুকরো হয়ে যায় না, কোনো তাফসীরকারও তা বলেননি। তবে তা মনে করিয়ে দিতে পারে। শুকরিয়া আদায় করে খান। এক মুহূর্তের জন্য মনটাকে চোখের সামনের লতা থেকে নিয়ে যান সেই বাগানের দিকে, যা চোখে দেখা যায় না। তারপর সেই আমলের দিকে, যাকে মুয়াসসার বলেছে সেখানে ঢোকার পথ।"
          }
        ]
      }
    ]
  },
  "78:33": {
    "sections": [
      {
        "h": {
          "en": "Two Words After the Vines",
          "bn": "আঙুরলতার পরে দুটি শব্দ"
        },
        "p": [
          {
            "en": "Wa-kawa'iba atraban: and young women in the fullness of youth, all of one age. In Arabic the verse is two words, the second of three two-word verses that spell out the reward once 78:31 has announced it: for the God-fearing there is mafaz, a winning. Gardens and grapevines came in 78:32, which is read on its own page, and a brimming cup, dihaq, follows in 78:34. Each item is joined to the last by 'and', so the companions named here belong to the same promise as the gardens and the cup, and are given to the same people.",
            "bn": "ওয়া কাওয়াইবা আতরাবা: আর পূর্ণ যৌবনের তরুণী, সবাই একই বয়সের। আরবিতে আয়াতটি মাত্র দুটি শব্দ। ৭৮:৩১ আয়াত ঘোষণা দেয়, মুত্তাকীদের জন্য আছে মাফায, অর্থাৎ সাফল্য। এরপর দুই শব্দের তিনটি আয়াত সেই পুরস্কারের খুঁটিনাটি জানায়, আর এটি তার দ্বিতীয়টি। বাগান ও আঙুরলতার কথা এসেছে ৭৮:৩২ আয়াতে, যার আলোচনা আলাদা পাতায়। কানায় কানায় ভরা পানপাত্র, দিহাক, আসে ৭৮:৩৪ আয়াতে। প্রতিটি জিনিস আগেরটির সঙ্গে 'আর' দিয়ে জোড়া। তাই এখানে যে সঙ্গিনীদের কথা, তারা বাগান আর পানপাত্রের মতো একই ওয়াদার অংশ, আর একই মানুষদের জন্য।"
          },
          {
            "en": "Ma'arif al-Qur'an marks the hinge in the passage: thus far the punishment of the disbelievers was depicted, and from here the reward and blessings of the righteous believers are depicted. Al-Muyassar retells the whole stretch in a few lines. Those who fear their Lord and do righteous deeds have a winning, by entering the Garden. They have great orchards and grapes, wives young in age, of full youth and level in a single age, and a cup filled with wine. The description begins, in both, with the people who receive it.",
            "bn": "মাআরিফুল কুরআন এখানে বাঁকটা চিনিয়ে দেয়: এ পর্যন্ত কাফিরদের শাস্তির ছবি আঁকা হয়েছে, এখান থেকে নেককার মুমিনদের পুরস্কার আর নিয়ামতের ছবি। মুয়াসসার পুরো অংশটা কয়েক লাইনে নিজের ভাষায় বলে দেয়। যারা রবকে ভয় করে আর নেক আমল করে, জান্নাতে প্রবেশের মধ্য দিয়ে তাদের সাফল্য। তাদের জন্য আছে বিশাল বাগান আর আঙুর। আছে অল্প বয়সী স্ত্রী, পূর্ণ যৌবনা, একই বয়সে সমান। আর আছে শরাবে ভরা পানপাত্র। দুজনের বর্ণনাই শুরু হয় তাদের দিয়ে, যারা এসব পাবে।"
          },
          {
            "en": "Qatada reads the list the same way. In one of at-Tabari's reports he notes that the passage then describes what is in the Garden, and quotes the two verses together: hada'iqa wa-a'naban, wa-kawa'iba atraban. Then he explains: by that is meant the women, atrab, of a single age. For him the companions belong to one picture with the orchards and the vines, not to a separate subject. This article reads the verse that way too: as one line in a list of gifts, kept where the surah sets it.",
            "bn": "কাতাদাও তালিকাটা এভাবেই পড়েন। তাবারীর এক বর্ণনায় তিনি বলেন, এরপর জান্নাতে যা আছে তার বর্ণনা এসেছে, আর দুটি আয়াত একসঙ্গে পড়েন: হাদাইকা ওয়া আ'নাবা, ওয়া কাওয়াইবা আতরাবা। তারপর ব্যাখ্যা দেন: এর দ্বারা বোঝানো হয়েছে নারীদের, আতরাব, একই বয়সের। তাঁর কাছে সঙ্গিনীরা বাগান আর আঙুরলতার সঙ্গে একই ছবির অংশ, আলাদা কোনো প্রসঙ্গ নয়। এ লেখাও আয়াতটিকে সেভাবেই পড়ে: উপহারের তালিকার একটি লাইন হিসেবে, সূরা যেখানে রেখেছে সেখানেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Noun Each Reader Supplies",
          "bn": "বিশেষ্যটা বসান ব্যাখ্যাকারেরা"
        },
        "p": [
          {
            "en": "The verse names no person. Kawa'ib and atrab are both words of description, and the reader is left to see whom they describe. The commentators supply the missing noun, and not all of them supply the same one. Ibn Kathir, in Arabic, opens with it: that is, and hur who are kawa'ib. Al-Muyassar writes zawjat, wives, young in age. As-Sa'di also says wives, with a phrase of his own: wives matching what souls seek. Al-Baghawi uses jawari, young women. In at-Tabari's reports, Qatada and Ibn 'Abbas both say simply al-nisa', the women.",
            "bn": "আয়াতে কোনো মানুষের নাম নেই। কাওয়াইব আর আতরাব, দুটিই গুণ বোঝানোর শব্দ। কাদের গুণ, তা পাঠককেই বুঝে নিতে হয়। তাফসীরকারেরা অনুপস্থিত বিশেষ্যটা বসিয়ে দেন, তবে সবাই একই শব্দ বসান না। ইবন কাসীর আরবি তাফসীরের শুরুতেই লেখেন: অর্থাৎ, আর এমন হূর, যারা কাওয়াইব। মুয়াসসার লেখে যাওজাত, স্ত্রী, অল্প বয়সী। সা'দীও বলেন স্ত্রী, সঙ্গে নিজের একটি কথা জুড়ে: মনের চাওয়ার সঙ্গে মিলে যাওয়া স্ত্রী। বাগাভী ব্যবহার করেন জাওয়ারী, তরুণী। তাবারীর বর্ণনাগুলোতে কাতাদা আর ইবন আব্বাস (রাঃ) দুজনেই বলেন শুধু আন-নিসা, নারীরা।"
          },
          {
            "en": "Whether the women of the Garden are the hur created there, or the believing women of this world made new, is a question taken up with 56:35, and it is not reopened here. The point for this verse is narrower. Every source reads the two words as companions given as part of the reward, and none of the texts consulted dwells on them beyond what the words mean. Al-Baghawi gives the verse about a dozen Arabic words; al-Qurtubi, a few lines on vocabulary. That brevity is itself a lesson in how such things are spoken of.",
            "bn": "জান্নাতের নারীরা কি সেখানেই সৃষ্ট হূর, নাকি এ দুনিয়ার মুমিন নারী, যাদের নতুন করে গড়া হবে? এ প্রশ্নের আলোচনা ৫৬:৩৫ আয়াতে, এখানে তা আবার খোলা হচ্ছে না। এ আয়াতের কথা আরও সরু। সব উৎসই শব্দ দুটিকে পড়ে পুরস্কারের অংশ হিসেবে দেওয়া সঙ্গিনী বলে। আর যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই শব্দের অর্থের বাইরে এদের নিয়ে কথা বাড়ায়নি। বাগাভী পুরো আয়াতের জন্য খরচ করেন মোটে এক ডজনের মতো আরবি শব্দ। কুরতুবী লেখেন শব্দভান্ডার নিয়ে কয়েক লাইন। এমন বিষয়ে কীভাবে কথা বলতে হয়, এই সংক্ষেপই তার একটা শিক্ষা।"
          }
        ]
      },
      {
        "h": {
          "en": "Many Chains, One Meaning",
          "bn": "এক ব্যাখ্যা, বহু সূত্র"
        },
        "p": [
          {
            "en": "On kawa'ib the early authorities speak with one voice. At-Tabari gives his own reading first, nawahid in a single age, and says the people of interpretation said the like. Then he lists them: Ibn 'Abbas, through 'Ali ibn Abi Talha, nawahid; Qatada, nawahid of one age; Ibn Jurayj, al-kawa'ib are al-nawahid. Ibn Kathir has the same gloss from Ibn 'Abbas, Mujahid and more than one other. Nawahid is the word for girls who have reached the first fullness of womanhood, and every gloss stays inside that one meaning: young, and newly mature.",
            "bn": "কাওয়াইব শব্দের অর্থে প্রথম যুগের ব্যাখ্যাকারেরা এক সুরে কথা বলেন। তাবারী আগে নিজের ব্যাখ্যা দেন: নাওয়াহিদ, একই বয়সের। তারপর বলেন, তাফসীরবিদেরাও এমনটাই বলেছেন, আর তাঁদের নাম একে একে আনেন। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) বলেন নাওয়াহিদ। কাতাদা বলেন, একই বয়সের নাওয়াহিদ। ইবন জুরাইজ বলেন, কাওয়াইব মানে নাওয়াহিদ। ইবন কাসীর একই ব্যাখ্যা আনেন ইবন আব্বাস (রাঃ), মুজাহিদ ও আরও অনেকের কাছ থেকে। নাওয়াহিদ বলা হয় সেই মেয়েদের, যারা সবে নারীত্বের পূর্ণতায় পৌঁছেছে। প্রতিটি ব্যাখ্যা এই এক অর্থের ভেতরেই থাকে: তরুণী, সদ্য পরিণত।"
          },
          {
            "en": "Al-Qurtubi works on the word itself. Kawa'ib is the plural of ka'ib, and ka'ib is al-nahid; he gives the verb in two forms, ka'abat and ka''abat, and sets it beside its synonym, nahadat. Al-Baghawi says the same: young women, nawahid, singular ka'ib. Ibn Zayd, in at-Tabari, defines the word through its verb, as the one whose bosom has rounded, and that is as far as this article goes into the physical sense. As-Sa'di gives the cause instead of more detail: the word comes from their youth, their strength and their freshness.",
            "bn": "কুরতুবী কাজ করেন শব্দটা নিয়েই। কাওয়াইব হলো কা'ইবের বহুবচন, আর কা'ইব মানে নাহিদ। তিনি ক্রিয়াটির দুটি রূপ দেন, কাআবাত আর তাশদীদযুক্ত কাঅআবাত। পাশে রাখেন সমার্থক ক্রিয়া নাহাদাত। বাগাভীও একই কথা বলেন: তরুণী, নাওয়াহিদ, একবচনে কা'ইব। তাবারীর বর্ণনায় ইবন যায়দ শব্দটির সংজ্ঞা দেন ক্রিয়া দিয়ে: যার বক্ষ পূর্ণতা পেয়েছে। শারীরিক অর্থে এ লেখা এর বেশি যাবে না। সা'দী বাড়তি খুঁটিনাটির বদলে কারণটা বলেন: এ গুণ আসে তাদের যৌবন, শক্তি আর সজীবতা থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Comparison and a Poet",
          "bn": "এক উপমা, এক কবি"
        },
        "p": [
          {
            "en": "Al-Qurtubi brings two more witnesses. The first is ad-Dahhak, who reads the verse through a comparison: ka-kawa'ib al-'adhara, like the kawa'ib among virgins. The second is a line of poetry by Qays ibn 'Asim, which al-Qurtubi introduces with the words 'and from it', that is, as an instance of the word in the Arabs' own speech. In the line, a ka'ib is described as a young woman who has not known what hardship is. Al-Qurtubi quotes it for the sense of the word and draws no further lesson from it.",
            "bn": "কুরতুবী আরও দুজন সাক্ষী আনেন। প্রথমজন দাহহাক, যিনি আয়াতটি পড়েন একটি উপমার ভেতর দিয়ে: কা-কাওয়াইবিল আযারা, কুমারীদের মধ্যে যারা কাওয়াইব, তাদের মতো। দ্বিতীয়টি কায়স ইবন আসিমের একটি কবিতার চরণ। কুরতুবী সেটি আনেন 'এ থেকেই' কথাটি দিয়ে, অর্থাৎ আরবদের নিজেদের ভাষায় শব্দটির ব্যবহারের নমুনা হিসেবে। চরণটিতে কা'ইব বলা হয়েছে এমন তরুণীকে, যে কষ্ট কী জিনিস তা জানেনি। কুরতুবী শব্দের অর্থ দেখাতেই চরণটি উদ্ধৃত করেন, এ থেকে আর কোনো শিক্ষা টানেন না।"
          },
          {
            "en": "The poet's phrase, one who has not known hardship, sits easily beside a Garden that Ibn Kathir, two verses on, calls free of every shortcoming, though the link is drawn here and not by al-Qurtubi. Ibn Kathir joins the word to others: they are abkar, virgins, and 'urub, and atrab, of one age, and he says the explanation was already given in Surat al-Waqi'ah. That discussion ships with 56:37 and is not repeated. What matters for this verse is the plain ground on which all these readers meet: the word describes youth in its fullness.",
            "bn": "কবির কথাটি, যে কষ্ট কী জানেনি, সহজেই মিলে যায় এমন এক জান্নাতের সঙ্গে, যার সম্পর্কে ইবন কাসীর দুই আয়াত পরে বলেন, সেখানের সবকিছু সব ঘাটতি থেকে মুক্ত। তবে এ যোগসূত্র এখানে টানা হলো, কুরতুবী নিজে টানেননি। ইবন কাসীর শব্দটির সঙ্গে আরও কয়েকটি শব্দ জুড়ে দেন: তারা আবকার, কুমারী, তারা উরুব, তারা আতরাব, একই বয়সের। তিনি বলেন, এর ব্যাখ্যা আগেই সূরা ওয়াকিয়ায় দেওয়া হয়েছে। সে আলোচনা আছে ৫৬:৩৭ আয়াতের লেখায়, এখানে পুনরাবৃত্তি করা হচ্ছে না। এ আয়াতের জন্য জরুরি হলো সেই সাদামাটা জায়গাটা, যেখানে এই সব ব্যাখ্যাকার এক হন: শব্দটি পূর্ণ যৌবনের বর্ণনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Level Ones and Agemates",
          "bn": "সমান যারা, সমবয়সী যারা"
        },
        "p": [
          {
            "en": "The second word, atrab, is glossed in two ways that come to the same thing. Ibn 'Abbas, through 'Ali ibn Abi Talha, says mustawiyat, the level ones, and through a second chain in at-Tabari, the women who are level. Qatada says of one age. Al-Baghawi joins the two: level in age. Al-Qurtubi calls them aqran in age, peers, gives the singular as tirb, and refers back to Surat al-Waqi'ah. Al-Muyassar puts youth first: wives young in age, level in a single age. Each of these glosses measures years and nothing else.",
            "bn": "দ্বিতীয় শব্দ আতরাবের ব্যাখ্যা আসে দুই ভাবে, তবে দুটোর অর্থ একই জায়গায় গিয়ে মেলে। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) বলেন মুস্তাওয়িয়াত, যারা সমান। তাবারীর আরেক সূত্রে তাঁর কথা: সমান নারীরা। কাতাদা বলেন, একই বয়সের। বাগাভী দুটোকে এক করেন: বয়সে সমান। কুরতুবী বলেন বয়সে আকরান, সমকক্ষ। একবচন দেন তিরব, আর পাঠককে ফিরিয়ে দেন সূরা ওয়াকিয়ার আলোচনায়। মুয়াসসার আগে রাখে যৌবনকে: অল্প বয়সী স্ত্রী, একই বয়সে সমান। এসব ব্যাখ্যার প্রতিটি মাপে কেবল বয়স, আর কিছু নয়।"
          },
          {
            "en": "Two of at-Tabari's reports reach for another word. Ibn Zayd explains atrab first as level ones, then gives the everyday idiom behind it: so-and-so is the tirb of so-and-so. Then he puts it in a single word, al-lidat. Mujahid, in a report that reaches at-Tabari through Ibn Jurayj, gives only that word for the whole phrase: lidat, agemates. The idiom shows the word at home in ordinary speech, said of two women who are the same age. The longer discussion of atrab, with the number of years some sources name, belongs to 56:37.",
            "bn": "তাবারীর দুটি বর্ণনা আরেকটি শব্দের আশ্রয় নেয়। ইবন যায়দ প্রথমে আতরাবের অর্থ বলেন, যারা সমান। তারপর তার পেছনের চলতি বুলিটা দেন: অমুক নারী অমুকের তিরব। শেষে এক শব্দে বলেন, আল-লিদাত। ইবন জুরাইজের সূত্রে তাবারীর কাছে পৌঁছানো এক বর্ণনায় মুজাহিদ পুরো বাক্যাংশের জন্য শুধু এই শব্দটিই দেন: লিদাত, সমবয়সী। বুলিটি দেখায়, শব্দটি সাধারণ মানুষের মুখের কথায় চলত, একই বয়সের দুজন নারীর বেলায়। আতরাবের বিস্তারিত আলোচনা, কিছু উৎস যে বয়সের সংখ্যা বলে তা সহ, আছে ৫৬:৩৭ আয়াতের লেখায়।"
          },
          {
            "en": "The reports also vary in how they take the verse. Ibn 'Abbas through 'Ali ibn Abi Talha, and Ibn Zayd, gloss the two words one at a time: kawa'ib means this, atrab means that. Ibn 'Abbas through the second chain, and Mujahid, gloss the verse as a single phrase: the level women, or simply agemates. Both ways arrive at the same reading. The two words are not two separate gifts but one description: young companions who are equal in their years.",
            "bn": "বর্ণনাগুলো আয়াতটিকে ধরেও ভিন্ন ভিন্নভাবে। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) আর ইবন যায়দ শব্দ দুটির ব্যাখ্যা দেন আলাদা আলাদা করে: কাওয়াইব মানে এই, আতরাব মানে ওই। দ্বিতীয় সূত্রে ইবন আব্বাস (রাঃ) আর মুজাহিদ পুরো আয়াতটিকে একটি বাক্যাংশ ধরে ব্যাখ্যা দেন: সমান নারীরা, কিংবা শুধু সমবয়সীরা। দুই পথই পৌঁছায় একই জায়গায়। শব্দ দুটি আলাদা দুটি উপহার নয়, একটিই বর্ণনা: বয়সে সমান তরুণী সঙ্গিনী।"
          }
        ]
      },
      {
        "h": {
          "en": "The Way Agemates Keep Company",
          "bn": "সমবয়সীদের মেলামেশার ধরন"
        },
        "p": [
          {
            "en": "As-Sa'di adds a sentence that none of the other texts consulted gives. Atrab, he says, are those of one close age, and it is the habit of agemates to be friendly with one another and to keep one another's company: muta'allifat, muta'ashirat. He then names an age, a number discussed with 56:37, and calls it the most balanced age of youth. His observation is drawn from ordinary life, where people of the same age find each other's company easy. Read his way, the word speaks of ease among them as well as youth.",
            "bn": "সা'দী এমন একটি বাক্য যোগ করেন, যা দেখা অন্য কোনো তাফসীরে নেই। তাঁর ভাষায় আতরাব হলো কাছাকাছি একই বয়সের যারা। আর সমবয়সীদের স্বভাবই হলো একে অন্যের সঙ্গে মিলেমিশে থাকা, একসঙ্গে সময় কাটানো: মুতাআল্লিফাত, মুতাআশিরাত। এরপর তিনি একটি বয়সের কথা বলেন, যে সংখ্যার আলোচনা ৫৬:৩৭ আয়াতে আছে, আর সেটিকে বলেন যৌবনের সবচেয়ে ভারসাম্যপূর্ণ বয়স। তাঁর পর্যবেক্ষণটা নেওয়া রোজকার জীবন থেকে। একই বয়সের মানুষ একে অন্যের সঙ্গে সহজে মেশে। তাঁর মতো করে পড়লে শব্দটি শুধু যৌবনের নয়, তাদের মধ্যকার স্বস্তিরও কথা বলে।"
          },
          {
            "en": "This is as-Sa'di's reading of a word, and it is reported as his. It sits beside what he says of the companions in general, that they are wives matching what souls seek. The passage then closes, in 78:35, on hearing no idle talk and no lie there, a verse with its own page. Taken together, the description is of a company in which nothing grates. Nothing in it describes, ranks or measures any woman living now, and no one should use it to; the sources describe the Garden, and only the Garden.",
            "bn": "এটি একটি শব্দের ব্যাপারে সা'দীর ব্যাখ্যা, আর তাঁর ব্যাখ্যা হিসেবেই এখানে আনা হলো। সঙ্গিনীদের সম্পর্কে তাঁর সাধারণ কথাটির পাশে এটি বসে: তারা মনের চাওয়ার সঙ্গে মিলে যাওয়া স্ত্রী। এরপর ৭৮:৩৫ আয়াতে অংশটি শেষ হয় এ কথায় যে সেখানে কোনো অসার কথা বা মিথ্যা কানে আসবে না। সে আয়াতের আলোচনা আলাদা পাতায়। সব মিলিয়ে ছবিটা এমন এক সঙ্গের, যেখানে কোনো কিছু খোঁচা দেয় না। এর কিছুই আজকের কোনো নারীর বর্ণনা নয়। কোনো নারীকে মাপার বা ছোট-বড় করার কাজে একে ব্যবহার করাও চলে না। উৎসগুলো বর্ণনা দেয় শুধু জান্নাতের।"
          }
        ]
      },
      {
        "h": {
          "en": "A Report Named, Not Quoted",
          "bn": "নাম নেওয়া বর্ণনা, উদ্ধৃতি নয়"
        },
        "p": [
          {
            "en": "None of the eight tafsir texts consulted attaches a sound hadith to this verse, and none gives an occasion of revelation; the verse's setting is its place in the list. Ibn Kathir, in Arabic, brings one report through Ibn Abi Hatim, from Abu Umama, raised to the Prophet ﷺ, on the people of the Garden and a passing cloud. Its chain runs through al-Qasim ibn Abi l-Qasim ad-Dimashqi, and the text consulted gives it no grading. The abridged English leaves it out. It is named here, not quoted, and nothing in this article rests on it.",
            "bn": "যে আটটি তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো সহীহ হাদিস জোড়েনি। শানে নুযূলও কেউ বলেননি। তালিকার ভেতরে আয়াতটির অবস্থানই তার প্রেক্ষাপট। ইবন কাসীর আরবি তাফসীরে ইবন আবী হাতিমের সূত্রে আবূ উমামা (রাঃ) থেকে নবী ﷺ পর্যন্ত পৌঁছানো একটি বর্ণনা আনেন। বিষয়: জান্নাতবাসী আর তাদের উপর দিয়ে বয়ে যাওয়া এক মেঘ। এর সনদ গেছে কাসিম ইবন আবিল কাসিম দিমাশকীর মধ্য দিয়ে, আর দেখা পাঠে এর কোনো মান বলা নেই। সংক্ষিপ্ত ইংরেজি সংস্করণে বর্ণনাটি নেই। তাই এখানে শুধু এর নাম নেওয়া হলো, উদ্ধৃতি নয়। এ লেখার কোনো কথা এর উপর দাঁড়িয়ে নেই।"
          },
          {
            "en": "That leaves the verse to its own words, which is no loss. The Qur'an gives these companions two words and moves straight on to the cup in 78:34. The early authorities, asked what the words mean, answered in a word or two each: nawahid, mustawiyat, lidat. Nobody in at-Tabari's list adds a story or a scene. Their restraint is worth copying. To say plainly what a word means, and then to stop, is a form of respect for the subject and for whoever is listening, at any age, at home or in a lesson.",
            "bn": "ফলে আয়াতটি থাকে তার নিজের শব্দের হাতে, আর তাতে কোনো ক্ষতি নেই। কুরআন এই সঙ্গিনীদের জন্য দুটি শব্দ খরচ করে, তারপর সোজা চলে যায় ৭৮:৩৪ আয়াতের পানপাত্রে। প্রথম যুগের ব্যাখ্যাকারদের কাছে শব্দ দুটির অর্থ জানতে চাওয়া হলে তাঁরা প্রত্যেকে জবাব দিয়েছেন এক-দুই শব্দে: নাওয়াহিদ, মুস্তাওয়িয়াত, লিদাত। তাবারীর তালিকায় কেউ কোনো কাহিনি বা দৃশ্য জুড়ে দেননি। তাঁদের এ সংযম অনুসরণের যোগ্য। শব্দের অর্থ সোজা ভাষায় বলে থেমে যাওয়া, বিষয়টির প্রতি এবং যে শুনছে তার প্রতি সম্মান। শ্রোতা যে বয়সেরই হোক, ঘরে হোক বা দরসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear First, Then the Gift",
          "bn": "আগে তাকওয়া, পরে উপহার"
        },
        "p": [
          {
            "en": "The reward is for al-muttaqin, and al-Muyassar spells out who they are: those who fear their Lord and do righteous deeds. In 78:36 the whole list is then called a recompense from your Lord, a gift made sufficient, and Ibn Kathir in English reads it as given by His favour, a kindness, mercy and gift, sufficient and abundant. So the companions of this verse are not wages a person collects by right. They are part of a gift from the Lord of the heavens and the earth, to people who feared Him while the Garden was unseen.",
            "bn": "পুরস্কারটা আল-মুত্তাকীনের জন্য, আর মুয়াসসার খুলে বলে তারা কারা: যারা রবকে ভয় করে আর নেক আমল করে। এরপর ৭৮:৩৬ আয়াতে গোটা তালিকাকে বলা হয় তোমার রবের পক্ষ থেকে প্রতিদান, যথেষ্ট পরিমাণ দান। ইবন কাসীরের ইংরেজি সংস্করণ একে পড়ে তাঁর অনুগ্রহে দেওয়া জিনিস হিসেবে: দয়া, রহমত, উপহার, যথেষ্ট ও প্রচুর। তাই এ আয়াতের সঙ্গিনীরা এমন মজুরি নয়, যা কেউ নিজের অধিকারে আদায় করে নেয়। তারা আসমান ও জমিনের রবের দেওয়া উপহারের অংশ, সেই মানুষদের জন্য, যারা জান্নাত না দেখেই তাঁকে ভয় করেছে।"
          },
          {
            "en": "That gives the verse its practical edge. A Muslim who longs for what the Garden holds is pointed back to the condition, not to the details: fear of Allah now, in the eyes, the tongue and the home. The next verse adds the cup, and the verse after that adds clean speech, so the whole picture is of pleasures that carry no harm. The way there runs through keeping today's gaze, words and household within what Allah allows. Ask Him for the Garden, and leave its details where the commentators left them: with Him.",
            "bn": "এখান থেকেই আয়াতটির বাস্তব শিক্ষা। যে মুসলিম জান্নাতের নিয়ামতের আশা করে, আয়াত তাকে খুঁটিনাটির দিকে নয়, শর্তের দিকে ফিরিয়ে দেয়: এখনই আল্লাহকে ভয় করা, চোখে, জিহ্বায় আর ঘরে। পরের আয়াত যোগ করে পানপাত্র, তার পরেরটি পবিত্র কথা। পুরো ছবিটা তাই এমন আনন্দের, যাতে কোনো ক্ষতি লেগে নেই। সেখানে পৌঁছানোর পথ হলো আজকের দৃষ্টি, কথা আর সংসারকে আল্লাহর অনুমোদিত সীমার ভেতরে রাখা। তাঁর কাছে জান্নাত চান। আর তার খুঁটিনাটি রেখে দিন সেখানেই, যেখানে তাফসীরকারেরা রেখেছেন: তাঁর হাতে।"
          }
        ]
      }
    ]
  },
  "78:34": {
    "sections": [
      {
        "h": {
          "en": "One Noun, One Rare Word",
          "bn": "একটি বিশেষ্য, একটি বিরল শব্দ"
        },
        "p": [
          {
            "en": "Wa-ka'san dihaqa: and a cup, dihaq. The verse is two Arabic words long and closes the short run of gifts that opened after 78:31 promised the God-fearing a winning. Gardens and grapevines came in 78:32, companions in 78:33, and now something to drink. The first word, ka's, is familiar from other descriptions of the Garden: 37:45, 52:23, 56:18, 76:5 and 76:17 all have it. The second word is not familiar at all. Dihaq, and the root it comes from, appear in the Qur'an only here.",
            "bn": "ওয়া কা'সান দিহাকা: আর পানপাত্র, যা দিহাক। আরবিতে আয়াতটি মাত্র দুই শব্দের। ৭৮:৩১ মুত্তাকীদের সাফল্যের ওয়াদা দেওয়ার পর উপহারের যে ছোট তালিকা শুরু হয়েছিল, তা শেষ হয় এখানে। ৭৮:৩২ আয়াতে এসেছে বাগান আর আঙুরলতা, ৭৮:৩৩ আয়াতে সঙ্গিনী, এবার পানীয়। প্রথম শব্দ কা'স জান্নাতের অন্য বর্ণনা থেকেও চেনা: ৩৭:৪৫, ৫২:২৩, ৫৬:১৮, ৭৬:৫ আর ৭৬:১৭, সবখানেই তা আছে। দ্বিতীয় শব্দটি মোটেও চেনা নয়। দিহাক, আর যে ধাতু থেকে তা এসেছে, কুরআনে আছে শুধু এখানেই।"
          },
          {
            "en": "So the early readers were asked about it, and their answers fall into three groups: a cup that is full, cups in succession, and a drink that is pure. Al-Baghawi sets out all three in a line or two and stops. At-Tabari gives the chains behind them, and al-Qurtubi adds what the Arabs did with the word in their poems and daily speech. This page follows the three in turn. What a ka's is, and why it loses the name when empty, has been told at 37:45 and 76:5.",
            "bn": "তাই প্রথম যুগের আলেমদের কাছে শব্দটি নিয়ে প্রশ্ন এসেছে। তাঁদের উত্তর তিন দলে ভাগ হয়: ভরা পেয়ালা, একের পর এক আসা পেয়ালা, আর নির্মল পানীয়। বাগাভী এক-দুই লাইনেই তিনটি বলে থেমে যান। তাবারী দেন সেগুলোর সনদ। আরবরা কবিতায় আর রোজকার কথায় শব্দটি কীভাবে বলত, কুরতুবী তা যোগ করেন। এখানে তিনটি অর্থই একে একে দেখা হবে। কা'স আসলে কী, আর খালি হলে কেন তার সেই নাম থাকে না, সে কথা ৩৭:৪৫ ও ৭৬:৫ আয়াতের আলোচনায় বলা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Servant Brings It Full",
          "bn": "খাদেম আনল ভরা পেয়ালা"
        },
        "p": [
          {
            "en": "At-Tabari's first report is not a definition but a small scene. Ibn 'Abbas (RA) said to his servant: give me a drink, dihaq. The boy came back with it full. This, said Ibn 'Abbas, is the dihaq. Nobody in the story explains a root or quotes a poet. The servant understood the word well enough to act on it, and the vessel in his hand became the explanation. Two further chains in at-Tabari give the same sense from Ibn 'Abbas in a single word each, one saying full and the other filled up.",
            "bn": "তাবারীর প্রথম বর্ণনা কোনো সংজ্ঞা নয়, ছোট এক দৃশ্য। ইবন আব্বাস (রাঃ) তাঁর খাদেমকে বললেন: আমাকে পান করাও, দিহাক। ছেলেটি পেয়ালা ভরে নিয়ে এল। ইবন আব্বাস (রাঃ) বললেন, এটাই দিহাক। এ ঘটনায় কেউ ধাতু বিশ্লেষণ করেনি, কোনো কবির নামও নেয়নি। শব্দটা খাদেম এতটাই বুঝত যে শুনেই কাজ করেছে, আর তার হাতের পাত্রটাই হয়ে গেছে ব্যাখ্যা। তাবারীর আরও দুটি সনদে ইবন আব্বাস (রাঃ) থেকে একই অর্থ এসেছে এক শব্দ করে: একটিতে ভরা, অন্যটিতে পরিপূর্ণ।"
          },
          {
            "en": "Others say the same. Al-Hasan says full, and Ibn Zayd says filled. Qatada chooses a stronger word, mutra'a, brimming, and puts it beside full. Mujahid, in two of at-Tabari's chains, also says full. Ibn Kathir gathers four of these names, Mujahid, al-Hasan, Qatada and Ibn Zayd, under one gloss: the full and brimming cup. Al-Qurtubi lists al-Hasan, Qatada, Ibn Zayd and Ibn 'Abbas (RA) for it, and as-Sa'di and al-Muyassar, in their short retellings, both simply write filled.",
            "bn": "অন্যরাও একই কথা বলেন। হাসান বলেন ভরা, ইবন যায়দ বলেন পূর্ণ করা। কাতাদা আরও জোরালো শব্দ নেন, মুতরাআ, মানে কানায় কানায় ভরা, আর তার পাশেই রাখেন ভরা শব্দটি। তাবারীর দুটি সনদে মুজাহিদও বলেন ভরা। ইবন কাসীর এঁদের চারজনকে, মুজাহিদ, হাসান, কাতাদা ও ইবন যায়দকে, এক ব্যাখ্যার নিচে আনেন: ভরা, উপচে পড়ার মতো পেয়ালা। কুরতুবী এ মতে নাম নেন হাসান, কাতাদা, ইবন যায়দ ও ইবন আব্বাস (রাঃ)-এর। সা'দী আর মুয়াসসার সংক্ষেপে আয়াতটি বলতে গিয়ে দুজনেই লেখেন, পূর্ণ।"
          },
          {
            "en": "Al-Qurtubi shows the word at work. One says adhaqtu al-ka's, he writes, meaning I filled the cup. He then quotes Khidash ibn Zuhayr, whose line describes a man named 'Amir arriving in search of hospitality, and the hosts filling for him a cup dihaq. In that line the full cup is a courtesy. It is what a generous house puts before a guest, and a half measure would have said something about the host. Al-Qurtubi quotes it for the word alone; that thought about the host, and the link with the Garden's welcome, are this page's own.",
            "bn": "শব্দটি মুখে মুখে কীভাবে চলত, কুরতুবী তা দেখান। তিনি লেখেন, আদহাকতুল কা'স বলা হয় পেয়ালা ভরে দিয়েছি বোঝাতে। এরপর আনেন খিদাশ ইবন যুহাইরের এক পঙ্‌ক্তি। সেখানে আমির নামে একজন মেহমান হতে আসে, আর গৃহকর্তারা তার জন্য দিহাক পেয়ালা ভরে দেয়। ওই পঙ্‌ক্তিতে ভরা পেয়ালা মানে আপ্যায়ন। উদার ঘর মেহমানের সামনে এটাই রাখে, আধভরা দিলে কথা উঠত গৃহকর্তাকে নিয়েই। কুরতুবী পঙ্‌ক্তিটি এনেছেন কেবল শব্দের অর্থ দেখাতে। গৃহকর্তাকে নিয়ে কথাটা আর জান্নাতের আপ্যায়নের সঙ্গে মিলটা এই লেখার নিজের ভাবনা।"
          }
        ]
      },
      {
        "h": {
          "en": "One Cup Behind Another",
          "bn": "এক পেয়ালার পেছনে আরেক পেয়ালা"
        },
        "p": [
          {
            "en": "The second answer looks past the single vessel. Sa'id ibn Jubayr says dihaq means successive, cups that follow on from each other, and Mujahid says the same in at-Tabari, in Ibn Kathir and in al-Baghawi. 'Amr ibn Dinar heard Ibn 'Abbas (RA) being asked about the verse, and the answer he heard was dirakan. Ibn Wahb, who passes the report on, explains that rare word: that of which one part follows another. Here the gift is not measured by how high the drink stands in the cup but by the absence of a gap.",
            "bn": "দ্বিতীয় উত্তরটি একটিমাত্র পাত্রে আটকে থাকে না। সাঈদ ইবন জুবাইর বলেন, দিহাক মানে ধারাবাহিক, একটার পর একটা আসতে থাকা পেয়ালা। তাবারী, ইবন কাসীর ও বাগাভী তিনজনের কিতাবেই মুজাহিদও একই কথা বলেন। আমর ইবন দীনার শুনেছেন, ইবন আব্বাস (রাঃ)-কে আয়াতটি নিয়ে জিজ্ঞেস করা হচ্ছে, আর তিনি জবাব দিচ্ছেন: দিরাকান। বিরল এই শব্দের মানে খুলে বলেন বর্ণনাকারী ইবন ওয়াহব: যার এক অংশ আরেক অংশের পিছু পিছু আসে। পেয়ালায় পানীয় কতটা উঁচু, এখানে উপহারের মাপ তা নয়। মাপ হলো, মাঝখানে কোনো ফাঁক নেই।"
          },
          {
            "en": "Mujahid and Ibn 'Abbas (RA) therefore stand on both lists, full and successive, and some reports simply join the two. Ibn Kathir gives Ibn 'Abbas's gloss as filled, successive, which the published English renders 'Continuously filled.' At-Tabari's own opening does the same: a cup that is full and keeps coming to its drinkers, in abundance and fullness. Yet when he lists the reports he still gives successive a heading of its own, introduced with 'others said'. He also keeps a one-word answer from Abu Hurayra (RA), damadim, among the earlier reports and does not explain it.",
            "bn": "তাই মুজাহিদ আর ইবন আব্বাস (রাঃ)-এর নাম দুই তালিকাতেই আছে, ভরা আর ধারাবাহিক। কিছু বর্ণনা আবার দুটিকে জুড়েই দেয়। ইবন কাসীর ইবন আব্বাস (রাঃ)-এর ব্যাখ্যা লেখেন এভাবে: পূর্ণ, একের পর এক। প্রকাশিত ইংরেজিতে তা হয়েছে 'অবিরাম ভরা'। তাবারীর নিজের প্রথম কথাটিও এমন: ভরা পেয়ালা, যা পানকারীদের কাছে আসতেই থাকে, প্রাচুর্যে আর পূর্ণতায়। তবু বর্ণনা সাজানোর সময় তিনি ধারাবাহিক অর্থটিকে আলাদা শিরোনাম দেন, 'অন্যরা বলেছেন' বলে। আবু হুরায়রা (রাঃ)-এর এক শব্দের একটি উত্তরও তিনি আগের বর্ণনাগুলোর মধ্যে রাখেন, দামাদিম। তার কোনো ব্যাখ্যা দেন না।"
          },
          {
            "en": "Al-Qurtubi offers a picture for this sense, and it comes from stones. The Arabs used a verb of the same root, iddahaqat, for stones that cling hard together, each one set into the next. What comes in succession, he says, is like what is interlocked. Think of a wall with no daylight between its stones, and then of a kindness with no empty stretch between one giving and the next. The stones are his comparison; the kindness is how this page hears it.",
            "bn": "এ অর্থের জন্য কুরতুবী যে ছবি দেন, তা পাথরের। একই ধাতুর একটি ক্রিয়া, ইদ্দাহাকাত, আরবরা বলত এমন পাথর নিয়ে, যেগুলো শক্ত হয়ে গায়ে গায়ে লেগে থাকে, একটা আরেকটার ভেতরে বসানো। তিনি বলেন, যা একের পর এক আসে, তা যেন পরস্পর গেঁথে থাকা জিনিসেরই মতো। এমন এক দেয়ালের কথা ভাবুন, যার পাথরের ফাঁকে আলোও ঢোকে না। এবার ভাবুন এমন অনুগ্রহের কথা, যার এক দান আর পরের দানের মাঝে কোনো শূন্য সময় নেই। পাথরের তুলনাটা তাঁর, অনুগ্রহের কথাটা এই লেখার।"
          }
        ]
      },
      {
        "h": {
          "en": "Pressed Until It Ran Clear",
          "bn": "নিংড়ে স্বচ্ছ করা পানীয়"
        },
        "p": [
          {
            "en": "The third answer is about what is in the cup rather than how much. 'Ikrima, in a report at-Tabari carries through Ibn Jurayj, says dihaq means safiya, pure or clear. Ibn Kathir and al-Baghawi record the same from him, and al-Qurtubi adds a second name, Zayd ibn Aslam. This is the smallest group, yet none of the commentaries read here dismisses it. At-Tabari, whose own opening spoke of fullness and succession, gives it a heading of its own and adds no word against it.",
            "bn": "তৃতীয় উত্তরটি পেয়ালায় কতটা আছে তা নিয়ে নয়, কী আছে তা নিয়ে। ইবন জুরাইজের সূত্রে তাবারীর আনা এক বর্ণনায় ইকরিমা বলেন, দিহাক মানে সাফিয়া, অর্থাৎ নির্মল বা স্বচ্ছ। ইবন কাসীর আর বাগাভীও তাঁর থেকে এটাই লেখেন। কুরতুবী আরেকটি নাম যোগ করেন, যায়দ ইবন আসলাম। এ দলটিই সবচেয়ে ছোট। তবু এখানে দেখা কোনো তাফসীর একে বাতিল করে না। তাবারীর নিজের প্রথম কথাটি ছিল পূর্ণতা আর ধারাবাহিকতা নিয়ে। তবু এ মতকে তিনি আলাদা শিরোনাম দেন, এর বিরুদ্ধে কিছুই বলেন না।"
          },
          {
            "en": "How would a word for fullness come to mean clarity? Al-Qurtubi gives an explanation from al-Qushayri. Dihaq, on this account, is the plural of dahaq, two pieces of wood between which a leg is squeezed. The cup stands for the wine in it, so the phrase would mean a wine that has been through the press, squeezed out and then made clear. Al-Qurtubi also quotes an unnamed poet who tells someone that they are dearer to his heart than a cup dihaq is to the thirsty.",
            "bn": "যে শব্দে ভরা বোঝায়, তাতে স্বচ্ছতা আসে কীভাবে? কুরতুবী কুশাইরীর একটি ব্যাখ্যা আনেন। এ মতে দিহাক হলো দাহাক শব্দের বহুবচন। দাহাক মানে দুটি কাঠ, যার মাঝখানে পা চেপে ধরা হয়। আর পেয়ালা বলতে এখানে বোঝানো হচ্ছে ভেতরের শরাব। তাহলে অর্থ দাঁড়ায় এমন শরাব, যা চাপের ভেতর দিয়ে গেছে, নিংড়ে বের করে তারপর স্বচ্ছ করা হয়েছে। কুরতুবী নাম না বলে এক কবির পঙ্‌ক্তিও আনেন। কবি একজনকে বলছেন, পিপাসার্তের কাছে দিহাক পেয়ালা যতটা প্রিয়, আমার অন্তরে তুমি তার চেয়েও প্রিয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Phrase From His Father",
          "bn": "পিতার মুখে শোনা কথা"
        },
        "p": [
          {
            "en": "Two short reports on this very phrase stand side by side in Sahih al-Bukhari. The second (3840), given here only in gist, is a memory of Ibn 'Abbas (RA): in the time before Islam he had heard his father, al-'Abbas (RA), ask for a cup in these same two words, ka'san dihaqa. So the phrase was already in use as a request before the verse came down. The report does not say what was poured. It is a witness to living speech, and this page takes nothing more from it.",
            "bn": "ঠিক এই কথাটি নিয়েই সহীহ বুখারীতে পাশাপাশি দুটি ছোট বর্ণনা আছে। দ্বিতীয়টি (৩৮৪০) এখানে শুধু সারকথায় বলা হলো। সেটি ইবন আব্বাস (রাঃ)-এর একটি স্মৃতি: ইসলামের আগের যুগে তিনি নিজের পিতা আব্বাস (রাঃ)-কে ঠিক এই দুটি শব্দে, কা'সান দিহাকা বলে, পেয়ালা চাইতে শুনেছেন। অর্থাৎ আয়াত নাযিলের আগেই কথাটি ফরমায়েশ হিসেবে চালু ছিল। কী ঢালা হয়েছিল, বর্ণনায় তা নেই। এটি জীবন্ত মুখের ভাষার একটি প্রমাণ, এই লেখা এখান থেকে এর বেশি কিছু নেয় না।"
          },
          {
            "en": "The first of the two (3839) belongs to 'Ikrima. Husain narrated that 'Ikrima said: \"Kasan Dihaqa means glass full (of something) followed successively with other full glasses.\" The published English is longer than the Arabic, which has only two words of explanation, full and successive. Neither report is a saying of the Prophet ﷺ: one is 'Ikrima explaining a phrase, the other Ibn 'Abbas (RA) remembering how it was used.",
            "bn": "দুটির প্রথমটি (৩৮৩৯) ইকরিমার। হুসাইন বর্ণনা করেন, কা'সান দিহাকা সম্পর্কে ইকরিমা বলেছেন: \"ভরা, একের পর এক।\" (আমাদের অনুবাদ) প্রকাশিত ইংরেজি অনুবাদটি আরবির চেয়ে লম্বা। আরবিতে ব্যাখ্যা মাত্র দুটি শব্দ: ভরা আর ধারাবাহিক। দুটি বর্ণনার কোনোটিই নবী ﷺ-এর বাণী নয়। একটিতে ইকরিমা কথাটির মানে বলছেন, অন্যটিতে ইবন আব্বাস (রাঃ) মনে করছেন তা কীভাবে বলা হতো।"
          },
          {
            "en": "So the reports about 'Ikrima differ. At-Tabari, Ibn Kathir and al-Baghawi give his answer as pure; al-Bukhari gives it as full and successive; al-Qurtubi names him under successive and again under pure. At-Tabari also has the words full and successive through Husain from 'Ikrima, but there they go back to Ibn 'Abbas (RA). None of these books explains the difference, and this page does not decide it for them. It is another reason to hold the three meanings with an open hand.",
            "bn": "তাই ইকরিমা থেকে আসা বর্ণনাগুলো এক রকম নয়। তাবারী, ইবন কাসীর ও বাগাভী তাঁর উত্তর লেখেন নির্মল। বুখারীতে তাঁর উত্তর ভরা ও ধারাবাহিক। কুরতুবী তাঁর নাম রাখেন ধারাবাহিক অর্থের নিচে, আবার নির্মল অর্থের নিচেও। ভরা আর ধারাবাহিক, এই কথাটি তাবারীও আনেন, হুসাইন থেকে, ইকরিমার সূত্রে। তবে সেখানে তা পৌঁছায় ইবন আব্বাস (রাঃ) পর্যন্ত। এ পার্থক্যের কারণ এসব কিতাবের কোনোটি বলে না, এই লেখাও তাদের হয়ে রায় দেয় না। তিনটি অর্থের কোনোটিকেই চূড়ান্ত বলে আঁকড়ে না ধরার এটি আরও এক কারণ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Hard Root, Gently Used",
          "bn": "কঠিন ধাতু, কোমল ব্যবহার"
        },
        "p": [
          {
            "en": "The family this word comes from is rough. At-Tabari traces dihaq to dahq, which he explains as pressing on a person again and again, with force and harshness. From Abu 'Amr, al-Qurtubi has dahaq as a kind of torment, and from al-Mubarrad the madhuq is someone tormented in every way, with no opening for relief. It is a surprising place to find the name of a gift, yet at-Tabari builds his explanation on it.",
            "bn": "শব্দটি যে পরিবার থেকে এসেছে, তা বেশ রুক্ষ। তাবারী দিহাকের মূল খুঁজে পান দাহ্‌ক শব্দে। তাঁর ব্যাখ্যায় এর মানে কারও ওপর বারবার চাপ দিতে থাকা, জোরে আর কঠোরভাবে। কুরতুবী আবু আমর থেকে লেখেন, দাহাক এক ধরনের শাস্তি। আর মুবাররাদ থেকে লেখেন, মাদহূক সেই ব্যক্তি, যাকে সব রকমে কষ্ট দেওয়া হচ্ছে, স্বস্তির কোনো ফাঁকও নেই। উপহারের নাম এমন জায়গায় পাওয়া অবাক করার মতো। অথচ তাবারী নিজের ব্যাখ্যা দাঁড় করান এর ওপরেই।"
          },
          {
            "en": "What crosses over, in his account, is not the pain but the persistence. Pressure that does not let up becomes a cup that does not let up: so too, he says, the dihaq cup keeps coming to those who drink from it, in abundance and fullness. The surah itself gives this a setting. A few verses earlier, in 78:30, those who denied were told that nothing would be added for them but torment. Here the thing that keeps arriving is a drink. That pairing is this page's observation; the commentators do not draw it, and it licenses nothing against any living person or community.",
            "bn": "তাঁর ব্যাখ্যায় এক অর্থ থেকে আরেক অর্থে যা পার হয়ে আসে, তা কষ্ট নয়, লেগে থাকা। যে চাপ থামে না, তা হয়ে যায় এমন পেয়ালা, যা আসা থামে না। তিনি বলেন, দিহাক পেয়ালাও তেমনি পানকারীদের কাছে আসতে থাকে, প্রাচুর্যে আর পূর্ণতায়। সূরাটি নিজেই এর একটি পটভূমি দেয়। কয়েক আয়াত আগে, ৭৮:৩০ আয়াতে, অস্বীকারকারীদের বলা হয়েছিল, তাদের জন্য শাস্তি ছাড়া আর কিছুই বাড়ানো হবে না। আর এখানে যা আসতেই থাকে, তা পানীয়। এই জোড়া এই লেখার নিজের চোখে দেখা, তাফসীরকারেরা তা টানেন না। আর তা জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Drink That Does No Harm",
          "bn": "যে পানীয়ে কোনো ক্ষতি নেই"
        },
        "p": [
          {
            "en": "What fills the cup? The verse does not say, and the commentators are brief. Al-Muyassar writes a cup filled with wine, and al-Qurtubi's explanation from al-Qushayri takes the cup to mean wine. As-Sa'di prefers rahiq, the word of 83:25, a delight to those who drink, a phrase found in 37:46 and 47:15. It is not like the wine of this world: 37:47 and 56:19 clear the Garden's drink of harm, headache and lost senses, and on 78:35 al-Qurtubi says its drinkers' minds do not change, unlike the people of this world. The reflection on 47:15 tells more of that difference.",
            "bn": "পেয়ালায় কী আছে? আয়াত তা বলে না, আর তাফসীরকারেরা উত্তর দেন অল্প কথায়। মুয়াসসার লেখে, শরাবে ভরা পেয়ালা। কুরতুবী কুশাইরীর যে ব্যাখ্যা আনেন, তাতেও পেয়ালা মানে শরাব। সা'দী বেছে নেন রাহীক, ৮৩:২৫ আয়াতের শব্দ, যা পানকারীদের জন্য তৃপ্তি। এই কথাটি আছে ৩৭:৪৬ ও ৪৭:১৫ আয়াতে। তা দুনিয়ার মদের মতো নয়: ৩৭:৪৭ ও ৫৬:১৯ জানায়, জান্নাতের পানীয়ে ক্ষতি নেই, মাথাব্যথা নেই, হুঁশ হারানোও নেই। আর ৭৮:৩৫ নিয়ে কুরতুবী বলেন, তা পান করে জান্নাতবাসীদের বিবেকবুদ্ধি বদলে যায় না; দুনিয়ার মানুষের কথা আলাদা। এ পার্থক্যের আরও কথা আছে ৪৭:১৫ আয়াতের আলোচনায়।"
          },
          {
            "en": "Beyond that the sources are quiet, and so is this page. None of the commentaries read here attaches a saying of the Prophet ﷺ to this verse, and none gives an occasion for its coming down. They do not say what the cup is made of, how large it is or who carries it. The early readers, when asked, answered with a word or two. Whatever lies beyond those words is known to Allah, who promised it.",
            "bn": "এর বাইরে উৎসগুলো চুপ, এই লেখাও তাই। এখানে দেখা কোনো তাফসীর এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো বাণী যুক্ত করে না, নাযিলের কোনো প্রেক্ষাপটও বলে না। পেয়ালা কিসের তৈরি, কত বড়, কে তা নিয়ে আসে, সে কথাও তাঁরা বলেন না। প্রথম যুগের আলেমরাও জিজ্ঞেস করলে জবাব দিয়েছেন এক-দুই শব্দে। সেই শব্দগুলোর ওপারে যা আছে, তা আল্লাহই জানেন, যিনি এর ওয়াদা করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Cups Set Down for Now",
          "bn": "আপাতত নামিয়ে রাখা পেয়ালা"
        },
        "p": [
          {
            "en": "Al-Qurtubi ends his notes on a neighbouring word, dahmaqa, food made soft and fine, and with it a saying of 'Umar (RA), given without a chain or a grading. 'Umar says he could have had his food prepared that way if he wished, but Allah had faulted a people for using up their good things in this life. The verse he quotes is 46:20, and the reflection there tells more of his caution and explains that lawful food stays lawful.",
            "bn": "কুরতুবী তাঁর আলোচনা শেষ করেন কাছাকাছি একটি শব্দ দিয়ে, দাহমাকা, মানে নরম আর উৎকৃষ্ট করে তৈরি খাবার। তার সঙ্গে আনেন উমর (রাঃ)-এর একটি কথা, সনদ বা মান উল্লেখ না করে। উমর (রাঃ) বলেন, চাইলে তিনিও নিজের খাবার ওভাবে তৈরি করাতে পারতেন। কিন্তু দুনিয়ার জীবনেই ভালো জিনিস শেষ করে ফেলায় আল্লাহ এক দলের দোষ ধরেছেন। যে আয়াতটি তিনি পড়েন, তা ৪৬:২০। সেখানকার আলোচনায় তাঁর সাবধানতার আরও কথা আছে, আর এটাও বলা আছে যে হালাল খাবার হালালই থাকে।"
          },
          {
            "en": "Some readers will not find the word cup easy. If drink has hurt you, or someone you love, or you are still struggling to leave it, this verse is not spoken against you. Wine is forbidden in this life, as 5:90 makes plain, and the way back is as plain: in 39:53 Allah calls those who have gone to excess against themselves His servants and tells them not to despair of His mercy. A slip is a reason to turn to Him again, not to stop turning. Asking for help, from family, someone you trust or a doctor, is part of that effort. This counsel is this page's own.",
            "bn": "পেয়ালা শব্দটা সব পাঠকের কাছে সহজ নয়। মদ যদি আপনাকে বা আপনার প্রিয় কাউকে কষ্ট দিয়ে থাকে, কিংবা আপনি যদি এখনো তা ছাড়ার লড়াইয়ে থাকেন, এ আয়াত আপনার বিরুদ্ধে বলা হয়নি। দুনিয়ার জীবনে মদ হারাম, ৫:৯০ তা পরিষ্কার জানিয়ে দেয়। ফেরার পথও ঠিক ততটাই পরিষ্কার। ৩৯:৫৩ আয়াতে আল্লাহ নিজেদের ওপর বাড়াবাড়ি করা মানুষদের ডাকেন তাঁর বান্দা বলে, আর বলেন তাঁর রহমত থেকে নিরাশ না হতে। পা পিছলে গেলে আবার তাঁর দিকেই ফিরতে হয়, ফেরা থামিয়ে দিতে নেই। পরিবার, বিশ্বস্ত কেউ বা ডাক্তারের কাছে সাহায্য চাওয়াও সেই চেষ্টারই অংশ। এ পরামর্শ এই লেখার নিজের।"
          },
          {
            "en": "The cup is promised to al-muttaqin, those who fear their Lord, and part of that fear is leaving some things alone while waiting for better. Each of the early answers can keep a person company in the waiting. Full: what Allah gives there is not rationed. Successive: it does not come once and end. Pure: nothing in it has to be regretted. This page does not say which of them the word means. It only asks what each of us is holding now, and whether it is worth putting down.",
            "bn": "এ পেয়ালার ওয়াদা আল-মুত্তাকীনের জন্য, যারা রবকে ভয় করে। সেই ভয়ের একটা অংশ হলো আরও ভালো কিছুর অপেক্ষায় কিছু জিনিস ছেড়ে থাকা। প্রথম যুগের প্রতিটি উত্তরই এ অপেক্ষায় সঙ্গী হতে পারে। ভরা: আল্লাহ সেখানে যা দেন, তা মেপে মেপে দেওয়া নয়। ধারাবাহিক: একবার এসেই তা ফুরিয়ে যায় না। নির্মল: তার কিছু নিয়েই পরে আফসোস করতে হয় না। শব্দটির আসল অর্থ এর কোনটি, এই লেখা তা বলে না। শুধু জানতে চায়, এখন আমাদের কার হাতে কী আছে, আর তা নামিয়ে রাখা উচিত কি না।"
          }
        ]
      }
    ]
  },
  "78:35": {
    "sections": [
      {
        "h": {
          "en": "What Reaches the Ear",
          "bn": "কানে যা পৌঁছাবে"
        },
        "p": [
          {
            "en": "La yasma'una fiha laghwan wa la kidhdhaba: they will not hear therein any idle talk, nor any lying. The verse is six Arabic words. It stands near the end of the list of what the righteous receive, a list that opened at 78:31 with mafaz, a winning. Gardens and grapes, companions and a full cup have come before it, and now the passage turns from what is held and tasted to what is heard. Al-Qurtubi explains fiha as in the garden; the Muyassar, glossing 78:31 to 78:35 together, says in this garden.",
            "bn": "লা ইয়াসমাউনা ফীহা লাগওয়ান ওয়ালা কিয্‌যাবা: সেখানে তারা কোনো অসার কথা শুনবে না, মিথ্যাও শুনবে না। আরবিতে আয়াতটি ছয়টি শব্দের। মুত্তাকীরা কী পাবেন, তার যে তালিকা ৭৮:৩১ আয়াতে মাফায বা সাফল্যের ঘোষণা দিয়ে শুরু হয়েছিল, এ আয়াত তার শেষ দিকে দাঁড়িয়ে। আগে এসেছে বাগান আর আঙুর, সঙ্গিনী আর কানায় কানায় ভরা পানপাত্র। এবার আলোচনা হাতে ধরা আর মুখে চাখার জিনিস ছেড়ে কানে শোনার দিকে ফেরে। কুরতুবী ফীহা শব্দের ব্যাখ্যায় বলেন, জান্নাতে। আর ৭৮:৩১ থেকে ৭৮:৩৫ পর্যন্ত একসাথে ব্যাখ্যা করতে গিয়ে মুয়াসসার লেখে, এই জান্নাতে।"
          },
          {
            "en": "Al-Qurtubi ties the verse to the cup mentioned just before it. When the people of the garden drink, he says, their minds do not change and they do not speak laghw, unlike the people of this world. The point is quiet but real: in this world drink and loose talk often arrive together, and the garden separates them. Ma'arif al-Qur'an, commenting on the group that begins at 78:30, simply marks the turn the passage has taken: from here on, it says, the reward and blessings of the righteous believers are depicted.",
            "bn": "কুরতুবী আয়াতটিকে ঠিক আগের পানপাত্রের সঙ্গে জুড়ে দেন। তাঁর কথায়, জান্নাতবাসীরা পান করলে তাদের বুদ্ধি বদলায় না, তারা লাগও কথাও বলে না। দুনিয়ার মানুষের বেলায় ব্যাপারটা উল্টো। কথাটা ছোট, কিন্তু গভীর। এ দুনিয়ায় পানীয় আর লাগামছাড়া কথা প্রায়ই হাত ধরাধরি করে আসে, জান্নাত দুটোকে আলাদা করে দেয়। ৭৮:৩০ থেকে শুরু হওয়া আয়াতগুচ্ছের আলোচনায় মাআরিফুল কুরআন শুধু আলোচনার মোড়টুকু চিহ্নিত করে। সেখানে বলা হয়েছে, এখান থেকে নেককার মুমিনদের পুরস্কার আর নিয়ামতের বর্ণনা।"
          }
        ]
      },
      {
        "h": {
          "en": "False Words, or Wasted Ones",
          "bn": "মিথ্যা কথা, নাকি বৃথা কথা"
        },
        "p": [
          {
            "en": "Laghw is the first thing the verse removes, and the commentators define it along two lines. At-Tabari's gloss is batil min al-qawl, falsehood in speech. The Muyassar uses the same phrase, and al-Baghawi has almost the same words, batil min al-kalam. Al-Qurtubi also opens with al-batil, then adds a definition drawn from the word itself: laghw is what is discarded from speech and thrown aside, ma yulgha min al-kalam wa yutrah. On this line, laghw is speech that has no place because it is untrue.",
            "bn": "আয়াতটি প্রথমে যা সরিয়ে দেয়, তা লাগও। তাফসীরকারেরা একে দুই ধারায় ব্যাখ্যা করেন। তাবারীর ব্যাখ্যা, বাতিল মিনাল কাওল, অর্থাৎ অসত্য কথা। মুয়াসসারও হুবহু এ শব্দগুলোই ব্যবহার করে। বাগাভীর শব্দ প্রায় একই, বাতিল মিনাল কালাম। কুরতুবীও শুরু করেন আল-বাতিল দিয়ে, তারপর শব্দটির ভেতর থেকেই একটি সংজ্ঞা টানেন: কথার যে অংশ ফেলে দেওয়া হয়, ছুড়ে ফেলা হয়, তা-ই লাগও। এ ধারায় লাগও এমন কথা, যার কোনো জায়গা নেই কারণ তা সত্য নয়।"
          },
          {
            "en": "The second line looks at what speech yields rather than whether it is true. Ibn Kathir explains laghw as speech that is idle and stripped of benefit, kalam lagh 'ari 'an al-fa'ida. As-Sa'di is shorter still: kalam la fa'ida fih, talk with no benefit in it. The abridged English Ibn Kathir renders the idea as vain, worthless speech. On this reading the garden is free not only of untrue words but of words that lead nowhere, the kind that fill an hour and leave nothing behind.",
            "bn": "দ্বিতীয় ধারার প্রশ্ন কথাটা সত্য কি না, তা নয়। প্রশ্ন হলো, কথাটা কী ফল দেয়। ইবন কাসীর লাগওয়ের ব্যাখ্যা দেন এমন কথা হিসেবে, যা বৃথা আর উপকার থেকে শূন্য। সা'দী আরও সংক্ষেপে বলেন, এমন কথা যাতে কোনো ফায়দা নেই। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ একে বলে অসার, মূল্যহীন কথা। এ পাঠে জান্নাত শুধু অসত্য কথা থেকেই মুক্ত নয়, যে কথা কোথাও পৌঁছায় না তা থেকেও মুক্ত। সেই কথা, যা এক ঘণ্টা ভরে রাখে কিন্তু শেষে কিছুই রেখে যায় না।"
          },
          {
            "en": "The two lines do not contradict each other, and none of the commentators sets one against the other. They differ in emphasis: one asks whether a word is false, the other whether it does any good. Read together, they describe a conversation in which every word is both true and worth saying. At-Tabari adds a report through its chain from Qatada, who glosses the pair laghw and kidhdhab as batil and ithm, falsehood and sin, and another from Ibn Zayd, who simply affirms the verse: it is so, with no laghw in it and no kidhdhab.",
            "bn": "দুই ধারা একটি আরেকটির বিরোধী নয়, তাফসীরকারদের কেউ একটিকে অন্যটির বিপরীতে দাঁড় করাননি। পার্থক্য শুধু জোরের জায়গায়। একটি জিজ্ঞেস করে কথাটা মিথ্যা কি না, অন্যটি জিজ্ঞেস করে কথাটা কোনো কাজে আসে কি না। দুটো মিলিয়ে পড়লে এমন এক আলাপের ছবি পাওয়া যায়, যার প্রতিটি শব্দ সত্যও, বলার যোগ্যও। তাবারী সনদসহ কাতাদার একটি বর্ণনা আনেন। তিনি লাগও আর কিয্‌যাব জোড়াটির অর্থ বলেন বাতিল আর ইসম, অর্থাৎ অসত্য আর গুনাহ। ইবন যায়দের বর্ণনাটি শুধু আয়াতের কথাই নিশ্চিত করে: জান্নাত তেমনই, সেখানে লাগও নেই, কিয্‌যাবও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Word at Friday Prayer",
          "bn": "জুমার খুতবায় শব্দটির দেখা"
        },
        "p": [
          {
            "en": "Al-Qurtubi illustrates the word with a hadith about the Friday sermon. The wording quoted here is al-Bukhari's (Sahih al-Bukhari 934), narrated by Abu Hurayra, and al-Bukhari includes it in his Sahih. The Messenger of Allah ﷺ said: \"If you say to your companion on Friday, 'Be quiet,' while the imam is delivering the sermon, you have engaged in laghw.\" The verb at the end, laghawta, comes from the same root as the noun in this verse, which is why al-Qurtubi reaches for it. The published English reads \"you have done an evil act\"; the sense given here follows the Arabic verb.",
            "bn": "কুরতুবী শব্দটি বোঝাতে জুমার খুতবা নিয়ে একটি হাদিস আনেন। এখানে উদ্ধৃত শব্দাবলি বুখারীর (সহীহ বুখারী ৯৩৪), আবু হুরায়রা (রাঃ) থেকে বর্ণিত, আর বুখারী হাদিসটি তাঁর সহীহ গ্রন্থে এনেছেন। রাসূলুল্লাহ ﷺ বলেছেন: \"জুমার দিন ইমাম যখন খুতবা দিচ্ছেন, তখন যদি তুমি তোমার সঙ্গীকে বলো, 'চুপ করো', তাহলে তুমি লাগও করলে।\" শেষের ক্রিয়াপদ লাগাওতা আর এ আয়াতের লাগও একই ধাতু থেকে এসেছে। কুরতুবী এ কারণেই হাদিসটি টেনে আনেন। প্রকাশিত ইংরেজি অনুবাদে আছে \"তুমি একটি মন্দ কাজ করলে\"; এখানে অর্থ নেওয়া হয়েছে আরবি ক্রিয়াপদ থেকে।"
          },
          {
            "en": "The hadith does not explain itself further, but its plain sense is worth noticing. Be quiet is not a false sentence, and it is even correct, since listening to the sermon is right. Yet spoken over the sermon it is counted as laghw. That fits the second line of definitions above, which judges speech by what it does in its place. A true word at the wrong moment can still be a word thrown away, and the garden, on Ibn Kathir's and as-Sa'di's reading, has none of those.",
            "bn": "হাদিসটি নিজে আর কোনো ব্যাখ্যা দেয় না, তবে এর সরল অর্থটা খেয়াল করার মতো। 'চুপ করো' কথাটা মিথ্যা নয়। বরং ঠিক কথাই, কারণ খুতবা মন দিয়ে শোনাই নিয়ম। অথচ খুতবার মাঝখানে বলা হলে সেটাই লাগও গণ্য হয়। এটা উপরের দ্বিতীয় ধারার সংজ্ঞার সঙ্গে মেলে। সে ধারা কথার বিচার করে, যেখানে বলা হলো সেখানে কথাটা কী কাজ করল তা দেখে। ভুল মুহূর্তে বলা সত্য কথাও ফেলে দেওয়ার মতো কথা হয়ে যেতে পারে। ইবন কাসীর আর সা'দীর পাঠে জান্নাতে এমন কথাও নেই।"
          },
          {
            "en": "Two cautions belong with this. The hadith concerns conduct in the mosque, not Paradise, and al-Qurtubi uses it only to show how the word is used; it is not attached to this verse as an occasion of revelation. His own wording runs in a slightly different order from al-Bukhari's, so only al-Bukhari's text is quoted here. And none of the commentators read for this verse cites a hadith about speech in Paradise itself, so this article quotes none and does not supply any from elsewhere.",
            "bn": "এখানে দুটি সতর্কতা দরকার। হাদিসটি মসজিদের আদব নিয়ে, জান্নাত নিয়ে নয়। কুরতুবী শুধু শব্দটির ব্যবহার দেখাতে এটি এনেছেন। এ আয়াতের শানে নুযূল হিসেবে হাদিসটি আয়াতের সঙ্গে যুক্ত নয়। কুরতুবীর নিজের উদ্ধৃতিতে শব্দের ক্রম বুখারীর থেকে সামান্য আলাদা, তাই এখানে কেবল বুখারীর পাঠই উদ্ধৃত হয়েছে। আর এ আয়াতের জন্য যেসব তাফসীর পড়া হয়েছে, তার কোনোটিই জান্নাতের কথাবার্তা নিয়ে কোনো হাদিস আনেনি। তাই এ লেখায় এমন কোনো হাদিস নেই, অন্য কোথাও থেকে এনে বসানোও হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Lying, or Calling a Liar",
          "bn": "মিথ্যা বলা, নাকি মিথ্যাবাদী বলা"
        },
        "p": [
          {
            "en": "Kidhdhab is the second thing the garden lacks, and here the commentators divide more clearly. The first reading makes it mutual: not lying as such, but people calling one another liars. At-Tabari glosses wa la kidhdhaba as wa la mukadhaba, and explains that none of them will call another a liar, la yukadhdhibu ba'duhum ba'dan. The Muyassar has the same clause. Al-Baghawi glosses the word as takdhib, the act of calling something false, and then gives the same explanation, that none of them belies another.",
            "bn": "জান্নাতে দ্বিতীয় যে জিনিস নেই, তা কিয্‌যাব। এখানে তাফসীরকারদের মত আরও স্পষ্টভাবে ভাগ হয়ে যায়। প্রথম পাঠে ব্যাপারটা পারস্পরিক: নিছক মিথ্যা বলা নয়, একে অন্যকে মিথ্যাবাদী বলা। তাবারী ওয়ালা কিয্‌যাবা-র ব্যাখ্যা দেন ওয়ালা মুকাযাবা দিয়ে, আর খুলে বলেন, তাদের কেউ কাউকে মিথ্যাবাদী বলবে না। মুয়াসসারেও হুবহু এ বাক্যটি আছে। বাগাভী শব্দটির অর্থ বলেন তাকযীব, অর্থাৎ কোনো কিছুকে মিথ্যা বলে উড়িয়ে দেওয়া। তারপর তিনিও একই ব্যাখ্যা দেন, কেউ কাউকে মিথ্যুক বলবে না।"
          },
          {
            "en": "Al-Qurtubi holds both senses in a single sentence. None of them will call another a liar, he writes, and they will not hear lying, kadhib. Ibn Kathir puts the second sense first and joins it to sin: in the garden there is no ithm kadhib, the sin of a lie. The abridged English Ibn Kathir has nor any sinful lying. On this reading the word names the lie itself, whoever might speak it, rather than an accusation thrown at someone else. The garden is free of falsehood, not only of quarrels about it.",
            "bn": "কুরতুবী এক বাক্যেই দুটো অর্থ ধরে রাখেন। তিনি লেখেন, তাদের কেউ কাউকে মিথ্যাবাদী বলবে না, আর তারা কোনো মিথ্যা, কাযিব, শুনবেও না। ইবন কাসীর দ্বিতীয় অর্থটিকে সামনে আনেন এবং তার সঙ্গে গুনাহ জুড়ে দেন: জান্নাতে নেই ইসমু কাযিব, মিথ্যার গুনাহ। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে আছে, কোনো গুনাহভরা মিথ্যাও নেই। এ পাঠে শব্দটি খোদ মিথ্যাকেই বোঝায়, যে-ই বলুক। অন্যের দিকে ছোড়া অভিযোগ এখানে মূল কথা নয়। জান্নাত শুধু মিথ্যা নিয়ে ঝগড়া থেকে মুক্ত নয়, মিথ্যা থেকেই মুক্ত।"
          },
          {
            "en": "As-Sa'di moves furthest from the letter of the word. He glosses kidhdhab simply as ithm, sin, and Qatada's pairing in at-Tabari, falsehood and sin, points the same way. So three readings stand side by side in the texts read for this verse: a garden where no one calls another a liar, a garden where no lie is heard, and a garden free of sinful speech. The commentators place them next to each other without ranking them, and this article leaves them in that order without choosing between them.",
            "bn": "সা'দী শব্দের আক্ষরিক অর্থ থেকে সবচেয়ে দূরে যান। তিনি কিয্‌যাবের অর্থ বলেন শুধু ইসম, অর্থাৎ গুনাহ। তাবারীর আনা কাতাদার জোড়া ব্যাখ্যা, অসত্য আর গুনাহ, একই দিকে ইঙ্গিত করে। ফলে এ আয়াতের জন্য পড়া তাফসীরগুলোতে তিনটি পাঠ পাশাপাশি দাঁড়িয়ে আছে। এক, এমন জান্নাত যেখানে কেউ কাউকে মিথ্যাবাদী বলে না। দুই, এমন জান্নাত যেখানে কোনো মিথ্যা শোনা যায় না। তিন, এমন জান্নাত যেখানে গুনাহের কোনো কথা নেই। তাফসীরকারেরা এগুলোকে পাশাপাশি রাখেন, কোনোটিকে অগ্রাধিকার দেন না। এ লেখাও তাদের মধ্যে বাছাই করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Kisa'i's Lighter Reading",
          "bn": "কিসাঈর হালকা উচ্চারণ"
        },
        "p": [
          {
            "en": "The form of the word carries a difference of reading, and three of the commentators report it. At-Tabari says the readers of the great cities read kidhdhaban with a doubled dhal, except al-Kisa'i, who read it lighter, kidhaban. He points back to what he said on wa kadhdhabu bi-ayatina kidhdhaba (78:28), where the same noun with the doubled letter describes how the deniers denied Our signs. He also cites a line by the poet al-A'sha as evidence that the lighter form is good Arabic.",
            "bn": "শব্দটির গঠনে পাঠের একটি পার্থক্য আছে, আর তিনজন তাফসীরকার তা উল্লেখ করেন। তাবারী বলেন, বড় বড় নগরের কারীরা যাল অক্ষরে তাশদীদ দিয়ে কিয্‌যাবান পড়েছেন। ব্যতিক্রম কিসাঈ, তিনি হালকা করে পড়েছেন কিযাবান। এ প্রসঙ্গে তাবারী ফিরে যান ওয়া কায্‌যাবূ বিআয়াতিনা কিয্‌যাবা (৭৮:২৮) আয়াতে তাঁর আলোচনায়। সেখানে তাশদীদসহ একই শব্দ জানায়, অস্বীকারকারীরা কীভাবে আমার আয়াতগুলোকে মিথ্যা বলে উড়িয়ে দিয়েছিল। হালকা রূপটিও যে শুদ্ধ আরবি, তার প্রমাণে তিনি কবি আ'শার একটি পঙক্তিও আনেন।"
          },
          {
            "en": "At-Tabari then takes a position. The doubled form is dearer to him, he says, and it is the reading; he does not accept the lighter one, because the authoritative readers agree against it. Al-Qurtubi and al-Baghawi report al-Kisa'i's reading without that judgement. For al-Qurtubi the lighter form comes from kadhabtu kidhaban, so the sense is that they do not lie to one another in the garden. Al-Baghawi calls it the verbal noun of kadhaba, like mukadhaba, then adds two further views: that it means lying, and that it means takdhib, exactly like the doubled form.",
            "bn": "এরপর তাবারী নিজের অবস্থান জানান। তাঁর কাছে তাশদীদওয়ালা রূপটিই বেশি প্রিয়, পাঠও সেটাই। হালকা পাঠ তিনি গ্রহণ করেন না, কারণ নির্ভরযোগ্য কারীরা সবাই এর বিপরীতে একমত। কুরতুবী আর বাগাভী কিসাঈর পাঠ উল্লেখ করেন, তবে এমন কোনো রায় দেন না। কুরতুবীর মতে হালকা রূপটি এসেছে কাযাবতু কিযাবান থেকে, ফলে অর্থ দাঁড়ায়, জান্নাতে তারা একে অন্যের সঙ্গে মিথ্যা বলবে না। বাগাভী একে বলেন কা-যাবা ক্রিয়ার মাসদার, মুকাযাবার মতো। তারপর আরও দুটি মত যোগ করেন। একটি হলো, এর অর্থ মিথ্যা। অন্যটি হলো, এর অর্থ তাকযীব, ঠিক তাশদীদওয়ালা রূপের মতোই।"
          },
          {
            "en": "Al-Qurtubi also records a view, introduced with it is said, on why al-Kisa'i doubled the word at 78:28 but not here. On this view both are verbal nouns of takdhib; at 78:28 the verb kadhdhabu governs the noun and fixes its form, while in this verse no such verb stands before it. Whatever the grammar, the same word that named the deniers' conduct in 78:28 returns here as something the garden is free of. The verses speak only of what they name, and license no verdict against any living person or community.",
            "bn": "কুরতুবী 'বলা হয়' কথাটি দিয়ে আরেকটি মত উল্লেখ করেন, কেন কিসাঈ ৭৮:২৮ আয়াতে শব্দটি তাশদীদসহ পড়লেন কিন্তু এখানে পড়লেন না। এ মতে দুটোই তাকযীবের মাসদার। ৭৮:২৮ আয়াতে কায্‌যাবূ ক্রিয়াটি শব্দটিকে নিজের অধীনে বেঁধে তার রূপ ঠিক করে দেয়। এ আয়াতে তেমন কোনো ক্রিয়া আগে নেই। ব্যাকরণ যেমনই হোক, ৭৮:২৮ আয়াতে যে শব্দ অস্বীকারকারীদের আচরণের নাম ছিল, এখানে সেটিই ফিরে আসে এমন জিনিস হিসেবে, যা জান্নাতে নেই। আয়াতগুলো যা উল্লেখ করেছে, কেবল তারই কথা বলে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে রায় দেওয়ার অনুমতি এতে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Near Twin in Al-Waqi'ah",
          "bn": "ওয়াকিআয় প্রায় যমজ আয়াত"
        },
        "p": [
          {
            "en": "As-Sa'di sets this verse beside 56:25 and 56:26, and the comparison repays a close look. In 56:25 the first five words are the same as here: la yasma'una fiha laghwan wa la. Only the last word differs. Where this verse ends with kidhdhaba, al-Waqi'ah ends with ta'thima, a word for sin; the abridged English Ibn Kathir renders its noun form, at 52:23, as sin. Then 56:26 adds an exception that this verse does not have: illa qilan salaman salama, only the saying, peace, peace.",
            "bn": "সা'দী এ আয়াতকে ৫৬:২৫ ও ৫৬:২৬ আয়াতের পাশে রাখেন, আর তুলনাটা মন দিয়ে দেখার মতো। ৫৬:২৫ আয়াতের প্রথম পাঁচটি শব্দ এখানকার মতোই: লা ইয়াসমাউনা ফীহা লাগওয়ান ওয়ালা। পার্থক্য শুধু শেষ শব্দে। এ আয়াত শেষ হয় কিয্‌যাবা দিয়ে, সূরা ওয়াকিআর আয়াত শেষ হয় তা'সীমা দিয়ে, যা গুনাহ বোঝায়। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৫২:২৩ আয়াতে এ শব্দের বিশেষ্য রূপের অনুবাদ করে গুনাহ। এরপর ৫৬:২৬ এমন একটি ব্যতিক্রম যোগ করে, যা এ আয়াতে নেই: ইল্লা কীলান সালামান সালামা, শুধু একটি কথা, সালাম, সালাম।"
          },
          {
            "en": "As-Sa'di's gloss of kidhdhab as ithm sits naturally beside a twin verse that has a word for sin in the same place, though he does not state that connection in words. The exception in 56:26 also answers a question this verse leaves open. If idle talk and lies are gone, what is heard instead? Al-Waqi'ah's answer is greeting, salam, said and said again. Neither verse promises silence. Both describe a company in which speech continues, emptied of what harms and filled with peace.",
            "bn": "সা'দী কিয্‌যাবের অর্থ করেছেন ইসম, গুনাহ। আর যমজ আয়াতটির ঠিক একই জায়গায় গুনাহ বোঝানো শব্দ। দুটো স্বাভাবিকভাবেই পাশাপাশি বসে, যদিও সা'দী এ যোগসূত্রের কথা মুখে বলেননি। ৫৬:২৬ আয়াতের ব্যতিক্রমটি এমন এক প্রশ্নেরও জবাব দেয়, যা এ আয়াত খোলা রেখে দেয়। অসার কথা আর মিথ্যা যদি না থাকে, তবে শোনা যাবে কী? সূরা ওয়াকিআর জবাব, সালাম, বারবার উচ্চারিত সালাম। কোনো আয়াতই নীরবতার প্রতিশ্রুতি দেয় না। দুটোই এমন এক সমাবেশের ছবি আঁকে, যেখানে কথা চলতেই থাকে, শুধু ক্ষতিকর সবকিছু ঝরে গিয়ে তাতে ভরে থাকে শান্তি।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Nothing Falls Short",
          "bn": "যেখানে কোনো কিছুতে ঘাটতি নেই"
        },
        "p": [
          {
            "en": "Ibn Kathir reaches for a different neighbour, 52:23. He quotes only its second half, there is no laghw in it and no ta'thim, but the full verse in the mushaf begins with the cup: they pass among themselves a cup. So that verse joins the cup and the absence of idle talk in a single breath, as this passage does across 78:34 and 78:35, and as al-Qurtubi does when he says the drinkers' minds stay unchanged. Two surahs, then, place the same pairing before the reader.",
            "bn": "ইবন কাসীর ভিন্ন এক প্রতিবেশী আয়াত টেনে আনেন, ৫২:২৩। তিনি এর শুধু দ্বিতীয় অংশ উদ্ধৃত করেন, সেখানে নেই কোনো লাগও, নেই কোনো তা'সীম। কিন্তু মুসহাফে পুরো আয়াতটি শুরু হয় পানপাত্র দিয়ে: তারা নিজেদের মধ্যে পানপাত্র আদান-প্রদান করবে। অর্থাৎ ওই আয়াত এক নিঃশ্বাসে পানপাত্র আর অসার কথার অনুপস্থিতিকে জুড়ে দেয়। এ সূরাও ৭৮:৩৪ ও ৭৮:৩৫ আয়াতে একই কাজ করে, আর কুরতুবীও বলেন, পান করলেও জান্নাতবাসীদের বুদ্ধি বদলায় না। দুই সূরায় তাই পাঠকের সামনে একই জুটি।"
          },
          {
            "en": "Ibn Kathir then gives the reason behind both verses in one sentence: rather, it is dar as-salam, the abode of peace, and everything in it is salim min an-naqs, sound and free of any deficiency. His wording rests on a single root, salam and salim, peace and soundness. On his reading the absence of laghw and lies is not a separate gift added to the garden. It follows from what the garden is: a place where nothing falls short, and speech, like everything else there, is whole.",
            "bn": "এরপর ইবন কাসীর একটিমাত্র বাক্যে দুই আয়াতের পেছনের কারণ বলে দেন: বরং এ হলো দারুস সালাম, শান্তির আবাস, আর এর সবকিছুই সালিম মিনান নাকস, সব ঘাটতি থেকে নিরাপদ ও নিখুঁত। তাঁর শব্দচয়ন একই ধাতুর উপর দাঁড়িয়ে, সালাম আর সালিম, শান্তি আর নিখুঁত অবস্থা। তাঁর পাঠে লাগও আর মিথ্যার না থাকা জান্নাতে আলাদা করে জুড়ে দেওয়া কোনো উপহার নয়। জান্নাত যা, তা থেকেই এটি আসে। সেখানে কোনো কিছুতে ঘাটতি নেই, আর অন্য সবকিছুর মতো কথাও সেখানে পূর্ণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Rehearsing the Garden's Speech",
          "bn": "জান্নাতের ভাষার মহড়া"
        },
        "p": [
          {
            "en": "The verse is a promise, and a promise is not an instruction. Still, someone who longs for a place may begin keeping its customs before arriving. If the commentators are right that laghw covers both the false word and the useless one, two questions can be put to any sentence before it leaves the mouth: is it true, and will it do any good? Many of the words we come to regret fail one test or the other, and the Friday hadith shows that even a correct word can fail the second.",
            "bn": "আয়াতটি প্রতিশ্রুতি, আর প্রতিশ্রুতি তো নির্দেশ নয়। তবু কোনো জায়গার জন্য যার মন টানে, সে পৌঁছানোর আগেই সেখানকার রীতি মেনে চলা শুরু করতে পারে। লাগও যদি মিথ্যা কথা আর অকেজো কথা দুটোকেই বোঝায়, যেমনটা তাফসীরকারেরা বলেন, তাহলে মুখ থেকে কোনো বাক্য বের হওয়ার আগে তাকে দুটি প্রশ্ন করা যায়। এটা কি সত্য? আর এটা কি কোনো উপকারে আসবে? যে কথাগুলোর জন্য পরে আফসোস হয়, তার অনেকগুলোই এ দুই পরীক্ষার কোনো একটিতে আটকে যায়। জুমার হাদিস দেখায়, ঠিক কথাও দ্বিতীয় পরীক্ষায় আটকে যেতে পারে।"
          },
          {
            "en": "The second half asks something harder. On the reading of at-Tabari, al-Baghawi and the Muyassar, the garden is free of people calling each other liars. That is a habit of suspicion as much as a habit of speech. Practising its absence here means giving a friend's account a fair hearing before deciding it is false, and owning our own exaggerations before anyone else has to name them. The garden is still to come, but the tongue that hopes to speak there is in use today, and it is shaped by what it says now.",
            "bn": "আয়াতের দ্বিতীয় অংশ আরও কঠিন কিছু চায়। তাবারী, বাগাভী আর মুয়াসসারের পাঠে জান্নাতে কেউ কাউকে মিথ্যাবাদী বলে না। এটা যতটা কথার অভ্যাস, ততটাই সন্দেহের অভ্যাস। এখানে তার চর্চা মানে, বন্ধুর কথাকে মিথ্যা বলে রায় দেওয়ার আগে তাকে ন্যায্যভাবে শোনা। আর অন্য কেউ ধরিয়ে দেওয়ার আগেই নিজের বাড়িয়ে বলা কথাগুলো নিজে স্বীকার করা। জান্নাত এখনো সামনে। কিন্তু যে জিহ্বা সেখানে কথা বলার আশা রাখে, তা আজই ব্যবহার হচ্ছে, আর আজকের কথাই তাকে গড়ে তোলে।"
          }
        ]
      }
    ]
  },
  "78:36": {
    "sections": [
      {
        "h": {
          "en": "Five Words Over the List",
          "bn": "পুরো তালিকার উপর পাঁচ শব্দ"
        },
        "p": [
          {
            "en": "Jaza'an min rabbika 'ata'an hisaba: a reward from your Lord, a gift, hisaba. The verse is five Arabic words, and it brings nothing new to see or taste. Everything promised since 78:31 has already been named: the winning, the gardens and grapevines, the companions, the full cup, the talk with no lie in it. Now the passage pauses to say what all of that is. Ibn Kathir's comment begins the same way: this that We have mentioned is what Allah has repaid them with and given them.",
            "bn": "জাযাআম মির রব্বিকা আতাআন হিসাবা: আপনার রবের কাছ থেকে প্রতিদান, দান, হিসাবা। আয়াতটি আরবিতে পাঁচ শব্দের। দেখার বা স্বাদ নেওয়ার মতো নতুন কিছু এতে নেই। ৭৮:৩১ থেকে যা যা দেওয়ার কথা, সবই বলা হয়ে গেছে: সাফল্য, বাগান আর আঙুরলতা, সঙ্গী, ভরা পেয়ালা, মিথ্যাহীন কথাবার্তা। এবার একটু থেমে বলা হচ্ছে, এ সবকিছু আসলে কী। ইবন কাসীরের কথাও শুরু হয় এভাবেই: এতক্ষণ যা বললাম, আল্লাহ তা-ই তাদের প্রতিদান দিয়েছেন, তা-ই তাদের দান করেছেন।"
          },
          {
            "en": "Al-Qurtubi explains how two nouns can stand here with no verb beside them. Jaza'an is a verbal noun, because the sense is that He repaid them, for what was mentioned before, with His repayment. 'Ata'an works the same way, because giving them and repaying them, he says, come to one meaning: He gave them a gift. Al-Baghawi supplies both verbs in a single line, He repaid them a repayment and gave them a gift. Between the two nouns stands the One who does both: from your Lord.",
            "bn": "পাশে কোনো ক্রিয়া নেই, তবু দুটি বিশেষ্য এখানে দাঁড়িয়ে আছে। কীভাবে, তা বুঝিয়ে দেন কুরতুবী। জাযাআন এসেছে ক্রিয়ার অর্থ বহন করে: আগে যা বলা হলো তা দিয়ে তিনি তাদের প্রতিদান দিয়েছেন। আতাআন শব্দটিও তেমনই। কারণ তাঁর মতে তাদের দান করা আর প্রতিদান দেওয়া এখানে একই অর্থে মেলে: তিনি তাদের দান করেছেন। বাগাভী এক লাইনেই দুটি ক্রিয়া বসিয়ে দেন: তিনি তাদের প্রতিদান দিয়েছেন, আর দান করেছেন। দুই শব্দের মাঝখানে আছেন তিনি, যিনি দুটোই করেন: আপনার রবের কাছ থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Wages, or a Present?",
          "bn": "মজুরি, নাকি উপহার?"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an stops at this pair because the two words seem to pull apart. A reward is received in return for some service; a grant is given for nothing. How can one Garden be both? Its answer is that the blessings are a reward \"only apparently, and in reality they are a Divine grant given to them gratis\". Human deeds, it reasons, could not repay even the blessings a person received in this world, let alone those of the next. On this reading the second word teaches us how to hear the first.",
            "bn": "মাআরিফুল কুরআন এই জোড়ার সামনে থামে, কারণ শব্দ দুটি যেন দুদিকে টানে। প্রতিদান মেলে কোনো কাজের বদলে, আর দান আসে কোনো বিনিময় ছাড়াই। একই জান্নাত তবে দুটোই হয় কী করে? তার জবাব: নেয়ামতগুলো প্রতিদান কেবল বাহ্যিক দৃষ্টিতে, আসলে তা আল্লাহর বিনামূল্যের দান। যুক্তিটা এই, মানুষ দুনিয়াতে যেসব নেয়ামত পেয়েছে, তার আমল সেগুলোরই বদলা হতে পারে না, আখিরাতের নেয়ামত তো দূরের কথা। এ ব্যাখ্যায় দ্বিতীয় শব্দটিই শিখিয়ে দেয় প্রথমটিকে কীভাবে বুঝতে হবে।"
          },
          {
            "en": "At-Tabari gives both words their full weight and finds the gift in a particular place. The jaza' is a reward for their deeds, for obeying Him in the world. The 'ata' is Allah's favour to them in that same reward, because He repaid one with ten in some cases, and one with 700 in others. That increase, he writes, even though it is a reward, is a gift from Allah. So the deed is truly answered, and the answer is many times larger than the deed.",
            "bn": "তাবারী দুই শব্দকেই পূর্ণ ওজন দেন, আর দানটাকে খুঁজে পান একটা নির্দিষ্ট জায়গায়। জাযা হলো তাদের আমলের সওয়াব, দুনিয়াতে তাঁর আনুগত্য করার বদলা। আর আতা হলো সেই প্রতিদানের ভেতরেই তাদের উপর আল্লাহর অনুগ্রহ। কারণ কোথাও তিনি একের বদলে দিয়েছেন দশটি, কোথাও একের বদলে ৭০০। তিনি লেখেন, এই বাড়তিটুকু প্রতিদান হলেও তা আল্লাহর দান। আমলের জবাব তাই সত্যিই আসে, আর সে জবাব আমলের চেয়ে বহু গুণ বড়।"
          },
          {
            "en": "As-Sa'di brings the deeds forward, but with something added. They are given this, he says, because of their deeds, which Allah enabled them to do and made a price for His Garden. He uses the word thaman, a price, plainly. Yet both actions in his sentence belong to Allah: He gave the ability to do the deed, and He made it count as a price. The three commentators do not say quite the same thing, and none of them answers the others. In all three, the giving begins with Him.",
            "bn": "সা'দী আমলকে সামনে আনেন, তবে সঙ্গে আরও একটু কথা জুড়ে দেন। তাঁর ভাষায়, তারা এ দান পেয়েছে তাদের আমলের কারণে। সেই আমলের তাওফীক আল্লাহই দিয়েছেন, আর তিনিই তাকে তাঁর জান্নাতের মূল্য বানিয়েছেন। সামান, অর্থাৎ মূল্য, শব্দটি তিনি সোজাসুজিই ব্যবহার করেন। অথচ তাঁর বাক্যে দুটি কাজই আল্লাহর: আমলের সামর্থ্য তিনি দিয়েছেন, তাকে মূল্য হিসেবে ধরেছেনও তিনি। তিন তাফসীরকার হুবহু এক কথা বলেন না, কেউ কারও জবাবও দেন না। তবে তিনজনের কাছেই দেওয়ার শুরুটা তাঁর দিক থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "They Asked: Not Even You?",
          "bn": "সাহাবীদের প্রশ্ন: আপনিও নন?"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an supports its reading with a saying of the Prophet ﷺ about entering Paradise, and names no collection for it. Muslim records it in his Sahih (2816), from Abu Hurayra (RA), in several wordings. In one of them the Prophet ﷺ says that nobody's deeds alone would bring him into Paradise. He is asked whether that holds even for him, and he answers that it does, unless his Lord wraps him in mercy. A closely related wording from al-Bukhari stands whole in the reflection on 5:10.",
            "bn": "মাআরিফুল কুরআন তার ব্যাখ্যার পক্ষে জান্নাতে প্রবেশ নিয়ে নবী ﷺ-এর একটি বাণী আনে, তবে কোন কিতাবের তা বলে না। ইমাম মুসলিম তাঁর সহীহ গ্রন্থে (২৮১৬) আবু হুরায়রা (রাঃ) থেকে হাদিসটি কয়েকটি শব্দরূপে এনেছেন। তার একটিতে নবী ﷺ জানান, শুধু আমলের জোরে কেউ জান্নাতে যাবে না। জিজ্ঞেস করা হলো, তাঁর বেলাতেও কি তা-ই? তিনি জানালেন, তাঁর বেলাতেও তা-ই, যদি না তাঁর রব তাঁকে রহমতে ঢেকে নেন। বুখারীর কাছাকাছি এক বর্ণনা পুরোটা আছে ৫:১০ আয়াতের আলোচনায়।"
          },
          {
            "en": "The ending sits close to this verse: in that wording he says my Lord, where the verse says from your Lord. The hadith is not a report of why the verse came down; Ma'arif brings it to show how a reward can still be a gift. Nor does it tell anyone to stop working. Another wording under the same number adds an instruction to keep to a sound and moderate course. What the hadith denies is that deeds alone could carry anyone in.",
            "bn": "হাদিসের শেষটা এ আয়াতের খুব কাছাকাছি। আয়াতে আছে আপনার রবের কাছ থেকে, আর ওই শব্দরূপে নবী ﷺ বলছেন আমার রব। হাদিসটি আয়াত নাযিলের কারণ নয়। প্রতিদান কীভাবে দানও হতে পারে, মাআরিফ তা বোঝাতেই এটি এনেছে। আমল ছেড়ে দিতেও এখানে বলা হয়নি। একই নম্বরের আরেক শব্দরূপে সঠিক ও মধ্যম পথে থাকার নির্দেশ আছে। হাদিস যা নাকচ করে তা হলো, শুধু আমলের জোরে কেউ জান্নাতে পৌঁছে যাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Until He Says, Enough",
          "bn": "যতক্ষণ না সে বলে, যথেষ্ট"
        },
        "p": [
          {
            "en": "The last word, hisaba, is where the commentators part. One line hears sufficiency in it. Ibn Kathir glosses it as sufficient, ample, comprehensive and plentiful, and gives the Arabs' phrase, he gave to me and ahsabani, meaning he gave me enough. From this, he adds, comes hasbiyallah, Allah is enough for me. Al-Baghawi says enough and in full: you say ahsabtu of someone when you gave him what suffices, until he said hasbi, that is enough for me. The Muyassar joins two senses, a gift both plentiful and sufficient.",
            "bn": "শেষ শব্দ হিসাবা নিয়েই তাফসীরকারদের পথ আলাদা হয়। এক দল এতে শোনেন যথেষ্ট হওয়ার অর্থ। ইবন কাসীর বলেন, এর মানে যথেষ্ট, পরিপূর্ণ, সবকিছু জুড়ে থাকা আর প্রচুর। তিনি আরবদের একটি কথা আনেন: সে আমাকে দিল, ফা আহসাবানী, অর্থাৎ আমার জন্য যথেষ্ট দিল। তিনি বলেন, হাসবিয়াল্লাহ কথাটাও এখান থেকেই, আল্লাহই আমার জন্য যথেষ্ট। বাগাভীর মতে অর্থ যথেষ্ট ও পুরোপুরি। কাউকে এতটা দিলে আহসাবতু বলা হয়, যাতে সে নিজেই বলে ওঠে হাসবী, আমার হয়ে গেছে। মুয়াসসার দুই অর্থ মিলিয়ে দেয়: প্রচুর আর যথেষ্ট দান।"
          },
          {
            "en": "Al-Qurtubi gathers more voices for this line. Qatada said hisaban means much, as he does in at-Tabari too. Az-Zajjaj said it is what suffices them, and al-Akhfash agreed. Al-Qutabi thought the root of the usage was to give a man until he says, enough. Al-Qurtubi also quotes a line of verse about a clan's child, where the same verb is used of giving him his fill even when he is not hungry. The picture is of a giver who goes on until the receiver himself calls a halt.",
            "bn": "এ মতের পক্ষে কুরতুবী আরও কয়েকজনের কথা আনেন। কাতাদা বলেছেন, হিসাবান মানে প্রচুর। তাবারীতেও তাঁর একই কথা আছে। যাজ্জাজের মতে, যতটুকু তাদের জন্য যথেষ্ট। আখফাশও তা-ই বলেছেন। কুতাবীর ধারণা, শব্দটির মূলে আছে কাউকে দিতেই থাকা, যতক্ষণ না সে বলে যথেষ্ট। কুরতুবী এক কবিতার চরণও আনেন। সেখানে গোত্রের এক শিশু ক্ষুধার্ত না থাকলেও তাকে মন ভরে দেওয়ার কথা বলতে এই ক্রিয়াই এসেছে। ছবিটা এমন এক দাতার, যিনি দিয়েই চলেন, থামতে বলে গ্রহীতা নিজে।"
          }
        ]
      },
      {
        "h": {
          "en": "Counted Against a Promise",
          "bn": "ওয়াদার মাপে গোনা"
        },
        "p": [
          {
            "en": "Others hear the word's more familiar sense, reckoning. At-Tabari takes it himself: a reckoning for them by the deeds they did for Allah in the world. He supports it from Mujahid, who said, a gift from Him, hisaban for what they did. Al-Baghawi passes on something similar under the words it is said: a reward to the measure of their deeds. At-Tabari sets Qatada's gloss, much, beside Mujahid's without remarking on any difference, and Ma'arif al-Qur'an simply lists sufficiency and the balancing of an account as meanings of the word.",
            "bn": "অন্য দল শোনেন শব্দটির বেশি চেনা অর্থ, হিসাব। তাবারী নিজে এ মতই নেন: দুনিয়াতে তারা আল্লাহর জন্য যে আমল করেছে, সে অনুযায়ী তাদের হিসাব। দলিল হিসেবে তিনি মুজাহিদের কথা আনেন: তাঁর পক্ষ থেকে দান, তাদের আমলের হিসাবে। বাগাভীও 'বলা হয়' বলে কাছাকাছি একটি মত জানান: আমলের পরিমাণ অনুযায়ী প্রতিদান। কাতাদার 'প্রচুর' অর্থটি তাবারী মুজাহিদের কথার পাশেই রাখেন, কোনো অমিলের কথা তোলেন না। আর মাআরিফুল কুরআন যথেষ্ট হওয়া আর হিসাব মেলানো, দুটোকেই শব্দটির অর্থ হিসেবে পাশাপাশি রাখে।"
          },
          {
            "en": "Does an account shrink a gift? Al-Qurtubi's explanation of Mujahid suggests not. Hisab here is counting, he says, by the measure of what is due to a person in the Lord's promise. And it is the promise that is generous. Allah promised ten for a good deed, promised some people 700 times, and promised others a reward with no end and no measure. For the last he quotes 39:10, where the patient are paid without account. Al-Kalbi, whom he also cites, says it shortly: He reckoned with them, and gave them ten for each good deed.",
            "bn": "হিসাবের কথা এলে কি দান ছোট হয়ে যায়? মুজাহিদের কথার যে ব্যাখ্যা কুরতুবী দেন, তাতে তা মনে হয় না। তিনি বলেন, হিসাব এখানে গোনা, আর গোনার মাপ হলো রবের ওয়াদায় যার যা পাওনা। সেই ওয়াদাটাই উদার। একটি নেকির বদলে আল্লাহ দশটির ওয়াদা করেছেন, কাউকে দিয়েছেন ৭০০ গুণের ওয়াদা, আবার কাউকে এমন প্রতিদানের, যার শেষ নেই, পরিমাণও নেই। শেষেরটির জন্য তিনি আনেন ৩৯:১০ আয়াত, যেখানে ধৈর্যশীলদের দেওয়া হয় বেহিসাব। কালবীর কথাও তিনি আনেন, এক লাইনে: তিনি তাদের হিসাব নিলেন, আর প্রতি নেকিতে দিলেন দশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Ten Done, a Hundred Given",
          "bn": "করল দশ, পেল একশ"
        },
        "p": [
          {
            "en": "The longest early comment in at-Tabari comes from Ibn Zayd, and he builds it out of other verses. He recited this passage from 78:31 down to our verse. Then he recited 6:160, whoever brings a good deed has ten like it, and then 2:261, the grain that grows seven ears with a hundred grains in each. They did one deed for Him, he said, and He repaid them with ten. What the commentators say about those two verses is told in the reflections on 6:160 and 2:261.",
            "bn": "তাবারীর তাফসীরে এ আয়াতের সবচেয়ে লম্বা প্রাচীন ব্যাখ্যাটি ইবন যায়দের, আর তিনি তা গড়েন অন্য আয়াত দিয়ে। প্রথমে তিনি ৭৮:৩১ থেকে এ আয়াত পর্যন্ত পড়লেন। তারপর পড়লেন ৬:১৬০, যে একটি নেকি নিয়ে আসবে তার জন্য আছে তার মতো দশটি। এরপর ২:২৬১, সেই শস্যদানা, যা থেকে সাতটি শীষ গজায় আর প্রতি শীষে থাকে একশ দানা। তিনি বললেন, তারা তাঁর জন্য করেছিল একটি আমল, তিনি প্রতিদান দিলেন দশটির। ওই দুই আয়াত নিয়ে তাফসীরকারদের কথা আছে ৬:১৬০ ও ২:২৬১ আয়াতের আলোচনায়।"
          },
          {
            "en": "Then he turns to the part they never did. All of this was a gift, he says, and not deeds of theirs to be counted; yet He repaid them for it until it was as if they had done it for Him. They did ten and He gave them a hundred. They did a hundred and He gave them a thousand. The first part is the deed, and all the rest is gift. Then Allah counted that too, as though they had worked for it, and repaid them as He repaid what they had really done.",
            "bn": "এরপর তিনি আসেন সেই অংশে, যা তারা কখনো করেইনি। তাঁর কথায়, এর সবটাই ছিল দান, তাদের এমন কোনো আমল নয় যা গোনা যায়। তবু তিনি এর প্রতিদান দিলেন এমনভাবে, যেন তারা তাঁর জন্য কাজটা করেছে। তারা করল দশটি, তিনি দিলেন একশ। তারা করল একশ, তিনি দিলেন হাজার। আমল হলো প্রথমটুকু, বাকি সবই দান। তারপর আল্লাহ সেটুকুও হিসাবে ধরলেন, যেন তারা সত্যিই তা করেছে। আর যা তারা সত্যি করেছিল তার মতোই এরও প্রতিদান দিলেন।"
          },
          {
            "en": "Read this way, gift and reckoning are no longer rivals. What the servant never did is entered beside what he did, and he is paid for the whole. Qatada, who takes hisaban as much, arrives at a similar place by a shorter road: for a little work, he says in at-Tabari, Allah repaid them with immense good that has no interruption. The reflection on 11:108 stays with another verse that calls the Garden's reward a gift, never cut off.",
            "bn": "এভাবে পড়লে দান আর হিসাবের মধ্যে কোনো বিরোধ থাকে না। বান্দা যা করেছে তার পাশে লেখা হয় যা সে করেনি, তারপর পুরোটার প্রতিদান দেওয়া হয়। কাতাদা হিসাবান শব্দের অর্থ নেন প্রচুর, তবু ছোট পথে তিনি পৌঁছান কাছাকাছি জায়গাতেই। তাবারীতে তাঁর কথা: সামান্য আমলের বদলে আল্লাহ তাদের দিলেন বিশাল কল্যাণ, যার কোনো ছেদ নেই। আরেকটি আয়াতও জান্নাতের পুরস্কারকে দান বলে, আর জানায় তা কখনো কেটে দেওয়া হবে না। সেই ওয়াদার কথা আছে ১১:১০৮ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Word Others Did Not Expect",
          "bn": "যে শব্দের আশা অন্যেরা করেনি"
        },
        "p": [
          {
            "en": "Both jaza' and hisaba were heard earlier, among the verses on the Fire. 78:26 also opens with jaza'an: jaza'an wifaqa, a recompense that fits. Then 78:27 ends on the same word as our verse: they were not expecting hisaba, a reckoning. Al-Qurtubi explains it there as being held to account for their deeds, and Ibn Kathir says they did not believe in an abode where they would be repaid and reckoned with. None of the commentaries read here draws this link; it is this article's own observation, from the shared wording alone: a word those people ignored closes the description of the righteous people's gift.",
            "bn": "জাযা আর হিসাবা, দুটি শব্দই আগে শোনা গেছে, জাহান্নামের আয়াতগুলোর মধ্যে। ৭৮:২৬ আয়াতও শুরু হয় জাযাআন দিয়ে: জাযাআও বিফাকা, মানানসই প্রতিফল। এরপর ৭৮:২৭ শেষ হয় ঠিক এ আয়াতের শেষ শব্দে: তারা হিসাবা, অর্থাৎ হিসাবের আশা করত না। কুরতুবী সেখানে এর অর্থ করেন আমলের জন্য জবাবদিহি। ইবন কাসীর বলেন, এমন কোনো ঘর আছে যেখানে তাদের প্রতিফল দেওয়া হবে আর হিসাব নেওয়া হবে, তা তারা বিশ্বাস করত না। এখানে পড়া কোনো তাফসীর দুই জায়গাকে এভাবে মেলায় না। মিলটা এই লেখার নিজের পর্যবেক্ষণ, শুধু একই শব্দ দেখে: তারা যে শব্দকে পাত্তা দেয়নি, তা দিয়েই শেষ হয় মুত্তাকীদের দানের কথা।"
          },
          {
            "en": "The two repayments are not described alike. Beside jaza' in 78:26 stands the word fitting, and Ibn Kathir explains that the punishment accords with their corrupt deeds. Beside jaza' here stands the word gift. This must be said plainly: 78:26 and 78:27 describe the people the surah describes, by their own denial, and license nothing against any living person or community. The contrast is not a tool for deciding who belongs on which side. Each person's end is with Allah, and the reader's own account is still open.",
            "bn": "দুই প্রতিফলের বর্ণনা এক রকম নয়। ৭৮:২৬ আয়াতে জাযার পাশে আছে মানানসই শব্দটি। ইবন কাসীর বোঝান, সেই শাস্তি তাদের নষ্ট আমলের সঙ্গে মিলিয়ে। আর এখানে জাযার পাশে আছে দান। একটা কথা পরিষ্কার বলা দরকার। ৭৮:২৬ ও ৭৮:২৭ আয়াত তাদেরই কথা বলে, সূরা যাদের বর্ণনা দিয়েছে তাদের নিজেদের অস্বীকার দিয়ে। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াতগুলো কিছুরই অনুমতি দেয় না। কে কোন দলে, তা ঠিক করার হাতিয়ারও এ তুলনা নয়। প্রত্যেকের পরিণতি আল্লাহর কাছে, আর পাঠকের নিজের আমলনামা এখনো খোলা।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Gift It Is",
          "bn": "দানটা কার"
        },
        "p": [
          {
            "en": "Between reward and gift stand the words min rabbika, from your Lord, and the next verse carries straight on from them: Lord of the heavens and the earth and all between them, the Most Merciful. At-Tabari reads the two verses together, a reward from your Lord, the Lord of the seven heavens and the earth. Readers differed, he reports, over whether rabb in 78:37 follows on from this verse in its ending or starts afresh. He holds both to be sound, and prefers the first because the word stands so near to from your Lord.",
            "bn": "প্রতিদান আর দানের মাঝখানে আছে মির রব্বিকা, আপনার রবের কাছ থেকে। পরের আয়াত ঠিক এখান থেকেই এগোয়: আকাশমণ্ডলী, পৃথিবী আর এ দুয়ের মাঝের সবকিছুর রব, পরম করুণাময়। তাবারী দুই আয়াত একসঙ্গে পড়েন: আপনার রবের কাছ থেকে প্রতিদান, যিনি সাতটি আসমান ও পৃথিবীর রব। তিনি জানান, ৭৮:৩৭ আয়াতের রব শব্দের শেষ হরকত এ আয়াতের সঙ্গে মিলবে, নাকি কথা নতুন করে শুরু হবে, তা নিয়ে কারীদের মধ্যে পার্থক্য আছে। তাঁর কাছে দুটিই সঠিক। তবে প্রথমটিই তাঁর বেশি পছন্দ, কারণ শব্দটি 'আপনার রবের কাছ থেকে' কথার খুব কাছে।"
          },
          {
            "en": "Al-Qurtubi describes the joined reading in the same way: the Lord of 78:37 describes the Lord named here. This Giver owns the sky, the ground and everything between. He is also the Most Merciful, whose mercy, Ibn Kathir says on 78:37, takes in every thing. On our verse Ibn Kathir had already named where the reward comes from: Allah gave it to them by His favour, His kindness, His goodness and His mercy.",
            "bn": "মিলিয়ে পড়ার কথাটা কুরতুবীও এভাবেই বোঝান: এখানে যে রবের কথা এসেছে, ৭৮:৩৭ তাঁরই পরিচয় দেয়। এই দাতা আকাশ, মাটি আর মাঝখানের সবকিছুর মালিক। তিনি পরম করুণাময়ও। ৭৮:৩৭ আয়াতে ইবন কাসীর বলেন, তাঁর রহমত সবকিছু জুড়ে আছে। আর এ আয়াতে তিনি আগেই জানিয়ে দিয়েছেন পুরস্কারটা কোথা থেকে এল: আল্লাহ তাদের তা দিয়েছেন নিজের ফযলে, অনুগ্রহে, ইহসানে আর রহমতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Working for Something Given",
          "bn": "যা দান, তার জন্যই আমল"
        },
        "p": [
          {
            "en": "What can a person do with a verse that calls the same Garden a reward and a gift? One use is against despair. A deed that looks too small is not repaid at its own size. Ma'arif al-Qur'an adds that the gift will be in keeping with a person's sincerity, and recalls the hadith in which a little spent by a Companion outweighs a mountain spent by others; its wording is in the reflection on 57:10. So the thing to guard is the sincerity inside a deed, more than how large it looks.",
            "bn": "যে আয়াত একই জান্নাতকে প্রতিদান বলে, আবার দানও বলে, তা নিয়ে মানুষ কী করবে? প্রথমত, হতাশা থেকে বাঁচবে। যে আমল দেখতে খুব ছোট, তার প্রতিদান ওই ছোট মাপে আসে না। মাআরিফুল কুরআন যোগ করে, দান হবে মানুষের ইখলাস অনুযায়ী। এ প্রসঙ্গে সে এক হাদিস মনে করিয়ে দেয়, যেখানে এক সাহাবীর সামান্য খরচ অন্যদের পাহাড় পরিমাণ খরচের চেয়ে ভারী। হাদিসটির শব্দ আছে ৫৭:১০ আয়াতের আলোচনায়। তাই আমল কত বড় দেখায় তার চেয়ে বেশি আগলে রাখার জিনিস হলো ভেতরের ইখলাস।"
          },
          {
            "en": "The other use is against pride. If as-Sa'di is right that even the ability to do good was given, then someone who has prayed, or fed a guest, or forgiven a hurt has a reason to give thanks, not a bill to present. And the phrase Ibn Kathir finds inside this word can be said today: hasbiyallah, Allah is enough for me. Do the next good deed carefully, because it is counted. Then ask for the Garden the way people ask for a gift, from the Lord who gives more than was worked for.",
            "bn": "দ্বিতীয়ত, অহংকার থেকে বাঁচবে। সা'দীর কথামতো নেক কাজের সামর্থ্যটাও যদি আল্লাহরই দেওয়া হয়, তাহলে যে নামায পড়ল, মেহমানকে খাওয়াল বা কারও দেওয়া কষ্ট মাফ করে দিল, তার শোকর করার কারণ আছে, পাওনা দাবি করার নয়। আর ইবন কাসীর এ শব্দের ভেতরে যে কথাটি খুঁজে পান, তা আজই বলা যায়: হাসবিয়াল্লাহ, আল্লাহই আমার জন্য যথেষ্ট। পরের নেক কাজটা যত্ন করে করুন, কারণ তা গোনা হচ্ছে। তারপর জান্নাত চান যেভাবে মানুষ উপহার চায়, সেই রবের কাছে, যিনি আমলের চেয়ে অনেক বেশি দেন।"
          }
        ]
      }
    ]
  },
  "78:38": {
    "sections": [
      {
        "h": {
          "en": "The Scene Before the Most Merciful",
          "bn": "পরম করুণাময়ের সামনের দৃশ্য"
        },
        "p": [
          {
            "en": "Yawma yaqumu ar-ruhu wal-mala'ikatu saffan: on the Day the Spirit and the angels stand in rows. The verse runs to fourteen Arabic words, and it does not so much open a new sentence as complete the sentence before it. Al-Qurtubi reads yawma as an adverb of time tied to 78:37: they will have no power to address Him on the Day the Spirit stands. The Lord of the heavens and the earth, the Most Merciful, has just been named, and now the scene over which He presides is drawn.",
            "bn": "ইয়াওমা ইয়াকূমুর রূহু ওয়াল মালাইকাতু সাফফা: যেদিন রূহ আর ফেরেশতারা সারিবদ্ধ হয়ে দাঁড়াবে। আয়াতটি আরবিতে চৌদ্দ শব্দের। নতুন বাক্য শুরু করার চেয়ে আগের বাক্যটাকেই সে পূর্ণ করে। কুরতুবী ইয়াওমা শব্দটিকে সময়বাচক ক্রিয়াবিশেষণ ধরে ৭৮:৩৭ আয়াতের সঙ্গে জুড়ে পড়েন: যেদিন রূহ দাঁড়াবে, সেদিন তাঁকে সম্বোধন করার ক্ষমতা কারও থাকবে না। আকাশমণ্ডলী ও পৃথিবীর রব, পরম করুণাময়ের নাম এইমাত্র এসেছে। এবার আঁকা হচ্ছে সেই দৃশ্য, যার কর্তৃত্ব তাঁরই হাতে।"
          },
          {
            "en": "The Muyassar reads 78:36 to 78:39 as a single passage. The reward of the God-fearing is a gift from the Lord of the heavens and the earth, the Merciful of this world and the next. None can ask Him for anything except what He permits. On that Day Jibril (AS) and the angels stand ranged in order, and they intercede only for those the Most Merciful allows. Ibn Kathir's abridged English draws the same thread from 78:37: no one is able to begin addressing Him except by His permission.",
            "bn": "মুয়াসসার ৭৮:৩৬ থেকে ৭৮:৩৯ পর্যন্ত আয়াতগুলোকে এক টানা অংশ হিসেবে পড়ে। মুত্তাকীদের প্রতিদান আকাশমণ্ডলী ও পৃথিবীর রবের দান, যিনি দুনিয়া ও আখিরাত দুই জায়গারই রহমান। তিনি যতটুকু অনুমতি দেন, তার বাইরে কেউ তাঁর কাছে কিছু চাইতে পারবে না। সেদিন জিবরীল (আঃ) আর ফেরেশতারা সারি বেঁধে দাঁড়াবেন, আর পরম করুণাময় যাদের জন্য অনুমতি দেবেন কেবল তাদের জন্যই সুপারিশ করবেন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণও ৭৮:৩৭ থেকে একই সুতো টানে: তাঁর অনুমতি ছাড়া কেউ তাঁকে সম্বোধন শুরু করতে পারবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "An Angel, or Jibril Himself",
          "bn": "এক মহান ফেরেশতা, নাকি জিবরীল"
        },
        "p": [
          {
            "en": "Who is ar-ruh here? The commentators do not agree, and they say so. Ibn Kathir opens with the words \"the commentators differed over what is meant by the Spirit here\" and lists six views. Al-Qurtubi counts eight. At-Tabari gives six groups, each with its chains of narration. The sections below keep the views side by side, as the sources do.",
            "bn": "এখানে আর-রূহ কে? তাফসীরকারেরা একমত নন, আর সে কথা তাঁরা খোলাখুলিই বলেন। ইবন কাসীর শুরু করেন এ কথা দিয়ে: এখানে রূহ বলতে কী বোঝানো হয়েছে, তা নিয়ে মুফাসসিরদের মতভেদ আছে। তারপর তিনি ছয়টি মত গোনেন। কুরতুবী গোনেন আটটি। তাবারী সনদসহ ছয়টি দলের কথা আনেন। পরের অংশগুলোতে মতগুলো পাশাপাশিই থাকবে, উৎসগুলোতে যেমন আছে।"
          },
          {
            "en": "The first reading makes the Spirit a single angel. At-Tabari's chain through 'Ali ibn Abi Talha has Ibn 'Abbas (RA) say: an angel, the greatest of the angels in form. Al-Baghawi gives Ibn 'Abbas (RA) through 'Ata': Allah created nothing greater than it, and on the Day it stands alone as a row while all the angels stand as a row, so that its size equals theirs. At-Tabari also records Ibn Mas'ud (RA) placing it in the fourth heaven, greater than the heavens and the mountains, glorifying Allah twelve thousand times a day. Ibn Kathir calls that report \"a very strange saying\".",
            "bn": "প্রথম মতে রূহ একক এক ফেরেশতা। তাবারী আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ)-এর কথা আনেন: সে এক ফেরেশতা, গঠনে ফেরেশতাদের মধ্যে সবচেয়ে বড়। বাগাভী আতার সূত্রে ইবন আব্বাস (রাঃ)-এর কথা দেন: আল্লাহ এর চেয়ে বড় কিছু সৃষ্টি করেননি। কিয়ামতের দিন সে একাই এক সারি হয়ে দাঁড়াবে, আর সব ফেরেশতা মিলে দাঁড়াবে আরেক সারিতে, তার দেহ হবে তাদের সবার সমান। তাবারী ইবন মাসউদ (রাঃ)-এর একটি বর্ণনাও আনেন: সে চতুর্থ আসমানে থাকে, আকাশমণ্ডলী আর পাহাড়ের চেয়েও বড়, দিনে ১২ হাজার বার আল্লাহর তাসবীহ পড়ে। ইবন কাসীর এ বর্ণনাকে বলেন খুবই অদ্ভুত কথা।"
          },
          {
            "en": "The second reading names the Spirit as Jibril (AS). Ibn Kathir and al-Qurtubi give it from ash-Sha'bi, Sa'id ibn Jubayr and ad-Dahhak, and at-Tabari carries chains to ad-Dahhak and ash-Sha'bi. Ibn Kathir supports it with 26:193 and 26:194, where the trustworthy Spirit brings the revelation down upon the Prophet's heart. He adds Muqatil ibn Hayyan: the Spirit is the noblest of the angels, the nearest to the Lord, and the bearer of revelation. As-Sa'di and the Muyassar both adopt this reading, and Ma'arif al-Qur'an notes that Jibril (AS) is named before the angels to show the greatness of his rank.",
            "bn": "দ্বিতীয় মতে রূহ হলেন জিবরীল (আঃ)। ইবন কাসীর ও কুরতুবী এ মত আনেন শা'বী, সাঈদ ইবন জুবাইর ও দাহহাক থেকে, আর তাবারী দাহহাক ও শা'বী পর্যন্ত সনদ দেন। ইবন কাসীর এর পক্ষে আনেন ২৬:১৯৩ ও ২৬:১৯৪ আয়াত, যেখানে বিশ্বস্ত রূহ নবীর হৃদয়ে ওহী নিয়ে নামেন। সঙ্গে দেন মুকাতিল ইবন হাইয়ানের কথা: রূহ ফেরেশতাদের মধ্যে সবচেয়ে সম্মানিত, রবের সবচেয়ে কাছের, আর ওহীর বাহক। সা'দী আর মুয়াসসার দুজনেই এ মত গ্রহণ করেছেন। মাআরিফুল কুরআন বলে, তাঁর মর্যাদার উচ্চতা বোঝাতেই ফেরেশতাদের আগে জিবরীল (আঃ)-এর নাম এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Angels Nor Humans",
          "bn": "ফেরেশতাও নয়, মানুষও নয়"
        },
        "p": [
          {
            "en": "A third reading makes the Spirit a creation of its own. At-Tabari carries Mujahid's words through several chains: a creation in the form of the children of Adam who eat and drink; in another, a creation with hands and feet, and, the narrator thought, heads, who eat food and are not angels. Abu Salih says they resemble people but are not people. Al-A'mash adds that they are many times more than the angels. Ibn Kathir lists Ibn 'Abbas (RA) in this group, and al-Baghawi has Mujahid report from him that no angel comes down from the sky without one of them alongside.",
            "bn": "তৃতীয় মতে রূহ আলাদা এক সৃষ্টি। তাবারী কয়েকটি সনদে মুজাহিদের কথা আনেন: আদম সন্তানের আকৃতির এক সৃষ্টি, যারা খায় ও পান করে। আরেক বর্ণনায় আছে, তাদের হাত-পা আছে, বর্ণনাকারীর ধারণা মাথাও আছে, তারা খাবার খায়, আর তারা ফেরেশতা নয়। আবু সালিহ বলেন, তারা মানুষের মতো দেখতে, কিন্তু মানুষ নয়। আ'মাশ যোগ করেন, তারা ফেরেশতাদের চেয়ে বহু গুণ বেশি। ইবন কাসীর এ দলে ইবন আব্বাস (রাঃ)-কেও গোনেন। বাগাভী মুজাহিদের সূত্রে তাঁর কথা আনেন: আসমান থেকে যে ফেরেশতাই নামে, তার সঙ্গে এদের একজন থাকে।"
          },
          {
            "en": "A fourth reading makes the Spirit the children of Adam themselves. Qatada and al-Hasan say so in at-Tabari, and Qatada adds: this is something Ibn 'Abbas used to keep hidden. Al-Qurtubi explains the sense as those who possess a ruh, though he gives the keep-hidden remark from al-'Awfi and al-Qurazi and attaches it to the human-shaped creation instead. A fifth reading makes the Spirit the souls of the children of Adam. Through al-'Awfi, Ibn 'Abbas (RA) says these souls stand with the angels between the two blasts, before they are returned to their bodies. Al-Qurtubi gives this from 'Atiyya.",
            "bn": "চতুর্থ মতে রূহ খোদ আদম সন্তানেরা। তাবারীতে কাতাদা ও হাসান বসরী এ কথা বলেন, আর কাতাদা যোগ করেন: এটা সেই কথা, যা ইবন আব্বাস গোপন রাখতেন। কুরতুবী এর অর্থ খুলে বলেন: রূহের অধিকারীরা। তবে গোপন রাখার মন্তব্যটি তিনি আনেন আওফী ও কুরাযী থেকে, আর সেটা জুড়ে দেন মানুষের আকৃতির সৃষ্টির মতের সঙ্গে। পঞ্চম মতে রূহ মানে আদম সন্তানদের আত্মা। আওফীর সূত্রে ইবন আব্বাস (রাঃ) বলেন, দুই ফুঁৎকারের মাঝে, দেহে ফিরিয়ে দেওয়ার আগে, এই আত্মাগুলো ফেরেশতাদের সঙ্গে দাঁড়াবে। কুরতুবী একই কথা আনেন আতিয়্যা থেকে।"
          },
          {
            "en": "A sixth reading makes the Spirit the Qur'an. At-Tabari has Ibn Zayd say that his father used to hold this, reciting 42:52: \"And thus We have revealed to you a spirit of Our command.\" Al-Qurtubi names the father, Zayd ibn Aslam. His count reaches eight with two further views: the noblest of the angels, from Muqatil ibn Hayyan, and guardians set over the angels, from Ibn Abi Najih. Muqatil's words thus appear twice: Ibn Kathir files them under the Jibril view, as the noblest angel and the bearer of revelation, while al-Qurtubi counts the noblest angels as a view of its own.",
            "bn": "ষষ্ঠ মতে রূহ মানে কুরআন। তাবারীতে ইবন যায়দ বলেন, তাঁর বাবা এ মত পোষণ করতেন, আর পড়তেন ৪২:৫২ আয়াত: এভাবেই আমি আমার নির্দেশে তোমার কাছে এক রূহ ওহী করেছি। কুরতুবী সেই বাবার নাম বলেন: যায়দ ইবন আসলাম। তাঁর গণনা আটটিতে পৌঁছায় আরও দুটি মত যোগ করে। একটি মুকাতিল ইবন হাইয়ানের: ফেরেশতাদের মধ্যে সবচেয়ে সম্মানিতরা। অন্যটি ইবন আবী নাজীহের: ফেরেশতাদের উপর নিযুক্ত পাহারাদারেরা। ফলে মুকাতিলের কথা দুই জায়গায় দেখা যায়। ইবন কাসীর তা রেখেছেন জিবরীলের মতের নিচে, সবচেয়ে সম্মানিত ফেরেশতা ও ওহীর বাহক হিসেবে। আর কুরতুবী সম্মানিত ফেরেশতাদের কথাকে গুনেছেন আলাদা একটি মত হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where At-Tabari Leaves It",
          "bn": "রায় না দিয়ে থেমে যাওয়া"
        },
        "p": [
          {
            "en": "At-Tabari closes the question this way. Allah has told us that His creation will have no power to address Him on the Day the Spirit stands, and the Spirit is a creation of His. It may be any of the things mentioned, and Allah knows which. No report specifies it in a way that obliges acceptance, no proof points to it, and not knowing it does no harm. Ibn Kathir records that Ibn Jarir suspended judgement, then leans himself: the likeliest, and Allah knows best, is the children of Adam. His abridged English edition gives only the Jibril view.",
            "bn": "তাবারী প্রশ্নটার ইতি টানেন এভাবে। আল্লাহ জানিয়েছেন, যেদিন রূহ দাঁড়াবে, সেদিন তাঁর সৃষ্টির কেউ তাঁকে সম্বোধন করার ক্ষমতা রাখবে না। রূহ তাঁরই এক সৃষ্টি। উল্লিখিত যেকোনোটিই হতে পারে, কোনটি তা আল্লাহই জানেন। এমন কোনো বর্ণনা নেই যা নির্দিষ্ট করে বলে আর যা মেনে নেওয়া জরুরি, কোনো দলিলও সেদিকে ইশারা করে না, আর না জানলে কোনো ক্ষতিও নেই। ইবন কাসীর লেখেন, ইবন জারীর কোনো মতের পক্ষে রায় না দিয়ে থেমে গেছেন। তারপর নিজের ঝোঁক জানান: সবচেয়ে কাছাকাছি, আল্লাহই ভালো জানেন, এরা আদম সন্তান। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে আছে কেবল জিবরীলের মত।"
          },
          {
            "en": "As-Sa'di and the Muyassar hold the Jibril reading, and the translations shown with this verse add Gabriel in brackets. That is one view among several. No fetched tafsir attaches a sound hadith to the question. Ibn Kathir relays at-Tabarani's report from Ibn 'Abbas, raised to the Prophet ﷺ, about an angel of immense size, and judges it very strange: its raising is doubtful, and it may come from the Isra'iliyyat. Al-Qurtubi relays an ungraded raised report on what the Spirit is, which Ma'arif al-Qur'an alludes to, and reports about Jibril (AS) from Ibn 'Abbas and Wahb. None is quoted here.",
            "bn": "সা'দী আর মুয়াসসার জিবরীলের মত ধরেছেন, আর এ আয়াতের সঙ্গে দেখানো অনুবাদগুলোও বন্ধনীতে জিবরাঈলের নাম জুড়ে দিয়েছে। এটা কয়েকটি মতের একটি। এখানে দেখা কোনো তাফসীর এ প্রশ্নে কোনো সহীহ হাদীস যুক্ত করেনি। ইবন কাসীর তাবারানীর একটি বর্ণনা আনেন, ইবন আব্বাস থেকে নবী ﷺ পর্যন্ত পৌঁছানো, বিশাল আকারের এক ফেরেশতা নিয়ে। তারপর রায় দেন: খুবই অদ্ভুত, নবী ﷺ পর্যন্ত পৌঁছানোটা সন্দেহজনক, হয়তো ইসরাঈলিয়্যাত থেকে আসা। কুরতুবী রূহ কী, সে প্রশ্নে নবী ﷺ পর্যন্ত পৌঁছানো একটি বর্ণনা আনেন কোনো মান উল্লেখ না করে, মাআরিফুল কুরআনও সেদিকে ইঙ্গিত করে। জিবরীল (আঃ) সম্পর্কে ইবন আব্বাস ও ওয়াহব থেকেও কিছু বর্ণনা আনেন। এগুলোর কোনোটিই এখানে উদ্ধৃত হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Row or Two",
          "bn": "এক সারি, নাকি দুই"
        },
        "p": [
          {
            "en": "Saffan, in rows, is a verbal noun, al-Qurtubi notes, and a verbal noun can name one or many, as 'adl, justice, and sawm, fasting, do. So the sense is ranks. He points to 89:22, \"and your Lord comes, and the angels, rank upon rank\", and says, following al-Qutabi and others, that this happens at the review and the reckoning. Then he gives two pictures, each introduced with \"it is said\": the Spirit stands as a row and the angels as a row, making two; or all of them stand together as one row.",
            "bn": "সাফফা, অর্থাৎ সারি বেঁধে। কুরতুবী বলেন, শব্দটি মাসদার, আর মাসদার একটিকেও বোঝাতে পারে, অনেককেও। যেমন আদল (ন্যায়) আর সাওম (রোযা)। কাজেই অর্থ দাঁড়ায় সারির পর সারি। তিনি ৮৯:২২ আয়াতের দিকে ইশারা করেন: আর তোমার রব আসবেন, আর ফেরেশতারা সারিতে সারিতে। কুতাবী ও অন্যদের অনুসরণ করে তিনি বলেন, এটা ঘটবে আমল পেশ ও হিসাবের সময়। তারপর দুটি ছবি দেন, দুটোই 'বলা হয়' দিয়ে। এক: রূহ দাঁড়াবে এক সারিতে, ফেরেশতারা আরেক সারিতে, মোট দুই সারি। দুই: সবাই মিলে একটি সারিতে।"
          },
          {
            "en": "At-Tabari and al-Baghawi give ash-Sha'bi's picture: two simat, two long lines, before the Lord of the worlds on the Day of Resurrection, a line of the Spirit and a line of the angels. Al-Baghawi's report from Ibn 'Abbas (RA) through 'Ata', met above, has the great angel stand alone as a row matching all the rest. Ma'arif al-Qur'an ties the two rows to the reading that makes the Spirit a creation other than the angels. As-Sa'di adds the posture: they all stand humbled before Allah, and they speak only as He permits them.",
            "bn": "তাবারী ও বাগাভী শা'বীর ছবিটা দেন: কিয়ামতের দিন রাব্বুল আলামীনের সামনে দুটি সিমাত, দুটি লম্বা সারি। একটি রূহের, অন্যটি ফেরেশতাদের। আতার সূত্রে ইবন আব্বাস (রাঃ) থেকে বাগাভীর যে বর্ণনা আগে এসেছে, তাতে সেই মহান ফেরেশতা একাই এক সারি হয়ে দাঁড়ায়, বাকি সবার সমান। মাআরিফুল কুরআন দুই সারির কথা জোড়ে সেই মতের সঙ্গে, যেখানে রূহ ফেরেশতাদের থেকে আলাদা এক সৃষ্টি। সা'দী যোগ করেন দাঁড়ানোর ভঙ্গি: সবাই আল্লাহর সামনে বিনীত হয়ে দাঁড়াবে, আর তিনি যতটুকু অনুমতি দেন তার বাইরে কথা বলবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Speech Only by Leave",
          "bn": "অনুমতি মিললে তবেই মুখ খোলা"
        },
        "p": [
          {
            "en": "La yatakallamuna illa man adhina lahu ar-Rahmanu: they will not speak, except one whom the Most Merciful permits. Al-Qurtubi and the Muyassar both read this speech as intercession, but they differ over whom the exception names. In al-Qurtubi it is the intercessor: none intercedes except one given leave to intercede. In the Muyassar it is the person interceded for: they intercede only for one the Most Merciful allows. Al-Qurtubi adds, with \"it is said\", that the ranks keep silent out of awe and reverence.",
            "bn": "লা ইয়াতাকাল্লামূনা ইল্লা মান আযিনা লাহুর রাহমান: পরম করুণাময় যাকে অনুমতি দেবেন, সে ছাড়া কেউ কথা বলবে না। কুরতুবী ও মুয়াসসার দুজনেই এ কথা বলাকে সুপারিশ অর্থে পড়েন। তবে ব্যতিক্রমটা কাকে বোঝায়, তাতে তাঁদের পার্থক্য আছে। কুরতুবীর কথায় সে সুপারিশকারী: সুপারিশের অনুমতি যে পেয়েছে, সেই একজন ছাড়া কেউ সুপারিশ করবে না। মুয়াসসারের কথায় সে যার জন্য সুপারিশ হবে: পরম করুণাময় যাকে অনুমতি দেন, কেবল তার জন্যই তারা সুপারিশ করবে। কুরতুবী 'বলা হয়' দিয়ে আরও যোগ করেন, ভয় আর সম্ভ্রমে সারিগুলো নীরব থাকবে।"
          },
          {
            "en": "At-Tabari records, under \"it is said\", that leave to speak comes when each group is sent to its abode, and he gives 'Ikrima's account. People of the Fire are led past angels, who say: because of what their hands earned, and Allah did not wrong them. People of the Garden are led past, and the angels say: by the mercy of Allah you have entered the Garden. Then, 'Ikrima says, they are given leave to speak, \"or something like that\".",
            "bn": "তাবারী 'বলা হয়' দিয়ে আনেন যে কথা বলার অনুমতি আসবে তখন, যখন প্রত্যেক দলকে তার ঠিকানায় পাঠানো হবে। সঙ্গে দেন ইকরিমার বর্ণনা। জাহান্নামীদের একদল লোককে ফেরেশতাদের পাশ দিয়ে নিয়ে যাওয়া হবে। ফেরেশতারা বলবে: নিজেদের হাতের কামাইয়ের কারণেই, আল্লাহ তাদের উপর জুলুম করেননি। জান্নাতীদের একদলকে নিয়ে যাওয়া হবে, আর ফেরেশতারা বলবে: আল্লাহর রহমতেই তোমরা জান্নাতে ঢুকেছ। ইকরিমা বলেন, তখনই তাদের কথা বলার অনুমতি দেওয়া হবে, 'কিংবা এ রকম কিছু'।"
          },
          {
            "en": "Ibn Kathir sets 11:105 beside the verse, \"no soul will speak except by His leave\", and adds that it is established in the Sahih that none will speak that Day except the messengers. The wording is in Sahih al-Bukhari 806, from Abu Hurayra (RA), within a long hadith on the Bridge laid over Hell: \"and I (Muhammad) shall be the first amongst the Apostles to cross it with my followers. Nobody except the Apostles will then be able to speak and they will be saying then, 'O Allah! Save us. O Allah Save us.'\" The hadith speaks of the crossing and does not name this verse.",
            "bn": "ইবন কাসীর আয়াতের পাশে রাখেন ১১:১০৫: তাঁর অনুমতি ছাড়া কেউ কথা বলবে না। তিনি আরও বলেন, সহীহে প্রমাণিত আছে যে সেদিন রাসূলগণ ছাড়া কেউ কথা বলবেন না। কথাটা আছে সহীহ বুখারীর ৮০৬ নম্বর হাদীসে, আবু হুরায়রা (রাঃ) থেকে, জাহান্নামের উপর স্থাপিত পুল নিয়ে দীর্ঘ এক হাদীসের ভেতরে: 'রাসূলদের মধ্যে আমিই প্রথম আমার উম্মতকে নিয়ে তা পার হব। সেদিন রাসূলগণ ছাড়া কেউ কথা বলবে না, আর সেদিন রাসূলদের কথা হবে: আল্লাহুম্মা সাল্লিম সাল্লিম, হে আল্লাহ, নিরাপদ রাখুন, নিরাপদ রাখুন।' (আমাদের অনুবাদ) হাদীসটি পুল পার হওয়ার কথা বলে, এ আয়াতের নাম নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Word That Is Right",
          "bn": "যে কথা যথার্থ"
        },
        "p": [
          {
            "en": "Wa-qala sawaban: and he says what is right. Al-Qurtubi gives the root: sawab is soundness in speech and action, from asaba, yusibu, just as jawab, an answer, comes from ajaba. The early readings then name the right word itself. At-Tabari's chain through 'Ali ibn Abi Talha has Ibn 'Abbas (RA) say: except one whom the Lord permits through the testimony that there is no god but Allah, and that is the utmost of what is right. Abu Salih and 'Ikrima say the same: la ilaha illa Allah. Mujahid says: the truth, spoken in this world and acted on.",
            "bn": "ওয়া কালা সাওয়াবা: আর সে যথার্থ কথা বলবে। কুরতুবী শব্দের মূল বলে দেন: সাওয়াব মানে কথায় ও কাজে সঠিকতা, এসেছে আসাবা-ইউসীবু থেকে, যেমন জাওয়াব (উত্তর) এসেছে আজাবা থেকে। এরপর প্রথম যুগের ব্যাখ্যাগুলো যথার্থ কথাটির নাম বলে দেয়। তাবারী আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ)-এর কথা আনেন: রব যাকে লা ইলাহা ইল্লাল্লাহর সাক্ষ্যের কারণে অনুমতি দেবেন, সেই একজন ছাড়া। আর এটাই যথার্থ কথার চূড়া। আবু সালিহ ও ইকরিমাও একই কথা বলেন: লা ইলাহা ইল্লাল্লাহ। মুজাহিদ বলেন: দুনিয়ায় বলা সত্য কথা, যার উপর সে আমলও করেছে।"
          },
          {
            "en": "The readings divide over when the right word is said. For Ibn 'Abbas in that chain, for Mujahid and for al-Baghawi, it was said in the world. Al-Hasan places it on the Day itself: the Spirit will say then that no one enters the Garden except by mercy, nor the Fire except by deeds. At-Tabari declines to choose. Allah has not told us, in His Book or through His Messenger ﷺ, that He meant one kind of right speech, and the wording bears all of it. Ibn Kathir writes that sawab is the truth, and part of the truth is la ilaha illa Allah.",
            "bn": "যথার্থ কথাটা কখন বলা হয়, তা নিয়ে ব্যাখ্যাগুলো ভাগ হয়ে যায়। ওই সূত্রে ইবন আব্বাসের কাছে, মুজাহিদ ও বাগাভীর কাছে, কথাটা বলা হয়েছে দুনিয়ায়। হাসান বসরী একে রাখেন কিয়ামতের দিনেই: রূহ সেদিন বলবে, রহমত ছাড়া কেউ জান্নাতে ঢুকবে না, আর আমল ছাড়া কেউ জাহান্নামে যাবে না। তাবারী কোনোটিকে বেছে নেন না। আল্লাহ তাঁর কিতাবে বা তাঁর রাসূল ﷺ-এর মুখে জানাননি যে তিনি যথার্থ কথার কোনো একটি ধরনকেই বুঝিয়েছেন, আর শব্দের বাহ্যিক অর্থ সবগুলোকেই ধারণ করে। ইবন কাসীর লেখেন, সাওয়াব মানে সত্য, আর লা ইলাহা ইল্লাল্লাহ সেই সত্যেরই অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "While Speaking Needs No Leave",
          "bn": "কথা বলতে যখন অনুমতি লাগে না"
        },
        "p": [
          {
            "en": "The verse sits between two that frame it. Before it, 78:37 says that none will have any address from Him. After it, 78:39 calls this the True Day, on which whoever wills may take a way back to his Lord. The article on 78:40, the surah's last verse, opens by recalling this scene of rows before it takes up the warning. And 78:35 has already promised a Garden where no idle talk or lying is heard.",
            "bn": "আয়াতটির দুই পাশে দুটি আয়াত তাকে ঘিরে রেখেছে। আগে ৭৮:৩৭ বলে, তাঁকে সম্বোধন করার ক্ষমতা কারও থাকবে না। পরে ৭৮:৩৯ একে বলে সত্য দিন, যার ইচ্ছা সে যেন তার রবের দিকে ফেরার পথ ধরে। সূরার শেষ আয়াত ৭৮:৪০ নিয়ে লেখা প্রবন্ধটি সতর্কবাণীতে যাওয়ার আগে এই সারিবদ্ধ দৃশ্যের কথা মনে করিয়ে শুরু হয়। আর ৭৮:৩৫ আগেই এমন জান্নাতের কথা দিয়েছে, যেখানে কোনো অসার কথা বা মিথ্যা শোনা যাবে না।"
          },
          {
            "en": "Read together, the passage turns speech from something taken into something granted. On that Day the greatest of creation stand silent, and the word that is allowed is the right word. Whichever reading of sawab a reader follows, the right word of that Day was learned before it came: the testimony said with attention, and the truth spoken and then acted on. That is work for the tongue today, while speaking still needs no leave.",
            "bn": "আয়াতগুলো একসঙ্গে পড়লে বোঝা যায়, কথা বলা সেদিন আর নিজের ইচ্ছার ব্যাপার থাকবে না, হয়ে যাবে দান। সেদিন সৃষ্টির সবচেয়ে বড়রাও চুপ করে দাঁড়িয়ে থাকবে, আর যে কথার অনুমতি মিলবে তা হবে যথার্থ কথা। সাওয়াবের যে ব্যাখ্যাই ধরা হোক, সেদিনের যথার্থ কথা শেখা হয়েছে তার আগেই: মন দিয়ে পড়া কালেমার সাক্ষ্য, আর সত্য কথা বলে তার উপর আমল করা। এ কাজ জিহ্বার, আজকেরই কাজ, যখন কথা বলতে এখনো কারও অনুমতি লাগে না।"
          }
        ]
      }
    ]
  },
  "78:40": {
    "sections": [
      {
        "h": {
          "en": "The Surah Turns to Address",
          "bn": "বর্ণনা থেকে সরাসরি সম্বোধন"
        },
        "p": [
          {
            "en": "Inna andharnakum 'adhaban qariba: indeed, We have warned you of a near punishment. These fifteen Arabic words are the last verse of an-Naba', the surah that opened by asking what people were questioning each other about. It has described the Day of Sorting, the long stay of the transgressors, the gardens of the God-fearing, and the Spirit and the angels standing in rows before the Most Merciful. Now it stops describing and speaks to the listener. Its last verse is a warning addressed to you.",
            "bn": "ইন্না আনযারনাকুম আযাবান কারীবা: নিশ্চয়ই আমি তোমাদেরকে এক নিকটবর্তী শাস্তি সম্পর্কে সতর্ক করেছি। আরবিতে পনেরোটি শব্দ, আর এটিই সূরা নাবার শেষ আয়াত। সূরাটি শুরু হয়েছিল এই প্রশ্ন দিয়ে যে মানুষ একে অপরকে কী নিয়ে জিজ্ঞেস করছে। এরপর এসেছে ফয়সালার দিন, সীমালঙ্ঘনকারীদের দীর্ঘ অবস্থান, মুত্তাকীদের বাগান, আর পরম দয়াময়ের সামনে সারিবদ্ধ রূহ ও ফেরেশতাদের ছবি। এবার সূরা বর্ণনা থামিয়ে শ্রোতার দিকে ফেরে। শেষ আয়াতটি তাই সরাসরি আপনার উদ্দেশে বলা এক সতর্কবাণী।"
          },
          {
            "en": "Who is being warned? At-Tabari glosses the clause as: We have cautioned you, O people, against a punishment that has come close to you. Al-Qurtubi names the first hearers: the verse addresses the disbelievers of Quraysh and the idolaters among the Arabs, because they had said, we will not be raised. The first audience was a people who denied the rising, and at-Tabari's gloss leaves the address open to everyone who hears it after them. The warning is general, and so is the Day it points to.",
            "bn": "সতর্ক করা হচ্ছে কাকে? তাবারী বাক্যটির ব্যাখ্যা দেন এভাবে: হে মানুষ, যে শাস্তি তোমাদের একেবারে কাছে এসে গেছে, আমি তোমাদেরকে তা থেকে সাবধান করেছি। কুরতুবী প্রথম শ্রোতাদের নাম বলেন। তাঁর মতে আয়াতটি কুরাইশের কাফির আর আরবের মুশরিকদের সম্বোধন করছে, কারণ তারা বলেছিল, আমাদের আর ওঠানো হবে না। প্রথম শ্রোতারা ছিল পুনরুত্থান অস্বীকারকারী এক জনগোষ্ঠী। তাবারীর ব্যাখ্যা অবশ্য সম্বোধনটা খোলা রাখে তাদের পরে যারাই শুনবে তাদের সবার জন্য। সতর্কবাণী সবার, আর যে দিনের দিকে তা ইঙ্গিত করে, সেটিও সবার।"
          }
        ]
      },
      {
        "h": {
          "en": "Near Because It Is Coming",
          "bn": "আসবেই, তাই কাছে"
        },
        "p": [
          {
            "en": "Why call a punishment near when its Day had not come, and still has not? Ibn Kathir answers that the Day of Resurrection is meant, and that it has become near because its coming is certain: everything that is coming will come. As-Sa'di and al-Baghawi give the same reason in nearly the same words, that whatever is coming is near. Al-Qurtubi relays this meaning from al-Kalbi and others, and supports it with 79:46, where those who see the Hour feel they had stayed no more than an evening or its morning.",
            "bn": "যে দিন তখনো আসেনি, আজও আসেনি, তার শাস্তিকে নিকটবর্তী বলা হলো কেন? ইবন কাসীরের জবাব: এখানে কিয়ামতের দিনের কথা বলা হয়েছে। তা ঘটবেই, তাই তা কাছে এসে গেছে, কেননা যা আসার তা আসবেই। সা'দী আর বাগাভীও প্রায় একই ভাষায় একই কারণ দেন: যা আসছে, তা-ই নিকটে। কুরতুবী অর্থটি কালবী ও অন্যদের সূত্রে আনেন এবং ৭৯:৪৬ আয়াত দিয়ে সমর্থন করেন। সেখানে যারা কিয়ামত দেখবে, তাদের মনে হবে তারা দুনিয়ায় এক সন্ধ্যা বা এক সকালের বেশি থাকেনি।"
          },
          {
            "en": "Not everyone read the punishment as the Hereafter's. Al-Qurtubi reports that Qatada took it as punishment in this world, since that is the nearer of the two punishments, and that Muqatil identified it as the killing of Quraysh at Badr. Al-Qurtubi then states his own preference, calling it the more apparent reading: the punishment of the Hereafter, which he explains as death and the Resurrection together. The other two views stay on record beside it, a difference among the early commentators.",
            "bn": "সবাই অবশ্য শাস্তিটিকে আখিরাতের শাস্তি হিসেবে পড়েননি। কুরতুবী জানান, কাতাদা একে দুনিয়ার শাস্তি ধরেছেন, কারণ দুই শাস্তির মধ্যে সেটিই বেশি কাছে। আর মুকাতিল বলেছেন, এ হলো বদরে কুরাইশদের নিহত হওয়া। এরপর কুরতুবী নিজের পছন্দের কথা বলেন এবং সেটিকে বেশি স্পষ্ট মত বলে উল্লেখ করেন: এ আখিরাতের শাস্তি, যার ব্যাখ্যা তিনি দেন মৃত্যু ও কিয়ামত দুটো মিলিয়ে। বাকি দুই মতও তার পাশে লিপিবদ্ধ রয়ে গেছে, পূর্বসূরি মুফাসসিরদের মধ্যে এক মতভেদ হিসেবে।"
          },
          {
            "en": "His reason is a sentence worth pausing on: whoever has died, his resurrection has already begun. If he is among the people of the Garden, he sees his seat in it; if among the people of the Fire, he sees disgrace and humiliation. Ma'arif al-Qur'an, citing Mazhari, allows a similar possibility: the day may be the day of death, and the seeing may take place in the grave, in barzakh. On this reading, near is no further away than one's own death.",
            "bn": "তাঁর যুক্তির একটি বাক্যে একটু থামা দরকার: যে মারা গেছে, তার কিয়ামত শুরু হয়ে গেছে। সে জান্নাতবাসী হলে জান্নাতে নিজের ঠিকানা দেখতে পায়। জাহান্নামবাসী হলে দেখে লাঞ্ছনা আর অপমান। মাআরিফুল কুরআনও মাযহারীর বরাতে কাছাকাছি একটি সম্ভাবনা রাখে: দিন বলতে মৃত্যুর দিনও হতে পারে, আর দেখাটা ঘটতে পারে কবরে, বারযাখে। এ ব্যাখ্যায় নিকটবর্তী মানে নিজের মৃত্যুর চেয়ে বেশি দূরে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Person Is Looking",
          "bn": "কে তাকিয়ে দেখবে"
        },
        "p": [
          {
            "en": "Yawma yanzuru al-mar'u ma qaddamat yadah: the Day a person looks at what his hands have sent ahead. Al-mar' simply means a man, a person. At-Tabari reads it narrowly. In his gloss the one looking is the believer, who sees the good he earned in this world or the evil he committed before, and so hopes for Allah's reward for his good deeds and fears His punishment for his bad ones. He says the people of interpretation said the same, and gives three chains to al-Hasan, each saying that al-mar' is the believer.",
            "bn": "ইয়াওমা ইয়ানযুরুল মারউ মা কাদ্দামাত ইয়াদাহ: যেদিন মানুষ দেখবে তার দুই হাত আগে কী পাঠিয়েছে। আল-মার শব্দের সাধারণ অর্থ পুরুষ বা মানুষ। তাবারী শব্দটিকে সংকীর্ণ অর্থে পড়েন। তাঁর ব্যাখ্যায় যে দেখছে সে মুমিন। দুনিয়ায় সে যে নেকি কামিয়েছে বা আগে যে মন্দ করে ফেলেছে, তা সে দেখবে। তাই নেক আমলের জন্য সে আল্লাহর সওয়াবের আশা করবে, আর মন্দ আমলের জন্য তাঁর শাস্তির ভয় করবে। তাবারী বলেন, তাফসীরের আলেমরাও এমনই বলেছেন। তিনি হাসান পর্যন্ত তিনটি সনদ আনেন, প্রতিটিতে একই কথা: আল-মার মানে মুমিন।"
          },
          {
            "en": "One of those reports adds a line on how a believer regards his deeds: he guards against the small sin and fears the great one. Al-Qurtubi gives al-Hasan's view with its reasoning. The believer finds deeds of his own to look at; the disbeliever finds none, and so wishes he were dust. Since the verse goes on to say, and the disbeliever will say, it is clear, al-Qurtubi argues, that al-mar' here means the believer.",
            "bn": "হাসানের একটি বর্ণনায় মুমিন নিজের আমলকে কীভাবে দেখে, তা নিয়ে একটি বাক্য আছে: সে ছোট গুনাহ থেকে সাবধান থাকে, আর বড় গুনাহকে ভয় করে। কুরতুবী হাসানের মতটি তাঁর যুক্তিসহ আনেন। মুমিন দেখার মতো নিজের কিছু আমল খুঁজে পায়। কাফির কিছুই পায় না, তাই সে মাটি হতে চায়। আয়াত যেহেতু এরপর বলে, আর কাফির বলবে, কুরতুবীর যুক্তি হলো, এ থেকেই বোঝা যায় এখানে আল-মার মানে মুমিন।"
          },
          {
            "en": "Others read al-mar' as everyone. Al-Qurtubi records, as a further view, that it is general: every person sees on that Day the recompense of what he earned. Al-Baghawi says every person sees what he sent ahead recorded in his scroll, and the Muyassar says each sees the good he did or the sin he earned. Ibn Kathir speaks of all his deeds being laid before him. Both readings stay on the page: the believer set against the disbeliever, or every person looking, with the disbeliever's cry following.",
            "bn": "অন্যরা আল-মারকে সবার জন্য পড়েছেন। কুরতুবী আরেকটি মত হিসেবে লিখেছেন যে শব্দটি ব্যাপক: সেদিন প্রত্যেক মানুষ নিজের কামাইয়ের প্রতিফল দেখবে। বাগাভী বলেন, প্রত্যেকে দেখবে আগে যা পাঠিয়েছে তা তার আমলনামায় লেখা আছে। মুয়াসসার বলে, প্রত্যেকে দেখবে সে কী নেক কাজ করেছে আর কী গুনাহ কামিয়েছে। ইবন কাসীর বলেন, তার সব আমল তার সামনে হাজির করা হবে। দুটো পাঠই রয়ে গেছে। হয় মুমিনকে কাফিরের বিপরীতে রাখা হয়েছে, নয়তো প্রত্যেকে দেখছে, আর তারপর আসে কাফিরের আর্তনাদ।"
          }
        ]
      },
      {
        "h": {
          "en": "Everything the Hands Forwarded",
          "bn": "দুই হাত যা আগে পাঠাল"
        },
        "p": [
          {
            "en": "Ibn Kathir says all of a person's deeds are presented to him, the good and the bad, the old and the new, and he pairs the verse with two others: 18:49, where they find everything they did present before them, and 75:13, where man is told on that Day what he sent forward and what he left behind. Al-Qurtubi adds a point of grammar: the verb may take its object directly, so that he sees what he sent ahead, or a preposition may have been dropped, so that he looks towards it.",
            "bn": "ইবন কাসীর বলেন, মানুষের সব আমল তার সামনে পেশ করা হবে, ভালো-মন্দ, পুরোনো-নতুন সবই। তিনি আয়াতটির পাশে আরও দুটি আয়াত রাখেন। ১৮:৪৯ আয়াতে তারা নিজেদের সব কৃতকর্ম সামনে হাজির পায়। আর ৭৫:১৩ আয়াতে সেদিন মানুষকে জানানো হয় সে কী আগে পাঠিয়েছে আর কী পেছনে রেখে গেছে। কুরতুবী একটি ব্যাকরণের কথা যোগ করেন: ক্রিয়াটি সরাসরি কর্ম নিতে পারে, অর্থাৎ সে আগে পাঠানো জিনিস দেখবে। আবার একটি অব্যয় উহ্যও থাকতে পারে, অর্থাৎ সে তার দিকে তাকাবে।"
          },
          {
            "en": "Al-Bukhari records, as number 7512, from 'Adi ibn Hatim that the Messenger of Allah ﷺ said: \"There will be none among you but his Lord will talk to him, and there will be no interpreter between him and Allah. He will look to his right and see nothing but his deeds which he has sent forward, and will look to his left and see nothing but his deeds which he has sent forward, and will look in front of him and see nothing but the (Hell) Fire facing him. So save yourself from the (Hell) Fire even with half a date (given in charity).\"",
            "bn": "বুখারী ৭৫১২ নম্বরে আদী ইবন হাতিম (রাঃ) থেকে বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: \"তোমাদের প্রত্যেকের সঙ্গে তার রব কথা বলবেন, তার আর তাঁর মাঝে কোনো দোভাষী থাকবে না। সে ডানে তাকাবে, আগে পাঠানো নিজের আমল ছাড়া কিছুই দেখবে না। বামে তাকাবে, আগে পাঠানো আমল ছাড়া কিছুই দেখবে না। সামনে তাকাবে, মুখের সামনে আগুন ছাড়া কিছুই দেখবে না। অতএব আগুন থেকে বাঁচো, অর্ধেক খেজুর দান করে হলেও।\""
          },
          {
            "en": "None of the tafsirs read for this verse ties that hadith to it, and in the same entry al-Bukhari adds, through another chain, \"even with a good word\". Still, it shows the same scene: the deeds are all that is in view, and the remedy is named in advance, at the price of half a date. Ma'arif al-Qur'an describes two ways the seeing may happen: the record is placed in a person's hands, or the deeds appear on the plain of gathering in a visible form, which it says certain narrations confirm.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর পড়া হয়েছে, তার কোনোটিই হাদীসটিকে আয়াতের সঙ্গে যুক্ত করেনি। একই বর্ণনায় বুখারী আরেকটি সনদে এ কথাটুকুও যোগ করেন: \"একটি ভালো কথা দিয়ে হলেও।\" তবু দৃশ্যটা একই। চোখের সামনে শুধু নিজের আমল, আর প্রতিকারের পথ বলে দেওয়া হয়েছে আগেই, মাত্র অর্ধেক খেজুরের দামে। মাআরিফুল কুরআন দেখার দুটি সম্ভাব্য ধরন বলে। হয় আমলনামা মানুষের হাতে দেওয়া হবে, নয়তো হাশরের ময়দানে আমলগুলো দৃশ্যমান আকারে হাজির হবে। কিতাবটি বলে, কিছু বর্ণনা এ কথার সমর্থন করে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Wish to Be Nothing",
          "bn": "কিছুই না হওয়ার বাসনা"
        },
        "p": [
          {
            "en": "Wa yaqulu al-kafiru ya laytani kuntu turaba: and the disbeliever will say, would that I were dust. Ibn Kathir explains the wish as wanting to have been dust in the life of this world, never created and never brought into existence. He places it at the moment the disbeliever sees Allah's punishment and looks at his corrupt deeds, written against him by the noble, righteous scribes among the angels. The Muyassar ties the cry to the terror of the reckoning: would that I were dust, and had never been raised.",
            "bn": "ওয়া ইয়াকূলুল কাফিরু ইয়া লাইতানী কুনতু তুরাবা: আর কাফির বলবে, হায়, আমি যদি মাটি হতাম! ইবন কাসীরের ব্যাখ্যায় এ আকাঙ্ক্ষা হলো দুনিয়ার জীবনেই মাটি হয়ে থাকা, যেন তাকে সৃষ্টিই করা হয়নি, অস্তিত্বেই আনা হয়নি। তাঁর মতে এ কথা সে বলবে তখন, যখন আল্লাহর শাস্তি নিজের চোখে দেখবে, আর দেখবে তার বিরুদ্ধে সম্মানিত, পুণ্যবান লেখক ফেরেশতাদের হাতে লেখা নিজের মন্দ আমলগুলো। মুয়াসসার আর্তনাদটিকে হিসাবের বিভীষিকার সঙ্গে যুক্ত করে: হায়, আমি যদি মাটি হতাম, আর আমাকে আবার ওঠানো না হতো!"
          },
          {
            "en": "Al-Qurtubi records the same sense from a group who read it as, would that I had not been raised, and sets it beside 69:25, where one man says, would that I had not been given my record. At-Tabari reads the cry as a wish born of the punishment Allah prepared for those who disbelieve in Him: would that I were dust, like the beasts that were made dust. So dust means two things in the commentaries: never having been, or becoming what the animals became.",
            "bn": "কুরতুবী একদল আলেমের সূত্রে একই অর্থ লিখেছেন। তাঁদের পাঠে কথাটির মানে, হায়, আমাকে যদি ওঠানো না হতো! তিনি এর পাশে রাখেন ৬৯:২৫ আয়াত, যেখানে একজন বলে, হায়, আমাকে যদি আমার আমলনামা দেওয়াই না হতো! তাবারী আর্তনাদটিকে পড়েন সেই শাস্তি থেকে জন্ম নেওয়া এক আকাঙ্ক্ষা হিসেবে, যা আল্লাহ তাঁকে অস্বীকারকারীদের জন্য প্রস্তুত রেখেছেন: হায়, আমি যদি সেই পশুগুলোর মতো মাটি হতাম, যাদের মাটি বানিয়ে দেওয়া হলো! তাই তাফসীরগুলোতে মাটি হওয়ার দুটি অর্থ: কখনো না থাকা, অথবা পশুরা যা হয়ে গেল তা-ই হয়ে যাওয়া।"
          },
          {
            "en": "At-Tabari also relays a sharp observation from Qatada. The one who says this, Qatada explains, is the ruined one, negligent and helpless. What would stop him saying it, when the shameful parts of his deeds have come out against him, and he has met the Most Merciful while He is angry with him? So he wishes for death that Day, though nothing in this world had been more hateful to him than death. As-Sa'di makes the same point briefly: the disbelievers wish for death out of the severity of their regret and remorse.",
            "bn": "তাবারী কাতাদার একটি তীক্ষ্ণ মন্তব্যও এনেছেন। কাতাদা বলেন, যে এ কথা বলবে, সে ধ্বংসপ্রাপ্ত, অবহেলাকারী, অক্ষম মানুষ। এমন কথা বলা থেকে কী তাকে থামাবে? তার আমলের লজ্জাজনক দিকগুলো তো তার বিরুদ্ধে বেরিয়ে এসেছে। পরম দয়াময়ের সামনে সে এমন অবস্থায় হাজির, যখন তিনি তার উপর রাগান্বিত। তাই সেদিন সে মৃত্যু কামনা করবে, অথচ দুনিয়ায় মৃত্যুর চেয়ে অপছন্দের কিছুই তার কাছে ছিল না। সা'দীও সংক্ষেপে একই কথা বলেন: প্রচণ্ড আফসোস আর অনুশোচনায় কাফিররা মৃত্যু কামনা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Hornless Sheep's Due",
          "bn": "শিংহীন ছাগলের পাওনা"
        },
        "p": [
          {
            "en": "The most relayed account involves the animals. At-Tabari gives it from 'Abdullah ibn 'Amr, as his own statement: on the Day of Resurrection the beasts of burden, cattle and wild animals are gathered and retribution is settled between them, so that the hornless sheep is given its due from the horned one that butted it. When that is done they are told, be dust, and then the disbeliever says, would that I were dust. At-Tabari has a similar report from Abu Hurayrah, again as his own words, and al-Baghawi says Mujahid said the like.",
            "bn": "সবচেয়ে বেশি বর্ণিত ব্যাখ্যাটি পশুদের নিয়ে। তাবারী এটি আবদুল্লাহ ইবন আমর (রাঃ)-এর নিজের বক্তব্য হিসেবে আনেন। কিয়ামতের দিন ভারবাহী পশু, গবাদি পশু আর বন্য প্রাণীদের একত্র করা হবে। তারপর তাদের মধ্যে বদলা মিটিয়ে দেওয়া হবে। শিংওয়ালা যে ছাগল শিংহীন ছাগলকে গুঁতো দিয়েছিল, তার কাছ থেকেও শিংহীনটির পাওনা আদায় করা হবে। এ কাজ শেষ হলে তাদের বলা হবে, মাটি হয়ে যাও। তখনই কাফির বলবে, হায়, আমি যদি মাটি হতাম! তাবারী আবু হুরায়রা (রাঃ) থেকেও তাঁর নিজের কথা হিসেবে এমন একটি বর্ণনা আনেন। বাগাভী বলেন, মুজাহিদও এমনই বলেছেন।"
          },
          {
            "en": "At-Tabari also relays a version raised to the Prophet ﷺ, through a chain that includes an unnamed man of the Ansar, and Ibn Kathir says the meaning appears in the well-known Hadith of the Trumpet. Neither was confirmed in a hadith collection for this article, and these sources give no grading for either, so their wording is not quoted here and nothing is built on them. The companions' reports above are their own words.",
            "bn": "তাবারী এর একটি রূপ নবী ﷺ পর্যন্ত পৌঁছানো সনদেও এনেছেন, যার সনদে আনসারের এক নামহীন ব্যক্তি আছেন। ইবন কাসীর বলেন, এ অর্থ প্রসিদ্ধ 'সূরের হাদীসে' এসেছে। এ লেখার জন্য দুটির কোনোটিই কোনো হাদীস সংকলনে যাচাই করা যায়নি, আর এ সূত্রগুলোতে কোনোটির মান নির্ণয়ও নেই। তাই এখানে এগুলোর ভাষা উদ্ধৃত করা হয়নি, এগুলোর উপর কিছু দাঁড় করানোও হয়নি। উপরের সাহাবিদের বর্ণনাগুলো তাঁদের নিজেদের কথা।"
          },
          {
            "en": "What is confirmed is narrower. Muslim records in his Sahih, number 2582, from Abu Hurayrah, that the Messenger of Allah ﷺ promised every right back to its owner on the Day of Resurrection, down to the claim of a hornless sheep against a horned one. The reflection on 20:111 quotes it in full. It says nothing about dust, and no source read here ties it to this verse. What it does show is how complete the settling of rights will be, down to two sheep in a field.",
            "bn": "যা নিশ্চিতভাবে যাচাই করা গেছে, তার পরিসর ছোট। মুসলিম তাঁর সহীহ গ্রন্থে ২৫৮২ নম্বরে আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেন, রাসূলুল্লাহ ﷺ জানিয়েছেন, কিয়ামতের দিন প্রতিটি হক তার মালিকের কাছে ফিরবে, এমনকি শিংওয়ালা ছাগলের কাছে শিংহীন ছাগলের পাওনাও। পুরো বর্ণনাটি আছে ২০:১১১ আয়াতের প্রবন্ধে। এতে মাটি হওয়ার কোনো কথা নেই, আর এখানে পড়া একটি সূত্রও হাদীসটিকে এ আয়াতের সঙ্গে যুক্ত করেনি। তবে হক আদায় কতটা পূর্ণ হবে, হাদীসটি তা দেখিয়ে দেয়: মাঠের দুটি ছাগলের হিসাব পর্যন্ত বাকি থাকবে না।"
          },
          {
            "en": "Who else becomes dust is disputed. At-Tabari and al-Baghawi relay from Abu az-Zinad that once judgement is passed and the people of the Fire are sent to it, the other nations and the believers among the jinn are told to return to dust, and the disbeliever, seeing them, cries out. Al-Baghawi adds that Layth ibn Abi Sulaym held the same about believing jinn. Al-Qurtubi disagrees, citing 'Umar ibn 'Abd al-'Aziz, az-Zuhri, al-Kalbi and Mujahid that believing jinn stay around the Garden, at its outskirts, and calls this more correct, since jinn are rewarded and punished like the children of Adam.",
            "bn": "আর কারা মাটি হবে, তা নিয়ে মতভেদ আছে। তাবারী ও বাগাভী আবুয যিনাদ থেকে বর্ণনা করেন: মানুষের বিচার শেষ হলে আর জাহান্নামীদের জাহান্নামে পাঠানো হলে বাকি সব জাতি আর মুমিন জিনদের বলা হবে, মাটিতে ফিরে যাও। তাদের দেখে কাফির তখন চিৎকার করে উঠবে। বাগাভী যোগ করেন, লাইস ইবন আবী সুলাইমও মুমিন জিনদের ব্যাপারে একই কথা বলেছেন। কুরতুবী এর সঙ্গে একমত নন। তিনি উমর ইবন আবদুল আযীয, যুহরী, কালবী ও মুজাহিদের মত আনেন যে মুমিন জিনরা জান্নাতের চারপাশে, তার আশপাশের প্রান্তরে থাকবে। তাঁর মতে এটিই বেশি সঠিক, কারণ জিনরাও আদম সন্তানদের মতো সওয়াব ও শাস্তি পায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Looking While the Way Is Open",
          "bn": "পথ খোলা থাকতেই তাকানো"
        },
        "p": [
          {
            "en": "A word of care belongs here. The verse describes a cry on the Day of Judgement and the one who utters it; it licenses nothing against any living person or community, and gives no one the right to decide today which neighbour will say these words. Whoever the first hearers were, the warning is addressed to the reader, and the only hands it asks him to inspect are his own.",
            "bn": "এখানে একটি সতর্কতার কথা বলা দরকার। আয়াতটি বিচারের দিনের এক আর্তনাদ আর তার উচ্চারণকারীর বর্ণনা দেয়। জীবিত কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজ কে সেদিন এ কথা বলবে, প্রতিবেশীদের মধ্যে তা ঠিক করে দেওয়ার অধিকারও কাউকে দেয় না। প্রথম শ্রোতা যে-ই হোক, সতর্কবাণী পাঠকের উদ্দেশে। আর যে হাত খুঁটিয়ে দেখতে আয়াতটি বলে, তা পাঠকের নিজের হাত।"
          },
          {
            "en": "As-Sa'di turns the verse towards the present. This, he says, is what should concern a person, so let him look at it now, in this world, and he cites 59:18: let every soul look to what it has sent ahead for tomorrow. If he finds good, let him praise Allah; if he finds otherwise, let him blame no one but himself. The verse just before, 78:39, has said that whoever wills may take a way of return to his Lord. The warning arrives while that way is open, and the believer's looking, in at-Tabari's words, is hope in Allah's reward and fear of His punishment together.",
            "bn": "সা'দী আয়াতটিকে বর্তমানের দিকে ফিরিয়ে দেন। তিনি বলেন, মানুষের চিন্তার বিষয় তো এটাই, তাই সে যেন এখনই, এই দুনিয়াতেই তা দেখে নেয়। এর সমর্থনে তিনি ৫৯:১৮ আয়াত আনেন: প্রত্যেকে যেন ভেবে দেখে আগামী দিনের জন্য সে কী আগে পাঠিয়েছে। ভালো কিছু পেলে সে আল্লাহর প্রশংসা করুক। অন্য কিছু পেলে নিজেকে ছাড়া আর কাউকে দোষ না দিক। ঠিক আগের আয়াত ৭৮:৩৯ বলে দিয়েছে, যার ইচ্ছে সে তার রবের দিকে ফেরার পথ ধরুক। সতর্কবাণী আসছে এমন সময়ে, যখন সে পথ খোলা। তাবারীর ভাষায় মুমিনের এই দেখা একসঙ্গে আল্লাহর সওয়াবের আশা আর তাঁর শাস্তির ভয়।"
          }
        ]
      }
    ]
  }
});
