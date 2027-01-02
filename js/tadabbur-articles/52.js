/**
 * Tadabbur long-form articles — surah 52.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "52:1": {
    "sections": [
      {
        "h": {
          "en": "A Surah Opened by a Mountain",
          "bn": "এক পাহাড় দিয়ে সূরার শুরু"
        },
        "p": [
          {
            "en": "Wa t-Tur: and by the Mount. The verse is a single Arabic word, and it gives Surah at-Tur its name. Al-Qurtubi records that the whole surah is Makki in the view of everyone, forty-nine verses long, and al-Baghawi and Ibn Kathir also label it Makki. Every commentary read for this verse takes the opening as an oath: al-Muyassar begins, Allah swore by at-Tur, and al-Baghawi ends his short note, Allah swore by it. The Mount is the first of six things sworn by in 52:1 to 52:6, and the sworn statement they lead to comes only in 52:7.",
            "bn": "ওয়াত তূর: শপথ তূর পাহাড়ের। আয়াতটি আরবিতে একটিমাত্র শব্দ, আর এ থেকেই সূরা তূরের নাম। কুরতুবী লিখেছেন, সবার মতেই পুরো সূরাটি মাক্কী, আয়াত উনপঞ্চাশটি। বাগাভী আর ইবন কাসীরও একে মাক্কী বলেছেন। এ আয়াতের জন্য পড়া প্রতিটি তাফসীর শুরুর শব্দটিকে শপথ হিসেবে পড়ে। মুয়াসসারের প্রথম কথাই হলো, আল্লাহ তূরের শপথ করেছেন। বাগাভী তাঁর ছোট্ট টীকা শেষ করেন এই বলে যে, আল্লাহ এর শপথ করেছেন। ৫২:১ থেকে ৫২:৬ পর্যন্ত ছয়টি জিনিসের শপথ, পাহাড় তার প্রথমটি। যে কথার জন্য এত শপথ, সেটা আসে কেবল ৫২:৭ আয়াতে।"
          },
          {
            "en": "Al-Muyassar explains all six oaths in one sentence: the Mount, then a written Book, which it takes as the Qur'an in open pages, then the frequented House in the heaven, the raised roof, which is the nearest sky, and the sea filled with water. The Book inscribed on parchment unrolled, in 52:2 and 52:3, Ibn Kathir explains either as the Preserved Tablet or as the revealed books that people recite. Those two verses, and the House and the sea already studied at 52:4 and 52:6, are left to their own pages. This article stays with the mountain.",
            "bn": "মুয়াসসার ছয়টি শপথই একটি বাক্যে বুঝিয়ে দেয়। প্রথমে পাহাড়। তারপর লিখিত কিতাব, তার মতে খোলা পাতায় কুরআন। তারপর আসমানের আবাদ ঘর, উঁচু ছাদ মানে নিকটতম আকাশ, আর পানিতে ভরা সমুদ্র। ৫২:২ ও ৫২:৩ আয়াতে খোলা চামড়ার পাতায় লেখা যে কিতাবের কথা, ইবন কাসীর তার দুটি ব্যাখ্যা দেন: হয় লাওহে মাহফূয, নয়তো মানুষ যেসব নাযিলকৃত কিতাব পড়ে। ওই দুই আয়াত তাদের নিজ জায়গায় আলোচিত হবে। ঘর আর সমুদ্র নিয়ে আলোচনা আগেই হয়েছে ৫২:৪ ও ৫২:৬ আয়াতে। এ লেখা থাকবে শুধু পাহাড়টির সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nearly Every Answer Names Musa",
          "bn": "প্রায় সব উত্তরে মূসা (আঃ)"
        },
        "p": [
          {
            "en": "What is at-Tur? Most of the commentaries give the same first answer. Al-Muyassar: the mountain on which Allah, glorified and exalted, spoke to Musa (AS). Al-Qurtubi: the name of the mountain on which Allah spoke to Musa. Al-Baghawi adds a location: the mountain on which Allah spoke to Musa, in the Holy Land. At-Tabari's gloss is plainer, the mountain that is called at-Tur, and he says he has already explained the word, with its evidence and the disagreement over it, earlier in his work, so he does not repeat it here.",
            "bn": "তূর কী? বেশিরভাগ তাফসীর প্রথমে একই উত্তর দেয়। মুয়াসসার বলে, এ সেই পাহাড়, যার উপর মহান আল্লাহ মূসা (আঃ)-এর সঙ্গে কথা বলেছিলেন। কুরতুবী বলেন, যে পাহাড়ের উপর আল্লাহ মূসা (আঃ)-এর সঙ্গে কথা বলেছিলেন, তূর তারই নাম। বাগাভী জায়গাটাও বলে দেন: পবিত্র ভূমিতে সেই পাহাড়, যার উপর আল্লাহ মূসা (আঃ)-এর সঙ্গে কথা বলেছিলেন। তাবারীর ব্যাখ্যা আরও সাদামাটা: তূর নামে যে পাহাড়টিকে ডাকা হয়। তিনি জানান, শব্দটির অর্থ, তার সাক্ষ্য আর এ নিয়ে মতভেদ তিনি আগেই তাঁর গ্রন্থে বলে এসেছেন, তাই এখানে আর দোহরাচ্ছেন না।"
          },
          {
            "en": "As-Sa'di says the most about what happened there. The Mount, he writes, is the mountain on which Allah spoke to His prophet Musa ibn 'Imran (AS) and revealed to him the rulings He revealed. In that, he continues, lay a favour to Musa and to his community, one of Allah's great signs and among His blessings, which servants can neither count nor put a price on. Ibn Kathir's example brings in a second prophet: a mountain such as the one on which Allah spoke to Musa (AS), and from which, he adds, He sent 'Isa (AS).",
            "bn": "সেখানে কী ঘটেছিল, সে কথা সবচেয়ে বেশি বলেন সা'দী। তাঁর ভাষায়, তূর সেই পাহাড়, যার উপর আল্লাহ তাঁর নবী মূসা ইবন ইমরান (আঃ)-এর সঙ্গে কথা বলেছিলেন এবং তাঁর কাছে যে বিধান পাঠানোর ছিল, পাঠিয়েছিলেন। তিনি আরও বলেন, এতে মূসা (আঃ) আর তাঁর উম্মতের প্রতি ছিল বিরাট অনুগ্রহ। এ আল্লাহর মহান নিদর্শনগুলোর একটি, তাঁর এমন নিয়ামত, বান্দারা যার হিসাবও করতে পারে না, দামও দিতে পারে না। ইবন কাসীরের উদাহরণে আসেন আরেক নবী। তিনি বলেন, এমন পাহাড়, যেমনটির উপর আল্লাহ মূসা (আঃ)-এর সঙ্গে কথা বলেছিলেন, আর যেখান থেকে তিনি ঈসা (আঃ)-কে পাঠিয়েছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Borrowed Word for Mountain",
          "bn": "পাহাড়ের এক ধার করা নাম"
        },
        "p": [
          {
            "en": "At-Tabari's one report on this verse is about language. Through Ibn Abi Najih, by two routes, he relays from Mujahid that at-Tur means the mountain in Syriac. Al-Qurtubi relays the same saying of Mujahid with an addition: the mountain meant here is Tur Sina, and as-Suddi, he says, held this too. On this reading tur is first a common word for a mountain, and the addition in al-Qurtubi fixes which mountain the verse intends: the one on which, as the commentators keep repeating, Musa (AS) was spoken to.",
            "bn": "এ আয়াতে তাবারীর একমাত্র বর্ণনাটি ভাষা নিয়ে। ইবন আবী নাজীহের মাধ্যমে, দুটি সূত্রে, তিনি মুজাহিদ থেকে আনেন: সুরিয়ানি ভাষায় তূর মানে পাহাড়। কুরতুবীও মুজাহিদের একই কথা আনেন, সঙ্গে আরেকটু যোগ করে: এখানে উদ্দেশ্য তূরে সীনা, আর সুদ্দীও এ কথাই বলেছেন। এ ব্যাখ্যায় তূর আগে পাহাড়ের সাধারণ একটা নাম। কুরতুবীর যোগ করা অংশটি বলে দেয়, আয়াতে কোন পাহাড়ের কথা। তাফসীরকারেরা বারবার যে পাহাড়ের কথা বলেন, যার উপর মূসা (আঃ)-এর সঙ্গে কথা বলা হয়েছিল, এ সেই পাহাড়।"
          },
          {
            "en": "Ma'arif al-Qur'an names a different language. Tur in Hebrew, it says, means a mountain that has trees, and its English translator adds in brackets that a mountain without trees is a jabal. So two sources give two languages for the same word, Syriac in Mujahid's saying and Hebrew in Ma'arif, and neither offers evidence for its choice in the text read here. This article reports both and settles neither.",
            "bn": "মাআরিফুল কুরআন অন্য এক ভাষার নাম বলে। তার মতে হিব্রু ভাষায় তূর মানে গাছপালা আছে এমন পাহাড়। ইংরেজি অনুবাদক বন্ধনীর ভেতরে জুড়ে দেন, গাছহীন পাহাড়কে বলে জাবাল। একই শব্দের উৎস নিয়ে তাহলে দুই সূত্রে দুই ভাষা। মুজাহিদের কথায় সুরিয়ানি, মাআরিফে হিব্রু। এখানে পড়া লেখায় কেউই নিজের পক্ষে প্রমাণ দেননি। এ লেখা দুটো মতই জানিয়ে রাখছে, কোনোটির পক্ষে রায় দিচ্ছে না।"
          },
          {
            "en": "The point about trees has older support. Ibn Kathir writes that at-Tur is the mountain on which there are trees; a mountain without trees is not called a tur, only a jabal. Al-Qurtubi relays a close version from Ibn 'Abbas: every mountain that grows things is a tur, and one that grows nothing is not. The two use it differently. Ibn Kathir gives the definition and then Musa's mountain as his example, while al-Qurtubi lists it as a separate view, introduced with qila, it is said, and refers the reader to his fuller discussion in al-Baqara.",
            "bn": "গাছের কথাটির পেছনে পুরোনো সমর্থনও আছে। ইবন কাসীর লেখেন, তূর হলো সেই পাহাড়, যেখানে গাছপালা আছে। যে পাহাড়ে গাছ নেই, তাকে তূর বলা হয় না, বলা হয় জাবাল। কুরতুবী ইবন আব্বাস (রাঃ) থেকে প্রায় একই কথা আনেন: যে পাহাড়ে কিছু জন্মায় তা-ই তূর, আর যাতে কিছু জন্মায় না তা তূর নয়। তবে দুজন কথাটা কাজে লাগান দুভাবে। ইবন কাসীর সংজ্ঞাটা দিয়ে উদাহরণ হিসেবে আনেন মূসা (আঃ)-এর পাহাড়। কুরতুবী একে আলাদা এক মত হিসেবে রাখেন, 'বলা হয়' কথাটি দিয়ে শুরু করে। আর পাঠককে পাঠিয়ে দেন সূরা বাকারায় তাঁর বিস্তারিত আলোচনার দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sinai, Zayta or Madyan",
          "bn": "সীনা, যায়তা না মাদইয়ান"
        },
        "p": [
          {
            "en": "Al-Qurtubi then lists views on which mountain is meant. Muqatil ibn Hayyan says there are two turs, one called Tur Sina and the other Tur Zayta, so named because they grow the fig and the olive. The Qur'an pairs those trees with a mountain in 95:1 and 95:2, where the fig, the olive and Tur Sinin are sworn by together. Al-Qurtubi does not draw that link here; it is noted only as a passage to read alongside.",
            "bn": "এরপর কুরতুবী কোন পাহাড় উদ্দেশ্য, সে বিষয়ে কয়েকটি মত সাজান। মুকাতিল ইবন হাইয়ান বলেন, তূর দুটি। একটির নাম তূরে সীনা, অন্যটির তূরে যায়তা। এমন নাম, কারণ এ দুই পাহাড়ে ডুমুর আর যয়তুন জন্মায়। কুরআনও ৯৫:১ ও ৯৫:২ আয়াতে এই দুই গাছের সঙ্গে একটি পাহাড়ের নাম একসঙ্গে এনেছে: ডুমুর, যয়তুন আর তূরে সীনীনের শপথ। তবে কুরতুবী এখানে এ সংযোগ টানেননি। শুধু পাশাপাশি পড়ার মতো আয়াত হিসেবে এর উল্লেখ করা হলো।"
          },
          {
            "en": "Another view, again introduced with qila, says it is a mountain in Madyan named Zubayr, and al-Qurtubi quotes al-Jawhari: az-Zubayr is the mountain on which Allah spoke to Musa (AS). Al-Qurtubi then adds a note in his own voice: Madyan is in the Holy Land, and it is the town of Shu'ayb (AS). Ma'arif al-Qur'an says that Mount Sinai is situated in the land of Madyan, where Musa (AS) had the honour of Allah speaking to him. Al-Baghawi says only that the mountain is in the Holy Land.",
            "bn": "আরেকটি মত, সেটাও 'বলা হয়' দিয়ে শুরু, বলে: এ মাদইয়ানের এক পাহাড়, নাম যুবাইর। কুরতুবী এখানে জাওহারীর কথা আনেন: যুবাইর সেই পাহাড়, যার উপর আল্লাহ মূসা (আঃ)-এর সঙ্গে কথা বলেছিলেন। তারপর কুরতুবী নিজের পক্ষ থেকে একটি টীকা জুড়ে দেন। মাদইয়ান পবিত্র ভূমিতেই, শুআইব (আঃ)-এর জনপদ। মাআরিফুল কুরআন বলে, সিনাই পাহাড় মাদইয়ানের ভূমিতে অবস্থিত। সেখানেই মূসা (আঃ) আল্লাহর সঙ্গে কথোপকথনের সম্মান পেয়েছিলেন। বাগাভী শুধু এটুকু বলেন যে, পাহাড়টি পবিত্র ভূমিতে।"
          },
          {
            "en": "These are different claims about naming and place, and the texts read for this verse do not resolve them. Mujahid and as-Suddi name Tur Sina; Muqatil names two mountains; another view names Zubayr in Madyan; Ma'arif places Sinai in Madyan's land; al-Baghawi says the Holy Land. This article does not choose among them, and it adds no map or modern identification, since none of the commentaries read here offers any. What most of them share is the fact they begin with: this is the mountain where Allah spoke to Musa (AS).",
            "bn": "নাম আর জায়গা নিয়ে এগুলো আলাদা আলাদা দাবি, আর এ আয়াতের জন্য পড়া লেখাগুলো এর মীমাংসা করে না। মুজাহিদ ও সুদ্দী বলেন তূরে সীনা। মুকাতিল বলেন দুটি পাহাড়। আরেক মতে মাদইয়ানের যুবাইর। মাআরিফ সিনাইকে রাখে মাদইয়ানের ভূমিতে। বাগাভী বলেন পবিত্র ভূমি। এ লেখা এদের কোনোটিকে বেছে নিচ্ছে না। কোনো মানচিত্র বা আধুনিক শনাক্তকরণও যোগ করছে না, কারণ এখানে পড়া কোনো তাফসীর তা দেয়নি। তাঁদের বেশিরভাগ যে কথা দিয়ে শুরু করেন, সেটাই সবার মিলের জায়গা: এ সেই পাহাড়, যেখানে আল্লাহ মূসা (আঃ)-এর সঙ্গে কথা বলেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Oath Is For",
          "bn": "শপথটা কিসের জন্য"
        },
        "p": [
          {
            "en": "Why swear by a mountain? Al-Qurtubi gives three words for the purpose: Allah swore by it to honour it, to ennoble it, and to bring to mind the signs that are in it. Ma'arif al-Qur'an says much the same, that the oath by Tur carries a special significance and honour for the mount, and then adds a second meaning: it also signifies that Allah revealed injunctions for people to follow, and that compliance with them is obligatory. On these readings the honour points past the rock to what was given there.",
            "bn": "একটা পাহাড়ের শপথ কেন? কুরতুবী উদ্দেশ্যটা বলেন তিনটি শব্দে: আল্লাহ এর শপথ করেছেন একে সম্মান দিতে, মর্যাদা বাড়াতে, আর এতে যেসব নিদর্শন আছে সেগুলো মনে করিয়ে দিতে। মাআরিফুল কুরআনও প্রায় একই কথা বলে: তূরের শপথে পাহাড়টির বিশেষ গুরুত্ব আর সম্মান প্রকাশ পায়। তারপর সে আরেকটি অর্থ যোগ করে। এ শপথ এটাও বোঝায় যে আল্লাহ মানুষের মানার জন্য বিধান নাযিল করেছেন, আর সেগুলো মেনে চলা আবশ্যক। এসব ব্যাখ্যায় সম্মানটা পাথর ছাড়িয়ে গিয়ে পৌঁছায় সেখানে যা দেওয়া হয়েছিল তার কাছে।"
          },
          {
            "en": "As-Sa'di reads the oath as one part of a whole. Allah, he says, swears by these great matters, which contain lofty wisdom, upon the resurrection and the recompense of the God-fearing and of those who deny. The mountain belongs in that list because of what happened on it: speech to Musa (AS), rulings revealed, and a favour to him and to his community. Al-Muyassar likewise reads 52:1 to 52:6 as one chain of oaths, which sets the mountain beside the House, the raised roof and the sea.",
            "bn": "সা'দী শপথটিকে পড়েন একটা পুরো ছবির অংশ হিসেবে। তিনি বলেন, গভীর হিকমতে ভরা এসব মহান জিনিসের শপথ আল্লাহ করেছেন পুনরুত্থান আর প্রতিদানের উপর, মুত্তাকীদের প্রতিদান আর অস্বীকারকারীদেরও। এ তালিকায় পাহাড়টির জায়গা হয়েছে তার উপর যা ঘটেছিল সে কারণে। সেখানে মূসা (আঃ)-এর সঙ্গে কথা হয়েছিল, বিধান নাযিল হয়েছিল, আর তা ছিল তাঁর ও তাঁর উম্মতের প্রতি অনুগ্রহ। মুয়াসসারও ৫২:১ থেকে ৫২:৬ পর্যন্ত আয়াতগুলোকে শপথের একটিই ধারা হিসেবে পড়ে। তাতে পাহাড় দাঁড়ায় ঘর, উঁচু ছাদ আর সমুদ্রের পাশে।"
          },
          {
            "en": "Ibn Kathir frames the oaths by what they prove. Allah swears, he writes, by His creations that point to His immense power, that His punishment will fall on His enemies and that none can avert it from them. That sworn statement is the subject of 52:7 and 52:8, and this article only points to it. The verses describe what the text describes. They license nothing against any living person or community, and naming anyone as Allah's enemy is no part of what this oath hands a reader.",
            "bn": "ইবন কাসীর শপথগুলোকে দেখেন সেগুলো কী প্রমাণ করে তা দিয়ে। তাঁর কথায়, আল্লাহ তাঁর এমন সব সৃষ্টির শপথ করেন, যা তাঁর বিপুল ক্ষমতার দিকে ইশারা করে। শপথটা এই কথার উপর যে, তাঁর শাস্তি তাঁর শত্রুদের উপর পড়বেই, আর কেউ তা তাদের থেকে ঠেকাতে পারবে না। সেই কথাটি ৫২:৭ ও ৫২:৮ আয়াতের বিষয়, এ লেখা শুধু সেদিকে ইশারা করছে। আয়াতগুলো যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এগুলো কোনো অনুমতি দেয় না। কাউকে আল্লাহর শত্রু বলে চিহ্নিত করার দায়িত্ব এ শপথ পাঠকের হাতে তুলে দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Heard in the Maghrib Prayer",
          "bn": "মাগরিবের নামাযে শোনা সূরা"
        },
        "p": [
          {
            "en": "No commentary read for this verse gives an occasion of revelation, and none attaches a hadith to the meaning of the word at-Tur. What Ibn Kathir and al-Qurtubi do bring is the surah in the Prophet's own prayer. Al-Bukhari records it in his Sahih, number 765, from Jubayr ibn Mut'im: \"I heard Allah's Messenger ﷺ reciting at-Tur in the Maghrib prayer.\" Muslim records the same report through Malik in his Sahih, number 463. Al-Qurtubi calls it agreed upon, and Ibn Kathir says both Sahihs carry it by way of Malik.",
            "bn": "এ আয়াতের জন্য পড়া কোনো তাফসীর নাযিলের প্রেক্ষাপট দেয় না, আর তূর শব্দের অর্থের সঙ্গে কোনো হাদীসও জোড়ে না। ইবন কাসীর ও কুরতুবী যা আনেন, তা হলো নবী ﷺ-এর নিজের নামাযে এ সূরার তিলাওয়াত। বুখারী তাঁর সহীহে, ৭৬৫ নম্বরে, জুবাইর ইবন মুতইম (রাঃ) থেকে বর্ণনা করেন: \"আমি আল্লাহর রাসূল ﷺ-কে মাগরিবের নামাযে সূরা তূর পড়তে শুনেছি।\" মুসলিমও মালিকের সূত্রে একই বর্ণনা তাঁর সহীহে এনেছেন, ৪৬৩ নম্বরে। কুরতুবী একে মুত্তাফাকুন আলাইহি বলেছেন, আর ইবন কাসীর বলেন, দুই সহীহতেই মালিকের সূত্রে এটি আছে।"
          },
          {
            "en": "Ibn Kathir's wording of Jubayr's report adds a line in praise of the Prophet's voice. That line does not appear in either entry fetched for this article, al-Bukhari 765 or Muslim 463, while words very close to it appear in al-Bukhari 769, from al-Bara', about another surah recited in the 'Isha prayer. The shorter wording is quoted here instead. A longer narration from Jubayr, about 52:35 to 52:37, is taken up at 52:36 and is not retold here.",
            "bn": "ইবন কাসীর জুবাইর (রাঃ)-এর বর্ণনাটি যে শব্দে এনেছেন, তাতে নবী ﷺ-এর কণ্ঠের প্রশংসায় বাড়তি একটি বাক্য আছে। এ লেখার জন্য আনা দুটি বর্ণনায়, বুখারী ৭৬৫ আর মুসলিম ৪৬৩, সে বাক্য নেই। অথচ প্রায় একই কথা পাওয়া যায় বুখারী ৭৬৯-এ, বারা (রাঃ)-এর বর্ণনায়, এশার নামাযে পড়া অন্য এক সূরা প্রসঙ্গে। তাই এখানে ছোট বর্ণনাটিই উদ্ধৃত হলো। ৫২:৩৫ থেকে ৫২:৩৭ আয়াত নিয়ে জুবাইর (রাঃ)-এর একটি দীর্ঘ বর্ণনা আছে। তার আলোচনা ৫২:৩৬ আয়াতে, এখানে তা আবার বলা হচ্ছে না।"
          },
          {
            "en": "Al-Bukhari also records in his Sahih, number 4853, a report from Umm Salama, which Ibn Kathir cites with the same chain. She told the Prophet ﷺ that she was unwell, and he told her to go round the House behind the people, riding. She did so while he was praying beside the House, reciting wa t-Tur wa kitabin mastur, the first two verses of this surah. Both reports concern the surah as a whole, recited aloud in prayer. Neither explains what the word at-Tur means, and neither is attached to the meaning of this verse.",
            "bn": "বুখারী তাঁর সহীহে ৪৮৫৩ নম্বরে উম্মে সালামা (রাঃ)-এর একটি বর্ণনাও এনেছেন। ইবন কাসীর একই সনদে সেটি উল্লেখ করেন। উম্মে সালামা (রাঃ) নবী ﷺ-কে জানালেন যে তিনি অসুস্থ। নবী ﷺ তাঁকে বললেন লোকদের পেছন দিয়ে সওয়ার হয়ে কাবা তাওয়াফ করতে। তিনি তা-ই করলেন। নবী ﷺ তখন কাবার পাশে নামায পড়ছিলেন, পড়ছিলেন ওয়াত তূর, ওয়া কিতাবিম মাসতূর, এ সূরার প্রথম দুই আয়াত। দুটি বর্ণনাই পুরো সূরাটি নিয়ে, নামাযে উচ্চস্বরে তিলাওয়াতের কথা। তূর শব্দের অর্থ কোনোটিই বোঝায় না, আর কোনোটিই এ আয়াতের অর্থের সঙ্গে যুক্ত নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Mentioned, Not Built Upon",
          "bn": "যেসব বর্ণনা দূরে রাখা হলো"
        },
        "p": [
          {
            "en": "Al-Qurtubi also states, in his own comment, that at-Tur is one of the mountains of Paradise, and he relays a report attributed to the Prophet ﷺ through Isma'il ibn Ishaq, by way of Kathir ibn 'Abd Allah ibn 'Amr ibn 'Awf from his father from his grandfather, on mountains of Paradise, at-Tur among them. Ma'arif al-Qur'an mentions it as some reports, citing al-Qurtubi. Neither text gives it a grading, and it was not confirmed in a canonical collection for this article, so it is only mentioned here, and nothing is built on it.",
            "bn": "কুরতুবী নিজের মন্তব্যেও বলেন, তূর জান্নাতের পাহাড়গুলোর একটি। এ প্রসঙ্গে তিনি নবী ﷺ-এর নামে বর্ণিত একটি রিওয়ায়াত আনেন, ইসমাঈল ইবন ইসহাকের মাধ্যমে, কাসীর ইবন আবদুল্লাহ ইবন আমর ইবন আওফ তাঁর পিতা থেকে, তিনি তাঁর দাদা থেকে। বিষয় জান্নাতের কিছু পাহাড়, তূর তার একটি। মাআরিফুল কুরআন কুরতুবীর বরাতে একে 'কিছু বর্ণনা' বলে উল্লেখ করে। কোনো লেখাতেই এর মান বলা নেই। এ লেখার জন্য কোনো প্রামাণ্য হাদীসগ্রন্থে এটি যাচাই করা যায়নি। তাই শুধু উল্লেখ করা হলো, এর উপর কিছুই দাঁড় করানো হচ্ছে না।"
          },
          {
            "en": "The same caution governs what this article says about Musa (AS) and the mountain. The commentaries read for 52:1 say that Allah spoke to him there and revealed rulings to him; in these passages they do not tell the longer accounts given elsewhere in the Qur'an, and this article does not supply those accounts from memory. Where the texts read for this verse stop, the article stops with them.",
            "bn": "মূসা (আঃ) আর পাহাড়টি নিয়ে এ লেখা যা বলছে, তাতেও একই সতর্কতা। ৫২:১ আয়াতের জন্য পড়া তাফসীরগুলো বলে, সেখানে আল্লাহ তাঁর সঙ্গে কথা বলেছিলেন আর তাঁর কাছে বিধান পাঠিয়েছিলেন। কুরআনের অন্য জায়গায় যে দীর্ঘ কাহিনি আছে, এ অংশে তারা তা বলে না। এ লেখাও স্মৃতি থেকে সেসব জুড়ে দিচ্ছে না। এ আয়াতের জন্য পড়া লেখাগুলো যেখানে থেমেছে, এ লেখাও সেখানেই থামছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Listening Beneath the Mount",
          "bn": "পাহাড়ের পাদদেশে কান পেতে"
        },
        "p": [
          {
            "en": "What can a reader carry from one word? Three of the commentators read here tie the mountain's honour to what happened there. Al-Qurtubi speaks of its signs, as-Sa'di of rulings given and a favour beyond counting, Ma'arif of injunctions to be followed. The honour points past the rock to the speech and the guidance. A believer who has the Qur'an has also received words from Allah, and the oath leaves a question: is what I have been given honoured in my life the way this mountain is honoured in the verse?",
            "bn": "একটি শব্দ থেকে পাঠক কী নিয়ে যাবেন? এখানে পড়া তিনজন তাফসীরকার পাহাড়টির সম্মানকে জুড়েছেন সেখানে যা ঘটেছিল তার সঙ্গে। কুরতুবী বলেন এর নিদর্শনের কথা। সা'দী বলেন দেওয়া বিধান আর অগণিত অনুগ্রহের কথা। মাআরিফ বলে মেনে চলার মতো বিধানের কথা। সম্মানটা তাই পাথর পেরিয়ে পৌঁছায় কালাম আর হিদায়াতের কাছে। যার কাছে কুরআন আছে, সেও আল্লাহর কালাম পেয়েছে। শপথটি তাই একটা প্রশ্ন রেখে যায়: আমাকে যা দেওয়া হয়েছে, আমার জীবনে কি তার সেই সম্মান আছে, যে সম্মান এ আয়াতে পাহাড়টি পেয়েছে?"
          },
          {
            "en": "The two reports in al-Bukhari add a practical edge. The Prophet ﷺ recited this surah aloud in Maghrib, and beside the House while others went round it. Both times, others heard it. Reading it in one's own prayer, listening to it with attention, and letting its opening oath lead on to the sworn warning of 52:7 and the scenes of the Day that begin at 52:9 is one simple way to answer the oath. The mountain was sworn by for what it received; the listener is asked what he will do with what he has received.",
            "bn": "বুখারীর দুটি বর্ণনা এর সঙ্গে একটা হাতে-কলমে দিক যোগ করে। নবী ﷺ এ সূরা মাগরিবে উচ্চস্বরে পড়েছেন, পড়েছেন কাবার পাশে, যখন অন্যরা তাওয়াফ করছিল। দুবারই অন্যরা তা শুনেছে। নিজের নামাযে এটি পড়া, মন দিয়ে শোনা, আর শুরুর শপথ থেকে এগিয়ে ৫২:৭ আয়াতের সতর্কবাণী ও ৫২:৯ থেকে শুরু হওয়া কিয়ামতের দৃশ্য পর্যন্ত পৌঁছানো, শপথের জবাব দেওয়ার এ এক সহজ পথ। পাহাড়টির শপথ করা হয়েছে সে যা পেয়েছিল তার জন্য। শ্রোতাকে জিজ্ঞেস করা হচ্ছে, সে যা পেয়েছে, তা নিয়ে সে কী করবে।"
          }
        ]
      }
    ]
  },
  "52:2": {
    "sections": [
      {
        "h": {
          "en": "Two Words, a Second Oath",
          "bn": "দুই শব্দে দ্বিতীয় শপথ"
        },
        "p": [
          {
            "en": "Wa-kitabin masturin: and by a book written in lines. Two words make up the whole verse, the second of the oaths with which Surat at-Tur opens. The mountain of 52:1 has just been sworn by. The next verse, 52:3, completes the phrase by saying where the writing lies, and the oaths then move on to the House, the raised roof and the sea before the sworn statement arrives in 52:7. This article stays with the two words of 52:2 and leaves the neighbouring oaths to their own pages.",
            "bn": "ওয়া কিতাবিম মাসতূর: আর শপথ সারি সারি লেখা এক কিতাবের। পুরো আয়াত মাত্র দুই শব্দের। সূরা তূর যে শপথগুলো দিয়ে শুরু হয়েছে, এটি তার দ্বিতীয়টি। ৫২:১ আয়াতে পাহাড়ের শপথ সবে শেষ হয়েছে। পরের আয়াত, ৫২:৩, লেখাটা কোথায় আছে তা বলে এ আয়াতকে পূর্ণ করে। তারপর শপথ এগিয়ে যায় ঘর, উঁচু ছাদ আর সমুদ্রের দিকে, আর যে কথার উপর শপথ, তা আসে ৫২:৭ আয়াতে। এ লেখা ৫২:২ আয়াতের দুটি শব্দেই থাকবে। পাশের শপথগুলোর আলোচনা তাদের নিজ নিজ পাতায়।"
          },
          {
            "en": "Notice first what the verse leaves unsaid. The noun kitab comes without the definite article, so the Arabic says a book rather than the Book, and it names no title, no prophet and no place. The English rendering used here supplies 'by' in brackets and gives Book a capital letter, which already leans towards one answer. The commentators fetched for this verse did not treat the question as closed. They agree on what the second word means and part ways over the first, and the sections below follow both halves in that order.",
            "bn": "আগে দেখুন, আয়াত কী বলে না। কিতাব শব্দটি এসেছে নির্দিষ্টবাচক আল ছাড়া। ফলে আরবিতে কথাটা দাঁড়ায় একটি কিতাব, নির্দিষ্ট সেই কিতাব নয়। কোনো নাম নেই, কোনো নবীর উল্লেখ নেই, কোনো জায়গার কথাও নেই। এখানে ব্যবহৃত ইংরেজি অনুবাদ বন্ধনীতে 'by' যোগ করেছে আর Book শব্দের প্রথম অক্ষর বড় হাতের রেখেছে, তাতেই একটা উত্তরের দিকে খানিক ঝোঁক এসে যায়। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, সেগুলো প্রশ্নটাকে মীমাংসিত ধরেনি। দ্বিতীয় শব্দের অর্থে তারা একমত, প্রথম শব্দে এসে পথ আলাদা। নিচের অংশগুলো এই ক্রমেই দুটো দিক দেখবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Lines Set Down on a Page",
          "bn": "পাতায় সাজানো লাইন"
        },
        "p": [
          {
            "en": "At-Tabari's gloss is a single phrase: a book that is maktub, written. He then says that the people of interpretation said the like, and lists them with their chains. Qatada, through two separate routes, says al-mastur is al-maktub, the written, and ad-Dahhak gives the same word. Al-Baghawi's whole note on the verse is that one word, maktub, and al-Qurtubi opens his note with it too. On the meaning of mastur, then, every source fetched here speaks with one voice, and nobody offers a second sense.",
            "bn": "তাবারীর ব্যাখ্যা এক কথায়: এমন কিতাব যা মাকতূব, অর্থাৎ লেখা। এরপর তিনি জানান, তাফসীরের আলেমরাও এমনটাই বলেছেন, আর সনদসহ তাঁদের নাম আনেন। কাতাদা দুটি আলাদা সূত্রে বলেন, আল-মাসতূর মানে আল-মাকতূব, লেখা জিনিস। দাহহাকও একই শব্দ বলেন। বাগাভীর পুরো ব্যাখ্যা ওই একটি শব্দেই শেষ: মাকতূব। কুরতুবীও তাঁর আলোচনা এ শব্দ দিয়েই শুরু করেন। মাসতূর শব্দের অর্থ নিয়ে তাই এখানে দেখা প্রতিটি সূত্র একই কথা বলে। অন্য কোনো অর্থ কেউ দেননি।"
          },
          {
            "en": "The root s-t-r gives Arabic its word for a line of writing, satr, and at-Tabari illustrates the participle with a line of rajaz verse: inni wa-ayatin sutirna satra. In our rendering it runs, 'I, by verses set down line upon line', and the half-line breaks off there. This article calls it simply a line at-Tabari cites. The verb sutirna is the passive of the same root, so the poet's verses are things laid out in rows. That is the picture mastur carries into the oath: not a book in the abstract but writing ruled across a surface.",
            "bn": "স-ত-র ধাতু থেকেই আরবিতে লেখার এক লাইনকে বলা হয় সাতর। তাবারী শব্দটি বোঝাতে রাজায ছন্দের একটি চরণ উদ্ধৃত করেন: ইন্নী ওয়া আয়াতিন সুতিরনা সাতরা। আমাদের অনুবাদে: 'আমি, লাইনে লাইনে লেখা আয়াতের শপথ...', চরণটা এখানেই থেমে যায়। এ লেখায় একে শুধু তাবারীর উদ্ধৃত একটি চরণ বলা হচ্ছে। সুতিরনা একই ধাতুর কর্মবাচ্য রূপ। অর্থাৎ কবির আয়াতগুলো সারি বেঁধে সাজানো। মাসতূর শব্দ শপথের ভেতরে এই ছবিটাই নিয়ে আসে। কিতাব এখানে কোনো বিমূর্ত ধারণা নয়, পাতার উপর সারি সারি টানা লেখা।"
          },
          {
            "en": "One early voice gives a noun rather than a participle. Mujahid, in the chain at-Tabari records through Ibn Abi Najih, says of wa-kitabin masturin: suhuf, sheets. He does not say whose sheets. At-Tabari's note on 52:3 adds two pieces that sit beside it: Mujahid again, saying the raqq is the sahifa, the written sheet, and Qatada saying of fi raqqin manshurin, 'it is the book'. At-Tabari also ties the two verses together in grammar. The word fi, in, belongs with mastur, so the sense runs: a book lined and written on leaves spread open.",
            "bn": "প্রথম যুগের এক ব্যাখ্যাকার বিশেষণের বদলে একটি বিশেষ্য দেন। তাবারী ইবন আবী নাজীহের সূত্রে মুজাহিদের কথা আনেন। ওয়া কিতাবিম মাসতূর সম্পর্কে তিনি বলেন: সুহুফ, অর্থাৎ পাতা বা লিপিপত্র। কার পাতা, তা তিনি বলেননি। ৫২:৩ আয়াতের আলোচনায় তাবারী আরও দুটি কথা আনেন, যা এর পাশে মানিয়ে যায়। মুজাহিদ আবার বলেন, রাক্ক মানে সহীফা, লেখা পাতা। আর কাতাদা ফী রাক্কিম মানশূর সম্পর্কে বলেন: 'এটাই সেই কিতাব।' তাবারী ব্যাকরণ দিয়েও দুই আয়াতকে জুড়ে দেন। ফী, অর্থাৎ 'মধ্যে', শব্দটি মাসতূরের সঙ্গে যুক্ত। ফলে অর্থ দাঁড়ায়: এমন কিতাব, যা খোলা পাতায় সারি সারি লেখা।"
          }
        ]
      },
      {
        "h": {
          "en": "Copies Below, a Tablet Above",
          "bn": "নিচে মুসহাফ, উপরে ফলক"
        },
        "p": [
          {
            "en": "Al-Qurtubi names the book outright: it is the Qur'an, which the believers read from their copies, the masahif, and which the angels read from the Preserved Tablet. He supports this with 56:77 and 56:78, where the Qur'an is called noble and placed in a book kept hidden. His reading joins two answers that other commentators keep apart. He does not set the copy against the Tablet; in his wording one Qur'an is read in both places, by two kinds of reader. The book sworn by, on this view, is the revelation itself, wherever it is written.",
            "bn": "কুরতুবী সরাসরি কিতাবের নাম বলেন: এটি কুরআন। মুমিনরা তা পড়েন মুসহাফ থেকে, আর ফেরেশতারা পড়েন লাওহে মাহফূয থেকে। প্রমাণ হিসেবে তিনি আনেন ৫৬:৭৭ ও ৫৬:৭৮ আয়াত, যেখানে কুরআনকে সম্মানিত বলা হয়েছে আর রাখা হয়েছে এক সুরক্ষিত কিতাবে। অন্য তাফসীরকারেরা যে দুটি উত্তর আলাদা রাখেন, কুরতুবী সে দুটিকে এক করে ফেলেন। মুসহাফকে তিনি ফলকের বিপরীতে দাঁড় করান না। তাঁর ভাষায় একই কুরআন দুই জায়গায় পড়া হয়, দুই ধরনের পাঠকের দ্বারা। এ মত অনুযায়ী শপথ করা হয়েছে খোদ ওহির, তা যেখানেই লেখা থাকুক।"
          },
          {
            "en": "The Muyassar, which explains the first six verses of the surah in one paragraph, says that Allah swore by a written book, and that this is the Qur'an, in sheets spread open. As-Sa'di offers the Qur'an as one of two possibilities and describes it in a single line of praise: the best book Allah sent down, containing the news of the first and the last generations and the knowledge of those who came before and those who come after. On this reading the oath is sworn by the very book in which the listener hears it.",
            "bn": "মুয়াসসার সূরার প্রথম ছয়টি আয়াত এক অনুচ্ছেদে ব্যাখ্যা করে। সেখানে বলা হয়েছে, আল্লাহ একটি লেখা কিতাবের শপথ করেছেন, আর তা হলো কুরআন, খোলা পাতায় লেখা। সা'দী কুরআনকে দুটি সম্ভাবনার একটি হিসেবে আনেন, আর এক বাক্যে তার প্রশংসা করেন: আল্লাহর নাজিল করা শ্রেষ্ঠ কিতাব, যাতে আছে আগের ও পরের প্রজন্মের খবর, আর পূর্ববর্তী ও পরবর্তী সবার জ্ঞান। এ ব্যাখ্যায় শপথটা করা হচ্ছে সেই কিতাবেরই, যার ভেতর থেকে শ্রোতা শপথটা শুনছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Everything Was Written",
          "bn": "যেখানে সবকিছু লেখা আছে"
        },
        "p": [
          {
            "en": "The other answer as-Sa'di allows is al-Lawh al-Mahfuz, the Preserved Tablet, which he describes as the Tablet in which Allah wrote everything. He introduces both of his options with yahtamil, it is possible, and he does not choose between them. Ibn Kathir does the same in his own way. His Arabic note gives the Preserved Tablet first, under qila, it is said, and the revealed books second, under a second qila, and he leaves the pair standing side by side. The abridged English of his tafsir keeps the same order and the same reserve.",
            "bn": "সা'দী যে দ্বিতীয় সম্ভাবনার কথা বলেন, তা হলো লাওহে মাহফূয, সংরক্ষিত ফলক। তাঁর বর্ণনায় এ সেই ফলক, যাতে আল্লাহ সবকিছু লিখে রেখেছেন। দুটি সম্ভাবনাই তিনি শুরু করেন ইয়াহতামিল, অর্থাৎ 'হতে পারে' শব্দ দিয়ে, আর কোনোটিকে বেছে নেন না। ইবন কাসীরও নিজের মতো করে একই কাজ করেন। তাঁর আরবি তাফসীরে প্রথমে আসে লাওহে মাহফূয, কীলা অর্থাৎ 'বলা হয়' দিয়ে। তারপর আরেক কীলা দিয়ে আসে নাজিলকৃত কিতাবসমূহ। দুটোকে তিনি পাশাপাশি রেখে দেন। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণেও একই ক্রম, একই সংযম।"
          },
          {
            "en": "Al-Qurtubi, in his note on 52:3, records a further view close to it, again under qila: the book is the writing Allah set down for His angels in heaven, in which they read what has been and what will be. Like the Tablet answer, it places the writing above rather than on earth, beyond the reach of any human reader. He lists it as a separate report and does not merge it with the Tablet. Neither answer, in the texts fetched here, comes with a chain or a named early authority; both are given as views and left at that.",
            "bn": "৫২:৩ আয়াতের আলোচনায় কুরতুবী এর কাছাকাছি আরেকটি মত আনেন, সেটাও কীলা দিয়ে: এ এমন কিতাব, যা আল্লাহ আসমানে তাঁর ফেরেশতাদের জন্য লিখেছেন। তাতে তারা পড়ে যা ঘটে গেছে আর যা ঘটবে। ফলকের উত্তরের মতো এ মতও লেখাটাকে রাখে উপরে, পৃথিবীতে নয়, মানুষের নাগালের বাইরে। কুরতুবী একে আলাদা মত হিসেবেই তালিকায় রাখেন, ফলকের সঙ্গে মিশিয়ে দেন না। এখানে দেখা লেখাগুলোতে এ দুটি উত্তরের কোনোটির সঙ্গে সনদ বা প্রথম যুগের কোনো নির্দিষ্ট ব্যক্তির নাম নেই। দুটোই মত হিসেবে এসেছে, আর সেভাবেই রয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Scripture Sent Down",
          "bn": "নাজিল হওয়া সব কিতাব"
        },
        "p": [
          {
            "en": "Ibn Kathir's second answer widens the circle: the revealed books, written, that are read to people openly, jaharan. He then gives the reason this answer suits the passage: 'and for this He said, in parchment spread open.' A book recited aloud to people is a book unrolled before them, so the next verse, on this view, describes how such scriptures are used. The abridged English renders the same answer as the divinely revealed inscribed Books that people recite. The plural matters: on this reading the oath honours a whole line of revelation, not one volume.",
            "bn": "ইবন কাসীরের দ্বিতীয় উত্তর পরিধিটা বড় করে দেয়: নাজিলকৃত লিখিত কিতাবসমূহ, যা মানুষের সামনে জাহারান, অর্থাৎ প্রকাশ্যে পড়া হয়। এ উত্তর কেন প্রসঙ্গের সঙ্গে মেলে, তার কারণও তিনি বলেন: 'এ জন্যই তিনি বলেছেন, খোলা পাতায়।' যে কিতাব মানুষকে উঁচু গলায় পড়ে শোনানো হয়, তা তাদের সামনে খুলে মেলে ধরা থাকে। তাই এ মতে পরের আয়াতটি বলছে, এসব কিতাব কীভাবে ব্যবহৃত হয়। সংক্ষিপ্ত ইংরেজি সংস্করণেও একই উত্তর: আল্লাহর নাজিল করা লিখিত কিতাব, যা মানুষ তিলাওয়াত করে। বহুবচনটা লক্ষ করার মতো। এ ব্যাখ্যায় শপথ কোনো একটি গ্রন্থের নয়, ওহির পুরো ধারার।"
          },
          {
            "en": "Al-Qurtubi gives the same view under qila on this verse: it means all the books revealed to the prophets. In his note on 52:3 he also relays a narrower identification from al-Kalbi: the Torah that Allah wrote for Musa (AS), while Musa heard the scratching of the pen. That answer would bind the second oath closely to the first, since the Muyassar describes the Tur as the mountain on which Allah spoke to Musa (AS). Al-Qurtubi records it as al-Kalbi's statement, among other views, and does not adopt it himself.",
            "bn": "কুরতুবীও এ আয়াতের আলোচনায় কীলা দিয়ে একই মত আনেন: এর অর্থ নবীদের উপর নাজিল হওয়া সব কিতাব। ৫২:৩ আয়াতের আলোচনায় তিনি কালবী থেকে আরও সংকীর্ণ একটি পরিচয় বর্ণনা করেন: তাওরাত, যা আল্লাহ মূসা (আঃ)-এর জন্য লিখেছিলেন, আর মূসা তখন কলমের খসখস আওয়াজ শুনছিলেন। এ উত্তর মানলে দ্বিতীয় শপথ প্রথম শপথের সঙ্গে খুব ঘনিষ্ঠভাবে জুড়ে যায়। কারণ মুয়াসসার তূরের পরিচয় দেয় সেই পাহাড় হিসেবে, যেখানে আল্লাহ মূসা (আঃ)-এর সঙ্গে কথা বলেছিলেন। কুরতুবী একে কালবীর কথা হিসেবে অন্য মতগুলোর সঙ্গে উল্লেখ করেন, নিজে গ্রহণ করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Sheets Each Person Will Meet",
          "bn": "যে পাতার মুখোমুখি সবাই"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an, explaining 52:2 and 52:3 together, begins with the word raqq: fine parchment, a thin piece of skin prepared for writing, which is why it is usually translated as paper. It then says the book here could be man's account-book of deeds or, according to some scholars, the Qur'an, and it names al-Qurtubi as its source. That attribution can be checked. Al-Qurtubi's note on this verse names only the Qur'an and, under qila, the revealed books, but his note on 52:3 gives the deeds reading at some length.",
            "bn": "মাআরিফুল কুরআন ৫২:২ ও ৫২:৩ আয়াত একসঙ্গে ব্যাখ্যা করে, শুরু করে রাক্ক শব্দ দিয়ে। রাক্ক মানে পাতলা চামড়া, লেখার জন্য তৈরি করা মিহি চামড়ার টুকরো। এ কারণেই সাধারণত শব্দটির অনুবাদ করা হয় কাগজ। এরপর বলা হয়েছে, এখানে কিতাব বলতে মানুষের আমলনামা বোঝানো হতে পারে, আবার কোনো কোনো আলেমের মতে কুরআন। সূত্র হিসেবে নাম দেওয়া হয়েছে কুরতুবীর। কথাটা যাচাই করা যায়। এ আয়াতের আলোচনায় কুরতুবী শুধু কুরআন এবং কীলা দিয়ে নাজিলকৃত কিতাবগুলোর কথা বলেন। তবে ৫২:৩ আয়াতের আলোচনায় তিনি আমলনামার মতটি বেশ বিস্তারিত আনেন।"
          },
          {
            "en": "There he quotes al-Farra': it is the sheets of deeds, so that one person takes his book in his right hand and another in his left. He sets beside it 17:13, where each person is brought a book that he will meet spread open, and 81:10, on the sheets being spread. He then adds one more view under qila, that the writing is what Allah inscribed in the hearts of believers, citing 58:22, and remarks that this last view uses words loosely, putting hearts in the place of parchment. The list is long, and he does not leave it without a verdict.",
            "bn": "সেখানে তিনি ফাররার কথা উদ্ধৃত করেন: এ হলো আমলের পাতা। একজন তার কিতাব নেবে ডান হাতে, আরেকজন বাঁ হাতে। এর পাশে তিনি রাখেন ১৭:১৩ আয়াত, যেখানে প্রত্যেক মানুষের সামনে এমন কিতাব আনা হবে, যা সে খোলা অবস্থায় পাবে। আর রাখেন ৮১:১০ আয়াত, যেখানে আমলের পাতা খুলে দেওয়ার কথা আছে। এরপর কীলা দিয়ে আরেকটি মত যোগ করেন: এ লেখা হলো সেই লেখা, যা আল্লাহ মুমিনদের অন্তরে লিখে দিয়েছেন। প্রমাণ হিসেবে আনেন ৫৮:২২। তবে মন্তব্য করেন, এ শেষ মতে শব্দের ব্যবহার আক্ষরিক নয়, কারণ এখানে চামড়ার জায়গায় অন্তরকে বসানো হয়েছে। তালিকা লম্বা, কিন্তু তিনি রায় না দিয়ে তা ছেড়ে যান না।"
          },
          {
            "en": "After defining raqq from al-Mubarrad and al-Jawhari, as skin thinned so that it can be written on and spread out, al-Qurtubi writes that the meaning intended is what al-Farra' said, and Allah knows best. So the commentator who names the Qur'an in his note on 52:2 prefers the record of deeds in his note on 52:3. He does not explain how the two notes fit together, and this article does not do it for him. Both stand in his tafsir, and a reader who cites al-Qurtubi for either should know the other is there.",
            "bn": "মুবাররাদ ও জাওহারী থেকে রাক্কের সংজ্ঞা দেওয়ার পর, অর্থাৎ লেখার জন্য পাতলা করা আর মেলে ধরা চামড়া, কুরতুবী লেখেন: উদ্দিষ্ট অর্থ সেটাই, যা ফাররা বলেছেন, আর আল্লাহই ভালো জানেন। অর্থাৎ যে তাফসীরকার ৫২:২ আয়াতের আলোচনায় কুরআনের নাম বলেন, তিনিই ৫২:৩ আয়াতের আলোচনায় আমলনামাকে অগ্রাধিকার দেন। দুই আলোচনা কীভাবে মেলে, তিনি তা ব্যাখ্যা করেননি। এ লেখাও তাঁর হয়ে সে কাজ করবে না। দুটো কথাই তাঁর তাফসীরে আছে। কেউ কুরতুবীর বরাতে এর যেকোনো একটি বললে, তার জানা থাকা দরকার যে অন্যটিও সেখানে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Seven Answers, Left Open",
          "bn": "সাত উত্তর, খোলা প্রশ্ন"
        },
        "p": [
          {
            "en": "Set side by side, the answers fetched for this verse number seven: the Preserved Tablet; the Qur'an, read from copies and from the Tablet; the revealed books in general; the Torah written for Musa (AS); a book the angels read; the sheets of each person's deeds; and, from Mujahid, simply sheets. Ibn Kathir and as-Sa'di present their options without choosing. Al-Qurtubi leans differently in two adjacent notes. The Muyassar names the Qur'an and stops. No source here claims a consensus, and this article neither invents a consensus nor ranks the seven.",
            "bn": "পাশাপাশি রাখলে এ আয়াতের জন্য পাওয়া উত্তর দাঁড়ায় সাতটি: লাওহে মাহফূয; মুসহাফ ও ফলক থেকে পড়া কুরআন; সাধারণভাবে নাজিলকৃত কিতাবসমূহ; মূসা (আঃ)-এর জন্য লেখা তাওরাত; ফেরেশতাদের পড়ার কিতাব; প্রত্যেক মানুষের আমলনামা; আর মুজাহিদের কথায় শুধু পাতা। ইবন কাসীর ও সা'দী তাঁদের মতগুলো রাখেন, বেছে নেন না। কুরতুবী পাশাপাশি দুই আলোচনায় দুই দিকে ঝোঁকেন। মুয়াসসার কুরআনের নাম বলে থেমে যায়। এখানে কোনো সূত্র ঐকমত্যের দাবি করে না। এ লেখাও কোনো ঐকমত্য বানাবে না, সাতটি মতের মধ্যে ক্রমও সাজাবে না।"
          },
          {
            "en": "Two things still hold across all of them. Every answer is a writing, which is why mastur drew no disagreement at all; the difference is only over whose writing, and where it is kept. And the indefinite noun of the verse has room for each of them. No hadith in the tafsirs fetched for this verse is attached to 52:2 itself; the narrations quoted on those pages belong to the surah's recitation and to the House of 52:4, and they are treated there. The sworn statement these oaths lead to, in 52:7 and 52:8, also belongs to its own verses.",
            "bn": "তবু দুটি কথা সব উত্তরেই খাটে। প্রতিটি উত্তরই কোনো না কোনো লেখা। এ কারণেই মাসতূর শব্দ নিয়ে কোনো মতভেদ হয়নি। মতভেদ শুধু এ নিয়ে যে লেখাটা কার, আর কোথায় রাখা। দ্বিতীয় কথা, আয়াতের অনির্দিষ্ট বিশেষ্যে সবগুলো উত্তরেরই জায়গা আছে। এ আয়াতের জন্য দেখা তাফসীরগুলোতে কোনো হাদীস সরাসরি ৫২:২ আয়াতের সঙ্গে যুক্ত নয়। ওই পাতাগুলোতে যেসব বর্ণনা এসেছে, তা সূরাটির তিলাওয়াত আর ৫২:৪ আয়াতের ঘর নিয়ে, সেগুলোর আলোচনা সেখানেই। শপথগুলো যে কথার দিকে এগোয়, ৫২:৭ ও ৫২:৮ আয়াতে, তাও নিজ নিজ আয়াতের বিষয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Reading the Lines We Hold",
          "bn": "হাতে থাকা লাইনগুলো পড়া"
        },
        "p": [
          {
            "en": "Whichever answer a reader inclines to, the verse turns attention to writing. If the book is the Qur'an, the oath honours the very pages a believer can open today, and as-Sa'di's praise of it, as the best book Allah sent down, asks for more than owning a copy. Reading it slowly, from a mushaf or from memory, and letting its news of earlier and later peoples sink in, is the believer's share in what al-Qurtubi describes: one Qur'an, read on earth from its copies and above from the Tablet.",
            "bn": "পাঠক যে উত্তরের দিকেই ঝুঁকুন, আয়াতটি মনোযোগ টেনে নেয় লেখার দিকে। কিতাব যদি কুরআন হয়, তবে শপথ সম্মান দিচ্ছে সেই পাতাগুলোকে, যা একজন মুমিন আজই খুলতে পারেন। সা'দী একে বলেছেন আল্লাহর নাজিল করা শ্রেষ্ঠ কিতাব। এমন কিতাবের হক শুধু একটা কপি ঘরে রাখায় আদায় হয় না। মুসহাফ দেখে হোক বা মুখস্থ থেকে, ধীরে পড়া আর আগের-পরের মানুষের খবরগুলো মনে বসতে দেওয়া, এটাই কুরতুবীর বর্ণিত ছবিতে মুমিনের অংশ: একই কুরআন, পৃথিবীতে পড়া হয় মুসহাফ থেকে, উপরে ফলক থেকে।"
          },
          {
            "en": "If the book is the record of deeds, the oath reaches into every ordinary day. In 17:13 each person is brought a book that he will meet spread open, and in al-Farra's reading some take it in the right hand and some in the left. Lines are being added now. Let that thought move a person to repent and to do good while the page is still being written, not to despair over what is already on it. Either way, a written thing has been sworn by, and what is written is, sooner or later, read.",
            "bn": "কিতাব যদি আমলনামা হয়, তবে শপথ ঢুকে পড়ে প্রতিটি সাধারণ দিনের ভেতরে। ১৭:১৩ আয়াতে প্রত্যেক মানুষের সামনে এমন কিতাব আনা হবে, যা সে খোলা অবস্থায় পাবে। ফাররার ব্যাখ্যায় কেউ তা নেবে ডান হাতে, কেউ বাঁ হাতে। লাইনগুলো এখনো যোগ হচ্ছে। এ ভাবনা যেন মানুষকে তওবার দিকে আর নেক আমলের দিকে ঠেলে দেয়, যতক্ষণ পাতা লেখা চলছে। যা আগেই লেখা হয়ে গেছে, তা নিয়ে নিরাশ হওয়ার জন্য নয়। যে অর্থই নিন, শপথ করা হয়েছে একটি লেখা জিনিসের। আর যা লেখা হয়, আগে হোক বা পরে, তা পড়া হয়ই।"
          }
        ]
      }
    ]
  },
  "52:4": {
    "sections": [
      {
        "h": {
          "en": "The Fourth of Six Oaths",
          "bn": "ছয় শপথের চতুর্থটি"
        },
        "p": [
          {
            "en": "Wa l-bayti l-ma'mur: and by the frequented House. The verse is two Arabic words, and it stands inside a chain. Surah at-Tur opens with six oaths in 52:1 to 52:6: the Mount, a Book inscribed, parchment unrolled, this House, the roof raised high and the swollen sea. Only after the sixth does the sworn statement come, in 52:7. This article stays with the House and leaves the other oaths, and the statement they lead to, to their own verses.",
            "bn": "ওয়াল বাইতিল মামুর: আর শপথ আবাদ ঘরের। আরবিতে আয়াতটি মাত্র দুটি শব্দ, তবে একা দাঁড়িয়ে নেই, আছে এক শিকলের ভেতরে। সূরা তূর শুরু হয়েছে ছয়টি শপথ দিয়ে, ৫২:১ থেকে ৫২:৬ পর্যন্ত: তূর পাহাড়, লিখিত কিতাব, খোলা পাতা, এই ঘর, সুউচ্চ ছাদ আর উত্তাল সমুদ্র। ষষ্ঠ শপথের পরে, ৫২:৭ আয়াতে, তবেই আসে সেই কথা, যার জন্য এত শপথ। এ লেখা থাকবে শুধু ঘরটিকে নিয়ে। বাকি শপথগুলো, আর সেগুলো যে কথায় গিয়ে পৌঁছায়, তার আলোচনা নিজ নিজ আয়াতে।"
          },
          {
            "en": "The commentators read the series as a whole before they read its parts. Ibn Kathir, in the abridged English, says Allah swears by His creation as a testimony to His great ability. The Muyassar gives the six in one sentence and places this House in the heaven, with noble angels who circle it constantly. That a created thing is sworn by tells the listener it is worth noticing. What the House is, the commentators answer in more than one way, and the article sets their answers side by side.",
            "bn": "তাফসীরকারেরা আগে গোটা সারিটা পড়েন, তারপর আলাদা অংশ। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে আছে: আল্লাহ তাঁর সৃষ্টির নামে শপথ করছেন, আর তা তাঁর মহাশক্তির সাক্ষ্য। মুয়াসসার ছয়টি শপথ একটি বাক্যেই বলে দেয়, আর এই ঘরকে রাখে আসমানে, যেখানে সম্মানিত ফেরেশতারা অবিরাম তার তাওয়াফ করেন। কোনো সৃষ্টির নামে শপথ মানেই শ্রোতাকে বলা: এটা খেয়াল করার মতো। ঘরটি আসলে কী, সে প্রশ্নের জবাব তাফসীরকারেরা দিয়েছেন একাধিকভাবে। এ লেখা সেই জবাবগুলো পাশাপাশি রাখবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Kept Alive by Its Visitors",
          "bn": "আগন্তুকের ভিড়ে আবাদ"
        },
        "p": [
          {
            "en": "The word that carries the verse is al-ma'mur. At-Tabari explains it in a single clause: the house that is kept alive by the great number of those who come to it, bi-kathrati ghashiyatihi. Al-Baghawi uses nearly the same words and adds its people: by the great number of visitors and dwellers. Al-Qurtubi says its 'umran, its being lived in, is the great number of angels who come to it. The quality sworn by is not size or beauty but use.",
            "bn": "আয়াতের ভার বইছে আল-মামুর শব্দটি। তাবারী এক বাক্যাংশে এর ব্যাখ্যা দেন: যে ঘর আবাদ থাকে আগন্তুকদের ভিড়ে, বি-কাসরাতি গাশিয়াতিহি। বাগাভী প্রায় একই কথা বলেন, সঙ্গে যোগ করেন বাসিন্দাদের কথা: আগন্তুক ও বাসিন্দাদের আধিক্যে আবাদ। কুরতুবী বলেন, এর উমরান, অর্থাৎ আবাদ থাকা, হলো সেখানে আসা অগণিত ফেরেশতা। যে গুণের নামে শপথ, তা আকার বা সৌন্দর্য নয়। তা হলো ঘরটির ব্যবহার।"
          },
          {
            "en": "That is worth sitting with. A house can be built well and stand empty; this one is named for the people inside it. The Bengali rendering beside the verse catches the same sense with a house abundantly inhabited. Whichever house is meant, every reading set out below keeps this much from the word itself: it is a place of worship that does not fall quiet, because those who come to it never stop coming.",
            "bn": "কথাটা একটু থেমে ভাবার মতো। সুন্দর করে বানানো ঘরও খালি পড়ে থাকতে পারে। কিন্তু এই ঘরের নামই হয়েছে তার ভেতরের মানুষদের দিয়ে। আয়াতের পাশের বাংলা অনুবাদেও একই ভাব ধরা আছে: বেশি বেশি আবাদকৃত ঘর। ঘরটি যেটাই হোক, নিচের প্রতিটি ব্যাখ্যা শব্দটি থেকে অন্তত এটুকু ধরে রাখে: এ এমন ইবাদতের জায়গা, যা কখনো নীরব হয় না। কারণ যারা আসে, তাদের আসা কখনো থামে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A House Facing the Ka'bah",
          "bn": "কাবার সোজাসুজি আসমানের ঘর"
        },
        "p": [
          {
            "en": "The first reading places the House in the heavens. At-Tabari gives it as his own gloss, with a careful hedge, fima dhukira, according to what has been mentioned: a house in the heaven in line with the Ka'bah on earth, entered every day by seventy thousand angels who never return to it. He says the people of interpretation said the like, then brings reports from 'Ali (RA) through several chains: a house in the heaven called ad-Durah, opposite the Ka'bah from above, whose sanctity in heaven is like that of the House on earth.",
            "bn": "প্রথম ব্যাখ্যা ঘরটিকে রাখে আসমানে। তাবারী এটা দেন নিজের ব্যাখ্যা হিসেবে, তবে সাবধানে, একটু দূরত্ব রেখে: ফীমা যুকিরা, অর্থাৎ যেমনটা উল্লেখ করা হয়েছে। তাঁর ভাষায়, এ আসমানের এক ঘর, পৃথিবীর কাবার সোজাসুজি, যেখানে প্রতিদিন সত্তর হাজার ফেরেশতা ঢোকেন আর কখনো ফিরে আসেন না। তিনি বলেন, ব্যাখ্যাকারেরাও এমনই বলেছেন। তারপর কয়েকটি সূত্রে আনেন আলী (রাঃ)-এর বর্ণনা: আসমানের এক ঘর, নাম দুরাহ, ওপর থেকে কাবার সোজাসুজি। আসমানে তার মর্যাদা পৃথিবীতে কাবার মর্যাদার মতো।"
          },
          {
            "en": "In some of those chains the questioner is Ibn al-Kawwa', and in one 'Ali calls it a masjid in the heaven. At-Tabari adds Ibn 'Abbas (RA) through al-'Awfi: a house facing the Throne, kept alive by the angels. 'Ikrimah says a house in heaven in line with the Ka'bah; Mujahid, a house in heaven called ad-Durah; Ibn Zayd, the house of Allah that is in heaven. Al-Baghawi folds these into a single gloss, adding that the angels circle it and pray in it. The Muyassar keeps the circling and the heaven.",
            "bn": "এর কয়েকটি সূত্রে প্রশ্নকারীর নাম ইবনুল কাওয়া, আর একটিতে আলী (রাঃ) একে বলেছেন আসমানের এক মসজিদ। তাবারী আরও আনেন আওফীর সূত্রে ইবন আব্বাস (রাঃ)-এর কথা: আরশের সামনাসামনি এক ঘর, ফেরেশতারা যাকে আবাদ রাখেন। ইকরিমা বলেন, আসমানের এক ঘর, কাবার সোজাসুজি। মুজাহিদ বলেন, আসমানের এক ঘর, নাম দুরাহ। ইবন যায়দ বলেন, আল্লাহর ঘর, যা আসমানে। বাগাভী এসব মিলিয়ে এক ব্যাখ্যা দেন, সঙ্গে যোগ করেন যে ফেরেশতারা এর তাওয়াফ করেন আর এতে নামাজ পড়েন। মুয়াসসার রাখে আসমান আর তাওয়াফের কথা।"
          },
          {
            "en": "As-Sa'di gives this as his first reading: the house above the seventh heaven, inhabited at all times by noble angels who worship their Lord there. Ibn Kathir draws the comparison out: the angels worship in it and circle it as the people of earth circle their Ka'bah, so that it is the Ka'bah of the people of the seventh heaven. He adds that every heaven has a house where its people worship, that the one in the nearest heaven is called Bayt al-'Izzah, and closes with: and Allah knows best.",
            "bn": "সা'দী এটাকেই প্রথম ব্যাখ্যা হিসেবে দেন: সপ্তম আসমানের ওপরের ঘর, যা সব সময় সম্মানিত ফেরেশতাদের দিয়ে আবাদ, তাঁরা সেখানে নিজেদের রবের ইবাদত করেন। ইবন কাসীর তুলনাটা খুলে বলেন। পৃথিবীর মানুষ যেমন নিজেদের কাবার তাওয়াফ করে, ফেরেশতারাও তেমনি এতে ইবাদত করেন আর এর তাওয়াফ করেন। তাই এ হলো সপ্তম আসমানবাসীদের কাবা। তিনি আরও বলেন, প্রতিটি আসমানেই একটি করে ঘর আছে, সে আসমানের বাসিন্দারা সেখানে ইবাদত করে। নিকটতম আসমানের ঘরটির নাম বাইতুল ইযযাহ। শেষে বলেন: আর আল্লাহই ভালো জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Heaven Holds It",
          "bn": "কোন আসমানে সেই ঘর"
        },
        "p": [
          {
            "en": "On where the House stands, the reports do not agree, and al-Qurtubi lays them out. 'Ali (RA) is reported as saying the sixth heaven, and at-Tabari has that wording through Shu'bah. Al-Qurtubi then says: it is said, the fourth, citing a version of the Malik ibn Sa'sa'ah narration that al-Mawardi mentioned. Al-Qushayri relates from Ibn 'Abbas (RA) that it is in the nearest heaven. Abu Bakr al-Anbari relates from 'Ali that it is above the seven heavens, beneath the Throne, and al-Mahdawi relates from Ibn 'Abbas: facing the Throne.",
            "bn": "ঘরটি ঠিক কোথায়, সে বিষয়ে বর্ণনাগুলো এক নয়, আর কুরতুবী সেগুলো সাজিয়ে দেখান। আলী (রাঃ) থেকে বর্ণিত, তা ষষ্ঠ আসমানে। তাবারীতে শু'বার সূত্রে এই শব্দই আছে। এরপর কুরতুবী বলেন: বলা হয়, চতুর্থ আসমানে। এর পক্ষে আনেন মালিক ইবন সা'সাআর বর্ণনার একটি রূপ, যা মাওয়ার্দী উল্লেখ করেছেন। কুশাইরী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, তা নিকটতম আসমানে। আবু বকর আল-আনবারী আলী (রাঃ) থেকে বর্ণনা করেন, তা সাতটি আসমানের ওপরে, আরশের নিচে। আর মাহদাভী ইবন আব্বাস (রাঃ) থেকে আনেন: আরশের সামনাসামনি।"
          },
          {
            "en": "The narration in the two Sahihs, taken up below, places it at the seventh heaven. Ibn Kathir follows it, and as-Sa'di speaks of the house above the seventh heaven. Al-Qurtubi also reports from Ibn 'Abbas that Allah has fifteen houses, seven in the heavens, seven in the earths, and the Ka'bah, all facing the Ka'bah. These are reports about the unseen, and the article goes no further than they go. It adds no description of its own, and it does not try to reconcile what the commentators themselves leave standing side by side.",
            "bn": "দুই সহীহ গ্রন্থের বর্ণনা, যা একটু পরে আসছে, ঘরটিকে রাখে সপ্তম আসমানে। ইবন কাসীর সেটাই অনুসরণ করেন, আর সা'দী বলেন সপ্তম আসমানের ওপরের ঘরের কথা। কুরতুবী ইবন আব্বাস (রাঃ) থেকে আরও বর্ণনা করেন: আসমান ও জমিনে আল্লাহর ১৫টি ঘর আছে। সাতটি আসমানে, সাতটি জমিনে, আর কাবা। সবগুলোই কাবার মুখোমুখি। এগুলো গায়েবের বিষয়ের বর্ণনা। এ লেখা এদের ছাড়িয়ে এক পা-ও যাবে না। নিজের থেকে কোনো বিবরণ জুড়বে না, আর তাফসীরকারেরা নিজেরাই যা পাশাপাশি রেখে গেছেন, তা মেলানোর চেষ্টাও করবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Seventy Thousand Who Never Return",
          "bn": "সত্তর হাজার, আর ফেরা নেই"
        },
        "p": [
          {
            "en": "The commentators attach a narration to this verse. Ibn Kathir says it is established in the two Sahihs, in the hadith of the Night Journey, after the ascent to the seventh heaven. At-Tabari brings it with his own chain from Qatadah, from Anas, from Malik ibn Sa'sa'ah; al-Qurtubi points to Sahih Muslim; Ma'arif al-Qur'an repeats it from Ibn Kathir. Al-Bukhari records it in his Sahih (3207) from Malik ibn Sa'sa'ah, inside the long account of the Prophet's ﷺ ascent through the heavens.",
            "bn": "তাফসীরকারেরা এ আয়াতের সঙ্গে একটি বর্ণনা যুক্ত করেছেন। ইবন কাসীর বলেন, দুই সহীহ গ্রন্থে মি'রাজের হাদিসে, সপ্তম আসমানে ওঠার পরের অংশে এটি প্রমাণিত। তাবারী নিজের সনদে আনেন কাতাদা থেকে, আনাস থেকে, মালিক ইবন সা'সাআ থেকে। কুরতুবী দেখান সহীহ মুসলিমের দিকে। মাআরিফুল কুরআন ইবন কাসীর থেকে কথাটি আবার বলে। ইমাম বুখারী তাঁর সহীহ গ্রন্থে (৩২০৭) মালিক ইবন সা'সাআ থেকে এটি বর্ণনা করেছেন, নবী ﷺ-এর আসমান পেরিয়ে ওঠার দীর্ঘ বিবরণের ভেতরে।"
          },
          {
            "en": "In al-Bukhari's wording, after the Prophet ﷺ meets Ibrahim (AS) in the seventh heaven: \"Then I was shown Al-Bait-al-Ma'mur. I asked Gabriel about it and he said, This is Al Bait-ul-Ma'mur where 70,000 angels perform prayers daily and when they leave they never return to it.\" Al-Bukhari placed it in his Sahih, and that is its grading here; nothing is added to it. The narration then moves on to the Lote Tree, which belongs to another verse and is not taken up here.",
            "bn": "বুখারীর ভাষায়, সপ্তম আসমানে ইবরাহীম (আঃ)-এর সঙ্গে সাক্ষাতের পর নবী ﷺ বলেন: \"তারপর আমার সামনে বাইতুল মামুর তুলে ধরা হলো। আমি জিবরীলকে এ সম্পর্কে জিজ্ঞেস করলাম। তিনি বললেন, এ হলো বাইতুল মামুর, যেখানে প্রতিদিন ৭০,০০০ ফেরেশতা নামাজ পড়েন, আর বেরিয়ে গেলে কখনো আর এতে ফিরে আসেন না।\" ইমাম বুখারী এটি তাঁর সহীহ গ্রন্থে রেখেছেন। এখানে এর মান সেটুকুই, তার বেশি কিছু জোড়া হয়নি। বর্ণনাটি এরপর সিদরাতুল মুনতাহার দিকে যায়। সে প্রসঙ্গ অন্য আয়াতের, এখানে আনা হলো না।"
          },
          {
            "en": "Sahih Muslim (162) has the same journey from Anas, and al-Qurtubi and Ibn Kathir both cite the detail it carries: in the seventh heaven the Prophet ﷺ found Ibrahim (AS) reclining with his back against the House, which seventy thousand angels enter every day and do not return to. Ibn Kathir finds a meaning in that posture. Ibrahim (AS) built the Ka'bah on earth, and the reward is of the same kind as the deed. Ma'arif al-Qur'an repeats the point: the reward fits his action.",
            "bn": "সহীহ মুসলিমে (১৬২) আনাস (রাঃ) থেকে একই সফরের বর্ণনা আছে। এতে যে খুঁটিনাটি আছে, কুরতুবী আর ইবন কাসীর দুজনেই তা উল্লেখ করেন: সপ্তম আসমানে নবী ﷺ ইবরাহীম (আঃ)-কে দেখলেন ঘরটিতে পিঠ ঠেকিয়ে বসে আছেন। সেই ঘরে প্রতিদিন সত্তর হাজার ফেরেশতা ঢোকেন, আর ফিরে আসেন না। ইবন কাসীর এই বসার ভঙ্গিতে একটা অর্থ খুঁজে পান। ইবরাহীম (আঃ) পৃথিবীতে কাবা নির্মাণ করেছিলেন, আর প্রতিদান হয় আমলের জাতেরই। মাআরিফুল কুরআনও একই কথা বলে: প্রতিদান তাঁর কাজের সঙ্গে মানানসই।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports Weighed With Care",
          "bn": "যে বর্ণনা সাবধানে ওজন করতে হয়"
        },
        "p": [
          {
            "en": "Not every report the commentators bring has the standing of al-Bukhari's. Qatadah says only: it was mentioned to us that the Prophet ﷺ asked his Companions whether they knew what al-Bayt al-Ma'mur was, and told them it is a masjid in the heaven in line with the Ka'bah, which would fall upon it if it fell. Qatadah names no chain back to the Prophet ﷺ, and at-Tabari and Ibn Kathir give it no grading. The sayings of 'Ali and Ibn 'Abbas above are likewise their own words, not graded hadith.",
            "bn": "তাফসীরকারেরা যত বর্ণনা আনেন, সবগুলোর মান বুখারীর বর্ণনার মতো নয়। কাতাদা শুধু বলেন: আমাদের কাছে উল্লেখ করা হয়েছে যে, নবী ﷺ সাহাবীদের জিজ্ঞেস করেছিলেন, তাঁরা কি জানেন বাইতুল মামুর কী। তারপর বলেছিলেন, এ আসমানের এক মসজিদ, কাবার সোজাসুজি, পড়ে গেলে কাবার ওপরেই পড়ত। কাতাদা নবী ﷺ পর্যন্ত কোনো সূত্র উল্লেখ করেননি, আর তাবারী বা ইবন কাসীরও এর কোনো মান বলেননি। ওপরে আলী (রাঃ) আর ইবন আব্বাস (রাঃ)-এর যে কথাগুলো এসেছে, সেগুলোও তাঁদের নিজেদের উক্তি, মান যাচাই করা কোনো হাদিস নয়।"
          },
          {
            "en": "Ibn Kathir cites through Ibn Abi Hatim a longer narration attributed to Abu Hurayrah and then rejects it himself: very strange, narrated by Rawh ibn Janah alone, and denied by hadith masters including al-Juzajani, al-'Uqayli and al-Hakim, who said it has no basis. Its contents are not repeated here. A report from ad-Dahhak, that the visitors are angels called al-jinn from the tribe of Iblis, comes in at-Tabari introduced by ad-Dahhak himself with they claim, and in Ibn Kathir as something ad-Dahhak claimed, closed with Allah knows best. It is noted and left there.",
            "bn": "ইবন কাসীর ইবন আবী হাতিমের সূত্রে আবু হুরায়রা (রাঃ)-এর নামে একটি দীর্ঘ বর্ণনা আনেন, তারপর নিজেই তা প্রত্যাখ্যান করেন। তাঁর ভাষায়, এটি খুবই অদ্ভুত, রাওহ ইবন জানাহ এককভাবে এটি বর্ণনা করেছেন। জাওযাজানী, উকাইলী আর হাকিমসহ হাদিসের কয়েকজন হাফিয এটিকে অগ্রহণযোগ্য বলেছেন। হাকিম বলেছেন, এর কোনো ভিত্তি নেই। তাই এর বিষয়বস্তু এখানে আনা হলো না। যাহহাক থেকে একটি বর্ণনা আছে যে, ঘরটির আগন্তুকেরা ইবলীসের গোত্রের ফেরেশতা, যাদের বলা হয় জিন। তাবারীর বর্ণনায় যাহহাক নিজেই কথাটি শুরু করেন 'তারা দাবি করে' বলে। ইবন কাসীর একে যাহহাকের দাবি বলে উল্লেখ করেন, আর শেষে জুড়ে দেন 'আল্লাহই ভালো জানেন'। কথাটি শুধু উল্লেখ করা হলো, এর বেশি কিছু নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Or the Sacred House Below",
          "bn": "নাকি জমিনের পবিত্র ঘর"
        },
        "p": [
          {
            "en": "A second reading brings the House down to earth. Al-Qurtubi reports from al-Hasan that al-Bayt al-Ma'mur is the Ka'bah, the Sacred House, which is frequented by people. Allah, he says, fills it every year with six hundred thousand, and if people fall short of that, Allah completes the number with angels; and it is the first house Allah set down for worship on earth. Al-Qurtubi gives this as al-Hasan's saying, without a chain, and the article reports it as that and as nothing more.",
            "bn": "দ্বিতীয় ব্যাখ্যা ঘরটিকে নামিয়ে আনে জমিনে। কুরতুবী হাসান থেকে বর্ণনা করেন: বাইতুল মামুর হলো কাবা, বাইতুল হারাম, মানুষের আসা-যাওয়ায় যা আবাদ। তাঁর কথায়, আল্লাহ প্রতি বছর একে ৬ লাখ মানুষ দিয়ে ভরে দেন। মানুষ সে সংখ্যায় না পৌঁছালে আল্লাহ ফেরেশতা দিয়ে সংখ্যা পূরণ করেন। আর এটিই পৃথিবীতে ইবাদতের জন্য আল্লাহর স্থাপিত প্রথম ঘর। কুরতুবী এটি হাসানের উক্তি হিসেবে আনেন, কোনো সনদ ছাড়া। এ লেখাও একে সেভাবেই উল্লেখ করছে, এর বেশি কিছু হিসেবে নয়।"
          },
          {
            "en": "As-Sa'di introduces the same identification with it is said: the Sacred House of Allah, frequented at every hour by those who circle it, pray and remember Allah, and by those who come for Hajj and 'Umrah. He sets beside it Allah's oath by this secure city in 95:3. It is fitting, he says, that Allah should swear by the best house on earth, the goal of Hajj, built by Ibrahim and Isma'il (AS), which Allah made a place of return for people and a place of safety, in the words of 2:125.",
            "bn": "সা'দী একই ব্যাখ্যা আনেন 'বলা হয়' দিয়ে: এ হলো আল্লাহর পবিত্র ঘর, যা সব সময় আবাদ থাকে তাওয়াফকারী, নামাজি আর জিকিরকারীদের দিয়ে, আর হজ ও উমরার জন্য আসা কাফেলায়। এর পাশে তিনি রাখেন ৯৫:৩ আয়াতে এই নিরাপদ নগরীর নামে আল্লাহর শপথ। তাঁর মতে, জমিনের শ্রেষ্ঠ ঘরের নামে আল্লাহর শপথ করাটাই মানানসই। এ ঘরই হজের লক্ষ্য, ইবরাহীম ও ইসমাঈল (আঃ) এটি বানিয়েছিলেন। ২:১২৫ আয়াতের ভাষায়, আল্লাহ একে বানিয়েছেন মানুষের বারবার ফিরে আসার জায়গা আর নিরাপদ আশ্রয়।"
          },
          {
            "en": "Al-Qurtubi also reports ar-Rabi' ibn Anas, who joins the two readings: the House stood on earth at the place of the Ka'bah in the time of Adam (AS), was raised in the time of Nuh (AS) when the waters rose, and was set opposite in the nearest heaven; later Allah showed Ibrahim (AS) the place of the House, and al-Qurtubi quotes 22:26. This too comes without a chain. So the House is a house in the heavens, or the Ka'bah, or the one raised from the other; the article names who held each and chooses none.",
            "bn": "কুরতুবী রাবী ইবন আনাসের একটি বর্ণনাও আনেন, যা দুই ব্যাখ্যাকে জুড়ে দেয়। তাঁর কথায়, আদম (আঃ)-এর যুগে ঘরটি ছিল জমিনে, কাবার জায়গায়। নূহ (আঃ)-এর যুগে পানি যখন উঠে এল, তখন একে তুলে নিয়ে নিকটতম আসমানে কাবার সোজাসুজি রাখা হলো। পরে আল্লাহ ইবরাহীম (আঃ)-কে ঘরের জায়গাটি দেখিয়ে দেন, আর কুরতুবী এখানে ২২:২৬ উদ্ধৃত করেন। এটিও সনদ ছাড়া এসেছে। তাহলে ঘরটি আসমানের এক ঘর, নাকি কাবা, নাকি এক থেকে তুলে নেওয়া অন্যটি। কে কোন মত দিয়েছেন, এ লেখা তা জানাল, কোনোটিকে বেছে নিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Taking a Turn in Worship",
          "bn": "ইবাদতের কাতারে নিজের পালা"
        },
        "p": [
          {
            "en": "Set aside, for a moment, the question of which house is meant, and look at what the oath puts before the listener: worship that does not stop. In the narration al-Bukhari records, each day's seventy thousand enter and do not come back; Ma'arif al-Qur'an explains that new angels take their turn each day. In the reading of al-Hasan and as-Sa'di, the Ka'bah is never without people circling and praying. Either way, the House is defined by those who come to it, and each of them comes in turn.",
            "bn": "কোন ঘর উদ্দেশ্য, সে প্রশ্ন একটু সরিয়ে রাখুন। দেখুন, শপথটি শ্রোতার সামনে কী রাখছে: এমন ইবাদত, যা থামে না। বুখারীর বর্ণনায় প্রতিদিনের সত্তর হাজার ফেরেশতা ঢোকেন, আর ফিরে আসেন না। মাআরিফুল কুরআন ব্যাখ্যা করে, প্রতিদিন নতুন ফেরেশতারা পালা করে আসেন। হাসান আর সা'দীর ব্যাখ্যায় কাবা কখনো তাওয়াফকারী আর নামাজি ছাড়া থাকে না। যেভাবেই দেখি, ঘরটির পরিচয় তাকে ঘিরে আসা মানুষদের দিয়ে। আর তাদের প্রত্যেকে আসে নিজের পালায়।"
          },
          {
            "en": "That can change how a believer walks into a prayer. The worship of Allah was going on before any of us arrived and will go on after us; a prayer is a turn taken inside it, not a performance staged alone. A neighbourhood masjid, or a corner of a home where the Qur'an is read, is kept alive in the same way the word ma'mur describes: by people who keep coming back to it. The honest question is whether the places of prayer in my own life are.",
            "bn": "এ কথা মনে রাখলে একজন মুমিনের নামাজে দাঁড়ানোটাই বদলে যেতে পারে। আমাদের কেউ আসার আগেও আল্লাহর ইবাদত চলছিল, আমরা চলে গেলেও চলবে। নামাজ তাই একা মঞ্চে দাঁড়ানো কোনো প্রদর্শনী নয়, ওই চলমান ইবাদতের ভেতরে নিজের পালা নেওয়া। পাড়ার মসজিদ, কিংবা ঘরের যে কোণে কুরআন পড়া হয়, সেগুলোও আবাদ থাকে মামুর শব্দের সেই অর্থেই: বারবার ফিরে আসা মানুষদের দিয়ে। সত্যিকারের প্রশ্নটা তাই নিজের কাছে: আমার জীবনের নামাজের জায়গাগুলো কি তেমন আবাদ?"
          },
          {
            "en": "The verse itself is an oath, not a command, and the article draws no ruling from it. What the oath leads to is stated in 52:7, and its weight belongs to that verse. What 52:4 leaves with the reader is a picture: a house that is never empty, named among the signs Allah swears by, and filled by those who come to it in turn. Beside that picture sits a quiet question about one's own prayer, and whether it is a turn taken, or a turn let pass.",
            "bn": "আয়াতটি নিজে শপথ, কোনো আদেশ নয়। এ লেখা এ থেকে কোনো বিধানও বের করছে না। শপথ যে কথার দিকে নিয়ে যায়, তা এসেছে ৫২:৭ আয়াতে, আর তার ভার সেই আয়াতেরই। ৫২:৪ পাঠকের হাতে রেখে যায় একটা ছবি: এক ঘর, যা কখনো খালি থাকে না। আল্লাহ যেসব নিদর্শনের নামে শপথ করেছেন, এ ঘর তার একটি, আর পালা করে আসা আগন্তুকে তা সব সময় ভরা। সেই ছবির পাশে থাকে নিজের নামাজ নিয়ে এক নীরব প্রশ্ন: আমি কি আমার পালাটা নিচ্ছি, নাকি তা পেরিয়ে যেতে দিচ্ছি?"
          }
        ]
      }
    ]
  },
  "52:6": {
    "sections": [
      {
        "h": {
          "en": "The Sea Closes the Oaths",
          "bn": "শপথের সারি থামে সমুদ্রে"
        },
        "p": [
          {
            "en": "Wa l-bahri l-masjur: and by the sea, masjur. The verse is two Arabic words, and it closes the run of oaths that opens Surah at-Tur in 52:1 to 52:6. The sea is the sixth thing sworn by, and the sworn statement itself follows in 52:7. This article leaves that statement, and the earlier oaths, to their own verses. Its subject is one adjective. Masjur is a passive participle, and nearly everything the commentators say about this verse is an argument over what has been, or will be, done to the sea.",
            "bn": "ওয়াল বাহরিল মাসজূর: আর শপথ সমুদ্রের, যা মাসজূর। আরবিতে আয়াতটি মাত্র দুই শব্দের। সূরা তূরের শুরুতে ৫২:১ থেকে ৫২:৬ পর্যন্ত যে শপথের সারি, এ আয়াতে তা শেষ হয়। সমুদ্র এখানে ষষ্ঠ শপথ। যে কথার জন্য এত শপথ, তা আসে পরের আয়াতে, ৫২:৭-এ। সে কথা আর আগের শপথগুলো তাদের নিজ নিজ আয়াতের জন্য রইল। এ লেখার বিষয় একটিমাত্র বিশেষণ। মাসজূর কর্মবাচ্য বিশেষণ, অর্থাৎ সমুদ্রের সঙ্গে কিছু একটা করা হয়েছে বা হবে। তাফসীরকারদের প্রায় সব আলোচনা এই প্রশ্ন ঘিরেই: কী করা হয়েছে?"
          },
          {
            "en": "Ma'arif al-Qur'an explains that the participle comes from sajr, a word used in several different senses, one of which is to kindle with fire. At-Tabari, weighing those senses, names the two he counts as most common: kindling, as when one says sajartu t-tannur, I fired the oven, and filling. The Muyassar, which gives all six oaths in a single sentence, glosses the phrase plainly as the sea filled with water. The longer commentaries set several senses side by side, and they do not agree on which one the verse intends.",
            "bn": "মাআরিফুল কুরআন জানায়, শব্দটি এসেছে সাজর থেকে। সাজর কয়েকটি ভিন্ন অর্থে ব্যবহৃত হয়, তার একটি আগুন জ্বালানো। তাবারী অর্থগুলো ওজন করে দুটিকে সবচেয়ে প্রচলিত বলে চিহ্নিত করেন। একটি জ্বালানো, যেমন আরবরা বলে সাজারতুত তান্নূর, অর্থাৎ চুলা গরম করলাম। অন্যটি ভরে দেওয়া। মুয়াসসার ছয়টি শপথ এক বাক্যে বলে দেয়, আর এ অংশের সোজা অর্থ করে: পানিতে ভরা সমুদ্র। বড় তাফসীরগুলো কয়েকটি অর্থ পাশাপাশি রাখে। আয়াতে কোন অর্থটি উদ্দেশ্য, তা নিয়ে তারা একমত নন।"
          }
        ]
      },
      {
        "h": {
          "en": "This Sea, or One Above",
          "bn": "এই সমুদ্র, নাকি আরশের নিচের"
        },
        "p": [
          {
            "en": "Before the adjective, the noun. Ibn Kathir says the majority hold that it is this sea, the sea of the earth. Against that he reports from ar-Rabi' ibn Anas that it is the water beneath the Throne, from which Allah sends down the rain that brings bodies back to life in their graves on the day of their return. At-Tabari records the same identification under it was said: a sea in the heaven beneath the Throne, through chains to 'Ali (RA), to 'Abdullah ibn 'Amr (RA) and to Abu Salih.",
            "bn": "বিশেষণের আগে বিশেষ্য। ইবন কাসীর বলেন, অধিকাংশের মতে এটি এই সমুদ্র, পৃথিবীর সমুদ্র। এর বিপরীতে তিনি রাবী' ইবন আনাস থেকে বর্ণনা করেন: এ হলো আরশের নিচের পানি। সেখান থেকেই আল্লাহ সেই বৃষ্টি নামাবেন, যা পুনরুত্থানের দিন কবরের দেহগুলোকে জীবিত করবে। তাবারী 'বলা হয়েছে' কথাটি দিয়ে একই মত আনেন: আসমানে আরশের নিচে একটি সমুদ্র। এর সনদ গেছে আলী (রাঃ), আবদুল্লাহ ইবন আমর (রাঃ) এবং আবূ সালিহ পর্যন্ত।"
          },
          {
            "en": "Al-Baghawi gives the fullest form, through ad-Dahhak from an-Nazzal ibn Sabra from 'Ali (RA): a sea beneath the Throne, its depth like the span from the seven heavens to the seven earths, holding a thick water called the sea of life. From it the servants are rained upon for forty mornings after the first blast, and they sprout in their graves. Al-Qurtubi relates a similar account from 'Ali (RA) and from 'Ikrima. Oddly, al-Qurtubi and al-Baghawi give ar-Rabi' a different saying altogether, which comes up below; the article reports each ascription as its book gives it.",
            "bn": "বাগাভী সবচেয়ে বিস্তারিত রূপটি আনেন, দাহহাক থেকে, তিনি নাযযাল ইবন সাবরা থেকে, তিনি আলী (রাঃ) থেকে। আরশের নিচে এক সমুদ্র, তার গভীরতা সাতটি আসমান থেকে সাতটি জমিন পর্যন্ত দূরত্বের মতো। তাতে আছে ঘন পানি, যার নাম বাহরুল হায়াওয়ান, জীবনের সমুদ্র। প্রথম ফুঁৎকারের পর চল্লিশ দিন ধরে সেখান থেকে বান্দাদের ওপর বৃষ্টি হবে, আর তারা কবর থেকে গজিয়ে উঠবে। কুরতুবী আলী (রাঃ) ও ইকরিমা থেকে প্রায় একই কথা আনেন। মজার ব্যাপার, কুরতুবী ও বাগাভী রাবী'র নামে সম্পূর্ণ ভিন্ন একটি কথা বলেন, যা সামনে আসছে। কোন কথা কার, তা প্রতিটি বই যেভাবে বলে, এ লেখাও সেভাবেই রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fired Like an Oven",
          "bn": "চুলার মতো উত্তপ্ত"
        },
        "p": [
          {
            "en": "The first sense is kindled. At-Tabari opens by saying the people of interpretation differed, and that some said al-mawqad, the sea set alight and heated. He gives it from Mujahid and from Ibn Zayd, who recited 81:6, wa idha l-biharu sujjirat, and said: they were set alight. Shamir ibn 'Atiyya likened it to an oven that is masjur. Al-Qurtubi adds ad-Dahhak, Muhammad ibn Ka'b and al-Akhfash, notes that a stoking iron is called a misjar, and cites 81:6 as the evidence for this reading.",
            "bn": "প্রথম অর্থ: প্রজ্বলিত। তাবারী শুরুতেই বলেন, ব্যাখ্যাকারেরা এখানে মতভেদ করেছেন। কেউ বলেছেন আল-মাওকাদ, অর্থাৎ আগুন ধরানো, উত্তপ্ত সমুদ্র। এ মত তিনি আনেন মুজাহিদ ও ইবন যায়দ থেকে। ইবন যায়দ ৮১:৬ পাঠ করেন, ওয়া ইযাল বিহারু সুজ্জিরাত, তারপর বলেন: অর্থাৎ জ্বালিয়ে দেওয়া হবে। শামির ইবন আতিয়্যা একে তুলনা করেছেন মাসজূর চুলার সঙ্গে। কুরতুবী এ তালিকায় দাহহাক, মুহাম্মাদ ইবন কা'ব ও আখফাশকে যোগ করেন। তিনি জানান, আগুন খোঁচানোর লোহাকে আরবিতে মিসজার বলে। আর এ ব্যাখ্যার দলিল হিসেবে তিনিও ৮১:৬ উল্লেখ করেন।"
          },
          {
            "en": "Ibn Kathir spells out what the kindling means: the sea will be set alight on the Day of Resurrection, as in 81:6, and become a blazing fire surrounding the people at the standing. He says Sa'id ibn al-Musayyib relates this from 'Ali (RA), that it is reported from Ibn 'Abbas (RA), and that Sa'id ibn Jubayr, Mujahid and 'Abdullah ibn 'Ubayd ibn 'Umayr hold it. Al-Baghawi names Muhammad ibn Ka'b al-Qurazi and ad-Dahhak, calls it the view of Ibn 'Abbas (RA), and relays without a chain that Allah will turn every sea to fire on that Day, added to the fire of Jahannam.",
            "bn": "জ্বালানোর অর্থ কী, ইবন কাসীর তা খুলে বলেন। কিয়ামতের দিন সমুদ্রে আগুন ধরানো হবে, যেমন ৮১:৬-এ এসেছে। তখন তা দাউদাউ আগুন হয়ে হাশরের ময়দানে দাঁড়ানো মানুষদের ঘিরে ফেলবে। তিনি জানান, সাঈদ ইবনুল মুসাইয়িব এ কথা আলী (রাঃ) থেকে বর্ণনা করেছেন, ইবন আব্বাস (রাঃ) থেকেও এটি বর্ণিত। সাঈদ ইবন জুবাইর, মুজাহিদ ও আবদুল্লাহ ইবন উবাইদ ইবন উমাইরও এ মতের। বাগাভী নাম নেন মুহাম্মাদ ইবন কা'ব কুরাযী ও দাহহাকের, আর একে ইবন আব্বাস (রাঃ)-এর মত বলেন। সনদ ছাড়া তিনি এ কথাও আনেন যে সেদিন আল্লাহ সব সমুদ্রকে আগুন বানিয়ে জাহান্নামের আগুনে যোগ করবেন।"
          },
          {
            "en": "At-Tabari and al-Qurtubi both carry an exchange through Sa'id ibn al-Musayyib. 'Ali (RA) asked a Jewish man where Jahannam was. The man answered: the sea. 'Ali (RA) said he could only think him truthful, and recited this verse and 81:6. On this reading the oath looks forward: the water that now carries ships and feeds the coasts will one day be turned into part of the Day's punishment.",
            "bn": "তাবারী ও কুরতুবী দুজনেই সাঈদ ইবনুল মুসাইয়িবের সূত্রে একটি কথোপকথন আনেন। আলী (রাঃ) এক ইহুদি লোককে জিজ্ঞেস করলেন, জাহান্নাম কোথায়? লোকটি বলল: সমুদ্র। আলী (রাঃ) বললেন, আমি তাকে সত্যবাদীই মনে করি। তারপর তিনি এ আয়াত আর ৮১:৬ পাঠ করলেন। এ অর্থে শপথটি সামনের দিকে তাকায়। যে পানি আজ জাহাজ বয়ে নেয়, উপকূলের মানুষকে খাওয়ায়, সেদিন তা হয়ে যাবে আযাবেরই অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Brimming at Every Hour",
          "bn": "সব সময় কানায় কানায়"
        },
        "p": [
          {
            "en": "The second sense is filled. At-Tabari reports that others said al-mamlu', the filled, and gives Qatada's word for it: al-mumtali', the full. Al-Baghawi credits the same reading to Mujahid and al-Kalbi and supplies the idiom behind it: sajartu l-ina', I filled the vessel. So Mujahid stands on both sides of the dispute: at-Tabari's chain has him say kindled, while al-Baghawi lists him under filled. The books give the names that way, and this article does not try to settle which of the two was his.",
            "bn": "দ্বিতীয় অর্থ: ভরা। তাবারী জানান, অন্যরা বলেছেন আল-মামলূ', অর্থাৎ পূর্ণ। এর পক্ষে তিনি আনেন কাতাদার শব্দ: আল-মুমতালি', ভরাট। বাগাভী একই অর্থ মুজাহিদ ও কালবীর নামে বলেন, আর এর পেছনের আরবি বাগধারাটিও দেন: সাজারতুল ইনা, অর্থাৎ পাত্রটা ভরে দিলাম। ফলে মুজাহিদকে দেখা যায় মতভেদের দুই পক্ষেই। তাবারীর সনদে তিনি বলেন প্রজ্বলিত, আর বাগাভীর তালিকায় তিনি ভরা অর্থের পক্ষে। বইগুলো নাম যেভাবে দিয়েছে, এ লেখা সেভাবেই রাখছে। কোনটি আসলে তাঁর মত, সে মীমাংসায় যাচ্ছে না।"
          },
          {
            "en": "At-Tabari then gives his own preference: the soundest view, to him, is the sea filled, its water gathered together. His reason is an argument from meaning. The most common senses of sajr are kindling and filling, and he quotes lines by Labid and by an-Namir ibn Tawlab for masjura in the sense of full; al-Qurtubi reads an-Namir's line as a wild goat looking down on a brimming spring. The sea is not kindled today, at-Tabari reasons, yet Allah calls it masjur. So one description falls away and the other holds, since the sea is full at every time.",
            "bn": "এরপর তাবারী নিজের পছন্দ জানান। তাঁর মতে সবচেয়ে সঠিক কথা হলো: পানিতে ভরা সমুদ্র, যার পানি একসঙ্গে জমা হয়ে আছে। তাঁর যুক্তি শব্দের অর্থ থেকে। সাজরের সবচেয়ে প্রচলিত অর্থ দুটি, জ্বালানো আর ভরা। ভরা অর্থে মাসজূরা শব্দের প্রমাণ হিসেবে তিনি লাবীদ ও নামির ইবন তাওলাবের কবিতা উদ্ধৃত করেন। কুরতুবী নামিরের পঙক্তিটির অর্থ করেন এভাবে: এক বুনো ছাগল উঁচু থেকে টইটম্বুর এক ঝরনার দিকে তাকিয়ে আছে। তাবারীর যুক্তি হলো, সমুদ্র আজ জ্বলছে না, অথচ আল্লাহ একে মাসজূর বলেছেন। তাই একটি বিশেষণ বাদ পড়ে, অন্যটি টিকে থাকে, কারণ সমুদ্র সব সময়ই ভরা।"
          },
          {
            "en": "Ibn Kathir records that Ibn Jarir chose this and repeats his reasoning: the sea is not lit now, so it is filled. Ma'arif al-Qur'an, drawing on Ibn Kathir, notes that Qatada and others read filled, and adds that Maulana Ashraf Thanawi adopted it. Al-Qurtubi offers a bridge between the two senses: a sea filled might be filled with fire, which would bring this view back to the first. The Muyassar and as-Sa'di both open with filled. The disagreement stands, with at-Tabari's argument on one side and the reports that cite 81:6 on the other.",
            "bn": "ইবন কাসীর জানান, ইবন জারীর তাবারী এ মতটিই বেছে নিয়েছেন, আর তাঁর যুক্তিও উদ্ধৃত করেন: সমুদ্রে এখন আগুন নেই, তাই এর অর্থ ভরা। মাআরিফুল কুরআন ইবন কাসীরের বরাতে বলে, কাতাদা ও অন্যরা ভরা অর্থ নিয়েছেন। সঙ্গে যোগ করে, মাওলানা আশরাফ আলী থানভী (রহঃ)ও এ অর্থ গ্রহণ করেছেন। কুরতুবী দুই অর্থের মাঝে একটা সেতু দেখান। ভরা সমুদ্র আগুনেও ভরা হতে পারে, তাহলে এ মত প্রথম মতের কাছেই ফিরে যায়। মুয়াসসার ও সা'দী দুজনেই শুরু করেন ভরা অর্থ দিয়ে। তবু মতভেদ থেকেই যায়: এক দিকে তাবারীর যুক্তি, অন্য দিকে ৮১:৬ টেনে আনা বর্ণনাগুলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Drained, Mixed or Let Loose",
          "bn": "শুকনো, মিশ্রিত, নাকি ছেড়ে দেওয়া"
        },
        "p": [
          {
            "en": "Some read masjur in the opposite direction: empty. At-Tabari gives Ibn 'Abbas (RA), through the chain of Muhammad ibn Sa'd from his forebears: its sajr is when its water goes and it is burst open. Al-Qurtubi gives the same gloss, the sea whose water has gone, from Ibn 'Abbas (RA) and Abu l-'Aliya, and al-Baghawi credits al-Hasan, Qatada and Abu l-'Aliya with the dry sea whose water has drained away. Qatada, then, also appears on two sides: filled in at-Tabari, dried up in al-Baghawi. The article records both and picks neither.",
            "bn": "কেউ কেউ মাসজূরকে পড়েছেন একেবারে উল্টো দিকে: খালি। তাবারী মুহাম্মাদ ইবন সা'দের পারিবারিক সনদে ইবন আব্বাস (রাঃ) থেকে আনেন: সমুদ্রের সাজর হলো যখন তার পানি চলে যায় আর তা ফেটে বেরিয়ে পড়ে। কুরতুবী ইবন আব্বাস (রাঃ) ও আবুল আলিয়া থেকে একই ব্যাখ্যা দেন: যে সমুদ্রের পানি চলে গেছে। বাগাভী হাসান, কাতাদা ও আবুল আলিয়ার নামে বলেন: শুকনো সমুদ্র, যার পানি নিঃশেষ হয়ে গেছে। তাহলে কাতাদাকেও দুই পক্ষে পাওয়া যায়। তাবারীতে তিনি ভরা অর্থের পক্ষে, বাগাভীতে শুকনো অর্থের পক্ষে। এ লেখা দুটোই উল্লেখ করে, কোনোটিকে বেছে নেয় না।"
          },
          {
            "en": "The support for empty is a line of everyday speech. Ibn Kathir, through al-Asma'i, Abu 'Amr ibn al-'Ala' and the poet Dhu r-Rumma, reports from Ibn 'Abbas (RA) that a slave girl went out to draw water, came back and said: the basin is masjur, meaning empty. Al-Qurtubi tells it too, adding Ibn Abi Dawud's remark that Dhu r-Rumma has no hadith but this one. He also lists al-mafjur, burst open, citing 82:3: the earth drinks the seas in until no water is left in them.",
            "bn": "খালি অর্থের পক্ষে প্রমাণ এসেছে মানুষের মুখের সাধারণ এক কথা থেকে। ইবন কাসীর আসমাঈ, আবূ আমর ইবনুল আলা ও কবি যুর রুম্মার সূত্রে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন। এক দাসী পানি আনতে গেল, ফিরে এসে বলল: হাউজটা মাসজূর। অর্থাৎ খালি। কুরতুবীও ঘটনাটি আনেন, সঙ্গে ইবন আবী দাউদের মন্তব্য: যুর রুম্মার বর্ণিত হাদীস এই একটিই। কুরতুবী আরেকটি অর্থও তালিকায় রাখেন, আল-মাফজূর, অর্থাৎ ফেটে বেরোনো। দলিল হিসেবে আনেন ৮২:৩, আর ব্যাখ্যা দেন: মাটি সমুদ্রগুলোকে শুষে নেবে, শেষে তাতে আর পানি থাকবে না।"
          },
          {
            "en": "Other glosses are briefer. Ar-Rabi' ibn Anas, in al-Qurtubi and al-Baghawi, said the masjur sea is the sea where fresh water mixes with salt. Ibn Kathir gives al-'Ala' ibn Badr: the sea is called masjur because its water is not drunk and no crop is watered from it, and so it will be with the seas on the Day. From Sa'id ibn Jubayr he gives al-mursal, the sea let loose. These stand in the books as single voices, listed without the argument that at-Tabari builds for filled or the verse-citing that supports kindled.",
            "bn": "আরও কিছু ব্যাখ্যা আছে, সেগুলো সংক্ষিপ্ত। কুরতুবী ও বাগাভীর বর্ণনায় রাবী' ইবন আনাস বলেছেন: মাসজূর সমুদ্র হলো যেখানে মিঠা পানি লোনা পানির সঙ্গে মিশে যায়। ইবন কাসীর আনেন আলা ইবন বদরের কথা। সমুদ্রকে মাসজূর বলা হয়েছে কারণ এর পানি পান করা যায় না, এ দিয়ে ফসলেও সেচ হয় না। কিয়ামতের দিন সব সমুদ্রের অবস্থা এমনই হবে। সাঈদ ইবন জুবাইর থেকে তিনি আনেন আল-মুরসাল, অর্থাৎ ছেড়ে দেওয়া সমুদ্র। বইগুলোতে এগুলো একক কণ্ঠ হিসেবে আছে। ভরা অর্থের পক্ষে তাবারী যে যুক্তি গড়েছেন, বা প্রজ্বলিত অর্থের পক্ষে যে আয়াত টানা হয়েছে, এগুলোর পেছনে তেমন কিছু নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Held Back From the Land",
          "bn": "স্থলভাগ থেকে আটকে রাখা"
        },
        "p": [
          {
            "en": "The last sense is held back. At-Tabari and al-Qurtubi give it from Ibn 'Abbas (RA) through 'Ali ibn Abi Talha: al-mahbus, the confined. Ibn Kathir explains it as the sea withheld and restrained from the land, so that it does not cover the land and drown its people, and says as-Suddi and others hold it. As-Sa'di joins this sense to filling. The sea is full of water, he writes, and Allah has held it and kept it from spilling over the face of the earth, although its nature would be to cover it.",
            "bn": "শেষ অর্থ: আটকে রাখা। তাবারী ও কুরতুবী আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) থেকে আনেন: আল-মাহবূস, অর্থাৎ আবদ্ধ। ইবন কাসীর এর ব্যাখ্যা দেন এভাবে: যে সমুদ্রকে স্থলভাগ থেকে ঠেকিয়ে রাখা হয়েছে, যাতে তা জমিন ঢেকে দিয়ে তার বাসিন্দাদের ডুবিয়ে না দেয়। তিনি জানান, সুদ্দী ও অন্যরাও এ মতের। সা'দী এ অর্থকে ভরা অর্থের সঙ্গে জুড়ে দেন। তিনি লেখেন, সমুদ্র পানিতে পূর্ণ, আর আল্লাহ তাকে ধরে রেখেছেন, জমিনের ওপর উপচে পড়তে দেননি। অথচ তার স্বভাবই ছিল জমিনকে ঢেকে ফেলা।"
          },
          {
            "en": "His reason is mercy with a purpose: Allah's wisdom required that the sea be kept from running and overflowing, so that every kind of creature on the land could live. Ibn Kathir adds that a narration in Imam Ahmad's Musnad, raised to the Prophet ﷺ through 'Umar (RA), points to this reading. Its chain is weighed below, and since it could not be checked against its collection for this article, its wording is not quoted here.",
            "bn": "এর কারণ হিসেবে সা'দী বলেন রহমতের কথা, যার পেছনে উদ্দেশ্য আছে। আল্লাহর হিকমত চেয়েছে যে সমুদ্র গড়িয়ে উপচে না পড়ুক, যাতে স্থলভাগের সব রকম প্রাণী বেঁচে থাকতে পারে। ইবন কাসীর যোগ করেন, ইমাম আহমাদের মুসনাদে উমর (রাঃ)-এর সূত্রে নবী ﷺ পর্যন্ত পৌঁছানো একটি বর্ণনা এ অর্থের দিকে ইঙ্গিত করে। এর সনদের আলোচনা নিচে আছে। এই লেখার জন্য বর্ণনাটি তার মূল সংকলনে মিলিয়ে দেখা যায়নি, তাই এর শব্দ এখানে উদ্ধৃত করা হলো না।"
          },
          {
            "en": "Ibn Kathir gives a second route through al-Isma'ili, in which the shaykh describes a night alone on watch when the sea seemed to rise level with the mountain tops, again and again, while he was wide awake. Ibn Kathir then closes with a remark of his own: in it is a man left vague, not named. The narrator between al-'Awwam and Abu Salih is unknown, so the report cannot carry the reading on its own. No commentary read for this verse attaches a sound hadith to it.",
            "bn": "ইবন কাসীর ইসমাঈলীর মাধ্যমে আরেকটি সূত্রও আনেন। তাতে সেই শায়খ এক রাতের কথা বলেন। পাহারায় সে রাতে তিনি একাই বেরিয়েছিলেন। পুরোপুরি জেগে থেকেও তাঁর মনে হচ্ছিল, সমুদ্র বারবার উঠে পাহাড়ের চূড়ার সমান হয়ে যাচ্ছে। এরপর ইবন কাসীর নিজের একটি মন্তব্য দিয়ে শেষ করেন: এতে এমন এক ব্যক্তি আছেন, যাঁর নাম বলা হয়নি। আওয়াম ও আবূ সালিহের মাঝের বর্ণনাকারী অজ্ঞাত। তাই এ বর্ণনা একা এ অর্থের ভার বইতে পারে না। এ আয়াতের জন্য পড়া কোনো তাফসীর এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Why an Oath by Water",
          "bn": "পানির নামে কেন শপথ"
        },
        "p": [
          {
            "en": "Why swear by the sea at all? As-Sa'di answers for the whole series: these things are among Allah's signs, evidences of His oneness, and proofs of His power and of His raising of the dead. Ibn Kathir, in the abridged English, says Allah swears by His creation as a testimony to His great ability. Al-Baghawi closes his comment with the plain line that Allah swore by these things. A sea that is full and held back is a sign that can be seen today; a sea set ablaze is a sign of what is still to come.",
            "bn": "সমুদ্রের নামে শপথ কেন? সা'দী পুরো শপথমালার হয়ে উত্তর দেন। এগুলো আল্লাহর নিদর্শন। এগুলো তাঁর একত্বের দলিল, তাঁর কুদরতের প্রমাণ, আর মৃতদের পুনরুত্থিত করার প্রমাণ। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বলে, আল্লাহ তাঁর সৃষ্টির নামে শপথ করেন তাঁর বিপুল ক্ষমতার সাক্ষ্য হিসেবে। বাগাভী তাঁর আলোচনা শেষ করেন সোজা এক বাক্যে: আল্লাহ এ জিনিসগুলোর নামে শপথ করেছেন। যে সমুদ্র ভরা অথচ আটকে রাখা, তা আজই চোখে দেখা যায় এমন নিদর্শন। আর যে সমুদ্রে আগুন জ্বলবে, তা আগামী দিনের নিদর্শন।"
          },
          {
            "en": "The readings need not cancel each other for the oath to do its work. At-Tabari chooses filled because it is true of the sea now; others choose kindled because 81:6 uses the same root of the seas on the Day; as-Sa'di gives filled and held back, then mentions kindled as a second view. None of the commentaries read for this verse ties the word to a finding of natural science, such as fire beneath the ocean floor, and this article makes no such claim.",
            "bn": "শপথের কাজটা হওয়ার জন্য অর্থগুলোর একটিকে অন্যটি বাতিল করতে হয় না। তাবারী ভরা অর্থ বেছে নেন, কারণ সমুদ্রের ক্ষেত্রে তা আজও সত্য। অন্যরা প্রজ্বলিত অর্থ নেন, কারণ ৮১:৬ কিয়ামতের দিনের সমুদ্রের জন্য একই ধাতু ব্যবহার করেছে। সা'দী ভরা ও আটকে রাখার অর্থ দেন, তারপর প্রজ্বলিত অর্থটি দ্বিতীয় মত হিসেবে উল্লেখ করেন। এ আয়াতের জন্য পড়া কোনো তাফসীর শব্দটিকে প্রকৃতিবিজ্ঞানের কোনো আবিষ্কারের সঙ্গে জোড়েনি, যেমন সমুদ্রের তলদেশের আগুন। এ লেখাও তেমন দাবি করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Thanks for What Stays Put",
          "bn": "যা জায়গায় থাকে, তার শুকরিয়া"
        },
        "p": [
          {
            "en": "Two things follow for a reader standing at a shore. The first is gratitude for restraint. On the held-back reading, the water that keeps to its bed is not simply there; it is kept there, night after night, so that the land stays a place where people and animals can live. The second is seriousness. On the kindled reading, the same water that sustains life will be turned into part of the terror of the Day. One oath holds both the mercy now and the warning still to come.",
            "bn": "সমুদ্রের ধারে দাঁড়ানো পাঠকের জন্য এ থেকে দুটি কথা বেরিয়ে আসে। প্রথমটি আটকে রাখার জন্য শুকরিয়া। আটকে রাখা অর্থে, যে পানি নিজের সীমার ভেতরে থাকে, তা এমনিতেই সেখানে নেই। রাতের পর রাত তাকে সেখানে ধরে রাখা হচ্ছে, যাতে স্থলভাগ মানুষ ও প্রাণীর বাসযোগ্য থাকে। দ্বিতীয়টি গাম্ভীর্য। প্রজ্বলিত অর্থে, যে পানি আজ জীবন বাঁচায়, সেদিন তা হয়ে যাবে কিয়ামতের বিভীষিকার অংশ। একটি শপথের ভেতরেই আছে আজকের রহমত আর আগামী দিনের সতর্কবাণী।"
          },
          {
            "en": "That can shape a morning. Before asking Allah for what is missing, a person can thank Him for what was held back overnight: the water that stayed in its place, the ground that did not give way, the body that woke. And when the news brings a flood or a storm surge, the verse points away from blame and toward humility, a reminder that the ordinary calm was itself a gift.",
            "bn": "এ ভাবনা একটা সকালকে বদলে দিতে পারে। যা নেই, তা আল্লাহর কাছে চাওয়ার আগে মানুষ শুকরিয়া জানাতে পারে রাতভর যা আটকে রাখা হয়েছে তার জন্য। পানি নিজের জায়গায় ছিল, মাটি সরে যায়নি, শরীরটা আবার জেগে উঠেছে। আর খবরে যখন বন্যা বা জলোচ্ছ্বাসের কথা আসে, আয়াতটি তখন কাউকে দোষারোপের দিকে নয়, বিনয়ের দিকে নিয়ে যায়। মনে করিয়ে দেয়, রোজকার শান্ত অবস্থাটাও ছিল এক দান।"
          }
        ]
      }
    ]
  },
  "52:8": {
    "sections": [
      {
        "h": {
          "en": "The Oath's Answer, Second Half",
          "bn": "শপথের জবাবের বাকি অর্ধেক"
        },
        "p": [
          {
            "en": "Ma lahu min dafi': there is nothing that can push it back. The verse is four Arabic words, and the \"it\" inside them is the punishment named just before it. Six oaths open the surah, from the Mount to the sea, and 52:7 begins their answer: the punishment of your Lord will surely fall. Ma'arif al-Qur'an, explaining 52:7 and 52:8 together, calls them the fact for which the oath is sworn. The oaths are treated from 52:1 onwards, and the Day of that punishment under 52:9. This page stays with the four words between them.",
            "bn": "মা লাহূ মিন দাফি': একে ঠেকানোর কেউ নেই। আয়াতটি আরবিতে চার শব্দের। 'একে' বলতে সেই আযাব, আগের আয়াতে যার কথা এসেছে। তূর পাহাড় থেকে সমুদ্র পর্যন্ত ছয়টি শপথ দিয়ে সূরার শুরু। জবাব শুরু হয় ৫২:৭ আয়াতে: তোমার রবের আযাব আসবেই। মাআরিফুল কুরআন ৫২:৭ ও ৫২:৮ একসঙ্গে ব্যাখ্যা করে বলে, শপথ করা হয়েছে এ কথাটি জানাতেই। শপথগুলোর আলোচনা আছে ৫২:১ থেকে পরের আয়াতগুলোতে, আর সে আযাবের দিনটির কথা ৫২:৯ আয়াতে। এ লেখা থাকবে মাঝখানের এই চারটি শব্দ নিয়ে।"
          },
          {
            "en": "At-Tabari opens the short sentence out. That punishment, which falls on the disbelievers, has no repeller to push it away from them and so rescue them from it when it falls. His wording supplies two things the four words leave unsaid: what a repeller would be for, which is rescue, and the moment in question, which is the falling itself. 52:7 says that something will happen. This verse removes the thought that usually follows such news, that someone, somewhere, will surely step in and stop it.",
            "bn": "ছোট বাক্যটি তাবারী খুলে বলেন। কাফিরদের উপর যে আযাব আসবে, তা তাদের থেকে সরিয়ে দিয়ে তাদের উদ্ধার করবে, এমন কোনো ঠেকানোর লোক নেই, যখন তা এসে পড়বে। এই চারটি শব্দ যা মুখে বলেনি, এমন দুটি কথা তাঁর ব্যাখ্যায় আছে। ঠেকানোর লোক থাকলে তার কাজ কী হতো? উদ্ধার করা। আর কোন সময়ের কথা হচ্ছে? ঠিক এসে পড়ার সময়ের। ৫২:৭ জানায়, একটা কিছু ঘটবে। এমন খবর শুনলে সাধারণত মনে হয়, কেউ না কেউ এসে নিশ্চয়ই থামিয়ে দেবে। এ আয়াত সেই ভাবনাটাই সরিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Outmatched nor Outrun",
          "bn": "জোরেও নয়, পালিয়েও নয়"
        },
        "p": [
          {
            "en": "Who is a dafi'? Al-Baghawi answers with one word: mani', someone who prevents. Al-Muyassar uses the same word, saying that the punishment has no preventer to prevent it at the time it falls. As-Sa'di keeps both: there is no dafi' to push it back, and no mani' to prevent it. He does not explain how the two differ. A reader may hear in them one who drives back what is already coming and one who stands in its way, but that is our hearing of the pair and not his.",
            "bn": "দাফি' কে? বাগাভী এক শব্দে জবাব দেন: মানি', যে বাধা দেয়। মুয়াসসারও একই শব্দ নেয়: আযাব এসে পড়ার সময় তাকে বাধা দেওয়ার কোনো বাধাদানকারী নেই। সা'দী রাখেন দুটি শব্দই। ঠেলে সরানোর মতো দাফি' নেই, আটকে রাখার মতো মানি'ও নেই। দুটির তফাত কোথায়, তিনি তা বলেন না। পাঠকের কানে হয়তো দুটি ছবি আসে: একজন ধেয়ে আসা জিনিসকে ঠেলে ফেরায়, আরেকজন তার পথ আগলে দাঁড়ায়। তবে এভাবে শোনাটা আমাদের, সা'দীর কথা নয়।"
          },
          {
            "en": "As-Sa'di also says why. There is none to repel it, he writes, because nothing that contends with the power of Allah can overcome it, and no one who flees can escape it. That shuts two hopes at once. A person in danger usually thinks of being stronger than what is coming, or of being somewhere else when it arrives. Then he hands the reader on: the verses that follow, he says, describe the Day on which the punishment falls.",
            "bn": "কেন কেউ নেই, সে কথাও বলেন সা'দীই। তিনি লেখেন, আল্লাহর কুদরতের সঙ্গে লড়ে কেউ জিততে পারে না, আর পালিয়ে কেউ তার নাগালের বাইরে যেতে পারে না। দুটি আশা এতে একসঙ্গে বন্ধ হয়ে যায়। বিপদে পড়লে মানুষ সাধারণত দুভাবে ভাবে। হয় যা আসছে তার চেয়ে শক্তিশালী হতে হবে, নয়তো তা আসার সময় অন্য কোথাও থাকতে হবে। তারপর তিনি পাঠককে সামনে এগিয়ে দেন: আযাব যেদিন আসবে, পরের আয়াতগুলোতে সেই দিনের বর্ণনা।"
          },
          {
            "en": "The Qur'an says nearly the same thing in 70:2, laysa lahu dafi', it has no repeller, again about a punishment that is to fall. Al-Baghawi glosses the word there as he does here, mani'. As-Sa'di, however, divides the denial by time: there is no one to push it back before it descends, or to lift it after it has descended. So on that verse he closes the hour before as well as the hour after. Who had asked for that punishment, and in what spirit, is told in the reflection on 70:1.",
            "bn": "কুরআন প্রায় একই কথা বলে ৭০:২ আয়াতে: লাইসা লাহূ দাফি', তার কোনো ঠেকানোর লোক নেই। সেখানেও কথা হচ্ছে এমন এক আযাব নিয়ে, যা আসবেই। বাগাভী সেখানেও শব্দটির একই অর্থ দেন, মানি'। সা'দী কিন্তু সেখানে না-টাকে সময় দিয়ে ভাগ করেন: নামার আগে তা ঠেকানোর কেউ নেই, নামার পরে তা তুলে নেওয়ারও কেউ নেই। অর্থাৎ ওই আয়াতে তিনি আগের সময় আর পরের সময় দুটিই বন্ধ করে দেন। সেই আযাব কে চেয়েছিল, কোন মনোভাব নিয়ে চেয়েছিল, তা আছে ৭০:১ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Hour, the Will, the Power",
          "bn": "সময়, ইচ্ছা আর কুদরত"
        },
        "p": [
          {
            "en": "The commentators do not all fix this \"nothing\" to the same point. At-Tabari says idha waqa'a, when it falls, and al-Muyassar likewise says at the time of its falling. Ibn Kathir words it by Allah's will: there is no repeller to push it away from them when Allah wills that for them. As-Sa'di, as we saw, rests it on Allah's power and names no moment here. None of them argues against another. They look at the hour, at the decision behind it, and at the might that carries it out.",
            "bn": "এই 'কেউ নেই' কথাটা তাফসীরকারেরা সবাই একই জায়গায় বসান না। তাবারী বলেন ইযা ওয়াকাআ, যখন তা এসে পড়বে। মুয়াসসারও বলে, এসে পড়ার সময়ে। ইবন কাসীর কথাটি বলেন আল্লাহর ইচ্ছা দিয়ে: আল্লাহ যখন তাদের জন্য তা চাইবেন, তখন তাদের থেকে তা সরানোর কেউ নেই। সা'দী, একটু আগেই দেখেছি, কথাটা দাঁড় করান আল্লাহর কুদরতের উপর, এখানে কোনো সময়ের নাম নেন না। কেউ কারও বিরুদ্ধে তর্ক করছেন না। তাঁরা তাকান সময়টার দিকে, তার পেছনের সিদ্ধান্তের দিকে, আর সেই ক্ষমতার দিকে, যা সিদ্ধান্তকে বাস্তবে আনে।"
          },
          {
            "en": "What the verse does not say also matters. It says that nobody can repel the punishment; it does not say that nobody can be forgiven before it comes. On 52:7 at-Tabari carries Qatada's words that this is the Day of Resurrection, and that Day has not come. The reflection on 10:98 tells of a people who believed and from whom the punishment of disgrace was removed. Notice who removes it in that verse: We removed it from them. No outsider pushed it back. Allah lifted it Himself.",
            "bn": "আয়াতটি কী বলছে না, সেটাও দেখার মতো। বলছে, আযাব ঠেকানোর কেউ নেই। বলছে না যে তা আসার আগে কারও মাফ পাওয়ার উপায় নেই। ৫২:৭ আয়াতে তাবারী কাতাদার কথা আনেন: এ হলো কিয়ামতের দিনের কথা। সেই দিন এখনো আসেনি। ১০:৯৮ আয়াতের আলোচনায় এমন এক জাতির কথা আছে, যারা ঈমান এনেছিল আর যাদের উপর থেকে অপমানের আযাব সরিয়ে নেওয়া হয়েছিল। সরালেন কে, সেটা খেয়াল করুন। ওই আয়াতে আল্লাহ বলেন, আমি তাদের থেকে তা সরিয়ে দিলাম। বাইরের কেউ এসে ঠেকায়নি। তুলে নিয়েছেন আল্লাহ নিজেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The One Who Does Repel",
          "bn": "যিনি সত্যিই ঠেকান"
        },
        "p": [
          {
            "en": "The root of dafi', d-f-', comes ten times in the Qur'an. In 2:251 and 22:40 it is Allah's pushing back of some people by means of others. In 23:96 and 41:34 it is a command: repel with what is better. In 3:167 people are told to fight or at least defend, and 4:6 uses it twice for handing orphans their property. In 22:38 Allah defends those who believe. The noun dafi', a repeller, stands only here and in 70:2, and both times it is there to be denied.",
            "bn": "দাফি' শব্দের ধাতু দ-ফ-আ কুরআনে এসেছে ১০ বার। ২:২৫১ ও ২২:৪০ আয়াতে তা আল্লাহর কাজ, এক দল মানুষকে দিয়ে আরেক দলকে প্রতিহত করা। ২৩:৯৬ ও ৪১:৩৪ আয়াতে তা একটি আদেশ: যা উত্তম, তা দিয়ে প্রতিহত করো। ৩:১৬৭ আয়াতে মানুষকে বলা হয় লড়াই করতে, অন্তত প্রতিরোধ করতে। ৪:৬ আয়াতে শব্দটি দুবার এসেছে এতিমদের হাতে তাদের সম্পদ তুলে দেওয়ার অর্থে। ২২:৩৮ আয়াতে আল্লাহ মুমিনদের রক্ষা করেন। আর দাফি', অর্থাৎ যে ঠেকায়, এই রূপটি আছে কেবল এখানে আর ৭০:২ আয়াতে। দুই জায়গাতেই বলা হচ্ছে, এমন কেউ নেই।"
          },
          {
            "en": "On 22:38 as-Sa'di calls the verse a promise and good news: Allah repels every evil from those who believe, because of their faith. His list is wide. It holds the evil of the disbelievers and the whispering of Shaytan, and then the evils of their own selves and their own bad deeds. Each believer, he adds, has a share of this defence in the measure of his faith. Set beside 52:8 (the pairing is ours), the two verses point the same way. The One whose punishment nobody can repel is the One who repels harm from those who believe. Shelter from His punishment is found with Him.",
            "bn": "২২:৩৮ আয়াতকে সা'দী বলেন ওয়াদা আর সুসংবাদ: ঈমানের কারণেই আল্লাহ মুমিনদের থেকে সব অনিষ্ট দূর করেন। তাঁর তালিকাটা লম্বা। তাতে আছে কাফিরদের অনিষ্ট, শয়তানের কুমন্ত্রণা, তারপর নিজেদের নফসের অনিষ্ট আর নিজেদের মন্দ আমল। তিনি আরও বলেন, এই সুরক্ষায় প্রত্যেক মুমিনের ভাগ তার ঈমানের মাপে। আয়াতটিকে ৫২:৮ আয়াতের পাশে রাখলে, আর এই পাশাপাশি রাখাটা আমাদের, দুটি একই দিকে ইশারা করে। যাঁর আযাব কেউ ঠেকাতে পারে না, মুমিনদের থেকে অনিষ্ট ঠেকান তিনিই। তাঁর আযাব থেকে আশ্রয় মেলে তাঁরই কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What 'Umar's Visitors Never Knew",
          "bn": "উমরের অসুখের কারণ কেউ জানেনি"
        },
        "p": [
          {
            "en": "Ibn Kathir brings two reports under this verse, both about 'Umar ibn al-Khattab (RA). The first is from Ibn Abi ad-Dunya, through a chain that ends at Ja'far ibn Zayd al-'Abdi. 'Umar was going round Madina by night when he passed the house of a Muslim man who stood in prayer, and he stopped to listen. The man recited at-Tur as far as these two verses. 'Umar said: by the Lord of the Ka'ba, a true oath. He got down from his donkey and leaned against a wall for a long while.",
            "bn": "এ আয়াতে ইবন কাসীর দুটি বর্ণনা আনেন, দুটিই উমর ইবনুল খাত্তাব (রাঃ)-কে নিয়ে। প্রথমটি ইবন আবিদ দুনিয়ার, যার সনদ গিয়ে থামে জাফর ইবন যায়দ আল-আবদীর কাছে। এক রাতে উমর (রাঃ) মদিনায় টহল দিচ্ছিলেন। এক মুসলিমের ঘরের পাশ দিয়ে যাওয়ার সময় দেখেন, লোকটি দাঁড়িয়ে নামায পড়ছেন। তিনি থেমে শুনতে লাগলেন। লোকটি সূরা তূর পড়তে পড়তে এই দুই আয়াতে পৌঁছলেন। উমর (রাঃ) বললেন: কাবার রবের কসম, এ এক সত্য শপথ। তিনি গাধা থেকে নেমে দেয়ালে হেলান দিয়ে অনেকক্ষণ রইলেন।"
          },
          {
            "en": "Then he went home, and for a month people came to visit him without knowing what his illness was. The second report is from Abu 'Ubayd's book on the virtues of the Qur'an, through Hisham ibn Hassan from al-Hasan. It is brief. 'Umar recited these two verses and was so overcome by them that people came to visit him, as the sick are visited, for twenty days. Here there is no night round and no stranger's house. He is the reciter, and the length is different.",
            "bn": "তারপর তিনি ঘরে ফিরলেন। এক মাস ধরে লোকেরা তাঁকে দেখতে এল, অথচ কেউ জানত না তাঁর অসুখটা কী। দ্বিতীয় বর্ণনাটি আবূ উবাইদের, কুরআনের ফযীলত নিয়ে লেখা বই থেকে, হিশাম ইবন হাসসানের সূত্রে হাসান থেকে। সেটি ছোট। উমর (রাঃ) এই দুই আয়াত পড়লেন, আর তা তাঁকে এত গভীরভাবে নাড়া দিল যে বিশ দিন ধরে লোকে তাঁকে দেখতে এল, যেমন অসুস্থ মানুষকে দেখতে আসে। এখানে রাতের টহল নেই, অচেনা কারও ঘরও নেই। এখানে তিনি শ্রোতা নন, নিজেই তিলাওয়াতকারী। দিনের হিসাবও আলাদা।"
          },
          {
            "en": "Ma'arif al-Qur'an, citing Ibn Kathir, tells it as one event: 'Umar recites, sighs and is ill for about twenty days, and the visitors do not know the cause. That last detail belongs to the first report. Ibn Kathir grades neither, so both stay here as reports about a Companion, a month in one and twenty days in the other. At-Tabari says this punishment falls on the disbelievers. In neither report does 'Umar say that the words are therefore about other people.",
            "bn": "মাআরিফুল কুরআন ইবন কাসীরের বরাতে একে একটিই ঘটনা হিসেবে বলে: উমর (রাঃ) আয়াত পড়েন, দীর্ঘশ্বাস ফেলেন, প্রায় বিশ দিন অসুস্থ থাকেন, আর যারা দেখতে আসে তারা কারণ জানে না। শেষ কথাটুকু আসলে প্রথম বর্ণনার। ইবন কাসীর কোনোটিরই মান বলেননি। তাই এখানে দুটিই থাকল একজন সাহাবীকে নিয়ে বর্ণনা হিসেবে, একটিতে এক মাস, অন্যটিতে বিশ দিন। তাবারী বলেন, এ আযাব আসবে কাফিরদের উপর। কিন্তু দুই বর্ণনার কোথাও উমর (রাঃ) বলেননি, তাহলে কথাগুলো অন্যদের নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Verse Reached Jubayr?",
          "bn": "জুবাইরকে নাড়া দিল কোন আয়াত?"
        },
        "p": [
          {
            "en": "Al-Baghawi and al-Qurtubi both bring another listener here, Jubayr ibn Mut'im (RA). He came to Madina about the prisoners of Badr and found the Prophet ﷺ leading the Maghrib prayer; al-Baghawi adds that his voice carried out of the mosque. When the recitation reached these two verses, Jubayr says, it was as if his heart had been split. He accepted Islam out of fear that the punishment would come down, and did not think he would rise from his place before it fell on him. Neither commentator names a collection or gives a grading.",
            "bn": "বাগাভী ও কুরতুবী দুজনেই এখানে আরেকজন শ্রোতার কথা আনেন, জুবাইর ইবন মুতইম (রাঃ)। তিনি বদরের বন্দীদের ব্যাপারে মদিনায় এসে দেখেন, নবী ﷺ মাগরিবের নামায পড়াচ্ছেন। বাগাভীর বর্ণনায় বাড়তি আছে, তাঁর আওয়াজ মসজিদের বাইরেও আসছিল। জুবাইর বলেন, তিলাওয়াত এই দুই আয়াতে পৌঁছলে তাঁর অন্তর যেন ফেটে গেল। আযাব নেমে আসার ভয়ে তিনি ইসলাম গ্রহণ করলেন। তাঁর মনে হচ্ছিল, জায়গা থেকে ওঠার আগেই আযাব তাঁর উপর এসে পড়বে। দুই তাফসীরকারের কেউই কোনো হাদীসগ্রন্থের নাম বা বর্ণনার মান বলেন না।"
          },
          {
            "en": "Another narration places the moment later in the surah. In al-Bukhari (4854), quoted whole in the reflection on 52:36, Jubayr's heart is shaken at the questions of 52:35 to 52:37, and these two verses are not mentioned. The time of his Islam differs too: Ibn Kathir's note, given in the reflection on 52:35, places it later. The two accounts do not agree on the verse or on how soon he believed, and they are not blended into a single story here.",
            "bn": "আরেক বর্ণনায় মুহূর্তটি আসে সূরার আরও পরে। বুখারীর (৪৮৫৪) সেই বর্ণনা ৫২:৩৬ আয়াতের আলোচনায় পুরোটা আছে। সেখানে জুবাইরের অন্তর কেঁপে ওঠে ৫২:৩৫ থেকে ৫২:৩৭ আয়াতের প্রশ্নগুলোতে, এই দুই আয়াতের কোনো উল্লেখ নেই। তাঁর ইসলাম গ্রহণের সময়ও মেলে না। ইবন কাসীরের কথা অনুযায়ী তা আরও পরের ঘটনা, সে কথা আছে ৫২:৩৫ আয়াতের আলোচনায়। কোন আয়াত, আর কত তাড়াতাড়ি ঈমান, দুই বিবরণ এ দুটি বিষয়ে একমত নয়। তাই এখানে দুটিকে মিলিয়ে এক কাহিনি বানানো হলো না।"
          },
          {
            "en": "A shorter narration in Sahih al-Bukhari (4023) gives Jubayr's own summary: \"I heard the Prophet (ﷺ) reciting Surat-at-Tur in Maghrib prayer, and that was at a time when belief was first planted in my heart.\" It names the surah and no verse, so it does not settle the question. What the accounts share is enough to think about. A man heard this surah at sunset, in a prayer that was not yet his own, and it reached his heart.",
            "bn": "সহীহ বুখারীর ছোট একটি বর্ণনায় (৪০২৩) জুবাইর নিজেই অল্প কথায় বলেন: \"আমি নবী ﷺ-কে মাগরিবের নামাযে সূরা তূর পড়তে শুনেছি, আর সেটাই ছিল সেই সময়, যখন আমার অন্তরে প্রথম ঈমান গেঁথে যায়।\" এতে সূরার নাম আছে, কোনো আয়াতের নাম নেই। কাজেই প্রশ্নটির মীমাংসা এতে হয় না। তবে বিবরণগুলো যেখানে মেলে, ভাবার জন্য তা-ই যথেষ্ট। একজন মানুষ সূর্য ডোবার সময় এমন এক নামাযে এ সূরা শুনলেন, যে নামায তখনো তাঁর নিজের হয়নি। আর তা তাঁর অন্তরে গিয়ে পৌঁছল।"
          }
        ]
      },
      {
        "h": {
          "en": "Tears in al-Hasan's Company",
          "bn": "হাসানের মজলিসে কান্না"
        },
        "p": [
          {
            "en": "Al-Qurtubi adds a scene around al-Hasan. Hisham ibn Hassan says that he went with Malik ibn Dinar to visit him, and a man there was reciting at-Tur. When he reached these two verses al-Hasan wept and his companions wept, and Malik began to shake until he fainted. Al-Qurtubi gives no grading for it. None of the commentaries read here attaches to this verse a saying of the Prophet ﷺ that explains it. What they pass on instead is a line of listeners: 'Umar, Jubayr, al-Hasan, Malik.",
            "bn": "কুরতুবী হাসানকে ঘিরে একটি দৃশ্যও আনেন। হিশাম ইবন হাসসান বলেন, তিনি মালিক ইবন দীনারের সঙ্গে তাঁর কাছে গেলেন। সেখানে একজন সূরা তূর পড়ছিলেন। তিনি এই দুই আয়াতে পৌঁছলে হাসান কাঁদলেন, তাঁর সঙ্গীরাও কাঁদলেন, আর মালিক কাঁপতে কাঁপতে বেহুঁশ হয়ে গেলেন। কুরতুবী এর কোনো মান বলেন না। এখানে পড়া কোনো তাফসীরই নবী ﷺ-এর এমন কোনো কথা আনে না, যা এ আয়াতের ব্যাখ্যা দেয়। তার বদলে আছে একের পর এক শ্রোতার খবর: উমর, জুবাইর, হাসান, মালিক।"
          },
          {
            "en": "These reports describe what happened to some people. No commentary read here tells anyone to fall ill or to faint, and none blames a listener whose eyes stay dry. Fear of Allah is meant to move a person towards Him. If such verses leave you with a dread that does not lift, do not carry it alone: speak to someone you trust, and keep reading. The surah does not stop here. By 52:17 it has reached the Garden, and the reflection there speaks of holding fear and hope together.",
            "bn": "এসব বর্ণনা জানায়, কারও কারও বেলায় কী ঘটেছিল। এখানে পড়া কোনো তাফসীর কাউকে অসুস্থ হতে বা বেহুঁশ হতে বলে না। যে শ্রোতার চোখ শুকনো থাকে, তাকে দোষও দেয় না। আল্লাহর ভয়ের কাজ হলো মানুষকে তাঁর দিকে এগিয়ে দেওয়া। এমন আয়াত পড়ে যদি মনে এমন আতঙ্ক চেপে বসে যা আর সরে না, তবে একা বয়ে বেড়াবেন না। বিশ্বাস করেন এমন কাউকে বলুন, আর পড়া চালিয়ে যান। সূরা এখানে থেমে নেই। ৫২:১৭ আয়াতে পৌঁছে তা জান্নাতের কথা বলে, আর সেখানকার আলোচনায় আছে ভয় আর আশা একসঙ্গে ধরে রাখার কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Setting Down the Other Shields",
          "bn": "অন্য সব ঢাল নামিয়ে রাখা"
        },
        "p": [
          {
            "en": "This needs saying plainly. At-Tabari says that this punishment falls on the disbelievers, and al-Qurtubi, on 52:7, says on the idolaters. The verse describes what the text describes, and it licenses nothing against any living person or community. No reader may name the people it will fall on, call someone's disaster by its name, or throw these words at an opponent in a quarrel. The listeners in the reports did none of that. In each report it is the hearer himself who is shaken.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। তাবারী বলেন, এ আযাব আসবে কাফিরদের উপর। ৫২:৭ আয়াতে কুরতুবী বলেন, মুশরিকদের উপর। আয়াত যা বর্ণনা করে, ঠিক ততটুকুই বর্ণনা করে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এতে কোনো কিছুর অনুমতি নেই। কার উপর তা আসবে, কোনো পাঠক তার নাম বলে দিতে পারেন না। কারও বিপদকে এ আযাব বলে দাগিয়ে দিতে পারেন না, ঝগড়ার সময় প্রতিপক্ষের দিকে এ কথাগুলো ছুড়েও মারতে পারেন না। বর্ণনার শ্রোতারা এর কোনোটাই করেননি। প্রতিটি বর্ণনায় কেঁপে ওঠেন শ্রোতা নিজেই।"
          },
          {
            "en": "Most of us keep a few private repellers. Money will smooth it over. People will vouch for me. Enough time has passed that nobody remembers. With other people these sometimes work, and a shield that has worked before is easy to trust again. This verse tells us where they stop. So choose one wrong you have been protecting with something, and today put the protection down: return the money, make the apology, or ask Allah's forgiveness for it by name.",
            "bn": "আমাদের অনেকেরই গোপন কিছু ঢাল থাকে। টাকা দিয়ে মিটিয়ে ফেলব। চেনা মানুষেরা আমার হয়ে কথা বলবে। এত দিন হয়ে গেছে, কারও আর মনে নেই। মানুষের সামনে এগুলো কখনো কখনো কাজে দেয়। আর যে ঢাল আগে কাজ দিয়েছে, তার উপর আবার ভরসা করা সহজ। এ ঢালের দৌড় কোথায় শেষ, আয়াতটি তা জানিয়ে দেয়। তাই এমন একটি অন্যায় বেছে নিন, যাকে এত দিন কিছু একটা দিয়ে আড়াল করে রেখেছেন। আজ আড়ালটা সরান। টাকাটা ফেরত দিন, মাফ চেয়ে নিন, অথবা গুনাহটির নাম ধরে আল্লাহর কাছে ইস্তিগফার করুন।"
          },
          {
            "en": "A prayer in our own words, not a transmitted du'a: O Allah, no one can hold back what You send, so I ask no one but You to keep it from me. Forgive me before that Day, and let my fear of You bring me nearer to You. Then two questions to take away. When I last heard a warning from the Qur'an, for whom did I think it was meant? And if every shield I count on were taken from my hands tonight, would I know how to turn to Him with nothing?",
            "bn": "নিজেদের ভাষায় একটি দোয়া, বর্ণিত কোনো দোয়া নয়: হে আল্লাহ, আপনি যা পাঠান তা ঠেকানোর কেউ নেই, তাই তা থেকে বাঁচার আবেদন আপনি ছাড়া আর কারও কাছে করি না। সেই দিনের আগেই আমাকে মাফ করে দিন, আর আপনার ভয় যেন আমাকে আপনারই কাছে টেনে নেয়। তারপর সঙ্গে নেওয়ার মতো দুটি প্রশ্ন। কুরআনের কোনো সতর্কবাণী শেষ যেদিন শুনেছি, কার জন্য বলা বলে ভেবেছিলাম? আর যেসব ঢালের ভরসায় আছি, আজ রাতে সব যদি হাত থেকে নিয়ে নেওয়া হয়, খালি হাতে তাঁর দিকে কীভাবে ফিরতে হয়, আমি কি তা জানি?"
          }
        ]
      }
    ]
  },
  "52:9": {
    "sections": [
      {
        "h": {
          "en": "A Day Tied to a Verdict",
          "bn": "রায়ের সঙ্গে বাঁধা এক দিন"
        },
        "p": [
          {
            "en": "Yawma tamuru al-sama'u mawra: on the Day the sky sways, a swaying. The verse is four Arabic words, and its first word does not open a new sentence. It reaches back. The surah opens with oaths, by the Mount, the inscribed Book, the frequented House, the roof raised high and the sea, and 52:7 and 52:8 give their answer: inna 'adhaba rabbika la-waqi', ma lahu min dafi', indeed the punishment of your Lord will surely fall; there is nothing that can avert it. This verse says when.",
            "bn": "ইয়াওমা তামূরুস সামাউ মাওরা: যেদিন আকাশ দুলবে, প্রবলভাবে দুলবে। আরবিতে আয়াতটি চারটি শব্দের। এর প্রথম শব্দ নতুন কোনো বাক্য শুরু করে না, বরং পেছনের কথার সঙ্গে জুড়ে যায়। সূরার শুরুতে কয়েকটি শপথ: তূর পাহাড়, লিখিত কিতাব, আবাদ ঘর, সুউচ্চ ছাদ আর সমুদ্র। ৫২:৭ ও ৫২:৮ আয়াতে আসে সেই শপথের জবাব: ইন্না আযাবা রাব্বিকা লাওয়াকি', মা লাহূ মিন দাফি'। নিশ্চয়ই তোমার রবের আযাব আসবেই, কেউ তা ঠেকাতে পারবে না। কবে আসবে, এ আয়াত সেটাই জানায়।"
          },
          {
            "en": "The commentators make the link explicit. At-Tabari restates the sentence whole, the punishment of your Lord will fall on the Day the sky sways, and says that yawm is attached to waqi'. Al-Qurtubi names waqi' as the word that governs yawm and spells out the sense: the punishment will fall on them on the Day of Resurrection, and that is the Day on which the sky sways. Al-Baghawi opens his note on this verse with one clause: then He made clear when it will fall.",
            "bn": "তাফসীরকারেরা এই সংযোগটা খুলে বলেন। তাবারী পুরো বাক্যটা একসঙ্গে পড়েন: তোমার রবের আযাব আসবে সেদিন, যেদিন আকাশ দুলবে। তাঁর ভাষায়, ইয়াওম শব্দটি ওয়াকি' শব্দের সঙ্গে যুক্ত। কুরতুবী বলেন, ইয়াওম শব্দকে নিয়ন্ত্রণ করছে ওয়াকি'। অর্থাৎ কিয়ামতের দিন তাদের উপর আযাব আসবে, আর সেটাই সেই দিন, যেদিন আকাশ দুলবে। বাগাভী এ আয়াতের আলোচনা শুরু করেন ছোট্ট একটি কথায়: তারপর তিনি স্পষ্ট করে দিলেন, তা কবে আসবে।"
          },
          {
            "en": "The Muyassar, which glosses 52:7 to 52:10 as a single passage, reads them as one running sentence: the punishment of your Lord, O Messenger, on the disbelievers will fall; nothing can hold it back when it falls; on the Day the sky moves, its order breaks down and its parts are shaken, at the end of the life of this world, and the mountains leave their places. In this reading the verse is not a separate scene. It is the time clause of a verdict already given under oath.",
            "bn": "মুয়াসসার ৫২:৭ থেকে ৫২:১০ পর্যন্ত একসঙ্গে ব্যাখ্যা করে, আর পড়ে একটানা এক বাক্যের মতো। হে রাসূল, কাফিরদের উপর আপনার রবের আযাব আসবেই। যখন আসবে, কেউ তা আটকাতে পারবে না। সেদিন আকাশ নড়ে উঠবে, তার শৃঙ্খলা ভেঙে পড়বে, তার অংশগুলো কেঁপে উঠবে। সেটা হবে দুনিয়ার জীবনের শেষে, আর পাহাড়গুলো সরে যাবে নিজের জায়গা থেকে। এভাবে পড়লে আয়াতটি আলাদা কোনো দৃশ্য নয়। শপথ করে যে রায় আগেই ঘোষণা হয়েছে, এ আয়াত তার সময়টুকু বলে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Roof Sworn By, Then Shaken",
          "bn": "যে ছাদের শপথ, সেটাই কাঁপে"
        },
        "p": [
          {
            "en": "Among the oaths was wa-l-saqfi al-marfu', and by the roof raised high, in 52:5. The abridged English Ibn Kathir, in its grouped note on 52:1 to 52:10, reports from 'Ali ibn Abi Talib that the raised roof means the sky, and that 'Ali recited 21:32 with it: and We made the sky a protected roof, yet they turn away from its signs. It adds that Mujahid, Qatadah, as-Suddi, Ibn Jurayj and Ibn Zayd said the same, and that Ibn Jarir preferred it.",
            "bn": "শপথগুলোর একটি ছিল ৫২:৫ আয়াতে: ওয়াস সাকফিল মারফূ', শপথ সুউচ্চ ছাদের। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৫২:১ থেকে ৫২:১০ পর্যন্ত এক সঙ্গে আলোচনা করেছে। সেখানে আলী ইবন আবী তালিব (রাঃ) থেকে বর্ণিত: উঁচু ছাদ মানে আকাশ। আর এর সঙ্গে তিনি ২১:৩২ আয়াত তিলাওয়াত করেন: আমি আকাশকে বানিয়েছি সুরক্ষিত ছাদ, তবু তারা তার নিদর্শনগুলো থেকে মুখ ফিরিয়ে রাখে। সেখানে আরও বলা হয়েছে, মুজাহিদ, কাতাদা, সুদ্দী, ইবন জুরাইজ ও ইবন যায়দ একই কথা বলেছেন, আর ইবন জারীর এ মতটিকেই অগ্রাধিকার দিয়েছেন।"
          },
          {
            "en": "Read on that gloss, the surah does something quiet. The sky is first brought in as a witness to the oath, a roof lifted high and, in 21:32, kept safe. Four verses later it returns as the sign that the oath has come true: the same roof sways. What was sworn by because it stands is the thing whose standing gives way. The oath and its fulfilment are written on the one surface every listener can see by simply looking up.",
            "bn": "এই ব্যাখ্যা ধরে পড়লে সূরাটি নিঃশব্দে একটা কাজ করে। প্রথমে আকাশ আসে শপথের সাক্ষী হয়ে, উঁচু করে তোলা এক ছাদ, ২১:৩২ আয়াতের ভাষায় সুরক্ষিত। চারটি আয়াত পরে সেই আকাশই ফিরে আসে শপথ পূর্ণ হওয়ার আলামত হয়ে: ওই ছাদই দুলতে থাকে। যা স্থির থাকে বলেই তার শপথ করা হয়েছিল, সেদিন তারই স্থিরতা ভেঙে পড়ে। শপথ আর তার পূরণ, দুটোই লেখা আছে এমন এক জায়গায়, যা যে কোনো শ্রোতা শুধু মাথা তুললেই দেখতে পায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Palm Bending in the Wind",
          "bn": "বাতাসে হেলে পড়া খেজুর গাছ"
        },
        "p": [
          {
            "en": "The main reports on mawr, from at-Tabari's chains to al-Baghawi's millstone and ship, are set out in the article on 52:10 and are not repeated here. Al-Qurtubi adds a small wordbook. The people of the language, he says, use mara al-shay'u yamuru mawran for a thing that moved, came and went, as the tall palm, al-nakhla al-'aydana, sways this way and that; tamawwur means the same. Abu 'Ubayda and al-Akhfash, he reports, gloss it as takaffa'u, to tilt from side to side.",
            "bn": "মাওর নিয়ে প্রধান বর্ণনাগুলো, তাবারীর সনদসহ বর্ণনা থেকে বাগাভীর চাক্কি আর নৌকার উপমা পর্যন্ত, ৫২:১০ আয়াতের প্রবন্ধে বলা হয়ে গেছে। এখানে আর সেগুলো ফিরিয়ে আনা হচ্ছে না। কুরতুবী এর সঙ্গে ছোট্ট একটা শব্দকোষ যোগ করেন। তিনি বলেন, ভাষাবিদদের কাছে মারাশ শাইউ ইয়ামূরু মাওরান মানে জিনিসটা নড়ল, একবার এল, একবার গেল। ঠিক যেমন লম্বা খেজুর গাছ, আন-নাখলাতুল আইদানা, এদিক-ওদিক দোলে। তামাওউর শব্দেরও একই অর্থ। আবু উবাইদা ও আখফাশ এর ব্যাখ্যা দেন তাকাফফা' দিয়ে, অর্থাৎ এপাশ-ওপাশ হেলে পড়া।"
          },
          {
            "en": "He then gives a second sense under it is said: tajri jaryan, it flows, a flowing. For this he quotes a line of Jarir in which the blood of the slain is said to tamur in the Tigris, running on until the river's water changed its colour. Here the word is not a sway in place but a current that keeps moving. Al-Qurtubi sets the two senses side by side, the swaying and the flowing, and does not choose between them for the sky.",
            "bn": "এরপর 'বলা হয়' কথাটি দিয়ে তিনি দ্বিতীয় একটি অর্থ আনেন: তাজরী জারইয়ান, বয়ে চলা। এর প্রমাণে তিনি কবি জারীরের একটি পঙক্তি উদ্ধৃত করেন। সেখানে নিহতদের রক্ত দজলা নদীতে তামূর করছে, মানে বয়ে চলেছে, যতক্ষণ না নদীর পানির রং বদলে যায়। এখানে শব্দটা এক জায়গায় দাঁড়িয়ে দোলা নয়, বরং থামতে না জানা স্রোত। কুরতুবী দোলা আর বয়ে চলা, দুটি অর্থই পাশাপাশি রাখেন। আকাশের ক্ষেত্রে কোনটি, সে বিষয়ে তিনি কোনো রায় দেন না।"
          },
          {
            "en": "The list goes on. Mawr is also a road, and he cites Tarafa's half-line, fawqa mawrin mu'abbadi, over a well-trodden road. It is the wave. A she-camel is mawwarat al-yad when quick in the foreleg, and a camel's upper arms tamur when they swing to and fro along its flank. People say la adri aghara am mara, I do not know whether he went down to the lowland or turned and came back to Najd. And mur, with a u, is dust carried by the wind.",
            "bn": "তালিকা আরও লম্বা। মাওর মানে রাস্তাও। এর সাক্ষী হিসেবে তিনি তারাফার আধখানা পঙক্তি আনেন: ফাওকা মাওরিন মুআব্বাদি, পায়ে পায়ে মসৃণ হওয়া রাস্তার উপর। মাওর মানে ঢেউও। যে উটনীর সামনের পা দ্রুত চলে, তাকে বলে মাওয়ারাতুল ইয়াদ। উটের বাহু যখন পাঁজরের পাশ ঘেঁষে আগে-পিছে দোলে, তখনও বলা হয় তা তামূর করছে। লোকে বলে, লা আদরী আগারা আম মারা: জানি না সে নিচু ভূমির দিকে নেমে গেছে, নাকি ঘুরে নজদে ফিরে এসেছে। আর পেশ দিয়ে মূর মানে বাতাসে উড়ে আসা ধুলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Motion That Never Settles",
          "bn": "যে নড়া থামে না"
        },
        "p": [
          {
            "en": "Al-Qurtubi does not draw a lesson from his list, but a reader can notice what the entries share. A palm bending and returning, blood running on in a river, a wave, a road worn by feet going back and forth, a camel's arm swinging at its side, a traveller who went down or turned back, dust lifted and carried. None of them is a single jolt that ends. Each is a movement that goes and comes again, and does not come to rest.",
            "bn": "কুরতুবী তাঁর তালিকা থেকে কোনো শিক্ষা টানেন না। তবে পাঠক খেয়াল করতে পারেন, সবগুলোর মধ্যে মিল কোথায়। বাঁকা হয়ে আবার সোজা হওয়া খেজুর গাছ, নদীতে বয়ে চলা রক্ত, ঢেউ, যাওয়া-আসায় ক্ষয়ে যাওয়া পথ, উটের পাশে দুলতে থাকা বাহু, যে মুসাফির এক দিকে গেল নাকি ফিরে এল কেউ জানে না, বাতাসে উড়ে চলা ধুলো। এর কোনোটাই একবারের ধাক্কা নয়, যা ঘটে শেষ হয়ে যায়। প্রতিটিই এমন নড়াচড়া, যা যায়, আবার আসে, কোথাও গিয়ে থিতু হয় না।"
          },
          {
            "en": "That matches the shape of the verse itself, where the verb tamuru is followed by its own verbal noun, mawra, the motion named and then named again. As-Sa'di's gloss, discussed with 52:10, says the motion lasts in turmoil with no rest. What the wordbook adds is the kind of motion the word carries. The words al-Qurtubi gathers for it belong to a bending palm, a running current and wind-blown dust, and the verse sets that word on the sky the surah has just called a roof raised high.",
            "bn": "আয়াতের গঠনও একই কথা বলে। তামূরু ক্রিয়ার পরেই আসে তারই ক্রিয়াবাচক বিশেষ্য মাওরা, একই নড়াচড়ার নাম দুবার। সা'দীর ব্যাখ্যা ৫২:১০ আয়াতের প্রবন্ধে আলোচিত হয়েছে: সেই নড়া চলতেই থাকবে অস্থিরতায়, কোনো বিরাম ছাড়া। শব্দকোষটি নতুন যা যোগ করে, তা হলো শব্দটির ভেতরের নড়ার ধরন। কুরতুবী এর জন্য যেসব প্রয়োগ জড়ো করেছেন, সেগুলো হেলে পড়া খেজুর গাছের, বয়ে চলা স্রোতের, বাতাসে ওড়া ধুলোর। আর আয়াত সেই শব্দটাই বসিয়েছে এমন আকাশের উপর, যাকে সূরাটি একটু আগেই সুউচ্চ ছাদ বলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Further Readings, Left Open",
          "bn": "আরও কয়েকটি মত, খোলা রেখে"
        },
        "p": [
          {
            "en": "Al-Qurtubi also carries readings that the list in at-Tabari does not. From Ibn 'Abbas he gives, without a chain: the sky will sway on that Day with all that is in it, and be thrown into turmoil. That wording differs from both reports at-Tabari relays from him, one of moving and one of splitting. Then, under it is said, comes a reading that moves the motion to the sky's dwellers: its people will revolve within it and surge into one another.",
            "bn": "কুরতুবী এমন কয়েকটি মতও আনেন, যা তাবারীর তালিকায় নেই। ইবন আব্বাস (রাঃ) থেকে তিনি সনদ ছাড়া বর্ণনা করেন: সেদিন আকাশ তার ভেতরের সবকিছু নিয়ে দুলবে, আর অস্থির হয়ে উঠবে। তাবারী তাঁর থেকে যে দুটি বর্ণনা এনেছেন, একটিতে নড়ে ওঠা আর অন্যটিতে ফেটে যাওয়া, এর ভাষা দুটোর থেকেই আলাদা। এরপর 'বলা হয়' দিয়ে আসে আরেকটি মত, যেখানে নড়াচড়াটা আকাশের বাসিন্দাদের: সেখানকার অধিবাসীরা তার ভেতরে ঘুরপাক খাবে, একে অপরের উপর ঢেউয়ের মতো আছড়ে পড়বে।"
          },
          {
            "en": "Al-Baghawi adds a name absent from the others: 'Ata' al-Khurasani, who said takhtalifu ajza'uha ba'duha fi ba'd, its parts will come and go among one another. Al-Baghawi then records, under it is said, that the sky will be in turmoil. 'Ata''s wording sits close to ad-Dahhak's surging of parts into one another, reported by at-Tabari, but it is a separate voice, and al-Baghawi gives it as such. He places it beside Qatadah's plain gloss, it will move.",
            "bn": "বাগাভী এমন একজনের নাম আনেন, যাঁর কথা অন্যদের কাছে নেই: আতা আল-খুরাসানী। তিনি বলেছেন, তাখতালিফু আজযাউহা বা'দুহা ফী বা'দ, অর্থাৎ তার অংশগুলো একে অপরের ভেতর দিয়ে আসা-যাওয়া করবে। এরপর বাগাভী 'বলা হয়' দিয়ে আনেন যে আকাশ অস্থির হয়ে উঠবে। তাবারী দাহহাক থেকে অংশগুলোর একে অপরের মধ্যে ঢেউ খেলার যে কথা এনেছেন, আতার ভাষা তার কাছাকাছি। তবু এটা আলাদা একটি কণ্ঠ, আর বাগাভী একে আলাদা করেই রেখেছেন, কাতাদার সাদামাটা ব্যাখ্যা 'নড়ে উঠবে'-এর পাশে।"
          },
          {
            "en": "The last reading in al-Qurtubi is the most technical. He attributes it to Ibn Bahr: the sky here is al-falak, the sphere, and its mawr is the disorder of its arrangement and the variation of its course. The Muyassar's gloss, its order breaks down, touches the same idea of a broken order. Neither al-Qurtubi nor al-Baghawi sets these readings against each other or names one of them as correct, and this article does not either. Al-falak is Ibn Bahr's word, and no modern astronomy should be read into it.",
            "bn": "কুরতুবীর শেষ মতটি সবচেয়ে পারিভাষিক। তিনি এটি ইবন বাহরের নামে বলেন: এখানে আকাশ মানে আল-ফালাক, অর্থাৎ ঘূর্ণায়মান মণ্ডল। আর তার মাওর মানে তার বিন্যাস এলোমেলো হয়ে যাওয়া, তার চলার পথ বদলে যাওয়া। মুয়াসসারের ব্যাখ্যায় 'তার শৃঙ্খলা ভেঙে পড়বে' কথাটিও শৃঙ্খলা ভাঙার একই ধারণা ছুঁয়ে যায়। কুরতুবী বা বাগাভী কেউই মতগুলোকে একটির বিরুদ্ধে আরেকটি দাঁড় করান না, কোনোটিকে সঠিক বলেও ঘোষণা করেন না। এ প্রবন্ধও তা করে না। আল-ফালাক ইবন বাহরের শব্দ, এর ভেতরে আধুনিক জ্যোতির্বিজ্ঞান খোঁজা ঠিক হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sky, Not the Earth",
          "bn": "আকাশ, জমিন নয়"
        },
        "p": [
          {
            "en": "Ibn Kathir's Arabic note on this verse is brief. He runs through the early glosses, moving from Ibn 'Abbas and Qatadah, splitting in a second report from Ibn 'Abbas, revolving from Mujahid, and ad-Dahhak's revolving and moving by the command of Allah with its parts surging into each other. Then he names at-Tabari's choice: wa hadha ikhtiyaru Ibn Jarir annahu al-taharruku fi istidara, this is Ibn Jarir's choice, that it is a moving in a revolving. At-Tabari's own gloss agrees: it revolves and tilts.",
            "bn": "এ আয়াতে ইবন কাসীরের আরবি আলোচনা সংক্ষিপ্ত। তিনি প্রাচীন ব্যাখ্যাগুলো এক নজরে দেখিয়ে যান। ইবন আব্বাস (রাঃ) ও কাতাদার কাছে নড়ে ওঠা। ইবন আব্বাস (রাঃ)-এর আরেক বর্ণনায় ফেটে যাওয়া। মুজাহিদের কাছে ঘুরতে থাকা। আর দাহহাকের কাছে আল্লাহর হুকুমে ঘোরা ও নড়া, অংশগুলো একে অপরের মধ্যে ঢেউ খেলবে। তারপর তিনি তাবারীর পছন্দের কথা বলেন: ওয়া হাযা ইখতিয়ারু ইবনি জারীর আন্নাহুত তাহাররুকু ফিসতিদারা। অর্থাৎ ইবন জারীরের পছন্দ হলো, এটা ঘুরতে ঘুরতে নড়া। তাবারীর নিজের ব্যাখ্যাও তাই বলে: আকাশ ঘুরবে আর হেলে পড়বে।"
          },
          {
            "en": "A reader of the abridged English Ibn Kathir will find something different. It renders ad-Dahhak as saying that the earth will violently spin and move by Allah's command. The Arabic has no earth in it: istidaratuha wa tahrikuha, its revolving and its moving, with the pronoun pointing back to the sky of the verse, and at-Tabari's two chains from ad-Dahhak say the same. This article follows the Arabic. The small slip is a reminder to check a striking line against its original before building a reflection on it.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ যিনি পড়েন, তিনি অন্য কিছু পাবেন। সেখানে দাহহাকের কথা অনুবাদ করা হয়েছে এভাবে: আল্লাহর হুকুমে জমিন প্রচণ্ড বেগে ঘুরবে ও নড়বে। অথচ আরবিতে জমিনের কোনো উল্লেখই নেই। সেখানে আছে ইসতিদারাতুহা ওয়া তাহরীকুহা, তার ঘোরা আর তার নড়া। এই 'তার' সর্বনাম ফিরে যায় আয়াতের আকাশের দিকে। দাহহাক থেকে তাবারীর দুটি সনদও একই কথা বলে। এ প্রবন্ধ আরবি পাঠ অনুসরণ করেছে। ছোট্ট এই ভুল মনে করিয়ে দেয়, অনুবাদে চমক লাগানো কোনো লাইন পেলে তার উপর ভাবনা দাঁড় করানোর আগে মূলের সঙ্গে মিলিয়ে নেওয়া চাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports Heard, Reports Weighed",
          "bn": "বর্ণনা শোনা, বর্ণনা যাচাই"
        },
        "p": [
          {
            "en": "None of the commentaries consulted attaches a hadith of the Prophet ﷺ to this verse, so none is quoted for it. One general narration, not about this verse, shows where these words were heard. The narration in al-Bukhari, quoted in full in the reflection on 52:1, records that the Messenger of Allah ﷺ recited at-Tur in the Maghrib prayer. The surah, with this verse inside it, was recited aloud at sunset in congregation.",
            "bn": "যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস জুড়ে দেয়নি। তাই এখানে কোনো হাদীস উদ্ধৃত হচ্ছে না। তবে একটি সাধারণ বর্ণনা, যা এ আয়াত নিয়ে নয়, দেখিয়ে দেয় এ কথাগুলো কোথায় শোনা যেত। বুখারীর যে বর্ণনা ৫২:১-এর আলোচনায় পুরোটা উদ্ধৃত হয়েছে, তাতে আছে, রাসূলুল্লাহ ﷺ মাগরিবের নামাযে সূরা তূর পড়েছেন। অর্থাৎ এ আয়াতসহ গোটা সূরাটি সূর্যাস্তের সময় জামাতে উঁচু আওয়াজে তিলাওয়াত হয়েছে।"
          },
          {
            "en": "Ibn Kathir's grouped note relays from the hafiz Ibn Abi al-Dunya, through Ja'far ibn Zayd al-'Abdi, a report that 'Umar ibn al-Khattab heard a man recite this surah at night as far as 52:7 and 52:8, and was deeply affected by it. His Arabic text gives the chain between those two names, which the abridged English leaves out, but it gives no grading, and the report concerns the two verses before this one. It is mentioned here for what it is, a report about a listener, and nothing in this article is built on it.",
            "bn": "ইবন কাসীরের সম্মিলিত আলোচনায় হাফিয ইবন আবিদ দুনিয়া থেকে, জাফর ইবন যায়দ আল-আবদীর সূত্রে, একটি বর্ণনা আছে। তাতে বলা হয়েছে, উমর ইবনুল খাত্তাব (রাঃ) রাতে এক ব্যক্তিকে এ সূরা তিলাওয়াত করতে শোনেন ৫২:৭ ও ৫২:৮ পর্যন্ত, আর তা তাঁকে গভীরভাবে নাড়া দেয়। তাঁর আরবি তাফসীরে এই দুই নামের মাঝের সনদটি আছে, সংক্ষিপ্ত ইংরেজি সংস্করণে তা বাদ পড়েছে। তবে তিনি এর কোনো মান বলেননি। বর্ণনাটি এ আয়াতের আগের দুটি আয়াত নিয়ে। এখানে এর উল্লেখ শুধু একজন শ্রোতার খবর হিসেবে। এ প্রবন্ধের কোনো কথা এর উপর দাঁড়িয়ে নেই।"
          },
          {
            "en": "The rest needs its labels too. The words of the Successors on mawr come in at-Tabari with chains he does not grade, as the article on 52:10 notes, and that article also records Ibn Zayd's frank line that we have no knowledge of the mawr. Al-Qurtubi's report from Ibn 'Abbas and his readings under it is said carry no chain; al-Baghawi's from 'Ata' al-Khurasani carries none either. The sources are firm that the sky will sway, and say much less about how.",
            "bn": "বাকি বর্ণনাগুলোরও মান জানিয়ে রাখা দরকার। মাওর নিয়ে তাবিঈদের কথা তাবারী এনেছেন সনদসহ, তবে সেগুলোর মান তিনি বলেননি। ৫২:১০ আয়াতের প্রবন্ধে তা উল্লেখ আছে। সেখানে ইবন যায়দের খোলামেলা কথাটিও আছে: মাওর সম্পর্কে আমাদের কোনো জ্ঞান নেই। কুরতুবী ইবন আব্বাস (রাঃ) থেকে যা এনেছেন আর 'বলা হয়' দিয়ে যেসব মত এনেছেন, তার কোনো সনদ নেই। আতা আল-খুরাসানী থেকে বাগাভীর বর্ণনারও সনদ নেই। আকাশ যে দুলবে, এ বিষয়ে সূত্রগুলো দৃঢ়। কীভাবে দুলবে, সে বিষয়ে তারা বলে অনেক কম।"
          }
        ]
      },
      {
        "h": {
          "en": "Stillness Overhead, Time Granted",
          "bn": "মাথার উপর স্থিরতা, হাতে সময়"
        },
        "p": [
          {
            "en": "The verdict this verse completes is addressed to someone: 'adhaba rabbika, the punishment of your Lord, and the Muyassar adds, O Messenger. The warning reaches every later listener through him ﷺ. Those who heard at-Tur in the Maghrib prayer heard it as the sun went down, under the very sky the verse describes. The listener does not need a picture of the Day to feel the weight of it. It is enough to look up at what has always stayed in place and remember that it is named here as the sign.",
            "bn": "যে রায় এ আয়াতে পূর্ণ হয়, তা একজনকে সম্বোধন করে বলা: আযাবা রাব্বিকা, তোমার রবের আযাব। মুয়াসসার যোগ করে, হে রাসূল। পরের প্রত্যেক শ্রোতার কাছে সতর্কবাণী পৌঁছেছে তাঁর ﷺ মাধ্যমে। যারা মাগরিবের নামাযে সূরা তূর শুনেছেন, তাঁরা শুনেছেন সূর্য ডোবার সময়, ঠিক সেই আকাশের নিচে, যার কথা আয়াতে আছে। সেদিনের ভার অনুভব করতে শ্রোতার কোনো ছবি আঁকার দরকার নেই। যে জিনিস চিরকাল নিজের জায়গায় থেকেছে, সেদিকে একবার তাকানোই যথেষ্ট। মনে রাখা যথেষ্ট যে এখানে ঠিক সেটাকেই আলামত বলা হয়েছে।"
          },
          {
            "en": "This needs saying plainly. In the Muyassar's gloss the punishment of 52:7 falls on the disbelievers, and 52:11 turns to the deniers. The verse describes what the text describes. It licenses nothing against any living person or community, and gives no reader the right to name who will stand under that punishment. Nor does it license reading any event of our own time as this Day: the commentators place it on the Day of Resurrection, at the end of the life of this world.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। মুয়াসসারের ব্যাখ্যায় ৫২:৭ আয়াতের আযাব আসবে কাফিরদের উপর, আর ৫২:১১ আয়াত কথা বলে মিথ্যা প্রতিপন্নকারীদের নিয়ে। আয়াত যা বর্ণনা করে, ঠিক ততটুকুই বর্ণনা করে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটা কোনো অনুমতি দেয় না। কে সেই আযাবের নিচে পড়বে, তা ঠিক করে দেওয়ার অধিকারও কোনো পাঠককে দেয় না। আমাদের কালের কোনো ঘটনাকে সেই দিন বলে ধরে নেওয়ার অনুমতিও এতে নেই। তাফসীরকারেরা একে রেখেছেন কিয়ামতের দিনে, দুনিয়ার জীবনের শেষে।"
          },
          {
            "en": "What the verse leaves the reader is closer to home. The sky has not swayed today, and that stillness is not a promise that it never will. It is time. Every evening it stays in place is an evening in which tawbah, prayer and putting right what was wronged are still open. The verse gives a sign rather than a date, so the fitting answer is not to calculate but to prepare, and to let the steady sky above be a daily reminder of the Day it will not be steady.",
            "bn": "আয়াতটি পাঠকের হাতে যা রেখে যায়, তা তার নিজের জীবনের কাছের কথা। আজ আকাশ দোলেনি। তবে এই স্থিরতা কোনো প্রতিশ্রুতি নয় যে কোনোদিন দুলবে না। এ হলো হাতে পাওয়া সময়। আকাশ যতগুলো সন্ধ্যা নিজের জায়গায় থাকে, ততগুলো সন্ধ্যায় তওবা, নামায আর অন্যের হক ফিরিয়ে দেওয়ার পথ খোলা থাকে। আয়াত তারিখ দেয়নি, দিয়েছে আলামত। তাই এর যথার্থ জবাব হিসাব কষা নয়, প্রস্তুতি নেওয়া। মাথার উপরের স্থির আকাশ হয়ে উঠুক রোজকার এক স্মারক, সেই দিনের, যেদিন তা আর স্থির থাকবে না।"
          }
        ]
      }
    ]
  },
  "52:10": {
    "sections": [
      {
        "h": {
          "en": "Three Words, Two Echoes",
          "bn": "তিন শব্দ, দুই প্রতিধ্বনি"
        },
        "p": [
          {
            "en": "Wa tasiru al-jibalu sayra: and the mountains will move, a real moving. In Arabic the verse is three words: a verb, its subject, and a verbal noun from the same root as the verb, s-y-r, to go or to travel. The motion is named and then named again. The verse before it is built the same way: yawma tamuru al-sama'u mawra, on the Day the sky sways, a swaying. Two short verses, each with its doubled root, one about what is above and one about what is below.",
            "bn": "ওয়া তাসীরুল জিবালু সাইরা: আর পাহাড়গুলো চলবে, সত্যিকারের চলা। আরবিতে আয়াতটিতে মাত্র তিনটি শব্দ। একটি ক্রিয়া, তার কর্তা, আর সেই ক্রিয়ার ধাতু থেকেই গড়া একটি ক্রিয়াবাচক বিশেষ্য। ধাতুটা স-য়-র, যার অর্থ চলা বা পথ পাড়ি দেওয়া। চলার কথা একবার বলে আবার বলা হলো। আগের আয়াতের গড়নও হুবহু এক: ইয়াওমা তামূরুস সামাউ মাওরা, যেদিন আকাশ দুলবে, প্রবল দোলা। দুটি ছোট আয়াত, প্রতিটিতে একই ধাতু দুবার। একটি উপরের কথা বলে, অন্যটি নিচের।"
          },
          {
            "en": "Both verses hang on what came just before them. Allah has sworn by the Mount, the inscribed Book, the frequented House, the raised roof and the sea, and the answer to the oath is 52:7 and 52:8: the punishment of your Lord will surely fall, and nothing can avert it. At-Tabari says the word yawm, Day, in 52:9 is joined to waqi', will fall. Al-Qurtubi says the same and spells it out: the punishment falls on them on the Day of Resurrection, the Day on which the sky sways. The wa that opens 52:10 adds the mountains to that same Day.",
            "bn": "দুটো আয়াতেরই অর্থ বাঁধা ঠিক আগের কথার সঙ্গে। আল্লাহ শপথ করেছেন তূর পাহাড়ের, লিখিত কিতাবের, আবাদ ঘরের, সুউচ্চ ছাদের আর সমুদ্রের। শপথের জবাব আসে ৫২:৭ ও ৫২:৮ আয়াতে: তোমার রবের শাস্তি অবশ্যই আসবে, কেউ তা ঠেকাতে পারবে না। তাবারী বলেন, ৫২:৯ আয়াতের ইয়াওম (দিন) শব্দটি জুড়ে আছে ওয়াকি' (আপতিত হবে) শব্দের সঙ্গে। কুরতুবীও একই কথা বলেন, আরও খুলে: শাস্তি তাদের উপর আসবে কিয়ামতের দিন, যেদিন আকাশ দুলবে। ৫২:১০ আয়াতের শুরুর ওয়া সেই একই দিনে পাহাড়গুলোকেও যোগ করে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Travel That Ends in Dust",
          "bn": "যে চলার শেষ ধুলোয়"
        },
        "p": [
          {
            "en": "What does sayr mean here? At-Tabari answers in one line: the mountains move from their places on the earth, a moving, and become haba'an munbaththan, dust scattered abroad. Al-Baghawi has them cease from their places and become haba'an manthuran, dust strewn about. Ibn Kathir in his Arabic tafsir writes that they go away and become scattered dust, and are torn up and blown away. In each of these the verb of travel ends in disappearance. The mountains do not arrive anywhere; they come apart.",
            "bn": "এখানে সাইর মানে কী? তাবারীর জবাব একটিমাত্র বাক্যে: পাহাড়গুলো পৃথিবীর বুকে নিজেদের জায়গা থেকে সরে চলবে, তারপর হয়ে যাবে হাবাআম মুম্বাসসা, চারদিকে ছড়ানো ধুলো। বাগাভী বলেন, পাহাড় নিজের জায়গা থেকে সরে যাবে আর হবে হাবাআম মানসূরা, বিক্ষিপ্ত ধুলিকণা। ইবন কাসীর তাঁর আরবি তাফসীরে লেখেন, পাহাড় চলে যাবে, ছড়ানো ধুলো হয়ে যাবে, সমূলে উপড়ে উড়িয়ে দেওয়া হবে। লক্ষ করুন, প্রতিটি ব্যাখ্যায় চলার ক্রিয়াটা গিয়ে থামে মিলিয়ে যাওয়ায়। পাহাড় কোথাও গিয়ে পৌঁছায় না, ভেঙে খান খান হয়ে যায়।"
          },
          {
            "en": "The abridged English Ibn Kathir keeps the same line: the mountains will fade away and become scattered particles of dust blown away by the wind. The Muyassar, which keeps to short plain sentences, puts it in two steps: the mountains leave their places and move as clouds move. So even among the briefest commentaries there are two pictures. In one, the moving is the start of their vanishing. In the other, the moving is a drift, like cloud across the sky. Al-Qurtubi, as the next section shows, keeps both.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণও একই পথে চলে: পাহাড়গুলো মিলিয়ে যাবে, বাতাসে উড়ে যাওয়া ধুলিকণা হয়ে ছড়িয়ে পড়বে। মুয়াসসার ছোট ছোট সহজ বাক্যে কথা বলে। সেখানে বিষয়টা দুই ধাপে: পাহাড় নিজের জায়গা ছেড়ে যাবে, আর চলবে মেঘের চলার মতো। তাহলে সবচেয়ে সংক্ষিপ্ত ব্যাখ্যাগুলোর মধ্যেই দুটো ছবি পাওয়া যায়। একটিতে চলাটাই বিলীন হওয়ার শুরু। অন্যটিতে চলা মানে ভেসে যাওয়া, আকাশে মেঘ যেভাবে ভেসে যায়। পরের অংশে দেখা যাবে, কুরতুবী দুটো ছবিই রেখে দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Levelled, or Drifting Like Cloud",
          "bn": "মাটির সমান, নাকি মেঘের মতো"
        },
        "p": [
          {
            "en": "Al-Qurtubi's note on the verse is short, but it holds a real difference. He first reports Muqatil: the mountains move from their places until they are level with the earth. Then, with the words wa qila, and it is said, he gives a second reading: they move as clouds move today, in this world. He reports Muqatil's words without a chain, and the second view has no named source, so neither comes with a grading. He does not choose between them.",
            "bn": "আয়াতটির উপর কুরতুবীর আলোচনা ছোট, কিন্তু তাতে সত্যিকারের একটা মতভেদ আছে। প্রথমে তিনি মুকাতিলের কথা আনেন: পাহাড়গুলো নিজেদের জায়গা থেকে চলতে চলতে শেষে মাটির সঙ্গে সমান হয়ে যাবে। তারপর ওয়া কীলা, অর্থাৎ বলা হয়েছে, এই শব্দে দ্বিতীয় ব্যাখ্যাটি আনেন: পাহাড় চলবে, যেমন আজ এই দুনিয়ায় মেঘ চলে। মুকাতিলের কথা তিনি কোনো সনদ ছাড়াই উদ্ধৃত করেছেন। দ্বিতীয় মতের কোনো বক্তার নামও নেই। তাই কোনোটির সঙ্গেই মানের বিচার আসেনি। দুটোর মধ্যে তিনি কোনোটিকে বেছেও নেননি।"
          },
          {
            "en": "For the second reading al-Qurtubi names its bayan, its clarification, from the Qur'an itself, 27:88: wa tara al-jibala tahsabuha jamidatan wa hiya tamurru marra al-sahab, and you see the mountains and think them firmly fixed, while they pass as the clouds pass. Muqatil's reading looks to where the process ends, the mountains flattened into the ground. The cloud reading looks at the motion itself, its lightness and its drift. This article keeps the two side by side, exactly as al-Qurtubi keeps them.",
            "bn": "দ্বিতীয় ব্যাখ্যার বায়ান বা স্পষ্টীকরণ কুরতুবী আনেন কুরআন থেকেই, ২৭:৮৮ আয়াত: ওয়া তারাল জিবালা তাহসাবুহা জামিদাতাও ওয়া হিয়া তামুররু মাররাস সাহাব। তুমি পাহাড় দেখে ভাবো তা অনড়, অথচ তা চলছে মেঘের চলার মতো। মুকাতিলের ব্যাখ্যা তাকায় শেষ পরিণতির দিকে, যেখানে পাহাড় মাটিতে মিশে সমতল হয়ে যায়। মেঘের ব্যাখ্যা তাকায় চলাটার দিকে, তার হালকা ভাব আর ভেসে যাওয়ার দিকে। কুরতুবী যেমন দুটোকে পাশাপাশি রেখেছেন, এ লেখাও তেমনি দুটি মতকেই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Event, Three Verb Forms",
          "bn": "এক ঘটনা, ক্রিয়ার তিন রূপ"
        },
        "p": [
          {
            "en": "Al-Qurtubi closes his note with a pointer: this meaning has already been covered in al-Kahf. His note there is on 18:47, wa yawma nusayyiru al-jibal, and the Day We set the mountains moving, and that note quotes 52:10 itself. In 18:47 the verb is causative and the speaker is Allah: We set them in motion. In 52:10 the same root comes as a plain verb with the mountains as its subject. One verse names the One who moves them; the other shows only the mountains on the move.",
            "bn": "আলোচনার শেষে কুরতুবী একটা ইশারা দেন: এ অর্থের কথা সূরা কাহফে আগেই বলা হয়েছে। সেখানে তাঁর আলোচনা ১৮:৪৭ আয়াতের উপর: ওয়া ইয়াওমা নুসাইয়িরুল জিবাল, আর যেদিন আমি পাহাড়গুলোকে চালিয়ে দেব। সেই আলোচনায় তিনি ৫২:১০ আয়াতটিও উদ্ধৃত করেন। ১৮:৪৭ আয়াতে ক্রিয়াটি অন্যকে দিয়ে করানোর রূপে, আর বক্তা আল্লাহ নিজে: আমি তাদের চালাব। ৫২:১০ আয়াতে একই ধাতু এসেছে সাধারণ ক্রিয়া হয়ে, কর্তা পাহাড়। এক আয়াত বলে দেয় কে চালান। অন্য আয়াত শুধু দেখায় পাহাড় চলছে।"
          },
          {
            "en": "In that note al-Qurtubi also gives the readings of 18:47. Several reciters, Abu 'Amr and Ibn 'Amir among them, read tusayyaru al-jibalu, the mountains will be set moving, and he gives 81:3 as its support: wa idha al-jibalu suyyirat, and when the mountains are set moving. Ibn Muhaysin and Mujahid read tasiru al-jibalu, the mountains will move, and its support, he says, is our verse. Abu 'Ubayd preferred nusayyiru, with the first person, because the verse goes on, wa hasharnahum, and We gathered them.",
            "bn": "সেই আলোচনায় কুরতুবী ১৮:৪৭ আয়াতের কিরাআতগুলোও উল্লেখ করেন। আবু আমর ও ইবন আমিরসহ কয়েকজন কারী পড়েছেন তুসাইয়ারুল জিবালু, পাহাড়গুলোকে চালানো হবে। এর পক্ষে তিনি দলিল দেন ৮১:৩ আয়াত: ওয়া ইযাল জিবালু সুয়্যিরাত, আর যখন পাহাড়গুলোকে চালানো হবে। ইবন মুহাইসিন ও মুজাহিদ পড়েছেন তাসীরুল জিবালু, পাহাড়গুলো চলবে। তিনি বলেন, এর দলিল আমাদের এই আয়াতটিই। আবু উবাইদ পছন্দ করেছেন নুসাইয়িরু, অর্থাৎ আল্লাহর নিজের মুখে 'আমি চালাব'। কারণ আয়াতটি এগিয়ে গিয়ে বলে ওয়া হাশারনাহুম, আর আমি তাদের একত্র করব।"
          },
          {
            "en": "His note on 18:47 also sets out a sequence. Allah removes the mountains from their places on the face of the earth and moves them as clouds are moved, as He says in 27:88; then they are broken and fall back to the earth, as He says in 56:5 and 56:6: wa bussati al-jibalu bassa, fa-kanat haba'an munbaththa, and the mountains are crumbled to powder and become dust scattered abroad. In that note the two pictures from 52:10 are not rivals but stages: first the drift like cloud, then the crumbling into dust.",
            "bn": "১৮:৪৭ আয়াতের আলোচনায় তিনি একটা ধারাবাহিকতাও সাজান। আল্লাহ পাহাড়গুলোকে পৃথিবীর বুকে তাদের জায়গা থেকে সরিয়ে মেঘের মতো চালাবেন, যেমন ২৭:৮৮ আয়াতে বলেছেন। তারপর সেগুলো ভেঙে চুরমার হয়ে মাটিতে ফিরে আসবে, যেমন ৫৬:৫ ও ৫৬:৬ আয়াতে: ওয়া বুস্সাতিল জিবালু বাস্সা, ফাকানাত হাবাআম মুম্বাসসা। পাহাড়গুলো গুঁড়ো গুঁড়ো হবে, তারপর হয়ে যাবে চারদিকে ছড়ানো ধুলো। সেই আলোচনায় ৫২:১০ আয়াতের দুই ছবি আর প্রতিদ্বন্দ্বী থাকে না, হয়ে যায় দুই ধাপ। আগে মেঘের মতো ভেসে চলা, তারপর ধুলো হয়ে ভেঙে পড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Stage After Stage",
          "bn": "ধাপে ধাপে বিলীন"
        },
        "p": [
          {
            "en": "As-Sa'di gives the fullest sequence in his note on 52:10. The mountains leave their places and move as clouds move; they take on colours like carded wool, ka-l-'ihni al-manfush; then they are scattered until they become like dust. On 18:47 he tells it again in slightly different steps: Allah removes them from their places and makes them a heap of sand, then like carded wool, then they dwindle and fade away into scattered dust, and the earth is laid bare as a level plain with no crookedness and no rise in it.",
            "bn": "৫২:১০ আয়াতের আলোচনায় সবচেয়ে বিস্তারিত ধারাবাহিকতা দেন সা'দী। পাহাড়গুলো নিজেদের জায়গা ছেড়ে মেঘের মতো চলবে। ধুনা পশমের মতো নানা রং ধরবে, কাল ইহনিল মানফূশ। তারপর ছড়িয়ে পড়তে পড়তে হয়ে যাবে ধুলোর মতো। ১৮:৪৭ আয়াতে তিনি একই কথা বলেন একটু ভিন্ন ধাপে। আল্লাহ সেগুলোকে জায়গা থেকে সরিয়ে বালির স্তূপ বানাবেন, তারপর ধুনা পশমের মতো। তারপর সেগুলো ক্ষয়ে ক্ষয়ে মিলিয়ে যাবে, হয়ে যাবে ছড়ানো ধুলো। আর পৃথিবী খোলা পড়ে থাকবে সমতল ময়দান হয়ে, যেখানে না আছে কোনো বাঁক, না কোনো উঁচু টিলা।"
          },
          {
            "en": "Then he gives the reason the verse paints it at all: all of that is for the vastness of the terror of the Day of Resurrection, and for the alarming matters and unsettling quakes in it, which have shaken these huge bodies. And he ends with a question: fa-kayfa bi-l-adamiyyi al-da'if, so how then the weak human being? The mountain is not the subject of his lesson; it is the measure. If the most massive things on earth cannot hold their places, the listener is left to ask where he himself will stand.",
            "bn": "তারপর তিনি বলেন, আয়াত কেন এ ছবি আঁকে। এসব এ কারণে যে কিয়ামতের দিনের আতঙ্ক হবে বিরাট। সেদিনের আতঙ্কজাগানো ঘটনা আর অস্থির করে দেওয়া কম্পন এই বিশাল বস্তুগুলোকেও নাড়িয়ে দেবে। শেষে তিনি একটা প্রশ্ন রাখেন: ফাকাইফা বিল আদামিয়্যিদ দঈফ, তাহলে দুর্বল মানুষের কী অবস্থা হবে? তাঁর শিক্ষার আসল বিষয় পাহাড় নয়, পাহাড় এখানে মাপকাঠি। পৃথিবীর সবচেয়ে ভারী জিনিসও যদি জায়গায় টিকে থাকতে না পারে, তবে শ্রোতাকে নিজেকেই জিজ্ঞেস করতে হয়, সে নিজে কোথায় দাঁড়াবে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sky That Sways Above",
          "bn": "মাথার উপরে দুলন্ত আকাশ"
        },
        "p": [
          {
            "en": "52:10 is the second half of a pair, and its partner deserves a close reading. On mawr in 52:9 at-Tabari gives his own gloss first: the sky revolves and sways. He then lists the early reports with their chains: from Ibn 'Abbas, a moving; from Mujahid, it revolves, a revolving; from Qatadah, its moving; from ad-Dahhak, its revolving and moving by the command of Allah, its parts surging into one another. A second report from Ibn 'Abbas, by another chain, says the sky splits apart.",
            "bn": "৫২:১০ আয়াত একটি জোড়ার দ্বিতীয় অর্ধেক। তার সঙ্গীটিকেও মন দিয়ে পড়া দরকার। ৫২:৯ আয়াতের মাওর শব্দের ব্যাখ্যায় তাবারী আগে নিজের অর্থ দেন: আকাশ ঘুরবে আর দোল খাবে। তারপর সনদসহ পূর্বসূরিদের বর্ণনা সাজান। ইবন আব্বাস (রাঃ) থেকে: নড়াচড়া। মুজাহিদ থেকে: ঘুরবে, প্রবল ঘূর্ণন। কাতাদা থেকে: তার নড়ে ওঠা। দাহহাক থেকে: আল্লাহর হুকুমে তার ঘূর্ণন আর নড়াচড়া, তার এক অংশ আরেক অংশে ঢেউয়ের মতো আছড়ে পড়বে। ইবন আব্বাস (রাঃ) থেকে ভিন্ন সনদে আরেকটি বর্ণনা বলে, আকাশ ফেটে যাবে।"
          },
          {
            "en": "Al-Baghawi says the sky will revolve as a millstone revolves and tilt with its people as a ship tilts, and adds that mawr in the language gathers all these senses: going and coming, wavering, revolving and agitation. Ma'arif al-Qur'an gives the word's lexical meaning as violent shaking, or movement caused by unrest. As-Sa'di says the sky revolves and is agitated, its motion lasting in turmoil with no rest. The Muyassar says the sky moves, its order breaks down and its parts are thrown into disorder, at the end of the life of this world.",
            "bn": "বাগাভী বলেন, আকাশ ঘুরবে যাঁতার মতো, আর তার বাসিন্দাদের নিয়ে কাত হবে যেমন জাহাজ কাত হয়। তিনি যোগ করেন, ভাষায় মাওর শব্দটি এ সবকটি অর্থ ধরে রাখে: যাওয়া-আসা, দোল খাওয়া, ঘূর্ণন আর অস্থিরতা। মাআরিফুল কুরআন শব্দটির আভিধানিক অর্থ দেয় প্রচণ্ড ঝাঁকুনি, বা অস্থিরতা থেকে জাগা নড়াচড়া। সা'দী বলেন, আকাশ ঘুরবে আর টলমল করবে, তার গতি চলতেই থাকবে অস্থির হয়ে, কোনো বিরাম ছাড়া। মুয়াসসার বলে, দুনিয়ার জীবনের শেষে আকাশ নড়ে উঠবে, তার শৃঙ্খলা ভেঙে পড়বে, অংশগুলো এলোমেলো হয়ে যাবে।"
          },
          {
            "en": "One small detail joins the two verses. To illustrate mawr, at-Tabari reports that Abu 'Ubayda Ma'mar ibn al-Muthanna recited a line of al-A'sha describing a woman's walk as mawr al-sahaba, the swaying of a cloud, neither slow nor hurried; others, he notes, recite it marr al-sahaba, the passing of a cloud. Al-Qurtubi and Ibn Kathir quote the line as well. So the cloud turns up on both sides of the pair: the sky's motion glossed with a cloud's gait, and the mountains' motion likened, in one reading, to cloud.",
            "bn": "ছোট্ট একটা খুঁটিনাটি দুই আয়াতকে জুড়ে দেয়। মাওর বোঝাতে তাবারী জানান, আবু উবাইদা মা'মার ইবনুল মুসান্না কবি আ'শার একটি পঙ্‌ক্তি আবৃত্তি করতেন। তাতে এক নারীর হাঁটাকে বলা হয়েছে মাওরুস সাহাবা, মেঘের দোল খেয়ে চলা, না ধীর, না তাড়াহুড়ো। তাবারী এটাও জানান, অন্যরা পঙ্‌ক্তিটি পড়েন মাররুস সাহাবা, মেঘের পেরিয়ে যাওয়া। কুরতুবী ও ইবন কাসীরও পঙ্‌ক্তিটি উদ্ধৃত করেন। ফলে জোড়ার দুই দিকেই মেঘ এসে পড়ে। আকাশের দোলাকে বোঝানো হয় মেঘের চলন দিয়ে, আর এক ব্যাখ্যায় পাহাড়ের চলাকে তুলনা করা হয় মেঘের সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Description Stops",
          "bn": "বর্ণনার সীমানা যেখানে"
        },
        "p": [
          {
            "en": "This is a scene from the unseen, and the commentators handle it with restraint. Ibn Zayd, reported by at-Tabari on 52:9, says: this is the Day of Resurrection; as for the mawr, we have no knowledge of it. None of the commentaries consulted here explains how the mountains will move or what the swaying of the sky consists of. They give word meanings, likenesses from the Qur'an and the effect on the heart, and stop there. This article stops there too, and adds no physics or geology that the sources do not contain.",
            "bn": "এটি গায়েবের জগতের দৃশ্য, আর তাফসীরকারেরা একে সামলান সংযমের সঙ্গে। তাবারী ৫২:৯ আয়াতে ইবন যায়দের কথা উদ্ধৃত করেন: এটা কিয়ামতের দিন। আর মাওর, সে সম্পর্কে আমাদের কোনো জ্ঞান নেই। এখানে যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই বলে না পাহাড় কীভাবে চলবে বা আকাশের দোলা আসলে কী দিয়ে গড়া। তাঁরা শব্দের অর্থ দেন, কুরআন থেকে উপমা আনেন, হৃদয়ে এর ছাপ কেমন পড়ে তা দেখান, তারপর থেমে যান। এ লেখাও সেখানেই থামছে। উৎসে নেই এমন কোনো পদার্থবিদ্যা বা ভূতত্ত্ব এখানে জোড়া হয়নি।"
          },
          {
            "en": "The reports themselves deserve their labels. The words of Ibn 'Abbas, Mujahid, Qatadah and ad-Dahhak on 52:9 come in at-Tabari with chains that he does not grade, and the two reports from Ibn 'Abbas do not agree with each other. Muqatil's reading of 52:10 comes in al-Qurtubi with no chain at all, and the cloud reading is introduced only as it is said. No commentary consulted attaches a hadith of the Prophet ﷺ to this verse, so none is quoted here.",
            "bn": "বর্ণনাগুলোর গায়েও ঠিক ঠিক পরিচয় লেখা থাকা দরকার। ৫২:৯ আয়াতে ইবন আব্বাস (রাঃ), মুজাহিদ, কাতাদা ও দাহহাকের কথা তাবারী এনেছেন সনদসহ, কিন্তু সনদের মান বিচার করেননি। ইবন আব্বাস (রাঃ) থেকে আসা দুটি বর্ণনাও একে অন্যের সঙ্গে মেলে না। ৫২:১০ আয়াতে মুকাতিলের ব্যাখ্যা কুরতুবী এনেছেন কোনো সনদ ছাড়াই। মেঘের ব্যাখ্যাটি এসেছে শুধু 'বলা হয়েছে' কথাটি দিয়ে। দেখা তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদিস যুক্ত করেনি, তাই এখানে কোনো হাদিস উদ্ধৃত হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Woe That Follows",
          "bn": "পরের আয়াতের সতর্কবাণী"
        },
        "p": [
          {
            "en": "The next verse turns from the scene to what it means for people: fa-waylun yawma'idhin li-l-mukadhdhibin, then woe that Day to the deniers, and 52:12 describes them as those who play in empty talk. In the abridged Ibn Kathir that woe is Allah's punishment and affliction directed at them, and their playing is living in falsehood and making the religion a subject of mockery and jest. The woe is fixed to yawma'idhin, that Day: the Day of 52:9 and 52:10, when the sky sways and the mountains move.",
            "bn": "পরের আয়াত দৃশ্য থেকে ফেরে মানুষের দিকে: ফাওয়াইলুই ইয়াওমাইযিল লিল মুকাযযিবীন, সেদিন দুর্ভোগ মিথ্যা প্রতিপন্নকারীদের জন্য। ৫২:১২ আয়াত তাদের পরিচয় দেয়: যারা অর্থহীন কথায় মেতে খেলা করে। ইবন কাসীরের সংক্ষিপ্ত সংস্করণে এই দুর্ভোগ হলো তাদের দিকে পাঠানো আল্লাহর শাস্তি আর বিপদ। আর তাদের খেলা মানে বাতিলের মধ্যে জীবন কাটানো, দ্বীনকে ঠাট্টা-তামাশার বিষয় বানানো। দুর্ভোগ বাঁধা আছে ইয়াওমাইযিন শব্দে, অর্থাৎ সেই দিনে। ৫২:৯ ও ৫২:১০ আয়াতের দিন, যেদিন আকাশ দুলবে আর পাহাড় চলবে।"
          },
          {
            "en": "This needs saying plainly. The verses describe a group the Qur'an identifies by what they did: they denied, and they played. They license nothing against any living person or community, and no reader is given the right to point at someone and place him under this woe. The verse is aimed inward first. The question it leaves is not who the deniers around me are, but whether the swaying sky and the moving mountains are real to me, or only a picture I admire and set aside.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতগুলো এমন এক দলের বর্ণনা দেয়, যাদের কুরআন চিনিয়েছে তাদের কাজ দিয়ে: তারা মিথ্যা বলে উড়িয়ে দিয়েছে, আর খেলায় মেতে থেকেছে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কাউকে আঙুল তুলে এই দুর্ভোগের নিচে দাঁড় করানোর অধিকার কোনো পাঠককে দেওয়া হয়নি। আয়াতের তির আগে নিজের দিকে। প্রশ্নটা তাই এই নয় যে আমার আশপাশে অস্বীকারকারী কারা। প্রশ্নটা হলো, দুলন্ত আকাশ আর চলন্ত পাহাড় কি আমার কাছে সত্য, নাকি শুধু এক সুন্দর ছবি, যা দেখে সরিয়ে রাখি?"
          }
        ]
      },
      {
        "h": {
          "en": "Things That Only Look Fixed",
          "bn": "যা শুধু অটল দেখায়"
        },
        "p": [
          {
            "en": "The verse al-Qurtubi brings in, 27:88, has a phrase that stays with the reader: tahsabuha jamidatan, you think them firmly fixed. A mountain is the natural picture of what does not change, and on that Day the thought is overturned. As-Sa'di's question can be carried a step further, in the reader's own life. If the mountains leave their places, what of the plans, the possessions and the standing that a person treats as if they were mountains, solid enough to lean the whole weight of a life upon?",
            "bn": "কুরতুবী যে আয়াতটি টেনে আনেন, সেই ২৭:৮৮ আয়াতে একটা কথা মনে গেঁথে থাকে: তাহসাবুহা জামিদাহ, তুমি ভাবো এগুলো অনড়। যা বদলায় না, তার স্বাভাবিক ছবি হলো পাহাড়। আর সেদিন এই ধারণাটাই উল্টে যাবে। সা'দীর প্রশ্নটাকে পাঠক নিজের জীবনে আরেক ধাপ এগিয়ে নিতে পারেন। পাহাড়ই যদি জায়গা ছেড়ে যায়, তবে সেই পরিকল্পনা, সম্পদ আর মর্যাদার কী হবে, যেগুলোকে মানুষ পাহাড়ের মতো মজবুত ভেবে গোটা জীবনের ভার তুলে দেয়?"
          },
          {
            "en": "None of this is meant to frighten for its own sake. The oath at the start of the surah was about a punishment that falls on the deniers, and the surah describes it so that a listener may take heed while there is still time. The practical reading is modest. Hold the things of this world as things that move, and give your real trust to the One who sets the mountains moving and is not moved. Then the scene of 52:10 is less a spectacle to watch than a reminder of where to stand.",
            "bn": "এর কিছুই শুধু ভয় দেখানোর জন্য নয়। সূরার শুরুর শপথ ছিল সেই শাস্তি নিয়ে, যা মিথ্যা প্রতিপন্নকারীদের উপর আসবে। সূরা তা বর্ণনা করে, যাতে শ্রোতা সময় থাকতেই সাবধান হয়। এর বাস্তব শিক্ষা খুব সাদামাটা। দুনিয়ার জিনিসগুলোকে ধরুন চলমান জিনিস হিসেবে। আর আসল ভরসা রাখুন সেই একজনের উপর, যিনি পাহাড় চালান অথচ নিজে টলেন না। তখন ৫২:১০ আয়াতের দৃশ্যটা আর তাকিয়ে দেখার মতো কোনো তামাশা থাকে না। হয়ে ওঠে এক স্মরণ: কোথায় দাঁড়াতে হবে।"
          }
        ]
      }
    ]
  },
  "52:13": {
    "sections": [
      {
        "h": {
          "en": "The Day the Woe Falls",
          "bn": "যেদিন সেই দুর্ভোগ নামে"
        },
        "p": [
          {
            "en": "Yawma yuda''una ila nari jahannama da''a: the Day they are shoved towards the fire of Hell with a shove. In Arabic it is six words, and it opens with the same word as 52:9, yawma, the Day. The passage has already said in 52:7 and 52:8 that the punishment of your Lord will fall and that nothing can hold it off. Then 52:11 pronounced woe, that Day, on the deniers, and 52:12 described them as people who play in empty talk. This verse now says what that Day will hold for them.",
            "bn": "ইয়াওমা ইউদা‘‘উনা ইলা নারি জাহান্নামা দা‘‘আ: যেদিন তাদের ধাক্কা দিয়ে জাহান্নামের আগুনের দিকে ঠেলে নেওয়া হবে, প্রচণ্ড ধাক্কায়। আরবিতে ছয়টি শব্দ। শুরু সেই শব্দ দিয়ে, যা দিয়ে ৫২:৯ শুরু হয়েছিল: ইয়াওমা, যেদিন। এর আগে ৫২:৭ ও ৫২:৮ জানিয়ে দিয়েছে, তোমার প্রতিপালকের আযাব ঘটবেই, কেউ তা ঠেকাতে পারবে না। তারপর ৫২:১১ সেদিন মিথ্যা প্রতিপন্নকারীদের জন্য দুর্ভোগ ঘোষণা করেছে, আর ৫২:১২ তাদের পরিচয় দিয়েছে: যারা অসার কথার খেলায় মেতে থাকে। এবার এই আয়াত বলছে, সেই দিন তাদের জন্য কী নিয়ে আসবে।"
          },
          {
            "en": "At-Tabari reads the opening word grammatically. He calls yawma here a rendering of, and a substitute for, yawma'idhin, the 'that Day' of 52:11, and he paraphrases the sense: woe to the deniers on the Day they are shoved. Al-Qurtubi says the same in a single line, that yawma is a substitute (badal) for yawma'idhin. On this reading the verse is not a fresh scene attached to the passage. It names the very Day of the woe, so the threat of 52:11 and the shove of 52:13 run on as a single sentence.",
            "bn": "তাবারী প্রথম শব্দটিকে ব্যাকরণের দিক থেকে পড়েন। তাঁর মতে এখানে ইয়াওমা শব্দটি ৫২:১১-এর ইয়াওমাইযিন, অর্থাৎ 'সেদিন', তার ব্যাখ্যা এবং তার জায়গায় বসা শব্দ। অর্থটা তিনি খুলে বলেন এভাবে: যেদিন তাদের ধাক্কা দেওয়া হবে, সেদিন মিথ্যা প্রতিপন্নকারীদের জন্য দুর্ভোগ। কুরতুবীও ছোট্ট এক বাক্যে একই কথা বলেন: ইয়াওমা হলো ইয়াওমাইযিনের বদল। এভাবে পড়লে আয়াতটি আলাদা কোনো নতুন দৃশ্য নয়। দুর্ভোগের সেই দিনটিরই নাম এটি বলে দিচ্ছে। ফলে ৫২:১১-এর হুঁশিয়ারি আর ৫২:১৩-এর ধাক্কা মিলে একটাই বাক্য হয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Shove at the Nape",
          "bn": "ঘাড়ের পেছনে ধাক্কা"
        },
        "p": [
          {
            "en": "The verb is da'', with its last consonant doubled, and here it stands so that the act falls on them: yuda''una, they are shoved. At-Tabari defines it as being pushed with irhaq and iz'aj, a crushing pressure that harries and unsettles. He anchors the word in everyday speech: a speaker says da'a'tu fi qafahu, I shoved at the back of his neck, when he has pushed someone there. Al-Qurtubi lays out the forms, da'a'tuhu ada''uhu da''an, and explains them as plainly as possible: I pushed him.",
            "bn": "ক্রিয়ার মূল দা‘‘, যার শেষ অক্ষরটি দুবার উচ্চারিত হয়। আয়াতে তা এসেছে এমনভাবে যে কাজটা তাদের উপর ঘটছে: ইউদা‘‘উনা, তাদের ধাক্কা দেওয়া হবে। তাবারী এর সংজ্ঞা দেন: ইরহাক ও ইয‘আজ সহকারে ধাক্কা, অর্থাৎ এমন চাপ যা দম ফেলতে দেয় না, আর এমন তাড়া যা অস্থির করে তোলে। শব্দটিকে তিনি রোজকার কথার সঙ্গে মিলিয়ে দেখান: কারও ঘাড়ের পেছনে ধাক্কা দিলে বলা হয়, দা‘আ‘তু ফী কাফাহু, আমি তার ঘাড়ের পেছনে ধাক্কা দিলাম। কুরতুবী শব্দের রূপগুলো সাজিয়ে দেন, দা‘আ‘তুহু আদু‘‘উহু দা‘‘আন, আর মানেটা বলেন একেবারে সোজা কথায়: আমি তাকে ধাক্কা দিলাম।"
          },
          {
            "en": "The verse then closes with a noun from the same root: da''an, a shove. The sentence thus begins and ends with the same act, and nothing in its six words softens it. There is no mention of walking, of being led, or of anyone going of his own accord. People who once went wherever their talk and their play carried them are now moved by force, and the only direction the verse knows is towards the fire. The doubled wording presses the act home before the next verse has said a word.",
            "bn": "আয়াতটি শেষ হয় একই মূলের আরেকটি শব্দে: দা‘‘আন, ধাক্কা। বাক্যের শুরু আর শেষ তাই একই কাজে বাঁধা, আর ছয়টি শব্দের কোথাও কোনো নরম সুর নেই। হেঁটে যাওয়ার কথা নেই, কেউ পথ দেখিয়ে নিয়ে যাচ্ছে এমন কথা নেই, কেউ নিজের ইচ্ছায় যাচ্ছে সে কথাও নেই। একসময় যারা নিজেদের আলাপ আর খেলার টানে যেদিকে খুশি গেছে, এখন তাদের জোর করে সরানো হচ্ছে। আয়াতে দিক একটাই, আগুনের দিক। পরের আয়াত মুখ খোলার আগেই এই দ্বিগুণ শব্দ কাজটাকে মনে গেঁথে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Sense, Many Chains",
          "bn": "এক অর্থ, বহু সূত্র"
        },
        "p": [
          {
            "en": "At-Tabari says that the people of interpretation held what he held, and he lists them. From Ibn 'Abbas he carries the gloss by three separate routes. In the first, they are pushed at their necks until they reach the Fire. In the second, simply: they are pushed. In the third: they are pushed into it with a push. 'Ikrima gives the same words with the fire of Hell named, and Mujahid, through Ibn Abi Najih by two chains, says only: they are pushed.",
            "bn": "তাবারী বলেন, ব্যাখ্যাকারেরাও এ কথাই বলেছেন, তারপর তাঁদের নাম এনে দেন। ইবন আব্বাস (রাঃ) থেকে এ ব্যাখ্যা তিনি আনেন তিনটি আলাদা সূত্রে। প্রথম সূত্রে: তাদের ঘাড়ে ধাক্কা দেওয়া হবে, যতক্ষণ না তারা আগুনে গিয়ে পৌঁছায়। দ্বিতীয় সূত্রে শুধু এটুকু: তাদের ধাক্কা দেওয়া হবে। তৃতীয় সূত্রে: তাদের এতে ধাক্কা দিয়ে ফেলা হবে। ইকরিমার কথাও একই, শুধু সঙ্গে জাহান্নামের আগুনের নামটা আছে। আর মুজাহিদ, ইবন আবী নাজীহের মাধ্যমে দুই সনদে, বলেন কেবল: তাদের ধাক্কা দেওয়া হবে।"
          },
          {
            "en": "Two of the early voices add a shade of their own. Qatada, by two chains, says yuz'ajuna ilayha iz'aja: they are hounded towards it, unsettled and hurried along, with no chance to stand still. Ad-Dahhak defines the noun itself: ad-da'' is pushing and irhaq, a pressure that overwhelms. At-Tabari's own definition, pushing with irhaq and iz'aj, takes a word from each of them. Ibn Zayd says they are pushed with a push, and then recites another verse, which this article returns to below.",
            "bn": "আদি যুগের দুজন এতে নিজেদের একটু রং যোগ করেন। কাতাদা, দুই সনদে, বলেন: ইউয‘আজূনা ইলাইহা ইয‘আজা, তাদের সেদিকে তাড়িয়ে নেওয়া হবে, অস্থির করে, হুড়মুড় করে, এক মুহূর্ত দাঁড়াতে না দিয়ে। দাহহাক শব্দটিরই সংজ্ঞা দেন: দা‘‘ মানে ধাক্কা আর ইরহাক, এমন চাপ যা মানুষকে কাবু করে ফেলে। তাবারীর নিজের সংজ্ঞা, ইরহাক ও ইয‘আজ সহকারে ধাক্কা, এ দুজনের কাছ থেকে একটি করে শব্দ নিয়েছে। ইবন যায়দ বলেন, তাদের ধাক্কা দিয়ে ঠেলা হবে, তারপর আরেকটি আয়াত পাঠ করেন। সে আয়াতে এই লেখা পরে ফিরে আসবে।"
          },
          {
            "en": "Ibn Kathir, in his Arabic tafsir, opens with a short gloss of his own, they are pushed and driven, and then names six more who said they are pushed into it with a push: Mujahid, ash-Sha'bi, Muhammad ibn Ka'b, ad-Dahhak, as-Suddi and ath-Thawri. He gives no chains for them. Across all these names there is no disagreement over what the word means; the early generation repeated a plain sense rather than arguing over it. None of the tafsirs read for this verse attaches a hadith to it, and none gives an occasion of revelation.",
            "bn": "ইবন কাসীর তাঁর আরবি তাফসীরে প্রথমে নিজের ছোট ব্যাখ্যা দেন: তাদের ধাক্কা দেওয়া হবে আর হাঁকিয়ে নেওয়া হবে। তারপর আরও ছয়টি নাম আনেন, যাঁরা বলেছেন, তাদের এতে ধাক্কা দিয়ে ফেলা হবে: মুজাহিদ, শা'বী, মুহাম্মাদ ইবন কা'ব, দাহহাক, সুদ্দী ও সাওরী। তাঁদের সনদ তিনি দেননি। এত নামের মধ্যে শব্দের অর্থ নিয়ে কোনো মতভেদ নেই। আদি যুগের আলেমরা তর্কে যাননি, একই সরল অর্থ বারবার বলে গেছেন। এ আয়াতের জন্য যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস জুড়ে দেয়নি, শানে নুযূলও বলেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Force, Haste and Shame",
          "bn": "জোর, তাড়া আর লাঞ্ছনা"
        },
        "p": [
          {
            "en": "The later commentators keep that sense, and each lends it a word of colour. Al-Qurtubi glosses the verse as being pushed to Hell bi-shidda wa-'unf, with severity and violence. Al-Baghawi writes daf'an bi-'unf wa-jafwa, pushing with violence and coarseness, the harshness of hands that show no regard for whom they handle. The Muyassar says these deniers are pushed bi-'unf wa-mahana, with violence and humiliation, so that the shove carries disgrace as well as force.",
            "bn": "পরের যুগের তাফসীরকারেরা অর্থটা ধরে রাখেন, আর প্রত্যেকে তাতে একটা করে রং যোগ করেন। কুরতুবীর ব্যাখ্যায় তাদের জাহান্নামের দিকে ঠেলা হবে বিশিদ্দাতিন ওয়া উনফ, কঠোরতা আর হিংস্রতার সঙ্গে। বাগাভী লেখেন দাফ‘আন বি-উনফিন ওয়া জাফওয়া: হিংস্রতা আর রূঢ়তার সঙ্গে ধাক্কা, যেন যে হাত ঠেলছে, যাকে ঠেলছে তার প্রতি তার বিন্দুমাত্র মমতা নেই। মুয়াসসার বলে, এই মিথ্যা প্রতিপন্নকারীদের ঠেলা হবে বি-উনফিন ওয়া মাহানা, হিংস্রতা আর অপমানের সঙ্গে। ফলে ধাক্কাটা শুধু জোরের নয়, লাঞ্ছনারও।"
          },
          {
            "en": "As-Sa'di gives the fullest of the short glosses. On that Day, he says, they are pushed to it with a push, driven to it with a violent driving, and dragged on their faces. The last clause moves the picture from the back of the neck to the face against the ground. Ibn Kathir's pairing, pushed and driven, sits between the two: a crowd herded forward, in which nobody is choosing his own step any longer.",
            "bn": "ছোট ব্যাখ্যাগুলোর মধ্যে সবচেয়ে পূর্ণাঙ্গ সা'দীর। তিনি বলেন, সেদিন তাদের সেদিকে ধাক্কা দিয়ে ঠেলা হবে, নির্দয়ভাবে হাঁকিয়ে নেওয়া হবে, আর উপুড় করে মুখের উপর টেনে নেওয়া হবে। শেষ কথাটায় ছবি বদলে যায়: ঘাড়ের পেছনের ধাক্কা থেকে মাটিতে ঘষটে চলা মুখ। ইবন কাসীরের জোড়া শব্দ, ধাক্কা দেওয়া আর হাঁকিয়ে নেওয়া, এ দুটি ছবির মাঝামাঝি। যেন এক দল মানুষকে সামনে তাড়িয়ে নেওয়া হচ্ছে, যার ভেতরে কেউ আর নিজের পা নিজে ফেলছে না।"
          },
          {
            "en": "Read together, these words describe a single act from several sides: its force, its hurry, its coarseness and its shame. None of them adds a second meaning or sets up a rival reading. That shapes how the verse is best read. It is not a puzzle to be solved but a scene to be taken in, and every commentator here chose to sharpen the scene rather than to soften it or explain it away.",
            "bn": "সব শব্দ একসঙ্গে পড়লে একটাই কাজ নানা দিক থেকে দেখা যায়: তার জোর, তার তাড়া, তার রূঢ়তা আর তার লাঞ্ছনা। কেউ দ্বিতীয় কোনো অর্থ যোগ করেননি, প্রতিদ্বন্দ্বী কোনো পাঠও দাঁড় করাননি। আয়াতটি কীভাবে পড়া উচিত, তা এখান থেকেই বোঝা যায়। এটি সমাধান করার মতো কোনো ধাঁধা নয়, বরং মন দিয়ে দেখার মতো এক দৃশ্য। এখানে প্রত্যেক তাফসীরকার দৃশ্যটাকে আরও স্পষ্ট করেছেন, নরম করেননি, ব্যাখ্যা দিয়ে উড়িয়েও দেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Hands Left Unnamed",
          "bn": "যাদের হাতের নাম নেই"
        },
        "p": [
          {
            "en": "The verb leaves the pushers unnamed. The verse says they are shoved, and does not say by whom. Al-Qurtubi, under the words 'in the tafsir', and al-Baghawi, in his own voice, both bring in the keepers of Hell as the ones who do it, with a description of how they bind the deniers and drive them face down until they reach the Fire. Neither names who first said this, and neither gives a chain. It is mentioned here as their unattributed description, and nothing below is built on its details.",
            "bn": "ক্রিয়াটি ঠেলাদাতাদের নাম বলে না। আয়াত শুধু বলে, তাদের ধাক্কা দেওয়া হবে, কারা দেবে তা বলে না। কুরতুবী 'তাফসীরে আছে' বলে, আর বাগাভী নিজের ভাষায়, দুজনেই এখানে জাহান্নামের রক্ষীদের কথা আনেন, তারাই এ কাজ করবে। সঙ্গে আছে এক বর্ণনা: কীভাবে তারা অস্বীকারকারীদের বেঁধে উপুড় করে ঠেলে নিয়ে যাবে, যতক্ষণ না তারা আগুনে পৌঁছায়। কথাটা প্রথম কে বলেছেন, দুজনের কেউই তা জানাননি, কোনো সনদও দেননি। তাই এখানে তা শুধু তাঁদের সূত্রহীন বর্ণনা হিসেবে উল্লেখ করা হলো। এর খুঁটিনাটির উপর পরে কিছুই দাঁড় করানো হবে না।"
          },
          {
            "en": "The next step is in the Qur'an itself. Al-Baghawi and al-Qurtubi run straight on from the shove: when they draw near the Fire, its keepers say to them, and the words that follow are those of 52:14, this is the Fire which you used to deny. The Muyassar joins the two verses in a single sentence and calls those words a rebuke. So the shove does not end in silence. It ends at the edge of the Fire, with their own denial named to their faces.",
            "bn": "পরের ধাপটা কুরআনেই আছে। বাগাভী আর কুরতুবী ধাক্কার কথা শেষ করেই বলেন: আগুনের কাছে পৌঁছালে রক্ষীরা তাদের বলবে, আর তারপর আসে ৫২:১৪-এর কথা, এই সেই আগুন, যাকে তোমরা মিথ্যা বলতে। মুয়াসসার দুটি আয়াতকে এক বাক্যে জুড়ে দেয়, আর কথাগুলোকে বলে তিরস্কার। তাই ধাক্কা নীরবে শেষ হয় না। শেষ হয় আগুনের কিনারায়, যেখানে তাদের মুখের উপর তাদেরই অস্বীকারের নাম ধরে বলা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Called Instead of Shoved",
          "bn": "ধাক্কার বদলে ডাক"
        },
        "p": [
          {
            "en": "Al-Qurtubi records something more about the wording. Abu Raja' al-'Utaridi and Ibn as-Samayfa', he reports, read the verb lightly, without the doubled consonant, taking it from du'a', calling, rather than from da'', shoving. On that reading the deniers are called to the fire of Hell. Al-Qurtubi relays it and moves on without weighing it. The text as recited and printed has yuda''una, they are shoved, and that is the wording this article reads throughout.",
            "bn": "শব্দের পাঠ নিয়ে কুরতুবী আরও একটি তথ্য দেন। তাঁর বর্ণনায়, আবূ রাজা আল-উতারিদী ও ইবনুস সামাইফা' ক্রিয়াটি হালকা করে পড়েছেন, দ্বিত্ব ছাড়া, আর তা নিয়েছেন দু‘আ, অর্থাৎ ডাকা থেকে, দা‘‘ বা ধাক্কা থেকে নয়। সে পাঠে মিথ্যা প্রতিপন্নকারীদের জাহান্নামের আগুনের দিকে ডাকা হবে। কুরতুবী বর্ণনাটুকু দিয়েই এগিয়ে যান, তা যাচাই করে দেখেন না। তিলাওয়াত ও ছাপা মুসহাফে আছে ইউদা‘‘উনা, তাদের ধাক্কা দেওয়া হবে, আর এই লেখা পুরোটা জুড়ে সেটাই পড়ে।"
          },
          {
            "en": "It is worth knowing as a reported variant and nothing more. Al-Qurtubi gives it from two named readers; it is not the recited text, and no meaning in this article rests on it. What it does show is how much a doubled letter carries. Without it the verse would describe a summons, and a summons can at least be heard and answered. With it, nothing is left to answer. The time for answering a call was the life they spent in play, and on that Day what remains is the push.",
            "bn": "একে জানা দরকার কেবল এক বর্ণিত ভিন্ন পাঠ হিসেবে, তার বেশি কিছু নয়। কুরতুবী তা এনেছেন নাম ধরে উল্লেখ করা দুজন পাঠকের সূত্রে। এটি তিলাওয়াতের পাঠ নয়, আর এ লেখার কোনো অর্থ এর উপর দাঁড়িয়ে নেই। তবে এটুকু বোঝা যায়, দ্বিত্বের একটি অক্ষর কতখানি অর্থ বহন করে। দ্বিত্ব না থাকলে আয়াতে থাকত একটা ডাক, আর ডাক অন্তত শোনা যায়, তার জবাব দেওয়া যায়। দ্বিত্ব থাকায় জবাব দেওয়ার মতো কিছু আর বাকি নেই। ডাকে সাড়া দেওয়ার সময় ছিল খেলায় কাটানো সেই জীবন। সেদিন বাকি থাকে শুধু ধাক্কা।"
          }
        ]
      },
      {
        "h": {
          "en": "Shoving Away the Orphan",
          "bn": "এতিমকে ধাক্কা দিয়ে তাড়ানো"
        },
        "p": [
          {
            "en": "Ibn Zayd, after his gloss, recited 107:2: fa-dhalika lladhi yadu''u l-yatim, that is the one who shoves the orphan away. He explained the word there too: he pushes him and is harsh with him. Al-Qurtubi makes the same link, quoting 107:2 as an instance of the word in use. Both cite it to show what the verb means. Neither says that the one verse is a recompense for the other, and that should not be read into them.",
            "bn": "ইবন যায়দ নিজের ব্যাখ্যার পর ১০৭:২ পাঠ করেন: ফাযালিকাল্লাযী ইয়াদু‘‘উল ইয়াতীম, সে-ই তো সেই লোক, যে এতিমকে ধাক্কা দিয়ে তাড়ায়। সেখানেও তিনি শব্দটির মানে বলেন: তাকে ধাক্কা দেয় আর তার সঙ্গে রূঢ় আচরণ করে। কুরতুবীও একই যোগসূত্র টানেন, শব্দটির ব্যবহারের নমুনা হিসেবে ১০৭:২ উদ্ধৃত করে। দুজনেই আয়াতটি এনেছেন শুধু ক্রিয়াটির অর্থ দেখাতে। একটি আয়াত অন্যটির প্রতিফল, এমন কথা কেউ বলেননি, আর তাঁদের কথায় তা চাপিয়ে দেওয়াও ঠিক নয়।"
          },
          {
            "en": "Still, a reader may notice what the shared verb sets side by side. In Surat al-Ma'un it describes a man in this world who pushes away the weakest person near him and treats him roughly. Here it describes what is done on the Day to those who denied. The same word names a wrong done to the helpless and the end of those who called the truth a lie. That is reason enough to watch one's own hands now, and to ask to whom one is rough simply because they cannot push back.",
            "bn": "তবু পাঠক খেয়াল করতে পারেন, একই ক্রিয়া কোন দুটি ছবিকে পাশাপাশি রাখে। সূরা মা‘উনে তা দুনিয়ার এমন এক লোকের বর্ণনা, যে নিজের কাছের সবচেয়ে দুর্বল মানুষটিকে ধাক্কা দিয়ে সরায় আর তার সঙ্গে রূঢ় ব্যবহার করে। আর এখানে তা সেদিন অস্বীকারকারীদের সঙ্গে যা করা হবে, তার বর্ণনা। একই শব্দে নাম পেয়েছে অসহায়ের প্রতি অন্যায় আর সত্যকে মিথ্যা বলা লোকদের পরিণতি। এখন থেকেই নিজের হাত সামলে রাখার জন্য এটুকুই যথেষ্ট। নিজেকে জিজ্ঞেস করা দরকার, কার সঙ্গে আমি রূঢ়, শুধু এই কারণে যে সে পাল্টা ধাক্কা দিতে পারে না?"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Licence to Shove",
          "bn": "ধাক্কা দেওয়ার ছাড়পত্র নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: the deniers of 52:11, on the Day of 52:11, shoved towards the Fire. It licenses nothing against any living person or community. No one may push, shove or humiliate another human being in its name, or point at a neighbour and decide that he is among the shoved. Where anyone ends belongs to Allah alone, and the verse came as a warning to be heeded, not as a sentence for anyone to carry out.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি ঠিক ততটুকুই বর্ণনা করে, যতটুকু এর ভাষায় আছে: ৫২:১১-এর অস্বীকারকারীরা, ৫২:১১-এর সেই দিনে, আগুনের দিকে ধাক্কা খাচ্ছে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুরই অনুমতি দেয় না। এর দোহাই দিয়ে কাউকে ঠেলা, ধাক্কা দেওয়া বা অপমান করা কারও জন্য জায়েজ নয়। প্রতিবেশীর দিকে আঙুল তুলে এ সিদ্ধান্ত নেওয়াও চলে না যে সে ধাক্কা খাওয়াদের একজন। কে কোথায় গিয়ে দাঁড়াবে, তা একমাত্র আল্লাহর হাতে। আয়াতটি এসেছে মেনে চলার মতো সতর্কবাণী হয়ে, কারও হাতে কার্যকর করার মতো রায় হয়ে নয়।"
          },
          {
            "en": "It is also a warning with time still in it. The passage has said in 52:12 that these deniers were people who played in empty talk, and 52:16 will tell them that they are repaid only for what they used to do. Between the play and the shove lies a whole life. The passage then turns at once, in 52:17, to the mindful in gardens and bliss, and 52:18 says their Lord guarded them from the punishment of the Blaze. Beside the road the verse warns of runs another.",
            "bn": "এ সতর্কবাণীর ভেতরে এখনো সময় রয়ে গেছে। ৫২:১২ জানিয়েছে, এই অস্বীকারকারীরা অসার কথার খেলায় মেতে থাকত, আর ৫২:১৬ তাদের বলবে, তোমরা যা করতে কেবল তারই প্রতিফল পাচ্ছ। খেলা আর ধাক্কার মাঝখানে পড়ে আছে গোটা একটা জীবন। তারপর অনুচ্ছেদটি সঙ্গে সঙ্গে মোড় নেয় ৫২:১৭-এ, মুত্তাকীদের কথায়, যারা থাকবে জান্নাতে ও নিয়ামতের মাঝে। আর ৫২:১৮ বলে, তাদের প্রতিপালক তাদের জাহান্নামের আযাব থেকে রক্ষা করেছেন। আয়াত যে পথের ব্যাপারে সাবধান করে, তার পাশেই চলে গেছে আরেকটা পথ।"
          },
          {
            "en": "So the verse asks something of its reader now. It asks him to walk, while walking is still his own choice, in the direction he will wish he had chosen. It asks him to weigh the talk that fills his days and see how much of it is only play. And through the verb it shares with 107:2 it asks him to be gentle with the weak, so that his hands are never the hands that shove. The shove on that Day is not his to give; the gentleness today is.",
            "bn": "তাই আয়াতটি আজই আপনার কাছে কিছু চায়। চায়, হাঁটার স্বাধীনতা যতক্ষণ আপনার হাতে, ততক্ষণ আপনি সেই দিকে হাঁটুন, যে দিক বেছে নেওয়ার জন্য পরে আফসোস করতে হবে না। চায়, দিনভর যে আলাপে সময় যায় তা ওজন করে দেখুন, তার কতটা নিছক খেলা। আর ১০৭:২-এর সঙ্গে ভাগ করা ক্রিয়াটির মধ্য দিয়ে চায়, দুর্বলের প্রতি আপনি কোমল হোন, যাতে আপনার হাত কখনো ধাক্কা দেওয়ার হাত না হয়। সেদিনের ধাক্কা দেওয়ার ভার আপনার নয়। আজকের কোমলতা আপনার হাতেই।"
          }
        ]
      }
    ]
  },
  "52:15": {
    "sections": [
      {
        "h": {
          "en": "A Question at the Brink",
          "bn": "আগুনের কিনারায় এক প্রশ্ন"
        },
        "p": [
          {
            "en": "Afa-sihrun hadha am antum la tubsirun: then is this magic, or do you not see? Six Arabic words, and they belong to a run of speech delivered at the Fire. 52:13 shows the deniers thrust towards Jahannam with a violent shove. 52:14 tells them: this is the Fire you used to deny. 52:16 will tell them to burn in it. Between that announcement and that sentence stands this question, and the fa at its opening ties it to what has just been said: the Fire they denied is now in front of them.",
            "bn": "আফাসিহরুন হাযা আম আনতুম লা তুবসিরূন: এটা কি যাদু, নাকি তোমরা দেখতে পাচ্ছ না? আরবিতে মাত্র ছয়টি শব্দ। এগুলো আগুনের সামনে বলা একটানা কিছু কথার অংশ। ৫২:১৩ আয়াতে দেখা যায়, অস্বীকারকারীদের প্রচণ্ড ধাক্কায় জাহান্নামের দিকে ঠেলে নেওয়া হচ্ছে। ৫২:১৪ আয়াতে তাদের বলা হয়: এই সেই আগুন, যাকে তোমরা মিথ্যা বলতে। ৫২:১৬ আয়াতে বলা হবে, এতে প্রবেশ করে জ্বলতে থাকো। ঘোষণা আর রায়ের মাঝখানে দাঁড়িয়ে আছে এই প্রশ্ন। শুরুর ফা অক্ষরটি একে আগের কথার সঙ্গে বেঁধে দেয়। যে আগুনকে তারা অস্বীকার করত, সেটা এখন তাদের চোখের সামনে।"
          },
          {
            "en": "Who speaks? The verse itself does not say. At-Tabari explains it as what is said to the deniers the passage has just described, when they arrive at Jahannam on the Day of Resurrection, and al-Qurtubi writes simply yuqalu lahum, it will be said to them. On the verse before, Ibn Kathir names the speakers of this is the Fire as the zabaniya, the keepers of Hell, and says they say it as reproach. Al-Qurtubi and al-Baghawi, on 52:13, have the deniers driven on until, as they draw near, its keepers address them.",
            "bn": "কথাগুলো কে বলছে? আয়াত নিজে তা বলে না। তাবারীর ব্যাখ্যায়, আগের আয়াতগুলোতে যে অস্বীকারকারীদের বর্ণনা এসেছে, কিয়ামতের দিন জাহান্নামে পৌঁছালে তাদের এ কথা বলা হবে। কুরতুবী শুধু লেখেন, ইউকালু লাহুম, তাদের বলা হবে। আগের আয়াতের আলোচনায় ইবন কাসীর 'এই সেই আগুন' কথাটির বক্তা হিসেবে যাবানিয়ার নাম নেন, অর্থাৎ জাহান্নামের রক্ষীরা। তাঁর মতে তারা কথাটা বলে ভর্ৎসনা হিসেবে। ৫২:১৩ আয়াতের আলোচনায় কুরতুবী ও বাগাভী বলেন, অস্বীকারকারীদের তাড়িয়ে নেওয়া হতে থাকে, আর আগুনের কাছাকাছি এলে তার রক্ষীরা তাদের সম্বোধন করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked, Not Meant for Answering",
          "bn": "প্রশ্ন, তবে উত্তরের জন্য নয়"
        },
        "p": [
          {
            "en": "The form is a question, and the commentators agree that it is not really one. At-Tabari ends his short note with a single sentence: wa-qila hadha lahum tawbikhan la istifhaman, this was said to them as a rebuke, not as a question. Al-Qurtubi names the device: an istifham whose meaning is tawbikh and taqri', rebuke and reproach. As-Sa'di says the same in his own words: once they saw the Fire and the punishment, it was said to them min bab at-taqri', by way of reproach. No one standing there is expected to reply.",
            "bn": "চেহারায় এটা প্রশ্ন, কিন্তু তাফসীরকারেরা একমত যে আসলে প্রশ্ন নয়। তাবারী তাঁর ছোট্ট আলোচনা শেষ করেন এক বাক্যে: ওয়া কীলা হাযা লাহুম তাওবীখান লা ইসতিফহামান, কথাটা তাদের বলা হয়েছে ধমক হিসেবে, জানতে চাওয়ার জন্য নয়। কুরতুবী রীতিটার নাম বলে দেন: এমন ইসতিফহাম, যার অর্থ তাওবীখ ও তাকরী, অর্থাৎ তিরস্কার ও ভর্ৎসনা। সা'দী নিজের ভাষায় একই কথা বলেন। আগুন আর আযাব দেখার পর তাদের এ কথা বলা হয় মিন বাবিত তাকরী, ভর্ৎসনার পথ ধরে। সেখানে দাঁড়ানো কারও কাছে জবাব আশা করা হয় না।"
          },
          {
            "en": "Two paraphrases make the pointing word concrete. The Muyassar reads hadha as what you are witnessing of the punishment: is that magic, or do you not look? At-Tabari adds time to it: is this, which you have now arrived at, magic, or do you not behold it and not see it? His verb for seeing is tu'ayinunahu, to see a thing face to face. The question takes its whole force from that shift. What had reached them as a report, which they could deny, now stands before them as a sight.",
            "bn": "দুটি ব্যাখ্যা 'এটা' শব্দটিকে স্পষ্ট করে দেয়। মুয়াসসার বলে, আযাবের যা কিছু তোমরা প্রত্যক্ষ করছ, সেটাই হাযা: তা কি যাদু, নাকি তোমরা তাকিয়ে দেখছ না? তাবারী এর সঙ্গে সময় জুড়ে দেন: এই যে জায়গায় তোমরা এখন এসে পৌঁছেছ, এটা কি যাদু, নাকি তোমরা একে চাক্ষুষ দেখছ না, দেখতে পাচ্ছ না? দেখার জন্য তাঁর শব্দ তুআয়িনূনাহু, মুখোমুখি নিজের চোখে দেখা। প্রশ্নের পুরো জোর এই বদলের মধ্যে। যা একসময় খবর হয়ে তাদের কাছে এসেছিল, যাকে অস্বীকার করা যেত, তা এখন চোখের সামনে দাঁড়িয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Own Word Handed Back",
          "bn": "নিজেদের শব্দ নিজেদের কাছে"
        },
        "p": [
          {
            "en": "Why magic, of all words? Al-Baghawi gives the reason briefly: they used to ascribe magic to Muhammad ﷺ, and to say that he covered over people's sight with magic, so they were rebuked with it. The word was theirs. In the world it had been their ready answer to the Prophet ﷺ and to what he brought. At the Fire it comes back to them, no longer as a verdict they can pass but as a question they cannot answer.",
            "bn": "এত শব্দ থাকতে যাদু কেন? বাগাভী কারণটা সংক্ষেপে বলেন। তারা মুহাম্মাদ ﷺ-কে যাদুর সঙ্গে জড়াত, আর বলত তিনি যাদু দিয়ে মানুষের চোখ ঢেকে দেন। তাই সেই কথা দিয়েই তাদের ভর্ৎসনা করা হলো। শব্দটা ছিল তাদের নিজেদের। দুনিয়াতে নবী ﷺ আর তাঁর আনা বাণীর জবাবে এটাই ছিল তাদের তৈরি উত্তর। আগুনের সামনে সেই শব্দ তাদের কাছে ফিরে আসে। এখন আর রায় হিসেবে নয়, যা তারা দিতে পারত। এখন এমন প্রশ্ন হয়ে, যার জবাব তাদের কাছে নেই।"
          },
          {
            "en": "The Qur'an records that ready answer more than once. When Our clear verses are recited to them, those who disbelieve say of the truth when it has come to them: this is obvious magic (46:7, and the same words close 34:43). If they see a sign, they turn away and say: passing magic (54:2). Al-Baghawi's note does not cite these verses. They are set here only to show how familiar the charge was, which is why hearing it turned around carries such weight.",
            "bn": "তাদের এই তৈরি উত্তরের কথা কুরআন একাধিকবার উল্লেখ করেছে। যখন আমার সুস্পষ্ট আয়াত তাদের সামনে পড়া হয়, সত্য তাদের কাছে আসার পর কাফিররা সে সম্পর্কে বলে: এ তো প্রকাশ্য যাদু (৪৬:৭; ৩৪:৪৩ আয়াতের শেষেও একই কথা)। কোনো নিদর্শন দেখলে তারা মুখ ফিরিয়ে নেয় আর বলে: এ তো চলমান যাদু (৫৪:২)। বাগাভীর আলোচনায় এ আয়াতগুলোর উল্লেখ নেই। এখানে এগুলো আনা হয়েছে শুধু এটুকু দেখাতে যে অভিযোগটা তাদের মুখে কত চেনা ছিল। সে কারণেই উল্টে ফেরত আসা কথাটার ভার এত বেশি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Charge About the Eyes",
          "bn": "চোখ নিয়ে এক অভিযোগ"
        },
        "p": [
          {
            "en": "Al-Baghawi's wording has a second half, and it fits the verse's second half. The accusation was not only that the Prophet ﷺ practised magic but that he yughatti 'ala l-absar, covered over people's sight. A charge of magic is a claim about eyes: what you think you see is not there. The Qur'an shows how far that claim could stretch. Even if a gate of heaven were opened and they kept climbing through it, they would say: our eyes have only been dazzled; rather, we are a people bewitched (15:14 and 15:15).",
            "bn": "বাগাভীর কথার আরেকটা অংশ আছে, আর সেটা আয়াতের দ্বিতীয় অংশের সঙ্গে মিলে যায়। অভিযোগ শুধু এটা ছিল না যে নবী ﷺ যাদু করেন। তারা বলত, তিনি ইউগাত্তী আলাল আবসার, মানুষের দৃষ্টি ঢেকে দেন। যাদুর অভিযোগ আসলে চোখ নিয়ে একটা দাবি: তুমি যা দেখছ বলে ভাবছ, তা আসলে নেই। এ দাবি কত দূর টানা যেতে পারে, কুরআন তা দেখিয়েছে। আকাশের কোনো দরজা খুলে দেওয়া হলে আর তারা সেখান দিয়ে উঠতে থাকলেও তারা বলত: আমাদের চোখ ধাঁধিয়ে দেওয়া হয়েছে, বরং আমরা যাদুগ্রস্ত এক জাতি (১৫:১৪ ও ১৫:১৫)।"
          },
          {
            "en": "Of signs that were mubsira, plain for any eye to see, Pharaoh's people said the same: this is obvious magic (27:13). Now the question asks the deniers to apply their old theory to the Fire. Is this, too, a trick on your eyes? Al-Qurtubi's paraphrase presses on the point: is this magic, which you now see bi-a'yunikum, with your own eyes? No one is left to blame for the sight, and no one is covering anything. Either it is magic, which nobody there can believe, or the fault lay in their seeing.",
            "bn": "যে নিদর্শনগুলো ছিল মুবসিরা, যে কোনো চোখের কাছে স্পষ্ট, সেগুলো দেখেও ফিরআউনের লোকেরা একই কথা বলেছিল: এ তো প্রকাশ্য যাদু (২৭:১৩)। এখন প্রশ্নটা অস্বীকারকারীদের বলছে, তোমাদের পুরোনো তত্ত্ব আগুনের উপর খাটাও। এটাও কি তোমাদের চোখের ধাঁধা? কুরতুবীর ব্যাখ্যা ঠিক এই জায়গায় চাপ দেয়: যা তোমরা এখন বি-আ'য়ুনিকুম, নিজেদের চোখে দেখছ, তা কি যাদু? দৃশ্যটার জন্য দোষ চাপানোর মতো কেউ আর নেই। কেউ কিছু ঢেকেও দিচ্ছে না। হয় এটা যাদু, যা সেখানে কেউ বিশ্বাস করতে পারে না, নয়তো দোষ ছিল তাদের নিজেদের দেখায়।"
          },
          {
            "en": "The verse names that second possibility outright: am antum la tubsirun, or is it that you do not see? The question no longer points at the messenger or at the sight. It points at those who are looking. Earlier they had said the problem lay in the messenger, who clouded people's eyes. The question turns the direction round. If anything was wrong with seeing, it was never in him or in what he brought; it was in those who looked and did not see.",
            "bn": "আয়াতটা দ্বিতীয় সম্ভাবনাটার নাম সরাসরি বলে দেয়: আম আনতুম লা তুবসিরূন, নাকি তোমরাই দেখতে পাচ্ছ না? প্রশ্নের আঙুল এখন আর বাণীর বাহকের দিকে নয়, দৃশ্যের দিকেও নয়। আঙুল তাদের দিকে, যারা তাকিয়ে আছে। আগে তারা বলত, গোলমাল বাণীর বাহকের মধ্যে, তিনিই মানুষের চোখ ঝাপসা করে দেন। প্রশ্নটা দিক ঘুরিয়ে দেয়। দেখায় যদি কোনো ত্রুটি থেকে থাকে, তা কখনো তাঁর মধ্যে বা তাঁর আনা বাণীর মধ্যে ছিল না। ত্রুটি ছিল তাদের মধ্যে, যারা তাকিয়েছিল অথচ দেখেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Blind Now, or Blind Then",
          "bn": "এখন অন্ধ, নাকি তখন অন্ধ"
        },
        "p": [
          {
            "en": "The commentators read that second half in two ways. At-Tabari keeps it in the present: or do you not behold it and not see it, here, now? On that reading the two halves form a dilemma about the moment of arrival, and both of its horns are absurd. Al-Qurtubi gives that plain reading first, and then another introduced with qila, it has been said: am here carries the sense of bal, rather. The meaning then becomes: rather, you were the ones who did not see in the world, and did not reason.",
            "bn": "আয়াতের এই দ্বিতীয় অংশ তাফসীরকারেরা দুইভাবে পড়েছেন। তাবারী একে বর্তমান কালেই রাখেন: নাকি তোমরা একে চাক্ষুষ দেখছ না, এখানে, এই মুহূর্তে? এভাবে পড়লে দুই অংশ মিলে পৌঁছানোর মুহূর্ত নিয়ে এক উভয়সংকট দাঁড়ায়, যার দুই দিকই অবাস্তব। কুরতুবী প্রথমে এই সরল পাঠটি দেন। তারপর কীলা, বলা হয়েছে, এই শব্দ দিয়ে আরেকটি মত আনেন: এখানে আম শব্দটি বাল অর্থে, অর্থাৎ বরং। তখন অর্থ দাঁড়ায়: বরং তোমরাই দুনিয়াতে দেখতে না, আর বুঝতেও না।"
          },
          {
            "en": "As-Sa'di's paraphrase also moves the second half into the past. Is this magic without reality, now that you have seen it, or were you in the world without sight, with no insight and no knowledge, ignorant of this matter, so that the proof was never established against you? The difference is small in words and real in meaning. On the first reading the question mocks their eyes at the Fire; on the second it reaches back and puts the whole of their earlier life on trial. Al-Qurtubi records both without choosing between them.",
            "bn": "সা'দীর ব্যাখ্যাও দ্বিতীয় অংশকে অতীতে নিয়ে যায়। এটা কি বাস্তবতাহীন যাদু, অথচ তোমরা তো নিজেরাই দেখছ? নাকি দুনিয়াতে তোমাদের দৃষ্টি ছিল না, অন্তর্দৃষ্টি ছিল না, জ্ঞান ছিল না, এ বিষয়ে তোমরা অজ্ঞ ছিলে, ফলে তোমাদের বিরুদ্ধে প্রমাণ দাঁড়ায়নি? কথায় পার্থক্যটা সামান্য, অর্থে বাস্তব। প্রথম পাঠে প্রশ্নটা আগুনের সামনে তাদের চোখকে বিদ্রূপ করে। দ্বিতীয় পাঠে প্রশ্নটা পেছনে ফিরে যায় এবং তাদের আগের গোটা জীবনকে কাঠগড়ায় তোলে। কুরতুবী দুটো মতই উল্লেখ করেন, কোনোটিকে বেছে নেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Excuse Survives",
          "bn": "কোনো অজুহাতই টেকে না"
        },
        "p": [
          {
            "en": "As-Sa'di then answers his own question, and his answer is that both alternatives fail. It was not magic: it has appeared to them as ahaqq al-haqq wa-asdaq as-sidq, the truest of truth and the most truthful of the true, opposed to magic in every respect. Nor were they without sight. Allah's proof had been established against them, the messengers had called them to believe in it, and so many proofs and demonstrations had been set out that it became one of the most clearly demonstrated of all matters.",
            "bn": "এরপর সা'দী নিজের প্রশ্নের নিজেই জবাব দেন। তাঁর জবাব হলো, দুটো সম্ভাবনাই বাতিল। এটা যাদু ছিল না। তাদের সামনে এটা প্রকাশ পেয়েছে আহাক্কুল হাক্ক ওয়া আসদাকুস সিদক হয়ে, সবচেয়ে সত্য সত্য আর সবচেয়ে খাঁটি সত্যবাদিতা হয়ে, সব দিক থেকে যাদুর বিপরীত। তাদের দৃষ্টি ছিল না, এ কথাও ঠিক নয়। আল্লাহর প্রমাণ তাদের বিরুদ্ধে দাঁড়িয়ে গিয়েছিল। রাসূলগণ তাদের এর প্রতি ঈমানের দিকে ডেকেছিলেন। আর এত দলিল ও প্রমাণ পেশ করা হয়েছিল যে বিষয়টা সবচেয়ে স্পষ্টভাবে প্রমাণিত বিষয়গুলোর একটিতে পরিণত হয়েছিল।"
          },
          {
            "en": "The Qur'an voices the same point at the same place in another surah. In 67:8 and 67:9 the keepers of Hell ask each group as it is thrown in: did no warner come to you? And they answer: yes, a warner did come to us, but we denied. That admission and this question close the same door. No one at the Fire can claim never to have been shown. The pairing is offered here as a reading of the Qur'an by the Qur'an; as-Sa'di's note on 52:15 does not cite 67:8.",
            "bn": "অন্য এক সূরায় কুরআন একই জায়গায় একই কথা তুলে ধরেছে। ৬৭:৮ ও ৬৭:৯ আয়াতে জাহান্নামের রক্ষীরা প্রতিটি দলকে নিক্ষেপের সময় জিজ্ঞেস করে: তোমাদের কাছে কি কোনো সতর্ককারী আসেনি? তারা জবাব দেয়: হ্যাঁ, সতর্ককারী আমাদের কাছে এসেছিল, কিন্তু আমরা মিথ্যা বলে উড়িয়ে দিয়েছিলাম। সেই স্বীকারোক্তি আর এই প্রশ্ন একই দরজা বন্ধ করে। আগুনের সামনে কেউ দাবি করতে পারবে না যে তাকে দেখানো হয়নি। এ মিলটা এখানে রাখা হয়েছে কুরআন দিয়ে কুরআন বোঝার চেষ্টা হিসেবে। ৫২:১৫ আয়াতে সা'দীর আলোচনায় ৬৭:৮ আয়াতের উল্লেখ নেই।"
          },
          {
            "en": "As-Sa'di also allows a second referent for hadha, this. Most naturally, as the context shows, it points to the Fire and the punishment. But it may point, he says, to the clear truth and the straight path that the Messenger ﷺ brought: is what Muhammad ﷺ brought magic, or is it a lack of insight in you, so that the matter became confused for you? His verdict on that reading is the same as on the first. The matter is clearer than anything, and Allah's proof stood against them.",
            "bn": "হাযা, এটা, শব্দটি কীসের দিকে ইঙ্গিত করছে, সে ব্যাপারে সা'দী দ্বিতীয় একটি সম্ভাবনাও রাখেন। প্রসঙ্গ অনুযায়ী সবচেয়ে স্বাভাবিক হলো, এটা আগুন আর আযাবের দিকে ইঙ্গিত। কিন্তু তাঁর মতে এটা রাসূল ﷺ-এর আনা সুস্পষ্ট সত্য আর সরল পথের দিকেও ইঙ্গিত হতে পারে। তখন প্রশ্নটা এমন: মুহাম্মাদ ﷺ যা এনেছেন, তা কি যাদু, নাকি তোমাদেরই অন্তর্দৃষ্টির অভাব, যার ফলে বিষয়টা তোমাদের কাছে গুলিয়ে গেছে? এই পাঠেও তাঁর রায় প্রথমটার মতোই। বিষয়টা সবকিছুর চেয়ে স্পষ্ট, আর আল্লাহর প্রমাণ তাদের বিরুদ্ধে প্রতিষ্ঠিত হয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Reply Before the Sentence",
          "bn": "রায়ের আগে কোনো জবাব নেই"
        },
        "p": [
          {
            "en": "The scene does not wait for an answer. 52:16 follows at once: burn in it; be patient or impatient, it is all the same for you; you are only repaid for what you used to do. At-Tabari glosses islawha as: taste the heat of this Fire you used to deny. Ibn Kathir reads the closing clause as a statement of justice: Allah wrongs no one, but repays each person for his deeds. The question in 52:15 thus sits between the naming of the Fire and the sentence, and it removes the last excuse before the sentence falls.",
            "bn": "দৃশ্যটা কোনো জবাবের জন্য থামে না। সঙ্গে সঙ্গেই আসে ৫২:১৬: এতে প্রবেশ করে জ্বলতে থাকো। ধৈর্য ধরো বা না ধরো, তোমাদের জন্য দুটোই সমান। তোমরা যা করতে, শুধু তারই প্রতিফল তোমাদের দেওয়া হচ্ছে। তাবারী ইসলাওহা শব্দের ব্যাখ্যা করেন এভাবে: যে আগুনকে তোমরা অস্বীকার করতে, তার উত্তাপের স্বাদ নাও। শেষ বাক্যটিকে ইবন কাসীর ইনসাফের ঘোষণা হিসেবে পড়েন: আল্লাহ কারও উপর জুলুম করেন না, বরং প্রত্যেককে তার আমলের প্রতিদান দেন। ৫২:১৫ আয়াতের প্রশ্ন তাই আগুনের পরিচয় আর রায়ের মাঝখানে বসে। রায় ঘোষণার আগে শেষ অজুহাতটাও সে সরিয়ে দেয়।"
          },
          {
            "en": "No commentary consulted for this verse attaches a hadith to it or gives an occasion of revelation, so this article cites neither. And this needs saying plainly. The verse describes what it describes: deniers of a coming Day, addressed at the Fire. It licenses nothing against any living person or community. It gives no reader the right to place a named neighbour among those it addresses, or to throw its words of rebuke at anyone in this world. Its question is put at the Fire, and nowhere else.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস জোড়েনি, নাযিলের কোনো প্রেক্ষাপটও বলেনি। তাই এ লেখায় দুটোর কোনোটিই আনা হয়নি। আরেকটা কথা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: আসন্ন দিনকে যারা অস্বীকার করেছিল, আগুনের সামনে তাদের সম্বোধন। এটি কোনো জীবিত ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। কোনো পাঠক এর ভিত্তিতে নির্দিষ্ট কোনো প্রতিবেশীকে ওই সম্বোধিতদের দলে ফেলতে পারে না। দুনিয়ায় কারও দিকে এর ভর্ৎসনার কথাগুলো ছুড়ে দেওয়ারও অধিকার নেই। প্রশ্নটা করা হয় আগুনের সামনে, আর কোথাও নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Looking While It Still Helps",
          "bn": "দেখা যখনো কাজে আসে"
        },
        "p": [
          {
            "en": "For the reader, the verse works best as a question about seeing, asked early. The deniers kept a word ready for whatever unsettled them, and magic let them stop looking without having to answer. Most people keep words like that: exaggeration, too strict, not meant for people like us, someone else's agenda. Sometimes such a word is fair. Sometimes it is only a way of not looking. The verse shows where the habit ends: the same word handed back, in front of a sight that nobody can call a trick.",
            "bn": "পাঠকের জন্য আয়াতটা সবচেয়ে কাজে আসে দেখা নিয়ে এক প্রশ্ন হিসেবে, যা সময় থাকতে করা হয়। যা কিছু অস্বস্তিতে ফেলত, তার জন্য অস্বীকারকারীরা একটা শব্দ তৈরি রাখত। যাদু বলে দিলেই তাকানো বন্ধ করা যেত, জবাবও দিতে হতো না। বেশির ভাগ মানুষের কাছেই এমন শব্দ থাকে: বাড়াবাড়ি, বেশি কড়া, আমাদের মতো লোকের জন্য নয়, অন্য কারও মতলব। কখনো কখনো এমন কথা ন্যায্যও হয়। আবার কখনো তা শুধু না তাকানোর কৌশল। অভ্যাসটা কোথায় গিয়ে শেষ হয়, আয়াত তা দেখিয়ে দেয়। একই শব্দ ফেরত আসে এমন এক দৃশ্যের সামনে, যাকে কেউ ধাঁধা বলতে পারে না।"
          },
          {
            "en": "As-Sa'di's two answers point to the remedy. If the truth is the truest of truth, it can bear being looked at closely; it does not need anyone to look away. If the proofs have been set out, the work left is ours: to read, to ask, to weigh. In this world, seeing is still followed by choosing. At the Fire, by the passage's own account, seeing comes too late to change anything, and the very next verse says that patience will change nothing there either (52:16).",
            "bn": "সা'দীর দুই জবাব প্রতিকারের দিকেও ইশারা করে। সত্য যদি সবচেয়ে সত্য হয়, তবে খুঁটিয়ে দেখলে তার কোনো ক্ষতি নেই। কাউকে চোখ ফিরিয়ে রাখতে বলার দরকার তার নেই। প্রমাণ যদি পেশ করা হয়েই থাকে, তবে বাকি কাজটা আমাদের: পড়া, জিজ্ঞেস করা, ওজন করে দেখা। এই দুনিয়ায় দেখার পর এখনো বেছে নেওয়ার সুযোগ থাকে। আগুনের সামনে, এ অংশের নিজের বর্ণনা অনুযায়ী, দেখা আসে এত দেরিতে যে তাতে কিছুই বদলায় না। আর ঠিক পরের আয়াত বলে, সেখানে ধৈর্যও কিছু বদলাবে না (৫২:১৬)।"
          },
          {
            "en": "So the verse can be carried as a quiet check on oneself. When a reminder unsettles me, do I name it, or do I look at it? Is there something I already know to be true, and am I only waiting to see it before I act? The verse answers that waiting plainly. There will be a seeing, face to face, and on that Day it will settle nothing for the one who waited. The seeing that helps is the one done now, while the heart can still turn.",
            "bn": "তাই আয়াতটা নিজের উপর চুপচাপ এক যাচাই হিসেবে সঙ্গে রাখা যায়। কোনো উপদেশ মনে অস্বস্তি জাগালে আমি কি তাকে একটা নাম দিয়ে সরিয়ে রাখি, নাকি তার দিকে তাকাই? এমন কিছু কি আছে, যা সত্য বলে আমি জানি, অথচ নিজের চোখে দেখার অপেক্ষায় আমল শুরু করছি না? আয়াত এই অপেক্ষার জবাব সোজাসুজি দেয়। একদিন দেখা হবে, মুখোমুখি। কিন্তু যে অপেক্ষা করে ছিল, সেদিন সেই দেখা তার কোনো কাজে আসবে না। যে দেখা কাজে আসে, তা এখনকার দেখা, যখন অন্তর এখনো ফিরতে পারে।"
          }
        ]
      }
    ]
  },
  "52:17": {
    "sections": [
      {
        "h": {
          "en": "Straight Out of the Fire",
          "bn": "আগুনের দৃশ্য থেকে সোজা বাগানে"
        },
        "p": [
          {
            "en": "Surat at-Tur reaches this verse directly from the Fire. 52:11 pronounces woe on the deniers that Day, and 52:12 describes them as amusing themselves in empty talk. 52:13 shows them thrust towards Hell, and 52:14 to 52:16 give the words said to them: this is the Fire you used to deny; is this magic, or do you not see; burn in it, patient or impatient, it is all the same; you are only repaid for what you used to do. Then, with no transition, the next sentence opens with inna: indeed, the muttaqin are in gardens and bliss.",
            "bn": "সূরা আত-তূর এই আয়াতে পৌঁছায় সরাসরি আগুনের দৃশ্য থেকে। ৫২:১১ সেদিন অস্বীকারকারীদের জন্য ধ্বংসের ঘোষণা দেয়। ৫২:১২ তাদের পরিচয় দেয় এমন লোক হিসেবে, যারা অর্থহীন কথার খেলায় মেতে থাকত। ৫২:১৩ দেখায়, তাদের ধাক্কা দিয়ে জাহান্নামের দিকে নেওয়া হচ্ছে। তারপর ৫২:১৪ থেকে ৫২:১৬ আয়াতে তাদের উদ্দেশে বলা কথাগুলো আসে। এই সেই আগুন, যাকে তোমরা মিথ্যা বলতে। এটা কি জাদু, নাকি তোমরা দেখতে পাচ্ছ না? এতে জ্বলো, ধৈর্য ধরো বা না ধরো, সবই সমান। তোমরা যা করতে, শুধু তারই প্রতিফল পাচ্ছ। ঠিক এর পরেই, কোনো যোগসূত্র ছাড়া, পরের বাক্য শুরু হয় ইন্না দিয়ে: নিশ্চয়ই মুত্তাকীরা থাকবে জান্নাতে আর পরম সুখে।"
          },
          {
            "en": "The commentators read the turn as a deliberate pairing. Al-Qurtubi's whole note on the verse is that pairing in a sentence: having mentioned the state of the disbelievers, He mentioned the state of the believers as well. Ibn Kathir says Allah is here telling of the state of the fortunate, and that it is the opposite of the punishment and exemplary penalty the others are in. His word is didd, the reverse side. The two pictures are meant to be seen together, each making the other sharper, and the verse cannot be fully heard without the verses before it.",
            "bn": "তাফসীরকারেরা এই মোড়টিকে দেখেন পরিকল্পিত জোড় হিসেবে। এ আয়াতে কুরতুবীর পুরো টীকাই এক বাক্যে সেই জোড়ের কথা: কাফিরদের অবস্থা বলার পর আল্লাহ মুমিনদের অবস্থাও বললেন। ইবন কাসীর বলেন, এখানে আল্লাহ সৌভাগ্যবানদের অবস্থার খবর দিচ্ছেন। অন্যরা আছে আযাব আর দৃষ্টান্তমূলক শাস্তির মধ্যে, আর এদের অবস্থা ঠিক তার বিপরীত। তাঁর ব্যবহৃত শব্দটি দিদ্দ, মানে উল্টো পিঠ। দুটি ছবি একসঙ্গে দেখার জন্যই আঁকা। একটি অন্যটিকে আরও স্পষ্ট করে। তাই আগের আয়াতগুলো বাদ দিয়ে এ আয়াতকে পুরোপুরি শোনা যায় না।"
          },
          {
            "en": "Because 52:11 to 52:16 speak about a group, one caution belongs here. Those verses speak only of what they name: people who denied, who spent their days in idle talk, and their end on the Day of Judgement. They license nothing against any living person or community, and they give no reader the right to place a named neighbour among them. The verse that follows names a quality, taqwa, not a membership list. The pair is offered so that a reader can examine his own heart, not so that he can sort other people into the two crowds.",
            "bn": "৫২:১১ থেকে ৫২:১৬ আয়াত একটি দলের কথা বলে, তাই এখানে একটা সতর্কতা জরুরি। আয়াতগুলো কেবল তা-ই বর্ণনা করে, যা পাঠে আছে: যারা অস্বীকার করেছিল, অর্থহীন কথায় দিন কাটিয়েছিল, আর বিচারের দিনে তাদের পরিণতি। আজ বেঁচে থাকা কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াতগুলো কিছুরই অনুমতি দেয় না। পরিচিত কাউকে নাম ধরে ওই দলে বসিয়ে দেওয়ার অধিকারও কোনো পাঠকের নেই। পরের আয়াত একটি গুণের নাম বলে, তাকওয়া, কোনো দলের তালিকা নয়। এই জোড় দেওয়া হয়েছে নিজের অন্তর যাচাই করার জন্য, অন্যদের দুই দলে ভাগ করার জন্য নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Warning and Hope in One Breath",
          "bn": "এক নিঃশ্বাসে সতর্কতা ও আশা"
        },
        "p": [
          {
            "en": "As-Sa'di explains why the passage turns this way. Having mentioned the punishment of those who denied, he says, Allah mentioned the bliss of the muttaqin, in order to join targhib and tarhib, encouragement and warning, so that hearts remain between khawf and raja', fear and hope. On his reading the placement is itself guidance. The listener who has just felt the heat of 52:13 to 52:16 is not left there, and the listener drawn to the gardens has only just been shown the alternative.",
            "bn": "আয়াতগুচ্ছ কেন এভাবে মোড় নেয়, সা'দী তা ব্যাখ্যা করেন। তাঁর কথায়, অস্বীকারকারীদের শাস্তির কথা বলার পর আল্লাহ মুত্তাকীদের সুখের কথা বললেন। উদ্দেশ্য তারগীব আর তারহীবকে, অর্থাৎ উৎসাহ আর সতর্কবাণীকে, একসঙ্গে জুড়ে দেওয়া। তাতে অন্তর থাকে খাওফ আর রাজা, ভয় আর আশার মাঝখানে। সা'দীর পাঠে আয়াতের এই অবস্থানটাই হিদায়াত। ৫২:১৩ থেকে ৫২:১৬ আয়াতের উত্তাপ যে শ্রোতা এইমাত্র টের পেয়েছে, তাকে সেখানে ফেলে রাখা হয় না। আর যে শ্রোতা বাগানের দিকে টান অনুভব করছে, তাকে একটু আগেই অন্য পরিণতিটা দেখানো হয়েছে।"
          },
          {
            "en": "This shapes how the verse is read on its own. Lifted out of its place, it can sound like a promise waiting to be collected. In its place it is half of a pair, and as-Sa'di's phrase names the state the pair is meant to produce. Read that way, fear by itself is not the goal, since it can harden into despair, and hope by itself is not the goal either, since it can soften into carelessness. The heart is meant to stand between them, and a reader who quotes only one half has changed what the passage does.",
            "bn": "এতে আয়াতটিকে আলাদা করে পড়ার ধরনও বদলে যায়। জায়গা থেকে তুলে আনলে মনে হতে পারে, এ যেন এক প্রতিশ্রুতি, শুধু হাত বাড়িয়ে নেওয়ার অপেক্ষা। নিজের জায়গায় এটি একটি জোড়ের অর্ধেক। সা'দীর কথাটি সেই অবস্থার নাম বলে দেয়, যা এই জোড় তৈরি করতে চায়। এভাবে পড়লে শুধু ভয় লক্ষ্য নয়, কারণ শুধু ভয় শক্ত হয়ে হতাশায় গড়াতে পারে। শুধু আশাও লক্ষ্য নয়, কারণ তা ঢিলে হয়ে গাফিলতিতে নামতে পারে। অন্তরের জায়গা দুয়ের মাঝখানে। যে পাঠক কেবল এক অর্ধেক উদ্ধৃত করেন, তিনি আয়াতগুচ্ছের কাজটাই বদলে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Mindfulness You Can Count",
          "bn": "যে তাকওয়া গোনা যায়"
        },
        "p": [
          {
            "en": "Who are the muttaqin of this verse? At-Tabari answers with conduct: those who were mindful of Allah by carrying out the duties He made obligatory and avoiding acts of disobedience to Him. As-Sa'di gives their mindfulness an object and a method. They are muttaqin li-rabbihim, mindful of their Lord, who guarded against His displeasure and His punishment by doing what leads to safety from them: obeying His commands and keeping away from what He prohibited. Neither commentator, on this verse, defines taqwa as a feeling or a mood.",
            "bn": "এ আয়াতের মুত্তাকী কারা? তাবারী জবাব দেন আচরণ দিয়ে: যারা আল্লাহর ফরজ আদায় করে আর তাঁর নাফরমানি থেকে দূরে থেকে তাঁকে ভয় করে চলেছে। সা'দী তাদের তাকওয়ার লক্ষ্য আর পদ্ধতি দুটোই বলে দেন। তারা মুত্তাকীনা লি-রাব্বিহিম, নিজেদের রবের ব্যাপারে সাবধান। তাঁর অসন্তুষ্টি আর আযাব থেকে যে কাজ বাঁচায়, তারা সে কাজ করেই সেগুলো থেকে বেঁচেছে: তাঁর হুকুম মানা আর তাঁর নিষেধ থেকে দূরে থাকা। এ আয়াতে দুজন তাফসীরকারের কেউই তাকওয়াকে নিছক অনুভূতি বা মেজাজ বলে সংজ্ঞা দেননি।"
          },
          {
            "en": "Both definitions are practical. Each names deeds that can be counted at the end of an ordinary day: a duty done, a forbidden thing left alone. That matters for the contrast with what came before. The deniers of 52:12 are described by what they did with their time, wading in talk and amusing themselves. The muttaqin are described, by the commentators, by what they did with theirs. Both groups are defined by conduct, and both speeches on the Day, as the next sections show, end by naming what people used to do.",
            "bn": "দুটো সংজ্ঞাই হাতে-কলমে। প্রতিটি এমন আমলের নাম বলে, যা সাধারণ একটা দিনের শেষে গুনে দেখা যায়: একটা ফরজ আদায় হলো কি না, একটা হারাম ছাড়া হলো কি না। আগের আয়াতগুলোর সঙ্গে তুলনায় এর গুরুত্ব আছে। ৫২:১২ আয়াত অস্বীকারকারীদের চেনায় তাদের সময় কাটানোর ধরন দিয়ে: বাজে কথায় ডুবে থাকা আর খেলায় মেতে থাকা। তাফসীরকারেরাও মুত্তাকীদের চেনান তারা নিজেদের সময় কীসে কাটিয়েছে তা দিয়ে। দুই দলই চেনা যায় আচরণে। সামনের অংশগুলোতে দেখা যাবে, সেদিনের দুই সম্বোধনই শেষ হয় মানুষ কী করত তার উল্লেখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Gardens, and Then Na'im",
          "bn": "জান্নাত, তারপর নাঈম"
        },
        "p": [
          {
            "en": "Jannat is plural and indefinite. At-Tabari glosses it as basatin, orchards, and adds that this is in the Hereafter. As-Sa'di also reads it as orchards, and he alone describes them: gardens whose meadows are clothed with intertwining trees, gushing rivers, palaces on every side and ornamented dwellings. Ibn Kathir and al-Qurtubi say nothing further about the gardens in their notes on this verse, al-Baghawi's entry quotes the verse without comment, and this page will not describe them beyond what the commentators consulted here say.",
            "bn": "জান্নাত শব্দটি বহুবচন, অনির্দিষ্ট। তাবারী এর ব্যাখ্যা করেন বাসাতীন, অর্থাৎ বাগিচা দিয়ে, আর যোগ করেন যে এটা আখিরাতের কথা। সা'দীও একে বাগিচা হিসেবে পড়েন, আর কেবল তিনিই এর বর্ণনা দেন: এমন বাগান, যার প্রান্তর ঢাকা পরস্পর জড়ানো গাছে, যেখানে উপচে পড়া নদী, চারদিক ঘিরে প্রাসাদ আর সাজানো বাসস্থান। এ আয়াতে ইবন কাসীর আর কুরতুবী বাগান নিয়ে আর কিছু বলেন না। বাগাভীর টীকায় আছে কেবল আয়াতটির উদ্ধৃতি, কোনো ব্যাখ্যা নেই। তাই এই লেখাও সংগৃহীত তাফসীরের বাইরে গিয়ে জান্নাতের কোনো বর্ণনা দেবে না।"
          },
          {
            "en": "The second noun is where this verse gives its own emphasis. Na'im shares its root, n-'-m, with ni'ma, a blessing. At-Tabari reads it as bliss within the gardens, na'im fiha, so that the gardens name where they are and the na'im names how they are there. The Muyassar calls it na'im 'azim, a great bliss, and when it paraphrases the next verse it uses the word again: they delight in what Allah gave them of na'im, of the various kinds of pleasure. The gardens are the setting; the bliss is the life lived in them.",
            "bn": "দ্বিতীয় বিশেষ্যটিতেই এ আয়াতের নিজস্ব জোর। নাঈম শব্দের মূল ন-আ-ম, নি'মা বা নিয়ামতেরও মূল একই। তাবারী একে পড়েন বাগানের ভেতরের সুখ হিসেবে, নাঈমুন ফীহা। তাহলে জান্নাত বলে তারা কোথায়, আর নাঈম বলে সেখানে তারা কেমন আছে। মুয়াসসার একে বলে নাঈমুন আযীম, বিরাট সুখ। পরের আয়াতের ব্যাখ্যায় শব্দটি সেখানে আবার আসে: আল্লাহ তাদের যে নাঈম দিয়েছেন, নানা রকম আনন্দের যে উপকরণ দিয়েছেন, তারা তা উপভোগ করে। বাগান হলো পটভূমি, আর সুখ হলো সেখানে যাপিত জীবন।"
          }
        ]
      },
      {
        "h": {
          "en": "Heart, Spirit and Body",
          "bn": "হৃদয়, রূহ আর দেহ"
        },
        "p": [
          {
            "en": "As-Sa'di's gloss on na'im is the shortest line in his note and the widest. The word, he says, includes the bliss of the heart, of the spirit and of the body. He does not list what each consists of, and nothing in the texts consulted for this verse does it for him. What he does is refuse to narrow the word. The bliss of the verse is not only food and shade, and not only an inner calm. On his reading it reaches all three parts of a person together, and none is left out.",
            "bn": "নাঈম শব্দের উপর সা'দীর টীকাটি তাঁর আলোচনার সবচেয়ে ছোট লাইন, আবার সবচেয়ে বিস্তৃতও। তিনি বলেন, শব্দটি হৃদয়ের সুখ, রূহের সুখ আর দেহের সুখ, সবকিছুকে শামিল করে। প্রতিটির ভেতরে কী আছে, তার তালিকা তিনি দেন না। এ আয়াতের জন্য সংগৃহীত কোনো লেখাও তা দেয় না। তিনি শুধু এটুকু করেন: শব্দটিকে সংকীর্ণ হতে দেন না। আয়াতের সুখ কেবল খাবার আর ছায়া নয়, কেবল ভেতরের প্রশান্তিও নয়। তাঁর পাঠে এ সুখ মানুষের তিনটি দিকেই একসঙ্গে পৌঁছায়, কোনোটি বাদ পড়ে না।"
          },
          {
            "en": "That reading sits well in this passage. The punishment just described also reached more than the body. In 52:13 the deniers are thrust towards the Fire; in 52:15 they are asked whether this is magic or whether they cannot see; in 52:16 they are told that patience and its absence are now the same. Against that, as-Sa'di's na'im covers the same ground in reverse. The contrast he names in his first sentence, punishment and then bliss, carries on down into the detail of the passage, verse by verse.",
            "bn": "এই পাঠ আয়াতগুচ্ছের সঙ্গে ভালো মেলে। একটু আগে বর্ণিত শাস্তিও শুধু দেহে থেমে থাকেনি। ৫২:১৩ আয়াতে অস্বীকারকারীদের ধাক্কা দিয়ে আগুনের দিকে নেওয়া হয়। ৫২:১৫ আয়াতে তাদের জিজ্ঞেস করা হয়, এটা কি জাদু, নাকি তোমরা দেখতে পাচ্ছ না। ৫২:১৬ আয়াতে বলা হয়, ধৈর্য ধরা আর না ধরা এখন সমান। এর বিপরীতে সা'দীর নাঈম একই জায়গাগুলো উল্টো দিক থেকে ঢেকে দেয়। প্রথম বাক্যে তিনি যে বৈপরীত্যের কথা বলেন, আগে শাস্তি তারপর সুখ, তা আয়াতে আয়াতে খুঁটিনাটি পর্যন্ত গড়িয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Given, and Guarded, by Their Lord",
          "bn": "রবের দান, রবেরই হেফাজত"
        },
        "p": [
          {
            "en": "52:18 continues the sentence: fakihin bima atahum rabbuhum, enjoying what their Lord has given them, wa-waqahum rabbuhum 'adhaba l-jahim, and their Lord has guarded them from the punishment of the Blaze. The Muyassar paraphrases the two verses together: in gardens and great bliss, they delight in what Allah gave them, of the various kinds of pleasure, and Allah rescued them from the punishment of the Fire. Ibn Kathir, in the abridged English, names some of those kinds: foods, drinks, clothes, dwelling places, mounts and so forth.",
            "bn": "৫২:১৮ বাক্যটিকে এগিয়ে নেয়: ফাকিহীনা বিমা আতাহুম রাব্বুহুম, তাদের রব তাদের যা দিয়েছেন তা তারা উপভোগ করবে; ওয়া ওয়াকাহুম রাব্বুহুম আযাবাল জাহীম, আর তাদের রব তাদের জাহান্নামের আযাব থেকে রক্ষা করেছেন। মুয়াসসার দুই আয়াতকে এক সঙ্গে ব্যাখ্যা করে। জান্নাত আর বিরাট সুখের মাঝে থেকে আল্লাহর দেওয়া নানা রকম আনন্দ তারা উপভোগ করে, আর আল্লাহ তাদের আগুনের আযাব থেকে উদ্ধার করেছেন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ সেই আনন্দের কয়েকটি ধরন উল্লেখ করে: খাবার, পানীয়, পোশাক, বাসস্থান, বাহন ইত্যাদি।"
          },
          {
            "en": "On the second half Ibn Kathir makes a point that is easy to pass over: being saved from the Fire is a bounty in itself. The rescue is counted among the gifts. In the Arabic, rabbuhum, their Lord, is said twice in the verse, once with the giving and once with the guarding, so that both are traced to the same Lord. A reader who has just heard 52:13 to 52:16 knows what that guarding spared them from. Beyond the rescue, Ibn Kathir adds, they entered Paradise, with delights no eye has seen, no ear has heard, nor a heart imagined.",
            "bn": "দ্বিতীয় অংশ নিয়ে ইবন কাসীরের একটি কথা সহজেই চোখ এড়িয়ে যায়: আগুন থেকে বেঁচে যাওয়াটাই নিজে এক নিয়ামত। উদ্ধারও তাই দানের তালিকায় গোনা হয়। আরবিতে আয়াতটিতে রাব্বুহুম, তাদের রব, শব্দটি এসেছে দুইবার। একবার দেওয়ার সঙ্গে, একবার রক্ষা করার সঙ্গে। দুটোই ফিরে যায় একই রবের দিকে। যে পাঠক এইমাত্র ৫২:১৩ থেকে ৫২:১৬ পর্যন্ত শুনেছেন, তিনি জানেন সেই রক্ষা তাদের কিসের হাত থেকে বাঁচিয়েছে। ইবন কাসীর আরও বলেন, শুধু উদ্ধারই নয়, তারা প্রবেশও করেছে জান্নাতে, যেখানে এমন আনন্দ আছে যা কোনো চোখ দেখেনি, কোনো কান শোনেনি, কোনো হৃদয় কল্পনাও করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Eat and Drink at Ease",
          "bn": "তৃপ্তিভরে খাও, পান করো"
        },
        "p": [
          {
            "en": "52:19 gives the words spoken to them: kulu wa-shrabu hani'an bima kuntum ta'malun, eat and drink with ease, for what you used to do. Ibn Kathir sets it beside 69:24, eat and drink at ease for what you sent ahead in days gone by, and explains it plainly: this is the just reward for your deeds. Then, in the same sentence, he adds that surely all of this is a favour from Allah and a reward from Him. He holds both thoughts together, recompense and grace, without letting either cancel the other.",
            "bn": "৫২:১৯ আয়াতে তাদের উদ্দেশে বলা কথা: কুলূ ওয়াশরাবূ হানীআন বিমা কুনতুম তা'মালূন, তৃপ্তির সঙ্গে খাও আর পান করো, তোমরা যা করতে তার বিনিময়ে। ইবন কাসীর একে পাশে রাখেন ৬৯:২৪ আয়াতের, যেখানে বলা হয়েছে, বিগত দিনগুলোতে যা আগে পাঠিয়েছ তার বিনিময়ে তৃপ্তিভরে খাও, পান করো। তাঁর ব্যাখ্যা সোজা: এটাই তোমাদের আমলের ন্যায্য প্রতিদান। একই বাক্যে তিনি আবার যোগ করেন, নিশ্চয়ই এ সবই আল্লাহর অনুগ্রহ এবং তাঁর দেওয়া পুরস্কার। প্রতিদান আর অনুগ্রহ, দুটো কথাই তিনি একসঙ্গে ধরে রাখেন। কোনোটি দিয়ে অন্যটিকে বাতিল করেন না।"
          },
          {
            "en": "Now set the closing phrases of 52:16 and 52:19 side by side. The deniers were told, innama tujzawna ma kuntum ta'malun: you are only repaid what you used to do. The muttaqin are told to eat and drink bima kuntum ta'malun: for what you used to do. The same two words, kuntum ta'malun, close both speeches. Ibn Kathir's opening remark, that the state of the fortunate is the reverse of what the others are in, could hardly be shown more simply. Two crowds hear a sentence about their own deeds, and hear opposite outcomes.",
            "bn": "এবার ৫২:১৬ আর ৫২:১৯ আয়াতের শেষ অংশ দুটো পাশাপাশি রাখুন। অস্বীকারকারীদের বলা হয়েছিল, ইন্নামা তুজযাওনা মা কুনতুম তা'মালূন: তোমরা যা করতে, কেবল তারই প্রতিফল পাচ্ছ। মুত্তাকীদের বলা হচ্ছে খাও আর পান করো, বিমা কুনতুম তা'মালূন: তোমরা যা করতে তার বিনিময়ে। কুনতুম তা'মালূন, এই দুই শব্দেই দুটো সম্বোধনের শেষ। সৌভাগ্যবানদের অবস্থা অন্যদের অবস্থার বিপরীত, ইবন কাসীরের শুরুর এই কথাটি এর চেয়ে সহজে দেখানো কঠিন। দুই দল নিজেদের আমল নিয়ে একই ধরনের বাক্য শোনে, আর শোনে সম্পূর্ণ উল্টো পরিণতির কথা।"
          },
          {
            "en": "The description goes on beyond these verses. 52:20 has them reclining on couches set in rows and paired with companions, 52:21 speaks of believers joined by their offspring who followed them in faith, and 52:22 and 52:23 continue with fruit, meat and a cup passed among them, with the passage running on to 52:28. Each of those verses has, or will have, its own page in this series, and the commentary on them belongs there. This page stays with the opening line and the two verses that complete its sentence.",
            "bn": "বর্ণনা এই আয়াতগুলোর পরেও চলতে থাকে। ৫২:২০ আয়াতে তারা সারি করে সাজানো আসনে হেলান দিয়ে বসে, আর তাদের সঙ্গিনী দেওয়া হয়। ৫২:২১ বলে সেই মুমিনদের কথা, যাদের সন্তানেরা ঈমানে তাদের অনুসরণ করেছে, আর তাদের মিলিয়ে দেওয়া হবে। ৫২:২২ ও ৫২:২৩ আয়াতে আসে ফল, গোশত আর হাতে হাতে ঘোরা পানপাত্রের কথা। আয়াতগুচ্ছ এভাবে চলে ৫২:২৮ পর্যন্ত। এসব আয়াতের প্রতিটির জন্য এই সিরিজে আলাদা লেখা আছে বা থাকবে, সেগুলোর ব্যাখ্যা সেখানেই। এই লেখা থাকছে শুরুর বাক্যটি আর তাকে পূর্ণ করা দুই আয়াতের সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hope That Comes With Work",
          "bn": "যে আশার সঙ্গে আমলও আসে"
        },
        "p": [
          {
            "en": "What can a reader do with these five words? First, keep them in their place. Read 52:17 straight after 52:16, aloud if possible, so the turn is heard as the commentators heard it: the reverse of the Fire, joined to it on purpose, so that fear and hope arrive together. Second, take the commentators' account of the muttaqin as a check at the end of each day. At-Tabari's duties and sins, and as-Sa'di's commands and prohibitions, come down to a plain question: what did I do today, and what did I leave?",
            "bn": "এই পাঁচটি শব্দ নিয়ে পাঠক কী করতে পারেন? প্রথমত, শব্দগুলোকে তাদের জায়গাতেই রাখুন। ৫২:১৬ পড়ার ঠিক পরে ৫২:১৭ পড়ুন, পারলে জোরে, যাতে মোড়টা সেভাবে কানে আসে যেভাবে তাফসীরকারেরা শুনেছেন। আগুনের উল্টো পিঠ, ইচ্ছে করে তার সঙ্গে জোড়া, যেন ভয় আর আশা একসঙ্গে আসে। দ্বিতীয়ত, মুত্তাকীদের যে পরিচয় তাফসীরকারেরা দিয়েছেন, তা দিয়ে প্রতিদিনের শেষে নিজেকে যাচাই করুন। তাবারীর ফরজ আর নাফরমানি, সা'দীর হুকুম আর নিষেধ, সব মিলে একটা সোজা প্রশ্নে এসে দাঁড়ায়: আজ আমি কী করলাম, আর কী ছাড়লাম?"
          },
          {
            "en": "Third, let as-Sa'di's widest gloss widen the hope. Na'im of the heart, the spirit and the body reminds a reader that the longing for Paradise can be more than appetite, and that the inner life is inside the word too. Fourth, count the guarding as a gift, as Ibn Kathir does in his note on 52:18. Every harm a believer has been spared can turn the mind to that rescue. And let the phrase that closes 52:16 and 52:19 alike stay with the reader: what you used to do is being written down now, today.",
            "bn": "তৃতীয়ত, সা'দীর সবচেয়ে বিস্তৃত ব্যাখ্যাটি আশাকেও বড় করুক। হৃদয়, রূহ আর দেহের নাঈম মনে করিয়ে দেয়, জান্নাতের প্রতি টান শুধু ভোগের লোভ নয়, তার চেয়ে বেশি কিছু হতে পারে। ভেতরের জীবনও এই শব্দের মধ্যে আছে। চতুর্থত, ইবন কাসীর ৫২:১৮ আয়াতের আলোচনায় যেমন করেছেন, রক্ষা পাওয়াকেও নিয়ামত বলে গুনুন। মুমিন যত বিপদ থেকে বেঁচে গেছেন, প্রতিটিই মনকে সেই বড় উদ্ধারের দিকে ফেরাতে পারে। আর ৫২:১৬ ও ৫২:১৯ আয়াত যে কথায় শেষ হয়, তা পাঠকের মনে থেকে যাক: তোমরা যা করতে, তা লেখা হচ্ছে এখনই, আজকেই।"
          }
        ]
      }
    ]
  },
  "52:18": {
    "sections": [
      {
        "h": {
          "en": "Eight Words That Finish a Sentence",
          "bn": "আট শব্দে বাক্যের সমাপ্তি"
        },
        "p": [
          {
            "en": "Fakihina bima atahum rabbuhum wa-waqahum rabbuhum 'adhaba l-jahim: delighting in what their Lord has given them, and their Lord guarded them from the punishment of the Blaze. In Arabic it is eight words, and it does not start a new sentence. 52:17 has just said that the muttaqin, the mindful, are in gardens and bliss; this verse says how they are there. Fakihin describes their state, and the rest of the line names two things their Lord did for them: a giving and a guarding.",
            "bn": "ফাকিহীনা বিমা আতাহুম রাব্বুহুম ওয়া ওয়াকাহুম রাব্বুহুম আযাবাল জাহীম: তাদের রব তাদের যা দিয়েছেন তাতে তারা আনন্দিত, আর তাদের রব তাদের জাহান্নামের আযাব থেকে রক্ষা করেছেন। আরবিতে মোট আটটি শব্দ, আর এখানে নতুন কোনো বাক্য শুরু হচ্ছে না। ৫২:১৭ এইমাত্র বলেছে, মুত্তাকীরা থাকবে জান্নাতে আর নিয়ামতের মাঝে। এ আয়াত জানায়, সেখানে তারা কেমন অবস্থায় থাকবে। ফাকিহীন শব্দটি তাদের হাল বোঝায়। বাকি অংশে আছে তাদের রবের দুটি কাজের কথা, একটি দেওয়া, অন্যটি রক্ষা করা।"
          },
          {
            "en": "The page on 52:17 has already covered the kinds of gifts, the rescue as a bounty in its own right, and rabbuhum said twice, so they are not repeated here. This page starts instead from the first word, which the commentators consulted here do not read alike. Some hear in fakihin a people rich in fruit; others hear a people pleased, glad and at ease. Both sides are reported below with their names, and neither is settled.",
            "bn": "কোন কোন নিয়ামতের কথা আছে, উদ্ধার পাওয়াটা কীভাবে নিজেই এক নিয়ামত, আর রাব্বুহুম শব্দটি কেন দুবার এল, এসব ৫২:১৭-এর লেখায় আলোচনা হয়ে গেছে। এখানে সেগুলো আর ফিরিয়ে আনা হবে না। এই লেখা শুরু হচ্ছে প্রথম শব্দটি থেকে, যার অর্থ নিয়ে এখানে পড়া তাফসীরকারেরা একমত নন। কারও কাছে ফাকিহীন মানে ফলের প্রাচুর্যে থাকা মানুষ। কারও কাছে মানে খুশি, তৃপ্ত, নিশ্চিন্ত মানুষ। নিচে দুই পক্ষের কথাই তাঁদের নামসহ আসবে, কোনোটির পক্ষে রায় দেওয়া হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Well Supplied, Like Tamir",
          "bn": "তামির শব্দের মতো সচ্ছল"
        },
        "p": [
          {
            "en": "At-Tabari reads fakihin as a description of what they have: 'indahum fakiha kathira, with them is fruit in plenty. He explains the form from ordinary Arabic speech. A man who has a great many dates is called tamir, and one who has plenty of milk is called labin. Neither word says that he grows, sells or eats them, only that he is well supplied. On this reading fakih belongs to the same pattern: a person possessed of fakiha, fruit, and possessed of a great deal of it.",
            "bn": "তাবারীর কাছে ফাকিহীন শব্দটি জানায় তাদের কাছে কী আছে: ইনদাহুম ফাকিহাতুন কাসীরা, তাদের কাছে আছে প্রচুর ফল। শব্দের এই গঠন তিনি বোঝান আরবদের সাধারণ কথাবার্তা থেকে। যার কাছে অনেক খেজুর, আরবরা তাকে বলে তামির। যার কাছে অনেক দুধ, তাকে বলে লাবিন। এ দুই শব্দে বোঝায় না যে সে খেজুর ফলায়, বেচে বা খায়। বোঝায় শুধু এটুকু যে তার ভাণ্ডার ভরা। এই পাঠে ফাকিহও একই ছাঁচের শব্দ: যার কাছে ফাকিহা, অর্থাৎ ফল আছে, আর আছে প্রচুর পরিমাণে।"
          },
          {
            "en": "He supports it with a line by the poet al-Hutay'ah: a-gharartani wa-za'amta annaka labinun fi s-sayfi tamir, you deceived me, and claimed that you were well stocked with milk, and in the summer with dates (our rendering). The line is there for its two words, labin and tamir, which name a man by what he has in abundance. At-Tabari then reads the rest of the clause the same way: they have plentiful fruit bi-i'ta'i llahi iyyahum dhalika, because Allah gave it to them.",
            "bn": "নিজের কথার পক্ষে তিনি কবি হুতাইআর একটি পঙ্‌ক্তি আনেন: আগারারতানী ওয়া যাআমতা আন্নাকা লাবিনুন ফিস সাইফি তামির। তুমি আমাকে ধোঁকা দিয়েছ, বলেছিলে তোমার কাছে দুধের অভাব নেই, আর গ্রীষ্মে খেজুরেরও অভাব নেই (আমাদের অনুবাদ)। পঙ্‌ক্তিটি আনা হয়েছে লাবিন আর তামির শব্দ দুটির জন্য। দুটিই মানুষকে চেনায় তার কাছে যা প্রচুর আছে তা দিয়ে। এরপর তাবারী আয়াতের বাকি অংশও একইভাবে পড়েন: তাদের কাছে প্রচুর ফল আছে, কারণ আল্লাহ তাদের তা দিয়েছেন।"
          },
          {
            "en": "Al-Qurtubi opens his note with the same sense: dhawi fakiha kathira, possessed of plentiful fruit. One says rajulun fakih, he explains, meaning a man who has fruit, just as one says labin and tamir. He quotes the same line of poetry, without naming its poet. The passage itself speaks of fakiha later, in 52:22: and We supplied them with fruit and meat. Neither commentator links the two in his note on this verse, so that is left as a point to notice.",
            "bn": "কুরতুবীও তাঁর আলোচনা শুরু করেন একই অর্থে: যাওয়ী ফাকিহাতিন কাসীরা, প্রচুর ফলের অধিকারী। তিনি বলেন, আরবরা বলে রাজুলুন ফাকিহ, অর্থাৎ যার কাছে ফল আছে, যেমন বলে লাবিন আর তামির। একই কবিতার পঙ্‌ক্তি তিনিও উদ্ধৃত করেন, তবে কবির নাম বলেন না। পরে ৫২:২২-এ এই আয়াতগুচ্ছেই ফাকিহা শব্দটি এসেছে: আর আমি তাদের দেব ফলমূল আর গোশত। তবে এ আয়াতের আলোচনায় দুই তাফসীরকারের কেউই দুটিকে মেলাননি। তাই কথাটি শুধু লক্ষ করার মতো একটি বিষয় হিসেবেই রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "Pleased With What Came",
          "bn": "যা এল তাতেই খুশি"
        },
        "p": [
          {
            "en": "The other side reads the word as a state of the heart. Al-Baghawi's whole note on fakihin is three words: mu'jabina bi-dhalika na'imin, pleased with it, living in ease. As-Sa'di says much the same at greater length: mu'jabina bihi, mutamatti'ina 'ala wajhi l-farahi wa-s-surur, pleased with it, enjoying it in the manner of joy and gladness, with what Allah gave them of a bliss that cannot be described. On this side, fakihin is not mainly about what they hold, but about how they feel holding it.",
            "bn": "অন্য পক্ষ শব্দটিকে পড়েন অন্তরের এক অবস্থা হিসেবে। ফাকিহীন নিয়ে বাগাভীর পুরো আলোচনা মাত্র তিনটি শব্দের: মু'জাবীনা বিযালিকা নাইমীন, তাতে তারা খুশি, স্বচ্ছন্দে আছে। সা'দী প্রায় একই কথা বলেন একটু বিস্তারে: মু'জাবীনা বিহী, মুতামাত্তিঈনা আলা ওয়াজহিল ফারাহি ওয়াস সুরূর। অর্থাৎ আল্লাহ তাদের যে নিয়ামত দিয়েছেন, যার বর্ণনা দেওয়া সম্ভব নয়, তাতে তারা মুগ্ধ, আর আনন্দ ও খুশির সঙ্গে তা উপভোগ করছে। এই পক্ষের কাছে ফাকিহীন শব্দটি মূলত তাদের হাতে কী আছে তা বলে না। বলে, তা হাতে পেয়ে তাদের মনের অবস্থা কেমন।"
          },
          {
            "en": "Ibn Kathir stands on this side too. His gloss is yatafakkahuna bima atahumu llahu mina n-na'im, they take their delight in what Allah has given them of bliss, and the Muyassar uses the same verb. Fruit may well be among those gifts, but the word itself, on their reading, names the gladness with which gifts are received. No text fetched here argues against the other side: at-Tabari never mentions delight, and al-Baghawi and as-Sa'di never mention fruit. Both readings stand.",
            "bn": "ইবন কাসীরও এই পক্ষে। তাঁর ব্যাখ্যা: ইয়াতাফাক্কাহূনা বিমা আতাহুমুল্লাহু মিনান নাঈম, আল্লাহ তাদের যে নিয়ামত দিয়েছেন তাতে তারা আনন্দ উপভোগ করে। মুয়াসসারও একই ক্রিয়া ব্যবহার করেছে। সেই দানের মধ্যে ফলও থাকতে পারে। কিন্তু তাঁদের পাঠে শব্দটি নিজে বোঝায় সেই খুশি, যা নিয়ে দান গ্রহণ করা হয়। এখানে পড়া কোনো লেখাই অন্য পক্ষের বিরুদ্ধে যুক্তি দেয় না। তাবারী আনন্দের কথা না তুলেই নিজের অর্থ বলেন। বাগাভী আর সা'দীও ফলের কথা না তুলে নিজেদের অর্থ বলেন। তাই এ লেখা দুটিকেই পাশাপাশি রেখে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Reading Without the Alif",
          "bn": "আলিফ ছাড়া এক কিরাআত"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a second reading of the word. Al-Hasan and others read fakihīn, without the alif that lengthens the first syllable of fākihīn. Its meaning, he says in the view of Ibn 'Abbas (RA) and others, is mu'jabina na'imin, pleased and at ease. He then explains the form from usage: fakiha r-rajul, with a kasra, so he is fakih, when he is good-humoured and given to joking. He adds: wa-l-fakihu aydan al-ashiru l-batir, fakih also means the arrogant and insolent, and sends the reader to his note on Surat ad-Dukhan.",
            "bn": "কুরতুবী শব্দটির আরেকটি কিরাআত উল্লেখ করেন। হাসান ও আরও কয়েকজন পড়েছেন ফকিহীন, অর্থাৎ ফাকিহীন-এর প্রথম অক্ষরের পরের আলিফটি ছাড়া। তিনি জানান, ইবন আব্বাস (রাঃ) ও অন্যদের মতে এর অর্থ মু'জাবীনা নাইমীন, খুশি ও স্বচ্ছন্দ। এরপর তিনি ভাষার ব্যবহার থেকে রূপটি বোঝান। ফাকিহার রাজুলু, কাফে যের দিয়ে, তখন সে ফাকিহ, যখন সে হাসিখুশি আর রসিক মেজাজের। সঙ্গে শব্দটি সম্পর্কে একটি সতর্কতাও জুড়ে দেন: ফাকিহ মানে অহংকারী আর উদ্ধতও হতে পারে। এ নিয়ে বিস্তারিত জানতে তিনি পাঠককে পাঠান সূরা দুখানে তাঁর আলোচনার দিকে।"
          },
          {
            "en": "That note sits on 44:27, which describes Pharaoh's people and wa-na'matin kanu fiha fakihin, the comfort they used to delight in. There al-Qurtubi names readers of the shorter form, among them Abu Raja', al-Hasan, al-A'raj, Abu Ja'far and Shayba, and glosses it ashirina batirin, arrogant and insolent, giving al-Jawhari's definition of fakih. The longer fākihīn he glosses na'imin, at ease. Al-Qushayri, quoted there, has lahina mazihin, amused and jesting. Ath-Tha'labi, also quoted, treats the two forms as two dialectal variants, like ḥādhir and ḥadhir.",
            "bn": "সেই আলোচনা ৪৪:২৭ আয়াতের উপর। আয়াতটি ফিরআউনের জাতির কথা বলে: ওয়া নাআমাতিন কানূ ফীহা ফাকিহীন, আর সেই বিলাস, যাতে তারা মেতে থাকত। সেখানে কুরতুবী সংক্ষিপ্ত রূপটির কয়েকজন কারীর নাম বলেন, তাঁদের মধ্যে আবু রাজা, হাসান, আরাজ, আবু জা'ফর ও শাইবা। এর অর্থ করেন আশিরীনা বাতিরীন, অহংকারী ও উদ্ধত, আর ফাকিহ শব্দের সংজ্ঞা আনেন জাওহারী থেকে। লম্বা রূপ ফাকিহীনের অর্থ করেন নাইমীন, স্বচ্ছন্দ। একই জায়গায় উদ্ধৃত কুশাইরীর ব্যাখ্যা লাহীনা মাযিহীন, খেলায় মত্ত, ঠাট্টায় মশগুল। সা'লাবীও সেখানে উদ্ধৃত। তাঁর মতে দুটি রূপ একই শব্দের দুই আঞ্চলিক উচ্চারণ, যেমন হা-যির আর হাযির।"
          },
          {
            "en": "That note belongs to 44:27, not to this verse. It adds one more sense, introduced with qila, it is said: the fakih is the one who enjoys every kind of pleasure, as an eater enjoys every kind of fruit. And it defines fakiha itself as what is over and above the food a person cannot do without. On that definition fruit already means more than enough, and the two senses of fakihin, plenty and pleasure, sit closer together than they first seemed.",
            "bn": "এই আলোচনা ৪৪:২৭-এর, এ আয়াতের নয়। সেখানে আরও একটি অর্থ আছে, যা তিনি আনেন কীলা, অর্থাৎ 'বলা হয়' কথাটি দিয়ে: ফাকিহ সেই ব্যক্তি, যে সব রকমের আনন্দ উপভোগ করে, যেমন খাদ্যরসিক নানা রকম ফলের স্বাদ নেয়। সেখানে ফাকিহা শব্দেরও সংজ্ঞা আছে: যে খাবার ছাড়া মানুষের চলে না, তার অতিরিক্ত যা কিছু। এই সংজ্ঞায় ফল মানেই প্রয়োজনের চেয়ে বেশি পাওয়া। তাহলে ফাকিহীনের দুই অর্থ, প্রাচুর্য আর আনন্দ, প্রথমে যতটা দূরের মনে হয়েছিল, আসলে ততটা দূরের নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Delight That Forgets Its Source",
          "bn": "উৎস ভুলে যাওয়া আনন্দ"
        },
        "p": [
          {
            "en": "The word is not kept for the Garden alone. In 36:55 the people of the Garden are, that Day, in an occupation, fakihun. In 44:25 to 44:27 Pharaoh's people leave behind gardens, springs, crops, fine places, and the comfort they used to be fakihin in. And in 83:29 to 83:31 those who used to laugh at the believers, winking as they passed them, returned to their own families fakihin, in the shorter form as the text printed here spells it.",
            "bn": "শব্দটি শুধু জান্নাতের জন্য রাখা নয়। ৩৬:৫৫ আয়াতে জান্নাতবাসীরা সেদিন এক ব্যস্ততায় মশগুল, ফাকিহূন। ৪৪:২৫ থেকে ৪৪:২৭ আয়াতে ফিরআউনের জাতি পেছনে ফেলে যায় বাগান, ঝরনা, শস্যক্ষেত, অভিজাত স্থান, আর সেই বিলাস যাতে তারা ফাকিহীন হয়ে থাকত। আর ৮৩:২৯ থেকে ৮৩:৩১ আয়াতে যারা মুমিনদের নিয়ে হাসত, পাশ দিয়ে যাওয়ার সময় চোখ টিপত, তারা নিজেদের লোকজনের কাছে ফিরত ফকিহীন হয়ে। এখানে ছাপা পাঠে সেখানে শব্দটি সংক্ষিপ্ত রূপেই লেখা।"
          },
          {
            "en": "Set side by side, the scenes differ in what the delight is attached to. In 44:27 it was a comfort that was taken away and handed to others in 44:28. In 83:31 it was a joke made at other people's expense. Al-Qurtubi's note records that fakih can mean arrogant and insolent. In 52:18 the same word is followed at once by bima atahum rabbuhum, in what their Lord has given them. The contrast is this article's, drawn from the verses; no commentator consulted makes it here.",
            "bn": "তিনটি দৃশ্য পাশাপাশি রাখলে দেখা যায়, পার্থক্যটা হলো আনন্দ কিসের সঙ্গে বাঁধা। ৪৪:২৭-এ আনন্দ ছিল এমন এক বিলাসে, যা কেড়ে নেওয়া হলো, আর ৪৪:২৮ অনুযায়ী অন্যদের হাতে তুলে দেওয়া হলো। ৮৩:৩১-এ আনন্দ ছিল অন্যকে নিয়ে ঠাট্টায়। কুরতুবীর আলোচনায় আছে, ফাকিহ মানে অহংকারী ও উদ্ধতও হতে পারে। আর ৫২:১৮-এ একই শব্দের ঠিক পরেই আসে বিমা আতাহুম রাব্বুহুম, তাদের রব তাদের যা দিয়েছেন তাতে। এই তুলনাটি এ লেখার নিজের পর্যবেক্ষণ, আয়াতগুলো থেকেই নেওয়া। এখানে পড়া কোনো তাফসীরকার এ আয়াতে তা বলেননি।"
          },
          {
            "en": "One caution belongs here. 44:27 and 83:31 describe Pharaoh's people and the mockers of the believers, and they describe only what the text describes. They license nothing against any living person or community, and they are not a tool for labelling someone else's laughter as the wrong kind. They are set beside 52:18 so that a reader can look at his own delight, ask what it is attached to, and notice whether the Giver is anywhere in the picture.",
            "bn": "এখানে একটি সতর্কতা জরুরি। ৪৪:২৭ ও ৮৩:৩১ আয়াত ফিরআউনের জাতি আর মুমিনদের ঠাট্টাকারীদের কথা বলে, আর আয়াতে যা বলা আছে কেবল সেটুকুই বলে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এগুলো কোনো কিছুর অনুমতি দেয় না। অন্যের হাসিকে ভুল ধরনের হাসি বলে দাগিয়ে দেওয়ার হাতিয়ারও এগুলো নয়। ৫২:১৮-এর পাশে এগুলো রাখা হলো, যাতে পাঠক নিজের আনন্দের দিকে তাকান। সে আনন্দ কিসের সঙ্গে বাঁধা, আর তার ছবিতে দাতার কোনো জায়গা আছে কি না, তা যেন নিজেই দেখে নেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Who Guarded, Now Guarded",
          "bn": "যারা বেঁচে চলত, তারা রক্ষিত"
        },
        "p": [
          {
            "en": "The second half of the verse turns from what they received to what they were spared. At-Tabari explains it as a lifting: rafa'a 'anhum rabbuhum 'iqabahu lladhi 'adhdhaba bihi ahla l-jahim, their Lord lifted from them His penalty, with which He punished the people of the Blaze. The Muyassar says Allah rescued them from the punishment of the Fire. Ibn Kathir's point, traced on the 52:17 page, is that this rescue is a blessing standing on its own, apart from entry to the Garden.",
            "bn": "আয়াতের দ্বিতীয় অংশ তারা কী পেল তা থেকে সরে যায় তারা কী থেকে বাঁচল সেদিকে। তাবারী এর ব্যাখ্যা দেন সরিয়ে নেওয়া হিসেবে: রাফাআ আনহুম রাব্বুহুম ইকাবাহুল্লাযী আযযাবা বিহী আহলাল জাহীম। তাদের রব তাদের উপর থেকে তাঁর সেই শাস্তি তুলে নিলেন, যা দিয়ে তিনি জাহান্নামবাসীদের শাস্তি দিয়েছেন। মুয়াসসার বলে, আল্লাহ তাদের আগুনের আযাব থেকে উদ্ধার করেছেন। ইবন কাসীরের কথাটি ৫২:১৭-এর লেখায় আলোচনা হয়েছে: জান্নাতে প্রবেশ ছাড়াও এই উদ্ধার নিজেই আলাদা এক নিয়ামত।"
          },
          {
            "en": "The verb carries a link that sits in the words themselves. Waqahum, He guarded them, is from the root w-q-y, and so is muttaqin, the word 52:17 used for these same people: those who take guard. People described a verse earlier as guarding themselves are now described as guarded by their Lord, and the guarding is credited to Him, not to them. No commentator consulted draws this link here; the shared root shows it.",
            "bn": "ক্রিয়াটির মধ্যে একটি যোগসূত্র আছে, যা শব্দগুলোর ভেতরেই লুকিয়ে। ওয়াকাহুম, তিনি তাদের রক্ষা করলেন, এসেছে ওয়াও-কাফ-ইয়া (و ق ي) ধাতু থেকে। মুত্তাকীন শব্দও এসেছে একই ধাতু থেকে। ৫২:১৭ এই মানুষদের এ নামেই ডেকেছে: যারা নিজেদের বাঁচিয়ে চলে। এক আয়াত আগে যাদের পরিচয় ছিল নিজেদের রক্ষা করে চলা মানুষ হিসেবে, এখন তাদের পরিচয় রবের রক্ষা পাওয়া মানুষ হিসেবে। আর রক্ষার কৃতিত্ব দেওয়া হয়েছে তাঁকে, তাদের নয়। এখানে পড়া কোনো তাফসীরকার এ আয়াতের আলোচনায় এই যোগসূত্রের কথা বলেননি। দুই শব্দের অভিন্ন ধাতুই তা দেখিয়ে দেয়।"
          },
          {
            "en": "As-Sa'di joins the two halves with a reason. Razaqahumu l-mahbub, wa-najjahum mina l-marhub: He provided them with what is loved and rescued them from what is feared, lima fa'alu ma ahabbahu llah, wa-janabu ma yuskhituhu wa-ya'bah, because they did what Allah loves and kept away from what angers Him and what He refuses. On his reading, the gift answers the doing and the rescue answers the leaving. The hope in the verse is not a claim people make for themselves; it follows a life lived in a certain way.",
            "bn": "সা'দী দুই অংশকে একটি কারণ দিয়ে জুড়ে দেন। রাযাকাহুমুল মাহবূব, ওয়া নাজ্জাহুম মিনাল মারহূব: তিনি তাদের দিলেন প্রিয় জিনিস, আর বাঁচালেন ভয়ের জিনিস থেকে। লিমা ফাআলূ মা আহাব্বাহুল্লাহ, ওয়া জানাবূ মা ইউসখিতুহু ওয়া ইয়া'বাহ: কারণ আল্লাহ যা ভালোবাসেন তারা তা করেছিল, আর যা তাঁকে অসন্তুষ্ট করে ও যা তিনি অপছন্দ করেন, তা থেকে দূরে থেকেছিল। তাঁর পাঠে দান এসেছে করার জবাবে, আর উদ্ধার এসেছে ছেড়ে দেওয়ার জবাবে। আয়াতের আশা তাই নিজের মুখে দাবি করার জিনিস নয়। তা আসে একটি নির্দিষ্ট ধরনের জীবনের পেছনে পেছনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Past the Reach of Description",
          "bn": "বর্ণনার সীমা ছাড়িয়ে"
        },
        "p": [
          {
            "en": "Two of the commentators stop short of describing the delight. As-Sa'di calls it a bliss that cannot be described, and borrows the wording of 32:17: no soul knows what comfort of the eyes has been hidden for them. Ibn Kathir, after the rescue, adds the entry into the Garden, in which is joy that no eye has seen, no ear has heard, and that has never occurred to a human heart. He gives those words in his note without naming a narration or a collection for them.",
            "bn": "দুজন তাফসীরকার এই আনন্দের বর্ণনা দিতে গিয়ে থেমে যান। সা'দী বলেন, এ এমন নিয়ামত যার বর্ণনা দেওয়া সম্ভব নয়, আর ধার করেন ৩২:১৭-এর ভাষা: চোখ জুড়ানো কী জিনিস তাদের জন্য লুকিয়ে রাখা হয়েছে, কোনো প্রাণই তা জানে না। ইবন কাসীর উদ্ধারের কথার পর যোগ করেন জান্নাতে প্রবেশের কথা, যেখানে আছে এমন আনন্দ যা কোনো চোখ দেখেনি, কোনো কান শোনেনি, কোনো মানুষের মনে যার কল্পনাও আসেনি। কথাগুলো তিনি নিজের আলোচনায় আনেন, তবে কোনো বর্ণনা বা হাদীসগ্রন্থের নাম উল্লেখ করেন না।"
          },
          {
            "en": "The words match a narration in Sahih al-Bukhari (3244), from Abu Huraira (RA), which the reflection on 4:67 quotes whole. In brief, the Prophet ﷺ relays from Allah that what He has made ready for His righteous servants is more than anyone has seen, heard of or imagined, and whoever wishes may recite 32:17 along with it. The narration itself points to 32:17, not to this verse. It is a general narration, not attached to 52:18, and is mentioned here only because both commentators lean on its language.",
            "bn": "কথাগুলো সহীহ বুখারীর ৩২৪৪ নম্বর বর্ণনার সঙ্গে মিলে যায়। এটি আবু হুরাইরা (রাঃ) থেকে বর্ণিত, আর ৪:৬৭ আয়াতের আলোচনায় তা পুরোটা উদ্ধৃত হয়েছে। সংক্ষেপে, নবী ﷺ আল্লাহর কাছ থেকে জানান, নেক বান্দাদের জন্য তিনি যা তৈরি রেখেছেন, তা মানুষের দেখা, শোনা ও কল্পনা করা সবকিছুর চেয়ে বেশি। কেউ চাইলে এর সঙ্গে ৩২:১৭ আয়াত পড়তে পারে। বর্ণনাটি নিজেই ৩২:১৭-এর দিকে ইশারা করে, এ আয়াতের দিকে নয়। এটি সাধারণ একটি বর্ণনা, ৫২:১৮-এর সঙ্গে যুক্ত নয়। এখানে আনা হলো শুধু এ কারণে যে দুই তাফসীরকারই এর ভাষার উপর ভর করেছেন।"
          },
          {
            "en": "This bears on the dispute over fakihin. If the word means rich in fruit, the fruit is still something given, bima atahum, and the verse does not say more about it here. If the word means pleased and at ease, then on these two commentators' account the pleasure is in gifts no description can hold. Either way the verse stays brief, and its commentators end by saying the rest cannot be told.",
            "bn": "ফাকিহীন নিয়ে মতভেদের সঙ্গে এর একটি সম্পর্ক আছে। শব্দটির অর্থ যদি হয় প্রচুর ফলের অধিকারী, তবু সেই ফল দেওয়া জিনিস, বিমা আতাহুম, আর আয়াত এখানে তার বেশি কিছু বলে না। অর্থ যদি হয় খুশি ও স্বচ্ছন্দ, তবে এই দুই তাফসীরকারের ভাষ্যে সেই খুশি এমন দানে, যা কোনো বর্ণনায় ধরে না। যে অর্থই নিই, আয়াতটি সংক্ষিপ্তই থাকে। আর যে তাফসীরকারেরা এর ব্যাখ্যা দেন, তাঁরা শেষ করেন এ কথা বলে যে এর ওপারে যা আছে, তা বলে বোঝানো যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Enjoying as a Receiver",
          "bn": "গ্রহীতার মতো উপভোগ"
        },
        "p": [
          {
            "en": "What can a reader take from eight words? First, the habit of naming the Giver. Whichever reading of fakihin a reader follows, the verse does not let the delight stand alone; it ties it at once to what their Lord gave. Every comfort of this life can be enjoyed the same way, as something received. The other uses of the word are the warning: a delight that forgets its source, or that laughs at those who remember Him, comes close to the other sense al-Qurtubi records for fakih: arrogant and insolent.",
            "bn": "আটটি শব্দ থেকে পাঠক কী নিতে পারেন? প্রথমত, দাতার নাম মনে রাখার অভ্যাস। ফাকিহীনের যে অর্থই নিন, আয়াতটি আনন্দকে একা দাঁড়াতে দেয় না। সঙ্গে সঙ্গেই তা বেঁধে দেয় তাদের রবের দানের সঙ্গে। দুনিয়ার প্রতিটি আরামও এভাবে উপভোগ করা যায়, পাওয়া জিনিস হিসেবে। শব্দটির অন্য ব্যবহারগুলো সতর্ক করে দেয়। যে আনন্দ নিজের উৎস ভুলে যায়, কিংবা যারা আল্লাহকে মনে রাখে তাদের নিয়ে হাসে, তা কুরতুবীর উল্লেখ করা ফাকিহ শব্দের অন্য অর্থটির কাছাকাছি চলে যায়: অহংকারী ও উদ্ধত।"
          },
          {
            "en": "Second, count the rescues. The verse places being guarded from the Blaze beside being given, and as-Sa'di ties the rescue to keeping away from what Allah hates. A temptation left alone, a harm that never arrived: each is a small reminder of that guarding. Third, keep the hope in its place. The guarding is promised to people who guarded themselves, and as-Sa'di's reason is what they did. Read that way, 52:18 is not a reward to wait for while doing nothing; it is a reason to keep doing, today.",
            "bn": "দ্বিতীয়ত, বেঁচে যাওয়ার ঘটনাগুলো গুনে রাখুন। আয়াতটি জাহান্নাম থেকে রক্ষা পাওয়াকে রেখেছে দান পাওয়ার পাশেই। আর সা'দী এই রক্ষাকে বেঁধেছেন আল্লাহ যা অপছন্দ করেন তা থেকে দূরে থাকার সঙ্গে। ছেড়ে দেওয়া একটি প্রলোভন, না আসা একটি বিপদ, প্রতিটিই সেই রক্ষার ছোট্ট এক স্মারক। তৃতীয়ত, আশাকে তার জায়গায় রাখুন। রক্ষার প্রতিশ্রুতি তাদের জন্য, যারা নিজেরা বেঁচে চলত। সা'দীর দেওয়া কারণও তাদের আমল। এভাবে পড়লে ৫২:১৮ হাত গুটিয়ে বসে অপেক্ষা করার পুরস্কার নয়, বরং আজই আমল চালিয়ে যাওয়ার কারণ।"
          }
        ]
      }
    ]
  },
  "52:20": {
    "sections": [
      {
        "h": {
          "en": "From the Blaze to the Couches",
          "bn": "আগুন থেকে আসনের দিকে"
        },
        "p": [
          {
            "en": "The passage turns sharply. Verses 52:14 to 52:16 address the people of the Fire: this is what you used to deny; burn in it, and patience or impatience is all the same for you. Then 52:17 opens on the other side. The righteous are in gardens and delight, enjoying what their Lord has given them, protected from the punishment of the blaze, and told in 52:19 to eat and drink with ease for what they used to do. Verse 52:20 carries the same description on without a break, in seven Arabic words.",
            "bn": "অনুচ্ছেদটি হঠাৎ মোড় নেয়। ৫২:১৪ থেকে ৫২:১৬ আয়াত পর্যন্ত কথা হচ্ছে জাহান্নামবাসীদের সঙ্গে: এই সেই আগুন যাকে তোমরা মিথ্যা বলতে, এখন এতে জ্বলো, ধৈর্য ধরো বা না ধরো, তোমাদের জন্য দুই-ই সমান। তারপর ৫২:১৭ আয়াত খুলে দেয় অন্য পাশের দরজা। মুত্তাকীরা আছে বাগানে আর নিয়ামতে। রব যা দিয়েছেন তা উপভোগ করছে, জাহান্নামের আযাব থেকে তিনি তাদের বাঁচিয়েছেন। ৫২:১৯ আয়াতে তাদের বলা হয়, তোমাদের আমলের বিনিময়ে তৃপ্তি নিয়ে খাও আর পান করো। ৫২:২০ আয়াত কোনো বিরতি ছাড়াই সেই বর্ণনা এগিয়ে নেয়, মাত্র সাতটি আরবি শব্দে।"
          },
          {
            "en": "The verse has two halves joined by and. The first describes how they sit: muttaki'ina 'ala sururin masfufa, reclining on couches set in rows. The second describes whom they are with: wa-zawwajnahum bi-hurin 'in, and We paired them, or married them, with hur 'in. The commentaries consulted for this verse are brief on it, and they do not all read its words the same way. This article reports what they say, word by word, and keeps their differences as differences, without choosing between them.",
            "bn": "আয়াতের দুটি অংশ, মাঝখানে 'আর' দিয়ে জোড়া। প্রথম অংশ বলে তারা কীভাবে বসে আছে: মুত্তাকিঈনা আলা সুরুরিম মাসফূফাহ, সারি করে সাজানো আসনে হেলান দিয়ে। দ্বিতীয় অংশ বলে তারা কাদের সঙ্গে আছে: ওয়া যাওয়াজনাহুম বিহূরিন ঈন, আর আমি তাদের জুড়ে দিয়েছি, বা বিয়ে দিয়েছি, হূরুন ঈনের সঙ্গে। এ আয়াতের জন্য যে তাফসীরগুলো সংগ্রহ করা হয়েছে, সেগুলোর আলোচনা সংক্ষিপ্ত। শব্দগুলোর পাঠও সবার এক নয়। এ লেখা শব্দ ধরে ধরে তাঁদের কথা তুলে ধরবে। মতভেদ থাকলে মতভেদ হিসেবেই রাখবে, কোনো পক্ষ বেছে নেবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Seated With Nowhere to Hurry",
          "bn": "নিশ্চিন্তে বসা, তাড়া নেই"
        },
        "p": [
          {
            "en": "Muttaki'in is the plural participle of ittika', reclining. As-Sa'di defines it as sitting in a manner of firmness, rest and settledness: al-julus 'ala wajh at-tamakkun wa-r-raha wa-l-istiqrar. It is the posture of someone who is not about to get up, who has nowhere to hurry to and nothing to guard against. The couches are sururin, which al-Qurtubi explains as the plural of sarir. As-Sa'di describes them as ara'ik, couches adorned with every kind of finery, rich coverings and bright furnishings.",
            "bn": "মুত্তাকিঈন শব্দটি ইত্তিকা থেকে, মানে হেলান দিয়ে বসা। সা'দী এর সংজ্ঞা দেন এভাবে: স্থিরতা, আরাম আর নিশ্চিন্ত অবস্থান নিয়ে বসা। আল-জুলূসু আলা ওয়াজহিত তামাক্কুনি ওয়ার রাহাতি ওয়াল ইসতিকরার। এ এমন মানুষের বসা, যে এখনই উঠে পড়ার কথা ভাবছে না। কোথাও ছুটে যাওয়ার তাড়া নেই, কোনো কিছুর ভয়ে সজাগ থাকারও দরকার নেই। আসনগুলোর নাম সুরুর। কুরতুবী বলেন, এটি সারীর শব্দের বহুবচন। সা'দীর বর্ণনায় এগুলো আরাইক, নানা রকম সাজে সাজানো আসন, তাতে দামি আবরণ আর ঝলমলে বিছানা।"
          },
          {
            "en": "Two commentators notice something left unsaid. At-Tabari says the verse leaves out the words on cushions, namariq, because what it does mention already points to them. Al-Qurtubi likewise reads an omission in the phrase, which he spells out as reclining on the cushions of couches. Ibn Kathir opens his comment with a report from ath-Thawri, through Husayn and Mujahid, from Ibn 'Abbas: the couches are in al-hijal. The abridged English edition of Ibn Kathir renders the phrase as thrones in howdahs.",
            "bn": "দুজন মুফাসসির এমন একটা কথা খেয়াল করেন, যা আয়াতে উহ্য রয়েছে। তাবারী বলেন, এখানে 'গদির উপর', অর্থাৎ নামারিক শব্দটি বাদ দেওয়া হয়েছে, কারণ যা বলা হয়েছে তা থেকেই সেটা বোঝা যায়। কুরতুবীও এখানে একটি উহ্য অংশ পড়েন এবং পুরো কথাটা খুলে বলেন: আসনের গদিতে হেলান দিয়ে। ইবন কাসীর তাঁর আলোচনা শুরু করেন সাওরীর একটি বর্ণনা দিয়ে। তিনি হুসাইন ও মুজাহিদের মাধ্যমে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: আসনগুলো রয়েছে আল-হিজালের মধ্যে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এ কথাটির অনুবাদ করেছে হাওদার ভেতরের সিংহাসন।"
          }
        ]
      },
      {
        "h": {
          "en": "Rows Turned Inward",
          "bn": "ভেতরমুখী সারি"
        },
        "p": [
          {
            "en": "The commentators tie masfufa to the idea of a row, and unpack it in slightly different ways. At-Tabari: they have been made into rows. Al-Baghawi: set each beside the other. Al-Qurtubi quotes Ibn al-A'rabi: joined to each other until they become a row. These three agree on the picture of an ordered line. Ibn Kathir adds a direction. The meaning of masfufa, he says, is that their faces are turned towards each other, and he cites 37:44, on couches, facing each other.",
            "bn": "মাসফূফাহ শব্দটিকে মুফাসসিরগণ সারির ধারণার সঙ্গে যুক্ত করেন, তবে ব্যাখ্যায় সামান্য তফাত আছে। তাবারী বলেন, এগুলোকে সারি সারি করে রাখা হয়েছে। বাগাভী বলেন, একটি আরেকটির পাশে রাখা। কুরতুবী ইবনুল আরাবীর কথা উদ্ধৃত করেন: একটির সঙ্গে আরেকটি জোড়া লাগানো, এভাবে মিলে একটা সারি হয়ে যায়। এই তিনটি ব্যাখ্যা একই ছবি আঁকে, সুশৃঙ্খল একটি সারি। ইবন কাসীর এর সঙ্গে দিক যোগ করেন। তাঁর মতে মাসফূফাহর অর্থ হলো, তাদের মুখ পরস্পরের দিকে ফেরানো। প্রমাণ হিসেবে তিনি ৩৭:৪৪ আয়াত আনেন: আসনে বসে, মুখোমুখি।"
          },
          {
            "en": "The Muyassar, which treats 52:19 and 52:20 together, glosses the couches as mutaqabila, facing each other, the word of 37:44. So the commentators do not only line the couches up; at least two of them turn them inward. Al-Qurtubi also passes on reports about the couches' material, their size and how they lower themselves for the person who sits, the first two put to Ibn 'Abbas and the last to unnamed reports; no chain is given for any of them in the text consulted, so this article leaves them out.",
            "bn": "মুয়াসসার ৫২:১৯ ও ৫২:২০ আয়াত একসঙ্গে ব্যাখ্যা করে। সেখানে আসনগুলোকে বলা হয়েছে মুতাকাবিলা, মুখোমুখি। ৩৭:৪৪ আয়াতেও এই শব্দই আছে। তাহলে মুফাসসিরগণ আসনগুলোকে শুধু সারিতে সাজান না, অন্তত দুজন সেগুলোকে ভেতরের দিকে, পরস্পরের দিকে ঘুরিয়ে দেন। কুরতুবী আসনগুলোর উপাদান, আকার, আর বসতে গেলে সেগুলো কীভাবে নিচু হয়ে আসে, এসব নিয়ে কিছু বর্ণনাও এনেছেন। উপাদান আর আকারের দুই কথা ইবন আব্বাস (রাঃ)-এর নামে, আর নিচু হওয়ার কথাটি নামহীন বর্ণনা থেকে। সংগৃহীত লেখায় এগুলোর কোনোটিরই সনদ দেওয়া নেই, তাই এ লেখা সেগুলো বাদ রাখছে।"
          },
          {
            "en": "As-Sa'di draws the fullest meaning from the word. Allah described the couches as masfufa, he says, to point to their great number and their fine arrangement, to the gathering of their people, and to their joy in each other's good company and the gentleness with which they speak to each other. The Qur'an shows that company a few verses on. In 52:25 they come towards each other, asking questions, and in 52:26 they say that before, among their own families, they used to live in fear.",
            "bn": "শব্দটি থেকে সবচেয়ে বেশি অর্থ বের করেন সা'দী। তিনি বলেন, আল্লাহ আসনগুলোকে মাসফূফাহ বলেছেন এটা বোঝাতে যে আসন অনেক, সাজানোও সুন্দর। জান্নাতবাসীরা সেখানে একত্র হয়, পরস্পরের ভালো সাহচর্যে আনন্দ পায়, আর একে অপরের সঙ্গে কথা বলে কোমল ভাষায়। সেই সাহচর্যের ছবি কুরআন দেখায় কয়েক আয়াত পরেই। ৫২:২৫ আয়াতে তারা একে অপরের দিকে এগিয়ে যায়, প্রশ্ন করে। ৫২:২৬ আয়াতে বলে, আগে নিজেদের পরিবারের মাঝে থেকেও আমরা ভয়ে ভয়ে থাকতাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Paired, Joined or Married",
          "bn": "জোড়া, সঙ্গী, নাকি বিয়ে"
        },
        "p": [
          {
            "en": "Then the second half: wa-zawwajnahum bi-hurin 'in. Common English renderings say We will marry them to, and the texts consulted here include a reading that says exactly that. Ibn Kathir reports that Mujahid explained zawwajnahum as ankahnahum, We married them, using the verb of marriage itself. Ibn Kathir's own gloss holds two things together: We made for them righteous companions, qarinat salihat, and beautiful wives, zawjat hisan, from the hur 'in. His abridged English edition renders this as righteous spouses and beautiful wives.",
            "bn": "এবার দ্বিতীয় অংশ: ওয়া যাওয়াজনাহুম বিহূরিন ঈন। প্রচলিত ইংরেজি অনুবাদে আছে, আমি তাদের বিয়ে দেব। সংগৃহীত তাফসীরেও ঠিক এই পাঠ আছে। ইবন কাসীর জানান, মুজাহিদ যাওয়াজনাহুমের ব্যাখ্যা করেছেন আনকাহনাহুম দিয়ে, অর্থাৎ আমি তাদের বিয়ে দিয়েছি। এখানে তিনি সরাসরি বিয়ের ক্রিয়াটিই ব্যবহার করেছেন। ইবন কাসীরের নিজের ব্যাখ্যায় দুটি কথা একসঙ্গে আছে: আমি তাদের জন্য করেছি নেক সঙ্গিনী, কারীনাত সালিহাত, আর হূরুন ঈন থেকে সুন্দরী স্ত্রী, যাওজাত হিসান। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণ এর অনুবাদ করেছে নেক জীবনসঙ্গী ও সুন্দরী স্ত্রী।"
          },
          {
            "en": "At-Tabari reads the verb from its sense of pairing. Allah says, he explains, We paired the males among these righteous with spouses, hur 'in, from among women. He illustrates from ordinary speech: a man says zawwij this single leather sock, or this single sandal, with the other, meaning make the two of them a pair. On this reading the verb names the matching of what was single. At-Tabari adds that he has explained the meaning of zawj earlier in his work and will not repeat it here.",
            "bn": "তাবারী ক্রিয়াটি পড়েন জোড়া বানানোর অর্থে। তাঁর ব্যাখ্যায় আল্লাহ বলছেন: এই মুত্তাকীদের মধ্যে যারা পুরুষ, তাদের আমি জোড়া মিলিয়ে দিয়েছি নারীদের মধ্য থেকে হূরুন ঈন জীবনসঙ্গিনীর সঙ্গে। উদাহরণ তিনি আনেন সাধারণ কথাবার্তা থেকে। কেউ বলে, চামড়ার মোজার এই এক পাটি, বা জুতোর এই এক পাটি অন্য পাটির সঙ্গে যাওয়িজ করো, মানে দুটি মিলিয়ে একজোড়া বানাও। এই পাঠে ক্রিয়াটির মানে, যা একা ছিল তাকে জোড়া মেলানো। তাবারী আরও বলেন, যাওজ শব্দের অর্থ তিনি তাঁর কিতাবে আগেই ব্যাখ্যা করেছেন, এখানে আর পুনরাবৃত্তি করবেন না।"
          },
          {
            "en": "Al-Qurtubi goes further in that direction. His gloss is qarannahum bihinna, We joined them with them. He quotes Yunus ibn Habib: the Arabs say zawwajtuhu imra'atan and tazawwajtu imra'atan, with no preposition, and tazawwajtu bi-mra'atin is not their speech. So the bi- in this verse, he says, means joining, as in 37:22, gather those who did wrong and their azwaj, that is, their companions. Al-Qurtubi then sets al-Farra' beside him: tazawwajtu bi-mra'atin is a usage in the dialect of Azd Shanu'a.",
            "bn": "কুরতুবী এই দিকে আরও এগিয়ে যান। তাঁর ব্যাখ্যা: কারান্নাহুম বিহিন্না, আমি তাদের ওদের সঙ্গে মিলিয়ে দিয়েছি। তিনি ইউনুস ইবন হাবীবের কথা উদ্ধৃত করেন। আরবরা বলে যাওয়াজতুহু ইমরাআতান, তাযাওয়াজতু ইমরাআতান, মাঝে কোনো অব্যয় ছাড়া। তাযাওয়াজতু বিমরাআতিন আরবদের ভাষা নয়। তাই এ আয়াতের 'বি' বোঝায় সঙ্গী করে দেওয়া, যেমন ৩৭:২২ আয়াতে: জালিমদের আর তাদের আযওয়াজকে একত্র করো, মানে তাদের সঙ্গীদের। এরপর কুরতুবী পাশে রাখেন ফাররার মত: তাযাওয়াজতু বিমরাআতিন আযদ শানূআ গোত্রের উপভাষায় প্রচলিত।"
          },
          {
            "en": "So the texts consulted here keep two readings side by side. Mujahid, through Ibn Kathir, gives the verb of marriage. Al-Qurtubi, through Yunus ibn Habib, reads joining and companionship, while recording, through al-Farra', the dialect that would allow the other. At-Tabari's pairing of what was single sits between them, and Ibn Kathir names both companions and wives. This article does not decide between them, and neither reading needs more than its own words to be understood.",
            "bn": "অর্থাৎ সংগৃহীত লেখাগুলোতে দুটি পাঠ পাশাপাশি রয়ে গেছে। ইবন কাসীরের মাধ্যমে মুজাহিদ দেন বিয়ের ক্রিয়া। কুরতুবী ইউনুস ইবন হাবীবের সূত্রে পড়েন মিলিয়ে দেওয়া আর সঙ্গী করা অর্থে, আবার ফাররার সূত্রে সেই উপভাষার কথাও লিখে রাখেন, যা অন্য পাঠের সুযোগ দেয়। তাবারীর ব্যাখ্যা, অর্থাৎ যা একা ছিল তাকে জোড়া মেলানো, এ দুয়ের মাঝামাঝি। ইবন কাসীর সঙ্গিনী আর স্ত্রী দুটোই বলেন। এ লেখা কোনো একটিকে বেছে নিচ্ছে না। প্রতিটি পাঠ তার নিজের শব্দেই বোঝা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Glosses on Hur and 'In",
          "bn": "হূর আর ঈনের ব্যাখ্যা"
        },
        "p": [
          {
            "en": "The commentators define the two descriptive words briefly. At-Tabari: hur is the plural of hawra', she in whose eye the white is intensely white and the dark of the eye intensely dark; 'in is the plural of 'ayna', she whose eyes are large, in beauty and breadth. The Muyassar renders the phrase as women, fair, wide-eyed and beautiful. As-Sa'di says of 'in: beautiful of eye, their white and their black both clear. Ibn Kathir and at-Tabari each say they have described the hur more fully elsewhere and will not repeat it here.",
            "bn": "মুফাসসিরগণ বিশেষণ দুটির সংক্ষিপ্ত সংজ্ঞা দেন। তাবারী বলেন, হূর হলো হাওরা শব্দের বহুবচন। হাওরা সেই নারী, যার চোখের সাদা অংশ খুব সাদা আর কালো অংশ খুব কালো। ঈন হলো আইনা শব্দের বহুবচন, যার চোখ বড়, সৌন্দর্যে ও প্রশস্ততায়। মুয়াসসার পুরো কথাটির অর্থ দেয়: উজ্জ্বল, ডাগর চোখের, সুন্দরী নারী। সা'দী ঈন সম্পর্কে বলেন: সুন্দর চোখের অধিকারিণী, যাদের চোখের সাদা ও কালো দুটোই স্বচ্ছ। ইবন কাসীর ও তাবারী দুজনেই বলেন, হূরদের বিস্তারিত বিবরণ তাঁরা অন্য জায়গায় দিয়েছেন, এখানে আর পুনরাবৃত্তি করবেন না।"
          },
          {
            "en": "As-Sa'di places the clause inside the whole description. Once there had been gathered for them, he says, delight of heart, spirit and body beyond what the mind can picture, food and drink and fine gatherings, there remained the enjoyment of women, without whom joy is not complete. So Allah mentioned that they have spouses who are the most perfect of women in qualities, in form and in character. The hur, in his words, are women who have joined outward beauty of form to excellent character, akhlaq fadila.",
            "bn": "সা'দী এই অংশটিকে পুরো বর্ণনার ভেতরে রেখে পড়েন। তিনি বলেন, তাদের জন্য যখন হৃদয়, আত্মা ও দেহের এমন নিয়ামত জড়ো হলো যা কল্পনাতেও আসে না, খাবার, পানীয়, সুন্দর মজলিস সবই হলো, তখন বাকি রইল নারীদের সাহচর্যের আনন্দ, যা ছাড়া আনন্দ পূর্ণ হয় না। তাই আল্লাহ জানালেন, তাদের জন্য আছে এমন জীবনসঙ্গিনী, যারা গুণে, গঠনে ও চরিত্রে নারীদের মধ্যে সবচেয়ে পরিপূর্ণ। তাঁর ভাষায় হূর সেই নারীরা, যারা বাইরের রূপের সৌন্দর্যের সঙ্গে উত্তম চরিত্র, আখলাকে ফাদিলা, একসঙ্গে ধারণ করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where These Texts Fall Silent",
          "bn": "যেখানে এই লেখাগুলো নীরব"
        },
        "p": [
          {
            "en": "Several questions readers bring to this verse are not taken up in the texts consulted for it. None of them discusses whether the hur are women created for Paradise or whether the believing women of this world are among them, and the fuller descriptions that at-Tabari and Ibn Kathir point back to were not consulted for this verse. At-Tabari mentions that the people of interpretation differed over the hur and that he gave his preferred view earlier. That earlier discussion is not before us, so this article reports the fact of the difference and nothing of its content.",
            "bn": "পাঠকেরা এ আয়াত নিয়ে যেসব প্রশ্ন নিয়ে আসেন, তার কয়েকটির আলোচনা এ আয়াতের জন্য সংগৃহীত লেখাগুলোতে নেই। হূররা কি জান্নাতের জন্য সৃষ্ট নারী, নাকি দুনিয়ার মুমিন নারীরাও তাদের মধ্যে আছেন, এ প্রশ্ন কোনো লেখাতেই আলোচিত হয়নি। তাবারী ও ইবন কাসীর যে বিস্তারিত বিবরণের দিকে ইঙ্গিত করেন, সেগুলোও এ আয়াতের জন্য সংগ্রহ করা হয়নি। তাবারী উল্লেখ করেন, হূর নিয়ে তাফসীরকারদের মধ্যে মতভেদ আছে, আর নিজের পছন্দের মত তিনি আগেই জানিয়েছেন। সেই আগের আলোচনা আমাদের সামনে নেই। তাই এ লেখা শুধু মতভেদ থাকার কথাটুকু জানাচ্ছে, তার বিষয়বস্তু নয়।"
          },
          {
            "en": "The verse speaks of the righteous in masculine forms, and at-Tabari's gloss names the pairing for the males among the muttaqin. None of the commentaries consulted for this verse speaks of the reward of the believing women, so this article says nothing about it here. Ibn Kathir carries two narrations on the reclining: one through Ibn Abi Hatim from al-Haytham ibn Malik at-Ta'i, ascribed to the Prophet ﷺ, and one from Thabit, introduced with it has reached us. Neither could be confirmed in the collections this article checks, so both are left out.",
            "bn": "আয়াতে মুত্তাকীদের কথা এসেছে পুরুষবাচক শব্দে, আর তাবারীও জোড়া মেলানোর কথাটি বলেছেন মুত্তাকীদের মধ্যে পুরুষদের বেলায়। এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর মুমিন নারীদের প্রতিদান নিয়ে কিছু বলেনি, তাই এ লেখাও এখানে সে বিষয়ে কিছু বলছে না। ইবন কাসীর হেলান দিয়ে বসা নিয়ে দুটি বর্ণনা এনেছেন। একটি ইবন আবী হাতিমের সূত্রে হাইসাম ইবন মালিক তাঈ থেকে, নবী ﷺ-এর বাণী হিসেবে। অন্যটি সাবিত থেকে, যার শুরু 'আমাদের কাছে পৌঁছেছে' কথাটি দিয়ে। এ লেখা যে হাদিসগ্রন্থগুলো মিলিয়ে দেখে, তার কোনোটিতেই এ দুটির একটিও নিশ্চিতভাবে পাওয়া যায়নি। তাই দুটিই বাদ রাখা হলো।"
          },
          {
            "en": "That leaves this verse, in these texts, without a sound hadith attached to it, and the article says so rather than filling the gap. The other verses that readers often set beside this verse, on the hur and on couches facing each other, are cited here only where a consulted commentary cites them: 37:44 by Ibn Kathir and the Muyassar's word, and 37:22 by al-Qurtubi. Anything further on the nature of the hur, or on their number, is not in the texts before us, and this article does not supply it from elsewhere.",
            "bn": "ফলে এই লেখাগুলোর ভিত্তিতে এ আয়াতের সঙ্গে যুক্ত কোনো সহীহ হাদিস পাওয়া গেল না। ফাঁকটা অন্য কিছু দিয়ে ভরাট না করে এ লেখা সে কথা সোজাসুজি জানিয়ে দিচ্ছে। হূর বা মুখোমুখি আসন নিয়ে আরও কিছু আয়াত পাঠকেরা প্রায়ই এর পাশে রাখেন। সেগুলোর মধ্যে এখানে কেবল সেগুলোই এসেছে, যেগুলো সংগৃহীত কোনো তাফসীরে উল্লেখ আছে। ৩৭:৪৪ এনেছেন ইবন কাসীর, আর মুয়াসসারের শব্দচয়নেও এর ছাপ আছে। ৩৭:২২ এনেছেন কুরতুবী। হূরদের প্রকৃতি বা সংখ্যা নিয়ে এর বেশি কিছু আমাদের সামনের লেখাগুলোতে নেই, আর এ লেখা অন্য কোথাও থেকে তা জুড়ে দিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Verb Is It?",
          "bn": "ক্রিয়াটি কার?"
        },
        "p": [
          {
            "en": "Read the verse's two verbs side by side. Muttaki'in describes what the people of the Garden do: they recline. Zawwajnahum is spoken by Allah in the first person plural: We paired them. The verses around it keep the same balance. In 52:18 they enjoy what their Lord has given them, and it is their Lord who protected them from the punishment of the blaze. In 52:19 they are told to eat and drink for what they used to do. Their deeds are named, and so is His giving.",
            "bn": "আয়াতের দুটি ক্রিয়াপদ পাশাপাশি রেখে পড়ুন। মুত্তাকিঈন বলে জান্নাতবাসীরা কী করছে: তারা হেলান দিয়ে বসে আছে। যাওয়াজনাহুম বলছেন আল্লাহ নিজে, বহুবচনে: আমি তাদের জুড়ে দিয়েছি। আশপাশের আয়াতগুলোতেও এই ভারসাম্য আছে। ৫২:১৮ আয়াতে তাদের রব তাদের যা দিয়েছেন, তারা তা উপভোগ করছে, আর জাহান্নামের আযাব থেকে তাদের বাঁচিয়েছেন তাদের রবই। ৫২:১৯ আয়াতে তাদের বলা হয়: তোমরা যে আমল করতে, তার বিনিময়ে খাও আর পান করো। তাদের আমলের কথাও আছে, তাঁর দানের কথাও আছে।"
          },
          {
            "en": "The abridged English Ibn Kathir, which treats 52:17 to 52:20 as a single passage, holds the same balance in a single sentence on 52:19: this is the just reward for your deeds, and surely all this is a favor from Allah and a reward from Him. On 52:18 he counts protection from the Fire as a bounty in itself, before anything else is added to it. The reclining and the pairing of 52:20 come after that. First comes rescue, then rest, then company.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৫২:১৭ থেকে ৫২:২০ পর্যন্ত এক অংশ হিসেবে ব্যাখ্যা করে। ৫২:১৯-এর আলোচনায় এক বাক্যেই সেখানে একই ভারসাম্য ধরা আছে: এ তোমাদের আমলের ন্যায্য প্রতিদান, আর নিশ্চয়ই এ সবই আল্লাহর অনুগ্রহ ও তাঁর পক্ষ থেকে পুরস্কার। ৫২:১৮-এর আলোচনায় তিনি জাহান্নাম থেকে রক্ষা পাওয়াকেই আলাদা নিয়ামত বলে গণ্য করেন, তার সঙ্গে অন্য কিছু যোগ হওয়ার আগেই। ৫২:২০ আয়াতের হেলান দিয়ে বসা আর জোড়া মেলানো আসে তার পরে। আগে উদ্ধার, তারপর বিশ্রাম, তারপর সাহচর্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Living Towards That Rest",
          "bn": "সেই বিশ্রামের পথে জীবন"
        },
        "p": [
          {
            "en": "The posture is the first thing the verse gives, and it says something about the life that comes before it. As-Sa'di's word for reclining is settledness: sitting with no need to rise. Much of life in this world is spent on the edge of the seat, ready to move, guarding against loss. The verse does not invite the reader to fill its scene with imagined detail, and the commentators themselves keep their glosses short. It asks for something plainer: to want that rest enough to live towards it.",
            "bn": "আয়াত সবার আগে দেয় বসার ভঙ্গি, আর তাতে আগের জীবন সম্পর্কেও কিছু কথা আছে। হেলান দিয়ে বসার জন্য সা'দীর শব্দ হলো স্থিরতা, এমন বসা যেখান থেকে ওঠার তাড়া নেই। দুনিয়ার জীবনের অনেকটাই কাটে আসনের কিনারায়, সবসময় নড়ার জন্য তৈরি, ক্ষতি ঠেকানোর পাহারায়। আয়াত পাঠককে কল্পনার রং দিয়ে দৃশ্যটা ভরাট করতে ডাকে না। মুফাসসিরগণ নিজেরাও তাঁদের ব্যাখ্যা ছোট রেখেছেন। আয়াত চায় আরও সাদামাটা একটা জিনিস: সেই বিশ্রামকে এতটা চাওয়া, যাতে জীবনটা তার দিকেই চলে।"
          },
          {
            "en": "And the rest is shared. The couches stand in rows, and some of the commentators turn them to face each other; the next verses show the people of the Garden talking together and remembering their fear among their families. The neighbouring verse, 52:21, adds that believers whose descendants followed them in faith will have those descendants joined to them, and it has its own reflection. Here the verse leaves a question: whose company do I hope to share then, and am I keeping it now in the gentle speech that as-Sa'di gives to theirs?",
            "bn": "আর সেই বিশ্রাম একার নয়। আসনগুলো সারিতে সাজানো, আর কোনো কোনো মুফাসসির সেগুলোকে মুখোমুখি করে দেন। পরের আয়াতগুলোতে জান্নাতবাসীরা একসঙ্গে কথা বলে, পরিবারের মাঝে কাটানো ভয়ের দিনগুলো মনে করে। পাশের আয়াত ৫২:২১ যোগ করে, যে মুমিনদের সন্তানরা ঈমান নিয়ে তাদের অনুসরণ করেছে, সেই সন্তানদের তাদের সঙ্গে মিলিয়ে দেওয়া হবে। সে আয়াতের আলোচনা আলাদা। এখানে আয়াত একটা প্রশ্ন রেখে যায়: সেদিন কাদের সঙ্গে বসতে চাই? আর সা'দী জান্নাতবাসীদের যে কোমল কথাবার্তার কথা বলেন, আজ তাদের সঙ্গে আমার কথায় কি সেই কোমলতা আছে?"
          }
        ]
      }
    ]
  },
  "52:21": {
    "sections": [
      {
        "h": {
          "en": "Between the Couches and the Fruit",
          "bn": "আসন আর ফলের মাঝখানে"
        },
        "p": [
          {
            "en": "Wa-lladhina amanu wa-ttaba'at-hum dhurriyyatuhum bi-iman: and those who believed, and whose offspring followed them in faith. Nineteen words in Arabic, with a scene of ease on either side. In 52:20 the people of the Garden recline on couches set in rows; in 52:22 they are given fruit and meat. Between the seat and the table comes the family. Alhaqna bihim dhurriyyatahum: We joined their offspring to them. As-Sa'di places the sentence with what surrounds it: this, he says, belongs to the completeness of the bliss of the people of the Garden.",
            "bn": "ওয়াল্লাযীনা আমানূ ওয়াত্তাবাআতহুম যুররিয়্যাতুহুম বিঈমান: আর যারা ঈমান এনেছে, আর যাদের সন্তানেরা ঈমান নিয়ে তাদের অনুসরণ করেছে। আরবিতে আয়াতটি ১৯ শব্দের, দুই পাশে আরামের দুটি দৃশ্য। ৫২:২০ আয়াতে জান্নাতবাসীরা সারি বাঁধা আসনে হেলান দিয়ে বসে। ৫২:২২ আয়াতে তাদের দেওয়া হয় ফল আর গোশত। বসা আর খাওয়ার মাঝখানে আসে পরিবার। আলহাকনা বিহিম যুররিয়্যাতাহুম: তাদের সন্তানদের আমি তাদের সঙ্গে মিলিয়ে দিলাম। সা'দী কথাটিকে তার চারপাশের সঙ্গেই রাখেন। তিনি বলেন, এ হলো জান্নাতবাসীদের নিয়ামত পূর্ণ হওয়ারই অংশ।"
          },
          {
            "en": "Al-Qurtubi quotes az-Zamakhshari counting the joys gathered here: happiness in themselves, being paired with the hur, the company of believing brothers, and their children and descendants brought together with them. Three statements follow in turn. Offspring are joined. Nothing is lessened of their deeds. Each person is pledged for what he earned. Most of the commentators read here call the first a favour or an honour, and they differ over who is meant. This page sets their answers side by side without choosing.",
            "bn": "কুরতুবী যামাখশারীর কথা আনেন, যিনি এখানে জমা হওয়া আনন্দগুলো গুনেছেন: নিজেদের সুখ, সঙ্গী হিসেবে হূর, মুমিন ভাইদের সাহচর্য, আর নিজের সন্তান ও বংশধরদের একসঙ্গে পাওয়া। আয়াতে পরপর তিনটি কথা। সন্তানদের মিলিয়ে দেওয়া হয়। তাদের আমল থেকে কিছু কমানো হয় না। প্রত্যেকে নিজের উপার্জনের কাছে বন্ধক। এখানে যে তাফসীরগুলো পড়া হয়েছে, তার বেশির ভাগই প্রথম কথাটিকে অনুগ্রহ বা সম্মান বলে। তবে ঠিক কাদের কথা বলা হচ্ছে, তা নিয়ে মত আলাদা। এ লেখা মতগুলো পাশাপাশি রাখে, কোনো একটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Fewer Deeds, the Same Rank",
          "bn": "আমল কম, মর্যাদা সমান"
        },
        "p": [
          {
            "en": "The first answer: these are offspring who believed, but whose deeds fell short of their parents'. At-Tabari reports from Sa'id ibn Jubayr that Ibn 'Abbas (RA) said: Allah raises the believer's offspring to his rank, though they were below him in deeds, so that his eye may be cooled by them. Then he recited this verse. Al-Muyassar gives the same sense. Ibn Kathir adds how it is done: the one whose deeds are lacking is raised through the one whose deeds are complete, and nothing is taken from the deeds or the rank of the second.",
            "bn": "প্রথম উত্তর: এরা সেই সন্তান, যারা ঈমান এনেছে, কিন্তু আমলে মা-বাবার সমান হতে পারেনি। তাবারী সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস (রাঃ)-এর কথা আনেন: আল্লাহ মুমিনের সন্তানদের তার মর্যাদায় তুলে দেন, আমলে তারা তার নিচে হলেও, যাতে তাদের পেয়ে তার চোখ জুড়ায়। এরপর তিনি এ আয়াত পড়েন। মুয়াসসারও একই অর্থ দেয়। কাজটা কীভাবে হয়, ইবন কাসীর তা যোগ করেন: যার আমল কম, তাকে তোলা হয় যার আমল পূর্ণ তার সূত্রে। আর তাতে দ্বিতীয়জনের আমল বা মর্যাদা থেকে কিছুই কমে না।"
          },
          {
            "en": "At-Tabari lists several sayings and prefers this answer. He spells it out: offspring who lived to reach faith, who believed in Allah and His Messenger, are placed with their parents in the Garden, in their ranks, though their deeds were shorter than their parents' deeds, as an honour to those parents. His reason is modest. This, he says, is the most prevalent of the verse's meanings, and he adds that the other sayings have their grounds too.",
            "bn": "তাবারী কয়েকটি মত উল্লেখ করে এটিকেই অগ্রাধিকার দেন। তিনি খুলে বলেন: যে সন্তানেরা ঈমান আনার বয়স পেয়েছে এবং আল্লাহ ও তাঁর রাসূলের উপর ঈমান এনেছে, জান্নাতে তাদের মা-বাবার সঙ্গে তাঁদের মর্যাদায় রাখা হয়, আমলে তাঁদের চেয়ে পিছিয়ে থাকলেও। এ হলো সেই মা-বাবার সম্মানে। কারণটাও তিনি সংযত ভাষায় বলেন। তাঁর মতে আয়াতের অর্থগুলোর মধ্যে এটিই সবচেয়ে প্রবল, তবে অন্য মতগুলোরও ভিত্তি আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Room for the Little Ones",
          "bn": "ছোটদেরও জায়গা আছে"
        },
        "p": [
          {
            "en": "Al-Baghawi opens with a reading that takes in children of every age. The followers are the small and the grown together: the grown through their own faith, the small through the faith of their parents. Their believing offspring are joined to them as an honour to the parents, so that their eyes are cooled, and he calls this Sa'id ibn Jubayr's narration from Ibn 'Abbas. As-Sa'di stands close by: he explains the followers as children attached by their parents' faith, then says it holds all the more for those who followed with their own.",
            "bn": "বাগাভী শুরু করেন এমন এক ব্যাখ্যা দিয়ে, যেখানে সব বয়সের সন্তান আছে। অনুসরণকারী বলতে ছোট-বড় সবাই: বড়রা নিজেদের ঈমানে, ছোটরা মা-বাবার ঈমানে। এই মুমিন সন্তানদের মিলিয়ে দেওয়া হয় মা-বাবার সম্মানে, যাতে তাঁদের চোখ জুড়ায়। বাগাভী একে বলেন ইবন আব্বাস (রাঃ) থেকে সাঈদ ইবন জুবাইরের বর্ণনা। সা'দীর কথাও এর কাছাকাছি। প্রথমে তিনি অনুসরণকারীদের ব্যাখ্যা করেন সেই সন্তান হিসেবে, যারা মা-বাবার ঈমানের সূত্রে তাঁদের সঙ্গে যুক্ত। তারপর বলেন, যারা নিজেদের ঈমান নিয়ে অনুসরণ করেছে, তাদের বেলায় কথাটা আরও বেশি খাটে।"
          },
          {
            "en": "Others divide the verse differently: the followers are grown children who believed, and the ones joined are the small, who had not reached the age of faith. Al-Baghawi gives this from ad-Dahhak and from al-'Awfi's narration from Ibn 'Abbas. Then he writes: Allah gathers for His believing servant his offspring in the Garden, as he used to love in this world that they should gather to him; He admits them by His favour and joins them to his rank through their father's deeds. So the small child has a place in both readings he sets out.",
            "bn": "অন্যরা আয়াতটি ভাগ করেন আরেকভাবে। অনুসরণকারীরা হলো বড় সন্তান, যারা ঈমান এনেছে। আর যাদের মিলিয়ে দেওয়া হয় তারা ছোট, ঈমানের বয়সে পৌঁছায়নি। বাগাভী এ মত আনেন দাহহাক থেকে, আর ইবন আব্বাস (রাঃ) থেকে আওফীর বর্ণনায়। তারপর তিনি লেখেন: আল্লাহ তাঁর মুমিন বান্দার জন্য জান্নাতে তার সন্তানদের একত্র করেন, যেমন দুনিয়ায় সে ভালোবাসত যে তারা তার কাছে জড়ো হোক। তিনি নিজের অনুগ্রহে তাদের জান্নাতে নেন, আর বাবার আমলের সূত্রে তার মর্যাদায় মিলিয়ে দেন। তাই তাঁর আনা দুটি ব্যাখ্যাতেই ছোট শিশুর জায়গা আছে।"
          },
          {
            "en": "At-Tabari keeps other arrangements beside these. Ibn Zayd speaks of children who lived to do their parents' deeds, and whose own little ones were then joined to them. 'Amir says the offspring entered the Garden through their fathers' deeds. Ibn Kathir holds that al-'Awfi's wording comes back to the first answer. Ibn 'Abbas himself is quoted for more than one of these, reason enough not to press a single answer on anyone.",
            "bn": "এগুলোর পাশে তাবারী আরও কয়েকটি বিন্যাস রাখেন। ইবন যায়দ বলেন সেই সন্তানদের কথা, যারা মা-বাবার মতো আমল করার বয়স পেয়েছে, তারপর তাদের নিজেদের ছোট শিশুদের তাদের সঙ্গে মিলিয়ে দেওয়া হয়েছে। আমির বলেন, সন্তানেরা জান্নাতে গেছে বাবাদের আমলের সূত্রে। আবার ইবন কাসীরের মতে আওফীর কথাটি প্রথম উত্তরেই ফিরে যায়। স্বয়ং ইবন আব্বাস (রাঃ) থেকেই একাধিক মত এসেছে। কারও উপর একটিমাত্র উত্তর চাপিয়ে না দেওয়ার জন্য এটুকু কারণই যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Faith Carries Them",
          "bn": "কার ঈমানের সূত্রে"
        },
        "p": [
          {
            "en": "Much of this rests on two small words, bi-iman, in faith. Al-Qurtubi quotes al-Mahdawi: the word dhurriyya falls on the small and the grown alike. If the small are meant here, the faith is their parents'; if the grown are meant, the faith is the children's own, since they are the ones who follow. The verse says only in faith, without saying whose, and so each of the readings above can stand on its wording.",
            "bn": "অনেক কিছু দাঁড়িয়ে আছে ছোট্ট একটি কথার উপর: বিঈমান, ঈমান নিয়ে। কুরতুবী মাহদাভীর কথা আনেন: যুররিয়্যা শব্দটি ছোট-বড় দুই রকম সন্তানকেই বোঝায়। এখানে ছোটরা উদ্দেশ্য হলে ঈমানটা তাদের মা-বাবার। আর বড়রা উদ্দেশ্য হলে ঈমানটা সন্তানদের নিজেদের, কারণ অনুসরণ তারাই করছে। আয়াত শুধু বলে ঈমান নিয়ে, কার ঈমান তা বলে না। তাই উপরের প্রতিটি ব্যাখ্যাই আয়াতের শব্দের উপর দাঁড়াতে পারে।"
          },
          {
            "en": "Al-Qurtubi carries wider answers too, again from Ibn 'Abbas. In one, those who believed are the Emigrants and the Helpers, and the offspring are the Successors. In another the lifting runs both ways: if the parents are higher in rank, Allah raises the children to them, and if the children are higher, He raises the parents to the children. Parents then come under the word dhurriyya, as in 36:41, where Allah says He carried their dhurriyya in the laden ship.",
            "bn": "কুরতুবী আরও প্রশস্ত উত্তরও আনেন, সেগুলোও ইবন আব্বাস (রাঃ) থেকে। একটিতে যারা ঈমান এনেছে তারা মুহাজির ও আনসার, আর সন্তান মানে তাবিঈগণ। আরেকটিতে তোলার কাজটা চলে দুই দিকেই। মা-বাবার মর্যাদা উঁচু হলে আল্লাহ সন্তানদের তাঁদের কাছে তোলেন, আর সন্তানদের মর্যাদা উঁচু হলে মা-বাবাকে তোলেন সন্তানদের কাছে। তখন মা-বাবাও যুররিয়্যা শব্দের ভেতরে পড়েন, যেমন ৩৬:৪১ আয়াতে আল্লাহ বলেন, তিনি তাদের যুররিয়্যাকে বোঝাই নৌকায় বহন করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Followed, or Made to Follow",
          "bn": "অনুসরণ করা, নাকি করানো"
        },
        "p": [
          {
            "en": "The verse has several established recitations. Most read wa-ttaba'at-hum, their offspring followed them. Abu 'Amr read wa-atba'nahum, We made their offspring follow them, and al-Qurtubi and al-Baghawi explain that this matches alhaqna, We joined, so that the wording runs in the same pattern. The two words for offspring are recited in the singular or the plural. At-Tabari, who lists the readings of Madinah, of Kufa and of Abu 'Amr, calls them well known, widespread and close in meaning: whichever of them a reciter reads, he is right.",
            "bn": "আয়াতটির একাধিক প্রতিষ্ঠিত কিরাআত আছে। বেশির ভাগ কারী পড়েন ওয়াত্তাবাআতহুম, তাদের সন্তানেরা তাদের অনুসরণ করেছে। আবু আমর পড়েছেন ওয়া আতবা'নাহুম, আমি তাদের সন্তানদের দিয়ে তাদের অনুসরণ করিয়েছি। কুরতুবী ও বাগাভী বলেন, এতে শব্দটি আলহাকনা, অর্থাৎ আমি মিলিয়ে দিলাম, এর সঙ্গে মেলে, আর পুরো বাক্য একই ধারায় চলে। সন্তান বোঝানো শব্দ দুটিও কোথাও একবচনে, কোথাও বহুবচনে পড়া হয়। তাবারী মদীনার, কুফার ও আবু আমরের কিরাআত উল্লেখ করে বলেন, এগুলো সুপরিচিত, বহুল প্রচলিত, অর্থেও কাছাকাছি। কারী যেটিই পড়ুন, ঠিক পড়েছেন।"
          },
          {
            "en": "Set together, the two verbs show one event from two sides. In one a son or daughter walks after a parent; in the other Allah does the bringing. That is this page's own observation, but believing parents may recognise it. You teach, you pray, you try to be worth following, and still you cannot place faith in another heart. Where children did follow, the second reading gives the thanks to Allah. Where they have not, neither reading turns a parent's sorrow into a charge.",
            "bn": "দুটি ক্রিয়া পাশাপাশি রাখলে একই ঘটনা দুই দিক থেকে দেখা যায়। একটিতে ছেলে বা মেয়ে মা-বাবার পেছনে হাঁটে। অন্যটিতে সেই পথে আনেন আল্লাহ। এটা এ লেখার নিজের কথা। তবে মুমিন মা-বাবা হয়তো নিজেদের অভিজ্ঞতা এতে চিনবেন। আপনি শেখান, দোয়া করেন, অনুসরণ করার মতো মানুষ হতে চান। তবু অন্যের অন্তরে ঈমান বসিয়ে দেওয়া আপনার হাতে নেই। সন্তান যেখানে অনুসরণ করেছে, দ্বিতীয় কিরাআত তার শুকরিয়া আল্লাহর দিকে ফেরায়। আর যেখানে করেনি, কোনো কিরাআতই মা-বাবার কষ্টকে অভিযোগ বানায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Taken to Pay for It",
          "bn": "কারও ভাগ না কেটে"
        },
        "p": [
          {
            "en": "Wa-ma alatnahum min 'amalihim min shay': and We have not lessened them anything of their deeds. Alt, at-Tabari says, is shortfall, giving less than what is due. Al-Qurtubi and al-Baghawi note that Ibn Kathir, the reciter and not the commentator, read alitnahum, and the rest alatnahum. In at-Tabari, Ibn 'Abbas glosses it as We did not lessen them; Qatadah and ad-Dahhak say, We did not wrong them.",
            "bn": "ওয়া মা আলাতনাহুম মিন আমালিহিম মিন শাই: আর তাদের আমল থেকে আমি কিছুই কমাইনি। তাবারী বলেন, আলত মানে ঘাটতি, পাওনার চেয়ে কম দেওয়া। কুরতুবী ও বাগাভী জানান, ইবন কাসীর পড়েছেন আলিতনাহুম, বাকিরা আলাতনাহুম। এই ইবন কাসীর কারী, তাফসীরকার নন। তাবারীতে ইবন আব্বাস (রাঃ)-এর ব্যাখ্যা: আমি তাদের কম দিইনি। কাতাদা ও দাহহাক বলেন: আমি তাদের উপর জুলুম করিনি।"
          },
          {
            "en": "Lessened whom? The parents, most answer. Mujahid says nothing was cut from the fathers for the sons, and at-Tabari explains that the parents were paid in full, and their children raised to them as a favour. Al-Qurtubi takes in both sides: the children are not given less because their lives were short, and the parents lose nothing by being joined with them. Ibn Zayd is briefest: Allah did not take the work of the grown to repay the small, but admitted them by His mercy.",
            "bn": "কাদের কমানো হয়নি? বেশির ভাগের উত্তর: মা-বাবার। মুজাহিদ বলেন, সন্তানদের জন্য বাবাদের থেকে কিছু কাটা হয়নি। তাবারী বুঝিয়ে বলেন, মা-বাবার প্রতিদান পুরোটাই দেওয়া হয়েছে, আর সন্তানদের তাঁদের কাছে তোলা হয়েছে অনুগ্রহ করে। কুরতুবী দুই পক্ষকেই ধরেন: জীবন ছোট ছিল বলে সন্তানদের কম দেওয়া হয়নি, আর সন্তানদের সঙ্গে মেলানোর কারণে মা-বাবারও কিছু কমেনি। সবচেয়ে সংক্ষেপে বলেন ইবন যায়দ। ছোটদের প্রতিদান দিতে আল্লাহ বড়দের আমল কেটে নেননি, ছোটদের জান্নাতে নিয়েছেন নিজের রহমতে।"
          }
        ]
      },
      {
        "h": {
          "en": "After the Gift, a Rule",
          "bn": "দানের পরে এক নিয়ম"
        },
        "p": [
          {
            "en": "The verse closes with a sentence of another kind: kullu-mri'in bima kasaba rahin, each person is pledged for what he earned. Ibn Kathir explains the turn. First came the station of favour, children raised to their parents' place without deeds that called for it. Now comes the station of justice: Allah holds no one to account for another's sin, whether father or son. The word pledged is opened in the reflection on 74:38, and the burden no one else carries in the one on 6:164.",
            "bn": "আয়াত শেষ হয় অন্য ধরনের এক বাক্যে: কুল্লুমরিইন বিমা কাসাবা রাহীন, প্রত্যেকে নিজের উপার্জনের কাছে বন্ধক। ইবন কাসীর এই মোড় বুঝিয়ে দেন। আগে এসেছে অনুগ্রহের কথা: এমন আমল না থাকলেও সন্তানদের মা-বাবার জায়গায় তোলা হয়েছে। এবার আসে ন্যায়বিচারের কথা: একজনের গুনাহের জন্য আল্লাহ আরেকজনকে ধরেন না, বাবা হোক বা ছেলে। বন্ধক শব্দের ভেতরের ছবিটা আছে ৭৪:৩৮ আয়াতের আলোচনায়, আর যে বোঝা অন্য কেউ বয় না তার কথা ৬:১৬৪ আয়াতের আলোচনায়।"
          },
          {
            "en": "As-Sa'di names a mistake the sentence prevents. Someone might suppose that the people of the Fire are treated the same way, with their children joined to them there. So the verse tells us that the two homes do not share one rule: the Fire is the home of justice, and by His justice He punishes no one except for a sin. As for who is pledged, al-Qurtubi gives two answers: the people of the Fire, or every human being. Al-Baghawi has the first from Muqatil, who sets the believer apart by 74:38 and 74:39.",
            "bn": "এ বাক্য কোন ভুল ঠেকায়, সা'দী তা বলে দেন। কেউ ভাবতে পারে, জাহান্নামবাসীদের বেলাতেও বুঝি একই নিয়ম, তাদের সন্তানদেরও সেখানে তাদের সঙ্গে মিলিয়ে দেওয়া হবে। তাই আয়াত জানিয়ে দেয়, দুই ঘরের নিয়ম এক নয়। জাহান্নাম ন্যায়বিচারের ঘর, আর আল্লাহর ন্যায়বিচারেরই অংশ যে গুনাহ ছাড়া তিনি কাউকে শাস্তি দেন না। বন্ধক কে, এ প্রশ্নে কুরতুবী দুটি উত্তর দেন: জাহান্নামবাসীরা, অথবা প্রত্যেক মানুষ। প্রথমটি বাগাভী আনেন মুকাতিল থেকে, যিনি ৭৪:৩৮ ও ৭৪:৩৯ আয়াত দিয়ে মুমিনকে আলাদা রাখেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What a Child Sends Up",
          "bn": "সন্তান যা উপরে পাঠায়"
        },
        "p": [
          {
            "en": "Allah's favour to children came through the blessing of their parents' deeds, Ibn Kathir says; His favour to parents comes through the blessing of their children's prayer. He brings a narration for it from Ahmad, and Sunan Ibn Majah (3660) has one close to it from the Prophet ﷺ, through Abu Hurayrah (RA). In short, it tells of a man raised in rank in the Garden because his child asked forgiveness for him. Ibn Majah gives it no grading, so only the gist is given here. It is a general narration, which Ibn Kathir sets beside this verse.",
            "bn": "ইবন কাসীর বলেন, মা-বাবার আমলের বরকতে সন্তানের প্রতি আল্লাহর অনুগ্রহ, আর সন্তানের দোয়ার বরকতে মা-বাবার প্রতি তাঁর অনুগ্রহ। এর জন্য তিনি আহমাদ থেকে একটি হাদীস আনেন। সুনান ইবন মাজাহতেও (৩৬৬০) এর কাছাকাছি একটি হাদীস আছে, আবু হুরায়রা (রাঃ)-এর সূত্রে নবী ﷺ থেকে। সংক্ষেপে তাতে এমন এক ব্যক্তির কথা আছে, সন্তান তার জন্য ক্ষমা চেয়েছে বলে জান্নাতে যার মর্যাদা উঁচু করা হয়। ইবন মাজাহ এর কোনো মান উল্লেখ করেননি, তাই এখানে শুধু সারকথা দেওয়া হলো। হাদীসটি সাধারণ, এ আয়াতের পাশে একে রেখেছেন ইবন কাসীর।"
          },
          {
            "en": "Beside it he places the hadith in Sahih Muslim (1631) on what continues after a person dies, a righteous child's prayer among the three; its wording is given in the reflection on 2:128. A report he relays from at-Tabarani, on someone in the Garden asking after his family, is given only as what its narrator thinks is from the Prophet ﷺ; Sa'id ibn Jubayr's own telling is in the reflection on 40:8. None of these commentaries names an occasion for the verse.",
            "bn": "এর পাশে তিনি রাখেন সহীহ মুসলিমের (১৬৩১) সেই হাদীস, যেখানে মৃত্যুর পরেও চলতে থাকা তিনটি জিনিসের একটি হলো নেক সন্তানের দোয়া। তার পুরো পাঠ আছে ২:১২৮ আয়াতের আলোচনায়। তাবারানী থেকেও তিনি একটি বর্ণনা আনেন, জান্নাতে কারও নিজের পরিবারের খোঁজ নেওয়া নিয়ে। বর্ণনাকারী শুধু বলেন, তাঁর ধারণা এটি নবী ﷺ থেকে। সাঈদ ইবন জুবাইরের নিজের বর্ণনাটি আছে ৪০:৮ আয়াতের আলোচনায়। আয়াতটি কোন ঘটনায় নাযিল হয়েছে, এ তাফসীরগুলোর কোনোটিই তা বলে না।"
          },
          {
            "en": "And whose words are those quoted earlier from Ibn 'Abbas? Sufyan ath-Thawri and Shu'ba carry them as his own. Al-Baghawi, through his own chain, and al-Bazzar, in Ibn Kathir, relay such a report from the Prophet ﷺ, though al-Bazzar notes that ath-Thawri stops at Ibn 'Abbas. An-Nahhas, in al-Qurtubi, argues that it must go back to the Prophet ﷺ, since Ibn 'Abbas would not say on his own what Allah will do. Both forms are reported here, with no grading.",
            "bn": "আর শুরুতে ইবন আব্বাস (রাঃ)-এর যে কথা এসেছে, তা আসলে কার? সুফিয়ান সাওরী ও শু'বা একে তাঁর নিজের কথা হিসেবেই বর্ণনা করেন। বাগাভী নিজের সনদে, আর ইবন কাসীরের উদ্ধৃতিতে বাযযার, এমন বর্ণনা আনেন নবী ﷺ থেকে। তবে বাযযার জানিয়ে দেন, সাওরীর বর্ণনা ইবন আব্বাস পর্যন্ত গিয়েই থামে। কুরতুবীর উদ্ধৃতিতে নাহহাসের যুক্তি, কথাটি নবী ﷺ থেকেই হতে হবে, কারণ আল্লাহ কী করবেন তা ইবন আব্বাস নিজে থেকে বলতেন না। দুটি রূপই এখানে জানানো হলো, কোনো মান উল্লেখ না করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Left With the One Who Knows",
          "bn": "যিনি জানেন, তাঁর হাতে"
        },
        "p": [
          {
            "en": "If you have buried a child, someone may already have read this verse to you. It speaks of gathering, and of a Giver who takes nothing from anyone to bring it about. Its commentators speak of eyes that find rest, and they kept the little ones in view. This page cannot tell you more about your child than Allah has told us, and it will not pretend to. Read the verse as slowly as you need. Weep, and let nobody hurry you or explain your loss to you.",
            "bn": "আপনি যদি সন্তানকে কবরে রেখে এসে থাকেন, কেউ হয়তো এ আয়াত আপনাকে আগেই শুনিয়েছেন। আয়াত বলে একত্র হওয়ার কথা। বলে এমন এক দাতার কথা, যিনি তা করতে কারও কিছু কমান না। তাফসীরকারেরা বলেন চোখ জুড়ানোর কথা, আর ছোটদেরও তাঁরা মনে রেখেছেন। আপনার নিজের সন্তান সম্পর্কে আল্লাহ যা জানিয়েছেন, তার বেশি কিছু এ লেখা বলতে পারে না, বলার ভানও করবে না। যত ধীরে দরকার, তত ধীরে আয়াতটি পড়ুন। কাঁদুন। কেউ যেন আপনাকে তাড়া না দেয়, আপনার হারানোর ব্যাখ্যাও না শোনায়।"
          },
          {
            "en": "Others come to this verse from a family of another faith, or love a grown child who has left the faith they were raised in. The verse says what Allah gives to those it describes. It does not name your mother, your father or your child, or say how the story of anyone you love will end. It licenses nothing against any living person or community, and nobody may use it to tell a family where their dead are. The reflection on 13:23 speaks to homes where faith is not shared.",
            "bn": "কারও পরিবার অন্য ধর্মের। কারও বড় সন্তান ছেড়ে গেছে সেই ঈমান, যার মধ্যে সে বড় হয়েছিল, অথচ মা-বাবার ভালোবাসা কমেনি। তাঁরাও এ আয়াত পড়েন। আয়াত যাদের বর্ণনা দেয়, আল্লাহ তাদের কী দেবেন সেটুকুই বলে। আপনার মা, বাবা বা সন্তানের নাম এতে নেই। আপনার প্রিয় কারও জীবনের শেষ কেমন হবে, তা-ও বলা নেই। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। কোনো পরিবারকে তাদের মৃতরা কোথায় আছে তা শোনাতে কেউ একে ব্যবহার করতে পারে না। যে ঘরে সবার বিশ্বাস এক নয়, তার কথা আছে ১৩:২৩ আয়াতের আলোচনায়।"
          },
          {
            "en": "What stays in our hands is small and near. The offspring in this verse followed, so someone was walking ahead of them. This week, let the young ones at home see you pray without being called to watch. Pray for a parent or teacher who once walked ahead of you. Lift somebody who has fallen behind, and do not let them feel the cost. And look after your own deeds, because the verse's last words are about each person alone.",
            "bn": "আমাদের হাতে যা থাকে তা ছোট, আর কাছেই। এ আয়াতের সন্তানেরা অনুসরণ করেছে, তার মানে কেউ তাদের আগে আগে হাঁটছিল। এ সপ্তাহে ঘরের ছোটরা আপনাকে নামায পড়তে দেখুক, দেখার জন্য ডাকতে হবে না। যে মা, বাবা বা শিক্ষক একদিন আপনার আগে হেঁটেছেন, তাঁর জন্য দোয়া করুন। পিছিয়ে পড়া কাউকে টেনে তুলুন, আর এতে আপনার কী গেল তা তাকে বুঝতে দেবেন না। আর নিজের আমলের যত্ন নিন, কারণ আয়াতের শেষ কথা প্রত্যেক মানুষকে নিয়ে, আলাদা আলাদা করে।"
          }
        ]
      }
    ]
  },
  "52:23": {
    "sections": [
      {
        "h": {
          "en": "Eight Words at the Table",
          "bn": "দস্তরখানে আটটি শব্দ"
        },
        "p": [
          {
            "en": "The passage that opens at 52:17 describes the people of the Garden one gift at a time. In 52:19 they are told to eat and drink at ease, in 52:20 they recline on couches set in rows, and in 52:22 Allah supplies them with fruit and with meat of whatever they desire. Verse 52:23 stays at that table: yatanaza'una fiha ka'san la laghwun fiha wa la ta'thim, there they pass a cup among themselves, in which there is no idle talk and no sin. In Arabic the whole verse is eight words.",
            "bn": "৫২:১৭ থেকে যে অংশ শুরু হয়েছে, তা জান্নাতবাসীদের ছবি আঁকে একটার পর একটা দান দিয়ে। ৫২:১৯ আয়াতে তাদের বলা হয়, তৃপ্তির সঙ্গে খাও আর পান কর। ৫২:২০ আয়াতে তারা সারি করে সাজানো আসনে হেলান দিয়ে বসে। ৫২:২২ আয়াতে আল্লাহ তাদের দেন ফলমূল আর মনের চাহিদামতো গোশত। ৫২:২৩ আয়াত সেই দস্তরখানেই থেকে যায়: ইয়াতানাযা'উনা ফীহা কা'সান লা লাগউন ফীহা ওয়া লা তা'সীম। সেখানে তারা পরস্পরের মধ্যে একটি পানপাত্র আদান-প্রদান করবে, যাতে না আছে কোনো বেহুদা কথা, না কোনো গুনাহ। আরবিতে গোটা আয়াত মাত্র আটটি শব্দ।"
          },
          {
            "en": "Three of those words show the cup changing hands; the other five name what is absent from it. The commentaries fetched for the verse are short, yet they part ways in useful places: on what the verb pictures, on what a ka's is, on whether the second fiha means the cup or the Garden, on the meaning of laghw and of ta'thim, and on how the two nouns are recited. Each difference is kept as a difference here. The next verse, 52:24, turns to those who serve them and is treated on its own page.",
            "bn": "এর তিনটি শব্দে দেখা যায় পাত্র হাতবদল হচ্ছে, বাকি পাঁচটি শব্দ জানায় সেখানে কী নেই। এ আয়াতের যেসব তাফসীর সংগ্রহ করা হয়েছে, সেগুলো ছোট। তবু কয়েকটি জায়গায় তাদের পথ আলাদা হয়ে গেছে, আর সেই জায়গাগুলোই কাজের। ক্রিয়াটি কোন ছবি আঁকে, কা'স জিনিসটা কী, দ্বিতীয় ফীহা পাত্রকে বোঝায় নাকি জান্নাতকে, লাগও আর তা'সীমের অর্থ কী, আর শব্দ দুটি কীভাবে তিলাওয়াত হয়। প্রতিটি মতভেদ এখানে মতভেদ হিসেবেই রাখা হলো। পরের আয়াত ৫২:২৪ তাদের সেবকদের কথা বলে, সে আলোচনা তার নিজের পাতায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Handing and Taking in Turn",
          "bn": "পালা করে দেওয়া-নেওয়া"
        },
        "p": [
          {
            "en": "Yatanaza'una is a verb of shared action, in which each person both gives and receives. At-Tabari explains it with two phrases: yata'atawna, they hand one another the cup of drink, and yatadawalunaha baynahum, they pass it round among themselves. He supports the usage with a line of the poet al-Akhtal, who speaks of passing good, cool wine back and forth with a companion as the cocks crowed and the night traveller's halt drew near. Al-Baghawi glosses the verb with two near synonyms of his own: yata'atawna wa yatanawaluna, they hand it over and they take it.",
            "bn": "ইয়াতানাযা'উনা এমন এক ক্রিয়া, যেখানে কাজটা যৌথ। প্রত্যেকে দেয়ও, নেয়ও। তাবারী একে খুলে বলেন দুটি কথায়: ইয়াতা'আতাওনা, তারা একে অপরের হাতে পানীয়ের পাত্র তুলে দেয়, আর ইয়াতাদাওয়ালূনাহা বাইনাহুম, নিজেদের মাঝে তা ঘুরিয়ে দেয়। এ ব্যবহারের পক্ষে তিনি কবি আখতালের একটি পঙক্তি আনেন। সেখানে কবি বলেন, মোরগ ডেকে উঠেছে, রাতের পথিকের থামার সময় হয়ে এসেছে, আর এক সঙ্গীর সঙ্গে তিনি উত্তম ঠান্ডা শরাব পালা করে দেওয়া-নেওয়া করছিলেন। বাগাভীও প্রায় সমার্থক দুটি শব্দে অর্থ দেন: ইয়াতা'আতাওনা ওয়া ইয়াতানাওয়ালূনা, তারা হাতে তুলে দেয়, আর হাত থেকে নেয়।"
          },
          {
            "en": "Al-Qurtubi says that some of them take the cup from others, and he names who is at the table: the believer, his spouses and his servants in the Garden. Alongside al-Akhtal he cites a line of Imru' al-Qays in which the same verb is used of conversation, tanaza'na al-hadith, we passed the talk between us. As-Sa'di pictures cups of rahiq and of wine going round, and the people of the Garden handing them to one another. The Muyassar says one of them passes it to his companion, so that their joy may be complete. None of these texts reads the verb here as a quarrel.",
            "bn": "কুরতুবী বলেন, তাদের কেউ কেউ অন্যের হাত থেকে পাত্র নেয়। দস্তরখানে কারা আছে, তাও তিনি বলে দেন: মুমিন নিজে, তার স্ত্রীরা আর জান্নাতে তার সেবকেরা। আখতালের পাশাপাশি তিনি ইমরুল কায়সের একটি পঙক্তি আনেন, যেখানে একই ক্রিয়া এসেছে কথাবার্তার বেলায়: তানাযা'নাল হাদীস, আমরা পরস্পর কথা চালাচালি করলাম। সা'দীর ছবিতে রাহীক আর শরাবের পাত্র ঘুরছে, আর জান্নাতবাসীরা সেগুলো একে অপরের হাতে দিচ্ছে। মুয়াসসার বলে, একজন তার সঙ্গীর হাতে তুলে দেয়, যাতে তাদের আনন্দ পূর্ণ হয়। এসব লেখার কোনোটিই এখানে ক্রিয়াটিকে ঝগড়া অর্থে পড়েনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Full, or Not a Ka's",
          "bn": "ভরা না হলে কা'স নয়"
        },
        "p": [
          {
            "en": "What is in the cup? Ibn Kathir says they hand one another a cup, meaning of wine, and names ad-Dahhak for that gloss. The Muyassar also says a cup of wine, and as-Sa'di speaks of cups of rahiq and of wine. Al-Qurtubi defines the word itself: a ka's is the vessel of wine, and any vessel filled with a drink or with something else; once it is empty, it is no longer called a ka's. On his account the noun already holds the picture of a full cup.",
            "bn": "পাত্রে কী আছে? ইবন কাসীর বলেন, তারা একে অপরের হাতে একটি পাত্র তুলে দেয়, মানে শরাবের পাত্র, আর এ ব্যাখ্যা তিনি দাহহাকের নামে দেন। মুয়াসসারও বলে শরাবের পাত্র, সা'দী বলেন রাহীক আর শরাবের পাত্রের কথা। কুরতুবী শব্দটিরই সংজ্ঞা দেন। কা'স হলো শরাবের পাত্র, আর পানীয় বা অন্য কিছুতে ভরা যেকোনো পাত্র। খালি হয়ে গেলে তাকে আর কা'স বলা হয় না। তাঁর ব্যাখ্যা অনুযায়ী শব্দটির ভেতরেই একটি ভরা পাত্রের ছবি রয়ে গেছে।"
          },
          {
            "en": "Al-Qurtubi notes that he has treated the verb and the word ka's before, in as-Saffat. Ibn Kathir points to that surah too. The wine of the Hereafter, he says, is described in 37:46 and 37:47, white and delicious to those who drink, with no ghawl in it and no loss of their senses from it, and in 56:19, where they suffer no headache from it and no intoxication. The present verse adds a description of its own to those two: a cup that brings with it neither laghw nor ta'thim.",
            "bn": "কুরতুবী জানান, ক্রিয়াটি আর কা'স শব্দ নিয়ে তিনি আগেই সূরা সাফফাতে আলোচনা করেছেন। ইবন কাসীরও সেই সূরার দিকে ইশারা করেন। তাঁর কথায়, আখিরাতের শরাবের বর্ণনা এসেছে ৩৭:৪৬ ও ৩৭:৪৭ আয়াতে: সাদা, পানকারীদের জন্য সুস্বাদু, তাতে কোনো গাওল নেই, তা পান করে তারা হুঁশও হারায় না। আরও এসেছে ৫৬:১৯ আয়াতে: তাতে তাদের মাথা ধরে না, তারা মাতালও হয় না। আমাদের আয়াত এ দুই বর্ণনার সঙ্গে নিজের একটি কথা যোগ করে: এমন পাত্র, যার সঙ্গে আসে না কোনো লাগও, কোনো তা'সীমও না।"
          }
        ]
      },
      {
        "h": {
          "en": "In the Cup, or the Garden?",
          "bn": "পাত্রে, নাকি জান্নাতে?"
        },
        "p": [
          {
            "en": "The verse uses fiha twice. The first, in yatanaza'una fiha, sets the exchange in the Garden, as the Muyassar makes explicit: they hand one another, in the Garden, a cup. The second, in la laghwun fiha, could look back to the cup or to the Garden, and here the texts divide. At-Tabari opens his gloss with no falsehood in the Garden, but then states that the pronoun refers to the ka's: its people have no idle talk and no sin over it, because of the drink it holds.",
            "bn": "আয়াতে ফীহা এসেছে দুবার। প্রথমটি, ইয়াতানাযা'উনা ফীহা, আদান-প্রদানের জায়গা হিসেবে জান্নাতকে দেখায়। মুয়াসসার কথাটা খোলাখুলিই বলে: জান্নাতে তারা একে অপরকে একটি পাত্র তুলে দেয়। দ্বিতীয়টি, লা লাগউন ফীহা, পেছনের পাত্রকেও বোঝাতে পারে, জান্নাতকেও। এখানেই লেখাগুলো ভাগ হয়ে যায়। তাবারী শুরু করেন 'জান্নাতে কোনো বাতিল নেই' বলে। কিন্তু তারপরই স্পষ্ট করেন, সর্বনামটি কা'সের দিকে ফিরেছে। অর্থাৎ পাত্রে যে পানীয় আছে, তার কারণে সেখানকার মানুষদের মাঝে কোনো বেহুদা কথা নেই, গুনাহও নেই।"
          },
          {
            "en": "Al-Qurtubi gives both. His first reading is in the cup: no idle talk passes between them, and nothing sinful. Then, under qila, it is said, he records the other: no idle talk in the Garden. As-Sa'di takes the Garden reading without mentioning the cup: there is no idle speech in the Garden. Ibn Kathir's wording leans towards the cup, since he says they do not speak, on account of it, with idle words. None of these commentators argues against the other reading, and this article does not choose between them.",
            "bn": "কুরতুবী দুটোই দেন। তাঁর প্রথম ব্যাখ্যা: পাত্রে, অর্থাৎ তাদের মাঝে কোনো বেহুদা কথা চলে না, গুনাহর কিছুও না। তারপর 'কীলা', অর্থাৎ 'বলা হয়েছে', এ শব্দের অধীনে তিনি অন্য মতটি আনেন: জান্নাতে কোনো বেহুদা কথা নেই। সা'দী পাত্রের কথা না তুলে জান্নাতের ব্যাখ্যাই নেন: জান্নাতে কোনো লাগও কথা নেই। ইবন কাসীরের ভাষা পাত্রের দিকে ঝুঁকে আছে, কারণ তিনি বলেন, এর কারণে তারা অর্থহীন কথা বলে না। এই তাফসীরকারদের কেউ অন্য মতের বিরুদ্ধে যুক্তি দেননি। এ লেখাও দুটির মধ্যে কোনোটিকে বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Falsehood, Excess and Abuse",
          "bn": "বাতিল, বাড়তি আর গালমন্দ"
        },
        "p": [
          {
            "en": "Laghw draws the most glosses. Ibn 'Abbas, in the chain at-Tabari gives and again in Ibn Kathir, says laghw is batil, falsehood. Qatada says the same in at-Tabari's two chains from him, and adds a reason: falsehood belonged to this world, where it came with Shaytan; in the Garden there is none. Al-Baghawi also reports the falsehood gloss from Qatada. Mujahid, in at-Tabari and in Ibn Kathir, puts it as something done between people: la yastabbuna, they do not revile one another.",
            "bn": "লাগও শব্দের ব্যাখ্যা এসেছে সবচেয়ে বেশি। তাবারীর দেওয়া সনদে, আবার ইবন কাসীরেও, ইবন আব্বাস (রাঃ) বলেন, লাগও মানে বাতিল, অর্থাৎ অসার মিথ্যা কথা। তাবারীতে কাতাদার দুটি সনদেও একই কথা, সঙ্গে একটা কারণও। বাতিল ছিল দুনিয়ার জিনিস, সেখানে তা আসত শয়তানের হাত ধরে। জান্নাতে তার কোনো জায়গা নেই। বাগাভীও কাতাদা থেকে বাতিলের এই ব্যাখ্যা বর্ণনা করেন। তাবারী আর ইবন কাসীর মুজাহিদ থেকে আনেন মানুষের পারস্পরিক আচরণের দিকটা: লা ইয়াসতাব্বূন, তারা একে অপরকে গালি দেয় না।"
          },
          {
            "en": "Al-Baghawi gathers further glosses. Muqatil bin Hayyan says there is no fudul in it, no superfluous talk. Sa'id bin al-Musayyib says there is no rafath, no obscene speech. Ibn Zayd says there is no reviling in it and no quarrelling. Al-Qutaybi gives a cause: their minds do not leave them, so they do not fall into idle and obscene talk. Ibn Kathir's own gloss runs close to that: laghi speech is hadhayan, raving, of the kind drinkers among the people of this world utter.",
            "bn": "বাগাভী আরও কয়েকটি ব্যাখ্যা একত্র করেন। মুকাতিল ইবন হাইয়ান বলেন, তাতে কোনো ফুযূল নেই, মানে বাড়তি অপ্রয়োজনীয় কথা নেই। সাঈদ ইবনুল মুসাইয়্যিব বলেন, তাতে রাফাস নেই, অশ্লীল কথা নেই। ইবন যায়দ বলেন, সেখানে গালাগালি নেই, ঝগড়াও নেই। কুতাইবী কারণ দেখান: তাদের বুদ্ধি লোপ পায় না, তাই তারা অর্থহীন বা অশ্লীল কথায় জড়ায় না। ইবন কাসীরের নিজের ব্যাখ্যাও এর কাছাকাছি। তাঁর মতে লাগও কথা মানে হাযায়ান, অর্থাৎ প্রলাপ, যেমনটা দুনিয়ার শরাবপায়ীরা বকে থাকে।"
          },
          {
            "en": "As-Sa'di gives the widest definition: laghw is speech in which there is no benefit. None of these commentators argues against another, and they do not rank the glosses. Read side by side, they name different sides of one loss. Falsehood, superfluous words, reviling, quarrelling, obscenity and the raving of a clouded mind all leave a gathering poorer than it was, and the verse, as they explain it, removes every one of them from the cup that goes round.",
            "bn": "সবচেয়ে প্রশস্ত সংজ্ঞা দেন সা'দী: লাগও হলো এমন কথা, যাতে কোনো উপকার নেই। এই তাফসীরকারদের কেউ অন্যের বিরুদ্ধে যুক্তি দেননি, কোনো ব্যাখ্যাকে আগে-পরেও সাজাননি। পাশাপাশি পড়লে মনে হয়, তাঁরা একই ক্ষতির ভিন্ন ভিন্ন দিকের নাম বলছেন। মিথ্যা, বাড়তি কথা, গালাগালি, ঝগড়া, অশ্লীলতা আর ঘোলাটে মাথার প্রলাপ, এর প্রতিটিই একটি মজলিসকে আগের চেয়ে গরিব করে দিয়ে যায়। তাঁদের ব্যাখ্যায় আয়াতটি ঘুরে চলা পাত্র থেকে এর সবকটিকেই সরিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Lying, or Being Made Sinful",
          "bn": "মিথ্যা, নাকি গুনাহগার হওয়া"
        },
        "p": [
          {
            "en": "Ta'thim draws two kinds of answer. One reads it as a kind of speech. Ibn 'Abbas, in at-Tabari's chain and in Ibn Kathir and al-Qurtubi, says ta'thim is kadhib, lying. Al-Qurtubi adds ad-Dahhak: there is no lying among them, one to another. Ibn Kathir glosses the sinful element as fuhsh, foul talk, again of the kind this world's drinkers utter. The Muyassar joins speech and sin in one phrase: there is no talk in which there is sin or disobedience.",
            "bn": "তা'সীম শব্দের উত্তর এসেছে দুই রকম। একদল একে কথার একটি ধরন হিসেবে পড়েন। তাবারীর সনদে, ইবন কাসীরে আর কুরতুবীতে ইবন আব্বাস (রাঃ) বলেন, তা'সীম মানে কাযিব, মিথ্যা। কুরতুবী দাহহাকের কথাও আনেন: তাদের মাঝে একে অপরের সঙ্গে কোনো মিথ্যার কারবার নেই। ইবন কাসীর গুনাহর অংশটির ব্যাখ্যা দেন ফুহশ দিয়ে, অর্থাৎ নোংরা কথা, এখানেও দুনিয়ার শরাবপায়ীদের মুখের মতো। মুয়াসসার কথা আর গুনাহকে এক বাক্যে জুড়ে দেয়: সেখানে এমন কোনো কথা নেই, যাতে গুনাহ বা নাফরমানি আছে।"
          },
          {
            "en": "The other reads it as an act and its effect. At-Tabari explains it as no deed there that makes its doer sinful, and records the lying gloss only after it, under qila. Mujahid says wa la yu'aththimun, nor do they fall into sin. Al-Qurtubi works from the shape of the word: ta'thim is the taf'il form of ithm, so the cup does not make them sinners, because it is permitted to them. Al-Baghawi says nothing comes from them that would make them sinful, and adds under qila that they do not sin in drinking it.",
            "bn": "অন্যদল একে দেখেন কাজ আর তার ফল হিসেবে। তাবারী বলেন, সেখানে এমন কোনো কাজ নেই, যা কর্তাকে গুনাহগার করে। মিথ্যার ব্যাখ্যাটি তিনি আনেন এর পরে, 'কীলা' বলে। মুজাহিদ বলেন, ওয়া লা ইউআসসিমূন, তারা গুনাহেও জড়ায় না। কুরতুবী এগোন শব্দের গঠন থেকে। তা'সীম হলো ইসম শব্দের তাফ'ঈল রূপ, তাই সেই পাত্র তাদের গুনাহগার বানায় না, কারণ তাদের জন্য তা বৈধ। বাগাভী বলেন, তাদের দিক থেকে এমন কিছু ঘটে না যা তাদের গুনাহগার করে। আর 'কীলা' বলে যোগ করেন, তা পান করায় তাদের কোনো গুনাহ হয় না।"
          },
          {
            "en": "Al-Baghawi also cites az-Zajjaj, whose wording ties the two words together: nothing passes between them that is idle or that carries sin, as it passes among drinkers of wine in this world. The speech readings name what is not said in that gathering; the act readings say why nothing in it can stain them. The sources keep both, and this article keeps both with them.",
            "bn": "বাগাভী যাজ্জাজের কথাও আনেন, যেখানে দুটি শব্দ একসঙ্গে বাঁধা: তাদের মাঝে অর্থহীন কিছু বা গুনাহর কিছু চলে না, যেমনটা দুনিয়ায় শরাবপায়ীদের মাঝে চলে। কথার দিক থেকে যাঁরা পড়েন, তাঁরা জানান সেই মজলিসে কী বলা হয় না। কাজের দিক থেকে যাঁরা পড়েন, তাঁরা জানান কেন সেখানকার কোনো কিছুই তাদের কলুষিত করতে পারে না। উৎসগুলো দুটোই রেখেছে, এ লেখাও তাদের সঙ্গে দুটোই রাখল।"
          }
        ]
      },
      {
        "h": {
          "en": "Laghwun or Laghwa",
          "bn": "লাগউন, নাকি লাগওয়া"
        },
        "p": [
          {
            "en": "The two nouns are recited in two ways. At-Tabari reports that most readers of Madina and Kufa recite la laghwun fiha wa la ta'thimun, nominative with tanwin, as a statement that there is no idle talk and no sin in the cup. Some readers of Basra recite la laghwa fiha wa la ta'thima, accusative without tanwin, which he calls the form of tabri'a, the negation of the whole kind. Al-Qurtubi names the readers of the second form: Ibn Kathir, Ibn Muhaysin and Abu 'Amr. The Ibn Kathir here is a reciter, not the commentator quoted elsewhere on this page.",
            "bn": "শব্দ দুটি তিলাওয়াত হয় দুইভাবে। তাবারী জানান, মদীনা ও কূফার অধিকাংশ কারী পড়েন লা লাগউন ফীহা ওয়া লা তা'সীমুন, পেশ আর তানবীনসহ, একটি খবর হিসেবে: পাত্রে কোনো বেহুদা কথা নেই, গুনাহও নেই। বসরার কিছু কারী পড়েন লা লাগওয়া ফীহা ওয়া লা তা'সীমা, যবরসহ, তানবীন ছাড়া। তাবারী একে বলেন তাবরিয়ার রূপ, যাতে গোটা জাতটাকেই নাকচ করা হয়। দ্বিতীয় পাঠের কারীদের নাম দেন কুরতুবী: ইবন কাসীর, ইবন মুহাইসিন আর আবু আমর। এখানে ইবন কাসীর একজন কারী, এ লেখায় অন্যত্র উদ্ধৃত তাফসীরকার নন।"
          },
          {
            "en": "At-Tabari's verdict is measured. Both are well-known readings, he says, and whoever recites either one is correct. The nominative with tanwin pleases him more, because more readers recite it and because he holds it the sounder of the two meanings. Al-Qurtubi gives the rest of the readers the nominative and refers back to his discussion of the same pattern at 2:254, wa la khullatun wa la shafa'a. Neither commentator treats the second reading as a mistake.",
            "bn": "তাবারীর রায় মাপা। তিনি বলেন, দুটিই সুপরিচিত পাঠ, যে কোনো একটিতে তিলাওয়াত করলে পাঠক ঠিকই পড়লেন। তবে পেশ আর তানবীনের পাঠ তাঁর বেশি পছন্দ, কারণ বেশি কারী এভাবে পড়েন, আর তাঁর মতে দুটি অর্থের মধ্যে এটিই বেশি শুদ্ধ। কুরতুবী বাকি কারীদের পাঠ পেশ আর তানবীনসহ বলে উল্লেখ করেন, আর একই গঠনের আলোচনার জন্য ২:২৫৪ আয়াতের দিকে ফিরিয়ে দেন: ওয়া লা খুল্লাতুন ওয়া লা শাফা'আ। দুজনের কেউই দ্বিতীয় পাঠকে ভুল বলেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Talk Fit for the Guests",
          "bn": "মেহমানদের উপযুক্ত কথা"
        },
        "p": [
          {
            "en": "As-Sa'di draws a conclusion from the two negations. Once both are removed, he says, a third thing is established: their speech in the Garden is peace, good and pure, gladdening souls and delighting hearts. They keep one another the finest company and share the most pleasant fellowship over the cup, and they hear from their Lord only what cools their eyes and shows His pleasure with them. In his reading, the verse describes a conversation by naming what it lacks.",
            "bn": "দুটি নাকচ থেকে সা'দী একটি সিদ্ধান্তে পৌঁছান। দুটিই যখন সরে গেল, তখন তৃতীয় একটি জিনিস প্রতিষ্ঠিত হলো: জান্নাতে তাদের কথা হবে সালাম, উত্তম আর পবিত্র, যা প্রাণ জুড়ায়, মনকে খুশি করে। তারা একে অপরের সঙ্গে সবচেয়ে সুন্দর সাহচর্যে থাকবে, পাত্রের আসরে সবচেয়ে মধুর সঙ্গ উপভোগ করবে। আর তাদের রবের কাছ থেকে তারা কেবল তা-ই শুনবে, যা তাদের চোখ জুড়ায় আর তাদের প্রতি তাঁর সন্তুষ্টির কথা জানায়। তাঁর পাঠে আয়াতটি একটি কথোপকথনের ছবি আঁকে, কী নেই তা বলে দিয়ে।"
          },
          {
            "en": "Al-Qurtubi quotes Ibn 'Ata', who asks what idle talk there could be in a gathering whose place is the Garden of 'Adn, whose cupbearers are the angels, whose drinking is upon the remembrance of Allah, whose fragrance and greeting come from Allah, and whose people are the guests of Allah. Ibn Kathir frames the verse as a cleansing: Allah freed the wine of the Hereafter from the filth and harm of this world's wine. The Muyassar says it plainly: this drink is unlike the wine of this world, and it does not take away the drinker's mind.",
            "bn": "কুরতুবী ইবন আতার একটি কথা উদ্ধৃত করেন। তিনি প্রশ্ন করেন, সেই মজলিসে কী বেহুদা কথা থাকতে পারে, যার জায়গা জান্নাতে আদন, যার পরিবেশনকারী ফেরেশতারা, যার পান চলে আল্লাহর জিকিরের উপর, যার সুগন্ধি আর সালাম আসে আল্লাহর কাছ থেকে, আর যার লোকেরা আল্লাহর মেহমান? ইবন কাসীর আয়াতটিকে দেখেন এক পরিশুদ্ধি হিসেবে: আল্লাহ আখিরাতের শরাবকে দুনিয়ার শরাবের নোংরামি আর ক্ষতি থেকে মুক্ত করেছেন। মুয়াসসার সোজা ভাষায় বলে, এ পানীয় দুনিয়ার শরাবের মতো নয়, তা পানকারীর বুদ্ধি কেড়ে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Measuring Our Own Gatherings",
          "bn": "নিজেদের আসরের মাপকাঠি"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, so none is offered here. The verse describes the Garden and what is permitted to its people there; it says nothing to allow any drink in this world, and it licenses nothing here. The comparisons with this world's wine above are the commentators' own words. What the verse does give a reader now is the list they drew up: falsehood, lying, reviling, quarrelling, obscenity and empty talk are all absent from that gathering.",
            "bn": "এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এখানে কোনো হাদীস আনা হলো না। আয়াতটি জান্নাতের কথা বলে, আর সেখানে জান্নাতবাসীদের জন্য যা বৈধ, তার কথা। দুনিয়ার কোনো পানীয়কে বৈধ করার কোনো কথা এতে নেই, এখানে কোনো কিছুর অনুমতিও এ আয়াত দেয় না। দুনিয়ার শরাবের সঙ্গে উপরের তুলনাগুলো তাফসীরকারদের নিজেদের কথা। আজকের পাঠকের হাতে আয়াতটি দেয় তাঁদের তৈরি তালিকাটি: মিথ্যা, বাতিল, গালাগালি, ঝগড়া, অশ্লীলতা আর ফাঁপা কথা, এর কোনোটিই সেই মজলিসে নেই।"
          },
          {
            "en": "That list can be held up against any meal with family or evening with friends. Mujahid's gloss, that they do not revile one another, and Ibn Zayd's, that they do not quarrel, describe talk that leaves no one wounded. Ibn 'Abbas's lying and as-Sa'di's speech with no benefit describe words that leave nothing good behind. The hope of sitting at that table one day is a reason to guard the tongue at this one, and to let what is said here be true, kind and glad.",
            "bn": "পরিবারের সঙ্গে খাবার হোক বা বন্ধুদের সঙ্গে সন্ধ্যার আড্ডা, যেকোনো একটি আসরকে এই তালিকার সামনে রাখা যায়। মুজাহিদের ব্যাখ্যা, তারা একে অপরকে গালি দেয় না, আর ইবন যায়দের ব্যাখ্যা, তারা ঝগড়া করে না, এমন কথার ছবি দেয় যাতে কেউ আহত হয় না। ইবন আব্বাস (রাঃ)-এর মিথ্যা আর সা'দীর উপকারহীন কথা এমন কথার নাম, যা ভালো কিছু রেখে যায় না। একদিন সেই দস্তরখানে বসার আশা আজকের দস্তরখানে জিহ্বা সামলানোর কারণ হতে পারে। এখানে যা বলি, তা হোক সত্য, কোমল আর আনন্দের।"
          }
        ]
      }
    ]
  },
  "52:24": {
    "sections": [
      {
        "h": {
          "en": "Cups, Then Those Who Carry Them",
          "bn": "পানপাত্রের পর বাহকেরা"
        },
        "p": [
          {
            "en": "For several verses the passage has been describing the people of the Garden. In 52:22 Allah supplies them with fruit and with meat of whatever they desire. In 52:23 they pass a cup among themselves, a cup that brings no idle talk and no sin. Verse 52:24 stays inside the same scene and turns to those who bring it: wa-yatufu 'alayhim ghilmanun lahum ka-annahum lu'lu'un maknun, and there go round them youths of theirs, as if they were hidden pearls. The whole verse is seven Arabic words.",
            "bn": "কয়েক আয়াত ধরে আলোচনা চলছে জান্নাতবাসীদের নিয়ে। ৫২:২২ আয়াতে আল্লাহ তাদের দেন ফলমূল আর মনের মতো গোশত। ৫২:২৩ আয়াতে তারা নিজেদের মধ্যে পানপাত্র বিনিময় করে, যে পাত্রে না আছে বেহুদা কথা, না আছে গুনাহ। ৫২:২৪ আয়াত একই দৃশ্যের ভেতরে থেকে দৃষ্টি ফেরায় বাহকদের দিকে: ওয়া ইয়াতূফু আলাইহিম গিলমানুল লাহুম কাআন্নাহুম লু'লু'উম মাকনূন। তাদের চারপাশে ঘুরে বেড়াবে তাদেরই কিশোরেরা, যেন লুকিয়ে রাখা মুক্তা। পুরো আয়াতটি আরবিতে মাত্র সাতটি শব্দ।"
          },
          {
            "en": "The verse after it changes direction again. In 52:25 the people of the Garden turn towards each other, asking questions, and in 52:26 they recall that before, among their own families, they used to live in fear. So 52:24 stands between the meal and the conversation. The commentaries fetched for it are short, the longest no more than a paragraph. This article goes through what they say about the verb, about who the youths are, and about the pearl, and keeps their differences as differences, without choosing between them.",
            "bn": "পরের আয়াতে দৃশ্য আবার মোড় নেয়। ৫২:২৫ আয়াতে জান্নাতবাসীরা একে অপরের দিকে ফিরে পরস্পরকে প্রশ্ন করে। ৫২:২৬ আয়াতে তারা স্মরণ করে, আগে নিজেদের পরিবারের মধ্যে তারা ভয়ে ভয়ে থাকত। অর্থাৎ ৫২:২৪ আয়াতের জায়গা খাওয়া-দাওয়া আর আলাপের ঠিক মাঝখানে। এ আয়াতের যে তাফসীরগুলো সংগ্রহ করা হয়েছে সেগুলো ছোট, সবচেয়ে বড়টিও এক অনুচ্ছেদের বেশি নয়। ক্রিয়াপদ নিয়ে, কিশোরেরা কারা তা নিয়ে, আর মুক্তা নিয়ে তাঁরা কী বলেন, এ লেখা তা একে একে দেখবে। যেখানে তাঁদের মত আলাদা, সেখানে কোনো পক্ষ না নিয়ে মতভেদটাই তুলে ধরবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Going Round, and for Whom",
          "bn": "ঘুরে ঘুরে, কাদের জন্য"
        },
        "p": [
          {
            "en": "Yatufu means to go round, to circulate among people. The commentators fill in what the youths go round with. At-Tabari ties the verse to the one before: these youths go round the believers in the Garden with the cups of drink whose description Allah has just given. Al-Baghawi says only that they go round with service, bi-l-khidma. Al-Qurtubi widens the tray to fruit, gifts, food and drink, and points to two verses that use the same verb: 43:71, on platters of gold, and 37:45, on a cup from a flowing spring.",
            "bn": "ইয়াতূফু মানে ঘুরে বেড়ানো, মানুষের মাঝে চক্কর দেওয়া। কিশোরেরা কী নিয়ে ঘোরে, তাফসীরকারেরা তা খুলে বলেন। তাবারী আয়াতটিকে আগের আয়াতের সঙ্গে জুড়ে দেন: এই কিশোরেরা জান্নাতে মুমিনদের চারপাশে ঘোরে সেই পানপাত্র নিয়ে, যার বর্ণনা আল্লাহ এইমাত্র দিয়েছেন। বাগাভী শুধু বলেন, তারা ঘোরে সেবা নিয়ে, বিল খিদমাহ। কুরতুবী তালিকাটা বড় করেন: ফলমূল, উপহার, খাবার আর পানীয়। প্রমাণ হিসেবে তিনি একই ক্রিয়ার দুটি আয়াত দেখান। ৪৩:৭১ আয়াতে আছে সোনার থালা, আর ৩৭:৪৫ আয়াতে বহমান ঝরনার পানপাত্র।"
          },
          {
            "en": "Then the small word lahum, theirs or for them. At-Tabari keeps the phrase as it stands, youths of theirs. The Muyassar spells it out: youths made ready for their service, mu'addun li-khidmatihim. As-Sa'di calls them khadam shabab, young servants, who go round with service and with seeing to whatever the people of the Garden need. Ibn Kathir reads the verse as news of their khadam and hasham, their servants and their retinue. All of these glosses rest on lahum: the youths belong to the people of the Garden and are there to serve them.",
            "bn": "এরপর ছোট্ট শব্দ লাহুম, অর্থাৎ তাদের, বা তাদের জন্য। তাবারী শব্দবন্ধটা যেমন আছে তেমনই রাখেন: তাদের কিশোরেরা। মুয়াসসার খোলাসা করে বলে, তাদের সেবার জন্য প্রস্তুত রাখা কিশোরেরা, মুআদ্দূনা লি-খিদমাতিহিম। সা'দী তাদের বলেন খাদাম শাবাব, তরুণ সেবক। তারা সেবা নিয়ে ঘোরে, জান্নাতবাসীদের যা কিছু দরকার তা মিটিয়ে দেয়। ইবন কাসীর আয়াতটিকে পড়েন তাদের খাদাম ও হাশাম, অর্থাৎ সেবক আর পরিচারকদলের খবর হিসেবে। এই সব ব্যাখ্যার ভিত্তি ওই লাহুম শব্দ। কিশোরেরা জান্নাতবাসীদেরই, আর আছে তাদেরই সেবার জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Answers on Who They Are",
          "bn": "তারা কারা, তিন রকম উত্তর"
        },
        "p": [
          {
            "en": "Most of the commentaries fetched for this verse do not stop to ask who the youths are. At-Tabari, al-Baghawi, as-Sa'di, Ibn Kathir and the Muyassar all call them servants and move on to describing them. It is al-Qurtubi who raises the question. He records three answers, each introduced with qila, it has been said, and none of them carrying a name. He does not choose between them, and he gives no chain or proof for any of the three in the text fetched.",
            "bn": "এ আয়াতের যে তাফসীরগুলো সংগ্রহ করা হয়েছে, তার বেশিরভাগই কিশোরেরা কারা, সে প্রশ্নে থামে না। তাবারী, বাগাভী, সা'দী, ইবন কাসীর আর মুয়াসসার সবাই তাদের সেবক বলে পরিচয় দিয়ে সোজা তাদের বর্ণনায় চলে যান। প্রশ্নটা তোলেন কুরতুবী। তিনি তিনটি উত্তর উল্লেখ করেন। প্রতিটির শুরুতে আছে কীলা, অর্থাৎ বলা হয়েছে, আর কোনোটির সঙ্গেই কারও নাম নেই। তিনি কোনোটিকে বেছে নেন না। সংগৃহীত লেখায় তিনটির কোনোটির পক্ষে সনদ বা দলিলও তিনি দেন না।"
          },
          {
            "en": "The first answer: they are the young children of the believers themselves, who went on ahead of them, and Allah delighted their parents' eyes with them, fa-aqarra Allahu bihim a'yunahum. The second: they are children of other people, whom Allah has given to the believers as servants. The third: they are youths created in the Garden itself. After the three, al-Qurtubi quotes al-Kalbi on their description: they never grow older, and in beauty and whiteness they are like a pearl hidden in its shell.",
            "bn": "প্রথম উত্তর: তারা মুমিনদের নিজেদেরই ছোট সন্তান, যারা আগে চলে গিয়েছিল। আল্লাহ তাদের দিয়ে বাবা-মায়ের চোখ জুড়িয়ে দেন, ফাআক্কারাল্লাহু বিহিম আ'য়ুনাহুম। দ্বিতীয় উত্তর: তারা অন্যদের সন্তান, যাদের আল্লাহ মুমিনদের সেবক করে দিয়েছেন। তৃতীয় উত্তর: তারা জান্নাতেই সৃষ্টি করা কিশোর। তিনটি মত উল্লেখের পর কুরতুবী তাদের বর্ণনায় কালবীর কথা আনেন। তারা কখনো বড় হয় না। সৌন্দর্যে আর শুভ্রতায় তারা যেন ঝিনুকে লুকানো মুক্তা।"
          },
          {
            "en": "A reader who has just come from 52:21 may feel the pull of the first answer. That verse promises that believers whose descendants followed them in faith will have those descendants joined with them. Al-Qurtubi does not draw that line in the text fetched for 52:24, and this article does not draw it for him. The verse itself says only ghilmanun lahum, youths of theirs. Who they are beyond that rests on reports al-Qurtubi leaves unnamed, and they are best held as he holds them: as possibilities, side by side.",
            "bn": "যিনি সবেমাত্র ৫২:২১ আয়াত পড়ে এসেছেন, প্রথম উত্তরটা তাঁর মনে টান দিতে পারে। সে আয়াতে প্রতিশ্রুতি আছে, যে মুমিনদের সন্তানেরা ঈমানের সঙ্গে তাদের অনুসরণ করেছে, তাদের সন্তানদের তাদের সঙ্গে মিলিয়ে দেওয়া হবে। কিন্তু ৫২:২৪ আয়াতের সংগৃহীত লেখায় কুরতুবী এই দুইয়ের মধ্যে কোনো যোগসূত্র টানেন না, আর এ লেখাও তাঁর হয়ে তা টানবে না। আয়াত নিজে শুধু বলে গিলমানুল লাহুম, তাদের কিশোরেরা। এর বাইরে তারা কারা, তা নির্ভর করে এমন সব বর্ণনার উপর, যাদের বক্তার নাম কুরতুবী বলেননি। তাই তিনি যেভাবে রেখেছেন সেভাবেই রাখা ভালো: পাশাপাশি কয়েকটি সম্ভাবনা হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Pearl Kept in Its Shell",
          "bn": "ঝিনুকে আগলে রাখা মুক্তা"
        },
        "p": [
          {
            "en": "The likeness rests on one word, maknun, from the root k-n-n, whose noun kinn is a cover or shelter. At-Tabari explains it as guarded inside a covering, and gives the reason that matters: kept that way, a pearl stays purer and its whiteness clearer. The Muyassar says a pearl protected in its shells. Al-Baghawi writes stored away, protected, untouched by any hand, and adds Sa'id ibn Jubayr's gloss, in the shell. Al-Kalbi, as al-Qurtubi quotes him, says the same.",
            "bn": "উপমার পুরো ভার একটি শব্দের উপর: মাকনূন। ধাতু ক-ন-ন, যার বিশেষ্য কিন্ন মানে আবরণ বা আশ্রয়। তাবারী ব্যাখ্যা করেন, আবরণের ভেতরে সুরক্ষিত। কারণটাও বলেন, আর সেটাই আসল কথা: এভাবে রাখলে মুক্তা থাকে আরও নিখুঁত, তার শুভ্রতা থাকে আরও উজ্জ্বল। মুয়াসসার বলে, নিজের ঝিনুকের ভেতরে সুরক্ষিত মুক্তা। বাগাভী লেখেন, জমা করে রাখা, সুরক্ষিত, কোনো হাত যাকে ছোঁয়নি। সঙ্গে আনেন সাঈদ ইবন জুবাইরের ব্যাখ্যা: ঝিনুকের ভেতরে। কুরতুবী কালবীর যে কথা উদ্ধৃত করেন, তাতেও একই অর্থ।"
          },
          {
            "en": "Al-Qurtubi adds two notes on the verb. Al-Kisa'i, he reports, separated two forms: kanantu for covering a thing and shielding it from the sun, and aknantu for keeping something hidden in oneself. Abu Zayd held that either form serves both senses, so that you may say kanantu al-'ilm or aknantuhu, and call a thing maknun or mukann. Whichever way the grammarians divide it, the word joins two ideas, shelter and concealment. A pearl that is maknun has been kept back, from the sun and from handling alike.",
            "bn": "ক্রিয়াপদটি নিয়ে কুরতুবী দুটি টীকা যোগ করেন। তাঁর বর্ণনায় কিসাঈ দুটি রূপ আলাদা করেছেন। কানানতু মানে কোনো কিছু ঢেকে রোদ থেকে বাঁচানো, আর আকনানতু মানে কোনো কিছু মনের ভেতরে গোপন রাখা। আবূ যায়দের মতে দুটি রূপই দুই অর্থে চলে। তাই বলা যায় কানানতুল ইলম বা আকনানতুহু, আর জিনিসটিকে বলা যায় মাকনূন বা মুকান্ন। ব্যাকরণবিদেরা যেভাবেই ভাগ করুন, শব্দটিতে দুটি ভাব একসঙ্গে আছে: আশ্রয় আর আড়াল। মাকনূন মুক্তা তাই রোদ থেকেও দূরে, হাতের ছোঁয়া থেকেও দূরে রাখা মুক্তা।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Likeness Praises",
          "bn": "উপমায় কোন গুণের কথা"
        },
        "p": [
          {
            "en": "What, then, makes the youths like pearls? The commentators answer with a short list of qualities, and the lists overlap. At-Tabari names whiteness and clarity. Al-Baghawi names beauty, whiteness and clarity. The Muyassar names clarity, whiteness and harmony of form. As-Sa'di names beauty and radiance. Ibn Kathir compares them to the fresh pearl, al-lu'lu' ar-ratb, in their beauty, their radiance, their cleanliness and the fineness of their clothing. His abridged English edition renders this as beautiful, graceful in appearance, clean and neat as well-preserved pearls.",
            "bn": "তাহলে কিশোরেরা মুক্তার মতো কেন? উত্তরে তাফসীরকারেরা কয়েকটি গুণের নাম বলেন, আর তালিকাগুলো অনেকটাই মিলে যায়। তাবারী বলেন শুভ্রতা আর স্বচ্ছতা। বাগাভী বলেন সৌন্দর্য, শুভ্রতা আর স্বচ্ছতা। মুয়াসসার বলে স্বচ্ছতা, শুভ্রতা আর গড়নের সামঞ্জস্য। সা'দী বলেন সৌন্দর্য আর দীপ্তি। ইবন কাসীর তাদের তুলনা করেন তাজা মুক্তার সঙ্গে, আল-লু'লু'উর রাতব। তুলনার জায়গা তাদের সৌন্দর্য, দীপ্তি, পরিচ্ছন্নতা আর পোশাকের সৌষ্ঠব। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণে কথাটা এসেছে এভাবে: সুন্দর, দেখতে মনোরম, সযত্নে রাখা মুক্তার মতো পরিষ্কার আর পরিপাটি।"
          },
          {
            "en": "Ibn Kathir then sets the verse beside 56:17 and 56:18: there go round them youths made eternal, wildanun mukhalladun, with goblets and jugs and a cup from a flowing spring. The noun differs, wildan in place of ghilman, but the verb and the scene are the same, and the cups come back. Al-Qurtubi also quotes the phrase wildanun mukhalladun in his comment. Taken together, the commentators read the pearl as praise of purity, brightness, cleanliness and good order. Nothing further is drawn from it in the texts fetched, and nothing further is drawn here.",
            "bn": "এরপর ইবন কাসীর আয়াতটিকে রাখেন ৫৬:১৭ ও ৫৬:১৮ আয়াতের পাশে: তাদের চারপাশে ঘুরবে চিরকিশোরেরা, উইলদানুম মুখাল্লাদূন, পানপাত্র, কুঁজো আর বহমান ঝরনার পেয়ালা নিয়ে। বিশেষ্যটা আলাদা, গিলমানের জায়গায় উইলদান। কিন্তু ক্রিয়া এক, দৃশ্যও এক, পানপাত্রও আবার ফিরে আসে। কুরতুবীও তাঁর আলোচনায় উইলদানুম মুখাল্লাদূন শব্দবন্ধটি উদ্ধৃত করেন। সব মিলিয়ে তাফসীরকারেরা মুক্তার উপমাকে পড়েন পবিত্রতা, উজ্জ্বলতা, পরিচ্ছন্নতা আর পরিপাটির প্রশংসা হিসেবে। সংগৃহীত লেখায় এর বাইরে কিছু টানা হয়নি, এখানেও টানা হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Weariness to Relieve",
          "bn": "যেখানে ক্লান্তিই নেই"
        },
        "p": [
          {
            "en": "The picture invites a question. Why would anyone need serving in a place of perfect rest? Al-Qurtubi answers it directly. In the Garden, he writes, there is no fatigue, nasab, and no need of service; rather, Allah is telling us that its people are at the furthest limit of bliss, nihayat an-na'im. On this reading the youths do not go round because the people of the Garden would otherwise be tired or left wanting. They go round as a sign of how far the ease reaches.",
            "bn": "ছবিটা একটা প্রশ্ন জাগায়। পরিপূর্ণ বিশ্রামের জায়গায় কারও সেবার দরকার হবে কেন? কুরতুবী সরাসরি এর জবাব দেন। তিনি লেখেন, জান্নাতে কোনো ক্লান্তি নেই, নাসাব নেই, সেবারও কোনো প্রয়োজন নেই। আল্লাহ আসলে জানিয়ে দিচ্ছেন, জান্নাতবাসীরা নিয়ামতের শেষ সীমায় আছে, নিহায়াতুন নাঈম। এই পাঠ অনুযায়ী কিশোরেরা এ কারণে ঘোরে না যে নইলে জান্নাতবাসীরা ক্লান্ত হয়ে পড়ত বা কিছুর অভাবে থাকত। তারা ঘোরে এ কথা দেখাতে যে আরাম সেখানে কতদূর পৌঁছেছে।"
          },
          {
            "en": "As-Sa'di reaches the same place by another road. The youths go round with service and with meeting whatever the people of the Garden need, and this, he says, shows how plentiful and how wide their bliss is, and how complete their rest, kamal rahatihim. Neither commentator treats the service as filling a gap. Both read it as fullness on display. That fits the passage, which keeps naming the Giver: in 52:18 they enjoy what their Lord has given them, and in 52:22 Allah says, We supplied them.",
            "bn": "সা'দী অন্য পথে একই জায়গায় পৌঁছান। কিশোরেরা সেবা নিয়ে ঘোরে, জান্নাতবাসীদের যা দরকার তা মিটিয়ে দেয়। তাঁর মতে এতে বোঝা যায় তাদের নিয়ামত কত প্রচুর আর কত বিস্তৃত, আর তাদের বিশ্রাম কত পূর্ণ, কামালু রাহাতিহিম। দুজনের কেউই এই সেবাকে কোনো ঘাটতি পূরণ হিসেবে দেখেন না। দুজনেই একে পড়েন প্রাচুর্যের প্রকাশ হিসেবে। পুরো অংশটার সঙ্গেও তা মেলে, কারণ এখানে বারবার দাতার নাম আসে। ৫২:১৮ আয়াতে তারা উপভোগ করে যা তাদের রব তাদের দিয়েছেন, আর ৫২:২২ আয়াতে আল্লাহ বলেন, আমি তাদের দিয়েছি।"
          }
        ]
      },
      {
        "h": {
          "en": "If the Servant Is a Pearl",
          "bn": "সেবক যদি মুক্তা হয়"
        },
        "p": [
          {
            "en": "At-Tabari closes his comment with a report from Qatada, through two chains. In the first, Qatada says: it was mentioned to us that a man said, O Prophet of Allah, this is the servant, so what of the one served? He said: By the One in whose hand is the soul of Muhammad, the excellence of the one served over the servant is like the excellence of the moon on the night it is full over all the other stars. In the second, through Ma'mar, Qatada begins with it has reached me.",
            "bn": "তাবারী তাঁর আলোচনা শেষ করেন কাতাদার একটি বর্ণনা দিয়ে, দুটি সূত্রে। প্রথম সূত্রে কাতাদা বলেন: আমাদের কাছে উল্লেখ করা হয়েছে, এক ব্যক্তি বলল, হে আল্লাহর নবী, এ তো সেবক, তাহলে যার সেবা করা হয় সে কেমন? তিনি বললেন: যাঁর হাতে মুহাম্মাদের প্রাণ, তাঁর কসম, সেবকের উপর সেবিতের মর্যাদা তেমন, যেমন পূর্ণিমার রাতে চাঁদের মর্যাদা অন্য সব তারার উপর। মা'মারের মাধ্যমে আসা দ্বিতীয় সূত্রে কাতাদা শুরু করেন এভাবে: আমার কাছে পৌঁছেছে।"
          },
          {
            "en": "Al-Baghawi carries the same exchange from Qatada, and also from al-Hasan, who is reported to have mentioned it when he recited this verse. Al-Qurtubi gives al-Hasan's wording of the answer: between the two is as between the moon on the night it is full and the smallest of the stars. In every version the words reach the Prophet ﷺ without the name of anyone who heard them from him. Qatada's own phrases are it was mentioned to us and it has reached me. None of the commentaries grades the report or traces it to a collection.",
            "bn": "বাগাভীও একই কথোপকথন আনেন কাতাদা থেকে, আবার হাসান থেকেও। বর্ণনা আছে, হাসান এ আয়াত তিলাওয়াত করে কথাটি বলেছিলেন। কুরতুবী জবাবটা দেন হাসানের ভাষায়: দুজনের মধ্যে ব্যবধান পূর্ণিমার চাঁদ আর সবচেয়ে ছোট তারার ব্যবধানের মতো। প্রতিটি রূপেই কথাগুলো নবী ﷺ পর্যন্ত পৌঁছায়, কিন্তু তাঁর কাছ থেকে কে শুনেছেন সেই নাম থাকে না। কাতাদার নিজের ভাষা হলো, আমাদের কাছে উল্লেখ করা হয়েছে, আর আমার কাছে পৌঁছেছে। কোনো তাফসীরই বর্ণনাটির মান যাচাই করে বলেনি, কোনো হাদীসগ্রন্থের সূত্রও দেয়নি।"
          },
          {
            "en": "So no commentary fetched for this verse attaches a sound hadith from a graded collection to it, and this article does not supply one. The Qatada report is given here as the commentators give it, with its limits stated. Al-Qurtubi also carries two reports on how many servants each person of the Garden will have, one from 'A'isha and one that he and al-Baghawi attribute differently, to the Prophet ﷺ and to Ibn 'Umar himself. Neither comes with a chain in the texts fetched, so their numbers are left out here.",
            "bn": "অর্থাৎ এ আয়াতের সংগৃহীত কোনো তাফসীর মান-নির্ণীত কোনো হাদীসগ্রন্থ থেকে সহীহ হাদীস এ আয়াতের সঙ্গে যুক্ত করেনি, আর এ লেখাও নিজে থেকে তা জোগাবে না। কাতাদার বর্ণনাটি এখানে আনা হলো তাফসীরকারেরা যেভাবে এনেছেন সেভাবেই, তার সীমাবদ্ধতা স্পষ্ট করে। প্রত্যেক জান্নাতবাসীর সেবক কতজন হবে, সে বিষয়ে কুরতুবী আরও দুটি বর্ণনা আনেন। একটি আয়েশা (রাঃ) থেকে। অন্যটি কুরতুবী নবী ﷺ-এর কথা হিসেবে আনেন, আর বাগাভী আনেন ইবন উমার (রাঃ)-এর নিজের কথা হিসেবে। সংগৃহীত লেখায় কোনোটিরই সনদ নেই, তাই সংখ্যাগুলো এখানে বাদ রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Served There, Watchful Here",
          "bn": "সেখানে সেবা, এখানে সজাগ"
        },
        "p": [
          {
            "en": "The verse that follows shows who these served people are. In 52:25 to 52:28 they turn to each other and say: we used to be fearful among our own families, mushfiqin; then Allah was gracious to us and protected us from the punishment of the Scorching Fire; we used to call on Him before, and He is the Good, the Merciful. They claim nothing for themselves. The ones attended by youths like hidden pearls credit everything to His favour, fa-manna Allahu 'alayna, and to a life of calling on Him.",
            "bn": "পরের আয়াতগুলো দেখায়, যাদের সেবা করা হচ্ছে তারা কারা। ৫২:২৫ থেকে ৫২:২৮ আয়াতে তারা একে অপরের দিকে ফিরে বলে: আমরা নিজেদের পরিবারের মধ্যে ভয়ে ভয়ে থাকতাম, মুশফিকীন। তারপর আল্লাহ আমাদের উপর অনুগ্রহ করেছেন, ঝলসানো বাতাসের আযাব থেকে বাঁচিয়েছেন। আগে আমরা তাঁকেই ডাকতাম, তিনিই পরম কল্যাণকারী, পরম দয়ালু। নিজেদের কৃতিত্ব বলে তারা কিছুই দাবি করে না। লুকানো মুক্তার মতো কিশোরেরা যাদের সেবায় ঘোরে, তারা সবকিছু ফিরিয়ে দেয় তাঁর অনুগ্রহের দিকে, ফামান্নাল্লাহু আলাইনা, আর তাঁকে ডেকে কাটানো এক জীবনের দিকে।"
          },
          {
            "en": "That gives the verse its use for a reader now. The ease it pictures is a gift, and the people who receive it are remembered for watchfulness and prayer, not for comfort sought. Al-Qurtubi's remark also cuts the other way: in the Garden service costs no one any weariness, while here it always does. Those who serve us at home, at work, on the road, are tired by it. Hoping for the Garden's rest is a reason to thank them, to lighten their load where we can, and to keep calling on Him.",
            "bn": "আজকের পাঠকের জন্য আয়াতটির কাজ এখানেই। আয়াত যে আরামের ছবি আঁকে তা একটি দান। যারা সে দান পায়, তাদের মনে রাখা হয় সজাগ থাকা আর দু‘আর জন্য, আরাম খোঁজার জন্য নয়। কুরতুবীর কথাটা উল্টো দিক থেকেও খাটে। জান্নাতে সেবা কাউকে ক্লান্ত করে না, কিন্তু দুনিয়ায় সবসময় করে। ঘরে, কাজে, পথে যারা আমাদের সেবা করে, তারা এতে ক্লান্ত হয়। জান্নাতের বিশ্রামের আশা তাই আমাদের শেখায় তাদের ধন্যবাদ দিতে, যতটা পারি তাদের বোঝা হালকা করতে, আর তাঁকে ডেকে যেতে।"
          }
        ]
      }
    ]
  },
  "52:27": {
    "sections": [
      {
        "h": {
          "en": "Six Words of Their Answer",
          "bn": "জবাবের ছয়টি শব্দ"
        },
        "p": [
          {
            "en": "Fa-manna Allahu 'alayna wa-waqana 'adhaba s-samum: so Allah was gracious to us, and guarded us from the punishment of the scorching wind. Six Arabic words, spoken by the people of the Garden. For several verses Surah at-Tur has described their rest: joined with their believing offspring (52:21), given fruit and meat (52:22), passing a cup among themselves (52:23), served by youths like hidden pearls (52:24). Then, in 52:25, they turn to each other and begin to ask. This verse is the middle of the answer.",
            "bn": "ফামান্নাল্লাহু আলাইনা ওয়া ওয়াকানা আযাবাস সামূম: তাই আল্লাহ আমাদের প্রতি অনুগ্রহ করেছেন, আর ঝলসে দেওয়া বাতাসের আযাব থেকে আমাদের রক্ষা করেছেন। আরবিতে ছয়টি শব্দ, বলছে জান্নাতের অধিবাসীরা। সূরা তূর কয়েক আয়াত ধরে তাদের আরামের ছবি এঁকেছে। ঈমানদার সন্তানদের তাদের সঙ্গে মিলিয়ে দেওয়া হয়েছে (৫২:২১)। তাদের দেওয়া হয়েছে ফল আর গোশত (৫২:২২)। তারা নিজেদের মধ্যে পানপাত্র বিনিময় করছে (৫২:২৩)। লুকিয়ে রাখা মুক্তার মতো কিশোরেরা তাদের সেবা করছে (৫২:২৪)। তারপর ৫২:২৫ আয়াতে তারা একে অপরের দিকে ফিরে জিজ্ঞেস করতে শুরু করে। এ আয়াত সেই জবাবের মাঝখানের অংশ।"
          },
          {
            "en": "What are they asking about? The Muyassar, which reads 52:26 to 52:28 as a single passage, says they ask about the greatness of what they are in, and about its cause. So the reply is an account of how they got there, and it runs over three verses: we used to be fearful among our families (52:26); so Allah was gracious to us (52:27); we used to call on Him before, and He is the Kind, the Merciful (52:28).",
            "bn": "তারা কী নিয়ে জিজ্ঞেস করছে? মুয়াসসার ৫২:২৬ থেকে ৫২:২৮ পর্যন্ত একটি অংশ ধরে পড়ে। তার ভাষ্যে, যে বিরাট নিয়ামতের মধ্যে তারা আছে তা কেমন, আর তার কারণ কী, তা-ই তারা জিজ্ঞেস করে। তাই জবাবটা আসলে এখানে পৌঁছানোর বিবরণ, আর তা চলে তিনটি আয়াত জুড়ে: পরিবারের মাঝে আমরা ভয়ে থাকতাম (৫২:২৬)। তাই আল্লাহ আমাদের প্রতি অনুগ্রহ করেছেন (৫২:২৭)। আগে আমরা তাঁকেই ডাকতাম, তিনিই পরম অনুগ্রহশীল, পরম দয়ালু (৫২:২৮)।"
          }
        ]
      },
      {
        "h": {
          "en": "Afraid Among Their Own",
          "bn": "আপনজনের মাঝে ভীত"
        },
        "p": [
          {
            "en": "The fa that opens the verse, so, ties it to the sentence before: inna kunna qablu fi ahlina mushfiqin, we used to be, before, among our families, fearful. The commentators agree on what the fear was. Ibn Kathir: in the world, while we were among our families, afraid of our Lord and fearful of His punishment and penalty. Al-Baghawi: in the world, fearful of the punishment. Al-Qurtubi frames it as a reply, each person answering whoever asked him.",
            "bn": "আয়াতের শুরুর 'ফা', অর্থাৎ 'তাই', একে আগের বাক্যের সঙ্গে বেঁধে দেয়: ইন্না কুন্না কাবলু ফী আহলিনা মুশফিকীন, আগে আমরা আমাদের পরিবারের মাঝে ভীত ছিলাম। ভয়টা কিসের, তাতে তাফসীরকারেরা একমত। ইবন কাসীর বলেন: দুনিয়াতে, যখন আমরা পরিবারের মাঝে ছিলাম, রবকে ভয় করতাম, তাঁর আযাব আর শাস্তির আশঙ্কায় থাকতাম। বাগাভী বলেন: দুনিয়াতে আযাবের ভয়ে ছিলাম। কুরতুবী একে দেখেন জবাব হিসেবে: যাকে জিজ্ঞেস করা হয়েছে, সে প্রশ্নকারীকে এ কথা বলছে।"
          },
          {
            "en": "At-Tabari adds one sharp word. They say to each other: we were fearful among our families in the world, trembling lest our Lord punish us al-yawm, today. The day they once feared is the day on which they are now speaking. As-Sa'di gives the fear its fruit: they were afraid and trembling, so out of fear of Him we left sins, and for that reason we put right our faults. In his reading the fear did not stay a feeling; it changed what they did.",
            "bn": "তাবারী একটি ধারালো শব্দ যোগ করেন। তারা একে অপরকে বলে: দুনিয়াতে পরিবারের মাঝে আমরা ভীত ছিলাম, কাঁপতাম যে আমাদের রব আজ, আল-ইয়াওম, আমাদের শাস্তি দেবেন। যে দিনের ভয় তারা একসময় করত, আজ সেই দিনেই দাঁড়িয়ে তারা কথা বলছে। সা'দী ভয়ের ফলটাও দেখান: তারা ভীত ও কম্পিত ছিল, তাই তাঁর ভয়ে আমরা গুনাহ ছেড়েছি, আর সেজন্যই নিজেদের দোষগুলো শুধরে নিয়েছি। তাঁর পাঠে ভয় শুধু অনুভূতি হয়ে থাকেনি, আমলকে বদলে দিয়েছে।"
          },
          {
            "en": "The same word, mushfiq, appears elsewhere in the Qur'an at two different times. In 70:27 and 70:28 the praiseworthy are fearful of their Lord's punishment, for His punishment is not something to feel safe from; 23:57 uses the word of the God-fearing too. In 18:49 and 42:22 the wrongdoers are mushfiqin as well, but only when the record is set down, or when what they earned is already befalling them. Fear that comes early is a path to safety; fear that comes late has missed its time.",
            "bn": "মুশফিক শব্দটা কুরআনের অন্য জায়গাতেও এসেছে, দুটি ভিন্ন সময়ে। ৭০:২৭ ও ৭০:২৮ আয়াতে প্রশংসিত তারা, যারা রবের আযাবের ব্যাপারে ভীত, কারণ তাঁর আযাব থেকে নিশ্চিন্ত থাকা যায় না। ২৩:৫৭ আয়াতেও আল্লাহভীরুদের বেলায় একই শব্দ। আবার ১৮:৪৯ ও ৪২:২২ আয়াতে জালিমরাও মুশফিক, তবে তখন, যখন আমলনামা সামনে রেখে দেওয়া হয়েছে, কিংবা যখন নিজেদের কামাই তাদের উপর এসে পড়ছে। আগেভাগে আসা ভয় নিরাপত্তার পথ। দেরিতে আসা ভয়ের সময় পেরিয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Favour Was Placed",
          "bn": "অনুগ্রহ কোথায় পড়েছিল"
        },
        "p": [
          {
            "en": "Fa-manna Allahu 'alayna: so Allah was gracious to us. Ibn Kathir explains the verb with a word for giving freely: fa-tasaddaqa 'alayna, He bestowed on us as a gift, and He protected us from what we feared. At-Tabari says only that He was gracious to us bi-fadlihi, by His bounty. Neither says what form the favour took. The other commentators do, and here they part ways, though not in a quarrel. They place the favour at different points on the road to the Garden.",
            "bn": "ফামান্নাল্লাহু আলাইনা: তাই আল্লাহ আমাদের প্রতি অনুগ্রহ করেছেন। ইবন কাসীর ক্রিয়াটির ব্যাখ্যা করেন বিনিময় ছাড়া দেওয়ার একটি শব্দ দিয়ে: ফাতাসাদ্দাকা আলাইনা, তিনি আমাদের দান করেছেন। আর যার ভয় আমরা করতাম, তা থেকে তিনি আমাদের আশ্রয় দিয়েছেন। তাবারী শুধু বলেন, তিনি বিফাদলিহী, নিজের অনুগ্রহে, আমাদের প্রতি দয়া করেছেন। অনুগ্রহটা কোন রূপে এল, দুজনের কেউ তা বলেন না। অন্যরা বলেন, আর এখানে তাঁদের পথ আলাদা হয়ে যায়। তবে এটা বিবাদ নয়। জান্নাতের পথে অনুগ্রহকে তাঁরা বসান ভিন্ন ভিন্ন জায়গায়।"
          },
          {
            "en": "Al-Baghawi places it at the end: Allah was gracious to us bi-l-maghfira, with forgiveness. Al-Qurtubi's first gloss widens that to Paradise and forgiveness together. As-Sa'di places it at the start: guidance and tawfiq, the enabling help that makes a good deed possible. The Muyassar says the same, and al-Qurtubi records this second view too, under the words and it is said. So the first reading looks at what they were given at the gate; the second at what carried them to it.",
            "bn": "বাগাভী অনুগ্রহকে বসান শেষ প্রান্তে: আল্লাহ আমাদের প্রতি দয়া করেছেন মাগফিরাত দিয়ে। কুরতুবীর প্রথম ব্যাখ্যা একে আরেকটু বড় করে: জান্নাত আর মাগফিরাত দুটোই। সা'দী অনুগ্রহকে বসান শুরুতে: হিদায়াত আর তাওফীক। তাওফীক মানে সেই সাহায্য, যা ভালো কাজকে সম্ভব করে তোলে। মুয়াসসারও একই কথা বলে, আর কুরতুবীও 'বলা হয়' কথাটি জুড়ে এ দ্বিতীয় মতটি এনেছেন। তাহলে প্রথম পাঠ দেখে দরজায় পৌঁছে তারা কী পেয়েছে। দ্বিতীয় পাঠ দেখে, কিসে তাদের সেই দরজা পর্যন্ত বয়ে এনেছে।"
          },
          {
            "en": "Held side by side, the two readings say more than either does by itself. If the favour was forgiveness and the Garden, then the arrival was a gift. If it was guidance and tawfiq, then on that reading the very fear they described in 52:26 was a gift as well, since guidance taught them to fear and tawfiq let them act on it. None of the commentators consulted sets these readings against each other, and the verse leaves room for both.",
            "bn": "দুটি পাঠ পাশাপাশি রাখলে এমন কিছু বলে, যা আলাদা আলাদা কোনোটাই নিজে বলে না। অনুগ্রহ যদি হয় মাগফিরাত আর জান্নাত, তবে পৌঁছানোটাই দান। আর অনুগ্রহ যদি হয় হিদায়াত আর তাওফীক, তবে সেই পাঠ অনুযায়ী ৫২:২৬ আয়াতে যে ভয়ের কথা তারা বলল, সেটাও দান। কারণ হিদায়াতই তাদের ভয় করতে শিখিয়েছে, আর তাওফীকই সে ভয় অনুযায়ী চলতে দিয়েছে। এখানে দেখা কোনো তাফসীর এ দুই পাঠকে পরস্পরের বিপক্ষে দাঁড় করায় না। আয়াতও দুটোর জন্যই জায়গা রেখেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Fear Was Not the Price",
          "bn": "ভয় ছিল না বিনিময়মূল্য"
        },
        "p": [
          {
            "en": "The order of their answer matters. The Muyassar says they were asking about the cause of their bliss, and as-Sa'di introduces 52:26 as their statement of what brought them to the joy they are in. So they do name their fear, and they name it first. But the next word is fa-manna: so Allah was gracious. They do not say: so we earned it. The fear is told as the road they walked; the reaching of the end is told as His favour, with Allah as the subject of both verbs.",
            "bn": "তাদের জবাবের ক্রম লক্ষ করার মতো। মুয়াসসার বলে, তারা নিজেদের সুখের কারণ জিজ্ঞেস করছিল। সা'দীও ৫২:২৬ আয়াতকে পরিচয় করান এভাবে: তারা যে আনন্দে আছে, সেখানে কিসে তাদের পৌঁছে দিয়েছে, এ তারই বিবরণ। তাই নিজেদের ভয়ের কথা তারা বলে, আর বলে সবার আগে। কিন্তু পরের শব্দটাই ফামান্না: তাই আল্লাহ অনুগ্রহ করেছেন। তারা বলে না, তাই আমরা তা অর্জন করেছি। ভয়টা তারা বলে চলার পথ হিসেবে। আর গন্তব্যে পৌঁছানোটা বলে তাঁর অনুগ্রহ হিসেবে। দুই ক্রিয়ারই কর্তা আল্লাহ: তিনি অনুগ্রহ করেছেন, তিনিই রক্ষা করেছেন।"
          },
          {
            "en": "Al-Qurtubi's note on 52:28 points the same way. We used to call on Him in the world, he explains, that He would be gracious to us with forgiveness for our shortcoming, taqsirina. People who had lived afraid and careful still asked pardon for falling short; they did not hold up their fear as payment. Ibn Kathir's word tasaddaqa, He gave to us as a gift, says the same from the other side. Yet nothing here makes the fear pointless: it is the first thing they chose to mention.",
            "bn": "৫২:২৮ আয়াতে কুরতুবীর ব্যাখ্যাও একই দিকে ইশারা করে। তাঁর ভাষ্যে, দুনিয়াতে আমরা তাঁকে ডাকতাম, যেন তিনি আমাদের তাকসীর, অর্থাৎ ত্রুটি আর ঘাটতি, ক্ষমা করে আমাদের প্রতি অনুগ্রহ করেন। যারা সারাজীবন ভয়ে আর সতর্কতায় কাটিয়েছে, তারাও ঘাটতির জন্য মাফ চাইত। নিজেদের ভয়কে তারা মূল্য হিসেবে পেশ করেনি। ইবন কাসীরের শব্দ তাসাদ্দাকা, তিনি আমাদের দান করেছেন, অন্য দিক থেকে একই কথা বলে। তবু এখানে ভয়কে অর্থহীন বলা হয়নি। কথা শুরু করতে গিয়ে প্রথমেই তারা ভয়ের কথা তুলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Wind That Scorches",
          "bn": "যে বাতাস ঝলসে দেয়"
        },
        "p": [
          {
            "en": "Wa-waqana 'adhaba s-samum: and He guarded us from the punishment of as-samum. Among his notes, al-Qurtubi gives the word's ordinary sense: as-samum is the hot wind, a feminine noun. The Arabs say samma yawmuna, our day has turned scorching, and such a day is masmum. He cites Abu 'Ubayda on usage: the samum blows by day, though it may come at night, while the harur blows by night, though it may come by day.",
            "bn": "ওয়া ওয়াকানা আযাবাস সামূম: আর তিনি আমাদের সামূমের আযাব থেকে রক্ষা করেছেন। কুরতুবী তাঁর আলোচনায় শব্দটির সাধারণ অর্থও দেন। সামূম মানে গরম বাতাস, আর শব্দটি স্ত্রীলিঙ্গ। আরবরা বলে সাম্মা ইয়াওমুনা, আমাদের দিনটা ঝলসানো হয়ে গেছে, আর এমন দিনকে বলা হয় মাসমূম। ব্যবহার নিয়ে তিনি আবু উবাইদার কথা আনেন। সামূম বয় দিনে, যদিও রাতেও আসতে পারে। আর হারূর বয় রাতে, যদিও দিনেও আসতে পারে।"
          },
          {
            "en": "Al-Qurtubi adds a detail that shows how wide the word could stretch: samum is sometimes used even for a blast of cold, though it is used far more for the blast of heat and sun, and he quotes a line of rajaz verse about a cold day and its samum. The Qur'an uses the word twice more. In 15:27 the jinn were created from nar as-samum, the fire of the samum. In 56:42 the companions of the left, named in 56:41, are fi samumin wa hamim, in scorching wind and scalding water.",
            "bn": "কুরতুবী আরেকটি তথ্য যোগ করেন, যা দেখায় শব্দটি কতদূর ছড়াতে পারত। কখনো কখনো ঠান্ডার ঝাপটাকেও সামূম বলা হয়, যদিও গরম আর রোদের ঝাপটার বেলায়ই শব্দটি অনেক বেশি চলে। প্রমাণ হিসেবে তিনি রাজায ছন্দের একটি পঙ্‌ক্তি উদ্ধৃত করেন, যেখানে ঠান্ডা দিনের সামূমের কথা আছে। কুরআনে শব্দটি আরও দুবার এসেছে। ১৫:২৭ আয়াতে জিনকে সৃষ্টি করা হয়েছে নারিস সামূম, সামূমের আগুন থেকে। আর ৫৬:৪২ আয়াতে বাম দিকের লোকেরা, যাদের কথা ৫৬:৪১ আয়াতে এসেছে, থাকবে ফী সামূমিন ওয়া হামীম, ঝলসানো হাওয়া আর ফুটন্ত পানির মধ্যে।"
          }
        ]
      },
      {
        "h": {
          "en": "Wind, Layer, or Fire",
          "bn": "হাওয়া, স্তর, নাকি আগুন"
        },
        "p": [
          {
            "en": "What, then, is 'adhab as-samum in this verse? The commentators give several answers, and they sit close together. Al-Qurtubi reports from al-Hasan that as-samum is one of the names of the Fire and one of the layers of Jahannam. Al-Baghawi reports al-Hasan more briefly: a name among the names of Jahannam. Al-Qurtubi then adds two more views under it is said: that it simply means the Fire, as one says Jahannam, and that it means the fire of the samum punishment. Neither commentator chooses among these.",
            "bn": "তাহলে এ আয়াতে আযাবুস সামূম বলতে কী বোঝায়? তাফসীরকারেরা কয়েকটি উত্তর দেন, আর উত্তরগুলো একে অপরের কাছাকাছি। কুরতুবী আল-হাসানের সূত্রে বলেন, সামূম আগুনের নামগুলোর একটি, আর জাহান্নামের স্তরগুলোর একটি স্তর। বাগাভী আল-হাসানের কথা আরও সংক্ষেপে আনেন: জাহান্নামের নামগুলোর একটি নাম। এরপর কুরতুবী 'বলা হয়' কথাটি জুড়ে আরও দুটি মত আনেন। একটি হল, এর অর্থ সোজা আগুন, যেমন বলা হয় জাহান্নাম। অন্যটি হল, এর অর্থ সামূম আযাবের আগুন। দুজনের কেউই এগুলোর মধ্যে একটিকে বেছে নেন না।"
          },
          {
            "en": "At-Tabari is the plainest: the punishment of as-samum is the punishment of the Fire, meaning He rescued us from the Fire and brought us into the Garden. He says the people of interpretation said the same, and cites Ibn Zayd: the punishment of as-samum is the punishment of the Fire. Al-Baghawi reports the same from al-Kalbi. As-Sa'di keeps the heat in view: the hot punishment, intense in its heat. The Muyassar joins the two: the samum of Jahannam, which is its fire and its heat.",
            "bn": "তাবারী সবচেয়ে সোজা কথা বলেন: সামূমের আযাব মানে আগুনের আযাব, অর্থাৎ তিনি আমাদের আগুন থেকে বাঁচিয়েছেন আর জান্নাতে প্রবেশ করিয়েছেন। তিনি বলেন, তাফসীরের আলেমরাও এমনই বলেছেন, আর ইবন যায়দের কথা উদ্ধৃত করেন: সামূমের আযাব হল আগুনের আযাব। বাগাভী কালবী থেকেও একই কথা আনেন। সা'দী উত্তাপের দিকটা চোখের সামনে রাখেন: এমন গরম আযাব, যার উত্তাপ প্রচণ্ড। মুয়াসসার দুটি দিককে মিলিয়ে দেয়: জাহান্নামের সামূম, অর্থাৎ তার আগুন আর তার উত্তাপ।"
          },
          {
            "en": "A few verses earlier, in 52:18, the surah itself reported the same rescue: wa-waqahum rabbuhum 'adhaba l-jahim, and their Lord guarded them from the punishment of the Blaze. There the surah speaks about them. Here they speak for themselves, with the same verb, waqa, and a different name for what they escaped. The account in the third person becomes a confession in the first. What the Qur'an had told the listener, the people of the Garden now tell one another, as something they lived through.",
            "bn": "কয়েক আয়াত আগে ৫২:১৮ আয়াতে সূরাটি নিজেই এ উদ্ধারের কথা জানিয়েছিল: ওয়া ওয়াকাহুম রাব্বুহুম আযাবাল জাহীম, আর তাদের রব তাদের জাহীমের আযাব থেকে রক্ষা করেছেন। সেখানে সূরাটি কথা বলছে তাদের সম্পর্কে। এখানে তারা কথা বলছে নিজেদের মুখে। ক্রিয়া সেই একই, ওয়াকা। শুধু যা থেকে তারা বেঁচেছে, তার নামটা ভিন্ন। অন্যের মুখে শোনা খবর এখানে হয়ে গেছে নিজের মুখের স্বীকারোক্তি। কুরআন যে কথা শ্রোতাকে জানিয়েছিল, জান্নাতবাসীরা এখন তা একে অপরকে বলছে নিজেদের জীবনের অভিজ্ঞতা হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Aisha Prayed With These Words",
          "bn": "এ শব্দে আয়েশার দু'আ"
        },
        "p": [
          {
            "en": "The answer closes in 52:28: we used to call on Him before; He is the Kind, the Merciful. The commentators read the calling in two ways. At-Tabari and al-Baghawi take it as worship offered sincerely to Him alone. Ibn Kathir takes it as pleading: we humbled ourselves before Him, and He answered us and gave us what we asked. As-Sa'di holds both together: it covers the call of worship and the call of asking, and what they asked for was to be guarded from as-samum and brought to the bliss.",
            "bn": "৫২:২৮ আয়াতে জবাব শেষ হয়: আগে আমরা তাঁকেই ডাকতাম, তিনিই পরম অনুগ্রহশীল, পরম দয়ালু। এ ডাকাকে তাফসীরকারেরা দুইভাবে পড়েন। তাবারী আর বাগাভীর কাছে এর অর্থ একমাত্র তাঁরই জন্য খালেস ইবাদত। ইবন কাসীরের কাছে এর অর্থ কাকুতি-মিনতি: আমরা তাঁর সামনে বিনয়ে নত হতাম, আর তিনি আমাদের ডাকে সাড়া দিয়ে যা চেয়েছি তা দিয়েছেন। সা'দী দুটোকে একসঙ্গে ধরেন। তাঁর মতে এতে ইবাদতের ডাক আর চাওয়ার ডাক দুটোই আছে। আর তারা চাইত, সামূম থেকে যেন রক্ষা পায় আর চিরসুখের নিয়ামতে পৌঁছায়।"
          },
          {
            "en": "Under that verse Ibn Kathir cites, from Ibn Abi Hatim, a chain running through al-A'mash and Masruq to 'Aisha (RA). She recited fa-manna Allahu 'alayna wa-waqana 'adhaba s-samum, inna kunna min qablu nad'uhu, innahu huwa l-barru r-rahim, and said: Allahumma, be gracious to us and guard us from the punishment of as-samum; You are the Kind, the Merciful. Al-A'mash was asked: in the prayer? He said: yes. This is a Companion's practice, not a saying of the Prophet ﷺ, and Ibn Kathir passes no grading on it.",
            "bn": "সে আয়াতের আলোচনায় ইবন কাসীর ইবন আবী হাতিমের সূত্রে একটি বর্ণনা আনেন, যার সনদ আ'মাশ আর মাসরূক হয়ে আয়েশা (রাঃ) পর্যন্ত গেছে। তিনি পড়লেন: ফামান্নাল্লাহু আলাইনা ওয়া ওয়াকানা আযাবাস সামূম, ইন্না কুন্না মিন কাবলু নাদঊহু, ইন্নাহু হুওয়াল বাররুর রাহীম। তারপর বললেন: হে আল্লাহ, আমাদের প্রতি অনুগ্রহ করুন আর সামূমের আযাব থেকে আমাদের রক্ষা করুন, নিশ্চয় আপনিই পরম অনুগ্রহশীল, পরম দয়ালু। আ'মাশকে জিজ্ঞেস করা হল: নামাযের মধ্যে? তিনি বললেন: হ্যাঁ। এটা একজন সাহাবীর আমল, নবী ﷺ-এর বাণী নয়। ইবন কাসীর এর মান সম্পর্কে কোনো মন্তব্য করেননি।"
          },
          {
            "en": "The report shows one way the verse can be carried: the words of the people of the Garden, said back to Allah as a request while still in this world. On the Prophetic side, no commentator consulted here attaches a sound hadith to 52:27. Ibn Kathir relays one Prophetic report from al-Bazzar's Musnad on 52:28, about the people of Paradise recalling the day they were forgiven, and he raises doubts about its chain himself; it is not used here.",
            "bn": "বর্ণনাটি দেখায়, আয়াতটিকে কীভাবে সঙ্গে রাখা যায়। জান্নাতবাসীদের মুখের কথা দুনিয়াতে থাকতেই আল্লাহর কাছে চাওয়া হিসেবে ফিরিয়ে বলা যায়। নবী ﷺ-এর হাদীসের দিক থেকে কথা হল, এখানে যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই ৫২:২৭ আয়াতের সঙ্গে কোনো সহীহ হাদীস জুড়ে দেয় না। ইবন কাসীর ৫২:২৮ আয়াতের আলোচনায় বাযযারের মুসনাদ থেকে নবী ﷺ-এর নামে বর্ণিত একটি রিওয়ায়াত আনেন। তাতে আছে, জান্নাতবাসীরা মনে করছে কোন দিন তাদের মাফ করা হয়েছিল। কিন্তু তার সনদ নিয়ে ইবন কাসীর নিজেই সন্দেহ তোলেন, তাই এখানে তা নেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear at Home, Thanks Hereafter",
          "bn": "ঘরে ভয়, পরকালে শোকর"
        },
        "p": [
          {
            "en": "Why fi ahlina, among our families? None of the commentators consulted explains the phrase beyond repeating it, so what follows is a reflection, not their reading. Home is where people are most at ease and least watched, so fear of Allah kept there is a show for nobody. It is also where life feels safest and the Day is easiest to forget. And the surah has just promised, in 52:21, that believing families will be joined again in the Garden.",
            "bn": "ফী আহলিনা, পরিবারের মাঝে, কেন বলা হল? এখানে দেখা কোনো তাফসীর শব্দগুলো আবার বলা ছাড়া এর আর ব্যাখ্যা দেয় না। তাই নিচের কথাগুলো চিন্তার খোরাক, তাফসীরকারদের মত নয়। ঘর এমন জায়গা, যেখানে মানুষ সবচেয়ে নিশ্চিন্ত, আর সবচেয়ে কম নজরে পড়ে। সেখানে আল্লাহর যে ভয় টিকে থাকে, তা কাউকে দেখানোর জন্য নয়। ঘরেই জীবন সবচেয়ে নিরাপদ মনে হয়, আর সেখানেই কিয়ামতের দিনকে ভুলে থাকা সবচেয়ে সহজ। তা ছাড়া সূরাটি এইমাত্র ৫২:২১ আয়াতে কথা দিয়েছে, ঈমানদার পরিবারগুলো জান্নাতে আবার মিলিত হবে।"
          },
          {
            "en": "Several practical lessons follow. First, let fear do what as-Sa'di says it did for them: lead to leaving sins and mending faults, not to despair. Their fear ended in a conversation of joy, paired with calling on Him (52:28). Second, keep that fear inside the house: in how we speak to a spouse, treat a child, or spend a private hour. Third, when safety comes, from a small harm here or the great harm hereafter, say what they said: Allah was gracious to us.",
            "bn": "এখান থেকে কয়েকটি বাস্তব শিক্ষা পাওয়া যায়। এক, সা'দীর কথামতো ভয় তাদের জন্য যা করেছিল, আপনার জন্যও তা-ই করতে দিন: গুনাহ ছাড়া আর দোষ শোধরানো, হতাশা নয়। তাদের ভয় শেষ হয়েছে আনন্দের আলাপে, আর তার সঙ্গী ছিল আল্লাহকে ডাকা (৫২:২৮)। দুই, সে ভয় ঘরের ভেতরে জাগিয়ে রাখুন: স্বামী বা স্ত্রীর সঙ্গে কথায়, সন্তানের সঙ্গে আচরণে, একান্ত সময় কাটানোয়। তিন, নিরাপত্তা যখন আসে, দুনিয়ার ছোট কোনো বিপদ থেকে হোক বা আখিরাতের বড় বিপদ থেকে, তখন তারা যা বলেছিল তা-ই বলুন: আল্লাহ আমাদের প্রতি অনুগ্রহ করেছেন।"
          },
          {
            "en": "Fourth, take the words of 52:27 and 52:28 into our own prayer, as the report from 'Aisha (RA) describes her doing: Allahumma, be gracious to us and guard us from the punishment of as-samum; You are the Kind, the Merciful. Fifth, keep the order of their answer. They mention what they did, and they credit the outcome to Allah. Gratitude here is not a feeling added at the end. It is how the people of the Garden tell their story, and ours can be told that way starting today.",
            "bn": "চার, ৫২:২৭ ও ৫২:২৮ আয়াতের শব্দগুলো নিজের দু'আয় তুলে নিন, যেমনটা আয়েশা (রাঃ) করতেন বলে বর্ণনায় এসেছে: হে আল্লাহ, আমাদের প্রতি অনুগ্রহ করুন আর সামূমের আযাব থেকে আমাদের রক্ষা করুন, নিশ্চয় আপনিই পরম অনুগ্রহশীল, পরম দয়ালু। পাঁচ, তাদের জবাবের ক্রমটা ধরে রাখুন। নিজেরা কী করেছে তা তারা বলে, আর ফলের কৃতিত্ব দেয় আল্লাহকে। এখানে শোকর শেষে জুড়ে দেওয়া কোনো অনুভূতি নয়। জান্নাতবাসীরা নিজেদের কাহিনি এভাবেই বলে। আমাদের কাহিনিও আজ থেকেই এভাবে বলা শুরু হতে পারে।"
          }
        ]
      }
    ]
  },
  "52:29": {
    "sections": [
      {
        "h": {
          "en": "Straight After the Garden",
          "bn": "জান্নাতের দৃশ্যের ঠিক পরে"
        },
        "p": [
          {
            "en": "Fa-dhakkir fa-ma anta bi-ni'mati rabbika bi-kahinin wa la majnun: so remind, for by the favour of your Lord you are neither a soothsayer nor a madman. Eight Arabic words, and they arrive straight after a long scene. For several verses the surah has been in the Garden, and the scene closes on the believers' own words: we used to call on Him before; He is the Most Kind, the Most Merciful (52:28). Then, with a single fa, the speech turns from the people of the Garden to the one who must remind those still in this world.",
            "bn": "ফাযাক্কির ফামা আনতা বিনি‘মাতি রাব্বিকা বিকাহিনিন ওয়ালা মাজনূন: কাজেই তুমি উপদেশ দিতে থাকো, তোমার রবের অনুগ্রহে তুমি গণকও নও, পাগলও নও। আরবিতে মাত্র আটটি শব্দ, আর সেগুলো আসে লম্বা এক দৃশ্যের ঠিক পরে। কয়েক আয়াত ধরে সূরাটি ছিল জান্নাতে। সেই দৃশ্য শেষ হয় মুমিনদের নিজেদের কথায়: আমরা আগে তাঁকেই ডাকতাম, তিনিই পরম উপকারী, পরম দয়ালু (৫২:২৮)। তারপর ছোট্ট একটি ‘ফা’ দিয়ে কথা জান্নাতবাসীদের থেকে সরে আসে তাঁর দিকে, যাঁকে এই দুনিয়ায় থাকা মানুষদের মনে করিয়ে দিতে হবে।"
          },
          {
            "en": "The commentators consulted here read the command as the Prophet's standing task. Ibn Kathir says Allah commands His Messenger ﷺ to convey His message to His servants and to remind them of what Allah sent down to him; then He clears him of what the people of slander and wickedness, ahl al-buhtan wa-l-fujur, threw at him. In Ibn Kathir's order the verse has two movements: an order, then a defence. The order is not withdrawn because of the charges. It comes first, and the charges are answered inside the same sentence.",
            "bn": "যে তাফসীরগুলো দেখা হয়েছে, সেগুলো আদেশটিকে নবী ﷺ-এর স্থায়ী দায়িত্ব হিসেবে পড়ে। ইবন কাসীর বলেন, আল্লাহ তাঁর রাসূল ﷺ-কে আদেশ করছেন, তিনি যেন বান্দাদের কাছে তাঁর বার্তা পৌঁছে দেন আর তাঁর উপর যা নাজিল হয়েছে তা দিয়ে তাদের মনে করিয়ে দেন। তারপর কুৎসা রটনাকারী আর পাপাচারী লোকেরা, আহলুল বুহতানি ওয়াল ফুজূর, তাঁর দিকে যা ছুড়ে মারত, আল্লাহ তা থেকে তাঁকে মুক্ত ঘোষণা করেন। তাই ইবন কাসীরের ক্রমে আয়াতের দুটি ধাপ: আগে আদেশ, পরে তাঁর পক্ষে জবাব। অপবাদের কারণে আদেশ ফিরিয়ে নেওয়া হয়নি। আদেশ এসেছে আগে, আর অপবাদের জবাব এসেছে সেই একই বাক্যের ভেতরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Remind Whom, and With What",
          "bn": "কাকে মনে করাবে, কী দিয়ে"
        },
        "p": [
          {
            "en": "The commentators differ, mildly, over whom the reminder is for. At-Tabari has Muhammad ﷺ told to remind those to whom he was sent, from his own people and others. Al-Qurtubi says: your people. Al-Baghawi names them as the people of Makkah. The Muyassar keeps to those to whom you were sent. As-Sa'di widens the circle openly: the people, their Muslims and their disbelievers alike. These read less as rival positions than as two frames, the first hearers in Makkah and the wider sending, and the texts set no argument between them.",
            "bn": "উপদেশ কাদের জন্য, তা নিয়ে তাফসীরকারদের কথায় হালকা পার্থক্য আছে। তাবারীর মতে নবী ﷺ-কে বলা হচ্ছে, যাদের কাছে তাঁকে পাঠানো হয়েছে তাদের মনে করিয়ে দিতে, তাঁর নিজের কওম হোক বা অন্যরা। কুরতুবী বলেন: তোমার কওমকে। বাগাভী তাদের পরিচয় দেন মক্কাবাসী বলে। মুয়াসসার এটুকুতেই থামে: যাদের কাছে তোমাকে পাঠানো হয়েছে। সা'দী পরিধিটা খোলাখুলি বড় করেন: সব মানুষ, তাদের মুসলিম আর কাফির দুই-ই। এগুলো পরস্পরবিরোধী মত মনে হয় না। দুটি দৃষ্টিকোণ বলা যায়: মক্কার প্রথম শ্রোতারা, আর রিসালাতের বড় পরিধি। লেখাগুলোতে এদের মধ্যে কোনো বিতর্ক নেই।"
          },
          {
            "en": "With what is he to remind? Al-Qurtubi, al-Baghawi and the Muyassar all say: with the Qur'an. Ibn Kathir says: with what Allah sent down to him. At-Tabari adds a phrase of his own, wa-'izhum bi-ni'ami llahi 'indahum: admonish them with the blessings of Allah that they have. As-Sa'di gives the purpose: so that Allah's proof stands against the wrongdoers, and those granted success are guided by his reminding. On his reading the reminder does two things at once. It guides whoever is open to it, and it removes the excuse of whoever is not.",
            "bn": "কী দিয়ে মনে করাবেন? কুরতুবী, বাগাভী আর মুয়াসসার তিনজনই বলেন: কুরআন দিয়ে। ইবন কাসীর বলেন: আল্লাহ তাঁর উপর যা নাজিল করেছেন তা দিয়ে। তাবারী নিজের একটি বাক্য যোগ করেন, ওয়া ‘ইযহুম বিনি‘আমিল্লাহি ‘ইনদাহুম: তাদের কাছে আল্লাহর যত নিয়ামত আছে, সেগুলোর কথা বলে তাদের নসিহত করো। সা'দী উদ্দেশ্যটা বলে দেন: যাতে জালিমদের বিরুদ্ধে আল্লাহর হুজ্জত প্রতিষ্ঠিত হয়, আর যাদের তাওফীক দেওয়া হয়েছে তারা তাঁর উপদেশে হিদায়াত পায়। তাঁর পাঠে নসিহত একসঙ্গে দুটি কাজ করে। যে মন খুলে রেখেছে, তাকে পথ দেখায়। আর যে খোলেনি, তার অজুহাত শেষ করে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "By Your Lord's Favour",
          "bn": "রবের অনুগ্রহের কথা"
        },
        "p": [
          {
            "en": "Between the command and the denial sits a short phrase, bi-ni'mati rabbika, by the favour of your Lord, and the commentators gloss it in several ways. For at-Tabari it is the favour of Allah upon you. The Muyassar makes it specific: Allah's favouring you with prophethood and with soundness of mind, rajahat al-'aql. Al-Qurtubi reads it as the message of your Lord, bi-risalati rabbik. Al-Baghawi reads it as His mercy and His protection, bi-rahmatihi wa-'ismatihi. As-Sa'di says: from Him and from His kindness, minhu wa-lutfihi.",
            "bn": "আদেশ আর অপবাদ নাকচের মাঝখানে ছোট একটি বাক্যাংশ: বিনি‘মাতি রাব্বিকা, তোমার রবের অনুগ্রহে। তাফসীরকারেরা একে নানাভাবে ব্যাখ্যা করেন। তাবারীর কাছে এটা তোমার উপর আল্লাহর অনুগ্রহ। মুয়াসসার আরও নির্দিষ্ট করে বলে: নবুওয়াত আর সুস্থ বিবেক-বুদ্ধি দিয়ে তোমার প্রতি আল্লাহর অনুগ্রহ, রাজাহাতুল ‘আকল। কুরতুবী পড়েন তোমার রবের রিসালাত হিসেবে, বিরিসালাতি রাব্বিক। বাগাভী পড়েন তাঁর রহমত আর তাঁর হেফাজত হিসেবে, বিরাহমাতিহি ওয়া ‘ইসমাতিহি। সা'দী বলেন: তাঁর পক্ষ থেকে, তাঁর দয়া থেকে, মিনহু ওয়া লুতফিহি।"
          },
          {
            "en": "Ibn Kathir gives no separate gloss. He restates the clause as lasta bi-hamdi llahi bi-kahin: you are not, praise be to Allah, a soothsayer. Each gloss names a different side of one gift, and together they make a point. What clears the Prophet ﷺ of the charge is not presented as his own achievement; it is something given to him. The prophethood, the sound mind, the protection, the message itself all come from his Lord, and the denial rests on them.",
            "bn": "ইবন কাসীর আলাদা কোনো ব্যাখ্যা দেন না। তিনি বাক্যটা নতুন করে বলেন এভাবে: লাসতা বিহামদিল্লাহি বিকাহিন, আলহামদুলিল্লাহ, তুমি গণক নও। প্রতিটি ব্যাখ্যা একই দানের একেকটা দিক তুলে ধরে, আর সব মিলিয়ে একটা কথা দাঁড়ায়। নবী ﷺ-কে অপবাদ থেকে যা মুক্ত করছে, তা তাঁর নিজের অর্জন হিসেবে আসেনি, এসেছে দান হিসেবে। নবুওয়াত, সুস্থ বুদ্ধি, হেফাজত, রিসালাত, সবই তাঁর রবের দেওয়া। আর অপবাদ নাকচ হচ্ছে এগুলোর ভিত্তিতেই।"
          },
          {
            "en": "Al-Qurtubi also records a grammatical disagreement over the phrase, and leaves it open. One view, introduced with qila, it is said, makes it an oath: by the favour of Allah, you are neither a soothsayer nor a madman. The other, also introduced with qila, says it is not an oath at all, but works the way one says, you are not, praise be to Allah, an ignorant man, meaning that Allah has cleared you of that. He states both and chooses neither, and this article leaves the question where he left it.",
            "bn": "কুরতুবী বাক্যাংশটি নিয়ে ব্যাকরণগত একটি মতভেদও উল্লেখ করেন, আর সেটা খোলা রাখেন। একটি মত তিনি আনেন 'বলা হয়' দিয়ে। এ মতে এটা শপথ: আল্লাহর অনুগ্রহের শপথ, তুমি গণকও নও, পাগলও নও। অন্য মতটিও তিনি আনেন 'বলা হয়' দিয়ে। এ মতে এটা শপথ নয়। কথাটা তেমন, যেমন কেউ বলে: আলহামদুলিল্লাহ, তুমি মূর্খ নও। অর্থাৎ আল্লাহ তোমাকে এ থেকে মুক্ত রেখেছেন। কুরতুবী দুটো মতই বলেন, কোনোটিকে বেছে নেন না। এ লেখাও প্রশ্নটা সেখানেই রেখে দিচ্ছে, যেখানে তিনি রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What a Kahin Claimed",
          "bn": "গণক কী দাবি করত"
        },
        "p": [
          {
            "en": "The first charge is kahin, usually rendered soothsayer. The consulted definitions agree on the core and differ in detail. Ibn Kathir: the one to whom a ra'iy, a familiar from the jinn, comes with a word picked up from the news of heaven. As-Sa'di: the one with a ra'iy from the jinn who brings him reports of some hidden things, to which he adds a hundred lies. Al-Qurtubi and al-Baghawi give the same wording: one who invents speech and tells what will happen tomorrow without revelation, min ghayri wahy.",
            "bn": "প্রথম অপবাদ: কাহিন, সাধারণত যার অনুবাদ গণক। যে সংজ্ঞাগুলো পাওয়া গেছে, সেগুলো মূল কথায় এক, খুঁটিনাটিতে আলাদা। ইবন কাসীর বলেন, গণক সে, যার কাছে জিনদের মধ্য থেকে একজন সঙ্গী, রায়ী, আসমানের খবর থেকে কুড়িয়ে পাওয়া একটা কথা নিয়ে আসে। সা'দীর সংজ্ঞায় তার একজন জিন-সঙ্গী আছে, যে তাকে কিছু গায়েবি খবর এনে দেয়, আর গণক তার সঙ্গে জুড়ে দেয় একশো মিথ্যা। কুরতুবী আর বাগাভী একই ভাষায় বলেন: যে মনগড়া কথা বানায় আর ওহি ছাড়াই আগামীকাল কী হবে তার খবর দেয়, মিন গাইরি ওয়াহয়।"
          },
          {
            "en": "The Muyassar's version is the shortest: one who tells of the unseen without knowledge. Set side by side, the definitions suggest why the charge could be made at all. A kahin also spoke of hidden things, so the accusers could try to file the Prophet ﷺ in a drawer the listeners already knew. The phrase min ghayri wahy marks the difference the verse insists on. In these definitions the soothsayer's source is a stolen scrap and a heap of invention; the clause in al-Qurtubi and al-Baghawi names what the Messenger had instead, which is revelation.",
            "bn": "মুয়াসসারের সংজ্ঞা সবচেয়ে ছোট: যে জ্ঞান ছাড়াই গায়েবের খবর দেয়। সংজ্ঞাগুলো পাশাপাশি রাখলে বোঝা যায়, অপবাদটা আদৌ তোলা গেল কীভাবে। গণকও গোপন বিষয়ের কথা বলত। তাই অপবাদকারীরা নবী ﷺ-কে শ্রোতাদের চেনা একটা দলে ফেলে দেওয়ার চেষ্টা করতে পারত। মিন গাইরি ওয়াহয়, ওহি ছাড়া: এই কথাটাই সেই পার্থক্য, যার উপর আয়াত জোর দেয়। এসব সংজ্ঞায় গণকের পুঁজি চুরি করা এক টুকরো কথা আর এক গাদা বানানো কথা। আর কুরতুবী ও বাগাভীর বাক্যাংশটি বলে দেয়, তার বদলে রাসূল ﷺ-এর কাছে কী ছিল: ওহি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Charge of Madness",
          "bn": "পাগল বলার অপবাদ"
        },
        "p": [
          {
            "en": "The second charge is majnun, madman. Ibn Kathir defines him as one whom the devil has struck down with his touch, yatakhabbatuhu sh-shaytanu mina l-mass. The Muyassar: one who does not understand what he says, as they claim. At-Tabari's gloss is unusual. He renders the denial as: nor a madman who has a ra'iy that tells him what he then reports to his people. In his reading the familiar spirit belongs to the madman as well. In Ibn Kathir's definitions, too, both charges point away from Allah: a familiar of the jinn for one, a devil's touch for the other.",
            "bn": "দ্বিতীয় অপবাদ: মাজনূন, পাগল। ইবন কাসীরের সংজ্ঞায় মাজনূন সে, যাকে শয়তান ছুঁয়ে দিয়ে দিশেহারা করে ফেলেছে, ইয়াতাখাব্বাতুহুশ শাইতানু মিনাল মাস। মুয়াসসার বলে: যে নিজের কথা নিজেই বোঝে না, যেমন তারা দাবি করে। তাবারীর ব্যাখ্যা একটু ভিন্ন। তিনি অপবাদ নাকচ করেন এভাবে: তুমি এমন পাগলও নও, যার একজন জিন-সঙ্গী আছে, সে তাকে খবর দেয় আর সে তা কওমকে শোনায়। তাঁর পাঠে জিন-সঙ্গী পাগলেরও থাকে। ইবন কাসীরের সংজ্ঞাতেও দুটো অপবাদই আল্লাহ ছাড়া অন্য উৎসের দিকে ইঙ্গিত করে: একটিতে জিন-সঙ্গী, অন্যটিতে শয়তানের ছোঁয়া।"
          },
          {
            "en": "As-Sa'di answers the charge with its opposite. A majnun is one who has lost his reason, faqid li-l-'aql; rather, he says, you are the most complete of people in reason, the farthest of them from the devils, the greatest of them in truthfulness, the most exalted and the most complete. At-Tabari closes his comment on another note: but you are the Messenger of Allah, and Allah does not forsake you; He helps you. One commentator answers with the Prophet's own qualities, the other with Allah's support, and the verse holds room for both.",
            "bn": "সা'দী অপবাদের জবাব দেন তার উল্টোটা দিয়ে। মাজনূন মানে বুদ্ধিহারা, ফাকিদুন লিল ‘আকল। তিনি বলেন, বরং তুমি মানুষের মধ্যে সবচেয়ে পূর্ণ বুদ্ধির অধিকারী, শয়তান থেকে সবচেয়ে দূরে, সত্যবাদিতায় সবার বড়, সবচেয়ে মর্যাদাবান আর পূর্ণ। তাবারী তাঁর ব্যাখ্যা শেষ করেন অন্য সুরে: বরং তুমি আল্লাহর রাসূল, আল্লাহ তোমাকে ছেড়ে দেন না, তিনি তোমাকে সাহায্য করেন। একজন জবাব দেন নবী ﷺ-এর নিজের গুণ দিয়ে, অন্যজন আল্লাহর সাহায্য দিয়ে। আয়াতে দুটোরই জায়গা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Was Saying It",
          "bn": "কারা এসব বলত"
        },
        "p": [
          {
            "en": "The commentators name the speakers in different ways. Ibn Kathir: the ignorant among the disbelievers of Quraysh. Al-Qurtubi says the verse answers what they said about the Prophet ﷺ, and he names names: 'Uqba ibn Abi Mu'ayt said he was mad, Shayba ibn Rabi'a said he was a sorcerer, and others said soothsayer, so Allah gave them the lie and answered them. Al-Baghawi says it came down about those who divided the passes of Makkah among themselves, accusing the Messenger of Allah ﷺ of soothsaying, sorcery, madness and poetry.",
            "bn": "কারা এসব বলত, তাফসীরকারেরা তা ভিন্ন ভিন্নভাবে বলেন। ইবন কাসীর বলেন: কুরাইশের কাফিরদের মধ্যে যারা মূর্খ। কুরতুবী বলেন, আয়াতটি নবী ﷺ সম্পর্কে তাদের কথার জবাব, আর তিনি নামও উল্লেখ করেন। উকবা ইবন আবী মু‘আইত বলেছিল, তিনি পাগল। শাইবা ইবন রাবী‘আ বলেছিল, তিনি জাদুকর। অন্যরা বলেছিল গণক। আল্লাহ তাদের মিথ্যাবাদী সাব্যস্ত করেন আর তাদের জবাব দেন। বাগাভী বলেন, আয়াতটি নাজিল হয়েছিল তাদের ব্যাপারে, যারা মক্কার গিরিপথগুলো নিজেদের মধ্যে ভাগ করে নিয়েছিল আর রাসূলুল্লাহ ﷺ-কে গণক, জাদুকর, পাগল ও কবি বলে অপবাদ দিত।"
          },
          {
            "en": "Al-Baghawi gives no chain for that statement in the text consulted here, and no other commentary consulted here repeats it, so it stands as his remark and is not treated as an established occasion of revelation. As-Sa'di adds a sharper point about the accusers: they used these words to turn people away from following him, while knowing that he was the farthest of people from them. On his reading the labels were not a mistaken judgement but a tactic, aimed at the listeners rather than at the truth.",
            "bn": "এখানে যে পাঠ দেখা হয়েছে, তাতে বাগাভী এ কথার কোনো সনদ দেননি, আর অন্য কোনো তাফসীরেও কথাটি নেই। তাই একে তাঁর মন্তব্য হিসেবেই রাখা হলো, প্রতিষ্ঠিত শানে নুযূল হিসেবে নয়। সা'দী অপবাদকারীদের সম্পর্কে আরও তীক্ষ্ণ একটি কথা বলেন। এসব কথা দিয়ে তারা মানুষকে তাঁর অনুসরণ থেকে ফেরাত, অথচ তারা জানত, এসব দোষ থেকে তিনি সব মানুষের চেয়ে দূরে। তাঁর পাঠে এই তকমাগুলো ভুল ধারণা ছিল না, ছিল কৌশল। নিশানা ছিল শ্রোতারা, সত্য নয়।"
          },
          {
            "en": "This needs saying plainly. The verse describes particular accusers in Makkah who met a messenger with slander, and it rejects what they said. It speaks only of what it names. It licenses nothing against any living person or community, and gives no one the right to cast a present-day neighbour as one of those accusers. Nor do the commentaries consulted here attach any hadith to this verse. The narrations in the Ma'arif al-Qur'an passage consulted with it concern 52:21, so none is quoted here.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি মক্কার নির্দিষ্ট কিছু অপবাদকারীর কথা বলে, যারা একজন রাসূলের মোকাবিলা করেছিল কুৎসা দিয়ে, আর আয়াত তাদের কথা নাকচ করে। আয়াত শুধু সেটুকুই বলে, যা তাতে আছে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। আজকের কোনো প্রতিবেশীকে সেই অপবাদকারীদের একজন বানিয়ে দেওয়ার অধিকারও কাউকে দেয় না। যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটি এ আয়াতের সঙ্গে কোনো হাদিস যুক্ত করেনি। এর সঙ্গে আনা মাআরিফুল কুরআনের অংশে যে বর্ণনাগুলো আছে, সেগুলো ৫২:২১ আয়াত নিয়ে। তাই এখানে কোনো হাদিস উদ্ধৃত হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Order Before the Answer",
          "bn": "জবাবের আগে আদেশ"
        },
        "p": [
          {
            "en": "Read the verse again in its own order. The command comes first, fa-dhakkir, and the denial after it, fa-ma anta. As-Sa'di ties them together with wa-li-hadha, and for this reason. The Prophet ﷺ is to remind people without minding the words of the deniers, their harm, or the sayings with which they turn people from following him; and for that reason Allah denied every defect they threw at him. The defence is not a pause in the work for a hearing. It is the ground on which the work goes on.",
            "bn": "আয়াতটা আবার তার নিজের ক্রমে পড়ুন। আগে আদেশ, ফাযাক্কির। পরে অপবাদ নাকচ, ফামা আনতা। সা'দী দুটোকে জুড়ে দেন একটি কথায়: ওয়া লিহাযা, এ কারণেই। নবী ﷺ মানুষকে মনে করিয়ে যাবেন। অস্বীকারকারীদের কথা, তাদের দেওয়া কষ্ট, মানুষকে তাঁর অনুসরণ থেকে ফেরানোর কথাবার্তা, কোনোটারই পরোয়া করবেন না। আর এ কারণেই তারা তাঁর উপর যত দোষ চাপাত, আল্লাহ সবই নাকচ করে দিলেন। আত্মপক্ষ সমর্থনের শুনানির জন্য কাজ থামানো হয়নি। এই নাকচের উপর দাঁড়িয়েই কাজ চলতে থাকে।"
          },
          {
            "en": "The next verses press the matter further. Do they say he is a poet for whom they await the turns of fate (52:30)? Do their minds command them to this (52:32)? Do they say he made it up (52:33)? Then comes a challenge: let them bring a speech like it, if they are truthful (52:34). Those verses have their own ground, and this article does not open them. It is enough to see that 52:29 is the first in a run of answers, and that the run begins with an instruction to keep going.",
            "bn": "পরের আয়াতগুলো বিষয়টাকে আরও সামনে নেয়। তারা কি বলে, সে এক কবি, আমরা তার জন্য কালের বিপদের অপেক্ষায় আছি (৫২:৩০)? তাদের বুদ্ধি কি তাদের এ কথা বলতে বলে (৫২:৩২)? তারা কি বলে, সে নিজে বানিয়ে নিয়েছে (৫২:৩৩)? তারপর আসে চ্যালেঞ্জ: তারা সত্যবাদী হলে এর মতো একটি বাণী নিয়ে আসুক (৫২:৩৪)। সেই আয়াতগুলোর নিজস্ব আলোচনা আছে, এ লেখা সেগুলো খুলছে না। এটুকু দেখাই যথেষ্ট যে ৫২:২৯ এক সারি জবাবের প্রথমটি, আর সেই সারি শুরু হয়েছে কাজ চালিয়ে যাওয়ার আদেশ দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Labels and the Listener",
          "bn": "তকমা আর শ্রোতা"
        },
        "p": [
          {
            "en": "No one today carries what the Prophet ﷺ carried, and the clearing in this verse was his. A reader who meets criticism has no right to cast it as the slander of Quraysh and himself as beyond reproach. The verse's lesson for the reader runs the other way. The accusers' tool was a label that made the message unnecessary to answer, and that tool is still within reach of anyone who does not want to hear something.",
            "bn": "নবী ﷺ যা বহন করেছেন, আজ কেউ তা বহন করে না। এ আয়াতে যে নির্দোষ ঘোষণা, তা তাঁরই জন্য। কেউ সমালোচনার মুখে পড়লে তা কুরাইশের কুৎসা বলে উড়িয়ে দেওয়ার, আর নিজেকে সব দোষের ঊর্ধ্বে ভাবার অধিকার তার নেই। পাঠকের জন্য আয়াতের শিক্ষা বরং উল্টো দিকে। অপবাদকারীদের হাতিয়ার ছিল একটা তকমা, যা লাগিয়ে দিলে বার্তার জবাব দেওয়ার আর দরকার পড়ে না। কোনো কথা যে শুনতে চায় না, সেই হাতিয়ার আজও তার হাতের নাগালে।"
          },
          {
            "en": "So the first use of the verse is a test of the listener. When a reminder reaches me, do I answer what was said, or do I name the person who said it? Old-fashioned, naive, too strict: labels like these can do the work that kahin and majnun once did, and spare me the trouble of weighing the words. At-Tabari's gloss on the command, admonish them with the blessings of Allah that they have, suggests what a reminder often carries: less an accusation than a list of gifts already received.",
            "bn": "তাই আয়াতের প্রথম কাজ শ্রোতার পরীক্ষা। কোনো নসিহত আমার কাছে পৌঁছালে আমি কি বলা কথাটার জবাব দিই, নাকি যে বলল তাকে একটা নাম দিয়ে দিই? সেকেলে, সরল, বেশি কড়া: এমন তকমা আজ সেই কাজটাই করতে পারে, যা একসময় গণক আর পাগল শব্দ দুটো করত। কথাগুলো ওজন করার ঝামেলা থেকে তা আমাকে রেহাই দেয়। তাবারী আদেশটির ব্যাখ্যায় বলেছেন, তাদের কাছে আল্লাহর যে নিয়ামতগুলো আছে, তা দিয়ে নসিহত করো। এতে বোঝা যায়, নসিহত অনেক সময় অভিযোগ নয়। বরং আগেই পাওয়া উপহারের একটা তালিকা।"
          },
          {
            "en": "The second use is for whoever has a true word to pass on, to family, to a friend, to a circle that meets to learn. Mockery may come. As as-Sa'di reads the command to the Prophet ﷺ, mockery was no reason for him to stop, and it is no better reason for us. What makes a reminder worth giving is the favour of the Lord behind it, the favour this verse names, and not the approval of whoever hears it. So remind, gently and truthfully, and leave the weighing of the words to the listener and to Allah.",
            "bn": "দ্বিতীয় কাজ তার জন্য, যার কাছে পৌঁছে দেওয়ার মতো সত্য কথা আছে: পরিবারের কাছে, বন্ধুর কাছে, শেখার কোনো মজলিসে। ঠাট্টা আসতে পারে। নবী ﷺ-এর প্রতি আদেশটা সা'দী যেভাবে পড়েন, তাতে ঠাট্টা তাঁর থেমে যাওয়ার কারণ ছিল না। আমাদের জন্যও তা থামার ভালো কারণ নয়। নসিহতের মূল্য আসে তার পেছনে থাকা রবের অনুগ্রহ থেকে, যে অনুগ্রহের কথা এই আয়াত বলছে। শ্রোতার বাহবা থেকে নয়। তাই নরমভাবে, সত্য কথায় মনে করিয়ে দিন। আর কথাগুলো ওজন করার ভার ছেড়ে দিন শ্রোতা আর আল্লাহর উপর।"
          }
        ]
      }
    ]
  },
  "52:30": {
    "sections": [
      {
        "h": {
          "en": "A Third Label, With a Plan",
          "bn": "তৃতীয় তকমা, সঙ্গে একটা ফন্দি"
        },
        "p": [
          {
            "en": "Am yaquluna sha'irun natarabbasu bihi rayba l-manun: or do they say, a poet, for whom we await the blow of fate? The verse before has just cleared the Prophet ﷺ of two names, soothsayer and madman (52:29). Here is a third, and this one arrives with a plan attached. Of the seven Arabic words, one is the label, sha'ir, and the last four are the plan: we wait for him, for rayb al-manun. Ibn Kathir opens by saying that Allah is rebuking them for what they said about the Messenger.",
            "bn": "আম ইয়াকূলূনা শাইরুন নাতারাব্বাসু বিহী রাইবাল মানূন: নাকি তারা বলে, সে একজন কবি, আমরা তার উপর কালের আঘাত নেমে আসার অপেক্ষায় আছি? ঠিক আগের আয়াতে নবী ﷺ-কে দুটি নাম থেকে মুক্ত করা হয়েছে, গণক আর পাগল (৫২:২৯)। এখানে এল তৃতীয় নাম, আর তার সঙ্গে বাঁধা একটা ফন্দি। আরবির সাতটি শব্দের মধ্যে তকমা একটি, শাইর। শেষের চারটি জুড়ে ফন্দিটা: আমরা তার জন্য রাইবুল মানূনের অপেক্ষায় আছি। ইবন কাসীর শুরুতেই বলেন, রাসূল সম্পর্কে তারা যা বলেছে, আল্লাহ এখানে তার জন্য তাদের তিরস্কার করছেন।"
          },
          {
            "en": "The opening am is not a real question. Al-Qurtubi quotes Sibawayh, that people were addressed in the way their own speech runs, and then an-Nahhas, who calls this well said but unexplained. What Sibawayh means, an-Nahhas says, is that the Arabs use am to leave one topic for another. In the Book of Allah such a turn serves to make people own what they did and to rebuke them for it, and the grammarians express it with bal, rather. At-Tabari and al-Baghawi gloss it exactly so: rather, they say.",
            "bn": "শুরুর আম শব্দটি আসলে জানতে চাওয়ার প্রশ্ন নয়। কুরতুবী প্রথমে সিবাওয়াইহর কথা আনেন: মানুষের নিজেদের কথা যেভাবে চলে, তাদের সঙ্গে সেভাবেই কথা বলা হয়েছে। তারপর আনেন নাহহাসকে। তিনি বলেন, কথাটা সুন্দর, তবে খুলে বলা হয়নি। সিবাওয়াইহ বোঝাতে চান, আরবরা একটি প্রসঙ্গ ছেড়ে অন্য প্রসঙ্গে যেতে আম ব্যবহার করে। আল্লাহর কিতাবে এমন মোড় আসে মানুষকে তার কাজ স্বীকার করাতে আর তিরস্কার করতে। ব্যাকরণবিদেরা এর অর্থ বোঝান বাল দিয়ে, মানে বরং। তাবারী আর বাগাভী ঠিক এভাবেই পড়েন: বরং তারা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Word in Four Surahs",
          "bn": "চার সূরায় একই শব্দ"
        },
        "p": [
          {
            "en": "The word sha'ir, a poet, comes four times in the Qur'an. In 21:5, in 37:36 and here it is in the deniers' mouths; in 69:41 Allah denies it outright. As-Sa'di unfolds what they meant: that he speaks poetry, and that what he brought is poetry. He answers with a verse from Ya Sin: We did not teach him poetry, nor is it fitting for him (36:69). The reflections on 36:69 and 69:41 set out why the title never fitted. Al-Baghawi identifies the speakers by what they did: they are the dividers and the guessers, al-muqtasimin al-kharrasin.",
            "bn": "শাইর, অর্থাৎ কবি, শব্দটি কুরআনে এসেছে চারটি জায়গায়। ২১:৫, ৩৭:৩৬ আর এই আয়াতে শব্দটা অস্বীকারকারীদের মুখে। ৬৯:৪১ আয়াতে আল্লাহ সরাসরি তা নাকচ করেন। তারা কী বোঝাতে চাইত, সা'দী তা খুলে বলেন: তিনি কবিতা বলেন, আর যা নিয়ে এসেছেন তা কবিতা। সা'দী জবাব দেন সূরা ইয়াসীনের আয়াত দিয়ে: আমি তাঁকে কবিতা শেখাইনি, তা তাঁর জন্য শোভনও নয় (৩৬:৬৯)। নামটা কেন কখনোই খাটেনি, ৩৬:৬৯ ও ৬৯:৪১ আয়াতের আলোচনায় তা বলা আছে। বাগাভী বক্তাদের চেনান তাদের কাজ দিয়ে: এরা সেই ভাগাভাগি করা, আন্দাজে কথা বলা লোক, আল-মুকতাসিমীন আল-খাররাসীন।"
          },
          {
            "en": "None of this makes poetry itself a fault. The verse weighs no poem; it reports a name used so that revelation need not be heard. The reflection on 26:227 carries the care that Ma'arif al-Qur'an takes on this point, along with the report of Ubayy ibn Ka'b (RA) that the Prophet ﷺ found wisdom in some poetry, which al-Bukhari records (6145). A good poem can be welcomed as a good poem. The wrong in 52:30 lies elsewhere: in filing the speech of Allah under a human craft, and then treating the filing as an answer.",
            "bn": "এতে কবিতা নিজে দোষের কিছু হয়ে যায় না। আয়াতটি কোনো কবিতার বিচার করছে না। এটা শুধু এমন এক নামের কথা জানাচ্ছে, যা দেওয়া হয়েছিল যাতে ওহি শুনতে না হয়। এ ব্যাপারে মাআরিফুল কুরআন কতটা সাবধানে কথা বলে, ২৬:২২৭ আয়াতের আলোচনায় তা আছে। সেখানে উবাই ইবন কা'ব (রাঃ)-এর বর্ণনাও আছে যে নবী ﷺ কিছু কবিতায় প্রজ্ঞা দেখেছেন, বুখারী তা এনেছেন (৬১৪৫)। ভালো কবিতাকে ভালো কবিতা হিসেবেই নেওয়া যায়। ৫২:৩০ আয়াতের অন্যায়টা অন্য জায়গায়: আল্লাহর কালামকে মানুষের কারিগরির খাতায় তুলে দেওয়া, তারপর সেটাকেই জবাব ভেবে নেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Rayb Without Its Usual Meaning",
          "bn": "রাইব, তবে চেনা অর্থে নয়"
        },
        "p": [
          {
            "en": "A reader who knows la rayba fih, there is no doubt in it (2:2), expects rayb to mean doubt. Here it does not. Al-Qurtubi passes on a saying through as-Suddi, from Abu Malik, from Ibn 'Abbas (RA): rayb in the Qur'an is doubt, except in one place, in at-Tur, rayb al-manun, where it means hawadith al-umur, the things that happen. Al-Qurtubi adds no judgement on that chain. On this account the deniers are not wavering about anything. They are sure of what is coming, and only its hour is unknown to them.",
            "bn": "লা রাইবা ফীহ, এতে কোনো সন্দেহ নেই (২:২), এ কথা যাঁর জানা, তিনি রাইব শুনলেই সন্দেহ বুঝবেন। এখানে অর্থটা তা নয়। কুরতুবী একটি কথা আনেন সুদ্দীর সূত্রে, তিনি আবু মালিক থেকে, তিনি ইবন আব্বাস (রাঃ) থেকে: কুরআনে রাইব মানে সন্দেহ, শুধু এক জায়গা বাদে। সেটা সূরা তূরে, রাইবুল মানূন। সেখানে এর অর্থ হাওয়াদিসুল উমূর, যা যা ঘটে। সনদটি নিয়ে কুরতুবী কোনো মন্তব্য করেন না। এ হিসেবে অস্বীকারকারীরা এখানে দোটানায় নেই। কী আসছে, তা নিয়ে তারা নিশ্চিত। শুধু কখন আসবে, সেটা জানে না।"
          },
          {
            "en": "The other glosses of rayb stay close to that. At-Tabari has hawadith ad-dahr, the events of time. Al-Baghawi adds a second noun, wa-surufihi, and its turns. Ibn Kathir chooses a harder word, qawari' ad-dahr, the blows with which time strikes. Abu Sinan, in at-Tabari, says rayb ad-dunya, the rayb of this world. Each of them describes something that befalls a person from outside, unasked. What the deniers hoped for, then, was not that they would defeat him. It was that something would happen to him.",
            "bn": "রাইবের অন্য ব্যাখ্যাগুলোও এর কাছাকাছি। তাবারী বলেন হাওয়াদিসুদ দাহর, কালের ঘটনা। বাগাভী আরেকটি শব্দ জুড়ে দেন, ওয়া সুরূফিহী, আর তার ওলটপালট। ইবন কাসীর বেছে নেন আরও শক্ত শব্দ, কাওয়ারিউদ দাহর, কাল যেসব আঘাত হানে। তাবারীর বর্ণনায় আবু সিনান বলেন রাইবুদ দুনইয়া, এই দুনিয়ার রাইব। প্রতিটি ব্যাখ্যাই এমন কিছুর কথা বলে, যা না চাইতেই বাইরে থেকে মানুষের উপর এসে পড়ে। তাহলে ওদের আশাটা এই ছিল না যে ওরা তাঁকে হারিয়ে দেবে। আশা ছিল, তাঁর একটা কিছু হয়ে যাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "How Manun Got Its Name",
          "bn": "মানূন নামটা এল কোথা থেকে"
        },
        "p": [
          {
            "en": "Al-manun appears nowhere else in the Qur'an. Al-Baghawi says it can mean time and it can mean death, and that both were given the name for one reason: they cut off the appointed span. Al-Qurtubi collects more. Al-Asma'i took al-manun as the night and the day, which shrink lifetimes and sever their terms. He is also reported to have linked it to munna, strength, because time carries off the strength of a living creature, and death does the same. Abu 'Ubayda thought of weakening, from the phrase habl manin, a rope gone weak.",
            "bn": "আল-মানূন শব্দটি কুরআনে আর কোথাও আসেনি। বাগাভী বলেন, এর অর্থ কালও হয়, মৃত্যুও হয়। দুটোর এই নাম একই কারণে: দুটোই নির্ধারিত আয়ু কেটে দেয়। কুরতুবী আরও কিছু কথা জড়ো করেন। আসমাঈর মতে আল-মানূন হলো রাত আর দিন, যারা জীবন কমিয়ে আনে আর মেয়াদ ছিন্ন করে। তাঁর থেকে আরেকটি কথাও বর্ণিত: শব্দটির যোগ মুন্নাহ-র সঙ্গে, যার মানে শক্তি। কাল জীবের শক্তি নিয়ে যায়, মৃত্যুও তা-ই করে। আবু উবায়দা ভেবেছেন দুর্বল করার কথা, হাবলুন মানীন থেকে, মানে দুর্বল হয়ে যাওয়া দড়ি।"
          },
          {
            "en": "So the word may hold a cutting, a draining or a fraying, and in each of them days do the work quietly. The linguists could not even agree whether it is singular or plural: for al-Farra' it is both, for al-Asma'i a singular with no plural, for al-Akhfash a plural with no singular. For the sense of time al-Qurtubi quotes the poet Abu Dhu'ayb: is it over al-manun and its blow that you grieve, when time gives no satisfaction to one who frets? (our translation)",
            "bn": "শব্দটার ভেতরে তাহলে কাটা, নিংড়ে নেওয়া কিংবা ক্ষয়ে যাওয়ার ছবি থাকতে পারে। তিনটিতেই কাজটা চুপচাপ করে যায় দিনগুলো। শব্দটি একবচন না বহুবচন, তা নিয়েও ভাষাবিদেরা একমত হননি। ফাররার মতে দুটোই। আসমাঈর মতে একবচন, যার বহুবচন নেই। আখফাশের মতে বহুবচন, যার একবচন নেই। কাল অর্থের পক্ষে কুরতুবী কবি আবু যুআইবের একটি চরণ আনেন: মানূন আর তার আঘাত নিয়েই কি তোমার এত ব্যথা? যে অস্থির হয়, কাল তো তার মন রাখে না। (আমাদের অনুবাদ)"
          }
        ]
      },
      {
        "h": {
          "en": "Time's Turns or Death Itself",
          "bn": "কালের ওলটপালট, নাকি মৃত্যুই"
        },
        "p": [
          {
            "en": "What, then, were they waiting for? At-Tabari sets out the answers by name. Mujahid, by two routes, said the events of time. Ibn 'Abbas (RA), also by two routes, said death; so did Qatada and Ibn Zayd. Abu Sinan split the phrase, taking rayb as the rayb of this world and al-manun as death. Al-Qurtubi reports that Mujahid split it another way: rayb al-manun is the events of time, and al-manun is time itself. As-Sa'di and the Muyassar say simply that they were waiting for his death.",
            "bn": "তাহলে ওরা কিসের অপেক্ষায় ছিল? তাবারী উত্তরগুলো নাম ধরে ধরে সাজান। মুজাহিদ, দুটি সূত্রে, বলেছেন কালের ঘটনা। ইবন আব্বাস (রাঃ), তিনিও দুটি সূত্রে, বলেছেন মৃত্যু। কাতাদা আর ইবন যায়দও তা-ই বলেছেন। আবু সিনান কথাটা ভাগ করে নেন: রাইব হলো এই দুনিয়ার রাইব, আর আল-মানূন মৃত্যু। কুরতুবী জানান, মুজাহিদ ভাগ করেছেন অন্যভাবে: রাইবুল মানূন কালের ঘটনা, আর আল-মানূন খোদ কাল। সা'দী আর মুয়াসসার সোজাসুজি বলেন, ওরা তাঁর মৃত্যুর অপেক্ষায় ছিল।"
          },
          {
            "en": "Ibn 'Abbas (RA) is thus reported on both sides: death in at-Tabari, and the things that happen in the saying al-Qurtubi passes on, though al-Qurtubi also gives him death as the meaning of al-manun alone. At-Tabari does not make a quarrel of it. His own paraphrase has room for both: the events of time, which will spare us him by a death or by some ruinous mishap. Ibn Kathir joins them too, with time's blows for the phrase and death for its second word. The difference is recorded here and not decided.",
            "bn": "দেখা যাচ্ছে, ইবন আব্বাস (রাঃ) থেকে দুদিকের কথাই এসেছে। তাবারীতে মৃত্যু, আর কুরতুবীর আনা কথাটিতে যা যা ঘটে। অবশ্য শুধু আল-মানূনের অর্থ হিসেবে কুরতুবীও তাঁর থেকে মৃত্যুই আনেন। তাবারী একে ঝগড়া বানান না। তাঁর নিজের ব্যাখ্যায় দুটোরই জায়গা আছে: কালের ঘটনা, যা কোনো মৃত্যু বা সর্বনাশা দুর্ঘটনা দিয়ে আমাদের তার হাত থেকে রেহাই দেবে। ইবন কাসীরও দুটোকে মেলান: গোটা কথাটার অর্থ কালের আঘাত, আর দ্বিতীয় শব্দটির অর্থ মৃত্যু। পার্থক্যটা এখানে শুধু তুলে রাখা হলো, মীমাংসা করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Couplet, Quoted for Both",
          "bn": "এক চরণ, দুই মতের সাক্ষী"
        },
        "p": [
          {
            "en": "An old line shows how near the two senses are. Al-Qurtubi quotes it without naming the poet: wait for rayb al-manun to reach her; perhaps one day she will be divorced, or her husband will die (our translation). He sets it beside the gloss the things that happen. At-Tabari quotes a version of the same line, its second half worded differently, straight after Ibn Zayd's gloss, death. Inside the line itself the man who waits does not mind which it is. A divorce would serve him as well as a funeral. He only needs time to do something.",
            "bn": "দুটি অর্থ কত কাছাকাছি, পুরোনো একটি চরণে তা ধরা পড়ে। কুরতুবী কবির নাম না বলে চরণটি আনেন: তার উপর রাইবুল মানূন নেমে আসার অপেক্ষা করো। হয়তো একদিন তার তালাক হবে, কিংবা তার স্বামী মারা যাবে। (আমাদের অনুবাদ) তিনি এটি রাখেন যা যা ঘটে, এই ব্যাখ্যার পাশে। তাবারী একই চরণের আরেকটি রূপ আনেন, যার শেষ অর্ধেকের শব্দ আলাদা। তিনি আনেন ইবন যায়দের ব্যাখ্যা মৃত্যু-র ঠিক পরে। চরণের ভেতরে যে লোকটা অপেক্ষায় আছে, তার কাছে কোনটা ঘটল তা বড় কথা নয়। জানাজায় যেমন তার কাজ হবে, তালাকেও তেমনি। তার শুধু দরকার, সময় একটা কিছু ঘটাক।"
          },
          {
            "en": "The deniers' sentence has the same shape. Al-Akhfash, in al-Qurtubi, hears a dropped preposition in it: we wait with him until rayb al-manun, just as one may say qasadtu Zaydan or qasadtu ila Zayd, I made for Zayd. Ibn Kathir fills in the mood: we will give him time and bear with him until death comes to him, and then we will have rest from him and from his affair. The reflection on 9:52 tells what else this verb of waiting can carry, from a man who holds back his grain until the price climbs.",
            "bn": "অস্বীকারকারীদের বাক্যের গড়নও এ রকম। কুরতুবীর বর্ণনায় আখফাশ এখানে একটা উহ্য অব্যয় দেখতে পান: আমরা তাকে নিয়ে অপেক্ষা করব রাইবুল মানূন পর্যন্ত। যেমন কাসাদতু যায়দান আর কাসাদতু ইলা যায়দ দুভাবেই বলা চলে, মানে আমি যায়দের দিকে গেলাম। ভেতরের মনোভাবটা ইবন কাসীর ফুটিয়ে তোলেন: মৃত্যু না আসা পর্যন্ত আমরা তাকে সময় দেব, সহ্য করব। তারপর তার থেকে আর তার ব্যাপারটা থেকে আমরা নিস্তার পাব। অপেক্ষার এই ক্রিয়াটি আর কী বহন করতে পারে, ৯:৫২ আয়াতের আলোচনায় তা আছে। সেখানে একজন লোক দাম চড়ার আশায় শস্য আটকে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Poets Who Had Already Died",
          "bn": "যে কবিরা আগেই মারা গেছেন"
        },
        "p": [
          {
            "en": "Why poet, for a plan like this? Qatada, in at-Tabari, reports the talk: wait for Muhammad's death, and it will spare you him, as it spared you the poet of this clan and the poet of that. A poet's sting lasted as long as the poet. The report of a council of Quraysh that named two such poets, which at-Tabari also carries through Ibn Ishaq, is given in the reflection on 52:31; 8:30 tells of the plot itself. At-Tabari relays it with its chain and no verdict, and it is not treated here as an established occasion.",
            "bn": "এমন ফন্দির সঙ্গে কবি নামটাই কেন? তাবারীতে কাতাদা ওদের কথাবার্তা জানান: মুহাম্মাদের মৃত্যুর অপেক্ষা করো, তা-ই তোমাদের রেহাই দেবে, যেমন রেহাই দিয়েছে অমুক গোত্রের কবি আর তমুক গোত্রের কবি থেকে। কবির খোঁচা টিকত ততদিন, যতদিন কবি বাঁচতেন। কুরাইশের এক পরামর্শসভার বর্ণনায় এমন দুজন কবির নাম আছে। ইবন ইসহাকের সূত্রে তাবারীও সেটি আনেন। ৫২:৩১ আয়াতের আলোচনায় তা বলা হয়েছে, আর ষড়যন্ত্রের কথা আছে ৮:৩০ আয়াতে। তাবারী সনদসহ বর্ণনাটি দেন, কিন্তু মান নিয়ে রায় দেন না। তাই এখানে একে প্রতিষ্ঠিত শানে নুযূল ধরা হচ্ছে না।"
          },
          {
            "en": "A second calculation was more personal. Ad-Dahhak, in al-Qurtubi, and al-Baghawi in his own comment both record it: his father died young, so perhaps he will die as his father did. Al-Baghawi adds the rest of the hope, that his companions would then scatter. They had taken a family's loss and made a forecast out of it. The Qur'an speaks of the same early loss in another voice altogether, as a place where his Lord's care was shown: did He not find you an orphan and give you shelter (93:6)?",
            "bn": "আরেকটা হিসাব ছিল আরও ব্যক্তিগত। কুরতুবীর বর্ণনায় দাহহাক আর নিজের ব্যাখ্যায় বাগাভী, দুজনেই সেটা জানান: তার বাবা অল্প বয়সে মারা গেছেন, সে-ও হয়তো বাবার মতোই মারা যাবে। আশার বাকি অংশটা যোগ করেন বাগাভী: তখন তার সঙ্গীরাও ছড়িয়ে পড়বে। একটি পরিবারের শোককে ওরা বানিয়ে ফেলেছিল ভবিষ্যতের হিসাব। সেই একই অল্প বয়সের শোকের কথা কুরআন বলে একেবারে অন্য সুরে। সেখানে তা তাঁর রবের যত্ন প্রকাশ পাওয়ার জায়গা: তিনি কি আপনাকে এতিম পাননি, তারপর আশ্রয় দেননি (৯৩:৬)?"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Calculation Failed",
          "bn": "হিসাবটা যেখানে ভুল হলো"
        },
        "p": [
          {
            "en": "As-Sa'di puts their conclusion in two words, fa-sa-yabtulu amruhu: and so his affair will come to nothing. Everything rests on that step. If the Qur'an were his poem, it might fade with him. Al-Qurtubi gives the answer on 21:34, a verse he says came down when they spoke of waiting for rayb al-manun, though he names no chain: prophets died before you, and Allah took charge of His religion with help and protection, and so We shall guard your religion and your law. The reflection on 21:35 takes that up.",
            "bn": "ওদের সিদ্ধান্তটা সা'দী বলেন আরবির দুটি শব্দে, ফাসাইয়াবতুলু আমরুহূ: তাহলেই তার ব্যাপারটা ভেস্তে যাবে। সবকিছু দাঁড়িয়ে আছে এই এক ধাপের উপর। কুরআন তাঁর লেখা কবিতা হলে তাঁর সঙ্গে তা মুছে যেতেও পারত। জবাবটা কুরতুবী দেন ২১:৩৪ আয়াতে। তিনি বলেন, ওরা রাইবুল মানূনের অপেক্ষার কথা তোলায় আয়াতটি নাযিল হয়, তবে কোনো সনদ দেন না। জবাবটা এই: আপনার আগেও নবীরা মারা গেছেন, আর আল্লাহ সাহায্য ও হেফাজত দিয়ে নিজের দ্বীনের ভার নিয়েছেন। তেমনি আমি আপনার দ্বীন আর আপনার শরিয়ত হেফাজত করব। ২১:৩৫ আয়াতের আলোচনায় এ কথা আরও আছে।"
          },
          {
            "en": "Notice that the Qur'an never disputed the part they were sure of. It told him openly: you will die, and they will die (39:30). The reflection on 3:144 recalls the day in Madinah when that came true, and the verse that steadied those who heard it recited. The death the deniers had counted on arrived, and the recitation went on. His companions did not lose what he had brought them, and the words once called a poem are still read in prayer. The reply given to him at the time, in 52:31, has its own reflection.",
            "bn": "লক্ষ করুন, যে অংশটা নিয়ে ওরা নিশ্চিত ছিল, কুরআন তা নিয়ে কখনো তর্ক করেনি। তাঁকে সোজাসুজি জানিয়েছে: আপনিও মারা যাবেন, তারাও মারা যাবে (৩৯:৩০)। মদিনায় যেদিন তা সত্যি হলো, ৩:১৪৪ আয়াতের আলোচনায় সে দিনের কথা আছে, আর সেই আয়াতের কথাও, যা শুনে মানুষ সামলে উঠেছিল। অস্বীকারকারীরা যে মৃত্যুর দিন গুনছিল, তা এল। তিলাওয়াত থামল না। তিনি যা এনে দিয়েছিলেন, সঙ্গীরা তা হারাননি। একদিন যাকে কবিতা বলা হয়েছিল, নামাযে আজও তা পড়া হয়। সে সময় তাঁকে যে জবাব শেখানো হয়েছিল, ৫২:৩১ আয়াতে তার আলাদা আলোচনা আছে।"
          },
          {
            "en": "A plain word about limits. The verse describes particular deniers in Makkah and what they said of the Messenger ﷺ. It licenses nothing against any living person or community, and it is no excuse to wish for anyone's death or to take comfort in it. It gives no one a charge to lay against poets either. None of the commentaries read here attaches a hadith to the verse; the narrations in the Ma'arif al-Qur'an passage that covers 52:21 to 52:30 belong to 52:21, so they are left there.",
            "bn": "সীমার কথাটা সোজাসুজি বলা দরকার। আয়াতটি মক্কার নির্দিষ্ট কিছু অস্বীকারকারীর কথা জানায়, আর রাসূল ﷺ সম্পর্কে তারা কী বলেছিল তা জানায়। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটা কোনো কিছুর অনুমতি দেয় না। কারও মৃত্যু চাওয়ার বা তাতে স্বস্তি খোঁজার অজুহাতও এটা নয়। কবিদের বিরুদ্ধে অভিযোগ তোলার সুযোগও এতে নেই। এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে হাদীস যোগ করে না। মাআরিফুল কুরআনের যে অংশ ৫২:২১ থেকে ৫২:৩০ পর্যন্ত, তার বর্ণনাগুলো ৫২:২১ আয়াতের, তাই সেগুলো সেখানেই রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "Answering Before Time Does",
          "bn": "সময় ফুরানোর আগেই জবাব"
        },
        "p": [
          {
            "en": "Turned towards the reader, the verse describes a habit most of us know. A true word is brought to us, and instead of answering it we give its bearer a name: she is emotional, he is old-fashioned, that is just how they talk. Then we wait. Parents grow old, a teacher moves away, a friend stops raising the subject, and the silence feels like a case won. But nothing was answered. The debt is still owed, and the prayer is still missed. Time removed the voice and left the matter where it was.",
            "bn": "আয়াতটিকে নিজের দিকে ঘোরালে এমন এক অভ্যাস দেখা যায়, যা আমাদের অনেকেরই চেনা। একটা সত্য কথা আমাদের কাছে আসে। জবাব না দিয়ে আমরা বক্তার গায়ে একটা নাম সেঁটে দিই: উনি আবেগী, উনি সেকেলে, ওরা তো ও রকমই বলে। তারপর অপেক্ষা করি। মা-বাবা বুড়ো হন, শিক্ষক দূরে চলে যান, বন্ধু একসময় কথাটা তোলা ছেড়ে দেয়। নীরবতাটাকে মনে হয় মামলা জেতা। অথচ কোনো কথারই জবাব দেওয়া হয়নি। ঋণটা এখনো বাকি, নামাযটা এখনো ছুটছে। সময় শুধু কণ্ঠটা সরিয়েছে, ব্যাপারটা যেখানে ছিল সেখানেই আছে।"
          },
          {
            "en": "There is another side for those who carry something good to others. If a lesson lives only while I am in the room to repeat it, I have tied it to myself. Teach a child why we pray as well as that we pray; point people to the Book more than to your own way of explaining it. And remember whom al-manun is wearing down. In al-Asma'i's picture the night and the day shorten every life, the waiter's as surely as the one he watches. So answer the true word now, while the days still belong to you.",
            "bn": "যাঁরা অন্যের কাছে ভালো কিছু পৌঁছে দেন, তাঁদের জন্যও এখানে একটা দিক আছে। আমি ঘরে থেকে বারবার না বললে যদি শিক্ষাটা না বাঁচে, তবে সেটাকে আমি নিজের সঙ্গেই বেঁধে ফেলেছি। শিশুকে শুধু নামায শেখাবেন না, কেন পড়ি তা-ও শেখান। মানুষকে নিজের বোঝানোর ঢঙের চেয়ে বেশি করে আল্লাহর কিতাবের দিকে এগিয়ে দিন। আর মনে রাখুন, আল-মানূন কাকে ক্ষয় করছে। আসমাঈর ছবিতে রাত আর দিন সবার জীবনই ছোট করে আনে। যার দিকে তাকিয়ে আছে তার যেমন, যে অপেক্ষায় বসে আছে তারও তেমনি। তাই সত্য কথার জবাব এখনই দিন, দিনগুলো হাতে থাকতে থাকতে।"
          }
        ]
      }
    ]
  },
  "52:31": {
    "sections": [
      {
        "h": {
          "en": "A Reply in Six Words",
          "bn": "ছয়টি শব্দে উত্তর"
        },
        "p": [
          {
            "en": "Qul tarabbasu fa-inni ma'akum mina l-mutarabbisin: say, wait, for I am, with you, among those who wait. The verse is a reply, and it only makes sense beside the claim it answers. In 52:30 the deniers are quoted: a poet, natarabbasu bihi rayba l-manun, for whom we await a blow of fate. The same word for waiting appears once in their claim and twice in the reply. They used it first; the answer hands it straight back to them, and adds nothing else.",
            "bn": "কুল তারাব্বাসূ ফাইন্নী মাআকুম মিনাল মুতারাব্বিসীন: বলো, অপেক্ষা করো, আমিও তোমাদের সঙ্গে অপেক্ষাকারীদের একজন। আয়াতটি একটি জবাব। যে দাবির জবাব, সেটা পাশে না রাখলে এর মানে পুরো খোলে না। ৫২:৩০ আয়াতে অস্বীকারকারীদের কথা উদ্ধৃত হয়েছে: সে একজন কবি, নাতারাব্বাসু বিহী রাইবাল মানূন, আমরা তার উপর কালের আঘাত নেমে আসার অপেক্ষায় আছি। অপেক্ষা বোঝানোর একই শব্দ ওদের দাবিতে আসে একবার, আর জবাবে দুবার। শব্দটা ওরাই প্রথম মুখে এনেছিল। জবাব সেটাই সোজা ওদের হাতে ফিরিয়ে দেয়, এর বেশি কিছু যোগ করে না।"
          },
          {
            "en": "The verse sits in a run of questions about what the deniers said of the Prophet ﷺ. The verse before their claim, 52:29, tells him to keep reminding, and it is treated in its own place. Here the command is a single word, qul, say. At-Tabari spells out who is to hear it: say, O Muhammad, to these polytheists who tell you that you are a poet for whom they await the blow of fate. As-Sa'di calls the reply an answer to this feeble talk, al-kalam as-sakhif.",
            "bn": "নবী ﷺ সম্পর্কে অস্বীকারকারীরা যা বলত, তা নিয়ে পরপর কয়েকটি প্রশ্নের মাঝখানে আয়াতটির জায়গা। ওদের দাবির আগের আয়াত ৫২:২৯ তাঁকে উপদেশ দিয়ে যেতে বলে, সে আলোচনা তার নিজের জায়গায়। এখানে হুকুমটা একটিমাত্র শব্দ: কুল, বলো। কাকে শোনাতে হবে, তাবারী তা খুলে বলেন। হে মুহাম্মাদ, এই মুশরিকদের বলো, যারা তোমাকে বলে তুমি একজন কবি আর তারা তোমার উপর কালের আঘাতের অপেক্ষায় আছে। সা'দী এ জবাবকে বলেন এই অসার কথার উত্তর, আল-কালামুস সাখীফ।"
          }
        ]
      },
      {
        "h": {
          "en": "Counting the Days to a Death",
          "bn": "মৃত্যুর দিন গোনা"
        },
        "p": [
          {
            "en": "What were they waiting for? The Muyassar, explaining 52:30 and 52:31 together, puts it in one word: death. They say he is a poet for whom we await the coming down of death, nuzul al-mawt, and the reply runs: wait for my death. Al-Baghawi and as-Sa'di gloss tarabbasu the same way, intaziru bi l-mawt, wait for my death. Ibn Kathir, in the abridged English covering 52:29 to 52:34, has them say they await a disaster, death for example, and will bear with him until it comes.",
            "bn": "ওরা অপেক্ষা করছিল কিসের? মুয়াসসার ৫২:৩০ ও ৫২:৩১ একসঙ্গে ব্যাখ্যা করে, আর উত্তরটা দেয় এক শব্দে: মৃত্যু। ওরা বলে, সে একজন কবি, আমরা তার উপর মৃত্যু নেমে আসার অপেক্ষায় আছি, নুযূলুল মাওত। জবাবটা তখন দাঁড়ায়: আমার মৃত্যুর অপেক্ষা করো। বাগাভী আর সা'দীও তারাব্বাসূ শব্দের একই ব্যাখ্যা দেন: ইনতাযিরূ বিল মাওত, আমার মৃত্যুর অপেক্ষায় থাকো। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ৫২:২৯ থেকে ৫২:৩৪ পর্যন্ত একসঙ্গে আলোচনা করে। সেখানে ওদের কথা এভাবে আসে: আমরা কোনো বিপদের অপেক্ষায় আছি, যেমন মৃত্যু। তা না আসা পর্যন্ত আমরা তাকে সহ্য করে যাব।"
          },
          {
            "en": "That same English text gives the motive: so that we may be rid of his bother and of his Message. The hope was not only that a man would die, but that what he brought would die with him. Ibn Kathir's Arabic on 52:31 then carries a report through Muhammad ibn Ishaq, from Abdullah ibn Abi Najih, from Mujahid, from Ibn Abbas. When Quraysh met in Dar an-Nadwa over the Prophet's affair, one of them said: hold him in bonds, then wait for the blow of fate until he perishes.",
            "bn": "ওই ইংরেজি পাঠেই উদ্দেশ্যটা বলা আছে: যাতে তার উৎপাত আর তার বাণী, দুটো থেকেই আমরা রেহাই পাই। অর্থাৎ ওদের আশা শুধু একজন মানুষের মৃত্যু ছিল না। ওরা চাইছিল, তিনি যা নিয়ে এসেছেন তা-ও তাঁর সঙ্গেই মরে যাক। এরপর ৫২:৩১ আয়াতে ইবন কাসীরের আরবি তাফসীর একটি বর্ণনা আনে। সূত্রটা এই: মুহাম্মাদ ইবন ইসহাক, আবদুল্লাহ ইবন আবী নাজীহ থেকে, তিনি মুজাহিদ থেকে, তিনি ইবন আব্বাস থেকে। নবী ﷺ-এর ব্যাপারে পরামর্শ করতে কুরাইশ দারুন নাদওয়ায় জমা হলে তাদের একজন বলল: ওকে শিকলে বেঁধে রাখো। তারপর কালের আঘাতের অপেক্ষা করো, যতক্ষণ না সে মারা যায়।"
          },
          {
            "en": "The speaker went on: just as the poets before him perished, Zuhayr and an-Nabigha, for he is only one of them. Ibn Kathir adds that Allah revealed about this saying of theirs the words of 52:30. He gives the chain and no verdict on it in the text consulted here, so this article reports it as his report and does not treat it as an established occasion of revelation. Its point is clear enough without that: the label poet was a way of filing him with men whose words had not stopped them from dying.",
            "bn": "লোকটা আরও বলল: আগের কবিরা যেমন মারা গেছে, যুহাইর আর নাবিগা, এ-ও তেমনি মরবে। এ তো ওদেরই একজন। ইবন কাসীর জানান, ওদের এই কথা সম্পর্কেই আল্লাহ ৫২:৩০ আয়াত নাজিল করেন। এখানে যে পাঠ আনা হয়েছে, তাতে তিনি সনদ উল্লেখ করেছেন, কিন্তু বর্ণনাটির মান নিয়ে কোনো রায় দেননি। তাই এই লেখা একে তাঁর আনা বর্ণনা হিসেবেই উল্লেখ করছে, নিশ্চিত শানে নুযূল হিসেবে ধরছে না। তবে মূল কথাটা এমনিতেই পরিষ্কার। কবি তকমাটা ছিল তাঁকে সেই মানুষদের কাতারে ফেলার কৌশল, যাদের কাব্য তাদের মৃত্যু ঠেকাতে পারেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Waiting With an Object",
          "bn": "যে অপেক্ষার লক্ষ্য আছে"
        },
        "p": [
          {
            "en": "Every commentator consulted here glosses tarabbasu with the ordinary verb intaziru, wait. Al-Qurtubi gives only that. Ibn Kathir completes the sentence: wait, for I am waiting with you, fa-inni muntazirun ma'akum. Al-Baghawi and as-Sa'di attach the object the deniers had in mind, my death. At-Tabari pairs two verbs, intaziru wa-tamahhalu: wait, and take your time over me with the blow of fate. The second verb concedes them time. Take as long as you like, it says; the length of the wait is not what decides the matter.",
            "bn": "এখানে যত তাফসীর আনা হয়েছে, সবগুলোই তারাব্বাসূ শব্দের ব্যাখ্যা দেয় সাধারণ ক্রিয়া ইনতাযিরূ দিয়ে, অর্থাৎ অপেক্ষা করো। কুরতুবী এটুকুই বলেন। ইবন কাসীর বাক্যটা পূর্ণ করেন: অপেক্ষা করো, আমিও তোমাদের সঙ্গে অপেক্ষায় আছি, ফাইন্নী মুনতাযিরুন মাআকুম। বাগাভী আর সা'দী জুড়ে দেন অস্বীকারকারীদের মনের সেই লক্ষ্য, আমার মৃত্যু। তাবারী দুটি ক্রিয়া পাশাপাশি রাখেন, ইনতাযিরূ ওয়া তামাহহালূ: অপেক্ষা করো, আর আমার ব্যাপারে কালের আঘাতের জন্য যত খুশি সময় নাও। দ্বিতীয় ক্রিয়াটা ওদের সময় ছেড়ে দেয়। যতদিন খুশি অপেক্ষা করো। অপেক্ষা কত লম্বা হলো, তা দিয়ে ফয়সালা হবে না।"
          },
          {
            "en": "The reply's second half gets an object too. At-Tabari reads it as al-mutarabbisina bikum, among those who wait regarding you, the same shape as the deniers' natarabbasu bihi, we wait regarding him. Al-Qurtubi and the Muyassar fill in what is awaited: al-muntazirina bikum al-'adhab, those who wait for the punishment to fall on you. So in these glosses neither side is idle. Each is watching for something to come upon the other, and the verse leaves both watches running side by side.",
            "bn": "জবাবের দ্বিতীয় অংশেরও একটা লক্ষ্য আছে। তাবারী একে পড়েন আল-মুতারাব্বিসীনা বিকুম, তোমাদের ব্যাপারে অপেক্ষাকারীদের একজন। গড়নটা হুবহু অস্বীকারকারীদের নাতারাব্বাসু বিহী-র মতো, যার মানে আমরা তার ব্যাপারে অপেক্ষা করছি। কিসের অপেক্ষা, কুরতুবী আর মুয়াসসার তা বলে দেন: আল-মুনতাযিরীনা বিকুমুল আযাব, যারা তোমাদের উপর আযাব নেমে আসার অপেক্ষায় আছে। এই ব্যাখ্যাগুলোতে তাই কোনো পক্ষই বসে নেই। প্রত্যেকে তাকিয়ে আছে অন্য পক্ষের উপর কিছু একটা নেমে আসার দিকে। আয়াতটি দুটো পাহারাকেই পাশাপাশি চলতে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What He Was Told to Await",
          "bn": "তাঁর অপেক্ষা কিসের জন্য"
        },
        "p": [
          {
            "en": "On the Prophet's side, the commentators name the end he waited for in different degrees of detail. At-Tabari says he waits with them hatta ya'tiya amru llahi fikum, until the command of Allah comes upon you, and al-Baghawi uses the same words. Ibn Kathir frames it as a disclosure: you will come to know to whom the final outcome and the victory belong, al-'aqibatu wa-n-nusratu, in this world and the Hereafter. The Muyassar says more briefly: you will see to whom the outcome belongs.",
            "bn": "নবী ﷺ কিসের অপেক্ষায় ছিলেন, তাফসীরকারেরা তা বলেছেন কেউ বেশি খুলে, কেউ কম। তাবারী বলেন, তিনি ওদের সঙ্গে অপেক্ষা করবেন হাত্তা ইয়া'তিয়া আমরুল্লাহি ফীকুম, যতক্ষণ না তোমাদের ব্যাপারে আল্লাহর হুকুম এসে পড়ে। বাগাভীও হুবহু একই কথা বলেন। ইবন কাসীরের কাছে এ অপেক্ষার শেষে সত্যটা প্রকাশ পাবে: তোমরা জানতে পারবে, শেষ পরিণতি আর বিজয় কার, আল-আকিবাতু ওয়ান নুসরাহ, দুনিয়াতে এবং আখিরাতে। মুয়াসসার আরও সংক্ষেপে বলে: তোমরা দেখতে পাবে, পরিণতি কার পক্ষে যায়।"
          },
          {
            "en": "Two commentators tie the waiting to an event. Al-Qurtubi, after glossing the reply as waiting for the punishment to fall on you, adds: fa-'udhdhibu yawma Badrin bi s-sayf, and they were punished on the day of Badr by the sword. Al-Baghawi closes his short note with the same clause. As-Sa'di names no event but gives two routes: that Allah strike you with a punishment from Himself, or by our hands, aw bi-aydina. He leaves both open and does not say which came, or whether both did.",
            "bn": "দুজন তাফসীরকার এ অপেক্ষাকে একটা ঘটনার সঙ্গে বেঁধে দেন। কুরতুবী জবাবটির ব্যাখ্যা দেন, তোমাদের উপর আযাব নেমে আসার অপেক্ষা। তারপর যোগ করেন: ফা উযযিবূ ইয়াওমা বাদরিন বিস সাইফ, আর বদরের দিন তরবারির মাধ্যমে তাদের শাস্তি হলো। বাগাভীও তাঁর ছোট্ট টীকা একই বাক্যে শেষ করেন। সা'দী কোনো ঘটনার নাম নেন না, তবে দুটি পথের কথা বলেন। আল্লাহ হয়তো নিজের পক্ষ থেকে তোমাদের উপর আযাব পাঠাবেন, নয়তো আমাদের হাতে, আও বিআইদীনা। দুটো পথই তিনি খোলা রাখেন। কোনটা এসেছিল বা দুটোই এসেছিল কি না, তা তিনি বলেন না।"
          },
          {
            "en": "These readings differ in reach rather than flatly contradicting each other, and the difference is worth keeping as it stands. At-Tabari, Ibn Kathir and the Muyassar leave the end as Allah's command or an outcome still to be seen; al-Qurtubi and al-Baghawi point to Badr; as-Sa'di keeps both channels open without choosing. This article takes no side on which the verse intends. The words of the verse themselves are sparer than any of the glosses: the reply sets no date and names no form for the end. Those details come from the commentators.",
            "bn": "এই ব্যাখ্যাগুলো একে অপরকে সরাসরি খণ্ডন করে না, পার্থক্যটা কে কতদূর পর্যন্ত বলেছেন তাতে। আর পার্থক্যটা যেমন আছে তেমনই রেখে দেওয়া ভালো। তাবারী, ইবন কাসীর আর মুয়াসসার শেষটাকে রেখে দেন আল্লাহর হুকুম বা ভবিষ্যতে দেখা যাবে এমন পরিণতি হিসেবে। কুরতুবী আর বাগাভী ইঙ্গিত করেন বদরের দিকে। সা'দী দুটো পথই খোলা রাখেন, কোনোটা বেছে নেন না। আয়াতটি ঠিক কোনটা বোঝাতে চায়, এই লেখা সে বিষয়ে কোনো পক্ষ নিচ্ছে না। তবে আয়াতের নিজের শব্দ যেকোনো ব্যাখ্যার চেয়ে কম কথা বলে। জবাবে কোনো তারিখ নেই, পরিণতির কোনো রূপের কথাও নেই। এসব খুঁটিনাটি এসেছে তাফসীরকারদের কাছ থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Waitings in One Room",
          "bn": "এক ঘরে দুই অপেক্ষা"
        },
        "p": [
          {
            "en": "The small word ma'akum, with you, does a great deal. It places the Prophet ﷺ in the same stretch of time as the people waiting for his death, and it does not dispute that time will pass. The reply does not argue about whether he will die. What it moves is the question that matters. Their bet, in the words Ibn Kathir's English gives them, was to be rid of the man and his Message together. The reply points instead to the outcome, which at-Tabari and al-Baghawi call the command of Allah.",
            "bn": "মাআকুম, তোমাদের সঙ্গে: ছোট্ট এই শব্দ অনেক কাজ করে। যারা তাঁর মৃত্যুর অপেক্ষায় আছে, শব্দটা নবী ﷺ-কে তাদের সঙ্গে একই সময়ের ভেতরে দাঁড় করায়। সময় যে বয়ে যাবে, তা নিয়েও কোনো আপত্তি তোলে না। তিনি মারা যাবেন কি না, জবাবটি সে তর্কে যায়ই না। সে বরং সামনে আনে আসল প্রশ্নটা। ইবন কাসীরের ইংরেজি পাঠ অনুযায়ী ওদের বাজি ছিল মানুষটি আর তাঁর বাণী, দুটো থেকে একসঙ্গে রেহাই পাওয়া। জবাব চোখ ফেরায় পরিণতির দিকে, তাবারী ও বাগাভী যাকে বলেন আল্লাহর হুকুম।"
          },
          {
            "en": "The manner of the reply is part of its meaning. There is no curse in it, no list of their faults, no plea to be believed. It is a calm statement that he, too, is waiting. That calm has a ground the surah states openly at its close, in 52:48, where he is told to be patient for the judgement of his Lord, fa-innaka bi-a'yunina, for you are under Our eyes; that verse has its own article. Here the patience is already audible: a man who knows whose decree ends the wait has no need to shout.",
            "bn": "জবাবটা কীভাবে দেওয়া হলো, সেটাও এর অর্থের অংশ। এতে কোনো অভিশাপ নেই, ওদের দোষের ফিরিস্তি নেই, বিশ্বাস করার জন্য কোনো অনুনয়ও নেই। আছে শুধু শান্ত একটা ঘোষণা: আমিও অপেক্ষা করছি। এই শান্তির ভিত্তি কী, সূরাটি তার শেষে ৫২:৪৮ আয়াতে খোলাখুলি বলে দেয়। সেখানে তাঁকে বলা হয় রবের ফয়সালার জন্য ধৈর্য ধরতে, ফাইন্নাকা বিআ'ইউনিনা, কারণ তুমি আমার চোখের সামনেই আছ। সে আয়াত নিয়ে আলাদা লেখা আছে। তবে এখানেই ধৈর্যের সুরটা কানে আসে। কার ফয়সালায় অপেক্ষার শেষ হবে, যিনি তা জানেন, তাঁর গলা চড়ানোর দরকার পড়ে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Who the Waiters Were",
          "bn": "অপেক্ষাকারীরা কারা ছিল"
        },
        "p": [
          {
            "en": "The waiters in this verse are a particular group: the Makkan polytheists who called the Prophet ﷺ a poet and hoped to see him dead, ha'ula'i l-mushrikin, these polytheists, in at-Tabari's words. The verse speaks only of what it names and licenses nothing against any living person or community. It is not a formula to aim at a neighbour, a rival, another faith or a fellow Muslim. The punishment at Badr that al-Qurtubi and al-Baghawi mention belongs to its own time, as they record it, and is no template for anyone now.",
            "bn": "এ আয়াতের অপেক্ষাকারীরা একটা নির্দিষ্ট দল: মক্কার সেই মুশরিকরা, যারা নবী ﷺ-কে কবি বলত আর তাঁর মৃত্যু দেখার আশায় ছিল। তাবারীর ভাষায়, হা-উলাইল মুশরিকীন, এই মুশরিকরা। আয়াতটি কেবল সেটুকুই বর্ণনা করে, যা এর পাঠে আছে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। প্রতিবেশী, প্রতিদ্বন্দ্বী, ভিন্ন ধর্মের মানুষ বা কোনো মুসলিম ভাইয়ের দিকে তাক করার মতো কোনো সূত্রও এটা নয়। কুরতুবী ও বাগাভী বদরের যে শাস্তির কথা বলেন, তাঁদের বর্ণনামতে তা সেই সময়েরই ঘটনা। আজ কারও জন্য তা কোনো ছাঁচ নয়।"
          },
          {
            "en": "Nor does the verse let a reader wish death on anyone. The Prophet ﷺ is told to say that he waits; the outcome is left with Allah, and the reader is handed no part of it. On the hadith side, none of the six commentaries consulted for this verse attaches a narration to it, so none is quoted here. The report Ibn Kathir carries from Dar an-Nadwa concerns 52:30 and is given above as his report. Nothing else has been added from outside these texts.",
            "bn": "কারও মৃত্যু কামনা করার অনুমতিও এ আয়াত পাঠককে দেয় না। নবী ﷺ-কে শুধু বলতে বলা হয়েছে যে তিনিও অপেক্ষা করছেন। পরিণতি রয়ে গেছে আল্লাহর কাছে, পাঠকের হাতে তার কোনো অংশ তুলে দেওয়া হয়নি। হাদিসের কথা বললে, এ আয়াতের জন্য যে ছয়টি তাফসীর আনা হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো হাদিস যুক্ত করেনি। তাই এখানে কোনো হাদিস উদ্ধৃত হয়নি। দারুন নাদওয়ার যে বর্ণনা ইবন কাসীর আনেন, তা ৫২:৩০ সম্পর্কে, আর ওপরে সেটা তাঁর বর্ণনা হিসেবেই এসেছে। এই পাঠগুলোর বাইরে থেকে আর কিছু যোগ করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Questions That Follow",
          "bn": "এরপর যে প্রশ্নগুলো আসে"
        },
        "p": [
          {
            "en": "After the reply the surah keeps pressing. 52:32 asks whether their minds, ahlamuhum, command them to say this, or whether they are a people who transgress; 52:33 asks whether they say he made it up; 52:34 challenges them to bring a discourse like it if they are truthful. Those verses are their own ground and are not explained here. What 52:31 does before them is narrower: it takes the matter of time out of the deniers' hands, so that the argument which follows is not hostage to anyone's death.",
            "bn": "জবাবের পরেও সূরাটি চাপ দিতে থাকে। ৫২:৩২ আয়াত জিজ্ঞেস করে, ওদের বুদ্ধি, আহলামুহুম, কি ওদের এ কথা বলতে বলে, নাকি ওরা সীমালঙ্ঘনকারী এক জাতি? ৫২:৩৩ জিজ্ঞেস করে, ওরা কি বলে তিনি এটা নিজে বানিয়েছেন? ৫২:৩৪ চ্যালেঞ্জ দেয়, সত্যবাদী হলে এর মতো একটা বাণী নিয়ে আসুক। ওই আয়াতগুলোর আলোচনা তাদের নিজের জায়গায়, এখানে নয়। তার আগে ৫২:৩১ যা করে, তা আরও সীমিত। সময়ের ব্যাপারটা সে অস্বীকারকারীদের হাত থেকে নিয়ে নেয়। ফলে পরের যুক্তিগুলো আর কারও মৃত্যুর উপর ঝুলে থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Living Among Watchers",
          "bn": "চোখ রাখা লোকদের মাঝে"
        },
        "p": [
          {
            "en": "Few people are mocked as a prophet was, but many live under watchers of a smaller kind. A colleague waits for the first mistake. Relatives predict that a marriage will not last. Old friends expect someone who has returned to prayer to drift away again. The temptation in each case is to spend the day answering the watchers in one's head, or to start living for their verdict. The verse offers another posture: name the waiting calmly, and then refuse to be governed by it.",
            "bn": "নবীর মতো ঠাট্টার শিকার খুব কম মানুষই হয়। কিন্তু ছোট পরিসরে অনেকেই এমন চোখের নিচে বাঁচে, যে চোখ পতনের অপেক্ষায় থাকে। সহকর্মী প্রথম ভুলটার জন্য ওত পেতে থাকে। আত্মীয়রা ভবিষ্যদ্বাণী করে, এ বিয়ে টিকবে না। পুরোনো বন্ধুরা ধরে নেয়, যে লোকটা নতুন করে নামাজ ধরেছে, সে আবার ছেড়ে দেবে। এমন সময় মন চায় সারা দিন মনে মনে ওদের সঙ্গে তর্ক চালিয়ে যেতে, কিংবা ওদের রায় মাথায় রেখেই চলতে। আয়াতটি অন্য একটা ভঙ্গি শেখায়। অপেক্ষাটাকে শান্তভাবে চিনে নিন, তারপর তার হাতে নিজের লাগাম তুলে দেবেন না।"
          },
          {
            "en": "Waiting, in the Prophet's reply, was not idleness. The command to keep reminding in 52:29 did not lapse while the waiting went on, and in at-Tabari's gloss what he waited for was Allah's command, not a rival's collapse. For a believer under watchers, the parallel is plain work: keep the prayer, keep the promise, keep the household steady, and let Allah, whose decree governs every ending, decide how this ends. The watchers can count days; they cannot decide what those days will bring.",
            "bn": "নবী ﷺ-এর জবাবে অপেক্ষা মানে হাত গুটিয়ে বসে থাকা ছিল না। ৫২:২৯ আয়াতে উপদেশ দিয়ে যাওয়ার যে হুকুম, অপেক্ষার পুরো সময়টাতেও তা বহাল ছিল। আর তাবারীর ব্যাখ্যায় তিনি অপেক্ষা করছিলেন আল্লাহর হুকুমের, প্রতিপক্ষের ধসে পড়ার নয়। যে মুমিনের দিকে লোকে চোখ রেখে বসে আছে, তার জন্য এর সোজা মানে হলো কাজ চালিয়ে যাওয়া। নামাজ ধরে রাখুন, কথা রাখুন, সংসার স্থির রাখুন। আর এই অপেক্ষার শেষটা ছেড়ে দিন তাঁর হাতে, যাঁর ফয়সালায় প্রতিটি পরিণতি ঠিক হয়। ওরা দিন গুনতে পারে, কিন্তু সেই দিনগুলো কী নিয়ে আসবে, তা ওরা ঠিক করে না।"
          },
          {
            "en": "One guard is needed. Waiting for Allah's decree is not the same as waiting for someone else's ruin, and the second can slip in under cover of the first. The verse gives the believer composure, not a grudge. The fuller hope for anyone who waits for our failure is that they come to see differently, and the surest answer to them is a life that keeps its course. Say little, wait well, and leave the outcome to the One who already holds it.",
            "bn": "একটা সতর্কতা দরকার। আল্লাহর ফয়সালার অপেক্ষা আর অন্য কারও সর্বনাশের অপেক্ষা এক জিনিস নয়। অথচ প্রথমটার আড়ালে দ্বিতীয়টা চুপিচুপি ঢুকে পড়তে পারে। এ আয়াত মুমিনকে স্থিরতা দেয়, মনে পুষে রাখার মতো কোনো আক্রোশ দেয় না। যে আমাদের ব্যর্থতার অপেক্ষায় আছে, তার জন্যও বড় আশা হলো সে একদিন অন্যভাবে দেখতে শিখুক। আর তাকে দেওয়ার সবচেয়ে মজবুত জবাব হলো এমন এক জীবন, যা নিজের পথ থেকে সরে না। কম বলুন, ভালোভাবে অপেক্ষা করুন, আর পরিণতি ছেড়ে দিন তাঁর হাতে, যাঁর হাতে তা আগে থেকেই আছে।"
          }
        ]
      }
    ]
  },
  "52:32": {
    "sections": [
      {
        "h": {
          "en": "Two Questions, Eight Words",
          "bn": "আট শব্দে দুই প্রশ্ন"
        },
        "p": [
          {
            "en": "Am ta'muruhum ahlamuhum bi-hadha, am hum qawmun taghun: or do their minds command them to this, or are they a people who overstep? The verse is eight Arabic words long and holds two questions, each opening with am, or. They belong to the run that begins at 52:30, where the deniers are quoted calling the Prophet ﷺ a poet whose end they would wait for. 52:31 gave him his reply. Now the talk leaves their words and asks where the words came from.",
            "bn": "আম তা'মুরুহুম আহলামুহুম বিহাযা, আম হুম কাওমুন তাগূন: নাকি তাদের বুদ্ধি তাদের এ কথার হুকুম দেয়, নাকি তারা এক সীমালঙ্ঘনকারী দল? আরবিতে আয়াতটিতে শব্দ আছে আটটি। তার ভেতরে দুটি প্রশ্ন, দুটিরই শুরু 'আম' দিয়ে, মানে নাকি। প্রশ্নের এই সারি শুরু হয়েছে ৫২:৩০ থেকে। সেখানে অস্বীকারকারীদের কথা তুলে ধরা হয়েছে: তিনি একজন কবি, তাঁর শেষ দেখার জন্য তারা অপেক্ষায় আছে। ৫২:৩১ নবী ﷺ-কে জবাব শিখিয়ে দিয়েছে। এবার আলোচনা তাদের কথা ছেড়ে জানতে চায়, কথাগুলো এল কোথা থেকে।"
          },
          {
            "en": "52:29 has already said that he is neither a soothsayer nor a madman, and 52:33 will ask whether they say he made it up. Those verses weigh what was said. This verse weighs the speakers. It names two possible sources for their talk, minds that gave the order or a habit of crossing limits, and most of the commentators consulted here say outright which was at work. Where they differ is over two small words, this and or.",
            "bn": "৫২:২৯ আগেই বলে দিয়েছে, তিনি গণকও নন, পাগলও নন। আর ৫২:৩৩ জিজ্ঞেস করবে, তারা কি বলে তিনি এটা বানিয়েছেন? ওই আয়াতগুলো কথাকে ওজন করে, এ আয়াত ওজন করে বক্তাদের। তাদের কথার দুটি সম্ভাব্য উৎস এখানে বলা হয়েছে: হয় বুদ্ধি হুকুম দিয়েছে, নয়তো সীমা পেরোনোর অভ্যাস। কোনটা আসলে কাজ করছিল, এখানে দেখা তাফসীরকারদের বেশির ভাগই তা সরাসরি বলে দেন। তাঁদের পার্থক্য ছোট দুটি শব্দ নিয়ে: 'এ কথা' আর 'নাকি'।"
          }
        ]
      },
      {
        "h": {
          "en": "A Tribe Known for Good Sense",
          "bn": "বুদ্ধির জন্য যাদের সুনাম"
        },
        "p": [
          {
            "en": "Why ask about minds at all? Al-Baghawi gives the background in one sentence. The great men of Quraysh, 'uzama' Quraysh, used to be described as people of ahlam and 'uqul, good sense and reason. So Allah disparaged their minds, he says, when these did not let them tell truth from falsehood. The question takes hold of the very thing they were admired for. It would have little edge if it were put to people nobody thought clever.",
            "bn": "বুদ্ধির কথা উঠল কেন? বাগাভী একটি বাক্যে পেছনের কথাটা বলে দেন। কুরাইশের বড় বড় লোকদের, উযামাউ কুরাইশ, আহলাম আর উকূলের অধিকারী বলা হতো, মানে বিবেচনা আর বুদ্ধির লোক। কিন্তু সেই বুদ্ধি যখন তাদের সত্য আর মিথ্যা আলাদা করে চেনাতে পারল না, আল্লাহ তখন তাদের বুদ্ধিকেই তুচ্ছ করে দেখালেন। যে গুণের জন্য লোকে তাদের বাহবা দিত, প্রশ্নটা ঠিক সেখানেই হাত দেয়। যাদের কেউ বুদ্ধিমান ভাবে না, তাদের এ প্রশ্ন করলে তাতে তেমন ধার থাকত না।"
          },
          {
            "en": "At-Tabari carries a similar remark, with its chain, from Ibn Zayd. In the days before Islam they were counted as people of good sense, ahl al-ahlam, so Allah asked: do their minds command them to this, to worship idols that are dumb and deaf and to leave the worship of Allah? Then he draws a line between two uses of a mind. Their good sense was for their worldly life, he says, and their reason was not at work in their religion, so it did not benefit them.",
            "bn": "তাবারী সনদসহ ইবন যায়দ থেকে কাছাকাছি একটি কথা আনেন। জাহিলি যুগে তাদের আহলুল আহলাম, অর্থাৎ বিবেচক লোক বলে গণ্য করা হতো। তাই আল্লাহ জিজ্ঞেস করলেন, বোবা আর বধির মূর্তির পূজা করতে, আল্লাহর ইবাদত ছেড়ে দিতে কি তাদের বুদ্ধিই তাদের হুকুম দেয়? এরপর তিনি বুদ্ধির দুটি ব্যবহারের মাঝখানে একটা দাগ টেনে দেন। তাদের বিবেচনা ছিল দুনিয়ার জন্য, দ্বীনের ব্যাপারে তাদের বুদ্ধি কাজে লাগেনি। তাই সে বুদ্ধি তাদের কোনো উপকারও করেনি।"
          },
          {
            "en": "Al-Qurtubi adds a short exchange, for which he gives no chain and no source. 'Amr ibn al-'As (RA) was asked: how is it that your people did not believe, when Allah has described them as having reason? He answered that those were minds Allah had schemed against. Al-Qurtubi explains the phrase at once: He did not accompany them with tawfiq, His help towards what is right. On this telling a good mind is a gift that still needs another gift beside it.",
            "bn": "কুরতুবী ছোট একটি কথোপকথন যোগ করেন। এর কোনো সনদ বা উৎস তিনি দেননি। আমর ইবনুল আস (রাঃ)-কে জিজ্ঞেস করা হয়েছিল, আপনার কওমের কী হলো যে তারা ঈমান আনল না, অথচ আল্লাহ তাদের বুদ্ধিমান বলে বর্ণনা করেছেন? তিনি জবাব দেন, ওগুলো এমন বুদ্ধি, আল্লাহ যেগুলোর বিরুদ্ধে কৌশল করেছেন। কুরতুবী সঙ্গে সঙ্গে কথাটা বুঝিয়ে দেন: আল্লাহ সেই বুদ্ধির সঙ্গে তাওফীক দেননি, মানে সঠিক পথে চলার সাহায্য দেননি। এ বর্ণনা ধরলে ভালো বুদ্ধি একটা নিয়ামত, তবে তার পাশে আরেকটা নিয়ামতও লাগে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Word, Minds and Dreams",
          "bn": "আহলাম: বুদ্ধি, আবার স্বপ্নও"
        },
        "p": [
          {
            "en": "The word for minds here is ahlam. Ibn Kathir, al-Qurtubi and al-Baghawi gloss it with 'uqul, powers of reason, and at-Tabari sets the two words side by side, ahlamuhum wa-'uquluhum. The same form appears in two other verses with another sense. In 12:44 and in 21:5 it stands in the phrase adghathu ahlam, a jumble of dreams, and in 21:5 that is a label the deniers threw at the revelation. The commentators consulted here do not link these verses; the echo is simply there in the words.",
            "bn": "এখানে বুদ্ধির জন্য যে শব্দটি এসেছে, তা আহলাম। ইবন কাসীর, কুরতুবী আর বাগাভী এর অর্থ করেন উকূল, বোধবুদ্ধি। তাবারী দুটি শব্দ পাশাপাশি বসান: আহলামুহুম ওয়া উকূলুহুম। শব্দটির এই রূপ আরও দুটি আয়াতে আছে, তবে অন্য অর্থে। ১২:৪৪ আর ২১:৫ আয়াতে কথাটা আদগাসু আহলাম, এলোমেলো স্বপ্ন। ২১:৫ আয়াতে সেটা ছিল ওহীর গায়ে অস্বীকারকারীদের সেঁটে দেওয়া একটা নাম। এখানে দেখা তাফসীরগুলো আয়াতগুলোকে একসঙ্গে জোড়েনি। শব্দের প্রতিধ্বনিটা কেবল পাঠের মধ্যেই আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Word This Covers",
          "bn": "'এ কথা' বলতে কোন কথা"
        },
        "p": [
          {
            "en": "Bi-hadha, to this. The verse does not say what this is, and the commentators fill it in from different sides. At-Tabari ties it to the charge quoted in 52:30: do their minds command these polytheists to say of Muhammad ﷺ that he is a poet, and that what he brought is poetry? Al-Qurtubi is broader, bi-l-kadhib 'alayka, to lying about you. As-Sa'di takes in both the denial and the talk: this denial of you, and the things they said, did these come from their minds?",
            "bn": "বিহাযা, এ কথার। 'এ কথা' বলতে কী, আয়াত তা খুলে বলেনি। তাফসীরকারেরা একেকজন একেক দিক থেকে সেটা পূরণ করেন। তাবারী একে জোড়েন ৫২:৩০ আয়াতের অপবাদের সঙ্গে: মুহাম্মাদ ﷺ একজন কবি, আর তিনি যা এনেছেন তা কবিতা, এ কথা বলতে কি এই মুশরিকদের বুদ্ধিই তাদের হুকুম দেয়? কুরতুবীর অর্থ আরেকটু চওড়া: বিল কাযিবি আলাইকা, তোমার নামে মিথ্যা বলা। সা'দী অস্বীকার আর কথাবার্তা দুটোই ধরেন: তোমাকে এই অস্বীকার করা, আর যা যা তারা বলেছে, এসব কি তাদের বুদ্ধি থেকে বেরিয়েছে?"
          },
          {
            "en": "Ibn Kathir adds something the others do not attach to this word. For him this is the false things they say about you, which they know within themselves to be lies. On his reading the mind was not missing. It knew, and it was overruled. Ibn Zayd, quoted above, points elsewhere: for him this is the worship of deaf and dumb idols in place of Allah.",
            "bn": "ইবন কাসীর এমন একটা কথা যোগ করেন, যা এই শব্দের সঙ্গে অন্যরা জোড়েননি। তাঁর কাছে 'এ কথা' মানে তোমার সম্পর্কে তাদের সেই বাতিল কথাগুলো, যেগুলো মিথ্যা বলে তারা মনে মনে জানে। তাঁর পাঠে বুদ্ধি অনুপস্থিত ছিল না। বুদ্ধি জানত, কিন্তু তার কথা টেকেনি। উপরে যে ইবন যায়দের কথা এসেছে, তিনি দেখান অন্য দিকে: আল্লাহকে ছেড়ে বধির আর বোবা মূর্তির পূজা।"
          },
          {
            "en": "The sources do not set these readings up as rivals. At-Tabari gives his own and then brings Ibn Zayd's words as an example of others who, he says, spoke in much the same way. What joins them is the verb. Ta'muruhum, command them, treats the mind as something that gives orders. The question is then simple to put and hard to answer: what kind of mind, looking at this man and at what he recited, would have issued such an order?",
            "bn": "তাফসীরে এ পাঠগুলোকে একটাকে আরেকটার প্রতিপক্ষ বানানো হয়নি। তাবারী আগে নিজের ব্যাখ্যা দেন, তারপর ইবন যায়দের কথা আনেন এই বলে যে অন্যরাও প্রায় এমনই বলেছেন। সবগুলোকে এক সুতোয় গাঁথে ক্রিয়াটি। তা'মুরুহুম, তাদের হুকুম দেয়। এখানে বুদ্ধি যেন এমন কেউ, যে আদেশ করে। তখন প্রশ্নটা করা সহজ, জবাব দেওয়া কঠিন: এই মানুষটিকে দেখে, তাঁর তিলাওয়াত শুনে কোন ধরনের বুদ্ধি এমন হুকুম দিতে পারে?"
          }
        ]
      },
      {
        "h": {
          "en": "Labels That Cancel Each Other",
          "bn": "যে তকমাগুলো পরস্পরকে কাটে"
        },
        "p": [
          {
            "en": "The Muyassar presses the question with an argument. It calls what they said al-qawl al-mutanaqid, a self-contradicting statement, and gives the reason: the traits of soothsaying, poetry and madness cannot come together at one time. Put the charges of 52:29 and 52:30 in a row and the point is plain. A poem is shaped with care, while a madman, in the Muyassar's own gloss on 52:29, does not understand what he says. No sound mind would order all three labels for one man.",
            "bn": "মুয়াসসার প্রশ্নটাকে আরও চেপে ধরে একটা যুক্তি দিয়ে। তাদের কথাকে সে বলে আল কাওলুল মুতানাকিদ, যে কথা নিজেই নিজেকে কাটে। কারণটাও জানায়: গণকগিরি, কবিত্ব আর পাগলামি, এ গুণগুলো একই সময়ে এক জায়গায় জমা হতে পারে না। ৫২:২৯ আর ৫২:৩০ আয়াতের অপবাদগুলো পাশাপাশি রাখলেই তা চোখে পড়ে। কবিতা গড়তে হয় যত্ন করে। আর ৫২:২৯ আয়াতে মুয়াসসারেরই ব্যাখ্যায় পাগল সে, যে নিজের কথা নিজেই বোঝে না। কোনো সুস্থ বুদ্ধি একজন মানুষের জন্য এই তিনটি তকমার হুকুম দেবে না।"
          },
          {
            "en": "The Qur'an elsewhere quotes them joining two of these in one breath. In 37:36 they ask whether they should leave their gods for a mad poet, sha'irin majnun. No commentary consulted for our verse cites it; it is added here because it shows the mixture in their own words. The reflection on 21:5 follows the same drift through another list: dreams, invention, poetry.",
            "bn": "কুরআন অন্য জায়গায় দেখায়, তারা এর দুটি তকমা একই নিঃশ্বাসে জুড়ে দিচ্ছে। ৩৭:৩৬ আয়াতে তারা বলে, এক পাগল কবির জন্য, শাইরিন মাজনূন, আমরা কি আমাদের উপাস্যদের ছেড়ে দেব? আমাদের আয়াতের জন্য দেখা কোনো তাফসীরে এর উল্লেখ নেই। এখানে আনা হলো, কারণ মিশেলটা তাদের নিজেদের মুখেই ধরা পড়ে। ২১:৫ আয়াতের আলোচনায় এই এলোমেলো ভাবটাই দেখানো আছে আরেকটা তালিকা ধরে: স্বপ্ন, বানানো কথা, কবিতা।"
          },
          {
            "en": "As-Sa'di turns the charge round. What wretched minds, he says: minds that made the most complete of creation in reason out to be a madman, and the truest truth out to be a lie. Even the mad, he adds, would be held clear of minds like these. His scorn is for able people who misjudged out of wrongdoing and excess. It is no comment on anyone living with an illness of the mind, and nobody should borrow it for that.",
            "bn": "সা'দী অপবাদটাকেই উল্টো দিকে ঘুরিয়ে দেন। তিনি বলেন, কী নিকৃষ্ট সেই বুদ্ধি! সৃষ্টির মধ্যে যাঁর বুদ্ধি সবচেয়ে পূর্ণ, তাঁকে তা বানাল পাগল। আর সবচেয়ে সত্য কথাকে বানাল মিথ্যা। তিনি আরও বলেন, এমন বুদ্ধির দায় থেকে পাগলদেরও মুক্ত রাখা হয়। তাঁর এই তিরস্কার সেই সক্ষম লোকদের জন্য, যারা জুলুম আর সীমালঙ্ঘনের টানে ভুল রায় দিয়েছে। মানসিক অসুস্থতা নিয়ে যাঁরা বেঁচে আছেন, এটা তাঁদের নিয়ে কোনো মন্তব্য নয়। সে কাজে এ কথা ধার করাও কারও উচিত নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Or, or Rather?",
          "bn": "নাকি, না বরং?"
        },
        "p": [
          {
            "en": "Al-Qurtubi records the view that am here carries the sense of bal: no, rather. Most of the commentators hear that turn in the second half. At-Tabari paraphrases: their minds do not command them to that; rather, they are a people who overstep. He supports it from Mujahid through two chains, and Mujahid's whole comment is the change of one word: bal hum qawmun taghun. Al-Baghawi and the Muyassar put bal here as well, and Ibn Kathir has wa-lakin, but they are.",
            "bn": "কুরতুবী একটি মত লিখে রাখেন, এখানে আম এসেছে বাল অর্থে, মানে না, বরং। বেশির ভাগ তাফসীরকার আয়াতের দ্বিতীয় অংশে এই মোড়টাই শোনেন। তাবারীর ভাষায়: তাদের বুদ্ধি তাদের এ হুকুম দেয় না, বরং তারা এক সীমালঙ্ঘনকারী দল। এর পক্ষে তিনি মুজাহিদের কথা আনেন দুটি সনদে। মুজাহিদের পুরো মন্তব্য হলো একটি শব্দের বদল: বাল হুম কাওমুন তাগূন। বাগাভী আর মুয়াসসারও এখানে বাল বসান। ইবন কাসীর লেখেন ওয়ালাকিন, কিন্তু তারা।"
          },
          {
            "en": "Another view moves the turn to the first half. At-Tabari reports that a scholar of Arabic speech from Basra took am ta'muruhum as bal ta'muruhum: rather, their minds do command them. Heard that way, the words are a statement and not a question. The Muyassar joins both, opening with bal and keeping the question: rather, do the minds of these deniers command them to this?",
            "bn": "আরেকটি মত মোড়টাকে নিয়ে যায় প্রথম অংশে। তাবারী জানান, বসরার একজন আরবি ভাষাবিদ আম তা'মুরুহুম কথাটাকে ধরতেন বাল তা'মুরুহুম: বরং তাদের বুদ্ধিই তাদের হুকুম দেয়। এভাবে শুনলে কথাটা আর প্রশ্ন থাকে না, বিবৃতি হয়ে যায়। মুয়াসসার দুটোকে মিলিয়ে দেয়। শুরু করে বাল দিয়ে, আবার প্রশ্নটাও রাখে: বরং এই অস্বীকারকারীদের বুদ্ধি কি তাদের এ কথার হুকুম দেয়?"
          },
          {
            "en": "Al-Qurtubi keeps both possibilities. First he leaves the or in place: or did they overstep without reason, bi-ghayri 'uqul? Then, with it was said, he gives the other: rather, they disbelieved out of excess, even though the truth had become clear to them. As-Sa'di holds the question open to the end and then answers it. Or was it their wrongdoing and excess that carried them to this? Wa-huwa al-waqi', he says: that is what happened.",
            "bn": "কুরতুবী দুটি সম্ভাবনাই রেখে দেন। প্রথমে 'নাকি' অর্থটা বহাল রাখেন: নাকি তারা কোনো বুদ্ধি ছাড়াই, বিগাইরি উকূল, সীমা ছাড়িয়েছে? তারপর 'বলা হয়েছে' বলে অন্যটা দেন: বরং সত্য তাদের সামনে স্পষ্ট হওয়ার পরও তারা সীমালঙ্ঘনের বশে কুফরি করেছে। সা'দী প্রশ্নটা শেষ পর্যন্ত খোলা রাখেন, তারপর নিজেই জবাব দেন। নাকি তাদের জুলুম আর সীমালঙ্ঘনই তাদের এদিকে ঠেলেছে? ওয়া হুয়াল ওয়াকি', তিনি বলেন: আসলে এটাই ঘটেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Excess Has No Stopping Point",
          "bn": "সীমা ছাড়ালে থামার জায়গা নেই"
        },
        "p": [
          {
            "en": "Taghun, those who overstep, comes from the same root as tughyan, excess. At-Tabari describes it by what was crossed: they overstepped against their Lord, going beyond what He had permitted and the faith He had commanded, into disbelief in Him. Ibn Kathir calls them astray and stubborn, dullal mu'anidun, and adds the sentence that ties the two halves of the verse together: this is what carries them to what they have said about you.",
            "bn": "তাগূন মানে যারা সীমা ছাড়ায়। শব্দটি তুগইয়ান, অর্থাৎ সীমালঙ্ঘনের একই ধাতু থেকে এসেছে। কোন সীমা ছাড়ানো হলো, তাবারী তা দিয়েই একে বোঝান: তারা তাদের রবের বিরুদ্ধে সীমা ছাড়িয়েছে। তিনি যেটুকুর অনুমতি দিয়েছিলেন আর যে ঈমানের আদেশ দিয়েছিলেন, তা পেরিয়ে তারা তাঁকে অস্বীকার করায় গিয়ে পৌঁছেছে। ইবন কাসীর তাদের বলেন দুল্লাল মুআনিদূন, পথহারা ও জেদি। তারপর এমন একটা বাক্য যোগ করেন, যা আয়াতের দুই অংশকে বেঁধে দেয়: এটাই তাদের দিয়ে তোমার সম্পর্কে ওসব কথা বলায়।"
          },
          {
            "en": "As-Sa'di explains why such a state can produce any sentence at all. Tughyan, he writes, has no limit at which it stops, so no word or deed should seem strange from one who has passed the bound. That also explains how the labels could contradict each other. Reason would have had to choose between them; excess does not need to. The same closing words, qawmun taghun, stand in one other verse, 51:53, and the reflection there follows them through the earlier nations.",
            "bn": "এ অবস্থা থেকে যে কোনো কথাই বেরোতে পারে কেন, সা'দী তা বুঝিয়ে দেন। তিনি লেখেন, তুগইয়ানের এমন কোনো সীমা নেই, যেখানে গিয়ে সে থামবে। তাই যে সীমা পেরিয়ে গেছে, তার কোনো কথা বা কাজেই অবাক হওয়ার কিছু নেই। তকমাগুলো পরস্পরকে কাটে কীভাবে, তাও এতে বোঝা যায়। বুদ্ধি হলে তাকে একটা বেছে নিতে হতো। সীমালঙ্ঘনের সেই দায় নেই। আয়াতের শেষের এই দুটি শব্দ, কাওমুন তাগূন, এভাবে আছে আর একটি আয়াতে, ৫১:৫৩। সেখানকার আলোচনায় আগের জাতিগুলোর সূত্রে কথাটা ধরা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Test of Anyone's Intelligence",
          "bn": "কারও মেধা মাপার আয়াত নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks of particular people, these polytheists in at-Tabari's words and the great men of Quraysh in al-Baghawi's, and of what they said about the Prophet ﷺ. It licenses nothing against any living person or community. It does not say that people outside our faith are unintelligent; by these accounts, the men it describes were known for good sense. Nor is it a line to throw at a relative or a fellow believer, as though disagreeing with us proved a lack of reason.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নির্দিষ্ট কিছু লোকের কথা বলে, তাবারীর ভাষায় এই মুশরিকরা, বাগাভীর ভাষায় কুরাইশের বড় বড় লোক। আর বলে নবী ﷺ সম্পর্কে তারা কী বলেছিল, সে কথা। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। আমাদের দ্বীনের বাইরের মানুষ বুদ্ধিহীন, এমন কথাও আয়াতে নেই। এসব বর্ণনা অনুযায়ী, যাদের কথা এখানে বলা হয়েছে, বিবেচক বলেই তো তাদের সুনাম ছিল। আবার কোনো আত্মীয় বা মুমিন ভাইয়ের দিকে ছুড়ে মারার বাক্যও এটা নয়, যেন আমাদের সঙ্গে একমত না হওয়াটাই বুদ্ধি না থাকার প্রমাণ।"
          },
          {
            "en": "On the hadith side, al-Qurtubi relays a report about reason raised to the Prophet ﷺ, in two wordings, the second from Ibn 'Umar (RA), and says that at-Tirmidhi al-Hakim recorded it with his chain. He gives no grading, so it is only mentioned here and nothing is built on it. None of the other commentaries consulted attaches a narration to this verse, and none names an occasion for its coming down. It is read here from its own words and its place in the surah.",
            "bn": "হাদিসের দিক থেকে কুরতুবী বুদ্ধির প্রসঙ্গে নবী ﷺ-এর নামে একটি বর্ণনা আনেন, দুই রকম শব্দে। দ্বিতীয়টি ইবন উমর (রাঃ) থেকে। তিনি জানান, তিরমিযী আল হাকীম নিজের সনদে এটি বর্ণনা করেছেন। বর্ণনাটির মান কী, কুরতুবী তা বলেননি। তাই এখানে শুধু উল্লেখ করা হলো, এর উপর কোনো কথা দাঁড় করানো হয়নি। এখানে দেখা অন্য কোনো তাফসীর এ আয়াতের সঙ্গে কোনো বর্ণনা জোড়েনি, নাজিল হওয়ার কোনো উপলক্ষও বলেনি। আয়াতটি তাই পড়া হয়েছে তার নিজের শব্দ আর সূরায় তার জায়গা ধরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Gives the Orders?",
          "bn": "হুকুমটা কে দেয়?"
        },
        "p": [
          {
            "en": "Taken inward, the verse is a useful question to carry. When I refuse something I can usually produce reasons, and they may be well made. The verse asks what stands behind them: did my mind command this, or did something else decide and leave the mind to find the words? Ibn Kathir's gloss suggests one test. If part of me knows that what I am saying is untrue, my reason is not the one speaking. The Muyassar suggests another. If my reasons cancel each other out, perhaps none of them was the real one.",
            "bn": "আয়াতটিকে নিজের দিকে ফেরালে সঙ্গে রাখার মতো একটা প্রশ্ন পাওয়া যায়। কোনো কিছু ফিরিয়ে দিলে আমি সাধারণত কারণও দেখাতে পারি, সেগুলো শুনতে বেশ ভালোও লাগে। আয়াত জানতে চায়, তার পেছনে কে? হুকুমটা কি আমার বুদ্ধির, নাকি সিদ্ধান্ত নিয়েছে অন্য কিছু, আর বুদ্ধির ভাগে পড়েছে শুধু কথা খোঁজার কাজ? ইবন কাসীরের ব্যাখ্যা থেকে একটা পরীক্ষা পাওয়া যায়। যা বলছি তা সত্যি নয়, মনের একটা অংশ যদি এটা জানে, তবে কথাটা আমার বুদ্ধি বলছে না। মুয়াসসার থেকে পাওয়া যায় আরেকটা। আমার কারণগুলো যদি একটা আরেকটাকে কেটে দেয়, তবে হয়তো কোনোটাই আসল কারণ ছিল না।"
          },
          {
            "en": "Ibn Zayd's remark reaches anyone who is trusted for good judgement. A person can plan a budget, run an office and read people well, and never bring the same care to the question of what they worship and why. Good sense is needed there most of all, so sit with a page of the Qur'an as carefully as with a contract. Then ask for what those minds went without, in al-Qurtubi's explanation: tawfiq, Allah's help towards what is right.",
            "bn": "বিচারবুদ্ধির জন্য মানুষ যাঁর উপর ভরসা করে, ইবন যায়দের কথাটা তাঁর গায়েও এসে লাগে। একজন মানুষ সংসারের হিসাব কষতে পারেন, অফিস চালাতে পারেন, লোক চিনতেও পারেন। কিন্তু কার ইবাদত করছেন, কেন করছেন, সে প্রশ্নে হয়তো কখনো ততটা মন দেননি। অথচ বিবেচনা সবচেয়ে বেশি দরকার সেখানেই। একটা চুক্তিপত্র যতটা মন দিয়ে পড়েন, কুরআনের একটা পাতা নিয়েও ততটা মন দিয়ে বসুন। তারপর সেই জিনিসটা চান, কুরতুবীর ব্যাখ্যায় যা ওই বুদ্ধিগুলোর সঙ্গে ছিল না: তাওফীক, সঠিক পথে চলার জন্য আল্লাহর সাহায্য।"
          }
        ]
      }
    ]
  },
  "52:33-34": {
    "sections": [
      {
        "h": {
          "en": "From the Messenger to the Message",
          "bn": "বার্তাবাহক থেকে বার্তায়"
        },
        "p": [
          {
            "en": "Surah at-Tur, after describing the Garden, turns to the people in Makkah who rejected the Prophet ﷺ and questions them in a long run of sentences, most of them opening with am, or. Until this point the charges were about the man. 52:29 answers the labels soothsayer and madman, 52:30 reports the claim that he was a poet whose death they could sit and wait for, and 52:32 asks whether their own minds told them to say this, or whether they were simply a people who overstep every bound.",
            "bn": "সূরা তূর জান্নাতের বর্ণনা শেষ করে ফিরে তাকায় মক্কার সেই লোকদের দিকে, যারা নবী ﷺ-কে প্রত্যাখ্যান করেছিল। তারপর একের পর এক প্রশ্ন, যার বেশির ভাগ শুরু হয় 'আম' দিয়ে, মানে 'নাকি'। এ পর্যন্ত অভিযোগগুলো ছিল মানুষটিকে ঘিরে। ৫২:২৯ গণক আর পাগল তকমার জবাব দেয়। ৫২:৩০ জানায় তাদের দাবি: সে একজন কবি, তার মৃত্যুর অপেক্ষায় বসে থাকলেই চলবে। আর ৫২:৩২ জিজ্ঞেস করে, তাদের বুদ্ধিই কি তাদের এসব বলতে বলে, নাকি তারা আসলে সীমা ছাড়ানো এক জাতি।"
          },
          {
            "en": "With 52:33 the charge moves from the messenger to the message. Am yaquluna taqawwalahu: or do they say, he made it up? Six Arabic words set the claim and the reply side by side, and 52:34 answers in six more with a challenge. The two verses belong together: the first names the accusation and what lies under it, the second asks the accusers to prove it. Right after them, from 52:35, the questions turn to the accusers themselves, first their own creation and then the heavens and the earth.",
            "bn": "৫২:৩৩-এ এসে অভিযোগ বার্তাবাহককে ছেড়ে বার্তার দিকে মোড় নেয়। আম ইয়াকূলূনা তাকাওয়্যালাহু: নাকি তারা বলে, সে এটা বানিয়ে নিয়েছে? আরবিতে মাত্র ছয়টি শব্দে দাবি আর তার জবাব পাশাপাশি বসানো। ৫২:৩৪ আরও ছয় শব্দে জবাব দেয় একটা চ্যালেঞ্জ ছুড়ে। দুটি আয়াত তাই একসঙ্গে পড়ার মতো। প্রথমটি অভিযোগের নাম বলে আর তার নিচে কী আছে তা দেখিয়ে দেয়। দ্বিতীয়টি অভিযোগকারীদের বলে, প্রমাণ করে দেখাও। এর ঠিক পরে ৫২:৩৫ থেকে প্রশ্ন ঘুরে যায় অভিযোগকারীদের নিজেদের দিকে: আগে তাদের নিজেদের সৃষ্টি, তারপর আসমান ও যমীন।"
          }
        ]
      },
      {
        "h": {
          "en": "Words Forced Into Being",
          "bn": "জোর করে গড়া কথা"
        },
        "p": [
          {
            "en": "Every commentary fetched for this verse reads taqawwalahu the same way: he made the Qur'an up himself. Ibn Kathir glosses it as ikhtalaqahu wa-ftarahu min 'indi nafsihi, he invented and forged it on his own, and adds that they meant the Qur'an. At-Tabari has the idolaters say that Muhammad ﷺ taqawwala this Qur'an and takhallaqahu, made it up. The Muyassar, as-Sa'di and al-Baghawi all use the phrase min tilqa'i nafsihi, from his own self, and al-Qurtubi gives iftaʿalahu wa-ftarahu, contrived and forged it.",
            "bn": "এ আয়াতের যত তাফসীর আনা হয়েছে, সবগুলো তাকাওয়্যালাহু শব্দটা একইভাবে বোঝে: কুরআন সে নিজেই বানিয়েছে। ইবন কাসীর এর ব্যাখ্যা দেন ইখতালাকাহু ওয়াফতারাহু মিন ইনদি নাফসিহি: নিজের থেকে বানিয়েছে, মনগড়া রচনা করেছে। সঙ্গে বলে দেন, তারা কুরআনের কথাই বলছিল। তাবারীর ভাষায় মুশরিকরা বলত, মুহাম্মাদ ﷺ এ কুরআন তাকাওয়্যালা করেছে, তাখাল্লাকা করেছে, অর্থাৎ বানিয়ে নিয়েছে। মুয়াসসার, সা'দী আর বাগাভী তিনজনই বলেন 'মিন তিলকায়ি নাফসিহি', নিজের ভেতর থেকে। কুরতুবী লেখেন ইফতাআলাহু ওয়াফতারাহু: কৃত্রিমভাবে গড়েছে, মিথ্যা রচনা করেছে।"
          },
          {
            "en": "Two of them stop on the verb form itself. Al-Qurtubi defines at-taqawwul as takalluf al-qawl, forcing speech or putting words on, and says it is used for lying in most cases. Al-Baghawi gives the same definition but is stricter: it is used only for lying. Al-Qurtubi then lists related idioms: qawwaltani ma lam aqul, you made me say what I did not say, which he explains as you claimed it of me; and taqawwala 'alayhi, he lied against him. Read with these idioms, the word carries more than composing: it carries passing words off under someone else's name.",
            "bn": "দুজন তাফসীরকার ক্রিয়ার গঠনটার কাছে একটু থামেন। কুরতুবী তাকাওউলের সংজ্ঞা দেন তাকাল্লুফুল কাওল: জোর খাটিয়ে কথা বানানো, কষ্ট করে কথা গড়া। তিনি বলেন, শব্দটা বেশির ভাগ সময় মিথ্যার বেলায় আসে। বাগাভী একই সংজ্ঞা দেন, তবে আরও কড়াভাবে: শব্দটা মিথ্যা ছাড়া অন্য কিছুতে ব্যবহারই হয় না। কুরতুবী এরপর কয়েকটি বাগধারা আনেন। কাওয়্যালতানী মা লাম আকুল: আমি যা বলিনি তা তুমি আমার মুখে বসিয়েছ, মানে আমার নামে দাবি করেছ। আর তাকাওয়্যালা আলাইহি: তার নামে মিথ্যা বলেছে। এই বাগধারাগুলো পাশে রাখলে বোঝা যায়, শব্দটায় শুধু রচনার অভিযোগ নেই। আছে নিজের কথা অন্যের নামে চালিয়ে দেওয়ার অভিযোগ।"
          },
          {
            "en": "The Qur'an uses the same verb once more, this time as a supposition about the Prophet ﷺ himself. In 69:44 it says: wa-law taqawwala 'alayna ba'da l-aqawil, and if he had made up about Us some sayings. 69:45 to 69:47 then state what Allah would have done to him, and that no one could have shielded him. Read side by side, the two passages show the weight of the charge in 52:33. It was not that he wrote fine prose; it was that he placed his own words on Allah.",
            "bn": "একই ক্রিয়া কুরআনে আরেকবার এসেছে, এবার নবী ﷺ-কে নিয়েই এক শর্তবাক্যে। ৬৯:৪৪-এ বলা হয়েছে: ওয়া লাও তাকাওয়্যালা আলাইনা বা'দাল আকাউইল, সে যদি আমার নামে কোনো কথা বানিয়ে চালাত। তারপর ৬৯:৪৫ থেকে ৬৯:৪৭ বলে দেয় আল্লাহ তখন তাঁর সঙ্গে কী করতেন, আর কেউ তাঁকে রক্ষা করতে পারত না। দুই জায়গা পাশাপাশি পড়লে ৫২:৩৩-এর অভিযোগটা কত ভারী তা বোঝা যায়। অভিযোগ এ নয় যে তিনি সুন্দর গদ্য লিখেছেন। অভিযোগ হলো, নিজের কথা তিনি আল্লাহর নামে চালিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Not the Way They Tell It",
          "bn": "তারা যেমন বলে, তেমন নয়"
        },
        "p": [
          {
            "en": "Before the reply arrives, the form of the question already carries a verdict. Al-Qurtubi says the first am here is for inkar, denial, and glosses it: it is not as they say. Al-Baghawi says the same in his own words, laysa l-amru kama za'amu, the matter is not as they claimed, and at-Tabari opens his note on the reply with kadhabu fima qalu, they lied in what they said. The question is not asking for information; it holds the claim up so that it can be seen for what it is.",
            "bn": "জবাব আসার আগেই প্রশ্নের ধরনে একটা রায় লুকিয়ে থাকে। কুরতুবী বলেন, এখানে প্রথম 'আম' এসেছে ইনকার বা অস্বীকারের অর্থে। তাঁর ব্যাখ্যা: ব্যাপারটা তারা যেমন বলে তেমন নয়। বাগাভী নিজের ভাষায় একই কথা বলেন, লাইসাল আমরু কামা যাআমূ: তারা যা দাবি করেছে, ব্যাপার সে রকম নয়। তাবারী জবাবের ব্যাখ্যা শুরু করেন এই বলে, কাযাবূ ফীমা কালূ: যা বলেছে তাতে তারা মিথ্যা বলেছে। প্রশ্নটা তাই কোনো তথ্য জানতে চায় না। দাবিটাকে তুলে ধরে, যাতে তার আসল চেহারা চোখে পড়ে।"
          },
          {
            "en": "Then comes bal la yu'minun, rather, they do not believe. Bal shifts attention from what they say to why they say it. Ibn Kathir: their disbelief is what carries them to this statement. The Muyassar and as-Sa'di put it as a condition: had they believed, they would not have said what they said. At-Tabari: rather they do not believe, and so do not accept the truth that came to them from their Lord. Al-Qurtubi names the manner of it, juhudan wa-stikbaran, out of denial and arrogance, and al-Baghawi has they do not believe in the Qur'an, out of arrogance.",
            "bn": "তারপর আসে বাল লা ইউ'মিনূন: আসলে তারা ঈমানই আনে না। 'বাল' শব্দটা নজর সরিয়ে নেয় তারা কী বলছে সেখান থেকে, কেন বলছে সেদিকে। ইবন কাসীর বলেন, তাদের কুফরই তাদের দিয়ে এ কথা বলায়। মুয়াসসার আর সা'দী কথাটা বলেন শর্তের আকারে: তারা ঈমান আনলে এমন কথা বলত না। তাবারী বলেন, তারা ঈমান আনে না, তাই রবের কাছ থেকে আসা সত্যকে সত্য বলে মেনে নেয় না। কুরতুবী জুড়ে দেন কীভাবে: জুহূদান ওয়াসতিকবারান, অস্বীকার আর অহংকার থেকে। বাগাভীর কথায়, অহংকারের কারণে তারা কুরআনে ঈমান আনে না।"
          },
          {
            "en": "These are different emphases, not a dispute. Ibn Kathir and the two concise commentaries speak of cause, at-Tabari of the truth that is refused, and al-Qurtubi and al-Baghawi of the attitude behind the refusal. All of them read the six words alike: the charge of forgery is not where the rejection began, but what the rejection produced. That order matters. It means the argument about authorship was never the real question, and answering it on its own terms would not have reached what lay beneath it.",
            "bn": "এখানে মতভেদ নেই, আছে জোরের তফাত। ইবন কাসীর আর সংক্ষিপ্ত দুই তাফসীর কথা বলেন কারণ নিয়ে। তাবারী বলেন সেই সত্যের কথা, যা তারা মানেনি। কুরতুবী আর বাগাভী দেখান প্রত্যাখ্যানের পেছনের মনোভাব। তবে ছয়টি শব্দের অর্থ সবাই একইভাবে পড়েন। জালিয়াতির অভিযোগ থেকে প্রত্যাখ্যান শুরু হয়নি, বরং প্রত্যাখ্যান থেকেই অভিযোগের জন্ম। এই ক্রমটা গুরুত্বপূর্ণ। এর মানে, কে রচনা করেছে সে তর্ক কখনো আসল প্রশ্ন ছিল না। শুধু সে তর্কের জবাব দিলে নিচে চাপা পড়া আসল জায়গায় পৌঁছানো যেত না।"
          }
        ]
      },
      {
        "h": {
          "en": "Reasons Found After the Fact",
          "bn": "সিদ্ধান্তের পরে খোঁজা যুক্তি"
        },
        "p": [
          {
            "en": "The pattern is worth holding up to the light, because it is not confined to Makkah. A person decides first, out of attachment, fear of loss or plain pride, and then gathers reasons that make the decision look like a conclusion. The verse just before asks about exactly this: is it their minds that command them, or are they a people who overstep the bounds (52:32)? Bal la yu'minun answers in the same direction. The stated objection sits on the surface; the refusal sits underneath it.",
            "bn": "এই ধরনটা ভালো করে দেখে রাখার মতো, কারণ এটা শুধু মক্কার ব্যাপার নয়। মানুষ আগে সিদ্ধান্ত নিয়ে ফেলে। কখনো কিছুর মায়ায়, কখনো হারানোর ভয়ে, কখনো নিছক অহংকারে। তারপর যুক্তি জোগাড় করে, যাতে সিদ্ধান্তটাকে চিন্তার ফল বলে মনে হয়। ঠিক আগের আয়াত এ প্রশ্নই তোলে: তাদের বুদ্ধি কি তাদের এ নির্দেশ দেয়, নাকি তারা সীমালঙ্ঘনকারী জাতি (৫২:৩২)? বাল লা ইউ'মিনূন একই দিকে জবাব দেয়। মুখের আপত্তিটা থাকে উপরে, আর প্রত্যাখ্যানটা থাকে তার নিচে।"
          },
          {
            "en": "Al-Baghawi marks the next step with a short bridge: thumma alzamahum al-hujja, then He bound them with the proof. The Qur'an does not leave the matter at naming motives, which the hearers could simply deny. It moves to something that can be checked in public. If the claim is that one man produced this out of his own resources, then the claim makes a prediction, and the prediction can be tested by anyone who speaks the same language as he did.",
            "bn": "পরের ধাপে যাওয়ার আগে বাগাভী ছোট একটা সেতু বাঁধেন: সুম্মা আলযামাহুমুল হুজ্জাহ, তারপর তিনি প্রমাণ দিয়ে তাদের বেঁধে ফেললেন। মনের উদ্দেশ্য ধরিয়ে দিয়েই কুরআন থেমে থাকে না, কারণ শ্রোতারা সেটা সহজেই অস্বীকার করতে পারত। কুরআন এমন জিনিসের দিকে যায়, যা সবার সামনে যাচাই করা যায়। দাবিটা যদি হয়, একজন মানুষ নিজের সাধ্যে এটা বানিয়েছে, তাহলে দাবির ভেতরেই একটা ভবিষ্যদ্বাণী আছে। আর তাঁর ভাষায় কথা বলে এমন যে কেউ সেটা পরখ করে দেখতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Then Let Them Bring One",
          "bn": "তাহলে তারাও আনুক"
        },
        "p": [
          {
            "en": "Fa-l-ya'tu bi-hadithin mithlihi in kanu sadiqin: then let them bring a discourse like it, if they are truthful. At-Tabari explains why the demand is fair. Those who said it, he writes, are people of Muhammad's own tongue ﷺ, and it would not be beyond them to bring the like of what he brought, if they are truthful that he made it up. The challenge takes their own claim as its measure: whatever one man of their language could do, others of that language could do too.",
            "bn": "ফালইয়া'তূ বিহাদীসিম মিসলিহী ইন কানূ সাদিকীন: তাহলে তারা এর মতো একটা বাণী নিয়ে আসুক, যদি সত্যবাদী হয়। দাবিটা কেন ন্যায্য, তাবারী তা বুঝিয়ে বলেন। যারা এ কথা বলেছে, তারা মুহাম্মাদ ﷺ-এর ভাষারই লোক। তারা যদি সত্যিই মনে করে যে তিনি এটা বানিয়েছেন, তাহলে তিনি যা এনেছেন তার মতো কিছু আনা তাদের সাধ্যের বাইরে হওয়ার কথা নয়। চ্যালেঞ্জটা তাই তাদের নিজেদের দাবিকেই মাপকাঠি বানায়। ওই ভাষার একজন মানুষ যা পারে, সে ভাষার অন্যরাও তা পারার কথা।"
          },
          {
            "en": "The commentators spell out what the likeness would mean. Al-Qurtubi: a Qur'an resembling it, from themselves. The Muyassar: speech like the Qur'an. Al-Baghawi names the measure: like the Qur'an in its nazm, its arrangement, and in the beauty of its expression. The condition at the end goes back to 52:33. They are to be truthful in the very thing they asserted, as the Muyassar puts it, that Muhammad ﷺ made it up; Ibn Kathir words it the same way, truthful in saying taqawwalahu wa-ftarahu.",
            "bn": "'এর মতো' বলতে কী বোঝায়, তাফসীরকারেরা তা খুলে বলেন। কুরতুবী: নিজেদের থেকে কুরআনের মতো কিছু। মুয়াসসার: কুরআনের মতো কালাম। বাগাভী মাপকাঠিটা নির্দিষ্ট করে দেন: কুরআনের মতো নাযম বা গাঁথুনিতে, আর বক্তব্যের সৌন্দর্যে। আয়াতের শেষের শর্তটা ফিরে যায় ৫২:৩৩-এর দিকে। মুয়াসসারের ভাষায়, তাদের সত্যবাদী হতে হবে ঠিক সেই দাবিতে, যা তারা করেছিল: মুহাম্মাদ ﷺ এটা বানিয়েছেন। ইবন কাসীরও একইভাবে বলেন: 'তাকাওয়্যালাহু ওয়াফতারাহু', এ কথায় তারা যদি সত্যবাদী হয়।"
          },
          {
            "en": "As-Sa'di turns to the challenged audience and addresses them directly. You are the eloquent Arabs, he writes, the masters of fine speech, and he has challenged you to bring its like, so that either your counter-attempt proves you right or you admit that he is truthful; and even if you gathered, you and men and jinn, you could not match it. At that point, he says, you stand between two things: either you believe in it and are guided by its guidance, or you are stubborn, following a falsehood you know to be false.",
            "bn": "সা'দী চ্যালেঞ্জের শ্রোতাদের দিকে ফিরে সরাসরি কথা বলেন। তোমরা তো বাকপটু আরব, ভাষার ওস্তাদ। তিনি তোমাদের চ্যালেঞ্জ দিয়েছেন এর মতো কিছু আনতে। পাল্টা কিছু আনতে পারলে তোমাদের দাবি সত্য প্রমাণ হবে, নইলে তাঁর সত্যতা মেনে নিতে হবে। আর তোমরা, মানুষ আর জিন সবাই মিলে একজোট হলেও এর মোকাবিলা করতে পারবে না। সা'দী বলেন, তখন তোমাদের সামনে দুটি পথ। হয় এতে ঈমান এনে এর হিদায়াতে চলবে, নয়তো জেনেশুনে বাতিলের পেছনে ছুটে জেদ ধরে থাকবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Book, Ten Surahs, One",
          "bn": "পুরো কিতাব, দশ সূরা, এক সূরা"
        },
        "p": [
          {
            "en": "Ibn Kathir widens the frame. If they are truthful, he writes, let them bring the like of what Muhammad ﷺ brought of this Qur'an; and even if they gathered with all the people of the earth, jinn and men, they would not bring its like, nor ten surahs like it, nor a single surah like it. He gives no verse numbers at this point, but the three steps he lists match challenges that appear elsewhere in the Qur'an, and they are easy to locate.",
            "bn": "ইবন কাসীর দৃষ্টিটা আরও প্রসারিত করেন। তিনি বলেন, তারা সত্যবাদী হলে মুহাম্মাদ ﷺ এই কুরআনে যা এনেছেন তার মতো কিছু আনুক। দুনিয়ার সব মানুষ আর জিন মিলে একজোট হলেও তারা এর মতো কিছু আনতে পারবে না। এর মতো দশটি সূরাও নয়, একটি সূরাও নয়। এখানে তিনি কোনো আয়াত নম্বর দেননি। তবে তাঁর বলা তিনটি ধাপ কুরআনের অন্য জায়গার চ্যালেঞ্জগুলোর সঙ্গে মিলে যায়, আর সেগুলো খুঁজে পাওয়া কঠিন নয়।"
          },
          {
            "en": "17:88 speaks of mankind and the jinn gathering to produce the like of this Qur'an and failing, even if they helped one another. 11:13 opens with the same words as our verse, am yaquluna, or do they say, followed by iftarahu, he invented it, and asks for ten surahs like it. 10:38 asks for a single surah after the same opening, and 2:23 asks those in doubt for a surah like it. Three of them close, as 52:34 does, on the same condition of being truthful.",
            "bn": "১৭:৮৮ বলে, মানুষ আর জিন মিলে এ কুরআনের মতো কিছু আনতে একজোট হলেও পারবে না, পরস্পরকে সাহায্য করলেও না। ১১:১৩ শুরু হয় আমাদের আয়াতের মতো একই শব্দে, আম ইয়াকূলূনা, নাকি তারা বলে, তারপর ইফতারাহু, সে এটা বানিয়েছে। সেখানে চাওয়া হয়েছে এর মতো দশটি সূরা। ১০:৩৮ একই শুরুর পর চায় একটি সূরা। আর ২:২৩ যারা সন্দেহে আছে তাদের কাছে চায় এর মতো একটি সূরা। এর তিনটিই ৫২:৩৪-এর মতো শেষ হয় সত্যবাদিতার একই শর্তে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Variant al-Qurtubi Records",
          "bn": "কুরতুবীর উল্লেখ করা ভিন্ন পাঠ"
        },
        "p": [
          {
            "en": "Al-Qurtubi notes one more detail. Al-Jahdari, he reports, read the phrase as bi-hadithi mithlihi, joining the two nouns in a possessive construct instead of a noun and its description. On that reading, he explains, the pronoun in mithlihi refers to the Prophet ﷺ, and the discourse, meaning the Qur'an, is attached to him because he is the one sent with it: let them bring the discourse of one like him. On the reading of the jama'a, the main body of readers, the pronoun refers to the Qur'an.",
            "bn": "কুরতুবী আরও একটি খুঁটিনাটি উল্লেখ করেন। তিনি জানান, জাহদারী শব্দ দুটি পড়েছেন 'বিহাদীসি মিসলিহী', অর্থাৎ বিশেষ্য আর তার বিশেষণ হিসেবে নয়, সম্বন্ধপদে জুড়ে দিয়ে। তাঁর ব্যাখ্যা অনুযায়ী এ পাঠে 'মিসলিহী'-র সর্বনাম ফেরে নবী ﷺ-এর দিকে। আর হাদীস, মানে কুরআন, তাঁর সঙ্গে জোড়া হয়েছে কারণ তিনিই তা নিয়ে প্রেরিত। অর্থ দাঁড়ায়: তারা তাঁর মতো কারও বাণী নিয়ে আসুক। কিন্তু জামাআর পাঠে, অর্থাৎ অধিকাংশ কারীর পাঠে, সর্বনাম ফেরে কুরআনের দিকে।"
          },
          {
            "en": "Al-Qurtubi gives it as al-Jahdari's reading set against that of the majority, and it is not the text recited in the mushaf; this article treats it only as a reported variant. On the reading that is recited, the pronoun goes back to the Qur'an, and the demand is to bring speech like it. Nor do these verses come with a narration: none of the commentaries fetched for 52:33 and 52:34 attaches a hadith or an occasion of revelation to them, so what is said here rests on the verses and their tafsir.",
            "bn": "কুরতুবী এটাকে উপস্থাপন করেন জাহদারীর পাঠ হিসেবে, অধিকাংশের পাঠের বিপরীতে। মুসহাফে যে পাঠ তিলাওয়াত হয়, এটা সেটা নয়। তাই এ লেখায় একে শুধু বর্ণিত একটি ভিন্ন পাঠ হিসেবেই দেখা হয়েছে। তিলাওয়াতের পাঠে সর্বনাম ফেরে কুরআনের দিকে, আর দাবি হলো এর মতো কালাম আনা। এ দুই আয়াতের সঙ্গে কোনো বর্ণনাও যুক্ত নেই। ৫২:৩৩ ও ৫২:৩৪-এর যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এখানে কোনো হাদীস বা শানে নুযূল জুড়ে দেয়নি। তাই এখানকার আলোচনা দাঁড়িয়ে আছে আয়াত আর তার তাফসীরের উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Testing Before Dismissing",
          "bn": "নাকচের আগে পরখ"
        },
        "p": [
          {
            "en": "The verses answer a claim made by particular people about a particular book, and the commentators name them as the idolaters who heard the Prophet ﷺ. They brand no one today. Calling a living person a denier of the Qur'an on the strength of these verses, or reading them as a verdict on any community, takes them where they do not go. What they do offer every reader is a question to put to himself, and it is sharper for being asked of oneself rather than of others.",
            "bn": "আয়াত দুটি নির্দিষ্ট কিছু মানুষের, নির্দিষ্ট একটি কিতাব নিয়ে করা দাবির জবাব দেয়। তাফসীরকারেরা তাদের পরিচয় দেন সেই মুশরিক হিসেবে, যারা নবী ﷺ-এর কথা শুনেছিল। আজকের কাউকে এ আয়াত কোনো তকমা দেয় না। এর জোরে কোনো জীবিত মানুষকে কুরআন অস্বীকারকারী বলা, বা কোনো সম্প্রদায়ের উপর রায় হিসেবে পড়া, আয়াতকে এমন জায়গায় টেনে নেওয়া যেখানে সে যায় না। আয়াত বরং প্রত্যেক পাঠকের হাতে একটা প্রশ্ন তুলে দেয়। প্রশ্নটা অন্যকে নয়, নিজেকে করলেই তার ধার বেশি।"
          },
          {
            "en": "That question has two parts. The first comes from bal la yu'minun: when I turn down something true, is my stated reason the real one, or a cover for a decision I made earlier? The second comes from the challenge: have I actually tested what I am dismissing? The accusers called the Qur'an one man's invention without setting a single passage beside it. It is easy to call something ordinary from a distance; the claim only means something once a person has tried to match it.",
            "bn": "প্রশ্নটার দুটি অংশ। প্রথমটা আসে বাল লা ইউ'মিনূন থেকে: কোনো সত্য যখন ফিরিয়ে দিই, মুখে যে কারণ বলি সেটাই কি আসল কারণ? নাকি আগেই নিয়ে ফেলা সিদ্ধান্ত ঢাকার পর্দা? দ্বিতীয়টা আসে চ্যালেঞ্জ থেকে: যা নাকচ করছি, তা কি কখনো সত্যিই পরখ করে দেখেছি? অভিযোগকারীরা কুরআনকে এক মানুষের বানানো বলেছিল, অথচ এর পাশে রাখার মতো একটি অংশও হাজির করেনি। দূর থেকে কোনো কিছুকে সাধারণ বলে দেওয়া সহজ। কথাটার দাম তৈরি হয় তখনই, যখন কেউ সত্যিই তার সমান কিছু গড়তে চেষ্টা করে।"
          },
          {
            "en": "For a believer the verses hold a quieter invitation too. The two paths as-Sa'di describes, belief that is guided and stubbornness that knows better, were set before the people of Makkah, but the same choice returns in small forms whenever the Qur'an is recited: to let a verse correct me, or to find a reason why it does not apply to me. Ibn Kathir reads 52:34 as a challenge that will never be met, and the fitting response to that is not pride, but closer listening.",
            "bn": "মুমিনের জন্য আয়াত দুটিতে আরও একটা নীরব আহ্বান আছে। সা'দী যে দুই পথের কথা বলেন, হিদায়াতপ্রাপ্ত ঈমান আর জেনেশুনে জেদ, তা রাখা হয়েছিল মক্কার লোকদের সামনে। কিন্তু কুরআন যখনই তিলাওয়াত হয়, একই বাছাই ছোট আকারে ফিরে আসে। কোনো আয়াতকে আমাকে শুধরে দিতে দেব, নাকি খুঁজে বের করব কেন এটা আমার বেলায় খাটে না? ইবন কাসীর ৫২:৩৪-কে এমন চ্যালেঞ্জ হিসেবে পড়েন, যার মোকাবিলা কখনো হবে না। এর উপযুক্ত জবাব অহংকার নয়, আরও মন দিয়ে শোনা।"
          }
        ]
      }
    ]
  },
  "52:35": {
    "sections": [
      {
        "h": {
          "en": "Now They Are the Subject",
          "bn": "এবার প্রশ্ন তাদের নিয়েই"
        },
        "p": [
          {
            "en": "Am khuliqu min ghayri shay'in am humu al-khaliqun: or were they created from nothing, or are they the creators? Eight Arabic words hold two questions, each opening with am, or. In 52:30 to 52:34 the talk was of the Messenger ﷺ and of what he recited, and it ended in a challenge to bring something like it. Even 52:32, which weighs their minds, does so over what they said of him. Here the subject changes. The people who had been passing judgement on him are asked about themselves, and about something none of them saw happen: how they came to exist.",
            "bn": "আম খুলিকূ মিন গাইরি শাইয়িন আম হুমুল খালিকূন: নাকি তারা কোনো কিছু ছাড়াই সৃষ্টি হয়েছে, নাকি তারাই স্রষ্টা? আরবিতে আটটি শব্দ, তার ভেতরে দুটি প্রশ্ন। দুটিরই শুরু আম দিয়ে, অর্থাৎ নাকি। ৫২:৩০ থেকে ৫২:৩৪ পর্যন্ত কথা চলছিল রাসূল ﷺ আর তাঁর তিলাওয়াত করা বাণী নিয়ে। শেষে এসেছিল চ্যালেঞ্জ: এর মতো কিছু নিয়ে এসো। ৫২:৩২ আয়াতে তাদের বুদ্ধির কথা ওঠে ঠিকই, তবে সেটাও তাঁর সম্পর্কে তারা যা বলছিল তা নিয়ে। এখানে এসে প্রসঙ্গ ঘুরে যায়। এতক্ষণ যারা তাঁকে বিচার করছিল, এবার প্রশ্ন তাদের নিজেদের নিয়ে। আর প্রশ্নটা এমন এক ঘটনার, যা তাদের কেউই ঘটতে দেখেনি: তারা এল কোথা থেকে?"
          },
          {
            "en": "Ibn Kathir opens his comment by naming what the passage is for. It stands, he says, to establish that Allah is the Lord and that He alone is to be worshipped. Those are two claims, and the verse states neither of them. It only asks. The reflection on 52:36 counts the questions in this long run and takes up what comes next, about the heavens and the earth. This reflection stays with the eight words that come first, because the commentators hear several questions inside them.",
            "bn": "এ অংশের কাজ কী, ইবন কাসীর তাঁর আলোচনা শুরুই করেন সে কথা দিয়ে। তিনি বলেন, আল্লাহই যে রব আর ইবাদত যে কেবল তাঁরই, এখানে তা-ই সাব্যস্ত হচ্ছে। দাবি এখানে দুটি, অথচ আয়াত মুখে কোনোটাই বলে না, শুধু প্রশ্ন করে। প্রশ্নের এই লম্বা সারিতে মোট কয়টি প্রশ্ন, তা গোনা আছে ৫২:৩৬ আয়াতের আলোচনায়। পরের প্রশ্নটি, আসমান ও যমীন নিয়ে, সেখানেই পাবেন। এ আলোচনা থাকছে তার আগের আটটি শব্দ নিয়ে, কারণ এর ভেতরে তাফসীরকারেরা একাধিক প্রশ্ন শুনতে পান।"
          }
        ]
      },
      {
        "h": {
          "en": "Without What, Exactly?",
          "bn": "'কিছু ছাড়া' মানে কী ছাড়া"
        },
        "p": [
          {
            "en": "The first question turns on a short phrase, min ghayri shay'. Shay' is a thing, and the verse does not say what kind of thing would be missing. Were they created without a maker? Without parents? Without a purpose? The commentaries read here give all three answers, and names are attached to each. Every reading supplies a different missing thing, and so each one puts a slightly different question to the hearer: about his origin, about his ability to understand, or about what his life is for.",
            "bn": "প্রথম প্রশ্নটা দাঁড়িয়ে আছে ছোট একটা কথার উপর: মিন গাইরি শাই। শাই মানে কিছু বা বস্তু। কোন জিনিসটা না থাকার কথা হচ্ছে, আয়াত তা খুলে বলেনি। স্রষ্টা ছাড়া? মা-বাবা ছাড়া? নাকি কোনো উদ্দেশ্য ছাড়া? এখানে পড়া তাফসীরগুলোতে তিনটি উত্তরই আছে, প্রতিটির সঙ্গে কারও না কারও নামও আছে। কী নেই, একেক ব্যাখ্যায় তার জবাব একেক রকম। তাই শ্রোতার সামনে প্রশ্নটাও একটু একটু বদলে যায়: কখনো তার উৎস নিয়ে, কখনো তার বোঝার ক্ষমতা নিয়ে, কখনো তার জীবনের উদ্দেশ্য নিয়ে।"
          },
          {
            "en": "Al-Qurtubi clears the ground with a remark on the opening word. Am here is an added connective, he says, and the sense is simply: were they created from nothing? The question can then be heard on its own, with no earlier half to complete it. He goes on to record all three readings one after another, beginning with the one he gives from Ibn 'Abbas (RA), and he does not say which of them he prefers. The next three sections take them in that order.",
            "bn": "শুরুর শব্দটা নিয়ে একটা কথা বলে কুরতুবী আগে পথ পরিষ্কার করে নেন। তাঁর মতে এখানে আম বাড়তি একটা সংযোগের শব্দ, কথাটা আসলে সোজা: তারা কি কোনো কিছু ছাড়াই সৃষ্টি হয়েছে? তাহলে প্রশ্নটা একাই শোনা যায়, আগের কোনো অর্ধেকের অপেক্ষায় থাকতে হয় না। এরপর তিনি একে একে তিনটি ব্যাখ্যাই আনেন। শুরু করেন ইবন আব্বাস (রাঃ)-এর নামে যেটি দিয়েছেন সেটি দিয়ে। কোনটি তাঁর বেশি পছন্দ, তা বলেন না। সামনের তিনটি অংশে সেই ক্রমেই ব্যাখ্যাগুলো আসছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Made, With No Maker",
          "bn": "সৃষ্টি আছে, স্রষ্টা নেই?"
        },
        "p": [
          {
            "en": "The first reading is the one al-Qurtubi and al-Baghawi both give from Ibn 'Abbas (RA): min ghayri rabb, without a Lord. In al-Qurtubi's wording the phrase runs on: a Lord who created them and determined their measure. Neither of them gives a chain for it here. The missing thing, on this reading, is the One who made them. The question asks whether a human being can be here, alive and speaking, with nobody having brought him into being.",
            "bn": "প্রথম ব্যাখ্যাটি কুরতুবী আর বাগাভী দুজনেই এনেছেন ইবন আব্বাস (রাঃ) থেকে: মিন গাইরি রব, কোনো রব ছাড়া। কুরতুবীর বর্ণনায় কথাটা আরেকটু লম্বা: এমন কোনো রব ছাড়া, যিনি তাদের সৃষ্টি করেছেন আর তাদের পরিমাপ ঠিক করে দিয়েছেন। দুজনের কেউই এখানে এর সনদ দেননি। এ ব্যাখ্যায় যাঁর না থাকার কথা হচ্ছে, তিনি স্বয়ং স্রষ্টা। একজন মানুষ দিব্যি বেঁচে আছে, কথা বলছে, অথচ তাকে অস্তিত্বে আনেননি কেউ, এমন কি হতে পারে? প্রশ্নটা এটাই।"
          },
          {
            "en": "Ibn Kathir and the Muyassar read it the same way without naming Ibn 'Abbas (RA). Were they brought into existence, Ibn Kathir asks, with no one to bring them into existence? His reply covers both halves of the verse: neither this nor that; it is Allah who created them and brought them forth after they had not been a thing mentioned. Those words echo 76:1, where man is reminded of a stretch of time when exactly that was true of him. The Muyassar calls both possibilities false and impossible.",
            "bn": "ইবন কাসীর আর মুয়াসসারও একই অর্থ ধরেন, তবে ইবন আব্বাস (রাঃ)-এর নাম নেন না। ইবন কাসীরের ভাষায় প্রশ্নটা হলো: অস্তিত্ব দেওয়ার কেউ ছাড়াই কি তারা অস্তিত্ব পেয়ে গেল? তাঁর জবাব আয়াতের দুই অংশকেই ছুঁয়ে যায়: এটাও নয়, ওটাও নয়। আল্লাহই তাদের সৃষ্টি করেছেন, অস্তিত্বে এনেছেন, যখন তারা উল্লেখ করার মতো কিছুই ছিল না। কথাগুলোতে ৭৬:১ আয়াতের সুর বাজে। সেখানে মানুষকে মনে করিয়ে দেওয়া হয় ঠিক এমনই এক সময়ের কথা। আর মুয়াসসারের কথায়, দুটি সম্ভাবনাই বাতিল ও অসম্ভব।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Father Nor Mother",
          "bn": "বাবাও নেই, মাও নেই?"
        },
        "p": [
          {
            "en": "At-Tabari hears something else. From nothing means, in his explanation, without fathers and without mothers. Were these idolaters created that way, he asks, so that they are like jamad, lifeless things? Such things do not reason. They understand no proof of Allah's, draw no lesson from any sign He gives, and take no admonition to heart. On this reading the question is about how they listen.",
            "bn": "তাবারী শোনেন অন্য কথা। তাঁর ব্যাখ্যায় কোনো কিছু ছাড়া মানে বাবা ছাড়া, মা ছাড়া। এই মুশরিকেরা কি তেমনভাবেই সৃষ্টি হয়েছে, আর সে জন্যই কি তারা জামাদ, অর্থাৎ প্রাণহীন জড়বস্তুর মতো? জড়বস্তু ভাবতে পারে না। আল্লাহর কোনো প্রমাণ সে বোঝে না, তাঁর দেওয়া কোনো নিদর্শন থেকে শিক্ষা নেয় না, কোনো উপদেশও তার গায়ে লাগে না। এ ব্যাখ্যায় প্রশ্নটা তাদের শোনার ধরন নিয়ে।"
          },
          {
            "en": "Al-Qurtubi gives the same reading, credits it to Ibn 'Ata', and includes the reply. They are not like that: were they not created from a drop, a clot and a morsel of flesh? Those are stages that 23:14 names as well. So they had parents, and they grew as every child grows. Against lifeless things, this reading says, no proof of Allah's can stand, because they do not reason. People who were carried and born, and who could argue as these did, cannot shelter behind that.",
            "bn": "একই ব্যাখ্যা কুরতুবীও এনেছেন ইবন আতার নামে, সঙ্গে জবাবটাও আছে। না, তারা এমন নয়। তাদের কি নুতফা, আলাকা আর মুদগা থেকে, মানে শুক্রবিন্দু, জমাট রক্ত আর গোশতের টুকরা থেকে সৃষ্টি করা হয়নি? এই ধাপগুলোর নাম ২৩:১৪ আয়াতেও আছে। কাজেই তাদের মা-বাবা ছিল, আর দশটা শিশুর মতোই তারা বেড়ে উঠেছে। এ ব্যাখ্যা বলে, জড়বস্তুর বিরুদ্ধে আল্লাহর কোনো প্রমাণ দাঁড়ায় না, কারণ তার বোধ নেই। কিন্তু যারা মায়ের পেটে বড় হয়েছে, জন্মেছে, আর এদের মতো তর্কও করতে জানে, তারা এ আড়ালে লুকাতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "For No Reason at All?",
          "bn": "একেবারে বিনা কারণে?"
        },
        "p": [
          {
            "en": "The third reading changes the force of one small word. Min, from, stands here for li, for, in Ibn Kaysan's reading as al-Qurtubi reports it, so the question becomes: were they created for nothing? That is, created in vain, 'abathan, and left to themselves, suda. Al-Baghawi reports him too, adding neither commanded nor forbidden, and an everyday idiom comes with it: someone says, I did such and such from nothing, and means for no reason. At-Tabari records this meaning with the same idiom, but only under the words it has been said.",
            "bn": "তৃতীয় ব্যাখ্যায় বদলে যায় ছোট একটা শব্দের জোর। কুরতুবী ইবন কায়সানের যে ব্যাখ্যা এনেছেন, তাতে মিন এখানে লি-এর অর্থে, মানে থেকে নয়, জন্য। প্রশ্নটা তখন দাঁড়ায়: তারা কি এমনিই সৃষ্টি হয়েছে, কোনো কিছুর জন্য নয়? অর্থাৎ আবাসান, অনর্থক, আর সুদা, নিজের মতো ছেড়ে দেওয়া। বাগাভীও তাঁর কথা এনেছেন, সঙ্গে আছে: কোনো আদেশও নেই, নিষেধও নেই। রোজকার একটা কথার উদাহরণও সেখানে আছে। কেউ বলে, কাজটা আমি কিছু ছাড়াই করেছি, মানে বিনা কারণে। তাবারীও একই উদাহরণসহ এ অর্থ উল্লেখ করেন, তবে শুধু 'বলা হয়েছে' বলে।"
          },
          {
            "en": "Al-Baghawi sets az-Zajjaj beside him: were they created to no purpose, batilan, not to be called to account and not to be commanded? Ibn Kaysan's two words have verses of their own. 23:115 asks, did you think that We created you 'abathan, and 75:36 asks whether man thinks he will be left suda; the reflection on 75:36 explains that word at length. The commentaries read here do not cite either verse at this point. The link is ours, and it rests on the shared words.",
            "bn": "বাগাভী তাঁর পাশে রাখেন যাজ্জাজকে। তাঁর মতে প্রশ্নটা হলো, তারা কি বাতিলান, মানে বৃথাই সৃষ্টি হয়েছে, যাদের হিসাবও নেওয়া হবে না, কোনো আদেশও দেওয়া হবে না? ইবন কায়সানের শব্দ দুটি কুরআনেও নিজ নিজ জায়গায় আছে। ২৩:১১৫ আয়াতে প্রশ্ন: তোমরা কি ভেবেছিলে, আমি তোমাদের আবাসান সৃষ্টি করেছি? আর ৭৫:৩৬ আয়াতে: মানুষ কি ভাবে, তাকে সুদা ছেড়ে দেওয়া হবে? সুদা শব্দের লম্বা ব্যাখ্যা ৭৫:৩৬ আয়াতের আলোচনায় পাবেন। এখানে পড়া তাফসীরগুলো এ জায়গায় আয়াত দুটির কথা তোলেনি। যোগসূত্রটা আমাদের, শব্দের মিল দেখে টানা।"
          }
        ]
      },
      {
        "h": {
          "en": "Creators of What?",
          "bn": "কিসের স্রষ্টা তারা?"
        },
        "p": [
          {
            "en": "The second question is shorter still: or are they the creators? The verse does not say of what. Ibn Kathir supplies themselves: or did they bring themselves into existence? Al-Baghawi, as-Sa'di and the Muyassar supply the same word. At-Tabari's object is wider, the creators of this creation, and he ties it to obedience: is that why they neither follow Allah's command nor stop at what He forbade? Command and prohibition, he says, belong to the creator. The reflection on 52:36 shows how he carries that reasoning on to the heavens and the earth.",
            "bn": "দ্বিতীয় প্রশ্নটা আরও ছোট: নাকি তারাই স্রষ্টা? কিসের স্রষ্টা, আয়াত বলে না। ইবন কাসীর বসান 'নিজেদের': নাকি তারা নিজেরাই নিজেদের অস্তিত্ব দিয়েছে? বাগাভী, সা'দী আর মুয়াসসারও একই শব্দ বসান। তাবারীর অর্থ আরও ছড়ানো: তারা কি এই সৃষ্টিজগতের স্রষ্টা? কথাটাকে তিনি আনুগত্যের সঙ্গে জুড়ে দেন। সে কারণেই কি তারা আল্লাহর আদেশ মানে না, তাঁর নিষেধেও থামে না? কেননা আদেশ আর নিষেধের অধিকার স্রষ্টার। এই যুক্তিকে তিনি কীভাবে আসমান-যমীন পর্যন্ত টেনে নেন, তা আছে ৫২:৩৬ আয়াতের আলোচনায়।"
          },
          {
            "en": "The two objects lead to the same point. Al-Baghawi ends his note, after Ibn Kaysan's reading, with the question put this way: or are they their own creators, so that no command of Allah is binding on them? Someone who had made himself would answer to nobody. 7:54 joins the two ideas in the case of Allah: His is the creation and the command. None of the commentaries read here cites that verse at this place. The link is ours: it names together the two things at-Tabari's argument joins.",
            "bn": "কর্ম দুটি আলাদা, কিন্তু গিয়ে মেলে এক জায়গায়। ইবন কায়সানের ব্যাখ্যার পর বাগাভী তাঁর আলোচনা শেষ করেন প্রশ্নটা এভাবে রেখে: নাকি তারা নিজেরাই নিজেদের স্রষ্টা, তাই আল্লাহর কোনো আদেশ মানা তাদের উপর জরুরি নয়? নিজেকে যে নিজে বানিয়েছে, তার তো কারও কাছে জবাব দেওয়ার কথা নয়। ৭:৫৪ আয়াতে আল্লাহর বেলায় কথা দুটি পাশাপাশি এসেছে: সৃষ্টি তাঁর, হুকুমও তাঁর। এখানে পড়া কোনো তাফসীরে এ জায়গায় আয়াতটির উল্লেখ নেই। যোগসূত্রটা আমাদের: তাবারীর যুক্তি যে দুটি বিষয়কে জোড়ে, আয়াতটিতে সে দুটির নাম একসঙ্গে আছে।"
          },
          {
            "en": "Al-Qurtubi then notes the obvious: they do not say that they made themselves. So he turns the question round. Once they admit that there is a creator other than themselves, what keeps them from acknowledging that worship is due to Him and not to the idols, and that He is able to raise the dead? 43:87 reports what they would say if asked who created them: Allah. The reflection on that verse follows where such an answer ought to lead.",
            "bn": "এরপর কুরতুবী একটা সোজা কথা মনে করিয়ে দেন: তারা তো বলে না যে তারা নিজেরাই নিজেদের বানিয়েছে। তাই প্রশ্নটা তিনি ঘুরিয়ে দেন। নিজেরা ছাড়া অন্য একজন স্রষ্টা আছেন, এ কথা যখন তারা মেনেই নেয়, তখন বাধাটা কোথায়? মূর্তির বদলে তাঁর ইবাদত মেনে নিতে, আর তিনি যে মৃতকে আবার জীবিত করতে পারেন তা মানতে আটকাচ্ছে কিসে? কে তাদের সৃষ্টি করেছেন জিজ্ঞেস করলে তারা কী বলবে, ৪৩:৮৭ আয়াতে তা আছে: আল্লাহ। এমন উত্তরের পর কোথায় পৌঁছানোর কথা ছিল, সে আলোচনা ওই আয়াতেই পাবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "As-Sa'di Counts the Cases",
          "bn": "সা'দী সম্ভাবনাগুলো গোনেন"
        },
        "p": [
          {
            "en": "As-Sa'di treats the verse as a complete argument. It reasons with them, he says, through something that leaves them only two courses: to yield to the truth, or to step outside what reason and religion require. They were denying the oneness of Allah and calling His Messenger ﷺ a liar, and that, in his view, entails denying that Allah created them. So he goes back to the beginning and sets out the possibilities. It is settled in reason as well as in revelation, he writes, that there are three and no more.",
            "bn": "সা'দীর কাছে আয়াতটি নিজেই এক পূর্ণ যুক্তি। তিনি বলেন, এখানে এমন এক বিষয় দিয়ে তাদের সঙ্গে যুক্তি করা হচ্ছে, যার পর পথ থাকে কেবল দুটি: হয় সত্য মেনে নেওয়া, নয়তো বিবেক আর দ্বীন যা দাবি করে তার বাইরে চলে যাওয়া। তারা আল্লাহর একত্ব অস্বীকার করছিল, তাঁর রাসূল ﷺ-কে মিথ্যাবাদী বলছিল। সা'দীর মতে, আল্লাহ যে তাদের সৃষ্টি করেছেন, এতে সে কথাও অস্বীকার করা হয়ে যায়। তাই তিনি একেবারে গোড়ায় ফিরে গিয়ে সম্ভাবনাগুলো সাজান। তিনি লেখেন, বিবেক আর শরীয়ত দুই দিক থেকেই এটা স্থির যে সম্ভাবনা মোটে তিনটি।"
          },
          {
            "en": "First, that they were created from nothing: no creator made them, and they came to be without any bringing into being. This, he says, is impossibility itself. Second, that they are their own creators. This too is impossible, for it cannot be conceived that they should bring themselves into existence. Once those two are void, the third is the one that remains: Allah created them. And he does not stop there. When that is established, it is known that Allah alone is the One worshipped, and that worship is fitting for none but Him.",
            "bn": "এক, তারা কোনো কিছু ছাড়াই সৃষ্টি হয়েছে। কোনো স্রষ্টা তাদের বানাননি, কেউ অস্তিত্ব না দিতেই তারা অস্তিত্ব পেয়ে গেছে। তাঁর কথায়, এ তো খাঁটি অসম্ভব। দুই, তারা নিজেরাই নিজেদের স্রষ্টা। এটাও অসম্ভব, কারণ নিজেকে নিজে অস্তিত্বে আনার কথা কল্পনাই করা যায় না। এ দুটি বাতিল হয়ে গেলে টিকে থাকে শুধু তৃতীয়টি: আল্লাহই তাদের সৃষ্টি করেছেন। এখানেও তিনি থামেন না। এ কথা যখন প্রমাণ হয়ে গেল, তখন জানা হয়ে গেল যে মাবুদ একমাত্র আল্লাহ, আর তিনি ছাড়া কারও ইবাদত সাজে না।"
          },
          {
            "en": "The Muyassar reaches the same place in fewer words: both possibilities fail, so it is settled that Allah is the One who created them, and He alone is to be worshipped. Notice what the verse leaves unsaid. It names two of as-Sa'di's three cases and stops. The third is not announced; the hearer is left to arrive at it himself.",
            "bn": "মুয়াসসার আরও কম কথায় একই জায়গায় পৌঁছায়: দুটি সম্ভাবনাই টেকে না, কাজেই নিশ্চিত হয়ে গেল যে আল্লাহই তাদের সৃষ্টি করেছেন, আর ইবাদতও কেবল তাঁরই প্রাপ্য। আয়াত কোন কথাটা না বলে ছেড়ে দিয়েছে, সেটাও খেয়াল করার মতো। সা'দীর তিনটি সম্ভাবনার দুটির নাম নিয়েই আয়াত থেমে যায়। তৃতীয়টি ঘোষণা করে না, শ্রোতাকে নিজে হেঁটে সেখানে পৌঁছাতে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Word Created Implies",
          "bn": "সৃষ্ট বললেই স্রষ্টা আসেন"
        },
        "p": [
          {
            "en": "Al-Baghawi lays the argument out by another road, and says that Abu Sulayman al-Khattabi stated this meaning. It begins from a word. That they should be created and exist without a creator is something that cannot be, because creation is bound to a creator by the very necessity of the name. To call a thing created is already to speak of someone who created it. So even if they deny the Creator, the reasoning goes, they cannot have come to exist without one.",
            "bn": "বাগাভী যুক্তিটা সাজান অন্য পথে, আর জানান যে এ অর্থ উল্লেখ করেছেন আবু সুলাইমান খাত্তাবী। শুরুটা একটা শব্দ থেকে। তারা সৃষ্টি হলো, অস্তিত্ব পেল, অথচ কোনো স্রষ্টা নেই, এমনটা হতেই পারে না। কারণ সৃষ্টি নামটাই স্রষ্টাকে ছাড়া দাঁড়ায় না। কোনো কিছুকে সৃষ্ট বলা মানেই তার একজন স্রষ্টার কথা বলে ফেলা। তাই যুক্তিটা বলে, স্রষ্টাকে তারা অস্বীকার করলেও স্রষ্টা ছাড়া তাদের অস্তিত্ব পাওয়া সম্ভব ছিল না।"
          },
          {
            "en": "The second possibility, that they made themselves, is called even more plainly void: how can what has no existence create? When both ways fail, the proof stands against them that they have a creator, so let them believe in Him. As-Sa'di counted the cases and struck them out one by one; this reasoning asks what the words themselves can bear. And where as-Sa'di's argument closes on worship, this one closes on belief: fal-yu'minu bihi.",
            "bn": "দ্বিতীয় সম্ভাবনা, অর্থাৎ নিজেকে নিজে বানানো, এ যুক্তিতে আরও বেশি বাতিল। যার অস্তিত্বই নেই, সে সৃষ্টি করবে কীভাবে? দুটি পথই যখন বন্ধ, তখন তাদের সামনে প্রমাণ দাঁড়িয়ে গেল যে তাদের একজন স্রষ্টা আছেন। কাজেই তারা যেন তাঁর উপর ঈমান আনে। সা'দী সম্ভাবনাগুলো গুনে একটি একটি করে বাদ দিয়েছিলেন, আর এ যুক্তি দেখে শব্দ নিজে কতটা ভার বইতে পারে। সা'দীর যুক্তি শেষ হয় ইবাদতে, এটি শেষ হয় ঈমানে: ফালইউমিনূ বিহি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question, Not a Weapon",
          "bn": "এ প্রশ্ন হাতিয়ার নয়"
        },
        "p": [
          {
            "en": "The effect of this passage on one listener is on record. Al-Bukhari (4854) relates from Jubayr ibn Mut'im (RA) that he heard the Prophet ﷺ recite it in the Maghrib prayer, and that it shook his heart. Ibn Kathir brings the report under this verse. Jubayr was still an idolater then, he says, and had come after Badr over the ransom of the captives; hearing it was among the things that later led him into Islam. The reflection on 52:36 quotes the narration whole. It is not an occasion of revelation, and no commentary read here gives one.",
            "bn": "এ আয়াতগুলো একজন শ্রোতার উপর কী প্রভাব ফেলেছিল, তার বর্ণনা আছে। বুখারী (৪৮৫৪) জুবাইর ইবন মুতইম (রাঃ) থেকে বর্ণনা করেন, তিনি নবী ﷺ-কে মাগরিবের নামাযে এগুলো পড়তে শুনেছিলেন, আর তাতে তাঁর অন্তর কেঁপে উঠেছিল। ইবন কাসীর এ আয়াতের আলোচনাতেই বর্ণনাটি আনেন। তিনি জানান, জুবাইর তখনো মুশরিক। বদরের পর এসেছিলেন বন্দীদের মুক্তিপণের ব্যাপারে। পরে তাঁর ইসলামে আসার পেছনে যা যা কাজ করেছিল, এই শোনা তার একটি। পুরো হাদীসটি ৫২:৩৬ আয়াতের আলোচনায় আছে। এটি নাযিলের প্রেক্ষাপট নয়, আর এখানে পড়া কোনো তাফসীরে তেমন কিছুর উল্লেখও নেই।"
          },
          {
            "en": "At-Tabari and the Muyassar identify those questioned as the idolaters. The verse describes what it describes: people of that time who rejected the Messenger ﷺ and worshipped others beside Allah. It licenses nothing against any living person or community. Nor is it a stick for use on someone troubled by doubt. A person who wonders where he came from is asking something the Qur'an asks too, and deserves patience and an honest conversation, not a label.",
            "bn": "প্রশ্নটা কাদের করা হচ্ছে? তাবারী আর মুয়াসসার বলেন, মুশরিকদের। আয়াত যাদের কথা বলছে, তাদের কথাই বলছে: সেই সময়ের কিছু মানুষ, যারা রাসূল ﷺ-কে প্রত্যাখ্যান করেছিল আর আল্লাহর পাশাপাশি অন্যের ইবাদত করত। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না। সংশয়ে কষ্ট পাচ্ছে এমন কাউকে আঘাত করার লাঠিও এটি নয়। আমি এলাম কোথা থেকে, এ কথা যে ভাবে, সে এমন প্রশ্নই করছে যা কুরআনও করে। তার পাওনা ধৈর্য আর খোলামেলা আলাপ, কোনো তকমা নয়।"
          },
          {
            "en": "For the reader, the questions work best in the first person. Did I come from nothing? Did I make myself? The answers come quickly, and the readings gathered here ask what follows from them. If I was made, as-Sa'di's argument asks whom I worship. If I was not made in vain, Ibn Kaysan's reading asks whether I live as someone under command. If I am not a lifeless thing, at-Tabari's asks whether an admonition still reaches me. Take one of the three today, and answer it with something you do.",
            "bn": "পাঠকের জন্য প্রশ্নগুলো সবচেয়ে কাজে লাগে যখন তা নিজেকে করা হয়। আমি কি এমনি এমনি এসেছি? আমি কি নিজেকে নিজে বানিয়েছি? উত্তর আসতে দেরি হয় না। এরপর কী, এখানকার ব্যাখ্যাগুলো সেটাই জিজ্ঞেস করে। আমাকে যদি সৃষ্টি করা হয়ে থাকে, তবে আমি কার ইবাদত করি? এ প্রশ্ন সা'দীর যুক্তির। আমি যদি অনর্থক সৃষ্টি না হই, তবে কি আদেশ মেনে চলা মানুষের মতো বাঁচি? এ প্রশ্ন ইবন কায়সানের ব্যাখ্যার। আমি যদি জড়বস্তু না হই, তবে উপদেশ কি এখনো আমার মনে পৌঁছায়? এ প্রশ্ন তাবারীর ব্যাখ্যার। তিনটির যেকোনো একটি আজ বেছে নিন, আর উত্তরটা দিন কোনো কাজ দিয়ে।"
          }
        ]
      }
    ]
  },
  "52:36": {
    "sections": [
      {
        "h": {
          "en": "From Themselves to the Sky",
          "bn": "নিজেদের থেকে আকাশ পর্যন্ত"
        },
        "p": [
          {
            "en": "This verse sits in the middle of a long run of questions, each opening with am, or. The run begins at 52:30 with what the deniers said about the Prophet ﷺ and carries on to 52:43; counting every am, this is the seventh of fifteen. The verse just before it asked about their own beginning: were they created from nothing, or were they the creators? Now the question widens from the human self to the whole frame around it: am khalaqu as-samawati wal-ard, or did they create the heavens and the earth?",
            "bn": "আয়াতটি দাঁড়িয়ে আছে প্রশ্নের এক লম্বা সারির মাঝখানে। প্রতিটি প্রশ্ন শুরু হয় 'আম' দিয়ে, অর্থাৎ 'নাকি'। সারিটা শুরু হয় ৫২:৩০ আয়াতে, নবী ﷺ-কে নিয়ে অস্বীকারকারীদের কথা দিয়ে, আর চলে ৫২:৪৩ পর্যন্ত। প্রতিটি 'আম' গুনলে এটি পনেরোটির মধ্যে সপ্তম। ঠিক আগের আয়াতে প্রশ্ন ছিল তাদের নিজেদের শুরু নিয়ে: তারা কি কিছু ছাড়াই সৃষ্টি হয়েছে, নাকি তারাই স্রষ্টা? এবার প্রশ্নটা মানুষের নিজের সত্তা ছাড়িয়ে তার চারপাশের পুরো কাঠামোয় ছড়িয়ে পড়ে: আম খালাকুস সামাওয়াতি ওয়াল আরদ, নাকি আসমান ও যমীন তারাই সৃষ্টি করেছে?"
          },
          {
            "en": "The two verses use the same root, kh-l-q, in two voices. In 52:35 the verb is passive, khuliqu, were they created; here it is active, khalaqu, did they create. The first asks whether they were made without a maker; the second asks whether they are the maker of everything they see. Between the two, every possible answer that leaves Allah out has been put on the table and found empty. The next verse, 52:37, moves on to the treasuries of their Lord and whether they control them.",
            "bn": "দুই আয়াতে একই ধাতু, খ-ল-ক, তবে দুই রূপে। ৫২:৩৫ আয়াতে ক্রিয়াটি কর্মবাচ্য, খুলিকূ, তাদের কি সৃষ্টি করা হয়েছে। এখানে কর্তৃবাচ্য, খালাকূ, তারা কি সৃষ্টি করেছে। প্রথম প্রশ্ন জানতে চায়, কোনো স্রষ্টা ছাড়াই কি তারা তৈরি হয়ে গেছে। দ্বিতীয়টি জানতে চায়, চোখের সামনে যা কিছু আছে তার স্রষ্টা কি তারাই। দুই আয়াত মিলে আল্লাহকে বাদ দিয়ে দেওয়া যায় এমন সব উত্তর সামনে রাখা হলো, আর প্রতিটিই ফাঁপা প্রমাণিত হলো। পরের আয়াত ৫২:৩৭ চলে যায় রবের ভাণ্ডার আর তার নিয়ন্ত্রণের প্রশ্নে।"
          }
        ]
      },
      {
        "h": {
          "en": "Seven Words and a Turn",
          "bn": "সাত শব্দ, একটি মোড়"
        },
        "p": [
          {
            "en": "The Arabic is seven words, and it falls into two halves. The first half is the question: am, khalaqu, as-samawati, wal-arda. The second begins with bal, a particle that turns away from what came before and puts something truer in its place. What follows is la yuqinun, they do not have certainty. The verb comes from the root y-q-n, the root of yaqin, settled knowledge that leaves no room for doubt. The question is not answered in words; the answer is assumed, and the verse moves straight to the cause.",
            "bn": "আরবিতে সাতটি শব্দ, দুই ভাগে ভাগ হয়ে যায়। প্রথম ভাগে প্রশ্ন: আম, খালাকূ, আস-সামাওয়াতি, ওয়াল-আরদা। দ্বিতীয় ভাগ শুরু 'বাল' দিয়ে। এই অব্যয় আগের কথা থেকে মুখ ফিরিয়ে তার জায়গায় আরও সত্য একটা কথা বসায়। তারপর আসে লা ইউকিনূন, তাদের ইয়াকীন নেই। ক্রিয়াটি এসেছে ই-ক-ন ধাতু থেকে, যেখান থেকে ইয়াকীন শব্দ, অর্থাৎ এমন পাকা জ্ঞান যাতে সন্দেহের জায়গা থাকে না। প্রশ্নের জবাব মুখে দেওয়া হয় না। জবাবটা ধরে নেওয়া হয়েছে, আর আয়াত সোজা চলে যায় আসল কারণে।"
          },
          {
            "en": "The same shape appears a little earlier. In 52:33 the deniers say the Prophet ﷺ made the Qur'an up, and the verse replies bal la yu'minun, rather, they do not believe. Here the reply is bal la yuqinun, rather, they have no certainty. Both answers stop asking about the claim and point at the people making it. The Qur'an records a related pattern about the idolaters elsewhere: in 31:25, asked who created the heavens and the earth, they say Allah, and the verse ends bal aktharuhum la ya'lamun, rather, most of them do not know.",
            "bn": "একটু আগেও একই গড়ন দেখা যায়। ৫২:৩৩ আয়াতে অস্বীকারকারীরা বলে, নবী ﷺ কুরআন নিজে বানিয়ে বলেছেন। জবাব আসে: বাল লা ইউ'মিনূন, আসলে তারা ঈমানই আনেনি। এখানে জবাব: বাল লা ইউকিনূন, আসলে তাদের ইয়াকীন নেই। দুই জবাবই দাবিটা নিয়ে আর প্রশ্ন না তুলে দাবিদারদের দিকে আঙুল তোলে। মুশরিকদের সম্পর্কে কুরআনের অন্য জায়গাতেও কাছাকাছি একটা ধাঁচ আছে। ৩১:২৫ আয়াতে আসমান-যমীন কে বানিয়েছেন জিজ্ঞেস করলে তারা বলে, আল্লাহ। আর আয়াত শেষ হয় এভাবে: বাল আকসারুহুম লা ইয়া'লামূন, বরং তাদের অধিকাংশই জানে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question Carrying Its Answer",
          "bn": "প্রশ্নের ভেতরেই উত্তর"
        },
        "p": [
          {
            "en": "As-Sa'di names the device: this is a question that establishes a negation. Its meaning is that they did not create the heavens and the earth, and he adds that this is a matter very plain indeed. Al-Qurtubi states the negation outright: it is not so, for they have not created anything at all. Al-Baghawi supplies the consequence the question tests and then dismisses it in three words: had they done so, they would be the creators, and it is not so. All three treat the question as already answered by everyone hearing it.",
            "bn": "সা'দী কৌশলটির নাম বলে দেন: এটি এমন প্রশ্ন যা না-বাচক কথাটিকে পাকা করে। অর্থ হলো, আসমান ও যমীন তারা সৃষ্টি করেনি। তিনি যোগ করেন, বিষয়টি একেবারেই স্পষ্ট। কুরতুবী না-টা সরাসরি বলে দেন: ব্যাপারটা এমন নয়, কারণ তারা কিছুই সৃষ্টি করেনি। বাগাভী প্রশ্নটা যে পরিণাম যাচাই করছে তা সামনে আনেন: তাহলে তো তারাই হতো স্রষ্টা। তারপর ছোট্ট এক কথায় তা নাকচ করেন: ব্যাপারটা এমন নয়। তিনজনের কাছেই প্রশ্নটির জবাব শ্রোতাদের প্রত্যেকের কাছে আগে থেকেই জানা।"
          },
          {
            "en": "What would follow if the answer were yes? Two commentators spell it out, and they spell it differently. At-Tabari says that had they created the heavens and the earth, they would by that have been lords, arbab, and so would have had reason not to take orders from their Lord. As-Sa'di says they would then be partners of Allah, shuraka'. The first frames the point as authority to command; the second frames it as a share in divinity. Both readings make the same move: creation is what grounds the right to be obeyed and worshipped.",
            "bn": "উত্তর যদি 'হ্যাঁ' হতো, তাহলে কী দাঁড়াত? দুজন মুফাসসির তা খুলে বলেন, তবে দুইভাবে। তাবারী বলেন, আসমান-যমীন যদি তারাই সৃষ্টি করত, তাহলে এর জোরে তারা নিজেরাই 'আরবাব', অর্থাৎ প্রভু হয়ে যেত। তখন রবের হুকুম না মানার একটা কারণ তাদের হাতে থাকত। সা'দী বলেন, তখন তারা আল্লাহর 'শুরাকা', অর্থাৎ শরিক হয়ে যেত। প্রথমজন বিষয়টি দেখেন হুকুম দেওয়ার অধিকার হিসেবে, দ্বিতীয়জন ইলাহিয়্যাতে ভাগ হিসেবে। তবে দুই পাঠের যুক্তি একই: সৃষ্টি করার মধ্যেই আনুগত্য আর ইবাদত পাওয়ার হক নিহিত।"
          },
          {
            "en": "At-Tabari's reading of the previous verse uses the same reasoning. On 52:35 he says that if they were the creators of this creation, that would explain why they do not obey Allah's command or stop at His prohibition, because command and prohibition belong to the creator. Here the same argument is lifted from their own bodies to the sky over them. Since neither is their work, the command is not theirs either, and their refusal to obey has lost its last possible excuse.",
            "bn": "আগের আয়াতে তাবারীর ব্যাখ্যাও একই যুক্তিতে চলে। ৫২:৩৫ আয়াতে তিনি বলেন, তারাই যদি এই সৃষ্টির স্রষ্টা হতো, তাহলে বোঝা যেত কেন তারা আল্লাহর হুকুম মানে না, তাঁর নিষেধে থামে না। কারণ হুকুম আর নিষেধ স্রষ্টারই অধিকার। এখানে একই যুক্তি তাদের নিজেদের দেহ থেকে উঠে যায় মাথার উপরের আকাশে। দুটোর কোনোটিই যখন তাদের বানানো নয়, হুকুমের অধিকারও তাদের নয়। ফলে আনুগত্য না করার শেষ সম্ভাব্য অজুহাতটুকুও আর টেকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "They Knew Who Made It",
          "bn": "কে বানিয়েছেন, তারা জানত"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the question as a rebuke aimed at their shirk, their association of partners with Allah. Then he adds the striking clause: and they know that He is the Creator, alone, with no partner. On his reading the people questioned did not hold a rival theory of where the sky came from. In his words, it is their lack of certainty that carries them to that, meaning to the shirk. The abridged English Ibn Kathir says the same: they fell into idolatry because they had no firm belief.",
            "bn": "ইবন কাসীর প্রশ্নটিকে পড়েন তাদের শিরকের বিরুদ্ধে ভর্ৎসনা হিসেবে, অর্থাৎ আল্লাহর সঙ্গে শরিক করার বিরুদ্ধে। তারপর তিনি একটা চমকে দেওয়ার মতো কথা জোড়েন: অথচ তারা জানে, তিনিই একমাত্র স্রষ্টা, তাঁর কোনো শরিক নেই। তাঁর পাঠে প্রশ্নের মুখোমুখি লোকেরা আকাশ কোথা থেকে এল তা নিয়ে আলাদা কোনো তত্ত্ব ধরে রাখেনি। তাঁর ভাষায়, ইয়াকীনের অভাবই তাদের ওই শিরকের দিকে ঠেলে নিয়ে যায়। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণও একই কথা বলে: দৃঢ় বিশ্বাস ছিল না বলেই তারা মূর্তিপূজায় পড়েছিল।"
          },
          {
            "en": "The Qur'an itself confirms the first half of that picture in several places. In 43:9, if asked who created the heavens and the earth, they will surely say the Almighty, the All-Knowing created them. In 29:61 the same question adds the sun and moon made subservient, and the answer is again Allah, followed by fa-anna yu'fakun, so how are they turned away? An answer given when asked is not the same thing as certainty.",
            "bn": "এই ছবির প্রথম অর্ধেক কুরআন নিজেই কয়েক জায়গায় নিশ্চিত করে। ৪৩:৯ আয়াতে, আসমান-যমীন কে বানিয়েছেন জিজ্ঞেস করলে তারা অবশ্যই বলবে, সেগুলো বানিয়েছেন মহাপরাক্রমশালী, সর্বজ্ঞ। ২৯:৬১ আয়াতে একই প্রশ্নের সঙ্গে যোগ হয় সূর্য ও চাঁদকে বশীভূত করার কথা। উত্তর আবারও আল্লাহ, তারপর আসে: ফা আন্না ইউ'ফাকূন, তাহলে তারা কোথায় ফিরে যাচ্ছে? জিজ্ঞেস করলে একটা উত্তর দিয়ে দেওয়া আর ইয়াকীন রাখা এক জিনিস নয়।"
          },
          {
            "en": "As-Sa'di frames the gap from the other side. Those who deny, he says, have no complete knowledge and no certainty that would oblige them to benefit from the proofs, both those of revelation and those of reason. Ibn Kathir stresses what they knew; as-Sa'di stresses what their knowing lacked. One fact can sit in the mind as information without becoming the kind of knowledge that moves a person to act. The verse names the second kind, and says they did not have it.",
            "bn": "সা'দী ফাঁকটা দেখেন অন্য দিক থেকে। তিনি বলেন, অস্বীকারকারীদের কাছে পূর্ণ জ্ঞান নেই, এমন ইয়াকীনও নেই যা তাদের দলিল থেকে উপকৃত হতে বাধ্য করত, শরীয়তের দলিল হোক বা যুক্তির দলিল। ইবন কাসীর জোর দেন তারা কী জানত তার উপর। সা'দী জোর দেন তাদের সেই জানায় কী ঘাটতি ছিল তার উপর। একটা তথ্য মাথায় নিছক খবর হয়ে পড়ে থাকতে পারে, এমন জ্ঞান না হয়েও যা মানুষকে কাজে নামায়। আয়াত এই দ্বিতীয় ধরনের জ্ঞানের কথা বলে, আর জানায়, সেটা তাদের ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Uncertain About What?",
          "bn": "কোন বিষয়ে ইয়াকীন নেই?"
        },
        "p": [
          {
            "en": "The verse says they have no certainty and does not name its object. The commentators supply one, and they do not all supply the same one. At-Tabari reads the whole verse as an account of disobedience. They did not refrain from following their Lord's command and holding to His obedience in what He ordered and forbade because they had created the heavens and the earth and so were lords. They refrained, he says, because they have no certainty of Allah's threat, wa'id, and of the punishment He has prepared in the Hereafter for those who disbelieve in Him.",
            "bn": "আয়াত বলে তাদের ইয়াকীন নেই, কিন্তু কোন বিষয়ে, তা বলে না। মুফাসসিররা বিষয়টা জুড়ে দেন, আর সবাই একই বিষয় জোড়েন না। তাবারী পুরো আয়াতটিকে পড়েন অবাধ্যতার বিবরণ হিসেবে। রবের আদেশ-নিষেধ মেনে চলা আর তাঁর আনুগত্যে লেগে থাকা তারা এ কারণে ছাড়েনি যে আসমান-যমীন তারা বানিয়েছে আর তাই নিজেরাই প্রভু। তিনি বলেন, তারা তা ছেড়েছে কারণ আল্লাহর 'ওয়াঈদ', অর্থাৎ শাস্তির হুঁশিয়ারির উপর তাদের ইয়াকীন নেই। আখিরাতে তাঁকে অস্বীকারকারীদের জন্য তিনি যে আযাব প্রস্তুত রেখেছেন, তার উপরও নেই।"
          },
          {
            "en": "The Muyassar is close to at-Tabari: rather, they have no certainty of Allah's punishment, and so they are mushrikun, people who associate partners with Him. It also fills in the first half with a phrase of its own: did they create the heavens and the earth in this wondrous making? Al-Qurtubi gives a wider object: they have no certainty of the truth, al-haqq. Ibn Kathir ties it to their shirk rather than to the Hereafter.",
            "bn": "মুয়াসসার তাবারীর কাছাকাছি: আসলে আল্লাহর আযাবের উপর তাদের ইয়াকীন নেই, তাই তারা মুশরিক, আল্লাহর সঙ্গে শরিককারী। প্রথম অংশেও মুয়াসসার নিজের একটা শব্দবন্ধ জোড়ে: এমন চমৎকার নির্মাণে আসমান-যমীন কি তারাই বানিয়েছে? কুরতুবী বিষয়টা আরও প্রশস্ত করে দেন: সত্যের উপর, 'আল-হাক্ক'-এর উপর তাদের ইয়াকীন নেই। ইবন কাসীর একে জুড়ে দেন তাদের শিরকের সঙ্গে, আখিরাতের সঙ্গে নয়।"
          },
          {
            "en": "These readings sit side by side, and the article does not choose among them. They are different answers to a question the verse left open: certainty of what? At-Tabari and the Muyassar point to the coming punishment, al-Qurtubi to the truth as a whole, Ibn Kathir to the shirk that the lack led them into, as-Sa'di to the proofs. In every reading the missing piece is not information about who made the sky but a settled conviction that should have followed from it.",
            "bn": "পাঠগুলো পাশাপাশি থাকুক, এই লেখা এদের মধ্যে কোনোটি বেছে নেয় না। আয়াত একটা প্রশ্ন খোলা রেখেছে, কোন বিষয়ে ইয়াকীন? এগুলো তার ভিন্ন ভিন্ন জবাব। তাবারী ও মুয়াসসার দেখান আসন্ন আযাবের দিকে, কুরতুবী গোটা সত্যের দিকে, ইবন কাসীর সেই শিরকের দিকে যেখানে এই ঘাটতি তাদের নিয়ে গেছে, আর সা'দী দলিলের দিকে। প্রতিটি পাঠে যা নেই তা আকাশ কে বানিয়েছেন সেই খবর নয়। নেই সেই পাকা প্রত্যয়, যা ওই খবর থেকেই আসার কথা ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Heart Close to Flying",
          "bn": "উড়ে যেতে চাওয়া এক হৃদয়"
        },
        "p": [
          {
            "en": "One sound narration quotes this verse by name. Al-Bukhari records it in his Sahih, number 4854: \"Narrated Jubair bin Mut`im: I heard the Prophet (ﷺ) reciting Surat at-Tur in the Maghrib prayer, and when he reached the Verse: 'Were they created by nothing, Or were they themselves the creators, Or did they create the Heavens and the Earth? Nay, but they have no firm belief Or do they own the treasures of Your Lord? Or have they been given the authority to do as they like...' (52.35-37) my heart was about to fly (when I realized this firm argument).\"",
            "bn": "একটি সহীহ বর্ণনায় এই আয়াত সরাসরি উদ্ধৃত হয়েছে। বুখারী তাঁর সহীহ গ্রন্থে ৪৮৫৪ নম্বরে জুবায়র ইবন মুত'ইম (রাঃ)-এর সূত্রে এটি এনেছেন: \"আমি নবী ﷺ-কে মাগরিবের নামাযে সূরা তূর পড়তে শুনলাম। যখন তিনি এই আয়াতে পৌঁছলেন: তারা কি কিছু ছাড়াই সৃষ্টি হয়েছে, নাকি তারাই স্রষ্টা? নাকি আসমান ও যমীন তারাই সৃষ্টি করেছে? আসলে তাদের ইয়াকীন নেই। নাকি তোমার রবের ভাণ্ডার তাদের কাছে, নাকি তারাই নিয়ন্ত্রক? তখন আমার হৃদয় যেন উড়ে যাওয়ার উপক্রম হলো।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "Al-Bukhari's chain carries an honest note that belongs with it. The narrator Sufyan says that he himself heard az-Zuhri relate only that the Prophet ﷺ recited at-Tur in Maghrib; the part about the verses and the heart, he says, he did not hear az-Zuhri add, and others told it to him. The abridged English Ibn Kathir says the report is collected in both Sahihs through various chains. It also says that Jubayr came to the Prophet ﷺ after Badr to ransom captives while still an idolater, and that hearing this recitation was one of the reasons he later accepted Islam.",
            "bn": "বুখারীর সনদের সঙ্গে একটা সৎ মন্তব্য আছে, যা এর সঙ্গেই থাকা উচিত। বর্ণনাকারী সুফয়ান বলেন, তিনি নিজে যুহরীকে শুধু এটুকু বলতে শুনেছেন যে নবী ﷺ মাগরিবে সূরা তূর পড়েছিলেন। আয়াতগুলো আর হৃদয়ের কথাটুকু যুহরীকে যোগ করতে তিনি শোনেননি, অন্যরা তাঁকে তা বলেছে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ জানায়, বর্ণনাটি দুই সহীহ গ্রন্থেই বিভিন্ন সনদে এসেছে। সেখানে আরও আছে, জুবায়র বদরের পর বন্দিদের মুক্তিপণ দিতে নবী ﷺ-এর কাছে এসেছিলেন, তখনো তিনি মূর্তিপূজারী। আর এই তিলাওয়াত শোনা ছিল পরে তাঁর ইসলাম গ্রহণের কারণগুলোর একটি।"
          },
          {
            "en": "This is not an occasion of revelation. The verse was already revealed and was being recited in prayer; none of the commentaries fetched for it gives an asbab report. What the narration preserves is the effect of the verse on a man who stood, at that moment, among those it questioned. He was not told anything new about who made the sky. He heard the question put plainly, in sequence, and something in him moved. The narration can be read as a record of the very certainty the verse says was missing, beginning to arrive.",
            "bn": "এটি আয়াত নাযিলের প্রেক্ষাপট নয়। আয়াত আগেই নাযিল হয়েছিল, নামাযে তিলাওয়াত হচ্ছিল। এই আয়াতের জন্য সংগ্রহ করা কোনো তাফসীরেই শানে নুযূলের বর্ণনা নেই। বর্ণনাটি যা ধরে রেখেছে তা হলো এমন এক মানুষের উপর আয়াতের প্রভাব, যিনি সেই মুহূর্তে প্রশ্নের মুখোমুখি লোকদেরই একজন। আকাশ কে বানিয়েছেন, এ নিয়ে নতুন কিছু তাঁকে বলা হয়নি। তিনি প্রশ্নগুলো পরপর, সোজাসুজি শুনলেন, আর তাঁর ভেতরে কিছু একটা নড়ে উঠল। আয়াত যে ইয়াকীনের অভাবের কথা বলে, বর্ণনাটিকে পড়া যায় ঠিক সেই ইয়াকীনের আসতে শুরু করার দলিল হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Those First Questioned",
          "bn": "প্রথম যাদের প্রশ্ন করা হলো"
        },
        "p": [
          {
            "en": "The verse speaks of them in the third person and does not name them. The commentaries fetched for it identify them by what they did: Ibn Kathir by their shirk, the Muyassar by calling them mushrikun, as-Sa'di as those who deny. At 52:39, in the same run of questions, at-Tabari names the people addressed as the polytheists of Quraysh. The narration above adds a face to them: a man who, by the abridged Ibn Kathir's account, was still an idolater when he heard the Prophet ﷺ recite these words in the Maghrib prayer.",
            "bn": "আয়াত তাদের কথা বলে নাম পুরুষে, নাম ধরে নয়। এই আয়াতের জন্য সংগ্রহ করা তাফসীরগুলো তাদের চেনায় কাজ দিয়ে: ইবন কাসীর তাদের শিরক দিয়ে, মুয়াসসার তাদের মুশরিক বলে, সা'দী অস্বীকারকারী বলে। একই প্রশ্নমালার ৫২:৩৯ আয়াতে তাবারী সম্বোধিত লোকদের নাম বলে দেন: কুরাইশের মুশরিকরা। ওপরের বর্ণনাটি তাদের একটা চেহারাও দেয়। ইবন কাসীরের সংক্ষিপ্ত সংস্করণের বিবরণে, এই মানুষটি তখনো মূর্তিপূজারী, যখন তিনি মাগরিবের নামাযে নবী ﷺ-এর মুখে এই কথাগুলো শুনলেন।"
          },
          {
            "en": "That face matters for how the verse is used. The verse describes what it describes: a particular people at a particular time, who admitted Allah as Creator and still associated partners with Him. It licenses nothing against any living person or community, and gives no reader the right to stand over a neighbour and declare him one of those who have no certainty. Jubayr himself was among those questioned and came to Islam. The question was put to bring hearers to certainty, not to fix them forever outside it.",
            "bn": "আয়াতটি কীভাবে ব্যবহার করা হবে, তার জন্য এই চেহারাটা গুরুত্বপূর্ণ। আয়াত শুধু তা-ই বর্ণনা করে যা সে বর্ণনা করে: নির্দিষ্ট এক সময়ের নির্দিষ্ট একদল মানুষ, যারা আল্লাহকে স্রষ্টা মেনেও তাঁর সঙ্গে শরিক করত। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। কোনো পাঠককে এ অধিকারও দেয় না যে সে প্রতিবেশীর মাথার উপর দাঁড়িয়ে ঘোষণা করবে, এ লোক ইয়াকীনহীনদের একজন। জুবায়র নিজেও প্রশ্নের মুখোমুখিদের মধ্যে ছিলেন, আর পরে ইসলামে এসেছেন। প্রশ্নটা রাখা হয়েছিল শ্রোতাকে ইয়াকীনের দিকে আনতে, চিরকালের জন্য বাইরে আটকে রাখতে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "When Knowing Is Not Enough",
          "bn": "শুধু জানা যখন যথেষ্ট নয়"
        },
        "p": [
          {
            "en": "The verse turns a mirror on any reader. At-Tabari connects the missing certainty directly to obedience: they did not hold to their Lord's command because they were not certain of His threat. A believer can know, correctly, that Allah made the heavens and the earth, while the knowledge does little to the shape of the day. The verse does not ask whether one has the right answer. It asks whether that answer has become yaqin, the kind of knowledge that carries a person toward what Allah commands.",
            "bn": "আয়াত প্রত্যেক পাঠকের সামনেই একটা আয়না ধরে। তাবারী ইয়াকীনের অভাবকে সরাসরি আনুগত্যের সঙ্গে জোড়েন: রবের হুকুমে তারা লেগে থাকেনি, কারণ তাঁর ওয়াঈদের উপর তাদের ইয়াকীন ছিল না। একজন মুমিন সঠিকভাবেই জানতে পারেন যে আসমান-যমীন আল্লাহ বানিয়েছেন। অথচ সেই জানা তাঁর দিনের চেহারায় তেমন কোনো ছাপ না-ও ফেলতে পারে। আয়াত জানতে চায় না সঠিক উত্তরটা আপনার কাছে আছে কি না। জানতে চায়, সেই উত্তর ইয়াকীন হয়েছে কি না, এমন জ্ঞান যা মানুষকে আল্লাহর হুকুমের দিকে টেনে নেয়।"
          },
          {
            "en": "The verse also shows where such certainty is sought. It does not argue from a hidden text or a private experience; it points at the heavens and the earth, open to every eye, and asks who made them. The Muyassar's small addition, this wondrous making, keeps that sight in view. A reader who lets the question land, slowly, each time the verse is recited, gives it the chance to do what it did in that Maghrib prayer.",
            "bn": "কোথায় এমন ইয়াকীন খুঁজতে হয়, আয়াত তাও দেখিয়ে দেয়। গোপন কোনো লেখা বা ব্যক্তিগত কোনো অভিজ্ঞতা থেকে সে যুক্তি দেয় না। সে আঙুল তোলে আসমান আর যমীনের দিকে, যা সবার চোখের সামনে খোলা, আর জিজ্ঞেস করে, এগুলো কে বানিয়েছেন? মুয়াসসারের ছোট্ট সংযোজন, 'এমন চমৎকার নির্মাণ', সেই দৃশ্যটা চোখের সামনে ধরে রাখে। যে পাঠক প্রতিবার তিলাওয়াতে প্রশ্নটাকে ধীরে ধীরে মনে বসতে দেন, তিনি আয়াতকে সেই সুযোগটা দেন, যা সে মাগরিবের সেই নামাযে পেয়েছিল।"
          }
        ]
      }
    ]
  },
  "52:38": {
    "sections": [
      {
        "h": {
          "en": "A Question About Hearing",
          "bn": "শোনা নিয়ে এক প্রশ্ন"
        },
        "p": [
          {
            "en": "Surah at-Tur puts fifteen questions to those who rejected the Messenger ﷺ, each opening with am, or. This is the tenth. The questions just before it were about making and owning: did they create the heavens and the earth (52:36), do they hold the treasuries of your Lord, or control them (52:37)? Now the subject moves from power to knowledge. Am lahum sullamun yastami'una fihi: or have they a stairway on which they listen? If nothing in the heavens is theirs, have they at least been up there to hear?",
            "bn": "যারা রাসূল ﷺ-কে মানতে চায়নি, সূরা আত-তূর তাদের সামনে পনেরোটি প্রশ্ন রাখে। প্রতিটির শুরুতে আম, মানে নাকি। এটি দশম। ঠিক আগের প্রশ্নগুলো ছিল সৃষ্টি আর মালিকানা নিয়ে: আসমান-জমিন কি তারা বানিয়েছে (৫২:৩৬), তোমার রবের ভান্ডার কি তাদের কাছে, নাকি তারাই এর নিয়ন্ত্রক (৫২:৩৭)? এবার প্রসঙ্গ ক্ষমতা থেকে জ্ঞানে সরে আসে। আম লাহুম সুল্লামুন ইয়াসতামিঊনা ফীহি: নাকি তাদের কোনো সিঁড়ি আছে, যাতে চড়ে তারা শোনে? আসমানের কিছুই যদি তাদের না হয়, অন্তত সেখানে উঠে কিছু শুনে এসেছে কি?"
          },
          {
            "en": "The verse has nine Arabic words in two parts. The first part asks; the second makes a demand: fal-ya'ti mustami'uhum bi-sultanin mubin, then let their listener bring a clear authority. Only twice does the run of questions dare the rejecters to bring something. In 52:34 it is a text: fal-ya'tu bi-hadithin mithlihi, let them bring a discourse like it. Here it is proof that anyone among them has heard from heaven at all.",
            "bn": "আয়াতটিতে আরবি শব্দ নয়টি, ভাগ দুটি। প্রথম ভাগে প্রশ্ন, পরের ভাগে দাবি: ফালইয়াতি মুসতামিউহুম বিসুলতানিম মুবীন, তাহলে তাদের শ্রোতা স্পষ্ট প্রমাণ নিয়ে আসুক। এই সারিতে কিছু একটা এনে দেখানোর চ্যালেঞ্জ আছে মাত্র দুই জায়গায়। ৫২:৩৪ আয়াতে চাওয়া হয়েছে কালাম: ফালইয়াতূ বিহাদীসিম মিসলিহি, এর মতো একটা কথা তারা আনুক। আর এখানে চাওয়া হয়েছে প্রমাণ, তাদের কেউ আদৌ আসমান থেকে কিছু শুনেছে কি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Rungs, Stirrups and Pretexts",
          "bn": "ধাপ, রেকাব আর অজুহাত"
        },
        "p": [
          {
            "en": "At-Tabari explains the word with two others. In the speech of the Arabs, he says, as-sullam is as-sabab wa-l-mirqat, the means and the thing one climbs by. He quotes a line of Ibn Muqbil, given here in our paraphrase: the far corners of the land do not keep a man safe, nor are ladders built for him in the heavens. Then he gives an everyday idiom: ja'altu fulanan sullaman li-hajati, I made so-and-so a ladder to my need, said when you have made him a means to it.",
            "bn": "শব্দটা তাবারী বোঝান আরও দুটি শব্দ দিয়ে। তিনি বলেন, আরবদের ভাষায় সুল্লাম মানে সাবাব ও মিরকাত, অর্থাৎ মাধ্যম আর উপরে ওঠার জিনিস। ইবন মুকবিলের একটি পঙ্‌ক্তি তিনি আনেন, ভাবানুবাদ আমাদের: দেশের দূর প্রান্তগুলো মানুষকে বাঁচাতে পারে না, তার জন্য আসমানে সিঁড়িও গড়া হয় না। তারপর দেন মুখের চলতি কথা: জাআলতু ফুলানান সুল্লামান লিহাজাতী, অমুককে আমি আমার প্রয়োজনের সিঁড়ি বানিয়েছি। কাউকে কাজ হাসিলের মাধ্যম বানালে আরবরা এভাবে বলে।"
          },
          {
            "en": "Al-Qurtubi adds more. The word is the singular of salalim, the ladders people climb, and a camel's stirrup has at times been called by it. Among his lines of verse, one poet, left unnamed, complains, in our paraphrase, to someone who has charged him with a fault he never committed, in order to take an excuse as a ladder to parting. As we read that line, the ladder is a pretext, a way of arriving where one had already decided to go.",
            "bn": "কুরতুবী আরও কিছু যোগ করেন। তিনি বলেন, শব্দটি সালালীমের একবচন, মানে যেসব সিঁড়ি বেয়ে ওঠা হয়। উটের রেকাবকেও কখনো কখনো এ নামে ডাকা হয়েছে। তাঁর আনা কবিতার মধ্যে একজন কবির নাম তিনি বলেন না। সেই কবি একজনকে অনুযোগ করছেন, ভাবানুবাদ আমাদের: যে দোষ আমি করিনি তা আমার ঘাড়ে চাপিয়েছ, যাতে একটা অজুহাতকে বিচ্ছেদের সিঁড়ি বানাতে পার। আমরা যেভাবে পড়ি, সেখানে সিঁড়ি মানে ছুতো। মন আগেই যেখানে যাওয়ার কথা ঠিক করে রেখেছে, সেখানে পৌঁছানোর একটা পথ।"
          },
          {
            "en": "The Qur'an uses the word in one other place, 6:35, and there it is the Prophet ﷺ who is addressed, when the turning away of his people weighed on him: if you are able to seek a tunnel into the earth or a ladder into the sky, and bring them a sign. In his comment on 6:35, at-Tabari explains the ladder as a way up, like a flight of steps. Set the two verses side by side, which is our own doing, and nobody in either of them climbs.",
            "bn": "কুরআনে শব্দটি আর এক জায়গায় আছে, ৬:৩৫ আয়াতে। সেখানে সম্বোধন নবী ﷺ-কে, যখন তাঁর কওমের মুখ ফিরিয়ে নেওয়া তাঁর কাছে ভারী হয়ে উঠেছিল: যদি পার জমিনে কোনো সুড়ঙ্গ বা আসমানে কোনো সিঁড়ি খুঁজে নিতে, আর তাদের জন্য একটা নিদর্শন আনতে। ৬:৩৫ আয়াতের ব্যাখ্যায় তাবারী সিঁড়ির অর্থ করেন উপরে ওঠার পথ, ধাপের মতো। আয়াত দুটি আমরা নিজেরা পাশাপাশি রাখলে দেখি, কোনোটিতেই কেউ সিঁড়ি বেয়ে ওঠে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Listening On It, or By It",
          "bn": "সিঁড়িতে চড়ে, নাকি সিঁড়ি দিয়ে"
        },
        "p": [
          {
            "en": "The Arabic says yastami'una fihi, word for word they listen in it, and two of the commentators stop at the small word, since a person stands on a ladder and not inside it. Al-Baghawi reads fihi as 'alayhi, on it. He sets beside it Pharaoh's threat in 20:71 to crucify the magicians fi judhu'i n-nakhl, literally in the trunks of palm trees, which means on them. Al-Qurtubi gives the same explanation with the same example and credits it to al-Akhfash. At-Tabari writes 'alayhi in his paraphrase and does not discuss it.",
            "bn": "আরবিতে আছে ইয়াসতামিঊনা ফীহি, শব্দ ধরে বললে তারা এর ভেতরে শোনে। ছোট্ট শব্দটায় এসে দুজন মুফাসসির থামেন, কারণ মানুষ সিঁড়ির উপরে দাঁড়ায়, ভেতরে নয়। বাগাভীর মতে এখানে ফীহি মানে আলাইহি, অর্থাৎ এর উপরে। পাশে তিনি রাখেন ২০:৭১ আয়াতে জাদুকরদের প্রতি ফিরআউনের হুমকি: ফী জুযূইন নাখল, আক্ষরিক অর্থে খেজুরগাছের কাণ্ডের ভেতরে, আসলে কাণ্ডের উপরে শূলে চড়ানো। কুরতুবী একই উদাহরণসহ একই ব্যাখ্যা দেন এবং তা আখফাশের কথা বলে জানান। তাবারী নিজের ব্যাখ্যায় আলাইহি লিখে এগিয়ে যান, আলাদা আলোচনা করেন না।"
          },
          {
            "en": "Al-Qurtubi then records another view. Abu 'Ubayda said the sense is yastami'una bihi, they listen by means of it. On the first reading the ladder is where the listener stands; on the second it is what makes the listening possible. Al-Qurtubi's own opening paraphrase says 'alayhi, on it, and he sets Abu 'Ubayda's view down without arguing against it. The question hardly changes: do these people have any access at all? A related point about fi and climbing arises at 17:93, where the people demand that the Prophet ﷺ go up into the sky, and the reflection on that verse follows it further.",
            "bn": "এরপর কুরতুবী আরেকটি মত আনেন। আবু উবাইদা বলেছেন, এর অর্থ ইয়াসতামিঊনা বিহি, তারা এর সাহায্যে শোনে। প্রথম অর্থে সিঁড়ি হলো শ্রোতার দাঁড়ানোর জায়গা, দ্বিতীয় অর্থে শোনার উপায়। কুরতুবীর নিজের শুরুর ব্যাখ্যায় আছে আলাইহি, এর উপরে। আবু উবাইদার মতটি তিনি লিখে রাখেন, খণ্ডন করেন না। মূল প্রশ্ন তাতে তেমন বদলায় না: এদের কি আদৌ কোনো নাগাল আছে? ফী আর উপরে ওঠা নিয়ে কাছাকাছি একটা কথা আসে ১৭:৯৩ আয়াতে, যেখানে লোকেরা দাবি করে নবী ﷺ আসমানে উঠে দেখান। ওই আয়াতের আলোচনায় তা আরও খুলে বলা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Would They Have Heard?",
          "bn": "কী শুনে আসত তারা?"
        },
        "p": [
          {
            "en": "The verse does not say what the listening is for, so the commentators supply it. At-Tabari says revelation: have they a ladder by which they climb to heaven and listen to revelation, so that they claim to have heard there, from Allah, that what they follow is true, and hold on to it for that reason? Al-Baghawi and the Muyassar say much the same in fewer words. On this reading the thing in question is a confirmation of their own path, a voice from above telling them they were right all along.",
            "bn": "কী শোনার কথা, আয়াতে তা বলা নেই। মুফাসসিররা তাই সেটা জুড়ে দেন। তাবারী বলেন ওহি: তাদের কি এমন সিঁড়ি আছে, যা বেয়ে তারা আসমানে উঠে ওহি শোনে, আর তারপর দাবি করে যে সেখানে আল্লাহর কাছ থেকেই শুনেছে তাদের পথ সত্য, তাই তা আঁকড়ে আছে? বাগাভী আর মুয়াসসার অল্প কথায় প্রায় একই কথা বলেন। এ ব্যাখ্যায় প্রশ্নটা তাদের নিজেদের পথের সমর্থন নিয়ে: উপর থেকে কোনো আওয়াজ কি তাদের বলেছে, তোমরাই ঠিক?"
          },
          {
            "en": "Al-Qurtubi's gloss is wider. They would listen to reports, he says, and arrive by it at knowledge of the unseen, as Muhammad ﷺ arrives at it by way of revelation. As-Sa'di asks whether they have a view of the unseen and a hearing of it among the highest assembly, so that they tell of matters nobody else knows. Ibn Kathir names only the destination: a stair to that highest assembly. So some ask about a confirmation of their creed, others about hidden news in general. The second can hold the first, and none of them argues against the other.",
            "bn": "কুরতুবীর ব্যাখ্যা আরও প্রশস্ত। তিনি বলেন, তারা শুনত নানা খবর, আর তা দিয়ে গায়েবের জ্ঞানে পৌঁছাত, যেমন মুহাম্মাদ ﷺ ওহির পথে সেখানে পৌঁছান। সা'দীর প্রশ্ন: তাদের কি গায়েবের খোঁজ জানা আছে, ঊর্ধ্বজগতের সভায় কি তারা তা শুনেছে, যে এমন সব বিষয় জানাচ্ছে যা আর কেউ জানে না? ইবন কাসীর শুধু গন্তব্যটা বলেন: সেই ঊর্ধ্বসভা পর্যন্ত ওঠার সিঁড়ি। কেউ তাহলে জিজ্ঞেস করছেন নিজ বিশ্বাসের সমর্থন নিয়ে, কেউ গায়েবের খবর নিয়ে। পরেরটার ভেতরে আগেরটাও ধরে যায়, আর তাঁদের কেউ অন্যের কথা খণ্ডন করেন না।"
          },
          {
            "en": "Az-Zajjaj, quoted by al-Qurtubi, sets the climbing aside. The meaning, he says, is: do they have someone like Jibril (AS), who comes to the Prophet ﷺ with revelation? Put that way, the question is about a messenger from above and no longer about a route from below. The contrast is ours, but his wording invites it. A ladder is raised from the ground up by those who want to climb. The revelation was brought to the Prophet ﷺ.",
            "bn": "কুরতুবী যাজ্জাজের কথাও উদ্ধৃত করেন, আর তাতে বেয়ে ওঠার ছবিটাই সরে যায়। যাজ্জাজ বলেন, অর্থ হলো: জিবরীল (আঃ) যেমন নবী ﷺ-এর কাছে ওহি নিয়ে আসেন, তাদের কি তেমন কেউ আছে? এভাবে বললে প্রশ্নটা আর নিচ থেকে ওঠার পথ নিয়ে থাকে না, দাঁড়ায় উপর থেকে আসা দূতকে নিয়ে। তুলনাটা আমাদের, তবে তাঁর কথাতেই এর ইশারা আছে। সিঁড়ি মাটি থেকে উপরে তোলে তারাই, যারা চড়তে চায়। আর ওহি নবী ﷺ-এর কাছে নিয়ে আসা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Listener, Clear Proof",
          "bn": "একজন শ্রোতা, স্পষ্ট প্রমাণ"
        },
        "p": [
          {
            "en": "Then the grammar narrows. The listening was plural, yastami'una, they listen; the one called forward is singular, mustami'uhum, their listener. At-Tabari describes him as whoever claims to have listened to that and heard it, and as-Sa'di as the one who makes the claim. The commentaries do not comment on the singular, but its effect is easy to feel. A crowd can carry a belief for years without anyone asking where it came from. The verse asks for the person who was there. One witness would do, provided he brought his proof.",
            "bn": "এরপর শব্দের গড়ন সরু হয়ে আসে। শোনার ক্রিয়াটি ছিল বহুবচন, ইয়াসতামিঊনা, তারা শোনে। যাকে সামনে ডাকা হলো সে একবচন, মুসতামিউহুম, তাদের শ্রোতা। তাবারীর ভাষায় সে ওই ব্যক্তি, যে দাবি করে যে সে তা শুনেছে। সা'দীর ভাষায় সে এ দাবির দাবিদার। একবচন নিয়ে তাফসীরগুলো আলাদা কিছু বলে না, তবে এর প্রভাব সহজেই টের পাওয়া যায়। একটা ভিড় বছরের পর বছর কোনো বিশ্বাস বয়ে বেড়াতে পারে, কেউ জিজ্ঞেসও করে না তা এল কোথা থেকে। আয়াত ডাকছে সেই মানুষটাকে, যে সেখানে ছিল। একজন সাক্ষী হলেই চলত, শুধু প্রমাণটা সঙ্গে আনতে হতো।"
          },
          {
            "en": "Sultan can suggest rule and power, but the commentators who gloss it here all say hujja, a proof. For at-Tabari it is a proof that makes plain that the thing is true; for al-Baghawi and the Muyassar, clear evidence. Ibn Kathir says what it would have to prove: the soundness of what they are upon, min al-fi'al wa-l-maqal, in deeds and in words. That last phrase widens the demand. A practice, on his reading, has to answer for itself as much as a statement does.",
            "bn": "সুলতান শব্দটা শুনলে রাজত্ব আর ক্ষমতার কথা মনে আসতে পারে। এখানে যে মুফাসসিররা এর অর্থ লিখেছেন, সবাই বলেন হুজ্জত, মানে প্রমাণ। তাবারীর কাছে তা এমন প্রমাণ, যা বিষয়টির সত্যতা পরিষ্কার করে দেয়। বাগাভী আর মুয়াসসারের কাছে সুস্পষ্ট দলিল। কী প্রমাণ করতে হবে, ইবন কাসীর তা বলেন: তারা যার উপর আছে তার শুদ্ধতা, মিনাল ফিআলি ওয়াল মাকাল, কাজেও, কথাতেও। শেষ কথাটা দাবিকে বড় করে দেয়। তাঁর ব্যাখ্যায় মুখের কথার মতো কাজকেও নিজের জবাব দিতে হয়।"
          },
          {
            "en": "Could anyone have met the demand? As-Sa'di asks how he possibly could. Ibn Kathir answers that they have no way to it, and so they stand on nothing and hold no evidence. The verse itself stops short of that. It names what would settle the matter, leaves the space open, and moves to another question. The people addressed are told what an answer would look like, and nothing prevents them from giving it except that they do not have it.",
            "bn": "এ দাবি কি কেউ পূরণ করতে পারত? সা'দী জিজ্ঞেস করেন, সে তা পাবে কোথায়? ইবন কাসীরের জবাব: সে পথ তাদের নেই, তাই তারা কোনো কিছুর উপর দাঁড়িয়ে নেই, তাদের কোনো দলিলও নেই। আয়াত নিজে তার আগেই থামে। কী আনলে বিষয়টা মিটে যেত তা বলে দেয়, জায়গাটা খালি রাখে, আর পরের শব্দেই আরেক প্রশ্ন শুরু হয়। জবাব কেমন হওয়া চাই, যাদের প্রশ্ন করা হচ্ছে তাদের তা জানিয়ে দেওয়া হয়েছে। জবাব দিতে কোনো বাধা নেই, শুধু দেওয়ার মতো জবাবটাই তাদের কাছে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Informant to Believe",
          "bn": "কোন সংবাদদাতার কথা মানব"
        },
        "p": [
          {
            "en": "At-Tabari adds a comparison that keeps the test honest. Let their listener bring a proof, he writes, as Muhammad ﷺ brought one for the truth of what he said and for his truthfulness in what he brought them from Allah. The Prophet ﷺ too told people that he received word from heaven. The standard held up to his opponents is therefore one that, in at-Tabari's reading, he had already met before them. Nobody is asked here to believe a claim about heaven merely because someone makes it with confidence.",
            "bn": "তাবারী এখানে একটা তুলনা জুড়ে দেন, আর তাতে মাপকাঠিটা দুই পক্ষের জন্য এক হয়ে যায়। তিনি লেখেন, তাদের শ্রোতা প্রমাণ আনুক, যেমন মুহাম্মাদ ﷺ প্রমাণ এনেছেন নিজের কথার সত্যতার পক্ষে, আর আল্লাহর কাছ থেকে যা এনেছেন তাতে তাঁর সত্যবাদিতার পক্ষে। আসমান থেকে বাণী পাওয়ার কথা তো নবী ﷺ-ও মানুষকে বলেছেন। বিরোধীদের সামনে যে মাপকাঠি ধরা হলো, তাবারীর ব্যাখ্যায় তিনি তা তাদের আগেই পূরণ করেছেন। কেউ জোর গলায় বলছে, শুধু এ কারণে আসমানের নামে কোনো কথা মেনে নিতে এখানে কাউকে বলা হয়নি।"
          },
          {
            "en": "As-Sa'di turns this into a question about whom to trust. Allah knows the unseen and the seen, he writes, and discloses His unseen to no one except a messenger He is pleased with, words that echo 72:26 and 72:27. On one side stands Muhammad ﷺ, the best of the messengers, telling of Allah's oneness, His promise and His warning, with proofs established for all of it. On the other are deniers who had not raised even a semblance of an argument for their claim, let alone a proof. Which of the two informants, he asks, has more right to be accepted?",
            "bn": "সা'দী এখান থেকে প্রশ্ন তোলেন, ভরসা করব কার উপর? তিনি লেখেন, আল্লাহ দৃশ্য-অদৃশ্য সব জানেন, আর নিজের গায়েব কারও কাছে প্রকাশ করেন না, কেবল তাঁর পছন্দের কোনো রাসূল ছাড়া। কথাটায় ৭২:২৬ ও ৭২:২৭ আয়াতের সুর। এক দিকে মুহাম্মাদ ﷺ, রাসূলদের মধ্যে শ্রেষ্ঠ, যিনি জানাচ্ছেন আল্লাহর একত্ব, তাঁর ওয়াদা ও সতর্কবাণীর কথা, আর এর পক্ষে প্রমাণও দাঁড় করিয়েছেন। অন্য দিকে অস্বীকারকারীরা, যারা নিজেদের দাবির পক্ষে প্রমাণ দূরে থাক, যুক্তির একটা আভাসও দেখাতে পারেনি। তাঁর প্রশ্ন, এই দুই সংবাদদাতার মধ্যে কার কথা গ্রহণের হক বেশি?"
          },
          {
            "en": "On 72:26 the Muyassar adds that Allah sends angels before and behind the messenger to guard him from the jinn, so that they do not steal the message and whisper it to soothsayers. The jinn's own seats for listening belong to 72:9, and the reflection on that verse tells their story. None of the commentaries read here brings the jinn into 52:38. The listener called forward in this verse is simply theirs, whoever, as Ibn Kathir puts it, listens for them, and he is asked for a proof that others could examine.",
            "bn": "৭২:২৬ আয়াতে মুয়াসসার আরও জানায়, আল্লাহ রাসূলের সামনে ও পেছনে ফেরেশতা পাঠান, যাঁরা তাঁকে জিনদের থেকে পাহারা দেন, যাতে তারা ওহি চুরি করে গণকদের কানে ফিসফিস করে পৌঁছে দিতে না পারে। আড়ি পেতে শোনার জন্য জিনদের নিজেদের বসার জায়গার কথা আছে ৭২:৯ আয়াতে, আর ওই আয়াতের আলোচনায় সে কাহিনি বলা হয়েছে। এখানে পড়া তাফসীরগুলোর কোনোটিই ৫২:৩৮ আয়াতে জিনদের প্রসঙ্গ আনে না। এ আয়াতে যে শ্রোতাকে ডাকা হচ্ছে, সে তাদেরই শ্রোতা, ইবন কাসীরের ভাষায় যে তাদের হয়ে শোনে। তার কাছে চাওয়া হচ্ছে এমন প্রমাণ, যা অন্যরা যাচাই করে দেখতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "After the Arguments Failed",
          "bn": "যুক্তি ফুরানোর পরে"
        },
        "p": [
          {
            "en": "In the English Ma'arif al-Qur'an a note by Muhammad Taqi Usmani explains why this question comes where it does. Their arguments against Islam had failed on rational grounds, it says, so the only possibility left was a direct link with Allah by which they had made sure that their faith was true; and no one could bring any proof of having such a link. The run itself shows the same order. In 52:32 it asked whether their own minds told them to say this. Here it asks whether heaven did.",
            "bn": "ইংরেজি মাআরিফুল কুরআনে মুহাম্মাদ তাকী উসমানীর একটি টীকা আছে। প্রশ্নটা ঠিক এ জায়গায় কেন এল, তা সেখানে বোঝানো হয়েছে। ইসলামের বিরুদ্ধে তাদের যুক্তি বুদ্ধির বিচারে টেকেনি। বাকি ছিল একটাই সম্ভাবনা: আল্লাহর সঙ্গে তাদের সরাসরি যোগাযোগ আছে, আর সেভাবেই তারা নিশ্চিত হয়েছে যে তাদের বিশ্বাস সত্য। কিন্তু এমন যোগাযোগের প্রমাণ কেউ আনতে পারেনি। প্রশ্নের সারিতেও এই ক্রম দেখা যায়। ৫২:৩২ আয়াতে জিজ্ঞেস করা হয়েছিল, তাদের বুদ্ধি কি তাদের এ কথা বলতে বলে? এখানে জিজ্ঞেস করা হচ্ছে, আসমান কি বলেছে?"
          },
          {
            "en": "None of the commentaries read here attaches a hadith to this verse or reports an occasion for it, so none is given. The people questioned are those who rejected the Messenger ﷺ in this surah. The verse describes a proof they would have needed and did not have. It licenses nothing against any living person or community, and it is no permission to sneer at what someone else believes. It asks for evidence, and that request falls just as heavily on a Muslim who speaks in Allah's name without any.",
            "bn": "এখানে পড়া তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে কোনো হাদিস জোড়ে না, নাযিলের কোনো উপলক্ষও জানায় না। তাই এখানেও তা দেওয়া হলো না। যাদের প্রশ্ন করা হচ্ছে, তারা এ সূরার সেই লোকেরা, যারা রাসূল ﷺ-কে প্রত্যাখ্যান করেছিল। যে প্রমাণ তাদের দরকার ছিল অথচ ছিল না, আয়াত সেটার কথাই বলছে। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। অন্যের বিশ্বাস নিয়ে বিদ্রূপ করার ছাড়পত্রও এটা নয়। আয়াত চায় প্রমাণ। যে মুসলিম প্রমাণ ছাড়া আল্লাহর নামে কথা বলে, এ দাবির ভার তার উপরেও সমান।"
          }
        ]
      },
      {
        "h": {
          "en": "The Ladders I Lean On",
          "bn": "যে সিঁড়িতে আমার ভরসা"
        },
        "p": [
          {
            "en": "It is easy to talk as though we had listened at the sky. That illness was a punishment. Allah will never forgive him. This dream means you must marry her. Each of these is a report about the unseen, and the verse's demand suits it exactly: who heard this, and where is the clear proof? A believer has a Book and the teaching of the Messenger ﷺ to speak from. What rests on them can be shown to anyone who asks. What cannot be shown can be left unsaid.",
            "bn": "আসমানে কান পেতে এসেছি, এমন ভঙ্গিতে কথা বলা খুব সহজ। ওই অসুখটা ছিল শাস্তি। আল্লাহ তাকে কখনো মাফ করবেন না। এ স্বপ্নের মানে, ওকেই তোমার বিয়ে করতে হবে। এর প্রতিটিই গায়েবের খবর, আর আয়াতের দাবি এখানে হুবহু খাটে: কে শুনেছে এ কথা, স্পষ্ট প্রমাণ কোথায়? মুমিনের কথা বলার ভিত্তি আছে: আল্লাহর কিতাব আর রাসূল ﷺ-এর শিক্ষা। যে কথা এর উপর দাঁড়ায়, কেউ চাইলে তাকে তা দেখানো যায়। যা দেখানো যায় না, তা না বলাই থাক।"
          },
          {
            "en": "The question can also be turned on what I hold in silence. At-Tabari pictures people clinging to their way because they think heaven has approved it. Clinging is a virtue when the thing held is true. Some of my certainties I have examined; others I keep because everyone near me does, or because letting go would cost me, and then an excuse becomes my ladder. I can take one of them this week and ask it for its proof. And I can be grateful that no climb is required of me. The words have already come down, and they are within my reach.",
            "bn": "মনে মনে যা আঁকড়ে আছি, প্রশ্নটা সেদিকেও ফেরানো যায়। তাবারী এমন মানুষের ছবি আঁকেন, যারা নিজেদের পথ আঁকড়ে থাকে এই ভেবে যে আসমান তাতে সায় দিয়েছে। যা আঁকড়ে আছি তা সত্য হলে আঁকড়ে থাকা গুণ। আমার কিছু বিশ্বাস আমি যাচাই করেছি। কিছু ধরে রেখেছি আশপাশের সবাই ধরে আছে বলে, কিংবা ছাড়লে কিছু হারাতে হবে বলে। তখন অজুহাতই হয়ে যায় আমার সিঁড়ি। এ সপ্তাহে তার একটা হাতে নিয়ে জিজ্ঞেস করতে পারি, তোমার প্রমাণ কী? আর শোকর করতে পারি যে আমাকে কোথাও চড়তে হয়নি। কথাগুলো আগেই নেমে এসেছে, আছে আমার হাতের নাগালে।"
          }
        ]
      }
    ]
  },
  "52:39": {
    "sections": [
      {
        "h": {
          "en": "Eleventh of Fifteen Questions",
          "bn": "পনেরো প্রশ্নের এগারোতম"
        },
        "p": [
          {
            "en": "Surah at-Tur, after its oaths and its scenes of the Garden, turns to the people who rejected the Messenger ﷺ and puts them to the question. From 52:30 to 52:43 the particle am, or, opens fifteen questions: do they say he is a poet, do their minds command them to this, were they created from nothing, do they hold the treasuries of your Lord? Each one offers the rejecters a ground to stand on and then shows it empty. Am lahu al-banatu wa lakumu al-banun is the eleventh, and at five Arabic words it shares the shortest length in the series with 52:41.",
            "bn": "সূরা তূর শপথ আর জান্নাতের দৃশ্যের পর ফিরে তাকায় সেই লোকদের দিকে, যারা রাসূল ﷺ-কে প্রত্যাখ্যান করেছিল। তারপর শুরু হয় জেরা। ৫২:৩০ থেকে ৫২:৪৩ পর্যন্ত পনেরোটি প্রশ্নের প্রতিটি শুরু হয় 'আম' দিয়ে, যার মানে নাকি। তারা কি তাঁকে কবি বলে? তাদের বুদ্ধি কি তাদের এ কথা শেখায়? তারা কি শূন্য থেকে সৃষ্টি হয়েছে? তোমার রবের ভান্ডার কি তাদের হাতে? প্রতিটি প্রশ্ন অস্বীকারকারীদের সামনে যেন দাঁড়ানোর একটা জমি এগিয়ে দেয়, তারপর দেখিয়ে দেয়, সেখানে পায়ের নিচে কিছুই নেই। আম লাহুল বানাতু ওয়া লাকুমুল বানূন এ সারির এগারোতম প্রশ্ন। আরবিতে মাত্র পাঁচটি শব্দ। এ সারিতে এত ছোট আয়াত আর একটিই আছে, ৫২:৪১।"
          },
          {
            "en": "The verse before it asks whether they have a stairway on which they listen, and dares their listener to bring a clear authority. Ibn Kathir's abridged commentary glosses that stairway as a stairway to heaven, to the place where the angels are. This verse then turns to what they had said about the angels themselves. Ibn Kathir's Arabic commentary spells the claim out: they ascribed daughters to Allah, made the angels female, and worshipped them alongside Him. The verse after it, 52:40, asks whether the Prophet ﷺ demands a payment from them; it has its own ground and is only pointed to here.",
            "bn": "আগের আয়াতের প্রশ্ন: তাদের কি কোনো সিঁড়ি আছে, যাতে চড়ে তারা কথা শোনে? থাকলে তাদের সেই শ্রোতা স্পষ্ট প্রমাণ নিয়ে আসুক। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর বলে, সিঁড়িটা আকাশে ওঠার, যেখানে ফেরেশতারা থাকেন। এরপর এ আয়াত ফেরে খোদ ফেরেশতাদের নিয়ে তাদের কথায়। ইবন কাসীরের আরবি তাফসীরে দাবিটা খোলাসা করা আছে: তারা আল্লাহর জন্য কন্যা সাব্যস্ত করত, ফেরেশতাদের নারী বানাত, আর আল্লাহর সঙ্গে তাদেরও ইবাদত করত। পরের আয়াত ৫২:৪০ জিজ্ঞেস করে, নবী ﷺ কি তাদের কাছে পারিশ্রমিক চান? সে আয়াতের নিজস্ব আলোচনা আছে, এখানে শুধু তার দিকে ইশারা রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "From They to You",
          "bn": "'তারা' থেকে 'তোমরা'"
        },
        "p": [
          {
            "en": "Read the fifteen questions for their pronouns and this verse stands apart. The others speak about the rejecters in the third person: am yaquluna, do they say; am khuliqu, were they created; am lahum sullam, have they a stairway; am lahum ilahun, have they a god. In 52:40 the question is put to the Prophet ﷺ instead: do you ask them for a payment? Only here, in 52:39, does the address become plural and direct: wa lakumu al-banun, and you have the sons. For five words the questioner stops describing them and speaks to them.",
            "bn": "পনেরোটি প্রশ্নের সর্বনামগুলো খেয়াল করে পড়লে এ আয়াতটি আলাদা হয়ে ওঠে। বাকিগুলো অস্বীকারকারীদের সম্পর্কে কথা বলে, তাদের দিকে মুখ না ফিরিয়ে। আম ইয়াকূলূন, তারা কি বলে। আম খুলিকূ, তারা কি সৃষ্টি হয়েছে। আম লাহুম সুল্লাম, তাদের কি সিঁড়ি আছে। আম লাহুম ইলাহ, তাদের কি কোনো ইলাহ আছে। ৫২:৪০-এ প্রশ্নটা যায় নবী ﷺ-এর কাছে: তুমি কি তাদের কাছে পারিশ্রমিক চাও? শুধু এখানে, ৫২:৩৯-এ, সম্বোধন সরাসরি তাদের দিকে ঘোরে, বহুবচনে: ওয়া লাকুমুল বানূন, আর তোমাদের জন্য পুত্র। এই পাঁচ শব্দে প্রশ্নকারী তাদের বর্ণনা থামিয়ে তাদের সঙ্গেই কথা বলেন।"
          },
          {
            "en": "At-Tabari's paraphrase keeps the turn. He says Allah is speaking to those of Quraysh who associated partners with Him, and renders the question: does your Lord have daughters, O people, while you have sons? The Muyassar also keeps the you: does Allah have daughters while you have sons, as you claim? Al-Baghawi sets beside it 37:149, where the Prophet ﷺ is told to ask them, and the wording there runs a-li-rabbika al-banatu wa lahumu al-banun, with they where this verse says you. In the whole Qur'an, al-banatu and al-banun stand side by side in that form only in these two verses.",
            "bn": "তাবারীর ব্যাখ্যাতেও এই মোড় অটুট থাকে। তিনি বলেন, আল্লাহ এখানে কথা বলছেন কুরাইশের সেই লোকদের সঙ্গে, যারা তাঁর সঙ্গে শরীক করত। প্রশ্নটা তিনি সাজান এভাবে: হে লোকেরা, তোমাদের রবের জন্য কন্যা, আর তোমাদের জন্য পুত্র? মুয়াসসারও 'তোমরা' ধরে রাখে: আল্লাহর জন্য কন্যা আর তোমাদের জন্য পুত্র, যেমন তোমরা দাবি কর? বাগাভী এর পাশে রাখেন ৩৭:১৪৯, যেখানে নবী ﷺ-কে বলা হয়েছে তাদের জিজ্ঞেস করতে। সেখানে শব্দগুলো হলো আলি রাব্বিকাল বানাতু ওয়া লাহুমুল বানূন। এ আয়াতে যেখানে 'তোমাদের', সেখানে আছে 'তাদের'। গোটা কুরআনে আল-বানাতু আর আল-বানূন এই রূপে পাশাপাশি এসেছে কেবল এ দুই আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Six Commentators, One Line",
          "bn": "এক আয়াত, ছয় তাফসীর"
        },
        "p": [
          {
            "en": "The Arabic commentaries consulted for this verse are short, and each puts its weight in a different place. At-Tabari closes his paraphrase with a verdict: dhalika idhan qismatun diza, that would then be an unfair division, answering the claim in words the Qur'an itself uses of the same claim elsewhere. The Muyassar, the plainest of them, adds only the status of the claim. They said it, it says, iftira'an wa kadhiban, as a fabrication and a lie. Neither stops to argue; both treat the claim as already exposed once it is spoken aloud as a question.",
            "bn": "এ আয়াতের জন্য যে আরবি তাফসীরগুলো আনা হয়েছে, সেগুলো ছোট। আর প্রত্যেকটি জোর দেয় আলাদা জায়গায়। তাবারী তাঁর ব্যাখ্যা শেষ করেন একটি রায় দিয়ে: যালিকা ইযান কিসমাতুন দীযা, তাহলে তো এটা অন্যায় বণ্টন। এই একই দাবির জবাবে কুরআন নিজেও অন্য জায়গায় এ কথাই বলেছে, তাবারী সেই শব্দগুলোই ব্যবহার করেন। মুয়াসসার সবচেয়ে সাদামাটা। দাবিটা আসলে কী, শুধু সেটুকু যোগ করে: তারা এ কথা বলেছিল ইফতিরাআন ওয়া কাযিবান, বানিয়ে আর মিথ্যা করে। দুজনের কেউই তর্কে নামেন না। প্রশ্নের আকারে দাবিটা উচ্চারিত হলেই তার আসল চেহারা বেরিয়ে পড়ে, দুজনের লেখায় এমনই ভাব।"
          },
          {
            "en": "Al-Baghawi names the verse's act: this is an inkar against them, a disavowal, because they assigned to Allah what they themselves disliked. Al-Qurtubi goes further and says the verse declared their minds foolish, saffaha ahlamahum, by way of rebuke and reprimand. He then voices the question as the verse means it: do you attribute daughters to Allah, despite your own disdain for them? The disdain, in his sentence, belongs to the people addressed. It is the premise the verse exposes, and nothing in his gloss makes it the Qur'an's own view.",
            "bn": "বাগাভী আয়াতের কাজটার নাম দেন ইনকার, মানে প্রত্যাখ্যান। কারণ যা তারা নিজেরা অপছন্দ করত, সেটাই তারা আল্লাহর দিকে চাপিয়েছিল। কুরতুবী আরেক ধাপ এগিয়ে বলেন, আয়াতটি তাদের বুদ্ধিকে নির্বোধ সাব্যস্ত করেছে, সাফফাহা আহলামাহুম, ধমক আর ভর্ৎসনা হিসেবে। তারপর আয়াতের প্রশ্নটা তিনি নিজের ভাষায় বলেন: নিজেরা যাদের নিয়ে নাক সিঁটকাও, সেই কন্যাদেরই তোমরা আল্লাহর দিকে জুড়ে দাও? তাঁর বাক্যে এই নাক সিঁটকানো তাদেরই, যাদের সম্বোধন করা হচ্ছে। আয়াতটি এ ধারণাকেই উন্মোচন করে। কুরতুবীর ব্যাখ্যার কোথাও এটাকে কুরআনের নিজের মত বানানো হয়নি।"
          },
          {
            "en": "Ibn Kathir hears something more than reproach. Hadha tahdidun shadidun wa wa'idun akid, he writes: this is a severe threat and a certain warning. His abridged English commentary keeps the sense, calling it a strong warning and stern admonition. So al-Baghawi and al-Qurtubi read the verse chiefly as rebuke, and Ibn Kathir chiefly as warning. The readings do not compete; they weigh one sentence differently. Ma'arif al-Qur'an, whose notes on this passage concern 52:38 and 52:44, says nothing particular about this verse, and as-Sa'di's reading needs a section of its own.",
            "bn": "ইবন কাসীর এখানে শুধু ভর্ৎসনা শোনেন না। তিনি লেখেন: হাযা তাহদীদুন শাদীদুন ওয়া ওয়াঈদুন আকীদ, এটা কঠোর হুমকি আর নিশ্চিত সতর্কবাণী। তাঁর সংক্ষিপ্ত ইংরেজি তাফসীরও একই ভাব রাখে, বলে কড়া সতর্কবাণী ও কঠিন উপদেশ। অর্থাৎ বাগাভী আর কুরতুবী আয়াতটিকে পড়েন মূলত ধমক হিসেবে, আর ইবন কাসীর মূলত সতর্কবাণী হিসেবে। এ দুই পাঠ পরস্পরের বিরোধী নয়, একই বাক্যের ভিন্ন দিকে ভার দেয় মাত্র। মাআরিফুল কুরআনের এ অংশের টীকা ৫২:৩৮ আর ৫২:৪৪ নিয়ে, এ আয়াত নিয়ে আলাদা কিছু বলে না। সা'দীর পাঠের জন্য দরকার আলাদা একটি অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Wrongs, One Sentence",
          "bn": "এক দাবিতে দুই অন্যায়"
        },
        "p": [
          {
            "en": "As-Sa'di reads the verse as catching the claimants in two forbidden things at once. Am lahu al-banat, he glosses, as you have claimed, wa lakumu al-banun: so do you combine the two? The first is ja'lukum lahu al-walad, your making a child for Him at all. The second is your choosing for Him the lesser of the two kinds. Then he asks his own question: after this belittling of the Lord of the worlds, is there any further extent it could reach, or any end short of it? The verse, on his reading, measures how far the claim went.",
            "bn": "সা'দীর পাঠে আয়াতটি দাবিদারদের একসঙ্গে দুটি নিষিদ্ধ কাজে ধরে ফেলে। তিনি ব্যাখ্যা করেন: আম লাহুল বানাত, যেমন তোমরা দাবি করেছ, ওয়া লাকুমুল বানূন। তবে কি তোমরা দুটোই একসঙ্গে করছ? প্রথমটি জা'লুকুম লাহুল ওয়ালাদ, তাঁর জন্য আদৌ সন্তান সাব্যস্ত করা। দ্বিতীয়টি দুই শ্রেণির মধ্যে 'কম'টিকে তাঁর জন্য বেছে দেওয়া। তারপর সা'দী নিজেই প্রশ্ন তোলেন: রাব্বুল আলামীনকে এভাবে খাটো করার পর আর কোনো সীমা কি বাকি থাকে, এর নিচে কি কোনো তলা আছে? তাঁর পাঠে আয়াতটি মেপে দেখায়, দাবিটা কত দূর গিয়েছিল।"
          },
          {
            "en": "His order matters. The first wrong does not depend on the second: ascribing any child to Allah is already the first forbidden thing, whatever the child. And the scale behind the lesser of the two kinds is the claimants' own. Ibn Kathir describes it in words borrowed from the Qur'an's own picture of such a man: they chose males for themselves over females, so that when one of them was given news of a girl his face stayed dark and he held in his grief. The argument runs on their measure to turn it against them. It does not adopt that measure.",
            "bn": "তাঁর ক্রমটা গুরুত্বপূর্ণ। প্রথম অন্যায় দ্বিতীয়টির উপর নির্ভর করে না। সন্তান যেমনই হোক, আল্লাহর জন্য কোনো সন্তান সাব্যস্ত করাটাই প্রথম নিষিদ্ধ কাজ। আর দুই শ্রেণির মধ্যে কোনটা 'কম', সেই মাপকাঠি দাবিদারদের নিজেদের। ইবন কাসীর সেই মাপকাঠির বর্ণনা দেন কুরআনেরই একটি ছবির শব্দ ধার করে। তারা নিজেদের জন্য মেয়ের চেয়ে ছেলেকে বেছে নিত। তাদের কাউকে মেয়ে জন্মের খবর দিলে তার মুখ কালো হয়ে থাকত, আর সে ভেতরে ভেতরে দুঃখ চেপে রাখত। আয়াতের যুক্তি তাদের সেই মাপকাঠি দিয়েই তাদের ধরে, মাপকাঠিটা গ্রহণ করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Minds That Lose the Thread",
          "bn": "যে বুদ্ধি খেই হারায়"
        },
        "p": [
          {
            "en": "Al-Qurtubi adds a second sentence that ties the verse to the whole surah: wa man kana 'aqluhu hakadha fa-la yustab'adu minhu inkar al-ba'th, and whoever reasons like this, it is no surprise if he denies the resurrection. At-Tur opens with oaths that lead to inna 'adhaba rabbika la-waqi', the punishment of your Lord will surely fall (52:7), and its chain of questions gives way to fa-dharhum hatta yulaqu yawmahum, so leave them until they meet their Day (52:45). On his reading the verse about daughters is no digression from the Day; it shows the kind of mind that denies it.",
            "bn": "কুরতুবী আরেকটি বাক্য যোগ করেন, যা আয়াতটিকে গোটা সূরার সঙ্গে বেঁধে দেয়: ওয়া মান কানা আকলুহু হাকাযা ফালা ইউসতাবআদু মিনহু ইনকারুল বা'স। যার বুদ্ধির দশা এই, সে পুনরুত্থান অস্বীকার করলে অবাক হওয়ার কিছু নেই। সূরা তূর শুরু হয় কয়েকটি শপথ দিয়ে, যার শেষে আসে: ইন্না আযাবা রাব্বিকা লাওয়াকি', তোমার রবের আযাব অবশ্যই ঘটবে (৫২:৭)। আর প্রশ্নের সারি শেষ হয়ে আসে এ কথায়: ফাযারহুম হাত্তা ইউলাকূ ইয়াওমাহুম, তাদের ছেড়ে দাও যতক্ষণ না তারা তাদের সেই দিনের মুখোমুখি হয় (৫২:৪৫)। কুরতুবীর পাঠে কন্যার এ আয়াত কিয়ামতের প্রসঙ্গ থেকে সরে যাওয়া নয়। যে মন কিয়ামত অস্বীকার করে, এ আয়াত তারই নমুনা দেখায়।"
          },
          {
            "en": "His word for their minds, ahlam, is also the word of 52:32: am ta'muruhum ahlamuhum bi-hadha, or do their minds command them to this? Al-Qurtubi does not draw the line between the two verses himself; the shared word is simply in the text. But read together they make a quiet point. The chain had already asked what their reasoning was telling them, and this verse puts one of its conclusions on display. A claim about Allah that cannot survive being said back to its holders is a sign, in al-Qurtubi's sentence, of a reasoning that will not hold elsewhere either.",
            "bn": "তাদের বুদ্ধি বোঝাতে কুরতুবী যে শব্দ ব্যবহার করেন, আহলাম, সেটা ৫২:৩২-এরও শব্দ: আম তা'মুরুহুম আহলামুহুম বিহাযা, নাকি তাদের বুদ্ধি তাদের এ কথা শেখায়? দুই আয়াতের মধ্যে কুরতুবী নিজে কোনো যোগসূত্র টানেননি। শব্দটা কুরআনের পাঠেই দুই জায়গায় আছে, এই যা। তবু পাশাপাশি পড়লে একটা নীরব কথা ফুটে ওঠে। প্রশ্নের সারি আগেই জানতে চেয়েছিল, তাদের বুদ্ধি তাদের কী বলছে। এ আয়াত সেই বুদ্ধির একটা সিদ্ধান্ত সবার সামনে তুলে ধরে। আল্লাহ সম্পর্কে যে দাবি দাবিদারের মুখের উপর ফিরিয়ে বললেই টেকে না, কুরতুবীর বাক্যে তা এমন এক বুদ্ধির লক্ষণ, যা অন্য জায়গাতেও টিকবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Rebuke Is Aimed",
          "bn": "ধমকের আসল নিশানা"
        },
        "p": [
          {
            "en": "The target is exact. At-Tabari names the addressees as the polytheists of Quraysh, and each Arabic commentary consulted names the claim: that Allah has daughters. This is a verse about a theological invention, about what was said of Allah. It is not a verse about women or about daughters in general, and it weighs no child's worth. The low regard for daughters that sits inside it belonged to the speakers; al-Qurtubi calls it their disdain, and Ibn Kathir their preference. The darkened face of a man told of a daughter is the subject of 16:58, which has its own entry in this module.",
            "bn": "নিশানা একেবারে নির্দিষ্ট। তাবারী সম্বোধিতদের চিহ্নিত করেন কুরাইশের মুশরিক হিসেবে। আর যতগুলো আরবি তাফসীর আনা হয়েছে, সবগুলোই দাবিটার নাম বলে: আল্লাহর নাকি কন্যা আছে। আয়াতটি একটি বানানো আকীদা নিয়ে, আল্লাহ সম্পর্কে যা বলা হয়েছিল তা নিয়ে। নারী বা সাধারণভাবে কন্যাসন্তান এর বিষয় নয়, কোনো সন্তানের মূল্যও এখানে মাপা হচ্ছে না। কন্যাদের প্রতি যে তাচ্ছিল্য আয়াতের ভেতরে আছে, তা দাবিদারদের। কুরতুবী একে বলেন তাদের নাক সিঁটকানো, ইবন কাসীর বলেন তাদের পছন্দ। মেয়ে জন্মের খবরে কালো হয়ে যাওয়া মুখের কথা আছে ১৬:৫৮-এ, এ মডিউলে তার আলাদা আলোচনা আছে।"
          },
          {
            "en": "On the angels, the sources report what was claimed and stop there. Ibn Kathir says the claimants made the angels female and called them Allah's daughters, and that they worshipped them alongside Him. The verse rejects the kinship they invented; it does not set out to describe what the angels are, and this article goes no further than its sources. It needs saying plainly too that the verse speaks only of what it names, a claim made by a particular people at a particular time, and it licenses nothing against any living person or community.",
            "bn": "ফেরেশতাদের ব্যাপারে তাফসীরগুলো শুধু দাবিটুকু জানায়, তার বেশি কিছু নয়। ইবন কাসীর বলেন, দাবিদাররা ফেরেশতাদের নারী বানিয়েছিল, তাদের আল্লাহর কন্যা বলত, আর আল্লাহর সঙ্গে তাদেরও ইবাদত করত। আয়াতটি তাদের বানানো আত্মীয়তার সম্পর্কটা প্রত্যাখ্যান করে। ফেরেশতারা আসলে কী, তার বিবরণ দেওয়া এ আয়াতের কাজ নয়। এ লেখাও তাফসীরের বাইরে এক পা যায় না। আরেকটি কথা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে কেবল সেটুকুই, যা পাঠে আছে: নির্দিষ্ট এক সময়ে নির্দিষ্ট একদল লোকের দাবি। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি এ আয়াত দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Left Where It Belongs",
          "bn": "যা যার জায়গায় থাকে"
        },
        "p": [
          {
            "en": "Two absences should be recorded. None of the eight commentaries consulted for this verse attaches a hadith to it, so no narration is quoted here. Ibn Kathir's abridged commentary does bring a narration into the passage, but it concerns 52:35 to 52:37, not this verse, and it is left with those verses rather than borrowed to fill the space. None of the commentaries gives an occasion of revelation either. The verse's setting is the one the text itself gives: its place among the fifteen questions, between the stairway of 52:38 and the payment of 52:40.",
            "bn": "দুটি অনুপস্থিতির কথা লিখে রাখা দরকার। এ আয়াতের জন্য আনা আটটি তাফসীরের কোনোটিই এর সঙ্গে কোনো হাদিস যুক্ত করেনি, তাই এখানে কোনো বর্ণনা উদ্ধৃত হয়নি। ইবন কাসীরের সংক্ষিপ্ত তাফসীর এ অংশে একটি বর্ণনা আনে বটে, তবে তা ৫২:৩৫ থেকে ৫২:৩৭ আয়াত নিয়ে, এ আয়াত নিয়ে নয়। ফাঁকা জায়গা ভরাতে সেটা এখানে ধার করা হয়নি, তার নিজের আয়াতের কাছেই রাখা হয়েছে। কোনো তাফসীর এর শানে নুযূলও বলে না। আয়াতের প্রেক্ষাপট তাই সেটুকুই, যা পাঠ নিজে দেয়: পনেরো প্রশ্নের মাঝে তার জায়গা, ৫২:৩৮-এর সিঁড়ি আর ৫২:৪০-এর পারিশ্রমিকের মাঝখানে।"
          },
          {
            "en": "The same claim is met elsewhere in the Qur'an, and two of those verses have their own entries in this module: 37:150 and 37:153 in as-Saffat, each read with its own commentaries and carrying its own argument. Al-Baghawi's 37:149 is this verse's nearest twin in wording. Their arguments are not rebuilt here. This article keeps to what at-Tur itself offers: the verse's place in a chain of questions, its sudden turn to address the claimants, and what the commentators consulted for this verse say about it.",
            "bn": "একই দাবির জবাব কুরআনের আরও কয়েক জায়গায় আছে, আর তার দুটির আলাদা আলোচনা এ মডিউলেই আছে: সূরা সাফফাতের ৩৭:১৫০ আর ৩৭:১৫৩। দুটোই পড়া হয়েছে নিজস্ব তাফসীর দিয়ে, দুটোরই নিজস্ব যুক্তি আছে। শব্দের দিক থেকে এ আয়াতের সবচেয়ে কাছের যমজ বাগাভীর আনা ৩৭:১৪৯। সেসব যুক্তি এখানে নতুন করে সাজানো হয়নি। এ লেখা থাকে সূরা তূর নিজে যা দেয় তার মধ্যে: প্রশ্নের সারিতে আয়াতের জায়গা, দাবিদারদের দিকে হঠাৎ সরাসরি ফিরে কথা বলা, আর এ আয়াতের জন্য আনা তাফসীরগুলো এ নিয়ে কী বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking for the Clear Authority",
          "bn": "স্পষ্ট প্রমাণ চাওয়ার অভ্যাস"
        },
        "p": [
          {
            "en": "The chain carries its own standard, set one verse earlier: fal-ya'ti mustami'uhum bi-sultanin mubin, then let their listener bring a clear authority. A claim about the unseen needs proof from the One who knows the unseen, and the claimants had none; the Muyassar's word for what they offered instead is fabrication. The standard outlives them. When something is said about Allah, His angels or the unseen, whether a confident saying about what He must want or a vivid story passed from mouth to mouth, a reader can ask the verse's question first: where is the clear authority?",
            "bn": "প্রশ্নের সারি নিজেই একটা মানদণ্ড দিয়ে রেখেছে, ঠিক আগের আয়াতে: ফালইয়া'তি মুসতামিউহুম বিসুলতানিম মুবীন, তাহলে তাদের শ্রোতা স্পষ্ট প্রমাণ নিয়ে আসুক। গায়েব সম্পর্কে কোনো দাবির প্রমাণ আসতে হয় তাঁর কাছ থেকে, যিনি গায়েব জানেন। দাবিদারদের হাতে তেমন কিছু ছিল না। তার বদলে তারা যা এনেছিল, মুয়াসসার তার নাম দেয় বানানো কথা। মানদণ্ডটা কিন্তু তাদের সঙ্গে ফুরিয়ে যায়নি। আল্লাহ, তাঁর ফেরেশতা বা গায়েব নিয়ে কেউ কিছু বললে, সেটা তিনি কী চান তা নিয়ে জোর গলার কোনো কথা হোক বা মুখে মুখে ছড়ানো কোনো চমকপ্রদ কাহিনি, পাঠক আগে আয়াতের প্রশ্নটাই করতে পারেন: স্পষ্ট প্রমাণটা কোথায়?"
          },
          {
            "en": "The turn to you asks something of the reader too. A believer does not hold the claim this verse rebukes, but the Qur'an's questions are not only to be overheard. When it stops speaking about people and speaks to them, it asks to be read as speech to oneself. And the chain shows how to answer whatever diminishes Allah. It closes at 52:43 with subhana Allahi 'amma yushrikun, exalted is Allah above whatever they associate with Him. As-Sa'di asked whether the belittling had any limit; the passage itself answers by glorifying Him.",
            "bn": "'তোমরা'র দিকে এই মোড় পাঠকের কাছেও কিছু চায়। এ আয়াত যে দাবির জন্য ধমক দেয়, কোনো মুমিন সে দাবি ধরে রাখেন না। তবু কুরআনের প্রশ্নগুলো শুধু আড়াল থেকে শুনে যাওয়ার জন্য নয়। কুরআন যখন মানুষের সম্পর্কে না বলে সরাসরি তাদের সঙ্গে কথা বলে, তখন সে চায় পাঠক কথাটা নিজের দিকে আসা কথা হিসেবে পড়ুক। আর আল্লাহকে খাটো করে এমন যেকোনো কথার জবাব কীভাবে দিতে হয়, প্রশ্নের সারি নিজেই তা দেখায়। সারিটা শেষ হয় ৫২:৪৩-এ: সুবহানাল্লাহি আম্মা ইউশরিকূন, তারা যা শরীক করে আল্লাহ তা থেকে পবিত্র। সা'দী জানতে চেয়েছিলেন, এই খাটো করার কোনো সীমা আছে কি না। জবাবটা এ অংশ নিজেই দেয়, আল্লাহর পবিত্রতা ঘোষণা করে।"
          }
        ]
      }
    ]
  },
  "52:40": {
    "sections": [
      {
        "h": {
          "en": "A Bill Never Sent",
          "bn": "যে বিল কখনো পাঠানো হয়নি"
        },
        "p": [
          {
            "en": "Surah at-Tur's run of questions has just asked, in 52:39, whether Allah has daughters while its hearers have sons. The next question turns in a new direction. Am tas'aluhum ajran fa-hum min maghramin muthqalun: or do you ask them for a payment, so that they are weighed down by a debt? The verb is singular, and the you is the Messenger ﷺ. At-Tabari opens his paraphrase on exactly that point: Allah, exalted be His mention, is speaking to His Prophet Muhammad ﷺ.",
            "bn": "সূরা তূরের প্রশ্নমালা এইমাত্র ৫২:৩৯ আয়াতে জানতে চেয়েছে, আল্লাহর জন্য কি কন্যা আর শ্রোতাদের জন্য পুত্র? পরের প্রশ্নটা মোড় নেয় অন্য দিকে। আম তাসআলুহুম আজরান ফাহুম মিম মাগরামিম মুসকালূন: নাকি তুমি তাদের কাছে পারিশ্রমিক চাইছ, ফলে দেনার ভারে তারা নুয়ে পড়েছে? ক্রিয়াটি একবচন, আর এই 'তুমি' হলেন রাসূল ﷺ। তাবারী তাঁর ব্যাখ্যা শুরুই করেন এ কথা দিয়ে: মহিমান্বিত আল্লাহ এখানে কথা বলছেন তাঁর নবী মুহাম্মাদ ﷺ-এর সঙ্গে।"
          },
          {
            "en": "At-Tabari then spells out the whole question: do you ask these associates, to whom We sent you, O Muhammad, for a reward and a compensation out of their wealth, in return for what you call them to, the oneness of Allah and obedience to Him? The Muyassar renders the opening particle as bal a-, rather, do you, and inserts the address between dashes: O Messenger. As-Sa'di inserts the same words, ya ayyuha ar-rasul. Three commentaries, then, name the addressee aloud, so that no reader mistakes whom the question is put to.",
            "bn": "এরপর তাবারী পুরো প্রশ্নটা খুলে বলেন: হে মুহাম্মাদ, যে মুশরিকদের কাছে আমি তোমাকে পাঠিয়েছি, তুমি তাদের আল্লাহর একত্ব আর তাঁর আনুগত্যের দিকে ডাকছ। এর বিনিময়ে কি তুমি তাদের সম্পদ থেকে কোনো প্রতিদান আর মূল্য চাইছ? মুয়াসসার শুরুর অব্যয়টিকে পড়ে 'বাল আ' হিসেবে, অর্থাৎ 'বরং তুমি কি', আর মাঝখানে বসিয়ে দেয় সম্বোধন: হে রাসূল। সা'দীও ঠিক এই কথাটি জুড়ে দেন, ইয়া আইয়ুহার রাসূল। তিনটি তাফসীর তাই সম্বোধিত ব্যক্তির নাম স্পষ্ট করে বলে দেয়, যাতে প্রশ্নটা কাকে করা হচ্ছে তা নিয়ে কোনো পাঠকের ভুল না হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question Expecting No",
          "bn": "উত্তর যার আগে থেকেই 'না'"
        },
        "p": [
          {
            "en": "The question asks for no information. Ibn Kathir writes its answer straight into his gloss: ay, lasta tas'aluhum 'ala dhalika shay'an, that is, you do not ask them anything for it. His abridged English commentary does the same: nay, you do not ask them for a wage. As-Sa'di answers in three Arabic words, laysa al-amru kadhalik, the matter is not so. None of the commentaries treats it as a real enquiry. They read it as a denial dressed as a question, one whose answer the listener already knows and is invited to say.",
            "bn": "প্রশ্নটা কোনো তথ্য জানতে চায় না। ইবন কাসীর তাঁর ব্যাখ্যার ভেতরেই উত্তরটা লিখে দেন: অর্থাৎ, এর বিনিময়ে তুমি তাদের কাছে কিছুই চাও না। তাঁর সংক্ষিপ্ত ইংরেজি তাফসীরেও একই কথা: না, তুমি তাদের কাছে কোনো পারিশ্রমিক চাও না। সা'দী জবাব দেন তিনটি আরবি শব্দে, লাইসাল আমরু কাযালিক, ব্যাপারটা এমন নয়। কোনো তাফসীরই একে সত্যিকারের জিজ্ঞাসা হিসেবে পড়ে না। সবাই একে পড়েন প্রশ্নের চেহারায় অস্বীকৃতি হিসেবে। এর উত্তর শ্রোতা আগে থেকেই জানে, আর তাকে সেটা নিজের মুখে বলতে ডাকা হচ্ছে।"
          },
          {
            "en": "The small fa- of fa-hum is the hinge. It ties a cause to its effect: had there been a payment, the payment would account for the weight. At-Tabari sets the chain out in full: then they, from the heaviness of the debt you had laid on them, would be unable to answer you in what you call them to. So the verse names a possible reason for refusing, and the shape of its question removes that reason. If they hang back, a bill from the Messenger ﷺ is not the cause.",
            "bn": "ফাহুম শব্দের ছোট্ট 'ফা' অক্ষরটিই এখানে কবজা। এটা কারণকে তার ফলের সঙ্গে বেঁধে দেয়: পারিশ্রমিক চাওয়া হলে সেটাই হতো বোঝার কারণ। তাবারী পুরো যোগসূত্রটা খুলে বলেন: তখন তুমি তাদের ঘাড়ে যে দেনা চাপিয়েছ, তার ভারে তারা তোমার ডাকে সাড়া দিতে পারত না। আয়াতটি তাই অস্বীকারের সম্ভাব্য একটা কারণের নাম নেয়, আর প্রশ্নের ধরন দিয়েই সেটা সরিয়ে দেয়। তারা যদি পিছিয়ে থাকে, রাসূল ﷺ-এর কাছ থেকে আসা কোনো বিল তার কারণ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Wage, Fee and Levy",
          "bn": "পারিশ্রমিক, ফি আর জরিমানা"
        },
        "p": [
          {
            "en": "The commentators gloss ajr, the payment, in slightly different words. For Ibn Kathir it is an ujra, a fee, for conveying Allah's message to them. Al-Qurtubi, the Muyassar and as-Sa'di say the same in brief: a payment 'ala tablighi ar-risala, for delivering the message. At-Tabari makes it thawab and 'iwad, a reward and a compensation, and adds where it would come from: min amwalihim, out of their wealth. Al-Baghawi chooses ju'l, a set fee, for what you brought them and called them to of the religion.",
            "bn": "আজর বা পারিশ্রমিক শব্দটির ব্যাখ্যায় তাফসীরকারদের ভাষা সামান্য আলাদা। ইবন কাসীরের কাছে এটা উজরা, অর্থাৎ তাদের কাছে আল্লাহর বার্তা পৌঁছে দেওয়ার মজুরি। কুরতুবী, মুয়াসসার আর সা'দী সংক্ষেপে একই কথা বলেন: রিসালাত পৌঁছানোর বিনিময়ে পারিশ্রমিক। তাবারী একে বলেন সাওয়াব ও ইওয়াদ, প্রতিদান ও বিনিময়মূল্য, আর জানিয়ে দেন তা আসত কোথা থেকে: তাদের সম্পদ থেকে। বাগাভী বেছে নেন জু'ল শব্দটি, অর্থাৎ নির্ধারিত ফি। তুমি তাদের কাছে যে দ্বীন নিয়ে এসেছ আর যার দিকে ডেকেছ, তার জন্য।"
          },
          {
            "en": "Maghram is the charge itself. At-Tabari glosses it with ghurm, a debt or liability, and speaks of the ghurm you had made them carry. The Muyassar describes being bound to a gharama, a levy, that you demand of them. Al-Qurtubi writes of al-maghram alladhi tatlubuhum bihi, the charge you press them for. In each gloss the maghram is not a debt they chose to take on. It is a cost placed on them from outside, and the person imagined placing it is the Messenger ﷺ himself.",
            "bn": "মাগরাম হলো সেই দায়টা। তাবারী এর ব্যাখ্যা করেন গুরম শব্দ দিয়ে, অর্থাৎ দেনা বা দায়, আর বলেন সেই দেনার কথা, যা তুমি তাদের বহন করতে দিয়েছ। মুয়াসসারের ভাষায়, তুমি তাদের কাছে যে গারামা বা জরিমানা দাবি করছ, তা মেনে নিতে বাধ্য হওয়া। কুরতুবী লেখেন, যে দায় পরিশোধের জন্য তুমি তাদের তাগাদা দিচ্ছ। প্রতিটি ব্যাখ্যায় মাগরাম এমন দেনা নয়, যা তারা নিজেরা বেছে নিয়েছে। এটা বাইরে থেকে চাপানো খরচ, আর কল্পনায় যিনি তা চাপাচ্ছেন, তিনি স্বয়ং রাসূল ﷺ।"
          },
          {
            "en": "Muthqalun, the verse's last word, means loaded down, made heavy. The glosses stay close to the image of weight and strain. Al-Qurtubi pairs it with a near synonym, muthqalun mujhadun, weighed down and worn out. The Muyassar places them fi juhdin wa mashaqqa, in exhaustion and hardship. Ibn Kathir says the thing yuthqiluhum wa yashuqqu 'alayhim, weighs on them and is hard for them. Between ajr at the start and muthqalun at the end, the seven Arabic words hold a whole picture: a price, and the load it would make.",
            "bn": "আয়াতের শেষ শব্দ মুসকালূন, অর্থাৎ বোঝাই করা, ভারী করে দেওয়া। ব্যাখ্যাগুলো ভার আর কষ্টের ছবির কাছাকাছিই থাকে। কুরতুবী এর পাশে কাছাকাছি অর্থের আরেকটি শব্দ বসান: মুসকালূন মুজহাদূন, ভারাক্রান্ত আর ক্লান্ত। মুয়াসসার তাদের দেখায় কষ্ট আর দুর্ভোগের মধ্যে। ইবন কাসীর বলেন, জিনিসটা তাদের ওপর ভারী হয়ে চাপে আর তাদের জন্য কঠিন হয়ে দাঁড়ায়। শুরুতে আজর আর শেষে মুসকালূন, এর মাঝে আয়াতের সাতটি আরবি শব্দে পুরো একটা ছবি ধরা আছে: একটা দাম, আর সেই দাম যে বোঝা তৈরি করত।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Debt Would Do",
          "bn": "দেনা থাকলে কী ঘটত"
        },
        "p": [
          {
            "en": "On what the imagined debt would do to them, the commentators lean different ways. At-Tabari makes it the barrier to answering: weighed down, they would be unable to accept what you call them to. He brings two early readings with their chains. Qatada: have you asked these people for a wage that exhausts them, so that they cannot accept Islam? Ibn Zayd: did you ask them for a wage for this, so that what is sought to be taken from them has weighed them down?",
            "bn": "কল্পিত দেনা তাদের কী করত, এ প্রশ্নে তাফসীরকারদের ঝোঁক ভিন্ন দিকে। তাবারী একে বানান সাড়া দেওয়ার পথের বাধা: ভারে নুয়ে পড়ে তারা তোমার দাওয়াত কবুল করতে পারত না। তিনি সনদসহ প্রথম যুগের দুটি ব্যাখ্যা আনেন। কাতাদা বলেন, তুমি কি এই লোকদের কাছে এমন পারিশ্রমিক চেয়েছ, যা তাদের নিঃশেষ করে দেয়, ফলে তারা ইসলাম গ্রহণ করতে পারে না? ইবন যায়দ বলেন, তুমি কি এর জন্য তাদের কাছে পারিশ্রমিক চেয়েছ, ফলে তাদের কাছ থেকে যা আদায় করতে চাওয়া হচ্ছে, তা তাদের ভারাক্রান্ত করেছে?"
          },
          {
            "en": "Al-Baghawi keeps to Qatada's line: that charge you ask of them weighed on them, fa-mana'ahum min dhalika 'an al-islam, and so kept them back from Islam. Al-Qurtubi stops at the strain itself: weighed down and worn out by what you have burdened them with. The Muyassar likewise speaks of exhaustion and hardship from a levy demanded of them. In this group the debt stands where the obstacle would stand, between the hearers and their answer, and the verse's denial clears that space.",
            "bn": "বাগাভী কাতাদার পথেই থাকেন: তুমি তাদের কাছে যে দায় চাইছ, তা তাদের ওপর ভারী হয়ে চেপেছে, আর এ কারণেই তা তাদের ইসলাম থেকে আটকে রেখেছে। কুরতুবী থেমে যান কষ্টটুকুতেই: তুমি তাদের ওপর যা চাপিয়েছ, তার ভারে তারা ভারাক্রান্ত ও ক্লান্ত। মুয়াসসারও বলে দাবি করা জরিমানার কারণে কষ্ট আর দুর্ভোগের কথা। এই দলের ব্যাখ্যায় দেনা দাঁড়িয়ে আছে বাধার জায়গায়, শ্রোতা আর তাদের জবাবের মাঝখানে। আয়াতের অস্বীকৃতি সেই জায়গাটা খালি করে দেয়।"
          },
          {
            "en": "Ibn Kathir moves the weight onto the people themselves: fa-hum min adna shay'in yatabarramun minhu, they grow irritated at the least thing, and it weighs on them and is hard for them. His abridged English commentary puts it as complaining of the least bothersome thing. The emphasis has shifted from the size of the imagined charge to the temper of those who would carry it: even a little would be too much. The commentaries do not argue with each other here; they weigh the same words from different sides.",
            "bn": "ইবন কাসীর ভারটা সরিয়ে আনেন মানুষগুলোর ওপর: সামান্যতম জিনিসেও তারা বিরক্ত হয়, তা তাদের ওপর ভারী হয়ে চাপে আর কঠিন লাগে। তাঁর সংক্ষিপ্ত ইংরেজি তাফসীরে কথাটা এসেছে এভাবে: সবচেয়ে ছোট ঝামেলা নিয়েও অভিযোগ করা। জোরটা তাই সরে গেছে কল্পিত দাবির আকার থেকে, যারা তা বহন করত তাদের মেজাজের দিকে। তাদের কাছে অল্পও বেশি মনে হতো। তাফসীরগুলো এখানে একে অন্যের সঙ্গে তর্ক করে না। একই শব্দগুলোকে তারা মাপে ভিন্ন ভিন্ন দিক থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Giving Rather Than Taking",
          "bn": "নেওয়া নয়, বরং দেওয়া"
        },
        "p": [
          {
            "en": "As-Sa'di alone carries the denial into its opposite. After laysa al-amru kadhalik he writes: bal anta al-harisu 'ala ta'limihim, tabarru'an min ghayri shay', rather, you are the one eager to teach them, as a free gift, for nothing. Then he goes further than the verse's words: you spend abundant wealth on them, al-amwal al-jazila, for their accepting your message and answering your call. In his reading the Messenger ﷺ was not only free of any fee. The payments ran the other way.",
            "bn": "অস্বীকৃতিকে তার উল্টো দিকে নিয়ে যান একমাত্র সা'দী। 'ব্যাপারটা এমন নয়' বলার পর তিনি লেখেন: বরং তুমিই তাদের শেখানোর জন্য ব্যাকুল, স্বেচ্ছায়, কোনো কিছুর বিনিময় ছাড়া। তারপর তিনি আয়াতের শব্দের চেয়ে আরও এগিয়ে যান: তোমার বার্তা গ্রহণ আর তোমার ডাকে সাড়া দেওয়ার জন্য তুমি তাদের পেছনে বিপুল সম্পদ খরচ করো। তাঁর পাঠে রাসূল ﷺ শুধু পারিশ্রমিকমুক্তই ছিলেন না। টাকার স্রোত বইত উল্টো দিকে।"
          },
          {
            "en": "His last clause names a group: wa tu'ti al-mu'allafata qulubuhum, and you give to those whose hearts are being won over. The phrase is the Qur'an's own, from 9:60, where those whose hearts are to be brought together stand among the recipients of zakat. As-Sa'di does not cite that verse; the words simply match. None of the other seven commentaries makes this point. They stop at the denial, and the reverse picture, of a Messenger who gave to the very people he called, is his addition.",
            "bn": "তাঁর শেষ বাক্যাংশে একটি দলের নাম আছে: আর তুমি দাও তাদের, যাদের মন জয় করার চেষ্টা চলছে, আল-মুআল্লাফাতু কুলূবুহুম। শব্দগুচ্ছটি কুরআনেরই, ৯:৬০ আয়াতের। সেখানে যাদের মন জোড়া লাগানো উদ্দেশ্য, তারা যাকাতের হকদারদের তালিকায় আছে। সা'দী আয়াতটির উল্লেখ করেন না, শব্দগুলো শুধু মিলে যায়। বাকি সাতটি তাফসীরের কোনোটিই এ কথা বলে না। তারা অস্বীকৃতিতেই থামে। যে রাসূল ﷺ যাদের ডাকতেন তাদেরই দিতেন, এই উল্টো ছবিটা সা'দীর সংযোজন।"
          }
        ]
      },
      {
        "h": {
          "en": "Heard Again in al-Qalam",
          "bn": "সূরা কলমে আবার শোনা"
        },
        "p": [
          {
            "en": "These seven words return unchanged as 68:46, in Surah al-Qalam, and the verse that follows here, 52:41, returns as 68:47. In both places, then, the question of a wage is followed by the question of the Unseen: or do they have the Unseen, so that they write it down? Here at-Tur goes on from there to 52:42, on a plot that turns back on those who plot. Those verses have their own reading; this article only notes where the wage question stands, between a claim about Allah and a claim about the Unseen.",
            "bn": "এই সাতটি শব্দ হুবহু ফিরে আসে সূরা কলমের ৬৮:৪৬ আয়াতে, আর এর পরের আয়াত ৫২:৪১ ফিরে আসে ৬৮:৪৭ হিসেবে। দুই জায়গাতেই তাই পারিশ্রমিকের প্রশ্নের পরে আসে গায়েবের প্রশ্ন: নাকি গায়েবের জ্ঞান তাদের কাছে আছে, আর তারা তা লিখে রাখছে? সূরা তূর সেখান থেকে এগিয়ে যায় ৫২:৪২ আয়াতে, যেখানে চক্রান্তকারীরা নিজেরাই চক্রান্তের ফাঁদে পড়ে। সে আয়াতগুলোর আলোচনা আলাদা। এ লেখা শুধু দেখিয়ে রাখে, পারিশ্রমিকের প্রশ্নটা কোথায় দাঁড়িয়ে: আল্লাহ সম্পর্কে এক দাবি আর গায়েব সম্পর্কে আরেক দাবির মাঝখানে।"
          },
          {
            "en": "The disclaimer itself is a refrain across the Qur'an, though the commentaries on this verse do not gather it. Nuh (AS) tells his people in 26:109: wa ma as'alukum 'alayhi min ajr, in ajriya illa 'ala rabbi al-'alamin, I ask you no payment for it; my payment is only from the Lord of the worlds. The man who came running in 36:21 urges his town to follow those who ask no payment of you. In those verses a messenger or his supporter makes the claim. Here Allah puts it as a question, for the deniers to answer.",
            "bn": "পারিশ্রমিক না চাওয়ার এ ঘোষণা গোটা কুরআনেই বারবার ফিরে আসে, যদিও এ আয়াতের তাফসীরগুলো সেগুলো একসঙ্গে জড়ো করে না। ২৬:১০৯ আয়াতে নূহ (আঃ) তাঁর কওমকে বলেন: এর জন্য আমি তোমাদের কাছে কোনো প্রতিদান চাই না, আমার প্রতিদান তো কেবল বিশ্বজগতের রবের কাছে। ৩৬:২১ আয়াতে ছুটে আসা লোকটি তার জনপদকে বলে, যারা তোমাদের কাছে কোনো প্রতিদান চায় না, তাদের অনুসরণ করো। সেসব আয়াতে দাবিটা করেন কোনো রাসূল বা তাঁর সমর্থক। এখানে আল্লাহ সেটাকে রাখেন প্রশ্ন হিসেবে, যার জবাব দেবে অস্বীকারকারীরা।"
          }
        ]
      },
      {
        "h": {
          "en": "No Narration, No Licence",
          "bn": "বর্ণনাও নেই, অনুমতিও নেই"
        },
        "p": [
          {
            "en": "None of the eight commentary texts consulted for this verse attaches a hadith to it, and none gives an occasion of revelation, so neither is offered here. Ibn Kathir's abridged commentary does carry a narration in this passage, but it concerns 52:35 to 52:37 and stays with those verses. Ma'arif al-Qur'an's grouped notes for the stretch hold two footnotes, on 52:38 and on 52:44, and nothing on the wage. What the verse gives is its own wording and the commentators' short glosses, and that is what this article reads.",
            "bn": "এ আয়াতের জন্য দেখা আটটি তাফসীর-পাঠের কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করে না, কোনোটিই শানে নুযূলও উল্লেখ করে না। তাই এখানে এর কোনোটিই আনা হয়নি। ইবন কাসীরের সংক্ষিপ্ত তাফসীরে এই অংশে একটি বর্ণনা আছে ঠিকই, তবে তা ৫২:৩৫ থেকে ৫২:৩৭ আয়াতের, আর সেখানেই থাকে। এ অংশের জন্য মাআরিফুল কুরআনের একত্রিত টীকায় আছে দুটি পাদটীকা, ৫২:৩৮ আর ৫২:৪৪ আয়াতের ওপর। পারিশ্রমিক নিয়ে সেখানে কিছু নেই। আয়াত নিজে দেয় তার শব্দগুলো আর তাফসীরকারদের ছোট ব্যাখ্যা, এ লেখা সেটুকুই পড়ে।"
          },
          {
            "en": "At-Tabari names the people asked about: these associates to whom We sent you. They were the people of Makkah who rejected the Messenger ﷺ. The verse describes their refusal and the excuse it did not have, and it licenses nothing against any living person or community. Nor does it settle whether a teacher or an imam may be paid today. None of the commentaries consulted draws any such ruling from it, and this article draws none; that question belongs to the books of law and their own evidence.",
            "bn": "যাদের নিয়ে প্রশ্ন, তাবারী তাদের পরিচয় দেন: যে মুশরিকদের কাছে আমি তোমাকে পাঠিয়েছি। তারা ছিল মক্কার সেই লোকেরা, যারা রাসূল ﷺ-কে প্রত্যাখ্যান করেছিল। আয়াতটি বর্ণনা করে তাদের অস্বীকার আর সেই অজুহাত, যা তাদের হাতে ছিল না। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। আজ শিক্ষক বা ইমাম বেতন নিতে পারবেন কি না, সে প্রশ্নেরও মীমাংসা এ আয়াত করে না। দেখা তাফসীরগুলোর কোনোটিই এ থেকে এমন বিধান বের করে না, এ লেখাও করে না। সে প্রশ্নের জায়গা ফিকহের কিতাব, তার নিজস্ব দলিলসহ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Cost We Picture",
          "bn": "যে দাম আমরা মনে মনে আঁকি"
        },
        "p": [
          {
            "en": "The verse clears the stage of one excuse so that the real reason has to show itself. The same move works on a reader. Most of us know some good we keep putting off, and most of us have a price ready to explain the delay: it would cost too much time, too much comfort, too much of what people think of us. The question is worth putting to ourselves in the verse's own form. Has anyone actually sent me that bill, or did I write it myself?",
            "bn": "আয়াতটি মঞ্চ থেকে একটা অজুহাত সরিয়ে দেয়, যাতে আসল কারণটা সামনে আসতে বাধ্য হয়। পাঠকের বেলায়ও একই কৌশল খাটে। আমরা অনেকেই এমন কোনো ভালো কাজ জানি, যা বারবার পিছিয়ে দিচ্ছি। আর দেরির ব্যাখ্যায় একটা দামও তৈরি রাখি: অনেক সময় লাগবে, আরাম যাবে, লোকে কী ভাববে। প্রশ্নটা নিজেকে করা যায় আয়াতের ভঙ্গিতেই। এই বিল কি সত্যিই কেউ আমার কাছে পাঠিয়েছে, নাকি আমি নিজেই লিখে নিয়েছি?"
          },
          {
            "en": "Ibn Kathir's gloss holds up a mirror of its own. People who grow irritated at the least thing feel every small demand as a heavy debt. A believer can test himself against that sentence: is the weight I feel in what Allah asks of me, or in my own reluctance? Often the demand is lighter than the complaint makes it sound. Naming that honestly is the first step to setting the load down, and the verse's question invites exactly that honesty.",
            "bn": "ইবন কাসীরের ব্যাখ্যা নিজেই একটা আয়না তুলে ধরে। যারা সামান্যতেই বিরক্ত হয়, তাদের কাছে প্রতিটি ছোট দাবিও ভারী দেনার মতো লাগে। একজন মুমিন এই বাক্যের সামনে নিজেকে যাচাই করতে পারেন: যে ভার আমি টের পাই, তা কি আল্লাহ আমার কাছে যা চান তার মধ্যে, নাকি আমার নিজের অনিচ্ছার মধ্যে? প্রায়ই দাবিটা অভিযোগের চেয়ে অনেক হালকা। এটুকু সৎভাবে স্বীকার করাই বোঝা নামানোর প্রথম ধাপ, আর আয়াতের প্রশ্ন ঠিক এই সততার দিকেই ডাকে।"
          },
          {
            "en": "As-Sa'di's addition speaks to anyone who calls others to good. The Messenger ﷺ, in his reading, gave to those he invited and asked nothing back. That is a description of the Prophet's way, not a ruling for every case, but it sets a direction. Whoever invites another person to Allah can ask whether the invitation arrives with a hidden bill attached: a favour to be repaid, a following to be built. Better still, they can look for something to give.",
            "bn": "সা'দীর সংযোজন কথা বলে তাদের সঙ্গে, যারা অন্যকে ভালোর দিকে ডাকেন। তাঁর পাঠে রাসূল ﷺ যাদের ডাকতেন, তাদের দিতেন, বিনিময়ে কিছু চাইতেন না। এটা নবীর পথের বর্ণনা, সব ক্ষেত্রের জন্য কোনো বিধান নয়, তবে একটা দিক দেখিয়ে দেয়। যে কাউকে আল্লাহর দিকে ডাকে, সে নিজেকে জিজ্ঞেস করতে পারে, আমার দাওয়াতের সঙ্গে কি কোনো লুকানো বিল জুড়ে আছে? শোধ করার মতো কোনো অনুগ্রহ, কিংবা নিজের অনুসারী বাড়ানোর হিসাব? আরও ভালো হয়, যদি সে দেওয়ার মতো কিছু খুঁজে নেয়।"
          }
        ]
      }
    ]
  },
  "52:41": {
    "sections": [
      {
        "h": {
          "en": "Neither Treasuries nor the Unseen",
          "bn": "ভান্ডারও নয়, গায়েবও নয়"
        },
        "p": [
          {
            "en": "Am 'indahumu l-ghaybu fa-hum yaktubun: or is the Unseen with them, so that they write? Five Arabic words make the whole verse, the thirteenth question in the run that the reflection on 52:39 counts as fifteen. The question before it asked about a payment the Messenger ﷺ never sought (52:40). Now money is left behind and the subject is knowledge. The people who dismissed his news of the next life spoke as if they knew better. The verse asks what they were reading from.",
            "bn": "আম ইনদাহুমুল গাইবু ফাহুম ইয়াকতুবুন: নাকি গায়েব তাদের কাছে আছে, তাই তারা লিখছে? পাঁচটি আরবি শব্দেই পুরো আয়াত। ৫২:৩৯ আয়াতের লেখায় যে পনেরোটি প্রশ্ন গোনা হয়েছে, এটি তার তেরো নম্বর। আগের প্রশ্নটা ছিল এমন এক পারিশ্রমিক নিয়ে, যা রাসূল ﷺ কখনো চাননি (৫২:৪০)। এবার টাকাপয়সার কথা শেষ, প্রশ্ন জ্ঞান নিয়ে। পরকালের যে খবর তিনি আনলেন, যারা তা উড়িয়ে দিল, তাদের কথার ভঙ্গিতে মনে হতো তারাই বেশি জানে। আয়াত জানতে চায়, তারা পড়ছে কোথা থেকে।"
          },
          {
            "en": "The word 'indahum, with them, was heard a few lines earlier. In 52:37 it was am 'indahum khaza'inu rabbika, are the treasuries of your Lord with them? Now it is the Unseen. Both stand together in 6:50, where the Prophet ﷺ himself is told to say that he claims neither the treasuries of Allah nor knowledge of the unseen, and follows only what is revealed to him. Setting the verses side by side is our own step. What he was told to disclaim, his deniers are asked whether they hold.",
            "bn": "ইনদাহুম, মানে তাদের কাছে। শব্দটা কয়েক আয়াত আগেই একবার কানে এসেছে। ৫২:৩৭ আয়াতে প্রশ্ন ছিল, আম ইনদাহুম খাযাইনু রাব্বিকা, তোমার রবের ভান্ডারগুলো কি তাদের কাছে? এবার সেই জায়গায় এল গায়েব। ৬:৫০ আয়াতেও এ দুটো জিনিস পাশাপাশি আছে। সেখানে স্বয়ং নবী ﷺ-কে বলতে বলা হয়েছে, আল্লাহর ভান্ডার তাঁর কাছে আছে এমন দাবি তিনি করেন না, গায়েব জানেন এমন দাবিও না, তিনি চলেন শুধু তাঁর কাছে আসা ওহী মেনে। আয়াতগুলো পাশাপাশি রাখার কাজটা আমাদের। যে দাবি তাঁকে করতে মানা করা হলো, তাঁর অস্বীকারকারীদের জিজ্ঞেস করা হচ্ছে সে জিনিস তাদের হাতে আছে কি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Hidden From Whom?",
          "bn": "কার কাছে গোপন?"
        },
        "p": [
          {
            "en": "The commentators fill in the word al-ghayb in different ways. The broadest reading treats it as hidden knowledge in general. At-Tabari paraphrases: do they have knowledge of the unseen, so that they write it down for people, inform them of whatever they wish and tell them whatever they want? The Muyassar says nearly the same: they write it for people and tell them of it. Al-Qurtubi opens with this reading too, in half a line: they write for people what they wanted of the knowledge of hidden things.",
            "bn": "আল-গাইব বলতে এখানে কী বোঝানো হচ্ছে, তাফসীরকারেরা তা নানাভাবে বলেছেন। সবচেয়ে চওড়া ব্যাখ্যায় এটা সাধারণভাবে গায়েবের জ্ঞান। তাবারী আয়াতটা খুলে বলেন এভাবে: তাদের কাছে কি গায়েবের জ্ঞান আছে, আর তারা মানুষের জন্য তা লিখে দিচ্ছে, যা খুশি জানাচ্ছে, যা ইচ্ছা খবর দিচ্ছে? মুয়াসসারের কথাও প্রায় একই: তারা মানুষের জন্য তা লেখে আর তাদের জানায়। কুরতুবীও শুরু করেন এ ব্যাখ্যা দিয়ে, আধা লাইনে: গায়েবের জ্ঞান থেকে যা তারা চেয়েছে, মানুষের জন্য তা-ই লেখে।"
          },
          {
            "en": "The second reading is narrower. Al-Baghawi puts it first, and al-Qurtubi records it with the words it is said. Here the Unseen is what is absent from them, or, in al-Qurtubi's wording, from people: do they know it, so that they have found what the Messenger ﷺ tells them of the Resurrection to be false? Al-Qurtubi's version adds the Garden and the Fire. On this view the question is aimed at a denial. To declare that something hidden is not there, a person would first need to have seen into the hidden.",
            "bn": "দ্বিতীয় ব্যাখ্যাটা আরও নির্দিষ্ট। বাগাভী এটাকেই আগে রাখেন, আর কুরতুবী আনেন 'বলা হয়েছে' বলে। এখানে গায়েব মানে যা তাদের চোখের আড়ালে, কুরতুবীর ভাষায় যা মানুষের আড়ালে। তারা কি তা জেনে ফেলেছে, আর জেনে বুঝেছে যে কিয়ামত নিয়ে রাসূল ﷺ-এর দেওয়া খবর মিথ্যা? কুরতুবীর বর্ণনায় জান্নাত আর জাহান্নামের কথাও আছে। এভাবে পড়লে প্রশ্নের নিশানা তাদের অস্বীকার। আড়ালের কোনো কিছু নেই, এ কথা জোর দিয়ে বলতে হলে আগে তো আড়ালের ওপারটা দেখে আসতে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Date Nobody Had",
          "bn": "যে তারিখ কারও জানা ছিল না"
        },
        "p": [
          {
            "en": "Qatada hears the verse as a reply. In 52:30 the deniers had said of the Prophet ﷺ: a poet, for whom we await rayb al-manun, the blow of fate. Al-Baghawi reports Qatada's words: this is an answer to that saying of theirs; do they have knowledge of the Unseen, so that they know Muhammad ﷺ will die before them? In al-Qurtubi's wording the question is when he will die, or what his affair will come to.",
            "bn": "কাতাদা আয়াতটিকে শোনেন একটা জবাব হিসেবে। ৫২:৩০ আয়াতে অস্বীকারকারীরা নবী ﷺ সম্পর্কে বলেছিল, তিনি কবি, আমরা তাঁর জন্য রাইবাল মানূন, অর্থাৎ কালের আঘাতের অপেক্ষায় আছি। বাগাভী কাতাদার কথা আনেন: এ আয়াত তাদের সেই কথার উত্তর। তাদের কাছে কি গায়েবের জ্ঞান আছে, যাতে তারা জেনে গেছে যে মুহাম্মাদ ﷺ তাদের আগে মারা যাবেন? কুরতুবীর বর্ণনায় প্রশ্নটা হলো, তিনি কবে মারা যাবেন, কিংবা তাঁর ব্যাপারটা শেষে কোথায় গিয়ে দাঁড়াবে।"
          },
          {
            "en": "Either way, the wait they had announced rested on something they had no means of knowing. The surah has already given one reply, in 52:31, where he is told to say that he too is waiting, and the reflection on that verse follows it. On Qatada's reading, 52:41 adds another. It makes no claim about how long he will live. It asks the people counting on his end how they learned what they were counting on.",
            "bn": "যেভাবেই পড়ি, যে অপেক্ষার কথা তারা ঘোষণা করেছিল, তার ভিত্তি এমন কিছু, যা জানার কোনো উপায় তাদের ছিল না। সূরায় এর একটা জবাব আগেই এসেছে, ৫২:৩১ আয়াতে। সেখানে তাঁকে বলতে বলা হয়েছে, আমিও অপেক্ষায় আছি। সে আয়াতের লেখায় এ নিয়ে কথা হয়েছে। কাতাদার ব্যাখ্যা ধরলে ৫২:৪১ আরেকটা জবাব যোগ করে। তিনি কত দিন বাঁচবেন, আয়াত তা বলে না। যারা তাঁর শেষের আশায় দিন গুনছে, তাদের শুধু জিজ্ঞেস করে, যার ভরসায় গুনছ, তা জানলে কী করে?"
          }
        ]
      },
      {
        "h": {
          "en": "Copying From the Tablet",
          "bn": "লাওহে মাহফূয দেখে লেখা"
        },
        "p": [
          {
            "en": "Ibn 'Abbas names the hidden thing. Both al-Qurtubi and al-Baghawi carry his reading: do they have al-Lawh al-Mahfuz, the Preserved Tablet, so that they write down what is in it and inform people of it? Neither gives a chain for it in the passage read here. The Unseen is now a written record, and the verb yaktubun fits it closely, since one writing would be copied out from another. A reading of his on 19:78 also names the Tablet, about a single man's boast, and the reflection on that verse relates it.",
            "bn": "গায়েব জিনিসটা কী, ইবন আব্বাস তার নামই বলে দেন। কুরতুবী আর বাগাভী দুজনেই তাঁর ব্যাখ্যাটা এনেছেন: তাদের কাছে কি লাওহে মাহফূয আছে, আর তারা তাতে যা আছে তা লিখে নিয়ে মানুষকে জানাচ্ছে? এখানে পড়া অংশে দুজনের কেউই এর সনদ দেননি। গায়েব এবার লিখিত এক দলিল। ইয়াকতুবুন ক্রিয়াটাও এর সঙ্গে ভালো মেলে, কারণ তখন এক লেখা দেখে আরেক লেখা তোলা হচ্ছে। ১৯:৭৮ আয়াতেও একজন লোকের বড়াই প্রসঙ্গে তাঁর এমন এক ব্যাখ্যায় লাওহে মাহফূযের কথা আসে। সে আয়াতের লেখায় তা বলা হয়েছে।"
          },
          {
            "en": "These four readings of the Unseen need not be merged: hidden knowledge at large, the news of the Resurrection, the Prophet's ﷺ death, the Tablet. Al-Qurtubi sets all four down in a row and al-Baghawi gives three of them, and neither says which he prefers. What they share is the shape of the question. Each supposes a source that would have to be in these people's hands before their words could carry weight.",
            "bn": "গায়েবের এ চার ব্যাখ্যাকে মিলিয়ে এক করার দরকার নেই: সাধারণভাবে গায়েবের জ্ঞান, কিয়ামতের খবর, নবী ﷺ-এর মৃত্যু, আর লাওহে মাহফূয। কুরতুবী চারটিই পরপর লিখে যান, বাগাভী দেন তিনটি। কোনটি তাঁদের পছন্দ, দুজনের কেউই তা বলেন না। মিল আছে প্রশ্নের গড়নে। প্রতিটি ব্যাখ্যাই এমন এক উৎসের কথা ধরে নেয়, যা হাতে থাকলে তবেই এদের কথার ওজন হতো।"
          }
        ]
      },
      {
        "h": {
          "en": "Do They Write or Rule?",
          "bn": "লেখা, নাকি ফয়সালা?"
        },
        "p": [
          {
            "en": "The fifth reading in al-Qurtubi concerns the verb. In at-Tabari, the Muyassar, Ibn 'Abbas's reading and al-Qurtubi's opening gloss, yaktubun is writing in the ordinary sense: writing for people, or writing and then telling them. From al-Qutabi, al-Qurtubi reports another sense: yaktubun means yahkumun, they judge, and al-kitab is al-hukm, the judgement. Al-Baghawi gives the same gloss without naming anyone, and places it before Ibn 'Abbas's reading. With that verb the question changes: is the Unseen with them, so that they hand down judgements on the strength of it?",
            "bn": "কুরতুবীর পঞ্চম ব্যাখ্যাটা ক্রিয়াপদ নিয়ে। তাবারী, মুয়াসসার, ইবন আব্বাসের ব্যাখ্যা আর কুরতুবীর শুরুর কথায় ইয়াকতুবুন সাধারণ অর্থেই লেখা: মানুষের জন্য লেখা, কিংবা লিখে মানুষকে জানানো। কুরতুবী আরেকটা অর্থ আনেন কুতাবীর কাছ থেকে: ইয়াকতুবুন মানে ইয়াহকুমূন, তারা ফয়সালা দেয়, আর কিতাব মানে হুকুম। বাগাভীও একই অর্থ দেন, তবে কারও নাম নেন না, আর এটাকে রাখেন ইবন আব্বাসের ব্যাখ্যার আগে। ক্রিয়াটা এভাবে ধরলে প্রশ্নও বদলে যায়: গায়েব কি তাদের কাছে আছে, যার জোরে তারা রায় দিচ্ছে?"
          },
          {
            "en": "The gloss comes with a verse to support it, kataba rabbukum 'ala nafsihi r-rahma, your Lord has written mercy upon Himself (6:54), where al-Qurtubi's text explains kataba as hakama, He decreed. The reflection on 6:54 takes up that verse for its own sake. Here it serves as evidence about a word: in the Qur'an, to write can mean to lay down a decision.",
            "bn": "এ অর্থের পক্ষে একটা আয়াতও আনা হয়েছে: কাতাবা রাব্বুকুম আলা নাফসিহির রাহমাহ, তোমাদের রব নিজের উপর রহমত লিখে নিয়েছেন (৬:৫৪)। কুরতুবীর পাঠে এখানে কাতাবা মানে হাকামা, তিনি ফয়সালা করেছেন। ৬:৫৪ আয়াতের নিজের আলোচনা তার আলাদা লেখায় আছে। এখানে সেটা এসেছে একটা শব্দের সাক্ষী হয়ে: কুরআনে লেখা মানে সিদ্ধান্ত চূড়ান্ত করাও হতে পারে।"
          },
          {
            "en": "Both commentators add a saying of the Prophet ﷺ, which al-Baghawi says was spoken to two men who had brought him a dispute: he would judge between them by the Book of Allah, that is, they explain, by Allah's judgement. They word it differently and name no collection. Al-Bukhari (6633) has it, with the same phrase bi-kitabi Llah, from Abu Hurayra and Zayd ibn Khalid (RA). There it opens his ruling in a case of its own, which has nothing to do with this verse and is not told here. It is cited only to show what kitab can mean.",
            "bn": "দুই তাফসীরকারই নবী ﷺ-এর একটি কথা যোগ করেন। বাগাভী বলেন, কথাটা তিনি বলেছিলেন এমন দুজনকে, যারা তাঁর কাছে বিবাদ নিয়ে এসেছিল: তিনি আল্লাহর কিতাব দিয়ে তাদের মধ্যে ফয়সালা করবেন। তাঁদের ব্যাখ্যায় এর মানে আল্লাহর হুকুম দিয়ে। দুজনের শব্দ এক নয়, কোনো হাদীসগ্রন্থের নামও তাঁরা বলেননি। কথাটা বুখারীতে আছে (৬৬৩৩), একই বি-কিতাবিল্লাহ শব্দে, আবূ হুরায়রা ও যায়দ ইবন খালিদ (রাঃ) থেকে। সেখানে এটা আলাদা এক মামলায় তাঁর রায়ের শুরুর কথা। সে মামলার সঙ্গে এ আয়াতের কোনো সম্পর্ক নেই, তাই এখানে তা বলা হলো না। কিতাব শব্দের অর্থ দেখাতেই কেবল এর উল্লেখ।"
          }
        ]
      },
      {
        "h": {
          "en": "Same Words, Another Surah",
          "bn": "একই শব্দ, আরেক সূরা"
        },
        "p": [
          {
            "en": "These five words return unchanged in 68:47, again straight after the question about payment, as the reflection on 52:40 notes. Ibn Kathir joins the two places: at 68:47 he says the explanation has already been given in Surah at-Tur. At-Tabari does not simply repeat himself. At 52:41 he spoke only of knowledge of the unseen. At 68:47 he asks whether they have the Preserved Tablet, in which is the news of what is to be, so that they write from it what is in it and argue with the Prophet ﷺ by it. What comes from Ibn 'Abbas in our passage is at-Tabari's own paraphrase there.",
            "bn": "এ পাঁচটি শব্দ হুবহু ফিরে আসে ৬৮:৪৭ আয়াতে, সেখানেও ঠিক পারিশ্রমিকের প্রশ্নের পরে। ৫২:৪০ আয়াতের লেখায় এ কথা এসেছে। ইবন কাসীর দুই জায়গাকে জোড়েন: ৬৮:৪৭ আয়াতে তিনি বলেন, এর তাফসীর সূরা তূরে গেছে। তাবারী কিন্তু হুবহু একই কথা বলেন না। ৫২:৪১ আয়াতে তিনি বলেছিলেন শুধু গায়েবের জ্ঞানের কথা। ৬৮:৪৭ আয়াতে তাঁর প্রশ্ন, তাদের কাছে কি লাওহে মাহফূয আছে, যাতে যা ঘটবে তার খবর লেখা, আর তারা সেখান থেকে লিখে নিয়ে তা দিয়ে নবী ﷺ-এর সঙ্গে তর্ক করছে? আমাদের আয়াতে যে ব্যাখ্যা আসে ইবন আব্বাস থেকে, ওখানে সেটাই তাবারীর নিজের ভাষ্য।"
          },
          {
            "en": "What they would be writing also becomes more specific there. The Muyassar, which at 52:41 has them writing the Unseen for people, at 68:47 has them writing from it what they judge in their own favour: that they stand higher with Allah than those who believe in Him. That line holds both senses weighed above, writing and judging. Al-Qurtubi there relays from Ibn 'Abbas that they write that they are better than you and will not be punished, and adds an unnamed view in which they judge for themselves as they please. These remain comments on al-Qalam, and none is carried back into at-Tur here.",
            "bn": "তারা কী লিখছে, সেটাও ওখানে আরও নির্দিষ্ট হয়। মুয়াসসারে ৫২:৪১ আয়াতে তারা গায়েব লিখছে মানুষের জন্য। ৬৮:৪৭ আয়াতে তারা সেখান থেকে লিখছে নিজেদের পক্ষে দেওয়া রায়: আল্লাহর কাছে তাদের মর্যাদা ঈমানদারদের চেয়ে উঁচু। উপরে যে দুই অর্থের কথা হলো, লেখা আর ফয়সালা, এ লাইনে দুটোই আছে। কুরতুবী সেখানে ইবন আব্বাস থেকে আনেন, তারা লেখে যে তারা তোমাদের চেয়ে ভালো আর তাদের কোনো শাস্তি হবে না। সঙ্গে নাম না নিয়ে আরেকটা মত যোগ করেন: তারা নিজেদের জন্য ইচ্ছামতো ফয়সালা করে নেয়। এগুলো সূরা কলমের আয়াতেরই ব্যাখ্যা, সূরা তূরের উপর এখানে বসানো হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Knows, Who Was Told",
          "bn": "কে জানেন, কাকে জানানো হলো"
        },
        "p": [
          {
            "en": "The question comes without a reply, and two commentators write one in. Ibn Kathir: the matter is not so, for no one among the people of the heavens and the earth knows the Unseen except Allah. The Muyassar says the same in almost the same words. The sentence is close to 27:65, where the Prophet ﷺ is told to say it, though neither of them cites that verse here.",
            "bn": "প্রশ্নটা আসে উত্তর ছাড়াই। উত্তরটা লিখে দেন দুই তাফসীরকার। ইবন কাসীর বলেন, ব্যাপারটা এমন নয়, কারণ আসমান ও যমীনের বাসিন্দাদের কেউ গায়েব জানে না, আল্লাহ ছাড়া। মুয়াসসারেও প্রায় একই ভাষায় একই কথা। বাক্যটা ২৭:৬৫ আয়াতের খুব কাছাকাছি, যেখানে নবী ﷺ-কে এ কথাই বলতে বলা হয়েছে। তবে এখানে দুজনের কেউ সে আয়াতের উল্লেখ করেন না।"
          },
          {
            "en": "As-Sa'di looks at the other side of the argument. Did they know something of the hidden things, he asks, so that they had looked upon what the Messenger of Allah ﷺ had not, and opposed him on the strength of it? But they were known to be an unlettered people without such knowledge. The greater knowledge lay with the Messenger ﷺ, and Allah informed him of the unseen in a way He granted to nobody else in creation. So what he had of the Unseen was told to him. The reflection on 52:38 takes that point further, with 72:26 and 72:27.",
            "bn": "সা'দী তাকান তর্কের অন্য পক্ষের দিকে। তিনি জিজ্ঞেস করেন, তারা কি গায়েবের কিছু জানত? আল্লাহর রাসূল ﷺ যা দেখেননি, তা কি তারা দেখে ফেলেছিল, আর তার জোরেই তাঁর বিরোধিতা করছিল? অথচ সবার জানা, তারা ছিল নিরক্ষর এক জাতি, এমন কোনো জ্ঞান তাদের ছিল না। জ্ঞানে সবার চেয়ে বড় হলেন রাসূল ﷺ নিজে। আল্লাহ তাঁকে গায়েবের এমন খবর জানিয়েছেন, যা সৃষ্টির আর কাউকে জানাননি। অর্থাৎ গায়েবের যেটুকু তিনি জানতেন, তা তাঁকে জানানো হয়েছিল। ৫২:৩৮ আয়াতের লেখায় ৭২:২৬ ও ৭২:২৭ আয়াতসহ এ নিয়ে আরও কথা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Verse Leaves Alone",
          "bn": "আয়াত যেখানে থেমে যায়"
        },
        "p": [
          {
            "en": "None of the commentaries read here attaches a hadith to this verse as its explanation, reports a separate occasion for it, or draws a ruling on any trade or practice from it, and this article draws none. The people questioned are those who rejected the Messenger ﷺ in this surah, and the verse describes a claim to knowledge that they could not support. It licenses nothing against any living person or community, and it gives nobody the right to announce what another person's end will be, since that too is hidden.",
            "bn": "এখানে পড়া তাফসীরগুলোর কোনোটিই আয়াতটির ব্যাখ্যা হিসেবে কোনো হাদীস আনে না, আলাদা কোনো শানে নুযূলও বলে না। কোনো পেশা বা কাজের বিধানও এ থেকে কেউ বের করেন না, এ লেখাও করে না। যাদের প্রশ্ন করা হচ্ছে, তারা এ সূরার সেই লোকেরা, যারা রাসূল ﷺ-কে প্রত্যাখ্যান করেছিল। আয়াতটি বর্ণনা করে জানার এমন এক দাবি, যার পক্ষে তারা কিছু দেখাতে পারেনি। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। কার শেষ পরিণতি কী হবে, তা ঘোষণা করার অধিকারও এ আয়াত কাউকে দেয় না, কারণ সেটাও গায়েব।"
          }
        ]
      },
      {
        "h": {
          "en": "Lines I Have Already Written",
          "bn": "যে লাইনগুলো আমিই লিখে রেখেছি"
        },
        "p": [
          {
            "en": "Few of us would claim to have seen the Preserved Tablet, but we do write in smaller ways. The reflection on 52:38 asks about the things we announce over others. This verse's verb can be turned on the lines we keep about ourselves: I will never change, this will end badly, after what I did Allah will not accept me. Each is about something hidden, and each can be spoken with the calm of someone copying from a page. Is the Unseen with me, that I am writing this? A sensible plan is different, because it knows that it may be wrong.",
            "bn": "লাওহে মাহফূয দেখে এসেছি, এমন দাবি আমরা কজনই বা করি? তবে ছোট ছোট লেখা আমরাও লিখি। অন্যের ব্যাপারে আমরা যেসব কথা ঘোষণা করে দিই, ৫২:৩৮ আয়াতের লেখায় প্রশ্ন সেগুলো নিয়ে। এ আয়াতের ক্রিয়াটা ফেরানো যায় নিজের নামে লিখে রাখা লাইনগুলোর দিকে: আমি কোনোদিন বদলাব না, এর শেষ ভালো হবে না, যা করেছি তারপর আল্লাহ আমাকে আর কবুল করবেন না। প্রতিটি কথাই গায়েব নিয়ে, অথচ বলা যায় এমন নিশ্চিন্ত গলায়, যেন কোনো পাতা দেখে টুকছি। গায়েব কি আমার কাছে আছে, যে আমি এটা লিখছি? ভেবেচিন্তে করা পরিকল্পনার কথা আলাদা। সে জানে, তার ভুল হতে পারে।"
          },
          {
            "en": "There is relief in the answer too. If no one in the heavens or on the earth knows the Unseen except Allah, then the verdict I dread has not been read by the people who announce it, nor by me. What I need of the hidden world has been told: that I will be raised and asked about what I did, and, in 6:54, that my Lord has written mercy upon Himself. The rest I can leave unwritten. I can put down the pen, ask Him for good, and do what today requires.",
            "bn": "উত্তরটার মধ্যে স্বস্তিও আছে। আসমান-যমীনে আল্লাহ ছাড়া কেউ যদি গায়েব না জানে, তবে যে রায়ের ভয়ে আমি কুঁকড়ে থাকি, তা ঘোষণাকারীরা পড়ে আসেনি, আমিও না। গায়েবের যেটুকু আমার দরকার, তা জানিয়ে দেওয়া হয়েছে: আমাকে আবার ওঠানো হবে, আমার কাজের হিসাব চাওয়া হবে। আর ৬:৫৪ আয়াতে আছে, আমার রব নিজের উপর রহমত লিখে নিয়েছেন। বাকিটা না লিখলেও চলে। কলমটা নামিয়ে রাখি, তাঁর কাছে কল্যাণ চাই, আর আজকের কাজটুকু করি।"
          }
        ]
      }
    ]
  },
  "52:42": {
    "sections": [
      {
        "h": {
          "en": "A Plot After the Questions",
          "bn": "প্রশ্নমালার পরে চক্রান্ত"
        },
        "p": [
          {
            "en": "From 52:35 Surah at-Tur becomes a chain of short questions, each opening with am, or. Were they created from nothing, or are they the creators? Did they make the heavens and the earth? Have they a stairway on which they listen? The chain has already passed the daughters in 52:39, the wage in 52:40 and the unseen in 52:41, which are pointed to here rather than retold. Then come seven Arabic words: am yuriduna kaydan, fa-lladhina kafaru humu l-makidun.",
            "bn": "৫২:৩৫ থেকে সূরা তূর একটানা ছোট ছোট প্রশ্নের সারি হয়ে যায়, প্রতিটির শুরুতে আম, অর্থাৎ নাকি। তারা কি কোনো কিছু ছাড়াই সৃষ্টি হয়েছে, নাকি তারা নিজেরাই স্রষ্টা? আসমান-যমীন কি তারা বানিয়েছে? তাদের কি এমন সিঁড়ি আছে, যাতে উঠে তারা শোনে? এর মধ্যে ৫২:৩৯ আয়াতে কন্যার কথা, ৫২:৪০ আয়াতে পারিশ্রমিকের কথা আর ৫২:৪১ আয়াতে অদৃশ্যের কথা এসে গেছে। সেগুলোর দিকে এখানে শুধু ইঙ্গিত থাকল, আবার বলা হলো না। তারপর আসে আরবির সাতটি শব্দ: আম ইউরীদূনা কাইদান, ফাল্লাযীনা কাফারূ হুমুল মাকীদূন।"
          },
          {
            "en": "The questions before it test claims: to have made themselves, to hold the treasuries, to have a line into heaven. This question asks about intent. Having nothing left to say, do they mean to act instead? At-Tabari renders the opening particle with bal, rather: rather, these associators want, O Muhammad, a plot against you and against Allah's religion. The Muyassar also opens with bal. After it, 52:43 asks whether they have a deity other than Allah; that verse is only pointed to here.",
            "bn": "আগের প্রশ্নগুলো যাচাই করে কিছু দাবি: নিজেরাই নিজেদের বানানো, ধনভান্ডারের মালিকানা, আকাশের সঙ্গে গোপন যোগাযোগ। এই প্রশ্নটা আলাদা, এটা জানতে চায় নিয়ত। বলার মতো আর কিছু না থাকায় তারা কি এবার কিছু করে বসতে চায়? তাবারী শুরুর আম শব্দটিকে খুলে বলেন বাল, অর্থাৎ বরং, দিয়ে: বরং হে মুহাম্মাদ, এই মুশরিকরা তোমার বিরুদ্ধে আর আল্লাহর দ্বীনের বিরুদ্ধে চক্রান্ত করতে চায়। মুয়াসসারও শুরু করে বাল দিয়ে। এর পরের আয়াত ৫২:৪৩ জিজ্ঞেস করে, আল্লাহ ছাড়া তাদের কি অন্য কোনো ইলাহ আছে। সে আয়াতের দিকে এখানে শুধু ইঙ্গিত থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "Wanting a Scheme",
          "bn": "ফন্দি আঁটার বাসনা"
        },
        "p": [
          {
            "en": "The verb is yuriduna, they want or intend, and its object is kaydan, a plot, left indefinite: some scheme, whatever it may be. The verse speaks of what they are after, not of a plan already carried out. Al-Qurtubi and al-Baghawi both gloss kayd with its near neighbour makr, scheming, and the Muyassar does the same, setting the two words side by side: they want makr against the Messenger of Allah and the believers, and their kayd and their makr return upon themselves.",
            "bn": "ক্রিয়াটি ইউরীদূনা, তারা চায় বা ইচ্ছা করে। তার কর্ম কাইদান, চক্রান্ত, অনির্দিষ্ট রূপে: কোনো এক ফন্দি, যেমনই হোক। আয়াতটি বলছে তাদের মনের লক্ষ্যের কথা, কাজ সেরে ফেলা কোনো পরিকল্পনার কথা নয়। কুরতুবী আর বাগাভী দুজনেই কাইদের ব্যাখ্যা দেন কাছাকাছি অর্থের শব্দ মাকর দিয়ে। মুয়াসসারও তাই করে, দুটি শব্দ পাশাপাশি রেখে: তারা আল্লাহর রাসূল আর মুমিনদের বিরুদ্ধে মাকর করতে চায়, আর তাদের কাইদ ও মাকর তাদের নিজেদের উপরই ফিরে আসে।"
          },
          {
            "en": "What the plot was for, the commentators put in different words. Al-Baghawi asks the verse's question with a purpose added: a plot against you, to destroy you? As-Sa'di ties the plot to speech. They want, by their disparaging of you and of what you brought, a scheme by which they would void your religion and spoil your affair. In his reading the means is talk, and the aim is both the man and the message he carried, so that the one cannot be struck without the other.",
            "bn": "চক্রান্তের উদ্দেশ্য কী, তা তাফসীরকারেরা বলেন ভিন্ন ভিন্ন ভাষায়। বাগাভী আয়াতের প্রশ্নটা করেন একটা উদ্দেশ্য জুড়ে দিয়ে: তোমার বিরুদ্ধে চক্রান্ত, তোমাকে ধ্বংস করার জন্য? সা'দী চক্রান্তকে বাঁধেন মুখের কথার সঙ্গে। তাঁর ব্যাখ্যায়, তোমার আর তুমি যা নিয়ে এসেছ তার নিন্দা করে তারা এমন এক ফন্দি চায়, যা দিয়ে তোমার দ্বীনকে বাতিল করবে আর তোমার কাজ পণ্ড করে দেবে। তাঁর পাঠে হাতিয়ার হলো কথা। লক্ষ্য একসঙ্গে মানুষটি আর তাঁর আনা বাণী, একটিকে আঘাত করলে অন্যটিও আঘাত পায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Man, the Message, the Believers",
          "bn": "রাসূল, দ্বীন আর মুমিনরা"
        },
        "p": [
          {
            "en": "Whom the plot targets also shifts from one commentary to the next. At-Tabari names the Prophet ﷺ and the religion of Allah: a plot against you, and against Allah's religion. The Muyassar widens the circle to the Messenger of Allah and the believers. Ibn Kathir, in Arabic and in the abridged English, names the Messenger and his Companions. Read together, they describe one hostility seen from different sides: the person who called, the call he made, and the people who answered it.",
            "bn": "চক্রান্তের লক্ষ্য কে, তাও এক তাফসীর থেকে আরেক তাফসীরে খানিকটা বদলায়। তাবারী নাম করেন নবী ﷺ আর আল্লাহর দ্বীনের: তোমার বিরুদ্ধে আর আল্লাহর দ্বীনের বিরুদ্ধে চক্রান্ত। মুয়াসসার পরিধিটা বাড়িয়ে আনে আল্লাহর রাসূল আর মুমিনদের পর্যন্ত। ইবন কাসীর, আরবিতে এবং সংক্ষিপ্ত ইংরেজি পাঠে, নাম করেন রাসূল আর তাঁর সাহাবিদের। একসঙ্গে পড়লে মনে হয়, একই শত্রুতাকে দেখা হচ্ছে ভিন্ন ভিন্ন দিক থেকে। যিনি ডেকেছেন, যে ডাক তিনি দিয়েছেন, আর যারা সেই ডাকে সাড়া দিয়েছে।"
          },
          {
            "en": "Ibn Kathir adds an aim the others do not spell out: ghurur an-nas, deceiving people. In his reading the question is whether those who say such things about the Messenger and the religion mean by it to mislead the public and to plot against the Messenger and his Companions. The plot then works on two fronts. It is aimed at the believers directly, and it is aimed at onlookers who have not yet made up their minds, who are to be deceived about him.",
            "bn": "ইবন কাসীর আরেকটা লক্ষ্য যোগ করেন, যা অন্যরা আলাদা করে বলেন না: গুরূরুন নাস, মানুষকে ধোঁকা দেওয়া। তাঁর ব্যাখ্যায় প্রশ্নটা দাঁড়ায় এমন: রাসূল আর দ্বীন সম্পর্কে যারা এসব কথা বলে, তারা কি এ দিয়ে মানুষকে ভুল বোঝাতে আর রাসূল ও তাঁর সাহাবিদের বিরুদ্ধে চক্রান্ত করতে চায়? তাহলে চক্রান্ত চলে দুই দিকে। এক দিকে সরাসরি মুমিনরা। অন্য দিকে যারা দূর থেকে দেখছে আর এখনো মন স্থির করেনি, তাঁর ব্যাপারে তাদের ধোঁকা দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Dar an-Nadwa or Every Scheme",
          "bn": "দারুন নাদওয়া, নাকি সব ফন্দি"
        },
        "p": [
          {
            "en": "Here the commentators divide on which plot is meant. Al-Qurtubi gives it a place: a scheme against you in Dar an-Nadwa. Al-Baghawi says the same and supplies the outcome: they schemed against him in Dar an-Nadwa and were killed at Badr. Al-Qurtubi closes his own note in nearly the same words: and that is that they were killed at Badr. On this reading the verse has one gathering in view, and its second half points to a single event in which the plotters fell.",
            "bn": "কোন চক্রান্তের কথা বলা হচ্ছে, এখানে তাফসীরকারেরা দুই ভাগ হয়ে যান। কুরতুবী একটা জায়গার নাম দেন: দারুন নাদওয়ায় তোমার বিরুদ্ধে চক্রান্ত। বাগাভীও একই কথা বলেন এবং পরিণামটাও জানিয়ে দেন: তারা দারুন নাদওয়ায় তাঁর বিরুদ্ধে চক্রান্ত করেছিল, আর বদরে নিহত হয়েছিল। কুরতুবীও তাঁর টীকা শেষ করেন প্রায় একই কথায়: আর তা এভাবে যে, তারা বদরে নিহত হয়েছিল। এই পাঠে আয়াতের সামনে একটি নির্দিষ্ট বৈঠক। আর তার দ্বিতীয় অংশ ইঙ্গিত করে এমন এক ঘটনার দিকে, যেখানে চক্রান্তকারীরাই পড়ে গেল।"
          },
          {
            "en": "Ibn Kathir, at-Tabari, the Muyassar and as-Sa'di name no meeting and no battle. For them the plot is whatever the deniers set going against the Prophet ﷺ, the believers and the religion: their talk about him, their efforts to mislead people, their attempts to void what he brought. In each of their wordings the harm returns on those who made it, with no single event named. The difference is real. Both readings are set down here as their authors gave them, and neither is preferred.",
            "bn": "ইবন কাসীর, তাবারী, মুয়াসসার আর সা'দী কোনো বৈঠক বা যুদ্ধের নাম করেন না। তাঁদের কাছে চক্রান্ত মানে নবী ﷺ, মুমিনরা আর দ্বীনের বিরুদ্ধে অস্বীকারকারীরা যা কিছু চালু করেছিল: তাঁকে নিয়ে তাদের কথাবার্তা, মানুষকে বিভ্রান্ত করার চেষ্টা, তিনি যা এনেছেন তা বাতিল করার চেষ্টা। তাঁদের প্রত্যেকের ভাষায় ক্ষতি ফিরে যায় যারা ঘটিয়েছে তাদেরই দিকে, কোনো নির্দিষ্ট ঘটনার নাম ছাড়া। পার্থক্যটা সত্যিকারের। এখানে দুটি পাঠই রাখা হলো, যেভাবে তাঁরা বলেছেন, কোনোটির পক্ষ না নিয়ে।"
          },
          {
            "en": "Dar an-Nadwa has already come up in this series, in the reflection on 52:31, and the story is not retold here. None of the commentaries fetched for 52:42 attaches a hadith to the verse, and none gives an occasion of revelation for it. So the verse is read in its own place in the chain of questions, with the two readings of its target set out above. Nothing is added to them from outside the texts that were read for this verse.",
            "bn": "দারুন নাদওয়ার প্রসঙ্গ এই ধারায় আগেই এসেছে, ৫২:৩১ আয়াতের আলোচনায়। সে কাহিনি এখানে আবার বলা হলো না। ৫২:৪২ আয়াতের যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করে না, আর কোনোটিই এর নাযিলের কোনো উপলক্ষ বলে না। তাই আয়াতটিকে পড়া হচ্ছে প্রশ্নের সারিতে তার নিজের জায়গায়, আর তার লক্ষ্য নিয়ে ওপরের দুটি পাঠ পাশাপাশি রেখে। এ আয়াতের জন্য যা পড়া হয়েছে, তার বাইরে থেকে কিছু যোগ করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Used Only Here",
          "bn": "কুরআনে কেবল এখানেই যে শব্দ"
        },
        "p": [
          {
            "en": "The answer turns on its last word, al-makidun. It comes from the same root as kayd, but it names the other side of the act: not the plotters, but those plotted against. In the text of the Qur'an this form occurs in this verse and nowhere else. The sentence also changes how it names its subject. The questions spoke of them; the answer says alladhina kafaru, those who disbelieve, then picks them up again with hum before the last word: those who disbelieve, they are the ones plotted against.",
            "bn": "জবাবের ভার শেষ শব্দটির উপর: আল-মাকীদূন। শব্দটি কাইদের ধাতু থেকেই এসেছে, তবে এটা কাজের উল্টো দিকটার নাম। মানে চক্রান্ত যারা করে তারা নয়, যাদের বিরুদ্ধে চক্রান্ত করা হয় তারা। কুরআনের পাঠে শব্দের এই রূপটি শুধু এ আয়াতেই আছে, আর কোথাও নেই। বাক্যটি কর্তার নামও বদলে দেয়। প্রশ্নগুলো বলছিল শুধু 'তারা'। জবাবে আসে আল্লাযীনা কাফারূ, যারা কুফরি করেছে। তারপর শেষ শব্দের আগে হুম, অর্থাৎ তারাই, বলে আবার তাদের ধরা হয়: যারা কুফরি করেছে, চক্রান্তের শিকার তারাই।"
          },
          {
            "en": "The commentators gloss the word in two ways. At-Tabari and al-Qurtubi both give al-mamkur bihim, those against whom the scheme is laid. At-Tabari adds one word, dunaka, which moves the plotters into the place they meant for the Prophet ﷺ: they are the ones schemed against, and not you. Al-Baghawi gives instead al-majziyyun bi-kaydihim, those requited for their plot. One gloss leaves the plotters on the receiving end of a scheme; the other makes what they suffer the wage of what they did.",
            "bn": "শব্দটির ব্যাখ্যা আসে দুই রকমে। তাবারী আর কুরতুবী দুজনেই বলেন আল-মামকূরু বিহিম, যাদের বিরুদ্ধে ফন্দি আঁটা হয়। তাবারী একটি শব্দ যোগ করেন, দূনাকা, তোমাকে বাদ দিয়ে। এই এক শব্দে চক্রান্তকারীরা গিয়ে দাঁড়ায় সেই জায়গায়, যা তারা নবী ﷺ-এর জন্য ঠিক করেছিল: ফন্দির শিকার তারাই, তুমি নও। বাগাভী বলেন অন্য কথা: আল-মাজযিয়্যূনা বি-কাইদিহিম, যাদের তাদের চক্রান্তের প্রতিফল দেওয়া হয়। এক ব্যাখ্যায় চক্রান্তকারীরা নিজেরাই এক ফন্দির শিকার। অন্য ব্যাখ্যায় তারা যা ভোগ করে, তা তাদের নিজের কাজেরই বদলা।"
          },
          {
            "en": "Elsewhere the Qur'an sets plot against plot in so many words: innahum yakiduna kaydan, wa akidu kaydan, they are planning a plan, and I am planning a plan (86:15 and 86:16). The commentaries on 52:42 do not cite that passage, and nothing is built on it here beyond noticing that the same root answers itself there too. In 52:42 the answer comes in a single participle, and the word itself does not say who turns the plot back on its makers.",
            "bn": "কুরআনের অন্য জায়গায় চক্রান্তের মোকাবিলায় চক্রান্তের কথা সরাসরি এসেছে: ইন্নাহুম ইয়াকীদূনা কাইদা, ওয়া আকীদু কাইদা। তারা ফন্দি আঁটছে, আর আমিও কৌশল করছি (৮৬:১৫ ও ৮৬:১৬)। ৫২:৪২ আয়াতের তাফসীরগুলো সে আয়াত উদ্ধৃত করে না। এখানে তা থেকে কিছু দাঁড় করানো হলো না, শুধু লক্ষ করা হলো যে সেখানেও একই ধাতু নিজের জবাব দেয়। ৫২:৪২ আয়াতে জবাব আসে একটিমাত্র শব্দে। কে চক্রান্তটা তার হোতাদের দিকে ঘুরিয়ে দেয়, সে কথা শব্দটি নিজে বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Scheme That Comes Home",
          "bn": "নিজের ঘরে ফেরা ফন্দি"
        },
        "p": [
          {
            "en": "Most of the commentators describe the same movement, a plot that travels back to its source. Ibn Kathir: the evil outcome of their plot returns only upon themselves. The Muyassar: their kayd and their makr return upon themselves. Al-Baghawi: its harm comes back on them, and their scheming closes in on them. As-Sa'di uses an Arabic idiom: kayduhum fi nuhurihim, their plot is lodged in their own throats, and its harm returns to them. In every one of these wordings it is the plotters who pay.",
            "bn": "বেশির ভাগ তাফসীরকার একই গতির ছবি আঁকেন: চক্রান্ত ঘুরে ফিরে যায় তার উৎসে। ইবন কাসীর বলেন, তাদের চক্রান্তের কুফল কেবল তাদের নিজেদের উপরই ফিরে আসে। মুয়াসসার বলে, তাদের কাইদ আর মাকর তাদের উপরই ফেরে। বাগাভী বলেন, এর ক্ষতি তাদের দিকেই ফিরে যায়, তাদের ফন্দি তাদেরই ঘিরে ধরে। সা'দী ব্যবহার করেন আরবির এক বাগধারা: কাইদুহুম ফী নুহূরিহিম, তাদের চক্রান্ত তাদের নিজেদের গলাতেই আটকে আছে, আর এর ক্ষতি তাদের দিকেই ফেরে। প্রতিটি ভাষ্যে দাম দেয় চক্রান্তকারীরাই।"
          },
          {
            "en": "Al-Qurtubi, glossing al-makidun, reaches for another verse: wa la yahiqu l-makru s-sayyi'u illa bi-ahlihi, and the evil plot encompasses none but its own people (35:43). He quotes it and moves on. The verb yahiqu, to close in on, appears in al-Baghawi's wording as well, yahiqu makruhum bihim, their scheming closes in on them, though he does not name the verse. So the language of 35:43 runs through two of the readings of 52:42, once cited and once only echoed.",
            "bn": "আল-মাকীদূন শব্দের ব্যাখ্যায় কুরতুবী আরেকটি আয়াত টেনে আনেন: ওয়ালা ইয়াহীকুল মাকরুস সাইয়্যিউ ইল্লা বিআহলিহ, কু-চক্রান্ত তার হোতাদেরই ঘিরে ধরে (৩৫:৪৩)। তিনি আয়াতটি উদ্ধৃত করেই এগিয়ে যান। ইয়াহীকু ক্রিয়াটি, অর্থাৎ ঘিরে ধরা, বাগাভীর ভাষাতেও আছে: ইয়াহীকু মাকরুহুম বিহিম, তাদের ফন্দি তাদেরই ঘিরে ধরে। তবে তিনি আয়াতটির উল্লেখ করেন না। এভাবে ৩৫:৪৩ আয়াতের ভাষা ৫২:৪২ আয়াতের দুটি ব্যাখ্যার ভেতর দিয়ে বয়ে গেছে, একবার উদ্ধৃতি হয়ে, একবার শুধু প্রতিধ্বনি হয়ে।"
          },
          {
            "en": "Later in the same passage the word comes back. 52:46 speaks of a Day on which their kayd will not avail them at all, nor will they be helped. That verse has its own reflection and is only pointed to here. What it shows for this one is that the surah does not drop the word kayd once it has asked about it: the scheme raised as a question in 52:42 returns a few verses on, already emptied of any use to those who made it.",
            "bn": "একই অংশে কিছু পরে শব্দটি আবার আসে। ৫২:৪৬ আয়াত বলে এমন এক দিনের কথা, যেদিন তাদের কাইদ তাদের কোনো কাজে আসবে না, আর তারা কোনো সাহায্যও পাবে না। সে আয়াতের আলোচনা আলাদা আছে, এখানে শুধু ইঙ্গিত থাকল। এ আয়াতের জন্য এটুকুই দেখার: কাইদ নিয়ে প্রশ্ন তুলে সূরাটি শব্দটাকে ফেলে রেখে যায় না। ৫২:৪২ আয়াতে যে চক্রান্ত প্রশ্ন হয়ে এসেছিল, কয়েক আয়াত পরে তা ফিরে আসে, যারা তা করেছিল তাদের জন্য একেবারে অকেজো হয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Trust Him and Carry On",
          "bn": "ভরসা রেখে এগিয়ে চলা"
        },
        "p": [
          {
            "en": "At-Tabari does not end with the plotters. He turns to the one plotted against and draws an address out of the verse: they are the ones schemed against, not you, so trust Allah, and go on with what He has commanded you. On his reading the second half of the verse is more than a verdict on the enemy. It is also a word to the Prophet ﷺ about what to do while the scheme is still being laid: rely on his Lord, and keep doing his work.",
            "bn": "তাবারী চক্রান্তকারীদের কথায় থেমে যান না। তিনি ফিরে তাকান যার বিরুদ্ধে চক্রান্ত, তাঁর দিকে, আর আয়াত থেকে একটি সম্বোধন বের করে আনেন: ফন্দির শিকার তারাই, তুমি নও। কাজেই আল্লাহর উপর ভরসা রাখো, আর তোমাকে যা আদেশ করা হয়েছে, তা নিয়ে এগিয়ে যাও। তাঁর পাঠে আয়াতের দ্বিতীয় অংশ শুধু শত্রুর বিরুদ্ধে রায় নয়। ফন্দি যখন আঁটা চলছে, তখন নবী ﷺ কী করবেন, এ তারও কথা: রবের উপর নির্ভর করা আর নিজের কাজ চালিয়ে যাওয়া।"
          },
          {
            "en": "As-Sa'di speaks of the outcome as already seen. Allah did that, he writes, and praise belongs to Allah: the disbelievers left nothing within their power of scheming undone, and Allah helped His Prophet and His religion against them, forsook them and exacted retribution from them. He names no battle and no date. His reading and al-Baghawi's agree that the outcome came. Where they part is whether to fix it to one day, as al-Baghawi does with Badr, or to leave it as the whole course of events.",
            "bn": "সা'দী পরিণামের কথা বলেন ঘটে যাওয়া বিষয় হিসেবে। তিনি লেখেন, আল্লাহ তা-ই করেছেন, আর সব প্রশংসা আল্লাহর। কাফিররা চক্রান্তের যতটুকু তাদের সাধ্যে ছিল, কিছুই বাকি রাখেনি। তবু আল্লাহ তাঁর নবী আর তাঁর দ্বীনকে তাদের বিরুদ্ধে সাহায্য করেছেন, তাদের অসহায় ফেলে রেখেছেন, আর তাদের কাছ থেকে প্রতিশোধ নিয়েছেন। কোনো যুদ্ধ বা তারিখের নাম তিনি করেন না। তাঁর আর বাগাভীর পাঠ একমত যে পরিণাম ঘটেছে। পার্থক্য এখানে: বাগাভী যেমন বদরের কথা বলেন, তেমন একটি দিনের সঙ্গে তাকে বাঁধা হবে, নাকি পুরো ঘটনাধারা হিসেবে রাখা হবে।"
          },
          {
            "en": "The passage itself closes in the same key. 52:48, reflected on earlier in this series, tells the Prophet ﷺ to be patient for his Lord's decision, for he is in Our eyes. At-Tabari's trust Allah and go on reads, at this distance, like a first form of that command, though he does not connect the two; the link is only noticed here. Between the two verses the plot is named, its failure is told, and the one it targeted is told to keep going.",
            "bn": "পুরো অংশটা শেষও হয় একই সুরে। ৫২:৪৮ আয়াত, যার আলোচনা এই ধারায় আগেই হয়েছে, নবী ﷺ-কে বলে তাঁর রবের ফয়সালার অপেক্ষায় ধৈর্য ধরতে, কারণ তিনি আমার চোখের সামনেই আছেন। দূর থেকে দেখলে তাবারীর 'আল্লাহর উপর ভরসা রাখো আর এগিয়ে যাও' কথাটা যেন সেই আদেশেরই প্রথম রূপ। তবে তিনি নিজে দুটিকে জোড়েন না, সংযোগটা এখানে শুধু লক্ষ করা হলো। এ দুই আয়াতের মাঝে চক্রান্তের নাম আসে, তার ব্যর্থতার কথা আসে, আর যার বিরুদ্ধে চক্রান্ত, তাঁকে বলা হয় কাজ চালিয়ে যেতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a List of Enemies",
          "bn": "শত্রুর তালিকা নয়"
        },
        "p": [
          {
            "en": "This should be said plainly. The verse describes what its text describes: the plotting of those who opposed the Prophet ﷺ in his own time, whom the commentators identify as the associators who rejected him, and the end their plotting met. It licenses nothing against any living person or community. It gives no one the right to label a present-day group as the plotters of this verse, or to read anyone's misfortune as proof that they were scheming. Those judgements belong to Allah, not to the reader.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে কেবল সেটুকু, যা এর পাঠে আছে: নবী ﷺ-এর নিজের সময়ে যারা তাঁর বিরোধিতা করেছিল, তাদের চক্রান্ত আর সেই চক্রান্তের পরিণাম। তাফসীরকারেরা তাদের চেনান সেই মুশরিক হিসেবে, যারা তাঁকে প্রত্যাখ্যান করেছিল। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে আয়াতটি কিছুরই অনুমতি দেয় না। আজকের কোনো দলকে এ আয়াতের চক্রান্তকারী বলে দাগিয়ে দেওয়ার, কিংবা কারও বিপদকে তার চক্রান্তের প্রমাণ ধরে নেওয়ার অধিকারও কাউকে দেয় না। এসব বিচার আল্লাহর, পাঠকের নয়।"
          },
          {
            "en": "What the verse can do for a reader now is quieter. For someone who is being worked against, at-Tabari's address carries over as a way of living: trust Allah, and go on with what you were given to do, rather than spending the days tracking other people's plans. For someone tempted to answer a lost argument with a hidden move, the verse shows the other side. A scheme against the truth is described here as one that comes home to the people who made it.",
            "bn": "আজকের পাঠকের জন্য আয়াতটির কাজ আরও নীরব। যার বিরুদ্ধে কেউ কাজ করছে, তার জন্য তাবারীর সম্বোধন একটা জীবনরীতি হয়ে আসে: আল্লাহর উপর ভরসা রাখুন। অন্যের পরিকল্পনার খোঁজ নিতে নিতে দিন না কাটিয়ে আপনাকে যে কাজ দেওয়া হয়েছে, তা নিয়ে এগিয়ে যান। আর তর্কে হেরে যে গোপন চাল দিয়ে জবাব দিতে চায়, তার সামনে আয়াতটি অন্য দিকটা তুলে ধরে। সত্যের বিরুদ্ধে ফন্দিকে এখানে এমন ফন্দি বলা হয়েছে, যা শেষে তার কারিগরদের কাছেই ফিরে আসে।"
          }
        ]
      }
    ]
  },
  "52:44": {
    "sections": [
      {
        "h": {
          "en": "Where the Questions Give Way",
          "bn": "প্রশ্নের সারি যেখানে থামে"
        },
        "p": [
          {
            "en": "From 52:30 the surah has been asking the deniers question after question, each opened by am, or. The run closes at 52:43 with an exclamation: glory be to Allah above whatever they associate. Then the grammar changes. Wa-in yaraw kisfan mina as-sama'i saqitan yaqulu sahabun markum: and if they saw a fragment of the sky falling, they would say, clouds heaped up. No more questions are put to them. The verse describes, in nine Arabic words, what they would do if the very thing they demanded were to happen.",
            "bn": "৫২:৩০ থেকে সূরাটি অস্বীকারকারীদের সামনে একের পর এক প্রশ্ন রেখে যাচ্ছে, প্রতিটির শুরু 'আম', অর্থাৎ নাকি, দিয়ে। এই সারি থামে ৫২:৪৩-এ এক ঘোষণায়: তারা যাকে শরীক করে, আল্লাহ তা থেকে পবিত্র। এরপর বাক্যের ধরন বদলে যায়। ওয়া ইন ইয়ারাও কিসফাম মিনাস সামা-ই সাকিতান ইয়াকূলূ সাহাবুম মারকূম: আকাশের কোনো খণ্ড পড়তে দেখলে তারা বলত, এ তো পুঞ্জীভূত মেঘ। তাদের আর কোনো প্রশ্ন করা হয় না। নয়টি আরবি শব্দে আয়াতটি শুধু জানিয়ে দেয়, তারা যা চেয়েছিল ঠিক সেটা ঘটলে তারা কী করত।"
          },
          {
            "en": "The next verse draws the conclusion: so leave them until they meet their Day, in which they will be struck insensible. Ibn Kathir's abridged commentary reads that address as to the Prophet ﷺ, leave them, O Muhammad, and places their Day on the Day of Resurrection. Between the questions that came before and the instruction that follows, 52:44 is the hinge. It explains why the questioning has stopped: when the answer is fixed in advance, another proof will not change it, and the matter passes to that Day.",
            "bn": "পরের আয়াত সিদ্ধান্তটা টানে: কাজেই তাদের ছেড়ে দাও, যতক্ষণ না তারা তাদের সেই দিনের মুখোমুখি হয়, যেদিন তারা বজ্রাহত হবে। ইবন কাসীরের সংক্ষিপ্ত তাফসীর এ সম্বোধনকে নবী ﷺ-এর প্রতি ধরে বলে, হে মুহাম্মাদ, তাদের ছেড়ে দাও। আর 'তাদের দিন' বলতে বোঝায় কিয়ামতের দিন। আগের প্রশ্নগুলো আর পরের নির্দেশের মাঝখানে ৫২:৪৪ যেন দরজার কব্জা। প্রশ্ন কেন থামল, আয়াতটি তা বুঝিয়ে দেয়। উত্তর যখন আগেই ঠিক করা, তখন আরেকটা প্রমাণে তা বদলায় না। বিষয়টা তখন সেই দিনের হাতে চলে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Piece Torn From Above",
          "bn": "উপর থেকে খসে পড়া টুকরো"
        },
        "p": [
          {
            "en": "The key word is kisf. At-Tabari glosses it as pieces of the sky falling, and treats kisf as the plural of kisfa, in the way tamr, dates, is the plural of tamra, a single date, and sidr, lote trees, of sidra. He says the people of interpretation held the same, and gives the reports: from Ibn 'Abbas, by his chain, the word means pieces, and from Qatada, if they saw pieces. Al-Baghawi gives the singular, a piece, and the Muyassar, like at-Tabari, has pieces.",
            "bn": "মূল শব্দটি 'কিসফ'। তাবারী এর অর্থ করেন আকাশ থেকে পড়ন্ত টুকরোগুলো। তাঁর মতে কিসফ হলো 'কিসফা'-র বহুবচন, যেমন 'তামর' (খেজুর) এসেছে 'তামরা' (একটি খেজুর) থেকে, আর 'সিদর' (কুলগাছ) এসেছে 'সিদরা' থেকে। তিনি জানান, তাফসীরের আলিমরাও এ কথাই বলেছেন, আর তাঁদের বর্ণনাগুলো তুলে দেন। তাঁর নিজের সনদে ইবন আব্বাস (রাঃ) থেকে বর্ণিত: এর অর্থ টুকরো। কাতাদা বলেন, যদি তারা টুকরোগুলো দেখত। বাগাভী একবচনে বলেন, একটি টুকরো। আর মুয়াসসার তাবারীর মতো বহুবচনেই রাখে, টুকরোগুলো।"
          },
          {
            "en": "Al-Qurtubi agrees that kisf is the plural of kisfa, which he defines as a piece of anything, giving the everyday phrase give me a kisfa of your garment. But he records two other views beside it. It is also said, he writes, that kisf and kisfa are one and the same word. And he cites al-Akhfash on the two ways the word is recited: one reading makes it singular and the other makes it plural. He adds that the point was discussed earlier, in Surah Subhan, that is al-Isra'.",
            "bn": "কুরতুবীও মানেন যে কিসফ হলো কিসফার বহুবচন। কিসফার সংজ্ঞা তিনি দেন, কোনো কিছুর একটি টুকরো। উদাহরণ হিসেবে আনেন রোজকার কথা: তোমার কাপড়ের একটা কিসফা আমাকে দাও। তবে এর পাশে আরও দুটি মত তিনি লিখে রাখেন। একটি হলো, কিসফ আর কিসফা একই শব্দ। অন্যটি আখফাশের, শব্দটির দুই রকম কিরাআত নিয়ে: এক কিরাআতে এটি একবচন, অন্যটিতে বহুবচন। কুরতুবী জানান, বিষয়টি আগেই সূরা সুবহানে, অর্থাৎ আল-ইসরায়, আলোচিত হয়েছে।"
          },
          {
            "en": "So the sources do not settle whether the verse pictures one piece or many, and the difference is left as they leave it. What they share matters more. Every gloss makes kisf a fragment, something broken off from a larger body. The image is not of rain or of light in the sky. It is the sky itself, or part of it, coming down. As-Sa'di calls these large pieces, and he and the Muyassar both read them as pieces of punishment falling on the deniers.",
            "bn": "তাহলে আয়াতের ছবিতে একটি টুকরো, নাকি অনেকগুলো, সূত্রগুলো তা মীমাংসা করে না। মতভেদটা যেমন আছে তেমনই থাকুক। তবে যে বিষয়ে সবাই একমত, সেটাই বেশি গুরুত্বপূর্ণ। প্রতিটি ব্যাখ্যায় কিসফ মানে ভাঙা অংশ, বড় কোনো কিছু থেকে খসে আসা টুকরো। ছবিটা বৃষ্টির নয়, আকাশের আলোরও নয়। আকাশ নিজেই, কিংবা তার একটা অংশ, নেমে আসছে। সা'দী এগুলোকে বলেন বড় বড় খণ্ড। তিনি এবং মুয়াসসার দুজনেই এগুলোকে পড়েন অস্বীকারকারীদের উপর নেমে আসা আযাবের টুকরো হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Only Clouds, Stacked High",
          "bn": "শুধুই স্তূপ করা মেঘ"
        },
        "p": [
          {
            "en": "Their reply would be two words: sahabun markum. Sahab is cloud; markum is the passive participle of a root for heaping one thing on another. At-Tabari explains it as some of it on some, and the Muyassar as piled, some above some. Ibn Kathir's Arabic commentary gives the synonym mutarakim, accumulated. The commentators agree on the image, a mass of cloud stacked layer on layer. Nothing could be more familiar: every rainy season brings it.",
            "bn": "তাদের জবাব হতো দুই শব্দের: সাহাবুম মারকূম। সাহাব মানে মেঘ। মারকূম এসেছে এমন এক ধাতু থেকে যার অর্থ একটার উপর আরেকটা জমানো। তাবারী এর ব্যাখ্যা দেন, এর এক অংশ আরেক অংশের উপর। মুয়াসসার বলে, স্তূপ করা, একটার উপর আরেকটা। ইবন কাসীরের আরবি তাফসীর সমার্থক শব্দ দেয়: 'মুতারাকিম', অর্থাৎ জমে ওঠা। ছবিটা নিয়ে তাফসীরকারদের মধ্যে মতভেদ নেই: স্তরে স্তরে জমা মেঘের ভার। এর চেয়ে চেনা দৃশ্য আর হয় না, প্রতি বর্ষায় তা দেখা যায়।"
          },
          {
            "en": "Each commentator then adds a touch of his own to what the deniers mean by it. Al-Qurtubi has them say: piled one on another, it has fallen on us, and it is not the sky. As-Sa'di adds that they would call it clouds heaped up as usual, ordinary weather and nothing more. Al-Baghawi gives them a further clause: clouds heaped up that will water us. In his reading they would not only shrug the falling sky off but welcome it as rain.",
            "bn": "অস্বীকারকারীরা এ কথা দিয়ে কী বোঝাত, প্রত্যেক তাফসীরকার তাতে নিজের একটু যোগ করেন। কুরতুবীর বর্ণনায় তারা বলে: একটার উপর আরেকটা জমা মেঘ আমাদের উপর পড়েছে, এটা আকাশ নয়। সা'দী যোগ করেন, তারা একে বলত চিরাচরিত নিয়মে জমা মেঘ, সাধারণ আবহাওয়া, এর বেশি কিছু নয়। বাগাভী তাদের মুখে আরেকটা কথা দেন: এ তো জমা মেঘ, আমাদের পানি দেবে। তাঁর ব্যাখ্যায় তারা ভেঙে পড়া আকাশকে শুধু উড়িয়েই দিত না, বৃষ্টি ভেবে স্বাগতও জানাত।"
          },
          {
            "en": "The force of the answer lies in how ordinary it is. A fragment of the sky is something no one has ever seen; a cloud is something everyone sees. The deniers would not need to deny what fell. They would only need to give it a familiar name, and the familiar name would do the rest. At-Tabari and the Muyassar draw the consequence in the same words: they would not move from the denial they were in. An extraordinary sign would be set down in the most ordinary category available, and nothing would change.",
            "bn": "জবাবটার জোর তার সাধারণত্বে। আকাশের খণ্ড কেউ কোনোদিন দেখেনি, আর মেঘ সবাই দেখে। যা পড়ছে, অস্বীকারকারীদের তা অস্বীকার করার দরকারই পড়ত না। শুধু একটা চেনা নাম দিয়ে দিলেই হতো, বাকি কাজ সেই চেনা নামই সেরে দিত। তাবারী ও মুয়াসসার একই ভাষায় এর পরিণতি বলেন: যে অস্বীকারে তারা ছিল, সেখান থেকে তারা সরত না। এক অসাধারণ নিদর্শনকে হাতের কাছের সবচেয়ে সাধারণ খোপে ঢুকিয়ে রাখা হতো, আর কিছুই বদলাত না।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Own Request, Answered",
          "bn": "নিজেদের দাবিরই জবাব"
        },
        "p": [
          {
            "en": "Why a fragment of the sky, of all signs? At-Tabari answers from the occasion. Allah meant by this, he writes, the idolaters of Quraysh who asked the Messenger ﷺ for signs, and he quotes their list from 17:90, we will not believe you until you make a spring gush from the earth for us, up to its words in 17:92 about the sky falling upon us in fragments. The verse, he says, tells the Prophet ﷺ that if they saw what they asked for, they would still not move from their denial.",
            "bn": "এত নিদর্শন থাকতে আকাশের খণ্ড কেন? তাবারী উত্তর দেন প্রেক্ষাপট থেকে। তিনি লেখেন, আল্লাহ এখানে বুঝিয়েছেন কুরাইশের সেই মুশরিকদের, যারা রাসূলুল্লাহ ﷺ-এর কাছে নিদর্শন চেয়েছিল। তিনি ১৭:৯০ থেকে তাদের দাবির তালিকা উদ্ধৃত করেন: আমরা তোমার উপর ঈমান আনব না, যতক্ষণ না তুমি আমাদের জন্য যমীন থেকে ঝর্ণা প্রবাহিত করো। উদ্ধৃতি গিয়ে থামে ১৭:৯২-এর সেই কথায়, যেখানে তারা আকাশকে টুকরো টুকরো করে নিজেদের উপর ফেলতে বলেছিল। তাবারী বলেন, আয়াতটি নবী ﷺ-কে জানাচ্ছে, যা তারা চেয়েছে তা দেখলেও তারা অস্বীকার ছেড়ে নড়ত না।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both call the verse an answer, jawab, to a demand. Al-Baghawi names one: their words, so cause to fall upon us fragments from the sky. Al-Qurtubi names that and adds the line at-Tabari quoted, or you make the sky fall upon us in fragments as you claimed. At-Tabari also reports from Ibn Zayd that when they asked for the fragment they said, cause a fragment of the sky to fall on us if you are of the truthful, and that Allah's reply was: had We done it, they would have said, clouds heaped up.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই আয়াতটিকে বলেন একটি দাবির 'জওয়াব', অর্থাৎ উত্তর। বাগাভী একটি কথার উল্লেখ করেন: তাদের বক্তব্য, তাহলে আকাশ থেকে একটা টুকরো আমাদের উপর ফেলে দাও। কুরতুবীও সেটি আনেন, সঙ্গে তাবারীর উদ্ধৃত লাইনটিও: অথবা তুমি যেমন দাবি করো, আকাশকে টুকরো টুকরো করে আমাদের উপর ফেলে দাও। তাবারী ইবন যায়দ থেকেও বর্ণনা করেন: তারা যখন খণ্ড চেয়েছিল, বলেছিল, তুমি সত্যবাদী হলে আকাশ থেকে একটা টুকরো আমাদের উপর ফেলো। ইবন যায়দ বলেন, আল্লাহর জবাব ছিল: আমি তা করলেও তারা বলত, জমা মেঘ।"
          },
          {
            "en": "The wording al-Baghawi and al-Qurtubi quote is found in the Qur'an at 26:187, where it is spoken to Shu'ayb (AS) by the people of the thicket (26:176 and 26:177), after they had called him one of the bewitched and a liar (26:185 and 26:186). The commentators bring it here because it names the same demand. Read side by side, the verses put the same dare on the lips of two peoples, and here the Qur'an says what the dare was worth: the thing demanded, granted, would only have been renamed.",
            "bn": "বাগাভী ও কুরতুবী যে কথাটি উদ্ধৃত করেন, কুরআনে তা আছে ২৬:১৮৭ আয়াতে। সেখানে কথাটি বলেছিল বনের অধিবাসীরা, শু'আয়ব (আঃ)-কে (২৬:১৭৬ ও ২৬:১৭৭)। তার আগে তারা তাঁকে যাদুগ্রস্ত আর মিথ্যাবাদী বলেছিল (২৬:১৮৫ ও ২৬:১৮৬)। তাফসীরকারেরা কথাটি এখানে আনেন, কারণ দাবিটা একই। আয়াতগুলো পাশাপাশি পড়লে দেখা যায়, একই চ্যালেঞ্জ দুই জাতির মুখে। আর এখানে কুরআন জানিয়ে দেয় সেই চ্যালেঞ্জের দাম কত: চাওয়া জিনিসটা দেওয়া হলেও তার শুধু নামটাই বদলে দেওয়া হতো।"
          }
        ]
      },
      {
        "h": {
          "en": "Denying What the Eyes See",
          "bn": "চোখে দেখা জিনিসও অস্বীকার"
        },
        "p": [
          {
            "en": "Ibn Kathir's Arabic commentary names the trait at once: Allah is telling of the idolaters' obstinacy and their contending against what the senses perceive. Even if pieces fell on them as punishment, he writes, they would not believe and would not be certain; they would say, this is accumulated cloud. He sets the verse beside 15:14 and 15:15: even if We opened to them a gate of the sky and they kept ascending through it, they would say, our eyes have only been dazzled; rather, we are a people bewitched.",
            "bn": "ইবন কাসীরের আরবি তাফসীর শুরুতেই স্বভাবটার নাম বলে দেয়: আল্লাহ এখানে মুশরিকদের জেদ আর ইন্দ্রিয়গ্রাহ্য জিনিসের বিরুদ্ধে তাদের অহংকারী বিরোধিতার কথা জানাচ্ছেন। তিনি লেখেন, আযাব হিসেবে টুকরোগুলো তাদের উপর পড়লেও তারা বিশ্বাস করত না, নিশ্চিতও হতো না। বলত, এ তো জমে ওঠা মেঘ। আয়াতটিকে তিনি পাশে রাখেন ১৫:১৪ ও ১৫:১৫-এর: আমি যদি তাদের জন্য আকাশের একটা দরজা খুলে দিতাম আর তারা তাতে উঠতেই থাকত, তবুও তারা বলত, আমাদের চোখ ধাঁধিয়ে দেওয়া হয়েছে, বরং আমরা যাদুগ্রস্ত এক জাতি।"
          },
          {
            "en": "The two passages make the same point from opposite directions. In one the sky comes down to them; in the other they go up into it. In both, the experience itself is not denied. What is denied is its meaning. Clouds in the first case, dazzled eyes and sorcery in the second: each time an explanation stands ready that leaves the deniers exactly where they were. Ibn Kathir's abridged English commentary links the same two passages.",
            "bn": "দুই জায়গার কথা একই, শুধু দিক উল্টো। এক জায়গায় আকাশ নেমে আসে তাদের কাছে, অন্য জায়গায় তারা উঠে যায় আকাশে। দুই ক্ষেত্রেই অভিজ্ঞতাটাকে অস্বীকার করা হয় না, অস্বীকার করা হয় তার অর্থকে। প্রথমবার মেঘ, দ্বিতীয়বার চোখের ধাঁধা আর যাদু। প্রতিবারই একটা ব্যাখ্যা তৈরি থাকে, যা অস্বীকারকারীদের যেখানে ছিল ঠিক সেখানেই রেখে দেয়। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীরও এই দুই অংশকে একসঙ্গে জুড়েছে।"
          },
          {
            "en": "Al-Qurtubi divides the cause in two. This, he writes, is the act of the obstinate, or the act of one whom blind following, taqlid, has overpowered, and both kinds were found among the idolaters. The distinction matters. One man refuses because he will not yield; another refuses because he has never looked for himself. As-Sa'di puts the outcome in a single sentence: if every proof stood on the side of the truth, they would not follow it, but would oppose it and resist.",
            "bn": "কুরতুবী কারণটাকে দুই ভাগে ভাগ করেন। তিনি লেখেন, এ হলো জেদি লোকের কাজ, অথবা এমন লোকের কাজ যার উপর অন্ধ অনুকরণ, অর্থাৎ তাকলীদ, চেপে বসেছে। আর মুশরিকদের মধ্যে দুই ধরনের লোকই ছিল। পার্থক্যটা গুরুত্বপূর্ণ। একজন মানে না, কারণ সে মাথা নোয়াবে না। আরেকজন মানে না, কারণ সে কখনো নিজে চোখ মেলে দেখেনি। সা'দী এক বাক্যে পরিণতিটা বলে দেন: সত্যের পক্ষে সব প্রমাণ দাঁড়িয়ে গেলেও তারা তা মানত না, বরং তার বিরোধিতা করত আর তার সঙ্গে লড়ত।"
          }
        ]
      },
      {
        "h": {
          "en": "No Report, No Sign",
          "bn": "না কথা, না নিদর্শন"
        },
        "p": [
          {
            "en": "At-Tabari gives the reason the sign would fail in one clause: because Allah had decreed upon them that they would not believe. He then cites Qatada on their reply of clouds heaped up: they would not believe any account and would not accept any sign. As-Sa'di describes the same state as indifference. They would pay no heed to the signs they saw and draw no lesson from them, and for such people, he writes, there is no remedy except punishment and exemplary penalty.",
            "bn": "নিদর্শন কেন কাজে আসত না, তাবারী তা এক বাক্যে বলেন: কারণ আল্লাহ তাদের ব্যাপারে ফয়সালা করে রেখেছিলেন যে তারা ঈমান আনবে না। এরপর জমা মেঘের জবাব প্রসঙ্গে তিনি কাতাদার কথা আনেন: তারা কোনো কথাকে সত্য মানত না, কোনো নিদর্শনে ঈমানও আনত না। সা'দী একই অবস্থাকে বর্ণনা করেন উদাসীনতা হিসেবে। যে নিদর্শন তারা দেখত, তার কোনো পরোয়াই করত না, তা থেকে কোনো শিক্ষাও নিত না। তিনি লেখেন, এমন লোকদের জন্য আযাব আর দৃষ্টান্তমূলক শাস্তি ছাড়া কোনো ওষুধ নেই।"
          },
          {
            "en": "At-Tabari's clause is a statement about particular men, made with the knowledge that revelation gives, and the surah's next words act on it. So leave them, says 52:45, until they meet their Day. The Prophet ﷺ is not told to produce the fragment or to keep pressing. The verse after that, 52:46, describes the Day as a day on which their plotting will not avail them at all, nor will they be helped; Ibn Kathir's abridged commentary explains it as the schemes they made in this life being of no use on the Day of Resurrection.",
            "bn": "তাবারীর কথাটি নির্দিষ্ট কিছু লোক সম্পর্কে, ওহী যে জ্ঞান দেয় তার ভিত্তিতে বলা। সূরার পরের কথাগুলো সেই অনুযায়ীই চলে। ৫২:৪৫ বলে, কাজেই তাদের ছেড়ে দাও, যতক্ষণ না তারা তাদের দিনের মুখোমুখি হয়। নবী ﷺ-কে খণ্ডটা নামিয়ে আনতে বলা হয় না, পীড়াপীড়ি চালিয়ে যেতেও বলা হয় না। তার পরের আয়াত, ৫২:৪৬, সেই দিনের বর্ণনা দেয়: সেদিন তাদের চক্রান্ত তাদের কোনো কাজেই আসবে না, তারা সাহায্যও পাবে না। ইবন কাসীরের সংক্ষিপ্ত তাফসীর ব্যাখ্যা করে, দুনিয়ার জীবনে তারা যত ফন্দি এঁটেছিল, কিয়ামতের দিন তার কিছুই কাজে আসবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Verdict to Pass",
          "bn": "অন্যের উপর রায় দেওয়ার নয়"
        },
        "p": [
          {
            "en": "The verse speaks of particular deniers, whom at-Tabari identifies as the idolaters of Quraysh who demanded signs, and it says what they would have done. It describes what the text describes and licenses nothing against any living person or community. It gives no one the right to declare that a relative, a neighbour or a whole people is beyond reach, that their questions are only obstinacy, or that Allah has decreed against them. That knowledge, in at-Tabari's reading, came by revelation about those men, and no reader holds it about anyone.",
            "bn": "আয়াতটি নির্দিষ্ট কিছু অস্বীকারকারীর কথা বলে। তাবারী তাদের চিহ্নিত করেন কুরাইশের সেই মুশরিক হিসেবে, যারা নিদর্শন দাবি করেছিল। আয়াত জানায়, তারা কী করত। আয়াত যা বর্ণনা করে, শুধু সেটুকুই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। কোনো আত্মীয়, প্রতিবেশী বা পুরো একটা জাতিকে নাগালের বাইরে ঘোষণা করার অধিকার এ আয়াত কাউকে দেয় না। তাদের প্রশ্নকে নিছক জেদ বলার অধিকারও দেয় না, আল্লাহ তাদের বিরুদ্ধে ফয়সালা করে রেখেছেন, এমন কথা বলারও না। তাবারীর ব্যাখ্যায় ওই জ্ঞান এসেছিল ওহীর মাধ্যমে, ওই লোকদের সম্পর্কে। কোনো পাঠকের কাছে কারও ব্যাপারে সে জ্ঞান নেই।"
          },
          {
            "en": "Al-Qurtubi's own division points the same way. Some who refused, he says, were held by blind following rather than by obstinacy, and a person who has never looked for himself is owed an answer, not a sentence. As for narrations: none of the commentaries fetched for this verse attaches a hadith of the Prophet ﷺ to it. The reports at-Tabari gives from Ibn 'Abbas, Qatada and Ibn Zayd explain its words; they are not sayings of the Prophet ﷺ, and they are presented here only as explanations.",
            "bn": "কুরতুবীর নিজের ভাগ করাও একই দিকে ইঙ্গিত করে। তিনি বলেন, যারা মানেনি তাদের কেউ কেউ জেদের কারণে নয়, অন্ধ অনুকরণের কারণে আটকে ছিল। যে কখনো নিজে চোখ মেলে দেখেনি, তার প্রাপ্য একটা জবাব, রায় নয়। আর বর্ণনার কথা: এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি। তাবারী ইবন আব্বাস (রাঃ), কাতাদা আর ইবন যায়দ থেকে যা বর্ণনা করেন, তা আয়াতের শব্দের ব্যাখ্যা, নবী ﷺ-এর বাণী নয়। এখানেও সেগুলো কেবল ব্যাখ্যা হিসেবেই আনা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Clouds I Have Named",
          "bn": "যে মেঘের নাম আমি দিয়েছি"
        },
        "p": [
          {
            "en": "The verse is about the deniers of its time, but the habit it exposes can live in a believer too. A warning may arrive as an illness, a loss, a narrow escape, or an ayah that lands too precisely. Each has an ordinary explanation, and often the explanation is true. The danger is not in explaining but in reaching for the explanation so fast that nothing is left to hear. Al-Baghawi's clause sharpens it: they would call the falling sky rain clouds that would water them.",
            "bn": "আয়াতটি তার সময়ের অস্বীকারকারীদের নিয়ে। কিন্তু যে অভ্যাসটা এটি খুলে দেখায়, তা একজন মুমিনের ভেতরেও বাসা বাঁধতে পারে। সতর্কবার্তা আসতে পারে অসুখ হয়ে, কোনো ক্ষতি হয়ে, অল্পের জন্য বেঁচে যাওয়া হয়ে, কিংবা এমন এক আয়াত হয়ে যা ঠিক বুকে এসে লাগে। প্রত্যেকটারই একটা সাধারণ ব্যাখ্যা আছে, আর অনেক সময় সে ব্যাখ্যা সত্যিও। বিপদটা ব্যাখ্যায় নয়। বিপদ হলো এত তাড়াতাড়ি ব্যাখ্যা হাতে নেওয়া যে শোনার মতো আর কিছু বাকি থাকে না। বাগাভীর কথাটা বিষয়টাকে আরও ধারালো করে: ভেঙে পড়া আকাশকেও তারা বলত বৃষ্টির মেঘ, যা তাদের পানি দেবে।"
          },
          {
            "en": "The surah does not answer this with a call for bigger signs; 52:44 has just shown that a bigger sign does not move a mind already settled. What helps is the opposite habit: letting a reminder stay a reminder long enough to ask what it asks of me, before asking only what caused it. Al-Qurtubi's second kind, the one held by following others, is the easier to slip into, because it feels like common sense. The hope is to be someone who, shown a sign, lets it speak.",
            "bn": "সূরাটি এর জবাবে আরও বড় নিদর্শনের ডাক দেয় না। ৫২:৪৪ এইমাত্র দেখিয়ে দিল, যে মন আগেই স্থির হয়ে বসে আছে, বড় নিদর্শনও তাকে নড়াতে পারে না। কাজে আসে উল্টো অভ্যাস। নসীহতকে কিছুক্ষণ নসীহত হয়েই থাকতে দেওয়া, যাতে শুধু এর কারণ কী তা না খুঁজে জিজ্ঞেস করা যায়, এটা আমার কাছে কী চায়। কুরতুবীর দ্বিতীয় দলটি, যারা অন্যের দেখাদেখি চলে, তাদের দলে পড়ে যাওয়া বেশি সহজ, কারণ সেটাকে সাধারণ বুদ্ধি বলেই মনে হয়। আশা একটাই: নিদর্শন দেখানো হলে যেন আমি তাকে কথা বলার সুযোগ দিই।"
          }
        ]
      }
    ]
  },
  "52:46": {
    "sections": [
      {
        "h": {
          "en": "Nine Words Naming a Day",
          "bn": "নয় শব্দে একটি দিনের পরিচয়"
        },
        "p": [
          {
            "en": "Yawma la yughni 'anhum kayduhum shay'an wa la hum yunsarun: the Day their plot will not avail them at all, nor will they be helped. In Arabic it is nine words, and it does not open a new sentence. Its first word, yawma, leans back on 52:45, where the Prophet ﷺ is told: so leave them until they meet their Day in which they are struck senseless. That verse promised a Day. This one says what the Day will be like, by naming two things that will be missing on it.",
            "bn": "ইয়াওমা লা ইউগনী আনহুম কাইদুহুম শাইআন ওয়া লা হুম ইউনসারূন: সেদিন তাদের চক্রান্ত তাদের কোনো কাজে আসবে না, আর তারা সাহায্যও পাবে না। আরবিতে আয়াতটি নয়টি শব্দের, আর এটি নতুন কোনো বাক্য শুরু করে না। এর প্রথম শব্দ ইয়াওমা, অর্থাৎ দিন, ভর দিয়ে আছে ৫২:৪৫-এর উপর, যেখানে নবী ﷺ-কে বলা হয়েছে: তাদের ছেড়ে দাও, যতক্ষণ না তারা তাদের সেই দিনের সাক্ষাৎ পায়, যেদিন তারা বজ্রাহত হবে। সে আয়াত একটি দিনের কথা দিয়েছিল। এ আয়াত বলে দিনটা কেমন হবে, আর বলে দুটি জিনিসের নাম ধরে, যা সেদিন থাকবে না।"
          },
          {
            "en": "It comes at the close of a long run of questions. From 52:30 the surah presses the deniers with one 'or' after another: or do they say he is a poet, or have they the unseen, or do they intend a plot, or have they a god other than Allah. Then 52:44 shows a mind so settled that no sign would move it, and 52:45 turns away from argument altogether, to a Day. This verse is the first thing the surah says about that Day.",
            "bn": "আয়াতটি আসে একটানা অনেকগুলো প্রশ্নের শেষে। ৫২:৩০ থেকে সূরাটি অস্বীকারকারীদের সামনে একের পর এক 'নাকি' রাখে: নাকি তারা বলে, সে একজন কবি? নাকি তাদের কাছে অদৃশ্যের জ্ঞান আছে? নাকি তারা চক্রান্ত করতে চায়? নাকি আল্লাহ ছাড়া তাদের অন্য কোনো ইলাহ আছে? তারপর ৫২:৪৪ দেখায় এমন এক মন, যা এতটাই স্থির হয়ে বসে আছে যে কোনো নিদর্শন তাকে নড়াতে পারে না। ৫২:৪৫ তর্ক পুরোপুরি ছেড়ে একটি দিনের দিকে ফেরে। সেই দিন সম্পর্কে সূরার প্রথম কথাটিই এ আয়াত।"
          }
        ]
      },
      {
        "h": {
          "en": "One Day Explaining Another",
          "bn": "এক দিনের ব্যাখ্যায় আরেক দিন"
        },
        "p": [
          {
            "en": "At-Tabari reads the two verses as one statement. By the Day their plot avails them nothing, he says, Allah means the Day of Resurrection: having said 'until they meet their Day in which they are struck senseless', He then made clear which day that is. At-Tabari calls the second Day a tarjama of the first, a rendering that explains it. The repetition does real work. The first mention says only that they will meet the Day; the second says what they will find when they do.",
            "bn": "তাবারী দুটি আয়াতকে একটি কথা হিসেবে পড়েন। তিনি বলেন, যেদিন তাদের চক্রান্ত কোনো কাজে আসবে না, সে দিন বলতে আল্লাহ কিয়ামতের দিন বোঝাচ্ছেন। 'যতক্ষণ না তারা তাদের সেই দিনের সাক্ষাৎ পায়, যেদিন তারা বজ্রাহত হবে' বলার পর আল্লাহ স্পষ্ট করে দিলেন সেটা কোন দিন। তাবারী দ্বিতীয় 'দিন'-কে বলেন প্রথমটির তারজামা, অর্থাৎ এমন এক ভাষ্য যা প্রথমটিকে খুলে বলে। এই পুনরাবৃত্তি অকারণ নয়। প্রথমবার শুধু জানানো হয়, দিনটির সঙ্গে তাদের দেখা হবে। দ্বিতীয়বার জানানো হয়, দেখা হলে তারা সেখানে কী পাবে।"
          },
          {
            "en": "Al-Qurtubi makes the same link in a grammarian's terms. Yawma is in the accusative, he says, as a badal, a substitute, for yawmahum alladhi fihi yus'aqun, their Day in which they are struck senseless, in the verse before. The substitute stands in the place of the phrase it follows and points at the same thing. On either account, at-Tabari's or al-Qurtubi's, 52:46 brings no second day into the passage. It tells the listener what the Day already promised will hold, and what it will not.",
            "bn": "কুরতুবী একই যোগসূত্র দেখান ব্যাকরণের ভাষায়। তাঁর কথায়, ইয়াওমা শব্দটি নসব অবস্থায় আছে, কারণ এটি বদল, অর্থাৎ বিকল্প। আগের আয়াতের 'ইয়াওমাহুমুল্লাযী ফীহি ইউসআকূন', তাদের সেই দিন যেদিন তারা বজ্রাহত হবে, তার জায়গায় এটি বসেছে। বিকল্প শব্দটি আগের শব্দের জায়গা নেয় এবং একই জিনিসের দিকে ইঙ্গিত করে। তাবারীর ব্যাখ্যা ধরুন বা কুরতুবীর, ৫২:৪৬ এখানে নতুন কোনো দিন আনে না। যে দিনের কথা আগেই দেওয়া হয়েছে, সেদিন কী থাকবে আর কী থাকবে না, শ্রোতাকে শুধু সেটাই জানায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Resurrection or the Day of Death",
          "bn": "কিয়ামত, নাকি মৃত্যুর দিন"
        },
        "p": [
          {
            "en": "Which day is it? Three of the commentators fetched for this verse name the Day of Resurrection. At-Tabari says so in as many words. Ibn Kathir writes that the plotting and scheming they used in this world will not avail them anything on the Day of Resurrection, and the abridged English of his tafsir reads the Day of 52:45 the same way. As-Sa'di sets this world, where a plot may carry them a little while, against the Day of Resurrection, when it fades away.",
            "bn": "দিনটি কোন দিন? এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার তিনটি স্পষ্ট করে বলে কিয়ামতের দিন। তাবারী কথাটা সরাসরিই বলেন। ইবন কাসীর লেখেন, দুনিয়ায় তারা যে চক্রান্ত আর ফন্দি কাজে লাগিয়েছিল, কিয়ামতের দিন তা তাদের কোনো কাজে আসবে না। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণও ৫২:৪৫-এর দিনটিকে একইভাবে পড়ে। সা'দী দুটোকে পাশাপাশি রাখেন। দুনিয়ায় চক্রান্ত হয়তো কিছুদিন তাদের টিকিয়ে রাখে, আর কিয়ামতের দিন সেটা মিলিয়ে যায়।"
          },
          {
            "en": "Al-Baghawi reads it differently. Their plot will not benefit them yawm al-mawt, he writes, on the day of death, and no preventer will keep the punishment from them. On his reading, the Day is the hour each denier leaves this world, when whatever he had arranged stays behind with it. The Muyassar does not choose between them. It says only fi dhalika l-yawm, on that Day, and leaves the Day as unnamed as the verse leaves it.",
            "bn": "বাগাভী ভিন্নভাবে পড়েন। তিনি লেখেন, ইয়াওমাল মাওত, অর্থাৎ মৃত্যুর দিন তাদের চক্রান্ত তাদের কোনো উপকারে আসবে না, আর কোনো বাধাদানকারী তাদের থেকে আযাব ঠেকাতে পারবে না। তাঁর পাঠে দিনটি হলো সেই সময়, যখন প্রত্যেক অস্বীকারকারী দুনিয়া ছেড়ে যায়, আর তার সাজানো সবকিছু দুনিয়াতেই পড়ে থাকে। মুয়াসসার কোনো একটিকে বেছে নেয় না। শুধু বলে, ফী যালিকাল ইয়াওম, সেই দিনে। আয়াত যেমন দিনটির নাম বলেনি, মুয়াসসারও তেমনি নাম না বলে রেখে দেয়।"
          },
          {
            "en": "Both readings are in the sources, and this article does not settle between them. They share more than divides them. On either one, the Day comes to the deniers rather than being chosen by them. On either one, the plot that served them in this world is left behind, and no helper appears to stand in its place. The difference is whether the scene is the end of one person's life or the end of every life together.",
            "bn": "দুটো পাঠই সূত্রে আছে, আর এ লেখা এর কোনোটির পক্ষে রায় দেয় না। দুই পাঠে মিলের জায়গাই বেশি। যেটাই ধরুন, দিনটি অস্বীকারকারীদের কাছে আসে, তারা নিজেরা দিনটি বেছে নেয় না। যেটাই ধরুন, দুনিয়ায় যে চক্রান্ত তাদের কাজে লেগেছিল, তা পেছনে পড়ে থাকে, আর তার জায়গা নিতে কোনো সাহায্যকারী আসে না। পার্থক্য শুধু এখানে: দৃশ্যটা কি একজন মানুষের জীবনের শেষ, নাকি সব জীবনের একসঙ্গে শেষ।"
          }
        ]
      },
      {
        "h": {
          "en": "Schemes Laid Against the Messenger",
          "bn": "রাসূলের বিরুদ্ধে পাতা ফাঁদ"
        },
        "p": [
          {
            "en": "Kayduhum, their plot. Al-Qurtubi names what it was: ma kadu bihi an-Nabi ﷺ fi d-dunya, what they plotted against the Prophet ﷺ in this world. Ibn Kathir pairs two words for it, their kayd and their makr, the plotting and the scheming they put to use in this world. At-Tabari glosses it with the single word makr. Al-Qurtubi and Ibn Kathir agree on where it was made. It was laid here, in the life the deniers lived alongside the Prophet ﷺ, and the verse follows it to a place where it no longer works.",
            "bn": "কাইদুহুম, তাদের চক্রান্ত। কুরতুবী বলে দেন চক্রান্তটা কী ছিল: মা কাদূ বিহিন নাবিয়্যা ﷺ ফিদ দুনইয়া, দুনিয়ায় নবী ﷺ-এর বিরুদ্ধে তারা যে চক্রান্ত করেছিল। ইবন কাসীর এর জন্য দুটি শব্দ পাশাপাশি রাখেন, কাইদ আর মাকর: দুনিয়ায় তারা যে চক্রান্ত আর ফন্দি কাজে লাগিয়েছিল। তাবারী এর ব্যাখ্যা দেন এক শব্দে, মাকর। চক্রান্ত কোথায় তৈরি হয়েছিল, তা নিয়ে কুরতুবী আর ইবন কাসীর একমত। তৈরি হয়েছিল এখানেই, নবী ﷺ-এর সময়ে অস্বীকারকারীদের জীবনে। আয়াত সেটাকে অনুসরণ করে এমন এক জায়গায় নিয়ে যায়, যেখানে সেটা আর কাজ করে না।"
          },
          {
            "en": "The same word has already appeared in the passage. Earlier, 52:42 asked: or do they intend a plot? Then the disbelievers, they are the ones plotted against. That verse is taken up in the reflection on 52:42. It is enough to notice that the word returns, now with a possessive attached. It is no longer a plot in general that the verse speaks of, but their plot, the plot they actually made, carried forward to the Day where its worth is shown.",
            "bn": "এই শব্দটি অংশটিতে আগেও এসেছে। এর আগে ৫২:৪২ প্রশ্ন করেছিল: নাকি তারা চক্রান্ত করতে চায়? তাহলে কাফিররাই চক্রান্তের শিকার হবে। সে আয়াতের কথা আছে ৫২:৪২ আয়াতের আলোচনায়। এখানে শুধু এটুকু লক্ষ করার মতো যে শব্দটি ফিরে এসেছে, এবার সঙ্গে 'তাদের' জুড়ে। আয়াত এখন আর সাধারণ কোনো চক্রান্তের কথা বলছে না। বলছে তাদের চক্রান্তের কথা, যেটা তারা সত্যিই করেছিল, আর সেটাকে টেনে নিয়ে যাচ্ছে সেই দিনে, যেদিন তার আসল দাম দেখা যাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither a Little Nor Much",
          "bn": "কমও না, বেশিও না"
        },
        "p": [
          {
            "en": "La yughni 'anhum, it will not avail them. The commentators gloss the verb three ways. Ibn Kathir uses two of them: la yanfa'uhum, it will not benefit them, and la yujdi 'anhum, it will be of no use to them. Al-Baghawi has the first. At-Tabari and the Muyassar use la yadfa', it will not push away: their plot will turn back nothing of Allah's punishment from them. Benefit, use, defence. Each gloss closes a different door, and the verse closes them all with one verb.",
            "bn": "লা ইউগনী আনহুম, তাদের কোনো কাজে আসবে না। তাফসীরকারেরা ক্রিয়াটির ব্যাখ্যা দেন তিনটি শব্দে। ইবন কাসীর দুটি ব্যবহার করেন: লা ইয়ানফাউহুম, তাদের উপকার করবে না, আর লা ইউজদী আনহুম, তাদের কোনো কাজে লাগবে না। বাগাভী প্রথমটি নেন। তাবারী আর মুয়াসসার বলেন লা ইয়াদফা, ঠেকাবে না: তাদের চক্রান্ত আল্লাহর আযাবের কিছুই তাদের থেকে সরাতে পারবে না। উপকার, কাজে লাগা, ঠেকানো। প্রতিটি ব্যাখ্যা আলাদা একটা দরজা বন্ধ করে, আর আয়াত একটিমাত্র ক্রিয়া দিয়ে সবগুলো বন্ধ করে দেয়।"
          },
          {
            "en": "Shay'an, anything, closes the clause, and as-Sa'di draws out its reach: la qalilan wa la kathiran, neither a little nor much. A plot that failed in part would still leave something to show for it. This one leaves nothing; there is no partial return to be had from it. The abridged English of Ibn Kathir puts it the same way, saying that their deceit and plots they planned in this life shall not help them in the least.",
            "bn": "শাইআন, কিছুই, শব্দটি দিয়ে বাক্যাংশটি শেষ হয়, আর সা'দী এর বিস্তার খুলে দেখান: লা কালীলান ওয়া লা কাসীরান, কমও না, বেশিও না। কোনো চক্রান্ত আংশিক ব্যর্থ হলেও হাতে কিছু না কিছু থাকে। এখানে কিছুই থাকে না, আংশিক লাভের কোনো সুযোগ নেই। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণও একই কথা বলে: দুনিয়ার জীবনে তারা যে প্রতারণা আর চক্রান্ত করেছিল, তা তাদের সামান্যতম সাহায্যও করবে না।"
          },
          {
            "en": "As-Sa'di then sets the two worlds side by side. In this world, he says, a plot may be found among them by which they live for a short time, ya'ishuna bihi zamanan qalilan. On the Day of Resurrection their plot yadmahillu, wastes away, and their efforts tabtulu, come to nothing. His point is not that scheming never works. It does work, here, for a little while. The verse speaks of the Day when that little while is over.",
            "bn": "এরপর সা'দী দুই জগৎকে পাশাপাশি রাখেন। তিনি বলেন, দুনিয়ায় তাদের মধ্যে এমন চক্রান্ত থাকতে পারে, যার জোরে তারা অল্প কিছুকাল টিকে থাকে, ইয়াঈশূনা বিহী যামানান কালীলা। কিয়ামতের দিন তাদের চক্রান্ত ইয়াদমাহিল্লু, ক্ষয়ে মিলিয়ে যায়, আর তাদের সব চেষ্টা তাবতুলু, নিষ্ফল হয়ে যায়। তাঁর কথা এই নয় যে ফন্দি কখনো কাজ করে না। করে, এখানে, অল্প কিছুদিনের জন্য। আয়াত কথা বলছে সেই দিনের, যেদিন সেই অল্প কিছুদিন ফুরিয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Helper, No Avenger",
          "bn": "সাহায্যকারী নেই, প্রতিশোধ নেওয়ারও কেউ নেই"
        },
        "p": [
          {
            "en": "Wa la hum yunsarun, nor will they be helped. The verb is passive, so the clause is not about what they can do but about what nobody will do for them. At-Tabari spells out what that help would have been. No helper will come to their aid, he says, fa-yastaqida lahum, and so take revenge for them on those who punished them and laid the penalty on them. On his reading, the missing help is the ally who would settle the score for them afterwards.",
            "bn": "ওয়া লা হুম ইউনসারূন, আর তারা সাহায্যও পাবে না। ক্রিয়াটি কর্মবাচ্যে, তাই বাক্যাংশটি তারা কী করতে পারবে তা নিয়ে নয়, বরং কেউ তাদের জন্য কী করবে না তা নিয়ে। সেই সাহায্যটা কেমন হতো, তাবারী তা খুলে বলেন। তাঁর কথায়, কোনো সাহায্যকারী তাদের পাশে দাঁড়াবে না, ফা-ইয়াসতাকীদা লাহুম, যে তাদের হয়ে প্রতিশোধ নেবে তাদের কাছ থেকে, যারা তাদের আযাব দিয়েছে ও সাজা দিয়েছে। তাঁর পাঠে যে সাহায্য থাকবে না, তা হলো এমন মিত্র, যে পরে তাদের হয়ে হিসাব চুকিয়ে দিত।"
          },
          {
            "en": "Al-Qurtubi adds two words, min Allah: they will not be helped against Allah. The Muyassar says no helper will help them against Allah's punishment, and as-Sa'di that they will find no help against Allah's punishment. Al-Baghawi, on his day-of-death reading, says no preventer will keep the punishment from them. These are shades of one meaning: protection before the punishment lands, or redress after it. None of the readings leaves a helper standing.",
            "bn": "কুরতুবী দুটি শব্দ যোগ করেন, মিনাল্লাহ: আল্লাহর বিরুদ্ধে তারা কোনো সাহায্য পাবে না। মুয়াসসার বলে, আল্লাহর আযাব থেকে বাঁচাতে কোনো সাহায্যকারী তাদের সাহায্য করবে না। সা'দীও বলেন, আল্লাহর আযাবের বিরুদ্ধে তারা কোনো সাহায্য পাবে না। বাগাভী, মৃত্যুর দিন ধরে নিয়ে, বলেন কোনো বাধাদানকারী তাদের থেকে আযাব ঠেকাতে পারবে না। এগুলো একই অর্থের নানা রং। কেউ বলছেন আযাব নেমে আসার আগে রক্ষা, কেউ বলছেন পরে প্রতিকার। কোনো পাঠেই একজন সাহায্যকারীও টিকে থাকে না।"
          },
          {
            "en": "So the verse names two losses. The first clause takes away what they had built for themselves; the second takes away whoever they hoped would stand with them. Someone facing a reckoning tends to reach for one or the other, his own cleverness or his own people. The verse names both and closes both, on the Day that 52:45 promised. What it leaves unsaid is that the only help that would count is help from the One they had opposed.",
            "bn": "তাহলে আয়াত দুটি ক্ষতির কথা বলে। প্রথম বাক্যাংশ কেড়ে নেয় যা তারা নিজেরা গড়ে তুলেছিল। দ্বিতীয়টি কেড়ে নেয় তাদের, যাদের পাশে পাওয়ার আশা তারা করেছিল। হিসাবের মুখোমুখি হলে মানুষ সাধারণত এ দুটোর একটির দিকে হাত বাড়ায়: নিজের চালাকি, নয়তো নিজের লোকজন। আয়াত দুটোরই নাম নেয়, আর ৫২:৪৫-এ যে দিনের কথা দেওয়া হয়েছিল, সেদিন দুটোই বন্ধ করে দেয়। মুখে না বলেও আয়াত বুঝিয়ে দেয়, সেদিন কাজে আসত কেবল তাঁরই সাহায্য, যাঁর বিরোধিতা তারা করেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Narrations, and the Verse After",
          "bn": "বর্ণনার খোঁজ, আর পরের আয়াত"
        },
        "p": [
          {
            "en": "No tafsir fetched for this verse attaches a hadith to it, and none gives an occasion of revelation for it, so the verse is read here from its place in the passage. Ibn Kathir's abridged English for this group of verses does carry narrations, but they belong to 52:48 and 52:49, on glorifying Allah on rising and at the setting of the stars. They are not attached to this verse and are not used for it.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটি এর সঙ্গে কোনো হাদীস যুক্ত করে না, আর কোনোটি এর নাযিলের প্রেক্ষাপটও বলে না। তাই এখানে আয়াতটি পড়া হচ্ছে অংশটির ভেতরে তার অবস্থান থেকে। আয়াতগুলোর এই দলের জন্য ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে কিছু বর্ণনা আছে বটে, তবে সেগুলো ৫২:৪৮ ও ৫২:৪৯-এর, ওঠার সময় এবং তারা অস্ত যাওয়ার সময় আল্লাহর তাসবীহ নিয়ে। সেগুলো এ আয়াতের সঙ্গে যুক্ত নয়, তাই এখানে ব্যবহার করা হয়নি।"
          },
          {
            "en": "The next verse, 52:47, says that for those who do wrong there is a punishment before that. The reflection on 52:47 takes it up; here, two of the sources point the way. A footnote by Muhammad Taqi Usmani in Ma'arif al-Qur'an takes it as punishments met in this world, such as famines and the defeat at Badr. Ibn Kathir cites 32:21 beside it, on tasting a nearer punishment before the greater punishment. After that, 52:48 turns to the Prophet ﷺ with the command to be patient.",
            "bn": "পরের আয়াত ৫২:৪৭ বলে, যারা যুলুম করে তাদের জন্য এর আগেও আযাব আছে। সে কথা আছে ৫২:৪৭ আয়াতের আলোচনায়। এখানে দুটি সূত্র পথ দেখায়। মাআরিফুল কুরআনে মুহাম্মাদ তাকী উসমানীর এক টীকা একে দুনিয়াতেই পাওয়া শাস্তি হিসেবে পড়ে, যেমন দুর্ভিক্ষ আর বদরের পরাজয়। ইবন কাসীর এর পাশে ৩২:২১ উল্লেখ করেন, বড় আযাবের আগে নিকটতর আযাবের স্বাদ নিয়ে। এরপর ৫২:৪৮ নবী ﷺ-এর দিকে ফেরে সবরের নির্দেশ নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "What I Am Leaning On",
          "bn": "আমি কিসের উপর ভর দিয়ে আছি"
        },
        "p": [
          {
            "en": "First, a plain word on what this verse does not do. It describes the deniers who schemed against the Prophet ﷺ, and what their scheming will be worth on the Day it names. It describes them and licenses nothing against any person or community living today. It hands no reader a verdict on a neighbour, a rival or an opponent. Its use for a reader now is as a warning to oneself, about what one is relying on.",
            "bn": "আগে একটা কথা সোজাসুজি বলে রাখা দরকার, এ আয়াত কী করে না। আয়াতটি বর্ণনা দেয় সেই অস্বীকারকারীদের, যারা নবী ﷺ-এর বিরুদ্ধে চক্রান্ত করেছিল, আর বলে যে দিনের কথা এখানে এসেছে, সেদিন তাদের চক্রান্তের দাম কী হবে। এটুকুই তার বর্ণনা। আজ বেঁচে থাকা কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। প্রতিবেশী, প্রতিদ্বন্দ্বী বা বিরোধী কারও উপর রায় দেওয়ার অধিকারও কোনো পাঠককে দেয় না। আজকের পাঠকের জন্য এর কাজ হলো নিজেকে সতর্ক করা: আমি কিসের উপর ভরসা করে আছি।"
          },
          {
            "en": "The question it leaves is plain. What am I relying on that only works in this world? A plan that depends on nobody noticing. A habit of getting my way through pressure or cleverness. A friend I expect to cover for me. As-Sa'di is honest about such things: they can keep a person going for a while. The verse does not deny the while. It asks what happens when the while is over and nothing I arranged comes with me.",
            "bn": "প্রশ্নটা সহজ। আমি এমন কিসের উপর ভরসা করছি, যা শুধু এই দুনিয়াতেই কাজ করে? এমন কোনো পরিকল্পনা, যা টিকে আছে কেউ খেয়াল করবে না এই ভরসায়। চাপ দিয়ে বা চালাকি করে নিজের কাজ আদায়ের অভ্যাস। এমন কোনো বন্ধু, যে আমার দোষ ঢেকে দেবে বলে আশা করি। সা'দী এসব নিয়ে খোলাখুলি কথা বলেন: এগুলো কিছুদিন মানুষকে টিকিয়ে রাখতে পারে। আয়াত সেই কিছুদিনকে অস্বীকার করে না। শুধু জিজ্ঞেস করে, কিছুদিন ফুরিয়ে গেলে কী হবে, যখন আমার সাজানো কিছুই আমার সঙ্গে যাবে না।"
          },
          {
            "en": "If the help that will be missing on that Day is help against Allah, then the only safety worth seeking is with Him, and the time to seek it is now. What is built against the truth may stand for a while, and the people who built it may look secure. The hope this verse leaves is to have built nothing that needs its scheming to succeed, and to meet the Day leaning on nothing but Him.",
            "bn": "সেদিন যে সাহায্য থাকবে না, তা যদি হয় আল্লাহর বিরুদ্ধে সাহায্য, তাহলে নিরাপত্তা খোঁজার জায়গা একটাই, তিনি নিজে। আর খোঁজার সময় এখনই। সত্যের বিরুদ্ধে যা গড়া হয়, তা কিছুকাল দাঁড়িয়ে থাকতে পারে, আর যারা গড়ে, তাদের নিশ্চিন্তও দেখাতে পারে। এ আয়াত যে আশা রেখে যায় তা হলো, এমন কিছু না গড়া, যার টিকে থাকা কোনো চক্রান্তের সফলতার উপর নির্ভর করে। আর সেই দিনের মুখোমুখি হওয়া শুধু তাঁরই উপর ভর দিয়ে।"
          }
        ]
      }
    ]
  },
  "52:47": {
    "sections": [
      {
        "h": {
          "en": "A Second Warning, Nearer",
          "bn": "আরেকটি সতর্কবাণী, আরও কাছের"
        },
        "p": [
          {
            "en": "Wa-inna lil-ladhina zalamu 'adhaban duna dhalika wa-lakinna aktharahum la ya'lamun: and for those who have wronged there is a punishment before that, but most of them do not know. The two verses before this one look ahead to a single Day. In 52:45 the deniers are left until they meet it, and in 52:46 their plotting is of no use on it. Then 52:47 turns back from that Day to the time before it. As-Sa'di marks the step: having mentioned the punishment of the wrongdoers at the Resurrection, Allah tells us that they have a punishment short of that one.",
            "bn": "ওয়া ইন্না লিল্লাযীনা যালামূ আযাবান দূনা যালিকা ওয়ালাকিন্না আকসারাহুম লা ইয়ালামূন: যারা যুলুম করেছে, তাদের জন্য এর আগেও আযাব আছে, কিন্তু তাদের অধিকাংশই জানে না। আগের দুই আয়াতের চোখ একটি দিনের দিকে। ৫২:৪৫ আয়াতে অস্বীকারকারীদের ছেড়ে দেওয়া হয় সেদিনের দেখা পাওয়া পর্যন্ত, আর ৫২:৪৬ আয়াত বলে, সেদিন তাদের চক্রান্ত কোনো কাজে আসবে না। ৫২:৪৭ সেই দিন থেকে ফিরে আসে তার আগের সময়ে। সা'দী ধাপটা ধরিয়ে দেন: কিয়ামতে যালিমদের আযাবের কথা বলার পর আল্লাহ জানালেন, তার আগেও তাদের জন্য আযাব আছে।"
          },
          {
            "en": "The people meant are described by an act: alladhina zalamu, those who wronged. Al-Qurtubi explains the verb here as disbelieved, and at-Tabari's closing paraphrase likewise has those who disbelieved in Allah. At-Tabari also says that they wronged themselves by that disbelief, so the harm falls on the wrongdoer himself. When he comes to hunger among the possible punishments, he speaks of the disbelievers of Quraysh. On these readings the verse is not speaking of everyone who has ever done a wrong. It speaks of people who had rejected the message they were hearing.",
            "bn": "কাদের কথা, তা বোঝানো হয়েছে তাদের কাজ দিয়ে: আল্লাযীনা যালামূ, যারা যুলুম করেছে। কুরতুবী এখানে শব্দটির অর্থ করেন, যারা কুফরি করেছে। তাবারীর শেষ ব্যাখ্যাতেও আছে, যারা আল্লাহর সঙ্গে কুফরি করেছে। তাবারী আরও বলেন, সেই কুফরি দিয়ে তারা নিজেদের উপরই যুলুম করেছে। ক্ষতিটা তাই যালিমের নিজেরই। সম্ভাব্য আযাবের মধ্যে ক্ষুধার প্রসঙ্গে এসে তিনি কুরাইশের কাফিরদের কথা বলেন। এই ব্যাখ্যাগুলো ধরলে, জীবনে কখনো কোনো অন্যায় করেছে এমন সবার কথা আয়াতটি বলছে না। বলছে তাদের কথা, যারা কানে শোনা বার্তাটাই ফিরিয়ে দিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Before, Besides, or Lighter",
          "bn": "আগে, আলাদা, নাকি হালকা"
        },
        "p": [
          {
            "en": "Much turns on the small word duna. Ibn Kathir explains it as before that, in the life of this world, and al-Baghawi likewise: a worldly punishment before that of the Hereafter. At-Tabari places it before the Day on which they are struck senseless, which he identifies as the Day of Resurrection. Al-Qurtubi first records, as something said, that it means before their death. The difference is small but real. Before death leaves only this life; before the Resurrection leaves room for what lies in between.",
            "bn": "ছোট্ট শব্দ দূনা, অথচ অনেক কিছু এর উপর নির্ভর করে। ইবন কাসীরের ব্যাখ্যায় এর মানে তার আগে, দুনিয়ার জীবনেই। বাগাভীও তা-ই বলেন: আখিরাতের আযাবের আগে দুনিয়ার আযাব। তাবারীর মতে এ আযাব সেই দিনের আগে, যেদিন তারা বেহুঁশ হয়ে পড়বে, আর সে দিনটি কিয়ামত। কুরতুবী প্রথমে 'বলা হয়েছে' বলে আরেকটি অর্থ আনেন: তাদের মৃত্যুর আগে। তফাতটা ছোট, তবে আছে। মৃত্যুর আগে বললে শুধু এই জীবনটুকু থাকে। কিয়ামতের আগে বললে মৃত্যু আর পুনরুত্থানের মাঝের সময়টাও এসে যায়।"
          },
          {
            "en": "Al-Qurtubi then adds two more senses. After listing the reports that explain the punishment as calamity, hunger, killing or the grave, he says that duna here means ghayr, other than: a punishment besides that one. It is also said, he writes, that the meaning is a punishment lighter than that of the Hereafter. So one word may mark time, difference or weight. These senses need not cancel one another, but each is reported as an explanation of its own.",
            "bn": "কুরতুবী এর সঙ্গে আরও দুটি অর্থ যোগ করেন। আযাবটি বিপদ, ক্ষুধা, হত্যা না কবরের আযাব, এই বর্ণনাগুলো সাজানোর পর তিনি বলেন, এখানে দূনা মানে গাইর, অর্থাৎ ওটা ছাড়া অন্য এক আযাব। আবার এ-ও বলা হয়েছে, তিনি লেখেন, এর মানে আখিরাতের আযাবের চেয়ে হালকা আযাব। একটি শব্দ তাহলে সময় বোঝাতে পারে, ভিন্নতা বোঝাতে পারে, ওজনও বোঝাতে পারে। অর্থগুলো একে অন্যকে বাতিল করে না, তবে প্রতিটিই বর্ণিত হয়েছে আলাদা ব্যাখ্যা হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ibn 'Abbas Hears the Grave",
          "bn": "ইবন আব্বাসের কাছে কবরের আযাব"
        },
        "p": [
          {
            "en": "What is this punishment? At-Tabari opens by saying that the interpreters differed, and the first answer he records is the punishment of the grave. He reports it from al-Bara' (RA), and from Ibn 'Abbas (RA) by several chains. In the first, Ibn 'Abbas explains the words as the punishment of the grave before the punishment of the Day of Resurrection. In two others, both through Qatada, he used to tell people that the punishment of the grave is found in the Book of Allah, and he pointed to this verse.",
            "bn": "কী সেই আযাব? তাবারী শুরুতেই বলেন, এ নিয়ে ব্যাখ্যাকারদের মধ্যে মতভেদ আছে। প্রথম যে উত্তর তিনি আনেন, তা হলো কবরের আযাব। কথাটি তিনি বর্ণনা করেন বারা (রাঃ) থেকে, আর ইবন আব্বাস (রাঃ) থেকে একাধিক সনদে। এক সনদে ইবন আব্বাস (রাঃ) শব্দগুলোর ব্যাখ্যা করেন এভাবে: কিয়ামতের দিনের আযাবের আগে কবরের আযাব। আরও দুটি সনদ এসেছে কাতাদার মাধ্যমে। সেখানে তিনি মানুষকে বলতেন, কবরের আযাবের কথা আল্লাহর কিতাবেই আছে, আর প্রমাণ হিসেবে এই আয়াতটি দেখাতেন।"
          },
          {
            "en": "Al-Baghawi also gives this answer from al-Bara' ibn 'Azib, and al-Qurtubi gives it from Ibn 'Abbas, al-Bara' and 'Ali (RA). These are explanations by Companions; none of the commentaries read here attaches to this verse a saying of the Prophet ﷺ about the grave. The verse itself does not use the word. The reflections on 40:46, 20:124, 14:27, 102:1 and 102:2 take the subject up, so no description of that state is added here.",
            "bn": "বাগাভীও বারা ইবন আযিব (রাঃ) থেকে এই উত্তর এনেছেন। কুরতুবী এনেছেন ইবন আব্বাস, বারা ও আলী (রাঃ) থেকে। এগুলো সাহাবীদের ব্যাখ্যা। কবর নিয়ে নবী ﷺ-এর কোনো বাণী এখানে পড়া তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে জোড়েনি। আয়াতে কবর শব্দটিও নেই। এ প্রসঙ্গে অন্য আয়াতও পড়া হয়। ৪০:৪৬, ২০:১২৪, ১৪:২৭ আর ১০২:১ ও ১০২:২ আয়াতের আলোচনায় বিষয়টি এসেছে। তাই সেই অবস্থার কোনো বিবরণ এখানে যোগ করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Hunger, Killing, or Loss",
          "bn": "ক্ষুধা, হত্যা, নাকি হারানো"
        },
        "p": [
          {
            "en": "The other answers stay in this world. Mujahid says hunger, in at-Tabari's report, and al-Qurtubi gives his view as hunger and hardship for seven years. Al-Baghawi has nearly the same from ad-Dahhak: hunger and drought for seven years. Another answer is killing. Al-Qurtubi reports it from Ibn 'Abbas without naming an occasion, while al-Baghawi reports it from him as the killing on the day of Badr. So two explanations, killing and the grave, are carried from the same Companion.",
            "bn": "বাকি উত্তরগুলো এই দুনিয়ারই। তাবারীর বর্ণনায় মুজাহিদ বলেন, ক্ষুধা। কুরতুবী তাঁর মত আনেন এভাবে: ৭ বছরের ক্ষুধা ও কষ্ট। বাগাভী প্রায় একই কথা এনেছেন দাহহাক থেকে: ৭ বছরের ক্ষুধা ও অনাবৃষ্টি। আরেকটি উত্তর হলো হত্যা। কুরতুবী এটি ইবন আব্বাস (রাঃ) থেকে আনেন, কোনো ঘটনার নাম না করে। বাগাভী তাঁর থেকেই আনেন বদরের দিনের হত্যা হিসেবে। একই সাহাবী থেকে তাহলে দুটি আলাদা ব্যাখ্যা এসেছে, হত্যা আর কবরের আযাব।"
          },
          {
            "en": "Ibn Zayd's answer is the broadest of these. In at-Tabari it is the loss of wealth and children in this world. In al-Qurtubi it is the calamities of this world: pains, illnesses, trials, and the loss of wealth and children. Such things reach every household, believing or not, and a reader may well feel uneasy at finding them on this list. Ibn Zayd did not stop there. What he added, preserved by at-Tabari, is taken up further on, because without it his explanation is easy to misuse.",
            "bn": "এগুলোর মধ্যে ইবন যায়দের উত্তরটাই সবচেয়ে বিস্তৃত। তাবারীর বর্ণনায় তা হলো দুনিয়াতে সম্পদ ও সন্তান হারানো। কুরতুবীর বর্ণনায় দুনিয়ার নানা বিপদ: ব্যথা, রোগ, পরীক্ষা, সম্পদ ও সন্তান হারানো। এসব তো মুমিন-অমুমিন সব ঘরেই আসে। এমন তালিকায় এগুলো দেখে পাঠকের মনে অস্বস্তি জাগতেই পারে। ইবন যায়দ অবশ্য এখানেই থামেননি। তিনি এর সঙ্গে আরও কিছু বলেছেন, তাবারী তা ধরে রেখেছেন। সে কথা একটু পরে আসছে, কারণ সেটুকু বাদ দিলে তাঁর ব্যাখ্যার ভুল ব্যবহার খুব সহজ।"
          }
        ]
      },
      {
        "h": {
          "en": "No Single Kind Is Named",
          "bn": "কোনো একটির নাম বলা হয়নি"
        },
        "p": [
          {
            "en": "Having set out the answers, at-Tabari does not pick one. What is right in his view is that Allah told of a punishment for them before the Day of Resurrection, and each thing named comes before that Day: the punishment of the grave, because it is in the barzakh, the state between death and rising; the hunger that struck the disbelievers of Quraysh; and the calamities that reach them in themselves, their wealth and their children. Allah did not single out one kind and leave another, he says, but spoke generally.",
            "bn": "উত্তরগুলো সাজিয়ে তাবারী কোনো একটিকে বেছে নেন না। তাঁর মতে সঠিক কথা হলো, আল্লাহ তাদের জন্য কিয়ামতের আগের এক আযাবের কথা জানিয়েছেন, আর যা যা বলা হয়েছে সবই কিয়ামতের আগের। কবরের আযাব আগের, কারণ তা বারযাখে, মানে মৃত্যু আর পুনরুত্থানের মাঝের অবস্থায়। কুরাইশের কাফিরদের উপর আসা ক্ষুধাও আগের। তাদের জান, মাল ও সন্তানের উপর আসা বিপদও আগের। তিনি বলেন, আল্লাহ এক ধরনকে আলাদা করে আরেক ধরনকে বাদ দেননি, কথাটা বলেছেন ব্যাপকভাবে।"
          },
          {
            "en": "Two others leave it open in the same way. As-Sa'di says the words take in the punishment of this world, by killing, captivity and being driven from home, and the punishment of the barzakh and the grave. The Muyassar lists killing, captivity and the punishment of the barzakh, and then adds: and other than that. Ibn Kathir's explanation speaks of this world alone. Al-Baghawi's own gloss does too, though he goes on to cite al-Bara' on the grave. How far the word reaches is a real difference, and it is left here as the sources leave it.",
            "bn": "আরও দুটি তাফসীর একইভাবে দরজা খোলা রাখে। সা'দী বলেন, কথাটির মধ্যে দুনিয়ার আযাব আছে, যেমন হত্যা, বন্দিত্ব ও ঘরবাড়ি থেকে উচ্ছেদ, আবার বারযাখ ও কবরের আযাবও আছে। মুয়াসসার হত্যা, বন্দিত্ব ও বারযাখের আযাবের নাম করে শেষে জুড়ে দেয়: এবং এ ছাড়া আরও কিছু। ইবন কাসীরের ব্যাখ্যা কেবল দুনিয়ার কথা বলে। বাগাভীর নিজের কথাও তা-ই, যদিও পরে তিনি কবরের আযাব নিয়ে বারা (রাঃ)-এর মত আনেন। শব্দটির পরিধি কতদূর, তা নিয়ে মতভেদ সত্যিই আছে। সূত্রগুলো যেভাবে রেখেছে, এখানেও সেভাবেই রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "What Most of Them Miss",
          "bn": "অধিকাংশ যা টের পায় না"
        },
        "p": [
          {
            "en": "Wa-lakinna aktharahum la ya'lamun, but most of them do not know. The verse does not say what it is that they do not know, and the commentators fill the space. At-Tabari: that they will taste that punishment. Al-Qurtubi and al-Baghawi: that the punishment is coming down on them. Al-Qurtubi adds another view, introduced with it is said: they do not know what they are heading towards. The first answers concern something that will happen to them; the last concerns a direction, the end of the road they are already on.",
            "bn": "ওয়ালাকিন্না আকসারাহুম লা ইয়ালামূন: কিন্তু তাদের অধিকাংশই জানে না। কী জানে না, আয়াত তা বলেনি। তাফসীরকারেরা সেই জায়গাটা পূরণ করেন। তাবারী বলেন, তারা জানে না যে এ আযাব তাদের ভোগ করতে হবে। কুরতুবী ও বাগাভী বলেন, আযাব যে তাদের উপর নামছে, তা তারা জানে না। কুরতুবী 'বলা হয়েছে' বলে আরেকটি মত আনেন: তারা জানে না, তারা কোন পরিণতির দিকে যাচ্ছে। প্রথম উত্তরগুলো এমন কিছু নিয়ে, যা তাদের উপর ঘটবে। শেষেরটা গন্তব্য নিয়ে: যে পথে তারা হাঁটছে, তার শেষ কোথায়।"
          },
          {
            "en": "As-Sa'di draws out what the ignorance does. Because of it, he says, they stayed on what brings the punishment and the severity of the penalty. On his reading, not knowing is no harmless gap; it is what keeps people in place. Someone who sees where a road leads may turn off it; someone who does not see has no reason to. Notice too that the verse says most, not all. None of the commentaries read here remarks on that word, but it stands in the text.",
            "bn": "এই না জানার ফল কী, সা'দী তা দেখান। তিনি বলেন, এ কারণেই তারা এমন কাজে লেগে রইল, যা আযাব আর কঠিন শাস্তি ডেকে আনে। তাঁর ব্যাখ্যায় না জানাটা নিরীহ কোনো ঘাটতি নয়, এটাই মানুষকে এক জায়গায় আটকে রাখে। পথের শেষ যে দেখতে পায়, সে মোড় ঘুরতে পারে। যে দেখে না, তার ঘোরার কারণও থাকে না। আরেকটা জিনিস খেয়াল করার মতো: আয়াত বলছে অধিকাংশ, সবাই নয়। এখানে পড়া কোনো তাফসীর শব্দটি নিয়ে কিছু বলেনি, তবু শব্দটা আয়াতে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Trouble Lifts",
          "bn": "কষ্টটা কী চাইছিল"
        },
        "p": [
          {
            "en": "Ibn Kathir gives the not knowing a different object, and it is the most searching of the explanations. Beside this verse he cites 32:21, where a nearer punishment is tasted before the greater, so that perhaps they will return. Then he explains: Allah punishes them in this world and tries them in it with calamities so that they may return and turn back, but they do not understand what is wanted of them. When what they were in is lifted from them, they go back to the worst of what they used to be upon.",
            "bn": "ইবন কাসীরের কাছে না জানার বিষয়টাই অন্য, আর তাঁর ব্যাখ্যা মনকে সবচেয়ে বেশি নাড়া দেয়। এ আয়াতের পাশে তিনি ৩২:২১ আনেন। সেখানে বড় আযাবের আগে কাছের আযাব আস্বাদন করানোর কথা আছে, যাতে তারা ফিরে আসে। তারপর তিনি বলেন, আল্লাহ তাদের দুনিয়াতে শাস্তি দেন, বিপদ দিয়ে পরীক্ষা করেন, যাতে তারা ফিরে আসে ও তাঁর দিকে ঝোঁকে। কিন্তু তাদের কাছে কী চাওয়া হচ্ছে, তারা তা বোঝে না। যে কষ্টে ছিল তা সরে গেলে তারা ফিরে যায় নিজেদের আগের সবচেয়ে মন্দ অবস্থায়।"
          },
          {
            "en": "On this reading the hardship carried a request, and the request went unread. They knew that they had suffered but not what the suffering asked for, so relief arrived as though nothing had been asked. The Qur'an ties hardship to such a hope elsewhere too: in 6:42 peoples are seized with distress so that they might humble themselves, and in 6:43 their hearts harden instead. The reflections on those two verses follow that thread, and that on 32:22 begins where 32:21 ends.",
            "bn": "এভাবে পড়লে কষ্টটার ভেতরে একটা চাওয়া ছিল, আর সেই চাওয়া কেউ পড়ে দেখেনি। কষ্ট যে পেয়েছে, তা তারা জানত। কষ্টটা কী চাইছিল, সেটাই ধরতে পারেনি। তাই স্বস্তি এল, যেন কেউ কিছু চায়ইনি। কুরআন অন্য জায়গাতেও কষ্টের সঙ্গে এমন আশা জুড়েছে। ৬:৪২ আয়াতে বিভিন্ন জাতিকে দুঃখকষ্টে ধরা হয়, যাতে তারা বিনীত হয়। ৬:৪৩ আয়াতে উল্টো তাদের অন্তর শক্ত হয়ে যায়। ওই দুই আয়াতের আলোচনা সে সূত্র ধরে এগোয়। আর ৩২:২২ আয়াতের আলোচনা শুরু হয় ৩২:২১ যেখানে শেষ, সেখান থেকে।"
          },
          {
            "en": "Ibn Kathir adds two narrations. The first he introduces only as coming in some hadiths, on a hypocrite's illness and recovery. A long report in Abu Dawud (3089) includes that topic; its chain names one narrator only as a man of Syria called Abu Manzur, and no grading from Abu Dawud comes with it. The second he calls a divine athar, on a servant who goes unpunished, and he gives no source for it. Both are noted for their topic alone. Neither may be turned on someone who is ill.",
            "bn": "ইবন কাসীর এর সঙ্গে দুটি বর্ণনা আনেন। প্রথমটির পরিচয় দেন শুধু 'কোনো কোনো হাদীসে এসেছে' বলে, বিষয় মুনাফিকের অসুখ ও সেরে ওঠা। আবু দাউদের একটি দীর্ঘ বর্ণনায় (৩০৮৯) প্রসঙ্গটি আছে। তার সনদে একজন বর্ণনাকারীর পরিচয় কেবল এটুকু: সিরিয়ার এক লোক, যাকে আবু মানযূর বলা হয়। আবু দাউদের কোনো মান নির্ণয়ও এর সঙ্গে নেই। দ্বিতীয়টিকে তিনি বলেন ইলাহী আসার, বিষয় এমন বান্দা যার শাস্তি হচ্ছে না। এর কোনো সূত্র তিনি দেননি। দুটিরই শুধু বিষয়টুকু জানানো হলো। কোনো অসুস্থ মানুষের দিকে এগুলো তাক করা চলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Blow, Two Meanings",
          "bn": "আঘাত একই, অর্থ দুই রকম"
        },
        "p": [
          {
            "en": "Here Ibn Zayd's addition matters. Having explained the punishment as the loss of wealth and children, he says that for the believers these things are reward and recompense with Allah, and he sets their calamities apart from the calamities of these people, which Allah hastened for them in this world. He then recited the verse that begins, so let not their wealth or their children impress you, which is 9:55. Seen from outside, the event can be identical: an empty store, a child's grave. What it is with Allah is not identical.",
            "bn": "ইবন যায়দের বাড়তি কথাটা এখানেই দরকার। আযাবের ব্যাখ্যায় সম্পদ ও সন্তান হারানোর কথা বলে তিনি যোগ করেন, মুমিনদের জন্য এগুলো আল্লাহর কাছে পুরস্কার ও সওয়াব। মুমিনদের বিপদকে তিনি আলাদা রাখেন এই লোকদের বিপদ থেকে, যা আল্লাহ তাদের জন্য দুনিয়াতেই এগিয়ে এনেছেন। তারপর তিনি সেই আয়াত পড়েন, যার শুরু: তাদের সম্পদ ও সন্তান যেন তোমাকে মুগ্ধ না করে। আয়াতটি ৯:৫৫। বাইরে থেকে দেখলে ঘটনা হুবহু এক হতে পারে: শূন্য ভাঁড়ার, সন্তানের কবর। কিন্তু আল্লাহর কাছে তার অর্থ এক নয়।"
          },
          {
            "en": "A sound narration gives the believer the same hope, though it is general and no commentary read here attaches it to this verse. In al-Bukhari (5641) the Prophet ﷺ teaches that a Muslim's tiredness, illness, grief and hurt, down to the prick of a thorn, become a means by which Allah wipes away some of his sins. The reflection on 42:30 gives its wording. A believer who reads 52:47 from a sickbed should hear that narration beside it.",
            "bn": "একটি সহীহ বর্ণনা মুমিনকে একই আশা দেয়। তবে তা সাধারণ, এখানে পড়া কোনো তাফসীর একে এ আয়াতের সঙ্গে জোড়েনি। বুখারীতে (৫৬৪১) নবী ﷺ শেখান, মুসলিমের ক্লান্তি, অসুখ, দুঃখ ও কষ্ট, এমনকি একটা কাঁটার খোঁচাও এমন উপায় হয়ে যায়, যা দিয়ে আল্লাহ তার কিছু গুনাহ মুছে দেন। এর পুরো পাঠ আছে ৪২:৩০ আয়াতের আলোচনায়। কোনো মুমিন যদি রোগশয্যায় শুয়ে ৫২:৪৭ পড়েন, তাঁর পাশে এই বর্ণনাটিও থাকা চাই।"
          },
          {
            "en": "So this needs saying plainly. The verse describes what Allah told of those deniers, and it licenses nothing against any living person or community. Nobody may point to an illness, a loss, a famine, a war or a death, his own or another's, and declare it to be this punishment. The commentators were explaining a revealed verse about the people it describes; no revelation comes to us about a neighbour's hospital bed. Those who are hungry, bereaved or driven from their homes are owed help and kindness, not a theory of what they did.",
            "bn": "কথাটা তাই সোজাসুজি বলা দরকার। আল্লাহ সেই অস্বীকারকারীদের সম্পর্কে যা জানিয়েছেন, আয়াতটি তারই বর্ণনা। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। নিজের হোক বা অন্যের, কোনো অসুখ, ক্ষতি, দুর্ভিক্ষ, যুদ্ধ বা মৃত্যু দেখিয়ে কেউ বলতে পারে না, এটাই সেই আযাব। তাফসীরকারেরা ব্যাখ্যা করছিলেন নাযিল হওয়া একটি আয়াত, যাদের কথা তাতে আছে তাদের নিয়ে। প্রতিবেশীর হাসপাতালের বিছানা নিয়ে আমাদের কাছে কোনো ওহী আসে না। যে ক্ষুধার্ত, যে স্বজনহারা, যে ঘরছাড়া, তার পাওনা সাহায্য আর মমতা। সে কী করেছিল, সেই জল্পনা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Week After Relief",
          "bn": "স্বস্তি ফেরার পরের দিনগুলো"
        },
        "p": [
          {
            "en": "What a reader can take is a question about himself, and Ibn Kathir has already framed it: what happens when the trouble lifts? In the middle of fear many of us make promises. The prayer will be on time, the debt will be repaid, the quarrel will be ended. Then the test result comes back clear, or the money arrives, and within a week the old habits are in their old places. I do not need to know why a hardship came in order to ask whether I have kept what I promised during it.",
            "bn": "পাঠক এখান থেকে নিতে পারেন নিজেকে করার একটা প্রশ্ন, আর ইবন কাসীরের কথাতেই তা তৈরি হয়ে আছে: বিপদ কেটে গেলে কী হয়? ভয়ের মধ্যে আমরা অনেকেই কথা দিই। নামায সময়মতো পড়ব, ঋণ শোধ করব, ঝগড়াটা মিটিয়ে ফেলব। তারপর পরীক্ষার রিপোর্ট ভালো আসে, কিংবা টাকাটা হাতে আসে। এক সপ্তাহের মধ্যেই পুরোনো অভ্যাস যার যার জায়গায় ফিরে যায়। কষ্টটা কেন এসেছিল, তা আমার না জানলেও চলে। তখন যে কথা দিয়েছিলাম তা রেখেছি কি না, সে প্রশ্ন তবু নিজেকে করতে পারি।"
          },
          {
            "en": "As-Sa'di's remark supplies the other half: not knowing keeps people where they are. The way out is to look more honestly at where a habit is taking me and at what I keep putting off. None of this has to wait for a calamity. The next verse, 52:48, turns to the Prophet ﷺ with a command to be patient and to glorify his Lord with praise. For the rest of us, asking Allah for safety, and thanking Him by changing something when it comes, is a return that is open today.",
            "bn": "বাকি অর্ধেকটা আছে সা'দীর কথায়: না জানাটাই মানুষকে আটকে রাখে। বেরোনোর পথ হলো আরেকটু সৎ চোখে তাকানো। অভ্যাসটা আমাকে কোথায় নিয়ে যাচ্ছে, আর কোন কাজটা আমি বারবার পিছিয়ে দিচ্ছি? এর জন্য কোনো বিপদের অপেক্ষা করতে হয় না। পরের আয়াত ৫২:৪৮ নবী ﷺ-কে ধৈর্য ধরতে আর প্রশংসাসহ রবের তাসবীহ পড়তে বলে। আর আমরা আল্লাহর কাছে নিরাপত্তা চাইতে পারি। নিরাপত্তা এলে নিজের একটা কিছু বদলে তার শোকর করতে পারি। ফেরার এই পথ আজই খোলা।"
          }
        ]
      }
    ]
  },
  "52:48": {
    "sections": [
      {
        "h": {
          "en": "After the Run of Questions",
          "bn": "প্রশ্নমালার শেষে"
        },
        "p": [
          {
            "en": "Surah at-Tur closes with two verses of instruction, at the end of a long run of challenges. At 52:29 the Prophet ﷺ is told to keep reminding, since by his Lord's favour he is neither a soothsayer nor a madman; 52:31 answers those who wait for his death with wait, for I am waiting with you; 52:39 asks whether He has daughters while you have sons. The run ends at 52:43 with glory be to Allah above what they associate, and 52:45 says: so leave them until they meet their Day.",
            "bn": "সূরা তূর শেষ হয় দুটি নির্দেশের আয়াতে, আর সেগুলো আসে একটানা অনেকগুলো চ্যালেঞ্জের পর। ৫২:২৯ আয়াতে নবী ﷺ-কে বলা হয় উপদেশ দিয়ে যেতে, কারণ রবের অনুগ্রহে তিনি গণক নন, পাগলও নন। যারা তাঁর মৃত্যুর অপেক্ষায় বসে আছে, ৫২:৩১ তাদের জবাব দেয়: অপেক্ষা করো, আমিও তোমাদের সঙ্গে অপেক্ষা করছি। ৫২:৩৯ জিজ্ঞেস করে, তাঁর জন্য কন্যা আর তোমাদের জন্য পুত্র? প্রশ্নের এই সারি থামে ৫২:৪৩ আয়াতে, তারা যা শরীক করে আল্লাহ তা থেকে পবিত্র। তারপর ৫২:৪৫ বলে: তাদের ছেড়ে দাও, যতক্ষণ না তারা নিজেদের সেই দিনের মুখোমুখি হয়।"
          },
          {
            "en": "As-Sa'di reads the placement directly. Once Allah had laid out the proofs and evidence that the deniers' claims were false, he writes, He commanded His Messenger ﷺ to pay them no heed at all and to be patient for his Lord's ruling. The Muyassar and Ibn Kathir name what the patience is set against: the harm that reached him from his people. Ma'arif al-Qur'an says their hostility, opposition and rejection weighed on him, and that at the surah's close the Qur'an answers that weight with a single clause: you are before Our eyes.",
            "bn": "আয়াতটি কেন এখানে, সা'দী তা সরাসরি বলে দেন। তাঁর ভাষায়, মিথ্যারোপকারীদের কথা যে অসার, তার দলিল-প্রমাণ আল্লাহ খুলে দেখানোর পর রাসূল ﷺ-কে আদেশ দিলেন তাদের মোটেই পরোয়া না করতে, আর রবের হুকুমের জন্য ধৈর্য ধরতে। এই ধৈর্য কিসের মোকাবিলায়, মুয়াসসার আর ইবন কাসীর তা স্পষ্ট করেন: নিজের কওমের কাছ থেকে আসা কষ্ট। মাআরিফুল কুরআন বলে, তাদের শত্রুতা, বিরোধিতা আর প্রত্যাখ্যান তাঁর মনে ভার হয়ে চেপে ছিল। সূরার শেষে কুরআন সেই ভারের জবাব দেয় ছোট্ট একটি বাক্যে: তুমি আমার চোখের সামনেই আছ।"
          }
        ]
      },
      {
        "h": {
          "en": "Patience for the Ruling",
          "bn": "হুকুমের অপেক্ষায় ধৈর্য"
        },
        "p": [
          {
            "en": "Wasbir li-hukmi rabbika: be patient for the ruling of your Lord. The commentators fill the word hukm in different ways. At-Tabari makes it whatever his Lord had ruled upon him, and spells out the patience: carry on with His command and His prohibition, and deliver His messages. Al-Qurtubi gives two readings, each under it is said: patience with your Lord's decree in the message He laid on you, or patience with His trial in what He tested you with from your people. Al-Baghawi reads it as a wait: be patient until the punishment We have ruled against them falls.",
            "bn": "ওয়াসবির লিহুকমি রব্বিকা: তোমার রবের হুকুমের জন্য ধৈর্য ধরো। হুকুম শব্দটির ভেতরে তাফসীরকারেরা ভিন্ন ভিন্ন জিনিস দেখেন। তাবারীর কাছে এ হলো রব তাঁর উপর যা স্থির করেছেন। ধৈর্য মানে কী, তাও তিনি বলেন: তাঁর আদেশ-নিষেধ মেনে এগিয়ে যাও, তাঁর বার্তা পৌঁছে দাও। কুরতুবী দুটি মত আনেন, দুটোই 'বলা হয়' দিয়ে। এক, রিসালাতের যে দায়িত্ব রব তোমার কাঁধে দিয়েছেন, তাঁর সেই ফয়সালায় ধৈর্য। দুই, কওমের হাতে যে পরীক্ষায় তিনি তোমাকে ফেলেছেন, সেই পরীক্ষায় ধৈর্য। বাগাভী একে পড়েন অপেক্ষা হিসেবে: আমি তাদের বিরুদ্ধে যে শাস্তির ফয়সালা করেছি, তা নেমে আসা পর্যন্ত ধৈর্য ধরো।"
          },
          {
            "en": "As-Sa'di joins two senses in hukm. The ruling is both qadari, what Allah decrees in events, and shar'i, what He legislates, and patience with it means holding to it and standing straight upon it. The Muyassar likewise pairs the ruling and command in the message he carries with patience over the harm his people do him. Ibn Kathir keeps to the harm alone: be patient with their abuse and do not mind them. Most of the readings thus join carrying a task to bearing what comes with it.",
            "bn": "সা'দী এক শব্দে দুটি অর্থ জুড়ে দেন। হুকুম একদিকে কাদারী, অর্থাৎ ঘটনাপ্রবাহে আল্লাহ যা নির্ধারণ করেন; অন্যদিকে শার'ঈ, অর্থাৎ তিনি যে বিধান দেন। এর জন্য ধৈর্য মানে তা আঁকড়ে থাকা, তার উপর অবিচল থাকা। মুয়াসসারও দুটিকে একসঙ্গে রাখে: রিসালাতের যে দায়িত্ব তিনি বহন করছেন তাতে রবের হুকুম ও আদেশ, আর কওমের দেওয়া কষ্টে ধৈর্য। ইবন কাসীর থাকেন শুধু কষ্টের দিকটায়: তাদের যন্ত্রণায় ধৈর্য ধরো, তাদের পরোয়া কোরো না। ফলে বেশির ভাগ ব্যাখ্যায় দায়িত্ব বয়ে নেওয়া আর তার সঙ্গে যা আসে তা সয়ে যাওয়া, দুটো এক হয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Seen and Guarded",
          "bn": "নজরে, পাহারায়"
        },
        "p": [
          {
            "en": "Then the reason: fa-innaka bi-a'yunina, for you are before Our eyes. At-Tabari's gloss runs: you are in Our sight; We see you and We see your deeds, and We surround you and guard you, so that none of the idolaters who intend you harm can reach you. Ibn Kathir puts it as within Our view and under Our keeping, and adds a line from 5:67: and Allah will protect you from the people. Ma'arif al-Qur'an cites the same verse: under Our care, We shall protect you from every evil.",
            "bn": "তারপর কারণ: ফাইন্নাকা বিআ'য়ুনিনা, কেননা তুমি আমার চোখের সামনেই আছ। তাবারীর ব্যাখ্যা এরকম: তুমি আমার দৃষ্টির ভেতরে। আমি তোমাকে দেখি, তোমার কাজও দেখি। আমি তোমাকে ঘিরে রাখি, হেফাজত করি, ফলে মুশরিকদের মধ্যে যে তোমার অনিষ্ট চায়, সে তোমার কাছে পৌঁছাতে পারবে না। ইবন কাসীর বলেন, তুমি আমার নজরে আর আমার তত্ত্বাবধানে। সঙ্গে জুড়ে দেন ৫:৬৭ আয়াতের কথা: আল্লাহ তোমাকে মানুষের হাত থেকে রক্ষা করবেন। মাআরিফুল কুরআনও সেই আয়াত উদ্ধৃত করে, আর অর্থ করে: আমার যত্নে আছ, আমি তোমাকে সব অনিষ্ট থেকে রক্ষা করব।"
          },
          {
            "en": "Al-Baghawi brings two voices. Ibn 'Abbas says: We see what is being done to you. Az-Zajjaj says: you are where We see you and guard you, so they cannot reach what would harm you. Al-Qurtubi gives first we see and hear what you say and do, then, under it is said, We see you, guard you, surround you, protect you and look after you, adding that the meaning is one. He sets beside it Allah's words to Musa (AS) in 20:39, wa li-tusna'a 'ala 'ayni, which he explains as under My keeping and My guard. As-Sa'di calls the clause Allah's promise of sufficiency.",
            "bn": "বাগাভী দুজনের কথা আনেন। ইবন আব্বাস (রাঃ) বলেন: তোমার সঙ্গে যা করা হচ্ছে, আমি তা দেখছি। যাজ্জাজ বলেন: তুমি এমন জায়গায় আছ যেখানে আমি তোমাকে দেখি ও রক্ষা করি, তাই তোমার অপছন্দের কিছু তারা ঘটাতে পারবে না। কুরতুবী প্রথমে বলেন, তুমি যা বলো ও করো, আমি তা দেখি ও শুনি। তারপর 'বলা হয়' দিয়ে আনেন: আমি তোমাকে দেখি, হেফাজত করি, ঘিরে রাখি, পাহারা দিই, দেখাশোনা করি। তাঁর মতে দুই কথার অর্থ একই। পাশে রাখেন ২০:৩৯ আয়াতে মূসা (আঃ)-কে বলা আল্লাহর কথা, ওয়ালিতুসনা'আ আলা আইনী, যার অর্থ তিনি করেন আমার হেফাজত ও পাহারায়। সা'দী এই বাক্যকে বলেন যথেষ্ট হওয়ার, অর্থাৎ সব দিক সামলে দেওয়ার প্রতিশ্রুতি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Muyassar's Added Line",
          "bn": "মুয়াসসারের বাড়তি বাক্য"
        },
        "p": [
          {
            "en": "The Muyassar, after glossing the phrase as in Our sight, keeping and care, adds a sentence of creed. In its words, this verse affirms the attribute of the two eyes for Allah in the manner befitting Him, without likening Him to His creation and without asking how His essence is, as the Sunnah established and as the early generations of the community agreed; and the word comes here in the plural for magnification. That is the Muyassar's statement, set down here as its text has it.",
            "bn": "মুয়াসসার প্রথমে বাক্যটির অর্থ করে: আমার দৃষ্টি, হেফাজত ও যত্নের ভেতরে। তারপর আকীদার একটি বাক্য যোগ করে। তার ভাষায়, এ আয়াতে আল্লাহর জন্য দুই চোখের সিফাত সাব্যস্ত হয়েছে, তাঁর শান অনুযায়ী। এতে সৃষ্টির সঙ্গে তুলনা নেই, তাঁর সত্তার ধরন জানতে চাওয়াও নেই। সুন্নাহ এভাবেই প্রতিষ্ঠিত করেছে, আর উম্মতের সালাফ এতে একমত। শব্দটি এখানে বহুবচনে এসেছে মর্যাদা বোঝাতে। এটি মুয়াসসারের বক্তব্য, তার পাঠে যেমন আছে তেমনই এখানে তুলে দেওয়া হলো।"
          },
          {
            "en": "The other six works read for this verse explain bi-a'yunina by sight, hearing, protection and care, and none of them, in the text fetched for this verse, takes up the question the Muyassar addresses or argues with it. This article reports the glosses and the Muyassar's sentence as theirs and adds no position of its own. What all seven agree on is the consequence: the Prophet ﷺ was not left unobserved or unguarded while he waited for his Lord's ruling.",
            "bn": "এ আয়াতের জন্য পড়া বাকি ছয়টি তাফসীর বিআ'য়ুনিনার ব্যাখ্যা দেয় দেখা, শোনা, হেফাজত আর যত্ন দিয়ে। এ আয়াতে তাদের যে পাঠ আনা হয়েছে, তার কোনোটিই মুয়াসসারের তোলা প্রশ্নে ঢোকে না, তা নিয়ে তর্কও করে না। এই লেখা ব্যাখ্যাগুলো আর মুয়াসসারের বাক্যটি তাদের নামেই জানিয়ে দিচ্ছে, নিজের পক্ষ থেকে কোনো অবস্থান যোগ করছে না। সাতটি তাফসীরই যে ফলাফলে একমত, তা হলো: রবের হুকুমের অপেক্ষায় থাকার সময় নবী ﷺ অদেখা বা অরক্ষিত পড়ে ছিলেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Standing Up From a Sitting",
          "bn": "মজলিস ছেড়ে ওঠার সময়"
        },
        "p": [
          {
            "en": "Wa sabbih bi-hamdi rabbika hina taqum: and glorify your Lord with praise when you rise. The commentators give several answers, and they do not treat them all as equal. The first is rising from a gathering. Ibn Kathir reports it from Mujahid, from every gathering, and from Abu al-Ahwas, who said a man about to stand up from his sitting should say subhanaka-llahumma wa bi-hamdik. Al-Qurtubi adds Ibn Mas'ud, 'Ata', Sa'id ibn Jubayr and Sufyan ath-Thawri, and al-Baghawi gives Sa'id and 'Ata' the reason: if the sitting was good, you add to the good; if not, the words expiate it.",
            "bn": "ওয়া সাব্বিহ বিহামদি রব্বিকা হীনা তাকূম: আর যখন তুমি ওঠো, তোমার রবের প্রশংসাসহ তাঁর পবিত্রতা ঘোষণা করো। তাফসীরকারেরা কয়েকটি উত্তর দেন, আর সবগুলোকে সমান ওজনও দেন না। প্রথম উত্তর: মজলিস ছেড়ে ওঠা। ইবন কাসীর এটি আনেন মুজাহিদ থেকে, প্রতিটি মজলিস থেকে ওঠার সময়। আর আবুল আহওয়াস থেকে, যিনি বলেছেন, কেউ বৈঠক ছেড়ে উঠতে চাইলে বলবে সুবহানাকাল্লাহুম্মা ওয়া বিহামদিক। কুরতুবী এ তালিকায় যোগ করেন ইবন মাসউদ (রাঃ), আতা, সাঈদ ইবন জুবাইর ও সুফিয়ান সাওরীকে। বাগাভী সাঈদ ও আতার মুখে কারণটাও দেন: বৈঠক ভালো হলে ভালোটা আরও বাড়ে, আর তা না হলে এই কথাগুলো তার কাফফারা হয়ে যায়।"
          },
          {
            "en": "Al-Qurtubi, Ibn Kathir, al-Baghawi and Ma'arif al-Qur'an all bring one hadith here. At-Tirmidhi records it (no. 3433) from Abu Hurayrah: the Messenger of Allah ﷺ said, Whoever sits in a gathering in which his idle talk grows much, and says before he rises from that gathering of his, Subhanaka-llahumma wa bi-hamdika, ashhadu an la ilaha illa anta, astaghfiruka wa atubu ilayk, Glory be to You, O Allah, and with Your praise; I bear witness that there is no god but You; I seek Your forgiveness and turn to You in repentance, then whatever was in that gathering of his is forgiven him.",
            "bn": "কুরতুবী, ইবন কাসীর, বাগাভী ও মাআরিফুল কুরআন সবাই এখানে একটি হাদীস আনেন। তিরমিযী (নং ৩৪৩৩) আবু হুরায়রা (রাঃ) থেকে তা বর্ণনা করেছেন। রাসূলুল্লাহ ﷺ বলেছেন: যে কোনো মজলিসে বসল, আর সেখানে তার অনর্থক কথা অনেক হয়ে গেল, তারপর সেই মজলিস থেকে ওঠার আগে বলল, সুবহানাকাল্লাহুম্মা ওয়া বিহামদিকা, আশহাদু আল্লা ইলাহা ইল্লা আনতা, আসতাগফিরুকা ওয়া আতূবু ইলাইক, অর্থাৎ হে আল্লাহ, তোমার প্রশংসাসহ তোমার পবিত্রতা ঘোষণা করছি; সাক্ষ্য দিচ্ছি তুমি ছাড়া কোনো ইলাহ নেই; তোমার কাছে ক্ষমা চাই, তোমার দিকে তওবা করে ফিরি, তবে সেই মজলিসে যা কিছু হয়েছে তা তাকে ক্ষমা করে দেওয়া হয়।"
          },
          {
            "en": "At-Tirmidhi grades it hasan gharib sahih from this route, and says he knows it from Suhayl's narration only by this route. Ibn Kathir adds that Ahmad, al-Bukhari, Muslim, Abu Hatim, Abu Zur'ah, ad-Daraqutni and others found a hidden defect in it and laid the error on Ibn Jurayj, who stands in at-Tirmidhi's chain. Yet he also says that connected hadiths on the point come by routes that strengthen one another, cites a mursal report that Jibril taught the Prophet ﷺ these words, and says he wrote a separate treatise on their routes.",
            "bn": "তিরমিযী এর মান বলেছেন: এই সূত্রে হাসান গরীব সহীহ। তিনি আরও বলেন, সুহাইলের বর্ণনা হিসেবে এটি তিনি কেবল এই সূত্রেই জানেন। ইবন কাসীর যোগ করেন, আহমাদ, বুখারী, মুসলিম, আবু হাতিম, আবু যুরআ, দারাকুতনী ও অন্যরা এতে সূক্ষ্ম ত্রুটি পেয়েছেন, আর ভুলের দায় দিয়েছেন ইবন জুরাইজকে। তিরমিযীর সনদেও তিনি আছেন। তবে ইবন কাসীর এটাও বলেন যে এ বিষয়ে মুত্তাসিল সনদের কয়েকটি হাদীস আছে, যাদের সূত্র একে অপরকে শক্তি জোগায়। জিবরীল (আঃ) নবী ﷺ-কে এ কথাগুলো শিখিয়েছিলেন বলে একটি মুরসাল বর্ণনাও তিনি আনেন। আর জানান, এর সূত্রগুলো নিয়ে তিনি আলাদা একটি পুস্তিকা লিখেছেন।"
          },
          {
            "en": "Among those other routes Ibn Kathir names Abu Dawud's, from Abu Barzah al-Aslami, and Abu Dawud records it (no. 4859): the Messenger of Allah ﷺ, in his later days, would say when he wished to rise from a gathering, Subhanaka-llahumma wa bi-hamdika, ashhadu an la ilaha illa anta, astaghfiruka wa atubu ilayk. A man said: Messenger of Allah, you say words you did not use to say before. He said: An expiation for what happens in the gathering. No grading from Abu Dawud accompanies it.",
            "bn": "ওই অন্য সূত্রগুলোর মধ্যে ইবন কাসীর আবু দাউদের সূত্রের নাম করেন, আবু বারযা আসলামী (রাঃ) থেকে। আবু দাউদ (নং ৪৮৫৯) বর্ণনা করেছেন: রাসূলুল্লাহ ﷺ জীবনের শেষ দিকে মজলিস থেকে উঠতে চাইলে বলতেন, সুবহানাকাল্লাহুম্মা ওয়া বিহামদিকা, আশহাদু আল্লা ইলাহা ইল্লা আনতা, আসতাগফিরুকা ওয়া আতূবু ইলাইক। এক ব্যক্তি বলল: হে আল্লাহর রাসূল, আপনি এমন কথা বলছেন যা আগে বলতেন না। তিনি বললেন: মজলিসে যা ঘটে, এটা তার কাফফারা। এর সঙ্গে আবু দাউদের নিজের কোনো মান-নির্ণয় নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Standing for the Prayer",
          "bn": "নামাযে দাঁড়ানোর মুহূর্ত"
        },
        "p": [
          {
            "en": "The second reading is rising for prayer. Ad-Dahhak, quoted by at-Tabari, Ibn Kathir and al-Baghawi, says that on standing to pray one says Subhanaka-llahumma wa bi-hamdika, wa tabaraka-smuka, wa ta'ala jadduka, wa la ilaha ghayruk: Glory be to You, O Allah, with Your praise; blessed is Your name, exalted Your majesty, and there is no god but You. Ibn Kathir reports the same from ar-Rabi' ibn Anas and 'Abd ar-Rahman ibn Zayd ibn Aslam, al-Qurtubi from Muhammad ibn Ka'b, and Ibn Kathir notes that Muslim records 'Umar saying it at the opening of the prayer.",
            "bn": "দ্বিতীয় মত: নামাযের জন্য দাঁড়ানো। তাবারী, ইবন কাসীর ও বাগাভী যাহহাকের কথা আনেন। তাঁর মতে নামাযে দাঁড়িয়ে বলতে হবে, সুবহানাকাল্লাহুম্মা ওয়া বিহামদিকা, ওয়া তাবারাকাসমুকা, ওয়া তা'আলা জাদ্দুকা, ওয়া লা ইলাহা গাইরুক। অর্থ: হে আল্লাহ, তোমার প্রশংসাসহ তোমার পবিত্রতা ঘোষণা করছি। তোমার নাম বরকতময়, তোমার মর্যাদা সমুন্নত, তুমি ছাড়া কোনো ইলাহ নেই। ইবন কাসীর একই কথা আনেন রবী' ইবন আনাস ও আবদুর রহমান ইবন যায়দ ইবন আসলাম থেকে। তিনি আরও উল্লেখ করেন, মুসলিম বর্ণনা করেছেন উমর (রাঃ) নামাযের শুরুতে এটি বলতেন। কুরতুবী এ মতের লোকদের মধ্যে মুহাম্মাদ ইবন কা'বের নামও যোগ করেন।"
          },
          {
            "en": "This reading met objections. At-Tabari answers it directly: all agree that saying subhanaka wa bi-hamdika in prayer is not obligatory, yet the verse is a command, so if ad-Dahhak were right it would be a duty; and should someone say the command may be a recommendation, nothing in the verse points that way. Al-Qurtubi reports al-Kiya at-Tabari calling it far-fetched, since the takbir is what follows the standing and the tasbih comes after that; he takes hina taqum as rising from any place, as Ibn Mas'ud said.",
            "bn": "এ মত নিয়ে আপত্তিও উঠেছে। তাবারী সরাসরি জবাব দেন। নামাযে সুবহানাকা ওয়া বিহামদিকা বলা ফরজ নয়, এতে সবাই একমত। অথচ আয়াতটি আদেশ। তাই যাহহাকের কথা ঠিক হলে এটা বলা ফরজ হয়ে যেত। কেউ যদি বলে, আদেশটা হয়তো মুস্তাহাব বোঝাতে, তবে আয়াতে তার কোনো ইঙ্গিত নেই। কুরতুবী জানান, কিয়া আত-তাবারী এ মতকে দূরের ব্যাখ্যা বলেছেন। কারণ দাঁড়ানোর পর আসে তাকবীর, তাসবীহ আসে তারও পরে। তাই তাঁর মতে হীনা তাকূম মানে যেকোনো জায়গা থেকে ওঠা, যেমন ইবন মাসউদ (রাঃ) বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Waking From Sleep",
          "bn": "ঘুম ভেঙে ওঠা"
        },
        "p": [
          {
            "en": "The third reading is rising from sleep. Ibn Kathir and al-Qurtubi give it from Abu al-Jawza': from your sleep, from your bed. Al-Qurtubi adds Hassan ibn 'Atiyyah's reason, so that a person's work opens with the remembrance of Allah, and al-Kalbi's wording, also in al-Baghawi: remember Allah with the tongue from rising out of bed until entering the prayer, which al-Qurtubi's text names as Fajr. Ibn Zayd, in at-Tabari, joins two readings, rising for prayer by night or day from sleep, and recited 5:6, when you rise to the prayer. The Muyassar keeps both, and as-Sa'di's whole gloss is from the night.",
            "bn": "তৃতীয় মত: ঘুম থেকে ওঠা। ইবন কাসীর ও কুরতুবী এটি আনেন আবুল জাওযা থেকে: ঘুম থেকে, বিছানা থেকে ওঠার সময়। কুরতুবী হাসসান ইবন আতিয়্যার দেওয়া কারণ যোগ করেন: যাতে মানুষের দিনের কাজ শুরু হয় আল্লাহর জিকির দিয়ে। কালবীর কথাও তিনি আনেন, বাগাভীতেও তা আছে: বিছানা ছেড়ে ওঠা থেকে নামাযে ঢোকা পর্যন্ত মুখে আল্লাহর জিকির করো। কুরতুবীর পাঠে এ নামায ফজর। তাবারীতে ইবন যায়দ দুটি মত মিলিয়ে দেন: রাতে বা দিনে ঘুম থেকে উঠে নামাযে দাঁড়ানো। সঙ্গে তিনি তিলাওয়াত করেন ৫:৬ আয়াত, যখন তোমরা নামাযে দাঁড়াও। মুয়াসসার দুটিকেই রাখে, আর সা'দীর পুরো ব্যাখ্যা একটি কথায়: রাতে।"
          },
          {
            "en": "Ibn Kathir, al-Qurtubi and Ma'arif al-Qur'an support this reading with the hadith of 'Ubadah ibn as-Samit, which al-Bukhari records in his Sahih (no. 1154): the Prophet ﷺ said, Whoever wakes in the night and says, La ilaha illa-llahu wahdahu la sharika lah, lahu-l-mulku wa lahu-l-hamd, wa huwa 'ala kulli shay'in qadir; al-hamdu lillah, wa subhana-llah, wa la ilaha illa-llah, wa-llahu akbar, wa la hawla wa la quwwata illa bi-llah, and then says, Allahumma-ghfir li, or makes a supplication, is answered; and if he performs wudu and prays, his prayer is accepted.",
            "bn": "ইবন কাসীর, কুরতুবী ও মাআরিফুল কুরআন এ মতের পক্ষে উবাদা ইবন সামিত (রাঃ)-এর হাদীস আনেন। বুখারী তাঁর সহীহ গ্রন্থে (নং ১১৫৪) তা বর্ণনা করেছেন। নবী ﷺ বলেছেন: যে রাতে জেগে উঠে বলে, লা ইলাহা ইল্লাল্লাহু ওয়াহদাহু লা শারীকা লাহ, লাহুল মুলকু ওয়া লাহুল হামদ, ওয়া হুয়া আলা কুল্লি শাইয়িন কাদীর; আলহামদু লিল্লাহ, ওয়া সুবহানাল্লাহ, ওয়া লা ইলাহা ইল্লাল্লাহ, ওয়াল্লাহু আকবার, ওয়া লা হাওলা ওয়া লা কুওয়াতা ইল্লা বিল্লাহ, তারপর বলে আল্লাহুম্মাগফির লী, কিংবা দুআ করে, তার দুআ কবুল হয়। আর যদি সে অযু করে নামায পড়ে, তার নামায কবুল করা হয়।"
          },
          {
            "en": "At-Tabari's own choice is more exact than the summaries of it. Ibn Kathir and Ma'arif report that he preferred rising from sleep; his text says pray with your Lord's praise when you rise from the midday nap, meaning the Zuhr prayer. His reasoning: an obligatory prayer follows only two familiar sleeps, Fajr after the night's and Zuhr after the midday rest, and since 52:49 already commands tasbih at the retreat of the stars, the two rak'ahs of Fajr, this verse must mean the prayer after the midday sleep. Al-Qurtubi gives that reading to Zayd ibn Aslam, and reports Ibn al-'Arabi's reply that no narration speaks of the midday nap.",
            "bn": "তাবারীর নিজের পছন্দ তাঁর নামে দেওয়া সারসংক্ষেপের চেয়ে বেশি নির্দিষ্ট। ইবন কাসীর ও মাআরিফ জানায়, তিনি ঘুম থেকে ওঠার মতটি বেছে নিয়েছেন। কিন্তু তাঁর নিজের পাঠ বলছে: দুপুরের বিশ্রামের ঘুম থেকে উঠে রবের প্রশংসাসহ নামায পড়ো, অর্থাৎ যোহরের নামায। তাঁর যুক্তি হলো, মানুষের পরিচিত ঘুমের পর ফরজ নামায আসে মাত্র দুবার। রাতের ঘুমের পর ফজর, দুপুরের বিশ্রামের পর যোহর। আর ৫২:৪৯ আয়াত তারকা অস্ত যাওয়ার সময় তাসবীহের আদেশ আগেই দিয়েছে, যা ফজরের দুই রাকাত। তাই এ আয়াতের অর্থ দুপুরের ঘুমের পরের নামায। কুরতুবী এই মত যায়দ ইবন আসলামের বলে উল্লেখ করেন। সঙ্গে ইবনুল আরাবীর জবাবও আনেন: দুপুরের ঘুম নিয়ে কোনো বর্ণনা নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Stars Go Down",
          "bn": "তারা ডোবার বেলায়"
        },
        "p": [
          {
            "en": "52:49 closes the surah: and in part of the night glorify Him, and at the retreat of the stars. Ibn Kathir's abridged commentary reads the first half as remembering and worshipping Allah by reciting the Qur'an and praying at night, setting 17:79 beside it, and the second as the two voluntary rak'ahs before Fajr, citing reports from Ibn 'Abbas and 'A'isha. At-Tabari's argument on 52:48 calls the retreat of the stars the two rak'ahs of Fajr, but on 52:49 itself he prefers the prescribed prayer of Fajr, as the reflection there shows; the Muyassar places it at the Subh prayer, as the stars fade.",
            "bn": "৫২:৪৯ আয়াতে সূরা শেষ হয়: রাতের একাংশে তাঁর পবিত্রতা ঘোষণা করো, আর তারকারা অস্ত যাওয়ার সময়ও। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর প্রথম অংশের অর্থ করে রাতে কুরআন তিলাওয়াত ও নামাযের মাধ্যমে আল্লাহর জিকির ও ইবাদত। পাশে রাখে ১৭:৭৯ আয়াত। দ্বিতীয় অংশকে বলে ফজরের আগের দুই রাকাত নফল, ইবন আব্বাস (রাঃ) ও আয়েশা (রাঃ)-এর বর্ণনার ভিত্তিতে। তাবারী ৫২:৪৮-এর যুক্তিতে তারকা অস্ত যাওয়াকে ফজরের দুই রাকাত বলেন। তবে ৫২:৪৯-এর আলোচনায় তাঁর পছন্দ ফজরের ফরয নামায, ওই আয়াতের প্রবন্ধে তা দেখানো হয়েছে। মুয়াসসার একে রাখে ফজরের নামাযে, যখন তারারা মিলিয়ে যায়।"
          },
          {
            "en": "As-Sa'di names the link between the verse's two commands: Allah ordered him to seek help for patience through remembrance and worship. Ma'arif al-Qur'an says that declaring Allah's purity and praise is the real purpose of life and the real cure of every calamity. For a reader who is waiting on something, the verse gives no date. It gives a witness, and a set of moments, rising from a sitting, from sleep, for prayer, at which to say subhanaka-llahumma wa bi-hamdik and go on. The commentators state their preferences; this article leaves all the risings open.",
            "bn": "আয়াতের দুই আদেশের যোগসূত্র সা'দী নিজেই বলে দেন: আল্লাহ তাঁকে আদেশ দিলেন জিকির ও ইবাদতের মাধ্যমে ধৈর্যের জন্য সাহায্য নিতে। মাআরিফুল কুরআন বলে, আল্লাহর পবিত্রতা ও প্রশংসা ঘোষণাই জীবনের আসল উদ্দেশ্য, আর প্রতিটি বিপদের আসল ওষুধ। যিনি কোনো কিছুর অপেক্ষায় দিন গুনছেন, আয়াতটি তাঁকে কোনো তারিখ দেয় না। দেয় একজন সাক্ষী, আর কয়েকটি মুহূর্ত: মজলিস ছেড়ে ওঠা, ঘুম ভেঙে ওঠা, নামাযে দাঁড়ানো। প্রতিটির মুখে সুবহানাকাল্লাহুম্মা ওয়া বিহামদিক বলে এগিয়ে যাওয়া। তাফসীরকারেরা নিজেদের পছন্দ জানিয়েছেন, এই লেখা কোনো ওঠাকেই বাদ দিচ্ছে না।"
          }
        ]
      }
    ]
  },
  "52:49": {
    "sections": [
      {
        "h": {
          "en": "At-Tur's Last Five Words",
          "bn": "সূরা তূরের শেষ পাঁচ শব্দ"
        },
        "p": [
          {
            "en": "Wa mina l-layli fa-sabbihhu wa idbara n-nujum: and in part of the night glorify Him, and at the retreat of the stars. With these five Arabic words Surah at-Tur ends. The sentence does not start afresh. In 52:48 the Prophet ﷺ was told to be patient for his Lord's ruling, was assured that he is before Allah's eyes, and was told to glorify his Lord with praise when he rises. This verse carries that same glorifying into two more times, the night and the hour when the night is leaving.",
            "bn": "ওয়া মিনাল লাইলি ফাসাব্বিহহু ওয়া ইদবারান নুজূম: আর রাতের কিছু অংশে তাঁর পবিত্রতা ঘোষণা করুন, আর তারাদের বিদায় নেওয়ার সময়ও। এই পাঁচটি আরবি শব্দে সূরা তূর শেষ হয়। কথাটা নতুন করে শুরু হয়নি। ৫২:৪৮ আয়াতে নবী ﷺ-কে বলা হয়েছে রবের ফয়সালার জন্য ধৈর্য ধরতে। আশ্বাস দেওয়া হয়েছে, আপনি আল্লাহর চোখের সামনে আছেন। আর বলা হয়েছে, যখন ওঠেন, প্রশংসাসহ রবের তাসবীহ করুন। এ আয়াত সেই একই তাসবীহকে আরও দুটি সময়ে নিয়ে যায়: রাতে, আর রাত যখন ফুরিয়ে আসে তখন।"
          },
          {
            "en": "The commentaries keep the two verses close. Al-Muyassar explains them as one instruction: glorify Him when you rise for prayer and when you rise from sleep, then in the night glorify and magnify your Lord and pray to Him, and do so at the dawn prayer as the stars retreat. As-Sa'di uses this verse to explain 52:48. He finds there a command to pray at night, or to glorify on rising for the five prayers, and his evidence is the wording of 52:49. What that rising means is told in the reflection on 52:48.",
            "bn": "তাফসীরগুলো আয়াত দুটিকে পাশাপাশি রাখে। মুয়াসসার দুটিকে একটি নির্দেশ হিসেবে বোঝায়: নামাযে দাঁড়ানোর সময় ও ঘুম থেকে ওঠার সময় তাসবীহ করুন, তারপর রাতে রবের তাসবীহ করুন, তাঁর মহিমা ঘোষণা করুন, তাঁর জন্য নামায পড়ুন, আর তা করুন ফজরের নামাযেও, যখন তারারা বিদায় নেয়। সা'দী এ আয়াত দিয়ে আগের আয়াতটি বোঝান। তাঁর মতে ৫২:৪৮ আয়াতে আছে রাত জেগে নামাযের আদেশ, অথবা পাঁচ ওয়াক্ত নামাযে দাঁড়ানোর সময়কার তাসবীহের আদেশ। প্রমাণ হিসেবে তিনি আনেন ৫২:৪৯ আয়াতের কথাগুলো। সেই ওঠা বলতে কী বোঝায়, তার আলোচনা আছে ৫২:৪৮ আয়াতের লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Night Is Asked For",
          "bn": "রাতের কাছে যা চাওয়া হলো"
        },
        "p": [
          {
            "en": "At-Tabari explains the first clause as a command to magnify the Lord in the night with prayer and worship, addressed to the Prophet ﷺ by name, and he says which prayer he has in mind: Maghrib and 'Isha. Al-Baghawi glosses it as pray to Him, and passes on the same two prayers from Muqatil. Ibn Zayd, whom at-Tabari also quotes, names 'Isha alone. For these voices the night's glorifying is found first of all in the evening prayers that every believer already owes.",
            "bn": "প্রথম অংশের ব্যাখ্যায় তাবারী বলেন, এ হলো রাতে নামায ও ইবাদত দিয়ে রবের মহিমা ঘোষণার আদেশ। তিনি কথাটা বলেন নবী ﷺ-কে নাম ধরে সম্বোধন করে। কোন নামায, তা-ও জানিয়ে দেন: মাগরিব ও এশা। বাগাভী অর্থ করেন, তাঁর জন্য নামায পড়ুন, আর মুকাতিল থেকে ওই দুই নামাযের কথাই আনেন। তাবারী ইবন যায়দের কথাও এনেছেন, তিনি নাম নেন শুধু এশার। এঁদের কাছে রাতের তাসবীহ সবার আগে সন্ধ্যা আর রাতের সেই ফরজ নামাযেই, যা প্রত্যেক মুমিনের উপর এমনিতেই আছে।"
          },
          {
            "en": "Ibn Kathir opens the clause wider: remember Him and worship Him at night with recitation and with prayer. Beside it he sets 17:79, and in part of the night keep vigil with it, as an extra for you; perhaps your Lord will raise you to a praised station. Ma'arif al-Qur'an holds both together, counting Maghrib, 'Isha and the general words of glorification. Al-Qurtubi sends the reader back to Surah Qaf, where the opening words of this verse occur before; the four sayings he lists there are in the reflection on 50:40.",
            "bn": "ইবন কাসীর অর্থটা আরও খুলে দেন: রাতে তিলাওয়াত আর নামায দিয়ে তাঁকে স্মরণ করুন, তাঁর ইবাদত করুন। পাশে রাখেন ১৭:৭৯ আয়াত: আর রাতের কিছু অংশে তা নিয়ে তাহাজ্জুদ পড়ুন, এ আপনার জন্য অতিরিক্ত; আশা করা যায় আপনার রব আপনাকে প্রশংসিত মর্যাদায় পৌঁছে দেবেন। মাআরিফুল কুরআন দুটোই একসঙ্গে ধরে: মাগরিব ও এশা, সঙ্গে সাধারণ তাসবীহ-জিকিরও। কুরতুবী পাঠককে ফিরিয়ে নেন সূরা কাফে, যেখানে এ আয়াতের শুরুর কথাগুলো আগেও এসেছে। সেখানে তাঁর গোনা চারটি মত ৫০:৪০ আয়াতের লেখায় আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "How the Stars Take Leave",
          "bn": "তারারা যেভাবে বিদায় নেয়"
        },
        "p": [
          {
            "en": "The second time is named by a word of departure. Idbar, al-Qurtubi says, is a verbal noun, and on 50:40 he explains it from adbara, used of a thing when it turns and goes. He notes that the seven reciters all read it here with a kasra, idbar. In 50:40 they divided between that form and adbar, the plural that means the backs or ends of things. So where Surah Qaf leaves two shades open, the seven leave one here: the stars turning to go.",
            "bn": "দ্বিতীয় সময়টির নাম রাখা হয়েছে চলে যাওয়ার এক শব্দে। কুরতুবী বলেন, ইদবার শব্দটি মাসদার, অর্থাৎ কাজের নাম। ৫০:৪০ আয়াতে তিনি এর ব্যাখ্যা দেন আদবারা থেকে, কোনো কিছু মুখ ফিরিয়ে চলে গেলে এ কথা বলা হয়। তিনি জানান, সাতজন কারীর সবাই এখানে কাসরা দিয়ে ইদবার পড়েছেন। ৫০:৪০ আয়াতে তাঁরা দুই ভাগ হয়েছিলেন: কেউ পড়েছেন ইদবার, কেউ আদবার। আদবার বহুবচন, মানে কোনো কিছুর পেছন বা শেষ ভাগ। সূরা কাফে তাই অর্থের দুটি ছায়া খোলা থাকে, আর এখানে সাত কারীর পাঠে একটিই: তারারা ফিরে চলেছে।"
          },
          {
            "en": "What does their leaving look like? At-Tabari says the stars turn to set as the day comes on. Ibn Kathir speaks of them leaning towards disappearance. Al-Baghawi says they vanish in the light of the morning, and al-Qurtubi, on 50:40, calls it the passing of their light when the second dawn rises, the whiteness that splits from the blackness of the night. In some of these descriptions the stars sink; in others the light simply outshines them. All of them bring the listener to the same hour, the edge of daybreak.",
            "bn": "এই বিদায় দেখতে কেমন? তাবারী বলেন, দিন এগিয়ে আসতে থাকে আর তারারা অস্তের দিকে ফেরে। ইবন কাসীর বলেন, তারা মিলিয়ে যাওয়ার দিকে ঝুঁকে পড়ে। বাগাভীর কথায়, ভোরের আলোয় তারা হারিয়ে যায়। আর কুরতুবী ৫০:৪০ আয়াতে বলেন, এ হলো দ্বিতীয় ফজর উদিত হলে তারাদের আলো মুছে যাওয়া, যে ফজর রাতের কালো চিরে বেরিয়ে আসা শুভ্রতা। কোনো বর্ণনায় তারারা ডুবে যায়, কোনোটিতে আলোই তাদের ঢেকে দেয়। তবে সব বর্ণনা শ্রোতাকে পৌঁছে দেয় একই প্রহরে, ভোর ফোটার কিনারায়।"
          },
          {
            "en": "A reader may notice where the surah has travelled. In 52:44 it described people who would see a piece of the sky falling and call it heaped-up cloud. Five verses later it ends with the sky doing nothing unusual at all, only what it does every morning. The same heaven that would not persuade the stubborn becomes a clock for someone who wants to pray. This is an observation on the order of the verses, not a commentator's saying.",
            "bn": "সূরাটি কোথা থেকে কোথায় এলো, পাঠকের চোখে তা পড়তে পারে। ৫২:৪৪ আয়াতে ছিল এমন মানুষের কথা, যারা আকাশের টুকরো ভেঙে পড়তে দেখেও বলত, এ তো জমাট মেঘ। পাঁচ আয়াত পরে সূরা শেষ হচ্ছে এমন এক আকাশ দিয়ে, যেখানে আশ্চর্য কিছুই ঘটছে না, রোজ ভোরে যা হয় তা-ই হচ্ছে। যে আকাশ একগুঁয়ে লোকদের মন গলাতে পারত না, নামায পড়তে চায় এমন মানুষের কাছে সেটাই হয়ে গেল ঘড়ি। এটি আয়াতের বিন্যাস দেখে করা মন্তব্য, তাফসীরকারদের উক্তি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Rak'as Before the Fajr",
          "bn": "ফজরের আগের দুই রাকাত"
        },
        "p": [
          {
            "en": "Which act of worship belongs to that hour? The first answer is the two voluntary rak'as before the Fajr prayer. At-Tabari transmits it from Ibn 'Abbas (RA) and from 'Ali (RA), and from Qatada, who says: we used to be told that they are the two rak'as at the break of dawn. Al-Qurtubi adds the names of Jabir (RA) and Anas (RA). Al-Baghawi calls this the view of most commentators. Ibn Kathir holds it too, and gives a reason: these two rak'as were prescribed for the very time when the stars lean away.",
            "bn": "ওই প্রহরের ইবাদত কোনটি? প্রথম উত্তর: ফজরের ফরজের আগের দুই রাকাত নফল। তাবারী এটি বর্ণনা করেন ইবন আব্বাস (রাঃ) ও আলী (রাঃ) থেকে। কাতাদার কথাও আনেন: আমাদের বলা হতো, এ হলো ফজর উদয়ের সময়ের দুই রাকাত। কুরতুবী যোগ করেন জাবির (রাঃ) ও আনাস (রাঃ)-এর নাম। বাগাভী বলেন, এটিই অধিকাংশ তাফসীরকারের মত। ইবন কাসীরও এ মতে আছেন, কারণও দেন: তারারা যখন মিলিয়ে যাওয়ার দিকে ঝোঁকে, এই দুই রাকাতের বিধান ঠিক সেই সময়ের জন্য।"
          },
          {
            "en": "Qatada hands on something more, with the words it was mentioned to us: that 'Umar ibn al-Khattab (RA) used to say of these two rak'as that they were dearer to him than red camels. At-Tabari relays the saying without grading it. It is a Companion's remark, not a hadith of the Prophet ﷺ. Still, the comparison is easy to follow. On one side stands property that people can see and count, and on the other a few quiet minutes before dawn.",
            "bn": "কাতাদা আরও একটি কথা পৌঁছে দেন, 'আমাদের কাছে উল্লেখ করা হয়েছে' বলে। উমর ইবনুল খাত্তাব (রাঃ) এই দুই রাকাত সম্পর্কে বলতেন, লাল উটের চেয়েও এ দুটি তাঁর কাছে বেশি প্রিয়। তাবারী কথাটি এনেছেন, মান নিয়ে কিছু বলেননি। এটি একজন সাহাবীর উক্তি, নবী ﷺ-এর হাদীস নয়। তবু তুলনাটা বুঝতে কষ্ট হয় না। এক পাশে এমন সম্পদ যা চোখে দেখা যায়, গোনা যায়। অন্য পাশে ভোরের আগের নিরিবিলি কয়েকটা মিনিট।"
          },
          {
            "en": "There is also a report raised to the Prophet ﷺ himself, which explains this phrase together with the one in 50:40. At-Tirmidhi records it (3275) and calls it gharib, known to him as the Prophet's own words by this one route only. So it is mentioned here and not quoted, and nothing is built on it; the reflection on 50:40 does not rely on it either. The explanations set out in this article come from the Companions, early teachers and commentators named in it.",
            "bn": "নবী ﷺ-এর নিজের কথা হিসেবেও একটি বর্ণনা আছে, যা এ আয়াতের কথাটি আর ৫০:৪০ আয়াতের কথাটি একসঙ্গে ব্যাখ্যা করে। তিরমিযী এটি এনেছেন (৩২৭৫) এবং গরীব বলেছেন। নবী ﷺ-এর উক্তি হিসেবে তিনি এটি জানেন শুধু এই একটি সূত্রে। তাই এখানে বর্ণনাটির উল্লেখটুকুই রইল, উদ্ধৃতি দেওয়া হলো না, এর উপর কোনো কথাও দাঁড় করানো হলো না। ৫০:৪০ আয়াতের লেখাও এর উপর নির্ভর করে না। এ লেখার ব্যাখ্যাগুলো এসেছে এতে নাম আসা সাহাবী, প্রথম যুগের শিক্ষক আর তাফসীরকারদের কাছ থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Or the Dawn Prayer Itself",
          "bn": "নাকি ফজরের ফরজ নামাযই"
        },
        "p": [
          {
            "en": "The second answer is the obligatory Fajr prayer. At-Tabari transmits it from ad-Dahhak and from Ibn Zayd, and al-Baghawi and al-Qurtubi report it too. Al-Muyassar places the glorifying at the dawn prayer, when the stars retreat, and Ma'arif al-Qur'an names the Fajr prayer along with the glorification recited at that time. At-Tabari, having set out both groups, chooses this answer in plain words: the prescribed prayer, the prayer of Fajr, is what the verse means.",
            "bn": "দ্বিতীয় উত্তর: ফজরের ফরজ নামায। তাবারী এটি বর্ণনা করেন দাহহাক ও ইবন যায়দ থেকে, বাগাভী আর কুরতুবীও এ মত জানান। মুয়াসসার এই তাসবীহকে রাখে ফজরের নামাযে, তারাদের বিদায়ের সময়। মাআরিফুল কুরআন বলে ফজরের নামাযের কথা, সঙ্গে ওই সময়ে পড়া তাসবীহও। দুই দলের কথা সাজিয়ে দেওয়ার পর তাবারী সোজা ভাষায় এ মতটিই বেছে নেন: আয়াতের উদ্দেশ্য ফরজ নামায, অর্থাৎ ফজরের নামায।"
          },
          {
            "en": "His reason is about the form of the sentence. Allah gave a command, glorify Him, and the two rak'as before the prescribed prayer are not obligatory. No binding proof, he says, shows that this command is only an encouragement, and his rule is that a command of Allah means duty until such proof appears. Under 52:48 he had called the glorifying meant here the two rak'as of Fajr, in a passage about the obligatory prayers that follow sleep. Here he names the prescribed prayer outright.",
            "bn": "তাঁর যুক্তি বাক্যের গড়ন নিয়ে। আল্লাহ আদেশ দিয়েছেন, তাঁর তাসবীহ করুন। অথচ ফরজের আগের দুই রাকাত ফরজ নয়। এ আদেশ যে কেবল উৎসাহ দেওয়ার জন্য, তার কোনো অকাট্য প্রমাণ নেই, তিনি বলেন। তাঁর নীতি হলো, তেমন প্রমাণ না আসা পর্যন্ত আল্লাহর আদেশ মানে ফরজ। ৫২:৪৮ আয়াতে তিনি এখানকার তাসবীহকে বলেছিলেন ফজরের দুই রাকাত। সেখানে কথা চলছিল ঘুমের পর যে ফরজ নামায আসে, তা নিয়ে। এখানে তিনি সরাসরি ফরজ নামাযের নামই নেন।"
          },
          {
            "en": "Those who hear the two voluntary rak'as answer the same question differently. Al-Qurtubi says some scholars, reading it so, took the command as a recommendation and held it abrogated by the five prayers. Ibn Kathir mentions a view that the two rak'as are a duty and calls it weak, because a man who was told of five prayers and asked whether he owed more was told no, unless he volunteers; the reflection on 73:20 describes that narration. These are the commentators' arguments, reported here without a ruling.",
            "bn": "যাঁরা দুই রাকাত নফলের কথা বোঝেন, তাঁরা একই প্রশ্নের জবাব দেন অন্যভাবে। কুরতুবী জানান, এ অর্থ ধরে কিছু আলেম আদেশটিকে মুস্তাহাব হিসেবে নিয়েছেন, আর বলেছেন পাঁচ ওয়াক্ত নামায দিয়ে তা রহিত হয়েছে। ইবন কাসীর এমন একটি মতের উল্লেখ করেন, যাতে এই দুই রাকাত ওয়াজিব। তিনি একে দুর্বল বলেন। কারণ এক ব্যক্তিকে পাঁচ ওয়াক্ত নামাযের কথা জানানো হলে সে জিজ্ঞেস করেছিল, এর বাইরে তার উপর আর কিছু আছে কি না। জবাব এসেছিল: না, তবে স্বেচ্ছায় নফল পড়তে পারে। বর্ণনাটির বিবরণ আছে ৭৩:২০ আয়াতের লেখায়। এগুলো তাফসীরকারদের যুক্তি, এখানে কোনো হুকুম দেওয়া হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Praise When the Prayer Ends",
          "bn": "নামায শেষের তাসবীহ"
        },
        "p": [
          {
            "en": "A third answer is short. Al-Qurtubi reports from Ibn 'Abbas (RA) that the phrase means tasbih, glorification, at the ends of the prayers. So his name stands beside two explanations of one verse, since at-Tabari has him saying the two rak'as, and the same thing happened with the closing words of 50:40. As-Sa'di gives the broadest gloss of all. He takes the words as the last part of the night, says that the Fajr prayer enters into it, and ends with: and Allah knows best.",
            "bn": "তৃতীয় উত্তরটি ছোট। কুরতুবী ইবন আব্বাস (রাঃ) থেকে জানান, কথাটির অর্থ নামাযগুলোর শেষে তাসবীহ পড়া। একই আয়াতের দুটি ব্যাখ্যার পাশে তাই তাঁর নাম, কারণ তাবারীর বর্ণনায় তিনি বলছেন দুই রাকাতের কথা। ৫০:৪০ আয়াতের শেষ কথাগুলোতেও এমনই হয়েছিল। সবচেয়ে খোলা অর্থটি দেন সা'দী। তিনি কথাটিকে ধরেন রাতের শেষ ভাগ হিসেবে, বলেন ফজরের নামাযও এর মধ্যে পড়ে, আর শেষ করেন এই বলে: আল্লাহই ভালো জানেন।"
          },
          {
            "en": "These answers differ, and the difference is not settled here. Yet look at where they lead a person in practice. Someone who wakes before daylight, prays the two rak'as, then prays Fajr, then stays a while with words of glorification has done something that each of the explanations names. The commentators were asking which act the verse intends. Whoever rises for all of them need not wait for the answer.",
            "bn": "উত্তরগুলো আলাদা, আর এ লেখা সেই মতভেদের মীমাংসা করছে না। তবে কাজের বেলায় এগুলো মানুষকে কোথায় নিয়ে যায়, সেটা দেখার মতো। কেউ আলো ফোটার আগে উঠল, দুই রাকাত পড়ল, তারপর ফজর পড়ল, তারপর কিছুক্ষণ বসে তাসবীহ পড়ল। প্রতিটি ব্যাখ্যায় যে কাজের নাম আছে, তা তার করা হয়ে গেল। তাফসীরকারেরা খুঁজছিলেন, আয়াতের উদ্দেশ্য কোন আমল। যে সবগুলোর জন্য ওঠে, শুরু করতে তাকে সেই উত্তরের অপেক্ষায় বসে থাকতে হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "What 'A'isha Saw at Dawn",
          "bn": "আয়েশা (রাঃ)-এর দেখা ভোর"
        },
        "p": [
          {
            "en": "Ibn Kathir and al-Qurtubi bring two narrations from 'A'isha (RA) under this verse. Neither narration mentions the verse; both speak of the two rak'as that many heard in it. The first is what she herself observed. In al-Bukhari's wording (1163) she says: \"The Prophet (ﷺ) was never more regular and particular in offering any Nawafil than the two rak`at (Sunna) of the Fajr prayer.\" Nawafil are the voluntary prayers, and these two rak'as were what she saw him guard most closely.",
            "bn": "এ আয়াতে ইবন কাসীর ও কুরতুবী আয়েশা (রাঃ)-এর দুটি বর্ণনা আনেন। কোনোটিতেই আয়াতটির উল্লেখ নেই। দুটিই সেই দুই রাকাত নিয়ে, অনেকে যা এ আয়াতে শুনেছেন। প্রথমটি তাঁর নিজের চোখে দেখা। বুখারীর বর্ণনায় (১১৬৩) তিনি বলেন: \"নবী ﷺ কোনো নফলের প্রতি এত বেশি যত্নবান ছিলেন না, যতটা ছিলেন ফজরের দুই রাকাতের প্রতি।\" (আমাদের অনুবাদ) নফল নামাযের মধ্যে এটিকেই তিনি সবচেয়ে বেশি আগলে রাখতেন, আয়েশা (রাঃ) তা দেখেছেন।"
          },
          {
            "en": "The second is the Prophet's ﷺ own saying, which Muslim records from her (725): \"The two rak'ahs at dawn are better than this world and what it contains.\" At-Tabari carries a close wording through his own chain, among the reports on this verse. Muslim also records from her (724) that he kept these two rak'as short, so short that she wondered whether he had recited only al-Fatiha. What he is reported to have recited in them is told in the reflections on 2:135 to 2:138 and 109:1.",
            "bn": "দ্বিতীয়টি নবী ﷺ-এর নিজের কথা। মুসলিম তা আয়েশা (রাঃ) থেকে বর্ণনা করেছেন (৭২৫): \"ফজরের দুই রাকাত দুনিয়া ও দুনিয়ায় যা কিছু আছে, তার চেয়ে উত্তম।\" (আমাদের অনুবাদ) তাবারীও এ আয়াতের বর্ণনাগুলোর মধ্যে নিজের সনদে কাছাকাছি শব্দে এটি এনেছেন। মুসলিম তাঁর থেকে আরও জানান (৭২৪), নবী ﷺ এই দুই রাকাত সংক্ষেপে পড়তেন, এত সংক্ষেপে যে তিনি ভাবতেন, শুধু সূরা ফাতিহাই কি পড়লেন? তিনি এতে কী পড়তেন বলে বর্ণনা আছে, তা পাওয়া যাবে ২:১৩৫ থেকে ২:১৩৮ আয়াতের লেখায়, আর ১০৯:১ আয়াতের লেখায়।"
          },
          {
            "en": "Two more reports stand at the edge of the commentaries. Ibn Kathir mentions one from Abu Hurayrah (RA), recorded by Abu Dawud (1258), about these two rak'as; Abu Dawud's text gives no grading beside it, so it is only noted. Al-Baghawi closes his commentary on the surah with Jubayr ibn Mut'im (RA), who heard the Prophet ﷺ recite at-Tur in the Maghrib prayer, quoted in the reflection on 52:1. The surah that ends with stars leaving was recited aloud just after sunset.",
            "bn": "তাফসীরগুলোর কিনারায় আরও দুটি বর্ণনা আছে। একটি ইবন কাসীর উল্লেখ করেন আবু হুরাইরা (রাঃ) থেকে, আবু দাউদ তা এনেছেন (১২৫৮)। সেটিও এই দুই রাকাত নিয়ে। আবু দাউদের পাঠে এর মান নিয়ে কিছু বলা নেই, তাই এখানে শুধু উল্লেখ করা হলো। অন্যটি দিয়ে বাগাভী সূরার তাফসীর শেষ করেন। জুবাইর ইবন মুতইম (রাঃ) নবী ﷺ-কে মাগরিবের নামাযে সূরা তূর পড়তে শুনেছিলেন। তাঁর কথাটি উদ্ধৃত আছে ৫২:১ আয়াতের লেখায়। যে সূরা শেষ হয় তারাদের বিদায় দিয়ে, তা জোরে পড়া হয়েছিল সূর্য ডোবার ঠিক পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Sky Turns Pale",
          "bn": "আকাশ ফর্সা হওয়ার আগে"
        },
        "p": [
          {
            "en": "The Prophet ﷺ, first addressed here, had been called a soothsayer, a madman and a poet, in 52:29 and 52:30, and was told in 52:45 to leave those people to their Day. The surah's last words to him are not about them at all. They give him times to be with his Lord. Anyone who lies awake with a hurtful sentence going round in the mind can learn from that order: the reply has been given, the outcome is Allah's, and what is left of the night is for glorifying Him.",
            "bn": "এ কথা প্রথম যাঁকে বলা হলো, তাঁকে গণক, পাগল আর কবি বলা হয়েছিল, ৫২:২৯ ও ৫২:৩০ আয়াতে তা আছে। ৫২:৪৫ আয়াতে তাঁকে বলা হয়েছে, ওদের ওদের দিনের জন্য ছেড়ে দিন। তাঁর ﷺ উদ্দেশে সূরার শেষ কথায় ওরা আর নেই। আছে রবের সঙ্গে থাকার কয়েকটি সময়। কারও কষ্ট দেওয়া কথা মাথায় ঘুরছে বলে যার চোখে ঘুম নেই, এই ধারা থেকে সে শিখতে পারে। জবাব দেওয়া হয়ে গেছে, পরিণাম আল্লাহর হাতে, আর রাতের যেটুকু বাকি তা তাঁর তাসবীহের জন্য।"
          },
          {
            "en": "The beginning can be modest. For some of the commentators, Maghrib and 'Isha prayed with care already answer the first clause. From there a person might add a few minutes at night, or set the alarm early enough for two rak'as before Fajr. Illness, night shifts and small children make dawn harder for some than for others, and nobody's sleep is ours to judge. Anyone with a question about missing these rak'as, or making them up, should take it to a scholar.",
            "bn": "শুরুটা ছোট হতে পারে। কয়েকজন তাফসীরকারের মতে, যত্ন নিয়ে পড়া মাগরিব আর এশাতেই আয়াতের প্রথম অংশের সাড়া দেওয়া হয়ে যায়। সেখান থেকে কেউ রাতে কয়েকটা মিনিট যোগ করতে পারে, কিংবা অ্যালার্ম একটু আগে দিয়ে রাখতে পারে, যাতে ফজরের আগে দুই রাকাত পড়া যায়। অসুখ, রাতের ডিউটি বা ছোট বাচ্চার কারণে কারও কারও জন্য ভোর বেশি কঠিন। কার ঘুম কেমন, সে বিচার আমাদের কাজ নয়। এই দুই রাকাত ছুটে গেলে বা পরে পড়া নিয়ে প্রশ্ন থাকলে কোনো আলেমের কাছে জেনে নেওয়া উচিত।"
          },
          {
            "en": "At-Tabari's word for the setting of the stars, uful, comes from the verb in 6:76, where a star set and Ibrahim (AS) said that he does not love things that set. The two verses can be held together, though no commentary read here joins them. The stars go every morning, and the night goes with them. The One being glorified does not go. Whoever is standing when the last of them fades is left with the Lord they were praising all along.",
            "bn": "তারাদের অস্ত যাওয়া বোঝাতে তাবারী যে শব্দ নিয়েছেন, উফূল, তা এসেছে ৬:৭৬ আয়াতের ক্রিয়া থেকে। সেখানে একটি তারা অস্ত গেলে ইবরাহীম (আঃ) বলেছিলেন, যা অস্ত যায় তা তিনি ভালোবাসেন না। এখানে পড়া কোনো তাফসীর আয়াত দুটিকে জোড়েনি, তবু পাশাপাশি রেখে ভাবা যায়। রোজ ভোরে একে একে তারারা চলে যায়, সঙ্গে নিয়ে যায় রাতটাকেও। যাঁর তাসবীহ করা হচ্ছে, তিনি যান না। শেষ তারাটি মিলিয়ে যাওয়ার সময় যে দাঁড়িয়ে আছে, তার কাছে রয়ে যান সেই রব, এতক্ষণ সে যাঁর প্রশংসা করছিল।"
          }
        ]
      }
    ]
  }
});
