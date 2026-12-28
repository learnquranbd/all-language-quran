/**
 * Tadabbur long-form articles — surah 102.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "102:1-2": {
    "sections": [
      {
        "h": {
          "en": "Busied Away From the Purpose",
          "bn": "যে কাজে আসা, তা থেকে ব্যস্ত"
        },
        "p": [
          {
            "en": "Alhakumu at-takathur, hatta zurtumu al-maqabir: the vying for more has diverted you, until you visited the graves. Al-Qurtubi glosses alhakum as shaghalakum, it busied you, and supports the sense with a line from Imru' al-Qays in which a nursing mother is distracted from her infant. He gives a second gloss, ansakum, it made you forget, and explains the root: to be lahi from something is to turn away from it and drop it from mind. Ibn Kathir opens his own paraphrase with the same verb, busied.",
            "bn": "আলহাকুমুত তাকাসুর, হাত্তা যুরতুমুল মাকাবির: বেশি পাওয়ার পাল্লা তোমাদের ভুলিয়ে রেখেছে, শেষে তোমরা কবরে গিয়ে পৌঁছেছ। কুরতুবী আলহাকুম-এর অর্থ করেন শাগালাকুম, মানে তোমাদের ব্যস্ত করে রেখেছে। সমর্থনে তিনি ইমরুল কায়সের একটি পঙক্তি আনেন, যেখানে দুধ খাওয়ানো এক মা নিজের শিশুর কথা ভুলে যায়। দ্বিতীয় অর্থও তিনি দেন: আনসাকুম, তোমাদের ভুলিয়ে দিয়েছে। ধাতুটির ব্যাখ্যায় বলেন, কোনো কিছু থেকে লাহি হওয়া মানে তা থেকে মুখ ফিরিয়ে নেওয়া, মন থেকে সরিয়ে দেওয়া। ইবন কাসীরও নিজের ব্যাখ্যা শুরু করেন সেই একই ক্রিয়া দিয়ে: ব্যস্ত রেখেছে।"
          },
          {
            "en": "Diverted from what? The commentators supply the object the verse leaves unspoken. At-Tabari says from obedience to your Lord, and from whatever would save you from His displeasure, and al-Baghawi repeats him almost word for word. Ibn Kathir says that love of this world, its delights and its glitter, busied you from seeking the Hereafter. As-Sa'di reaches back to what the servants were created for: worshipping Him alone, knowing Him, turning back to Him, and putting His love before everything else. He reads the whole verse as a rebuke.",
            "bn": "কিসের থেকে ভুলিয়ে রেখেছে? আয়াত কথাটা উহ্য রেখেছে, তাফসীরকারেরা তা পূরণ করেন। তাবারী বলেন, রবের আনুগত্য থেকে, আর যা তোমাদের তাঁর অসন্তোষ থেকে বাঁচাত তা থেকে। বাগাভী প্রায় হুবহু তাঁরই কথা বলেন। ইবন কাসীরের ভাষায়, দুনিয়ার ভালোবাসা, তার ভোগ আর চাকচিক্য তোমাদের আখিরাত খোঁজা থেকে ব্যস্ত রেখেছে। সাদী ফিরে যান মানুষকে যে কাজের জন্য সৃষ্টি করা হয়েছে সেখানে: শরিকহীনভাবে তাঁর ইবাদত, তাঁকে চেনা, তাঁর দিকে ফিরে আসা, আর সবকিছুর আগে তাঁর ভালোবাসাকে রাখা। পুরো আয়াতটিকে তিনি পড়েন ভর্ৎসনা হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Contest That Needs Rivals",
          "bn": "প্রতিদ্বন্দ্বী ছাড়া যে পাল্লা চলে না"
        },
        "p": [
          {
            "en": "Al-Qurtubi defines at-takathur with a single word: al-mukathara, trying to outdo another in number. It is a contest, and a contest needs a rival. As-Sa'di puts it in his own way: whatever the vying is in, what is aimed at is that each outnumbers the other, and not sincerity towards Allah. Al-Baghawi stacks three nouns to catch it, al-mubahat, al-mufakhara and al-mukathara: vaunting, boasting and outnumbering. At-Tabari's phrase is the vaunting of much wealth and many people, and the Muyassar's is boasting of much wealth and many children.",
            "bn": "কুরতুবী তাকাসুরের সংজ্ঞা দেন একটি শব্দে: মুকাসারা, সংখ্যায় অন্যকে ছাড়িয়ে যাওয়ার চেষ্টা। এ এক প্রতিযোগিতা, আর প্রতিযোগিতায় প্রতিপক্ষ লাগে। সাদী কথাটা বলেন নিজের মতো করে: পাল্লা যে বিষয়েই হোক, আসল লক্ষ্য একে অপরকে সংখ্যায় হারানো, আল্লাহর জন্য ইখলাস নয়। বাগাভী তিনটি শব্দ পরপর বসান, মুবাহাত, মুফাখারা ও মুকাসারা: বড়াই, গর্ব আর সংখ্যায় টেক্কা দেওয়া। তাবারীর ভাষায় এটি অঢেল সম্পদ আর বহু লোকজন নিয়ে বড়াই। মুয়াসসার বলে, অঢেল সম্পদ আর অনেক সন্তান নিয়ে গর্ব।"
          },
          {
            "en": "But vying in what? The verse never names the thing being multiplied, and the early authorities filled the gap differently. Al-Qurtubi relays wealth and children from Ibn 'Abbas and al-Hasan, and Ibn Kathir reports al-Hasan al-Basri saying the same. Qatada, in al-Qurtubi's report, makes it boasting of tribes and clans. Ad-Dahhak makes it absorption in earning a living and in trade, and al-Qurtubi adds that 'Amr ibn Dinar swore the surah came down about merchants. Each answer names a real field of rivalry, and each has its holder.",
            "bn": "কিন্তু পাল্লাটা কিসে? কোন জিনিস বাড়ানোর প্রতিযোগিতা, আয়াত তা কোথাও বলেনি। পূর্বসূরিরা এই ফাঁক ভরেছেন ভিন্ন ভিন্নভাবে। কুরতুবী ইবন আব্বাস (রাঃ) ও হাসান থেকে বর্ণনা করেন: সম্পদ আর সন্তান। ইবন কাসীরও হাসান বসরীর একই কথা উদ্ধৃত করেন। কুরতুবীর বর্ণনায় কাতাদার মত, গোত্র আর বংশ নিয়ে গর্ব। দাহহাকের মত, রুজি-রোজগার আর ব্যবসায় ডুবে থাকা। কুরতুবী আরও জানান, আমর ইবন দীনার কসম খেয়ে বলেছিলেন, সূরাটি নাযিল হয়েছে ব্যবসায়ীদের ব্যাপারে। প্রতিটি উত্তরই প্রতিযোগিতার একটা বাস্তব ময়দান দেখায়, আর প্রতিটির পেছনে আছেন একজন বক্তা।"
          },
          {
            "en": "At-Tabari leans towards wealth. Because the Prophet ﷺ followed his recitation of the surah with words about the son of Adam and his wealth, he concludes that, to the Prophet ﷺ, the vying meant wealth. As-Sa'di leans the other way: the thing vied in was left unmentioned so that it would cover everything people vie in and boast of, wealth, children, supporters, troops, servants, standing and more. Al-Qurtubi, after listing the reports, closes with his own judgement that the verse covers all of them and others besides. Both positions stand.",
            "bn": "তাবারী ঝুঁকেছেন এক দিকে। নবী ﷺ সূরাটি তিলাওয়াতের পরপরই আদমসন্তান আর তার সম্পদ নিয়ে কথা বলেছিলেন। তাই তাবারীর সিদ্ধান্ত, নবী ﷺ-এর কাছে এই পাল্লার মানে ছিল সম্পদ। সাদী ঝুঁকেছেন অন্য দিকে। তাঁর মতে কিসে পাল্লা, তা উল্লেখ করা হয়নি ইচ্ছা করেই, যাতে মানুষ যা নিয়েই পাল্লা দেয় আর গর্ব করে সবই এর ভেতরে পড়ে: সম্পদ, সন্তান, সমর্থক, সৈন্য, চাকর-বাকর, পদমর্যাদা, আরও কত কী। কুরতুবী বর্ণনাগুলো সাজিয়ে শেষে নিজের রায় দেন: আয়াতটি এ সবকিছুকেই ধরে, তার বাইরেরও। দুটি মতই নিজের জায়গায় থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "Clans Counting Their Dead",
          "bn": "কবর গুনে গুনে বংশের বড়াই"
        },
        "p": [
          {
            "en": "Several reports name a first audience. Al-Baghawi relays from Muqatil and al-Kalbi that the verse came down about two clans of Quraysh, Banu 'Abd Manaf and Banu Sahm. They vied over which had more chiefs and nobles, and Banu 'Abd Manaf came out ahead. Then they said: let us count our dead. They went to the graves and counted, this is the grave of so-and-so, and this of so-and-so, and Banu Sahm overtook them by three households, because they had been more numerous before Islam.",
            "bn": "কয়েকটি বর্ণনা প্রথম শ্রোতাদের পরিচয় দেয়। বাগাভী মুকাতিল ও কালবী থেকে বর্ণনা করেন, আয়াতটি নাযিল হয়েছিল কুরাইশের দুটি গোত্রকে নিয়ে: বনু আবদে মানাফ আর বনু সাহম। কাদের নেতা আর অভিজাত লোক বেশি, তা নিয়ে তারা পাল্লা দেয়। তাতে বনু আবদে মানাফ এগিয়ে যায়। তখন তারা বলল, চলো, আমাদের মৃতদেরও গুনি। কবরস্থানে গিয়ে তারা গুনতে লাগল: এটা অমুকের কবর, ওটা অমুকের। এবার বনু সাহম তিনটি পরিবারের ব্যবধানে এগিয়ে গেল, কারণ ইসলামের আগে তাদের লোকসংখ্যা বেশি ছিল।"
          },
          {
            "en": "Al-Qurtubi gives the same account from Ibn 'Abbas, Muqatil and al-Kalbi, places the first contest in Islam, and reads the verse through it: the rivalry in your living diverted you, and you were not content until you visited the graves, boasting of the dead. Other reports point elsewhere. Ibn Kathir carries, through Ibn Abi Hatim from Ibn Buraydah, two clans of the Ansar, Banu Haritha and Banu al-Harith, who boasted of their living and then went to the graves to do the same. Qatada, in al-Baghawi and al-Qurtubi, holds that it came down about another people.",
            "bn": "কুরতুবী একই ঘটনা বর্ণনা করেন ইবন আব্বাস (রাঃ), মুকাতিল ও কালবী থেকে। তবে প্রথম প্রতিযোগিতাটিকে তিনি রাখেন ইসলামের যুগে। আয়াতটিও পড়েন এই ঘটনার আলোয়: জীবিতদের নিয়ে পাল্লা তোমাদের ভুলিয়ে রেখেছিল, তাতেও মন ভরেনি, শেষে মৃতদের নিয়ে গর্ব করতে কবর পর্যন্ত গিয়েছ। অন্য বর্ণনাগুলো ভিন্ন দিকে যায়। ইবন কাসীর ইবন আবী হাতিমের সূত্রে ইবন বুরাইদা থেকে আনসারের দুটি গোত্রের কথা আনেন, বনু হারিসা আর বনু হারিস। তারা আগে জীবিতদের নিয়ে বড়াই করে, তারপর কবরস্থানে গিয়ে একই কাজ করে। বাগাভী ও কুরতুবীর বর্ণনায় কাতাদার মত হলো, আয়াতটি নাযিল হয়েছে অন্য এক জনগোষ্ঠীকে নিয়ে।"
          },
          {
            "en": "Al-Qurtubi also records that the surah is Makkan in the view of all the commentators, and that al-Bukhari relates it as Madinan. These are reports of an occasion, carried as reports, and they do not agree with each other on the place or on the people. The verse describes a boast that the text condemns. It licenses nothing against any clan, tribe or family living today, nor against anyone descended from those named. Its address reaches everyone who keeps the same kind of tally, in whatever currency.",
            "bn": "কুরতুবী আরও উল্লেখ করেন, সব তাফসীরকারের মতে সূরাটি মাক্কী, তবে বুখারী একে মাদানী বলে বর্ণনা করেছেন। এগুলো নাযিলের প্রেক্ষাপট সম্পর্কে বর্ণনা, বর্ণনা হিসেবেই এসেছে, আর স্থান বা মানুষ নিয়ে এগুলো একমত নয়। আয়াতটি এমন এক বড়াইয়ের বর্ণনা দেয়, যার নিন্দা কুরআন নিজেই করেছে। আজকের কোনো গোত্র, বংশ বা পরিবারের বিরুদ্ধে, কিংবা ওই নামগুলোর কোনো উত্তরসূরির বিরুদ্ধে, এ আয়াত কোনো কিছুরই অনুমতি দেয় না। যে-ই একই রকম হিসাব রাখে, যে মুদ্রাতেই হোক, আয়াতের ডাক তার কাছেই পৌঁছায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Until the Graves: Three Readings",
          "bn": "কবর পর্যন্ত: তিনটি পাঠ"
        },
        "p": [
          {
            "en": "Hatta zurtumu al-maqabir carries more than one reading in the commentaries. Most take it as death. At-Tabari: until you came to the graves and were buried in them; the Muyassar and al-Baghawi say the same. Ibn Kathir calls this the correct meaning, you went to them and were buried in them, and supports it with a report he places in the Sahih: a Bedouin whom the Prophet ﷺ visited in his illness called it a fever boiling in an old man that would make him visit the graves.",
            "bn": "হাত্তা যুরতুমুল মাকাবির, এর পাঠ তাফসীরগুলোতে একটি নয়। বেশিরভাগ একে মৃত্যু অর্থে নেন। তাবারীর ব্যাখ্যা: যতক্ষণ না তোমরা কবরে পৌঁছে সেখানে দাফন হলে। মুয়াসসার ও বাগাভীও একই কথা বলেন। ইবন কাসীর এটিকেই সঠিক অর্থ বলেন: তোমরা সেখানে চলে গেলে, সেখানেই দাফন হলে। সমর্থনে তিনি সহীহের একটি বর্ণনা আনেন। অসুস্থ এক বেদুইনকে নবী ﷺ দেখতে গিয়েছিলেন। লোকটি তার জ্বরকে বলল, বুড়ো মানুষের গায়ে টগবগ করা এমন জ্বর, যা তাকে কবরের সাক্ষাতে নিয়ে যাবে।"
          },
          {
            "en": "Al-Qurtubi gives the death reading first. Then, introduced with qila, it is said, comes a second: the vying diverted you until you counted the dead, which ties the verse to the clans at the graves. He adds a third, again with qila: the verse is a threat, meaning you busied yourselves with worldly boasting until you visit the graves and see the punishment of Allah that comes down upon you. The commentaries set these side by side, and this article chooses none of them over the others.",
            "bn": "কুরতুবী আগে মৃত্যুর পাঠটিই দেন। তারপর 'কীলা', অর্থাৎ 'বলা হয়' বলে দ্বিতীয় পাঠ আনেন: পাল্লা তোমাদের এমন ভুলিয়ে রেখেছিল যে শেষে তোমরা মৃতদের গুনতে বসলে। এ পাঠ আয়াতটিকে কবরস্থানে যাওয়া সেই গোত্রগুলোর সঙ্গে জুড়ে দেয়। আবার 'কীলা' বলে তিনি তৃতীয় পাঠও আনেন: আয়াতটি এক হুঁশিয়ারি। দুনিয়ার বড়াইয়ে তোমরা মেতে আছ, যতক্ষণ না কবরে গিয়ে দেখবে আল্লাহর কোন আযাব তোমাদের উপর নেমে আসে। তাফসীরগুলো এই পাঠগুলো পাশাপাশি রাখে। এই প্রবন্ধও কোনোটিকে অন্যটির উপরে তোলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Visitor Must Move On",
          "bn": "যিয়ারতকারী থেকে যায় না"
        },
        "p": [
          {
            "en": "The verb chosen is the verb of visiting, and several commentaries pause on it. Ibn Kathir relays through Ibn Abi Hatim that Maymun ibn Mihran was sitting with 'Umar ibn 'Abd al-'Aziz when he recited these two verses, fell silent a moment, and said: Maymun, I see the graves as nothing but a visit, and the visitor has to return to his home. Ibn Abi Hatim explains: to his home in Paradise or the Fire. Ibn Kathir adds, with it is mentioned, that a Bedouin heard the verse and said: resurrection, by the Lord of the Ka'ba.",
            "bn": "আয়াতে বেছে নেওয়া ক্রিয়াটি সাক্ষাতে যাওয়ার, যিয়ারতের। কয়েকটি তাফসীর এখানে থামে। ইবন কাসীর ইবন আবী হাতিমের সূত্রে বর্ণনা করেন: মায়মূন ইবন মিহরান বসে ছিলেন উমর ইবন আব্দুল আযীযের কাছে। উমর এই দুটি আয়াত তিলাওয়াত করে খানিক চুপ থাকলেন, তারপর বললেন, মায়মূন, কবরকে আমি যিয়ারত ছাড়া আর কিছু দেখি না, আর যিয়ারতকারীকে নিজের ঘরে ফিরতেই হয়। ইবন আবী হাতিম ব্যাখ্যা করেন: সেই ঘর জান্নাত কিংবা জাহান্নাম। ইবন কাসীর 'উল্লেখ আছে' বলে আরও আনেন, এক বেদুইন আয়াতটি শুনে বলেছিল: কাবার রবের কসম, তাহলে পুনরুত্থান আছে।"
          },
          {
            "en": "Al-Qurtubi folds the same image into his first reading: death came to you and you became visitors in the graves, returning from them as a visitor returns home, to Paradise or the Fire. As-Sa'di draws the doctrinal point: by calling them visitors and not residents, Allah showed that the barzakh is an abode meant to be passed through on the way to the abode that lasts. The image sits beside the plain meaning rather than replacing it, since Ibn Kathir, who carries the visit report, still calls burial the correct sense.",
            "bn": "কুরতুবী একই ছবি নিজের প্রথম পাঠের ভেতরেই রাখেন: মৃত্যু এল, তোমরা কবরে গেলে যিয়ারতকারী হয়ে, আর সেখান থেকে ফিরবে যেমন অতিথি নিজের ঘরে ফেরে, জান্নাতে কিংবা জাহান্নামে। সাদী এখান থেকে আকীদার কথাটি বের করেন। আল্লাহ তাদের বলেছেন যিয়ারতকারী, বাসিন্দা বলেননি। এতে বোঝা যায়, বারযাখ এমন এক ঘর, যা পার হয়ে স্থায়ী ঘরে যেতে হয়। তবে এই ছবি সরল অর্থের জায়গা নেয় না, পাশে বসে। যে ইবন কাসীর যিয়ারতের বর্ণনাটি আনেন, তিনিই দাফনকে সঠিক অর্থ বলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Eaten, Worn, or Sent Ahead",
          "bn": "খাওয়া, পরা, নয়তো আগে পাঠানো"
        },
        "p": [
          {
            "en": "The hadith most of the commentaries attach to this verse is in Sahih Muslim (2958). Mutarrif reports from his father: 'I came to the Prophet ﷺ as he was reciting alhakumu at-takathur. He said: The son of Adam says, My wealth, my wealth. He said: And is there anything of your wealth for you, son of Adam, except what you ate and used up, or wore and wore out, or gave in charity and sent ahead?' (our translation) At-Tabari, Ibn Kathir, al-Baghawi and al-Qurtubi all carry it under this verse.",
            "bn": "বেশিরভাগ তাফসীর এ আয়াতের সঙ্গে যে হাদীসটি জুড়েছে, তা সহীহ মুসলিমে (২৯৫৮) আছে। মুতাররিফ তাঁর পিতা থেকে বর্ণনা করেন: ‘আমি নবী ﷺ-এর কাছে এলাম, তিনি তখন তিলাওয়াত করছিলেন আলহাকুমুত তাকাসুর। তিনি বললেন: আদমসন্তান বলে, আমার সম্পদ, আমার সম্পদ। তিনি আরও বললেন: হে আদমসন্তান, তোমার সম্পদের মধ্যে তোমার বলতে কি কিছু আছে, শুধু যা খেয়ে শেষ করেছ, বা পরে জীর্ণ করেছ, বা সদকা করে আগে পাঠিয়ে দিয়েছ, সেটুকু ছাড়া?’ (আমাদের অনুবাদ) তাবারী, ইবন কাসীর, বাগাভী ও কুরতুবী সবাই হাদীসটি এ আয়াতের আলোচনায় এনেছেন।"
          },
          {
            "en": "Al-Bukhari (6439) narrates from Anas ibn Malik (RA) that the Prophet ﷺ said, \"If Adam's son had a valley full of gold, he would like to have two valleys, for nothing fills his mouth except dust. And Allah forgives him who repents to Him.\" Directly after it (6440), Ubayy (RA) says that they used to consider this part of the Qur'an until alhakumu at-takathur came down. Ma'arif al-Qur'an offers an explanation: the Prophet ﷺ seems to have explained the verse in his own words, and some took those words for Qur'an until the surah was recited without them.",
            "bn": "বুখারী (৬৪৩৯) আনাস ইবন মালিক (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: ‘আদমসন্তানের যদি এক উপত্যকা ভরা সোনা থাকত, সে চাইত তার দুটি উপত্যকা হোক। মাটি ছাড়া কিছুই তার মুখ ভরাতে পারবে না। আর যে তওবা করে, আল্লাহ তার তওবা কবুল করেন।’ (আমাদের অনুবাদ) ঠিক তার পরেই (৬৪৪০) উবাই (রাঃ) জানান, তাঁরা এ কথাকে কুরআনের অংশ মনে করতেন, যতক্ষণ না আলহাকুমুত তাকাসুর নাযিল হলো। মাআরিফুল কুরআন একটি ব্যাখ্যা দেয়: সম্ভবত নবী ﷺ নিজের ভাষায় আয়াতটির ব্যাখ্যা করেছিলেন। কেউ কেউ সেই কথাকে কুরআন ভেবেছিলেন, পরে পুরো সূরা তিলাওয়াত হলে দেখা গেল তাতে কথাগুলো নেই।"
          },
          {
            "en": "Ibn Kathir and al-Baghawi also attach a narration from al-Bukhari (6514), from Anas ibn Malik (RA), on what follows a dead person to the grave: family, wealth and deeds. The first two turn back and only the deeds stay; the reflection on 19:95 gives the wording. Read beside the surah, the hadiths agree on what a person really keeps. The tally of wealth walks back from the graveside with the mourners. Only what was given away, and what was done, goes on ahead.",
            "bn": "ইবন কাসীর ও বাগাভী বুখারীর (৬৫১৪) আরেকটি বর্ণনাও এখানে আনেন। আনাস ইবন মালিক (রাঃ) থেকে বর্ণিত এই হাদীসের বিষয়, মৃতের পেছনে কবর পর্যন্ত কী কী যায়: পরিবার, সম্পদ আর আমল। প্রথম দুটি ফিরে আসে, থেকে যায় শুধু আমল। হাদীসটির পুরো কথা আছে ১৯:৯৫ আয়াতের আলোচনায়। সূরার পাশে রেখে পড়লে হাদীসগুলো একই কথা বলে: মানুষের আসলে কী থাকে। সম্পদের হিসাব শোকযাত্রীদের সঙ্গে কবরের পাশ থেকে ফিরে আসে। সামনে যায় শুধু যা দান করা হয়েছে, আর যে আমল করা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowing Comes After the Graves",
          "bn": "জানা হবে কবরের পরে"
        },
        "p": [
          {
            "en": "The surah does not stop at the graves. 102:3 to 102:8 follow: no indeed, you will come to know; then no indeed, you will come to know. No, if only you knew with the knowledge of certainty. You will surely see the Blaze, then you will surely see it with the eye of certainty, then you will surely be asked that Day about the delight. At-Tabari ties the first warning to the grave: Allah told these people, diverted by their rivalry, that they would know what they meet once they visit the graves.",
            "bn": "সূরা কবরে এসে থামে না। এরপর আসে ১০২:৩ থেকে ১০২:৮ আয়াত: কক্ষনো না, শীঘ্রই তোমরা জানবে। আবার বলি, কক্ষনো না, শীঘ্রই জানবে। কক্ষনো না, তোমরা যদি নিশ্চিত জ্ঞানে জানতে! তোমরা অবশ্যই জাহান্নাম দেখবে, তারপর তা দেখবে চাক্ষুষ নিশ্চয়তায়, তারপর সেদিন অবশ্যই নিয়ামত সম্পর্কে তোমাদের জিজ্ঞেস করা হবে। তাবারী প্রথম হুঁশিয়ারিটিকে কবরের সঙ্গে জোড়েন। তাঁর ব্যাখ্যায়, পাল্লায় মজে থাকা এই লোকদের আল্লাহ জানিয়ে দিয়েছেন, কবরে যাওয়ার পর তারা টের পাবে কিসের মুখোমুখি হচ্ছে।"
          },
          {
            "en": "From this at-Tabari draws evidence for the punishment of the grave, and cites a report from 'Ali (RA), through Zirr, about that punishment and the coming down of this surah. At-Tirmidhi (3355) records it and grades it gharib, as Ibn Kathir also notes, so only its topic is mentioned here. As-Sa'di says the cover is lifted at the graves, but only once a fresh start can no longer be made. On the delight of 102:8, the commentaries read here for these two verses attach no hadith, so none is quoted.",
            "bn": "এখান থেকে তাবারী কবরের আযাবের পক্ষে দলিল নেন। যির-এর সূত্রে তিনি আলী (রাঃ)-এর একটি বর্ণনা আনেন, যার বিষয় সেই আযাব আর এই সূরার নাযিল হওয়া। তিরমিযী (৩৩৫৫) এটি বর্ণনা করেছেন এবং একে গারীব বলেছেন, ইবন কাসীরও তা উল্লেখ করেন। তাই এখানে শুধু এর বিষয়টুকু জানানো হলো। সাদী বলেন, কবরে পৌঁছে পর্দা সরে যায়, কিন্তু তখন আর নতুন করে শুরু করার উপায় থাকে না। ১০২:৮ আয়াতের নিয়ামত প্রসঙ্গে এই দুটি আয়াতের আলোচনায় এখানে পড়া কোনো তাফসীর হাদীস আনেনি, তাই কোনো হাদীস উদ্ধৃত হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Quran's Only Graveyards",
          "bn": "কুরআনে মাকাবিরের একমাত্র উল্লেখ"
        },
        "p": [
          {
            "en": "Al-Qurtubi points out that al-maqabir, the graveyards, is mentioned in the revelation only in this surah, and a search of the text bears him out. He then turns to visiting them, which he calls among the greatest medicines for a hard heart, since it brings death and the Hereafter to mind. At-Tirmidhi (1054) records from Buraydah (RA) that the Prophet ﷺ said: I had forbidden you from visiting the graves; Muhammad has been permitted to visit the grave of his mother, so visit them, for they remind of the Hereafter. At-Tirmidhi grades it hasan sahih.",
            "bn": "কুরতুবী দেখান, আল-মাকাবির, অর্থাৎ কবরস্থান শব্দটি গোটা ওহিতে শুধু এই সূরাতেই এসেছে। কুরআনের পাঠ মিলিয়ে দেখলেও কথাটা সত্য প্রমাণিত হয়। এরপর তিনি কবর যিয়ারতের কথায় যান। তাঁর ভাষায়, কঠিন হৃদয়ের জন্য এটি সবচেয়ে বড় ওষুধগুলোর একটি, কারণ তা মৃত্যু আর আখিরাতের কথা মনে করিয়ে দেয়। তিরমিযী (১০৫৪) বুরাইদা (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: আমি তোমাদের কবর যিয়ারত করতে নিষেধ করেছিলাম। মুহাম্মাদকে তাঁর মায়ের কবর যিয়ারতের অনুমতি দেওয়া হয়েছে। অতএব তোমরা যিয়ারত করো, কারণ তা আখিরাতের কথা মনে করিয়ে দেয়। তিরমিযী একে হাসান সহীহ বলেছেন।"
          },
          {
            "en": "Al-Qurtubi then tells the visitor what to look at: people now under the dust who once led armies, competed with companions and clans, and gathered wealth and provisions, and whom death reached at an hour they had not reckoned on. Let the visitor know, he says, that his own leaning towards play is like theirs, and that he is bound for where they went. That turns the surah's opening into a practice. The counting of clans ended among the graves, and the graves are also where the counting can be unlearned.",
            "bn": "এরপর কুরতুবী যিয়ারতকারীকে বলে দেন কী দেখতে হবে। মাটির নিচে আজ যারা শুয়ে আছে, তারা একদিন সেনাবাহিনী চালিয়েছে, সঙ্গী আর গোত্রের সঙ্গে পাল্লা দিয়েছে, ধনসম্পদ আর সঞ্চয় জমিয়েছে। তারপর মৃত্যু এসেছে এমন সময়ে, যা তারা হিসাবেও ধরেনি। তিনি বলেন, যিয়ারতকারী জেনে রাখুক, খেলাধুলার দিকে তার ঝোঁক তাদেরই মতো, আর সে-ও চলেছে সেখানেই, যেখানে তারা গেছে। সূরার শুরুটা এভাবে হয়ে ওঠে এক অভ্যাস। গোত্রের গোনাগুনি শেষ হয়েছিল কবরস্থানে, আর গোনাগুনির নেশা ছাড়ানোর জায়গাও সেই কবরস্থান।"
          }
        ]
      }
    ]
  },
  "102:5": {
    "sections": [
      {
        "h": {
          "en": "A Sentence That Changes Mood",
          "bn": "বাক্যের সুর বদলে যায়"
        },
        "p": [
          {
            "en": "Kalla law ta'lamuna 'ilm al-yaqin: no, if only you knew with the knowledge of certainty. In Arabic the verse is five words, and it follows a sentence the surah has just said twice. 102:3 and 102:4 promised sawfa ta'lamun, you will come to know. Here the same verb returns, but sawfa, a promise about the future, gives way to law, a supposition about a knowledge the listeners do not yet hold. The two verses before say that knowing is coming. This one says what it would do if it were already here.",
            "bn": "কাল্লা লাও তা'লামূনা ইলমাল ইয়াকীন: কক্ষনো না, তোমরা যদি নিশ্চিত জ্ঞান দিয়ে জানতে! আরবিতে আয়াতটি পাঁচ শব্দের। এর ঠিক আগে সূরাটি একই কথা দুবার বলেছে। ১০২:৩ ও ১০২:৪ আয়াতে কথা দেওয়া হয়েছিল, সাওফা তা'লামূন, শিগগিরই তোমরা জানবে। এখানে সেই ক্রিয়াই ফিরে আসে, তবে 'সাওফা' আর নেই। ভবিষ্যতের সেই প্রতিশ্রুতির জায়গায় এসেছে 'লাও', অর্থাৎ যদি। শ্রোতাদের হাতে যে জ্ঞান এখনো নেই, তা ধরে নিয়ে কথা বলা হচ্ছে। আগের দুই আয়াত বলে, জানার দিন আসছে। এ আয়াত বলে, সে জ্ঞান আজই হাতে থাকলে কী ঘটত।"
          },
          {
            "en": "Then it stops. The verse names the condition and never states its result, and the commentators who discuss its grammar say the answer has been left out. They fill the gap in different words, and those words are the main material of this article. The treatment of 102:6 has already set out the threat repeated in 102:3 and 102:4, Qatada's sayings on al-yaqin, and the sight of the heart; they are pointed to here, not retold. What remains is the particle kalla, the unfinished sentence, and the several ways it is completed.",
            "bn": "তারপর আয়াত থেমে যায়। শর্তটা বলা হয়, ফলটা আর বলা হয় না। যে তাফসীরকারেরা এর ব্যাকরণ নিয়ে কথা বলেছেন, তাঁরা বলেন জবাবটা উহ্য রাখা হয়েছে। সেই ফাঁক তাঁরা ভরেছেন ভিন্ন ভিন্ন কথায়, আর সেই কথাগুলোই এ লেখার মূল উপাদান। ১০২:৩ ও ১০২:৪ আয়াতের পুনরাবৃত্ত হুমকি, ইয়াকীন নিয়ে কাতাদার কথা আর অন্তরের চোখে দেখা, এসব ১০২:৬ আয়াতের আলোচনায় আগেই এসেছে। এখানে শুধু সেদিকে ইশারা থাকবে, পুনরাবৃত্তি নয়। বাকি রইল 'কাল্লা' শব্দটি, অসমাপ্ত বাক্যটি, আর সেটি শেষ করার নানা ধরন।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Ways to Hear Kalla",
          "bn": "কাল্লা শোনার তিন রকম"
        },
        "p": [
          {
            "en": "This is the third kalla in four verses, and al-Qurtubi records three views of what the word means in all three places. His own reading is zajr wa tanbih, a rebuke and an alert: a word that stops the listener short and wakes him to what follows. At-Tabari's gloss on this verse leans the same way: this is not how you ought to act, letting rivalry divert you, O people. The Muyassar uses almost the same words, and names the rivalry as one in wealth.",
            "bn": "চারটি আয়াতের মধ্যে এটি তৃতীয় 'কাল্লা'। তিন জায়গাতেই শব্দটির অর্থ নিয়ে কুরতুবী তিনটি মত লিখেছেন। তাঁর নিজের পাঠ: যাজর ওয়া তানবীহ, ধমক আর সতর্ক করা। শব্দটি শ্রোতাকে থমকে দেয়, তারপর সামনের কথার দিকে সজাগ করে। এ আয়াতে তাবারীর ব্যাখ্যাও একই দিকে ঝোঁকে: হে মানুষ, প্রতিযোগিতা তোমাদের ভুলিয়ে রাখবে, এভাবে চলা তোমাদের সাজে না। মুয়াসসার প্রায় একই কথা বলে, আর প্রতিযোগিতাটা যে সম্পদের, তা স্পষ্ট করে দেয়।"
          },
          {
            "en": "Two other readings, which al-Qurtubi gives under qila, it is said, change the word's job. Ibn Abi Hatim took kalla in these three places to mean ala, an opening particle that calls for attention before what follows. Al-Farra' took it to mean haqqan, truly. On the first, the verse opens with a summons; on the second, with an affirmation, so that it reads: truly, if you only knew. On the rebuke reading the word turns away what came before it; on the other two it turns towards what comes next.",
            "bn": "আরও দুটি মত কুরতুবী আনেন 'কীলা', অর্থাৎ বলা হয়, কথাটি দিয়ে। তাতে শব্দটির কাজই বদলে যায়। ইবন আবী হাতিমের মতে এই তিনটি জায়গায় 'কাল্লা' মানে 'আলা'। এটি কথার শুরুতে বসে, পরের কথার দিকে মনোযোগ টানে। ফাররার মতে এর অর্থ 'হাক্কান', সত্যিই। প্রথম মতে আয়াতের শুরু একটা ডাক দিয়ে, দ্বিতীয় মতে একটা দৃঢ় ঘোষণা দিয়ে: সত্যিই, তোমরা যদি জানতে! ধমকের পাঠে শব্দটি আগের কথাকে ফিরিয়ে দেয়। বাকি দুই পাঠে শব্দটি সামনের কথার দিকে মুখ ফেরায়।"
          },
          {
            "en": "The fetched text does not rank the three. Al-Qurtubi states his own view first and adds the others after it without refuting them, and this article keeps them as he does. Each changes how the verse is heard. A rebuke says the rivalry of 102:1 must stop. A call to attention says that what follows matters more than what went before. An affirmation says the knowledge described is real, whether or not the listener has it yet. The commentators leave the choice open, and so does this article.",
            "bn": "যে পাঠ হাতে আছে, তাতে তিনটির মধ্যে কোনোটিকে এগিয়ে রাখা হয়নি। কুরতুবী নিজের মত আগে বলেন, বাকি দুটি পরে আনেন, কিন্তু খণ্ডন করেন না। এ লেখাও সেগুলো সেভাবেই রাখল। প্রতিটি মত আয়াতকে আলাদা করে শোনায়। ধমক বলে, ১০২:১ আয়াতের প্রতিযোগিতা থামাতে হবে। মনোযোগের ডাক বলে, সামনে যা আসছে তা আগের কথার চেয়ে বেশি জরুরি। দৃঢ় ঘোষণা বলে, যে জ্ঞানের কথা হচ্ছে তা সত্য, শ্রোতার হাতে তা থাকুক বা না থাকুক। তাফসীরকারেরা বেছে নেওয়ার ভার খোলা রেখেছেন, এ লেখাও তা-ই রাখল।"
          }
        ]
      },
      {
        "h": {
          "en": "An If Without Its Then",
          "bn": "'যদি' আছে, 'তবে' নেই"
        },
        "p": [
          {
            "en": "Law, if, is a conditional particle that expects a second half: if this were so, that would follow. Here the second half never comes. Al-Qurtubi and al-Baghawi both say so in the grammarians' term: jawab law mahdhuf, the answer of law is omitted. Ma'arif al-Qur'an makes the same point for English readers: the word if requires a principal clause that seems missing here, and the context, it says, suggests what the sense must be. None of the three treats the gap as a flaw; each goes on to supply the missing words.",
            "bn": "'লাও' বা যদি এমন শব্দ, যার পরে দ্বিতীয় অংশ আসার কথা: এমন হলে তেমন হতো। এখানে সেই দ্বিতীয় অংশ আর আসে না। কুরতুবী ও বাগাভী দুজনেই ব্যাকরণের পরিভাষায় তা বলেন: জাওয়াবু লাও মাহযূফ, 'লাও'-এর জবাব উহ্য। মাআরিফুল কুরআন একই কথা বলে ইংরেজি পাঠকের জন্য। 'যদি' শব্দের পরে একটা মূল বাক্য লাগে, এখানে যা নেই বলে মনে হয়। তবে প্রসঙ্গ থেকেই অর্থটা বোঝা যায়, বইটি এমনই বলে। তিনজনের কেউ এই ফাঁককে ত্রুটি ভাবেন না। প্রত্যেকে বরং না-বলা কথাটুকু নিজে পূরণ করে দেন।"
          },
          {
            "en": "That is the shape this article follows. The treatment of 102:6 has already quoted al-Baghawi's supply and as-Sa'di's, so they are only pointed to here: a knowledge that would leave no room for rivalry, and one that would send people hurrying to righteous deeds. The rest have not yet been heard. At-Tabari, al-Qurtubi, Ibn Kathir, the Muyassar and Ma'arif al-Qur'an each write the missing half in their own words, and they do not all write the same thing. Some describe what would stop; others describe what would start.",
            "bn": "এ লেখাও সেই পথে চলবে। বাগাভী আর সা'দী কীভাবে ফাঁকটা পূরণ করেছেন, তা ১০২:৬ আয়াতের আলোচনায় উদ্ধৃত হয়েছে। এখানে শুধু ইশারা: একজনের কথায় সে জ্ঞান প্রতিযোগিতার কোনো জায়গা রাখত না, অন্যজনের কথায় তা মানুষকে নেক আমলের দিকে ছুটিয়ে নিত। বাকিদের কথা এখনো শোনা হয়নি। তাবারী, কুরতুবী, ইবন কাসীর, মুয়াসসার আর মাআরিফুল কুরআন প্রত্যেকে নিজের ভাষায় বাকি অর্ধেকটা লিখেছেন। সবাই একই কথা লেখেননি। কেউ বলেছেন কী থেমে যেত, কেউ বলেছেন কী শুরু হতো।"
          }
        ]
      },
      {
        "h": {
          "en": "Known With Certainty, but What?",
          "bn": "নিশ্চিত জ্ঞান, কিন্তু কিসের?"
        },
        "p": [
          {
            "en": "Before the answer comes the object. Known with certainty, but known about what? At-Tabari names it plainly: if you knew, O people, with a certain knowledge, that Allah will raise you on the Day of Resurrection, after your deaths, out of your graves. Ma'arif al-Qur'an names the reckoning instead: sure knowledge of accountability on the Day of Judgment. The two are close but not identical. One fixes the eye on being raised from the grave; the other on being questioned once raised, which is where the surah itself ends, in 102:8.",
            "bn": "জবাবের আগে প্রশ্ন, জানাটা কিসের? নিশ্চিত জ্ঞান, কিন্তু কোন বিষয়ে? তাবারী সোজাসুজি বলেন: হে মানুষ, তোমরা যদি নিশ্চিতভাবে জানতে যে মৃত্যুর পর কিয়ামতের দিন আল্লাহ তোমাদের কবর থেকে উঠাবেন। মাআরিফুল কুরআন বলে হিসাবের কথা: বিচারের দিনে জবাবদিহির নিশ্চিত জ্ঞান। দুটি কাছাকাছি, তবে হুবহু এক নয়। একটির নজর কবর থেকে ওঠার দিকে। অন্যটির নজর ওঠার পরের জিজ্ঞাসাবাদের দিকে, আর সূরাটি নিজেও শেষ হয়েছে ঠিক সেখানে, ১০২:৮ আয়াতে।"
          },
          {
            "en": "Al-Qurtubi relays, under qila, a third object, a scene rather than a statement: if only the scrolls had already flown, and people had been parted into the wretched and the happy. The picture is of the records already out and the sorting already done. He also reports from Qatada that al-yaqin here is death, or else the resurrection; at-Tabari and al-Baghawi carry another saying of his, and all of these are set out under 102:6. As-Sa'di's phrase, what lies ahead of you, gathers every one of these objects into a single direction.",
            "bn": "কুরতুবী 'কীলা' দিয়ে তৃতীয় একটি বিষয় আনেন। এটি কোনো বক্তব্য নয়, একটি দৃশ্য: যদি আমলনামাগুলো উড়ে গিয়ে থাকত, আর মানুষ ভাগ হয়ে যেত হতভাগা আর সৌভাগ্যবানে। ছবিটা এমন যে আমলনামা বিলি হয়ে গেছে, বাছাইও শেষ। কুরতুবী কাতাদা থেকে এটাও আনেন যে এখানে ইয়াকীন মানে মৃত্যু, অথবা পুনরুত্থান। তাবারী ও বাগাভী কাতাদার আরেকটি কথা আনেন। এসবই ১০২:৬ আয়াতের আলোচনায় এসেছে। সা'দীর ছোট্ট কথা, 'তোমাদের সামনে যা আছে', এই সব বিষয়কে একই দিকে জড়ো করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Today's Knowledge of Tomorrow",
          "bn": "আজকের জানা, কালকের ঘটনা"
        },
        "p": [
          {
            "en": "Al-Qurtubi's own supply is the fullest. If you knew today, of the resurrection, what you will know when the blast of the trumpet comes to you and the graves split open from over your bodies, how your gathering will be, that would busy you away from rivalry in the world. Two times sit in that one sentence. There is al-yawm, today, when the knowing is still a choice, and there is the moment of the trumpet, when the same knowledge arrives whether it is wanted or not.",
            "bn": "কুরতুবীর নিজের পূরণটাই সবচেয়ে বিস্তারিত। শিঙায় ফুঁক যখন তোমাদের কাছে পৌঁছবে, কবরগুলো যখন তোমাদের দেহের উপর থেকে ফেটে যাবে, তখন পুনরুত্থান নিয়ে যা জানবে, তা যদি আজই জানতে! তোমাদের সমবেত করা কেমন হবে, তা যদি জানতে! তাহলে সে জ্ঞান তোমাদের দুনিয়ার প্রতিযোগিতা থেকে সরিয়ে অন্য কাজে ব্যস্ত রাখত। এক বাক্যে দুটি সময় পাশাপাশি বসে আছে। একটা 'আল-ইয়াওম', আজ, যখন জানা না-জানা এখনো নিজের হাতে। অন্যটা শিঙার মুহূর্ত, যখন কেউ চাক বা না চাক, সেই একই জ্ঞান এসে হাজির হবে।"
          },
          {
            "en": "On this reading the verse is not asking for new information. Everyone in the graves will know what the trumpet announces. What the verse imagines is that knowledge brought forward into the present, while there is still a day to spend differently. Al-Qurtubi's verb, shaghala, to keep busy, is the one al-Baghawi uses in his supply as well: real knowledge occupies a person. Set beside the surah's first word, alhakum, it diverted you, the point is plain. Something will fill the attention; the verse asks what it will be.",
            "bn": "এ পাঠে আয়াতটি নতুন কোনো খবর চাইছে না। শিঙা যা ঘোষণা করবে, কবরের সবাই তা জানবে। আয়াত যা কল্পনা করছে, তা হলো সেই জ্ঞানকে বর্তমানে টেনে আনা, যখন দিনটা অন্যভাবে কাটানোর সুযোগ এখনো আছে। কুরতুবী যে ক্রিয়া ব্যবহার করেছেন, 'শাগালা', ব্যস্ত রাখা, বাগাভীও তাঁর পূরণে একই ক্রিয়া ব্যবহার করেন। খাঁটি জ্ঞান মানুষকে ব্যস্ত রাখে। সূরার প্রথম শব্দ 'আলহাকুম', তোমাদের ভুলিয়ে রেখেছে, এর পাশে রাখলে কথাটা পরিষ্কার। কিছু না কিছু মনোযোগ দখল করবেই। আয়াতের প্রশ্ন, সেটা কী হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Halting, Then Hastening",
          "bn": "থেমে যাওয়া, তারপর ছুটে চলা"
        },
        "p": [
          {
            "en": "Ibn Kathir completes the sentence by reaching back to the surah's opening: if you knew with true knowledge, rivalry would not have diverted you from seeking the abode of the Hereafter until you came to the graves. His supply simply undoes 102:1 and 102:2, and his closing words, until you came to the graves, take up the surah's own phrase from 102:2. Ma'arif al-Qur'an does the same in other words: with sure knowledge of the reckoning, you would not have engrossed yourselves in competing for worldly goods and taking pride in their abundance. In both, what certainty produces is an absence: the chase that would never have happened.",
            "bn": "ইবন কাসীর বাক্যটি শেষ করেন সূরার শুরুর দিকে ফিরে গিয়ে: তোমরা যদি খাঁটি জ্ঞান দিয়ে জানতে, তবে প্রতিযোগিতা তোমাদের আখিরাতের ঘর খোঁজা থেকে ভুলিয়ে রাখত না, কবরে পৌঁছানো পর্যন্ত। তাঁর পূরণ যেন ১০২:১ ও ১০২:২ আয়াতকে উল্টে দেয়। শেষ কথাটা, কবরে পৌঁছানো পর্যন্ত, ১০২:২ আয়াতের নিজের ভাষাকেই ফিরিয়ে আনে। মাআরিফুল কুরআন অন্য ভাষায় একই কথা বলে: হিসাবের নিশ্চিত জ্ঞান থাকলে তোমরা দুনিয়ার সম্পদ জমানোর পাল্লায় আর তার প্রাচুর্য নিয়ে গর্বে ডুবে থাকতে না। দুজনের কথাতেই নিশ্চয়তার ফল একটা শূন্যতা। যে দৌড় কখনো শুরুই হতো না, সেটাই তার ফল।"
          },
          {
            "en": "The Muyassar adds a movement. If you knew with true knowledge, you would be restrained, inzajartum, and you would hurry to rescue yourselves from ruin. The first verb shares its root with zajr, the rebuke al-Qurtubi hears in kalla: the verse rebukes, and real knowledge would let the rebuke take hold. The second verb turns from stopping to running. The Muyassar's picture is of someone who sees danger, halts, and then moves fast in the other direction, towards safety rather than towards more.",
            "bn": "মুয়াসসার এতে একটা গতি যোগ করে। তোমরা যদি খাঁটি জ্ঞান দিয়ে জানতে, তবে থেমে যেতে, 'ইনযাজারতুম', আর নিজেদের ধ্বংস থেকে বাঁচাতে দ্রুত ছুটে যেতে। প্রথম ক্রিয়াটির ধাতু আর 'যাজর' শব্দের ধাতু একই। কুরতুবী 'কাল্লা'-য় এই যাজর বা ধমকই শোনেন। আয়াত ধমক দেয়, আর খাঁটি জ্ঞান থাকলে সে ধমক কাজে লাগত। দ্বিতীয় ক্রিয়াটি থামা থেকে দৌড়ের দিকে মোড় নেয়। মুয়াসসারের ছবিটা এমন একজনের, যে বিপদ দেখে থমকে দাঁড়ায়, তারপর উল্টো দিকে জোরে ছোটে। সে ছোটে নিরাপত্তার দিকে, আরও বেশির দিকে নয়।"
          },
          {
            "en": "At-Tabari's supply holds both halves and names them. Rivalry would not have diverted you from obedience to Allah your Lord; you would have hastened to His worship, to heeding His command and His prohibition, and to rejecting the world, out of fear for yourselves of His punishment. He adds that the people of interpretation said the same, and gives Qatada as his witness. In his reading certainty does not only remove a distraction. It sets a person running towards worship, towards obedience, and away from a tight grip on the world.",
            "bn": "তাবারীর পূরণে দুটো অংশই আছে, আর তিনি দুটোর নামও দেন। প্রতিযোগিতা তোমাদের রব আল্লাহর আনুগত্য থেকে ভুলিয়ে রাখত না। তোমরা তাঁর ইবাদতের দিকে ছুটে যেতে, তাঁর আদেশ-নিষেধ মেনে চলতে, আর তাঁর শাস্তির ভয়ে নিজেদের জন্য দরদ নিয়ে দুনিয়াকে ছেড়ে দিতে। তিনি যোগ করেন, তাফসীরকারেরা এমনই বলেছেন, আর সাক্ষী হিসেবে কাতাদার কথা আনেন। তাঁর পাঠে নিশ্চয়তা শুধু একটা বাধা সরায় না। মানুষকে ছুটিয়ে নেয় ইবাদত আর আনুগত্যের দিকে, আর দুনিয়াকে আঁকড়ে ধরা মুঠি আলগা করে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowing That Is Itself Sure",
          "bn": "যে জানা নিজেই নিশ্চিত"
        },
        "p": [
          {
            "en": "The phrase 'ilm al-yaqin joins two nouns, knowledge and certainty, in a possessive construction: literally, the knowledge of the certainty. At-Tabari and al-Baghawi both unfold it as 'ilman yaqinan, a certain knowledge, a knowing that is itself sure. Al-Baghawi and al-Qurtubi compare the construction to haqq al-yaqin in 56:95, a joining of the same kind. The point of the grammar is modest but real: the verse is not naming a new subject called certainty. It is describing the quality of a knowing: not what is known, but how firmly it is held.",
            "bn": "'ইলমুল ইয়াকীন' কথাটিতে দুটি বিশেষ্য জোড়া লেগেছে, জ্ঞান আর নিশ্চয়তা, সম্বন্ধের গঠনে। শব্দে শব্দে অর্থ দাঁড়ায় নিশ্চয়তার জ্ঞান। তাবারী ও বাগাভী দুজনেই এটি খুলে বলেন 'ইলমান ইয়াকীনান' দিয়ে, অর্থাৎ নিশ্চিত জ্ঞান, এমন জানা যা নিজেই পাকা। বাগাভী ও কুরতুবী এ গঠনকে ৫৬:৯৫ আয়াতের 'হাক্কুল ইয়াকীন'-এর সঙ্গে তুলনা করেন, দুটি একই ধরনের জোড়। ব্যাকরণের কথাটা ছোট, কিন্তু কাজের। আয়াত নিশ্চয়তা নামে নতুন কোনো বিষয়ের কথা বলছে না। বলছে জানার ধরন নিয়ে। কী জানা হলো তা নয়, জানাটা কতটা মজবুত, সেটাই কথা।"
          },
          {
            "en": "That quality is what separates this knowing from the knowing promised in 102:3 and 102:4. Those verses say the knowing will come. This verse asks for a knowledge sure enough to act on before the graves are reached. None of the tafsir fetched for this verse attaches a hadith to it; the narrations Ibn Kathir gathers on the surah belong to its opening verses and are treated under them. The verse is left to speak through its own grammar, and through the commentators who completed it.",
            "bn": "এই ধরনটাই ১০২:৩ ও ১০২:৪ আয়াতে প্রতিশ্রুত জানা থেকে এ জানাকে আলাদা করে। সেই দুই আয়াত বলে, জানার দিন আসবে। এ আয়াত এমন নিশ্চিত জ্ঞান চায়, যা কবরে পৌঁছার আগেই কাজে রূপ নেয়। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। সূরা নিয়ে ইবন কাসীর যে বর্ণনাগুলো এনেছেন, সেগুলো শুরুর আয়াতগুলোর, আলোচনাও হয়েছে সেখানে। আয়াতটি তাই কথা বলে নিজের ব্যাকরণ দিয়ে, আর যাঁরা একে পূর্ণ করেছেন সেই তাফসীরকারদের মুখে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Half Left to You",
          "bn": "বাকি অর্ধেক আপনার হাতে"
        },
        "p": [
          {
            "en": "At-Tabari's gloss addresses the verse twice to ayyuha an-nas, O people, and nothing in it narrows the address to one group. The verse is a warning turned on whoever reads it, and its unfinished sentence makes that plain. The commentators supplied the missing half for their readers, and their supplies differ, but each describes the same person: someone diverted by the chase for more until the graves, who would have lived differently had he truly known what lay ahead. None of them names a nation, a class or a rival. The portrait is of a habit, and that habit can be found in any reader.",
            "bn": "তাবারীর ব্যাখ্যায় আয়াতটির সম্বোধন দুবার এসেছে, 'আইয়ুহান নাস', হে মানুষ। সম্বোধনকে কোনো একটি দলে সীমিত করার কিছু তাতে নেই। আয়াতটি এক সতর্কবাণী, যা ফেরানো আছে পাঠকের নিজের দিকে, আর অসমাপ্ত বাক্যটাই সে কথা স্পষ্ট করে। তাফসীরকারেরা নিজেদের পাঠকের জন্য বাকি অর্ধেকটা পূরণ করেছেন। তাঁদের কথা আলাদা, কিন্তু প্রত্যেকে একই মানুষের ছবি আঁকেন। সে মানুষ বেশি পাওয়ার দৌড়ে কবর পর্যন্ত ভুলে থাকে। সামনে কী আছে তা সত্যিই জানলে তার জীবন অন্যরকম হতো। তাঁদের কেউ কোনো জাতি, শ্রেণি বা প্রতিপক্ষের নাম নেন না। ছবিটা একটা অভ্যাসের, আর সে অভ্যাস যেকোনো পাঠকের মধ্যেই পাওয়া যেতে পারে।"
          },
          {
            "en": "The reader's own supply is what the verse leaves open. If I knew, today, with a knowledge as settled in me as the trumpet is certain, what would I stop, and what would I start? Ibn Kathir's answer was that seeking the Hereafter would not have been crowded out. At-Tabari's was worship, obedience and a looser hold on the world. The next verse swears that the sight is coming in any case. This verse asks whether the knowing will come early enough to be of use.",
            "bn": "পাঠকের নিজের পূরণটাই আয়াত খোলা রেখে দিয়েছে। শিঙার ফুঁক যতটা নিশ্চিত, ততটা পাকা জ্ঞান যদি আজ আমার ভেতরে থাকত, তাহলে আমি কী থামাতাম, আর কী শুরু করতাম? ইবন কাসীরের জবাব ছিল, আখিরাতের খোঁজ তখন চাপা পড়ত না। তাবারীর জবাব ছিল ইবাদত, আনুগত্য, আর দুনিয়ার উপর আলগা মুঠি। পরের আয়াত কসম খেয়ে বলছে, দেখা হবেই। এ আয়াতের প্রশ্ন শুধু এটুকু: জানাটা কি সময়মতো আসবে, যখন তা কাজে লাগবে?"
          }
        ]
      }
    ]
  },
  "102:6": {
    "sections": [
      {
        "h": {
          "en": "An Oath in Two Words",
          "bn": "দুই শব্দে এক শপথ"
        },
        "p": [
          {
            "en": "La-tarawunna al-jahim: you will surely see the Blaze. In Arabic the verse is two words, and its force sits in the grammar. The la- at the front and the doubled -nna at the end mark a sworn statement, and al-Qurtubi says so plainly: the verse rests on an implied oath. He calls it another threat, laid on top of the ones before it, and fixes its time: you will see the Jahim in the Hereafter.",
            "bn": "লাতারাউন্নাল জাহীম: তোমরা অবশ্যই জ্বলন্ত আগুন দেখবে। আরবিতে আয়াতটি মাত্র দুই শব্দের, আর এর জোর লুকিয়ে আছে ব্যাকরণে। শুরুর 'লা' আর শেষের দ্বিত্ব 'ন্না' শপথ করে বলা কথার চিহ্ন। কুরতুবী সোজাসুজি বলেন, আয়াতের ভেতরে একটি উহ্য শপথ আছে। তিনি একে বলেন আরেকটি হুমকি, আগেরগুলোর উপর নতুন করে চাপানো। সময়টাও তিনি বেঁধে দেন: আখিরাতে তোমরা জাহীম দেখবে।"
          },
          {
            "en": "Ibn Kathir reads the verse as a key to what came before. Twice the surah has said kalla sawfa ta'lamun, no indeed, you will come to know, without saying what would be known. This, he says, is the explanation of that threat: what they will come to know is the sight of the Fire. The Muyassar compresses 102:5 to 102:8 into a single line: you will surely behold the Jahim, then behold it beyond doubt.",
            "bn": "ইবন কাসীরের চোখে আয়াতটি আগের কথার চাবি। সূরাটি দুবার বলেছে কাল্লা সাওফা তা'লামূন, কক্ষনো না, শিগগিরই তোমরা জানবে। কিন্তু কী জানবে, তা বলেনি। ইবন কাসীর বলেন, এ আয়াত সেই হুমকির ব্যাখ্যা: তারা যা জানবে, তা হলো আগুনকে চোখে দেখা। মুয়াসসার ১০২:৫ থেকে ১০২:৮ পর্যন্ত এক বাক্যে গুটিয়ে আনে: তোমরা অবশ্যই জাহীম দেখবে, তারপর নিঃসন্দেহে দেখবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Warning Comes Twice",
          "bn": "সতর্কবাণী কেন দুবার"
        },
        "p": [
          {
            "en": "102:3 and 102:4 repeat a single sentence, the second time after thumma, then. At-Tabari glosses kalla as: this is not how you ought to act, letting rivalry divert you. He adds that when the Arabs wanted to make a warning harsher, they said the word twice. Al-Hasan al-Basri, in Ibn Kathir and in al-Baghawi (who pairs him with Muqatil), calls it a threat after a threat; al-Qurtubi gives the same words from Mujahid, and from al-Farra' the view that the repetition is for emphasis and severity.",
            "bn": "১০২:৩ ও ১০২:৪ আয়াতে একই বাক্য দুবার এসেছে, দ্বিতীয়বার সামনে 'সুম্মা', অর্থাৎ তারপর। তাবারী 'কাল্লা'-র অর্থ করেন এভাবে: প্রতিযোগিতা তোমাদের ভুলিয়ে রাখবে, এভাবে চলা তোমাদের সাজে না। তিনি যোগ করেন, আরবরা সতর্কবাণী আরও কঠোর করতে চাইলে শব্দটি দুবার বলত। ইবন কাসীর ও বাগাভী হাসান বসরীর কথা আনেন, বাগাভী তাঁর পাশে মুকাতিলকেও রাখেন: এ হলো হুমকির পর হুমকি। কুরতুবী একই কথা আনেন মুজাহিদ থেকে, আর ফাররা থেকে আনেন এ মত যে পুনরাবৃত্তি জোর আর কঠোরতার জন্য।"
          },
          {
            "en": "Others hear two different moments. Al-Qurtubi reports Ibn 'Abbas: you will know what comes down on you of punishment in the grave, then you will know in the Hereafter when the punishment falls; the first is the grave, the second the Hereafter, and the repetition covers both. He relays a report from 'Ali (RA), through Zirr ibn Hubaysh, on the punishment of the grave and the coming down of this surah; at-Tirmidhi's grading of it is given under 102:1 and 102:2. And he reads the first warning as in the graves.",
            "bn": "কেউ কেউ এখানে দুটি আলাদা মুহূর্ত শোনেন। কুরতুবী ইবন আব্বাস (রাঃ)-এর কথা আনেন: কবরে তোমাদের উপর যে আযাব নামবে, তা তোমরা জানবে। তারপর আখিরাতে আযাব যখন নেমে আসবে, তখন জানবে। প্রথমটা কবরে, দ্বিতীয়টা আখিরাতে, তাই পুনরাবৃত্তি দুই অবস্থার জন্য। তিনি যির ইবন হুবাইশের সূত্রে আলী (রাঃ)-এর একটি রিওয়ায়াতও আনেন, যার বিষয় কবরের আযাব ও এ সূরার নাযিল হওয়া। তিরমিযী এর যে মান বলেছেন, তা আছে ১০২:১ ও ১০২:২ আয়াতের আলোচনায়। কুরতুবী প্রথম সতর্কবাণীটি বোঝেন কবরের প্রসঙ্গে।"
          },
          {
            "en": "Ad-Dahhak divides the people rather than the times. At-Tabari gives it with his chain: the first kalla sawfa ta'lamun, he said, is for the disbelievers; the second, for the believers. Al-Qurtubi, al-Baghawi and Ibn Kathir carry the same split. Al-Qurtubi and al-Baghawi report his recitation of the two verbs in opposite orders, so that detail is left aside. Emphasis, two stages, or two groups: the commentators keep these side by side, and so does this article.",
            "bn": "দাহহাক সময় নয়, মানুষ ভাগ করেন। তাবারী সনদসহ তাঁর কথা আনেন: প্রথম 'কাল্লা সাওফা তা'লামূন' কাফিরদের উদ্দেশে, দ্বিতীয়টি মুমিনদের উদ্দেশে। কুরতুবী, বাগাভী ও ইবন কাসীরও এই ভাগের কথা বলেন। দুটি ক্রিয়া দাহহাক কীভাবে পড়তেন, সে বিবরণ কুরতুবী আর বাগাভী দেন উল্টো ক্রমে, তাই সে প্রসঙ্গ এখানে বাদ রইল। জোর দেওয়া, দুই পর্যায়, নাকি দুই দল? তাফসীরকারেরা মতগুলো পাশাপাশি রেখেছেন, এ লেখাও তা-ই রাখল।"
          }
        ]
      },
      {
        "h": {
          "en": "If Only, and Then Silence",
          "bn": "যদি, তারপর নীরবতা"
        },
        "p": [
          {
            "en": "Then a third kalla, this time with law, if: no, if only you knew with the knowledge of certainty. Al-Qurtubi says the word returns as a rebuke because each time something new follows it, as if to say: do not, for you will regret it; do not, for you will earn the punishment. Both he and al-Baghawi note that the answer to law is left unsaid, and both set 'ilm al-yaqin beside haqq al-yaqin in 56:95. Al-Baghawi supplies the missing half: if you knew with certainty, what you knew would occupy you and leave no room for rivalry and boasting.",
            "bn": "তারপর তৃতীয় 'কাল্লা', এবার সঙ্গে 'লাও', অর্থাৎ যদি: কক্ষনো না, তোমরা যদি নিশ্চিত জ্ঞান দিয়ে জানতে! কুরতুবী বলেন, শব্দটি ধমক হয়ে বারবার ফিরে আসে, কারণ প্রতিবার তার পরে নতুন কিছু আসে। যেন বলা হচ্ছে: এমন কোরো না, পরে পস্তাবে; এমন কোরো না, শাস্তির যোগ্য হবে। তিনি আর বাগাভী দুজনেই বলেন, 'যদি'-র জবাবটা উহ্য রাখা হয়েছে। দুজনেই 'ইলমুল ইয়াকীন'-কে রাখেন ৫৬:৯৫ আয়াতের 'হাক্কুল ইয়াকীন'-এর পাশে। বাগাভী বাকি অর্ধেকটা পূরণ করে দেন: নিশ্চিতভাবে জানলে সেই জ্ঞানই তোমাদের ব্যস্ত রাখত, প্রতিযোগিতা আর অহংকারের কোনো জায়গা থাকত না।"
          },
          {
            "en": "What is the certainty? Qatada, in at-Tabari and al-Baghawi: we used to be told that the knowledge of certainty is to know that Allah will raise a person after death. Al-Qurtubi gives two more from Qatada: al-yaqin here is death, or else the resurrection, because when it comes, doubt is gone. As-Sa'di puts the matter in the heart: if you knew what lies ahead of you with a knowledge that reaches the heart, rivalry would not have diverted you, and you would have hurried to good deeds.",
            "bn": "এই নিশ্চয়তা কীসের? তাবারী ও বাগাভী কাতাদার কথা আনেন: আমাদের বলা হতো, ইলমুল ইয়াকীন মানে এ কথা জানা যে আল্লাহ মৃত্যুর পর মানুষকে আবার জীবিত করবেন। কুরতুবী কাতাদা থেকে আরও দুটি মত আনেন: এখানে ইয়াকীন মানে মৃত্যু, অথবা পুনরুত্থান, কারণ তা এসে গেলে আর কোনো সন্দেহ থাকে না। সা'দী কথাটা বলেন অন্তরের ভাষায়: সামনে যা আছে, তা যদি এমন জ্ঞানে জানতে যা হৃদয়ে পৌঁছায়, তবে প্রতিযোগিতা তোমাদের ভুলিয়ে রাখত না, তোমরা নেক আমলের দিকে ছুটে যেতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Seeing It, or Being Shown It",
          "bn": "দেখবে, নাকি দেখানো হবে"
        },
        "p": [
          {
            "en": "The verb itself is read two ways. Most read la-tarawunna, with fatha on the ta: you will see. Al-Qurtubi and al-Baghawi report that Ibn 'Amir and al-Kisa'i read la-turawunna, with damma, from araytuhu ash-shay', I showed him the thing: you will be shown it. Al-Qurtubi spells out the picture behind that reading: you will be gathered to it, and so you will see it. For the majority reading both give the same gloss: you will see it with your own eyes, from a distance.",
            "bn": "ক্রিয়াটি নিজেই দুইভাবে পড়া হয়। অধিকাংশের পাঠ 'লাতারাউন্না', তা অক্ষরে যবর দিয়ে: তোমরা দেখবে। কুরতুবী ও বাগাভী জানান, ইবন আমির ও কিসাঈ পড়েছেন 'লাতুরাউন্না', পেশ দিয়ে, 'আরাইতুহুশ শাইআ' থেকে, অর্থাৎ আমি তাকে জিনিসটা দেখালাম। মানে দাঁড়ায়: তোমাদের তা দেখানো হবে। এ পাঠের পেছনের ছবিটা কুরতুবী খুলে বলেন: তোমাদের তার কাছে জড়ো করা হবে, ফলে তোমরা তা দেখবে। অধিকাংশের পাঠের ব্যাখ্যায় দুজনেই একই কথা বলেন: তোমরা নিজের চোখে দূর থেকে তা দেখবে।"
          },
          {
            "en": "At-Tabari's account is narrower. He names only al-Kisa'i, and has him read damma on the first verb and fatha on the second, in 102:7. He then gives his own preference, fatha in both, because the authorities he counts as proof agree on it. That is his weighting; al-Qurtubi and al-Baghawi report the other reading without rejecting it. Held side by side, the two readings add rather than compete: the Blaze will be seen, and those who see it will be brought to it and made to see it.",
            "bn": "তাবারীর বিবরণ আরও সংকীর্ণ। তিনি শুধু কিসাঈর নাম নেন, আর বলেন, কিসাঈ প্রথম ক্রিয়ায় পেশ আর ১০২:৭ আয়াতের দ্বিতীয়টিতে যবর পড়েছেন। এরপর তিনি নিজের পছন্দ জানান: দুটিতেই যবর, কারণ যাঁদের কথাকে তিনি দলীল মানেন, তাঁরা এতে একমত। এটা তাঁর বিচার। কুরতুবী ও বাগাভী অন্য পাঠটি উল্লেখ করেন, প্রত্যাখ্যান করেন না। দুটি পাঠ পাশাপাশি রাখলে একটি অন্যটির সঙ্গে লড়ে না, বরং যোগ করে: জাহীম দেখা যাবে, আর যারা দেখবে তাদের টেনে এনে দেখানো হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Eyes Will See It",
          "bn": "কার চোখ তা দেখবে"
        },
        "p": [
          {
            "en": "At-Tabari's gloss names the addressees: you will see, O polytheists, Jahannam on the Day of Resurrection, then see it openly, never absent from it. Ibn 'Abbas, in a report at-Tabari gives on 102:7, says the same of the second seeing: it means the people of shirk. Al-Qurtubi's first view agrees: the address is to the disbelievers for whom the Fire has become due. As-Sa'di says you will arrive at the Resurrection and see the Jahim that Allah prepared for the disbelievers, and names the cause: it was the lack of real knowledge that brought you to what you will see.",
            "bn": "তাবারীর ব্যাখ্যায় সম্বোধিতদের পরিচয় আছে: হে মুশরিকরা, কিয়ামতের দিন তোমরা জাহান্নাম দেখবে, তারপর তা দেখবে প্রকাশ্যে, তার থেকে আড়ালে থাকতে পারবে না। ১০২:৭ আয়াতে তাবারী ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা আনেন। দ্বিতীয় দেখা সম্পর্কে সেখানেও একই কথা: এর অর্থ শিরককারীরা। কুরতুবীর প্রথম মতও তাই: সম্বোধন সেই কাফিরদের প্রতি, যাদের জন্য আগুন অবধারিত হয়ে গেছে। সা'দী বলেন, তোমরা কিয়ামতে উপস্থিত হবে আর দেখবে সেই জাহীম, যা আল্লাহ কাফিরদের জন্য প্রস্তুত রেখেছেন। কারণটাও তিনি বলে দেন: প্রকৃত জ্ঞান না থাকাই তোমাদের সেই পরিণতিতে পৌঁছে দিল, যা তোমরা দেখবে।"
          },
          {
            "en": "Al-Qurtubi then gives a second view, under qila: the address is general, as in 19:71, and there is none of you but will come to it. On that view the Fire is a home made ready for the disbelievers and a crossing for the believers, and he points to a hadith in the Sahih. Muslim (195) records it in a long narration: \"the first of you would pass with (the swiftness) of lightning\", and later, \"Then (they would pass) like the passing of the wind, then like the passing of a bird, and the hastening of persons would be according to their deeds.\"",
            "bn": "এরপর কুরতুবী 'বলা হয়' দিয়ে দ্বিতীয় মত আনেন: সম্বোধন সবার প্রতি, যেমন ১৯:৭১ আয়াতে আছে, তোমাদের এমন কেউ নেই যে সেখানে পৌঁছাবে না। এ মতে আগুন কাফিরদের জন্য প্রস্তুত আবাস, আর মুমিনদের জন্য পার হওয়ার পথ। এখানে তিনি সহীহের একটি হাদীসের দিকে ইঙ্গিত করেন। মুসলিম (১৯৫) এক দীর্ঘ বর্ণনার ভেতরে হাদীসটি এনেছেন: তোমাদের প্রথম দল পার হবে বিদ্যুতের গতিতে। কিছু পরে আছে: তারপর বাতাসের গতিতে, তারপর পাখির গতিতে, আর মানুষের দ্রুততা হবে তাদের আমল অনুযায়ী।"
          },
          {
            "en": "That hadith describes the crossing on that Day and was not narrated about this verse; the link is al-Qurtubi's, made under the general view. None of the tafsir fetched for 102:6 attaches a hadith narrated about these two words themselves. The two views of the address are left here as the commentators leave them. Both hold the sight itself to be certain; they differ only on whom the verse is speaking to.",
            "bn": "এ হাদীস সেদিনের পারাপারের বর্ণনা, এ আয়াত সম্পর্কে বর্ণিত নয়। যোগসূত্রটা কুরতুবীর, সাধারণ সম্বোধনের মতের অধীনে টানা। ১০২:৬ আয়াতের জন্য আনা কোনো তাফসীরে এই দুই শব্দ সম্পর্কে বর্ণিত কোনো হাদীস নেই। সম্বোধন কাদের প্রতি, এ নিয়ে দুই মত তাফসীরকারেরা যেভাবে রেখেছেন, এখানেও সেভাবেই রইল। দুই মতেই দেখাটা নিশ্চিত। পার্থক্য শুধু এতে যে আয়াত কার সঙ্গে কথা বলছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Heart's Eye, Then Head's Eye",
          "bn": "অন্তরের চোখ, তারপর মাথার চোখ"
        },
        "p": [
          {
            "en": "102:7 repeats the oath and adds two words: then you will surely see it with the eye of certainty, 'ayn al-yaqin. Al-Baghawi and al-Qurtubi gloss it as mushahada, witnessing; as-Sa'di as sight with the eyes, and he cites 18:53, where the guilty see the Fire, realise they will fall into it, and find no way to turn from it. Al-Qurtubi also relays, under qila, that the second seeing tells of their lasting stay in the Fire: a sight that continues without a break.",
            "bn": "১০২:৭ আয়াত শপথটা আবার করে, সঙ্গে যোগ করে আরও দুটি শব্দ: তারপর তোমরা অবশ্যই তা দেখবে আইনুল ইয়াকীন দিয়ে, নিশ্চয়তার চোখে। বাগাভী ও কুরতুবী এর অর্থ করেন মুশাহাদা, অর্থাৎ প্রত্যক্ষ দেখা। সা'দী বলেন, এ হলো চোখের দেখা, আর প্রমাণ আনেন ১৮:৫৩ আয়াত থেকে: অপরাধীরা আগুন দেখবে, বুঝবে তারা তাতে পড়তে যাচ্ছে, আর তা থেকে সরে যাওয়ার কোনো পথ পাবে না। কুরতুবী 'বলা হয়' দিয়ে আরও আনেন যে দ্বিতীয় দেখা আগুনে তাদের স্থায়ী অবস্থানের খবর: এমন দেখা যা চলতেই থাকবে, থামবে না।"
          },
          {
            "en": "The distinction between the two certainties is drawn in a view al-Qurtubi relays without naming who held it. If only you knew today, in this world, with the knowledge of certainty about what lies ahead, you would see the Jahim with the eyes of your hearts, since such knowledge pictures for the heart the stages of the Resurrection and the distances it crosses. Then you will see it with the eye of certainty: at the moment of seeing with the eye of the head, so that it never leaves your sight. On this reading, 102:6 is a sight of the heart, open in this life.",
            "bn": "দুই নিশ্চয়তার পার্থক্য এসেছে এমন এক মতে, যা কুরতুবী বর্ণনা করেন, তবে মতটি কার তা বলেন না। আজ এই দুনিয়াতেই যদি সামনের বিষয়ে তোমাদের ইলমুল ইয়াকীন থাকত, তবে তোমরা অন্তরের চোখে জাহীম দেখতে। কারণ এমন জ্ঞান হৃদয়ের সামনে কিয়ামতের পর্বগুলো আর তার দীর্ঘ পথ এঁকে দেয়। তারপর তোমরা তা দেখবে আইনুল ইয়াকীনে, অর্থাৎ যখন মাথার চোখে সরাসরি দেখবে, আর তা চোখের আড়াল হবে না। এ ব্যাখ্যায় ১০২:৬ আয়াতের দেখা হলো অন্তরের দেখা, যার দরজা এই জীবনেই খোলা।"
          },
          {
            "en": "Ma'arif al-Qur'an calls 'ayn al-yaqin the certainty gained by physical observation, and the highest degree of certainty. To show the gap between being told and seeing, it relays from Ahmad and at-Tabarani a report through Ibn 'Abbas concerning Musa (AS) and the calf. It is known here only through that relay and was not confirmed in a fetched collection, so this article names its topic and does not retell it.",
            "bn": "মাআরিফুল কুরআন বলে, আইনুল ইয়াকীন হলো চোখে দেখে পাওয়া নিশ্চয়তা, আর এটাই নিশ্চয়তার সর্বোচ্চ স্তর। শোনা আর দেখার ফারাক বোঝাতে কিতাবটি আহমাদ ও তাবারানী থেকে ইবন আব্বাস (রাঃ)-এর সূত্রে মূসা (আঃ) ও বাছুরের প্রসঙ্গে একটি বর্ণনা আনে। বর্ণনাটি এখানে শুধু এই উদ্ধৃতির মাধ্যমেই জানা, কোনো হাদীসগ্রন্থে মিলিয়ে দেখা যায়নি। তাই এখানে কেবল এর বিষয়টুকু বলা হলো, কাহিনিটি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Dates, Water and a Question",
          "bn": "খেজুর, পানি আর একটি প্রশ্ন"
        },
        "p": [
          {
            "en": "The sequence closes in 102:8 with a question: then you will surely be asked that Day about an-na'im, the delight. At-Tabari: Allah will ask you about the delight you lived in during this world, what you did in it, how you came by it, where you obtained it and what you did with it. Ibn Kathir: about thanks for what Allah gave you of health, security, provision and the rest. As-Sa'di: whether you thanked Him for it and gave Him His due in it, or were deceived by it, or even used it to disobey Him.",
            "bn": "১০২:৮ আয়াতে এসে ধারাটা শেষ হয় একটি প্রশ্নে: তারপর সেদিন অবশ্যই তোমাদের জিজ্ঞেস করা হবে নাঈম, অর্থাৎ নিয়ামত সম্পর্কে। তাবারী বলেন, দুনিয়ায় যে নিয়ামতের মধ্যে তোমরা ছিলে, আল্লাহ সে সম্পর্কে জিজ্ঞেস করবেন: তাতে কী করেছ, কোন পথে তা পেয়েছ, কোথা থেকে জোগাড় করেছ, আর তা দিয়ে কী করেছ। ইবন কাসীরের মতে প্রশ্ন হবে শুকরিয়া নিয়ে, আল্লাহর দেওয়া সুস্থতা, নিরাপত্তা, রিযিক ইত্যাদির শুকরিয়া। সা'দী বলেন, জানতে চাওয়া হবে, তোমরা কি এর শুকরিয়া আদায় করেছিলে, এতে আল্লাহর হক দিয়েছিলে? নাকি এতে ধোঁকা খেয়েছিলে, এমনকি এ দিয়েই তাঁর নাফরমানি করেছিলে?"
          },
          {
            "en": "What the delight is, the commentators list in many forms. At-Tabari gives security and health, from Ibn Mas'ud and Mujahid; health of the body, the hearing and the sight, from Ibn 'Abbas, citing 17:36; and wellbeing, from others. Ibn Kathir relays Mujahid's every pleasure of this world and calls it the most comprehensive of the sayings. At-Tirmidhi (3356) records from az-Zubair (RA): \"O Messenger of Allah! Which are the delights that we will be asked about, when they (delights) are but the two black things: dates and water?\" The Prophet ﷺ said: \"But it is what shall come.\" At-Tirmidhi grades it hasan.",
            "bn": "নিয়ামত বলতে কী, তাফসীরকারেরা তার নানা রূপ গুনিয়েছেন। তাবারী ইবন মাসউদ (রাঃ) ও মুজাহিদ থেকে আনেন নিরাপত্তা আর সুস্থতা। ইবন আব্বাস (রাঃ) থেকে আনেন দেহ, শ্রবণ আর দৃষ্টির সুস্থতা, সঙ্গে ১৭:৩৬ আয়াতের প্রমাণ। অন্যদের থেকে আনেন আফিয়াত, অর্থাৎ নিরাপদ সুস্থ জীবন। ইবন কাসীর মুজাহিদের মত আনেন, দুনিয়ার প্রতিটি স্বাদ, আর বলেন এটাই সবচেয়ে ব্যাপক মত। তিরমিযী (৩৩৫৬) যুবাইর (রাঃ) থেকে বর্ণনা করেন: হে আল্লাহর রাসূল, কোন নিয়ামত সম্পর্কে আমাদের জিজ্ঞেস করা হবে? এ তো কেবল দুটি কালো জিনিস, খেজুর আর পানি! নবী ﷺ বললেন: তবে তা আসছে। তিরমিযী হাদীসটিকে হাসান বলেছেন।"
          },
          {
            "en": "Muslim (2038) records from Abu Hurayrah (RA) that the Prophet ﷺ went out one day or night and found Abu Bakr and 'Umar; hunger had brought them out, and he said the same had brought him out. An Ansari welcomed them with dates, slaughtered a sheep, and they ate and drank their fill. Then the Prophet ﷺ said to them: \"By Him in Whose Hand is my life, you will certainly be questioned about this bounty on the Day of judgment. Hunger brought you out of your house, then you did not return until this bounty came to you.\" Al-Qurtubi opens his comment on 102:8 with it.",
            "bn": "মুসলিম (২০৩৮) আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেন: এক দিন বা এক রাতে নবী ﷺ বের হয়ে আবু বকর ও উমার (রাঃ)-কে পেলেন। ক্ষুধা তাঁদের ঘর থেকে বের করে এনেছিল, আর তিনি বললেন, তাঁকেও সেই একই জিনিস বের করেছে। এক আনসারী খেজুর দিয়ে তাঁদের আপ্যায়ন করলেন, একটি ভেড়া জবাই করলেন, আর তাঁরা পেট ভরে খেলেন ও পান করলেন। তখন নবী ﷺ তাঁদের বললেন: যাঁর হাতে আমার প্রাণ, তাঁর কসম, কিয়ামতের দিন এই নিয়ামত সম্পর্কে তোমাদের অবশ্যই জিজ্ঞেস করা হবে। ক্ষুধা তোমাদের ঘর থেকে বের করেছিল, আর এই নিয়ামত না পাওয়া পর্যন্ত তোমরা ফেরোনি। কুরতুবী ১০২:৮ আয়াতের আলোচনা এ হাদীস দিয়েই শুরু করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Seeing It While It Still Helps",
          "bn": "যখন দেখা এখনো কাজে আসে"
        },
        "p": [
          {
            "en": "Read in order, 102:5 to 102:8 move from a knowledge that would have helped, to a sight that will come regardless, to a question about the very things that once distracted. The verse at the centre is sworn, so the seeing is not in doubt; only its timing and its use are. On the view al-Qurtubi relays, there is a seeing of the Jahim open now, with the heart, while it can still change what a person spends a day chasing, and a seeing later that changes nothing.",
            "bn": "১০২:৫ থেকে ১০২:৮ পর্যন্ত পরপর পড়লে একটা ধারা চোখে পড়ে। প্রথমে এমন জ্ঞান, যা কাজে আসত। তারপর এমন দেখা, যা আসবেই। শেষে প্রশ্ন, ঠিক সেই জিনিসগুলো নিয়ে যা একদিন ভুলিয়ে রেখেছিল। মাঝের আয়াতটি শপথ করে বলা, তাই দেখা নিয়ে সংশয় নেই। প্রশ্ন শুধু কখন, আর কী কাজে। কুরতুবীর বর্ণিত মত অনুযায়ী জাহীমের এক দেখা এখনই খোলা, অন্তর দিয়ে, যখন তা মানুষের সারাদিনের ছুটে চলার দিক বদলে দিতে পারে। আরেক দেখা আসবে পরে, যা কিছুই বদলাবে না।"
          },
          {
            "en": "The verse describes what the text describes: a threat and a scene of the next life, addressed in at-Tabari's reading to polytheists diverted by rivalry. It licenses nothing against any living person or community. It gives no one the right to say who will see the Fire as a home and who as a crossing; al-Qurtubi himself leaves that question with two views. Its warning is turned first on the reader, who also counts, compares and puts off what matters.",
            "bn": "আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: আখিরাতের এক হুমকি আর এক দৃশ্য। তাবারীর ব্যাখ্যায় এর সম্বোধন প্রতিযোগিতায় মত্ত মুশরিকদের প্রতি। কোনো জীবিত ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কে আগুনকে আবাস হিসেবে দেখবে আর কে পারাপারের পথ হিসেবে, তা বলে দেওয়ার অধিকার এ আয়াত কাউকে দেয় না। কুরতুবী নিজেও প্রশ্নটি দুই মতের মধ্যে রেখে দিয়েছেন। এর সতর্কবাণী সবার আগে পাঠকের দিকেই ফেরানো, কারণ তিনিও গোনেন, তুলনা করেন, আর জরুরি কাজ পিছিয়ে রাখেন।"
          }
        ]
      }
    ]
  },
  "102:8": {
    "sections": [
      {
        "h": {
          "en": "The Question That Ends the Surah",
          "bn": "সূরার শেষ কথা একটি প্রশ্ন"
        },
        "p": [
          {
            "en": "Thumma la-tus'alunna yawma'idhin 'an an-na'im: then you will surely be asked, that Day, about the delight. In Arabic the verse is five words, and the surah ends on them. It opened, in 102:1, with people kept busy by the wish for more. It closes by asking about what was already in their hands. The verse does not say who will ask. At-Tabari names Him: Allah, Mighty and Majestic, will surely ask you about the delight you were in during this world. The questions at-Tabari then lists are set out in the reflection on 102:6.",
            "bn": "সুম্মা লাতুসআলুন্না ইয়াওমাইযিন আনিন নাঈম: তারপর সেদিন নিয়ামত সম্পর্কে তোমাদের অবশ্যই জিজ্ঞেস করা হবে। আরবিতে আয়াতটি পাঁচ শব্দের, আর এখানেই সূরার শেষ। ১০২:১ আয়াতে সূরাটি শুরু হয়েছিল এমন মানুষদের দিয়ে, যাদের আরও পাওয়ার নেশা ব্যস্ত রেখেছে। শেষ হচ্ছে তাদের হাতে আগে থেকেই যা ছিল, তার প্রশ্ন দিয়ে। কে জিজ্ঞেস করবেন, আয়াতে তা বলা নেই। তাবারী তাঁর নাম বলে দেন: দুনিয়ায় তোমরা যে নিয়ামতের মধ্যে ছিলে, মহান আল্লাহ তোমাদের তা নিয়ে অবশ্যই জিজ্ঞেস করবেন। এরপর তাবারী যে প্রশ্নগুলো গুনিয়ে দেন, সেগুলো ১০২:৬ আয়াতের আলোচনায় আছে।"
          },
          {
            "en": "Ibn Kathir says what the asking is after: thanks for what Allah favoured you with, health, security, provision and more. As-Sa'di describes two ways of having held the delight. One person thanked for it, gave Allah His right in it and did not use it to help him disobey. To such people, he says, Allah will give a delight higher and better than the first. The other was deceived by it and never gave thanks; there as-Sa'di recalls 46:20, which has its own reflection. So the question has a good answer, and the good answer leads to more delight.",
            "bn": "প্রশ্নটা আসলে কী নিয়ে, ইবন কাসীর তা বলে দেন: আল্লাহ যে সুস্থতা, নিরাপত্তা, রিযিক আর অন্য সব নিয়ামত দিয়েছেন, তার শুকরিয়া নিয়ে। সা'দী দেখান, নিয়ামত হাতে রাখার দুটি ধরন আছে। একজন শুকরিয়া আদায় করেছে, এতে আল্লাহর হক দিয়েছে, নাফরমানির কাজে একে লাগায়নি। সা'দী বলেন, এমন মানুষকে আল্লাহ আগের চেয়ে উঁচু ও উত্তম নিয়ামত দেবেন। অন্যজন নিয়ামত পেয়ে ধোঁকায় পড়েছে, শুকরিয়া আদায় করেনি। এখানে সা'দী ৪৬:২০ আয়াত মনে করিয়ে দেন, যার আলাদা আলোচনা আছে। তাহলে এ প্রশ্নের ভালো জবাবও আছে, আর সেই জবাব নিয়ে যায় আরও নিয়ামতের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Safe, Well, Hearing and Seeing",
          "bn": "নিরাপদ দেহ, সজাগ কান, খোলা চোখ"
        },
        "p": [
          {
            "en": "What is the delight? At-Tabari says the interpreters differed, and he groups their answers. Security and health: this he reports from Ibn Mas'ud (RA), Mujahid and ash-Sha'bi, and from Sufyan. Hearing, sight and health of the body: from Ibn 'Abbas (RA) and al-Hasan. Ibn 'Abbas adds that Allah will ask the servants what they used these for, though He knows that better than they do, and he joins it to 17:36, where hearing, sight and the heart are all asked about. A third answer, from Abu Ja'far, is a single word: al-'afiya, wellbeing.",
            "bn": "নাঈম বা নিয়ামত বলতে কী? তাবারী বলেন, এ নিয়ে তাফসীরকারদের মত আলাদা, আর তিনি মতগুলো ভাগে ভাগে সাজান। প্রথম ভাগ, নিরাপত্তা আর সুস্থতা। এ কথা তিনি আনেন ইবন মাসউদ (রাঃ), মুজাহিদ, শা'বী ও সুফিয়ান থেকে। দ্বিতীয় ভাগ, শোনা, দেখা আর দেহের সুস্থতা। এটি ইবন আব্বাস (রাঃ) ও হাসানের কথা। ইবন আব্বাস আরও বলেন, এগুলো কোন কাজে লাগিয়েছে, আল্লাহ বান্দাদের তা জিজ্ঞেস করবেন, যদিও তিনি তাদের চেয়ে ভালো জানেন। এর সঙ্গে তিনি মেলান ১৭:৩৬ আয়াত, যেখানে কান, চোখ আর অন্তর সবকিছু নিয়েই প্রশ্নের কথা আছে। তৃতীয় জবাব আবু জাফরের, মাত্র এক শব্দে: আফিয়াত, অর্থাৎ ভালো থাকা।"
          },
          {
            "en": "Al-Baghawi adds two names: 'Ikrima said health and free time, and Sa'id ibn Jubayr said health, free time and wealth. Beside these the commentators set the Prophet's ﷺ hadith on two blessings, health and free time, which al-Bukhari records (6412); its words are quoted in the reflection on 30:43. Ibn Kathir explains the loss it speaks of: people fall short in thanking for these two, and whoever does not do what is due for them has lost out.",
            "bn": "বাগাভী আরও দুজনের নাম যোগ করেন। ইকরিমা বলেছেন, সুস্থতা আর অবসর। সাঈদ ইবন জুবাইর বলেছেন, সুস্থতা, অবসর আর সম্পদ। এর পাশে তাফসীরকারেরা রাখেন সুস্থতা আর অবসর, এই দুই নিয়ামত নিয়ে নবী ﷺ-এর হাদীস, যা বুখারী (৬৪১২) বর্ণনা করেছেন। এর পুরো কথা ৩০:৪৩ আয়াতের আলোচনায় আছে। সেখানে যে লোকসানের কথা, ইবন কাসীর তা বুঝিয়ে দেন: মানুষ এ দুটির শুকরিয়ায় কমতি করে, আর যে এর হক আদায় করে না, সে-ই ঠকে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Cup of Honey, Named",
          "bn": "মধুর পেয়ালা হাতে একটি কথা"
        },
        "p": [
          {
            "en": "Another group in at-Tabari pointed to food and drink. Bukayr ibn 'Atiq saw Sa'id ibn Jubayr being brought a drink of honey. He drank it and said: \"This is the delight you will be asked about\" (our translation). Abu Umama (RA) said wheat bread and sweet water. In Ibn Kathir, al-Hasan speaks of lunch and supper, and Abu Qilaba of honey and ghee eaten with pure bread. Al-Qurtubi names Jabir ibn 'Abdullah (RA) for the pleasures of food and drink.",
            "bn": "তাবারীর আরেক দল আঙুল তোলেন খাবার আর পানীয়ের দিকে। বুকাইর ইবন আতীক দেখেছিলেন, সাঈদ ইবন জুবাইরের কাছে মধুর শরবত আনা হলো। তিনি তা পান করে বললেন: \"এ-ই সেই নিয়ামত, যা নিয়ে তোমাদের জিজ্ঞেস করা হবে\" (আমাদের অনুবাদ)। আবু উমামা (রাঃ) বলেছেন গমের রুটি আর মিঠা পানির কথা। ইবন কাসীরের বর্ণনায় হাসান বলেন দুপুর আর রাতের খাবারের কথা, আর আবু কিলাবা বলেন খাঁটি রুটির সঙ্গে মধু ও ঘি খাওয়ার কথা। পানাহারের স্বাদ, এ মতের জন্য কুরতুবী নাম নেন জাবির ইবন আবদুল্লাহ (রাঃ)-এর।"
          },
          {
            "en": "Abu Ma'mar 'Abdullah ibn Sakhbara spoke of a whole city. At-Tabari reports his words through Mujahid: \"No one in Kufa wakes except in delight. The humblest of them in living eats wheat bread, drinks the water of the Euphrates and takes shelter in the shade, and that is part of the delight\" (our translation). Makhul, in al-Qurtubi, draws the circle wider: full bellies, cool drink, the shade of homes, a well-balanced build and the sweetness of sleep. Much of that list can pass through one ordinary day without being noticed, and noticing it is where thanks begins.",
            "bn": "আবু মা'মার আবদুল্লাহ ইবন সাখবারা বলেছিলেন গোটা এক শহরের কথা। মুজাহিদের সূত্রে তাবারী তাঁর কথা আনেন: \"কুফায় যে-ই সকালে ওঠে, নিয়ামতের মধ্যেই ওঠে। তাদের মধ্যে সবচেয়ে সাদামাটা যার জীবন, সেও গমের রুটি খায়, ফুরাতের পানি পান করে, ছায়ায় আশ্রয় নেয়। আর এ তো নিয়ামতেরই অংশ\" (আমাদের অনুবাদ)। কুরতুবীর বর্ণনায় মাকহূল পরিধিটা আরও বড় করেন: ভরা পেট, ঠান্ডা পানীয়, ঘরের ছায়া, সুঠাম গড়ন আর ঘুমের আরাম। এ তালিকার অনেক কিছুই সাধারণ একটা দিনে নজরের আড়ালে পার হয়ে যায়। নজরে পড়া থেকেই শুকরিয়ার শুরু।"
          }
        ]
      },
      {
        "h": {
          "en": "The Table After Hunger",
          "bn": "ক্ষুধার পরের দস্তরখান"
        },
        "p": [
          {
            "en": "Al-Qurtubi brings Muslim's report (2038) from Abu Hurayra (RA): hunger had brought Abu Bakr and 'Umar (RA) out of their houses, and the Prophet ﷺ too. An Ansari, back from fetching fresh water, praised Allah that no one had more honourable guests that day, then served them dates and a sheep. And \"after they had eaten of it and of the bunch and drank, and when they had taken their fill and had been fully satisfied with the drink, Allah's Messenger (ﷺ) said to Abu Bakr and Umar: By Him in Whose Hand is my life, you will certainly be questioned about this bounty on the Day of judgment.\"",
            "bn": "কুরতুবী আনেন সহীহ মুসলিমের (২০৩৮) একটি হাদীস, বর্ণনাকারী আবু হুরায়রা (রাঃ)। ক্ষুধা আবু বকর ও উমার (রাঃ)-কে ঘর থেকে বের করে এনেছিল, নবী ﷺ-কেও। এক আনসারী মিঠা পানি আনতে গিয়েছিলেন। ফিরে তাঁদের দেখে তিনি আল্লাহর প্রশংসা করলেন: আজ তাঁর চেয়ে সম্মানিত মেহমান আর কারও নেই। তারপর খেজুর আর একটি ভেড়া দিয়ে আপ্যায়ন করলেন। এরপর হাদীসে আছে: \"তাঁরা সেই ভেড়া আর সেই খেজুরের ছড়া থেকে খেলেন ও পান করলেন। যখন তাঁরা পেট ভরে খেলেন আর তৃপ্তি ভরে পান করলেন, রাসূলুল্লাহ ﷺ আবু বকর ও উমারকে বললেন: যাঁর হাতে আমার প্রাণ, তাঁর কসম, কিয়ামতের দিন এই নিয়ামত সম্পর্কে তোমাদের অবশ্যই জিজ্ঞেস করা হবে\" (আমাদের অনুবাদ)।"
          },
          {
            "en": "Muslim's report leaves the host unnamed. Al-Qurtubi says he was Malik ibn at-Tayyihan, known as Abu al-Haytham. At-Tirmidhi has a longer telling that names him (2369), which he grades hasan sahih gharib, so it is only mentioned here. An-Nasa'i (3639) records, within a longer narration and without a grading, that Jabir (RA) brought fresh dates and water, and that after eating and drinking the Prophet ﷺ called this part of the delight people will be asked about. Both times the reminder comes after the food has been enjoyed.",
            "bn": "মুসলিমের বর্ণনায় মেজবানের নাম নেই। কুরতুবী বলেন, তিনি মালিক ইবন তাইয়িহান, লোকে তাঁকে চিনত আবুল হাইসাম নামে। তিরমিযীর একটি দীর্ঘ বর্ণনায় (২৩৬৯) তাঁর নাম আছে। তিরমিযী সেটিকে হাসান সহীহ গরীব বলেছেন, তাই এখানে শুধু উল্লেখ করা হলো। নাসাঈ (৩৬৩৯) একটি লম্বা বর্ণনার ভেতরে, কোনো মান না বলে, জানান: জাবির (রাঃ) তাজা খেজুর আর পানি এনেছিলেন। খাওয়া আর পান করার পর নবী ﷺ একে সেই নিয়ামতের অংশ বললেন, যা নিয়ে মানুষকে জিজ্ঞেস করা হবে। দুবারই কথাটা মনে করিয়ে দেওয়া হলো তৃপ্তি করে খাওয়ার পর।"
          },
          {
            "en": "Some Companions wondered what delight they had at all. In a report at-Tirmidhi grades hasan (3356), az-Zubayr (RA) asks this when they had only dates and water; it is quoted in the reflection on 102:6. In the next report (3357), from Abu Hurayra (RA), the people add that the enemy is present and their swords are on their shoulders. At-Tirmidhi holds the first route to be more correct. In both, the Prophet ﷺ answers that it will come. The commentaries read here do not explain that answer further.",
            "bn": "কোনো কোনো সাহাবী ভেবে পাননি, তাঁদের কাছে নিয়ামত বলতে আছেটা কী। তিরমিযীর একটি বর্ণনায় (৩৩৫৬), যাকে তিনি হাসান বলেছেন, যুবাইর (রাঃ) এ প্রশ্ন করেন, যখন তাঁদের সম্বল শুধু খেজুর আর পানি। এর কথাগুলো ১০২:৬ আয়াতের আলোচনায় আছে। পরের বর্ণনায় (৩৩৫৭), আবু হুরায়রা (রাঃ) থেকে, লোকেরা যোগ করেন যে শত্রু সামনে, আর তলোয়ার তাঁদের কাঁধে। তিরমিযীর কাছে প্রথম সূত্রটি বেশি সঠিক। দুই বর্ণনাতেই নবী ﷺ জবাব দেন যে তা সামনে আসবে। এখানে পড়া তাফসীরগুলো এ জবাবের আর কোনো ব্যাখ্যা দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Gifts That Are Not Eaten",
          "bn": "যে নিয়ামত থালায় থাকে না"
        },
        "p": [
          {
            "en": "Some answers leave the table behind. Muhammad ibn Ka'b said the delight is what Allah favoured us with through Muhammad ﷺ, and al-Qurtubi's text sets 3:164 beside it. Al-Hasan and al-Mufaddal said it is the lightening of the laws and the easing of the Qur'an, with 22:78 and 54:17; al-Baghawi gives this from al-Husayn ibn al-Fadl. Abu al-'Aliya said Islam and the sunan. Al-Qurtubi's verdict is measured: all of these are blessings, and the servant will be asked whether he gave thanks for them or denied them, but the earlier views are more apparent, and Allah knows best.",
            "bn": "কিছু জবাব দস্তরখান ছাড়িয়ে যায়। মুহাম্মাদ ইবন কা'ব বলেন, নাঈম হলো মুহাম্মাদ ﷺ-কে দিয়ে আল্লাহ আমাদের যে অনুগ্রহ করেছেন। কুরতুবীর লেখায় এর পাশে আছে ৩:১৬৪ আয়াত। হাসান ও মুফাদ্দাল বলেন, এ হলো শরীয়তের বিধান হালকা করা আর কুরআনকে সহজ করা, সঙ্গে ২২:৭৮ ও ৫৪:১৭ আয়াত। বাগাভী এ মত আনেন হুসাইন ইবন ফাদল থেকে। আবুল আলিয়া বলেন, ইসলাম আর সুন্নাহসমূহ। কুরতুবীর রায় মাপা: এ সবই নিয়ামত, আর বান্দাকে জিজ্ঞেস করা হবে সে এর শুকরিয়া আদায় করেছে নাকি অস্বীকার করেছে। তবে আগের মতগুলো বেশি স্পষ্ট, আর আল্লাহই ভালো জানেন।"
          },
          {
            "en": "Al-Qurtubi also gives Malik's view: health of the body and goodness of spirit. Ibn Kathir brings a hadith close to it, which Ibn Majah records (2141) without a grading. The Prophet ﷺ came to a gathering in good cheer, and when the talk turned to wealth he said that there is no harm in it for someone who has taqwa, that for such a person health is better, and that good cheer is among the blessings. It does not mention this verse. A glad heart, then, is itself a gift: something to thank Allah for, and nothing to feel guilty about.",
            "bn": "কুরতুবী ইমাম মালিকের মতও আনেন: দেহের সুস্থতা আর মনের প্রফুল্লতা। এর কাছাকাছি একটি হাদীস আনেন ইবন কাসীর, যা ইবন মাজাহ (২১৪১) কোনো মান না বলে বর্ণনা করেছেন। নবী ﷺ এক মজলিসে এলেন হাসিখুশি মনে। কথা সচ্ছলতার দিকে গড়ালে তিনি বললেন, যার তাকওয়া আছে, তার জন্য এতে দোষ নেই। তার জন্য সুস্থতা এর চেয়ে ভালো, আর মনের প্রফুল্লতাও নিয়ামতের মধ্যে পড়ে। হাদীসটিতে এ আয়াতের উল্লেখ নেই। তাহলে খুশি মনটাও এক দান। এর জন্য আল্লাহর শুকরিয়া করতে হয়, অপরাধবোধে ভুগতে হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Shelter, Cloth and a Crust",
          "bn": "একটু ছায়া, কাপড়, রুটির টুকরা"
        },
        "p": [
          {
            "en": "Is anything left out of the question? At-Tabari reports al-Hasan and Qatada saying that the son of Adam is not asked about three things, while everything beyond them carries asking and reckoning, except as Allah wills: a garment to cover his nakedness, a piece of bread to strengthen his back, and a house to shade him. Sufyan ibn 'Uyayna, in al-Qurtubi, says the same of plain food that stops hunger and plain cloth that covers nakedness. His proof is Adam (AS) in the Garden, promised in 20:118 and 20:119 that he would not go hungry or bare, or suffer thirst or the sun's heat. Abu Nasr al-Qushayri speaks similarly.",
            "bn": "প্রশ্নের বাইরে কি কিছু থাকে? তাবারী হাসান ও কাতাদার কথা আনেন: তিনটি জিনিস নিয়ে আদম সন্তানকে জিজ্ঞেস করা হবে না, এর বাইরে সবকিছুতে প্রশ্ন আর হিসাব আছে, আল্লাহ যা চান তা ছাড়া। জিনিস তিনটি হলো লজ্জা ঢাকার কাপড়, পিঠ সোজা রাখার মতো রুটির টুকরা, আর ছায়া দেওয়ার মতো ঘর। কুরতুবীর বর্ণনায় সুফিয়ান ইবন উয়াইনা ক্ষুধা মেটানোর সাদামাটা খাবার আর লজ্জা ঢাকার সাদামাটা কাপড় নিয়ে একই কথা বলেন। তাঁর দলীল জান্নাতে আদম (আঃ), যাঁকে ২০:১১৮ ও ২০:১১৯ আয়াতে কথা দেওয়া হয়েছিল, সেখানে ক্ষুধা, বিবস্ত্রতা, পিপাসা বা রোদের কষ্ট থাকবে না। আবু নাসর কুশাইরীও এমন কথাই বলেন।"
          },
          {
            "en": "Al-Qurtubi traces this view to a hadith at-Tirmidhi records (2341) from 'Uthman (RA) and grades hasan sahih. It lists what the son of Adam has a right to: a house to live in, a garment to cover his nakedness, and bread and water. It does not mention 102:8; the link is al-Qurtubi's. The commentators also carry a report through Abu 'Asib on what is exempt, which was not confirmed here and is only named. On the other side stands Abu Umama (RA), who counts wheat bread and sweet water among the things asked about.",
            "bn": "কুরতুবীর মতে এ কথার উৎস একটি হাদীস, যা তিরমিযী (২৩৪১) উসমান (রাঃ) থেকে এনেছেন আর হাসান সহীহ বলেছেন। আদম সন্তানের কীসে হক আছে, হাদীসটি তা গুনিয়ে দেয়: থাকার একটি ঘর, লজ্জা ঢাকার কাপড়, আর রুটি ও পানি। এতে ১০২:৮ আয়াতের উল্লেখ নেই, যোগসূত্রটা কুরতুবীর। কোন কোন জিনিস প্রশ্নের বাইরে, তা নিয়ে আবু আসীবের সূত্রে একটি বর্ণনাও তাফসীরকারেরা আনেন। তা এখানে যাচাই করা যায়নি, তাই শুধু উল্লেখ করা হলো। অন্যদিকে আছেন আবু উমামা (রাঃ), যিনি গমের রুটি আর মিঠা পানিকেও প্রশ্নের ভেতরে ধরেন।"
          }
        ]
      },
      {
        "h": {
          "en": "One Word, No Kind Singled Out",
          "bn": "এক শব্দ, আলাদা কোনো ভাগ নেই"
        },
        "p": [
          {
            "en": "After the reports comes at-Tabari's own preference. The right view, he says, is that Allah has told us He will ask these people about the delight, and did not single out one kind of it rather than another. He made the statement general, so He will ask them, as He said, about all of the delight, and not about some of it without the rest. Mujahid's words are just as wide: every pleasure of this world. Ibn Kathir calls that the most comprehensive of the sayings, and the Muyassar too writes: all kinds of delight.",
            "bn": "বর্ণনাগুলোর শেষে তাবারী জানান নিজের পছন্দের মত। তাঁর কথায় সঠিক হলো এই: আল্লাহ জানিয়েছেন যে তিনি এই লোকদের নিয়ামত নিয়ে জিজ্ঞেস করবেন, কিন্তু কোনো একটি ধরনকে অন্যগুলো থেকে আলাদা করেননি। কথাটা তিনি ব্যাপক রেখেছেন। তাই তিনি যেমন বলেছেন, তেমনই সব নিয়ামত নিয়ে জিজ্ঞেস করবেন, কিছু বাদ দিয়ে কিছু নিয়ে নয়। মুজাহিদের কথাও এমনই ব্যাপক: দুনিয়ার প্রতিটি স্বাদ। ইবন কাসীর একে সবচেয়ে ব্যাপক মত বলেন। মুয়াসসারও লেখে: সব ধরনের নিয়ামত।"
          },
          {
            "en": "Ma'arif al-Qur'an spells Mujahid's words out: food, clothes, house, wife, children, authority and honour. It adds that the ear, the eye and the heart hold millions of blessings, and that a person will be asked how they used them at every moment of life. At-Tabari's wording, all of the delight, leaves none of the earlier answers outside the question: the honey in Sa'id's cup, the safety Ibn Mas'ud named, the hearing and sight Ibn 'Abbas named. That is his own preference.",
            "bn": "মাআরিফুল কুরআন মুজাহিদের কথাটা খুলে লেখে: খাবার, পোশাক, ঘর, স্ত্রী, সন্তান, ক্ষমতা আর সম্মান। আরও বলে, কান, চোখ আর অন্তরের ভেতরে আছে লাখো নিয়ামত, আর জীবনের প্রতিটি মুহূর্তে মানুষ এগুলো কীভাবে কাজে লাগিয়েছে, তা জিজ্ঞেস করা হবে। তাবারীর কথা হলো 'সব নিয়ামত'। তাতে আগের কোনো জবাবই প্রশ্নের বাইরে থাকে না: সাঈদের পেয়ালার মধু, ইবন মাসউদের বলা নিরাপত্তা, ইবন আব্বাসের বলা শোনা আর দেখা। এ তাঁর নিজের পছন্দের মত।"
          }
        ]
      },
      {
        "h": {
          "en": "Rebuke for One, Honour for Another",
          "bn": "কারও জন্য ধমক, কারও জন্য সম্মান"
        },
        "p": [
          {
            "en": "Is everyone asked? Al-Baghawi opens with Muqatil: the verse means the disbelievers of Makkah, who lived in comfort and will be asked about the thanks they did not give, having worshipped other than the Lord of that delight. He says this is al-Hasan's view, and al-Qurtubi quotes al-Hasan saying that only the people of the Fire are asked about it. A report about Abu Bakr (RA) is relayed for this side by al-Qushayri; it was not confirmed here, so it is only named. Others make it general: Qatada says Allah will ask everyone who was given a blessing, and Ma'arif says all of you.",
            "bn": "সবাইকেই কি জিজ্ঞেস করা হবে? বাগাভী শুরু করেন মুকাতিলের কথা দিয়ে: এখানে উদ্দেশ্য মক্কার কাফিররা। তারা আরামে ছিল, অথচ নিয়ামতের রবকে ছেড়ে অন্যের ইবাদত করেছে। যে শুকরিয়া তারা আদায় করেনি, তা নিয়েই তাদের জিজ্ঞেস করা হবে। বাগাভী বলেন, হাসানের মতও এটাই। কুরতুবীও হাসানের কথা আনেন যে এ প্রশ্ন শুধু জাহান্নামীদের জন্য। এ মতের পক্ষে কুশাইরী আবু বকর (রাঃ)-কে নিয়ে একটি বর্ণনা আনেন। তা এখানে যাচাই করা যায়নি, তাই শুধু উল্লেখ করা হলো। অন্যদের কাছে কথাটা সবার জন্য। কাতাদা বলেন, যাকেই নিয়ামত দেওয়া হয়েছে, আল্লাহ তাকেই জিজ্ঞেস করবেন। মাআরিফ বলে, তোমাদের সবাইকে।"
          },
          {
            "en": "Al-Mawardi, in al-Qurtubi, says the question covers believer and disbeliever, but it does not sound the same to both. For the believer it is good news, that the delight of this world and the next will be joined for him; for the disbeliever, a rebuke. Al-Qushayri reconciles the reports the same way: all are asked, and the believer's question is an honour, because he gave thanks. Al-Qurtubi calls this good, since the wording is general. The verse licenses nothing against any living person or community, and no one can say how another's question will go.",
            "bn": "কুরতুবীর বর্ণনায় মাওয়ার্দী বলেন, প্রশ্নটা মুমিন আর কাফির দুজনের জন্যই, তবে দুজনের কানে তা একরকম শোনায় না। মুমিনের জন্য এ সুসংবাদ: দুনিয়া আর আখিরাতের নিয়ামত তার জন্য এক করে দেওয়া হবে। কাফিরের জন্য এ ধমক। কুশাইরীও বর্ণনাগুলো এভাবেই মেলান: সবাইকে জিজ্ঞেস করা হবে, আর মুমিনের প্রশ্নটা সম্মানের, কারণ সে শুকরিয়া আদায় করেছে। কুরতুবী একে সুন্দর মত বলেন, কারণ আয়াতের শব্দ ব্যাপক। কোনো জীবিত ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কার প্রশ্ন কেমন হবে, তা অন্য কেউ বলতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "An Answer Worth Preparing",
          "bn": "জবাবটা আজই গুছিয়ে রাখা"
        },
        "p": [
          {
            "en": "In 14:34 the favours of Allah are too many to count; here they are asked about. No one, then, can come with a finished list, and the reflection on 14:34 takes up what thanks can look like when the counting fails. What these commentaries ask for is nearer: thanks, Allah's right given, and the gift not turned against Him. The surah that began with the chase for more, in 102:1 and 102:2, ends by pointing back at the cup already poured. Drink it, name who gave it, and let one good use of it be today's answer.",
            "bn": "১৪:৩৪ আয়াতে আল্লাহর নিয়ামত গুনে শেষ করা যায় না, আর এখানে সেই নিয়ামত নিয়েই প্রশ্ন। তাহলে পুরো তালিকা হাতে নিয়ে কেউ হাজির হতে পারবে না। গোনা যেখানে হার মানে, সেখানে শুকরিয়া কেমন হতে পারে, ১৪:৩৪ আয়াতের আলোচনায় তা আছে। এ তাফসীরগুলো যা চায়, তা আরও কাছের: শুকরিয়া, আল্লাহর হক আদায়, আর তাঁর দান দিয়ে তাঁর নাফরমানি না করা। সূরাটি ১০২:১ ও ১০২:২ আয়াতে শুরু হয়েছিল বেশি পাওয়ার দৌড় দিয়ে। শেষে ফিরিয়ে আনে সেই পেয়ালার কাছে, যা আগেই ভরা। পান করুন, কে দিয়েছেন তাঁর নাম নিন, আর এর একটা ভালো ব্যবহারই হোক আজকের জবাব।"
          }
        ]
      }
    ]
  }
});
