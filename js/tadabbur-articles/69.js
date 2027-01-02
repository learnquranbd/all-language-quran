/**
 * Tadabbur long-form articles — surah 69.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "69:1": {
    "sections": [
      {
        "h": {
          "en": "A Name Set Down Alone",
          "bn": "একা দাঁড়ানো একটি নাম"
        },
        "p": [
          {
            "en": "Al-haqqa. The verse is one word, and the surah takes its name from it. No verb comes before it and nothing is said about it yet; it simply stands, the way a herald might call out a single word and wait. The next two verses only turn it into a question, what is al-haqqa, and what can make you know what al-haqqa is, before 69:4 turns to the peoples who denied it. Everything that follows hangs on this first word, so the commentators pause on it.",
            "bn": "আল-হাক্কাহ। আয়াতটি একটিমাত্র শব্দ, আর সূরার নামও এসেছে এ থেকেই। আগে কোনো ক্রিয়া নেই, শব্দটি সম্পর্কে এখনো কিছু বলাও হয়নি। শব্দটি শুধু দাঁড়িয়ে আছে, যেন কোনো ঘোষক একটি শব্দ উচ্চারণ করে থেমে অপেক্ষা করছে। পরের দুটি আয়াত এটিকে শুধু প্রশ্নে রূপ দেয়: আল-হাক্কাহ কী? আর কিসে আপনাকে জানাবে আল-হাক্কাহ কী? তারপর ৬৯:৪ আয়াত চলে যায় সেই জাতিগুলোর দিকে, যারা একে মিথ্যা বলেছিল। পরের সবকিছু ঝুলে আছে এই প্রথম শব্দের উপর, তাই তাফসীরকারেরা এখানে থামেন।"
          },
          {
            "en": "On what the word refers to there is no dispute. At-Tabari relays from Ibn Abbas (RA) that al-haqqa is one of the names of the Day of Resurrection, which Allah made great and warned His servants of. He relays from Ikrima and from ad-Dahhak the same identification in a single word: the Resurrection. Ibn Kathir, as-Sa'di and al-Baghawi all open the same way. The question the commentators answer differently is not which day is meant, but why this particular name was given to it.",
            "bn": "শব্দটি কাকে বোঝায়, তা নিয়ে কোনো মতভেদ নেই। তাবারী ইবন আব্বাস (রাঃ) থেকে আনেন: আল-হাক্কাহ কিয়ামতের দিনের নামগুলোর একটি, আল্লাহ একে মহান করেছেন আর বান্দাদের এ সম্পর্কে সাবধান করেছেন। ইকরিমা ও দাহহাক থেকেও তিনি একই কথা আনেন এক শব্দে: কিয়ামত। ইবন কাসীর, সা'দী ও বাগাভীও শুরু করেন এভাবেই। তাফসীরকারেরা যে প্রশ্নে ভিন্ন ভিন্ন উত্তর দেন, তা হলো কোন দিনের কথা বলা হচ্ছে সেটা নয়, বরং দিনটির ঠিক এই নামটি কেন।"
          },
          {
            "en": "The surah is Makkan. Al-Qurtubi says so in everyone's word and counts fifty-one verses; Ibn Kathir and al-Baghawi likewise call it Makkan. Ma'arif al-Qur'an describes it as almost wholly devoted to the certainty of the Resurrection, its terrors, and the end of those who denied and those who believed. That is the frame for this word: a surah that soon tells of peoples who called the Day a lie opens by naming it for the very thing they denied, that it would come true.",
            "bn": "সূরাটি মাক্কী। কুরতুবী বলেন, এ ব্যাপারে সবাই একমত, আর আয়াত গোনেন একান্নটি। ইবন কাসীর ও বাগাভীও একে মাক্কী বলেন। মাআরিফুল কুরআনের ভাষায়, সূরাটির প্রায় পুরোটাই কিয়ামতের অনিবার্যতা, তার বিভীষিকা, আর অস্বীকারকারী ও মুমিনদের পরিণাম নিয়ে। এই শব্দকে বুঝতে হবে এই প্রেক্ষাপটে। যে সূরা একটু পরেই শোনাবে দিনটিকে মিথ্যা বলা জাতিগুলোর কথা, তা শুরু হচ্ছে দিনটিকে এমন নামে ডেকে, যা ঠিক তাদের অস্বীকারের জবাব: দিনটি সত্য হয়ে আসবেই।"
          }
        ]
      },
      {
        "h": {
          "en": "When a Thing Falls Due",
          "bn": "যখন কিছু পাওনা হয়ে যায়"
        },
        "p": [
          {
            "en": "The word comes from the root h-q-q, the root of haqq, truth and due. At-Tabari and al-Baghawi both give the everyday Arabic usage that anchors it: haqqa 'alayhi ash-shay', said when a thing has become binding on someone, as a debt falls due. Al-Baghawi supports it with a verse from az-Zumar, where those driven to Hell admit that the messengers came, but the word of punishment came true against the disbelievers (39:71). The same verb, haqqat, there means a sentence that has become due and can no longer be turned aside.",
            "bn": "শব্দটি এসেছে হ-ক-ক ধাতু থেকে, যে ধাতু থেকে এসেছে হক, অর্থাৎ সত্য ও প্রাপ্য। তাবারী ও বাগাভী দুজনেই আরবের রোজকার একটি ব্যবহার তুলে ধরেন, যার উপর অর্থটি দাঁড়িয়ে আছে: হাক্কা আলাইহিশ শাই'। কোনো কিছু কারও উপর অবশ্যপালনীয় হয়ে গেলে এ কথা বলা হয়, যেমন ঋণ শোধের সময় এসে গেলে। বাগাভী এর সমর্থনে সূরা যুমারের একটি আয়াত আনেন। সেখানে জাহান্নামের দিকে তাড়িয়ে নেওয়া লোকেরা স্বীকার করে, রাসূলেরা এসেছিলেন, কিন্তু কাফিরদের উপর শাস্তির বাণী সত্য হয়ে গেছে (৩৯:৭১)। সেখানে হাক্কাত ক্রিয়াটি বোঝায় এমন এক রায়, যা প্রাপ্য হয়ে গেছে, আর ফেরানো যায় না।"
          },
          {
            "en": "Both at-Tabari and al-Qurtubi add that the Arabs used the word in more than one form, which they count as three dialects of a single meaning; al-Qurtubi names the third as al-haqq itself. He also quotes an Arab saying about a man who fled once he had come to know the haqqa from the speaker. The detail is small but it settles one thing: the word was ordinary Arabic for a right that has come due, not a term coined for this verse.",
            "bn": "তাবারী ও কুরতুবী দুজনেই যোগ করেন, আরবরা শব্দটিকে একাধিক রূপে বলত, আর তাঁরা এগুলোকে একই অর্থের তিনটি আঞ্চলিক রূপ গণ্য করেন। কুরতুবীর তালিকায় তৃতীয় রূপটি খোদ আল-হাক্ক। আরবদের একটি প্রবাদও তিনি আনেন: এক লোক বক্তার কাছ থেকে হাক্কাহ টের পেয়েই পালিয়েছিল। খুঁটিনাটি হলেও এতে একটা বিষয় স্পষ্ট হয়। শব্দটি এ আয়াতের জন্য বানানো কোনো পরিভাষা নয়, বরং পাওনা হয়ে যাওয়া অধিকারের জন্য আরবদের চেনা শব্দ।"
          }
        ]
      },
      {
        "h": {
          "en": "When Matters Come True",
          "bn": "যখন সব বিষয় সত্য হয়"
        },
        "p": [
          {
            "en": "At-Tabari's own explanation is a single clause: al-haqqa is the Hour in which matters come true and in which recompense for deeds becomes due. Al-Baghawi gives the same reason among his readings: in it recompense for deeds becomes binding. Ibn Kathir puts it in terms of the two things Allah has announced: it is so named because in it the promise and the threat are realised. The Muyassar joins both ideas: the Resurrection that occurs in truth, in which the promise and the threat are realised.",
            "bn": "তাবারীর নিজের ব্যাখ্যা এক বাক্যের: আল-হাক্কাহ সেই প্রহর, যাতে সব বিষয় সত্য হয়ে ফলে, আর যাতে আমলের প্রতিদান অবধারিত হয়। বাগাভীও তাঁর ব্যাখ্যাগুলোর মধ্যে একই কারণ রাখেন: সেদিন আমলের প্রতিদান অবশ্যম্ভাবী হয়ে যায়। ইবন কাসীর কথাটা বলেন আল্লাহর ঘোষিত দুটি বিষয়ের ভাষায়। দিনটির এ নাম, কারণ সেদিন প্রতিশ্রুতি ও হুমকি দুটোই বাস্তব হবে। মুয়াসসার দুটো ভাবকে এক করে: সত্যি সত্যি সংঘটিত কিয়ামত, যাতে প্রতিশ্রুতি ও হুমকি বাস্তবায়িত হয়।"
          },
          {
            "en": "Al-Qurtubi adds a grammatical remark on at-Tabari's reading. If al-haqqa means the time in which matters come true, then the Day itself is not what comes true; things come true in it. He says at-Tabari seems to have made it like the Arab phrase layl na'im, a sleeping night. The night does not sleep; people sleep in it, and the description passes to the time that holds the act. So too here: the Day is called the one that comes true because everything that was foretold comes true within it.",
            "bn": "তাবারীর এ ব্যাখ্যার উপর কুরতুবী ব্যাকরণের একটি মন্তব্য যোগ করেন। আল-হাক্কাহ মানে যদি হয় সেই সময়, যাতে সব বিষয় সত্য হয়, তবে দিনটি নিজে সত্য হচ্ছে না, সত্য হচ্ছে তার ভেতরের বিষয়গুলো। কুরতুবী বলেন, তাবারী যেন একে আরবদের লাইলুন নাইম, অর্থাৎ ঘুমন্ত রাত, কথাটির মতো ধরেছেন। রাত তো ঘুমায় না, মানুষ রাতে ঘুমায়। কাজের বিশেষণটা গিয়ে বসে সেই সময়ের উপর, যার ভেতরে কাজটা ঘটে। এখানেও তেমনি। দিনটিকে সত্য হয়ে আসা দিন বলা হচ্ছে, কারণ যা কিছুর খবর দেওয়া হয়েছিল, সবই তার ভেতরে সত্য হয়ে ফলবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Each Worker Given His Deed",
          "bn": "প্রত্যেকে পায় নিজের আমল"
        },
        "p": [
          {
            "en": "A second line of explanation looks at what the Day makes due to each person. At-Tabari relays from Qatada two wordings of one idea. In one, it is the Hour that made each worker's deed due to him; in the other, it made due to every people their deeds. The verb is ahaqqat, made binding, and what it binds is the deed itself to the one who did it. Nothing done is lost in transit, and nothing lands on the wrong person.",
            "bn": "ব্যাখ্যার দ্বিতীয় একটি ধারা দেখে, দিনটি প্রত্যেক মানুষের জন্য কী প্রাপ্য করে দেয়। তাবারী কাতাদা থেকে একই ভাবের দুটি ভাষ্য আনেন। একটিতে আছে, এটি সেই প্রহর, যা প্রত্যেক আমলকারীর জন্য তার আমল অবধারিত করে দিয়েছে। অন্যটিতে আছে, এটি প্রত্যেক জাতির জন্য তাদের আমল অবধারিত করে দিয়েছে। ক্রিয়াটি আহাক্কাত, অর্থাৎ অবধারিত করেছে। আর যা অবধারিত হয়, তা হলো আমল নিজেই, তার কর্তার সঙ্গে বাঁধা। পথে কোনো আমল হারায় না, ভুল লোকের ঘাড়েও গিয়ে পড়ে না।"
          },
          {
            "en": "Al-Qurtubi carries the same thought in two further explanations, each introduced only as it is said. One: it is called al-haqqa because it made the Garden due to some peoples and the Fire due to others. The other: on that Day every human being becomes deserving of the recompense of his own deed. Both readings move the weight from the Day to the person standing in it. The Day is certain, but what it makes certain for you was being written long before it arrived.",
            "bn": "কুরতুবী একই চিন্তা আরও দুটি ব্যাখ্যায় আনেন, দুটিই কেবল 'বলা হয়' কথাটি দিয়ে। এক: এর নাম আল-হাক্কাহ, কারণ এটি কিছু জাতির জন্য জান্নাত আর কিছু জাতির জন্য জাহান্নাম অবধারিত করে দিয়েছে। দুই: সেদিন প্রত্যেক মানুষ নিজের আমলের প্রতিদানের যোগ্য হয়ে যায়। দুটো ব্যাখ্যাই ভারটা দিন থেকে সরিয়ে আনে দিনের সামনে দাঁড়ানো মানুষটির উপর। দিনটি নিশ্চিত, কিন্তু সে দিন আপনার জন্য কী নিশ্চিত করবে, তা লেখা হচ্ছিল দিনটি আসার অনেক আগে থেকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "No Denying Its Arrival",
          "bn": "যার আগমন অস্বীকারের নয়"
        },
        "p": [
          {
            "en": "A third set of explanations reads the word as certainty itself. Al-Baghawi's first reason is that it has come true, so there is nothing to belie it. Al-Qurtubi records, as something said, that it is so named because it comes without any doubt. Al-Kisa'i, cited by both al-Baghawi and al-Qurtubi, and al-Mu'arrij, cited by al-Qurtubi, gloss it simply as the Day of Truth. On these readings the name answers the denier before the surah has even described him.",
            "bn": "ব্যাখ্যার তৃতীয় একটি দল শব্দটিকে পড়ে খোদ নিশ্চয়তা হিসেবে। বাগাভীর প্রথম কারণ: দিনটি সত্য হয়ে গেছে, তাকে মিথ্যা বলার কিছু নেই। কুরতুবী 'বলা হয়' বলে উল্লেখ করেন, এর এ নাম কারণ এটি আসবে কোনো সন্দেহ ছাড়াই। কিসাঈ, যাঁর কথা বাগাভী ও কুরতুবী দুজনেই আনেন, আর মুআররিজ, যাঁর কথা কুরতুবী আনেন, শব্দটির সোজা অর্থ করেন: সত্যের দিন। এসব ব্যাখ্যায় সূরা অস্বীকারকারীর বর্ণনা দেওয়ার আগেই নামটি তার জবাব দিয়ে দেয়।"
          },
          {
            "en": "As-Sa'di joins arrival and disclosure. The Day comes true and descends upon creation, and in it the realities of things and what is hidden in the breasts appear. Al-Baghawi has a related reading, introduced as it is said, that in it are the realities of matters. Here al-haqqa is not only the day that certainly comes but the day on which everything shows what it truly was: the intention behind the deed, the belief behind the words, the heart behind the face.",
            "bn": "সা'দী আগমন আর উন্মোচন দুটোকে একসঙ্গে বাঁধেন। দিনটি সত্য হয়ে সৃষ্টিকুলের উপর নেমে আসে, আর তাতে প্রকাশ পায় সব বিষয়ের আসল রূপ ও বুকের ভেতরের লুকানো কথা। বাগাভীরও কাছাকাছি একটি ব্যাখ্যা আছে, 'বলা হয়' দিয়ে: সেদিন সব বিষয়ের হাকীকত প্রকাশিত। এখানে আল-হাক্কাহ শুধু নিশ্চিতভাবে আসা দিন নয়। এটি সেই দিন, যেদিন সবকিছু দেখিয়ে দেবে তার আসল চেহারা। আমলের পেছনের নিয়ত, কথার পেছনের বিশ্বাস, মুখের আড়ালের অন্তর।"
          },
          {
            "en": "Ma'arif al-Qur'an gives the word two senses and applies both. In the first, al-haqqa is an established fact, so the Day itself is a truth whose occurrence is certain. In the second, it is something that proves another thing true, so the Day will prove to the believers the reality of Paradise and to the unbelievers the reality of Hell. None of these readings cancels another. The commentators lay them side by side, and the reader may hold them together.",
            "bn": "মাআরিফুল কুরআন শব্দটির দুটি অর্থ দেয় এবং দুটোই এখানে খাটায়। প্রথম অর্থে আল-হাক্কাহ এক প্রতিষ্ঠিত সত্য, অর্থাৎ দিনটি নিজেই এমন সত্য, যার সংঘটন নিশ্চিত। দ্বিতীয় অর্থে এটি এমন কিছু, যা অন্য কিছুকে সত্য প্রমাণ করে। সে অর্থে দিনটি মুমিনদের সামনে জান্নাতের বাস্তবতা আর কাফিরদের সামনে জাহান্নামের বাস্তবতা প্রমাণ করে দেবে। এসব ব্যাখ্যার কোনোটি অন্যটিকে বাতিল করে না। তাফসীরকারেরা এগুলো পাশাপাশি রাখেন, আর পাঠক সবগুলোকে একসঙ্গে ধরে রাখতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Overcoming Every Disputer",
          "bn": "প্রত্যেক বিতর্ককারীর উপর বিজয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi also brings a reading from the lexicographer al-Azhari that draws on another use of the root. The Arabs said haqaqtuhu, meaning I disputed with him and overcame him. On this sense, the Resurrection is al-haqqa because it overcomes everyone who disputed about the religion of Allah with falsehood, that is, every adversary. Al-Qurtubi supports the usage from the Sihah dictionary: haqqahu means he disputed with him, each claiming the right was his, and when one prevailed it was said that he had won the right.",
            "bn": "কুরতুবী অভিধানবিদ আযহারী থেকে আরেকটি ব্যাখ্যা আনেন, যা ধাতুটির অন্য এক ব্যবহারের উপর দাঁড়ানো। আরবরা বলত হাকাকতুহু, অর্থাৎ আমি তার সঙ্গে বিবাদ করে তাকে হারিয়ে দিয়েছি। এই অর্থে কিয়ামত আল-হাক্কাহ, কারণ যে-ই আল্লাহর দ্বীন নিয়ে বাতিল দিয়ে বিবাদ করেছে, অর্থাৎ প্রত্যেক প্রতিপক্ষ, তাকে সে পরাস্ত করবে। কুরতুবী এ ব্যবহারের সমর্থন আনেন সিহাহ অভিধান থেকে। কেউ কারও সঙ্গে বিবাদ করলে আর দুজনেই হক নিজের বলে দাবি করলে বলা হতো হাক্কাহু। আর একজন জিতে গেলে বলা হতো, সে হক জিতে নিয়েছে।"
          },
          {
            "en": "This reading gives the name an edge the others lack. Many arguments against faith are never answered in this world to the arguer's satisfaction; some are simply outlasted. Al-Azhari's sense says that the last word belongs to the Day itself. It does not claim that every debate will be won here, or that believers should treat every questioner as an enemy. It places the final settling of the matter beyond human argument, where falsehood has no voice left to dispute with.",
            "bn": "এই ব্যাখ্যা নামটিকে এমন এক ধার দেয়, যা অন্যগুলোতে নেই। ঈমানের বিরুদ্ধে অনেক যুক্তির জবাব এ দুনিয়ায় যুক্তিদাতার মন মতো দেওয়া হয় না। কোনো কোনোটা কেবল সময়ের সঙ্গে ফুরিয়ে যায়। আযহারীর অর্থ বলে, শেষ কথাটা দিনটিরই। এর মানে এই নয় যে প্রতিটি তর্ক এখানেই জেতা যাবে, কিংবা প্রশ্ন করা প্রত্যেককে মুমিনেরা শত্রু ভাববে। এটি বিষয়টির চূড়ান্ত মীমাংসাকে মানুষের তর্কের বাইরে নিয়ে যায়, যেখানে বাতিলের আর তর্ক করার মতো কোনো কণ্ঠ থাকবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Zayd, and What a Zayd",
          "bn": "যায়দ, আর কী সে যায়দ"
        },
        "p": [
          {
            "en": "At-Tabari reads the opening words as one sentence, al-haqqatu ma l-haqqa, and explains its grammar. The second al-haqqa stands in for the first, as a pronoun would, and the whole is an exclamation of wonder at it, as the Arabs say Zayd, ma Zayd: Zayd, and what a Zayd he is. The question ma l-haqqa, which Hour is al-haqqa, is the predicate of the first word. He cites two Qur'anic parallels of the same build: the companions of the right, what are the companions of the right (56:27), and al-qari'a, ma l-qari'a (101:1 and 101:2).",
            "bn": "তাবারী শুরুর শব্দগুলোকে একটি বাক্য হিসেবে পড়েন, আল-হাক্কাতু মাল-হাক্কাহ, আর এর ব্যাকরণ খুলে বলেন। দ্বিতীয় আল-হাক্কাহ প্রথমটির জায়গায় বসেছে, সর্বনাম যেমন বসে। পুরো কথাটা তাকে নিয়ে বিস্ময়ের প্রকাশ, যেমন আরবরা বলে, যায়দ, মা যায়দ: যায়দ, আর কী সে যায়দ! মাল-হাক্কাহ প্রশ্নটি, অর্থাৎ কোন সে প্রহর আল-হাক্কাহ, প্রথম শব্দটির বিধেয়। তিনি একই গড়নের দুটি কুরআনি দৃষ্টান্ত দেন: আর ডান দিকের লোকেরা, কী সেই ডান দিকের লোকেরা (৫৬:২৭)। আর আল-কারিআহ, মাল-কারিআহ (১০১:১ ও ১০১:২)।"
          },
          {
            "en": "Why ask a question at all, about something already named? As-Sa'di answers that Allah magnified the matter of the Day and made it weighty by repeating it in these words, because it has a great standing and an immense terror. Ibn Kathir likewise says that Allah thereby declared the greatness of the matter. Ma'arif al-Qur'an says the questions are put so the reader realises how horrifying the experience will be, beyond ordinary experience or even imagination. The question is not a request for information; it is a pause in which the listener is made to feel how little he knows.",
            "bn": "যার নাম আগেই বলা হয়েছে, তাকে নিয়ে আবার প্রশ্ন কেন? সা'দীর উত্তর: এভাবে বারবার বলে আল্লাহ দিনটির ব্যাপারকে বড় ও ভারী করে তুলেছেন, কারণ এর মর্যাদা বিশাল আর ভয়াবহতা প্রচণ্ড। ইবন কাসীরও বলেন, এভাবে আল্লাহ বিষয়টির মাহাত্ম্য ঘোষণা করেছেন। মাআরিফুল কুরআন বলে, প্রশ্নগুলো রাখা হয়েছে যাতে পাঠক বোঝেন অভিজ্ঞতাটা কত ভয়ংকর হবে, সাধারণ অভিজ্ঞতা এমনকি কল্পনারও বাইরে। প্রশ্নটা তথ্য জানতে চাওয়া নয়। এটি এক বিরতি, যাতে শ্রোতা টের পান তিনি কত কম জানেন।"
          },
          {
            "en": "The name will not be the surah's last word for that Day. Ma'arif al-Qur'an notes that this surah uses three names for it: al-haqqa here, al-qari'a, the Striking Calamity, in 69:4, and al-waqi'a, the Event, in 69:15. Each names it from a different side: what comes true, what strikes, what befalls. The answer to the opening question, when it comes in 69:4, begins not with a description of the Day but with peoples who called it false, and that account belongs to those verses. Those verses describe what they describe, and license nothing against any living person or community.",
            "bn": "সেদিনের জন্য এই নামটিই সূরার শেষ কথা নয়। মাআরিফুল কুরআন জানায়, এ সূরায় দিনটির তিনটি নাম এসেছে: এখানে আল-হাক্কাহ, ৬৯:৪ আয়াতে আল-কারিআহ, অর্থাৎ আঘাতকারী মহাবিপদ, আর ৬৯:১৫ আয়াতে আল-ওয়াকিআহ, অর্থাৎ যা ঘটবেই। প্রতিটি নাম দিনটিকে দেখায় ভিন্ন দিক থেকে: যা সত্য হয়, যা আঘাত করে, যা ঘটে যায়। শুরুর প্রশ্নের উত্তর যখন ৬৯:৪ আয়াতে আসে, তা শুরু হয় দিনটির বর্ণনা দিয়ে নয়, বরং যারা একে মিথ্যা বলেছিল সেই জাতিগুলোর কথা দিয়ে। সে কাহিনি ওই আয়াতগুলোরই। সেগুলো যা বর্ণনা করে তা-ই বর্ণনা করে, আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুর অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Settling Accounts Before the Day",
          "bn": "দিন আসার আগেই হিসাব মেটানো"
        },
        "p": [
          {
            "en": "On reports, the sources are thin. None of the commentaries fetched for this verse attaches a sound hadith to it. Al-Qurtubi relays, through Abu z-Zahiriyya from Abu Hurayra (RA), a report raised to the Prophet ﷺ about a merit of reciting part of this surah; he names no collection and gives no grading, so this article leaves its content aside. What the verse teaches stands on the word itself and on what the commentators drew from it, not on any narration.",
            "bn": "বর্ণনার দিক থেকে উৎস খুবই কম। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। কুরতুবী আবুয যাহিরিয়্যাহর সূত্রে আবু হুরায়রা (রাঃ) থেকে নবী ﷺ পর্যন্ত পৌঁছানো একটি বর্ণনা আনেন, বিষয় এ সূরার কিছু অংশ তিলাওয়াতের ফজিলত। তিনি কোনো হাদীসগ্রন্থের নাম বলেননি, কোনো মানও উল্লেখ করেননি। তাই এ লেখা বর্ণনাটির বক্তব্য পাশে সরিয়ে রাখছে। আয়াতের শিক্ষা দাঁড়িয়ে আছে শব্দটির উপর, আর তাফসীরকারেরা তা থেকে যা বের করেছেন তার উপর, কোনো বর্ণনার উপর নয়।"
          },
          {
            "en": "Put the readings together and the word becomes a ledger. The Day comes true; the promise and the threat are realised in it; each deed is made due to its doer; what was hidden in the breast appears; and every dispute against the truth is closed. Most of us live as if our deeds were drafts, open to revision whenever we choose. Al-haqqa says that every draft has a date on which it falls due, and that the date is certain even if it is unknown.",
            "bn": "ব্যাখ্যাগুলো একসঙ্গে রাখলে শব্দটি হয়ে ওঠে এক হিসাবের খাতা। দিনটি সত্য হয়ে আসে। তাতে প্রতিশ্রুতি ও হুমকি বাস্তব হয়। প্রত্যেক আমল তার কর্তার জন্য অবধারিত হয়। বুকের ভেতরে যা লুকানো ছিল, তা প্রকাশ পায়। আর সত্যের বিরুদ্ধে প্রতিটি বিবাদের ইতি ঘটে। আমরা অনেকেই এমনভাবে বাঁচি, যেন আমাদের আমল কেবল খসড়া, যখন খুশি বদলে নেওয়া যাবে। আল-হাক্কাহ বলে, প্রতিটি খসড়ার পাওনা মেটানোর একটা তারিখ আছে। তারিখটা অজানা হলেও নিশ্চিত।"
          },
          {
            "en": "That is not a reason for despair but for settling accounts early. A debt that is known to be coming can be paid in instalments: a wrong put right this week, a prayer kept, a promise honoured, a quarrel ended where one was in the wrong. The one who has done this meets al-haqqa as the day his deeds are made due to him, still hoping in the mercy of Allah. The one who has not meets the same word as a sentence.",
            "bn": "এটা হতাশ হওয়ার কারণ নয়, বরং আগেভাগে হিসাব মিটিয়ে নেওয়ার কারণ। যে ঋণ আসছে বলে জানা, তা কিস্তিতে শোধ করা যায়। এ সপ্তাহেই একটা অন্যায় শুধরে নেওয়া, একটা নামায ঠিক রাখা, একটা প্রতিশ্রুতি রক্ষা করা, আর যে ঝগড়ায় নিজের দোষ ছিল তা মিটিয়ে ফেলা। যে এভাবে প্রস্তুতি নিয়েছে, সে আল-হাক্কাহকে পাবে সেই দিন হিসেবে, যেদিন তার আমল তাকে বুঝিয়ে দেওয়া হবে, আর তখনো তার ভরসা থাকবে আল্লাহর রহমতের উপর। যে নেয়নি, তার কাছে একই শব্দ আসবে রায় হয়ে।"
          }
        ]
      }
    ]
  },
  "69:4": {
    "sections": [
      {
        "h": {
          "en": "Questions Answered With Two Names",
          "bn": "প্রশ্নের জবাবে দুটি নাম"
        },
        "p": [
          {
            "en": "Kadhdhabat Thamudu wa-'Adun bil-qari'a: Thamud and 'Ad denied the Striking Calamity. Four Arabic words, and they arrive straight after three verses that do nothing but name and question. Al-haqqa, the Inevitable Reality; what is al-haqqa; and what can make you know what al-haqqa is. A listener waits for a description. Instead the surah turns to history and names two peoples who were told of this reality and called it false. The answer to the question, in other words, begins with what happened to those who did not believe the question was worth asking.",
            "bn": "কাযযাবাত সামূদু ওয়া আদুম বিল-কারিআ: সামূদ ও আদ আঘাতকারী মহাবিপদকে মিথ্যা বলেছিল। আরবিতে চারটি শব্দ। এর ঠিক আগে তিনটি আয়াত, যেগুলো শুধু নাম নেয় আর প্রশ্ন করে: আল-হাক্কা, অবশ্যম্ভাবী সত্য; কী সেই আল-হাক্কা; আর তুমি কী করে জানবে আল-হাক্কা কী। শ্রোতা অপেক্ষা করে একটা বর্ণনার জন্য। কিন্তু সূরা তখন ইতিহাসের দিকে ফেরে। দুটি জাতির নাম আসে, যাদের এই সত্যের খবর দেওয়া হয়েছিল আর যারা তা মিথ্যা বলে উড়িয়ে দিয়েছিল। প্রশ্নের জবাব তাই শুরু হয় তাদের দিয়ে, যারা প্রশ্নটাকে গুরুত্ব দেওয়ার মতো মনেই করেনি।"
          },
          {
            "en": "The commentators read the turn the same way. Ibn Kathir, in his Arabic text, gives the verse a single line: then He, exalted is He, mentioned His destruction of the nations that denied it. As-Sa'di explains why history belongs here at all. Having spoken of the Day, Allah mentions a sample of its states that exist in this world and can be seen in it, namely the severe punishments He brought on the defiant nations. On this reading, 69:4 is a hinge. It closes the opening questions and opens the account of 69:5 to 69:8, which tells what became of each people.",
            "bn": "তাফসীরকারেরাও মোড়টাকে এভাবেই পড়েন। ইবন কাসীর তাঁর আরবি তাফসীরে আয়াতটির জন্য একটিমাত্র বাক্য রাখেন: তারপর মহান আল্লাহ উল্লেখ করলেন, যে জাতিগুলো একে মিথ্যা বলেছিল তাদের তিনি কীভাবে ধ্বংস করেছেন। এখানে ইতিহাস কেন আসে, সা'দী তা খুলে বলেন। কিয়ামতের কথা বলার পর আল্লাহ দুনিয়াতে বিদ্যমান ও চোখে দেখা যায় এমন তার কিছু অবস্থার নমুনা তুলে ধরেন। সেটা হলো অবাধ্য জাতিগুলোর উপর তাঁর নামানো কঠিন শাস্তি। এ পাঠে ৬৯:৪ যেন একটা কবজা। প্রথম প্রশ্নগুলো এখানে শেষ হয়, আর শুরু হয় ৬৯:৫ থেকে ৬৯:৮ পর্যন্ত বিবরণ, যেখানে বলা হয় প্রতিটি জাতির পরিণতি কী হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Blow That Lands on Hearts",
          "bn": "যে আঘাত পড়ে হৃদয়ে"
        },
        "p": [
          {
            "en": "Al-qari'a comes from the root q-r-', to strike or knock. At-Tabari glosses the verse plainly: Thamud, the people of Salih (AS), and 'Ad, the people of Hud (AS), denied the Hour, which strikes the hearts of the servants through its sudden onset upon them. Al-qari'a, he adds, is also one of the names of the Resurrection, and he says the people of interpretation said the same. He gives two chains. Qatada said: bil-qari'a, that is, the Hour. Ibn 'Abbas, through the line of Muhammad ibn Sa'd, said: al-qari'a is the Day of Resurrection.",
            "bn": "আল-কারিআ এসেছে ক-র-আ ধাতু থেকে, যার মানে আঘাত করা বা কড়া নাড়া। তাবারী আয়াতটির সোজা ব্যাখ্যা দেন: সালিহ (আঃ)-এর কওম সামূদ আর হূদ (আঃ)-এর কওম আদ কিয়ামতকে মিথ্যা বলেছিল। সেই সময়, যা হঠাৎ এসে পড়ে বান্দাদের হৃদয়ে আঘাত হানে। তিনি যোগ করেন, আল-কারিআ কিয়ামতের নামগুলোর একটিও বটে, আর তাফসীরবিদেরা এমনটাই বলেছেন। এর পক্ষে তিনি দুটি সনদ আনেন। কাতাদা বলেছেন: বিল-কারিআ মানে কিয়ামত। মুহাম্মাদ ইবন সা'দের সূত্রে ইবন আব্বাস (রাঃ) বলেছেন: আল-কারিআ হলো কিয়ামতের দিন।"
          },
          {
            "en": "The others agree on the Day and differ only in what they say strikes. Al-Baghawi gives the reading to Ibn 'Abbas and Qatada and says it is called qari'a because it strikes the hearts of the servants with fear. Al-Muyassar: the Resurrection, which strikes the hearts with its terrors. Al-Qurtubi: it strikes people with its terrors. As-Sa'di: it strikes creation with its terrors. Ma'arif al-Qur'an renders the word as rumbling and says the Day is so called because of a rumbling sound that will cause agitation or terror in people's hearts and will scatter the heavenly and earthly bodies.",
            "bn": "অন্যরাও একমত যে এটা কিয়ামতের দিন। পার্থক্য শুধু এটুকু যে আঘাতটা কীসের, তা তাঁরা ভিন্ন শব্দে বলেন। বাগাভী মতটি ইবন আব্বাস (রাঃ) ও কাতাদার বলে উল্লেখ করেন। তাঁর মতে একে কারিআ বলা হয়, কারণ তা ভয় দিয়ে বান্দাদের হৃদয়ে আঘাত করে। মুয়াসসার বলে, কিয়ামত তার বিভীষিকা দিয়ে হৃদয়ে আঘাত হানে। কুরতুবী বলেন, তা মানুষকে আঘাত করে তার বিভীষিকা দিয়ে। সা'দী বলেন, সৃষ্টিকে আঘাত করে তার বিভীষিকা দিয়ে। মাআরিফুল কুরআন শব্দটির অর্থ করে গর্জন। এ নামের কারণ, সেদিন এমন এক গর্জন উঠবে যা মানুষের হৃদয়ে অস্থিরতা ও আতঙ্ক জাগাবে, আর আকাশ ও পৃথিবীর বস্তুগুলোকে ছিন্নভিন্ন করে ছড়িয়ে দেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Blows of Fortune and Tongue",
          "bn": "কালের আঘাত, জিভের আঘাত"
        },
        "p": [
          {
            "en": "Al-Qurtubi shows the word at work in ordinary Arabic. People say: the qawari' of time struck them, meaning its terrors and hardships. And people say: we seek refuge with Allah from so-and-so's qawari', his stinging words and the nips of his tongue. The plural qawari' covers both, the blows that time deals out and the blows that a person deals with speech. The Day borrows a word the Arabs already used for whatever hits hard and without warning, whether it comes from events or from a tongue.",
            "bn": "সাধারণ আরবি কথাবার্তায় শব্দটি কীভাবে চলে, কুরতুবী তা দেখান। লোকে বলে: কালের কাওয়ারি' তাদের উপর এসে পড়েছে। মানে কালের বিভীষিকা আর কঠিন বিপদ। আবার বলা হয়: অমুকের কাওয়ারি' থেকে আমরা আল্লাহর আশ্রয় চাই। মানে তার হুল ফোটানো কথা আর জিভের খোঁচা। বহুবচন কাওয়ারি' দুটোকেই ধরে: কালের দেওয়া আঘাত, আর মানুষের মুখের কথায় দেওয়া আঘাত। যা কিছু জোরে আর আচমকা এসে লাগে, ঘটনা থেকে হোক বা জিভ থেকে, তার জন্য আরবরা আগে থেকেই এ শব্দ ব্যবহার করত। কিয়ামতের নাম সেখান থেকেই এসেছে।"
          },
          {
            "en": "He adds a third use that turns the word around. Qawari' al-Qur'an are the verses a person recites when frightened of jinn or of people, such as Ayat al-Kursi, called so, al-Qurtubi says, as though they strike the devil. Here the striking is protective rather than destructive. The same root that names the Day's terror also names the verses a frightened believer reaches for. It is a reminder that the Qur'an which warns of the blow is also where a believer finds shelter from the things he fears.",
            "bn": "তিনি তৃতীয় এক ব্যবহারও আনেন, যেখানে শব্দটার দিক উল্টে যায়। কাওয়ারিউল কুরআন হলো সেই আয়াতগুলো, জিন বা মানুষের ভয়ে মানুষ যা তিলাওয়াত করে, যেমন আয়াতুল কুরসী। কুরতুবীর কথায়, এদের এই নাম এ জন্য যে এগুলো যেন শয়তানকে আঘাত করে। এখানে আঘাতটা ধ্বংসের জন্য নয়, রক্ষার জন্য। যে ধাতু কিয়ামতের আতঙ্কের নাম দেয়, সেই ধাতুই নাম দেয় সেই আয়াতগুলোর, ভীত মুমিন যেগুলোর আশ্রয় নেয়। মনে করিয়ে দেয়, যে কুরআন আঘাতের সতর্কবাণী শোনায়, ভয়ের জিনিস থেকে আশ্রয়ও মুমিন সেখানেই পায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Day, or Its Foretaste?",
          "bn": "কিয়ামত, নাকি তার পূর্বাভাস?"
        },
        "p": [
          {
            "en": "Not every commentator stops at the Day. Al-Qurtubi and al-Baghawi both record, under the words it is said, a second reading: al-qari'a here means the punishment that came down on them in this world. Al-Qurtubi adds that their prophet used to warn them of it, and they called him a liar. Al-Baghawi words it as the punishment their prophet threatened them with, which they denied until it came down on them and struck their hearts. On this reading the thing denied in 69:4 and the thing that struck in 69:5 and 69:6 are one and the same.",
            "bn": "সব তাফসীরকার কিয়ামতে এসে থামেন না। কুরতুবী আর বাগাভী দুজনেই 'বলা হয়' কথাটি দিয়ে দ্বিতীয় একটি মত উল্লেখ করেন: এখানে আল-কারিআ মানে সেই আযাব, যা দুনিয়াতেই তাদের উপর নেমেছিল। কুরতুবী যোগ করেন, তাদের নবী তাদের এ আযাবের ভয় দেখাতেন, আর তারা তাঁকে মিথ্যাবাদী বলত। বাগাভীর ভাষায়, নবী যে আযাবের হুমকি দিয়েছিলেন, তারা তা মিথ্যা বলেছিল, শেষে সেটা নেমে এসে তাদের হৃদয়ে আঘাত হানল। এ পাঠে ৬৯:৪ আয়াতে যা অস্বীকার করা হয়েছিল আর ৬৯:৫ ও ৬৯:৬ আয়াতে যা আঘাত হেনেছিল, দুটো একই জিনিস।"
          },
          {
            "en": "Al-Qurtubi also reports a linguistic suggestion from al-Mubarrad: that al-qari'a is taken from qur'a, the casting of lots, in the sense of raising some people and lowering others. At-Tabari gives the Day reading with chains, and al-Qurtubi and al-Baghawi set it first; the other two readings come under it is said, with no chain. This article leaves the difference as the sources leave it. The two main readings also sit close together in as-Sa'di, who calls the worldly punishment a sample of the Day's states, so that what struck Thamud and 'Ad becomes a small picture of what the Day will be.",
            "bn": "কুরতুবী আল-মুবাররাদের একটি ভাষাগত মতও উল্লেখ করেন: আল-কারিআ এসেছে কুর'আ থেকে, মানে লটারি বা গুটি ফেলা, এই অর্থে যে তা কিছু মানুষকে ওপরে তোলে আর কিছু মানুষকে নিচে নামায়। তাবারী কিয়ামতের মতটি সনদসহ আনেন, আর কুরতুবী ও বাগাভী সেটাকেই আগে রাখেন। বাকি দুটি মত আসে 'বলা হয়' দিয়ে, কোনো সনদ ছাড়া। মতপার্থক্যটা সূত্রগুলো যেভাবে রেখেছে, এ লেখাও সেভাবেই রাখছে। তবে প্রধান দুটি মত সা'দীর কাছে খুব কাছাকাছি চলে আসে। তিনি দুনিয়ার আযাবকে বলেন কিয়ামতের অবস্থাগুলোর নমুনা। ফলে সামূদ ও আদের উপর যা নেমেছিল, তা হয়ে দাঁড়ায় সেই দিনের ছোট্ট এক ছবি।"
          }
        ]
      },
      {
        "h": {
          "en": "From Certain to Striking",
          "bn": "নিশ্চিত থেকে আঘাতকারী"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an notes that this surah calls the Day of Judgment by three names: al-haqqa in 69:1, al-qari'a here, and al-waqi'a, the Occurrence, in 69:15. Of al-haqqa it says the word means an established fact or inevitable event, and also something that proves a thing true. Ibn Kathir explains the name by saying that in it the promise and the threat will inevitably come about. The opening three verses therefore dwell on what the Day is in itself: certain. Then 69:4 does not say they denied it. It gives the Day a new name.",
            "bn": "মাআরিফুল কুরআন লক্ষ করে, এ সূরা কিয়ামতকে তিনটি নামে ডাকে: ৬৯:১ আয়াতে আল-হাক্কা, এখানে আল-কারিআ, আর ৬৯:১৫ আয়াতে আল-ওয়াকিআ, অর্থাৎ যা ঘটবেই। আল-হাক্কা সম্পর্কে সেখানে বলা হয়েছে, শব্দটির অর্থ প্রতিষ্ঠিত সত্য বা অবশ্যম্ভাবী ঘটনা, আবার এমন জিনিসও যা কোনো কিছুর সত্যতা প্রমাণ করে। ইবন কাসীর নামটির কারণ বলেন এভাবে: সেদিন প্রতিশ্রুতি আর সতর্কবাণী অবশ্যই বাস্তবে ঘটবে। প্রথম তিন আয়াত তাই থেমে থাকে কিয়ামতের নিজস্ব পরিচয়ে, অর্থাৎ তা নিশ্চিত। তারপর ৬৯:৪ বলে না যে তারা 'এটাকে' মিথ্যা বলেছিল। বরং কিয়ামতকে দেয় নতুন এক নাম।"
          },
          {
            "en": "The shift is the text's own, and it is worth noticing without forcing a reason onto it. One name says the Day is true whatever anyone thinks of it. The other says how it will land on those who thought it was not. The same name heads another surah, which opens in the same three steps as this one: al-qari'a, what is al-qari'a, and what can make you know what al-qari'a is (101:1 to 101:3). The pattern of naming, asking and deepening the question is shared, and in al-Haqqa the second name arrives inside a report of denial.",
            "bn": "নাম বদলের এই ব্যাপারটা পাঠেরই অংশ। জোর করে কোনো কারণ চাপিয়ে না দিয়েও তা লক্ষ করার মতো। একটি নাম বলে, কেউ যা-ই ভাবুক, কিয়ামত সত্য। অন্য নামটি বলে, যারা ভেবেছিল তা সত্য নয়, তাদের উপর তা কীভাবে এসে পড়বে। এই নামেই আরেকটি সূরা শুরু হয়, আর সেটিও খোলে ঠিক এই তিনটি ধাপে: আল-কারিআ, কী সেই আল-কারিআ, আর তুমি কী করে জানবে আল-কারিআ কী (১০১:১ থেকে ১০১:৩)। নাম নেওয়া, প্রশ্ন করা, প্রশ্নকে আরও গভীর করা, এ ধরন দুই সূরায় এক। তবে সূরা আল-হাক্কায় দ্বিতীয় নামটি আসে অস্বীকারের এক বিবরণের ভেতরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Prophets, Two Homelands",
          "bn": "দুই নবী, দুই জনপদ"
        },
        "p": [
          {
            "en": "As-Sa'di describes Thamud as the well-known tribe who lived at al-Hijr, to whom Allah sent His messenger Salih (AS) to forbid them the shirk they were in and command them to tawhid. They rejected his call, called him a liar, and denied what he told them of the Day of Resurrection. 'Ad he calls the first 'Ad, dwellers of Hadramawt, to whom Allah sent Hud (AS) calling them to worship Allah alone. They called him a liar and denied what he told them of the raising of the dead. So, he says, Allah destroyed both groups with a hastened destruction.",
            "bn": "সা'দী সামূদের পরিচয় দেন এভাবে: হিজরের বাসিন্দা সুপরিচিত এক গোত্র। আল্লাহ তাদের কাছে রাসূল সালিহ (আঃ)-কে পাঠান। তিনি তাদের শিরক থেকে নিষেধ করতেন আর তাওহীদের আদেশ দিতেন। তারা তাঁর দাওয়াত ফিরিয়ে দিল, তাঁকে মিথ্যাবাদী বলল, আর কিয়ামতের যে খবর তিনি দিয়েছিলেন তাও অস্বীকার করল। আদকে তিনি বলেন প্রথম আদ, হাদরামাওতের অধিবাসী। আল্লাহ তাদের কাছে হূদ (আঃ)-কে পাঠান, যিনি তাদের এক আল্লাহর ইবাদতের দিকে ডাকতেন। তারাও তাঁকে মিথ্যাবাদী বলল আর মৃত্যুর পর পুনরুত্থানের খবর অস্বীকার করল। সা'দী বলেন, তাই আল্লাহ দুই দলকেই ধ্বংস করলেন ত্বরিত ধ্বংস দিয়ে।"
          },
          {
            "en": "Al-Qurtubi adds the homelands, citing Muhammad ibn Ishaq. Thamud's dwellings were at al-Hijr, between Syria and the Hijaz; Ibn Ishaq said it is Wadi al-Qura, and they were Arabs. 'Ad lived at al-Ahqaf, the sands from Oman to Hadramawt and all of Yemen, and they too were Arabs, people of great build and stature. The verse names Thamud before 'Ad, though Salih reminds Thamud in 7:74 that they were made successors after 'Ad. The commentaries read here give no reason for the order, and the following verses keep it: Thamud in 69:5, 'Ad in 69:6.",
            "bn": "কুরতুবী মুহাম্মাদ ইবন ইসহাকের সূত্রে তাদের আবাসভূমির কথা যোগ করেন। সামূদের বসতি ছিল হিজরে, শাম আর হিজাযের মাঝখানে। ইবন ইসহাক বলেছেন, সেটা ওয়াদিল কুরা, আর তারা ছিল আরব। আদ থাকত আহকাফে, অর্থাৎ ওমান থেকে হাদরামাওত আর পুরো ইয়েমেন পর্যন্ত বিস্তৃত বালুর অঞ্চলে। তারাও ছিল আরব, বিশাল দেহ আর শক্তির অধিকারী। আয়াতটি সামূদের নাম আদের আগে নেয়, যদিও ৭:৭৪ আয়াতে সালিহ (আঃ) সামূদকে মনে করিয়ে দেন যে আদের পরে তাদের স্থলাভিষিক্ত করা হয়েছিল। এখানে পড়া তাফসীরগুলো এ ক্রমের কোনো কারণ বলে না। পরের আয়াতগুলোও এ ক্রম বজায় রাখে: ৬৯:৫ আয়াতে সামূদ, ৬৯:৬ আয়াতে আদ।"
          }
        ]
      },
      {
        "h": {
          "en": "Denying What Has Not Yet Come",
          "bn": "যা এখনো আসেনি, তার অস্বীকার"
        },
        "p": [
          {
            "en": "The verb kadhdhabat, they denied or called false, takes its object with bi-: they gave the lie to al-qari'a. On the main reading, what they rejected was a report about something not yet seen, carried to them by their own prophet. As-Sa'di's wording draws the contrast. The Day is spoken of, while its sample in this world is mushahada, something witnessed. Thamud and 'Ad refused the report and were shown the sample. The surah's listeners, who had the report in their own time, are shown the sample through the account in 69:5 to 69:8.",
            "bn": "কাযযাবাত ক্রিয়ার অর্থ মিথ্যা বলা, অস্বীকার করা, আর এর কর্ম আসে 'বি' দিয়ে: তারা আল-কারিআকে মিথ্যা সাব্যস্ত করল। প্রধান মত অনুযায়ী, তারা ফিরিয়ে দিয়েছিল এমন কিছুর খবর যা তখনো দেখা যায়নি, আর খবরটা তাদের কাছে এনেছিলেন তাদেরই নবী। সা'দীর শব্দচয়নে এ তফাতটা ধরা পড়ে। কিয়ামতের কথা বলা হয় খবর হিসেবে, অথচ দুনিয়াতে তার নমুনা মুশাহাদা, চোখে দেখা জিনিস। সামূদ ও আদ খবরটা মানেনি, তাই তাদের নমুনাটা দেখানো হলো। এ সূরার শ্রোতারা নিজেদের সময়ে সেই খবর পেয়েছেন, আর ৬৯:৫ থেকে ৬৯:৮ পর্যন্ত বিবরণের মাধ্যমে নমুনাটাও দেখছেন।"
          },
          {
            "en": "As-Sa'di closes his comment with a phrase that carries the same contrast in time: Allah destroyed the two groups with al-halak al-mu'ajjal, the hastened destruction. The word mu'ajjal sets what came to Thamud and 'Ad in this world against the Day itself, which still lies ahead. Their end came early, inside history, while the reality they denied remains to come for everyone. Read this way, the verse does not close the matter with their destruction. What fell on them was the hastened part, and the Day they denied has not yet arrived.",
            "bn": "সা'দী তাঁর ব্যাখ্যা শেষ করেন এমন এক শব্দবন্ধে, যাতে সময়ের সেই একই তফাত ধরা আছে: আল্লাহ দুই দলকে ধ্বংস করলেন আল-হালাকুল মুআজ্জাল দিয়ে, অর্থাৎ ত্বরিত ধ্বংস। মুআজ্জাল শব্দটি দুনিয়াতে সামূদ ও আদের উপর যা এসেছিল, তাকে আলাদা করে রাখে কিয়ামত থেকে, যা এখনো সামনে। তাদের পরিণতি এসেছিল আগেভাগে, ইতিহাসের ভেতরেই। আর যে সত্যকে তারা অস্বীকার করেছিল, তা সবার জন্য এখনো আসার অপেক্ষায়। এভাবে পড়লে তাদের ধ্বংসেই বিষয়টার শেষ নয়। তাদের উপর যা পড়েছিল তা ছিল ত্বরিত অংশটুকু। যে দিনকে তারা অস্বীকার করেছিল, তা এখনো আসেনি।"
          },
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith to it. Ibn Kathir does bring a narration from the Two Sahihs on the wind that destroyed 'Ad, but he places it under 69:6 and 69:7, and it is taken up under 69:5 and 69:6 and under 41:16. No source read here gives an occasion of revelation for 69:4, so the verse is read in its place: the hinge between the surah's opening questions and the account of what befell the peoples who denied. The verse supplies one fact, that the denial came first, and the destruction that followed it is told afterwards.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। আদকে ধ্বংসকারী বাতাস নিয়ে ইবন কাসীর দুই সহীহ গ্রন্থ, বুখারী ও মুসলিম থেকে একটি বর্ণনা আনেন ঠিকই, তবে তা রাখেন ৬৯:৬ ও ৬৯:৭ আয়াতের আলোচনায়। সেটার আলোচনা হয়েছে ৬৯:৫ ও ৬৯:৬ এবং ৪১:১৬ আয়াতে। এখানে পড়া কোনো সূত্র ৬৯:৪ আয়াতের শানে নুযূলও উল্লেখ করে না। তাই আয়াতটি পড়া হচ্ছে তার নিজের জায়গায়: সূরার শুরুর প্রশ্নগুলো আর অস্বীকারকারী জাতিগুলোর পরিণতির বিবরণের মাঝের কবজা হিসেবে। আয়াতটি একটি কথা জানায়: আগে এসেছিল অস্বীকার। তারপরের ধ্বংসের কথা বলা হয় পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Warning, Not a Map",
          "bn": "সতর্কবাণী, মানচিত্র নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: two peoples of the past, named by Allah, who denied the Day of which their prophets warned them. It licenses nothing against any living person or community. The homelands the commentators record are history, not a charge sheet. Nobody may use this verse to name a tribe, nation or family of today as the heirs of Thamud or 'Ad, to treat the people now living in those lands as condemned, or to call a disaster that strikes anyone today a qari'a sent upon them. That judgment belongs to Allah alone.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি শুধু তা-ই বর্ণনা করে যা পাঠে আছে: অতীতের দুটি জাতি, আল্লাহ নিজে যাদের নাম নিয়েছেন, যারা নবীদের সতর্ক করা কিয়ামতকে মিথ্যা বলেছিল। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। তাফসীরকারেরা যে আবাসভূমির কথা লিখেছেন, তা ইতিহাস, অভিযোগপত্র নয়। আজকের কোনো গোত্র, জাতি বা পরিবারকে সামূদ বা আদের উত্তরসূরি বলে দাগানো চলবে না। ওইসব অঞ্চলে এখন যারা থাকে, তাদের অভিশপ্ত ভাবাও চলবে না। আজ কারও উপর কোনো দুর্যোগ এলে সেটাকে তাদের উপর পাঠানো কারিআ বলারও অধিকার কারও নেই। সে বিচার কেবল আল্লাহর।"
          },
          {
            "en": "What the verse leaves the reader is a question about himself. Al-qari'a, in most of the commentaries read here, strikes the heart, and both peoples first heard of it as words from a prophet they could see. Every reader is in that first position now, hearing of the Day as a report. The verse does not ask whether Thamud and 'Ad deserved what came. It asks the listener what he is doing with the report. A believer who reads these four words and then turns to the reminders he has been putting off has heard the knock while it is still only a knock.",
            "bn": "আয়াতটি পাঠকের হাতে রেখে যায় নিজেকে নিয়েই একটি প্রশ্ন। এখানে পড়া বেশির ভাগ তাফসীরে আল-কারিআ আঘাত হানে হৃদয়ে। আর দুই জাতিই প্রথমে এর কথা শুনেছিল কথা হিসেবে, চোখের সামনে থাকা এক নবীর মুখে। প্রত্যেক পাঠক আজ সেই প্রথম অবস্থাতেই আছেন: কিয়ামতের কথা তাঁর কাছে এখনো খবর। সামূদ ও আদের যা প্রাপ্য ছিল তা-ই তারা পেয়েছিল কি না, আয়াতটি সে প্রশ্ন তোলে না। প্রশ্নটা শ্রোতার কাছে: খবরটা নিয়ে আপনি কী করছেন? এ চারটি শব্দ পড়ে যে মুমিন এতদিন ফেলে রাখা নসিহতগুলোর দিকে ফেরেন, তিনি কড়া নাড়ার শব্দ শুনে ফেলেছেন, আঘাত হয়ে আসার আগেই।"
          }
        ]
      }
    ]
  },
  "69:5-6": {
    "sections": [
      {
        "h": {
          "en": "Matched Sentences, Two Peoples",
          "bn": "দুই জাতি, জোড়া বাক্য"
        },
        "p": [
          {
            "en": "The pair grows out of the surah's opening. Al-Haqqa, the Inevitable Reality, is named and questioned, and then 69:4 says: Thamud and 'Ad denied al-qari'a, the Striking Calamity. Ma'arif al-Qur'an counts al-qari'a among this surah's names for the Day of Judgment and explains it as a rumbling that will put terror into people's hearts. Ibn Kathir heads the passage as the mention of the destruction of the nations that denied the Resurrection. So 69:5 and 69:6 do not open a new story. They answer 69:4, telling what became of each of the two deniers.",
            "bn": "আয়াত দুটির শিকড় সূরার শুরুতেই। প্রথমে আল-হাক্কাহ, সেই অবধারিত সত্যের নাম আসে, তারপর তা নিয়ে প্রশ্ন তোলা হয়। এরপর ৬৯:৪ আয়াত বলে: সামূদ ও ‘আদ আল-কারিআকে, সেই আঘাত হানা মহাবিপদকে মিথ্যা বলেছিল। মাআরিফুল কুরআন আল-কারিআকে এ সূরায় আসা কিয়ামতের নামগুলোর মধ্যে গোনে। তার ব্যাখ্যায় এটা এমন এক গুড়গুড় আওয়াজ, যা মানুষের অন্তরে আতঙ্ক ঢেলে দেবে। ইবন কাসীর এ অংশের শিরোনাম দেন: পুনরুত্থান অস্বীকারকারী জাতিগুলোর ধ্বংসের বিবরণ। কাজেই ৬৯:৫ ও ৬৯:৬ নতুন কোনো কাহিনি শুরু করে না। এ আয়াত দুটি ৬৯:৪-এর জবাব। দুই অস্বীকারকারী জাতির প্রত্যেকের কী হলো, তা-ই এখানে বলা হচ্ছে।"
          },
          {
            "en": "The verses are built as a matched pair. Fa-amma Thamudu fa-uhliku bi-t-taghiya: as for Thamud, they were destroyed by the taghiya. Wa-amma 'Adun fa-uhliku bi-rihin sarsarin 'atiya: and as for 'Ad, they were destroyed by a wind, sarsar and 'atiya. Each opens with amma, names the people, and uses the same passive verb, uhliku, they were destroyed. At-Tabari names each by its prophet: Thamud, the people of Salih (AS), and 'Ad, the people of Hud (AS). The next verse, 69:7, says how long the wind was set upon them; it has its own place, and this article stays with these two sentences.",
            "bn": "আয়াত দুটি জোড়া মিলিয়ে গড়া। ফাআম্মা সামূদু ফাউহলিকূ বিত-তাগিয়াহ: আর সামূদ, তাদের ধ্বংস করা হলো তাগিয়া দিয়ে। ওয়াআম্মা ‘আদুন ফাউহলিকূ বিরীহিন সারসারিন ‘আতিয়াহ: আর ‘আদ, তাদের ধ্বংস করা হলো এমন বাতাসে, যা সারসার ও ‘আতিয়া। দুটি বাক্যই শুরু হয় আম্মা দিয়ে, তারপর জাতির নাম, তারপর একই কর্মবাচ্য ক্রিয়া উহলিকূ, তাদের ধ্বংস করা হলো। তাবারী প্রত্যেক জাতিকে চেনান তাদের নবীর নামে: সামূদ সালিহ (আঃ)-এর কওম, ‘আদ হূদ (আঃ)-এর কওম। পরের আয়াত ৬৯:৭ বলে বাতাসটা কতদিন তাদের উপর চাপিয়ে রাখা হয়েছিল। সেটার আলোচনা তার নিজের জায়গায়। এ লেখা এই দুটি বাক্যেই থাকবে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Was the Taghiya?",
          "bn": "তাগিয়া আসলে কী ছিল"
        },
        "p": [
          {
            "en": "At-Tabari reports that the people of interpretation differed over the taghiya by which Allah destroyed Thamud. Some said it was their own tughyan, their transgression and disbelief in Allah. Mujahid, through Ibn Abi Najih, said: by the sins. Ibn Zayd recited kadhdhabat Thamudu bi-taghwaha, Thamud denied through their transgression, which is 91:11, and said this taghiya is their transgression and their disbelief in Allah's signs, the tughyan by which they overstepped into disobeying Allah and opposing His Book. Ibn Kathir adds ar-Rabi' ibn Anas to those who read the word as transgression.",
            "bn": "তাবারী জানান, যে তাগিয়া দিয়ে আল্লাহ সামূদকে ধ্বংস করেছিলেন, তার অর্থ নিয়ে তাফসীরকারদের মধ্যে মতভেদ আছে। কেউ বলেছেন, তা ছিল তাদের নিজেদেরই তুগইয়ান, আল্লাহর সঙ্গে তাদের সীমালঙ্ঘন আর কুফরি। ইবন আবী নাজীহের সূত্রে মুজাহিদ বলেছেন: গুনাহের কারণে। ইবন যায়দ তিলাওয়াত করেছেন কাযযাবাত সামূদু বিতাগওয়াহা, সামূদ তাদের সীমালঙ্ঘনের কারণে অস্বীকার করেছিল, যা ৯১:১১ আয়াত। তাঁর ব্যাখ্যায় এ তাগিয়া তাদের সীমালঙ্ঘন আর আল্লাহর আয়াতের প্রতি কুফরি। এই সীমা ডিঙিয়েই তারা আল্লাহর নাফরমানিতে আর তাঁর কিতাবের বিরোধিতায় নেমেছিল। ইবন কাসীর এ মতের পক্ষে রাবী ইবন আনাসের নামও যোগ করেন।"
          },
          {
            "en": "Others said it was a cry. Qatada, through two chains in at-Tabari, said that Allah sent a cry upon them, and in the second chain a single cry, that left them lifeless. Al-Qurtubi gives two further voices: al-Kalbi said by the thunderbolt, as-sa'iqa, and al-Hasan said by their transgression. Ibn Kathir reports from as-Suddi that the taghiya means the slayer of the she-camel. Al-Qurtubi reports the same reading but gives it to Ibn Zayd, while at-Tabari and Ibn Kathir both have Ibn Zayd reading it as transgression. The attribution is left exactly as the sources leave it.",
            "bn": "অন্যরা বলেছেন, তা ছিল এক গর্জন। তাবারীতে দুটি সূত্রে কাতাদা বলেছেন, আল্লাহ তাদের উপর একটি গর্জন পাঠালেন, যা তাদের নিথর করে দিল। দ্বিতীয় সূত্রে আছে: একটিমাত্র গর্জন। কুরতুবী আরও দুজনের কথা আনেন। কালবী বলেছেন বজ্রপাত, আস-সাইকা। হাসান বলেছেন তাদের সীমালঙ্ঘন। ইবন কাসীর সুদ্দী থেকে বর্ণনা করেন, তাগিয়া মানে উটনীর হত্যাকারী। কুরতুবী একই মত বর্ণনা করেন, কিন্তু তা দেন ইবন যায়দের নামে। অথচ তাবারী আর ইবন কাসীর দুজনের বর্ণনাতেই ইবন যায়দের মত সীমালঙ্ঘন। কার মত কোনটি, তা সূত্রগুলো যেভাবে রেখেছে, এখানেও সেভাবেই থাকল।"
          },
          {
            "en": "Al-Qurtubi sets beside Qatada's reading the words found at 54:31 (the number is this article's own pointer): Indeed, We sent upon them one shriek, and they became like the dry twig fragments of an animal pen. Ibn Kathir's own gloss, before he lists the voices, is the cry, joined with a quake. Al-Muyassar, as-Sa'di and Ma'arif al-Qur'an likewise take the taghiya as the cry, while al-Baghawi puts the transgression reading first and the cry second. The difference is therefore real and old, and the commentators who choose a side give reasons for it, which the next section sets out.",
            "bn": "কাতাদার মতের পাশে কুরতুবী যে বাক্যটি রাখেন, তা ৫৪:৩১ আয়াতে পাওয়া যায় (আয়াত নম্বরটি এই লেখার নিজের ইঙ্গিত): আমি তাদের উপর পাঠিয়েছিলাম একটিমাত্র প্রচণ্ড ধ্বনি, ফলে তারা খোঁয়াড়ের ভেঙে যাওয়া শুকনো ডালপালার মতো হয়ে গেল। মতগুলো সাজানোর আগে ইবন কাসীর নিজে যে ব্যাখ্যা দেন, তা গর্জন, সঙ্গে ভূমিকম্প। মুয়াসসার, সা'দী আর মাআরিফুল কুরআনও তাগিয়া বলতে গর্জনই বোঝেন। বাগাভী অবশ্য আগে আনেন সীমালঙ্ঘনের মত, গর্জনের মত আনেন পরে। মতভেদটা তাই সত্যিকারের, আর পুরোনোও। যাঁরা কোনো এক দিকে যান, তাঁরা কারণ দেখিয়েই যান। পরের অংশে সেই কারণগুলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Why at-Tabari Chose the Cry",
          "bn": "তাবারী কেন গর্জন বেছে নিলেন"
        },
        "p": [
          {
            "en": "At-Tabari says which of the two sayings he holds nearer the mark: they were destroyed by the overstepping cry, as-sayha at-taghiya. Allah, he says, tells of Thamud the thing by which He destroyed them, just as He tells of 'Ad the thing by which He destroyed them. Under 69:6 he presses the point. Had the report about Thamud named the cause for which they were destroyed, the report about 'Ad would have done the same, since both stand in one context. Following it with the news that 'Ad perished by the wind is, he says, clear proof of his reading.",
            "bn": "দুটি মতের মধ্যে কোনটি সঠিকের বেশি কাছাকাছি, তাবারী তা স্পষ্ট বলে দেন: তাদের ধ্বংস করা হয়েছিল সীমা ছাড়ানো গর্জনে, আস-সাইহা আত-তাগিয়ায়। তিনি বলেন, ‘আদকে আল্লাহ যা দিয়ে ধ্বংস করেছেন, তার খবর যেমন দিয়েছেন, সামূদকে যা দিয়ে ধ্বংস করেছেন, তার খবরও তেমনি দিয়েছেন। ৬৯:৬ আয়াতের আলোচনায় তিনি কথাটা আরও জোর দিয়ে বলেন। সামূদের খবরে যদি ধ্বংসের কারণ বলা হতো, তবে ‘আদের খবরেও কারণই বলা হতো, কেননা দুটি কথা একই প্রসঙ্গে। তার ঠিক পরেই ‘আদের ধ্বংস বাতাসে হয়েছিল বলে জানানো, তাঁর ভাষায়, এ ব্যাখ্যারই স্পষ্ট প্রমাণ।"
          },
          {
            "en": "Ibn Kathir calls it the cry that silenced them and the quake that stilled them, askatat-hum and askanat-hum, two Arabic verbs a single letter apart. As-Sa'di calls it the great and dreadful cry from which their hearts split and their souls went out, so that they became dead and nothing could be seen but their dwellings and their bodies. Ma'arif al-Qur'an describes the sound of a thunderbolt joined with a flash of lightning that rent their hearts. Al-Muyassar keeps to a few words: the mighty cry that passed the bound in its force.",
            "bn": "গর্জনের পক্ষের ব্যাখ্যাকারেরা তার বর্ণনাও দেন। ইবন কাসীর বলেন, সেই গর্জন যা তাদের চুপ করিয়ে দিল, আর সেই কম্পন যা তাদের থামিয়ে দিল: আসকাতাতহুম আর আসকানাতহুম। আরবিতে ক্রিয়া দুটির তফাত মাত্র একটি অক্ষরে। সা'দীর ভাষায়, সে ছিল বিরাট, ভয়ংকর গর্জন। তাতে তাদের অন্তর ফেটে গেল, প্রাণ বেরিয়ে গেল, তারা মরে পড়ে রইল। তাদের ঘরবাড়ি আর লাশ ছাড়া আর কিছুই দেখা যাচ্ছিল না। মাআরিফুল কুরআনে আছে বজ্রের আওয়াজ আর বিদ্যুতের ঝলক একসঙ্গে, যা তাদের হৃদয় চিরে দিল। মুয়াসসার অল্প কথায় থামেন: প্রচণ্ড সেই গর্জন, যা তীব্রতায় সীমা ছাড়িয়ে গিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Deed, Verbal Noun, or Description",
          "bn": "কাজ, মাসদার, নাকি বিশেষণ"
        },
        "p": [
          {
            "en": "The commentators also ask what kind of word taghiya is. Al-Qurtubi says the verse leaves a word unstated: by the taghiya deed, al-fa'la at-taghiya. Al-Baghawi offers two analyses. It is said to be a verbal noun, and it is said to be an adjective, by their overstepping deed, and he notes that this is the sense of Mujahid's saying. On al-Hasan's reading, al-Qurtubi explains, the word is a verbal noun like al-kadhiba, al-'aqiba and al-'afiya, so the meaning becomes: they were destroyed by their own transgression and disbelief.",
            "bn": "তাফসীরকারেরা এ প্রশ্নও তোলেন: তাগিয়া কী ধরনের শব্দ? কুরতুবী বলেন, আয়াতে একটি শব্দ উহ্য আছে: আল-ফা'লা আত-তাগিয়া, সীমা ছাড়ানো কাজ। বাগাভী দুটি বিশ্লেষণ দেন। বলা হয়েছে এটি মাসদার, অর্থাৎ ক্রিয়ামূল। আবার বলা হয়েছে বিশেষণ, মানে তাদের সীমা ছাড়ানো কাজের কারণে। তাঁর মতে মুজাহিদের কথার অর্থ এটাই। কুরতুবী ব্যাখ্যা করেন, হাসানের মত অনুযায়ী শব্দটি আল-কাযিবা, আল-‘আকিবা, আল-‘আফিয়ার মতো মাসদার। তখন অর্থ দাঁড়ায়: তারা ধ্বংস হলো নিজেদের সীমালঙ্ঘন আর কুফরির কারণে।"
          },
          {
            "en": "For the reading that names the slayer, al-Qurtubi explains the form another way. The man is called taghiya as people say of someone that he is a rawiya of poetry, or a dahiya, an 'allama or a nassaba. On the root itself, al-Qurtubi and Ma'arif al-Qur'an agree: tughyan is passing the limit. Al-Qurtubi brings 69:11 as witness, inna lamma tagha al-ma', when the water overflowed, meaning it passed its bound. Ma'arif al-Qur'an applies the root to the punishment: a sound beyond any sound of this world, which the human heart could not bear.",
            "bn": "যে মত উটনীর হত্যাকারীর দিকে ইশারা করে, তার বেলায় কুরতুবী শব্দের গড়ন অন্যভাবে ব্যাখ্যা করেন। লোকটিকে তাগিয়া বলা হয়েছে ঠিক যেভাবে কাউকে বলা হয় রাবিয়াতুশ শি'র, কিংবা দাহিয়া, ‘আল্লামা বা নাস্সাবা। আর ধাতুর অর্থে কুরতুবী ও মাআরিফুল কুরআন একমত: তুগইয়ান মানে সীমা পেরিয়ে যাওয়া। কুরতুবী সাক্ষী হিসেবে আনেন ৬৯:১১ আয়াত, ইন্না লাম্মা তাগাল মা', যখন পানি কূল ছাপিয়ে গেল, অর্থাৎ নিজের সীমা ছাড়াল। মাআরিফুল কুরআন এ ধাতুকে শাস্তির উপর প্রয়োগ করে: এমন আওয়াজ, যা দুনিয়ার যেকোনো আওয়াজকে ছাড়িয়ে যায়, মানুষের অন্তর যা সইতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Hand, a Whole People",
          "bn": "একজনের হাত, গোটা কওমের দায়"
        },
        "p": [
          {
            "en": "The slayer's reading carries a hard sentence. On it, al-Qurtubi says, they were destroyed by what their taghiya dared to do in hamstringing the she-camel. He was one man, and yet all of them perished, because they were pleased with his deed and backed him. That is a single reading among several, and at-Tabari, whose choice is the cry, does not take it. But it raises a question the reader can hold without settling the dispute: how far does approving a wrong, or standing behind the person who commits it, draw someone into that wrong?",
            "bn": "উটনীর হত্যাকারীর মতের ভেতরে একটা কঠিন কথা আছে। কুরতুবী বলেন, এ মত অনুযায়ী তারা ধ্বংস হয়েছিল তাদের সেই সীমালঙ্ঘনকারীর দুঃসাহসের কারণে, যে উটনীর পা কেটেছিল। সে ছিল একজনমাত্র মানুষ, তবু ধ্বংস হলো সবাই। কারণ তারা তার কাজে খুশি ছিল আর তার পাশে দাঁড়িয়েছিল। এটা অনেক মতের মধ্যে একটি মাত্র মত। তাবারী গর্জনের মত বেছে নিয়েছেন, এটা নেননি। তবু মতভেদের মীমাংসা না করেও পাঠক একটা প্রশ্ন নিজের কাছে রাখতে পারেন। কোনো অন্যায়ে সায় দেওয়া, কিংবা অন্যায়কারীর পেছনে দাঁড়ানো, মানুষকে সেই অন্যায়ের কতটা ভেতরে টেনে নেয়?"
          },
          {
            "en": "The other readings carry their own weight. If the taghiya is their transgression, as Mujahid, Ibn Zayd and al-Hasan held, then the verse names the sin itself as the thing that destroyed them. If it is the cry, as Qatada held and at-Tabari chose, then Ma'arif al-Qur'an draws the link out: when Thamud exceeded the limit in denying the Day of Judgment, they were destroyed by the dreadful cry which exceeded all limits. On every reading the root is the same, t-gh-y, and the reader does not have to settle the dispute to see the measure in the verse.",
            "bn": "অন্য মতগুলোরও নিজস্ব ওজন আছে। মুজাহিদ, ইবন যায়দ আর হাসানের মতো যদি তাগিয়া হয় তাদের সীমালঙ্ঘন, তবে আয়াত সেই গুনাহকেই তাদের ধ্বংসের কারণ বলে চিহ্নিত করছে। আর কাতাদার মতো, যা তাবারী বেছে নিয়েছেন, যদি তা হয় গর্জন, তাহলে মাআরিফুল কুরআন যোগসূত্রটা খুলে দেখায়। কিয়ামত অস্বীকারে সামূদ যখন সীমা ছাড়াল, তখন তাদের ধ্বংস করল এমন ভয়াল গর্জন, যা সব সীমা ছাড়িয়ে গিয়েছিল। যে মতই নিন, ধাতু একটাই: তা-গাইন-ইয়া। মাপটা দেখতে পাঠককে মতভেদের ফয়সালা করতে হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Icy, Howling, Past Its Keepers",
          "bn": "হিমশীতল, গর্জনভরা, রক্ষীদের নাগালের বাইরে"
        },
        "p": [
          {
            "en": "The fuller list of voices on sarsar was gathered under 41:16 and 54:19, where the same word describes the same wind, so only what is said here is given. Ibn Kathir: cold. Al-Qurtubi, from ad-Dahhak: cold that burns with its chill as fire burns, taken from sirr, cold; it is also said to mean loud, and Mujahid said severe in its samum, its searing blast. As-Sa'di: strong and hard-blowing, with a sound more piercing than crashing thunder. At-Tabari: hard-gusting, with intense cold. Ma'arif al-Qur'an: a violent windstorm that is also severely cold.",
            "bn": "সারসার শব্দ নিয়ে মতামতের পুরো তালিকা দেওয়া হয়েছে ৪১:১৬ ও ৫৪:১৯ আয়াতের আলোচনায়। সেখানেও একই শব্দ একই বাতাসের বর্ণনা দেয়। তাই এখানে শুধু এ আয়াতের আলোচনায় যা এসেছে, সেটুকুই। ইবন কাসীর: ঠান্ডা। কুরতুবী দাহহাক থেকে আনেন: এমন ঠান্ডা, যা আগুনের মতোই পুড়িয়ে দেয়। শব্দটি এসেছে সির্র থেকে, যার মানে ঠান্ডা। কেউ কেউ বলেছেন, এর মানে প্রচণ্ড আওয়াজ। আর মুজাহিদের মতে, এর সামূম, অর্থাৎ ঝলসানো ঝাপটা, ভীষণ তীব্র। সা'দী: শক্তিশালী, প্রবল বেগে বয়ে চলা, যার আওয়াজ কড়কড়ে বজ্রের চেয়েও তীক্ষ্ণ। তাবারী: প্রচণ্ড ঝাপটা, সঙ্গে কনকনে ঠান্ডা। মাআরিফুল কুরআন: প্রচণ্ড ঝড়, আবার ভীষণ ঠান্ডাও।"
          },
          {
            "en": "'Atiya is where the commentators divide. At-Tabari's own gloss is that it defied its keepers in its blowing and passed, in force and gusting, its known measure of blowing and cold. Al-Baghawi: it defied its keepers and did not obey them, they had no way over it, and it passed the measure, so they did not know how much of it went out. Al-Qurtubi gives the same first, adding that they could not bear its force and that it was angry with Allah's anger. Ibn Kathir reports from 'Ali (RA) and others: it defied the keepers and went out without reckoning.",
            "bn": "‘আতিয়া শব্দে এসে তাফসীরকারদের পথ আলাদা হয়ে যায়। তাবারীর নিজের ব্যাখ্যা: বয়ে চলার সময় বাতাসটা তার রক্ষীদের অবাধ্য হলো, আর জোরে ও ঝাপটায় তার পরিচিত মাপ ছাড়িয়ে গেল। বাগাভী বলেন, সে রক্ষীদের অমান্য করল, তাদের কথা শুনল না, তাদের কোনো নিয়ন্ত্রণ রইল না। মাপ ছাড়িয়ে গেল, ফলে কতটা বেরিয়ে গেল তা তারা জানতেও পারল না। কুরতুবী প্রথমে একই কথা বলেন। সঙ্গে যোগ করেন, এর তীব্রতা তারা সামলাতে পারেনি, আর বাতাসটা আল্লাহর ক্রোধের সঙ্গে ক্রুদ্ধ হয়েছিল। ইবন কাসীর আলী (রাঃ) ও অন্যদের থেকে বর্ণনা করেন: সে রক্ষীদের অবাধ্য হয়ে কোনো হিসাব ছাড়াই বেরিয়ে এল।"
          },
          {
            "en": "The other reading turns the word against 'Ad themselves. Ibn Zayd, in at-Tabari, says the sarsar is the severe wind and the 'atiya is the overpowering wind that defied them and overpowered them. Al-Qurtubi gives the same under it is said. As-Sa'di names both and takes a side: defying its keepers on the saying of many commentators, or defying 'Ad and exceeding the bound, which he calls the correct view. Ibn 'Abbas, through at-Tabari, says a destroying cold wind that defied them without mercy or blessing, lasting and unceasing, and Qatada says it defied them until it bored through their hearts.",
            "bn": "অন্য মতটি শব্দটাকে ‘আদ জাতির দিকেই ঘুরিয়ে দেয়। তাবারীর বর্ণনায় ইবন যায়দ বলেন, সারসার মানে প্রচণ্ড, আর ‘আতিয়া মানে সেই পরাক্রান্ত বাতাস, যা তাদের উপর চড়াও হয়ে তাদের পরাস্ত করল। কুরতুবী 'বলা হয়' বলে একই কথা আনেন। সা'দী দুটি মতই উল্লেখ করে একটির পক্ষ নেন। অনেক মুফাসসিরের মতে বাতাস তার রক্ষীদের অবাধ্য হয়েছিল। আর অন্য মতে সে ‘আদের উপর চড়াও হয়ে সীমা ছাড়িয়েছিল, এবং সা'দী এটাকেই সঠিক বলেন। তাবারীর সূত্রে ইবন আব্বাস (রাঃ) বলেন, ধ্বংসকারী ঠান্ডা বাতাস, যা রহমত ও বরকত ছাড়াই তাদের উপর চড়াও হলো, একটানা, বিরামহীন। কাতাদা বলেন, সে এমনভাবে চড়াও হলো যে তাদের কলিজা ফুঁড়ে বেরিয়ে গেল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Measure Lifted Twice",
          "bn": "দুবার তুলে নেওয়া মাপ"
        },
        "p": [
          {
            "en": "Behind the keepers reading stands a report that at-Tabari gives with two chains. From Ibn 'Abbas: Allah never sent any wind except by measure, nor sent down a drop except by weight, except on the day of Nuh (AS) and the day of 'Ad. On the day of Nuh the water overflowed its keepers, and he recited 69:11; and the wind defied its keepers, and he recited 69:6. The report from 'Ali (RA) says every drop and every gust came down by measure on the hands of an angel, until on those two days the water and the wind were given leave apart from the keepers.",
            "bn": "রক্ষীদের মতের পেছনে আছে একটি বর্ণনা, যা তাবারী দুটি সূত্রে এনেছেন। ইবন আব্বাস (রাঃ) থেকে: আল্লাহ কখনো মাপ ছাড়া কোনো বাতাস পাঠাননি, ওজন ছাড়া এক ফোঁটা পানিও নামাননি, শুধু নূহ (আঃ)-এর দিন আর ‘আদের দিন ছাড়া। নূহের দিন পানি তার রক্ষীদের ছাড়িয়ে গেল, এ বলে তিনি ৬৯:১১ তিলাওয়াত করেন। আর বাতাস তার রক্ষীদের অবাধ্য হলো, এ বলে তিলাওয়াত করেন ৬৯:৬। আলী (রাঃ)-এর বর্ণনায় আছে, প্রতিটি ফোঁটা আর প্রতিটি ঝাপটা নামত মেপে, এক ফেরেশতার হাত দিয়ে। শেষে ওই দুই দিনে পানি আর বাতাসকে রক্ষীদের বাদ দিয়েই ছাড়া হলো।"
          },
          {
            "en": "Whose words these are is disputed. At-Tabari gives the report as Ibn 'Abbas's own saying; al-Qurtubi gives it, by the same chain from Sufyan ath-Thawri through Shahr ibn Hawshab, as the words of the Messenger of Allah ﷺ. Neither grades it, so it is not presented here as a confirmed hadith. Ibn Kathir does attach a narration from the Two Sahihs, which al-Bukhari records as number 1035. It sets side by side the saba, by which the Prophet ﷺ was helped, and the dabur, the westerly wind, by which 'Ad was destroyed. Its wording is in the reflection on 41:16. No commentary consulted here gives an occasion of revelation.",
            "bn": "কথাগুলো কার, তা নিয়ে মতভেদ আছে। তাবারী বর্ণনাটি এনেছেন ইবন আব্বাস (রাঃ)-এর নিজের উক্তি হিসেবে। কুরতুবী সুফিয়ান সাওরী থেকে শাহর ইবন হাওশাব হয়ে একই সূত্রে এটাকে আনেন রাসূলুল্লাহ ﷺ-এর বাণী হিসেবে। কেউই এর মান বলেননি, তাই এখানে একে নিশ্চিত হাদিস হিসেবে পেশ করা হচ্ছে না। তবে ইবন কাসীর দুই সহীহ থেকে একটি বর্ণনা যুক্ত করেন, যা বুখারী ১০৩৫ নম্বরে এনেছেন। তাতে দুটি বাতাস পাশাপাশি আসে: সাবা, যা দিয়ে নবী ﷺ সাহায্য পেয়েছেন, আর দাবূর, অর্থাৎ পশ্চিমা বাতাস, যাতে ‘আদ ধ্বংস হয়েছে। এর পুরো ভাষ্য আছে ৪১:১৬ আয়াতের আলোচনায়। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াত দুটির শানে নুযূল দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Living People Named Here",
          "bn": "আজকের কোনো জাতির নাম এখানে নেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verses speak only of what they name: a cry, or a transgression, that destroyed Thamud, and a wind that destroyed 'Ad, peoples of the past who, in 69:4, denied the Striking Calamity. They license nothing against any living person or community. They give nobody standing to name a tribe, nation or family of today as the descendants of Thamud or 'Ad and treat them as condemned, to call a storm or an earthquake that strikes people now a punishment upon them, or to mark any place as cursed. The judgment the verses report is Allah's, about peoples He named.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত দুটি শুধু সেটুকুই বলে, যা কুরআনে আছে: এক গর্জন, কিংবা এক সীমালঙ্ঘন, যা সামূদকে ধ্বংস করেছিল, আর এক বাতাস, যা ‘আদকে ধ্বংস করেছিল। এরা অতীতের জাতি, যারা ৬৯:৪ আয়াত অনুযায়ী আঘাত হানা মহাবিপদকে মিথ্যা বলেছিল। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না। আজকের কোনো গোত্র, জাতি বা পরিবারকে সামূদ বা ‘আদের বংশধর বলে চিহ্নিত করে অভিশপ্ত ভাবার অধিকার কাউকে দেয় না। আজ কোথাও ঝড় বা ভূমিকম্প হলে তাকে সেখানকার মানুষের শাস্তি বলারও না, কোনো জায়গাকে অভিশপ্ত দাগানোরও না। এখানে যে ফয়সালার খবর, তা আল্লাহর, তাঁর নিজের নাম নেওয়া জাতিগুলো নিয়ে।"
          },
          {
            "en": "What the verses leave the reader is a mirror. Both peoples denied the Day that is coming, and both met something that kept no measure. Ma'arif al-Qur'an reads the cry as the answer to a people who exceeded the limit, and the slayer reading in al-Qurtubi has a whole people perish for approving one man's deed. Ibn Kathir carries the passage on to 69:12, the conscious ear that retains what it hears. A reader who asks where he has stopped respecting a limit, and what wrong he has quietly approved, has heard these verses as that ear would.",
            "bn": "আয়াত দুটি পাঠকের হাতে যা রেখে যায়, তা এক আয়না। দুই জাতিই আসন্ন দিনটিকে অস্বীকার করেছিল। দুই জাতির সামনেই এল এমন কিছু, যা কোনো মাপ মানেনি। মাআরিফুল কুরআন গর্জনটিকে দেখে সীমা ছাড়ানো এক জাতির জবাব হিসেবে। কুরতুবীর বর্ণিত হত্যাকারীর মতে একজনের কাজে সায় দেওয়ার কারণেই গোটা জাতি ধ্বংস হয়। ইবন কাসীর আলোচনাকে টেনে নেন ৬৯:১২ পর্যন্ত, যেখানে সেই সজাগ কানের কথা, যা শুনে তা ধরে রাখে। কোথায় আমি কোনো সীমার তোয়াক্কা ছেড়ে দিয়েছি, কোন অন্যায়ে চুপচাপ সায় দিয়েছি, যে পাঠক এ প্রশ্ন করেন, তিনি আয়াত দুটি শুনলেন সেই কানের মতো করেই।"
          }
        ]
      }
    ]
  },
  "69:7": {
    "sections": [
      {
        "h": {
          "en": "A Wind Put Under Command",
          "bn": "হুকুমের অধীন বাতাস"
        },
        "p": [
          {
            "en": "The verse picks up where 69:6 stopped. 'Ad were destroyed by a wind, cold, howling and past every limit, and now we are told what was done with it: sakhkharaha 'alayhim, He imposed it upon them. At-Tabari paraphrases plainly: He subjected those winds to 'Ad for seven nights and eight days. Al-Qurtubi glosses the verb as He sent it and gave it mastery over them, and defines taskhir as putting a thing to work through power over it. Ibn Kathir has sallataha, He set it over them.",
            "bn": "৬৯:৬ যেখানে থেমেছিল, এ আয়াত সেখান থেকেই শুরু। 'আদ ধ্বংস হয়েছিল এক হিমশীতল, গর্জনশীল, সব সীমা ছাড়ানো বাতাসে। এবার জানানো হচ্ছে সেই বাতাস দিয়ে কী করা হলো: সাখখারাহা 'আলাইহিম, তিনি তা তাদের উপর চাপিয়ে দিলেন। তাবারী সোজা ভাষায় বলেন, তিনি সেই বাতাসকে সাতটি রাত ও আটটি দিন 'আদের উপর নিয়োজিত রাখলেন। কুরতুবীর ব্যাখ্যায় ক্রিয়াটির মানে, তিনি তা পাঠালেন এবং তাদের উপর ক্ষমতা দিলেন। তাসখীরের সংজ্ঞাও তিনি দেন: কোনো কিছুর উপর ক্ষমতা খাটিয়ে তাকে কাজে লাগানো। ইবন কাসীর লেখেন সাল্লাতাহা, তিনি তা তাদের উপর চড়াও করে দিলেন।"
          },
          {
            "en": "Al-Baghawi gives arsalaha, He sent it, and reports from Muqatil the same word Ibn Kathir uses, and al-Muyassar names the agent outright: Allah set it over them. The pairing with the verse before is worth noticing. The article on 69:5 and 69:6 set out how most commentators read 'atiya there, as a wind that defied its keepers and passed its known measure. Here the same wind is the object of a verb whose subject is Allah. Whatever it defied, it did not defy Him: the force no keeper could hold was still sent, timed and aimed.",
            "bn": "বাগাভী লেখেন আরসালাহা, তিনি তা পাঠালেন। মুকাতিল থেকে তিনি সেই শব্দটিই আনেন, যা ইবন কাসীর ব্যবহার করেছেন। মুয়াসসার কর্তার নামটা সরাসরি বলে দেয়: আল্লাহ তা তাদের উপর চড়াও করে দিলেন। আগের আয়াতের সঙ্গে মিলিয়ে পড়লে একটা জিনিস চোখে পড়ে। ৬৯:৫ ও ৬৯:৬ নিয়ে লেখা প্রবন্ধে দেখানো হয়েছে, বেশির ভাগ তাফসীরকার সেখানে 'আতিয়া শব্দকে পড়েছেন এমন বাতাস হিসেবে, যা তার রক্ষকদের অমান্য করে চেনা মাত্রা ছাড়িয়ে গিয়েছিল। এখানে সেই বাতাসই এমন এক ক্রিয়ার কর্ম, যার কর্তা আল্লাহ। রক্ষকেরা যাকে সামলাতে পারেনি, সে-ও তাঁর হুকুমের বাইরে যায়নি। তাকে পাঠানো হয়েছিল, সময় বেঁধে, লক্ষ্য ঠিক করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Seven Nights, Eight Days",
          "bn": "সাত রাত আর আট দিন"
        },
        "p": [
          {
            "en": "The count is uneven, one night short of the days, and the commentators explain how that came about. Ma'arif al-Qur'an says that, according to some narratives, the windstorm began on a Wednesday morning and lasted until the evening of the following Wednesday, which makes eight days and seven nights. Al-Qurtubi relays a second report from Ibn Zayd that reads husum itself in this light: the wind took in the nights and the days entirely, because it began at sunrise on the first day and stopped at sunset on the last.",
            "bn": "হিসাবটা অসমান, দিনের চেয়ে রাত একটা কম। কীভাবে এমন হলো, তাফসীরকারেরা তা বুঝিয়ে দেন। মাআরিফুল কুরআন বলে, কিছু বর্ণনা অনুযায়ী ঝড় শুরু হয়েছিল এক বুধবার সকালে, চলেছিল পরের বুধবার সন্ধ্যা পর্যন্ত। এভাবে আটটি দিন আর সাতটি রাত পূর্ণ হয়। কুরতুবী ইবন যায়দ থেকে আরেকটি বর্ণনা আনেন, যেখানে হুসূম শব্দটিকেই এ আলোয় পড়া হয়েছে। বাতাস রাত আর দিনগুলোকে পুরোপুরি ঘিরে নিয়েছিল। কারণ তা শুরু হয়েছিল প্রথম দিনের সূর্যোদয়ে, আর থেমেছিল শেষ দিনের সূর্যাস্তে।"
          },
          {
            "en": "Which day it began is disputed, and the verse does not say. Al-Qurtubi lists three answers: the morning of a Sunday, from as-Suddi; of a Friday, from ar-Rabi' ibn Anas; of a Wednesday, from Yahya ibn Sallam and Wahb ibn Munabbih. Ibn Kathir gives ar-Rabi''s Friday and, from others, Wednesday. The Wednesday reports were weighed in the article on 54:19 and are not retold. Wahb, in al-Baghawi and al-Qurtubi, also says these are the days the Arabs call the days of the old woman; Ibn Kathir records the name too, citing al-Baghawi, and ends with Allah knows best.",
            "bn": "কোন দিন শুরু হয়েছিল, তা নিয়ে মতভেদ আছে, আর আয়াত নিজে তা বলে না। কুরতুবী তিনটি উত্তর তুলে ধরেন। সুদ্দীর মতে এক রবিবার সকালে, রবী' ইবন আনাসের মতে এক শুক্রবার সকালে, আর ইয়াহইয়া ইবন সাল্লাম ও ওয়াহব ইবন মুনাব্বিহের মতে এক বুধবার সকালে। ইবন কাসীর রবী'র শুক্রবারের কথা আনেন, আর অন্যদের সূত্রে বুধবারের কথা। বুধবারের বর্ণনাগুলো ৫৪:১৯-এর প্রবন্ধে যাচাই করা হয়েছে, এখানে আর বলা হলো না। বাগাভী ও কুরতুবীতে ওয়াহব আরও বলেন, এ দিনগুলোকেই আরবরা বুড়ির দিন বলে ডাকে। ইবন কাসীরও নামটা উল্লেখ করেন বাগাভীর বরাতে, আর শেষে বলেন, আল্লাহই ভালো জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Husum as Unbroken Succession",
          "bn": "হুসূম: একটানা ধারা"
        },
        "p": [
          {
            "en": "The time phrase closes on one word, husuman, and the commentators read it three ways. The first, and the best attested, is in succession. At-Tabari gives it with his chains: Ibn 'Abbas, through Mu'awiya and 'Ali, says tiba'an, one after another; Ibn Mas'ud, through Abu Ma'mar, and Mujahid say mutatabi'a, successive; 'Ikrima says the same in two chains. Qatada sharpens it: successive, with no pause in it, and in another chain, with no slackening. In a third chain from him the word is da'imat, lasting.",
            "bn": "সময়ের বর্ণনা শেষ হয় একটি শব্দে: হুসূমান। তাফসীরকারেরা শব্দটিকে তিনটি ভিন্ন অর্থে পড়েছেন। প্রথম পাঠ, যার পক্ষে বর্ণনা সবচেয়ে বেশি: একটানা, একের পর এক। তাবারী সনদসহ তা আনেন। মু'আবিয়া ও 'আলীর সূত্রে ইবন আব্বাস (রাঃ) বলেন তিবা'আন, একটার পর একটা। আবূ মা'মারের সূত্রে ইবন মাসউদ (রাঃ), আর মুজাহিদ বলেন মুতাতাবি'আ, ধারাবাহিক। ইকরিমাও দুই সনদে একই কথা বলেন। কাতাদা আরও স্পষ্ট করেন: ধারাবাহিক, মাঝে কোনো বিরতি নেই। আরেক সনদে তাঁর কথা, কোনো ঢিলেমি নেই। তৃতীয় এক সনদে তাঁর শব্দ দা'ইমাত, স্থায়ী।"
          },
          {
            "en": "Al-Baghawi carries Mujahid and Qatada, successive with no pause, and from al-Kalbi and Muqatil, lasting. Ibn Kathir names Ibn Mas'ud, Ibn 'Abbas, Mujahid, 'Ikrima and ath-Thawri for successive, and al-Muyassar writes successive, neither slackening nor ceasing. At-Tabari, after setting out a second view, gives his own judgement in so many words: the more correct of the two sayings, in his view, is that husum means successive, because the authorities of interpretation agree on it. He does not weigh the third reading, though one line of his chains, from Sufyan, glosses the nahisat of 41:16 as ill-omened.",
            "bn": "বাগাভী মুজাহিদ ও কাতাদার কথা আনেন, ধারাবাহিক, মাঝে বিরতি নেই। কালবী ও মুকাতিল থেকে আনেন, স্থায়ী। ইবন কাসীর 'ধারাবাহিক' অর্থের পক্ষে নাম নেন ইবন মাসউদ, ইবন আব্বাস, মুজাহিদ, ইকরিমা ও সাওরীর। মুয়াসসার লেখে, একটানা, কখনো ঢিলে হয়নি, কখনো থামেনি। দ্বিতীয় মতটি তুলে ধরার পর তাবারী নিজের রায় স্পষ্ট ভাষায় দেন। তাঁর মতে দুই কথার মধ্যে বেশি সঠিক হলো, হুসূম মানে ধারাবাহিক। কারণ তাফসীরের বিশেষজ্ঞরা এ বিষয়ে একমত। তৃতীয় পাঠটি তিনি আলাদা করে বিচার করেন না। তবে তাঁর এক সনদে সুফিয়ান ৪১:১৬-এর নাহিসাত শব্দের অর্থ বলেন, অশুভ।"
          }
        ]
      },
      {
        "h": {
          "en": "Cautery Iron and Sword",
          "bn": "দাগ দেওয়ার লোহা, ধারালো তলোয়ার"
        },
        "p": [
          {
            "en": "Where does a word for succession come from? At-Tabari reports one of the scholars of Arabic, whom al-Qurtubi names as al-Farra': husum is following on, said of anything whose first part is not cut off from its last. It was taken, Allah knows best, from hasm ad-da', treating a disease by cautery, when the flesh is burned with the iron and then burned again. Al-Baghawi spells it out: the iron is applied to the diseased spot again and again until it heals; then anything kept up was called hasim, plural husum, like shahid and shuhud.",
            "bn": "ধারাবাহিকতার অর্থ এ শব্দে এল কোথা থেকে? তাবারী আরবি ভাষার একজন পণ্ডিতের কথা আনেন, কুরতুবী যাঁর নাম বলেন ফাররা। তাঁর মতে হুসূম মানে পরপর আসা। যে জিনিসের শুরু থেকে শেষ পর্যন্ত কোথাও ছেদ পড়ে না, তাকে এ নামে ডাকা হয়। আল্লাহই ভালো জানেন, তবে শব্দটি এসেছে হাসমুদ দা' থেকে, মানে রোগের জায়গায় লোহা পুড়িয়ে দাগ দেওয়া। গোশত একবার পোড়ানো হয়, তারপর আবার। বাগাভী বিষয়টা খুলে বলেন: সেরে না ওঠা পর্যন্ত রোগের জায়গায় বারবার লোহা লাগানো হয়। পরে যা কিছু টানা চলতে থাকে, তাকেই বলা হলো হাসিম, বহুবচনে হুসূম, যেমন শাহিদ থেকে শুহূদ।"
          },
          {
            "en": "Al-Qurtubi adds a line of poetry by 'Abd al-'Aziz ibn Zurara al-Kilabi about years that followed one another, husum, to show the usage. Then he gives the other picture the root holds. Al-Mubarrad says the word comes from hasamtu ash-shay', I cut a thing off and separated it from what was around it. It is also said, al-Qurtubi goes on, that hasm is uprooting, and that a sword is called husam because it cuts the enemy off from reaching what his hostility aims at. One root has given two images: the iron returned to the wound, and the blade that severs.",
            "bn": "ব্যবহারটা দেখাতে কুরতুবী 'আবদুল 'আযীয ইবন যুরারা কিলাবীর একটি কবিতার চরণ আনেন। সেখানে বলা হয়েছে এমন বছরের কথা, যা একের পর এক এসেছিল, হুসূম। এরপর তিনি একই ধাতুর ভেতরের দ্বিতীয় ছবিটা দেখান। মুবাররাদ বলেন, শব্দটা এসেছে হাসামতুশ শাই' থেকে, মানে আমি জিনিসটা কেটে আলাদা করে ফেললাম। কুরতুবী আরও বলেন, কারও মতে হাসম মানে মূলসহ উপড়ে ফেলা। তলোয়ারকে হুসাম বলা হয়, কারণ শত্রু তার শত্রুতা দিয়ে যা পেতে চায়, তলোয়ার তাকে সেখান থেকে কেটে দেয়। একই ধাতু থেকে তাই দুটি ছবি: ক্ষতে বারবার ফিরে আসা লোহা, আর কেটে ফেলা ফলা।"
          }
        ]
      },
      {
        "h": {
          "en": "Cut Off to the Last",
          "bn": "শেষজন পর্যন্ত নির্মূল"
        },
        "p": [
          {
            "en": "The second reading follows the blade. At-Tabari reports it from others: husum describes the wind, which cut off everything and left none of 'Ad. His source is Ibn Zayd: it cut them off and left not one of them, as when someone says, cut this matter off. Al-Qurtubi gives the sense as it severed them and took them away, the wind that cuts off with a punishment of uprooting. Al-Baghawi reports an-Nadr ibn Shumayl, it cut them off and destroyed them, and az-Zajjaj, it annihilates them. Ma'arif al-Qur'an takes this side: cutting them off entirely, causing them to perish completely.",
            "bn": "দ্বিতীয় পাঠ চলে ফলার পথ ধরে। তাবারী এটি আনেন অন্য একদল থেকে: হুসূম বাতাসেরই বিশেষণ, যে বাতাস সবকিছু কেটে দিয়েছিল আর 'আদের কাউকে রেখে যায়নি। তাঁর সূত্র ইবন যায়দ। তিনি বলেন, বাতাস তাদের কেটে শেষ করে দিয়েছিল, একজনকেও বাকি রাখেনি। যেমন কেউ বলে, ব্যাপারটা কেটে শেষ করে দাও। কুরতুবীর ভাষায় অর্থ দাঁড়ায়, বাতাস তাদের কেটে নিয়ে গেল। এটি সেই বাতাস, যা মূলোৎপাটনের শাস্তি দিয়ে কেটে দেয়। বাগাভী নাদর ইবন শুমাইল থেকে আনেন, বাতাস তাদের কেটে ধ্বংস করে দিল। যাজ্জাজ থেকে আনেন, তা তাদের নিশ্চিহ্ন করে দেয়। মাআরিফুল কুরআন এ পক্ষই নেয়: তাদের পুরোপুরি কেটে দেওয়া, সম্পূর্ণ ধ্বংস করে দেওয়া।"
          },
          {
            "en": "The grammar follows the reading, and al-Qurtubi lists the options without choosing. Husuman may be circumstantial; or a verbal noun with its verb understood, az-Zajjaj's view; or a word of purpose, imposed on them to cut them off; or a plural of hasim, the analysis al-Baghawi and Ma'arif also give. He adds that as-Suddi read hasuman, with an a-vowel, describing the wind. These are recorded here only. The two main readings stand side by side in the sources: at-Tabari names both and prefers succession, while Ma'arif, in its note on the word, gives cutting off.",
            "bn": "ব্যাকরণ চলে পাঠ অনুযায়ী, আর কুরতুবী কোনোটা বেছে না নিয়ে সম্ভাবনাগুলো গুনে দেন। হুসূমান হতে পারে অবস্থাবাচক। হতে পারে ক্রিয়ামূল, যার ক্রিয়াটি উহ্য, এটি যাজ্জাজের মত। হতে পারে উদ্দেশ্যবাচক, অর্থাৎ তাদের কেটে দেওয়ার জন্যই বাতাস চাপানো হয়েছিল। আবার হতে পারে হাসিমের বহুবচন, বাগাভী ও মাআরিফুল কুরআনও যেভাবে বিশ্লেষণ করেছে। তিনি আরও জানান, সুদ্দী পড়েছেন হাসূমান, প্রথম অক্ষরে যবর দিয়ে, বাতাসের বিশেষণ হিসেবে। এসব এখানে শুধু উল্লেখ করা হলো। মূল দুই পাঠ উৎসগুলোতে পাশাপাশি আছে। তাবারী দুটিরই নাম নেন আর ধারাবাহিকতার অর্থ বেছে নেন। মাআরিফুল কুরআন শব্দটির ব্যাখ্যায় দেয় কেটে দেওয়ার অর্থ।"
          }
        ]
      },
      {
        "h": {
          "en": "Days That Severed Good",
          "bn": "কল্যাণ কেটে দেওয়া দিনগুলো"
        },
        "p": [
          {
            "en": "The third reading hears ill omen in the word. Al-Qurtubi reports al-Layth: husum is shu'm, ill fortune, and one says these are the nights of husum, meaning they cut good off from their people; the dictionary as-Sihah, he notes, says the same. 'Ikrima and ar-Rabi' ibn Anas say masha'im, ill-omened, and point to 41:16, fi ayyamin nahisat, in days of misfortune. 'Atiyya al-'Awfi, in al-Qurtubi and al-Baghawi, says the days cut good off from their people. As-Sa'di reads husuman as nahs, a terrible evil upon them, which wrecked and destroyed them.",
            "bn": "তৃতীয় পাঠ শব্দটির মধ্যে অশুভের সুর শোনে। কুরতুবী লাইস থেকে আনেন: হুসূম মানে শু'ম, দুর্ভাগ্য। বলা হয়, এগুলো হুসূমের রাত, অর্থাৎ এমন রাত, যা তার লোকদের থেকে কল্যাণ কেটে দেয়। কুরতুবী জানান, আস-সিহাহ অভিধানেও একই কথা আছে। ইকরিমা ও রবী' ইবন আনাস বলেন মাশাইম, অশুভ। প্রমাণ হিসেবে তাঁরা ৪১:১৬ আনেন, ফী আইয়ামিন নাহিসাত, দুর্ভাগ্যের দিনগুলোতে। কুরতুবী ও বাগাভীতে 'আতিয়্যা 'আওফী বলেন, দিনগুলো তার লোকদের থেকে কল্যাণ কেটে দিয়েছিল। সা'দী হুসূমানের অর্থ করেন নাহস, তাদের উপর ভয়াবহ অনিষ্ট, যা তাদের বিধ্বস্ত ও ধ্বংস করে দিল।"
          },
          {
            "en": "Ibn Kathir folds all three into one gloss, kawamil mutatabi'at masha'im, complete, successive, ill-omened. He then gives successive to the majority and ill-omened to 'Ikrima and ar-Rabi', adding the word 'alayhim, upon them. That qualifier carries the point. Whatever these readings say of the days, they say it of what the days were to 'Ad, with the wind loosed on them. The article on 41:16 gives Ma'arif al-Qur'an's statement that no day is unlucky in itself, and this verse marks no weekday or season as one to dread.",
            "bn": "ইবন কাসীর তিনটি পাঠকে এক ব্যাখ্যায় গেঁথে দেন: কাওয়ামিল, মুতাতাবি'আত, মাশাইম। অর্থাৎ পূর্ণ, ধারাবাহিক, অশুভ। এরপর তিনি 'ধারাবাহিক' অর্থ দেন অধিকাংশের নামে, আর 'অশুভ' অর্থ ইকরিমা ও রবী'র নামে, সঙ্গে জুড়ে দেন একটি শব্দ: 'আলাইহিম, তাদের উপর। আসল কথা এই শব্দেই। দিনগুলো সম্পর্কে এ পাঠগুলো যা-ই বলুক, বলে 'আদের জন্য সে দিনগুলো কী ছিল তা নিয়ে, যখন বাতাস তাদের উপর ছেড়ে দেওয়া হয়েছিল। ৪১:১৬-এর প্রবন্ধে মাআরিফুল কুরআনের কথাটি আছে যে কোনো দিন নিজে থেকে অশুভ নয়। এ আয়াতও কোনো বার বা মৌসুমকে ভয়ের দিন বলে চিহ্নিত করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Lying Where They Fell",
          "bn": "যেখানে পড়ল, সেখানেই"
        },
        "p": [
          {
            "en": "Then the scene: fa-tara al-qawma fiha sar'a, so you would see the people therein fallen. At-Tabari makes the one addressed explicit: you would see, O Muhammad, the people of 'Ad in those seven nights and eight days, lying felled, already perished. Al-Qurtubi takes fiha the same way, in those nights and days, and records that it is also said to mean in the wind. Sar'a is the plural of sari', one thrown to the ground; al-Qurtubi glosses it as dead, al-Baghawi as perished, and as-Sa'di joins the two words.",
            "bn": "তারপর দৃশ্যটি: ফাতারাল কাওমা ফীহা সার'আ, তুমি দেখতে পেতে লোকগুলো সেখানে লুটিয়ে পড়ে আছে। কাকে বলা হচ্ছে, তাবারী তা খুলে বলেন: হে মুহাম্মাদ, তুমি দেখতে পেতে, সেই সাতটি রাত আর আটটি দিনে 'আদ জাতি মাটিতে পড়ে আছে, ধ্বংস হয়ে গেছে। কুরতুবীও ফীহা শব্দকে একইভাবে পড়েন, সেই রাত ও দিনগুলোতে। তবে তিনি জানান, কারও মতে এর মানে বাতাসের মধ্যে। সার'আ শব্দটি সারী'-এর বহুবচন, যাকে আছড়ে মাটিতে ফেলা হয়েছে। কুরতুবী এর অর্থ করেন মৃত, বাগাভী করেন ধ্বংসপ্রাপ্ত, আর সা'দী দুটি শব্দই একসঙ্গে বলেন।"
          },
          {
            "en": "Ibn Kathir describes how they fell: the wind would strike one of them against the ground, and he dropped dead on the crown of his head; his head was smashed, and his body lay still, like the standing trunk of a palm when it falls with no branches. At-Tabari, through Qatada, says the a'jaz are usul an-nakhl, the bases of palms, and al-Qurtubi agrees. The fuller set of glosses on a'jaz, and the pictures drawn from the same phrase, are in the article on 54:20. As-Sa'di adds one detail: the trunks lie fallen one upon another.",
            "bn": "কীভাবে তারা পড়েছিল, ইবন কাসীর তার বর্ণনা দেন। বাতাস তাদের একেকজনকে মাটিতে আছড়ে ফেলত। সে মাথার তালুর উপর পড়ে মারা যেত, মাথা থেঁতলে যেত। দেহটা পড়ে থাকত নিথর, ডালপালা ছাড়া মাটিতে পড়ে যাওয়া খেজুর গাছের খাড়া কাণ্ডের মতো। কাতাদার সূত্রে তাবারী বলেন, আ'জায মানে উসূলুন নাখল, খেজুর গাছের গোড়া। কুরতুবীও তা-ই বলেন। আ'জায শব্দের বাকি ব্যাখ্যা আর একই বাক্যাংশ থেকে আঁকা ছবিগুলো পাবেন ৫৪:২০-এর প্রবন্ধে। সা'দী এখানে একটি খুঁটিনাটি যোগ করেন: কাণ্ডগুলো পড়ে আছে একটার উপর আরেকটা।"
          }
        ]
      },
      {
        "h": {
          "en": "Hollow, Ruined, or Emptied",
          "bn": "ফাঁপা, জীর্ণ, না শূন্য"
        },
        "p": [
          {
            "en": "Khawiya, the last word, gathers several glosses. Ibn Kathir reports Ibn 'Abbas, khariba, ruined, and from others, baliya, decayed. Al-Qurtubi has decayed from Abu t-Tufayl, and then, under it is said, empty inside, with nothing in them, which al-Baghawi also gives beside saqita, fallen. Al-Muyassar joins two of these: ruined, eaten away within. Al-Qurtubi ties the sense of decay to that of hollowness: when a trunk decays, its inside empties. He also suggests that the palm likeness may tell of the great size of their bodies.",
            "bn": "শেষ শব্দ খাওয়িয়া, আর এর অনেকগুলো ব্যাখ্যা আছে। ইবন কাসীর ইবন আব্বাস (রাঃ) থেকে আনেন খারিবা, বিধ্বস্ত। অন্যদের থেকে আনেন বালিয়া, জীর্ণ। কুরতুবীতে আবুত তুফাইল থেকে আছে জীর্ণ। তারপর 'বলা হয়' বলে তিনি আনেন, ভেতরটা ফাঁকা, তাতে কিছু নেই। বাগাভীও এ অর্থ দেন, সঙ্গে আরেকটি অর্থ সাকিতা, পড়ে যাওয়া। মুয়াসসার দুটো মিলিয়ে বলে: বিধ্বস্ত, ভেতর থেকে ক্ষয়ে যাওয়া। কুরতুবী জীর্ণ আর ফাঁপা, এ দুই অর্থকে জুড়ে দেন। কাণ্ড জীর্ণ হলে তার ভেতরটা খালি হয়ে যায়। তাঁর মতে খেজুর গাছের এ উপমায় তাদের দেহের বিশালতার ইঙ্গিতও থাকতে পারে।"
          },
          {
            "en": "Three readings explain how the people came to be hollow. Ibn Shajara, in al-Qurtubi, says the wind entered their mouths and drove out what was inside them, so they became like hollow palms. Yahya ibn Sallam says khawiya was said because their bodies had been emptied of their souls. Al-Qurtubi offers a third possibility himself: trunks emptied of their roots in the ground, torn from the places where they stood, as in 27:52, fa-tilka buyutuhum khawiya, those are their houses, fallen in ruin with no one living in them. Why the adjective is feminine here and masculine in 54:20 is explained in that article.",
            "bn": "লোকগুলো কীভাবে ফাঁপা হলো, তার তিনটি ব্যাখ্যা আছে। কুরতুবীতে ইবন শাজারা বলেন, বাতাস তাদের মুখ দিয়ে ঢুকে ভেতরে যা ছিল তা বের করে দিয়েছিল, ফলে তারা ফাঁপা খেজুর গাছের মতো হয়ে গেল। ইয়াহইয়া ইবন সাল্লাম বলেন, খাওয়িয়া বলা হয়েছে কারণ তাদের দেহ থেকে প্রাণ বেরিয়ে গিয়ে দেহগুলো শূন্য হয়ে গিয়েছিল। কুরতুবী নিজে তৃতীয় এক সম্ভাবনার কথা বলেন: কাণ্ডগুলো মাটির ভেতরের শিকড় থেকে খালি, যেখানে দাঁড়িয়ে ছিল সেখান থেকে উপড়ে গেছে। যেমন ২৭:৫২-তে আছে, ফাতিলকা বুয়ূতুহুম খাওয়িয়া, ওই তো তাদের ঘরবাড়ি, বিরান, কেউ সেখানে থাকে না। এখানে বিশেষণটি স্ত্রীলিঙ্গ আর ৫৪:২০-এ পুংলিঙ্গ কেন, তার ব্যাখ্যা সেই প্রবন্ধে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Scene, Not a Forecast",
          "bn": "দৃশ্য, ভবিষ্যদ্বাণী নয়"
        },
        "p": [
          {
            "en": "Some reports gather around this verse, recorded here only as reports. The saying of the Prophet ﷺ that he was helped by the east wind and 'Ad destroyed by the west wind, which Ibn Kathir cites from the Two Sahihs, is given in full under 41:16. Ibn Kathir also relays from Ibn Abi Hatim a report of Ibn 'Umar, raised to the Prophet ﷺ, on how much of the wind was loosed on 'Ad; it carries no grading here and is not quoted. Mujahid's description of the wind, and Ibn Zayd's account of strong men of 'Ad, stay at the margin.",
            "bn": "এ আয়াতকে ঘিরে কিছু বর্ণনা আছে, যেগুলো এখানে শুধু বর্ণনা হিসেবেই উল্লেখ করা হলো। নবী ﷺ-এর বাণী যে পুবালি বাতাস দিয়ে তাঁকে সাহায্য করা হয়েছে আর পশ্চিমা বাতাসে 'আদ ধ্বংস হয়েছে, ইবন কাসীর তা দুই সহীহ থেকে আনেন। পুরো হাদীসটি ৪১:১৬-এর প্রবন্ধে আছে। ইবন কাসীর ইবন আবী হাতিমের সূত্রে ইবন উমার (রাঃ) থেকে নবী ﷺ পর্যন্ত পৌঁছানো একটি বর্ণনাও আনেন, 'আদের উপর বাতাস কতটুকু খুলে দেওয়া হয়েছিল সে বিষয়ে। লেখায় এর কোনো মান উল্লেখ নেই, তাই তা উদ্ধৃত করা হলো না। বাতাসের আকৃতি নিয়ে মুজাহিদের বর্ণনা, আর 'আদের কয়েকজন শক্তিশালী লোক নিয়ে ইবন যায়দের কাহিনি, এগুলোও প্রান্তেই রইল।"
          },
          {
            "en": "This verse describes what happened to 'Ad, a people the Qur'an names, who denied the Striking Calamity in 69:4. It licenses nothing against any living person or community, and it gives no one the right to read a storm, a flood or any disaster of our own time as a punishment on the people it strikes. What it offers instead is the view it sets up itself: you would see them. The listener is placed in that land, looking at a field of hollow trunks where a confident people had stood, and is left to ask what he himself is leaning on.",
            "bn": "এ আয়াত বর্ণনা করছে 'আদ জাতির পরিণতি, যাদের নাম কুরআন নিজেই বলেছে, আর যারা ৬৯:৪ আয়াতে সেই মহাবিপদকে মিথ্যা বলেছিল। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। আমাদের সময়ের কোনো ঝড়, বন্যা বা বিপর্যয়কে যাদের উপর তা আঘাত হানে তাদের শাস্তি বলে পড়ার অধিকারও কাউকে দেয় না। এর বদলে আয়াত নিজেই একটা দৃষ্টিকোণ তৈরি করে দেয়: তুমি তাদের দেখতে পেতে। শ্রোতাকে দাঁড় করানো হয় সেই জনপদে। যেখানে এক আত্মবিশ্বাসী জাতি দাঁড়িয়ে ছিল, সেখানে এখন ফাঁপা কাণ্ডের সারি। আর তাকে ভাবতে দেওয়া হয়, সে নিজে কিসের উপর ভর দিয়ে আছে।"
          }
        ]
      }
    ]
  },
  "69:9": {
    "sections": [
      {
        "h": {
          "en": "The List Runs On",
          "bn": "তালিকা এখনো চলছে"
        },
        "p": [
          {
            "en": "The surah opens on al-Haqqa, the Inevitable Reality, and in 69:4 names two peoples who denied it, Thamud and 'Ad. Verses 69:5 to 69:7 tell how each was destroyed, and 69:8 closes their account with a question: do you see of them any remains? This verse then widens the list. As-Sa'di reads it as a continuation: likewise, besides those two transgressing nations, 'Ad and Thamud, others came of the tyrants and the insolent. The past has not finished speaking when the wind dies down.",
            "bn": "সূরাটি শুরু হয় আল-হাক্কাহ দিয়ে, সেই অনিবার্য সত্য। ৬৯:৪ আয়াতে নাম আসে দুই জাতির, যারা একে মিথ্যা বলেছিল: সামূদ আর ‘আদ। ৬৯:৫ থেকে ৬৯:৭ আয়াতে বলা হয় কে কীভাবে ধ্বংস হলো। ৬৯:৮ আয়াত তাদের কথা শেষ করে একটি প্রশ্নে: তাদের কাউকে কি অবশিষ্ট দেখতে পাও? এরপর এ আয়াত তালিকাটা আরও বড় করে। সা'দী একে আগের কথারই ধারাবাহিকতা হিসেবে পড়েন। তাঁর ভাষায়, সীমালঙ্ঘনকারী ওই দুই জাতি ‘আদ ও সামূদের মতোই, তাদের বাইরেও আরও অনেক জালিম ও উদ্ধত এসেছিল। বাতাস থেমে গেলেও অতীতের কথা ফুরায় না।"
          },
          {
            "en": "The verse is built on a single verb. Wa-ja'a: and there came. Three subjects follow it: Fir'awn, Pharaoh; wa-man qablahu, and those before him; wa-l-mu'tafikat, and the overturned towns. Then one closing phrase, bi-l-khati'a, with the sinful deed, stands over all three. Al-Muyassar explains this verse and the next as one sentence: each nation among them disobeyed the messenger of its Lord whom He had sent to it, so Allah seized them with a seizure extreme in its severity. This article reads 69:9 with that next verse in view.",
            "bn": "পুরো আয়াত দাঁড়িয়ে আছে একটিমাত্র ক্রিয়ার উপর: ওয়া জাআ, আর এল। তার পরে তিনটি কর্তা। প্রথমে ফিরআউন, অর্থাৎ ফেরাউন। তারপর ওয়া মান কাবলাহু, আর তার আগের লোকেরা। তারপর ওয়াল মু'তাফিকাত, আর উল্টে দেওয়া জনপদগুলো। শেষে একটি শব্দবন্ধ, বিল-খাতিআ, গুনাহের কাজ নিয়ে, যা তিনটির উপরই খাটে। মুয়াসসার এ আয়াত আর পরেরটিকে এক বাক্যে ব্যাখ্যা করে। তাদের প্রতিটি জাতি নিজেদের কাছে পাঠানো রবের রসূলের নাফরমানি করেছিল, ফলে আল্লাহ তাদের পাকড়াও করলেন চরম কঠিন পাকড়াওয়ে। এ লেখাও ৬৯:৯ পড়বে পরের আয়াতটি সামনে রেখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Pharaoh, Placed in Company",
          "bn": "সঙ্গীদের মাঝে ফেরাউন"
        },
        "p": [
          {
            "en": "Pharaoh stands first, and the commentators add little to his name. At-Tabari glosses it with a single word: Pharaoh of Misr, Egypt. Al-Muyassar calls him at-taghiya Fir'awn, the tyrant Pharaoh, which happens to be the very word 69:5 used for what destroyed Thamud. As-Sa'di gives one sentence: Pharaoh of Egypt, to whom Allah sent His servant and messenger Musa (AS), and whom He showed clear signs by which they became certain of the truth, yet they rejected and disbelieved, out of wrongdoing and haughtiness.",
            "bn": "তালিকার প্রথমে ফেরাউন, আর তাফসীরকারেরা তার নামের সঙ্গে বেশি কিছু যোগ করেন না। তাবারী এক শব্দে বুঝিয়ে দেন: মিসরের ফেরাউন। মুয়াসসার তাকে বলে আত-তাগিয়া ফিরআউন, জালিম ফেরাউন। ঘটনাচক্রে এটি সেই শব্দই, যা ৬৯:৫ আয়াতে সামূদের ধ্বংসের বেলায় এসেছে। সা'দী লেখেন একটি বাক্য। মিসরের সেই ফেরাউন, যার কাছে আল্লাহ তাঁর বান্দা ও রসূল মূসা (আঃ)-কে পাঠিয়েছিলেন। তাকে তিনি এমন স্পষ্ট নিদর্শন দেখিয়েছিলেন যে সত্য নিয়ে তাদের মনে আর সন্দেহ থাকেনি। তবু জুলুম আর অহংকারের বশে তারা অস্বীকার করল, কুফরি করল।"
          },
          {
            "en": "As-Sa'di's last words, zulman wa-'uluwwan, echo 27:14, where the same pair describes Pharaoh's people (the link is noted here, not by him). His story is told at length elsewhere in the Qur'an, and other articles in this collection follow it; this verse does not retell it, and neither does this article. What matters here is the company he is placed in. On as-Sa'di's reading, Pharaoh and his people did not lack evidence. They had the signs and were sure of them, and the refusal came from something other than doubt.",
            "bn": "সা'দীর শেষ দুটি শব্দ, জুলমান ওয়া উলুওয়ান, ২৭:১৪ আয়াতের প্রতিধ্বনি। সেখানেও ফেরাউনের লোকদের বর্ণনায় এই জোড়াটি এসেছে। সংযোগটা এ লেখার নিজের পর্যবেক্ষণ, সা'দীর নয়। ফেরাউনের কাহিনি কুরআনের অন্য জায়গায় বিস্তারিত এসেছে, এ সংকলনের অন্য লেখাগুলোও তা অনুসরণ করেছে। এ আয়াত সে কাহিনি নতুন করে বলে না, এ লেখাও বলবে না। এখানে দেখার বিষয় হলো তাকে কাদের সঙ্গে দাঁড় করানো হয়েছে। সা'দীর পাঠে ফেরাউন ও তার লোকদের প্রমাণের অভাব ছিল না। নিদর্শন তারা পেয়েছিল, মনে মনে নিশ্চিতও ছিল। প্রত্যাখ্যানটা এসেছিল সন্দেহ থেকে নয়, অন্য কোথাও থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Before Him, or Beside Him",
          "bn": "তার আগে, নাকি তার সঙ্গে"
        },
        "p": [
          {
            "en": "The second subject is read two ways, and the difference lies in the vowels of one word. At-Tabari reports that the general body of readers of Madina, Kufa and Makka, except al-Kisa'i, read wa-man qablahu, with a fatha on the qaf and the ba' unvowelled: and those before him. The meaning, he says, is that the nations before Pharaoh which denied Allah's signs came with the sin, and he names them: the people of Nuh (AS), 'Ad, Thamud and the people of Lut (AS). This is the reading of the text printed above.",
            "bn": "দ্বিতীয় কর্তাটি দুইভাবে পড়া হয়, আর পার্থক্যটা একটি শব্দের হরকতে। তাবারী জানান, মদীনা, কূফা আর মক্কার অধিকাংশ কারী, কিসাঈ ছাড়া, পড়েছেন ওয়া মান কাবলাহু। কাফে যবর, বায়ে সাকিন। অর্থ: আর তার আগের লোকেরা। তাবারীর ব্যাখ্যায়, ফেরাউনের আগে যেসব জাতি আল্লাহর আয়াতকে মিথ্যা বলেছিল, তারাও গুনাহ নিয়ে এসেছিল। তিনি তাদের নামও বলেন: নূহ (আঃ)-এর কওম, ‘আদ, সামূদ আর লূত (আঃ)-এর কওম। উপরে ছাপা আয়াতের পাঠ এটিই।"
          },
          {
            "en": "The general body of the readers of Basra, with al-Kisa'i, read wa-man qibalahu, with a kasra on the qaf and a fatha on the ba'. At-Tabari explains it as: and there came with Pharaoh the people of his own land, Egypt, of the Copts. Al-Qurtubi names the readers as Abu 'Amr and al-Kisa'i and glosses it as those with him who followed him, of his troops. Al-Baghawi says the same: those with him, of his troops and followers. Ibn Kathir: those with him in his own time, his followers from among the disbelieving Copts.",
            "bn": "বসরার অধিকাংশ কারী, সঙ্গে কিসাঈ, পড়েছেন ওয়া মান কিবালাহু। কাফে যের, বায়ে যবর। তাবারীর ব্যাখ্যায় এর অর্থ: ফেরাউনের সঙ্গে এসেছিল তার নিজের দেশ মিসরের কিবতীরা। কুরতুবী কারীদের নাম বলেন আবু আমর ও কিসাঈ। তাঁর ব্যাখ্যায় এরা ফেরাউনের সঙ্গী, যারা তার অনুসরণ করেছিল, তার সৈন্যবাহিনীর লোক। বাগাভীও একই কথা বলেন: তার সঙ্গে থাকা সৈন্য আর অনুসারীরা। ইবন কাসীরের ভাষায়: তার যুগে তার সঙ্গে যারা ছিল, কিবতীদের মধ্যে যারা কাফির হয়ে তার অনুসারী হয়েছিল।"
          },
          {
            "en": "Al-Qurtubi adds that Abu 'Ubayd and Abu Hatim preferred qibalahu, taking their cue from the reading of 'Abd Allah and Ubayy, wa-man ma'ahu, and those with him; Qatada, in at-Tabari, also mentions that some readings have man ma'ahu. Al-Qurtubi reports a further reading from Abu Musa al-Ash'ari, wa-man tilqa'ahu, those in his direction. At-Tabari lays out both main readings and does not choose: they are two well-known readings, each sound in meaning, and whoever reads with either is correct. One widens the list across time; the other widens it around Pharaoh himself.",
            "bn": "কুরতুবী আরও জানান, আবু উবায়দ ও আবু হাতিম কিবালাহু পাঠকে অগ্রাধিকার দিয়েছেন। তাঁদের বিবেচনায় ছিল আবদুল্লাহ ও উবাইয়ের পাঠ, ওয়া মান মাআহু, আর যারা তার সঙ্গে ছিল। তাবারীর বর্ণনায় কাতাদাও উল্লেখ করেন যে কোনো কোনো পাঠে আছে মান মাআহু। আবু মূসা আশআরী থেকে কুরতুবী আরেকটি পাঠ আনেন: ওয়া মান তিলকাআহু, যারা তার দিকে ছিল। তাবারী প্রধান দুই পাঠ পাশাপাশি রাখেন, কোনোটিকে বাদ দেন না। তাঁর মতে দুটিই সুপরিচিত, অর্থের দিক থেকে দুটিই সঠিক, যে কোনোটি পড়লেই পাঠক ঠিক পড়লেন। একটি পাঠ তালিকাকে সময়ের পেছনে নিয়ে যায়, অন্যটি ছড়িয়ে দেয় ফেরাউনের চারপাশে।"
          }
        ]
      },
      {
        "h": {
          "en": "Towns Turned Over",
          "bn": "উল্টে দেওয়া জনপদ"
        },
        "p": [
          {
            "en": "The third subject is al-mu'tafikat. At-Tabari's own gloss: the towns that were overturned with their people, so that their highest part became their lowest. Qatada, by one chain in at-Tabari, says the town of Lut (AS); by another, the people of Lut, whose land was overturned with them. Ibn Zayd says the people of Lut, their city and their crops. Al-Qurtubi gives Qatada's reason for the name: the towns of Lut's people were called mu'tafikat because they were overturned with them. As-Sa'di and al-Muyassar likewise say the towns of the people of Lut.",
            "bn": "তৃতীয় কর্তা আল-মু'তাফিকাত। তাবারীর নিজের ব্যাখ্যা: সেই জনপদগুলো, যা অধিবাসীদের নিয়েই উল্টে গিয়েছিল, ফলে উপরের অংশ চলে গিয়েছিল নিচে। তাবারীর এক সূত্রে কাতাদা বলেন, লূত (আঃ)-এর জনপদ। আরেক সূত্রে বলেন, লূতের কওম, যাদের নিয়ে তাদের ভূমি উল্টে গিয়েছিল। ইবন যায়দ বলেন, লূতের কওম, তাদের শহর আর তাদের ফসলের খেত। নামটা কেন, কুরতুবী সে কারণ জানান কাতাদার মুখে: লূতের কওমের জনপদগুলোকে মু'তাফিকাত বলা হয়, কারণ সেগুলো তাদের নিয়েই উল্টে গিয়েছিল। সা'দী আর মুয়াসসারও একই কথা বলেন, লূতের কওমের জনপদ।"
          },
          {
            "en": "Al-Qurtubi adds two notes on the word itself. The general reading has the plural, with an alif; al-Hasan and al-Jahdari read al-mu'tafika, in the singular. And he relays from at-Tabari, through Muhammad ibn Ka'b al-Qurazi, that they were five towns, the greatest of them Sadum. The verse itself counts nothing and describes nothing of the overturning; other verses on Lut (AS) carry that account, and articles on them in this collection already follow it. Here the towns are simply the third name in a list of those who came with the sinful deed.",
            "bn": "শব্দটি নিয়ে কুরতুবী আরও দুটি কথা যোগ করেন। সাধারণ পাঠে শব্দটি বহুবচন, আলিফসহ। হাসান ও জাহদারী পড়েছেন আল-মু'তাফিকা, একবচনে। তিনি তাবারীর বরাতে মুহাম্মাদ ইবন কা'ব কুরাযী থেকে আরও জানান, জনপদ ছিল পাঁচটি, সবচেয়ে বড়টি সাদূম। আয়াত নিজে কিছু গোনে না, উল্টে দেওয়ার কোনো বিবরণও দেয় না। সে কাহিনি আছে লূত (আঃ)-এর অন্য আয়াতগুলোতে, আর এ সংকলনের অন্য লেখা সেগুলো অনুসরণ করেছে। এখানে জনপদগুলো কেবল তালিকার তৃতীয় নাম। যারা গুনাহের কাজ নিয়ে হাজির হয়েছিল, তাদেরই একটি।"
          }
        ]
      },
      {
        "h": {
          "en": "One Place, or Every Denier",
          "bn": "এক জনপদ, নাকি সব অস্বীকারকারী"
        },
        "p": [
          {
            "en": "Not every voice ties the word to Lut's towns alone. Al-Baghawi first says the towns of the people of Lut, meaning their inhabitants, and then gives a second reading under it is said: the nations that were overturned by their sin, that is, destroyed for their wrongdoing. Ibn Kathir describes them by their deed rather than their place: they are those who denied the messengers. And at-Tabari relays from Ibn 'Abbas, on the whole verse, a single word: the deniers. On al-Baghawi's second reading, the participle reaches past one place to every people destroyed for its sins.",
            "bn": "সবাই শব্দটিকে শুধু লূতের জনপদের সঙ্গে বাঁধেন না। বাগাভী প্রথমে বলেন লূতের কওমের জনপদ, অর্থাৎ সেখানকার অধিবাসী। তারপর 'বলা হয়' কথাটি দিয়ে আনেন দ্বিতীয় একটি ব্যাখ্যা: সেই জাতিগুলো, যারা নিজেদের গুনাহের কারণে উল্টে গিয়েছিল, মানে অপরাধের দরুন ধ্বংস হয়েছিল। ইবন কাসীর তাদের চেনান জায়গা দিয়ে নয়, কাজ দিয়ে: এরা রসূলদের মিথ্যা বলেছিল। আর তাবারী পুরো আয়াত প্রসঙ্গে ইবন আব্বাস থেকে আনেন একটিমাত্র শব্দ: অস্বীকারকারীরা। বাগাভীর দ্বিতীয় ব্যাখ্যা মানলে শব্দটি এক জায়গা ছাড়িয়ে পৌঁছে যায় গুনাহের কারণে ধ্বংস হওয়া প্রতিটি জাতির কাছে।"
          },
          {
            "en": "Ma'arif al-Qur'an offers yet another sense. It says mu'tafikat means adjacent to one another, and that the towns of Lut (AS), Sodom and Gomorrah, were so called either because they lay beside each other, or because they were all jumbled together when the punishment overthrew them. A note by Muhammad Taqi Usmani adds that several commentators give the meaning overthrown, and that the translation in that work follows it. The English printed above, the overturned cities, follows the same sense, as do the Arabic commentators cited earlier.",
            "bn": "মাআরিফুল কুরআন আরেকটি অর্থের কথা বলে। তার মতে মু'তাফিকাত মানে পরস্পর লাগোয়া। লূত (আঃ)-এর জনপদ সাদূম ও আমূরা এ নাম পেয়েছে হয় পাশাপাশি অবস্থানের জন্য, নয়তো আযাব যখন সেগুলো উল্টে দিল, তখন সব একসঙ্গে তালগোল পাকিয়ে গিয়েছিল বলে। মুহাম্মাদ তাকী উসমানীর একটি টীকা যোগ করে, অনেক তাফসীরকার এর অর্থ করেছেন উল্টে দেওয়া, আর ওই গ্রন্থের অনুবাদ সে অর্থই নিয়েছে। উপরে ছাপা ইংরেজি অনুবাদও একই অর্থ নিয়েছে, আগে উল্লেখ করা আরবি তাফসীরগুলোর মতোই।"
          }
        ]
      },
      {
        "h": {
          "en": "Naming the Sinful Deed",
          "bn": "গুনাহের কাজটির নাম"
        },
        "p": [
          {
            "en": "The verse closes on bi-l-khati'a. Ibn Kathir and al-Qurtubi both read an unstated noun into it: bi-l-fi'la al-khati'a, by the sinning deed. At-Tabari restates it plainly: the sin. Al-Qurtubi also relays from al-Jurjani that the word is a verbal noun, meaning the great error. So the phrase can be heard as describing a deed, or as naming a sin outright. Either way, one word stands over all three subjects of the verse, and the commentators go on to say what that word contained.",
            "bn": "আয়াত শেষ হয় বিল-খাতিআ শব্দে। ইবন কাসীর ও কুরতুবী দুজনেই এর ভেতরে একটি অনুক্ত বিশেষ্য ধরে নেন: বিল-ফি'লাতিল খাতিআ, গুনাহে ভরা কাজটি নিয়ে। তাবারী সোজা কথায় বলেন: গুনাহ। কুরতুবী জুরজানী থেকে আরও আনেন যে শব্দটি মাসদার, অর্থ মহা ভুল। তাই শব্দবন্ধটিকে একটি কাজের বর্ণনা হিসেবেও শোনা যায়, সরাসরি গুনাহের নাম হিসেবেও। যেভাবেই হোক, একটি শব্দই আয়াতের তিনটি কর্তার উপর খাটে। শব্দটির ভেতরে কী ছিল, তাফসীরকারেরা এরপর সেটাই বলেন।"
          },
          {
            "en": "What that deed was, they name differently. Ibn Kathir: the denial of what Allah sent down. Ar-Rabi', as Ibn Kathir reports him: disobedience. Mujahid, in at-Tabari, Ibn Kathir and al-Qurtubi: the sins, in the plural, which al-Qurtubi expands as the sins they used to commit. Al-Qurtubi himself: disobedience and disbelief. Al-Baghawi: sin and disobedience, and he adds that it is shirk, ascribing partners to Allah. Each answer is short, and each fixes on a different face of the same refusal.",
            "bn": "কাজটি কী ছিল, তার নাম তাঁরা দেন ভিন্ন ভিন্নভাবে। ইবন কাসীর বলেন: আল্লাহ যা নাযিল করেছেন, তা অস্বীকার করা। ইবন কাসীরের বর্ণনায় রাবী বলেন: নাফরমানি। তাবারী, ইবন কাসীর ও কুরতুবী তিনজনই মুজাহিদ থেকে আনেন: গুনাহসমূহ, বহুবচনে। কুরতুবী একে খুলে বলেন, যেসব গুনাহ তারা করে চলত। কুরতুবীর নিজের ব্যাখ্যা: নাফরমানি আর কুফরি। বাগাভী বলেন গুনাহ আর নাফরমানি, সঙ্গে যোগ করেন, তা হলো শিরক, আল্লাহর সঙ্গে শরিক করা। প্রতিটি উত্তর ছোট, আর প্রত্যেকে একই প্রত্যাখ্যানের আলাদা একটি দিক ধরে।"
          },
          {
            "en": "Two commentators gather everything into one list. As-Sa'di calls it the transgressing deed and spells it out: disbelief, denial, wrongdoing and obstinacy, with the kinds of indecency and corruption joined to them. Al-Muyassar names the abhorrent deed of disbelief, shirk and indecencies. At-Tabari, speaking of the towns alone, names the particular sin of Lut's people that other verses describe. The voices differ in where they put the weight: some name the root, the denial of revelation, and others the deeds that grew from it.",
            "bn": "দুজন তাফসীরকার সবকিছু একটি তালিকায় জড়ো করেন। সা'দী একে বলেন সীমালঙ্ঘনের কাজ, আর খুলে বলেন: কুফরি, মিথ্যা বলা, জুলুম আর হঠকারিতা, সঙ্গে নানা রকম অশ্লীলতা আর পাপাচার। মুয়াসসার বলে কুফরি, শিরক আর অশ্লীলতার জঘন্য কাজ। তাবারী শুধু জনপদগুলোর বেলায় লূতের কওমের সেই বিশেষ গুনাহের কথা বলেন, যা অন্য আয়াতগুলোতে এসেছে। মতগুলোর পার্থক্য জোর দেওয়ার জায়গায়। কেউ নাম দেন মূলের, ওহিকে অস্বীকার করার। কেউ নাম দেন সেই মূল থেকে গজানো কাজগুলোর।"
          }
        ]
      },
      {
        "h": {
          "en": "What They Came Carrying",
          "bn": "যা বয়ে এনেছিল তারা"
        },
        "p": [
          {
            "en": "The small preposition bi- in bi-l-khati'a is rendered two ways in the sources. As-Sa'di attaches it to the verb at the head of the verse: all of them came with the transgressing deed, as though each arrived carrying it. Al-Muyassar renders it as a cause, bi-sabab, because of the abhorrent deed, and places it right after the towns whose dwellings turned over with them. Al-Baghawi's second reading of al-mu'tafikat leans the same way: nations overturned by their sin. In one rendering the sin is what they came with; in the other it is the reason for what befell them.",
            "bn": "বিল-খাতিআ শব্দের ছোট্ট অব্যয় বি-কে উৎসগুলো দুইভাবে বোঝে। সা'দী একে জুড়ে দেন আয়াতের শুরুর ক্রিয়ার সঙ্গে: তারা সবাই এসেছিল সীমালঙ্ঘনের কাজটি নিয়ে, যেন প্রত্যেকে তা বয়ে এনেছিল। মুয়াসসার একে কারণ হিসেবে পড়ে, বিসাবাব, জঘন্য কাজটির কারণে। কথাটি সে বসায় ঠিক সেই জনপদগুলোর পরে, যাদের ঘরবাড়ি তাদের নিয়েই উল্টে গিয়েছিল। মু'তাফিকাতের যে দ্বিতীয় ব্যাখ্যা বাগাভী দেন, তাও এদিকেই ঝোঁকে: যে জাতিগুলো নিজেদের গুনাহের কারণে উল্টে গেল। একটি পাঠে গুনাহ হলো তাদের সঙ্গে আনা জিনিস। অন্য পাঠে তা-ই তাদের পরিণতির কারণ।"
          },
          {
            "en": "The next verse says what the sinful deed amounted to. Fa-'asaw rasula rabbihim: and they disobeyed the messenger of their Lord, so He seized them with a seizure that was rabiya. Ibn Kathir ties the two verses together: they were all of one kind, each denying the messenger sent to it. He sets beside it 50:14, every one of them denied the messengers, so My threat was fulfilled, and the lines of ash-Shu'ara' in which the people of Nuh, then 'Ad, then Thamud each deny the messengers, in the plural: 26:105, 26:123 and 26:141 (the numbers are this article's own).",
            "bn": "গুনাহের কাজটি আসলে কী দাঁড়াল, পরের আয়াত তা জানায়। ফাআসাও রাসূলা রব্বিহিম: তারা তাদের রবের রসূলের নাফরমানি করল, ফলে তিনি তাদের ধরলেন রাবিয়া পাকড়াওয়ে। ইবন কাসীর দুই আয়াতকে একসঙ্গে গাঁথেন। তাঁর মতে এরা সবাই একই ধরনের, প্রত্যেকে নিজেদের কাছে পাঠানো রসূলকে মিথ্যা বলেছিল। এর পাশে তিনি রাখেন ৫০:১৪ আয়াত: প্রত্যেকে রসূলদের মিথ্যা বলেছিল, ফলে আমার সতর্কবাণী সত্য হলো। সঙ্গে রাখেন সূরা শুআরার সেই আয়াতগুলো, যেখানে নূহের কওম, তারপর ‘আদ, তারপর সামূদ রসূলদের, বহুবচনে, মিথ্যা বলেছিল: ২৬:১০৫, ২৬:১২৩ ও ২৬:১৪১। আয়াত নম্বরগুলো এ লেখার নিজের সংযোজন।"
          },
          {
            "en": "His explanation of the singular messenger in 69:10 and the plural in those verses: whoever denies one messenger has denied all of them, though only one messenger came to each nation. Ibn Kathir explains rabiya as great, severe and painful; Mujahid, in his report, says severe, and as-Suddi says destructive. No commentary consulted here attaches a hadith or an occasion of revelation to 69:9, and none is supplied in its place. The verse is left to speak through its own words and the verse that follows it.",
            "bn": "৬৯:১০ আয়াতে রসূল একবচনে, আর ওই আয়াতগুলোতে বহুবচনে। ইবন কাসীর এর ব্যাখ্যা দেন এভাবে: যে একজন রসূলকে মিথ্যা বলে, সে আসলে সব রসূলকেই মিথ্যা বলে, যদিও প্রতিটি জাতির কাছে এসেছিলেন একজন করেই। রাবিয়া শব্দের অর্থ ইবন কাসীরের মতে বিশাল, কঠিন ও যন্ত্রণাদায়ক। তাঁর বর্ণনায় মুজাহিদ বলেন কঠিন, আর সুদ্দী বলেন ধ্বংসাত্মক। এখানে দেখা কোনো তাফসীর ৬৯:৯ আয়াতের সঙ্গে কোনো হাদীস বা শানে নুযূল যুক্ত করেনি, তাই তার জায়গায় অন্য কিছু বসানো হয়নি। আয়াত কথা বলে নিজের শব্দে, আর পরের আয়াতের মধ্য দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A List That Accuses No One",
          "bn": "আজ কারও দিকে আঙুল নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse names Pharaoh, those before him or with him, and the overturned towns: peoples of the past whose end the Qur'an itself reports. It licenses nothing against any living person or community. Where the qibalahu reading speaks of Pharaoh's Copts and troops, it means those of his own time who followed him; it gives no one standing to treat the Copts or the people of Egypt today as his party. Nor may anyone name a nation, family or place of today as heir to the overturned towns, or call a disaster that strikes people now their punishment.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত নাম নেয় ফেরাউনের, তার আগের বা তার সঙ্গের লোকদের, আর উল্টে দেওয়া জনপদগুলোর। এরা অতীতের মানুষ, যাদের পরিণতির খবর কুরআন নিজেই দিয়েছে। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না। কিবালাহু পাঠে ফেরাউনের কিবতী আর সৈন্যদের যে কথা, তা তার নিজের যুগের অনুসারীদের নিয়ে। আজকের কিবতী বা মিসরের মানুষকে তার দলের লোক ভাবার অধিকার এটি কাউকে দেয় না। আজকের কোনো জাতি, পরিবার বা জায়গাকে উল্টে দেওয়া জনপদের উত্তরসূরি বলারও না। আজ কোথাও দুর্যোগ এলে তাকে সেখানকার মানুষের শাস্তি বলারও না।"
          },
          {
            "en": "The judgment the verse reports is Allah's, about those He named, and the reason 69:10 gives is one every reader can measure himself against: they heard their Lord's messenger and disobeyed. Two verses on, 69:12 speaks of an ear that retains. Qatada, as Ibn Kathir reports him, describes it as an ear to which Allah gives understanding, so that it benefits from what it hears of Allah's Book. That ear, rather than a finger pointed at others, is what this list asks for.",
            "bn": "আয়াতে যে ফয়সালার খবর, তা আল্লাহর, তাঁর নিজের নাম নেওয়া লোকদের নিয়ে। আর ৬৯:১০ আয়াত যে কারণ দেখায়, তা দিয়ে প্রত্যেক পাঠক নিজেকে মেপে দেখতে পারেন: তারা রবের রসূলের কথা শুনেছিল, তবু নাফরমানি করেছিল। দুই আয়াত পরে ৬৯:১২ বলে ধরে রাখা কানের কথা। ইবন কাসীরের বর্ণনায় কাতাদা বলেন, এ সেই কান, যাকে আল্লাহ বোধ দিয়েছেন, ফলে আল্লাহর কিতাব থেকে যা শোনে, তা থেকে সে উপকার নেয়। অন্যের দিকে তোলা আঙুল নয়, এমন একটি কানই এ তালিকা চায়।"
          },
          {
            "en": "Heard that way, the verse is less about who was destroyed than about what each arrived with. As-Sa'di's phrase, all of them came with the transgressing deed, leaves a question for the reader's own life: what am I bringing with me, and which instruction of the Messenger ﷺ have I heard and set aside? Unlike theirs, that answer can still be changed, while the reminder is still being recited and heard.",
            "bn": "এভাবে শুনলে আয়াতের মূল কথা কে ধ্বংস হয়েছিল তা নয়, বরং কে কী নিয়ে হাজির হয়েছিল। সা'দীর বাক্য, তারা সবাই এসেছিল সীমালঙ্ঘনের কাজটি নিয়ে, পাঠকের নিজের জীবনের সামনে একটি প্রশ্ন রেখে যায়। আমি সঙ্গে কী নিয়ে চলেছি? রসূল ﷺ-এর কোন নির্দেশ শুনেও আমি সরিয়ে রেখেছি? ওদের উত্তর আর বদলানোর নয়। আমার উত্তর এখনো বদলানো যায়, যতক্ষণ এ উপদেশ তিলাওয়াত হচ্ছে, কানে আসছে।"
          }
        ]
      }
    ]
  },
  "69:11": {
    "sections": [
      {
        "h": {
          "en": "From the Seized to the Carried",
          "bn": "পাকড়াও থেকে উদ্ধারের দিকে"
        },
        "p": [
          {
            "en": "Inna lamma tagha al-ma'u hamalnakum fi al-jariya: indeed, when the water passed its bound, We carried you in the running ship. Seven Arabic words close a list. From 69:4 the surah has named peoples who denied the Striking Calamity: Thamud, 'Ad, then Pharaoh, those before him and the overturned towns, who in 69:10 disobeyed the messenger of their Lord and were seized with a seizure exceeding in severity. The flood in the time of Nuh (AS) comes next in that line, but it is told from the other side.",
            "bn": "ইন্না লাম্মা তাগাল মাউ হামালনাকুম ফিল জারিয়াহ: পানি যখন সীমা ছাড়িয়ে গেল, তখন আমি তোমাদের চলন্ত নৌযানে তুলে নিলাম। সাতটি আরবি শব্দে একটি তালিকা শেষ হয়। ৬৯:৪ থেকে সূরাটি একে একে সেই জাতিগুলোর নাম বলে আসছে, যারা মহাপ্রলয়কে অস্বীকার করেছিল: সামূদ, ‘আদ, তারপর ফেরাউন, তার আগের লোকেরা আর উল্টে দেওয়া জনপদগুলো। ৬৯:১০ বলছে, তারা নিজেদের রবের রসূলের নাফরমানি করেছিল, আর তিনি তাদের পাকড়াও করলেন অত্যন্ত কঠিন পাকড়াওয়ে। নূহ (আঃ)-এর যুগের প্লাবন এ ধারায় পরের ঘটনা। কিন্তু তা বলা হচ্ছে উল্টো দিক থেকে।"
          },
          {
            "en": "The verse does not describe the drowning. It describes the rescue, and it speaks to the listener in the second person: We carried you. Al-Qurtubi names the purpose of the passage. The stories of these nations, and the punishment that came upon them, are meant to deter this Ummah from imitating them in disobeying the Messenger; then Allah reminded them of His favour by making them the offspring of those saved from drowning. What follows, the reminder and the retaining ear of 69:12, is left to its own study, as is the Horn of 69:13.",
            "bn": "আয়াতটি ডুবে যাওয়ার ছবি আঁকে না। আঁকে উদ্ধারের ছবি, আর কথা বলে সরাসরি শ্রোতার সঙ্গে: আমি তোমাদের তুলে নিলাম। কুরতুবী গোটা অংশের উদ্দেশ্য বলে দেন। এসব জাতির কাহিনি আর তাদের উপর নেমে আসা শাস্তির বর্ণনা এসেছে এ উম্মাহকে সাবধান করতে, যেন রসূলের নাফরমানিতে তারা ওদের পথ না ধরে। তারপর আল্লাহ অনুগ্রহের কথা মনে করিয়ে দিলেন: ডুবে মরা থেকে যারা বেঁচেছিল, তোমরা তাদেরই সন্তান। এর পরের কথা, ৬৯:১২ আয়াতের স্মারক আর সংরক্ষণকারী কান, নিজের আলোচনার জন্য রইল। ৬৯:১৩ আয়াতের সিঙ্গার কথাও তাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Water Past Its Known Limit",
          "bn": "চেনা সীমা ছাড়ানো পানি"
        },
        "p": [
          {
            "en": "Tagha is said of anything that passes its proper limit, and here its subject is water. At-Tabari's own gloss is careful: when the water became much and passed the limit known to be its own, and that was the time of the flood. He then gives the early glosses with their chains. Ibn 'Abbas (RA), by two routes, says simply that it became much; one route adds, in the nights when Allah drowned the people of Nuh. Mujahid's word differs by transmitter: in one route it rose high, in the other it appeared.",
            "bn": "তাগা বলা হয় এমন কিছুর বেলায়, যা নিজের সীমা পেরিয়ে যায়। এখানে সেই কাজটা পানির। তাবারীর নিজের ব্যাখ্যা মাপা: পানি বেড়ে গেল আর তার চেনা সীমা ছাড়িয়ে গেল, আর সেটা ছিল প্লাবনের সময়। তারপর তিনি সনদসহ প্রথম যুগের ব্যাখ্যাগুলো আনেন। ইবন আব্বাস (রাঃ) থেকে দুটি সূত্রে আসে শুধু এটুকু: পানি বেড়ে গেল। একটি সূত্র যোগ করে, সেই রাতগুলোতে, যখন আল্লাহ নূহের জাতিকে ডুবিয়ে দিলেন। মুজাহিদের শব্দ বর্ণনাকারী ভেদে আলাদা। এক সূত্রে, পানি উঁচু হয়ে উঠল। আরেক সূত্রে, পানি উপরে ভেসে উঠল।"
          },
          {
            "en": "Ad-Dahhak joins two senses: it became much and it rose. Al-Qurtubi opens with rose and climbed high. Al-Baghawi's gloss is the strongest: it was insolent and passed its bound until it climbed over everything and rose above it, meaning the time of Nuh (AS). Al-Muyassar says it passed its bound until it climbed and rose over everything. As-Sa'di places it on the face of the earth, where it climbed over the high places. Ibn Kathir adds what the others leave unsaid: it passed the limit by Allah's leave, and rose over all that exists.",
            "bn": "দাহহাক দুটি অর্থ একসঙ্গে বলেন: পানি বেড়ে গেল আর উঁচু হলো। কুরতুবী শুরু করেন এ কথায়: উঠে গেল, উঁচুতে চড়ল। বাগাভীর ব্যাখ্যা সবচেয়ে জোরালো। পানি অবাধ্য হলো, নিজের সীমা ছাড়াল, শেষে সবকিছুর উপর চড়ে বসল আর তার উপরে উঠে গেল। এ কথা নূহ (আঃ)-এর যুগের। মুয়াসসার বলে, পানি সীমা ছাড়িয়ে সবকিছুর উপরে উঠে গেল। সা'দী পানিকে রাখেন পৃথিবীর বুকে, যেখানে তা উঁচু জায়গাগুলোও ছাপিয়ে গেল। অন্যরা যা মুখে আনেননি, ইবন কাসীর তা যোগ করেন: সীমা ছাড়ানো ঘটেছিল আল্লাহর অনুমতিতে, আর পানি উঠে গিয়েছিল যা কিছু আছে সবকিছুর উপরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fifteen Cubits, Passed On",
          "bn": "পনেরো হাত, শোনা কথা"
        },
        "p": [
          {
            "en": "One measure appears in the reports, and it should be carried with the hedges it came with. At-Tabari, after his own gloss, adds: and it has been said that it rose above everything by fifteen cubits. He does not say it in his own voice; he introduces it with qila, it has been said, and then names who said it. The source is Qatada, by two chains. In the first, Qatada says: it has reached us that it overflowed above everything by fifteen cubits.",
            "bn": "বর্ণনাগুলোতে একটি মাপ আসে, আর তা বহন করতে হবে যেসব সাবধানী শব্দসহ এসেছে সেগুলো সমেত। তাবারী নিজের ব্যাখ্যার পর যোগ করেন: বলা হয়েছে, পানি সবকিছুর উপরে পনেরো হাত উঠে গিয়েছিল। কথাটা তিনি নিজের মুখে বলেন না। শুরু করেন কীলা দিয়ে, অর্থাৎ বলা হয়েছে, তারপর জানান কে বলেছেন। সূত্র কাতাদা, দুটি সনদে। প্রথমটিতে কাতাদা বলেন: আমাদের কাছে খবর পৌঁছেছে যে পানি সবকিছু ছাপিয়ে পনেরো হাত উপরে উঠেছিল।"
          },
          {
            "en": "In the second, Qatada says: that was the time of Nuh; the water overflowed everything by fifteen cubits. Al-Qurtubi gives Qatada's saying without the hedge: it rose over everything by fifteen cubits. Since Qatada's own first wording is balaghana, it reached us, the figure is a report he received and not something he saw, and it is reported here the same way. This article adds nothing about the depth, reach or geology of the flood beyond what these texts themselves say.",
            "bn": "দ্বিতীয় সনদে কাতাদা বলেন: সেটা ছিল নূহের যুগ, পানি সবকিছুর উপরে পনেরো হাত উঠে গিয়েছিল। কুরতুবী কাতাদার কথাটা আনেন সাবধানী শব্দ ছাড়াই: পানি সবকিছুর উপরে পনেরো হাত বেড়ে গিয়েছিল। তবে কাতাদার নিজের প্রথম শব্দই বালাগানা, আমাদের কাছে পৌঁছেছে। তাই সংখ্যাটা তাঁর শোনা খবর, নিজের চোখে দেখা কিছু নয়। এখানেও একে সেভাবেই রাখা হলো। প্লাবনের গভীরতা, বিস্তার বা ভূতত্ত্ব নিয়ে এ লেখা এই উৎসগুলোর বাইরে কিছুই যোগ করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Keepers Who Could Not Hold It",
          "bn": "রক্ষীরা যা ধরে রাখতে পারেননি"
        },
        "p": [
          {
            "en": "A second set of reports explains tagha through a picture of angels set over the rain. At-Tabari carries one from Sa'id ibn Jubayr: no drop came down from the sky except with the knowledge of the keepers, except where the water passed its bound; for it was angry with the anger of Allah, overpowered the keepers, and there came out what they did not know. The overflowing, in this report, is a breaking past the hands that ordinarily measure every drop.",
            "bn": "আরেক দল বর্ণনা তাগা শব্দের ব্যাখ্যা দেয় বৃষ্টির উপর নিযুক্ত ফেরেশতাদের ছবি দিয়ে। তাবারী সাঈদ ইবন জুবাইর থেকে একটি আনেন। আকাশ থেকে একটি ফোঁটাও নামেনি রক্ষীদের অজান্তে, শুধু সেই সময়টুকু ছাড়া, যখন পানি সীমা ছাড়াল। কারণ তখন আল্লাহর ক্রোধের সঙ্গে পানিও ক্রুদ্ধ হয়েছিল। রক্ষীদের ছাপিয়ে গেল, আর এত বেরিয়ে এল যে তার পরিমাণ তারা জানতেই পারল না। এ বর্ণনায় সীমা ছাড়ানো মানে সেই হাতগুলোকে পেরিয়ে যাওয়া, যারা সাধারণত প্রতিটি ফোঁটা মেপে দেয়।"
          },
          {
            "en": "Ibn Kathir relays one from 'Ali ibn Abi Talib (RA), through Ibn Jarir, by a chain that runs from Abu Sinan through more than one unnamed narrator to 'Ali: not a drop of water came down except by measure on the hands of an angel; on the day of Nuh the water was given leave without the keepers, overpowered them and came out. The same report then turns to the wind of 'Ad, which defied its keepers. Ibn Kathir gives it no grading.",
            "bn": "ইবন কাসীর ইবন জারীরের মাধ্যমে আলী ইবন আবী তালিব (রাঃ) থেকে একটি বর্ণনা আনেন। এর সনদ আবূ সিনান থেকে নাম-না-জানা একাধিক বর্ণনাকারী হয়ে আলী (রাঃ) পর্যন্ত গেছে। বর্ণনাটি বলে, পানির একটি ফোঁটাও নামেনি কোনো ফেরেশতার হাতে মাপ না হয়ে। নূহের দিনে পানিকে রক্ষীদের ছাড়াই বেরোনোর অনুমতি দেওয়া হলো। পানি তাদের ছাপিয়ে বেরিয়ে এল। তারপর একই বর্ণনা ‘আদের বাতাসের দিকে যায়, যা নিজের রক্ষীদের অবাধ্য হয়েছিল। ইবন কাসীর এর কোনো মান নির্ধারণ করেননি।"
          },
          {
            "en": "Al-Qurtubi gives the 'Ali report without a chain and in a shorter form: the water overflowed its keepers among the angels, in anger for its Lord, and they were not able to hold it back. He gives Ibn 'Abbas (RA) in the same sense: in the time of Nuh the water overflowed its keepers and became too much for them, so they did not know how much had come out; and no drop of water comes down, before it or after, except by a known measure, other than that day.",
            "bn": "কুরতুবী আলী (রাঃ)-এর বর্ণনাটি আনেন সনদ ছাড়া, আরও ছোট আকারে। পানি নিজের রব্বের জন্য ক্রুদ্ধ হয়ে ফেরেশতা রক্ষীদের ছাপিয়ে গেল, আর তারা তা আটকে রাখতে পারলেন না। একই অর্থে তিনি ইবন আব্বাস (রাঃ)-এর কথাও আনেন। নূহের যুগে পানি রক্ষীদের ছাপিয়ে গেল, তাদের সামলানোর চেয়ে বেশি হয়ে গেল, ফলে কতটা বেরিয়েছে তারা জানতে পারলেন না। সেই দিনের আগে বা পরে পানির প্রতিটি ফোঁটা নামে নির্দিষ্ট মাপে। ব্যতিক্রম শুধু সেই দিন।"
          }
        ]
      },
      {
        "h": {
          "en": "Held as Reports Only",
          "bn": "শুধু বর্ণনা হিসেবেই রাখা"
        },
        "p": [
          {
            "en": "Al-Qurtubi adds one sentence about these reports: this has already passed, as marfu', at the start of the surah, that is, as carried up to the Prophet ﷺ. That remark is mentioned here and nothing is built on it. No source fetched for this verse grades the report, al-Qurtubi gives it here without a chain, and the study of 69:5 and 69:6 already weighs whose words it is. Here the reports stand as what Sa'id ibn Jubayr, 'Ali (RA) and Ibn 'Abbas (RA) are relayed as saying, and no more.",
            "bn": "এসব বর্ণনা নিয়ে কুরতুবী একটি বাক্য যোগ করেন: সূরার শুরুতে এটি মারফূ হিসেবে, অর্থাৎ নবী ﷺ পর্যন্ত পৌঁছানো বর্ণনা হিসেবে, আগেই এসেছে। মন্তব্যটির উল্লেখ এখানে শুধু এটুকুই, এর উপর কিছু দাঁড় করানো হচ্ছে না। এ আয়াতের জন্য সংগৃহীত কোনো উৎস বর্ণনাটির মান বলে না। কুরতুবী নিজেও এখানে সনদ দেননি। আর কথাটা কার, সে প্রশ্ন ৬৯:৫ ও ৬৯:৬ আয়াতের আলোচনায় ইতিমধ্যে ওজন করা হয়েছে। এখানে বর্ণনাগুলো শুধু সাঈদ ইবন জুবাইর, আলী (রাঃ) ও ইবন আব্বাস (রাঃ)-এর নামে যা বর্ণিত হয়েছে, তা-ই।"
          },
          {
            "en": "The wind half of the report belongs to 'Ad and was treated in that study under the word 'atiya, so it is not retold. No commentary consulted on this verse attaches a sound hadith to it, and none gives an occasion of revelation. What the reports offer, taken as reports, is an image the verse does not need but does not contradict: rain is ordinarily sent down by measure, and on that day the measure was set aside by the leave of the One who sets it.",
            "bn": "বর্ণনার বাতাসের অংশটা ‘আদের, আর তা ওই আলোচনায় ‘আতিয়া শব্দের নিচে এসেছে। তাই এখানে আবার বলা হলো না। এ আয়াতের জন্য দেখা কোনো তাফসীর এর সঙ্গে কোনো সহীহ হাদীস জুড়ে দেয়নি। শানে নুযূলও কেউ উল্লেখ করেনি। বর্ণনা হিসেবে ধরলে এগুলো একটা ছবি দেয়, যা আয়াতের দরকার নেই, তবে আয়াতের বিপরীতও নয়। বৃষ্টি সাধারণত নামে মাপমতো। আর সেই দিন মাপটা তুলে নেওয়া হয়েছিল তাঁরই অনুমতিতে, যিনি মাপ ঠিক করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Carried Before Being Born",
          "bn": "জন্মের আগেই নৌকায়"
        },
        "p": [
          {
            "en": "Hamalnakum: We carried you. Those who first heard this verse were not on the ship. At-Tabari faces this directly. Allah addressed those among whom the Qur'an came down, although it was their ancestors, Nuh and his sons, who were carried, because those addressed were the offspring of those carried in the ship; so the carrying of the forefathers was a carrying of their descendants. He adds that he has explained parallels of this in many places in his book.",
            "bn": "হামালনাকুম: আমি তোমাদের তুলে নিলাম। যারা প্রথম এ আয়াত শুনেছিল, তারা তো নৌকায় ছিল না। তাবারী প্রশ্নটার মুখোমুখি হন। আল্লাহ কথা বলেছেন তাদের সঙ্গে, যাদের মাঝে কুরআন নাযিল হয়েছিল। অথচ নৌকায় তোলা হয়েছিল তাদের পূর্বপুরুষদের, নূহ ও তাঁর ছেলেদের। কারণ যাদের সম্বোধন করা হলো, তারা নৌকায় তোলা মানুষদেরই সন্তান। তাই পূর্বপুরুষদের তুলে নেওয়া মানে তাদের বংশধরদেরও তুলে নেওয়া। তিনি জানান, এমন নজিরের ব্যাখ্যা তাঁর কিতাবের বহু জায়গায় আগেই দিয়েছেন।"
          },
          {
            "en": "The others say the same in fewer words. Al-Baghawi and al-Qurtubi: We carried your fathers while you were in their loins. As-Sa'di: in the loins of their fathers and mothers whom Allah saved. Al-Muyassar: We carried your origins with Nuh in the ship. The Qur'an uses a related turn in 36:41, which Ibn Kathir's English abridgement cites under this passage: and a sign for them is that We carried their offspring in the laden ship.",
            "bn": "অন্যরাও একই কথা বলেন, আরও কম শব্দে। বাগাভী ও কুরতুবী: আমি তোমাদের পিতাদের তুলে নিয়েছিলাম, তখন তোমরা ছিলে তাদের ঔরসে। সা'দী: তাদের সেই পিতা-মাতার ঔরসে, যাঁদের আল্লাহ রক্ষা করেছিলেন। মুয়াসসার: আমি নূহের সঙ্গে নৌকায় তোমাদের মূলকে তুলে নিয়েছিলাম। ৩৬:৪১ আয়াতে কুরআন কাছাকাছি একটি ভঙ্গি ব্যবহার করে, আর ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এ অংশে সেটি উদ্ধৃত করে: তাদের জন্য একটি নিদর্শন এই যে, আমি তাদের বংশধরদের ভরা নৌযানে তুলে নিয়েছিলাম।"
          },
          {
            "en": "From this Ibn Kathir and al-Qurtubi draw a wider statement. Ibn Kathir: the flood covered the people of the earth except those with Nuh in the ship, so all people are from the line and the offspring of Nuh. Al-Qurtubi: those carried were Nuh and his children, and everyone on the face of the earth is of their descendants. These are reported as their statements; this article settles nothing further about lineages, peoples or the extent of the flood.",
            "bn": "এখান থেকে ইবন কাসীর ও কুরতুবী আরও বড় একটি কথা বলেন। ইবন কাসীর: নূহের সঙ্গে যারা নৌকায় ছিল তারা ছাড়া পৃথিবীর সব মানুষকে প্লাবন ঢেকে ফেলেছিল। তাই সব মানুষই নূহের বংশ ও সন্তানদের থেকে। কুরতুবী: নৌকায় তোলা হয়েছিল নূহ ও তাঁর সন্তানদের, আর পৃথিবীর বুকে যারা আছে, সবাই তাদেরই বংশধর। কথা দুটো তাঁদের নামেই রাখা হলো। বংশধারা, জাতি বা প্লাবনের বিস্তার নিয়ে এ লেখা এর বেশি কিছু মীমাংসা করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The One That Runs",
          "bn": "যে নৌযান ছুটে চলে"
        },
        "p": [
          {
            "en": "Al-jariya is a feminine participle, the one that runs, and the noun it describes is left unsaid. At-Tabari supplies it: the ship that runs in the water. Ibn 'Abbas (RA), in his report: al-jariya is the ship. Ibn Zayd makes it particular: the ship of Nuh in which you were carried. Al-Baghawi and al-Muyassar repeat the ship that runs in the water, and Ibn Kathir the ship that runs on the face of the water. Al-Qurtubi alone writes it as a plural, the running ships.",
            "bn": "আল-জারিয়া শব্দটি স্ত্রীলিঙ্গ কর্তৃবাচক বিশেষণ, মানে যে ছুটে চলে। কোন জিনিস ছুটে চলে, সে নামটা উহ্য। তাবারী তা পূরণ করেন: পানির উপর দিয়ে চলা নৌকা। ইবন আব্বাস (রাঃ)-এর বর্ণনায়: আল-জারিয়া মানে নৌকা। ইবন যায়দ নির্দিষ্ট করে বলেন: নূহের নৌকা, যাতে তোমাদের তোলা হয়েছিল। বাগাভী ও মুয়াসসারও বলেন, পানিতে চলা নৌকা। ইবন কাসীর বলেন, পানির বুকে চলা নৌকা। একমাত্র কুরতুবী শব্দটি বহুবচনে লেখেন: চলমান নৌযানগুলো।"
          },
          {
            "en": "The tone of the verse is a favour recalled, and three commentators name it so. Ibn Kathir says Allah said it reminding people of His favour, mumtannan. As-Sa'di: Allah reminded the creatures who came after them of His favour, imtanna, in carrying them in the ship. Al-Qurtubi, as above: He reminded them of His favour by making them the offspring of those who were saved. The verse that ends a list of destroyed peoples is, for its listener, a reminder of having been spared.",
            "bn": "আয়াতের সুর হলো অনুগ্রহ মনে করিয়ে দেওয়া, আর তিনজন তাফসীরকার তা নাম ধরেই বলেন। ইবন কাসীর বলেন, মানুষকে নিজের অনুগ্রহের কথা মনে করিয়ে দিয়ে আল্লাহ এ কথা বলেছেন, শব্দটি মুমতান্নান। সা'দী: পরে যারা পৃথিবীতে এল, তাদের আল্লাহ অনুগ্রহ মনে করিয়ে দিলেন যে তিনি তাদের নৌকায় তুলে নিয়েছিলেন, শব্দটি ইমতান্না। কুরতুবীর কথা আগেই এসেছে: রক্ষা পাওয়াদের সন্তান বানিয়ে তিনি অনুগ্রহ করেছেন। ধ্বংস হওয়া জাতিগুলোর তালিকা যে আয়াতে শেষ হয়, শ্রোতার কাছে সেটিই হয়ে ওঠে বেঁচে যাওয়ার স্মারক।"
          },
          {
            "en": "Ibn Kathir's English abridgement carries the thought into 69:12. He reads the it of the reminder as the kind, ships in general, kept in the earth for people to ride, and cites 43:12 and 43:13, where Allah made for you ships and cattle that you ride, so that you remember your Lord's favour once settled on them. He records Qatada's view that the ship itself remained until the first of this Ummah saw it, and calls the general reading the more apparent. That difference belongs to the study of 69:12.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ চিন্তাটা ৬৯:১২ পর্যন্ত টেনে নেয়। সেখানে স্মারক বলতে যা বোঝানো হয়েছে, তিনি তাকে পড়েন জাত হিসেবে, অর্থাৎ সাধারণভাবে নৌযান, যা মানুষের চড়ার জন্য পৃথিবীতে রেখে দেওয়া হয়েছে। প্রমাণ হিসেবে আনেন ৪৩:১২ ও ৪৩:১৩: আল্লাহ তোমাদের জন্য নৌযান ও চতুষ্পদ জন্তু বানিয়েছেন, যাতে চড়ে বসে তোমরা রবের অনুগ্রহ স্মরণ করো। কাতাদার মতও তিনি উল্লেখ করেন: নৌকাটি নিজেই টিকে ছিল, শেষে এ উম্মাহর প্রথম প্রজন্ম তা দেখেছে। তবে সাধারণ অর্থটিকেই তিনি বেশি স্পষ্ট বলেন। এ মতভেদের জায়গা ৬৯:১২ আয়াতের আলোচনা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer Answered, a People Drowned",
          "bn": "কবুল হওয়া দোয়া, ডুবে যাওয়া জাতি"
        },
        "p": [
          {
            "en": "Ibn Kathir gives the cause in one sentence: that was because of the supplication of Nuh (AS) against his people when they denied him, opposed him and worshipped other than Allah, so Allah answered him and the flood covered the people of the earth, except those who were with Nuh in the ship. As-Sa'di places them in the line of peoples just named: among those were the people of Nuh, whom Allah drowned in the sea. The verse itself names no cause; it names the rescue.",
            "bn": "ইবন কাসীর কারণটা এক বাক্যে বলেন। নূহ (আঃ)-এর জাতি তাঁকে মিথ্যা বলল, তাঁর বিরোধিতা করল আর আল্লাহকে ছেড়ে অন্যের ইবাদত করল। তখন তিনি তাদের বিরুদ্ধে দোয়া করলেন, আল্লাহ তা কবুল করলেন, আর নৌকায় নূহের সঙ্গে যারা ছিল তারা ছাড়া পৃথিবীর সব মানুষকে প্লাবন ঢেকে ফেলল। সা'দী তাদের রাখেন এইমাত্র বলা জাতিগুলোর সারিতে: তাদেরই একটি নূহের জাতি, যাদের আল্লাহ সাগরে ডুবিয়ে দিয়েছিলেন। আয়াত নিজে কোনো কারণ বলে না। বলে শুধু উদ্ধারের কথা।"
          },
          {
            "en": "This needs saying plainly. The verse describes what it describes: a people of the distant past, the people of Nuh, drowned after denying their messenger, and a few carried to safety. It licenses nothing against any living person or community. It gives no one standing to name a family, nation or faith of today as heirs of the drowned, to call a flood that strikes people now a punishment upon them, or to treat descent from the saved as a rank, since on the commentators' own reading every reader shares it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি শুধু তা-ই বলে, যা সে বলে: বহু আগের এক জাতি, নূহের জাতি, নিজেদের রসূলকে অস্বীকার করার পর ডুবে গিয়েছিল, আর অল্প কজনকে নিরাপদে তুলে নেওয়া হয়েছিল। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। আজকের কোনো পরিবার, জাতি বা ধর্মকে ডুবে যাওয়াদের উত্তরসূরি বলে দাগানোর অধিকার কাউকে দেয় না। আজ কোথাও বন্যা হলে তাকে সেখানকার মানুষের উপর শাস্তি বলার অধিকারও দেয় না। রক্ষা পাওয়াদের বংশধর হওয়াকে মর্যাদার সিঁড়ি বানানোরও সুযোগ নেই। তাফসীরকারদের নিজেদের কথামতোই তো প্রত্যেক পাঠক সেই বংশের।"
          },
          {
            "en": "What is left for the reader is the angle the verse chose. It could have dwelt on the drowned; it spoke instead to the children of the carried. Al-Muyassar, reading on into 69:12, calls the event, with the rescue of the believers and the drowning of the disbelievers, a lesson and an admonition for every ear able to keep it. A reader carried before birth, through no deed of his own, has been handed a favour first and a warning beside it, and is asked to remember both.",
            "bn": "পাঠকের জন্য যা থাকে, তা আয়াতের বেছে নেওয়া দৃষ্টিকোণ। ডুবে যাওয়াদের কথা বলতে পারত। বলেছে বরং নৌকায় তোলা মানুষদের সন্তানদের সঙ্গে। মুয়াসসার ৬৯:১২ পর্যন্ত পড়ে ঘটনাটিকে বলে শিক্ষা আর উপদেশ: মুমিনদের রক্ষা আর কাফিরদের ডুবে যাওয়া, যা ধরে রাখতে পারে এমন প্রতিটি কানের জন্য। যে পাঠককে জন্মের আগেই, নিজের কোনো আমল ছাড়াই, তুলে নেওয়া হয়েছে, তার হাতে আগে এসেছে অনুগ্রহ, পাশে এসেছে সতর্কবাণী। তার কাছে চাওয়া হচ্ছে দুটোই মনে রাখা।"
          }
        ]
      }
    ]
  },
  "69:12": {
    "sections": [
      {
        "h": {
          "en": "What the Carrying Was For",
          "bn": "কেন তুলে নেওয়া হলো"
        },
        "p": [
          {
            "en": "Li-naj'alaha lakum tadhkiratan wa-ta'iyaha udhunun wa'iya: that We might make it for you a reminder, and that a conscious ear would be conscious of it. The sentence began in 69:11, where the water passed its bound and Allah carried people in the running ship; the reflection there stays with the rescue. These six Arabic words give its purpose, and the purpose has two parts. One is offered to a whole audience: for you. The other rests on a single ear.",
            "bn": "লিনাজআলাহা লাকুম তাযকিরাতান ওয়া তাইয়াহা উযুনুন ওয়াইয়াহ: যেন আমি একে তোমাদের জন্য স্মারক বানাই, আর ধরে রাখার মতো কান যেন তা ধরে রাখে। বাক্যটি শুরু হয়েছিল ৬৯:১১ আয়াতে। পানি সেখানে সীমা ছাড়িয়ে গেল, আর আল্লাহ মানুষকে চলন্ত নৌযানে তুলে নিলেন। সেই উদ্ধারের কথা আছে ওই আয়াতের প্রবন্ধে। এখানে আরবি ছয়টি শব্দে বলা হচ্ছে তার উদ্দেশ্য। উদ্দেশ্যের দুটি অংশ। একটি সব শ্রোতার জন্য: তোমাদের জন্য। অন্যটির ভার একটিমাত্র কানের উপর।"
          },
          {
            "en": "Both halves turn on a small it, the -ha at the end of naj'alaha and again at the end of ta'iyaha. Something is made a reminder, and an ear is to keep it. The verse does not say what that something is. The commentaries read here answer in three ways: the very ship of Nuh (AS), ships as a kind, or what Allah did that day. The reflection on 54:15 meets a similar it after the same flood. Here the second half of the verse enters the argument, and the question takes a different shape.",
            "bn": "দুই অংশেই আছে ছোট্ট একটি 'হা', মানে 'একে'। নাজআলাহা শব্দের শেষে একবার, তাইয়াহা শব্দের শেষে আরেকবার। কোনো একটা কিছুকে স্মারক বানানো হলো, আর কান তা ধরে রাখবে। সেটা কী, আয়াত তা বলে না। এখানে দেখা তাফসীরগুলোতে জবাব তিনটি: নূহ (আঃ)-এর সেই নৌকাটি, জাত হিসেবে সব নৌযান, অথবা সেদিন আল্লাহ যা করেছিলেন সেই ঘটনা। একই প্লাবনের পরে ৫৪:১৫ আয়াতেও এমন একটি 'হা' আছে, তার আলোচনা সেখানকার প্রবন্ধে। তবে এখানে আয়াতের দ্বিতীয় অংশও যুক্তিতে যোগ দেয়, তাই প্রশ্নটার চেহারা বদলে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Timbers, a Kind, a Deed",
          "bn": "কাঠের তক্তা, জাত, না ঘটনা"
        },
        "p": [
          {
            "en": "Qatada takes it as the ship itself. In at-Tabari's report from him, Allah kept it as a reminder, a lesson and a sign, until the first people of this Ummah looked at it, and how many a ship after Nuh's has turned to ash. Al-Qurtubi opens with the same view under Qatada's name and adds a line from Ibn Jurayj: its planks were on al-Judi. The meaning, he says, is that those timbers were left so that you would remember what befell the people of Nuh, and how Allah saved your fathers. These are the early commentators' own statements, not a claim about anything to be found today.",
            "bn": "কাতাদার মতে এটি সেই নৌকা নিজেই। তাবারী তাঁর কথা বর্ণনা করেন: আল্লাহ নৌকাটিকে স্মারক, শিক্ষা আর নিদর্শন হিসেবে টিকিয়ে রাখলেন, শেষে এই উম্মতের প্রথম দিকের মানুষেরা তা দেখল। অথচ নূহের নৌকার পরে কত নৌকা ছাই হয়ে গেছে। কুরতুবী কাতাদার নামে এই মত দিয়েই শুরু করেন, সঙ্গে আনেন ইবন জুরাইজের একটি কথা: এর তক্তাগুলো ছিল জুদীর উপর। তাঁর কথায় অর্থটা এই: ওই কাঠগুলো তোমাদের জন্য রেখে দেওয়া হলো, যাতে তোমরা মনে রাখো নূহের জাতির কী হয়েছিল, আর আল্লাহ তোমাদের পূর্বপুরুষদের কীভাবে বাঁচিয়েছিলেন। এগুলো প্রথম যুগের মুফাসসিরদের নিজেদের কথা, আজ কোথাও কিছু খুঁজে পাওয়া যাবে এমন দাবি নয়।"
          },
          {
            "en": "Ibn Kathir reads the kind. Allah left you vessels of the same sort, to ride over the currents of the seas; he sets 43:12 and 43:13 beside this, then 36:41 and 36:42, records Qatada's view, and calls the first reading more apparent. As-Sa'di also says the kind is meant, and explains how it reminds. A ship brings to mind the first ship that was made, what its story was, and how Allah saved on it those who believed in Him and followed His messenger. His reason is one short line: the kind of a thing reminds one of its origin.",
            "bn": "ইবন কাসীর পড়েন জাত হিসেবে। সমুদ্রের স্রোতে চড়ে বেড়ানোর জন্য আল্লাহ তোমাদের কাছে একই জাতের নৌযান রেখে দিয়েছেন। পাশে তিনি রাখেন ৪৩:১২ ও ৪৩:১৩, তারপর ৩৬:৪১ ও ৩৬:৪২। কাতাদার মতও উল্লেখ করেন, তবে প্রথম পাঠটিকেই বলেন বেশি স্পষ্ট। সা'দীও বলেন, উদ্দেশ্য হলো জাত। কীভাবে তা স্মরণ করায়, সেটাও তিনি বুঝিয়ে দেন। নৌযান দেখলে মনে পড়ে প্রথম বানানো নৌকাটির কথা, তার কাহিনি, আর যারা আল্লাহর উপর ঈমান এনে তাঁর রাসূলকে মেনেছিল তাদের তিনি কীভাবে তাতে বাঁচিয়েছিলেন। তাঁর যুক্তি ছোট্ট এক লাইনের: কোনো জিনিসের জাত তার মূলকে মনে করিয়ে দেয়।"
          },
          {
            "en": "Al-Baghawi gives only the third reading: that We might make that deed which We did, the drowning of Nuh's people and the rescue of those We carried with him, a lesson and an admonition for you. Al-Muyassar is close to this, naming the event in which the believers were saved and the disbelievers drowned. Al-Qurtubi records this view too, in second place, under the words it is said. So the reminder may be old timber, any boat on the water, or something Allah did. The commentators differ, and this article takes no side.",
            "bn": "বাগাভী দেন শুধু তৃতীয় পাঠটি: আমি যে কাজটি করেছি, অর্থাৎ নূহের জাতিকে ডুবিয়ে দেওয়া আর তাঁর সঙ্গে যাদের তুলে নিয়েছি তাদের বাঁচানো, তাকে যেন তোমাদের জন্য শিক্ষা আর উপদেশ বানাই। মুয়াসসারের কথাও এর কাছাকাছি: সেই ঘটনা, যাতে মুমিনরা রক্ষা পেল আর কাফিররা ডুবে গেল। কুরতুবীও মতটি উল্লেখ করেন, তবে দ্বিতীয় স্থানে, 'বলা হয়' কথাটি দিয়ে। তাহলে স্মারক হতে পারে পুরোনো কাঠ, পানিতে ভাসা যেকোনো নৌকা, কিংবা আল্লাহর করা একটি কাজ। তাফসীরকারদের মত এখানে আলাদা, এ প্রবন্ধ কোনো পক্ষ নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Clause, Two Arguments",
          "bn": "এক বাক্যাংশ, দুই যুক্তি"
        },
        "p": [
          {
            "en": "What stands out is that the second half of the verse is called as a witness for two different readings. In al-Qurtubi, the view that the deed is meant comes with its proof: for this reason Allah said that a retaining ear would retain it, that is, an ear that keeps what has come from Allah would keep it and hear it. Then comes the objection to the other view, in four Arabic words: a ship is not described in this way.",
            "bn": "খেয়াল করার মতো ব্যাপার হলো, আয়াতের দ্বিতীয় অংশকে দুটি আলাদা পাঠের পক্ষেই সাক্ষী হিসেবে ডাকা হয়েছে। কুরতুবীর তাফসীরে 'ঘটনা' মতটি আসে নিজের দলিলসহ: এ কারণেই আল্লাহ বলেছেন, ধরে রাখার কান তা ধরে রাখবে। অর্থাৎ আল্লাহর কাছ থেকে যা এসেছে তা সংরক্ষণ করে এমন কান একে সংরক্ষণ করবে, শুনবে। এরপর আরবি চারটি শব্দে অন্য মতের উপর আপত্তি: নৌকার বেলায় এমন কথা বলা হয় না।"
          },
          {
            "en": "Ibn Kathir draws on the same clause and arrives elsewhere. Having called his reading, ships in general, the more apparent, he goes on: and for this reason He said that a retaining ear would retain it, meaning that it would understand this favour and remember it. For him what the ear holds is not wood but the kindness in being carried. The two explanations part over what it is, yet they agree on what is asked. Whatever was left behind, it does its work only when someone takes in what it means.",
            "bn": "একই অংশ ধরে ইবন কাসীর পৌঁছান অন্য জায়গায়। সাধারণভাবে সব নৌযান, এই পাঠকে বেশি স্পষ্ট বলার পর তিনি লেখেন: এ কারণেই আল্লাহ বলেছেন, ধরে রাখার কান তা ধরে রাখবে। মানে, কান এই নিয়ামত বুঝবে আর মনে রাখবে। তাঁর কাছে কান যা ধরে রাখে তা কাঠ নয়, নৌযানে বহন করার অনুগ্রহ। 'একে' বলতে কী বোঝায়, তা নিয়ে দুই ব্যাখ্যা আলাদা। কিন্তু শ্রোতার কাছে কী চাওয়া হচ্ছে, সেখানে দুটি মিলে যায়। পেছনে যা-ই রেখে দেওয়া হোক, তার অর্থ কেউ মনে না নিলে সে স্মরণ করানোর কাজটা করতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Kept Within, Kept in a Vessel",
          "bn": "মনে রাখা আর পাত্রে রাখা"
        },
        "p": [
          {
            "en": "The verb ta'iya and the describing word wa'iya share one root, and al-Qurtubi turns to az-Zajjaj to explain it. One says wa'aytu of a thing: I kept it within myself. It is said of knowledge, and of what someone has told you. One says aw'aytu of goods: I put them in the wi'a', the vessel. Az-Zajjaj draws the line this way: whatever you keep in something other than yourself takes the form with an added alif, and whatever you keep in yourself takes the form without it.",
            "bn": "তাইয়া ক্রিয়া আর ওয়াইয়াহ বিশেষণ এসেছে একই ধাতু থেকে। ধাতুটি বোঝাতে কুরতুবী আনেন যাজ্জাজের কথা। কোনো কিছু নিয়ে ওয়াআইতু বললে অর্থ হয়: আমি তা নিজের ভেতরে ধরে রাখলাম। জ্ঞানের বেলায় এ কথা বলা হয়, কারও বলা কথার বেলাতেও। আর মালপত্রের বেলায় বলা হয় আওআইতু: আমি তা বিআ, অর্থাৎ পাত্রের ভেতর রাখলাম। যাজ্জাজ দুটির সীমা টানেন এভাবে: নিজের বাইরে অন্য কিছুতে যা রাখা হয়, তার জন্য বাড়তি আলিফসহ রূপ। নিজের ভেতরে যা রাখা হয়, তার জন্য আলিফ ছাড়া রূপ।"
          },
          {
            "en": "The Qur'an uses this root in three other verses. In 12:76 it names the bags searched in the story of Yusuf (AS). In 70:18 it describes someone who collected wealth and hoarded it. In 84:23 Allah is most knowing of what people keep within themselves, and there too the verb is the one with the added alif, so az-Zajjaj's line should not be pressed onto every verse. None of the commentaries read here brings these passages to 69:12; they are set beside it only to compare the wording.",
            "bn": "কুরআনে এই ধাতু আছে আরও তিনটি আয়াতে। ১২:৭৬ আয়াতে ইউসুফ (আঃ)-এর কাহিনিতে তল্লাশি করা থলেগুলোর নাম এই ধাতুর শব্দে। ৭০:১৮ আয়াতে এমন একজনের কথা, যে সম্পদ জমিয়ে আগলে রেখেছে। ৮৪:২৩ আয়াতে আছে, মানুষ নিজেদের ভেতরে যা রাখে আল্লাহ তা সবচেয়ে ভালো জানেন। অথচ ক্রিয়াটি সেখানেও বাড়তি আলিফের রূপ থেকে। তাই যাজ্জাজের টানা সীমাটা সব আয়াতের উপর চাপানো ঠিক হবে না। এখানে দেখা কোনো তাফসীর ৬৯:১২ আয়াতের আলোচনায় এগুলো আনেনি, শব্দ মেলানোর জন্যই শুধু পাশে রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "What Makes an Ear Retain",
          "bn": "কোন কান ধরে রাখে"
        },
        "p": [
          {
            "en": "The early explanations of udhun wa'iya are short. From Ibn 'Abbas (RA) at-Tabari has two, by two routes: an ear that keeps, and an ear that hears. Ibn Kathir gives them together, keeping and hearing. Ad-Dahhak says: an ear heard it and retained it. Qatada's saying reaches at-Tabari in more than one wording. In one it is an ear that understood from Allah. In another it understood from Allah and benefited by what it heard of the Book of Allah. In a third it heard, and understood what it heard.",
            "bn": "উযুন ওয়াইয়াহ নিয়ে প্রথম যুগের ব্যাখ্যাগুলো ছোট ছোট। ইবন আব্বাস (রাঃ) থেকে তাবারী দুই সূত্রে দুটি কথা আনেন: সংরক্ষণকারী কান, আর শ্রবণকারী কান। ইবন কাসীর দুটোকে একসঙ্গে দেন, সংরক্ষণকারী ও শ্রবণকারী। যাহহাক বলেন: কোনো কান তা শুনল আর ধরে রাখল। কাতাদার কথাটি তাবারীর কাছে পৌঁছেছে একাধিক শব্দে। একটিতে আছে, এমন কান যা আল্লাহর কথা বুঝেছে। আরেকটিতে, আল্লাহর কথা বুঝেছে আর আল্লাহর কিতাব থেকে যা শুনেছে তা থেকে উপকার নিয়েছে। তৃতীয়টিতে, শুনেছে, আর যা শুনেছে তা বুঝেছে।"
          },
          {
            "en": "At-Tabari's own gloss gathers these up: a keeping ear, that understood from Allah what it heard. Ibn Kathir describes the person behind the ear, someone with sound hearing and a weighty mind. As-Sa'di speaks of people of understanding, who take it in and know what is intended by it. Opposite them he places, among others, those who turn away and the heedless, who do not benefit from the signs of Allah because they neither take in what comes from Him nor reflect on it.",
            "bn": "তাবারীর নিজের ব্যাখ্যায় এগুলো এক হয়ে আসে: সংরক্ষণকারী কান, যা শুনেছে তা আল্লাহর পক্ষ থেকে বুঝে নিয়েছে। ইবন কাসীর বলেন কানের মালিকের কথা, যার শ্রবণ সুস্থ আর বিবেচনা ভারী। সা'দী বলেন বুদ্ধিমান মানুষদের কথা, যারা বিষয়টা হৃদয়ঙ্গম করে আর এর উদ্দেশ্য চেনে। তাদের উল্টো দিকে তিনি যাদের রাখেন, তাদের মধ্যে আছে মুখ ফিরিয়ে নেওয়া আর গাফেল মানুষ। আল্লাহর নিদর্শন তাদের উপকারে আসে না, কারণ আল্লাহর কাছ থেকে যা আসে তা তারা ধরে রাখে না, তা নিয়ে ভাবেও না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Heart Behind the Ear",
          "bn": "কানের পেছনে যে অন্তর"
        },
        "p": [
          {
            "en": "At-Tabari closes with Ibn Zayd, who follows the sound further in. He explains wa'iya by people who are wary of disobeying Allah, lest He punish them for it as He punished those before them; the ear hears it and retains it. Then he says where the keeping is done: it is only hearts that retain what ears hear, of good and of evil. In his explanation, what has been kept shows itself in caution. Someone may repeat the whole story of the flood and still be asked what he does when a sin is within reach.",
            "bn": "তাবারী শেষ করেন ইবন যায়দকে দিয়ে। তিনি কানে আসা কথাটার পিছু নেন আরও ভেতর পর্যন্ত। ওয়াইয়াহ বলতে তিনি বোঝেন এমন মানুষ, যারা আল্লাহর নাফরমানি থেকে সাবধান থাকে, পাছে আগের লোকদের মতো তাদেরও আল্লাহ সে কারণে শাস্তি দেন। কান তা শোনে, ধরে রাখে। তারপর তিনি বলে দেন ধরে রাখার কাজটা কোথায় হয়: কান ভালো-মন্দ যা শোনে, তা ধরে রাখে কেবল অন্তর। তাঁর ব্যাখ্যায় ধরে রাখার ছাপ পড়ে সাবধানতায়। প্লাবনের কাহিনি কেউ হুবহু শুনিয়ে দিতে পারে। তবু প্রশ্ন থেকে যায়, গুনাহ হাতের নাগালে এলে সে কী করে।"
          },
          {
            "en": "Al-Qurtubi makes a similar link by setting another verse beside this one: in that is a reminder for whoever has a heart, from 50:37. The reflection on that verse goes through what is meant there by a heart, and by casting one's hearing. Here it is enough to notice how the two fit. In 69:12 the reminder is met by an ear, in 50:37 by a heart, and Ibn Zayd's sentence joins them: the ear lets a thing in, and the heart keeps it.",
            "bn": "কুরতুবীও কাছাকাছি একটি যোগসূত্র টানেন, এ আয়াতের পাশে আরেকটি আয়াত রেখে: এতে উপদেশ আছে তার জন্য, যার অন্তর আছে। আয়াতটি ৫০:৩৭। সেখানে অন্তর বলতে কী বোঝায়, কান পেতে দেওয়া মানে কী, তার আলোচনা ওই আয়াতের প্রবন্ধে। এখানে শুধু দেখার বিষয়, দুটি কেমন মিলে যায়। ৬৯:১২ আয়াতে স্মারককে গ্রহণ করে কান, ৫০:৩৭ আয়াতে অন্তর। ইবন যায়দের বাক্যটি দুটোকে জুড়ে দেয়: কান কথাটাকে ঢুকতে দেয়, আর অন্তর তাকে রেখে দেয়।"
          },
          {
            "en": "Whose ear is it? The Arabic says an ear, one and unnamed. Al-Farra', quoted by al-Baghawi, opens it out: so that every ear may keep it, and it may be a lesson and an admonition for those who come afterwards. Al-Muyassar also says every ear whose way is to keep, and Ibn Kathir says this is general, covering whoever understood and retained.",
            "bn": "কানটি কার? আরবিতে আছে শুধু 'একটি কান', কোনো নাম নেই। বাগাভী ফাররার যে কথা এনেছেন, তা অর্থটাকে খুলে দেয়: যেন প্রতিটি কান তা সংরক্ষণ করে, আর পরে যারা আসবে তাদের জন্য তা শিক্ষা আর উপদেশ হয়। মুয়াসসারও বলে, সংরক্ষণ করা যার স্বভাব এমন প্রতিটি কান। ইবন কাসীর বলেন, কথাটি ব্যাপক, যে-ই বুঝেছে আর ধরে রেখেছে সে-ই এর মধ্যে পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports About One Listener",
          "bn": "একজন শ্রোতাকে ঘিরে কিছু বর্ণনা"
        },
        "p": [
          {
            "en": "Some commentaries also carry reports, raised to the Prophet ﷺ, that connect this ear with 'Ali ibn Abi Talib (RA). At-Tabari relays them through Makhul and through Burayda (RA), and al-Qurtubi has them in several forms. Ibn Kathir, who brings them too, says what he thinks of their strength. Makhul's report is mursal: it does not name who stood between him and the Prophet ﷺ. Of what comes from Burayda he says that it is not sound either. For that reason this article mentions these reports and does not give their words.",
            "bn": "কয়েকটি তাফসীরে এমন কিছু বর্ণনাও আছে, যা নবী ﷺ-এর নামে এসেছে আর এই কানকে আলী ইবন আবী তালিব (রাঃ)-এর সঙ্গে যুক্ত করে। তাবারী সেগুলো এনেছেন মাকহুল ও বুরাইদা (রাঃ)-এর সূত্রে, কুরতুবী এনেছেন কয়েক রকম শব্দে। ইবন কাসীরও এনেছেন, সঙ্গে এগুলোর মান নিয়ে নিজের মত জানিয়েছেন। মাকহুলের বর্ণনাটি মুরসাল, অর্থাৎ তাঁর আর নবী ﷺ-এর মাঝখানে কে ছিলেন, তার নাম নেই। বুরাইদার সূত্রে যা এসেছে, সে সম্পর্কে তিনি বলেন, এটিও সহীহ নয়। তাই এ প্রবন্ধ বর্ণনাগুলোর শুধু উল্লেখ করছে, কথাগুলো তুলে দিচ্ছে না।"
          },
          {
            "en": "One of them also makes the verse come down on that occasion. Since Ibn Kathir does not accept it as sound, no occasion of revelation is given here. His remark weighs chains of transmission. It is not a remark about 'Ali (RA), and nothing in it lessens him. The order of Ibn Kathir's page is worth noticing as well: before he cites any of these reports, he has already said that the verse is general, for whoever understands and retains.",
            "bn": "এর একটিতে আয়াতটি সেই উপলক্ষেই নাযিল হয়েছে বলা আছে। ইবন কাসীর যেহেতু বর্ণনাটিকে সহীহ মানেননি, তাই এখানে নাযিলের কোনো উপলক্ষ দেওয়া হলো না। তাঁর মন্তব্য বর্ণনার সূত্র নিয়ে। আলী (রাঃ)-কে নিয়ে নয়, এতে তাঁর মর্যাদা একটুও কমে না। ইবন কাসীরের লেখার ক্রমটাও খেয়াল করার মতো। এসব বর্ণনার একটিও আনার আগে তিনি বলে নিয়েছেন, আয়াতটি ব্যাপক, যে বোঝে আর ধরে রাখে তার জন্যই।"
          }
        ]
      },
      {
        "h": {
          "en": "Passed to a Better Keeper",
          "bn": "শ্রোতার চেয়েও ভালো ধারক"
        },
        "p": [
          {
            "en": "None of the commentaries read here attaches a hadith graded sound to this verse. A general narration, not tied to it, does use its root. At-Tirmidhi records (2657), from 'Abdur-Rahman, from his father 'Abdullah ibn Mas'ud (RA), who heard the Messenger of Allah ﷺ saying: \"May Allah gladden a man who hears something from us, so he conveys it as he heard it. Perhaps the one it is conveyed to is more understanding than the one who heard it.\" At-Tirmidhi calls it a hasan sahih hadith. Where the published English has more understanding, the Arabic has aw'a, more retaining.",
            "bn": "এখানে দেখা কোনো তাফসীর এ আয়াতের সঙ্গে সহীহ মানের কোনো হাদীস যুক্ত করেনি। তবে একটি সাধারণ হাদীসে আয়াতটির ধাতু ফিরে আসে, যদিও হাদীসটি এ আয়াত প্রসঙ্গে বলা নয়। তিরমিযী (২৬৫৭) এনেছেন আবদুর রহমানের সূত্রে, তিনি তাঁর পিতা আবদুল্লাহ ইবন মাসউদ (রাঃ) থেকে, যিনি রাসূলুল্লাহ ﷺ-কে বলতে শুনেছেন: “আল্লাহ সেই মানুষকে সতেজ ও উজ্জ্বল রাখুন, যে আমাদের কাছ থেকে কিছু শুনল, তারপর যেমন শুনেছে তেমনই তা পৌঁছে দিল। কারণ যার কাছে পৌঁছানো হয়, এমন অনেকে শ্রোতার চেয়েও বেশি ধরে রাখে।” (আমাদের অনুবাদ) তিরমিযী একে বলেছেন হাসান সহীহ হাদীস। 'বেশি ধরে রাখে' কথাটির আরবি আওআ, ওয়াইয়াহ শব্দেরই ধাতু থেকে।"
          },
          {
            "en": "The narration adds a step that the verse leaves unsaid. In the verse an ear keeps what it has been given. In the hadith the hearer also hands it on, as he heard it, and the next person may hold it better than he did. A parent teaching a child a verse, or a friend repeating a piece of good advice, cannot know where it will settle. That is a reason to pass things on with care, and a reason for modesty. The best keeper of a word may not be the one who heard it first.",
            "bn": "আয়াত যে ধাপের কথা বলেনি, হাদীসটি তা যোগ করে। আয়াতে কান যা পায় তা ধরে রাখে। হাদীসে শ্রোতা তা আবার পৌঁছেও দেয়, যেমন শুনেছে ঠিক তেমন। আর যার কাছে পৌঁছাল, সে হয়তো আরও ভালোভাবে ধরে রাখল। মা-বাবা সন্তানকে একটি আয়াত শেখান, বন্ধু বন্ধুকে একটা ভালো কথা মনে করিয়ে দেয়। কথাটা কোথায় গিয়ে বসবে, তা কারও জানা নেই। তাই পৌঁছানোর সময় যত্ন দরকার, বিনয়ও দরকার। কোনো কথার সবচেয়ে ভালো ধারক হয়তো তিনি নন, যিনি তা সবার আগে শুনেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Listening for Our Own Sake",
          "bn": "নিজের জন্যই কান পাতা"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse recalls a people of the distant past, drowned after they denied Nuh (AS), and those who were saved with him. It licenses nothing against any living person or community. Nobody is entitled by it to point at others as ears that do not retain, or to read a flood of our own day as a verdict on the people it strikes. The reminder is for you, the verse says, and Ibn Zayd's listener is wary of his own disobedience, not of his neighbour's.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি মনে করিয়ে দেয় বহু আগের এক জাতির কথা, যারা নূহ (আঃ)-কে অস্বীকার করার পর ডুবে গিয়েছিল, আর তাঁর সঙ্গে যারা রক্ষা পেয়েছিল তাদের কথা। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। অন্যের দিকে আঙুল তুলে 'এদের কান কিছু ধরে রাখে না' বলার অধিকার এখান থেকে কেউ পায় না। আমাদের সময়ের কোনো বন্যাকে দুর্গত মানুষের উপর রায় বলে পড়ার অধিকারও পায় না। আয়াত বলছে, স্মারকটি তোমাদের জন্য। আর ইবন যায়দের শ্রোতা সাবধান থাকে নিজের নাফরমানি নিয়ে, প্রতিবেশীরটা নিয়ে নয়।"
          },
          {
            "en": "The surah moves on at once. In 69:13 the Horn is blown, with one blast, and the reflection there weighs that single sound against the many reminders of this life. So the keeping belongs to now, and it can begin small. Choose one verse you heard this week. Say in a sentence what it asks of you. Carry that sentence to the next moment when it would matter, an argument, a bill to settle, a favour you had not thanked Allah for, and see whether it is still with you.",
            "bn": "সূরাটি এরপর আর দাঁড়ায় না। ৬৯:১৩ আয়াতেই সিঙ্গায় ফুঁ পড়ে, মাত্র একটি ফুঁ। সেই একটি আওয়াজের পাশে এ জীবনের বহু স্মরণকে রেখে দেখা হয়েছে ওই আয়াতের প্রবন্ধে। ধরে রাখার সময় তাই এখনই, আর শুরুটা ছোট হলেও চলে। এ সপ্তাহে শোনা একটি আয়াত বেছে নিন। আয়াতটি আপনার কাছে কী চায়, এক বাক্যে বলুন। তারপর বাক্যটি সঙ্গে রাখুন সেই মুহূর্ত পর্যন্ত, যখন তার দরকার পড়বে: কোনো তর্কে, কারও পাওনা মেটানোর সময়, কিংবা এমন কোনো নিয়ামতের সামনে যার শোকর করা হয়নি। দেখুন, তখনো তা আপনার সঙ্গে আছে কি না।"
          }
        ]
      }
    ]
  },
  "69:13": {
    "sections": [
      {
        "h": {
          "en": "From Memory to the Horn",
          "bn": "স্মৃতি থেকে সিঙ্গার দিকে"
        },
        "p": [
          {
            "en": "Fa-idha nufikha fi al-suri nafkhatun wahida: then when the Horn is blown with one blast. Six Arabic words open a new movement in Surah al-Haqqah. The verses before them looked back at what had already happened on earth, and they ended at 69:12 with a reminder that a conscious ear would hold on to. With the small particle fa, then, the surah turns from what has been to what will be. There is no oath here and no description of the hour, only a sound.",
            "bn": "ফা-ইযা নুফিখা ফিস সূরি নাফখাতুন ওয়াহিদা: অতঃপর যখন সিঙ্গায় ফুঁ দেওয়া হবে, একটিমাত্র ফুঁ। আরবিতে ছয়টি শব্দ, আর এখান থেকেই সূরা আল-হাক্কায় নতুন এক পর্ব শুরু। আগের আয়াতগুলো ফিরে তাকিয়েছিল দুনিয়ায় যা ঘটে গেছে তার দিকে। সেগুলো থেমেছে ৬৯:১২ আয়াতে, এমন এক স্মারকের কথা বলে, যা সজাগ কান ধরে রাখবে। ছোট্ট অব্যয় ফা দিয়ে সূরাটি এবার যা ঘটে গেছে তা ছেড়ে যা ঘটবে তার দিকে মুখ ফেরায়। এখানে কোনো শপথ নেই, সেই মুহূর্তের কোনো বর্ণনাও নেই। আছে শুধু একটা আওয়াজ।"
          },
          {
            "en": "As-Sa'di reads the turn as deliberate. Once the surah has told what Allah did in this world, how He repaid and hastened the penalty there, and how He saved the messengers and those who followed them, this verse becomes, in his words, a prelude to the recompense of the Hereafter, when deeds are paid back in full on the Day of Resurrection. He then sets out the terrifying events that come before that Day, and the first of them is the blowing of the Horn. The stories just told were not the whole account; this is where the rest of it begins.",
            "bn": "সা'দীর চোখে এই মোড় পরিকল্পিত। দুনিয়াতে আল্লাহ কী করেছেন, সেখানে কীভাবে প্রতিফল দিয়েছেন আর শাস্তি তাড়াতাড়ি এনেছেন, আর কীভাবে রাসূলদের ও তাঁদের অনুসারীদের রক্ষা করেছেন, সূরাটি তা বলে শেষ করেছে। তাঁর ভাষায়, এবার এই আয়াত আখিরাতের প্রতিফলের ভূমিকা, যেদিন কিয়ামতের দিনে আমলের পুরো বদলা চুকিয়ে দেওয়া হবে। এরপর তিনি সেই দিনের আগের ভয়াবহ ঘটনাগুলো গুনিয়ে যান, আর তার প্রথমটিই সিঙ্গায় ফুঁ। এইমাত্র যে কাহিনিগুলো শোনা হলো, সেগুলোই পুরো হিসাব নয়। বাকিটা শুরু হচ্ছে এখান থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Horn Made to Sound",
          "bn": "শিং, যাতে ফুঁ দেওয়া হয়"
        },
        "p": [
          {
            "en": "What is al-sur? The Muyassar answers with a plainer word: the angel blows into al-qarn, the horn. Ma'arif al-Qur'an gives the same gloss, a horn-like object to be blown on the Last Day, and points to a narration in at-Tirmidhi. In the published text it comes from Abdullah ibn 'Amr ibn al-'As: a Bedouin came to the Prophet ﷺ and said, What is the Sur? He said: A horn that is blown into. At-Tirmidhi's own verdict, in the Arabic, is hasan. Ma'arif names the companion as Ibn Umar; the chain in the collection names Abdullah ibn 'Amr.",
            "bn": "আস-সূর কী? মুয়াসসার জবাব দেয় আরও সহজ একটি শব্দে: ফেরেশতা ফুঁ দেবেন আল-কারনে, অর্থাৎ শিংয়ে। মাআরিফুল কুরআনও একই ব্যাখ্যা দেয়: শিংয়ের মতো এক বস্তু, যাতে কিয়ামতের দিন ফুঁ দেওয়া হবে। সঙ্গে উল্লেখ করে তিরমিযীর একটি বর্ণনা। প্রকাশিত পাঠে বর্ণনাটি এসেছে আবদুল্লাহ ইবন আমর ইবনুল আস (রাঃ) থেকে: এক বেদুইন নবী ﷺ-এর কাছে এসে জিজ্ঞেস করল, সূর কী? তিনি বললেন, একটি শিং, যাতে ফুঁ দেওয়া হয়। আরবি পাঠে তিরমিযী নিজে একে হাসান বলেছেন। মাআরিফ সাহাবির নাম লিখেছে ইবন উমর, কিন্তু সংকলনের সনদে নাম আছে আবদুল্লাহ ইবন আমরের।"
          },
          {
            "en": "The verse does not say who blows. Nufikha is passive, and al-Qurtubi records al-Zajjaj's note that the phrase fi al-sur, in the Horn, stands in the place of the doer the verb leaves unnamed. The commentators fill that place differently. At-Tabari writes the name into his paraphrase: when Israfil blows into the Horn. As-Sa'di also names Israfil. The Muyassar says only the angel. None of the commentaries consulted for this verse attaches any further narration about the Horn or the one who holds it, so the article stops at the single report above.",
            "bn": "কে ফুঁ দেবেন, আয়াত তা বলে না। নুফিখা কর্মবাচ্য ক্রিয়া। কুরতুবী যাজ্জাজের মন্তব্য উদ্ধৃত করেছেন: ফিস সূর, অর্থাৎ সিঙ্গায়, কথাটিই সেই কর্তার জায়গা নিয়েছে, যার নাম ক্রিয়াটি উল্লেখ করেনি। সেই খালি জায়গা তাফসীরকারেরা ভরেছেন ভিন্ন ভিন্নভাবে। তাবারী ব্যাখ্যার ভেতরেই নামটি বসিয়ে দেন: যখন ইসরাফীল সিঙ্গায় ফুঁ দেবেন। সা'দীও ইসরাফীলের নাম নেন। মুয়াসসার বলে শুধু ফেরেশতা। এই আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই সিঙ্গা বা তার ধারকের ব্যাপারে আর কোনো বর্ণনা জুড়ে দেয়নি। তাই এ লেখা ওপরের একটি বর্ণনাতেই থামছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Blast That Ends Life",
          "bn": "যে ফুঁতে প্রাণ থেমে যায়"
        },
        "p": [
          {
            "en": "Which blast is this? Here the commentators divide, and the division is worth seeing whole. At-Tabari is brief and firm: nafkhatun wahida, and it is the first blast. Al-Baghawi's entire comment on the verse is the same clause, three words in Arabic: and it is the first blast. The Muyassar spells out what that first blast does. It is, in its words, the first blast, at which the world perishes. On this reading the verse describes the moment when the world as a whole is brought to its end by a single sound, with nothing said yet about anyone rising.",
            "bn": "এটা কোন ফুঁ? এখানে এসে তাফসীরকারেরা দুই ভাগ হয়ে যান, আর পুরো ভাগটা দেখে নেওয়াই ভালো। তাবারী সংক্ষেপে ও দৃঢ়ভাবে বলেন: নাফখাতুন ওয়াহিদা, আর এটা প্রথম ফুঁ। এই আয়াতে বাগাভীর পুরো মন্তব্য ঠিক এই কথাটুকুই, আরবিতে তিনটি শব্দ: আর এটা প্রথম ফুঁ। প্রথম ফুঁ কী ঘটায়, মুয়াসসার তা খুলে বলে। তার ভাষায়, এটা সেই প্রথম ফুঁ, যার সঙ্গে সঙ্গে জগৎ ধ্বংস হয়ে যাবে। এই পাঠ অনুযায়ী আয়াতটি সেই মুহূর্তের ছবি, যখন একটিমাত্র আওয়াজে গোটা জগতের অবসান ঘটবে। কারও উঠে দাঁড়ানোর কথা তখনো আসেনি।"
          },
          {
            "en": "Al-Qurtubi opens his comment with the same view and gives it a name. Ibn Abbas said: it is the first blast, for the coming of the Hour, and no one remained but died. Ma'arif al-Qur'an stands with this reading too. Its English renders the verse as the Trumpet blown for the first time, and it explains nafkhatun wahida as a sudden, single sound that continues until all have died. So at-Tabari, al-Baghawi, the Muyassar, Ibn Abbas as al-Qurtubi reports him, and Ma'arif all take this to be the blast of death.",
            "bn": "কুরতুবী তাঁর আলোচনা শুরু করেন এই মত দিয়েই, আর মতটির সঙ্গে একটি নামও জুড়ে দেন। ইবন আব্বাস (রাঃ) বলেছেন: এটা প্রথম ফুঁ, কিয়ামত কায়েম হওয়ার জন্য। তখন এমন কেউ বাকি থাকবে না, যে মারা যায়নি। মাআরিফুল কুরআনও এই পাঠের পক্ষে। তার ইংরেজি অনুবাদে আয়াতের অর্থ, সিঙ্গায় প্রথমবার ফুঁ দেওয়া হবে। নাফখাতুন ওয়াহিদার ব্যাখ্যায় সে বলে: আচমকা একটিমাত্র আওয়াজ, যা চলতে থাকবে সবাই মারা যাওয়া পর্যন্ত। তাহলে তাবারী, বাগাভী, মুয়াসসার, কুরতুবীর উদ্ধৃতিতে ইবন আব্বাস (রাঃ) আর মাআরিফ, সবার কাছে এটা মৃত্যুর ফুঁ।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Dead Stand Up",
          "bn": "যখন মৃতেরা উঠে দাঁড়ায়"
        },
        "p": [
          {
            "en": "The other reading appears in al-Qurtubi straight after Ibn Abbas, introduced without a name: it has been said that this blast is the last. As-Sa'di gives that reading its full picture. Israfil blows into the Horn, he writes, when the bodies have grown and are complete. Then comes nafkhatun wahida, the one blast, and the souls go out, each soul entering its own body, and all at once the people are standing before the Lord of the worlds. In his account the single sound is the blast of rising, not of death.",
            "bn": "অন্য পাঠটি কুরতুবীতে আসে ইবন আব্বাসের (রাঃ) মতের ঠিক পরেই, কোনো নাম ছাড়া: বলা হয়েছে, এই ফুঁ শেষ ফুঁ। সা'দী এই পাঠের পুরো ছবি আঁকেন। তিনি লেখেন, দেহগুলো যখন গজিয়ে উঠে পূর্ণ হবে, তখন ইসরাফীল সিঙ্গায় ফুঁ দেবেন। তারপর আসবে নাফখাতুন ওয়াহিদা, একটিমাত্র ফুঁ। রূহগুলো বেরিয়ে আসবে, প্রতিটি রূহ ঢুকবে নিজ নিজ দেহে, আর হঠাৎই মানুষ দাঁড়িয়ে যাবে রব্বুল আলামীনের সামনে। তাঁর বর্ণনায় এই একক আওয়াজ মৃত্যুর নয়, জেগে ওঠার ফুঁ।"
          },
          {
            "en": "Ibn Kathir sets the verse inside a sequence of three blasts. First comes the blast of terror; it is followed by the blast of stunning, when all in the heavens and the earth are struck down except whom Allah wills; after it comes the blast of standing before the Lord of the worlds, the raising and the gathering. Then he writes: and it is this blast. In the Arabic as consulted those words follow the third, and the abridged English reads them the same way. He then records al-Rabi': it is the last blast, and adds that the apparent meaning is what he has said.",
            "bn": "ইবন কাসীর আয়াতটিকে বসান তিনটি ফুঁয়ের এক ধারায়। প্রথমে আতঙ্কের ফুঁ। তারপর বেহুঁশ করে দেওয়ার ফুঁ, যখন আল্লাহ যাকে চান সে ছাড়া আসমান ও জমিনের সবাই লুটিয়ে পড়বে। এরপর রব্বুল আলামীনের সামনে দাঁড়ানোর ফুঁ, পুনরুত্থান আর সমবেত হওয়ার ফুঁ। তারপর তিনি লেখেন: আর এটাই সেই ফুঁ। যে আরবি পাঠ দেখা হয়েছে, তাতে কথাটি এসেছে তৃতীয়টির পরে, আর সংক্ষিপ্ত ইংরেজি সংস্করণও একইভাবে পড়ে। এরপর তিনি রাবী'-র মত উদ্ধৃত করেন: এটা শেষ ফুঁ। সঙ্গে যোগ করেন, বাহ্যিক অর্থ সেটাই, যা তিনি বলেছেন।"
          },
          {
            "en": "So the sides are clear. At-Tabari, al-Baghawi, the Muyassar, Ibn Abbas in al-Qurtubi, and Ma'arif al-Qur'an read the blast as the first, the one of death. As-Sa'di, the unnamed view in al-Qurtubi, and al-Rabi' read it as the last, the one of raising, and Ibn Kathir's sentence, in the order it is written, places it there as well. This article does not choose between them. Both readings keep what the verse itself says outright: one blast, and the state of all creation changes with it.",
            "bn": "তাহলে দুই পক্ষ পরিষ্কার। তাবারী, বাগাভী, মুয়াসসার, কুরতুবীর উদ্ধৃতিতে ইবন আব্বাস (রাঃ) আর মাআরিফুল কুরআন একে প্রথম ফুঁ বলে পড়েন, মৃত্যুর ফুঁ। সা'দী, কুরতুবীতে আসা নামহীন মতটি আর রাবী' একে পড়েন শেষ ফুঁ হিসেবে, জেগে ওঠার ফুঁ। ইবন কাসীরের বাক্যও যে ক্রমে লেখা, সেই ক্রমে একে ওখানেই বসায়। এ লেখা দুই মতের কোনোটিকে বেছে নিচ্ছে না। আয়াত নিজে যা স্পষ্ট বলে, দুই পাঠেই তা অটুট থাকে: ফুঁ একটিই, আর তাতেই গোটা সৃষ্টির অবস্থা বদলে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Sounds or Three",
          "bn": "দুই আওয়াজ, নাকি তিন"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an steps back to count. The texts of the Qur'an and the Sunnah, it says, show that the Horn will be blown twice. The first is nafkhat al-sa'aq, the blast of swooning, and it quotes 39:68: and the Horn will be blown, and whoever is in the heavens and whoever is on the earth will fall dead, except whom Allah wills. The second is nafkhat al-ba'th, the blast of raising, from the same verse: then it will be blown again, and at once they will be standing, looking on.",
            "bn": "মাআরিফুল কুরআন এখানে একটু পিছিয়ে এসে গোনে। তার কথা, কুরআন ও সুন্নাহর ভাষ্য দেখায় যে সিঙ্গায় ফুঁ দেওয়া হবে দুইবার। প্রথমটি নাফখাতুস সা'আক, বেহুঁশ হওয়ার ফুঁ। এর প্রমাণে সে ৩৯:৬৮ আয়াত উদ্ধৃত করে: আর সিঙ্গায় ফুঁ দেওয়া হবে, তখন আসমানে যারা আছে আর জমিনে যারা আছে সবাই মূর্ছিত হয়ে পড়বে, আল্লাহ যাকে চান সে ছাড়া। দ্বিতীয়টি নাফখাতুল বা'স, পুনরুত্থানের ফুঁ, একই আয়াত থেকে: তারপর আবার ফুঁ দেওয়া হবে, আর তখনই তারা উঠে দাঁড়িয়ে তাকাতে থাকবে।"
          },
          {
            "en": "With the first, Ma'arif explains, the angels in the heavens and the jinn, humans and animals on earth will fall unconscious, and in that state they will die. It then notes that some narrations mention a third blast before these two, nafkhat al-faza', the blast of terror. Its answer, credited to Mazhari, is that the first blast in its opening stage is the blast of terror and in its final stage becomes the blast of swooning and death. Ibn Kathir, as we saw, names the three in sequence.",
            "bn": "মাআরিফ ব্যাখ্যা করে, প্রথম ফুঁতে আসমানের ফেরেশতারা আর জমিনের জিন, মানুষ ও প্রাণী অচেতন হয়ে পড়বে, আর সেই অচেতন অবস্থাতেই মারা যাবে। এরপর সে উল্লেখ করে, কিছু বর্ণনায় এই দুটির আগে তৃতীয় আরেকটি ফুঁর কথাও আছে, নাফখাতুল ফাযা', আতঙ্কের ফুঁ। মাযহারীর বরাতে তার সমাধান: প্রথম ফুঁ শুরুর পর্যায়ে আতঙ্কের ফুঁ, আর শেষ পর্যায়ে তা-ই হয়ে যায় বেহুঁশ হওয়া ও মৃত্যুর ফুঁ। আর ইবন কাসীর, যেমন আগে দেখা গেল, তিনটির নাম পরপর আলাদা করে বলেন।"
          },
          {
            "en": "The sources therefore agree on the two sounds named in 39:68, one that strikes down and one that raises, and differ on how to describe terror: a stage within the first blast, in Ma'arif's account, or a blast of its own, in Ibn Kathir's list. That is a difference in counting, not in the event. It also explains why the question of which blast 69:13 means could arise at all: the Qur'an speaks of more than one, and this verse names only one.",
            "bn": "অর্থাৎ ৩৯:৬৮ আয়াতে যে দুটি আওয়াজের কথা, একটি লুটিয়ে দেয় আর একটি জাগিয়ে তোলে, সে ব্যাপারে উৎসগুলো একমত। মতভেদ শুধু আতঙ্কের ফুঁকে কীভাবে দেখা হবে তা নিয়ে। মাআরিফের বর্ণনায় তা প্রথম ফুঁয়েরই একটি পর্যায়, ইবন কাসীরের তালিকায় আলাদা একটি ফুঁ। এ পার্থক্য গোনার ধরনে, ঘটনায় নয়। আর এ থেকেই বোঝা যায়, ৬৯:১৩ আয়াতে কোন ফুঁর কথা, এ প্রশ্ন উঠল কেন। কুরআন একাধিক ফুঁর কথা বলে, অথচ এই আয়াত নাম নেয় মাত্র একটির।"
          }
        ]
      },
      {
        "h": {
          "en": "A Command Not Repeated",
          "bn": "যে হুকুম দ্বিতীয়বার লাগে না"
        },
        "p": [
          {
            "en": "Why add wahida, one, when nafkha already means a single blowing? Ibn Kathir answers directly. The verse stresses here that it is one blast, he says, because the command of Allah is not opposed and cannot be held back, and it needs no repeating and no reinforcing. Al-Qurtubi's gloss is shorter: nafkhatun wahida, that is, it is not doubled. The word is not there to count for the reader's benefit. It tells the reader what kind of command this is: one that is obeyed the first time.",
            "bn": "নাফখা শব্দেই তো একবার ফুঁ দেওয়ার অর্থ আছে, তাহলে ওয়াহিদা, অর্থাৎ একটি, আলাদা করে বলা কেন? ইবন কাসীর সরাসরি জবাব দেন। তাঁর কথা, এখানে জোর দিয়ে বলা হয়েছে যে ফুঁ একটিই, কারণ আল্লাহর হুকুমের বিরোধিতা চলে না, তা ঠেকিয়ে রাখাও যায় না। তা আবার বলার দরকার পড়ে না, বাড়তি জোর দেওয়ারও দরকার পড়ে না। কুরতুবীর ব্যাখ্যা আরও ছোট: নাফখাতুন ওয়াহিদা, মানে তা দ্বিতীয়বার দেওয়া হবে না। শব্দটি পাঠকের জন্য গুনে দেওয়ার উদ্দেশ্যে আসেনি। এটা জানিয়ে দেয় হুকুমটি কোন জাতের: প্রথমবারেই যা পালিত হয়।"
          },
          {
            "en": "Al-Qurtubi also pauses on the grammar. The verb nufikha is masculine although nafkha is feminine, and he explains that this is allowed because the word's gender is grammatical, not real. Al-Akhfash, he notes, says the verb falls on nafkha because no nominative noun stands before it. Nafkhatan in the accusative, as a verbal noun, is also permitted, and Abu al-Sammal recited it so. Or, al-Qurtubi adds, the verse simply reports the act, as Arabic says he struck a striking. Whichever way the grammar runs, wahida stays attached to the blast.",
            "bn": "কুরতুবী ব্যাকরণেও একটু থামেন। নাফখা শব্দটি স্ত্রীলিঙ্গ, অথচ ক্রিয়া নুফিখা পুংলিঙ্গ। তিনি বলেন, এটা চলে, কারণ শব্দটির স্ত্রীলিঙ্গ শুধু ব্যাকরণের, আসল নয়। তিনি জানান, আখফাশের মতে ক্রিয়াটি নাফখার ওপরই পড়েছে, কারণ তার আগে কর্তা হিসেবে আর কোনো বিশেষ্য নেই। ক্রিয়াবাচক বিশেষ্য হিসেবে যবরসহ নাফখাতান পড়াও বৈধ, আর আবুস সাম্মাল এভাবেই পড়েছেন। কুরতুবী আরেকটি সম্ভাবনাও রাখেন: আয়াতটি হয়তো শুধু কাজটির খবর দিচ্ছে, যেমন বলা হয়, সে মারল এক মার। ব্যাকরণ যেদিকেই যাক, ওয়াহিদা শব্দটি ফুঁয়ের সঙ্গেই লেগে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Sentence Running On",
          "bn": "যে বাক্য থামে না"
        },
        "p": [
          {
            "en": "The verse opens with when and does not finish its sentence: then when the Horn is blown. The commentators do not stop at it either. At-Tabari carries his paraphrase straight into 69:14, where the earth and the mountains are lifted and crushed, and glosses that crushing as a single quake. Ibn Kathir ends his remark on this verse with the words: and for this reason He says here, and goes on to 69:14. The Muyassar reads the blast, the lifting of the earth and the mountains, and then, at that time, the coming of the Resurrection in 69:15, as one scene.",
            "bn": "আয়াতটি শুরু হয় যখন দিয়ে, কিন্তু বাক্যটি এখানে শেষ হয় না: অতঃপর যখন সিঙ্গায় ফুঁ দেওয়া হবে। তাফসীরকারেরাও এখানে থামেন না। তাবারী তাঁর ব্যাখ্যা সোজা টেনে নেন ৬৯:১৪ আয়াতে, যেখানে পৃথিবী আর পাহাড়গুলোকে তুলে চূর্ণ করা হবে। সেই চূর্ণ করাকে তিনি ব্যাখ্যা করেন একটিমাত্র কম্পন বলে। ইবন কাসীর এই আয়াতের আলোচনা শেষ করেন এ কথায়: আর এ কারণেই তিনি এখানে বলেছেন। তারপর চলে যান ৬৯:১৪ আয়াতে। মুয়াসসার ফুঁ, পৃথিবী ও পাহাড়ের উত্থান, আর তারপর সেই মুহূর্তে ৬৯:১৫ আয়াতের কিয়ামত সংঘটিত হওয়া, সবটাকে পড়ে একটিই দৃশ্য হিসেবে।"
          },
          {
            "en": "Those verses have their own place, and their detail belongs there. For this verse it is enough to see what the sources see: the blast is not an event standing alone but the first link of a chain, and the word wahida returns at the close of 69:14, a single crushing after a single blast. The surah lets the sentence run on because what the sound begins does not pause either. The reader is not given a breath between the call and what follows it.",
            "bn": "সেই আয়াতগুলোর নিজস্ব জায়গা আছে, তাদের খুঁটিনাটি সেখানেই আলোচনার বিষয়। এই আয়াতের জন্য এটুকু দেখাই যথেষ্ট, যা উৎসগুলো দেখে: ফুঁ আলাদা কোনো ঘটনা নয়, বরং এক শিকলের প্রথম কড়া। ৬৯:১৪ আয়াতের শেষে ওয়াহিদা শব্দটি আবার ফিরে আসে। একটিমাত্র ফুঁয়ের পর একটিমাত্র চূর্ণ করা। আওয়াজ যা শুরু করে, তা-ও থামে না, তাই সূরাটিও বাক্যটিকে থামতে দেয় না। ডাক আর তার পরের ঘটনার মাঝখানে পাঠককে দম নেওয়ার সুযোগ দেওয়া হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Many Reminders, One Call",
          "bn": "স্মরণ বহুবার, ডাক একবার"
        },
        "p": [
          {
            "en": "Set this verse beside the one before it. In 69:12 the surah hopes for an ear that holds on to what it hears. Such an ear is needed because, in this life, the reminder comes again and again. The Qur'an returns to the same Day in surah after surah, and the deaths of people we knew repeat the lesson in our own streets. Ibn Kathir said the command behind the Horn needs no repeating. The repeating, then, belongs to now, and it is given for our sake.",
            "bn": "এই আয়াতটিকে তার আগেরটির পাশে রেখে দেখুন। ৬৯:১২ আয়াতে সূরাটি এমন কানের আশা করে, যা শোনা কথা ধরে রাখে। এমন কানের দরকার এ জন্য যে, এই জীবনে স্মরণ আসে বারবার। কুরআন সূরার পর সূরায় সেই একই দিনের কথায় ফিরে আসে। চেনা মানুষদের মৃত্যু আমাদের নিজেদের পাড়াতেই সেই শিক্ষা আবার শোনায়। ইবন কাসীর বলেছেন, সিঙ্গার পেছনের হুকুম দ্বিতীয়বার বলার দরকার পড়ে না। তাহলে বারবার বলাটা এই সময়েরই জিনিস, আর তা দেওয়া হচ্ছে আমাদেরই খাতিরে।"
          },
          {
            "en": "The danger is to mistake that mercy for a guarantee. Because the reminder has come many times, it begins to feel as though it always will, and each hearing is filed away to be acted on at the next. The verse ends that habit with one word. The Horn is blown once, whichever blast it is, and the verse promises no second call to anyone who was not ready for the first. What it asks of today is modest: take the reminder already heard this week and act on it this week, before the sound that does not repeat.",
            "bn": "বিপদ হলো সেই রহমতকে নিশ্চয়তা ভেবে বসা। স্মরণ বহুবার এসেছে বলে মনে হতে থাকে, তা সবসময়ই আসবে। আর প্রতিবার শোনার পর কাজটা তুলে রাখা হয় পরের বারের জন্য। আয়াত একটি শব্দে এই অভ্যাসের ইতি টানে। সিঙ্গায় ফুঁ হবে একবার, সেটা যে ফুঁ-ই হোক। প্রথমটির জন্য যে তৈরি ছিল না, তার জন্য আয়াত দ্বিতীয় কোনো ডাকের কথা দেয় না। আজকের জন্য আয়াতের দাবি সামান্য: এ সপ্তাহে যে স্মরণটা কানে এসেছে, এ সপ্তাহেই তার ওপর আমল করুন, সেই আওয়াজের আগে, যা আর ফিরে আসে না।"
          }
        ]
      }
    ]
  },
  "69:16": {
    "sections": [
      {
        "h": {
          "en": "The Sky Enters the Scene",
          "bn": "দৃশ্যে এবার আকাশ"
        },
        "p": [
          {
            "en": "Wa-nshaqqati s-sama'u fa-hiya yawma'idhin wahiya: and the heaven splits, for on that Day it is frail. Five Arabic words, and they arrive in the middle of a run. In 69:13 the Horn is blown once; in 69:14 the earth and the mountains are lifted and crushed with a single blow; in 69:15 the Event has occurred. Only then does the sky come in. The verse after this one places the angels at its sides and the Throne borne above them, and 69:18 brings the presentation of every person.",
            "bn": "ওয়ানশাক্কাতিস সামাউ ফাহিয়া ইয়াওমাইযিন ওয়াহিয়া: আর আকাশ ফেটে যাবে, সেদিন তা হবে দুর্বল। আরবিতে পাঁচটি শব্দ, আর তা এসেছে একটানা বর্ণনার মাঝখানে। ৬৯:১৩ আয়াতে সিঙ্গায় একবার ফুঁ দেওয়া হয়। ৬৯:১৪ আয়াতে পৃথিবী আর পাহাড় তুলে নিয়ে এক আঘাতে চূর্ণ করা হয়। ৬৯:১৫ আয়াতে সেই মহাঘটনা ঘটে যায়। তারপরেই আসে আকাশের কথা। পরের আয়াত ফেরেশতাদের দাঁড় করায় আকাশের প্রান্তে, আর তাদের উপরে বহন করা ‘আরশের কথা বলে। ৬৯:১৮ আয়াতে আসে প্রত্যেক মানুষকে হাজির করার দৃশ্য।"
          },
          {
            "en": "The Muyassar reads 69:13 to 69:18 as one continuous scene. The Horn is blown once; the earth and mountains are raised from their places and shattered; at that moment the Hour is established and the sky cracks apart, so that on that Day it is weak and slack; the angels stand at its sides, the Throne is borne above them, and people are presented to Allah for reckoning and recompense. The abridged English Ibn Kathir moves through the same verses in the same order, as the horrors of a single Day.",
            "bn": "মুয়াসসার ৬৯:১৩ থেকে ৬৯:১৮ পর্যন্ত আয়াতগুলোকে একটানা একটি দৃশ্য হিসেবে পড়ে। সিঙ্গায় একবার ফুঁ দেওয়া হয়। পৃথিবী আর পাহাড় নিজ নিজ জায়গা থেকে তুলে নিয়ে ভেঙে গুঁড়িয়ে দেওয়া হয়। ঠিক তখনই কিয়ামত কায়েম হয়, আকাশ ফেটে চৌচির হয়, সেদিন তা হয়ে পড়ে দুর্বল আর ঢিলে। ফেরেশতারা থাকে তার প্রান্তে, তাঁদের উপরে বহন করা হয় ‘আরশ, আর হিসাব ও প্রতিদানের জন্য মানুষকে আল্লাহর সামনে হাজির করা হয়। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণও একই আয়াতগুলো একই ক্রমে পার হয়, একটিমাত্র দিনের বিভীষিকা হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Cracked and Rent With Fissures",
          "bn": "চিড় ধরা, ফাটলে ভরা"
        },
        "p": [
          {
            "en": "Inshaqqat is the verb of splitting, and the commentators gloss it with close neighbours rather than one fixed equivalent. At-Tabari paraphrases it as wa-nsada'ati s-sama', and the heaven cracked apart. Al-Qurtubi gives two verbs, insada'at wa-tafattarat: it cracked, and it was rent with fissures. The Muyassar uses the same insada'at. Like every verb in this run, from nufikha in 69:13 to waqa'at in 69:15, it is cast in the past form although the Day still lies ahead, and the listener hears the scene told as though it were already done.",
            "bn": "ইনশাক্কাত মানে ফেটে যাওয়া। তাফসীরকারেরা একটিমাত্র প্রতিশব্দে আটকে না থেকে কাছাকাছি অর্থের শব্দ দিয়ে এর ব্যাখ্যা করেন। তাবারী বলেন, ওয়ানসাদা‘আতিস সামা: আকাশে ফাটল ধরল। কুরতুবী দুটি ক্রিয়া আনেন, ইনসাদা‘আত ওয়া তাফাত্তারাত: চিড় ধরল, আর ফাটলে ফাটলে ভরে গেল। মুয়াসসারও ইনসাদা‘আত শব্দটিই নেয়। ৬৯:১৩ আয়াতের নুফিখা থেকে ৬৯:১৫ আয়াতের ওয়াকা‘আত পর্যন্ত এই ধারার প্রতিটি ক্রিয়ার মতো এটিও অতীত কালের রূপে এসেছে, যদিও দিনটি এখনো সামনে। শ্রোতা তাই দৃশ্যটা শোনে যেন তা ঘটে গেছে।"
          },
          {
            "en": "Two early voices tie the split to other wording. Ibn Kathir, in his Arabic and in the abridged English, reports Ibn Jurayj saying that this is like wa-futihati s-sama'u fa-kanat abwaba, and the heaven is opened and becomes gates (78:19). Ibn Kathir also reports Ibn 'Abbas: munkhariqa, torn through, wa-l-'arshu bi-hidha'iha, and the Throne facing it. The English abridgement renders it as torn apart, with the Throne near it. Neither report says more about the Throne than this, and nothing should be added to it here.",
            "bn": "দুজন প্রাচীন ব্যক্তি এই ফেটে যাওয়াকে কুরআনের অন্য বর্ণনার সঙ্গে মিলিয়েছেন। ইবন কাসীর তাঁর আরবি তাফসীরে এবং সংক্ষিপ্ত ইংরেজি সংস্করণে ইবন জুরাইজের কথা আনেন: এটি সেই আয়াতের মতো, ওয়া ফুতিহাতিস সামাউ ফাকানাত আবওয়াবা, আকাশ খুলে দেওয়া হবে, আর তা হবে বহু দরজা (৭৮:১৯)। ইবন কাসীর ইবন আব্বাস (রাঃ)-এর কথাও আনেন: মুনখারিকা, এফোঁড়-ওফোঁড় ছেঁড়া, ওয়াল ‘আরশু বিহিযাইহা, আর ‘আরশ তার সামনাসামনি। ইংরেজি সংস্করণ বলে, আকাশ ছিঁড়ে যাবে আর ‘আরশ থাকবে তার কাছে। ‘আরশ সম্পর্কে এর বেশি কিছু দুই বর্ণনার কোনোটিতে নেই, তাই এখানেও কিছু যোগ করা ঠিক নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Building Gone Slack",
          "bn": "নড়বড়ে দালানের মতো"
        },
        "p": [
          {
            "en": "Then the verse names the sky's state: fa-hiya yawma'idhin wahiya, for on that Day it is wahiya. Al-Qurtubi explains the word from ordinary speech. The Arabs say waha l-bina'u yahi wahyan fa-huwa wahin when a building has become very weak, and they say kalamun wahin, weak talk, words that do not hold up. Al-Baghawi gives a single word for it, da'ifa, weak. In both, the picture is of something built that once bore weight and no longer can, and that is the picture the verse sets over the whole sky.",
            "bn": "এরপর আয়াতটি আকাশের অবস্থার নাম দেয়: ফাহিয়া ইয়াওমাইযিন ওয়াহিয়া, সেদিন তা হবে ওয়াহিয়া। কুরতুবী শব্দটি বোঝান মানুষের রোজকার কথা থেকে। কোনো দালান খুব দুর্বল হয়ে পড়লে আরবরা বলে, ওয়াহাল বিনাউ ইয়াহী ওয়াহয়ান ফাহুয়া ওয়াহিন। আবার বলে, কালামুন ওয়াহিন, মানে দুর্বল কথা, যা টেকে না। বাগাভী এক শব্দে বলেন, দা‘ঈফা, দুর্বল। দুই ব্যাখ্যাতেই ছবিটা এমন এক নির্মাণের, যা একসময় ভার বইত, এখন আর পারে না। আয়াতটি সেই ছবিটাই বসিয়ে দেয় গোটা আকাশের উপর।"
          },
          {
            "en": "The Muyassar spells the weakness out: da'ifa mustarkhiya, la tamasuka fiha wa-la salaba, weak and slack, with no cohesion in it and no firmness. At-Tabari, among his supporting reports, cites Ibn 'Abbas saying that the verse means mutamazziqa da'ifa, torn to pieces and weak. Ibn 'Abbas's gloss thus holds two ideas in two words, and the abridged English Ibn Kathir does something similar when it renders the verse as frail and torn up. Which of the two ideas the word itself carries is the question of the next section.",
            "bn": "মুয়াসসার দুর্বলতাটা খুলে বলে: দা‘ঈফা মুসতারখিয়া, লা তামাসুকা ফীহা ওয়ালা সালাবা। অর্থাৎ দুর্বল আর ঢিলে, তাতে না আছে জোড়া লেগে থাকার শক্তি, না আছে দৃঢ়তা। তাবারী তাঁর সমর্থক বর্ণনাগুলোর মধ্যে ইবন আব্বাস (রাঃ)-এর কথা আনেন: আয়াতের মানে মুতামাযযিকা দা‘ঈফা, ছিন্নভিন্ন আর দুর্বল। ইবন আব্বাস (রাঃ)-এর ব্যাখ্যা তাই দুই শব্দে দুটি ধারণা ধরে রাখে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণও আয়াতের অনুবাদে কাছাকাছি কাজ করে, দুর্বল ও ছেঁড়া। শব্দটি নিজে এ দুইয়ের কোনটি বহন করে, সে প্রশ্ন পরের অংশে।"
          }
        ]
      },
      {
        "h": {
          "en": "Weak, or Torn Right Through",
          "bn": "দুর্বল, নাকি ছিঁড়ে ফালাফালা"
        },
        "p": [
          {
            "en": "Not every commentator makes wahiya a word of weakness. At-Tabari's own paraphrase of it is munshaqqa mutasaddi'a, split and cracked, and he adds that the people of interpretation spoke along the same lines. Al-Baghawi, after giving weak, quotes al-Farra': wahyuha tashaqququha, its wahy is its splitting. On this reading the two halves of the verse say one thing twice over: the sky splits, and on that Day it stands split. The second half then fixes the sky in the state that the first half described.",
            "bn": "সব তাফসীরকার ওয়াহিয়াকে দুর্বলতার শব্দ হিসেবে নেননি। তাবারীর নিজের ব্যাখ্যা হলো মুনশাক্কা মুতাসাদ্দি‘আ, ফাটা আর চিড় ধরা। তিনি আরও বলেন, তাফসীরের আলেমরা এ ধরনের কথাই বলেছেন। বাগাভী দুর্বল অর্থ দেওয়ার পর ফাররার কথা আনেন: ওয়াহয়ুহা তাশাক্কুকুহা, এর ওয়াহয় মানে এর ফেটে যাওয়া। এ ব্যাখ্যায় আয়াতের দুই অংশ একই কথা দুবার বলে। আকাশ ফেটে যাবে, আর সেদিন তা ফাটা অবস্থাতেই থাকবে। দ্বিতীয় অংশ তখন প্রথম অংশে বলা অবস্থাটাকেই পাকা করে দেয়।"
          },
          {
            "en": "Al-Qurtubi records the same direction under another name. Ibn Shajara, he says, took wahiya to mean mutakharriqa, torn through, from the Arabs' phrase waha s-siqa'u, said of a waterskin when it splits. Al-Qurtubi then quotes one of their proverbs: let go the one whose waterskin has burst, and whose water has been poured out in the open desert. He explains that it is said of a person weak of mind who does not look after himself. The proverb shows how the word moves between tearing and weakness.",
            "bn": "কুরতুবী একই দিকের কথা আরেকজনের নামে আনেন। তিনি বলেন, ইবন শাজারা ওয়াহিয়া মানে নিয়েছেন মুতাখাররিকা, এফোঁড়-ওফোঁড় ছেঁড়া। এটি এসেছে আরবদের কথা ওয়াহাস সিকাউ থেকে, পানির মশক ফেটে গেলে যা বলা হয়। এরপর কুরতুবী তাদের একটি প্রবাদ উদ্ধৃত করেন: যার মশক ফেটে গেছে, খোলা মরুভূমিতে যার পানি ঢেলে পড়েছে, তার পথ ছেড়ে দাও। তিনি বুঝিয়ে দেন, এ কথা বলা হয় এমন লোক সম্পর্কে, যার বুদ্ধি দুর্বল, নিজেকে সামলে রাখতে পারে না। প্রবাদটি দেখায়, শব্দটি কীভাবে ছেঁড়া আর দুর্বলতার মাঝে যাতায়াত করে।"
          },
          {
            "en": "So the fetched sources give two senses for one word. On one side stand al-Qurtubi's first gloss, al-Baghawi's first word and the Muyassar: weak, slack, without firmness. On the other stand at-Tabari's paraphrase, al-Farra' and Ibn Shajara: split, cracked, torn through. Ibn 'Abbas, as at-Tabari and Ibn Kathir report him, appears with torn and weak in one report and torn through in the other. Al-Qurtubi and al-Baghawi each record both senses without rejecting either, and this article leaves the two side by side.",
            "bn": "তাহলে হাতে থাকা উৎসগুলো একটি শব্দের দুটি অর্থ দেয়। একদিকে কুরতুবীর প্রথম ব্যাখ্যা, বাগাভীর প্রথম শব্দ আর মুয়াসসার: দুর্বল, ঢিলে, দৃঢ়তাহীন। অন্যদিকে তাবারীর ব্যাখ্যা, ফাররা আর ইবন শাজারা: ফাটা, চিড় ধরা, এফোঁড়-ওফোঁড় ছেঁড়া। তাবারী আর ইবন কাসীর ইবন আব্বাস (রাঃ)-এর যে কথা আনেন, তার একটিতে আছে ছেঁড়া ও দুর্বল, অন্যটিতে এফোঁড়-ওফোঁড় ছেঁড়া। কুরতুবী আর বাগাভী দুজনেই দুটি অর্থ উল্লেখ করেছেন, কোনোটিকে বাতিল করেননি। এ লেখাও দুটিকে পাশাপাশি রেখে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Heaven Gives Way",
          "bn": "আকাশ কেন ভেঙে পড়ে"
        },
        "p": [
          {
            "en": "Al-Qurtubi also reports two explanations of why this happens, both introduced with it is said. On the first, the sky splits for the descent of the angels who are in it, and he gives as proof 25:25: the day the heaven splits open with the clouds and the angels are sent down. On the same view, the sky, after its firmness, becomes like wool in its weakness, and that too is because the angels come down. On the second, the weakening comes from the terror of the Day of Resurrection.",
            "bn": "এমনটা কেন ঘটবে, কুরতুবী তার দুটি ব্যাখ্যা আনেন, দুটিই 'বলা হয়' কথাটি দিয়ে। প্রথম ব্যাখ্যায়, আকাশে যে ফেরেশতারা আছেন তাঁদের নেমে আসার জন্য আকাশ ফেটে যাবে। প্রমাণ হিসেবে তিনি আনেন ২৫:২৫ আয়াত: যেদিন মেঘমালাসহ আকাশ ফেটে যাবে আর ফেরেশতাদের নামিয়ে দেওয়া হবে। একই মত অনুযায়ী আকাশ তার দৃঢ়তা হারিয়ে দুর্বলতায় হয়ে যাবে পশমের মতো, আর সেটাও ফেরেশতাদের নেমে আসার কারণে। দ্বিতীয় ব্যাখ্যায়, এই দুর্বলতা আসবে কিয়ামত দিবসের ভয়াবহতা থেকে।"
          },
          {
            "en": "At-Tabari, in support of his own reading, brings a report from ad-Dahhak ibn Muzahim, one of the Followers; it is his description, not a saying of the Prophet ﷺ. In it, on the Day of Resurrection Allah gives command to the nearest heaven and its people, and the angels in it come down and surround the earth and all who are on it. Then the second heaven follows, and the third, up to the seventh, until they stand rank behind rank. Ad-Dahhak closes by citing this verse and the one after it.",
            "bn": "তাবারী নিজের ব্যাখ্যার সমর্থনে তাবেঈ দাহহাক ইবন মুযাহিমের একটি বর্ণনা আনেন। এটি দাহহাকের নিজের বিবরণ, নবী ﷺ-এর কথা নয়। তাতে আছে, কিয়ামতের দিন আল্লাহ নিকটতম আকাশ ও তার অধিবাসীদের আদেশ দেবেন। সেখানকার ফেরেশতারা নেমে এসে পৃথিবী আর তার উপরের সবাইকে ঘিরে ফেলবেন। তারপর দ্বিতীয় আকাশ, তারপর তৃতীয়, এভাবে সপ্তম পর্যন্ত, শেষে তাঁরা সারির পেছনে সারি বেঁধে দাঁড়াবেন। দাহহাক বর্ণনা শেষ করেন এই আয়াত আর এর পরের আয়াতটির উল্লেখ করে।"
          },
          {
            "en": "The two explanations in al-Qurtubi are not the same claim. One ties the split to a coming down: the sky opens because what is in it descends. The other ties the weakness to dread: the sky slackens before the terror of that Day. Al-Qurtubi lists both without preferring one, and so does this article. What they share is that the sky does not fail on its own account. On both readings something on that Day acts upon it, and the verse asks the listener to weigh how great that must be.",
            "bn": "কুরতুবীর দুই ব্যাখ্যা একই দাবি নয়। একটি ফেটে যাওয়াকে যুক্ত করে নেমে আসার সঙ্গে: ভেতরে যা আছে তা নামবে বলে আকাশ খুলে যায়। অন্যটি দুর্বলতাকে যুক্ত করে ভয়ের সঙ্গে: সেই দিনের বিভীষিকার সামনে আকাশ ঢিলে হয়ে পড়ে। কুরতুবী কোনোটিকে প্রাধান্য না দিয়ে দুটিই উল্লেখ করেছেন, এ লেখাও তাই করছে। দুইয়ের মধ্যে মিল এটুকু যে আকাশ নিজে নিজে ভেঙে পড়ে না। দুই ব্যাখ্যাতেই সেদিন কিছু একটা তার উপর কাজ করে। সেটা কত বড়, আয়াতটি শ্রোতাকে তা ভেবে দেখতে বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Firmness Lost, Colour Changed",
          "bn": "দৃঢ়তা হারানো, রং বদলানো"
        },
        "p": [
          {
            "en": "As-Sa'di gives the fullest picture, in a single sentence. As for what is done with the sky, he says, it quakes and sways and splits, its colour changes, and it grows weak after that firmness and great strength. That happens, he adds, only because of a tremendous matter that has alarmed it, and a vast and terrifying distress that has weakened it and made it frail. His verb for growing weak, tahi, comes from the same root as the verse's wahiya, and his last verb, awhaha, is from it too.",
            "bn": "সবচেয়ে পূর্ণ ছবিটা দেন সা'দী, একটিমাত্র বাক্যে। তিনি বলেন, আকাশের সঙ্গে যা করা হবে তা এই: আকাশ কেঁপে উঠবে, দুলতে থাকবে, ফেটে যাবে, তার রং বদলে যাবে, আর সেই দৃঢ়তা ও বিপুল শক্তির পর তা দুর্বল হয়ে পড়বে। তিনি যোগ করেন, এর কারণ শুধুই এক বিরাট ব্যাপার, যা আকাশকে অস্থির করে তুলেছে, আর এক ভয়ংকর মহাবিপদ, যা তাকে নড়বড়ে ও দুর্বল করে দিয়েছে। দুর্বল হওয়া বোঝাতে তিনি যে ক্রিয়া ব্যবহার করেন, তাহী, তা আয়াতের ওয়াহিয়া শব্দের একই ধাতু থেকে। তাঁর শেষ ক্রিয়া আওহাহাও সেই ধাতুরই।"
          },
          {
            "en": "Al-Qurtubi and as-Sa'di both set the weakness against what came before: after its firmness, ba'da salabatiha, says al-Qurtubi; after that firmness and great strength, says as-Sa'di. The Muyassar names what will be missing, cohesion and firmness. The verse itself needs only the one word wahiya. The listener supplies the contrast from a lifetime under a sky that has never sagged or cracked over any generation. That is where the verse presses: the thing most taken for granted becomes, on that Day, the thing most visibly undone.",
            "bn": "কুরতুবী আর সা'দী দুজনেই দুর্বলতাকে দাঁড় করান আগের অবস্থার বিপরীতে। কুরতুবী বলেন, বা‘দা সালাবাতিহা, তার দৃঢ়তার পর। সা'দী বলেন, সেই দৃঢ়তা ও বিপুল শক্তির পর। মুয়াসসার বলে দেয় কী থাকবে না: জোড়া লেগে থাকার শক্তি আর দৃঢ়তা। আয়াতের নিজের দরকার শুধু একটি শব্দ, ওয়াহিয়া। বাকি তুলনাটা শ্রোতা নিজেই করে নেয়, কারণ সারাজীবন সে এমন আকাশের নিচে থেকেছে, যা কোনো প্রজন্মের উপর কখনো ঝুলে পড়েনি, ফাটেওনি। আয়াতের চাপ এখানেই। যাকে সবচেয়ে নিশ্চিত ধরে নেওয়া হয়, সেদিন সেটাই সবার চোখের সামনে ভেঙে পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Reports Leave Unsaid",
          "bn": "বর্ণনায় যা বলা হয়নি"
        },
        "p": [
          {
            "en": "Some things in the sources are best left exactly as they are given. Ibn Kathir relays, from Ibn Abi Hatim, a report from 'Ali about the place in the sky where the split will occur. Its chain passes through an unnamed man, described only as a shaykh of Banu Asad, so it is mentioned here and nothing is built on it. Ibn 'Abbas's words about the Throne facing the torn sky are reported as he said them, with no account of how. None of the fetched commentaries offers more, and none of them turns the verse into astronomy.",
            "bn": "উৎসে কিছু কথা যেভাবে এসেছে, ঠিক সেভাবেই রেখে দেওয়া ভালো। ইবন কাসীর ইবন আবী হাতিমের সূত্রে আলী (রাঃ)-এর একটি বর্ণনা আনেন, আকাশের কোন জায়গায় ফাটল ধরবে সে সম্পর্কে। এর সনদে একজন অজ্ঞাত ব্যক্তি আছেন, যাঁর পরিচয় শুধু বনু আসাদের এক শায়খ। তাই এখানে কেবল এর উল্লেখ থাকল, এর উপর কিছু দাঁড় করানো হলো না। ‘আরশ ছেঁড়া আকাশের সামনাসামনি থাকবে, ইবন আব্বাস (রাঃ)-এর এ কথাও যেমন এসেছে তেমনই থাকল, কীভাবে তার কোনো বিবরণ ছাড়া। হাতে থাকা কোনো তাফসীর এর বেশি কিছু বলে না, আর কেউই আয়াতটিকে জ্যোতির্বিদ্যার আলোচনা বানায়নি।"
          },
          {
            "en": "No fetched commentary attaches a sound hadith to this verse, and none gives a cause of revelation for it. The verses around it carry their own subjects. 69:17 places the angels on the sky's sides and the Throne above them; 69:18 says that on that Day people will be presented and nothing hidden will stay hidden; 69:19 begins the handing over of records. Each of those is a scene of its own. This verse holds the moment just before them: the sky has split, and the presentation is about to begin.",
            "bn": "হাতে থাকা কোনো তাফসীর এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি, আর কেউ এর নাযিলের কোনো প্রেক্ষাপটও দেয়নি। আশেপাশের আয়াতগুলোর নিজস্ব বিষয় আছে। ৬৯:১৭ আয়াত ফেরেশতাদের রাখে আকাশের প্রান্তে, আর ‘আরশকে তাঁদের উপরে। ৬৯:১৮ আয়াত বলে, সেদিন মানুষকে হাজির করা হবে, আর কোনো গোপন কথাই গোপন থাকবে না। ৬৯:১৯ আয়াতে শুরু হয় আমলনামা হাতে দেওয়ার পালা। এগুলোর প্রতিটি আলাদা দৃশ্য। এ আয়াত ধরে রাখে তার ঠিক আগের মুহূর্ত: আকাশ ফেটে গেছে, হাজিরা শুরু হতে চলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Roof That Will Not Hold",
          "bn": "যে ছাদ টিকবে না"
        },
        "p": [
          {
            "en": "The surah has already said why its accounts are told. Of the ship that carried the ancestors, 69:12 says it was made a reminder, so that a heeding ear might take it in. The scene that follows can be heard the same way, and this verse brings it home through the sky. Nothing seems more settled than the vault overhead. If, as the commentators say, on that Day it will be split, cracked, slack and without cohesion, then nothing beneath it was ever as permanent as it looked.",
            "bn": "সূরাটি আগেই বলে দিয়েছে, এর ঘটনাগুলো কেন বলা হয়। পূর্বপুরুষদের যে নৌযান বহন করেছিল, তার সম্পর্কে ৬৯:১২ আয়াত বলে, একে বানানো হয়েছে স্মারক, যেন সজাগ কান তা ধরে রাখে। পরের দৃশ্যটাও সেভাবেই শোনা যায়, আর এ আয়াত কথাটা পৌঁছে দেয় আকাশের মাধ্যমে। মাথার উপরের আকাশের চেয়ে স্থির আর কিছু মনে হয় না। তাফসীরকারদের কথামতো সেদিন যদি তা ফেটে যায়, চিড় ধরে, ঢিলে হয়ে পড়ে, জোড়া লেগে থাকার শক্তি হারায়, তবে তার নিচের কোনো কিছুই আসলে তত স্থায়ী ছিল না, যতটা মনে হতো।"
          },
          {
            "en": "The practical question is where a person leans. Money, health, standing and the people around us can feel like a ceiling that will always be there. The verse does not mock them; it only says that the firmest roof in creation will weaken when that Day comes. The fitting response is to build now on what will outlast it: prayer kept, rights paid, wrongs mended, and trust placed in the Lord of that Day. When you look up at a clear sky tonight, let it remind you of this verse as well as of the weather.",
            "bn": "তাহলে আসল প্রশ্ন, মানুষ ভর দেয় কিসের উপর। টাকাপয়সা, স্বাস্থ্য, সম্মান, আশেপাশের মানুষ, এগুলোকে মনে হতে পারে এমন এক ছাদ, যা চিরকাল থাকবে। আয়াতটি এদের নিয়ে উপহাস করে না। শুধু জানিয়ে দেয়, সেই দিন এলে সৃষ্টির সবচেয়ে মজবুত ছাদটাও দুর্বল হয়ে পড়বে। তাই উচিত এখনই এমন কিছুর উপর গড়ে তোলা, যা তার পরেও টিকে থাকবে: নিয়মিত নামায, আদায় করা হক, শুধরে নেওয়া অন্যায়, আর সেই দিনের মালিক রবের উপর ভরসা। আজ রাতে পরিষ্কার আকাশের দিকে তাকালে আবহাওয়ার পাশাপাশি এ আয়াতের কথাও মনে করুন।"
          }
        ]
      }
    ]
  },
  "69:17": {
    "sections": [
      {
        "h": {
          "en": "Two Clauses After the Split",
          "bn": "ফাটলের পর দুটি বাক্য"
        },
        "p": [
          {
            "en": "Wa-l-malaku 'ala arja'iha, wa-yahmilu 'arsha rabbika fawqahum yawma'idhin thamaniya: and the angels are on its edges, and above them, on that Day, eight bear the Throne of your Lord. Nine Arabic words in two clauses. The sky has just split in 69:16, and this verse does not linger on the ruin; it fills the scene. The first clause places the angels, the second places the Throne. Then 69:18 turns to people, who are presented and from whom nothing hidden stays hidden.",
            "bn": "ওয়াল মালাকু আলা আরজাইহা, ওয়া ইয়াহমিলু আরশা রাব্বিকা ফাওকাহুম ইয়াওমাইযিন সামানিয়া: ফেরেশতারা থাকবে তার কিনারায়, আর সেদিন তাদের ঊর্ধ্বে আটজন তোমার রবের আরশ বহন করবে। আরবিতে নয়টি শব্দ, দুটি বাক্য। ঠিক আগের আয়াতে, ৬৯:১৬-এ, আকাশ ফেটে গেছে। এ আয়াত সেই ধ্বংসের উপর থেমে থাকে না, বরং দৃশ্যটা ভরে তোলে। প্রথম বাক্যে ফেরেশতাদের জায়গা, দ্বিতীয় বাক্যে আরশের। তারপর ৬৯:১৮ ফেরে মানুষের দিকে: তাদের হাজির করা হবে, আর তাদের কোনো গোপন কথা গোপন থাকবে না।"
          },
          {
            "en": "The word for angels is singular, al-malak, an angel. Ibn Kathir and al-Qurtubi both call it a name for the kind, so that it means the angels as a whole, and al-Baghawi and the Muyassar simply gloss it as the angels. The pronoun in arja'iha points back to the sky of the verse before, and most fetched glosses take the edges as the sky's edges; one reading, met below, moves them to the earth.",
            "bn": "ফেরেশতার জন্য এখানে শব্দটা একবচন, আল-মালাক, অর্থাৎ একজন ফেরেশতা। ইবন কাসীর ও কুরতুবী দুজনেই একে জাতিবাচক নাম বলেন। তাই এর অর্থ গোটা ফেরেশতাকুল। বাগাভী ও মুয়াসসার সরাসরি অর্থ করেন, ফেরেশতারা। আরজাইহা শব্দের সর্বনাম ফিরে যায় আগের আয়াতের আকাশের দিকে। সংগৃহীত ব্যাখ্যাগুলোর বেশিরভাগ তাই কিনারা বলতে আকাশের কিনারাই বোঝে। একটি ব্যাখ্যা অবশ্য তাঁদের পৃথিবীর প্রান্তে নিয়ে আসে, সে কথা সামনে আসছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Arja': A Word From Hudhayl",
          "bn": "আরজা: হুযাইলের একটি শব্দ"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives the word's pedigree. Arja', he says, means sides and regions in the dialect of Hudhayl. Its singular is raja, written short, and its dual is rajawan, on the pattern of 'asa, a staff, and 'asawan. Al-Baghawi records the same singular and dual. Al-Qurtubi quotes a line of verse that uses the dual, and adds that the word is also said of the rim of a well and of the edge of a grave: the lip of something hollow, where solid ground stops.",
            "bn": "শব্দটার উৎস কুরতুবী জানিয়ে দেন। তাঁর মতে হুযাইল গোত্রের ভাষায় আরজা মানে দিক ও প্রান্ত। এর একবচন রাজা, শেষে হ্রস্ব স্বর, আর দ্বিবচন রাজাওয়ান। গঠনটা আসা (লাঠি) আর আসাওয়ান-এর মতো। বাগাভীও একই একবচন ও দ্বিবচন উল্লেখ করেন। কুরতুবী দ্বিবচনটি ব্যবহার করা এক কবিতার চরণ উদ্ধৃত করেন। তিনি আরও বলেন, কুয়ার কিনারা আর কবরের কিনারাকেও এ নামে ডাকা হয়। মানে ফাঁপা কিছুর মুখ, যেখানে শক্ত মাটি শেষ হয়ে যায়।"
          },
          {
            "en": "That last use fits the scene. In 69:16 the sky has split open; arja' are the parts that border the opening. Al-Baghawi joins the glosses into one phrase: its sides and its regions, what has not split of it. As-Sa'di uses two words of his own, its sides and its corners. The word is plural, and the angels stand on every one of those sides.",
            "bn": "শেষ ব্যবহারটা এ দৃশ্যের সঙ্গে মিলে যায়। ৬৯:১৬-এ আকাশ ফেটে খুলে গেছে। আরজা হলো সেই ফাটলের চারপাশের অংশগুলো। বাগাভী কয়েকটি অর্থ একটি বাক্যে জুড়ে দেন: তার দিকগুলো, তার প্রান্তগুলো, যে অংশ ফাটেনি। সা'দী নিজের ভাষায় দুটি শব্দ ব্যবহার করেন: তার পাশগুলো আর তার কোণগুলো। শব্দটা বহুবচন, আর সেসব দিকের প্রতিটিতে দাঁড়িয়ে আছেন ফেরেশতারা।"
          }
        ]
      },
      {
        "h": {
          "en": "Rims, Gates, or Thinned Places",
          "bn": "কিনারা, দরজা, নাকি পাতলা জায়গা"
        },
        "p": [
          {
            "en": "At-Tabari gathers the early glosses by chain. Mujahid said atrafuha, its edges. Ad-Dahhak, asked directly what arja' means, answered hafatuha, its rims, and Qatada and Sa'id ibn al-Musayyib said the same. Sufyan said nawahiha, its regions, and Ma'mar reports Qatada with that word too, adding of his own, it has reached me that it means its quarters. Ibn Kathir adds al-Hasan al-Basri with a different picture: abwabuha, its gates. The sky, on that reading, has openings, and the angels stand at them.",
            "bn": "প্রাথমিক যুগের ব্যাখ্যাগুলো তাবারী সনদসহ জড়ো করেন। মুজাহিদ বলেন, আতরাফুহা, তার প্রান্তগুলো। দাহহাককে সরাসরি জিজ্ঞেস করা হয়েছিল আরজা মানে কী। তিনি উত্তর দেন, হাফাতুহা, তার কিনারাগুলো। কাতাদা ও সাঈদ ইবনুল মুসাইয়্যিবও তা-ই বলেন। সুফিয়ান বলেন, নাওয়াহীহা, তার অঞ্চলগুলো। মা'মার কাতাদা থেকেও এ শব্দ বর্ণনা করেন, আর নিজের পক্ষ থেকে যোগ করেন: আমার কাছে পৌঁছেছে, এর অর্থ তার দিগন্তগুলো। ইবন কাসীর হাসান বসরীর ভিন্ন এক ছবি আনেন: আবওয়াবুহা, তার দরজাগুলো। এ পাঠে আকাশে খোলা পথ আছে, আর ফেরেশতারা দাঁড়িয়ে আছেন সেগুলোর মুখে।"
          },
          {
            "en": "A second group ties the word to the verse before it. At-Tabari reports Sa'id ibn Jubayr, and through him Ibn 'Abbas, saying: 'ala ma lam yahi minha, on what has not given way of it. The verb is from the same root as wahiya in 69:16, where the sky on that Day is frail. Ibn Kathir carries the same words from Ibn 'Abbas, glosses them as its rim, and names Sa'id ibn Jubayr and al-Awza'i with him.",
            "bn": "আরেক দল শব্দটাকে আগের আয়াতের সঙ্গে বেঁধে দেন। তাবারী সাঈদ ইবন জুবাইর থেকে, আর তাঁর মাধ্যমে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: আলা মা লাম ইয়াহি মিনহা, তার যে অংশ দুর্বল হয়ে ভেঙে পড়েনি তার উপর। ক্রিয়াটি এসেছে ৬৯:১৬-এর ওয়াহিয়া শব্দের ধাতু থেকেই, যেখানে বলা হয়েছে সেদিন আকাশ হবে দুর্বল। ইবন কাসীর ইবন আব্বাস (রাঃ) থেকে একই কথা আনেন, ব্যাখ্যা করেন তার কিনারা বলে, আর তাঁর সঙ্গে সাঈদ ইবন জুবাইর ও আওযাঈর নাম উল্লেখ করেন।"
          },
          {
            "en": "Ar-Rabi' ibn Anas, in Ibn Kathir's Arabic, gives the most visual gloss: on what has grown thin of the sky, looking at the people of the earth. The abridged English renders his phrase as ground to powder, but the Arabic verb istadaqqa means to become thin or narrow. Al-Qurtubi gives Ibn 'Abbas's version as on its edges when it splits, because the sky is their dwelling; al-Mawardi, he notes, thought this was perhaps the view of Mujahid and Qatada as well.",
            "bn": "ইবন কাসীরের আরবিতে রাবী' ইবন আনাসের ব্যাখ্যাটা সবচেয়ে চোখে দেখার মতো: আকাশের যে অংশ পাতলা হয়ে গেছে তার উপর, তাঁরা তাকিয়ে আছেন পৃথিবীবাসীর দিকে। সংক্ষিপ্ত ইংরেজি অনুবাদে এর অর্থ করা হয়েছে, গুঁড়িয়ে যাওয়া অংশ। কিন্তু আরবি ক্রিয়া ইসতাদাক্কা মানে পাতলা বা সরু হয়ে যাওয়া। কুরতুবী ইবন আব্বাস (রাঃ)-এর ভাষ্য দেন এভাবে: আকাশ ফাটলে তাঁরা থাকবেন তার প্রান্তে, কারণ আকাশই তাঁদের আবাস। তিনি জানান, মাওয়ারদীর ধারণা, সম্ভবত এটা মুজাহিদ ও কাতাদারও মত।"
          }
        ]
      },
      {
        "h": {
          "en": "Standing Guard, Then Descending",
          "bn": "পাহারায়, তারপর অবতরণে"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a reading that moves the angels downward. Sa'id ibn Jubayr, he reports, took the meaning to be: the angels are on the rims of the world, that is, they come down to the earth and guard its sides. Al-Baghawi gives ad-Dahhak a version that holds both places in sequence: the angels are on the sky's rim until their Lord commands them, and then they descend and surround the earth and everyone on it.",
            "bn": "কুরতুবী এমন এক ব্যাখ্যা উল্লেখ করেন, যেখানে ফেরেশতারা নিচে নেমে আসেন। তাঁর বর্ণনায় সাঈদ ইবন জুবাইর অর্থ নিয়েছেন: ফেরেশতারা থাকবেন দুনিয়ার কিনারায়, অর্থাৎ তাঁরা পৃথিবীতে নেমে এসে তার প্রান্তগুলো পাহারা দেবেন। বাগাভী দাহহাকের এমন এক ভাষ্য আনেন, যেখানে দুটি জায়গাই পরপর আসে। রব আদেশ না দেওয়া পর্যন্ত ফেরেশতারা থাকবেন আকাশের কিনারায়। তারপর তাঁরা নেমে এসে পৃথিবী আর তার উপরের সবাইকে ঘিরে ফেলবেন।"
          },
          {
            "en": "Al-Qurtubi then lists three further views, each introduced with it is said. When the sky has broken into pieces, the angels stand on those pieces that are not themselves cracked. Or: when people see Hell it terrifies them and they bolt as camels bolt, but they come to no region of the earth without finding angels there, and turn back. Or: the angels on its edges are waiting for what they will be commanded to do, driving the people of the Fire towards it, and greeting and honouring the people of the Garden.",
            "bn": "এরপর কুরতুবী আরও তিনটি মত উল্লেখ করেন, প্রতিটির শুরুতে 'বলা হয়'। এক: আকাশ টুকরো টুকরো হয়ে গেলে ফেরেশতারা দাঁড়াবেন সেসব টুকরোর উপর, যেগুলো নিজেরা ফাটেনি। দুই: মানুষ যখন জাহান্নাম দেখবে, আতঙ্কে উট যেমন ছুটে পালায় তেমনি ছুটবে। কিন্তু পৃথিবীর যে প্রান্তেই যাবে, সেখানেই ফেরেশতাদের দেখবে, আর ফিরে আসবে। তিন: কিনারায় দাঁড়িয়ে ফেরেশতারা অপেক্ষা করছেন কী আদেশ আসে তার জন্য। জাহান্নামীদের সেদিকে হাঁকিয়ে নেওয়া, আর জান্নাতীদের সালাম ও সম্মান জানানো।"
          },
          {
            "en": "Al-Qurtubi's own judgement is that all of this returns to the meaning of Ibn Jubayr's statement. He supports it with two verses: wa-nuzzila l-mala'ikatu tanzila, and the angels are sent down in a great descent (25:25), and the challenge in 55:33 to the company of jinn and men to pass beyond the regions of the heavens and the earth if they can. As-Sa'di, without choosing between places, adds the angels' state: humbled before their Lord, abased before His greatness.",
            "bn": "কুরতুবীর নিজের রায়: এসব কথা শেষে গিয়ে ইবন জুবাইরের কথার অর্থেই ফেরে। এর সমর্থনে তিনি দুটি আয়াত আনেন। একটি ২৫:২৫, ওয়া নুযযিলাল মালাইকাতু তানযীলা, ফেরেশতাদের দলে দলে নামিয়ে দেওয়া হবে। অন্যটি ৫৫:৩৩, যেখানে জিন ও মানুষকে চ্যালেঞ্জ দেওয়া হয়েছে, পারলে আসমান-জমিনের প্রান্ত পেরিয়ে চলে যাও। সা'দী জায়গা নিয়ে কোনো পক্ষ নেন না। তিনি যোগ করেন ফেরেশতাদের অবস্থা: রবের সামনে তাঁরা বিনীত, তাঁর মহিমার সামনে নত।"
          }
        ]
      },
      {
        "h": {
          "en": "Eight Angels, or Eight Ranks",
          "bn": "আটজন ফেরেশতা, নাকি আট সারি"
        },
        "p": [
          {
            "en": "The verse says thamaniya, eight, and names no noun after it. At-Tabari records a difference over what is meant. One group said: eight rows of angels, whose number only Allah knows. He gives it from Ibn 'Abbas by three routes: through Abu Malik, with those very words; through al-'Awfi's chain, as the rows behind the rows; and through 'Ikrima, as eight rows of angels. Ibn Kathir adds Sa'id ibn Jubayr with the same words, and says the like is reported from ash-Sha'bi, 'Ikrima, ad-Dahhak and Ibn Jurayj.",
            "bn": "আয়াত বলে সামানিয়া, আট। এরপর কোনো বিশেষ্য নেই। তাবারী জানান, এর অর্থ নিয়ে মতভেদ আছে। একদল বলেন: ফেরেশতাদের আটটি সারি, যাদের সংখ্যা আল্লাহ ছাড়া কেউ জানে না। এ মত তিনি ইবন আব্বাস (রাঃ) থেকে তিনটি সূত্রে আনেন। আবু মালিকের সূত্রে হুবহু এই কথা। আওফীর সনদে: সারির পেছনে সারি। আর ইকরিমার সূত্রে: ফেরেশতাদের আট সারি। ইবন কাসীর সাঈদ ইবন জুবাইর থেকেও একই কথা আনেন। তিনি বলেন, শা'বী, ইকরিমা, দাহহাক ও ইবন জুরাইজ থেকেও এমন বর্ণিত হয়েছে।"
          },
          {
            "en": "Others said: eight angels. At-Tabari gives this to Ibn Zayd, and al-Qurtubi reports him the same way. Al-Baghawi glosses the word directly as eight angels. The Muyassar says eight of the mighty angels; as-Sa'di says angels of the utmost strength; Ma'arif al-Qur'an says eight angels. Ad-Dahhak, in at-Tabari, reports both views side by side without choosing. Al-Hasan, in al-Qurtubi, declines to fix the figure at all: Allah knows how many they are, whether eight or eight thousand.",
            "bn": "আরেক দল বলেন: আটজন ফেরেশতা। তাবারী এ মত ইবন যায়দের বলে উল্লেখ করেন, কুরতুবীও তাঁর থেকে একইভাবে বর্ণনা করেন। বাগাভী সরাসরি অর্থ করেন আটজন ফেরেশতা। মুয়াসসারে আছে, মহান ফেরেশতাদের আটজন। সা'দী বলেন, চরম শক্তিধর ফেরেশতা। মাআরিফুল কুরআনও বলে আটজন ফেরেশতা। তাবারীর বর্ণনায় দাহহাক দুটি মতই পাশাপাশি রাখেন, কোনোটিকে বেছে নেন না। আর কুরতুবীর বর্ণনায় হাসান সংখ্যাটাই নির্দিষ্ট করতে চান না: আল্লাহই জানেন তাঁরা কতজন, আটজন নাকি আট হাজার।"
          },
          {
            "en": "A third line counts in parts of the angels. Ibn Kathir reports ad-Dahhak from Ibn 'Abbas: the Karubiyyun are eight parts, each kind of them equal in measure to mankind, the jinn, the devils and the angels. Al-Qurtubi gives al-Kalbi's tafsir two ways, eight parts out of nine of the angels, and eight parts out of ten, and al-Mawardi from Ibn 'Abbas as eight parts of nine, the Karubiyyun. This article leaves these positions side by side.",
            "bn": "তৃতীয় এক ধারা গণনা করে ফেরেশতাদের ভাগ ধরে। ইবন কাসীর দাহহাকের সূত্রে ইবন আব্বাস (রাঃ) থেকে আনেন: কারূবিয়্যূন আটটি ভাগ, তাদের প্রতিটি শ্রেণি পরিমাণে মানুষ, জিন, শয়তান ও ফেরেশতাদের সমান। কুরতুবী কালবীর তাফসীর থেকে দুইভাবে আনেন: ফেরেশতাদের নয়টি ভাগের আটটি, আবার দশটি ভাগের আটটি। মাওয়ারদীর সূত্রে ইবন আব্বাস (রাঃ) থেকে আনেন: নয়টি ভাগের আটটি, আর তারাই কারূবিয়্যূন। এ লেখা মতগুলোকে পাশাপাশিই রেখে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Above Whose Heads",
          "bn": "কাদের মাথার উপরে"
        },
        "p": [
          {
            "en": "Fawqahum, above them: but above whom? Al-Baghawi says above their heads, meaning the bearers, and al-Qurtubi also gives above their heads. Al-Qurtubi then records two alternatives, each with it is said: the bearers of the Throne are above the angels who stand on the sky's edges, or the Throne is above the people of the Resurrection. He also reports as-Suddi: the bearing angels carry the Throne above them, and none carries the bearers of the Throne except Allah.",
            "bn": "ফাওকাহুম, তাদের ঊর্ধ্বে। কিন্তু কাদের ঊর্ধ্বে? বাগাভী বলেন, তাদের মাথার উপরে, মানে বহনকারীদের মাথার উপরে। কুরতুবীও বলেন, তাদের মাথার উপরে। তারপর তিনি দুটি বিকল্প মত আনেন, প্রতিটির শুরুতে 'বলা হয়'। এক: আরশ বহনকারীরা থাকবেন কিনারায় দাঁড়ানো ফেরেশতাদের ঊর্ধ্বে। দুই: আরশ থাকবে কিয়ামতের সমবেত মানুষের ঊর্ধ্বে। তিনি সুদ্দীর কথাও বর্ণনা করেন: বহনকারী ফেরেশতারা আরশ বহন করেন নিজেদের ঊর্ধ্বে, আর আরশ বহনকারীদের বহন করেন কেবল আল্লাহ।"
          },
          {
            "en": "Which throne is meant? Ibn Kathir opens the question and closes it with humility. It may be, he says, the great Throne, or it may be a throne set down on the earth on the Day of Resurrection for the deciding of judgement, and Allah knows best what is right. As-Sa'di ties the bearing to a purpose: it is when He comes to decide between His servants and judge among them with His justice, His equity and His grace.",
            "bn": "কোন আরশের কথা বলা হচ্ছে? ইবন কাসীর প্রশ্নটা তোলেন, আর বিনয়ের সঙ্গে শেষ করেন। তাঁর মতে এটা হতে পারে মহান আরশ, আবার হতে পারে কিয়ামতের দিন বিচার মীমাংসার জন্য পৃথিবীতে স্থাপিত এক আসন। আর সঠিক কোনটি, আল্লাহই ভালো জানেন। সা'দী বহনের সঙ্গে একটা উদ্দেশ্য যুক্ত করেন: এটা তখন, যখন তিনি বান্দাদের মধ্যে ফয়সালা করতে আসবেন, তাঁর ইনসাফ, ন্যায় ও অনুগ্রহ দিয়ে তাদের বিচার করবেন।"
          },
          {
            "en": "On the Throne itself, the sources hold back. Al-Qurtubi notes that the Throne is attributed to Allah as the House is attributed to Him, and the House is not for dwelling in; so too the Throne. Ma'arif al-Qur'an says that what the Throne is, its reality, form and shape, and how the angels carry it, are matters beyond human intellect. The Companions, their pupils and the righteous elders, it says, believed in such matters and did not question them. This article takes no further position on the Throne.",
            "bn": "আরশ নিয়ে উৎসগুলো সংযত। কুরতুবী বলেন, আরশকে আল্লাহর দিকে সম্পর্কিত করা হয়েছে যেভাবে কাবাঘরকে তাঁর ঘর বলা হয়। অথচ সে ঘর বসবাসের জন্য নয়, আরশও তেমনি। মাআরিফুল কুরআন বলে, আরশ কী, তার হাকীকত, আকার-আকৃতি কেমন, ফেরেশতারা তা কীভাবে বহন করেন, এসব মানুষের বুদ্ধির নাগালের বাইরে। সাহাবায়ে কেরাম, তাঁদের শিষ্যরা আর সালাফে সালেহীন এসব বিষয়ে ঈমান এনেছেন, প্রশ্ন তোলেননি। এ লেখা আরশ নিয়ে এর বেশি কোনো অবস্থান নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports Noted, Not Relied On",
          "bn": "উল্লেখমাত্র, ভিত্তি নয়"
        },
        "p": [
          {
            "en": "The commentaries gather many reports about the bearers, most without a chain or grading. At-Tabari carries, from Ibn Zayd and from Ibn Ishaq, words they raise to the Prophet ﷺ about how many bear the Throne now and how many on that Day; Ibn Ishaq introduces his with it has reached us. Al-Qurtubi relays the same theme from ath-Tha'labi, and from al-Mawardi through Abu Hurayra. Ma'arif al-Qur'an speaks of it as some of the Prophetic narratives. None of the fetched texts grades these, so they are mentioned here and nothing is built on them.",
            "bn": "বহনকারীদের নিয়ে তাফসীরগুলোতে অনেক বর্ণনা জমা হয়েছে, বেশিরভাগই সনদ বা মান ছাড়া। তাবারী ইবন যায়দ ও ইবন ইসহাক থেকে এমন কথা আনেন, যা তাঁরা নবী ﷺ-এর দিকে সম্পর্কিত করেন: এখন কতজন আরশ বহন করেন আর সেদিন কতজন করবেন। ইবন ইসহাক শুরুতেই বলেন, আমাদের কাছে পৌঁছেছে। কুরতুবী একই বিষয় সা'লাবী থেকে, আর মাওয়ারদীর সূত্রে আবু হুরায়রা (রাঃ) থেকে আনেন। মাআরিফুল কুরআন একে বলে, কিছু হাদীসের বর্ণনা। সংগৃহীত কোনো লেখায় এগুলোর মান নির্ণয় নেই। তাই এখানে শুধু উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হলো না।"
          },
          {
            "en": "The same holds for the rest. Ibn Zayd's long account of the bearers at their creation comes with it has reached us and no chain. Reports from al-'Abbas ibn 'Abd al-Muttalib about the bearers' form appear in Ibn Kathir, al-Baghawi and al-Qurtubi; the article on 40:7 discusses that narration and at-Tirmidhi's grading, and also the lines of Umayya ibn Abi as-Salt. Jabir's narration on the size of one bearer, which Ibn Kathir brings here, is treated there too. Four faces, 'Abdullah ibn 'Amr and Maysara are likewise noted only, and no fetched commentary gives a cause of revelation.",
            "bn": "বাকিগুলোর বেলায়ও একই কথা। বহনকারীদের সৃষ্টির সময় নিয়ে ইবন যায়দ যে দীর্ঘ বিবরণ দেন, তা আসে 'আমাদের কাছে পৌঁছেছে' বলে, কোনো সনদ ছাড়া। বহনকারীদের আকৃতি নিয়ে আব্বাস ইবন আব্দিল মুত্তালিব (রাঃ)-এর বর্ণনা ইবন কাসীর, বাগাভী ও কুরতুবীতে আছে। ৪০:৭-এর লেখায় সে বর্ণনা, তিরমিযীর দেওয়া মান আর উমাইয়া ইবন আবিস সালতের কবিতার চরণ নিয়ে আলোচনা আছে। একজন বহনকারীর আকার নিয়ে জাবির (রাঃ)-এর যে বর্ণনা ইবন কাসীর এখানে আনেন, তার আলোচনাও সেখানে আছে। চারটি চেহারা, আব্দুল্লাহ ইবন আমর (রাঃ) আর মাইসারার বর্ণনাও একইভাবে শুধু উল্লেখ করা হলো। সংগৃহীত কোনো তাফসীর এ আয়াতের শানে নুযূলও উল্লেখ করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Scene Set for Judgement",
          "bn": "বিচারের জন্য সাজানো মঞ্চ"
        },
        "p": [
          {
            "en": "Read with its neighbours, the verse is a hinge. Before it, the Horn, the crushed mountains and the split sky; after it, every person brought forward with nothing hidden, and the records handed out from 69:19. Between them stands this ordered picture: angels on every side, the Throne borne above. The commentators differ over the edges, the number and the referent of above them. On one thing they agree: the scene is set for the Lord to judge.",
            "bn": "আশপাশের আয়াতগুলোর সঙ্গে মিলিয়ে পড়লে এ আয়াত এক সংযোগস্থল। আগে সিঙ্গা, চূর্ণ পাহাড় আর ফেটে যাওয়া আকাশ। পরে প্রত্যেক মানুষকে হাজির করা, কোনো কিছু গোপন না থাকা, আর ৬৯:১৯ থেকে আমলনামা হাতে তুলে দেওয়া। মাঝখানে এই সুশৃঙ্খল ছবি: চারদিকে ফেরেশতা, উপরে বহন করা আরশ। কিনারা কী, সংখ্যাটা কী, কাদের ঊর্ধ্বে, এসব নিয়ে তাফসীরকারদের মতভেদ আছে। কিন্তু একটি বিষয়ে তাঁরা একমত: রবের বিচারের জন্যই মঞ্চ সাজানো হয়েছে।"
          },
          {
            "en": "As-Sa'di's picture of the angels on the edges, humbled before their Lord and abased before His greatness, is what a reader can carry most directly. The verse does not invite curiosity about dimensions; it shows creatures of great strength standing in submission. A reader who will be presented in that scene can begin the same posture now: obedience to what is commanded, humility before what is not explained, and readiness for the reckoning that 69:18 announces.",
            "bn": "কিনারায় দাঁড়ানো ফেরেশতাদের যে ছবি সা'দী আঁকেন, রবের সামনে বিনীত, তাঁর মহিমার সামনে নত, পাঠক এটাই সবচেয়ে সরাসরি নিজের জীবনে নিতে পারেন। আয়াত মাপজোখ নিয়ে কৌতূহল জাগাতে আসেনি। দেখায় প্রবল শক্তিধর সৃষ্টিদের, যারা আনুগত্যে দাঁড়িয়ে আছে। যে পাঠককে এই দৃশ্যেই হাজির করা হবে, সে এখনই সেই ভঙ্গি শুরু করতে পারে। আদেশ মানা, যা ব্যাখ্যা করা হয়নি তার সামনে বিনয়, আর ৬৯:১৮ যে হিসাবের ঘোষণা দেয় তার জন্য প্রস্তুতি।"
          }
        ]
      }
    ]
  },
  "69:18": {
    "sections": [
      {
        "h": {
          "en": "The Scene Says 'You'",
          "bn": "দৃশ্যের ভেতর হঠাৎ ‘তোমরা’"
        },
        "p": [
          {
            "en": "Yawma'idhin tu'raduna la takhfa minkum khafiya: that Day you will be presented; nothing hidden of you will stay hidden. For five verses no human being has come into view. The Horn sounds, the earth and mountains are crushed, the Event occurs, the sky splits, the angels stand at its edges. Then people arrive, and they arrive as 'you'. At-Tabari hears a call in it: on that Day, O people, you are presented to your Lord. Al-Muyassar calls out to the same listeners and adds the purpose, for reckoning and recompense.",
            "bn": "ইয়াওমাইযিন তু'রাদূনা লা তাখফা মিনকুম খাফিয়া: সেদিন তোমাদের হাজির করা হবে, তোমাদের কোনো গোপন জিনিসই গোপন থাকবে না। আগের পাঁচটি আয়াতে একজন মানুষও চোখে পড়েনি। শিঙ্গা বাজে, জমিন আর পাহাড় চুরমার হয়, মহাঘটনা ঘটে যায়, আকাশ ফাটে, ফেরেশতারা দাঁড়ান তার কিনারায়। তারপর মানুষ আসে, আর আসে ‘তোমরা’ হয়ে। তাবারী এখানে একটা ডাক শোনেন: হে মানুষ, সেদিন তোমাদের পেশ করা হবে তোমাদের রবের কাছে। মুয়াসসারও একই শ্রোতাদের ডেকে উদ্দেশ্যটা বলে দেয়, হিসাব আর প্রতিদানের জন্য।"
          },
          {
            "en": "By our own count, the word yawma'idhin, that Day, stands in four verses running, from 69:15 to 69:18. In the first three it dates the Event, the weakness of the sky and the bearing of the Throne. In the fourth it dates something that happens to us. To whom are we presented? The verse leaves it unsaid, and al-Qurtubi, al-Baghawi and as-Sa'di all supply the same short answer: to Allah. Where the angels stand is told in the reflection on 69:17, and what is handed out afterwards in the one on 69:19.",
            "bn": "আমাদের গণনায় ইয়াওমাইযিন, অর্থাৎ সেদিন, শব্দটি পরপর চারটি আয়াতে এসেছে, ৬৯:১৫ থেকে ৬৯:১৮ পর্যন্ত। প্রথম তিনবার তা মহাঘটনার, আকাশ দুর্বল হওয়ার আর আরশ বহনের দিনক্ষণ জানায়। চতুর্থবার জানায় এমন কিছুর, যা ঘটবে আমাদের সঙ্গে। হাজির করা হবে কার কাছে? আয়াতে তা বলা নেই। কুরতুবী, বাগাভী আর সা'দী তিনজনই একই ছোট উত্তর জুড়ে দেন: আল্লাহর কাছে। ফেরেশতারা কোথায় দাঁড়াবেন তা আছে ৬৯:১৭ আয়াতের আলোচনায়, আর এরপর হাতে কী দেওয়া হবে তা আছে ৬৯:১৯ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing New for Him to Learn",
          "bn": "তাঁর নতুন করে জানার কিছু নেই"
        },
        "p": [
          {
            "en": "We usually present a thing so that somebody can find out about it: goods to a buyer, papers to an official. Al-Qurtubi closes that door at once. This is not a presenting by which Allah comes to know what He did not know. Its meaning, he says, is the reckoning, and the confirming of people's deeds to them so that they can be repaid. As evidence that the presenting is to Allah he quotes 18:48, and they are presented before your Lord in rows.",
            "bn": "আমরা সাধারণত কিছু পেশ করি যাতে কেউ তা জেনে নিতে পারে: ক্রেতার সামনে পণ্য, কর্মকর্তার সামনে কাগজপত্র। কুরতুবী এ ধারণার দরজা শুরুতেই বন্ধ করে দেন। এ হাজিরা এমন নয় যে আল্লাহ আগে যা জানতেন না তা এখন জানবেন। তাঁর মতে এর অর্থ হিসাব, আর মানুষের আমল তাদের সামনে সাব্যস্ত করা, যাতে প্রতিদান দেওয়া যায়। হাজিরা যে আল্লাহরই কাছে, তার দলিল হিসেবে তিনি ১৮:৪৮ আয়াত আনেন: আর তাদের পেশ করা হবে আপনার রবের সামনে সারি বেঁধে।"
          },
          {
            "en": "Ibn Kathir writes: you are presented to the Knower of the secret and the private talk, from whom nothing in your affairs is hidden. He knows what shows, what is kept secret and what lies in the conscience. That, he says, is why the verse goes on to say that nothing will stay hidden. At-Tabari's reason is close to it: He knows all of you and encompasses you all. Ma'arif al-Qur'an adds that nothing is concealed from His knowledge and sight even today.",
            "bn": "ইবন কাসীর লেখেন, তোমাদের পেশ করা হবে তাঁর কাছে, যিনি গোপন কথা আর কানাকানি জানেন, তোমাদের কোনো ব্যাপারই যাঁর অজানা নয়। যা প্রকাশ্য, যা গোপন, যা মনের গভীরে, সবই তিনি জানেন। তাঁর কথায়, এ কারণেই আয়াত এরপর বলছে, কোনো গোপন জিনিস গোপন থাকবে না। তাবারীর দেওয়া কারণও এ রকম: তিনি তোমাদের সবাইকে জানেন, সবাইকে ঘিরে আছেন। আর মাআরিফুল কুরআন মনে করিয়ে দেয়, তাঁর জ্ঞান আর দৃষ্টি থেকে আজও কিছু গোপন নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Deeds, Persons, or Coverings",
          "bn": "আমল, মানুষ, নাকি আবরণ"
        },
        "p": [
          {
            "en": "What exactly is the khafiya, the hidden thing? One answer is deeds. Al-Qurtubi opens with it: He knows everything of what you did. He then names Ibn Shajara, for whom khafiya here carries the sense of khafiyya, something concealed, meaning what people used to conceal of their deeds. Al-Baghawi fills in the missing noun the same way and reads it as a hidden act. On this answer the word covers whatever was done behind a closed door, and by itself it does not say whether the act was good or bad.",
            "bn": "খাফিয়া, অর্থাৎ গোপন জিনিসটা, আসলে কী? এক উত্তর: আমল। কুরতুবী এটা দিয়েই শুরু করেন: তোমরা যা করেছ তার সবই তিনি জানেন। তারপর তিনি ইবন শাজারার নাম নেন। তাঁর কাছে এখানে খাফিয়া মানে খাফিয়্যা, লুকানো জিনিস, অর্থাৎ মানুষ তাদের আমলের যা কিছু লুকাত। বাগাভীও উহ্য শব্দটি একইভাবে পূরণ করেন, পড়েন গোপন কাজ বলে। এ উত্তরে শব্দটির ভেতরে বন্ধ দরজার আড়ালে করা সব কাজই পড়ে। কাজটা ভালো ছিল না মন্দ, শব্দটি নিজে তা বলে না।"
          },
          {
            "en": "Another answer is persons. Under 'it is said', al-Qurtubi has: no human being is hidden from Him, so nobody is left who is not called to account. Al-Kalbi, in al-Baghawi, keeps it broad: nothing of you is hidden from Allah. As-Sa'di joins the two answers, for he says that nothing stays hidden, neither of your bodies nor of your deeds, since Allah knows the unseen and the seen. Read this way, the verse is also about being found: no one is overlooked in that crowd.",
            "bn": "আরেক উত্তর: মানুষ নিজে। কুরতুবী ‘বলা হয়েছে’ বলে আনেন: কোনো মানুষই তাঁর কাছে গোপন নয়, তাই হিসাবের বাইরে কেউ থেকে যাবে না। বাগাভীর উদ্ধৃতিতে কালবী কথাটা খোলা রাখেন: তোমাদের কিছুই আল্লাহর কাছে গোপন নয়। সা'দী দুই উত্তরকে এক করেন। তিনি বলেন, কিছুই গোপন থাকবে না, না তোমাদের শরীরের, না তোমাদের আমলের, কারণ আল্লাহ দৃশ্য-অদৃশ্য সবই জানেন। এভাবে পড়লে আয়াতটি খুঁজে পাওয়ার কথাও বলে। সেই ভিড়ে কেউ নজর এড়িয়ে যায় না।"
          },
          {
            "en": "Al-Qurtubi has two more. 'Abdullah ibn 'Amr ibn al-'As (RA) said that the believer will not be hidden from the disbeliever, nor the righteous from the wicked; what comes into the open, as we understand it, is who is who. Others say that no nakedness of yours will be covered, and al-Qurtubi sets beside this the Prophet's ﷺ words about people being gathered barefoot and naked. 'A'isha's (RA) question about that gathering, and the answer she was given, are in the reflection on 80:37. Al-Qurtubi lists these views without choosing, and no choice is made here.",
            "bn": "কুরতুবীর কাছে আরও দুটি মত আছে। আবদুল্লাহ ইবন আমর ইবনুল আস (রাঃ) বলেন, মুমিন কাফিরের কাছ থেকে আড়ালে থাকবে না, নেককারও পাপাচারীর কাছ থেকে না। আমরা যেমন বুঝি, এ মতে প্রকাশ পাবে কার পরিচয় কী। অন্যরা বলেন, তোমাদের কোনো সতর ঢাকা থাকবে না। এর পাশে কুরতুবী নবী ﷺ-এর সেই কথা রাখেন, মানুষকে খালি পায়ে, বস্ত্রহীন অবস্থায় জড়ো করা হবে। সেই সমাবেশ নিয়ে আয়েশা (রাঃ)-এর প্রশ্ন আর তার উত্তর আছে ৮০:৩৭ আয়াতের আলোচনায়। কুরতুবী মতগুলো পরপর রাখেন, একটিও বেছে নেন না। এখানেও বাছা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Takhfa and Yakhfa",
          "bn": "তাখফা আর ইয়াখফা"
        },
        "p": [
          {
            "en": "The verb is recited in two ways. Hamza and al-Kisa'i read la yakhfa, with the letter ya; the other readers read la takhfa, with ta. Al-Baghawi gives those two names; al-Qurtubi says the Kufans apart from 'Asim. The question behind it is grammatical. Khafiya is a feminine noun in Arabic, so should its verb carry the feminine mark? Neither commentator draws any difference of meaning from the two readings. In both, what was hidden does not stay so.",
            "bn": "ক্রিয়াটি দুভাবে পড়া হয়। হামযা আর কিসাঈ পড়েন লা ইয়াখফা, শুরুতে ‘ইয়া’। বাকি কারীরা পড়েন লা তাখফা, শুরুতে ‘তা’। নাম দুটি বাগাভী দেন, কুরতুবী বলেন আসিম ছাড়া কুফার কারীরা। পেছনের প্রশ্নটা ব্যাকরণের। আরবিতে খাফিয়া স্ত্রীবাচক শব্দ, তাহলে তার ক্রিয়াতেও কি স্ত্রীবাচক চিহ্ন থাকবে? দুই পাঠ থেকে অর্থের কোনো তফাত দুই মুফাসসিরের কেউই বের করেন না। দুটিতেই যা লুকানো ছিল, তা আর লুকানো থাকে না।"
          },
          {
            "en": "Al-Qurtubi records who preferred what, and why. For the ya he explains that the word is feminine only in grammar, not in nature, and compares 11:67, where the verb before as-sayha, the Cry, also comes without the feminine mark. Abu 'Ubayd chose this reading, because the word minkum stands between the verb and its noun. Abu Hatim chose the ta, because khafiya is feminine. Al-Qurtubi sets the two preferences side by side and leaves them there.",
            "bn": "কে কোনটি পছন্দ করেছেন আর কেন, কুরতুবী তা লিখে রাখেন। ‘ইয়া’র পক্ষে তাঁর ব্যাখ্যা: শব্দটি স্ত্রীবাচক শুধু ব্যাকরণে, বাস্তবে নয়। তুলনায় তিনি আনেন ১১:৬৭, যেখানে আস-সাইহা, অর্থাৎ বিকট আওয়াজ, শব্দটির আগের ক্রিয়াতেও স্ত্রীবাচক চিহ্ন নেই। আবু উবাইদ এই পাঠ বেছে নেন, কারণ ক্রিয়া আর তার বিশেষ্যের মাঝখানে মিনকুম শব্দটি এসে গেছে। আবু হাতিম বেছে নেন ‘তা’, কারণ খাফিয়া স্ত্রীবাচক। কুরতুবী দুটি পছন্দ পাশাপাশি রেখে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Ground With No Hiding Place",
          "bn": "লুকানোর জায়গা নেই যে মাটিতে"
        },
        "p": [
          {
            "en": "If nothing is hidden from Allah today, why does the verse speak of that Day? Ma'arif al-Qur'an raises the point and answers with a 'probably'. The whole ground of the gathering will be levelled into one plain surface. There will be no caves or mountains, buildings or houses, no screen of trees, and these are what people hide behind in this world. Earlier, in 69:14, the earth and the mountains were crushed with a single blow. On this explanation the surah has already cleared away the hiding places before it says that nobody can hide.",
            "bn": "আজও যদি আল্লাহর কাছে কিছু গোপন না থাকে, তাহলে আয়াত আলাদা করে সেদিনের কথা বলে কেন? মাআরিফুল কুরআন প্রশ্নটা তোলে, আর উত্তর দেয় ‘সম্ভবত’ বলে। হাশরের পুরো মাঠ সমান করে দেওয়া হবে। সেখানে গুহা নেই, পাহাড় নেই, দালান বা ঘর নেই, গাছের আড়ালও নেই। দুনিয়ায় মানুষ তো এসবের পেছনেই লুকায়। এর আগে, ৬৯:১৪ আয়াতে, জমিন আর পাহাড় একটি আঘাতে চুরমার হয়েছে। এ ব্যাখ্যা ধরলে, কেউ লুকাতে পারবে না বলার আগেই সূরাটি লুকানোর জায়গাগুলো সরিয়ে ফেলেছে।"
          },
          {
            "en": "As-Sa'di paints the same plain with people on it. The servants are gathered barefoot, naked and uncircumcised on level ground, where the caller makes them hear and sight passes through them all; then Allah repays them for what they did. That, he says, is why the next verses turn to how the repayment takes place. A similar plain is pictured at 20:107 and at 40:16, and each has its own reflection. What our verse adds is the order: first the presenting, and then, in 69:19, the book in the hand.",
            "bn": "সা'দী সেই একই মাঠ আঁকেন, এবার মানুষসহ। বান্দাদের জড়ো করা হবে খালি পায়ে, বস্ত্রহীন, খতনাবিহীন অবস্থায়, সমতল এক জমিনে। সেখানে আহ্বানকারীর ডাক সবার কানে পৌঁছাবে, দৃষ্টি সবাইকে ভেদ করে যাবে। তারপর আল্লাহ তাদের কাজের প্রতিদান দেবেন। তিনি বলেন, এ জন্যই পরের আয়াতগুলোতে প্রতিদান কীভাবে দেওয়া হবে সে কথা আসে। এ রকম মাঠের ছবি আছে ২০:১০৭ আর ৪০:১৬ আয়াতেও, দুটিরই আলাদা আলোচনা আছে। আমাদের আয়াত জানায় ক্রমটা: আগে হাজিরা, তারপর ৬৯:১৯ আয়াতে হাতে আমলনামা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Report Its Collector Questioned",
          "bn": "যে বর্ণনা নিয়ে সংকলকেরই আপত্তি"
        },
        "p": [
          {
            "en": "Most of the commentaries read here bring one report to this verse, about people being presented three times on that Day. At-Tirmidhi records it (2425) through al-Hasan from Abu Hurayra (RA), and says in the same place that it is not sound, because al-Hasan did not hear from Abu Hurayra. He then mentions the route through al-Hasan from Abu Musa (RA) and says the same of that one. Ibn Majah has the Abu Musa route (4277) and adds no grading. So the report is only mentioned here, and its details are left out.",
            "bn": "এখানে পড়া বেশির ভাগ তাফসীর এ আয়াতে একটি বর্ণনা আনে, সেদিন মানুষকে তিনবার হাজির করার কথা। তিরমিযী এটি এনেছেন (২৪২৫) হাসানের সূত্রে আবু হুরায়রা (রাঃ) থেকে। সেখানেই তিনি বলে দেন, এটি সহীহ নয়, কারণ হাসান আবু হুরায়রা থেকে শোনেননি। এরপর তিনি হাসানের সূত্রে আবু মূসা (রাঃ)-এর বর্ণনাটির উল্লেখ করেন, আর সেটি নিয়েও একই কথা বলেন। ইবন মাজাহ আবু মূসার সূত্রটি এনেছেন (৪২৭৭), কোনো মান উল্লেখ করেননি। তাই এখানে বর্ণনাটির শুধু উল্লেখ রইল, খুঁটিনাটি বাদ থাকল।"
          },
          {
            "en": "The commentators handle it in different ways. Al-Qurtubi quotes it and passes on at-Tirmidhi's verdict with it. At-Tabari introduces it with 'it is said'. He gives it as the words of Abu Musa (RA) and of 'Abdullah (RA), not raised to the Prophet ﷺ, and then from Qatada, who says only that it was mentioned to them from the Prophet ﷺ. The verse itself says that we will be presented and nothing will be hidden; it does not say how many times.",
            "bn": "মুফাসসিরেরা একে নিয়েছেন নানাভাবে। কুরতুবী বর্ণনাটি উদ্ধৃত করে সঙ্গে তিরমিযীর রায়ও জানিয়ে দেন। তাবারী শুরু করেন ‘বলা হয়েছে’ বলে। তিনি এটি আনেন আবু মূসা (রাঃ) ও আবদুল্লাহ (রাঃ)-এর নিজের কথা হিসেবে, নবী ﷺ পর্যন্ত না তুলে। তারপর আনেন কাতাদা থেকে, যিনি শুধু বলেন, নবী ﷺ থেকে তাঁদের কাছে এ কথা উল্লেখ করা হয়েছে। আয়াত নিজে বলে, আমাদের হাজির করা হবে, কিছুই গোপন থাকবে না। কতবার, তা বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Dress for the Greatest Presenting",
          "bn": "সবচেয়ে বড় হাজিরার জন্য সাজ"
        },
        "p": [
          {
            "en": "Ibn Kathir brings a saying of 'Umar ibn al-Khattab (RA) that ends by reciting this very verse. He cites it from Ibn Abi ad-Dunya with its chain and does not grade it: \"Call yourselves to account before you are called to account, and weigh yourselves before you are weighed, for it will be lighter on you in the reckoning tomorrow that you call yourselves to account today; and adorn yourselves for the greatest presenting: that Day you will be presented, nothing hidden of you will stay hidden.\" (our translation) These are 'Umar's own words, not a hadith of the Prophet ﷺ.",
            "bn": "ইবন কাসীর উমর ইবনুল খাত্তাব (রাঃ)-এর একটি কথা আনেন, যা শেষ হয় ঠিক এই আয়াত পড়ে। তিনি এটি নেন ইবন আবিদ দুনিয়া থেকে, সনদসহ, কোনো মান না জানিয়ে: \"তোমাদের হিসাব নেওয়ার আগে নিজেরাই নিজেদের হিসাব নাও, তোমাদের ওজন করার আগে নিজেরাই নিজেদের ওজন করো। কারণ আজ নিজেদের হিসাব নিলে কাল হিসাব তোমাদের জন্য হালকা হবে। আর সবচেয়ে বড় হাজিরার জন্য নিজেদের সাজাও: সেদিন তোমাদের হাজির করা হবে, তোমাদের কোনো গোপন জিনিসই গোপন থাকবে না।\" (আমাদের অনুবাদ) এ উমরের নিজের কথা, নবী ﷺ-এর হাদীস নয়।"
          },
          {
            "en": "At-Tirmidhi also mentions a shorter form of it in his collection, after hadith 2459, with the words 'it is related from 'Umar' and no chain. People dress with care for a day when they will be looked at, and 'Umar (RA) tells them to dress for this one. He does not say with what. Since he has just spoken of accounts and weighing, we take him to mean deeds put in order. Its opening words are also in the reflection on 59:18 and 59:19, where Ibn Kathir names no one for them.",
            "bn": "তিরমিযীও তাঁর সংকলনে ২৪৫৯ নম্বর হাদীসের পর কথাটির একটি ছোট রূপ উল্লেখ করেন, ‘উমর থেকে বর্ণিত আছে’ বলে, সনদ ছাড়া। যেদিন লোকে তাকাবে, সেদিনের জন্য মানুষ যত্ন করে সাজে। উমর (রাঃ) বলছেন এই দিনটির জন্য সাজতে। কী দিয়ে, তা তিনি বলেননি। ঠিক আগেই তিনি হিসাব আর ওজনের কথা বলেছেন, তাই আমরা বুঝি, আমল গুছিয়ে নেওয়ার কথাই বলছেন। কথাটির শুরুর অংশ ৫৯:১৮ ও ৫৯:১৯ আয়াতের আলোচনাতেও আছে, সেখানে ইবন কাসীর কারও নাম বলেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Secret Sin, Secret Good, Secret Hurt",
          "bn": "গোপন গুনাহ, গোপন নেকি, গোপন কষ্ট"
        },
        "p": [
          {
            "en": "Someone carrying a secret sin may find this verse hard to read. Two general narrations in Sahih al-Bukhari, which do not mention it, belong beside it. In one (4939), 'A'isha (RA) asks about the easy reckoning, and the Prophet ﷺ explains it as the presenting, in Arabic al-'ard, from the same root as our verb; the wording, warning included, is in the reflection on 84:6. In the other (2441), from Ibn 'Umar (RA), Allah screens a believer, has him own his sins, and forgives what He had covered in the world; the wording is at 69:19. To be known completely and still be forgiven is possible.",
            "bn": "যিনি গোপন কোনো গুনাহ বয়ে বেড়াচ্ছেন, তাঁর কাছে এ আয়াত কঠিন লাগতে পারে। সহীহ বুখারীর দুটি সাধারণ বর্ণনা এর পাশে রাখা যায়, যদিও সেগুলোতে এ আয়াতের উল্লেখ নেই। একটিতে (৪৯৩৯) আয়েশা (রাঃ) সহজ হিসাব নিয়ে প্রশ্ন করেন। নবী ﷺ বুঝিয়ে দেন, তা হলো হাজিরা, আরবিতে আল-আরদ, আমাদের ক্রিয়াটির একই ধাতুর শব্দ। সতর্কবাণীসহ ভাষ্যটি আছে ৮৪:৬ আয়াতের আলোচনায়। অন্যটিতে (২৪৪১), ইবন উমর (রাঃ)-এর বর্ণনায়, আল্লাহ এক মুমিনকে আড়াল করে তার গুনাহ স্বীকার করান, আর দুনিয়ায় যা ঢেকে রেখেছিলেন তা মাফ করে দেন। ভাষ্যটি আছে ৬৯:১৯ আয়াতে। সবটুকু জানা থাকার পরও মাফ পাওয়া সম্ভব।"
          },
          {
            "en": "Good can be hidden too. In Sahih Muslim (2965), Sa'd ibn Abi Waqqas (RA) reports that he heard the Messenger of Allah ﷺ say: \"Allah loves the servant who is God-conscious and is free from want and is hidden (from the view of people).\" The last word in the Arabic is al-khafiyy, from the same root as khafiya. This too is general, and no commentary read here attaches it to our verse. Setting the two together is our own step: a person whose good work nobody notices is not hidden from the One who loves him.",
            "bn": "নেকিও গোপন হতে পারে। সহীহ মুসলিমে (২৯৬৫) সা'দ ইবন আবী ওয়াক্কাস (রাঃ) জানান, তিনি আল্লাহর রাসূল ﷺ-কে বলতে শুনেছেন: \"আল্লাহ ভালোবাসেন সেই বান্দাকে, যে মুত্তাকী, অভাবমুক্ত আর (লোকচক্ষুর) আড়ালে থাকা।\" (আমাদের অনুবাদ) আরবিতে শেষ শব্দটি আল-খাফিয়্যু, খাফিয়ার একই ধাতু থেকে। এটিও সাধারণ বর্ণনা, এখানে পড়া কোনো তাফসীর একে এ আয়াতের সঙ্গে জোড়েনি। দুটিকে পাশাপাশি রেখেছি আমরা নিজেরাই। যার ভালো কাজ কেউ খেয়াল করে না, সে তাঁর কাছে গোপন নয়, যিনি তাকে ভালোবাসেন।"
          },
          {
            "en": "And some people hide a hurt: something done to them, a grief, an illness they cannot explain. Ibn Kathir's sentence, that nothing in your affairs is hidden from Him, takes in that as well, as we read it, and so does at-Tabari's, that He encompasses all of you. You do not have to prove to Allah that it happened. If someone is harming you now, tell a person who can protect you. There is nothing shameful in that, and the reflection on 86:9 says more about it.",
            "bn": "কেউ কেউ লুকিয়ে রাখেন কষ্ট: তাঁর সঙ্গে করা কোনো অন্যায়, কোনো শোক, এমন অসুখ যা বোঝানো যায় না। ইবন কাসীরের কথা, তোমাদের কোনো ব্যাপারই তাঁর অজানা নয়, আমরা যেমন পড়ি, এসবকেও ধরে। তাবারীর কথাও ধরে, তিনি তোমাদের সবাইকে ঘিরে আছেন। ঘটনাটা যে ঘটেছিল, আল্লাহর কাছে তা প্রমাণ করতে হয় না। এখনো যদি কেউ আপনার ক্ষতি করতে থাকে, তবে রক্ষা করতে পারেন এমন কাউকে বলুন। এতে লজ্জার কিছু নেই, ৮৬:৯ আয়াতের আলোচনায় এ নিয়ে আরও কথা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Presented to Him, Not to Us",
          "bn": "হাজিরা তাঁর কাছে, আমাদের কাছে নয়"
        },
        "p": [
          {
            "en": "The verse describes what Allah will do on that Day, and it licenses nothing against any living person or community. The presenting, in the commentaries, is to Allah. So nobody has been given the work of bringing that Day forward for someone else, as the reflection on 86:9 also says. 'Umar's (RA) saying points each listener the other way, for it speaks of calling yourselves to account. Someone else's secret that has reached me is in my keeping; it is not evidence I was asked to collect. Getting help to stop a harm is another matter.",
            "bn": "সেদিন আল্লাহ যা করবেন, আয়াতটি তারই বর্ণনা। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। তাফসীরগুলোতে এ হাজিরা আল্লাহর কাছে। তাই অন্যের জন্য সেদিনটাকে এগিয়ে আনার দায়িত্ব কাউকে দেওয়া হয়নি, ৮৬:৯ আয়াতের আলোচনাতেও এ কথা আছে। উমর (রাঃ)-এর কথা বরং উল্টো দিকে ফেরায়, কারণ তিনি নিজের হিসাব নিতে বলেছেন। অন্যের যে গোপন কথা আমার কাছে এসে গেছে, তা আমার কাছে আমানত। তা এমন কোনো প্রমাণ নয়, যা জোগাড় করতে আমাকে বলা হয়েছে। তবে কোনো ক্ষতি থামাতে সাহায্য চাওয়া আলাদা কথা।"
          },
          {
            "en": "Tonight, before sleep, take one thing from the day that nobody saw, and say it to Allah plainly. If it was wrong, ask forgiveness and decide what will be different tomorrow; if it took something from another person, plan how to give it back. If it was good, thank Him and leave it unannounced. If it hurt, tell Him so. None of this informs Him of anything. It is only a way of coming forward by choice, while coming forward is still a choice.",
            "bn": "আজ রাতে ঘুমানোর আগে দিনের এমন একটা জিনিস বেছে নিন, যা কেউ দেখেনি। সেটা আল্লাহকে সোজাসুজি বলুন। অন্যায় হলে মাফ চান, আর কাল কী বদলাবেন তা ঠিক করুন। তাতে কারও কিছু নেওয়া হয়ে থাকলে, কীভাবে ফেরত দেবেন ভেবে রাখুন। ভালো কাজ হলে শুকরিয়া করুন, কাউকে না জানিয়েই রেখে দিন। কষ্টের হলে সে কথাও তাঁকে বলুন। এতে তিনি নতুন কিছু জানবেন না। এ কেবল নিজের ইচ্ছায় সামনে আসা, যত দিন আসাটা নিজের ইচ্ছায় আছে।"
          }
        ]
      }
    ]
  },
  "69:19": {
    "sections": [
      {
        "h": {
          "en": "Exhibited, Then Handed a Book",
          "bn": "হাজিরার পর হাতে আমলনামা"
        },
        "p": [
          {
            "en": "Fa-amma man utiya kitabahu bi-yaminihi: so as for the one who is given his book in his right hand. The verse follows directly on 69:18, which addressed the whole gathering: that Day you will be exhibited, and nothing of yours that was concealed will stay hidden. At-Tabari and al-Muyassar gloss the opening in almost the same words: whoever is given the book of his deeds, kitab a'malihi, in his right hand.",
            "bn": "ফাআম্মা মান ঊতিয়া কিতাবাহু বিয়ামীনিহ: তখন যাকে তার আমলনামা ডান হাতে দেওয়া হবে। আয়াতটি এসেছে ৬৯:১৮-এর ঠিক পরে। সেখানে গোটা সমাবেশকে বলা হয়েছিল: সেদিন তোমাদের হাজির করা হবে, তোমাদের লুকানো কিছুই আর লুকানো থাকবে না। তাবারী আর মুয়াসসার শুরুর অংশের ব্যাখ্যা দেন প্রায় একই ভাষায়: যাকে তার আমলের কিতাব, কিতাবু আ'মালিহি, ডান হাতে দেওয়া হলো।"
          },
          {
            "en": "The word amma splits that exhibited crowd, and the other half arrives at 69:25: wa-amma man utiya kitabahu bi-shimalihi, as for the one given his book in his left hand, who wishes he had never been given it. That verse has its own article. It describes one figure on that Day, and it licenses nothing against any living person. This article stays with the first man: his two sentences in 69:19 and 69:20, and the garden that 69:21 to 69:24 describe for him.",
            "bn": "'আম্মা' শব্দটি হাজির হওয়া সেই জনতাকে দুই ভাগে ভাগ করে। দ্বিতীয় ভাগের কথা আসে ৬৯:২৫ আয়াতে: ওয়া আম্মা মান ঊতিয়া কিতাবাহু বিশিমালিহ, যাকে আমলনামা দেওয়া হবে বাম হাতে, আর সে আফসোস করবে, হায়, যদি তা না দেওয়া হতো! সে আয়াতের আলাদা প্রবন্ধ আছে। সেখানে সেদিনের একজন ব্যক্তির বর্ণনা, আর জীবিত কোনো মানুষের বিরুদ্ধে কিছু বলার অনুমতি তা দেয় না। এই প্রবন্ধ থাকবে প্রথম মানুষটির সঙ্গে: ৬৯:১৯ ও ৬৯:২০ আয়াতে তার দুটি বাক্য, আর ৬৯:২১ থেকে ৬৯:২৪ আয়াতে তার জন্য বর্ণিত জান্নাত।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Right Hand Signals",
          "bn": "ডান হাতের ইশারা"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens with a short rule: giving the book in the right hand is a proof of salvation, dalil 'ala an-najah. He then explains the man's words. He says them out of trust in his Islam and joy at being saved, because among the Arabs the right hand is one of the signs of gladness and the left one of the signs of grief. Al-Qurtubi supports this with a line of poetry in which the speaker asks to be told plainly: have you placed me in your right hand, so that I rejoice, or put me in your left?",
            "bn": "কুরতুবী শুরু করেন ছোট্ট একটি নীতি দিয়ে: ডান হাতে কিতাব দেওয়া মুক্তির প্রমাণ, দালীলুন আলান নাজাত। তারপর তিনি মানুষটির কথার ব্যাখ্যা দেন। ইসলামের উপর ভরসা আর বেঁচে যাওয়ার খুশি থেকেই সে এ কথা বলে। কারণ আরবদের কাছে ডান হাত আনন্দের আলামত, বাম হাত দুঃখের। এর সমর্থনে কুরতুবী একটি কবিতার চরণ আনেন। সেখানে কবি পরিষ্কার জবাব চাইছেন: আমাকে কি তোমার ডান হাতে রেখেছ, যাতে আমি খুশি হই, নাকি ঠেলে দিয়েছ বাম হাতে?"
          },
          {
            "en": "As-Sa'di calls these people ahl as-sa'adah, the people of happiness, and gives three reasons why their books come to the right hand: to set them apart, to make their standing known, and to raise their worth. He hears the man's words as coming from joy and delight, and from a wish that all creation should see the honour Allah has favoured him with. Ibn Kathir says that from the very intensity of his joy he says it to everyone he meets.",
            "bn": "সা'দী এদের বলেন আহলুস সাআদাহ, সৌভাগ্যবান মানুষ। ডান হাতে কিতাব পাওয়ার তিনটি কারণও তিনি দেন: তাদের আলাদা করে চেনানো, তাদের মর্যাদা জানিয়ে দেওয়া আর তাদের সম্মান বাড়ানো। তাঁর মতে মানুষটির কথা বেরিয়ে আসে খুশি আর আনন্দ থেকে। সে চায়, আল্লাহ তাকে যে সম্মান দান করেছেন, গোটা সৃষ্টি তা দেখুক। ইবন কাসীর লেখেন, খুশির তীব্রতায় সে যার সঙ্গেই দেখা হয়, তাকেই এ কথা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Come, Take, Here It Is",
          "bn": "এসো, নাও, এই যে"
        },
        "p": [
          {
            "en": "The man's first word is ha'umu, and the commentators gloss it more than one way. At-Tabari, through Ibn Wahb, has Ibn Zayd say it means ta'alaw, come; al-Qurtubi reports the same from Ibn Zayd, and al-Baghawi writes ta'alaw iqra'u, come and read, without naming anyone. Al-Qurtubi adds that Muqatil said halumma, which also calls a person over. Then, under qila, it is said, he gives a third sense, khudhu, take, and finds it in the report on usury, illa ha' wa-ha', where each party says to the other: take.",
            "bn": "মানুষটির প্রথম শব্দ 'হা-উমু', আর মুফাসসিরগণ এর অর্থ করেন একাধিকভাবে। তাবারী ইবন ওয়াহবের সূত্রে ইবন যায়দের কথা আনেন: এর মানে তাআলাও, এসো। কুরতুবীও ইবন যায়দ থেকে একই কথা বর্ণনা করেন। বাগাভী কারও নাম না নিয়ে লেখেন তাআলাও ইকরাঊ, এসো, পড়ো। কুরতুবী আরও জানান, মুকাতিল বলেছেন হালুম্মা, এটাও কাউকে কাছে ডাকার শব্দ। এরপর 'কীলা', বলা হয়, দিয়ে তিনি তৃতীয় অর্থ আনেন: খুযূ, নাও। এর নজির তিনি পান সুদ-সংক্রান্ত বর্ণনায়, ইল্লা হা-আ ওয়া হা-আ। সেখানে লেনদেনের দুই পক্ষ একে অন্যকে বলে: নাও।"
          },
          {
            "en": "The others lean to take. Al-Muyassar renders it khudhu iqra'u kitabi, take, read my book. Ma'arif al-Qur'an says the word literally means come but is used idiomatically as the plural command khudhu. As-Sa'di has dunakum kitabi, here is my book before you, so read it. Ibn Kathir also says khudhu, then records another explanation from Abd ar-Rahman ibn Zayd: ha, read my book, with the um redundant. Ibn Kathir does not accept it; the apparent sense, he says, is hakum, here, for you. So Ibn Zayd reaches us with two different explanations, one in at-Tabari and one in Ibn Kathir.",
            "bn": "বাকিরা ঝুঁকেছেন 'নাও' অর্থের দিকে। মুয়াসসার অর্থ করেন খুযূ ইকরাঊ কিতাবী, নাও, আমার কিতাব পড়ো। মাআরিফুল কুরআন বলে, শব্দটির আক্ষরিক অর্থ 'এসো', তবে প্রচলিত ব্যবহারে তা বহুবচনের আদেশ খুযূ, নাও। সা'দী বলেন দূনাকুম কিতাবী: এই নাও আমার কিতাব, পড়ে দেখো। ইবন কাসীরও খুযূ বলেন। তারপর আবদুর রহমান ইবন যায়দের আরেকটি ব্যাখ্যা উদ্ধৃত করেন: 'হা', মানে আমার কিতাব পড়ো, আর 'উম' অংশটি অতিরিক্ত। ইবন কাসীর এটা মানেন না। তাঁর মতে স্পষ্ট অর্থ হলো হা-কুম, এই নাও তোমরা। ফলে ইবন যায়দের নামে দুটি ভিন্ন ব্যাখ্যা পাওয়া যায়, একটি তাবারীতে, অন্যটি ইবন কাসীরে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Word for Many Listeners",
          "bn": "এক শব্দ, অনেক শ্রোতা"
        },
        "p": [
          {
            "en": "Al-Qurtubi then sets out the word's forms, citing Ibn as-Sikkit and al-Kisa'i on how the Arabs speak. To one man they say ha', O man, read; to two men, ha'uma; to a group of men, ha'um. To a woman they say ha'i, with a kasra under the hamza, and to two women and to a group of women, ha'uma and ha'unna. The man in the verse uses the form addressed to a group. Al-Qurtubi also cites al-Qutaybi on its origin: the root form was hakum, and the hamza took the place of the kaf.",
            "bn": "এরপর কুরতুবী শব্দটির রূপগুলো সাজিয়ে দেন। আরবরা কীভাবে বলে, তা তিনি আনেন ইবনুস সিক্কীত ও কিসাঈর সূত্রে। একজন পুরুষকে বলে 'হা-আ', হে লোক, পড়ো। দুজন পুরুষকে 'হা-উমা', আর একদল পুরুষকে 'হা-উম'। একজন নারীকে বলে 'হা-ই', হামযার নিচে যের দিয়ে। দুজন নারীকে 'হা-উমা', আর একদল নারীকে 'হা-উন্না'। আয়াতের মানুষটি ব্যবহার করেছে দলকে সম্বোধনের রূপ। শব্দটির মূল নিয়ে কুরতুবী কুতাইবীর মতও আনেন: আদিতে ছিল 'হা-কুম', পরে 'কাফ'-এর জায়গায় বসেছে হামযা।"
          },
          {
            "en": "One more explanation in al-Qurtubi, again introduced with qila, takes ha'umu as a word made for answering a caller when one is eager and glad. Ibn Kathir's preferred sense, hakum, is the same form al-Qutaybi gives as the origin. On every one of these readings the word is plural, yet the verse never names who is being called. Ibn Kathir's phrase, everyone he meets, is the nearest the commentaries quoted here come to an answer.",
            "bn": "কুরতুবীতে আরও একটি ব্যাখ্যা আছে, সেটিও 'কীলা' দিয়ে শুরু। তাতে 'হা-উমু' এমন শব্দ, যা দিয়ে উৎসাহ আর খুশির মুহূর্তে কারও ডাকে সাড়া দেওয়া হয়। ইবন কাসীর যে অর্থটি পছন্দ করেছেন, সেই 'হা-কুম'-কেই কুতাইবী বলেছেন শব্দটির মূল। যে ব্যাখ্যাই নেওয়া হোক, শব্দটি বহুবচন। অথচ কাকে ডাকা হচ্ছে, আয়াত তা কোথাও বলে না। এখানে আনা তাফসীরগুলোর মধ্যে উত্তরের সবচেয়ে কাছে যায় ইবন কাসীরের কথাটি: যার সঙ্গেই দেখা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Ha Added for the Pause",
          "bn": "থামার জন্য জোড়া 'হা'"
        },
        "p": [
          {
            "en": "The last word, kitabiyah, is kitabi, my book, with a ha at the end. Al-Baghawi names it in a few words: the ha in kitabiyah is ha' al-waqf, the ha of stopping. Al-Qurtubi gives its purpose: the original is kitabi, and the ha was brought in to make the fatha on the ya clear, as a ha for the pause. He lists its sisters, hisabiyah, maliyah and sultaniyah, with ma hiyah in al-Qari'ah, and counts seven such words in all. The mushaf bears that out: kitabiyah in 69:19 and 69:25, hisabiyah in 69:20 and 69:26, maliyah in 69:28, sultaniyah in 69:29, and ma hiyah in 101:10.",
            "bn": "শেষ শব্দ 'কিতাবিয়াহ' আসলে 'কিতাবী', আমার কিতাব, শেষে একটা 'হা' জোড়া। বাগাভী অল্প কথায় এর নাম বলে দেন: 'কিতাবিয়াহ'-র 'হা' হলো হা-উল ওয়াকফ, থামার 'হা'। কুরতুবী বলেন এর কাজ কী। মূল শব্দ 'কিতাবী', আর 'ইয়া'-র যবরটা স্পষ্ট করতে থামার 'হা' হিসেবে এটি যোগ হয়েছে। তিনি এর সঙ্গী শব্দগুলোর তালিকা দেন: হিসাবিয়াহ, মালিয়াহ, সুলতানিয়াহ, আর সূরা আল-কারিআয় মা হিয়াহ। সব মিলিয়ে তাঁর গণনায় সাতটি। মুসহাফ মিলিয়ে দেখলে তা-ই পাওয়া যায়: ৬৯:১৯ ও ৬৯:২৫ আয়াতে কিতাবিয়াহ, ৬৯:২০ ও ৬৯:২৬ আয়াতে হিসাবিয়াহ, ৬৯:২৮ আয়াতে মালিয়াহ, ৬৯:২৯ আয়াতে সুলতানিয়াহ, আর ১০১:১০ আয়াতে মা হিয়াহ।"
          },
          {
            "en": "On recitation al-Qurtubi gives a spread of positions. The general reading keeps the ha in all of them, pausing or reading on, because they are written with it in the mushaf and so it is not dropped. Abu Ubayd preferred deliberately pausing on them, to agree with the language and the script together. Ibn Muhaysin, Mujahid, Humayd and Ya'qub drop the ha when reading on and keep it at a pause, and Hamzah joins them in maliyah, sultaniyah and ma hiyah. Abu Hatim chose Ya'qub's reading as following the language. Whoever keeps the ha when reading on, al-Qurtubi says, does so with the intention of a pause.",
            "bn": "তিলাওয়াত নিয়ে কুরতুবী কয়েকটি মত তুলে ধরেন। সাধারণ কিরাআতে সবগুলোতেই 'হা' পড়া হয়, থামলেও, না থেমে পড়ে গেলেও। কারণ মুসহাফে এগুলো 'হা'সহ লেখা, তাই তা বাদ দেওয়া হয় না। আবু উবাইদ পছন্দ করেছেন এগুলোর উপর ইচ্ছা করে থামা, যাতে ভাষা আর লিপি দুটোর সঙ্গেই মেলে। ইবন মুহাইসিন, মুজাহিদ, হুমাইদ ও ইয়াকূব না থেমে পড়ার সময় 'হা' বাদ দেন, থামলে রাখেন। মালিয়াহ, সুলতানিয়াহ আর মা হিয়াহ-তে হামযাও তাঁদের সঙ্গে একমত। আবু হাতিম ভাষার অনুসরণে ইয়াকূবের কিরাআত বেছে নিয়েছেন। কুরতুবী বলেন, যে না থেমেও 'হা' পড়ে, সে থামার নিয়তেই পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sins Shown, Then Covered",
          "bn": "গুনাহ দেখানো, তারপর ঢেকে দেওয়া"
        },
        "p": [
          {
            "en": "Ibn Kathir explains the joy by what the book holds: the man knows it contains good and pure good deeds, for he is among those whose bad deeds Allah has changed into good ones. He then gives two reports through Ibn Abi Hatim. Abu Uthman said the believer is given his book in a covering from Allah. He reads his bad deeds, and with each one his colour changes, until he reaches his good deeds and his colour returns. Then he looks and finds his bad deeds changed into good ones, and at that, Abu Uthman said, he says: ha'umu iqra'u kitabiyah.",
            "bn": "মানুষটির খুশির কারণ ইবন কাসীর খোঁজেন কিতাবের ভেতরে। সে জানে, তাতে আছে শুধুই ভালো আর খাঁটি নেকি। কারণ সে তাদের একজন, যাদের গুনাহকে আল্লাহ নেকিতে বদলে দিয়েছেন। এরপর তিনি ইবন আবী হাতিমের সূত্রে দুটি বর্ণনা আনেন। আবু উসমান বলেছেন, মুমিনকে তার কিতাব দেওয়া হয় আল্লাহর আড়ালের ভেতরে। সে নিজের গুনাহগুলো পড়ে, আর প্রতিটিতে তার চেহারার রং বদলে যায়। তারপর নেকিগুলোতে পৌঁছালে রং ফিরে আসে। এরপর সে তাকিয়ে দেখে, গুনাহগুলো নেকিতে বদলে গেছে। আবু উসমান বলেন, তখনই সে বলে ওঠে: হা-উমু ইকরাঊ কিতাবিয়াহ।"
          },
          {
            "en": "The second is from Abdullah ibn Abdullah ibn Hanzalah, of the line of the Companion whom Ibn Kathir's text calls washed by the angels: Allah will halt His servant on the Day of Resurrection and show his bad deeds on the back of his page, and say: did you do this? He will say: yes, my Lord. Allah will say: I did not disgrace you by it, and I have forgiven you. Then he says the words of 69:19 and 69:20, Ibn Kathir notes, having been saved from disgrace. Neither report is presented as the Prophet's ﷺ own words. Ibn Kathir follows them with a hadith.",
            "bn": "দ্বিতীয় বর্ণনাটি আবদুল্লাহ ইবন আবদুল্লাহ ইবন হানযালার। ইবন কাসীরের লেখায় তাঁর বংশের সেই সাহাবিকে বলা হয়েছে ফেরেশতাদের হাতে গোসল পাওয়া মানুষ। বর্ণনাটি এই: কিয়ামতের দিন আল্লাহ তাঁর বান্দাকে দাঁড় করাবেন, আর তার আমলনামার পিঠে তার গুনাহগুলো প্রকাশ করবেন। জিজ্ঞেস করবেন: এটা কি তুমি করেছিলে? সে বলবে: হ্যাঁ, হে আমার রব। আল্লাহ বলবেন: আমি এর জন্য তোমাকে লাঞ্ছিত করিনি, আর তোমাকে মাফ করে দিয়েছি। ইবন কাসীর বলেন, তখন লাঞ্ছনা থেকে বেঁচে গিয়ে সে ৬৯:১৯ ও ৬৯:২০ আয়াতের কথাগুলো বলে। দুটি বর্ণনার কোনোটিই নবী ﷺ-এর নিজের কথা হিসেবে আসেনি। এরপর ইবন কাসীর একটি হাদীস আনেন।"
          },
          {
            "en": "It is the hadith of Ibn 'Umar (RA) on the najwa, the private conversation, in Sahih al-Bukhari (2441). Asked about it, he said, \"I heard Allah's Messenger (ﷺ) saying, 'Allah will bring a believer near Him and shelter him with His Screen and ask him: Did you commit such-and-such sins? He will say: Yes, my Lord. Allah will keep on asking him till he will confess all his sins and will think that he is ruined. Allah will say: I did screen your sins in the world and I forgive them for you today, and then he will be given the book of his good deeds.'\"",
            "bn": "হাদীসটি নাজওয়া, মানে একান্ত কথোপকথন নিয়ে, ইবন উমার (রাঃ)-এর সূত্রে। সহীহ বুখারীর ২৪৪১ নম্বর হাদীসে তিনি বলেন: \"আমি আল্লাহর রাসূল ﷺ-কে বলতে শুনেছি, আল্লাহ মুমিনকে কাছে টেনে নেন, তার উপর নিজের আড়াল রেখে তাকে ঢেকে দেন, আর বলেন: অমুক গুনাহ কি তুমি চেনো? অমুক গুনাহ কি তুমি চেনো? সে বলে: হ্যাঁ, হে আমার রব। এভাবে যখন তিনি তার সব গুনাহ তাকে দিয়ে স্বীকার করিয়ে নেন, আর সে মনে মনে ভাবে যে সে ধ্বংস হয়ে গেছে, তখন তিনি বলেন: দুনিয়াতে আমি এগুলো তোমার জন্য ঢেকে রেখেছিলাম, আর আজ এগুলো তোমাকে মাফ করে দিচ্ছি। তারপর তাকে তার নেকির কিতাব দেওয়া হয়।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "The hadith then turns to the disbeliever and the hypocrites, and the witnesses say over them the words that close 11:18. That verse itself opens with those exhibited before their Lord, yu'raduna, the same verb as 69:18. It describes that Day and licenses nothing against any living person. Ibn Kathir's own quotation adds bi-yaminihi, the book of good deeds given in his right hand, which is what ties it to this verse; al-Bukhari's wording says only that he is given the book of his good deeds.",
            "bn": "হাদীসটি এরপর কাফির ও মুনাফিকদের কথায় যায়। তাদের ব্যাপারে সাক্ষীরা বলবে ১১:১৮ আয়াতের শেষ কথাগুলো। সে আয়াত নিজেও শুরু হয়েছে রবের সামনে হাজির করা মানুষদের কথা দিয়ে, ইউ'রাদূন, ৬৯:১৮-এর সেই একই ক্রিয়া। এ বর্ণনা সেই দিনের, জীবিত কোনো মানুষের বিরুদ্ধে কিছু বলার অনুমতি এতে নেই। ইবন কাসীরের উদ্ধৃতিতে বাড়তি আছে 'বিয়ামীনিহি', নেকির কিতাব ডান হাতে দেওয়া হয়, আর এ শব্দটিই হাদীসটিকে এই আয়াতের সঙ্গে জুড়ে দেয়। বুখারীর শব্দে আছে শুধু এটুকু: তাকে তার নেকির কিতাব দেওয়া হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Certain of the Meeting",
          "bn": "হিসাবের দেখা হবেই"
        },
        "p": [
          {
            "en": "His second sentence, 69:20, gives his reason: inni zanantu anni mulaqin hisabiyah. Al-Muyassar renders zanantu as ayqantu, I was certain, and expands: I was certain in the world that I would meet my recompense on the Day of Resurrection, so I prepared for it with faith and righteous deeds. Ibn Kathir reads it the same way, I used to be certain in the worldly life that this day would come, and sets beside it 2:46, those who are certain that they will meet their Lord, where the same verb, yazunnuna, carries certainty.",
            "bn": "তার দ্বিতীয় বাক্য, ৬৯:২০, কারণটা বলে দেয়: ইন্নী যানানতু আন্নী মুলাকিন হিসাবিয়াহ। মুয়াসসার 'যানানতু'-র অর্থ করেন আইকানতু, আমি নিশ্চিত ছিলাম। তারপর খুলে বলেন: দুনিয়াতেই আমার দৃঢ় বিশ্বাস ছিল, কিয়ামতের দিন আমার প্রতিদানের মুখোমুখি হব। তাই ঈমান আর নেক আমল দিয়ে তার প্রস্তুতি নিয়েছিলাম। ইবন কাসীরও একই অর্থ নেন: দুনিয়ার জীবনে আমি নিশ্চিত ছিলাম, এ দিন আসবেই। পাশে তিনি রাখেন ২:৪৬ আয়াত, যারা নিশ্চিত জানে যে তারা তাদের রবের সঙ্গে সাক্ষাৎ করবে। সেখানেও একই ক্রিয়া, ইয়াযুন্নূন, বহন করছে নিশ্চয়তার অর্থ।"
          },
          {
            "en": "The verses that follow describe his reward, and al-Muyassar runs through them together: a pleasing, untroubled life; a garden raised high in place and in ranks; its fruits near, within reach of one standing, sitting or lying down. On qutufuha daniyah he records al-Bara' ibn Azib (RA): near enough for one of them to reach while lying on his bed, a view he says more than one person held.",
            "bn": "পরের আয়াতগুলোতে তার পুরস্কারের বর্ণনা, আর মুয়াসসার সেগুলো একসঙ্গে বলে যান: সন্তুষ্টির নির্ঝঞ্ঝাট জীবন। জায়গায় ও মর্যাদায় উঁচু জান্নাত। তার ফল কাছে ঝুলে আছে, দাঁড়িয়ে, বসে বা শুয়ে, যেভাবেই হোক নাগাল পাওয়া যায়। 'কুতূফুহা দানিয়াহ' প্রসঙ্গে তিনি বারা ইবন আযিব (রাঃ)-এর কথা আনেন: ফল এত কাছে যে তাদের একজন বিছানায় শুয়ে থেকেও হাত বাড়িয়ে পাওয়া যায়। ইবন কাসীর জানান, একাধিক জন এ কথা বলেছেন।"
          },
          {
            "en": "Then 69:24: eat and drink with ease, bima aslaftum fi l-ayyam al-khaliyah, for what you sent ahead in the days gone by. Al-Muyassar glosses aslaftum as qaddamtum, the righteous deeds you put forward in the past days of the world. Ibn Kathir calls the words an invitation of blessing and kindness, then sets beside them a teaching of the Prophet ﷺ that he cites from the Sahih: no one's deeds will admit him to Paradise, not even the Prophet's ﷺ own, unless Allah covers him with mercy and grace.",
            "bn": "তারপর ৬৯:২৪: তৃপ্তির সঙ্গে খাও, পান করো, বিমা আসলাফতুম ফিল আইয়ামিল খালিয়াহ, বিগত দিনগুলোতে যা আগে পাঠিয়েছ তার বিনিময়ে। মুয়াসসার 'আসলাফতুম'-এর অর্থ করেন কাদ্দামতুম, দুনিয়ার পেরিয়ে আসা দিনগুলোতে যে নেক আমল তোমরা আগে পাঠিয়েছ। ইবন কাসীর এ কথাকে বলেন নিয়ামত আর অনুগ্রহের আমন্ত্রণ। তারপর পাশে রাখেন নবী ﷺ-এর একটি শিক্ষা, যা তিনি সহীহ থেকে আনেন: কারও আমল তাকে জান্নাতে নেবে না, নবী ﷺ নিজেও নন, যদি না আল্লাহ তাঁকে রহমত আর অনুগ্রহে ঢেকে নেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Shrewdest of People",
          "bn": "মানুষের মধ্যে সবচেয়ে বুদ্ধিমান"
        },
        "p": [
          {
            "en": "At-Tabari closes his short entry with a saying Qatadah passed on: some of the people of knowledge used to say, I found the shrewdest of people to be the one who said ha'umu iqra'u kitabiyah. The word is akyas, the most astute. Set beside the other sources, the man's confidence has a shape. 69:18 says nothing stays hidden, and in Ibn Kathir's reports the believer sees his own bad deeds first, under a covering from Allah, before he is forgiven. He does not call out because his page was blank.",
            "bn": "তাবারী তাঁর ছোট আলোচনা শেষ করেন কাতাদার পৌঁছে দেওয়া একটি কথা দিয়ে: কিছু আলেম বলতেন, মানুষের মধ্যে সবচেয়ে বুদ্ধিমান পেয়েছি তাকে, যে বলেছে হা-উমু ইকরাঊ কিতাবিয়াহ। শব্দটি 'আকইয়াস', সবচেয়ে বিচক্ষণ। অন্য সূত্রগুলোর পাশে রাখলে মানুষটির আত্মবিশ্বাসের একটা চেহারা ফুটে ওঠে। ৬৯:১৮ বলছে, কিছুই লুকানো থাকবে না। আর ইবন কাসীরের বর্ণনায় মুমিন আল্লাহর আড়ালের ভেতরে আগে নিজের গুনাহগুলো দেখে, তারপর মাফ পায়। কাজেই সে যে ডেকে ডেকে বলছে, তার কারণ এই নয় যে তার পাতা ছিল সাদা।"
          },
          {
            "en": "He calls out because what was in it has been covered and forgiven, and because, as 69:20 says, he lived certain of this meeting. That certainty is the part within reach today. Al-Muyassar names what it produced in him: he prepared, with faith and righteous deeds. A reader can carry the same into an ordinary day: expect the meeting, and send something ahead. Ours is still being written, and what goes into it now is what we will one day hand over.",
            "bn": "সে ডাকছে, কারণ পাতার লেখা ঢেকে দেওয়া হয়েছে, মাফ করা হয়েছে। আর ৬৯:২০ যেমন বলে, সে জীবন কাটিয়েছে এই সাক্ষাতের ব্যাপারে নিশ্চিত থেকে। এই নিশ্চয়তাটুকুই আজ আমাদের নাগালে। মুয়াসসার বলে দেন, তার ভেতরে এটা কী জন্ম দিয়েছিল: ঈমান আর নেক আমল দিয়ে প্রস্তুতি। সাধারণ একটা দিনেও আপনি এটুকু সঙ্গে রাখতে পারেন। মনে রাখুন, সাক্ষাৎ হবেই, আর কিছু একটা আগে পাঠিয়ে রাখুন। আমাদের কিতাব এখনও লেখা হচ্ছে। আজ তাতে যা উঠছে, একদিন সেটাই আমরা হাতে তুলে দেব।"
          }
        ]
      }
    ]
  },
  "69:23": {
    "sections": [
      {
        "h": {
          "en": "Two Words After the Heights",
          "bn": "উচ্চতার পরে দুটি শব্দ"
        },
        "p": [
          {
            "en": "From 69:19 the passage follows the one handed his record in his right hand, who calls on those around him to read it. 69:21 places him in a life that pleases him, and 69:22 in a garden that is 'aliyah, which al-Muyassar explains as raised high in place and in ranks. Then 69:23 adds only two words, qutufuha daniyah: its clusters are near. The view narrows from the scale of the garden to the reach of a single hand.",
            "bn": "৬৯:১৯ থেকে বর্ণনা চলছে সেই মানুষটিকে ঘিরে, যার আমলনামা দেওয়া হয়েছে ডান হাতে, আর যে আশপাশের সবাইকে ডেকে বলছে, পড়ে দেখো। ৬৯:২১ তাকে রাখে মনের মতো এক জীবনে, ৬৯:২২ রাখে 'আলিয়া জান্নাতে। মুয়াসসারের ব্যাখ্যায় সে জান্নাত স্থানেও উঁচু, মর্যাদার স্তরেও উঁচু। এরপর ৬৯:২৩ যোগ করে মাত্র দুটি শব্দ, কুতূফুহা দানিয়া: তার ফলের থোকা কাছে। গোটা বাগানের বিশালতা থেকে দৃষ্টি নেমে আসে একটি হাতের নাগালে।"
          },
          {
            "en": "This article reads those two words with the commentators fetched for them, and then follows the sentence into 69:24, because the verse is the last line of description before the invitation to eat and drink. The opening of the scene, the record held out and the certainty of meeting the account, is treated at 69:19, and the postures of those who pick the fruit are treated at 55:54. What follows looks at what these two words add, and at the verse they lead into.",
            "bn": "এই লেখায় দুটি শব্দকে পড়া হবে সেই তাফসীরগুলোর আলোয়, যেগুলো এ আয়াতের জন্যই আনা হয়েছে। তারপর বাক্যটির পিছু পিছু যাওয়া হবে ৬৯:২৪ পর্যন্ত। কারণ খাও আর পান করো, এই আমন্ত্রণের আগে বর্ণনার শেষ লাইন এই আয়াতটিই। দৃশ্যের শুরু, অর্থাৎ আমলনামা বাড়িয়ে ধরা আর হিসাবের মুখোমুখি হওয়ার দৃঢ় বিশ্বাস, আলোচিত হয়েছে ৬৯:১৯-এ। ফল তোলার সময় বসা, দাঁড়ানো, শোয়ার কথা আছে ৫৫:৫৪-এ। এখানে দেখা হবে এই দুটি শব্দ নতুন কী যোগ করে, আর কোন আয়াতের দিকে তারা নিয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Qutuf: What the Hand Picks",
          "bn": "কুতূফ: হাত যা ছিঁড়ে নেয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi sets out the word family in a line. Qutuf is the plural of qitf, with the first letter vowelled i, and means what is picked of fruit; qatf, with a, is the verbal noun, the act of picking; and qitaf, read with either vowel, is the season of picking. On the parallel verse in Surat al-Insan, 76:14, he adds that the fruit is called qitf because it is picked, just as jana is so called because it is gathered. The fruit carries the name of the hand's act.",
            "bn": "কুরতুবী এক লাইনে শব্দটির পরিবার সাজিয়ে দেন। কুতূফ হলো কিতফ-এর বহুবচন, প্রথম অক্ষরে ই-কার, অর্থ গাছ থেকে যে ফল ছিঁড়ে নেওয়া হয়। কাতফ, প্রথম অক্ষরে আ-কার, হলো ছেঁড়ার কাজটি নিজেই। আর কিতাফ বা কাতাফ, দুইভাবেই পড়া যায়, মানে ফল তোলার মৌসুম। সূরা আল-ইনসানের সমান্তরাল আয়াত ৭৬:১৪-এর আলোচনায় তিনি যোগ করেন, ফলকে কিতফ বলা হয় কারণ তা ছেঁড়া হয়, যেমন জানা বলা হয় কারণ তা কুড়িয়ে তোলা হয়। অর্থাৎ ফলের নামের ভেতরেই হাতের কাজটা লুকিয়ে আছে।"
          },
          {
            "en": "As-Sa'di widens the word: its fruit and its harvest, of every kind of fruit, near and easy for its people to take. Al-Muyassar renders it plainly as its fruits, near. Al-Qurtubi glosses daniyah as qaribat at-tanawul, near to take, which puts the stress on the act of taking rather than on distance alone. The two words thus name the fruit by the picking and describe it by the taking, so that both halves of the verse point to a hand already reaching.",
            "bn": "সা'দী শব্দটির পরিধি বাড়িয়ে দেন: তার ফল, তার যত রকম ফলের ফসল, সবই কাছে, জান্নাতবাসীর জন্য হাতে নেওয়া সহজ। মুয়াসসার সোজাসুজি বলে, তার ফলগুলো কাছে। কুরতুবী দানিয়ার ব্যাখ্যা দেন কারীবাতুত তানাউল, অর্থাৎ নেওয়ার জন্য কাছে। এতে জোরটা কেবল দূরত্ব কমার উপর নয়, হাতে তুলে নেওয়ার উপর। দুটি শব্দের একটি ফলের নাম রাখে ছেঁড়ার কাজ দিয়ে, অন্যটি তার বর্ণনা দেয় হাতে নেওয়ার কাজ দিয়ে। ফলে আয়াতের দুই অংশই এমন এক হাতের দিকে ইশারা করে, যা আগে থেকেই বাড়ানো।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Bara' and the Sleeper's Reach",
          "bn": "বারা (রাঃ) ও ঘুমন্তের নাগাল"
        },
        "p": [
          {
            "en": "At-Tabari gives the earliest explanation with its chain: Ibn al-Muthanna, from Muhammad ibn Ja'far, from Shu'bah, from Abu Ishaq, who said he heard al-Bara' (RA) say of this verse that a man takes from its fruits while he is na'im. Ibn Kathir reports from al-Bara' ibn 'Azib that the clusters are near, so that one of them takes them while he is na'im on his couch, and adds that more than one has said the same. The abridged English Ibn Kathir renders the phrase as lying on his bed.",
            "bn": "সবচেয়ে পুরোনো ব্যাখ্যাটি তাবারী আনেন সনদসহ: ইবনুল মুসান্না, তিনি মুহাম্মাদ ইবন জা'ফর থেকে, তিনি শু'বা থেকে, তিনি আবু ইসহাক থেকে। আবু ইসহাক বলেন, তিনি বারা (রাঃ)-কে এ আয়াত সম্পর্কে বলতে শুনেছেন: মানুষ নায়িম অবস্থায় থেকেও তার ফল হাতে তুলে নেয়। ইবন কাসীর বারা ইবন আযিব (রাঃ) থেকে একই কথা আনেন: ফলের থোকা এত কাছে যে তাদের কেউ খাটে নায়িম অবস্থায় থেকেই তা নিয়ে নেয়। তিনি আরও বলেন, একাধিক জন এমনটাই বলেছেন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ কথাটির অনুবাদ করেছে বিছানায় শুয়ে থাকা।"
          },
          {
            "en": "Na'im is usually understood as asleep, and the abridged rendering chooses lying down; either way the picture is of the body at its most at rest, and the fruit still reaches it. At-Tabari sets beside it Qatadah's gloss, given briefly here since it is discussed at 55:54: the clusters have come near, so neither distance nor thorns turn their hands back. Between them the two early explanations answer the two things that keep fruit from a hand in this world, effort and obstacle.",
            "bn": "নায়িম সাধারণত বোঝায় ঘুমন্ত মানুষকে, আর সংক্ষিপ্ত অনুবাদটি বেছে নিয়েছে শুয়ে থাকা অর্থ। যেভাবেই পড়া হোক, ছবিটা শরীরের সবচেয়ে আরামের অবস্থার, আর ফল তখনও তার কাছে পৌঁছে যায়। তাবারী এর পাশে রাখেন কাতাদার ব্যাখ্যা। ৫৫:৫৪-এ সেটি আলোচিত হয়েছে বলে এখানে সংক্ষেপে বলা হলো: থোকাগুলো কাছে এসে গেছে, তাই না দূরত্ব, না কাঁটা, কিছুই তাদের হাত ফিরিয়ে দেয় না। দুনিয়ায় দুটি জিনিস ফল আর হাতের মাঝে দাঁড়ায়: পরিশ্রম আর বাধা। আগের যুগের এই দুটি ব্যাখ্যা মিলে দুটোরই জবাব দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Tree That Answers the Body",
          "bn": "দেহের ডাকে সাড়া দেওয়া গাছ"
        },
        "p": [
          {
            "en": "Al-Qurtubi's note on this verse is short: near to take, so that those standing, sitting and lying down all take them, as will be explained in Surat al-Insan. He thereby points the reader to 76:14, where the clusters are made to hang low, and there he gathers the early reports. Mujahid says: if any of them stands, it rises for him; if he sits, it lowers itself to him; if he lies down, it comes near to him, and he eats from it.",
            "bn": "এ আয়াতে কুরতুবীর টীকা ছোট: নেওয়ার জন্য কাছে, দাঁড়ানো, বসা আর শোয়া, সবাই তা তুলে নেয়, সূরা আল-ইনসানে এর বিস্তারিত আসবে। এভাবে তিনি পাঠককে পাঠিয়ে দেন ৭৬:১৪-তে, যেখানে ফলের থোকা নিচু করে ঝুলিয়ে দেওয়ার কথা আছে। সেখানে তিনি আগের যুগের বর্ণনাগুলো একত্র করেছেন। মুজাহিদ বলেন: কেউ দাঁড়ালে গাছ তার জন্য উঁচু হয়। বসলে তার দিকে ঝুঁকে আসে। আর শুয়ে পড়লে তার কাছে নেমে আসে, তখন সে তা থেকে খায়।"
          },
          {
            "en": "In the same place al-Qurtubi relays Ibn Abbas (RA): when one of them means to take of its fruits, it hangs down to him until he takes what he wants. Al-Baghawi, on 69:23 itself, says the fruits are near to whoever reaches for them in all his states, standing, sitting and lying, and adds a phrase of his own: they pick as they please. In these readings the fruit is not merely low. It moves to meet the person, in whatever position he happens to be.",
            "bn": "একই জায়গায় কুরতুবী ইবন আব্বাস (রাঃ)-এর কথা আনেন: তাদের কেউ যখন ফল নিতে মনস্থ করে, ফল তার দিকে ঝুলে নেমে আসে, যতক্ষণ না সে যা চায় তা নিয়ে নেয়। বাগাভী খোদ ৬৯:২৩-এর আলোচনায় বলেন, যে হাত বাড়ায় তার সব অবস্থাতেই ফল কাছে: দাঁড়িয়ে, বসে, শুয়ে। সঙ্গে নিজের একটি কথা জুড়ে দেন: তারা যেমন খুশি তেমন করে ছেঁড়ে। এই ব্যাখ্যাগুলোতে ফল শুধু নিচুতে ঝুলে থাকে না। মানুষটি যে অবস্থাতেই থাকুক, ফল নিজেই এগিয়ে আসে তার কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Lofty Garden, Lowered Branches",
          "bn": "উঁচু বাগান, নুয়ে পড়া ডাল"
        },
        "p": [
          {
            "en": "Set 69:22 and 69:23 side by side and they seem to pull against each other: the garden is 'aliyah, high, and its clusters are daniyah, near. Al-Muyassar holds both in a single sentence: a garden raised high in place and in ranks, whose fruits are near, taken by those who stand, sit or lie down. The height belongs to the garden and to the rank of its people; the nearness belongs to what they want from it. Honour does not come at the cost of ease.",
            "bn": "৬৯:২২ আর ৬৯:২৩ পাশাপাশি রাখলে মনে হয় দুটি দুই দিকে টানছে। জান্নাত 'আলিয়া, উঁচু। অথচ তার থোকা দানিয়া, কাছে। মুয়াসসার দুটিকে এক বাক্যে ধরে রাখে: স্থানে ও মর্যাদার স্তরে উঁচু এক জান্নাত, যার ফল কাছে, দাঁড়ানো, বসা আর শোয়া মানুষ সবাই তা হাতে নেয়। উচ্চতা জান্নাতের আর তার অধিবাসীদের মর্যাদার। আর নৈকট্য তাদের চাওয়ার জিনিসগুলোর। সেখানে সম্মান পেতে আরামের দাম দিতে হয় না।"
          },
          {
            "en": "Al-Qurtubi, on 76:14, records under the words it is said, with no name attached, that the trees of Paradise are a hundred years high, and that when the friend of Allah desires their fruit it comes down until he takes it. That is relayed as an unattributed report and is no more than that here. The verse's own pairing needs no report: the same garden is called high and near in consecutive verses, and nothing in the text has the believer climbing to reach either.",
            "bn": "৭৬:১৪-এর আলোচনায় কুরতুবী 'বলা হয়' কথাটি দিয়ে, কারও নাম ছাড়াই, একটি বর্ণনা আনেন: জান্নাতের গাছের উচ্চতা একশো বছর পরিমাণ, আর আল্লাহর বন্ধু যখন তার ফল চায়, ফল নেমে আসে, যতক্ষণ না সে তা তুলে নেয়। এটি নামহীন একটি বর্ণনা, এখানেও তার বেশি কিছু নয়। আয়াতের নিজের জোড়াটির জন্য কোনো বর্ণনার দরকার পড়ে না। পরপর দুটি আয়াতে একই জান্নাতকে বলা হয়েছে উঁচু আর কাছে। আর মুমিনকে কোথাও কিছু বেয়ে উঠতে হচ্ছে, এমন কথা আয়াতে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "From One Man to a Company",
          "bn": "একজন থেকে গোটা দল"
        },
        "p": [
          {
            "en": "Through 69:21 to 69:23 the subject is singular: he is in a pleasing life, in a lofty garden. Then 69:24 speaks in the plural, kulu wa-shrabu, eat and drink, all of you. Al-Qurtubi explains the shift: the passage opened with fa-amma man utiya, as for whoever is given, and man carries the sense of a plural. The one who held up his record turns out to be one of many, and the invitation is spoken to them all together.",
            "bn": "৬৯:২১ থেকে ৬৯:২৩ পর্যন্ত কর্তা একবচন: সে আছে সন্তোষের জীবনে, উঁচু জান্নাতে। তারপর ৬৯:২৪ হঠাৎ বহুবচনে কথা বলে, কুলূ ওয়াশরাবূ: তোমরা সবাই খাও, পান করো। কুরতুবী এই বদলের কারণ বলেন। অংশটি শুরু হয়েছিল ফা-আম্মা মান ঊতিয়া দিয়ে, অর্থাৎ যাকে দেওয়া হবে, আর মান শব্দটির ভেতরে বহুবচনের অর্থ থাকে। যে মানুষটি নিজের আমলনামা তুলে ধরেছিল, দেখা যায় সে অনেকের একজন। আর আমন্ত্রণটি আসে তাদের সবার উদ্দেশে একসঙ্গে।"
          },
          {
            "en": "At-Tabari voices the invitation as the words of their Lord: eat, O company with whom I am pleased and whom I have admitted to My garden, of its fruits and its good foods, and drink of its drinks. Al-Qurtubi and as-Sa'di agree that the words are said to them, and as-Sa'di adds that they are said as an honour, ikraman. Coming straight after the clusters have been brought near, the command completes the picture: the fruit is not only within reach but offered.",
            "bn": "তাবারী আমন্ত্রণটি তুলে ধরেন তাদের রবের কথা হিসেবে: হে সেই দল, যাদের উপর আমি সন্তুষ্ট হয়েছি আর যাদের আমার জান্নাতে প্রবেশ করিয়েছি, তার ফল আর উত্তম খাবার থেকে খাও, তার পানীয় থেকে পান করো। কুরতুবী আর সা'দী দুজনেই বলেন, কথাটি তাদের বলা হবে। সা'দী যোগ করেন, বলা হবে সম্মান জানিয়ে, ইকরামান। থোকাগুলো কাছে নামিয়ে আনার ঠিক পরেই এই আদেশ আসায় ছবিটা পূর্ণ হয়। ফল শুধু নাগালের মধ্যে নয়, তা নিজে থেকে এগিয়ে দেওয়া হচ্ছে।"
          },
          {
            "en": "Hani'an, with delight, is glossed closely by three of them. Al-Qurtubi says it means with nothing in it that clouds or spoils. As-Sa'di says complete and whole, without anything that clouds or spoils. At-Tabari says that they suffer no harm from what they eat or from what they drink. In this world food has its after-effects, and a pleasure is often followed by its cost. Read with these glosses, the word takes the cost away and leaves the pleasure whole.",
            "bn": "হানীআন, অর্থাৎ তৃপ্তির সঙ্গে। তিনজন তাফসীরকার শব্দটির কাছাকাছি ব্যাখ্যা দেন। কুরতুবীর মতে এর মানে, তাতে ঘোলাটে করা বা নষ্ট করার মতো কিছু থাকবে না। সা'দী বলেন, পূর্ণ ও সম্পূর্ণ, কোনো ঘোলাটে ভাব বা বিস্বাদ ছাড়া। তাবারী বলেন, যা খাবে বা পান করবে তাতে তাদের কোনো কষ্ট হবে না। দুনিয়ায় খাবারের পরে তার জের থাকে, আর আনন্দের পেছনে প্রায়ই তার দাম চুকাতে হয়। এই ব্যাখ্যাগুলোর আলোয় শব্দটি দামটুকু সরিয়ে দেয়, আনন্দটা রেখে দেয় পুরোপুরি।"
          }
        ]
      },
      {
        "h": {
          "en": "Days That Have Gone By",
          "bn": "যে দিনগুলো চলে গেছে"
        },
        "p": [
          {
            "en": "Bi-ma aslaftum fi l-ayyami l-khaliyah: for what you sent ahead in the days gone by. At-Tabari reads aslaftum as what you put forward in your world for your hereafter, of acting in obedience to Allah, and al-ayyam al-khaliyah as the days of the world that have passed and gone, adding that the people of interpretation said much the same. He reports Ibn Zayd: the days of the world, for what they did in them. Al-Baghawi and al-Qurtubi likewise speak of righteous deeds sent ahead in the world.",
            "bn": "বিমা আসলাফতুম ফিল আইয়ামিল খালিয়া: বিগত দিনগুলোতে তোমরা যা আগে পাঠিয়েছিলে তার বদলে। তাবারীর ব্যাখ্যায় আসলাফতুম মানে আখিরাতের জন্য দুনিয়াতে আল্লাহর আনুগত্যের যে আমল তোমরা আগে পাঠিয়েছ। আর আল-আইয়ামুল খালিয়া মানে দুনিয়ার সেই দিনগুলো, যা পেরিয়ে চলে গেছে। তিনি বলেন, তাফসীরকারেরাও প্রায় একই কথা বলেছেন। ইবন যায়দের কথাও তিনি আনেন: দুনিয়ার দিনগুলো, সেখানে তারা যা করেছে তার বদলে। বাগাভী আর কুরতুবীও বলেন দুনিয়াতে আগে পাঠানো নেক আমলের কথা।"
          },
          {
            "en": "Qatadah, in at-Tabari, turns the verse round to face the listener: these days of yours are passing days, perishable days that lead to lasting days; so work in these days, and send ahead good in them if you can, and there is no strength except by Allah. The days that the people of the garden will call past are, for whoever hears the verse now, the present ones. That is the hope inside the verse: the sending ahead has not yet closed.",
            "bn": "তাবারীর বর্ণনায় কাতাদা আয়াতটিকে ঘুরিয়ে দেন শ্রোতার দিকে: তোমাদের এই দিনগুলো চলে যাওয়ার দিন। এগুলো নশ্বর, আর এগুলোই নিয়ে যায় চিরস্থায়ী দিনগুলোর দিকে। তাই এই দিনগুলোতে আমল করো, পারলে ভালো কিছু আগে পাঠাও। আর আল্লাহর সাহায্য ছাড়া কোনো শক্তি নেই। জান্নাতবাসীরা যে দিনগুলোকে বলবে বিগত দিন, আজ যে আয়াতটি শুনছে তার কাছে সেগুলোই বর্তমান। আয়াতের ভেতরের আশাটা এখানেই: আগে পাঠানোর সময় এখনো ফুরিয়ে যায়নি।"
          },
          {
            "en": "Some narrowed the deeds to a kind. The Tanwir al-Miqbas, a commentary attributed to Ibn Abbas, gives the general reading of righteous works, then adds that it is also said to mean the fasting and prayers you offered. Sahl at-Tustari takes it as fasting in Ramadan and on the days of the full moon. As-Sa'di keeps it general: prayer, fasting, charity, Hajj, kindness to creation, remembrance of Allah and turning to Him, along with leaving evil deeds. Most of those fetched here give the wider reading.",
            "bn": "কেউ কেউ আমলগুলোকে একটি বিশেষ ধরনে সীমিত করেছেন। ইবন আব্বাসের নামে প্রচলিত তাফসীর তানবীরুল মিকবাস প্রথমে সাধারণ অর্থটি দেয়, নেক আমল। তারপর বলে, এও বলা হয় যে এর মানে তোমাদের রাখা রোজা আর পড়া নামাজ। সাহল তুসতারী একে বুঝেছেন রমজানের রোজা আর পূর্ণিমার দিনগুলোর রোজা হিসেবে। সা'দী অর্থটি সাধারণই রাখেন: নামাজ, রোজা, সদকা, হজ, সৃষ্টির প্রতি সদাচরণ, আল্লাহর জিকির, তাঁর দিকে ফিরে আসা, সঙ্গে মন্দ কাজ ছেড়ে দেওয়া। এখানে যেসব তাফসীর দেখা হয়েছে, তার বেশিরভাগই ব্যাপক অর্থটি দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Sent Ahead, Received by Mercy",
          "bn": "আগে পাঠানো, রহমতে কবুল"
        },
        "p": [
          {
            "en": "The bi in bi-ma aslaftum makes the deeds the reason, and at-Tabari reads it as a recompense from Allah and a reward for what was sent ahead. As-Sa'di draws the principle: Allah made deeds a cause of entering Paradise, the material of its bliss and the root of its happiness. Ibn Kathir adds the other side: the words are said to them as a favour, out of grace, kindness and generosity, and he cites as established in the Sahih the Prophet's ﷺ statement that no one's deeds will admit him to Paradise.",
            "bn": "বিমা আসলাফতুম-এর 'বি' আমলকে কারণ হিসেবে দাঁড় করায়। তাবারী একে পড়েন আল্লাহর পক্ষ থেকে প্রতিদান হিসেবে, আগে পাঠানো আমলের সওয়াব হিসেবে। সা'দী এখান থেকে একটি মূলনীতি টানেন: আল্লাহ আমলকে বানিয়েছেন জান্নাতে প্রবেশের উপায়, তার নিয়ামতের উপাদান আর তার সুখের মূল। ইবন কাসীর অন্য দিকটি যোগ করেন। কথাটি তাদের বলা হবে অনুগ্রহ করে, দয়া, দান আর মহানুভবতা থেকে। আর তিনি সহীহতে প্রমাণিত হিসেবে নবী ﷺ-এর সেই বাণী আনেন যে কারও আমল তাকে জান্নাতে প্রবেশ করাবে না।"
          },
          {
            "en": "In al-Bukhari's wording, from 'A'ishah (RA), the Prophet ﷺ said: \"Do good deeds properly, sincerely and moderately, and receive good news because one's good deeds will not make him enter Paradise.\" They asked, \"Even you, O Allah's Messenger?\" He said, \"Even I, unless and until Allah bestows His pardon and Mercy on me.\" (Sahih al-Bukhari 6467). Ibn Kathir's citation differs slightly in wording; the wording quoted here is al-Bukhari's own.",
            "bn": "বুখারীর বর্ণনায় আয়েশা (রাঃ) থেকে, নবী ﷺ বলেছেন: \"ঠিকভাবে, আন্তরিকভাবে ও মধ্যপন্থায় নেক আমল করো, আর সুসংবাদ গ্রহণ করো। কারণ কোনো একজনের নেক আমলও তাকে জান্নাতে প্রবেশ করাবে না।\" সাহাবিরা জিজ্ঞেস করলেন, \"আপনাকেও না, হে আল্লাহর রাসূল?\" তিনি বললেন, \"আমাকেও না, যতক্ষণ না আল্লাহ আমাকে তাঁর ক্ষমা ও রহমতে ঢেকে নেন।\" (সহীহ বুখারী ৬৪৬৭)। ইবন কাসীর যে শব্দে হাদীসটি এনেছেন, তা সামান্য ভিন্ন। এখানে উদ্ধৃত শব্দগুলো বুখারীর নিজের।"
          },
          {
            "en": "The two sides do not compete. The deed is what the verse calls sent ahead, and the mercy is what turns it into a garden. No sound hadith is attached to 69:23 itself in these sources; Ibn Kathir relays, through at-Tabarani, a report from Salman (RA) that quotes these words, but gives it no grading, so it is left aside here. What remains is hope with work in it: the fruit is near, the days are still ours, and receive good news was said in the same breath as do good deeds.",
            "bn": "এই দুই দিকের মধ্যে কোনো বিরোধ নেই। আমল হলো সেই জিনিস, যাকে আয়াত বলছে আগে পাঠানো। আর রহমত তাকে বাগানে পরিণত করে। এখানে দেখা সূত্রগুলোতে খোদ ৬৯:২৩-এর সঙ্গে কোনো সহীহ হাদীস যুক্ত নেই। ইবন কাসীর তাবারানীর সূত্রে সালমান (রাঃ) থেকে একটি বর্ণনা আনেন, যাতে এই শব্দগুলো আছে, কিন্তু তার মান সম্পর্কে কিছু বলেননি। তাই এখানে তা বাদ রাখা হলো। যা থাকে তা কাজভরা আশা: ফল কাছে, দিনগুলো এখনো আমাদের হাতে। আর সুসংবাদ গ্রহণ করো কথাটি বলা হয়েছিল নেক আমল করো কথার সঙ্গে একই নিঃশ্বাসে।"
          }
        ]
      }
    ]
  },
  "69:24": {
    "sections": [
      {
        "h": {
          "en": "When All the Guests Are Seated",
          "bn": "মেহমানরা সবাই বসার পর"
        },
        "p": [
          {
            "en": "Kulu wa-shrabu hani'an bima aslaftum fi l-ayyami l-khaliyah: eat and drink in ease, for what you sent ahead in the days gone by. Eight Arabic words, and no speaker is named. Al-Qurtubi and Ibn Kathir supply the missing phrase, this is said to them. At-Tabari goes further and names who says it: their Lord, majestic is His praise. As-Sa'di gives the tone, ikraman, as an honour. The fruit that hangs near belongs to 69:23, and the reflection there describes it; here the guests hear that it is theirs. Several of the longer commentaries read below treat this verse together with those around it.",
            "bn": "কুলূ ওয়াশরাবূ হানীআন বিমা আসলাফতুম ফিল আইয়ামিল খালিয়া: তৃপ্তির সঙ্গে খাও ও পান করো, বিগত দিনগুলোতে যা আগে পাঠিয়েছিলে তার বদলে। আরবিতে আটটি শব্দ, কিন্তু কে বলছেন তার নাম নেই। কুরতুবী আর ইবন কাসীর উহ্য কথাটুকু বসিয়ে দেন: তাদের এ কথা বলা হবে। তাবারী আরও এগিয়ে বক্তাকেও চিনিয়ে দেন: বলবেন তাদের রব, মহিমান্বিত তাঁর প্রশংসা। সা'দী বলে দেন সুরটা: ইকরামান, সম্মান জানিয়ে। হাতের কাছে ঝুলে থাকা ফলের কথা ৬৯:২৩-এর, সেখানকার ভাবনায় তার বর্ণনা আছে। এখানে মেহমানরা শোনেন, ওসব তাঁদেরই। নিচে যেসব বড় তাফসীরের কথা আসবে, তার কয়েকটি এ আয়াতকে আশপাশের আয়াতের সঙ্গে মিলিয়ে আলোচনা করেছে।"
          },
          {
            "en": "Until now the passage spoke of one man; suddenly it addresses many. The grammar behind that is told at 69:23. Ibn 'Ashur adds a picture. The earlier phrases describe what each person goes through alone as his account is completed. Eat and drink is spoken to the whole company once they have settled in the Garden. It is, he says, like guests arriving at a banquet: each is greeted at the door with words of his own, and when all are seated the host turns to them together with words of honour.",
            "bn": "এতক্ষণ কথা হচ্ছিল একজনকে নিয়ে, হঠাৎ সম্বোধন হয়ে গেল অনেকের প্রতি। এর ব্যাকরণগত কারণ বলা আছে ৬৯:২৩-এর ভাবনায়। ইবন আশূর এখানে একটি ছবি যোগ করেন। আগের কথাগুলো ছিল হিসাব শেষ হওয়ার সময় প্রত্যেকের একার অবস্থা নিয়ে। আর খাও ও পান করো বলা হচ্ছে গোটা দলকে, জান্নাতে তাঁরা থিতু হওয়ার পর। তাঁর ভাষায়, যেন দাওয়াতে মেহমান আসছেন। দরজায় প্রত্যেককে আলাদা কথায় স্বাগত জানানো হয়। সবাই বসে গেলে মেজবান একসঙ্গে সবার দিকে ফিরে সম্মানের কথা বলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Command That Asks for Nothing",
          "bn": "যে আদেশ কিছুই চায় না"
        },
        "p": [
          {
            "en": "Kulu is an imperative, and ar-Razi asks what kind of command it can be. Some said it neither obliges nor recommends, because the Hereafter is not an abode of duties. Others said it would not be far-fetched to call it a recommendation, if its purpose is to honour that person and bring joy into his heart. He records both and does not choose. Either way, and this is the article's own remark, a form of speech that in this world usually asks something of us is used here only to give.",
            "bn": "কুলূ আদেশসূচক ক্রিয়া। রাযী প্রশ্ন তোলেন, এটা কেমন আদেশ? কেউ বলেছেন, এতে ফরযও হয় না, মুস্তাহাবও হয় না, কারণ আখিরাত দায়িত্ব চাপানোর জায়গা নয়। আবার কেউ বলেছেন, একে মুস্তাহাব বলা অসম্ভব কিছু নয়, যদি উদ্দেশ্য হয় মানুষটিকে সম্মান দেওয়া আর তার মনে আনন্দ ঢেলে দেওয়া। রাযী দুটো মতই তুলে ধরেন, কোনোটি বেছে নেন না। যেটাই ধরি, এই লেখার নিজের কথা হলো: যে ভঙ্গির কথা দুনিয়ায় সাধারণত আমাদের কাছে কিছু চায়, এখানে তা এসেছে শুধু দেওয়ার জন্য।"
          },
          {
            "en": "Al-Biqa'i asks why it is said aloud at all. To show, he answers, that nothing stands in the way, and that the Owner of the Garden is pleased, so that no thought of danger troubles their life there. He also notices what is missing: the verse never says what to eat. He takes the silence as making it general, so that no one imagines something has been held back. As-Sa'di fills the gap in the same spirit, with every delicious food and every drink one could long for.",
            "bn": "কথাটা মুখ ফুটে বলারই বা দরকার কী? বিকাঈর উত্তর: যাতে বোঝা যায়, কোনো বাধা নেই, আর জান্নাতের মালিক সন্তুষ্ট। তখন কোনো বিপদের ভাবনা এসে তাদের সুখ নষ্ট করে না। কী বলা হয়নি, সেটাও তাঁর চোখে পড়ে: কী খাবে, আয়াত তা বলেনি। তাঁর মতে এই নীরবতা কথাটাকে ব্যাপক করে দেয়, যেন কেউ না ভাবে যে কিছু একটা বাদ রাখা হয়েছে। সা'দীও একই সুরে ফাঁকটা ভরেন: সব রকম সুস্বাদু খাবার, আর মন চায় এমন সব পানীয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Describing the Meal, Blessing the Guests",
          "bn": "খাবারের গুণ, নাকি মেহমানের জন্য শুভকামনা"
        },
        "p": [
          {
            "en": "Hani'an can be heard in two ways, and az-Zamakhshari sets them side by side. It may describe the eating and drinking: eat and drink with an eating and drinking that is wholesome. Or it may stand for a whole wish, may it be wholesome to you. An-Nasafi, al-Baydawi and Abu as-Su'ud repeat the pair without deciding. Al-Qurtubi, on the same word in 52:19, quotes az-Zajjaj leaning to the second: may what you have come to bring you ease. So the word either praises the meal or blesses the people at it.",
            "bn": "হানীআন শব্দটি দুভাবে শোনা যায়। যামাখশারী দুটোই পাশাপাশি রাখেন। হতে পারে এটি খাওয়া আর পান করার বর্ণনা: এমন খাওয়া, এমন পান, যা তৃপ্তির। আবার হতে পারে গোটা একটা শুভকামনা: এ তোমাদের জন্য তৃপ্তির হোক। নাসাফী, বায়দাবী ও আবুস সুঊদ দুটি ব্যাখ্যাই আনেন, ফয়সালা দেন না। ৫২:১৯ আয়াতে একই শব্দের আলোচনায় কুরতুবী যাজ্জাজের কথা তোলেন, যা দ্বিতীয়টির দিকে ঝোঁকে: তোমরা যেখানে এসে পৌঁছেছ, তা তোমাদের তৃপ্তি দিক। তাহলে শব্দটি হয় খাবারের প্রশংসা, নয় তো খেতে বসা মানুষদের প্রতি শুভকামনা।"
          },
          {
            "en": "Whichever it is, the commentators explain it by what is absent. At-Tabari says they are not harmed by what they eat or drink, and have no need afterwards to relieve themselves. Al-Baghawi, on 52:19, says its after-effects are safe, with no indigestion and no sickness. Al-Biqa'i adds no headache, no heaviness, no weakness. At 13:35 the reflection quotes a hadith from Sahih Muslim (2835) on how the people of the Garden eat and drink without such burdens; the commentaries read here do not bring it under this verse.",
            "bn": "যে অর্থই নিই, তাফসীরকারেরা শব্দটি বোঝান কী নেই তা দিয়ে। তাবারী বলেন, যা তারা খাবে বা পান করবে তাতে কোনো কষ্ট হবে না, এরপর শৌচের প্রয়োজনও পড়বে না। ৫২:১৯ আয়াতে বাগাভী বলেন, এর পরিণাম নিরাপদ, বদহজম নেই, অসুখও নেই। বিকাঈ যোগ করেন, মাথাব্যথা নেই, শরীর ভারী হওয়া নেই, দুর্বলতা নেই। জান্নাতবাসীরা এসব ঝামেলা ছাড়াই কীভাবে খায় ও পান করে, সে বিষয়ে সহীহ মুসলিমের (২৮৩৫) একটি হাদীস উদ্ধৃত হয়েছে ১৩:৩৫-এর ভাবনায়। এখানে পড়া তাফসীরগুলো এই আয়াতের নিচে হাদীসটি আনেনি।"
          },
          {
            "en": "Two more shades are recorded. As-Samarqandi first says pleasant, with no illness in it, then adds under it is said: lawful, with no sin in it. And among the glosses al-Qurtubi lists at 52:19 is you will not die, with its reason: whatever does not last, or whatever a person does not last to enjoy, is already spoiled. The best meal of this life ends, and so do we. On that reading, ease is not complete until nobody has to leave the table.",
            "bn": "আরও দুটি অর্থের কথা পাওয়া যায়। সামারকান্দী প্রথমে বলেন, ভালো, যাতে কোনো রোগ নেই। তারপর 'বলা হয়' কথাটি দিয়ে যোগ করেন: হালাল, যাতে কোনো গুনাহ নেই। আর ৫২:১৯ আয়াতে কুরতুবী যে ব্যাখ্যাগুলো গুনে দেন, তার একটি হলো, তোমরা মরবে না। সঙ্গে কারণও আছে: যা টেকে না, কিংবা যা ভোগ করার জন্য মানুষ নিজেই টেকে না, তার স্বাদ আগেই নষ্ট। দুনিয়ার সেরা খাবারও ফুরায়, আমরাও ফুরাই। এ ব্যাখ্যায় তৃপ্তি তখনই পুরো হয়, যখন দস্তরখান ছেড়ে কাউকে আর উঠে যেতে হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Shared With Lending",
          "bn": "ধার দেওয়ার সঙ্গে মেলে যে শব্দ"
        },
        "p": [
          {
            "en": "Aslaftum is commonly explained as you put forward. Ar-Razi opens it further. In the language, he says, islaf means putting forward something you hope will come back to you with good, so it is like making a loan; people say aslafa of someone who has paid his money in advance for a thing. Ibn 'Ashur says the same from another side: to make something come early, ahead of its time, so that it is there when it is needed. From this, he notes, salaf became a word for a loan.",
            "bn": "আসলাফতুম শব্দের সাধারণ ব্যাখ্যা হলো, তোমরা আগে পাঠিয়েছ। রাযী আরেকটু খুলে বলেন। ভাষায় ইসলাফ মানে এমন কিছু আগাম দেওয়া, যা ভালো কিছু নিয়ে ফিরে আসবে বলে আশা করা যায়। তাই এটি ধার দেওয়ার মতো। কেউ কোনো জিনিসের জন্য আগেই টাকা দিয়ে রাখলে আরবরা আসলাফা বলে। ইবন আশূর অন্য দিক থেকে একই কথা বলেন: কোনো কিছুকে তার সময়ের আগেই এগিয়ে দেওয়া, যেন দরকারের সময় তা হাতের কাছে থাকে। তিনি জানান, এখান থেকেই ধারের একটি নাম হয়েছে সালাফ।"
          },
          {
            "en": "What was paid in? Al-Biqa'i answers: what you gave from yourselves, willingly, for your hereafter, of the works of the heart, the body and wealth, and also what you left behind of this world. As-Sa'di too counts giving up bad deeds alongside doing good ones. The image has a limit, and the article states it as its own caution: a human lender meets a borrower's need, while Allah needs nothing from us. The reflection on 2:245 follows the Qur'an's own language of a loan to Him.",
            "bn": "আগাম কী দেওয়া হয়েছিল? বিকাঈর উত্তর: আখিরাতের জন্য নিজেদের ভেতর থেকে খুশিমনে যা দিয়েছ, মনের আমল, শরীরের আমল, সম্পদের আমল, আর দুনিয়ার যা ছেড়ে এসেছ তাও। সা'দীও ভালো কাজ করার পাশাপাশি মন্দ কাজ ছেড়ে দেওয়াকে গণনায় রাখেন। উপমাটির একটা সীমা আছে, আর সেই সতর্কতা এই লেখার নিজের: মানুষ যাকে ধার দেয়, তার অভাব মেটে। অথচ আমাদের কাছে আল্লাহর কোনো প্রয়োজন নেই। আল্লাহকে ঋণ দেওয়ার যে ভাষা কুরআন নিজে ব্যবহার করে, তার আলোচনা আছে ২:২৪৫-এর ভাবনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Khaliyah: Gone By, or Emptied",
          "bn": "খালিয়া: বিগত, নাকি খালি করা"
        },
        "p": [
          {
            "en": "Nearly every commentary read here explains al-ayyam al-khaliyah as the past days, meaning the days of this world. Ar-Razi points to the same verb in 46:17, generations have passed before me, and in 2:134, that is a nation that has passed. Ibn 'Atiyya explains the viewpoint: they are called past because in the Hereafter they will have gone and vanished. Ibn 'Ashur traces the word to khuluww, being vacant and being far away. The reflection on 69:23 gives Qatada's use of it, as advice to people whose days are still running.",
            "bn": "এখানে পড়া প্রায় সব তাফসীরেই আল আইয়ামুল খালিয়া মানে বিগত দিন, অর্থাৎ দুনিয়ার দিনগুলো। রাযী একই ক্রিয়া দেখান ৪৬:১৭ আয়াতে, আমার আগে বহু প্রজন্ম গত হয়েছে, আর ২:১৩৪ আয়াতে, সে এক উম্মত, যা গত হয়েছে। কোথায় দাঁড়িয়ে কথাটা বলা, ইবন আতিয়্যা তা বুঝিয়ে দেন: আখিরাতে পৌঁছে দেখা যাবে দিনগুলো চলে গেছে, মিলিয়ে গেছে, তাই এগুলো বিগত। ইবন আশূর শব্দটিকে মেলান খুলুও-এর সঙ্গে, যার অর্থ ফাঁকা হওয়া ও দূরে থাকা। যাদের দিন এখনো চলছে, তাদের প্রতি উপদেশ হিসেবে কাতাদা কথাটি কীভাবে কাজে লাগান, তা আছে ৬৯:২৩-এর ভাবনায়।"
          },
          {
            "en": "Al-Alusi passes on two further readings, each under it is said, and both lean on emptiness. In one, the days of this world are khaliyah because they are empty of true pleasures. In the other, they are the days you yourselves emptied of the self's desires. Al-Biqa'i keeps the sense of past and adds to it days with nothing to distract from worship, and he includes the person who works for a living in moderation, to help others and not be a burden on them. By his account, an ordinary working day can be such a day.",
            "bn": "আলূসী আরও দুটি ব্যাখ্যা তুলে দেন, দুটিই 'বলা হয়' কথাটি দিয়ে, আর দুটিই শূন্যতার দিকে ঝোঁকে। একটিতে দুনিয়ার দিনগুলো খালিয়া, কারণ আসল স্বাদ থেকে সেগুলো খালি। অন্যটিতে এগুলো সেই দিন, যা তোমরা নিজেরাই নফসের চাহিদা থেকে খালি রেখেছিলে। বিকাঈ বিগত অর্থটি রেখেই যোগ করেন এমন দিনের কথা, যেখানে ইবাদত থেকে মন সরানোর কিছু নেই। এর মধ্যে তিনি সেই মানুষকেও ধরেন, যে মাঝারি মাত্রায় রুজির জন্য খাটে, যাতে অন্যের উপকার হয় আর সে নিজে কারও বোঝা না হয়। তাঁর কথা ধরলে, কাজেকর্মে কাটা সাধারণ একটা দিনও এমন দিন হতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fasting, or Every Good Deed",
          "bn": "শুধু রোযা, নাকি সব নেক আমল"
        },
        "p": [
          {
            "en": "One early reading names the deed. Abu Hayyan gives it from Mujahid, Ibn Jubayr, Waki' and 'Abd al-'Aziz ibn Rufay': these are the days of fasting. An-Nasafi reports from Ibn 'Abbas (RA), without a chain, that the verse is about those who fast. Al-Kalbi's reasoning is in ar-Razi: since they are told to eat and drink, the words must suit people who once held back from food and drink in obedience to Allah. An-Nasafi puts the exchange simply: eat and drink, in place of what you gave up for Allah's sake.",
            "bn": "আগের যুগের একটি ব্যাখ্যা আমলটির নাম বলে দেয়। আবু হাইয়ান তা আনেন মুজাহিদ, ইবন জুবাইর, ওয়াকী' ও আবদুল আযীয ইবন রুফাই' থেকে: এগুলো রোযার দিন। নাসাফী সনদ ছাড়া ইবন আব্বাস (রাঃ) থেকে জানান, আয়াতটি রোযাদারদের নিয়ে। কালবীর যুক্তি পাওয়া যায় রাযীর কাছে: তাদের যেহেতু খেতে আর পান করতে বলা হচ্ছে, কথাটা তাদেরই মানায়, যারা একদিন আল্লাহর আনুগত্যে খাবার ও পানীয় থেকে বিরত থেকেছিল। বদলটা নাসাফী সহজ কথায় বলেন: আল্লাহর জন্য যা ছেড়েছিলে, তার জায়গায় আজ খাও, পান করো।"
          },
          {
            "en": "Others keep the door wide. Ibn 'Atiyya knows the fasting report and says that taking the words to cover all deeds is more fitting and better. Abu Hayyan and al-Alusi, having passed the report on, both say that the general sense is what the words plainly suggest. As-Sa'di simply lists prayer, fasting, charity, Hajj, kindness to people, remembrance and turning back to Allah. So the two sides do not disagree about whether fasting counts. They differ over whether the verse means it in particular, and this page leaves that where they left it.",
            "bn": "অন্যরা দরজাটা চওড়া রাখেন। রোযার বর্ণনাটি ইবন আতিয়্যার জানা। তবু তিনি বলেন, কথাটাকে সব আমলের জন্য ধরাই বেশি উপযুক্ত, বেশি সুন্দর। আবু হাইয়ান ও আলূসী বর্ণনাটি তুলে দিয়ে দুজনেই বলেন, বাহ্যত অর্থটা ব্যাপক। সা'দী সোজা তালিকা দেন: নামায, রোযা, সদকা, হজ, মানুষের প্রতি ভালো ব্যবহার, আল্লাহর জিকির, তাঁর দিকে ফিরে আসা। রোযা যে এর মধ্যে পড়ে, তা নিয়ে তাই দুই পক্ষে মতভেদ নেই। মতভেদ এই নিয়ে যে, আয়াতটি আলাদা করে রোযাকেই বুঝিয়েছে কি না। তাঁরা যেখানে রেখে গেছেন, এ লেখাও কথাটা সেখানেই রেখে দেয়।"
          },
          {
            "en": "Two reports travel with the fasting reading, one about what Allah will say to those who fasted and one about a table laid for them. The commentaries that carry them here give no grading, so they are only mentioned. A general hadith in Sahih Muslim (1151), not tied to this verse, speaks of the fast itself: fasting is for Allah and He rewards it, and the one who fasts has a joy when the fast is broken and another on meeting the Lord. The reflection on 39:10 quotes it.",
            "bn": "রোযার ব্যাখ্যার সঙ্গে দুটি বর্ণনাও চলে আসে। একটি রোযাদারদের আল্লাহ কী বলবেন তা নিয়ে, অন্যটি তাদের জন্য পাতা এক দস্তরখান নিয়ে। যে তাফসীরগুলোতে এখানে এগুলো পাওয়া গেছে, সেগুলো কোনো মান বলে না। তাই শুধু উল্লেখটুকুই থাকল। রোযা নিয়ে সহীহ মুসলিমে (১১৫১) একটি সাধারণ হাদীস আছে, যা এ আয়াতের সঙ্গে বাঁধা নয়। তার সারকথা, রোযা আল্লাহর জন্য, প্রতিদান তিনিই দেন। আর রোযাদারের এক আনন্দ ইফতারের সময়, আরেক আনন্দ রবের সঙ্গে সাক্ষাতে। হাদীসটি উদ্ধৃত হয়েছে ৩৯:১০-এর ভাবনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Shepherd Racing His Days",
          "bn": "দিনের সঙ্গে পাল্লা দেওয়া রাখাল"
        },
        "p": [
          {
            "en": "Under this verse as-Suyuti places a story from al-Bayhaqi, told by Nafi'. It is a report about a Companion, not a saying of the Prophet ﷺ, and as-Suyuti gives no grading. Ibn 'Umar (RA) had gone out near Madinah with some companions, and they had spread their food when a shepherd passed and greeted them. Ibn 'Umar invited him to eat. I am fasting, said the shepherd. Ibn 'Umar asked: on a day of such burning heat, in these hills, behind these sheep? By Allah, he answered, I am racing to use my passing days, ayyami al-khaliyah.",
            "bn": "এ আয়াতের নিচে সুয়ূতী বায়হাকী থেকে একটি ঘটনা আনেন, বর্ণনা করেছেন নাফি'। এটি একজন সাহাবীকে নিয়ে বর্ণনা, নবী ﷺ-এর বাণী নয়, আর সুয়ূতী এর কোনো মান উল্লেখ করেননি। ইবন উমর (রাঃ) কয়েকজন সঙ্গী নিয়ে মদীনার আশপাশে কোথাও বেরিয়েছিলেন। খাবার বিছানো হয়েছে, এমন সময় এক রাখাল পাশ দিয়ে যেতে যেতে সালাম দিলেন। ইবন উমর তাঁকে খেতে ডাকলেন। রাখাল বললেন, আমি রোযা আছি। ইবন উমর জিজ্ঞেস করলেন, এমন আগুনঝরা গরমের দিনে, এই পাহাড়ে, এই ভেড়ার পালের পেছনে? তিনি বললেন, আল্লাহর কসম, আমি আমার চলে যাওয়া দিনগুলোকে, আইয়ামিয়াল খালিয়াকে, কাজে লাগাতে ছুটছি।"
          },
          {
            "en": "Wanting to test his scruples, Ibn 'Umar (RA) offered to buy a sheep and give him some of the meat to break his fast with. They are not mine, he said; they are my master's. And what could your master do, if you told him the wolf had eaten it? The shepherd turned away, raising his finger to the sky: then where is Allah? Ibn 'Umar kept repeating those words. Back in Madinah he bought flock and shepherd from the master, freed the man and gave him the sheep. This page adds its own note: it is one man's choice, and asks nobody to fast where it would harm them.",
            "bn": "ইবন উমর (রাঃ) তাঁর পরহেজগারি যাচাই করতে চাইলেন। বললেন, একটা ভেড়া আমাদের কাছে বেচো, গোশতের ভাগ তোমাকেও দেব, তা দিয়ে ইফতার করবে। রাখাল বললেন, এগুলো আমার নয়, আমার মনিবের। ইবন উমর বললেন, যদি বলো নেকড়ে খেয়ে ফেলেছে, মনিব আর কী করবেন? রাখাল আকাশের দিকে আঙুল তুলে মুখ ফিরিয়ে চলে গেলেন, বলতে বলতে: তাহলে আল্লাহ কোথায়? ইবন উমর কথাটা বারবার আওড়াতে থাকলেন। মদীনায় ফিরে তিনি মনিবের কাছ থেকে ভেড়ার পাল আর রাখাল দুটোই কিনে নিলেন, মানুষটিকে মুক্ত করে দিলেন, আর ভেড়াগুলো তাঁকেই দিয়ে দিলেন। এ লেখার নিজের একটি কথা: এটি একজন মানুষের নিজের বেছে নেওয়া পথ। যেখানে রোযা শরীরের ক্ষতি করবে, সেখানে কাউকে রোযা রাখতে এ ঘটনা বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Name, Then Everyone",
          "bn": "একটি নাম, তারপর সবাই"
        },
        "p": [
          {
            "en": "Al-Qurtubi relates from ad-Dahhak and Muqatil that this came down about Abu Salama 'Abdullah ibn 'Abd al-Asad (RA), of Makhzum. He cites no chain and no grading, so the report stays a report. Then he widens it: the meaning takes in all the people of happiness, and his proof is the plural of this very verse, eat and drink. As-Samarqandi also records the view that the passage is about all believers. It names nobody living. Who will hear these words is known to Allah, and no reader can hand them out or withhold them.",
            "bn": "দাহহাক ও মুকাতিল থেকে কুরতুবী বর্ণনা করেন, এ আয়াত নাযিল হয়েছিল মাখযূম গোত্রের আবু সালামা আবদুল্লাহ ইবন আবদুল আসাদ (রাঃ)-কে নিয়ে। কোনো সনদ বা মান তিনি দেন না, তাই বর্ণনাটি বর্ণনা হয়েই থাকে। এরপর তিনি পরিধি বাড়ান: অর্থটা সব সৌভাগ্যবান মানুষকে জড়িয়ে নেয়। তাঁর প্রমাণ এই আয়াতেরই বহুবচন, খাও ও পান করো। সামারকান্দীও একটি মত তুলে ধরেন যে, কথাটা সব মুমিনকে নিয়ে। আয়াত জীবিত কারও নাম নেয় না। এ কথা কারা শুনবে, তা আল্লাহ জানেন। কোনো পাঠক তা কাউকে বিলিয়েও দিতে পারে না, কারও কাছ থেকে কেড়েও নিতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Told It Is Yours, Given Freely",
          "bn": "তোমারই বলা হলো, তবু দান"
        },
        "p": [
          {
            "en": "Why mention deeds at such a moment? Al-Biqa'i hears an added pleasure in it: people love best to eat what their own hands have earned, and here no creature can claim to have done them a favour. As-Sa'di calls deeds a cause Allah made for entering Paradise. Ibn Kathir guards the other side. The words are said out of grace and kindness, he writes, and he sets beside them the Prophet's ﷺ teaching that nobody's deeds will bring him into Paradise without Allah's mercy. The reflections on 69:23 and 5:10 quote it, in two of al-Bukhari's wordings. The deed is named, and the gift stays a gift.",
            "bn": "এমন মুহূর্তে তাদের আমলের কথা তোলা কেন? বিকাঈ এতে বাড়তি এক আনন্দ শোনেন: মানুষ সবচেয়ে ভালোবাসে নিজের হাতের কামাই খেতে, আর এখানে কোনো সৃষ্টি এসে বলতে পারে না যে সে দয়া করেছে। সা'দী বলেন, আমলকে আল্লাহ জান্নাতে প্রবেশের একটি কারণ বানিয়েছেন। অন্য দিকটা আগলে রাখেন ইবন কাসীর। তিনি লেখেন, কথাগুলো বলা হবে অনুগ্রহ আর দয়া থেকে। পাশে রাখেন নবী ﷺ-এর শিক্ষা: আল্লাহর রহমত ছাড়া কারও আমল তাকে জান্নাতে ঢোকাবে না। বুখারীর দুই রকম শব্দে হাদীসটি উদ্ধৃত আছে ৬৯:২৩ ও ৫:১০-এর ভাবনায়। আমলের নাম নেওয়া হলো, কিন্তু দান দানই রইল।"
          },
          {
            "en": "For some readers food is not a simple joy. There may be an illness, a pregnancy, old age, a long struggle with eating, or an empty kitchen. Nothing in this verse measures a person by appetite or by the ability to fast; as-Sa'di's list has room for a prayer, a kind word, a remembrance whispered in bed. So take care of the body you were given, without guilt. And if there is food to spare tonight, send a plate to someone who has none. The day will be gone by morning, and the plate will have gone ahead.",
            "bn": "সব পাঠকের কাছে খাবার সহজ আনন্দ নয়। কারও অসুখ আছে, কেউ গর্ভবতী, কারও বয়স হয়েছে, কারও খাওয়া নিয়ে বহুদিনের লড়াই, কারও রান্নাঘর খালি। এ আয়াতের কোথাও মানুষকে মাপা হয়নি তার ক্ষুধা দিয়ে বা রোযা রাখার সামর্থ্য দিয়ে। সা'দীর তালিকায় জায়গা আছে একটি নামাযের, একটু ভালো ব্যবহারের, বিছানায় শুয়ে ফিসফিস করে করা জিকিরের। তাই যে শরীর আপনাকে দেওয়া হয়েছে, অপরাধবোধ ছাড়াই তার যত্ন নিন। আর আজ রাতে ঘরে বাড়তি খাবার থাকলে এক প্লেট পাঠিয়ে দিন এমন কাউকে, যার নেই। সকাল হতে হতে দিনটি চলে যাবে, কিন্তু প্লেটটি আগেই পৌঁছে যাবে।"
          }
        ]
      }
    ]
  },
  "69:25": {
    "sections": [
      {
        "h": {
          "en": "A Turn After the Garden",
          "bn": "বাগানের পরে মোড়"
        },
        "p": [
          {
            "en": "Wa-amma man utiya kitabahu bi-shimalihi fa-yaqulu ya laytani lam uta kitabiyah: but as for he who is given his record in his left hand, he will say, I wish I had not been given my record. The verse is ten words long in Arabic. The verse before it, 69:24, closed a scene of reward with an invitation to eat and drink for what was put forth in the days past. Ours opens with wa-amma, but as for, and turns from the garden to a second man.",
            "bn": "ওয়া আম্মা মান ঊতিয়া কিতাবাহু বিশিমালিহি ফাইয়াকূলু ইয়া লাইতানী লাম ঊতা কিতাবিয়াহ: আর যাকে তার আমলনামা দেওয়া হবে তার বাম হাতে, সে বলবে, হায়, আমাকে যদি আমার আমলনামা না দেওয়া হত! আরবিতে আয়াতটি ১০টি শব্দের। এর ঠিক আগে ৬৯:২৪ পুরস্কারের এক দৃশ্য শেষ করেছে এই আমন্ত্রণে: বিগত দিনগুলোতে যা আগে পাঠিয়েছ, তার বিনিময়ে তৃপ্তির সঙ্গে খাও, পান কর। আমাদের আয়াত খোলে 'ওয়া আম্মা' দিয়ে, মানে 'আর যার কথা বলতে হয়'। বাগান থেকে চোখ সরে যায় দ্বিতীয় এক মানুষের দিকে।"
          },
          {
            "en": "Both verbs that matter are passive. Utiya, he is given, and lam uta, I had not been given: in neither does the man act. He does not reach for the record or choose the hand it comes to. Something is handed to him, and the only thing in the verse that is his own is the sentence he says when it arrives. The commentators consulted for this verse keep to that shape. They spend their words on what the record is, how it is handed, and what the wish means.",
            "bn": "আয়াতের দুটি মূল ক্রিয়াই কর্মবাচ্যে। 'ঊতিয়া' মানে তাকে দেওয়া হল, আর 'লাম ঊতা' মানে আমাকে দেওয়া না হত। কোনোটাতেই লোকটি নিজে কিছু করছে না। আমলনামার দিকে সে হাত বাড়ায় না, কোন হাতে আসবে তাও সে বেছে নেয় না। জিনিসটা তার হাতে তুলে দেওয়া হয়। আয়াতে তার নিজের বলতে শুধু সেই বাক্যটুকু, যা আমলনামা হাতে আসার পর সে উচ্চারণ করে। এ আয়াতের যেসব তাফসীর সামনে আছে, সেগুলোও এই কাঠামো ধরে চলে। তাদের আলোচনা তিনটি প্রশ্ন ঘিরে: আমলনামাটা কী, কীভাবে তা দেওয়া হয়, আর ইচ্ছাটার অর্থ কী।"
          }
        ]
      },
      {
        "h": {
          "en": "What Reaches His Hand",
          "bn": "হাতে যা এসে পৌঁছায়"
        },
        "p": [
          {
            "en": "At-Tabari restates the verse in plainer words: as for whoever is given, on that Day, the record of his deeds, kitab a'malihi, in his left hand. His gloss makes two things explicit that the verse leaves implied. The time is yawma'idhin, that Day, which ties the verse back to the Day the surah has been describing. And the book is a book of deeds. The Muyassar uses the same phrase, kitab a'malihi, and as-Sa'di makes it plural and specific: kutub a'malihim as-sayyi'a, the records of their evil deeds.",
            "bn": "তাবারী আয়াতটিকে আরও সহজ ভাষায় বলেন: আর যাকে সেদিন তার আমলের খাতা, 'কিতাবু আ'মালিহি', দেওয়া হবে তার বাম হাতে। আয়াতে যা ইঙ্গিতে আছে, তাঁর ব্যাখ্যায় এমন দুটি কথা খোলাখুলি এসে যায়। প্রথমটি সময়: 'ইয়াওমাইযিন', সেদিন। এ শব্দ আয়াতটিকে বেঁধে দেয় সেই দিনের সঙ্গে, যার ছবি সূরাটি এতক্ষণ আঁকছিল। দ্বিতীয়টি খাতার পরিচয়: এ হল আমলের খাতা। মুয়াসসারও একই কথা বলে, 'কিতাবু আ'মালিহি'। সা'দী শব্দটিকে বহুবচন করেন এবং আরও নির্দিষ্ট করে দেন: 'কুতুবু আ'মালিহিমুস সাইয়্যিআহ', তাদের মন্দ আমলের খাতাগুলো।"
          },
          {
            "en": "Ibn Kathir places the scene. His Arabic says the record is given fi al-'arasat, on the open grounds of the gathering, which the English abridgement renders as when the people are brought before Allah. He calls the passage an account of the condition of al-ashqiya', the wretched, and the abridgement heads it the bad condition of whoever is given his record in his left hand. Apart from al-Qurtubi's narration, taken up below, these sources say no more about the record's contents than that they are his deeds.",
            "bn": "ইবন কাসীর দৃশ্যটির জায়গা চিনিয়ে দেন। তাঁর আরবি ভাষ্যে আমলনামা দেওয়া হয় 'ফিল আরাসাত', মানে হাশরের খোলা প্রান্তরে। ইংরেজি সংক্ষিপ্ত সংস্করণ কথাটির অনুবাদ করেছে এভাবে: যখন মানুষকে আল্লাহর সামনে হাজির করা হবে। তিনি এ অংশকে বলেন 'আল-আশকিয়া', অর্থাৎ হতভাগাদের অবস্থার বিবরণ। সংক্ষিপ্ত সংস্করণের শিরোনামও তাই: যাকে বাম হাতে আমলনামা দেওয়া হবে, তার করুণ অবস্থা। নিচে কুরতুবীর বর্ণনার কথা আসবে। সেটুকু বাদ দিলে এসব সূত্র আমলনামার ভেতরের কথা নিয়ে এর বেশি কিছু বলে না যে, তাতে আছে তার আমল।"
          }
        ]
      },
      {
        "h": {
          "en": "Behind the Back",
          "bn": "পিঠের পেছন দিয়ে"
        },
        "p": [
          {
            "en": "Bi-shimalihi: in his left hand. At-Tabari, the Muyassar and Ibn Kathir repeat the phrase without describing how the handing happens. Al-Baghawi is the one who does. He quotes Ibn as-Sa'ib: his left hand is twisted round behind his back, and then he is given his record. He then adds a second account under qila, it is said: his left hand is pulled out from his chest to behind his back, and then he is given his record. Neither account appears in the other sources consulted for this verse.",
            "bn": "বিশিমালিহি: তার বাম হাতে। তাবারী, মুয়াসসার আর ইবন কাসীর শব্দটি উল্লেখ করেন, কিন্তু হাতে দেওয়াটা কীভাবে ঘটে তা বলেন না। সে বর্ণনা দেন বাগাভী। তিনি ইবনুস সাইবের কথা আনেন: তার বাম হাত মুচড়ে পিঠের পেছনে নেওয়া হবে, তারপর তাকে আমলনামা দেওয়া হবে। এরপর 'কীলা', অর্থাৎ 'বলা হয়' কথাটি দিয়ে তিনি আরেকটি বর্ণনা যোগ করেন: তার বাম হাত বুক থেকে টেনে বের করে পিঠের পেছনে নেওয়া হবে, তারপর আমলনামা দেওয়া হবে। এ আয়াতের অন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিতে এ দুই বর্ণনার একটিও নেই।"
          },
          {
            "en": "The two accounts differ in the verb, twisting against pulling out, and al-Baghawi does not choose between them. He ties neither to another verse, so they are reported here as his, with the attributions he gives, and no further. What they share is the end point: before the record arrives, the hand that takes it has been moved behind him. The other commentators leave the picture at the left hand alone, and that is where the verse itself leaves it.",
            "bn": "দুই বর্ণনার পার্থক্য ক্রিয়াপদে। একটিতে হাত মোচড়ানো, অন্যটিতে টেনে বের করা। বাগাভী এর কোনোটিকে অন্যটির উপর প্রাধান্য দেন না। অন্য কোনো আয়াতের সঙ্গেও তিনি এগুলোকে যুক্ত করেন না। তাই এখানে বর্ণনা দুটি তাঁরই নামে, তাঁর দেওয়া সূত্রসহ রাখা হল, এর বেশি নয়। দুটির মিল শেষ জায়গায়। আমলনামা আসার আগেই যে হাত তা গ্রহণ করবে, সেটিকে তার পিঠের পেছনে সরিয়ে নেওয়া হয়। বাকি তাফসীরকারেরা ছবিটা থামান শুধু বাম হাতে এসে। আয়াত নিজেও সেখানেই থামে।"
          },
          {
            "en": "As-Sa'di gives a reason for the left hand, in four nouns. The people of wretchedness are given their records in their left hands tamyizan lahum wa-khizyan wa-'aran wa-fadihatan: as a mark that sets them apart, and as disgrace, shame and public exposure. On his reading the hand is itself the first part of what happens to the man. Before he has read a line, the way the record reaches him has already set him apart in front of everyone.",
            "bn": "বাম হাত কেন, সা'দী তার কারণ বলেন ৪টি শব্দে। হতভাগাদের আমলনামা তাদের বাম হাতে দেওয়া হয় 'তাময়ীযান লাহুম ওয়া খিযয়ান ওয়া আরান ওয়া ফাদীহাতান'। অর্থাৎ তাদের আলাদা করে চিনিয়ে দিতে, আর লাঞ্ছনা, লজ্জা ও প্রকাশ্য অপমান হিসেবে। তাঁর ব্যাখ্যায় হাতটাই লোকটির উপর যা ঘটছে তার প্রথম অংশ। একটা লাইনও পড়ার আগে আমলনামা যেভাবে তার কাছে পৌঁছায়, সেটাই সবার সামনে তাকে আলাদা করে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Wishing Not to Know",
          "bn": "না জানার আকুতি"
        },
        "p": [
          {
            "en": "Then the speech: ya laytani lam uta kitabiyah, oh, I wish I had not been given my record. Ya layta is a particle of wishing. What he wishes for is narrow and exact. He does not wish the record said something else, or that its pages were fewer. He wishes it had never been handed to him at all. At-Tabari restates the clause with the more common verb, ya laytani lam u'ta kitabiyah, and the Muyassar does the same, dropping the final ha: ya laytani lam u'ta kitabi.",
            "bn": "এরপর তার কথা: ইয়া লাইতানী লাম ঊতা কিতাবিয়াহ, হায়, আমাকে যদি আমার আমলনামা না দেওয়া হত! 'ইয়া লাইতা' আকাঙ্ক্ষা প্রকাশের শব্দ। লোকটি যা চায়, তা খুব সীমিত, খুব নির্দিষ্ট। সে চায় না যে খাতায় অন্য কিছু লেখা থাকুক, কিংবা পাতা কম হোক। সে চায়, খাতাটা যেন তার হাতে দেওয়াই না হত। তাবারী বাক্যটি বলেন বেশি প্রচলিত ক্রিয়া দিয়ে: 'ইয়া লাইতানী লাম উ'তা কিতাবিয়াহ'। মুয়াসসারও তাই করে, তবে শেষের 'হা' বাদ দিয়ে: 'ইয়া লাইতানী লাম উ'তা কিতাবী'।"
          },
          {
            "en": "The commentators name the feeling behind the sentence, and each uses a different word. Ibn Kathir says that at that moment yandamu ghayat an-nadam, he regrets with the utmost regret, which the abridgement gives as he will be very remorseful. The Muyassar has him speak nadiman mutahassiran, regretful and consumed with sorrow. As-Sa'di says he speaks min al-hamm wa-l-ghamm wa-l-khizy, out of worry, grief and disgrace. None of them softens the moment, and none of them adds a reply to it.",
            "bn": "বাক্যটির পেছনের অনুভূতির নাম দেন তাফসীরকারেরা, প্রত্যেকে ভিন্ন শব্দে। ইবন কাসীর বলেন, তখন সে 'ইয়ানদামু গায়াতান নাদাম', চরম অনুশোচনায় ভোগে। সংক্ষিপ্ত ইংরেজি সংস্করণে আছে, সে ভীষণ অনুতপ্ত হবে। মুয়াসসারের ভাষায় সে কথাটা বলে 'নাদিমান মুতাহাসসিরান', অনুতাপে আর আফসোসে পুড়তে পুড়তে। সা'দী বলেন, সে বলে 'মিনাল হাম্মি ওয়াল গাম্মি ওয়াল খিযই', দুশ্চিন্তা, দুঃখ আর লাঞ্ছনা থেকে। তাঁদের কেউ মুহূর্তটাকে নরম করেন না। কেউ এর কোনো জবাবও জুড়ে দেন না।"
          },
          {
            "en": "As-Sa'di is also the one who says why. He wishes it, in his words, because he is given tidings of entering the Fire and of al-khasara al-abadiyya, everlasting loss. On that reading the record does more than list what was done. Being handed it in that hand is itself the news, and the wish not to have received it is a wish not to have heard what it announces. The verse does not spell this out; it is as-Sa'di's gloss, and among these sources he alone states a reason in so many words.",
            "bn": "কেন এ ইচ্ছা, সেটাও বলেন সা'দী। তাঁর ভাষায়, কারণ তাকে জাহান্নামে প্রবেশের আর 'আল-খাসারাতুল আবাদিয়্যাহ', চিরস্থায়ী ক্ষতির খবর দেওয়া হচ্ছে। এ ব্যাখ্যায় আমলনামা শুধু কৃতকর্মের ফর্দ নয়। ওই হাতে সেটা পাওয়াই এক খবর। তাই তা না পাওয়ার ইচ্ছা আসলে সেই খবর না শোনার ইচ্ছা। আয়াত নিজে কথাটা খুলে বলে না। এটা সা'দীর ব্যাখ্যা, আর এসব সূত্রের মধ্যে কেবল তিনিই স্পষ্ট ভাষায় একটা কারণ উল্লেখ করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Black Book Turned Over",
          "bn": "উল্টে দেখা কালো খাতা"
        },
        "p": [
          {
            "en": "Al-Qurtubi's comment on this verse is a long narrated description, and it needs a caution first. The passage consulted for this verse begins partway through, with the words and if the man was a head in evil, so the narrator and the chain do not appear in it. It is reported here as something al-Qurtubi carries, not as a hadith, and nothing else in this article rests on it. It describes one kind of man: a leader in evil who called people to it, commanded it and gathered many followers.",
            "bn": "এ আয়াতে কুরতুবীর আলোচনা একটি দীর্ঘ বর্ণনা। তবে আগে একটা সতর্কতা দরকার। এ আয়াতে তাঁর তাফসীরের যে অংশটুকু সামনে আছে, তা শুরু হয়েছে মাঝপথ থেকে, এই কথায়: 'আর লোকটি যদি মন্দের নেতা হয়'। ফলে বর্ণনাকারী কে, সনদ কী, তা এতে নেই। তাই এখানে এটিকে হাদিস হিসেবে নয়, কুরতুবী যা উদ্ধৃত করেছেন সেভাবেই রাখা হল। এ প্রবন্ধের আর কোনো কথা এর উপর দাঁড়িয়ে নেই। বর্ণনাটি এক বিশেষ ধরনের মানুষের। সে ছিল মন্দের নেতা, মানুষকে সেদিকে ডাকত, তার হুকুম দিত, আর তার পেছনে জুটেছিল অনেক অনুসারী।"
          },
          {
            "en": "He is called by his own name and his father's name, and comes forward to his reckoning. A black book with black writing is brought out for him, his good deeds on the inside and his evil deeds on the outside. He reads the good deeds first and thinks he will be saved, until at the end he finds: these are your good deeds, and they have been turned back on you. His face darkens and he despairs of any good. He turns the book over to the evil deeds, and at their end he finds: these are your evil deeds, doubled against you.",
            "bn": "তাকে তার নিজের নাম আর বাবার নাম ধরে ডাকা হয়। সে এগিয়ে আসে হিসাব দিতে। তার জন্য বের করা হয় কালো এক খাতা, লেখাও কালো। ভেতরের দিকে তার নেকি, বাইরের দিকে তার গুনাহ। প্রথমে সে নেকিগুলো পড়ে, আর ভাবে সে বেঁচে যাবে। শেষে গিয়ে দেখে লেখা আছে: এই তোমার নেকি, আর এগুলো তোমাকে ফিরিয়ে দেওয়া হয়েছে। তার চেহারা কালো হয়ে যায়, কল্যাণের সব আশা সে হারিয়ে ফেলে। তারপর খাতা উল্টে সে গুনাহগুলো পড়ে। সেগুলোর শেষে দেখে লেখা: এই তোমার গুনাহ, আর এগুলো তোমার উপর দ্বিগুণ করা হয়েছে।"
          },
          {
            "en": "The text pauses at once on that last word. Doubled, it explains, means that the punishment is multiplied for him; it does not mean that anything he did not do is added to him. Then he is enlarged for the Fire, his face blackened, clothed in garments of tar, and told: go to your companions and tell them that each of them has the like of this. He goes, the narration ends, saying: ya laytani lam uta kitabiyah. In this telling the verse is spoken after the reading, on his way to his companions.",
            "bn": "শেষ শব্দটিতে এসে বর্ণনা সঙ্গে সঙ্গে থেমে ব্যাখ্যা দেয়। দ্বিগুণ মানে তার শাস্তি বাড়িয়ে দেওয়া হবে। এর মানে এই নয় যে, যা সে করেনি তা তার ঘাড়ে চাপানো হবে। এরপর জাহান্নামের জন্য তার দেহ বিশাল করা হয়, চেহারা কালো হয়ে যায়, তাকে আলকাতরার পোশাক পরানো হয়। তাকে বলা হয়: তোমার সঙ্গীদের কাছে যাও, তাদের জানিয়ে দাও যে তাদের প্রত্যেকের জন্য এমনটাই আছে। বর্ণনার শেষে দেখা যায়, সে চলে যাচ্ছে আর বলছে: ইয়া লাইতানী লাম ঊতা কিতাবিয়াহ। এ বর্ণনা অনুযায়ী আয়াতের কথাটা সে বলে পড়া শেষ করার পর, সঙ্গীদের কাছে যাওয়ার পথে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Left Hand Is Meant",
          "bn": "বাম হাত কার, সে প্রশ্ন"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks only of what it names: a man on the Day of Reckoning receiving his record in his left hand and wishing he had not. It licenses nothing against any living person or any community. It gives no one a test for deciding who among the people they know belongs to the left hand, and no one's standing with Allah can be read from it. Ibn Kathir's al-ashqiya' and as-Sa'di's ahl ash-shaqa', the people of wretchedness, name an outcome of that Day, not a label for anyone now.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, তা-ই বর্ণনা করে: হিসাবের দিনে একজন মানুষ বাম হাতে আমলনামা পাচ্ছে, আর চাইছে যেন তা না পেত। এ আয়াত কোনো জীবিত মানুষ বা কোনো জনগোষ্ঠীর বিরুদ্ধে কিছুরই অনুমতি দেয় না। পরিচিতদের মধ্যে কে বাম হাতের দলে, তা বিচার করার কোনো মাপকাঠিও এটি কাউকে দেয় না। আল্লাহর কাছে কার কী অবস্থান, তাও এ থেকে পড়া যায় না। ইবন কাসীরের 'আল-আশকিয়া' আর সা'দীর 'আহলুশ শাকা', মানে হতভাগার দল, সেদিনের পরিণতির নাম। আজ কারও গায়ে লাগানোর তকমা নয়।"
          },
          {
            "en": "Even al-Qurtubi's narration, which does describe a particular kind of man, shows him only at the moment his record is read; it does not tell its listener whom to point at. For anyone reading this verse, the record it is really about is the reader's own. In 69:24 the reward is for what was put forth in the days past. For the person reading, those days are still today, and the pages are still being filled. That is the use the verse leaves open: to read one's own record while it can still change.",
            "bn": "কুরতুবীর বর্ণনা নির্দিষ্ট এক ধরনের মানুষের কথা বলে ঠিকই। তবু তাকে দেখায় শুধু আমলনামা পড়ার মুহূর্তে। কার দিকে আঙুল তুলতে হবে, তা শ্রোতাকে বলে দেয় না। যে-ই এ আয়াত পড়ুক, আসলে আয়াতটি তার নিজের আমলনামার কথাই বলছে। ৬৯:২৪ আয়াতে পুরস্কার দেওয়া হয় বিগত দিনগুলোতে আগে পাঠানো আমলের জন্য। পাঠকের জন্য সেই দিনগুলো এখনো চলছে, আজও তারই একটা, আর পাতাগুলো এখনো ভরছে। আয়াতটি কাজে লাগানোর পথ তাই একটাই খোলা: বদলানোর সুযোগ থাকতে থাকতে নিজের আমলনামা নিজে পড়ে দেখা।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Speech Runs On",
          "bn": "কথা যেখানে গড়িয়ে চলে"
        },
        "p": [
          {
            "en": "The man does not stop at this sentence. Ibn Kathir quotes the following verses with it in a single quotation, and the Muyassar reads 69:25 to 69:29 as a continuous speech of regret: his wish not to have known his recompense, his wish that the death he died in the world had ended his affair, the wealth that did not help him, and his hujja, his argument, that is gone. Each of those clauses has its own verse, and they are left to their own entries.",
            "bn": "লোকটি এই বাক্যে থেমে থাকে না। ইবন কাসীর পরের আয়াতগুলো এর সঙ্গে এক উদ্ধৃতিতেই আনেন। মুয়াসসার ৬৯:২৫ থেকে ৬৯:২৯ পর্যন্ত পুরোটাকে পড়ে আফসোসের একটানা কথা হিসেবে। সে চায়, নিজের প্রতিফল কী তা যদি না জানত। চায়, দুনিয়ায় যে মৃত্যু সে বরণ করেছিল, তাতেই যদি সব চুকে যেত। তারপর আসে সেই সম্পদের কথা, যা তার কোনো কাজে আসেনি, আর তার 'হুজ্জাহ', মানে যুক্তির কথা, যা হারিয়ে গেছে। এ কথাগুলোর প্রতিটির নিজস্ব আয়াত আছে, তাই সেগুলোর আলোচনা সেসব আয়াতের জন্যই রইল।"
          },
          {
            "en": "No hadith is attached to this verse in the tafsirs consulted for it. Ibn Kathir's abridgement, which treats 69:25 to 69:34 as a block, cites narrations only under the later verses of that block, not under this verse, so none is reported here. Nor does any of these sources give an occasion of revelation for the verse. What they give is enough: the record named as a record of deeds, the left hand described and explained, and the wish glossed as regret, sorrow and the dread of what the record announces.",
            "bn": "এ আয়াতের যেসব তাফসীর দেখা হয়েছে, তাতে আয়াতটির সঙ্গে যুক্ত কোনো হাদিস নেই। ইবন কাসীরের সংক্ষিপ্ত সংস্করণ ৬৯:২৫ থেকে ৬৯:৩৪ পর্যন্ত একসঙ্গে আলোচনা করে। সেখানে বর্ণনাগুলো এসেছে ওই অংশের পরের আয়াতগুলোর অধীনে, এ আয়াতের অধীনে নয়। তাই এখানে কোনোটিই উল্লেখ করা হল না। এ সূত্রগুলোর কোনোটি আয়াতটির শানে নুযূলও উল্লেখ করে না। তারা যা দেয়, তাই যথেষ্ট। আমলনামা মানে আমলের খাতা। বাম হাতে দেওয়ার বর্ণনা আর কারণ। আর ইচ্ছাটার ব্যাখ্যা: অনুতাপ, আফসোস, আর খাতাটা যে খবর দেয় তার ভয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Pages Still Open Today",
          "bn": "আজও খোলা পাতা"
        },
        "p": [
          {
            "en": "Set the two moments side by side, as the passage sets them. In 69:24 a reward is given for what was sent ahead in days now gone. In our verse a man stands holding the same kind of document and wishes it had never reached him. He is not asking for a second chance in that sentence; he is asking not to have been given what he was given. The verse records the wish and grants nothing. The record stays in his hand, and the passage moves on.",
            "bn": "অংশটি যেভাবে মুহূর্ত দুটিকে পাশাপাশি রাখে, সেভাবে দেখুন। ৬৯:২৪ আয়াতে পুরস্কার মেলে চলে যাওয়া দিনগুলোতে আগে পাঠানো আমলের জন্য। আমাদের আয়াতে একজন মানুষ সেই একই ধরনের খাতা হাতে দাঁড়িয়ে আছে, আর চাইছে, এটা যদি তার কাছে না পৌঁছাত! এ বাক্যে সে দ্বিতীয় সুযোগ চাইছে না। সে চাইছে, যা তাকে দেওয়া হয়েছে তা যেন দেওয়াই না হত। আয়াত ইচ্ছাটুকু লিখে রাখে, মঞ্জুর করে না কিছুই। আমলনামা তার হাতেই থেকে যায়, আর বর্ণনা সামনে এগিয়ে যায়।"
          },
          {
            "en": "That is a wish a reader can make unnecessary in advance. The pages being written today are the ones that will be handed over on that Day. A wrong put right, a debt repaid, a prayer kept, a repentance made while it can still be made: these are changes that are possible now and will not be possible then. The verse's question to its reader is not about anyone else's left hand. It is whether, on that Day, I will be glad to have been given mine.",
            "bn": "পাঠক চাইলে এই ইচ্ছাকে আগেভাগেই অপ্রয়োজনীয় করে তুলতে পারেন। আজ যে পাতাগুলো লেখা হচ্ছে, সেদিন সেগুলোই হাতে তুলে দেওয়া হবে। একটা অন্যায় শুধরে নেওয়া, একটা ঋণ শোধ করা, একটা নামাজ ঠিকমতো আদায় করা, তওবার সময় থাকতে তওবা করা: এসব বদল এখন সম্ভব, তখন আর সম্ভব হবে না। এ আয়াতের প্রশ্ন অন্য কারও বাম হাত নিয়ে নয়। প্রশ্নটা হল, সেদিন আমার আমলনামা হাতে পেয়ে আমি খুশি হব কি না।"
          }
        ]
      }
    ]
  },
  "69:28": {
    "sections": [
      {
        "h": {
          "en": "Four Words From the Left Hand",
          "bn": "বাম হাতের মানুষের চার শব্দ"
        },
        "p": [
          {
            "en": "Ma aghna 'anni maliyah: my wealth has not availed me. The verse is four words long, and it falls in the middle of a speech. At-Tabari opens his comment by naming the speaker: Allah is reporting the words of the man who was given his record in his left hand. That man began speaking in 69:25, wishing he had never been handed his record, and in 69:27 he wished that his death had been the end of him. Here, with no new introduction, he goes on.",
            "bn": "মা আগনা আন্নী মালিয়াহ: আমার ধন-সম্পদ আমার কোনো কাজে এল না। আয়াতটি মাত্র চারটি শব্দের, আর তা এসেছে চলমান এক কথার মাঝখানে। কে কথা বলছে, তাবারী শুরুতেই তা জানিয়ে দেন: যাকে তার আমলনামা বাম হাতে দেওয়া হয়েছে, আল্লাহ তার কথাই শোনাচ্ছেন। লোকটির কথা শুরু হয়েছিল ৬৯:২৫ আয়াতে। সেখানে সে চেয়েছিল, আমলনামাটা যদি তাকে না-ই দেওয়া হত। ৬৯:২৭ আয়াতে চেয়েছিল, মৃত্যুই যদি তার শেষ হত। এখানে নতুন কোনো ভূমিকা ছাড়াই সে কথা চালিয়ে যায়।"
          },
          {
            "en": "As-Sa'di marks the turn with one phrase: thumma iltafata ila malihi wa sultanihi, then he turned to his wealth and his authority. The last word, maliyah, ends in the added ha' of the pause that also closes kitabiyah and hisabiyah in the verses before it; that ending was explained under 69:19. There the same sound closed a cry of joy. Here it closes a lament.",
            "bn": "সা'দী এই মোড় ঘোরাটা ধরেন একটি বাক্যাংশে: সুম্মা ইলতাফাতা ইলা মালিহি ওয়া সুলতানিহি, তারপর সে ফিরে তাকাল তার সম্পদ আর ক্ষমতার দিকে। শেষ শব্দ মালিয়াহ-র শেষে থামার জন্য যে বাড়তি হা যোগ হয়েছে, তা আগের আয়াতগুলোর কিতাবিয়াহ আর হিসাবিয়াহ-তেও আছে। এর ব্যাখ্যা ৬৯:১৯ আয়াতের আলোচনায় এসেছে। সেখানে একই ধ্বনিতে শেষ হয়েছিল আনন্দের ডাক। এখানে শেষ হয় আক্ষেপ।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Pushed Away",
          "bn": "কিছুই ঠেকানো গেল না"
        },
        "p": [
          {
            "en": "At-Tabari's gloss is short and exact: lam yadfa' 'anhu maluhu alladhi kana yamlikuhu fi d-dunya min 'adhabi llahi shay'an. His wealth, which he used to own in the world, did not push away from him anything of Allah's punishment. Al-Baghawi gives nearly the same sentence in the speaker's own voice: it did not push away from me anything of Allah's punishment. Both read aghna 'an as repelling. The wealth is pictured standing between a man and what is coming at him, and failing to turn it aside.",
            "bn": "তাবারীর ব্যাখ্যা ছোট, কিন্তু নিখুঁত: লাম ইয়াদফা' আনহু মালুহুল্লাযী কানা ইয়ামলিকুহু ফিদ-দুনইয়া মিন আযাবিল্লাহি শাইআ। দুনিয়ায় যে সম্পদের মালিক সে ছিল, তা আল্লাহর আযাবের কিছুই তার থেকে ঠেকাতে পারেনি। বাগাভী প্রায় একই কথা বলেন বক্তার নিজের মুখে: আল্লাহর আযাবের কিছুই তা আমার থেকে ঠেকাতে পারেনি। দুজনেই আগনা আন কথাটিকে পড়েন ঠেকানো অর্থে। ছবিটা এমন: সম্পদ যেন মানুষটি আর ধেয়ে আসা বিপদের মাঝখানে দাঁড়িয়ে আছে, অথচ তাকে এক চুলও সরাতে পারছে না।"
          },
          {
            "en": "Two small words in these glosses carry weight. The first is shay'an, anything. Neither commentator says the wealth repelled too little; both say it repelled nothing at all. The second is in at-Tabari alone: kana yamlikuhu, which he used to own. The ownership sits in the past tense, and the gloss places it in the world, behind him. Wealth stayed in the world where he owned it, out of reach at the very moment he wanted it.",
            "bn": "এই ব্যাখ্যাগুলোর দুটি ছোট শব্দ ভারী অর্থ বহন করে। প্রথমটি শাইআন, কিছুই। কেউ বলেন না যে সম্পদ অল্প ঠেকিয়েছে। দুজনেরই কথা, কিছুই ঠেকায়নি। দ্বিতীয়টি শুধু তাবারীর ব্যাখ্যায়: কানা ইয়ামলিকুহু, যার মালিক সে ছিল। মালিকানা এখানে অতীত কালে, আর ব্যাখ্যাটি তাকে রেখে দেয় দুনিয়ায়, লোকটির পেছনে। যে দুনিয়ায় সে সম্পদের মালিক ছিল, সম্পদ সেখানেই রয়ে গেছে। ঠিক যখন সবচেয়ে দরকার, তখনই তা নাগালের বাইরে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verb of Sufficiency",
          "bn": "অভাব মেটানোর ক্রিয়া"
        },
        "p": [
          {
            "en": "Aghna is built on the root gh-n-y, the root of being rich and free of need. Wealth is what people gather in order to be sufficient, and the verse says it made him sufficient in nothing. The same root gives istaghna, to consider oneself free of need, which the Qur'an uses of a man who sees himself as self-sufficient and so transgresses (96:6, 96:7), and of one who withholds and considers himself free of need (92:8).",
            "bn": "আগনা এসেছে গ-ন-ই ধাতু থেকে, যার মূল অর্থ ধনী হওয়া, অভাবমুক্ত হওয়া। মানুষ সম্পদ জমায় অভাব মেটাতে, নিজেকে স্বয়ংসম্পূর্ণ করতে। অথচ আয়াত বলছে, সেই সম্পদ তার কোনো অভাবই মেটাল না। একই ধাতু থেকে এসেছে ইসতাগনা, নিজেকে অভাবমুক্ত ভাবা। কুরআন শব্দটি এনেছে সেই মানুষের বেলায়, যে নিজেকে অভাবমুক্ত দেখে বলে সীমা ছাড়িয়ে যায় (৯৬:৬, ৯৬:৭)। আবার এনেছে এমন একজনের বেলায়, যে কৃপণতা করে আর নিজেকে বেপরোয়া ভাবে (৯২:৮)।"
          },
          {
            "en": "Surah al-Layl completes that thought three verses later: wa ma yughni 'anhu maluhu idha taradda, and what will his wealth avail him when he falls? (92:11). The same verb, the same noun and the same 'an meet there as here. And the root's last word belongs to Allah: you are the ones in need of Allah, while Allah is al-Ghani, the Free of need (35:15). These are the Qur'an's own verses set side by side, not a commentator's link. They show one root running from a man's sense of sufficiency to the only One who is truly sufficient.",
            "bn": "এর তিনটি আয়াত পরে সূরা লাইল কথাটা পূর্ণ করে: ওয়া মা ইউগনী আনহু মালুহু ইযা তারাদ্দা, যখন সে ধ্বংসে পড়বে, তখন তার সম্পদ তার কী কাজে আসবে? (৯২:১১)। একই ক্রিয়া, একই শব্দ মাল, একই আন সেখানেও মিলেছে, এখানেও। আর এই ধাতুর শেষ কথাটি আল্লাহর জন্য: হে মানুষ, তোমরাই আল্লাহর মুখাপেক্ষী, আর আল্লাহ তিনিই গনী, অভাবহীন (৩৫:১৫)। এগুলো কুরআনের নিজেরই আয়াত, পাশাপাশি রাখা হল মাত্র। কোনো তাফসীরকার এখানে এগুলো জুড়ে দেননি। তবু দেখা যায়, একই ধাতু মানুষের নিজেকে অভাবমুক্ত ভাবা থেকে পৌঁছে যায় সেই একমাত্র সত্তায়, যিনি সত্যিই অভাবমুক্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "Gathered, Then Gone",
          "bn": "জমানো সম্পদ, শূন্য হাত"
        },
        "p": [
          {
            "en": "The Muyassar paraphrases 69:25 to 69:29 as a single passage, and it words this verse differently: ma nafa'ani maliya lladhi jama'tuhu fi d-dunya, the wealth that I gathered in the world has not benefited me. Where at-Tabari and al-Baghawi speak of pushing away, the Muyassar speaks of benefit. The two are close, and none of these commentators sets them against each other. Still, they look at the wealth from two sides: one asks whether it could block harm, the other whether it brought any good.",
            "bn": "মুয়াসসার ৬৯:২৫ থেকে ৬৯:২৯ পর্যন্ত আয়াতগুলোর ভাবার্থ দেয় টানা এক অনুচ্ছেদে, আর এ আয়াতকে বলে অন্য শব্দে: মা নাফাআনী মালিয়াল্লাযী জামা'তুহু ফিদ-দুনইয়া, দুনিয়ায় যে সম্পদ আমি জমিয়েছিলাম, তা আমার কোনো উপকারে আসেনি। তাবারী আর বাগাভী যেখানে ঠেকানোর কথা বলেন, মুয়াসসার সেখানে বলে উপকারের কথা। দুটো কাছাকাছি, আর এই তাফসীরকারদের কেউ একটিকে অন্যটির বিপরীতে দাঁড় করাননি। তবু সম্পদকে দেখা হয় দুই দিক থেকে। একটি প্রশ্ন, তা কি ক্ষতি আটকাতে পারল? অন্যটি, তা কি কোনো ভালো এনে দিল?"
          },
          {
            "en": "Its relative clause also differs from at-Tabari's. At-Tabari describes the wealth as what the man used to own; the Muyassar describes it as what he gathered, jama'tuhu. Gathering is effort spent over years, and the sentence lets the reader feel the size of the loss: all that collecting ends in a single admission. The Muyassar opens the passage by calling the man nadiman mutahassiran, regretful and full of sorrow, and this verse is one of the things he says in that state.",
            "bn": "সম্পদের পরিচয়ও মুয়াসসার দেয় তাবারী থেকে আলাদাভাবে। তাবারীর কাছে তা লোকটির মালিকানায় থাকা সম্পদ। মুয়াসসারের কাছে তা তার জমানো সম্পদ, জামা'তুহু। জমানো মানে বছরের পর বছরের খাটুনি। বাক্যটি পড়লে ক্ষতির আকারটা টের পাওয়া যায়: এত দিনের সঞ্চয় শেষ হল এক স্বীকারোক্তিতে। অনুচ্ছেদের শুরুতেই মুয়াসসার লোকটিকে বলে নাদিমান মুতাহাসসিরান, অনুতপ্ত আর আক্ষেপে ভরা। এ আয়াত সেই অবস্থায় তার মুখের একটি কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Here Nor There",
          "bn": "দুনিয়াতেও না, আখিরাতেও না"
        },
        "p": [
          {
            "en": "As-Sa'di gives the fullest comment. Having turned to his wealth and his authority, the man finds them wabal 'alayhi, a burden upon him. As-Sa'di gives two reasons. He had sent none of it ahead for his Hereafter, lam yuqaddim minhu li-akhiratihi. And it did not help him to ransom himself from Allah's punishment. What he had counted as his strength now weighs against him.",
            "bn": "সবচেয়ে বিস্তারিত কথা সা'দীর। সম্পদ আর ক্ষমতার দিকে ফিরে লোকটি দেখে, সেগুলো তার উপর ওয়াবাল, বোঝা হয়ে চেপে বসেছে। সা'দী এর দুটি কারণ বলেন। প্রথমত, আখিরাতের জন্য সে তার কিছুই আগে পাঠায়নি, লাম ইউকাদ্দিম মিনহু লি-আখিরাতিহি। দ্বিতীয়ত, আল্লাহর আযাব থেকে মুক্তিপণ দিয়ে ছাড়া পাওয়ার কাজেও তা আসেনি। যাকে সে নিজের শক্তি ভাবত, এখন তা-ই তার বিপক্ষে ভারী হয়ে উঠেছে।"
          },
          {
            "en": "He then reads the verse on two levels. Ma nafa'ani, it did not benefit me, la fi d-dunya, lam uqaddim minhu shay'an: not in the world, since I sent none of it ahead. Wa la fi l-akhira, qad dhahaba waqtu naf'ihi: nor in the Hereafter, since the time of its benefit has gone. The second clause is the sharper one. Wealth is not called useless in itself. It had a season in which it could have helped him, and that season has closed.",
            "bn": "এরপর তিনি আয়াতটি পড়েন দুই স্তরে। মা নাফাআনী, তা আমার উপকারে আসেনি, লা ফিদ-দুনইয়া, লাম উকাদ্দিম মিনহু শাইআ: দুনিয়াতেও না, কারণ তার কিছুই আমি আগে পাঠাইনি। ওয়া লা ফিল-আখিরাহ, কাদ যাহাবা ওয়াকতু নাফ'ইহি: আখিরাতেও না, কারণ তার উপকারের সময় পেরিয়ে গেছে। দ্বিতীয় কথাটাই বেশি ধারালো। সম্পদকে এখানে নিজে থেকে অকেজো বলা হয়নি। তার একটা মৌসুম ছিল, যখন তা লোকটির কাজে আসতে পারত। সেই মৌসুম এখন শেষ।"
          },
          {
            "en": "As-Sa'di's verb, qaddama, to send ahead, is the verb the Qur'an puts in the mouth of another man full of regret: ya laytani qaddamtu li-hayati, oh, I wish I had sent ahead for my life (89:24). And in this surah, just before the left hand appears, the people of the right hand are told to eat and drink bima aslaftum, for what you sent forward in the days past (69:24). As-Sa'di does not cite either verse here; the echo lies in the Qur'an's wording, set beside his gloss.",
            "bn": "সা'দীর ক্রিয়া কাদ্দামা, আগে পাঠানো। কুরআন এই ক্রিয়াই বসিয়েছে আক্ষেপে ভরা আরেক মানুষের মুখে: ইয়া লাইতানী কাদ্দামতু লি-হায়াতী, হায়! আমার এ জীবনের জন্য যদি আগে কিছু পাঠাতাম (৮৯:২৪)। আর এই সূরাতেই বাম হাতের কথা আসার ঠিক আগে ডান হাতের মানুষদের বলা হয়েছে, খাও আর পান কর বিমা আসলাফতুম, বিগত দিনগুলোতে যা আগে পাঠিয়েছ তার বিনিময়ে (৬৯:২৪)। সা'দী এখানে এ দুটি আয়াতের কোনোটিই উল্লেখ করেননি। প্রতিধ্বনিটা কুরআনের শব্দেই, তাঁর ব্যাখ্যার পাশে রাখা হল মাত্র।"
          }
        ]
      },
      {
        "h": {
          "en": "Left Alone With It",
          "bn": "পাশে আর কেউ নেই"
        },
        "p": [
          {
            "en": "Ibn Kathir comments on 69:28 and 69:29 in one sentence: lam yadfa' 'anni mali wa la jahi 'adhaba llahi wa ba'sahu, neither my wealth nor my standing pushed away from me Allah's punishment and His might. The English abridgement of his tafsir renders jah as honour. Then he states what the two verses together leave the man with: bal khalasa l-amru ilayya wahdi, fa-la mu'ina li wa la mujir. Rather, the matter has come down to me alone, and I have no helper and no protector.",
            "bn": "ইবন কাসীর ৬৯:২৮ ও ৬৯:২৯ আয়াতের ব্যাখ্যা দেন একটি বাক্যে: লাম ইয়াদফা' আন্নী মালী ওয়া লা জাহী আযাবাল্লাহি ওয়া বা'সাহু, আমার সম্পদ বা আমার প্রভাব-প্রতিপত্তি আল্লাহর আযাব ও তাঁর পাকড়াও আমার থেকে ঠেকাতে পারেনি। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে জাহ শব্দের অনুবাদ সম্মান। তারপর তিনি বলেন, এ দুটি আয়াত মিলে লোকটিকে কোথায় দাঁড় করায়: বাল খালাসাল আমরু ইলাইয়া ওয়াহদী, ফালা মু'ঈনা লী ওয়ালা মুজীর। বরং ব্যাপারটা এখন শুধু আমার একার। না আছে কোনো সাহায্যকারী, না কোনো আশ্রয়দাতা।"
          },
          {
            "en": "That last clause is Ibn Kathir's own, and it widens the verse. In the world, wealth and standing gather people around a man: those who work for him, owe him or want something from him. His gloss leaves none of them, no helper and no protector, and what remains is the man and his record. He does not say what the wealth was or how it was earned, and neither do the other commentators read for this verse.",
            "bn": "শেষ বাক্যাংশটি ইবন কাসীরের নিজের, আর তা আয়াতের পরিধি বাড়িয়ে দেয়। দুনিয়ায় সম্পদ আর প্রভাব মানুষের চারপাশে লোক জড়ো করে। কেউ তার কাজ করে, কেউ তার কাছে ঋণী, কেউ তার কাছে কিছু চায়। ইবন কাসীরের ব্যাখ্যায় এদের কেউ আর নেই: না সাহায্যকারী, না আশ্রয়দাতা। থাকে শুধু মানুষটি আর তার আমলনামা। সম্পদ কী ছিল বা কীভাবে উপার্জিত, তা তিনি জানান না। এ আয়াতে যাঁদের তাফসীর পড়া হয়েছে, তাঁদের অন্য কেউও তা বলেন না।"
          },
          {
            "en": "The next verse, halaka 'anni sultaniyah, my authority has gone from me, is not this article's subject, and its key word is read in more than one way. Al-Qurtubi's line at this place is about that word: his authority in the world, which is kingship. The Muyassar reads it instead as hujjati, my proof, the argument he might have pleaded for himself. Ibn Kathir's jah, standing, is a third wording.",
            "bn": "পরের আয়াত হালাকা আন্নী সুলতানিয়াহ, আমার ক্ষমতা আমার থেকে চলে গেছে, এ লেখার বিষয় নয়। আর তার মূল শব্দটির অর্থ একটাই নয়। এ জায়গায় কুরতুবীর বাক্যটি সেই শব্দ নিয়েই: দুনিয়ায় তার ক্ষমতা, অর্থাৎ রাজত্ব। মুয়াসসার শব্দটিকে পড়ে হুজ্জাতী অর্থে, আমার প্রমাণ, যে যুক্তি দিয়ে সে নিজের পক্ষে দাঁড়াতে পারত। ইবন কাসীরের জাহ, অর্থাৎ প্রভাব-প্রতিপত্তি, তৃতীয় আরেক শব্দ।"
          }
        ]
      },
      {
        "h": {
          "en": "Said of Others, Said Here",
          "bn": "অন্যত্রও একই আক্ষেপ"
        },
        "p": [
          {
            "en": "The Qur'an joins this verb to this noun elsewhere. Ma aghna 'anhu maluhu wa ma kasab, his wealth will not avail him or that which he gained (111:2), is said of Abu Lahab, named in the verse before it; here an unnamed man says the same of himself. Surah Al 'Imran and Surah al-Mujadila widen it to wealth and children together: lan tughniya 'anhum amwaluhum wa la awladuhum mina llahi shay'an (3:10, 58:17), with the same closing shay'an, nothing at all, that at-Tabari and al-Baghawi put into their glosses.",
            "bn": "এই ক্রিয়া আর এই শব্দ কুরআনে অন্যত্রও একসঙ্গে এসেছে। মা আগনা আনহু মালুহু ওয়া মা কাসাব, তার সম্পদ আর তার উপার্জন তার কোনো কাজে এল না (১১১:২)। কথাটি আবু লাহাবকে নিয়ে, যার নাম তার আগের আয়াতেই এসেছে। আর এখানে নামহীন এক মানুষ নিজের সম্পর্কেই একই কথা বলে। সূরা আলে ইমরান আর সূরা মুজাদালা কথাটিকে ছড়িয়ে দেয় সম্পদ আর সন্তান দুটোর উপর: লান তুগনিয়া আনহুম আমওয়ালুহুম ওয়ালা আওলাদুহুম মিনাল্লাহি শাইআ (৩:১০, ৫৮:১৭)। শেষে সেই একই শাইআন, অর্থাৎ কিছুই না, যা তাবারী আর বাগাভীর ব্যাখ্যাতেও আছে।"
          },
          {
            "en": "Surah ash-Shu'ara' names the Day by the same failure: yawma la yanfa'u malun wa la banun, the Day when neither wealth nor children will benefit. It adds the exception at once: illa man ata llaha bi-qalbin salim, except one who comes to Allah with a sound heart (26:88, 26:89). As-Sa'di's point about ransom has its own verses too. The criminal will wish he could ransom himself with his children, his wife, his brother and his kin (70:11 to 70:14), and from a disbeliever who dies as such not even the earth's fill of gold would be accepted (3:91).",
            "bn": "সূরা শু'আরা সেই দিনটিকেই চেনায় এই ব্যর্থতা দিয়ে: ইয়াওমা লা ইয়ানফাউ মালুন ওয়ালা বানূন, যেদিন সম্পদ বা সন্তান কোনো কাজে আসবে না। সঙ্গে সঙ্গেই ব্যতিক্রমটাও বলে দেয়: ইল্লা মান আতাল্লাহা বি-কালবিন সালীম, একমাত্র সে ছাড়া, যে আল্লাহর কাছে আসে সুস্থ অন্তর নিয়ে (২৬:৮৮, ২৬:৮৯)। মুক্তিপণ নিয়ে সা'দীর কথারও নিজস্ব আয়াত আছে। অপরাধী সেদিন চাইবে, সন্তান, স্ত্রী, ভাই আর আত্মীয়স্বজন দিয়ে হলেও নিজেকে ছাড়িয়ে নিতে (৭০:১১ থেকে ৭০:১৪)। আর যে কাফির অবস্থায় মারা যায়, তার কাছ থেকে পৃথিবী-ভরা সোনাও মুক্তিপণ হিসেবে গ্রহণ করা হবে না (৩:৯১)।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Sentence on the Rich",
          "bn": "ধনীদের উপর রায় নয়"
        },
        "p": [
          {
            "en": "None of the tafsir texts read for this verse attaches a hadith to it, so this article quotes none. The narrations Ibn Kathir brings into this passage concern the neighbouring verses, the chain of 69:32 among them. What the text itself gives is the ground of the sentence passed on this man, stated a few verses on: he did not believe in Allah, the Most Great, and he did not urge the feeding of the poor (69:33, 69:34).",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর পড়া হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস জুড়ে দেয়নি। তাই এ লেখায় কোনো হাদীস উদ্ধৃত হয়নি। এ অংশে ইবন কাসীর যেসব বর্ণনা আনেন, সেগুলো আশপাশের আয়াতগুলো নিয়ে, যেমন ৬৯:৩২ আয়াতের শিকল। তবে লোকটির উপর যে ফয়সালা হয়, তার কারণ কুরআন নিজেই কয়েক আয়াত পরে জানিয়ে দেয়: সে মহান আল্লাহর উপর ঈমান আনত না, আর মিসকীনকে খাবার দিতে উৎসাহ দিত না (৬৯:৩৩, ৬৯:৩৪)।"
          },
          {
            "en": "This needs saying plainly. The verse describes what it describes: a man on the Day of Resurrection, holding his record in his left hand, speaking of his own wealth. It licenses nothing against any living person or community, and it is no verdict on the wealthy as such. The Qur'an praises whoever gives his wealth to purify himself (92:18). The man here is faulted for what he did not do with his wealth, not for having it. Reading this verse as a judgement on a rich neighbour, employer or people steps outside what it says.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: কিয়ামতের দিন বাম হাতে আমলনামা নিয়ে দাঁড়ানো এক মানুষ, যে নিজের সম্পদের কথা বলছে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু বলার অনুমতি এ আয়াত দেয় না, আর ধনীদের উপর ঢালাও রায়ও এটি নয়। যে পবিত্র হওয়ার জন্য নিজের সম্পদ দান করে, কুরআন তার প্রশংসা করেছে (৯২:১৮)। এ লোকটির দোষ সম্পদ থাকা নয়, সম্পদ দিয়ে যা করার ছিল তা না করা। কোনো ধনী প্রতিবেশী, মালিক বা জাতির উপর রায় দিতে এ আয়াত টেনে আনলে আয়াতের সীমাই পেরিয়ে যাওয়া হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "While It Can Still Help",
          "bn": "যতক্ষণ সম্পদ কাজে আসে"
        },
        "p": [
          {
            "en": "Read as a mirror, the verse turns on as-Sa'di's two clauses. The wealth's benefit in the world lay in being sent ahead, and its time of benefit in the Hereafter has gone. For the reader the second clause has not yet come true. Whatever is in your keeping today can still be sent ahead: in charity, in a debt repaid, in the due that others have in your wealth, in food for someone who is hungry, the very thing 69:34 says this man never even urged.",
            "bn": "আয়নার মতো করে পড়লে আয়াতটি ঘোরে সা'দীর দুটি কথার উপর। দুনিয়ায় সম্পদের উপকার ছিল তা আগে পাঠানোয়, আর আখিরাতে তার উপকারের সময় ফুরিয়ে গেছে। পাঠকের বেলায় দ্বিতীয় কথাটা এখনো সত্য হয়নি। আজ যা আপনার হাতে আছে, তা এখনো আগে পাঠানো যায়: দানে, শোধ করা ঋণে, আপনার সম্পদে অন্যের যে হক আছে তা আদায়ে, ক্ষুধার্ত কারও মুখে খাবার তুলে দেওয়ায়। ৬৯:৩৪ আয়াত বলছে, এই শেষ কাজটির জন্য লোকটি কাউকে উৎসাহ পর্যন্ত দেয়নি।"
          },
          {
            "en": "The Qur'an sets the deadline in plain words: spend from what We have provided you before death comes to one of you and he says, my Lord, if only You would delay me a little while, so that I could give charity (63:10). And again: spend before a Day comes in which there is no trade, no friendship and no intercession (2:254). The man of 69:28 speaks after that Day has come. The verse lets the reader hear his sentence while it is still a warning and not yet a confession.",
            "bn": "কুরআন সময়সীমাটা সোজা ভাষায় বেঁধে দিয়েছে: তোমাদের কোনো একজনের মৃত্যু আসার আগেই আমার দেওয়া রিযিক থেকে খরচ কর। নইলে সে বলবে, হে আমার রব, আমাকে আরেকটু সময় দিলে না কেন, তাহলে আমি দান করতাম (৬৩:১০)। আরও বলেছে: খরচ কর সেই দিন আসার আগে, যেদিন কোনো বেচাকেনা নেই, বন্ধুত্ব নেই, সুপারিশ নেই (২:২৫৪)। ৬৯:২৮ আয়াতের লোকটি কথা বলছে সেই দিন এসে যাওয়ার পর। আয়াতটি তার কথা আমাদের শোনায় এখনই, যখন তা কেবল সতর্কবাণী, স্বীকারোক্তি হয়ে যায়নি।"
          },
          {
            "en": "A useful test, then, is the one his words suggest. Not how much do I own, but how much of it I would find waiting if it were taken from me tonight. The verse does not ask anyone to despise wealth or to fear it. It asks that wealth be put to work while it can still work, so that on that Day it is found ahead of you, and not left behind you as his was.",
            "bn": "তাহলে লোকটির কথা থেকেই একটা কাজের পরীক্ষা বেরিয়ে আসে। প্রশ্নটা এই নয় যে আমার কত আছে। প্রশ্ন হল, আজ রাতেই সব কেড়ে নেওয়া হলে তার কতটা আমি সামনে অপেক্ষায় পাব। আয়াতটি সম্পদকে ঘৃণা করতে বা ভয় পেতে বলে না। বলে, যতক্ষণ সম্পদ কাজে লাগানো যায়, ততক্ষণ তা কাজে লাগান, যাতে সেদিন তা আপনার সামনে পাওয়া যায়, তার সম্পদের মতো পেছনে পড়ে না থাকে।"
          }
        ]
      }
    ]
  },
  "69:29": {
    "sections": [
      {
        "h": {
          "en": "Three Words, a Second Loss",
          "bn": "তিন শব্দে দ্বিতীয় হারানো"
        },
        "p": [
          {
            "en": "Halaka 'anni sultaniyah: my authority has gone from me. In Arabic it is three words, and it completes a pair. In 69:28 the man who was handed his record in his left hand said that his wealth had not availed him; here he names the second thing he leaned on. Ibn Kathir explains the two verses in a single sentence, and the Muyassar paraphrases 69:25 to 69:29 as one passage, which this verse closes. Then, in 69:30, the answer comes as a command: seize him and shackle him.",
            "bn": "হালাকা আন্নী সুলতানিয়াহ: আমার ক্ষমতা আমার কাছ থেকে হারিয়ে গেছে। আরবিতে তিনটি শব্দ, আর এ আয়াত একটি জোড়া পূর্ণ করে। ৬৯:২৮ আয়াতে বাম হাতে আমলনামা পাওয়া লোকটি বলেছিল, তার সম্পদ তার কোনো কাজে আসেনি। এখানে সে নাম নেয় দ্বিতীয় জিনিসটির, যার উপর সে ভর দিয়েছিল। ইবন কাসীর দুই আয়াতের ব্যাখ্যা দেন একটিমাত্র বাক্যে। মুয়াসসার ৬৯:২৫ থেকে ৬৯:২৯ পর্যন্ত পুরো অংশের ভাবার্থ দেয় একটানা, আর সেই অংশ শেষ হয় এই আয়াতে। এরপর ৬৯:৩০ আয়াতে জবাব আসে হুকুম হয়ে: ওকে ধর, ওর গলায় বেড়ি পরাও।"
          },
          {
            "en": "The verse adds nothing to the scene. There is no new speaker and no new setting; the lament simply runs on. Its last word ends in the ha of the pause, explained under 69:19, which also closes kitabiyah, hisabiyah and maliyah before it. What is new is the noun. Wealth is something a man can count and hold. Sultan is harder to hold, and the commentators read for this verse do not agree on what the man had in mind when he named it.",
            "bn": "দৃশ্যে আয়াতটি নতুন কিছু যোগ করে না। নতুন কোনো বক্তা নেই, নতুন কোনো পটভূমিও নেই। আক্ষেপ শুধু চলতেই থাকে। শেষ শব্দটির শেষে আছে থামার হা, যার ব্যাখ্যা এসেছে ৬৯:১৯ আয়াতের আলোচনায়। আগের কিতাবিয়াহ, হিসাবিয়াহ আর মালিয়াহ শব্দও একই ধ্বনিতে শেষ হয়েছে। নতুন শুধু বিশেষ্যটি। সম্পদ গোনা যায়, হাতে ধরা যায়। সুলতান ধরে রাখা এত সহজ নয়। আর এ আয়াতের জন্য পড়া তাফসীরগুলো একমত নয় যে শব্দটি বলার সময় লোকটির মনে কী ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Strayed, Passed, Blown Away",
          "bn": "হারাল, সরে গেল, উড়ে গেল"
        },
        "p": [
          {
            "en": "Halaka is the plain verb for perishing, and with 'an, from me, it tells of something lost to its owner. Each commentator explains it with a verb of his own. At-Tabari writes dhahabat 'anni hujaji wa dallat: my proofs went from me and strayed. Ibn 'Abbas, in the report at-Tabari gives through Muhammad ibn Sa'd and his family, says dallat 'anni kullu bayyina, every clear evidence strayed from me, fa-lam tughni 'anni shay'an, and it availed me nothing. Ad-Dahhak, also in at-Tabari, says bayyinati dallat 'anni: my evidence strayed from me.",
            "bn": "হালাকা ধ্বংস হওয়ার সাধারণ ক্রিয়া। সঙ্গে আন্নী, আমার কাছ থেকে, যোগ হলে বোঝায় এমন কিছু, যা মালিকের হাতছাড়া হয়ে গেছে। প্রত্যেক তাফসীরকার নিজের একটি ক্রিয়া দিয়ে শব্দটি বোঝান। তাবারী লেখেন যাহাবাত আন্নী হুজাজী ওয়া দাল্লাত: আমার প্রমাণগুলো আমার কাছ থেকে চলে গেছে, হারিয়ে গেছে। মুহাম্মাদ ইবন সা'দ ও তাঁর পরিবারের সূত্রে তাবারী ইবন আব্বাস (রাঃ)-এর কথা আনেন: দাল্লাত আন্নী কুল্লু বাইয়িনাহ, প্রতিটি স্পষ্ট প্রমাণ আমার কাছ থেকে হারিয়ে গেছে, ফালাম তুগনি আন্নী শাইআ, আমার কোনো কাজেই আসেনি। তাবারীতেই দাহহাক বলেন, বাইয়িনাতী দাল্লাত আন্নী: আমার প্রমাণ আমার কাছ থেকে হারিয়ে গেছে।"
          },
          {
            "en": "Ibn 'Abbas's wording borrows the verb of the verse before. Lam tughni, it availed nothing, is the aghna of 69:28, so the evidence fails him exactly as the wealth did. Al-Baghawi, reporting Ibn Zayd, uses another verb: zala 'anni mulki wa quwwati, my kingship and my strength have passed away from me. As-Sa'di uses two, dhahaba wa-dmahalla, it went and dwindled away, and then says it all went adraja r-riyah, down the paths of the wind. The verbs differ, and so does what was lost.",
            "bn": "ইবন আব্বাস (রাঃ)-এর কথায় আগের আয়াতের ক্রিয়াটিই ফিরে এসেছে। লাম তুগনি, কোনো কাজে আসেনি, এ তো ৬৯:২৮ আয়াতের আগনা। সম্পদ যেভাবে তাকে ব্যর্থ করেছে, প্রমাণও ঠিক সেভাবেই করল। বাগাভী ইবন যায়দের কথা আনেন অন্য ক্রিয়ায়: যালা আন্নী মুলকী ওয়া কুওয়াতী, আমার রাজত্ব আর আমার শক্তি আমার কাছ থেকে সরে গেছে। সা'দী আনেন দুটি ক্রিয়া, যাহাবা ওয়াদমাহাল্লা, চলে গেছে, মিলিয়ে গেছে। তারপর বলেন, সবই গেছে আদরাজার রিয়াহ, বাতাসের পথে উড়ে। ক্রিয়া আলাদা, আর যা হারাল তা নিয়েও মত আলাদা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Plea That Went Missing",
          "bn": "যে যুক্তি খুঁজে পাওয়া গেল না"
        },
        "p": [
          {
            "en": "The first reading takes sultan as proof. At-Tabari states it as his own: fa-la hujjata li ahtajju biha, I have no proof left to argue with. He adds that the people of interpretation said something similar, and lists them. 'Ikrima and Mujahid each give one word, hujjati, my proof; Ibn 'Abbas and ad-Dahhak speak of evidence, as quoted above. Al-Qurtubi opens with what he calls Ibn 'Abbas's explanation, halakat 'anni hujjati, my proof has perished from me, and names Mujahid, 'Ikrima, as-Suddi and ad-Dahhak as holding the same.",
            "bn": "প্রথম পাঠে সুলতান মানে প্রমাণ। তাবারী এটিকে নিজের মত হিসেবেই বলেন: ফালা হুজ্জাতা লী আহতাজ্জু বিহা, যুক্তি দেখানোর মতো কোনো প্রমাণ আমার আর নেই। তিনি জানান, তাফসীরের আলেমরাও এ রকম কথা বলেছেন, আর তাঁদের তালিকা দেন। ইকরিমা ও মুজাহিদ একটি শব্দই বলেন, হুজ্জাতী, আমার প্রমাণ। ইবন আব্বাস (রাঃ) ও দাহহাক বলেন স্পষ্ট প্রমাণের কথা, যা আগেই উদ্ধৃত হয়েছে। কুরতুবী শুরু করেন যাকে তিনি ইবন আব্বাস (রাঃ)-এর ব্যাখ্যা বলেন তা দিয়ে: হালাকাত আন্নী হুজ্জাতী, আমার প্রমাণ আমার কাছ থেকে ধ্বংস হয়ে গেছে। তিনি জানান, মুজাহিদ, ইকরিমা, সুদ্দী ও দাহহাকেরও একই কথা।"
          },
          {
            "en": "Al-Baghawi gives dallat 'anni hujjati, my proof has strayed from me, and credits it to most of the commentators. The Muyassar folds it into its paraphrase of the whole speech: my proof has gone from me, wa lam ya'ud li hujjatun ahtajju biha, and no proof is left me to argue with. Ma'arif al-Qur'an gives it as the word's second sense: today I have no argument in favour of protecting myself against punishment. None of these glosses says what his arguments had been, only that none of them remained.",
            "bn": "বাগাভী বলেন দাল্লাত আন্নী হুজ্জাতী, আমার প্রমাণ আমার কাছ থেকে হারিয়ে গেছে, আর জানান যে বেশির ভাগ তাফসীরকারের মত এটাই। মুয়াসসার কথাটি গেঁথে দেয় পুরো বক্তব্যের ভাবার্থের ভেতরে: আমার প্রমাণ আমার কাছ থেকে চলে গেছে, ওয়ালাম ইয়াউদ লী হুজ্জাতুন আহতাজ্জু বিহা, যুক্তি দেখানোর মতো কোনো প্রমাণ আর আমার রইল না। মাআরিফুল কুরআন এটিকে শব্দের দ্বিতীয় অর্থ হিসেবে আনে: আজ শাস্তি থেকে নিজেকে বাঁচানোর পক্ষে আমার কোনো যুক্তি নেই। তার যুক্তিগুলো কী ছিল, এই ব্যাখ্যাগুলোর কোনোটিই তা বলে না। শুধু এটুকু বলে যে একটিও আর অবশিষ্ট নেই।"
          },
          {
            "en": "Al-Baghawi adds a line from Muqatil that fixes the moment: he says this when his limbs testify against him to shirk, hina shahidat 'alayhi l-jawarihu bi-sh-shirk. The Qur'an describes such testimony elsewhere: That Day, We will seal over their mouths, and their hands will speak to Us, and their feet will testify about what they used to earn (36:65). Muqatil does not cite that verse; setting the two side by side is our step. On his reading, the man says it at the point where his own body has already spoken against him.",
            "bn": "বাগাভী মুকাতিলের একটি কথা যোগ করেন, যা মুহূর্তটি চিনিয়ে দেয়: সে এ কথা বলবে তখন, যখন তার অঙ্গপ্রত্যঙ্গ তার বিরুদ্ধে শিরকের সাক্ষ্য দেবে, হীনা শাহিদাত আলাইহিল জাওয়ারিহু বিশ-শিরক। এমন সাক্ষ্যের বর্ণনা কুরআনে অন্যত্রও আছে: আজ আমি তাদের মুখে মোহর মেরে দেব, তাদের হাত আমার সঙ্গে কথা বলবে, আর তারা যা অর্জন করত তার সাক্ষ্য দেবে তাদের পা (৩৬:৬৫)। মুকাতিল এ আয়াত উল্লেখ করেননি। দুটিকে পাশাপাশি রাখা আমাদের কাজ। তাঁর পাঠে লোকটি কথাটি বলে ঠিক তখন, যখন তার নিজের শরীরই তার বিরুদ্ধে কথা বলে ফেলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Obeyed Among His Companions",
          "bn": "সঙ্গীদের মাঝে যার হুকুম চলত"
        },
        "p": [
          {
            "en": "The second reading takes sultan as power in the world. At-Tabari reports it after the words wa qala akharun, and others said: by sultan in this place is meant al-mulk, kingship. His one named witness is Ibn Zayd, who glosses it as sultan ad-dunya, the authority of this world. Al-Qurtubi gives Ibn Zayd's view in a fuller form, his authority in the world, which is kingship, and his text then goes on with a sentence about the man himself: wa kana hadha r-rajulu muta'an fi ashabihi, this man was obeyed among his companions.",
            "bn": "দ্বিতীয় পাঠে সুলতান মানে দুনিয়ার ক্ষমতা। তাবারী এ মত আনেন ওয়া কালা আখারূন, অন্যরা বলেছেন, এই কথার পরে: এখানে সুলতান মানে আল-মুলক, রাজত্ব। নাম ধরে তিনি একজনেরই কথা আনেন, ইবন যায়দ। তাঁর ব্যাখ্যা: সুলতানুদ-দুনইয়া, দুনিয়ার ক্ষমতা। কুরতুবী ইবন যায়দের মত আরেকটু খুলে বলেন: দুনিয়াতে তার যে ক্ষমতা ছিল, অর্থাৎ রাজত্ব। তারপর তাঁর লেখায় লোকটির সম্পর্কে একটি বাক্য আসে: ওয়া কানা হাযার-রাজুলু মুতাআন ফী আসহাবিহি, এই লোকটির হুকুম তার সঙ্গীদের মাঝে মানা হত।"
          },
          {
            "en": "As-Sa'di reads the verse along the same line without naming anyone. What failed the man, he says, were al-junud al-kathira, many troops, al-'udad al-khatira, formidable equipment, and al-jah al-'arid, wide standing. All of it went down the paths of the wind; because of it the trades and the profits were missed, and in its place came worries, griefs and sorrows. Ibn Kathir's Arabic glosses the verse with jah, standing: neither my wealth nor my standing pushed away from me Allah's punishment. His English abridgement renders jah as honour.",
            "bn": "সা'দী কারও নাম না নিয়ে একই ধারায় আয়াতটি পড়েন। তাঁর কথায় লোকটির কাজে আসেনি আল-জুনূদুল কাসীরা, বিপুল সেনাদল, আল-উদাদুল খাতীরা, ভারী সাজসরঞ্জাম, আর আল-জাহুল আরীদ, বিস্তৃত মর্যাদা। সবই উড়ে গেছে বাতাসের পথে। তার কারণে হাতছাড়া হয়েছে ব্যবসা আর লাভ, আর তার জায়গায় এসেছে দুশ্চিন্তা, দুঃখ আর বিষাদ। ইবন কাসীরের আরবি ব্যাখ্যায় শব্দটি জাহ, মর্যাদা: আমার সম্পদ বা আমার মর্যাদা কোনোটিই আল্লাহর আযাব আমার কাছ থেকে ঠেকাতে পারেনি। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণে জাহ-এর অনুবাদ সম্মান।"
          },
          {
            "en": "Ma'arif al-Qur'an makes this its main reading. Literally, it says, sultan yields the sense of power or overpowering, which is why a government is called saltanah and a ruler a sultan. When people gain power and political ascendancy in the world, it goes on, they become proud, hold sway over others and commit injustices; in the Hereafter all of that will vanish, and the unjust and proud rulers will have no army to obey or support them. Beside this sits the Qur'an's question for that Day: To whom belongs all sovereignty this Day? To Allah, the One, the Prevailing (40:16).",
            "bn": "মাআরিফুল কুরআন এটিকেই প্রধান পাঠ হিসেবে নেয়। তার ভাষ্যে সুলতান শব্দের আক্ষরিক অর্থ ক্ষমতা বা প্রবল হওয়া। সে কারণেই সরকারকে বলে সালতানাত, আর শাসককে সুলতান। মাআরিফ আরও বলে, দুনিয়াতে ক্ষমতা আর রাজনৈতিক প্রাধান্য পেলে মানুষ অহংকারী হয়, অন্যদের উপর দাপট চালায়, জুলুম করে। আখিরাতে সে সবই মিলিয়ে যাবে। অত্যাচারী আর অহংকারী শাসকদের হুকুম মানার বা পাশে দাঁড়ানোর মতো কোনো বাহিনী থাকবে না। এখানে মনে পড়ে সেদিনের জন্য কুরআনের নিজের প্রশ্ন: আজ একচ্ছত্র কর্তৃত্ব কার? একমাত্র, মহাপরাক্রমশালী আল্লাহর (৪০:১৬)।"
          }
        ]
      },
      {
        "h": {
          "en": "Both Readings Kept Open",
          "bn": "দুই পাঠই রইল পাশাপাশি"
        },
        "p": [
          {
            "en": "Set side by side, the commentators divide clearly. Proof is at-Tabari's own reading, and he gives the kingship view only after the words others said. Al-Baghawi credits proof to most commentators, the Muyassar gives nothing else, and al-Qurtubi puts Ibn 'Abbas's proof first and the kingship reading second, as Ibn Zayd's. Power in the world is Ibn Zayd's reading and as-Sa'di's, and it is the main sense in Ma'arif al-Qur'an, which keeps proof as a second. Ibn Kathir's jah, standing, is a wording of his own.",
            "bn": "পাশাপাশি রাখলে এ আয়াতের তাফসীরকারদের ভাগটা বেশ পরিষ্কার। প্রমাণের পাঠ তাবারীর নিজের, আর রাজত্বের মতটি তিনি আনেন কেবল 'অন্যরা বলেছেন' কথাটির পরে। বাগাভী প্রমাণের পাঠকে বলেন বেশির ভাগ তাফসীরকারের মত। মুয়াসসার এ ছাড়া আর কিছু বলে না। কুরতুবী আগে আনেন ইবন আব্বাস (রাঃ)-এর প্রমাণের পাঠ, পরে ইবন যায়দের মত হিসেবে রাজত্বের পাঠ। অন্য দিকে দুনিয়ার ক্ষমতার পাঠ ইবন যায়দের, সা'দীর, আর মাআরিফুল কুরআনের প্রধান পাঠও এটি, যদিও প্রমাণকে সে দ্বিতীয় অর্থ হিসেবে রেখে দেয়। ইবন কাসীরের জাহ, মর্যাদা, তাঁর নিজস্ব শব্দ।"
          },
          {
            "en": "This article does not choose between them. Ma'arif itself notes that sultan also stands for authority, proof or argument, so the word can carry either. Both readings end in the same place. Whatever the man relied on, a case he could make or people who would do his bidding, is gone at the hour he reaches for it. The proof reading looks at what he could say for himself; the power reading looks at what he could command. On that Day neither speaks for him.",
            "bn": "এ লেখা দুটির মধ্যে কোনোটিকে বেছে নেয় না। মাআরিফ নিজেই বলে, সুলতান শব্দ কর্তৃত্ব, প্রমাণ বা যুক্তিও বোঝায়। কাজেই শব্দটি দুই অর্থই বইতে পারে। দুই পাঠ শেষে এক জায়গাতেই পৌঁছায়। লোকটি যার উপর ভরসা করেছিল, নিজের পক্ষে দাঁড় করানো কোনো যুক্তি হোক বা তার হুকুম তামিল করার লোকজন, হাত বাড়ানোর মুহূর্তেই তা আর নেই। প্রমাণের পাঠ দেখে সে নিজের পক্ষে কী বলতে পারত। ক্ষমতার পাঠ দেখে সে কী হুকুম দিতে পারত। সেদিন কোনোটিই তার হয়ে কথা বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Qatada's Wider Circle",
          "bn": "কাতাদার বড় পরিসর"
        },
        "p": [
          {
            "en": "Among the reports at-Tabari gives for this verse is one from Qatada that turns the word outward. Ama wa-llahi ma kullu man dakhala n-nara kana amira qaryatin yajbiha: by Allah, not everyone who entered the Fire was the governor of a town who collected its taxes. Wa lakinna llaha khalaqahum, wa sallatahum 'ala aqranihim: but Allah created them and gave them power over their peers, wa amarahum bi-ta'ati llah, wa nahahum 'an ma'siyati llah, and commanded them to obey Allah and forbade them to disobey Him.",
            "bn": "এ আয়াতের জন্য তাবারী যেসব বর্ণনা আনেন, তার একটি কাতাদার। সেটি শব্দটিকে বাইরের দিকে খুলে দেয়। আমা ওয়াল্লাহি মা কুল্লু মান দাখালান-নারা কানা আমীরা কারইয়াতিন ইয়াজবীহা: আল্লাহর কসম, যারা জাহান্নামে ঢুকেছে তাদের সবাই কোনো জনপদের শাসক ছিল না, যে সেখান থেকে কর আদায় করত। ওয়ালাকিন্নাল্লাহা খালাকাহুম ওয়া সাল্লাতাহুম আলা আকরানিহিম: বরং আল্লাহ তাদের সৃষ্টি করেছেন, আর তাদের সমকক্ষদের উপর তাদের ক্ষমতা দিয়েছেন। ওয়া আমারাহুম বিতাআতিল্লাহ, ওয়া নাহাহুম আন মা'সিয়াতিল্লাহ: আর তাদের আল্লাহর আনুগত্যের হুকুম দিয়েছেন, তাঁর নাফরমানি করতে নিষেধ করেছেন।"
          },
          {
            "en": "Qatada's words keep the verse from belonging to governors alone. As we read them, the power he means is the sway any person holds over those around him, and it came with a command and a prohibition attached. At-Tabari files this report among those he lists after his own proof reading, before the words others said, and he adds no comment on it. On Qatada's line, the man of this verse could be anyone who was given some say over others and was told, along with it, what Allah commanded and what He forbade.",
            "bn": "কাতাদার কথা আয়াতটিকে শুধু শাসকদের জন্য সীমিত থাকতে দেয় না। আমরা যেভাবে বুঝি, তিনি যে ক্ষমতার কথা বলছেন তা হল আশপাশের মানুষের উপর যেকোনো মানুষের প্রভাব। আর সেই ক্ষমতার সঙ্গেই এসেছিল একটি হুকুম ও একটি নিষেধ। তাবারী বর্ণনাটি রাখেন নিজের প্রমাণের পাঠের পরে দেওয়া বর্ণনাগুলোর মধ্যে, 'অন্যরা বলেছেন' কথাটির আগে। এ নিয়ে তিনি আলাদা কোনো মন্তব্য করেন না। কাতাদার কথা ধরে চললে এ আয়াতের লোকটি যে কেউ হতে পারে, যাকে অন্যদের উপর কিছুটা কর্তৃত্ব দেওয়া হয়েছিল, আর সঙ্গে জানিয়ে দেওয়া হয়েছিল আল্লাহ কী হুকুম করেন, কী নিষেধ করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Hadith Held Apart",
          "bn": "এ আয়াতে বাঁধা নয় এমন হাদীস"
        },
        "p": [
          {
            "en": "None of the tafsir texts fetched for this verse attaches a hadith to it, and none gives an occasion of revelation. The narrations Ibn Kathir brings into this passage concern the neighbouring verses, among them a report about the chain of 69:32. One sound narration does speak to Qatada's point, though no commentator read here connects it with this verse. It is cited below as a general teaching, not as an explanation of 69:29.",
            "bn": "এ আয়াতের জন্য আনা তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো হাদীস জোড়ে না, শানে নুযূলও বলে না। এ অংশে ইবন কাসীর যেসব বর্ণনা আনেন, সেগুলো পাশের আয়াতগুলো নিয়ে। তার একটি ৬৯:৩২ আয়াতের শিকল সম্পর্কে। তবে একটি সহীহ হাদীস কাতাদার কথার সঙ্গে মেলে, যদিও এখানে পড়া কোনো তাফসীরকার একে এ আয়াতের সঙ্গে যুক্ত করেননি। নিচে হাদীসটি আসছে সাধারণ শিক্ষা হিসেবে, ৬৯:২৯ আয়াতের ব্যাখ্যা হিসেবে নয়।"
          },
          {
            "en": "Al-Bukhari records in his Sahih (7138), from 'Abdullah ibn 'Umar, that Allah's Messenger ﷺ said: \"Surely! Everyone of you is a guardian and is responsible for his charges: The Imam (ruler) of the people is a guardian and is responsible for his subjects; a man is the guardian of his family (household) and is responsible for his subjects; a woman is the guardian of her husband's home and of his children and is responsible for them; and the slave of a man is a guardian of his master's property and is responsible for it. Surely, everyone of you is a guardian and responsible for his charges.\"",
            "bn": "বুখারী তাঁর সহীহ গ্রন্থে (৭১৩৮) আবদুল্লাহ ইবন উমার (রাঃ) থেকে বর্ণনা করেছেন, রসূলুল্লাহ ﷺ বলেছেন: \"শোনো! তোমরা প্রত্যেকেই রক্ষক, আর প্রত্যেককেই তার অধীনদের ব্যাপারে জিজ্ঞাসা করা হবে। মানুষের উপর যে ইমাম, সে রক্ষক, তাকে তার অধীনদের ব্যাপারে জিজ্ঞাসা করা হবে। পুরুষ তার ঘরের লোকদের রক্ষক, তাকে তার অধীনদের ব্যাপারে জিজ্ঞাসা করা হবে। নারী তার স্বামীর ঘরের লোকজন ও সন্তানদের রক্ষক, তাকে তাদের ব্যাপারে জিজ্ঞাসা করা হবে। আর কারও দাস তার মনিবের সম্পদের রক্ষক, তাকে সে ব্যাপারে জিজ্ঞাসা করা হবে। শোনো! তোমরা প্রত্যেকেই রক্ষক, আর প্রত্যেককেই তার অধীনদের ব্যাপারে জিজ্ঞাসা করা হবে।\" (আমাদের অনুবাদ)"
          }
        ]
      },
      {
        "h": {
          "en": "No Ruler Named Here",
          "bn": "এখানে কোনো শাসকের নাম নেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what it describes: one man on the Day of Resurrection, holding his record in his left hand, speaking of what he has lost. It licenses nothing against any living person, ruler, state or community. Ma'arif al-Qur'an's words about proud and unjust rulers are its description of what power can do to people and of what becomes of it in the Hereafter. They name no one, and reading them as a verdict on any government or leader today steps outside both the verse and the commentary.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: কিয়ামতের দিন একজন মানুষ, বাম হাতে তার আমলনামা, যা হারিয়েছে তার কথা বলছে। জীবিত কোনো মানুষ, শাসক, রাষ্ট্র বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। অহংকারী ও অত্যাচারী শাসকদের নিয়ে মাআরিফুল কুরআনের কথাগুলো তার নিজের বর্ণনা: ক্ষমতা মানুষকে কী বানাতে পারে, আর আখিরাতে সেই ক্ষমতার কী দশা হয়। সেখানে কারও নাম নেই। আজকের কোনো সরকার বা নেতার উপর রায় হিসেবে সেগুলো পড়লে আয়াত ও তাফসীর দুটিরই সীমা ছাড়িয়ে যাওয়া হয়।"
          },
          {
            "en": "The grounds of this man's sentence are given a few verses on, and they are not the holding of power as such: he did not believe in Allah, the Most Great, and he did not urge the feeding of the poor (69:33, 69:34). Qatada's report, too, refuses to make the verse about governors alone. It turns the verse towards everyone who has been given some say over others, the reader included.",
            "bn": "এই লোকটির শাস্তির কারণ বলা হয়েছে কয়েক আয়াত পরে, আর তা নিছক ক্ষমতা হাতে থাকা নয়। সে মহান আল্লাহর উপর ঈমান আনত না, আর মিসকীনকে খাবার দিতে উৎসাহ দিত না (৬৯:৩৩, ৬৯:৩৪)। কাতাদার বর্ণনাও আয়াতটিকে শুধু শাসকদের ব্যাপার বানাতে রাজি নয়। তা আয়াতটিকে ফিরিয়ে দেয় এমন প্রত্যেকের দিকে, যাকে অন্যদের উপর কিছুটা কর্তৃত্ব দেওয়া হয়েছে। পাঠকও তার বাইরে নন।"
          }
        ]
      },
      {
        "h": {
          "en": "Authority Lent for a Season",
          "bn": "কিছু দিনের জন্য ধার দেওয়া ক্ষমতা"
        },
        "p": [
          {
            "en": "Read as a mirror, the verse leaves the reader holding both things the man lost. There is the plea, what a person will be able to say for himself, and on that Day it will rest on what he did, not on how well he argues. And there is the sway: a household, a team, a class, a following, even a single person who listens. Of those gathered on that Day the Qur'an says: And stop them; indeed, they are to be questioned (37:24).",
            "bn": "আয়নার মতো করে পড়লে দেখা যায়, লোকটি যে দুটি জিনিস হারিয়েছে, পাঠকের হাতে দুটিই এখনো আছে। একটি হল যুক্তি, নিজের পক্ষে মানুষ যা বলতে পারবে। সেদিন তা নির্ভর করবে সে কী করেছে তার উপর, কত ভালো তর্ক করতে পারে তার উপর নয়। আরেকটি হল প্রভাব: একটি পরিবার, একটি দল, একটি শ্রেণিকক্ষ, কিছু অনুসারী, এমনকি কথা শোনে এমন একজন মানুষ। সেদিন সমবেত লোকদের সম্পর্কে কুরআন বলে: ওদের থামাও, ওদের অবশ্যই জিজ্ঞাসা করা হবে (৩৭:২৪)।"
          },
          {
            "en": "Neither is ours to keep. Both are lent, and the verse shows how they end for a man who held them with no thought of giving them back. For the reader they have not yet perished. The time to build a case is while deeds can still be added to the record, and the time to use authority well is while people still answer to it. His words leave one plain question: when what I hold today is gone from me, what will have been done with it?",
            "bn": "কোনোটিই চিরকাল আমাদের কাছে থাকার নয়। দুটিই ধার। যে লোক ফেরত দেওয়ার কথা না ভেবে সেগুলো আঁকড়ে ছিল, তার বেলায় শেষটা কেমন হয়, আয়াত তা দেখায়। পাঠকের কাছে সেগুলো এখনো হারিয়ে যায়নি। নিজের পক্ষে যুক্তি গড়ার সময় এখনই, যখন আমলনামায় নতুন আমল যোগ হতে পারে। ক্ষমতা ঠিকভাবে কাজে লাগানোর সময়ও এখনই, যখন মানুষ এখনো তার কথা শোনে। লোকটির কথা একটি সহজ প্রশ্ন রেখে যায়: আজ যা আমার হাতে আছে, তা যখন আমার কাছ থেকে চলে যাবে, ততদিনে তা দিয়ে কী করা হয়ে থাকবে?"
          }
        ]
      }
    ]
  },
  "69:31": {
    "sections": [
      {
        "h": {
          "en": "Three Words After a Lament",
          "bn": "বিলাপের জবাবে তিন শব্দ"
        },
        "p": [
          {
            "en": "Thumma al-jahima sallûhu: then into the Blaze, make him burn. The verse is three words in the Arabic, and it is the second step in a short run of commands. The man given his record in his left hand has spoken from 69:25 to 69:29, ending on his wealth that did not avail him and his authority that has perished. Ibn Kathir's abridgement passes straight from that lament to the reply: at this Allah says, seize him and fetter him, then throw him in the blazing Fire.",
            "bn": "ছুম্মাল জাহীমা সাল্লূহু: তারপর ওকে জাহীমে ফেলে পোড়াও। আরবিতে আয়াতটিতে শব্দ মাত্র তিনটি, আর এটি পরপর কয়েকটি নির্দেশের দ্বিতীয় ধাপ। যার আমলনামা বাম হাতে দেওয়া হয়েছে, সেই লোক ৬৯:২৫ থেকে ৬৯:২৯ পর্যন্ত কথা বলেছে। তার শেষ কথা ছিল, ধন-সম্পদ কোনো কাজে আসেনি আর ক্ষমতাও ধ্বংস হয়ে গেছে। ইবন কাসীরের সংক্ষিপ্ত তাফসীর সেই বিলাপ থেকে সরাসরি জবাবে চলে যায়: তখন আল্লাহ বলবেন, ওকে ধর, বেড়ি পরাও, তারপর জ্বলন্ত আগুনে নিক্ষেপ কর।"
          },
          {
            "en": "The left-hand record itself, and what the man wishes when he receives it, belong to 69:25 and its neighbours and are not repeated here. This entry stays with the second step of the command: the name al-Jahim, the verb sallûhu, and the small word thumma that ties them to what came before. The commentaries consulted for this verse are brief, most of them a single clause. They do not paint the scene. They gloss the verb, name the ones addressed, and move on, and this article follows them in that.",
            "bn": "বাম হাতের আমলনামা আর তা হাতে পেয়ে লোকটির আফসোস, এ দুটো ৬৯:২৫ ও তার পাশের আয়াতগুলোর বিষয়, এখানে তার পুনরাবৃত্তি হবে না। এ লেখা থাকবে নির্দেশের দ্বিতীয় ধাপ নিয়েই। তাতে আছে আল-জাহীম নামটি, সাল্লূহু ক্রিয়াটি, আর ছোট্ট শব্দ ছুম্মা, যা এ আয়াতকে আগের কথার সঙ্গে জোড়ে। এ আয়াতের জন্য যে তাফসীরগুলো আনা হয়েছে, সেগুলো খুবই সংক্ষিপ্ত, বেশির ভাগ একটিমাত্র বাক্যাংশ। তাফসীরকারেরা এখানে দৃশ্যের বিস্তারিত ছবি আঁকেন না। ক্রিয়াটির অর্থ বলেন, কাদের বলা হচ্ছে তা জানান, তারপর এগিয়ে যান। এ লেখাও সেই পথেই চলবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Spoken to the Keepers",
          "bn": "নির্দেশ জাহান্নামের প্রহরীদের প্রতি"
        },
        "p": [
          {
            "en": "Sallûhu is a plural command, addressed to a group, and the verse does not name them. The Muyassar, which explains 69:30 to 69:34 as one passage, opens with the words yuqalu li-khazanati jahannam: it will be said to the keepers of Jahannam. Ibn Kathir's abridgement says the same in its own terms. He will command the guardians of Hell to remove him forcibly from the gathering place, to fetter him, and then to carry him off to Hell and cast him into it.",
            "bn": "সাল্লূহু বহুবচনের নির্দেশ, একদল লোককে বলা হচ্ছে, কিন্তু আয়াত তাদের নাম বলে না। মুয়াসসার ৬৯:৩০ থেকে ৬৯:৩৪ পর্যন্ত এক টানা ব্যাখ্যা করে, আর শুরু করে এই কথায়: ইউকালু লি-খাযানাতি জাহান্নাম, জাহান্নামের প্রহরীদের বলা হবে। ইবন কাসীরের সংক্ষিপ্ত তাফসীরও নিজের ভাষায় একই কথা বলে। আল্লাহ জাহান্নামের প্রহরীদের হুকুম দেবেন, তাকে হাশরের ময়দান থেকে জোর করে সরিয়ে নিতে, বেড়ি পরাতে, তারপর জাহান্নামে নিয়ে গিয়ে তাতে ফেলে দিতে।"
          },
          {
            "en": "Ma'arif al-Qur'an, in its note on 69:30, which it groups with our verse, speaks of the instruction being given to the angels, and then adds a caution of its own: the wording of the verse does not mention who will seize him and who will truss him up. It goes on to say that narratives indicate that, when the order is issued, everything will rush to apprehend him like submissive servants. It names no narration for this, so it is reported here as Ma'arif's statement only, and nothing is built on it.",
            "bn": "মাআরিফুল কুরআন ৬৯:৩০ আয়াতের আলোচনায়, যার সঙ্গে আমাদের আয়াতটিকে সে একসাথে রেখেছে, বলে যে নির্দেশটি দেওয়া হবে ফেরেশতাদের। তারপর নিজেই একটি সতর্কতা যোগ করে: কে তাকে ধরবে আর কে বাঁধবে, আয়াতের শব্দে তার উল্লেখ নেই। এরপর বলে, বিভিন্ন বর্ণনা থেকে জানা যায়, হুকুম জারি হলে সবকিছু অনুগত খাদেমের মতো তাকে ধরতে ছুটে আসবে। কোন বর্ণনা, তা সে উল্লেখ করেনি। তাই কথাটি এখানে শুধু মাআরিফের বক্তব্য হিসেবে রইল, এর উপর আর কিছু দাঁড় করানো হলো না।"
          },
          {
            "en": "Notice what the grammar does to the man. In 69:25 to 69:29 he is the speaker, and his sentences are full of me and mine: my record, my account, my wealth, my authority. From 69:30 he is no longer the subject of any verb. He is the pronoun hu fastened to the end of each command: seize him, shackle him, make him burn. Others act, on an order that is not his, and the one who spoke so much a moment ago is not given another word.",
            "bn": "ব্যাকরণ লোকটিকে কোথায় নামিয়ে দেয়, খেয়াল করুন। ৬৯:২৫ থেকে ৬৯:২৯ পর্যন্ত সে-ই বক্তা, আর তার প্রতিটি বাক্য ভরা 'আমার' দিয়ে: আমার আমলনামা, আমার হিসাব, আমার সম্পদ, আমার ক্ষমতা। ৬৯:৩০ থেকে কোনো ক্রিয়ার কর্তা আর সে নয়। প্রতিটি হুকুমের শেষে লেগে থাকা 'হু' সর্বনামটুকুই সে: ওকে ধর, ওকে বাঁধ, ওকে পোড়াও। কাজ করছে অন্যরা, আর হুকুমটাও তার নয়। একটু আগেও যে এত কথা বলছিল, তাকে আর একটি কথাও বলতে দেওয়া হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Explained by Its Own Root",
          "bn": "নিজের ধাতু দিয়েই ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Sallûhu is the doubled form of a verb from the root s-l-y, and two of the commentators explain it with the simple verb of that same root. At-Tabari writes: thumma fi nari jahannama awriduhu li-yasla fiha, then into the fire of Jahannam bring him, so that he burns in it. His clause does two things. Awriduhu, bring him in, makes the command one of conveying the man to the Fire. Li-yasla fiha, so that he burns in it, then states what the Fire is for.",
            "bn": "সাল্লূহু স-ল-য় ধাতুর একটি ক্রিয়ার দ্বিত্ব রূপ। দুজন মুফাসসির একই ধাতুর সাধারণ ক্রিয়া দিয়ে এর ব্যাখ্যা করেন। তাবারী লেখেন: ছুম্মা ফী নারি জাহান্নামা আওরিদূহু লি-ইয়াসলা ফীহা, তারপর জাহান্নামের আগুনে তাকে পৌঁছে দাও, যাতে সে তাতে পোড়ে। তাঁর এ বাক্যাংশ দুটো কাজ করে। আওরিদূহু, তাকে পৌঁছে দাও: এতে হুকুমটা হয় লোকটিকে আগুন পর্যন্ত নিয়ে যাওয়ার। আর লি-ইয়াসলা ফীহা, যাতে সে তাতে পোড়ে: এতে বলা হয় আগুনটা কীসের জন্য।"
          },
          {
            "en": "Al-Qurtubi's entire comment on the verse is four words: ay ij'aluhu yasla al-jahim, that is, make him burn in al-Jahim. He too explains sallûhu by yasla, so that the command is to cause the man to suffer the burning, not only to place him somewhere. Between them, at-Tabari and al-Qurtubi give the core sense on which the other glosses build. The keepers are told where the man is to go, and in the same word they are told what that place is to do to him.",
            "bn": "এ আয়াতে কুরতুবীর পুরো মন্তব্যে শব্দ মাত্র চারটি: আই ইজ'আলূহু ইয়াসলাল জাহীম, অর্থাৎ তাকে এমন অবস্থায় ফেলো যেন সে জাহীমে পোড়ে। তিনিও সাল্লূহুর ব্যাখ্যা করেন ইয়াসলা দিয়ে। ফলে হুকুমটা শুধু কোথাও রেখে আসার নয়, তাকে পোড়ার কষ্ট ভোগ করানোর। অন্য ব্যাখ্যাগুলো যে মূল অর্থের উপর দাঁড়ায়, তাবারী আর কুরতুবী মিলে সেটাই দেন। প্রহরীদের জানানো হয় লোকটি কোথায় যাবে, আর একই শব্দে জানানো হয় সে জায়গা তার সঙ্গে কী করবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Enter, Endure, Plunge, Turn",
          "bn": "প্রবেশ, সহ্য, ডুবানো, উল্টানো"
        },
        "p": [
          {
            "en": "The other commentators reach for different verbs. Al-Baghawi writes: ay adkhiluhu al-jahim, that is, make him enter al-Jahim. The Muyassar uses the same verb and adds a purpose: thumma adkhiluhu al-jahima li-yuqasiya harraha, then make him enter al-Jahim, to suffer its heat. Ibn Kathir in his Arabic text writes: ay ighmuruhu fiha, that is, submerge him in it. The English abridgement keeps both movements, carry him off to Hell and cast him into it, and then adds, meaning they will submerge him in it.",
            "bn": "অন্য মুফাসসিররা ভিন্ন ভিন্ন ক্রিয়া বেছে নেন। বাগাভী লেখেন: আই আদখিলূহুল জাহীম, অর্থাৎ তাকে জাহীমে প্রবেশ করাও। মুয়াসসার একই ক্রিয়া নেয়, সঙ্গে উদ্দেশ্যও জুড়ে দেয়: ছুম্মা আদখিলূহুল জাহীমা লি-ইউকাসিয়া হাররাহা, তারপর তাকে জাহীমে ঢোকাও, যাতে সে এর তাপ সহ্য করে। ইবন কাসীর তাঁর আরবি তাফসীরে লেখেন: আই ইগমুরূহু ফীহা, অর্থাৎ তাকে তাতে ডুবিয়ে দাও। তাঁর তাফসীরের ইংরেজি সংক্ষিপ্ত সংস্করণে দুটো ধাপই আছে: তাকে জাহান্নামে নিয়ে যাও, তাতে ছুড়ে ফেলো। তারপর সেখানে যোগ করা হয়েছে: অর্থাৎ তারা তাকে তাতে ডুবিয়ে দেবে।"
          },
          {
            "en": "As-Sa'di's gloss is the most concrete: ay qallibuhu 'ala jamriha wa-lahabiha, that is, turn him over upon its embers and its flame. Where al-Baghawi speaks of entering, and Ibn Kathir of being plunged under, as-Sa'di speaks of being turned. These are not rival views. No commentator here rejects another's wording, and none of them goes beyond the verse: no gloss consulted here on 69:31 describes the layout of the Fire or adds a narration to the verb. Each picks out one side of the same command.",
            "bn": "সা'দীর ব্যাখ্যা সবচেয়ে বাস্তব ছবি দেয়: আই কাল্লিবূহু 'আলা জামরিহা ওয়া লাহাবিহা, অর্থাৎ এর জ্বলন্ত অঙ্গার আর শিখার উপর তাকে উল্টে-পাল্টে দাও। বাগাভী বলেন প্রবেশের কথা, ইবন কাসীর ডুবিয়ে দেওয়ার, আর সা'দী উল্টে দেওয়ার। এগুলো পরস্পরবিরোধী মত নয়। এখানে কোনো মুফাসসির অন্যের ভাষা নাকচ করেননি, আর কেউ আয়াতের সীমাও পেরোননি। ৬৯:৩১-এর কোনো ব্যাখ্যায় জাহান্নামের গঠনের বর্ণনা নেই, ক্রিয়াটির সঙ্গে কেউ কোনো রিওয়ায়াতও জোড়েননি। প্রত্যেকে একই হুকুমের একেকটি দিক তুলে ধরেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Name Carries",
          "bn": "আল-জাহীম নামের ভেতরে"
        },
        "p": [
          {
            "en": "The verse names the place al-Jahim. At-Tabari's paraphrase replaces the word with nar jahannam, the fire of Jahannam, so that for him the two names point to one place. The Muyassar keeps al-Jahim and describes it only through harr, its heat. As-Sa'di describes it through jamr and lahab, its embers and its flame. Ibn Kathir's English abridgement renders it the blazing Fire, and the English translation shown with the verse, Hellfire. None of these sources adds anything about the name beyond these words.",
            "bn": "আয়াতে জায়গাটির নাম আল-জাহীম। তাবারী তাঁর ব্যাখ্যায় শব্দটির জায়গায় বসান নারু জাহান্নাম, জাহান্নামের আগুন। অর্থাৎ তাঁর কাছে দুটি নাম একই জায়গার। মুয়াসসার আল-জাহীম শব্দটিই রাখে, আর এর পরিচয় দেয় শুধু হার্র দিয়ে, মানে এর তাপ। সা'দী পরিচয় দেন জামর ও লাহাব দিয়ে, এর অঙ্গার ও শিখা। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণ একে বলে জ্বলন্ত আগুন, আর আয়াতের সঙ্গে দেখানো ইংরেজি অনুবাদে এর নাম Hellfire, জাহান্নামের আগুন। এ নাম নিয়ে এর বেশি কিছু এ উৎসগুলোর কোনোটিতে নেই।"
          },
          {
            "en": "One more feature sits in plain view in the Arabic. The name comes before the verb: al-jahima sallûhu, the Blaze, make him burn, rather than make him burn in the Blaze. The commentaries consulted for this verse do not discuss that order or give it a meaning, so this article gives it none. What can be said without going past them is how they paraphrase it. At-Tabari keeps the place first, fi nari jahannama awriduhu. Al-Baghawi, the Muyassar, al-Qurtubi, as-Sa'di and Ibn Kathir all put the verb first.",
            "bn": "আরবিতে আরও একটি বিষয় চোখের সামনেই আছে। নামটি ক্রিয়ার আগে এসেছে: আল-জাহীমা সাল্লূহু। শব্দে শব্দে বললে, জাহীম, তাতে ওকে পোড়াও। ক্রিয়া আগে রেখে বলা হয়নি। এ আয়াতের জন্য আনা তাফসীরগুলো এ ক্রম নিয়ে আলোচনা করেনি, এর কোনো অর্থও বলেনি, তাই এ লেখাও কোনো অর্থ জুড়ছে না। তাঁদের সীমা না পেরিয়ে শুধু এটুকু বলা যায় যে তাঁরা বাক্যটি কীভাবে নিজের ভাষায় বলেছেন। তাবারী জায়গার নামটি আগেই রাখেন: ফী নারি জাহান্নামা আওরিদূহু। বাগাভী, মুয়াসসার, কুরতুবী, সা'দী ও ইবন কাসীর সবাই ক্রিয়া আগে আনেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Word That Joins",
          "bn": "‘তারপর’ শব্দের বাঁধন"
        },
        "p": [
          {
            "en": "The verse opens with thumma, then, and so does 69:32. Our verse is the middle step of three: seize and shackle in 69:30, the Blaze here, and the chain after it. The Muyassar runs the steps on with the same word: fa-ajma'u yadayhi ila 'unuqihi bil-aghlal, thumma adkhiluhu al-jahim, gather his hands to his neck with shackles, then make him enter al-Jahim, and then, thumma, into a chain. Ibn Kathir's abridgement keeps the same order: fetter him, then carry him off to Hell.",
            "bn": "আয়াতটি শুরু হয় ছুম্মা দিয়ে, মানে তারপর। ৬৯:৩২ আয়াতের শুরুও এই শব্দে। আমাদের আয়াতটি তিন ধাপের মাঝেরটি: ৬৯:৩০ আয়াতে ধরা ও বেড়ি পরানো, এখানে জাহীম, আর এর পরে শিকল। মুয়াসসার একই শব্দ দিয়ে ধাপগুলো পরপর সাজায়: ফাজমা'ঊ ইয়াদাইহি ইলা 'উনুকিহী বিল-আগলাল, ছুম্মা আদখিলূহুল জাহীম। অর্থাৎ বেড়ি দিয়ে তার দুই হাত গলার সঙ্গে বেঁধে দাও, তারপর তাকে জাহীমে ঢোকাও, তারপর আবার ছুম্মা, এবার শিকলে। ইবন কাসীরের সংক্ষিপ্ত তাফসীরও একই ক্রম রাখে: বেড়ি পরাও, তারপর জাহান্নামে নিয়ে যাও।"
          },
          {
            "en": "A reader may ask whether then marks a later moment here, or a heavier stage than the shackle. The sources consulted for this verse do not take up that question. None of them says whether the Fire follows the binding after an interval, and none says the word marks a rise in severity. They simply carry thumma into their own sentences. So the article reports the sequence as they give it and leaves the force of the word without a ruling. The chain, and Ibn Kathir's material on it, belong to 69:32.",
            "bn": "পাঠকের মনে প্রশ্ন জাগতে পারে, এখানে 'তারপর' কি পরের কোনো মুহূর্ত বোঝায়, নাকি বেড়ির চেয়ে কঠিন কোনো ধাপ? এ আয়াতের জন্য আনা উৎসগুলো এ প্রশ্ন তোলেনি। বেড়ি পরানোর কিছুক্ষণ পর আগুন আসে কি না, তা কেউ বলেননি। শব্দটি শাস্তির মাত্রা বাড়ার ইঙ্গিত, এমন কথাও কেউ বলেননি। তাঁরা শুধু ছুম্মা শব্দটি নিজেদের বাক্যে তুলে এনেছেন। তাই এ লেখা ধাপগুলোর ক্রম তাঁদের মতোই জানাচ্ছে, শব্দটির জোর নিয়ে কোনো ফয়সালা দিচ্ছে না। শিকল আর তা নিয়ে ইবন কাসীরের আলোচনা ৬৯:৩২ আয়াতের বিষয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Grounds Stated Two Verses On",
          "bn": "দুই আয়াত পরে কারণের কথা"
        },
        "p": [
          {
            "en": "The commands are not left without grounds. 69:33 and 69:34 open with innahu, indeed he: he did not believe in Allah, the Most Great, nor did he urge the feeding of the poor. The Muyassar reads these verses as the reason for the whole sequence. He did not affirm that Allah is the true God, alone, without partner; he did not act on His guidance; and he did not urge people in the world to feed the needy. Ibn Kathir's abridgement explains the pair as the right of Allah and the right of His creation, both left unpaid.",
            "bn": "হুকুমগুলো কারণ ছাড়া আসেনি। ৬৯:৩৩ ও ৬৯:৩৪ আয়াত শুরু হয় ইন্নাহু দিয়ে, নিশ্চয়ই সে: সে মহান আল্লাহর উপর ঈমান আনত না, আর মিসকীনকে খাওয়াতে উৎসাহ দিত না। মুয়াসসারের পাঠে এ দুই আয়াত পুরো ধারাবাহিকতার কারণ। সে বিশ্বাস করত না যে আল্লাহই একমাত্র সত্য ইলাহ, তাঁর কোনো শরিক নেই। তাঁর দেখানো পথে সে আমল করত না। আর দুনিয়াতে মানুষকে অভাবীদের খাওয়াতে উৎসাহ দিত না। ইবন কাসীরের সংক্ষিপ্ত তাফসীর এ দুটিকে ব্যাখ্যা করে আল্লাহর হক আর তাঁর সৃষ্টির হক হিসেবে, যার কোনোটিই সে আদায় করেনি।"
          },
          {
            "en": "Those two verses have their own entries, and this one does not develop them. Their place still matters for reading ours. The text does not tie the Fire in 69:31 to the man's family, his tribe or his standing among people. As the Muyassar and Ibn Kathir read the passage, it ties it to what he believed and to what he did, or failed to do, for the hungry. A command of three words is followed, two verses later, by its stated reasons, and both commentators read the command and the reasons together.",
            "bn": "ওই দুই আয়াতের আলাদা আলোচনা আছে, এখানে সেগুলোর বিস্তার হবে না। তবে আমাদের আয়াত বুঝতে ওদের অবস্থান গুরুত্বপূর্ণ। ৬৯:৩১ আয়াতের আগুনকে কুরআন লোকটির বংশ, গোত্র বা সমাজে তার মর্যাদার সঙ্গে জোড়েনি। মুয়াসসার আর ইবন কাসীরের পাঠে আয়াতগুলো তা জোড়ে তার বিশ্বাসের সঙ্গে, আর ক্ষুধার্তের জন্য সে কী করেছে বা করেনি, তার সঙ্গে। তিনটি শব্দের একটি হুকুম, তারপর দুই আয়াত পরে তার ঘোষিত কারণ। এ দুই মুফাসসির হুকুম আর কারণকে একসঙ্গেই পড়েন।"
          }
        ]
      },
      {
        "h": {
          "en": "Nobody's Verdict to Pass",
          "bn": "এ রায় দেওয়ার অধিকার কারও নয়"
        },
        "p": [
          {
            "en": "This must be said plainly. The verse speaks only of what it names: a command given on the Day of Judgement, by Allah, to the keepers of the Fire, about one who has already been judged. It licenses nothing against any living person or community. It gives no one the right to say of a neighbour, a rival or a people that they are the man of this verse, and it is no tool for sorting people into the saved and the lost. The judging in this passage belongs to that Day and to the One who gives the command.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: বিচার দিবসে আল্লাহ জাহান্নামের প্রহরীদের একটি হুকুম দেবেন, এমন একজনের ব্যাপারে যার বিচার হয়ে গেছে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কোনো প্রতিবেশী, প্রতিদ্বন্দ্বী বা কোনো জাতিকে 'এ আয়াতের সেই লোক' বলার অধিকার আয়াতটি কাউকে দেয় না। মানুষকে নাজাতপ্রাপ্ত আর ধ্বংসপ্রাপ্ত দলে ভাগ করার হাতিয়ারও এটা নয়। এ অংশের বিচার সেই দিনের, আর তাঁর, যিনি হুকুম দেন।"
          },
          {
            "en": "No hadith is attached to 69:31 in the tafsirs consulted for it. Ibn Kathir's abridgement, which covers 69:25 to 69:34 together, cites a hadith from Imam Ahmad and at-Tirmidhi under the chain of 69:32, and a last instruction of the Prophet ﷺ under 69:33 and 69:34. Neither is about this verse, so neither is quoted here. None of these sources gives an occasion of revelation, and none cites a parallel verse for this one. What remains is the gloss itself, and for three words it is enough.",
            "bn": "এ আয়াতের জন্য আনা তাফসীরগুলোতে ৬৯:৩১-এর সঙ্গে কোনো হাদিস জোড়া নেই। ইবন কাসীরের সংক্ষিপ্ত তাফসীর ৬৯:২৫ থেকে ৬৯:৩৪ একসাথে আলোচনা করে। সেখানে ইমাম আহমাদ ও তিরমিযীর একটি হাদিস এসেছে ৬৯:৩২ আয়াতের শিকলের প্রসঙ্গে, আর নবী ﷺ-এর শেষ সময়ের একটি নির্দেশ এসেছে ৬৯:৩৩ ও ৬৯:৩৪ আয়াতের প্রসঙ্গে। কোনোটিই এ আয়াত নিয়ে নয়, তাই এখানে উদ্ধৃত হলো না। এ উৎসগুলোর কোনোটি শানে নুযূল দেয়নি, এ আয়াতের সঙ্গে মেলানোর মতো অন্য কোনো আয়াতও উল্লেখ করেনি। বাকি থাকে শব্দের ব্যাখ্যাটুকু, আর তিনটি শব্দের জন্য তা-ই যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "While Our Words Still Count",
          "bn": "কথার দাম যতক্ষণ আছে"
        },
        "p": [
          {
            "en": "The man's last words in 69:28 and 69:29 were about what he owned and what he commanded: my wealth, my authority. The reply turns both around. He who gave orders is now the man about whom orders are given, and the things he counted on are not mentioned again. Ibn Kathir's abridgement puts his own thought into words just before the command comes: now the matter has ended with me alone, and I have no helper nor anyone to save me.",
            "bn": "৬৯:২৮ ও ৬৯:২৯ আয়াতে লোকটির শেষ কথাগুলো ছিল তার মালিকানা আর তার হুকুম চালানো নিয়ে: আমার সম্পদ, আমার ক্ষমতা। জবাব দুটোকেই উল্টে দেয়। যে হুকুম দিত, এখন তাকে নিয়েই হুকুম জারি হচ্ছে। আর যেসবের উপর সে ভরসা করত, সেগুলোর নাম আর একবারও আসে না। হুকুম আসার ঠিক আগে লোকটির মনের কথা ইবন কাসীরের সংক্ষিপ্ত তাফসীর এভাবে বলে: এখন সব শেষ, আমি একা, আমার কোনো সাহায্যকারী নেই, বাঁচানোর কেউ নেই।"
          },
          {
            "en": "A reader does not finish such a verse by thinking of someone else. The two reasons named in 69:33 and 69:34 are ones every reader can still examine in himself or herself: belief in Allah, the Most Great, and care that the poor are fed, by giving and by urging others to give. The keepers' command is not ours to give and not ours to carry out. What is ours is the time before that Day, in which those two reasons can still be answered, and our own words still count.",
            "bn": "এমন আয়াত পড়া শেষ করে পাঠক অন্য কারও কথা ভাবতে বসেন না। ৬৯:৩৩ ও ৬৯:৩৪ আয়াতে যে দুটি কারণের কথা, প্রত্যেক পাঠক আজও নিজের ভেতরে তা যাচাই করতে পারেন। একটি মহান আল্লাহর উপর ঈমান। অন্যটি মিসকীন যেন খেতে পায় সে চিন্তা, নিজে দিয়ে এবং অন্যকে দিতে উৎসাহ দিয়ে। প্রহরীদের ওই হুকুম দেওয়া আমাদের কাজ নয়, তা পালন করাও নয়। আমাদের হাতে আছে সেই দিনের আগের সময়টুকু। এ সময়েই ওই দুই কারণের জবাব দেওয়া যায়, আর এখনো আমাদের নিজের কথার দাম আছে।"
          }
        ]
      }
    ]
  },
  "69:32": {
    "sections": [
      {
        "h": {
          "en": "The Last of the Commands",
          "bn": "শেষ নির্দেশ, একটি শিকল"
        },
        "p": [
          {
            "en": "Thumma fi silsilatin dhar'uha sab'una dhira'an fa-slukuhu: then into a chain whose length is seventy cubits, insert him. The verse is seven words in the Arabic, and it ends the run of commands that began at 69:30. Seize him and shackle him, said that verse; drive him into the Blaze, said 69:31; and now comes the fourth verb, uslukuhu. The Muyassar, which explains 69:30 to 69:34 together, says that the keepers of Jahannam are the ones addressed: then, into a chain of iron seventy cubits long, put him.",
            "bn": "সুম্মা ফী সিলসিলাতিন যারউহা সাবঊনা যিরাআন ফাসলুকূহ: তারপর এমন এক শিকলে তাকে ঢোকাও, যার দৈর্ঘ্য সত্তর হাত। আরবিতে আয়াতটি সাতটি শব্দের। ৬৯:৩০ আয়াতে যে নির্দেশের ধারা শুরু হয়েছিল, তা এখানে এসে শেষ হয়। সে আয়াত বলেছিল, ধরো ওকে, বেড়ি পরাও। ৬৯:৩১ বলেছিল, জাহীমে পোড়াও। এবার এল চতুর্থ ক্রিয়াটি, উসলুকূহু। মুয়াসসার ৬৯:৩০ থেকে ৬৯:৩৪ পর্যন্ত একসঙ্গে ব্যাখ্যা করে। তার কথায়, নির্দেশটা জাহান্নামের প্রহরীদের প্রতি: তারপর সত্তর হাত লম্বা লোহার এক শিকলে ওকে ঢোকাও।"
          },
          {
            "en": "What leads up to this is told elsewhere: the man's wish and his lament in the reflections on 69:25, 69:28 and 69:29, and the command just before this one in the reflection on 69:31. What is new here is an object and a number. The commentaries read here spend their words on two questions: how long is that length, and what exactly does the verb ask for?",
            "bn": "এর আগের কথাগুলো অন্য লেখায় আছে। লোকটার আফসোস আর বিলাপ পাবেন ৬৯:২৫, ৬৯:২৮ ও ৬৯:২৯ আয়াতের লেখায়, ঠিক আগের নির্দেশটি ৬৯:৩১ আয়াতের লেখায়। এখানে নতুন এসেছে একটি বস্তু আর একটি সংখ্যা। এখানে পড়া তাফসীরগুলো মূলত দুটি প্রশ্ন নিয়ে কথা বলে: মাপটা আসলে কত লম্বা, আর ক্রিয়াটি ঠিক কী করতে বলছে?"
          }
        ]
      },
      {
        "h": {
          "en": "Seventy, but Whose Cubit?",
          "bn": "সত্তর হাত, কিন্তু কার হাত?"
        },
        "p": [
          {
            "en": "The verse says dhar'uha, its measure, and then dhira'an, cubits, two words from one root. A cubit depends on somebody's arm, so a question came up early: whose arm is this? Two voices leave it unanswered. Al-Hasan, as al-Qurtubi and al-Baghawi both relay him, says: Allah knows best which cubit it is. At-Tabari does the same inside his own paraphrase of the verse. Thread him, he writes, into a chain whose measure is seventy cubits, by a cubit, Allah knows best how long it is.",
            "bn": "আয়াতে আছে যারউহা, তার মাপ, আর তারপর যিরাআন, হাত। দুটি শব্দের ধাতু একই। হাতের মাপ নির্ভর করে কার হাত তার উপর, তাই প্রশ্নটা শুরুতেই উঠেছে: এ কার হাত? দুজন এর জবাব না দিয়েই থেমে গেছেন। কুরতুবী ও বাগাভী দুজনেই হাসানের কথা এনেছেন: এটা কোন হাত, আল্লাহই ভালো জানেন। তাবারীও আয়াতটি নিজের ভাষায় বলতে গিয়ে একই পথ ধরেন। তিনি লেখেন, তাকে এমন শিকলে গেঁথে দাও যার মাপ সত্তর হাত; সে হাত কত লম্বা, আল্লাহই ভালো জানেন।"
          },
          {
            "en": "Others do answer. Ibn 'Abbas (RA) says that it is the angel's cubit; at-Tabari, al-Qurtubi, al-Baghawi and Ibn Kathir all carry this from him, and the English Ibn Kathir gives the same view to Ibn Jurayj. Sufyan, in al-Baghawi, says that each cubit is seventy cubits. Nawf al-Bikali says that each cubit is seventy fathoms, and that each fathom is farther than the distance between you and Makkah. These are sayings of early Muslims about the number. None of the commentators presents them as words of the Prophet ﷺ.",
            "bn": "অন্যরা জবাব দিয়েছেন। ইবন আব্বাস (রাঃ) বলেন, এ হলো ফেরেশতার হাত। তাবারী, কুরতুবী, বাগাভী ও ইবন কাসীর সবাই তাঁর এই কথা এনেছেন, আর ইবন কাসীরের ইংরেজি সংস্করণে ইবন জুরাইজেরও একই মত। বাগাভীর বর্ণনায় সুফিয়ান বলেন, এর প্রতিটি হাত আবার সত্তর হাত। নাওফ আল-বিকালী বলেন, প্রতিটি হাত সত্তর বাঁও, আর প্রতিটি বাঁও তোমার আর মক্কার মাঝের দূরত্বের চেয়েও বেশি। এগুলো সংখ্যাটি নিয়ে প্রথম যুগের মুসলিমদের কথা। কোনো তাফসীরকার এগুলোকে নবী ﷺ-এর কথা বলে পেশ করেননি।"
          },
          {
            "en": "Nawf's answer comes with a place. Al-Qurtubi and al-Baghawi note that he was in the open square of Kufa, and one of at-Tabari's chains dates it to the time when Mus'ab ibn az-Zubayr was governor. So his \"you\" was spoken to people in Kufa: he took a distance they could name and said that a single fathom goes beyond it. The sides stay as they stand: the angel's cubit, a cubit many times multiplied, or a cubit known to Allah alone.",
            "bn": "নাওফের জবাবের সঙ্গে একটি জায়গার নামও আছে। কুরতুবী ও বাগাভী জানান, তিনি তখন কুফার খোলা চত্বরে। তাবারীর একটি সনদ সময়টাও বলে দেয়: তখন মুসআব ইবনুয যুবাইরের শাসনকাল। তাই তাঁর কথার 'তোমার' বলা হয়েছিল কুফার মানুষকে। যে দূরত্বের নাম তারা জানে, সেটাই তিনি নিলেন, তারপর বললেন, এ শিকলের একটি বাঁও তাকেও ছাড়িয়ে যায়। মতগুলো যেমন আছে তেমনই থাক: ফেরেশতার হাত, বহুগুণ বড় কোনো হাত, অথবা এমন হাত যার মাপ শুধু আল্লাহ জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Weight of a Single Ring",
          "bn": "একটিমাত্র কড়ার ওজন"
        },
        "p": [
          {
            "en": "Two more sayings turn from the length of the chain to one of its rings. Ka'b, in Ibn Kathir and al-Qurtubi, puts a single ring on a level with all the iron of this world, and in al-Baghawi's wording all that iron, gathered together, would not weigh as much as one ring. Muqatil, in al-Qurtubi, says that if one ring were set on the top of a mountain, the mountain would melt as lead melts.",
            "bn": "আরও দুটি কথা শিকলের দৈর্ঘ্য ছেড়ে তার একটি কড়ার দিকে তাকায়। ইবন কাসীর ও কুরতুবীর বর্ণনায় কা'ব একটিমাত্র কড়াকে দুনিয়ার সমস্ত লোহার সমান বলেন, আর বাগাভীর ভাষ্যে, দুনিয়ার সব লোহা এক জায়গায় করলেও ওজনে তার একটি কড়ার সমান হবে না। কুরতুবীর বর্ণনায় মুকাতিল বলেন, এর একটি কড়া কোনো পাহাড়ের চূড়ায় রাখলে পাহাড়টা সিসার মতো গলে যেত।"
          },
          {
            "en": "The commentators pass these on here without a chain of narration, as the words of Ka'b and Muqatil and not as a hadith, so nothing in this article is built on them. They do share a point with the answers about the cubit: nothing we have handled gives us the scale of this. Al-Hasan says it quietly, by leaving the matter to Allah; these two say it with iron and a mountain.",
            "bn": "তাফসীরকারেরা এখানে এগুলো এনেছেন সনদ ছাড়া, কা'ব আর মুকাতিলের নিজের কথা হিসেবে, হাদীস হিসেবে নয়। তাই এ লেখার কোনো কিছু এগুলোর উপর দাঁড়িয়ে নেই। তবে হাতের মাপ নিয়ে দেওয়া জবাবগুলোর সঙ্গে এদের একটা মিল আছে: আমাদের হাতে ধরা কোনো জিনিস দিয়ে এর আন্দাজ মেলে না। হাসান সেটা বলেন শান্তভাবে, বিষয়টা আল্লাহর উপর ছেড়ে দিয়ে। এই দুজন বলেন লোহা আর পাহাড়ের কথা তুলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Forty Years From the Top",
          "bn": "শিকলের মাথা থেকে চল্লিশ বছর"
        },
        "p": [
          {
            "en": "At-Tabari, al-Baghawi and Ibn Kathir bring one hadith here, from 'Abdullah ibn 'Amr (RA). In at-Tirmidhi's collection (2588) the Messenger of Allah ﷺ says: \"If a pellet like this one, and he pointed to one like Al-jumjumah were to be dropped from the heavens to the earth – and it is the distance of traveling five hundred years it would reach the earth before the night-fall. But if it were dropped from the top of the chain it would travel for forty years, day and night, before it would reach its foundation or bottom.\"",
            "bn": "তাবারী, বাগাভী ও ইবন কাসীর এখানে একটি হাদীস এনেছেন, আবদুল্লাহ ইবন আমর (রাঃ) থেকে। তিরমিযীর সংকলনে (২৫৮৮) আল্লাহর রাসূল ﷺ বলেন: \"এর মতো একটি সিসার গোলা, এ কথা বলে তিনি মাথার খুলির মতো একটি জিনিসের দিকে ইশারা করলেন, যদি আসমান থেকে জমিনের দিকে ছেড়ে দেওয়া হতো, আর সে পথ পাঁচশ বছরের, তবে রাত নামার আগেই তা জমিনে পৌঁছে যেত। কিন্তু সেটি যদি শিকলের মাথা থেকে ছাড়া হতো, তবে তার গোড়ায় বা তলায় পৌঁছানোর আগে চল্লিশ বছর ধরে দিনরাত চলতে থাকত।\""
          },
          {
            "en": "At-Tirmidhi's own note, in the Arabic text printed with the hadith, says that its chain is hasan sahih. The pellet is rusasa in the Arabic, a piece of lead, and al-jumjumah is the skull, as the English Ibn Kathir has it. The forty years are forty kharif, which that English renders as forty fall seasons. So the picture is of a lump of lead about the size of a skull, let go from the top of the chain and falling for forty autumns, night and day.",
            "bn": "হাদীসের সঙ্গে ছাপা আরবি পাঠে তিরমিযীর নিজের মন্তব্য হলো, এর সনদ হাসান সহীহ। যাকে গোলা বলা হয়েছে, আরবিতে তা রুসাসা, এক টুকরো সিসা। আল-জুমজুমা মানে মাথার খুলি, ইবন কাসীরের ইংরেজি সংস্করণেও তা-ই আছে। চল্লিশ বছরের জায়গায় আরবিতে আছে চল্লিশ খারীফ, ওই ইংরেজি সংস্করণে যার অনুবাদ চল্লিশটি শরৎ। তাহলে ছবিটা এই: মাথার খুলির মতো বড় একখণ্ড সিসা শিকলের মাথা থেকে ছেড়ে দেওয়া হলো, আর চল্লিশ শরৎ ধরে দিনরাত তা পড়তেই থাকল।"
          },
          {
            "en": "The hadith speaks of the chain without quoting 69:32 and without mentioning seventy; it is the commentators who set it under this verse. What it brings is another way of measuring. The verse gives a length in cubits, and the hadith gives a length in time. None of the commentaries read here turns the one into the other or uses the hadith to settle whose cubit is meant, and this article does not try.",
            "bn": "হাদীসটি শিকলের কথা বলে, তবে ৬৯:৩২ আয়াত উদ্ধৃত করে না, সত্তরের কথাও তোলে না। একে এই আয়াতের নিচে বসিয়েছেন তাফসীরকারেরা। এতে পাওয়া যায় মাপার আরেকটি ধরন। আয়াত দৈর্ঘ্য বলে হাতের হিসাবে, হাদীস বলে সময়ের হিসাবে। এখানে পড়া কোনো তাফসীর একটিকে অন্যটিতে বদলে হিসাব মেলায়নি, কার হাত বোঝানো হয়েছে সে প্রশ্নও এই হাদীস দিয়ে মেটায়নি। এ লেখাও সে চেষ্টা করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Uslukuhu: Thread Him In",
          "bn": "উসলুকূহু: তাকে গেঁথে দাও"
        },
        "p": [
          {
            "en": "Al-Baghawi and the Muyassar explain the verb simply: put him into it. As-Sa'di chooses something more particular: string him on it. Ma'arif al-Qur'an, citing Mazhari, sets two ways of hearing the phrase next to each other. It could be a figure of speech, meaning bind him in a chain. Or it could be meant in its primary sense, with the chain passed through him as a string is passed through a pearl or the bead of a rosary. Ma'arif adds that the narrations seem to support the primary sense.",
            "bn": "বাগাভী ও মুয়াসসার ক্রিয়াটির অর্থ বলেন সহজ কথায়: তাকে এর ভেতরে ঢোকাও। সা'দী আরেকটু নির্দিষ্ট একটি শব্দ বেছে নেন: তাকে এতে গেঁথে দাও। মাআরিফুল কুরআন মাযহারীর বরাতে কথাটি বোঝার দুটি পথ পাশাপাশি রাখে। এটি রূপক হতে পারে, অর্থাৎ তাকে শিকলে বেঁধে ফেলো। আবার মূল অর্থেও হতে পারে, যেমন মুক্তা বা তাসবীহর দানার ভেতর দিয়ে সুতো যায়, তেমনি শিকলটি তার ভেতর দিয়ে যাবে। মাআরিফ যোগ করে, বর্ণনাগুলো মূল অর্থটিকেই সমর্থন করে বলে মনে হয়।"
          },
          {
            "en": "At-Tabari notices a turn in the wording. The verse says to put the man into the chain, yet on the explanation he is giving, it is the chain that goes into the man. The Arabs speak this way, he answers. They say, I put my head into the cap, when it is the cap that is put onto the head; and he adds a half-line of al-A'sha in which the mirage wraps itself in the hills, when it is the hills that are wrapped in the mirage. People talk like this, he says, because their listeners know what is meant.",
            "bn": "তাবারী কথাটির গড়নে একটা উল্টো মোড় লক্ষ করেন। আয়াত বলছে লোকটিকে শিকলে ঢোকাতে, অথচ তিনি যে ব্যাখ্যা দিচ্ছেন তাতে শিকলই ঢোকে লোকটির ভেতরে। তাঁর জবাব, আরবরা এভাবেই কথা বলে। তারা বলে, আমি টুপিতে মাথা ঢোকালাম, যদিও আসলে টুপিটাই মাথায় পরানো হয়। সঙ্গে তিনি আ'শার কবিতার আধখানা চরণ আনেন, যেখানে মরীচিকা পাহাড়কে চাদর করে গায়ে জড়ায়, যদিও আসলে পাহাড়ই মরীচিকায় ঢাকা পড়ে। তাবারী বলেন, এভাবে বলা চলে, কারণ শ্রোতা জানে কী বোঝানো হচ্ছে।"
          },
          {
            "en": "Al-Qurtubi states the sense in the order at-Tabari has in mind: then run a chain through him. After that he gives another view, introduced with \"it is said\": the man's neck is put into the chain and he is dragged along by it. A reader may notice that this second view leaves the words of the verse in the order they stand, since here the man does go into the chain. No commentary read here argues from that.",
            "bn": "কুরতুবী অর্থটা বলেন তাবারীর বোঝানো ক্রমেই: তারপর তার ভেতর দিয়ে একটি শিকল চালিয়ে দাও। এরপর তিনি 'বলা হয়' কথাটি দিয়ে আরেকটি মত আনেন: লোকটির গলা শিকলের ভেতরে ঢুকিয়ে তাকে টেনে নেওয়া হবে। পাঠক খেয়াল করতে পারেন, এ মতে আয়াতের শব্দ যে ক্রমে আছে সেভাবেই থাকে, কারণ এখানে সত্যিই মানুষটি শিকলে ঢুকছে। তবে এখানে পড়া কোনো তাফসীর এ থেকে যুক্তি টানেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Picture Left Undrawn",
          "bn": "যে ছবি আঁকা হলো না"
        },
        "p": [
          {
            "en": "Several of the commentaries go on to say where the chain enters and where it leaves, from Ibn 'Abbas (RA), ad-Dahhak and Sufyan, and as-Sa'di writes in the same vein. The reports differ over the direction, and they share the point that the chain passes through him. This article goes no further than that clause. The verse itself names no part of the body. Its one verb is enough to frighten whoever hears it, and a fuller picture would not make the warning any more true.",
            "bn": "কয়েকটি তাফসীর এরপর জানায়, শিকলটি কোন দিক দিয়ে ঢুকবে আর কোন দিক দিয়ে বেরোবে। কথাগুলো ইবন আব্বাস (রাঃ), দাহহাক ও সুফিয়ান থেকে, আর সা'দীও একই ধারায় লেখেন। কোন দিক থেকে, তা নিয়ে বর্ণনাগুলোয় অমিল আছে; তবে শিকল যে তার ভেতর দিয়ে যাবে, এ কথায় মিল। এ লেখা এর বেশি আর এগোবে না। আয়াত নিজে শরীরের কোনো অঙ্গের নাম নেয়নি। তার একটিমাত্র ক্রিয়াই শ্রোতাকে কাঁপিয়ে দেওয়ার জন্য যথেষ্ট। ছবিটা আরও খুঁটিয়ে আঁকলে সতর্কবাণী বেশি সত্য হয়ে উঠবে না।"
          },
          {
            "en": "Al-Qurtubi relays one more report, without saying who told it or where it comes from. Its subject is the man and his companions, who do not recognise him when he calls out to them. Since it comes with no source, only its subject is given here. Al-Qurtubi calls this explanation the soundest of what has been said about the verse, and he takes his evidence from 17:71, the Day when every people will be called with their imam.",
            "bn": "কুরতুবী আরও একটি বর্ণনা আনেন, তবে কে বলেছেন বা কোথা থেকে এসেছে তা জানান না। এর বিষয় সেই লোক আর তার সঙ্গীরা: সে তাদের ডাকে, কিন্তু তারা তাকে চিনতে পারে না। উৎস জানা নেই বলে এখানে শুধু বিষয়টুকুই বলা হলো। কুরতুবীর মতে, আয়াতটি নিয়ে যত কথা বলা হয়েছে, তার মধ্যে এই ব্যাখ্যাই সবচেয়ে সঠিক। দলীল হিসেবে তিনি আনেন ১৭:৭১ আয়াত, যেদিন প্রতিটি দলকে তাদের ইমামসহ ডাকা হবে।"
          },
          {
            "en": "He adds that at-Tirmidhi has a hadith from Abu Hurayra (RA) in the same sense. That hadith (3136) is told about 17:71 and makes no mention of a chain, and at-Tirmidhi grades it hasan gharib, so it is only named here, as it is in the reflection on 17:71. None of the commentaries read here gives an occasion on which 69:32 was revealed.",
            "bn": "তিনি আরও বলেন, একই অর্থে আবু হুরায়রা (রাঃ) থেকে তিরমিযীর একটি হাদীস আছে। সে হাদীস (৩১৩৬) ১৭:৭১ আয়াত নিয়ে, তাতে কোনো শিকলের উল্লেখ নেই, আর তিরমিযী তার মান বলেছেন হাসান গরীব। তাই এখানে শুধু নামটুকু নেওয়া হলো, ১৭:৭১ আয়াতের আলোচনাতেও তা-ই। ৬৯:৩২ কোন ঘটনায় নাযিল হয়েছিল, এখানে পড়া কোনো তাফসীর তা জানায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Root, Asked in Saqar",
          "bn": "সাকারের প্রশ্নে সেই ধাতু"
        },
        "p": [
          {
            "en": "The root of uslukuhu is heard again in another scene of the Fire. In 74:42 the criminals are asked, ma salakakum fi saqar, what put you into Saqar? The reflection on 74:42 looks at that verb. Two of the answers will sound familiar to a reader of this surah: we were not of those who prayed (74:43), and we did not feed the poor (74:44). Here too the verb is followed by two reasons. He did not believe in Allah, the Most Great (69:33), and he did not urge the feeding of the poor (69:34).",
            "bn": "উসলুকূহু শব্দের ধাতুটি আগুনের আরেক দৃশ্যে আবার শোনা যায়। ৭৪:৪২ আয়াতে অপরাধীদের জিজ্ঞেস করা হয়, মা সালাকাকুম ফী সাকার, কিসে তোমাদের সাকারে ঢোকাল? ক্রিয়াটি নিয়ে কথা আছে ৭৪:৪২ আয়াতের লেখায়। তাদের জবাবের দুটি কথা এই সূরার পাঠকের চেনা লাগবে: আমরা নামাজিদের মধ্যে ছিলাম না (৭৪:৪৩), আর মিসকীনকে খাওয়াতাম না (৭৪:৪৪)। এখানেও ক্রিয়াটির পরে আসে দুটি কারণ। সে মহান আল্লাহর উপর ঈমান আনত না (৬৯:৩৩), আর মিসকীনকে খাওয়াতে উৎসাহ দিত না (৬৯:৩৪)।"
          },
          {
            "en": "No commentary read here draws a line between the two passages, so it is offered only as something the wording lets a reader hear. The Muyassar does tie the chain to its reasons, running straight on from the one to the other: he did not affirm that Allah alone is the true God, he did not act on His guidance, and he did not urge people in this world to feed those in need. The first reason has its own reflection at 69:33.",
            "bn": "এখানে পড়া কোনো তাফসীর দুই জায়গার মধ্যে এই যোগসূত্র টানেনি। তাই কথাটা রাখা হলো শুধু এমন কিছু হিসেবে, যা শব্দের মিলে পাঠকের কানে ধরা পড়ে। তবে শিকলের সঙ্গে তার কারণের যোগ মুয়াসসার নিজেই দেখায়। শিকলের কথা শেষ করেই সে বলে যায়: লোকটি একমাত্র আল্লাহকে সত্য ইলাহ বলে মানত না, তাঁর হেদায়েত অনুযায়ী চলত না, আর দুনিয়ায় অভাবীদের খাওয়াতে মানুষকে উৎসাহ দিত না। প্রথম কারণটি নিয়ে আলাদা লেখা আছে ৬৯:৩৩ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Reasons Within Our Reach",
          "bn": "যে দুটি কারণ আমাদের নাগালে"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes one man on that Day, already judged by Allah, and a command given to the keepers of the Fire. It licenses nothing against any living person or community. It is no model for how anyone may treat a prisoner or an opponent, and it gives nobody the right to say of a neighbour or a people that this chain is waiting for them. Nobody living is named here as its man, and the command is not addressed to us.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি সেই দিনের একজন মানুষের কথা বলে, যার বিচার আল্লাহ করে ফেলেছেন, আর বলে জাহান্নামের প্রহরীদের দেওয়া এক নির্দেশের কথা। জীবিত কোনো মানুষ বা গোষ্ঠীর বিরুদ্ধে এ কোনো কিছুর অনুমতি দেয় না। বন্দী বা প্রতিপক্ষের সঙ্গে কেমন আচরণ করা যায়, এ তার নমুনা নয়। কোনো প্রতিবেশী বা জাতিকে দেখিয়ে 'এ শিকল ওদের জন্য' বলার অধিকারও এ কাউকে দেয় না। জীবিত কারও নাম এখানে নেই, আর নির্দেশটাও আমাদের দেওয়া হয়নি।"
          },
          {
            "en": "What does reach us is the warning, with hope beside it, for our own record is still open. The verse gives a length we cannot measure, and the next two verses give reasons we can. Is my belief in Allah, the Most Great, alive enough to show in how I pray and how I deal with people? Have I urged anyone, this week, to feed someone who is hungry? That second duty is open even to a person with little to give, because the verse speaks of urging. Al-Hasan left the cubit with Allah. The reasons have been left with us.",
            "bn": "আমাদের কাছে যা পৌঁছায় তা সতর্কবাণী, আর তার পাশে আশাও আছে, কারণ আমাদের আমলনামা এখনো খোলা। এ আয়াত এমন এক দৈর্ঘ্যের কথা বলে যা আমরা মাপতে পারি না। পরের দুই আয়াত এমন কারণ জানায় যা দিয়ে নিজেকে মাপা যায়। মহান আল্লাহর উপর আমার ঈমান কি এতটা জীবন্ত যে আমার নামাজে, মানুষের সঙ্গে আমার আচরণে তা টের পাওয়া যায়? এ সপ্তাহে কি কাউকে বলেছি, ক্ষুধার্ত একজনকে খাওয়ান? দেওয়ার মতো সামান্যই যার আছে, এ কাজ তারও সাধ্যে, কারণ আয়াত বলছে উৎসাহ দেওয়ার কথা। হাতের মাপটা হাসান আল্লাহর উপর ছেড়ে দিয়েছিলেন। কারণ দুটি রয়ে গেছে আমাদের হাতে।"
          }
        ]
      }
    ]
  },
  "69:33": {
    "sections": [
      {
        "h": {
          "en": "The Reason, in Six Words",
          "bn": "ছয় শব্দে কারণ"
        },
        "p": [
          {
            "en": "Three verses of commands, 69:30 to 69:32, have just been given about the man who received his record in his left hand. Its next words are innahu kana la yu'minu bi-llahi al-'azim: indeed, he did not used to believe in Allah, the Most Great. The verse is six Arabic words long. It opens with innahu, indeed he, and what follows is read by the commentators as the ground for everything just commanded.",
            "bn": "৬৯:৩০ থেকে ৬৯:৩২, পরপর তিনটি আয়াতে নির্দেশ এসেছে সেই লোকটির ব্যাপারে, যার আমলনামা দেওয়া হয়েছে বাঁ হাতে। পরের কথাগুলো হলো ইন্নাহূ কানা লা ইউ'মিনু বিল্লাহিল আযীম: নিশ্চয়ই সে মহান আল্লাহর উপর ঈমান আনত না। আরবিতে আয়াতটি মাত্র ছয়টি শব্দের। শুরু হয় ইন্নাহূ দিয়ে, অর্থাৎ নিশ্চয়ই সে। এরপর যা আসে, তাফসীরকারেরা তাকে পড়েন এইমাত্র দেওয়া সব নির্দেশের কারণ হিসেবে।"
          },
          {
            "en": "At-Tabari makes the link in a single clause. Yaqulu: if'alu dhalika bihi jaza'an lahu 'ala kufrihi bi-llahi fi ad-dunya: He says, do that to him as recompense for his disbelief in Allah in the world. Then he restates the verse: innahu kana la yusaddiqu bi-wahdaniyyati Allahi al-'azim, he did not affirm the oneness of Allah, the Most Great. In his reading, the 'that' is everything ordered in the verses before, and the cause lies in a disbelief that belonged to the world, not to that Day.",
            "bn": "তাবারী এক বাক্যেই যোগসূত্রটা দেখিয়ে দেন। তিনি বলেন, আল্লাহ বলছেন: দুনিয়ায় আল্লাহকে অস্বীকারের প্রতিফল হিসেবে তার সঙ্গে এমনটাই করো। তারপর আয়াতটি নিজের ভাষায় আবার বলেন: সে মহান আল্লাহর একত্বকে সত্য বলে মানত না। তাঁর পড়ায় 'এমনটা' মানে আগের আয়াতগুলোতে যা যা হুকুম হয়েছে, তার সবকিছু। আর কারণটার শিকড় এমন এক অবিশ্বাসে, যা ছিল দুনিয়ার জীবনের, সেই দিনের নয়।"
          },
          {
            "en": "As-Sa'di frames it the same way, with a different picture: fa-inna as-sabab alladhi awsalahu ila hadha al-mahall, for the cause that brought him to this place is this verse. His word mahall, a place or station, looks at where the man has ended up and traces the road back. The Muyassar, which explains 69:30 to 69:34 as one passage, runs straight from the commands to the keepers of Hell into innahu without a break. All three read the verse as a cause, not as a fresh scene.",
            "bn": "সা'দীও একই কাঠামোয় পড়েন, তবে অন্য ছবিতে। তাঁর ভাষায়, যে কারণ তাকে এই জায়গায় পৌঁছে দিয়েছে, তা এই আয়াত। মাহাল্ল শব্দের মানে জায়গা বা অবস্থান। লোকটি শেষে কোথায় গিয়ে দাঁড়াল, সা'দী সেখান থেকে তাকিয়ে পথটা পেছন দিকে খুঁজে দেখান। মুয়াসসার ৬৯:৩০ থেকে ৬৯:৩৪ এক টানা অংশ হিসেবে ব্যাখ্যা করে। জাহান্নামের রক্ষীদের প্রতি নির্দেশ থেকে সেখানে কোনো বিরতি ছাড়াই ইন্নাহূ শুরু হয়ে যায়। তিনজনই আয়াতটিকে কারণ হিসেবে পড়েন, নতুন কোনো দৃশ্য হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Not One Day but a Life",
          "bn": "এক দিন নয়, গোটা জীবন"
        },
        "p": [
          {
            "en": "The verb is held inside kana, was. Kana la yu'minu joins a past 'was' to a present-tense verb, so the sense is not that he disbelieved once, but that not believing was his continuing way. The translation used here keeps that sense: he did not used to believe. The verse is spoken from the vantage of that Day, looking back over a life that is now closed, and at-Tabari places that life plainly with two words: fi ad-dunya, in the world.",
            "bn": "ক্রিয়াটি বসানো আছে কানা-র ভেতরে, যার মানে ছিল। কানা লা ইউ'মিনু অতীতের 'ছিল'-কে জুড়ে দেয় বর্তমান কালের একটি ক্রিয়ার সঙ্গে। ফলে অর্থ দাঁড়ায় এমন নয় যে সে একবার অবিশ্বাস করেছিল। অর্থ হলো, ঈমান না আনাটাই ছিল তার চলমান ধারা। এখানে ব্যবহৃত ইংরেজি অনুবাদও সে অর্থ ধরে রেখেছে: সে ঈমান আনত না। আয়াতটি বলা হচ্ছে সেই দিনে দাঁড়িয়ে, এমন এক জীবনের দিকে ফিরে তাকিয়ে, যা এখন শেষ। আর তাবারী দুই শব্দে সে জীবনের ঠিকানা বলে দেন: ফিদ দুনইয়া, দুনিয়ায়।"
          },
          {
            "en": "That shapes how the verse should be heard. The ground it names is not a passing thought but a direction held over years; the commentators describe it with words of refusal, obstinacy and rejection. And the past tense marks a door that is closed for him. For anyone reading the verse in this life, the same door is still open, and belief can still be chosen, deepened and lived. The verse reports an ending; it does not announce anyone else's.",
            "bn": "আয়াতটি কীভাবে শুনতে হবে, এ থেকে তা বোঝা যায়। যে কারণের কথা এখানে বলা হলো, তা ক্ষণিকের কোনো ভাবনা নয়, বছরের পর বছর ধরে রাখা এক দিকনির্দেশ। তাফসীরকারেরা একে বর্ণনা করেন অস্বীকার, জেদ আর প্রত্যাখ্যানের শব্দে। অতীত কাল আরও বলে দেয়, তার জন্য দরজা বন্ধ হয়ে গেছে। কিন্তু এ জীবনে যে আয়াতটি পড়ছে, তার সামনে সেই দরজা এখনো খোলা। ঈমান এখনো বেছে নেওয়া যায়, গভীর করা যায়, জীবনে ধারণ করা যায়। আয়াতটি একটি সমাপ্তির খবর দেয়, অন্য কারও সমাপ্তির ঘোষণা দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Emphases, No Quarrel",
          "bn": "চার দিক থেকে একই কথা"
        },
        "p": [
          {
            "en": "What exactly did he fail to believe? The commentators answer with different emphases. At-Tabari, as quoted above, speaks of oneness: he did not affirm the wahdaniyyah of Allah. The Muyassar widens the sentence: la yusaddiqu bi-anna Allaha huwa al-ilahu al-haqqu wahdahu la sharika lahu, wa-la ya'malu bi-hadyihi, he did not affirm that Allah is the true God, alone, without partner, and he did not act on His guidance. Its second clause carries belief from the heart into conduct.",
            "bn": "ঠিক কোন জিনিসে সে ঈমান আনেনি? তাফসীরকারেরা জবাব দেন ভিন্ন ভিন্ন জোর দিয়ে। আগেই দেখা গেছে, তাবারী বলেন একত্বের কথা: সে আল্লাহর ওয়াহদানিয়্যাত মেনে নেয়নি। মুয়াসসার বাক্যটা আরেকটু ছড়িয়ে দেয়। সে মানত না যে আল্লাহই একমাত্র সত্য ইলাহ, তাঁর কোনো শরিক নেই। আর তাঁর দেখানো পথে সে আমলও করত না। মুয়াসসারের দ্বিতীয় অংশটি ঈমানকে অন্তর থেকে টেনে আনে কাজের ভেতরে।"
          },
          {
            "en": "As-Sa'di names the messengers. Bi-an kana kafiran bi-rabbihi, mu'anidan li-rusulihi, raddan ma ja'u bihi min al-haqq: in that he was a disbeliever in his Lord, obstinate towards His messengers, rejecting the truth they brought. In his gloss, not believing in Allah is not a private opinion about God kept apart from everything else. It reached the people Allah sent and the message they carried.",
            "bn": "সা'দী রাসূলদের কথা আনেন। তাঁর ব্যাখ্যায়, সে ছিল তার রবের অস্বীকারকারী, রাসূলদের প্রতি জেদি বিরোধী, আর তাঁরা যে সত্য এনেছিলেন তা প্রত্যাখ্যানকারী। এখানে আল্লাহর উপর ঈমান না আনা আর সবকিছু থেকে আলাদা করে রাখা কোনো ব্যক্তিগত মত নয়। এ অস্বীকার গিয়ে ঠেকেছে আল্লাহর পাঠানো মানুষদের কাছে, আর তাঁদের আনা বাণীর কাছে।"
          },
          {
            "en": "Ibn Kathir puts it in terms of a debt: la yaqumu bi-haqqi Allahi 'alayhi min ta'atihi wa-'ibadatihi, he did not render the right Allah had over him, of obedience to Him and worship of Him. So the four sources stress oneness, oneness acted upon, the messengers and their truth, and obedience and worship. These are emphases, not rival readings; none disputes another, and none needs settling. Al-Baghawi, the remaining commentator consulted, gives only the verse's text here, without comment.",
            "bn": "ইবন কাসীর বিষয়টাকে দেখেন পাওনা হিসেবে। তাঁর ভাষায়, তার উপর আল্লাহর যে হক ছিল, তাঁর আনুগত্য আর তাঁর ইবাদত, সে তা আদায় করেনি। তাহলে চারটি সূত্রের জোর চার জায়গায়: একত্ব, আমলে পরিণত একত্ব, রাসূল ও তাঁদের আনা সত্য, আর আনুগত্য ও ইবাদত। এগুলো পরস্পরবিরোধী মত নয়, একই কথার ভিন্ন ভিন্ন দিক। কেউ কারও বিরোধিতা করেননি, মীমাংসারও কিছু নেই। বাকি যে তাফসীরটি দেখা হয়েছে, বাগাভীর, তাতে এখানে শুধু আয়াতের পাঠটুকু আছে, কোনো ব্যাখ্যা নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-'Azim, Joined to Allah",
          "bn": "আল্লাহর নামের পাশে আল-আযীম"
        },
        "p": [
          {
            "en": "The verse does not say only that he did not believe in Allah. It adds al-'azim, the Most Great. In the whole Qur'an, the words Allah al-'azim stand together only here. Elsewhere the attribute follows rabbika, your Lord, as in 56:74, 56:96 and 69:52, or stands beside al-'aliyy, the Most High, at the close of 2:255 and in 42:4. None of the tafsirs consulted for this verse comments on the attribute, so what follows is a reading of the text's own arrangement only.",
            "bn": "আয়াতটি শুধু এটুকু বলে থামে না যে সে আল্লাহর উপর ঈমান আনত না। সঙ্গে যোগ করে আল-আযীম, মহান। পুরো কুরআনে আল্লাহ আর আল-আযীম শব্দ দুটি পাশাপাশি এসেছে কেবল এখানেই। অন্য জায়গায় এ গুণবাচক নামটি আসে রাব্বিকা, তোমার রব, শব্দের পরে, যেমন ৫৬:৭৪, ৫৬:৯৬ ও ৬৯:৫২ আয়াতে। কোথাও আবার আসে আল-আলিয়্য, সর্বোচ্চ, নামের পাশে, ২:২৫৫ আয়াতের শেষে আর ৪২:৪ আয়াতে। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এ নাম নিয়ে কিছু বলেনি। তাই পরের কথাগুলো শুধু আয়াতের নিজস্ব বিন্যাস থেকে পড়া।"
          },
          {
            "en": "That arrangement is worth noticing. Al-Haqqah ends at 69:52 with fa-sabbih bi-smi rabbika al-'azim: so exalt the name of your Lord, the Most Great. The surah names this man's failure with al-'azim, and closes by commanding its hearer to exalt the name of the Lord with the same attribute. What he would not believe, the listener is told to glorify. The closing verse has its own place and is not developed here; it is enough to see that the surah's last word answers this one.",
            "bn": "বিন্যাসটা খেয়াল করার মতো। সূরা আল-হাক্কাহ শেষ হয় ৬৯:৫২ আয়াতে: ফাসাব্বিহ বিসমি রাব্বিকাল আযীম, অতএব তোমার মহান রবের নামের তাসবীহ করো। এই লোকের ব্যর্থতার কথা সূরাটি বলেছে আল-আযীম নাম দিয়ে। আবার শেষ করেছে শ্রোতাকে সেই একই গুণে রবের নামের পবিত্রতা ঘোষণার হুকুম দিয়ে। যাঁর উপর সে ঈমান আনেনি, শ্রোতাকে বলা হচ্ছে তাঁরই মহিমা গাইতে। শেষ আয়াতটির আলোচনা তার নিজের জায়গায়, এখানে নয়। এটুকু দেখাই যথেষ্ট যে সূরার শেষ কথাটি এ আয়াতের জবাব হয়ে আসে।"
          },
          {
            "en": "A second contrast lies nearer. Towards the end of his lament, in 69:28 and 69:29, the man spoke of what had been his: his wealth and his authority. The verse that gives the reason for his end names instead Allah, who is great without needing anything. No commentator consulted draws this contrast; it is only what a reader meets in moving from his words to the stated ground: two possessions he counted on, then the greatness he refused.",
            "bn": "আরেকটি বৈপরীত্য আছে আরও কাছেই। বিলাপের শেষ দিকে, ৬৯:২৮ ও ৬৯:২৯ আয়াতে, লোকটি বলেছিল তার নিজের জিনিসের কথা: তার ধন-সম্পদ আর তার ক্ষমতা। তার পরিণতির কারণ বলতে গিয়ে আয়াতটি নাম নেয় তাঁর, যিনি কোনো কিছুর মুখাপেক্ষী না হয়েই মহান। যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এ তুলনা টানেনি। পাঠক লোকটির নিজের কথা থেকে বর্ণিত কারণের দিকে এগোলে যা চোখে পড়ে, শুধু সেটুকুই এখানে তুলে ধরা হলো: যে দুটি জিনিসের উপর সে ভরসা করেছিল, আর যে মহত্ত্বকে সে অস্বীকার করেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Allah's Right, People's Right",
          "bn": "আল্লাহর হক, মানুষের হক"
        },
        "p": [
          {
            "en": "Ibn Kathir reads 69:33 together with 69:34 as a pair. The man did not render Allah's right of obedience and worship, and he did not benefit Allah's creation or give them their due. Then he states the rule behind the pair: fa-inna li-llahi 'ala al-'ibadi an yuwahhiduhu wa-la yushriku bihi shay'an: Allah has a right over His servants that they affirm His oneness and associate nothing with Him. Servants, in turn, have rights over each other.",
            "bn": "ইবন কাসীর ৬৯:৩৩ আর ৬৯:৩৪ একসঙ্গে, এক জোড়া হিসেবে পড়েন। লোকটি আনুগত্য ও ইবাদতে আল্লাহর হক আদায় করেনি। আল্লাহর সৃষ্টির কোনো উপকারও করেনি, তাদের পাওনাও দেয়নি। তারপর তিনি এ জোড়ার পেছনের নিয়মটা বলেন। বান্দাদের উপর আল্লাহর হক হলো, তারা তাঁর একত্ব মেনে নেবে আর তাঁর সঙ্গে কোনো কিছুকে শরিক করবে না। আর বান্দাদেরও একে অপরের উপর হক আছে।"
          },
          {
            "en": "He names that second right: haqq al-ihsan wa-al-mu'awanah 'ala al-birri wa-at-taqwa, the right to kindness and to help in righteousness and piety. The last phrase takes up the wording of 5:2, wa-ta'awanu 'ala al-birri wa-at-taqwa, help one another in righteousness and piety. Then comes his reason for the commands of the law: wa-li-hadha amara Allahu bi-iqami as-salati wa-ita'i az-zakah, for this reason Allah commanded the establishing of prayer and the giving of zakah, a pair joined in 2:43 among other verses.",
            "bn": "দ্বিতীয় হকটির নামও তিনি বলেন: সদাচরণের হক, আর নেকি ও তাকওয়ার কাজে সাহায্যের হক। শেষ কথাটিতে ৫:২ আয়াতের শব্দ ফিরে আসে: ওয়া তাআওয়ানূ আলাল বিররি ওয়াত তাকওয়া, নেকি ও তাকওয়ার কাজে তোমরা একে অপরকে সাহায্য করো। এরপর তিনি শরিয়তের হুকুমের কারণ দেখান। এ জন্যই আল্লাহ নামাজ কায়েম করার আর জাকাত দেওয়ার হুকুম দিয়েছেন। এ দুটি হুকুম একসঙ্গে এসেছে অনেক আয়াতে, ২:৪৩ তার একটি।"
          },
          {
            "en": "In this reading, prayer answers the first right and zakah the second, and 69:33 is the half of the pair that concerns Allah. The half about the poor is the next verse, which has its own entry. Al-Qurtubi, whose comment here turns mostly on the wording of 69:34, makes one point that belongs there: that the man was punished for neglecting the feeding and for bidding others to be miserly, as he was for disbelief. Both commentators name the failure of belief beside a failure towards people.",
            "bn": "এ পড়ায় নামাজ প্রথম হকের জবাব, জাকাত দ্বিতীয়টির। আর ৬৯:৩৩ সেই জোড়ার অর্ধেক, যা আল্লাহর হক নিয়ে। দরিদ্রদের নিয়ে বাকি অর্ধেক পরের আয়াত, তার আলোচনা আলাদা। এ আয়াতে কুরতুবীর মন্তব্যের প্রায় পুরোটাই ৬৯:৩৪-এর শব্দ নিয়ে। তাঁর একমাত্র মূল কথাটিও সেখানকার: কুফরির জন্য যেমন, তেমনি খাওয়ানো ছেড়ে দেওয়া আর কৃপণতার হুকুম দেওয়ার জন্যও লোকটির শাস্তি হয়েছে। দুই তাফসীরকারই ঈমানের ব্যর্থতার পাশে মানুষের প্রতি ব্যর্থতার কথা রাখেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Last Words on Two Duties",
          "bn": "শেষ কথায় দুই দায়িত্ব"
        },
        "p": [
          {
            "en": "Ibn Kathir closes his note with the last words of the Prophet ﷺ, without naming a collection: as-salah, wa-ma malakat aymanukum. The wording is in Sunan Ibn Majah (1625): \"It was narrated from Umm Salamah that the Messenger of Allah (ﷺ) used to say, during the illness that would be his last: \"The prayer, and those whom your hands possess.\" And he kept on saying it until his tongue could no longer utter any words.\" Ibn Majah gives it no grading of his own.",
            "bn": "ইবন কাসীর তাঁর আলোচনা শেষ করেন নবী ﷺ-এর শেষ কথাগুলো দিয়ে, কোনো হাদীসগ্রন্থের নাম না নিয়ে: আস-সালাহ, ওয়া মা মালাকাত আইমানুকুম। শব্দগুলো পাওয়া যায় সুনান ইবন মাজাহতে (১৬২৫)। উম্মে সালামা (রাঃ) থেকে বর্ণিত, যে অসুস্থতায় আল্লাহর রাসূল ﷺ ইন্তেকাল করেন, তাতে তিনি বলতেন: \"নামাজ, আর তোমাদের হাতে যারা আছে তারা।\" আর তিনি এ কথা বলতেই থাকলেন, যতক্ষণ না তাঁর জিহ্বা আর কোনো শব্দ উচ্চারণ করতে পারছিল (আমাদের অনুবাদ)। ইবন মাজাহ নিজে এর কোনো মান উল্লেখ করেননি।"
          },
          {
            "en": "This is a general instruction, not a report about this verse, and Ibn Kathir does not present it as one. He brings it to show the two rights side by side, just after naming prayer and zakah: the prayer, owed to Allah, and those one owns, whom his English abridgement glosses as slaves, owed their due by the people who hold them. Ibn Majah also records the same two words as the Prophet's ﷺ final charge from Anas (2697) and from 'Ali (2698).",
            "bn": "এটি একটি সাধারণ উপদেশ, এ আয়াত সম্পর্কে কোনো বর্ণনা নয়। ইবন কাসীরও একে সেভাবে আনেননি। নামাজ আর জাকাতের কথা বলার ঠিক পরেই তিনি এটি আনেন দুই হককে পাশাপাশি দেখাতে। নামাজ আল্লাহর পাওনা। আর মা মালাকাত আইমানুকুম, ইবন কাসীরের ইংরেজি সংক্ষেপ যাকে দাস বলে ব্যাখ্যা করেছে, তাদের পাওনা তাদের মালিকদের উপর। ইবন মাজাহ নবী ﷺ-এর শেষ উপদেশ হিসেবে এই দুটি কথাই আনাস (রাঃ) থেকেও বর্ণনা করেছেন (২৬৯৭), আলী (রাঃ) থেকেও (২৬৯৮)।"
          },
          {
            "en": "No hadith in the sources consulted is attached to 69:33 itself, and none of them gives an occasion of revelation for it. Ibn Kathir's abridgement does carry a hadith from Imam Ahmad, which at-Tirmidhi also records, saying that its chain is hasan sahih, but it concerns the chain of 69:32. This verse's context is its place in the passage: the stated reason for the commands before it, with its second half in 69:34.",
            "bn": "যে সূত্রগুলো দেখা হয়েছে, তার কোনোটিতেই ৬৯:৩৩-এর সঙ্গে সরাসরি যুক্ত কোনো হাদীস নেই। এ আয়াত নাজিলের কোনো উপলক্ষও কেউ উল্লেখ করেননি। ইবন কাসীরের সংক্ষেপে ইমাম আহমাদের একটি হাদীস আছে, যা তিরমিযীও বর্ণনা করেছেন, আর বলেছেন এর সনদ হাসান সহীহ। তবে সেটি ৬৯:৩২-এর শিকল নিয়ে। এ আয়াতের প্রেক্ষাপট তাই অনুচ্ছেদের ভেতরে তার নিজের জায়গা: আগের নির্দেশগুলোর ঘোষিত কারণ এটি, আর এর দ্বিতীয় অর্ধেক আসে ৬৯:৩৪ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Ground Named, Nobody Accused",
          "bn": "কারণ বলা হলো, অভিযুক্ত কেউ নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes a single man's grounds on that Day: the man of 69:25, who received his record in his left hand and whose sentence has already been given. It is not a verdict on anyone living, and it licenses nothing against any person or community. It gives no one the right to say of a neighbour, a relative, a rival or a people that they are the man of this verse, or that theirs is the belief he lacked.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি সেই দিনে একজন মানুষের পরিণতির কারণ বর্ণনা করে। তিনি ৬৯:২৫ আয়াতের সেই লোক, যার আমলনামা বাঁ হাতে দেওয়া হয়েছে আর যার ফয়সালা আগেই হয়ে গেছে। জীবিত কারও ব্যাপারে এটি কোনো রায় নয়। কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতিও এ আয়াত দেয় না। প্রতিবেশী, আত্মীয়, প্রতিদ্বন্দ্বী বা কোনো জাতি সম্পর্কে কেউ বলতে পারে না যে তারাই এ আয়াতের সেই লোক, কিংবা তাদের ঈমানেই সেই ঘাটতি।"
          },
          {
            "en": "The verb itself shows why. Kana looks back over a life that, for him, had already ended. For anyone still alive, the life has not ended, and nobody but Allah knows how it will. As-Sa'di's words, obstinacy towards the messengers and rejection of the truth they brought, describe a refusal held to the end; they are not a test for sorting the people around us. A reader who uses this verse to place someone else in the Fire has turned it the wrong way round.",
            "bn": "কেন, তা ক্রিয়াটিই বলে দেয়। কানা ফিরে তাকায় এমন এক জীবনের দিকে, যা তার জন্য শেষ হয়ে গেছে। যে এখনো বেঁচে আছে, তার জীবন শেষ হয়নি, আর কীভাবে শেষ হবে তা আল্লাহ ছাড়া কেউ জানে না। রাসূলদের প্রতি জেদ আর তাঁদের আনা সত্য প্রত্যাখ্যান, সা'দীর এই কথাগুলো শেষ পর্যন্ত ধরে রাখা এক অস্বীকারের বর্ণনা। আশপাশের মানুষকে ভাগ করার মাপকাঠি এগুলো নয়। কেউ যদি এ আয়াত দিয়ে অন্য কাউকে জাহান্নামে বসিয়ে দেয়, তবে সে আয়াতটিকে উল্টো দিকে ঘুরিয়ে পড়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Belief Seen in Prayer and Care",
          "bn": "নামাজে আর যত্নে ঈমানের ছাপ"
        },
        "p": [
          {
            "en": "What remains for the reader is a question about their own belief in Allah, the Most Great. The commentators gave belief more than one dimension. At-Tabari spoke of affirming His oneness; the Muyassar added acting on His guidance; Ibn Kathir described a right owed and paid in obedience and worship. A belief that stays at agreement and never reaches the prayer or the hand is thinner than any of their definitions.",
            "bn": "পাঠকের সামনে থাকে নিজের ঈমান নিয়ে একটি প্রশ্ন: মহান আল্লাহর উপর আমার ঈমান আসলে কেমন? তাফসীরকারেরা ঈমানের একাধিক দিক দেখিয়েছেন। তাবারী বলেছেন তাঁর একত্ব মেনে নেওয়ার কথা। মুয়াসসার যোগ করেছে তাঁর পথে আমল করা। ইবন কাসীর বলেছেন এমন এক হকের কথা, যা আদায় হয় আনুগত্য আর ইবাদতে। যে ঈমান শুধু মুখের সায়ে আটকে থাকে, নামাজ বা হাত পর্যন্ত পৌঁছায় না, তা তাঁদের যেকোনো সংজ্ঞার চেয়ে হালকা।"
          },
          {
            "en": "Ibn Kathir's pairing gives it a practical shape. Prayer is the daily form of Allah's right, and the servants' right, in his words, is kindness and help in righteousness. A reader can examine both this week: whether the prayers are kept on time and with attention, and whether the people who depend on them, in their household or their work, receive what is due to them. These are not tests to run on other people. They are the two places where a person's own belief can be seen.",
            "bn": "ইবন কাসীরের জোড়া একে বাস্তব চেহারা দেয়। নামাজ আল্লাহর হকের প্রতিদিনের রূপ। আর তাঁর ভাষায় বান্দাদের হক হলো সদাচরণ আর নেক কাজে সাহায্য। এ সপ্তাহেই দুটো জিনিস যাচাই করা যায়। নামাজগুলো কি সময়মতো, মন দিয়ে আদায় হচ্ছে? আর ঘরে বা কাজে যারা আমার উপর নির্ভর করে, তারা কি তাদের প্রাপ্য পাচ্ছে? এগুলো অন্যকে মাপার পরীক্ষা নয়। এ দুই জায়গাতেই নিজের ঈমান চোখে পড়ে।"
          },
          {
            "en": "The surah's last verse turns this one into an instruction. The man did not believe in Allah, al-'azim; the hearer is told in 69:52 to exalt the name of the Lord, al-'azim. Between the two verses lies the difference between a record that is closed and one still being written. The time to glorify the Most Great, and to let that glorifying reach the people around us through prayer kept and rights paid, is now.",
            "bn": "সূরার শেষ আয়াত এ আয়াতকে একটি হুকুমে পরিণত করে। লোকটি আল-আযীম আল্লাহর উপর ঈমান আনেনি। আর ৬৯:৫২ আয়াতে শ্রোতাকে বলা হয় আল-আযীম রবের নামের তাসবীহ করতে। এ দুই আয়াতের মাঝখানে আছে বন্ধ হয়ে যাওয়া এক আমলনামা আর এখনো লেখা হতে থাকা আরেক আমলনামার পার্থক্য। মহান আল্লাহর তাসবীহ করার, আর সেই তাসবীহকে নামাজ আদায় ও হক পূরণের মধ্য দিয়ে আশপাশের মানুষ পর্যন্ত পৌঁছে দেওয়ার সময় এখনই।"
          }
        ]
      }
    ]
  },
  "69:35": {
    "sections": [
      {
        "h": {
          "en": "Five Words After the Chain",
          "bn": "শিকলের পরে পাঁচ শব্দ"
        },
        "p": [
          {
            "en": "Fa-laysa lahu al-yawma hahuna hamim: so there is not for him here this Day any devoted friend. The verse is five words long in Arabic. It comes straight after 69:33 and 69:34, which say of the man being seized and chained: indeed, he did not believe in Allah, the Most Great, nor did he urge the feeding of the poor. Our verse opens with fa, so, and then names what he lacks. The commentators consulted for it spend their words on three things: which day is meant, which place, and who a hamim is.",
            "bn": "ফালাইসা লাহুল ইয়াওমা হাহুনা হামীম: কাজেই আজ এখানে তার কোনো অন্তরঙ্গ বন্ধু নেই। আরবীতে আয়াতটি মাত্র পাঁচ শব্দের। ঠিক আগে ৬৯:৩৩ ও ৬৯:৩৪ আয়াতে বলা হয়েছে, যে লোকটিকে ধরে শিকলে বাঁধা হচ্ছে সে মহান আল্লাহর উপর ঈমান আনত না, আর মিসকীনকে খাবার দিতে উৎসাহও দিত না। আমাদের আয়াত শুরু হয় ফা দিয়ে, যার অর্থ কাজেই। তারপর জানিয়ে দেয় তার কী নেই। এ আয়াতের যেসব তাফসীর আনা হয়েছে, সেগুলো তিনটি প্রশ্নেই কথা খরচ করে: কোন দিন, কোন জায়গা, আর হামীম কে।"
          },
          {
            "en": "How the verse connects to the two before it, the sources mostly leave unstated. Only the Muyassar points back in its own wording. It opens its gloss with fa-laysa li-hadha al-kafir, so there is not for this disbeliever, which reaches back to the man described in 69:33. Ma'arif al-Qur'an renders the opening as so, he has no friend here today, and reads 69:35 and 69:36 together. None of them argues a cause from 69:34 to this verse, and this article does not supply a cause on their behalf.",
            "bn": "আগের দুই আয়াতের সঙ্গে এ আয়াতের যোগসূত্র কী, তাফসীরগুলো সে কথা বেশির ভাগই খুলে বলে না। কেবল মুয়াসসার নিজের ভাষায় পেছনের দিকে ইঙ্গিত করে। তার ব্যাখ্যা শুরু হয় ফালাইসা লিহাযাল কাফির দিয়ে, অর্থাৎ এই কাফিরের জন্য নেই। এতে ৬৯:৩৩ আয়াতে বর্ণিত মানুষটির দিকেই ফিরে তাকানো হয়। মাআরিফুল কুরআন শুরুটা অনুবাদ করে এভাবে: কাজেই আজ এখানে তার কোনো বন্ধু নেই। সেখানে ৬৯:৩৫ ও ৬৯:৩৬ একসঙ্গে পড়া হয়েছে। ৬৯:৩৪ আয়াতই যে এ আয়াতের কারণ, এমন যুক্তি তাঁদের কেউ দেননি। তাঁদের হয়ে এ লেখাও কোনো কারণ জুড়ে দেবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Day, Which Place",
          "bn": "কোন দিন, কোন ঠিকানা"
        },
        "p": [
          {
            "en": "Al-yawma, this Day. At-Tabari identifies it at once: wa-dhalika yawm al-qiyama, and that is the Day of Resurrection. As-Sa'di gives the same gloss, and the Muyassar writes yawm al-qiyama into its paraphrase. Ma'arif al-Qur'an says the same in English: on the Day of Resurrection he will have no friend. The passage has been describing that Day since the Horn is blown in 69:13, and in 69:25 a man on it has just received his record in his left hand. Here the verse names it with a single word, al-yawm, today.",
            "bn": "আল-ইয়াওম, আজ। তাবারী সঙ্গে সঙ্গেই বলে দেন কোন দিন: ওয়া যালিকা ইয়াওমুল কিয়ামাহ, আর তা কিয়ামতের দিন। সা'দীর ব্যাখ্যাও একই, আর মুয়াসসার নিজের বর্ণনায় ইয়াওমুল কিয়ামাহ কথাটা বসিয়ে দেয়। মাআরিফুল কুরআনও ইংরেজিতে একই কথা বলে: কিয়ামতের দিন তার কোনো বন্ধু থাকবে না। ৬৯:১৩ আয়াতে শিঙায় ফুঁ দেওয়ার পর থেকেই এ অংশটি সেই দিনের বর্ণনা দিয়ে আসছে। ৬৯:২৫ আয়াতে সে দিনেরই এক মানুষ বাঁ হাতে আমলনামা পেয়েছে। এখানে আয়াতটি সেই দিনকে ডাকে এক শব্দে: আল-ইয়াওম, আজ।"
          },
          {
            "en": "Hahuna, here. At-Tabari glosses it apart from the day: ya'ni fi al-dar al-akhira, meaning in the abode of the Hereafter. In his reading the verse fixes both a time and a place, and the friend is missing in both. Ibn Kathir, who quotes 69:35 to 69:37 together, uses hahuna again in his own paraphrase but attaches it to the food of the next verse: wa-la ta'ama lahu hahuna illa min ghislin, and he has no food here except ghislin. Apart from al-Qurtubi's grammar, the other sources do not gloss hahuna on its own.",
            "bn": "হাহুনা, এখানে। তাবারী শব্দটির ব্যাখ্যা দেন দিনের ব্যাখ্যা থেকে আলাদা করে: ইয়া'নী ফিদ দারিল আখিরাহ, অর্থাৎ আখিরাতের ঘরে। তাঁর পাঠে আয়াতটি সময় ও স্থান দুটোই বেঁধে দেয়, আর দুই জায়গাতেই বন্ধু অনুপস্থিত। ইবন কাসীর ৬৯:৩৫ থেকে ৬৯:৩৭ পর্যন্ত একসঙ্গে উদ্ধৃত করেন। নিজের ব্যাখ্যায় তিনি হাহুনা শব্দটি আবার আনেন, তবে জুড়ে দেন পরের আয়াতের খাবারের সঙ্গে: ওয়ালা তাআমা লাহু হাহুনা ইল্লা মিন গিসলীন, এখানে গিসলীন ছাড়া তার কোনো খাবার নেই। কুরতুবীর ব্যাকরণগত আলোচনা বাদ দিলে বাকি তাফসীরগুলো হাহুনার আলাদা ব্যাখ্যা দেয় না।"
          },
          {
            "en": "Al-Qurtubi asks a grammarian's question: which word is the predicate of laysa? His answer is lahu, for him, and not hahuna. If hahuna were the predicate, he explains, the meaning would become there is no food here except ghislin, and that is not sound, li-anna thamma ta'aman ghayrahu, because there is other food there. Hahuna, he says, attaches to the verbal sense carried by lahu. His reasoning turns on the food of 69:36, left to that verse's entry. For this verse the conclusion is grammatical: the sentence rests on lahu, for him.",
            "bn": "কুরতুবী একজন ব্যাকরণবিদের প্রশ্ন তোলেন: লাইসার খবর, অর্থাৎ বিধেয় কোন শব্দ? তাঁর উত্তর লাহু, তার জন্য। হাহুনা নয়। তিনি বুঝিয়ে বলেন, হাহুনাকে বিধেয় ধরলে অর্থ দাঁড়ায়: এখানে গিসলীন ছাড়া কোনো খাবার নেই। আর তা ঠিক নয়, লিআন্না সাম্মা তাআমান গাইরাহু, কারণ সেখানে অন্য খাবারও আছে। তাঁর মতে হাহুনা জুড়ে আছে লাহু শব্দে লুকানো ক্রিয়ার অর্থের সঙ্গে। তাঁর যুক্তির ভিত্তি ৬৯:৩৬ আয়াতে বলা খাবার, তাই বিস্তারিত আলোচনা ওই আয়াতের জন্য তোলা রইল। এ আয়াতের বেলায় তাঁর সিদ্ধান্ত ব্যাকরণেরই: বাক্যের ভর লাহুর উপর, তার জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Kin Who Would Step In",
          "bn": "যে আত্মীয় এগিয়ে আসত"
        },
        "p": [
          {
            "en": "Hamim, at-Tabari says, ya'ni qaribun yadfa'u 'anhu wa-yughithuhu mimma huwa fihi min al-bala': a relative who would defend him and come to his rescue from the affliction he is in. He then quotes Ibn Zayd, through Yunus and Ibn Wahb, with the plainest gloss of all: al-qarib fi kalam al-'arab, the relative, in the speech of the Arabs. On this account the word is first a word of kinship: what the verse withholds is a relative who steps in when his kin is in trouble.",
            "bn": "তাবারী বলেন, হামীম মানে কারীবুন ইয়াদফাউ আনহু ওয়া ইউগীসুহু মিম্মা হুয়া ফীহি মিনাল বালা: এমন আত্মীয়, যে তার পক্ষ থেকে প্রতিরোধ করত, আর যে বিপদে সে পড়েছে তা থেকে উদ্ধার করত। তারপর তিনি ইউনুস ও ইবন ওয়াহবের সূত্রে ইবন যায়দের সবচেয়ে সাদামাটা ব্যাখ্যাটি আনেন: আল-কারীব ফী কালামিল আরব, আরবদের ভাষায় হামীম মানে আত্মীয়। এ হিসাবে শব্দটি আগে আত্মীয়তার শব্দ। তাবারীর পাঠে আয়াতটি যা কেড়ে নেয় তা এমনই এক আত্মীয়, আপনজন বিপদে পড়লে যে এগিয়ে আসে।"
          },
          {
            "en": "Most of the others agree on qarib and differ only in what the relative would do. The Muyassar: qaribun yadfa'u 'anhu al-'adhab, a relative to push the punishment away from him. Al-Baghawi: qaribun yanfa'uhu wa-yashfa'u lahu, a relative who would benefit him and intercede for him. Al-Qurtubi: qaribun yariqqu lahu wa-yadfa'u 'anhu, a relative who would feel tender towards him and defend him. Each gloss pairs the bond with an act. None of them treats the relative as mere company; in every case he is someone who would do something for the man.",
            "bn": "বাকিদের বেশির ভাগও কারীব অর্থাৎ আত্মীয়ের কথাই বলেন। পার্থক্য শুধু এ নিয়ে যে সেই আত্মীয় কী করত। মুয়াসসার বলে: কারীবুন ইয়াদফাউ আনহুল আযাব, এমন আত্মীয় যে তার উপর থেকে আযাব সরিয়ে দিত। বাগাভী বলেন: কারীবুন ইয়ানফাউহু ওয়া ইয়াশফাউ লাহু, এমন আত্মীয় যে তার উপকার করত, তার জন্য সুপারিশ করত। কুরতুবী বলেন: কারীবুন ইয়ারিক্কু লাহু ওয়া ইয়াদফাউ আনহু, এমন আত্মীয় যার মন তার জন্য নরম হতো, যে তাকে রক্ষা করত। প্রতিটি ব্যাখ্যায় সম্পর্কের সঙ্গে একটা কাজ জোড়া। কেউই আত্মীয়কে নিছক সঙ্গী ভাবেন না। সব ক্ষেত্রেই সে এমন কেউ, যে লোকটির জন্য কিছু করত।"
          },
          {
            "en": "Ibn Kathir frames the whole verse as a rescue that does not come: laysa lahu al-yawma man yunqidhuhu min 'adhab Allah, there is nobody for him today to save him from the punishment of Allah. He then names two kinds of person who might have done it: la hamim, wa-huwa al-qarib, wa-la shafi'un yuta', no hamim, and that is the relative, and no intercessor who is obeyed. The second phrase is not in 69:35. It is the wording of 40:18, which as-Sa'di quotes in full, as the section after next shows.",
            "bn": "ইবন কাসীর পুরো আয়াতটিকে দেখেন এমন এক উদ্ধার হিসেবে, যা আর আসে না: লাইসা লাহুল ইয়াওমা মান ইউনকিযুহু মিন আযাবিল্লাহ, আজ তার এমন কেউ নেই যে তাকে আল্লাহর আযাব থেকে বাঁচাবে। তারপর তিনি দুই ধরনের মানুষের নাম করেন, যারা হয়তো তা পারত: লা হামীম, ওয়া হুয়াল কারীব, ওয়ালা শাফীউন ইউতা'। কোনো হামীম নেই, আর হামীম মানে আত্মীয়। এমন কোনো সুপারিশকারীও নেই যার কথা মানা হয়। দ্বিতীয় অংশটি ৬৯:৩৫ আয়াতে নেই। এটি ৪০:১৮ আয়াতের ভাষা। সা'দী আয়াতটি পুরোটা উদ্ধৃত করেছেন, যা দুই অংশ পরে আসছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Heart That Burns for Him",
          "bn": "যার মন তার জন্য পোড়ে"
        },
        "p": [
          {
            "en": "Al-Qurtubi adds where the word comes from. Wa-huwa ma'khudhun min al-hamim wa-huwa al-ma' al-harr: it is taken from hamim, meaning hot water. Then he draws the picture: ka-annahu as-sadiq alladhi yariqqu wa-yahtariqu qalbuhu lahu, as though he were the friend whose heart grows tender and burns for him. On this account the word carries heat inside it. A hamim, in al-Qurtubi's explanation, is not only someone near in lineage but someone whose heart burns on the other person's behalf.",
            "bn": "শব্দটি কোথা থেকে এসেছে, কুরতুবী সে কথাও জানান। ওয়া হুয়া মা'খূযুন মিনাল হামীম, ওয়া হুয়াল মাউল হার: শব্দটি নেওয়া হয়েছে হামীম থেকে, যার অর্থ গরম পানি। তারপর তিনি ছবিটা আঁকেন: কাআন্নাহুস সাদীকুল্লাযী ইয়ারিক্কু ওয়া ইয়াহতারিকু কালবুহু লাহু। যেন সে এমন বন্ধু, যার মন তার জন্য নরম হয়ে আসে, পুড়তে থাকে। এ ব্যাখ্যায় শব্দটির ভেতরেই উত্তাপ লুকিয়ে আছে। কুরতুবীর কথায় হামীম শুধু বংশের দিক থেকে কাছের মানুষ নয়। হামীম সে, যার মন অন্যের জন্য জ্বলে।"
          },
          {
            "en": "Here the sources begin to divide, and the difference is worth keeping as it stands. Ma'arif al-Qur'an defines hamim as 'a sincere or bosom friend', with no mention of kinship, and says he will have no friend that will support him or save him from punishment. As-Sa'di keeps both: qaribun aw sadiqun, a relative or a friend. At-Tabari with Ibn Zayd, the Muyassar, al-Baghawi and Ibn Kathir give relative alone. Al-Qurtubi gives relative as the meaning in this verse, and friend only in his account of where the word comes from.",
            "bn": "এখান থেকে তাফসীরগুলোর পথ আলাদা হতে শুরু করে। পার্থক্যটা যেমন আছে তেমনই রাখা দরকার। মাআরিফুল কুরআন হামীমের সংজ্ঞা দেয় 'আন্তরিক বা প্রাণের বন্ধু', আত্মীয়তার কোনো উল্লেখ নেই। সেখানে বলা হয়েছে, তার এমন কোনো বন্ধু থাকবে না যে তাকে সাহায্য করবে বা আযাব থেকে বাঁচাবে। সা'দী দুটোই রাখেন: কারীবুন আও সাদীকুন, আত্মীয় অথবা বন্ধু। তাবারী (ইবন যায়দের বর্ণনাসহ), মুয়াসসার, বাগাভী ও ইবন কাসীর শুধু আত্মীয় অর্থটাই দেন। কুরতুবী এ আয়াতে অর্থ ধরেন আত্মীয়। বন্ধুর কথা আনেন কেবল শব্দের উৎস বোঝাতে গিয়ে।"
          },
          {
            "en": "None of these sources argues against another. Whether the hamim is a cousin or a companion, the verse says there is none for this man, and every gloss agrees on what such a person would have been for: to defend, to rescue, to feel for him or to intercede. The English and Bengali translations used here lean to the friendship side; the commentators' relative is a reminder that family is meant just as much.",
            "bn": "এসব তাফসীরের কোনোটিই অন্যটির বিরুদ্ধে যুক্তি দেয় না। হামীম চাচাতো ভাই হোক বা সঙ্গী, আয়াত বলছে এ লোকটির জন্য তেমন কেউ নেই। আর এমন মানুষ কী কাজে আসত, তা নিয়ে সব ব্যাখ্যা একমত: রক্ষা করা, উদ্ধার করা, তার জন্য ব্যথিত হওয়া, কিংবা সুপারিশ করা। এখানে ব্যবহৃত ইংরেজি ও বাংলা দুই অনুবাদই বন্ধুত্বের দিকে ঝুঁকেছে। তাফসীরকারদের আত্মীয় শব্দটি মনে করিয়ে দেয়, পরিবারের কথাও এখানে সমানভাবে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Intercessor No One Heeds",
          "bn": "যার সুপারিশ কেউ শোনে না"
        },
        "p": [
          {
            "en": "As-Sa'di reads the word through intercession. His hamim is the person who yashfa'u lahu li-yanjuwa min 'adhab Allah aw yafuza bi-thawab Allah: who would intercede for him so that he might be saved from Allah's punishment or win Allah's reward. Then he quotes two verses with no comment and no numbers; the numbers here are this article's. The first is 34:23: and intercession does not benefit with Him except for one whom He permits. The second is 40:18: for the wrongdoers there will be no devoted friend and no intercessor who is obeyed. The second uses the very word, min hamimin.",
            "bn": "সা'দী শব্দটিকে পড়েন সুপারিশের দিক থেকে। তাঁর মতে হামীম সে, যে ইয়াশফাউ লাহু লিইয়ানজুওয়া মিন আযাবিল্লাহি আও ইয়াফূযা বিসাওয়াবিল্লাহ। অর্থাৎ যে তার জন্য সুপারিশ করত, যাতে সে আল্লাহর আযাব থেকে বাঁচে, কিংবা আল্লাহর প্রতিদান লাভ করে। তারপর তিনি কোনো মন্তব্য ও নম্বর ছাড়া দুটি আয়াত উদ্ধৃত করেন; নম্বর দুটি এই লেখার নিজের। প্রথমটি ৩৪:২৩: তাঁর কাছে সুপারিশ কোনো কাজে আসে না, তবে তিনি যাকে অনুমতি দেন, এমন একজনের কথা আলাদা। দ্বিতীয়টি ৪০:১৮: জালিমদের জন্য কোনো অন্তরঙ্গ বন্ধু থাকবে না, এমন কোনো সুপারিশকারীও না যার কথা মানা হয়। দ্বিতীয় আয়াতে ঠিক এই শব্দটিই আছে: মিন হামীম।"
          },
          {
            "en": "Set beside our verse, the two quotations do different work. 40:18 repeats the denial in the same vocabulary and adds the intercessor beside it, which is also the pairing Ibn Kathir makes in his paraphrase. 34:23 states the rule behind the denial: intercession with Allah depends on His permission. As-Sa'di leaves the connection there, and so does this article. Neither verse is taken further than he takes it, and no claim is made here about who is or is not permitted.",
            "bn": "আমাদের আয়াতের পাশে রাখলে দুটি উদ্ধৃতি দুই রকম কাজ করে। ৪০:১৮ একই শব্দে অস্বীকারটা আবার বলে, সঙ্গে সুপারিশকারীর কথাও জুড়ে দেয়। ইবন কাসীরও নিজের ব্যাখ্যায় এই জোড়াটাই এনেছেন। ৩৪:২৩ বলে দেয় এর পেছনের নিয়ম: আল্লাহর কাছে সুপারিশ চলে কেবল তাঁর অনুমতিতে। সা'দী যোগসূত্রটা এখানেই থামিয়ে রাখেন, এ লেখাও তাই করবে। তিনি যতটুকু নিয়ে গেছেন, কোনো আয়াতকেই তার বেশি টানা হবে না। কে অনুমতি পাবে আর কে পাবে না, সে বিষয়ে এখানে কোনো দাবি করা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Hot Water, a Lone Reading",
          "bn": "গরম পানির এক বিরল পাঠ"
        },
        "p": [
          {
            "en": "Al-Qurtubi records one more reading, under qila, it is said, and it changes the word itself. In the speech, on this view, there is taqdim wa-ta'khir, words placed out of their natural order, and the meaning is: fa-laysa lahu al-yawma hahuna hamimun illa min ghislin, there is not for him here this Day any hamim except from ghislin. Then, he adds, the hamim would be al-ma' al-harr, the hot water. On that reading the verse speaks not of a friend at all, but of hot water, with the exception falling on ghislin.",
            "bn": "কুরতুবী আরও একটি পাঠ উল্লেখ করেন। সেটি তিনি আনেন কীলা, অর্থাৎ 'বলা হয়েছে' বলে, আর এতে শব্দটির অর্থই বদলে যায়। এ মত অনুযায়ী বাক্যে তাকদীম ওয়া তা'খীর আছে, মানে শব্দগুলো স্বাভাবিক ক্রম ছেড়ে আগে-পিছে বসেছে। তখন অর্থ দাঁড়ায়: ফালাইসা লাহুল ইয়াওমা হাহুনা হামীমুন ইল্লা মিন গিসলীন, আজ এখানে তার জন্য গিসলীন থেকে আসা ছাড়া কোনো হামীম নেই। তিনি যোগ করেন, তখন হামীম হবে আল-মাউল হার, গরম পানি। এ পাঠে আয়াতটি বন্ধুর কথা বলেই না, বলে গরম পানির কথা। আর ব্যতিক্রমটা পড়ে গিসলীনের উপর।"
          },
          {
            "en": "Al-Qurtubi gives this reading without a name and without endorsing it, after he has already said wa-l-hamimu hahuna al-qarib, the hamim here is the relative. None of the other sources consulted mentions it. It is reported here as a reading he records, not as the meaning the commentators settle on. It does show how closely this verse is bound to the next: friendlessness first, then food. What ghislin is, which the sources explain at length, belongs to 69:36 and is left to its entry.",
            "bn": "কুরতুবী এ পাঠটি আনেন কারও নাম ছাড়া, সমর্থনও করেন না। তার আগেই তিনি বলে রেখেছেন: ওয়াল হামীমু হাহুনাল কারীব, এখানে হামীম মানে আত্মীয়। আনা অন্য কোনো তাফসীরে এ পাঠের উল্লেখ নেই। তাই এখানে এটি কুরতুবীর উল্লেখ করা একটি পাঠ মাত্র, তাফসীরকারদের স্থির করা অর্থ নয়। তবে এ থেকে বোঝা যায়, এ আয়াত পরের আয়াতের সঙ্গে কত ঘনিষ্ঠভাবে বাঁধা: আগে বন্ধুহীনতা, তারপর খাবার। গিসলীন আসলে কী, তাফসীরগুলো তা বিস্তারিত বলেছে। সে আলোচনা ৬৯:৩৬ আয়াতের, তাই সেখানেই তোলা রইল।"
          },
          {
            "en": "No hadith is attached to this verse in the tafsirs consulted for it. The reports Ibn Kathir carries in this passage, from Ibn Abbas through several chains and from Qatada, ar-Rabi' and ad-Dahhak, all concern ghislin, so they belong to the next verse and are not reported here. Nor does any of these sources give an occasion of revelation for 69:35. For five words, what they give is enough: the Day, the place, and the hamim explained.",
            "bn": "এ আয়াতের যেসব তাফসীর আনা হয়েছে, তার কোনোটিতে আয়াতের সঙ্গে কোনো হাদিস যুক্ত নেই। এ অংশে ইবন কাসীর ইবন আব্বাস (রাঃ) থেকে কয়েকটি সূত্রে, আর কাতাদা, রাবী ও দাহহাক থেকে যেসব বর্ণনা এনেছেন, সবই গিসলীন নিয়ে। সেগুলো তাই পরের আয়াতের বিষয়, এখানে আনা হয়নি। ৬৯:৩৫ আয়াতের কোনো শানে নুযূলও এসব তাফসীরে নেই। পাঁচ শব্দের জন্য তারা যা দিয়েছে তা-ই যথেষ্ট: দিনের নাম, জায়গার নাম, আর হামীমের ব্যাখ্যা।"
          }
        ]
      },
      {
        "h": {
          "en": "Description, Not a Verdict",
          "bn": "বর্ণনা, রায় নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks only of what it names: a man on the Day of Resurrection, already seized and chained in 69:30 to 69:32, who has no hamim there. It licenses nothing against any living person or any community. It does not let anyone say of a neighbour, a relative or a people that they will be friendless in the Hereafter, and this article says it of nobody. The Muyassar's hadha al-kafir and the wrongdoers of 40:18 name a condition of that Day, not a label to fasten on anyone now.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: কিয়ামতের দিনের এক মানুষ, ৬৯:৩০ থেকে ৬৯:৩২ আয়াতে যাকে ধরে শিকলে বাঁধা হয়েছে, সেখানে তার কোনো হামীম নেই। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। প্রতিবেশী, আত্মীয় বা কোনো জাতি সম্পর্কে আখিরাতে তারা বন্ধুহীন থাকবে, এমন কথা বলার সুযোগ এ আয়াত কাউকে দেয় না। এ লেখাও কারও সম্পর্কে তা বলে না। মুয়াসসারের হাযাল কাফির আর ৪০:১৮ আয়াতের জালিমরা সেই দিনের এক অবস্থার নাম। আজ কারও গায়ে লাগিয়ে দেওয়ার মতো তকমা নয়।"
          },
          {
            "en": "Nor does the verse teach that kinship and friendship are worthless. The commentators define the hamim by what a relative or friend does: defending, rescuing, feeling tender, interceding. Those are the ordinary works of family and friendship, and the glosses take them seriously. Their point, as they read the verse, is that on that Day and in that place none of it reaches this man. What a reader takes from that is a question about their own reliance and their own record, not a judgement on anyone else's.",
            "bn": "আত্মীয়তা বা বন্ধুত্ব মূল্যহীন, এমন শিক্ষাও আয়াতটি দেয় না। তাফসীরকারেরা হামীমকে চিনিয়েছেন আত্মীয় বা বন্ধুর কাজ দিয়ে: রক্ষা করা, উদ্ধার করা, মন নরম হওয়া, সুপারিশ করা। পরিবার আর বন্ধুত্বের এগুলোই স্বাভাবিক কাজ, আর ব্যাখ্যাগুলো এগুলোকে গুরুত্ব দিয়েই দেখে। তাঁদের পাঠে আয়াতের কথা হলো, সেই দিনে, সেই জায়গায়, এর কিছুই এ মানুষটির কাছে পৌঁছায় না। পাঠক এ থেকে যা নেবেন, তা নিজের ভরসা আর নিজের আমলনামা নিয়ে এক প্রশ্ন। অন্য কারও সম্পর্কে রায় নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Warmth Offered While It Counts",
          "bn": "দরদ দেখানোর সময় এখনই"
        },
        "p": [
          {
            "en": "Al-Qurtubi's picture of a hamim, the friend whose heart grows tender and burns for another, describes something every reader recognises. Most people have someone like that, and are someone like that to somebody. The verse does not belittle those ties. It shows a Day on which, for this man, they bring nothing, and as-Sa'di's quotation of 34:23 gives the rule that holds for everyone: intercession with Allah benefits only those He permits. The ties of this world are real, but the reliance belongs to Allah.",
            "bn": "কুরতুবী হামীমের যে ছবি আঁকেন, যার মন অন্যের জন্য নরম হয়ে পুড়তে থাকে, তা প্রত্যেক পাঠকের চেনা। বেশির ভাগ মানুষের জীবনে এমন কেউ আছে, আর বেশির ভাগ মানুষ নিজেও কারও কাছে এমন। আয়াতটি এসব সম্পর্ককে তুচ্ছ করে না। শুধু এমন এক দিনের ছবি দেখায়, যেদিন এ মানুষটির কোনো কাজেই এগুলো আসে না। আর সা'দীর উদ্ধৃত ৩৪:২৩ আয়াত সবার জন্য খাটে এমন নিয়মটি জানিয়ে দেয়: আল্লাহর কাছে সুপারিশ কাজে আসে কেবল তার জন্য, যাকে তিনি অনুমতি দেন। দুনিয়ার সম্পর্ক সত্য, কিন্তু ভরসার জায়গা আল্লাহ।"
          },
          {
            "en": "That leaves two things a reader can do while the days are still open. The first is to place hope where 34:23 places the permission, with Allah, and not in the people expected to stand up later. The second is to be, now, the kind of person the glosses describe: someone whose heart is warm towards another's hardship and who acts on it. The surah has just named feeding the poor in 69:34. Doing it, and urging others to it, is something nobody has to wait for that Day to begin.",
            "bn": "তাই সময় থাকতে থাকতে পাঠক দুটি কাজ করতে পারেন। প্রথমত, আশা রাখুন সেখানেই, যেখানে ৩৪:২৩ অনুমতির ভার রেখেছে, অর্থাৎ আল্লাহর কাছে। যাদের ভাবছেন পরে আপনার পক্ষে দাঁড়াবে, তাদের উপর নয়। দ্বিতীয়ত, এখনই হয়ে উঠুন সেই মানুষ, ব্যাখ্যাগুলো যার বর্ণনা দেয়: অন্যের কষ্টে যার মন গলে, আর যে সে অনুযায়ী কাজও করে। ঠিক আগের আয়াত ৬৯:৩৪ মিসকীনকে খাওয়ানোর কথা বলেছে। নিজে খাওয়ানো আর অন্যকে উৎসাহ দেওয়া, এ কাজ শুরু করতে সেই দিনের অপেক্ষা করতে হয় না।"
          }
        ]
      }
    ]
  },
  "69:37": {
    "sections": [
      {
        "h": {
          "en": "The Last Line of His Story",
          "bn": "তার কাহিনির শেষ বাক্য"
        },
        "p": [
          {
            "en": "La ya'kuluhu illa al-khati'un: none will eat it except the sinners. The verse is four words long in Arabic, and it is the last line spoken about the man who is given his book in his left hand in 69:25. At 69:38 the surah turns to an oath by what you see and what you do not see. So this short sentence closes the scene: his lament, the command to seize him, the two reasons given in 69:33 and 69:34, and the two things he lacks in 69:35 and 69:36, a devoted friend and any food but ghislin.",
            "bn": "লা ইয়া'কুলুহূ ইল্লাল খাতিঊন: অপরাধীরা ছাড়া কেউ তা খায় না। আরবিতে আয়াতটি মাত্র চারটি শব্দের। ৬৯:২৫ আয়াতে যার আমলনামা বাম হাতে দেওয়া হয়, তার সম্পর্কে এটাই শেষ কথা। ৬৯:৩৮ আয়াতে সূরা অন্য প্রসঙ্গে চলে যায়, শুরু হয় যা দেখা যায় আর যা দেখা যায় না তার কসম দিয়ে। কাজেই এ ছোট্ট বাক্যেই দৃশ্যটা শেষ হয়। আগে এসেছে তার আক্ষেপ, তাকে পাকড়াও করার হুকুম, ৬৯:৩৩ ও ৬৯:৩৪ আয়াতে বলা দুটি কারণ। তারপর ৬৯:৩৫ ও ৬৯:৩৬ আয়াতে দুটি জিনিসের অভাব: দরদি কোনো বন্ধু নেই, আর গিসলীন ছাড়া কোনো খাবার নেই।"
          },
          {
            "en": "The pronoun in ya'kuluhu, eats it, reaches back one verse. At-Tabari spells the referent out in his paraphrase: la ya'kul at-ta'am alladhi min ghislin illa al-khati'un, none eats the food that is from ghislin except the khati'un. The sentence is built as a negation followed by an exception, la and then illa, so it does two things at once. It names the eaters of this food, and it says that no one else eats it. Ibn Kathir does not treat the verse on its own; he quotes 69:35 to 69:37 as one passage and explains them together.",
            "bn": "ইয়া'কুলুহূ, অর্থাৎ 'তা খায়', এর 'তা' সর্বনামটি একটি আয়াত পেছনে ফিরে যায়। তাবারী তাঁর ব্যাখ্যায় কথাটা খুলে বলেন: গিসলীন থেকে যে খাবার, খাতিঊন ছাড়া কেউ তা খায় না। বাক্যের গড়ন হলো প্রথমে 'লা' দিয়ে না-বাচক কথা, তারপর 'ইল্লা' দিয়ে ব্যতিক্রম। ফলে এক বাক্যে দুটি কাজ হয়ে যায়। এ খাবার কারা খায়, তা বলা হয়, আর এটাও বলা হয় যে আর কেউ খায় না। ইবন কাসীর আয়াতটি আলাদা করে ব্যাখ্যা করেননি। তিনি ৬৯:৩৫ থেকে ৬৯:৩৭ পর্যন্ত একসঙ্গে উদ্ধৃত করে একসঙ্গেই ব্যাখ্যা দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Washings, a Tree, or Unknown",
          "bn": "ক্ষতের পানি, গাছ, নাকি অজানা"
        },
        "p": [
          {
            "en": "What is ghislin? Ibn Kathir, in that combined passage, gathers several answers without choosing among them. Qatada: it is sharr ta'am ahl an-nar, the worst food of the people of the Fire. Ar-Rabi' and ad-Dahhak: shajaratun fi jahannam, a tree in Hell. Then come reports from Ibn Abbas. Through 'Ikrima he says it is the blood and water that flow from their flesh. Through 'Ali ibn Abi Talha he says it is sadid ahl an-nar, the pus of the people of the Fire.",
            "bn": "গিসলীন কী? ওই সম্মিলিত ব্যাখ্যায় ইবন কাসীর কয়েকটি জবাব পাশাপাশি রাখেন, কোনোটিকে বেছে নেন না। কাতাদা বলেন, এটা জাহান্নামবাসীদের সবচেয়ে নিকৃষ্ট খাবার। রবী' ও দাহহাক বলেন, জাহান্নামের একটি গাছ। এরপর আসে ইবন আব্বাস (রাঃ)-এর কয়েকটি বর্ণনা। ইকরিমার সূত্রে তিনি বলেন, তাদের গোশত থেকে যে রক্ত আর পানি গড়িয়ে পড়ে, সেটাই গিসলীন। আলী ইবন আবী তালহার সূত্রে বলেন, জাহান্নামবাসীদের পুঁজ।"
          },
          {
            "en": "The remaining report is the most striking. Ibn Kathir quotes it from Ibn Abi Hatim, with its chain through Mujahid: ma adri ma al-ghislin, wa-lakinni azunnuhu az-zaqqum, I do not know what ghislin is, but I think it is zaqqum. At-Tabari, commenting on 69:36, records a similar caution from Ibn Zayd: al-ghislin wa-z-zaqqum la ya'lamu ahadun ma huwa, no one knows what ghislin and zaqqum are. These two remarks sit beside the definitions without cancelling them. They mark the edge of what the words can show us.",
            "bn": "বাকি বর্ণনাটি সবচেয়ে চমকপ্রদ। ইবন কাসীর এটি ইবন আবী হাতিম থেকে মুজাহিদের সূত্রসহ উদ্ধৃত করেন। ইবন আব্বাস (রাঃ) বলেছেন: গিসলীন কী, আমি জানি না, তবে আমার ধারণা এটা যাক্কুম। ৬৯:৩৬ আয়াতের ব্যাখ্যায় তাবারীও ইবন যায়দ থেকে একই রকম সংযত কথা এনেছেন: গিসলীন আর যাক্কুম কী জিনিস, কেউ জানে না। এ দুটি কথা সংজ্ঞাগুলোকে বাতিল করে না, পাশে বসে থাকে। শব্দ দিয়ে আমরা কতদূর দেখতে পারি, তার সীমাটা এরা চিনিয়ে দেয়।"
          },
          {
            "en": "The other glosses lean towards the wounds. At-Tabari, on 69:36, says it is what flows from the pus of the people of the Fire, and quotes a Basran grammarian: every wound you wash, and something comes out of it, is ghislin, on the pattern fi'lin from ghasl, washing. Ma'arif al-Qur'an describes the water with which the pus and blood of their wounds are washed. The Muyassar and as-Sa'di both say sadid ahl an-nar. As-Sa'di adds that it is extremely hot and foul-smelling, and, in his note on our verse, ugly and bitter in taste.",
            "bn": "বাকি ব্যাখ্যাগুলো ক্ষতের দিকেই ঝুঁকেছে। ৬৯:৩৬ আয়াতে তাবারী বলেন, জাহান্নামবাসীদের পুঁজ থেকে যা গড়িয়ে পড়ে, তা-ই গিসলীন। সঙ্গে তিনি বসরার এক ভাষাবিদের কথা আনেন: যে ক্ষত ধোয়ার পর তা থেকে কিছু বের হয়, সেটাই গিসলীন। শব্দটি গাসল, অর্থাৎ ধোয়া থেকে 'ফি'লীন' ওজনে গঠিত। মাআরিফুল কুরআন বলে, এটা সেই পানি যা দিয়ে তাদের ক্ষতের পুঁজ ও রক্ত ধোয়া হয়। মুয়াসসার ও সা'দী দুজনেই বলেন জাহান্নামবাসীদের পুঁজ। সা'দী আরও বলেন, তা চরম গরম আর দুর্গন্ধময়। আমাদের আয়াতের ব্যাখ্যায় তিনি যোগ করেন, এর স্বাদ বিশ্রী ও তেতো।"
          }
        ]
      },
      {
        "h": {
          "en": "Food That Is Not Food",
          "bn": "খাবার, অথচ খাবার নয়"
        },
        "p": [
          {
            "en": "A reader may ask how this fits other verses. 69:36 says there is no food for him except from ghislin, yet the Qur'an elsewhere speaks of the people of the Fire eating zaqqum. Ma'arif al-Qur'an raises exactly this question. Its answer is that the words nor any food mean no delectable food. The statement does not deny things like ghislin, which are distasteful and repellent, and therefore, it says, it does not contradict the other verse, which states that the people of Hell will eat zaqqum.",
            "bn": "পাঠকের মনে প্রশ্ন জাগতে পারে, অন্য আয়াতের সঙ্গে এর মিল কোথায়। ৬৯:৩৬ বলছে, গিসলীন ছাড়া তার কোনো খাবার নেই। অথচ কুরআনের অন্য জায়গায় আছে, জাহান্নামবাসীরা যাক্কুম খাবে। মাআরিফুল কুরআন ঠিক এ প্রশ্নটাই তোলে। তার জবাব হলো, 'কোনো খাবার নেই' মানে কোনো সুস্বাদু খাবার নেই। গিসলীনের মতো ঘৃণ্য, অরুচিকর জিনিস এ কথার বাইরে নয়। তাই যে আয়াতে যাক্কুম খাওয়ার কথা আছে, তার সঙ্গে এর কোনো বিরোধ নেই।"
          },
          {
            "en": "The early reports approach the same point from another side. Ibn Abbas, in the report through Mujahid, thought that ghislin might be zaqqum itself, and ar-Rabi' and ad-Dahhak called it a tree in Hell. Ibn Zayd put the two names side by side as things no one knows. None of the sources consulted finds a real contradiction here. Those that do define the food speak of filth, heat, stench or bitterness, the opposite of what food is for. Our verse then names who eats it.",
            "bn": "প্রাচীন বর্ণনাগুলো একই কথায় পৌঁছায় অন্য পথ ধরে। মুজাহিদের সূত্রে ইবন আব্বাস (রাঃ) ধারণা করেছিলেন, গিসলীন হয়তো যাক্কুমই। রবী' ও দাহহাক একে জাহান্নামের গাছ বলেছেন। ইবন যায়দ দুটি নাম একসঙ্গে উচ্চারণ করে বলেছেন, এগুলো কী, কেউ জানে না। যেসব সূত্র দেখা হয়েছে, তার কোনোটিই এখানে সত্যিকারের কোনো বিরোধ দেখে না। যাঁরা এ খাবারের সংজ্ঞা দিয়েছেন, তাঁরা একে বলেছেন নোংরা, গরম, দুর্গন্ধময় বা তেতো। খাবার যে কাজের জন্য, এ ঠিক তার উল্টো। আমাদের আয়াত এরপর বলে দেয়, কারা তা খাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who the Eaters Are",
          "bn": "এ খাবার কাদের ভাগে"
        },
        "p": [
          {
            "en": "Al-khati'un is a plural participle, and the commentators gloss it at once. Read alone, it could cover anyone who sins, but they do not leave it so wide. At-Tabari: hum al-mudhnibun alladhina dhunubuhum kufrun billah, they are the sinners whose sins are disbelief in Allah. Al-Baghawi says it in one word: al-kafirun, the disbelievers, and the Jalalayn gives the same gloss. Al-Qurtubi first says al-mudhnibun, the sinners, then reports from Ibn Abbas: ya'ni al-mushrikin, meaning those who associate partners with Allah.",
            "bn": "আল-খাতিঊন বহুবচন শব্দ, আর তাফসীরকারেরা সঙ্গে সঙ্গেই এর ব্যাখ্যা দেন। আলাদাভাবে পড়লে যে-কোনো গুনাহগারকেই এর মধ্যে ধরা যেত, কিন্তু তাঁরা অর্থটাকে এত ঢিলে রাখেন না। তাবারী বলেন: এরা সেই গুনাহগার, যাদের গুনাহ হলো আল্লাহর প্রতি কুফর। বাগাভী এক শব্দে বলেন: কাফিররা। জালালাইনও একই ব্যাখ্যা দেয়। কুরতুবী প্রথমে বলেন, গুনাহগাররা। তারপর ইবন আব্বাস (রাঃ) থেকে আনেন: অর্থাৎ মুশরিকরা, যারা আল্লাহর সঙ্গে শরীক করে।"
          },
          {
            "en": "The Muyassar adds one word that shifts the weight: al-mudhnibun al-musirrun 'ala al-kufr billah, the sinners who persist in disbelief in Allah. Persistence is the mark it chooses. These glosses also match the first reason the passage itself gives, in 69:33: innahu kana la yu'minu billahi al-'azim, he did not believe in Allah, the Most Great. On these readings, the sinners of 69:37 are not every person who has ever done wrong. They are those whose sin was the denial that 69:33 names, held onto and not left.",
            "bn": "মুয়াসসার একটি শব্দ যোগ করে, আর তাতেই কথার ভার বদলে যায়: এরা সেই গুনাহগার, যারা আল্লাহর প্রতি কুফরে অটল থাকে। তার বেছে নেওয়া চিহ্ন হলো অটল থাকা। এ ব্যাখ্যাগুলো ওই প্রসঙ্গের নিজের দেওয়া প্রথম কারণের সঙ্গেও মিলে যায়। ৬৯:৩৩ আয়াতে আছে: সে মহান আল্লাহর উপর ঈমান আনত না। এসব ব্যাখ্যা অনুযায়ী ৬৯:৩৭ আয়াতের অপরাধীরা জীবনে কখনো অন্যায় করেছে এমন সব মানুষ নয়। এরা তারা, যাদের গুনাহ ছিল ৬৯:৩৩ আয়াতে বলা ওই অস্বীকার, আর তারা তা আঁকড়ে ধরে ছিল, ছেড়ে দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Missing the Path, Crossing Over",
          "bn": "পথ হারানো, সীমা ডিঙানো"
        },
        "p": [
          {
            "en": "As-Sa'di gives the word a picture rather than a category. Al-khati'un, he says, are alladhina akhta'u as-sirat al-mustaqim, those who missed the straight path, wa-salaku subul al-jahim, and walked the roads of Hell, fa-li-dhalika istahaqqu al-'adhab al-alim, and for that they deserved the painful punishment. His gloss reads the sin as a road taken: a direction chosen and followed until it arrived where it led. The punishment, in his last clause, is what that road earned.",
            "bn": "সা'দী শব্দটিকে কোনো শ্রেণিতে ফেলেন না, বরং একটা ছবি আঁকেন। তাঁর ভাষায় আল-খাতিঊন হলো তারা, যারা সিরাতুল মুস্তাকীম হারিয়ে ফেলেছে আর জাহান্নামের রাস্তা ধরে হেঁটেছে। সেজন্যই তারা যন্ত্রণাদায়ক শাস্তির উপযুক্ত হয়েছে। তাঁর ব্যাখ্যায় গুনাহ মানে একটা রাস্তা বেছে নেওয়া। একটা দিক ঠিক করে সে পথে চলতে থাকা, যতক্ষণ না পথটা তার গন্তব্যে পৌঁছে দেয়। তাঁর শেষ বাক্যে শাস্তি হলো সেই রাস্তারই পাওনা।"
          },
          {
            "en": "Al-Qurtubi offers a related picture at the end of his note, introduced with yajuzu, it is possible: an yurada alladhina yatakhattawna al-haqqa ila al-batil wa-yata'addawna hudud Allah, that it means those who step past the truth to falsehood and overstep the bounds of Allah. Here the image is a stride: a person who comes to the truth and walks over it. As-Sa'di's road and al-Qurtubi's stride do not dispute at-Tabari's category; they add movement to it. In both pictures the sinner is moving, by choice, away from the truth.",
            "bn": "কুরতুবী তাঁর আলোচনার শেষে কাছাকাছি আরেকটি ছবি দেন, 'এমনও হতে পারে' বলে: এর অর্থ তারা, যারা সত্যকে ডিঙিয়ে মিথ্যার দিকে পা বাড়ায় আর আল্লাহর সীমা লঙ্ঘন করে। এখানে ছবিটা এক লম্বা পদক্ষেপের। মানুষটা সত্যের কাছে এসে তা মাড়িয়ে চলে যায়। সা'দীর রাস্তা আর কুরতুবীর পদক্ষেপ তাবারীর দেওয়া শ্রেণির সঙ্গে বিরোধ করে না। তারা তাতে গতি যোগ করে। দুই ছবিতেই অপরাধী নিজের ইচ্ছায় সত্য থেকে দূরে সরে যাচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Hamza That Holds the Meaning",
          "bn": "এক হামযায় অর্থের পাহারা"
        },
        "p": [
          {
            "en": "Al-Qurtubi also records two other ways the word was read: al-khatiyun, with the hamza changed to a ya', and al-khatun, with the hamza dropped altogether. He gives no verdict of his own on them in this note. Instead he quotes two reactions. From Ibn Abbas: ma al-khatun? kulluna nakhtu, what are al-khatun? All of us step. His retort hears in the hamza-less form the verb nakhtu, we step, and in that sense everyone who walks would be one of them.",
            "bn": "কুরতুবী শব্দটির আরও দুটি পাঠের কথা উল্লেখ করেন। একটিতে হামযার জায়গায় ইয়া বসে: আল-খাতিয়ূন। অন্যটিতে হামযা পুরোপুরি বাদ পড়ে: আল-খাতূন। এ আলোচনায় তিনি নিজে এগুলো নিয়ে কোনো রায় দেননি। বরং দুজনের প্রতিক্রিয়া উদ্ধৃত করেছেন। ইবন আব্বাস (রাঃ) বলেছেন: খাতূন আবার কী? আমরা সবাই তো পা ফেলে হাঁটি। হামযা ছাড়া রূপটার মধ্যে তিনি শুনতে পান 'নাখতূ', অর্থাৎ আমরা পা ফেলি। সে অর্থে যে-ই হাঁটে, সে-ই এর মধ্যে পড়ে যেত।"
          },
          {
            "en": "Abu al-Aswad ad-Du'ali, as al-Qurtubi relays, made the same point in a pair: ma al-khatun? innama huwa al-khati'un. ma as-sabun? innama huwa as-sabi'un. What are al-khatun? It is only al-khati'un. What are as-sabun? It is only as-sabi'un. He sets the word beside as-sabi'un, which carries the same hamza, to show that dropping it is not a harmless softening. The point both men make is small and exact: the verse is about sinners, not walkers, and one letter keeps the two apart.",
            "bn": "কুরতুবীর বর্ণনায় আবুল আসওয়াদ দুআলীও একই কথা বলেছেন জোড়া বাক্যে: খাতূন আবার কী? ওটা তো খাতিঊন। সাবূন আবার কী? ওটা তো সাবিঊন। একই হামযাওয়ালা শব্দ সাবিঊনের পাশে রেখে তিনি দেখান, হামযা ফেলে দেওয়া নিছক উচ্চারণ নরম করা নয়। দুজনের কথা ছোট, কিন্তু নিখুঁত। আয়াতটি অপরাধীদের নিয়ে, পথচারীদের নিয়ে নয়। আর এ দুইয়ের মাঝে পার্থক্য ধরে রাখে একটিমাত্র হরফ।"
          }
        ]
      },
      {
        "h": {
          "en": "Food Withheld, Food Not Urged",
          "bn": "যে খাওয়াতে বলেনি, তার খাবার"
        },
        "p": [
          {
            "en": "At-Tabari, commenting on 69:36, joins the food to a reason given two verses earlier: wa-la lahu ta'amun kama kana la yahuddu fi ad-dunya 'ala ta'am al-miskin, and he has no food, just as in the world he did not urge the feeding of the poor. In his reading the verses answer each other. The man who would not speak up for a hungry person's meal finds no meal of his own. As-Sa'di's fa-li-dhalika, and for that, makes the same kind of link in general terms: the punishment follows the road that was chosen.",
            "bn": "৬৯:৩৬ আয়াতের ব্যাখ্যায় তাবারী খাবারের কথাটা জুড়ে দেন দুই আয়াত আগের একটি কারণের সঙ্গে: তার কোনো খাবার নেই, যেমন দুনিয়ায় সে মিসকীনকে খাওয়াতে উৎসাহ দিত না। তাঁর পাঠে আয়াতগুলো একে অন্যের জবাব দেয়। ক্ষুধার্ত মানুষের এক বেলার খাবারের জন্য যে মুখ খোলেনি, নিজের জন্য সে কোনো খাবার পায় না। সা'দীর 'সেজন্যই' কথাটাও সাধারণভাবে একই রকম যোগসূত্র টানে। মানুষ যে রাস্তা বেছে নিয়েছিল, শাস্তি আসে তারই পিছু পিছু।"
          },
          {
            "en": "No hadith is attached to this verse in the tafsirs consulted for it. The reports Ibn Kathir carries are sayings of Ibn Abbas, Qatada, ar-Rabi' and ad-Dahhak about the meaning of ghislin, not words of the Prophet ﷺ, and they are reported here as such. Nor does any of these sources connect the verse to a particular occasion of revelation. Its place in the passage is its context: the last line of a description that began at 69:25, which the surah follows with an oath that the Qur'an is the word of a noble messenger.",
            "bn": "যেসব তাফসীর দেখা হয়েছে, তার কোনোটিতে এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত নেই। ইবন কাসীর যে বর্ণনাগুলো এনেছেন, সেগুলো গিসলীনের অর্থ নিয়ে ইবন আব্বাস (রাঃ), কাতাদা, রবী' ও দাহহাকের কথা, নবী ﷺ-এর বাণী নয়। এখানেও সেগুলো সেভাবেই উল্লেখ করা হলো। কোনো সূত্র আয়াতটির নাজিলের কোনো বিশেষ উপলক্ষও বলে না। এর প্রেক্ষাপট হলো এর অবস্থান। ৬৯:২৫ আয়াতে শুরু হওয়া এক বর্ণনার এটাই শেষ বাক্য। এরপর সূরা কসম করে বলে, এ কুরআন এক সম্মানিত রাসূলের বাণী।"
          }
        ]
      },
      {
        "h": {
          "en": "Nobody Living at This Table",
          "bn": "এ দস্তরখানে কোনো জীবিতের নাম নেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes the man of 69:25 to 69:36 on the Day of Resurrection, and the food that the text says is eaten by the khati'un. It licenses nothing against any living person or any community. It gives no one the right to call a neighbour, a relative, a rival or a people al-khati'un, or to say who will eat ghislin. The sources define the word by disbelief held onto, as the Muyassar puts it, and how any person's life will end is not something a reader can see.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা দেয় কিয়ামতের দিন ৬৯:২৫ থেকে ৬৯:৩৬ আয়াতের সেই লোকটির, আর সেই খাবারের, যা আয়াতের ভাষায় খাতিঊনরা খায়। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। প্রতিবেশী, আত্মীয়, প্রতিপক্ষ বা কোনো জাতিকে খাতিঊন বলার অধিকার এটি কাউকে দেয় না। কে গিসলীন খাবে, সে কথা বলারও না। মুয়াসসারের ভাষায় সূত্রগুলো শব্দটির সংজ্ঞা দেয় কুফরে অটল থাকা দিয়ে। আর কার জীবন কীভাবে শেষ হবে, কোনো পাঠক তা দেখতে পায় না।"
          },
          {
            "en": "Nor does the verse make every sin a sign of that end. The glosses the commentators chose for the eaters of this food speak of disbelief and persistence, not of a single lapse. Ibn Abbas's retort, kulluna nakhtu, all of us step, was about a reading, not about people. Still, it is a fair picture of everyone: all of us walk, and some of our steps go wrong. The verse is a warning for each reader to hold up to their own steps, not a label to hang on anyone else.",
            "bn": "আবার প্রতিটি গুনাহকে ওই পরিণতির আলামত বানানোও এ আয়াতের কাজ নয়। এ খাবারের খাদকদের জন্য তাফসীরকারেরা যে ব্যাখ্যা বেছে নিয়েছেন, তাতে আছে কুফর আর অটল থাকার কথা, একবারের পদস্খলনের কথা নয়। ইবন আব্বাস (রাঃ)-এর 'আমরা সবাই তো পা ফেলি' কথাটা ছিল একটা পাঠ নিয়ে, মানুষ নিয়ে নয়। তবু সবার জন্যই ছবিটা খাটে। আমরা সবাই হাঁটি, আর আমাদের কিছু পা ভুল জায়গায় পড়ে। আয়াতটি প্রত্যেক পাঠকের নিজের পদক্ষেপ মেপে দেখার সতর্কবাণী, অন্য কারও গায়ে লাগানোর তকমা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Turning Off the Road Today",
          "bn": "আজই রাস্তা বদলানো"
        },
        "p": [
          {
            "en": "As-Sa'di's picture of a road has a hopeful side for anyone reading it now. A road is walked one step at a time, and a person still walking can turn. The two reasons given in 69:33 and 69:34 are things a living reader can still attend to: belief in Allah, the Most Great, held and acted on, and the feeding of the poor, urged and done. At-Tabari's link between food withheld there and food not urged here makes the second especially concrete.",
            "bn": "রাস্তার যে ছবি সা'দী আঁকেন, আজকের পাঠকের জন্য তার একটা আশার দিকও আছে। রাস্তা পার হতে হয় এক পা এক পা করে, আর যে এখনো হাঁটছে, সে মোড় ঘুরতে পারে। ৬৯:৩৩ ও ৬৯:৩৪ আয়াতের দুটি কারণ জীবিত পাঠক আজও শোধরাতে পারেন। মহান আল্লাহর উপর ঈমান, যা অন্তরে থাকবে আর আমলে দেখা যাবে। আর মিসকীনকে খাওয়ানো, নিজে খাইয়ে এবং অন্যকে উৎসাহ দিয়ে। সেখানে খাবার না পাওয়া আর এখানে খাওয়াতে না বলা, তাবারীর এই যোগসূত্র দ্বিতীয়টিকে আরও স্পষ্ট করে তোলে।"
          },
          {
            "en": "So the verse can be carried out of the reading in two small acts. The first is to name, privately, a wrong you keep returning to, the kind of holding on that the Muyassar's word musirrun describes, and to stop it while stopping is still possible. The second is to see that someone hungry is fed this week, by your own hand or by urging someone else, which is exactly what 69:34 says the man never did. Four words describe a meal no one would choose. The choice in front of us is of another kind.",
            "bn": "তাই পড়া শেষে আয়াতটিকে দুটি ছোট কাজে নিয়ে যাওয়া যায়। প্রথমটি হলো, যে অন্যায়ে বারবার ফিরে যাচ্ছেন, নিভৃতে নিজের কাছে তার নাম বলা। মুয়াসসারের 'মুসিররূন' শব্দটি এমন আঁকড়ে থাকার কথাই বলে। আর থামার সুযোগ থাকতে থাকতেই তা থামিয়ে দেওয়া। দ্বিতীয়টি হলো, এ সপ্তাহে কোনো ক্ষুধার্ত মানুষ যেন খেতে পায়, নিজের হাতে খাইয়ে বা অন্যকে বলে। ৬৯:৩৪ আয়াত বলছে, লোকটি ঠিক এ কাজটাই কখনো করেনি। চারটি শব্দে এমন এক খাবারের ছবি, যা কেউ বেছে নেবে না। আমাদের সামনে বাছাইটা অন্য রকম।"
          }
        ]
      }
    ]
  },
  "69:40": {
    "sections": [
      {
        "h": {
          "en": "The Statement the Oath Was For",
          "bn": "যে কথার জন্য কসম"
        },
        "p": [
          {
            "en": "Surah al-Haqqah has just closed the story of the man handed his record in his left hand, ending at 69:37 with a food that only the sinners eat. It then turns to an oath in 69:38 and 69:39: so I swear by what you see and what you do not see. Our verse is the statement that oath was sworn for: innahu la-qawlu rasulin karim, it is the word of a noble messenger. At-Tabari, al-Baghawi and al-Qurtubi all supply the same referent for the pronoun: it is the Qur'an.",
            "bn": "বাম হাতে আমলনামা পাওয়া মানুষটির কাহিনি সূরা আল-হাক্কাহ শেষ করেছে ৬৯:৩৭ আয়াতে, এমন এক খাবারের কথা বলে যা অপরাধীরা ছাড়া কেউ খায় না। এরপর ৬৯:৩৮ ও ৬৯:৩৯ আয়াতে আসে একটি কসম: আমি কসম করছি যা তোমরা দেখো আর যা দেখো না তার। আমাদের আয়াতটি সেই কথা, যার জন্য কসমটা খাওয়া হলো: ইন্নাহূ লাকাওলু রাসূলিন কারীম, নিশ্চয়ই এটি এক সম্মানিত রাসূলের বাণী। 'এটি' বলতে কী বোঝায়? তাবারী, বাগাভী ও কুরতুবী তিনজনই একই উত্তর দেন: কুরআন।"
          },
          {
            "en": "Ibn Kathir names the bond between oath and statement directly. This, he writes, is an oath swearing that the Qur'an is His speech, His inspiration and His revelation to His servant and Messenger, whom He chose to convey His message, and the Messenger carried out this trust faithfully. The Muyassar reads 69:38 to 69:43 as one statement, and its paraphrase of our verse begins: the Qur'an is the speech of Allah, recited by a messenger of great honour and merit.",
            "bn": "কসম আর বক্তব্যের মধ্যে যোগসূত্রটা ইবন কাসীর সরাসরি বলে দেন। তাঁর ভাষায়, এ কসম এই মর্মে যে কুরআন আল্লাহর কালাম, তাঁর ওহি, তাঁর বান্দা ও রাসূলের উপর নাজিল করা বাণী। সেই রাসূলকে তিনি বেছে নিয়েছিলেন তাঁর পয়গাম পৌঁছে দিতে, আর রাসূল এই আমানত বিশ্বস্তভাবে আদায় করেছেন। মুয়াসসার ৬৯:৩৮ থেকে ৬৯:৪৩ পর্যন্ত একটি বক্তব্য হিসেবে পড়ে। আমাদের আয়াতের ব্যাখ্যা সেখানে শুরু হয় এভাবে: কুরআন আল্লাহর কালাম, যা পাঠ করেন অত্যন্ত সম্মানিত ও মর্যাদাবান এক রাসূল।"
          },
          {
            "en": "The sentence is built to be heard as an answer. It opens with inna, a particle of emphasis, and its predicate carries la-, a second such mark. Stressed twice and placed after an oath over everything seen and unseen, it leaves the listener no room to hear it as a passing remark. The commentators spend their effort on two of its words, rasul, messenger, and qawl, word, and on how the two fit together.",
            "bn": "বাক্যটা এমনভাবে গড়া, যেন জবাব হিসেবেই শোনা যায়। শুরুতে ইন্না, জোর দেওয়ার একটি অব্যয়। তারপর বিধেয়ের আগে লা, আরেক দফা জোর। দুবার জোর দিয়ে বলা কথাটা বসানো এমন এক কসমের পরে, যার মধ্যে দেখা ও না-দেখা সবকিছু এসে যায়। শ্রোতা একে চলতি মন্তব্য ভেবে পাশ কাটাতে পারে না। তাফসীরকারেরা খাটেন মূলত দুটি শব্দ নিয়ে: রাসূল, অর্থাৎ বার্তাবাহক, আর কাওল, অর্থাৎ বাণী। আর এ দুটি কীভাবে একসঙ্গে খাপ খায়, সেটা নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not as the Deniers Said",
          "bn": "অস্বীকারকারীদের কথামতো নয়"
        },
        "p": [
          {
            "en": "At-Tabari, on 69:38, reads fa-la as a refusal: no, the matter is not as you say, you who deny the Book of Allah and His messengers; I swear by all the things you see and those you do not see. Al-Baghawi reads the la the same way, as a reply to what the polytheists had said, as if the verse ran: it is not as the polytheists say; I swear. On that reading the oath first clears away a claim, and our verse sets the true statement in its place.",
            "bn": "৬৯:৩৮ আয়াতের ব্যাখ্যায় তাবারী ফালা শব্দটিকে পড়েন প্রত্যাখ্যান হিসেবে: না, ব্যাপারটা তেমন নয় যেমন তোমরা বলো, হে আল্লাহর কিতাব ও তাঁর রাসূলদের অস্বীকারকারীরা। আমি কসম করছি সেই সবকিছুর, যা তোমরা দেখো আর যা দেখো না। বাগাভীও লা-কে এভাবেই পড়েন, মুশরিকদের কথার জবাব হিসেবে। যেন বলা হচ্ছে: মুশরিকরা যা বলে, ব্যাপার তা নয়, আমি কসম করছি। এ পাঠে কসমটা আগে একটা দাবি সরিয়ে দেয়, তারপর আমাদের আয়াত সেখানে সত্য কথাটা বসিয়ে দেয়।"
          },
          {
            "en": "Al-Qurtubi, in his comment on the oath, reports this reading and two more. The la may be an extra particle, so that the sense is simply I swear. Or it may negate the oath itself: no oath is needed here, because the truth of the matter is so plain, and on this view, he adds, what follows still stands as an oath's answer does. Which reading suits the particle is a question for 69:38. For this verse, on every reading, our four words stand where the answer stands, the thing the whole oath exists to establish.",
            "bn": "কসমের ব্যাখ্যায় কুরতুবী এই পাঠের সঙ্গে আরও দুটি মত আনেন। এক, লা এখানে বাড়তি অব্যয়, অর্থ সোজা: আমি কসম করছি। দুই, লা খোদ কসমকেই নাকচ করে। অর্থাৎ এখানে কসমের দরকারই নেই, কারণ সত্যটা এত স্পষ্ট। তিনি যোগ করেন, এ মতেও পরের কথাটা কসমের জবাবের মতোই দাঁড়ায়। অব্যয়টির কোন পাঠ ঠিক, সে আলোচনা ৬৯:৩৮ আয়াতের। এ আয়াতের জন্য এটুকুই যথেষ্ট: যে পাঠই নিন, আমাদের চারটি শব্দ জবাবের জায়গাতেই বসে। গোটা কসমের লক্ষ্যই এ কথাটি প্রতিষ্ঠা করা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Pairing Wider Than Sight",
          "bn": "দৃষ্টির চেয়ে বড় জোড়"
        },
        "p": [
          {
            "en": "At-Tabari relays Ibn Zayd: He swore by things, until He swore by what you see and what you do not see. Al-Baghawi relays Qatada: He swore by all things, so every creature and every existing thing enters it. As-Sa'di says all creation enters it, and even Allah's own holy Self. And he names what the oath is sworn upon: the truthfulness of the Messenger in what he brought of this Qur'an, and that the noble Messenger conveyed it from Allah.",
            "bn": "তাবারী ইবন যায়দের কথা আনেন: তিনি নানা জিনিসের কসম করেছেন, শেষে কসম করেছেন যা তোমরা দেখো আর যা দেখো না তার। বাগাভী আনেন কাতাদার কথা: তিনি সবকিছুর কসম করেছেন, ফলে প্রতিটি সৃষ্টি আর প্রতিটি অস্তিত্ব এর মধ্যে এসে যায়। সা'দী বলেন, গোটা সৃষ্টি এর ভেতরে পড়ে, এমনকি আল্লাহর পবিত্র সত্তাও। কসমটা কোন কথার উপর, তাও তিনি বলে দেন: এই কুরআন নিয়ে রাসূল যা এনেছেন তাতে তাঁর সত্যবাদিতা, আর সম্মানিত রাসূল যে তা আল্লাহর কাছ থেকে পৌঁছে দিয়েছেন।"
          },
          {
            "en": "Al-Baghawi then lists narrower readings, each under it is said: what is on the face of the earth and what is in its belly; bodies and souls; humankind, and the angels and jinn; blessings outward and inward; what Allah showed to the angels, the Tablet and the Pen, and what He kept in His own knowledge. Those belong to 69:38 and 69:39. What they share is a pair, a visible half and a hidden half. The claim of our verse has the same shape: a messenger whom people could see and hear, and a Sender whom they could not.",
            "bn": "এরপর বাগাভী 'বলা হয়' দিয়ে আরও কিছু সংকীর্ণ ব্যাখ্যা আনেন। মাটির উপরে যা আছে আর মাটির পেটে যা আছে। দেহ আর রূহ। মানুষ, আর ফেরেশতা ও জিন। প্রকাশ্য নিয়ামত আর গোপন নিয়ামত। আল্লাহ ফেরেশতাদের, লাওহ ও কলমকে যা দেখিয়েছেন, আর যা তিনি নিজের জ্ঞানে রেখে দিয়েছেন। এসবের বিস্তারিত আলোচনা ৬৯:৩৮ ও ৬৯:৩৯ আয়াতের। এখানে দেখার বিষয় এগুলোর মিল: প্রতিটি একটি জোড়, এক অংশ দৃশ্যমান, আরেক অংশ আড়ালে। আমাদের আয়াতের দাবিটাও এমনই। একজন রাসূল, যাঁকে মানুষ দেখত ও শুনত, আর একজন প্রেরণকারী, যাঁকে তারা দেখতে পেত না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Makkah Could Already See",
          "bn": "মক্কা যা আগেই দেখছিল"
        },
        "p": [
          {
            "en": "Maududi, in Tafhim al-Qur'an on 69:38 to 69:52, asks in what sense this oath was sworn and answers by listing what the people of Makkah could see. First, the word was presented by a man whose noble and gentle character was hidden from no one; everyone knew he was the best man of their nation in conduct, and such a man could not be expected to forge a lie and attribute it to Allah. Second, he had no selfish motive: he had ruined his business, given up every comfort, and was cursed by people who had once honoured him.",
            "bn": "মওদূদী তাঁর তাফহীমুল কুরআনে ৬৯:৩৮ থেকে ৬৯:৫২ আয়াতের আলোচনায় প্রশ্ন তোলেন, এ কসম কোন অর্থে করা হয়েছে। উত্তরে তিনি গুনে গুনে দেখান, মক্কার মানুষ চোখের সামনে কী কী দেখছিল। প্রথমত, যিনি এ বাণী পেশ করছিলেন, তাঁর ভদ্র ও মহৎ চরিত্র কারও অজানা ছিল না। সবাই জানত, আচরণে তিনি তাদের জাতির সেরা মানুষ। এমন মানুষ মিথ্যা বানিয়ে আল্লাহর নামে চালাবেন, তা ভাবাও যায় না। দ্বিতীয়ত, এতে তাঁর কোনো স্বার্থ ছিল না। ব্যবসা নষ্ট হয়েছে, সব আরাম ছেড়েছেন, আর যারা একসময় তাঁকে সবচেয়ে বেশি সম্মান করত, তারাই এখন গালি দিচ্ছে।"
          },
          {
            "en": "Third, they saw the lives of his followers transformed. Fourth and fifth, they knew the language of poets and soothsayers, and no one in Arabia could produce speech to match the Qur'an. Sixth, his own speech differed in literary beauty from the language of the Qur'an, so that no Arabic speaker who heard both could say they came from one person. Seventh, he had never spoken of its themes before his claim, and had no known means of learning them. Eighth, they saw the order of the universe, with no sign in it of their polytheism or denial of the Hereafter.",
            "bn": "তৃতীয়ত, তারা দেখছিল, যারা তাঁর উপর ঈমান এনেছে, তাদের জীবন বদলে গেছে। চতুর্থ ও পঞ্চম, কবি আর গণকের ভাষা তারা চিনত, আর গোটা আরবে এমন কেউ ছিল না যে কুরআনের মতো কথা বলতে পারে। ষষ্ঠ, তাঁর নিজের কথার সাহিত্যিক সৌন্দর্য কুরআনের ভাষা থেকে আলাদা ছিল। দুটোই যে শুনেছে, এমন কোনো আরব বলতে পারত না যে দুটো একই মানুষের মুখ থেকে এসেছে। সপ্তম, দাবির আগে তিনি কখনো এসব বিষয়ে কথা বলেননি, আর এসব জানার কোনো উপায়ও তাঁর ছিল বলে জানা ছিল না। অষ্টম, তারা দেখত বিশ্বজগতের শৃঙ্খলা, যাতে তাদের শিরক বা আখিরাত অস্বীকারের পক্ষে কোনো চিহ্ন ছিল না।"
          },
          {
            "en": "What they did not see, Maududi continues, was this: that Allah alone is the Creator, Master and Ruler of the universe, and all others are His creatures; that the resurrection must take place; and that Muhammad ﷺ had truly been appointed a Messenger by Allah, who was sending down the Qur'an to him. The oath, on his reading, is sworn by both kinds of truth to affirm what the passage states. This is one later commentator's account; the classical commentaries consulted here do not draw the link out this way.",
            "bn": "আর যা তারা দেখত না, মওদূদী বলে চলেন, তা হলো: আল্লাহই একমাত্র এ বিশ্বের স্রষ্টা, মালিক ও শাসক, বাকি সবাই তাঁর সৃষ্টি। কিয়ামত অবশ্যই ঘটবে। আর মুহাম্মাদ ﷺ সত্যিই আল্লাহর নিযুক্ত রাসূল, যাঁর উপর আল্লাহ কুরআন নাজিল করছেন। তাঁর পাঠে কসমটা করা হয়েছে এই দুই ধরনের সত্যের নামে, যাতে এ অংশের বক্তব্য প্রতিষ্ঠিত হয়। এটা পরবর্তী যুগের একজন তাফসীরকারের ব্যাখ্যা। এখানে দেখা প্রাচীন তাফসীরগুলো যোগসূত্রটা এভাবে খুলে দেখায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Names, Neither Settled",
          "bn": "দুটি নাম, মীমাংসা ছাড়াই"
        },
        "p": [
          {
            "en": "Who is the noble messenger? The case is argued at 69:41; here the sides are only named. For Muhammad ﷺ: at-Tabari, who says he recites it to them; al-Baghawi, the recitation of a noble messenger, meaning Muhammad ﷺ; Ibn Kathir, for this verse; and, in al-Qurtubi's list, al-Kalbi and al-Qutabi, who argue from the next words, it is not the word of a poet. For Jibril (AS): al-Hasan, al-Kalbi and Muqatil, in al-Qurtubi's list, citing 81:19, where the same four words come first. Al-Kalbi stands on both sides there.",
            "bn": "সম্মানিত রাসূলটি কে? পূর্ণ আলোচনা ৬৯:৪১ আয়াতে আছে, তাই এখানে শুধু দুই পক্ষের নাম। মুহাম্মাদ ﷺ, এ পক্ষে তাবারী, যিনি বলেন তিনি তাদের কাছে এটি তিলাওয়াত করেন। বাগাভী, যিনি বলেন এক সম্মানিত রাসূলের পাঠ, অর্থাৎ মুহাম্মাদ ﷺ। ইবন কাসীর, এ আয়াতের বেলায়। আর কুরতুবীর তালিকায় কালবী ও কুতাবী, যাঁদের দলিল পরের কথাটি: এটি কোনো কবির কথা নয়। জিবরীল (আঃ), এ পক্ষে কুরতুবীর তালিকায় হাসান, কালবী ও মুকাতিল। তাঁদের দলিল ৮১:১৯, যেখানে এই চারটি শব্দই প্রথমে আসে। লক্ষ করার মতো, কুরতুবীর তালিকায় কালবীর নাম দুই পক্ষেই আছে।"
          },
          {
            "en": "Maududi takes the Prophet ﷺ here and Jibril (AS) in at-Takwir, arguing that the deniers of Makkah called the Prophet ﷺ a poet and a soothsayer, not Jibril. The Tanwir al-Miqbas names both figures together: the Qur'an is the word of Allah which Jibril brought down to an illustrious messenger, Muhammad ﷺ. Both views are reported here, and neither is settled.",
            "bn": "মওদূদী এখানে নবী ﷺ-কে বোঝেন, আর সূরা তাকভীরে জিবরীল (আঃ)-কে। তাঁর যুক্তি, মক্কার অস্বীকারকারীরা নবী ﷺ-কে কবি ও গণক বলত, জিবরীলকে নয়। তানভীরুল মিকবাস দুজনের নামই একসঙ্গে আনে: কুরআন আল্লাহর কালাম, যা জিবরীল নিয়ে এসেছেন এক মর্যাদাবান রাসূল মুহাম্মাদ ﷺ-এর কাছে। দুটি মতই এখানে উল্লেখ করা হলো, কোনোটির পক্ষে রায় দেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ascribed for Delivering It",
          "bn": "পৌঁছে দেন বলেই তাঁর নামে"
        },
        "p": [
          {
            "en": "Whichever messenger is meant, the commentators agree on what word of a messenger does not mean. Al-Qurtubi says it outright: the Qur'an is not the word of the Messenger ﷺ; it is the word of Allah, Mighty and Majestic. It is ascribed to the messenger because he recites it, conveys it and acts on it, the way people say, this is the saying of Malik. Ibn Kathir: He ascribed it to him in the sense of conveying, because it is the role of a messenger to convey from the sender.",
            "bn": "রাসূল বলতে যাঁকেই বোঝানো হোক, রাসূলের বাণী কথাটার অর্থ কী নয়, সে বিষয়ে তাফসীরকারেরা একমত। কুরতুবী সোজাসুজি বলেন: কুরআন রাসূল ﷺ-এর কথা নয়, এ মহান আল্লাহর কালাম। রাসূলের দিকে একে সম্পর্কিত করা হয়েছে, কারণ তিনি এর পাঠক, এর প্রচারক, আর এর উপর আমলকারী। মানুষ যেমন বলে, এটা মালিকের কথা। ইবন কাসীরের ভাষায়: আল্লাহ পৌঁছে দেওয়ার অর্থে একে তাঁর দিকে সম্পর্কিত করেছেন, কারণ রাসূলের কাজই হলো প্রেরকের পক্ষ থেকে পৌঁছে দেওয়া।"
          },
          {
            "en": "The shorter glosses say the same in a word each. At-Tabari's verb is yatluhu, he recites it to them. Al-Baghawi turns qawl into tilawa, recitation. The Muyassar has the speech of Allah, which a messenger recites. Al-Jalalayn has he spoke it as a message from God. Each keeps the speech with Allah and gives the messenger the reciting and the delivering. Maududi draws the point from the title itself: the word Messenger shows that the Word belongs to neither the angel nor the Prophet ﷺ, who presented it as messengers of Him who sent it down.",
            "bn": "ছোট ব্যাখ্যাগুলো একই কথা বলে একেকটি শব্দে। তাবারীর ক্রিয়া ইয়াতলূহু, তিনি তাদের কাছে তা পাঠ করেন। বাগাভী কাওলকে বলেন তিলাওয়াত, অর্থাৎ পাঠ। মুয়াসসারে আছে: আল্লাহর কালাম, যা একজন রাসূল পাঠ করেন। জালালাইনে আছে: তিনি তা বলেছেন আল্লাহর পক্ষ থেকে পয়গাম হিসেবে। প্রতিটি ব্যাখ্যায় কালাম থাকে আল্লাহর, আর রাসূলের ভাগে পড়ে পাঠ করা ও পৌঁছে দেওয়া। মওদূদী কথাটা বলেন খোদ উপাধি দিয়ে: রাসূল শব্দটিই দেখায় যে বাণীটি ফেরেশতা বা নবী ﷺ কারও নিজের নয়। তাঁরা তা পেশ করেছেন যিনি নাজিল করেছেন, তাঁর বার্তাবাহক হিসেবে।"
          },
          {
            "en": "So the verse is no claim that the Qur'an was composed by whoever recited it, and this article says so in its own voice: the Qur'an is the speech of Allah, and a messenger's part is to deliver it whole. 69:43 names the source outright, a sending-down from the Lord of the worlds, and 69:44 to 69:46, which have their own place, consider what would follow had he invented sayings in Allah's name. Here the point is narrower. The word qawl, joined to rasul, already names a speech that began with someone else.",
            "bn": "তাই এ আয়াত এমন দাবি করে না যে কুরআন রচনা করেছেন যিনি তা পাঠ করেছেন। এই লেখাও নিজের ভাষায় পরিষ্কার বলছে: কুরআন আল্লাহর কালাম, আর রাসূলের দায়িত্ব তা পুরোপুরি পৌঁছে দেওয়া। উৎসের নাম সরাসরি আসে ৬৯:৪৩ আয়াতে: বিশ্বজগতের প্রতিপালকের পক্ষ থেকে নাজিল। আর ৬৯:৪৪ থেকে ৬৯:৪৬ আয়াত দেখায়, তিনি আল্লাহর নামে কোনো কথা বানালে কী হতো। সেসবের আলোচনা নিজ নিজ জায়গায়। এখানকার কথা আরও সরু। রাসূলের সঙ্গে জুড়ে কাওল শব্দটাই বলে দেয়, বাণীটির শুরু অন্য কারও কাছ থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Honoured in the Carrying",
          "bn": "বহনেই যাঁর সম্মান"
        },
        "p": [
          {
            "en": "The messenger is called karim. The Muyassar glosses it as great in honour and merit; the English of Ibn Kathir has honoured, and the Tanwir al-Miqbas illustrious. Maududi speaks of the Messenger who is noble and gentle, and ties it to the conduct Makkah had seen. On each of these glosses, the adjective describes the bearer of the speech. It praises the carrier and makes no claim that he composed it.",
            "bn": "রাসূলকে বলা হয়েছে কারীম। মুয়াসসার এর অর্থ করে অত্যন্ত সম্মানিত ও মর্যাদাবান। ইবন কাসীরের ইংরেজি অনুবাদে আছে সম্মানিত, আর তানভীরুল মিকবাসে মর্যাদাবান। মওদূদী বলেন ভদ্র ও মহৎ রাসূলের কথা, আর এ গুণকে জুড়ে দেন সেই আচরণের সঙ্গে, যা মক্কা আগেই দেখেছিল। এসব ব্যাখ্যার প্রতিটিতে বিশেষণটি বাণীর বাহকের পরিচয়। প্রশংসা তাঁর, যিনি বহন করেন। তিনি রচনা করেছেন, এমন কোনো দাবি এতে নেই।"
          },
          {
            "en": "Ibn Kathir joins the honour to the task. Allah chose him to convey His message, and the Messenger carried out this trust faithfully. As-Sa'di has the oath affirm that the noble Messenger conveyed it from Allah. Read together, the nobility named in the verse and the conveying named by its commentators make one thought: a messenger is honoured when what reaches the listener is exactly what was sent. The next verse sets the label of poet against that honour and refuses it; that is 69:41's subject.",
            "bn": "ইবন কাসীর সম্মানকে জুড়ে দেন দায়িত্বের সঙ্গে। আল্লাহ তাঁকে বেছে নিয়েছেন পয়গাম পৌঁছে দিতে, আর রাসূল এ আমানত বিশ্বস্তভাবে আদায় করেছেন। সা'দীর কাছে কসমটা প্রতিষ্ঠা করে যে সম্মানিত রাসূল তা আল্লাহর কাছ থেকে পৌঁছে দিয়েছেন। দুটো একসঙ্গে পড়লে আয়াতের বলা মর্যাদা আর তাফসীরকারদের বলা পৌঁছে দেওয়া মিলে একটি কথা হয়: বার্তাবাহকের সম্মান তখনই, যখন যা পাঠানো হয়েছে হুবহু তা-ই শ্রোতার কাছে পৌঁছায়। পরের আয়াত এ সম্মানের মুখোমুখি কবি উপাধিটা দাঁড় করিয়ে তা নাকচ করে। সেটা ৬৯:৪১ আয়াতের বিষয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Answering Its First Hearers",
          "bn": "প্রথম শ্রোতাদের প্রতি জবাব"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse answers the people who first heard it, those at-Tabari calls the deniers of the Book of Allah and His messengers, and al-Baghawi the polytheists. It describes their charge and Allah's reply, and it licenses nothing against any living person or community. None of the commentaries consulted attaches a hadith to this verse, so none is quoted. Al-Qurtubi relays from Muqatil a report on who made which charge; it is left aside as unconfirmed.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি জবাব দেয় তাদের, যারা প্রথম এটি শুনেছিল। তাবারী তাদের বলেন আল্লাহর কিতাব ও রাসূলদের অস্বীকারকারী, বাগাভী বলেন মুশরিক। আয়াত তাদের অভিযোগ আর আল্লাহর জবাবের কথা বলে। আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কোনো অনুমতি দেয় না। এখানে দেখা কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই কোনো হাদীস উদ্ধৃত হলো না। কুরতুবী মুকাতিল থেকে একটি বর্ণনা আনেন, কে কোন অভিযোগ তুলেছিল। সেটা নিশ্চিত নয় বলে বাদ রাখা হলো।"
          },
          {
            "en": "For a reader now, the verse describes the route by which the Qur'an still arrives. It is Allah's speech; on the Tanwir al-Miqbas's gloss Jibril brought it down to the Prophet ﷺ, and from his tongue it reached the people, and from them, recitation by recitation, it reaches us. Every reciter, teacher and parent in that line conveys, and none of them composes. So listen past the voice to the Speaker, and pass a verse on whole, without bending it towards a wish of your own.",
            "bn": "আজকের পাঠকের জন্য আয়াতটি দেখিয়ে দেয়, কুরআন এখনো কোন পথে আসে। এটি আল্লাহর কালাম। তানভীরুল মিকবাসের ব্যাখ্যায় জিবরীল (আঃ) তা নিয়ে এসেছেন নবী ﷺ-এর কাছে। তাঁর মুখ থেকে তা পৌঁছেছে মানুষের কাছে, আর তাদের কাছ থেকে তিলাওয়াতের পর তিলাওয়াত পেরিয়ে আমাদের কাছে। এ ধারার প্রত্যেক কারী, উস্তাদ আর মা-বাবা পৌঁছে দেন, কেউ রচনা করেন না। তাই কণ্ঠের ওপারে যিনি বলছেন, তাঁর কথা শুনুন। আর কাউকে একটা আয়াত শোনালে পুরোটা পৌঁছে দিন, নিজের ইচ্ছার দিকে না বাঁকিয়ে।"
          },
          {
            "en": "The oath also leaves a habit for the reader. It reasons from what can be seen to what cannot: on Maududi's account, a man's known character, a speech no one could match, a world in order, and behind them a Sender no eye has seen. A reader can make the same move with the page in front of them. The voice belongs to a reciter and the ink to a printer, but the word, the verse says, is carried by a noble messenger, and its source lies beyond everything we see.",
            "bn": "কসমটা পাঠকের জন্য একটা অভ্যাসও রেখে যায়। এটি দেখা জিনিস থেকে না-দেখা জিনিসের দিকে যুক্তি টানে। মওদূদীর বিবরণে সেগুলো হলো একজন মানুষের পরিচিত চরিত্র, এমন এক বাণী যার জুড়ি কেউ আনতে পারেনি, শৃঙ্খলায় বাঁধা এক জগৎ, আর এসবের পেছনে এমন এক প্রেরণকারী, যাঁকে কোনো চোখ দেখেনি। সামনে খোলা পাতাটা নিয়ে পাঠকও একই কাজ করতে পারেন। কণ্ঠটা একজন কারীর, কালিটা ছাপাখানার। কিন্তু আয়াত বলছে, বাণীটি বহন করেছেন এক সম্মানিত রাসূল, আর এর উৎস আমাদের দেখা সবকিছুর ওপারে।"
          }
        ]
      }
    ]
  },
  "69:41": {
    "sections": [
      {
        "h": {
          "en": "An Oath Over Seen and Unseen",
          "bn": "দেখা আর না-দেখার কসম"
        },
        "p": [
          {
            "en": "After the fate of the man handed his record in his left hand, Surah al-Haqqah turns to an oath at 69:38 and 69:39: fa-la uqsimu bi-ma tubsiruna wa ma la tubsirun, so I swear by what you see and what you do not see. Ma'arif al-Qur'an says this takes in the whole of creation, then records two further views from Mazhari: that the unseen is the Being of Allah and His attributes, or that the seen is this world and the unseen the Hereafter.",
            "bn": "বাম হাতে আমলনামা পাওয়া মানুষটির পরিণতি দেখানোর পর সূরা আল-হাক্কাহ ৬৯:৩৮ ও ৬৯:৩৯ আয়াতে একটি কসমে আসে: ফালা উকসিমু বিমা তুবসিরূনা ওয়ামা লা তুবসিরূন, আমি কসম করছি যা তোমরা দেখো আর যা দেখো না তার। মাআরিফুল কুরআন বলে, এর মধ্যে গোটা সৃষ্টিজগৎ এসে যায়। তারপর মাযহারী থেকে আরও দুটি মত উল্লেখ করে। এক, যা দেখা যায় না তা হলো আল্লাহর সত্তা ও তাঁর গুণাবলি। দুই, যা দেখা যায় তা এই দুনিয়া, আর যা দেখা যায় না তা আখিরাত।"
          },
          {
            "en": "As-Sa'di widens the oath further: everything creatures see and everything they do not see falls within it, and he adds that even Allah's own holy Self enters it. What the oath affirms, in his words, is the truthfulness of the Messenger in what he brought of this Qur'an, and that the noble Messenger conveyed it from Allah. Ibn Kathir reads it the same way, as an oath that the Qur'an is Allah's speech, His inspiration and His revelation to His servant and Messenger.",
            "bn": "সা'দী কসমটাকে আরও বিস্তৃত করেন। সৃষ্টি যা দেখে আর যা দেখে না, সবই এর ভেতরে পড়ে। তিনি যোগ করেন, আল্লাহর পবিত্র সত্তাও এর অন্তর্ভুক্ত। তাঁর ভাষায়, কসমটি যে কথা প্রতিষ্ঠা করে তা হলো, এই কুরআন নিয়ে রাসূল যা এনেছেন তাতে তিনি সত্যবাদী, আর সম্মানিত রাসূল তা আল্লাহর কাছ থেকে পৌঁছে দিয়েছেন। ইবন কাসীরও একই দিকে যান। তাঁর কাছে এটি এই মর্মে কসম যে কুরআন আল্লাহর কালাম, তাঁর ওহি, তাঁর বান্দা ও রাসূলের উপর তাঁর নাজিল করা বাণী।"
          },
          {
            "en": "The answer to the oath comes at 69:40: innahu la-qawlu rasulin karim, it is the word of a noble Messenger. Then our verse sets the Qur'an apart from what the deniers called it: wa ma huwa bi-qawli sha'ir; qalilan ma tu'minun, and it is not the word of a poet; little is what you believe. Seven Arabic words, split by a pause mark into a denial and a reproach. The Muyassar reads 69:38 to 69:43 as one statement and adds the words as you claim after the poet.",
            "bn": "কসমের জবাব আসে ৬৯:৪০ আয়াতে: ইন্নাহূ লাকাওলু রাসূলিন কারীম, নিশ্চয়ই এটি এক সম্মানিত রাসূলের বাণী। তারপর আমাদের আয়াতটি কুরআনকে আলাদা করে সেই নাম থেকে, যে নাম অস্বীকারকারীরা দিয়েছিল: ওয়ামা হুয়া বিকাওলি শা'ইর, কালীলাম মা তু'মিনূন। এটি কোনো কবির কথা নয়, তোমরা অল্পই বিশ্বাস করো। আরবিতে সাতটি শব্দ, মাঝখানে একটি থামার চিহ্ন। এক ভাগে অস্বীকার, অন্য ভাগে ভর্ৎসনা। মুয়াসসার ৬৯:৩৮ থেকে ৬৯:৪৩ পর্যন্ত এক বক্তব্য হিসেবে পড়ে, আর কবির কথার পর জুড়ে দেয়: যেমনটা তোমরা দাবি করো।"
          }
        ]
      },
      {
        "h": {
          "en": "A Messenger, Angelic or Human",
          "bn": "ফেরেশতা রাসূল, নাকি মানুষ রাসূল"
        },
        "p": [
          {
            "en": "Who is the noble Messenger of 69:40? Al-Qurtubi gives both sides. Al-Hasan, al-Kalbi and Muqatil say Jibril (Gabriel), with 81:19 and 81:20 as the evidence: it is the word of a noble messenger, possessed of power with the Lord of the Throne. The other side, also from al-Kalbi and from al-Qutabi, is Muhammad ﷺ, and the reason they give is our verse: and it is not the word of a poet. On that second view, 69:41 is itself the proof for how 69:40 is read.",
            "bn": "৬৯:৪০ আয়াতের সম্মানিত রাসূল কে? কুরতুবী দুই দিকই তুলে ধরেন। হাসান, কালবী ও মুকাতিলের মতে তিনি জিবরীল (আঃ)। দলিল ৮১:১৯ ও ৮১:২০: এটি এক সম্মানিত বার্তাবাহকের বাণী, যিনি আরশের অধিপতির কাছে শক্তির অধিকারী। অন্য মতে তিনি মুহাম্মাদ ﷺ। এ মতও কালবী থেকে বর্ণিত, সঙ্গে কুতাবী থেকেও। তাঁদের যুক্তি আমাদের আয়াতটিই: এটি কোনো কবির কথা নয়। এই দ্বিতীয় মতে ৬৯:৪০ কীভাবে পড়তে হবে, তার প্রমাণ ৬৯:৪১ নিজেই।"
          },
          {
            "en": "At-Tabari takes the second side: it is Muhammad ﷺ, who recites it to them. Al-Baghawi reads qawl here as recitation, the recitation of a noble Messenger, and names Muhammad ﷺ. Ibn Kathir names Muhammad ﷺ for this verse and Jibril for the matching words in at-Takwir, and his comment on 69:41 explains why both are possible: Allah attributes the word once to the angelic messenger and once to the human one, because each conveys from Allah what He entrusted to him of His revelation and speech.",
            "bn": "তাবারী দ্বিতীয় মত নেন: তিনি মুহাম্মাদ ﷺ, যিনি তাদের কাছে এটি তিলাওয়াত করেন। বাগাভী এখানে কাওল শব্দের অর্থ করেন তিলাওয়াত, অর্থাৎ এক সম্মানিত রাসূলের পাঠ, আর নাম নেন মুহাম্মাদ ﷺ-এর। ইবন কাসীর এ আয়াতে মুহাম্মাদ ﷺ-কে বোঝেন, আর সূরা তাকভীরের একই শব্দগুলোতে জিবরীল (আঃ)-কে। দুটোই কেন সম্ভব, ৬৯:৪১ আয়াতের ব্যাখ্যায় তিনি তা বলে দেন। আল্লাহ বাণীটিকে কোথাও ফেরেশতা রাসূলের দিকে, কোথাও মানুষ রাসূলের দিকে সম্পর্কিত করেছেন। কারণ দুজনই আল্লাহর অর্পিত ওহি ও কালাম তাঁর পক্ষ থেকে পৌঁছে দেন।"
          },
          {
            "en": "On one point the commentators consulted here do not differ: word of a messenger does not mean the messenger composed it. For al-Qurtubi the Qur'an is not the Messenger's own speech but the speech of Allah, and it is attributed to him because he recites it, conveys it and acts on it, as one says, this is the saying of Malik. The Muyassar puts it as the speech of Allah, recited by a Messenger of great honour and merit.",
            "bn": "এখানে যে তাফসীরগুলো দেখা হয়েছে, একটি বিষয়ে তাদের মধ্যে কোনো মতভেদ নেই: রাসূলের বাণী মানে রাসূল নিজে এটি রচনা করেছেন, তা নয়। কুরতুবীর মতে কুরআন রাসূলের নিজের কথা নয়, আল্লাহর কালাম। রাসূলের দিকে একে সম্পর্কিত করা হয়েছে, কারণ তিনি তা পাঠ করেন, পৌঁছে দেন এবং সে অনুযায়ী আমল করেন। ঠিক যেমন আমরা বলি, এটা মালিকের কথা। মুয়াসসার বলে, এটি আল্লাহর কালাম, যা পাঠ করেন অত্যন্ত সম্মানিত ও মর্যাদাবান এক রাসূল।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Poet's Making",
          "bn": "কবির রচনা নয়"
        },
        "p": [
          {
            "en": "At-Tabari glosses the first half plainly: this Qur'an is not the word of a poet, because Muhammad did not compose poetry well, so that you could say it is poetry. He adds that the people of interpretation said the same, and gives Qatada through his chain from Bishr, Yazid and Sa'id: Allah purified him from that and protected him. The reason at-Tabari gives sits in the man ﷺ. The charge could not stick to someone who could not compose verse well.",
            "bn": "প্রথম অংশের সোজা ব্যাখ্যা দেন তাবারী: এই কুরআন কোনো কবির কথা নয়, কারণ মুহাম্মাদ ﷺ ভালো কবিতা রচনা করতে পারতেন না যে তোমরা একে কবিতা বলবে। তিনি জানান, তাফসীরকারেরাও এ কথাই বলেছেন। তারপর বিশর, ইয়াযীদ ও সাঈদের সূত্রে কাতাদার কথা আনেন: আল্লাহ তাঁকে এ থেকে পবিত্র রেখেছেন ও রক্ষা করেছেন। তাবারী তাই কারণটা দেখান রাসূল ﷺ-এর নিজের মধ্যে। যিনি ভালো কবিতা রচনাই করতে পারতেন না, তাঁর গায়ে এই অভিযোগ টেকে না।"
          },
          {
            "en": "Al-Qurtubi gives a reason of another kind, located in the text rather than the man: because it differs from every kind of poetry. The two reasons do not compete. At-Tabari says the Messenger ﷺ was no poet; al-Qurtubi says the Qur'an is no poem. Either is enough to dismiss the label, and the verse itself states only the conclusion, leaving both reasons for its listeners to see.",
            "bn": "কুরতুবী অন্য ধরনের কারণ দেখান। তাঁর কারণ রাসূলের ব্যক্তিত্বে নয়, বাণীর ভেতরে: এটি সব ধরনের কবিতা থেকে আলাদা। দুই কারণের মধ্যে কোনো টানাপোড়েন নেই। তাবারী বলেন, রাসূল ﷺ কবি ছিলেন না। কুরতুবী বলেন, কুরআন কবিতা নয়। তকমাটা খারিজ করতে যেকোনো একটিই যথেষ্ট। আয়াত নিজে শুধু সিদ্ধান্তটুকু ঘোষণা করে, কারণ দুটো শ্রোতাদের নিজেদের চোখে দেখার জন্য রেখে দেয়।"
          },
          {
            "en": "As-Sa'di frames the verse as a defence: Allah cleared His Messenger of what his enemies threw at him, that he was a poet or a sorcerer. The Muyassar adds as you claim, which marks the poet charge as the deniers' own word. The verse does not quote them. It answers them, and the commentators supply the setting the answer assumes. At-Tabari names the addressees as the polytheists of Quraysh, who heard the Qur'an recited by the Messenger ﷺ and called it poetry.",
            "bn": "সা'দী আয়াতটিকে দেখেন এক জবাব হিসেবে: শত্রুরা আল্লাহর রাসূলের উপর যে অপবাদ ছুড়েছিল, যে তিনি কবি বা জাদুকর, আল্লাহ তাঁকে তা থেকে মুক্ত ঘোষণা করেছেন। মুয়াসসার জুড়ে দেয় 'যেমনটা তোমরা দাবি করো', অর্থাৎ কবি বলার অভিযোগটা অস্বীকারকারীদের নিজেদের কথা। আয়াত তাদের কথা উদ্ধৃত করে না, জবাব দেয়। জবাবের পেছনের পরিস্থিতিটা তাফসীরকারেরা পূরণ করেন। তাবারীর মতে সম্বোধিত লোকেরা কুরাইশের মুশরিক। তারা রাসূল ﷺ-এর মুখে কুরআন তিলাওয়াত শুনত আর একে কবিতা বলত।"
          }
        ]
      },
      {
        "h": {
          "en": "Little Belief, or None",
          "bn": "অল্প বিশ্বাস, নাকি একেবারেই না"
        },
        "p": [
          {
            "en": "Then the second half: qalilan ma tu'minun, little is what you believe. At-Tabari reads it at face value: you believe in it a little, and he says who is spoken to: this is an address from Allah to the polytheists of Quraysh. The Muyassar repeats the words without a gloss. So far the phrase could mean a real but meagre belief, and the question the commentators then take up is how much belief, if any, the word little is meant to leave standing.",
            "bn": "তারপর দ্বিতীয় অংশ: কালীলাম মা তু'মিনূন, তোমরা অল্পই বিশ্বাস করো। তাবারী একে আক্ষরিক অর্থে পড়েন: তোমরা এতে সামান্যই বিশ্বাস করো। কাকে বলা হচ্ছে তাও তিনি জানান: এটি কুরাইশের মুশরিকদের প্রতি আল্লাহর সম্বোধন। মুয়াসসার শব্দগুলো ব্যাখ্যা ছাড়াই আবার বলে। এ পর্যন্ত বাক্যটি এমন বিশ্বাস বোঝাতে পারে যা আছে, তবে খুবই কম। তাফসীরকারেরা এরপর যে প্রশ্ন তোলেন তা হলো, 'অল্প' শব্দটি আদৌ কোনো বিশ্বাস অবশিষ্ট রাখে কি না, রাখলে কতটুকু।"
          },
          {
            "en": "Al-Qurtubi, commenting on the next verse, treats ma as an extra particle in both qalilan ma tu'minun and qalilan ma tadhakkarun, so the sense is little do you believe and little do you remember. He then names that little: when they are asked who created them, they say Allah. He also rules out a grammatical alternative, reading ma with the verb as a verbal noun and qalilan as governed by what follows, because that would set part of a clause before the word that introduces it.",
            "bn": "কুরতুবী পরের আয়াতের আলোচনায় কালীলাম মা তু'মিনূন আর কালীলাম মা তাযাক্কারূন, দুই জায়গাতেই মা-কে অতিরিক্ত অব্যয় ধরেন। তাহলে অর্থ দাঁড়ায়: তোমরা অল্পই বিশ্বাস করো, অল্পই উপদেশ নাও। সেই অল্পটুকু কী, তিনি তাও বলেন। তাদের যখন জিজ্ঞেস করা হয় কে তাদের সৃষ্টি করেছে, তারা বলে: আল্লাহ। ব্যাকরণের আরেকটি সম্ভাব্য পাঠও তিনি বাতিল করেন। মা-কে ক্রিয়ার সঙ্গে মিলিয়ে ক্রিয়াবাচক বিশেষ্য ধরা আর কালীলান শব্দটিকে পরের অংশের অধীন ধরা চলে না, কারণ তাতে বাক্যাংশের একটি অংশ তার সূচক শব্দের আগে চলে আসে।"
          },
          {
            "en": "Al-Baghawi reads the same word the other way. By little, he says, Allah meant to deny their belief altogether, as you might say to someone who never visits, qallama ta'tina, you seldom come to us, when you mean you do not come at all. So the two readings stand side by side: al-Qurtubi's little is a small belief that exists, the acknowledgement of a Creator, while al-Baghawi's little is an idiom for none. Neither commentator answers the other, and both are kept here.",
            "bn": "বাগাভী একই শব্দ পড়েন উল্টো দিক থেকে। তাঁর মতে 'অল্প' বলে আল্লাহ তাদের বিশ্বাসকে পুরোপুরি অস্বীকার করেছেন। যেমন যে কখনো দেখা করতে আসে না, তাকে আপনি বলেন, কাল্লামা তা'তীনা, তুমি কালেভদ্রে আসো, অথচ বোঝাতে চান, তুমি আসোই না। দুই পাঠ তাই পাশাপাশি থাকে। কুরতুবীর 'অল্প' এমন সামান্য বিশ্বাস যা আসলেই আছে, স্রষ্টাকে স্বীকার করা। বাগাভীর 'অল্প' একটি বাগধারা, যার মানে একেবারেই নেই। কেউ কারও জবাব দেননি, আর এখানে দুটিই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "You or They: Two Readings",
          "bn": "তোমরা নাকি তারা: দুই কিরাআত"
        },
        "p": [
          {
            "en": "The last verb is also read two ways. Al-Qurtubi reports that Ibn Muhaysin, Ibn Kathir, Ibn 'Amir and Ya'qub read yu'minun with ya, they believe, and the matching verb of 69:42 with ya as well. The others read with ta, you, because the address runs on both sides: before it, tubsirun in 69:38, and after it, fa-ma minkum in 69:47. Al-Baghawi names Ibn Kathir, Ibn 'Amir and Ya'qub for the ya in both verbs and the rest for ta; he does not list Ibn Muhaysin.",
            "bn": "শেষ ক্রিয়াটিও দুইভাবে পড়া হয়। কুরতুবী জানান, ইবন মুহাইসিন, ইবন কাসীর, ইবন আমির ও কারী ইয়াকুব পড়েছেন ইয়া দিয়ে, ইউ'মিনূন, অর্থাৎ তারা বিশ্বাস করে। ৬৯:৪২ আয়াতের মিল-রাখা ক্রিয়াটিও তাঁরা ইয়া দিয়ে পড়েছেন। বাকিরা পড়েছেন তা দিয়ে, অর্থাৎ তোমরা। কারণ সম্বোধন দুই দিকেই চলছে। আগে ৬৯:৩৮ আয়াতে তুবসিরূন, পরে ৬৯:৪৭ আয়াতে ফামা মিনকুম। বাগাভী দুই ক্রিয়াতেই ইয়া-র জন্য নাম নেন ইবন কাসীর, ইবন আমির ও ইয়াকুবের, আর বাকিদের জন্য তা। ইবন মুহাইসিনের নাম তিনি আনেন না।"
          },
          {
            "en": "The Ibn Kathir in these lists is the Qur'an reader, not the commentator quoted elsewhere in this article. With ta, the deniers are spoken to; with ya, they are spoken about. The reproach is the same in either reading, and so is the question of how much belief the word little leaves them, on al-Qurtubi's gloss or al-Baghawi's. Only its direction changes. Al-Qurtubi's reason for ta is worth noticing, because it reads 69:41 as part of one sustained address that begins with an oath and runs on to 69:47.",
            "bn": "এই তালিকার ইবন কাসীর হলেন কুরআনের কারী, এ লেখার অন্য জায়গায় উদ্ধৃত তাফসীরকার নন। তা দিয়ে পড়লে অস্বীকারকারীদের সরাসরি বলা হচ্ছে। ইয়া দিয়ে পড়লে বলা হচ্ছে তাদের সম্পর্কে। ভর্ৎসনা দুই পাঠেই এক। কুরতুবীর ব্যাখ্যায় হোক বা বাগাভীর, 'অল্প' শব্দ তাদের জন্য কতটুকু বিশ্বাস রাখে, সে প্রশ্নও একই থাকে। বদলায় শুধু কথার দিক। তা-এর পক্ষে কুরতুবীর যুক্তিটা খেয়াল করার মতো। তিনি ৬৯:৪১ আয়াতকে দেখেন একটানা এক সম্বোধনের অংশ হিসেবে, যা শুরু হয় কসম দিয়ে আর চলে ৬৯:৪৭ পর্যন্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "What Kept Them From Seeing",
          "bn": "কী তাদের দেখতে দেয়নি"
        },
        "p": [
          {
            "en": "As-Sa'di explains what produced the charge, in terms that match the two verbs closing 69:41 and 69:42. What drove them to it, he says, was their lack of belief and of reflection. Had they believed and reflected, they would have known what benefits them and what harms them. Among that, they would have looked at the condition of Muhammad ﷺ and watched his qualities and his character, and seen something like the sun, showing them that he is truly the Messenger of Allah.",
            "bn": "অভিযোগটা জন্ম নিল কোথা থেকে, সা'দী তা ব্যাখ্যা করেন। তাঁর ব্যাখ্যা মিলে যায় সেই দুই ক্রিয়ার সঙ্গে, যা দিয়ে ৬৯:৪১ ও ৬৯:৪২ শেষ হয়। তাঁর মতে তাদের এ পথে ঠেলে দিয়েছিল ঈমানের অভাব আর উপদেশ গ্রহণের অভাব। তারা যদি বিশ্বাস করত, ভেবে দেখত, তবে বুঝত কী তাদের উপকার করে আর কী ক্ষতি। তখন তারা মুহাম্মাদ ﷺ-এর অবস্থা দেখত, তাঁর গুণ আর চরিত্র মন দিয়ে লক্ষ করত। আর দেখতে পেত সূর্যের মতো স্পষ্ট এক বিষয়, যা বলে দেয় তিনি সত্যিই আল্লাহর রাসূল।"
          },
          {
            "en": "His point turns the verse's reproach into an explanation. On his reading, the little belief named at the end of the verse is what produced the charge named at its start: a heart that had believed would have looked, and looking would have settled the matter. The Muyassar closes the passage with what the Qur'an is: it is the speech of the Lord of the worlds, which He sent down on His Messenger Muhammad ﷺ. The companion charge of the soothsayer in 69:42 belongs to its own verse and is left there.",
            "bn": "সা'দীর কথায় আয়াতের ভর্ৎসনাটাই হয়ে ওঠে ব্যাখ্যা। তাঁর পাঠে আয়াতের শেষে যে অল্প বিশ্বাসের কথা, সেটাই জন্ম দিয়েছে শুরুর অভিযোগটিকে। যে হৃদয় বিশ্বাস করত, সে তাকিয়ে দেখত, আর তাকিয়ে দেখলেই বিষয়টা মিটে যেত। কুরআন আসলে কী, সে কথা বলে মুয়াসসার অংশটি শেষ করে: এটি বিশ্বজগতের রবের কালাম, যা তিনি তাঁর রাসূল মুহাম্মাদ ﷺ-এর উপর নাজিল করেছেন। এর সঙ্গী অভিযোগটি, অর্থাৎ গণক বলা, ৬৯:৪২ আয়াতের বিষয়। সে আলোচনা সেখানেই থাকছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Pattern in At-Takwir",
          "bn": "সূরা তাকভীরে একই ধাঁচ"
        },
        "p": [
          {
            "en": "Ibn Kathir sets 81:19 to 81:25 beside this passage. There the noble messenger possessed of power, obeyed and trustworthy, is Jibril; then 81:22 says your companion is not a madman, meaning Muhammad ﷺ; 81:23 that he saw him on the clear horizon, meaning Muhammad ﷺ saw Jibril in the form Allah created him in; 81:24 that he is not suspect concerning the unseen; and 81:25 that it is not the word of an outcast devil. Then he writes: and likewise He said here, and quotes our verse.",
            "bn": "ইবন কাসীর এ অংশের পাশে রাখেন ৮১:১৯ থেকে ৮১:২৫ আয়াত। সেখানে শক্তিশালী, মান্য ও বিশ্বস্ত সম্মানিত বার্তাবাহক হলেন জিবরীল (আঃ)। তারপর ৮১:২২ বলে, তোমাদের সঙ্গী পাগল নন, অর্থাৎ মুহাম্মাদ ﷺ। ৮১:২৩ বলে, তিনি তাঁকে স্পষ্ট দিগন্তে দেখেছেন, অর্থাৎ আল্লাহ জিবরীলকে যে আকৃতিতে সৃষ্টি করেছেন, মুহাম্মাদ ﷺ তাঁকে সেই আকৃতিতে দেখেছেন। ৮১:২৪ বলে, অদৃশ্যের ব্যাপারে তিনি সন্দেহভাজন নন। আর ৮১:২৫ বলে, এটি বিতাড়িত শয়তানের কথা নয়। তারপর তিনি লেখেন: এখানেও তিনি এভাবেই বলেছেন, আর আমাদের আয়াতটি উদ্ধৃত করেন।"
          },
          {
            "en": "The Arabic of 81:19 matches 69:40 word for word, innahu la-qawlu rasulin karim, and in both places a run of denials follows. What is denied differs: there a madman and a devil, here a poet and a soothsayer. On narrations, none of the commentaries consulted for this verse attaches a hadith or an occasion of revelation to it, and Ibn Kathir's comment on 69:38 to 69:43 cites none, so no hadith is quoted in this article.",
            "bn": "৮১:১৯ আয়াতের আরবি হুবহু ৬৯:৪০ আয়াতের মতো, ইন্নাহূ লাকাওলু রাসূলিন কারীম। দুই জায়গাতেই এরপর একের পর এক অস্বীকার আসে। তফাত শুধু কী অস্বীকার করা হচ্ছে তাতে। সেখানে পাগল আর শয়তান, এখানে কবি আর গণক। বর্ণনার কথা বললে, এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই আয়াতটির সঙ্গে কোনো হাদিস বা শানে নুযূল যুক্ত করেনি। ৬৯:৩৮ থেকে ৬৯:৪৩ আয়াতের ব্যাখ্যায় ইবন কাসীরও কোনো হাদিস আনেননি। তাই এ লেখায় কোনো হাদিস উদ্ধৃত করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Spoken First to Quraysh",
          "bn": "প্রথম শ্রোতা কুরাইশ"
        },
        "p": [
          {
            "en": "This needs saying plainly. The you of tu'minun is, in at-Tabari's words, the polytheists of Quraysh, the people who heard the Messenger ﷺ recite and called him a poet. The verse speaks only of what it names: a charge made then and Allah's answer to it. It licenses nothing against any living person or community. It names no one today as a denier, and it gives no reader a word to throw at a neighbour who believes differently. Its subject is the Qur'an itself and where that word comes from.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। তাবারীর ভাষায় তু'মিনূন-এর 'তোমরা' হলো কুরাইশের মুশরিকরা, যারা রাসূল ﷺ-এর তিলাওয়াত শুনে তাঁকে কবি বলেছিল। আয়াতটি যা বর্ণনা করে, ঠিক তা-ই বর্ণনা করে: তখনকার একটি অভিযোগ আর তার উপর আল্লাহর জবাব। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। আজকের কাউকে সে অস্বীকারকারী বলে চিহ্নিত করে না। ভিন্ন বিশ্বাসের প্রতিবেশীর দিকে ছুড়ে মারার মতো কোনো কথাও পাঠকের হাতে তুলে দেয় না। এর বিষয় কুরআন নিজে, আর এই বাণী কোথা থেকে আসে।"
          },
          {
            "en": "What the verse can do for a reader now is narrower and harder. Al-Qurtubi's little was a belief that stopped at the Creator: they would say Allah when asked who created them, and on his gloss that was the whole of it. A reader can hold the correct label, revelation from the Lord of the worlds, as 69:43 calls it, and yet let that belief stay small, admired in recitation and left out of the day. The verse's reproach was aimed at others first, but every reader can apply its measure to their own belief.",
            "bn": "আজকের পাঠকের কাছে আয়াতটির দাবি আরও নির্দিষ্ট, আরও কঠিন। কুরতুবীর 'অল্প' ছিল এমন বিশ্বাস, যা স্রষ্টা পর্যন্ত গিয়ে থেমে যায়। কে সৃষ্টি করেছে জিজ্ঞেস করলে তারা বলত আল্লাহ, আর তাঁর ব্যাখ্যায় বিশ্বাস ছিল ওইটুকুই। পাঠক ঠিক নামটাই মুখে রাখতে পারেন, ৬৯:৪৩ যেমন বলে, বিশ্বজগতের রবের কাছ থেকে নাজিল হওয়া বাণী। তবু সেই বিশ্বাস ছোট থেকে যেতে পারে: তিলাওয়াতে মুগ্ধতা আছে, অথচ দিনের কাজে তার জায়গা নেই। আয়াতের ভর্ৎসনা প্রথমে অন্যদের দিকে ছিল, কিন্তু তার মাপকাঠিতে প্রত্যেক পাঠক নিজের বিশ্বাস মেপে দেখতে পারেন।"
          },
          {
            "en": "So the seven words hold two things. There is a verdict on the Qur'an: not a poet's making, whether the reason given is at-Tabari's, that the Messenger ﷺ was no poet, or al-Qurtubi's, that the Qur'an is unlike every kind of poetry. And there is a question of degree, which al-Qurtubi and al-Baghawi answer differently: a little that exists, or a little that means none. The verse settles the verdict. The question of degree is left for each reader to answer, quietly, about their own belief.",
            "bn": "সাতটি শব্দে তাই দুটি জিনিস আছে। একটি কুরআন সম্পর্কে রায়: এটি কবির রচনা নয়। কারণ তাবারীর মতো বলুন, রাসূল ﷺ কবি ছিলেন না, কিংবা কুরতুবীর মতো, কুরআন সব ধরনের কবিতা থেকে আলাদা, রায় একই। অন্যটি মাত্রার প্রশ্ন, যার জবাব কুরতুবী আর বাগাভী দেন ভিন্নভাবে: এমন অল্প যা আছে, নাকি এমন অল্প যার মানে একেবারেই নেই। রায়ের মীমাংসা আয়াত নিজেই করে দিয়েছে। মাত্রার প্রশ্নের জবাব প্রত্যেক পাঠক নিজের বিশ্বাস নিয়ে চুপচাপ নিজেই দেবেন।"
          }
        ]
      }
    ]
  },
  "69:43": {
    "sections": [
      {
        "h": {
          "en": "Four Words That Name It",
          "bn": "চার শব্দে আসল পরিচয়"
        },
        "p": [
          {
            "en": "Surah al-Haqqah has sworn by what its hearers see and what they do not see, said at 69:40 that this is the word of a noble messenger, and then refused two labels in 69:41 and 69:42: not the word of a poet, not the word of a soothsayer. Our verse answers with the name the speech gives itself: tanzilun min rabbi al-'alamin, a sending-down from the Lord of the worlds. Four Arabic words, with no verb and no stated subject, settle what the two denials left open.",
            "bn": "সূরা আল-হাক্কাহ আগে কসম করেছে শ্রোতারা যা দেখে আর যা দেখে না তার নামে। ৬৯:৪০ আয়াতে বলেছে, এ এক সম্মানিত রাসূলের বাণী। তারপর ৬৯:৪১ ও ৬৯:৪২ আয়াতে দুটি তকমা নাকচ করেছে: এ কবির কথা নয়, গণকের কথাও নয়। আমাদের আয়াত এবার কালামটির নিজের দেওয়া পরিচয় জানায়: তানযীলুম মির রাব্বিল আলামীন, বিশ্বজগতের রবের কাছ থেকে নাযিল করা। মাত্র চারটি আরবি শব্দ। ক্রিয়া নেই, কর্তাও উল্লেখ নেই। তবু দুই অস্বীকারের পর যে প্রশ্ন খোলা ছিল, তার মীমাংসা এখানেই হয়ে যায়।"
          },
          {
            "en": "Tanzil shares its root, n-z-l, with the verbs the commentators use to explain it. At-Tabari writes nazala 'alayh, it came down upon him, and the Muyassar writes anzalahu 'ala rasulihi Muhammad, which He sent down upon His Messenger Muhammad ﷺ. The preposition min, from, names the source, and the source is named by a title rather than a proper name: Rabb al-'alamin, the Lord of the worlds. The verse says where the Qur'an came from, and in saying so it says where it did not come from.",
            "bn": "তানযীল শব্দের ধাতু ন-য-ল। তাফসীরকারেরা এর ব্যাখ্যাতেও এই ধাতুর ক্রিয়াই ব্যবহার করেন। তাবারী লেখেন নাযালা আলাইহি, তাঁর উপর নেমে এসেছে। মুয়াসসার লেখে আনযালাহু আলা রাসূলিহী মুহাম্মাদ, যা তিনি তাঁর রাসূল মুহাম্মাদ ﷺ-এর উপর নাযিল করেছেন। মিন অব্যয়টি উৎস জানায়, আর সেই উৎসকে চেনানো হয়েছে কোনো নাম দিয়ে নয়, একটি উপাধি দিয়ে: রাব্বুল আলামীন, বিশ্বজগতের রব। আয়াতটি বলে দেয় কুরআন কোথা থেকে এসেছে। আর সেটা বলতে গিয়েই বলে দেয়, কোথা থেকে আসেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Supplying the Unstated Subject",
          "bn": "উহ্য কর্তার খোঁজে"
        },
        "p": [
          {
            "en": "Al-Qurtubi supplies the missing subject in two words: huwa tanzil, it is a sending-down. Then he says what the phrase is joined to. It is, he writes, a conjunction on innahu la-qawlu rasulin karim in 69:40, so that the two verses read as one statement: it is the word of a noble messenger, and it is a sending-down from the Lord of the worlds. On his reading the denials of 69:41 and 69:42 stand between two halves of a single description, and our verse completes what 69:40 began.",
            "bn": "কুরতুবী দুই শব্দে উহ্য কর্তাটি বসিয়ে দেন: হুয়া তানযীল, এটি নাযিল করা বাণী। তারপর জানান, বাক্যাংশটি কার সঙ্গে যুক্ত। তাঁর মতে এটি ৬৯:৪০ আয়াতের ইন্নাহূ লাকাওলু রাসূলিন কারীম-এর উপর সংযোজিত। ফলে দুই আয়াত মিলে একটাই বক্তব্য: এ এক সম্মানিত রাসূলের বাণী, আর এ বিশ্বজগতের রবের কাছ থেকে নাযিল করা। এভাবে পড়লে ৬৯:৪১ ও ৬৯:৪২ আয়াতের দুই অস্বীকার একই বর্ণনার দুই অংশের মাঝখানে দাঁড়িয়ে থাকে। ৬৯:৪০ যে কথা শুরু করেছিল, আমাদের আয়াত তা পূর্ণ করে।"
          },
          {
            "en": "At-Tabari ties the words to a different neighbour. His comment opens: wa-lakinnahu tanzilun min rabbi al-'alamin, but rather it is a sending-down from the Lord of the worlds, which came down upon him. The word he supplies, lakin, but rather, links the verse to the denials just before it: not a poet's word, not a soothsayer's, but a sending-down. Al-Jalalayn has the same turn, rather it is a revelation from the Lord of the worlds, and the Muyassar closes its paraphrase of 69:38 to 69:43 with wa-lakinnahu kalamu rabbi al-'alamin, but it is the speech of the Lord of the worlds.",
            "bn": "তাবারী আয়াতটিকে জোড়েন অন্য প্রতিবেশীর সঙ্গে। তাঁর ব্যাখ্যা শুরু হয় এভাবে: ওয়া লাকিন্নাহূ তানযীলুম মির রাব্বিল আলামীন, বরং এটি বিশ্বজগতের রবের কাছ থেকে নাযিল করা, যা তাঁর উপর নেমে এসেছে। তিনি যে শব্দটি যোগ করেন, লাকিন বা বরং, তা আয়াতটিকে ঠিক আগের দুই অস্বীকারের সঙ্গে বেঁধে দেয়। কবির কথা নয়, গণকের কথা নয়, বরং নাযিল করা বাণী। জালালাইনেও একই মোড়: বরং এটি বিশ্বজগতের রবের কাছ থেকে নাযিল করা। মুয়াসসার ৬৯:৩৮ থেকে ৬৯:৪৩ আয়াতের ভাবার্থ শেষ করে ওয়া লাকিন্নাহূ কালামু রাব্বিল আলামীন বলে, অর্থাৎ বরং এটি বিশ্বজগতের রবের কালাম।"
          },
          {
            "en": "The two links do not compete. Al-Qurtubi's ties the verse back to the affirmation in 69:40, at-Tabari's to the denials just before it, and a verse placed where this verse stands can carry both. With al-Qurtubi, the passage says twice what the Qur'an is; with at-Tabari, it sets the true name against two false ones. Either way the supplied word is slight, huwa or lakinnahu, and the weight of the verse falls on what follows it: where the speech came from.",
            "bn": "দুই সংযোগের মধ্যে কোনো বিরোধ নেই। কুরতুবী আয়াতটিকে পেছনে ৬৯:৪০ আয়াতের ইতিবাচক ঘোষণার সঙ্গে জোড়েন, তাবারী জোড়েন ঠিক আগের দুই অস্বীকারের সঙ্গে। যে আয়াত এই জায়গায় বসে আছে, সে দুটো ভারই বইতে পারে। কুরতুবীর মতো পড়লে অংশটি দুবার জানায় কুরআন আসলে কী। তাবারীর মতো পড়লে দুটি ভুল নামের সামনে আসল নামটি দাঁড় করায়। যেভাবেই পড়ি, যোগ করা শব্দটি ছোট, হুয়া কিংবা লাকিন্নাহূ। আয়াতের আসল ভার পড়ে তার পরের অংশে: এই কালাম এসেছে কোথা থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Carried, Not Composed",
          "bn": "বহন করা, রচনা নয়"
        },
        "p": [
          {
            "en": "This is where 69:43 does its main work in the passage. Calling the Qur'an the word of a messenger in 69:40 could, heard alone, sound like a claim of authorship. Ibn Kathir explains the description: it carries the meaning of conveying, because the duty of a messenger is to convey from the sender. Who that messenger is, angel or Prophet, was taken up at 69:41 and is not repeated here. What matters for our verse is Ibn Kathir's reason, and the word with which he moves on to it: thus.",
            "bn": "এ অংশে ৬৯:৪৩ আয়াতের মূল কাজটা এখানেই। ৬৯:৪০ আয়াতে কুরআনকে এক রাসূলের বাণী বলা হয়েছে। আলাদা করে শুনলে মনে হতে পারে, রচয়িতা বুঝি তিনিই। ইবন কাসীর এই বর্ণনার অর্থ খুলে বলেন: এতে আছে পৌঁছে দেওয়ার ভাব, কারণ রাসূলের দায়িত্বই হলো প্রেরকের পক্ষ থেকে পৌঁছে দেওয়া। সেই রাসূল ফেরেশতা না নবী, সে আলোচনা ৬৯:৪১ আয়াতে হয়ে গেছে, এখানে আর তোলা হচ্ছে না। আমাদের আয়াতের জন্য জরুরি হলো ইবন কাসীরের যুক্তিটি, আর যে শব্দ দিয়ে তিনি এই আয়াতে পৌঁছান: সুতরাং।"
          },
          {
            "en": "His reason is that each messenger conveys from Allah what has been entrusted to him of Allah's revelation and speech. Thus, he writes, Allah says: tanzilun min rabbi al-'alamin. Maududi, in Tafhim al-Qur'an, asks the same question outright: in what sense is the Qur'an called the word of Muhammad ﷺ here and of Jibril (AS) in at-Takwir? The people, he answers, heard it recited by the tongue of the Prophet ﷺ, and the Prophet ﷺ heard it by the tongue of Jibril (AS), so in a sense it was the word of each.",
            "bn": "তাঁর যুক্তি হলো, প্রত্যেক রাসূলই আল্লাহর কাছ থেকে সেটুকু পৌঁছে দেন, আল্লাহর ওহী ও কালামের যতটুকু তাঁর কাছে আমানত রাখা হয়েছে। সুতরাং, তিনি লেখেন, আল্লাহ বলেছেন: তানযীলুম মির রাব্বিল আলামীন। মওদূদী তাফহীমুল কুরআনে প্রশ্নটা সরাসরি তোলেন। এখানে কুরআনকে মুহাম্মাদ ﷺ-এর বাণী আর সূরা আত-তাকভীরে জিবরীল (আঃ)-এর বাণী বলা হয়েছে কোন অর্থে? তাঁর জবাব: মানুষ এটি শুনেছে নবী ﷺ-এর মুখে, আর নবী ﷺ শুনেছেন জিবরীল (আঃ)-এর মুখে। তাই এক অর্থে এটি দুজনেরই বাণী।"
          },
          {
            "en": "But a little further on, Maududi notes, the passage states outright that it is a revelation from the Lord of the worlds. He then draws a point from the title itself: the word Messenger shows that the speech belongs to neither of them, and that they presented it as messengers of the One who sent it down. Ibn Kathir's conveying and Maududi's title reach the same place by different routes, and our verse is where they meet. A messenger's word is a message. Our verse names its sender.",
            "bn": "তবে মওদূদী দেখান, এর একটু পরেই অংশটি স্পষ্ট বলে দিয়েছে: এটি বিশ্বজগতের রবের কাছ থেকে নাযিল করা। তারপর তিনি উপাধিটি থেকেই একটি কথা বের করেন। রাসূল শব্দটিই জানিয়ে দেয়, কালামটি তাঁদের কারও নিজের নয়। তাঁরা এটি পেশ করেছেন যিনি নাযিল করেছেন তাঁর বার্তাবাহক হিসেবে। ইবন কাসীরের পৌঁছে দেওয়ার কথা আর মওদূদীর উপাধির যুক্তি দুই পথে এসে এক জায়গায় মেলে, আর সেই জায়গাটি আমাদের আয়াত। রাসূলের বাণী মানে বার্তা। আর আমাদের আয়াত সেই বার্তার প্রেরকের নাম জানায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the First Hearers Knew",
          "bn": "প্রথম শ্রোতারা যা জানত"
        },
        "p": [
          {
            "en": "Maududi's note on the oath of 69:38 and 69:39 lists what the people of Makkah could see for themselves, and several of his points bear on the claim our verse makes. The man presenting the speech was known to all of them; everyone knew him as the best of their people in conduct, and no one could expect such a man to forge a lie and attribute it to Allah, Lord of the worlds. The title Maududi reaches for there is the title of our verse.",
            "bn": "৬৯:৩৮ ও ৬৯:৩৯ আয়াতের কসম প্রসঙ্গে মওদূদী একটি তালিকা দেন: মক্কার মানুষ নিজের চোখে কী কী দেখতে পাচ্ছিল। তার কয়েকটি কথা সরাসরি আমাদের আয়াতের দাবির সঙ্গে জড়িত। যিনি কালামটি পেশ করছিলেন, তাঁকে সবাই চিনত। সবাই জানত, চরিত্রে তিনি তাদের জাতির সেরা মানুষ। এমন মানুষ মিথ্যা বানিয়ে বিশ্বজগতের রব আল্লাহর নামে চালিয়ে দেবেন, এমনটা কেউ আশা করতে পারত না। লক্ষ করুন, মওদূদী সেখানে আল্লাহর যে উপাধি ব্যবহার করেন, সেটা আমাদের আয়াতেরই উপাধি।"
          },
          {
            "en": "Two more of his points concern the speech itself. The language the Prophet ﷺ used in his own speech, Maududi writes, differed greatly in literary beauty and merit from the language of the Qur'an, so that no Arabic speaker who heard both could say they came from the same person. And until the day before his claim, Makkah had never heard from him anything of the Qur'an's themes, nor knew of any means by which he could have learned them. These are Maududi's arguments, reported as his. The verse itself does not argue; it states the conclusion: tanzil.",
            "bn": "আরও দুটি কথা খোদ কালাম নিয়ে। মওদূদী লেখেন, নবী ﷺ নিজে যে ভাষায় কথা বলতেন, সাহিত্যের সৌন্দর্য আর মানে তা কুরআনের ভাষা থেকে অনেক আলাদা ছিল। দুটোই শুনেছে এমন কোনো আরবিভাষী বলতে পারত না যে দুটো একই মানুষের মুখ থেকে এসেছে। আর নবুওয়াতের দাবির আগের দিন পর্যন্ত মক্কাবাসী তাঁর মুখে কুরআনের বিষয়গুলোর কিছুই শোনেনি। এসব জানার কোনো উপায় তাঁর ছিল বলেও তারা জানত না। এগুলো মওদূদীর যুক্তি, তাঁর নামেই বলা হলো। আয়াত নিজে যুক্তি দেয় না, সিদ্ধান্তটা জানিয়ে দেয়: তানযীল।"
          }
        ]
      },
      {
        "h": {
          "en": "Speech That Shows Its Speaker",
          "bn": "কালামই চেনায় বক্তাকে"
        },
        "p": [
          {
            "en": "As-Sa'di draws out what the name in our verse implies about the speech. What the Messenger ﷺ brought is the sending-down of the Lord of the worlds, and it does not befit it to be the word of human beings. It is, rather, speech that points to the greatness of Him who spoke it, to the majesty of His attributes, to the perfection of His tarbiya, His nurturing care, of His servants, and to His highness above His servants. On his reading, the speech is itself the evidence for each of these.",
            "bn": "আমাদের আয়াতের এই নাম কালামটি সম্পর্কে কী জানায়, সা'দী তা খুলে বলেন। রাসূল ﷺ যা এনেছেন, তা বিশ্বজগতের রবের নাযিল করা বাণী। মানুষের কথা হওয়া এর সঙ্গে মানায় না। বরং এ এমন কালাম, যা দেখিয়ে দেয় যিনি এটি বলেছেন তাঁর মহত্ত্ব, তাঁর গুণাবলির মর্যাদা, বান্দাদের প্রতি তাঁর তারবিয়া বা লালন-পালনের পূর্ণতা, আর বান্দাদের উপরে তাঁর সমুন্নত অবস্থান। তাঁর পড়ায় কালামটিই এই প্রতিটি কথার সাক্ষী।"
          },
          {
            "en": "His four points are worth holding apart. Greatness and majesty concern the Speaker; nurture and highness concern His relation to those who receive the speech, and they sit together in his sentence: He who cares for His servants is also above them. As-Sa'di offers this as what the Qur'an indicates, and this article goes no further than his wording into the wider discussions that theologians have held about Allah's speech. His sentence gives the reader enough: a way of hearing the Qur'an that leads back to its Speaker.",
            "bn": "তাঁর চারটি কথা আলাদা করে দেখার মতো। মহত্ত্ব আর মর্যাদা বক্তার নিজের সঙ্গে জড়িত। লালন-পালন আর সমুন্নত অবস্থান জড়িত যারা কালামটি পায় তাদের সঙ্গে তাঁর সম্পর্কে। এ দুটি তাঁর বাক্যে পাশাপাশি বসে আছে: যিনি বান্দাদের যত্ন নেন, তিনিই তাদের উপরে। সা'দী এটাকে কুরআনের দেওয়া ইঙ্গিত হিসেবে পেশ করেন। আল্লাহর কালাম নিয়ে কালামশাস্ত্রবিদদের বড় আলোচনায় এ লেখা তাঁর শব্দের বাইরে যাচ্ছে না। তাঁর বাক্য পাঠককে যা দেয়, তা-ই যথেষ্ট: কুরআন শোনার এমন এক ধরন, যা শ্রোতাকে বক্তার কাছে ফিরিয়ে নেয়।"
          },
          {
            "en": "Why the Lord of the worlds, rather than another of Allah's names? The commentaries fetched for this verse do not stop to ask. As-Sa'di's line on the perfection of His nurture is the nearest they come, and he does not tie it to the word rabb himself, so this article builds no explanation from the word. Ibn Kathir's translation renders the title the Lord of all that exists, which at least makes plain its reach: the hearers who were refusing the speech in 69:41 and 69:42 were among the worlds whose Lord sent it.",
            "bn": "অন্য কোনো নাম নয়, বিশ্বজগতের রব কেন? এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, সেগুলো এ প্রশ্নে থামে না। সবচেয়ে কাছাকাছি সা'দীর লালন-পালনের পূর্ণতার কথা। তবে তিনি নিজে সেটাকে রব শব্দের সঙ্গে জোড়েননি, তাই এ লেখাও শব্দটি থেকে কোনো ব্যাখ্যা দাঁড় করাচ্ছে না। ইবন কাসীরের ইংরেজি অনুবাদে উপাধিটি এসেছে সমস্ত অস্তিত্বের রব হিসেবে। এতে অন্তত তার পরিধি স্পষ্ট হয়: ৬৯:৪১ ও ৬৯:৪২ আয়াতে যে শ্রোতারা কালামটি অস্বীকার করছিল, তারাও সেই জগতেরই অংশ, যার রব এটি নাযিল করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Report From 'Umar's Past",
          "bn": "উমর (রাঃ)-এর অতীতের এক বর্ণনা"
        },
        "p": [
          {
            "en": "Under this verse Ibn Kathir relays a report from Imam Ahmad, through Shurayh ibn 'Ubayd Allah, from 'Umar ibn al-Khattab. Its subject is a time before 'Umar accepted Islam, when he heard the Prophet ﷺ recite Surah al-Haqqah, and the denials of 69:41 and 69:42 met what he himself was thinking as he listened. Ibn Kathir counts it among the causes that Allah made effective in 'Umar's guidance. He gives the report no grading, and none is given here.",
            "bn": "এ আয়াতের অধীনে ইবন কাসীর ইমাম আহমাদের সূত্রে একটি বর্ণনা আনেন, যা শুরাইহ ইবন উবাইদুল্লাহর মাধ্যমে উমর ইবনুল খাত্তাব (রাঃ) থেকে এসেছে। এর বিষয় উমর (রাঃ)-এর ইসলাম গ্রহণের আগের একটি সময়। তখন তিনি নবী ﷺ-কে সূরা আল-হাক্কাহ পড়তে শোনেন, আর ৬৯:৪১ ও ৬৯:৪২ আয়াতের দুই অস্বীকার তাঁর মনের তখনকার ভাবনার সামনে এসে দাঁড়ায়। ইবন কাসীর একে সেসব কারণের মধ্যে গণ্য করেন, যেগুলোকে আল্লাহ উমর (রাঃ)-এর হিদায়াতে কার্যকর করেছিলেন। তিনি বর্ণনাটির কোনো মান উল্লেখ করেননি, এখানেও করা হচ্ছে না।"
          },
          {
            "en": "Two cautions follow. The report is not an occasion of revelation: it describes the surah being recited, not being sent down, and Ibn Kathir does not present it as the cause of the verse. And since it reaches us here only through Ahmad's chain as Ibn Kathir relays it, nothing in this article is built on it. As for sound hadith, none of the commentaries fetched for this verse attaches a hadith to it, so none is quoted here.",
            "bn": "এ থেকে দুটি সতর্কতা আসে। বর্ণনাটি শানে নুযূল নয়। এতে সূরাটি পড়ার কথা আছে, নাযিল হওয়ার কথা নেই, আর ইবন কাসীরও একে আয়াতের নাযিলের কারণ হিসেবে পেশ করেন না। তা ছাড়া এখানে এটি পৌঁছেছে কেবল ইবন কাসীরের উদ্ধৃত আহমাদের সনদে, তাই এ লেখার কোনো কথা এর উপর দাঁড়িয়ে নেই। আর সহীহ হাদীসের কথা: এ আয়াতের জন্য দেখা কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এ লেখায় কোনো হাদীস উদ্ধৃত হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Answering a Charge of Its Day",
          "bn": "সেকালের এক অভিযোগের জবাব"
        },
        "p": [
          {
            "en": "The labels our verse corrects were a charge made by particular people at a particular time. Maududi notes that it was Muhammad ﷺ, not Jibril (AS), whom the disbelievers of Makkah branded a poet and a soothsayer. The verse answers that charge, made then by the people of Makkah who heard him. It licenses nothing against any living person or community, names no one today as a denier, and gives no reader a label to throw at a neighbour who believes differently. Its subject is the Qur'an and where it came from.",
            "bn": "আমাদের আয়াত যে তকমাগুলো শুধরে দেয়, সেগুলো ছিল নির্দিষ্ট সময়ে নির্দিষ্ট কিছু মানুষের তোলা অভিযোগ। মওদূদী লক্ষ করেন, মক্কার কাফেররা কবি আর গণক বলে দাগিয়েছিল মুহাম্মাদ ﷺ-কে, জিবরীল (আঃ)-কে নয়। আয়াতটি সেই অভিযোগের জবাব, যা তুলেছিল তখনকার মক্কাবাসী, যারা তাঁর মুখে কুরআন শুনেছিল। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজ কাউকে অস্বীকারকারী বলে চিহ্নিত করে না, ভিন্ন বিশ্বাসের প্রতিবেশীর দিকে ছুঁড়ে মারার মতো কোনো তকমাও পাঠকের হাতে তুলে দেয় না। এর বিষয় কুরআন নিজে, আর কুরআন কোথা থেকে এসেছে।"
          },
          {
            "en": "The verse also hands on to what follows. At-Tabari runs straight from it into the next verse without a pause, and 69:44 to 69:47 go on to say what would follow if the Messenger had invented sayings and attributed them to Allah. Those verses have their own explanation and are left to it. At 69:48 the passage turns to what the Qur'an does for those who guard themselves, a reminder for the muttaqin, and 69:51 closes on its being certain truth.",
            "bn": "আয়াতটি পরের অংশের হাতেও কথা তুলে দেয়। তাবারী কোনো বিরতি ছাড়াই এ আয়াত থেকে সোজা পরের আয়াতে চলে যান। ৬৯:৪৪ থেকে ৬৯:৪৭ আয়াত জানায়, রাসূল যদি নিজে কিছু কথা বানিয়ে আল্লাহর নামে চালাতেন, তবে কী হতো। সেসব আয়াতের ব্যাখ্যা তাদের নিজেদের জায়গায়, এখানে তোলা হচ্ছে না। ৬৯:৪৮ আয়াতে অংশটি দেখায়, যারা নিজেকে বাঁচিয়ে চলে তাদের জন্য কুরআন কী করে: মুত্তাকীদের জন্য উপদেশ। আর ৬৯:৫১ আয়াত শেষ হয় এ কথায় যে এটি নিশ্চিত সত্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Listening as the Addressed",
          "bn": "সম্বোধিত হয়ে শোনা"
        },
        "p": [
          {
            "en": "For a reader now, the verse settles a question before any other is asked. Whatever the Qur'an says about prayer, patience or the Last Day, it says as a sending-down from the Lord of the worlds, which is why its first hearers could not file it under poetry and walk away. The same temptation takes quieter forms today: hearing it as beautiful sound, as heritage, or as a store of quotations. Each keeps the Speaker at a distance.",
            "bn": "আজকের পাঠকের জন্য আয়াতটি অন্য সব প্রশ্নের আগে একটি প্রশ্নের মীমাংসা করে দেয়। নামায, সবর কিংবা আখিরাত, কুরআন যা নিয়েই কথা বলুক, বলে বিশ্বজগতের রবের নাযিল করা বাণী হিসেবে। এ কারণেই প্রথম শ্রোতারা একে কবিতার খাতায় তুলে রেখে চলে যেতে পারেনি। একই প্রলোভন আজ আসে আরও নিঃশব্দে। কেউ শোনে মধুর সুর হিসেবে, কেউ ঐতিহ্য হিসেবে, কেউ উদ্ধৃতির ভাণ্ডার হিসেবে। প্রতিটিই বক্তাকে দূরে সরিয়ে রাখে।"
          },
          {
            "en": "As-Sa'di's reading points the other way. If the speech shows the greatness of the One who spoke it and His care for His servants, then reading it is a way of coming to know Him, and the fitting posture is that of someone being addressed. The reader meets the same title in al-Fatihah, al-hamdu lillahi rabbi al-'alamin, at 1:2. Our verse adds that the Lord praised there is also the One whose speech is being recited, and the praise and the listening belong together.",
            "bn": "সা'দীর পড়া উল্টো দিকে নিয়ে যায়। কালামটি যদি বক্তার মহত্ত্ব আর বান্দাদের প্রতি তাঁর যত্ন দেখিয়ে দেয়, তবে কুরআন পড়া মানে তাঁকে চেনার একটা পথ। তখন পাঠকের যথাযথ অবস্থান সেই মানুষের, যাকে সম্বোধন করা হচ্ছে। এই উপাধি পাঠক সূরা আল-ফাতিহাতেও পান, ১:২ আয়াতে: আলহামদু লিল্লাহি রাব্বিল আলামীন। আমাদের আয়াত যোগ করে, সেখানে যে রবের প্রশংসা করা হয়, যে কালাম তিলাওয়াত হচ্ছে তা তাঁরই। তাই প্রশংসা আর মন দিয়ে শোনা একসঙ্গেই চলে।"
          },
          {
            "en": "The messenger in 69:40 conveyed the Qur'an without adding to it, which is the point of the title on Ibn Kathir's and Maududi's reading. A reader's share is smaller but of the same kind: to receive it as sent, to pass it on as it is, and not to present one's own opinion as its word. That is a demanding standard and also a freeing one, because the weight of the message never rested on whoever carried it. It rests on the Lord of the worlds who sent it down.",
            "bn": "৬৯:৪০ আয়াতের রাসূল কুরআন পৌঁছে দিয়েছেন কিছু যোগ না করে। ইবন কাসীর আর মওদূদীর পড়ায় রাসূল উপাধির মর্মই এটা। পাঠকের ভাগ ছোট, কিন্তু একই রকম: যেমন পাঠানো হয়েছে তেমনভাবে গ্রহণ করা, যেমন আছে তেমনভাবে অন্যকে পৌঁছানো, আর নিজের মতকে কুরআনের কথা বলে চালিয়ে না দেওয়া। মানদণ্ডটা কঠিন, আবার স্বস্তিরও। কারণ বার্তার ভার কখনো বাহকের কাঁধে ছিল না। সে ভার বিশ্বজগতের সেই রবের, যিনি এটি নাযিল করেছেন।"
          }
        ]
      }
    ]
  },
  "69:45": {
    "sections": [
      {
        "h": {
          "en": "An Answer Inside an If",
          "bn": "একটা 'যদি'-র জবাব"
        },
        "p": [
          {
            "en": "La-akhadhna minhu bil-yamin: We would have seized him by the right hand. In Arabic it is three words, and none of them stands alone. The lam at its head marks it as the answer to the condition opened in 69:44, wa-law taqawwala 'alayna ba'da l-aqawil, had he fabricated some sayings against Us. The answer then runs on into 69:46 and 69:47. Al-Muyassar sets the chain out in a single breath: had Muhammad claimed of Us something We did not say, We would have taken vengeance and seized him by the right, then cut the cord of his heart, and none of you could hold Our punishment back from him.",
            "bn": "লাআখাযনা মিনহু বিলইয়ামীন: আমি অবশ্যই তাকে ডান হাতে পাকড়াও করতাম। আরবিতে মাত্র তিনটি শব্দ, তবে কোনোটিই একা দাঁড়িয়ে নেই। শুরুর 'লাম' জানিয়ে দেয়, এটি ৬৯:৪৪-এ খোলা শর্তের জবাব: ওয়া লাও তাকাওওয়ালা আলাইনা বা'দাল আকাবীল, সে যদি আমার নামে কিছু কথা বানিয়ে বলত। জবাবটা এরপর গড়িয়ে যায় ৬৯:৪৬ ও ৬৯:৪৭ পর্যন্ত। তাফসীরে মুয়াসসার পুরো শিকলটা এক নিঃশ্বাসে বলে দেয়। মুহাম্মাদ যদি আমার নামে এমন কিছু দাবি করতেন যা আমি বলিনি, আমি প্রতিশোধ নিতাম, ডান দিক থেকে পাকড়াও করতাম, তারপর তাঁর হৃদয়ের রশি কেটে দিতাম। আর তোমাদের কেউ আমার শাস্তি তাঁর থেকে ঠেকাতে পারত না।"
          },
          {
            "en": "So the verse reports no event. It names what would have followed a fabrication, and the fabrication is the very thing the passage denies. The verses just before have said that the Qur'an is not a poet's word or a soothsayer's, but a sending-down from the Lord of the worlds; those verses have their own articles and are not retold here. This verse adds a different kind of proof, one drawn from what did not happen. Before weighing that proof, it is worth staying with the phrase itself, because the commentators fetched for this verse read bil-yamin in at least five ways.",
            "bn": "অর্থাৎ আয়াতটি কোনো ঘটনার খবর দিচ্ছে না। মিথ্যা রচনা করলে কী হতো, সেটুকু বলছে, অথচ এই অংশটা ঠিক সেই রচনার দাবিকেই নাকচ করছে। আগের আয়াতগুলো বলে এসেছে, কুরআন কোনো কবির কথা নয়, কোনো গণকের কথাও নয়, এটি বিশ্বজগতের রবের পক্ষ থেকে নাযিল হওয়া বাণী। সেসব আয়াতের আলাদা প্রবন্ধ আছে, এখানে আর ফিরে বলা হবে না। এ আয়াত যোগ করে ভিন্ন ধরনের এক প্রমাণ, যা দাঁড়িয়ে আছে না-ঘটা একটা জিনিসের উপর। সে প্রমাণ মাপার আগে শব্দগুচ্ছটার কাছে একটু থামা দরকার। কারণ এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তাতে 'বিলইয়ামীন'-এর অন্তত পাঁচটি ব্যাখ্যা পাওয়া যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Seized Without Delay",
          "bn": "দেরি না করে পাকড়াও"
        },
        "p": [
          {
            "en": "At-Tabari, commenting from 69:44 onward, explains the whole conditional at once. Had Muhammad fabricated some false sayings and lied against Us, he writes, la-akhadhna minhu bil-yamin means: We would have seized him with power from Us and might, then cut the cord of his heart. He then states what that amounts to. Allah would have hastened the punishment on him and not deferred it. On this reading the right hand is not a limb at all. It is the force behind the grip, and the weight of the sentence falls on speed.",
            "bn": "তাবারী ৬৯:৪৪ আয়াত থেকে শুরু করে পুরো শর্তবাক্যটা একসঙ্গে খুলে বলেন। মুহাম্মাদ যদি কিছু বাতিল কথা বানিয়ে আমার নামে মিথ্যা বলতেন, তবে 'লাআখাযনা মিনহু বিলইয়ামীন'-এর মানে: আমি আমার শক্তি ও ক্ষমতা দিয়ে তাঁকে ধরতাম, তারপর তাঁর হৃদয়ের রশি কেটে দিতাম। এরপর তিনি বলে দেন এর সারকথা। আল্লাহ তাঁকে শাস্তি দিতে দেরি করতেন না, সঙ্গে সঙ্গেই দিতেন। এ পাঠে ডান হাত কোনো অঙ্গ নয়, মুঠোর পেছনের শক্তি। আর বাক্যের জোরটা পড়ে দ্রুততার উপর।"
          },
          {
            "en": "Ibn Kathir, in the abridged English rendering, reads it from the side of time as well. If Muhammad had forged something against Us, as they claim, adding to the Message or removing from it, or saying anything of his own while attributing it to Us, then We would surely be swift in punishing him. He follows at once with a clause this article returns to later: \"And of course, Muhammad ﷺ did not do any of this.\" The swiftness matters. A warning that names punishment without delay makes its absence plain to anyone who watches the years go by.",
            "bn": "ইবনে কাসীরও, সংক্ষিপ্ত ইংরেজি সংস্করণে, সময়ের দিক থেকেই পড়েন। তাঁর ভাষায় আল্লাহ যেন বলছেন: মুহাম্মাদ যদি আমার নামে কিছু বানিয়ে বলতেন, যেমনটা ওরা দাবি করে, বাণীতে কিছু জুড়তেন বা কিছু বাদ দিতেন, কিংবা নিজের কথা আমার নামে চালাতেন, তবে আমি তাঁকে শাস্তি দিতে মোটেও দেরি করতাম না। সঙ্গে সঙ্গেই তিনি একটি বাক্য যোগ করেন, যাতে এ প্রবন্ধ পরে ফিরবে: আর বলা বাহুল্য, মুহাম্মাদ ﷺ এর কিছুই করেননি। দ্রুততার কথাটা গুরুত্বপূর্ণ। যে সতর্কবাণী বিলম্বহীন শাস্তির কথা বলে, বছরের পর বছর তা না আসাটা যে-কোনো দর্শকের চোখে স্পষ্ট হয়ে ওঠে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where a Thing's Strength Lies",
          "bn": "শক্তি থাকে ডান দিকে"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens with the same sense: bil-yamin means by power and might, so the verse says We would have seized him by force. The word min, he notes, is a connective that adds nothing to the meaning. Why name power and might by the right hand? Because, he says, quoting al-Qutabi, the strength of everything lies in its right side, and he adds that this is the meaning of what Ibn 'Abbas and Mujahid said. Al-Baghawi names Ibn 'Abbas for the same reading, We would have seized him by power and might, and repeats the reason: a thing's strength lies in its right.",
            "bn": "কুরতুবীও শুরু করেন একই অর্থ দিয়ে: বিলইয়ামীন মানে শক্তি ও ক্ষমতা দিয়ে, অর্থাৎ আমি তাকে জোর খাটিয়ে পাকড়াও করতাম। তাঁর মতে এখানে 'মিন' শব্দটি সংযোগের জন্য, অর্থে কিছু যোগ করে না। শক্তি ও ক্ষমতাকে ডান হাত বলা হলো কেন? কুতাবীর কথা উদ্ধৃত করে তিনি বলেন, প্রতিটি জিনিসের শক্তি থাকে তার ডান দিকে। সঙ্গে জানান, ইবনে আব্বাস (রাঃ) ও মুজাহিদের কথার অর্থও এটাই। বাগাবীও এ ব্যাখ্যা ইবনে আব্বাস (রাঃ)-এর নামে দেন: আমি তাকে শক্তি ও ক্ষমতা দিয়ে ধরতাম। কারণটাও তিনি একই বলেন। যে-কোনো জিনিসের জোর থাকে তার ডান দিকে।"
          },
          {
            "en": "Both support it with a line by the poet ash-Shammakh about a man named 'Araba: whenever a banner is raised for glory, 'Araba takes it up bil-yamin, that is, with strength. Al-Qurtubi identifies 'Araba as a man of the Ansar from al-Aws, and adds a line from another poet: when I saw the sun's light shining out, I took what I needed from it with my right hand. Ibn Kathir's Arabic text gives a close form of the same reading as one view: We would have punished him with the right, because the right hand is the harder in its grip.",
            "bn": "দুজনেই এর পক্ষে কবি শাম্মাখের একটি পঙ্‌ক্তি আনেন, আরাবা নামে এক ব্যক্তিকে নিয়ে লেখা। মর্যাদার কোনো পতাকা উঠলেই আরাবা তা 'বিলইয়ামীন' তুলে নেয়, মানে শক্তি দিয়ে। কুরতুবী জানান, আরাবা ছিলেন আনসারের আওস গোত্রের লোক। তিনি আরেক কবির একটি পঙ্‌ক্তিও যোগ করেন: যখন দেখলাম সূর্যের আলো ঝলমল করছে, ডান হাতে তা থেকে নিজের প্রয়োজনটুকু নিয়ে নিলাম। ইবনে কাসীরের আরবি পাঠে এ ব্যাখ্যারই কাছাকাছি একটি রূপ একটি মত হিসেবে এসেছে: আমি তাকে ডান হাতে শাস্তি দিতাম, কারণ ডান হাতের মুঠোই বেশি কঠিন।"
          }
        ]
      },
      {
        "h": {
          "en": "Taken by Right",
          "bn": "হক অনুযায়ী পাকড়াও"
        },
        "p": [
          {
            "en": "A second reading moves the word from force to justice. Al-Qurtubi reports from as-Suddi and al-Hakam that bil-yamin means bil-haqq, by right. He then quotes the same half-line of ash-Shammakh, 'Araba takes it bil-yamin, and reads it this time as by entitlement, by having earned it. One line of poetry thus serves two readings: in the first, 'Araba takes up the banner because he is strong enough; in the second, because the honour is his due. The verse can carry either sense, and the commentators let the poem carry both.",
            "bn": "দ্বিতীয় একটি ব্যাখ্যা শব্দটিকে শক্তি থেকে সরিয়ে আনে ন্যায়ের দিকে। কুরতুবী সুদ্দী ও হাকাম থেকে বর্ণনা করেন, বিলইয়ামীন মানে বিলহাক্ক, অর্থাৎ হক অনুযায়ী। এরপর তিনি শাম্মাখের সেই আধা পঙ্‌ক্তিটাই আবার আনেন, আরাবা তা 'বিলইয়ামীন' তুলে নেয়। এবার অর্থ করেন: প্রাপ্য হিসেবে, যোগ্যতা দিয়ে অর্জন করে। একই পঙ্‌ক্তি তাই দুই ব্যাখ্যার কাজে লাগে। প্রথমটিতে আরাবা পতাকা তোলে কারণ তার গায়ে জোর আছে। দ্বিতীয়টিতে কারণ সম্মানটা তার পাওনা। আয়াত দুটো অর্থই বহন করতে পারে, আর মুফাসসিরগণ কবিতাটিকেও দুটোই বহন করতে দেন।"
          },
          {
            "en": "Al-Baghawi in fact puts this reading first. Some say min is a connective, he writes, so the sense is: We would have seized him and taken vengeance on him bil-yamin, that is, by right. He supports it with 37:28, where the misled say to those who misled them, kuntum ta'tunana 'an al-yamin, you used to come at us from the right, which he explains as from the side of truth. On this reading the image is less about how hard the grip would close and more about the grounds for it: the seizing would be deserved.",
            "bn": "বাগাবী আসলে এ ব্যাখ্যাটাই আগে আনেন। তিনি লেখেন, কারও মতে 'মিন' এখানে সংযোগমাত্র। তাহলে অর্থ দাঁড়ায়: আমি তাকে ধরতাম এবং বিলইয়ামীন, অর্থাৎ হক অনুযায়ী, তার থেকে প্রতিশোধ নিতাম। এর সমর্থনে তিনি আনেন ৩৭:২৮, যেখানে পথভ্রষ্টরা তাদের পথভ্রষ্টকারীদের বলবে: কুনতুম তা'তূনানা আনিল ইয়ামীন, তোমরা আমাদের কাছে আসতে ডান দিক থেকে। বাগাবী এর ব্যাখ্যা করেন: সত্যের দিক থেকে। এ পাঠে ছবিটা মুঠো কত শক্ত হবে তা নিয়ে ততটা নয়। কথা হলো পাকড়াওয়ের ভিত্তি নিয়ে। সে পাকড়াও হতো ন্যায্য, প্রাপ্য শাস্তি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Hand Taken in Disgrace",
          "bn": "অপমান করে হাত ধরা"
        },
        "p": [
          {
            "en": "The third reading takes the right hand literally, as an image. At-Tabari relays it after his own gloss, introduced with \"it has been said\": We would have seized him by the right one of his two hands. Those who hold it say this is a likeness, meaning We would have humbled and disgraced him, then cut his watin after that. It is like a man in authority who wants to show contempt for someone standing before him and says to one of his aides: take him by the hand, stand him up, and do such and such with him.",
            "bn": "তৃতীয় ব্যাখ্যা ডান হাতকে আক্ষরিক অর্থে নেয়, তবে একটি ছবি হিসেবে। তাবারী নিজের ব্যাখ্যার পর এটি উল্লেখ করেন 'বলা হয়েছে' কথাটি দিয়ে: আমি তার দুই হাতের মধ্যে ডান হাতটি ধরে তাকে পাকড়াও করতাম। এ মতের লোকেরা বলেন, কথাটা একটা উপমা। মানে আমি তাকে হেয় ও অপদস্থ করতাম, তারপর তার ওয়াতীন কেটে দিতাম। ব্যাপারটা ক্ষমতাবান কোনো লোকের মতো, যে সামনে দাঁড়ানো কাউকে তুচ্ছ করে দেখাতে চায়। সে তার এক সহকারীকে বলে: ওর হাত ধরো, ওকে দাঁড় করাও, তারপর ওর সঙ্গে এই এই করো।"
          },
          {
            "en": "Al-Qurtubi gives this reading under at-Tabari's name: the speech is framed as humiliation, after people's custom of taking by the hand someone who is to be punished, as a ruler says of a man he means to disgrace, take his hands. Al-Baghawi gives it as one view, unnamed, with the same ruler and aide. Ibn Kathir's Arabic lists its bare form as a second view: We would have seized his right hand. So at-Tabari himself relays the image as what others said, while al-Qurtubi presents it as at-Tabari's own.",
            "bn": "কুরতুবী এ ব্যাখ্যা দেন তাবারীর নামে। তাঁর বর্ণনায় কথাটা এসেছে অপমানের ভঙ্গিতে, মানুষের সেই রীতি অনুযায়ী, যেখানে শাস্তি পেতে যাচ্ছে এমন লোকের হাত ধরা হয়। যেমন শাসক যাকে হেয় করতে চায়, তার সম্পর্কে বলে: ওর হাত দুটো ধরো। বাগাবী এটি দেন একটি মত হিসেবে, কারও নাম ছাড়া, সেই শাসক আর সহকারীর উপমা সহ। ইবনে কাসীরের আরবি পাঠ এর সাদামাটা রূপটি দ্বিতীয় মত হিসেবে রাখে: আমি তার ডান হাত ধরে ফেলতাম। লক্ষ করার মতো একটা পার্থক্য আছে। তাবারী নিজে ছবিটা অন্যদের কথা হিসেবে উল্লেখ করেন, আর কুরতুবী সেটা তুলে ধরেন তাবারীরই মত হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Severed, Stilled, or Struck",
          "bn": "কাটা, থামানো, না আঘাত"
        },
        "p": [
          {
            "en": "Al-Qurtubi records two further views. Al-Hasan said: We would have cut off his right hand. Niftawayh read it as restraint rather than wounding: We would have gripped his right hand and held it back from acting. Both keep the hand literal but give it a different fate, one severed and the other stilled. Ma'arif al-Qur'an offers a picture of its own and marks it with a \"probably\": when a condemned man is executed, the executioner stands facing him, so that his left hand meets the guilty man's right; he holds him with the left and strikes with the right.",
            "bn": "কুরতুবী আরও দুটি মত উল্লেখ করেন। হাসান বলেছেন: আমি তার ডান হাত কেটে দিতাম। নিফতাওয়াইহ একে আঘাত নয়, আটকে রাখা অর্থে পড়েছেন: আমি তার ডান হাত চেপে ধরে কাজ করা থেকে থামিয়ে দিতাম। দুটি মতেই হাত আক্ষরিক হাত, তবে পরিণতি আলাদা। একটিতে হাত কাটা পড়ে, অন্যটিতে অচল হয়ে যায়। মাআরিফুল কুরআন নিজের একটা ছবি দেয়, আর সঙ্গে 'সম্ভবত' শব্দটি জুড়ে দেয়। মৃত্যুদণ্ড কার্যকরের সময় জল্লাদ দণ্ডিত লোকটির মুখোমুখি দাঁড়ায়। ফলে জল্লাদের বাঁ হাত পড়ে অপরাধীর ডান হাতের সামনে। বাঁ হাতে সে তাকে ধরে রাখে, আর ডান হাতে আঘাত করে।"
          },
          {
            "en": "That makes five readings beside Ma'arif's picture: force and might, from al-Qutabi and given as the sense of Ibn 'Abbas and Mujahid, which is also at-Tabari's own gloss; right and due, from as-Suddi and al-Hakam, and al-Baghawi's first; the hand taken in disgrace, which at-Tabari relays; the hand cut off, from al-Hasan; and the hand held still, from Niftawayh. The sources fetched for this verse set them side by side, and they are left that way here. None of them softens the outcome. On every reading the grip is Allah's, and 69:46 completes it.",
            "bn": "মাআরিফের ছবি বাদ দিলে ব্যাখ্যা দাঁড়াল পাঁচটি। এক, শক্তি ও ক্ষমতা: কুতাবীর কথা, যাকে ইবনে আব্বাস (রাঃ) ও মুজাহিদের অর্থ বলা হয়েছে, আর তাবারীর নিজের ব্যাখ্যাও এটি। দুই, হক ও প্রাপ্য: সুদ্দী ও হাকামের মত, বাগাবী যা আগে এনেছেন। তিন, অপমান করে হাত ধরা, যা তাবারী উল্লেখ করেছেন। চার, হাত কেটে ফেলা, হাসানের মত। পাঁচ, হাত অচল করে রাখা, নিফতাওয়াইহের মত। এ আয়াতের জন্য দেখা তাফসীরগুলো মতগুলো পাশাপাশি রেখেছে, এখানেও সেভাবেই রইল। তবে কোনো মতই পরিণতিকে নরম করে না। যে পাঠই নিন, মুঠোটা আল্লাহর, আর ৬৯:৪৬ সেটা পূর্ণ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Proof From a Grip Never Closed",
          "bn": "যে মুঠো কখনো বন্ধ হয়নি"
        },
        "p": [
          {
            "en": "As-Sa'di reads the verse together with 69:46 and turns it into an argument. Were it supposed that the Messenger, hasha wa kalla, far be it and never, had fabricated against Allah, He would have hastened the punishment on him and seized him with the seizing of One Mighty and Able. The interjection is placed inside the very sentence of supposition, so that the hypothesis is not voiced for a moment without its denial. He then gives the reason the punishment would have come: Allah is Wise, and has power over all things.",
            "bn": "সা'দী আয়াতটিকে ৬৯:৪৬-এর সঙ্গে মিলিয়ে পড়েন এবং একে একটি যুক্তিতে পরিণত করেন। ধরা যাক রাসূল, হাশা ওয়া কাল্লা, কখনোই নয়, আল্লাহর নামে কিছু বানিয়ে বলেছেন। তাহলে আল্লাহ তাঁকে শাস্তি দিতে দেরি করতেন না। পরাক্রমশালী, সর্বশক্তিমানের পাকড়াওয়ে তাঁকে ধরতেন। লক্ষ করুন, 'হাশা ওয়া কাল্লা' বসানো হয়েছে ধরে-নেওয়া বাক্যটার ঠিক ভেতরেই। ফলে অনুমানটা এক মুহূর্তের জন্যও অস্বীকৃতি ছাড়া উচ্চারিত হয় না। এরপর তিনি বলেন শাস্তি কেন আসত। কারণ আল্লাহ প্রজ্ঞাময়, আর সব কিছুর উপর ক্ষমতাবান।"
          },
          {
            "en": "His wisdom, as-Sa'di continues, requires that He not give respite to anyone who lies against Him, claiming that Allah has made lawful to him the blood and wealth of those who oppose him, and that he and his followers are saved while whoever opposes him is ruined. Then comes the conclusion. Since Allah supported His Messenger with miracles, proved the truth of what he brought with clear signs, gave him victory over his enemies and power over them, that is the greatest testimony from Allah to his messengership.",
            "bn": "সা'দী আরও বলেন, তাঁর প্রজ্ঞা চায় না যে তাঁর নামে মিথ্যা রটনাকারীকে তিনি অবকাশ দেবেন। এমন লোক, যে দাবি করে আল্লাহ তার বিরোধীদের রক্ত ও সম্পদ তার জন্য হালাল করেছেন, সে ও তার অনুসারীরা মুক্তি পাবে, আর যে তার বিরোধিতা করবে সে ধ্বংস হবে। এরপর আসে উপসংহার। আল্লাহ তাঁর রাসূলকে মুজিযা দিয়ে শক্তি জুগিয়েছেন, স্পষ্ট নিদর্শন দিয়ে তাঁর আনা বাণীর সত্যতা প্রমাণ করেছেন, শত্রুর বিরুদ্ধে বিজয় দিয়েছেন, তাদের উপর কর্তৃত্ব দিয়েছেন। তাঁর রিসালাতের পক্ষে আল্লাহর এর চেয়ে বড় সাক্ষ্য আর নেই।"
          },
          {
            "en": "Ibn Kathir reaches the same conclusion in fewer words: the meaning of all this is that he is \"truthful, righteous and guided\", because Allah determined what he is to convey and helps him with miracles and definite proofs. Ma'arif al-Qur'an calls it an invincible argument put in strong language, assuming the impossible to make the ignorant realise the worst case. None of the commentaries fetched for this verse attaches a hadith to it, so none is offered here, and none of them gives a cause of revelation for it.",
            "bn": "ইবনে কাসীর একই সিদ্ধান্তে পৌঁছান আরও কম কথায়। এ সবের মর্ম হলো, তিনি সত্যবাদী, সৎপথে চলা ও হিদায়াতপ্রাপ্ত। কারণ তিনি কী পৌঁছাবেন তা আল্লাহই নির্ধারণ করেছেন, আর মুজিযা ও অকাট্য প্রমাণ দিয়ে তাঁকে সাহায্য করেছেন। মাআরিফুল কুরআন একে বলে অখণ্ডনীয় যুক্তি, যা কঠিন ভাষায় রাখা হয়েছে। অসম্ভবকে ধরে নিয়ে অজ্ঞদের সবচেয়ে খারাপ পরিণতিটা বুঝিয়ে দেওয়াই এর উদ্দেশ্য। এ আয়াতের জন্য দেখা কোনো তাফসীরে এর সঙ্গে যুক্ত কোনো হাদিস নেই, তাই এখানে কোনো হাদিস আনা হলো না। নাযিলের কোনো প্রেক্ষাপটও তারা উল্লেখ করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Said of Him, Not a Rule",
          "bn": "তাঁকে নিয়েই বলা, সাধারণ নিয়ম নয়"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an adds a caution worth keeping. The verse, it says, refers to a theoretical situation relating to the Messenger of Allah in particular: if he were to concoct a word and impute it to Allah, this is how he would have been dealt with. A hypothetical situation is not an actual one, and so, Ma'arif argues, the verse does not set down a universal principle that every impostor who lays claim to prophethood will be destroyed in this way. History, it notes, records such claims with no such punishment following.",
            "bn": "মাআরিফুল কুরআন একটা সতর্কতা যোগ করে, যা মনে রাখার মতো। তার মতে আয়াতটি বিশেষভাবে আল্লাহর রাসূলকে নিয়ে একটা তাত্ত্বিক অবস্থার কথা বলছে: তিনি যদি কোনো কথা বানিয়ে আল্লাহর নামে চালাতেন, তাঁর সঙ্গে এমন আচরণই করা হতো। ধরে-নেওয়া অবস্থা আর বাস্তবে ঘটা অবস্থা এক নয়। তাই মাআরিফের যুক্তি, আয়াতটি এমন কোনো সাধারণ নিয়ম বেঁধে দেয় না যে নবুওয়াতের দাবিদার প্রত্যেক প্রতারক এভাবেই ধ্বংস হবে। ইতিহাসে এমন দাবি অনেক এসেছে, কিন্তু এ ধরনের শাস্তি নেমে আসেনি, সে কথাও মাআরিফ উল্লেখ করে।"
          },
          {
            "en": "That caution protects the verse from two misuses. It is no measuring rod for judging anyone by whether calamity has struck them, and it licenses nothing against any living person or community; it describes one supposition about one Messenger, as the text describes it. Nor does it present the Messenger ﷺ as one who did or might do what it supposes. It names him because he is the one the charge was aimed at, and it answers the charge by naming what never happened. Everything it narrates stays inside that if.",
            "bn": "এ সতর্কতা আয়াতটিকে দুই রকম অপব্যবহার থেকে বাঁচায়। কারও উপর বিপদ এসেছে কি না, তা দেখে তাকে বিচার করার মাপকাঠি এ আয়াত নয়। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধেও এটি কিছুর অনুমতি দেয় না। আয়াত শুধু একজন রাসূলকে নিয়ে একটা ধরে-নেওয়া কথা বলে, ঠিক যেভাবে বলে সেভাবেই। আবার রাসূল ﷺ এমন কিছু করেছেন বা করতে পারতেন, এমন ইঙ্গিতও এতে নেই। তাঁর কথা এসেছে কারণ অভিযোগটা তাঁকেই লক্ষ্য করে ছোড়া হয়েছিল। আর আয়াত সে অভিযোগের জবাব দেয় যা কখনো ঘটেনি তার কথা বলে। পুরো বর্ণনাটাই থাকে সেই 'যদি'-র ভেতরে।"
          },
          {
            "en": "For the reader, the verse still carries a lesson that needs no supposition. If the warning set over a mere hypothesis about the most truthful of messengers is this severe, a believer's own words about the religion deserve care. To say \"Allah says\" or \"the Prophet said\" is to attach one's speech to a name that is not one's own. The verse invites us to check a quotation before repeating it, to keep opinion labelled as opinion, and to hear the Qur'an as speech whose Sender stands behind every word. The passage then turns, in 69:48 to 69:50, to who is reminded by it and who will regret it.",
            "bn": "পাঠকের জন্য আয়াতটিতে এমন এক শিক্ষাও আছে, যার জন্য কিছু ধরে নিতে হয় না। সবচেয়ে সত্যবাদী রাসূলকে নিয়ে নিছক একটা অনুমানের উপর যদি এত কঠিন সতর্কবাণী থাকে, তাহলে দ্বীন নিয়ে একজন মুমিনের নিজের মুখের কথাও সাবধানে বলার দাবি রাখে। 'আল্লাহ বলেছেন' বা 'নবী ﷺ বলেছেন' বলা মানে নিজের কথাকে এমন এক নামের সঙ্গে জুড়ে দেওয়া, যা নিজের নয়। আয়াত আমাদের ডাকে: কোনো উদ্ধৃতি আওড়ানোর আগে যাচাই করুন, নিজের মতকে মত বলেই রাখুন, আর কুরআনকে শুনুন এমন বাণী হিসেবে যার প্রতিটি শব্দের পেছনে এর প্রেরক আছেন। এরপর ৬৯:৪৮ থেকে ৬৯:৫০ জানায়, এ বাণী কাকে উপদেশ দেয় আর কার জন্য আফসোস হয়ে দাঁড়ায়।"
          }
        ]
      }
    ]
  },
  "69:48": {
    "sections": [
      {
        "h": {
          "en": "From the Messenger to the Hearers",
          "bn": "রাসূল থেকে শ্রোতার দিকে"
        },
        "p": [
          {
            "en": "Wa-innahu la-tadhkiratun lil-muttaqin: and indeed it is a reminder for the God-conscious. The verse is three Arabic words and follows directly on 69:44 to 69:47, where the surah supposes the impossible: had the Messenger ﷺ made up sayings against Allah, he would have been seized and none could have shielded him. Ibn Kathir's abridged English sums up the point of that passage: the Prophet ﷺ is truthful, righteous and guided, because Allah determined what he conveys. Only then, in its order, comes this verse, which it renders as a Reminder for those who have Taqwa.",
            "bn": "ওয়া ইন্নাহু লাতাযকিরাতুল লিলমুত্তাকীন: আর নিশ্চয়ই এটা মুত্তাকীদের জন্য উপদেশ। আয়াতটি তিনটি আরবি শব্দের। এর ঠিক আগে ৬৯:৪৪ থেকে ৬৯:৪৭ আয়াতে সূরাটি এক অসম্ভব অবস্থা ধরে নিয়ে কথা বলেছে: রাসূল ﷺ যদি আল্লাহর নামে কোনো কথা বানিয়ে বলতেন, তাঁকে পাকড়াও করা হত, আর কেউ তাঁকে রক্ষা করতে পারত না। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ওই অংশের সারকথা বলে দেয়। নবী ﷺ সত্যবাদী, সৎ ও হিদায়াতপ্রাপ্ত, কারণ তিনি কী পৌঁছাবেন তা আল্লাহই নির্ধারণ করেছেন। তার পরেই সেখানে আসে এ আয়াত, যার ইংরেজি অনুবাদে মুত্তাকীদের বলা হয়েছে তাকওয়ার অধিকারী।"
          },
          {
            "en": "Al-Muyassar treats 69:44 to 69:48 as a single passage and closes it on this verse: this Qur'an is an admonition for the God-conscious. Read in that order, the line shifts the gaze. The verses before it speak about the Messenger who brought the Book and whether he could have forged it. This verse speaks about what the Book does to those who receive it. The question is no longer only whether it is true, but whom it reaches. The verse opens with inna, indeed, and fixes a lam of emphasis to tadhkirah, so the statement arrives with weight.",
            "bn": "মুয়াসসার ৬৯:৪৪ থেকে ৬৯:৪৮ পর্যন্ত এক টানা অংশ হিসেবে ব্যাখ্যা করেছে, আর শেষ করেছে এই আয়াতে: এ কুরআন মুত্তাকীদের জন্য নসিহত। এই ক্রমে পড়লে চোখ অন্য দিকে ঘুরে যায়। আগের আয়াতগুলোর আলোচনা কিতাবের বাহককে নিয়ে, তিনি তা বানাতে পারতেন কি না। এ আয়াতের আলোচনা কিতাবটি নিয়ে, যারা তা গ্রহণ করে তাদের উপর তার কী প্রভাব পড়ে। প্রশ্ন এখন শুধু এটা সত্য কি না, তা নয়। প্রশ্ন হল, এটা কার কাছে পৌঁছায়। আয়াতের শুরুতে ইন্না, নিশ্চয়ই, আর তাযকিরাহ শব্দের সঙ্গে জোর বোঝানোর লাম। তাই কথাটি আসে পূর্ণ ভার নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Book, or Its Bearer",
          "bn": "কিতাব, নাকি তার বাহক"
        },
        "p": [
          {
            "en": "Who is the it of wa-innahu? At-Tabari answers that this Qur'an is a reminder, and says that the people of interpretation said much the same; he gives Qatada's words through his chain, and they are a single word: al-Qur'an. Al-Baghawi, as-Sa'di and al-Muyassar all name the Qur'an. Ibn Kathir's Arabic says it means the Qur'an, and al-Qurtubi opens his comment the same way: it means the Qur'an.",
            "bn": "ওয়া ইন্নাহু, নিশ্চয়ই এটা। এখানে এটা বলতে কী বোঝানো হয়েছে? তাবারীর জবাব, এ কুরআনই উপদেশ। তিনি বলেন, তাফসীরের আলেমরাও প্রায় একই কথা বলেছেন। নিজের সনদে তিনি কাতাদার কথা আনেন, আর সে কথা মাত্র এক শব্দের: আল কুরআন। বাগাভী, সা'দী ও মুয়াসসার সবাই কুরআনের নাম নেন। ইবন কাসীরের আরবি তাফসীরও বলে, এর অর্থ কুরআন। কুরতুবীও তাঁর ব্যাখ্যা শুরু করেন একই কথায়: এর মানে কুরআন।"
          },
          {
            "en": "Al-Qurtubi then records a second view, introduced with qila, it has been said: that what is meant is Muhammad ﷺ, so that he is a reminder, a mercy and a means of salvation. None of the other commentaries consulted for this verse mentions this reading, and al-Qurtubi does not argue for it or against it. He simply sets it after the first. Both are kept here as he gives them, the first stated as the meaning and the second reported as something said.",
            "bn": "এরপর কুরতুবী আরেকটি মত উল্লেখ করেন, শুরু করেন কীলা, বলা হয়েছে, শব্দ দিয়ে। এ মতে উদ্দেশ্য মুহাম্মাদ ﷺ। তিনি নিজেই উপদেশ, রহমত ও মুক্তির উপায়। এ আয়াতের জন্য দেখা অন্য কোনো তাফসীরে এ মতের উল্লেখ নেই। কুরতুবী নিজেও এর পক্ষে বা বিপক্ষে যুক্তি দেন না, প্রথম মতের পরে শুধু রেখে দেন। এখানে দুটোই রাখা হল যেভাবে তিনি দিয়েছেন। প্রথমটি তিনি বলেছেন অর্থ হিসেবে, দ্বিতীয়টি এনেছেন বর্ণিত কথা হিসেবে।"
          },
          {
            "en": "The placement makes both readings understandable, though no commentator here gives that reason. The four verses just before speak of the Messenger in the third person, he and him; the verses before those, from 69:40 to 69:43, speak of the word he brought, a revelation from the Lord of the worlds. A reader standing at 69:48 has both in view. On either reading the reminder comes from the same place, since the Messenger ﷺ conveyed only what Allah determined.",
            "bn": "আয়াতের অবস্থান দেখলে দুটো মতই বোঝা যায়, যদিও এখানকার কোনো তাফসীরকার এ কারণ উল্লেখ করেননি। ঠিক আগের চারটি আয়াতে রাসূলের কথা এসেছে অনুপস্থিত কারও মতো করে, 'সে' আর 'তাকে' বলে। তার আগের আয়াতগুলোতে, ৬৯:৪০ থেকে ৬৯:৪৩ পর্যন্ত, কথা হয়েছে তাঁর আনা বাণী নিয়ে, যা বিশ্বজগতের রবের কাছ থেকে অবতীর্ণ। ৬৯:৪৮-এ দাঁড়ালে পাঠকের সামনে দুটোই থাকে। যে মতই ধরা হোক, উপদেশের উৎস একই, কারণ রাসূল ﷺ তা-ই পৌঁছেছেন যা আল্লাহ নির্ধারণ করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What a Tadhkirah Does",
          "bn": "তাযকিরাহর কাজ"
        },
        "p": [
          {
            "en": "At-Tabari explains tadhkirah with the word 'izah, an admonition, and then describes how it works: it is something one is reminded by, yatadhakkaru bihi, and takes admonition from, yatta'izu bihi. Al-Baghawi and al-Muyassar also gloss it as 'izah. The definitions place the reminder in a relationship. A tadhkirah is not defined by its contents alone but by what happens in the one it reaches: he recalls, and he is moved to take heed.",
            "bn": "তাবারী তাযকিরাহর ব্যাখ্যা দেন ইযাহ শব্দ দিয়ে, যার মানে নসিহত। তারপর বলেন এটা কীভাবে কাজ করে। এ এমন জিনিস, যা দিয়ে মানুষের মনে পড়ে, ইয়াতাযাক্কারু বিহী, আর যা থেকে সে শিক্ষা নেয়, ইয়াত্তাইযু বিহী। বাগাভী আর মুয়াসসারও এর অর্থ করেছেন ইযাহ। এই সংজ্ঞাগুলো উপদেশকে একটা সম্পর্কের ভেতরে রাখে। তাযকিরাহ শুধু তার বিষয়বস্তু দিয়ে চেনা যায় না। চেনা যায়, যার কাছে তা পৌঁছায় তার ভেতরে কী ঘটে তা দিয়ে। তার মনে পড়ে, আর সে সতর্ক হয়।"
          },
          {
            "en": "The root of the word, dh-k-r, appears in only three verses of al-Haqqa. In 69:11 Allah recalls carrying you in the running ship when the water rose, and 69:12 gives the purpose: that We might make it a tadhkirah for you, and that a heeding ear might take it in. In 69:42 the deniers are told, qalilan ma tadhakkarun, little do you remember. Here in 69:48 the Qur'an itself is the tadhkirah. The surah thus names a past event as a reminder, faults its hearers for remembering little, and then offers the Book as the reminder that remains.",
            "bn": "আল হাক্কা সূরায় এ শব্দের মূল ধাতু, য-ক-র, এসেছে মাত্র তিনটি আয়াতে। ৬৯:১১ আয়াতে আল্লাহ স্মরণ করিয়ে দেন, পানি যখন সীমা ছাড়িয়েছিল, তিনি তোমাদের চলমান নৌকায় তুলে নিয়েছিলেন। ৬৯:১২ আয়াত বলে দেয় কেন: যেন আমি একে তোমাদের জন্য তাযকিরাহ বানাই, আর মনোযোগী কান তা ধরে রাখে। ৬৯:৪২ আয়াতে অস্বীকারকারীদের বলা হয়েছে, কালীলান মা তাযাক্কারূন, তোমরা খুব কমই উপদেশ নাও। আর এখানে ৬৯:৪৮ আয়াতে স্বয়ং কুরআনই তাযকিরাহ। সূরাটি তাই প্রথমে অতীতের এক ঘটনাকে উপদেশ বলেছে, তারপর শ্রোতাদের দোষ ধরেছে যে তারা কমই মনে রাখে। শেষে কিতাবকে সামনে রেখেছে, যে উপদেশ রয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Portraits of the Muttaqin",
          "bn": "মুত্তাকীর চার রকম পরিচয়"
        },
        "p": [
          {
            "en": "The commentators describe the muttaqin in words that overlap but lean in different directions. At-Tabari says they are those who guard against Allah's punishment by carrying out what He made obligatory and avoiding disobedience to Him. Al-Baghawi keeps only the first half: whoever guards against Allah's punishment. Al-Muyassar describes them by conduct alone, as those who comply with Allah's commands and avoid what He has forbidden.",
            "bn": "মুত্তাকীদের পরিচয় তাফসীরকারেরা যে ভাষায় দেন, তা অনেকখানি মেলে, তবু প্রত্যেকে একটু ভিন্ন দিকে ঝোঁকেন। তাবারী বলেন, তারা হল সেসব লোক, যারা আল্লাহর ফরজগুলো আদায় করে আর তাঁর নাফরমানি থেকে দূরে থেকে তাঁর শাস্তি থেকে নিজেদের বাঁচায়। বাগাভী রাখেন শুধু প্রথম অংশটুকু: যে আল্লাহর শাস্তি থেকে বেঁচে থাকে। মুয়াসসার পরিচয় দেয় কেবল আচরণ দিয়ে: যারা আল্লাহর আদেশ মানে আর তাঁর নিষেধ থেকে দূরে থাকে।"
          },
          {
            "en": "Al-Qurtubi turns inward. The muttaqin, he says, are al-kha'ifin, the fearful, those who are in awe of Allah, using the verb yakhshawn. Where at-Tabari and al-Muyassar describe what the God-conscious do, al-Qurtubi names what they feel. These are not rival definitions, and none of the commentators sets one against another. Each brings forward a different face of the same person: one who fears Allah, guards against His punishment, and shows that guarding by what he does and what he leaves.",
            "bn": "কুরতুবী তাকান ভেতরের দিকে। তাঁর মতে মুত্তাকী হল আল খাইফীন, ভীত লোকেরা, যারা আল্লাহকে ভয় করে। এখানে তিনি ক্রিয়া ব্যবহার করেছেন ইয়াখশাওন। তাবারী আর মুয়াসসার বলেন মুত্তাকীরা কী করে, কুরতুবী বলেন তাদের অন্তরে কী থাকে। এগুলো একে অন্যের বিরোধী সংজ্ঞা নয়, আর কোনো তাফসীরকার একটিকে অন্যটির বিপরীতে দাঁড় করাননি। প্রত্যেকে একই মানুষের ভিন্ন এক দিক সামনে আনেন। সে আল্লাহকে ভয় করে, তাঁর শাস্তি থেকে বাঁচতে চায়, আর সেই বাঁচার চেষ্টা দেখা যায় সে কী করে আর কী ছাড়ে তাতে।"
          },
          {
            "en": "Read together, the definitions suggest why the reminder is tied to them. At-Tabari's two verbs, reminded by it and admonished by it, describe the response of exactly the person he then defines: someone already turned towards Allah's commands and wary of His punishment. A reminder recalls a person to something; the muttaqi is the one who has something to be recalled to, and the will to act on it.",
            "bn": "সংজ্ঞাগুলো পাশাপাশি পড়লে একটা ইঙ্গিত মেলে, উপদেশকে কেন তাদের সঙ্গেই জুড়ে দেওয়া হয়েছে। তাবারীর দুটি ক্রিয়া, যা দিয়ে মনে পড়ে আর যা থেকে শিক্ষা নেয়, ঠিক সেই মানুষের সাড়া বোঝায়, যার সংজ্ঞা তিনি পরের বাক্যেই দেন। সে আগে থেকেই আল্লাহর আদেশের দিকে ফিরে আছে, তাঁর শাস্তির ব্যাপারে সজাগ। উপদেশ মানুষকে কোনো কিছুর দিকে ফিরিয়ে নেয়। মুত্তাকীর কাছে ফিরে যাওয়ার মতো কিছু আছে, আর সে অনুযায়ী চলার ইচ্ছাও আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Named for Them",
          "bn": "কেন তাদের নামেই"
        },
        "p": [
          {
            "en": "The Qur'an is called a revelation from the Lord of the worlds in 69:43, and it addressed people who denied it as well as people who believed. Why then is it a reminder for the God-conscious in particular? The commentators answer by setting the verse beside others. Al-Qurtubi gives as its counterpart the opening of al-Baqara, fihi hudan lil-muttaqin, in it is guidance for the God-conscious (2:2), and refers the reader to what he explained there.",
            "bn": "৬৯:৪৩ আয়াতে কুরআনকে বলা হয়েছে বিশ্বজগতের রবের কাছ থেকে অবতীর্ণ। এর সম্বোধন ছিল যারা অস্বীকার করেছে তাদের প্রতিও, যারা ঈমান এনেছে তাদের প্রতিও। তাহলে এটা বিশেষ করে মুত্তাকীদের জন্য উপদেশ কেন? তাফসীরকারেরা জবাব দেন আয়াতটিকে অন্য আয়াতের পাশে রেখে। কুরতুবী এর জোড়া হিসেবে আনেন সূরা বাকারার শুরু, ফীহি হুদাল লিলমুত্তাকীন, এতে আছে মুত্তাকীদের জন্য পথনির্দেশ (২:২)। সেখানে তিনি যা ব্যাখ্যা করেছেন, পাঠককে সেদিকে ফিরিয়ে দেন।"
          },
          {
            "en": "Ibn Kathir, in both his Arabic and the abridged English, places beside it 41:44: say, it is for those who believe a guidance and a healing, and those who do not believe have heaviness in their ears, and it is blindness upon them. He adds no argument of his own. The pairing does the work: one Book, received in two opposite ways, with the difference lying in the hearers rather than in the words.",
            "bn": "ইবন কাসীর, আরবি তাফসীরে আর সংক্ষিপ্ত ইংরেজি তাফসীরে দুই জায়গাতেই, এর পাশে রাখেন ৪১:৪৪: বলুন, যারা ঈমান আনে তাদের জন্য এটা পথনির্দেশ ও আরোগ্য। আর যারা ঈমান আনে না, তাদের কানে আছে ভার, আর এটা তাদের জন্য অন্ধত্ব। নিজের পক্ষ থেকে তিনি কোনো যুক্তি জোড়েন না। আয়াত দুটির জোড়াই কথাটা বুঝিয়ে দেয়। কিতাব একটাই, অথচ গ্রহণ হয় সম্পূর্ণ উল্টো দুইভাবে। পার্থক্যটা কথায় নয়, শ্রোতার ভেতরে।"
          },
          {
            "en": "Two other verses, offered here as this article's own pointers, use the same word tadhkirah. In 20:3 the Qur'an was sent down only as a reminder for whoever fears, liman yakhsha, the very verb al-Qurtubi uses for the muttaqin. In 73:19 this is a reminder, so whoever wills may take a way to his Lord. Read with 69:48, they suggest that the reminder is offered to all, while those who fear and choose are the ones it takes hold of.",
            "bn": "আরও দুটি আয়াতে একই শব্দ তাযকিরাহ এসেছে। এ দুটির উল্লেখ এ লেখার নিজস্ব সংযোজন। ২০:৩ আয়াতে কুরআন নাযিল হয়েছে কেবল তার জন্য উপদেশ হিসেবে, যে ভয় করে, লিমান ইয়াখশা। কুরতুবী মুত্তাকীর পরিচয়ে এই ক্রিয়াটিই ব্যবহার করেছেন। ৭৩:১৯ আয়াতে বলা হয়েছে, এটা উপদেশ, কাজেই যার ইচ্ছা সে তার রবের দিকে পথ ধরুক। ৬৯:৪৮-এর সঙ্গে মিলিয়ে পড়লে বোঝা যায়, উপদেশ সবার সামনেই রাখা হয়েছে। তবে তা আঁকড়ে ধরে তাদের, যারা ভয় করে আর বেছে নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Belief, Character and Law Recalled",
          "bn": "আকীদা, আখলাক ও বিধান মনে পড়া"
        },
        "p": [
          {
            "en": "As-Sa'di is the only commentator consulted here who says what the reminder brings back. The God-conscious, he writes, are reminded by it of what is good for them in their religion and in their worldly life; they come to know those things and act on them. He does not limit the reminder to the next life. On his account the Qur'an speaks to how a person lives now, in both spheres, and the knowing is meant to end in doing.",
            "bn": "কুরআন কী মনে করিয়ে দেয়, এখানে দেখা তাফসীরগুলোর মধ্যে সে কথা বলেন কেবল সা'দী। তিনি লেখেন, মুত্তাকীরা এর মাধ্যমে নিজেদের দ্বীন ও দুনিয়ার কল্যাণের কথা মনে করে। সেগুলো তারা চিনে নেয়, আর সে অনুযায়ী আমল করে। তিনি উপদেশকে শুধু আখিরাতের মধ্যে আটকে রাখেন না। তাঁর ব্যাখ্যায় কুরআন কথা বলে মানুষ এখন কীভাবে বাঁচে তা নিয়ে, দুই ক্ষেত্রেই। আর জানার শেষ গন্তব্য হল আমল।"
          },
          {
            "en": "He then names three things it reminds them of: religious beliefs, al-'aqa'id; pleasing character, al-akhlaq al-mardiyyah; and the rulings of the Shari'ah, al-ahkam. Belief, conduct and law are set side by side, none left out. A reader who takes the Qur'an only as a source of rulings, or only as moral uplift, or only as a creed, has heard one part of what as-Sa'di says it brings back.",
            "bn": "এরপর তিনি তিনটি জিনিসের নাম করেন, যা কুরআন তাদের মনে করিয়ে দেয়। দ্বীনের আকীদা, আল আকাইদ। পছন্দনীয় চরিত্র, আল আখলাকুল মারদিয়্যাহ। আর শরীয়তের বিধান, আল আহকাম। বিশ্বাস, আচরণ আর বিধান, তিনটিই পাশাপাশি, কোনোটি বাদ নেই। কেউ যদি কুরআনকে কেবল বিধানের উৎস ভাবে, বা কেবল নৈতিক প্রেরণা, বা কেবল আকীদার বই, তবে সা'দী যা বলেন কুরআন ফিরিয়ে আনে, তার একটা অংশই সে শুনেছে।"
          },
          {
            "en": "Finally he describes where this leads. Those who are reminded in this way become, in his words, scholars devoted to their Lord, al-'ulama' ar-rabbaniyyin; worshippers who know, al-'ubbad al-'arifin; and rightly guided leaders, al-a'immah al-mahdiyyin. The reminder, in as-Sa'di's reading, does not leave a person where it found him. It forms knowledge, worship and leadership out of what was recalled.",
            "bn": "শেষে তিনি বলেন, এ পথ কোথায় গিয়ে পৌঁছায়। যাদের এভাবে মনে করিয়ে দেওয়া হয়, তাঁর ভাষায় তারা হয় রবের প্রতি নিবেদিত আলেম, আল উলামাউর রাব্বানিয়্যীন। হয় জ্ঞানী ইবাদতকারী, আল উব্বাদুল আরিফীন। আর হয় হিদায়াতপ্রাপ্ত ইমাম, আল আইম্মাতুল মাহদিয়্যীন। সা'দীর পাঠে উপদেশ মানুষকে যেখানে পেয়েছিল, সেখানে রেখে যায় না। যা মনে পড়েছে, তা দিয়েই গড়ে তোলে জ্ঞান, ইবাদত আর নেতৃত্ব।"
          }
        ]
      },
      {
        "h": {
          "en": "Reminder, Deniers, Regret",
          "bn": "উপদেশ, অস্বীকার, আফসোস"
        },
        "p": [
          {
            "en": "The next two verses complete the picture of how the Book is received, and they are context here rather than the subject. In 69:49 Allah says He knows that among you are deniers. Ibn Kathir's abridged English explains: even with this explanation and clarification, there will still be among you those who reject the Qur'an. In 69:50 it is a regret upon the disbelievers, and Ibn Kathir reports at-Tabari as saying that this rejection will be anguish for them on the Day of Judgement.",
            "bn": "পরের দুটি আয়াত কিতাব গ্রহণের ছবিটা পূর্ণ করে। এখানে এগুলো প্রসঙ্গ হিসেবে, মূল আলোচনা হিসেবে নয়। ৬৯:৪৯ আয়াতে আল্লাহ বলেন, তিনি জানেন তোমাদের মধ্যে অস্বীকারকারী আছে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ব্যাখ্যা করে: এত ব্যাখ্যা আর এত স্পষ্ট করে বলার পরও তোমাদের মধ্যে এমন লোক থাকবে, যারা কুরআন প্রত্যাখ্যান করবে। ৬৯:৫০ আয়াতে বলা হয়েছে, এটা কাফিরদের জন্য আফসোসের কারণ। ইবন কাসীর তাবারীর কথা উল্লেখ করেন, এই প্রত্যাখ্যানই কিয়ামতের দিন তাদের জন্য মনস্তাপ হবে।"
          },
          {
            "en": "So the reminder of 69:48 is set between two kinds of response, and the Qur'an names both without softening either. These verses describe the response of those the Qur'an first addressed, and a regret on the Day of Resurrection. They license nothing against any living person or community, and they hand no reader the right to sort others into the God-conscious and the deniers. The only hearer each of us can place is the one reading.",
            "bn": "৬৯:৪৮ আয়াতের উপদেশ তাই দুই রকম সাড়ার মাঝখানে বসানো, আর কুরআন দুটোর কথাই বলেছে, কোনোটিকে নরম না করে। এ আয়াতগুলো বর্ণনা করে কুরআন প্রথম যাদের সম্বোধন করেছিল তাদের সাড়া, আর কিয়ামতের দিনের এক আফসোস। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এগুলো কিছুই বৈধ করে না। কোনো পাঠককে এ অধিকারও দেয় না যে সে অন্যদের মুত্তাকী আর অস্বীকারকারী, এই দুই দলে ভাগ করবে। আমরা প্রত্যেকে কেবল একজন শ্রোতারই জায়গা ঠিক করতে পারি, যে এখন পড়ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Reading to Be Reminded",
          "bn": "মনে পড়ার জন্য পড়া"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith to it, so none is quoted here, and none gives a cause of revelation for it. What they do give is enough to live by. The Qur'an is a reminder; a reminder is something a person is recalled by and takes heed from; and those it takes hold of are the ones who fear Allah, guard against His punishment, keep His commands and leave what He forbids.",
            "bn": "এ আয়াতের জন্য দেখা কোনো তাফসীরে এর সঙ্গে কোনো হাদীস যুক্ত করা হয়নি, তাই এখানে কোনো হাদীস আনা হয়নি। কোনো তাফসীরে এর নাযিলের প্রেক্ষাপটও নেই। তবে তাঁরা যা দিয়েছেন, তা নিয়ে চলার জন্য যথেষ্ট। কুরআন উপদেশ। উপদেশ এমন জিনিস, যা দিয়ে মনে পড়ে আর যা থেকে মানুষ সতর্ক হয়। আর তা আঁকড়ে ধরে তাদের, যারা আল্লাহকে ভয় করে, তাঁর শাস্তি থেকে বাঁচতে চায়, তাঁর আদেশ মানে আর নিষেধ থেকে দূরে থাকে।"
          },
          {
            "en": "That turns the verse into a question about the reader rather than the Book. Many of us read the Qur'an and are informed by it without being reminded by it; the words pass through and nothing is recalled. The verse suggests the remedy lies on our side. Before reading, ask Allah for the fear that opens a person to His words. While reading, notice which line brings back something you already knew and had let slip.",
            "bn": "এতে আয়াতটি কিতাব নিয়ে প্রশ্ন না থেকে পাঠককে নিয়ে প্রশ্ন হয়ে দাঁড়ায়। আমরা অনেকেই কুরআন পড়ি, তথ্য পাই, কিন্তু কিছু মনে পড়ে না। কথাগুলো ভেতর দিয়ে চলে যায়, ফিরে আসে না কিছুই। আয়াতের ইঙ্গিত হল, প্রতিকার আমাদের দিকেই। পড়ার আগে আল্লাহর কাছে সেই ভয় চেয়ে নিন, যা মানুষকে তাঁর কথার জন্য খুলে দেয়। পড়ার সময় খেয়াল করুন, কোন লাইনটা এমন কিছু ফিরিয়ে আনছে, যা আপনি জানতেন অথচ ভুলে বসে ছিলেন।"
          },
          {
            "en": "Then do what as-Sa'di describes the God-conscious doing: know it and act on it. Take one belief to hold more firmly, one trait of character to practise, or one ruling to keep, and carry it out before the reading is forgotten. The surah faulted its first hearers for remembering little. A reader who acts on even one recalled line has begun to be among those for whom the Book is a reminder.",
            "bn": "তারপর তা-ই করুন, যা সা'দীর বর্ণনায় মুত্তাকীরা করে: চিনে নিন, আর আমল করুন। একটা আকীদা আরও মজবুত করে ধরুন, কিংবা একটা চারিত্রিক গুণ চর্চা করুন, কিংবা একটা বিধান মেনে চলুন। পড়াটা ভুলে যাওয়ার আগেই কাজটা সেরে ফেলুন। সূরাটি তার প্রথম শ্রোতাদের দোষ ধরেছিল, তারা কমই মনে রাখে। যে পাঠক মনে পড়া একটি লাইন অনুযায়ীও আমল করে, সে সেই লোকদের দলে ঢোকার পথে, যাদের জন্য এ কিতাব উপদেশ।"
          }
        ]
      }
    ]
  },
  "69:50": {
    "sections": [
      {
        "h": {
          "en": "Four Words After the Deniers",
          "bn": "অস্বীকারকারীদের পরে চার শব্দ"
        },
        "p": [
          {
            "en": "Wa innahu la-hasratun 'ala al-kafirin: and indeed, it is a regret upon the disbelievers. The verse has four words in the Arabic, one of the short sentences that close Surat al-Haqqah. In 69:48 the Book is called a reminder for the God-conscious. In 69:49 Allah says He knows that among the hearers are deniers. This verse then names what that denial comes to, and 69:51 calls the Book the truth of certainty. Each of the three statements about the Book opens with the same wa innahu, and indeed it.",
            "bn": "ওয়া ইন্নাহু লা-হাসরাতুন 'আলাল কাফিরীন: আর নিশ্চয়ই এটা কাফিরদের জন্য আফসোস। আরবিতে আয়াতটি চারটি শব্দের। সূরা আল-হাক্কাহ যে কয়েকটি ছোট বাক্যে শেষ হয়, এটি তারই একটি। ৬৯:৪৮ আয়াতে কিতাবকে বলা হয়েছে মুত্তাকীদের জন্য উপদেশ। ৬৯:৪৯ আয়াতে আল্লাহ বলেন, তিনি জানেন শ্রোতাদের মধ্যে অস্বীকারকারী আছে। এরপর এ আয়াত জানায়, সেই অস্বীকারের পরিণতি কী। আর ৬৯:৫১ আয়াত কিতাবকে বলে নিশ্চিত সত্য। কিতাব সম্পর্কে এই তিনটি বাক্যই শুরু হয়েছে একই শব্দে: ওয়া ইন্নাহু, আর নিশ্চয়ই এটা।"
          },
          {
            "en": "The grammar is plain. Innahu joins the particle of emphasis inna to a pronoun, la-hasratun adds the lam of emphasis to the noun, and 'ala al-kafirin says on whom the regret falls. The noun is indefinite. What the verse leaves unstated is the referent of the pronoun and the time the regret arrives, and those two gaps are where the commentators' readings part. The sections below set out what each of them says, in the texts fetched for this verse. None of those texts attaches a hadith to it.",
            "bn": "ব্যাকরণ সহজ। ইন্নাহু শব্দে জোর বোঝানোর অব্যয় ইন্না যুক্ত হয়েছে একটি সর্বনামের সাথে। লা-হাসরাতুন শব্দে বিশেষ্যের আগে বসেছে জোরের লাম। আর 'আলাল কাফিরীন জানায়, আফসোসটা কার উপর পড়বে। বিশেষ্যটি অনির্দিষ্ট। আয়াত দুটি কথা খুলে বলেনি: সর্বনামটি কাকে বোঝায়, আর আফসোস কখন আসবে। তাফসীরকারদের ব্যাখ্যা ঠিক এই দুই জায়গাতেই আলাদা হয়ে যায়। এ আয়াতের জন্য যেসব তাফসীর সংগ্রহ করা হয়েছে, তাতে কে কী বলেছেন, পরের অংশগুলোতে তা তুলে ধরা হল। সেগুলোর কোনোটিই এ আয়াতের সাথে কোনো হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Hasrah Glossed as Remorse",
          "bn": "হাসরাহ মানে অনুশোচনা"
        },
        "p": [
          {
            "en": "On the word itself the sources agree. Al-Qurtubi defines it in a bare equation: wa-l-hasratu an-nadamah, and hasrah is remorse. At-Tabari pairs the two nouns in his paraphrase, hasratun wa nadamatun, regret and remorse. Ibn Kathir relays a report that Ibn Abi Hatim gives through as-Suddi from Abu Malik, who explains the phrase with a single word, la-nadamatun, a remorse. Al-Muyassar, which treats 69:49 to 69:52 together, renders it la-nadamatun 'azimatun, a great remorse, adding an adjective the verse itself leaves to its indefinite noun.",
            "bn": "শব্দটির অর্থ নিয়ে উৎসগুলো একমত। কুরতুবী ছোট্ট এক সমীকরণে এর সংজ্ঞা দেন: ওয়াল-হাসরাতুন নাদামাহ, অর্থাৎ হাসরাহ মানে অনুশোচনা। তাবারী নিজের ব্যাখ্যায় দুটি বিশেষ্য পাশাপাশি রাখেন: হাসরাতুন ওয়া নাদামাতুন, আফসোস ও অনুশোচনা। ইবন কাসীর একটি বর্ণনা উল্লেখ করেন, যা ইবন আবী হাতিম সুদ্দীর সূত্রে আবু মালিক থেকে এনেছেন। আবু মালিক কথাটির ব্যাখ্যা দেন এক শব্দে: লা-নাদামাতুন, এক অনুশোচনা। মুয়াসসার ৬৯:৪৯ থেকে ৬৯:৫২ পর্যন্ত একসাথে ব্যাখ্যা করে। সেখানে এর রূপ লা-নাদামাতুন 'আযীমাহ, এক বিরাট অনুশোচনা। আয়াত যে কথা অনির্দিষ্ট বিশেষ্যের উপর ছেড়ে দিয়েছে, মুয়াসসার সেখানে একটি বিশেষণ জুড়ে দেয়।"
          },
          {
            "en": "Nadamah is the regret of someone looking back at what they did or failed to do, and that is the sense all four glosses fix. It is not the sorrow of bad luck. The verse does not say the disbelievers will be sad; it says that something will be a remorse upon them, a weight that lies on them. Which thing that is, the denial or the Book, the next sections take up.",
            "bn": "নাদামাহ হল সেই আফসোস, যা মানুষ টের পায় নিজের করা বা না-করা কাজের দিকে ফিরে তাকিয়ে। চারটি ব্যাখ্যাই শব্দটিকে এই অর্থে বেঁধে দেয়। দুর্ভাগ্যের দুঃখ এটা নয়। আয়াত বলছে না যে কাফিররা মন খারাপ করবে। বলছে, একটা কিছু তাদের উপর অনুশোচনা হয়ে চেপে বসবে, যেন বোঝা। সেই জিনিসটা কী, অস্বীকার নাকি কিতাব, পরের অংশগুলো সে প্রশ্ন নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Root Recurs",
          "bn": "একই ধাতু আর কোথায়"
        },
        "p": [
          {
            "en": "The root h-s-r appears in twelve places in the Qur'an. In three it means exhaustion, not regret: the spender left blamed and insolvent in 17:29, the angels who do not tire in 21:19, and the gaze returning fatigued in 67:4. In the other nine it is regret, and two of those use the very construction of this verse, hasrah followed by 'ala. In 2:167 Allah will show them their deeds as regrets upon them, and in 8:36 the wealth spent to turn people from His way becomes a regret upon them.",
            "bn": "হ-স-র ধাতুটি কুরআনে বারোটি জায়গায় এসেছে। এর তিনটিতে অর্থ আফসোস নয়, ক্লান্তি বা নিঃশেষ হয়ে যাওয়া। ১৭:২৯ আয়াতে আছে অতিরিক্ত খরচ করে তিরস্কৃত ও নিঃস্ব হয়ে বসে থাকার কথা। ২১:১৯ আয়াতে ফেরেশতারা ইবাদতে ক্লান্ত হন না। ৬৭:৪ আয়াতে দৃষ্টি ক্লান্ত হয়ে ফিরে আসে। বাকি নয়টিতে অর্থ আফসোস। তার দুটিতে ঠিক এ আয়াতের গঠন: হাসরাহ, তারপর 'আলা। ২:১৬৭ আয়াতে আল্লাহ তাদের আমলগুলোকে তাদের জন্য আফসোস হিসেবে দেখাবেন। আর ৮:৩৬ আয়াতে আল্লাহর পথ থেকে মানুষকে ফেরাতে যে সম্পদ খরচ হয়, তা তাদের জন্য আফসোস হয়ে দাঁড়ায়।"
          },
          {
            "en": "In both of those verses the regret is made of something the people themselves owned or did. Elsewhere the word is a cry: ya hasratana, oh our regret, over what we neglected, in 6:31, and ya hasrata, oh my regret, in 39:56. In 19:39 the Prophet ﷺ is told to warn them of yawm al-hasrah, the Day of Regret. These verses are gathered here to show the word's range in the Qur'an's own usage; none of the commentators consulted cites them on this verse, and none of them is offered as its explanation.",
            "bn": "ওই দুই আয়াতেই আফসোসের উপাদান মানুষের নিজের মালিকানার জিনিস বা নিজের কাজ। অন্য জায়গায় শব্দটি এক আর্তনাদ। ৬:৩১ আয়াতে: ইয়া হাসরাতানা, হায় আমাদের আফসোস, যা অবহেলা করেছি তার জন্য। ৩৯:৫৬ আয়াতে: ইয়া হাসরাতা, হায় আমার আফসোস। আর ১৯:৩৯ আয়াতে নবী ﷺ-কে বলা হয়েছে, তাদের সতর্ক করুন ইয়াওমুল হাসরাহ, আফসোসের দিন সম্পর্কে। কুরআনের নিজের ব্যবহারে শব্দটির পরিসর দেখাতেই আয়াতগুলো এখানে একত্র করা হল। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের আলোচনায় এগুলো আনেনি। এর কোনোটিকে এ আয়াতের ব্যাখ্যা হিসেবেও পেশ করা হচ্ছে না।"
          },
          {
            "en": "Those verses settle nothing about this verse, but they show what kind of regret the word can carry. In the four just cited, 2:167, 8:36, 6:31 and 39:56, it is felt by people who once had a choice, and felt too late to change it: deeds already done, wealth already spent, a duty already neglected. And the warning of 19:39 is given while its hearers are still, in that verse's words, in heedlessness.",
            "bn": "এ আয়াতগুলো আমাদের আয়াতের কোনো প্রশ্নের মীমাংসা করে না। তবে শব্দটি কোন ধরনের আফসোস বহন করতে পারে, তা দেখায়। ওপরে উল্লেখ করা চারটি আয়াতে, ২:১৬৭, ৮:৩৬, ৬:৩১ ও ৩৯:৫৬, আফসোস টের পায় এমন মানুষ, যার সামনে একসময় বেছে নেওয়ার সুযোগ ছিল। আর টের পায় এত দেরিতে যে তা আর বদলানো যায় না: আমল করা হয়ে গেছে, সম্পদ খরচ হয়ে গেছে, দায়িত্বে অবহেলা হয়ে গেছে। আর ১৯:৩৯ আয়াতের সতর্কবাণী দেওয়া হয় এমন সময়, যখন শ্রোতারা সে আয়াতের ভাষায় এখনো উদাসীন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Denial Itself as Regret",
          "bn": "অস্বীকারই যখন আফসোস"
        },
        "p": [
          {
            "en": "At-Tabari takes the pronoun to mean the denial. His paraphrase reads: and the denial of it is a regret and a remorse upon those who disbelieve in the Qur'an, on the Day of Resurrection. He adds that the people of interpretation said something similar, and gives one of them by chain, from Bishr through Yazid and Sa'id to Qatadah, who said of the verse: that is on the Day of Resurrection. Ibn Kathir opens his comment by quoting this reading from Ibn Jarir, that is at-Tabari, and notes that he relays the same from Qatadah.",
            "bn": "তাবারী সর্বনামটির অর্থ ধরেন অস্বীকার। তাঁর ব্যাখ্যা এরকম: আর কুরআনকে মিথ্যা বলা কিয়ামতের দিন কুরআন অস্বীকারকারীদের জন্য আফসোস ও অনুশোচনা হবে। তিনি যোগ করেন, তাফসীরবিদরাও এমনই বলেছেন। তাঁদের একজনের কথা তিনি সনদসহ আনেন: বিশর থেকে ইয়াযীদ ও সাঈদ হয়ে কাতাদা পর্যন্ত। কাতাদা আয়াতটি সম্পর্কে বলেছেন: সেটা কিয়ামতের দিন। ইবন কাসীর তাঁর আলোচনা শুরুই করেন ইবন জারীর, অর্থাৎ তাবারীর এই ব্যাখ্যা উদ্ধৃত করে। সাথে উল্লেখ করেন, তাবারী কাতাদা থেকেও একই কথা বর্ণনা করেছেন।"
          },
          {
            "en": "Al-Qurtubi's first line says the same in two words, ya'ni at-takdhib, meaning the denial, stated without attribution. Al-Muyassar, reading 69:49 and 69:50 as one thought, says that some deny this Qur'an despite the clarity of its verses, and that the denial of it is a great remorse upon them. The noun takdhib does not occur in the verse. The verse just before names the mukadhdhibin, the deniers, and takdhib is the act that word is formed from; on this reading, the pronoun reaches back to what those deniers do.",
            "bn": "কুরতুবীর প্রথম কথাও তাই, মাত্র দুই শব্দে: ইয়া'নিত তাকযীব, অর্থাৎ অস্বীকার। কথাটি তিনি কারও নামে বলেননি। মুয়াসসার ৬৯:৪৯ আর ৬৯:৫০ একটি ভাবনা হিসেবে পড়ে। সেখানে বলা হয়েছে, আয়াতগুলো স্পষ্ট হওয়া সত্ত্বেও কেউ কেউ এ কুরআনকে মিথ্যা বলে, আর এই মিথ্যা বলাই তাদের জন্য বিরাট অনুশোচনা। তাকযীব শব্দটি আয়াতে নেই। ঠিক আগের আয়াতে আছে মুকাযযিবীন, অস্বীকারকারীরা, আর তাকযীব সেই কাজ, যা থেকে শব্দটি গঠিত। এ ব্যাখ্যায় সর্বনামটি ফিরে যায় ওই অস্বীকারকারীদের কাজের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Or the Book Itself",
          "bn": "নাকি কিতাবটিই"
        },
        "p": [
          {
            "en": "Two of the commentators also record a second referent. Al-Qurtubi gives it as a report, introduced with qila, it is said: and the Qur'an is a regret upon the disbelievers on the Day of Resurrection, when they see the reward of those who believed in it. Ibn Kathir offers it as a possibility of his own, wa yahtamil, and it is possible: the pronoun may return to the Qur'an, so that the Qur'an and belief in it are a regret upon the disbelievers fi nafs al-amr, in the actual reality of things.",
            "bn": "দুজন তাফসীরকার দ্বিতীয় আরেকটি অর্থও উল্লেখ করেন। কুরতুবী সেটি আনেন একটি মত হিসেবে, কীলা, অর্থাৎ 'বলা হয়' বলে: আর কুরআন কিয়ামতের দিন কাফিরদের জন্য আফসোস হবে, যখন তারা দেখবে কুরআনে যারা ঈমান এনেছে তাদের প্রতিদান। ইবন কাসীর একে নিজের দিক থেকে একটি সম্ভাবনা হিসেবে পেশ করেন: ওয়া ইয়াহতামিল, আর এমনও হতে পারে। সর্বনামটি কুরআনের দিকে ফিরতে পারে। তখন অর্থ দাঁড়ায়, কুরআন এবং তার উপর ঈমান কাফিরদের জন্য আফসোস, ফী নাফসিল আমর, অর্থাৎ বাস্তবে যা ঘটে তার বিচারে।"
          },
          {
            "en": "For that possibility Ibn Kathir brings two passages and does not comment on them further. One is 26:200 and 26:201, where Allah says He has thus made it enter the hearts of the criminals, and that they will not believe in it. The other is 34:54, where a barrier is set between them and what they desire. He then moves straight to 69:51 with the words wa li-hadha qala hahuna, and for this reason He said here. That link is discussed in the article on 69:51.",
            "bn": "এই সম্ভাবনার পক্ষে ইবন কাসীর দুটি জায়গা থেকে আয়াত আনেন, এর বেশি ব্যাখ্যা দেন না। একটি ২৬:২০০ ও ২৬:২০১, যেখানে আল্লাহ বলেন, এভাবেই তিনি তা অপরাধীদের অন্তরে ঢুকিয়ে দিয়েছেন, আর তারা এর উপর ঈমান আনবে না। অন্যটি ৩৪:৫৪, যেখানে তাদের আর তাদের কামনার জিনিসের মাঝে আড়াল টেনে দেওয়া হয়। এরপর তিনি সোজা চলে যান ৬৯:৫১ আয়াতে, এই কথা বলে: ওয়া লি-হাযা কালা হাহুনা, আর এ কারণেই তিনি এখানে বলেছেন। সে যোগসূত্রের আলোচনা আছে ৬৯:৫১ আয়াতের প্রবন্ধে।"
          },
          {
            "en": "Neither commentator calls the other reading wrong. Both put the denial first, and al-Qurtubi gives the Qur'an as a report while Ibn Kathir gives it as a possibility; this article leaves the two side by side. They do not feel the same. On the first, what weighs on the deniers is their own act, seen at last for what it was. On the second, it is the Book itself, which others took as guidance and which 69:48 calls a reminder, that becomes the thing they grieve over.",
            "bn": "কোনো তাফসীরকারই অন্য ব্যাখ্যাকে ভুল বলেননি। দুজনেই অস্বীকারের ব্যাখ্যা আগে রাখেন। কুরতুবী কুরআনের ব্যাখ্যাটি আনেন একটি মত হিসেবে, ইবন কাসীর আনেন সম্ভাবনা হিসেবে। এ প্রবন্ধ দুটিকে পাশাপাশিই রাখছে। তবে দুটোর অনুভূতি এক নয়। প্রথম ব্যাখ্যায় অস্বীকারকারীদের উপর চেপে বসে তাদের নিজেদের কাজ, শেষ পর্যন্ত যা তার আসল চেহারায় ধরা পড়ে। দ্বিতীয় ব্যাখ্যায় সেটা খোদ কিতাব। অন্যরা যাকে পথনির্দেশ হিসেবে গ্রহণ করেছে, ৬৯:৪৮ আয়াত যাকে উপদেশ বলেছে, সেটাই হয়ে দাঁড়ায় তাদের শোকের বিষয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Day the Grief Arrives",
          "bn": "আফসোস আসে কোন দিন"
        },
        "p": [
          {
            "en": "Most of the sources that name a time name the Day of Resurrection. At-Tabari writes it into his paraphrase, and Qatadah's report says nothing else: that is on the Day of Resurrection. Al-Baghawi's whole comment is one line: on the Day of Resurrection they will regret having abandoned belief in it. Al-Qurtubi's report places it on that Day too, when the deniers see the reward of those who believed. Al-Muyassar names two sights at once, when they see their own punishment and see the bliss of the believers in it.",
            "bn": "যেসব উৎস সময়ের কথা বলে, তাদের বেশিরভাগই বলে কিয়ামতের দিন। তাবারী কথাটা নিজের ব্যাখ্যার ভেতরেই রেখেছেন, আর কাতাদার বর্ণনায় এর বাইরে কিছু নেই: সেটা কিয়ামতের দিন। বাগাভীর পুরো মন্তব্য একটি লাইনের: কিয়ামতের দিন তারা অনুশোচনা করবে যে এর উপর ঈমান আনা ছেড়ে দিয়েছিল। কুরতুবীর উল্লেখ করা মতও সেদিনের কথাই বলে, যখন অস্বীকারকারীরা দেখবে ঈমানদারদের প্রতিদান। মুয়াসসার একসাথে দুটি দৃশ্যের কথা বলে: যখন তারা দেখবে নিজেদের শাস্তি, আর দেখবে কুরআনে বিশ্বাসীদের সুখ-সম্ভোগ।"
          },
          {
            "en": "Al-Qurtubi records one more view, again under qila, and it moves the regret into this world. On it, the hasrah is the anguish the disbelievers felt in their own lifetime, when they were challenged to bring a surah like it and could not meet the challenge. The challenge itself is in the Qur'an, for example in 2:23 and 10:38; al-Qurtubi does not cite those verses, and they are added here only to show where it is made. He gives this reading last and does not weigh it against the others.",
            "bn": "কুরতুবী আরও একটি মত উল্লেখ করেন, এবারও কীলা বলে, আর এ মত আফসোসকে নিয়ে আসে দুনিয়ায়। এ মতে হাসরাহ হল সেই মনোবেদনা, যা কাফিররা নিজেদের জীবদ্দশাতেই টের পেয়েছিল। তাদের চ্যালেঞ্জ দেওয়া হয়েছিল এর মতো একটি সূরা এনে দেখাতে, আর তারা তা পারেনি। চ্যালেঞ্জটি কুরআনেই আছে, যেমন ২:২৩ ও ১০:৩৮ আয়াতে। কুরতুবী এ আয়াতগুলোর উল্লেখ করেননি। চ্যালেঞ্জ কোথায় দেওয়া হয়েছে, শুধু তা দেখাতেই এখানে যোগ করা হল। মতটি তিনি সবার শেষে আনেন, আর অন্যগুলোর সাথে তুলনা করে কোনো রায় দেন না।"
          },
          {
            "en": "So the sources pull in two directions on timing, though not evenly. At-Tabari with Qatadah's report, al-Baghawi, al-Muyassar and al-Qurtubi's first report all place the regret on the Day; al-Qurtubi's final report alone places it in this world. That is a count of who says what, not a ruling between them. The two readings also differ in the feeling they describe. On the Day it is remorse at a refusal that can no longer be undone; in this world, on al-Qurtubi's last report, it is the frustration of opponents facing a challenge they could not meet.",
            "bn": "সময়ের প্রশ্নে উৎসগুলো তাই দুই দিকে যায়, তবে সমান ভাগে নয়। কাতাদার বর্ণনাসহ তাবারী, বাগাভী, মুয়াসসার আর কুরতুবীর প্রথম উল্লেখিত মত, সবাই আফসোসকে রাখেন কিয়ামতের দিনে। শুধু কুরতুবীর শেষ উল্লেখিত মত একে রাখে দুনিয়ায়। এটা কে কী বলেছেন তার হিসাব মাত্র, দুই মতের মধ্যে কোনো রায় নয়। দুই ব্যাখ্যায় অনুভূতিটাও আলাদা। কিয়ামতের দিন তা এমন প্রত্যাখ্যানের অনুশোচনা, যা আর ফেরানো যায় না। আর কুরতুবীর শেষ উল্লেখিত মত অনুযায়ী দুনিয়ায় তা প্রতিপক্ষের সেই হতাশা, যারা এক চ্যালেঞ্জের মুখে দাঁড়িয়ে তার জবাব দিতে পারেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "What Slipped Through Their Hands",
          "bn": "যা তাদের হাতছাড়া হল"
        },
        "p": [
          {
            "en": "As-Sa'di does not stop at the pronoun; he describes the regret from the inside. When they disbelieved in it, he writes, and then saw what it had promised them, they were filled with regret that they had not been guided by it and had not yielded to its command. So the reward escaped them, they came into the severest punishment, and, in his closing words, taqatta'at bihim al-asbab, the means were cut off from them. His sentence moves in a line from refusal, to sight, to loss.",
            "bn": "সা'দী সর্বনামের প্রশ্নে থেমে থাকেন না। আফসোসটা ভেতর থেকে কেমন, তিনি তা বর্ণনা করেন। তিনি লেখেন, তারা যখন এতে কুফরি করল, তারপর দেখল এ তাদের কী প্রতিশ্রুতি দিয়েছিল, তখন তারা আফসোসে ভরে গেল। আফসোস এজন্য যে তারা এর পথনির্দেশ নেয়নি, এর নির্দেশের সামনে মাথা নত করেনি। ফলে প্রতিদান তাদের হাতছাড়া হল, তারা পড়ল কঠিনতম শাস্তিতে। আর তাঁর শেষ কথায়, তাকাত্তা'আত বিহিমুল আসবাব, তাদের সব অবলম্বন ছিন্ন হয়ে গেল। তাঁর বাক্য এক টানে এগোয়: প্রত্যাখ্যান, তারপর চোখে দেখা, তারপর হারানো।"
          },
          {
            "en": "His closing phrase is word for word the wording of 2:166, which pictures those who were followed disowning those who followed them, as they all see the punishment and the ties between them are cut. The very next verse, 2:167, is the one in which Allah shows them their deeds as regrets upon them. As-Sa'di does not cite that passage here; the match is noted only because the same three words stand in both. In his reading, the regret is measured by what was on offer and refused: guidance, a command to follow, and a reward.",
            "bn": "তাঁর শেষ বাক্যাংশটি হুবহু ২:১৬৬ আয়াতের শব্দ। সেখানে যাদের অনুসরণ করা হত, তারা অনুসারীদের অস্বীকার করে। সবাই শাস্তি দেখে, আর তাদের মাঝের বন্ধন ছিন্ন হয়ে যায়। ঠিক পরের আয়াত ২:১৬৭, যেখানে আল্লাহ তাদের আমলগুলোকে তাদের জন্য আফসোস হিসেবে দেখান। সা'দী এখানে ওই আয়াতের উল্লেখ করেননি। একই তিনটি শব্দ দুই জায়গায় আছে বলেই মিলটুকু দেখানো হল। তাঁর ব্যাখ্যায় আফসোসের মাপ হল যা দেওয়া হয়েছিল আর ফিরিয়ে দেওয়া হয়েছে: পথনির্দেশ, মেনে চলার মতো আদেশ, আর প্রতিদান।"
          }
        ]
      },
      {
        "h": {
          "en": "Spoken of Those Who Die Denying",
          "bn": "অস্বীকার নিয়ে যাদের মৃত্যু"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes a regret that falls on those who die denying the Qur'an; most of the sources that name a time place it on the Day of Resurrection. It is not a verdict on anyone living, and it licenses nothing against any person or community today. No reader can know who will feel this regret, and the verse gives no one the right to point at a neighbour, a relative or a people and name them. A life that is still going on is a choice that is still open.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে সেই আফসোসের কথা, যা পড়বে কুরআন অস্বীকার করেই যাদের মৃত্যু হয় তাদের উপর। যেসব উৎস সময়ের কথা বলে, তাদের বেশিরভাগ একে রাখে কিয়ামতের দিনে। কোনো জীবিত মানুষের উপর এ আয়াত কোনো রায় নয়। আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটা কিছুই বৈধ করে না। এ আফসোস কে টের পাবে, কোনো পাঠক তা জানে না। প্রতিবেশী, আত্মীয় বা কোনো জাতির দিকে আঙুল তুলে নাম ধরে বলার অধিকারও আয়াত কাউকে দেয়নি। যে জীবন এখনো চলছে, তার সামনে বেছে নেওয়ার পথ এখনো খোলা।"
          },
          {
            "en": "What the verse hands the reader is a warning given in advance. The Qur'an does the same in 39:54 to 39:56, where the call to turn back to one's Lord comes with a reason: lest a soul should say, oh my regret over what I neglected in regard to Allah. The cry is reported now so that it need not be uttered then. Read that way, this verse is less about the disbelievers' fate than about the reader's present: the same Book that will be a regret upon some is, today, within reach of everyone who opens it.",
            "bn": "আয়াত পাঠকের হাতে তুলে দেয় আগাম সতর্কবাণী। ৩৯:৫৪ থেকে ৩৯:৫৬ আয়াতেও কুরআন একই কাজ করে। সেখানে রবের দিকে ফিরে আসার ডাকের সাথে কারণও বলা হয়েছে: যাতে কাউকে বলতে না হয়, হায় আফসোস, আল্লাহর ব্যাপারে আমি কত অবহেলা করেছি! আর্তনাদটা এখনই শোনানো হয়, যাতে তখন তা মুখে আনতে না হয়। এভাবে পড়লে আয়াতটি কাফিরদের পরিণতির চেয়ে বেশি পাঠকের বর্তমান নিয়ে। যে কিতাব কারও কারও জন্য আফসোস হবে, আজ তা নাগালের মধ্যে আছে প্রত্যেকের, যে-ই তা খোলে।"
          },
          {
            "en": "So the practical reading is simple and personal. Hold to the Qur'an now, while holding to it is still a choice and not a memory. Read it with the intention of being guided by it and of yielding to its command, the two things whose absence as-Sa'di names as the deniers' regret. Take up the instruction you have been putting off, and let a verse that unsettles you correct you rather than be argued away. Regret is for what was once within reach; this Book still is.",
            "bn": "তাই বাস্তব শিক্ষাটা সহজ, আর একান্ত ব্যক্তিগত। কুরআনকে এখনই আঁকড়ে ধরুন, যতক্ষণ তা বেছে নেওয়ার বিষয়, স্মৃতি নয়। পড়ুন এর পথনির্দেশ নেওয়ার আর এর আদেশ মেনে চলার নিয়তে। সা'দীর ব্যাখ্যায় অস্বীকারকারীদের আফসোস ঠিক এই দুটি জিনিস না থাকার জন্যই। যে নির্দেশ এতদিন পিছিয়ে রেখেছেন, তা হাতে নিন। কোনো আয়াত মনে অস্বস্তি জাগালে যুক্তি দিয়ে তাকে সরিয়ে না দিয়ে নিজেকে শুধরে নিতে দিন। আফসোস হয় একসময় নাগালে থাকা জিনিসের জন্য। এ কিতাব এখনো নাগালেই আছে।"
          }
        ]
      }
    ]
  },
  "69:51": {
    "sections": [
      {
        "h": {
          "en": "Three Words, Twice Sealed",
          "bn": "তিন শব্দ, দুবার জোর"
        },
        "p": [
          {
            "en": "Wa-innahu la-haqqu al-yaqin: and indeed, it is the truth of certainty. The verse is three Arabic words, and it is built on emphasis, opening with inna, indeed, and fixing a lam of emphasis to haqq. It is also the third sentence in four verses to begin with wa-innahu, and indeed it. In 69:48 it is a reminder for the God-fearing, in 69:50 a regret upon the disbelievers, and here the truth of certainty. The run stops at 69:52, the surah's last verse, which has its own reflection.",
            "bn": "ওয়া ইন্নাহু লা-হাক্কুল ইয়াকীন: আর নিশ্চয়ই এটা নিশ্চিত সত্য। আয়াতটি আরবিতে মাত্র তিনটি শব্দ, অথচ পুরোটাই জোর দিয়ে বলা। শুরুতে আছে ইন্না, অর্থাৎ নিশ্চয়ই, আর হাক্ক শব্দের গায়ে লাগানো আছে জোর দেওয়ার লাম। চারটি আয়াতের মধ্যে এ নিয়ে তৃতীয়বার বাক্য শুরু হলো ওয়া ইন্নাহু দিয়ে, মানে আর নিশ্চয়ই এটা। ৬৯:৪৮ আয়াতে এটা মুত্তাকীদের জন্য উপদেশ, ৬৯:৫০ আয়াতে কাফিরদের জন্য আফসোস, আর এখানে নিশ্চিত সত্য। ধারাটা থামে ৬৯:৫২ আয়াতে এসে। সেটি সূরার শেষ আয়াত, তার আলোচনা আলাদা।"
          },
          {
            "en": "The translations show how hard the phrase is to carry over. The English used here gives the truth of certainty, keeping the Arabic shape of one noun attached to another. The Bengali gives a single plain idea, that this is altogether certain truth. Ibn Kathir's abridged English renders it an absolute truth with certainty. Each is trying to hold together two words, haqq, truth, and yaqin, certainty, which sit very close in meaning. Why the verse joins them in this way is a question the commentators take up directly.",
            "bn": "অনুবাদগুলো দেখলেই বোঝা যায়, শব্দবন্ধটি অন্য ভাষায় নেওয়া কত কঠিন। এখানে ব্যবহৃত ইংরেজি অনুবাদ বলছে the truth of certainty, অর্থাৎ নিশ্চয়তার সত্য। তাতে আরবির গঠনটা রয়ে গেছে, একটি বিশেষ্যের সাথে আরেকটি জুড়ে দেওয়া। বাংলা অনুবাদ একটিমাত্র সহজ কথায় বলেছে: এটা একেবারে নিশ্চিত সত্য। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে আছে, নিশ্চয়তাসহ পরম সত্য। সবাই চেষ্টা করছে দুটি শব্দকে একসাথে ধরে রাখতে: হাক্ক মানে সত্য, ইয়াকীন মানে নিশ্চয়তা। অর্থে দুটি খুব কাছাকাছি। আয়াত কেন এভাবে দুটিকে জুড়ল, সে প্রশ্ন তাফসীরকারেরা সরাসরি তুলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Thing Is Certain",
          "bn": "কোন জিনিসটি নিশ্চিত"
        },
        "p": [
          {
            "en": "Most of the commentators consulted for this verse read innahu, it, as the Qur'an. Al-Qurtubi says it means that the Mighty Qur'an is a sending down from Allah, and so it is la-haqqu al-yaqin. At-Tabari gives the fullest sentence: it is the certain truth in which there is no doubt that it is from Allah, and that Muhammad ﷺ did not make it up. His verb for making it up is lam yataqawwalhu, from the same root as taqawwala in 69:44, where a messenger inventing sayings is imagined. On his reading, the verse answers that charge in its own vocabulary.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর সংগ্রহ করা হয়েছে, তার বেশিরভাগই ইন্নাহু, অর্থাৎ এটা, বলতে কুরআন বুঝেছে। কুরতুবী বলেন, এর মানে মহান কুরআন আল্লাহর কাছ থেকে নাজিল হয়েছে, তাই তা লা-হাক্কুল ইয়াকীন। সবচেয়ে পূর্ণ বাক্যটি তাবারীর: এটা সেই নিশ্চিত সত্য, যা আল্লাহর কাছ থেকে এসেছে বলে কোনো সন্দেহ নেই, আর মুহাম্মাদ ﷺ এটা বানিয়ে বলেননি। বানিয়ে বলার জন্য তিনি যে ক্রিয়া ব্যবহার করেন তা লাম ইয়াতাকাওয়্যালহু। এর মূল আর ৬৯:৪৪ আয়াতের তাকাওয়্যালা একই, যেখানে কোনো রাসূলের কথা বানানোর কল্পিত অবস্থার উল্লেখ আছে। তাঁর ব্যাখ্যায় আয়াতটি সেই অভিযোগের জবাব দিচ্ছে তারই শব্দে।"
          },
          {
            "en": "Ibn Kathir explains it as the truthful, true report in which there is no doubt, suspicion or uncertainty; his Arabic negates three words for doubt in a row, mirya, shakk and rayb. His abridged English adds in brackets that it is this Qur'an. Al-Muyassar, which treats 69:49 to 69:52 together, has just spoken of those who deny this Qur'an despite the clarity of its verses, and then says: and it is a firm truth and a certainty in which there is no doubt. It does not name the referent again, but the Qur'an is the subject it has been describing.",
            "bn": "ইবন কাসীর এর ব্যাখ্যা দেন এভাবে: সেই সত্য ও সঠিক খবর, যাতে কোনো সংশয়, সন্দেহ বা দ্বিধা নেই। তাঁর আরবিতে সন্দেহ বোঝানোর তিনটি শব্দ পরপর নাকচ করা হয়েছে: মিরইয়া, শাক্ক আর রাইব। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণ বন্ধনীতে যোগ করে যে, এটা মানে এই কুরআন। মুয়াসসার ৬৯:৪৯ থেকে ৬৯:৫২ পর্যন্ত একসাথে ব্যাখ্যা করে। আয়াতগুলো স্পষ্ট হওয়া সত্ত্বেও যারা এ কুরআনকে মিথ্যা বলে, তাদের কথা বলার পরই সেখানে আসে: আর এটা অটল সত্য ও নিশ্চয়তা, যাতে কোনো সন্দেহ নেই। কিসের কথা, তা সেখানে আবার বলা হয়নি, তবে আলোচনা চলছিল কুরআনকে নিয়েই।"
          },
          {
            "en": "Al-Qurtubi also records a second reading, introduced with qila, it has been said. On this view the pronoun reaches back to the regret of 69:50: truly and certainly, that will be a regret upon them on the Day of Resurrection. He then explains why a masculine pronoun can point to hasra, regret, which is feminine in form. Here hasra is a verbal noun meaning the act of regretting, tahassur, and so it may be treated as masculine. He states the first reading without attribution and gives the second as a report; he does not rule between them.",
            "bn": "কুরতুবী আরেকটি ব্যাখ্যাও উল্লেখ করেন। সেটি তিনি আনেন কীলা, অর্থাৎ 'বলা হয়েছে' বলে। এ মতে সর্বনামটি ফিরে যায় ৬৯:৫০ আয়াতের আফসোসের দিকে। মানে, সত্যিই ও নিশ্চিতভাবে কিয়ামতের দিন তা তাদের জন্য আফসোসের কারণ হবে। তারপর তিনি বুঝিয়ে দেন, হাসরা শব্দটি গঠনে স্ত্রীলিঙ্গ হলেও পুংলিঙ্গ সর্বনাম কীভাবে তার দিকে ফিরতে পারে। এখানে হাসরা ক্রিয়াবাচক বিশেষ্য, যার অর্থ আফসোস করা, অর্থাৎ তাহাসসুর। তাই একে পুংলিঙ্গ ধরা চলে। প্রথম ব্যাখ্যাটি তিনি নিজের কথা হিসেবে বলেন, দ্বিতীয়টি আনেন বর্ণনা হিসেবে। দুটির মধ্যে তিনি কোনো রায় দেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Question One Verse Earlier",
          "bn": "এক আয়াত আগেও একই প্রশ্ন"
        },
        "p": [
          {
            "en": "The pronoun question does not begin at this verse. On 69:50, and indeed it is a regret upon the disbelievers, Ibn Kathir's abridged English reports Ibn Jarir, that is at-Tabari, as saying that this rejection will be anguish for the disbelievers on the Day of Judgement, and notes a similar statement from Qatadah. Ibn Kathir then says it is possible that the pronoun refers to the Qur'an, so that the Qur'an and belief in it are a cause of anguish for them. Two referents are weighed there, as here.",
            "bn": "সর্বনাম নিয়ে প্রশ্নটা এ আয়াতে এসে শুরু হয়নি। ৬৯:৫০ আয়াত, আর নিশ্চয়ই এটা কাফিরদের জন্য আফসোস, এর আলোচনায় ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ইবন জারীর, অর্থাৎ তাবারীর কথা উদ্ধৃত করে। তিনি বলেছেন, এই অস্বীকারই কিয়ামতের দিন কাফিরদের জন্য মনস্তাপের কারণ হবে। কাতাদা থেকেও তিনি এমন কথা বর্ণনা করেছেন। এরপর ইবন কাসীর বলেন, সর্বনামটি কুরআনকেও বোঝাতে পারে। তখন অর্থ হবে, কুরআন এবং তার উপর ঈমান, দুটোই তাদের জন্য মনস্তাপের কারণ। সেখানেও দুটি সম্ভাব্য অর্থ পাশাপাশি রাখা হয়েছে, এখানে যেমন।"
          },
          {
            "en": "For that second possibility Ibn Kathir brings two passages. From 26:200 and 26:201: thus have We caused it to enter the hearts of the criminals; they will not believe in it. And from 34:54: and a barrier will be set between them and that which they desire. That last verse, in its own wording, closes on people who were in disquieting doubt, the opposite of the state 69:51 names. For 69:51 itself, at-Tabari, Ibn Kathir and al-Qurtubi's first reading all name the Qur'an; only the report al-Qurtubi introduces with it has been said ties the certainty to the regret.",
            "bn": "দ্বিতীয় সম্ভাবনার পক্ষে ইবন কাসীর দুটি জায়গা থেকে আয়াত আনেন। একটি ২৬:২০০ ও ২৬:২০১: এভাবেই আমি অপরাধীদের অন্তরে তা ঢুকিয়ে দিয়েছি, তারা এর উপর ঈমান আনবে না। অন্যটি ৩৪:৫৪: তাদের আর তাদের কামনার জিনিসের মাঝে আড়াল টেনে দেওয়া হবে। ৩৪:৫৪ আয়াতটি নিজেই শেষ হয়েছে এমন লোকদের কথায়, যারা ছিল অস্থির সন্দেহে ডুবে। ৬৯:৫১ যে অবস্থার কথা বলে, এ ঠিক তার উল্টো। ৬৯:৫১ আয়াতের বেলায় তাবারী, ইবন কাসীর আর কুরতুবীর প্রথম ব্যাখ্যা, সবাই কুরআনের কথাই বলেন। কেবল কুরতুবী বলা হয়েছে বলে যে মতটি আনেন, সেটিই নিশ্চয়তাকে আফসোসের সাথে যুক্ত করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Truth Joined to Certainty",
          "bn": "সত্যের সাথে নিশ্চয়তার জোড়"
        },
        "p": [
          {
            "en": "Al-Qurtubi pauses on the phrase itself, because haqq is joined to al-yaqin in a possessive construction, the truth of certainty, when the two seem to name one thing. He reports Ibn Abbas as saying that it is only like your saying 'ayn al-yaqin and mahd al-yaqin, the very certainty and sheer certainty. In each of those expressions, as in this one, a noun is attached to al-yaqin in the same way. Ibn Abbas offers them as a comparison of wording, and al-Qurtubi gives them for that purpose.",
            "bn": "কুরতুবী শব্দবন্ধটির উপর আলাদা করে থামেন। কারণ এখানে হাক্ককে আল-ইয়াকীনের সাথে সম্বন্ধসূচক গঠনে জোড়া হয়েছে, নিশ্চয়তার সত্য, অথচ দুটি শব্দ যেন একই জিনিসের নাম। তিনি ইবন আব্বাস (রাঃ)-এর কথা উদ্ধৃত করেন: এটা ঠিক তোমার আইনুল ইয়াকীন আর মাহদুল ইয়াকীন বলার মতো, অর্থাৎ খোদ নিশ্চয়তা আর নির্ভেজাল নিশ্চয়তা। ওই দুটি কথায়ও, এখানকার মতোই, একটি বিশেষ্য একইভাবে আল-ইয়াকীনের সাথে জোড়া। ইবন আব্বাস (রাঃ) এগুলো এনেছেন শব্দগঠনের তুলনা হিসেবে, কুরতুবীও সে উদ্দেশ্যেই এগুলো উল্লেখ করেছেন।"
          },
          {
            "en": "He then gives the reason the construction cannot be read as a noun and its adjective. If al-yaqin were an adjective describing haqq, it could not take the possessive, just as one does not say hadha rajulu al-zarif, this is the man of the clever, for the clever man. And it has been said, he adds, that the thing was attached to itself because the two words differ in wording. Al-Baghawi's whole comment on the verse is that same sentence: it was attached to itself because of the difference of the two words.",
            "bn": "এরপর তিনি কারণ দেখান, কেন এ গঠনকে বিশেষ্য আর তার বিশেষণ হিসেবে পড়া যায় না। আল-ইয়াকীন যদি হাক্কের বিশেষণ হতো, তাহলে তার সাথে সম্বন্ধ জোড়া বৈধ হতো না। যেমন চালাক লোক বোঝাতে কেউ হাযা রাজুলুয যারীফ, অর্থাৎ এ হলো চালাকের লোক, বলে না। তিনি আরও বলেন, কেউ কেউ বলেছেন: শব্দ দুটি ভিন্ন বলেই জিনিসটিকে তার নিজের সাথে জোড়া হয়েছে। বাগাভী এ আয়াতে পুরো মন্তব্যে শুধু এই একটি বাক্যই বলেছেন: দুই শব্দের ভিন্নতার কারণে একে নিজের সাথে জোড়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Certainty Reached by Tasting",
          "bn": "স্বাদ নিয়ে পাওয়া নিশ্চয়তা"
        },
        "p": [
          {
            "en": "As-Sa'di reads the phrase as a statement about knowledge. Haqq al-yaqin, he says, is the highest of the ranks of knowledge, for the highest rank of knowledge is yaqin, certainty, and that is the firm knowledge that neither shakes nor passes away. He then sets out three ranks of yaqin, each higher than the one before it. Of the commentators consulted for this verse, he is the only one to lay out such a scheme, so what follows is his account and is given here as his.",
            "bn": "সা'দী শব্দবন্ধটিকে পড়েন জ্ঞানের বিষয়ে একটি ঘোষণা হিসেবে। তাঁর মতে হাক্কুল ইয়াকীন হলো জ্ঞানের স্তরগুলোর মধ্যে সর্বোচ্চ। কারণ জ্ঞানের সবচেয়ে উঁচু স্তর ইয়াকীন, অর্থাৎ নিশ্চয়তা। আর তা হলো এমন অটল জ্ঞান, যা টলে না, হারিয়েও যায় না। এরপর তিনি ইয়াকীনের তিনটি স্তর সাজিয়ে দেখান, প্রতিটি আগেরটির চেয়ে উঁচু। এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলোর মধ্যে কেবল তিনিই এমন বিন্যাস দিয়েছেন। তাই নিচের কথাগুলো তাঁর ব্যাখ্যা, এবং তাঁর নামেই এখানে বলা হলো।"
          },
          {
            "en": "First is 'ilm al-yaqin, the knowledge of certainty, which is knowledge gained from a report. Then 'ayn al-yaqin, the eye of certainty, which is knowledge perceived by the sense of sight. Then haqq al-yaqin, the truth of certainty, which is knowledge perceived by the sense of taste and by direct contact. The order he gives moves from being told that something is so, to seeing it, to touching and tasting it. On his account, this verse places the Qur'an at the top of that order.",
            "bn": "প্রথম স্তর ইলমুল ইয়াকীন, নিশ্চয়তার জ্ঞান। এ জ্ঞান আসে খবর থেকে। তারপর আইনুল ইয়াকীন, নিশ্চয়তার চোখ। এ জ্ঞান ধরা পড়ে দৃষ্টিশক্তিতে। তারপর হাক্কুল ইয়াকীন, নিশ্চয়তার সত্য। এ জ্ঞান ধরা পড়ে স্বাদের অনুভূতিতে আর সরাসরি সংস্পর্শে। তাঁর ক্রমটা এভাবে এগোয়: আগে শোনা যে ব্যাপারটা এমন, তারপর নিজের চোখে দেখা, তারপর ছুঁয়ে আর স্বাদ নিয়ে জানা। তাঁর ব্যাখ্যায় এ আয়াত কুরআনকে বসিয়েছে এই ক্রমের সবচেয়ে উঁচু ধাপে।"
          },
          {
            "en": "He explains why. The Qur'an carries this description because of the knowledge in it, supported by decisive proofs, and the realities and the knowledge of faith that it contains; through these, haqq al-yaqin comes to whoever has tasted it. The last clause matters for a reader. As-Sa'di does not say that everyone who hears the Qur'an already holds this certainty. He says it comes to the one who tastes it, which turns a description of the Book into an invitation to the person reading it.",
            "bn": "কারণটাও তিনি বলেন। কুরআনে আছে অকাট্য প্রমাণে সমর্থিত জ্ঞান, আছে ঈমানের নানা হাকীকত ও মারিফাত। এসবের কারণেই কুরআনের এই গুণ। আর এগুলোর মাধ্যমে হাক্কুল ইয়াকীন লাভ করে সে, যে এর স্বাদ পেয়েছে। শেষ কথাটি পাঠকের জন্য গুরুত্বপূর্ণ। সা'দী বলেন না যে কুরআন শুনলেই সবাই এই নিশ্চয়তার অধিকারী হয়ে যায়। তিনি বলেন, তা আসে তার কাছে, যে এর স্বাদ নেয়। এতে কিতাবের বর্ণনাটাই হয়ে ওঠে পাঠকের প্রতি দাওয়াত।"
          }
        ]
      },
      {
        "h": {
          "en": "The Forgery Charge Answered",
          "bn": "বানোয়াট কথার অভিযোগের জবাব"
        },
        "p": [
          {
            "en": "The verse ends an argument that begins at 69:40. There the Qur'an is called the word of a noble messenger, and 69:41 to 69:43 deny that it is a poet's word or a soothsayer's and call it a revelation from the Lord of the worlds. Ma'arif al-Qur'an explains that the disbelievers used to accuse the Prophet ﷺ of being a poet and a soothsayer, and that these verses refute them. Then the verses from 69:44 onward add what it calls another invincible argument in support of the same claim.",
            "bn": "আয়াতটি এমন এক যুক্তির শেষ কথা, যার শুরু ৬৯:৪০ আয়াতে। সেখানে কুরআনকে বলা হয়েছে এক সম্মানিত রাসূলের বাণী। তারপর ৬৯:৪১ থেকে ৬৯:৪৩ আয়াত জানায়, এ কোনো কবির কথা নয়, গণকের কথাও নয়, বরং বিশ্বজগতের রবের কাছ থেকে নাজিল করা। মাআরিফুল কুরআন ব্যাখ্যা করে, কাফিররা নবী ﷺ-কে কবি ও গণক বলে অপবাদ দিত, আর এ আয়াতগুলো তাদের সেই কথা খণ্ডন করে। এরপর ৬৯:৪৪ থেকে শুরু করে পরের আয়াতগুলোতে আসে আরেকটি যুক্তি, যাকে মাআরিফুল কুরআন বলে অকাট্য।"
          },
          {
            "en": "That argument is put, it says, in strong language and by assuming the impossible: had the Prophet ﷺ forged a lie against Allah, he would have been seized and his life-artery cut. Ma'arif adds a cautionary note. The situation is hypothetical and concerns the Messenger of Allah in particular; it does not set down a rule that every claimant to prophethood is destroyed, and history records impostors who were not. Ibn Kathir's abridged text states the point outright: Muhammad ﷺ did not do any of this, and he is truthful, righteous and guided.",
            "bn": "মাআরিফুল কুরআনের ভাষায়, যুক্তিটা দেওয়া হয়েছে কঠিন ভাষায়, অসম্ভবকে ধরে নিয়ে। নবী ﷺ যদি আল্লাহর নামে মিথ্যা বানাতেন, তাঁকে পাকড়াও করা হতো, কেটে দেওয়া হতো তাঁর জীবনধমনী। সেখানে একটি সতর্কতার কথাও আছে। অবস্থাটা কাল্পনিক, আর তা বিশেষভাবে আল্লাহর রাসূলকে নিয়ে। নবুওয়াতের দাবিদার প্রত্যেককেই ধ্বংস করা হবে, এমন কোনো নিয়ম এখানে বেঁধে দেওয়া হয়নি। ইতিহাসে এমন ভণ্ড দাবিদারও আছে, যাদের উপর এমন শাস্তি আসেনি। ইবন কাসীরের সংক্ষিপ্ত সংস্করণ মূল কথাটা সোজাসুজি বলে: মুহাম্মাদ ﷺ এর কোনোটিই করেননি, তিনি সত্যবাদী, সৎ ও হিদায়াতপ্রাপ্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "One Book, Two Hearings",
          "bn": "এক কিতাব, দুই রকম শোনা"
        },
        "p": [
          {
            "en": "Between the argument and its verdict stand three verses about how the Book is received. It is a reminder for the God-fearing in 69:48; Allah knows that among the listeners are deniers in 69:49; and it is a regret upon the disbelievers in 69:50. Ibn Kathir sets beside the first words found at 41:44 (the number is this article's own pointer): say, it is for those who believe a guidance and a healing, while for those who do not believe there is heaviness in their ears and it is blindness for them. On that reading, one Book meets two kinds of hearing.",
            "bn": "যুক্তি আর তার রায়ের মাঝখানে আছে তিনটি আয়াত, মানুষ এ কিতাব কীভাবে গ্রহণ করে তা নিয়ে। ৬৯:৪৮ আয়াতে এটা মুত্তাকীদের জন্য উপদেশ। ৬৯:৪৯ আয়াতে আল্লাহ বলেন, তিনি জানেন শ্রোতাদের মধ্যে মিথ্যারোপকারীও আছে। ৬৯:৫০ আয়াতে এটা কাফিরদের জন্য আফসোস। প্রথম আয়াতটির পাশে ইবন কাসীর যে কথা রাখেন, তা আছে ৪১:৪৪ আয়াতে (আয়াত নম্বরটি এই লেখার দেওয়া): বলো, যারা ঈমান এনেছে তাদের জন্য এটা হিদায়াত ও শিফা। আর যারা ঈমান আনে না, তাদের কানে আছে বধিরতা, আর তাদের জন্য এটা অন্ধত্ব। এ ব্যাখ্যায় একই কিতাব দুই রকম কানে গিয়ে পৌঁছায়।"
          },
          {
            "en": "Al-Muyassar describes the denial as happening despite the clarity of the Qur'an's verses, and the regret as great remorse for the disbelievers when they see their punishment and see the bliss of those who believed in it. These verses speak only of what they name: the response of those the Qur'an addressed, and a regret on the Day of Resurrection. They license nothing against any living person or community, and they give no reader the right to place another person in either group. The question they leave is the reader's own.",
            "bn": "তাফসীরে মুয়াসসার বলে, কুরআনের আয়াতগুলো স্পষ্ট হওয়া সত্ত্বেও এই অস্বীকার ঘটে। আর আফসোস মানে কাফিরদের সেই গভীর অনুতাপ, যখন তারা নিজেদের শাস্তি দেখবে এবং কুরআনে ঈমান আনা মানুষদের নিয়ামত দেখবে। এ আয়াতগুলো যা বলে, শুধু সেটুকুই বলে: কুরআন যাদের সম্বোধন করেছিল তাদের সাড়া, আর কিয়ামতের দিনের আফসোস। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াতগুলোকে দলিল বানানো যায় না। অন্য কাউকে এর কোনো এক দলে ফেলে দেওয়ার অধিকারও কোনো পাঠকের নেই। যে প্রশ্নটা থেকে যায়, সেটা পাঠকের নিজের।"
          }
        ]
      },
      {
        "h": {
          "en": "Living by a Certain Word",
          "bn": "নিশ্চিত বাণী নিয়ে জীবন"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith to it, so none is quoted here, and none gives a cause of revelation for it. What they do give is enough to work with: an emphatic statement that the Qur'an is true beyond doubt, that the one who brought it did not invent it, and, in one reported reading, that the regret it warns of is certain as well. The surah does not end here. The next verse, 69:52, follows with its own instruction.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সাথে কোনো হাদিস যুক্ত করেনি। তাই এখানে কোনো হাদিস দেওয়া হলো না। শানে নুযূলও কোনো তাফসীরে নেই। তবে তাফসীরগুলো যা দেয়, তা নিয়ে ভাবার জন্য যথেষ্ট। জোর দিয়ে ঘোষণা: কুরআন সন্দেহাতীত সত্য, আর যিনি তা নিয়ে এসেছেন তিনি তা বানিয়ে বলেননি। আর বর্ণিত এক ব্যাখ্যা অনুযায়ী, কুরআন যে আফসোসের ব্যাপারে সতর্ক করে, সেটিও নিশ্চিত। সূরা এখানে শেষ হয়নি। পরের আয়াত ৬৯:৫২ নিজের একটি নির্দেশ নিয়ে আসে।"
          },
          {
            "en": "For the reader, the verse asks where the Qur'an sits in the mind. Many of us hold it somewhere between respect and uncertainty, honoured on the shelf but rarely trusted when a real decision comes. The verse removes that middle ground. It does not call the Qur'an likely, or persuasive, or worth considering; it calls it the truth of certainty. To agree with that while living by guesses is a gap that anyone who recites the verse honestly will notice in themselves.",
            "bn": "পাঠকের সামনে আয়াতটি প্রশ্ন রাখে: মনের কোথায় কুরআনের জায়গা? আমাদের অনেকে একে রাখি শ্রদ্ধা আর অনিশ্চয়তার মাঝামাঝি কোথাও। সম্মান করে তাকে তুলে রাখি, কিন্তু সত্যিকারের কোনো সিদ্ধান্তের সময় খুব কমই এর উপর ভরসা করি। আয়াতটি এই মাঝামাঝি জায়গাটা মুছে দেয়। কুরআনকে সম্ভাব্য বলে না, বিশ্বাসযোগ্য বা ভেবে দেখার মতোও বলে না। বলে নিশ্চিত সত্য। মুখে এ কথা মেনে নিয়ে জীবন চালাই আন্দাজের উপর: এই ফাঁকটা আন্তরিকভাবে আয়াতটি তিলাওয়াত করলে যে কেউ নিজের মধ্যেই টের পাবেন।"
          },
          {
            "en": "As-Sa'di's reading offers a way forward rather than a reproach. Certainty, on his account, is not only received by report; it is reached by tasting. That suggests a practice. Take one command or promise of the Qur'an that you know only as information, act on it with care for a season, and watch what it does in your life and in your prayer. Report, then sight, then taste: the movement he describes stays open to anyone who recites with attention and acts on what they read.",
            "bn": "সা'দীর ব্যাখ্যা তিরস্কার করে না, বরং সামনে এগোনোর পথ দেখায়। তাঁর মতে নিশ্চয়তা শুধু খবর শুনে আসে না, স্বাদ পেয়েই সেখানে পৌঁছাতে হয়। এখান থেকে একটা অনুশীলনের কথা মাথায় আসে। কুরআনের এমন একটি আদেশ বা প্রতিশ্রুতি বেছে নিন, যা আপনি শুধু তথ্য হিসেবে জানেন। কিছুদিন যত্নের সাথে তার উপর আমল করুন। তারপর দেখুন, আপনার জীবনে আর নামাজে তা কী বদল আনে। খবর, তারপর চোখে দেখা, তারপর স্বাদ। মনোযোগ দিয়ে তিলাওয়াত করে আর যা পড়ে সে অনুযায়ী আমল করে, এমন যে কারও জন্য তাঁর দেখানো এই পথ খোলা।"
          }
        ]
      }
    ]
  }
});
