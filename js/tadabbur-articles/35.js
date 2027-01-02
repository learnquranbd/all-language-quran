/**
 * Tadabbur long-form articles — surah 35.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "35:1": {
    "sections": [
      {
        "h": {
          "en": "The First Word, Fatir",
          "bn": "প্রথম শব্দ, ফাতির"
        },
        "p": [
          {
            "en": "The surah is named for its first real word after the praise: Fatir. Al-Qurtubi explains that al-fatir is al-khaliq, the Creator, but he reaches that meaning through the root. Al-fatr, he says, is the splitting open of a thing: fatartuhu fa-infatara, I split it and it split apart. He cites the camel whose eye-tooth breaks through the gum, and a sword with a crack running down its blade. Fatr is also al-ibtida and al-ikhtira, the beginning of something and its invention from nothing at all.",
            "bn": "সূরাটির নাম এসেছে প্রশংসার পরের প্রথম আসল শব্দ থেকে: ফাতির। কুরতুবী বলেন, আল-ফাতির মানে আল-খালিক, স্রষ্টা, তবে তিনি অর্থে পৌঁছান ধাতুর পথ ধরে। তাঁর মতে আল-ফাতর হলো কোনো জিনিসকে চিরে খুলে ফেলা: ফাতারতুহু ফানফাতারা, আমি তা চিরলাম আর তা চিরে গেল। উদাহরণ দেন সেই উটের, যার দাঁত মাড়ি ভেদ করে বেরিয়ে আসে, আর সেই তরবারির, যার ফলায় ফাটল নেমে গেছে। ফাতর আবার আল-ইবতিদা ও আল-ইখতিরা, অর্থাৎ শূন্য থেকে কোনো কিছুর সূচনা করা আর তা উদ্ভাবন করা।"
          },
          {
            "en": "Ibn Kathir and al-Qurtubi both preserve why the word once puzzled even Ibn Abbas. He said he did not know what Fatir as-samawati wa-l-ard meant until two Bedouin came to him quarrelling over a well, and he heard one of them say, ana fatartuha, I started it, I began it. The live speech of the desert carried the sense the scholar had been missing. Ibn Abbas then glossed the name as badi as-samawat, the Originator who brings things about with no earlier model to follow.",
            "bn": "কুরতুবী আর ইবন কাসীর দুজনেই বলেন, এই শব্দ একসময় খোদ ইবন আব্বাসকেও ভাবিয়েছিল। তিনি বলতেন, ফাতিরুস সামাওয়াতি ওয়াল আরদ মানে কী তা তিনি জানতেন না, যতক্ষণ না দুই বেদুইন একটি কূপ নিয়ে ঝগড়া করতে করতে তাঁর কাছে এল। তাদের একজনকে তিনি বলতে শুনলেন, আনা ফাতারতুহা, অর্থাৎ আমিই এটি শুরু করেছি, আমিই এর গোড়াপত্তন করেছি। মরুভূমির জীবন্ত কথাই আলিমের কাছে সেই অর্থ এনে দিল, যা এতদিন অধরা ছিল। এরপর ইবন আব্বাস নামটির ব্যাখ্যা দেন বাদীউস সামাওয়াত হিসেবে, যিনি আগের কোনো নমুনা ছাড়াই অস্তিত্বে আনেন।"
          },
          {
            "en": "Ad-Dahhak adds that wherever Fatir as-samawati wa-l-ard occurs in the Qur'an it means the Creator of the heavens and the earth. Al-Baghawi presses the force further: their Maker who originated them with no earlier pattern to copy. And al-Qurtubi draws the quiet conclusion the opening wants you to reach: the God who had the power to begin a thing has the power to bring it back. A name chosen for the very start of things is already pointing past this life, toward the return.",
            "bn": "আদ-দাহহাক যোগ করেন, কুরআনে যেখানেই ফাতিরুস সামাওয়াতি ওয়াল আরদ এসেছে, সেখানেই এর মানে আকাশমণ্ডলী ও পৃথিবীর স্রষ্টা। বাগাভী অর্থটা আরও জোর দিয়ে বলেন: এগুলোর নির্মাতা, যিনি দেখে নেওয়ার মতো আগের কোনো নকশা ছাড়াই এদের সূচনা করেছেন। আর কুরতুবী শান্তভাবে সেই উপসংহারে পৌঁছান, যেখানে সূরার এই শুরুটা পাঠককে নিয়ে যেতে চায়: যে আল্লাহ কোনো কিছু শুরু করতে পেরেছেন, তিনি তা ফিরিয়েও আনতে পারেন। সবকিছুর একেবারে শুরুর জন্য বেছে নেওয়া এই নাম আগে থেকেই এই জীবন পেরিয়ে প্রত্যাবর্তনের দিকে ইশারা করছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Praise Opens Here",
          "bn": "প্রশংসা দিয়েই শুরু কেন"
        },
        "p": [
          {
            "en": "Before the name comes the praise itself: al-hamdu lillah. At-Tabari reads it as the complete thanks owed to the God who alone deserves worship, beside whom nothing else has any right to it. The surah does not open by arguing that its Lord exists; it opens by giving Him His due. Praise is set down first, as a settled fact, and only afterwards does the verse say what He has done to earn it: the heavens, the earth, and the angels take their place as grounds for a word already spoken.",
            "bn": "নামের আগে আসে প্রশংসা নিজেই: আলহামদু লিল্লাহ। তাবারীর ব্যাখ্যায় এ হলো সেই পরিপূর্ণ শোকর, যা কেবল আল্লাহরই প্রাপ্য। ইবাদত পাওয়ার যোগ্য একমাত্র তিনিই, তিনি ছাড়া আর কারও এতে কোনো হক নেই। সূরাটি রবের অস্তিত্ব নিয়ে তর্ক করে শুরু হয় না; শুরু হয় তাঁর প্রাপ্যটুকু তাঁকে দিয়ে। প্রশংসা আগে আসে, মীমাংসিত সত্য হিসেবে। তারপর আয়াত বলে, কী কাজের জন্য তিনি এ প্রশংসার যোগ্য: আকাশ, পৃথিবী আর ফেরেশতারা আসে আগেই বলে ফেলা কথাটির কারণ হিসেবে।"
          },
          {
            "en": "As-Sa'di notes that here God praises His own noble, sacred self for creating the heavens and the earth and all they hold, because that act is proof of the perfection of His power, the reach of His dominion, the breadth of His mercy, the fineness of His wisdom, and the compass of His knowledge. Al-Muyassar gathers the same point: He is praised by attributes that are each of them attributes of perfection, and by His blessings, the seen and the hidden, those of religion and those of this world alike.",
            "bn": "সাদী লক্ষ করান, এখানে আল্লাহ নিজের মহান পবিত্র সত্তার প্রশংসা করেন আকাশমণ্ডলী, পৃথিবী আর এদের ভেতরের সব সৃষ্টির জন্য, কারণ এই সৃষ্টিই তাঁর ক্ষমতার পূর্ণতা, তাঁর রাজত্বের বিস্তার, তাঁর রহমতের ব্যাপকতা, তাঁর হিকমতের সূক্ষ্মতা আর তাঁর জ্ঞানের পরিধির প্রমাণ। মুয়াসসার একই কথা গুছিয়ে আনে: তাঁর প্রশংসা হয় তাঁর গুণাবলি দিয়ে, যার প্রতিটিই পূর্ণতার গুণ, আর তাঁর নিয়ামত দিয়ে, প্রকাশ্য ও গোপন, দ্বীনের ও দুনিয়ার সব নিয়ামত দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Angels Sent as Messengers",
          "bn": "ফেরেশতারা দূত হয়ে আসেন"
        },
        "p": [
          {
            "en": "Having mentioned creation, the verse turns to command: jail al-malaika rusula, who made the angels messengers. Ibn Kathir says this means messengers between Him and His prophets. At-Tabari widens it: He sends them to whichever of His servants He wills, with whatever command or prohibition He wills. Al-Qurtubi names the great envoys among them, Jibril, Mikail, Israfil, and the Angel of Death, and records Yahya ibn Sallam's reading that they are sent to the prophets, and as-Suddi's that they come to the servants bearing either mercy or punishment.",
            "bn": "সৃষ্টির কথা বলার পর আয়াত মোড় নেয় হুকুমের দিকে: জাইলুল মালাইকাতি রুসুলা, যিনি ফেরেশতাদের দূত বানিয়েছেন। ইবন কাসীর বলেন, অর্থাৎ তাঁর আর তাঁর নবীদের মাঝে দূত। তাবারী অর্থটা আরও বড় করে দেখেন: বান্দাদের মধ্যে যার কাছে ইচ্ছা, যে আদেশ বা নিষেধ দিয়ে ইচ্ছা, আল্লাহ তাঁদের পাঠান। কুরতুবী তাঁদের মধ্যকার বড় দূতদের নাম বলেন: জিবরীল, মিকাঈল, ইসরাফীল আর মালাকুল মাওত। তিনি ইয়াহইয়া ইবন সাল্লামের ব্যাখ্যাও আনেন যে তাঁদের পাঠানো হয় নবীদের কাছে, আর আস-সুদ্দীর ব্যাখ্যা যে তাঁরা বান্দাদের কাছে আসেন রহমত বা শাস্তি নিয়ে।"
          },
          {
            "en": "As-Sa'di distinguishes two kinds of errand. The angels carry out His decreed, creational commands in the running of the world, and they stand as intermediaries between Him and His servants in conveying His religious commands. Ma'arif al-Qur'an offers a further sense: the word rasul here may mark the angels as a link joining God to His whole creation, the prophets being the highest in that chain, so that revelation reaches them across this angelic bridge, and His mercy and His punishment reach the world along the very same route.",
            "bn": "সাদী দুই ধরনের দায়িত্ব আলাদা করে দেখান। ফেরেশতারা জগৎ পরিচালনায় আল্লাহর তাকদিরি হুকুম কার্যকর করেন, আবার তাঁর দ্বীনি হুকুম বান্দাদের কাছে পৌঁছে দিতে মাঝখানে মাধ্যম হয়ে দাঁড়ান। মাআরিফুল কুরআন আরেকটি অর্থের কথা বলে: এখানে রাসূল শব্দটি হয়তো বোঝায়, ফেরেশতারা আল্লাহ আর তাঁর গোটা সৃষ্টির মাঝে এক সংযোগ, আর সেই ধারায় সবার ওপরে নবীরা। ফেরেশতাদের এই সেতু বেয়েই নবীদের কাছে ওহি পৌঁছায়, আর ঠিক এই পথেই জগতে পৌঁছায় তাঁর রহমত ও শাস্তি।"
          }
        ]
      },
      {
        "h": {
          "en": "None of Them Disobeys",
          "bn": "একজনও অবাধ্য নয়"
        },
        "p": [
          {
            "en": "As-Sa'di draws attention to a small, exact thing in the wording. God says He made the angels messengers and excepts not a single one of them from that office. That silence, with no exception made, is itself proof of how completely they obey their Lord and submit to His command. He points to the description given elsewhere: they do not disobey God in what He commands them, and they do what they are commanded (66:6). Obedience without a gap in it is the angels' native state, not an effort they must keep up.",
            "bn": "সাদী শব্দের ভেতরের একটি ছোট কিন্তু নিখুঁত জিনিসের দিকে নজর দেন। আল্লাহ বলেন, তিনি ফেরেশতাদের দূত বানিয়েছেন, আর তাঁদের একজনকেও এই দায়িত্বের বাইরে রাখেননি। কোনো ব্যতিক্রমের কথা না বলা, এই চুপ থাকাটাই প্রমাণ করে, তাঁরা কত পুরোপুরি তাঁদের রবের আনুগত্য করেন, তাঁর হুকুমের সামনে মাথা নত করেন। সাদী অন্য আয়াতের বর্ণনার দিকে ইঙ্গিত করেন: আল্লাহ তাঁদের যা আদেশ করেন, তাতে তাঁরা তাঁর নাফরমানি করেন না, আর তাঁদের যা আদেশ করা হয় তা-ই করেন (৬৬:৬)। ফাঁকহীন আনুগত্যই ফেরেশতাদের সহজাত স্বভাব; এটা কষ্ট করে ধরে রাখার কিছু নয়।"
          },
          {
            "en": "This is worth sitting with, because it is the opposite of how obedience usually works in us. We weigh a command, bargain with it, delay, and keep a private clause of refusal held back in reserve. The angels given wings to fly His errands hold nothing back and waste no time. The verse is not scolding anyone here; it is simply showing what willing service looks like when it is pure, so that a reader can measure his own slow and conditional yes against a service that has neither flaw.",
            "bn": "কথাটা নিয়ে একটু থামা দরকার, কারণ আমাদের আনুগত্য সাধারণত চলে এর ঠিক উল্টোভাবে। হুকুম পেলে আমরা আগে মেপে দেখি, দরদাম করি, দেরি করি, আর মনের ভেতর না বলার একটা শর্ত লুকিয়ে রাখি। অথচ তাঁর কাজে উড়ে যাওয়ার জন্য যে ফেরেশতাদের ডানা দেওয়া হয়েছে, তাঁরা কিছুই ধরে রাখেন না, এক মুহূর্তও নষ্ট করেন না। আয়াত এখানে কাউকে ধমকাচ্ছে না। শুধু দেখিয়ে দিচ্ছে, মন থেকে করা খেদমত খাঁটি হলে কেমন হয়, যাতে পাঠক নিজের ধীর আর শর্তজুড়ে দেওয়া হ্যাঁ-কে এমন খেদমতের পাশে রেখে মাপতে পারেন, যাতে এ দুটি খুঁতের কোনোটিই নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Wings, as They Were Told",
          "bn": "ডানা, যেমন বলা হয়েছে"
        },
        "p": [
          {
            "en": "Uli ajniha mathna wa-thulatha wa-ruba: possessing wings, in twos and threes and fours. Ibn Kathir explains that they fly with these wings to deliver swiftly whatever they are commanded to deliver. Qatada, cited by at-Tabari and al-Baghawi, reads the counts plainly: some angels have two wings, some three, and some four. Al-Qurtubi adds that with them they descend from the heaven to the earth and ascend back again, crossing in a single moment a distance that would otherwise take an age to travel.",
            "bn": "উলি আজনিহাতিন মাসনা ওয়া সুলাসা ওয়া রুবা: ডানাওয়ালা, দুই দুই, তিন তিন আর চার চার করে। ইবন কাসীর ব্যাখ্যা করেন, এই ডানা দিয়েই তাঁরা উড়ে গিয়ে যা আদেশ করা হয় তা দ্রুত পৌঁছে দেন। কাতাদা, যাঁকে তাবারী ও বাগাভী উদ্ধৃত করেন, সংখ্যাগুলো সোজা অর্থেই নেন: কারও দুটি ডানা, কারও তিনটি, কারও চারটি। কুরতুবী যোগ করেন, এই ডানায় তাঁরা আসমান থেকে জমিনে নামেন আর জমিন থেকে আসমানে ওঠেন, মুহূর্তে পাড়ি দেন এমন দূরত্ব, যা নইলে পেরোতে যুগ লেগে যেত।"
          },
          {
            "en": "How these wings are, the early scholars did not try to picture. They affirmed them exactly as the verse gives them, real wings, and left the manner of them to God, neither explaining them away as mere imagery nor drawing a diagram of what cannot be seen. The commentators report the counts and the speed; they do not describe feathers or colour. That restraint is itself a lesson: faith here accepts what is told on the authority of the Teller, without demanding that the unseen be reduced to something the eye could sketch.",
            "bn": "এই ডানা কেমন, আগের যুগের আলিমরা তার ছবি আঁকার চেষ্টা করেননি। আয়াত যেভাবে বলেছে, ঠিক সেভাবেই তাঁরা মেনে নিয়েছেন যে এগুলো সত্যিকারের ডানা, আর ধরনটা ছেড়ে দিয়েছেন আল্লাহর ওপর। একে নিছক রূপক বলে উড়িয়েও দেননি, আবার যা চোখে দেখা যায় না তার নকশাও আঁকেননি। তাফসিরকারেরা সংখ্যা আর গতির কথা বলেন; পালক বা রঙের বর্ণনা দেন না। এই সংযমও একটা শিক্ষা: ইমান এখানে যিনি খবর দিয়েছেন তাঁর কথার ওপর ভরসা করেই খবরটা মেনে নেয়। অদৃশ্যকে চোখে আঁকা যায় এমন কিছুতে নামিয়ে আনার দাবি তোলে না।"
          },
          {
            "en": "Ma'arif al-Qur'an cautions that the counts are not a limit but an example, since a sound report puts far more than four wings on a single angel. It even raises a second possibility, from Abu Hayyan: the words twos and threes and fours may describe the messengers rather than the wings, angels arriving in groups of such size, and here too the four is no ceiling, for the Qur'an itself speaks of angels coming in far greater number than any of these.",
            "bn": "মাআরিফুল কুরআন সতর্ক করে, এই সংখ্যাগুলো সীমা নয়, উদাহরণ মাত্র। কারণ সহিহ বর্ণনায় একজন ফেরেশতারই চারটির চেয়ে অনেক বেশি ডানার কথা এসেছে। আবু হাইয়ান থেকে সেখানে আরেকটি সম্ভাবনাও তোলা হয়েছে: দুই, তিন, চার শব্দগুলো হয়তো ডানার নয়, দূতদেরই বিবরণ, অর্থাৎ ফেরেশতারা এমন সংখ্যায় দলে দলে আসেন। এখানেও চার কোনো শেষ সীমা নয়, কারণ কুরআন নিজেই এর চেয়ে অনেক বেশি সংখ্যায় ফেরেশতা আসার কথা বলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Six Hundred Wings",
          "bn": "ছয়শ ডানা"
        },
        "p": [
          {
            "en": "The clearest evidence that the counts are illustrative comes in a report both Ibn Kathir and al-Qurtubi bring to the verse. Al-Bukhari records, on the authority of Ibn Mas'ud, that the Prophet ﷺ had seen Jibril (AS) having 600 wings (Bukhari 3232). The report sits in al-Bukhari's collection, into which its compiler admitted only sound narrations, and al-Qurtubi notes that the same wording is preserved in Sahih Muslim as well. From two wings to 600, the created ranks are vast beyond our counting.",
            "bn": "সংখ্যাগুলো যে কেবল উদাহরণ, তার স্পষ্টতম প্রমাণ আসে এমন এক বর্ণনায়, যা ইবন কাসীর ও কুরতুবী দুজনেই এই আয়াতের সঙ্গে আনেন। বুখারী ইবন মাসউদের সূত্রে বর্ণনা করেন, নবী ﷺ জিবরীল (আ)-কে ৬০০ ডানাসহ দেখেছিলেন (বুখারী ৩২৩২)। বর্ণনাটি আছে বুখারীর সেই সংকলনে, যাতে সংকলক কেবল সহিহ বর্ণনাই স্থান দিয়েছেন, আর কুরতুবী জানান একই শব্দ সহিহ মুসলিমেও সংরক্ষিত। দুই ডানা থেকে ৬০০, সৃষ্টির স্তর আমাদের গোনার বাইরে বিস্তৃত।"
          },
          {
            "en": "Al-Baghawi ties the same sighting to the words of Surah an-Najm, that the Prophet ﷺ saw of his Lord's greatest signs (53:18), and Ibn Mas'ud explained that what he saw there was Jibril (AS) in his true created form. The lesson the commentators draw is not arithmetic but awe: if a single created servant is built on this scale, the God who increases creation as He wills is beyond any total the mind can set. The wing-count is a door opening onto His power, not a figure to be tallied and closed.",
            "bn": "বাগাভী এই দেখাকে মিলিয়েছেন সূরা নাজমের আয়াতের সঙ্গে: নবী ﷺ তাঁর রবের সবচেয়ে বড় নিদর্শনগুলোর কিছু দেখেছিলেন (৫৩:১৮)। ইবন মাসউদ ব্যাখ্যা করেছেন, তিনি সেখানে দেখেছিলেন জিবরীল (আ)-কে, তাঁর আসল সৃষ্ট আকৃতিতে। তাফসিরকারেরা এখান থেকে অঙ্কের শিক্ষা নেন না, নেন বিস্ময়ের শিক্ষা: সৃষ্টির একজন বান্দাই যদি এত বিশাল হন, তবে যে আল্লাহ সৃষ্টিতে যা ইচ্ছা বাড়িয়ে দেন, মানুষের মন কোনো হিসাবেই তাঁর নাগাল পায় না। ডানার এই সংখ্যা তাঁর কুদরতের দিকে খুলে যাওয়া এক দরজা; গুনে শেষ করে খাতা বন্ধ করার অঙ্ক নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What He Adds He Wills",
          "bn": "যা তিনি ইচ্ছেমতো বাড়ান"
        },
        "p": [
          {
            "en": "Then: yazidu fi-l-khalqi ma yasha, He increases in creation what He wills. The commentators do not settle on a single scope for the words, and this article keeps their difference open rather than choosing between them. On the first reading, carried by most of them according to al-Qurtubi and by al-Hasan, the increase is in the angels themselves, in wings beyond the two or three or four already named. As-Suddi puts it simply: He increases their wings and their creation however He wills.",
            "bn": "তারপর: ইয়াযিদু ফিল খালকি মা ইয়াশা, তিনি সৃষ্টিতে যা ইচ্ছা বাড়িয়ে দেন। কথাটা কতদূর পর্যন্ত গড়ায়, তা নিয়ে তাফসিরকারেরা এক মতে আসেননি। এই লেখাও কোনো একটি মত বেছে না নিয়ে তাঁদের মতভেদটা খোলা রাখছে। প্রথম মতটি, কুরতুবীর ভাষায়, বেশিরভাগ তাফসিরকারের, আর হাসান বসরিরও: এই বাড়তি ফেরেশতাদের নিজেদের মধ্যেই, আগে বলা দুই, তিন বা চার ডানার ওপর আরও ডানা। আস-সুদ্দী সোজা কথায় বলেন: তিনি তাঁদের ডানা আর তাঁদের গঠন যেমন ইচ্ছা বাড়িয়ে দেন।"
          },
          {
            "en": "On another reading the increase spills past the angels into creation at large. Az-Zuhri and Ibn Jurayj glossed it as beauty of voice; Ibn Kathir notes that al-Bukhari recorded this from az-Zuhri in al-Adab. Qatada read it as comeliness, loveliness in the eyes, a fine nose, sweetness in the mouth. Others named a handsome face, good handwriting, or the gift of intellect and discernment. Each reader points to a different place where God's added touch shows itself, and the verse's own words refuse to be narrowed to any single field.",
            "bn": "আরেক মতে এই বাড়তি ফেরেশতাদের ছাড়িয়ে গোটা সৃষ্টিতে ছড়িয়ে পড়ে। যুহরী ও ইবন জুরায়জ এর অর্থ করেছেন সুন্দর কণ্ঠ; ইবন কাসীর জানান, বুখারী যুহরী থেকে এটি আল-আদাবে বর্ণনা করেছেন। কাতাদার মতে এ হলো রূপের লাবণ্য: চোখের মাধুর্য, সুন্দর নাক, মুখের মিষ্টতা। অন্যরা বলেছেন সুন্দর চেহারা, সুন্দর হাতের লেখা, কিংবা বুদ্ধি ও বিবেচনার নিয়ামত। একেকজন একেক জায়গা দেখিয়ে দেন, যেখানে আল্লাহর বাড়তি ছোঁয়া ফুটে ওঠে; আর আয়াতের শব্দ নিজেই কোনো একটি ক্ষেত্রে আটকে থাকতে রাজি নয়।"
          },
          {
            "en": "Az-Zamakhshari, cited by al-Qurtubi, reads the verse as absolute, taking in every increase: tall stature, a balanced form, complete limbs, strength of grip, soundness of mind, sureness of judgment, courage of heart, generosity of soul, a ready and eloquent tongue. As-Sa'di lists much the same, adding beauty of voice and the pleasure of melody. Ma'arif al-Qur'an draws the moral: whatever excellence a person carries is a gift and a blessing from God, so the right response to any strength you find in yourself is gratitude.",
            "bn": "কুরতুবীর উদ্ধৃতিতে যামাখশারী আয়াতটিকে ব্যাপক অর্থে নেন, যাতে সব রকম বাড়তিই ধরা পড়ে: লম্বা গড়ন, সুষম দেহ, পূর্ণ অঙ্গপ্রত্যঙ্গ, হাতের জোর, বুদ্ধির স্বচ্ছতা, সঠিক বিচার, সাহসী হৃদয়, উদার মন, আর সাবলীল ও গুছিয়ে কথা বলার জবান। সাদীও প্রায় একই তালিকা দেন, সঙ্গে যোগ করেন সুন্দর কণ্ঠ আর সুরের আনন্দ। মাআরিফুল কুরআন এখান থেকে শিক্ষাটা বের করে আনে: মানুষের যত গুণ আর যোগ্যতা, সবই আল্লাহর দান ও নিয়ামত। তাই নিজের মধ্যে কোনো শক্তি দেখলে তার সঠিক জবাব হলো শোকর।"
          }
        ]
      },
      {
        "h": {
          "en": "Able Over Everything",
          "bn": "সব কিছুর উপর সক্ষম"
        },
        "p": [
          {
            "en": "The verse seals itself: inna Allaha ala kulli shayin qadir, indeed God is competent over all things. At-Tabari reads the close against the line just before it: He is able to add to His creation whatever He wills and to withhold from it whatever He wills, in the angels' wings and in everything else alike. As-Sa'di adds that His power reaches whatever He intends and nothing can resist it, and the raising of some creatures above others is just a single instance of a power that has no edge to it.",
            "bn": "আয়াত শেষ হয় একটি মোহর দিয়ে: ইন্নাল্লাহা আলা কুল্লি শাইয়িন কাদির, নিশ্চয় আল্লাহ সব কিছুর ওপর সক্ষম। তাবারী এই শেষ কথাটি পড়েন ঠিক আগের অংশের সঙ্গে মিলিয়ে: তিনি তাঁর সৃষ্টিতে যা ইচ্ছা বাড়াতে পারেন, যা ইচ্ছা আটকে রাখতে পারেন, ফেরেশতাদের ডানায়ও, বাকি সবকিছুতেও। সাদী যোগ করেন, তিনি যা চান তাঁর ক্ষমতা সেখানেই পৌঁছায়, কিছুই তা ঠেকাতে পারে না। কোনো সৃষ্টিকে অন্যদের ওপরে তুলে দেওয়া সেই সীমাহীন ক্ষমতার একটি নমুনা মাত্র।"
          },
          {
            "en": "So the verse arrives where it began. It opened with praise and closed with power, and between them it showed God splitting existence into being, sending angels out on wings, and adding to His own handiwork as He pleases. The quiet claim it lays on the reader is personal: the clearness of your mind, the ease in your voice, the steadiness of your hands were added to you, not achieved by you. The God who tore the heavens open from nothing, and who can bring them back, is the right address for your thanks.",
            "bn": "এভাবে আয়াত যেখান থেকে শুরু করেছিল, সেখানেই ফিরে আসে। শুরু প্রশংসায়, শেষ ক্ষমতায়। আর মাঝখানে দেখায়, আল্লাহ অস্তিত্বকে চিরে সৃষ্টিকে বের করে আনেন, ফেরেশতাদের ডানায় ভর করে পাঠান, আর নিজের হাতের কাজে যা ইচ্ছা যোগ করেন। পাঠকের কাছে আয়াতের নীরব দাবিটা একান্ত ব্যক্তিগত: আপনার মনের স্বচ্ছতা, কণ্ঠের সাবলীলতা, হাতের স্থিরতা আপনাকে বাড়তি দেওয়া হয়েছে; এগুলো আপনার নিজের অর্জন নয়। যে আল্লাহ শূন্য থেকে আকাশ চিরে বের করেছেন, আর যিনি তা আবার ফিরিয়ে আনতে পারেন, আপনার শোকরের ঠিক ঠিকানা তিনিই।"
          }
        ]
      }
    ]
  },
  "35:2": {
    "sections": [
      {
        "h": {
          "en": "Opened, and Nobody Can Shut It",
          "bn": "খুলে দিলে বন্ধ করার কেউ নেই"
        },
        "p": [
          {
            "en": "Ma yaftahi llahu li-n-nasi min rahmatin fa-la mumsika laha: whatever mercy Allah opens for people, there is no one to hold it back. Wa ma yumsik fa-la mursila lahu min ba'dih: and whatever He holds back, there is no one to release it after Him. The two halves mirror each other. As-Sa'di marks the step from 35:1: next, he says, comes the mention that Allah is alone in managing, giving and withholding.",
            "bn": "মা ইয়াফতাহিল্লাহু লিন নাসি মির রাহমাতিন ফালা মুমসিকা লাহা: আল্লাহ মানুষের জন্য যে রহমত খুলে দেন, তা আটকানোর কেউ নেই। ওয়া মা ইউমসিক ফালা মুরসিলা লাহু মিম বা'দিহ: আর তিনি যা আটকে রাখেন, তাঁর পরে তা ছেড়ে দেওয়ারও কেউ নেই। দুই অর্ধেক যেন মুখোমুখি দুটি আয়না। ৩৫:১ থেকে এখানে আসার ধাপটা সা'দী ধরিয়ে দেন: এরপর এসেছে এই কথা যে পরিচালনা, দান আর আটকে রাখায় আল্লাহ একা।"
          },
          {
            "en": "At-Tabari begins with a picture: the keys of good and its locks are all in His hand. Whatever good Allah opens for people, no one can lock it or hold it back from them, because that is His command, and no one has power over His command. Whatever good He locks, no one can spread it out or open it for them. There is no opener but He, since all matters belong to Him. At-Tabari takes the same keys with him into the next verse, as the reflection on 35:3 shows.",
            "bn": "তাবারী শুরু করেন একটা ছবি দিয়ে: কল্যাণের সব চাবি আর সব তালা তাঁর হাতে। আল্লাহ মানুষের জন্য যে কল্যাণ খুলে দেন, কেউ তাতে তালা দিতে পারে না, তাদের কাছ থেকে তা আটকেও রাখতে পারে না। কারণ এটা তাঁর হুকুম, আর তাঁর হুকুমের উপর কারও জোর চলে না। যে কল্যাণে তিনি তালা দেন, তা কেউ তাদের জন্য ছড়িয়ে দিতে বা খুলে দিতে পারে না। তিনি ছাড়া খোলার কেউ নেই, কেননা সব বিষয় তাঁরই। এই চাবির কথা তাবারী পরের আয়াতেও নিয়ে যান, ৩৫:৩ আয়াতের আলোচনায় তা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Mercy Did They Hear?",
          "bn": "কে কোন রহমত বুঝলেন"
        },
        "p": [
          {
            "en": "The verse says min rahmah, of mercy, and stops there. The commentators fill the word in differently. Qatada, in at-Tabari's report, says it means khayr, good, and at-Tabari explains it with the same word. Al-Baghawi introduces his gloss with \"it is said\": rain and provision. Al-Muyassar makes a longer list: provision, rain, health, knowledge and other blessings besides.",
            "bn": "আয়াত বলে মির রাহমাহ, রহমতের মধ্য থেকে, তারপর থেমে যায়। শব্দটির ভেতরে কী আছে, তাফসীরকারেরা তা একেকজন একেকভাবে বলেন। তাবারীর বর্ণনায় কাতাদা বলেন, এর মানে খায়র, কল্যাণ। তাবারী নিজেও এই শব্দ দিয়েই বোঝান। বাগাভী 'বলা হয়েছে' বলে আনেন দুটি জিনিস: বৃষ্টি আর রিযিক। মুয়াসসারের তালিকা আরও লম্বা: রিযিক, বৃষ্টি, সুস্থতা, ইলম আর এ ছাড়া অন্যান্য নিয়ামত।"
          },
          {
            "en": "Al-Qurtubi gathers more readings. One is that the messengers were sent as a mercy to people, and no one but Allah has the power to send them. Another, brought with 'it is said', is rain or provision. Ad-Dahhak said that it is supplication. Ibn 'Abbas (RA) said: of repentance. It is also said to be Allah's enabling and guidance.",
            "bn": "কুরতুবী জড়ো করেন আরও কিছু ব্যাখ্যা। একটি হলো, রাসূলদের পাঠানো হয়েছে মানুষের জন্য রহমত হিসেবে, আর আল্লাহ ছাড়া কেউ তাঁদের পাঠাতে পারে না। আরেকটি, 'বলা হয়েছে' বলে আনা, বৃষ্টি বা রিযিক। দাহহাক বলেছেন, এটি দোয়া। ইবন আব্বাস (রাঃ) বলেছেন, তওবা। এ-ও বলা হয়েছে যে এটি আল্লাহর দেওয়া তাওফিক ও হেদায়াত।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Who Read It Broadly",
          "bn": "যাঁরা শব্দটিকে ব্যাপক ধরেন"
        },
        "p": [
          {
            "en": "After his list al-Qurtubi adds a view of his own. The word mercy, he says, gathers all of that. It is indefinite, which spreads it wide and leaves it unspecified, so it can take in every mercy, one in place of another, and it is general over everything that has been mentioned. Ma'arif al-Qur'an also calls the word general here. It counts blessings of religion, such as faith, knowledge, right conduct and prophethood, and blessings of this world, such as provision, comfort, health, wealth and good standing.",
            "bn": "তালিকার শেষে কুরতুবী নিজের একটা কথা যোগ করেন। তাঁর মতে রহমত শব্দটি এসবকে একসঙ্গে ধরে। শব্দটি এসেছে অনির্দিষ্ট রূপে, তাই তা ছড়িয়ে পড়ে, কোনো একটিকে চিহ্নিত করে না। একটির জায়গায় আরেকটি, এভাবে প্রতিটি রহমতই এর ভেতরে আসতে পারে। যা যা বলা হলো, শব্দটি তার সবটার জন্যই ব্যাপক। মাআরিফুল কুরআনও শব্দটিকে এখানে ব্যাপক বলে। সেখানে দ্বীনের নিয়ামত গোনা হয়েছে, যেমন ঈমান, ইলম, সঠিক আমল ও নবুওয়াত। গোনা হয়েছে দুনিয়ার নিয়ামতও, যেমন রিযিক, আরাম, সুস্থতা, সম্পদ ও সম্মান।"
          },
          {
            "en": "The others state their gloss and move on, and this reflection does not pick one over the rest. One observation of ours: rain on a field and a heart turning back from sin stand in the same list. A whole town sees the first; the second may be known only to the person it happened to. Someone who counts only the first kind may think that little has been opened for him.",
            "bn": "অন্যরা নিজের ব্যাখ্যাটুকু বলে এগিয়ে যান। এ লেখাও কোনো একটিকে বাকিগুলোর উপরে রাখছে না। আমাদের একটি পর্যবেক্ষণ: মাঠে নামা বৃষ্টি আর গুনাহ থেকে ফিরে আসা একটি মন একই তালিকায় আছে। প্রথমটা গোটা শহর দেখে। দ্বিতীয়টার খবর হয়তো যার জীবনে ঘটেছে সে ছাড়া আর কেউ জানে না। যে শুধু প্রথম ধরনটা গোনে, তার মনে হতে পারে তার জন্য তেমন কিছুই খোলেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Laha First, Then Lahu",
          "bn": "আগে লাহা, পরে লাহু"
        },
        "p": [
          {
            "en": "A small change of pronoun runs through the verse. What is opened takes laha, a feminine: none to hold it back. What is held takes lahu, a masculine: none to release it. At-Tabari explains both. The first is feminine because mercy, a feminine noun, is mentioned after ma. The second follows the word ma itself, whose form is masculine. Either could have been put the other way, he says, but the more eloquent speech is feminine when what comes after shows that the sense is feminine, and masculine when nothing shows it.",
            "bn": "আয়াতে সর্বনামের ছোট একটা বদল আছে। যা খোলা হয় তার জন্য এসেছে লাহা, স্ত্রীবাচক। যা আটকে রাখা হয় তার জন্য এসেছে লাহু, পুংবাচক। তাবারী দুটোরই কারণ বলেন। প্রথমটা স্ত্রীবাচক, কারণ মা শব্দের পরে রহমতের উল্লেখ আছে, আর রহমত শব্দটি স্ত্রীবাচক। দ্বিতীয়টা চলেছে খোদ মা শব্দটির রূপ ধরে, যা পুংবাচক। তিনি বলেন, উল্টোটাও বলা যেত। তবে পরে এমন কিছু এলে যা স্ত্রীবাচক অর্থ দেখিয়ে দেয়, তখন স্ত্রীবাচক বলাই বেশি বিশুদ্ধ ও সুন্দর। আর তেমন কিছু না এলে পুংবাচক।"
          },
          {
            "en": "Al-Qurtubi says much the same in fewer words: laha goes by the meaning, while grammarians would allow the word to go by the form of ma in speech outside the Qur'an. The opening half names mercy; the holding half does not repeat the name and says only whatever He holds back. As-Sa'di and al-Muyassar supply it: what He holds back of His mercy. Ma'arif al-Qur'an hears the second half as wider than that.",
            "bn": "কুরতুবী প্রায় একই কথা বলেন আরও অল্প শব্দে: লাহা এসেছে অর্থ ধরে, আর কুরআনের বাইরের কথাবার্তায় মা শব্দের রূপ ধরে বলাও ব্যাকরণবিদেরা জায়েয মনে করেন। খোলার অর্ধেকে রহমতের নাম আছে। আটকে রাখার অর্ধেকে নামটা আর ফিরে আসে না, শুধু বলা হয়, তিনি যা আটকে রাখেন। সা'দী ও মুয়াসসার না-বলা কথাটা বসিয়ে দেন: তাঁর রহমত থেকে যা তিনি আটকে রাখেন। মাআরিফুল কুরআনের কাছে দ্বিতীয় অর্ধেকটি এর চেয়েও ব্যাপক।"
          }
        ]
      },
      {
        "h": {
          "en": "Harm Can Be Held Back Too",
          "bn": "কষ্টও আটকে রাখা হয়"
        },
        "p": [
          {
            "en": "In Ma'arif al-Qur'an, which cites Abu Hayyan, what Allah holds back includes the hardships and sorrows of the world. When He means to shield a servant from them, no one can harm that person. It includes mercy as well: if, for some wise reason of His, He keeps a mercy from someone, no one else can pass it on. So, we may add, the half that sounds like loss also covers every harm that never arrived.",
            "bn": "মাআরিফুল কুরআন আবু হাইয়ানের বরাত দিয়ে বলে, আল্লাহ যা আটকে রাখেন তার মধ্যে দুনিয়ার কষ্ট আর দুঃখও আছে। কোনো বান্দাকে তিনি এসব থেকে বাঁচাতে চাইলে কেউ তার ক্ষতি করতে পারে না। রহমতও এর মধ্যে আছে। নিজের কোনো হিকমতে তিনি কাউকে একটা রহমত না দিলে আর কেউ তা তার হাতে পৌঁছে দিতে পারে না। আমরা যোগ করতে পারি, তাহলে যে অর্ধেকটা শুনতে হারানোর মতো লাগে, তার ভেতরে সেই সব বিপদও পড়ে যা কখনো এসে পৌঁছায়নি।"
          },
          {
            "en": "Two names close the verse, and al-Baghawi shares them between its halves: al-'Aziz, Mighty, in what He holds back, and al-Hakim, Wise, in what He sends. Al-Muyassar lets wisdom cover both: He sends mercy and holds it back as His wisdom requires. As-Sa'di explains that the Mighty has subdued all things, and the Wise puts things in their places. At the words after Him, al-Muyassar adds only: after Him, glory be to Him.",
            "bn": "আয়াতের শেষে দুটি নাম। বাগাভী নাম দুটিকে ভাগ করে দেন দুই অর্ধেকের মধ্যে: যা আটকে রাখেন তাতে তিনি আল-আযীয, মহাপরাক্রমশালী, আর যা পাঠান তাতে তিনি আল-হাকীম, মহাপ্রজ্ঞাময়। মুয়াসসারে হিকমত দুদিকেই আছে: তিনি রহমত পাঠান আর আটকে রাখেন তাঁর হিকমত অনুযায়ী। সা'দী বোঝান, আল-আযীয সবকিছুকে বশে রেখেছেন, আর আল-হাকীম প্রতিটি জিনিসকে তার ঠিক জায়গায় রাখেন। 'তাঁর পরে' কথাটিতে মুয়াসসার শুধু যোগ করে: তিনি পবিত্র ও মহান, তাঁর পরে।"
          },
          {
            "en": "At-Tabari reads the first name more sternly. Allah is mighty in His retribution against those of His creation from whom He exacts it, by holding back His mercy and His good things from them. Then he turns to the second: wise in managing His creation, in opening mercy for them when opening it is sound, and in holding it back from them when holding it back is wisdom. So in his own comment retribution is not the only account of a withheld thing. Wisdom is another, and he gives no sign by which an onlooker could tell them apart.",
            "bn": "প্রথম নামটি তাবারী পড়েন আরও কঠিন সুরে। সৃষ্টির মধ্যে যাদের আল্লাহ শাস্তি দেন, নিজের রহমত ও কল্যাণ তাদের কাছ থেকে আটকে রেখে সেই শাস্তিতে তিনি পরাক্রমশালী। এরপর তিনি দ্বিতীয় নামে আসেন। সৃষ্টির পরিচালনায় তিনি প্রজ্ঞাময়: রহমত খুলে দেওয়া যখন কল্যাণকর তখন খুলে দেন, আর আটকে রাখা যখন হিকমত তখন আটকে রাখেন। তাহলে তাঁর নিজের কথাতেই, কিছু আটকে থাকার একমাত্র ব্যাখ্যা শাস্তি নয়। হিকমতও আরেকটি ব্যাখ্যা। আর বাইরে থেকে কেউ দেখে দুটিকে আলাদা করতে পারবে, এমন কোনো চিহ্ন তিনি দেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Still Waiting Is Not Guilt",
          "bn": "অপেক্ষায় থাকা অপরাধ নয়"
        },
        "p": [
          {
            "en": "That needs saying plainly. The verse tells us who opens and who holds back; it does not tell us why a particular person is still waiting. Nothing in it makes an unanswered supplication, an empty purse, a debt, an illness, a childless home or the loss of a child into evidence of sin, or ease into evidence of approval. It describes what lies in Allah's hand, and it licenses nothing against any living person or community. Nor does it excuse a hand that could help. The people who said Allah would have fed the poor had He willed are answered at 36:47.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। কে খোলেন আর কে আটকে রাখেন, আয়াত তা জানায়। নির্দিষ্ট একজন মানুষ এখনো কেন অপেক্ষায় আছে, তা জানায় না। দোয়ার সাড়া না দেখা, খালি পকেট, ঋণ, অসুখ, সন্তানহীন ঘর কিংবা সন্তান হারানো, এর কোনোটাকেই আয়াত গুনাহের প্রমাণ বানায় না। সচ্ছলতাকেও সন্তুষ্টির প্রমাণ বানায় না। আল্লাহর হাতে কী আছে, আয়াত তারই বর্ণনা। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এতে কোনো অনুমতি নেই। যে হাত সাহায্য করতে পারে, তাকেও এ আয়াত ছুটি দেয় না। যারা বলেছিল আল্লাহ চাইলে তো তিনিই গরিবকে খাওয়াতেন, তাদের কথার আলোচনা আছে ৩৬:৪৭ আয়াতে।"
          },
          {
            "en": "Two general narrations, which no commentary read here ties to this verse, may steady someone who is waiting. In Sahih al-Bukhari (6340) a supplication is answered so long as the person does not grow hasty and say that no answer came. It does not say when or in what form; the reflection on 2:186 has the wording. In Sahih al-Bukhari (6469) Allah made mercy a hundred parts, kept ninety-nine with Him and sent one among His creation; 15:49 has it in full. We notice in its Arabic two verbs from this verse's own roots: amsaka, He held, and arsala, He sent.",
            "bn": "যে অপেক্ষায় আছে, দুটি সাধারণ হাদীস তার মনকে ধরে রাখতে পারে। এখানে পড়া কোনো তাফসীর এগুলোকে এ আয়াতের সঙ্গে জোড়েনি। সহীহ বুখারীতে (৬৩৪০) আছে, মানুষের দোয়া কবুল হতে থাকে, যতক্ষণ না সে তাড়াহুড়া করে বলে বসে যে সাড়া পেলাম না। সাড়া কখন আসবে বা কোন রূপে, হাদীসটি তা বলে না। কথাগুলো আছে ২:১৮৬ আয়াতের আলোচনায়। সহীহ বুখারীতে (৬৪৬৯) আরও আছে, আল্লাহ রহমতকে করেছেন একশ ভাগ, নিরানব্বই ভাগ রেখেছেন নিজের কাছে, একটি ভাগ পাঠিয়েছেন সৃষ্টির মাঝে। পুরোটা আছে ১৫:৪৯ আয়াতের আলোচনায়। এর আরবিতে আমাদের চোখে পড়ে এ আয়াতেরই মূল থেকে আসা দুটি ক্রিয়া: আমসাকা, আটকে রাখলেন, আর আরসালা, পাঠালেন।"
          }
        ]
      },
      {
        "h": {
          "en": "From the Verse Into the Prayer",
          "bn": "আয়াতের কথা নামাযের দোয়ায়"
        },
        "p": [
          {
            "en": "Two narrations stand in Ibn Kathir's comment. In the first, Mu'awiya (RA) asks al-Mughira ibn Shu'ba (RA) to write down something he heard from the Messenger ﷺ, and al-Mughira dictates what he used to say on finishing the prayer. Ibn Kathir takes it from Ahmad and notes that both Sahihs carry it; it is no. 844 in al-Bukhari and 593 in Muslim. Al-Baghawi brings the same words through a chain of his own. The supplication says to Allah that none can withhold what He gives and none can give what He withholds. Its wording is in the reflection on 5:64.",
            "bn": "ইবন কাসীরের আলোচনায় দুটি হাদীস আছে। প্রথমটিতে মুআবিয়া (রাঃ) মুগীরা ইবন শু'বা (রাঃ)-কে লেখেন, রাসূলুল্লাহ ﷺ-এর কাছে শোনা কিছু লিখে পাঠাতে। নামায শেষ করে তিনি ﷺ যা বলতেন, মুগীরা তা-ই লিখিয়ে দেন। ইবন কাসীর এটি নেন আহমাদ থেকে, আর জানান যে দুই সহীহ গ্রন্থেই এটি আছে। বুখারীতে এর নম্বর ৮৪৪, মুসলিমে ৫৯৩। বাগাভী একই কথা আনেন নিজের সনদে। দোয়াটিতে আল্লাহকে বলা হয়, তিনি যা দেন তা কেউ আটকাতে পারে না, আর তিনি যা আটকান তা কেউ দিতে পারে না। এর কথাগুলো আছে ৫:৬৪ আয়াতের আলোচনায়।"
          },
          {
            "en": "The second is in Sahih Muslim (477), from Abu Sa'id al-Khudri (RA): what the Prophet ﷺ said on raising his head from bowing. It is close to the version of Ibn 'Abbas (RA) given in the reflection on 20:6, and it has a line which that one lacks, calling this the truest thing a servant says, and all of us His servants. Neither narration mentions our verse. The difference, as we see it: the verse says this about Allah; the worshipper, standing up from the bow, says it to Him.",
            "bn": "দ্বিতীয়টি আছে সহীহ মুসলিমে (৪৭৭), আবু সাঈদ খুদরী (রাঃ) থেকে: নবী ﷺ রুকু থেকে মাথা তুলে যা বলতেন। ২০:৬ আয়াতের আলোচনায় ইবন আব্বাস (রাঃ)-এর যে বর্ণনা আছে, এটি তার কাছাকাছি। তবে এতে বাড়তি একটি কথা আছে, যা ওখানে নেই: বান্দা যা বলে তার মধ্যে এটিই সবচেয়ে সত্য কথা, আর আমরা সবাই তাঁর বান্দা। দুটি হাদীসের কোনোটিতেই আমাদের আয়াতের উল্লেখ নেই। আমাদের চোখে তফাতটা এই: আয়াত কথাটা বলে আল্লাহ সম্পর্কে। আর নামাযী রুকু থেকে উঠে দাঁড়িয়ে সেটাই বলে তাঁকে।"
          },
          {
            "en": "Ibn Kathir keeps the rest of al-Mughira's letter too. It lists things the Prophet ﷺ forbade, and among them is withholding from others while asking of them; the reflection on 6:140 quotes a narration with the same prohibition. No human hand can hold back what Allah gives. Yet a human hand can hold back what it owes, and that it has been told not to do.",
            "bn": "মুগীরার চিঠির বাকি অংশও ইবন কাসীর রেখে দিয়েছেন। নবী ﷺ যা যা নিষেধ করতেন, সেখানে তার একটি তালিকা আছে। তার একটি হলো নিজে না দিয়ে অন্যের কাছে চাওয়া। একই নিষেধ আছে এমন একটি হাদীস ৬:১৪০ আয়াতের আলোচনায় উদ্ধৃত হয়েছে। আল্লাহ যা দেন, কোনো মানুষের হাত তা আটকাতে পারে না। কিন্তু নিজের কাছে অন্যের যা পাওনা, মানুষের হাত তা আটকে রাখতে পারে। আর সেটাই করতে তাকে মানা করা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Abu Hurayra on a Wet Morning",
          "bn": "বৃষ্টিভেজা সকালে আবু হুরায়রা"
        },
        "p": [
          {
            "en": "Al-Qurtubi and Ibn Kathir both pass on a report from Malik. It was read here in their commentaries, not in the Muwatta' itself, which al-Qurtubi cites as saying only that it reached Malik. In his wording, when morning came and people had been given rain, Abu Hurayra (RA) would say, \"We have been given rain by the naw' of al-fath\" (our translation), and then he would recite this verse. Al-fath is opening, from the same root as the verse's first verb, yaftah. These are a Companion's own words and habit, not a saying of the Prophet ﷺ.",
            "bn": "মালিক থেকে একটি বর্ণনা কুরতুবী ও ইবন কাসীর দুজনেই এনেছেন। এখানে তা পড়া হয়েছে তাঁদের তাফসীরে, খোদ মুওয়াত্তায় নয়। কুরতুবী মুওয়াত্তার বরাতে শুধু এটুকু বলেন যে কথাটা মালিকের কাছে পৌঁছেছে। কুরতুবীর ভাষায়, সকাল হলে, আর মানুষ বৃষ্টি পেয়ে থাকলে, আবু হুরায়রা (রাঃ) বলতেন, \"আমরা বৃষ্টি পেয়েছি ফাতহের নাওয়ের কারণে\" (আমাদের অনুবাদ)। তারপর এ আয়াত তিলাওয়াত করতেন। ফাতহ মানে খুলে দেওয়া। আয়াতের প্রথম ক্রিয়া ইয়াফতাহ এসেছে একই মূল থেকে। এটি একজন সাহাবীর নিজের কথা আর নিজের অভ্যাস, নবী ﷺ-এর হাদীস নয়।"
          },
          {
            "en": "Ma'arif al-Qur'an explains the turn of phrase. Arabs of that time credited rain to the rising of particular stars, calling such a rising a naw', and said that this star or that had brought it. Abu Hurayra's (RA) sentence, it says, was a rebuttal of that false notion: where they named a star, he named the opening spoken of in this verse. So it credits no star, and it gives no approval to doing so. What may be said about seasons and stars is discussed at 56:82, and the hadith about the morning after rain at 6:99.",
            "bn": "কথাটার মোড় মাআরিফুল কুরআন খুলে বলে। সে যুগের আরবরা বৃষ্টির কৃতিত্ব দিত বিশেষ বিশেষ তারার উদয়কে, যাকে বলা হতো নাও। বলত, অমুক তারার উদয়ে আমরা বৃষ্টি পেয়েছি। সেখানে বলা হয়েছে, আবু হুরায়রা (রাঃ)-এর কথাটি ছিল সেই ভুল ধারণার খণ্ডন। তারা যেখানে তারার নাম নিত, তিনি সেখানে নিলেন এ আয়াতে বলা খুলে দেওয়ার নাম। তাই এ কথায় কোনো তারাকে কৃতিত্ব দেওয়া হয়নি, তেমন কৃতিত্ব দেওয়ার সমর্থনও এতে নেই। ঋতু আর তারা নিয়ে কী বলা যায়, তার আলোচনা আছে ৫৬:৮২ আয়াতে। বৃষ্টির পরের সকাল নিয়ে হাদীসটি আছে ৬:৯৯ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Verses Against a Day's Worry",
          "bn": "দিনের দুশ্চিন্তায় চার আয়াত"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an relays a saying of 'Amir ibn 'Abd Qays from Ruh al-Ma'ani, which credits it to Ibn al-Mundhir. Once he had recited four verses in the morning, he stopped worrying about what the morning or the evening would bring. This verse comes first. The second is on harm and good; the book numbers it 6:17, though the Arabic it prints is worded as in 10:107, where the reflection compares the two. The third is the promise of ease after hardship in 65:7, and the fourth the provision of every creature in 11:6. It is one man's account of his mornings, not a hadith and not a guarantee.",
            "bn": "আমির ইবন আবদ কায়স-এর একটি কথা মাআরিফুল কুরআন আনে রূহুল মাআনী থেকে, আর সেখানে বরাত দেওয়া হয়েছে ইবনুল মুনযিরের। সকালে চারটি আয়াত পড়ে নিলে সকালে কী হবে আর সন্ধ্যায় কী হবে, তা নিয়ে তিনি আর দুশ্চিন্তা করতেন না। প্রথমটি এই আয়াত। দ্বিতীয়টি ক্ষতি আর কল্যাণ নিয়ে। বইয়ে তার নম্বর দেওয়া ৬:১৭, তবে ছাপা আরবির কথাগুলো ১০:১০৭ আয়াতের মতো। সেখানকার আলোচনায় দুটির তুলনা আছে। তৃতীয়টি ৬৫:৭ আয়াতে কষ্টের পর সহজ করে দেওয়ার ওয়াদা। চতুর্থটি ১১:৬ আয়াতে প্রতিটি প্রাণীর রিযিকের কথা। এটি একজন মানুষের নিজের সকালের কথা। হাদীস নয়, কোনো নিশ্চয়তাও নয়।"
          },
          {
            "en": "As-Sa'di draws out what the verse asks for. It requires attachment to Allah and needing Him in every respect; that none be called upon but He, and none feared or hoped in but He. Ma'arif al-Qur'an says that keeping the gaze on Allah alone in this way frees a person from thousands of anxieties. None of this, we would add, cancels the phone call, the application or the doctor's visit. We still knock at people's doors and ask for help, but without believing that the mercy behind them is theirs.",
            "bn": "আয়াতটি আমাদের কাছে কী চায়, সা'দী তা বের করে আনেন। মনকে বাঁধতে হবে আল্লাহর সঙ্গে, সব দিক থেকে নিজেকে তাঁরই মুখাপেক্ষী জানতে হবে। ডাকতে হবে শুধু তাঁকে, ভয় আর আশাও রাখতে হবে শুধু তাঁর কাছে। মাআরিফুল কুরআন বলে, এভাবে শুধু আল্লাহর দিকে চোখ রাখলে মানুষ হাজারো দুশ্চিন্তা থেকে বাঁচে। আমরা যোগ করব, তাই বলে ফোনটা করা, দরখাস্তটা পাঠানো বা ডাক্তারের কাছে যাওয়া বাদ পড়ে না। মানুষের দরজায় আমরা তবু কড়া নাড়ি, সাহায্যও চাই। শুধু এটা আর ভাবি না যে দরজার ওপাশের রহমতটা তাদের।"
          },
          {
            "en": "A short supplication can be made in the verse's own vocabulary; it is composed here and is not a transmitted wording. O Allah, open for us of Your mercy what no one can hold back, and hold back from us the harm that no one else can stop. When You keep something from us, keep our hearts from thinking ill of You, and keep our hands from withholding what we owe. The next verse turns to all people and asks them to remember the blessing that is already upon them (35:3).",
            "bn": "আয়াতের শব্দগুলো দিয়েই ছোট একটা দোয়া করা যায়। এটি এখানে লেখা, কোনো হাদীসে বর্ণিত দোয়া নয়। হে আল্লাহ, আপনার রহমত থেকে আমাদের জন্য এমন কিছু খুলে দিন যা কেউ আটকাতে পারে না, আর সেই ক্ষতি আমাদের থেকে আটকে রাখুন যা আপনি ছাড়া কেউ থামাতে পারে না। আপনি যখন কিছু আমাদের দেন না, তখন আপনার ব্যাপারে মন্দ ধারণা থেকে আমাদের মনকে বাঁচান। আর অন্যের পাওনা আটকে রাখা থেকে আমাদের হাতকে বাঁচান। পরের আয়াত সব মানুষকে ডেকে বলে, তাদের উপর যে নিয়ামত আগে থেকেই আছে, তা স্মরণ করতে (৩৫:৩)।"
          }
        ]
      }
    ]
  },
  "35:3": {
    "sections": [
      {
        "h": {
          "en": "After the Doors He Opens",
          "bn": "তিনি যা খুলে দেন, তারপর"
        },
        "p": [
          {
            "en": "The sura opens with praise of Allah as Fatir, the Originator of the heavens and the earth, a word read in its own place at 35:1. The next verse lays down the rule of mercy: whatever Allah opens to people of mercy, none can hold back, and whatever He holds back, none can release after Him (35:2). Then the speech turns to face its listeners: ya ayyuha n-nas, udhkuru ni'mata llahi 'alaykum. O people, remember the blessing of Allah upon you.",
            "bn": "সূরাটির শুরু আল্লাহর প্রশংসা দিয়ে, যিনি ফাতির, আসমান ও জমিনের সূচনাকারী। শব্দটির আলোচনা আছে তার নিজের জায়গায়, ৩৫:১ আয়াতে। পরের আয়াত রহমতের নিয়মটা জানিয়ে দেয়: আল্লাহ মানুষের জন্য রহমতের যা খুলে দেন, কেউ তা আটকাতে পারে না। আর তিনি যা আটকে রাখেন, তাঁর পরে কেউ তা ছাড়াতে পারে না (৩৫:২)। এরপর কথা ঘুরে যায় সরাসরি শ্রোতাদের দিকে: ইয়া আইয়ুহান নাস, উযকুরূ নি'মাতাল্লাহি আলাইকুম। হে মানুষ, তোমাদের উপর আল্লাহর নিয়ামত স্মরণ করো।"
          },
          {
            "en": "The verse moves in four steps: a command, a question, a declaration and a second question. Remember the blessing; is there any creator other than Allah who provides for you from the sky and the earth; there is no god but He; so how are you turned away? At-Tabari's gloss keeps the verse before in view. The blessing, he says, is Allah's opening for you of His good things, and the Provider is He in whose hand are the keys of your provisions and their locks, mafatih and maghaliq.",
            "bn": "আয়াতটি এগোয় চারটি ধাপে। প্রথমে হুকুম, তারপর প্রশ্ন, তারপর ঘোষণা, শেষে আবার প্রশ্ন। নিয়ামত স্মরণ করো; আল্লাহ ছাড়া এমন কোনো স্রষ্টা আছে কি, যে আকাশ ও জমিন থেকে তোমাদের রিযিক দেয়; তিনি ছাড়া কোনো ইলাহ নেই; তাহলে কীভাবে তোমাদের ফিরিয়ে নেওয়া হচ্ছে? তাবারীর ব্যাখ্যায় আগের আয়াতটি চোখের সামনেই থাকে। তাঁর ভাষায় নিয়ামত হলো আল্লাহ তোমাদের জন্য তাঁর কল্যাণের দরজা খুলে দিয়েছেন। আর রিযিকদাতা তিনিই, যাঁর হাতে তোমাদের রিযিকের চাবি আর তালা, মাফাতিহ ও মাগালিক।"
          }
        ]
      },
      {
        "h": {
          "en": "The People This Call Reaches",
          "bn": "এ ডাক কাদের কাছে পৌঁছায়"
        },
        "p": [
          {
            "en": "The commentators do not draw the circle of ya ayyuha n-nas in the same place. At-Tabari says Allah speaks here to those who associated partners with Him from the Messenger's ﷺ own people, Quraysh. As-Sa'di says Allah commands all people, jami' an-nas, to remember His blessing upon them. Ibn Kathir describes Allah alerting His servants, 'ibadahu, and guiding them to reason their way to His oneness in worship: as He alone creates and provides, so He alone is to be worshipped.",
            "bn": "ইয়া আইয়ুহান নাস ডাকের পরিধি তাফসীরকারেরা এক জায়গায় টানেন না। তাবারী বলেন, আল্লাহ এখানে কথা বলছেন রাসূলুল্লাহ ﷺ-এর নিজের কওম কুরাইশের সেই লোকদের সঙ্গে, যারা তাঁর সঙ্গে শরিক করত। সা'দী বলেন, আল্লাহ সব মানুষকে, জামী'আন নাসকে, তাদের উপর তাঁর নিয়ামত স্মরণ করতে হুকুম দিচ্ছেন। ইবন কাসীরের বর্ণনায় আল্লাহ তাঁর বান্দাদের, ইবাদাহুকে, সজাগ করছেন। তিনি তাদের যুক্তির পথ দেখাচ্ছেন ইবাদতে তাঁর একত্বের দিকে: সৃষ্টি আর রিযিকে তিনি যেমন একা, ইবাদতও তেমনি একা তাঁরই প্রাপ্য।"
          },
          {
            "en": "Three circles, then: one people in one time, all of humankind, and Allah's servants. Each commentator simply states his own reading; none argues against the others, and this article does not choose between them. The same call comes back two verses later at 35:5, and again at 35:15, where it is read in its own place. Here it follows straight on from a verse about mercy opened li-n-nas, to people, so the noun of the address is already in the listener's ear.",
            "bn": "তাহলে পরিধি তিনটি: নির্দিষ্ট সময়ের নির্দিষ্ট এক কওম, গোটা মানবজাতি, আর আল্লাহর বান্দারা। প্রত্যেক তাফসীরকার নিজের পাঠটুকু বলেন। কেউ অন্যের বিরুদ্ধে যুক্তি দাঁড় করান না, এ লেখাও কোনোটিকে বেছে নেয় না। একই ডাক দুই আয়াত পরে ৩৫:৫ আয়াতে ফিরে আসে, আবার আসে ৩৫:১৫ আয়াতে, সেখানে তার আলোচনা আছে। এখানে ডাকটি আসে ঠিক সেই আয়াতের পরে, যেখানে রহমত খোলা হয় লিন নাস, মানুষের জন্য। ফলে সম্বোধনের শব্দটি শ্রোতার কানে আগে থেকেই বাজছে।"
          },
          {
            "en": "At-Tabari's reading names a particular audience: the mushrikun of Quraysh, the Prophet's ﷺ own people in his lifetime. The verse describes what it describes about those first hearers and what they worshipped. It licenses nothing against any living person or community, and it hands no reader a verdict on anyone else. Its question is put to whoever hears it, and it points inward before it points anywhere else.",
            "bn": "তাবারীর পাঠে শ্রোতা নির্দিষ্ট: কুরাইশের মুশরিকরা, নবী ﷺ-এর জীবদ্দশায় তাঁর নিজের কওম। আয়াতটি সেই প্রথম শ্রোতাদের আর তাদের উপাস্যদের সম্পর্কে যা বলে, শুধু সেটুকুই বলে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। কোনো পাঠকের হাতে অন্য কারও ব্যাপারে রায় দেওয়ার ক্ষমতাও তুলে দেয় না। যে শোনে, প্রশ্নটা তাকেই করা হয়। অন্য কোথাও যাওয়ার আগে তা ফেরে নিজের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Blessing Spelled Out",
          "bn": "কোন নিয়ামতের কথা"
        },
        "p": [
          {
            "en": "Which blessing? The verse says ni'mata llah, singular in form, and leaves it open. At-Tabari fills it in: the blessing He bestowed on you by opening for you of His good things whatever He opened, and spreading out for you of living, al-'aysh, whatever He spread. In his paraphrase the command to remember runs straight on into a command to think: fakkiru fa-nzuru, think, then look. Is there any creator besides the Originator of the heavens and the earth?",
            "bn": "কোন নিয়ামত? আয়াতে আছে নি'মাতাল্লাহ, শব্দটি রূপে একবচন, আর তা খোলা রাখা হয়েছে। তাবারী সেটা ভরে দেন। নিয়ামত হলো আল্লাহ তাঁর কল্যাণের যা কিছু তোমাদের জন্য খুলে দিয়েছেন, আর জীবনের উপকরণ, আল-আইশ, যা কিছু তোমাদের সামনে বিছিয়ে দিয়েছেন। তাঁর ব্যাখ্যায় স্মরণের হুকুম থামে না, সোজা গিয়ে মেশে চিন্তার হুকুমে: ফাক্কিরূ ফানযুরূ, ভাবো, তারপর দেখো। আসমান ও জমিনের সূচনাকারী ছাড়া আর কোনো স্রষ্টা আছে কি?"
          },
          {
            "en": "As-Sa'di names the blessing by its roots. After the command, he says, Allah alerted people to usul an-ni'am, the roots of the blessings, which are creation and provision, and only then asked the question. His own wording moves from the verse's singular to the plural, ni'am. Ibn Kathir works with the same pair: Allah is the one who stands alone, al-mustaqill, in creating and in providing. Before any particular gift, then, there is the fact of having been made and the fact of being fed.",
            "bn": "সা'দী নিয়ামতকে চেনান তার শিকড় দিয়ে। তিনি বলেন, হুকুমের পর আল্লাহ মানুষকে সজাগ করেছেন উসূলুন নিয়াম, অর্থাৎ নিয়ামতগুলোর মূলের দিকে। সেই মূল হলো সৃষ্টি আর রিযিক। তারপরই এসেছে প্রশ্নটি। আয়াতের একবচন থেকে তাঁর নিজের ভাষা চলে যায় বহুবচনে, নিয়াম। ইবন কাসীরও একই জোড়া নিয়ে কথা বলেন: সৃষ্টি ও রিযিকে আল্লাহ একাই স্বাধীন, আল-মুসতাকিল। তাহলে আলাদা কোনো দানের আগেই আছে দুটি সত্য: আপনাকে বানানো হয়েছে, আর আপনাকে খাওয়ানো হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Remembered With the Whole Person",
          "bn": "পুরো মানুষটি দিয়ে স্মরণ"
        },
        "p": [
          {
            "en": "How is a blessing remembered? Al-Qurtubi answers in a single line: the meaning of this dhikr is shukr, thanks. Al-Muyassar spreads the remembering across the whole person: remember Allah's blessing upon you with your hearts, your tongues and your limbs. As-Sa'di gives each of these its own work. The command, he says, takes in remembering the blessing with the heart as acknowledgement, i'tirafan, with the tongue as praise, thana'an, and with the limbs as compliance, inqiyadan.",
            "bn": "নিয়ামত স্মরণ করা হয় কীভাবে? কুরতুবী এক লাইনে উত্তর দেন: এখানে এই জিকিরের অর্থ শোকর। মুয়াসসার স্মরণকে ছড়িয়ে দেন পুরো মানুষটার উপর: তোমাদের অন্তর দিয়ে, জিহ্বা দিয়ে, অঙ্গপ্রত্যঙ্গ দিয়ে তোমাদের উপর আল্লাহর নিয়ামত স্মরণ করো। সা'দী প্রত্যেকটিকে আলাদা কাজ বুঝিয়ে দেন। তাঁর মতে হুকুমটির ভেতরে আছে অন্তর দিয়ে স্মরণ, স্বীকার করে নেওয়া অর্থে, ই'তিরাফান। আছে জিহ্বা দিয়ে স্মরণ, প্রশংসা অর্থে, সানাআন। আর আছে অঙ্গপ্রত্যঙ্গ দিয়ে স্মরণ, মেনে চলা অর্থে, ইনকিয়াদান।"
          },
          {
            "en": "The two answers join remembering and thanks in slightly different ways. For al-Qurtubi the remembering here simply is the thanks. As-Sa'di keeps them as two steps and gives the reason one leads to the other: remembering His blessings calls one to thank Him. The reader can hold both: thanks that begins as remembering, and remembering that is not finished until it reaches the limbs. The same command, udhkuru ni'mata llahi 'alaykum, opens 33:9, where it is read in its own setting.",
            "bn": "দুটি উত্তরেই স্মরণ আর শোকর জুড়ে আছে, তবে একটু আলাদাভাবে। কুরতুবীর কাছে এখানকার স্মরণই শোকর। সা'দী দুটিকে দুই ধাপে রাখেন, আর একটি থেকে অন্যটিতে যাওয়ার কারণও বলেন: তাঁর নিয়ামতের স্মরণ মানুষকে তাঁর শোকরের দিকে ডাকে। পাঠক দুটোই ধরে রাখতে পারেন। শোকর শুরু হয় স্মরণ দিয়ে, আর স্মরণ শেষ হয় না যতক্ষণ না তা হাত-পায়ে পৌঁছায়। একই হুকুম, উযকুরূ নি'মাতাল্লাহি আলাইকুম, দিয়ে ৩৩:৯ আয়াত শুরু হয়েছে, তার নিজের প্রেক্ষাপটে সেখানে আলোচনা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question Asked to Confirm",
          "bn": "স্বীকৃতি আদায়ের প্রশ্ন"
        },
        "p": [
          {
            "en": "Hal min khaliqin ghayru llah: is there any creator other than Allah? Al-Baghawi names the kind of question it is: istifham 'ala tariq at-taqrir, a question asked by way of affirmation, as if Allah had said, there is no creator other than Allah. No one is meant to go looking for a candidate. At-Tabari builds the question out in full: is there a creator besides the Originator of the heavens and the earth, who provides for you from the sky and the earth, so that you would worship that other instead of Him?",
            "bn": "হাল মিন খালিকিন গাইরুল্লাহ: আল্লাহ ছাড়া কোনো স্রষ্টা আছে কি? প্রশ্নটি কোন ধরনের, বাগাভী তা বলে দেন: ইসতিফহাম আলা তারীকিত তাকরীর, স্বীকৃতি আদায়ের জন্য করা প্রশ্ন। যেন আল্লাহ বলছেন, আল্লাহ ছাড়া কোনো স্রষ্টা নেই। কাউকে প্রার্থী খুঁজতে পাঠানো হচ্ছে না। তাবারী প্রশ্নটিকে পুরো খুলে বলেন: আসমান ও জমিনের সূচনাকারী ছাড়া এমন কোনো স্রষ্টা আছে কি, যে আকাশ ও জমিন থেকে তোমাদের রিযিক দেয়, যাতে তোমরা তাঁকে বাদ দিয়ে তার ইবাদত করতে পারো?"
          },
          {
            "en": "At-Tabari's word for the Creator in that paraphrase is Fatir, the name the sura opened with, and he uses the same root again, alladhi fatara, when he comes to la ilaha illa huwa. As-Sa'di turns the question into a step of reasoning. Since it is known, he says, that no one creates and provides except Allah, it follows, nataja, that this is a proof of His divinity and of His right to be worshipped. The premise is offered as something already known; the conclusion is what the verse asks its hearers to draw.",
            "bn": "ঐ ব্যাখ্যায় স্রষ্টার জন্য তাবারী যে শব্দ বেছে নেন তা ফাতির, যে নাম দিয়ে সূরাটি শুরু হয়েছিল। লা ইলাহা ইল্লা হুয়ার ব্যাখ্যায় পৌঁছেও তিনি একই ধাতু আবার ব্যবহার করেন: আল্লাযী ফাতারা। সা'দী প্রশ্নটিকে যুক্তির এক ধাপে পরিণত করেন। তিনি বলেন, এ কথা তো জানা যে আল্লাহ ছাড়া কেউ সৃষ্টি করে না, রিযিকও দেয় না। তা থেকে ফল দাঁড়ায়, নাতাজা, যে এটাই তাঁর ইলাহ হওয়ার আর ইবাদত পাওয়ার হকদার হওয়ার প্রমাণ। ভিত্তিটা আগে থেকেই জানা বলে ধরা হয়েছে। সিদ্ধান্তটা টানার দায় শ্রোতার, আয়াত সেটাই চায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Ghayru or Ghayri",
          "bn": "গাইরু, নাকি গাইরি"
        },
        "p": [
          {
            "en": "The word ghayr, other than, carries a known difference in its final vowel. Hamza and al-Kisa'i read ghayri, with a kasra, and the rest of the readers ghayru, with a damma; al-Baghawi and al-Qurtubi both report it. Al-Baghawi explains the damma by the sense: the phrase means hal khaliqun ghayru llah, is there a creator other than Allah, because the min before khaliq is extra, ziyada. Al-Qurtubi gives the kasra its reason in a phrase: it follows the word itself, 'ala l-lafz.",
            "bn": "গাইর শব্দটির, অর্থাৎ ছাড়া, শেষ স্বরে একটি পরিচিত পাঠভেদ আছে। হামযা ও কিসাঈ পড়েছেন গাইরি, যের দিয়ে, আর বাকিরা গাইরু, পেশ দিয়ে। বাগাভী ও কুরতুবী দুজনেই তা উল্লেখ করেন। পেশের কারণ বাগাভী ব্যাখ্যা করেন অর্থ দিয়ে। বাক্যটির মানে হাল খালিকুন গাইরুল্লাহ, আল্লাহ ছাড়া কোনো স্রষ্টা আছে কি, কারণ খালিকের আগের মিন অতিরিক্ত, যিয়াদা। যেরের কারণ কুরতুবী দেন ছোট্ট কথায়: তা শব্দের অনুসরণে, আলাল লাফয।"
          },
          {
            "en": "Al-Qurtubi also sets out what the grammar allows, which is all three cases. The nominative, he says, can be taken two ways: in the sense of illa, is there any creator except Allah, meaning there is no creator but Allah; or as a description resting on the position of khaliq, since the min is extra. The accusative would make it an exception, istithna', though he names no reader for that. Neither commentator presents the difference as a change in what the question asks.",
            "bn": "ব্যাকরণ যা যা অনুমতি দেয়, কুরতুবী তাও সাজিয়ে দেন: তিনটি কারকই চলে। পেশ দুইভাবে বোঝা যায়। প্রথমত ইল্লা অর্থে: আল্লাহ ছাড়া কোনো স্রষ্টা আছে কি, মানে আল্লাহ ছাড়া কোনো স্রষ্টা নেই। দ্বিতীয়ত খালিক শব্দের অবস্থানের উপর বসা বিশেষণ হিসেবে, যেহেতু মিন অতিরিক্ত। যবর দিলে তা হবে ইসতিসনা, ব্যতিক্রম। তবে এ পাঠ কে পড়েছেন, তার নাম তিনি দেন না। পাঠভেদের কারণে প্রশ্নটার বক্তব্য বদলে যায়, এমন কথা দুজনের কেউই বলেন না।"
          },
          {
            "en": "Between his grammar and his list of readers, al-Qurtubi places a short report. Humayd at-Tawil, he relays, put a question to al-Hasan about who created evil, and al-Hasan answered by citing the words of this verse. It stands in the record as al-Hasan's answer to the question he was asked, and this article builds no argument on it. The verse itself moves on from creating to providing.",
            "bn": "ব্যাকরণের আলোচনা আর কারীদের তালিকার মাঝখানে কুরতুবী ছোট্ট একটি বর্ণনা রাখেন। তিনি জানান, হুমাইদ আত-তাবীল হাসানকে প্রশ্ন করেছিলেন মন্দ কে সৃষ্টি করেছেন, আর হাসান উত্তরে এ আয়াতের শব্দগুলো উল্লেখ করেছিলেন। বর্ণনাটি থাকছে হাসানের উত্তর হিসেবেই, তাঁকে করা প্রশ্নের জবাব হিসেবে। এ লেখা এর উপর কোনো যুক্তি দাঁড় করায় না। আয়াত নিজে সৃষ্টির কথা থেকে এগিয়ে যায় রিযিকের কথায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Provided From Sky and Soil",
          "bn": "আকাশ ও মাটি থেকে রিযিক"
        },
        "p": [
          {
            "en": "Yarzuqukum mina s-sama'i wa-l-ard: who provides for you from the sky and the earth. Al-Qurtubi and al-Baghawi give the plainest gloss: from the sky, the rain; from the earth, the plants. Al-Muyassar widens the earth's share. Allah provides for you from the sky with rain, he says, and from the earth with water, minerals and more besides. On his reading the ground gives not only what grows on it but also what is drawn out of it.",
            "bn": "ইয়ারযুকুকুম মিনাস সামাই ওয়াল আরদ: যে আকাশ ও জমিন থেকে তোমাদের রিযিক দেয়। কুরতুবী ও বাগাভীর ব্যাখ্যা সবচেয়ে সরল: আকাশ থেকে বৃষ্টি, জমিন থেকে উদ্ভিদ। মুয়াসসার জমিনের ভাগটা আরও বড় করে দেখান। তাঁর ভাষায়, আল্লাহ আকাশ থেকে তোমাদের রিযিক দেন বৃষ্টি দিয়ে, আর জমিন থেকে দেন পানি, খনিজ আর আরও অনেক কিছু দিয়ে। তাঁর পাঠে মাটি শুধু তার উপরে যা জন্মায় তা-ই দেয় না, তার ভেতর থেকে যা তুলে আনা হয় তাও দেয়।"
          },
          {
            "en": "At-Tabari speaks of provision in the language of keys. The Provider is He in whose hand are mafatih arzaqikum wa-maghaliquha, the keys of your provisions and their locks. Opening and locking recall the opening and holding back of the verse before, and that echo is noted here without anything being built on it. The pairing of rain from above with growth from below is worked through at 27:64 and at 2:22, each in its own place, and is not retold here.",
            "bn": "তাবারী রিযিকের কথা বলেন চাবির ভাষায়। রিযিকদাতা তিনিই, যাঁর হাতে মাফাতিহু আরযাকিকুম ওয়া মাগালিকুহা, তোমাদের রিযিকের চাবিগুলো আর তালাগুলো। খোলা আর বন্ধ করার এ জোড়া আগের আয়াতের খুলে দেওয়া আর আটকে রাখার কথা মনে করিয়ে দেয়। মিলটুকু এখানে শুধু দেখিয়ে রাখা হলো, এর উপর কিছু গড়া হচ্ছে না। উপরের বৃষ্টি আর নিচের ফসলের জোড়া নিয়ে বিস্তারিত আলোচনা আছে ২৭:৬৪ ও ২:২২ আয়াতে, যার যার জায়গায়। এখানে তার পুনরাবৃত্তি নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "From Provider to Worshipped",
          "bn": "রিযিকদাতা থেকে মাবুদ"
        },
        "p": [
          {
            "en": "La ilaha illa huwa: there is no god but He. At-Tabari glosses it as no object of worship, ma'bud, to whom worship is fitting except Him who originated the heavens and the earth, able over everything, in whose hand are the keys of things, their treasuries and the locks of it all. Then he draws the instruction: do not worship, O people, anything besides Him, for none but He can benefit or harm you. So make worship sincere for Him, and single Him out in divinity.",
            "bn": "লা ইলাহা ইল্লা হুয়া: তিনি ছাড়া কোনো ইলাহ নেই। তাবারীর ব্যাখ্যায়, এমন কোনো মাবুদ নেই যার ইবাদত করা সংগত, শুধু তিনি ছাড়া, যিনি আসমান ও জমিনের সূচনা করেছেন। তিনি সবকিছুর উপর ক্ষমতাবান। তাঁর হাতে সব জিনিসের চাবি, তার ভাণ্ডার, আর সবকিছুর তালা। এরপর তিনি নির্দেশটা টেনে আনেন: হে মানুষ, তাঁকে ছাড়া আর কিছুর ইবাদত কোরো না, কারণ তিনি ছাড়া কেউ তোমাদের উপকার বা ক্ষতি করতে পারে না। তাই ইবাদত খাঁটি করো শুধু তাঁর জন্য, আর ইলাহ হিসেবে একা তাঁকেই মানো।"
          },
          {
            "en": "Ibn Kathir states the argument as a parallel. Just as Allah is alone in creating and providing, so He alone is to be worshipped, and nothing else is to be joined with Him, whether idols, rivals or images: al-asnam, al-andad, al-awthan. That, he says, is why the verse goes on to la ilaha illa huwa. Al-Muyassar completes the declaration with wahdahu la sharika lah, He alone, without partner. Read together, they make the verse a short argument that states its own conclusion.",
            "bn": "ইবন কাসীর যুক্তিটা সাজান সমান্তরাল করে। সৃষ্টি ও রিযিকে আল্লাহ যেমন একা, ইবাদতেও তেমনি একা তাঁরই প্রাপ্য। তাঁর সঙ্গে আর কিছুকে শরিক করা যাবে না, না মূর্তি, না সমকক্ষ, না প্রতিমা: আল-আসনাম, আল-আনদাদ, আল-আওসান। তিনি বলেন, এ কারণেই আয়াত এরপর বলে লা ইলাহা ইল্লা হুয়া। মুয়াসসার ঘোষণাটি পূর্ণ করেন এই কথায়: ওয়াহদাহু লা শারীকা লাহ, তিনি একা, তাঁর কোনো শরিক নেই। একসঙ্গে পড়লে আয়াতটি হয়ে ওঠে ছোট্ট এক যুক্তি, যার সিদ্ধান্ত আয়াত নিজেই বলে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Turned Aside, From Where?",
          "bn": "ফিরিয়ে নেওয়া, কোথা থেকে?"
        },
        "p": [
          {
            "en": "Fa-anna tu'fakun closes the verse. Al-Qurtubi gives two derivations. It comes from afk, with a fatha, which is turning away, sarf: one says ma afakaka 'an kadha, what turned you away from it? It is also said to come from ifk, with a kasra, which is lying, and this too, he adds, returns to the first, since a lie is speech turned away from truth and rightness. On that account the clause asks: from where does denial of Allah's oneness come upon you?",
            "bn": "ফাআন্না তু'ফাকূন দিয়ে আয়াত শেষ হয়। কুরতুবী শব্দটির দুটি উৎস দেখান। একটি হলো আফক, যবর দিয়ে, যার অর্থ ফিরিয়ে দেওয়া, সারফ। আরবিতে বলা হয়, মা আফাকাকা আন কাযা, কীসে তোমাকে এ থেকে ফিরিয়ে দিল? আবার বলা হয়েছে, এটি এসেছে ইফক থেকে, যের দিয়ে, যার অর্থ মিথ্যা। কুরতুবী যোগ করেন, এ অর্থও শেষে প্রথমটিতেই ফেরে, কারণ মিথ্যা হলো সত্য ও সঠিকতা থেকে ফিরিয়ে নেওয়া কথা। সে হিসেবে বাক্যটি জিজ্ঞেস করে: আল্লাহর একত্বকে অস্বীকার করার ব্যাপারটা তোমাদের উপর আসে কোথা থেকে?"
          },
          {
            "en": "Qatada, cited by at-Tabari, points to ordinary speech: a man says, such-and-such is turned away from me, yu'faku 'anni. The particle anna is then heard in different ways. At-Tabari: to which direction are you turned from your Creator and Provider, in whose hand is your benefit and your harm? Al-Muyassar: how, kayfa, are you turned from His oneness and His worship? Ibn Kathir adds when: after this clarification and this plain proof, while you still worship rivals and idols.",
            "bn": "তাবারী কাতাদার বরাতে দৈনন্দিন কথার একটি নমুনা আনেন: লোকে বলে, অমুক জিনিস আমার কাছ থেকে ফিরিয়ে নেওয়া হয়, ইউ'ফাকু আন্নী। এরপর আন্না শব্দটি শোনা হয় নানাভাবে। তাবারী: কোন দিকে তোমাদের ফিরিয়ে নেওয়া হচ্ছে তোমাদের স্রষ্টা ও রিযিকদাতা থেকে, যাঁর হাতে তোমাদের উপকার আর ক্ষতি? মুয়াসসার: কীভাবে, কাইফা, তোমাদের তাঁর একত্ব আর তাঁর ইবাদত থেকে ফিরিয়ে নেওয়া হচ্ছে? ইবন কাসীর সময়টাও জুড়ে দেন: এই স্পষ্ট বর্ণনা আর এই খোলা প্রমাণের পরেও, যখন তোমরা এখনো সমকক্ষ আর প্রতিমার উপাসনা করছ।"
          },
          {
            "en": "As-Sa'di says where to: you are turned from the worship of the Creator, the Provider, to the worship of the created, the provided. The verb itself is glossed at 40:62, 43:87 and 6:95 and is not explained again here. None of the commentaries fetched for this verse attaches a hadith to it; the narrations Ma'arif al-Qur'an gathers in this passage belong to 35:2. The next verse turns to the Prophet ﷺ: if they deny you, messengers before you were denied, and to Allah all matters are returned (35:4).",
            "bn": "সা'দী বলেন কোন দিকে: তোমাদের ফিরিয়ে নেওয়া হচ্ছে স্রষ্টা ও রিযিকদাতার ইবাদত থেকে সৃষ্ট ও রিযিকপ্রাপ্তের ইবাদতের দিকে। ক্রিয়াটির ব্যাখ্যা আছে ৪০:৬২, ৪৩:৮৭ ও ৬:৯৫ আয়াতে, এখানে আবার তা খোলা হলো না। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটি এর সঙ্গে কোনো হাদীস যুক্ত করে না। মাআরিফুল কুরআন এ অংশে যে বর্ণনাগুলো আনে, সেগুলো ৩৫:২ আয়াতের। পরের আয়াত ফেরে নবী ﷺ-এর দিকে: তারা যদি তোমাকে অস্বীকার করে, তোমার আগেও রাসূলদের অস্বীকার করা হয়েছে, আর সব বিষয় আল্লাহর কাছেই ফিরে যায় (৩৫:৪)।"
          }
        ]
      }
    ]
  },
  "35:5": {
    "sections": [
      {
        "h": {
          "en": "The Call Comes Round Again",
          "bn": "আবার সবার প্রতি ডাক"
        },
        "p": [
          {
            "en": "Ya ayyuha an-nasu inna wa'da Allahi haqq: O mankind, the promise of Allah is true. The surah has already called all people once, in 35:3, to remember Allah's favour upon them. Between the two calls stands 35:4, addressed to the Prophet ﷺ: and if they deny you, messengers were denied before you, and to Allah all matters are returned. Ibn Kathir's English abridgement gathers 35:4, 35:5 and 35:6 under one heading: consolation in the fact that earlier messengers were denied, and a reminder of the Resurrection.",
            "bn": "ইয়া আইয়ুহান নাসু ইন্না ওয়া'দাল্লাহি হাক্ক: হে মানুষ, আল্লাহর ওয়াদা সত্য। এর আগে ৩৫:৩ আয়াতেও সূরাটি সব মানুষকে একবার ডেকেছে, নিজেদের উপর আল্লাহর অনুগ্রহের কথা স্মরণ করতে বলেছে। দুই ডাকের মাঝখানে আছে ৩৫:৪, যেখানে কথা হচ্ছে নবী ﷺ-এর সঙ্গে: তারা যদি আপনাকে অস্বীকার করে, তবে আপনার আগেও রাসূলদের অস্বীকার করা হয়েছে, আর সব বিষয় আল্লাহরই কাছে ফিরে যায়। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণ ৩৫:৪, ৩৫:৫ ও ৩৫:৬ আয়াতকে একটি শিরোনামের নিচে রাখে। শিরোনামে দুটি কথা: আগের রাসূলদেরও অস্বীকার করা হয়েছিল, এতে আছে সান্ত্বনা, আর আছে পুনরুত্থানের কথা মনে করিয়ে দেওয়া।"
          },
          {
            "en": "The verse is built from one statement and two prohibitions. The statement is that the promise is true. The particle fa, so, hangs both prohibitions on it: because the promise is true, let not the life of this world delude you, and let not al-gharur delude you about Allah. Both prohibitions use the same verb, gharra, to delude, and both give it the doubled nun of emphasis: la taghurrannakum, la yaghurrannakum. The deceiver of the second clause even carries that verb in his name.",
            "bn": "আয়াতের গঠন সরল: একটি ঘোষণা আর দুটি নিষেধ। ঘোষণাটি হলো, ওয়াদা সত্য। তারপর 'ফা', অর্থাৎ 'কাজেই', নিষেধ দুটিকে সেই ঘোষণার সঙ্গে বেঁধে দেয়। ওয়াদা যেহেতু সত্য, কাজেই দুনিয়ার জীবন যেন তোমাদের ধোঁকায় না ফেলে, আর আল-গারূর যেন আল্লাহর ব্যাপারে তোমাদের ধোঁকা না দেয়। দুই নিষেধেই একই ক্রিয়া, গাররা, মানে ধোঁকা দেওয়া। দুটিতেই ক্রিয়ার সঙ্গে জোর বোঝানোর দ্বিত্ব নূন: লা তাগুররান্নাকুম, লা ইয়াগুররান্নাকুম। দ্বিতীয় অংশের প্রতারকের নামটিও এসেছে এই ক্রিয়া থেকেই।"
          },
          {
            "en": "Who heard it first? At-Tabari reads it as Allah's words to the mushrikun of Quraysh who belied the Messenger ﷺ. Al-Qurtubi calls it an admonition to those who belied the Messenger, given after the proof that his saying was sound had been made clear, his saying being that the raising, the reward and the punishment are true. The wording itself keeps the open address, ya ayyuha an-nas, O mankind. What follows holds on to both: an occasion the commentators name, and a call that leaves no one out.",
            "bn": "প্রথম কারা শুনেছিল? তাবারী একে পড়েন কুরাইশের সেই মুশরিকদের প্রতি আল্লাহর কথা হিসেবে, যারা রাসূল ﷺ-কে মিথ্যাবাদী বলেছিল। কুরতুবী একে বলেন উপদেশ, রাসূলকে যারা মিথ্যাবাদী বলেছিল তাদের প্রতি। তাঁর কথা যে ঠিক, তার প্রমাণ স্পষ্ট হয়ে যাওয়ার পর এই উপদেশ এসেছে। আর তাঁর কথাটা ছিল এই: পুনরুত্থান, পুরস্কার আর শাস্তি সত্য। অথচ আয়াতের শব্দ ডাক দিয়েছে সবাইকে: ইয়া আইয়ুহান নাস, হে মানুষ। সামনের আলোচনায় দুটিই থাকবে, তাফসীরকারদের বলা উপলক্ষ আর এমন এক ডাক যা কাউকে বাদ রাখে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Promise of What, Exactly?",
          "bn": "ওয়াদাটা আসলে কীসের?"
        },
        "p": [
          {
            "en": "The whole verse rests on one noun, wa'd, promise, and the commentators do not fill it in the same way. At-Tabari's reading is the sharpest. O people, he paraphrases, Allah's promising you His ba's, His punishing might, for persisting in disbelief in Him and belying His Messenger Muhammad ﷺ, and His warning that His satwa, His onslaught, will come down on you for it, is true. On this reading the promise is a warning, aimed at those who were denying.",
            "bn": "পুরো আয়াত দাঁড়িয়ে আছে একটি শব্দের উপর: ওয়া'দ, ওয়াদা। তাফসীরকারেরা শব্দটির ভেতরটা একইভাবে ভরেন না। তাবারীর পাঠ সবচেয়ে ধারালো। তাঁর ভাষ্য মোটামুটি এই: হে লোকসকল, তোমরা আল্লাহকে অস্বীকারে আর তাঁর রাসূল মুহাম্মাদ ﷺ-কে মিথ্যাবাদী বলায় অটল আছ। এর জন্য আল্লাহ তোমাদের উপর তাঁর বা'স, অর্থাৎ শাস্তির শক্তি, নামানোর ওয়াদা দিয়েছেন। এর দরুন তাঁর সাতওয়া, অর্থাৎ প্রচণ্ড আঘাত, নেমে আসবে বলে সাবধানও করেছেন। এ সবই সত্য। এই পাঠে ওয়াদাটি আসলে সতর্কবাণী, আর তা তাক করা তাদেরই দিকে, যারা অস্বীকার করছিল।"
          },
          {
            "en": "Others take the promise as the Return itself. Ibn Kathir glosses it in a single clause: al-ma'adu ka'inun la mahala, the Return will come, with no escaping it. His English abridgement puts it as: the Resurrection will undoubtedly come to pass. Al-Baghawi is briefer still: the promise of the Day of Resurrection. Here the promise is not first a threat to a particular group but a fixed day ahead of every person, and the verse before has just said that to Allah all matters are returned.",
            "bn": "অন্যেরা ওয়াদা বলতে বোঝেন খোদ প্রত্যাবর্তনকে। ইবন কাসীর একটি ছোট বাক্যে এর ব্যাখ্যা দেন: আল-মা'আদু কাইনুন লা মাহালা, প্রত্যাবর্তন ঘটবেই, এড়ানোর উপায় নেই। তাঁর ইংরেজি সংক্ষিপ্ত সংস্করণে কথাটা এমন: পুনরুত্থান নিঃসন্দেহে ঘটবে। বাগাভী আরও সংক্ষেপে বলেন: কিয়ামত দিবসের ওয়াদা। এই পাঠে ওয়াদাটি প্রথমেই কোনো বিশেষ দলের প্রতি হুমকি নয়। এ হলো প্রত্যেক মানুষের সামনে ঠিক করে রাখা একটি দিন। আর ঠিক আগের আয়াতই বলেছে, সব বিষয় আল্লাহরই কাছে ফিরে যায়।"
          },
          {
            "en": "A third group spells out what the Return holds. The Muyassar: the promise of the raising, the reward and the punishment is true and firm. Al-Qurtubi names the same three as the content of the Messenger's saying. As-Sa'di: the promise of the raising and of the recompense for deeds. The readings differ in emphasis without contradicting one another: at-Tabari stresses the punishment awaiting deniers, Ibn Kathir and al-Baghawi the Return itself, and the other three what is paid out after it.",
            "bn": "তৃতীয় একদল খুলে বলেন, সেই প্রত্যাবর্তনে কী আছে। মুয়াসসার বলে: পুনরুত্থান, পুরস্কার আর শাস্তির ওয়াদা সত্য ও সুপ্রতিষ্ঠিত। কুরতুবী একই তিনটি বিষয়কে রাসূলের সেই কথার সারবস্তু বলেন। সা'দী বলেন: পুনরুত্থানের ওয়াদা, আর আমলের প্রতিদানের ওয়াদা। পাঠগুলোর ঝোঁক আলাদা, কিন্তু একটি আরেকটিকে খণ্ডন করে না। তাবারীর জোর অস্বীকারকারীদের জন্য অপেক্ষমাণ শাস্তির উপর, ইবন কাসীর ও বাগাভীর জোর খোদ প্রত্যাবর্তনের উপর, আর বাকি তিনজনের জোর তার পরে যে প্রতিদান মিলবে তার উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Certain Enough to Act On",
          "bn": "যে নিশ্চয়তা কাজে নামায়"
        },
        "p": [
          {
            "en": "Then the predicate, haqq: true. The Muyassar reinforces it, haqq thabit, true and firmly fixed. As-Sa'di takes it apart: there is no doubt in it, no wrangling and no hesitation, and the proofs that are heard and the proofs of reason have both shown it. He does not list the proofs here. The surah itself, a few verses on at 35:9, points to rain reviving dead ground and closes that verse with the words: thus is the resurrection.",
            "bn": "তারপর বিধেয়: হাক্ক, সত্য। মুয়াসসার একে আরও শক্ত করে বলে, হাক্ক সাবিত, সত্য ও অটল। সা'দী শব্দটাকে খুলে দেখান: এতে কোনো সন্দেহ নেই, কোনো বিতর্ক নেই, কোনো দোদুল্যমানতা নেই। শ্রুত দলিল আর বুদ্ধির প্রমাণ, দুটোই এর সাক্ষ্য দিয়েছে। প্রমাণগুলোর তালিকা তিনি এখানে দেন না। সূরাটি নিজেই কয়েক আয়াত পরে, ৩৫:৯ আয়াতে, দেখায় বৃষ্টি কীভাবে মরা মাটিকে জীবিত করে, আর সে আয়াত শেষ হয় এই কথায়: এভাবেই হবে পুনরুত্থান।"
          },
          {
            "en": "What does certainty ask of a person? Two of the commentators answer with the same imperative, badiru, hasten. At-Tabari: so be certain of it, and race the arrival of your punishment with repentance and turning back, at-tawba wa al-inaba, to obedience to Allah and faith in Him and His Messenger. As-Sa'di: if His promise is true, then make ready for it, hasten your precious hours with righteous deeds, and let nothing cut you off from that. One races the punishment; the other races time.",
            "bn": "নিশ্চয়তা মানুষের কাছে কী দাবি করে? দুজন তাফসীরকার একই আদেশসূচক শব্দে উত্তর দেন: বাদিরূ, তাড়াতাড়ি করো। তাবারী বলেন: এ বিষয়ে নিশ্চিত হও। শাস্তি নেমে আসার আগেই তওবা ও ইনাবা নিয়ে এগিয়ে যাও, ফিরে এসো আল্লাহর আনুগত্যে আর তাঁর ও তাঁর রাসূলের প্রতি ঈমানে। সা'দী বলেন: তাঁর ওয়াদা যখন সত্য, তখন এর জন্য প্রস্তুত হও, তোমাদের মূল্যবান সময়গুলো দ্রুত নেক আমলে কাজে লাগাও, আর কোনো কিছু যেন তোমাদের এ থেকে বিচ্ছিন্ন না করে। একজন পাল্লা দেন শাস্তির সঙ্গে, অন্যজন সময়ের সঙ্গে।"
          },
          {
            "en": "Read this way, the opening clause is not only a creed to affirm but a timetable to keep. A promise that is truly believed changes the order in which things get done. It does not need to be argued afresh each morning; it needs to be acted on before the hours run out. The two prohibitions that follow name two things that can make a person forget the day that has been set.",
            "bn": "এভাবে পড়লে প্রথম বাক্যটি শুধু মুখে স্বীকার করার আকীদা নয়, সময় মেনে চলারও তাগিদ। যে ওয়াদায় মানুষ সত্যিই বিশ্বাস করে, তা তার কাজের ক্রম বদলে দেয়। প্রতিদিন সকালে নতুন করে সেটা প্রমাণ করার দরকার পড়ে না। দরকার পড়ে সময় ফুরিয়ে যাওয়ার আগে সে অনুযায়ী কাজ করার। পরের দুটি নিষেধ এমন দুটি জিনিসের নাম নেয়, যা মানুষকে ঠিক করে রাখা সেই দিনটির কথা ভুলিয়ে দিতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Busy Until the Regret",
          "bn": "ব্যস্ততার শেষে আফসোস"
        },
        "p": [
          {
            "en": "Fa-la taghurrannakumu al-hayatu ad-dunya: so let not the life of this world delude you. How does a life delude? Al-Qurtubi gives the answer of Sa'id ibn Jubayr: the delusion of the worldly life is that a person is kept busy by its comforts and pleasures from the work of the Hereafter, until he says: would that I had sent ahead for my life. Those closing words are the Qur'an's own, in 89:24. This deception tells no lie. It fills the hours.",
            "bn": "ফা লা তাগুররান্নাকুমুল হায়াতুদ দুনিয়া: কাজেই দুনিয়ার জীবন যেন তোমাদের ধোঁকায় না ফেলে। জীবন কীভাবে ধোঁকা দেয়? কুরতুবী সাঈদ ইবন জুবাইরের উত্তর তুলে ধরেন: দুনিয়ার জীবনের ধোঁকা হলো, মানুষ এর আরাম-আয়েশ আর ভোগে এমন ব্যস্ত থাকে যে আখিরাতের কাজ পড়ে থাকে। শেষে সে বলে ওঠে: হায়, আমার এই জীবনের জন্য যদি কিছু আগে পাঠাতাম! শেষ কথাটা কুরআনেরই, ৮৯:২৪ আয়াতে। এ ধোঁকা কোনো মিথ্যা কথা বলে না। সে শুধু সময়গুলো ভরে রাখে।"
          },
          {
            "en": "As-Sa'di names the means: the worldly life deludes with its pleasures, its desires and the demands of the self, so that it distracts you from what you were created for. The Muyassar has the same pair, its desires and its demands. In both glosses the harm lies in what the pleasure pushes aside. The question this leaves is less whether a pleasure is allowed than what it crowds out: the work of the Hereafter, in Sa'id's words, or the purpose of a person's creation, in as-Sa'di's.",
            "bn": "সা'দী মাধ্যমগুলোর নাম বলেন: দুনিয়ার জীবন ধোঁকা দেয় তার ভোগ, তার কামনা আর নফসের চাহিদা দিয়ে, ফলে যে কাজের জন্য তোমাদের সৃষ্টি, তা থেকে ভুলিয়ে রাখে। মুয়াসসারেও আছে সেই জোড়া, কামনা আর চাহিদা। দুই ব্যাখ্যাতেই ক্ষতিটা লুকিয়ে আছে ভোগ কী সরিয়ে দেয় তার মধ্যে। তাই প্রশ্নটা যতটা না এই যে আনন্দটা জায়েয কি না, তার চেয়ে বেশি এই যে তা কী ঠেলে সরায়। সাঈদের ভাষায় আখিরাতের কাজ, আর সা'দীর ভাষায় মানুষকে যে উদ্দেশ্যে সৃষ্টি করা হয়েছে সেই উদ্দেশ্য।"
          },
          {
            "en": "Ibn Kathir adds a comparison. The worldly life here is al-'ishatu ad-dani'a, the lowly living, but lowly in relation to something: the great good Allah has prepared for His friends and for the followers of His messengers. Then the counsel: do not be diverted from what remains by this passing bloom, az-zahra al-fani'a. A bloom is real while it lasts; the loss lies in trading the lasting for it. His English abridgement says the same.",
            "bn": "ইবন কাসীর একটি তুলনা জুড়ে দেন। তাঁর ভাষায় এখানে দুনিয়ার জীবন হলো আল-ঈশাতুদ দানিয়া, তুচ্ছ জীবনযাপন। তবে তুচ্ছ একটা কিছুর তুলনায়: আল্লাহ তাঁর প্রিয় বান্দাদের আর তাঁর রাসূলদের অনুসারীদের জন্য যে বিরাট কল্যাণ প্রস্তুত রেখেছেন, তার তুলনায়। তারপর তাঁর উপদেশ: আয-যাহরাতুল ফানিয়া, এই ক্ষণস্থায়ী ফুলের জৌলুস যেন যা টিকে থাকবে তা থেকে তোমাদের অন্যমনস্ক না করে। ফুল যতক্ষণ থাকে, সত্যিই থাকে। ক্ষতি হলো তার বিনিময়ে স্থায়ী জিনিসটা হাতছাড়া করা। তাঁর ইংরেজি সংক্ষিপ্ত সংস্করণও একই কথা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Leadership Over the Weak",
          "bn": "দুর্বলদের উপর কর্তৃত্ব"
        },
        "p": [
          {
            "en": "At-Tabari reads the same clause inside the frame he gave the promise. Let not the living you have in this world delude you, he paraphrases, nor your leadership, riyasa, which you exercise over your weak ones there, away from following Muhammad ﷺ and from faith. The world that deluded here was not pleasure alone but standing: being the ones others followed. In his reading, part of what held them back from the Messenger was the place they already occupied.",
            "bn": "তাবারী একই বাক্য পড়েন ওয়াদার ব্যাখ্যায় দেওয়া তাঁর সেই প্রেক্ষাপটের ভেতরে। তাঁর ভাষ্যে কথাটা এমন: দুনিয়ায় তোমরা যে জীবন যাপন করছ, আর নিজেদের দুর্বল লোকদের উপর যে রিয়াসা, অর্থাৎ নেতৃত্ব খাটাচ্ছ, তা যেন তোমাদের ধোঁকা দিয়ে মুহাম্মাদ ﷺ-এর অনুসরণ আর ঈমান থেকে দূরে সরিয়ে না রাখে। এখানে দুনিয়ার ধোঁকা শুধু ভোগ নয়, মর্যাদাও: অন্যরা যাদের পেছনে চলে, তাদের আসন। তাঁর পাঠে রাসূলের কাছ থেকে তাদের আটকে রাখার পেছনে ছিল আংশিকভাবে সেই আসনটাই, যা তারা আগে থেকেই দখল করে ছিল।"
          },
          {
            "en": "This needs saying plainly. At-Tabari applies the clause to the mushrikun of Quraysh, a people of the past, and the verse itself names no one: it says O mankind. It marks no living person or community as deluded, and it gives no licence to point at those who hold rank today and call them the people of this verse. What a reader may take from at-Tabari's reading is a question for himself alone: whether any standing he holds has become a reason not to follow what he knows.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। তাবারী এ বাক্য প্রয়োগ করেন কুরাইশের মুশরিকদের উপর, যারা অতীতের এক জনগোষ্ঠী। আর আয়াত নিজে কারও নাম নেয় না, বলে শুধু: হে মানুষ। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়কে আয়াতটি প্রতারিত বলে চিহ্নিত করে না। আজ যাদের হাতে পদ বা প্রভাব আছে, তাদের দিকে আঙুল তুলে এ আয়াতের লোক বলে দেওয়ার অনুমতিও দেয় না। তাবারীর পাঠ থেকে পাঠক যা নিতে পারেন, তা কেবল নিজের কাছে করা একটি প্রশ্ন: আমার কোনো পদমর্যাদা কি জানা সত্যকে মেনে চলার পথে বাধা হয়ে দাঁড়িয়েছে?"
          }
        ]
      },
      {
        "h": {
          "en": "Deluded About Allah Himself",
          "bn": "খোদ আল্লাহর ব্যাপারে ধোঁকা"
        },
        "p": [
          {
            "en": "Wa la yaghurrannakum bi-llahi al-gharur: and let not the Deceiver delude you about Allah. The second prohibition adds what the first lacked: a doer, al-gharur, and a subject, bi-llah, about Allah. Al-Qurtubi states his preference plainly: as for the meaning of the phrase, the best that has been said about it is what Sa'id ibn Jubayr said. Being deluded about Allah, Sa'id said, is that a person does acts of disobedience and then wishes for forgiveness from Allah.",
            "bn": "ওয়া লা ইয়াগুররান্নাকুম বিল্লাহিল গারূর: আর সেই প্রতারক যেন আল্লাহর ব্যাপারে তোমাদের ধোঁকা না দেয়। প্রথম নিষেধে যা ছিল না, দ্বিতীয়টিতে তা যোগ হয়েছে: একজন কর্তা, আল-গারূর, আর একটি বিষয়, বিল্লাহ, আল্লাহর ব্যাপারে। কোন ব্যাখ্যা তাঁর পছন্দ, কুরতুবী তা খোলাখুলি বলেন: এ বাক্যের অর্থ নিয়ে যত কথা বলা হয়েছে, তার মধ্যে সবচেয়ে সুন্দর কথা সাঈদ ইবন জুবাইরের। সাঈদ বলেছেন, আল্লাহর ব্যাপারে ধোঁকা খাওয়া মানে, মানুষ গুনাহ করে, তারপর আল্লাহর কাছে মাগফিরাতের আকাঙ্ক্ষা করে।"
          },
          {
            "en": "The verb Sa'id uses is yatamanna, to wish: a hope that asks nothing of whoever holds it. Al-Qurtubi's own gloss on the common reading shows whose voice feeds it. Al-gharur is Satan, and the verse means: do not let him delude you with his whisperings that Allah will pass over you because of your merit. At-Tabari describes the same method: let not Satan beguile you about Allah, raising vain hopes in you, promising you lying promises from Allah, and driving you to persist in your disbelief.",
            "bn": "সাঈদ যে ক্রিয়া ব্যবহার করেছেন তা ইয়াতামান্না, মনে মনে কামনা করা। এমন আশা, যা আশাকারীর কাছে কিছুই দাবি করে না। সাধারণ পাঠ নিয়ে কুরতুবীর নিজের ব্যাখ্যায় বোঝা যায়, এই আশায় হাওয়া দেয় কার কণ্ঠ। আল-গারূর হলো শয়তান, আর আয়াতের অর্থ: সে যেন তার ওয়াসওয়াসা দিয়ে তোমাদের এই বলে ধোঁকা না দেয় যে, তোমাদের মর্যাদার খাতিরে আল্লাহ তোমাদের ছাড় দিয়ে দেবেন। তাবারীও একই কৌশলের কথা বলেন: শয়তান যেন আল্লাহর ব্যাপারে তোমাদের প্রতারিত না করে। সে তোমাদের মনে মিথ্যা আশা জাগায়, আল্লাহর নাম করে মিথ্যা প্রতিশ্রুতি দেয়, আর কুফরিতে অটল থাকতে তোমাদের ঠেলে দেয়।"
          },
          {
            "en": "Ibn Kathir's gloss names the cost: let not Satan tempt you and turn you away from following Allah's messengers and affirming His words, for he is gharrar, kadhdhab, affak: a deceiver, a liar, a fabricator. Set at-Tabari's phrase beside the opening of the verse and the design shows. Allah's promise is haqq, true; Satan's, in at-Tabari's words, are lying promises from Allah. The verse sets a single true promise against counterfeit ones and asks the hearer to tell them apart.",
            "bn": "ইবন কাসীরের ব্যাখ্যা এই ধোঁকার মাশুল বলে দেয়: শয়তান যেন তোমাদের ফিতনায় না ফেলে, আল্লাহর রাসূলদের অনুসরণ আর তাঁর বাণীকে সত্য বলে মানা থেকে তোমাদের ফিরিয়ে না দেয়। কারণ সে গাররার, কাযযাব, আফফাক: ধোঁকাবাজ, মিথ্যুক, মিথ্যা রচনাকারী। তাবারীর কথাটা আয়াতের শুরুর পাশে রাখলে নকশাটা চোখে পড়ে। আল্লাহর ওয়াদা হাক্ক, সত্য। আর শয়তানের ওয়াদা, তাবারীর ভাষায়, আল্লাহর নাম করে দেওয়া মিথ্যা প্রতিশ্রুতি। আয়াতটি একটিমাত্র সত্য ওয়াদাকে দাঁড় করায় জাল ওয়াদাগুলোর মুখোমুখি, আর শ্রোতাকে বলে দুটোকে আলাদা করে চিনতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Gharur With Either Vowel",
          "bn": "যবরে গারূর, পেশে গুরূর"
        },
        "p": [
          {
            "en": "Who is al-gharur? Ma'arif al-Qur'an explains the form: an emphatic adjective for someone who deceives a great deal, which it renders big deceiver. That he is Satan is recorded from Ibn 'Abbas (RA), as set out under 35:6. Al-Qurtubi cites the lexicographers Ibn as-Sikkit and Abu Hatim for the same, and Ibn Kathir relates through Malik that Zayd ibn Aslam said: it is Satan. The common reading, al-Qurtubi notes, puts a fatha on the first letter, and with the fatha it is Satan.",
            "bn": "আল-গারূর কে? মাআরিফুল কুরআন শব্দের গঠন ব্যাখ্যা করে: এটি আতিশয্যবোধক বিশেষণ, যে খুব বেশি ধোঁকা দেয় তার জন্য, তাই অনুবাদে 'বড় প্রতারক'। সে যে শয়তান, তা ইবন আব্বাস (রাঃ) থেকে বর্ণিত, আর ৩৫:৬ আয়াতের আলোচনায় তা এসেছে। কুরতুবী অভিধানবিদ ইবনুস সিক্কীত ও আবু হাতিমের নাম নেন, তাঁরাও একই কথা বলেন। আর ইবন কাসীর মালিকের সূত্রে যায়দ ইবন আসলামের কথা আনেন: সে শয়তান। কুরতুবী জানান, সাধারণ পাঠে প্রথম অক্ষরে যবর, আর যবরসহ এর অর্থ শয়তান।"
          },
          {
            "en": "A few readers vowelled it differently. Al-Qurtubi names Abu Haywa, Abu as-Sammal al-'Adawi and Muhammad ibn as-Samayqa', who read al-ghurur, with a damma, meaning falsehood, al-batil: let not falsehood delude you about Allah. Ibn as-Sikkit defines ghurur with the damma as whatever of the world's goods a person is deluded by. The grammarians al-Qurtubi cites differ over whether that form is a plural or a verbal noun. On the damma reading the second deceiver is a thing rather than a person, and the verse's two cautions draw close together.",
            "bn": "কয়েকজন কারী শব্দটি ভিন্ন স্বরে পড়েছেন। কুরতুবী নাম নেন আবু হাইওয়া, আবুস সাম্মাল আল-আদাভী আর মুহাম্মাদ ইবনুস সামাইকা'র। তাঁরা পড়েছেন পেশসহ আল-গুরূর, যার অর্থ বাতিল, অর্থাৎ অসত্য: অসত্য যেন আল্লাহর ব্যাপারে তোমাদের ধোঁকা না দেয়। ইবনুস সিক্কীতের সংজ্ঞায় পেশসহ গুরূর হলো দুনিয়ার সেই সব সামগ্রী, যা দেখে মানুষ ধোঁকা খায়। কুরতুবী যে ব্যাকরণবিদদের উদ্ধৃত করেন, তাঁদের মতভেদ এ নিয়ে যে রূপটি বহুবচন, নাকি ক্রিয়াবাচক বিশেষ্য। পেশের পাঠে দ্বিতীয় প্রতারক আর কোনো ব্যক্তি নয়, একটা বস্তু। তখন আয়াতের দুটি সতর্কবাণী একে অপরের খুব কাছে চলে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Told Again on the Day",
          "bn": "সেদিন বলা হবে অতীতকালে"
        },
        "p": [
          {
            "en": "Ibn Kathir notes that this verse is like the one at the end of Surah Luqman, 31:33, where the same two prohibitions occur. Beside Zayd ibn Aslam's gloss he sets 57:13 and 57:14, the words the believers will say to the hypocrites on the Day of Resurrection, which end: wa gharrakum bi-llahi al-gharur, and the Deceiver deluded you about Allah. What stands here as a warning is told there as something already done, to people for whom the warning came too late.",
            "bn": "ইবন কাসীর বলেন, এ আয়াত সূরা লুকমানের শেষ দিকের আয়াতটির মতো, ৩১:৩৩, যেখানে একই দুটি নিষেধ আছে। আর যায়দ ইবন আসলামের ব্যাখ্যার পাশে তিনি রাখেন ৫৭:১৩ ও ৫৭:১৪, কিয়ামতের দিন মুমিনরা মুনাফিকদের যা বলবে। সে কথার শেষ অংশ: ওয়া গাররাকুম বিল্লাহিল গারূর, আর সেই প্রতারক আল্লাহর ব্যাপারে তোমাদের ধোঁকা দিয়েছিল। এখানে যা সতর্কবাণী, সেখানে তা ঘটে যাওয়া ঘটনা। আর তা বলা হবে এমন লোকদের, যাদের কাছে সতর্কবাণীর সময় পেরিয়ে গেছে।"
          },
          {
            "en": "None of the commentaries read for this verse attaches a hadith to it; what they bring are the words of earlier authorities and the verses that echo it. Nor does the surah leave the Deceiver unexplained for long: the next verse, 35:6, says what he is and what to do about him. Read as a whole, 35:5 sets one true promise against two pulls, the world that keeps a person busy and the voice that makes wishing pass for hope. Its remedy is the word at-Tabari and as-Sa'di share: hasten.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করে না। সেগুলো আনে পূর্বসূরিদের কথা আর এর প্রতিধ্বনি তোলা আয়াতগুলো। প্রতারককে সূরাটি বেশিক্ষণ অব্যাখ্যাত রাখে না: পরের আয়াত, ৩৫:৬, জানিয়ে দেয় সে কে আর তার সঙ্গে কী করতে হবে। পুরোটা মিলিয়ে পড়লে ৩৫:৫ একটি সত্য ওয়াদাকে দাঁড় করায় দুটি টানের মুখোমুখি। একদিকে দুনিয়া, যা মানুষকে ব্যস্ত রাখে, অন্যদিকে সেই কণ্ঠ, যা নিছক কামনাকে আশা বলে চালিয়ে দেয়। প্রতিকার সেই শব্দটিই, যাতে তাবারী আর সা'দী একমত: তাড়াতাড়ি করো।"
          }
        ]
      }
    ]
  },
  "35:6": {
    "sections": [
      {
        "h": {
          "en": "The Deceiver Given a Name",
          "bn": "প্রতারকের নাম প্রকাশ"
        },
        "p": [
          {
            "en": "In 35:5 the surah turns to all people: O mankind, the promise of Allah is true, so let not the life of this world delude you, and let not al-gharur, the Deceiver, delude you about Allah. Ibn Kathir's English abridgement records from Ibn 'Abbas (RA) that the Deceiver is Satan. As-Sa'di opens his comment on 35:6 by joining the two verses into a single sentence: al-gharur, who is Satan, who is your enemy in reality. The verse before warned against a deceiver; this verse says what he is.",
            "bn": "৩৫:৫ আয়াতে সূরাটি সব মানুষকে ডেকে বলে: হে মানুষ, আল্লাহর ওয়াদা সত্য। কাজেই দুনিয়ার জীবন যেন তোমাদের ধোঁকায় না ফেলে, আর সেই আল-গারূর, মহাপ্রতারক, যেন আল্লাহর ব্যাপারে তোমাদের প্রতারিত না করে। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণ ইবন আব্বাস (রাঃ) থেকে জানায়, এই প্রতারক হলো শয়তান। সা'দী ৩৫:৬ আয়াতের ব্যাখ্যা শুরু করেন দুই আয়াতকে একটিমাত্র বাক্যে জুড়ে: আল-গারূর, যে হলো শয়তান, যে বাস্তবেই তোমাদের শত্রু। আগের আয়াত এক প্রতারক সম্পর্কে সাবধান করেছিল। এ আয়াত বলে দেয়, সে আসলে কে।"
          },
          {
            "en": "At-Tabari makes the same link from the other side. The Satan of this verse, he writes, is the one whose deluding of you about Allah I forbade you to be taken in by, O people. Ma'arif al-Qur'an, on 35:5, cites al-Qurtubi for what that delusion looks like: Satan shows a person his evil deeds as good until he goes on sinning while thinking himself accepted by Allah and safe from punishment. The Muyassar reads the pair as one: do not let Satan deceive you, for he is an enemy to the children of Adam.",
            "bn": "তাবারী একই যোগসূত্র টানেন উল্টো দিক থেকে। তাঁর ভাষায়, এ আয়াতের শয়তান সে-ই, হে মানুষ, আল্লাহর ব্যাপারে যার ধোঁকায় পড়তে আমি তোমাদের নিষেধ করেছি। মাআরিফুল কুরআন ৩৫:৫ আয়াতের আলোচনায় কুরতুবীর বরাতে দেখায়, সেই ধোঁকা দেখতে কেমন। শয়তান মানুষের মন্দ আমলকে সুন্দর করে দেখায়। একসময় মানুষটা গুনাহ করেই চলে, আর ভাবে সে আল্লাহর কাছে কবুল হওয়া লোক, শাস্তি তাকে ছোঁবে না। মুয়াসসার দুই আয়াতকে একসঙ্গে পড়ে: শয়তান যেন তোমাদের ধোঁকা না দেয়, কারণ সে আদম সন্তানের শত্রু।"
          }
        ]
      },
      {
        "h": {
          "en": "Hostility Declared in the Open",
          "bn": "প্রকাশ্যে ঘোষিত শত্রুতা"
        },
        "p": [
          {
            "en": "Ibn Kathir explains the first clause with a short phrase: huwa mubarizun lakum bil-'adawa, he has come out against you openly with enmity. His English abridgement renders it: he has declared his enmity towards you. The response he draws from that is more than equal to it. Be hostile to him with the fiercest hostility, he says, oppose him, and give him the lie in whatever he tempts you with. Then he adds: this is the manifest enemy. An enemy who has announced himself leaves no room for being taken by surprise.",
            "bn": "ইবন কাসীর প্রথম বাক্যাংশটি খুলে বলেন ছোট্ট এক বাক্যে: হুয়া মুবারিযুন লাকুম বিল-আদাওয়া, সে খোলাখুলি শত্রুতা নিয়ে তোমাদের বিরুদ্ধে মাঠে নেমেছে। তাঁর ইংরেজি সংক্ষিপ্ত সংস্করণে কথাটা এমন: সে তোমাদের প্রতি তার শত্রুতা ঘোষণা করেছে। এর জবাব তিনি যা টানেন, তা সমান সমান নয়, তার চেয়েও বেশি। তোমরা তার সঙ্গে সবচেয়ে কঠিন শত্রুতা কর, তার বিরোধিতা কর, আর সে যা দিয়ে তোমাদের ভোলাতে চায়, তাকে মিথ্যা বলে প্রত্যাখ্যান কর। তারপর তিনি যোগ করেন: এই হলো প্রকাশ্য শত্রু। যে শত্রু নিজেকে ঘোষণা করেই এসেছে, তার হাতে আচমকা ধরা পড়ার কোনো অজুহাত থাকে না।"
          },
          {
            "en": "Al-Qurtubi lists the evidence of that enmity. It shows in his expelling your father from Paradise, and in his pledge to lead you astray, which the Qur'an records in his own words: I will surely mislead them and arouse desires in them (4:119), and I will sit in wait for them on Your straight path, then come at them from before them and behind them (7:16, 7:17). Allah told us that Satan is a manifest enemy, al-Qurtubi writes, and related his story to us and what he did to our father Adam, and how he set himself to our enmity and deception before we existed and after.",
            "bn": "কুরতুবী সেই শত্রুতার প্রমাণগুলো সাজিয়ে দেন। তার প্রমাণ হলো, সে তোমাদের পিতাকে জান্নাত থেকে বের করেছে। প্রমাণ তার সেই অঙ্গীকারও, তোমাদের পথভ্রষ্ট করবে বলে। কুরআন তা তুলে রেখেছে তারই মুখের কথায়: আমি অবশ্যই তাদের পথভ্রষ্ট করব, তাদের মনে নানা কামনা জাগিয়ে দেব (৪:১১৯)। আরও বলেছে: আমি তোমার সরল পথে তাদের জন্য ওঁত পেতে বসে থাকব, তারপর তাদের সামনে দিয়ে, পেছন দিয়ে তাদের কাছে আসব (৭:১৬, ৭:১৭)। কুরতুবী লেখেন, আল্লাহ আমাদের জানিয়ে দিয়েছেন শয়তান প্রকাশ্য শত্রু। তার কাহিনি তিনি আমাদের শুনিয়েছেন, আমাদের পিতা আদম (আঃ)-এর সঙ্গে সে যা করেছে তা-ও। আর কীভাবে সে আমাদের অস্তিত্বের আগে থেকে এবং পরেও আমাদের শত্রুতা ও ধোঁকার কাজে নিজেকে নিয়োজিত করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Word, Now a Command",
          "bn": "একই শব্দ, এবার আদেশ হয়ে"
        },
        "p": [
          {
            "en": "The verse says 'aduwwun, an enemy, and then fa-ttakhidhuhu 'aduwwan, so take him as an enemy. The fact comes first and the command repeats it. At-Tabari reads the command as giving Satan a place inside oneself: give him, in your own souls, the standing of an enemy. Al-Qurtubi adds a note on the word. 'Aduww can mean one who shows hostility, and then it takes a dual, a plural and a feminine; or it can name a relation, and then it stays singular in every case, as when Ibrahim (AS) says of the many things his people worshipped, fa-innahum 'aduwwun li, they are an enemy to me (26:77).",
            "bn": "আয়াতটি আগে বলে আদুওউন, শত্রু। তারপর বলে ফাত্তাখিযূহু আদুওয়ান, কাজেই তাকে শত্রু হিসেবে গ্রহণ কর। সত্যটা আগে আসে, আদেশ সেটাকেই আবার উচ্চারণ করে। তাবারী আদেশটাকে পড়েন নিজের ভেতরে শয়তানকে একটা জায়গা দেওয়া হিসেবে: নিজেদের মনে তাকে শত্রুর আসনে বসাও। কুরতুবী শব্দটি নিয়ে একটি টীকা যোগ করেন। আদুও শব্দের অর্থ হতে পারে শত্রুতাকারী। তখন এর দ্বিবচন, বহুবচন, স্ত্রীলিঙ্গ সবই হয়। আবার এটি একটা সম্পর্কের নামও হতে পারে। তখন সব অবস্থায় শব্দটি একবচনেই থাকে। যেমন ইবরাহীম (আঃ) তাঁর কওমের পূজিত বহু জিনিস সম্পর্কে বলেন ফাইন্নাহুম আদুওউন লী, তারা আমার শত্রু (২৬:৭৭)।"
          }
        ]
      },
      {
        "h": {
          "en": "An Enmity Waged by Obeying",
          "bn": "আনুগত্যই যে শত্রুতার অস্ত্র"
        },
        "p": [
          {
            "en": "How does one take Satan as an enemy? At-Tabari brings Qatada's answer with its chain: it is a binding duty on every Muslim to be his enemy, and his enmity is that one opposes him by obedience to Allah. Al-Baghawi gives almost the same words: be hostile to him by obedience to Allah, and do not obey him. Al-Qurtubi: be hostile to him and do not obey him. The Muyassar: take him as an enemy and do not obey him. Four readings arrive at one act, and it is a refusal.",
            "bn": "শয়তানকে শত্রু হিসেবে গ্রহণ করা যায় কীভাবে? তাবারী সনদসহ কাতাদার জবাব এনেছেন: প্রত্যেক মুসলিমের উপর তার সঙ্গে শত্রুতা রাখা অবশ্যকর্তব্য। আর তার সঙ্গে শত্রুতা হলো, আল্লাহর আনুগত্য দিয়ে তার মোকাবিলা করা। বাগাভী প্রায় একই কথা বলেন: আল্লাহর আনুগত্য দিয়ে তার সঙ্গে শত্রুতা কর, আর তার কথা মেনো না। কুরতুবী বলেন: তার সঙ্গে শত্রুতা কর, তার আনুগত্য কোরো না। মুয়াসসার বলে: তাকে শত্রু হিসেবে গ্রহণ কর, তার কথা মেনো না। চারটি ব্যাখ্যা এসে মেলে একটি কাজে, আর সে কাজ হলো প্রত্যাখ্যান।"
          },
          {
            "en": "At-Tabari spells the refusal out. Beware of him through obedience to Allah, he writes, and through treating him as one whose counsel is false, with the same caution you keep towards an enemy whose treachery you fear for yourselves. So do not obey him, and do not follow his footsteps. That last phrase is the Qur'an's own: do not follow the footsteps of Satan; indeed, he is to you a clear enemy (2:168, 2:208). Enmity here is a guard posted, not a feeling nursed.",
            "bn": "তাবারী এই প্রত্যাখ্যানের বিস্তারিত দেন। তিনি লেখেন, আল্লাহর আনুগত্যের মাধ্যমে তার থেকে সাবধান থাক। তাকে এমন একজন বলে জানো, যার পরামর্শ ভেজাল। যে শত্রুর বিশ্বাসঘাতকতায় নিজের ক্ষতির ভয় কর, তার ব্যাপারে যতটা সতর্ক থাক, তার ব্যাপারেও ততটাই থাক। কাজেই তার কথা মেনো না, তার পদাঙ্ক অনুসরণ কোরো না। শেষ কথাটা কুরআনেরই ভাষা: শয়তানের পদাঙ্ক অনুসরণ কোরো না, নিশ্চয়ই সে তোমাদের প্রকাশ্য শত্রু (২:১৬৮, ২:২০৮)। এখানে শত্রুতা মানে মনে পুষে রাখা কোনো অনুভূতি নয়, বরং পাহারায় দাঁড় করানো এক প্রহরী।"
          },
          {
            "en": "Ibn Kathir puts the weight on belief: oppose him and give him the lie in what he tempts you with. In his reading the refusal starts with what a person believes about the enemy's promises. He ends his comment with a supplication that defines the enmity by what it follows. We ask Allah, the Strong, the Mighty, to make us enemies of Satan, and to grant us the following of His Book and of the way of His Messenger. The opposite of obeying the enemy, in that prayer, is following the Book.",
            "bn": "ইবন কাসীর জোর দেন বিশ্বাসের জায়গায়: তার বিরোধিতা কর, আর সে যা দিয়ে তোমাদের ভোলাতে চায়, তাকে মিথ্যা বলে জানো। তাঁর ব্যাখ্যায় প্রত্যাখ্যান শুরু হয় মনের ভেতরে, শত্রুর প্রতিশ্রুতিকে বিশ্বাস না করা দিয়ে। তিনি ব্যাখ্যা শেষ করেন এক দোয়া দিয়ে, যেখানে শত্রুতার পরিচয় মেলে সে কী অনুসরণ করে তা দিয়ে। আমরা মহাশক্তিমান, মহাপরাক্রমশালী আল্লাহর কাছে চাই, তিনি যেন আমাদের শয়তানের শত্রু বানান, আর তাঁর কিতাব ও তাঁর রাসূলের পথ অনুসরণের তাওফীক দেন। সে দোয়ায় শত্রুর আনুগত্যের বিপরীত হলো কিতাবের অনুসরণ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Watch Kept at Every Hour",
          "bn": "প্রতিটি প্রহরে সতর্ক পাহারা"
        },
        "p": [
          {
            "en": "As-Sa'di adds the dimension of time. Take him as an enemy, he writes, means: let his enmity stay on your mind, and do not neglect fighting him at any hour, for he sees you while you do not see him, and he is always lying in wait for you. The picture recalls 7:27, where Satan sees you, he and his tribe, from where you do not see them. An enemy who never sleeps is not answered by a single resolution; he is answered by a watch that keeps being renewed.",
            "bn": "সা'দী এখানে সময়ের মাত্রা যোগ করেন। তিনি লেখেন, তাকে শত্রু হিসেবে গ্রহণ করার মানে: তার শত্রুতার কথা মনে জাগিয়ে রাখো, আর কোনো মুহূর্তেই তার বিরুদ্ধে লড়াইয়ে ঢিল দিয়ো না। কারণ সে তোমাদের দেখে, তোমরা তাকে দেখো না, আর সে সবসময় তোমাদের জন্য ওঁত পেতে আছে। ছবিটা মনে করিয়ে দেয় ৭:২৭ আয়াতকে, যেখানে শয়তান ও তার দলবল তোমাদের দেখে এমন জায়গা থেকে, যেখান থেকে তোমরা তাদের দেখো না। যে শত্রু কখনো ঘুমায় না, একবারের প্রতিজ্ঞায় তার জবাব হয় না। তার জবাব হলো বারবার নতুন করে বসানো পাহারা।"
          },
          {
            "en": "None of the commentaries fetched for 35:6 attaches a hadith to the verse. A general narration in al-Bukhari (2035) shows the same watchfulness in practice. Safiyya (RA), the Prophet's wife, visited him in the mosque while he was in i'tikaf in the last ten days of Ramadan. When she rose to go home he walked with her, and at the mosque gate two men of the Ansar passed and greeted him. He told them she was Safiyya bint Huyayy; they said Subhan Allah, and it weighed on them.",
            "bn": "৩৫:৬ আয়াতের যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস জুড়ে দেয়নি। তবে বুখারীর (২০৩৫) একটি সাধারণ বর্ণনায় এই সতর্কতার বাস্তব ছবি পাওয়া যায়। নবী ﷺ রমযানের শেষ দশটি দিনে মসজিদে ই'তিকাফে ছিলেন। তাঁর স্ত্রী সাফিয়্যা (রাঃ) সেখানে তাঁর সঙ্গে দেখা করতে যান। বাড়ি ফেরার জন্য উঠলে নবী ﷺ তাঁর সঙ্গে হেঁটে এগিয়ে দেন। মসজিদের দরজার কাছে আনসারের দুজন লোক পাশ দিয়ে যেতে যেতে তাঁকে সালাম দিলেন। তিনি তাঁদের জানালেন, ইনি সাফিয়্যা বিনত হুয়াই। তাঁরা বললেন, সুবহানাল্লাহ, আর ব্যাপারটা তাঁদের কাছে ভারী ঠেকল।"
          },
          {
            "en": "Then he said, in the published English: \"Satan reaches everywhere in the human body as blood reaches in it, (everywhere in one's body). I was afraid lest Satan might insert an evil thought in your minds.\" Al-Bukhari records it in his Sahih, and no commentator here links it to this verse. It is brought only because it shows, in the conduct of the Prophet ﷺ himself, what keeping the enemy in mind can look like: closing a door before a whisper can pass through it, even in the hearts of others.",
            "bn": "তারপর তিনি বললেন: ইন্নাশ শায়তানা ইয়াবলুগু মিনাল ইনসানি মাবলাগাদ দাম। শয়তান মানুষের ভেতরে ততদূর পৌঁছে যায়, যতদূর রক্ত পৌঁছায়। আমার ভয় হলো, সে তোমাদের অন্তরে কোনো কিছু ঢেলে দিতে পারে। বুখারী তাঁর সহীহ গ্রন্থে এটি বর্ণনা করেছেন, আর এখানে কোনো মুফাসসির একে এ আয়াতের সঙ্গে যুক্ত করেননি। এটি আনা হলো কেবল একটি কারণে: শত্রুকে মনে রাখা বাস্তবে কেমন হতে পারে, তা নবী ﷺ-এর নিজের আচরণে দেখা যায়। কুমন্ত্রণা ঢোকার আগেই দরজাটা বন্ধ করে দেওয়া, তা অন্যের অন্তরে হলেও।"
          }
        ]
      },
      {
        "h": {
          "en": "Cursed Aloud, Befriended in Secret",
          "bn": "মুখে অভিশাপ, গোপনে বন্ধুত্ব"
        },
        "p": [
          {
            "en": "Al-Qurtubi does not leave the verse as a description of others. Having listed what Satan did to our father and how he set out against us, he writes: and we, in spite of that, take him as an ally and obey him in what he wants from us, in which lies our ruin. Then he quotes al-Fudayl ibn 'Iyad: O liar, O fabricator, fear Allah, and do not revile Satan in public while you are his friend in secret. The rebuke is aimed at the tongue that curses while the life complies.",
            "bn": "কুরতুবী আয়াতটিকে অন্যদের বর্ণনা হিসেবে রেখে দেন না। শয়তান আমাদের পিতার সঙ্গে কী করেছে, আর কীভাবে আমাদের বিরুদ্ধে নেমেছে, তা গুনিয়ে তিনি লেখেন: আর আমরা এত কিছুর পরও তাকে অভিভাবক বানাই, সে আমাদের কাছে যা চায় তাতে তার কথা মানি, অথচ তাতেই আমাদের ধ্বংস। তারপর তিনি ফুদাইল ইবন ইয়াদের কথা আনেন: হে মিথ্যুক, হে অপবাদকারী, আল্লাহকে ভয় কর। প্রকাশ্যে শয়তানকে গালি দিয়ো না, অথচ গোপনে তুমিই তার বন্ধু। ভর্ৎসনাটা সেই জিভের দিকে, যে অভিশাপ দেয়, অথচ জীবন তার কথামতোই চলে।"
          },
          {
            "en": "He adds the wonder of Ibn as-Sammak: how strange is the one who disobeys the Benefactor after knowing His kindness, and obeys the accursed after knowing his enmity! Ibn Kathir sets 35:6 beside 18:50, where the same reversal is put as a question: will you then take him and his descendants as allies other than Me, while they are enemies to you? Wretched it is for the wrongdoers as an exchange. Both voices turn on one gap, between knowing who the enemy is and still choosing his company.",
            "bn": "কুরতুবী সঙ্গে আনেন ইবনুস সাম্মাকের বিস্ময়: কী আশ্চর্য সেই মানুষ, যে অনুগ্রহকারীর অনুগ্রহ চিনেও তাঁর নাফরমানি করে, আর অভিশপ্তের শত্রুতা চিনেও তার আনুগত্য করে! ইবন কাসীর ৩৫:৬ আয়াতকে রাখেন ১৮:৫০ আয়াতের পাশে, যেখানে একই উল্টো আচরণ প্রশ্নের আকারে এসেছে: তোমরা কি আমাকে ছেড়ে তাকে আর তার বংশধরদের অভিভাবক বানাবে, অথচ তারা তোমাদের শত্রু? জালিমদের জন্য এ বদল কতই না নিকৃষ্ট! দুই কণ্ঠই ঘোরে একই ফাঁক ঘিরে। শত্রু কে তা জানা, তবু তারই সঙ্গ বেছে নেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Membership by Answering His Call",
          "bn": "ডাকে সাড়া দিলেই দলভুক্ত"
        },
        "p": [
          {
            "en": "Innama yad'u hizbahu: he only invites his party. Every gloss of hizb defines it by following. At-Tabari: his partisans and whoever obeys him, whom he calls to obey him, to accept from him and to disbelieve in Allah. Qatada, in at-Tabari: his party are his allies. Al-Qurtubi: his adherents. Al-Baghawi: his adherents and his allies. The Muyassar: his followers, whom he calls to misguidance. None of them names a tribe, a nation or a sect. The party is whoever answers the call.",
            "bn": "ইন্নামা ইয়াদঊ হিযবাহু: সে কেবল তার দলকে ডাকে। হিযব শব্দের প্রতিটি ব্যাখ্যা দলটিকে চেনায় অনুসরণ দিয়ে। তাবারী বলেন: তার অনুসারী গোষ্ঠী আর যে-ই তার আনুগত্য করে। সে তাদের ডাকে তার কথা মানতে, তার কাছ থেকে গ্রহণ করতে, আর আল্লাহর সঙ্গে কুফরি করতে। তাবারীর বর্ণনায় কাতাদা বলেন: তার দল মানে তার বন্ধুরা। কুরতুবী বলেন: তার অনুগামীরা। বাগাভী বলেন: তার অনুগামী ও বন্ধুরা। মুয়াসসার বলে: তার অনুসারীরা, যাদের সে গোমরাহির দিকে ডাকে। এঁদের কেউই কোনো গোত্র, জাতি বা দলের নাম নেননি। দল মানে সে-ই, যে তার ডাকে সাড়া দেয়।"
          },
          {
            "en": "Ibn Zayd, also in at-Tabari, says these are his party from among humankind, and defines the word: the party are those in his charge, whom he takes as allies and who take him as their ally. Then Ibn Zayd recited 7:196: my protector is Allah, who sent down the Book, and He takes the righteous under His protection. The recitation sets one guardianship against another. The Qur'an draws the same line in 58:19 and 58:22, where the party of Satan, those he has made forget the remembrance of Allah, stands opposite the party of Allah.",
            "bn": "তাবারীর বর্ণনায় ইবন যায়দও বলেন, এরা মানুষের মধ্য থেকে তার দল। তারপর তিনি শব্দটির সংজ্ঞা দেন: দল মানে তার আওতাধীন লোকেরা, যাদের সে বন্ধু বানায়, আর যারা তাকে বন্ধু বানায়। এরপর ইবন যায়দ তিলাওয়াত করেন ৭:১৯৬: আমার অভিভাবক আল্লাহ, যিনি কিতাব নাযিল করেছেন, আর তিনিই সৎকর্মশীলদের অভিভাবকত্ব করেন। তিলাওয়াতটি এক অভিভাবকত্বের মুখোমুখি দাঁড় করায় আরেক অভিভাবকত্বকে। কুরআন একই রেখা টানে ৫৮:১৯ ও ৫৮:২২ আয়াতে। সেখানে শয়তানের দল, যাদের সে আল্লাহর জিকির ভুলিয়ে দিয়েছে, দাঁড়িয়ে আছে আল্লাহর দলের বিপরীতে।"
          },
          {
            "en": "This needs saying plainly. His party names no living group. The verse describes what it describes: a call, and those who answer it, and where the answer leads. It licenses nothing against any living person or community, and gives no reader the right to label a Muslim, a neighbour or any people as the party of Satan. Its address is you, and al-Qurtubi counted himself among those who obey the enemy. The warning is meant to be heard first by the one reading it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। তার দল বলতে আজকের কোনো জীবিত গোষ্ঠী বোঝানো হয়নি। আয়াতটি যা বর্ণনা করে, তা-ই বর্ণনা করে: একটা ডাক, তাতে সাড়া দেওয়া লোকেরা, আর সে সাড়া কোথায় নিয়ে যায়। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কোনো মুসলিম, কোনো প্রতিবেশী বা কোনো জাতিকে শয়তানের দল বলে দাগিয়ে দেওয়ার অধিকারও কোনো পাঠককে দেয় না। আয়াতের সম্বোধন আপনার দিকে। আর কুরতুবী নিজেকেও গুনেছেন শত্রুর কথা মানা লোকদের মধ্যে। সতর্কবাণীটা তাই সবার আগে শোনার কথা যে পড়ছে, তারই।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Every Invitation Ends",
          "bn": "প্রতিটি ডাকের শেষ ঠিকানা"
        },
        "p": [
          {
            "en": "Innama narrows the call to a single purpose; al-Qurtubi notes that its ma holds inna back from governing, so a verb can follow it. Li-yakunu min ashab as-sa'ir: that they may be among the companions of the Blaze. At-Tabari explains them as those who abide forever in the fire of Jahannam that blazes upon its people. As-Sa'di calls this his goal and his aim with whoever follows him: that he be humiliated to the utmost by severe punishment. Ibn Kathir: he only means to misguide you until you enter the Blaze with him.",
            "bn": "ইন্নামা ডাকটিকে একটিমাত্র উদ্দেশ্যে বেঁধে দেয়। কুরতুবী জানান, এর মা ইন্নাকে কাজ করতে দেয় না, তাই এর পরে ক্রিয়া আসতে পারে। লিয়াকূনূ মিন আসহাবিস সাঈর: যাতে তারা জ্বলন্ত আগুনের সঙ্গী হয়। তাবারীর ব্যাখ্যায় এরা জাহান্নামের সেই আগুনে চিরকাল থাকবে, যা তার বাসিন্দাদের উপর দাউ দাউ করে জ্বলে। সা'দী বলেন, যে তাকে অনুসরণ করে, তাকে নিয়ে শয়তানের লক্ষ্য ও উদ্দেশ্য এটাই: কঠিন শাস্তি দিয়ে তাকে চরম লাঞ্ছিত করা। ইবন কাসীর বলেন: সে কেবল তোমাদের পথভ্রষ্ট করতে চায়, যাতে তোমরা তার সঙ্গে জ্বলন্ত আগুনে ঢোকো।"
          },
          {
            "en": "Qatada closes his gloss with the words: to drive them to the Fire, and this is his enmity. Al-Qurtubi ends his comment on the same words, this is his enmity. The enemy is known by where he leads. Al-Baghawi then turns to the next verse: Allah goes on to explain the state of those who agree with him and those who oppose him. In 35:7 the deniers have a severe punishment, and those who believe and do righteous deeds have forgiveness and a great reward. The invitation has a known end, and so does refusing it.",
            "bn": "কাতাদা তাঁর ব্যাখ্যা শেষ করেন এ কথায়: তাদের আগুনের দিকে তাড়িয়ে নেওয়া, এটাই তার শত্রুতা। কুরতুবীও তাঁর আলোচনা থামান ঠিক এ কথাতেই: এটাই তার শত্রুতা। শত্রুকে চেনা যায় সে কোথায় নিয়ে যায় তা দেখে। এরপর বাগাভী পরের আয়াতের দিকে যান: আল্লাহ এবার বলে দেন, যারা তার সঙ্গে মেলে আর যারা তার বিরোধিতা করে, তাদের পরিণতি কী। ৩৫:৭ আয়াতে অস্বীকারকারীদের জন্য কঠিন শাস্তি, আর যারা ঈমান আনে ও সৎকাজ করে, তাদের জন্য মাগফিরাত ও মহাপুরস্কার। ডাকটির শেষ ঠিকানা জানা, তাকে ফিরিয়ে দেওয়ার শেষ ঠিকানাও জানা।"
          }
        ]
      }
    ]
  },
  "35:8": {
    "sections": [
      {
        "h": {
          "en": "The Half Left Unspoken",
          "bn": "যে অর্ধেক মুখে আনা হয়নি"
        },
        "p": [
          {
            "en": "A-fa-man zuyyina lahu su'u 'amalihi fa-ra'ahu hasanan: is then a man to whom the evil of his deed has been made fair, so that he sees it as good...? The question stops there. No second person is set beside him and no verdict is given. The verse goes straight on: Allah leaves astray whom He wills and guides whom He wills, so let not your soul go out over them in regrets; Allah knows well what they do. In twenty-five Arabic words it passes from a deceived man to a grieving Prophet ﷺ.",
            "bn": "আফামান যুয়্যিনা লাহু সূউ আমালিহি ফারাআহু হাসানা: যার মন্দ কাজ তার কাছে সুন্দর করে দেওয়া হয়েছে, ফলে সে তা ভালোই দেখে, সে কি...? প্রশ্নটা ওখানেই থেমে যায়। তার পাশে দ্বিতীয় কাউকে দাঁড় করানো হয় না, কোনো রায়ও শোনানো হয় না। আয়াত সোজা এগিয়ে যায়: আল্লাহ যাকে চান পথহারা রাখেন, যাকে চান পথ দেখান। তাই তাদের জন্য আফসোসে আপনার প্রাণ যেন বেরিয়ে না যায়। তারা যা করে, আল্লাহ তা ভালো করেই জানেন। পঁচিশটি আরবি শব্দে কথা চলে আসে এক প্রতারিত মানুষ থেকে এক ব্যথিত নবীর ﷺ কাছে।"
          },
          {
            "en": "The verses before have prepared both figures. In 35:4 the Prophet ﷺ is told that messengers before him were also called liars. In 35:6 Satan is an enemy who invites his party to the Blaze, and 35:7 sets a severe punishment beside forgiveness and a great reward. Then comes this question. Al-Qurtubi describes the gap in terms of grammar: man, whoever, is the subject of the sentence, and its predicate has been left out. The listener has to supply it.",
            "bn": "আগের আয়াতগুলোতেই এই দুজনের জন্য জায়গা তৈরি হয়ে আছে। ৩৫:৪ আয়াতে নবী ﷺ-কে বলা হয়, তাঁর আগের রাসূলদেরও মিথ্যাবাদী বলা হয়েছিল। ৩৫:৬ আয়াতে শয়তানকে শত্রু বলে চিনিয়ে দেওয়া হয়, যে তার দলকে জ্বলন্ত আগুনের দিকে ডাকে। ৩৫:৭ আয়াতে কঠিন শাস্তির পাশে রাখা হয় ক্ষমা আর বড় প্রতিদান। তারপরই আসে এই অসমাপ্ত প্রশ্ন। কুরতুবী ফাঁকটা ব্যাকরণ দিয়ে বোঝান: 'মান', অর্থাৎ 'যে', এ বাক্যের উদ্দেশ্য, আর তার বিধেয় উহ্য রাখা হয়েছে। সেটুকু শ্রোতাকেই বসিয়ে নিতে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Ways to Finish It",
          "bn": "শেষ করার চার রকম পথ"
        },
        "p": [
          {
            "en": "One way takes the missing words from the end of the verse. Al-Qurtubi gives it from al-Kisa'i: is it over the one whose evil deed was made fair to him, so that he saw it as good, that your soul has gone out in regrets? The clue is the later clause, let not your soul go out over them in regrets. Al-Kisa'i called this a rare turn of Arabic that few people know. An-Nahhas judged it the best thing said about the verse, because it points to the evidence for what was dropped.",
            "bn": "একটা পথ বাদ পড়া কথাটা নেয় আয়াতের শেষ দিক থেকে। কুরতুবী তা কিসাঈর বরাতে আনেন: যার মন্দ কাজ তার কাছে সুন্দর করে দেওয়া হয়েছে আর সে তা ভালো দেখেছে, তার জন্যই কি আফসোসে আপনার প্রাণ বেরিয়ে যাচ্ছে? সূত্রটা পরের বাক্যে: তাদের জন্য আফসোসে আপনার প্রাণ যেন বেরিয়ে না যায়। কিসাঈ বলেছেন, আরবির এ এক বিরল ভঙ্গি, অল্প লোকেই তা জানে। নাহহাসের মতে এ আয়াত নিয়ে যা বলা হয়েছে তার মধ্যে এটাই সবচেয়ে সুন্দর, কারণ যা উহ্য আছে তার প্রমাণটাও এতে দেখিয়ে দেওয়া হয়।"
          },
          {
            "en": "At-Tabari reads it the same way. The words your soul has gone out over them in regrets were left out, he says, because the later clause is enough to show them. He adds that the sentence about Allah leaving astray and guiding stands where the answer would stand, though the answer itself is the part left unsaid. On this reading the question is put to the Prophet ﷺ about his own sorrow: is this the man you are wearing yourself out over?",
            "bn": "তাবারীও এভাবেই পড়েন। তিনি বলেন, 'তাদের জন্য আফসোসে আপনার প্রাণ বেরিয়ে গেছে' কথাটা বলা হয়নি, কারণ পরের বাক্যই তা বুঝিয়ে দেয়। তিনি আরও বলেন, আল্লাহর পথহারা রাখা আর পথ দেখানোর বাক্যটি বসেছে জবাবের জায়গায়, তবে আসল জবাব সেই না-বলা অংশটুকুই। এভাবে পড়লে প্রশ্নটা নবী ﷺ-কে করা হচ্ছে তাঁর নিজের দুঃখ নিয়ে: এই লোকটার জন্যই কি আপনি নিজেকে নিঃশেষ করে ফেলছেন?"
          },
          {
            "en": "A second way takes the missing words from the middle. Al-Baghawi gives it first: is he, seeing falsehood as truth, like a man Allah has guided, who sees truth as truth and falsehood as falsehood? The Muyassar completes the verse in this way too, and as-Sa'di asks whether the two are equal. Al-Qurtubi records the reading and names its clue: Allah leaves astray whom He wills and guides whom He wills. Now the question is a comparison, as in 47:14, where both halves are spoken.",
            "bn": "দ্বিতীয় পথ বাদ পড়া কথাটা নেয় আয়াতের মাঝখান থেকে। বাগাভী এটাই আগে আনেন: যে মিথ্যাকে সত্য দেখে, সে কি তার মতো, যাকে আল্লাহ পথ দেখিয়েছেন আর যে সত্যকে সত্য ও মিথ্যাকে মিথ্যা দেখে? মুয়াসসারও আয়াতটি এভাবেই পূর্ণ করে। সা'দী জিজ্ঞেস করেন, এ আর সে কি সমান? কুরতুবীও এ পাঠ উল্লেখ করে সূত্রটা ধরিয়ে দেন: আল্লাহ যাকে চান পথহারা রাখেন, যাকে চান পথ দেখান। তখন প্রশ্নটা হয়ে যায় তুলনা, যেমন ৪৭:১৪ আয়াতে, যেখানে দুই অর্ধেকই মুখে বলা আছে।"
          },
          {
            "en": "Two more voices join them. Ibn Kathir hears the question as: if Allah has left such a man astray, have you any means of helping him? You have none. Al-Husayn ibn al-Fadl, quoted by al-Qurtubi and al-Baghawi, puts the clauses in another order: a man's evil was made fair to him, so let not your soul go out over such people, for Allah leaves astray whom He wills and guides whom He wills. The four are set down here without a choice between them.",
            "bn": "আরও দুটি কণ্ঠ এখানে যোগ দেয়। ইবন কাসীরের কানে প্রশ্নটা এমন: আল্লাহ যদি এমন কাউকে পথহারা রাখেন, তার জন্য আপনার কি কোনো উপায় আছে? কোনো উপায় নেই। আর হুসাইন ইবনুল ফাদল, যাঁর কথা কুরতুবী ও বাগাভী দুজনেই এনেছেন, বাক্যগুলোর ক্রম বদলে বোঝেন: যার মন্দ কাজ তার কাছে সুন্দর করা হয়েছে, এমন লোকদের জন্য আফসোসে আপনার প্রাণ যেন বেরিয়ে না যায়, কারণ আল্লাহ যাকে চান পথহারা রাখেন, যাকে চান পথ দেখান। চারটি পাঠই এখানে রাখা হলো, কোনোটি বেছে নেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Eye Is Deceived",
          "bn": "চোখ যখন ধোঁকা খায়"
        },
        "p": [
          {
            "en": "Zuyyina is passive, and the verse leaves the one who adorns unnamed. At-Tabari, as-Sa'di and the Muyassar all name Satan, and at-Tabari brings the same from Qatada and al-Hasan. Al-Baghawi says how it is done: by whispering. The reflection on 47:14 sets out the other answers commentators have given there. As for the deeds, at-Tabari lists disobedience to Allah, disbelief in Him, and the worship of gods and idols besides Him.",
            "bn": "যুয়্যিনা ক্রিয়াটি কর্মবাচ্যে, কে সুন্দর করে দিল আয়াত তার নাম নেয় না। তাবারী, সা'দী ও মুয়াসসার তিনজনই শয়তানের নাম বলেন, আর তাবারী একই কথা আনেন কাতাদা ও হাসান থেকে। কীভাবে করে, তা বলেন বাগাভী: ওয়াসওয়াসা দিয়ে। এ প্রশ্নে তাফসীরকারদের আরও কয়েকটি উত্তর সাজানো আছে ৪৭:১৪ আয়াতের আলোচনায়। আর কাজগুলো কী? তাবারী গোনেন আল্লাহর নাফরমানি, তাঁকে অস্বীকার করা, আর তাঁকে ছেড়ে নানা উপাস্য ও মূর্তির ইবাদত।"
          },
          {
            "en": "What changes is the man's sight. At-Tabari says he reckoned the evil of it good and supposed its ugliness beautiful. Al-Qurtubi records two glosses on hasanan: right, and beautiful. Ibn Kathir says such people do evil deeds while believing and feeling that they are doing well, and as-Sa'di that such a man sees truth as falsehood and falsehood as truth. Yet the verse itself never changes its word. The deed is still su', evil, in the same sentence that tells us how good it looks to him.",
            "bn": "বদলে যায় মানুষটার দেখা। তাবারী বলেন, সে এর মন্দকে ভালো ধরে নিয়েছে, এর কদর্যতাকে সুন্দর ভেবেছে। হাসানা শব্দের দুটি অর্থ কুরতুবী উল্লেখ করেন: সঠিক, আর সুন্দর। ইবন কাসীর বলেন, এরা মন্দ কাজ করে, অথচ বিশ্বাস করে আর অনুভবও করে যে ভালোই করছে। সা'দীর ভাষায়, এমন মানুষ সত্যকে দেখে মিথ্যা, আর মিথ্যাকে সত্য। অথচ আয়াত নিজের শব্দ বদলায় না। যে বাক্যে জানানো হয় কাজটা তার চোখে কত ভালো, সে বাক্যেই কাজটার নাম সূ', মন্দ।"
          },
          {
            "en": "This is what makes the state so hard to leave. Someone who knows he is doing wrong still has a reason to stop; someone who sees his wrong as good has lost it. Believers are not safe from it either. In al-Bukhari (6492) Anas (RA) tells people of a later day that deeds they thought slight had been counted ruinous in the Prophet's ﷺ lifetime. No commentary read here ties his words to this verse; they are given under 2:12.",
            "bn": "এ অবস্থা থেকে বেরোনো এ কারণেই এত কঠিন। যে জানে সে অন্যায় করছে, তার থামার একটা কারণ তখনো থাকে। যে নিজের অন্যায়কে ভালো দেখে, সে কারণটুকুও হারিয়েছে। মুমিনরাও এ থেকে নিজেদের নিরাপদ ভাবতে পারেন না। বুখারীতে (৬৪৯২) আনাস (রাঃ) পরের যুগের মানুষদের বলেন, যেসব কাজ তারা সামান্য ভাবে, নবীর ﷺ যুগে সেগুলোকেই সর্বনাশা গোনা হতো। এখানে পড়া কোনো তাফসীর তাঁর কথাটিকে এ আয়াতের সঙ্গে জোড়েনি। কথাটি আছে ২:১২ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Faces Put to the Verse",
          "bn": "আয়াতে যাদের মুখ বসানো হয়েছে"
        },
        "p": [
          {
            "en": "Who was this man? Ibn 'Abbas (RA), in al-Baghawi, says the verse came down about Abu Jahl and the idolaters of Makkah. Al-Kalbi, in al-Qurtubi, says the disbelievers of Quraysh, and other individual opponents are named as well. Ma'arif al-Qur'an relays a report linking the verse to a supplication of the Prophet ﷺ that mentioned 'Umar (RA) and Abu Jahl. At-Tirmidhi records a supplication on that subject (3681) with a grading that includes the word gharib, so it is only mentioned here.",
            "bn": "কে এই মানুষ? বাগাভীর বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, আয়াতটি নেমেছে আবু জাহল ও মক্কার মুশরিকদের ব্যাপারে। কুরতুবীর বর্ণনায় কালবী বলেন, এরা কুরাইশের কাফেররা। আরও কয়েকজন বিরোধীর নামও এসেছে। মাআরিফুল কুরআন একটি বর্ণনা আনে, যা আয়াতটিকে নবী ﷺ-এর এমন এক দোয়ার সঙ্গে জোড়ে, যাতে উমর (রাঃ) ও আবু জাহলের উল্লেখ ছিল। এ বিষয়ের একটি দোয়া তিরমিযী সংকলন করেছেন (৩৬৮১), তবে তাঁর মন্তব্যে 'গরীব' শব্দটি আছে। তাই এখানে শুধু উল্লেখটুকুই থাকল।"
          },
          {
            "en": "Other answers reach further. Al-Hasan, in al-Qurtubi, says Satan himself is meant, whose evil deed is leading others astray. Sa'id ibn Jubayr, in al-Baghawi, says people of whims and innovations. Some named other religious communities, or a faction among Muslims who bent the meaning of revelation. Al-Qurtubi calls the disbelievers of Quraysh the clearest of the four views he lists, because the Qur'an consoles the Prophet ﷺ over those who refused him in 2:272, 3:176, 18:6 and 26:3, and in this verse's own closing words.",
            "bn": "অন্য উত্তরগুলো আরও দূরে যায়। কুরতুবীর বর্ণনায় হাসান বলেন, এখানে স্বয়ং শয়তানই উদ্দেশ্য, আর তার মন্দ কাজ হলো অন্যকে পথহারা করা। বাগাভীর বর্ণনায় সাঈদ ইবন জুবাইর বলেন, এরা খেয়ালখুশি আর বিদআতের অনুসারী। কেউ বলেছেন অন্য ধর্মের মানুষদের কথা, কেউ মুসলমানদেরই এমন এক দলের কথা, যারা ওহীর অর্থ বিকৃত করেছিল। কুরতুবী চারটি মত গুনে কুরাইশের কাফেরদের মতটিকেই সবচেয়ে স্পষ্ট বলেন। কারণ যারা নবী ﷺ-কে ফিরিয়ে দিয়েছিল, তাদের নিয়ে কুরআন তাঁকে সান্ত্বনা দেয় ২:২৭২, ৩:১৭৬, ১৮:৬ ও ২৬:৩ আয়াতে, আর এ আয়াতের শেষ কথাগুলোতেও।"
          },
          {
            "en": "This needs saying plainly. The verse describes a person whose wrong was made to look good, and the commentators name people of the past. It licenses nothing against any living person or community. No reader has been told that a neighbour, a relative or a rival group is the one meant, and an early commentator's example is not a verdict on anyone alive today. The person described here would not recognise himself in the description. That is reason enough to begin with oneself.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি এমন একজনের বর্ণনা দেয়, যার অন্যায় তার চোখে ভালো করে দেখানো হয়েছে, আর তাফসীরকারেরা যাদের নাম নেন তারা অতীতের মানুষ। জীবিত কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। প্রতিবেশী, আত্মীয় বা বিরোধী কোনো দলই যে এখানে উদ্দেশ্য, কোনো পাঠককে তা জানানো হয়নি। প্রাচীন কোনো তাফসীরকারের দেওয়া উদাহরণ আজকের কারও উপর রায় নয়। এখানে যার কথা বলা হয়েছে, বর্ণনা শুনে সে নিজেকে চিনত না। নিজেকে দিয়ে শুরু করার জন্য এটুকুই যথেষ্ট কারণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Help Given, Help Withheld",
          "bn": "সাহায্য দেওয়া, সাহায্য না দেওয়া"
        },
        "p": [
          {
            "en": "Allah leaves astray whom He wills and guides whom He wills. At-Tabari explains both halves through help. Yakhdhulu: Allah leaves whom He wills without His help towards believing in Him and following and affirming the Prophet ﷺ, and so leaves him astray from the right way. Yuwaffiqu: He grants whom He wills the success to believe, to follow and to accept, and so guides him to the right path. Ibn Kathir says this is by His decree, and that in it He has the conclusive proof and complete knowledge.",
            "bn": "আল্লাহ যাকে চান পথহারা রাখেন, যাকে চান পথ দেখান। তাবারী দুটি অংশই বোঝান সাহায্যের কথা দিয়ে। ইয়াখযুলু: তাঁর উপর ঈমান আনতে, নবী ﷺ-কে মানতে ও সত্য বলে মেনে নিতে আল্লাহ যাকে চান নিজের সাহায্য দেন না, ফলে সে সঠিক পথ থেকে দূরে থেকে যায়। ইউওয়াফফিকু: যাকে চান ঈমান আনার, অনুসরণ করার ও কবুল করার তাওফীক দেন, আর এভাবে তাকে সঠিক পথে নিয়ে আসেন। ইবন কাসীর বলেন, এসব তাঁর তাকদীরেই হয়, আর এতে আছে তাঁর চূড়ান্ত প্রমাণ ও পরিপূর্ণ জ্ঞান।"
          },
          {
            "en": "None of this is offered as an excuse for the man whose deed was made fair. At-Tabari and as-Sa'di both say, on this same verse, that Allah will repay such people for what they do. How His will and a person's choosing meet is not settled in these passages, nor here. Ibn Kathir also relays two narrations on guidance and error from Ibn Abi Hatim and remarks that the second, too, is very gharib, so their wording is left out.",
            "bn": "যার কাজ তার চোখে সুন্দর করে দেওয়া হয়েছে, এসব কথা তার জন্য অজুহাত হিসেবে আসেনি। এ আয়াতেই তাবারী ও সা'দী দুজনে বলেন, এমন মানুষদের কাজের বদলা আল্লাহ দেবেন। তাঁর ইচ্ছা আর মানুষের বেছে নেওয়া কীভাবে মেলে, এ আলোচনাগুলোতে তার মীমাংসা নেই, এখানেও তা করা হলো না। হেদায়েত ও পথভ্রষ্টতা নিয়ে ইবন আবী হাতিমের দুটি বর্ণনাও ইবন কাসীর এখানে আনেন, আর দ্বিতীয়টি নিয়ে মন্তব্য করেন যে এটিও খুবই গরীব। তাই সেগুলোর ভাষা এখানে আনা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Regrets, in the Plural",
          "bn": "আফসোস একটি নয়, অনেক"
        },
        "p": [
          {
            "en": "Fa-la tadhhab nafsuka 'alayhim hasarat. At-Tabari: do not destroy yourself in grief over their straying, their disbelief and their calling you a liar. Al-Baghawi defines hasra as intense grief over something that has slipped away, and the verse puts it in the plural. Ibn Zayd explains it as grief and recites 39:56, where a soul cries, O my regret, over its neglect of Allah. There a person grieves for himself. Here the grief belongs to someone who wanted good for others.",
            "bn": "ফালা তাযহাব নাফসুকা আলাইহিম হাসারাত। তাবারী বলেন: তাদের পথ হারানো, কুফরি আর আপনাকে মিথ্যাবাদী বলার দুঃখে নিজেকে শেষ করে ফেলবেন না। বাগাভী হাসরার অর্থ বলেন, যা হাতছাড়া হয়ে গেছে তার জন্য তীব্র দুঃখ। আয়াতে শব্দটি এসেছে বহুবচনে। ইবন যায়দ এর অর্থ বলেন দুঃখ, আর তিলাওয়াত করেন ৩৯:৫৬, যেখানে আল্লাহর ব্যাপারে নিজের অবহেলার জন্য এক প্রাণ চিৎকার করে ওঠে, হায় আমার আফসোস! সেখানে মানুষ কাঁদে নিজের জন্য। এখানে দুঃখটা এমন একজনের, যিনি অন্যের ভালো চেয়েছিলেন।"
          },
          {
            "en": "Al-Qurtubi looks at how the words fit together. Over them belongs with the going out of the soul, he says, as Arabs say a man perished over someone in love or died over him in grief. Regrets may give the reason: do not let your soul go because of them. Or it may describe the soul's state, as if it had turned wholly into regrets. For that he quotes a line of Jarir on riding animals so worn by travel that nothing was left of them but their chests.",
            "bn": "শব্দগুলো কীভাবে জোড়া লেগেছে, কুরতুবী তা খুঁটিয়ে দেখেন। তিনি বলেন, 'তাদের জন্য' কথাটি প্রাণ বেরিয়ে যাওয়ার সঙ্গেই যুক্ত, যেমন আরবরা বলে, অমুক তার ভালোবাসায় শেষ হয়ে গেল, কিংবা তার শোকে মারা গেল। 'আফসোস' এখানে কারণ হতে পারে: আফসোসের কারণে আপনার প্রাণ যেন চলে না যায়। আবার প্রাণের অবস্থাও হতে পারে, যেন গোটা প্রাণটাই আফসোস হয়ে গেছে। এর নমুনা হিসেবে তিনি জারীরের একটি পঙ্‌ক্তি আনেন। সেখানে সফরে সফরে বাহনগুলো এত ক্ষয়ে গেছে যে বুকের খাঁচা ছাড়া তাদের আর কিছুই বাকি নেই।"
          },
          {
            "en": "One verb is recited in two ways. Most reciters have la tadhhab nafsuka, let not your soul go out. Abu Ja'far of Madinah has la tudhhib nafsaka, do not make your own soul go out. At-Tabari prefers the first for the agreement behind it, and al-Qurtubi says the two meanings are close. He also recalls the word bakhi' of 18:6 and 26:3, and the linguist al-Asma'i, who explained it as though the Prophet ﷺ, out of the strength of his sincere goodwill towards them, were killing himself.",
            "bn": "একটি ক্রিয়া দুভাবে পড়া হয়। অধিকাংশ কারী পড়েন লা তাযহাব নাফসুকা, আপনার প্রাণ যেন বেরিয়ে না যায়। মদীনার আবু জাফর পড়েন লা তুযহিব নাফসাকা, নিজের প্রাণ আপনি বের করে দেবেন না। প্রথমটির পক্ষে কারীদের ঐকমত্য দেখে তাবারী সেটিই পছন্দ করেন। কুরতুবী বলেন, দুটি অর্থ কাছাকাছি। ১৮:৬ ও ২৬:৩ আয়াতের 'বাখি' শব্দটির কথাও তিনি তোলেন। ভাষাবিদ আসমাঈ শব্দটি বুঝিয়েছেন এভাবে: মানুষের জন্য নবী ﷺ-এর আন্তরিক কল্যাণকামনা এত প্রবল যে তিনি যেন নিজেকেই মেরে ফেলছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Yours Is the Telling",
          "bn": "আপনার কাজ পৌঁছে দেওয়া"
        },
        "p": [
          {
            "en": "As-Sa'di divides the work: nothing is upon you but conveying, and nothing of their guidance is upon you. Al-Qurtubi says the same: you want to guide him, but that belongs to Allah, and what belongs to you is to deliver the message. Neither calls the sorrow a fault. How real it was shows in a narration not tied to this verse, in al-Bukhari (3231) and Muslim (1795), where he walks away grieving from people who refused him and still hopes for their descendants. It is told under 6:58.",
            "bn": "সা'দী কাজটা ভাগ করে দেন: আপনার উপর পৌঁছে দেওয়া ছাড়া আর কিছু নেই, তাদের হেদায়েতের কোনো দায় আপনার নয়। কুরতুবীর কথাও তাই: আপনি তাকে পথ দেখাতে চান, কিন্তু সেটা আল্লাহর হাতে। আপনার হাতে আছে বার্তা পৌঁছানো। দুজনের কেউ এ দুঃখকে দোষ বলেননি। দুঃখটা কত সত্যি ছিল, তা দেখা যায় বুখারী (৩২৩১) ও মুসলিমের (১৭৯৫) এক বর্ণনায়, যা এ আয়াতের সঙ্গে যুক্ত নয়। যারা তাঁকে ফিরিয়ে দিয়েছে, তাদের কাছ থেকে তিনি ব্যথা নিয়ে ফিরছেন, তবু আশা রাখছেন তাদের বংশধরদের নিয়ে। ঘটনাটি আছে ৬:৫৮ আয়াতের আলোচনায়।"
          },
          {
            "en": "No commentary read here attaches a sound narration to this verse. A general one shows the work that remains. Al-Bukhari records in his Sahih (3009), from Sahl (RA), that at Khaybar 'Ali (RA) asked whether he should fight until the people there became like the Muslims. The Prophet ﷺ said: \"Go to them patiently and calmly till you enter the land. Then, invite them to Islam, and inform them what is enjoined upon them, for, by Allah, if Allah gives guidance to somebody through you, it is better for you than possessing red camels.\" The guiding is Allah's; the person is the one it comes through.",
            "bn": "এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে সহীহ কোনো হাদীস জোড়েনি। তবে কোন কাজটা বাকি থাকে, একটি সাধারণ হাদীসে তা দেখা যায়। বুখারী তাঁর সহীহ গ্রন্থে (৩০০৯) সাহল (রাঃ) থেকে বর্ণনা করেন, খায়বারে আলী (রাঃ) জিজ্ঞেস করেছিলেন, সেখানকার লোকেরা মুসলমানদের মতো না হওয়া পর্যন্ত তিনি লড়বেন কি না। নবী ﷺ বলেন: \"ধীরস্থিরভাবে এগিয়ে যাও, যতক্ষণ না তাদের এলাকায় পৌঁছাও। তারপর তাদের ইসলামের দিকে ডাকো, আর তাদের উপর যা আবশ্যক তা জানিয়ে দাও। আল্লাহর কসম, তোমার মাধ্যমে আল্লাহ একজন মানুষকে হেদায়েত দিলে তা তোমার জন্য লাল উটের মালিক হওয়ার চেয়েও ভালো\" (আমাদের অনুবাদ)। হেদায়েত দেন আল্লাহ, মানুষ শুধু তার মাধ্যম।"
          }
        ]
      },
      {
        "h": {
          "en": "Misread by Him, Known to Allah",
          "bn": "সে ভুল পড়ে, আল্লাহ ঠিক জানেন"
        },
        "p": [
          {
            "en": "Inna Allaha 'alimun bi-ma yasna'un: Allah knows well what they do. At-Tabari explains that Allah knows the deeds of these people to whom Satan made their evil fair, keeps count of them, and will repay them. The verse began with a man who misread his own deed and ends with the One who misreads nothing. For the Prophet ﷺ this lifts a second weight. Their guidance was not his to produce, and their reckoning is not his to keep.",
            "bn": "ইন্নাল্লাহা আলীমুম বিমা ইয়াসনাঊন: তারা যা করে, আল্লাহ তা ভালো করেই জানেন। তাবারী বোঝান, শয়তান যাদের মন্দ কাজ সুন্দর করে দেখিয়েছে, তাদের কাজ আল্লাহ জানেন, গুনে রাখেন, আর তার বদলা দেবেন। আয়াতের শুরুতে ছিল এমন একজন, যে নিজের কাজটাই ভুল পড়েছে। শেষে আছেন তিনি, যাঁর পড়ায় কোনো ভুল নেই। নবী ﷺ-এর কাঁধ থেকে এতে আরেকটা ভার নামে। তাদের হেদায়েত ঘটানো তাঁর কাজ ছিল না, তাদের হিসাব রাখাও তাঁর কাজ নয়।"
          },
          {
            "en": "Two habits can be taken from this. Towards myself: when a deed pleases me, I can ask what I would say had someone else done it, and ask Allah to show it to me as it is. Towards a person I worry about: speak gently, keep the door open, make du'a, and leave the turning of the heart with Allah. Losing sleep over a child or a friend is no sin. The verse asks only that whoever cares should not be lost as well.",
            "bn": "এখান থেকে দুটি অভ্যাস নেওয়া যায়। নিজের বেলায়: কোনো কাজ যখন আমার ভালো লাগে, ভাবতে পারি, অন্য কেউ এটা করলে আমি কী বলতাম। আর আল্লাহর কাছে চাইতে পারি, কাজটা আসলে যেমন, তেমনই যেন দেখি। যাকে নিয়ে দুশ্চিন্তা, তার বেলায়: নরম করে বলা, দরজা খোলা রাখা, দোয়া করা, আর অন্তর ফেরানোর ভার আল্লাহর কাছে রাখা। সন্তান বা বন্ধুর চিন্তায় ঘুম হারানো কোনো গুনাহ নয়। আয়াতটি শুধু চায়, যে মানুষটা দরদ করে, সে নিজেও যেন হারিয়ে না যায়।"
          }
        ]
      }
    ]
  },
  "35:9": {
    "sections": [
      {
        "h": {
          "en": "Winds Sent, Clouds Raised",
          "bn": "পাঠানো বাতাস, জাগানো মেঘ"
        },
        "p": [
          {
            "en": "Wa-Allahu alladhi arsala ar-riyaha fa-tuthiru sahaban fa-suqnahu ila baladin mayyitin fa-ahyayna bihi al-arda ba'da mawtiha, kadhalika an-nushur: and it is Allah who sends the winds, and they stir up cloud, and We drive it to a dead land and give life by it to the earth after its death. So is the raising. The verse is seventeen Arabic words, a chain of events joined link by link with fa: wind, cloud, a dead land, life. Then a short closing clause names what the whole chain points to.",
            "bn": "ওয়াল্লাহুল্লাযী আরসালার রিয়াহা ফাতুসীরু সাহাবান ফাসুকনাহু ইলা বালাদিম মাইয়িতিন ফাআহইয়াইনা বিহিল আরদা বা'দা মাওতিহা, কাযালিকান নুশূর: আল্লাহই বাতাস পাঠান, তা মেঘ জাগিয়ে তোলে, তারপর আমি সেই মেঘ মরা জনপদের দিকে হাঁকিয়ে নিই এবং তা দিয়ে মাটিকে তার মৃত্যুর পর জীবিত করি। পুনরুত্থানও এমনই। আরবিতে আয়াতটি সতেরো শব্দের। ঘটনাগুলো একটার পর একটা 'ফা' দিয়ে গাঁথা: বাতাস, মেঘ, মরা জনপদ, জীবন। শেষে ছোট্ট একটি বাক্য জানিয়ে দেয়, পুরো শিকলটা কোন দিকে ইশারা করছে।"
          },
          {
            "en": "The verse sits in a stretch of the surah addressed to people at large. In 35:5 Allah's promise is called true, with a warning not to be deluded by the life of this world, and 35:7 sets a severe punishment beside forgiveness and a great reward. Promise and reckoning alike assume that the dead will rise, and here the surah gives that assumption a picture. As-Sa'di opens on this verse by saying that Allah is telling of the perfection of His power and the breadth of His generosity.",
            "bn": "আয়াতটি সূরার এমন এক অংশে, যেখানে সাধারণভাবে সব মানুষকে ডাকা হচ্ছে। ৩৫:৫ আয়াতে আল্লাহর ওয়াদাকে সত্য বলা হয়েছে, সঙ্গে সতর্ক করা হয়েছে যেন দুনিয়ার জীবন কাউকে ধোঁকায় না ফেলে। ৩৫:৭ আয়াতে কঠিন শাস্তির পাশেই রাখা হয়েছে মাগফিরাত আর মহা প্রতিদান। ওয়াদা আর হিসাব, দুটোরই পূর্বশর্ত হলো মৃতরা আবার উঠবে। এখানে সূরা সেই কথাটাকে একটা ছবি দিয়ে দেখায়। সা'দী এ আয়াতের আলোচনা শুরু করেন এই বলে যে, আল্লাহ এখানে নিজের পূর্ণ ক্ষমতা আর দানের প্রশস্ততার খবর দিচ্ছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verb Caught Mid-Motion",
          "bn": "চোখের সামনে চলমান ক্রিয়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi's discussion notes that the verse opens in the third person, Allah who sent, and then says fa-suqnahu, We drove it, and calls this talwin al-khitab, a change in the colouring of the address. He also records a remark of Abu 'Ubayda: since the verse had just said fa-tuthiru sahaban, the expected course would have been fa-tasuquhu, and it drives it, keeping the wind as the subject. Instead it hands the driving of the cloud to the Speaker Himself.",
            "bn": "কুরতুবীর আলোচনায় দেখানো হয়েছে, আয়াতটি শুরু হয় আল্লাহর কথা দূর থেকে উল্লেখ করে: আল্লাহ, যিনি পাঠিয়েছেন। তারপরই বলা হয় ফাসুকনাহু, আমি তাকে হাঁকিয়ে নিলাম। একে বলা হয়েছে তালউইনুল খিতাব, অর্থাৎ সম্বোধনের রং বদলে দেওয়া। আবু উবাইদার একটি মন্তব্যও তিনি তুলে আনেন। আয়াতে যেহেতু আগেই বলা হয়েছে ফাতুসীরু সাহাবান, তাই স্বাভাবিক ধারা হতো ফাতাসূকুহু, অর্থাৎ বাতাসই মেঘটাকে হাঁকিয়ে নেয়। আয়াত বরং মেঘ হাঁকানোর কাজটা সঁপে দিয়েছে বক্তার নিজের হাতে।"
          },
          {
            "en": "Al-Qurtubi then quotes az-Zamakhshari on a second feature. Why does fa-tuthiru come in the present form, when the verbs before and after it are past? His answer: to relate the very state in which the winds stir up the clouds, and to bring before the mind that wondrous picture which points to the Lord's power. Arabs do this, he adds, with an act that is unusual or that matters to the listener. He cites the poet Ta'abbata Sharran, who told in the present tense how he met a ghoul and struck it, so his people would see it happen.",
            "bn": "এরপর কুরতুবী আরেকটি দিক নিয়ে যামাখশারীর কথা উদ্ধৃত করেন। আগের ও পরের ক্রিয়াগুলো অতীত কালের, তবু ফাতুসীরু কেন বর্তমান কালে? তাঁর জবাব: বাতাস যখন মেঘ জাগায়, ঠিক সেই অবস্থাটাকে তুলে ধরতে, আর রবের কুদরতের সাক্ষী সেই অপূর্ব ছবিটা মনের সামনে হাজির করতে। তিনি বলেন, আরবরা এমনটা করে সেই কাজের বেলায়, যাতে বিশেষ কিছু আছে কিংবা যা শ্রোতার কাছে গুরুত্বপূর্ণ। প্রমাণ হিসেবে তিনি কবি তাআব্বাতা শাররানের একটি পঙক্তি আনেন। এক দানোর সঙ্গে দেখা হওয়া আর তাকে আঘাত করার কথা কবি নিজের লোকদের শুনিয়েছিলেন বর্তমান কালে, যাতে তারা যেন ঘটনাটা চোখের সামনে দেখতে পায়।"
          },
          {
            "en": "Az-Zamakhshari reads the change of person the same way. Driving cloud to a dead land and reviving it are among the proofs of an overwhelming power, so the verse says suqna and ahyayna, We drove and We revived, turned from the absent form to one that marks the act more clearly as belonging to Him alone. The listener is shown the wind at work as if it were happening now, and then hears Allah claim the driving and the reviving as His own doing.",
            "bn": "বলার ভঙ্গির এই বদলটাও যামাখশারী একইভাবে ব্যাখ্যা করেন। মরা জনপদের দিকে মেঘ হাঁকিয়ে নেওয়া আর তাকে বাঁচিয়ে তোলা প্রবল কুদরতের নিদর্শন। তাই আয়াত বলে সুকনা আর আহইয়াইনা, আমি হাঁকালাম, আমি বাঁচালাম। দূর থেকে উল্লেখের ভঙ্গি ছেড়ে এমন রূপে আসা হলো, যা আরও স্পষ্ট করে জানিয়ে দেয় কাজটা একমাত্র তাঁরই। শ্রোতা প্রথমে দেখে বাতাস কাজ করছে, যেন ঠিক এখনই ঘটছে। তারপর শোনে, হাঁকানো আর বাঁচানো আল্লাহ নিজের কাজ বলে দাবি করছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "One Wind or Many",
          "bn": "এক বাতাস, নাকি অনেক"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives the reading of the majority as ar-riyah, the winds, and records that Ibn Muhaysin, Ibn Kathir the Qur'an reader, al-A'mash, Yahya, Hamza and al-Kisa'i read ar-rih, the wind, in the singular. He then turns to the word mayyit, dead, in baladin mayyitin. Mayyit and mayt, he says, are one in meaning, and so are their feminine forms; this is the view of the skilled grammarians. He adds that Muhammad ibn Yazid called it the view of the Basrans, excepting no one, and argued for it with decisive proofs.",
            "bn": "কুরতুবী জানান, অধিকাংশের কিরাআত আর-রিয়াহ, বহু বাতাস। আর ইবন মুহাইসিন, কারী ইবন কাসীর, আ'মাশ, ইয়াহইয়া, হামযা ও কিসাঈ পড়েছেন আর-রীহ, একবচনে এক বাতাস। এরপর তিনি বালাদিম মাইয়িতিন কথাটার 'মাইয়িত' শব্দ নিয়ে আলোচনা করেন। তাঁর কথা, মাইয়িত আর মাইত একই অর্থের, এদের স্ত্রীলিঙ্গ রূপ দুটিও তাই। দক্ষ ব্যাকরণবিদদের মত এটাই। তিনি আরও বলেন, মুহাম্মাদ ইবন ইয়াযীদ একে বসরার আলেমদের মত বলেছেন, কাউকে বাদ না দিয়ে, এবং অকাট্য দলিল দিয়ে তা প্রমাণ করেছেন।"
          },
          {
            "en": "Among that evidence is a couplet: whoever has died and found rest is not dead; the dead one is the dead among the living, who lives on in gloom, his heart darkened, with little hope. The poet uses both forms for one meaning, and that grammatical point is all the line is cited for. It is not an explanation of the verse, and nothing here is built on it.",
            "bn": "সেই দলিলের মধ্যে আছে দুই পঙক্তির একটি কবিতা: যে মরে গিয়ে শান্তি পেয়েছে, সে মৃত নয়। মৃত তো সে, যে জীবিতদের মাঝে মরা হয়ে আছে। বিষণ্ণতায় দিন কাটায়, মন তার অন্ধকার, আশা সামান্য। কবি দুটি রূপই এক অর্থে ব্যবহার করেছেন, আর পঙক্তিটি আনা হয়েছে কেবল ব্যাকরণের এই কথাটুকুর জন্য। এটি আয়াতের ব্যাখ্যা নয়, আর এখানে এর উপর কিছু দাঁড় করানো হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ground With Nothing Growing",
          "bn": "যে মাটিতে কিছুই গজায় না"
        },
        "p": [
          {
            "en": "At-Tabari says the winds stir the cloud for al-haya and al-ghayth, the rain that brings life and relief. The dead land, in his words, is a land whose people are stricken by drought, its ground barren and desolate, with no plant in it and no crop. Fa-ahyayna bihi he explains as: We made the land We drove the cloud to fertile with that cloud's rain after its drought, and We grew crops in it after the barren time.",
            "bn": "তাবারী বলেন, বাতাস মেঘ জাগায় আল-হায়া ও আল-গাইসের জন্য, অর্থাৎ জীবন আর স্বস্তি নিয়ে আসা বৃষ্টির জন্য। তাঁর ভাষায় মরা জনপদ মানে এমন এলাকা, যার লোকেরা খরায় পড়েছে, মাটি ঊষর ও পোড়ো, সেখানে না আছে কোনো গাছপালা, না কোনো ফসল। ফাআহইয়াইনা বিহি কথাটার ব্যাখ্যা তিনি দেন এভাবে: যে জমিনের দিকে মেঘ হাঁকিয়ে নিয়েছি, খরার পর সেই মেঘের বৃষ্টি দিয়ে তাকে উর্বর করেছি, আর অনাবাদি দিনের পর সেখানে ফসল ফলিয়েছি।"
          },
          {
            "en": "As-Sa'di carries the revival past the soil. When Allah sends the rain down on that land, he writes, the lands come alive and so do the servants; the animals find their provision and graze among those good things. The verse speaks only of the earth, but the earth is where people and their herds are fed, and a dead land brought back is a whole region brought back with it. The sign is first of all a mercy that people live by.",
            "bn": "সা'দী জীবনদানের কথাটাকে মাটির গণ্ডি পার করে নিয়ে যান। তিনি লেখেন, আল্লাহ যখন সেই জমিনে বৃষ্টি নামান, তখন জনপদ বেঁচে ওঠে, বান্দারাও বেঁচে ওঠে। পশুরা রিযক পায় আর সেই নিয়ামতের মধ্যে চরে বেড়ায়। আয়াত কেবল মাটির কথাই বলে। কিন্তু মানুষ আর তাদের পশুপাল খাবার পায় এই মাটি থেকেই। তাই মরা জমিন বেঁচে উঠলে গোটা এলাকাই তার সঙ্গে বেঁচে ওঠে। নিদর্শনটা সবার আগে এক রহমত, যার উপর মানুষ বেঁচে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "So Shall the Raising Be",
          "bn": "পুনরুত্থানও ঠিক এভাবে"
        },
        "p": [
          {
            "en": "Kadhalika an-nushur. At-Tabari explains: in this way Allah raises the dead after their decay in their graves, giving them life after they had perished, just as We gave this land life with rain after its death. The people of interpretation, he says, said the same, and he cites Qatada: He sends the winds and they drive the cloud, Allah revives this dead land with this water, and so He will raise him on the Day of Resurrection. Al-Baghawi adds only two words to the verse, min al-qubur, from the graves.",
            "bn": "কাযালিকান নুশূর। তাবারী ব্যাখ্যা করেন: এভাবেই আল্লাহ মৃতদেরকে কবরে পচে-গলে যাওয়ার পর ওঠাবেন, বিলীন হয়ে যাওয়ার পর জীবন দেবেন, যেমন আমি বৃষ্টি দিয়ে এই জমিনকে তার মৃত্যুর পর জীবিত করেছি। তিনি বলেন, তাফসীরের আলেমরাও এমনটাই বলেছেন। প্রমাণে তিনি কাতাদার কথা আনেন: তিনি বাতাস পাঠান, বাতাস মেঘ হাঁকিয়ে নেয়, আল্লাহ এই পানি দিয়ে এই মরা জমিনকে বাঁচিয়ে তোলেন। এভাবেই কিয়ামতের দিন তিনি মানুষকে ওঠাবেন। বাগাভী আয়াতের সঙ্গে কেবল দুটি শব্দ জুড়ে দেন: মিনাল কুবূর, কবর থেকে।"
          },
          {
            "en": "Al-Qurtubi glosses the phrase as: so you will be brought to life after you have died, from nashara al-insanu nushuran, a person was raised. The kaf, he notes, stands in the nominative position, so the clause reads as a full statement: the raising of the dead is like this giving of life. The Muyassar puts it most simply: like that reviving, Allah will revive the dead on the Day of Resurrection. The comparison is meant as proof, not ornament: Ibn Kathir's verb for it, below, is yastadillu, He argues from it.",
            "bn": "কুরতুবী কথাটার অর্থ করেন: মৃত্যুর পর তোমাদেরকে এভাবেই জীবিত করা হবে। শব্দটা এসেছে নাশারাল ইনসানু নুশূরান থেকে, মানুষটি পুনরুত্থিত হলো। তিনি দেখান, 'কা' অব্যয়টি এখানে কর্তৃকারকের অবস্থানে বসেছে। ফলে বাক্যটা পূর্ণ এক ঘোষণা: মৃতদের পুনরুত্থান এই জীবনদানেরই মতো। মুয়াসসার সবচেয়ে সহজ করে বলে: ঐ জীবনদানের মতোই আল্লাহ কিয়ামতের দিন মৃতদের জীবিত করবেন। তুলনাটা অলংকার নয়, প্রমাণ। নিচে দেখা যাবে, ইবন কাসীর এর জন্য যে ক্রিয়া ব্যবহার করেন তা ইয়াসতাদিল্লু, অর্থাৎ তিনি এ থেকে দলিল দেন।"
          },
          {
            "en": "Ibn Kathir places the verse in a pattern. Allah often argues for the Return, he says, from His reviving of the earth after its death, as at the opening of Surat al-Hajj, prompting His servants to take the one as a lesson for the other. The earth lies dead with nothing growing, and when He sends it water-bearing clouds it stirs and swells and puts forth every lovely kind (22:5). The same argument runs through 7:57 and 30:48. In each place the reasoning moves from what the listener has seen many times to what he has not yet seen.",
            "bn": "ইবন কাসীর আয়াতটিকে একটি ধারার মধ্যে রাখেন। তিনি বলেন, আল্লাহ প্রায়ই জমিনকে মৃত্যুর পর জীবিত করার কথা দিয়ে আখিরাতে ফিরে যাওয়ার প্রমাণ দেন, যেমন সূরা হজ্জের শুরুতে। এভাবে তিনি বান্দাদের সজাগ করেন, যেন একটা দেখে অন্যটার শিক্ষা নেয়। মাটি পড়ে থাকে মরা, কিছুই গজায় না। তিনি যখন পানিভরা মেঘ পাঠান, তখন তা নড়ে ওঠে, ফুলে ওঠে, আর সব রকমের মনোরম উদ্ভিদ জন্মায় (২২:৫)। একই যুক্তি এসেছে ৭:৫৭ ও ৩০:৪৮ আয়াতে। প্রতিটি জায়গায় যুক্তি এগোয় শ্রোতার বহুবার দেখা জিনিস থেকে এখনো না দেখা জিনিসের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Rain Before the Rising",
          "bn": "ওঠার আগে বৃষ্টি"
        },
        "p": [
          {
            "en": "Ibn Kathir carries the likeness further. So too the bodies, he writes: when Allah wills to raise them, He sends down from beneath the Throne a rain that covers the whole earth, and the bodies grow in their graves as a seed grows in the ground. As-Sa'di describes the same. After decay has torn the dead apart, Allah drives rain to them as He drove it to the dead land and sends it down on them. Bodies and souls come to life out of the graves, and they come to stand before Allah, who judges between them with His just ruling.",
            "bn": "ইবন কাসীর তুলনাটাকে আরও এক ধাপ এগিয়ে নেন। তিনি লেখেন, দেহগুলোর বেলায়ও তাই। আল্লাহ যখন সেগুলো ওঠাতে চাইবেন, আরশের নিচ থেকে এমন বৃষ্টি নামাবেন যা গোটা পৃথিবী ঢেকে ফেলবে। তখন দেহগুলো কবরের ভেতরে গজিয়ে উঠবে, যেমন মাটিতে বীজ গজায়। সা'দীর বর্ণনাও একই রকম। পচন যখন মৃতদের ছিন্নভিন্ন করে ফেলেছে, তখন আল্লাহ তাদের দিকে বৃষ্টি হাঁকিয়ে নেবেন, যেমন মরা জমিনের দিকে নিয়েছিলেন, আর তাদের উপর তা নামাবেন। দেহ ও রূহ কবর থেকে জীবিত হয়ে উঠবে। তারপর তারা আল্লাহর সামনে দাঁড়াতে আসবে, আর তিনি ন্যায়ের হুকুমে তাদের মাঝে ফয়সালা করবেন।"
          },
          {
            "en": "At-Tabari gives a report with his own chain: Ibn Bashshar, from 'Abd ar-Rahman, from Sufyan, from Salama ibn Kuhayl, from Abu az-Za'ra', from 'Abdullah, that is Ibn Mas'ud. These are a Companion's own words, not raised to the Prophet ﷺ, and at-Tabari gives them no grading. Ibn Mas'ud says that between the two blasts there is as long as Allah wills, and that of every human something remains in the earth. Then Allah sends a water from beneath the Throne, like a man's seed, and their bodies and flesh grow from it as the earth grows from moist soil.",
            "bn": "তাবারী নিজস্ব সনদে একটি বর্ণনা আনেন: ইবন বাশশার, আবদুর রহমান থেকে, তিনি সুফইয়ান থেকে, তিনি সালামা ইবন কুহাইল থেকে, তিনি আবুয যা'রা থেকে, তিনি আবদুল্লাহ, অর্থাৎ ইবন মাসউদ (রাঃ) থেকে। এগুলো একজন সাহাবীর নিজের কথা, নবী ﷺ পর্যন্ত পৌঁছানো নয়, আর তাবারী এর কোনো মান নির্ণয় করেননি। ইবন মাসউদ (রাঃ) বলেন, দুই ফুঁয়ের মাঝে থাকবে আল্লাহ যতদিন চান ততদিন। প্রত্যেক মানুষেরই কিছু না কিছু মাটিতে রয়ে যায়। তারপর আল্লাহ আরশের নিচ থেকে পুরুষের বীর্যের মতো এক পানি পাঠাবেন। তা থেকে তাদের দেহ ও মাংস গজাবে, যেমন ভেজা মাটি থেকে উদ্ভিদ গজায়।"
          },
          {
            "en": "Then, at-Tabari reports, Ibn Mas'ud recited this verse up to kadhalika an-nushur, and said that an angel will then stand with the Trumpet between heaven and earth and blow it, and every soul will go to its body and enter it. In this report the verse is read as describing the raising itself, not only as offering a likeness for it. It is carried here as at-Tabari carries it, with its chain and without a grading, and nothing further is built on its details.",
            "bn": "তাবারী জানান, এরপর ইবন মাসউদ (রাঃ) এ আয়াতটি কাযালিকান নুশূর পর্যন্ত পড়লেন। তারপর বললেন, এরপর একজন ফেরেশতা আসমান ও জমিনের মাঝে শিঙা নিয়ে দাঁড়াবেন এবং তাতে ফুঁ দেবেন। তখন প্রতিটি প্রাণ নিজের দেহের দিকে ছুটে গিয়ে তাতে প্রবেশ করবে। এ বর্ণনায় আয়াতটিকে পড়া হয়েছে স্বয়ং পুনরুত্থানের বর্ণনা হিসেবে, কেবল তার উপমা হিসেবে নয়। তাবারী যেভাবে এনেছেন, এখানেও সেভাবেই রাখা হলো: সনদসহ, মান নির্ণয় ছাড়া। এর খুঁটিনাটির উপর আর কিছু দাঁড় করানো হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Bone the Earth Spares",
          "bn": "মাটি যে হাড়টি রেখে দেয়"
        },
        "p": [
          {
            "en": "Ibn Kathir then brings a hadith: for this reason, he says, it has come in the Sahih that every part of the son of Adam decays except the tailbone, from which he was created and from which he will be put together again. A fuller report is in Sahih Muslim, which needs no grading beyond its place in that collection of sound reports. It is a general narration on the Resurrection, which Muslim does not attach to this verse. Its wording in the English of 2955a:",
            "bn": "এরপর ইবন কাসীর একটি হাদীস আনেন। তিনি বলেন, এ কারণেই সহীহ গ্রন্থে এসেছে যে আদম সন্তানের সব কিছুই ক্ষয়ে যায়, কেবল মেরুদণ্ডের শেষ প্রান্তের হাড়টি ছাড়া। তা থেকেই তাকে সৃষ্টি করা হয়েছে, আর তা থেকেই তাকে আবার জোড়া লাগানো হবে। আরও পূর্ণাঙ্গ একটি বর্ণনা আছে সহীহ মুসলিমে। সহীহ বর্ণনার সংকলনে স্থান পাওয়াই তার মান, আলাদা করে আর কিছু বলার দরকার পড়ে না। এটি পুনরুত্থান বিষয়ে সাধারণ বর্ণনা, মুসলিম একে এ আয়াতের সঙ্গে যুক্ত করেননি। ২৯৫৫ক নম্বরের পাঠ এরকম:"
          },
          {
            "en": "\"Abu Huraira reported Allah's Messenger (ﷺ) as saying: Between the two blowings of the trumpet (there would be an interval of forty). They said: Abu Huraira, do you mean forty days? He said: I cannot say anything. They said: Do you mean forty months? He said: I cannot say anything. They said: Do you mean forty years? He said: I cannot say anything. Then Allah would cause the water to descend from the sky and they (people) will sprout like vegetable. The only thing in a man which would not decay would be one bone (the tailbone) from which the whole frame would be reconstituted on the Day of Resurrection.\"",
            "bn": "\"আবু হুরাইরা (রাঃ) বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: শিঙায় দুই ফুঁয়ের মাঝে (চল্লিশের ব্যবধান থাকবে)। লোকেরা বলল: হে আবু হুরাইরা, চল্লিশ দিন? তিনি বললেন: আমি কিছু বলতে পারি না। তারা বলল: চল্লিশ মাস? তিনি বললেন: আমি কিছু বলতে পারি না। তারা বলল: চল্লিশ বছর? তিনি বললেন: আমি কিছু বলতে পারি না। তারপর আল্লাহ আকাশ থেকে পানি নামাবেন, আর (মানুষ) শাকসবজির মতো গজিয়ে উঠবে। মানুষের দেহে একটি হাড় (মেরুদণ্ডের শেষ প্রান্তের হাড়) ছাড়া আর সবই ক্ষয়ে যাবে। কিয়ামতের দিন সেই হাড় থেকেই গোটা দেহ আবার গড়া হবে।\""
          },
          {
            "en": "Al-Bukhari records the same report from Abu Hurayra in nearly the same Arabic (4935 in the Darussalam numbering). Water sent down, and people growing as plants grow: the hadith and the verse draw one picture from two sides. Ibn Kathir and al-Qurtubi also relay, under this verse, a narration from Abu Razin al-'Uqayli, who asked the Prophet ﷺ about the reviving of the dead. Neither names a collection or a grading for it in the text read here, so it is only mentioned, and nothing in this article rests on it.",
            "bn": "বুখারীও আবু হুরাইরা (রাঃ) থেকে প্রায় একই আরবি শব্দে বর্ণনাটি এনেছেন (দারুসসালাম ক্রমে ৪৯৩৫)। পানি নামানো হবে, আর মানুষ গজাবে যেমন উদ্ভিদ গজায়। হাদীস আর আয়াত দুই দিক থেকে একই ছবি আঁকে। ইবন কাসীর ও কুরতুবী এ আয়াতের আলোচনায় আবু রাযীন আল-উকাইলী (রাঃ) থেকে আরেকটি বর্ণনাও আনেন। তিনি নবী ﷺ-কে মৃতদের জীবিত করার বিষয়ে প্রশ্ন করেছিলেন। এখানে পড়া পাঠে তাঁদের কেউই এর কোনো সংকলন বা মান উল্লেখ করেননি। তাই এখানে কেবল এর উল্লেখটুকু থাকল, এ লেখার কোনো কথা এর উপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Reading the Next Rain",
          "bn": "পরের বৃষ্টিকে যেভাবে পড়বেন"
        },
        "p": [
          {
            "en": "Two cautions belong here. The verse speaks of wind, cloud and rain as Allah's sending and Allah's driving. It does not give an account of how weather forms, and none should be read into it. And at-Tabari's dead land is a land whose people are in drought. The verse describes that land and its reviving, and it licenses nothing against any living person or community. A region struck by drought is not shown by it to be under a verdict, and no one is shown by it to be beyond Allah's reviving.",
            "bn": "এখানে দুটি সতর্কতা দরকার। আয়াত বাতাস, মেঘ আর বৃষ্টির কথা বলে আল্লাহর পাঠানো আর আল্লাহর হাঁকিয়ে নেওয়া হিসেবে। আবহাওয়া কীভাবে তৈরি হয়, তার কোনো বিবরণ আয়াত দেয় না, আর তেমন কিছু এর মধ্যে ঢোকানোও ঠিক নয়। দ্বিতীয়ত, তাবারীর মরা জনপদ এমন এলাকা, যার লোকেরা খরায় পড়েছে। আয়াত সেই জমিন আর তার বেঁচে ওঠার কথাই বলে। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। খরায় পড়া এলাকা এ আয়াতের কারণে কোনো রায়ের শিকার প্রমাণিত হয় না। কেউ আল্লাহর জীবনদানের বাইরে, এমন কথাও এ থেকে প্রমাণ হয় না।"
          },
          {
            "en": "What the verse asks of its listener is attention. The sequence it describes is one people see season after season, and the commentators take its last two words as the reason it is described at all. In Ibn Kathir's phrase, Allah alerts His servants to take the one as a lesson for the other. Whoever watches bare ground turn green after rain has been shown a likeness of the raising of the dead, and is asked to live as one who expects to rise.",
            "bn": "আয়াত শ্রোতার কাছে চায় মনোযোগ। যে ধারাবাহিকতার কথা এখানে, মানুষ তা মৌসুমের পর মৌসুম দেখে। আর তাফসীরকারেরা আয়াতের শেষ দুটি শব্দকেই ধরেছেন এ বর্ণনার আসল কারণ হিসেবে। ইবন কাসীরের ভাষায়, আল্লাহ বান্দাদের সজাগ করেন, যেন একটা দেখে অন্যটার শিক্ষা নেয়। বৃষ্টির পর ন্যাড়া মাটিকে যে সবুজ হতে দেখে, তাকে আসলে মৃতদের জেগে ওঠার একটা নমুনা দেখানো হলো। তার কাছে চাওয়া হয়, সে যেন এমন মানুষের মতো বাঁচে, যে জানে তাকে আবার উঠতে হবে।"
          }
        ]
      }
    ]
  },
  "35:10": {
    "sections": [
      {
        "h": {
          "en": "Honour Sought From Idols",
          "bn": "প্রতিমার কাছে সম্মান খোঁজা"
        },
        "p": [
          {
            "en": "The verse opens on a condition: man kana yuridu al-'izzata, whoever wants honour. Just before it, 35:9 drives clouds to a dead land, revives the earth and closes with thus is the resurrection. At-Tabari explains why the honour clause belongs here. The verses before it rebuke and threaten the idolaters for worshipping idols, so this verse is best read as part of the same urging to leave that worship.",
            "bn": "আয়াতের শুরু একটা শর্ত দিয়ে: মান কানা ইউরীদুল ইযযাহ, যে সম্মান চায়। ঠিক আগের আয়াত ৩৫:৯ মেঘকে মৃত ভূমির দিকে নিয়ে যায়, মাটিকে আবার জীবিত করে, আর শেষ করে এই কথায়: এভাবেই পুনরুত্থান। সম্মানের কথাটা কেন এখানেই এল, তাবারী তার কারণ দেখান। আগের আয়াতগুলোতে আল্লাহ মুশরিকদের মূর্তিপূজার জন্য তিরস্কার করেছেন, ধমক দিয়েছেন, শাস্তির ভয় দেখিয়েছেন। তাই এ আয়াতকেও সেই ধারাতেই পড়া সংগত: ওই পূজা ছেড়ে দেওয়ার আহ্বান।"
          },
          {
            "en": "At-Tabari reports that the interpreters differed over the opening, and gives three readings. Mujahid: whoever wants honour by worshipping the gods, honour belongs to Allah entirely. Qatada: let him seek honour through obedience to Allah. Others, unnamed in his text: whoever wants to know whose honour is, every kind of it is Allah's. Al-Baghawi and al-Qurtubi give this third reading to the grammarian al-Farra'. At-Tabari's own choice: whoever wants honour, let him seek it through Allah, to whom it all belongs, and not through the gods and idols beneath Him.",
            "bn": "তাবারী জানান, শুরুর অংশের অর্থ নিয়ে মুফাসসিরদের মতভেদ আছে, এবং তিনি তিনটি ব্যাখ্যা তুলে ধরেন। মুজাহিদের মতে, যে দেব-দেবীর পূজা করে সম্মান পেতে চায়, সে জেনে রাখুক, সব সম্মান আল্লাহর। কাতাদার মতে, সে আল্লাহর আনুগত্যের মধ্য দিয়ে সম্মান খুঁজুক। আরেকদল, যাদের নাম তাবারী নেননি, বলেন: যে জানতে চায় সম্মান কার, তার জবাব হলো, সব রকমের সম্মানই আল্লাহর। বাগাভী ও কুরতুবী এই তৃতীয় ব্যাখ্যাকে ব্যাকরণবিদ ফাররার মত বলে উল্লেখ করেন। তাবারীর নিজের পছন্দ: সম্মান যে চায়, সে তা আল্লাহর কাছেই চাক, কারণ সবটুকুই তাঁর। তাঁর নিচের কোনো দেবতা বা মূর্তির কাছে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Honour Is Stored",
          "bn": "সম্মানের ভান্ডার কোথায়"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the clause as a promise. Whoever loves to be honoured in this world and the next should hold to obedience to Allah, and he will reach his aim, because Allah owns both worlds and all honour is His. He sets three verses beside it: 4:139, asking those who take disbelievers as allies instead of believers whether they seek honour with them; 10:65, telling the Prophet ﷺ not to grieve at their words, since all honour is Allah's; and 63:8, honour belongs to Allah, His Messenger and the believers.",
            "bn": "ইবন কাসীর কথাটিকে পড়েন একটি প্রতিশ্রুতি হিসেবে। দুনিয়া ও আখিরাতে যে সম্মানিত হতে ভালোবাসে, সে আল্লাহর আনুগত্য আঁকড়ে থাকুক, তাহলেই লক্ষ্যে পৌঁছবে। কারণ দুই জগতের মালিক আল্লাহ, আর সব সম্মান তাঁরই। পাশে তিনি তিনটি আয়াত রাখেন। ৪:১৩৯ আয়াত প্রশ্ন করে, যারা মুমিনদের বাদ দিয়ে কাফিরদের বন্ধু বানায়, তারা কি তাদের কাছে সম্মান খোঁজে? ১০:৬৫ আয়াত নবী ﷺ-কে বলে, ওদের কথায় দুঃখ পেয়ো না, সব সম্মান আল্লাহর। আর ৬৩:৮ আয়াত বলে, সম্মান আল্লাহর, তাঁর রসূলের ও মুমিনদের।"
          },
          {
            "en": "Al-Baghawi explains the turn of phrase with a common saying: whoever wants wealth, wealth belongs to so-and-so, meaning go and ask him for it. The disbelievers, he adds, worshipped idols seeking strength through them, as 19:81 says. Al-Qurtubi reads the article in al-'izzah two ways: as Allah's own honour, so the clause cuts off hope of sharing it, or as honour of every kind, so it shows the ambitious where honour is obtained. Whoever asks Allah for it truthfully, he says, with need and humility, finds it with Him.",
            "bn": "বাগাভী বাক্যের ধরনটা বোঝান একটা চলতি কথা দিয়ে। কেউ যদি বলে, যে সম্পদ চায়, সম্পদ তো অমুকের, তার মানে দাঁড়ায়: যাও, তার কাছে চাও। তিনি আরও বলেন, কাফিররা মূর্তিপূজা করত তাদের মাধ্যমে শক্তি পাওয়ার আশায়, যেমনটা ১৯:৮১ আয়াতে আছে। কুরতুবী আল-ইযযাহ শব্দের নির্দেশক অংশকে দুইভাবে পড়েন। এক, আল্লাহর নিজের সম্মান, যাতে অন্য কারও ভাগ বসানোর আশা নেই। দুই, সব ধরনের সম্মান, যাতে উচ্চাকাঙ্ক্ষী মানুষ জানে তা কোথায় মেলে। তাঁর কথায়, যে সত্যিকারভাবে, নিজের অভাব আর বিনয় নিয়ে আল্লাহর কাছে তা চায়, সে তাঁর কাছেই তা পায়।"
          },
          {
            "en": "Here al-Qurtubi quotes the Prophet ﷺ, without naming a source: whoever humbles himself for Allah, Allah raises him. Muslim records that meaning in his Sahih (2588) from Abu Hurayrah (RA), and the reflection on 42:40 quotes the hadith whole. In brief, what is given in charity does not leave wealth any smaller, a servant who pardons gains in honour, and one who is humble for Allah's sake is lifted by Him. The Muyassar compresses the logic: whoever seeks honour through a created being, Allah humbles him, and whoever seeks it through the Creator, Allah honours him.",
            "bn": "এখানে কুরতুবী কোনো সূত্রের নাম না নিয়ে নবী ﷺ-এর কথা উদ্ধৃত করেন: যে আল্লাহর জন্য বিনয়ী হয়, আল্লাহ তাকে উঁচু করেন। এই অর্থের হাদীসটি মুসলিম তাঁর সহীহ গ্রন্থে (২৫৮৮) আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেছেন, আর ৪২:৪০ আয়াতের আলোচনায় তা পুরোটা উদ্ধৃত হয়েছে। সংক্ষেপে, দানে সম্পদ ছোট হয়ে যায় না, যে বান্দা মাফ করে তার সম্মান বাড়ে, আর আল্লাহর জন্য যে নিজেকে নত করে, আল্লাহই তাকে উপরে তোলেন। মুয়াসসার পুরো যুক্তিটা এক বাক্যে বলে দেয়: যে সৃষ্টির মাধ্যমে সম্মান খোঁজে, আল্লাহ তাকে লাঞ্ছিত করেন। আর যে স্রষ্টার মাধ্যমে খোঁজে, আল্লাহ তাকে সম্মান দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What Counts as Good Speech",
          "bn": "পবিত্র কথা কোনগুলো"
        },
        "p": [
          {
            "en": "Ilayhi yas'adu al-kalimu at-tayyib: to Him the good word ascends. The glosses overlap. Ibn Kathir: remembrance, recitation and supplication, which he says more than one of the early generations held. At-Tabari: the servant's remembrance of his Lord and his praise of Him. Al-Baghawi first names la ilaha illallah, then reports subhanallah, al-hamdu lillah, la ilaha illallah, Allahu akbar, and also the remembrance of Allah in general. Al-Qurtubi gives tawhid that comes from a sound belief, or praise and glorification of Allah.",
            "bn": "ইলাইহি ইয়াস'আদুল কালিমুত তাইয়িব: তাঁরই দিকে উঠে যায় পবিত্র কথা। পবিত্র কথার ব্যাখ্যাগুলো একটা আরেকটার কাছাকাছি। ইবন কাসীরের মতে এর মানে জিকির, তিলাওয়াত ও দোয়া, এবং তিনি জানান সালাফের একাধিক জন এ কথা বলেছেন। তাবারীর মতে, বান্দা তার রবকে যে স্মরণ করে আর তাঁর যে প্রশংসা করে, সেটাই। বাগাভী প্রথমে বলেন লা ইলাহা ইল্লাল্লাহ, তারপর আরেকটি মত আনেন: সুবহানাল্লাহ, আলহামদু লিল্লাহ, লা ইলাহা ইল্লাল্লাহ, আল্লাহু আকবার। সাধারণভাবে আল্লাহর জিকিরের কথাও তিনি উল্লেখ করেন। কুরতুবীর মতে, খাঁটি বিশ্বাস থেকে বেরিয়ে আসা তাওহীদ, কিংবা আল্লাহর হামদ ও মহিমা বর্ণনা।"
          },
          {
            "en": "Two more glosses widen it. Al-Qurtubi reports from Shahr ibn Hawshab that the good word is the Qur'an. As-Sa'di lists recitation, tasbih, tahmid, tahlil and every fine, good word, which is raised to Allah and presented to Him, and Allah praises its speaker among the highest assembly. As for the ascent, al-Qurtubi notes that speech is not a body that moves upward. Its rising is a likeness for its acceptance, because the place of reward is above and the place of punishment below. Qatada, in al-Baghawi, says it plainly: Allah accepts the good word.",
            "bn": "আরও দুটি ব্যাখ্যা পরিসরটা বড় করে। কুরতুবী শাহর ইবন হাওশাব থেকে বর্ণনা করেন, পবিত্র কথা মানে কুরআন। সা'দী তালিকা দেন: তিলাওয়াত, তাসবীহ, তাহমীদ, তাহলীল এবং যে কোনো সুন্দর ও পবিত্র কথা। এগুলো আল্লাহর কাছে তুলে নেওয়া হয়, তাঁর সামনে পেশ করা হয়, আর ঊর্ধ্বজগতের সমাবেশে আল্লাহ বক্তার প্রশংসা করেন। ওঠার ব্যাপারটা নিয়ে কুরতুবী মনে করিয়ে দেন, কথা তো কোনো বস্তু নয় যে উপরে চলে যাবে। তার উঠে যাওয়া আসলে কবুল হওয়ার উপমা, কারণ প্রতিদানের জায়গা উপরে আর শাস্তির জায়গা নিচে। বাগাভীর বর্ণনায় কাতাদা সোজা কথায় বলেন: আল্লাহ পবিত্র কথা কবুল করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Five Words Under a Wing",
          "bn": "ডানার নিচে পাঁচটি কথা"
        },
        "p": [
          {
            "en": "At-Tabari, Ibn Kathir and al-Baghawi each carry, with its chain, a report from 'Abdullah ibn Mas'ud (RA). When we tell you something, he said, we bring you its confirmation from the Book of Allah. When the Muslim servant says subhanallahi wa bihamdihi, al-hamdu lillah, la ilaha illallah, Allahu akbar, tabarakallah, an angel takes them under his wing and ascends with them to the heaven. He passes no gathering of angels but they ask forgiveness for the one who said them, until he brings them before the Most Merciful. Then Ibn Mas'ud recited this verse.",
            "bn": "তাবারী, ইবন কাসীর ও বাগাভী তিনজনই সনদসহ আবদুল্লাহ ইবন মাসউদ (রাঃ)-এর একটি বর্ণনা এনেছেন। তিনি বলতেন, আমরা তোমাদের কোনো কথা বললে আল্লাহর কিতাব থেকে তার সমর্থনও দেখিয়ে দিই। মুসলিম বান্দা যখন বলে সুবহানাল্লাহি ওয়া বিহামদিহি, আলহামদু লিল্লাহ, লা ইলাহা ইল্লাল্লাহ, আল্লাহু আকবার, তাবারাকাল্লাহ, তখন একজন ফেরেশতা কথাগুলো ডানার নিচে নিয়ে আসমানে উঠে যান। ফেরেশতাদের যে দলের পাশ দিয়েই যান, তারা বক্তার জন্য ক্ষমা চায়। শেষে তিনি কথাগুলো পরম দয়াময়ের সামনে পৌঁছে দেন। এরপর ইবন মাসউদ (রাঃ) এই আয়াত তিলাওয়াত করেন।"
          },
          {
            "en": "That report is the Companion's own statement, not words he attributes to the Prophet ﷺ. Ibn Kathir follows it with a saying of Ka'b al-Ahbar: subhanallah, al-hamdu lillah, la ilaha illallah and Allahu akbar hum around the Throne like bees, mentioning the one who said them, while the righteous deed is in the treasuries. Ibn Kathir calls the chain to Ka'b sound and says the saying has also been narrated from the Prophet ﷺ. He then cites a hadith of an-Nu'man ibn Bashir (RA) from Imam Ahmad, noting that Ibn Majah records it too.",
            "bn": "মনে রাখা দরকার, এটি সাহাবীর নিজের বক্তব্য। তিনি একে নবী ﷺ-এর কথা বলে উল্লেখ করেননি। এরপর ইবন কাসীর কা'ব আল-আহবারের একটি উক্তি আনেন: সুবহানাল্লাহ, আলহামদু লিল্লাহ, লা ইলাহা ইল্লাল্লাহ ও আল্লাহু আকবার আরশের চারপাশে মৌমাছির মতো গুঞ্জন করে, নিজেদের বক্তার কথা বলে। আর নেক আমল থাকে ভান্ডারে। ইবন কাসীর বলেন, কা'ব পর্যন্ত সনদটি সহীহ, আর কথাটি নবী ﷺ থেকেও বর্ণিত হয়েছে। তারপর তিনি ইমাম আহমাদ থেকে নু'মান ইবন বাশীর (রাঃ)-এর একটি হাদীস আনেন এবং জানান, ইবন মাজাহও এটি বর্ণনা করেছেন।"
          },
          {
            "en": "Ibn Majah's wording (Ibn Majah 3809), from an-Nu'man ibn Bashir (RA): the Messenger of Allah ﷺ said, among what you mention of the majesty of Allah are tasbih, tahlil and tahmid; they turn about the Throne with a hum like the hum of bees, reminding of the one who said them. Would one of you not love to have, or to go on having, something that reminds of him? Ibn Majah attaches no grading of his own, and his chain shows a doubt over whether 'Awn heard it from his father or his brother.",
            "bn": "ইবন মাজাহর ভাষ্য (ইবন মাজাহ ৩৮০৯), নু'মান ইবন বাশীর (রাঃ) থেকে: রসূলুল্লাহ ﷺ বলেছেন, তোমরা আল্লাহর মহিমার যে স্মরণ করো, তার মধ্যে আছে তাসবীহ, তাহলীল ও তাহমীদ। এগুলো আরশের চারপাশে ঘুরতে থাকে, মৌমাছির গুঞ্জনের মতো আওয়াজ তোলে, আর বক্তার কথা স্মরণ করিয়ে দেয়। তোমাদের কেউ কি চায় না যে তার এমন কিছু থাকুক, কিংবা সব সময় থেকে যাক, যা তার কথা স্মরণ করিয়ে দেবে? ইবন মাজাহ নিজে এর কোনো মান নির্ধারণ করেননি। তাঁর সনদেও একটা সংশয় দেখা যায়: আওন হাদীসটি তাঁর বাবার কাছ থেকে শুনেছেন, নাকি ভাইয়ের কাছ থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Lifts Whom",
          "bn": "কে কাকে তুলে ধরে"
        },
        "p": [
          {
            "en": "Wal-'amalu as-salihu yarfa'uh: and the righteous deed raises it. Who raises whom is a genuine dispute. On the first reading the deed raises the good word. Ibn Kathir reports it from Ibn 'Abbas (RA) through 'Ali ibn Abi Talha, and from Mujahid, Abu al-'Aliyah, 'Ikrimah, Ibrahim an-Nakha'i, ad-Dahhak, as-Suddi and others; al-Baghawi adds Sa'id ibn Jubayr and al-Hasan and calls it the view of most commentators. At-Tabari reads it so in his own voice: the servant's obedience and fulfilled obligations raise his remembrance. Al-Hasan and Qatada state it as a rule: Allah accepts no word without a deed.",
            "bn": "ওয়াল আমালুস সালিহু ইয়ারফাউহ: আর নেক আমল তাকে উপরে তোলে। কে কাকে তোলে, এ নিয়ে সত্যিকারের মতভেদ আছে। প্রথম মতে আমলই পবিত্র কথাকে উপরে তোলে। ইবন কাসীর এ মত বর্ণনা করেন আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) থেকে, এবং মুজাহিদ, আবুল আলিয়া, ইকরিমা, ইবরাহীম নাখঈ, দাহহাক, সুদ্দী প্রমুখ থেকে। বাগাভী এদের সাথে সাঈদ ইবন জুবাইর ও হাসানের নাম যোগ করেন এবং বলেন, অধিকাংশ মুফাসসিরের মত এটাই। তাবারী নিজের ভাষাতেই এভাবে পড়েন: বান্দার আনুগত্য আর ফরজ আদায় তার জিকিরকে উপরে তোলে। হাসান ও কাতাদা একে নিয়মের আকারে বলেন: আমল ছাড়া আল্লাহ কোনো কথা কবুল করেন না।"
          },
          {
            "en": "The second reading reverses the pronoun: the good word raises the righteous deed, so no deed is accepted unless it issues from tawhid. Al-Baghawi gives this sense to al-Kalbi and Muqatil. Al-Qurtubi reports from Shahr ibn Hawshab that the good word is the Qur'an and the Qur'an raises the deed, though Ibn Kathir lists Shahr under the first reading. Ma'arif al-Qur'an records it as well: the remembrance of Allah adorns a deed and makes it acceptable. The third reading makes Allah the subject: the righteous deed, Allah raises it.",
            "bn": "দ্বিতীয় মতে সর্বনামের দিক উল্টে যায়: পবিত্র কথাই নেক আমলকে উপরে তোলে। তাই তাওহীদ থেকে না এলে কোনো আমল কবুল হয় না। বাগাভী এ অর্থ কালবী ও মুকাতিলের বলে উল্লেখ করেন। কুরতুবী শাহর ইবন হাওশাব থেকে বর্ণনা করেন, পবিত্র কথা হলো কুরআন, আর কুরআনই আমলকে উপরে তোলে। অথচ ইবন কাসীর শাহরকে প্রথম মতের লোকদের মধ্যে গুনেছেন। মাআরিফুল কুরআনও এ মত উল্লেখ করে: আল্লাহর জিকির আমলকে সুশোভিত করে আর কবুলের যোগ্য বানায়। তৃতীয় মতে কর্তা স্বয়ং আল্লাহ: নেক আমলকে আল্লাহ উপরে তোলেন।"
          },
          {
            "en": "Al-Baghawi reports the third reading with qila, it is said. Al-Qurtubi calls it the literal sense, since it is Allah who raises and lowers, and the other two permissible figures of speech. As-Sa'di opens with it, Allah raising the deed as the good word rises, and gives the first after it. Against these, al-Qurtubi quotes an-Nahhas judging the first soundest, for the standing of its holders and for grammar: had Allah or the word been the subject, al-'amal would be preferred in the accusative, and the readers recite it nominative. This article picks none.",
            "bn": "বাগাভী তৃতীয় মতটি আনেন 'কীলা', অর্থাৎ 'বলা হয়' দিয়ে। কুরতুবী একে আক্ষরিক অর্থ বলেন, কারণ আল্লাহই উঁচু করেন ও নিচু করেন। বাকি দুটি মত তাঁর মতে রূপক, তবে বৈধ। সা'দী শুরুই করেন এ মত দিয়ে: পবিত্র কথা যেমন ওঠে, আল্লাহ তেমনি আমলকেও নিজের দিকে তুলে নেন। প্রথম মতটি তিনি আনেন পরে। অন্যদিকে কুরতুবী নাহহাসের মত উদ্ধৃত করেন, প্রথম মতটিই সবচেয়ে শুদ্ধ। কারণ যাঁরা এ মত দিয়েছেন তাঁদের মর্যাদা উঁচু, আর আরবি ব্যাকরণও তার পক্ষে। কর্তা আল্লাহ বা পবিত্র কথা হলে আল-আমাল শব্দের শেষে যবর দিয়ে পড়াই উত্তম হতো, অথচ কারীরা পড়েন পেশ দিয়ে। এ লেখা কোনো মতকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Without Deeds",
          "bn": "আমলহীন মুখের কথা"
        },
        "p": [
          {
            "en": "The first reading raises a hard case: the person who speaks good words but neglects the obligations. Ibn 'Abbas, in at-Tabari's and Ibn Kathir's report, says his word is turned back onto his deed, which has the better claim on him. Al-Qurtubi quotes Ibn 'Atiyyah rejecting this as contrary to the belief of Ahl as-Sunnah and not sound from Ibn 'Abbas. The disobedient person who neglects obligations, when he remembers Allah, has it written and accepted, with his good deeds for him and his bad deeds against him; and the good word is itself a righteous deed.",
            "bn": "প্রথম মতটি একটা কঠিন প্রশ্ন সামনে আনে: যে ভালো কথা বলে অথচ ফরজ আদায় করে না, তার কী হবে? তাবারী ও ইবন কাসীরের বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, তার কথা তার আমলের উপরেই ফিরিয়ে দেওয়া হয়, কারণ আমলেরই তার উপর বেশি দাবি। কুরতুবী ইবন আতিয়্যার আপত্তি উদ্ধৃত করেন: এ কথা আহলুস সুন্নাহর আকীদার পরিপন্থী, আর ইবন আব্বাস (রাঃ) থেকে এর বর্ণনা সহীহ নয়। ফরজ ছেড়ে দেওয়া গুনাহগার মানুষও যখন আল্লাহর জিকির করে, তা তার জন্য লেখা হয়, কবুলও হয়। নেকি তার পক্ষে যায়, গুনাহ তার বিপক্ষে। আর পবিত্র কথা নিজেই তো একটা নেক আমল।"
          },
          {
            "en": "Ibn al-'Arabi, also in al-Qurtubi, splits the case. Where the deed is a condition of accepting the word, there is no acceptance without it; where it is not, the word is written for him, the bad deed against him, the two are weighed and Allah judges. Al-Qurtubi calls this careful, yet holds that the apparent sense makes the righteous deed a condition. Ma'arif al-Qur'an says no word is accepted without faith in the heart, but a believer who falls short does not lose his remembrance entirely. Both positions stand in the sources.",
            "bn": "কুরতুবীর বর্ণনায় ইবনুল আরাবী বিষয়টাকে দুই ভাগে ভাগ করেন। যেখানে আমল কথা কবুলের শর্ত, সেখানে আমল ছাড়া কবুল নেই। যেখানে শর্ত নয়, সেখানে কথাটা তার পক্ষে লেখা হয়, মন্দ আমল লেখা হয় বিপক্ষে, তারপর দুটো ওজন করা হয় আর আল্লাহ ফয়সালা করেন। কুরতুবী একে সূক্ষ্ম বিশ্লেষণ বলেন, তবু তাঁর মতে আয়াতের বাহ্যিক অর্থ হলো, নেক আমল পবিত্র কথা কবুলের শর্ত। মাআরিফুল কুরআন বলে, অন্তরে ঈমান না থাকলে কোনো কথাই কবুল হয় না, তবে যে মুমিন আমলে পিছিয়ে, তার জিকির একেবারে বৃথা যায় না। দুটো অবস্থানই সূত্রগুলোতে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Who Plot Evil",
          "bn": "যারা মন্দের চক্রান্ত করে"
        },
        "p": [
          {
            "en": "Wa-lladhina yamkuruna as-sayyi'at: and those who plot evil deeds. At-Tabari glosses the verb as earning. On who they are, the reports divide. Mujahid, Sa'id ibn Jubayr and Shahr ibn Hawshab, in Ibn Kathir, say they are those who show off with their deeds, deceiving people into thinking they obey Allah. Qatada, in at-Tabari, says the people of shirk, and Ibn Kathir gives the same to 'Abd ar-Rahman ibn Zayd. Abu al-'Aliyah, in al-Baghawi and al-Qurtubi, names those who plotted against the Prophet ﷺ in Dar an-Nadwah, citing 8:30.",
            "bn": "ওয়াল্লাযীনা ইয়ামকুরূনাস সাইয়িআত: আর যারা মন্দ কাজের চক্রান্ত করে। তাবারী ক্রিয়াটির অর্থ করেন অর্জন করা। এরা কারা, তা নিয়ে বর্ণনা ভিন্ন ভিন্ন। ইবন কাসীরের বর্ণনায় মুজাহিদ, সাঈদ ইবন জুবাইর ও শাহর ইবন হাওশাব বলেন, এরা আমল দেখিয়ে বেড়ানো লোক, যারা মানুষকে ধোঁকা দেয় যেন তারা আল্লাহর আনুগত্যে আছে। তাবারীর বর্ণনায় কাতাদা বলেন, এরা মুশরিক। ইবন কাসীর একই মত আবদুর রহমান ইবন যায়দের বলে উল্লেখ করেন। বাগাভী ও কুরতুবীর বর্ণনায় আবুল আলিয়া বলেন, এরা সেই লোকেরা যারা দারুন নাদওয়ায় বসে নবী ﷺ-এর বিরুদ্ধে চক্রান্ত করেছিল। প্রমাণ হিসেবে তিনি ৮:৩০ আয়াত আনেন।"
          },
          {
            "en": "Al-Kalbi, in al-Baghawi, says those who do evil deeds, and Muqatil says shirk. Ibn Kathir concludes the verse is general, with the idolaters included first of all. This needs saying plainly. The verse describes what it describes: the schemers of its own time and a kind of conduct. It licenses nothing against any living person or community, and gives no reader the right to brand anyone a show-off or a plotter. Its warning faces whoever reads it.",
            "bn": "বাগাভীর বর্ণনায় কালবী বলেন, এরা মন্দ কাজ করে এমন লোক। মুকাতিল বলেন, এখানে শিরকের কথা বলা হয়েছে। ইবন কাসীর সিদ্ধান্ত দেন, আয়াতটি ব্যাপক, আর মুশরিকরা এর মধ্যে সবার আগে পড়ে। কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, ঠিক ততটুকুই করে: নিজের যুগের চক্রান্তকারীদের কথা, আর এক ধরনের আচরণের কথা। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। কাউকে লোক দেখানো বা চক্রান্তকারী বলে দাগিয়ে দেওয়ার অধিকারও কোনো পাঠককে দেয় না। এর সতর্কবাণী প্রথমে পাঠকের নিজের দিকেই ফেরানো।"
          }
        ]
      },
      {
        "h": {
          "en": "The Plot That Goes Dead",
          "bn": "যে চক্রান্ত নিষ্ফল হয়"
        },
        "p": [
          {
            "en": "Wa makru ula'ika huwa yabur: and the plotting of those, it perishes. Al-Qurtubi gives the root: bara yaburu, to perish and become void, as a market that goes slack is said to have barat. Qatada, in at-Tabari, says it spoils. At-Tabari: their work perishes and goes, because it was not for Allah and so did not benefit its doer. Ibn Zayd: it did not profit them, and it harmed them. Al-Baghawi places the ruin in the Hereafter. Ibn Kathir says it is exposed soon to people of insight.",
            "bn": "ওয়া মাকরু উলাইকা হুয়া ইয়াবূর: আর ওদের চক্রান্ত, তা-ই ধ্বংস হয়। কুরতুবী শব্দমূল ব্যাখ্যা করেন: বারা ইয়াবূরু মানে ধ্বংস হওয়া, বাতিল হয়ে যাওয়া। বাজার মন্দা হলে আরবরা বলে, বাজার 'বারাত'। তাবারীর বর্ণনায় কাতাদা বলেন, এর মানে নষ্ট হয়ে যায়। তাবারী বলেন, তাদের আমল ধ্বংস হয়ে মিলিয়ে যায়, কারণ তা আল্লাহর জন্য ছিল না, তাই কর্তার কোনো কাজে আসেনি। ইবন যায়দ বলেন, তা তাদের কোনো উপকার করেনি, বরং ক্ষতি করেছে। বাগাভী এই ধ্বংসকে আখিরাতের সাথে যুক্ত করেন। ইবন কাসীর বলেন, দূরদৃষ্টিসম্পন্ন মানুষের কাছে তা শিগগিরই ধরা পড়ে যায়।"
          },
          {
            "en": "Ibn Kathir explains why: no servant hides a secret but Allah shows it on his face and in slips of his tongue, and the show-off deceives no one for long except the dull. As-Sa'di draws the two halves together. Good words and deeds rise to Allah, and He raises and honours their doer. Evil deeds work the opposite way: their doer wants to rise by them, plots and schemes, and it comes back on him, so he gains only lowering. His plot perishes, being falsehood plotted for falsehood.",
            "bn": "কারণটাও ইবন কাসীর বলে দেন: বান্দা যে গোপন কথাই লুকায়, আল্লাহ তা তার চেহারায় আর বেফাঁস কথায় প্রকাশ করে দেন। লোক দেখানো মানুষ বোকা ছাড়া কাউকে বেশি দিন ধোঁকা দিতে পারে না। সা'দী আয়াতের দুই অংশ মিলিয়ে দেখান। পবিত্র কথা আর নেক আমল আল্লাহর দিকে ওঠে, আর আল্লাহ তার কর্তাকে উঁচু করেন, সম্মান দেন। মন্দ কাজ চলে উল্টো পথে। কর্তা তা দিয়ে উঁচু হতে চায়, চক্রান্ত করে, ফন্দি আঁটে, শেষে সবই তার উপর ফিরে আসে। তাতে তার কেবল অপমানই বাড়ে। তার চক্রান্ত ধ্বংস হয়, কারণ তা বাতিলের পক্ষে বাতিল দিয়ে করা চক্রান্ত।"
          },
          {
            "en": "35:11 follows at once: Allah created you from dust, then from a drop. The surah opened at 35:1 with praise of the Originator, who made the angels messengers with wings. 35:15 calls all people the ones in need of Allah, the Free of need; 35:18 says no soul bears another's burden; and 35:28 says that of His servants only those who know truly fear Him. Each has its own article. This article ends where the verse does: honour is sought from its Owner.",
            "bn": "ঠিক পরে ৩৫:১১ আয়াত বলে, আল্লাহ তোমাদের সৃষ্টি করেছেন মাটি থেকে, তারপর শুক্রবিন্দু থেকে। সূরার শুরুতে ৩৫:১ আয়াতে স্রষ্টার প্রশংসা, যিনি ডানাওয়ালা ফেরেশতাদের দূত বানিয়েছেন। ৩৫:১৫ আয়াত বলে, সব মানুষ আল্লাহর মুখাপেক্ষী, আর তিনি অভাবমুক্ত। ৩৫:১৮ আয়াত বলে, কেউ কারও বোঝা বইবে না। ৩৫:২৮ আয়াত বলে, বান্দাদের মধ্যে কেবল জ্ঞানীরাই তাঁকে সত্যিকারভাবে ভয় করে। প্রত্যেকটির আলাদা লেখা আছে। এ লেখা শেষ হয় আয়াতের সাথেই: সম্মান চাইতে হয় তার মালিকের কাছে।"
          }
        ]
      }
    ]
  },
  "35:11": {
    "sections": [
      {
        "h": {
          "en": "Dust for the Father, for Us",
          "bn": "আদম থেকে আমাদের মাটি"
        },
        "p": [
          {
            "en": "Wa-llahu khalaqakum min turabin: and Allah created you from dust. The verse before, 35:10, told anyone who wants honour where all honour lies; now people hear what they were made from. At-Tabari explains how the word you fits listeners who were never dust themselves: Allah created their father Adam (AS) from dust, and so made the creating of their father a creating of them.",
            "bn": "ওয়াল্লাহু খালাকাকুম মিন তুরাব: আল্লাহ তোমাদের সৃষ্টি করেছেন মাটি থেকে। আগের আয়াত ৩৫:১০ সম্মানের খোঁজে থাকা মানুষকে জানিয়েছিল, সব সম্মান কার কাছে। এ আয়াত মানুষকে জানায়, সে কী থেকে তৈরি। শ্রোতারা তো নিজেরা কখনো মাটি ছিল না, তাহলে ‘তোমাদের’ কেন? তাবারী বুঝিয়ে দেন: আল্লাহ তাদের পিতা আদম (আঃ)-কে মাটি থেকে সৃষ্টি করেছেন, আর পিতার সেই সৃষ্টিকেই সন্তানদেরও সৃষ্টি বানিয়েছেন।"
          },
          {
            "en": "Thumma min nutfatin: then from a drop. Qatada, in at-Tabari, divides the two words between father and children: the dust is Adam (AS), the drop is his offspring. As-Sa'di hears movement in the line, people carried through stages, from dust to a drop and what comes after it. The later stages are gone through in the reflection on 22:5.",
            "bn": "সুম্মা মিন নুতফাহ: তারপর এক ফোঁটা থেকে। তাবারীর বর্ণনায় কাতাদা শব্দ দুটি পিতা আর সন্তানদের মধ্যে ভাগ করে দেন: মাটি হলেন আদম (আঃ), ফোঁটা তাঁর বংশধর। সা'দী এ কথায় চলার গতি শোনেন: মানুষ ধাপে ধাপে এগোয়, মাটি থেকে ফোঁটায়, তারপর আরও সামনে। পরের ধাপগুলোর নাম আছে ২২:৫ আয়াতে, সেখানকার আলোচনায় সেগুলো একে একে এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Then He Paired You",
          "bn": "তারপর তিনি জোড়া মেলালেন"
        },
        "p": [
          {
            "en": "Thumma ja'alakum azwajan: then He made you pairs. Qatada says He married some of you to others, and al-Baghawi hears simply males and females. Ibn Kathir keeps both senses and adds a reason: it was a kindness and a mercy from Him that He gave you spouses of your own kind, so that you may find rest in them. Al-Qurtubi adds that by this pairing life in this world goes on until its span runs out.",
            "bn": "সুম্মা জাআলাকুম আযওয়াজা: তারপর তিনি তোমাদের জোড়া জোড়া করেছেন। কাতাদা বলেন, তোমাদের একজনকে আরেকজনের সঙ্গে বিয়েতে জুড়ে দিয়েছেন। বাগাভী সহজ অর্থটি নেন: নর আর নারী। ইবন কাসীর দুটি অর্থই রাখেন, সঙ্গে কারণটাও বলেন: নিজেদেরই জাতি থেকে সঙ্গী দেওয়া তাঁর দয়া ও রহমত, যাতে তোমরা তাদের কাছে প্রশান্তি পাও। কুরতুবী যোগ করেন, এই জোড়ার মধ্য দিয়েই মেয়াদ ফুরানো পর্যন্ত দুনিয়ার জীবন চলতে থাকে।"
          },
          {
            "en": "As-Sa'di takes the marriage here to mean children and descendants. Marriage is a means to them, he says, yet it goes together with Allah's decree and knowledge. The you of this clause is mankind, so a reader who has never married, or whose marriage has brought no child, is not being measured by it. The reflection on 42:50 shows why no one may be blamed for a home without children.",
            "bn": "সা'দীর মতে, এখানে বিয়ে বলতে সন্তান ও বংশধর বোঝানো হয়েছে। বিয়ে তার উপায়, তবে তা আল্লাহর ফয়সালা ও জ্ঞানের সঙ্গেই বাঁধা। এখানে ‘তোমরা’ মানে মানবজাতি। তাই যাঁর বিয়ে হয়নি, কিংবা বিয়ের পরও সন্তান আসেনি, এ কথা দিয়ে তাঁকে মাপা হচ্ছে না। ঘরে সন্তান না এলে কাউকে কেন দোষ দেওয়া চলে না, ৪২:৫০ আয়াতের আলোচনায় তা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What She Carries, He Knows",
          "bn": "যা সে বয়, তিনি জানেন"
        },
        "p": [
          {
            "en": "Wa-ma tahmilu min untha wa-la tada'u illa bi-'ilmih: and no female carries, and none gives birth, except with His knowledge. At-Tabari makes it exact: no female among you carries anything, not even a drop, without His knowing that she carries it, that she delivers it, and what it is, male or female. Al-Qurtubi ties the clause to the pairs just named: their marrying and their children are with Allah's knowledge, and nothing falls outside His arranging. Ibn Kathir sets 6:59 and 13:8 beside it. The reflection on 13:8 gathers what the early commentators said there, and 41:47 has this clause again, beside the knowledge of the Hour.",
            "bn": "ওয়ামা তাহমিলু মিন উনসা ওয়ালা তাদাউ ইল্লা বিইলমিহ: তাঁর জ্ঞান ছাড়া কোনো নারী গর্ভ ধারণ করে না, প্রসবও করে না। তাবারী কথাটা খুঁটিয়ে বলেন। তোমাদের কোনো নারী যা-ই বহন করুক, হোক তা কেবল এক ফোঁটা, আল্লাহ জানেন সে তা বহন করছে, জানেন তার প্রসবের কথা, জানেন তা ছেলে না মেয়ে। কুরতুবী কথাটিকে জুড়ে দেন আগের জোড়ার সঙ্গে: তাদের বিয়ে, তাদের সন্তান, সবই আল্লাহর জানা, কিছুই তাঁর ব্যবস্থাপনার বাইরে নয়। ইবন কাসীর এর পাশে রাখেন ৬:৫৯ ও ১৩:৮। প্রথম যুগের তাফসীরকারেরা সেখানে কী বলেছেন, তা আছে ১৩:৮ আয়াতের আলোচনায়। আর এই বাক্যটি আবার এসেছে ৪১:৪৭ আয়াতে, কিয়ামতের জ্ঞানের পাশে।"
          },
          {
            "en": "For some readers this line touches a grief: a child carried and not born alive, a child who lived an hour, a longing still unanswered. The verse does not explain these. It says that nothing about that carrying or that birth went unseen. When a daughter of the Prophet ﷺ sent word that her child was dying, he answered her with words that the reflection on 13:8 quotes from Sahih al-Bukhari (1284). The same narration, which is general and not tied to this verse, tells how the child was then brought to him, and he wept, and called those tears mercy.",
            "bn": "কোনো কোনো পাঠকের জন্য এ কথা এক শোকের জায়গা ছুঁয়ে যায়: গর্ভের যে সন্তান জীবিত জন্মায়নি, যে সন্তান এক ঘণ্টা বেঁচেছিল, কিংবা যে চাওয়া আজও পূরণ হয়নি। আয়াত এর কোনোটির ব্যাখ্যা দেয় না। আয়াত বলে, সেই গর্ভ বা সেই জন্মের কিছুই অদেখা থাকেনি। নবী ﷺ-এর এক কন্যা খবর পাঠিয়েছিলেন, তাঁর সন্তান মৃত্যুর মুখে। জবাবে তিনি যা বলে পাঠিয়েছিলেন, ১৩:৮ আয়াতের আলোচনায় তা সহীহ বুখারী (১২৮৪) থেকে উদ্ধৃত হয়েছে। হাদীসটি সাধারণ, এ আয়াতের সঙ্গে বাঁধা নয়। তাতে আছে, পরে শিশুটিকে তাঁর কাছে আনা হলে তিনি কেঁদেছিলেন, আর সেই অশ্রুকে বলেছিলেন রহমত।"
          }
        ]
      },
      {
        "h": {
          "en": "Named for Years Not Yet Lived",
          "bn": "না-বাঁচা বছরের নামে নাম"
        },
        "p": [
          {
            "en": "Wa-ma yu'ammaru min mu'ammarin wa-la yunqasu min 'umurihi illa fi kitab: no long-lived person is given long life, nor is anything lessened of his life, except that it is in a Book. The wording calls a man long-lived before his years have been given; al-Qurtubi explains that he is named by what he is heading towards. He also notes that a group of reciters, Ya'qub among them, read yanqusu for yunqasu: nothing of his life grows less.",
            "bn": "ওয়ামা ইউআম্মারু মিন মুআম্মারিন ওয়ালা ইউনকাসু মিন উমুরিহি ইল্লা ফী কিতাব: কোনো দীর্ঘজীবী যে দীর্ঘ আয়ু পায়, আর তার আয়ু থেকে যা কমানো হয়, সবই কিতাবে আছে। বছরগুলো পাওয়ার আগেই মানুষটিকে এখানে দীর্ঘজীবী বলা হচ্ছে। কুরতুবী বুঝিয়ে দেন, সে যা হতে চলেছে, সেই নামেই তাকে ডাকা হয়েছে। তিনি আরও জানান, একদল কারী, তাঁদের মধ্যে ইয়াকুব আছেন, ইউনকাসু শব্দটি পড়েছেন ইয়ানকুসু: তার আয়ুর কিছুই কমে না।"
          },
          {
            "en": "The difficulty sits in the small word his. If it means the long-lived man, how can the same life be lengthened and lessened? If it means somebody else, who is he? At-Tabari reports that the commentators differed. They part over a pronoun. On what the sentence affirms they stand together: whatever the length of a life, it is in a Book with Allah.",
            "bn": "জটটা ছোট্ট একটা শব্দে: ‘তার’। যদি তা সেই দীর্ঘজীবীর কথাই হয়, তাহলে একই আয়ু বাড়ে আবার কমে কীভাবে? আর যদি অন্য কারও কথা হয়, তাহলে সে কে? তাবারী জানান, এ নিয়ে তাফসীরকারদের মধ্যে মতভেদ হয়েছে। তাঁদের ভিন্নতা একটি সর্বনাম নিয়ে। বাক্যটি যা জানায়, তাতে তাঁরা একসঙ্গে: আয়ু যত লম্বাই হোক, তা আল্লাহর কাছে এক কিতাবে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Somebody Else's Shorter Years",
          "bn": "অন্য কারও অল্প বছর"
        },
        "p": [
          {
            "en": "The first answer is that his means another man's. At-Tabari reports it from Ibn 'Abbas (RA), in whose words everyone for whom long life is decreed reaches what was measured for him, and no one for whom a short life is decreed goes on to a long one. He reports it from Ibn Zayd too, who pointed to what people see: one person lives a hundred years and another dies at birth. Ibn Kathir says ad-Dahhak spoke as Ibn 'Abbas did.",
            "bn": "প্রথম জবাব: ‘তার’ মানে অন্য একজনের। তাবারী এ মত বর্ণনা করেন ইবন আব্বাস (রাঃ) থেকে। তাঁর কথায়, যার জন্য দীর্ঘ আয়ুর ফয়সালা হয়েছে, সে তার জন্য মাপা সীমায় পৌঁছাবেই। আর যার জন্য অল্প আয়ুর ফয়সালা, সে দীর্ঘ আয়ুতে পৌঁছাবে না। তাবারী ইবন যায়দ থেকেও এটি বর্ণনা করেন, যিনি দেখিয়েছেন সবার চোখের সামনের বাস্তবতা: একজন একশো বছর বাঁচে, আরেকজন জন্মের সময়ই মারা যায়। ইবন কাসীর বলেন, দাহহাকের কথাও ইবন আব্বাসের মতোই।"
          },
          {
            "en": "How can his point to another? At-Tabari answers with a saying of the Arabs: I have a garment and its half, meaning half of another garment. Al-Qurtubi gives the same explanation as al-Farra's, and al-Baghawi puts this reading first. Ibn Kathir says the pronoun returns to the kind and not to the individual, since a long life written in Allah's knowledge is not cut short. Ma'arif al-Qur'an calls this the view of most commentators and, through al-Jassas, adds al-Hasan al-Basri.",
            "bn": "‘তার’ বলে অন্য কাউকে বোঝানো যায় কীভাবে? তাবারী আরবদের একটি কথা দিয়ে জবাব দেন: আমার কাছে একটি কাপড় আছে আর তার অর্ধেক। মানে আরেকটি কাপড়ের অর্ধেক। কুরতুবী ফাররার মত হিসেবে একই ব্যাখ্যা দেন। বাগাভী এ পাঠটিই আগে রাখেন। ইবন কাসীর বলেন, সর্বনামটি ফেরে মানুষ জাতির দিকে, নির্দিষ্ট ব্যক্তির দিকে নয়, কারণ আল্লাহর জ্ঞানে যে দীর্ঘ আয়ু লেখা, তা কমে না। মাআরিফুল কুরআন একে অধিকাংশ তাফসীরকারের মত বলে, আর জাসসাসের সূত্রে হাসান বসরীর নামও যোগ করে।"
          },
          {
            "en": "Others describe the two groups. For Qatada, in al-Qurtubi, the long-lived is whoever reaches sixty, and the other dies before it. Mujahid, in Ibn Kathir, says that each person's life is written in the mother's womb, and that people were not all created for one span: one has his length of life and another has less. Zayd ibn Aslam, as his son relates from him, heard in the second half the children lost before term.",
            "bn": "কেউ কেউ দুই দলের পরিচয়ও দিয়েছেন। কুরতুবীর বর্ণনায় কাতাদার মত, দীর্ঘজীবী সে, যে ষাট বছরে পৌঁছায়, আর যার আয়ু কম, সে তার আগেই মারা যায়। ইবন কাসীরের বর্ণনায় মুজাহিদ বলেন, মায়ের গর্ভেই প্রত্যেকের জন্য তা লেখা হয়। সবাইকে একই আয়ু দিয়ে সৃষ্টি করা হয়নি, একজনের যতটুকু, আরেকজনের তার চেয়ে কম। আর যায়দ ইবন আসলামের কাছ থেকে তাঁর ছেলে বর্ণনা করেন, পরের অংশে তিনি সেই সন্তানদের কথা শুনেছেন, সময় পূর্ণ হওয়ার আগেই যাদের হারাতে হয়।"
          },
          {
            "en": "At-Tabari weighs this answer against the next and prefers it, as the more apparent of the two meanings and the closer to the plain wording of the revelation. Ibn Kathir agrees with him. An-Nahhas, in al-Qurtubi, claims the same ground for a slightly different form: the long-lived is the person grown frail with age, and no other falls short of that age except by Allah's decree. The sense of that is related from ad-Dahhak, and something like it from Ibn 'Abbas.",
            "bn": "তাবারী এ জবাবকে পরেরটির সঙ্গে মিলিয়ে দেখেন আর এটিকেই বেছে নেন। তাঁর যুক্তি, দুই অর্থের মধ্যে এটিই বেশি প্রকাশ্য, ওহীর সরাসরি ভাষারও বেশি কাছের। ইবন কাসীর তাঁর সঙ্গে একমত। কুরতুবীর বর্ণনায় নাহহাসও একই যুক্তি দেন, তবে কিছুটা আলাদা এক অর্থের পক্ষে: দীর্ঘজীবী মানে বয়সের ভারে দুর্বল মানুষ, আর আল্লাহর ফয়সালা ছাড়া অন্য কেউ সেই বয়সের আগে থেমে যায় না। এর মর্ম দাহহাক থেকে বর্ণিত, কাছাকাছি কথা ইবন আব্বাস থেকেও এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Day Gone, Two Days Gone",
          "bn": "এক দিন গেল, দুই দিন গেল"
        },
        "p": [
          {
            "en": "The second answer keeps the pronoun on the man already named. The life lessened is his own, and what lessens it is the passing of his days. At-Tabari reports this from Abu Malik: whatever passes of the days counted out for him is in a Book. Ibn Kathir adds as-Suddi and 'Ata' al-Khurasani, and spells it out: year after year, month after month, day after day, hour after hour. Ma'arif al-Qur'an adds ash-Sha'bi and Ibn 'Atiyya.",
            "bn": "দ্বিতীয় জবাবে সর্বনামটি থাকে আগে বলা মানুষটির সঙ্গেই। কমে তার নিজেরই আয়ু, আর কমে দিন পার হতে হতে। তাবারী এটি বর্ণনা করেন আবু মালিক থেকে: তার জন্য গোনা দিনগুলোর যা-ই পার হয়, তা কিতাবে আছে। ইবন কাসীর সুদ্দী আর আতা আল-খুরাসানীর নাম যোগ করেন, আর কথাটা খুলে বলেন: বছরের পর বছর, মাসের পর মাস, দিনের পর দিন, ঘণ্টার পর ঘণ্টা। মাআরিফুল কুরআন এ দলে শা'বী ও ইবন আতিয়্যার নামও রাখে।"
          },
          {
            "en": "Sa'id ibn Jubayr gave this answer its picture. In the Mother of the Book, al-Baghawi relates from him, a person's life is written as so many years; then beneath it is written, a day has gone, two days have gone, and so on until that life ends. In al-Qurtubi he adds that what has passed of the term is the lessening, and what lies ahead is the life still being given. Al-Qurtubi relates the like from Ibn 'Abbas (RA), so his name stands on both sides.",
            "bn": "সাঈদ ইবন জুবাইর এ জবাবের একটা ছবি এঁকে দেন। বাগাভী তাঁর কথা বর্ণনা করেন: উম্মুল কিতাবে কারও আয়ু লেখা থাকে এত বছর। তারপর তার নিচে লেখা হয়, এক দিন গেল, দুই দিন গেল, এভাবে সেই আয়ু শেষ হওয়া পর্যন্ত। কুরতুবীর বর্ণনায় তিনি আরও বলেন, মেয়াদের যেটুকু পার হয়ে গেছে, সেটাই কমা, আর যেটুকু সামনে আছে, সেটাই তাকে দেওয়া আয়ু। ইবন আব্বাস (রাঃ) থেকেও কুরতুবী এমন কথা আনেন। ফলে তাঁর নাম প্রশ্নটির দুই পাশেই পাওয়া যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Kinship Comes In",
          "bn": "আত্মীয়তার কথা যেখানে আসে"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a third answer without naming who gave it: Allah wrote a man's life as a hundred years if he obeys and ninety if he disobeys, and whichever he reaches is in a Book. He likens it to the hadith in which the Prophet ﷺ links keeping family ties with wider provision and a longer life. Al-Bukhari (5986) and Muslim (2557) record it in their Sahihs from Anas ibn Malik (RA), and the reflection on 17:26 quotes it. Ibn Kathir notes that an-Nasa'i related it when explaining this verse.",
            "bn": "কুরতুবী তৃতীয় একটি জবাব আনেন, কার মত তা না বলেই: আল্লাহ মানুষের আয়ু লিখেছেন আনুগত্য করলে একশো বছর, নাফরমানি করলে নব্বই। সে যেটাতেই পৌঁছাক, তা কিতাবে আছে। তিনি একে মেলান সেই হাদীসের সঙ্গে, যেখানে নবী ﷺ আত্মীয়তা রক্ষাকে জুড়ে দেন প্রশস্ত রিযিক আর দীর্ঘ আয়ুর সঙ্গে। বুখারী (৫৯৮৬) ও মুসলিম (২৫৫৭) তাঁদের সহীহ গ্রন্থে এটি আনাস ইবন মালিক (রাঃ) থেকে এনেছেন, আর ১৭:২৬ আয়াতের আলোচনায় তা উদ্ধৃত আছে। ইবন কাসীর জানান, নাসাঈ এ আয়াতের তাফসীরেই তা বর্ণনা করেছেন।"
          },
          {
            "en": "How can a written term be lengthened? On al-Qurtubi's account, the Preserved Tablet says that a man's life is so many years, and more if he keeps his family ties; elsewhere on the same Tablet it is made clear that he will keep them. Whoever saw only the first line would take it for a change. As-Sa'di also allows another sense: what is lessened of the life a person was heading for, through things he did, such as cutting off relatives. All of it is in the Book.",
            "bn": "মেয়াদ লেখা থাকলে তা আবার বাড়ে কীভাবে? কুরতুবীর বিবরণে, লাওহে মাহফূযে লেখা থাকে অমুকের আয়ু এত বছর, আত্মীয়তা রক্ষা করলে আরও এত। আবার সেই ফলকেরই অন্য জায়গায় স্পষ্ট করা থাকে যে সে আত্মীয়তা রক্ষা করবে। যে শুধু প্রথম লেখাটা দেখবে, তার মনে হবে বদল হলো। সা'দীর কাছে কথাটার আরেকটি অর্থও হতে পারে: মানুষ যে আয়ুর দিকে এগোচ্ছিল, নিজের কোনো কাজের কারণে তা থেকে যা কমে, যেমন আত্মীয়তা ছিন্ন করা। এর সবই কিতাবে আছে।"
          },
          {
            "en": "Ma'arif al-Qur'an understands the increase as blessing within a life. The hadith itself names no number of years, and nobody can read his own span off it or count on a figure. What it gives is a reason to keep family ties. What Allah erases and what He confirms is the subject of 13:39, to which al-Qurtubi himself points, and its reflection sets out those views.",
            "bn": "মাআরিফুল কুরআনের মতে এ বৃদ্ধি মানে আয়ুর ভেতরের বরকত। হাদীসটি কোনো বছরের সংখ্যা বলে না। তা দেখে কেউ নিজের আয়ু হিসাব করতে পারে না, কোনো সংখ্যার ভরসায়ও থাকতে পারে না। তা দেয় আত্মীয়তা রক্ষা করার একটি কারণ। আল্লাহ কী মুছে দেন আর কী বহাল রাখেন, তা ১৩:৩৯ আয়াতের বিষয়। কুরতুবী নিজেও সেদিকে ইশারা করেন, আর মতগুলো সেখানকার আলোচনায় আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Verdict on a Short Life",
          "bn": "অল্প আয়ু কোনো রায় নয়"
        },
        "p": [
          {
            "en": "If you have lost someone whose years were few, or have longed for a child who has not come, the verse gives no reason, and this reflection offers none. The causes as-Sa'di names are for a person to weigh in his own conduct. They may not be read back onto anyone's grave or anyone's home. No one may tell a family that a sin, theirs or the dead person's, took the years away, and no parent should turn that thought on himself. The verse licenses no such judgement against any living person or community, or against anyone who has died.",
            "bn": "আপনি হয়তো এমন কাউকে হারিয়েছেন, যে অল্প কটা বছর পেয়েছিল। হয়তো যে সন্তানের আশায় ছিলেন, সে আসেনি। কেন, আয়াত তা বলে না, এ আলোচনাও কোনো কারণ দেখায় না। সা'দী যে কারণগুলোর কথা বলেন, মানুষ সেগুলো নিজের আচরণে মিলিয়ে দেখতে পারে। কারও কবর বা কারও ঘরের দিকে তাকিয়ে সেগুলো খাটানো চলে না। কোনো পরিবারকে কেউ বলতে পারে না যে তাদের বা মৃত মানুষটির গুনাহ এ বছরগুলো কেড়ে নিয়েছে। কোনো মা-বাবাও যেন নিজের দিকে এ কথা না ঘোরান। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে, কিংবা মৃত কারও বিরুদ্ধে, এমন রায় দেওয়ার অনুমতি এ আয়াত দেয় না।"
          },
          {
            "en": "This reflection prefers none of the three answers, and each leaves something to do. If the shorter life is another person's, I need not envy anyone's years, nor feel guilty for outliving someone I loved. If it is my own, a day has gone from my count since yesterday, and it is written. If family ties belong here, there is a relative I could ring tonight.",
            "bn": "এ আলোচনা তিনটি জবাবের কোনোটিকে এগিয়ে রাখে না, তবে প্রতিটিই কিছু করার পথ দেখায়। কম আয়ুটা যদি অন্যের হয়, তাহলে কারও বছর দেখে হিংসা করার কিছু নেই। প্রিয় কেউ চলে গেছে আর আমি রয়ে গেছি, এ নিয়ে অপরাধবোধেরও কিছু নেই। যদি তা আমার নিজের হয়, তাহলে গতকাল থেকে আমার হিসাবের একটা দিন চলে গেছে, আর তা লেখা হয়ে গেছে। আর যদি আত্মীয়তা রক্ষার কথা এখানে আসে, তাহলে আজ রাতেই কোনো আত্মীয়কে ফোন করা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Long or Short, Easy for Him",
          "bn": "দীর্ঘ বা ছোট, তাঁর জন্য সহজ"
        },
        "p": [
          {
            "en": "Inna dhalika 'ala Allahi yasir: that is easy for Allah. What is that? For at-Tabari it is the counting of His creatures' lives, the long and the short, none of it beyond Him. For al-Qurtubi and al-Baghawi it is the writing of terms and deeds. The reflection on 22:70 follows the same closing words elsewhere in the Qur'an.",
            "bn": "ইন্না যালিকা আলাল্লাহি ইয়াসীর: তা আল্লাহর জন্য সহজ। কী সহজ? তাবারীর কাছে তা হলো সৃষ্টির আয়ুর হিসাব রাখা, দীর্ঘ হোক বা ছোট, কোনোটাই তাঁর সাধ্যের বাইরে নয়। কুরতুবী ও বাগাভীর কাছে তা হলো মেয়াদ আর আমল লিখে রাখা। একই সমাপ্তি কুরআনের আর কোথায় কোথায় এসেছে, ২২:৭০ আয়াতের আলোচনায় তা আছে।"
          },
          {
            "en": "As-Sa'di takes the ease a step further. In 35:9 dead land brought to life was a likeness of the raising. Here he counts more proofs of it: a human being moved from stage to stage, and a knowledge that takes in the unborn and the length of lives. If all this is easy for Him, he says, bringing back the dead is easier still.",
            "bn": "সা'দী এই সহজতাকে আরেক ধাপ এগিয়ে নেন। ৩৫:৯ আয়াতে মৃত জমিন জীবিত হওয়া ছিল পুনরুত্থানের দৃষ্টান্ত। এখানে তিনি তার আরও দলিল গোনেন: মানুষের এক ধাপ থেকে আরেক ধাপে যাওয়া, আর এমন এক জ্ঞান, যার ভেতরে আছে মায়ের গর্ভের সন্তান আর আয়ুর কমা-বাড়া। তিনি বলেন, এ সবই যাঁর জন্য সহজ, মৃতদের ফিরিয়ে আনা তাঁর জন্য আরও সহজ।"
          },
          {
            "en": "The verse says easy for Allah, not easy for us. How long someone was given, and why it was not longer, may be the heaviest question a person carries, and nothing here asks him to find it light. The One who knew a life in the womb also knew its last hour, and lost none of what came between. Of every life, the long and the short, the verse has the same last word: that is easy for Allah.",
            "bn": "আয়াত বলছে, আল্লাহর জন্য সহজ। আমাদের জন্য সহজ, তা বলছে না। কেউ কতটুকু সময় পেল, কেন আরও পেল না, এ হয়তো মানুষের বয়ে বেড়ানো সবচেয়ে ভারী প্রশ্ন। তা হালকা ভাবতে এখানে কেউ বলছে না। মায়ের গর্ভে যিনি সেই জীবনকে জানতেন, তার শেষ মুহূর্তও তিনি জানতেন, মাঝখানের কিছুই তাঁর কাছে হারায়নি। দীর্ঘ হোক বা ছোট, প্রতিটি জীবনের বেলায় আয়াতের শেষ কথা একটাই: তা আল্লাহর জন্য সহজ।"
          }
        ]
      }
    ]
  },
  "35:12": {
    "sections": [
      {
        "h": {
          "en": "Between the Dust and the Sun",
          "bn": "মাটি আর সূর্যের মাঝখানে"
        },
        "p": [
          {
            "en": "Wa-ma yastawi al-bahran: and the two seas are not alike. The verse sits in the middle of a run of signs. Just before it, 35:11 tells how Allah created you from dust and then from a drop, and how no life is lengthened or shortened except in a record. Just after it, 35:13 turns to the night entering the day and the sun and moon made subject, and closes: that is Allah, your Lord, to Him belongs the dominion, and those you call on besides Him do not own even the skin of a date stone.",
            "bn": "ওয়া মা ইয়াসতাওয়িল বাহরান: আর দুই সাগর এক রকম নয়। আয়াতটি বসানো আছে নিদর্শনের এক ধারার মাঝখানে। ঠিক আগে ৩৫:১১ বলেছে, আল্লাহ তোমাদের সৃষ্টি করেছেন মাটি থেকে, তারপর শুক্রবিন্দু থেকে। কারও আয়ু বাড়ে বা কমে, সবই লেখা থাকে এক কিতাবে। ঠিক পরে ৩৫:১৩ চলে যায় রাতের দিনে ঢুকে পড়ায়, সূর্য আর চাঁদের বশ হয়ে চলায়। তারপর শেষ হয় এই কথায়: তিনিই আল্লাহ, তোমাদের রব, রাজত্ব তাঁরই। তাঁকে ছাড়া যাদের তোমরা ডাকো, তারা খেজুরের আঁটির পাতলা খোসারও মালিক নয়।"
          },
          {
            "en": "Ibn Kathir opens by saying that Allah is drawing attention here to His great power in creating things that differ. As-Sa'di calls the verse a report of His power, wisdom and mercy: He made the two seas for the good of the whole earthly world. Its scenes of fish, ornament, ships, bounty and thanks already have a page at 16:14, so this page keeps to what the verse adds: two waters that are not equal. The same words, wa-ma yastawi, return at 35:19 for the blind and the seeing; those fetched here that state the verse's purpose call it a sign of His power, and none joins the two.",
            "bn": "ইবন কাসীর শুরুতেই বলেন, ভিন্ন ভিন্ন জিনিস সৃষ্টিতে আল্লাহ এখানে নিজের মহান কুদরতের দিকে দৃষ্টি ফেরাচ্ছেন। সা'দীর ভাষায় আয়াতটি তাঁর কুদরত, হিকমত আর রহমতের খবর: দুই সাগর তিনি বানিয়েছেন পৃথিবীর গোটা জগতের কল্যাণে। মাছ, অলংকার, জাহাজ, অনুগ্রহ আর শোকরের দৃশ্যগুলো নিয়ে ১৬:১৪ আয়াতের পাতায় আগেই আলোচনা হয়েছে। এ পাতা তাই থাকছে আয়াতের নিজস্ব কথায়: দুই পানি সমান নয়। ওয়া মা ইয়াসতাওয়ি কথাটি ৩৫:১৯ আয়াতে আবার আসে, অন্ধ আর চক্ষুষ্মানের প্রসঙ্গে। তবে এ আয়াতের যেসব তাফসীর দেখা হয়েছে, তার মধ্যে যাঁরা আয়াতের উদ্দেশ্য বলেছেন, তাঁরা একে কুদরতের নিদর্শন হিসেবেই পড়েন। দুটোকে কেউ জোড়া দেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sweetest of the Sweet",
          "bn": "মিঠার চেয়েও মিঠা"
        },
        "p": [
          {
            "en": "At-Tabari restates the opening: the two seas are not of one level, so as to be equal. One of them is 'adhbun furat, and furat, he says, is the sweetest of the sweet. The other is milhun ujaj, which he names the water of the green sea, and ujaj is the bitter, the most salty of waters. He gives Qatada's gloss: ujaj is bitter. Al-Qurtubi begins his first point with Ibn 'Abbas (RA): furat is sweet and ujaj is bitter. Al-Baghawi, for his part, brings ad-Dahhak saying the same of ujaj.",
            "bn": "তাবারী শুরুর কথাটি খুলে বলেন: দুই সাগর এক মাপের নয় যে সমান হবে। একটি আযবুন ফুরাত, আর তাঁর ভাষায় ফুরাত মানে মিঠার মধ্যে সবচেয়ে মিঠা। অন্যটি মিলহুন উজাজ, যাকে তিনি বলেন সবুজ সাগরের পানি। উজাজ মানে তেতো, সব পানির মধ্যে সবচেয়ে লোনা। কাতাদার ব্যাখ্যাও তিনি আনেন: উজাজ মানে তেতো। কুরতুবী তাঁর প্রথম আলোচনা শুরু করেন ইবন আব্বাস (রাঃ)-এর কথা দিয়ে: ফুরাত মিঠা, উজাজ তেতো। বাগাভীও যাহহাকের সূত্রে উজাজের একই অর্থ আনেন।"
          },
          {
            "en": "Sa'ighun sharabuh, its drink goes down easily, is glossed by al-Baghawi as passing smoothly through the throat, wholesome, and the Muyassar adds that it takes the thirst away. For the other water al-Baghawi has intensely salty, and Ibn Kathir sets three words in a row: salt, zu'aq and bitter. Al-Qurtubi notes two readings in passing. Talha read malihun for milhun, and 'Isa and Ibn Abi Ishaq read sayyighun for sa'ighun. Read either way, the contrast stands: one water the throat welcomes, and one it turns away.",
            "bn": "সাইগুন শারাবুহু, যার পানীয় সহজে নেমে যায়। বাগাভী এর অর্থ করেন, গলা দিয়ে অনায়াসে নামে, তৃপ্তিকর। মুয়াসসার যোগ করে, তা তৃষ্ণা মিটিয়ে দেয়। অন্য পানির বেলায় বাগাভী বলেন প্রচণ্ড লোনা, আর ইবন কাসীর পরপর তিনটি শব্দ বসান: লোনা, যুআক, তেতো। কুরতুবী প্রসঙ্গক্রমে দুটি কিরাআত উল্লেখ করেন। তালহা মিলহুনের জায়গায় পড়েছেন মালিহুন, আর ঈসা ও ইবন আবী ইসহাক সাইগুনের জায়গায় পড়েছেন সাইয়িগুন। যেভাবেই পড়া হোক, বৈপরীত্য একই থাকে: এক পানিকে গলা সাদরে নেয়, অন্যটিকে ফিরিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Rivers Running Among People",
          "bn": "মানুষের মাঝে বয়ে চলা নদী"
        },
        "p": [
          {
            "en": "Which waters are these? The commentaries fetched for this verse answer without dispute. Ibn Kathir says the sweet is these rivers running among people, great and small, according to the need for them, in every region and city, in settled land, wilderness and desert. The salt, he says, is the still sea on which the great ships travel. As-Sa'di likewise sets the rivers against the sea, and al-Baghawi says simply that the two are the sweet and the salt.",
            "bn": "এ দুই পানি কোনগুলো? এ আয়াতের যেসব তাফসীর দেখা হয়েছে, সেগুলো বিতর্ক ছাড়াই উত্তর দেয়। ইবন কাসীরের মতে মিঠা পানি হলো মানুষের মাঝে বয়ে চলা এই নদীগুলো, ছোট-বড়, যেখানে যতটা দরকার। প্রতিটি অঞ্চলে, শহরে, জনপদে, প্রান্তরে আর মরুভূমিতে তারা বয়ে যায়। আর লোনা পানি, তাঁর ভাষায়, সেই স্থির সাগর, যার বুকে বড় বড় জাহাজ চলে। সা'দীও এক দিকে নদী আর অন্য দিকে সাগর রাখেন। বাগাভী সংক্ষেপে বলেন, দুটি হলো মিঠা আর লোনা।"
          },
          {
            "en": "That agreement is worth noticing. On 55:19, where two seas are let loose to meet, the commentators differ over which two are meant, and that page sets out their debate. No commentator fetched here raises the question, and at-Tabari plainly calls the salt the water of the green sea. The rivers that water a town and the sea that carries its trade are both in plain view, and the verse asks the listener to look at them side by side.",
            "bn": "এই মিলটুকু লক্ষ করার মতো। ৫৫:১৯ আয়াতে, যেখানে দুই সাগরকে মিলিত হতে ছেড়ে দেওয়া হয়েছে, কোন দুটি উদ্দেশ্য তা নিয়ে তাফসীরকারদের মতভেদ আছে। সে বিতর্ক ওই পাতায় আছে। এখানে দেখা কোনো তাফসীরকার সে প্রশ্ন তোলেন না, আর তাবারী সোজাসুজি লোনা পানিকে বলেন সবুজ সাগরের পানি। যে নদী কোনো শহরকে পানি দেয় আর যে সাগর তার বাণিজ্য বয়ে নেয়, দুটোই চোখের সামনে। আয়াত শ্রোতাকে দুটো পাশাপাশি রেখে দেখতে বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why He Left Them Unequal",
          "bn": "অমিলটুকু কেন রাখা হলো"
        },
        "p": [
          {
            "en": "As-Sa'di takes up the question the opening words invite: why are they not alike? Allah did not make them equal, he answers, because the general good requires it. The rivers must be sweet and palatable so that drinkers, planters and farmers can benefit from them. The sea must be salt and bitter, lest the air surrounding the earth be corrupted by the smells of the animals that die in the sea, and because it is still and does not flow, so that its saltness keeps it from changing.",
            "bn": "শুরুর কথাগুলো যে প্রশ্ন জাগায়, সা'দী সেটাই তোলেন: এরা এক রকম নয় কেন? তাঁর উত্তর, আল্লাহ এদের সমান করেননি, কারণ কল্যাণের দাবি তা-ই। নদীর পানি হওয়া চাই মিঠা আর সুপেয়, যাতে পানকারী, গাছ রোপণকারী আর চাষি তা থেকে উপকার পায়। আর সাগরের হওয়া চাই লোনা, তেতো। কারণ সাগরে যেসব প্রাণী মারা যায়, তাদের গন্ধে যেন পৃথিবীকে ঘিরে থাকা বাতাস নষ্ট না হয়। তা ছাড়া সাগর স্থির, বয়ে যায় না, তাই তার লবণই তাকে বদলে যাওয়া থেকে রক্ষা করে।"
          },
          {
            "en": "He gives one more reason: so that its animals may be better and more delicious, and that, he says, is why the verse goes on, and from each you eat fresh meat. These are as-Sa'di's reasons, given as his; this page makes no claim of its own about seawater. What stays with the reader is the shape of his answer. He does not leave the difference between the two waters as a bare fact. He reads it as wisdom and mercy, each water made as it is for someone's good.",
            "bn": "তিনি আরও একটি কারণ দেন: যাতে সাগরের প্রাণীগুলো আরও ভালো আর সুস্বাদু হয়। তাঁর মতে এ কারণেই আয়াত এরপর বলে, আর প্রত্যেকটি থেকে তোমরা তাজা গোশত খাও। কারণগুলো সা'দীর, তাঁর কথা হিসেবেই এখানে রাখা হলো। সাগরের পানি নিয়ে এ পাতা নিজে থেকে কোনো দাবি করছে না। পাঠকের মনে যা থেকে যায়, তা তাঁর উত্তরের ধরন। দুই পানির অমিলকে তিনি নিছক তথ্য হিসেবে ফেলে রাখেন না। তিনি একে পড়েন হিকমত আর রহমত হিসেবে: প্রতিটি পানি যেমন, তেমন করে বানানো হয়েছে কারও না কারও কল্যাণে।"
          },
          {
            "en": "The lesson reaches beyond water. Much in a life is unequal, in gifts, in temperaments, in the work that falls to different people, and it is easy to read all of it as unfairness. The verse sets two unlike things before us and then lists what each yields. A reader can try the same reading on his own surroundings. Before resenting that something is not like something else, ask what it was made for, and what would be lost if the two were the same.",
            "bn": "শিক্ষাটা পানির সীমা ছাড়িয়ে যায়। জীবনে অনেক কিছুই সমান নয়: নিয়ামত, স্বভাব, একেকজনের ভাগে পড়া কাজ। এসবকে খুব সহজেই অবিচার বলে মনে হয়। আয়াত দুটি অমিল জিনিস সামনে রাখে, তারপর গুনে গুনে বলে প্রত্যেকটি কী দেয়। পাঠকও নিজের চারপাশকে এভাবে পড়ে দেখতে পারেন। কোনো কিছু অন্য কিছুর মতো নয় বলে বিরক্ত হওয়ার আগে জিজ্ঞেস করুন, এটা কীসের জন্য বানানো, আর দুটো এক রকম হলে কী হারিয়ে যেত।"
          }
        ]
      },
      {
        "h": {
          "en": "Pearls From Which Water",
          "bn": "মুক্তা ওঠে কোন পানি থেকে"
        },
        "p": [
          {
            "en": "Wa-min kullin ta'kuluna lahman tariyya: and from each you eat fresh meat. On this clause al-Qurtubi reports no disagreement at all: the fish comes from both. At-Tabari says the same, fish from the sweet and from the salt, with Qatada's gloss, from both of them together. The next clause is harder. Wa-tastakhrijuna hilyatan talbasunaha, and you bring out ornament that you wear, seems by its place to come from each as well, yet at-Tabari says the pearls and coral are brought out of the salt.",
            "bn": "ওয়া মিন কুল্লিন তা'কুলূনা লাহমান তারিয়্যা: আর প্রত্যেকটি থেকে তোমরা তাজা গোশত খাও। এই অংশ নিয়ে কুরতুবী কোনো মতভেদই উল্লেখ করেন না: মাছ আসে দুটো থেকেই। তাবারীও তাই বলেন, মাছ মিঠা থেকেও, লোনা থেকেও, সঙ্গে কাতাদার ব্যাখ্যা: দুটো থেকেই একসঙ্গে। পরের অংশটা কঠিন। ওয়া তাসতাখরিজূনা হিলইয়াতান তালবাসূনাহা, আর তোমরা বের করো অলংকার, যা পরিধান করো। বাক্যে তার অবস্থান দেখে মনে হয়, এটাও প্রত্যেকটি থেকে। অথচ তাবারী বলেন, মুক্তা আর প্রবাল তোলা হয় লোনা পানি থেকে।"
          },
          {
            "en": "Al-Qurtubi sets out four answers. Abu Ishaq held that ornament comes only from the salt, and that from both is said because the two waters are mixed. Another said the shells that hold the pearl come from places where sweet and salt meet, since there are springs of sweet water in the sea, and the pearl comes out between them where they mingle; al-Baghawi gives this view too, introduced with it is said. A third answer, also introduced that way, is that it comes from the rain of the sky.",
            "bn": "কুরতুবী চারটি উত্তর সাজিয়ে দেন। আবূ ইসহাকের মত, অলংকার ওঠে কেবল লোনা থেকে, আর দুটো থেকে বলা হয়েছে কারণ দুই পানি মিশে থাকে। আরেকজন বলেন, মুক্তা ধরে রাখা ঝিনুক আসে সেসব জায়গা থেকে, যেখানে মিঠা আর লোনা মেলে। কারণ সাগরের ভেতরে মিঠা পানির ঝরনা আছে, আর দুইয়ের মিশে যাওয়ার জায়গায় মুক্তা বের হয়। বাগাভীও 'বলা হয়' বলে এই মত আনেন। তৃতীয় উত্তরও আসে 'বলা হয়' দিয়ে: তা আসে আকাশের বৃষ্টি থেকে।"
          },
          {
            "en": "The fourth is Muhammad ibn Yazid's: ornament comes from the salt alone. An-Nahhas, quoted by al-Qurtubi, called it the best of them. The two waters, he explains, are named together, and then something is said of only one of them, as in 28:73: of His mercy He made for you the night and the day, that you may rest in it and seek of His bounty. So here both waters share the fish, and the salt alone has the ornament. Al-Baghawi's own first line agrees: from the salt and not the sweet.",
            "bn": "চতুর্থ উত্তরটি মুহাম্মাদ ইবন ইয়াযীদের: অলংকার ওঠে শুধু লোনা থেকে। কুরতুবীর উদ্ধৃতিতে নাহহাস একে সবগুলোর মধ্যে সেরা বলেছেন। তাঁর ব্যাখ্যা, দুই পানির নাম একসঙ্গে নেওয়া হয়েছে, তারপর একটি কথা বলা হয়েছে কেবল একটির সম্পর্কে। যেমন ২৮:৭৩ আয়াতে: তিনি নিজ রহমতে তোমাদের জন্য রাত ও দিন বানিয়েছেন, যাতে তোমরা তাতে বিশ্রাম নাও আর তাঁর অনুগ্রহ খোঁজো। এখানেও তেমনি মাছে দুই পানিই শরিক, আর অলংকার কেবল লোনার। বাগাভীর নিজের প্রথম কথাও এর সঙ্গে মেলে: লোনা থেকে, মিঠা থেকে নয়।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the clause the other way. Drawing on Ruh al-Ma'ani, it says the words show that pearls form in both waters, far less in sweet water and far more in the sea, against the popular belief that they come only from the salt. On 16:14 al-Qurtubi had said the reverse: as far as is known, ornament is drawn only from the salt. Ibn Kathir simply sets the clause beside 55:22, out of both come pearl and coral. Each claim stays its author's; this page makes none about how pearls form.",
            "bn": "মাআরিফুল কুরআন অংশটি পড়ে উল্টো দিক থেকে। রূহুল মাআনীর সূত্রে তার বক্তব্য, শব্দগুলো দেখায় যে মুক্তা জন্মায় দুই পানিতেই, মিঠা পানিতে অনেক কম, সাগরে অনেক বেশি। প্রচলিত ধারণা হলো, মুক্তা আসে কেবল লোনা থেকে, আর এ কথা তার বিপরীত। ১৬:১৪ আয়াতে কুরতুবী বলেছিলেন ঠিক উল্টোটা: যতদূর জানা যায়, অলংকার তোলা হয় কেবল লোনা থেকে। ইবন কাসীর অংশটিকে শুধু ৫৫:২২ আয়াতের পাশে রাখেন: দুটো থেকেই বের হয় মুক্তা ও প্রবাল। প্রত্যেকের কথা তাঁরই নামে থাকল। মুক্তা কীভাবে জন্মায়, সে বিষয়ে এ পাতা নিজে কোনো দাবি করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Each Thing Worn Its Own Way",
          "bn": "যার যেখানে, সেখানেই পরা"
        },
        "p": [
          {
            "en": "Talbasunaha, that you wear, draws al-Qurtubi to the verb itself. It shows, he says, that the wearing of each thing is according to what it is: the ring goes on the finger, the bracelet on the arm, the necklace on the neck and the anklet on the foot. He then brings two reports that use the same verb broadly. In al-Bukhari and an-Nasa'i, he says, Ibn Sirin asked 'Ubayda whether spreading silk as a furnishing is like wearing it, and 'Ubayda said yes; that answer is his own, not a saying of the Prophet ﷺ.",
            "bn": "তালবাসূনাহা, যা তোমরা পরিধান করো, এই ক্রিয়াটিই কুরতুবীর নজর কাড়ে। তাঁর মতে শব্দটি দেখায়, প্রতিটি জিনিসের পরিধান তার নিজের ধরন অনুযায়ী। আংটি থাকে আঙুলে, বালা বাহুতে, হার গলায় আর নূপুর পায়ে। এরপর তিনি দুটি বর্ণনা আনেন, যেখানে একই ক্রিয়া এই প্রশস্ত অর্থে এসেছে। তাঁর ভাষায়, বুখারী ও নাসাঈতে আছে, ইবন সীরীন উবাইদাকে জিজ্ঞেস করেছিলেন, রেশম বিছানা হিসেবে বিছানো কি তা পরিধানেরই মতো? উবাইদা বলেছিলেন, হ্যাঁ। উত্তরটি উবাইদার নিজের, নবী ﷺ-এর বাণী নয়।"
          },
          {
            "en": "He also points to Anas's report in the Sahihs about a mat of his family's. In Sahih al-Bukhari (380), Anas (RA) describes it as darkened by long use, and the Arabic word for use there is lubisa, the verb of wearing. None of the commentaries fetched attaches a hadith of the Prophet ﷺ to this verse's meaning, and these reports serve only the sense of a word. No ruling on silk or jewellery is drawn from them here, just as the 16:14 page leaves its disputes over talbasunaha without a verdict.",
            "bn": "সহীহ গ্রন্থগুলো থেকে তিনি আনাস (রাঃ)-এর একটি বর্ণনার দিকেও ইঙ্গিত করেন, তাঁদের পরিবারের এক চাটাই নিয়ে। সহীহ বুখারীতে (৩৮০) আনাস (রাঃ) জানান, দীর্ঘ ব্যবহারে চাটাইটি কালো হয়ে গিয়েছিল। সেখানে ব্যবহারের আরবি শব্দটি লুবিসা, পরিধানেরই ক্রিয়া। এ আয়াতের অর্থের সঙ্গে নবী ﷺ-এর কোনো হাদীস দেখা কোনো তাফসীর জুড়ে দেয়নি। এই বর্ণনাগুলো এসেছে কেবল একটি শব্দের অর্থ বোঝাতে। রেশম বা অলংকার নিয়ে কোনো বিধান এখান থেকে টানা হচ্ছে না। ১৬:১৪ আয়াতের পাতাও তালবাসূনাহা নিয়ে মতভেদগুলো কোনো রায় ছাড়াই রেখে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "In It, or in Both",
          "bn": "এক পানিতে, না দুটোতেই"
        },
        "p": [
          {
            "en": "Wa-tara al-fulka fihi mawakhir: and you see the ships in it, cleaving through. The pronoun is singular, fihi, in it, though two waters have just been named. An-Nahhas, in al-Qurtubi, takes it strictly: the salt water alone is meant, otherwise He would have said fihima, in the two of them. At-Tabari reads it more widely: you see the ships in all those seas, cleaving the water with their breasts. The two readings are set here side by side, and neither is preferred.",
            "bn": "ওয়া তারাল ফুলকা ফীহি মাওয়াখির: আর তুমি দেখো তাতে জাহাজগুলো পানি চিরে চলছে। সর্বনামটি একবচন, ফীহি, তাতে, অথচ এইমাত্র দুই পানির নাম নেওয়া হয়েছে। কুরতুবীর উদ্ধৃতিতে নাহহাস একে কড়াভাবে পড়েন: এখানে শুধু লোনা পানি উদ্দেশ্য, নইলে বলা হতো ফীহিমা, দুটোর মধ্যে। তাবারী পড়েন আরও প্রশস্তভাবে: তুমি জাহাজগুলো দেখো ওই সব সাগরে, বুক দিয়ে পানি চিরে চলছে। দুই পাঠই এখানে পাশাপাশি রাখা হলো, কোনোটিকে প্রাধান্য দেওয়া হয়নি।"
          },
          {
            "en": "Ibn Kathir pictures the cleaving: the ship parts the water with its hayzum, the raised prow that resembles a bird's breast. Then li-tabtaghu min fadlih, that you may seek of His bounty. Mujahid, in al-Qurtubi, says it is trade by ship to distant lands in a short time; another view, introduced with it is said, makes it what is drawn out of the sea's ornament and caught of its fish. As-Sa'di sees the ships carrying travellers, their loads and their trade from region to region, and through that, he says, much of Allah's bounty comes.",
            "bn": "জাহাজ কীভাবে পানি চেরে, ইবন কাসীর তার ছবি আঁকেন: নিজের হাইযূম দিয়ে, অর্থাৎ সামনের উঁচু গলুই, যা দেখতে পাখির বুকের মতো। তারপর লিতাবতাগূ মিন ফাদলিহি: যাতে তোমরা তাঁর অনুগ্রহ খোঁজো। কুরতুবীর উদ্ধৃতিতে মুজাহিদ বলেন, এ হলো জাহাজে করে দূর দেশে বাণিজ্য, অল্প সময়ের মধ্যে। 'বলা হয়' দিয়ে আরেকটি মত আসে: সাগরের অলংকার থেকে যা তোলা হয় আর তার মাছ থেকে যা শিকার করা হয়। সা'দী দেখেন, জাহাজগুলো যাত্রী, তাদের মালপত্র আর বাণিজ্য বয়ে নিয়ে যায় এক অঞ্চল থেকে আরেক অঞ্চলে। তাঁর ভাষায়, এর মাধ্যমেই আল্লাহর অনুগ্রহের অনেক কিছু হাসিল হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Thanks for a Subdued Sea",
          "bn": "বশ মানা সাগরের শোকর"
        },
        "p": [
          {
            "en": "Wa-la'allakum tashkurun: and that perhaps you will give thanks. For what? Al-Qurtubi gives two answers: for the bounty He has given you, and, introduced with it is said, for His saving you from the sea's terror. Ibn Kathir reads it as thanks to your Lord for subjecting to you this mighty creation, the sea, so that you go about in it as you wish and travel wherever you want, and nothing of it is barred to you. At-Tabari adds the good provision and the splendid ornament He gave from it.",
            "bn": "ওয়া লা'আল্লাকুম তাশকুরূন: আর যাতে তোমরা শোকর করো। কীসের জন্য? কুরতুবী দুটি উত্তর দেন। এক, তিনি তাঁর অনুগ্রহ থেকে তোমাদের যা দিয়েছেন তার জন্য। আর 'বলা হয়' দিয়ে আনেন দ্বিতীয়টি: সাগরের বিভীষিকা থেকে তিনি তোমাদের যে বাঁচিয়েছেন তার জন্য। ইবন কাসীরের মতে এ হলো তোমাদের রবের শোকর, কারণ তিনি সাগরের মতো এক বিশাল সৃষ্টিকে তোমাদের বশ করে দিয়েছেন। তোমরা তাতে যেমন খুশি চলাফেরা করো, যেখানে চাও যাও, তার কিছুই তোমাদের জন্য রুদ্ধ নয়। তাবারী যোগ করেন সাগর থেকে দেওয়া উত্তম রিযক আর চমৎকার অলংকারের কথা।"
          },
          {
            "en": "The Muyassar sets one sentence before the thanks: in this is a proof of Allah's power and His oneness. That returns the verse to its place in the run of signs, which 35:13 closes by naming their Lord. The practice can start with a single glass of water, whose sweetness is easy to stop noticing. To say that this water is sweet, that one is not, and both are from Him, is a small step toward the thanks the verse hopes for. It ends on that hope, leaving the thanks for the listener to give.",
            "bn": "মুয়াসসার শোকরের আগে একটি বাক্য বসায়: এতে আছে আল্লাহর কুদরত আর তাঁর একত্বের প্রমাণ। এ কথা আয়াতটিকে ফিরিয়ে আনে নিদর্শনের সেই ধারায়, যা ৩৫:১৩ শেষ করে তাদের রবের নাম নিয়ে। চর্চা শুরু হতে পারে এক গ্লাস পানি দিয়েই, যার মিঠা স্বাদ খেয়াল করা খুব সহজেই বন্ধ হয়ে যায়। এই পানি মিঠা, ওই পানি নয়, আর দুটোই তাঁর দান: এটুকু বলতে পারা আয়াতের আশা করা শোকরের দিকে ছোট্ট এক পা। আয়াত শেষ হয় সেই আশাতেই, শোকরটা শ্রোতার হাতে ছেড়ে দিয়ে।"
          }
        ]
      }
    ]
  },
  "35:14": {
    "sections": [
      {
        "h": {
          "en": "Near Enough to Touch, Unhearing",
          "bn": "হাতের নাগালে, তবু শোনে না"
        },
        "p": [
          {
            "en": "The verses before this one walk through creation: winds and rain, dust and the womb, two seas, night and day, the sun and the moon. 35:13 then names the One behind it all, Allah your Lord, to whom the kingdom belongs, and says that those called on besides Him do not own even the skin of a date stone. 35:14 takes up the same people in the same breath. Having said what these objects of worship own, it now says, in eighteen Arabic words, what happens when somebody calls them.",
            "bn": "এর আগের আয়াতগুলো সৃষ্টিজগৎ ঘুরিয়ে দেখায়: বাতাস আর বৃষ্টি, মাটি আর মায়ের গর্ভ, দুই সমুদ্র, রাত আর দিন, সূর্য আর চাঁদ। তারপর ৩৫:১৩ জানায় এসবের পেছনে কে: তিনিই আল্লাহ, তোমাদের রব, রাজত্ব তাঁরই। আর তাঁকে ছাড়া যাদের ডাকা হয়, খেজুরের আঁটির পাতলা আবরণটুকুরও তারা মালিক নয়। ৩৫:১৪ একই কথার রেশ ধরে সেই মানুষদেরই সম্বোধন করে। এসব উপাস্যের মালিকানায় কী আছে, তা বলা হয়ে গেছে। এবার আঠারোটি আরবি শব্দে আসে, কেউ তাদের ডাকলে কী ঘটে।"
          },
          {
            "en": "Ar-Razi hears an answer to an argument. The idolaters, as he reports them, found honour in idols because people can come near them, look at them and lay their needs before them. The verse replies that these do not hear the call. He then sets beside it a phrase from 35:10: to Allah the good word ascends, so that He may hear it and accept it. In our own words: the nearness they could see brought them no hearing, while the word spoken to the Lord they could not see is received. The reflection on 35:10 follows that ascent.",
            "bn": "রাযী এ আয়াতে এক যুক্তির জবাব শুনতে পান। তাঁর বর্ণনায় মুশরিকরা মূর্তির মধ্যে সম্মান খুঁজত এ কারণে যে মূর্তির কাছে যাওয়া যায়, তাকে দেখা যায়, তার সামনে নিজের প্রয়োজন পেশ করা যায়। আয়াত বলে দিল, এরা ডাক শোনেই না। এর পাশে তিনি ৩৫:১০ আয়াতের কথাটি রাখেন: পবিত্র কথা আল্লাহর দিকে ওঠে, যাতে তিনি তা শোনেন ও কবুল করেন। আমাদের নিজের ভাষায়: চোখে দেখা নৈকট্য তাদের কোনো শ্রোতা এনে দেয়নি। অথচ যে রবকে তারা দেখত না, তাঁর উদ্দেশে বলা কথা ঠিকই গৃহীত হয়। সেই উপরে ওঠার কথা আছে ৩৫:১০ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Call Goes Unheard",
          "bn": "ডাক কেন পৌঁছায় না"
        },
        "p": [
          {
            "en": "The verse opens in tad'uhum la yasma'u du'a'akum: if you call them, they do not hear your call. Who are they? At-Tabari, Ibn Kathir, al-Qurtubi and az-Zamakhshari all give the reason in one word, jamad: lifeless matter. Ibn Kathir adds that there are no souls in them, and at-Tabari that they do not understand what you say to them. Al-Baghawi simply writes, if you call the idols. On this clause all of them speak of lifeless things, and the silence is the silence of an object.",
            "bn": "ইন তাদউহুম লা ইয়াসমাউ দুআআকুম: তোমরা তাদের ডাকলে তারা তোমাদের ডাক শোনে না। এই তারা কারা? তাবারী, ইবন কাসীর, কুরতুবী আর যামাখশারী সবাই একটি শব্দে কারণটা বলেন: জামাদ, অর্থাৎ জড় বস্তু। ইবন কাসীর যোগ করেন, এদের ভেতরে রূহ নেই। তাবারী যোগ করেন, তোমরা কী বলছ তা এরা বোঝে না। বাগাভী সোজা লেখেন, যদি মূর্তিগুলোকে ডাকো। এই বাক্যাংশে তাঁরা সবাই জড় বস্তুর কথাই বলেন, আর এই নীরবতা বস্তুরই নীরবতা।"
          },
          {
            "en": "Others draw the circle wider. As-Sa'di's list, given here in part, has lifeless things in it and also angels, who are occupied with obeying their Lord. Ma'arif al-Qur'an, on the group 35:14 to 35:17, speaks of idols and of prophets and angels whom people took as gods: idols have no ability to listen, while prophets and angels have it, yet they are not present everywhere and do not hear what everybody says. Al-Alusi allows both audiences, worshippers of idols alone, or along with them those who worshipped the angels, 'Isa (AS) and others brought near to Allah.",
            "bn": "অন্যরা পরিধিটা আরও বড় করে আঁকেন। যাদের ডাকা হয়, সা'দী তাদের একটি তালিকা দেন, এখানে তার কেবল একাংশ বলা হলো: তাতে জড় বস্তু যেমন আছে, তেমনি আছেন ফেরেশতারাও, যাঁরা নিজেদের রবের আনুগত্যে ব্যস্ত। মাআরিফুল কুরআন ৩৫:১৪ থেকে ৩৫:১৭ আয়াত একসঙ্গে আলোচনা করতে গিয়ে মূর্তির কথা বলে, আবার সেই নবী ও ফেরেশতাদের কথাও বলে, মানুষ যাঁদের উপাস্য বানিয়েছে। মূর্তির শোনার ক্ষমতাই নেই। নবী ও ফেরেশতাদের তা আছে, কিন্তু তাঁরা সব জায়গায় উপস্থিত নন, সবার সব কথাও শোনেন না। আলূসী দুই সম্ভাবনাই রাখেন: কথাটি শুধু মূর্তিপূজারিদের সঙ্গে, অথবা তাদের সঙ্গে তাদেরও, যারা ফেরেশতা, ঈসা (আঃ) ও আল্লাহর অন্য নৈকট্যপ্রাপ্তদের ইবাদত করত।"
          }
        ]
      },
      {
        "h": {
          "en": "Suppose They Could Hear",
          "bn": "ধরা যাক, শুনতে পেল"
        },
        "p": [
          {
            "en": "Wa law sami'u: and even if they heard. As-Sa'di, az-Zamakhshari and al-Muyassar all mark this as a supposition, something granted only for the sake of the argument. Why grant it at all? Ibn 'Ashur answers from the habits of the people addressed. They claimed that the idols did hear them, and that was why they talked to them and offered them praise. So the first clause, they do not hear, is not yet the proof, in his reading. It prepares the ground for the second, which meets them on what they themselves believed.",
            "bn": "ওয়া লাও সামিউ: আর যদি শুনতও। সা'দী, যামাখশারী ও মুয়াসসার তিন জায়গাতেই একে বলা হয়েছে নিছক ধরে নেওয়া কথা, যা কেবল যুক্তির খাতিরে মেনে নেওয়া। কিন্তু মেনে নেওয়াই বা কেন? ইবন আশূর এর উত্তর খোঁজেন সম্বোধিত মানুষদের অভ্যাসে। তাদের দাবি ছিল, মূর্তিরা তাদের কথা শোনে। সে জন্যই তারা মূর্তির সঙ্গে কথা বলত, তাদের গুণগান করত। তাই তাঁর পাঠে প্রথম বাক্যটি, অর্থাৎ তারা শোনে না, এখনো প্রমাণ নয়। এটি দ্বিতীয় বাক্যের জমি তৈরি করে, আর সেই দ্বিতীয় বাক্য তাদের ধরে তাদের নিজেদের বিশ্বাসের জায়গায়।"
          },
          {
            "en": "The proof, he says, rests on what they had seen. Time and again they had called the idols and heard no reply; time and again they had asked and the thing asked for did not come, though the idols stood in plain view with nothing in between. Ar-Razi makes the same point in his own way: people can dispute about whether an idol hears, since that is a matter for reasoning, but they could not say that it answers, for that would deny what their own senses told them.",
            "bn": "তাঁর মতে প্রমাণটা দাঁড়িয়ে আছে তাদের নিজের চোখে দেখা অভিজ্ঞতার উপর। কতবার তারা মূর্তিকে ডেকেছে, কোনো জবাব শোনেনি। কতবার কিছু চেয়েছে, সেই জিনিস আসেনি। অথচ মূর্তি দাঁড়িয়ে আছে চোখের সামনেই, মাঝখানে কোনো আড়াল নেই। রাযী একই কথা বলেন নিজের মতো করে। মূর্তি শোনে কি না, তা নিয়ে মানুষ তর্ক করতে পারে, কারণ সেটা বুদ্ধি দিয়ে বিচারের বিষয়। কিন্তু মূর্তি জবাব দেয়, এ কথা তারা বলতে পারত না। তাতে নিজেদের ইন্দ্রিয়ের সাক্ষ্যই অস্বীকার করা হতো।"
          }
        ]
      },
      {
        "h": {
          "en": "No Word Back, No Help",
          "bn": "কথাও ফেরে না, সাহায্যও না"
        },
        "p": [
          {
            "en": "Ma stajabu lakum: they would not answer you. What kind of answer is meant? At-Tabari takes it as speech. Were they given hearing and did they understand you, they still could not reply, because they do not speak, and not everyone who hears words finds it easy to answer them. Yet the report he then brings from Qatada turns to benefit: they would not accept that from you, nor would they be of use to you in it. Ibn Kathir's gloss is about ability: they have no power to do what you ask of them.",
            "bn": "মাস্তাজাবু লাকুম: তারা তোমাদের সাড়া দিত না। কোন ধরনের সাড়া? তাবারী একে নেন কথার জবাব হিসেবে। তাদের যদি শোনার শক্তি দেওয়াও হতো, তোমাদের কথা যদি বুঝতও, তবু জবাব দিতে পারত না, কারণ তারা কথা বলে না। আর কথা শুনতে পেলেই যে সবার পক্ষে জবাব দেওয়া সহজ হয়, তা-ও নয়। অথচ এরপর কাতাদার যে বর্ণনা তিনি আনেন, তা ঘুরে যায় উপকারের দিকে: তারা তোমাদের কাছ থেকে তা গ্রহণ করত না, এতে তোমাদের কোনো উপকারও করত না। ইবন কাসীরের ব্যাখ্যা সামর্থ্য নিয়ে: তোমরা যা চাও, তা করার ক্ষমতা তাদের নেই।"
          },
          {
            "en": "Ibn 'Ashur says the verb can carry both senses, replying to one who calls out and granting one who asks. Al-Qurtubi records one more reading, under the words it is said: had We given them minds and life so that they heard your call, they would have been more obedient to Allah than you are, and would not have answered you in disbelief. As-Sa'di gives two reasons side by side: they own nothing, and most of them are not pleased with the worship of those who worship them. Ma'arif al-Qur'an adds that they have no control over it, and cannot intercede with Allah for anyone without His permission.",
            "bn": "ইবন আশূর বলেন, ক্রিয়াটি দুই অর্থই ধরতে পারে: যে ডাকছে তার ডাকে জবাব দেওয়া, আর যে চাইছে তার চাওয়া পূরণ করা। কুরতুবী 'বলা হয়েছে' বলে আরও একটি পাঠ তুলে ধরেন: আমি যদি তাদের বুদ্ধি ও জীবন দিতাম আর তারা তোমাদের ডাক শুনত, তবে তারা তোমাদের চেয়ে আল্লাহর বেশি অনুগত হতো, কুফরির কাজে তোমাদের সাড়া দিত না। সা'দী দুটি কারণ পাশাপাশি রাখেন: তারা কোনো কিছুর মালিক নয়, আর যারা তাদের ইবাদত করে, তাদের সেই ইবাদতে তাদের অধিকাংশই সন্তুষ্ট নয়। মাআরিফুল কুরআন যোগ করে, যা চাওয়া হয় তার উপর তাদের কোনো নিয়ন্ত্রণ নেই, আর আল্লাহর অনুমতি ছাড়া কারও জন্য তাঁর কাছে সুপারিশও তারা করতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Your Partnership, Not Theirs",
          "bn": "শরীক বানানোর কাজটা তোমাদেরই"
        },
        "p": [
          {
            "en": "Wa yawma l-qiyamati yakfuruna bi-shirkikum: and on the Day of Resurrection they will deny your association. The verb comes from kufr, and here, Ibn 'Ashur says, it means a denial that carries dislike. He also points at the small ending -kum: the shirk is attached to those who did it. It is your making them partners in godhood with Allah. At-Tabari says the gods will disown ever having been a partner to Allah in this world, and he reports from Qatada that they will neither be pleased with it nor acknowledge it.",
            "bn": "ওয়া ইয়াওমাল কিয়ামাতি ইয়াকফুরূনা বিশিরকিকুম: আর কিয়ামতের দিন তারা তোমাদের শরীক করাকে অস্বীকার করবে। ক্রিয়াটি এসেছে কুফর থেকে। ইবন আশূর বলেন, এখানে এর অর্থ এমন অস্বীকার, যার সঙ্গে অপছন্দ মিশে আছে। শেষের ছোট্ট 'কুম' অংশটিও তিনি ধরিয়ে দেন। শিরককে জুড়ে দেওয়া হয়েছে তাদের সঙ্গে, যারা কাজটা করেছে। অর্থাৎ উপাস্য হওয়ায় তোমরাই তাদের আল্লাহর শরীক বানিয়েছ। তাবারী বলেন, দুনিয়ায় তারা কখনো আল্লাহর শরীক ছিল, উপাস্যরা সেদিন এ কথাই অস্বীকার করবে। কাতাদা থেকে তিনি বর্ণনা করেন, তারা এতে সন্তুষ্ট হবে না, একে স্বীকৃতিও দেবে না।"
          },
          {
            "en": "Al-Baghawi puts words to the denial: they will say, it was not us you were worshipping. That is the sentence of 10:28, and al-Baydawi cites it here too, beside another possibility, that they will admit the partnership was false. Ibn Kathir explains the line by two other passages, 46:5 to 46:6 and 19:81 to 19:82; the reflections on 10:28, 46:5, 46:6 and 19:82 take these up. Ar-Razi watches the direction of travel. The verse first shows that the idols bring no benefit in this world, and then that in the next they bring none either, but harm.",
            "bn": "বাগাভী অস্বীকারটিকে কথায় রূপ দেন: তারা বলবে, তোমরা আমাদের ইবাদত করতে না। এ কথা ১০:২৮ আয়াতের, আর বায়যাবীও সেটি এখানে আনেন। পাশে তিনি আরেকটি সম্ভাবনা রাখেন: তারা স্বীকার করবে যে এই শরীক বানানো ছিল বাতিল। ইবন কাসীর কথাটি বোঝান আরও দুই জায়গার আয়াত দিয়ে, ৪৬:৫ ও ৪৬:৬ এবং ১৯:৮১ ও ১৯:৮২। ১০:২৮, ৪৬:৫, ৪৬:৬ ও ১৯:৮২ আয়াতের আলোচনায় এগুলো বিস্তারিত আছে। রাযী খেয়াল করেন কথার গতিপথ। আয়াত প্রথমে দেখায়, মূর্তি দুনিয়ায় কোনো উপকার করে না। তারপর দেখায়, আখিরাতেও করবে না, বরং সেখানে তাদের দিক থেকে আসবে ক্ষতি।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Worshipped Speak Up",
          "bn": "যাদের ডাকা হতো, তারা যা বলবে"
        },
        "p": [
          {
            "en": "Al-Qurtubi first explains the denial as their rejecting that you ever worshipped them. It may belong, he then says, to those worshipped who have understanding: angels, jinn, prophets and devils. They will deny that what was done was right, and deny that they ever ordered it. His example is 'Isa (AS) in 5:116: it is not for me to say what I have no right to. The idols may be included as well, he says, in the sense that Allah gives them life so that they can announce that they are not worthy of worship. He allows both and does not choose between them.",
            "bn": "কুরতুবী প্রথমে অস্বীকারটি বোঝান এভাবে: তোমরা যে তাদের ইবাদত করেছিলে, সেটাই তারা মানবে না। তারপর বলেন, কথাটি সেই উপাস্যদের নিয়ে হতে পারে, যাদের বোধশক্তি আছে: ফেরেশতা, জিন, নবী ও শয়তান। যা করা হয়েছে তা ন্যায্য ছিল, এ কথা তারা অস্বীকার করবে। এর আদেশ তারা দিয়েছিল, সেটাও অস্বীকার করবে। তাঁর উদাহরণ ৫:১১৬ আয়াতে ঈসা (আঃ)-এর কথা: যা বলার অধিকার আমার নেই, তা বলা আমার সাজে না। মূর্তিও এর মধ্যে পড়তে পারে, তিনি বলেন। সে ক্ষেত্রে আল্লাহ তাদের জীবন দেবেন, যাতে তারা জানিয়ে দেয় যে তারা ইবাদতের যোগ্য নয়। দুটিকেই তিনি সম্ভব বলেন, কোনো একটিকে বেছে নেন না।"
          },
          {
            "en": "As-Sa'di gives the disowning the words of the angels in 34:41: exalted are You, You are our protector, not them. Al-Alusi remarks that if angels and their like are meant, their speaking needs no explanation. If idols are meant, Allah will make them able to talk, or else their condition itself will show the denial as clearly as speech. Our own note: no fault falls on an angel or a prophet in any of this. 'Isa (AS) and the angels are the ones clearing themselves of what others did in their name, and they turn to Allah to do it.",
            "bn": "এই দায়মুক্তির ভাষা হিসেবে সা'দী আনেন ৩৪:৪১ আয়াতে ফেরেশতাদের কথা: আপনি পবিত্র, আমাদের অভিভাবক আপনিই, তারা নয়। আলূসী বলেন, ফেরেশতা বা তাঁদের মতো কেউ উদ্দেশ্য হলে তাঁদের কথা বলায় বোঝানোর কিছু নেই। আর মূর্তি উদ্দেশ্য হলে আল্লাহ তাদের কথা বলার শক্তি দেবেন, অথবা তাদের অবস্থাটাই মুখের ভাষার মতো স্পষ্ট করে অস্বীকারটা দেখিয়ে দেবে। আমাদের নিজের একটি কথা: এসবের কোথাও কোনো ফেরেশতা বা নবীর উপর দোষ আসে না। অন্যেরা তাঁদের নামে যা করেছে, ঈসা (আঃ) ও ফেরেশতারা তা থেকে নিজেদের মুক্ত ঘোষণা করেন, আর সে কথা তাঁরা বলেন আল্লাহর কাছেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is the Aware One?",
          "bn": "সেই খবর রাখা সত্তা কে?"
        },
        "p": [
          {
            "en": "The verse could have stopped at the Day. It adds four more words: wa la yunabbi'uka mithlu khabir, and none informs you like one who is aware. At-Tabari takes the aware one to be Allah, from whom nothing that was or will be is hidden: no one can tell of these gods, and of what will pass between them and their worshippers, like Him. Ibn Kathir widens it to the outcomes of things and where they end. Qatada says, in Ibn Kathir's text, that He means Himself, and al-Baghawi phrases it in the first person: none informs you like Me.",
            "bn": "আয়াতটি কিয়ামতের কথাতেই থেমে যেতে পারত। কিন্তু আরও চারটি শব্দ যোগ হয়েছে: ওয়ালা ইউনাব্বিউকা মিসলু খাবীর, পূর্ণ খবর রাখেন এমন একজনের মতো করে কেউ আপনাকে জানাতে পারে না। তাবারীর মতে এই সত্তা আল্লাহ, যা হয়েছে বা হবে তার কিছুই যাঁর কাছে গোপন নয়। এই উপাস্যদের কথা, আর তাদের ও তাদের পূজারিদের মধ্যে যা ঘটবে সে কথা, তাঁর মতো করে কেউ বলতে পারে না। ইবন কাসীর একে সব বিষয়ের পরিণতি পর্যন্ত ছড়িয়ে দেন। ইবন কাসীরের উদ্ধৃতিতে কাতাদা বলেন, আল্লাহ এখানে নিজেকেই বুঝিয়েছেন। বাগাভী কথাটি সাজান উত্তম পুরুষে: আমার মতো করে কেউ আপনাকে জানায় না।"
          },
          {
            "en": "Al-Alusi also preserves a different view, from Ibn 'Atiyya. The phrase may complete the talk about the idols: no one informs you like one who tells you about itself, and the idols have told about themselves that they are not gods. Al-Alusi finds this far-fetched. Al-Qurtubi keeps to Allah but words the point differently: no one is more aware of Allah's creation than Allah. The word khabir in the verse has no al- before it, and Ibn 'Ashur thinks it was left indefinite, though one particular knower is meant, so that the sentence would be general.",
            "bn": "আলূসী ইবন আতিয়্যার একটি ভিন্ন মতও ধরে রেখেছেন। কথাটি মূর্তির আলোচনারই শেষ অংশ হতে পারে: নিজের সম্পর্কে যে নিজে জানায়, তার মতো করে কেউ আপনাকে জানায় না। আর মূর্তিরা তো নিজেদের সম্পর্কে জানিয়েই দিয়েছে যে তারা উপাস্য নয়। আলূসীর কাছে এ মত দূরবর্তী। কুরতুবী আল্লাহর অর্থেই থাকেন, তবে কথাটি বলেন অন্যভাবে: আল্লাহর সৃষ্টির খবর আল্লাহর চেয়ে বেশি কেউ রাখে না। আয়াতে খাবীর শব্দের আগে 'আল' নেই। ইবন আশূর মনে করেন, নির্দিষ্ট একজনই উদ্দেশ্য, তবু শব্দটি অনির্দিষ্ট রাখা হয়েছে, যাতে বাক্যটি ব্যাপক হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "News No Reasoning Could Reach",
          "bn": "যে খবর বুদ্ধি দিয়ে মেলে না"
        },
        "p": [
          {
            "en": "The you in yunabbi'uka is singular, and the commentators hear it in different ways. At-Tabari has Allah address the Prophet ﷺ by name, O Muhammad, and al-Muyassar writes, O Messenger. Ar-Razi allows that, and allows also that it is meant for nobody in particular: you who are listening, whoever you are. Ibn 'Ashur holds to the general sense, because the sentence was sent out the way proverbs are. He adds that the verb is built on naba', which is news of a grave and important event.",
            "bn": "ইউনাব্বিউকা শব্দের 'আপনাকে' একবচন, আর তাফসীরকারেরা এতে একাধিক শ্রোতা খুঁজে পান। তাবারীর ব্যাখ্যায় আল্লাহ এখানে নবী ﷺ-কে নাম ধরে সম্বোধন করেন, হে মুহাম্মাদ। মুয়াসসারে আছে, হে রাসূল। রাযী এ সম্ভাবনা রাখেন, আবার এটাও রাখেন যে কথাটি বিশেষ কারও জন্য নয়: হে শ্রোতা, আপনি যে-ই হোন। ইবন আশূর ব্যাপক অর্থেই থাকেন, কারণ বাক্যটি বলা হয়েছে প্রবাদের ধাঁচে। তিনি আরও বলেন, ক্রিয়াটি এসেছে নাবা থেকে, যার অর্থ গুরুতর ও গুরুত্বপূর্ণ ঘটনার খবর।"
          },
          {
            "en": "Why does such a sentence close the verse? Ar-Razi explains it through the first of his two addressees. That wood and stone should speak on the Day of Resurrection and call their worshipper a liar is not something reason alone could discover; it is known only because Allah has told it. It sounds astonishing, and it is just as He said, because the One who reports it is aware. As-Sa'di turns that into counsel: be as certain of this matter as if you had seen it with your own eyes, and let no doubt into it.",
            "bn": "আয়াতের শেষে এমন বাক্য কেন? দুই সম্ভাব্য শ্রোতার প্রথমজনের প্রসঙ্গে রাযী তা বুঝিয়ে দেন। কিয়ামতের দিন কাঠ আর পাথর কথা বলবে, নিজের পূজারিকে মিথ্যাবাদী বলবে, শুধু বুদ্ধি খাটিয়ে এ কথা জানার উপায় নেই। জানা গেছে কেবল আল্লাহ জানিয়েছেন বলে। শুনতে আশ্চর্য লাগে, তবু তিনি যেমন বলেছেন ঠিক তেমনই হবে, কারণ খবরটা দিচ্ছেন এমন একজন যিনি সব খবর রাখেন। সা'দী এখান থেকে উপদেশ টানেন: বিষয়টিতে এমন নিশ্চিত থাকুন যেন নিজের চোখে দেখেছেন, কোনো সন্দেহকে জায়গা দেবেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Turning Toward a Living Answer",
          "bn": "যিনি সাড়া দেন, তাঁর দিকে ফেরা"
        },
        "p": [
          {
            "en": "At-Tabari draws a question out of the verse: how can you worship besides Allah what has this description, with no benefit for you and no power to harm you, and leave the worship of Him in whose hand are your benefit and your harm, who created you and blessed you? He addresses it to the idol worshippers of that time, of whom the verse speaks. The verse describes what it describes, and it licenses nothing against any living person or community: no mockery of anyone's worship, no insult, and no charge laid against a fellow believer.",
            "bn": "তাবারী আয়াতটি থেকে একটি প্রশ্ন বের করে আনেন। যার অবস্থা এই, যার কাছে তোমাদের কোনো উপকার নেই, তোমাদের ক্ষতি করার ক্ষমতাও নেই, আল্লাহকে ছেড়ে তার ইবাদত কীভাবে করো? আর তাঁর ইবাদত কীভাবে ছেড়ে দাও, যাঁর হাতে তোমাদের উপকার ও ক্ষতি, যিনি তোমাদের সৃষ্টি করেছেন, নিয়ামত দিয়েছেন? প্রশ্নটি তিনি রাখেন সেই সময়ের মূর্তিপূজারিদের সামনে, যাদের কথা আয়াতে আছে। আয়াত যা বর্ণনা করে, তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না: কারও উপাসনা নিয়ে বিদ্রূপ নয়, অপমান নয়, কোনো মুমিন ভাইবোনের বিরুদ্ধে অভিযোগও নয়।"
          },
          {
            "en": "None of the commentaries read here attaches a hadith or an occasion of revelation to 35:14, so none is quoted. What the verse leaves behind is a direction. Everything it denies to others, hearing, answering and standing by the caller on the Day, makes a reader look for the One who has it, and 2:186 gives His own word: I am near, I answer the call of the caller when he calls on Me.",
            "bn": "এখানে পড়া তাফসীরগুলোর কোনোটিই ৩৫:১৪ আয়াতের সঙ্গে কোনো হাদীস বা নাযিলের উপলক্ষ জুড়ে দেয়নি, তাই এখানে কোনো হাদীস উদ্ধৃত হলো না। আয়াতটি পাঠকের হাতে দিয়ে যায় একটা দিক। শোনা, সাড়া দেওয়া, কিয়ামতের দিন পাশে থাকা, এর সবই এখানে অন্যদের বেলায় নাকচ হয়ে গেছে। তখন মন খোঁজে তাঁকে, যাঁর কাছে এসব আছে। ২:১৮৬ আয়াতে তাঁর নিজের কথা: আমি কাছেই আছি, যে ডাকে আমি তার ডাকে সাড়া দিই, যখন সে আমাকে ডাকে।"
          },
          {
            "en": "If you have long asked Allah for something and seen nothing yet, this verse is not speaking about your prayer. Its words, they would not answer you, are said of what people called on besides Him, never of Him. The reflections on 2:186 and 40:60 stay with the call that seems unanswered; commentators quoted there say the response may come in another form than the thing asked, or be stored for the Hereafter. So call on Him today about one thing you have been carrying in silence, and call as someone who is heard.",
            "bn": "আপনি হয়তো বহুদিন ধরে আল্লাহর কাছে কিছু চাইছেন, এখনো কিছুই দেখেননি। এ আয়াত আপনার সেই দোয়ার কথা বলছে না। তারা সাড়া দিত না, এ কথা বলা হয়েছে তাদের নিয়ে, আল্লাহকে ছেড়ে মানুষ যাদের ডাকত; আল্লাহকে নিয়ে কখনো নয়। যে ডাকের উত্তর আসেনি বলে মনে হয়, তার কথা আছে ২:১৮৬ ও ৪০:৬০ আয়াতের আলোচনায়। সেখানে উদ্ধৃত তাফসীরকারেরা বলেন, সাড়া আসতে পারে চাওয়া জিনিসের বদলে অন্য কোনো রূপে, অথবা তা জমা থাকতে পারে আখিরাতের জন্য। তাই যে একটি কথা এতদিন চুপচাপ বয়ে বেড়াচ্ছেন, আজ সেটা নিয়েই তাঁকে ডাকুন। ডাকুন এই বিশ্বাসে যে আপনার ডাক শোনা হচ্ছে।"
          }
        ]
      }
    ]
  },
  "35:15": {
    "sections": [
      {
        "h": {
          "en": "Addressed to Everyone Alive",
          "bn": "জীবিত প্রত্যেকের উদ্দেশে"
        },
        "p": [
          {
            "en": "The verse opens with ya ayyuha an-nas, O mankind, and as-Sa'di reads the address at its full width: Allah speaks to all people and tells them of their condition and their description. No group is set apart, believers or others. The verse also comes straight after two that describe those invoked besides Allah: they do not own even the thin skin of a date stone (35:13), and if called they do not hear, and if they heard they would not answer (35:14).",
            "bn": "আয়াতের শুরু ইয়া আইয়ুহান নাস, হে মানুষ। সা'দী এই ডাককে পুরো বিস্তারে পড়েন: আল্লাহ এখানে সব মানুষকে সম্বোধন করছেন, আর তাদের জানিয়ে দিচ্ছেন তাদের আসল অবস্থা ও পরিচয়। মুমিন হোক বা অন্য কেউ, কাউকে আলাদা করে রাখা হয়নি। আয়াতটি এসেছে এমন দুটি আয়াতের ঠিক পরে, যেগুলো আল্লাহ ছাড়া অন্য যাদের ডাকা হয় তাদের কথা বলে। খেজুরের আঁটির পাতলা আবরণটুকুরও তারা মালিক নয় (৩৫:১৩)। ডাকলে তারা শোনে না, আর শুনলেও সাড়া দিতে পারে না (৩৫:১৪)।"
          },
          {
            "en": "Against that backdrop the verse turns to the one doing the calling. The invoked ones were shown to be powerless; now the caller is told that he, too, is needy, and needy of one address only. In ten Arabic words the verse states two facts, one about the listener and one about Allah, and leaves no third party standing between them. Everything the commentators say unfolds those two facts: what it means to be faqir, and what it means that the One you need is Ghani and Hamid.",
            "bn": "এই পটভূমিতে আয়াতটি এবার ফেরে যে ডাকছে তার দিকে। যাদের ডাকা হয়, তাদের অক্ষমতা আগেই দেখানো হয়েছে। এখন যারা ডাকে, তাদের বলা হচ্ছে: তোমরাও অভাবী, আর তোমাদের অভাব মেটানোর ঠিকানা একটাই। মাত্র দশটি আরবি শব্দে আয়াতটি দুটি সত্য জানায়। একটি শ্রোতার সম্পর্কে, অন্যটি আল্লাহর সম্পর্কে। এ দুয়ের মাঝখানে তৃতীয় কারও দাঁড়ানোর জায়গা রাখে না। তাফসীরকারেরা যা বলেছেন, সবই এই দুই সত্যের ব্যাখ্যা: ফকীর হওয়ার মানে কী, আর যাঁর কাছে আপনার প্রয়োজন, তিনি গানী ও হামীদ হওয়ার মানে কী।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Merely Some of the Poor",
          "bn": "কিছু অভাবীর একজন নয়"
        },
        "p": [
          {
            "en": "Antumu al-fuqara'u ila Allah: you are the poor towards Allah. Al-Qurtubi quotes al-Zamakhshari, who asks why al-fuqara' carries the definite article. His answer: it shows people that, because their need of Him is so intense, they are the very kind called poor, even though every creature, human or not, needs Him. Had the word been indefinite, he says, the sense would only have been that you are some among the poor. The article does not narrow the circle; it deepens the description.",
            "bn": "আনতুমুল ফুকারাউ ইলাল্লাহ: তোমরাই আল্লাহর প্রতি অভাবী। কুরতুবী এখানে যামাখশারীর একটি প্রশ্ন উদ্ধৃত করেন: ফুকারা শব্দে নির্দিষ্টবাচক আল কেন? যামাখশারীর জবাব, আল্লাহর প্রতি মানুষের অভাব এত তীব্র যে তারাই যেন অভাবী জাতটার আসল নমুনা। অথচ মানুষ হোক বা অন্য কিছু, সব সৃষ্টিই তাঁর মুখাপেক্ষী। তিনি বলেন, শব্দটা অনির্দিষ্ট থাকলে অর্থ দাঁড়াত কেবল এটুকু: তোমরা অভাবীদের কয়েকজন। তাই এই আল গণ্ডিকে ছোট করে না, বর্ণনাটাকে গভীর করে।"
          },
          {
            "en": "Why single out human beings when everything needs Him? Al-Zamakhshari's reason is that poverty follows weakness, and the weaker the needy one, the poorer he is. Allah has testified to human weakness, he adds, and he cites two verses: wa khuliqa al-insanu da'ifa, man was created weak (4:28), and Allah is the One who created you from weakness (30:54). That second verse goes on to trace a life from weakness to strength, and then back to weakness and grey hair.",
            "bn": "সবকিছুই যখন তাঁর মুখাপেক্ষী, তখন আলাদা করে মানুষের কথা কেন? যামাখশারীর যুক্তি হলো, অভাব আসে দুর্বলতার পিছু পিছু। যে যত দুর্বল, সে তত বেশি অভাবী। আর মানুষের দুর্বলতার সাক্ষ্য আল্লাহ নিজেই দিয়েছেন। এখানে তিনি দুটি আয়াত আনেন। একটি ওয়া খুলিকাল ইনসানু দাঈফা, মানুষকে সৃষ্টি করা হয়েছে দুর্বল করে (৪:২৮)। অন্যটি, আল্লাহ তিনিই, যিনি তোমাদের সৃষ্টি করেছেন দুর্বলতা থেকে (৩০:৫৪)। ওই আয়াত এরপর গোটা জীবনের ছবি আঁকে: দুর্বলতা থেকে শক্তি, তারপর আবার দুর্বলতা আর বার্ধক্য।"
          },
          {
            "en": "Al-Baghawi is brief. He glosses ila Allah as towards the bounty of Allah, and defines the faqir simply as al-muhtaj, the one in need. Al-Qurtubi's own gloss is close: those in need of Him for your continued existence and in all your states. On these readings the word reaches well beyond empty pockets. What a person lacks is the ability to go on existing, and to manage any of his states, without Him, whatever he happens to own.",
            "bn": "বাগাভী অল্প কথায় সারেন। তাঁর মতে ইলাল্লাহ মানে আল্লাহর অনুগ্রহের দিকে, আর ফকীর মানে কেবল মুহতাজ, অর্থাৎ যার প্রয়োজন আছে। কুরতুবীর নিজের ব্যাখ্যাও কাছাকাছি: তোমাদের টিকে থাকায় আর তোমাদের সব অবস্থায় তোমরা তাঁর মুখাপেক্ষী। এই ব্যাখ্যাগুলোতে শব্দটি খালি পকেটের অনেক বাইরে চলে যায়। মানুষের হাতে যা-ই থাকুক, তাঁকে ছাড়া টিকে থাকার ক্ষমতা তার নেই। নিজের কোনো একটা অবস্থাও সে নিজে সামলাতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "In Every Movement and Stillness",
          "bn": "প্রতিটি নড়াচড়া ও স্থিরতায়"
        },
        "p": [
          {
            "en": "Ibn Kathir begins with the frame of the whole verse: Allah tells of His being free of need of everything besides Him, and of the need of all creatures for Him and their humility before Him. On the phrase itself he says they need Him in every movement and every stillness, while He is free of need of them in His very essence. The Muyassar puts the same thing in terms of time: you need Allah in everything, and cannot do without Him for the blink of an eye.",
            "bn": "ইবন কাসীর শুরু করেন গোটা আয়াতের কাঠামো দিয়ে। আল্লাহ জানাচ্ছেন, তিনি নিজে আর সবকিছু থেকে অমুখাপেক্ষী, আর সব সৃষ্টি তাঁর মুখাপেক্ষী, তাঁর সামনে বিনীত। মূল বাক্যটির ব্যাখ্যায় তিনি বলেন, প্রতিটি নড়াচড়ায় আর প্রতিটি স্থির থাকায় তারা তাঁর মুখাপেক্ষী। অথচ তিনি সত্তাগতভাবেই তাদের থেকে অমুখাপেক্ষী। মুয়াসসার একই কথা বলে সময়ের হিসাবে: সবকিছুতে তোমরা আল্লাহর মুখাপেক্ষী। চোখের এক পলকের জন্যও তাঁকে ছাড়া তোমাদের চলে না।"
          },
          {
            "en": "At-Tabari turns the description into a summons. You are people of need and poverty towards your Lord, he paraphrases, so worship Him, and hasten towards what pleases Him; He will enrich you out of your poverty, and your needs will be met with Him. In his reading the verse is more than a statement of fact. Need is named so that it can be carried to the right door, and the first half of the verse holds an instruction folded inside a description.",
            "bn": "তাবারী বর্ণনাটিকে বানিয়ে দেন একটি ডাক। তাঁর ভাষ্যে কথাটা এমন: তোমরা তোমাদের রবের প্রতি অভাব ও প্রয়োজনের মানুষ। তাই তাঁরই ইবাদত করো, তাঁর সন্তুষ্টির দিকে ছুটে যাও। তিনি তোমাদের অভাব দূর করে দেবেন, তাঁর কাছেই তোমাদের প্রয়োজন পূরণ হবে। তাবারীর পাঠে আয়াতটি শুধু একটা তথ্য জানায় না। অভাবের নাম নেওয়া হয়েছে, যাতে মানুষ তা নিয়ে ঠিক দরজায় যায়। আয়াতের প্রথম অর্ধেকে তাই বর্ণনার ভেতরেই ভাঁজ করা আছে একটি নির্দেশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Need Counted Item by Item",
          "bn": "এক এক করে অভাবের হিসাব"
        },
        "p": [
          {
            "en": "As-Sa'di gives the fullest account. People are poor towards Allah in every respect, he writes, and he names the respects in turn. They are poor in being brought into existence, for without His bringing them into being they would not exist. They are poor in being equipped with faculties, organs and limbs, without which they would be ready for no work at all. They are poor in being supplied with food, provision and blessings outward and inward, none of which would reach them but for His favour, kindness and easing of affairs.",
            "bn": "সবচেয়ে বিস্তারিত হিসাব দেন সা'দী। তিনি লেখেন, মানুষ সব দিক থেকেই আল্লাহর প্রতি অভাবী, তারপর এক এক করে দিকগুলো গোনান। অস্তিত্বে আসার জন্য তারা তাঁর মুখাপেক্ষী; তিনি অস্তিত্ব না দিলে তারা থাকতই না। শক্তি, অঙ্গপ্রত্যঙ্গ আর হাত-পা দিয়ে সাজিয়ে দেওয়ার জন্য তারা তাঁর মুখাপেক্ষী; সেগুলো ছাড়া কোনো কাজের জন্যই তারা তৈরি হতো না। খাবার, রিযিক আর প্রকাশ্য ও গোপন নিয়ামতের জোগানের জন্যও তারা তাঁর মুখাপেক্ষী। তাঁর অনুগ্রহ, দয়া আর কাজ সহজ করে দেওয়া না থাকলে এর কিছুই তাদের কাছে পৌঁছাত না।"
          },
          {
            "en": "They are poor, he continues, in having harms turned away, hardships pushed back and distress lifted; without that, hardship would simply go on. They are poor towards Him in their nurture, in every kind of upbringing and ordering of their affairs. And they are poor towards Him in their devotion to Him as God, their love of Him, their worship and their sincerity in it. Had He not granted them success in that, they would perish, and their souls, hearts and states would be ruined.",
            "bn": "তিনি আরও বলেন, বিপদ সরিয়ে দেওয়া, কষ্ট ঠেকিয়ে রাখা আর দুশ্চিন্তা দূর করার জন্যও তারা তাঁর মুখাপেক্ষী। তিনি তা না করলে কষ্ট লেগেই থাকত। লালন-পালনে, নানা রকম যত্ন আর কাজের ব্যবস্থাপনায় তারা তাঁর মুখাপেক্ষী। তাঁকে ইলাহ হিসেবে মানা, তাঁকে ভালোবাসা, তাঁর ইবাদত করা আর সেই ইবাদতে ইখলাস রাখার বেলাতেও তারা তাঁর মুখাপেক্ষী। এর তাওফীক তিনি না দিলে তারা ধ্বংস হয়ে যেত। তাদের রুহ, অন্তর আর জীবনের হাল সব নষ্ট হয়ে যেত।"
          },
          {
            "en": "The last item is knowledge: they are poor towards Him in being taught what they do not know and in acting on what sets them right. Without His teaching they would not learn, and without His granting success they would not become sound. Then as-Sa'di gathers the list into a single claim. They are poor towards Him in their very essence, in every sense and from every angle, whether or not they feel some kinds of that poverty. Need, on this account, does not wait to be felt.",
            "bn": "শেষ দিকটি জ্ঞানের। যা তারা জানে না তা শেখার জন্য, আর যা তাদের ভালো করে সে অনুযায়ী আমল করার জন্য তারা তাঁর মুখাপেক্ষী। তিনি না শেখালে তারা শিখত না, তিনি তাওফীক না দিলে তারা শুধরাত না। এরপর সা'দী গোটা তালিকাকে এক কথায় বেঁধে দেন: মানুষ সত্তাগতভাবেই তাঁর মুখাপেক্ষী, সব অর্থে আর সব বিবেচনায়। এই অভাবের কোনো কোনো রূপ তারা টের পাক বা না পাক, তাতে কিছু বদলায় না। অভাব তাই অনুভূত হওয়ার অপেক্ষায় বসে থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Keeping One's Need in Sight",
          "bn": "নিজের অভাব চোখে রাখা"
        },
        "p": [
          {
            "en": "Here as-Sa'di draws the distinction that turns the verse into a way of living. Everyone is needy, but the one granted success, al-muwaffaq, is the one who keeps witnessing his own poverty in every state of his religion and his worldly life. He humbles himself before Allah, asks Him not to leave him to himself for the blink of an eye, and asks for help in all his affairs, carrying this awareness with him at every moment.",
            "bn": "এখানে সা'দী এমন একটি পার্থক্য দেখান, যা আয়াতটিকে জীবনযাপনের পথ বানিয়ে দেয়। অভাবী তো সবাই। কিন্তু যাকে তাওফীক দেওয়া হয়েছে, সেই মুওয়াফফাক হলো ওই ব্যক্তি, যে দীন ও দুনিয়ার প্রতিটি অবস্থায় নিজের অভাব চোখের সামনে দেখতে থাকে। সে আল্লাহর সামনে নিজেকে ছোট করে, কাকুতি জানায়। চোখের এক পলকের জন্যও যেন তাকে নিজের হাতে ছেড়ে দেওয়া না হয়, এই দুআ করে। সব কাজে তাঁর সাহায্য চায়, আর এই বোধ প্রতিটি মুহূর্তে সঙ্গে রাখে।"
          },
          {
            "en": "Such a person, as-Sa'di says, is the more deserving of complete help from his Lord and God, who is more merciful to him than a mother to her child. Reading the verse makes no one needier; the need was already total. What changes is whether it is seen. With as-Sa'di, the honest admission of dependence is not a weakness to hide but the very posture in which full help is most fitting.",
            "bn": "সা'দী বলেন, এমন মানুষই তার রব ও ইলাহর কাছ থেকে পূর্ণ সাহায্যের বেশি উপযুক্ত। আর সেই রব তার প্রতি সন্তানের প্রতি মায়ের চেয়েও বেশি দয়ালু। আয়াত পড়লে কেউ নতুন করে বেশি অভাবী হয়ে যায় না, অভাব তো আগে থেকেই পুরোপুরি ছিল। বদলায় শুধু এটুকু: সেই অভাব চোখে পড়ে কি না। সা'দীর চোখে নিজের নির্ভরতা খোলাখুলি মেনে নেওয়া লুকানোর মতো দুর্বলতা নয়। বরং ঠিক এই অবস্থাতেই পূর্ণ সাহায্য সবচেয়ে মানানসই।"
          }
        ]
      },
      {
        "h": {
          "en": "Free of Every Need",
          "bn": "সকল প্রয়োজনের ঊর্ধ্বে"
        },
        "p": [
          {
            "en": "Wallahu huwa al-ghaniyy: and Allah, He is the Free of need. At-Tabari spells out what He is free of: your worship of Him and your service, and every other thing, whether from you or from anyone else. Ibn Kathir reads the phrase as a statement of uniqueness: He alone is singular in being free of need, with no partner in it. Al-Baghawi says He is free of need of His creation.",
            "bn": "ওয়াল্লাহু হুওয়াল গানিয়্য: আর আল্লাহ, তিনিই অমুখাপেক্ষী। তিনি কিসের মুখাপেক্ষী নন, তাবারী তা খুলে বলেন: তোমাদের ইবাদত আর সেবার, এবং তোমাদের বা অন্য কারও কাছ থেকে আসা অন্য যেকোনো কিছুর। ইবন কাসীর বাক্যটিকে পড়েন একচ্ছত্রতার ঘোষণা হিসেবে: অমুখাপেক্ষিতায় তিনি একা, এতে তাঁর কোনো শরীক নেই। বাগাভী বলেন, তিনি তাঁর সৃষ্টির মুখাপেক্ষী নন।"
          },
          {
            "en": "As-Sa'di defines al-Ghaniyy as the One who has complete richness from every aspect. He does not need what His creation needs, and lacks nothing that creatures lack, because His attributes are perfect, all of them attributes of perfection and qualities of majesty. Then he adds a line that changes the angle: part of His richness is that He made creation rich, in this world and the next. On this reading His freedom from need is also the source of whatever richness anyone else has.",
            "bn": "সা'দী আল-গানিয়্যের সংজ্ঞা দেন এভাবে: যাঁর আছে সব দিক থেকে পূর্ণ অমুখাপেক্ষিতা। সৃষ্টির যা লাগে, তাঁর তা লাগে না। সৃষ্টি যার অভাবে ভোগে, তিনি তার কোনো কিছুর অভাবী নন। কারণ তাঁর গুণাবলি পূর্ণ, সবই পূর্ণতা ও মহিমার গুণ। তারপর সা'দী এমন একটা কথা যোগ করেন, যা দৃষ্টিকোণটাই বদলে দেয়: তাঁর অমুখাপেক্ষিতারই একটা দিক হলো, তিনি দুনিয়া ও আখিরাতে সৃষ্টিকে সচ্ছল করেছেন। এই পাঠে তাঁর অভাবহীনতাই অন্য সবার যা কিছু সচ্ছলতা, তার উৎস।"
          },
          {
            "en": "Al-Qurtubi adds two notes on the wording. The little word huwa, He, between Allah and al-Ghaniyy, can be taken as an extra word with no grammatical position of its own, or as the subject of a new clause. And where al-fuqara'u meets ila, two hamzas come together; softening the second, al-Khalil judged, is the best of the ways, though softening the first alone, softening both, or pronouncing both in full is also permitted.",
            "bn": "শব্দগঠন নিয়ে কুরতুবী দুটি টীকা যোগ করেন। আল্লাহ আর আল-গানিয়্যের মাঝখানের ছোট্ট শব্দ হুওয়া, অর্থাৎ তিনি, দুইভাবে ধরা যায়। এক, অতিরিক্ত শব্দ হিসেবে, ব্যাকরণে যার আলাদা কোনো অবস্থান নেই। দুই, নতুন বাক্যের উদ্দেশ্য হিসেবে। আর আল-ফুকারাউ যেখানে ইলা-র সঙ্গে মেশে, সেখানে দুটি হামযা পাশাপাশি আসে। খলীলের মতে দ্বিতীয়টিকে হালকা করে পড়াই সবচেয়ে উত্তম। তবে শুধু প্রথমটি হালকা করা, দুটিই হালকা করা, কিংবা দুটিই পূর্ণ উচ্চারণে পড়াও বৈধ।"
          }
        ]
      },
      {
        "h": {
          "en": "Rich and Worthy of Praise",
          "bn": "ধনী, আবার প্রশংসার যোগ্য"
        },
        "p": [
          {
            "en": "Al-Zamakhshari, as al-Qurtubi quotes him, asks a second question: the poor have been set against the Rich, so what does al-Hamid add? His answer starts from ordinary life. Not every rich person benefits others through his wealth; that happens only when the rich one is generous and gives. When he gives, those he gives to praise him, and he has earned their praise. So al-Hamid is named to show that Allah is the Rich whose richness benefits His creation, the Generous who bestows on them and deserves their praise.",
            "bn": "কুরতুবীর উদ্ধৃতিতে যামাখশারী দ্বিতীয় একটি প্রশ্ন তোলেন: অভাবীদের বিপরীতে তো গানী এসেই গেছে, তাহলে হামীদ কী যোগ করে? জবাব তিনি শুরু করেন রোজকার অভিজ্ঞতা থেকে। প্রত্যেক ধনী তার সম্পদ দিয়ে অন্যের উপকার করে না। তা হয় কেবল তখন, যখন সে দানশীল আর দানও করে। দান করলে যারা পায়, তারা তার প্রশংসা করে, আর সে সেই প্রশংসার হকদার হয়। তাই হামীদ নামটি আনা হয়েছে এটা বোঝাতে যে, আল্লাহ এমন ধনী, যাঁর ঐশ্বর্যে সৃষ্টির উপকার হয়। তিনি দাতা, অনুগ্রহকারী, আর সেই অনুগ্রহের জন্য সৃষ্টির প্রশংসা পাওয়ার যোগ্য।"
          },
          {
            "en": "Others read the name through blessings too. At-Tabari explains al-Hamid as He who is praised for His blessings, since every blessing upon you and upon others is from Him, so to Him belong praise and thanks in every state. Al-Baghawi says He is praised for His kindness to them. The Muyassar joins two sides: He is praiseworthy in His essence, His names and His attributes, and praised for His blessings, since every blessing people have comes from Him.",
            "bn": "অন্যরাও নামটিকে নিয়ামতের আলোয় পড়েন। তাবারীর ব্যাখ্যায় হামীদ তিনি, যাঁর প্রশংসা করা হয় তাঁর নিয়ামতের জন্য। কারণ তোমাদের ওপর আর অন্যদের ওপর যত নিয়ামত, সবই তাঁর কাছ থেকে। তাই সব অবস্থায় প্রশংসা ও শুকরিয়া তাঁরই প্রাপ্য। বাগাভী বলেন, সৃষ্টির প্রতি তাঁর দয়ার জন্য তিনি প্রশংসিত। মুয়াসসার দুটি দিক একসঙ্গে ধরে। তিনি নিজ সত্তায়, নামে ও গুণে প্রশংসার যোগ্য। আবার নিয়ামতের জন্যও প্রশংসিত, কারণ মানুষের কাছে যত নিয়ামত আছে, সবই তাঁর দেওয়া।"
          },
          {
            "en": "Ibn Kathir widens it to everything: He is praiseworthy in all that He does and says, all that He decrees and all that He legislates. As-Sa'di walks the same ground: praiseworthy in His essence; in His names, because they are the most beautiful; in His attributes, because they are the highest; in His acts, because they are favour, kindness, justice, wisdom and mercy; and in His commands and prohibitions. Then he folds the two names into each other: He is the Praiseworthy in His richness, the Rich in His praise.",
            "bn": "ইবন কাসীর একে সবকিছুতে ছড়িয়ে দেন: তিনি যা করেন, যা বলেন, যা নির্ধারণ করেন আর যা বিধান দেন, সবকিছুতেই প্রশংসার যোগ্য। সা'দীও একই পথে হাঁটেন। তিনি প্রশংসিত নিজ সত্তায়। প্রশংসিত তাঁর নামে, কারণ সেগুলো সবচেয়ে সুন্দর। তাঁর গুণে, কারণ সেগুলো সবচেয়ে উঁচু। তাঁর কাজে, কারণ সেগুলো অনুগ্রহ, দয়া, ন্যায়, প্রজ্ঞা ও রহমত। আর তাঁর আদেশ-নিষেধেও। শেষে সা'দী নাম দুটিকে একটির ভেতরে আরেকটি গেঁথে দেন: অমুখাপেক্ষিতায় তিনি প্রশংসিত, আর প্রশংসায় তিনি অমুখাপেক্ষী।"
          }
        ]
      },
      {
        "h": {
          "en": "Replaceable at His Will",
          "bn": "তিনি চাইলেই বদলে দেন"
        },
        "p": [
          {
            "en": "The next two verses carry the proof. In 35:16, if He wills He can remove you and bring a new creation, and 35:17 adds that this is not difficult for Allah. Ibn Kathir, in the abridged English text that takes these verses together, explains that if He wanted He could destroy you and bring forth another people, and that this is neither difficult nor impossible for Him. The sequence speaks for itself: those who could be replaced are the ones in need, and He who could replace them needs no one.",
            "bn": "পরের দুটি আয়াতে আসে প্রমাণ। ৩৫:১৬ বলে, তিনি চাইলে তোমাদের সরিয়ে দিয়ে নতুন সৃষ্টি আনতে পারেন। ৩৫:১৭ যোগ করে, এটা আল্লাহর জন্য কঠিন নয়। এই আয়াতগুলো একসঙ্গে নিয়ে ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ব্যাখ্যা করে: তিনি চাইলে তোমাদের ধ্বংস করে অন্য এক জাতিকে নিয়ে আসতে পারেন, আর এটা তাঁর জন্য কঠিনও নয়, অসম্ভবও নয়। ক্রমটাই সব বলে দেয়। যাদের বদলে ফেলা যায়, মুখাপেক্ষী তো তারাই। আর যিনি বদলে দিতে পারেন, তাঁর কারও প্রয়োজন নেই।"
          },
          {
            "en": "The neighbouring verses fill out the picture. The surah opened with praise, al-hamdu lillah, to the Originator of the heavens and the earth (35:1). It has just said that whoever wants honour should know that all honour belongs to Allah (35:10). It goes on to say that no bearer of burdens bears another's burden (35:18), and later that only those of His servants who have knowledge fear Allah (35:28). None of the commentaries fetched for this verse attaches a hadith to it, so none is quoted here.",
            "bn": "আশপাশের আয়াতগুলো ছবিটা পূর্ণ করে। সূরা শুরু হয়েছিল প্রশংসা দিয়ে, আলহামদু লিল্লাহ, আসমান ও যমীনের স্রষ্টার জন্য (৩৫:১)। একটু আগেই বলা হয়েছে, কেউ সম্মান চাইলে জেনে রাখুক, সব সম্মান আল্লাহরই (৩৫:১০)। সামনে বলা হবে, কোনো বোঝা বহনকারী অন্যের বোঝা বইবে না (৩৫:১৮)। আরও পরে আসবে, আল্লাহর বান্দাদের মধ্যে কেবল জ্ঞানীরাই তাঁকে ভয় করে (৩৫:২৮)। এই আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদিস জুড়ে দেয়নি, তাই এখানে কোনো হাদিস উদ্ধৃত হলো না।"
          },
          {
            "en": "Put together, the sources give a reader two things to carry. The first is honesty: need is the truth of the human condition, in existence, provision, protection, worship and knowledge, whether felt or not. The second is direction: at-Tabari's reading sends that need to Allah in worship, and as-Sa'di holds out fuller help to whoever keeps it in sight. Because He whom we need is Hamid as well as Ghani, the admission costs nothing; He gives, and is praised for giving.",
            "bn": "সব মিলিয়ে উৎসগুলো পাঠকের হাতে দুটি জিনিস তুলে দেয়। প্রথমটি সততা: অস্তিত্ব, রিযিক, বিপদ থেকে রক্ষা, ইবাদত আর জ্ঞান, সবখানেই অভাবই মানুষের আসল অবস্থা, তা টের পাওয়া যাক বা না যাক। দ্বিতীয়টি দিকনির্দেশ: তাবারীর পাঠ সেই অভাবকে ইবাদতের পথে আল্লাহর কাছে পাঠায়। আর যে নিজের অভাব চোখে রাখে, সা'দী তার জন্য পূর্ণতর সাহায্যের আশা দেখান। যাঁর কাছে প্রয়োজন, তিনি শুধু গানী নন, হামীদও। তাই অভাব স্বীকার করায় কোনো ক্ষতি নেই। তিনি দেন, আর দেওয়ার জন্যই প্রশংসিত হন।"
          }
        ]
      }
    ]
  },
  "35:18": {
    "sections": [
      {
        "h": {
          "en": "Where Mankind Is Left Standing",
          "bn": "যেখানে মানুষ দাঁড়িয়ে থাকে"
        },
        "p": [
          {
            "en": "The surah has just stripped away every false support. The idols you call on do not own so much as the skin of a date-stone, and they cannot even hear you (35:13). You yourself are the poor one, wholly in need of God, while He alone is rich and praised (35:15). If He willed, He could remove you and bring a fresh creation in your place (35:16), and none of that is the least bit hard for Him (35:17). It is onto this cleared ground, with every prop knocked away, that the next verse sets down a single unshakable rule about who answers for what.",
            "bn": "সূরাটি এর মধ্যেই সব ভুয়া অবলম্বন সরিয়ে দিয়েছে। যাদের আপনি ডাকেন, সেই মূর্তিরা খেজুরের আঁটির পাতলা আবরণটুকুরও মালিক নয়, আপনার ডাক শোনার ক্ষমতাও তাদের নেই (৩৫:১৩)। আপনি নিজেই তো অভাবী, পুরোপুরি আল্লাহর মুখাপেক্ষী, আর তিনি একাই অভাবহীন ও প্রশংসিত (৩৫:১৫)। তিনি চাইলে আপনাকে সরিয়ে আপনার জায়গায় নতুন সৃষ্টি আনতে পারেন (৩৫:১৬), আর এর কোনোটিই তাঁর পক্ষে একটুও কঠিন নয় (৩৫:১৭)। ঠিক এই পরিষ্কার জমিনে, যখন সব অবলম্বন সরে গেছে, পরের আয়াত কে কিসের জবাব দেবে তা নিয়ে একটি অটল নিয়ম বসিয়ে দেয়।"
          },
          {
            "en": "The rule is the hinge of the whole argument. Having shown that no imagined partner can save you, the verse now says that no living person can save you either, not in the matter that will finally decide everything. Ibn Kathir reads the entire statement as set on the Day of Resurrection, when every account at last comes due. The warning the Prophet carries and the purity a person builds are both weighed on that Day, and they are weighed against no record but the person's own. Everything the surah has argued now narrows to that.",
            "bn": "এই নিয়মটাই গোটা যুক্তির মূল কব্জা। কল্পিত কোনো শরিক যে আপনাকে বাঁচাতে পারে না, তা দেখানোর পর আয়াত এবার বলছে, জীবিত কোনো মানুষও আপনাকে বাঁচাতে পারবে না, অন্তত যে বিষয়টি শেষ বিচারে সবকিছু ঠিক করে দেবে তাতে। ইবন কাসীর গোটা কথাটিকে কিয়ামতের দিনের সঙ্গে জড়িয়ে পড়েন, যেদিন প্রতিটি হিসাব চুকিয়ে দেওয়ার সময় আসে। নবী ﷺ যে সতর্কবাণী বয়ে আনেন আর মানুষ নিজের ভেতরে যে পবিত্রতা গড়ে, সেদিন দুটোরই ওজন হয়, আর ওজন হয় কেবল সেই মানুষের নিজের আমলনামার বিপরীতে। সূরা এতক্ষণ যা বলে এসেছে, সব এখন ওই এক বিন্দুতে এসে ঠেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Soul Bears Another",
          "bn": "কেউ কারো বোঝা বইবে না"
        },
        "p": [
          {
            "en": "Wa la taziru waziratun wizra ukhra: no bearer of burdens bears the burden of another. At-Tabari glosses it with the plain word for sin — no sinning soul carries the sin of another soul. He pauses on a fine point of the Arabic. The word for the laden one, muthqalah, is feminine, not because it speaks of women alone, but because it stands for nafs, the soul, a word that covers male and female together, just as the Qur'an says every soul shall taste death. The burden meant here is the dead weight of a person's own wrongdoing, and nothing else.",
            "bn": "ওয়ালা তাযিরু ওয়াযিরাতুন বিযরা উখরা: কোনো বোঝা বহনকারী অন্যের বোঝা বইবে না। তাবারী এর ব্যাখ্যায় সরাসরি গুনাহের কথাই বলেন: কোনো গুনাহগার প্রাণ অন্য প্রাণের গুনাহ বইবে না। তিনি আরবির একটি সূক্ষ্ম জায়গায় থামেন। ভারাক্রান্ত প্রাণকে বোঝাতে যে শব্দ, মুসকালা, তা স্ত্রীবাচক। এর কারণ এই নয় যে কথাটা কেবল নারীদের নিয়ে। শব্দটি দাঁড়িয়ে আছে নাফস, অর্থাৎ প্রাণের জায়গায়, যা পুরুষ ও নারী দুজনকেই বোঝায়; যেমন কুরআন বলে, প্রত্যেক প্রাণই মৃত্যুর স্বাদ নেবে। এখানে বোঝা মানে মানুষের নিজের অন্যায়ের ভার, আর কিছু নয়।"
          },
          {
            "en": "The next clause turns the principle into a picture. Wa in tad'u muthqalatun ila himliha: and if a soul weighed down by its sins calls out to another to carry part of that load, la yuhmal minhu shay'un, nothing of it will be carried. The Muyassar keeps the line bare and exact — a soul heavy with sins will look for somebody to lift them and finds nobody. The asking is real, and the refusal is total. Not a single particle of the weight slides from the back that earned it over to anyone else.",
            "bn": "পরের অংশটি নীতিকে ছবিতে বদলে দেয়। ওয়া ইন তাদউ মুসকালাতুন ইলা হিমলিহা: গুনাহের ভারে নুয়ে পড়া কোনো সত্তা যদি অন্যকে ডাকে সেই বোঝার কিছু অংশ বইতে, লা ইউহমাল মিনহু শাইউন, তার কিছুই বয়ে দেওয়া হবে না। মুয়াসসার কথাটি একদম সাদামাটা ও নিখুঁত রাখে, গুনাহে ভারী সত্তা কাউকে খুঁজবে ভার নামাতে, অথচ কাউকেই পাবে না। ডাকটা সত্যি, আর প্রত্যাখ্যানটা পুরোপুরি। যে পিঠ ভার কামিয়েছে তার থেকে ভারের একটি কণাও অন্য কারো কাছে সরে যায় না।"
          },
          {
            "en": "As-Sa'di draws out why this lands as such a shock. In this world a close friend stands by his friend and a relative helps his relative; we lean on each other as a matter of course. The Hereafter is not built on that pattern. There, he says, a servant will wish he held even the smallest claim against somebody, even against his own parents and kin, so that he might collect it as a good deed. The supports we trusted our whole lives are simply not standing there anymore.",
            "bn": "সাদী খুলে বলেন কেন কথাটা এত বড় ধাক্কা হয়ে আসে। এই দুনিয়ায় ঘনিষ্ঠ বন্ধু বন্ধুর পাশে দাঁড়ায়, আত্মীয় আত্মীয়কে সাহায্য করে, একে অন্যের উপর ভর দেওয়া আমাদের কাছে স্বাভাবিক। আখিরাত সেই ছাঁচে গড়া নয়। তিনি বলেন, সেদিন বান্দা চাইবে কারো উপর যদি তার সামান্যতম কোনো পাওনা থাকত, এমনকি নিজের বাবা-মা ও আত্মীয়দের উপরও, যাতে সে তা নেকি হিসেবে আদায় করে নিতে পারত। সারা জীবন যেসব অবলম্বনে ভরসা রেখেছি, সেগুলো সেদিন আর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Even One You Love",
          "bn": "কাছের মানুষও পারে না"
        },
        "p": [
          {
            "en": "Wa law kana dha qurba: even were he a near relative. The commentators refuse to let the phrase stay abstract. At-Tabari, al-Baghawi and the Muyassar all name who the relative might be — a father, a mother, a son, a brother. Al-Baghawi reports from Ibn Abbas the bare exchange of that Day: a parent meets his child and says, carry some of my sins for me, and the child answers, I cannot, what is already on me is enough for me. Nearness of blood buys nothing at all where the reckoning is strictly personal.",
            "bn": "ওয়া লাও কানা যা কুরবা: নিকটাত্মীয় হলেও। তাফসিরকারেরা এই কথাটিকে অস্পষ্ট থাকতে দিতে রাজি নন। তাবারী, বাগাভী ও মুয়াসসার সবাই বলে দেন আত্মীয়টি কে হতে পারে, বাবা, মা, ছেলে কিংবা ভাই। বাগাভী ইবন আব্বাস থেকে সেদিনের সাদাসিধা কথোপকথনটি আনেন: বাবা তার সন্তানের দেখা পেয়ে বলে, আমার কিছু গুনাহ তুমি বহন করো, আর সন্তান জবাব দেয়, পারব না, আমার উপর যা আছে তাই আমার জন্য যথেষ্ট। যেখানে হিসাব একান্ত ব্যক্তিগত, সেখানে রক্তের নৈকট্য কিছুই কিনে দিতে পারে না।"
          },
          {
            "en": "Al-Qurtubi gives the scene more voices. He relates from 'Ikrimah that a man will come to his father pleading: was I not dutiful to you, kind and good to you, while you see the state I am in now; grant me one good deed, or carry one sin away from me. The father answers, what you ask is a small thing, but I fear the very thing you fear, and he turns away. The same words pass between a man and his wife, and they meet the same refusal. Each voice is wholly taken up with its own survival.",
            "bn": "কুরতুবী দৃশ্যটিতে আরও কয়েকটি কণ্ঠ যোগ করেন। তিনি ইকরিমা থেকে আনেন, একজন মানুষ তার বাবার কাছে এসে মিনতি করবে: আমি কি তোমার অনুগত ছিলাম না, তোমার প্রতি সদয় ও ভালো ছিলাম না, অথচ আমি এখন কোন অবস্থায় আছি তা তো দেখছ; আমাকে একটি নেকি দাও, নয়তো একটি গুনাহ আমার থেকে সরিয়ে নাও। বাবা জবাব দেয়, তুমি যা চাইছ তা সামান্য, কিন্তু তুমি যা ভয় পাচ্ছ ঠিক তা-ই আমি ভয় পাই, আর সে মুখ ফিরিয়ে নেয়। একই কথা চলে স্বামী ও স্ত্রীর মধ্যে, আর একই প্রত্যাখ্যানে গিয়ে ঠেকে। প্রত্যেকেই কেবল নিজেকে বাঁচানোর চিন্তায় ডুবে আছে।"
          },
          {
            "en": "Al-Qurtubi adds a second picture, this one from al-Fudayl ibn 'Iyad, that cuts deeper still. A mother meets the child she bore and nursed and cradled, and pleads: was my womb not your shelter, my breast not your drink, my lap not your bed; my sins have crushed me, so carry just one of them away. And the child, who owed her everything, says: leave me be, mother, I am far too taken up with my own sin to help you. The verse lets the most tender bond in all creation break clean against it.",
            "bn": "কুরতুবী আরেকটি ছবি জুড়ে দেন, এবার আল-ফুদাইল ইবন ইয়াদ থেকে, যা আরও গভীরে কেটে বসে। মা তার গর্ভে ধরা, বুকের দুধ খাওয়ানো, কোলে বড় করা সন্তানের দেখা পেয়ে মিনতি করে: আমার পেট কি তোমার আশ্রয় ছিল না, আমার বুক কি তোমার পানীয় ছিল না, আমার কোল কি তোমার বিছানা ছিল না; গুনাহ আমাকে পিষে ফেলেছে, তাই এর একটি অন্তত সরিয়ে নাও। আর যে সন্তান তার কাছে সবকিছুর ঋণী, সে বলে: আমাকে ছাড়ো মা, নিজের গুনাহ নিয়েই আমি এত ব্যস্ত যে তোমাকে সাহায্য করার জো নেই। সৃষ্টির সবচেয়ে কোমল বাঁধনটাকেও আয়াত এর গায়ে এসে ভেঙে পড়তে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Refrain of Justice",
          "bn": "ন্যায়ের পুনরাবৃত্ত সুর"
        },
        "p": [
          {
            "en": "This sentence is not spoken only here. The same words, la taziru waziratun wizra ukhra, recur across the Qur'an: at 6:164, at 17:15, at 39:7, and at 53:38. When a phrase comes back word for word in so many places, it is being laid down as a settled law and not a passing remark. The law is a pillar of divine justice: no soul is punished for a crime that is not its own, and no guilt is inherited, transferred, or borrowed from somebody else. Each person is made to stand squarely on his own record.",
            "bn": "এ কথাটি কেবল এখানেই বলা হয়নি। একই শব্দগুলো, লা তাযিরু ওয়াযিরাতুন বিযরা উখরা, কুরআনে বারবার ফিরে আসে: ৬:১৬৪, ১৭:১৫, ৩৯:৭ ও ৫৩:৩৮ আয়াতে। কোনো বাক্য যখন হুবহু এতগুলো জায়গায় ফিরে আসে, তখন তা পাশ কাটানো মন্তব্য নয়, বরং একটি স্থির বিধান হিসেবে বসিয়ে দেওয়া হয়। এ বিধান ঐশী ন্যায়ের একটি স্তম্ভ: কোনো সত্তাকে এমন অপরাধের শাস্তি দেওয়া হয় না যা তার নিজের নয়, আর কোনো গুনাহ উত্তরাধিকারসূত্রে পাওয়া যায় না, হস্তান্তর হয় না, কারো কাছ থেকে ধারও করা যায় না। প্রত্যেক মানুষকে সোজা নিজের আমলনামার উপর দাঁড় করানো হয়।"
          },
          {
            "en": "At 17:15 the same refrain sits beside its own mirror image: whoever is guided is guided only for himself, and whoever strays strays only against himself. Al-Qurtubi even reads this verse's word for self-purifying, tazakka, as being rightly guided for his own sake. So the rule hands out no licence against anybody. It does not let a man shrug off the people he has wronged or misled, and it does not brand any family or community as burdened by another's sin. It only refuses to shift a weight off the back that first earned it.",
            "bn": "১৭:১৫ আয়াতে একই কথার পাশে আছে তার আয়নার ছবি: যে সৎপথে চলে, সে নিজের জন্যই চলে; আর যে পথ হারায়, সে নিজেরই ক্ষতি করে। কুরতুবী তো এই আয়াতের তাযাক্কা শব্দটিকেও, যার মানে নিজেকে পরিশুদ্ধ করা, পড়েন নিজের কল্যাণে সৎপথ পাওয়া অর্থে। তাই এই নিয়ম কারো বিরুদ্ধে কোনো ছাড়পত্র দেয় না। কেউ যাদের ওপর অন্যায় করেছে বা যাদের বিপথে নিয়েছে, তাদের দায় ঝেড়ে ফেলার সুযোগ এ নিয়ম দেয় না। আবার কোনো পরিবার বা সম্প্রদায়কে অন্যের গুনাহে ভারী বলে দাগও দেয় না। এ নিয়ম কেবল একটি জিনিস মানে না: যে পিঠ ভারটা প্রথমে কামিয়েছে, সেখান থেকে ভার সরিয়ে দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "The Burden and Intercession",
          "bn": "বোঝা ও সুপারিশ"
        },
        "p": [
          {
            "en": "A reader may wonder about 29:13, where those who lead others astray carry loads along with their own loads. Ma'arif al-Qur'an, citing Ruh al-Ma'ani, answers that there is no clash at all. Those who misguide others do bear a doubled weight — their own going astray, and the crime of dragging others down with them — so their burden becomes twofold. But this never lightens the load of the ones they misled; each of those still carries his own in full. Nobody's sin has been moved onto another's back. A fresh sin has simply been added to the misleader's account.",
            "bn": "কেউ হয়তো ২৯:১৩ আয়াত নিয়ে ভাবতে পারেন, যেখানে যারা অন্যদের বিপথে নেয় তারা নিজেদের বোঝার সঙ্গে আরও বোঝা বয়ে চলে। মাআরিফুল কুরআন রুহুল মাআনি উদ্ধৃত করে বলে, এতে কোনো সংঘাত নেই। যারা অন্যদের বিভ্রান্ত করে তারা দ্বিগুণ ভার বহন করে, নিজেদের পথভ্রষ্টতা আর অন্যদের টেনে নামানোর অপরাধ, তাই তাদের বোঝা দুই গুণ হয়ে যায়। কিন্তু এতে যাদের বিভ্রান্ত করা হলো তাদের বোঝা কখনো হালকা হয় না, তাদের প্রত্যেকে এখনো নিজের বোঝা পুরোটাই বয়ে চলে। কারো গুনাহ অন্যের পিঠে সরিয়ে দেওয়া হয়নি। শুধু বিভ্রান্তকারীর হিসাবে একটি নতুন গুনাহ যোগ হয়েছে।"
          },
          {
            "en": "Ma'arif is careful to add, on the authority of Ibn Kathir, that intercession is a wholly different matter. The verse shuts the door on a single thing only: a sinner offloading his own sins onto somebody else. It says nothing against the intercession God permits by His own leave, which is pure grace from Him and not a transfer of guilt. The same theme runs on: the Qur'an pictures a man fleeing from his brother on that Day (80:34), and 31:33 warns that no father will avail his son. In every case the dread is of being asked to carry what cannot be carried.",
            "bn": "মাআরিফুল কুরআন ইবন কাসীরের বরাতে সতর্কভাবে যোগ করে, সুপারিশ সম্পূর্ণ আলাদা বিষয়। আয়াত কেবল একটি দরজাই বন্ধ করে: গুনাহগার নিজের গুনাহ অন্য কারো ঘাড়ে চাপিয়ে দেওয়া। আল্লাহ নিজের অনুমতিতে যে সুপারিশের সুযোগ দেন, তার বিরুদ্ধে এটি কিছুই বলে না; সেটি তাঁর নিছক অনুগ্রহ, গুনাহ হস্তান্তর নয়। একই সুর চলতে থাকে: কুরআন ছবি আঁকে, সেদিন মানুষ তার ভাই থেকে পালাবে (৮০:৩৪), আর ৩১:৩৩ সতর্ক করে যে কোনো বাবা তার সন্তানের কোনো কাজে আসবে না। প্রতিটি ক্ষেত্রেই ভয় একটাই: যা বওয়া যায় না, তা বইতে বলা হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Heart the Warning Reaches",
          "bn": "যে অন্তরে সতর্কতা পৌঁছায়"
        },
        "p": [
          {
            "en": "Innama tunthiru alladhina yakhshawna rabbahum bi'l-ghayb: you can only warn those who fear their Lord unseen. At-Tabari explains that the Prophet's warning takes hold in those who dread God's punishment though they have never once laid eyes on it, believing it purely on the strength of what he brought them; the sealed hearts draw nothing from it. Qatada glosses the fear plainly as the fear of the Fire. Al-Baghawi reads bi'l-ghayb as reverence for a Lord they have not seen. The warning is good seed, but only a prepared soil will take it in.",
            "bn": "ইন্নামা তুনযিরুল্লাযীনা ইয়াখশাওনা রাব্বাহুম বিলগাইব: তুমি কেবল তাদেরই সতর্ক করতে পারো যারা না দেখেই তাদের রবকে ভয় করে। তাবারী বলেন, নবীর সতর্কবাণী তাদের ভেতরেই গেঁথে বসে যারা আল্লাহর শাস্তিকে ভয় করে কখনো তা চোখে না দেখেই, কেবল তিনি যা এনেছেন তার জোরে বিশ্বাস করে; সিলমোহর পড়া অন্তরগুলো এ থেকে কিছুই পায় না। কাতাদা এই ভয়কে সোজা করে বলেন আগুনের ভয়। বাগাভীর মতে বিলগাইব মানে, যে রবকে তারা দেখেনি, তাঁর প্রতি সম্ভ্রম। সতর্কবাণী ভালো বীজ, কিন্তু কেবল তৈরি মাটিই তা গ্রহণ করবে।"
          },
          {
            "en": "As-Sa'di widens the circle. These are the people who fear God bi'l-ghayb, which he takes to mean in secret and in the open, when watched and when unwatched, so that their reverence never switches off the moment a room empties. They are also the people who establish the prayer with its proper limits and conditions and its inward stillness. He explains why the pairing holds: fear of God pushes a servant to do the very thing he dreads being punished for neglecting, and the prayer itself keeps calling him toward good and warning him off what is shameful.",
            "bn": "সাদী বৃত্তটাকে আরও বড় করেন। এরাই সেই মানুষ যারা আল্লাহকে বিলগাইব ভয় করে, যা তিনি বোঝেন গোপনে ও প্রকাশ্যে, কেউ দেখুক বা না দেখুক উভয় অবস্থায়, যাতে ঘর খালি হয়ে গেলেই তাদের সম্ভ্রম থেমে না যায়। এরাই আবার সেই মানুষ যারা নামাজকে তার যথাযথ সীমা, শর্ত ও ভেতরের প্রশান্তিসহ প্রতিষ্ঠা করে। তিনি বলেন কেন এ দুটি একসঙ্গে আসে: আল্লাহর ভয় বান্দাকে ঠেলে দেয় সেই কাজের দিকে, যা ছেড়ে দিলে শাস্তির আশঙ্কা সে করে, আর নামাজ নিজেই তাকে ভালোর দিকে ডাকতে থাকে, মন্দ থেকে সরিয়ে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fearing Him When Alone",
          "bn": "একা থাকার সময় ভয়"
        },
        "p": [
          {
            "en": "No sound report fixes a specific occasion of revelation to this verse, yet a hadith lights up its phrase about fearing the Lord unseen. In Sahih al-Bukhari it is narrated from Abu Huraira that the Prophet named seven whom God will shade on the Day when there is no shade but His. Among them is a man who gave charity so secretly that his left hand did not know what his right hand had spent, and a man who remembered God while entirely alone and his eyes then overflowed with tears. The hadith does not comment on this verse, yet it paints the very portrait the verse praises.",
            "bn": "কোনো সহিহ বর্ণনায় এই আয়াতের নির্দিষ্ট শানে নুযুল পাওয়া যায় না, তবে না দেখে রবকে ভয় করার কথাটির ওপর একটি হাদিস আলো ফেলে। সহিহ বুখারীতে আবু হুরায়রা (রাঃ) থেকে বর্ণিত, নবী ﷺ এমন ৭ জনের কথা বলেছেন, যাদের আল্লাহ সেদিন নিজের ছায়ায় জায়গা দেবেন, যেদিন তাঁর ছায়া ছাড়া আর কোনো ছায়া থাকবে না। তাদের একজন এত গোপনে দান করে যে তার বাঁ হাত জানে না ডান হাত কী খরচ করল। আরেকজন একেবারে একা আল্লাহর জিকির করে, আর তার দুচোখ পানিতে ভরে ওঠে। হাদিসটি এই আয়াতের ব্যাখ্যা দিতে আসেনি, তবু আয়াত যে মানুষের প্রশংসা করে, ঠিক তারই ছবি আঁকে।"
          },
          {
            "en": "Look at what both figures share: no audience at all. The giver hides his charity even from his own hand; the weeper is utterly alone with his Lord. These are deeds that purchase nothing in this world, no reputation and no word of thanks, which is exactly why they prove a fear of God that is real. That hidden reverence is what the verse means by fearing the Lord unseen, and it is just the kind of heart on which, as the verse has told us, the warning actually takes hold.",
            "bn": "দুজনের মিলটা দেখুন: কোনো দর্শক নেই। দানকারী নিজের হাত থেকেও দান লুকিয়ে রাখে; যে কাঁদে, সে একেবারে একা তার রবের সঙ্গে। এসব আমল দুনিয়ায় কিছুই এনে দেয় না, না সুনাম, না একটা ধন্যবাদ। ঠিক এ কারণেই এগুলো প্রমাণ করে, আল্লাহর ভয় এখানে সত্যিকারের। এই লুকানো সম্ভ্রমকেই আয়াত বলে না দেখে রবকে ভয় করা। আর আয়াত আগেই বলেছে, ঠিক এমন অন্তরেই সতর্কবাণী সত্যি সত্যি গেঁথে বসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Purified for Your Own Sake",
          "bn": "পরিশুদ্ধি কেবল নিজের জন্য"
        },
        "p": [
          {
            "en": "Wa man tazakka fa-innama yatazakka li-nafsih: whoever purifies himself does so only for his own soul. At-Tabari reads purifying as cleansing oneself of the filth of denial and sin by turning back to God, by faith, and by obedience; its reward is God's pleasure and rescue from the punishment prepared for the deniers. As-Sa'di fills in the content: scrubbing out show, pride, lying, cheating, treachery and hypocrisy, and putting on truthfulness, sincerity, humility, gentleness, and a chest kept clean of malice and envy. Every scrap of that labour, he says, comes back to the worker; none of it is lost.",
            "bn": "ওয়া মান তাযাক্কা ফাইন্নামা ইয়াতাযাক্কা লিনাফসিহ: যে নিজেকে পরিশুদ্ধ করে, সে তা করে কেবল নিজেরই জন্য। তাবারীর ব্যাখ্যায় পরিশুদ্ধি মানে আল্লাহর দিকে ফিরে এসে, ইমান আর আনুগত্যের মাধ্যমে কুফর ও গুনাহের ময়লা থেকে নিজেকে সাফ করা; এর প্রতিদান আল্লাহর সন্তুষ্টি, আর অস্বীকারকারীদের জন্য তৈরি শাস্তি থেকে মুক্তি। সাদী এর ভেতরের কাজগুলো খুলে বলেন: লোকদেখানো, অহংকার, মিথ্যা, ধোঁকা, বিশ্বাসঘাতকতা আর মুনাফিকি ঘষে তুলে ফেলা; আর তার জায়গায় সত্যবাদিতা, ইখলাস, বিনয়, কোমলতা এবং হিংসা-বিদ্বেষ থেকে সাফ একটি অন্তর গড়ে তোলা। তিনি বলেন, এই পরিশ্রমের প্রতিটি কণা ফিরে আসে যে করে তার কাছেই; কিছুই বৃথা যায় না।"
          },
          {
            "en": "Then the verse ends where everything ends: wa ila Allahi al-masir, and to God is the final destination. At-Tabari says this is the return of each of us, believing and denying, upright and corrupt alike, each to be repaid for whatever he sent ahead. As-Sa'di adds that God will reckon with His whole creation over all that they did, overlooking no deed however small or large. The sentence that opened by refusing to move your burden closes by promising that your own account, and only yours, is kept in full and is waiting there for you.",
            "bn": "এরপর আয়াত সেখানেই শেষ হয় যেখানে সবকিছু শেষ হয়: ওয়া ইলাল্লাহিল মাসীর, আর আল্লাহর দিকেই শেষ প্রত্যাবর্তন। তাবারী বলেন, এ হলো আমাদের প্রত্যেকের ফিরে যাওয়া, মুমিন ও অস্বীকারকারী, সৎ ও নষ্ট সবাই, প্রত্যেকে আগে যা পাঠিয়েছে তার প্রতিদান পাবে বলে। সাদী যোগ করেন, আল্লাহ তাঁর গোটা সৃষ্টির সঙ্গে তাদের সব কাজের হিসাব নেবেন, ছোট কি বড় কোনো আমলই বাদ পড়বে না। যে বাক্য শুরু হয়েছিল আপনার বোঝা না সরানোর অঙ্গীকার দিয়ে, তা শেষ হয় এই প্রতিশ্রুতিতে যে আপনার নিজের হিসাব, কেবল আপনারই, পুরোপুরি রাখা আছে আর সেখানে আপনার জন্য অপেক্ষা করছে।"
          }
        ]
      }
    ]
  },
  "35:20": {
    "sections": [
      {
        "h": {
          "en": "A Verse Without Its Own Verb",
          "bn": "যে আয়াতের নিজের ক্রিয়া নেই"
        },
        "p": [
          {
            "en": "Wa-la az-zulumatu wa-la an-nur: nor the darknesses, nor the light. Four Arabic words, and none of them a verb. The verse borrows its predicate from the one before it, where wa-ma yastawi, and not equal are, governs the blind and the seeing (35:19). The same unspoken verb then runs on through the shade and the heat (35:21) until it is said aloud again over the living and the dead (35:22). One judgement, not equal, is laid across four pairs, and this verse is the second of them.",
            "bn": "ওয়ালায যুলুমাতু ওয়ালান নূর: আর অন্ধকাররাশিও নয়, আলোও নয়। আরবিতে চারটি শব্দ, তার একটিও ক্রিয়া নয়। ক্রিয়াটা আয়াতটি ধার নিয়েছে আগের আয়াত থেকে। সেখানে ওয়া মা ইয়াসতাউয়ী, অর্থাৎ সমান নয়, বসেছে অন্ধ আর চক্ষুষ্মানের উপর (৩৫:১৯)। না-বলা সেই ক্রিয়াই এরপর ছায়া আর রোদের উপর দিয়ে চলে যায় (৩৫:২১), আর জীবিত ও মৃতের বেলায় এসে আবার উচ্চারিত হয় (৩৫:২২)। একটিই রায়, সমান নয়, চারটি জোড়ার উপর বিছানো। এ আয়াত তার দ্বিতীয় জোড়া।"
          },
          {
            "en": "The placement explains why the pairs come here. Just before them the surah has said that the Prophet ﷺ can warn only those who fear their Lord unseen and keep the prayer, and that whoever purifies himself does so for his own soul (35:18). Just after them it says that he is only a warner (35:23), sent with the truth, and that no nation was ever left without a warner (35:24). Between the claim that the warning reaches some and not others and the reminder that the warner's task is only to warn, the four pairs show what the difference between the two groups is like.",
            "bn": "জোড়াগুলো ঠিক এখানে কেন, তা বোঝা যায় আয়াতের অবস্থান থেকে। ঠিক আগে সূরাটি বলেছে, নবী ﷺ কেবল তাদেরকেই সতর্ক করতে পারেন যারা না দেখে রবকে ভয় করে আর নামায কায়েম রাখে, আর যে নিজেকে পরিশুদ্ধ করে সে করে নিজেরই জন্য (৩৫:১৮)। ঠিক পরে বলছে, তিনি কেবল একজন সতর্ককারী (৩৫:২৩)। তাঁকে পাঠানো হয়েছে সত্যসহ, আর এমন কোনো জাতি নেই যার কাছে সতর্ককারী আসেনি (৩৫:২৪)। সতর্কবাণী কারও কাছে পৌঁছায়, কারও কাছে পৌঁছায় না, আবার সতর্ককারীর কাজ শুধু সতর্ক করা। এ দুই কথার মাঝখানে চারটি জোড়া দেখিয়ে দেয় দুই দলের পার্থক্যটা আসলে কেমন।"
          }
        ]
      },
      {
        "h": {
          "en": "Disbelief's Darkness, Faith's Light",
          "bn": "কুফরের অন্ধকার, ঈমানের আলো"
        },
        "p": [
          {
            "en": "The commentators read the pair the same way. At-Tabari gives the verse a single line: and not equal are the darknesses of disbelief and the light of faith, zulumat al-kufr wa-nur al-iman. Al-Muyassar uses the same words almost to the letter, and al-Baghawi is shorter still: it means disbelief and faith. Jalalayn glosses the darkness as disbelief and the light as faith. On this verse, none of the commentaries read offers a second reading of the pair.",
            "bn": "এ জোড়ার অর্থ নিয়ে তাফসীরকারেরা একই কথা বলেন। তাবারী আয়াতটির ব্যাখ্যা দেন এক লাইনে: কুফরের অন্ধকাররাশি আর ঈমানের আলো সমান নয়, যুলুমাতুল কুফর ওয়া নূরুল ঈমান। মুয়াসসার প্রায় হুবহু একই শব্দ ব্যবহার করে। বাগাভী আরও সংক্ষেপে বলেন, এর মানে কুফর ও ঈমান। এ আয়াতের ব্যাখ্যায় জালালাইনও অন্ধকারকে কুফর আর আলোকে ঈমান বলে ব্যাখ্যা করে। এ আয়াতের বেলায় যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এ জোড়ার দ্বিতীয় কোনো অর্থ দেয় না।"
          },
          {
            "en": "Ibn Kathir reads the four pairs together as one parable, a mathal that Allah strikes for the believers, who are the living, and the disbelievers, who are the dead. He sets it beside two other verses. One asks whether a man who was dead, then given life and a light to walk by among people, is like one whose likeness is in darknesses he never leaves (6:122). The other likens the two parties to the blind and deaf set against the seeing and hearing, and asks whether they are equal (11:24).",
            "bn": "ইবন কাসীর চারটি জোড়াকে একসঙ্গে একটি দৃষ্টান্ত হিসেবে পড়েন। এ মাসাল আল্লাহ দিয়েছেন মুমিনদের জন্য, যারা জীবিত, আর কাফিরদের জন্য, যারা মৃত। তিনি এর পাশে রাখেন আরও দুটি আয়াত। একটিতে প্রশ্ন: যে মৃত ছিল, তারপর তাকে জীবন দেওয়া হলো, আর দেওয়া হলো এমন আলো যা নিয়ে সে মানুষের মাঝে চলে, সে কি তার মতো যার অবস্থা এমন অন্ধকারে যেখান থেকে সে কখনো বের হয় না (৬:১২২)? অন্যটিতে দুই দলকে তুলনা করা হয়েছে অন্ধ ও বধিরের সঙ্গে, আর চক্ষুষ্মান ও শ্রবণশক্তিসম্পন্নের সঙ্গে, তারপর প্রশ্ন: তারা কি সমান (১১:২৪)?"
          },
          {
            "en": "From those two verses Ibn Kathir draws his picture of the believer: he hears and sees, and walks in light upon a straight path in this world and the next. The disbeliever, in the same sentence, is blind and deaf and walks in darknesses with no way out of them, lost in his error in both worlds. The darkness of this verse is therefore not a mood or a passing hardship. In each commentary that glosses it, the darkness is disbelief and the light is faith itself.",
            "bn": "এ দুই আয়াত থেকে ইবন কাসীর মুমিনের ছবি আঁকেন। সে শোনে, দেখে, আর দুনিয়া ও আখিরাতে আলোর মধ্যে সরল পথে হাঁটে। একই বাক্যে কাফির অন্ধ ও বধির। সে হাঁটে এমন অন্ধকারে যা থেকে বেরোনোর পথ নেই, দুই জগতেই নিজের গোমরাহিতে দিশাহারা। তাই এ আয়াতের অন্ধকার কোনো মনখারাপ বা সাময়িক কষ্টের নাম নয়। যে তাফসীরগুলো এর ব্যাখ্যা দিয়েছে, সবগুলোতেই অন্ধকার মানে কুফর, আর আলো মানে ঈমান নিজেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Columns of Likenesses",
          "bn": "উপমার দুই সারি"
        },
        "p": [
          {
            "en": "At-Tabari relays from Ibn Abbas (RA), on the whole passage, that it is a parable Allah struck for the people of obedience and the people of disobedience. He then sorts the eight terms into two columns. The blind, the darknesses, the heat and the dead are the likeness of the people of disobedience; the seeing, the light, the shade and the living are the likeness of the people of obedience. Read this way, darkness stands in one row with blindness, scorching heat and death, and light stands with sight, shade and life.",
            "bn": "তাবারী গোটা অংশটি সম্পর্কে ইবন আব্বাস (রাঃ)-এর কথা বর্ণনা করেন: এ এক দৃষ্টান্ত, যা আল্লাহ দিয়েছেন আনুগত্যকারী আর অবাধ্য লোকদের জন্য। তারপর তিনি আটটি শব্দকে দুই সারিতে ভাগ করেন। অন্ধ, অন্ধকাররাশি, উত্তাপ আর মৃত হলো নাফরমানদের উপমা। চক্ষুষ্মান, আলো, ছায়া আর জীবিত হলো আনুগত্যকারীদের উপমা। এভাবে পড়লে অন্ধকার দাঁড়ায় অন্ধত্ব, ঝলসানো তাপ আর মৃত্যুর সঙ্গে একই সারিতে। আর আলো দাঁড়ায় দৃষ্টি, ছায়া আর জীবনের পাশে।"
          },
          {
            "en": "At-Tabari also brings Qatada, who calls it a creation in which some are favoured over others. The believer is a servant alive in his trace, alive in his sight, alive in his intention, alive in his deeds; the disbeliever is a dead servant, dead in sight, dead in heart, dead in deed. Ibn Zayd, in the same place, calls the passage a parable and recites 6:122, explaining its light as the guidance by which Allah guided the believer. Al-Qurtubi relays Qatada's summary: these are all parables.",
            "bn": "তাবারী কাতাদার কথাও আনেন। তাঁর ভাষায়, এ এমন সৃষ্টি যার কতককে কতকের উপর মর্যাদা দেওয়া হয়েছে। মুমিন এমন বান্দা, যার চিহ্ন জীবিত, দৃষ্টি জীবিত, নিয়ত জীবিত, আমল জীবিত। আর কাফির এক মৃত বান্দা: দৃষ্টি মৃত, অন্তর মৃত, আমল মৃত। একই জায়গায় ইবন যায়দ অংশটিকে দৃষ্টান্ত বলেন এবং ৬:১২২ তিলাওয়াত করেন। সেখানকার আলোর ব্যাখ্যা তিনি দেন সেই হিদায়াত দিয়ে, যা দিয়ে আল্লাহ মুমিনকে পথ দেখিয়েছেন। কুরতুবী কাতাদার সারকথাটি বর্ণনা করেন: এগুলো সবই দৃষ্টান্ত।"
          },
          {
            "en": "On the neighbouring pairs the readings divide. For the blind and the seeing (35:19), al-Baghawi first gives the ignorant and the knower, then, as a second view, the believer and the idolater; al-Qurtubi names both. For the living and the dead (35:22), al-Baghawi gives believers and disbelievers, then scholars and the ignorant, and al-Qurtubi cites Ibn Qutayba for the thinking and the ignorant. For shade and heat, at-Tabari and al-Qurtubi report, as one view, Paradise and the Fire, and al-Baghawi states it outright. For darkness and light, every gloss fetched is disbelief and faith.",
            "bn": "পাশের জোড়াগুলোর বেলায় ব্যাখ্যা ভাগ হয়ে যায়। অন্ধ ও চক্ষুষ্মানের ক্ষেত্রে (৩৫:১৯) বাগাভী প্রথমে বলেন অজ্ঞ ও জ্ঞানী, তারপর দ্বিতীয় মত হিসেবে মুমিন ও মুশরিক। কুরতুবী দুটোই উল্লেখ করেন। জীবিত ও মৃতের ক্ষেত্রে (৩৫:২২) বাগাভী বলেন মুমিন ও কাফির, তারপর আলিম ও অজ্ঞ। কুরতুবী সেখানে ইবন কুতাইবার উদ্ধৃতি দেন: বুদ্ধিমান ও অজ্ঞ। ছায়া ও উত্তাপের ক্ষেত্রে তাবারী ও কুরতুবী একটি মত হিসেবে জান্নাত ও জাহান্নামের কথা বলেন, আর বাগাভী সরাসরি সেটাই বলেন। কিন্তু অন্ধকার ও আলোর বেলায় যত ব্যাখ্যা পাওয়া গেছে, সবই কুফর ও ঈমান।"
          }
        ]
      },
      {
        "h": {
          "en": "Many Darknesses, a Single Light",
          "bn": "অন্ধকার অনেক, আলো একটি"
        },
        "p": [
          {
            "en": "One detail in the four words draws the eye. Az-zulumat is plural, darknesses, while an-nur is singular, light. The Qur'an pairs them this way elsewhere too: He made the darknesses and the light (6:1), He brings people out of the darknesses into the light (2:257), and are the darknesses and the light equal (13:16). None of the commentaries fetched on 35:20 itself remarks on the number. Ibn Kathir and al-Qurtubi do, at two of those other verses, and what follows is reported as their comment there.",
            "bn": "চারটি শব্দের মধ্যে একটি জিনিস চোখে পড়ে। আয-যুলুমাত বহুবচন, অন্ধকাররাশি। আন-নূর একবচন, আলো। কুরআনের অন্য জায়গাতেও জোড়াটি এভাবেই এসেছে: তিনি সৃষ্টি করেছেন অন্ধকাররাশি ও আলো (৬:১), তিনি মানুষকে অন্ধকাররাশি থেকে আলোর দিকে বের করে আনেন (২:২৫৭), আর অন্ধকাররাশি ও আলো কি সমান (১৩:১৬)? ৩৫:২০ আয়াতের যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এ বচনের ব্যাপারে কিছু বলে না। ইবন কাসীর ও কুরতুবী বলেছেন ওই আয়াতগুলোর দুটিতে। নিচের কথাগুলো সেখানকার আলোচনা হিসেবেই উল্লেখ করা হলো।"
          },
          {
            "en": "Commenting on 2:257, Ibn Kathir says that Allah made the word light singular and darknesses plural because the truth is one, while disbelief comes in many kinds, all of them false. He cites 6:153 for it: this is My path, straight, so follow it, and do not follow the other ways, lest they scatter you from His way. Commenting on 6:1 he gives a second reason: light is singled out because it is the nobler, as the right side stands singular beside the plural left sides in 16:48.",
            "bn": "২:২৫৭ আয়াতের আলোচনায় ইবন কাসীর বলেন, আল্লাহ আলো শব্দটিকে একবচনে আর অন্ধকারকে বহুবচনে এনেছেন, কারণ সত্য একটিই, আর কুফরের প্রকার অনেক, যার সবই বাতিল। এর পক্ষে তিনি ৬:১৫৩ উদ্ধৃত করেন: এটাই আমার সরল পথ, তোমরা এরই অনুসরণ করো, অন্য পথগুলোর পেছনে যেয়ো না, নইলে সেগুলো তোমাদেরকে তাঁর পথ থেকে বিচ্ছিন্ন করে দেবে। ৬:১ আয়াতের আলোচনায় তিনি আরেকটি কারণ দেন: আলোকে আলাদা করে একবচনে আনা হয়েছে, কারণ তা অধিক মর্যাদাপূর্ণ। যেমন ১৬:৪৮ আয়াতে ডান দিক এসেছে একবচনে, আর তার পাশে বাম দিক এসেছে বহুবচনে।"
          },
          {
            "en": "Al-Qurtubi, on 6:1, gives two other explanations side by side. One is grammatical: light, like earth in the same verse, is a name for a whole kind, so its singular form already carries the sense of many. The other he records with the words it is said: the darknesses are plural and the light singular because darkness does not pass beyond itself, while light does. Ibn Kathir does not carry his reason over to this verse. If a reader does, the verse sets one light against many ways of being lost.",
            "bn": "৬:১ আয়াতের আলোচনায় কুরতুবী পাশাপাশি আরও দুটি ব্যাখ্যা দেন। একটি ব্যাকরণগত: একই আয়াতের পৃথিবী শব্দের মতো আলোও একটি গোটা জাতের নাম, তাই এর একবচনের ভেতরেই বহুর অর্থ আছে। অন্যটি তিনি আনেন 'বলা হয়' কথাটি দিয়ে: অন্ধকার বহুবচন আর আলো একবচন, কারণ অন্ধকার নিজের সীমা ছাড়িয়ে যায় না, আলো ছাড়িয়ে যায়। ইবন কাসীর নিজের ব্যাখ্যাটি এ আয়াতে টেনে আনেননি। কোনো পাঠক যদি আনেন, তবে আয়াতটি দাঁড়ায় এমন: একটি আলোর বিপরীতে পথ হারানোর অনেক রাস্তা।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the La Comes Twice",
          "bn": "লা কেন দুবার"
        },
        "p": [
          {
            "en": "The verse also carries a small question of grammar. It says wa-la az-zulumatu wa-la an-nur, repeating la, not, before each noun, although not equal already governs the pair. Al-Qurtubi relays al-Akhfash Sa'id, who calls the la extra, za'ida, so that the sense is simply nor the darknesses and the light. At-Tabari reports that the scholars of Arabic differed over it. One of the Basra grammarians took the la as extra, since in a sentence like Amr and Zayd are not equal it could be nothing else.",
            "bn": "আয়াতে ব্যাকরণের একটি ছোট প্রশ্নও আছে। বলা হয়েছে ওয়ালায যুলুমাতু ওয়ালান নূর, প্রতিটি শব্দের আগে আবার লা, অর্থাৎ না, যদিও সমান নয় কথাটা আগে থেকেই জোড়াটির উপর বসে আছে। কুরতুবী আখফাশ সাঈদের মত বর্ণনা করেন: এ লা অতিরিক্ত, যায়িদা। তাহলে অর্থ দাঁড়ায় শুধু এটুকু: অন্ধকাররাশি ও আলোও নয়। তাবারী জানান, আরবি ভাষাবিদেরা এ নিয়ে একমত হননি। বসরার এক ব্যাকরণবিদ লা-কে অতিরিক্ত ধরেছেন। কারণ আমর আর যায়দ সমান নয়, এমন বাক্যে লা অতিরিক্ত ছাড়া আর কিছু হতে পারে না।"
          },
          {
            "en": "Another, at-Tabari continues, held that when the la is not repeated with the and, it is dropped because the first one suffices; when it is repeated, the point is that each of the two fails to equal its fellow. The blind does not equal the seeing, and the seeing does not equal the blind. On the first view the second la adds nothing to the sense; on the second it turns the denial in both directions. At-Tabari sets the two side by side, and the passage fetched does not choose between them.",
            "bn": "তাবারী আরও বলেন, অন্য একজনের মত ছিল ভিন্ন। ওয়া-এর সঙ্গে লা না এলে বুঝতে হবে প্রথম লা-ই যথেষ্ট বলে তা বাদ পড়েছে। আর লা আবার এলে উদ্দেশ্য হলো, দুটির প্রত্যেকটিই অপরটির সমান নয়। অন্ধ চক্ষুষ্মানের সমান নয়, আবার চক্ষুষ্মানও অন্ধের সমান নয়। প্রথম মতে দ্বিতীয় লা অর্থে কিছু যোগ করে না। দ্বিতীয় মতে এটি অস্বীকৃতিকে দুই দিকেই ঘুরিয়ে দেয়। তাবারী দুটি মত পাশাপাশি রাখেন, আর যে অংশটি দেখা হয়েছে সেখানে তিনি কোনোটিকে বেছে নেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "From the Eye to the Heart",
          "bn": "চোখ থেকে অন্তরে"
        },
        "p": [
          {
            "en": "As-Sa'di opens the passage by saying that Allah declares opposites unequal, both in His wisdom and in what He placed in the natures of His servants. Then he draws the argument out. It is settled among you, beyond any doubt, that these things named are not equal; so know that the inequality of opposites in meaning is all the more certain, awla wa-awla. The believer and the disbeliever are not equal, he says, nor the guided and the astray, the knower and the ignorant, the people of Paradise and the people of the Fire.",
            "bn": "সা'দী অংশটি শুরু করেন এ কথা দিয়ে যে, আল্লাহ জানিয়ে দিচ্ছেন বিপরীত জিনিস সমান নয়, তাঁর হিকমতেও নয়, আর বান্দাদের স্বভাবে তিনি যা রেখে দিয়েছেন তাতেও নয়। তারপর তিনি যুক্তিটা খুলে বলেন। তোমাদের কাছে এ তো নিঃসন্দেহে প্রতিষ্ঠিত যে এখানে যা যা বলা হলো, সেগুলো সমান নয়। তাহলে জেনে রাখো, অর্থের জগতের বিপরীতগুলো সমান না হওয়া আরও বেশি নিশ্চিত, আওলা ওয়া আওলা। তাঁর ভাষায়, মুমিন ও কাফির সমান নয়, হিদায়াতপ্রাপ্ত ও পথভ্রষ্ট সমান নয়, আলিম ও অজ্ঞ সমান নয়, জান্নাতবাসী ও জাহান্নামবাসীও সমান নয়।"
          },
          {
            "en": "Between these, as-Sa'di adds, lies a gap whose size only Allah knows. Once the ranks are known and things told apart, and it is plain which of two opposites deserves to be striven for, let the resolute choose for himself what is worthier of him. Maududi reads the pairs as setting the present and the future of the two side by side: one person wanders in the darknesses of guesswork and will not use the candle the Prophet ﷺ has lit, while the other sees by it at once.",
            "bn": "সা'দী যোগ করেন, এদের মাঝে যে ব্যবধান, তার পরিমাণ কেবল আল্লাহই জানেন। স্তরগুলো জানা হয়ে গেলে, জিনিসগুলো আলাদা করে চেনা গেলে, আর কোন বিপরীতটি পাওয়ার জন্য প্রতিযোগিতা করা উচিত তা স্পষ্ট হয়ে গেলে, বিচক্ষণ মানুষ যেন নিজের জন্য সেটাই বেছে নেয় যা তার পক্ষে বেশি যোগ্য। এ আয়াতগুচ্ছের ব্যাখ্যায় মওদূদী জোড়াগুলোকে পড়েন দুজনের বর্তমান ও ভবিষ্যতের তুলনা হিসেবে। একজন অনুমান আর ধারণার অন্ধকারে ঘুরে বেড়ায়, নবী ﷺ যে বাতি জ্বেলেছেন তা কাজে লাগাতে চায় না। অন্যজন সে আলো দেখামাত্র পথ চিনে নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Each Road Comes Out",
          "bn": "কোন পথ কোথায় গিয়ে থামে"
        },
        "p": [
          {
            "en": "Ibn Kathir follows both walkers to the end of their roads. The believer, walking in light, goes on until he comes to rest in Gardens with shade and springs. The disbeliever, walking in darknesses, wanders in his error until it brings him to scorching heat, searing wind and boiling water, and to a shade of black smoke, neither cool nor kind (56:43 and 56:44). His telling thus carries the light and the darkness of this verse on into the shade and the heat of the next.",
            "bn": "ইবন কাসীর দুই পথিককেই তাদের পথের শেষ পর্যন্ত অনুসরণ করেন। মুমিন আলোয় হাঁটতে হাঁটতে শেষে স্থির হয় ছায়া ও ঝরনাধারার বাগানে। কাফির অন্ধকারে হাঁটে, নিজের গোমরাহিতে ঘুরতে থাকে, শেষে তা তাকে পৌঁছে দেয় তীব্র উত্তাপ, ঝলসানো বাতাস আর ফুটন্ত পানির কাছে, এমন কালো ধোঁয়ার ছায়ায় যা শীতলও নয়, আরামদায়কও নয় (৫৬:৪৩ ও ৫৬:৪৪)। এভাবে তাঁর বর্ণনায় এ আয়াতের আলো আর অন্ধকার গিয়ে মেশে পরের আয়াতের ছায়া আর উত্তাপে।"
          },
          {
            "en": "The passage then closes on who gives the light. Allah makes hear whom He wills (35:22): Ibn Kathir explains it as guiding them to hear the proof, accept it and yield to it, and as-Sa'di as a hearing of understanding and acceptance, because it is He who guides. Ma'arif al-Qur'an adds that the hearing denied to those in the graves is the hearing that benefits, and that the verse has nothing to do with the separate question of whether the dead hear. The Prophet's task, as-Sa'di says, is to warn and convey, whether or not it is accepted.",
            "bn": "অংশটি শেষ হয় আলো কে দেন, সে কথায়। আল্লাহ যাকে ইচ্ছা শোনান (৩৫:২২)। ইবন কাসীরের ব্যাখ্যায় এর মানে, তিনি তাদেরকে প্রমাণ শোনার, তা মেনে নেওয়ার আর তার কাছে মাথা নত করার পথ দেখান। সা'দী বলেন, এ হলো বোঝা ও গ্রহণ করার শোনা, কারণ হিদায়াত দেন তিনিই। মাআরিফুল কুরআন যোগ করে, কবরবাসীদের যে শোনানো যায় না বলা হয়েছে, তা উপকারী শোনা। মৃতরা শোনে কি না, সেটা আলাদা প্রশ্ন, এ আয়াতের সঙ্গে তার কোনো সম্পর্ক নেই। সা'দীর ভাষায়, নবী ﷺ-এর কাজ সতর্ক করা আর পৌঁছে দেওয়া, কেউ গ্রহণ করুক বা না করুক।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Word for Others",
          "bn": "অন্যকে বলার শব্দ নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes two states, and the commentators read it as a parable of disbelief and faith. It names no one and licenses nothing against any living person or community. It gives no reader the right to call a neighbour, a relative or another people blind, dead or sunk in darkness. Ibn Kathir speaks of those the Prophet cannot guide as people on whom wretchedness has been written, and that is knowledge Allah keeps; no passage fetched puts a living name to it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি দুটি অবস্থার বর্ণনা দেয়, আর তাফসীরকারেরা একে কুফর ও ঈমানের দৃষ্টান্ত হিসেবে পড়েন। এতে কারও নাম নেই, আর কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতিও এ আয়াত দেয় না। প্রতিবেশী, আত্মীয় বা অন্য কোনো জাতিকে অন্ধ, মৃত বা অন্ধকারে ডুবে থাকা বলার অধিকার এ আয়াত কোনো পাঠককে দেয় না। ইবন কাসীর যাদের কথা বলেন, যাদের নবী ﷺ হিদায়াত দিতে পারেন না, তারা এমন লোক যাদের জন্য দুর্ভাগ্য লেখা হয়ে গেছে। সে জ্ঞান আল্লাহর কাছেই থাকে। যে অংশগুলো দেখা হয়েছে, তার কোথাও কোনো জীবিত মানুষের নাম তাতে বসানো হয়নি।"
          },
          {
            "en": "None of the commentaries fetched attaches a hadith to this verse; the narration al-Qurtubi brings nearby concerns the heat of 35:21 and is not used here. What the verse leaves the reader is a question about himself. The light it names is one, and on Ibn Kathir's reading of 2:257 it is the truth, while the darknesses are many. Allah is the ally of those who believe and brings them out of the darknesses into the light (2:257). The sensible response is to ask Him for that light, and to walk by it.",
            "bn": "যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করে না। কাছাকাছি জায়গায় কুরতুবী যে বর্ণনাটি আনেন, তা ৩৫:২১ আয়াতের উত্তাপ নিয়ে, তাই এখানে তা নেওয়া হয়নি। আয়াতটি পাঠকের হাতে রেখে যায় নিজেকে নিয়েই একটি প্রশ্ন। এখানে যে আলোর কথা, তা একটিই। ২:২৫৭ আয়াতের আলোচনায় ইবন কাসীরের ব্যাখ্যা অনুযায়ী সে আলো হলো সত্য, আর অন্ধকার অনেক। আল্লাহ মুমিনদের অভিভাবক, তিনি তাদেরকে অন্ধকাররাশি থেকে আলোর দিকে বের করে আনেন (২:২৫৭)। তাই বুদ্ধিমানের কাজ হলো তাঁর কাছে সেই আলো চাওয়া, আর সে আলোয় পথ চলা।"
          }
        ]
      }
    ]
  },
  "35:24": {
    "sections": [
      {
        "h": {
          "en": "After Only a Warner",
          "bn": "কেবল সতর্ককারী, তারপর"
        },
        "p": [
          {
            "en": "The verses just before this one set out pairs that are not equal: the blind and the seeing, the darknesses and the light, the shade and the scorching heat, the living and the dead (35:19 to 35:22). The Muyassar reads them as two kinds of people: one blind to Allah's religion, the other who has seen the path of truth and follows it; hearts alive with faith and hearts dead with disbelief. Then 35:22 closes on a hard line: you cannot make those in the graves hear.",
            "bn": "এ আয়াতের ঠিক আগে কয়েক জোড়া জিনিসের কথা এসেছে, যারা সমান নয়: অন্ধ আর চক্ষুষ্মান, অন্ধকার আর আলো, ছায়া আর তপ্ত রোদ, জীবিত আর মৃত (৩৫:১৯ থেকে ৩৫:২২)। মুয়াসসার এগুলোকে দুই ধরনের মানুষ হিসেবে পড়ে। একজন আল্লাহর দ্বীন দেখতে পায় না। অন্যজন সত্যের পথ দেখেছে এবং সে পথে চলছে। এক দিকে ঈমানে জীবিত অন্তর, অন্য দিকে কুফরে মৃত অন্তর। তারপর ৩৫:২২ শেষ হয় এক কঠিন কথায়: যারা কবরে আছে, তুমি তাদের শোনাতে পারবে না।"
          },
          {
            "en": "Ma'arif al-Qur'an explains that the hearing denied there is a particular kind, the hearing that benefits, through which a listener leaves the false and takes up the true. Ibn Kathir, in the abridged English, glosses 35:23, you are only a warner, as: all you have to do is to convey the Message and warn them. Then comes inna arsalnaka, indeed We have sent you. Told what he cannot do, open a dead heart, the Prophet ﷺ now hears what Allah has done. And a word the previous verse left out appears: before nadhir, warner, stands bashir, bringer of good news.",
            "bn": "মাআরিফুল কুরআন ব্যাখ্যা করে, সেখানে যে শোনানোর কথা অস্বীকার করা হয়েছে তা বিশেষ এক ধরনের শোনা। এমন শোনা, যা কাজে আসে, যার ফলে শ্রোতা মিথ্যা ছেড়ে সত্য গ্রহণ করে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৩৫:২৩-এর 'তুমি কেবল একজন সতর্ককারী' কথাটির ব্যাখ্যা দেয় এভাবে: তোমার কাজ শুধু বার্তা পৌঁছে দেওয়া আর তাদের সতর্ক করা। এরপর আসে ইন্না আরসালনাকা: নিশ্চয়ই আমি তোমাকে পাঠিয়েছি। মৃত অন্তর খুলে দেওয়া যে তাঁর সাধ্যে নেই, নবী ﷺ তা শুনেছেন। এবার শুনছেন আল্লাহ নিজে কী করেছেন। আর আগের আয়াতে যে শব্দটি ছিল না, তা এখানে এসেছে: নাযীর, সতর্ককারীর আগে বাশীর, সুসংবাদদাতা।"
          }
        ]
      },
      {
        "h": {
          "en": "Sent With Which Truth",
          "bn": "কোন সত্য নিয়ে পাঠানো"
        },
        "p": [
          {
            "en": "Bi'l-haqq: with the truth. The commentators fill the word in differently. At-Tabari reads it as faith in Allah and the laws of the religion He made obligatory on His servants, and the Muyassar repeats that gloss almost word for word. Tanwir al-Miqbas, the commentary attributed to Ibn 'Abbas, takes it as the Qur'an. Al-Jalalayn gives a single word, al-huda, right guidance.",
            "bn": "বিলহাক্ক: সত্যসহ। শব্দটির ভেতরে তাফসীরকারেরা ভিন্ন ভিন্ন জিনিস দেখেন। তাবারীর মতে এর অর্থ আল্লাহর প্রতি ঈমান এবং দ্বীনের সেই বিধানগুলো, যা তিনি তাঁর বান্দাদের উপর ফরজ করেছেন। মুয়াসসার প্রায় হুবহু একই ব্যাখ্যা দেয়। ইবন আব্বাসের নামে প্রচলিত তাফসীর তানবীরুল মিকবাস বলে, সত্য মানে কুরআন। জালালাইন একটি শব্দেই কাজ সারে: আল-হুদা, হেদায়েত।"
          },
          {
            "en": "As-Sa'di reads the phrase on three levels at once. First, the bare fact of Allah sending him was truth, because He sent him in a fatra, an interval when the messengers had ceased, the paths had been effaced and knowledge worn away, and the need for him was great; so Allah sent him as a mercy to the worlds. Second, the religion he brought, the upright religion and the straight path, is truth and not falsehood. Third, the Qur'an and the wise reminder it holds are truth and honest speech.",
            "bn": "সা'দী কথাটি একসঙ্গে তিনটি স্তরে পড়েন। প্রথমত, আল্লাহ যে তাঁকে পাঠিয়েছেন, এই পাঠানোটাই সত্য। কারণ তাঁকে পাঠানো হয়েছিল এক ফাতরার সময়ে। তখন রাসূলদের আগমন বহুদিন বন্ধ, পথগুলো মুছে গেছে, ইলম ক্ষয়ে গেছে, আর তাঁর আগমনের প্রয়োজন ছিল প্রবল। তাই আল্লাহ তাঁকে পাঠালেন জগৎবাসীর জন্য রহমত করে। দ্বিতীয়ত, তিনি যে দ্বীন এনেছেন, সেই সঠিক দ্বীন ও সরল পথ সত্য, বাতিল নয়। তৃতীয়ত, কুরআন এবং তাতে থাকা প্রজ্ঞাময় উপদেশ সত্য ও সঠিক কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Good News Named First",
          "bn": "আগে সুসংবাদের নাম"
        },
        "p": [
          {
            "en": "Bashiran wa nadhiran: a bringer of good news and a warner. The commentators agree on the pair and differ only in how they name its two audiences. At-Tabari: bringing good news of Paradise to whoever believes you and accepts from you the sincere counsel, an-nasiha, that you brought from Allah; warning whoever denies you and rejects it. Al-Qurtubi: good news of Paradise to the people of obedience to Him, and a warning of the Fire to the people of disobedience. Ibn Kathir keeps it shortest: good news for the believers, a warning for the disbelievers.",
            "bn": "বাশীরান ওয়া নাযীরা: সুসংবাদদাতা ও সতর্ককারী। এই জোড়া নিয়ে তাফসীরকারেরা একমত। পার্থক্য শুধু এর দুই শ্রোতাকে তাঁরা কী নামে ডাকেন, সেখানে। তাবারী বলেন: যে তোমাকে সত্য বলে মানে এবং আল্লাহর কাছ থেকে আনা তোমার নাসীহা, অর্থাৎ আন্তরিক উপদেশ গ্রহণ করে, তাকে জান্নাতের সুসংবাদ দাও। আর যে তোমাকে মিথ্যা বলে এবং তা ফিরিয়ে দেয়, তাকে সতর্ক কর। কুরতুবী বলেন: আল্লাহর আনুগত্যকারীদের জন্য জান্নাতের সুসংবাদ, নাফরমানদের জন্য জাহান্নামের সতর্কবাণী। ইবন কাসীর সবচেয়ে ছোট করে বলেন: মুমিনদের জন্য সুসংবাদ, কাফিরদের জন্য সতর্কবাণী।"
          },
          {
            "en": "Al-Jalalayn draws the line by response: good news to whoever answers the call, a warning to whoever does not. The Muyassar ties the good news to whoever believes you and acts on your guidance, and the warning to whoever denies you and disobeys you, of the Fire. As-Sa'di adds a dimension of time. The good news is of Allah's reward, al-'ajil wa al-ajil, the near and the deferred; the warning is of His punishment, near and deferred as well.",
            "bn": "জালালাইন রেখা টানে সাড়া দেওয়া দিয়ে: যে ডাকে সাড়া দেয় তার জন্য সুসংবাদ, যে দেয় না তার জন্য সতর্কবাণী। মুয়াসসার সুসংবাদ জুড়ে দেয় তার সঙ্গে, যে তোমাকে বিশ্বাস করে এবং তোমার দেখানো পথে আমল করে। আর জাহান্নামের সতর্কবাণী তার জন্য, যে তোমাকে মিথ্যা বলে এবং তোমার নাফরমানি করে। সা'দী এতে সময়ের একটা মাত্রা যোগ করেন। সুসংবাদ আল্লাহর প্রতিদানের, আল-আজিল ওয়াল-আজিল, নিকটের ও পরের। সতর্কবাণীও তাঁর শাস্তির, নিকটের ও পরের।"
          },
          {
            "en": "At-Tabari's word for the message deserves a pause. He does not call what the Prophet ﷺ brought a command or a threat here, but nasiha, the counsel of someone who wants your good. Seen that way, the warning is part of the counsel, not its opposite. The two titles describe one stance toward people: wanting them safe, the Prophet ﷺ told them both what lay ahead if they came and what lay ahead if they turned away.",
            "bn": "বার্তাটির জন্য তাবারী যে শব্দ বেছে নিয়েছেন, তা নিয়ে একটু থামা দরকার। নবী ﷺ যা এনেছিলেন, এখানে তিনি তাকে হুকুম বা হুমকি বলেননি, বলেছেন নাসীহা। নাসীহা মানে এমন মানুষের উপদেশ, যে আপনার ভালো চায়। এভাবে দেখলে সতর্কবাণী উপদেশের বিপরীত নয়, উপদেশেরই অংশ। দুটি উপাধি তাই মানুষের প্রতি একই মনোভাবের দুই দিক। নবী ﷺ চেয়েছিলেন মানুষ নিরাপদ থাকুক। তাই তিনি জানিয়ে দিয়েছেন, এলে সামনে কী আছে, আর মুখ ফিরিয়ে নিলে কী আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Man Who Saw the Army",
          "bn": "যে লোক সেনাদল দেখেছিল"
        },
        "p": [
          {
            "en": "None of the tafsirs fetched for this verse attaches a hadith to it. A sound narration that is not attached to the verse does show what the word nadhir meant to its first hearers. Al-Bukhari records, as number 6482 in the Dar-us-Salam numbering, from Abu Musa that Allah's Messenger ﷺ said: \"My example and the example of the message with which Allah has sent me is like that of a man who came to some people and said, 'I have seen with my own eyes the enemy forces, and I am a naked warner (to you) so save yourself, save yourself!'\"",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো আনা হয়েছে, তার কোনোটিই আয়াতটির সঙ্গে কোনো হাদীস যুক্ত করেনি। তবে একটি সহীহ বর্ণনা আছে, যা এ আয়াতের সঙ্গে যুক্ত নয়, কিন্তু প্রথম শ্রোতাদের কাছে নাযীর শব্দের অর্থ কী ছিল তা দেখিয়ে দেয়। বুখারী, দারুস সালামের ক্রম অনুযায়ী ৬৪৮২ নম্বরে, আবু মূসা (রাঃ) থেকে বর্ণনা করেছেন, রাসূলুল্লাহ ﷺ বলেছেন: \"আমার উদাহরণ এবং আল্লাহ আমাকে যে বার্তা দিয়ে পাঠিয়েছেন তার উদাহরণ এমন এক লোকের মতো, যে এক সম্প্রদায়ের কাছে এসে বলল, আমি নিজের চোখে শত্রুসেনা দেখেছি, আর আমি এক নগ্ন সতর্ককারী। কাজেই বাঁচো, বাঁচো!\""
          },
          {
            "en": "He went on: \"A group of them obeyed him and went out at night, slowly and stealthily and were safe, while another group did not believe him and thus the army took them in the morning and destroyed them.\" Read beside the verse, it holds both titles in one man. The warning, the army is coming, carries a way out inside it, save yourselves, and for whoever acts on it the warning is the good news. The people split as the two audiences split: some heeded, some did not believe.",
            "bn": "তিনি আরও বললেন: \"তাদের একদল তার কথা মানল, রাতের বেলা ধীরে ধীরে চুপিসারে বেরিয়ে গেল এবং বেঁচে গেল। আরেক দল তাকে বিশ্বাস করল না, ফলে সকালে সেনাদল এসে তাদের ধরে ফেলল এবং ধ্বংস করে দিল।\" তবু আয়াতের পাশে রেখে পড়লে দেখা যায়, দুটি উপাধি এখানে একই মানুষের মধ্যে। সেনাদল আসছে, এই সতর্কবাণীর ভেতরেই আছে বাঁচার পথ। যে সে অনুযায়ী কাজ করে, তার কাছে সতর্কবাণীটাই সুসংবাদ। আর মানুষ ভাগ হয়ে যায় সেই দুই শ্রোতার মতো: কেউ কথা মানে, কেউ বিশ্বাস করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Nation Left Unwarned",
          "bn": "সতর্কবাণী ছাড়া কোনো জাতি নয়"
        },
        "p": [
          {
            "en": "Wa in min ummatin illa khala fiha nadhir. At-Tabari's paraphrase shows the shape of the sentence: wa ma min umma, there is no nation, then the exception, but that a warner passed among it before you. Al-Qurtubi and al-Baghawi both gloss khala as salafa, went before, and al-Baghawi adds fima mada, among those that have passed. As-Sa'di names the scope as al-umam al-madiya wa al-qurun al-khaliya, the past nations and the bygone generations.",
            "bn": "ওয়া ইন মিন উম্মাতিন ইল্লা খালা ফীহা নাযীর। তাবারীর ব্যাখ্যামূলক অনুবাদে বাক্যের গড়নটা ধরা পড়ে: ওয়া মা মিন উম্মাহ, এমন কোনো জাতি নেই। তারপর ব্যতিক্রম: যার মধ্যে তোমার আগে একজন সতর্ককারী আসেননি। কুরতুবী ও বাগাভী দুজনেই খালা শব্দের অর্থ করেন সালাফা, অর্থাৎ আগে গত হয়েছে। বাগাভী যোগ করেন ফীমা মাদা, যারা অতীত হয়ে গেছে তাদের মধ্যে। সা'দী এর পরিধি বলেন আল-উমামুল মাদিয়া ওয়াল-কুরূনুল খালিয়া, অতীতের জাতিসমূহ আর বিগত প্রজন্মগুলো।"
          },
          {
            "en": "Ibn Kathir widens the frame to the whole human line: there was no nation of the children of Adam but Allah sent warners to them, and azaha 'anhum al-'ilal, removed their excuses. He sets two verses beside it. 13:7: you are only a warner, and for every people is a guide. 16:36: We certainly sent into every nation a messenger, saying, worship Allah and avoid taghut. The verses on this, he adds, are many. At-Tabari names what the warner warned of: ba'sana, Our might, falling on them for their disbelief in Allah.",
            "bn": "ইবন কাসীর ফ্রেমটা বড় করে গোটা মানবজাতি পর্যন্ত নিয়ে যান: আদম সন্তানদের এমন কোনো জাতি নেই, যাদের কাছে আল্লাহ সতর্ককারী পাঠাননি এবং আযাহা আনহুমুল ইলাল, তাদের অজুহাতগুলো দূর করে দেননি। পাশে তিনি দুটি আয়াত রাখেন। ১৩:৭: তুমি তো কেবল একজন সতর্ককারী, আর প্রত্যেক সম্প্রদায়ের জন্য আছে একজন পথপ্রদর্শক। ১৬:৩৬: আমি প্রত্যেক জাতির মধ্যে একজন রাসূল পাঠিয়েছি এই বার্তা দিয়ে যে, আল্লাহর ইবাদত কর আর তাগূতকে বর্জন কর। তিনি বলেন, এ বিষয়ে আয়াত অনেক। তাবারী জানান সতর্ককারী কীসের ভয় দেখাতেন: বা'সানা, আমার পাকড়াও, যা আল্লাহকে অস্বীকারের কারণে তাদের উপর নেমে আসবে।"
          },
          {
            "en": "As-Sa'di gives the reason with a phrase from 8:42. The warner came to establish Allah's proof over them, so that whoever perished would perish upon clear evidence, and whoever lived would live upon clear evidence. The point is fairness: no people was judged by a message it never received. At-Tabari adds a qualifier of his own. The nations he means are al-umam ad-da'ina bi-milla, the nations that held to some religion. His wording describes communities that followed a creed, and he does not go on to discuss any others.",
            "bn": "সা'দী কারণটা বলেন ৮:৪২ আয়াতের একটি অংশ দিয়ে। সতর্ককারী এসেছিলেন তাদের উপর আল্লাহর হুজ্জত, অর্থাৎ প্রমাণ কায়েম করতে, যাতে যে ধ্বংস হয় সে স্পষ্ট প্রমাণ দেখেই ধ্বংস হয়, আর যে বেঁচে থাকে সে স্পষ্ট প্রমাণ দেখেই বেঁচে থাকে। মূল কথা ইনসাফ। যে বার্তা কোনো জাতির কাছে পৌঁছায়নি, তা দিয়ে তাদের বিচার করা হয়নি। তাবারী নিজের দিক থেকে একটি শর্ত জুড়ে দেন। তাঁর কথায় জাতি মানে আল-উমামুদ দাইনা বিমিল্লাহ, যে জাতিগুলো কোনো না কোনো ধর্ম মেনে চলত। তাঁর শব্দ কোনো আকীদা অনুসরণকারী সম্প্রদায়ের কথা বলে। অন্যদের নিয়ে তিনি আর আলোচনা করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prophet in Every Nation?",
          "bn": "প্রত্যেক জাতিতে নবী?"
        },
        "p": [
          {
            "en": "Who counts as the warner? Several texts name him outright. Al-Qurtubi: salafa fiha nabi, a prophet went before in it. Al-Baghawi: nabi mundhir, a prophet who warns. Al-Jalalayn: a prophet to warn it. At-Tabari reports through his chain from Qatada: every nation had a messenger, and Tanwir al-Miqbas likewise reads a warning messenger. Others keep the verse's own word. Ibn Kathir speaks of an-nudhur, warners, in the plural, and as-Sa'di and the Muyassar of a warner who came, without saying whether that warner was himself a prophet.",
            "bn": "সতর্ককারী বলতে কাকে বোঝায়? কয়েকটি তাফসীর সরাসরি নাম বলে দেয়। কুরতুবী: সালাফা ফীহা নাবিয়্যুন, তার মধ্যে একজন নবী আগে গত হয়েছেন। বাগাভী: নাবিয়্যুন মুনযির, সতর্ককারী একজন নবী। জালালাইন: একজন নবী, যিনি তাদের সতর্ক করেন। তাবারী নিজের সনদে কাতাদা থেকে বর্ণনা করেন: প্রত্যেক জাতির একজন রাসূল ছিলেন। তানবীরুল মিকবাসও পড়ে সতর্ককারী একজন রাসূল। অন্যরা আয়াতের নিজের শব্দটিই রেখে দেন। ইবন কাসীর বলেন আন-নুযুর, বহুবচনে সতর্ককারীরা। সা'দী ও মুয়াসসার বলেন একজন সতর্ককারী এসেছিলেন, কিন্তু তিনি নিজে নবী ছিলেন কি না, তা বলেন না।"
          },
          {
            "en": "Maududi, in Tafhim al-Qur'an, affirms the broad claim and cites 13:7, 15:10, 16:36 and 26:208: We did not destroy any city except that it had warners. Then he adds two cautions so that no misunderstanding remains. One and the same prophet is enough for the lands his message reaches; prophets need not be sent to every separate habitation and community. And no new prophet needs to be sent as long as the message, teaching and guidance of a previous one remain safe and intact; a separate prophet for every race and generation is not necessary.",
            "bn": "মওদূদী তাফহীমুল কুরআনে মূল দাবিটা মেনে নেন এবং ১৩:৭, ১৫:১০, ১৬:৩৬ ও ২৬:২০৮ আয়াত উল্লেখ করেন। শেষ আয়াতটি বলে: আমি এমন কোনো জনপদ ধ্বংস করিনি, যার জন্য সতর্ককারী ছিল না। এরপর কোনো ভুল বোঝাবুঝি যাতে না থাকে, সেজন্য তিনি দুটি সতর্কতা যোগ করেন। প্রথমত, একজন নবীর বার্তা যত দেশে পৌঁছায়, সেসব দেশের জন্য তিনিই যথেষ্ট। প্রত্যেক আলাদা জনপদ ও সম্প্রদায়ে আলাদা নবী পাঠানো জরুরি নয়। দ্বিতীয়ত, আগের নবীর বার্তা, শিক্ষা ও হেদায়েত যতদিন অক্ষত থাকে, ততদিন নতুন নবীর প্রয়োজন হয় না। প্রত্যেক জাতি ও প্রজন্মের জন্য আলাদা নবী জরুরি নয়।"
          },
          {
            "en": "The two are not quite the same claim. The glosses that say a prophet went before in every nation describe the warner by his office. Maududi describes the warning by its reach: what must pass among a nation is a prophet's message, which may come to it from beyond its own borders and generation. The fetched texts do not rank them, and neither does this article. Both hold the substance the verse insists on: no nation was left without the warning.",
            "bn": "দুটি কথা হুবহু এক দাবি নয়। যে ব্যাখ্যাগুলো বলে প্রত্যেক জাতিতে একজন নবী আগে গত হয়েছেন, সেগুলো সতর্ককারীকে চেনায় তাঁর পদ দিয়ে। মওদূদী সতর্কবাণীকে চেনান তার পৌঁছানো দিয়ে। কোনো জাতির মধ্যে যা পৌঁছাতে হবে তা একজন নবীর বার্তা, আর সেই বার্তা তাদের নিজেদের সীমানা ও প্রজন্মের বাইরে থেকেও আসতে পারে। আনা তাফসীরগুলো এ দুই পাঠের মধ্যে কোনোটিকে এগিয়ে রাখে না, এ লেখাও রাখবে না। দুই পাঠই আয়াতের মূল কথাটা ধরে রাখে: কোনো জাতিকেই সতর্কবাণী ছাড়া রাখা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Except the Arabs?",
          "bn": "আরবরা বাদে?"
        },
        "p": [
          {
            "en": "Al-Qurtubi closes his short comment with one report: qala Ibn Jurayj: illa al-'Arab, Ibn Jurayj said: except the Arabs. It touches a question other verses raise. 32:3 speaks of a people to whom no warner has come before you, and 36:6 of a people whose forefathers were not warned. The commentators' answers on 32:3 are set out in the article on that verse and are not repeated here. On this verse, Ibn Jurayj's line in al-Qurtubi is the one fetched text that names the Arabs as an exception.",
            "bn": "কুরতুবী তাঁর সংক্ষিপ্ত আলোচনা শেষ করেন একটি বর্ণনা দিয়ে: কালা ইবন জুরাইজ: ইল্লাল আরব। ইবন জুরাইজ বলেছেন: আরবরা বাদে। এটি এমন এক প্রশ্ন ছুঁয়ে যায়, যা অন্য আয়াতেও ওঠে। ৩২:৩ বলে এমন এক সম্প্রদায়ের কথা, যাদের কাছে তোমার আগে কোনো সতর্ককারী আসেনি। ৩৬:৬ বলে এমন সম্প্রদায়ের কথা, যাদের পূর্বপুরুষদের সতর্ক করা হয়নি। ৩২:৩ আয়াতে তাফসীরকারদের জবাব সেই আয়াতের লেখায় বলা আছে, এখানে আর পুনরাবৃত্তি করা হলো না। এ আয়াতের জন্য আনা লেখাগুলোর মধ্যে কেবল কুরতুবীর উদ্ধৃত ইবন জুরাইজের কথাতেই আরবদের ব্যতিক্রম বলা হয়েছে।"
          },
          {
            "en": "What the texts do not do is name the warners. Which prophet went to which of the many peoples of the earth, the commentators fetched here leave unsaid, and the Qur'an says of the messengers in 4:164: some We have related to you before, and some We have not related to you; 40:78 says the same. Any list of the unnamed, fixed to particular peoples or lands, goes beyond what these sources say. The verse asks the reader to believe that the warning came, not to guess where it went.",
            "bn": "লেখাগুলো যা করে না, তা হলো সতর্ককারীদের নাম বলা। পৃথিবীর অসংখ্য জাতির কোনটির কাছে কোন নবী গিয়েছিলেন, এখানে আনা তাফসীরগুলো তা বলে না। আর কুরআন ৪:১৬৪ আয়াতে রাসূলদের সম্পর্কে বলে: কিছু রাসূলের কথা আমি তোমাকে আগে শুনিয়েছি, আর কিছু রাসূলের কথা তোমাকে শোনাইনি। ৪০:৭৮ আয়াতও একই কথা বলে। নাম না জানা সতর্ককারীদের কোনো তালিকা বানিয়ে নির্দিষ্ট জাতি বা দেশের সঙ্গে জুড়ে দেওয়া এসব সূত্রের বাইরে চলে যায়। আয়াত পাঠকের কাছে চায় বিশ্বাস করতে যে সতর্কবাণী এসেছিল, কোথায় গিয়েছিল তা আন্দাজ করতে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Not the First Messenger",
          "bn": "প্রথম রাসূল নন"
        },
        "p": [
          {
            "en": "As-Sa'di joins the two halves of the verse with a short sentence: wa lasta bi-bid'in min ar-rusul, and you are not something new among the messengers. The phrase echoes 46:9, where the Prophet ﷺ is told to say, I am not something original among the messengers. Read that way, the second half of 35:24 is consolation: he is not a lone voice in history. The next verse carries the thought on. If they deny you, those before them denied too, though their messengers came with clear proofs, written ordinances and the enlightening Scripture (35:25).",
            "bn": "সা'দী আয়াতের দুই অংশ জোড়া দেন একটি ছোট বাক্যে: ওয়া লাসতা বিবিদইন মিনার রুসুল, তুমি রাসূলদের মধ্যে নতুন কিছু নও। কথাটি ৪৬:৯ আয়াতের প্রতিধ্বনি, যেখানে নবী ﷺ-কে বলতে বলা হয়েছে: আমি রাসূলদের মধ্যে নতুন কেউ নই। এভাবে পড়লে ৩৫:২৪-এর দ্বিতীয় অংশ এক সান্ত্বনা। ইতিহাসে তিনি একা কণ্ঠ নন। পরের আয়াত কথাটা আরও এগিয়ে নেয়। তারা যদি তোমাকে মিথ্যা বলে, তবে তাদের আগের লোকেরাও মিথ্যা বলেছিল, অথচ তাদের রাসূলগণ এসেছিলেন সুস্পষ্ট প্রমাণ, লিখিত বিধান আর আলোকিত কিতাব নিয়ে (৩৫:২৫)।"
          },
          {
            "en": "This needs saying plainly. At-Tabari speaks of warners who warned their nations of Allah's might for their disbelief, and 35:26 tells of those who disbelieved being seized. These verses describe what they describe about past nations and their messengers. They license nothing against any living person or community, and they give no one a warrant to declare where any people today stands. The verses just before drew the line for the warner himself: he was sent to warn, to bring good news and to convey, and guidance belonged to Allah.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। তাবারী এমন সতর্ককারীদের কথা বলেন, যাঁরা নিজেদের জাতিকে কুফরের কারণে আল্লাহর পাকড়াওয়ের ভয় দেখিয়েছিলেন। আর ৩৫:২৬ বলে, যারা কুফরী করেছিল তাদের পাকড়াও করা হয়েছিল। এ আয়াতগুলো অতীতের জাতি ও তাদের রাসূলদের সম্পর্কে যা বলে, শুধু সেটুকুই বলে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এগুলো কোনো কিছুর অনুমতি দেয় না। আজকের কোনো জাতি কোথায় দাঁড়িয়ে আছে, তা ঘোষণা করার অধিকারও কাউকে দেয় না। আগের আয়াতগুলো স্বয়ং সতর্ককারীর সীমাও টেনে দিয়েছে। তাঁকে পাঠানো হয়েছিল সতর্ক করতে, সুসংবাদ দিতে আর বার্তা পৌঁছে দিতে। হেদায়েত আল্লাহর হাতে।"
          },
          {
            "en": "And it points at the reader. The verse says no nation was left without a warner; for a reader today the warner's message is not a distant rumour but a Book within reach. The two titles still arrive in their order. The good news comes first, of a reward near and deferred, and the warning stands beside it. What the verse leaves to each of us is the choice the people in the Prophet's ﷺ parable faced: to heed him who has seen, or to wait for the morning.",
            "bn": "আর আয়াতটি পাঠকের দিকেও আঙুল তোলে। আয়াত বলছে, কোনো জাতিকে সতর্ককারী ছাড়া রাখা হয়নি। আজকের পাঠকের কাছে সতর্ককারীর বার্তা দূরের কোনো গুজব নয়, হাতের কাছেই থাকা এক কিতাব। দুটি উপাধি এখনো সেই ক্রমেই আসে। আগে সুসংবাদ, নিকটের ও পরের প্রতিদানের। আর তার পাশেই সতর্কবাণী। নবী ﷺ-এর উদাহরণের সেই লোকগুলো যে বাছাইয়ের সামনে দাঁড়িয়েছিল, আয়াত আমাদের প্রত্যেককে সেই বাছাইয়ের সামনেই রেখে যায়: যিনি দেখেছেন তাঁর কথা মানা, নাকি সকাল হওয়ার অপেক্ষায় বসে থাকা।"
          }
        ]
      }
    ]
  },
  "35:27": {
    "sections": [
      {
        "h": {
          "en": "From Ruined Nations to Rain",
          "bn": "ধ্বংস হওয়া জাতি থেকে বৃষ্টিতে"
        },
        "p": [
          {
            "en": "The verse arrives straight after a warning. 35:25 and 35:26 recall messengers who came with clear proofs, and peoples who denied them and were seized: and how was My reproach. Then the address turns to rain, fruit and mountains. Ma'arif al-Qur'an records two readings of the link. Some early commentators said these verses return to Allah's oneness, argued now from His power in nature. Others tied them to the comparisons just made in 35:19 to 35:22: the blind and the seeing, darkness and light, shade and heat.",
            "bn": "আয়াতটি আসে একটা সতর্কবাণীর ঠিক পরে। ৩৫:২৫ ও ৩৫:২৬ মনে করিয়ে দেয় সেই রসূলদের কথা, যাঁরা সুস্পষ্ট প্রমাণ নিয়ে এসেছিলেন, আর সেই জাতিদের কথা, যারা তাঁদের অস্বীকার করে পাকড়াও হয়েছিল। কী ভয়ংকর ছিল আমার শাস্তি! এরপরই কথা ঘুরে যায় বৃষ্টি, ফল আর পাহাড়ের দিকে। এই যোগসূত্র নিয়ে মাআরিফুল কুরআন দুটি মত উল্লেখ করে। আগের যুগের কিছু তাফসীরকার বলেছেন, এখানে আলোচনা আবার তাওহীদে ফিরে এসেছে, এবার প্রকৃতিতে আল্লাহর কুদরতের প্রমাণ দিয়ে। অন্যরা একে জুড়েছেন ৩৫:১৯ থেকে ৩৫:২২ পর্যন্ত তুলনাগুলোর সঙ্গে: অন্ধ ও চক্ষুষ্মান, অন্ধকার ও আলো, ছায়া ও রোদ।"
          },
          {
            "en": "On that second reading, Ma'arif says, what follows makes clear that difference within Allah's creation is inherent in it, present in living and lifeless things alike, and not only in shapes and colours but in traits and temperaments too. Then comes the opening question, alam tara, do you not see. At-Tabari reads it as addressed to the Prophet ﷺ: have you not seen, O Muhammad. Al-Qurtubi says this seeing is of the heart and of knowledge: has your knowledge not reached it, have you not seen with your heart?",
            "bn": "দ্বিতীয় মত অনুযায়ী, মাআরিফ বলে, সামনের কথাগুলো দেখিয়ে দেয় যে আল্লাহর সৃষ্টিতে পার্থক্য তার ভেতরেই গাঁথা। জীবন্ত আর প্রাণহীন সবকিছুতেই তা আছে, আর শুধু আকার ও রঙে নয়, স্বভাব ও প্রকৃতিতেও। তারপর আসে শুরুর প্রশ্ন: আলাম তারা, তুমি কি দেখ না? তাবারীর মতে প্রশ্নটি নবী ﷺ-কে লক্ষ্য করে: হে মুহাম্মাদ, তুমি কি দেখনি? কুরতুবী বলেন, এ দেখা অন্তরের দেখা, জ্ঞানের দেখা। অর্থাৎ, তোমার জ্ঞান কি সেখানে পৌঁছায়নি, তুমি কি অন্তর দিয়ে দেখনি যে আল্লাহ পানি নামিয়েছেন?"
          }
        ]
      },
      {
        "h": {
          "en": "One Water, Every Colour",
          "bn": "এক পানি, হাজার রং"
        },
        "p": [
          {
            "en": "Ibn Kathir frames the verse as Allah drawing attention to the perfection of His power in creating varied, differing things from one thing: the water He sends down from the sky. From it He brings out fruits of different colours, yellow, red, green, white and more, as anyone can see, varied too in taste and scent. He sets 13:4 beside it: neighbouring tracts of land, vines, crops and palms, watered with one water, and yet some are made better than others to eat.",
            "bn": "ইবন কাসীরের মতে আয়াতটিতে আল্লাহ তাঁর কুদরতের পূর্ণতার দিকে মনোযোগ টানছেন। একটিমাত্র জিনিস থেকে তিনি নানা রকম, পরস্পর ভিন্ন জিনিস সৃষ্টি করেন। সেই জিনিসটি হলো আকাশ থেকে নামানো পানি। তা দিয়ে তিনি বের করেন নানা রঙের ফল: হলুদ, লাল, সবুজ, সাদা, আরও কত রং। চোখের সামনেই দেখা যায়, স্বাদে আর ঘ্রাণেও সেগুলো আলাদা। এর পাশে তিনি আনেন ১৩:৪ আয়াত: পাশাপাশি জমিন, আঙুরের বাগান, শস্যক্ষেত আর খেজুর গাছ, সবই এক পানিতে সিঞ্চিত, তবু খাওয়ার স্বাদে কিছুকে কিছুর উপর শ্রেষ্ঠ করা হয়।"
          },
          {
            "en": "At-Tabari fills in the step the verse leaves unsaid. Allah sent down ghayth, rain, from the sky; We watered trees in the earth with it, and brought out from those trees fruits of differing colours, some red, some black, some yellow, and other colours besides. Al-Muyassar keeps the same order in its plain paraphrase: water sent down, trees given drink, fruits brought out of them in red, black, yellow and more. Neither commentator lingers on the list. The point is its range.",
            "bn": "আয়াতে যে ধাপটা উহ্য, তাবারী তা পূরণ করে দেন। আল্লাহ আকাশ থেকে গাইস, অর্থাৎ বৃষ্টি নামিয়েছেন। আমি তা দিয়ে জমিনের গাছপালাকে পানি দিয়েছি, তারপর সেসব গাছ থেকে বের করেছি নানা রঙের ফল। কোনোটা লাল, কোনোটা কালো, কোনোটা হলুদ, আরও অন্যান্য রং। মুয়াসসারও সহজ ভাষায় একই ধারা রাখে: পানি নামানো হলো, গাছ পানি পেল, তা থেকে বেরোল লাল, কালো, হলুদ আর আরও নানা রঙের ফল। দুজনের কেউই তালিকা নিয়ে বেশি সময় দেন না। আসল কথা রঙের বিস্তার।"
          },
          {
            "en": "As-Sa'di draws out what makes that range striking. Allah mentions here His creation of contrasting things whose origin is one and whose material is one, though the gap between them is plain and familiar. The water is one and the earth is one, yet the fruits and plants that come out are many. Al-Qurtubi reaches the same observation through the single word bihi, by it: by the water, which is one, while the fruits differ. One cause stands against many results.",
            "bn": "রঙের এই বিস্তার কেন চমক জাগায়, সা'দী তা খুলে বলেন। আল্লাহ এখানে এমন সব বিপরীতধর্মী জিনিসের সৃষ্টির কথা বলছেন, যাদের মূল এক, উপাদানও এক। অথচ তাদের মধ্যে ফারাক চোখে পড়ার মতো, সবার চেনা। পানি একই, মাটিও একই, তবু তা থেকে বেরোয় অসংখ্য রকমের ফল আর উদ্ভিদ। কুরতুবী একই কথায় পৌঁছান ছোট্ট একটি শব্দ ধরে: বিহী, তা দিয়ে। অর্থাৎ সেই পানি দিয়ে, যা এক, অথচ ফলগুলো ভিন্ন ভিন্ন। কারণ একটি, ফল অনেক।"
          }
        ]
      },
      {
        "h": {
          "en": "From He Sent to We Brought",
          "bn": "'তিনি নামালেন' থেকে 'আমি বের করলাম'"
        },
        "p": [
          {
            "en": "The verse changes its speaker midway. It opens in the third person, Allah sent down water from the sky, and goes on in the first person plural: fa-akhrajna bihi, so We brought out by it. Al-Qurtubi names this talwin al-khitab, a change in the manner of address, and moves on without building a lesson on it. Anyone listening in Arabic hears the turn: the sentence that began by pointing to Allah continues with Allah Himself speaking of what He brought out.",
            "bn": "আয়াতের মাঝপথে বক্তার ভঙ্গি বদলে যায়। শুরুতে আল্লাহর নাম নিয়ে বলা হয়: আল্লাহ আকাশ থেকে পানি নামিয়েছেন। তারপর আল্লাহ নিজেই বলেন, বহুবচনে: ফাআখরাজনা বিহী, অতঃপর আমি তা দিয়ে বের করেছি। কুরতুবী একে বলেন তালউইনুল খিতাব, সম্বোধনের ধরন বদলানো। এর উপর তিনি আলাদা কোনো শিক্ষা দাঁড় করান না, সামনে এগিয়ে যান। আরবিতে যে শোনে, সে বাঁকটা টের পায়। যে বাক্য আল্লাহর দিকে ইশারা করে শুরু হয়েছিল, তা এগোয় আল্লাহর নিজের মুখে, তিনি কী বের করে আনলেন সে কথায়।"
          },
          {
            "en": "Ma'arif al-Qur'an notices a smaller difference. For the fruits the verse says mukhtalifan alwanuha, accusative; for the mountains, mukhtalifun alwanuha, nominative. Ma'arif takes the first as adverbial and the second as adjectival, notes that an adjective usually marks a lasting quality while an adverbial can mark a passing state, and suggests a possible hint: fruit colours keep changing, mountain colours stay. Al-Qurtubi parses the same word differently, as an accusative describing word for thamarat, fruits, governing alwanuha. The hint rests on one parsing, and the two accounts differ.",
            "bn": "মাআরিফুল কুরআন আরও সূক্ষ্ম একটা পার্থক্য লক্ষ করে। ফলের বেলায় আয়াত বলে মুখতালিফান আলওয়ানুহা, যবরযুক্ত রূপে। পাহাড়ের বেলায় মুখতালিফুন আলওয়ানুহা, পেশযুক্ত রূপে। মাআরিফ প্রথমটিকে অবস্থাবাচক আর দ্বিতীয়টিকে গুণবাচক ধরে। সে বলে, গুণবাচক শব্দ সাধারণত স্থায়ী গুণ বোঝায়, আর অবস্থাবাচক বোঝাতে পারে বদলে যাওয়া অবস্থা। তাই এখানে হয়তো ইঙ্গিত আছে: ফলের রং বদলাতে থাকে, পাহাড়ের রং থেকে যায়। কুরতুবী অবশ্য শব্দটিকে অন্যভাবে বিশ্লেষণ করেন, ছামারাত অর্থাৎ ফলের বিশেষণ হিসেবে, যা আলওয়ানুহাকে নিয়ন্ত্রণ করে। ইঙ্গিতটি একটি বিশ্লেষণের উপর দাঁড়িয়ে, আর দুই বর্ণনা এক নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Bands Across the Rock",
          "bn": "পাথরের গায়ে রঙের ডোরা"
        },
        "p": [
          {
            "en": "Then the mountains: wa-mina al-jibali judadun, and in the mountains are judad. Ibn Kathir explains that Allah likewise created the mountains in different colours, white and red, as can be seen, and in some of them tara'iq, streaks or tracks. These are the judad, plural of judda, also of different colours. He reports from Ibn Abbas that al-judad means al-tara'iq, and says the same was held by Abu Malik, al-Hasan, Qatada and as-Suddi.",
            "bn": "এরপর পাহাড়ের কথা: ওয়া মিনাল জিবালি জুদাদুন, আর পাহাড়ের মধ্যে আছে জুদাদ। ইবন কাসীর ব্যাখ্যা করেন, আল্লাহ পাহাড়গুলোকেও একইভাবে নানা রঙে সৃষ্টি করেছেন। চোখেই দেখা যায় সাদা আর লাল পাহাড়। আর কোনো কোনোটির গায়ে আছে তারাইক, অর্থাৎ রেখা বা পথের মতো দাগ। এগুলোই জুদাদ, একবচনে জুদ্দা, এগুলোর রংও নানা রকম। তিনি ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন যে আল-জুদাদ মানে আত-তারাইক। তিনি বলেন, আবু মালিক, হাসান, কাতাদা ও সুদ্দীও একই কথা বলেছেন।"
          },
          {
            "en": "At-Tabari adds a picture. The judad are khitat, lines running through the mountains, white, red and black, like roads, and the singular is judda. He cites a verse of Imru' al-Qays describing a donkey, where judda is the dark stripe along the animal's back. In his reading, mukhtalifun alwanuha, of varied colours, refers to the colours of the streaks themselves. Al-Baghawi is briefer: the judad are turuq and khitat, tracks and lines, singular judda, on the pattern of mudda and mudad.",
            "bn": "তাবারী এর সঙ্গে একটা ছবি জুড়ে দেন। জুদাদ হলো খিতাত, পাহাড়ের বুক চিরে চলে যাওয়া রেখা, সাদা, লাল আর কালো, ঠিক রাস্তার মতো। একবচনে জুদ্দা। প্রমাণ হিসেবে তিনি বুনো গাধার বর্ণনায় ইমরুল কায়সের একটি কবিতার চরণ আনেন। সেখানে জুদ্দা মানে প্রাণীটির পিঠ বরাবর কালো ডোরা। তাবারীর মতে মুখতালিফুন আলওয়ানুহা, অর্থাৎ নানা রঙের, কথাটি ওই রেখাগুলোর রঙের দিকেই ইঙ্গিত করে। বাগাভী আরও সংক্ষেপে বলেন: জুদাদ মানে তুরুক ও খিতাত, পথ ও রেখা। একবচনে জুদ্দা, যেমন মুদ্দা থেকে মুদাদ।"
          },
          {
            "en": "Al-Qurtubi gives the same core sense: the judad are streaks of differing colours, even though the whole is stone or earth. He quotes the lexicographer al-Jawhari: a judda is the line on a donkey's back that differs from the rest of its colour, and in the verse the judad are streaks that differ from the colour of the mountain. He adds two uses from speech: a cloak called mujaddad has lines of different colours, and a man rides a judda of a matter when he forms a view on it.",
            "bn": "কুরতুবীর কাছেও মূল অর্থ একই: জুদাদ হলো নানা রঙের রেখা, যদিও গোটা পাহাড়টা পাথর বা মাটিরই। তিনি অভিধানবিদ জাওহারীকে উদ্ধৃত করেন। জুদ্দা হলো গাধার পিঠের সেই রেখা, যার রং শরীরের বাকি রং থেকে আলাদা। আর আয়াতে জুদাদ মানে এমন রেখা, যার রং পাহাড়ের রং থেকে ভিন্ন। মুখের ভাষা থেকেও তিনি দুটি ব্যবহার আনেন। মুজাদ্দাদ চাদর বলা হয় যার গায়ে নানা রঙের ডোরা। আর কেউ কোনো বিষয়ে একটা মত স্থির করলে বলা হয়, সে বিষয়টির একটা জুদ্দায় চড়ে বসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Pieces, Paths and Readings",
          "bn": "টুকরো, পথ আর ভিন্ন পাঠ"
        },
        "p": [
          {
            "en": "Al-Qurtubi records more. Al-Akhfash observed that if judad were the plural of jadid, new, it would have been judud, on the pattern of sarir and surur, so it is not that word. Another view, relayed from Ibn Bahr, takes judad as pieces, from jaddadtu al-shay', I cut the thing. Ma'arif al-Qur'an holds both senses: the well-known meaning of judda is a small pathway, while some respected elders took it as a tract, patch or segment. Either way, parts of the mountains differ in colour.",
            "bn": "কুরতুবী আরও কিছু কথা লিখে রাখেন। আখফাশ বলেছেন, জুদাদ যদি জাদীদ, অর্থাৎ নতুন শব্দের বহুবচন হতো, তাহলে হতো জুদুদ, যেমন সারীর থেকে সুরুর। কাজেই এটা সেই শব্দ নয়। ইবন বাহর থেকে বর্ণিত আরেক মতে জুদাদ মানে টুকরো, এসেছে জাদ্দাদতুশ শাইআ থেকে, অর্থাৎ জিনিসটা আমি কেটেছি। মাআরিফুল কুরআনেও দুটি অর্থই আছে। জুদ্দার প্রসিদ্ধ অর্থ ছোট পথ। আবার কিছু সম্মানিত পূর্বসূরি একে ধরেছেন ভূখণ্ড, অংশ বা টুকরো অর্থে। যেভাবেই ধরা হোক, পাহাড়ের বিভিন্ন অংশের রং আলাদা।"
          },
          {
            "en": "Through al-Zamakhshari, al-Qurtubi also relays two reported readings from az-Zuhri: judud, plural of jadida, in the same sense of a streak, and judad with two short a-vowels, meaning a clear, open road, used here for streaks and lines that stand apart from one another. These are readings relayed by a commentator, and they barely move the picture. Whichever word is read, the mountains carry bands the eye can follow, and the verse sets them beside the fruit as a second witness.",
            "bn": "যামাখশারীর সূত্রে কুরতুবী যুহরী থেকে বর্ণিত দুটি পাঠও উল্লেখ করেন। একটি জুদুদ, জাদীদা শব্দের বহুবচন, অর্থ সেই রেখাই। অন্যটি জাদাদ, দুই যবরে, যার অর্থ স্পষ্ট খোলা পথ। এখানে তা বোঝায় এমন রেখা আর দাগ, যেগুলো একটা থেকে আরেকটা আলাদা হয়ে চোখে পড়ে। এগুলো একজন তাফসীরকারের বর্ণনা করা পাঠ, ছবিটা এতে প্রায় বদলায় না। যে শব্দই পড়া হোক, পাহাড়ের গায়ে এমন ডোরা আছে যা চোখ দিয়ে অনুসরণ করা যায়। আর আয়াত সেগুলোকে ফলের পাশে দ্বিতীয় সাক্ষী হিসেবে দাঁড় করায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Black Like the Crow",
          "bn": "কাকের মতো কালো"
        },
        "p": [
          {
            "en": "The list ends with wa-gharabibu sud, and intensely black ones. Ibn Kathir reports from Ikrima that al-gharabib are tall black mountains, and says the same was held by Abu Malik, Ata al-Khurasani and Qatada. He then quotes Ibn Jarir, at-Tabari, on Arab usage: when the Arabs describe something black as very black, they say aswad ghirbib. At-Tabari's own text says the same, that the phrase is used when a thing is described as being of intense blackness.",
            "bn": "তালিকা শেষ হয় এ কথায়: ওয়া গারাবীবু সূদ, আর গাঢ় কালো। ইবন কাসীর ইকরিমা থেকে বর্ণনা করেন, আল-গারাবীব মানে উঁচু কালো পাহাড়। তিনি বলেন, আবু মালিক, আতা আল-খুরাসানী ও কাতাদাও একই কথা বলেছেন। এরপর তিনি ইবন জারীর অর্থাৎ তাবারীর কথা আনেন আরবদের বাকরীতি নিয়ে। কোনো কালো জিনিসকে খুব কালো বোঝাতে আরবরা বলে, আসওয়াদ গিরবীব। তাবারীর নিজের তাফসীরেও একই কথা আছে: কোনো কিছুর কালো রং খুব গাঢ় বোঝাতে এই শব্দ বলা হয়।"
          },
          {
            "en": "Al-Baghawi gives the root of the image: aswad ghirbib means very black, by comparison with the colour of the ghurab, the crow, and he glosses the phrase as black streaks. Al-Qurtubi quotes Abu Ubayda that the ghirbib is the intensely black, and adds that the Arabs call something of intense blackness, coloured like the crow, aswad ghirbib; he quotes al-Jawhari to the same effect. As-Sa'di keeps to the plain sense, extremely black, and al-Muyassar renders the phrase as mountains of intense blackness.",
            "bn": "উপমাটার উৎস বাগাভী বলে দেন। আসওয়াদ গিরবীব মানে খুব কালো, গুরাব অর্থাৎ কাকের রঙের সঙ্গে তুলনা করে। আর পুরো কথাটার অর্থ তিনি করেন কালো রেখা। কুরতুবী আবু উবাইদা থেকে আনেন, গিরবীব মানে গাঢ় কালো। সঙ্গে যোগ করেন, যার রং কাকের মতো গাঢ় কালো, আরবরা তাকে বলে আসওয়াদ গিরবীব। জাওহারী থেকেও তিনি একই অর্থ উদ্ধৃত করেন। সা'দী সরল অর্থেই থাকেন: খুবই গাঢ় কালো। আর মুয়াসসার কথাটির অর্থ করে গাঢ় কালো রঙের পাহাড়।"
          },
          {
            "en": "Al-Qurtubi also cites lines of poetry using the word, and relays, with no chain and no source, a narration attributed to the Prophet ﷺ in which the word ghirbib appears, on the subject of dyeing hair black. It is not graded where he cites it, it is not about this verse, and nothing here is built on it. None of the commentaries fetched for this verse attaches a sound hadith to it, and none gives an occasion of revelation.",
            "bn": "কুরতুবী শব্দটির ব্যবহার দেখাতে কয়েকটি কবিতার চরণও আনেন। সেই সঙ্গে কোনো সনদ বা উৎস ছাড়া নবী ﷺ-এর নামে একটি বর্ণনা উল্লেখ করেন, যাতে গিরবীব শব্দটি আছে, বিষয় চুলে কালো খেজাব লাগানো। তিনি যেখানে এটি এনেছেন সেখানে এর কোনো মান নির্ণয় নেই, এ আয়াতের সঙ্গেও এর সম্পর্ক নেই, তাই এখানে এর উপর কিছুই দাঁড় করানো হয়নি। এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীরেই আয়াতটির সঙ্গে যুক্ত কোনো সহীহ হাদীস নেই, শানে নুযূলও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Word Comes First",
          "bn": "কোন শব্দ আগে, কোনটা পরে"
        },
        "p": [
          {
            "en": "Gharabibu sud puts the intensifier before the colour, where Arab usage puts it after: aswad ghirbib, black, intensely so. At-Tabari explains this as taqdim and ta'khir, a word placed first that is meant to be read after, so the sense is sud gharabib, with black made a description of the gharabib. Al-Baghawi says the same, and al-Qurtubi relays it from Abu Ubayda: there is an inversion in the speech, and the meaning is that among the mountains are intensely black ones.",
            "bn": "গারাবীবু সূদ কথায় জোর দেওয়ার শব্দটি রঙের আগে এসেছে, অথচ আরবদের রীতিতে তা আসে পরে: আসওয়াদ গিরবীব, কালো, গাঢ় কালো। তাবারী একে বলেন তাকদীম ও তা'খীর। অর্থাৎ যে শব্দ পরে পড়ার কথা, তা আগে বসানো হয়েছে। তাই অর্থ দাঁড়ায় সূদ গারাবীব, আর কালো রং হয়েছে গারাবীবের বিশেষণ। বাগাভীও তাই বলেন। কুরতুবী আবু উবাইদা থেকে একই কথা আনেন: বাক্যে আগে-পরে করা হয়েছে, আর অর্থ হলো, পাহাড়ের মধ্যে আছে গাঢ় কালো পাহাড়ও।"
          },
          {
            "en": "Ibn Kathir does not accept this so readily. He reports that, because of that usage, some commentators called the phrase a case of inversion, meaning sud gharabib, and then writes: wa-fima qalahu nazar, what was said is open to objection. The text fetched gives no further reason. Al-Qurtubi offers another route, from al-Jawhari: say gharabib sud and you make sud a substitute, badal, for gharabib, since words that intensify a colour do not come first. The commentators differ here, and the difference stands.",
            "bn": "ইবন কাসীর কথাটা এত সহজে মেনে নেন না। তিনি জানান, ওই বাকরীতির কারণেই কিছু তাফসীরকার একে আগে-পরে করার দৃষ্টান্ত বলেছেন, অর্থ সূদ গারাবীব। এরপর তিনি লেখেন: ওয়া ফীমা কালাহু নাযার, যা বলা হয়েছে তাতে আপত্তির জায়গা আছে। আমাদের সংগ্রহ করা পাঠে এর বেশি কারণ তিনি দেননি। কুরতুবী জাওহারী থেকে আরেকটি পথ দেখান। গারাবীব সূদ বললে সূদ শব্দটি হয় গারাবীবের বদল, অর্থাৎ স্থলাভিষিক্ত শব্দ, কারণ রঙে জোর দেওয়ার শব্দ আগে বসে না। এখানে তাফসীরকারদের মত ভিন্ন, আর সেই ভিন্নতা যেমন আছে তেমনই থাকল।"
          },
          {
            "en": "Ma'arif al-Qur'an reads something into the order of the colours themselves. White is named first and black last, and between them comes red, together with the phrase of different colours. This, it suggests, could be a hint that the colours of this world are really two, white and black, and that the rest emerge from compounding them in different degrees. That is Ma'arif's own reflection, offered as a possible hint. The verse names white, red, varied shades and black, and says nothing about how colours arise.",
            "bn": "মাআরিফুল কুরআন রংগুলোর ক্রম থেকেও একটা কথা বের করে। প্রথমে এসেছে সাদা, শেষে কালো, আর মাঝে লাল, তার সঙ্গে 'নানা রঙের' কথাটি। মাআরিফের মতে এতে হয়তো ইঙ্গিত আছে যে এ দুনিয়ার রং আসলে দুটি, সাদা আর কালো। বাকি সব রং এ দুটির নানা মাত্রার মিশ্রণে তৈরি। এটা মাআরিফের নিজস্ব ভাবনা, সম্ভাব্য একটা ইঙ্গিত হিসেবেই বলা। আয়াত নিজে শুধু সাদা, লাল, নানা আভা আর কালোর নাম নেয়। রং কীভাবে তৈরি হয়, সে বিষয়ে কিছুই বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sign Read, Not a Rank",
          "bn": "নিদর্শন, মর্যাদার মাপ নয়"
        },
        "p": [
          {
            "en": "Why list colours at all? As-Sa'di answers that Allah mentions these contrasting things from one origin to point His servants to the perfection of His power and the wonder of His wisdom. He adds a detail about the mountains: Allah made them pegs for the earth, and you find them interlocked, even as one mountain, yet carrying many colours, white streaks, yellow and red ones, and intensely black ones. Ibn Kathir opens on the same note, that Allah is drawing attention to His perfect power in creation.",
            "bn": "রঙের এই তালিকা কেন? সা'দীর জবাব, একই মূল থেকে আসা এসব বিপরীতধর্মী জিনিসের কথা আল্লাহ বলেছেন, যাতে বান্দারা তাঁর কুদরতের পূর্ণতা আর হিকমতের অভিনবত্ব চিনতে পারে। পাহাড় নিয়ে তিনি একটা খুঁটিনাটিও যোগ করেন। আল্লাহ পাহাড়কে জমিনের জন্য খুঁটি বানিয়েছেন। দেখবেন সেগুলো পরস্পর জড়ানো, যেন একটাই পাহাড়। অথচ তার গায়ে কত রং: সাদা রেখা, হলুদ আর লাল রেখা, আর গাঢ় কালো। ইবন কাসীরও শুরু করেন একই সুরে: সৃষ্টিতে আল্লাহ তাঁর পূর্ণ কুদরতের দিকে মনোযোগ টানছেন।"
          },
          {
            "en": "This verse describes colours in fruit and in mountains as signs of their Maker, and the commentators speak of what anyone can observe; this page makes no claim of its own about how rocks or their colours form. It ranks nothing by colour, and it licenses nothing against any person or people for the colour of their skin. 35:28 carries the theme on to people and animals; see also 30:22 and 49:13. The opening question, do you not see, asks for eyes that look and then remember the Maker of it all.",
            "bn": "এ আয়াত ফল আর পাহাড়ের রংকে তাদের স্রষ্টার নিদর্শন হিসেবে তুলে ধরে, আর তাফসীরকাররা কথা বলেন যা যে কেউ চোখে দেখতে পায় তা নিয়েই। পাথর বা তার রং কীভাবে তৈরি হয়, সে বিষয়ে এ লেখা নিজে কোনো দাবি করছে না। আয়াতটি রঙের ভিত্তিতে কাউকে উঁচু-নিচু করে না। গায়ের রঙের কারণে কোনো মানুষ বা জাতির বিরুদ্ধে কিছু করার অনুমতিও দেয় না। ৩৫:২৮ এই প্রসঙ্গ মানুষ আর প্রাণীর দিকে নিয়ে যায়। আরও দেখুন ৩০:২২ ও ৪৯:১৩। শুরুর প্রশ্ন, তুমি কি দেখ না, এমন চোখ চায় যা তাকায়, তারপর সবকিছুর স্রষ্টাকে স্মরণ করে।"
          }
        ]
      }
    ]
  },
  "35:28": {
    "sections": [
      {
        "h": {
          "en": "Colours in the Living",
          "bn": "প্রাণীজগতের রঙে রঙে"
        },
        "p": [
          {
            "en": "The verse finishes a survey that 35:27 began. There, rain comes down from the sky and brings out fruits of differing colours, and the mountains carry streaks of white and red in varying shades, and others jet black. Our verse carries the same survey into living things: wa-mina-n-nasi wad-dawabbi wal-an'ami mukhtalifun alwanuhu kadhalik, and among people, moving creatures and grazing livestock there are likewise differing colours. At-Tabari reads kadhalik as the link back: just as the fruits and the mountains differ in red, white, black, yellow and other colours.",
            "bn": "আগের আয়াত ৩৫:২৭ যে পর্যবেক্ষণ শুরু করেছিল, এ আয়াত তা শেষ করে। সেখানে আকাশ থেকে বৃষ্টি নামে, তা দিয়ে বেরোয় নানা রঙের ফল। পাহাড়ের গায়ে থাকে সাদা আর লাল ডোরা, প্রতিটির রং আবার নানা মাত্রার, আর কিছু একেবারে কুচকুচে কালো। আমাদের আয়াত সেই একই দৃষ্টি নিয়ে যায় প্রাণীর দিকে: ওয়া মিনান নাসি ওয়াদ দাওয়াব্বি ওয়াল আনআমি মুখতালিফুন আলওয়ানুহু কাযালিক, মানুষ, বিচরণশীল প্রাণী আর গবাদি পশুর মধ্যেও তেমনি রয়েছে নানা রং। তাবারী কাযালিক শব্দটিকে পেছনের সঙ্গে জোড়েন। তাঁর কথায়, ফল আর পাহাড় যেমন লাল, সাদা, কালো, হলুদ ও অন্যান্য রঙে ভিন্ন ভিন্ন, এরাও তেমন।"
          },
          {
            "en": "At-Tabari supports this with Qatada, who glossed each colour of 35:27 and then said: as the colours of these differ, so the colours of people, beasts and cattle differ likewise. Ad-Dahhak, in the same place, moves from the white, red and black tracks of the mountains straight to people: and so people differ in their colours. Ibn Kathir defines the terms. Ad-dawabb is everything that walks on legs, and the an'am are named after it as a particular case placed after the general one.",
            "bn": "এ ব্যাখ্যার পক্ষে তাবারী কাতাদার উক্তি আনেন। কাতাদা ৩৫:২৭ আয়াতের প্রতিটি রঙের অর্থ বলে শেষে বলেছেন: এগুলোর রং যেমন ভিন্ন, মানুষ, জীবজন্তু আর গবাদি পশুর রংও তেমনি ভিন্ন। একই জায়গায় দাহহাকের কথাও আছে। পাহাড়ের সাদা, লাল আর কালো পথরেখার কথা বলেই তিনি সোজা চলে যান মানুষে: মানুষও তেমনি নানা রঙের। শব্দগুলোর সংজ্ঞা দেন ইবন কাসীর। আদ-দাওয়াব্ব মানে পায়ে ভর দিয়ে চলা সব প্রাণী। আনআম তারই একটি বিশেষ অংশ, সাধারণের পরে বিশেষকে আলাদা করে বলা হয়েছে।"
          },
          {
            "en": "Ibn Kathir then describes the range among people, from peoples of deep darkness of skin to peoples of great fairness, with the Arabs in between, and cites 30:22, where the difference of tongues and colours is a sign for those who know. He adds that beasts and cattle differ in colour even within one species, and that a single animal may be piebald, carrying this colour and that. He closes the point with a line of praise: blessed is Allah, the best of creators. In his telling the colours are workmanship to be admired, and the praise is for their Maker.",
            "bn": "এরপর ইবন কাসীর মানুষের রঙের বিস্তার বর্ণনা করেন। একদিকে গাঢ় কালো গায়ের রঙের জাতি, অন্যদিকে খুব ফর্সা জাতি, আর মাঝামাঝি আরবরা। তিনি ৩০:২২ আয়াতও উদ্ধৃত করেন, যেখানে ভাষা ও বর্ণের বৈচিত্র্যকে জ্ঞানীদের জন্য নিদর্শন বলা হয়েছে। তিনি আরও বলেন, জীবজন্তু ও গবাদি পশুর রং এক প্রজাতির ভেতরেও আলাদা হয়। এমনকি একটি প্রাণীর গায়েই থাকতে পারে ছোপ ছোপ নানা রং। কথাটা তিনি শেষ করেন প্রশংসায়: সর্বোত্তম স্রষ্টা আল্লাহ কত বরকতময়! তাঁর বর্ণনায় রংগুলো দেখার মতো কারুকাজ, আর প্রশংসা তার কারিগরের।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Kadhalik Belongs",
          "bn": "কাযালিক কোন দিকের"
        },
        "p": [
          {
            "en": "Al-Baghawi pauses on a point of grammar. The pronoun in alwanuhu, its colours, is masculine, and he gives two explanations: it follows the word min, or it refers back to something left unsaid, so that the full sense is: and among people, beasts and cattle is that which is of differing colours. The Muyassar paraphrase supplies the same unspoken words. On kadhalik al-Baghawi writes: as the colours of the fruits and the mountains differ. Then he says the sentence is complete here, and that the next clause begins afresh.",
            "bn": "বাগাভী একটি ব্যাকরণের প্রশ্নে থামেন। আলওয়ানুহু, অর্থাৎ তার রং, এখানে সর্বনামটি পুংলিঙ্গ। তিনি এর দুটি কারণ দেখান। হয় এটি মিন শব্দের অনুসরণে এসেছে, নয়তো এটি ফিরে গেছে উহ্য একটি শব্দের দিকে। তখন পূর্ণ অর্থ দাঁড়ায়: মানুষ, জীবজন্তু আর গবাদি পশুর মধ্যে এমনও আছে যা নানা রঙের। মুয়াসসারের ব্যাখ্যাতেও এই উহ্য কথাটুকু জুড়ে দেওয়া আছে। কাযালিক সম্পর্কে বাগাভী লেখেন: ফল আর পাহাড়ের রং যেমন ভিন্ন। তারপর বলেন, বাক্য এখানেই শেষ, পরের অংশ শুরু হয়েছে নতুন করে।"
          },
          {
            "en": "Ma'arif al-Qur'an explains why translations put a full stop after kadhalik: according to the majority of commentators this is a place of pause, which ties the word to the colours before it. It then reports narrations that tie the word to the following sentence. On that reading, the way fruits, mountains, people and animals differ in colour, people likewise differ in degrees of awe of Allah, and each degree follows a degree of knowledge. Al-Qurtubi calls kadhalik the completion of the sentence, and his gloss reads: likewise the states of the servants differ in khashyah.",
            "bn": "অনুবাদে কাযালিকের পরে দাঁড়ি কেন বসে, মাআরিফুল কুরআন তা বুঝিয়ে বলে। অধিকাংশ তাফসীরকারের মতে এখানে ওয়াকফ, অর্থাৎ থামার জায়গা। তাতে শব্দটি আগের রঙের প্রসঙ্গের সঙ্গে যুক্ত হয়। তারপর সে এমন কিছু বর্ণনার কথা জানায়, যা শব্দটিকে পরের বাক্যের সঙ্গে জোড়ে। সে পাঠে অর্থ হয়: ফল, পাহাড়, মানুষ আর প্রাণী যেমন রঙে আলাদা, মানুষ তেমনি আল্লাহভীতির মাত্রায়ও আলাদা। আর ভয়ের প্রতিটি মাত্রা আসে জ্ঞানের মাত্রা অনুযায়ী। কুরতুবী কাযালিককে বাক্যের সমাপ্তি বলেন। তাঁর ব্যাখ্যা: তেমনি খাশইয়াহর ক্ষেত্রে বান্দাদের অবস্থাও ভিন্ন ভিন্ন।"
          },
          {
            "en": "Al-Qurtubi also carries a question from az-Zamakhshari about a reading reported from 'Umar ibn 'Abd al-'Aziz and related from Abu Hanifa: innama yakhsha-llahu min 'ibadihi-l-'ulama'a, with Allah as the subject and the scholars as the object. Az-Zamakhshari's answer is that khashyah in this reading is a metaphor. Its meaning is that Allah holds them in honour and esteem, as an awe-inspiring man is esteemed among people. The text recited in the mushaf has the scholars as the ones who fear and Allah as the One feared.",
            "bn": "কুরতুবী যামাখশারীর একটি প্রশ্নও উদ্ধৃত করেন। প্রশ্নটি এক পাঠ নিয়ে, যা উমর ইবন আবদুল আযীযের পাঠ বলে বর্ণিত এবং আবূ হানীফা থেকেও উল্লিখিত: ইন্নামা ইয়াখশাল্লাহু মিন ইবাদিহিল উলামাআ। এ পাঠে আল্লাহ কর্তা, আর আলিমরা কর্ম। যামাখশারীর জবাব হলো, এ পাঠে খাশইয়াহ শব্দটি রূপক। এর অর্থ, আল্লাহ তাঁদের সম্মান ও মর্যাদা দেন, যেমন সমাজে একজন সম্ভ্রম জাগানো মানুষকে সবাই সমীহ করে। মুসহাফে যে পাঠ তিলাওয়াত হয়, তাতে ভয় করেন আলিমরা, আর যাঁকে ভয় করা হয় তিনি আল্লাহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Many Shades, One Origin",
          "bn": "এক মূল, বহু রং"
        },
        "p": [
          {
            "en": "As-Sa'di widens the observation. People, beasts and cattle differ in colour, description, voice and form, all of it visible to the eye, and all of it from one origin and one material. That disparity, he says, is a rational proof of the will of Allah, which singled out each thing with its colour and description, and of His power, which brought them into being so. It shows His wisdom and mercy as well, because the difference serves known benefits: knowing the ways, and people recognising one another.",
            "bn": "সা'দী পর্যবেক্ষণটা আরও বড় করে দেখান। মানুষ, জীবজন্তু আর গবাদি পশু রঙে, গুণে, কণ্ঠস্বরে ও গঠনে আলাদা। এসব চোখে দেখা যায়, অথচ সবার মূল এক, উপাদানও এক। তাঁর মতে এই পার্থক্য আল্লাহর ইচ্ছার একটি যৌক্তিক প্রমাণ। সেই ইচ্ছাই প্রত্যেককে আলাদা রং আর বৈশিষ্ট্য দিয়ে চিহ্নিত করেছে। এ তাঁর কুদরতেরও প্রমাণ, যিনি এদের এভাবে অস্তিত্বে এনেছেন। এতে তাঁর হিকমত ও রহমতও ধরা পড়ে, কারণ এই ভিন্নতার জানা উপকার আছে: পথঘাট চেনা যায়, মানুষ একে অপরকে চিনতে পারে।"
          },
          {
            "en": "He adds that the same variety proves the breadth of Allah's knowledge, and that He will raise those in the graves. Then comes his turn towards our clause. The heedless person looks at these things with a heedless look that brings no remembrance. The one who benefits is the one who fears Allah and grasps, by sound reflection, the wisdom in them. The Muyassar names the same object of knowledge: His power over all things, including the difference among these creatures although their cause is one, with reflection on the lessons they hold.",
            "bn": "তিনি আরও বলেন, এই বৈচিত্র্য আল্লাহর জ্ঞানের ব্যাপ্তিরও প্রমাণ, আর প্রমাণ যে তিনি কবরবাসীদের আবার জীবিত করবেন। তারপর তিনি আমাদের বাক্যাংশের দিকে ফেরেন। গাফিল মানুষ এসব দেখে গাফিলের চোখে, তাতে তার কোনো উপদেশ গ্রহণ হয় না। উপকার পান সেই ব্যক্তি, যিনি আল্লাহকে ভয় করেন এবং সঠিক চিন্তা দিয়ে এর ভেতরের হিকমত বোঝেন। মুয়াসসারও জ্ঞানের একই বিষয়ের নাম বলে: সব কিছুর উপর আল্লাহর কুদরত। এর মধ্যে আছে উৎস এক হওয়া সত্ত্বেও এসব সৃষ্টির ভিন্নতা, আর তাতে থাকা উপদেশ ও শিক্ষা নিয়ে ভাবা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Restriction in Innama",
          "bn": "ইন্নামার সীমারেখা"
        },
        "p": [
          {
            "en": "Then the turn: innama yakhsha-llaha min 'ibadihi-l-'ulama', only those of His servants who have knowledge fear Allah. Ma'arif al-Qur'an notes that innama expresses restriction, so the plain sense is that only the 'ulama' fear Allah. It then cites Ibn 'Atiyya and others, through Abu Hayyan's al-Bahr al-Muhit, for a second use of the particle: singling something out. On that view fear of Allah is a quality especially due from the 'ulama', and the verse does not imply that others have none of it.",
            "bn": "এরপর মোড়: ইন্নামা ইয়াখশাল্লাহা মিন ইবাদিহিল উলামা, আল্লাহর বান্দাদের মধ্যে কেবল জ্ঞানীরাই তাঁকে ভয় করে। মাআরিফুল কুরআন বলে, ইন্নামা শব্দটি সীমাবদ্ধতা বোঝায়। তাই সরল অর্থ হলো, কেবল উলামাই আল্লাহকে ভয় করেন। তারপর সে আবূ হাইয়ানের আল-বাহরুল মুহীত থেকে ইবন আতিয়্যা ও অন্যদের মত উদ্ধৃত করে। তাঁদের মতে এই অব্যয়ের আরেকটি কাজ আছে: কোনো কিছুকে বিশেষভাবে চিহ্নিত করা। এ মতে আল্লাহভীতি উলামার জন্য বিশেষভাবে অপরিহার্য গুণ। এর মানে এই নয় যে অন্যদের মধ্যে এ ভয় একেবারেই নেই।"
          },
          {
            "en": "Ibn Kathir reads the clause as fear in its full measure: only those who know Him fear Him as He deserves. The more complete the knowledge of the Supreme, the All-Powerful, the All-Knowing, described with every attribute of perfection and named with the most beautiful names, the greater the fear. At-Tabari makes the knowledge specific. The ones who fear Allah, and guard against His punishment by obeying Him, are those who know His power over whatever He wills. Whoever knows that is certain he will be punished for disobedience, and so he fears Him.",
            "bn": "ইবন কাসীর এ বাক্যে দেখেন পূর্ণ মাত্রার ভয়। যাঁরা তাঁকে চেনেন, কেবল তাঁরাই তাঁকে যথাযথ ভয় করেন। যিনি মহান, সর্বশক্তিমান, সর্বজ্ঞ, যাঁর আছে সব পূর্ণতার গুণ আর সুন্দরতম নাম, তাঁকে যত পূর্ণভাবে চেনা যায়, ভয় তত বড় হয়। তাবারী জ্ঞানের বিষয়টা নির্দিষ্ট করে দেন। আল্লাহকে ভয় করেন এবং আনুগত্যের মাধ্যমে তাঁর শাস্তি থেকে বাঁচেন তাঁরাই, যাঁরা জানেন তিনি যা চান তার সবকিছুর উপর তাঁর ক্ষমতা আছে। যে এটা জানে, সে নিশ্চিত হয় যে নাফরমানির শাস্তি তাকে পেতেই হবে। তাই সে তাঁকে ভয় করে।"
          },
          {
            "en": "As-Sa'di states it as a rule: whoever knows Allah better fears Him more, and that fear makes him hold back from sins and prepare to meet Him whom he fears. He calls this a proof of the virtue of knowledge, since it calls to fear, and the people of fear are the people of His honour, citing 98:8: that is for whoever fears his Lord. Ma'arif al-Qur'an sets the clause beside 35:18, where the warning benefits those who fear their Lord unseen; here the verse names who they are.",
            "bn": "সা'দী কথাটা নিয়মের মতো করে বলেন: যে আল্লাহকে যত বেশি জানে, সে তাঁকে তত বেশি ভয় করে। সেই ভয় তাকে গুনাহ থেকে বিরত রাখে, আর যাঁকে সে ভয় করে তাঁর সাক্ষাতের জন্য প্রস্তুত করে। তাঁর মতে এটা ইলমের মর্যাদার প্রমাণ, কারণ ইলম ভয়ের দিকে ডাকে। আর ভয়ের মানুষেরাই তাঁর সম্মানের মানুষ। এর সমর্থনে তিনি ৯৮:৮ আয়াত আনেন: এটা তার জন্য, যে তার রবকে ভয় করে। মাআরিফুল কুরআন বাক্যটিকে রাখে ৩৫:১৮ আয়াতের পাশে। সেখানে বলা হয়েছে, সতর্কবাণীতে উপকৃত হয় তারা, যারা না দেখে তাদের রবকে ভয় করে। এ আয়াত জানিয়ে দেয় তারা কারা।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Counts as 'Ulama",
          "bn": "উলামা বলতে কারা"
        },
        "p": [
          {
            "en": "The tafsirs bring several reports from Ibn 'Abbas (RA). Through 'Ali ibn Abi Talha, cited by at-Tabari, Ibn Kathir and al-Qurtubi: they are those who know that Allah has power over all things. Through 'Ikrima, in Ibn Kathir: the knower of ar-Rahman is he who associates nothing with Him, holds lawful what He made lawful and forbidden what He forbade, keeps His counsel, and is certain he will meet Him and be reckoned for his deeds. In al-Baghawi's report Allah's intent is: only those of My creation fear Me who know My compelling power, My might and My sovereignty.",
            "bn": "তাফসীরগুলো ইবন আব্বাস (রাঃ) থেকে কয়েকটি বর্ণনা আনে। আলী ইবন আবী তালহার সূত্রে, যা তাবারী, ইবন কাসীর ও কুরতুবী উদ্ধৃত করেছেন: তাঁরা সেই লোক, যাঁরা জানেন আল্লাহ সব কিছুর উপর ক্ষমতাবান। ইকরিমার সূত্রে, ইবন কাসীরের গ্রন্থে: রহমানকে যে চেনে, সে তাঁর সঙ্গে কিছুই শরীক করে না। তিনি যা হালাল করেছেন তা হালাল মানে, যা হারাম করেছেন তা হারাম মানে, তাঁর উপদেশ রক্ষা করে। আর সে নিশ্চিত থাকে যে তাঁর সঙ্গে সাক্ষাৎ হবে এবং আমলের হিসাব দিতে হবে। বাগাভীর বর্ণনায় আল্লাহর উদ্দেশ্য এই: আমার সৃষ্টির মধ্যে আমাকে ভয় করে কেবল তারাই, যারা আমার প্রবল ক্ষমতা, আমার মহিমা ও আমার রাজত্ব জানে।"
          },
          {
            "en": "Ma'arif al-Qur'an draws the boundary: the 'ulama' here are those who know Allah's being and attributes and keep His power and His favours in view, and in the Qur'an's usage no one becomes an 'alim merely by knowing Arabic, grammar and rhetoric. Ibn Kathir records, from Sufyan ath-Thawri through a man who said it used to be said, that scholars are of three kinds: those who know Allah and His command, those who know Allah but not His command, and those who know His command but not Allah. The last kind knows the limits and duties and does not fear Allah.",
            "bn": "মাআরিফুল কুরআন সীমারেখাটা টেনে দেয়। এখানে উলামা মানে যাঁরা আল্লাহর সত্তা ও গুণাবলি জানেন, আর তাঁর কুদরত ও নিয়ামত সবসময় চোখের সামনে রাখেন। কুরআনের পরিভাষায় শুধু আরবি ভাষা, ব্যাকরণ আর অলংকারশাস্ত্র জানলেই কেউ আলিম হয় না। ইবন কাসীর সুফিয়ান সাওরী থেকে একজনের সূত্রে লিখেছেন, যিনি বলেছেন, আগে বলা হতো: আলিমরা তিনটি শ্রেণিতে বিভক্ত। একজন আল্লাহকেও জানেন, তাঁর বিধানও জানেন। একজন আল্লাহকে জানেন, কিন্তু তাঁর বিধান জানেন না। আরেকজন বিধান জানে, কিন্তু আল্লাহকে জানে না। এই শেষজন সীমা ও ফরযগুলো জানে, অথচ আল্লাহকে ভয় করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear as the Measure",
          "bn": "ভয়ই যখন মাপকাঠি"
        },
        "p": [
          {
            "en": "The early sayings the tafsirs gather all measure knowledge by fear. Ibn Mas'ud (RA), in Ibn Kathir: knowledge does not come from much narration, it comes from much fear. Fear of Allah suffices as knowledge, and being deluded about Him suffices as ignorance: al-Qurtubi gives this to Ibn Mas'ud, al-Baghawi to Masruq. Qatada, in at-Tabari: it used to be said, awe suffices as knowledge. Mujahid: the 'alim is only he who fears Allah. Ar-Rabi' ibn Anas: whoever does not fear Allah is no 'alim. When a man addressed ash-Sha'bi as scholar, he answered with Mujahid's words.",
            "bn": "তাফসীরগুলোতে সংকলিত সালাফের উক্তিগুলো সবই জ্ঞানকে মাপে ভয় দিয়ে। ইবন কাসীরের গ্রন্থে ইবন মাসঊদ (রাঃ): বেশি বর্ণনা থেকে ইলম আসে না, ইলম আসে বেশি ভয় থেকে। আল্লাহর ভয়ই ইলম হিসেবে যথেষ্ট, আর তাঁর ব্যাপারে ধোঁকায় পড়াই মূর্খতা হিসেবে যথেষ্ট: কুরতুবী এ কথা ইবন মাসঊদের বলে উল্লেখ করেন, বাগাভী মাসরুকের। তাবারীর গ্রন্থে কাতাদা: আগে বলা হতো, ভীতিই ইলম হিসেবে যথেষ্ট। মুজাহিদ বলেন, আলিম কেবল সে, যে আল্লাহকে ভয় করে। রবী' ইবন আনাস বলেন, যে আল্লাহকে ভয় করে না সে আলিম নয়। এক লোক শা'বীকে আলিম বলে সম্বোধন করলে তিনি জবাব দেন মুজাহিদের সেই কথাতেই।"
          },
          {
            "en": "None of this belittles learning. Ibn Kathir quotes Malik: knowledge is not much narration, it is a light Allah places in the heart. He then gives Ahmad ibn Salih al-Misri's explanation. Fear is not reached by much narration, but the knowledge Allah obliged people to follow, the Book, the Sunnah and what came from the Companions and the imams after them, is reached only by narration; the light means understanding that knowledge and grasping its meanings. Sa'id ibn Jubayr gives the practical test: fear is what stands between you and disobeying Allah.",
            "bn": "এর কোনোটিই ইলমকে ছোট করে না। ইবন কাসীর মালিকের উক্তি আনেন: বেশি বর্ণনার নাম ইলম নয়, ইলম এক আলো, যা আল্লাহ অন্তরে রেখে দেন। তারপর তিনি আহমাদ ইবন সালিহ আল-মিসরীর ব্যাখ্যা দেন। ভয় বেশি বর্ণনা দিয়ে অর্জিত হয় না। কিন্তু যে ইলম অনুসরণ করা আল্লাহ ফরয করেছেন, অর্থাৎ কিতাব, সুন্নাহ, আর সাহাবা ও তাঁদের পরের ইমামদের কাছ থেকে যা এসেছে, তা বর্ণনা ছাড়া পাওয়া যায় না। আলো মানে সেই ইলম বোঝা আর তার অর্থ ধরতে পারা। সাঈদ ইবন জুবাইর দেন হাতেকলমে পরীক্ষাটা: ভয় সেটাই, যা তোমার আর আল্লাহর নাফরমানির মাঝে আড়াল হয়ে দাঁড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Most Knowing, Most Fearing",
          "bn": "সবচেয়ে বেশি জানা, সবচেয়ে বেশি ভয়"
        },
        "p": [
          {
            "en": "Al-Baghawi attaches a hadith to the verse, with his chain running through al-Bukhari, who records it in his Sahih (6101) from 'Aisha (RA): \"The Prophet ﷺ did something and allowed his people to do it, but some people refrained from doing it. When the Prophet ﷺ learned of that, he delivered a sermon, and after having sent Praises to Allah, he said, 'What is wrong with such people as refrain from doing a thing that I do? By Allah, I know Allah better than they, and I am more afraid of Him than they.'\"",
            "bn": "বাগাভী এ আয়াতের সঙ্গে একটি হাদীস যুক্ত করেন। তাঁর সনদ গেছে বুখারীর মধ্য দিয়ে, আর বুখারী তা তাঁর সহীহ গ্রন্থে (৬১০১) আয়েশা (রাঃ) থেকে বর্ণনা করেছেন: \"নবী ﷺ একটি কাজ করলেন এবং তাতে অনুমতি দিলেন। কিন্তু কিছু লোক তা থেকে দূরে রইল। খবরটি নবী ﷺ-এর কাছে পৌঁছলে তিনি খুতবা দিলেন। আল্লাহর প্রশংসা করে বললেন: লোকদের কী হলো যে আমি যে কাজ করি তা থেকে তারা দূরে থাকে? আল্লাহর কসম, আমি তাদের সবার চেয়ে আল্লাহকে বেশি জানি, আর তাদের সবার চেয়ে তাঁকে বেশি ভয় করি।\""
          },
          {
            "en": "The hadith joins the verse's two terms in one person: the most knowing of Allah is the most fearing of Him. It also shows what that fear is not. The people held back from something he had done and permitted, and he rebuked them for it; holding back beyond his example did not count as the greater fear. Al-Qurtubi also brings, through ad-Darimi from Makhul, a report that the Prophet ﷺ spoke of the scholar's rank over the worshipper and then recited this verse. He marks it mursal himself, a chain that skips the Companion, so it is not relied on here.",
            "bn": "হাদীসটি আয়াতের দুটি শব্দকে একজন মানুষের মধ্যে মিলিয়ে দেয়: যিনি আল্লাহকে সবচেয়ে বেশি জানেন, তিনিই তাঁকে সবচেয়ে বেশি ভয় করেন। ভয় কী নয়, সেটাও এতে বোঝা যায়। তিনি যা করেছেন এবং অনুমতি দিয়েছেন, লোকেরা তা থেকে দূরে রইল, আর তিনি এর জন্য তাদের তিরস্কার করলেন। তাঁর আদর্শ ছাড়িয়ে এড়িয়ে চলাকে বেশি ভয় বলে ধরা হয়নি। কুরতুবী দারিমীর সূত্রে মাকহূল থেকে আরেকটি বর্ণনা আনেন। তাতে আছে, নবী ﷺ আবিদের উপর আলিমের মর্যাদার কথা বলে এ আয়াত তিলাওয়াত করেন। কুরতুবী নিজেই একে মুরসাল বলেছেন, অর্থাৎ সনদে সাহাবীর নাম বাদ পড়েছে। তাই এখানে এর উপর ভর করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Mighty, Forgiving",
          "bn": "পরাক্রম আর ক্ষমা"
        },
        "p": [
          {
            "en": "The verse closes: inna-llaha 'azizun ghafur, Allah is Mighty, Forgiving. At-Tabari: mighty in His vengeance on whoever disbelieves in Him, forgiving of the sins of whoever believes in Him and obeys Him. In the passage al-Qurtubi quotes from az-Zamakhshari, the two names give the reason fear is due: they point to the punishing and subduing of the disobedient and to the rewarding and pardoning of the obedient, and He who punishes and rewards has the right to be feared. As-Sa'di adds that His might is seen in creating these contrasting creatures.",
            "bn": "আয়াত শেষ হয়: ইন্নাল্লাহা আযীযুন গাফূর, আল্লাহ পরাক্রমশালী, ক্ষমাশীল। তাবারী বলেন: যে তাঁকে অস্বীকার করে তার থেকে প্রতিশোধ নেওয়ায় তিনি পরাক্রমশালী, আর যে ঈমান আনে ও আনুগত্য করে তার গুনাহ তিনি ক্ষমা করেন। কুরতুবী যামাখশারী থেকে যে অংশ উদ্ধৃত করেছেন, তাতে নাম দুটিকে ভয় আবশ্যক হওয়ার কারণ বলা হয়েছে। এগুলো জানিয়ে দেয়, তিনি নাফরমানদের শাস্তি দেন ও দমন করেন, আর অনুগতদের প্রতিদান দেন ও মাফ করেন। যিনি শাস্তিও দেন, প্রতিদানও দেন, ভয় পাওয়ার হক তাঁরই। সা'দী যোগ করেন, এই পরস্পরবিরোধী সৃষ্টিগুলো বানানোতেই তাঁর পরাক্রম দেখা যায়।"
          },
          {
            "en": "Ibn Kathir reports that al-Hasan al-Basri, after describing the 'alim as a person who fears ar-Rahman unseen, recited the verse through to these two names. Al-Qurtubi gives 'Ali (RA)'s description of the true faqih: he does not make people despair of Allah's mercy, nor give them licence in sins, nor make them feel safe from His punishment, nor leave the Qur'an for something else. The next verses, 35:29 and 35:30, describe those who recite Allah's Book, pray and spend, hoping for a trade that will never fail.",
            "bn": "ইবন কাসীর জানান, হাসান বসরী আলিমের পরিচয় দিয়েছিলেন এভাবে: যে না দেখে রহমানকে ভয় করে। তারপর তিনি এই দুই নাম পর্যন্ত আয়াতটি তিলাওয়াত করেন। কুরতুবী আলী (রাঃ)-এর মুখে প্রকৃত ফকীহর পরিচয় তুলে ধরেন। তিনি মানুষকে আল্লাহর রহমত থেকে নিরাশ করেন না, গুনাহের ছাড়ও দেন না। তাঁর আযাব থেকে তাদের নিশ্চিন্তও করেন না, আর কুরআন ছেড়ে অন্য কিছুর দিকে যান না। পরের আয়াত ৩৫:২৯ ও ৩৫:৩০ বলে তাদের কথা, যারা আল্লাহর কিতাব তিলাওয়াত করে, নামায কায়েম করে, দান করে, আর এমন ব্যবসার আশা রাখে যাতে কখনো লোকসান নেই।"
          }
        ]
      }
    ]
  },
  "35:29-30": {
    "sections": [
      {
        "h": {
          "en": "Where the Reciters Stand",
          "bn": "তিলাওয়াতকারীদের জায়গা"
        },
        "p": [
          {
            "en": "Surah Fatir has just said, at 35:28, that among His servants it is only those with knowledge who truly fear Allah. The next words open with inna alladhina, indeed those who, and go on to describe a practice. Ma'arif al-Qur'an reads the join directly: verse 28 named a quality of the true 'ulama that lives in the heart, awe of Allah, and verse 29 now names qualities of the same people that find expression through the outward limbs. Awe comes first; recitation, prayer and spending then show what that awe looks like in a life.",
            "bn": "ঠিক আগের আয়াতে, ৩৫:২৮-এ, সূরা ফাতির বলেছে: আল্লাহর বান্দাদের মধ্যে কেবল জ্ঞানীরাই তাঁকে সত্যিকার ভয় করে। এরপর কথা শুরু হয় ইন্নাল্লাযীনা দিয়ে, অর্থাৎ নিশ্চয়ই যারা, আর তারপর আসে একটা জীবনের বর্ণনা। মাআরিফুল কুরআন জোড়টা সরাসরি ধরিয়ে দেয়। ২৮ নম্বর আয়াতে খাঁটি আলিমদের যে গুণের কথা এসেছে, তার ঠিকানা অন্তর: আল্লাহর প্রতি ভয়মিশ্রিত শ্রদ্ধা। ২৯ নম্বর আয়াতে আসে সেই একই মানুষদের এমন সব গুণ, যা ফুটে ওঠে বাইরের অঙ্গপ্রত্যঙ্গে। আগে ভয়, তারপর তিলাওয়াত, নামাজ আর দান। এই তিনটি দেখিয়ে দেয়, সেই ভয় একটা জীবনে কেমন চেহারা নেয়।"
          },
          {
            "en": "The early reciters heard the verse as their own. At-Tabari gives, through three chains, two of them from Qatada, the saying of Mutarrif ibn 'Abd Allah: whenever he passed this verse he would say, hadhihi ayat al-qurra', this is the verse of the reciters. Ibn Kathir repeats it from Qatada, and Ma'arif names him in full as Mutarrif ibn 'Abd Allah ibn ash-Shikhkhir, explaining the qurra' as those who make recitation the special occupation of their lives. Al-Qurtubi takes up the phrase and qualifies it: this is the verse of the reciters who act and who know, al-'amilin al-'alimin.",
            "bn": "আগের যুগের কারীরা আয়াতটিকে নিজেদের আয়াত বলেই শুনতেন। তাবারী তিনটি সনদে মুতাররিফ ইবন আবদুল্লাহর কথা এনেছেন, যার দুটি কাতাদা থেকে। এই আয়াত পার হওয়ার সময় মুতাররিফ বলতেন: হাযিহী আয়াতুল কুররা, এ হলো কারীদের আয়াত। ইবন কাসীরও কাতাদা থেকে কথাটি এনেছেন। মাআরিফুল কুরআন তাঁর পুরো নাম দেয় মুতাররিফ ইবন আবদুল্লাহ ইবনুশ শিখখীর, আর কুররা বলতে বোঝায় তাঁদের, যাঁরা কুরআন তিলাওয়াতকে জীবনের বিশেষ কাজ বানিয়ে নিয়েছেন। কুরতুবী কথাটি নিয়ে একটু শর্ত জুড়ে দেন: এ সেই কারীদের আয়াত, যাঁরা আমল করেন এবং জানেন, আল-আমিলীন আল-আলিমীন।"
          }
        ]
      },
      {
        "h": {
          "en": "To Recite, To Follow",
          "bn": "পড়া, নাকি মেনে চলা"
        },
        "p": [
          {
            "en": "Yatluna is a present-tense verb, and the commentators differ on how much it carries. At-Tabari glosses it simply as yaqra'un, they read the Book of Allah that He sent down to Muhammad ﷺ, and al-Baghawi likewise says it means they read the Qur'an. Ibn Kathir widens the sense within one sentence: those who recite His Book, believe in it and act by what is in it. The Muyassar joins the two halves the same way: they read the Qur'an and act upon it.",
            "bn": "ইয়াতলূনা বর্তমান কালের ক্রিয়া। শব্দটি কতখানি অর্থ বহন করে, তা নিয়ে তাফসীরকারদের মধ্যে ভিন্নতা আছে। তাবারী সোজা অর্থ করেন ইয়াকরাঊন: তারা পড়ে আল্লাহর সেই কিতাব, যা তিনি মুহাম্মাদ ﷺ-এর উপর নাযিল করেছেন। বাগাভীও বলেন, এর মানে তারা কুরআন পড়ে। ইবন কাসীর একটি বাক্যের মধ্যেই অর্থটা ছড়িয়ে দেন: যারা তাঁর কিতাব তিলাওয়াত করে, তাতে ঈমান আনে এবং তাতে যা আছে সে অনুযায়ী আমল করে। মুয়াসসারও দুটি দিক একসাথে রাখে: তারা কুরআন পড়ে এবং সে অনুযায়ী আমল করে।"
          },
          {
            "en": "As-Sa'di puts following first. Yatluna kitab Allah, for him, means they follow it: in its commands, which they carry out; in its prohibitions, which they leave; in its reports, which they believe and hold as creed; and they put no saying that contradicts it ahead of it. Only then does he add that they also recite its words, by studying them, and its meanings, by tracing them and drawing them out. In his reading, recitation of the words is one strand of a single, wider obedience to the Book.",
            "bn": "সা'দী মেনে চলাকে আগে রাখেন। তাঁর কাছে ইয়াতলূনা কিতাবাল্লাহ মানে তারা কিতাবের অনুসরণ করে। এর আদেশ পালন করে, এর নিষেধ থেকে দূরে থাকে, এর দেওয়া খবর সত্য বলে মানে ও বিশ্বাসে ধারণ করে। কিতাবের বিরোধী কোনো কথাকে তারা এর আগে স্থান দেয় না। এরপর তিনি যোগ করেন, তারা এর শব্দও তিলাওয়াত করে অধ্যয়নের মাধ্যমে, আর এর অর্থও তিলাওয়াত করে খুঁজে খুঁজে বের করে এনে। তাঁর ব্যাখ্যায় শব্দ পড়া হলো কিতাবের প্রতি বৃহত্তর আনুগত্যেরই একটা অংশ।"
          },
          {
            "en": "Ma'arif al-Qur'an records the same split and takes a side. Some elders, it says, took yatluna here in the sense of following the Qur'an in deed; but the first explanation, constant recitation, is weightier, and the present tense hints at it. It adds at once that the context still shows recitation can be trusted only when it brings forth action in accordance with the Qur'an. So the difference concerns which sense the word leads with.",
            "bn": "মাআরিফুল কুরআন এই দুই মতের কথা উল্লেখ করে একটির পক্ষ নেয়। কোনো কোনো পূর্বসূরি এখানে ইয়াতলূনা বলতে বুঝেছেন কাজের মাধ্যমে কুরআনের অনুসরণ। তবে মাআরিফের মতে প্রথম ব্যাখ্যাটি, অর্থাৎ নিয়মিত তিলাওয়াত, বেশি জোরালো। বর্তমান কালের ক্রিয়াটিও সেদিকেই ইঙ্গিত দেয়। সঙ্গে সঙ্গে মাআরিফ এটাও বলে যে প্রসঙ্গ থেকেই বোঝা যায়, তিলাওয়াত তখনই ভরসার যোগ্য, যখন তা কুরআন অনুযায়ী আমলের জন্ম দেয়। তাহলে মতভেদটা আসলে শব্দের প্রধান অর্থ নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Prayer at Its Times, Wealth Given",
          "bn": "সময়মতো নামাজ, হাত খুলে দান"
        },
        "p": [
          {
            "en": "Then come two past-tense verbs after a present one: aqamu as-salata wa anfaqu, they established the prayer and spent. At-Tabari notes the shift and reads aqamu in the sense of yuqimu, they establish. He explains establishing as performing the obligatory prayer at its appointed times and within its limits. As-Sa'di says that after naming recitation in general, the verse singles out prayer, which he calls the pillar of the religion, the light of the Muslims, the scale of faith and the sign that one's Islam is true.",
            "bn": "একটি বর্তমান কালের ক্রিয়ার পর আসে দুটি অতীত কালের ক্রিয়া: আকামুস সালাতা ওয়া আনফাকূ, তারা নামাজ কায়েম করেছে এবং ব্যয় করেছে। তাবারী এই পরিবর্তন লক্ষ করেন এবং আকামূকে পড়েন ইউকীমূ অর্থে, অর্থাৎ তারা কায়েম করে। কায়েম করার ব্যাখ্যা তিনি দেন এভাবে: ফরজ নামাজ তার নির্ধারিত সময়ে, তার সীমা ও নিয়ম মেনে আদায় করা। সা'দী বলেন, তিলাওয়াতের কথা সাধারণভাবে বলার পর আয়াত আলাদা করে নামাজের নাম নিয়েছে। নামাজকে তিনি বলেন দ্বীনের খুঁটি, মুসলমানদের আলো, ঈমানের মানদণ্ড, আর ইসলাম খাঁটি হওয়ার নিশানা।"
          },
          {
            "en": "Spending is drawn wide. As-Sa'di lists spending on relatives, the needy, orphans and others, through zakah, expiations, vows and charity. Al-Qurtubi says the verse covers prayer both obligatory and voluntary, and spending likewise. Mimma razaqnahum, from what We have provided them, also names where the wealth came from before it is given: at-Tabari glosses it as the wealth We gave them.",
            "bn": "ব্যয়ের পরিধিও বড়। সা'দী তালিকা দেন: আত্মীয়স্বজন, অভাবী, এতিম ও অন্যদের জন্য খরচ, যাকাত, কাফফারা, মানত আর সাদাকার মাধ্যমে। কুরতুবী বলেন, আয়াতে ফরজ ও নফল দুই রকম নামাজই আছে, ব্যয়ের বেলাতেও তাই। মিম্মা রাযাকনাহুম, আমি তাদের যে রিযিক দিয়েছি তা থেকে। দেওয়ার আগেই কথাটি জানিয়ে দেয়, সম্পদটা কোথা থেকে এসেছে। তাবারী এর অর্থ করেন, আমি তাদের যে সম্পদ দিয়েছি।"
          }
        ]
      },
      {
        "h": {
          "en": "Hidden Gifts and Open Ones",
          "bn": "গোপন দান, প্রকাশ্য দান"
        },
        "p": [
          {
            "en": "Sirran wa 'alaniyatan, secretly and publicly, draws the most varied glosses. At-Tabari first renders the words plainly, in concealment and out loud, and then says what the pair really means: that they pay the obligatory zakah, and also give voluntary charity from their wealth after the duty owed on it has been paid. The Muyassar likewise names both kinds, the obligatory and the recommended, given secretly and openly. On this reading the pair describes a giver whose spending does not stop at the minimum.",
            "bn": "সিররান ওয়া আলানিয়াতান, গোপনে ও প্রকাশ্যে। এই দুটি শব্দের ব্যাখ্যাই সবচেয়ে বৈচিত্র্যময়। তাবারী প্রথমে সোজা অর্থ দেন: লুকিয়ে এবং খোলাখুলি। তারপর বলেন, জোড়টির আসল মর্ম হলো, তারা ফরজ যাকাত আদায় করে, আর সম্পদের উপর যে ফরজ দায় ছিল তা মেটানোর পর নফল সাদাকাও দেয়। মুয়াসসারও দুই ধরনের ব্যয়ের কথা বলে: ওয়াজিব ও মুস্তাহাব, গোপনে ও প্রকাশ্যে। এ ব্যাখ্যায় জোড়টি এমন দাতার ছবি আঁকে, যার দান ন্যূনতমে গিয়ে থেমে যায় না।"
          },
          {
            "en": "Ma'arif al-Qur'an maps the two words onto the two kinds. Spending secretly is often better, it says, to stay safe from showing off; yet some occasions call for openness, so that others are persuaded to give as well. It reports the jurists' rule: obligatory spending such as zakah, sadaqat al-fitr and the sacrifice is better done openly, while voluntary charity carries more merit when hidden. The jurists, it adds, apply the same rule to prayer, praying the obligatory openly and the voluntary in private.",
            "bn": "মাআরিফুল কুরআন শব্দ দুটিকে দুই ধরনের দানের সঙ্গে মিলিয়ে দেখে। লোক দেখানো থেকে বাঁচতে গোপনে দান করাই প্রায়ই উত্তম। তবে কোনো কোনো সময় প্রকাশ্যে দেওয়ার দরকার পড়ে, যাতে অন্যরাও দানে উৎসাহ পায়। মাআরিফ ফকীহদের নিয়মটি জানায়: যাকাত, সাদাকাতুল ফিতর ও কুরবানির মতো ফরজ বা ওয়াজিব ব্যয় প্রকাশ্যে করাই উত্তম, আর নফল সাদাকা গোপনে দিলে সওয়াব বেশি। নামাজের বেলাতেও ফকীহরা একই নিয়ম খাটান: ফরজ প্রকাশ্যে, নফল নিভৃতে।"
          },
          {
            "en": "Two commentators read the pair as a matter of time rather than manner. As-Sa'di glosses it in a phrase: in all times. Ibn Kathir sets the spending within the times prescribed, night and day, secretly and openly. Held together, the glosses do not cancel one another. One speaks of kinds of giving, one of which kind suits which manner, one of a habit that has no off-season.",
            "bn": "দুজন তাফসীরকার জোড়টিকে পদ্ধতির চেয়ে সময়ের কথা হিসেবে পড়েন। সা'দী অল্প কথায় বলেন: সব সময়। ইবন কাসীর ব্যয়কে রাখেন শরীয়ত নির্ধারিত সময়ের মধ্যে, রাতে ও দিনে, গোপনে ও প্রকাশ্যে। পাশাপাশি রাখলে এসব ব্যাখ্যা একে অপরকে বাতিল করে না। একটি ব্যাখ্যা বলে দানের ধরনের কথা, আরেকটি বলে কোন ধরনের দানে কোন পদ্ধতি মানায়, আর অন্যটি বলে এমন অভ্যাসের কথা, যার কোনো ছুটির মৌসুম নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Trade That Never Slackens",
          "bn": "যে বাজারে মন্দা নেই"
        },
        "p": [
          {
            "en": "Yarjuna tijaratan lan tabur: they hope for a trade that will never go to ruin. At-Tabari explains lan tabur as it will not stagnate and will not perish, taking it from the Arabs' expression barat as-suq, the market went slack, said of food in the same way. Al-Baghawi glosses it as it will not spoil or perish, as-Sa'di as it will not slacken or spoil. Ma'arif derives it from bawar, going to waste, and observes that every worldly trade is hemmed in by the chance of loss, which this one excludes.",
            "bn": "ইয়ারজূনা তিজারাতান লান তাবূর: তারা এমন ব্যবসার আশা করে, যা কখনো ধ্বংস হবে না। তাবারী লান তাবূরের অর্থ করেন, তা অচল হবে না, নষ্টও হবে না। শব্দটি তিনি নেন আরবদের কথা বারাতিস সূক থেকে, যার মানে বাজারে মন্দা নেমেছে। খাবারের বেলাতেও তারা একইভাবে কথাটা বলত। বাগাভীর ব্যাখ্যা: তা নষ্ট হবে না, ধ্বংস হবে না। সা'দীর ব্যাখ্যা: তা অচল হবে না, নষ্টও হবে না। মাআরিফ শব্দটি আনে বাওয়ার থেকে, যার অর্থ বৃথা যাওয়া। দুনিয়ার প্রতিটি ব্যবসার গায়ে লোকসানের আশঙ্কা লেগে থাকে। এই ব্যবসা সেই আশঙ্কা থেকে মুক্ত।"
          },
          {
            "en": "What is the trade? Al-Baghawi says it means the reward Allah has promised; Ibn Kathir, a reward with Allah that must come to them. As-Sa'di and the Muyassar name it more fully: the pleasure of their Lord and the winning of His abundant reward, to which as-Sa'di adds rescue from His anger and punishment, calling it the most majestic and best of trades. He also draws a conclusion: the verse shows that they are sincere in their deeds and seek nothing by them from bad aims or corrupt intentions.",
            "bn": "ব্যবসাটা তাহলে কী? বাগাভী বলেন, আল্লাহ যে সওয়াবের ওয়াদা করেছেন, সেটাই। ইবন কাসীর বলেন, আল্লাহর কাছে এমন সওয়াব, যা তারা পাবেই। সা'দী ও মুয়াসসার আরও খুলে বলেন: রবের সন্তুষ্টি আর তাঁর বিপুল সওয়াব লাভের সাফল্য। সা'দী এর সঙ্গে যোগ করেন তাঁর ক্রোধ ও শাস্তি থেকে মুক্তি, আর একে বলেন সবচেয়ে মর্যাদাপূর্ণ ও সেরা ব্যবসা। তিনি একটা সিদ্ধান্তও টানেন: আয়াত দেখায়, তারা আমলে ইখলাস রাখে, মন্দ উদ্দেশ্য বা নষ্ট নিয়তের কিছুই আমল দিয়ে চায় না।"
          },
          {
            "en": "Ma'arif sets the metaphor beside 61:10 and 61:11, where faith and striving with wealth and life are offered as a trade that saves from a painful punishment. A trader puts in capital and time only in the hope of growth, it says; here the hope carries no risk. Ibn Kathir recalls a report from the virtues-of-the-Qur'an section of his introduction, without repeating its chain here, that the Qur'an says to its companion: every trader is behind his trade, and today you are behind every trade.",
            "bn": "মাআরিফ এই উপমাকে রাখে ৬১:১০ ও ৬১:১১ আয়াতের পাশে। সেখানে আল্লাহ ও রসূলের প্রতি ঈমান এবং সম্পদ ও জান দিয়ে জিহাদকে এমন এক ব্যবসা বলা হয়েছে, যা যন্ত্রণাদায়ক শাস্তি থেকে বাঁচায়। মাআরিফ বলে, ব্যবসায়ী পুঁজি আর সময় খাটায় কেবল বাড়ার আশায়। এখানে সেই আশায় ঝুঁকি নেই। ইবন কাসীর তাঁর তাফসীরের শুরুতে কুরআনের ফজিলত অধ্যায়ে আনা একটি বর্ণনা মনে করিয়ে দেন, তবে এখানে তার সনদ আবার উল্লেখ করেন না। কুরআন তার সঙ্গীকে বলে: প্রত্যেক ব্যবসায়ী তার ব্যবসার পেছনে থাকে, আর আজ তুমি আছ সব ব্যবসার পেছনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hope, Not Certainty",
          "bn": "নিশ্চয়তা নয়, আশা"
        },
        "p": [
          {
            "en": "Grammatically, the first verse hangs on yarjuna. Al-Qurtubi quotes Ahmad ibn Yahya: yarjuna is the predicate of inna. Al-Baghawi quotes al-Farra' to the same effect, that yarjuna answers the opening inna alladhina; at-Tabari names tijaratan as the answer instead. Either way, the sentence does not say that those who recite, pray and give shall have a trade. It says that they hope for one. Their deeds are the subject, and their hope is what the sentence finally says about them.",
            "bn": "ব্যাকরণের দিক থেকে প্রথম আয়াতটি ঝুলে আছে ইয়ারজূনা শব্দের উপর। কুরতুবী আহমদ ইবন ইয়াহইয়ার কথা আনেন: ইয়ারজূনা হলো ইন্না-র খবর, অর্থাৎ বিধেয়। বাগাভী ফাররার বরাতে একই কথা বলেন, শুরুর ইন্নাল্লাযীনা-র জবাব হলো ইয়ারজূনা। তাবারী অবশ্য জবাব বলেন তিজারাতান শব্দটিকে। যেভাবেই ধরা হোক, বাক্যটি বলছে না যে যারা পড়ে, নামাজ পড়ে আর দান করে, তারা একটা ব্যবসা পাবে। বলছে, তারা তার আশা করে। আমলগুলো বাক্যের উদ্দেশ্য, আর তাদের সম্পর্কে বাক্যের শেষ কথা হলো তাদের আশা।"
          },
          {
            "en": "Ma'arif, citing Ruh al-Ma'ani, draws the lesson. The word hope shows that a believer has no room for certainty about any good deed in this world: no one can fulfil the right of reverence Allah has over His servants; a hidden trick of Satan or of the self may mix into a deed and spoil it; a bad act may stop a good one from being accepted. The most one can do is hope. Yet Ma'arif also hears a gentle hint in the word: the Most Generous does not cut off the hope of the hopeful.",
            "bn": "রূহুল মাআনীর বরাতে মাআরিফ এখান থেকে শিক্ষা টানে। আশা শব্দটি দেখায়, দুনিয়ায় করা কোনো নেক আমলের ব্যাপারে মুমিনের নিশ্চিত হওয়ার সুযোগ নেই। বান্দার উপর আল্লাহর ইবাদত ও সম্মানের যে হক, তা কেউ পুরোপুরি আদায় করতে পারে না। শয়তান বা নফসের কোনো গোপন চাল আমলে মিশে তা নষ্ট করে দিতে পারে। কোনো মন্দ কাজ নেক আমলের কবুল হওয়া আটকে দিতে পারে। তাই মানুষ বড়জোর আশা করতে পারে। তবু মাআরিফ শব্দটির মধ্যে একটি কোমল ইঙ্গিতও শোনে: সবচেয়ে দয়ালু সত্তা আশাবাদীর আশা ভেঙে দেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Paid in Full, Then More",
          "bn": "পুরো মজুরি, তারপর বাড়তি"
        },
        "p": [
          {
            "en": "Then the second verse: li-yuwaffiyahum ujurahum wa yazidahum min fadlih, that He may pay them their wages in full and increase them from His bounty. As-Sa'di reads it as news that they received what they hoped for, wages matched to their deeds, few or many; the Muyassar says complete and undiminished. On the increase, the sources carry several readings. The first is multiplication: Ibn Kathir says He multiplies the reward with additions that never occurred to them, and Ma'arif counts rewards from 10 times to 700 times and beyond.",
            "bn": "এরপর দ্বিতীয় আয়াত: লিইউওয়াফফিয়াহুম উজূরাহুম ওয়া ইয়াযীদাহুম মিন ফাদলিহী, যাতে তিনি তাদের মজুরি পুরোপুরি দেন এবং নিজ অনুগ্রহে আরও বাড়িয়ে দেন। সা'দীর মতে এ হলো খবর যে তারা যা আশা করেছিল তা পেয়েছে। মজুরি মিলবে আমল অনুযায়ী, কম হোক বা বেশি। মুয়াসসার বলে, পূর্ণ, এতটুকু কম নয়। বাড়তির ব্যাপারে উৎসগুলোতে কয়েকটি ব্যাখ্যা আছে। প্রথমটি বহুগুণ বৃদ্ধি। ইবন কাসীর বলেন, তিনি সওয়াবকে এমনভাবে বাড়িয়ে দেবেন, যা তাদের কল্পনাতেও আসেনি। মাআরিফ হিসাব দেয়, সওয়াব ১০ গুণ থেকে ৭০০ গুণ, এমনকি তারও বেশি।"
          },
          {
            "en": "The second is intercession. Al-Qurtubi gives it under qila, it has been said: the increase is intercession in the Hereafter. Ma'arif cites a report from 'Abd Allah ibn Mas'ud (RA), through Tafsir Mazhari quoting Ibn Abi Hatim, that such people will intercede for anyone who did them a kindness in the world, and some who deserved the Fire will be delivered by it. Ma'arif gives the report no grading, and it is not confirmed here in a hadith collection, so it stands as Ma'arif's report.",
            "bn": "দ্বিতীয়টি শাফাআত। কুরতুবী একে আনেন কীলা, অর্থাৎ বলা হয়েছে, শব্দ দিয়ে: বাড়তি হলো আখিরাতে শাফাআত। মাআরিফ আবদুল্লাহ ইবন মাসউদ (রাঃ)-এর একটি বর্ণনা আনে, তাফসীরে মাযহারীর মাধ্যমে, যা ইবন আবী হাতিমের বরাত দেয়। বর্ণনাটি বলে, দুনিয়ায় যে কেউ তাঁদের প্রতি কোনো উপকার করেছে, তাঁরা তার জন্য সুপারিশ করবেন। জাহান্নামের যোগ্য হয়েও কেউ কেউ এর ফলে রক্ষা পাবে। মাআরিফ বর্ণনাটির কোনো মান উল্লেখ করেনি, আর কোনো হাদীসগ্রন্থে এখানে তা যাচাই করা হয়নি। তাই এটি মাআরিফের বর্ণনা হিসেবেই থাকল।"
          },
          {
            "en": "The third is the vision: Ma'arif says the foremost part of this grace is that they will have the opportunity to see Allah. Al-Baghawi brings Ibn 'Abbas: besides the reward, what no eye has seen and no ear has heard. At-Tabari leaves the increase open, whatever of His bounty He is worthy to give beyond the full wage. Al-Qurtubi points to 24:38 and 4:173, which carry the same promise. The sources set these readings side by side, and this article chooses none of them.",
            "bn": "তৃতীয়টি দর্শন। মাআরিফ বলে, এই অনুগ্রহের সবচেয়ে বড় অংশ হলো, তারা আল্লাহকে দেখার সুযোগ পাবে। বাগাভী ইবন আব্বাস (রাঃ)-এর কথা আনেন: সওয়াবের বাইরে এমন কিছু, যা কোনো চোখ দেখেনি, কোনো কান শোনেনি। তাবারী বাড়তিকে খোলা রাখেন: পূর্ণ মজুরির উপরে নিজ অনুগ্রহ থেকে তিনি যা দেওয়ার যোগ্য, তা-ই। কুরতুবী দেখিয়ে দেন ২৪:৩৮ ও ৪:১৭৩ আয়াত, যেগুলো একই প্রতিশ্রুতিতে শেষ হয়েছে। উৎসগুলো এসব ব্যাখ্যা পাশাপাশি রাখে, আর এ লেখাও কোনোটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Forgiving of Sins, Grateful for Little",
          "bn": "গুনাহ মাফ, অল্পেরও কদর"
        },
        "p": [
          {
            "en": "The verse closes, innahu ghafurun shakur. Qatada, through at-Tabari: Forgiving of their sins, Appreciative of their good deeds. Al-Baghawi brings Ibn 'Abbas: He forgives the great of their sins and appreciates the slight of their deeds. Ibn Kathir and as-Sa'di both speak of the little that is accepted, and al-Qurtubi says shakur accepts a little sincere work and rewards it abundantly. The pair answers the hope: one name meets their faults, the other the smallness of what they bring.",
            "bn": "আয়াত শেষ হয় ইন্নাহূ গাফূরুন শাকূর দিয়ে। তাবারীর সনদে কাতাদা বলেন: তিনি তাদের গুনাহ মাফ করেন, তাদের নেকির কদর করেন। বাগাভী ইবন আব্বাস (রাঃ)-এর কথা আনেন: তিনি তাদের বড় বড় গুনাহ মাফ করেন, আর সামান্য আমলেরও কদর করেন। ইবন কাসীর ও সা'দী দুজনেই অল্প আমল কবুল হওয়ার কথা বলেন। কুরতুবী বলেন, শাকূর অল্প খাঁটি আমল কবুল করে তার বিনিময়ে বিপুল সওয়াব দেন। জোড়টি আশারই জবাব। একটি নাম তাদের ত্রুটির মুখোমুখি হয়, অন্যটি তাদের আনা আমলের স্বল্পতার।"
          },
          {
            "en": "At 35:34 the people of Paradise repeat the pair in their praise of their Lord. Between here and there, 35:31 calls the revealed Book the truth, and 35:32 sorts those chosen to inherit it into one who wrongs himself, one who is moderate and one foremost in good deeds. Earlier the surah said, at 35:10, that the plotting of evil is what goes to ruin, and at 35:15 that all people are the ones in need of Allah.",
            "bn": "৩৫:৩৪-এ জান্নাতবাসীরা রবের প্রশংসায় এই জোড়টিই আবার উচ্চারণ করবে। মাঝখানে ৩৫:৩১ নাযিল হওয়া কিতাবকে সত্য বলে। ৩৫:৩২ সেই কিতাবের উত্তরাধিকারী বাছাই করা বান্দাদের তিন ভাগে ভাগ করে: একজন নিজের উপর জুলুম করে, কেউ মধ্যপন্থী, আর কেউ নেক কাজে অগ্রগামী। আর এর আগে সূরাটি ৩৫:১০-এ বলেছে, মন্দ চক্রান্তই ধ্বংস হয়ে যায়, আর ৩৫:১৫-এ বলেছে, সব মানুষই আল্লাহর মুখাপেক্ষী।"
          },
          {
            "en": "No fetched tafsir attaches a sound hadith to these two verses. Ibn Kathir cites one report from Ahmad here and himself labels it gharib jiddan, very strange, so it is set aside. What remains is the verse's own offer: read the Book and obey it, keep the prayer, give in secret and in the open, and hope, leaving the full wage and the increase to the One who is Forgiving and Appreciative.",
            "bn": "যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এই দুই আয়াতের সঙ্গে কোনো সহীহ হাদীস জুড়ে দেয়নি। ইবন কাসীর এখানে আহমদের একটি বর্ণনা আনেন, আর নিজেই একে গরীব জিদ্দান, অর্থাৎ খুবই বিরল, বলে চিহ্নিত করেন। তাই সেটি বাদ রাখা হলো। থেকে যায় আয়াতের নিজের প্রস্তাব: কিতাব পড়ুন ও মেনে চলুন, নামাজ কায়েম রাখুন, গোপনে ও প্রকাশ্যে দান করুন, আর আশা রাখুন। পূর্ণ মজুরি আর বাড়তির ভার ছেড়ে দিন তাঁর উপর, যিনি ক্ষমাশীল, কদরদান।"
          }
        ]
      }
    ]
  },
  "35:32": {
    "sections": [
      {
        "h": {
          "en": "Handed On Like an Estate",
          "bn": "মিরাসের মতো হাতে আসা"
        },
        "p": [
          {
            "en": "Thumma awrathna l-kitaba: then We made heirs to the Book. The verse before, 35:31, has called what was revealed to the Prophet ﷺ the truth, confirming what came before it. This verse says who receives it next. Ma'arif al-Qur'an joins thumma, then, to the words We revealed there: the Book came first to him, and after that to those who were chosen. That order, it says, may be of rank or of time.",
            "bn": "সুম্মা আওরাসনাল কিতাবা: তারপর আমি কিতাবের ওয়ারিস করলাম। আগের আয়াত ৩৫:৩১ জানিয়েছে, নবী ﷺ-এর কাছে যা ওহি করা হয়েছে তা-ই সত্য, আর তা আগেরগুলোর সত্যায়ন করে। এ আয়াত বলছে, এরপর তা কাদের হাতে গেল। মাআরিফুল কুরআন সুম্মা অর্থাৎ 'তারপর' শব্দটিকে সেখানকার 'আমি ওহি করেছি' কথার সঙ্গে জোড়ে। কিতাব আগে এসেছে তাঁর কাছে, তারপর বাছাই করা বান্দাদের কাছে। এই আগে-পরে মর্যাদার হতে পারে, সময়েরও হতে পারে।"
          },
          {
            "en": "Al-Baghawi and al-Qurtubi explain awrathna simply as We gave, and al-Baghawi traces that to Mujahid: inheritance is a giving. Ma'arif dwells on the picture. An heir receives his share without having done anything to acquire it, and so, it says, the wealth of the Qur'an came to these servants as a gift. The reflection on 40:53 follows the same verb with the Children of Israel.",
            "bn": "বাগাভী ও কুরতুবী আওরাসনার সোজা অর্থ করেন: আমি দিয়েছি। বাগাভী কথাটা মুজাহিদ পর্যন্ত নিয়ে যান, কারণ মিরাস মানেই দান। মাআরিফুল কুরআন থামে ছবিটার কাছে। ওয়ারিস তার অংশ পায় সেটা অর্জনের জন্য কিছু না করেই। কুরআনের সম্পদও তেমনি এই বান্দাদের কাছে এসেছে উপহার হয়ে। ৪০:৫৩ আয়াতের আলোচনায় এই ক্রিয়াই আছে বনী ইসরাঈলের বেলায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Book They Inherited",
          "bn": "কোন কিতাবের ওয়ারিস তারা"
        },
        "p": [
          {
            "en": "Which Book? Al-Baghawi answers that it is the Book named in the verse before, the Qur'an, and al-Muyassar says the same. Ibn Kathir describes the heirs as those who uphold the mighty Book that confirms the Books before it. Al-Qurtubi takes the word to mean the Book's meanings, its knowledge, rulings and beliefs. The Qur'an, he says, holds the meanings of the earlier Books, so giving it to the community of Muhammad ﷺ was like making them heirs to the Book of the nations before.",
            "bn": "কোন কিতাব? বাগাভীর উত্তর, আগের আয়াতে যে কিতাবের কথা এসেছে সেটাই, অর্থাৎ কুরআন। মুয়াসসারও তা-ই বলে। ইবন কাসীরের ভাষায় ওয়ারিস তারা, যারা মহান সেই কিতাবকে ধরে রাখে, যা আগের কিতাবগুলোর সত্যায়ন করে। কুরতুবীর কাছে কিতাব মানে কিতাবের অর্থ, তার ইলম, বিধান আর আকীদা। তিনি বলেন, আগে নাযিল হওয়া কিতাবগুলোর অর্থ কুরআনের ভেতরে আছে। তাই আল্লাহ যখন মুহাম্মাদ ﷺ-এর উম্মতকে কুরআন দিলেন, তখন যেন আগের জাতিগুলোর কাছে থাকা কিতাবেরও ওয়ারিস বানালেন।"
          },
          {
            "en": "At-Tabari records two early answers. One is the Books sent down before the Qur'an, for which he cites Ibn 'Abbas: they were made heirs to every Book Allah sent down. The other, from Qatada, is the testimony that there is no god but Allah. He prefers the first, then raises an objection: this community recites only its own Book, so how can it be heir to the others? What they inherited, he answers, is faith in the Book: they believe in every earlier Book, and each of those told people to follow the Qur'an when it came. Inheritance, he adds, is something passing from one people to another.",
            "bn": "তাবারী প্রথম যুগের দুটি উত্তর তুলে ধরেন। একটি হলো কুরআনের আগে নাযিল হওয়া কিতাবগুলো। এর পক্ষে তিনি ইবন আব্বাস (রাঃ)-এর কথা আনেন: আল্লাহ যত কিতাব নাযিল করেছেন, তাদের সবগুলোর ওয়ারিস করা হয়েছে। অন্যটি কাতাদা থেকে, লা ইলাহা ইল্লাল্লাহ-র সাক্ষ্য। তিনি প্রথমটিকে এগিয়ে রাখেন, আবার আপত্তিটাও নিজেই তোলেন। এই উম্মত তো নিজের কিতাব ছাড়া আর কিছু তিলাওয়াত করে না, তাহলে অন্যগুলোর ওয়ারিস হয় কীভাবে? তাঁর জবাব, মিরাস হয়ে এসেছে কিতাবের উপর ঈমান। আগে নাযিল হওয়া প্রতিটি কিতাব তারা বিশ্বাস করে, আর সেসব কিতাবের প্রতিটিই কুরআন এলে তা মানতে বলেছিল। তিনি যোগ করেন, মিরাস মানে একটি জাতির হাত থেকে আরেক জাতির হাতে যাওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Selected, as Prophets Were",
          "bn": "বাছাইয়ের সেই একই শব্দ"
        },
        "p": [
          {
            "en": "Alladhina stafayna min 'ibadina: those We chose from Our servants. Al-Qurtubi derives the verb from safw, which is being clear of every trace of cloudiness. Who are they? Several of these commentaries relay from Ibn 'Abbas that they are the community of Muhammad ﷺ, and Ibn Kathir, as-Sa'di and al-Muyassar say so too, while at-Tabari's own words are the believers of his community. Al-Qurtubi also records, without naming who held it, the view that the chosen are the prophets, among whom the Book passed from hand to hand.",
            "bn": "আল্লাযীনাস তাফাইনা মিন ইবাদিনা: আমার বান্দাদের মধ্যে যাদের আমি বেছে নিয়েছি। কুরতুবী ক্রিয়াটিকে নেন সাফও থেকে, মানে ঘোলাটে ভাবের সব ছোঁয়া থেকে মুক্ত থাকা। তারা কারা? ইবন আব্বাস (রাঃ) থেকে এখানকার কয়েকটি তাফসীরে এসেছে, তারা মুহাম্মাদ ﷺ-এর উম্মত। ইবন কাসীর, সা'দী ও মুয়াসসারও তা-ই বলেন। তাবারীর নিজের কথায় তারা এই উম্মতের মুমিনরা। কুরতুবী আরেকটি মতও আনেন, কার মত তা না বলে: বাছাই করা বান্দা হলেন নবীগণ, যাঁদের মধ্যে কিতাব হাতবদল হয়ে এসেছে।"
          },
          {
            "en": "Ma'arif notices that this verb is used of angels and prophets in 22:75 and 3:33, and reads it here as a great honour, though of a lower degree. For most commentators, it says, the chosen are this community, its scholars directly and others through them. Ibn Kathir too calls the scholars the most fortunate in this blessing, and brings in Abu ad-Darda's hadith that they are the heirs of the prophets, who left knowledge and not coins. Abu Dawud records it (3641). It does not mention this verse; its wording, with at-Tirmidhi's caution about its chain, is in the reflection on 27:15.",
            "bn": "মাআরিফুল কুরআন খেয়াল করে, কুরআনে এই একই ক্রিয়া এসেছে ফেরেশতা ও নবীদের বেলায়, ২২:৭৫ ও ৩:৩৩ আয়াতে। তাই এখানে একে সে বড় সম্মান হিসেবে পড়ে, তবে স্তর তাঁদের চেয়ে নিচে। তার কথায়, অধিকাংশ তাফসীরকারের কাছে বাছাই করা বান্দা হলো এই উম্মত: আলিমরা সরাসরি, বাকিরা তাঁদের মাধ্যমে। ইবন কাসীরও বলেন, এ নিয়ামতে আলিমরাই সবচেয়ে ভাগ্যবান। তিনি আবুদ দারদা (রাঃ)-এর সেই হাদীসটি আনেন যে আলিমরা নবীদের ওয়ারিস, আর নবীদের রেখে যাওয়া সম্পদ ইলম, মুদ্রা নয়। আবু দাউদ এটি বর্ণনা করেছেন (৩৬৪১)। হাদীসটিতে এ আয়াতের উল্লেখ নেই। এর পুরো ভাষ্য আর সনদ নিয়ে তিরমিযীর সতর্কতা আছে ২৭:১৫ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Behind, Between and Ahead",
          "bn": "পেছনে, মাঝে আর সামনে"
        },
        "p": [
          {
            "en": "Then the heirs are sorted. Zalimun li-nafsihi, he who wrongs himself: Ibn Kathir explains him as careless about some obligations and guilty of some forbidden things. Muqtasid, he who keeps to the middle, fulfils what is required and leaves what is forbidden, yet at times drops what is recommended and does what is disliked. Sabiqun bi-l-khayrat, he who is foremost in good deeds, does the required and the recommended, and leaves the forbidden, the disliked and even some of what is allowed. As-Sa'di draws much the same lines, and specifies that the first man's sins are short of disbelief.",
            "bn": "এবার ওয়ারিসদের ভাগ। যালিমুল লিনাফসিহি, যে নিজের উপর জুলুম করে: ইবন কাসীরের ব্যাখ্যায় সে কিছু ওয়াজিব কাজে অবহেলা করে, কিছু হারামও করে ফেলে। মুকতাসিদ, যে মাঝামাঝি থাকে: সে ওয়াজিব আদায় করে, হারাম ছাড়ে, তবে কখনো কিছু মুস্তাহাব বাদ দেয় আর কিছু মাকরূহ করে বসে। সাবিকুম বিল খাইরাত, যে নেক কাজে অগ্রগামী: সে ওয়াজিব-মুস্তাহাব দুটোই করে, আর ছাড়ে হারাম, মাকরূহ, এমনকি কিছু মুবাহও। সা'দীর আঁকা রেখাও প্রায় এমনই। তিনি স্পষ্ট করে দেন, প্রথম জনের গুনাহ কুফরের নিচের স্তরের।"
          },
          {
            "en": "At-Tabari measures them by effort. The first wrongs himself by committing sins. The second does not go to the utmost in obeying his Lord, so his work stays moderate. The third stands out, having passed even those who strive. Al-Qurtubi relays from Muhammad ibn Yazid that the middle man gives this world its due and the next world its due. The reflection on 31:32 weighs whether the same word, muqtasid, can also be a reproach.",
            "bn": "তাবারী মাপেন চেষ্টা দিয়ে। প্রথমজন গুনাহ করে নিজের উপর জুলুম করে। দ্বিতীয়জন রবের আনুগত্যে চূড়ান্ত চেষ্টায় যায় না, তাই তার আমল থাকে মাঝারি। তৃতীয়জন সবার চোখে পড়ে, পরিশ্রমীদেরও সে ছাড়িয়ে গেছে। মাঝের জন সম্পর্কে কুরতুবী মুহাম্মাদ ইবন ইয়াযীদের কথা আনেন: সে দুনিয়াকে দেয় দুনিয়ার হক, আখিরাতকে আখিরাতের হক। মুকতাসিদ শব্দটি আবার এসেছে ৩১:৩২ আয়াতে। মাঝামাঝি থাকা তিরস্কারও হতে পারে কি না, সে বিচার আছে সেখানকার আলোচনায়।"
          },
          {
            "en": "As-Sa'di then shows what the first man still holds. To inherit the Book, he says, is to inherit its knowledge and its practice, to study its words and draw out its meanings. Each of the three has a portion of that inheritance, even the man who wrongs himself, because the root of faith he carries, with what he has of its knowledge and its deeds, is itself part of what he was given. Their ranks differ, yet he counts every kind among the chosen heirs.",
            "bn": "এরপর সা'দী দেখান, প্রথমজনের হাতেও কী রয়ে গেছে। তাঁর মতে কিতাবের ওয়ারিস হওয়া মানে তার ইলম ও আমলের ওয়ারিস হওয়া, তার শব্দ অধ্যয়ন করা, তার অর্থ বের করে আনা। তিনজনের প্রত্যেকেরই এই মিরাসে ভাগ আছে, নিজের উপর যে জুলুম করে তারও। কারণ তার ভেতরে ঈমানের যে মূলটুকু আছে, ঈমানের যে ইলম ও আমল আছে, সেটাও এই মিরাসেরই অংশ। তাদের মর্যাদা আলাদা। তবু সা'দী তিন দলকেই এই কিতাবের বাছাই করা ওয়ারিসদের মধ্যে গোনেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Do All of Them Enter?",
          "bn": "তিন দলই কি ঢুকবে?"
        },
        "p": [
          {
            "en": "Here the commentators part, as the early generations did. Al-Qurtubi opens by calling the verse difficult: it says We chose, then finds among the chosen a man who wrongs himself. On the first reading all three kinds reach Paradise. At-Tabari relays it from Ibn 'Abbas, for whom the first is forgiven, the second has an easy reckoning and the third enters without any, and from Ka'b, Abu Ishaq as-Sabi'i and Muhammad ibn al-Hanafiyya. Al-Qurtubi names 'Umar, 'Uthman, Abu ad-Darda', Ibn Mas'ud, 'Uqba ibn 'Amr and 'A'isha, takes the first as a man of minor sins, and calls this view the soundest, if Allah wills.",
            "bn": "এখানে এসে তাফসীরকারদের পথ আলাদা হয়, যেমন আলাদা হয়েছিল প্রথম যুগের মানুষদেরও। কুরতুবী শুরুতেই আয়াতটিকে কঠিন বলেন: আল্লাহ বললেন 'আমি বেছে নিয়েছি', তারপর বাছাই করাদের মধ্যেই পাওয়া গেল নিজের উপর জুলুমকারীকে। প্রথম মতে তিনটি দলই জান্নাতে পৌঁছাবে। তাবারী এটি আনেন ইবন আব্বাস (রাঃ) থেকে। তাঁর কথায় প্রথমজন মাফ পাবে, দ্বিতীয়জনের হিসাব হবে সহজ, তৃতীয়জন ঢুকবে বিনা হিসাবে। একই মত আসে কা'ব, আবু ইসহাক সাবীঈ ও মুহাম্মাদ ইবনুল হানাফিয়্যা থেকে। কুরতুবী নাম নেন উমর, উসমান, আবুদ দারদা, ইবন মাসউদ, উকবা ইবন আমর ও আয়েশা (রাঃ)-এর। তিনি প্রথমজনকে ধরেন সগীরা গুনাহ করা মানুষ হিসেবে, আর ইনশাআল্লাহ বলে এ মতকেই সবচেয়ে সঠিক বলেন।"
          },
          {
            "en": "On the second reading two kinds are saved and the first is not. At-Tabari relays it from 'Abdullah and 'Ikrima. Al-Hasan and Qatada took the first to be the hypocrite, as did Zayd ibn Aslam in Ibn Kathir, and Mujahid placed him with the companions of the left. Al-Qurtubi adds ad-Dahhak and al-Farra' to this side. Another report from Ibn 'Abbas, in al-Qurtubi and Ibn Kathir, says the disbeliever. On this view, Ibn Kathir notes, he is not one of the chosen heirs. Several of them matched the verse with the three groups of al-Waqi'ah (56:8 and 56:10). The they of 35:33, al-Qurtubi explains, are then the middling and foremost.",
            "bn": "দ্বিতীয় মতে দুটি দল মুক্তি পায়, প্রথমটি পায় না। তাবারী এটি আনেন আবদুল্লাহ (রাঃ) ও ইকরিমা থেকে। হাসান ও কাতাদার কাছে প্রথমজন মুনাফিক, ইবন কাসীরে যায়দ ইবন আসলামেরও একই কথা, আর মুজাহিদ তাকে বলেন বাম দিকের দলের লোক। কুরতুবী এ পক্ষে যোগ করেন দাহহাক ও ফাররার নাম। ইবন আব্বাস (রাঃ) থেকে আরেকটি বর্ণনা আছে কুরতুবী ও ইবন কাসীরে, সেখানে সে কাফির। ইবন কাসীর জানান, এ মতে সে বাছাই করা ওয়ারিসদের একজনই নয়। তাঁদের কয়েকজন আয়াতটিকে মিলিয়েছেন সূরা ওয়াকিআর তিনটি দলের সঙ্গে (৫৬:৮ ও ৫৬:১০)। কুরতুবী বুঝিয়ে দেন, এ মত ধরলে ৩৫:৩৩ আয়াতের জান্নাতে যারা ঢুকবে, তারা কেবল মাঝামাঝি আর অগ্রগামী দল।"
          },
          {
            "en": "Al-Qurtubi relays a third from an-Nahhas, held by a group given to reasoning. The first has committed major sins, the second has not earned Paradise by an excess of good deeds over bad, and the promise in 35:33 is for the foremost alone, since a pronoun best refers to what stands nearest it. Al-Baghawi says the well-known view, held by most people of knowledge, is that all three are believers. Ibn Kathir calls it correct that the first belongs to this community. None of the three is chosen here.",
            "bn": "কুরতুবী নাহহাস থেকে তৃতীয় একটি মতও আনেন, যা যুক্তি দিয়ে বিচার করা একদল আলেমের। তাঁদের কাছে প্রথমজন কবীরা গুনাহ করেছে। দ্বিতীয়জনের নেকি গুনাহকে এতটা ছাড়ায়নি যে তা দিয়ে সে জান্নাতের হকদার হবে। আর ৩৫:৩৩ আয়াতের ওয়াদা কেবল অগ্রগামীদের, কারণ সর্বনাম সবচেয়ে কাছের শব্দের দিকে ফেরাই বেশি মানানসই। বাগাভী বলেন, প্রসিদ্ধ মত হলো তিনটি দলই মুমিন, আর অধিকাংশ আলেম এ মতেই আছেন। ইবন কাসীরের কাছে সঠিক কথা, প্রথমজন এই উম্মতেরই লোক। তিনটির কোনোটিই এখানে বেছে নেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari Looks One Verse Ahead",
          "bn": "তাবারীর দলিল পরের আয়াতে"
        },
        "p": [
          {
            "en": "At-Tabari then gives his own preference. In his view the meaning fits a person of sins that fall short of hypocrisy and idolatry better than it fits a hypocrite or a disbeliever. His evidence is what follows: straight after the three, Allah says, gardens of 'adn, which they will enter, and so includes all three kinds in the entering. If someone says that they means only the middling and the foremost, at-Tabari asks what proof he has, from a report or from reason.",
            "bn": "এরপর তাবারী নিজের পছন্দের মতটি বলেন। তাঁর কাছে আয়াতের অর্থ মুনাফিক বা কাফিরের চেয়ে সেই মানুষের সঙ্গেই বেশি মেলে, যার গুনাহ নিফাক ও শিরকের নিচের স্তরের। তাঁর দলিল পরের কথাটুকু। তিন দলের ঠিক পরেই আল্লাহ বলেন, আদনের জান্নাত, তারা তাতে প্রবেশ করবে। এভাবে তিনটি দলকেই তিনি প্রবেশের ভেতরে রাখেন। কেউ যদি বলে 'তারা' মানে কেবল মাঝামাঝি আর অগ্রগামী দল, তাবারী জানতে চান তার প্রমাণ কী, কোনো বর্ণনা নাকি কোনো যুক্তি।"
          },
          {
            "en": "Then he takes up a harder objection: if nobody among the three enters the Fire, what warning is left for the people of faith? The verse, he replies, does not say that they will not enter the Fire. It says that they will enter the gardens. It is possible, he says, that he who wronged himself enters them after Allah has punished him for his sins, by the Fire or by whatever punishment He wills. So his reading gives hope for the end of the road, and nobody an assurance about what may come before it.",
            "bn": "এরপর তিনি আরও কঠিন এক আপত্তি ধরেন। তিনটি দলের কেউই যদি আগুনে না যায়, তাহলে ঈমানদারদের জন্য সতর্কবাণী আর কী রইল? তাঁর জবাব, তারা আগুনে ঢুকবে না, এ কথা আয়াতে নেই। আছে শুধু এটুকু যে তারা জান্নাতে ঢুকবে। তিনি বলেন, এমনও হতে পারে যে নিজের উপর যে জুলুম করেছে, আল্লাহ আগে তাকে তার গুনাহের শাস্তি দেবেন, আগুন দিয়ে বা অন্য যে শাস্তি তিনি চান তা দিয়ে, তারপর সে জান্নাতে যাবে। তাবারীর এ পাঠ তাই পথের শেষ নিয়ে আশা দেয়, কিন্তু তার আগে কী আসতে পারে, সে ব্যাপারে কাউকে নিশ্চিন্ত করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports Named, Not Leaned On",
          "bn": "বর্ণনাগুলো কতটুকু ভার নেয়"
        },
        "p": [
          {
            "en": "Several reports ascribed to the Prophet ﷺ speak of these three kinds. When his argument from the Book is done, at-Tabari brings two of them, saying himself that the chains of such reports are open to question. At-Tirmidhi records one, from Abu Sa'id al-Khudri (3225), grades it hasan gharib and says he knows it only by this route, which runs through two unnamed men. Others are relayed from Abu ad-Darda', 'Umar, Usama ibn Zayd and 'Awf ibn Malik, and the commentaries name no compiler who graded them. All are mentioned here without their content, and nothing is built on them.",
            "bn": "এই তিনটি দল নিয়ে নবী ﷺ-এর নামে কয়েকটি বর্ণনা আছে। কিতাব থেকে নিজের দলিল শেষ করে তাবারী এর দুটি আনেন, আর নিজেই বলেন যে এমন বর্ণনাগুলোর সনদ নিয়ে কথা আছে। এর একটি, আবু সাঈদ খুদরী (রাঃ)-এর বর্ণনা, তিরমিযীও এনেছেন (৩২২৫)। তিনি একে হাসান গারীব বলেন, আর জানান এই একটি সূত্র ছাড়া তিনি এটি জানেন না। সূত্রটিতে দুজন বর্ণনাকারীর নাম নেই। অন্যগুলো এসেছে আবুদ দারদা, উমর, উসামা ইবন যায়দ ও আওফ ইবন মালিক (রাঃ) থেকে, আর সেগুলোর মান বলে দিয়েছেন এমন কোনো সংকলকের নাম তাফসীরগুলো নেয় না। সবগুলোই এখানে বিষয়বস্তু ছাড়া শুধু উল্লেখ করা হলো, আর এগুলোর উপর কিছু দাঁড় করানো হয়নি।"
          },
          {
            "en": "In al-Baghawi and Ibn Kathir, 'Uqba ibn Suhban asks 'A'isha about this verse and gets her own answer. All of them are in Paradise, she says: the foremost were those who passed away in the time of the Prophet ﷺ, the middling were his Companions who followed in that track until they joined them, and the man who wronged himself was like her and her listeners. Ibn Kathir explains this as humility, for she is among the greatest of the foremost.",
            "bn": "বাগাভী ও ইবন কাসীরে আছে, উকবা ইবন সুহবান আয়েশা (রাঃ)-কে এ আয়াত নিয়ে জিজ্ঞেস করেন, আর তিনি নিজের জবাব দেন। তিনি বলেন, তারা সবাই জান্নাতে। অগ্রগামী তারা, যারা নবী ﷺ-এর যুগেই চলে গেছেন। মাঝামাঝি তাঁর সেই সাহাবিরা, যারা ওই পথ ধরে চলে শেষে তাঁদের সঙ্গে মিলেছেন। আর নিজের উপর জুলুমকারী? সে তাঁর নিজের মতো, আর তাঁর শ্রোতাদের মতো। ইবন কাসীর বলেন, এ ছিল তাঁর বিনয়, কারণ তিনি অগ্রগামীদের মধ্যেও সবচেয়ে বড়দের একজন।"
          }
        ]
      },
      {
        "h": {
          "en": "By Leave, Then the Favour",
          "bn": "অনুমতি, তারপর মহা অনুগ্রহ"
        },
        "p": [
          {
            "en": "Only the third kind carries the words bi-idhni llah, by Allah's leave. As-Sa'di says they belong to the foremost, so that he is not deceived by his own work: he got ahead only through Allah's enabling and help, and his proper business is to give thanks for it. At-Tabari explains the leave as Allah's granting him success in it, and al-Baghawi as Allah's command and will.",
            "bn": "আল্লাহর অনুমতিতে, বিইযনিল্লাহ, কথাটা এসেছে কেবল তৃতীয় দলের সঙ্গে। সা'দী বলেন, কথাটা অগ্রগামীর দিকেই ফেরে, যাতে সে নিজের আমল দেখে ধোঁকায় না পড়ে। সে এগিয়েছে শুধু আল্লাহর তাওফিক আর সাহায্যে, তাই তার আসল কাজ এর শুকরিয়া আদায় করা। তাবারীর ব্যাখ্যায় এই অনুমতি মানে আল্লাহর দেওয়া তাওফিক, আর বাগাভীর ব্যাখ্যায় আল্লাহর আদেশ ও ইচ্ছা।"
          },
          {
            "en": "Dhalika huwa l-fadlu l-kabir: that is the great favour. What is that? For al-Baghawi, al-Qurtubi and as-Sa'di it is the giving of the Book, beside which, as-Sa'di says, every other blessing is as nothing. Al-Muyassar joins the giving of the Book to the choosing of this community. Al-Qurtubi also relays, without a name, that it is the choosing, made with knowledge of their faults. At-Tabari differs: the great favour is that the foremost outran the others by Allah's leave, and was raised by it above the middling and the man who wronged himself.",
            "bn": "যালিকা হুওয়াল ফাদলুল কাবীর: এটাই মহা অনুগ্রহ। কোনটা? বাগাভী, কুরতুবী ও সা'দীর কাছে তা কিতাব দেওয়া। সা'দী বলেন, এর পাশে বাকি সব নিয়ামত যেন কিছুই না। মুয়াসসার কিতাব দেওয়ার সঙ্গে জোড়ে এই উম্মতকে বেছে নেওয়াও। কার মত তা না বলে কুরতুবী আরেকটি কথা আনেন: এটা সেই বাছাই, যা হয়েছে তাদের দোষত্রুটি জেনেই। তাবারীর মত আলাদা। তাঁর কাছে মহা অনুগ্রহ হলো, অগ্রগামী জন আল্লাহর অনুমতিতে অন্যদের ছাড়িয়ে গেছে, আর এর মাধ্যমেই সে মাঝামাঝি জন ও নিজের উপর জুলুমকারীর উপরে উঠেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Last Comes First",
          "bn": "পেছনের জন কেন আগে"
        },
        "p": [
          {
            "en": "Al-Qurtubi gathers answers to why he who wrongs himself is named first. Some say that order implies no honour, as 59:20 names the people of the Fire before the people of Paradise. Others say he comes first so that he does not despair of Allah's mercy, and the foremost last so that he does not admire his own work. Al-Baghawi quotes Abu Bakr al-Warraq, who sees stages in a servant's life: disobedience and heedlessness, then repentance, then nearness.",
            "bn": "নিজের উপর জুলুমকারীর নাম আগে কেন? কুরতুবী কয়েকটি জবাব জড়ো করেন। কেউ বলেন, আগে নাম আসা মানেই সম্মান নয়, যেমন ৫৯:২০ আয়াতে জাহান্নামিদের কথা জান্নাতিদের আগে এসেছে। কেউ বলেন, সে আগে এসেছে যাতে আল্লাহর রহমত থেকে নিরাশ না হয়, আর অগ্রগামী শেষে এসেছে যাতে নিজের আমলে মুগ্ধ না হয়। বাগাভী আবু বকর ওয়াররাকের কথা আনেন, যিনি এতে দেখেন বান্দার জীবনের ধাপ: নাফরমানি ও গাফলত, তারপর তওবা, তারপর নৈকট্য।"
          },
          {
            "en": "The verse names three kinds and no person. None of the readings above, the severe ones included, licenses a verdict on any living Muslim or on any group, and who belongs where is Allah's to know. What it leaves with its reader is an inheritance already in hand and a plain question: where could I go ahead, if He gives leave? The words of praise spoken on arrival are heard in 35:34.",
            "bn": "আয়াতটি তিনটি দলের নাম নেয়, কোনো ব্যক্তির নয়। উপরের কোনো মতই, কঠিন মতগুলোও, জীবিত কোনো মুসলিম বা কোনো দলের ব্যাপারে রায় দেওয়ার অনুমতি দেয় না। কে কোন দলের, তা আল্লাহই জানেন। পাঠকের হাতে আয়াত রেখে যায় এমন এক মিরাস, যা এরই মধ্যে তার কাছে পৌঁছে গেছে, আর একটি সোজা প্রশ্ন: তিনি অনুমতি দিলে আমি কোথায় এগিয়ে যেতে পারি? পৌঁছানোর পর যে প্রশংসা মুখে আসবে, তা শোনা যায় ৩৫:৩৪ আয়াতে।"
          }
        ]
      }
    ]
  },
  "35:33": {
    "sections": [
      {
        "h": {
          "en": "Straight After the Great Bounty",
          "bn": "মহা অনুগ্রহের ঠিক পরে"
        },
        "p": [
          {
            "en": "Jannatu 'adnin yadkhulunaha: gardens of 'adn, which they will enter. The verse opens with no joining word. It runs straight on from the close of 35:32, where those who inherit the Book are divided into three kinds and the inheritance is called the great bounty. Ma'arif al-Qur'an reads the two verses as one movement. Counting all three kinds among His chosen servants, it says, is the great bounty; next comes their recompense: they will go to Jannah, wear bracelets of gold and ornaments of pearl, and be dressed in silk.",
            "bn": "জান্নাতু আদনিন ইয়াদখুলুনাহা: আদনের জান্নাতসমূহ, যাতে তারা প্রবেশ করবে। আয়াতটি কোনো সংযোজক শব্দ ছাড়াই শুরু হয়েছে। ৩৫:৩২ আয়াত যেখানে শেষ, এটি সেখান থেকেই সোজা এগিয়ে চলে। সেখানে কিতাবের উত্তরাধিকারীদের তিনটি ভাগে ভাগ করা হয়েছে, আর এই উত্তরাধিকারকে বলা হয়েছে মহা অনুগ্রহ। মাআরিফুল কুরআন দুই আয়াতকে একটানা পড়ে। তার মতে তিন ধরনকেই আল্লাহর বাছাই করা বান্দাদের মধ্যে গণ্য করা, এটাই সেই মহা অনুগ্রহ। এরপর আসে তাদের প্রতিদান: তারা জান্নাতে যাবে, সোনার কঙ্কণ ও মুক্তার অলংকার পরবে, আর তাদের পোশাক হবে রেশমের।"
          },
          {
            "en": "The commentators frame the verse the same way. As-Sa'di introduces it with the words: then He mentioned the reward of those to whom He bequeathed His Book. Al-Baghawi writes: then He told of their reward. Who the three kinds are, and how each is ranked, is the business of 35:32, and this article leaves that verse its own space. What stays here is the promise itself, and the question it raises at once: who exactly is meant by the word they, in they will enter?",
            "bn": "তাফসীরকারেরাও আয়াতটিকে এভাবেই দেখেন। সা'দী আয়াতের আগে লেখেন: এরপর তিনি তাদের প্রতিদানের কথা বললেন, যাদেরকে নিজের কিতাবের উত্তরাধিকারী করেছেন। বাগাবী লেখেন: এরপর তিনি তাদের পুরস্কারের খবর দিলেন। তিনটি দল কারা, আর কার মর্যাদা কোথায়, সে আলোচনা ৩৫:৩২ আয়াতের। এ লেখা সেই আয়াতের জায়গা তার জন্যই রেখে দেয়। এখানে থাকছে কেবল ওয়াদাটি, আর ওয়াদাটি শুনেই যে প্রশ্ন জাগে: তারা প্রবেশ করবে, এই তারা আসলে কারা?"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Word They Gathers",
          "bn": "তারা শব্দে কারা আছে"
        },
        "p": [
          {
            "en": "Al-Baghawi answers in two words: al-asnaf ath-thalatha, the three kinds. The others reach the same group by naming the inheritors. At-Tabari paraphrases: orchards of residence which these enter, those We made to inherit the Book, whom We chose from Our servants, on the Day of Resurrection. Ibn Kathir says Allah is telling where these chosen ones of His servants, who were given the Book sent down from the Lord of the worlds, will find their shelter on that Day. Al-Muyassar says simply: for those whom Allah made heirs of His Book.",
            "bn": "বাগাবী উত্তর দেন দুই শব্দে: আল-আসনাফুস সালাসা, অর্থাৎ তিনটি শ্রেণি। অন্যরাও একই দলে পৌঁছান, তবে উত্তরাধিকারীদের নাম ধরে। তাবারী আয়াতটি নিজের ভাষায় বলেন: স্থায়ী বসবাসের বাগান, যাতে কিয়ামতের দিন তারা প্রবেশ করবে, যাদেরকে আমি কিতাবের উত্তরাধিকারী করেছি, যাদেরকে বান্দাদের মধ্য থেকে বেছে নিয়েছি। ইবনে কাসীরের ভাষায়, আল্লাহ জানাচ্ছেন সেদিন তাঁর এই বাছাই করা বান্দাদের ঠিকানা কোথায় হবে, যাদেরকে রাব্বুল আলামীনের নাযিল করা কিতাব দেওয়া হয়েছে। মুয়াসসার সংক্ষেপে বলে: যাদেরকে আল্লাহ তাঁর কিতাবের উত্তরাধিকারী করেছেন, তাদের জন্য।"
          },
          {
            "en": "Al-Qurtubi gives a reason for the plural. He gathered them all in the entering, he writes, because it is an inheritance, and in an inheritance the undutiful child and the dutiful one are equal, so long as both acknowledge the lineage. So too the disobedient and the obedient: both affirm the Lord. The picture is drawn from the law of the family. An heir does not inherit because he earned the estate. He inherits because of whose child he is, and the one condition al-Qurtubi names is that he acknowledges the tie.",
            "bn": "বহুবচনের একটি কারণ দেখান কুরতুবী। তিনি লেখেন, প্রবেশের কথায় আল্লাহ সবাইকে একসঙ্গে এনেছেন, কারণ এটা উত্তরাধিকার। আর উত্তরাধিকারে অবাধ্য সন্তান ও বাধ্য সন্তান সমান, যদি দুজনেই বংশের সম্পর্ক স্বীকার করে। গুনাহগার আর অনুগতও তেমনি, দুজনেই রবকে স্বীকার করে। ছবিটা নেওয়া পরিবারের আইন থেকে। ওয়ারিস সম্পত্তি পায় খেটে উপার্জন করেছে বলে নয়। পায় এ কারণে যে সে কার সন্তান। কুরতুবী শর্ত রাখেন একটাই: সম্পর্কটা সে স্বীকার করে।"
          },
          {
            "en": "The analogy has a limit, and the verse before marks it. Equal shares in the entering are not equal ranks. 35:32 has just separated the heirs into one who wrongs himself, one who keeps to the middle, and one who races ahead in good deeds by Allah's permission, and the Qur'an does not name three kinds in order to call them one. Al-Qurtubi's point concerns who walks through the gate. How far inside each one goes is another matter, and his reasoning does not settle it.",
            "bn": "উপমাটির একটা সীমা আছে, আর আগের আয়াতই সেটা টেনে দেয়। প্রবেশে সমান ভাগ মানে সমান মর্যাদা নয়। ৩৫:৩২ সবে উত্তরাধিকারীদের আলাদা করেছে: কেউ নিজের উপর জুলুম করে, কেউ মাঝামাঝি থাকে, আর কেউ আল্লাহর অনুমতিতে নেক কাজে আগে ছোটে। তিনটি ধরনের নাম কুরআন তাদের এক বলে দেওয়ার জন্য নেয়নি। কুরতুবীর কথা হলো, দরজা দিয়ে কারা ঢুকবে। কে ভেতরে কতদূর যাবে, সেটা ভিন্ন প্রশ্ন। তাঁর যুক্তি সে প্রশ্নের মীমাংসা করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Garden for the Few?",
          "bn": "অল্প কজনের এক বাগান?"
        },
        "p": [
          {
            "en": "Al-Qurtubi records two other readings of the opening words. One reads jannatu 'adnin in the singular, a garden of 'adn, as though it were a single garden set apart for the foremost, because they are few, as he says he discussed before. Another reads jannati 'adnin in the accusative, governed by an unspoken verb that the one after it explains: they enter gardens of 'adn, they enter them. Then he gives his verdict on the common plural: this is for all of them, and it is the correct view, if Allah wills.",
            "bn": "শুরুর শব্দগুলোর আরও দুটি কিরাআত উল্লেখ করেন কুরতুবী। একটিতে একবচনে পড়া হয়েছে জান্নাতু আদনিন, অর্থাৎ আদনের একটি জান্নাত। যেন এটা আলাদা এক বাগান, কেবল অগ্রগামীদের জন্য, কারণ তারা সংখ্যায় অল্প। তিনি বলেন, এ আলোচনা আগে হয়ে গেছে। অন্যটিতে পড়া হয়েছে জান্নাতি আদনিন, যবরযুক্ত রূপে। তখন এর আগে একটা ক্রিয়া উহ্য থাকে, যার ব্যাখ্যা দেয় পরের ক্রিয়াটি: তারা আদনের জান্নাতে প্রবেশ করে, প্রবেশ করে তাতে। এরপর প্রচলিত বহুবচন নিয়ে তিনি রায় দেন: এটা সবার জন্য, আর ইনশাআল্লাহ এটাই সঠিক মত।"
          },
          {
            "en": "So the commentaries fetched for this verse hold two positions. On one, implied by the singular reading, the promised garden belongs to the foremost alone. On the other, which al-Qurtubi calls correct and which al-Baghawi states outright, all three kinds are meant; at-Tabari, Ibn Kathir, as-Sa'di and al-Muyassar, by tying the verse to the heirs as a whole, read it the same way. Al-Qurtubi names no one for the narrower view and points back to his discussion of 35:32, where the argument belongs.",
            "bn": "তাহলে এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলোতে দুটি অবস্থান পাওয়া যায়। একবচনের কিরাআত থেকে যে অবস্থান বেরিয়ে আসে, তাতে ওয়াদাকৃত বাগান কেবল অগ্রগামীদের। অন্য অবস্থানে তিনটি ধরনই এর অন্তর্ভুক্ত। কুরতুবী একে সঠিক বলেন, আর বাগাবী সরাসরি এ কথাই লেখেন। তাবারী, ইবনে কাসীর, সা'দী ও মুয়াসসারও আয়াতটিকে গোটা উত্তরাধিকারী দলের সঙ্গে জুড়ে একইভাবে পড়েন। সংকীর্ণ মতটি কার, কুরতুবী তা বলেন না। তিনি ৩৫:৩২ আয়াতের আলোচনার দিকে ইঙ্গিত করেন, আর বিতর্কটির আসল জায়গা সেখানেই।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both note that Abu 'Amr read yudkhalunaha, they will be brought into it, where the others read yadkhulunaha, they will enter it. Al-Qurtubi gives Abu 'Amr's reason: to match yuhallawna, they will be adorned, which follows in the passive. At-Tirmidhi records a narration from Abu Sa'id al-Khudri on 35:32 concerning the three kinds; he grades it hasan gharib and says he knows it only by this one route, which runs through two unnamed men. It is mentioned here, and nothing is built on it.",
            "bn": "কুরতুবী ও বাগাবী দুজনেই জানান, আবু আমর পড়েছেন ইউদখালুনাহা, অর্থাৎ তাদেরকে তাতে প্রবেশ করানো হবে। অন্যরা পড়েছেন ইয়াদখুলুনাহা, তারা তাতে প্রবেশ করবে। কুরতুবী আবু আমরের যুক্তিও দেন: পরের ক্রিয়া ইউহাল্লাওনা, তাদেরকে অলংকৃত করা হবে, কর্মবাচ্যে এসেছে, তার সঙ্গে মিল রাখতে। তিনটি দলের প্রসঙ্গে ৩৫:৩২ আয়াত নিয়ে আবু সাঈদ খুদরী (রাঃ) থেকে একটি বর্ণনা তিরমিযী এনেছেন। তিনি একে হাসান গারীব বলেছেন এবং জানিয়েছেন, এই একটি সূত্র ছাড়া তিনি এটি জানেন না। সূত্রে দুজন বর্ণনাকারীর নামই নেই। তাই এখানে শুধু উল্লেখ রইল, এর উপর কিছু দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Garden Named for Staying",
          "bn": "থেকে যাওয়ার নামে বাগান"
        },
        "p": [
          {
            "en": "As-Sa'di defines the key word: al-'adn is al-iqamah, residence, so jannatu 'adnin are gardens of residence. He adds why they are attributed to residence: because residing and remaining forever are their quality and the quality of the people in them. The others agree on the sense. At-Tabari renders the phrase basatin iqamah, orchards of residence; Ibn Kathir, jannat al-iqamah; al-Muyassar, gardens of lasting residence. The name of the place, before anything is said about it, already answers the fear that it might end.",
            "bn": "মূল শব্দটির সংজ্ঞা দেন সা'দী: আদন মানে ইকামাহ, বসবাস। কাজেই জান্নাতু আদন মানে বসবাসের জান্নাত। কেন বসবাসের সঙ্গে জুড়ে নাম দেওয়া হলো, তাও তিনি বলেন: স্থায়ীভাবে থাকা আর চিরকাল থেকে যাওয়াই এ জান্নাতের গুণ, তার অধিবাসীদেরও গুণ। অর্থের ব্যাপারে অন্যরাও একমত। তাবারী লেখেন বাসাতীনু ইকামাহ, বসবাসের বাগান। ইবনে কাসীর লেখেন জান্নাতুল ইকামাহ। মুয়াসসার বলে, স্থায়ী বসবাসের জান্নাত। জায়গাটির বর্ণনা শুরুর আগেই তার নাম জানিয়ে দেয়, এটা একদিন ফুরিয়ে যাবে, সে ভয় এখানে নেই।"
          },
          {
            "en": "As-Sa'di then fills in the scene: gardens holding trees, shade and deep shade, lovely orchards, gushing rivers, lofty palaces and adorned dwellings, in an eternity that does not pass and a life that does not run out. Ibn Kathir fixes the moment of entry: they enter them on the day of their return, when they come before their Lord, Mighty and Majestic. The same opening words, jannatu 'adnin yadkhulunaha, begin 13:23 as well, where those who enter are joined by the righteous among their families.",
            "bn": "এরপর সা'দী দৃশ্যটি ভরিয়ে তোলেন: গাছপালা, ছায়া আর ঘন ছায়া, মনোরম বাগিচা, উপচে পড়া নদী, উঁচু প্রাসাদ আর সাজানো বাসস্থান। সবই এমন অনন্তকালে, যা শেষ হয় না, এমন জীবনে, যা ফুরায় না। প্রবেশের সময়টা নির্দিষ্ট করেন ইবনে কাসীর: ফিরে যাওয়ার দিন, যখন তারা মহান ও পরাক্রমশালী রবের সামনে হাজির হবে, সেদিনই তারা তাতে ঢুকবে। একই শুরুর শব্দ, জান্নাতু আদনিন ইয়াদখুলুনাহা, ১৩:২৩ আয়াতেরও শুরু। সেখানে প্রবেশকারীদের সঙ্গে যোগ দেয় তাদের পরিবারের নেককার লোকেরা।"
          }
        ]
      },
      {
        "h": {
          "en": "Adorned Where the Water Reached",
          "bn": "ওযুর পানি যতদূর পৌঁছায়"
        },
        "p": [
          {
            "en": "Yuhallawna fiha min asawira min dhahabin wa lu'lu'an: they will be adorned there with bracelets of gold, and with pearl. At-Tabari paraphrases: they will wear bracelets of gold in the gardens of 'adn. As-Sa'di explains the bracelet as the ornament placed on the hands, shaped as they love and as they see to be finer than any other. He reads pearl as a second thing the same verb acts on: they are adorned with pearl too, strung on their garments and their bodies. Al-Muyassar likewise has them adorned with bracelets of gold and with pearl.",
            "bn": "ইউহাল্লাওনা ফীহা মিন আসাওয়িরা মিন যাহাবিন ওয়া লু'লুআন: সেখানে তাদেরকে সোনার কঙ্কণে আর মুক্তায় সাজানো হবে। তাবারীর ভাষায়, আদনের জান্নাতে তারা সোনার কঙ্কণ পরবে। সা'দী কঙ্কণের ব্যাখ্যা দেন হাতে পরার অলংকার বলে। তা হবে তাদের পছন্দমতো, এমন গড়নের, যাকে তারা অন্য সবকিছুর চেয়ে সুন্দর মনে করে। মুক্তাকে তিনি একই ক্রিয়ার দ্বিতীয় বিষয় হিসেবে পড়েন: তাদেরকে মুক্তা দিয়েও সাজানো হবে, যা গাঁথা থাকবে তাদের পোশাকে ও শরীরে। মুয়াসসারও বলে, তাদেরকে সোনার কঙ্কণ ও মুক্তা দিয়ে অলংকৃত করা হবে।"
          },
          {
            "en": "As-Sa'di adds a sentence that answers a question before it is asked: men and women are equal in adornment in Paradise. Ma'arif al-Qur'an meets the same doubt directly, that ornaments suit women and not men. Its answer is that judging the conditions of the Hereafter and of Paradise by the conditions of this passing world is unreasonable. The verse describes another order of things, and the habits of taste formed here are not the measure of what is given there.",
            "bn": "সা'দী একটি বাক্য যোগ করেন, যা প্রশ্ন ওঠার আগেই তার জবাব দিয়ে রাখে: জান্নাতে অলংকারের ব্যাপারে নারী-পুরুষ সমান। মাআরিফুল কুরআন সংশয়টিকে সরাসরি তোলে: অলংকার তো নারীর জন্য, পুরুষকে তা মানায় না। তার জবাব হলো, এই নশ্বর দুনিয়ার অবস্থা দিয়ে আখিরাত ও জান্নাতের অবস্থা মাপা অযৌক্তিক। আয়াতটি সম্পূর্ণ ভিন্ন এক জগতের কথা বলছে। এখানকার রুচি আর অভ্যাস দিয়ে সেখানকার দানের পরিমাপ হয় না।"
          },
          {
            "en": "Ibn Kathir attaches a hadith from Abu Hurayrah, introducing it as established in the Sahih, and Muslim records it (Muslim 250). Abu Hazim said he was behind Abu Hurayrah while he made wudu for prayer, and he kept extending the washing of his hand until it reached his armpit. Asked why, Abu Hurayrah said: I heard my dear friend ﷺ say, \"The adornment of the believer will reach where the wudu reaches.\" The bracelet of this verse, on that report, sits where the water once ran.",
            "bn": "ইবনে কাসীর এখানে আবু হুরায়রা (রাঃ) থেকে একটি হাদীস আনেন এবং বলেন, এটি সহীহ গ্রন্থে প্রমাণিত। মুসলিম হাদীসটি বর্ণনা করেছেন (মুসলিম ২৫০)। আবু হাযিম বলেন, তিনি আবু হুরায়রা (রাঃ)-এর পেছনে ছিলেন, আর তিনি নামাযের জন্য ওযু করছিলেন। হাত ধোয়ার সময় তিনি বগল পর্যন্ত টেনে নিচ্ছিলেন। কারণ জিজ্ঞেস করা হলে তিনি বললেন, আমি আমার প্রিয় বন্ধু ﷺ-কে বলতে শুনেছি: \"মুমিনের অলংকার সেখান পর্যন্ত পৌঁছাবে, যেখান পর্যন্ত ওযু পৌঁছায়।\" এ বর্ণনা অনুযায়ী আয়াতের কঙ্কণ বসবে ঠিক সেখানে, যেখান দিয়ে একদিন ওযুর পানি গড়িয়ে গিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Gold Here, Silver in Al-Insan",
          "bn": "এখানে সোনা, সূরা ইনসানে রুপা"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an notices a difference between verses. In 76:21 the bracelets of the people of Paradise are of silver, while 18:31 and 22:23 speak, as this verse does, of gold. It cites al-Qurtubi for the reconciliation: the commentators explain that every dweller of Paradise will wear bracelets on the hands of gold, of silver and of pearl, and this brings the verses into agreement. The second half of 22:23 matches this verse word for word, and al-Qurtubi, reaching it here, refers the reader back to his discussion in Surat al-Hajj rather than repeat it.",
            "bn": "মাআরিফুল কুরআন কয়েকটি আয়াতের মধ্যে একটি পার্থক্য লক্ষ করে। ৭৬:২১ আয়াতে জান্নাতবাসীদের কঙ্কণ রুপার। অথচ ১৮:৩১ ও ২২:২৩ আয়াতে, এ আয়াতের মতোই, সোনার কথা। সমাধানের জন্য সে কুরতুবীর বরাত দেয়: তাফসীরকারেরা বলেন, প্রত্যেক জান্নাতবাসীর হাতে থাকবে সোনা, রুপা ও মুক্তার কঙ্কণ। এভাবে আয়াতগুলো পরস্পর মিলে যায়। ২২:২৩ আয়াতের দ্বিতীয় অংশ এ আয়াতের সঙ্গে হুবহু এক। তাই কুরতুবী এখানে এসে নতুন করে আলোচনা না করে পাঠককে সূরা হজ্জে তাঁর আগের আলোচনার দিকে ফিরিয়ে দেন।"
          },
          {
            "en": "Two longer descriptions of the ornaments of Paradise are relayed in the sources but cannot carry weight here. Ibn Kathir passes on one from Abu Umamah through Ibn Abi Hatim, with Ibn Lahi'ah in its chain. Ma'arif al-Qur'an passes on another, about crowns, from Abu Sa'id al-Khudri, citing at-Tirmidhi and others through a later book. Neither was confirmed in a text read here of a collection, and neither carries a grading that could be checked, so both are mentioned without their content.",
            "bn": "জান্নাতের অলংকার নিয়ে আরও দীর্ঘ দুটি বর্ণনা উৎসগুলোতে এসেছে, তবে এখানে সেগুলোর উপর ভর দেওয়া যায় না। একটি ইবনে কাসীর আনেন আবু উমামা (রাঃ) থেকে, ইবনে আবী হাতিমের মাধ্যমে, যার সূত্রে ইবনে লাহীআ আছেন। অন্যটি মুকুট প্রসঙ্গে, আবু সাঈদ খুদরী (রাঃ) থেকে। মাআরিফুল কুরআন এটি আনে তিরমিযী ও অন্যদের বরাতে, পরবর্তী এক গ্রন্থের মাধ্যমে। কোনোটিই কোনো সংগৃহীত হাদীস সংকলনে যাচাই করা যায়নি, আর যাচাইযোগ্য কোনো মানও নেই। তাই দুটির শুধু উল্লেখ রইল, বিষয়বস্তু নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Silk as Everyday Dress",
          "bn": "রেশম যেখানে রোজকার পোশাক"
        },
        "p": [
          {
            "en": "Wa libasuhum fiha harir: and their clothing there is silk. At-Tabari paraphrases: their clothing in Paradise is silk. Al-Muyassar adds one word that changes the picture: their usual clothing in Paradise is silk, meaning fine, delicate garments. What is a rare luxury here is their ordinary wear there. As-Sa'di names the kinds, sundus and istabraq, and their colour, green. The Qur'an itself pairs those two names elsewhere: in 18:31 the people of the gardens of 'adn wear green garments of sundus and istabraq, and 76:21 has the same two.",
            "bn": "ওয়া লিবাসুহুম ফীহা হারীর: আর সেখানে তাদের পোশাক রেশমের। তাবারী নিজের ভাষায় বলেন, জান্নাতে তাদের পোশাক হবে রেশম। মুয়াসসার একটি শব্দ যোগ করে, আর তাতেই ছবিটা বদলে যায়: জান্নাতে তাদের সাধারণ পোশাক রেশম, অর্থাৎ মিহি, কোমল কাপড়। এখানে যা দুর্লভ বিলাস, সেখানে তা প্রতিদিনের পরিধান। সা'দী এর ধরনের নাম বলেন, সুনদুস ও ইসতাবরাক, আর রং বলেন সবুজ। কুরআন নিজেও অন্য জায়গায় এ দুই নাম একসঙ্গে আনে। ১৮:৩১ আয়াতে আদনের জান্নাতের অধিবাসীরা সুনদুস ও ইসতাবরাকের সবুজ পোশাক পরে, আর ৭৬:২১ আয়াতেও এ দুটিই আছে।"
          },
          {
            "en": "Ibn Kathir draws a link between this world and that one. For this reason, he writes, silk was forbidden to them in this world, and Allah made it lawful for them in the Hereafter. Ma'arif al-Qur'an says much the same about men, gold and silk, and calls Paradise the compensation. Ibn Kathir then cites a hadith that al-Bukhari records (Bukhari 5834) from Ibn az-Zubayr, who heard 'Umar say that the Prophet ﷺ said: \"Whoever wears silk in this world shall not wear it in the Hereafter.\"",
            "bn": "দুনিয়া আর আখিরাতের মধ্যে একটি যোগসূত্র টানেন ইবনে কাসীর। তিনি লেখেন, এ কারণেই দুনিয়ায় তাদের জন্য রেশম নিষিদ্ধ ছিল, আর আল্লাহ আখিরাতে তা তাদের জন্য হালাল করেছেন। পুরুষ, সোনা ও রেশম নিয়ে মাআরিফুল কুরআনও প্রায় একই কথা বলে, আর জান্নাতকে বলে তার বিনিময়। এরপর ইবনে কাসীর একটি হাদীস আনেন, যা বুখারী বর্ণনা করেছেন (বুখারী ৫৮৩৪)। ইবনে যুবাইর (রাঃ) উমর (রাঃ)-কে বলতে শুনেছেন, নবী ﷺ বলেছেন: \"যে দুনিয়ায় রেশম পরবে, সে আখিরাতে তা পরবে না।\""
          },
          {
            "en": "That narration is general. Its own wording concerns the wearing of silk and does not mention this verse; it is Ibn Kathir who brings it here. The rulings that jurists take from it belong to fiqh, and this article does not set them out. What the pairing does show is the shape of the promise: some things are held back in one life and given freely in the next. The verse invites the reader to measure what he reaches for now against what is kept for later.",
            "bn": "হাদীসটি সাধারণ। এর নিজের ভাষা রেশম পরা নিয়ে, এ আয়াতের কোনো উল্লেখ তাতে নেই। ইবনে কাসীরই হাদীসটিকে এখানে টেনে এনেছেন। ফকীহরা এ থেকে যে বিধান বের করেন, তা ফিকহের বিষয়, এ লেখা সেগুলো আলোচনা করে না। তবে দুটিকে পাশাপাশি রাখলে ওয়াদার গড়নটা চোখে পড়ে। কিছু জিনিস একটি জীবনে আটকে রাখা হয়, আর পরের জীবনে অবাধে দেওয়া হয়। আয়াতটি পাঠককে ডাকে, এখন যার দিকে হাত বাড়াচ্ছেন, তাকে পরের জন্য রেখে দেওয়া জিনিসের সঙ্গে মিলিয়ে দেখতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Dressing Now for That Arrival",
          "bn": "সেই আগমনের সাজ এখনই"
        },
        "p": [
          {
            "en": "Read with the verse before it, this one holds hope and urgency together. The promise follows all three kinds of heirs in one breath, and most of the commentators fetched here read it as reaching all of them. Yet the same passage has just ranked those heirs, and no reader who hears the ranks would choose to be counted among those who wrong themselves. Al-Qurtubi's heir inherits by belonging. The verse before shows that belonging still has a front and a back.",
            "bn": "আগের আয়াতের সঙ্গে মিলিয়ে পড়লে এ আয়াতে আশা আর তাড়া একসঙ্গে থাকে। তিন ধরনের উত্তরাধিকারীর পরপরই এক নিঃশ্বাসে ওয়াদা এসেছে। এখানে সংগৃহীত তাফসীরকারদের বেশির ভাগ একে তিনটি দলের জন্যই পড়েন। অথচ একই অংশ সবে এই উত্তরাধিকারীদের মর্যাদার ক্রম সাজিয়েছে। ক্রমটা শুনে কোনো পাঠক নিজেকে নিজের উপর জুলুমকারীদের দলে গুনতে চাইবে না। কুরতুবীর ওয়ারিস উত্তরাধিকার পায় সম্পর্কের সূত্রে। আগের আয়াত দেখিয়ে দেয়, সেই সম্পর্কেরও সামনের সারি আছে, পেছনের সারিও আছে।"
          },
          {
            "en": "The details of the verse turn into small daily acts. Each wudu, on the report Muslim records, washes the places that will later be adorned, so a careful wudu is preparation for that day. The finery of gold and silk, set beside a lasting residence, loses some of its pull. What the heirs say once they are inside comes in 35:34, and it is left to that verse. This verse asks something simpler: to live now as someone already expected at that door.",
            "bn": "আয়াতের খুঁটিনাটি রোজকার ছোট ছোট আমলে রূপ নেয়। মুসলিমের বর্ণনা অনুযায়ী প্রতিটি ওযু সেই অঙ্গগুলো ধোয়, যেগুলো একদিন অলংকারে সাজবে। তাই যত্ন নিয়ে ওযু করা মানে সেদিনের প্রস্তুতি। স্থায়ী আবাসের পাশে রাখলে সোনা আর রেশমের জৌলুস তার টান অনেকটাই হারায়। ভেতরে ঢুকে উত্তরাধিকারীরা প্রথমে কী বলে, তা আসে ৩৫:৩৪ আয়াতে, সে কথা সেই আয়াতের জন্যই রইল। এ আয়াত চায় আরও সহজ কিছু: এমনভাবে বাঁচা, যেন সেই দরজায় আপনার জন্য অপেক্ষা চলছে।"
          }
        ]
      }
    ]
  },
  "35:34": {
    "sections": [
      {
        "h": {
          "en": "The First Word They Speak",
          "bn": "প্রথম যে কথাটি তারা বলে"
        },
        "p": [
          {
            "en": "Just before this verse, the people of Paradise are shown entering gardens of perpetual residence, adorned with bracelets of gold and pearls, their garments of silk (35:33). It is a scene of pure reward. Then, in 35:34, they speak. What is the first sentence from the mouths of the saved? Not a word about the gold, not a sigh over the gates safely behind them. They begin with praise: al-hamdu lillah, all praise belongs to Allah. The reward is on their bodies; the first thing they reach for is His name.",
            "bn": "এই আয়াতের ঠিক আগে জান্নাতবাসীদের কথা এসেছে: তারা স্থায়ী জান্নাতে ঢুকছে, সোনা আর মুক্তার কঙ্কণে সাজানো, গায়ে রেশমের পোশাক (৩৫:৩৩)। পুরোটাই প্রতিদানের দৃশ্য। তারপর ৩৫:৩৪ আয়াতে তারা মুখ খোলে। মুক্তিপ্রাপ্তদের মুখে প্রথম বাক্যটি কী? সোনা নিয়ে একটি শব্দও নয়, নিরাপদে পেছনে পড়ে থাকা দরজা নিয়ে কোনো নিঃশ্বাসও নয়। তারা শুরু করে প্রশংসা দিয়ে: আলহামদু লিল্লাহ, যাবতীয় প্রশংসা আল্লাহর। প্রতিদান তাদের গায়ে, কিন্তু প্রথম যেটা তারা আঁকড়ে ধরে তা তাঁরই নাম।"
          },
          {
            "en": "Notice, too, what they praise Him for. Of everything now theirs, they single out one mercy: that He has removed from them al-hazan, the grief. The jewels go unmentioned; the sorrow that is gone gets the sentence. It is a telling choice. A person who has carried a weight for years feels its lifting more sharply than any new gift. The verse lets us hear joy from the inside, and the shape of that joy is relief.",
            "bn": "আরও খেয়াল করুন, কোন জিনিসের জন্য তারা তাঁর প্রশংসা করছে। এখন সবকিছুই তাদের, তবু তারা একটি দয়ার কথাই বেছে নেয়: তিনি তাদের থেকে আল-হাযান, অর্থাৎ দুঃখ, সরিয়ে দিয়েছেন। গয়নার কথা ওঠেই না; বাক্যটা জুড়ে আছে চলে যাওয়া দুঃখ। এই বেছে নেওয়াটা অনেক কিছু বলে। বছরের পর বছর যে মানুষ একটা বোঝা বয়ে বেড়িয়েছে, নতুন যেকোনো উপহারের চেয়ে সেই বোঝা নামার স্বস্তিটাই সে বেশি টের পায়। আয়াতটি ভেতর থেকে আনন্দটা শোনায়, আর সেই আনন্দের চেহারা হলো স্বস্তি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Grief That Is Lifted",
          "bn": "যে দুঃখ উঠে গেছে"
        },
        "p": [
          {
            "en": "What was this grief? Ibn Kathir reads al-hazan as the fear of everything a person dreads. Allah, he says, has pushed it away from them and relieved them of all they used to fear, the anxieties of this world and of the next alike. On his reading the word is deliberately wide. It is not a single named fear but the whole background hum of dread a believing life carries: the open questions, the unpaid debts of the soul, the quiet worry about how things will end. All of it, he says, is lifted at the threshold.",
            "bn": "এই দুঃখটা কী ছিল? ইবন কাসীরের মতে আল-হাযান হলো মানুষ যা কিছু ভয় পায়, তার সবকিছুর ভয়। তিনি বলেন, আল্লাহ সেই ভয় তাদের থেকে সরিয়ে দিয়েছেন; দুনিয়া আর আখিরাতের যত দুশ্চিন্তা তারা করত, সব থেকে তাদের মুক্ত করেছেন। তাঁর ব্যাখ্যায় শব্দটি ইচ্ছে করেই ব্যাপক। এটা নাম ধরে বলা কোনো একটা ভয় নয়। ঈমানদারের জীবনে সারাক্ষণ পেছনে যে চাপা ভয় লেগে থাকে, এটা তার পুরোটা: উত্তর না-মেলা প্রশ্নগুলো, অন্তরের শোধ না-হওয়া দেনা, শেষটা কেমন হবে সেই নীরব দুশ্চিন্তা। তিনি বলেন, এর সবটাই জান্নাতের দোরগোড়ায় পৌঁছেই উঠে যায়।"
          },
          {
            "en": "At-Tabari spreads the same word out into its parts. The fear of entering the Fire is grief, he writes; the dread of death is grief; even the dread of needing food is grief. He then makes a careful point about the verse's silence. When Allah reports that they praised Him for removing al-hazan, He did not restrict it to any single kind over another. They meant to take in every kind of grief together, and that is right, for whoever enters Paradise has no grief left after that.",
            "bn": "তাবারী একই শব্দকে ভেঙে তার অংশগুলো দেখান। তিনি লেখেন, জাহান্নামে ঢোকার ভয় দুঃখ; মৃত্যুর আতঙ্ক দুঃখ; এমনকি খাবারের অভাবের দুশ্চিন্তাও দুঃখ। তারপর আয়াতের নীরবতা নিয়ে তিনি একটা সূক্ষ্ম কথা বলেন। আল্লাহ যখন জানালেন যে আল-হাযান দূর করার জন্য তারা তাঁর প্রশংসা করেছে, তখন তিনি কথাটাকে কোনো এক ধরনের দুঃখে সীমিত করেননি। তারা সব রকম দুঃখ একসঙ্গে বোঝাতে চেয়েছে, আর সেটাই ঠিক, কারণ যে জান্নাতে ঢোকে তার এরপর আর কোনো দুঃখ বাকি থাকে না।"
          },
          {
            "en": "At-Tabari also preserves an early comment from Qatada: in the world these people worked and wore themselves out while living in fear and grief. That line quietly reframes the reward. The rest they now enjoy is measured against a life that was not restful. They were not strangers to worry; they prayed and gave and still lay awake. So when the grief lifts, it lifts from those who knew its full weight; the relief, not the finery, is what they praise.",
            "bn": "তাবারী কাতাদার একটি প্রাচীন মন্তব্যও বর্ণনা করেছেন: দুনিয়াতে এই মানুষগুলো খেটেছে, নিজেদের ক্লান্ত করেছে, আর দিন কাটিয়েছে ভয় ও দুঃখের মধ্যে। কথাটা চুপচাপ প্রতিদানের ছবিটাই বদলে দেয়। এখন তারা যে আরাম পাচ্ছে, তার মাপকাঠি এমন এক জীবন যেখানে আরাম ছিল না। দুশ্চিন্তা তাদের অচেনা ছিল না; তারা নামাজ পড়ত, দান করত, তবু রাতে ঘুম আসত না। তাই দুঃখ যখন উঠে যায়, তা উঠে যায় এমন মানুষদের কাঁধ থেকে, যারা এর পুরো ভার জানত। তারা প্রশংসা করে এই স্বস্তির জন্য, জাঁকজমকের জন্য নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Catalogue of Sorrows",
          "bn": "দুঃখের ফিরিস্তি"
        },
        "p": [
          {
            "en": "Al-Baghawi gathers the early readings side by side, and the range is striking. Ibn Abbas took the grief to be the grief of the Fire; Qatada, the grief of death; Muqatil said they had grieved because they did not know what Allah would do with them. Ikrima named the grief of sins and the fear that their acts of obedience might be refused. Each commentator reached for the fear that weighs heaviest on a sincere heart, and the Qur'an's single word holds all of them without choosing.",
            "bn": "বাগভী পূর্বসূরিদের ব্যাখ্যাগুলো পাশাপাশি সাজিয়ে দেন, আর মতের বিস্তার দেখে অবাক হতে হয়। ইবন আব্বাসের মতে এ দুঃখ জাহান্নামের দুঃখ; কাতাদার মতে মৃত্যুর দুঃখ; মুকাতিল বলেন, তারা দুঃখে থাকত, কারণ জানত না আল্লাহ তাদের নিয়ে কী করবেন। ইকরিমা বলেন গুনাহের দুঃখের কথা, আর এই ভয়ের কথা যে তাদের আনুগত্যের আমল হয়তো কবুল হবে না। প্রত্যেক তাফসীরকার সেই ভয়টাই বেছে নিয়েছেন, যা একনিষ্ঠ অন্তরে সবচেয়ে ভারী হয়ে চেপে বসে। আর কুরআনের একটিমাত্র শব্দ কোনোটাকে বাদ না দিয়ে সবগুলোকেই ধারণ করে।"
          },
          {
            "en": "The list runs on. Al-Qasim spoke of the grief of blessings slipping away and a heart that keeps turning, the fear of how one ends up. Said ibn Jubayr, more plainly, named the daily grief over bread, the worry of making a living. Al-Baghawi closes the gathering with az-Zajjaj, who ties the thread together: Allah has removed from the people of Paradise every grief they ever carried, whether it belonged to their livelihood or to their life to come. The small worries and the large ones go out by the same door.",
            "bn": "তালিকা এখানেই শেষ নয়। কাসিম বলেছেন নিয়ামত হাতছাড়া হওয়ার দুঃখের কথা, আর বারবার ঘুরে যাওয়া অন্তরের কথা, অর্থাৎ শেষ পরিণতি কী হবে সেই ভয়। সাঈদ ইবন জুবাইর আরও সাদামাটা করে বলেছেন রুটি-রুজির রোজকার দুঃখের কথা, জীবিকা জোগানোর দুশ্চিন্তা। বাগভী এই আলোচনা শেষ করেন যাজ্জাজের কথা দিয়ে, যিনি সব সুতো এক জায়গায় বাঁধেন: জান্নাতবাসীরা কখনো যত দুঃখ বয়েছে, আল্লাহ তার সবই সরিয়ে দিয়েছেন, তা জীবিকার হোক বা আখিরাতের। ছোট দুশ্চিন্তা আর বড় দুশ্চিন্তা একই দরজা দিয়ে বেরিয়ে যায়।"
          },
          {
            "en": "One difference among the commentators is worth keeping as a difference. At-Tabari records a second view, that the grief meant is specifically the distress that overtakes the one who wronged himself while he waits at the Judgement; he judged the wider sense the stronger. Al-Qurtubi, citing ath-Thaalabi, leaned the other way, reading the verse against the three classes named earlier in 35:32 and calling that reading the sound one. The verse is rich enough to carry both.",
            "bn": "তাফসীরকারদের একটা মতপার্থক্য পার্থক্য হিসেবেই রাখা ভালো। তাবারী দ্বিতীয় একটি মত তুলে ধরেন: এখানে দুঃখ বলতে বিশেষভাবে সেই কষ্ট, যা হিসাবের অপেক্ষায় দাঁড়ানো অবস্থায় নিজের উপর জুলুমকারীকে পেয়ে বসে; তবে তিনি প্রশস্ত অর্থটাকেই বেশি জোরালো মনে করেন। কুরতুবী সালাবির বরাতে উল্টো দিকে ঝোঁকেন, আয়াতটিকে ৩৫:৩২ আয়াতে আগে বলা তিনটি শ্রেণির সঙ্গে মিলিয়ে পড়েন আর সেই পড়াকেই সহীহ বলেন। আয়াত দুই অর্থই বইতে যথেষ্ট প্রশস্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "Paradise Without a Shadow",
          "bn": "ছায়াহীন জান্নাত"
        },
        "p": [
          {
            "en": "As-Sadi draws out what the absence of grief actually means inside the Garden. When their bliss was complete and their pleasure perfected, he writes, they said this. And the grief that is gone, on his reading, covers every kind: no grief will reach them from any flaw in their beauty, none in their food or drink, none in their pleasures, none in their own bodies, and none from any fear that the stay might end. Every corner of worry that shadows pleasure here has simply been removed there.",
            "bn": "জান্নাতে দুঃখ না থাকার মানে আসলে কী, সা'দী তা খুলে বলেন। তিনি লেখেন, যখন তাদের নিয়ামত পূর্ণ হলো আর আনন্দ পরিপূর্ণ হলো, তখনই তারা এ কথা বলল। তাঁর ব্যাখ্যায়, যে দুঃখ চলে গেছে তা সব রকমের দুঃখ: তাদের সৌন্দর্যে কোনো খুঁত থেকে দুঃখ আসবে না, খাবার বা পানীয় থেকে নয়, ভোগের আনন্দ থেকে নয়, নিজেদের শরীর থেকে নয়, আর এই ভয় থেকেও নয় যে এই থাকা একদিন ফুরিয়ে যাবে। এখানে আনন্দের ওপর যত দুশ্চিন্তার ছায়া পড়ে, সেখানে তার সবটাই তুলে নেওয়া হয়েছে।"
          },
          {
            "en": "That last point carries real weight. Much of what spoils joy in this life is not the joy failing but the knowing it will end; the finest evening is edged with its own closing. As-Sadi presses exactly there: their bliss is one they see no limit to, and it keeps increasing for ever and ever. Grief needs a shadow to fall across, a sense of loss waiting ahead. Remove the ending, and you have removed the very thing that could have dimmed the light. So their praise is for comfort made permanent.",
            "bn": "শেষ কথাটার ওজন সত্যিই অনেক। এ দুনিয়ায় আনন্দ যে নষ্ট হয়, তা প্রায়ই আনন্দ কম পড়ার কারণে নয়, বরং একদিন তা ফুরাবে এটা জানা থাকার কারণে। সবচেয়ে সুন্দর সন্ধ্যাটার গায়েও লেগে থাকে তার শেষ হয়ে যাওয়ার ছোঁয়া। সা'দী ঠিক এ জায়গাতেই জোর দেন: তাদের নিয়ামতের কোনো সীমা তারা দেখে না, আর তা চিরকাল বেড়েই চলে। দুঃখ নামতে হলে একটা ছায়া লাগে, সামনে কোথাও অপেক্ষা করে থাকা কিছু হারানোর বোধ। শেষটাই যদি সরিয়ে নেওয়া হয়, তবে আলো ম্লান করার মতো আর কিছুই থাকে না। তাই তাদের প্রশংসা সেই আরামের জন্য, যা চিরস্থায়ী করে দেওয়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Home Called Sorrow",
          "bn": "দুঃখের ঘর এই দুনিয়া"
        },
        "p": [
          {
            "en": "Maarif al-Quran turns the verse around to look at the life left behind. What is this sorrow, it asks, and answers that every sorrow is included. In this world, it says, nobody escapes it, not a king, not a prophet, not a saint; the wise have long called this world the house of sorrows. A believer, Imam al-Jassas adds, is never quite free of some concern while he lives here, and the Prophet himself said the world is a prison for the believer. This is why, in the accounts of his Companions, these great souls often appear sorrowful.",
            "bn": "মাআরিফুল কুরআন আয়াতটা ঘুরিয়ে তাকায় পেছনে ফেলে আসা জীবনের দিকে। এই দুঃখ কী, সে প্রশ্ন তোলে, আর জবাব দেয়: সব দুঃখই এর ভেতরে। এই দুনিয়ায়, সে বলে, কেউ এর হাত থেকে বাঁচে না, না কোনো বাদশাহ, না কোনো নবী, না কোনো ওলি; জ্ঞানীরা বহুকাল ধরে এই দুনিয়াকে দুঃখের ঘর বলে এসেছেন। ইমাম জাসসাস যোগ করেন, এখানে বেঁচে থাকতে থাকতে কোনো মুমিন কোনো-না-কোনো দুশ্চিন্তা থেকে পুরো মুক্ত থাকে না, আর নবী ﷺ নিজেই বলেছেন দুনিয়া মুমিনের জন্য কারাগার। এজন্যই সাহাবাদের (রাঃ) জীবনকথায় এই মহান মানুষদের প্রায়ই বিষণ্ন দেখা যায়।"
          },
          {
            "en": "Maarif then lays the sorrows out in order. There is the concern of this world and its endless anxieties; there is the concern of the Day of Resurrection; there is the concern of the reckoning of deeds; and there is the concern of the punishment of the Fire. From the people of Paradise, it says, Allah will lift all of these together. Read against that list, the single sentence of the saved becomes enormous. It is not relief from one bad season but release from the entire architecture of dread a believing life is built to carry.",
            "bn": "এরপর মাআরিফ দুঃখগুলো সাজিয়ে দেয় পরপর। আছে এই দুনিয়ার দুশ্চিন্তা আর তার অফুরান উদ্বেগ; আছে কিয়ামতের দিনের দুশ্চিন্তা; আছে আমলের হিসাবের দুশ্চিন্তা; আর আছে জাহান্নামের শাস্তির দুশ্চিন্তা। জান্নাতবাসীর থেকে, সে বলে, আল্লাহ এ সবকিছু একসঙ্গে তুলে নেবেন। এই তালিকার সামনে রেখে পড়লে মুক্তিপ্রাপ্তদের ওই একটিমাত্র বাক্য বিশাল হয়ে ওঠে। এটা কোনো একটা খারাপ সময় থেকে নিছক স্বস্তি নয়, বরং ঈমানি জীবন যে গোটা ভয়ের কাঠামো বইবার জন্য গড়া, তা থেকেই পুরো মুক্তি।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Names, One Rescue",
          "bn": "দুটি নাম, এক মুক্তি"
        },
        "p": [
          {
            "en": "Then comes the reason, stated in two of Allah's names: indeed our Lord is Ghafur, Forgiving, and Shakur, Appreciative. The saved do not credit their own record. They explain their arrival by what He is. Ibn Kathir carries the comment of Ibn Abbas and others, as compact as it is precise: He forgave them much of their sins, and He appreciated the little of their good deeds. Those two clauses are the whole mechanism of salvation folded into a line, and the people of Paradise know it well enough to say it first.",
            "bn": "তারপর আসে কারণটা, আল্লাহর দুটি নামে: নিশ্চয়ই আমাদের রব গাফূর, পরম ক্ষমাশীল, আর শাকূর, বড়ই কদরদানকারী। মুক্তিপ্রাপ্তরা নিজেদের আমলনামার কৃতিত্ব নেয় না। এখানে কীভাবে পৌঁছাল, তার কারণ তারা বলে আল্লাহর পরিচয় দিয়ে। ইবন কাসীর ইবন আব্বাস ও অন্যদের মন্তব্যটি উল্লেখ করেন, যা যতটা ছোট ততটাই নিখুঁত: তিনি তাদের অনেক গুনাহ মাফ করেছেন, আর তাদের সামান্য নেকিরও কদর করেছেন। মুক্তি কীভাবে আসে, তার পুরো রহস্য এই দুই বাক্যে এক লাইনে ধরা আছে। জান্নাতবাসীরা তা এত ভালো জানে যে সবার আগে এ কথাই বলে।"
          },
          {
            "en": "The Muyassar renders the pairing the same way: He is Ghafur in that He forgave us our slips, and Shakur in that He accepted our good deeds and multiplied them. Put the two names against the two human problems and they fit exactly. Our record has a debit side, the wrongs and the shortfalls, and His forgiveness covers it. Our record has a credit side, thin and uneven, and His appreciation does not merely accept it but enlarges it. The gap we could never close, He closes from both directions.",
            "bn": "মুয়াসসার জোড়াটা একইভাবে খোলে: তিনি গাফূর, কারণ আমাদের ভুলগুলো তিনি ক্ষমা করেছেন; আর শাকূর, কারণ আমাদের নেকি তিনি কবুল করেছেন এবং বহুগুণ বাড়িয়ে দিয়েছেন। দুটি নামকে মানুষের দুটি সমস্যার সামনে রাখুন, হুবহু মিলে যায়। আমাদের হিসাবের একটা দেনার দিক আছে, অন্যায় আর কমতিগুলো, আর তাঁর ক্ষমা তা ঢেকে দেয়। হিসাবের একটা পাওনার দিকও আছে, পাতলা আর এবড়োখেবড়ো, আর তাঁর কদর কেবল তা মেনে নেয় না, বাড়িয়ে তোলে। যে ফাঁক আমরা কখনো বন্ধ করতে পারতাম না, তিনি দুই দিক থেকেই তা বন্ধ করে দেন।"
          },
          {
            "en": "As-Sadi gives the pairing its most beautiful turn. By His forgiveness, he writes, they were saved from everything dreaded and feared; by His appreciation and bounty, they obtained everything desired and loved. Forgiveness clears away the terror; appreciation hands over the reward. He adds that Allah gave them of His bounty what their deeds, and even their wishes, had never reached. So the grief lifted in the first half of the verse and the two names in the second are one movement: the names are how the grief came to be lifted at all.",
            "bn": "এই জোড়ার সবচেয়ে সুন্দর ব্যাখ্যাটি দেন সা'দী। তিনি লেখেন, তাঁর ক্ষমার কারণে তারা রক্ষা পেয়েছে সব ভয় আর আশঙ্কা থেকে; আর তাঁর কদর ও অনুগ্রহে তারা পেয়েছে যা কিছু চাওয়ার আর ভালোবাসার। ক্ষমা আতঙ্ক দূর করে, কদর প্রতিদান হাতে তুলে দেয়। তিনি আরও বলেন, আল্লাহ নিজ অনুগ্রহে তাদের এমন কিছু দিয়েছেন, যেখানে তাদের আমল তো দূরের কথা, তাদের আশা-আকাঙ্ক্ষাও কখনো পৌঁছায়নি। তাই আয়াতের প্রথম অংশে দুঃখ দূর হওয়া আর দ্বিতীয় অংশের দুটি নাম আসলে একই কথার দুই দিক: এই দুই নামের গুণেই দুঃখটা আদৌ দূর হতে পেরেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Carried by Deeds",
          "bn": "আমলের জোরে নয়"
        },
        "p": [
          {
            "en": "This is also where a well-known hadith belongs. Al-Bukhari records in his Sahih (6463), from Abu Hurayra (RA), that the Prophet ﷺ told his Companions their deeds would not save them. They asked whether that was true even of him. He said it was, unless Allah covered him with mercy. Then he told them to keep working all the same, properly and in moderation, morning and evening and part of the night, and they would arrive. The wording is quoted in the reflection on 5:10.",
            "bn": "এখানেই জায়গা পায় একটি সুপরিচিত হাদিস। বুখারী তাঁর সহীহ গ্রন্থে (৬৪৬৩) আবু হুরাইরা (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ সাহাবিদের জানান, তাদের আমল তাদের বাঁচাতে পারবে না। তাঁরা জিজ্ঞেস করলেন, এ কথা কি তাঁর বেলাতেও সত্যি? তিনি বললেন, সত্যি, যদি না আল্লাহ তাঁকে রহমতে ঢেকে নেন। তবু তিনি তাঁদের আমল চালিয়ে যেতে বলেন, ঠিকঠাক আর পরিমিতভাবে, সকালে, সন্ধ্যায় আর রাতের কিছু অংশে, তাহলে তাঁরা লক্ষ্যে পৌঁছাবেন। হাদিসটির ভাষ্য উদ্ধৃত আছে ৫:১০ আয়াতের আলোচনায়।"
          },
          {
            "en": "The hadith guards the verse from a misreading. If forgiveness covered the shortfall and appreciation enlarged the little, then nobody walks into the Garden on the strength of his own account; mercy carries him the last distance, and more. Ibn Kathir makes the same point on the very next verse, where the saved say He settled us here out of His bounty (35:35): our deeds, he comments, are not equal to this. The two names are not a reward system but a rescue, and the people who speak them have understood that exactly.",
            "bn": "হাদিসটি আয়াতকে একটা ভুল বোঝা থেকে রক্ষা করে। ক্ষমা যদি কমতি ঢেকে দেয় আর কদর যদি সামান্যকে বাড়িয়ে তোলে, তাহলে কেউই নিজের আমলের জোরে হেঁটে জান্নাতে ঢোকে না। শেষ পথটুকু তাকে পার করে দেয় রহমত, আর দেয় তার চেয়েও বেশি। ইবন কাসীর ঠিক পরের আয়াতেও একই কথা বলেন, যেখানে মুক্তিপ্রাপ্তরা বলে, তিনিই নিজ অনুগ্রহে আমাদের এখানে থাকতে দিয়েছেন (৩৫:৩৫)। তাঁর মন্তব্য: আমাদের আমল এর সমান নয়। দুটি নাম কোনো পুরস্কারের হিসাব-ব্যবস্থা নয়, এ এক উদ্ধার। আর যারা এই নাম দুটি উচ্চারণ করে, তারা কথাটা ঠিক ঠিক বুঝেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Living Toward That Praise",
          "bn": "সেই প্রশংসার পথে"
        },
        "p": [
          {
            "en": "The verse right after completes the thought. He who settled us in the home of permanence out of His bounty, the saved go on; no fatigue touches us here, nor any weariness (35:35). The grief is gone and the tiredness with it, and the place is called the home that stays. What the earlier verses promised in gold and silk, this verse names from the inside: a rest that is secure because the Giver will not withdraw it.",
            "bn": "পরের আয়াতটি চিন্তাটা পূর্ণ করে। মুক্তিপ্রাপ্তরা বলতে থাকে: তিনিই নিজ অনুগ্রহে আমাদের স্থায়ী আবাসে জায়গা দিয়েছেন; এখানে কোনো কষ্ট আমাদের ছোঁয় না, কোনো ক্লান্তিও না (৩৫:৩৫)। দুঃখ চলে গেছে, সঙ্গে ক্লান্তিও, আর জায়গাটার নামই স্থায়ী ঘর। আগের আয়াতগুলো সোনা আর রেশমের ভাষায় যা ওয়াদা করেছিল, এই আয়াত তার ভেতরের রূপটা দেখায়: এমন বিশ্রাম যা নিরাপদ, কারণ যিনি দিয়েছেন তিনি তা কখনো ফিরিয়ে নেবেন না।"
          },
          {
            "en": "That leaves a question for anyone still in the home of sorrows. The griefs the commentators listed are our griefs now: the fear of how things end, the worry over bread, the dread of the reckoning, the quiet sense that our obedience is too thin to count. The verse does not pretend these are small. It tells us where they are finally answered, and whose two names answer them. The grief is real, but it is not the last word; the last word, for those who reach Him, is praise.",
            "bn": "যারা এখনো দুঃখের ঘরে আছে, তাদের সামনে তাহলে একটা প্রশ্ন থেকে যায়। তাফসীরকারেরা যে দুঃখগুলোর তালিকা দিয়েছেন, সেগুলো তো এখন আমাদেরই দুঃখ: শেষটা কেমন হবে সেই ভয়, রুটি-রুজির দুশ্চিন্তা, হিসাবের আতঙ্ক, আর এই চাপা অনুভূতি যে আমাদের আনুগত্য এত সামান্য যে গোনায় ধরার মতো নয়। আয়াত এগুলোকে ছোট করে দেখায় না। বরং বলে দেয়, শেষ পর্যন্ত এগুলোর জবাব কোথায় মেলে, আর কার দুটি নাম সেই জবাব দেয়। দুঃখ সত্যি, কিন্তু সেটাই শেষ কথা নয়। যারা তাঁর কাছে পৌঁছায়, তাদের শেষ কথা হলো প্রশংসা।"
          },
          {
            "en": "There is a way to live toward that sentence now. When relief comes in this life, a debt cleared, a fever broken, a fear that passes, the people of Paradise have shown us the first thing to say, and it is His name before our own comfort. And when the grief has not yet lifted, their words become a hope to hold: the same Lord who is Forgiving of our shortfall and Appreciative of our little is the One we are walking toward. The praise they will speak, we can begin rehearsing.",
            "bn": "ওই বাক্যটাকে সামনে রেখে এখন থেকেই জীবন কাটানোর একটা উপায় আছে। এই দুনিয়ায় যখন স্বস্তি আসে, কোনো দেনা শোধ হয়, জ্বর ছেড়ে যায়, কোনো ভয় কেটে যায়, তখন প্রথমে কী বলতে হয় তা জান্নাতবাসীরা দেখিয়ে দিয়েছে: নিজের আরামের কথার আগে তাঁর নাম। আর দুঃখ যখন এখনো কাটেনি, তখন তাদের কথাগুলোই আঁকড়ে ধরার মতো আশা হয়ে ওঠে: আমাদের কমতির বেলায় যিনি গাফূর আর আমাদের সামান্য আমলের বেলায় যিনি শাকূর, সেই রবের দিকেই আমরা হেঁটে চলেছি। যে প্রশংসা তারা সেদিন করবে, আমরা আজ থেকেই তার অনুশীলন শুরু করতে পারি।"
          }
        ]
      }
    ]
  },
  "35:35": {
    "sections": [
      {
        "h": {
          "en": "The Same Breath Continues",
          "bn": "একই নিঃশ্বাসের বাকি কথা"
        },
        "p": [
          {
            "en": "Al-ladhi ahallana: He who has settled us. The verse opens with who, because it is not a new statement. It is the second half of what the people of Paradise begin saying in 35:34, where they praise Allah for taking grief away and call their Lord Forgiving and Appreciative. At-Tabari joins the two verses as he explains them, reading straight from the first into the second: our Lord is Forgiving, Appreciative, who has settled us in the home of staying. He hears it all as the words of those who have been admitted to the Garden. The first half is told in the reflection on 35:34.",
            "bn": "আল্লাযী আহাল্লানা: যিনি আমাদের বসবাস করিয়েছেন। আয়াতটি শুরু হয়েছে 'যিনি' দিয়ে, কারণ এখানে নতুন কোনো কথা শুরু হচ্ছে না। জান্নাতবাসীরা ৩৫:৩৪ আয়াতে যা বলতে শুরু করেছিল, এ তারই বাকি অংশ। সেখানে তারা দুঃখ দূর করার জন্য আল্লাহর প্রশংসা করে, আর নিজেদের রবকে বলে গাফূর ও শাকূর। তাবারী ব্যাখ্যা করতে গিয়ে দুই আয়াতকে এক টানে পড়েন: আমাদের রব ক্ষমাশীল, গুণগ্রাহী, যিনি আমাদের থাকার ঘরে নামিয়েছেন। তাঁর কাছে পুরোটাই তাদের কথা, যাদের জান্নাতে প্রবেশ করানো হয়েছে। প্রথম অংশের আলোচনা আছে ৩৫:৩৪ আয়াতের ভাবনায়।"
          },
          {
            "en": "In fourteen Arabic words they name one gift and two absences. The gift is a home. The absences are nasab and lughub, two words for being worn out, and each is denied in a full clause of its own: la yamassuna fiha, it does not touch us in it, said once and then said again. The commentators spend their notes on exactly these points: what kind of settling this is, why the home is called al-muqama, what min fadlihi, out of His bounty, says about our deeds, and what the two words for tiredness mean.",
            "bn": "আরবিতে মাত্র চৌদ্দটি শব্দ। তাতে তারা একটি দানের কথা বলে, আর বলে দুটি জিনিস না থাকার কথা। দানটি হলো ঘর। যে দুটি নেই, তা হলো নাসাব ও লুগূব, দুটোই ক্লান্তির শব্দ। প্রতিটির জন্য আলাদা পূর্ণ বাক্য এসেছে: লা ইয়ামাসসুনা ফীহা, সেখানে তা আমাদের স্পর্শ করে না। কথাটি একবার বলা হয়েছে, তারপর আবার। তাফসীরকারদের আলোচনাও ঠিক এই জায়গাগুলোতে: এ কেমন বসবাস, ঘরটির নাম কেন আল-মুকামা, মিন ফাদলিহি বা 'তাঁর অনুগ্রহে' কথাটি আমাদের আমল সম্পর্কে কী বলে, আর ক্লান্তির শব্দ দুটির অর্থ কী।"
          }
        ]
      },
      {
        "h": {
          "en": "Set Down, Not Passing Through",
          "bn": "পথিকের থামা নয়, থিতু হওয়া"
        },
        "p": [
          {
            "en": "Ahallana is glossed almost identically by several commentators. At-Tabari, al-Baghawi and al-Muyassar each explain it with the verb anzala: He set us down there. On its own that might sound like a traveller's halt, so as-Sa'di says which kind of alighting he means: the alighting of one who settles and stays, hulul wa istiqrar, not the alighting of one who passes through and takes heed, ma'bar wa i'tibar. The second half of his sentence describes a road, the first half describes a home. The speakers in this verse have finished with roads.",
            "bn": "আহাল্লানা শব্দটি কয়েকজন তাফসীরকার প্রায় একইভাবে ব্যাখ্যা করেন। তাবারী, বাগাভী ও মুয়াসসার তিনজনই আনযালা ক্রিয়াটি আনেন: তিনি আমাদের সেখানে নামিয়েছেন। শুধু এটুকু শুনলে মনে হতে পারে কোনো মুসাফিরের যাত্রাবিরতি। তাই সা'দী বলে দেন কেমন নামা: হুলূল ওয়া ইসতিকরার, অর্থাৎ নেমে থিতু হয়ে যাওয়া। মা'বার ওয়া ই'তিবার নয়, অর্থাৎ পার হতে হতে শিক্ষা নেওয়ার জন্য নামা নয়। তাঁর বাক্যের শেষ অংশে আছে পথের ছবি, প্রথম অংশে ঘরের। এ আয়াতে যারা কথা বলছে, তাদের পথ চলা শেষ।"
          },
          {
            "en": "Notice also who does the settling. They do not say, we arrived, or, we have come home. Allah is the one who acts, and they are the ones acted upon, the small na at the end of the verb: us. Ibn Kathir's paraphrase leans the same way. They are saying: He who gave us this rank and this station from His bounty, His favour and His mercy. Every word there puts the giving on one side. After a life of effort, the people of the Garden describe the end of their journey as something done for them.",
            "bn": "আরও দেখুন, থিতু করার কাজটি কে করছেন। তারা বলে না, আমরা পৌঁছেছি, কিংবা আমরা ঘরে ফিরেছি। কাজটি আল্লাহর, আর তারা সেই কাজের পাত্র। ক্রিয়ার শেষে ছোট্ট 'না' অংশটির মানে 'আমাদের'। ইবন কাসীরের ভাষ্যও সেদিকেই যায়। তারা যেন বলছে: যিনি নিজ অনুগ্রহে, দয়ায় ও রহমতে আমাদের এই মর্যাদা আর এই স্থান দিয়েছেন। এখানে প্রতিটি শব্দ দেওয়ার কাজটিকে এক পক্ষেই রাখে। সারা জীবন চেষ্টার পর জান্নাতবাসীরা সফরের শেষটুকুর কথা বলে এভাবে যে, কেউ একজন তাদের জন্য তা করে দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What Kind of Staying",
          "bn": "কেমন সেই থাকা"
        },
        "p": [
          {
            "en": "Why this name for Paradise? At-Tabari answers with a point of vowelling. When the first letter of al-muqama has a damma, as it does here, the word comes from iqama, staying. With a fatha it would belong to an assembly, or the place where one stands, and he quotes a line of poetry for that use. So dar al-muqama is the home of staying, one that is never exchanged for another and never left. He then passes on Qatada's gloss of the phrase, as short as it could be: they have stayed, so they do not move.",
            "bn": "জান্নাতের এ নাম কেন? তাবারী জবাব দেন একটি হরকত ধরে। আল-মুকামা শব্দের প্রথম অক্ষরে পেশ হলে, যেমন এখানে আছে, শব্দটি আসে ইকামা থেকে, যার অর্থ থাকা। যবর হলে তা বোঝাত মজলিস, কিংবা দাঁড়ানোর জায়গা। সেই ব্যবহারের পক্ষে তিনি কবিতার একটি লাইনও আনেন। তাই দারুল মুকামা হলো থাকার ঘর, যে ঘর বদলাতে হয় না, ছেড়েও যেতে হয় না। এরপর তিনি কাতাদার ব্যাখ্যা শোনান, যার চেয়ে ছোট করে বলা কঠিন: তারা থেকে গেছে, তাই আর সরে না।"
          },
          {
            "en": "As-Sa'di hears two things in the name: the home where staying lasts, and the home where people want to stay, because its good things are many, its joys keep coming in turn and what clouds them is gone. The second matters, since a place can be permanent and still be tiresome. Ibn Kathir raises that very thought at 18:108: it could be imagined that a person who lives somewhere always will grow bored of it, so Allah tells us that they choose no move away. Ma'arif al-Qur'an adds, on our verse, that there is no danger of being expelled at any time.",
            "bn": "সা'দী এ নামে দুটি কথা শোনেন। এক, যে ঘরে থাকা চিরকাল চলে। দুই, যে ঘরে মানুষ থাকতে চায়, কারণ সেখানে কল্যাণ অনেক, আনন্দ আসে একের পর এক, আর আনন্দ মলিন করার মতো কিছু থাকে না। দ্বিতীয় কথাটি জরুরি, কারণ স্থায়ী জায়গাও একঘেয়ে হতে পারে। ১৮:১০৮ আয়াতে ইবন কাসীর ঠিক এ ভাবনাটাই তোলেন: কেউ ভাবতে পারে, এক জায়গায় সবসময় থাকলে মানুষের বিরক্তি ধরে যায়। তাই আল্লাহ জানিয়ে দেন, তারা সেখান থেকে সরে যাওয়া বেছে নেয় না। আর আমাদের আয়াতে মাআরিফুল কুরআন যোগ করে, সেখান থেকে কখনো বের করে দেওয়ার ভয়ও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "They Name Only the Bounty",
          "bn": "তারা শুধু অনুগ্রহের নাম নেয়"
        },
        "p": [
          {
            "en": "Min fadlihi, out of His bounty, is how the speakers explain their being there. As-Sa'di is direct: by His bounty to us and His generosity, not by our deeds; were it not for His bounty, we would not have reached what we have reached. Ibn Kathir has them say that their deeds were not equal to this. He supports it with a hadith from the Sahih in which the Prophet ﷺ says that no one's deeds bring him into Paradise, himself included, unless Allah covers him with mercy. Al-Bukhari records it (5673), and a closely related wording of his (6463) is quoted in the reflection on 5:10.",
            "bn": "মিন ফাদলিহি, তাঁর অনুগ্রহে। নিজেরা কীভাবে সেখানে এল, এ কথাতেই তারা তা বুঝিয়ে দেয়। সা'দী সোজাসুজি বলেন: আমাদের উপর তাঁর অনুগ্রহ ও দানে, আমাদের আমলের জোরে নয়। তাঁর অনুগ্রহ না থাকলে আমরা যেখানে পৌঁছেছি, সেখানে পৌঁছাতাম না। ইবন কাসীরের ভাষ্যে তারা বলে, আমাদের আমল এর সমান ছিল না। তিনি সহীহ থেকে একটি হাদীস আনেন। সেখানে নবী ﷺ জানান, কারও আমল তাকে জান্নাতে নেবে না, তাঁকেও না, যদি না আল্লাহ রহমতে ঢেকে নেন। বুখারী তা বর্ণনা করেছেন (৫৬৭৩), আর তাঁরই কাছাকাছি এক বর্ণনা (৬৪৬৩) পুরোটা আছে ৫:১০ আয়াতের আলোচনায়।"
          },
          {
            "en": "Yet the same comment does not make deeds worthless. A few lines later Ibn Kathir quotes 69:24, said to the people of the Garden: eat and drink in ease for what you sent ahead in the days gone by. He sets the two near each other and does not stop to explain how they fit. A reader can at least notice who is speaking in each. In 69:24 the deeds are mentioned to them. In 35:35, where they speak for themselves, they mention only the bounty. There is a courtesy in that: let Allah name what we did, and let us name what He gave.",
            "bn": "তবে এ ব্যাখ্যা আমলকে মূল্যহীন করে দেয় না। কয়েক লাইন পরেই ইবন কাসীর ৬৯:২৪ আয়াত আনেন, যা জান্নাতবাসীদের বলা হবে: বিগত দিনগুলোতে যা আগে পাঠিয়েছ, তার বিনিময়ে তৃপ্তি নিয়ে খাও ও পান করো। দুটি কথা তিনি কাছাকাছি রাখেন, কীভাবে মেলে তা আর খুলে বলেন না। পাঠক অন্তত খেয়াল করতে পারেন, কোথায় কে কথা বলছে। ৬৯:২৪ আয়াতে আমলের কথা তাদের শোনানো হচ্ছে। আর ৩৫:৩৫ আয়াতে তারা যখন নিজেরা বলে, তখন শুধু অনুগ্রহের কথাই বলে। এর মধ্যে একটা আদব আছে: আমরা কী করেছি তা আল্লাহ বলুন, আর তিনি কী দিয়েছেন তা আমরা বলি।"
          }
        ]
      },
      {
        "h": {
          "en": "Nasab Beside Lughub",
          "bn": "নাসাবের পাশে লুগূব"
        },
        "p": [
          {
            "en": "Nasab and lughub are close in meaning, and the commentators do not divide them in the same way. At-Tabari explains nasab as tiredness and pain, and lughub as toil and exhaustion, al-'ana' wa-l-i'ya'. From Qatada he relays nasab as pain, and from Ibn 'Abbas (RA) lughub as toil, al-'ana'. Al-Baghawi puts that same word, 'ana', on the other side: nasab is toil and hardship, and lughub is the exhaustion that comes from tiredness. Al-Qurtubi gives each a single word: nasab is tiredness and lughub is exhaustion.",
            "bn": "নাসাব ও লুগূব অর্থে কাছাকাছি, তবে তাফসীরকারেরা দুটিকে একভাবে ভাগ করেন না। তাবারীর ব্যাখ্যায় নাসাব হলো ক্লান্তি ও ব্যথা, আর লুগূব হলো কষ্ট ও অবসাদ, আল-আনা ওয়াল ই'ইয়া। কাতাদা থেকে তিনি বর্ণনা করেন, নাসাব মানে ব্যথা। ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, লুগূব মানে কষ্ট, আল-আনা। বাগাভী এই 'আনা' শব্দটিই রাখেন অন্য পাশে: নাসাব হলো কষ্ট ও পরিশ্রমের ভার, আর লুগূব হলো ক্লান্তি থেকে আসা অবসাদ। কুরতুবী প্রতিটির জন্য এক শব্দ দেন: নাসাব ক্লান্তি, লুগূব অবসাদ।"
          },
          {
            "en": "On al-Baghawi's wording, then, the first is the strain and the second what the strain leaves behind, while at-Tabari has pain in the first and toil in the second. Neither discusses the other's division, and the commentaries read here do not settle it. The words can even stand in for each other. On 50:38, where Allah says that no lughub touched Him in creating the heavens and the earth, at-Tabari relays from Mujahid, and in a report from Ibn 'Abbas (RA), that lughub there means nasab. From Sufyan he relays another sense, sa'ama, being weary of a thing.",
            "bn": "বাগাভীর কথা ধরলে প্রথমটি হলো খাটুনির চাপ, আর দ্বিতীয়টি সেই চাপের পর যা থেকে যায়। তাবারীর কথায় প্রথমটিতে আছে ব্যথা, দ্বিতীয়টিতে কষ্ট। কেউ অন্যের ভাগ নিয়ে আলোচনা করেন না, আর এখানে পড়া তাফসীরগুলো এর মীমাংসাও দেয় না। শব্দ দুটি একে অন্যের জায়গাতেও বসে। ৫০:৩৮ আয়াতে আল্লাহ বলেন, আসমান ও যমীন সৃষ্টিতে কোনো লুগূব তাঁকে স্পর্শ করেনি। সেখানে তাবারী মুজাহিদ থেকে, আর এক বর্ণনায় ইবন আব্বাস (রাঃ) থেকেও জানান, লুগূব মানে নাসাব। আর সুফিয়ান থেকে বর্ণনা করেন আরেকটি অর্থ, সাআমা, অর্থাৎ কোনো কিছুতে বিরক্তি ধরে যাওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Body Nor Spirit",
          "bn": "শরীরেও নয়, রূহেও নয়"
        },
        "p": [
          {
            "en": "If the words overlap, why deny both? Ibn Kathir begins from the overlap: each of the two, he says, is used for tiredness. Then he offers a purpose, and offers it carefully, opening with ka-anna, as if, and closing with Allah knows best. It is as if denying both means that there is no tiredness upon their bodies and none upon their spirits. He does not say which word belongs to which. On his suggestion the repetition is there so that no part of a person is left out.",
            "bn": "শব্দ দুটির অর্থ যদি মিলেই যায়, তবে দুটিকেই অস্বীকার করা কেন? ইবন কাসীর এই মিল থেকেই শুরু করেন। তিনি বলেন, দুটি শব্দই ক্লান্তি বোঝাতে ব্যবহার হয়। তারপর একটি উদ্দেশ্যের কথা বলেন, বেশ সাবধানে। শুরুতে বলেন কাআন্না, অর্থাৎ যেন, আর শেষে বলেন, আল্লাহই ভালো জানেন। যেন দুটিকেই অস্বীকার করার মানে, তাদের শরীরে কোনো ক্লান্তি নেই, রূহেও নেই। কোন শব্দ কোনটির জন্য, তা তিনি বলেন না। তাঁর এ কথা অনুযায়ী পুনরাবৃত্তির কারণ হলো, মানুষের কোনো অংশই যেন বাদ না পড়ে।"
          },
          {
            "en": "As-Sa'di makes the list longer: no tiredness in their bodies, none in the heart or their powers, and none from the abundance of enjoyment. The last item is striking, because in this life pleasure too can wear people out. He reasons that Allah gives their bodies a complete form of life and prepares for them lasting causes of rest, so that neither fatigue nor weariness, neither worry nor grief, touches them. Ma'arif al-Qur'an, whose English renders the second word as boredom, says that no one there will experience the least fatigue or boredom.",
            "bn": "সা'দী তালিকাটি আরও লম্বা করেন: শরীরে ক্লান্তি নেই, মনে বা শক্তিতেও নেই, এমনকি অনেক ভোগ করার কারণেও ক্লান্তি আসে না। শেষ কথাটি চোখে পড়ার মতো, কারণ এ জীবনে আনন্দও মানুষকে ক্লান্ত করে ফেলতে পারে। তাঁর যুক্তি হলো, আল্লাহ তাদের শরীরকে দেন পূর্ণাঙ্গ এক জীবন, আর আরামের উপকরণ তাদের জন্য সবসময় তৈরি রাখেন। তাই ক্লান্তি বা অবসাদ, দুশ্চিন্তা বা দুঃখ কিছুই তাদের ছোঁয় না। মাআরিফুল কুরআনের ইংরেজি অনুবাদে দ্বিতীয় শব্দটির অর্থ একঘেয়েমি। সেখানেও বলা হয়েছে, জান্নাতে কেউ সামান্যতম ক্লান্তি বা একঘেয়েমি টের পাবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Tiredness Elsewhere in the Qur'an",
          "bn": "কুরআনের অন্যখানে ক্লান্তির কথা"
        },
        "p": [
          {
            "en": "The Qur'an uses the first word for tiredness in this life too. In 18:62 Musa (AS) asks for the morning meal and says that they have met nasab on this journey of theirs. In 9:120 nasab is among the things that reach those who go out in the way of Allah, beside thirst and hunger, and the verse says that a righteous deed is written for them by it. So the tiredness that the people of the Garden no longer feel was not always a loss to them. Some of it had been written down in their favour.",
            "bn": "এ জীবনের ক্লান্তির জন্যও কুরআন প্রথম শব্দটি ব্যবহার করে। ১৮:৬২ আয়াতে মূসা (আঃ) সকালের খাবার চান আর বলেন, এই সফরে তাঁরা নাসাবের মুখে পড়েছেন। ৯:১২০ আয়াতে আল্লাহর পথে যারা বের হয়, তাদের উপর যা যা আসে তার মধ্যে পিপাসা ও ক্ষুধার পাশে নাসাবও আছে। আয়াতটি বলে, এর বদলে তাদের জন্য একটি নেক আমল লেখা হয়। তাই জান্নাতবাসীরা যে ক্লান্তি আর টের পায় না, তা তাদের জন্য সবসময় লোকসান ছিল না। তার কিছু তাদের পক্ষেই লেখা হয়ে গিয়েছিল।"
          },
          {
            "en": "In 15:48 the Qur'an says it of the God-fearing in its own voice: no nasab touches them there, and they will not be put out of it. That verse denies one of the words. This one denies both, and here the residents say it themselves, as people who have found it so. The second word stands in 50:38 with the same verb, to touch: wa ma massana min lughub, and no weariness touched Us. That is said of Allah, like whom there is nothing. The people of the Garden are creatures, and they are kept from weariness by His gift.",
            "bn": "১৫:৪৮ আয়াতে মুত্তাকীদের সম্পর্কে কুরআন নিজেই কথাটি বলে: সেখানে কোনো নাসাব তাদের স্পর্শ করে না, আর সেখান থেকে তাদের বের করাও হবে না। ওই আয়াতে একটি শব্দ অস্বীকার করা হয়েছে। এখানে দুটিই, আর বলছে বাসিন্দারা নিজেরা, যারা তা নিজেদের জীবনে পেয়েছে। দ্বিতীয় শব্দটি ৫০:৩৮ আয়াতে একই 'স্পর্শ করা' ক্রিয়ার সঙ্গে এসেছে: ওয়া মা মাসসানা মিন লুগূব, কোনো ক্লান্তি আমাকে স্পর্শ করেনি। সে কথা আল্লাহর সম্পর্কে, যাঁর মতো কিছুই নেই। জান্নাতবাসীরা সৃষ্টি, তাঁর দানেই তারা ক্লান্তি থেকে বেঁচে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A House Promised to Khadija",
          "bn": "খাদীজার জন্য প্রতিশ্রুত ঘর"
        },
        "p": [
          {
            "en": "The commentaries read here quote no nasab hadith on this verse; Ma'arif al-Qur'an says narrations mention the subject. On 15:48 Ibn Kathir cites a general one from the two Sahihs, worded differently. Al-Bukhari (3820) records from Abu Hurayrah (RA) that Gabriel came to the Prophet ﷺ and said: \"O Allah's Messenger (ﷺ)! This is Khadija coming to you with a dish having meat soup (or some food or drink). When she reaches you, greet her on behalf of her Lord (i.e. Allah) and on my behalf, and give her the glad tidings of having a Qasab palace in Paradise wherein there will be neither any noise nor any fatigue (trouble).\"",
            "bn": "এখানে পড়া তাফসীরগুলো এ আয়াতে নাসাব নিয়ে কোনো হাদীস উদ্ধৃত করে না। মাআরিফুল কুরআন শুধু বলে, কিছু বর্ণনায় বিষয়টির উল্লেখ আছে। তবে ১৫:৪৮ আয়াতে ইবন কাসীর দুই সহীহ থেকে একটি হাদীস আনেন, ভিন্ন ভাষ্যে। হাদীসটি সাধারণ, এ আয়াতের সঙ্গে বাঁধা নয়। বুখারী (৩৮২০) আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেন, জিবরীল (আঃ) নবী ﷺ-এর কাছে এসে বললেন: \"হে আল্লাহর রাসূল! এই যে খাদীজা আসছেন, তাঁর সঙ্গে একটি পাত্র, তাতে তরকারি, অথবা খাবার, অথবা পানীয়। তিনি আপনার কাছে পৌঁছালে তাঁকে তাঁর রবের পক্ষ থেকে ও আমার পক্ষ থেকে সালাম দেবেন। আর তাঁকে জান্নাতে কাসাবের একটি ঘরের সুসংবাদ দেবেন, যেখানে কোনো হইচই নেই, কোনো ক্লান্তিও নেই।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "The Arabic has bayt, a house, and ends la sakhaba fihi wa la nasab: no clamour in it and no nasab, the word of our verse. The report itself does not say why these two things were chosen, and no reason is guessed at here. What it does show is the moment. Khadija (RA) was on her way with food for the Prophet ﷺ, in the middle of an ordinary act of care, when the greeting and the good news were sent to her. The promise of a house without fatigue came while there was still something to carry.",
            "bn": "আরবিতে শব্দটি বাইত, অর্থাৎ ঘর। শেষে আছে লা সাখাবা ফীহি ওয়া লা নাসাব: তাতে হইচই নেই, নাসাবও নেই। এটি আমাদের আয়াতেরই শব্দ। কেন এই দুটি জিনিসের কথাই বলা হলো, বর্ণনাটিতে তা নেই, তাই এখানেও কোনো কারণ অনুমান করা হচ্ছে না। তবে সময়টা দেখা যায়। খাদীজা (রাঃ) তখন নবী ﷺ-এর জন্য খাবার নিয়ে আসছিলেন, রোজকার যত্নের একটি কাজের মাঝখানে। ঠিক তখনই তাঁর জন্য সালাম আর সুসংবাদ পাঠানো হলো। ক্লান্তিহীন ঘরের প্রতিশ্রুতি এল এমন সময়ে, যখন হাতে তখনো বয়ে নেওয়ার মতো কিছু ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Labour Ends",
          "bn": "যেখানে খাটুনি ফুরায়"
        },
        "p": [
          {
            "en": "Ibn Kathir ties this rest to the tiredness that came before it. They used to wear themselves out in worship in this world, he writes; when they entered the Garden the obligation fell away from them, and they came into a rest that is lasting and unbroken. As-Sa'di draws a further conclusion: they do not sleep there. The use of sleep is that it removes tiredness and brings rest, and they have no need of that; and it is a lesser death, while the people of the Garden do not die. The reflection on 25:24 meets the same point from the midday rest.",
            "bn": "ইবন কাসীর এই আরামকে জুড়ে দেন আগের ক্লান্তির সঙ্গে। তিনি লেখেন, দুনিয়ায় তারা ইবাদতে নিজেদের খাটিয়ে ক্লান্ত করত। জান্নাতে ঢোকার সঙ্গে সঙ্গে সেই দায়িত্ব তাদের উপর থেকে নেমে গেল, আর তারা পেল এমন আরাম যা চলতেই থাকে, থামে না। সা'দী আরেকটি সিদ্ধান্ত টানেন: তারা সেখানে ঘুমায় না। ঘুমের কাজ ক্লান্তি দূর করা আর আরাম দেওয়া, তাদের তা লাগে না। তাছাড়া ঘুম হলো ছোট মৃত্যু, আর জান্নাতবাসীরা মরে না। দুপুরের বিশ্রামের প্রসঙ্গে একই কথা এসেছে ২৫:২৪ আয়াতের ভাবনায়।"
          },
          {
            "en": "For now the tiredness is real, and nothing in the verse asks anyone to deny it. It gives a tired person somewhere to look. Two habits can follow. When good work leaves you worn out, a night beside a sick child, an early prayer, a day of honest labour, tell yourself that this weariness has an end and the home it is spent for does not. And when something good reaches you, say where it came from before you say what you did for it, as they do in this verse: min fadlihi, out of His bounty.",
            "bn": "আপাতত ক্লান্তিটা সত্যি, আর আয়াতের কোথাও তা অস্বীকার করতে বলা হয়নি। ক্লান্ত মানুষকে এ আয়াত তাকানোর একটা জায়গা দেয়। এখান থেকে দুটি অভ্যাস গড়া যায়। অসুস্থ সন্তানের পাশে জেগে থাকা রাত, ভোরের নামায, সৎ পরিশ্রমের দিন, এমন কোনো ভালো কাজে শরীর ভেঙে এলে নিজেকে বলুন: এ ক্লান্তির শেষ আছে, কিন্তু যে ঘরের আশায় এই খাটুনি, তার শেষ নেই। আর ভালো কিছু হাতে এলে নিজে কী করেছেন তা বলার আগে বলুন তা কোথা থেকে এসেছে। এ আয়াতে তারা যেমন বলে: মিন ফাদলিহি, তাঁর অনুগ্রহে।"
          }
        ]
      }
    ]
  },
  "35:36": {
    "sections": [
      {
        "h": {
          "en": "Facing the Heirs of the Book",
          "bn": "কিতাবের ওয়ারিসদের মুখোমুখি"
        },
        "p": [
          {
            "en": "Wa-lladhina kafaru lahum naru jahannam: and those who disbelieve, for them is the fire of Hell. The verse comes straight after the people of the Garden have finished speaking. Ibn Kathir marks the turn: having told of the happy, Allah begins to tell where the wretched end. To what does the opening 'and' join it? Ar-Razi reaches back to 35:29, those who recite the Book of Allah. Ibn 'Ashur joins it to 35:33, the gardens of lasting residence.",
            "bn": "ওয়াল্লাযীনা কাফারূ লাহুম নারু জাহান্নাম: আর যারা কুফরি করেছে, তাদের জন্য জাহান্নামের আগুন। আয়াতটি আসে জান্নাতবাসীদের কথা শেষ হওয়ার ঠিক পরেই। মোড়টা ধরিয়ে দেন ইবন কাসীর: সৌভাগ্যবানদের কথা বলার পর আল্লাহ জানাতে শুরু করলেন হতভাগাদের শেষ কোথায়। শুরুর 'আর' একে কিসের সঙ্গে জোড়ে? রাযী ফিরে যান ৩৫:২৯ আয়াতে, যারা আল্লাহর কিতাব তিলাওয়াত করে তাদের কাছে। ইবন আশূর জোড়েন ৩৫:৩৩ আয়াতের সঙ্গে, যেখানে স্থায়ী বসবাসের বাগানের কথা।"
          },
          {
            "en": "That placing matters for a dispute in this surah. 35:32 divides the heirs of the Book into one who wrongs himself, one who keeps to the middle and one who races ahead, and the commentators differ over whether all three enter the Garden. The reflection there sets out the sides. For Ibn 'Ashur, setting the disbelievers opposite the three adds to our certainty that they are kinds of believers. Ibn 'Atiyya says it supports those who place all three in the Garden, and Abu Hayyan says it points to that. We report their argument and choose no side.",
            "bn": "এ সূরার ভেতরের একটা মতভেদে আয়াতটির এই অবস্থান কাজে লাগে। ৩৫:৩২ আয়াত কিতাবের ওয়ারিসদের ভাগ করেছে তিন দলে: নিজের উপর জুলুমকারী, মাঝামাঝি পথের মানুষ আর নেক কাজে এগিয়ে থাকা মানুষ। তিন দলই জান্নাতে যাবে কি না, তা নিয়ে তাফসীরকারেরা একমত নন। পক্ষগুলো সাজানো আছে ওই আয়াতের আলোচনায়। ইবন আশূরের মতে, ওই তিন দলের বিপরীতে কাফিরদের কথা আসায় আমাদের এই বিশ্বাস আরও পোক্ত হয় যে তিনটিই মুমিনদের দল। ইবন আতিয়্যা বলেন, যাঁরা তিন দলকেই জান্নাতে রাখেন, এতে তাঁদের মত জোর পায়। আবু হাইয়ান বলেন, আয়াতটি সেদিকেই ইঙ্গিত করে। আমরা তাঁদের যুক্তিটা শুধু জানালাম, কোনো পক্ষ নিলাম না।"
          }
        ]
      },
      {
        "h": {
          "en": "Why It Says For Them",
          "bn": "'তাদের জন্য' বলা কেন"
        },
        "p": [
          {
            "en": "Who are they? At-Tabari says: those who disbelieved in Allah and His Messenger, and they stay in that fire always, with no share in the Garden or its delight. As-Sa'di describes what they did: they denied the signs their messengers brought them and rejected the meeting with their Lord. Al-Biqa'i hears the sense of covering in the verb: they veiled the suns of the signs to which their own minds had pointed. The verse describes those who disbelieved and their recompense in the next life. It licenses nothing against any living person or community, and it marks nobody now alive as belonging to the Fire.",
            "bn": "তারা কারা? তাবারী বলেন, যারা আল্লাহ ও তাঁর রাসূলকে অস্বীকার করেছে। তারা সে আগুনে সব সময় থাকবে, জান্নাত ও তার নিয়ামতে তাদের কোনো ভাগ নেই। সা'দী বলেন তারা কী করেছিল: রাসূলগণ যে নিদর্শন এনেছিলেন তা তারা অস্বীকার করেছে, রবের সঙ্গে সাক্ষাৎ হবে এ কথাও মানেনি। বিকাঈ ক্রিয়াটির ভেতরে ঢেকে রাখার অর্থ শোনেন: নিদর্শনের যে সূর্যগুলোর দিকে তাদের নিজেদের বুদ্ধিই পথ দেখিয়েছিল, সেগুলো তারা ঢেকে দিয়েছে। যারা কুফরি করেছে, আখিরাতে তাদের প্রতিফল কী, আয়াতটি শুধু তারই বর্ণনা দেয়। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। এখন বেঁচে আছে এমন কাউকে এটি জাহান্নামের লোক বলে চিহ্নিতও করে না।"
          },
          {
            "en": "Ibn 'Ashur stops on lahum, for them. He calls its lam the lam of entitlement: it shows that this fire was made ready as the recompense of their deeds, and he cites 2:24 and 3:131, where the Fire is said to be prepared for the disbelievers. From this he reasons about believers who may be punished for their sins: either theirs is a different fire, or this fire was prepared for the disbelievers, and such believers are brought into it for evil deeds of a kind that belongs to disbelievers. That is his own inference; the verse does not say it.",
            "bn": "ইবন আশূর থামেন লাহুম, অর্থাৎ 'তাদের জন্য' শব্দে। এর লাম হরফটিকে তিনি বলেন প্রাপ্য বোঝানোর লাম। এতে বোঝা যায়, আগুনটি তৈরি রাখা হয়েছে তাদের কাজের প্রতিফল হিসেবে। তিনি আনেন ২:২৪ ও ৩:১৩১ আয়াত, যেখানে বলা হয়েছে আগুন প্রস্তুত রাখা হয়েছে কাফিরদের জন্য। এখান থেকে তিনি সেই মুমিনদের কথা ভাবেন, গুনাহের জন্য যাদের শাস্তি হতে পারে: হয় তাদের আগুন আলাদা, নয়তো এ আগুন কাফিরদের জন্যই তৈরি, আর তাদের সেখানে ঢোকানো হয় এমন মন্দ কাজের জন্য, যা আসলে কাফিরদেরই কাজ। এটি তাঁর নিজের অনুমান, আয়াতে এ কথা বলা নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Decree That Does Not Come",
          "bn": "যে ফয়সালা আসে না"
        },
        "p": [
          {
            "en": "La yuqda 'alayhim fa-yamutu: it is not decreed for them, so that they might die. Al-Baghawi offers two senses. They are not destroyed; the same phrase stands in 28:15, where a blow from Musa (AS), not meant to kill, ended a man's life. Or, as it is also said, death is not decreed for them, as in the plea of 43:77. Abu as-Su'ud and al-Baydawi write that no second death is decreed. Tantawi explains: they died once already, when their terms in the world ran out.",
            "bn": "লা ইউকদা আলাইহিম ফাইয়ামূতূ: তাদের ব্যাপারে এমন ফয়সালা হবে না যে তারা মরে যাবে। বাগাভী দুটি অর্থ দেন। এক, তাদের শেষ করে দেওয়া হবে না। একই শব্দবন্ধ আছে ২৮:১৫ আয়াতে, যেখানে মূসা (আঃ)-এর একটি ঘুষিতে এক লোকের প্রাণ যায়, যদিও মেরে ফেলার ইচ্ছা তাঁর ছিল না। দুই, আরেকটি কথাও বলা হয়েছে: তাদের জন্য মৃত্যুর ফয়সালা হবে না, যেমন ৪৩:৭৭ আয়াতের আবেদনে। আবুস সুঊদ ও বায়যাবী লেখেন, দ্বিতীয় কোনো মৃত্যুর ফয়সালা হবে না। তানতাবী বুঝিয়ে বলেন, দুনিয়ায় মেয়াদ ফুরালে তারা একবার তো মরেছেই।"
          },
          {
            "en": "Ibn 'Ashur keeps both senses open. Qada', he says, is in its first meaning a judgement, so the words may mean that Allah does not ordain their death. The verb is also used for causing death, and then what is denied is the real death, at which feeling stops. On fa-yamutu, so that they die, al-Alusi reasons: there is no ruling of death, so how could there be a dying?",
            "bn": "ইবন আশূর দুটি অর্থই খোলা রাখেন। তিনি বলেন, কাদা শব্দের আসল অর্থ হুকুম বা রায়। তাই কথাটির মানে হতে পারে, আল্লাহ তাদের মৃত্যু নির্ধারণ করেন না। আবার ক্রিয়াটি মৃত্যু ঘটানো অর্থেও চলে। তখন যা নাকচ হচ্ছে তা হলো আসল মৃত্যু, যাতে অনুভূতি থেমে যায়। ফাইয়ামূতূ, অর্থাৎ 'যাতে তারা মরে', কথাটিতে আলূসীর যুক্তি: মৃত্যুর হুকুমই যখন নেই, তখন মরা হবে কী করে?"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Here Praises Dying",
          "bn": "মৃত্যুর গুণগান এখানে নেই"
        },
        "p": [
          {
            "en": "Why say that they do not die? Several commentators answer that death would have brought them rest. At-Tabari relays it, through Qatada, from Abu as-Sawda', who calls the people of the Fire masakin, poor wretches, which we hear as a word of pity. Ibn Kathir says that in that state they see their own death as a rest, but there is no way to it. He sets 20:74 and 43:77 beside the verse. He cites the opening, and at-Tabari more, of a hadith of Abu Sa'id (RA) in Muslim (185), on the Fire's own people and on others who are brought out of it. The reflection on 20:74 quotes it.",
            "bn": "তারা মরবে না, এ কথা বলা কেন? কয়েকজন তাফসীরকারের জবাব, মরতে পারলে তারা আরাম পেত। তাবারী কথাটা কাতাদার মাধ্যমে আবুস সাওদা থেকে বর্ণনা করেন। তিনি জাহান্নামবাসীদের বলেন মাসাকীন, বেচারা, আমাদের কানে শব্দটিতে মায়া আছে। ইবন কাসীর বলেন, সে অবস্থায় তারা নিজেদের মৃত্যুকে আরাম মনে করবে, কিন্তু তার কোনো পথ নেই। পাশে তিনি রাখেন ২০:৭৪ ও ৪৩:৭৭ আয়াত। আবু সাঈদ (রাঃ)-এর একটি হাদীস মুসলিম সংকলন করেছেন (১৮৫)। ইবন কাসীর তার শুরুটুকু আনেন, তাবারী আনেন আরও বেশি। তাতে আছে জাহান্নামের আসল বাসিন্দাদের কথা, আর অন্যদের কথা, যাদের সেখান থেকে বের করে আনা হবে। হাদীসটির ভাষা আছে ২০:৭৪ আয়াতের আলোচনায়।"
          },
          {
            "en": "All of that is said of the Fire and its people in the next life. None of it is said of anyone in pain in this world. When a commentator calls death a rest, he is explaining what these words deny; he is not offering death to the living, and neither does this article. If this is hard for you to read today, you can stop here and talk to someone you trust. The end of the section 'Hardship Here Can Open' is written for you.",
            "bn": "এসব কথাই আখিরাতের জাহান্নাম আর তার বাসিন্দাদের নিয়ে। এ দুনিয়ায় কষ্টে থাকা কোনো মানুষকে নিয়ে এর একটিও বলা হয়নি। কোনো তাফসীরকার যখন মৃত্যুকে আরাম বলেন, তিনি শুধু বোঝান এ কথায় কী নাকচ করা হয়েছে। জীবিত কাউকে তিনি মৃত্যুর দিকে ডাকেন না, এ লেখাও ডাকে না। আজ যদি এসব পড়তে আপনার কষ্ট হয়, এখানেই থামতে পারেন, বিশ্বাস করেন এমন কারও সঙ্গে কথা বলতে পারেন। 'এখানকার কষ্টে পথ খোলে' অংশের শেষ কথাগুলো আপনার জন্যই লেখা।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Ended Nor Slackened",
          "bn": "থামাও নেই, ঢিলেও নেই"
        },
        "p": [
          {
            "en": "Wa-la yukhaffafu 'anhum min 'adhabiha: nor is any of its torment lightened for them. Ar-Razi admires the order of the two denials. A punishment might stop, or it might slacken. The verse first says that it does not stop, not even by the strongest of causes, which is death, and then that it does not slacken. As-Sa'di says its severity continues upon them at every moment. At-Tabari ties the clauses together more closely: it is not lightened by their being made to die, for that would have lightened it.",
            "bn": "ওয়ালা ইউখাফফাফু আনহুম মিন আযাবিহা: এর আযাবের কিছুই তাদের থেকে হালকা করা হবে না। দুটি না-এর ক্রম রাযীর ভালো লাগে। শাস্তি থেমে যেতে পারে, আবার ঢিলেও হতে পারে। আয়াত আগে জানায়, এ শাস্তি থামে না, থামার সবচেয়ে জোরালো কারণ যে মৃত্যু, তা দিয়েও না। তারপর জানায়, তা ঢিলেও হয় না। সা'দী বলেন, এর তীব্রতা প্রতিটি মুহূর্তে তাদের উপর চলতে থাকে। তাবারী বাক্য দুটিকে আরও কাছাকাছি বাঁধেন: মৃত্যু দিয়ে তাদের আযাব হালকা করা হবে না, কারণ মৃত্যু হলে তা হালকা হয়ে যেত।"
          },
          {
            "en": "The words la yukhaffafu 'anhum, it is not lightened for them, stand in five verses: 2:86, 2:162, 3:88, 16:85 and here. Only in our verse are they followed by min 'adhabiha, of its torment. The count is this article's own. Al-Biqa'i remarks on the addition, saying that it drives the denial deeper. Ibn 'Ashur looks at the small pronoun in it. 'Its' goes back to Jahannam, he says, so that it takes in what is reported of punishment by fire and also by zamharir, which is extreme cold.",
            "bn": "লা ইউখাফফাফু আনহুম, 'তাদের থেকে হালকা করা হবে না', কথাটি আছে পাঁচটি আয়াতে: ২:৮৬, ২:১৬২, ৩:৮৮, ১৬:৮৫ আর এই আয়াতে। এর পরে মিন আযাবিহা, 'এর আযাবের কিছুই', এসেছে শুধু এখানে। গোনাটা এ লেখার নিজের। বাড়তি এই অংশটুকু বিকাঈর চোখে পড়ে। তিনি বলেন, এতে না বলাটা আরও গভীরে পৌঁছায়। ইবন আশূর তাকান এর ভেতরের ছোট্ট সর্বনামের দিকে। তাঁর মতে 'এর' বলতে জাহান্নাম বোঝানো হয়েছে। ফলে আগুনের শাস্তি নিয়ে যা বর্ণিত হয়েছে তা যেমন এতে আসে, তেমনি আসে যামহারীরের, মানে প্রচণ্ড ঠান্ডার শাস্তিও।"
          }
        ]
      },
      {
        "h": {
          "en": "But Does It Not Subside?",
          "bn": "কিন্তু আগুন তো স্তিমিত হয়?"
        },
        "p": [
          {
            "en": "At-Tabari lets a questioner speak. How can it be said that nothing is lightened, when 17:97 says that each time it subsides, We increase them in blazing fire? His answer is brief: this kind of torment is not lightened for them. Ibn 'Atiyya gives the same answer with a reason. The kind is not lightened, he says, while within the kind there is room for the fire to sink or to be made to blaze. What subsiding means there is told in the reflection on 17:97.",
            "bn": "তাবারী একজন প্রশ্নকারীকে কথা বলতে দেন। কিছুই হালকা করা হবে না, এ কথা কীভাবে বলা যায়, যখন ১৭:৯৭ আয়াতে আছে, যতবার আগুন স্তিমিত হবে, ততবার তাদের জন্য তা আরও জ্বালিয়ে দেওয়া হবে? তাঁর জবাব ছোট: এই ধরনের আযাব তাদের থেকে হালকা করা হবে না। ইবন আতিয়্যা একই জবাব দেন কারণসহ। হালকা হয় না আযাবের ধরনটা, আর সে ধরনের ভেতরে আগুনের স্তিমিত হওয়া বা জ্বলে ওঠা দুটোরই জায়গা আছে। স্তিমিত হওয়া বলতে কী বোঝায়, তা আছে ১৭:৯৭ আয়াতের আলোচনায়।"
          },
          {
            "en": "Al-Alusi adds that what is meant is the lasting of the punishment, so the verse does not clash with reports of punishment by cold. Ar-Razi notices something the verse leaves out. About the punished, it is content to say that their torment does not decrease; it does not say, We increase it. About the rewarded, increase was mentioned: He gives them more from His bounty. He gives no reference; in this surah those words are in 35:30. His remark is about this verse; 17:97 and 78:30 do speak of an increase in punishment.",
            "bn": "আলূসী যোগ করেন, এখানে উদ্দেশ্য আযাবের স্থায়িত্ব। তাই ঠান্ডা দিয়ে শাস্তির যে বর্ণনা আছে, তার সঙ্গে এ আয়াতের বিরোধ নেই। আয়াতে যা বলা হয়নি, রাযী তা খেয়াল করেন। শাস্তি পাওয়া মানুষদের বেলায় এটুকু বলেই থামা হয়েছে যে তাদের আযাব কমবে না, 'আমি তা বাড়িয়ে দিই' বলা হয়নি। অথচ পুরস্কার পাওয়া মানুষদের বেলায় বাড়ানোর কথা এসেছে: তিনি নিজ অনুগ্রহে তাদের আরও দেন। কোন আয়াতের কথা, তা তিনি বলেননি, তবে এ সূরায় কথাটি আছে ৩৫:৩০ আয়াতে। তাঁর মন্তব্য শুধু এ আয়াত নিয়ে; ১৭:৯৭ ও ৭৮:৩০ আয়াতে আযাব বাড়ানোর কথা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hardship Here Can Open",
          "bn": "এখানকার কষ্টে পথ খোলে"
        },
        "p": [
          {
            "en": "Two commentators set the verse against the life we know. Ar-Razi says that a torment in this world, if it goes on long enough, kills; and if it does not kill, the body grows used to it and stops feeling it. The punishment of the next life does neither: it stays severe at every time. Al-Biqa'i turns to the second clause. The hardships of this world open up, he writes, even when their time is long, and so Allah says of that other punishment that it is not lightened.",
            "bn": "দুজন তাফসীরকার আয়াতটি বোঝান আমাদের চেনা জীবনের পাশে রেখে। রাযী বলেন, দুনিয়ার শাস্তি অনেক দিন চললে মানুষকে মেরে ফেলে। আর মেরে না ফেললে শরীর তাতে অভ্যস্ত হয়ে যায়, তখন আর টের পায় না। আখিরাতের শাস্তিতে এর কোনোটিই হয় না, সব সময় তা কঠিনই থাকে। বিকাঈ তাকান দ্বিতীয় কথাটির দিকে। তিনি লেখেন, দুনিয়ার বিপদ যত লম্বাই হোক, একসময় তা কেটে যায়। তাই আল্লাহ ওই শাস্তির ব্যাপারে জানিয়ে দিলেন, তা হালকা করা হবে না।"
          },
          {
            "en": "Ar-Razi is drawing a contrast, not measuring anyone's illness. Many who live with long pain know that it does not always grow dull, and nothing here calls their pain small. Nor does anything here liken it to that punishment, or make it a sign of Allah's anger. The verse speaks of the next life and gives no reason why anyone is ill, poor or grieving. What follows is our own reflection. Each easing here is a gift: an hour of sleep, a medicine that works, a friend who stays. It is right to look for such relief, and to ask others for it.",
            "bn": "রাযী এখানে দুই জীবনের তফাত দেখাচ্ছেন, কারও অসুখ মাপছেন না। দীর্ঘদিন ব্যথা নিয়ে বাঁচা অনেকেই জানেন, ব্যথা সব সময় ভোঁতা হয়ে আসে না। এখানে কেউ তাঁদের ব্যথাকে ছোট বলছে না। সে ব্যথাকে ওই শাস্তির সঙ্গে তুলনাও করা হচ্ছে না, আল্লাহর রাগের চিহ্নও বলা হচ্ছে না। আয়াতটি আখিরাতের কথা বলে; কেউ কেন অসুস্থ, গরিব বা শোকে কাতর, তার কারণ এতে নেই। এর পরের কথাটা আমাদের নিজেদের ভাবনা। এখানকার প্রতিটি স্বস্তি একেকটা উপহার: এক ঘণ্টার ঘুম, কাজে লাগা একটা ওষুধ, পাশে থেকে যাওয়া এক বন্ধু। এমন স্বস্তি খোঁজা ঠিক কাজ, অন্যের কাছে চাওয়াও।"
          },
          {
            "en": "If thoughts of ending your life come to you, please do not stay alone with them. This verse is not about you, and having such thoughts is no verdict on you or on your faith. Tell someone you trust now, in plain words. Contact a doctor, your local emergency service or a helpline, and ask someone to stay with you until you feel safe. You deserve that care. Pain this heavy can ease, even when that is hard to believe. Allah's mercy embraces all things (7:156), and there is room in it for you.",
            "bn": "নিজের জীবন শেষ করার চিন্তা যদি আপনার মনে আসে, দয়া করে তা নিয়ে একা থাকবেন না। এ আয়াত আপনাকে নিয়ে নয়, আর এমন চিন্তা আসা আপনার বা আপনার ঈমানের ব্যাপারে কোনো রায়ও নয়। বিশ্বাস করেন এমন কাউকে এখনই জানান, সোজা কথায় বলুন। ডাক্তার, আপনার এলাকার জরুরি সেবা বা কোনো হেল্পলাইনে যোগাযোগ করুন। নিরাপদ বোধ না করা পর্যন্ত কাউকে আপনার পাশে থাকতে বলুন। এ যত্ন আপনার প্রাপ্য। এখন বিশ্বাস করা কঠিন লাগলেও এত ভারী কষ্টও হালকা হতে পারে। আল্লাহর রহমত সবকিছুকে ঘিরে আছে (৭:১৫৬), সেখানে আপনার জন্যও জায়গা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Deep in Denial, or Ungrateful",
          "bn": "ঘোর অস্বীকারকারী, না অকৃতজ্ঞ"
        },
        "p": [
          {
            "en": "Kadhalika najzi kulla kafur: thus do We recompense every kafur. What does the last word mean? At-Tabari says everyone who stubbornly denies the favours of his Lord, and as-Sam'ani says ungrateful for the favour. Al-Qurtubi says a disbeliever in Allah and His Messenger; Ibn Kathir, everyone who disbelieved in his Lord and denied the truth. Al-Baydawi and Abu as-Su'ud leave room for both: a person who goes to extremes in disbelief, or in ingratitude. Ibn 'Ashur says the word is for intense disbelief and means the idolater. The same word is weighed in the reflection on 34:17.",
            "bn": "কাযালিকা নাজযী কুল্লা কাফূর: এভাবেই আমি প্রত্যেক কাফূরকে প্রতিফল দিই। শেষ শব্দটির মানে কী? তাবারী বলেন, যে জেদ করে নিজের রবের নিয়ামত অস্বীকার করে। সামআনী বলেন, নিয়ামতের প্রতি অকৃতজ্ঞ। কুরতুবীর কাছে সে আল্লাহ ও তাঁর রাসূলকে অস্বীকারকারী। ইবন কাসীরের কাছে, যে-ই তার রবকে অস্বীকার করেছে আর সত্যকে মিথ্যা বলেছে। বায়যাবী ও আবুস সুঊদ দুটোরই জায়গা রাখেন: কুফরিতে সীমা ছাড়ানো মানুষ, অথবা অকৃতজ্ঞতায়। ইবন আশূর বলেন, শব্দটি তীব্র কুফরি বোঝায়, আর উদ্দেশ্য মুশরিক। শব্দটি নিয়ে আরও কথা আছে ৩৪:১৭ আয়াতের আলোচনায়।"
          },
          {
            "en": "Abu 'Amr recited the verb as yujza, so that every kafur is recompensed; the others recited najzi, We recompense. As-Samarqandi says the two come back to one meaning. Al-Biqa'i meets a thought someone might have, that this was only for those who disbelieved in the Prophet's ﷺ own time, and finds the answer in kadhalika, thus. One more thing can be heard in the surah itself, and the observation is ours. Two verses earlier, in 35:34, and before that in 35:30, Allah is called Shakur, Appreciative. Opposite a Lord who appreciates what His servants do, the surah sets the kafur, whichever sense the word is given.",
            "bn": "আবু আমর ক্রিয়াটি পড়েছেন ইউজযা, অর্থাৎ প্রত্যেক কাফূরকে প্রতিফল দেওয়া হয়। বাকিরা পড়েছেন নাজযী, আমি প্রতিফল দিই। সামারকান্দী বলেন, দুটি কিরাআত একই অর্থে গিয়ে মেলে। কেউ ভাবতে পারে, এ শাস্তি শুধু নবী ﷺ-এর যুগের অস্বীকারকারীদের জন্য। বিকাঈ সে ভাবনার জবাব পান কাযালিকা, 'এভাবেই', শব্দে। সূরার ভেতরে আরও একটা জিনিস শোনা যায়, এ পর্যবেক্ষণ আমাদের নিজেদের। দুই আয়াত আগে, ৩৫:৩৪-এ, আর তারও আগে ৩৫:৩০-এ আল্লাহর নাম এসেছে শাকূর, যিনি আমলের কদর করেন। যে রব বান্দার কাজের কদর করেন, তাঁর বিপরীতে এখানে এসেছে কাফূর, শব্দটির যে অর্থই ধরা হোক।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Word to Pin",
          "bn": "কারও গায়ে সাঁটার শব্দ নয়"
        },
        "p": [
          {
            "en": "What was said at the start comes closer to home here. The verb is We recompense, and that work belongs to Allah alone. Kafur is not a word for us to pin on a neighbour, on a relative who does not pray, or on someone who has died. If you have lost someone, however they died, and are afraid for them, this verse does not name them, and no reader can speak for their end. Allah knows what was in them, and He does not wrong anyone by the weight of an atom (4:40).",
            "bn": "শুরুতে বলা কথাটা এখানে আমাদের আরও কাছে আসে। ক্রিয়াটি হলো 'আমি প্রতিফল দিই', আর সে কাজ একমাত্র আল্লাহর। কোনো প্রতিবেশী, নামায না পড়া কোনো আত্মীয় বা কোনো মৃত মানুষের গায়ে কাফূর শব্দটি সেঁটে দেওয়া আমাদের কাজ নয়। আপনি যদি কাউকে হারিয়ে থাকেন, তার মৃত্যু যেভাবেই হয়ে থাকুক, আর তার জন্য ভয়ে থাকেন, জেনে রাখুন, এ আয়াতে তার নাম নেই। তার শেষ নিয়ে কোনো পাঠক কিছু বলতে পারে না। তার ভেতরে কী ছিল আল্লাহ জানেন, আর তিনি কারও উপর অণু পরিমাণ জুলুমও করেন না (৪:৪০)।"
          },
          {
            "en": "In the next verse, 35:37, the people of the Fire beg to be brought out so that they can do good. The reader still has what they ask for. 39:53 tells those who have wronged themselves not to despair of Allah's mercy. Gratitude, the opposite of one sense of kafur, can begin very small. In a general narration in Muslim (2734), Allah is pleased with a servant who praises Him over food and drink; the reflection on 36:34 tells more. So tonight, name one favour aloud, say al-hamdu lillah for it, and turn back to Him over one thing you already know needs changing.",
            "bn": "পরের আয়াত ৩৫:৩৭-এ জাহান্নামবাসীরা মিনতি করে, তাদের যেন বের করে আনা হয়, তারা ভালো কাজ করবে। তারা যা চাইছে, পাঠকের হাতে তা এখনো আছে। যারা নিজেদের উপর জুলুম করেছে, ৩৯:৫৩ আয়াত তাদের বলে আল্লাহর রহমত থেকে নিরাশ না হতে। কাফূর শব্দের এক অর্থের উল্টো হলো শুকরিয়া, আর তা খুব ছোট করেই শুরু করা যায়। মুসলিমের একটি সাধারণ হাদীসে (২৭৩৪) আছে, যে বান্দা খাবার ও পানীয়ের জন্য আল্লাহর প্রশংসা করে, তার উপর তিনি খুশি হন। আরও কথা আছে ৩৬:৩৪ আয়াতের আলোচনায়। তাই আজ রাতে একটা নিয়ামতের নাম মুখে আনুন, তার জন্য আলহামদুলিল্লাহ বলুন, আর যে একটা জিনিস বদলানো দরকার বলে আপনি জানেনই, তা নিয়ে তাঁর দিকে ফিরুন।"
          }
        ]
      }
    ]
  },
  "35:37": {
    "sections": [
      {
        "h": {
          "en": "A Cry Raised for Rescue",
          "bn": "উদ্ধারের জন্য আর্তনাদ"
        },
        "p": [
          {
            "en": "The preceding verse has set the scene: for those who disbelieve there is the fire of Jahannam, where death is not decreed for them and the punishment is not lightened. Then comes wa-hum yastarikhuna fiha: and they cry out in it. At-Tabari explains the verb as a form built on surakh, a scream, whose t turned into an emphatic t because that sound is made close to the s before it.",
            "bn": "আগের আয়াতই দৃশ্যটা সাজিয়ে দিয়েছে। যারা কুফরি করে, তাদের জন্য জাহান্নামের আগুন। সেখানে তাদের মৃত্যুর ফয়সালা হবে না, শাস্তিও হালকা হবে না। এরপর আসে ওয়া হুম ইয়াসতারিখূনা ফীহা: আর তারা সেখানে চিৎকার করবে। তাবারী বলেন, ক্রিয়াটি গড়ে উঠেছে সুরাখ, অর্থাৎ চিৎকার শব্দ থেকে। এর গঠনের ‘ত’ বদলে ভারী ‘ত্ব’ হয়েছে, কারণ ‘ত্ব’-এর উচ্চারণস্থান আগের ‘স্বাদ’-এর কাছাকাছি।"
          },
          {
            "en": "Al-Qurtubi gives the sense: they call for rescue in the Fire at the top of their voices; the sarikh is the one who cries for help and the musrikh the one who answers. Al-Baghawi and as-Sa'di say much the same. The cry has words, rabbana akhrijna, our Lord, bring us out, and al-Qurtubi and the Muyassar spell out where to: out of Jahannam and back to the world. They are not asking for the heat to ease. They are asking for a second life on earth.",
            "bn": "কুরতুবী অর্থটা খুলে বলেন: আগুনের ভেতরে তারা গলা ফাটিয়ে উদ্ধারের জন্য ডাকবে। যে সাহায্যের জন্য চিৎকার করে সে সারিখ, আর যে সেই ডাকে সাড়া দেয় সে মুসরিখ। বাগাভী আর সা'দীও প্রায় একই কথা বলেন। চিৎকারের ভাষাও আছে: রব্বানা আখরিজনা, হে আমাদের রব, আমাদের বের করে দিন। কোথায় যেতে চায়, কুরতুবী আর মুয়াসসার তা স্পষ্ট করে দেন: জাহান্নাম থেকে বের হয়ে আবার দুনিয়ায়। আগুনের তাপ একটু কমুক, এ তাদের চাওয়া নয়। তারা চায় পৃথিবীতে আরেকটা জীবন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Promise Made Too Late",
          "bn": "সময় পেরিয়ে যাওয়া প্রতিশ্রুতি"
        },
        "p": [
          {
            "en": "Na'mal salihan ghayra alladhi kunna na'mal: we will do righteousness, other than what we used to do. At-Tabari glosses it: we will act in obedience to You, not in the disobedience we committed before. Al-Qurtubi reports from Ibn Abbas that the good they promise is to say la ilaha illa Allah, and reads what they used to do as shirk: we will believe instead of disbelieving and obey instead of disobeying. The Muyassar says the same: we will believe in place of disbelief.",
            "bn": "না‘মাল সালিহান গাইরাল্লাযী কুন্না না‘মাল: আমরা সৎকাজ করব, আগে যা করতাম তা নয়। তাবারীর ব্যাখ্যায়: আমরা আপনার আনুগত্যের কাজ করব, আগে যে নাফরমানি করতাম তা নয়। কুরতুবী ইবন আব্বাস (রাঃ)-এর বরাতে বলেন, তাদের প্রতিশ্রুত সৎকাজ হলো লা ইলাহা ইল্লাল্লাহ বলা। আর ‘আগে যা করতাম’ বলতে তিনি বোঝেন শিরক। অর্থাৎ কুফরের বদলে ঈমান আনব, নাফরমানির বদলে আনুগত্য করব। মুয়াসসারও একই কথা বলে: আমরা কুফরের জায়গায় ঈমান আনব।"
          },
          {
            "en": "As-Sa'di notices what the plea concedes: they confessed their sin and recognised that Allah had been just with them, but they asked for the return outside its time. Ibn Kathir looks at the other side. The Lord knows that if He returned them they would go back to what they were forbidden, and that they are lying, in the wording of 6:28. So He does not answer them, and Ibn Kathir sets beside this verse 40:11 and 40:12, where the same people ask whether there is any way out.",
            "bn": "এই কাকুতির ভেতরে তারা কী মেনে নিচ্ছে, সা'দী সেদিকে চোখ ফেরান। তারা নিজেদের গুনাহ স্বীকার করেছে, আর বুঝেছে যে আল্লাহ তাদের সঙ্গে ইনসাফই করেছেন। কিন্তু ফিরে যাওয়ার আবদার করেছে অসময়ে। ইবন কাসীর দেখেন অন্য দিকটা। রব জানেন, ফিরিয়ে দিলে তারা আবার সেই কাজেই ফিরবে যা থেকে তাদের নিষেধ করা হয়েছিল, আর তারা মিথ্যাবাদী। কথাটা ৬:২৮ আয়াতের ভাষায়। তাই তিনি তাদের ডাকে সাড়া দেন না। ইবন কাসীর এর পাশে রাখেন ৪০:১১ ও ৪০:১২ আয়াত, যেখানে এরাই জিজ্ঞেস করে, বের হওয়ার কোনো পথ আছে কি?"
          }
        ]
      },
      {
        "h": {
          "en": "Did We Not Give You Years",
          "bn": "আমি কি তোমাদের আয়ু দিইনি"
        },
        "p": [
          {
            "en": "The reply opens a-wa-lam nu'ammirkum: did We not give you life long enough? Al-Qurtubi notes that this answers their plea, with the words it will be said to them left unspoken. Ma yatadhakkaru fihi man tadhakkar: long enough for whoever would take heed to take heed in it. Ibn Kathir paraphrases: did you not live lifetimes in the world in which, had you been people who profit from the truth, you would have profited from it?",
            "bn": "জবাব শুরু হয় আওয়া লাম নু‘আম্মিরকুম দিয়ে: আমি কি তোমাদের যথেষ্ট আয়ু দিইনি? কুরতুবী বলেন, এটা তাদের কাকুতির জবাব, তবে ‘তাদের বলা হবে’ কথাটা উহ্য। মা ইয়াতাযাক্কারু ফীহি মান তাযাক্কার: এতটা আয়ু, যার ভেতরে কেউ উপদেশ নিতে চাইলে নিতে পারত। ইবন কাসীরের ভাষায়: তোমরা কি দুনিয়ায় এতটা কাল বেঁচে থাকোনি যে, সত্য থেকে লাভ নেওয়ার মানুষ হলে ওই সময়েই লাভ নিতে পারতে?"
          },
          {
            "en": "As-Sa'di turns the question into an account of what was given. We let you enjoy the world, poured provision on you, lengthened your lives, sent you sign after sign, brought you the warnings, and tried you with good times and hard ones so that you would turn back to Us. No warning worked on you. We held back the punishment until your terms were complete and you left the abode where change was possible. And now you ask to return? Far from it, he writes: the time has passed.",
            "bn": "সা'দী প্রশ্নটাকে খুলে দেন দেওয়া জিনিসের হিসাবে। আমি তোমাদের দুনিয়া ভোগ করতে দিয়েছি, রিজিক ঢেলে দিয়েছি, আয়ু বাড়িয়ে দিয়েছি। একের পর এক নিদর্শন পাঠিয়েছি, সতর্কবাণী পৌঁছে দিয়েছি। সুখে আর কষ্টে পরীক্ষা করেছি, যাতে তোমরা আমার দিকে ফেরো। কোনো সতর্কবাণী তোমাদের উপর কাজ করেনি। শাস্তি পিছিয়ে রেখেছি, যতক্ষণ না তোমাদের মেয়াদ ফুরিয়েছে আর তোমরা সুযোগের ঘর ছেড়ে চলে এসেছ। এখন ফিরে যেতে চাও? তিনি লেখেন, তা অনেক দূরের কথা। সে সময় পেরিয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Seventeen to Sixty",
          "bn": "সতেরো থেকে ষাট"
        },
        "p": [
          {
            "en": "How long is long enough? At-Tabari says plainly that the commentators differed, and Ibn Kathir sets out the reports from the youngest age up. From Ali ibn al-Husayn Zayn al-Abidin: seventeen years. From Qatada: eighteen, with a warning attached: know that a long life is a proof against you, so we seek refuge in Allah from being reproached for it; this verse came down, and among them was a youth of eighteen. From Wahb ibn Munabbih: twenty.",
            "bn": "কতটা আয়ু হলে ‘যথেষ্ট’? তাবারী সোজাসুজি বলেন, মুফাসসিররা এ নিয়ে মতভেদ করেছেন। ইবন কাসীর বর্ণনাগুলো সাজান সবচেয়ে কম বয়স থেকে উপরের দিকে। আলী ইবনুল হুসাইন যাইনুল আবেদীন থেকে: সতেরো বছর। কাতাদা থেকে: আঠারো, সঙ্গে এক সতর্কবাণী। জেনে রাখো, লম্বা আয়ু তোমার বিরুদ্ধে দলিল, তাই এর জন্য তিরস্কৃত হওয়া থেকে আমরা আল্লাহর আশ্রয় চাই। এ আয়াত যখন নাযিল হয়, তাদের মধ্যে আঠারো বছরের তরুণও ছিল। ওয়াহব ইবন মুনাব্বিহ থেকে: ২০ বছর।"
          },
          {
            "en": "Al-Baghawi gives eighteen from Ata, Qatada and al-Kalbi, and before them, under it is said, puberty itself. Then comes forty, which Ibn Kathir and al-Baghawi both give from al-Hasan. At-Tabari and Ibn Kathir carry Masruq's advice: when any of you reaches forty, let him be on his guard before Allah. At-Tabari also narrates, through Mujahid, that Ibn Abbas said the age at which Allah left the son of Adam no excuse is forty years.",
            "bn": "বাগাভী আঠারোর মত আনেন আতা, কাতাদা আর কালবী থেকে। তার আগে ‘বলা হয়’ বলে উল্লেখ করেন বালেগ হওয়ার বয়স। এরপর চল্লিশ। ইবন কাসীর ও বাগাভী দুজনেই এ মত আনেন হাসান বসরী থেকে। তাবারী ও ইবন কাসীর মাসরূকের উপদেশটি বর্ণনা করেন: তোমাদের কেউ চল্লিশে পৌঁছালে সে যেন আল্লাহর ব্যাপারে সাবধান হয়ে যায়। তাবারী মুজাহিদের সূত্রে আরও বর্ণনা করেন, ইবন আব্বাস (রাঃ) বলেছেন: যে বয়সে আল্লাহ আদমসন্তানের অজুহাত শেষ করে দিয়েছেন, তা চল্লিশ বছর।"
          },
          {
            "en": "Then sixty. At-Tabari has it from Ibn Abbas by two further routes, again through Mujahid, and from Ali: the age Allah gave you is sixty years. Al-Qurtubi lists Ali, Ibn Abbas and Abu Hurayra for sixty. Ma'arif al-Qur'an reads seventeen and eighteen as two estimates of puberty, which comes to some a year before others. From then a person has reason enough to tell true from false, it says, and sixty is the span after which no excuse is left.",
            "bn": "তারপর ষাট। তাবারী ইবন আব্বাস (রাঃ) থেকে এ মত আনেন আরও দুটি সূত্রে, এবারও মুজাহিদের মাধ্যমে। আলী (রাঃ) থেকেও আনেন: আল্লাহ তোমাদের যে আয়ু দিয়েছেন, তা ষাট বছর। কুরতুবী ষাটের পক্ষে নাম নেন আলী, ইবন আব্বাস ও আবু হুরায়রা (রাঃ)-এর। মাআরিফুল কুরআন সতেরো আর আঠারোকে বালেগ হওয়ার বয়সের দুটি আন্দাজ হিসেবে পড়ে। কেউ একজন এক বছর আগে বালেগ হয়, কেউ পরে। তার মতে তখন থেকেই মানুষ সত্য-মিথ্যা চেনার মতো বুদ্ধি পায়, আর ষাট এমন দীর্ঘ সময় যার পর কোনো অজুহাত বাকি থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Forty or Sixty",
          "bn": "চল্লিশ, না ষাট"
        },
        "p": [
          {
            "en": "Between forty and sixty the commentators do not merely list; they disagree. At-Tabari chooses forty as the reading closer to the verse. His reason is that at forty a person's reason and understanding reach their height, and what comes before and after falls short of it. He adds a second reason: the report from the Prophet ﷺ he cites for sixty has in its chain, he says, some whose transmission must be checked.",
            "bn": "চল্লিশ আর ষাট নিয়ে মুফাসসিররা শুধু মত গুনে যান না, তাঁরা দ্বিমত করেন। তাবারী আয়াতের অর্থের বেশি কাছাকাছি মনে করেন চল্লিশকে। তাঁর যুক্তি: চল্লিশে মানুষের বুদ্ধি আর বোঝার ক্ষমতা পূর্ণতায় পৌঁছে, আগে বা পরে তা ওই পূর্ণতার চেয়ে কম থাকে। দ্বিতীয় একটি কারণও তিনি দেন। ষাটের পক্ষে নবী ﷺ থেকে যে বর্ণনা তিনি এনেছেন, তাঁর ভাষায় তার সনদে এমন কিছু বর্ণনাকারী আছেন, যাঁদের বর্ণনা যাচাই করে নিতে হয়।"
          },
          {
            "en": "Ibn Kathir answers him by name. The sixty report from Ibn Abbas is the sounder report, he says, and correct in itself, because of the hadith established on the point, not as Ibn Jarir claimed. He gathers its routes through Sa'id al-Maqburi from Abu Hurayra and concludes that it is sound: the route accepted by al-Bukhari, whom he calls the master of this craft, would suffice alone, and Ibn Jarir's remark is not to be heeded against it. Yet of another report, 'where are the sons of sixty?', he says a narrator in it leaves it open to question.",
            "bn": "ইবন কাসীর তাবারীর নাম ধরে জবাব দেন। তিনি বলেন, ইবন আব্বাস (রাঃ) থেকে ষাটের বর্ণনাটিই বেশি বিশুদ্ধ, আর বাস্তবেও সেটাই সঠিক। কারণ এ বিষয়ে হাদীস প্রমাণিত, ইবন জারীর যেমন দাবি করেছেন তেমন নয়। তিনি সাঈদ মাকবুরীর মাধ্যমে আবু হুরায়রা (রাঃ) থেকে আসা সূত্রগুলো একত্র করেন এবং সিদ্ধান্ত দেন যে হাদীসটি সহীহ। বুখারী যে সূত্রটি গ্রহণ করেছেন, শুধু সেটাই যথেষ্ট ছিল। বুখারীকে তিনি বলেন এ শাস্ত্রের ওস্তাদ, আর তাঁর বিপরীতে ইবন জারীরের আপত্তিতে কান দেওয়ার দরকার নেই। তবে ‘ষাট বছরের লোকেরা কোথায়?’ এই আরেকটি বর্ণনা সম্পর্কে তিনি বলেন, এক বর্ণনাকারীর কারণে এতে আপত্তির জায়গা আছে।"
          },
          {
            "en": "Al-Qurtubi keeps both standing. Having named those who said sixty, he says that forty too has a sound basis, citing 46:15, until when he reached his full strength and reached forty years. He reports Malik as saying that the scholars of his city sought the world and knowledge and mixed with people until forty came to them; then they withdrew and busied themselves with the Resurrection until death came.",
            "bn": "কুরতুবী দুটো মতই টিকিয়ে রাখেন। ষাটের পক্ষের নামগুলো বলার পর তিনি বলেন, চল্লিশের মতেরও শক্ত ভিত্তি আছে। দলিল হিসেবে আনেন ৪৬:১৫ আয়াত: অবশেষে যখন সে পূর্ণ শক্তিতে পৌঁছাল এবং চল্লিশ বছরে পা দিল। তিনি ইমাম মালিকের একটি কথাও আনেন। তাঁর শহরের আলেমরা দুনিয়া আর ইলম দুটোই খুঁজতেন, মানুষের সঙ্গে মিশতেন, যতক্ষণ না বয়স চল্লিশ হতো। চল্লিশ হলে তাঁরা মানুষ থেকে সরে যেতেন আর মৃত্যু পর্যন্ত কিয়ামতের প্রস্তুতিতে ডুবে থাকতেন।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Excuse Runs Out",
          "bn": "যখন অজুহাত ফুরিয়ে যায়"
        },
        "p": [
          {
            "en": "The narration the commentators lean on is in Sahih al-Bukhari, number 6419 in the Darussalam numbering. In that edition's English it reads: Narrated Abu Huraira: The Prophet (ﷺ) said, \"Allah will not accept the excuse of any person whose instant of death is delayed till he is sixty years of age.\" The Arabic verb is a'dhara: Allah has done with excuses towards a man whose term He postponed until He brought him to sixty. Al-Bukhari placed it in his Sahih.",
            "bn": "মুফাসসিররা যে বর্ণনার উপর ভর দেন, তা সহীহ বুখারীতে আছে, দারুস সালাম নম্বর অনুযায়ী ৬৪১৯। সে সংস্করণের ইংরেজি ভাষ্যে আছে: আবু হুরায়রা (রাঃ) থেকে বর্ণিত, নবী ﷺ বলেছেন, যার মৃত্যুর মুহূর্ত ষাট বছর বয়স পর্যন্ত পিছিয়ে দেওয়া হয়েছে, আল্লাহ তার কোনো অজুহাত কবুল করবেন না। আরবি ক্রিয়াটি আ‘যারা। যে মানুষের মেয়াদ আল্লাহ পিছিয়ে দিয়ে তাকে ষাটে পৌঁছে দিয়েছেন, তার অজুহাতের পালা তিনি শেষ করে দিয়েছেন। হাদীসটি বুখারী তাঁর সহীহ গ্রন্থে স্থান দিয়েছেন।"
          },
          {
            "en": "The hadith's wording does not mention the verse. The link is made in al-Bukhari's chapter heading, which al-Qurtubi quotes: whoever reaches sixty, Allah has left him no excuse in life, because of His words did We not give you life long enough, and the warner came to you, meaning grey hair. Al-Qurtubi then cites al-Khattabi: a'dhara ilayhi means He brought him to the utmost limit of excuse. The explanation goes on: sixty is near the time when deaths crowd in, the age of turning back, humility and waiting to meet Allah.",
            "bn": "হাদীসের ভাষায় আয়াতটির উল্লেখ নেই। সংযোগটা ঘটিয়েছে বুখারীর অধ্যায়-শিরোনাম, যা কুরতুবী উদ্ধৃত করেন: যে ষাটে পৌঁছায়, আয়ুর ব্যাপারে আল্লাহ তার অজুহাত শেষ করে দিয়েছেন। কারণ আল্লাহ বলেছেন, আমি কি তোমাদের যথেষ্ট আয়ু দিইনি, আর তোমাদের কাছে সতর্ককারী এসেছিল। সতর্ককারী মানে পাকা চুল। এরপর কুরতুবী খাত্তাবীর কথা আনেন: আ‘যারা ইলাইহি মানে তাকে অজুহাতের শেষ সীমায় পৌঁছে দিয়েছেন। ব্যাখ্যাটি আরও এগোয়: ষাট মৃত্যুর ভিড়ের খুব কাছের বয়স। এ বয়স আল্লাহর দিকে ফেরার, বিনয়ের, আর তাঁর সাক্ষাতের অপেক্ষার।"
          }
        ]
      },
      {
        "h": {
          "en": "The Prophet or Grey Hair",
          "bn": "নবী ﷺ, নাকি পাকা চুল"
        },
        "p": [
          {
            "en": "Wa ja'akumu n-nadhir: and the warner came to you. Who is the warner? Ibn Kathir names those who said grey hair: Ibn Abbas, Ikrima, Abu Ja'far al-Baqir, Qatada and Sufyan ibn Uyayna. Al-Baghawi gives it from Ikrima, Sufyan and Waki', in the sense: did We not give you life until you turned grey? On the other side, Ibn Kathir has as-Suddi and Ibn Zayd saying it is the Messenger ﷺ, with Ibn Zayd reciting 53:56, this is a warner of the warners of old.",
            "bn": "ওয়া জা-আকুমুন নাযীর: আর তোমাদের কাছে সতর্ককারী এসেছিল। কে এই সতর্ককারী? ইবন কাসীর তাঁদের নাম বলেন যাঁরা বলেছেন পাকা চুল: ইবন আব্বাস (রাঃ), ইকরিমা, আবু জা‘ফর বাকির, কাতাদা ও সুফইয়ান ইবন উয়াইনা। বাগাভী এ মত আনেন ইকরিমা, সুফইয়ান ও ওয়াকী‘ থেকে, এই অর্থে: আমি কি তোমাদের এতটা আয়ু দিইনি যে চুল পেকে গেছে? অন্য পক্ষে ইবন কাসীর আনেন সুদ্দী ও ইবন যায়দের মত: সতর্ককারী হলেন রাসূল ﷺ। ইবন যায়দ এর সমর্থনে পড়েন ৫৩:৫৬ আয়াত: ইনি পূর্ববর্তী সতর্ককারীদের মতোই এক সতর্ককারী।"
          },
          {
            "en": "Al-Baghawi calls the Prophet ﷺ the view of most commentators, and the Muyassar simply writes: the Prophet ﷺ came to you. Ibn Kathir takes this side: it is the sound report from Qatada, who said Allah argued against them with their life-span and the messengers; it is Ibn Jarir's choice and the more apparent meaning, because of 43:77 and 43:78, 17:15, and 67:8 and 67:9. One detail does not line up. Al-Qurtubi counts at-Tabari among those who said grey hair, yet at-Tabari's own text gives the Prophet ﷺ from Ibn Zayd, grey hair under it is said, and closes with a warner who brought them what came from their Lord.",
            "bn": "বাগাভী বলেন, সতর্ককারী মুহাম্মাদ ﷺ, আর এটাই অধিকাংশ মুফাসসিরের মত। মুয়াসসার সোজা লেখে: তোমাদের কাছে নবী ﷺ এসেছিলেন। ইবন কাসীর এই পক্ষ নেন। তাঁর মতে কাতাদা থেকে বিশুদ্ধ বর্ণনা এটাই: আল্লাহ তাদের বিরুদ্ধে দলিল দাঁড় করিয়েছেন আয়ু দিয়ে আর রাসূলদের দিয়ে। এটাই ইবন জারীরের পছন্দ এবং আয়াতের বাহ্যিক অর্থ, প্রমাণ ৪৩:৭৭ ও ৪৩:৭৮, ১৭:১৫, আর ৬৭:৮ ও ৬৭:৯ আয়াত। একটা খুঁটিনাটি অবশ্য মেলে না। কুরতুবী তাবারীকে পাকা চুলের পক্ষে গণ্য করেন। অথচ তাবারীর নিজের লেখায় ইবন যায়দ থেকে আসে নবী ﷺ-এর মত, পাকা চুল আসে ‘বলা হয়’ দিয়ে। আর শেষে তিনি বলেন এমন সতর্ককারীর কথা, যিনি রবের কাছ থেকে বাণী নিয়ে এসেছিলেন।"
          },
          {
            "en": "Al-Qurtubi widens the field. Some said the warner is the Qur'an, some fever, some the death of family and relatives, some the full ripening of reason. Grey hair, fever and the death of loved ones, he says, are all warnings of death, while the Prophet ﷺ was sent as a warner to cut off people's arguments, citing 4:165. Ma'arif al-Qur'an likewise sees no contradiction: grey hair can carry the warning alongside the prophets and the scholars who carry on their mission.",
            "bn": "কুরতুবী পরিসরটা আরও বাড়িয়ে দেন। কেউ বলেছেন সতর্ককারী কুরআন, কেউ জ্বর, কেউ পরিবার ও আত্মীয়দের মৃত্যু, কেউ বুদ্ধির পূর্ণতা। তাঁর মতে পাকা চুল, জ্বর, আপনজনের মৃত্যু, সবই মৃত্যুর সতর্কবার্তা। আর নবী ﷺ-কে পাঠানো হয়েছে সতর্ককারী করে, যাতে মানুষের অজুহাতের পথ বন্ধ হয়। এখানে তিনি আনেন ৪:১৬৫ আয়াত। মাআরিফুল কুরআনও এতে কোনো বিরোধ দেখে না। তার মতে নবীগণ এবং তাঁদের দায়িত্ব বহনকারী আলেমদের পাশাপাশি পাকা চুলও সতর্কবার্তা বয়ে আনতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Taste, and No Helper",
          "bn": "স্বাদ নাও, সাহায্যকারী নেই"
        },
        "p": [
          {
            "en": "Fa-dhuqu fa-ma li-z-zalimina min nasir: so taste, for the wrongdoers have no helper. Al-Qurtubi: taste the punishment of Jahannam, because you neither took the lesson nor heeded the warning; no helper means none to hold off Allah's punishment. Ibn Kathir: taste it as recompense for opposing the prophets throughout your lives. As-Sa'di: no helper to bring them out or lighten the punishment, the very things they asked for. The verse began with a cry for rescue, and it ends with no one to answer it.",
            "bn": "ফাযূকূ ফামা লিয-যালিমীনা মিন নাসীর: অতএব স্বাদ নাও, যালিমদের কোনো সাহায্যকারী নেই। কুরতুবী বলেন: জাহান্নামের শাস্তির স্বাদ নাও, কারণ তোমরা শিক্ষাও নাওনি, সতর্কবাণীও মানোনি। আর সাহায্যকারী নেই মানে আল্লাহর শাস্তি ঠেকানোর কেউ নেই। ইবন কাসীর বলেন: জীবনভর নবীদের বিরোধিতার প্রতিফল হিসেবে এর স্বাদ নাও। সা'দী বলেন: এমন কেউ নেই যে তাদের বের করবে, কিংবা শাস্তি হালকা করবে। ঠিক এগুলোই তারা চেয়েছিল। আয়াত শুরু হয়েছিল উদ্ধারের আর্তনাদ দিয়ে, আর শেষ হয় এমন জায়গায় যেখানে সে ডাকে সাড়া দেওয়ার কেউ নেই।"
          },
          {
            "en": "The verse describes what the text describes: the plea of those it calls the wrongdoers, in the Fire, and the answer they are given. It licenses nothing against any living person or community. It hands no reader the right to say who among the living will stand where these people stand, or to read anyone's grey hair or long life as a verdict on them. The question it repeats, did We not give you life long enough, is put to every reader about his own years.",
            "bn": "আয়াতটি ঠিক ততটুকুই বলে, যতটুকু এর ভাষায় আছে: আগুনের ভেতরে যাদের যালিম বলা হয়েছে তাদের কাকুতি, আর তাদের দেওয়া জবাব। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। জীবিতদের মধ্যে কে একদিন এদের জায়গায় দাঁড়াবে, তা বলার অধিকার এ আয়াত কোনো পাঠককে দেয় না। কারও পাকা চুল বা লম্বা আয়ুকে তার বিরুদ্ধে রায় হিসেবে পড়ারও অধিকার দেয় না। ‘আমি কি তোমাদের যথেষ্ট আয়ু দিইনি’, এ প্রশ্ন প্রত্যেক পাঠকের সামনে রাখা হয়েছে তার নিজের বছরগুলো নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Counting One's Own Years",
          "bn": "নিজের বয়সের হিসাব"
        },
        "p": [
          {
            "en": "The commentators' numbers make a strange kind of calendar. Seventeen, eighteen, twenty, forty, sixty: whatever age the reader is, one of those thresholds is behind him or ahead of him, and none of them promises that more years will follow. Qatada's sentence cuts closest: a long life is a proof against you. Masruq's advice at forty turns the same thought into practice. The verse does not ask the people of the Fire how well they meant. It asks about the years they were given.",
            "bn": "মুফাসসিরদের বলা সংখ্যাগুলো যেন এক অদ্ভুত ক্যালেন্ডার। সতেরো, আঠারো, ২০, চল্লিশ, ষাট। পাঠকের বয়স যা-ই হোক, এর কোনো একটা সীমা হয় পেছনে ফেলে এসেছেন, নয়তো সামনে আছে। আর কোনোটাই এই নিশ্চয়তা দেয় না যে এরপরও বছর আসবে। কাতাদার কথাটা সবচেয়ে গভীরে বেঁধে: লম্বা আয়ু তোমার বিরুদ্ধে দলিল। চল্লিশে মাসরূকের উপদেশ সেই একই ভাবনাকে আমলে নামিয়ে আনে। আয়াতটি জাহান্নামবাসীদের জিজ্ঞেস করে না, তাদের নিয়ত কতটা ভালো ছিল। জিজ্ঞেস করে, তাদের যে বছরগুলো দেওয়া হয়েছিল সেগুলোর কথা।"
          },
          {
            "en": "Their plea is close to words people say every day in this world: I will change, I will do better, not the way I used to. In the Fire the promise is made where it can no longer be kept. Here it still can. A reader might count the years already given, name the thing he would beg to come back and change, and change it now. As-Sa'di called this world the abode where change is possible, and the warner, on any of the commentators' readings, has already come.",
            "bn": "তাদের কাকুতি দুনিয়ার মানুষের রোজকার কথার খুব কাছাকাছি: আমি বদলাব, আরও ভালো হব, আগের মতো আর নয়। জাহান্নামে এ প্রতিশ্রুতি দেওয়া হয় এমন জায়গায়, যেখানে তা আর রক্ষা করা যায় না। এখানে এখনো যায়। পাঠক চাইলে এরই মধ্যে পাওয়া বছরগুলো গুনে দেখতে পারেন। যে জিনিসটা বদলানোর জন্য তিনি ফিরে আসার কাকুতি করতেন, তার নাম দিতে পারেন, তারপর এখনই সেটা বদলে ফেলতে পারেন। সা'দী দুনিয়াকে বলেছেন সুযোগের ঘর। আর মুফাসসিরদের যে ব্যাখ্যাই ধরা হোক, সতর্ককারী এরই মধ্যে এসে গেছেন।"
          }
        ]
      }
    ]
  },
  "35:39": {
    "sections": [
      {
        "h": {
          "en": "From the Unseen to the Earth",
          "bn": "অদৃশ্যের জ্ঞান থেকে পৃথিবীর বুকে"
        },
        "p": [
          {
            "en": "The passage before this verse ends in the Fire. Its people cry out to be taken back to do good, and 35:37 answers with a question: were they not given life long enough for anyone who would remember to remember, and had the warner not come to them? Then 35:38: Allah knows the unseen of the heavens and the earth, and what lies within the breasts. Ibn Kathir's abridged English commentary takes 35:38 and 35:39 together as one passage.",
            "bn": "এর আগের অংশ শেষ হয় জাহান্নামে। সেখানকার লোকেরা চিৎকার করে বলে, আমাদের বের করে দিন, আমরা ভালো কাজ করব। ৩৫:৩৭ আয়াত তাদের জবাব দেয় প্রশ্ন দিয়ে: যে উপদেশ নিতে চায়, তার উপদেশ নেওয়ার মতো যথেষ্ট আয়ু কি তোমাদের দেওয়া হয়নি? সতর্ককারী কি তোমাদের কাছে আসেননি? তারপর ৩৫:৩৮: আল্লাহ আসমান ও যমীনের অদৃশ্য বিষয় জানেন, অন্তরে যা লুকানো আছে তাও জানেন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ৩৫:৩৮ ও ৩৫:৩৯ আয়াতকে একসঙ্গে একটি অংশ হিসেবে আলোচনা করে।"
          },
          {
            "en": "In Arabic, Ibn Kathir opens our verse with thumma qala, then He said: huwa lladhi ja'alakum khala'ifa fi l-ard, He it is who made you khala'if on the earth. Three clauses on disbelief follow: whoever disbelieves, upon him is his disbelief; their disbelief adds to the disbelievers nothing with their Lord but maqt; and their disbelief adds to the disbelievers nothing but khasar, loss. Then 35:40 turns to the partners they call on besides Allah.",
            "bn": "ইবন কাসীর আরবিতে আমাদের আয়াতের আলোচনা শুরু করেন 'সুম্মা কালা', অর্থাৎ তারপর তিনি বললেন, এই কথা দিয়ে: হুয়াল্লাযী জাআলাকুম খালাইফা ফিল আরদ, তিনিই তোমাদের পৃথিবীতে খালাইফ বানিয়েছেন। এরপর কুফরি নিয়ে তিনটি কথা: যে কুফরি করে, তার কুফরি তার উপরেই; কাফিরদের কুফরি তাদের রবের কাছে মাকত ছাড়া আর কিছু বাড়ায় না; আর কাফিরদের কুফরি খাসার, অর্থাৎ ক্ষতি ছাড়া আর কিছু বাড়ায় না। তারপর ৩৫:৪০ আয়াত চোখ ফেরায় সেই শরিকদের দিকে, আল্লাহকে বাদ দিয়ে যাদের তারা ডাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nation After Nation, Age After Age",
          "bn": "উম্মতের পর উম্মত, যুগের পর যুগ"
        },
        "p": [
          {
            "en": "The first reading takes the word as people following people. At-Tabari relays it from Qatada, through Bishr, Yazid and Sa'id: umma ba'da umma, wa qarnan ba'da qarn, community after community and generation after generation. Al-Qurtubi gives Qatada's gloss with a different first pair: khalfan ba'da khalf, qarnan ba'da qarn, successor after successor, generation after generation. The two wordings agree on the picture, a long line of peoples in which each takes the place of those who went before it.",
            "bn": "প্রথম ব্যাখ্যায় শব্দটির অর্থ মানুষের পর মানুষ আসা। তাবারী কথাটি কাতাদা থেকে বর্ণনা করেন, বিশর, ইয়াযীদ ও সাঈদের সূত্রে: উম্মাতান বা'দা উম্মাহ, ওয়া কারনান বা'দা কারন, এক উম্মতের পর আরেক উম্মত, এক প্রজন্মের পর আরেক প্রজন্ম। কুরতুবী কাতাদার ব্যাখ্যাটি আনেন একটু ভিন্ন প্রথম জোড়া দিয়ে: খালফান বা'দা খালফ, কারনান বা'দা কারন, উত্তরসূরির পর উত্তরসূরি, প্রজন্মের পর প্রজন্ম। দুই ভাষ্যের ছবি একই। মানুষের এক লম্বা সারি, যেখানে প্রত্যেকে এসে বসে আগে চলে যাওয়াদের জায়গায়।"
          },
          {
            "en": "Ibn Kathir reads it the same way: a people succeeds others who were before them, and a generation succeeds the generation before it. He sets 27:62 beside it, wa yaj'alukum khulafa'a l-ard, and He makes you successors of the earth, and his abridged English puts it simply: all people succeed one another, generation after generation. Al-Baghawi's first gloss is that some of you succeed others. Al-Muyassar turns it into direct address: Allah is the One who made you, O people, succeed one another on the earth. The readings of 27:62 itself are on that verse's own page.",
            "bn": "ইবন কাসীরও একই অর্থ নেন: এক কওম আসে তাদের আগের কওমের পরে, এক প্রজন্ম আসে আগের প্রজন্মের জায়গায়। পাশে তিনি রাখেন ২৭:৬২ আয়াত, ওয়া ইয়াজআলুকুম খুলাফাআল আরদ, তিনি তোমাদের পৃথিবীর উত্তরসূরি বানান। তাঁর সংক্ষিপ্ত ইংরেজি ভাষ্য সোজা কথায় বলে: সব মানুষ প্রজন্মের পর প্রজন্ম একে অপরের স্থলাভিষিক্ত হয়। বাগাভীর প্রথম ব্যাখ্যা: তোমাদের কেউ কেউ অন্যদের পরে তাদের জায়গায় আসে। মুয়াসসার কথাটিকে সরাসরি সম্বোধনে বলে: হে মানুষ, আল্লাহই তোমাদের এমন করেছেন যে পৃথিবীতে তোমরা একে অপরের পরে আসো। ২৭:৬২ আয়াতের নিজস্ব ব্যাখ্যাগুলো সে আয়াতের পাতায় আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Dwelling in Vacated Homes",
          "bn": "ফেলে যাওয়া ভিটায় নতুন বাসিন্দা"
        },
        "p": [
          {
            "en": "At-Tabari's own paraphrase, given before he cites Qatada, is more particular: Allah made you, O people, khala'if on the earth after 'Ad and Thamud and the nations who passed before you, so that you succeed them in their dwellings and homes, diyarihim wa masakinihim. Here the predecessors have names. Al-Baghawi records a reading of this kind under the words it is said: He made you a community that came after those before it, and saw in them what it ought to take a lesson from.",
            "bn": "কাতাদার বর্ণনা আনার আগে তাবারী নিজে যে ব্যাখ্যা দেন, তা আরও নির্দিষ্ট। তিনি লেখেন, হে মানুষ, আদ, সামূদ এবং তোমাদের আগে গত হয়ে যাওয়া জাতিগুলোর পরে আল্লাহ তোমাদের পৃথিবীতে খালাইফ বানিয়েছেন। ফলে তোমরা তাদের দিয়ার ও মাসাকিনে, অর্থাৎ তাদের ভিটা ও ঘরবাড়িতে, তাদের জায়গা নিয়েছ। এখানে পূর্বসূরিদের নাম আছে। বাগাভী 'বলা হয়' কথাটি জুড়ে এ ধরনের একটি ব্যাখ্যা উল্লেখ করেন: তিনি তোমাদের এমন উম্মত বানিয়েছেন যারা আগের লোকদের পরে এসেছে, আর তাদের মধ্যে দেখেছে এমন কিছু, যা থেকে শিক্ষা নেওয়া উচিত।"
          },
          {
            "en": "Ma'arif al-Qur'an allows the address to be taken this way too, as spoken to the umma of the Prophet ﷺ. After past communities, it paraphrases, We made you take their place 'with authority to make life better around you, so it is your duty that you learn your lesson from what happened to people earlier than you', and not 'while away precious moments of your life in negligence'. Surah Yunus uses the same word, khala'if, for those placed in the land after destroyed generations, in 10:14.",
            "bn": "মাআরিফুল কুরআন সম্বোধনটিকে এভাবেও নেওয়ার সুযোগ রাখে, অর্থাৎ নবী ﷺ-এর উম্মতের প্রতি বলা কথা হিসেবে। তার ভাষ্যে কথাটি এমন: আগের জাতিগুলোর পরে আমি তোমাদের তাদের জায়গায় বসিয়েছি, চারপাশের জীবনকে আরও সুন্দর করার ক্ষমতা দিয়ে। তাই তোমাদের কর্তব্য, তোমাদের আগের মানুষদের সঙ্গে যা ঘটেছে তা থেকে শিক্ষা নেওয়া। আর জীবনের মূল্যবান মুহূর্তগুলো গাফিলতিতে নষ্ট না করা। সূরা ইউনুসও ১০:১৪ আয়াতে খালাইফ শব্দটি ব্যবহার করে তাদের জন্য, যাদের ধ্বংস হওয়া প্রজন্মগুলোর পরে যমীনে বসানো হয়েছিল।"
          },
          {
            "en": "So the commentaries give the clause two scopes: all people, generation after generation, or a community settled in the homes of named, destroyed nations and asked to look at them. The two are not always set against each other: at-Tabari brings Qatada's broad gloss with kama, just as, in support of his own paraphrase. Al-Baghawi lists them apart. Nothing in the fetched texts rules either out.",
            "bn": "তাহলে তাফসীরগুলো এই বাক্যাংশের দুই রকম পরিসর দেখায়। হয় সব মানুষ, প্রজন্মের পর প্রজন্ম; নয়তো এমন উম্মত, যাদের বসানো হয়েছে ধ্বংস হওয়া নির্দিষ্ট জাতিগুলোর ভিটায়, আর বলা হয়েছে তাদের দিকে তাকাতে। দুটিকে সবসময় মুখোমুখি দাঁড় করানো হয় না। তাবারী কাতাদার ব্যাপক ব্যাখ্যাটি আনেন 'কামা', অর্থাৎ 'যেমন' বলে, নিজের ব্যাখ্যার সমর্থনে। বাগাভী দুটিকে আলাদা করে লেখেন। আনা লেখাগুলোর কোথাও কোনোটিকে বাতিল করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Deputy, or One Who Follows",
          "bn": "প্রতিনিধি, নাকি পরে আসা জন"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an begins from the dictionary: khala'if is the plural of khalifa, 'which means deputy or vice-regent'. It then gives what it calls the general sense: Allah has let human beings have lands and houses 'that keep passing on from one to the other', and in this it sees 'a great lesson': turn to Allah. Every other commentary fetched for this verse glosses the word as people coming after people, without the sense of deputy. Deputy against successor is taken up more fully on the pages for 57:7, 2:30 and 38:26.",
            "bn": "মাআরিফুল কুরআন শুরু করে শব্দের অর্থ থেকে: খালাইফ হলো খলীফার বহুবচন, যার অর্থ প্রতিনিধি বা স্থলবর্তী শাসক। তারপর সে যাকে সাধারণ অর্থ বলে, তা জানায়: আল্লাহ মানুষকে জমি ও ঘরবাড়ি দিয়েছেন, যা একজনের হাত থেকে আরেকজনের হাতে যেতেই থাকে। এর মধ্যে সে দেখে 'এক বড় শিক্ষা': আল্লাহর দিকে ফেরো। এই আয়াতের জন্য আনা বাকি সব তাফসীর শব্দটির ব্যাখ্যা দেয় মানুষের পরে মানুষ আসা হিসেবে, প্রতিনিধি অর্থ ছাড়াই। প্রতিনিধি নাকি উত্তরসূরি, এ প্রশ্ন বিস্তারিত এসেছে ৫৭:৭, ২:৩০ ও ৩৮:২৬ আয়াতের পাতায়।"
          },
          {
            "en": "Al-Qurtubi adds a note on the word itself: al-khalaf is at-tali li-l-mutaqaddim, the one who follows the one who went before. He illustrates it with a report about Abu Bakr (RA) and the title khalifa by which he was addressed, and he gives no source for it. It is mentioned here only as part of his note on the word, and nothing is built on it. What the note does show is how al-Qurtubi hears khala'if in this verse: as those who come after.",
            "bn": "কুরতুবী শব্দটি নিয়েই একটি টীকা যোগ করেন: আল-খালাফ হলো আত-তালী লিল-মুতাকাদ্দিম, অর্থাৎ যে আগে চলে যাওয়া জনের পরে আসে। কথাটি বোঝাতে তিনি আবু বকর (রাঃ) ও তাঁকে যে খলীফা উপাধিতে ডাকা হতো, সে সম্পর্কে একটি বর্ণনা আনেন, কিন্তু তার কোনো সূত্র উল্লেখ করেন না। এখানে বর্ণনাটির কথা আসছে কেবল তাঁর শব্দ-টীকার অংশ হিসেবে, এর উপর কিছুই দাঁড় করানো হচ্ছে না। টীকাটি যা দেখায় তা হলো, কুরতুবী এ আয়াতের খালাইফ শব্দকে কীভাবে বোঝেন: যারা পরে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Turn Comes With Warners",
          "bn": "প্রতিটি পালায় সতর্ককারী"
        },
        "p": [
          {
            "en": "As-Sa'di reads the clause as a statement about Allah's purpose. Allah tells, he writes, of 'the perfection of His wisdom and His mercy to His servants': that He decreed, by His prior decree, that some of them succeed others on the earth, that He send warners to every nation, and that He see how they act. Compare 10:14. In his reading, then, succession comes with two companions: a warner for every nation, and a Lord who sees what each of them does with its turn.",
            "bn": "সা'দী বাক্যাংশটিকে পড়েন আল্লাহর উদ্দেশ্য সম্পর্কে একটি সংবাদ হিসেবে। তিনি লেখেন, আল্লাহ এখানে জানাচ্ছেন তাঁর বান্দাদের প্রতি তাঁর পূর্ণ হিকমত ও রহমতের কথা। তিনি তাঁর আগের ফয়সালায় ঠিক করে রেখেছেন যে পৃথিবীতে তাদের কেউ কেউ অন্যদের স্থলাভিষিক্ত হবে, প্রতিটি জাতির কাছে তিনি সতর্ককারী পাঠাবেন, তারপর দেখবেন তারা কেমন আমল করে। তুলনা করুন ১০:১৪ আয়াত। তাঁর পাঠে তাই উত্তরাধিকারের সঙ্গে থাকে দুই সঙ্গী: প্রতিটি জাতির জন্য সতর্ককারী, আর এমন রব যিনি দেখেন প্রত্যেকে নিজের পালায় কী করে।"
          },
          {
            "en": "His paragraph then runs straight into the next clause, and the order is worth noticing: first a place on the earth, then a warner, then each person's own answer, whoever disbelieves in Allah and in what His messengers brought. Ma'arif's 'great lesson' points the same way. Read after 35:37, where the people of the Fire were asked whether the warner had not come, the sequence fits: the warner comes to people living, for a while, where others lived before them.",
            "bn": "এরপর তাঁর অনুচ্ছেদ সোজা চলে যায় পরের বাক্যাংশে, আর ক্রমটা খেয়াল করার মতো। প্রথমে পৃথিবীতে জায়গা, তারপর সতর্ককারী, তারপর প্রত্যেকের নিজের জবাব: যে আল্লাহর সঙ্গে এবং তাঁর রাসূলরা যা নিয়ে এসেছেন তার সঙ্গে কুফরি করে। মাআরিফের 'বড় শিক্ষা'ও একই দিকে ইশারা করে। ৩৫:৩৭ আয়াতে জাহান্নামের লোকদের জিজ্ঞেস করা হয়েছিল, সতর্ককারী কি আসেননি? তার পরে পড়লে এই ক্রম খাপ খেয়ে যায়। সতর্ককারী আসেন এমন মানুষদের কাছে, যারা কিছুদিনের জন্য থাকছে সেখানে, যেখানে তাদের আগে অন্যরা থেকেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Charged to the Disbeliever Alone",
          "bn": "কুফরির দায় শুধু তারই"
        },
        "p": [
          {
            "en": "Fa-man kafara fa-'alayhi kufruh: whoever disbelieves, upon him is his disbelief. At-Tabari spells it out: whoever of you disbelieves in Allah, O people, the harm of his disbelief is upon himself; he harms no one but himself by it, because he is the one punished for it and not another. As-Sa'di: his disbelief is upon him, and upon him are its sin and its punishment, and no one carries it for him. Ibn Kathir: its wabal, its evil consequence, returns on himself and on no one else.",
            "bn": "ফা মান কাফারা ফা আলাইহি কুফরুহ: যে কুফরি করে, তার কুফরি তার উপরেই। তাবারী কথাটি খুলে বলেন: হে মানুষ, তোমাদের মধ্যে যে আল্লাহর সঙ্গে কুফরি করে, তার কুফরির ক্ষতি তার নিজের উপরেই পড়ে। এর দ্বারা সে নিজেকে ছাড়া আর কারও ক্ষতি করে না, কারণ এর শাস্তি একমাত্র তাকেই দেওয়া হবে, অন্য কাউকে নয়। সা'দী বলেন: তার কুফরি তার উপর, এর গুনাহ ও শাস্তিও তার উপর, কেউ তার হয়ে এ বোঝা বইবে না। ইবন কাসীর বলেন: এর ওয়াবাল, অর্থাৎ মন্দ পরিণাম, ফিরে আসে তার নিজের উপর, অন্য কারও উপর নয়।"
          },
          {
            "en": "The others choose their own word for what falls on him. Al-Baghawi: upon him is the wabal of his disbelief. Al-Qurtubi: its jaza', its recompense, 'which is punishment and torment', al-'iqab wa-l-'adhab. Al-Muyassar names the disbelief it means, whoever of you denies the oneness of Allah, and says its harm is upon himself. Ibn Kathir's abridged English has: he and no one else will have to bear the consequences of that. Harm, evil consequence, recompense, sin and punishment: the words differ, and every one of them lands on the person who disbelieved.",
            "bn": "বাকিরা নিজ নিজ শব্দ বেছে নেন, তার উপর কী পড়ে তা বোঝাতে। বাগাভী: তার উপর তার কুফরির ওয়াবাল। কুরতুবী: এর জাযা, অর্থাৎ প্রতিফল, আর তা হলো আল-ইকাব ওয়াল-আযাব, শাস্তি ও আযাব। মুয়াসসার জানিয়ে দেয় কোন কুফরির কথা বলা হচ্ছে: তোমাদের মধ্যে যে আল্লাহর একত্ব অস্বীকার করে, তার ক্ষতি তার নিজের উপরেই। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি ভাষ্যে আছে: এর পরিণাম তাকেই বইতে হবে, আর কাউকে নয়। ক্ষতি, মন্দ পরিণাম, প্রতিফল, গুনাহ ও শাস্তি: শব্দ আলাদা, কিন্তু প্রতিটি গিয়ে পড়ে একই মানুষের উপর, যে কুফরি করেছে।"
          },
          {
            "en": "That no one carries another's load is said in so many words in 35:18 and 17:15, whose pages take it up. Here the point comes straight after the mention of generations. Lands and houses, as Ma'arif notes, pass from hand to hand. On the glosses gathered here, the weight of disbelief does not: it stays with the person who chose it, and no one lifts it from him.",
            "bn": "কেউ অন্যের বোঝা বইবে না, এ কথা স্পষ্ট ভাষায় এসেছে ৩৫:১৮ ও ১৭:১৫ আয়াতে, সেগুলোর পাতায় এর আলোচনা আছে। এখানে কথাটি আসে প্রজন্মের উল্লেখের ঠিক পরেই। মাআরিফ যেমন বলে, জমি আর ঘরবাড়ি এক হাত থেকে আরেক হাতে যায়। কিন্তু এখানে জড়ো করা ব্যাখ্যাগুলো অনুযায়ী কুফরির বোঝা হাতবদল হয় না। যে তা বেছে নিয়েছে, বোঝা তার কাছেই থাকে, কেউ তা তার কাঁধ থেকে নামিয়ে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Maqt in Their Lord's Sight",
          "bn": "রবের দরবারে মাকত"
        },
        "p": [
          {
            "en": "Wa la yazidu l-kafirina kufruhum 'inda rabbihim illa maqta: their disbelief adds to the disbelievers, with their Lord, nothing but maqt. Al-Qurtubi glosses maqt as bughd and ghadab, hatred and anger, and al-Muyassar uses the same pair. Al-Baghawi gives a single word, ghadab, anger. As-Sa'di writes that the disbeliever gains by his disbelief nothing but his Lord's maqt of him and His hatred of him, and then asks: and what punishment is greater than the maqt of the Generous Lord?",
            "bn": "ওয়া লা ইয়াযীদুল কাফিরীনা কুফরুহুম ইনদা রাব্বিহিম ইল্লা মাকতা: কাফিরদের কুফরি তাদের রবের কাছে মাকত ছাড়া আর কিছু বাড়ায় না। কুরতুবী মাকতের অর্থ করেন বুগদ ও গাদাব, ঘৃণা ও ক্রোধ। মুয়াসসারও এই জোড়াই ব্যবহার করে। বাগাভী দেন শুধু একটি শব্দ, গাদাব, ক্রোধ। সা'দী লেখেন, কাফির তার কুফরির দ্বারা কেবল নিজের প্রতি তার রবের মাকত আর তাঁর ঘৃণাই বাড়ায়। তারপর তিনি প্রশ্ন রাখেন: মহান দয়ালু রবের মাকতের চেয়ে বড় শাস্তি আর কী হতে পারে?"
          },
          {
            "en": "At-Tabari glosses the clause differently. Their disbelief, he writes, adds to them with their Lord nothing but bu'dan min rahmat Allah, distance from the mercy of Allah. The others speak of hatred and anger; at-Tabari speaks of distance from mercy. The commentaries give both, settle nothing between them, and this page reports them as they stand. Ibn Kathir ties the increase to time: the longer they persist in their disbelief, the more Allah hates them. The word maqt from Allah meets the reader again in 40:10 and 61:3, and their pages study it.",
            "bn": "তাবারী বাক্যাংশটির ব্যাখ্যা দেন ভিন্নভাবে। তিনি লেখেন, তাদের কুফরি তাদের রবের কাছে কেবল বু'দান মিন রাহমাতিল্লাহ বাড়ায়, অর্থাৎ আল্লাহর রহমত থেকে দূরত্ব। অন্যরা বলেন ঘৃণা ও ক্রোধের কথা, তাবারী বলেন রহমত থেকে দূরে সরে যাওয়ার কথা। তাফসীরগুলো দুটিই দেয়, কোনোটির পক্ষে রায় দেয় না, এই পাতাও যেমন আছে তেমনই জানায়। ইবন কাসীর এই বৃদ্ধিকে বাঁধেন সময়ের সঙ্গে: যত দিন তারা কুফরিতে লেগে থাকে, আল্লাহ তাদের তত বেশি ঘৃণা করেন। আল্লাহর পক্ষ থেকে মাকত শব্দটি পাঠক আবার পাবেন ৪০:১০ ও ৬১:৩ আয়াতে, সেগুলোর পাতায় শব্দটি নিয়ে আলোচনা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Loss That Keeps Growing",
          "bn": "যে ক্ষতি বেড়েই চলে"
        },
        "p": [
          {
            "en": "The verse then repeats its opening words and ends them differently: wa la yazidu l-kafirina kufruhum illa khasara, their disbelief adds to the disbelievers nothing but loss. At-Tabari glosses khasar as halak, perdition. Al-Qurtubi gives halak and dalal, perdition and straying, and al-Muyassar the same two in the reverse order, dalal and halak. Al-Baghawi's entry ends with the verse and gives no gloss on this clause. None of the commentaries explains why the clause is said twice, and this page does not guess.",
            "bn": "এরপর আয়াত শুরুর কথাগুলো আবার বলে, কিন্তু শেষ করে ভিন্নভাবে: ওয়া লা ইয়াযীদুল কাফিরীনা কুফরুহুম ইল্লা খাসারা, কাফিরদের কুফরি তাদের ক্ষতি ছাড়া আর কিছু বাড়ায় না। তাবারী খাসারের অর্থ করেন হালাক, ধ্বংস। কুরতুবী দেন হালাক ও দালাল, ধ্বংস ও পথভ্রষ্টতা। মুয়াসসারও একই দুটি শব্দ দেয়, তবে উল্টো ক্রমে, দালাল ও হালাক। বাগাভীর আলোচনা আয়াতটি উদ্ধৃত করেই শেষ হয়ে যায়, এ বাক্যাংশের কোনো ব্যাখ্যা তাতে নেই। বাক্যাংশটি কেন দুবার এসেছে, কোনো তাফসীর তা ব্যাখ্যা করে না, এই পাতাও অনুমান করতে যায় না।"
          },
          {
            "en": "Ibn Kathir reads this increase over time as well: the longer they persist in it, the more they and their families will lose on the Day of Resurrection. In his Arabic, they lose themselves and their families, khasiru anfusahum wa ahlihim. As-Sa'di lengthens the list: they lose themselves, their families, their deeds and their places in the Garden. Then he adds that the disbeliever never ceases to increase in wretchedness and loss, in disgrace with Allah and with His creation, and in deprivation.",
            "bn": "ইবন কাসীর এই বৃদ্ধিকেও সময়ের সঙ্গে মিলিয়ে পড়েন: যত দিন তারা কুফরিতে লেগে থাকে, কিয়ামতের দিন তারা ও তাদের পরিবার তত বেশি হারায়। তাঁর আরবি ভাষ্যে, খাসিরূ আনফুসাহুম ওয়া আহলীহিম, তারা নিজেদের ও নিজেদের পরিবারকে হারায়। সা'দী তালিকাটি আরও লম্বা করেন: তারা হারায় নিজেদের, নিজেদের পরিবার, নিজেদের আমল আর জান্নাতে নিজেদের ঠিকানা। এরপর তিনি যোগ করেন, কাফিরের দুর্ভাগ্য আর ক্ষতি বাড়তেই থাকে, আল্লাহর কাছে ও তাঁর সৃষ্টির কাছে লাঞ্ছনা বাড়ে, বঞ্চনাও বাড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Years That Raise or Lower",
          "bn": "বছর যা ওপরে তোলে বা নামায়"
        },
        "p": [
          {
            "en": "Ibn Kathir closes with the other side. In his abridged English: 'This is in contrast to the believers, for the longer they live and do good deeds, the higher their status in Paradise will be, the greater their reward, and the more beloved they will be to their Creator.' His Arabic says it of each believer whose life grows long and whose deeds are good. The same lengthening of years runs in both directions.",
            "bn": "ইবন কাসীর শেষ করেন অন্য দিকটি দেখিয়ে। তাঁর সংক্ষিপ্ত ইংরেজি ভাষ্যে: মুমিনদের অবস্থা এর বিপরীত। তারা যত দীর্ঘ জীবন পায় আর নেক আমল করে, জান্নাতে তাদের মর্যাদা তত উঁচু হয়, প্রতিদান তত বড় হয়, আর তাদের স্রষ্টার কাছে তারা তত প্রিয় হয়। তাঁর আরবি ভাষ্য কথাটি বলে প্রত্যেক এমন মুমিনের বেলায়, যার আয়ু দীর্ঘ হয় আর আমল সুন্দর হয়। বছর বাড়ে দুজনেরই, কিন্তু দুই দিকে।"
          },
          {
            "en": "This needs saying plainly. The verse describes disbelief and what it earns: the maqt and the loss are Allah's verdict on a state, in the words He chose. It names no living person or community, and it gives no one licence to pronounce that verdict on a neighbour, a people or a nation today. The same holds for 'Ad and Thamud in at-Tabari's paraphrase: the text tells of what came after them and licenses nothing against anyone living. Its address falls first on the person reading it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে কুফরি আর তার প্রাপ্য: মাকত ও ক্ষতি হলো একটি অবস্থার উপর আল্লাহর রায়, তাঁর নিজের বেছে নেওয়া শব্দে। আয়াতে কোনো জীবিত মানুষ বা জনগোষ্ঠীর নাম নেই। আজকের কোনো প্রতিবেশী, কোনো সম্প্রদায় বা কোনো জাতির উপর এই রায় ঘোষণা করার অনুমতি এ আয়াত কাউকে দেয় না। তাবারীর ব্যাখ্যায় আদ ও সামূদের বেলায়ও একই কথা: পাঠ তাদের পরে কী এসেছে তা জানায়, কিন্তু জীবিত কারও বিরুদ্ধে কিছুরই অনুমতি দেয় না। এর সম্বোধন সবার আগে পড়ে যিনি পড়ছেন তাঁর উপর।"
          },
          {
            "en": "Read with 35:37, the verse turns the reader back to his own years. The house he lives in was someone else's before him and will be someone else's after him. As-Sa'di says the succession comes with a warner and a Lord who sees how people act; Ma'arif asks the reader not to while away precious moments of life in negligence. And in Ibn Kathir's reading, the years themselves are never neutral: added to a life, they add either to maqt and loss, or to rank and the love of the Creator.",
            "bn": "৩৫:৩৭ আয়াতের সঙ্গে মিলিয়ে পড়লে এ আয়াত পাঠককে ফিরিয়ে আনে তার নিজের বছরগুলোর দিকে। যে ঘরে সে থাকে, তার আগে তা অন্য কারও ছিল, তার পরেও অন্য কারও হবে। সা'দী বলেন, উত্তরাধিকারের সঙ্গে আসে সতর্ককারী আর এমন রব, যিনি দেখেন মানুষ কেমন আমল করে। মাআরিফ পাঠককে বলে, জীবনের মূল্যবান মুহূর্তগুলো গাফিলতিতে নষ্ট কোরো না। আর ইবন কাসীরের পাঠে বছরগুলো কখনো নিরপেক্ষ থাকে না। জীবনে যোগ হওয়া প্রতিটি বছর হয় মাকত আর ক্ষতি বাড়ায়, নয়তো মর্যাদা আর স্রষ্টার ভালোবাসা।"
          }
        ]
      }
    ]
  },
  "35:40": {
    "sections": [
      {
        "h": {
          "en": "Tell Me About These Partners",
          "bn": "এই শরীকদের কথা বলো তো"
        },
        "p": [
          {
            "en": "Qul ara'aytum shuraka'akum alladhina tad'una min duni llah: say, have you considered your partners, whom you call on besides Allah? At-Tabari names the speaker and the hearers: Allah tells His Prophet Muhammad ﷺ to say this to the idolaters of his own people. Al-Qurtubi and as-Sa'di both explain ara'aytum as akhbiruni, tell me. As-Sa'di then states the question that lies under the whole verse. Do they deserve to be called on and worshipped?",
            "bn": "কুল আরাআইতুম শুরাকাআকুমুল্লাযীনা তাদঊনা মিন দূনিল্লাহ: বলো, আল্লাহকে ছেড়ে যে শরীকদের তোমরা ডাকো, তাদের কথা ভেবে দেখেছ কি? কে বলছেন আর কাদের বলা হচ্ছে, তাবারী তা জানিয়ে দেন। আল্লাহ তাঁর নবী মুহাম্মাদ ﷺ-কে বলছেন, নিজের কওমের মুশরিকদের কথাটা বলতে। আরাআইতুম শব্দের অর্থ কুরতুবী ও সা'দী দুজনেই করেন আখবিরূনী, আমাকে জানাও। গোটা আয়াতের তলায় যে প্রশ্নটা আছে, সা'দী এরপর সেটাই খুলে বলেন। তারা কি আদৌ ডাক আর ইবাদত পাওয়ার যোগ্য?"
          },
          {
            "en": "Al-Qurtubi hears the clauses that follow as asking for a reason. Did you worship them, he paraphrases, because they have a share in creating the heavens, or did they create something of the earth, or is there a book? Al-Baghawi pauses at the words your partners: you made them My partners, by your own claim, and he means the idols. Ibn Kathir says the idols and the rivals set up beside Allah. The verse before it, 35:39, spoke of what disbelief adds to its people. The present verse asks what their worship was standing on.",
            "bn": "এরপরের কথাগুলোকে কুরতুবী পড়েন কারণ জানতে চাওয়া হিসেবে। তাঁর ভাষায়: তোমরা কি তাদের ইবাদত করেছ এই কারণে যে আসমান সৃষ্টিতে তাদের অংশ আছে, নাকি তারা পৃথিবীর কিছু সৃষ্টি করেছে, নাকি কোনো কিতাব আছে? 'তোমাদের শরীক' কথাটায় বাগাভী একটু থামেন: নিজেদের দাবিতে তোমরাই তাদের আমার শরীক বানিয়েছ। শরীক বলতে তিনি বোঝান মূর্তি। ইবন কাসীর বলেন মূর্তি আর আল্লাহর পাশে দাঁড় করানো সমকক্ষদের কথা। আগের আয়াত ৩৫:৩৯ বলেছিল, কুফরি তার অনুসারীদের জন্য কী বাড়ায়। এ আয়াত জানতে চায়, তাদের ইবাদত দাঁড়িয়ে ছিল কিসের উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Piece of the Earth",
          "bn": "পৃথিবীর কোন টুকরোটা"
        },
        "p": [
          {
            "en": "Aruni madha khalaqu mina l-ard: show me what they have created of the earth. At-Tabari keeps his gloss plain, show me which thing they created of it, and brings Qatada's answer through Bishr, Yazid and Sa'id: la shay'a wa-llahi, nothing, by Allah, did they create of it. As-Sa'di makes the question concrete. Did they create an animal, or some lifeless thing? Then he gives the reply the idolaters themselves would make: they will admit that the Creator of all things is Allah, exalted is He.",
            "bn": "আরূনী মাযা খালাকূ মিনাল আরদ: আমাকে দেখাও, পৃথিবীর কী তারা সৃষ্টি করেছে। তাবারীর ব্যাখ্যা সাদামাটা: দেখাও, এর কোন জিনিসটা তাদের সৃষ্টি। তারপর বিশর, ইয়াযীদ ও সাঈদের সূত্রে তিনি কাতাদার জবাব আনেন: লা শাইআ ওয়াল্লাহি, আল্লাহর কসম, পৃথিবীর কিছুই তারা সৃষ্টি করেনি। সা'দী প্রশ্নটাকে হাতের কাছে নিয়ে আসেন। তারা কি কোনো প্রাণী সৃষ্টি করেছে, কিংবা কোনো জড় বস্তু? মুশরিকরা নিজেরা কী বলবে, সেটাও তিনি বলে দেন: তারা মেনে নেবে যে সবকিছুর স্রষ্টা আল্লাহ তাআলা।"
          },
          {
            "en": "That admission carries the argument. On as-Sa'di's account the question is not put to people who thought their idols had made the world. It is put to people who knew they had not, and who went on calling on them. Ibn Kathir measures the emptiness by a very small thing: they have none of that, and do not own even a qitmir, in his abridged English 'the membrane covering the stone of a date'. The word also stands in this surah, in 35:13. What would count as showing is on the page for 34:27.",
            "bn": "এই স্বীকারোক্তির উপরেই যুক্তিটা দাঁড়িয়ে। সা'দীর বর্ণনায় প্রশ্নটা এমন লোকদের করা হয়নি, যারা ভাবত দুনিয়াটা মূর্তিরা বানিয়েছে। করা হয়েছে তাদের, যারা জানত মূর্তিরা কিছুই বানায়নি, তবু তাদেরই ডেকে যেত। এই শূন্যতা ইবন কাসীর মাপেন খুব ছোট একটা জিনিস দিয়ে: এসবের কিছুই তাদের নেই, এমনকি একটা কিতমীরের মালিকও তারা নয়। কিতমীর হলো খেজুরের আঁটির গায়ের পাতলা পর্দা। শব্দটি এ সূরাতেই আছে, ৩৫:১৩ আয়াতে। কী দেখালে সেটা দেখানো বলে গণ্য হতো, সে আলোচনা আছে ৩৪:২৭ আয়াতের পাতায়।"
          }
        ]
      },
      {
        "h": {
          "en": "If Not Earth, Then the Heavens",
          "bn": "মাটিতে না হলে আসমানে?"
        },
        "p": [
          {
            "en": "Am lahum shirkun fi s-samawat: or have they a share in the heavens? At-Tabari lets the second question grow out of the first: or do your partners have a share with Allah in the heavens, if they created nothing of the earth? Qatada answers this question with an oath as well: no, by Allah, they have no share in them. Al-Muyassar takes the share to be in creating the heavens. As-Sa'di makes it wider, in creating them and in running them, and again lets the hearers reply: they will say, they have no share.",
            "bn": "আম লাহুম শিরকুন ফিস সামাওয়াত: নাকি আসমানে তাদের কোনো অংশ আছে? তাবারীর পাঠে দ্বিতীয় প্রশ্নটা বেরিয়ে আসে প্রথমটা থেকেই: পৃথিবীর কিছু যদি তারা সৃষ্টি না-ই করে থাকে, তবে কি আসমানে আল্লাহর সঙ্গে তোমাদের শরীকদের কোনো অংশ আছে? কাতাদা এবারও কসম করে জবাব দেন: না, আল্লাহর কসম, সেখানে তাদের কোনো অংশ নেই। মুয়াসসার অংশ বলতে বোঝে আসমান সৃষ্টির অংশ। সা'দী আরও প্রশস্ত করে ধরেন, সৃষ্টিতেও, পরিচালনাতেও। জবাবটা তিনি আবার শ্রোতাদের মুখেই তুলে দেন: তারা বলবে, তাদের কোনো অংশ নেই।"
          },
          {
            "en": "Then as-Sa'di gathers the answers into a question of his own. If they created nothing, and had no part with the Creator in His creation, why did you worship them and call on them, while you yourselves admit that they are powerless? With that, he says, the proof from reason for worshipping them is gone, and reason shows instead that it is false. In 34:22 the denial of any share is stated outright, and its page works through what owning and sharing would mean. Here it stays a question, and the hearer has to supply the no.",
            "bn": "এরপর জবাবগুলো এক করে সা'দী নিজেই একটা প্রশ্ন তোলেন। তারা যদি কিছুই সৃষ্টি না করে থাকে, স্রষ্টার সৃষ্টিতে তাদের যদি কোনো অংশও না থাকে, তবে তোমরা কেন তাদের ইবাদত করলে, কেন ডাকলে, যখন তারা যে অক্ষম তা তোমরা নিজেরাই মানো? তিনি বলেন, এখানেই তাদের ইবাদতের পক্ষে বুদ্ধির প্রমাণ শেষ হয়ে যায়, বুদ্ধি বরং দেখিয়ে দেয় যে তা বাতিল। ৩৪:২২ আয়াতে অংশ না থাকার কথাটা সরাসরি বলা, মালিকানা আর অংশীদারির মানে সেই পাতায় খুলে বলা আছে। এখানে তা প্রশ্ন হয়েই থাকে, 'না' কথাটা শ্রোতাকেই বলতে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "No Scripture Ever Asked This",
          "bn": "কোনো কিতাব এ কথা বলেনি"
        },
        "p": [
          {
            "en": "Am ataynahum kitaban fa-hum 'ala bayyinatin minh: or have We given them a book, so that they stand on clear evidence from it? As-Sa'di marks the turn. After the proof from reason comes the proof from revelation, and it is missing too. Qatada says what such a book would have to do: it would be commanding them to associate partners with Allah. At-Tabari describes it as sent down from heaven to these idolaters, giving them a proof for what it commanded. Al-Baghawi cites Muqatil, who names them: have We given the disbelievers of Makkah a book?",
            "bn": "আম আতাইনাহুম কিতাবান ফাহুম আলা বাইয়িনাতিম মিনহু: নাকি আমি তাদের কোনো কিতাব দিয়েছি, যার সুস্পষ্ট প্রমাণের উপর তারা দাঁড়িয়ে আছে? সা'দী এখানে মোড়টা ধরিয়ে দেন। বুদ্ধির প্রমাণের পর এবার ওহির প্রমাণের পালা, আর সেটাও নেই। এমন কিতাবকে কী করতে হতো, কাতাদা তা বলেন: সেটি তাদের শিরক করার আদেশ দিত। তাবারীর বর্ণনায় কিতাবটি হতো আসমান থেকে এই মুশরিকদের উপর নাযিল হওয়া, যাতে তার আদেশের পক্ষে তাদের হাতে দলিল থাকে। বাগাভী মুকাতিলের কথা আনেন, যিনি তাদের পরিচয় দেন: আমি কি মক্কার কাফিরদের কোনো কিতাব দিয়েছি?"
          },
          {
            "en": "As-Sa'di's answer comes in stages. First, history: no book had come down to them before the Qur'an, and no warner had come to them before Muhammad ﷺ. The surah also says that no nation was left without a warner, and the page for 35:24 looks at how that was understood of the Arabs. Then he supposes the opposite. Even if a book and a messenger had been sent to them, and they claimed that he had commanded their idolatry, we would be certain that the claim was false.",
            "bn": "সা'দী জবাব দেন ধাপে ধাপে। আগে ইতিহাস: কুরআনের আগে তাদের উপর কোনো কিতাব নাযিল হয়নি, মুহাম্মাদ ﷺ-এর আগে তাদের কাছে কোনো সতর্ককারীও আসেননি। এ সূরাই আবার বলে, কোনো জাতি সতর্ককারী ছাড়া থাকেনি। আরবদের বেলায় কথাটা কীভাবে বোঝা হয়েছে, তা আছে ৩৫:২৪ আয়াতের পাতায়। তারপর তিনি উল্টোটা ধরে নেন। তাদের কাছে যদি কোনো কিতাব আর কোনো রাসূল আসতেনও, আর তারা দাবি করত যে তিনিই তাদের শিরকের আদেশ দিয়েছেন, তবু আমরা নিশ্চিত থাকতাম যে দাবিটা মিথ্যা।"
          },
          {
            "en": "His reason is that the messengers and the books all agree on commanding that religion be kept sincerely for Allah, and he quotes 21:25 and words from 98:5 for it. Al-Qurtubi reaches the same place from the side of the books. The clause, he says, is a reply to those who worship other than Allah, because they do not find in any of the books that Allah commanded the worship of anyone besides Him. Ibn Zayd's use of this clause, in at-Tabari, is on the page for 68:36 and 68:37.",
            "bn": "কারণ, রাসূলগণ ও কিতাবগুলো সবাই এক কথায় দ্বীনকে শুধু আল্লাহর জন্য খাঁটি রাখার আদেশ দেয়। এর পক্ষে তিনি ২১:২৫ আয়াত আর ৯৮:৫ আয়াতের কিছু কথা উদ্ধৃত করেন। কুরতুবী একই জায়গায় পৌঁছান কিতাবের দিক থেকে। তাঁর মতে, যারা আল্লাহ ছাড়া অন্যের ইবাদত করে, কথাটা তাদেরই জবাব। কারণ আল্লাহ অন্য কারো ইবাদতের আদেশ দিয়েছেন, এমন কথা তারা কোনো কিতাবেই পায় না। তাবারীর বর্ণনায় ইবন যায়দ এই অংশটুকু অন্যত্র কীভাবে এনেছিলেন, তা আছে ৬৮:৩৬ ও ৬৮:৩৭ আয়াতের পাতায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Bayyina Read Two Ways",
          "bn": "বাইয়িনার দুই কিরাআত"
        },
        "p": [
          {
            "en": "The reciters differ on a word here. Ibn Kathir, Abu 'Amr, Hamza and Hafs from 'Asim read bayyina, in the singular, a clear evidence; the others read bayyinat, in the plural, clear evidences. This Ibn Kathir is the reciter, not the commentator quoted elsewhere on this page. The Arabic text given with this page has the singular. Al-Baghawi, after listing the readers, explains the word as clear indications from that book, out of the kinds of explanation it contains.",
            "bn": "এখানে একটি শব্দে কারীদের কিরাআত আলাদা। ইবন কাসীর, আবু আমর, হামযা আর আসিম থেকে হাফস পড়েন একবচনে বাইয়িনা, সুস্পষ্ট প্রমাণ। বাকিরা পড়েন বহুবচনে বাইয়িনাত, সুস্পষ্ট প্রমাণসমূহ। এই ইবন কাসীর হলেন কারী, এ পাতার অন্যত্র যে তাফসীরকারের কথা আসছে তিনি নন। এ পাতার সঙ্গে দেওয়া আরবি পাঠে একবচনই আছে। কারীদের নাম বলার পর বাগাভী শব্দটির ব্যাখ্যা করেন এভাবে: ওই কিতাবের ভেতরে যত রকমের বর্ণনা থাকে, তা থেকে পাওয়া পরিষ্কার দলিল।"
          },
          {
            "en": "Al-Qurtubi says the two meanings are close. He also passes on that an-Nahhas, Abu Hatim and Abu 'Ubayd preferred the plural. The preference is theirs, and it is no fault in the singular: both are established readings, both are recited, and this page places neither above the other. The difference leaves the question of the verse as it was. A single clear evidence from Allah would have been enough, and on either reading there is none to bring.",
            "bn": "কুরতুবী বলেন, দুই পাঠের অর্থ কাছাকাছি। তিনি এ-ও জানান, নাহহাস, আবু হাতিম আর আবু উবাইদ বহুবচনের পাঠটি বেশি পছন্দ করতেন। এই পছন্দ তাঁদের নিজেদের, একবচনের পাঠে এতে কোনো ত্রুটি বোঝায় না। দুটিই প্রতিষ্ঠিত কিরাআত, দুটিতেই তিলাওয়াত হয়, আর এ পাতা কোনোটিকে অন্যটির উপরে রাখছে না। এ পার্থক্যে আয়াতের প্রশ্নটাও বদলায় না। আল্লাহর কাছ থেকে আসা একটা সুস্পষ্ট প্রমাণই যথেষ্ট ছিল, অথচ যেভাবেই পড়া হোক, আনার মতো একটাও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Was Promising Whom",
          "bn": "কে কাকে আশ্বাস দিচ্ছিল"
        },
        "p": [
          {
            "en": "Bal in ya'idu z-zalimuna ba'duhum ba'dan illa ghurura: rather, the wrongdoers promise each other nothing but delusion. Who promises, and what? Al-Qurtubi first gives the reading that it is what the chiefs say to those beneath them: these gods benefit you and bring you near. At-Tabari reads it as something they say to each other, and finds the words in 39:3, we worship them only so that they bring us nearer to Allah. The page for 39:3 takes up that sentence.",
            "bn": "বাল ইঁ ইয়াইদুয যালিমূনা বা'দুহুম বা'দান ইল্লা গুরূরা: বরং যালিমরা একে অন্যকে ধোঁকা ছাড়া আর কোনো ওয়াদা দেয় না। ওয়াদা দেয় কে, আর কিসের? কুরতুবী আগে যে পাঠটা আনেন, তাতে এ হলো অধীনদের উদ্দেশে নেতাদের কথা: এই উপাস্যরা তোমাদের উপকার করবে, তোমাদের নৈকট্য এনে দেবে। তাবারীর পাঠে কথাটা তারা একে অন্যকে বলে, আর সে কথার ভাষা তিনি পান ৩৯:৩ আয়াতে: আমরা তাদের ইবাদত করি শুধু এজন্য যে তারা আমাদের আল্লাহর কাছাকাছি পৌঁছে দেবে। সে বাক্যের আলোচনা আছে ৩৯:৩ আয়াতের পাতায়।"
          },
          {
            "en": "Al-Qurtubi adds two more readings, each under the words it is said: Satan makes the idolaters that promise, or the promise was that they would be given victory. Al-Baghawi brings a reading about Satan from Muqatil: his promise to the disbelievers, that their gods will intercede for them in the Hereafter, is delusion and falsehood. In 4:120 and 17:64 the Qur'an closes on the same word, ghurur, when it speaks of what Satan promises; that comparison is ours. None of those quoted here argues for one of these readings against another, nor does this page.",
            "bn": "কুরতুবী 'বলা হয়' বলে আরও দুটি পাঠ যোগ করেন। একটিতে মুশরিকদের এ আশ্বাস দেয় শয়তান। অন্যটিতে ওয়াদাটা ছিল, তাদের বিজয় দেওয়া হবে। শয়তানের কথা বাগাভীও আনেন, মুকাতিলের বরাতে: শয়তান কাফিরদের ওয়াদা দেয় যে আখিরাতে তাদের উপাস্যরা সুপারিশ করবে, আর সে ওয়াদা ধোঁকা ও বাতিল। শয়তানের ওয়াদার কথা বলতে গিয়ে ৪:১২০ ও ১৭:৬৪ আয়াতও শেষ হয় একই শব্দে, গুরূর। এই মিলটুকু আমাদের চোখে পড়া। এখানে পড়া তাফসীরগুলোর কোনোটিই এক পাঠের পক্ষে দাঁড়িয়ে অন্যটিকে নাকচ করে না, এ পাতাও করে না।"
          },
          {
            "en": "What is ghurur? Al-Baghawi defines it as whatever deceives a person and has no root. Al-Qurtubi says falsehoods that deceive, and al-Muyassar puts delusion and trickery together. At-Tabari, speaking of the idolaters the verse addresses, sets the promise beside its outcome: they were told their gods would bring them near to Allah, and what those gods bring them near to is the Fire, far from Allah and His mercy. None of these commentaries attaches a hadith or an occasion of revelation to the verse, so this page gives none.",
            "bn": "গুরূর কী? বাগাভীর সংজ্ঞায়, যা মানুষকে ধোঁকা দেয় অথচ যার কোনো শিকড় নেই। কুরতুবী বলেন, এমন সব মিথ্যা যা ধোঁকায় ফেলে। মুয়াসসার ধোঁকা আর প্রতারণা পাশাপাশি রাখে। আয়াত যে মুশরিকদের সম্বোধন করছে, তাদের প্রসঙ্গে তাবারী ওয়াদাটাকে তার পরিণামের পাশে বসান: তাদের বলা হয়েছিল উপাস্যরা আল্লাহর কাছে পৌঁছে দেবে, অথচ সেই উপাস্যরা কাছে নিয়ে যায় আগুনের, আর দূরে সরিয়ে দেয় আল্লাহ ও তাঁর রহমত থেকে। এ তাফসীরগুলোর কোনোটিই আয়াতটির সঙ্গে কোনো হাদীস বা নাযিলের উপলক্ষ জুড়ে দেয়নি, তাই এ পাতাতেও তা নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Intelligent People Did It",
          "bn": "বুদ্ধিমান মানুষ কেন এমন করল"
        },
        "p": [
          {
            "en": "As-Sa'di now asks what a careful reader may be wondering. If reason and revelation have both shown idolatry to be false, what brought the idolaters to it, when there were among them people of reason, intelligence and insight? It is a fair question. He does not say that they were stupid. He grants them good minds and looks elsewhere for the cause, and he finds it in this last clause. For the road they walked they had no proof; they had only what they passed to each other.",
            "bn": "মন দিয়ে পড়া পাঠকের মনে যে প্রশ্নটা জাগতে পারে, সা'দী এবার সেটাই তোলেন। বুদ্ধি আর ওহি দুটোই যখন শিরককে বাতিল প্রমাণ করেছে, তখন মুশরিকরা কিসের টানে সেদিকে গেল, অথচ তাদের মধ্যে তো বুদ্ধিমান, মেধাবী আর বিচক্ষণ লোকও ছিল? প্রশ্নটা ইনসাফের। তিনি বলেন না যে তারা বোকা ছিল। তাদের মেধা তিনি মেনে নেন, কারণ খোঁজেন অন্য জায়গায়, আর পেয়ে যান আয়াতের এই শেষ অংশে। যে পথে তারা চলত, তার পক্ষে কোনো দলিল তাদের ছিল না। ছিল শুধু একে অন্যের কাছ থেকে পাওয়া কথা।"
          },
          {
            "en": "He names the links in turn. They urged it on each other. They made it look attractive to each other. The later among them followed the earlier, who had gone astray. And there were hopes that Satan gave them, while he made their deeds look fair to them. None of these is an argument. Each is a way for a belief to travel without an argument: by advice, by praise, by example, by wish. A person can meet all four among people he loves and never once be asked for a proof.",
            "bn": "কড়াগুলোর নাম তিনি একে একে বলেন। তারা একে অন্যকে এ কাজের তাগিদ দিত। একে অন্যের চোখে একে সুন্দর করে তুলত। পরের লোকেরা চলত আগের পথহারা লোকদের পিছু পিছু। আর ছিল নানা আশা, যা শয়তান তাদের মনে জাগিয়ে দিত, তাদের কাজগুলোকেও তাদের চোখে সাজিয়ে দেখাত। এর কোনোটাই যুক্তি নয়। প্রতিটিই যুক্তি ছাড়া বিশ্বাস ছড়ানোর একেকটা পথ: পরামর্শ, প্রশংসা, দৃষ্টান্ত আর ইচ্ছা। ভালোবাসার মানুষদের মাঝেই কারো সঙ্গে এই চারটি জিনিসের দেখা হয়ে যেতে পারে, অথচ একবারও কেউ তার কাছে প্রমাণ চাইবে না।"
          },
          {
            "en": "Then he follows the hopes inward. They grew up in the hearts and became a quality of those hearts, so that removing them was hard and parting from them was difficult, and the result was that people stayed in disbelief and idolatry. Ibn Kathir, more briefly, points to the same place: they only followed their whims, their opinions and the wishes they had wished for themselves. On both accounts what held the worship in place was wish and hope, not a proof.",
            "bn": "এরপর তিনি আশাগুলোর পিছু নিয়ে ভেতরে যান। এসব আশা অন্তরে বেড়ে উঠল, একসময় অন্তরেরই স্বভাব হয়ে গেল। তখন তা সরানো কঠিন, তা থেকে আলাদা হওয়াও কষ্টকর। ফল হলো, মানুষ কুফর আর শিরকের উপরেই থেকে গেল। ইবন কাসীর আরও অল্প কথায় একই জায়গায় আঙুল রাখেন: তারা চলেছিল শুধু নিজেদের খেয়ালখুশি, নিজেদের মতামত আর নিজেদের জন্য গড়া আশার পেছনে। দুজনের কথাতেই দেখা যায়, ওই ইবাদতকে ধরে রেখেছিল ইচ্ছা আর আশা, কোনো প্রমাণ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Hopes With Something Under Them",
          "bn": "যে আশার নিচে মাটি আছে"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks to the idolaters of Makkah in the Prophet's ﷺ own time, and it describes what the text describes: a worship without a proof, kept up by promises. It licenses nothing against any living person or community, no insult and no harm, and it gives no reader the right to decide that some neighbour or some group today is meant by it. Its own manner is to ask. It puts its questions first, and names the cause only after them.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি কথা বলছে নবী ﷺ-এর নিজের যুগের মক্কার মুশরিকদের সঙ্গে, আর পাঠে যা আছে তারই বর্ণনা দিচ্ছে: প্রমাণহীন এক ইবাদত, যা টিকে ছিল মুখের আশ্বাসে। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না, অপমানেরও না, ক্ষতিরও না। কোনো প্রতিবেশী বা কোনো দলকে দেখিয়ে 'এ আয়াত এদের কথাই বলছে' বলার অধিকারও কোনো পাঠককে দেয় না। আয়াতের নিজের ধরন হলো জিজ্ঞেস করা। আগে সে প্রশ্ন রাখে, কারণের নাম নেয় তার পরে।"
          },
          {
            "en": "The cause it names is not peculiar to Makkah. Beliefs and hopes still reach us along the roads as-Sa'di lists: someone we respect recommends a thing, others make it look good, and repetition turns it into a conviction that nobody remembers testing. So the order of the verse makes a usable habit. Is there a reason for this? Has Allah said it? If the only answer is that we have always told one another so, it is time to look again, however dear the hope has become.",
            "bn": "যে কারণের কথা আয়াত বলে, তা শুধু মক্কার নয়। সা'দী যে পথগুলোর কথা বলেছেন, আমাদের বিশ্বাস আর আশাও আজ সেসব পথেই আসে। শ্রদ্ধার কেউ একটা জিনিসের কথা বলেন, অন্যরা সেটাকে সুন্দর করে তোলে, আর বারবার শুনতে শুনতে তা এমন দৃঢ় ধারণা হয়ে যায় যে কবে যাচাই করেছিলাম, কারো মনে থাকে না। আয়াতের প্রশ্নের ক্রমটা তাই কাজে লাগানোর মতো অভ্যাস। এর পক্ষে কি কোনো যুক্তি আছে? আল্লাহ কি এ কথা বলেছেন? জবাব যদি শুধু এই হয় যে আমরা বরাবর একে অন্যকে এমনই বলে এসেছি, তবে আশাটা যত প্রিয়ই হোক, আবার ভেবে দেখার সময় হয়েছে।"
          },
          {
            "en": "Nor does the surah leave a person without hope. Near its opening, in 35:5, it says that the promise of Allah is true, and warns in the same breath against being deluded. Read together, the two verses sort promises by who makes them and what stands under them. And the passage goes straight on, in 35:41, to the One who holds the heavens and the earth. What people promise one another may have no root. What Allah has promised rests on Him, and it can be believed, worked for and waited for.",
            "bn": "সূরাটি মানুষকে আশাহীন করেও ছেড়ে দেয় না। শুরুর দিকেই, ৩৫:৫ আয়াতে, সে বলে আল্লাহর ওয়াদা সত্য, আর একই নিঃশ্বাসে ধোঁকায় পড়া থেকে সাবধান করে। আয়াত দুটি পাশাপাশি পড়লে ওয়াদা চেনার একটা উপায় মেলে: কে দিচ্ছে, আর তার নিচে কী আছে। আর আমাদের এই আয়াতের ঠিক পরে, ৩৫:৪১ আয়াতে আসে তাঁর কথা, যিনি আসমান ও যমীনকে ধরে রাখেন। মানুষ একে অন্যকে যে আশ্বাস দেয়, তার শিকড় না-ও থাকতে পারে। আল্লাহর ওয়াদার ভিত্তি তিনি নিজে। সে ওয়াদায় বিশ্বাস রাখা যায়, তার জন্য কাজ করা যায়, অপেক্ষাও করা যায়।"
          }
        ]
      }
    ]
  },
  "35:41": {
    "sections": [
      {
        "h": {
          "en": "After Gods Who Create Nothing",
          "bn": "অক্ষম উপাস্যদের পরের কথা"
        },
        "p": [
          {
            "en": "Inna Allaha yumsiku s-samawati wa-l-arda an tazula: indeed Allah holds the heavens and the earth, lest they cease. The verse before it, 35:40, tells the Prophet ﷺ to put a question to those who call on partners besides Allah: show me what they have created of the earth, or do they have a share in the heavens? Al-Qurtubi reads the link directly. Having shown that their gods cannot create anything of the heavens and the earth, the verse shows that it is Allah who created them and holds them.",
            "bn": "ইন্নাল্লাহা ইউমসিকুস সামাওয়াতি ওয়াল আরদা আন তাযূলা: নিশ্চয়ই আল্লাহ আসমান ও যমীনকে ধরে রাখেন, যাতে সেগুলো সরে না যায়। এর আগের আয়াত, ৩৫:৪০, নবী ﷺ-কে বলছে, যারা আল্লাহকে বাদ দিয়ে শরীকদের ডাকে তাদের প্রশ্ন করুন: দেখাও তো, তারা যমীনের কী সৃষ্টি করেছে? নাকি আসমানে তাদের কোনো অংশ আছে? কুরতুবী দুই আয়াতের যোগসূত্র সরাসরি ধরেন। তাদের উপাস্যরা আসমান-যমীনের কিছুই সৃষ্টি করতে পারে না, এটা দেখানোর পর আয়াতটি দেখায়, এ দুটোর স্রষ্টা আর ধারক আল্লাহই।"
          },
          {
            "en": "From this he draws a general rule: no event comes into being except by His bringing it into being, and nothing lasts except by His keeping it. Ibn Kathir, whose abridged English edition treats 35:40 and 35:41 as one passage, begins in the same place, with the mighty power by which the heavens and the earth stand by His command, and the holding force He placed in them. He then sets the verse beside 22:65 and 30:25, a pairing the articles on those two verses already lay out.",
            "bn": "এখান থেকে তিনি একটি সাধারণ নীতি টানেন: তিনি অস্তিত্বে না আনলে কোনো ঘটনা অস্তিত্বে আসে না, আর তিনি টিকিয়ে না রাখলে কিছুই টিকে থাকে না। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৩৫:৪০ ও ৩৫:৪১-কে এক অংশ হিসেবে পড়ে। তিনিও শুরু করেন একই জায়গা থেকে: সেই মহাশক্তি, যার বলে আসমান ও যমীন তাঁর হুকুমে দাঁড়িয়ে আছে, আর ধরে রাখার সেই শক্তি, যা তিনি এ দুটোর মধ্যে রেখেছেন। তারপর তিনি আয়াতটিকে ২২:৬৫ ও ৩০:২৫-এর পাশে রাখেন। সেই দুই আয়াতের লেখায় এই জোড়ার কথা আগেই এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Lest They Shake Loose",
          "bn": "টলে যাওয়ার আশঙ্কা থেকে"
        },
        "p": [
          {
            "en": "What does an tazula mean here? Qatada, in a report at-Tabari carries, glosses it as from their place, and at-Tabari's own paraphrase is lest they cease from their places; al-Muyassar says the same. Al-Baghawi writes kay-la tazula, so that they do not cease. Ibn Kathir sharpens the picture: an tadtariba 'an amakinihima, lest they shake loose from their places. Across these sources, then, zawal is a leaving of one's place, and the holding is what keeps them where they are.",
            "bn": "আন তাযূলা কথাটির মানে কী? তাবারীর আনা এক বর্ণনায় কাতাদা এর ব্যাখ্যা দেন: নিজের জায়গা থেকে। তাবারী নিজে লেখেন, যাতে সেগুলো নিজ নিজ স্থান থেকে সরে না যায়। মুয়াসসারও একই কথা বলে। বাগাভী লেখেন কাইলা তাযূলা, যেন সরে না যায়। ইবন কাসীর ছবিটা আরও স্পষ্ট করেন: আন তাদতারিবা আন আমাকিনিহিমা, যেন নিজেদের স্থান থেকে টলে না যায়। অর্থাৎ এসব উৎসে যাওয়াল মানে নিজের জায়গা ছেড়ে যাওয়া, আর ধরে রাখা মানে দুটোকেই যার যার জায়গায় রাখা।"
          },
          {
            "en": "Two points of grammar sit under the clause, and a line each is enough. Al-Qurtubi reads the an as standing for out of aversion that they cease, or lest they cease; or, with az-Zajjaj, as carried on the sense, since holding here means preventing, so no word needs to be supplied. And although the heavens are seven and the earths are seven, al-Qurtubi notes, the verse speaks of them as two things, so the pronoun returns to them in the dual, as it does in 21:30.",
            "bn": "বাক্যটির নিচে ব্যাকরণের দুটি কথা আছে, প্রতিটির জন্য এক লাইনই যথেষ্ট। কুরতুবী বলেন, এখানে 'আন'-এর অর্থ সরে যাওয়া অপছন্দ করে, বা যাতে সরে না যায়। অথবা যাজ্জাজের মতে কথাটা অর্থের ওপর চলে: ধরে রাখা এখানে বাধা দেওয়ার অর্থে, তাই বাড়তি কোনো শব্দ ধরে নিতে হয় না। আর কুরতুবী লক্ষ করেন, আসমান সাতটি, যমীনও সাতটি, তবু আয়াত এদের কথা বলেছে দুটি জিনিসের মতো করে, তাই সর্বনামটি দ্বিবচনে ফিরেছে। ২১:৩০ আয়াতেও তাই।"
          }
        ]
      },
      {
        "h": {
          "en": "No Holder Besides Him",
          "bn": "তিনি ছাড়া ধরে রাখার কেউ নেই"
        },
        "p": [
          {
            "en": "Wa-la'in zalata in amsakahuma min ahadin min ba'dihi: and if they should cease, no one could hold them after Him. At-Tabari says la'in stands here in the place of law, were it that, because the two take the same answer; the article on 30:51 sets out his parallel. Al-Farra', as al-Qurtubi reports him, reads it the same way and adds that in here means ma, not: were they to cease, none would hold them. Al-Baghawi and at-Tabari both gloss min ba'dihi as anyone other than Him.",
            "bn": "ওয়া লাইন যালাতা ইন আমসাকাহুমা মিন আহাদিম মিম বা'দিহী: আর যদি সেগুলো সরে যায়, তাঁর পরে কেউ সেগুলোকে ধরে রাখতে পারবে না। তাবারী বলেন, এখানে 'লাইন' বসেছে 'লাও'-এর জায়গায়, কারণ দুটোর জবাব একই ধরনের। ৩০:৫১-এর লেখায় তাঁর দেওয়া দৃষ্টান্তটি আছে। কুরতুবীর বর্ণনায় ফাররাও একইভাবে পড়েন, সঙ্গে যোগ করেন যে এখানে 'ইন' মানে 'মা', অর্থাৎ না: সরে গেলে কেউ ধরে রাখত না। বাগাভী ও তাবারী দুজনেই মিম বা'দিহীর ব্যাখ্যা দেন: তিনি ছাড়া আর কেউ।"
          },
          {
            "en": "Ibn Kathir puts the point in terms of keeping: none is able to make them last and to preserve them except He. As-Sa'di puts it in terms of strength: were they to cease, none of creation could hold them, and every power and strength they have would fail before them. Al-Qurtubi then records a further reading, under qila, it is said, without a name: the ceasing meant is their ceasing on the Day of Resurrection. He sets it after al-Farra' and does not choose between them, and neither does this article.",
            "bn": "ইবন কাসীর কথাটা দেখেন টিকিয়ে রাখার দিক থেকে: এ দুটোকে স্থায়ী রাখা আর রক্ষা করার সাধ্য তিনি ছাড়া কারও নেই। সা'দী দেখেন শক্তির দিক থেকে: সরে গেলে সৃষ্টির কেউ সেগুলো ধরে রাখতে পারত না, তাদের সব শক্তি আর সামর্থ্য অক্ষম হয়ে পড়ত। কুরতুবী এরপর 'বলা হয়' বলে কারও নাম ছাড়াই আরেকটি মত আনেন: এখানে সরে যাওয়া মানে কিয়ামতের দিন সেগুলোর সরে যাওয়া। মতটি তিনি ফাররার মতের পরে রাখেন, দুটোর কোনোটি বেছে নেন না। এ লেখাও বেছে নেয় না।"
          },
          {
            "en": "Ibn Kathir also flags a report that Ibn Abi Hatim placed at this verse. He calls it gharib, indeed munkar, and judges that it is apparently not the Prophet's ﷺ words but one of the rejected Isra'iliyyat, so its content is left out here. Against it he sets 2:255: 'Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth.' He follows that with a hadith from the Two Sahihs, which the article on 6:103 already quotes in full.",
            "bn": "ইবন কাসীর আরও একটি বর্ণনার ব্যাপারে সতর্ক করেন, যা ইবন আবী হাতিম এ আয়াতের অধীনে এনেছেন। তিনি একে গরীব, বরং মুনকার বলেন। তাঁর বিচারে এটি বাহ্যত নবী ﷺ-এর কথাই নয়, বরং প্রত্যাখ্যাত ইসরাঈলী বর্ণনার একটি। তাই এর বিষয়বস্তু এখানে আনা হলো না। এর বিপরীতে তিনি রাখেন ২:২৫৫: 'তাঁকে তন্দ্রা ও নিদ্রা স্পর্শ করে না। আকাশমন্ডলে ও ভূমন্ডলে যা কিছু আছে, তাঁরই।' এরপর তিনি দুই সহীহ গ্রন্থ থেকে একটি হাদীস আনেন, ৬:১০৩-এর লেখায় যা পুরোটাই উদ্ধৃত হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Stability, Benefit and Lessons",
          "bn": "স্থিরতা, উপকার ও শিক্ষা"
        },
        "p": [
          {
            "en": "As-Sa'di opens on what the verse reports: the perfection of His power, the completeness of His mercy, and the breadth of His forbearance and forgiveness. He holds the heavens and the earth from ceasing, and had they ceased, no one of creation could have held them. Yet He decreed that they stay as they were brought into being, and as-Sa'di names what creation gains from that: qarar, a settled place to live on; naf', benefit; and i'tibar, lessons to be drawn.",
            "bn": "সা'দী শুরু করেন আয়াতের খবর দিয়ে: তাঁর ক্ষমতার পূর্ণতা, তাঁর রহমতের পরিপূর্ণতা, আর তাঁর সহনশীলতা ও মাগফিরাতের প্রশস্ততা। তিনি আসমান ও যমীনকে সরে যাওয়া থেকে ধরে রাখেন, সরে গেলে সৃষ্টির কেউ সেগুলো ধরে রাখতে পারত না। তবু তিনি ফয়সালা করেছেন, যেভাবে এদের অস্তিত্বে আনা হয়েছে সেভাবেই থাকবে। এতে সৃষ্টির কী লাভ, সা'দী তা গুনে বলেন: কারার, বসবাসের স্থির জায়গা; নাফ', উপকার; আর ই'তিবার, শিক্ষা নেওয়ার উপকরণ।"
          },
          {
            "en": "Then come two things He wants His servants to know. The first is the greatness of His dominion and the strength of His power, enough to fill their hearts with reverence and glorification, love and honour for Him. The second is the completeness of His forbearance and forgiveness, shown in His giving respite to sinners and not rushing upon the disobedient. In this reading the ground's stillness is something to be read as well as relied on: a daily lesson in the patience of Him who holds it.",
            "bn": "এরপর আসে দুটি বিষয়, যা তিনি চান তাঁর বান্দারা জানুক। প্রথমটি তাঁর রাজত্বের বিশালতা আর তাঁর ক্ষমতার দৃঢ়তা, যা জানলে তাদের অন্তর তাঁর প্রতি ভয়মিশ্রিত সম্মান, মহিমা, ভালোবাসা আর মর্যাদাবোধে ভরে ওঠে। দ্বিতীয়টি তাঁর সহনশীলতা ও মাগফিরাতের পূর্ণতা। গুনাহগারদের তিনি অবকাশ দেন, নাফরমানদের ওপর দ্রুত শাস্তি নিয়ে আসেন না। এ পাঠে মাটির স্থিরতা শুধু ভরসার জিনিস নয়, পড়ার জিনিসও: যিনি একে ধরে রেখেছেন, তাঁর ধৈর্যের প্রতিদিনের পাঠ।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Close on Forbearance",
          "bn": "শেষে কেন সহনশীলতার নাম"
        },
        "p": [
          {
            "en": "Why does a verse about holding the sky end with innahu kana haliman ghafura, He is Forbearing, Forgiving? The commentators give two kinds of answer. The first reads the names as His dealing with people. At-Tabari: forbearing toward those of His creation who associated partners with Him and disbelieved, in leaving off hastening their punishment, and forgiving of the sins of whoever of them repents and turns to faith and to doing what pleases Him. Al-Muyassar: forbearing in delaying punishment from the disbelievers and the disobedient, forgiving to whoever repents.",
            "bn": "আকাশ ধরে রাখার আয়াত কেন শেষ হয় ইন্নাহু কানা হালীমান গাফূরা দিয়ে, নিশ্চয়ই তিনি পরম সহনশীল, পরম ক্ষমাশীল? তাফসীরকারদের জবাব দুই ধরনের। প্রথম ধরনটি নাম দুটিকে মানুষের সঙ্গে তাঁর আচরণ হিসেবে পড়ে। তাবারী বলেন, সৃষ্টির মধ্যে যারা শিরক ও কুফরি করেছে, তাদের শাস্তি তাড়াতাড়ি না দিয়ে তিনি সহনশীল। আর তাদের মধ্যে যে তওবা করে, ঈমানের দিকে ফেরে, তাঁর সন্তুষ্টির কাজে লাগে, তার গুনাহ তিনি মাফ করেন। মুয়াসসার বলে: কাফির ও নাফরমানদের শাস্তি পিছিয়ে দিয়ে তিনি সহনশীল, যে তওবা করে তার প্রতি ক্ষমাশীল।"
          },
          {
            "en": "Ibn Kathir draws the picture in full: He sees His servants disbelieving in Him and disobeying Him, and He forbears, delays, gives respite and does not hasten; and He covers others and forgives. As-Sa'di's version is the most vivid: were He to command the sky, it would pelt them, and were He to permit the earth, it would swallow them; but His forgiveness, His forbearance and His generosity encompassed them. The same pair of names closes 17:44 and 42:5, and the articles on those verses take up that echo.",
            "bn": "ইবন কাসীর ছবিটা পুরো আঁকেন: তিনি দেখেন, তাঁর বান্দারা তাঁকে অস্বীকার করছে, তাঁর নাফরমানি করছে। তবু তিনি সহ্য করেন, পিছিয়ে দেন, অবকাশ দেন, তাড়াহুড়া করেন না। আর অন্যদের দোষ ঢেকে রাখেন, মাফ করে দেন। সা'দীর কথাটি সবচেয়ে জীবন্ত: তিনি আকাশকে হুকুম দিলে আকাশ তাদের ওপর কঙ্কর বর্ষণ করত, যমীনকে অনুমতি দিলে যমীন তাদের গিলে ফেলত। কিন্তু তাঁর মাগফিরাত, সহনশীলতা আর দয়া তাদের ঘিরে রেখেছে। এই দুটি নাম দিয়েই শেষ হয় ১৭:৪৪ ও ৪২:৫, আর সেই আয়াতগুলোর লেখায় এই মিলের কথা এসেছে।"
          },
          {
            "en": "The second kind of answer ties the names to the holding itself. Al-Baghawi raises the question outright: if it is asked what the mention of forbearance means here, it is said that the heavens and the earth had set themselves on punishing the disbelievers, and Allah held them back from ceasing, by His forbearance and forgiveness, rather than hasten the punishment upon them. On this reading the holding is itself the forbearance. The article sets the two answers side by side and leaves them there.",
            "bn": "দ্বিতীয় ধরনের জবাব নাম দুটিকে ধরে রাখার কাজের সঙ্গেই বেঁধে দেয়। বাগাভী প্রশ্নটা সরাসরি তোলেন: যদি জিজ্ঞেস করা হয়, এখানে সহনশীলতার উল্লেখ কেন? জবাব হলো, আসমান ও যমীন কাফিরদের শাস্তি দিতে উদ্যত হয়েছিল। আল্লাহ নিজের সহনশীলতা ও ক্ষমায় সেগুলোকে সরে যাওয়া থেকে আটকে রেখেছেন, তাদের ওপর তাড়াতাড়ি শাস্তি না এনে। এ পাঠে ধরে রাখাটাই সহনশীলতা। দুটি জবাব এ লেখা পাশাপাশি রেখে দেয়, কোনোটির পক্ষ নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "When Heaven Nearly Gave Way",
          "bn": "আসমান যখন প্রায় সরে যাচ্ছিল"
        },
        "p": [
          {
            "en": "Al-Qurtubi carries the second answer further. Some people of ta'wil, he reports, take the meaning to be that Allah holds the heavens and the earth from ceasing because of the disbelief of the disbelievers and their saying that Allah has taken a son. Al-Kalbi goes further and makes it a cause of revelation: when the two sayings recorded in 9:30 were spoken, the heavens and the earth nearly left their places, Allah held them, and this verse came down. Al-Qurtubi gives that as al-Kalbi's word alone, and this article does not treat it as an established cause.",
            "bn": "কুরতুবী দ্বিতীয় জবাবটিকে আরও এগিয়ে নেন। তিনি জানান, তাফসীরকারদের কেউ কেউ অর্থ করেন এভাবে: কাফিরদের কুফর আর 'আল্লাহ সন্তান গ্রহণ করেছেন' তাদের এই কথার কারণে আসমান-যমীন যাতে সরে না যায়, আল্লাহ সেগুলো ধরে রাখেন। কালবী আরও এক ধাপ এগিয়ে একে নাযিলের কারণ বানান: ৯:৩০-এ উল্লিখিত দুটি কথা যখন বলা হলো, আসমান ও যমীন নিজেদের জায়গা ছেড়ে যাওয়ার উপক্রম হলো, আল্লাহ সেগুলো ধরে রাখলেন, আর এ আয়াত নাযিল হলো। কুরতুবী এটা শুধু কালবীর কথা হিসেবেই আনেন, আর এ লেখা একে নাযিলের প্রতিষ্ঠিত কারণ হিসেবে ধরে না।"
          },
          {
            "en": "Al-Qurtubi compares 19:89 and 19:90, where the claim of a son is an atrocious thing from which the heavens almost rupture; the article on 19:90 covers that passage. One thing must be said plainly. The verse speaks of a saying and of Allah's forbearance toward those who said it, and the forbearance is His alone. It addresses, blames and licenses nothing against any Jewish or Christian community of today or any living person, and it gives no one a warrant to read an earthquake or a storm as a verdict on a people.",
            "bn": "কুরতুবী তুলনা টানেন ১৯:৮৯ ও ১৯:৯০-এর সঙ্গে, যেখানে সন্তানের দাবিকে বলা হয়েছে ভয়ানক বিষয়, যার কারণে আকাশ বিদীর্ণ হওয়ার উপক্রম হয়। ১৯:৯০-এর লেখায় সে অংশের আলোচনা আছে। একটি কথা সোজাসুজি বলা দরকার। আয়াতটি একটি কথা আর যারা তা বলেছিল তাদের প্রতি আল্লাহর সহনশীলতার কথা বলে, আর সহনশীলতা কেবল তাঁরই। আজকের কোনো ইহুদি বা খ্রিস্টান সম্প্রদায়, কিংবা জীবিত কোনো মানুষকে এ আয়াত সম্বোধন করে না, দোষী করে না, তাদের বিরুদ্ধে কিছুর অনুমতিও দেয় না। ভূমিকম্প বা ঝড়কে কোনো জাতির বিরুদ্ধে রায় হিসেবে পড়ার অধিকারও কাউকে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Does the Sky Turn?",
          "bn": "আকাশ কি ঘুরছে?"
        },
        "p": [
          {
            "en": "At-Tabari brings a report through al-A'mash from Abu Wa'il. A man came to 'Abdullah ibn Mas'ud, who asked where he had come from. From Syria. Whom did you meet? Ka'b. What did Ka'b tell you? That the heavens turn on the shoulder of an angel. Did you believe him or call him a liar? Neither. Ibn Mas'ud said he wished the man had ransomed himself from that journey with his camel and its saddle: Ka'b has lied; Allah says, and he recited this verse. Ibn Kathir calls the chain sound to Ka'b and to Ibn Mas'ud.",
            "bn": "তাবারী আ'মাশের সূত্রে আবূ ওয়াইল থেকে একটি বর্ণনা আনেন। এক লোক আবদুল্লাহ ইবন মাসউদ (রাঃ)-এর কাছে এল। তিনি জিজ্ঞেস করলেন, কোথা থেকে এলে? শাম থেকে। কার সঙ্গে দেখা হলো? কা'বের সঙ্গে। কা'ব কী বললেন? বললেন, আসমানগুলো এক ফেরেশতার কাঁধের ওপর ঘোরে। তুমি কি তাঁকে সত্য বলে মেনেছ, নাকি মিথ্যা বলেছ? কোনোটাই না। ইবন মাসউদ (রাঃ) বললেন, ভালো হতো যদি তুমি নিজের উট আর তার জিন দিয়ে ওই সফর থেকে নিজেকে ছাড়িয়ে নিতে। কা'ব মিথ্যা বলেছেন, আল্লাহ বলছেন, বলে তিনি এ আয়াত পড়লেন। ইবন কাসীর বলেন, কা'ব ও ইবন মাসউদ (রাঃ) পর্যন্ত সনদটি সহীহ।"
          },
          {
            "en": "A second chain, through Ibrahim, has Jundab al-Bajali make the journey. In at-Tabari's wording Ka'b told him that the sky sits on a pivot like a millstone's pivot, and the pivot is a column on an angel's shoulder. Ibn Mas'ud recited the verse and said: kafa biha zawalan an tadur, it is ceasing enough for them that they turn. Al-Qurtubi's version of the same report ends: the heavens do not turn, and if they turned they would have ceased. He adds that something similar comes from Ibn 'Abbas.",
            "bn": "ইবরাহীমের সূত্রে আরেকটি বর্ণনায় সফরটি করেন জুনদুব আল-বাজালী। তাবারীর ভাষ্যে কা'ব তাঁকে বলেছিলেন, আকাশ যাঁতার কীলকের মতো এক কীলকের ওপর আছে, আর কীলকটি এক ফেরেশতার কাঁধে রাখা একটি খুঁটি। ইবন মাসউদ (রাঃ) আয়াতটি পড়লেন, তারপর বললেন: কাফা বিহা যাওয়ালান আন তাদূর, ঘুরতে থাকাই তো সরে যাওয়ার জন্য যথেষ্ট। কুরতুবীর বর্ণনায় একই ঘটনার শেষ কথা: আসমান ঘোরে না, ঘুরলে তো সরেই যেত। তিনি যোগ করেন, ইবন আব্বাস (রাঃ) থেকেও এ রকম কথা এসেছে।"
          },
          {
            "en": "Ibn Kathir found the same report in Ibn Muzayn's Siyar al-fuqaha', followed by Malik's statement that the sky does not turn. Malik argued from this verse and from a hadith about a door of repentance in the west, which Ibn Kathir says is in the Sahih, without naming which. Ma'arif al-Qur'an reads the verse differently: the holding does not mean that their movement was stopped, but that they are held from moving askance, as an tazula, leaving their existing state, bears out. So, it concludes, the verse gives no evidence on either side as to whether the skies move or stand still. This article takes neither side.",
            "bn": "ইবন কাসীর একই বর্ণনা পেয়েছেন ইবন মুযাইনের সিয়ারুল ফুকাহা গ্রন্থে, আর তার পরেই মালিকের এই কথা: আকাশ ঘোরে না। মালিক দলিল দেন এ আয়াত দিয়ে, আর পশ্চিমে তওবার এক দরজা নিয়ে একটি হাদীস দিয়ে। ইবন কাসীর বলেন হাদীসটি সহীহতে আছে, তবে কোন সহীহ, তা বলেন না। মাআরিফুল কুরআন আয়াতটি অন্যভাবে পড়ে: ধরে রাখার মানে এ নয় যে এদের চলা থামিয়ে দেওয়া হয়েছে। মানে হলো, বাঁকা হয়ে সরে যাওয়া থেকে ধরে রাখা, যেমনটা আন তাযূলা, অর্থাৎ বর্তমান অবস্থা ছেড়ে যাওয়া, শব্দটি বোঝায়। তাই আকাশ চলে না স্থির, এ নিয়ে আয়াতে কোনো পক্ষেরই প্রমাণ নেই। এ লেখা কোনো পক্ষ নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ground You Did Not Build",
          "bn": "যে মাটি আপনি গড়েননি"
        },
        "p": [
          {
            "en": "What does the verse ask of a reader? First, to notice. The ground that holds still under every step and the sky that stays overhead are held, and held by One alone; set beside the partners of 35:40, who created nothing, that contrast is the argument. Whatever a person leans on in place of Allah cannot hold the heavens, and on al-Qurtubi's rule it does not even last except by His keeping it. The answer to the challenge of the verse before is not a debate. It is a sky that has not fallen.",
            "bn": "পাঠকের কাছে আয়াতটি কী চায়? প্রথমে, খেয়াল করা। প্রতিটি পদক্ষেপের নিচে যে মাটি স্থির থাকে, মাথার ওপর যে আকাশ টিকে থাকে, সেগুলোকে ধরে রাখা হয়েছে, আর ধরে রেখেছেন একজনই। ৩৫:৪০-এর সেই শরীকদের পাশে এটা রাখুন, যারা কিছুই সৃষ্টি করেনি। এই বৈপরীত্যই যুক্তি। আল্লাহকে ছেড়ে মানুষ যার ওপর ভর দেয়, সে আসমান ধরে রাখতে পারে না। কুরতুবীর নীতিতে সে নিজেও টিকে থাকে কেবল তাঁর টিকিয়ে রাখায়। আগের আয়াতের চ্যালেঞ্জের জবাব কোনো বিতর্ক নয়। জবাব হলো, আকাশ এখনো ভেঙে পড়েনি।"
          },
          {
            "en": "Second, to read the delay rightly. The surah returns to it in 35:45: were Allah to take people to task for what they earned, He would not leave a creature on the earth, 'But He defers them for a specified term.' At-Tabari's forgiveness is for whoever repents and turns back; the respite as-Sa'di names is time given, and 35:45 says it runs to a term. Just before this passage, 35:39 has said what disbelief adds to its people. The holding goes on today. What is done with the time is each reader's to answer.",
            "bn": "দ্বিতীয়ত, বিলম্বটা ঠিকভাবে বোঝা। সূরাটি ৩৫:৪৫-এ আবার সে কথায় ফেরে: মানুষকে তাদের কৃতকর্মের জন্য আল্লাহ পাকড়াও করলে যমীনের ওপর একটি প্রাণীও রেহাই পেত না, 'কিন্তু তিনি তাদের জন্য একটা নির্ধারিত কাল পর্যন্ত সময় বিলম্বিত করেন।' তাবারীর কথায় মাগফিরাত তার জন্য, যে তওবা করে ফিরে আসে। সা'দী যে অবকাশের কথা বলেন, তা দেওয়া সময়, আর ৩৫:৪৫ বলে সে সময় চলে একটা নির্ধারিত মেয়াদ পর্যন্ত। এ অংশের ঠিক আগে ৩৫:৩৯ বলেছে, কুফর তার লোকদের কী বাড়িয়ে দেয়। ধরে রাখা আজও চলছে। সময়টা দিয়ে কী করা হবে, তার জবাব প্রত্যেক পাঠকের নিজের।"
          }
        ]
      }
    ]
  },
  "35:42": {
    "sections": [
      {
        "h": {
          "en": "The Oath They Swore",
          "bn": "যে কসম তারা খেয়েছিল"
        },
        "p": [
          {
            "en": "The verse opens on a vow. Wa-aqsamu billahi jahda aymanihim: they swore by Allah with the utmost strength of their oaths. At-Tabari reads jahda aymanihim as the most emphatic oaths a person can take, swearing to the very limit and exhausting the force of the words. This was no passing remark made in the heat of a conversation. The idolaters of Makka bound themselves before Allah with the heaviest language their tongues could reach, pledging that their own conduct, once a guide appeared, would outstrip everyone who had gone before them.",
            "bn": "আয়াতটি শুরু হয় এক অঙ্গীকার দিয়ে। ওয়া আকসামু বিল্লাহি জাহদা আইমানিহিম: তারা আল্লাহর নামে সবচেয়ে শক্ত কসম খেল। তাবারী বলেন, জাহদা আইমানিহিম মানে একজন মানুষ যতটা জোরালো কসম খেতে পারে তার চূড়ান্ত রূপ, কথার সব জোর নিংড়ে শেষ সীমা পর্যন্ত কসম। এটা হালকা কোনো কথা ছিল না, আলাপের উত্তাপে বলে ফেলা কথা নয়। মক্কার মুশরিকরা নিজেদের জিভে যে ভারী ভাষা আনতে পারত তার সবটা দিয়ে আল্লাহর সামনে অঙ্গীকার করল যে পথপ্রদর্শক এলে তাদের নিজেদের চালচলন আগের সবাইকে ছাড়িয়ে যাবে।"
          },
          {
            "en": "As-Sa'di describes the same scene: an oath they laboured over, loaded with the most solemn wording. And the commentators are agreed on its timing. They made this pledge before Allah sent His Messenger, while they were still outside the whole affair. The content of the vow was bold: that if a warner ever reached them, they would walk the path of truth more readily, and accept what he brought more fully, than any of the nations that had passed away before them. They set themselves a standard and named it aloud.",
            "bn": "সা'দীও একই দৃশ্য আঁকেন: অনেক খেটেখুটে খাওয়া এক কসম, সবচেয়ে গুরুগম্ভীর শব্দে ভরা। আর এর সময় নিয়ে তাফসীরকারেরা একমত। আল্লাহ তাঁর রাসূল পাঠানোর আগেই তারা এই কসম খেয়েছিল, তখনো পুরো ব্যাপারটা থেকে তারা দূরে। কসমের কথাগুলো ছিল দুঃসাহসী: কোনো সতর্ককারী কখনো তাদের কাছে এলে, তাদের আগে গত হওয়া যেকোনো জাতির চেয়ে তারা আরও সহজে সত্যের পথ ধরবে, আর তিনি যা আনবেন তা আরও পুরোপুরি মেনে নেবে। নিজেদের জন্য একটা মাপকাঠি তারা নিজেরাই ঠিক করল, আর মুখ ফুটে তা ঘোষণাও করল।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Warner Came",
          "bn": "সতর্ককারী আসার আগে"
        },
        "p": [
          {
            "en": "Why did they swear such a thing? Al-Qurtubi and al-Baghawi give the setting. Word had reached the Arabs that the People of the Book, the Jews and the Christians, had been sent messengers and had denied them. The Arabs found this contemptible. Al-Baghawi reports that they said, may Allah curse the Jews and the Christians: messengers came to them and they called them liars. From that scorn grew their confidence. They were sure they would never fail as those earlier communities had failed.",
            "bn": "এমন কসম তারা কেন খেল? কুরতুবী আর বাগাভী এর পটভূমি দেন। আরবদের কানে এসেছিল যে আহলে কিতাব, অর্থাৎ ইহুদি ও খ্রিষ্টানদের কাছে রাসূল পাঠানো হয়েছিল, আর তারা তাঁদের অস্বীকার করেছিল। আরবদের কাছে এটা ছিল ঘৃণ্য। বাগাভী বলেন, তারা বলত, আল্লাহ ইহুদি-খ্রিষ্টানদের লানত করুন: তাদের কাছে রাসূলরা এলেন, আর তারা তাঁদের মিথ্যুক বলল। এই অবজ্ঞা থেকেই জন্ম নিল তাদের আত্মবিশ্বাস। তারা নিশ্চিত ছিল, আগের ওই সম্প্রদায়গুলো যেভাবে ব্যর্থ হয়েছে তারা কখনো সেভাবে ব্যর্থ হবে না।"
          },
          {
            "en": "Al-Qurtubi adds a further detail. The Arabs used to long for a messenger of their own, as the messengers had come among the Children of Israel. So the oath carried a real yearning inside it: give us what they were given, and watch how much better we will answer. Al-Qurtubi closes the thought with the turn the verse itself makes. When the very thing they had wished for arrived, a warner from among themselves, they shied away from him and would not believe. The longing and the refusal belonged to the same people.",
            "bn": "কুরতুবী আরেকটি কথা যোগ করেন। আরবরা নিজেদের মধ্য থেকে একজন রাসূলের আকাঙ্ক্ষা করত, যেমন বনী ইসরাইলের মধ্যে রাসূলরা এসেছিলেন। তাই কসমের ভেতরে লুকিয়ে ছিল সত্যিকারের এক আকুতি: তাদের যা দেওয়া হয়েছিল আমাদেরও তা দাও, দেখো আমরা কত ভালোভাবে সাড়া দিই। কুরতুবী আয়াতটির নিজের মোড় দিয়েই কথা শেষ করেন। যা তারা চেয়েছিল ঠিক সেটিই যখন এল, নিজেদের মধ্য থেকেই এক সতর্ককারী, তারা তাঁর কাছ থেকে পিছিয়ে গেল, বিশ্বাস করল না। আকাঙ্ক্ষা আর অস্বীকার, দুটোই ছিল একই লোকের।"
          },
          {
            "en": "There is a cruel symmetry here that al-Qurtubi's reading exposes. The Arabs had turned the failure of earlier nations into proof of their own superiority. They did not say, those people fell, so let us fear for ourselves; they said, those people fell, so we must be made of better stuff. Contempt for another's failure is a poor base for real obedience. The moment their turn came, the same weakness they had mocked surfaced in them, only louder, because they had sworn so loudly that it never would.",
            "bn": "কুরতুবীর ব্যাখ্যায় এখানে এক নির্মম মিল ধরা পড়ে। আগের জাতিগুলোর ব্যর্থতাকে আরবরা বানিয়ে নিয়েছিল নিজেদের শ্রেষ্ঠত্বের প্রমাণ। তারা বলেনি, ওরা পড়ে গেছে, তাই আমরা নিজেদের নিয়ে ভয় করি। বরং বলেছিল, ওরা পড়ে গেছে, তাই আমরা নিশ্চয়ই আরও ভালো মাটিতে গড়া। অন্যের ব্যর্থতাকে তুচ্ছ করার ওপর সত্যিকারের আনুগত্যের ভিত দাঁড়ায় না। যেই তাদের পালা এল, যে দুর্বলতা নিয়ে তারা ঠাট্টা করত সেটিই তাদের মধ্যে মাথা তুলল, আরও জোরে, কারণ তা কখনো হবে না বলে তারা এত জোরে কসম খেয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Guided Past Which Peoples",
          "bn": "কাদের চেয়ে বেশি হেদায়েত"
        },
        "p": [
          {
            "en": "What did 'more guided than any of the nations' mean? Most of the commentators read it narrowly. Al-Muyassar, as-Sa'di and al-Baghawi all take the nations here to be the Jews and the Christians in particular, the communities the Arabs had just finished faulting. The sense is pointed: we will be better guided than the very people we scorned for wasting their guidance. On this reading the oath is a direct comparison against named predecessors, and that is exactly what makes its later collapse so bitter.",
            "bn": "'যেকোনো জাতির চেয়ে বেশি হেদায়েতপ্রাপ্ত' কথাটার মানে কী? বেশির ভাগ তাফসীরকার একে সীমিত অর্থে নেন। মুয়াসসার, সা'দী আর বাগাভী তিনজনই এখানে জাতি বলতে বিশেষভাবে ইহুদি ও খ্রিষ্টানদের বোঝেন, যাদের দোষ ধরা আরবরা সবে শেষ করেছিল। কথাটার ধার স্পষ্ট: হেদায়েত নষ্ট করার জন্য যাদের আমরা তুচ্ছ করেছি, তাদের চেয়েই আমরা বেশি হেদায়েত পাব। এই ব্যাখ্যায় কসমটা ছিল নির্দিষ্ট পূর্বসূরিদের সঙ্গে সরাসরি তুলনা, আর ঠিক এ কারণেই পরে এর ভেঙে পড়া এত তেতো।"
          },
          {
            "en": "Ibn Kathir records a wider reading. Citing ad-Dahhak and others, he takes 'any of the nations' to mean all of the communities to whom messengers had ever been sent, not the People of the Book alone. On this view the Arabs were measuring themselves against the whole record of humankind under prophecy and claiming to top it. The two readings do not cancel each other; they differ only in scope. Whether the boast was against the People of the Book or against every nation before them, it was a boast, and the warner would expose it.",
            "bn": "ইবন কাসীর আরও ব্যাপক একটি ব্যাখ্যা উল্লেখ করেন। দাহহাক ও অন্যদের বরাতে তিনি 'যেকোনো জাতি' বলতে বোঝেন এমন সব সম্প্রদায়কে, যাদের কাছে কখনো রাসূল পাঠানো হয়েছিল, শুধু আহলে কিতাবকে নয়। এই মতে আরবরা নিজেদের মাপছিল নবুয়তের আলো পাওয়া গোটা মানবজাতির ইতিহাসের সঙ্গে, আর দাবি করছিল সবাইকে ছাড়িয়ে যাবে। দুই ব্যাখ্যা একটি আরেকটিকে বাতিল করে না; পার্থক্য কেবল পরিধিতে। বড়াইটা আহলে কিতাবের সঙ্গে হোক বা তাদের আগের সব জাতির সঙ্গে, বড়াই তো বড়াই-ই, আর সতর্ককারী এসে তা ফাঁস করে দিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Warner Came",
          "bn": "যখন সতর্ককারী এলেন"
        },
        "p": [
          {
            "en": "Then came the hinge of the verse: falamma ja'ahum nadhir, but when a warner came to them. Ibn Kathir identifies the warner plainly as Muhammad, peace be upon him, carrying the clear Qur'an that had been revealed to him. And the result was not a little guidance, not even a neutral pause. Ma zadahum illa nufuran: it increased them in nothing but aversion. The very arrival that was supposed to make them the best-guided of all peoples moved them in the opposite direction instead. The thing they had sworn they would welcome, they turned and fled.",
            "bn": "তারপর আসে আয়াতের মোড়: ফালাম্মা জা-আহুম নাযীর, কিন্তু যখন তাদের কাছে সতর্ককারী এলেন। ইবন কাসীর সোজাসুজি বলেন, এই সতর্ককারী হলেন মুহাম্মদ ﷺ, যিনি তাঁর ওপর নাজিল হওয়া স্পষ্ট কুরআন নিয়ে এসেছিলেন। এতে তারা সামান্য হেদায়েতও পেল না, এমনকি যেমন ছিল তেমন থমকেও রইল না। মা যাদাহুম ইল্লা নুফূরা: এ তাদের বিমুখতা ছাড়া আর কিছুই বাড়াল না। যে আগমন তাদের সব জাতির মধ্যে সবচেয়ে বেশি হেদায়েতপ্রাপ্ত করার কথা ছিল, সেটাই তাদের ঠেলে দিল উল্টো দিকে। যা তারা সাদরে বরণ করবে বলে কসম খেয়েছিল, তা থেকেই তারা মুখ ফিরিয়ে পালাল।"
          },
          {
            "en": "The commentators weigh the word nufur. At-Tabari glosses it as aversion and flight together: the coming of the warner added to them not belief or the following of truth but a bolting away from it. Al-Baghawi reads it as a growing distance from guidance. As-Sa'di goes further still. They did not merely fail to become better than other nations; they did not even hold at the misguidance they already had. The warner's arrival drove them into fresh error, insolence and stubbornness, piled on top of the old.",
            "bn": "নুফূর শব্দটির অর্থ নিয়ে তাফসীরকারেরা ভেবেছেন। তাবারী এর অর্থ করেন বিমুখতা আর পালিয়ে যাওয়া, দুটো একসঙ্গে: সতর্ককারীর আগমন তাদের ঈমান বা সত্যের অনুসরণ বাড়ায়নি, বাড়িয়েছে সত্য থেকে ছিটকে পালানো। বাগাভীর মতে এর মানে হেদায়েত থেকে ক্রমে আরও দূরে সরে যাওয়া। সা'দী আরও এক ধাপ এগিয়ে যান। অন্য জাতির চেয়ে ভালো হতে না পারাই শুধু নয়, আগে যে গোমরাহিতে ছিল সেখানেও তারা থেমে থাকেনি। সতর্ককারীর আগমন তাদের ঠেলে দিল নতুন ভ্রান্তি, ঔদ্ধত্য আর গোঁয়ার্তুমির দিকে, পুরোনোগুলোর ওপর আরও স্তূপ হয়ে।"
          },
          {
            "en": "Notice what did not happen. The warner did not bring confusion, or a hard doctrine, or a demand they could not meet. He brought, in Ibn Kathir's words, the clear Qur'an. The clearer the call, the sharper their recoil. This is the frightening shape of nufur: it is not caused by a weak argument but provoked by its strength. When the truth is plain and still unwelcome, the problem has moved from the mind to the will, and no further evidence will fix a thing the heart has already decided to refuse.",
            "bn": "খেয়াল করুন, কী ঘটেনি। সতর্ককারী কোনো বিভ্রান্তি আনেননি, কঠিন কোনো মতবাদ আনেননি, তাদের সাধ্যের বাইরে কোনো দাবিও করেননি। ইবন কাসীরের ভাষায়, তিনি এনেছিলেন স্পষ্ট কুরআন। ডাক যত স্পষ্ট, তাদের পিছিয়ে যাওয়া তত তীব্র। নুফূরের ভয়ের দিকটা এখানেই: যুক্তি দুর্বল বলে এটা জন্মায় না, যুক্তি জোরালো বলেই জেগে ওঠে। সত্য পরিষ্কার, তবু মন তা চায় না: তখন সমস্যাটা আর বোঝার নয়, চাওয়ার। অন্তর যা ফিরিয়ে দেবে বলে ঠিক করে ফেলেছে, নতুন কোনো প্রমাণ দিয়ে তা আর সারানো যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Echoes in Other Surahs",
          "bn": "অন্য সূরায় এর প্রতিধ্বনি"
        },
        "p": [
          {
            "en": "Ibn Kathir reads this verse against a pattern the Qur'an names elsewhere. In 6:156 and 6:157 Allah warns the Arabs not to excuse themselves by saying the Book was sent only to two communities before them, or to claim that had the Book come to them they would have been better guided than those communities. The answer there is the same as here: a clear proof has now come to you, so who does greater wrong than one who denies it? The excuse is retired before it can be made.",
            "bn": "ইবন কাসীর এ আয়াতকে পড়েন কুরআনেরই অন্যত্র বলা এক ছকের সঙ্গে মিলিয়ে। ৬:১৫৬ ও ৬:১৫৭ আয়াতে আল্লাহ আরবদের সতর্ক করেন, তারা যেন এই অজুহাত না দেয় যে কিতাব কেবল তাদের আগের দুই সম্প্রদায়ের ওপর নাজিল হয়েছিল, কিংবা এই দাবি না করে যে কিতাব তাদের কাছে এলে তারা ওই সম্প্রদায়গুলোর চেয়ে বেশি হেদায়েত পেত। সেখানকার জবাবও এখানকার মতোই: এখন তোমাদের কাছে স্পষ্ট প্রমাণ এসে গেছে, তাহলে যে তা অস্বীকার করে তার চেয়ে বড় জালিম আর কে? অজুহাতটা মুখে আসার আগেই বাতিল হয়ে গেছে।"
          },
          {
            "en": "The second echo is sharper still. In 37:167 to 37:170 Allah reports that the pagans used to say: if only we had a reminder from the men of old, we would surely be the sincere servants of Allah. The condition they set was exactly the Quraysh condition: give us what the earlier peoples were given and we will outdo them. Then the reminder came. Ibn Kathir finishes the citation in Allah's own words, but they disbelieved in it, so they will come to know. The verse before us watches that disbelief arrive on schedule.",
            "bn": "দ্বিতীয় প্রতিধ্বনিটি আরও ধারালো। ৩৭:১৬৭ থেকে ৩৭:১৭০ আয়াতে আল্লাহ জানান, মুশরিকরা বলত: পূর্ববর্তীদের মতো আমাদের কাছেও যদি কোনো উপদেশ আসত, আমরা অবশ্যই আল্লাহর একনিষ্ঠ বান্দা হতাম। তাদের শর্তটা হুবহু কুরাইশের শর্ত: আগের জাতিগুলোকে যা দেওয়া হয়েছিল আমাদের তা দাও, আমরা তাদের ছাড়িয়ে যাব। তারপর উপদেশ এল। ইবন কাসীর আল্লাহরই কথা দিয়ে উদ্ধৃতি শেষ করেন: কিন্তু তারা তা অস্বীকার করল, শীঘ্রই তারা জানতে পারবে। আর আমাদের সামনের আয়াতে দেখা যায়, সেই অস্বীকার ঠিক সময়মতোই এসে হাজির।"
          }
        ]
      },
      {
        "h": {
          "en": "An Oath and a Heart",
          "bn": "কসম আর অন্তর"
        },
        "p": [
          {
            "en": "No sound report ties a specific hadith to this verse, so what follows is a general principle, not a narration about it. In Sahih al-Bukhari, 'Umar ibn al-Khattab reports that the Prophet, peace be upon him, said: the reward of deeds depends upon the intentions, and every person shall have only what he intended. The oath in this verse was loud on the tongue. What Allah weighs is what sits beneath it. An intention sworn before witnesses can still be empty, and the day of testing reads the heart, not the volume of the vow.",
            "bn": "কোনো সহীহ বর্ণনা এ আয়াতের সঙ্গে নির্দিষ্ট কোনো হাদিসকে জুড়ে দেয় না, তাই যা আসছে তা একটি সাধারণ নীতি, এ আয়াত নিয়ে কোনো বর্ণনা নয়। সহীহ বুখারীতে উমর ইবনুল খাত্তাব (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: আমলের প্রতিদান নিয়তের উপর নির্ভর করে, আর প্রত্যেকে তা-ই পাবে যা সে নিয়ত করেছে। এ আয়াতের কসমটা জিভে ছিল জোরালো। আল্লাহ ওজন করেন তার নিচে যা থাকে তাকে। সাক্ষীদের সামনে খাওয়া কসমও ফাঁপা হতে পারে, আর পরীক্ষার দিন অন্তরকেই পড়ে, কসমের আওয়াজকে নয়।"
          },
          {
            "en": "This verse does not stand alone in the surah. A few lines earlier, in 35:38, Allah has already declared that He is the Knower of the unseen of the heavens and the earth, and that He knows what is within the breasts. So the empty oath is answered before it is sworn. A promise made to impress other people can fool other people; it cannot reach past the One who already sees what the breast is hiding. The gap between the sworn word and the true intention is exactly the gap He reads.",
            "bn": "এ আয়াত সূরার মধ্যে একা দাঁড়িয়ে নেই। কয়েক লাইন আগে, ৩৫:৩৮ আয়াতে আল্লাহ আগেই ঘোষণা করেছেন যে তিনি আসমান ও জমিনের গায়েবের জ্ঞানী, আর অন্তরে যা আছে তা-ও তিনি জানেন। তাই ফাঁপা কসমের জবাব কসম খাওয়ার আগেই দেওয়া হয়ে আছে। অন্যকে মুগ্ধ করতে দেওয়া প্রতিশ্রুতি অন্য মানুষকে ভোলাতে পারে, কিন্তু যিনি অন্তরের লুকানো জিনিস আগেই দেখেন সেই একমাত্র সত্তাকে ছাড়িয়ে যাওয়া যায় না। কসমের কথা আর আসল নিয়তের মাঝের ফাঁকটাই তিনি পড়েন।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Verdict on Others",
          "bn": "অন্যদের উপর রায় নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes a particular people at a particular time: the idolaters who swore an oath and then broke it when the warner arrived. It records what they did. It is not a licence to level the charge of hypocrisy at any living person, community or faith, and it is not a weapon to wield against a neighbour whose promises you doubt. The Qur'an is holding up a mirror, and the only face it is safe to look for in that mirror is your own.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নির্দিষ্ট এক সময়ের নির্দিষ্ট এক দলের কথা বলে: সেই মুশরিকরা, যারা কসম খেয়েছিল আর সতর্ককারী এলে তা ভেঙেছিল। আয়াত শুধু জানিয়ে দেয় তারা কী করেছিল। এটা জীবিত কোনো মানুষ, সম্প্রদায় বা ধর্মের গায়ে মুনাফিকির অভিযোগ সাঁটার অনুমতি নয়, আর যার প্রতিশ্রুতিতে আপনার সন্দেহ, এমন কোনো প্রতিবেশীর বিরুদ্ধে চালানোর অস্ত্রও নয়। কুরআন একটা আয়না ধরে আছে, আর সেই আয়নায় নিরাপদে কেবল একটি চেহারাই খোঁজা যায়: আপনার নিজের।"
          },
          {
            "en": "And the mirror cuts both ways. If I may not use this verse to brand others, I also may not use it to comfort myself that I am not among them. The verse shows how little strong words settle by themselves. The oath was the most solemn they could swear, and when the warner came, the verse says, it only increased them in aversion. The safe response is not to locate these people in history or across a border, but to ask where my own loud intentions have quietly gone unmet.",
            "bn": "আর এ আয়নার কথা দুই দিকেই খাটে। এ আয়াত দিয়ে আমি যদি অন্যদের দাগিয়ে দিতে না পারি, তবে নিজেকে এই সান্ত্বনাও দিতে পারি না যে আমি ওদের দলে নই। জোরালো কথা একা কত কম মীমাংসা করে, আয়াতটি তা-ই দেখায়। কসমটা ছিল তাদের সাধ্যের সবচেয়ে কঠিন কসম। অথচ আয়াত বলছে, সতর্ককারী যখন এলেন, তাদের কেবল বিমুখতাই বাড়ল। তাই নিরাপদ পথ এই লোকদের ইতিহাসের পাতায় বা সীমান্তের ওপারে খুঁজে বেড়ানো নয়, বরং নিজেকে জিজ্ঞেস করা: আমার নিজের জোরালো নিয়তগুলো কোথায় চুপচাপ অপূর্ণ রয়ে গেছে?"
          }
        ]
      },
      {
        "h": {
          "en": "The 'If Only' Mirror",
          "bn": "'সুযোগ পেলে'-র আয়না"
        },
        "p": [
          {
            "en": "Why did the promise collapse? The very next verse answers in a single word, istikbaran, out of arrogance. Ibn Kathir explains 35:43 to mean they were too proud to follow the signs of Allah, and he adds that their plotting of evil recoiled on no one but themselves, for the evil plot encompasses only its own author. Pride is what turned the sworn welcome into open flight. The same thing can happen quietly in a life that never swears a single public oath at all.",
            "bn": "প্রতিশ্রুতিটা ভেঙে পড়ল কেন? ঠিক পরের আয়াত এক শব্দেই জবাব দেয়: ইসতিকবারান, অহংকারের কারণে। ইবন কাসীর ৩৫:৪৩ আয়াতের ব্যাখ্যায় বলেন, আল্লাহর আয়াত মেনে চলতে তাদের অহংকারে বেধেছিল। তিনি আরও বলেন, তাদের কুচক্রান্ত আর কারও ওপর নয়, তাদের নিজেদের ওপরই ফিরে এসেছে, কারণ মন্দ চক্রান্ত তার রচয়িতাকেই ঘিরে ধরে। যাকে সাদরে বরণ করবে বলে কসম খেয়েছিল, অহংকারই তাদের তার কাছ থেকে খোলাখুলি পালাতে বাধ্য করল। প্রকাশ্যে একটিও কসম খায় না এমন জীবনেও একই ঘটনা চুপচাপ ঘটে যেতে পারে।"
          },
          {
            "en": "We all keep a ledger of future selves. When I am less busy I will pray on time. When the children are grown I will learn the Qur'an. When the debt is paid I will give freely. The verse does not scold the plan; it questions the deferral. An intention that waits for a perfect season is rarely tested, and an intention that is never tested can claim anything. The warning is not that I will be punished for a slip, but that the way of Allah does not change: guidance, once it reaches me, asks for an answer now.",
            "bn": "আমরা সবাই মনে মনে ভবিষ্যতের নিজেকে নিয়ে একটা হিসাবের খাতা রাখি। ব্যস্ততা কমলে সময়মতো নামাজ পড়ব। সন্তানরা বড় হলে কুরআন শিখব। ঋণ শোধ হলে খোলা হাতে দান করব। আয়াত পরিকল্পনাকে দোষ দেয় না, প্রশ্ন তোলে পিছিয়ে রাখা নিয়ে। যে নিয়ত নিখুঁত সময়ের অপেক্ষায় বসে থাকে, তার পরীক্ষা খুব কমই হয়। আর যে নিয়তের কখনো পরীক্ষা হয় না, সে যা খুশি দাবি করতে পারে। সতর্কবার্তাটা এই নয় যে এক পা হড়কালেই শাস্তি পাব, বরং এই যে আল্লাহর রীতি বদলায় না: হেদায়েত একবার কাছে পৌঁছালে তা এখনই জবাব চায়।"
          }
        ]
      }
    ]
  },
  "35:43": {
    "sections": [
      {
        "h": {
          "en": "The Pride Behind the Flight",
          "bn": "পালানোর পেছনে যে অহংকার"
        },
        "p": [
          {
            "en": "The verse begins in the middle of a sentence. 35:42 ended with people who had sworn to follow a warner and who, when he came, were increased only in flight. Istikbaran fi al-ard, arrogance in the land, is the next thing said. Al-Baghawi gives the grammar that ties the two: istikbaran stands as a badal, a substitute, for the word flight. At-Tabari puts it in plain prose: they fled, out of arrogance in the land. The oath and the flight have their own reflection at 35:42; this verse says what was underneath.",
            "bn": "আয়াতটি শুরু হয় বাক্যের মাঝখান থেকে। ৩৫:৪২ শেষ হয়েছিল এমন লোকদের কথায়, যারা কসম খেয়েছিল সতর্ককারীর পথ ধরবে, অথচ তিনি এলে তাদের পালানোটাই শুধু বাড়ল। ঠিক তার পরের কথা ইসতিকবারান ফিল আরদ: জমিনে অহংকার। কথা দুটি ব্যাকরণে কীভাবে বাঁধা, বাগাভী তা বলে দেন: ইসতিকবারান এখানে 'পালানো' শব্দটির বদল, অর্থাৎ তার জায়গায় বসা শব্দ। তাবারী বলেন সাদা গদ্যে: তারা পালাল জমিনে অহংকার করে। কসম আর পালানোর কথা ৩৫:৪২-এর আলোচনায় আছে। এ আয়াত বলে, তার তলায় কী ছিল।"
          },
          {
            "en": "Arrogance toward what? Ibn Kathir says they were too proud to follow the signs of Allah. Al-Qurtubi calls it an insolent refusal of faith. Al-Muyassar looks at the people around them: arrogance in the land over the creation. As-Sa'di joins the two directions, over the creation and over the truth. The pairing is easy to recognise. Someone who has settled that he stands above others will find it hard to accept a truth that reaches him through one of them, and harder still to be seen accepting it.",
            "bn": "কিসের সামনে এই অহংকার? ইবন কাসীর বলেন, আল্লাহর আয়াত মেনে চলতে তাদের অহংকারে বেধেছিল। কুরতুবীর ভাষায় এটা ঈমানের সামনে ঔদ্ধত্য। মুয়াসসার তাকায় আশপাশের মানুষের দিকে: জমিনে সৃষ্টির উপর বড়াই। সা'দী দুটি দিক এক করেন, সৃষ্টির উপর আর সত্যের উপর। এই জোড়াটা আমাদের চেনা। যে ধরেই নিয়েছে সে অন্যদের উপরে, তাদেরই একজনের হাত দিয়ে সত্য এলে তা মেনে নেওয়া তার জন্য কঠিন। আর মেনে নিচ্ছে, এটা লোকে দেখুক, তা আরও কঠিন।"
          }
        ]
      },
      {
        "h": {
          "en": "An Oath Sworn for Onlookers",
          "bn": "লোক দেখানো এক কসম"
        },
        "p": [
          {
            "en": "As-Sa'di goes back to the oath itself and reads it again in this light. Their swearing, he says, was not for a good purpose or in search of the truth; had it been, they would have been granted it. It came from arrogance, and from a gilding of their own speech. By it they wanted plotting and deception: to pass for the people of truth, eager in seeking it, so that the gullible would be taken in and followers would walk behind them. Al-Muyassar gives the same judgement more briefly.",
            "bn": "সা'দী ফিরে যান কসমটার কাছেই, আর এই আলোয় তা নতুন করে পড়েন। তিনি বলেন, তাদের কসম কোনো ভালো উদ্দেশ্যে ছিল না, সত্যের খোঁজেও ছিল না; থাকলে তারা সত্য পাওয়ার তাওফিক পেত। কসম এসেছিল অহংকার থেকে, আর কথার উপর চড়ানো চাকচিক্য থেকে। এ দিয়ে তারা চেয়েছিল চক্রান্ত আর ধোঁকা: লোকে তাদের সত্যের মানুষ ভাবুক, সত্যের জন্য ব্যাকুল ভাবুক, যাতে সরল মানুষ ধোঁকা খায় আর অনুসারীরা পেছনে হাঁটে। মুয়াসসার একই রায় দেয় আরও অল্প কথায়।"
          },
          {
            "en": "On this reading the plot did not start after the warner came. The solemn words were already part of it, aimed at whoever was listening. That is not the only motive given. The reflection on 35:42 follows al-Qurtubi and al-Baghawi: the oath grew from scorn for communities that had denied their messengers, and al-Qurtubi adds that the Arabs used to wish for a messenger of their own. A wish and a performance can live in the same crowd, even in the same person. Which of the two filled a given heart is not for us to sort; 35:38 says who knows what the breasts hold.",
            "bn": "এভাবে পড়লে চক্রান্তটা সতর্ককারী আসার পরে শুরু হয়নি। ওই ভারী কথাগুলোই ছিল তার অংশ, যারা শুনছিল তাদের দিকে তাক করা। তবে তাফসীরে এটাই একমাত্র উদ্দেশ্য নয়। ৩৫:৪২-এর আলোচনা চলেছে কুরতুবী আর বাগাভীর কথা ধরে: যেসব সম্প্রদায় নিজেদের রাসূলদের অস্বীকার করেছিল, তাদের প্রতি অবজ্ঞা থেকেই এসেছিল কসমটা। কুরতুবী আরও বলেন, আরবরা নিজেদের একজন রাসূল চাইত। সত্যিকারের চাওয়া আর লোক দেখানো একই ভিড়ে থাকতে পারে, একই মানুষের মধ্যেও। দুটির কোনটা কার অন্তরে ছিল, তা বাছাই করা আমাদের কাজ নয়। বুকের ভেতরের খবর কে রাখেন, ৩৫:৩৮ তা বলে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Plotting Was",
          "bn": "চক্রান্তটা আসলে কী ছিল"
        },
        "p": [
          {
            "en": "Wa-makra al-sayyi': and the plotting of evil. The commentators do not all point at the same thing. At-Tabari first calls it an evil deception, in that they kept the weak from following the Prophet ﷺ while disbelieving in him themselves; then he says the plotting here is shirk, and reports that from Qatada. Al-Kalbi, in al-Baghawi, says it was their coming together on shirk and on killing the Prophet ﷺ. Ibn Kathir says they plotted against people by barring them from the way of Allah.",
            "bn": "ওয়া মাকরাস সায়্যি: আর মন্দের চক্রান্ত। তাফসীরকারেরা সবাই একই জিনিসের দিকে আঙুল তোলেন না। তাবারী প্রথমে একে বলেন মন্দ এক ধোঁকা, কারণ তারা নিজেরা নবী ﷺ-কে অস্বীকার করেছে, আবার দুর্বলদেরও তাঁর অনুসরণ থেকে ঠেকিয়েছে। তারপর বলেন, এখানে চক্রান্ত মানে শিরক, আর কথাটা বর্ণনা করেন কাতাদা থেকে। বাগাভীর উদ্ধৃতিতে কালবী বলেন, শিরক আর নবী ﷺ-কে হত্যার উপর তাদের একজোট হওয়াটাই চক্রান্ত। ইবন কাসীর বলেন, মানুষকে আল্লাহর পথ থেকে ঠেকিয়ে তারা মানুষের সঙ্গেই চক্রান্ত করেছিল।"
          },
          {
            "en": "Al-Qurtubi supplies a motive. The evil deed was disbelief and deceiving the weak, and they held people back from faith li-yakthura atba'uhum, so that their own followers would be many. So the readings differ in what they put first: a false worship, a threat to a life, or a campaign among ordinary people. In al-Qurtubi's reading, as in as-Sa'di's, the listener is what the plot is made of. He is someone to be added to a crowd, and nobody tells him so.",
            "bn": "কুরতুবী একটা উদ্দেশ্যও জানান। মন্দ কাজটা ছিল কুফর আর দুর্বলদের ধোঁকা দেওয়া; মানুষকে তারা ঈমান থেকে ফেরাত লি-ইয়াকসুরা আতবাউহুম, যাতে নিজেদের অনুসারী বাড়ে। তাহলে ব্যাখ্যাগুলোর তফাত হলো কে কোনটাকে সামনে রাখেন: বাতিল ইবাদত, একজনের প্রাণের উপর হুমকি, নাকি সাধারণ মানুষের মধ্যে চালানো প্রচারণা। কুরতুবীর ব্যাখ্যায়, সা'দীর ব্যাখ্যাতেও, যে শুনছে তাকে দিয়েই চক্রান্তটা গড়া। তাকে দরকার শুধু দল ভারী করতে, আর সে কথা তাকে কেউ বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Phrase, Two Recitations",
          "bn": "এক কথা, দুই কিরাআত"
        },
        "p": [
          {
            "en": "Word for word the phrase is the plotting of the evil. At-Tabari explains that evil is really a description of the plotting, although the two words are joined as if one owned the other, and he compares haqq al-yaqin, the certain truth, in 56:95. Al-Baghawi says the same: the plotting has been joined to its own quality. The next clause then sets the pair side by side in the ordinary way, noun and adjective, al-makru al-sayyi'u, the evil plot.",
            "bn": "শব্দে শব্দে কথাটা দাঁড়ায় 'মন্দের চক্রান্ত'। তাবারী বুঝিয়ে দেন, মন্দ আসলে চক্রান্তেরই গুণ, যদিও শব্দ দুটি জোড়া হয়েছে এমনভাবে যেন একটা আরেকটার মালিক। তিনি মিলিয়ে দেখান ৫৬:৯৫-এর হাক্কুল ইয়াকীন, সুনিশ্চিত সত্য। বাগাভীও তা-ই বলেন: চক্রান্তকে জুড়ে দেওয়া হয়েছে তার নিজের গুণের সঙ্গে। এর পরের অংশেই শব্দ দুটি বসেছে সাধারণ নিয়মে, আগে বিশেষ্য পরে বিশেষণ: আল-মাকরুস সায়্যিউ, মন্দ চক্রান্ত।"
          },
          {
            "en": "There is also a difference in recitation. Most reciters of the great cities, at-Tabari reports, give the last letter of al-sayyi' its vowel, and that is the reading he prefers. The reciter Hamza, and al-A'mash with him, read it without one. Al-Baghawi explains this as lightening, and others, in al-Qurtubi, as a pause where the sense is complete. Al-Qurtubi relays al-Qushayri's rule for such readings: what is firmly established as recited by the Prophet ﷺ has to be accepted. On either explanation the sense of the phrase stays the same.",
            "bn": "কিরাআতেও একটা পার্থক্য আছে। তাবারী জানান, বড় শহরগুলোর বেশির ভাগ কারী আস-সায়্যি শব্দের শেষ হরফে হরকত দিয়ে পড়েন, আর এই কিরাআতই তাঁর পছন্দ। কারী হামযা, আর তাঁর সঙ্গে আ'মাশ, পড়েন হরকত ছাড়া। বাগাভীর মতে এটা উচ্চারণ হালকা করার জন্য; কুরতুবীর উদ্ধৃত অন্যদের মতে এখানে কথা পূর্ণ হয়েছে বলে থামা। এমন কিরাআত নিয়ে কুরতুবী কুশাইরীর নীতিটা তুলে ধরেন: নবী ﷺ পড়েছেন বলে যা সুপ্রতিষ্ঠিত, তা মানতেই হবে। দুই ব্যাখ্যার যেটাই ধরি, কথাটার অর্থ একই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Down on Its Own People",
          "bn": "নিজের লোকদের উপরেই নামে"
        },
        "p": [
          {
            "en": "Wa-la yahiqu al-makru al-sayyi'u illa bi-ahlihi: and the evil plot closes in on none but its own people. The verb, which carries both coming down and surrounding, is explained in the reflection on 6:10. What exactly comes down? At-Tabari is careful here: it is the makruh of that plotting, the hateful thing in it, that settles on no one but those who plotted. Al-Baghawi says the harm of their plotting returns to them, and quotes Ibn 'Abbas (RA): the outcome of shirk falls only on whoever commits it.",
            "bn": "ওয়ালা ইয়াহীকুল মাকরুস সায়্যিউ ইল্লা বিআহলিহ: মন্দ চক্রান্ত তার নিজের লোকদের ছাড়া আর কাউকে ঘিরে ধরে না। ক্রিয়াটির মধ্যে নেমে আসা আর ঘিরে ফেলা, দুটো অর্থই আছে; ৬:১০-এর আলোচনায় তার ব্যাখ্যা দেওয়া আছে। কিন্তু নেমে আসে ঠিক কী? তাবারী এখানে মেপে কথা বলেন: ওই চক্রান্তের মাকরূহ, অর্থাৎ তার ভেতরের অপছন্দের জিনিসটা, চক্রান্তকারীদের ছাড়া আর কারও উপর নামে না। বাগাভী বলেন, চক্রান্তের ক্ষতি তাদের কাছেই ফেরে। তিনি ইবন আব্বাস (রাঃ)-এর কথাও আনেন: শিরকের পরিণাম কেবল তার উপরেই পড়ে, যে শিরক করে।"
          },
          {
            "en": "When did it return? Al-Baghawi answers that they were killed on the day of Badr, and al-Qurtubi passes on the same as something that has been said. As-Sa'di sees a return of another kind. In these very words, he writes, Allah made it clear to His servants that they were lying in those oaths; their disgrace became plain, their bad intention was known, and their plot went back to their own throats. A plot needs to stay hidden. This one is recited aloud, and on his reading the oath meant to win trust has become the evidence.",
            "bn": "ফিরল কখন? বাগাভীর জবাব, বদরের দিন তারা নিহত হয়েছিল। কুরতুবী একই কথা আনেন 'বলা হয়েছে' বলে। সা'দী দেখেন আরেক রকমের ফিরে আসা। তিনি লেখেন, ঠিক এই কথাগুলোতেই আল্লাহ বান্দাদের কাছে স্পষ্ট করে দিলেন যে ওই কসমে তারা মিথ্যা বলেছিল। তাদের লাঞ্ছনা প্রকাশ পেল, খারাপ নিয়তটা জানা গেল, চক্রান্ত ফিরে গেল তাদের নিজেদের গলায়। চক্রান্ত বাঁচে গোপন থাকলে। অথচ এটা এখন উঁচু গলায় তিলাওয়াত হয়, আর তাঁর ব্যাখ্যায় বিশ্বাস কুড়ানোর জন্য খাওয়া কসমটাই হয়ে গেছে তাদের বিরুদ্ধে প্রমাণ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Pit Dug for a Brother",
          "bn": "ভাইয়ের জন্য খোঁড়া গর্ত"
        },
        "p": [
          {
            "en": "Al-Qurtubi relates a short exchange. Ka'b said to Ibn 'Abbas (RA) that he found in the Torah: whoever digs a pit for his brother falls into it. Ibn 'Abbas replied that he could show him the same in the Qur'an. Where? Ka'b asked. Then read, he said, and recited this clause. Al-Qurtubi gives no chain for it, and sets beside it an Arab proverb about the man who digs a well for his brother and falls into it face down. It is a conversation between two people, passed on as a report. It is not a hadith.",
            "bn": "কুরতুবী ছোট একটা কথোপকথন বর্ণনা করেন। কা'ব ইবন আব্বাস (রাঃ)-কে বললেন, তাওরাতে তিনি পান: যে তার ভাইয়ের জন্য গর্ত খোঁড়ে, সে নিজেই তাতে পড়ে। ইবন আব্বাস বললেন, একই কথা তিনি কুরআনেও দেখাতে পারেন। কা'ব জানতে চাইলেন, কোথায়? তিনি বললেন, তাহলে পড়ুন; তারপর শোনালেন আয়াতের এই অংশটুকু। কুরতুবী এর কোনো সনদ দেননি। পাশে রেখেছেন আরবদের একটা প্রবাদ, যেখানে ভাইয়ের জন্য কুয়া খুঁড়ে মানুষ নিজেই তাতে উপুড় হয়ে পড়ে। এটা দুজন মানুষের আলাপ, বর্ণনা হিসেবে এসেছে। এটা হাদিস নয়।"
          },
          {
            "en": "Muhammad ibn Ka'b al-Qurazi, in Ibn Kathir, counted this among three things that no one does and then escapes before it comes down on him: plotting, wronging others and breaking a pledge. He found each confirmed in the Book of Allah, this verse for the first, 10:23 for the second and 48:10 for the third. Put side by side, the three verses have the same turn at the end. The wrong is against yourselves, the breach is against oneself, the plot is for its own people.",
            "bn": "ইবন কাসীরের উদ্ধৃতিতে মুহাম্মাদ ইবন কা'ব আল-কুরাযী একে গোনেন তিনটি জিনিসের মধ্যে, যা করে কেউ পার পায় না, তা তার উপর নেমে আসেই: চক্রান্ত, অন্যের উপর জুলুম আর অঙ্গীকার ভাঙা। প্রতিটির সমর্থন তিনি পেয়েছেন আল্লাহর কিতাবে। প্রথমটির জন্য এ আয়াত, দ্বিতীয়টির জন্য ১০:২৩, তৃতীয়টির জন্য ৪৮:১০। আয়াত তিনটি পাশাপাশি রাখলে দেখা যায়, শেষের মোড়টা একই। জুলুম নিজেদেরই বিরুদ্ধে, অঙ্গীকার ভাঙা নিজেরই ক্ষতি, আর চক্রান্ত তার নিজের লোকদের জন্য।"
          },
          {
            "en": "Reports raised to the Prophet ﷺ are also brought here. Ibn Kathir has one on the evil plot from Ibn Abi Hatim, through a man who is not named. Al-Qurtubi has one that az-Zuhri relates, on plotting and wronging, and another on plotting and deceit without saying which collection holds it. None of them comes with a grading in these commentaries. They are mentioned here so that a reader who meets them knows where they stand; they are not quoted, and nothing in this reflection rests on them.",
            "bn": "নবী ﷺ-এর নামে কয়েকটি বর্ণনাও এখানে আনা হয়। ইবন কাসীর ইবন আবী হাতিম থেকে মন্দ চক্রান্ত নিয়ে একটি বর্ণনা আনেন, যার সনদে একজনের নাম বলা নেই। কুরতুবী আনেন যুহরীর বর্ণিত একটি, চক্রান্ত আর জুলুম নিয়ে; আরেকটি আনেন চক্রান্ত আর ধোঁকা নিয়ে, তবে কোন সংকলনে আছে তা বলেন না। এসব তাফসীরে কোনোটিরই মান উল্লেখ নেই। কোথাও এগুলো চোখে পড়লে পাঠক যেন অবস্থাটা জানেন, শুধু সেজন্যই এখানে উল্লেখ করা হলো। এগুলো উদ্ধৃত করা হয়নি, এ আলোচনার কিছুই এগুলোর উপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Waiting for an Old Way",
          "bn": "পুরোনো রীতির অপেক্ষায়"
        },
        "p": [
          {
            "en": "Fa-hal yanzuruna illa sunnata al-awwalin: so do they wait for anything but the way of the earlier peoples? Al-Baghawi glosses the verb as waiting. At-Tabari hears Allah asking whether these idolaters await anything except that He bring on them, for their shirk and their denial of His Messenger, the like of what He brought on those before them; Qatada says simply, the punishment of the earlier peoples. As-Sa'di puts it starkly: nothing was left to them but to wait. 35:44 then sends them to look at the ruins.",
            "bn": "ফাহাল ইয়ানযুরূনা ইল্লা সুন্নাতাল আওয়ালীন: তবে কি তারা আগের লোকদের রীতি ছাড়া আর কিছুর অপেক্ষায় আছে? বাগাভী ক্রিয়াটির অর্থ করেন অপেক্ষা করা। তাবারী এখানে আল্লাহর প্রশ্ন শোনেন: আগের লোকদের উপর তিনি যা নামিয়েছিলেন, নিজেদের শিরক আর তাঁর রাসূলকে অস্বীকারের কারণে এই মুশরিকরা কি নিজেদের উপর তেমন কিছু ছাড়া আর কিছুর অপেক্ষা করছে? কাতাদা সংক্ষেপে বলেন, আগের লোকদের শাস্তি। সা'দীর কথা আরও কঠিন: অপেক্ষা ছাড়া তাদের আর কিছুই বাকি রইল না। এরপর ৩৫:৪৪ তাদের পাঠায় ধ্বংসাবশেষ দেখতে।"
          },
          {
            "en": "The verse ends on two words, tabdil and tahwil: no change in the way of Allah, and no turning of it. At-Tabari explains both as change, since nothing turns back His decree. Al-Qurtubi gives each its own work: no one can alter that way, and no one can turn the punishment away from himself onto another. The reflection on 17:77 follows the phrase through the Qur'an. Here the second word seems to answer the plotter directly. He had planned for somebody else to pay, and the way of Allah does not move a debt to another name.",
            "bn": "আয়াতের শেষে দুটি শব্দ, তাবদীল আর তাহউইল: আল্লাহর রীতিতে কোনো বদল নেই, তাকে অন্যদিকে ঘোরানোও নেই। তাবারী দুটোরই অর্থ করেন বদল, কারণ আল্লাহর ফয়সালা ফেরানোর কেউ নেই। কুরতুবী দুই শব্দকে দেন দুই কাজ: এ রীতি কেউ বদলাতে পারে না, আর নিজের শাস্তি কেউ অন্যের দিকে ঘুরিয়েও দিতে পারে না। কথাটা কুরআনের আর কোথায় কোথায় এসেছে, ১৭:৭৭-এর আলোচনায় তা আছে। এখানে মনে হয় দ্বিতীয় শব্দটি সরাসরি চক্রান্তকারীকেই জবাব দেয়। সে ভেবেছিল দাম দেবে অন্য কেউ। আল্লাহর রীতি একজনের দেনা আরেকজনের নামে লেখে না।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Schemer Seems to Win",
          "bn": "ফন্দিবাজ যখন জিতে যায় মনে হয়"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an raises the question many readers will have. It is common to see someone with an evil plan get away with it, while the loss lands on the person he meant it for. Its first answer comes from Maulana Ashraf Ali Thanavi. What the victim lost is limited to this mortal world; what awaits the plotter in the Hereafter is heavier and lasts longer, and set against that the worldly loss amounts to nothing. On this answer the words none but its own people stand without exception, but the account is not closed in this life.",
            "bn": "অনেক পাঠকের মনে যে প্রশ্ন আসবে, মাআরিফুল কুরআন সেটাই তোলে। হামেশাই দেখা যায়, মন্দ পরিকল্পনা করে কেউ দিব্যি পার পেয়ে গেল, আর ক্ষতিটা হলো তারই, যার জন্য ফাঁদ পাতা হয়েছিল। প্রথম জবাবটা মাওলানা আশরাফ আলী থানভীর। যার ক্ষতি হলো, তার ক্ষতি এই নশ্বর দুনিয়া পর্যন্তই। চক্রান্তকারীর জন্য আখিরাতে যা আছে তা আরও ভারী, আরও দীর্ঘ; তার পাশে দুনিয়ার ক্ষতি কিছুই নয়। এই জবাবে 'নিজের লোকদের ছাড়া কাউকে নয়' কথাটায় কোনো ব্যতিক্রম থাকে না। শুধু হিসাবটা এ জীবনে শেষ হয় না।"
          },
          {
            "en": "The second answer comes from elders it does not name. Plotting against an innocent person, or wronging him, more often than not falls back on the one who did it in this world too, especially when the victim is helpless, or could have taken revenge and chose to bear it. On this answer the restriction describes what happens in most cases and is not absolute. So one answer keeps the rule whole by looking to the Hereafter, and the other keeps it in this world as the usual course. Ma'arif sets down both and ends with Allah knows best.",
            "bn": "দ্বিতীয় জবাবটা সে আনে কয়েকজন বুজুর্গের বরাতে, নাম না বলে। নিরপরাধ মানুষের বিরুদ্ধে চক্রান্ত বা জুলুম করলে বেশির ভাগ সময় তা এ দুনিয়াতেও জালিমের উপরেই ফিরে আসে। বিশেষ করে যখন মজলুম অসহায়, কিংবা বদলা নেওয়ার ক্ষমতা থাকা সত্ত্বেও সয়ে যায়। এই জবাবে আয়াতের কথাটা বেশির ভাগ ক্ষেত্রের নিয়ম, ব্যতিক্রমহীন নয়। তাহলে একটি জবাব আখিরাতের দিকে তাকিয়ে নিয়মটাকে পুরো রাখে, অন্যটা দুনিয়াতেই রাখে, সচরাচর যা ঘটে সেই হিসেবে। মাআরিফ দুটোই লিখে শেষ করে এই বলে যে আল্লাহই ভালো জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Plans I Would Rather Hide",
          "bn": "যে পরিকল্পনা লুকাতে চাই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes the Quraysh of that time, who swore an oath, fled the warner and plotted against his call. It licenses nothing against any living person or community. It is not a curse to throw at an opponent, and no one's misfortune may be read as proof that he had been plotting. Who has plotted, and when it returns to him, is known to Allah. For someone who has been wronged, the verse lifts one burden: he need not answer a scheme with a scheme.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি সে সময়ের কুরাইশের কথা বলে, যারা কসম খেয়েছিল, সতর্ককারীর কাছ থেকে পালিয়েছিল আর তাঁর দাওয়াতের বিরুদ্ধে চক্রান্ত করেছিল। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। এটা প্রতিপক্ষের দিকে ছুড়ে মারার বদদোয়া নয়। কারও বিপদ দেখে বলা যাবে না যে সে নিশ্চয়ই চক্রান্ত করছিল। কে চক্রান্ত করেছে আর কখন তা তার কাছে ফিরবে, আল্লাহই জানেন। যার উপর জুলুম হয়েছে, তার কাঁধ থেকে আয়াতটি একটা বোঝা নামিয়ে দেয়: ফন্দির জবাবে তাকে ফন্দি আঁটতে হবে না।"
          },
          {
            "en": "For the rest of us it asks about smaller things. A message worded so that a colleague looks careless. A kindness done in front of witnesses so that a rival looks mean. A promise made in the strongest words because I want to be believed, not because I mean to keep it. A fair test is whether the plan would survive the other person reading all of it. If it would not, the time to take it apart is now, while 35:45 still speaks of people being given time.",
            "bn": "আর বাকি আমাদের সে জিজ্ঞেস করে ছোট ছোট জিনিস নিয়ে। এমনভাবে লেখা বার্তা, যাতে সহকর্মীকে দায়িত্বহীন দেখায়। লোকের সামনে করা উপকার, যাতে প্রতিদ্বন্দ্বীকে ছোট মনের মনে হয়। সবচেয়ে জোরালো ভাষায় দেওয়া ওয়াদা, রাখব বলে নয়, লোকে বিশ্বাস করুক বলে। একটা সহজ পরীক্ষা আছে: অন্যজন পুরো পরিকল্পনাটা পড়ে ফেললে সেটা কি টিকবে? না টিকলে তা ভেঙে ফেলার সময় এখনই, যখন ৩৫:৪৫ এখনো মানুষকে সময় দেওয়ার কথা বলছে।"
          }
        ]
      }
    ]
  },
  "35:44": {
    "sections": [
      {
        "h": {
          "en": "The Sunna Made Visible",
          "bn": "চোখের সামনে আল্লাহর রীতি"
        },
        "p": [
          {
            "en": "Awalam yasiru fi al-ard fa-yanzuru: have they not travelled through the land and looked? The question comes straight after a verse that speaks of sunnat al-awwalin, Allah's way with the former peoples, and says that His way admits no change and no alteration (35:43). Al-Qurtubi joins the two verses directly. This verse, he says, explains the sunna just mentioned: have they not seen what We sent down on 'Ad and Thamud, on Madyan and their like, when they denied the messengers?",
            "bn": "আওয়া লাম ইয়াসীরূ ফিল আরদি ফা ইয়ানযুরূ: তারা কি যমীনে ঘুরে বেড়ায়নি, তারপর তাকিয়ে দেখেনি? প্রশ্নটা আসে ঠিক সেই আয়াতের পরে, যেখানে সুন্নাতুল আওয়ালীনের কথা আছে, অর্থাৎ আগের জাতিগুলোর সঙ্গে আল্লাহর আচরণের রীতি। সেখানে বলা হয়েছে, আল্লাহর রীতিতে কোনো পরিবর্তন পাওয়া যাবে না, কোনো ব্যতিক্রমও না (৩৫:৪৩)। কুরতুবী দুই আয়াতকে সরাসরি জুড়ে দেন। তাঁর ভাষায়, এই আয়াত সেই রীতির ব্যাখ্যা, যার কথা এইমাত্র বলা হলো। আদ, সামূদ, মাদইয়ান আর তাদের মতো জাতিরা যখন রাসূলদের মিথ্যা বলল, তখন তাদের উপর আমি যা নামিয়েছিলাম, তারা কি তা দেখেনি?"
          },
          {
            "en": "Who is being asked? Ibn Kathir frames the verse as words placed in the Prophet's ﷺ mouth: say, O Muhammad, to these who deny the message you brought them, travel in the land and see the end of those who denied the messengers. At-Tabari names them as those who associate partners with Allah, and al-Muyassar narrows it to the disbelievers of Makkah. The oath they once swore, that a warner would find them better guided than any nation, is the subject of 35:42. This verse shows them where such broken oaths lead.",
            "bn": "প্রশ্নটা কাকে করা হচ্ছে? ইবন কাসীর আয়াতটিকে দেখেন নবী ﷺ-এর মুখে তুলে দেওয়া কথা হিসেবে: হে মুহাম্মাদ, যারা তোমার আনা বার্তাকে মিথ্যা বলছে, তাদের বলো, যমীনে ঘুরে দেখো, রাসূলদের যারা মিথ্যা বলেছিল তাদের পরিণাম কী হয়েছিল। তাবারীর মতে এরা আল্লাহর সঙ্গে শরীককারী মুশরিকরা। মুয়াসসার আরও নির্দিষ্ট করে বলে, এরা মক্কার কাফিররা। সতর্ককারী এলে তারা যে কোনো জাতির চেয়ে বেশি হিদায়াতপ্রাপ্ত হবে, এমন কসম তারা একসময় খেয়েছিল। সে কথা ৩৫:৪২ আয়াতের বিষয়। এ আয়াত দেখায়, এমন ভাঙা কসম শেষে কোথায় নিয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Caravans on the Syrian Road",
          "bn": "শামের পথে কাফেলা"
        },
        "p": [
          {
            "en": "At-Tabari gives the question a real road. These men were traders, he says, fa-innahum tujjarun yaslukuna tariq al-Sham, who travelled the road to Syria, and the land meant is the land whose people Allah destroyed for disbelieving in Him and denying His messengers. They needed no special journey to obey the verse. The nations they are told to consider lay along the route of their own caravans: they were, in his words, the nations these traders used to pass by.",
            "bn": "তাবারী প্রশ্নটাকে একটা আসল পথের উপর দাঁড় করান। তাঁর ভাষায়, এরা ছিল ব্যবসায়ী, শামের পথে যাতায়াত করত। আর যে যমীনের কথা বলা হচ্ছে, তা সেই ভূমি যার অধিবাসীদের আল্লাহ ধ্বংস করেছিলেন, কারণ তারা তাঁকে অস্বীকার করেছিল আর তাঁর রাসূলদের মিথ্যা বলেছিল। এ আয়াত মানতে তাদের আলাদা কোনো সফরের দরকার ছিল না। যে জাতিগুলোর কথা ভাবতে বলা হচ্ছে, তারা ছিল তাদের নিজেদের কাফেলার পথেই, যেসব জনপদের পাশ দিয়ে তারা আসা-যাওয়া করত।"
          },
          {
            "en": "What would they find there? At-Tabari puts it as a question Allah asks on their behalf: did We not destroy them, lay waste their dwellings and make them a mathal, an example, for those who came after them? He then gives the purpose of the looking in three verbs. They are to take admonition from those peoples, to hold back from the worship of gods beside Allah, and to come to know something. Al-Muyassar names the peoples as 'Ad and Thamud and their like, and speaks of the ruin that came upon their homes.",
            "bn": "সেখানে তারা কী পেত? তাবারী কথাটা রাখেন আল্লাহর দিক থেকে করা এক প্রশ্নের আকারে: আমি কি তাদের ধ্বংস করিনি, তাদের ঘরবাড়ি উজাড় করিনি, পরবর্তীদের জন্য তাদের মাসাল, অর্থাৎ দৃষ্টান্ত বানাইনি? তারপর তিনি তিনটি ক্রিয়ায় দেখার উদ্দেশ্য বলে দেন। তারা ওদের থেকে উপদেশ নেবে, আল্লাহর পাশাপাশি অন্য উপাস্যদের ইবাদত থেকে বিরত হবে, আর একটা কথা জেনে নেবে। মুয়াসসার জাতিগুলোর নাম বলে আদ, সামূদ আর তাদের মতো অন্যরা। তাদের ঘরবাড়িতে যে বিরানি নেমে এসেছিল, সে কথাও বলে।"
          },
          {
            "en": "The thing at-Tabari wants them to know is the hinge of the verse. The One who did to those earlier peoples what He did, though they were stronger than these, would find nothing hard in doing the same to these, in hastening vengeance and punishment upon them. On this reading the ruins are not a history lesson. They are an argument from the greater to the lesser. If the strong could not hold out, what are the weaker counting on?",
            "bn": "তাবারী যে কথাটা তাদের জানাতে চান, সেটাই আয়াতের কবজা। আগের জাতিগুলো এদের চেয়ে শক্তিশালী ছিল, তবু তাদের সঙ্গে যিনি যা করার করেছেন, এদের সঙ্গেও একই কাজ করা তাঁর জন্য মোটেও কঠিন নয়। এদের উপরও তিনি দ্রুত প্রতিশোধ আর শাস্তি নামাতে পারেন। এভাবে পড়লে ধ্বংসস্তূপ শুধু ইতিহাসের পাঠ থাকে না। তা হয়ে ওঠে বড় থেকে ছোটর দিকে টানা এক যুক্তি। শক্তিমানেরাই যখন টিকতে পারেনি, দুর্বলেরা তখন কিসের ভরসায় আছে?"
          }
        ]
      },
      {
        "h": {
          "en": "Seen, or Heard by Many",
          "bn": "নিজের চোখে, নয়তো বহু মুখে"
        },
        "p": [
          {
            "en": "Not everyone addressed had stood among the ruins. Al-Qurtubi allows two ways of knowing. They were to reflect on the fate of those peoples by looking at their dwellings and houses, and also through what they had heard by tawatur, reports carried by so many that doubt has no room, about what befell them. Then he asks: is there not in that a lesson and a clear statement for them? In his reading, hearing counts alongside seeing. A report that reaches a person can do the work of a journey.",
            "bn": "যাদের প্রশ্ন করা হচ্ছে, তাদের সবাই ধ্বংসস্তূপের মাঝে গিয়ে দাঁড়ায়নি। কুরতুবী তাই জানার দুটি পথ রাখেন। এক, ওদের ঘরবাড়ি আর বসতির দিকে তাকিয়ে সেই জাতিগুলোর পরিণতি নিয়ে ভাবা। দুই, তাদের উপর কী নেমেছিল সে বিষয়ে তাওয়াতুরের মাধ্যমে যা শোনা গেছে, অর্থাৎ এত মানুষের মুখে যা এসেছে যে সন্দেহের জায়গা থাকে না। তারপর তিনি প্রশ্ন করেন: এতে কি তাদের জন্য শিক্ষা আর স্পষ্ট বার্তা নেই? তাঁর পাঠে শোনার দাম দেখার পাশেই। যে খবর মানুষের কাছে পৌঁছায়, তা একটা সফরের কাজ করে দিতে পারে।"
          },
          {
            "en": "As-Sa'di asks something harder of the traveller. Allah urges travel in the land, he writes, fi al-qulub wa-al-abdan, in hearts and in bodies, for i'tibar, the taking of a lesson, and not for mere looking and heedlessness. The body can cover the whole road while the heart stays at home. 22:46 makes the same demand of the same journey, asking for hearts that understand and ears that hear. A traveller who photographs the ruin and moves on has travelled with his body only.",
            "bn": "সা'দী মুসাফিরের কাছে আরও কঠিন কিছু চান। তাঁর ভাষায়, আল্লাহ যমীনে সফর করতে উৎসাহ দেন অন্তর দিয়ে এবং দেহ দিয়ে, ই'তিবার বা শিক্ষা নেওয়ার জন্য। শুধু তাকিয়ে দেখা আর গাফলতির জন্য নয়। দেহ পুরো পথ পার হয়ে যেতে পারে, অথচ মন পড়ে থাকে ঘরে। ২২:৪৬ আয়াত একই সফরের কাছে একই দাবি রাখে: এমন অন্তর, যা বোঝে, আর এমন কান, যা শোনে। যে মুসাফির ধ্বংসস্তূপের ছবি তুলে চলে যায়, সে সফর করেছে কেবল দেহ নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Given What You Were Not",
          "bn": "যা এদের দেওয়া হয়নি"
        },
        "p": [
          {
            "en": "Wa-kanu ashadda minhum quwwatan: and they were greater than these in power. At-Tabari says the people of interpretation read the phrase as he did, and he cites Qatada for it: yukhbirukum annahu a'ta al-qawma ma lam yu'tikum, He is telling you that He gave that people what He has not given you. In Qatada's hands the phrase is not really about the dead. It turns to the listeners and tells them that whatever they are proud of, others once held more of it.",
            "bn": "ওয়া কানূ আশাদ্দা মিনহুম কুওয়াতান: আর তারা ছিল এদের চেয়ে বেশি শক্তিশালী। তাবারী বলেন, তাফসীরকারেরা কথাটা তাঁর মতোই বুঝেছেন, আর প্রমাণ হিসেবে কাতাদার কথা আনেন: তিনি তোমাদের জানিয়ে দিচ্ছেন, ওই জাতিকে তিনি এমন কিছু দিয়েছিলেন যা তোমাদের দেননি। কাতাদার হাতে বাক্যটা আসলে মৃতদের নিয়ে নয়। তা ঘুরে দাঁড়ায় শ্রোতাদের দিকে। যা নিয়ে তোমাদের এত গর্ব, অন্যদের হাতে একসময় তা আরও বেশি ছিল।"
          },
          {
            "en": "Ibn Kathir lists what that strength consisted of: full power, great numbers and plentiful equipment, abundant wealth and many children. Their homes were emptied of them, he says, and they were stripped of the blessings they had lived in, and none of it availed them anything or turned away any of Allah's punishment when the command of your Lord came. As-Sa'di adds that they built up the land more than these had. Al-Muyassar gives them batsh as well as strength, a hard and violent grip.",
            "bn": "সেই শক্তি কী কী দিয়ে তৈরি ছিল, ইবন কাসীর তার তালিকা দেন: পূর্ণ শক্তি, বিপুল জনবল, প্রচুর সাজসরঞ্জাম, অঢেল সম্পদ আর অনেক সন্তান। তাঁর ভাষায়, তাদের ঘরবাড়ি তাদের থেকে খালি হয়ে গেল। যে নিয়ামতের মধ্যে তারা ছিল, তা কেড়ে নেওয়া হলো। আর যখন তোমার রবের হুকুম এল, এসবের কিছুই তাদের কাজে আসেনি, আল্লাহর আযাবের সামান্যও ঠেকাতে পারেনি। সা'দী যোগ করেন, এদের চেয়ে তারা যমীন বেশি আবাদ করেছিল। মুয়াসসার তাদের শক্তির সঙ্গে বাত্শও জুড়ে দেয়, অর্থাৎ কঠোর ও নির্মম পাকড়াও।"
          },
          {
            "en": "The point is not that strength is evil. Ibn Kathir calls these things al-ni'am, blessings. The point is what strength cannot do. As-Sa'di says it in one line: when the punishment came, their strength did not help them, their wealth and children availed them nothing against Allah, and His power and His will were carried out in them. Al-Qurtubi draws the conclusion for the listeners: they are neither better than those peoples nor stronger. 30:9 and 40:21 ask about stronger peoples in nearly the same words.",
            "bn": "কথাটা এই নয় যে শক্তি খারাপ জিনিস। ইবন কাসীর এগুলোকে বলেন নিয়ামত। কথাটা হলো, শক্তি কী পারে না। সা'দী এক বাক্যে বলে দেন: আযাব যখন এল, তাদের শক্তি তাদের কোনো উপকার করল না, সম্পদ আর সন্তান আল্লাহর মোকাবিলায় তাদের কোনো কাজে এল না, আর তাদের উপর আল্লাহর কুদরত ও ইচ্ছাই কার্যকর হলো। কুরতুবী শ্রোতাদের জন্য সিদ্ধান্তটা টানেন: এরা ওদের চেয়ে ভালোও নয়, শক্তিশালীও নয়। ৩০:৯ ও ৪০:২১ আয়াতে প্রায় একই ভাষায় শক্তিশালী জাতিদের কথা এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nowhere to Outrun Him",
          "bn": "তাঁকে এড়িয়ে পালানোর পথ নেই"
        },
        "p": [
          {
            "en": "Then comes wa-ma kana Allahu li-yu'jizahu min shay'in fi al-samawati wa-la fi al-ard: and nothing in the heavens or on the earth could ever frustrate Allah. The verb comes from the root of 'ajz, inability; to frustrate someone is to leave him unable to do what he wants. Al-Baghawi glosses it with one word of motion, li-yafuta 'anhu, to slip away from Him. Al-Muyassar pairs the two senses, yu'jizahu wa-yafutuhu, to frustrate Him and to escape Him.",
            "bn": "তারপর আসে: ওয়া মা কানাল্লাহু লিইউ'জিযাহু মিন শাইয়িন ফিস সামাওয়াতি ওয়া লা ফিল আরদ, আসমান ও যমীনের কোনো কিছুই আল্লাহকে কখনো অপারগ করতে পারে না। ক্রিয়াটির মূলে আছে 'আজয, মানে অক্ষমতা। কাউকে অপারগ করা মানে তাকে এমন অবস্থায় ফেলা যে সে যা চায় তা করতে পারে না। বাগাভী এর অর্থ দেন চলাচলের একটি শব্দে: তাঁর হাত ফসকে বেরিয়ে যাওয়া। মুয়াসসার দুটি অর্থ একসঙ্গে রাখে: তাঁকে অপারগ করা, আর তাঁর নাগাল এড়িয়ে যাওয়া।"
          },
          {
            "en": "At-Tabari brings the clause back to the men on the road. These associators who deny Muhammad will not frustrate Us, he has Allah say, fa-yasbiquna haraban fi al-ard, getting ahead of Us in flight across the land when We will their destruction. Nor can they pass out through the regions of the heavens and the earth. Two verses earlier, 35:42 said that the warner increased them only in nufur, in running away. This verse tells them where all that running ends.",
            "bn": "তাবারী বাক্যটিকে ফিরিয়ে আনেন পথের সেই লোকদের কাছে। তাঁর ব্যাখ্যায় আল্লাহ যেন বলছেন: মুহাম্মাদকে যারা মিথ্যা বলে, এই মুশরিকরা আমাকে অপারগ করতে পারবে না। আমি যখন তাদের ধ্বংস চাইব, তখন যমীনে পালিয়ে তারা আমাকে পেছনে ফেলে যেতে পারবে না। আসমান আর যমীনের সীমানা ভেদ করে বেরিয়ে যাওয়ার সাধ্যও তাদের নেই। দুই আয়াত আগে ৩৫:৪২ বলেছে, সতর্ককারী আসার পর তাদের শুধু নুফূর বেড়েছে, মানে দূরে পালানো। এ আয়াত জানিয়ে দেয়, সেই পালানো শেষে কোথায় গিয়ে থামে।"
          },
          {
            "en": "Ibn Kathir and al-Qurtubi both add a condition that keeps the clause exact. Nothing frustrates Him, Ibn Kathir writes, idha arada kawnahu, when He wills a thing to be. When He wills to send punishment down on a people, al-Qurtubi says, that does not escape Him. The clause is about His will meeting no obstacle. It does not say that every people will be destroyed, and the very next verse, 35:45, explains why so many are not.",
            "bn": "ইবন কাসীর আর কুরতুবী দুজনেই একটা শর্ত জুড়ে দেন, যাতে বাক্যটির অর্থ ঠিক জায়গায় থাকে। ইবন কাসীর লেখেন, তিনি যখন কোনো কিছু ঘটাতে চান, তখন কোনো কিছুই তাঁকে অপারগ করতে পারে না। কুরতুবী বলেন, কোনো জাতির উপর আযাব নামাতে চাইলে তা তাঁর হাত ফসকায় না। বাক্যটির কথা তাই এই যে তাঁর ইচ্ছার সামনে কোনো বাধা টেকে না। প্রতিটি জাতিকেই ধ্বংস করা হবে, এমন কথা এখানে নেই। আর এত জাতিকে যে ধ্বংস করা হয় না, তার কারণ বলে ঠিক পরের আয়াত, ৩৫:৪৫।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowing Who Will Turn Back",
          "bn": "কে ফিরে আসবে, তিনি জানেন"
        },
        "p": [
          {
            "en": "Innahu kana 'aliman qadiran: He is ever Knowing, Able. Ibn Kathir reads the pair at full width, knowing all that exists and able over all of it. Al-Muyassar narrows it to the context, knowing their deeds and able to destroy them. As-Sa'di makes the two names the reason for the clause before them. Allah is not frustrated by anything, he says, li-kamali 'ilmihi wa-qudratihi, because of the perfection of His knowledge and His power. Nothing hides from His knowledge, and nothing stands against His power.",
            "bn": "ইন্নাহু কানা 'আলীমান কাদীরা: তিনি সর্বজ্ঞ, সর্বশক্তিমান। ইবন কাসীর নাম দুটিকে পড়েন পুরো ব্যাপ্তিতে: যা কিছু আছে সব তিনি জানেন, আর সবকিছুর উপর তিনি ক্ষমতাবান। মুয়াসসার অর্থটা প্রসঙ্গের ভেতরে আনে: তাদের কাজকর্ম তিনি জানেন, আর তাদের ধ্বংস করতে তিনি সক্ষম। সা'দী এই দুই নামকে আগের বাক্যের কারণ হিসেবে পড়েন। তাঁর ভাষায়, কোনো কিছুই আল্লাহকে অপারগ করতে পারে না, কারণ তাঁর জ্ঞান পূর্ণ, তাঁর কুদরতও পূর্ণ। জ্ঞানের কাছে কিছু লুকানো থাকে না, আর কুদরতের সামনে কিছু দাঁড়াতে পারে না।"
          },
          {
            "en": "At-Tabari's gloss searches furthest. Allah knows His creation and what will come to be, he says, and knows which of them has earned a hastened punishment, wa-man huwa 'an dalalatihi minhum raji' ila al-huda, and which of them will turn back from his error to guidance. He is able to take vengeance on whom He wills among them, and to grant success in faith to whom He wills. The knowledge that sees who is doomed also sees who will return, and the same power can do either.",
            "bn": "তাবারীর ব্যাখ্যা যায় সবচেয়ে গভীরে। তাঁর ভাষায়, আল্লাহ তাঁর সৃষ্টিকে জানেন, যা ঘটবে তাও জানেন। তিনি জানেন তাদের মধ্যে কে দ্রুত শাস্তির যোগ্য হয়ে গেছে, আর কে নিজের গোমরাহি ছেড়ে হিদায়াতের দিকে ফিরে আসবে। যাকে চান তার থেকে প্রতিশোধ নিতে তিনি সক্ষম, আবার যাকে চান তাকে ঈমানের তাওফীক দিতেও সক্ষম। যে জ্ঞান দেখে কে ধ্বংসের পথে, সেই জ্ঞানই দেখে কে ফিরে আসবে। আর একই কুদরত দুটোই করতে পারে।"
          },
          {
            "en": "That reading opens onto 35:45: if Allah took people to account for what they earned, He would not leave a single creature on the face of the earth, but He defers them to a named term. Ibn Kathir explains the term there as the Day of Resurrection, when each is repaid for his deeds. Earlier in the passage, 35:41 closed on halim, ghafur, Forbearing, Forgiving. Read side by side, the ruins say that He can, and the respite says that He waits.",
            "bn": "এই পাঠ সরাসরি নিয়ে যায় ৩৫:৪৫ আয়াতে: মানুষ যা কামাই করেছে তার জন্য আল্লাহ যদি তাদের পাকড়াও করতেন, তবে ভূপৃষ্ঠে একটি প্রাণীকেও ছেড়ে দিতেন না। কিন্তু তিনি তাদের এক নির্ধারিত সময় পর্যন্ত অবকাশ দেন। ইবন কাসীর সেখানে সেই সময়কে বলেন কিয়ামতের দিন, যেদিন প্রত্যেককে তার আমলের প্রতিদান দেওয়া হবে। এই অংশেরই আগের দিকে ৩৫:৪১ শেষ হয়েছে হালীম ও গাফূর নামে, পরম সহনশীল, পরম ক্ষমাশীল। পাশাপাশি পড়লে ধ্বংসস্তূপ বলে, তিনি পারেন। আর অবকাশ বলে, তিনি অপেক্ষা করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Ruins Are Not Verdicts",
          "bn": "ধ্বংসস্তূপ কোনো রায় নয়"
        },
        "p": [
          {
            "en": "This must be said firmly. The verse describes what the text describes: earlier peoples who, as the commentators explain, denied the messengers sent to them, and whom Allah destroyed for it. It licenses nothing against any living person or community. It gives no one the right to stand before a ruin, or an earthquake, a flood or a war today, and announce that its victims were being punished. The Qur'an named those peoples and their sin. Nobody now holds that knowledge about anyone.",
            "bn": "কথাটা জোর দিয়ে বলা দরকার। আয়াতটি তা-ই বর্ণনা করে, যা এর পাঠে আছে: আগের সেই জাতিগুলো, তাফসীরকারদের ব্যাখ্যায় যারা তাদের কাছে পাঠানো রাসূলদের মিথ্যা বলেছিল, আর সে কারণে আল্লাহ তাদের ধ্বংস করেছিলেন। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজকের কোনো ধ্বংসস্তূপ, ভূমিকম্প, বন্যা বা যুদ্ধের সামনে দাঁড়িয়ে কেউ ঘোষণা দিতে পারে না যে এর শিকার মানুষগুলো শাস্তি পাচ্ছিল। ওই জাতিগুলোর নাম আর তাদের অপরাধ কুরআন নিজে বলে দিয়েছে। কারও সম্পর্কে সেই জ্ঞান আজ কারও কাছে নেই।"
          },
          {
            "en": "The tafsirs keep the lesson pointed inward. At-Tabari's mathal is an example for those who come after, and the ones addressed are the ones who must take admonition, not the ones who must pronounce it on others. As-Sa'di's warning against heedless looking cuts both ways: a person can stand at a ruin and learn nothing, or learn only a judgement on someone else. None of the commentaries fetched for this verse attaches a hadith to it, and the one narration quoted above is Qatada's explanation, not words of the Prophet ﷺ.",
            "bn": "তাফসীরগুলো শিক্ষাটাকে নিজের দিকেই ফিরিয়ে রাখে। তাবারীর মাসাল পরবর্তীদের জন্য দৃষ্টান্ত। যাদের সম্বোধন করা হচ্ছে, উপদেশ নেওয়ার দায় তাদের, অন্যের উপর রায় ঘোষণার দায় নয়। গাফলতির দৃষ্টি নিয়ে সা'দীর সতর্কবাণী দুই দিকেই খাটে। কেউ ধ্বংসস্তূপের সামনে দাঁড়িয়েও কিছুই শেখে না। আবার কেউ শেখে কেবল অন্যের বিরুদ্ধে একটা রায়। এ আয়াতের জন্য যেসব তাফসীর আনা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। উপরে উদ্ধৃত একমাত্র বর্ণনাটি কাতাদার নিজের ব্যাখ্যা, নবী ﷺ-এর বাণী নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Journey Brought Home",
          "bn": "সফর ফেরে নিজের ঘরে"
        },
        "p": [
          {
            "en": "What does this verse ask of a reader who will never walk the Syrian road? Al-Qurtubi has already answered half of it: what is heard by sure report can teach as seeing does, and the Qur'an's own account of those peoples reaches every reader. The other half belongs to as-Sa'di. The travel he asks for happens in the heart. It is the habit of looking at what has ended, a business, a family's fortune, a strong body grown old, and asking what would have changed the ending.",
            "bn": "যে পাঠক কোনোদিন শামের পথে হাঁটবেন না, এ আয়াত তাঁর কাছে কী চায়? অর্ধেক জবাব কুরতুবী আগেই দিয়ে রেখেছেন: নিশ্চিত খবরে যা শোনা যায়, তাও দেখার মতোই শিক্ষা দিতে পারে। আর ওই জাতিগুলোর বিবরণ কুরআন নিজেই প্রত্যেক পাঠকের হাতে তুলে দিয়েছে। বাকি অর্ধেক সা'দীর। তিনি যে সফরের কথা বলেন, তা ঘটে অন্তরে। যা শেষ হয়ে গেছে, তার দিকে তাকানোর অভ্যাস: একটা ব্যবসা, কোনো পরিবারের সচ্ছলতা, বুড়িয়ে যাওয়া এক সবল দেহ। তারপর নিজেকে জিজ্ঞেস করা, কী হলে পরিণতিটা বদলে যেত।"
          },
          {
            "en": "Then Qatada's sentence turns on the reader. Whatever I lean on, my health, my income, my people, my cleverness, someone before me had more of it, and it did not stand between him and the command of his Lord. The verse closes on knowledge and power, and at-Tabari reads that knowledge as including who will turn back. The respite of 35:45 is the time for that turning. The ruin lies behind those peoples; the road still lies in front of me.",
            "bn": "এরপর কাতাদার কথাটা ঘুরে দাঁড়ায় পাঠকের দিকে। আমি যার উপর ভর দিয়ে আছি, আমার স্বাস্থ্য, আমার আয়, আমার লোকজন, আমার বুদ্ধি, আমার আগে কারও কাছে তা আরও বেশি ছিল। তবু তার আর তার রবের হুকুমের মাঝে তা দেয়াল হয়ে দাঁড়াতে পারেনি। আয়াত শেষ হয় জ্ঞান আর কুদরতের কথায়। আর তাবারী সেই জ্ঞানের মধ্যে ধরেন, কে ফিরে আসবে তাও। ৩৫:৪৫ আয়াতের অবকাশ সেই ফেরার সময়। ধ্বংসস্তূপ পড়ে আছে ওই জাতিগুলোর পেছনে। পথটা এখনো আমার সামনে।"
          }
        ]
      }
    ]
  },
  "35:45": {
    "sections": [
      {
        "h": {
          "en": "Where Surah Fatir Comes to Rest",
          "bn": "সূরা ফাতির যেখানে এসে থামে"
        },
        "p": [
          {
            "en": "Surah Fatir ends here. The verse before it, 35:44, spoke of power: nothing in the heavens or on the earth can frustrate Allah, and peoples stronger than these were not saved by their strength. A listener might then ask why so much wrong goes on unanswered. The last verse replies. Tantawi, in al-Tafsir al-Wasit, says that Allah closes the noble surah by showing a side of His mercy to His servants. As-Sa'di says He mentions here the perfection of His forbearance, and how greatly He gives time to those who commit crimes and sins.",
            "bn": "সূরা ফাতির এখানেই শেষ। আগের আয়াত ৩৫:৪৪ বলেছে ক্ষমতার কথা: আসমান-যমীনের কিছুই আল্লাহকে ঠেকাতে পারে না, এদের চেয়ে শক্তিশালী জাতিকেও তাদের শক্তি বাঁচায়নি। শ্রোতার মনে তখন প্রশ্ন আসতে পারে, তাহলে এত অন্যায় জবাব ছাড়া চলছে কেন? শেষ আয়াত তার উত্তর দেয়। আল-ওয়াসীত তাফসীরে তানতাবী বলেন, বান্দাদের প্রতি নিজের রহমতের একটা দিক দেখিয়ে আল্লাহ এই মহান সূরার ইতি টানছেন। সা'দীর কথায়, আল্লাহ এখানে তাঁর সহনশীলতার পূর্ণতার কথা বলছেন, আর বলছেন অপরাধী ও গুনাহগারদের তিনি কত বেশি সময় দেন।"
          },
          {
            "en": "The sentence has a near twin in 16:61, and the reflection there tells of the shared half. What belongs to this verse is in the differences. There people are taken for their wrongdoing, here for what they earned. There no creature would be left upon it, here upon its back. And there the ending says that the term will not move by an hour, while here it says that Allah sees His servants. This article follows those words, which the surah keeps for its last breath.",
            "bn": "এ বাক্যের প্রায় যমজ একটি বাক্য আছে ১৬:৬১ আয়াতে, দুটির মিলের অংশ সেখানকার আলোচনায় এসেছে। এ আয়াতের নিজের কথা পাওয়া যায় অমিলগুলোয়। সেখানে পাকড়াওয়ের কারণ মানুষের জুলুম, এখানে তাদের কামাই। সেখানে বলা হয়েছে 'তার উপর' কোনো প্রাণী থাকত না, এখানে 'তার পিঠে'। সেখানে শেষ কথা, মেয়াদ এক মুহূর্তও নড়বে না। এখানে শেষ কথা, আল্লাহ তাঁর বান্দাদের দেখছেন। সূরা তার শেষ নিঃশ্বাসে যে শব্দগুলো রেখেছে, এ লেখা সেগুলো ধরেই এগোবে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Whole Bill at Once",
          "bn": "পুরো হিসাব একবারে চাইলে"
        },
        "p": [
          {
            "en": "Wa-law yu'akhidhu Allahu an-nasa bima kasabu: and if Allah were to take people to task for what they earned. At-Tabari explains the verb as punishing them and requiting them. What they earned is, in his words, the sins and acts of disobedience they did and the wrongs they committed. Al-Baghawi has one word for it, crimes, and al-Qurtubi has another, sins. Ibn Kathir adds the measure that makes the sentence so heavy: if He took them to task for all of their sins.",
            "bn": "ওয়া লাও ইউআখিযুল্লাহুন নাসা বিমা কাসাবূ: আর মানুষ যা কামাই করেছে তার জন্য আল্লাহ যদি তাদের পাকড়াও করতেন। তাবারীর ব্যাখ্যায় এ পাকড়াও মানে শাস্তি দেওয়া, কাজের বদলা দেওয়া। আর কামাই মানে তাদের করা গুনাহ, নাফরমানি আর অপরাধ। বাগাভী এক শব্দে বলেন, অপরাধ। কুরতুবীও এক শব্দে বলেন, গুনাহ। ইবন কাসীর এমন একটা মাপ জুড়ে দেন, যাতে বাক্যটা ভারী হয়ে ওঠে: যদি তিনি তাদের সব গুনাহের জন্যই ধরতেন।"
          },
          {
            "en": "All of them is the point. Most of us can name a few faults that we would be ready to answer for. The verse imagines the full list, including what was forgotten, excused or never noticed, and every person's list laid beside it. It says an-nas, people, and singles out no nation. The reader is therefore inside the sentence from its first words. The if is there too, and it stays an if: this is what has not been done.",
            "bn": "আসল কথা ওই 'সব' শব্দে। কিছু দোষের নাম আমরা প্রায় সবাই বলতে পারি, যেগুলোর জবাব দিতে রাজি আছি। আয়াত ভাবতে বলছে পুরো তালিকার কথা। যা ভুলে গেছি, যার অজুহাত বানিয়ে নিয়েছি, যা খেয়ালই করিনি, সবই তাতে আছে, আর পাশে রাখা আছে বাকি সবার তালিকাও। আয়াত বলে আন-নাস, মানুষ; কোনো জাতিকে আলাদা করে না। তাই পাঠক প্রথম শব্দ থেকেই এ বাক্যের ভেতরে। আবার 'যদি' কথাটাও আছে, আর তা 'যদি'ই থেকে যায়: এমনটা করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "On the Back of the Earth",
          "bn": "যমীনের পিঠের উপর"
        },
        "p": [
          {
            "en": "Ma taraka 'ala zahriha: He would not have left upon its back. Whose back? The verse does not say. Al-Baghawi explains that it is the back of the earth, a pronoun for something not mentioned, and al-Muyassar and Tantawi name the earth as well. The reflection on 38:32 shows how Arabic can point in this way. By our count this is the only verse in the Qur'an that speaks of the earth's back. In 42:33 it is the sea that has a back, and ships would lie still on it if He stilled the wind.",
            "bn": "মা তারাকা 'আলা যাহরিহা: তার পিঠে তিনি রাখতেন না। কার পিঠ? আয়াত তা বলে দেয় না। বাগাভী বোঝান, এ হলো যমীনের পিঠ, সর্বনাম এখানে এমন কিছুর দিকে ইশারা করছে যার নাম নেওয়া হয়নি। মুয়াসসার আর তানতাবীও যমীনের কথাই বলেন। আরবি এভাবে কীভাবে ইশারা করে, ৩৮:৩২ আয়াতের আলোচনায় তা আছে। আমাদের গণনায় গোটা কুরআনে কেবল এ আয়াতেই যমীনের পিঠের কথা আছে। ৪২:৩৩ আয়াতে পিঠ সাগরের, তিনি বাতাস থামিয়ে দিলে জাহাজ তার উপর নিশ্চল পড়ে থাকত।"
          },
          {
            "en": "The image is ours to ponder, since the commentaries read here pass over it. A back is what carries. Everything that walks is being borne on that back at this moment, and 35:41 has just said that Allah holds the heavens and the earth themselves lest they cease. In the picture drawn here the back stays, and it is bare. To be on it at all, with other living things around us, is already to have been spared.",
            "bn": "ছবিটা নিয়ে এ ভাবনা আমাদের নিজেদের, কারণ এখানে পড়া তাফসীরগুলো এটা নিয়ে থামেনি। পিঠ হলো তা-ই, যা বোঝা বয়। যা কিছু হেঁটে বেড়ায়, এ মুহূর্তে এই পিঠই তাকে বয়ে চলেছে। একটু আগেই ৩৫:৪১ বলেছে, খোদ আসমান-যমীনকেও আল্লাহ ধরে রাখেন, যাতে তারা সরে না যায়। আর এখানকার ছবিতে পিঠটাই শুধু থাকে, তার উপর আর কিছু নেই। চারপাশের প্রাণীদের নিয়ে আমরা যে এখনো এ পিঠে আছি, এটাই তো এক রেহাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Animal, or Only People?",
          "bn": "সব প্রাণী, নাকি শুধু মানুষ?"
        },
        "p": [
          {
            "en": "Min dabbatin: any creature. How wide is the word? Al-Qurtubi lists three answers. Ibn Mas'ud (RA) said it means all animals, whatever creeps and whatever walks. Al-Kalbi said it means the jinn and mankind and nothing else, because they are held accountable through reason. The third view makes it people alone, and al-Qurtubi gives it to Ibn Jarir, who is at-Tabari, to al-Akhfash and to al-Husayn ibn al-Fadl. He himself finds the first more evident, since it comes from a great Companion.",
            "bn": "মিন দাব্বাহ: কোনো প্রাণী। শব্দটা কত দূর পর্যন্ত যায়? কুরতুবী তিনটি উত্তর তুলে ধরেন। ইবন মাসউদ (রাঃ) বলেন, এর মানে সব জীবজন্তু, যা কিছু বুকে হাঁটে আর যা কিছু পায়ে চলে। কালবী বলেন, শুধু জিন আর মানুষ, আর কিছু নয়, কারণ বিবেকবুদ্ধি আছে বলে তাদেরই জবাবদিহি আছে। তৃতীয় মতে কেবল মানুষ। কুরতুবী এ মত দেন ইবন জারীর, অর্থাৎ তাবারীর নামে, সঙ্গে আখফাশ আর হুসাইন ইবনুল ফাদলের নামে। কুরতুবীর নিজের কাছে প্রথমটিই বেশি স্পষ্ট, কারণ তা এসেছে এক বড় সাহাবীর কাছ থেকে।"
          },
          {
            "en": "At-Tabari's own comment on this verse, as we have it, says only a creature that treads upon it, without narrowing the word. Others bring the animals in. As-Sa'di says the punishment would have taken in everything, even the animals that carry no duty. Ibn Kathir says He would have destroyed all the people of the earth, with the beasts and provisions they own. Earlier in this surah, 35:28 names people, moving creatures and cattle side by side. We leave the question where these scholars leave it, with each view under its name.",
            "bn": "এ আয়াতে তাবারীর নিজের যে মন্তব্য আমাদের হাতে আছে, তাতে শুধু আছে: যমীনের উপর চলে এমন প্রাণী। শব্দটাকে তিনি সেখানে সংকীর্ণ করেননি। অন্যরা জীবজন্তুকেও এর ভেতরে আনেন। সা'দী বলেন, শাস্তি সবাইকে ঘিরে ফেলত, এমনকি যেসব জীবজন্তুর উপর কোনো দায়িত্ব নেই তাদেরও। ইবন কাসীর বলেন, আল্লাহ যমীনের সব মানুষকে ধ্বংস করতেন, সঙ্গে তাদের মালিকানার পশু আর রিযিকও। এ সূরারই ৩৫:২৮ আয়াতে মানুষ, চলমান প্রাণী আর গবাদিপশুর নাম পাশাপাশি এসেছে। আলেমরা প্রশ্নটা যেখানে রেখেছেন, আমরাও সেখানেই রাখি, প্রতিটি মত তার প্রবক্তার নামে।"
          }
        ]
      },
      {
        "h": {
          "en": "If the Rain Were Held Back",
          "bn": "বৃষ্টি যদি আটকে দেওয়া হতো"
        },
        "p": [
          {
            "en": "If animals are meant, how would they die for what people did? Several early voices give the same answer: through the sky. Ibn Kathir reports from Sa'id ibn Jubayr and as-Suddi that Allah would have given them no rain, and so all the animals would have died. Al-Qurtubi has it from ath-Thumali and Yahya ibn Sallam: Allah holds back the rain, and everything perishes. He links this to 2:159, where 'Ikrima and Mujahid took those who curse to be insects and beasts struck by drought; the reflection on 2:159 and 2:160 lays out that dispute.",
            "bn": "জীবজন্তুও যদি এর মধ্যে পড়ে, তবে মানুষের কাজের জন্য তারা মরবে কীভাবে? প্রথম যুগের কয়েকজনের উত্তর একই: আকাশের পথে। ইবন কাসীর সাঈদ ইবন জুবাইর আর সুদ্দীর কথা আনেন: আল্লাহ তাদের বৃষ্টি দিতেন না, ফলে সব জীবজন্তু মারা যেত। কুরতুবী একই কথা পান সুমালী আর ইয়াহইয়া ইবন সাল্লামের কাছে: আল্লাহ বৃষ্টি আটকে দেন, আর সবকিছু শেষ হয়ে যায়। তিনি একে জুড়ে দেন ২:১৫৯ আয়াতের সঙ্গে। সেখানে ইকরিমা আর মুজাহিদ লানতকারী বলতে বুঝেছেন খরায় ভোগা পোকামাকড় আর পশুদের। সে মতভেদ ২:১৫৯ ও ২:১৬০ আয়াতের আলোচনায় আছে।"
          },
          {
            "en": "Others thought of water that came, not water withheld. Qatada, in at-Tabari's chain, adds an exception to the verse: except what Nuh (AS) carried in the ship. In al-Qurtubi he says that Allah did this in the time of Nuh, a remark the reflection on 16:61 also has, and al-Baghawi writes the same: whatever was on the back of the earth was destroyed, except those in his ship. So for them the if has one precedent. Even then, as 11:40 tells, a pair of every kind was taken on board, and life on the earth went on.",
            "bn": "অন্যরা ভেবেছেন আটকে দেওয়া পানির কথা নয়, নেমে আসা পানির কথা। তাবারীর সনদে কাতাদা আয়াতের সঙ্গে একটা ব্যতিক্রম জুড়ে দেন: নূহ (আঃ) জাহাজে যা তুলেছিলেন তা বাদে। কুরতুবীর বর্ণনায় তিনি বলেন, নূহের যুগে আল্লাহ এমনটা করেছেন; কথাটা ১৬:৬১ আয়াতের আলোচনাতেও আছে। বাগাভীও তা-ই লেখেন: যমীনের পিঠে যা ছিল সব ধ্বংস হয়েছিল, কেবল তাঁর জাহাজে যারা ছিল তারা বাদে। তাঁদের কাছে তাই এ 'যদি'র একটা নজির আছে। তবু তখনো, ১১:৪০ যেমন জানায়, প্রতিটি জাতের এক জোড়া জাহাজে তোলা হয়েছিল, আর যমীনে প্রাণ টিকে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Man Who Said Mind Yourself",
          "bn": "যে বলেছিল, নিজেকে নিয়ে ভাবুন"
        },
        "p": [
          {
            "en": "Al-Qurtubi tells a short scene here, from Yahya ibn Abi Kathir. A man was urging what is right and forbidding what is wrong, and someone told him: look to yourself, for the wrongdoer harms no one but himself. Abu Hurayra (RA) answered sharply that this was untrue. He swore by Allah that a bustard wastes away and dies in its nest through the wrongdoing of the wrongdoer. The reflection on 16:61 has another telling of his words, and Ibn Mas'ud's (RA) saying about the dung beetle, which al-Qurtubi and Ibn Kathir repeat here.",
            "bn": "কুরতুবী এখানে ছোট্ট একটা দৃশ্য শোনান, ইয়াহইয়া ইবন আবী কাসীরের বর্ণনায়। এক লোক ভালো কাজের কথা বলছিল, মন্দ কাজে বাধা দিচ্ছিল। আরেকজন তাকে বলল, নিজেকে নিয়ে ভাবুন, জালিম তো কেবল নিজেরই ক্ষতি করে। আবু হুরায়রা (রাঃ) কড়া গলায় জবাব দিলেন, কথাটা সত্য নয়। আল্লাহর কসম করে তিনি বললেন, জালিমের জুলুমে হুবারা পাখিও নিজের বাসায় শুকিয়ে মারা যায়। তাঁর কথার আরেকটি বর্ণনা আছে ১৬:৬১ আয়াতের আলোচনায়। গুবরে পোকা নিয়ে ইবন মাসউদ (রাঃ)-এর কথাও সেখানে আছে, কুরতুবী আর ইবন কাসীর যা এখানেও এনেছেন।"
          },
          {
            "en": "The setting matters. The excuse was offered to silence someone who was speaking up, and it sounded modest: his sin is his own affair. These are a Companion's words and not a hadith of the Prophet ﷺ, and no commentary read here attaches a hadith or an occasion to this verse; the one hadith al-Qurtubi recalls here is about 2:159. A general narration in al-Bukhari (6512), from Abu Qatada (RA), comes near in meaning: when a wicked person dies, people, land, trees and animals find relief. The reflection on 30:41 quotes it in full.",
            "bn": "কথাটা কোথায় বলা হয়েছিল, সেটা জরুরি। যে লোক মুখ খুলেছিল, তাকে চুপ করাতেই এ অজুহাত, আর শুনতে তা বেশ বিনয়ী: ওর গুনাহ ওর নিজের ব্যাপার। মনে রাখা দরকার, জবাবটা একজন সাহাবীর কথা, নবী ﷺ-এর হাদীস নয়। এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস বা নাযিলের উপলক্ষ যুক্ত করেনি; কুরতুবী এখানে যে একটি হাদীসের কথা মনে করান, তা ২:১৫৯ আয়াত নিয়ে। বুখারীতে (৬৫১২) আবু কাতাদা (রাঃ)-এর একটি সাধারণ বর্ণনা অর্থের দিক থেকে কাছাকাছি: পাপাচারী কেউ মারা গেলে মানুষ, যমীন, গাছপালা আর জীবজন্তু স্বস্তি পায়। ৩০:৪১ আয়াতের আলোচনায় তা পুরো উদ্ধৃত আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Time With an Edge",
          "bn": "যে সময়ের কিনারা আছে"
        },
        "p": [
          {
            "en": "Wa-lakin yu'akhkhiruhum ila ajalin musamma: but He defers them to a named term. At-Tabari says what is deferred is their punishment, until a term known to Him and bounded: they will not fall short of it, nor go past it once they reach it. As-Sa'di puts the delay in two verbs that sound alike, yumhiluhum and la yuhmiluhum: He gives them time, and He does not neglect them. Someone wronged may need the second verb as much as the wrongdoer needs the first. The reflection on 18:58, which also says what they earned, has his answer on its purpose: He calls them to repent, and forgives them if they do.",
            "bn": "ওয়ালাকিন ইউআখখিরুহুম ইলা আজালিম মুসাম্মা: কিন্তু তিনি তাদের একটা নির্ধারিত মেয়াদ পর্যন্ত পিছিয়ে দেন। তাবারী বলেন, পিছিয়ে দেওয়া হয় তাদের শাস্তি, এমন এক মেয়াদ পর্যন্ত যা আল্লাহর জানা আর যার সীমা বাঁধা। তারা এর আগে থেমে যাবে না, আবার পৌঁছে গেলে একে পেরিয়েও যাবে না। সা'দী দেরিটা বোঝান প্রায় একই রকম শোনায় এমন দুটি ক্রিয়ায়, ইউমহিলুহুম আর লা ইউহমিলুহুম: তিনি তাদের সময় দেন, কিন্তু তাদের ছেড়ে দেন না। জালিমের যতটা দরকার প্রথম কথাটা, মজলুমের হয়তো ততটাই দরকার দ্বিতীয়টা। ১৮:৫৮ আয়াতেও মানুষের কামাইয়ের কথা আছে। এ সময় কীসের জন্য, সা'দীর সেই উত্তর আছে সেখানকার আলোচনায়: আল্লাহ মানুষকে তওবার দিকে ডাকেন, আর তারা তওবা করলে তিনি মাফ করে দেন।"
          },
          {
            "en": "When does it fall? Ibn Kathir says the Day of Resurrection, when He will call them to account and pay every worker for his work, and Tantawi names the same Day; al-Qurtubi reports it from Yahya. Muqatil, also in al-Qurtubi, says the term is what He promised them in the Preserved Tablet. Al-Muyassar says only a time known to Him. The reflection on 16:61 adds the view that it is each person's death. We also notice that in 35:13 the sun and the moon run to a named term.",
            "bn": "সে মেয়াদ কখন ফুরাবে? ইবন কাসীর বলেন কিয়ামতের দিন, যেদিন আল্লাহ তাদের হিসাব নেবেন আর প্রত্যেককে তার কাজের পুরো পাওনা দেবেন। তানতাবীও সেই দিনের কথাই বলেন, আর কুরতুবী ইয়াহইয়ার কাছ থেকে একই কথা আনেন। কুরতুবীতে মুকাতিলের মতও আছে: এ মেয়াদ হলো লাওহে মাহফুজে তাদের যে ওয়াদা দেওয়া হয়েছে। মুয়াসসার শুধু বলে, আল্লাহর জানা এক সময়। ১৬:৬১ আয়াতের আলোচনায় আরেকটি মত আছে, প্রত্যেকের নিজের মৃত্যু। আমরা আরও লক্ষ করি, ৩৫:১৩ আয়াতে সূর্য আর চাঁদও চলে নির্ধারিত মেয়াদ পর্যন্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "The Last Word Is Seeing",
          "bn": "শেষ শব্দটি দেখার"
        },
        "p": [
          {
            "en": "Fa-idha ja'a ajaluhum: and when their term comes. We expect the sentence to end with what will be done to them. It ends instead with fa-inna Allaha kana bi-'ibadihi basira: then Allah is ever Seeing of His servants. At-Tabari unfolds the seeing. Allah sees who deserves to be punished and who has earned honour, who obeyed Him in the world and who associated others with Him. Not one of them is hidden from Him, and no knowledge of their affairs escapes Him. As-Sa'di draws out the result: He repays them according to what He knows of them, good and evil.",
            "bn": "ফাইযা জাআ আজালুহুম: তারপর যখন তাদের মেয়াদ এসে যাবে। আমরা ভাবি, বাক্য এবার বলবে তাদের সঙ্গে কী করা হবে। কিন্তু বাক্য শেষ হয় এভাবে, ফাইন্নাল্লাহা কানা বিইবাদিহী বাসীরা: আল্লাহ তো তাঁর বান্দাদের সবসময়ই দেখছেন। এ দেখার ভেতরটা তাবারী খুলে দেন। আল্লাহ দেখেন কে শাস্তির যোগ্য আর কে সম্মানের, দুনিয়ায় কে তাঁর আনুগত্য করেছে আর কে তাঁর সঙ্গে শরীক করেছে। তাদের একজনও তাঁর কাছে লুকানো নয়, তাদের কোনো বিষয়ই তাঁর জ্ঞানের বাইরে যায় না। ফলটা টানেন সা'দী: তাদের ভালো-মন্দ যা তিনি জানেন, সে অনুযায়ী তিনি প্রতিদান দেবেন।"
          },
          {
            "en": "Who are His servants here? Al-Baghawi reports from Ibn 'Abbas (RA) that the verse means both the people who obey Him and the people who disobey Him. Al-Qurtubi explains the Seeing as of those among them who deserve punishment, and adds a point of grammar: the word when is not governed by Seeing but by comes. We take from this, as our own remark, that the seeing does not start on that day. It is the term that arrives; the sight was there all along, through every year in which nothing seemed to happen.",
            "bn": "এখানে 'তাঁর বান্দা' কারা? বাগাভী ইবন আব্বাস (রাঃ)-এর কথা আনেন: যারা তাঁর আনুগত্য করে আর যারা নাফরমানি করে, দুই দলই উদ্দেশ্য। কুরতুবীর ব্যাখ্যায় এ দেখা তাদের মধ্যে যারা শাস্তির যোগ্য, তাদের দেখা। সঙ্গে তিনি ব্যাকরণের একটা কথা যোগ করেন: 'যখন' শব্দটির সম্পর্ক 'দেখছেন'-এর সঙ্গে নয়, 'আসবে'-র সঙ্গে। এ থেকে আমরা যা বুঝি, তা আমাদের নিজেদের কথা: দেখাটা সেদিন শুরু হবে না। সেদিন আসবে মেয়াদ। দেখা চলছিল আগে থেকেই, সেই সব বছর জুড়েও, যখন মনে হতো কিছুই ঘটছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Hardship Is Not a Charge Sheet",
          "bn": "কষ্ট কারও অপরাধের দলিল নয়"
        },
        "p": [
          {
            "en": "One thing must be said plainly. This verse does not make anyone's hardship a proof of that person's sin. It speaks of a reckoning that has been put off, so an illness, a drought, a flood or a lost child cannot be presented from it as that reckoning arriving. Nor is an easy life a sign of innocence, since the verse says that everyone is living on deferred time. It licenses nothing against any living person or community.",
            "bn": "একটা কথা স্পষ্ট করে বলা দরকার। কারও কষ্ট তার গুনাহের প্রমাণ, এ আয়াত তা বলে না। আয়াত বলছে এমন এক হিসাবের কথা, যা পিছিয়ে দেওয়া হয়েছে। তাই কারও অসুখ, খরা, বন্যা বা সন্তান হারানোকে এ আয়াত দেখিয়ে বলা যায় না যে সেই হিসাব এসে গেছে। আরামের জীবনও নির্দোষ হওয়ার চিহ্ন নয়, কারণ আয়াতের কথায় সবাই বেঁচে আছে পিছিয়ে দেওয়া সময়ের ভেতরে। কোনো জীবিত মানুষ বা সমাজের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না।"
          },
          {
            "en": "If you are ill or grieving as you read this, nothing in this verse accuses you. In 42:30 affliction is tied to what hands have earned, and even there the reflection on it says that no reader may tell someone who is sick or bereaved that the suffering is a punishment for their sins. The reflection on 29:2 and 29:3 quotes a narration that the prophets are tried most severely.",
            "bn": "আপনি যদি অসুস্থ অবস্থায় বা শোকের ভেতরে এ লেখা পড়েন, তবে জানবেন, এ আয়াতের কিছুই আপনাকে দোষী করছে না। ৪২:৩০ আয়াতে বিপদকে জুড়ে দেওয়া হয়েছে হাতের কামাইয়ের সঙ্গে। সেখানকার আলোচনাও বলে, অসুস্থ বা স্বজনহারা কাউকে কোনো পাঠক বলতে পারে না যে তার কষ্ট তার গুনাহের শাস্তি। নবীদের পরীক্ষাই সবচেয়ে কঠিন হয়, এ বর্ণনা ২৯:২ ও ২৯:৩ আয়াতের আলোচনায় উদ্ধৃত আছে।"
          },
          {
            "en": "What remains is a use for the time. If I am the one who did wrong, today is part of the deferral, and it can hold a tawba, a returned right, a message I have put off sending. If I am the one who was wronged, the silence does not mean that nobody saw. And if I am only a bystander, the bird in its nest is a reason to speak up kindly and not to say that it is none of my business. The surah leaves each of us under the same sight.",
            "bn": "বাকি থাকে সময়টা কাজে লাগানো। অন্যায়টা যদি আমার হয়, তবে আজকের দিনটা সেই পিছিয়ে দেওয়া সময়েরই অংশ। এতে তওবার জায়গা আছে, কারও হক ফিরিয়ে দেওয়ার জায়গা আছে, যে বার্তাটা পাঠাব পাঠাব করেও পাঠাইনি তারও জায়গা আছে। অন্যায়টা যদি আমার সঙ্গে হয়ে থাকে, তবে এ নীরবতার মানে এই নয় যে কেউ দেখেনি। আর আমি যদি নিছক পাশে দাঁড়ানো মানুষ হই, বাসায় মরতে বসা পাখিটা আমাকে বলে নরম গলায় মুখ খুলতে, 'আমার কী' বলে সরে না যেতে। সূরা আমাদের প্রত্যেককে রেখে যায় একই দৃষ্টির সামনে।"
          }
        ]
      }
    ]
  }
});
