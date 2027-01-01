/**
 * Tadabbur long-form articles — surah 68.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "68:1": {
    "sections": [
      {
        "h": {
          "en": "Four Words Before the Answer",
          "bn": "জবাবের আগে চারটি শব্দ"
        },
        "p": [
          {
            "en": "Nun, wa-l-qalami wa ma yasturun: Nun, by the pen and what they inscribe. The verse is four words in Arabic, and it is not yet a statement. Ma'arif al-Qur'an notes that the waw before the pen is the particle of oath, so two things are sworn by here, an instrument and what comes out of it. What the oath is sworn for arrives only in 68:2, which has its own page. This page asks which pen it is, and who is writing.",
            "bn": "নূন, ওয়াল কালামি ওয়া মা ইয়াসতুরূন: নূন, কলমের শপথ, আর তারা যা লেখে তার শপথ। আরবিতে শব্দ চারটি, কিন্তু কথা এখনো শেষ হয়নি। মাআরিফুল কুরআন মনে করিয়ে দেয়, কলমের আগের ওয়াও অক্ষরটি শপথের অব্যয়। অর্থাৎ এখানে শপথ হচ্ছে দুটি জিনিসের: একটা যন্ত্র, আর সেই যন্ত্র থেকে যা বেরোয়। কিসের জন্য এই শপথ, তা জানা যায় ৬৮:২ আয়াতে গিয়ে, আর তার আলাদা আলোচনা আছে। এখানে প্রশ্ন দুটি: কোন কলম, আর কারা লিখছে?"
          },
          {
            "en": "The verse opens with a single letter, one of the separate letters that stand at the head of some surahs: Ibn Kathir sets it beside Sad and Qaf, and at-Tabari holds both ways of reciting it sound, its last n voiced clearly or merged into the next word. What Allah means by it He knows best, as Ma'arif says of all these letters, and the pages on 2:1 and 50:1 take the subject up. Al-Qurtubi cites some who call the whole surah Makkan and others who divide it; both groups place this opening in Makkah.",
            "bn": "আয়াতের শুরু একটিমাত্র হরফ দিয়ে, কিছু সূরার মাথায় যেমন বিচ্ছিন্ন হরফ থাকে: ইবন কাসীর একে সোয়াদ ও কাফের পাশে রাখেন, আর তাবারীর মতে এর শেষ নূন স্পষ্ট করে পড়া বা পরের শব্দে মিলিয়ে পড়া, দুটোই সঠিক। এ হরফে আল্লাহ কী বুঝিয়েছেন তা তিনিই ভালো জানেন, এমন সব হরফ নিয়ে মাআরিফুল কুরআনের কথাও তা-ই, আর বিষয়টির আলোচনা আছে ২:১ ও ৫০:১ আয়াতে। নাযিলের জায়গা নিয়ে কুরতুবী কারও কারও মত আনেন যে পুরো সূরাই মক্কী, আবার কেউ কেউ সূরাটিকে ভাগ করেন। তবে এই শুরুটুকুকে দুই দলই মক্কায় রাখেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Pen That Ever Wrote",
          "bn": "যত কলমে যত লেখা"
        },
        "p": [
          {
            "en": "Ibn Kathir gives first what he calls the apparent sense: the pen as a kind, whatever is used for writing. He sets beside it 96:3 to 96:5, where the Lord who is Most Generous taught by the pen, taught man what he did not know. As-Sa'di reads it the same way in his single line on this verse. Pen, he says, is a generic noun that takes in all pens, those with which knowledge is written and by which prose and verse are set down in lines.",
            "bn": "ইবন কাসীর আগে বলেন বাহ্যত যে অর্থ বোঝা যায়: কলম এখানে জাতিবাচক, যা দিয়েই লেখা হয় তা-ই। পাশে তিনি রাখেন ৯৬:৩ থেকে ৯৬:৫ আয়াত। সেখানে পরম দানশীল রব কলম দিয়ে শিখিয়েছেন, মানুষকে শিখিয়েছেন যা সে জানত না। এ আয়াতে সাদীর তাফসীর মাত্র এক লাইনের, আর তাতেও একই কথা। তিনি বলেন, কলম শব্দটি জাতিবাচক, সব কলমই এর ভেতরে পড়ে: যে কলমে জ্ঞানের কথা লেখা হয়, যে কলমে গদ্য আর পদ্য সাজানো হয় লাইনে লাইনে।"
          },
          {
            "en": "Al-Qurtubi stretches the word further. The oath, he says, falls on every pen used for writing by those in heaven and those on earth. The Muyassar names the two groups: it is the pen with which the angels and people write. Read this way, the verse is not pointing at one exalted object beyond human reach. It takes in the recording angel's pen and the schoolchild's too. Al-Qurtubi's division of pens into three is set out at 96:4.",
            "bn": "কুরতুবী শব্দটিকে আরও ছড়িয়ে দেন। তাঁর কথায়, আসমানে যারা আছে আর জমিনে যারা আছে, তারা যত কলমে লেখে, শপথ তার সবগুলোর উপর পড়ে। মুয়াসসার দুই দলের নাম ধরে বলে: যে কলমে ফেরেশতারা লেখেন আর মানুষ লেখে। এভাবে পড়লে আয়াতটি মানুষের নাগালের বাইরের কোনো একটি মহান বস্তুর কথা বলছে না। আমল লেখা ফেরেশতার কলম এর ভেতরে আছে, স্কুলের বাচ্চার কলমও আছে। কলমকে কুরতুবী যে তিনটি ভাগে সাজান, তা আছে ৯৬:৪ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Pen That Wrote First",
          "bn": "সবার আগে লিখেছিল যে কলম"
        },
        "p": [
          {
            "en": "Others hold that one particular pen is sworn by. Al-Qurtubi relays it from Ibn 'Abbas (RA): this is an oath by the pen that Allah created and commanded, so that it ran, writing all that will be until the Day of Resurrection. At-Tabari takes this side. The pen, he says, is the familiar pen, except that the one our Lord swore by is the pen He created and ordered to write everything that is to be. Ibn Kathir reports the view from others, who give it a time: fifty thousand years before the heavens and the earth were created.",
            "bn": "অন্যদের মতে শপথটা বিশেষ একটি কলমের। কুরতুবী ইবন আব্বাস (রাঃ) থেকে আনেন: এ শপথ সেই কলমের, যা আল্লাহ সৃষ্টি করে আদেশ দিলেন, আর তা চলতে শুরু করল, কিয়ামত পর্যন্ত যা কিছু হবে সব লিখে গেল। তাবারীও এ পক্ষে। তিনি বলেন, কলম বলতে চেনা কলমই বোঝায়। তবে আমাদের রব যে কলমের শপথ করেছেন তা সেই কলম, যাকে তিনি সৃষ্টি করে যা কিছু হবে সব লেখার আদেশ দিয়েছিলেন। ইবন কাসীর মতটি আনেন অন্যদের বরাতে। তাঁরা সময়টাও বলেন: আসমান ও জমিন সৃষ্টির পঞ্চাশ হাজার বছর আগে।"
          },
          {
            "en": "Two narrations stand behind this view. One is in Sahih Muslim (2653), from 'Abdullah ibn 'Amr (RA): Allah wrote the measures of the creatures fifty thousand years before He created the heavens and the earth. It speaks of the writing without naming a pen, and its wording is quoted at 85:19. The other says that the pen was the first thing Allah created and that He told it to write. Abu Dawud records it (4700) from 'Ubada ibn as-Samit (RA) without a grading, and it is quoted at 96:4. At-Tirmidhi has a shorter wording from 'Ubada (3319), which he calls hasan sahih gharib.",
            "bn": "এ মতের পেছনে দুটি বর্ণনা আছে। একটি সহীহ মুসলিমে (২৬৫৩), আবদুল্লাহ ইবন আমর (রাঃ) থেকে: আসমান ও জমিন সৃষ্টির পঞ্চাশ হাজার বছর আগে আল্লাহ সৃষ্টিকুলের তাকদীর লিখে রেখেছেন। সেখানে লেখার কথা আছে, কলমের নাম নেই। এর পুরো ভাষ্য আছে ৮৫:১৯ আয়াতের আলোচনায়। অন্যটি বলে, আল্লাহ সবার আগে কলম সৃষ্টি করে তাকে লিখতে বলেছিলেন। আবু দাউদ (৪৭০০) তা এনেছেন উবাদা ইবনুস সামিত (রাঃ) থেকে, কোনো মান উল্লেখ করেননি। এর ভাষ্য আছে ৯৬:৪ আয়াতের আলোচনায়। তিরমিযীর কাছে উবাদা (রাঃ) থেকেই আরেকটু ছোট একটি ভাষ্য আছে (৩৩১৯), তিনি একে বলেছেন হাসান সহীহ গরীব।"
          },
          {
            "en": "The moment behind the second narration is worth keeping. At-Tabari and al-Qurtubi both tell that 'Ubada (RA) was dying, and that this was his counsel to his son al-Walid: fear Allah, and know that you will not truly fear Him, nor reach knowledge, until you believe in Allah alone and in the decree, its good and its ill. Then he told him about the pen. On this reading the oath is by a pen whose writing was finished long before any listener was born.",
            "bn": "দ্বিতীয় বর্ণনাটি কোন মুহূর্তের, তা মনে রাখার মতো। তাবারী ও কুরতুবী দুজনেই জানান, উবাদা (রাঃ) তখন মৃত্যুশয্যায়, আর এ ছিল ছেলে ওয়ালীদের জন্য তাঁর অসিয়ত: আল্লাহকে ভয় করো, আর জেনে রেখো, এক আল্লাহর উপর আর তাকদীরের ভালো-মন্দের উপর ঈমান না আনা পর্যন্ত তুমি সত্যিকারের তাকওয়ায় পৌঁছাবে না, ইলমেও না। তারপরই তিনি কলমের কথা বললেন। এ মত অনুযায়ী শপথ হচ্ছে এমন এক কলমের, যার লেখা কোনো শ্রোতার জন্মের বহু আগেই শেষ হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Mujahid and the Reminder's Pen",
          "bn": "মুজাহিদের কথায় যিকিরের কলম"
        },
        "p": [
          {
            "en": "A third answer comes from Mujahid. At-Tabari records from him, by two chains, that this is the pen with which the Reminder, adh-dhikr, was written, and al-Qurtubi and Ibn Kathir carry the same words. Al-Baghawi gives it as his own explanation: it is the pen with which Allah wrote the Reminder. None of the four stops at this verse to say what the Reminder is, so this page leaves the word as Mujahid left it.",
            "bn": "তৃতীয় উত্তরটি মুজাহিদের। তাবারী দুই সনদে তাঁর কথা আনেন: এ সেই কলম, যা দিয়ে যিকির লেখা হয়েছে। কুরতুবী আর ইবন কাসীরও একই কথা উদ্ধৃত করেন। বাগাভী একে নিজের ব্যাখ্যা হিসেবেই দেন: এ সেই কলম, যা দিয়ে আল্লাহ যিকির লিখেছেন। যিকির বলতে এখানে ঠিক কী বোঝানো হচ্ছে, এ আয়াতে এসে চারজনের কেউ তা খুলে বলেননি। তাই মুজাহিদ শব্দটি যেভাবে রেখে গেছেন, এ আলোচনাও সেভাবেই রাখে।"
          },
          {
            "en": "Al-Qurtubi closes with a saying he leaves unnamed: Allah created the first pen and it wrote in the Reminder what would come to be, and He placed it with Him above His Throne; then He created a second pen, for writing on the earth. Ma'arif al-Qur'an relays a similar saying about two pens and leaves the question open: the pen of destinies, the angels', people's, any or all of them. A little further on it calls it immaterial whether the pen of destinies or pens in general are meant, and turns to the second thing sworn by, what they write.",
            "bn": "কলমের আলোচনা কুরতুবী শেষ করেন কারও নাম না নিয়ে একটি কথা এনে: আল্লাহ প্রথম কলম সৃষ্টি করলেন, আর যা কিছু হবে তা সে যিকিরে লিখল। তা তিনি নিজের কাছে আরশের উপরে রাখলেন। তারপর সৃষ্টি করলেন দ্বিতীয় কলম, জমিনে লেখার জন্য। মাআরিফুল কুরআনও দুই কলমের কাছাকাছি একটি কথা আনে, তবে প্রশ্নটা খোলাই রাখে: তাকদীরের কলম, ফেরেশতাদের কলম, মানুষের কলম, এর যেকোনোটি বা সবগুলোই হতে পারে। একটু পরে সেখানে এও বলা হয়, তাকদীরের কলম বোঝানো হোক বা সাধারণভাবে সব কলম, তাতে কিছু যায় আসে না। এরপর আলোচনা যায় শপথের দ্বিতীয় জিনিসে: তারা যা লেখে।"
          }
        ]
      },
      {
        "h": {
          "en": "What They Write, or Do",
          "bn": "যা লেখে, নাকি যা করে"
        },
        "p": [
          {
            "en": "Then comes the second half of the oath, wa ma yasturun. Ibn 'Abbas (RA), Mujahid and Qatada all gloss it in the plainest way, what they write. At-Tabari records all three, and his text adds that satara is said of someone who writes a book out. Ibn Kathir also carries a second gloss from Ibn 'Abbas (RA), through Abu ad-Duha: what they do. He sets the two side by side and draws no conclusion.",
            "bn": "এবার শপথের দ্বিতীয় অংশ: ওয়া মা ইয়াসতুরূন। ইবন আব্বাস (রাঃ), মুজাহিদ ও কাতাদা একেবারে সরল অর্থ দেন: তারা যা লেখে। তাবারী তিনজনের কথাই এনেছেন, আর তাঁর তাফসীরে এও আছে যে কেউ কিতাব লিখলে আরবিতে বলা হয় সাতারা। ইবন কাসীর ইবন আব্বাস (রাঃ) থেকে আরেকটি ব্যাখ্যাও আনেন, আবুদ দুহার সূত্রে: তারা যা করে। দুটি কথা তিনি পাশাপাশি রাখেন, কোনো সিদ্ধান্ত টানেন না।"
          },
          {
            "en": "At-Tabari then turns to the small word ma. His first explanation takes it as that which: by the pen, and by that which they trace and write. On this, he says, the oath is by the creatures and their deeds. He allows a second sense, in which ma turns the verb into their writing, and then the oath is by the written word, as though it said: Nun, by the pen and the book. His first reading keeps the eye on those who write, his second on the page. Al-Qurtubi notes the same two constructions and glosses them as their written lines, or their act of writing.",
            "bn": "তাবারী এরপর ছোট্ট মা শব্দটির দিকে ফেরেন। তাঁর প্রথম ব্যাখ্যায় এর মানে যা: কলমের শপথ, আর তারা যা আঁকে ও লেখে তার শপথ। তখন শপথটা দাঁড়ায় সৃষ্টিকুল আর তাদের কাজের নামে। তিনি বলেন, দ্বিতীয় একটি অর্থও হতে পারে: তাদের লেখা, অর্থাৎ লেখার কাজটাই। তখন শপথ হয় লিখিত কথার নামে, যেন বলা হলো: নূন, কলম ও কিতাবের শপথ। তাঁর প্রথম অর্থে চোখ থাকে যারা লিখছে তাদের দিকে, দ্বিতীয়টিতে পাতার দিকে। কুরতুবীও একই দুই গঠনের কথা বলেন, আর অর্থ করেন: তাদের লেখা লাইনগুলো, অথবা তাদের লেখার কাজ।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is Holding It",
          "bn": "কলমটা কার হাতে"
        },
        "p": [
          {
            "en": "The verb is plural, they inscribe, and the verse names no writers. As-Suddi answers that it means the angels and what they record of the servants' deeds. Al-Qurtubi gives this as the answer of Ibn 'Abbas (RA) too, and al-Baghawi offers no other: what the recording angels write of the deeds of the children of Adam. On this reading, lines are being added to the thing sworn by even while the verse is recited. The scribes themselves are described in 82:11, and 45:29 tells of a record that speaks.",
            "bn": "ক্রিয়াটি বহুবচনে: তারা লেখে। কারা, আয়াত তা বলে না। সুদ্দীর উত্তর: ফেরেশতারা, আর বান্দাদের যে আমল তাঁরা লিখে রাখেন। কুরতুবী এ উত্তর ইবন আব্বাস (রাঃ)-এর নামেও আনেন। বাগাভী শুধু এটাই বলেন: আমল লেখার দায়িত্বে থাকা ফেরেশতারা আদম সন্তানের যেসব কাজ লিখে রাখেন। এভাবে পড়লে, আয়াতটি তিলাওয়াত করার মুহূর্তেও সেই লেখায় নতুন লাইন যোগ হচ্ছে, যার শপথ করা হয়েছে। এই লেখক ফেরেশতাদের পরিচয় আছে ৮২:১১ আয়াতে, আর ৪৫:২৯ আয়াত এমন এক কিতাবের কথা বলে, যা নিজেই কথা বলে।"
          },
          {
            "en": "The second answer al-Qurtubi gives under the words it is said: they are people, who write and by writing understand each other. That small addition says what writing is for: a mind reaching another that is not in the room. At the end of his note al-Qurtubi leaves space for both views. The word may cover everyone who writes, or the recording angels, according to the disagreement. The Muyassar joins the two, angels and people, and describes what they write in three words: good, benefit and knowledge.",
            "bn": "দ্বিতীয় উত্তরটি কুরতুবী আনেন 'বলা হয়' বলে: তারা মানুষ, যারা লেখে আর লেখা দিয়ে একে অন্যকে বোঝে। লেখা কেন দরকার, এই ছোট্ট কথাটুকুতে তা ধরা পড়ে। সামনে নেই এমন মানুষের কাছেও মনের কথা পৌঁছে যায়। শেষে কুরতুবী দুই মতের জন্যই জায়গা রাখেন: শব্দটি যারা লেখে তাদের সবাইকে বোঝাতে পারে, অথবা আমল লেখা ফেরেশতাদের, মতভেদ যেমন আছে তেমন। মুয়াসসার দুই দলকে এক করে, ফেরেশতা ও মানুষ, আর তারা যা লেখে তার পরিচয় দেয় তিনটি শব্দে: কল্যাণ, উপকার আর জ্ঞান।"
          },
          {
            "en": "Those three words deserve a second look. Not everything written is good, beneficial or learned, and the Muyassar does not claim that it is; it describes the writing that is sworn by. The angels' record, in al-Baghawi's words, has no such limit: it holds the deeds of the children of Adam. Set side by side, the two let a reader hear the oath in two ways, as an honour paid to writing that does people some good, and as a reminder that an account is being kept.",
            "bn": "এই তিনটি শব্দে একটু থামা যায়। যা কিছু লেখা হয় তার সবই কল্যাণ, উপকার বা জ্ঞান নয়, আর মুয়াসসার সে দাবিও করে না। যে লেখার শপথ হচ্ছে, সে শুধু তার পরিচয় দিচ্ছে। বাগাভীর কথায় ফেরেশতাদের খাতায় এমন কোনো সীমা নেই, সেখানে আছে আদম সন্তানের আমল। দুটো পাশাপাশি রাখলে শপথটি দুটি অর্থে শোনা যায়। যে লেখা মানুষের কাজে আসে, এ তার সম্মান। আবার এ মনে করিয়ে দেয়, একটা হিসাব লেখা চলছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Swords, Tongues and Pens",
          "bn": "তলোয়ার, জিহ্বা আর কলম"
        },
        "p": [
          {
            "en": "Why swear by a pen at all? Ibn Kathir answers from the side of the gift: with this oath Allah draws His creatures' attention to His favour in teaching them to write, by which the sciences are reached. Al-Qurtubi answers from the pen itself. Allah swore by it, he says, because of the bayan in it, the power to make things clear, like the tongue. Carry his comparison a step further and the pen becomes a second tongue, which goes on speaking when its owner has left the room. Qatada's saying that the pen is a favour is told at 96:4.",
            "bn": "কলমের শপথ কেন? ইবন কাসীর উত্তর দেন নিয়ামতের দিক থেকে। এ শপথে আল্লাহ সৃষ্টিকে মনে করিয়ে দেন তাঁর এক অনুগ্রহের কথা: তিনি তাদের লিখতে শিখিয়েছেন, আর লেখা দিয়েই নানা জ্ঞান অর্জন হয়। কুরতুবী উত্তর খোঁজেন কলমের ভেতরেই। তিনি বলেন, আল্লাহ কলমের শপথ করেছেন তার বায়ানের কারণে, কথা স্পষ্ট করে বলার যে ক্ষমতা জিহ্বারও আছে। তুলনাটা একটু টেনে নিলে বলা যায়, কলম মানুষের দ্বিতীয় জিহ্বা, মালিক ঘর ছেড়ে গেলেও যে কথা বলে যায়। কলম যে নিয়ামত, কাতাদার সে কথা আছে ৯৬:৪ আয়াতের আলোচনায়।"
          },
          {
            "en": "Al-Qurtubi then quotes two lines by al-Busti, whom he calls Abu al-Fath and Ma'arif calls Abu Hatim. Heroes, the poet says, may some day swear by their sword and count it among the things that win glory; for the writers' pen it is honour enough, for all time, that Allah swore by the pen. Poets have many verses ranking the pen above the sword, al-Qurtubi remarks, and these are the highest of them. Ma'arif adds that great tasks are accomplished by the pen, which plays a mighty role even in conquests.",
            "bn": "এরপর কুরতুবী বুস্তীর দুটি পঙক্তি আনেন। কবির নাম তিনি লেখেন আবুল ফাতহ, মাআরিফুল কুরআন লেখে আবূ হাতিম। কবি বলেন, বীরেরা একদিন তলোয়ারের কসম করুক, তাকে গৌরবের জিনিস বলে গুনুক। লেখকদের কলমের জন্য চিরকাল এ সম্মানই যথেষ্ট যে আল্লাহ কলমের শপথ করেছেন। কুরতুবীর মন্তব্য, তলোয়ারের উপরে কলমকে স্থান দিয়ে কবিদের অনেক পঙক্তি আছে, তার মধ্যে এগুলোই সবার উপরে। মাআরিফুল কুরআন যোগ করে, বড় বড় কাজ কলমেই হয়, দেশ জয়েও তার বিরাট ভূমিকা।"
          }
        ]
      },
      {
        "h": {
          "en": "Fixed Writing, Loose Talk",
          "bn": "লেখা থাকে, মুখের কথা ওড়ে"
        },
        "p": [
          {
            "en": "An oath looks ahead to what it supports, and this one looks ahead to 68:2, the reply to those who called the Messenger ﷺ a madman. How the commentators join the two verses is told there. One contrast can be seen from this verse alone; it is a reader's observation, not anyone's tafsir. The accusation was something said, and talk of that kind shifts with the speaker. What the oath calls on is something written. Against a word thrown in scorn, the surah sets the pen and its lines.",
            "bn": "শপথ তাকিয়ে থাকে তার পরের কথার দিকে। এখানে পরের কথা ৬৮:২, রাসূল ﷺ-কে যারা পাগল বলেছিল তাদের জবাব। তাফসীরকারেরা দুই আয়াতকে কীভাবে মেলান, তা ওই আয়াতের আলোচনাতেই আছে। তবে একটা বৈপরীত্য শুধু এ আয়াত থেকেই চোখে পড়ে। এটি পাঠকের পর্যবেক্ষণ, কারও তাফসীর নয়। অপবাদটা ছিল মুখের কথা, আর তেমন কথা বক্তা বদলালে বদলে যায়। শপথে ডাকা হলো লেখা জিনিসকে। তাচ্ছিল্য করে ছুঁড়ে দেওয়া একটা শব্দের সামনে সূরাটি রাখল কলম আর তার লাইনগুলো।"
          },
          {
            "en": "One limit has to be stated plainly. The charge this oath answers was made by the idolaters of Makkah against the Prophet ﷺ, and the verse describes what Allah swore by in answering it. It licenses nothing against any living person or community, and it gives nobody a label to use today. Nor does the honour given to the pen lower those who cannot write. The one this oath defends did not himself write, a point the page on 96:4 takes up.",
            "bn": "একটা সীমা স্পষ্ট করে বলা দরকার। যে অপবাদের জবাবে এ শপথ, তা মক্কার মুশরিকরা দিয়েছিল নবী ﷺ-কে। জবাবে আল্লাহ কিসের শপথ করেছেন, আয়াতটি সে কথাই বলে। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না, কারও গায়ে সাঁটার মতো কোনো তকমাও হাতে তুলে দেয় না। কলমের এ সম্মান লিখতে না জানা মানুষকে ছোটও করে না। এ শপথ যাঁর পক্ষে, তিনি নিজে লিখতেন না, সে কথা আছে ৯৬:৪ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "My Line on the Page",
          "bn": "পাতায় আমার লাইনটি"
        },
        "p": [
          {
            "en": "Between these readings a reader stands among three kinds of writing. One was finished before the heavens and the earth, and it is not mine to read. One is being written now, about me. The third I write myself: messages, notes, signatures, a comment under a stranger's post. If the Muyassar's description is taken as a measure, the question for that third kind is simple. Is there any good, benefit or knowledge in it? If there is none, it may still find its place among my recorded deeds.",
            "bn": "এই মতগুলোর মাঝখানে দাঁড়িয়ে পাঠক নিজের চারপাশে তিনটি লেখা দেখতে পান। একটি শেষ হয়েছে আসমান ও জমিনেরও আগে, তা পড়া আমার কাজ নয়। একটি এখন লেখা হচ্ছে, আমাকে নিয়ে। আর তৃতীয়টি আমি নিজে লিখি: মেসেজ, নোট, সই, অচেনা কারও পোস্টের নিচে মন্তব্য। মুয়াসসারের দেওয়া পরিচয়কে মাপকাঠি ধরলে এই তৃতীয় লেখার জন্য প্রশ্নটা সহজ। এতে কি কল্যাণ, উপকার বা জ্ঞানের কিছু আছে? যদি কিছুই না থাকে, তবু আমার আমলের খাতায় সেটা উঠতে পারে।"
          },
          {
            "en": "The verse also changes how learning to write looks. Ibn Kathir counts writing as a favour through which knowledge is reached, so a child's first crooked letters, a teacher's corrections in the margin and a grandmother learning to sign her name all belong to the gift this oath points at. Anyone who can read this sentence has received it. Thanks for it can be small: one true thing written today, a debt recorded fairly, a verse copied out slowly enough to be understood.",
            "bn": "লিখতে শেখাকেও আয়াতটি অন্য চোখে দেখতে শেখায়। ইবন কাসীরের কথায় লেখা এমন এক নিয়ামত, যা দিয়ে জ্ঞানের নাগাল মেলে। তাহলে বাচ্চার প্রথম আঁকাবাঁকা অক্ষর, খাতার পাশে শিক্ষকের শুধরে দেওয়া দাগ, নাম সই করতে শেখা কোনো দাদি, সবই সেই নিয়ামতের অংশ, যার দিকে এ শপথ চোখ ফেরায়। এই বাক্যটি যিনি পড়তে পারছেন, তিনিও তা পেয়েছেন। এর শুকরিয়া খুব ছোট কিছু দিয়েও হতে পারে: আজ লেখা একটা সত্য কথা, ঠিকঠাক লিখে রাখা একটা দেনা, বুঝে বুঝে ধীরে নকল করা একটা আয়াত।"
          }
        ]
      }
    ]
  },
  "68:2": {
    "sections": [
      {
        "h": {
          "en": "An Oath Comes to Its Point",
          "bn": "শপথ পৌঁছাল মূল কথায়"
        },
        "p": [
          {
            "en": "Ma anta bi-ni'mati rabbika bi-majnun: you are not, by the favour of your Lord, a madman. The verse is five words long in Arabic, and it does not stand alone. Surah al-Qalam opens with the letter Nun and an oath by the pen and what they inscribe (68:1), and an oath in Arabic waits for its answer. Al-Qurtubi names this verse as that answer, the jawab al-qasam, and notes that it is a negation. The oath is sworn, then, not to assert something new about the Prophet ﷺ but to deny something that had been said about him.",
            "bn": "মা আনতা বিনি'মাতি রাব্বিকা বিমাজনূন: তোমার প্রতিপালকের অনুগ্রহে তুমি পাগল নও। আরবিতে আয়াতটি পাঁচ শব্দের, আর নিজে নিজে দাঁড়ায় না। সূরা কলম শুরু হয় নূন অক্ষর দিয়ে, তারপর কলমের শপথ আর লেখকেরা যা লেখে তার শপথ (৬৮:১)। আরবিতে শপথ উচ্চারিত হলে তার জবাবের অপেক্ষা থাকে। কুরতুবী এ আয়াতকেই সেই জবাব বলেছেন, জাওয়াবুল কাসাম, আর জানিয়েছেন যে বাক্যটি নাকচসূচক। তাহলে শপথটা নবী ﷺ সম্পর্কে নতুন কিছু প্রতিষ্ঠার জন্য নয়। তাঁর সম্পর্কে যা বলা হচ্ছিল, সেটা নাকচ করাই এর কাজ।"
          },
          {
            "en": "As-Sa'di draws the two verses together. The pen and the many kinds of speech written with it, he says, are among Allah's great signs, worthy of having Allah swear by them, and the oath is sworn on the innocence of His Prophet Muhammad ﷺ from the madness his enemies attributed to him. The instrument of writing and the record it leaves are called as witnesses to the soundness of a man. What the surah says about the pen itself belongs to 68:1; here the point is where the oath comes down.",
            "bn": "সা'দী দুই আয়াতকে এক সূত্রে বাঁধেন। তাঁর ভাষায়, কলম আর কলম দিয়ে লেখা নানা রকম কথা আল্লাহর মহান নিদর্শনের অন্তর্ভুক্ত, এগুলোর নামে আল্লাহর শপথ করাই সাজে। আর শপথটা করা হয়েছে তাঁর নবী মুহাম্মাদ ﷺ-এর নির্দোষিতার উপর, শত্রুরা তাঁর দিকে যে পাগলামির অপবাদ জুড়ে দিয়েছিল তা থেকে। লেখার যন্ত্র আর তার রেখে যাওয়া লেখা, দুটোকেই ডাকা হচ্ছে একজন মানুষের সুস্থতার সাক্ষী হিসেবে। কলম নিয়ে সূরার নিজস্ব আলোচনা ৬৮:১ আয়াতের বিষয়। এখানে দেখার বিষয় হলো, শপথটা গিয়ে কোথায় পড়ল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Charge Behind the Denial",
          "bn": "নাকচের পেছনের অভিযোগ"
        },
        "p": [
          {
            "en": "At-Tabari reads the verse as Allah addressing His Prophet Muhammad ﷺ and, by it, giving the lie to the idolaters of Quraysh who had told him: you are mad. Al-Qurtubi gives the charge in fuller form. The idolaters used to say of the Prophet ﷺ that he was mad, that a devil was in him, and al-Qurtubi identifies this with their words recorded in 15:6: O you to whom the Reminder has been sent down, you are surely mad. Allah, he says, sent down this verse as a rebuttal of them and a denial of their claim.",
            "bn": "তাবারীর ব্যাখ্যায় আল্লাহ এখানে তাঁর নবী মুহাম্মাদ ﷺ-কে সম্বোধন করছেন, আর এর মাধ্যমে কুরাইশের মুশরিকদের মিথ্যাবাদী সাব্যস্ত করছেন, যারা তাঁকে বলেছিল: তুমি পাগল। কুরতুবী অভিযোগটা আরও খুলে বলেন। মুশরিকরা নবী ﷺ সম্পর্কে বলত, সে পাগল, তার উপর শয়তান ভর করেছে। কুরতুবী এ কথাকে মিলিয়েছেন ১৫:৬ আয়াতে উদ্ধৃত তাদের উক্তির সঙ্গে: হে ওই ব্যক্তি, যার উপর জিকির নাজিল হয়েছে, তুমি তো নিশ্চয়ই পাগল। তাঁর মতে আল্লাহ এ আয়াত নাজিল করেছেন তাদের কথার জবাব দিতে আর তাদের দাবি মিথ্যা প্রমাণ করতে।"
          },
          {
            "en": "Al-Baghawi likewise calls the verse an answer to that saying of theirs in 15:6. Ibn Kathir, without naming a tribe, describes the accusers by what they did: the ignorant among his people, who denied the guidance and the clear truth he had brought and, because of it, ascribed madness to him. On his reading the charge was less a judgement on a man's behaviour than a reaction to his message. The word was aimed at the messenger, but what it was meant to discredit was what he had been sent with.",
            "bn": "বাগাভীও আয়াতটিকে ১৫:৬ আয়াতে বর্ণিত তাদের সেই কথার জবাব বলেছেন। ইবন কাসীর কোনো গোত্রের নাম নেননি। অভিযোগকারীদের তিনি চিনিয়েছেন তাদের কাজ দিয়ে: তাঁর কওমের অজ্ঞ লোকেরা, যারা তাঁর আনা হিদায়াত আর সুস্পষ্ট সত্যকে মিথ্যা বলেছিল, আর সে কারণেই তাঁর দিকে পাগলামির অপবাদ দিয়েছিল। তাঁর পাঠে অভিযোগটা যতটা না কারও আচরণ নিয়ে রায়, তার চেয়ে বেশি দাওয়াতের প্রতি প্রতিক্রিয়া। শব্দটা ছোড়া হয়েছিল রাসূলের দিকে, কিন্তু তা দিয়ে খাটো করতে চাওয়া হয়েছিল তাঁর আনা বার্তাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Word Was Madness",
          "bn": "অপবাদের জন্য পাগল শব্দই কেন"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an suggests, with a cautious 'probably', why the charge took this particular shape. When revelation came to him, a visible change came over him: the colour of his face would change, he might appear to be in grief, or he would bow his head, and when the state had passed he would recite to the people what had been revealed. This lay beyond the understanding of the pagans, Ma'arif says, and so they took the experience of receiving revelation for insanity. What they could not account for, they named with the nearest word they had.",
            "bn": "অপবাদটা ঠিক এই চেহারা কেন নিল, মাআরিফুল কুরআন তার সম্ভাব্য কারণ দেখায়, সাবধানে 'সম্ভবত' বলে। ওহি নাজিলের সময় তাঁর মধ্যে বাইরে থেকে দেখা যায় এমন পরিবর্তন আসত। চেহারার রং বদলে যেত, কখনো তাঁকে বিষণ্ণ মনে হতো, কখনো মাথা নিচু করে রাখতেন। অবস্থাটা কেটে গেলে যা নাজিল হয়েছে তা লোকদের পড়ে শোনাতেন। মাআরিফের কথায়, ব্যাপারটা মুশরিকদের বোঝার বাইরে ছিল, তাই ওহি গ্রহণের এ অভিজ্ঞতাকে তারা পাগলামি ধরে নিল। যার ব্যাখ্যা তাদের জানা ছিল না, তাকে তারা হাতের কাছের শব্দটা দিয়েই ডাকল।"
          },
          {
            "en": "Its second suggestion, marked 'presumably', concerns the message itself. He told his people and the whole world that nothing is worthy of worship except Allah, and that idols carved by their own hands could neither benefit nor harm anyone. His voice of truth sounded alone, without apparent means or support, against everyone, and people without foresight could not imagine him reaching his goal, so they called it insanity. Some, Ma'arif adds, called him insane for the sake of it, without any reason. Having no way to refute his teaching, the label was all they had left.",
            "bn": "মাআরিফের দ্বিতীয় অনুমান, যার সঙ্গে আছে 'সম্ভবত' কথাটি, দাওয়াতকে ঘিরে। তিনি নিজের কওম আর গোটা দুনিয়াকে জানালেন, আল্লাহ ছাড়া ইবাদতের যোগ্য কেউ নেই। নিজেদের হাতে খোদাই করা মূর্তি কারও কোনো উপকারও করতে পারে না, ক্ষতিও না। চোখে পড়ার মতো কোনো উপায় বা সহায় ছাড়াই সত্যের এই কণ্ঠ একা দাঁড়িয়েছিল সবার বিরুদ্ধে। দূরদৃষ্টিহীন লোকেরা ভাবতেই পারেনি যে তিনি লক্ষ্যে পৌঁছাবেন, তাই এর নাম দিল পাগলামি। মাআরিফ যোগ করে, কেউ কেউ কোনো কারণ ছাড়া শুধু বলার জন্যই তাঁকে পাগল বলত। তাঁর শিক্ষা খণ্ডন করার কোনো পথ না পেয়ে তকমা লাগানোই ছিল তাদের শেষ সম্বল।"
          }
        ]
      },
      {
        "h": {
          "en": "Mercy, Prophethood or Protection",
          "bn": "রহমত, নবুওয়াত নাকি হেফাজত"
        },
        "p": [
          {
            "en": "The phrase that sits in the middle of the verse, bi-ni'mati rabbika, by the favour of your Lord, carries more than a single reading, and the commentators lay them side by side. Al-Qurtubi gives first: by the mercy of your Lord, and he says outright that ni'ma here means rahma. On this reading the Prophet ﷺ is not mad because his Lord's mercy is upon him, and the denial rests on what Allah has done for him rather than on any claim he makes for himself.",
            "bn": "আয়াতের ঠিক মাঝখানে বসা কথাটি, বিনি'মাতি রাব্বিকা, তোমার প্রতিপালকের অনুগ্রহে, এর একাধিক পাঠ আছে, আর তাফসীরকারেরা সেগুলো পাশাপাশি রেখেছেন। কুরতুবী প্রথমে বলেন: তোমার প্রতিপালকের রহমতে। তিনি স্পষ্ট জানান, এখানে নি'মা মানে রহমত। এ পাঠে নবী ﷺ পাগল নন, কারণ তাঁর উপর আছে তাঁর প্রতিপালকের রহমত। অর্থাৎ নাকচটা দাঁড়িয়ে আছে আল্লাহ তাঁর জন্য যা করেছেন তার উপর, তিনি নিজের সম্পর্কে কোনো দাবি করেছেন বলে নয়।"
          },
          {
            "en": "Al-Baghawi glosses it as by your Lord's prophethood: you could not be mad when Allah has favoured you with prophethood and wisdom. The Muyassar stands close to him: because of Allah's favour upon you of prophethood and the message, you are not weak of mind or foolish of judgement. Al-Baghawi then records, under 'it is said', a further reading: by your Lord's protection, 'isma. Mercy, prophethood, protection: each names a different gift, and each makes the same point, that the soundness the accusers denied came from the Lord who sent him.",
            "bn": "বাগাভী এর ব্যাখ্যা দেন তোমার প্রতিপালকের নবুওয়াত দিয়ে: আল্লাহ যখন তোমাকে নবুওয়াত আর হিকমত দিয়ে অনুগ্রহ করেছেন, তখন তুমি পাগল হতে পারো না। মুয়াসসারের কথাও কাছাকাছি: তোমার উপর আল্লাহর নবুওয়াত ও রিসালাতের অনুগ্রহের কারণে তুমি দুর্বল বুদ্ধির নও, নির্বোধ মতেরও নও। এরপর বাগাভী 'বলা হয়' বলে আরেকটি পাঠ উল্লেখ করেন: তোমার প্রতিপালকের হেফাজতে, অর্থাৎ ইসমা। রহমত, নবুওয়াত, হেফাজত: প্রতিটি আলাদা দানের নাম। তবু সবগুলোর কথা এক। অভিযোগকারীরা যে সুস্থতা অস্বীকার করেছিল, তা এসেছিল তাঁকে যিনি পাঠিয়েছেন সেই প্রতিপালকের কাছ থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Oath, or Words of Praise",
          "bn": "শপথ, নাকি হামদের বাক্য"
        },
        "p": [
          {
            "en": "Al-Qurtubi raises a second possibility. The favour may itself be an oath, so that the sense is: you are not, by your Lord's favour, mad, with the ba' doing the work of an oath particle, since in Arabic the waw and the ba' are both particles of oath. He spells it out as ma anta wa ni'mati rabbika bi-majnun. The verse would then hold an oath inside the answer to an oath: the pen sworn by in 68:1, and the Lord's favour sworn by within 68:2, both bearing on the same denial.",
            "bn": "কুরতুবী দ্বিতীয় আরেকটি সম্ভাবনার কথা তোলেন। অনুগ্রহের উল্লেখটাই হতে পারে শপথ। তখন অর্থ দাঁড়ায়: তোমার প্রতিপালকের অনুগ্রহের শপথ, তুমি পাগল নও। এখানে বা অক্ষরটি শপথের অক্ষরের কাজ করছে, কারণ আরবিতে ওয়াও আর বা দুটোই শপথের অক্ষর। তিনি বাক্যটি খুলে লেখেন এভাবে: মা আনতা ওয়া নি'মাতি রাব্বিকা বিমাজনূন। তাহলে আয়াতের ভেতরে শপথের জবাবের মধ্যেই আরেকটি শপথ থাকে। ৬৮:১ আয়াতে কলমের শপথ, আর ৬৮:২ আয়াতের ভেতরে প্রতিপালকের অনুগ্রহের শপথ, দুটোই একই নাকচের পক্ষে।"
          },
          {
            "en": "Two more readings appear in both al-Qurtubi and al-Baghawi, each under 'it is said'. The first takes the phrase as an aside, the way a speaker says: you are not mad, praise be to Allah. The other reads: you are not mad, and the favour belongs to your Lord, comparing the familiar words subhanaka llahumma wa bi-hamdik, glory be to You, O Allah, and with Your praise, meaning, and the praise is Yours. Al-Qurtubi supports the construction with lines from Labid and an-Nabigha. Ibn Kathir's own paraphrase places 'and to Allah is the praise' at just this point in the sentence.",
            "bn": "আরও দুই পাঠ পাওয়া যায় কুরতুবী আর বাগাভী দুজনের কাছেই, দুটোই 'বলা হয়' বলে আনা। প্রথমটিতে কথাটি বাক্যের মাঝের এক টুকরো মন্তব্য, যেমন কেউ বলে: তুমি পাগল নও, আলহামদুলিল্লাহ। দ্বিতীয়টিতে অর্থ: তুমি পাগল নও, আর অনুগ্রহ তোমার প্রতিপালকেরই। এর তুলনা দেওয়া হয়েছে পরিচিত বাক্য সুবহানাকাল্লাহুম্মা ওয়া বিহামদিকা দিয়ে, যার মানে: হে আল্লাহ, তোমার পবিত্রতা ঘোষণা করি, আর প্রশংসা তোমারই। কুরতুবী এ গঠনের পক্ষে লাবীদ ও নাবিগার কবিতার পঙ্‌ক্তি আনেন। ইবন কাসীরও নিজের ব্যাখ্যায় বাক্যের ঠিক এই জায়গায় বসিয়েছেন 'আর সব প্রশংসা আল্লাহর'।"
          },
          {
            "en": "Al-Qurtubi also gives the grammar. The ba' of bi-ni'mati attaches to majnun under the negation, just as it would attach to ghafil, heedless, in an affirmative sentence such as: you, by your Lord's favour, are heedless. Its position is that of a hal, a circumstantial phrase, as if the verse said: you are not mad, favoured as you are by Him. Mercy or prophethood, protection, an oath, an aside of praise: these are the readings the commentators fetched here record, and this article names them without choosing among them.",
            "bn": "কুরতুবী ব্যাকরণের দিকটাও দেখান। বিনি'মাতির বা যুক্ত হয়েছে নাকচ করা মাজনূন শব্দের সঙ্গে, ঠিক যেমন হ্যাঁ-বাচক বাক্যে তা যুক্ত হতো গাফিল শব্দের সঙ্গে: তুমি তোমার প্রতিপালকের অনুগ্রহে গাফিল। বাক্যে এর অবস্থান হাল হিসেবে, অর্থাৎ অবস্থা বোঝানো অংশ। যেন আয়াত বলছে: তুমি পাগল নও, তিনি যে তোমাকে অনুগ্রহে ঘিরে রেখেছেন সেই অবস্থায়। রহমত বা নবুওয়াত, হেফাজত, শপথ, প্রশংসার মন্তব্য: এখানে সংগৃহীত তাফসীরগুলো এই পাঠগুলোই দেয়। এ লেখা সবগুলোর নাম বলে, কোনোটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Complete Mind, a Decisive Word",
          "bn": "পূর্ণ বুদ্ধি, মীমাংসার কথা"
        },
        "p": [
          {
            "en": "As-Sa'di gives the favour its fullest content. Allah negated madness from His Prophet ﷺ by His favour and kindness to him, he says, in that He blessed him with a complete mind, weighty judgement, and decisive speech, the best of what pens have ever run with and people have ever set down in lines. The phrase looks back to the oath. The pen and what they write are sworn by, and on as-Sa'di's account the finest of all that is written is the speech granted to the very man his enemies called mad.",
            "bn": "সা'দী অনুগ্রহটির সবচেয়ে পূর্ণ ব্যাখ্যা দেন। তাঁর ভাষায়, আল্লাহ তাঁর নবী ﷺ থেকে পাগলামি নাকচ করেছেন নিজের অনুগ্রহ ও দয়ার মাধ্যমে, কারণ তিনি তাঁকে দিয়েছেন পূর্ণ বুদ্ধি, ভারী ও সুচিন্তিত মত, আর মীমাংসা করে দেওয়ার মতো কথা। সেই কথাই কলম যা কিছু লিখেছে আর মানুষ যা কিছু সারিবদ্ধ করেছে, তার মধ্যে সেরা। বাক্যটা ফিরে তাকায় শপথের দিকে। কলম আর লেখার শপথ করা হয়েছে, আর সা'দীর বর্ণনায় সব লেখার মধ্যে শ্রেষ্ঠ হলো সেই কথা, যা দেওয়া হয়েছিল ঠিক সেই মানুষকে, যাঁকে শত্রুরা পাগল বলেছিল।"
          },
          {
            "en": "As-Sa'di then marks the turn of the passage. This, he says, is his happiness in this world; then Allah mentions his happiness in the Hereafter, saying in 68:3: and indeed, for you is a reward. The answer to the charge comes as a pair: a sound mind given now, and a reward uninterrupted waiting later. The great character of 68:4 continues the same answer in the verse after that, and it is treated in its own article. Here the weight falls on the first gift, the mind itself, named as a favour and not as an achievement.",
            "bn": "এরপর সা'দী অংশটির মোড় ঘোরা চিহ্নিত করেন। তাঁর কথায়, এ হলো দুনিয়াতে তাঁর সৌভাগ্য। তারপর আল্লাহ আখিরাতে তাঁর সৌভাগ্যের কথা বলেছেন ৬৮:৩ আয়াতে: তোমার জন্য অবশ্যই আছে পুরস্কার। তাই অভিযোগের জবাব আসে জোড়ায়: এখনই দেওয়া সুস্থ বুদ্ধি, আর পরে অপেক্ষা করা অফুরন্ত পুরস্কার। পরের আয়াত ৬৮:৪-এর মহান চরিত্রের কথা সেই জবাবকেই এগিয়ে নেয়, তার আলোচনা আলাদা লেখায় আছে। এখানে জোর প্রথম দানটির উপর, অর্থাৎ বুদ্ধির উপর, যাকে অর্জন নয়, অনুগ্রহ বলা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Proof Inside the Claim",
          "bn": "দাবির ভেতরেই প্রমাণ"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an makes an observation about the shape of the sentence. The words bi-ni'mati rabbik, it says, state not only the claim but also the evidence that supports and substantiates it. Whoever turns the pages of history, it continues, will realise that a man as great as the Messenger of Allah ﷺ, on whom Allah conferred such blessings and grace, cannot be insane, and that calling such a sane person insane is itself insanity. The favour named in the middle of the verse is the ground for the denial that surrounds it.",
            "bn": "বাক্যের গঠন নিয়ে মাআরিফুল কুরআন একটা পর্যবেক্ষণ দেয়। তার মতে বিনি'মাতি রাব্বিক কথাটি শুধু দাবি বলে না, দাবিকে সমর্থন ও প্রতিষ্ঠা করার প্রমাণও সঙ্গে দেয়। মাআরিফ আরও বলে, ইতিহাসের পাতা যে উল্টাবে সে বুঝবে, আল্লাহ যাঁকে এত নিয়ামত আর অনুগ্রহ দিয়েছেন, আল্লাহর রাসূল ﷺ-এর মতো এমন মহান মানুষ পাগল হতে পারেন না। এমন সুস্থ মানুষকে পাগল বলাটাই পাগলামি। আয়াতের মাঝখানে যে অনুগ্রহের নাম এসেছে, চারপাশের নাকচটা দাঁড়িয়ে আছে তারই উপর।"
          },
          {
            "en": "Its special note carries the point back to the oath. Scholars have explained, Ma'arif says, that wherever Allah swears by an object or a phenomenon, the thing sworn by is cited as evidence or testimony for the claim. Here what they write is the proof: world history is called as witness, and critics are invited to search its pages for anyone of such lofty calibre and such high morals who was insane. He, Ma'arif adds, was the one who took care of other people's sanity. The next verse, it says, reinforces the same subject.",
            "bn": "মাআরিফের বিশেষ টীকা কথাটিকে আবার শপথের কাছে নিয়ে যায়। মাআরিফ বলে, আলেমরা ব্যাখ্যা করেছেন, আল্লাহ যেখানেই কোনো বস্তু বা ঘটনার শপথ করেন, শপথের সেই বিষয়টিকে দাবির পক্ষে প্রমাণ বা সাক্ষ্য হিসেবে আনা হয়। এখানে লেখকেরা যা লেখে, সেটাই প্রমাণ। দুনিয়ার ইতিহাসকে সাক্ষী ডাকা হচ্ছে, আর সমালোচকদের আহ্বান জানানো হচ্ছে: এর পাতায় খুঁজে দেখো, এমন উঁচু মাপের, এমন উন্নত চরিত্রের কেউ পাগল ছিল কি না। মাআরিফ যোগ করে, তিনিই তো অন্যদের সুস্থ বুদ্ধির যত্ন নিতেন। পরের আয়াত, তার ভাষায়, একই বিষয়কে আরও মজবুত করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither a Narration Nor a Licence",
          "bn": "হাদীসও নেই, অনুমতিও নেই"
        },
        "p": [
          {
            "en": "No tafsir fetched for this verse attaches a hadith to it, so none is offered here. The narration about the Pen that Ibn Kathir and Ma'arif al-Qur'an bring in this passage concerns 68:1, not this verse, and the reports describing the Prophet's character are gathered under 68:4. What al-Qurtubi and al-Baghawi do add is the parallel of 15:6, where the Qur'an records the same charge, and in both places the charge is recorded only so that it may be answered. The words of the accusers are never left standing on their own.",
            "bn": "এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এখানে কোনো হাদীস দেওয়া হলো না। ইবন কাসীর আর মাআরিফুল কুরআন এ অংশে কলম সম্পর্কে যে বর্ণনা আনেন, তা ৬৮:১ আয়াতের বিষয়, এ আয়াতের নয়। আর নবী ﷺ-এর চরিত্রের বর্ণনাগুলো রাখা আছে ৬৮:৪ আয়াতের আলোচনায়। কুরতুবী আর বাগাভী যা যোগ করেন তা হলো ১৫:৬ আয়াতের সমান্তরাল, যেখানে কুরআন একই অভিযোগের কথা জানায়। দুই জায়গাতেই অভিযোগটা উদ্ধৃত হয়েছে কেবল জবাব দেওয়ার জন্য। অভিযোগকারীদের কথা কোথাও জবাব ছাড়া পড়ে থাকেনি।"
          },
          {
            "en": "This verse describes what the text describes: a slander that the idolaters of Makkah made against the Prophet ﷺ, and Allah's answer to it. It licenses nothing against any living person or community, and it hands no reader a label to fasten on anyone today. If anything it points the other way. The charge was a label; the reply was a denial resting on what Allah had given. A reader who learns from it answers labels with conduct, and leaves it to time to show which side was sound, as 68:5 and 68:6 go on to say.",
            "bn": "আয়াতটি তা-ই বর্ণনা করে যা পাঠে আছে: মক্কার মুশরিকরা নবী ﷺ-এর বিরুদ্ধে যে অপবাদ রটিয়েছিল, আর তার জবাবে আল্লাহর কথা। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। আজ কারও গায়ে তকমা সাঁটার জন্য কোনো পাঠকের হাতে কোনো লেবেলও তুলে দেয় না। বরং আয়াতের ইঙ্গিত উল্টো দিকে। অভিযোগ ছিল একটা তকমা, আর জবাব ছিল আল্লাহর দেওয়া জিনিসের উপর দাঁড়ানো এক নাকচ। এ থেকে যে পাঠক শেখে, সে তকমার জবাব দেয় আচরণ দিয়ে। কোন পক্ষ সুস্থ ছিল, তা দেখানোর ভার সে সময়ের হাতে ছেড়ে দেয়, যেমন ৬৮:৫ ও ৬৮:৬ আয়াত বলে চলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Thanks Where Pride Would Be",
          "bn": "অহংকারের জায়গায় শুকরিয়া"
        },
        "p": [
          {
            "en": "For the reader, the verse first teaches how to hold the gifts a person has. The denial that cleared the Messenger ﷺ was not phrased as praise of his intellect but through the favour of his Lord, and on the readings above that favour is mercy, prophethood, protection, or an aside of praise to Allah. If his clarity is described that way, then ordinary clarity of mind, fairness of judgement and straightness of speech are all the more gifts, to be thanked for before they are shown off.",
            "bn": "পাঠকের জন্য আয়াতের প্রথম শিক্ষা হলো, নিজের পাওয়া গুণগুলো কীভাবে ধরে রাখতে হয়। যে নাকচ রাসূল ﷺ-কে নির্দোষ ঘোষণা করল, তা তাঁর মেধার প্রশংসা দিয়ে বলা হয়নি, বলা হয়েছে তাঁর প্রতিপালকের অনুগ্রহের কথা দিয়ে। আর ওপরের পাঠগুলো অনুযায়ী সেই অনুগ্রহ হলো রহমত, নবুওয়াত, হেফাজত, কিংবা আল্লাহর প্রশংসার মন্তব্য। তাঁর স্বচ্ছ চিন্তার বর্ণনা যদি এভাবে হয়, তাহলে আমাদের সাধারণ বুদ্ধি, ন্যায্য বিচার আর সোজা কথা তো আরও বেশি করে দান। দেখানোর আগে এগুলোর জন্য শুকরিয়া আদায় করা চাই।"
          },
          {
            "en": "It also teaches caution in the other direction. On Ma'arif's account, people called a lone voice of truth mad because they could not imagine it succeeding. Before dismissing someone as foolish or unbalanced because they stand apart from what everyone around them accepts, a reader can ask whether the word is a judgement or merely an escape from an argument. And whoever is handed such a name for holding to what is right has, in this verse, a reply worth keeping: not pride in a sharp mind, but thanks to the Lord who gave it.",
            "bn": "আয়াতটি উল্টো দিক থেকেও সাবধান করে। মাআরিফের ব্যাখ্যায়, সত্যের একা কণ্ঠকে লোকে পাগল বলেছিল, কারণ সেটা সফল হবে এমন কল্পনাও তারা করতে পারেনি। চারপাশের সবাই যা মেনে নিয়েছে তা থেকে কেউ আলাদা দাঁড়ালে তাকে বোকা বা ভারসাম্যহীন বলে উড়িয়ে দেওয়ার আগে পাঠক নিজেকে জিজ্ঞেস করতে পারেন: শব্দটা কি সত্যিই রায়, নাকি যুক্তি এড়িয়ে যাওয়ার উপায়? আর সঠিক কথায় অটল থাকার জন্য যাকে এমন নাম দেওয়া হয়, তার জন্য এ আয়াতে রাখার মতো এক জবাব আছে: তীক্ষ্ণ বুদ্ধির অহংকার নয়, যিনি সে বুদ্ধি দিয়েছেন সেই প্রতিপালকের শুকরিয়া।"
          }
        ]
      }
    ]
  },
  "68:4": {
    "sections": [
      {
        "h": {
          "en": "An Answer to a Charge",
          "bn": "পাগল বলার জবাবে"
        },
        "p": [
          {
            "en": "Surah al-Qalam opens with an oath and then a defence. After the pen and what they inscribe (68:1), 68:2 says: you are not, by the favour of your Lord, a madman. Ibn Kathir explains it as: you are not crazy, as the ignorant among your people claim, those who deny the guidance and the clear truth you brought and call you mad because of it. 68:3 then promises a reward that is not cut off, which he ties to conveying the message and bearing their abuse with patience.",
            "bn": "সূরা কলম শুরু হয় শপথ দিয়ে, তারপরই আসে এক প্রতিরক্ষা। কলম আর লেখকেরা যা লেখে তার শপথের পর (৬৮:১) ৬৮:২ বলে: তোমার প্রতিপালকের অনুগ্রহে তুমি পাগল নও। ইবন কাসীর এর ব্যাখ্যা করেন এভাবে: তোমার কওমের অজ্ঞ লোকেরা যেমন দাবি করে, তুমি তেমন পাগল নও। তুমি যে হিদায়াত আর স্পষ্ট সত্য নিয়ে এসেছ, তারা তা অস্বীকার করে, আর সে কারণেই তোমাকে পাগল বলে। এরপর ৬৮:৩ এমন পুরস্কারের প্রতিশ্রুতি দেয় যা কখনো ফুরোবে না। ইবন কাসীর একে জুড়ে দেন রিসালাত পৌঁছে দেওয়া আর তাদের কষ্ট দেওয়ার মুখে সবর করার সঙ্গে।"
          },
          {
            "en": "The Muyassar reads the three verses as one movement. By Allah's favour of prophethood you are not weak of mind or foolish of judgement; for the hardships you meet in conveying the message there is a great reward, neither reduced nor cut off; and you are upon a great character. Ma'arif al-Qur'an says that in this verse those who called him mad are invited to think carefully about his morals. A slander about his mind receives, by way of reply, a testimony about his character.",
            "bn": "মুয়াসসার তিনটি আয়াতকে একটানা এক কথা হিসেবে পড়ে। নবুওয়াতের নিয়ামতের বদৌলতে তুমি দুর্বল বুদ্ধির নও, নির্বোধ মতেরও নও। রিসালাত পৌঁছাতে গিয়ে যত কষ্ট তুমি সইছ, তার জন্য আছে বিরাট সওয়াব, যা কমবেও না, থামবেও না। আর তুমি মহান চরিত্রের উপর প্রতিষ্ঠিত। মাআরিফুল কুরআন বলে, যারা তাঁকে পাগল বলেছিল, এ আয়াতে তাদের ডাকা হচ্ছে তাঁর চরিত্র নিয়ে একটু মন দিয়ে ভাবতে। তাঁর বুদ্ধি নিয়ে যে অপবাদ, তার জবাব এল তাঁর চরিত্রের সাক্ষ্য দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Upon, Not Merely Having",
          "bn": "শুধু অধিকারী নয়, উপরে দাঁড়ানো"
        },
        "p": [
          {
            "en": "Four words carry it: wa innaka la-'ala khuluqin 'azim. The sentence opens with inna and fastens the lam of emphasis to the preposition 'ala, upon, so the statement arrives already doubled in its assurance. As-Sa'di is the commentator among those read here who pauses on the preposition. He glosses it as 'aliyan bihi, high by means of it, musta'liyan bi-khuluqika: raised up by your character, the character Allah bestowed on you as a favour.",
            "bn": "চারটি শব্দে পুরো কথা: ওয়া ইন্নাকা লা আলা খুলুকিন আযীম। বাক্যের শুরুতে আছে ইন্না, আর জোর দেওয়ার লাম বসেছে আলা অব্যয়ের সঙ্গে, যার অর্থ উপরে। ফলে কথাটা আসে দুবার নিশ্চিত হয়ে। এখানে যাঁদের তাফসীর পড়া হয়েছে, তাঁদের মধ্যে এই অব্যয়ে থেমেছেন সা'দী। তিনি এর ব্যাখ্যা দেন আলিয়ান বিহি, অর্থাৎ এর দ্বারা উঁচু, আর মুসতা'লিয়ান বি খুলুকিকা, অর্থাৎ তোমার চরিত্রের জোরে তুমি উপরে উঠেছ। সেই চরিত্র আল্লাহ অনুগ্রহ করে তোমাকে দিয়েছেন।"
          },
          {
            "en": "His phrase has two halves. The height is real: the Prophet ﷺ is not merely said to have a character, he stands raised upon it. Yet the character itself, in as-Sa'di's words, is something Allah gave as a favour, which echoes 68:2, where his sound mind is also set down to the favour of his Lord. Neither verse praises a self-made man. Both name what Allah gave, and name it openly, in front of the people who were mocking it.",
            "bn": "সা'দীর কথার দুটি দিক আছে। উচ্চতাটা সত্যি। নবী ﷺ-এর শুধু একটা চরিত্র আছে, এটুকু বলা হচ্ছে না। তিনি সেই চরিত্রের উপর উঁচু হয়ে দাঁড়িয়ে আছেন। অথচ সা'দীর ভাষায় চরিত্রটা নিজেই আল্লাহর দেওয়া অনুগ্রহ। এর প্রতিধ্বনি আছে ৬৮:২-এ, যেখানে তাঁর সুস্থ বুদ্ধিকেও বলা হয়েছে তাঁর রবের অনুগ্রহ। কোনো আয়াতই নিজে নিজে গড়ে ওঠা মানুষের প্রশংসা করছে না। দুটোই আল্লাহর দানের কথা বলে, আর বলে প্রকাশ্যে, ঠিক তাদের সামনে যারা সেটা নিয়ে ঠাট্টা করছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Khuluq Read as Religion",
          "bn": "খুলুক মানে দ্বীন"
        },
        "p": [
          {
            "en": "The earliest layer of explanation reads khuluq as din, religion. At-Tabari gives it from Ibn 'Abbas (RA) through two chains: a great religion, and in the second, a great religion, which is Islam. Mujahid, in at-Tabari's chain through Ibn Abi Najih, says simply: the religion. Ibn Kathir carries the Ibn 'Abbas report through al-'Awfi and adds that Mujahid, Abu Malik, as-Suddi, ar-Rabi' ibn Anas, ad-Dahhak and Ibn Zayd said the same. Ibn Zayd's wording in at-Tabari is: upon a great religion.",
            "bn": "ব্যাখ্যার সবচেয়ে পুরোনো স্তরে খুলুক মানে দ্বীন। তাবারী ইবন আব্বাস (রাঃ) থেকে দুটি সনদে এটি আনেন। একটিতে আছে: মহান দ্বীন। অন্যটিতে: মহান দ্বীন, আর তা হল ইসলাম। ইবন আবী নাজীহের সূত্রে তাবারী মুজাহিদের কথা আনেন একেবারে সংক্ষেপে: দ্বীন। ইবন কাসীর ইবন আব্বাসের বর্ণনাটি আনেন আউফীর সূত্রে। তিনি যোগ করেন, মুজাহিদ, আবু মালিক, সুদ্দী, রবী' ইবন আনাস, দাহহাক ও ইবন যায়দও একই কথা বলেছেন। তাবারীতে ইবন যায়দের শব্দ হল: মহান এক দ্বীনের উপর।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi report the Ibn 'Abbas and Mujahid reading with a further clause: a great religion, with no religion more beloved to Allah or more pleasing to Him. Ad-Dahhak, in at-Tabari, gives it a practical edge: his religion, and the matter he was upon, of what Allah commanded him and entrusted to him. Read this way, the verse answers the charge of madness by pointing to the road he walked. The man they called mad was standing on the religion Allah loves most.",
            "bn": "কুরতুবী ও বাগাভী ইবন আব্বাস আর মুজাহিদের এই ব্যাখ্যা আনেন আরেকটু বাড়িয়ে: মহান দ্বীন, যার চেয়ে প্রিয় বা পছন্দের কোনো দ্বীন আল্লাহর কাছে নেই। তাবারীতে দাহহাক একে আরও কাজের ভাষায় বলেন: তাঁর দ্বীন, আর যে কাজের উপর তিনি ছিলেন, যা আল্লাহ তাঁকে আদেশ করেছিলেন আর তাঁর হাতে সঁপে দিয়েছিলেন। এভাবে পড়লে আয়াতটি পাগলামির অভিযোগের জবাব দেয় তাঁর চলার পথ দেখিয়ে। যাঁকে তারা পাগল বলছিল, তিনি দাঁড়িয়ে ছিলেন আল্লাহর সবচেয়ে প্রিয় দ্বীনের উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Manners the Qur'an Taught",
          "bn": "কুরআনের শেখানো আদব"
        },
        "p": [
          {
            "en": "A second group speaks of adab, cultivated manners. 'Atiyya, in at-Tabari, says: the adab of the Qur'an; Ibn Kathir has him say: upon a great adab. Al-Qurtubi gives the adab of the Qur'an from 'Ali (RA) and 'Atiyya, and al-Baghawi gives the plural, the manners of the Qur'an, from al-Hasan. Qatada, in al-Qurtubi and al-Baghawi, describes it as what he took up of Allah's command and what he refrained from of what Allah forbade.",
            "bn": "আরেক দল বলেন আদবের কথা, অর্থাৎ চর্চা করে গড়া শিষ্টাচার। তাবারীতে আতিয়্যা বলেন: কুরআনের আদব। ইবন কাসীরের বর্ণনায় তাঁর কথা: মহান এক আদবের উপর। কুরতুবী আলী (রাঃ) ও আতিয়্যা থেকে আনেন: কুরআনের আদব। বাগাভী হাসান থেকে আনেন বহুবচনে: কুরআনের আদবসমূহ। কুরতুবী ও বাগাভী দুজনেই কাতাদার ব্যাখ্যা আনেন এভাবে: আল্লাহর যে হুকুম তিনি পালন করতেন, আর আল্লাহ যা নিষেধ করেছেন তা থেকে যেভাবে বিরত থাকতেন, সেটাই।"
          },
          {
            "en": "At-Tabari does not choose between the two groups. His own explanation joins them: you, Muhammad, are upon a great adab, the adab of the Qur'an with which Allah disciplined you, and that is Islam and its laws. He says the people of interpretation held the same, and lists the religion reports and the adab reports together beneath it. Al-Baghawi draws Qatada's line the same way: you are upon the character Allah commanded you in the Qur'an. Ma'arif al-Qur'an, after Ibn 'Abbas, 'A'isha and 'Ali (RA), concludes that these interpretations have almost the same significance.",
            "bn": "তাবারী দুই দলের মধ্যে একটাকে বেছে নেন না। তাঁর নিজের ব্যাখ্যা দুটোকে মিলিয়ে দেয়: হে মুহাম্মাদ, তুমি মহান আদবের উপর আছ। এ সেই কুরআনের আদব, যা দিয়ে আল্লাহ তোমাকে গড়ে তুলেছেন, আর তা হল ইসলাম ও তার বিধিবিধান। তিনি বলেন, তাফসীরের আলেমরাও এ কথাই বলেছেন, তারপর তার নিচে দ্বীনের বর্ণনা আর আদবের বর্ণনা পাশাপাশি সাজিয়ে দেন। বাগাভী কাতাদার কথাকে একই দিকে টানেন: কুরআনে আল্লাহ তোমাকে যে চরিত্রের হুকুম দিয়েছেন, তুমি তার উপর আছ। মাআরিফুল কুরআন ইবন আব্বাস, আয়েশা ও আলী (রাঃ)-এর কথা এনে উপসংহার টানে: এসব ব্যাখ্যার অর্থ প্রায় একই।"
          }
        ]
      },
      {
        "h": {
          "en": "Worked For, or Born With",
          "bn": "অর্জিত, না জন্মগত"
        },
        "p": [
          {
            "en": "Al-Qurtubi records further readings with the words it is said: that it is his gentleness with his community and his honouring of them, and that it means you are upon a noble nature, tab' karim. Of that last one he quotes al-Mawardi: it is the apparent meaning. Then he stops on the word itself. In the language, he says, khuluq is the adab a person takes himself to, called khuluq because it becomes like a khilqa, an inborn make, in him. What a person is born with is khim: disposition and nature.",
            "bn": "কুরতুবী 'বলা হয়' বলে আরও কিছু ব্যাখ্যা আনেন। একটি হল, উম্মতের প্রতি তাঁর কোমলতা আর তাদের প্রতি সম্মান। আরেকটি হল, তুমি মহৎ স্বভাবের উপর আছ, তাব' কারীম। এই শেষেরটি সম্পর্কে তিনি মাওয়ার্দীর কথা উদ্ধৃত করেন: এটাই বাহ্যিক অর্থ। তারপর তিনি শব্দটির কাছে থামেন। তাঁর কথায়, ভাষার দিক থেকে খুলুক হল সেই আদব যা মানুষ নিজের উপর চাপিয়ে নেয়। একে খুলুক বলা হয়, কারণ তা মানুষের মধ্যে খিলকার মতো, অর্থাৎ জন্মগত গড়নের মতো হয়ে যায়। আর জন্ম থেকে মানুষ যে স্বভাব নিয়ে আসে, তার নাম খীম।"
          },
          {
            "en": "So khuluq, al-Qurtubi concludes, is the nature that has been worked for, and khim the nature that is inborn; he cites a line of al-A'sha in which character returns to its khim. Then he gives his own judgement: what he mentioned from 'A'isha (RA) in Sahih Muslim is the soundest of the views. The difference stands. Al-Mawardi takes the apparent sense to be a noble nature; al-Qurtubi prefers the Qur'an as lived, which by his own definition is a character taken on.",
            "bn": "কুরতুবীর উপসংহার: খুলুক হল চেষ্টা করে গড়া স্বভাব, আর খীম হল জন্মগত স্বভাব। এর পক্ষে তিনি কবি আ'শার একটি পঙক্তি আনেন, যেখানে চরিত্র ফিরে যায় তার খীমের দিকে। তারপর নিজের রায় দেন: সহীহ মুসলিমে আয়েশা (রাঃ) থেকে তিনি যা উল্লেখ করেছেন, সেটাই সব মতের মধ্যে সবচেয়ে বিশুদ্ধ। মতভেদটা থেকেই যায়। মাওয়ার্দীর কাছে বাহ্যিক অর্থ হল মহৎ স্বভাব। কুরতুবী বেছে নেন জীবনে রূপ পাওয়া কুরআনকে, যা তাঁর নিজের সংজ্ঞাতেই অর্জিত চরিত্র।"
          },
          {
            "en": "Ibn Kathir holds the two together. Explaining 'A'isha's words, he says that obeying the Qur'an's commands and prohibitions became a disposition for him and a character he took on, leaving his inborn temperament: whatever the Qur'an commanded he did, and whatever it forbade he left. And this, he adds, came with the great character Allah created in him: modesty, generosity, courage, forgiveness, forbearance and every beautiful trait. The Muyassar says it in a sentence: obeying the Qur'an had become his disposition.",
            "bn": "ইবন কাসীর দুটিকে একসঙ্গে ধরে রাখেন। আয়েশা (রাঃ)-এর কথার ব্যাখ্যায় তিনি বলেন, কুরআনের আদেশ-নিষেধ মেনে চলা তাঁর স্বভাবে পরিণত হয়েছিল, হয়ে গিয়েছিল এমন চরিত্র যা তিনি নিজের করে নিয়েছিলেন। জন্মগত মেজাজ তিনি ছেড়ে দিয়েছিলেন। কুরআন যা হুকুম করত, তিনি তা করতেন, আর যা নিষেধ করত, তা ছেড়ে দিতেন। ইবন কাসীর যোগ করেন, এর সঙ্গে ছিল সেই মহান চরিত্র যা আল্লাহ তাঁর মধ্যে সৃষ্টি করেছিলেন: লজ্জাশীলতা, দানশীলতা, সাহস, ক্ষমা, সহনশীলতা আর সব সুন্দর গুণ। মুয়াসসার এক বাক্যে বলে: কুরআন মেনে চলা তাঁর স্বভাব হয়ে গিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Do You Not Read the Qur'an?",
          "bn": "তুমি কি কুরআন পড় না?"
        },
        "p": [
          {
            "en": "At-Tabari, Ibn Kathir, al-Qurtubi, al-Baghawi and as-Sa'di all bring the answer of 'A'isha (RA), and Ibn Kathir notes that Muslim recorded it in his Sahih, from Qatada, as part of a long hadith. In Muslim's wording (746), Sa'd b. Hisham had been sent to her by Ibn 'Abbas with a question about the Prophet's witr. He says: \"Mother of the Faithful, tell me about the character of the Messenger of Allah (ﷺ). She said: Don't you read the Qur'an? I said: Yes. Upon this she said: The character of the Messenger of Allah (ﷺ) was the Qur'an.\"",
            "bn": "তাবারী, ইবন কাসীর, কুরতুবী, বাগাভী ও সা'দী সবাই আয়েশা (রাঃ)-এর উত্তরটি আনেন। ইবন কাসীর জানান, মুসলিম কাতাদার সূত্রে তাঁর সহীহ গ্রন্থে এটি পূর্ণ দৈর্ঘ্যে এনেছেন, আর হাদীসটি দীর্ঘ। মুসলিমের শব্দে: নবী ﷺ-এর বিতর নামায সম্পর্কে জানতে ইবন আব্বাস (রাঃ) সা'দ ইবন হিশামকে তাঁর কাছে পাঠিয়েছিলেন। সা'দ বললেন: \"হে উম্মুল মুমিনীন, আল্লাহর রাসূল ﷺ-এর চরিত্র সম্পর্কে আমাকে বলুন। তিনি বললেন: তুমি কি কুরআন পড় না? আমি বললাম: হ্যাঁ, পড়ি। তিনি বললেন: আল্লাহর নবী ﷺ-এর চরিত্র ছিল কুরআন\" (মুসলিম ৭৪৬, আমাদের অনুবাদ)।"
          },
          {
            "en": "That exchange is only the opening of a longer hadith. Sa'd says he then felt like rising and asking no one about anything until he died, before going on to ask about the night prayer and the witr. The report through Qatada, in at-Tabari and Ibn Kathir, glosses her words: as it is in the Qur'an. In at-Tabari's chain through al-Hasan she adds: Do you not read, wa innaka la-'ala khuluqin 'azim? Al-Qurtubi also reports, without naming a collection, that she once answered by reciting the opening ten verses of Surah al-Mu'minun (23:1).",
            "bn": "এ কথোপকথন একটি দীর্ঘ হাদীসের শুধু শুরুর অংশ। সা'দ বলেন, তখন তাঁর মনে হয়েছিল উঠে চলে যান, আর মৃত্যু পর্যন্ত কাউকে কিছু জিজ্ঞেস না করেন। তারপর অবশ্য তিনি রাতের নামায আর বিতর নিয়ে প্রশ্ন করেন। তাবারী ও ইবন কাসীরে কাতাদার সূত্রের বর্ণনায় তাঁর কথার ব্যাখ্যাও আছে: অর্থাৎ কুরআনে যেমন আছে, তেমন। হাসানের সূত্রে তাবারীর বর্ণনায় তিনি আরও বলেন: তুমি কি পড় না, ওয়া ইন্নাকা লা আলা খুলুকিন আযীম? কুরতুবী কোনো গ্রন্থের নাম না নিয়ে এটাও জানান যে, একবার তিনি জবাবে সূরা মুমিনূনের প্রথম দশটি আয়াত তিলাওয়াত করেছিলেন (২৩:১)।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Word Is Great",
          "bn": "কেন বলা হল মহান"
        },
        "p": [
          {
            "en": "Al-Qurtubi collects reasons for the adjective. Al-Junayd said the character was called great because he had no aim but Allah. It is said: because the noble traits were all gathered in him, and al-Qurtubi supports this with the saying that Allah sent him to complete noble character, which he quotes without a source. Ibn Kathir gives a related wording, I was only sent to perfect righteous character, from Imam Ahmad, noting that Ahmad alone recorded it; it appears here only as his citation.",
            "bn": "বিশেষণটির কারণ নিয়ে কুরতুবী কয়েকটি মত জড়ো করেন। জুনাইদ বলেছেন, তাঁর চরিত্রকে মহান বলা হয়েছে, কারণ আল্লাহ ছাড়া তাঁর আর কোনো লক্ষ্য ছিল না। বলা হয়, কারণ সব মহৎ গুণ তাঁর মধ্যে একত্র হয়েছিল। এর সমর্থনে কুরতুবী সেই বাণী আনেন যে, আল্লাহ তাঁকে পাঠিয়েছেন মহৎ চরিত্রকে পূর্ণ করতে, তবে কোনো সূত্র উল্লেখ করেন না। ইবন কাসীর ইমাম আহমাদ থেকে কাছাকাছি একটি শব্দ আনেন: আমাকে পাঠানোই হয়েছে সৎ চরিত্রকে পূর্ণ করার জন্য। তিনি জানান, এটি শুধু আহমাদই বর্ণনা করেছেন। এখানে এটি কেবল তাঁর উদ্ধৃতি হিসেবেই আছে।"
          },
          {
            "en": "A third reason appears in both al-Qurtubi and al-Baghawi, again as it is said: Allah called his character great because he took to heart Allah's own training of him in the words, take what is freely given, enjoin what is right, and turn away from the ignorant (7:199). As-Sa'di reaches for the same verse, and beside it 3:159, it was by mercy from Allah that you were gentle with them, and 9:128, a messenger from among yourselves, grieved by your hardship, eager for you, kind and merciful to the believers.",
            "bn": "তৃতীয় কারণটি কুরতুবী ও বাগাভী দুজনেই আনেন, এটাও 'বলা হয়' বলে। আল্লাহ তাঁর চরিত্রকে মহান বলেছেন, কারণ আল্লাহ নিজে তাঁকে যে শিক্ষা দিয়েছিলেন তা তিনি মনেপ্রাণে গ্রহণ করেছিলেন। সেই শিক্ষা হল: ক্ষমার পথ ধর, ভালো কাজের আদেশ দাও, আর অজ্ঞদের এড়িয়ে চল (৭:১৯৯)। সা'দীও এই আয়াতটিই আনেন। পাশে রাখেন ৩:১৫৯, আল্লাহর রহমতেই তুমি তাদের প্রতি কোমল হয়েছ। আরও রাখেন ৯:১২৮, তোমাদের মধ্য থেকেই এক রাসূল এসেছেন, তোমাদের কষ্ট তাঁর কাছে দুঃসহ, তিনি তোমাদের কল্যাণের জন্য ব্যাকুল, মুমিনদের প্রতি স্নেহশীল ও দয়ালু।"
          },
          {
            "en": "As-Sa'di then draws the character those verses describe. He was easy and gentle, close to people, answering whoever invited him, meeting the need of whoever asked, mending the heart of whoever asked of him, never sending him away disappointed. If his companions wanted something that held nothing objectionable, he went along with them; if he resolved on a matter, he did not settle it without them but consulted them. He did not frown at a companion, did not hold slips of the tongue against him, and bore with him to the utmost.",
            "bn": "এরপর সা'দী সেই চরিত্রের ছবি আঁকেন, যার কথা এসব আয়াতে আছে। তিনি ছিলেন সহজ, কোমল, মানুষের কাছের। কেউ দাওয়াত দিলে সাড়া দিতেন, কেউ কিছু চাইলে প্রয়োজন মিটিয়ে দিতেন। যে কিছু চাইত, তার মন ভালো করে দিতেন, খালি হাতে ফেরাতেন না। সাহাবীরা কিছু চাইলে, তাতে আপত্তির কিছু না থাকলে, তিনি তাঁদের সঙ্গে একমত হতেন। কোনো কাজের সিদ্ধান্ত নিলে তাঁদের বাদ দিয়ে একা নিতেন না, পরামর্শ করতেন। সঙ্গীর দিকে ভ্রূ কুঁচকে তাকাতেন না, মুখ ফসকে বেরোনো কথা ধরে রাখতেন না। যতটা সহ্য করা যায়, ততটাই সহ্য করতেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Ten Years Without a Rebuke",
          "bn": "দশ বছরে একটিও ধমক নয়"
        },
        "p": [
          {
            "en": "Ibn Kathir says it is established in both Sahihs that Anas (RA) described his years of service, and Ma'arif al-Qur'an cites the report from Bukhari and Muslim. Al-Bukhari's wording is short: I served the Prophet ﷺ for ten years, and he never said uff to me, nor why did you do that, nor why did you not do that (Bukhari 6038). Ma'arif al-Qur'an remarks that ten years is a long time, long enough for something displeasing to have happened.",
            "bn": "ইবন কাসীর বলেন, দুই সহীহ গ্রন্থেই প্রমাণিত যে আনাস (রাঃ) তাঁর খেদমতের বছরগুলোর বর্ণনা দিয়েছেন। মাআরিফুল কুরআনও বর্ণনাটি বুখারী ও মুসলিমের বরাতে আনে। বুখারীর শব্দ ছোট: আমি দশ বছর নবী ﷺ-এর খেদমত করেছি। তিনি কখনো আমাকে উফ বলেননি, এটাও বলেননি যে কেন এটা করলে, কিংবা কেন এটা করলে না (বুখারী ৬০৩৮)। মাআরিফুল কুরআন মন্তব্য করে, দশটি বছর লম্বা সময়। এর মধ্যে অপছন্দের কিছু ঘটে যাওয়া খুবই স্বাভাবিক ছিল।"
          },
          {
            "en": "Ma'arif al-Qur'an also carries 'A'isha's description without naming a collection; at-Tirmidhi records it, and graded it hasan sahih: he was not obscene, nor given to obscenity, nor loud in the markets; he did not repay evil with evil, but pardoned and overlooked (Tirmidhi 2016). Al-Qurtubi and al-Baghawi bring Abu ad-Darda's report, which at-Tirmidhi also graded hasan sahih: nothing is heavier in the believer's scale on the Day of Resurrection than good character, and Allah hates the shameless, obscene person (Tirmidhi 2002).",
            "bn": "মাআরিফুল কুরআন আয়েশা (রাঃ)-এর একটি বর্ণনাও আনে, তবে গ্রন্থের নাম বলে না। তিরমিযী এটি বর্ণনা করেছেন এবং হাসান সহীহ বলেছেন: তিনি অশ্লীল ছিলেন না, অশ্লীলতার ধারও ধারতেন না, বাজারে চেঁচামেচি করতেন না। মন্দের বদলা মন্দ দিয়ে দিতেন না, বরং মাফ করে দিতেন, এড়িয়ে যেতেন (তিরমিযী ২০১৬)। কুরতুবী ও বাগাভী আবুদ দারদা (রাঃ)-এর বর্ণনা আনেন, যাকে তিরমিযীও হাসান সহীহ বলেছেন: কিয়ামতের দিন মুমিনের পাল্লায় সুন্দর চরিত্রের চেয়ে ভারী কিছু থাকবে না। আর নির্লজ্জ, অশ্লীলভাষী মানুষকে আল্লাহ ঘৃণা করেন (তিরমিযী ২০০২)।"
          }
        ]
      },
      {
        "h": {
          "en": "Which of You Is Afflicted",
          "bn": "কে আসলে আক্রান্ত"
        },
        "p": [
          {
            "en": "The surah moves on at once: you will see and they will see which of you is afflicted (68:5), which Ibn Kathir explains as: you will know, and those who oppose you will know, who among you is mad and misguided. Then 68:8 to 68:10 forbid obeying the deniers, who wish he would soften so they could soften, and name the habitual swearer. The portrait continues in the slanderer of 68:11 and the man of wealth and sons in 68:14, and the garden owners of 68:19 and 68:24 follow.",
            "bn": "সূরাটি সঙ্গে সঙ্গে এগিয়ে যায়: শীঘ্রই তুমি দেখবে আর তারাও দেখবে, তোমাদের মধ্যে কে আক্রান্ত (৬৮:৫)। ইবন কাসীরের ব্যাখ্যা: তুমি জানবে, আর যারা তোমার বিরোধিতা করে তারাও জানবে, তোমাদের মধ্যে কে পাগল আর পথভ্রষ্ট। তারপর ৬৮:৮ থেকে ৬৮:১০ মিথ্যারোপকারীদের কথা মানতে নিষেধ করে, যারা চায় তিনি নরম হলে তারাও নরম হবে। সেখানে কথায় কথায় কসম খাওয়া লোকটির কথাও আসে। ছবিটা আরও এগোয় ৬৮:১১-এর চোগলখোর আর ৬৮:১৪-এর ধন আর সন্তানের মালিক লোকটির মধ্য দিয়ে। এরপর আসে ৬৮:১৯ ও ৬৮:২৪-এর বাগানের মালিকদের কাহিনি।"
          },
          {
            "en": "Those verses describe what the text describes: deniers in Makkah, the traits the Qur'an condemns in them, and the outcome it promises. They license nothing against any living person or community, and they hand no reader a verdict to pass on anyone he disagrees with. The verse itself points the other way. The answer to an insult was a character, not a counter-insult, and the reader is invited to measure himself against that standard, not his neighbours.",
            "bn": "এসব আয়াত শুধু সেটুকুই বর্ণনা করে, যা পাঠে আছে: মক্কার কিছু মিথ্যারোপকারী, তাদের যে স্বভাবের নিন্দা কুরআন করেছে, আর তাদের যে পরিণতির কথা বলেছে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এগুলো কিছুরই অনুমতি দেয় না। মতের অমিল হলেই কারও উপর রায় দিয়ে দেওয়ার সনদও কোনো পাঠকের হাতে তুলে দেয় না। আয়াতটি নিজেই উল্টো দিকে ইশারা করে। গালির জবাব এসেছিল চরিত্র দিয়ে, পাল্টা গালি দিয়ে নয়। পাঠককে ডাকা হচ্ছে সেই মাপকাঠিতে নিজেকে মাপতে, প্রতিবেশীকে নয়।"
          },
          {
            "en": "Al-Qurtubi ends his first discussion of the verse with Abdullah ibn al-Mubarak's description of good character: a cheerful face, giving what is good, and holding back harm. Each of the three can be checked by the end of a single day. 'A'isha's answer sends the reader back to the Qur'an to see the character; Ibn al-Mubarak's sends him back to his own face, his own open hand, and the harm he chose not to do.",
            "bn": "এ আয়াতের প্রথম আলোচনা কুরতুবী শেষ করেন আবদুল্লাহ ইবনুল মুবারকের দেওয়া সুন্দর চরিত্রের বর্ণনা দিয়ে: হাসিমুখ, ভালো কিছু বিলিয়ে দেওয়া, আর কষ্ট দেওয়া থেকে বিরত থাকা। তিনটির প্রতিটিই একদিনের শেষে নিজে মিলিয়ে দেখা যায়। আয়েশা (রাঃ)-এর উত্তর পাঠককে চরিত্রটা দেখতে পাঠায় কুরআনের কাছে। ইবনুল মুবারকের কথা তাকে ফেরত পাঠায় নিজের কাছে: নিজের চেহারা, নিজের খোলা হাত, আর যে কষ্ট সে চাইলে দিতে পারত কিন্তু দেয়নি।"
          }
        ]
      }
    ]
  },
  "68:6": {
    "sections": [
      {
        "h": {
          "en": "Two Words That Finish a Sentence",
          "bn": "দুই শব্দে বাক্যের সমাপ্তি"
        },
        "p": [
          {
            "en": "Bi-ayyikumu l-maftun: which of you is the afflicted one. In Arabic the verse is two words long, and it cannot stand on its own. It completes the sentence begun in 68:5, so you will see and they will see, and the two read as a single statement: you will see, and they will see, which of you is the maftun. Behind them stands the charge answered in 68:2, that the Prophet ﷺ was a madman, and the reply that followed it in 68:3 and 68:4.",
            "bn": "বিআইয়িকুমুল মাফতূন: তোমাদের মধ্যে কে বিকারগ্রস্ত। আরবিতে আয়াতটি মাত্র দুই শব্দের, একা দাঁড়াতে পারে না। ৬৮:৫ আয়াতে যে বাক্য শুরু হয়েছিল, শীঘ্রই তুমি দেখবে আর তারাও দেখবে, এটি তারই শেষ অংশ। দুই আয়াত মিলে একটিই কথা: তুমি দেখবে, তারাও দেখবে, তোমাদের মধ্যে কে মাফতূন। এর পেছনে আছে সেই অভিযোগ, যার জবাব এসেছে ৬৮:২ আয়াতে, অর্থাৎ নবী ﷺ নাকি পাগল। আর আছে ৬৮:৩ ও ৬৮:৪ আয়াতে আসা তার পরের উত্তর।"
          },
          {
            "en": "The Muyassar paraphrases the two verses in one line: soon you, O Messenger, will see, and the disbelievers will see, in which of you lies fitnah and madness. As-Sa'di sets the verse against its background in so many words. Once Allah had placed His Messenger in the highest of ranks in every respect, he writes, while his enemies were saying of him that he was majnun maftun, mad and deranged, Allah said: so you will see and they will see which of you is the maftun.",
            "bn": "মুয়াসসার দুই আয়াতকে একটি বাক্যে বলে দেয়: হে রাসূল, অচিরেই আপনি দেখবেন, কাফেররাও দেখবে, তোমাদের কার মধ্যে ফিতনা আর পাগলামি। সা'দী আয়াতের প্রেক্ষাপট খোলাখুলি বলেন। আল্লাহ তাঁর রাসূলকে সব দিক থেকে সর্বোচ্চ মর্যাদায় বসিয়েছিলেন। অথচ তাঁর শত্রুরা তাঁকে বলত মাজনূন মাফতূন, পাগল ও বিকারগ্রস্ত। তখনই আল্লাহ বললেন: শীঘ্রই তুমি দেখবে, তারাও দেখবে, তোমাদের মধ্যে কে মাফতূন।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Little Bi Is Doing",
          "bn": "ছোট্ট বা হরফের কাজ কী"
        },
        "p": [
          {
            "en": "The puzzle sits in the first letter. Bi-ayyikum opens with the preposition bi, and the verb before it, to see, does not ordinarily take a preposition: Arabic says you will see which of you, not you will see by which of you. At-Tabari notes that the grammarians divided over the letter much as the interpreters did. Some grammarians of Basra, he reports, read the sentence as though the bi were not there: you will see and they will see ayyukum al-maftun, which of you is the maftun.",
            "bn": "জট বাঁধা প্রথম হরফটিতেই। বিআইয়িকুম শুরু হয়েছে 'বি' অব্যয় দিয়ে, অথচ তার আগের ক্রিয়া, দেখা, সাধারণত কোনো অব্যয় চায় না। আরবিতে বলা হয় তুমি দেখবে তোমাদের কে, 'কার দ্বারা' বলা হয় না। তাবারী জানান, তাফসীরকারদের মতো ব্যাকরণবিদরাও এই হরফ নিয়ে ভিন্ন ভিন্ন কথা বলেছেন। তাঁর বর্ণনায় বসরার কিছু ব্যাকরণবিদ বাক্যটি এমনভাবে পড়েছেন, যেন 'বি' সেখানে নেই: তুমি দেখবে, তারাও দেখবে, আইয়ুকুমুল মাফতূন, অর্থাৎ তোমাদের কে মাফতূন।"
          },
          {
            "en": "Al-Qurtubi opens with that view: the ba is za'ida, an added letter, and the meaning is which of you is the maftun, the one tried with madness. He names Qatadah, Abu Ubayd and al-Akhfash for it, and sets it beside two verses where he reads the letter the same way, tanbutu bi-d-duhn in 23:20 and yashrabu biha 'ibadu llah in 76:6. Both he and at-Tabari quote the rajaz line in which a poet says narju bi-l-faraj, we hope for relief, with a bi the sense does not need.",
            "bn": "কুরতুবী শুরু করেন এই মত দিয়েই। তাঁর মতে এখানে বা হরফটি যায়েদা, অতিরিক্ত। অর্থ দাঁড়ায়: তোমাদের কে মাফতূন, অর্থাৎ পাগলামি দিয়ে যাকে পরীক্ষায় ফেলা হয়েছে। এ মতের জন্য তিনি কাতাদা, আবু উবায়দ ও আখফাশের নাম নেন। পাশে রাখেন আরও দুটি আয়াত, যেখানে তিনি হরফটিকে একইভাবে পড়েন: ২৩:২০ আয়াতের তানবুতু বিদ্দুহন, আর ৭৬:৬ আয়াতের ইয়াশরাবু বিহা ইবাদুল্লাহ। তিনি ও তাবারী দুজনেই রাজায ছন্দের একটি পঙক্তি উদ্ধৃত করেন। সেখানে কবি বলেন নারজু বিলফারাজ, আমরা মুক্তির আশা করি। অর্থের জন্য সেখানেও 'বি'-এর দরকার নেই।"
          },
          {
            "en": "Others will not treat the letter as idle. Al-Qurtubi reports from al-Farra' that bi here means fi, in: you will see and they will see in which of the two parties the madman is, the believers you are among or the other side. At-Tabari gives the same reading unnamed: in your party, O Muhammad, or in theirs. Al-Baghawi records bi as ma'a, with, and ties it to Mujahid: with which of you is the devil, the believers or the disbelievers? Ibn Kathir explains the letter as a sign that see carries the sense of know, or be told.",
            "bn": "অন্যরা হরফটিকে অকেজো মানতে রাজি নন। কুরতুবী ফাররা থেকে বর্ণনা করেন, এখানে 'বি' মানে 'ফী', অর্থাৎ মধ্যে। তখন অর্থ হয়: তুমি দেখবে, তারাও দেখবে, দুই দলের কোন দলে পাগল আছে। তুমি যে মুমিনদের দলে আছ সেখানে, নাকি অন্য দলে? তাবারী নাম ছাড়াই একই পাঠ দেন: হে মুহাম্মাদ, তোমার দলে, নাকি তাদের দলে? বাগাভী লেখেন, 'বি' মানে 'মাআ', অর্থাৎ সঙ্গে, আর এটি মুজাহিদের কথার মর্ম। তখন প্রশ্ন দাঁড়ায়: শয়তান কার সঙ্গে, মুমিনদের না কাফেরদের? ইবন কাসীরের ব্যাখ্যায় হরফটি জানিয়ে দেয় যে এখানে দেখা ক্রিয়ার ভেতরে জানা বা জানানো অর্থ ঢুকে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Participle Read as Madness",
          "bn": "বিশেষণ যখন পাগলামির নাম"
        },
        "p": [
          {
            "en": "A further reading keeps bi in its plain sense and changes the second word instead. Maftun has the shape of a passive participle, one who is tried; but it can be taken as a verbal noun, futun, trial or madness itself. Al-Baghawi explains it from an Arabic idiom, ma bi-fulanin majludun wa la ma'qulun, there is no endurance in him and no sense, where two words of the same shape mean endurance and sense. The verse then asks: in which of you is the madness?",
            "bn": "আরেকটি পাঠে 'বি' তার সাধারণ অর্থেই থাকে, বদলায় দ্বিতীয় শব্দটি। মাফতূনের গড়ন কর্মবাচ্য বিশেষণের, যার অর্থ যাকে পরীক্ষায় ফেলা হয়েছে। কিন্তু একে ক্রিয়াবাচক বিশেষ্য হিসেবেও ধরা যায়, ফুতূন, অর্থাৎ খোদ পরীক্ষা বা পাগলামি। বাগাভী এটি বোঝান আরবির একটি বুলি দিয়ে: মা বিফুলানিন মাজলূদুন ওয়ালা মা'কূলুন, অমুকের মধ্যে না আছে সহ্যশক্তি, না আছে বুদ্ধি। সেখানে একই গড়নের দুটি শব্দের মানে সহ্যশক্তি আর বুদ্ধি। আয়াতের প্রশ্ন তখন দাঁড়ায়: পাগলামিটা তোমাদের কার মধ্যে?"
          },
          {
            "en": "Al-Baghawi credits this reading to ad-Dahhak and to al-Awfi's report from Ibn Abbas (RA). Al-Qurtubi names al-Hasan, ad-Dahhak and Ibn Abbas for it, and quotes the poet ar-Ra'i on a man left with no flesh on his bones and no ma'qul, no sense, in his heart. At-Tabari then states his own preference plainly: the soundest view, to him, is bi-ayyikum al-junun, in which of you is the madness, with maftun taken as a verbal noun.",
            "bn": "বাগাভী এ পাঠের কৃতিত্ব দেন দাহহাককে, আর ইবন আব্বাস (রাঃ) থেকে আওফীর বর্ণনাকে। কুরতুবী এর জন্য নাম নেন হাসান, দাহহাক ও ইবন আব্বাসের। কবি রাঈর একটি পঙক্তিও তিনি উদ্ধৃত করেন, যেখানে এক লোকের হাড়ে মাংস রাখা হয়নি, অন্তরে রাখা হয়নি কোনো মা'কূল, অর্থাৎ বুদ্ধি। তাবারী এরপর সোজাসুজি নিজের পছন্দ জানান। তাঁর কাছে সবচেয়ে সঠিক মত হলো বিআইয়িকুমুল জুনূন, অর্থাৎ পাগলামিটা তোমাদের কার মধ্যে। এখানে মাফতূনকে তিনি ক্রিয়াবাচক বিশেষ্য ধরেন।"
          },
          {
            "en": "His reasons are two. It is the most apparent meaning of the words if one does not mean to drop the bi, and it gives the letter's presence an understandable point. He adds a principle he says he has already set out: it is not permissible that anything in the Qur'an be without meaning. Al-Qurtubi records one more option, unnamed: a word is understood before maftun, so that the sense is in which of you is the trial of the one tried.",
            "bn": "তাঁর যুক্তি দুটি। 'বি' বাদ দেওয়ার ইচ্ছা না থাকলে শব্দগুলোর সবচেয়ে স্পষ্ট অর্থ এটাই। আর এতে হরফটির উপস্থিতির একটা বোধগম্য কারণও পাওয়া যায়। সঙ্গে তিনি একটি মূলনীতি যোগ করেন, যা তিনি আগেই প্রমাণ করেছেন বলে জানান: কুরআনে অর্থহীন কিছু থাকা বৈধ নয়। কুরতুবী নাম ছাড়া আরও একটি সম্ভাবনার কথা লেখেন। মাফতূনের আগে একটি শব্দ উহ্য ধরা হয়, তখন অর্থ দাঁড়ায়: পরীক্ষায় পড়া লোকের পরীক্ষাটা তোমাদের কার মধ্যে।"
          }
        ]
      },
      {
        "h": {
          "en": "Madman, Devil or One Burned",
          "bn": "পাগল, শয়তান, না দগ্ধ"
        },
        "p": [
          {
            "en": "Who, then, is the maftun? Mujahid's name stands on more than one answer. At-Tabari has him, through Layth and through Khusayf, saying simply al-majnun, the madman. Through Ibn Abi Najih he has him saying ash-shaytan, the devil, and al-Baghawi likewise ties the devil reading to Mujahid. Al-Qurtubi reports, under it was said, that the maftun is the devil because the devil is tried in his own religion, and that the opponents used to say a devil was in him, meaning exactly this by madness.",
            "bn": "তাহলে মাফতূন কে? মুজাহিদের নাম একটির বেশি উত্তরের সঙ্গে জড়িয়ে আছে। তাবারী লাইস ও খুসাইফের সূত্রে তাঁর কথা আনেন সাদামাটা ভাষায়: আলমাজনূন, পাগল। আবার ইবন আবী নাজীহের সূত্রে তিনি মুজাহিদকে বলতে শোনান: আশশাইতান, শয়তান। বাগাভীও শয়তানের পাঠটি মুজাহিদের সঙ্গেই জোড়েন। কুরতুবী 'বলা হয়েছে' দিয়ে আনেন যে মাফতূন হলো শয়তান, কারণ নিজের দ্বীনের ব্যাপারে সে নিজেই ফিতনায় পড়া। তিনি এও জানান, বিরোধীরা বলত তাঁর উপর শয়তান ভর করেছে, আর পাগল বলতে তারা এটাই বোঝাত।"
          },
          {
            "en": "Qatadah frames the question as a comparison. At-Tabari and Ibn Kathir both report him: ayyukum awla bi-sh-shaytan, which of you is nearer to the devil. At-Tabari notes that on this view the bi is added, its presence and absence alike. Ibn Kathir then states what he calls the plain meaning of maftun: one who has been tried and turned away from the truth, and has strayed from it. The abridged English Ibn Kathir renders it as one charmed or lured away from the truth.",
            "bn": "কাতাদা প্রশ্নটিকে তুলনার রূপ দেন। তাবারী ও ইবন কাসীর দুজনেই তাঁর কথা আনেন: আইয়ুকুম আওলা বিশশাইতান, তোমাদের কে শয়তানের বেশি কাছের। তাবারী মন্তব্য করেন, এ মত অনুযায়ী 'বি' অতিরিক্ত, থাকা না থাকা সমান। ইবন কাসীর এরপর মাফতূনের যে অর্থকে স্পষ্ট বলেন, তা হলো: এমন একজন, যাকে ফিতনায় ফেলে সত্য থেকে সরিয়ে দেওয়া হয়েছে, আর সে পথ হারিয়েছে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ একে বলে: যাকে মোহে ফেলে বা প্রলুব্ধ করে সত্য থেকে সরিয়ে নেওয়া হয়েছে।"
          },
          {
            "en": "Al-Qurtubi adds one more sense, again under it was said: the maftun is the one tormented. It comes from the Arab saying fatantu adh-dhahaba bi-n-nar, I tried the gold in the fire, said when one heats it. He cites 51:13, yawma hum 'ala n-nari yuftanun, the day they are tried over the fire, that is, tormented. That reading moves the question from a diagnosis of the mind to an outcome: not only who is deranged, but who will be made to suffer for it.",
            "bn": "কুরতুবী আরও একটি অর্থ যোগ করেন, এটিও 'বলা হয়েছে' দিয়ে: মাফতূন মানে যাকে শাস্তি দেওয়া হয়। শব্দটি এসেছে আরবদের কথা ফাতানতুয যাহাবা বিন্নার থেকে, আমি সোনাকে আগুনে পরখ করলাম, অর্থাৎ তাতিয়ে নিলাম। তিনি ৫১:১৩ আয়াত উদ্ধৃত করেন: ইয়াওমা হুম আলান্নারি ইউফতানূন, যেদিন তাদের আগুনে পরখ করা হবে, মানে শাস্তি দেওয়া হবে। এ পাঠে প্রশ্নটা মনের অবস্থা নির্ণয় থেকে সরে যায় পরিণতির দিকে। কে বিকারগ্রস্ত শুধু তা নয়, এর জন্য কাকে ভুগতে হবে, সেটাও।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked, Not Pronounced",
          "bn": "রায় নয়, প্রশ্ন"
        },
        "p": [
          {
            "en": "Notice the form the reply takes. The verse could have declared that the accusers were the mad ones. Instead it asks which of you, and leaves the answer to a seeing still to come. Ibn Kathir sets two verses of the same manner beside it. In 54:26: tomorrow they will know who is the insolent liar. And in 34:24, where the Prophet ﷺ is told to say: indeed, either we or you are upon guidance or in clear error. In each, the sentence is framed as a question that events will settle.",
            "bn": "জবাবের ধরনটা খেয়াল করুন। আয়াতটি ঘোষণা দিতে পারত যে অভিযোগকারীরাই পাগল। তা না করে সে প্রশ্ন রাখে, তোমাদের মধ্যে কে, আর উত্তরটা ছেড়ে দেয় সামনের দেখার উপর। ইবন কাসীর এর পাশে একই ধাঁচের দুটি আয়াত রাখেন। ৫৪:২৬ আয়াতে আছে: কাল তারা জানবে, কে মিথ্যাবাদী, দাম্ভিক। আর ৩৪:২৪ আয়াতে নবী ﷺ-কে বলতে বলা হয়েছে: আমরা অথবা তোমরা, কেউ সৎপথে আছে, কেউ স্পষ্ট ভ্রান্তিতে। দুই জায়গাতেই কথাটা প্রশ্নের আকারে, যার মীমাংসা করবে ঘটনা।"
          },
          {
            "en": "The next verse supplies the measure. In 68:7, your Lord is most knowing of who has strayed from His way, and most knowing of the guided. Ibn Kathir explains it: He knows which of the two parties is truly guided and which is astray from the truth. As-Sa'di closes his comment on 68:6 in the same direction: Allah's knowledge of it is sufficient, for He is the One who takes account and repays. The question is put to two parties, and the One who answers it is neither of them.",
            "bn": "মাপকাঠিটা দেয় পরের আয়াত। ৬৮:৭ আয়াতে আছে, তোমার রব সবচেয়ে ভালো জানেন কে তাঁর পথ থেকে সরে গেছে, আর সবচেয়ে ভালো জানেন সৎপথপ্রাপ্তদের। ইবন কাসীরের ব্যাখ্যা: দুই দলের কোনটি সত্যিই হিদায়াতের উপর আর কোনটি সত্য থেকে বিচ্যুত, তিনি তা জানেন। সা'দীও ৬৮:৬ আয়াতের আলোচনা শেষ করেন একই দিকে: এ বিষয়ে আল্লাহর জ্ঞানই যথেষ্ট, কারণ হিসাব নেবেন তিনিই, প্রতিদানও দেবেন তিনিই। প্রশ্ন রাখা হয়েছে দুই দলের সামনে, আর যিনি এর উত্তর দেবেন, তিনি কোনো দলের নন।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Unsettled Whom",
          "bn": "কে কাকে ফিতনায় ফেলল"
        },
        "p": [
          {
            "en": "As-Sa'di reads the outcome as already plain. It has become clear, he writes, that the Prophet ﷺ was the most rightly guided of people, and the most complete, for himself and for others, and that his enemies were the most astray of people. Then he turns the word back on them: it was they who fatanu 'ibada llah, who put the servants of Allah to trial and led them away from His path.",
            "bn": "সা'দীর চোখে পরিণতি এখনই স্পষ্ট। তিনি লেখেন, এটা পরিষ্কার হয়ে গেছে যে নবী ﷺ ছিলেন মানুষের মধ্যে সবচেয়ে বেশি হিদায়াতপ্রাপ্ত, নিজের জন্য ও অন্যের জন্য সবচেয়ে পরিপূর্ণ। আর তাঁর শত্রুরা ছিল মানুষের মধ্যে সবচেয়ে বেশি পথভ্রষ্ট। এরপর তিনি শব্দটাকে তাদের দিকেই ঘুরিয়ে দেন। আল্লাহর বান্দাদের ফিতনায় ফেলেছিল তারাই, ফাতানূ ইবাদাল্লাহ, আর তাঁর পথ থেকে তাদের সরিয়ে নিয়েছিল তারাই।"
          },
          {
            "en": "So the root of maftun, f-t-n, ends up in as-Sa'di's hands describing what the accusers did, not what they claimed to see. The Muyassar's paraphrase keeps two nouns side by side, fitnah and madness, as though the question had two halves: whose mind was disordered, and who was spreading disorder among others. Read together, the two comments suggest that the cry of madness was itself a way of putting people to trial, by giving the speaker a name so that no one would need to listen.",
            "bn": "ফলে মাফতূনের মূল ধাতু ফ-ত-ন সা'দীর হাতে গিয়ে বর্ণনা করে অভিযোগকারীদের কাজ, তারা যা দেখতে পাচ্ছে বলে দাবি করত তা নয়। মুয়াসসারের ভাষ্যেও দুটি শব্দ পাশাপাশি থাকে, ফিতনা আর পাগলামি। যেন প্রশ্নটার দুটি ভাগ: কার মন এলোমেলো, আর কে মানুষের মধ্যে বিশৃঙ্খলা ছড়াচ্ছে। দুটি ব্যাখ্যা একসঙ্গে পড়লে মনে হয়, পাগল বলে চিৎকার করাটাই ছিল মানুষকে ফিতনায় ফেলার এক কৌশল। বক্তার গায়ে একটা নাম লাগিয়ে দাও, তাহলে কাউকে আর তাঁর কথা শুনতে হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Seeing Arrives",
          "bn": "দেখার দিন কবে"
        },
        "p": [
          {
            "en": "When do they see? Ibn Kathir reports from Ibn Jurayj, from Ibn Abbas (RA): you will know and they will know on the Day of Judgement. Ma'arif al-Qur'an reads the verse as a prophecy that time would show, within this world, whether it was he or they who were demented. Those who refused, it says, were disgraced and defeated, while thousands who had at first denounced him as demented soon saw the light and embraced Islam. One horizon need not cancel the other.",
            "bn": "তারা দেখবে কবে? ইবন কাসীর ইবন জুরাইজের সূত্রে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: তুমি জানবে, তারাও জানবে কিয়ামতের দিন। মাআরিফুল কুরআন আয়াতটিকে পড়ে এক ভবিষ্যদ্বাণী হিসেবে। এই দুনিয়াতেই সময় দেখিয়ে দেবে, পাগল কে ছিল, তিনি না তারা। তার বর্ণনায়, যারা অস্বীকারে অটল রইল, তারা লাঞ্ছিত ও পরাজিত হলো। আর হাজার হাজার মানুষ, যারা প্রথমে তাঁকে পাগল বলেছিল, অল্প দিনেই আলো দেখে ইসলাম গ্রহণ করল। একটি দিগন্ত অন্যটিকে বাতিল করে না।"
          },
          {
            "en": "These verses describe what the text describes: the men of Makkah who called the Prophet ﷺ mad, and the outcome the Qur'an promised them. They license nothing against any living person or community, and they give no reader a label to pin on someone he disagrees with. Ma'arif al-Qur'an's own observation tells against that use: many of the first accusers became believers, so even in Makkah the question which of you did not seal anyone's end in advance.",
            "bn": "আয়াতগুলো তা-ই বর্ণনা করে, যা তাতে আছে: মক্কার সেই লোকেরা, যারা নবী ﷺ-কে পাগল বলেছিল, আর কুরআন তাদের যে পরিণতির কথা বলেছিল। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এগুলো কিছুরই অনুমতি দেয় না। মতের অমিল হলে কারও গায়ে লাগানোর মতো কোনো নামও কোনো পাঠকের হাতে তুলে দেয় না। মাআরিফুল কুরআনের নিজের পর্যবেক্ষণই এমন ব্যবহারের বিপক্ষে যায়। প্রথম দিকের অভিযোগকারীদের অনেকেই পরে ঈমান এনেছিল। তাই মক্কাতেও 'তোমাদের মধ্যে কে' প্রশ্নটি কারও শেষ পরিণতি আগে থেকে ঠিক করে দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Carrying a Name Unearned",
          "bn": "অন্যায্য নাম বয়ে বেড়ানো"
        },
        "p": [
          {
            "en": "For a reader, the verse shows a way of carrying an insult. The Prophet ﷺ was called mad, a word aimed at the one thing his message rested on, the soundness of the man who brought it. The reply did not come as a counter-insult. It came as a promise that both sides would see, and a reminder that his Lord knows best who has strayed. The same patience is open to anyone given a name they have not earned: to keep acting well, and let the seeing come.",
            "bn": "পাঠকের জন্য আয়াতটি অপমান বয়ে নেওয়ার একটা পথ দেখায়। নবী ﷺ-কে পাগল বলা হয়েছিল। শব্দটা তাক করা ছিল ঠিক সেই জায়গায়, যার উপর তাঁর বার্তা দাঁড়িয়ে, অর্থাৎ বার্তাবাহকের সুস্থ বুদ্ধি। জবাব পাল্টা গালি হয়ে আসেনি। এসেছে প্রতিশ্রুতি হয়ে যে দুই পক্ষই দেখবে, আর এই স্মরণ হয়ে যে কে পথ হারিয়েছে তা তাঁর রবই ভালো জানেন। যার গায়ে অন্যায্য নাম লাগানো হয়েছে, তার জন্যও এই ধৈর্যের পথ খোলা: ভালো আচরণ চালিয়ে যাওয়া, আর দেখার দিনটিকে আসতে দেওয়া।"
          },
          {
            "en": "The verse also checks the reader from the other side. On Ibn Kathir's plain meaning, the maftun is anyone tried and turned from the truth, and that can describe the person most sure of himself. The question which of you was put to two parties in Makkah, but its form asks every reader to hold his certainties about others with care. No tafsir fetched for this verse attaches a hadith to it, so none is offered here. What remains is the verse itself: a question, and the One who knows the answer.",
            "bn": "আয়াতটি পাঠককে অন্য দিক থেকেও সামলায়। ইবন কাসীরের স্পষ্ট অর্থ অনুযায়ী মাফতূন হলো যে-কেউ, যাকে ফিতনায় ফেলে সত্য থেকে সরিয়ে দেওয়া হয়েছে। নিজের ব্যাপারে সবচেয়ে নিশ্চিত মানুষটির বেলাতেও তা খাটতে পারে। 'তোমাদের মধ্যে কে' প্রশ্নটি রাখা হয়েছিল মক্কার দুই দলের সামনে। কিন্তু এর গড়নই প্রত্যেক পাঠককে বলে, অন্যদের নিয়ে নিজের নিশ্চয়তাগুলো সাবধানে ধরে রাখুন। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটি এর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এখানে কোনো হাদীস আনা হলো না। বাকি থাকে আয়াতটি নিজেই: একটি প্রশ্ন, আর সেই সত্তা, যিনি উত্তর জানেন।"
          }
        ]
      }
    ]
  },
  "68:8": {
    "sections": [
      {
        "h": {
          "en": "Three Words After a Reassurance",
          "bn": "আশ্বাসের পরে তিনটি শব্দ"
        },
        "p": [
          {
            "en": "Fa-la tuti'i al-mukadhdhibin: so do not obey the deniers. In Arabic the verse is three words, a particle of prohibition joined to a verb, and one plural noun. It comes directly after 68:7, where the Prophet ﷺ is told that his Lord knows best who has strayed from His way and knows best those who are guided. The small fa at the front, so or then, makes the command follow from what was just said. Read beside 68:7, the logic is plain: the verdict on guidance belongs to Allah, so the deniers' verdict is no standard to follow.",
            "bn": "ফালা তুতি'ইল মুকাযযিবীন: কাজেই মিথ্যারোপকারীদের কথা মেনো না। আরবিতে আয়াতটি মোটে তিনটি শব্দের। নিষেধের একটি অব্যয় জুড়ে আছে ক্রিয়ার সঙ্গে, তারপর একটি বহুবচন বিশেষ্য। আয়াতটি এসেছে ঠিক ৬৮:৭-এর পরে, যেখানে নবী ﷺ-কে বলা হয়েছে, কে তাঁর পথ থেকে বিচ্যুত হয়েছে তা তাঁর রব ভালো জানেন, আর হিদায়াতপ্রাপ্তদেরও তিনিই ভালো জানেন। শুরুর ছোট্ট 'ফা' মানে 'কাজেই'। এটি আদেশটিকে আগের কথার ফল বানিয়ে দেয়। ৬৮:৭-এর পাশে রেখে পড়লে যুক্তিটা সহজ। হিদায়াতের রায় আল্লাহর হাতে, তাই মিথ্যারোপকারীদের রায় মেনে চলার মাপকাঠি হতে পারে না।"
          },
          {
            "en": "Ibn Kathir reads the fa as reaching further back. His Arabic tafsir opens the verse with one sentence: Allah says, just as We have favoured you and given you the upright law and the great character, so do not obey the deniers. The favour and the character recall the surah's opening, where the Prophet ﷺ is told that by the favour of his Lord he is not a madman (68:2) and that he stands upon a great character (68:4). On this reading the prohibition guards a gift already given, rather than demanding something new.",
            "bn": "ইবন কাসীর 'ফা'-কে আরও পেছনের সঙ্গে যুক্ত করে পড়েন। তাঁর আরবি তাফসীরে এ আয়াতের ব্যাখ্যা একটিমাত্র বাক্য: আল্লাহ বলছেন, যেমন আমি তোমাকে অনুগ্রহ করেছি, তোমাকে দিয়েছি সরল শরীয়ত আর মহান চরিত্র, তেমনি তুমি মিথ্যারোপকারীদের আনুগত্য কোরো না। অনুগ্রহ আর চরিত্রের কথা মনে করিয়ে দেয় সূরার শুরুকে। সেখানে নবী ﷺ-কে বলা হয়েছে, রবের অনুগ্রহে তিনি পাগল নন (৬৮:২), আর তিনি মহান চরিত্রের উপর প্রতিষ্ঠিত (৬৮:৪)। এই পাঠে নিষেধটা নতুন কিছু চাইছে না। আগেই দেওয়া এক উপহারকে সে পাহারা দিচ্ছে।"
          },
          {
            "en": "Al-Muyassar turns the prohibition into a positive instruction: stand firm, O Messenger, on what you are upon in opposing the deniers, and do not obey them. The command, on this gloss, is not to begin something but to keep standing where he already stood. That matters for everything that follows. The verse is addressed to someone who had not given way, and it tells him to remain as he was while the pressure around him continued.",
            "bn": "মুয়াসসার নিষেধটিকে একটি ইতিবাচক নির্দেশে রূপ দেয়: হে রাসূল, মিথ্যারোপকারীদের বিরোধিতায় আপনি যে অবস্থানে আছেন তাতে অটল থাকুন, তাদের আনুগত্য করবেন না। এই ব্যাখ্যায় আদেশটা নতুন কিছু শুরু করার জন্য নয়। তিনি যেখানে দাঁড়িয়ে ছিলেন, সেখানেই দাঁড়িয়ে থাকার জন্য। পরের সব আলোচনায় কথাটা গুরুত্বপূর্ণ। আয়াতটির সম্বোধন এমন একজনকে, যিনি এক চুলও নড়েননি। চারপাশে চাপ যখন চলছেই, তখন তাঁকে বলা হচ্ছে, যেমন আছেন তেমনই থাকুন।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Verse Calls Deniers",
          "bn": "মুকাযযিবীন বলতে কারা"
        },
        "p": [
          {
            "en": "Al-mukadhdhibin is a participle from the root k-dh-b, the root of lying; in this form it names those who call something a lie and reject it as false. At-Tabari supplies the object: do not obey, O Muhammad, those who deny the signs of Allah and His Messenger. As-Sa'di describes them as those who denied you and stubbornly resisted the truth. Both definitions turn on a stance taken toward the message. Neither speaks of birth, tribe or ordinary dealings.",
            "bn": "আল-মুকাযযিবীন শব্দটি ক-য-ব ধাতু থেকে, যে ধাতুর মূল অর্থ মিথ্যা। এই রূপে শব্দটি বোঝায় তাদের, যারা কোনো কথাকে মিথ্যা বলে উড়িয়ে দেয়। তাবারী বাক্যের কর্মটা জুড়ে দেন: হে মুহাম্মাদ, যারা আল্লাহর আয়াত আর তাঁর রাসূলকে মিথ্যা বলে, তাদের আনুগত্য কোরো না। সা'দী তাদের পরিচয় দেন এভাবে: যারা আপনাকে মিথ্যাবাদী বলেছে আর জেদ ধরে সত্যের বিরোধিতা করেছে। দুটো সংজ্ঞাই দাঁড়িয়ে আছে বার্তার প্রতি একটি অবস্থানের উপর। বংশ, গোত্র বা দৈনন্দিন লেনদেনের কথা কোনোটিতেই নেই।"
          },
          {
            "en": "Two commentators name the people on the ground. Al-Baghawi says the verse means the idolaters of Makkah, who used to call him to the religion of his forefathers, and so He forbade him to obey them. Al-Qurtubi, in a reading he introduces with the words it is said, has it revealed about the idolaters of Quraysh when they called him to the religion of his forefathers. Neither gives a chain or a named report, so this is the setting as the commentators describe it, not a confirmed occasion of revelation. None of the tafsirs read for this verse attaches a hadith to it.",
            "bn": "দুজন তাফসীরকার মাঠের মানুষগুলোর নাম বলেন। বাগাভী বলেন, এখানে উদ্দেশ্য মক্কার মুশরিকরা। তারা তাঁকে বাপদাদার ধর্মের দিকে ডাকত, তাই আল্লাহ তাঁকে তাদের আনুগত্য করতে নিষেধ করলেন। কুরতুবী 'বলা হয়' কথাটি দিয়ে একটি মত আনেন: আয়াতটি নাযিল হয়েছে কুরাইশের মুশরিকদের ব্যাপারে, যখন তারা তাঁকে বাপদাদার ধর্মের দিকে ডেকেছিল। দুজনের কেউই কোনো সনদ বা নির্দিষ্ট বর্ণনা দেননি। তাই এটা তাফসীরকারদের বর্ণিত প্রেক্ষাপট, প্রমাণিত শানে নুযূল নয়। এ আয়াতের জন্য পড়া তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "An Offer in Two Versions",
          "bn": "এক প্রস্তাবের দুই বয়ান"
        },
        "p": [
          {
            "en": "What were the deniers asking him to do? The sources give two answers, and they are not the same answer. Al-Baghawi, and the reading al-Qurtubi relays with it is said, describe an invitation to return to the religion of his forefathers, which would have meant leaving his call altogether. Al-Qurtubi's own opening explanation is quieter. Allah, he says, forbade the Prophet ﷺ from inclining toward the idolaters, who were calling on him to hold back from them so that they would hold back from him.",
            "bn": "মিথ্যারোপকারীরা আসলে তাঁর কাছে কী চাইছিল? সূত্রগুলো দুটি উত্তর দেয়, আর দুটো এক কথা নয়। বাগাভী এবং কুরতুবীর 'বলা হয়' দিয়ে আনা মতটি বলে, তারা তাঁকে বাপদাদার ধর্মে ফিরে যাওয়ার আহ্বান জানাচ্ছিল। তার মানে দাঁড়াত দাওয়াত পুরোপুরি ছেড়ে দেওয়া। কুরতুবীর নিজের প্রথম ব্যাখ্যাটি অপেক্ষাকৃত নরম। তিনি বলেন, আল্লাহ নবী ﷺ-কে মুশরিকদের দিকে ঝুঁকতে নিষেধ করেছেন। তারা তাঁকে ডাকছিল এই শর্তে যে তিনি তাদের থেকে বিরত থাকবেন, তাহলে তারাও তাঁর থেকে বিরত থাকবে।"
          },
          {
            "en": "As-Sa'di gives the second account in more detail. The context, he says, concerns a specific matter: the idolaters asked the Prophet ﷺ to keep silent about the faults of their gods and their religion, and they in turn would keep silent about him. So one account describes a demand to change religion, and the other only a truce of mutual silence. Al-Baghawi stands with the first, as-Sa'di with the second, and al-Qurtubi records both. Nothing in the texts read here settles which was meant, and this article leaves the two side by side.",
            "bn": "সা'দী দ্বিতীয় বয়ানটি আরও খুলে বলেন। তাঁর মতে প্রেক্ষাপট একটি নির্দিষ্ট ব্যাপার। মুশরিকরা নবী ﷺ-কে বলেছিল, আমাদের দেবতা আর আমাদের ধর্মের দোষ নিয়ে চুপ থাকুন, আমরাও আপনার ব্যাপারে চুপ থাকব। তাহলে এক বয়ানে আছে ধর্ম বদলানোর দাবি, অন্যটিতে শুধু পারস্পরিক নীরবতার একটা সন্ধি। বাগাভী প্রথম বয়ানের পক্ষে, সা'দী দ্বিতীয়টির, আর কুরতুবী দুটোই উল্লেখ করেন। এখানে পড়া লেখাগুলোর কোনোটি বলে দেয় না কোনটি উদ্দেশ্য ছিল। তাই এই প্রবন্ধও দুটিকে পাশাপাশি রেখে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Commands Shaped by Desire",
          "bn": "খেয়ালখুশির হুকুম"
        },
        "p": [
          {
            "en": "As-Sa'di explains why the deniers are not to be obeyed, and his reason concerns the source of their commands. They are not fit to be obeyed, he says, because they command only what agrees with their desires, and they want nothing but falsehood. So whoever obeys them is stepping forward into what harms him. The judgement is about instruction, about what such people ask others to do, in the very matter on which they have set themselves against the truth. Their desire, not the truth, is what shapes the request.",
            "bn": "মিথ্যারোপকারীদের আনুগত্য কেন চলবে না, সা'দী তার কারণ বলেন। কারণটা তাদের হুকুমের উৎস নিয়ে। তিনি বলেন, তারা আনুগত্য পাওয়ার যোগ্যই নয়। কারণ তারা কেবল সেটাই হুকুম করে যা তাদের খেয়ালখুশির সঙ্গে মেলে, আর বাতিল ছাড়া তারা কিছুই চায় না। তাই যে তাদের মেনে চলে, সে নিজেই নিজের ক্ষতির দিকে পা বাড়ায়। রায়টা নির্দেশ নিয়ে, অর্থাৎ এমন লোকেরা অন্যদের কী করতে বলে তা নিয়ে। আর সেটা ঠিক সেই বিষয়ে, যেখানে তারা সত্যের বিরুদ্ধে দাঁড়িয়েছে। সেখানে অনুরোধের আকার ঠিক করে তাদের প্রবৃত্তি, সত্য নয়।"
          },
          {
            "en": "Ma'arif al-Qur'an treats 68:8 and 68:9 together, and says that the interpretation adopted in its translation follows Ibn 'Abbas as reported by al-Qurtubi. It then adds a ruling taken from Tafsir Mazhari. Any such compromise with the unbelievers, it says, amounts to mudahanah fid-din, flexibility in religion, and that is forbidden. A pact of leniency in matters of religion is not permissible, it continues, unless one is compelled by necessity. The ruling is stated firmly, and the exception is stated alongside it.",
            "bn": "মাআরিফুল কুরআন ৬৮:৮ ও ৬৮:৯ একসঙ্গে আলোচনা করে। সেখানে বলা হয়েছে, তার অনুবাদে যে ব্যাখ্যা নেওয়া হয়েছে তা কুরতুবীর বর্ণনায় ইবন আব্বাস (রাঃ)-এর ব্যাখ্যার উপর ভিত্তি করে। এরপর তাফসীরে মাযহারী থেকে একটি বিধান যোগ করা হয়েছে। কাফিরদের সঙ্গে এ ধরনের যেকোনো আপস হলো মুদাহানা ফিদ-দ্বীন, অর্থাৎ দ্বীনের ব্যাপারে ঢিলেমি, আর তা নিষিদ্ধ। দ্বীনের বিষয়ে এমন নমনীয়তার চুক্তি জায়েজ নয়, যদি না কেউ নিরুপায় হয়ে বাধ্য হয়। বিধানটা দৃঢ় ভাষায় বলা, আর ব্যতিক্রমটাও তার পাশেই বলা।"
          },
          {
            "en": "The two explanations meet at one point from opposite sides. As-Sa'di looks at the deniers and finds desire behind their commands. Ma'arif looks at the believer and names what obedience would cost him: his religion, bent to fit someone else's terms. One asks whose command this is; the other asks what is being handed over. A person is told not to follow those who want falsehood, in the very matter where following them means giving up the truth.",
            "bn": "দুটো ব্যাখ্যা দুই দিক থেকে এসে এক জায়গায় মেলে। সা'দী তাকান মিথ্যারোপকারীদের দিকে, আর তাদের হুকুমের পেছনে দেখেন খেয়ালখুশি। মাআরিফুল কুরআন তাকায় মুমিনের দিকে, আর বলে দেয় আনুগত্যের দাম কী হবে: অন্যের শর্তমতো বাঁকানো নিজের দ্বীন। একজন প্রশ্ন করেন, হুকুমটা কার। অন্যজন প্রশ্ন করেন, হাতছাড়া হচ্ছে কী। যারা বাতিল চায়, তাদের অনুসরণ করতে মানা করা হচ্ছে ঠিক সেই বিষয়ে, যেখানে অনুসরণ মানেই সত্য ছেড়ে দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prohibition That Steadies",
          "bn": "যে নিষেধ অবিচল রাখে"
        },
        "p": [
          {
            "en": "Al-Qurtubi uses strong words. Allah, he says, forbade the Prophet ﷺ from inclining toward the idolaters, and made clear that inclining toward them is disbelief. He then cites 17:74: had We not made you firm, you would almost have inclined to them a little. The weight of that verse falls on Allah's making firm. It describes what would have happened without that firmness, and the firmness was given. Al-Qurtubi's word disbelief measures how serious the forbidden thing is; it is a statement about the act, not an account of anything the Prophet ﷺ did.",
            "bn": "কুরতুবী কঠিন ভাষা ব্যবহার করেন। তিনি বলেন, আল্লাহ নবী ﷺ-কে মুশরিকদের দিকে ঝুঁকতে নিষেধ করেছেন, আর স্পষ্ট করে দিয়েছেন যে তাদের দিকে ঝোঁকা কুফর। এরপর তিনি ১৭:৭৪ উদ্ধৃত করেন: আমি যদি তোমাকে অবিচল না রাখতাম, তবে তুমি তাদের দিকে সামান্য ঝুঁকেই পড়ার উপক্রম হতে। ওই আয়াতের ভার পড়েছে আল্লাহর অবিচল রাখার উপর। অবিচলতা না থাকলে কী হতো, আয়াতটি তা বলে, আর অবিচলতা দেওয়াই হয়েছিল। কুরতুবীর 'কুফর' শব্দটি নিষিদ্ধ কাজটি কত গুরুতর তা মাপে। এটা কাজটির বিধান, নবী ﷺ কিছু করেছেন তার বিবরণ নয়।"
          },
          {
            "en": "That is how the prohibition should be read. Al-Muyassar, as seen above, glosses it as stand firm on what you are upon. A command addressed to the Prophet ﷺ in this form is a strengthening given while the pressure was real, and a teaching for everyone who follows him. Nothing in the texts read for this verse says that he obeyed the deniers or leaned toward them. The verse forbids; the surah, a few verses earlier, has already praised the one it addresses for a great character (68:4).",
            "bn": "নিষেধটা তাই এভাবেই পড়তে হবে। আগেই দেখা গেছে, মুয়াসসার এর ব্যাখ্যা করে: আপনি যে অবস্থানে আছেন তাতে অটল থাকুন। নবী ﷺ-কে এমন ভঙ্গিতে দেওয়া আদেশ আসলে শক্তি জোগানো, যখন চাপটা সত্যিই ছিল। আর তাঁর অনুসারী সবার জন্য এটা একটা শিক্ষা। এ আয়াতের জন্য পড়া কোনো লেখায় নেই যে তিনি মিথ্যারোপকারীদের কথা মেনেছেন বা তাদের দিকে ঝুঁকেছেন। আয়াতটি নিষেধ করে। আর কয়েক আয়াত আগেই সূরাটি যাঁকে সম্বোধন করছে, মহান চরিত্রের জন্য তাঁর প্রশংসা করে রেখেছে (৬৮:৪)।"
          },
          {
            "en": "The Qur'an gives him the same instruction in other places, which shows it is a standing part of his charge. So do not obey the disbelievers, and strive against them with it a great striving (25:52). O Prophet, fear Allah and do not obey the disbelievers and the hypocrites (33:1). So be patient for the decision of your Lord, and do not obey from among them a sinner or an ungrateful one (76:24). Each time the refusal stands beside something positive: striving with the Qur'an, fearing Allah, patience.",
            "bn": "কুরআন অন্য জায়গাতেও তাঁকে একই নির্দেশ দিয়েছে। এতে বোঝা যায়, এটা তাঁর দায়িত্বের স্থায়ী একটা অংশ। কাজেই তুমি কাফিরদের আনুগত্য কোরো না, আর কুরআন দিয়ে তাদের বিরুদ্ধে বড় সংগ্রাম চালাও (২৫:৫২)। হে নবী, আল্লাহকে ভয় করো, আর কাফির ও মুনাফিকদের আনুগত্য কোরো না (৩৩:১)। তোমার রবের ফয়সালার জন্য ধৈর্য ধরো, আর তাদের মধ্যকার কোনো পাপী বা অকৃতজ্ঞের আনুগত্য কোরো না (৭৬:২৪)। প্রতিবারই অস্বীকারের পাশে দাঁড়িয়ে আছে ইতিবাচক কিছু: কুরআন দিয়ে সংগ্রাম, আল্লাহর ভয়, ধৈর্য।"
          }
        ]
      },
      {
        "h": {
          "en": "A Particular Context, a General Rule",
          "bn": "প্রেক্ষাপট বিশেষ, বিধান সাধারণ"
        },
        "p": [
          {
            "en": "As-Sa'di adds a sentence that carries the verse beyond Makkah. The prohibition, he says, is general: it covers every denier, and every obedience that grows out of denial, even though the context concerns something particular. The phrase every obedience that grows out of denial is carefully drawn. Read as he words it, it does not forbid every kind of agreement with a person who rejects the faith. It forbids following him in what his rejection asks for, the obedience whose root is the denial itself.",
            "bn": "সা'দী একটি বাক্য যোগ করেন, যা আয়াতটিকে মক্কার বাইরে নিয়ে যায়। তিনি বলেন, নিষেধটা সাধারণ। এর আওতায় পড়ে প্রত্যেক মিথ্যারোপকারী, আর মিথ্যারোপ থেকে জন্ম নেওয়া প্রতিটি আনুগত্য, যদিও প্রেক্ষাপট একটা নির্দিষ্ট ঘটনা। 'মিথ্যারোপ থেকে জন্ম নেওয়া আনুগত্য' কথাটা মেপে বলা। তাঁর ভাষা অনুযায়ী পড়লে, দ্বীন অস্বীকারকারী কারও সঙ্গে সব রকম সম্মতিই নিষিদ্ধ নয়। নিষিদ্ধ হলো সেই অস্বীকার যা দাবি করে, তাতে তার অনুসরণ করা। অর্থাৎ যে আনুগত্যের শিকড় ওই অস্বীকারের ভেতরেই।"
          },
          {
            "en": "In practice the line falls where religion is the price. Keeping quiet about falsehood in order to be left alone, taking up a practice of denial in order to belong, softening what Allah revealed in order to win approval: these are the kinds of obedience the verse has in view. Buying and selling, keeping a promise, helping a neighbour and dealing fairly are not obedience born of denial, and nothing in the sources read here places them under this verse.",
            "bn": "বাস্তবে সীমারেখাটা পড়ে সেখানে, যেখানে দাম হিসেবে চাওয়া হয় দ্বীন। ঝামেলা এড়াতে বাতিলের ব্যাপারে চুপ থাকা, দলে ভিড়তে অস্বীকারের কোনো রীতি গ্রহণ করা, কারও সন্তুষ্টি পেতে আল্লাহর নাযিল করা কথাকে নরম করে বলা: আয়াতের নজরে আছে এ ধরনের আনুগত্য। কেনাবেচা, কথা রাখা, প্রতিবেশীকে সাহায্য করা, ন্যায্য লেনদেন, এগুলো মিথ্যারোপ থেকে জন্ম নেওয়া আনুগত্য নয়। এখানে পড়া সূত্রগুলোর কোনোটিই এগুলোকে এ আয়াতের আওতায় ফেলেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Rule Before the Portrait",
          "bn": "ছবির আগে মূলনীতি"
        },
        "p": [
          {
            "en": "The verse also opens a sequence. The next verse, 68:9, names what the deniers wished for: that he would soften, so that they would soften. How the commentators explain that softening belongs to that verse rather than this one. Then 68:10 repeats the prohibition with a sharper object, and do not obey every habitual swearer, worthless, and the verses after it build a long portrait of one kind of man, from 68:10 to 68:14. The same verb, do not obey, ties the general verse to the detailed ones.",
            "bn": "আয়াতটি একটা ধারাবাহিকতারও সূচনা করে। পরের আয়াত ৬৮:৯ বলে দেয় মিথ্যারোপকারীরা কী চাইছিল: তিনি নমনীয় হলে তারাও নমনীয় হবে। সেই নমনীয়তার ব্যাখ্যা তাফসীরকারেরা কীভাবে করেন, তা ওই আয়াতের আলোচনা, এটার নয়। এরপর ৬৮:১০ নিষেধটা আবার বলে, এবার আরও নির্দিষ্ট করে: যে বেশি বেশি কসম খায় আর লাঞ্ছিত, তার আনুগত্য কোরো না। তারপর ৬৮:১০ থেকে ৬৮:১৪ পর্যন্ত আয়াতগুলো এক ধরনের মানুষের লম্বা একটা ছবি আঁকে। 'আনুগত্য কোরো না', এই একই ক্রিয়া সাধারণ আয়াতটিকে বিস্তারিত আয়াতগুলোর সঙ্গে বেঁধে দেয়।"
          },
          {
            "en": "So 68:8 states the principle, and the verses from 68:10 show a face it can wear. The general verse names a stance, denial; the later verses name traits, such as swearing much, scorning, carrying tales and blocking good, which the reflections on 68:11 and 68:14 take up. The abridged English Ibn Kathir gives the whole passage a title about not giving in to the pressure of the disbelievers and their suggestions, and about their liking to meet in the middle of the path.",
            "bn": "তাহলে ৬৮:৮ মূলনীতিটা জানায়, আর ৬৮:১০ থেকে আয়াতগুলো দেখায় সেটা কোন চেহারা নিতে পারে। সাধারণ আয়াতটি একটি অবস্থানের নাম বলে, মিথ্যারোপ। পরের আয়াতগুলো বলে কিছু স্বভাবের কথা: বেশি কসম খাওয়া, খোঁটা দেওয়া, চোগলখুরি, ভালো কাজে বাধা দেওয়া। ৬৮:১১ ও ৬৮:১৪-এর আলোচনায় এগুলো এসেছে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ পুরো অংশটির একটি শিরোনাম দিয়েছে। তার বিষয়: কাফিরদের চাপ আর প্রস্তাবের কাছে নতি স্বীকার না করা, আর তারা যে মাঝপথে মিলতে পছন্দ করে সে কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Firm Without Being Harsh",
          "bn": "কঠোর না হয়েও অটল"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse names the deniers of Makkah who pressed the Prophet ﷺ to return to their religion or to fall silent about it. It describes what the text describes, and it licenses nothing against any living person or community. A reader takes from it firmness in his own religion, not permission to brand people as deniers, to refuse ordinary dealings with them, or to treat neighbours of another faith with contempt. Nor is the word compromise here a key to modern politics; the verse concerns religion bargained away.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি মক্কার সেই মিথ্যারোপকারীদের কথা বলে, যারা নবী ﷺ-কে চাপ দিয়েছিল তাদের ধর্মে ফিরে যেতে, নয়তো সে ব্যাপারে চুপ থাকতে। আয়াতে যা বর্ণিত, আয়াত কেবল সেটুকুই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। পাঠক এখান থেকে নেবেন নিজের দ্বীনে দৃঢ়তা। মানুষকে মিথ্যারোপকারী বলে দাগিয়ে দেওয়া, তাদের সঙ্গে স্বাভাবিক লেনদেন বন্ধ করা, বা ভিন্ন ধর্মের প্রতিবেশীকে তুচ্ছ করার অনুমতি নয়। আর এখানকার 'আপস' শব্দটি আধুনিক রাজনীতির চাবিও নয়। আয়াতের বিষয় হলো দ্বীনকে দরদাম করে বিকিয়ে দেওয়া।"
          },
          {
            "en": "The surah itself holds the balance. The man told here not to obey is the man praised a few verses earlier for a great character (68:4). Firmness and gentleness are not rivals in that portrait. In both versions the commentators record, the pressure came as an offer, not a threat: come back, or simply say nothing. That is often how it still comes. A request to stay quiet, to laugh along, to let something pass so that everyone can stay comfortable, rarely announces itself as a demand to give up one's faith.",
            "bn": "সূরাটি নিজেই ভারসাম্যটা ধরে রাখে। এখানে যাঁকে আনুগত্য করতে মানা করা হচ্ছে, কয়েক আয়াত আগেই মহান চরিত্রের জন্য তাঁর প্রশংসা করা হয়েছে (৬৮:৪)। সেই ছবিতে দৃঢ়তা আর কোমলতা একে অন্যের প্রতিদ্বন্দ্বী নয়। তাফসীরকারেরা যে দুটি বয়ান লিখে রেখেছেন, দুটোতেই চাপটা এসেছিল প্রস্তাব হয়ে, হুমকি হয়ে নয়: ফিরে এসো, নয়তো শুধু চুপ থাকো। আজও চাপ প্রায়ই এভাবেই আসে। চুপ থাকতে বলা, সবার সঙ্গে হাসিতে গলা মেলাতে বলা, সবাই যেন স্বস্তিতে থাকে তাই কিছু একটা এড়িয়ে যেতে বলা। এমন অনুরোধ কখনো নিজেকে ঈমান ছেড়ে দেওয়ার দাবি বলে পরিচয় দেয় না।"
          },
          {
            "en": "The question the verse leaves with a reader is where his own silences are bought, and by whom. As-Sa'di's warning, that whoever obeys the deniers steps into what harms him, applies to small bargains as much as to large ones. And 68:7, just before, supplies the steadying fact: your Lord knows best who has strayed from His way and who is guided. Someone who believes that does not need the approval of those who reject the truth to know where he stands, and he can stay courteous to them without bending.",
            "bn": "আয়াতটি পাঠকের হাতে যে প্রশ্ন রেখে যায় তা হলো, তার নিজের নীরবতাগুলো কোথায় বিক্রি হচ্ছে, আর কে কিনছে। সা'দীর সতর্কবাণী, যে মিথ্যারোপকারীদের মানে সে নিজের ক্ষতির দিকে পা বাড়ায়, বড় দরদামের মতো ছোট দরদামেও খাটে। আর ঠিক আগের আয়াত ৬৮:৭ স্থির থাকার আসল কথাটা দিয়ে রাখে: কে তাঁর পথ থেকে সরে গেছে আর কে হিদায়াত পেয়েছে, তোমার রবই তা ভালো জানেন। যে এ কথা বিশ্বাস করে, নিজের অবস্থান বুঝতে তার সত্য প্রত্যাখ্যানকারীদের সমর্থন লাগে না। আর না বেঁকেও সে তাদের সঙ্গে ভদ্র থাকতে পারে।"
          }
        ]
      }
    ]
  },
  "68:10": {
    "sections": [
      {
        "h": {
          "en": "The Refusal Takes a Face",
          "bn": "নিষেধের সামনে এক চেহারা"
        },
        "p": [
          {
            "en": "Wa-la tuti' kulla hallafin mahin: and do not obey every habitual swearer, worthless. In Arabic it is five words. Two verses earlier the Prophet ﷺ was told not to obey the deniers (68:8), and 68:9 named what the deniers wanted: they wished he would soften, so that they might soften too. Here the same verb returns, but its object is no longer a group named by its denial. It is a type drawn by its habits, and the first two strokes are an oath taken too often and a word, mahin, that the commentators read in several ways.",
            "bn": "ওয়া লা তুতি' কুল্লা হাল্লাফিম মাহীন: আর তুমি মেনো না এমন প্রত্যেককে, যে খুব বেশি কসম খায়, যে হীন। আরবিতে পাঁচটি শব্দ। দুই আয়াত আগে নবী ﷺ-কে বলা হয়েছিল মিথ্যারোপকারীদের কথা না মানতে (৬৮:৮)। ৬৮:৯ জানিয়ে দেয় তারা কী চাইছিল: তিনি একটু নরম হলে তারাও নরম হবে। এখানে সেই ক্রিয়াটাই ফিরে আসে, তবে এবার যাকে মানতে নিষেধ, সে আর অস্বীকারের নামে চেনা কোনো দল নয়। সে এক ধরনের মানুষ, যাকে আঁকা হয়েছে তার অভ্যাস দিয়ে। ছবির প্রথম দুটি রেখা হলো বারবার খাওয়া কসম, আর মাহীন শব্দটি, যার অর্থ তাফসীরকারেরা নানাভাবে করেছেন।"
          },
          {
            "en": "At-Tabari opens by restating the address: do not obey, O Muhammad, anyone given to much swearing by falsehood. The Muyassar, which paraphrases 68:10 to 68:15 in one continuous passage, also turns to the Messenger and then strings the traits together without a pause. Ma'arif al-Qur'an marks the movement as well: the verse before forbade compromise with the unbelievers in general in matters of religion, while this one forbids yielding to a particular kind of leader of falsehood. The word kull, every, keeps the description open beyond any one man.",
            "bn": "তাবারী শুরুতেই সম্বোধনটা আবার বলে নেন: হে মুহাম্মাদ, যে বাতিল বিষয়ে বেশি বেশি কসম খায়, তার কথা মানবেন না। মুয়াসসার ৬৮:১০ থেকে ৬৮:১৫ পর্যন্ত গোটা অংশটাকে এক টানা ব্যাখ্যায় বুনে দেয়। সেও রাসূলকে সম্বোধন করে শুরু করে, তারপর একের পর এক দোষ গেঁথে যায়, মাঝে কোনো বিরতি নেই। মাআরিফুল কুরআনও এই সরে আসাটা লক্ষ করে। আগের আয়াতে নিষেধ ছিল দ্বীনের ব্যাপারে সাধারণভাবে কাফেরদের সঙ্গে কোনো আপস না করার। এ আয়াতে নিষেধ বিশেষ এক ধরনের বাতিলপন্থী নেতার কাছে নতি স্বীকারের। কুল্ল শব্দটি, মানে প্রত্যেক, বর্ণনাটাকে কোনো একজন মানুষে আটকে রাখে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Swearing, and Swearing Again",
          "bn": "কসমের পর কসম"
        },
        "p": [
          {
            "en": "Hallaf is a word of repetition, and every gloss consulted here reads it that way. Al-Qurtubi and as-Sa'di give the same two words, kathir al-half, much given to swearing. At-Tabari and al-Baghawi add what the oaths are about: much swearing by falsehood, bil-batil. So the word does not describe a man who once took an oath. It describes a habit, and in two of these readings a habit of swearing to what is false. The fault lies in how often, and in what for.",
            "bn": "হাল্লাফ শব্দে আছে বারবার করার ভাব, আর এখানে দেখা প্রতিটি ব্যাখ্যা শব্দটাকে সেভাবেই পড়ে। কুরতুবী আর সা'দী একই দুটি শব্দ দেন: কাসীরুল হালফ, যে খুব বেশি কসম খায়। তাবারী আর বাগাভী কসমের বিষয়টাও জুড়ে দেন: বাতিলের পক্ষে বেশি বেশি কসম, বিল-বাতিল। তাহলে শব্দটি এমন লোকের কথা বলছে না, যে জীবনে একবার কসম খেয়েছে। এটা একটা অভ্যাসের বর্ণনা। আর দুটি ব্যাখ্যায় সে অভ্যাস মিথ্যার পক্ষে কসম খাওয়ার। দোষটা তাই কতবার, আর কিসের জন্য, সেখানে।"
          },
          {
            "en": "Al-Hasan, as Ibn Kathir (ar) reports him, opens the first word differently: every hallaf is a mukabir, an obstinate one who contends and will not yield, and mahin means weak. The same al-Hasan appears in at-Tabari, through Ma'mar, in plainer words: every one given to much swearing, mahin, weak. The two reports agree on weakness and differ on the first word, one reading it by its frequency and the other by the stance behind it. Both are reported from him, and the article leaves them side by side.",
            "bn": "ইবন কাসীর (আরবি) হাসানের যে কথা আনেন, তাতে প্রথম শব্দটার ব্যাখ্যা অন্য রকম: প্রত্যেক হাল্লাফ হলো মুকাবির, মানে একগুঁয়ে লোক, যে তর্ক করে যায় আর হার মানে না। আর মাহীন মানে দুর্বল। তাবারীতে মা'মারের সূত্রে সেই হাসানেরই কথা আসে আরও সাদামাটা ভাষায়: যে খুব বেশি কসম খায়, মাহীন, দুর্বল। দুটি বর্ণনা দুর্বলতার কথায় একমত। তফাত প্রথম শব্দে: একটি তাকে পড়ে কসমের সংখ্যা দিয়ে, অন্যটি তার পেছনের মনোভাব দিয়ে। দুটিই তাঁর থেকে বর্ণিত, তাই এ লেখা দুটিকে পাশাপাশি রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Hiding Behind Allah's Names",
          "bn": "আল্লাহর নামের আড়ালে"
        },
        "p": [
          {
            "en": "Why would anyone swear so much? Ibn Kathir (ar) answers in a single sentence. The liar, because of his weakness and his baseness, shields himself with his false oaths, by which he makes bold with the names of Allah, using them at every moment and out of their place. The picture is of a man whose bare word has stopped working, so he props it up with the weightiest words a believer can say, and spends them on whatever the moment happens to need.",
            "bn": "কেউ এত কসম খায় কেন? ইবন কাসীর (আরবি) এক বাক্যে উত্তর দেন। মিথ্যুক নিজের দুর্বলতা আর হীনতার কারণে মিথ্যা কসমকে ঢাল বানায়। সেই কসমে সে আল্লাহর নাম নিয়ে দুঃসাহস দেখায়, আর যখন-তখন, অস্থানে সেগুলো ব্যবহার করে। ছবিটা এমন এক মানুষের, যার শুধু মুখের কথায় আর কাজ হয় না। তাই কথাটা খাড়া রাখতে সে টেনে আনে সবচেয়ে ভারী শব্দগুলো, যা একজন মুমিন উচ্চারণ করতে পারে। তারপর মুহূর্তের যা দরকার, তাতেই সেগুলো খরচ করে ফেলে।"
          },
          {
            "en": "As-Sa'di reaches the same place by a chain. The man who swears much cannot be that way, he says, without being a liar, and he cannot be a liar without being mahin: base of soul, short of aspiration, with no aspiration toward good, his will spent on the wants of a base self. In his reading the verse's two words become cause and effect. Frequent oaths point to lying, and lying points back to a small soul that wants little beyond itself.",
            "bn": "সা'দী একই জায়গায় পৌঁছান একটা শিকল ধরে। তিনি বলেন, যে বেশি কসম খায়, সে মিথ্যুক না হয়ে এমন হতে পারে না। আর মিথ্যুক হতে পারে না মাহীন না হয়ে। মাহীন মানে যার মন নিচু, হিম্মত খাটো, কল্যাণের দিকে যার কোনো আগ্রহ নেই। তার সব ইচ্ছা ঘোরে নিজের হীন নফসের কামনার চারপাশে। তাঁর ব্যাখ্যায় আয়াতের শব্দ দুটি হয়ে যায় কারণ আর ফল। ঘন ঘন কসম মিথ্যার দিকে ইশারা করে, আর মিথ্যা ফিরে ইশারা করে এক ছোট মনের দিকে, যে নিজের বাইরে প্রায় কিছুই চায় না।"
          },
          {
            "en": "Neither commentator makes the oath itself the fault. Both read the verse as describing what the oath has come to cover. The Qur'an tells believers, wa-hfazu aymanakum, and guard your oaths (5:89), in the verse that sets out the expiation for broken oaths. Whoever guards his oaths uses them sparingly. The hallaf has done the opposite: he has made the name of Allah a tool for being believed, and the habit itself becomes the evidence against him.",
            "bn": "দুজনের কেউই কসমকে নিজে দোষ বলেননি। দুজনেই আয়াতটাকে পড়েন এভাবে: কসম দিয়ে আসলে কী ঢাকা হচ্ছে, আয়াত তারই বর্ণনা। কুরআন মুমিনদের বলে, ওয়াহফাজূ আইমানাকুম, তোমরা তোমাদের কসমের হেফাজত করো (৫:৮৯)। ভাঙা কসমের কাফফারার বিধান এসেছে সেই আয়াতেই। যে কসমের হেফাজত করে, সে কসম খায় মেপে মেপে। হাল্লাফ করেছে ঠিক উল্টোটা। আল্লাহর নামকে সে বানিয়েছে বিশ্বাস আদায়ের হাতিয়ার, আর এই অভ্যাসটাই শেষে তার বিরুদ্ধে সাক্ষী হয়ে দাঁড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Weak, or Simply a Liar",
          "bn": "দুর্বল, নাকি সোজা মিথ্যুক"
        },
        "p": [
          {
            "en": "The real disagreement in this verse sits in its last word. Mujahid, in al-Qurtubi and Ibn Kathir (ar), says mahin is the weak-hearted, ad-da'if al-qalb; at-Tabari carries his report as simply weak. At-Tabari makes weak his own reading: mahin, he writes, means weak, and the people of interpretation said much the same. Al-Hasan, in both reports above, agrees. On this side the word names a lack of strength, and what follows from it is left for the rest of the portrait to show.",
            "bn": "এ আয়াতের আসল মতভেদ তার শেষ শব্দে। কুরতুবী আর ইবন কাসীর (আরবি) মুজাহিদের কথা আনেন: মাহীন মানে দুর্বল মনের মানুষ, আদ-দঈফুল কালব। তাবারী তাঁর বর্ণনাটা আনেন শুধু দুর্বল শব্দে। তাবারী নিজেও এই অর্থটাই বেছে নেন। তিনি লেখেন, মাহীন হলো দুর্বল লোক, আর তাফসীরের আলেমরাও প্রায় এ কথাই বলেছেন। ওপরের দুটি বর্ণনাতেই হাসানও তাঁদের সঙ্গে। এই পক্ষে শব্দটা বোঝায় শক্তির অভাব। তা থেকে কী জন্মায়, সেটা দেখানোর ভার ছবির বাকি অংশের।"
          },
          {
            "en": "Ibn Abbas (RA), reported in at-Tabari, al-Qurtubi, al-Baghawi and Ibn Kathir, says mahin is the liar. At-Tabari, who has chosen weak, does not brush this aside. He reckons it was read so because anyone described by baseness is described by a baseness of soul he carries, and the liar is the same: he lies only because his own soul is low in his eyes. Al-Baghawi says nearly the same, calling the liar reading close to the first, since a man lies only from the baseness of his soul. In al-Qurtubi the report is followed by a short line: and the liar is mahin.",
            "bn": "ইবন আব্বাস (রাঃ) বলেন, মাহীন মানে মিথ্যুক। তাবারী, কুরতুবী, বাগাভী আর ইবন কাসীর সবাই তাঁর এ কথা এনেছেন। তাবারী দুর্বল অর্থ বেছে নিলেও এ মত উড়িয়ে দেন না। তাঁর ধারণা, এভাবে পড়ার কারণ হলো, কাউকে হীন বলা হয় তার ভেতরের নিচু মনের জন্যই। মিথ্যুকও তেমন: নিজের কাছে নিজের মন নিচু বলেই সে মিথ্যা বলে। বাগাভীও প্রায় একই কথা বলেন। তাঁর মতে মিথ্যুক অর্থটা প্রথম অর্থের কাছাকাছি, কারণ মানুষ মিথ্যা বলে নিজের মনের হীনতা থেকেই। কুরতুবীতে বর্ণনাটির ঠিক পরেই ছোট্ট একটা বাক্য আছে: আর মিথ্যুক তো হীনই।"
          },
          {
            "en": "So the two readings are not as far apart as they first look, and at-Tabari and al-Baghawi each build the bridge between them. Still, they are two readings. One puts weakness first and lets lying follow; the other names the lie and finds weakness underneath it. The Muyassar's paraphrase carries both in a row: much given to swearing, a liar, despised. Ibn Kathir (en) gives two words in brackets, liar or worthless person. This article names both sides and does not settle between them.",
            "bn": "তাহলে দুটি অর্থ প্রথম দেখায় যতটা দূরের মনে হয়, ততটা নয়। তাবারী আর বাগাভী দুজনেই তাদের মাঝে সেতু বেঁধে দেন। তবু অর্থ দুটি আলাদাই থাকে। একটি আগে রাখে দুর্বলতা, মিথ্যা আসে তার পরে। অন্যটি আগে মিথ্যার নাম নেয়, তারপর তার নিচে খুঁজে পায় দুর্বলতা। মুয়াসসারের ব্যাখ্যায় দুটিই পরপর এসেছে: বেশি কসম খায়, মিথ্যুক, তুচ্ছ। ইবন কাসীর (ইংরেজি) বন্ধনীতে দুটি শব্দ দেন: মিথ্যুক, অথবা অপদার্থ লোক। এ লেখা দুই পক্ষের কথাই বলে, কোনোটির পক্ষে রায় দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "More Ways to Be Low",
          "bn": "হীনতার আরও কয়েক রূপ"
        },
        "p": [
          {
            "en": "Al-Qurtubi gathers further glosses, and they widen the word in different directions. Al-Hasan and Qatada read it as al-mikthar fi ash-sharr, much given to evil; at-Tabari carries this from both men as well. Al-Kalbi says it is the wicked, the incapable. Others, left unnamed, say it means despised before Allah. Ibn Shajara says the abased. Ar-Rummani says the low, made so by how much vile conduct he does. Al-Baghawi's own first gloss sits among these: weak, despised.",
            "bn": "কুরতুবী আরও কিছু ব্যাখ্যা জড়ো করেন, আর সেগুলো শব্দটাকে নানা দিকে ছড়িয়ে দেয়। হাসান আর কাতাদা একে পড়েন আল-মিকসার ফিশ-শার্র, মানে যে খুব বেশি মন্দ কাজ করে। তাবারীও এ কথা দুজনের কাছ থেকে এনেছেন। কালবী বলেন, মাহীন হলো পাপাচারী, অক্ষম লোক। নাম না নিয়ে কেউ কেউ বলেছেন, এর অর্থ আল্লাহর কাছে তুচ্ছ। ইবন শাজারা বলেন, লাঞ্ছিত। রুম্মানী বলেন, নিচু লোক, যে নিচে নেমেছে নিজের অজস্র জঘন্য কাজের কারণে। বাগাভীর নিজের প্রথম ব্যাখ্যাও এদের মধ্যেই পড়ে: দুর্বল, তুচ্ছ।"
          },
          {
            "en": "These are not a single meaning in different words. Some describe what the man is in himself: weak, incapable, given to evil. Some describe where he stands: despised before Allah, abased, low. Ar-Rummani joins the two, since in his reading the man is low because of what he keeps doing. The reader does not need to pick a gloss to see what the verse says about obedience. Whichever gloss is taken, this is not someone whose lead a believer has any reason to follow.",
            "bn": "এগুলো একই অর্থের ভিন্ন ভিন্ন শব্দ নয়। কিছু ব্যাখ্যা বলে লোকটা নিজে কেমন: দুর্বল, অক্ষম, মন্দে ডুবে থাকা। কিছু বলে তার অবস্থান কোথায়: আল্লাহর কাছে তুচ্ছ, লাঞ্ছিত, নিচু। রুম্মানী দুটিকে জুড়ে দেন। তাঁর ব্যাখ্যায় লোকটা নিচু, কারণ সে বারবার যা করে তা-ই তাকে নিচে নামায়। আনুগত্যের ব্যাপারে আয়াত কী বলছে, তা বুঝতে পাঠককে একটা অর্থ বেছে নিতে হবে না। যে ব্যাখ্যাই ধরা হোক, এমন লোকের পেছনে চলার কোনো কারণ একজন মুমিনের নেই।"
          },
          {
            "en": "Al-Qurtubi also gives the word's build two ways. Mahin may be the pattern fa'il from mahana, which here means paucity, a paucity of judgement and discernment; al-Baghawi reports this build under 'it is said'. Or it may be fa'il standing for muf'al, so that mahin means muhan, a person made low. The first makes the lowness a lack in the man's own judgement. The second makes it something done to him. The commentators lay out both builds and leave the choice open.",
            "bn": "শব্দটার গঠনও কুরতুবী দুইভাবে দেখান। মাহীন হতে পারে মাহানা থেকে ফাঈল ওজনের শব্দ, আর মাহানা এখানে মানে কমতি, বিচারবুদ্ধি আর ভালো-মন্দ চেনার কমতি। বাগাভী এই মতটা আনেন 'বলা হয়' কথাটি দিয়ে। অথবা এটা হতে পারে মুফআল অর্থে ফাঈল, তখন মাহীন মানে মুহান, যাকে নিচু করা হয়েছে। প্রথম অর্থে হীনতা লোকটার নিজের বিচারবুদ্ধির ঘাটতি। দ্বিতীয় অর্থে তা এমন কিছু, যা তার ওপর ঘটানো হয়েছে। তাফসীরকারেরা দুই গঠনই সামনে রাখেন, কোনোটা বেছে দেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Said of Some, Meant for All",
          "bn": "কয়েকজনকে নিয়ে, সবার জন্য"
        },
        "p": [
          {
            "en": "The sources also name the man in view, and they do not agree. Al-Qurtubi gives four candidates: al-Akhnas ibn Shariq, on the word of ash-Sha'bi, as-Suddi and Ibn Ishaq; al-Aswad ibn Abd Yaghuth or Abd ar-Rahman ibn al-Aswad, from Mujahid; al-Walid ibn al-Mughira, from Muqatil; and Abu Jahl ibn Hisham, from Ibn Abbas. Al-Baghawi reports al-Walid, then al-Aswad as another view, and al-Akhnas from Ata'. Ma'arif al-Qur'an names al-Walid through Ibn Jarir from Ibn Abbas. The article on 68:11 discusses the names, and this article chooses none.",
            "bn": "লোকটা কে, সে বিষয়েও উৎসগুলো নাম দেয়, তবে এক নাম দেয় না। কুরতুবী চারটি নাম আনেন। শা'বী, সুদ্দী আর ইবন ইসহাকের মতে আখনাস ইবন শারীক। মুজাহিদের মতে আসওয়াদ ইবন আবদে ইয়াগূস, অথবা আবদুর রহমান ইবনুল আসওয়াদ। মুকাতিলের মতে ওয়ালীদ ইবনুল মুগীরা। আর ইবন আব্বাসের মতে আবু জাহল ইবন হিশাম। বাগাভী নিজে ওয়ালীদের নাম বর্ণনা করেন, আরেক মত হিসেবে আসওয়াদের, আর আতা থেকে আখনাসের। মাআরিফুল কুরআন ইবন জারীরের সূত্রে ইবন আব্বাস থেকে ওয়ালীদের নাম নেয়। নামগুলো নিয়ে আলোচনা আছে ৬৮:১১-এর লেখায়। এ লেখা কোনোটিই বেছে নেয় না।"
          },
          {
            "en": "One detail touches this verse's own word. In Muqatil's report, as al-Qurtubi gives it, al-Walid offered the Prophet ﷺ wealth and swore to give it if he turned back from his religion. The Muyassar also names al-Walid, then adds that although these verses came down concerning some of the idolaters, they carry a warning to the Muslim against going along with whoever has these blameworthy traits. That sentence turns the verse from a portrait of an opponent toward the reader, and the rest of this article follows it there.",
            "bn": "একটা খুঁটিনাটি এ আয়াতের নিজের শব্দের সঙ্গে জড়িয়ে আছে। কুরতুবী মুকাতিলের যে বর্ণনা আনেন, তাতে ওয়ালীদ নবী ﷺ-কে সম্পদের প্রস্তাব দিয়েছিল। সে কসম খেয়েছিল, তিনি নিজের দ্বীন থেকে ফিরে এলে সম্পদ দেবে। মুয়াসসারও ওয়ালীদের নাম নেয়। তারপর যোগ করে, এ আয়াতগুলো কয়েকজন মুশরিককে নিয়ে নাজিল হলেও এতে মুসলিমের জন্য সতর্কবার্তা আছে: এসব নিন্দনীয় গুণ যার মধ্যে আছে, তার সঙ্গে তাল মেলানো যাবে না। এই বাক্যটাই আয়াতকে এক প্রতিপক্ষের ছবি থেকে ঘুরিয়ে দেয় পাঠকের দিকে। এ লেখার বাকিটা সেই পথ ধরেই চলে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Type, Not a Neighbour",
          "bn": "একটা ধরন, কোনো প্রতিবেশী নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: a man, or a kind of man, who opposed the Prophet ﷺ, and whose oaths and lowness are part of why he was not to be obeyed. It licenses nothing against any living person or community. It gives no one the right to call a colleague, a rival or a public figure the hallaf mahin of 68:10. The word kull, every, names a type, not a person anyone may now point at.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি ঠিক ততটুকুই বর্ণনা করে, যতটুকু তার শব্দে আছে: এমন এক মানুষ, বা এক ধরনের মানুষ, যে নবী ﷺ-এর বিরোধিতা করেছিল, আর যার কসম আর হীনতা তাকে না মানার কারণের অংশ। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। কোনো সহকর্মী, প্রতিদ্বন্দ্বী বা পরিচিত কোনো মুখকে ৬৮:১০-এর হাল্লাফ মাহীন বলে ডাকার অধিকার এটি কাউকে দেয় না। কুল্ল শব্দটি, মানে প্রত্যেক, একটা ধরন চেনায়। আজ কারও দিকে আঙুল তোলার মতো কোনো ব্যক্তিকে নয়।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to 68:10 itself. Ibn Kathir (en) treats 68:8 to 68:16 together and brings narrations under the verses that follow: some at 68:11 on talebearing, and one at 68:13 on the people of Paradise and of the Fire. They belong to those verses and are left there. The neighbouring traits of the passage are taken up on their own verses, and the article on 68:14 follows the wealth and sons that come after them.",
            "bn": "এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীরই ৬৮:১০-এর সঙ্গে সরাসরি কোনো হাদীস জোড়ে না। ইবন কাসীর (ইংরেজি) ৬৮:৮ থেকে ৬৮:১৬ পর্যন্ত একসঙ্গে আলোচনা করেন, আর হাদীস আনেন পরের আয়াতগুলোর অধীনে। কয়েকটি ৬৮:১১-এ, চোগলখুরি নিয়ে। একটি ৬৮:১৩-এ, জান্নাতবাসী আর জাহান্নামবাসীদের নিয়ে। সেগুলো ওই আয়াতগুলোরই, তাই সেখানেই রেখে দেওয়া হলো। এই অংশের পাশের দোষগুলোর আলোচনা আছে যার যার আয়াতে। আর তার পরে আসা সম্পদ ও সন্তানের কথা নিয়ে চলে ৬৮:১৪-এর লেখা।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Next Wallahi",
          "bn": "পরের 'ওয়াল্লাহি' বলার আগে"
        },
        "p": [
          {
            "en": "The verse is addressed to the Prophet ﷺ, and it is about whom he should not obey. Read by a believer now, it asks two things. The first is about whom I follow. A person who swears readily and often can sound more certain than one who does not, and certainty persuades. Both readings of mahin, the weak and the lying, warn that the force of an oath says little about the worth of the one who takes it. A confident oath is no reason to follow anyone.",
            "bn": "আয়াতের সম্বোধন নবী ﷺ-এর প্রতি, আর বিষয় হলো তিনি কার কথা মানবেন না। আজ একজন মুমিন যখন পড়েন, আয়াতটি তাঁর কাছে দুটি প্রশ্ন রাখে। প্রথমটি হলো, আমি কার পেছনে চলি। যে লোক সহজে আর ঘন ঘন কসম খায়, তাকে অনেক সময় যে খায় না তার চেয়ে বেশি নিশ্চিত শোনায়। আর নিশ্চিত সুর মানুষকে টানে। মাহীনের দুটি অর্থই, দুর্বল আর মিথ্যুক, সাবধান করে দেয়: কসমের জোর দেখে কসমকারীর দাম বোঝা যায় না। জোরালো কসম কারও পেছনে চলার কোনো কারণ নয়।"
          },
          {
            "en": "The second question is about me. Ibn Kathir's description is of a man who uses Allah's names at every moment and out of their place. Many of us add by Allah to sentences that did not need it, to win an argument, close a sale or excuse a lateness. The verse does not call every such slip a sign of lying. It does make me ask why my plain word was not enough, and whether the habit is teaching the people around me to discount it.",
            "bn": "দ্বিতীয় প্রশ্নটা আমাকে নিয়েই। ইবন কাসীর যে মানুষের ছবি আঁকেন, সে আল্লাহর নাম নেয় যখন-তখন, অস্থানে। আমরা অনেকেই এমন কথায় 'আল্লাহর কসম' জুড়ে দিই, যেখানে তার দরকার ছিল না। তর্কে জিততে, বিক্রি পাকা করতে, কিংবা দেরির অজুহাত দিতে। এমন প্রতিটি ফসকে যাওয়া কথাকে আয়াত মিথ্যার আলামত বলে না। তবে প্রশ্নটা তোলে: আমার সাদা কথা কেন যথেষ্ট হলো না? আর এই অভ্যাস কি চারপাশের মানুষকে শিখিয়ে দিচ্ছে আমার কথাকে কম দাম দিতে?"
          },
          {
            "en": "As-Sa'di's reading ends on aspiration, himma: the low man has none for good and spends his will on the small wants of the self. That is the root to tend, more than the tongue. Someone whose aim is good has less to hide, and so less need of oaths to hide it. Guard your oaths, says 5:89. One way to guard them is to need them rarely, keeping my plain word true and keeping Allah's name for the moments that truly call for it.",
            "bn": "সা'দীর ব্যাখ্যা শেষ হয় হিম্মতের কথায়। হীন মানুষের কল্যাণের দিকে কোনো আগ্রহ নেই, তার সব ইচ্ছা খরচ হয় নফসের ছোট ছোট চাওয়ায়। জিভের চেয়ে বেশি যত্ন দরকার এই শিকড়ের। যার লক্ষ্য কল্যাণ, তার লুকানোর কিছু কম, তাই কসমের আড়ালও তার কম লাগে। ৫:৮৯ বলে, তোমাদের কসমের হেফাজত করো। হেফাজতের একটা পথ হলো কসমের দরকারই কমিয়ে আনা: নিজের সাদা কথাকে সত্য রাখা, আর আল্লাহর নাম তুলে রাখা সেই মুহূর্তগুলোর জন্য, যখন সত্যিই তার দরকার।"
          }
        ]
      }
    ]
  },
  "68:11": {
    "sections": [
      {
        "h": {
          "en": "A List Without a Pause",
          "bn": "দম না ফেলা এক তালিকা"
        },
        "p": [
          {
            "en": "Hammazin mashsha'in bi-namim: a hammaz, going about with namim. The verse has no verb and no subject of its own. It carries on the sentence begun in 68:10, and do not obey every hallaf mahin, so each word further describes the man the Prophet ﷺ is told not to obey. Ibn Kathir (en) explains hallaf as a man who swears much, and reports Ibn Abbas (RA) saying that al-mahin means the liar. Then the list runs on, trait after trait, through 68:12 and 68:13.",
            "bn": "হাম্মাযিম মাশশাইম বিনামীম: যে খোঁচা দেয়, যে চোগলখুরি নিয়ে ঘুরে বেড়ায়। এ আয়াতে নিজস্ব কোনো ক্রিয়া নেই, কর্তাও নেই। ৬৮:১০-এ শুরু হওয়া বাক্যটাই এখানে চলছে: আর তুমি মান্য কোরো না প্রত্যেক হাল্লাফ মাহীনকে। তাই প্রতিটি শব্দ সেই লোকের আরেকটি পরিচয়, যার কথা না মানতে নবী ﷺ-কে বলা হচ্ছে। ইবন কাসীর (ইংরেজি) হাল্লাফের অর্থ করেন বেশি বেশি কসম খাওয়া লোক, আর ইবন আব্বাস (রাঃ) থেকে আনেন যে আল-মাহীন মানে মিথ্যাবাদী। তারপর তালিকা থামে না, একের পর এক স্বভাব চলতে থাকে ৬৮:১২ ও ৬৮:১৩ পর্যন্ত।"
          },
          {
            "en": "The command begins earlier. 68:8 says, then do not obey the deniers, and 68:9 adds that they wish you would soften so that they would soften. Ma'arif al-Qur'an, treating 68:10 to 68:13 together, says the preceding verse forbade compromise with the unbelievers in religion in general, while these verses forbid yielding to one particular leader of falsehood with these base traits. The Muyassar reads 68:10 to 68:15 as one portrait, which ends with wealth and sons in 68:14 and the scorn of 68:15.",
            "bn": "নিষেধটা আসলে আরও আগে শুরু। ৬৮:৮ বলে, কাজেই মিথ্যারোপকারীদের কথা মেনো না। ৬৮:৯ যোগ করে, তারা চায় তুমি নরম হও, তাহলে তারাও নরম হবে। মাআরিফুল কুরআন ৬৮:১০ থেকে ৬৮:১৩ একসঙ্গে আলোচনা করে বলে, আগের আয়াতে দ্বীনের ব্যাপারে কাফেরদের সঙ্গে যেকোনো আপসকে সাধারণভাবে নিষেধ করা হয়েছিল। আর এ আয়াতগুলো নির্দিষ্ট করে নিষেধ করে এমন এক বাতিলপন্থী নেতার কাছে নত হতে, যার মধ্যে এই হীন স্বভাবগুলো ছিল। মুয়াসসার ৬৮:১০ থেকে ৬৮:১৫ পড়ে একটিই ছবি হিসেবে। সে ছবি শেষ হয় ৬৮:১৪-এর সম্পদ ও সন্তানে, আর ৬৮:১৫-এর তাচ্ছিল্যে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Jab at People's Honour",
          "bn": "মানুষের ইজ্জতে খোঁচা"
        },
        "p": [
          {
            "en": "Hammaz first. At-Tabari's own gloss is a backbiter of people who eats their flesh, and he says the people of interpretation said the same. He gives the reports: Ibn Abbas (RA), through his chain, said hammaz means backbiting, al-ightiyab, and Qatadah said he eats the flesh of the Muslims. Ibn Kathir (ar) brings Ibn Abbas and Qatadah together on the same gloss. Al-Baghawi joins them: a backbiter who eats people's flesh by stabbing at them and by backbiting. The Muyassar's paraphrase uses the same word, mughtab, one who backbites people.",
            "bn": "প্রথমে হাম্মায। তাবারী নিজে এর অর্থ করেন: যে মানুষের গীবত করে, তাদের গোশত খায়। তিনি বলেন, তাফসীরকারেরাও এ কথাই বলেছেন। তারপর বর্ণনাগুলো আনেন। ইবন আব্বাস (রাঃ) তাঁর সনদে বলেছেন, হাম্মায মানে গীবত করা, আল-ইগতিয়াব। কাতাদা বলেছেন, সে মুসলমানদের গোশত খায়। ইবন কাসীর (আরবি) ইবন আব্বাস ও কাতাদাকে এক অর্থেই একসঙ্গে আনেন। বাগাভীও একই কথা বলেন: সে গীবতকারী, খোঁচা দিয়ে আর পেছনে নিন্দা করে মানুষের গোশত খায়। মুয়াসসারের ব্যাখ্যাতেও সেই একই শব্দ, মুগতাব, অর্থাৎ যে মানুষের গীবত করে।"
          },
          {
            "en": "Then at-Tabari records a different reading from Ibn Zayd: the hammaz jabs people with his hand and strikes them, not with the tongue. Ibn Zayd recited 104:1, woe to every humaza lumaza, and said the lumaz wounds people with his tongue. At-Tabari then explains how the backbiter earns the name. The root of hamz, he says, is ghamz, a pressing or poking; the backbiter is called hammaz because he stabs at people's honour with what they dislike, and that is a jab against them.",
            "bn": "এরপর তাবারী ইবন যায়দ থেকে ভিন্ন এক ব্যাখ্যা আনেন। তাঁর মতে হাম্মায সে, যে হাত দিয়ে মানুষকে খোঁচায় আর মারে, জিহ্বা দিয়ে নয়। ইবন যায়দ ১০৪:১ তিলাওয়াত করেন, ধ্বংস প্রত্যেক হুমাযা লুমাযার জন্য, আর বলেন, লুমায সে যে জিহ্বা দিয়ে মানুষকে আঘাত করে। গীবতকারী কেন এ নাম পায়, তাবারী তারপর তা খুলে বলেন। হাম্‌য শব্দের মূলে আছে গাম্‌য, মানে চাপ দেওয়া বা খোঁচা দেওয়া। গীবতকারী মানুষের ইজ্জতে আঘাত করে এমন কথা দিয়ে, যা তারা অপছন্দ করে। সেটাই তাদের গায়ে খোঁচা, তাই তার নাম হাম্মায।"
          }
        ]
      },
      {
        "h": {
          "en": "To the Face or Behind",
          "bn": "মুখের উপর, নাকি আড়ালে"
        },
        "p": [
          {
            "en": "Al-Qurtubi gathers the readings and leaves their differences standing. He repeats Ibn Zayd's distinction between the hand and the tongue. From al-Hasan he gives the hammaz as one who jabs at someone off to one side of a gathering, as in the word humaza. Al-Baghawi has al-Hasan's report as the one who signals against his brother in the gathering, using the verb ghamaza. Neither report needs a spoken word: on al-Hasan's reading the jab can be a look or a gesture made while others are watching.",
            "bn": "কুরতুবী ব্যাখ্যাগুলো একত্র করেন, আর মতভেদগুলো যেমন আছে তেমনই রাখেন। ইবন যায়দের হাত আর জিহ্বার পার্থক্য তিনিও উল্লেখ করেন। হাসান থেকে তিনি আনেন, হাম্মায সে যে মজলিসের এক পাশে কাউকে খোঁচা দেয়, যেমন হুমাযা শব্দে আছে। বাগাভী হাসানের বর্ণনাটি আনেন এভাবে: যে মজলিসে নিজের ভাইয়ের বিরুদ্ধে ইশারা করে, আর সেখানে ক্রিয়াটা গামাযা। কোনো বর্ণনাতেই মুখে কিছু বলার দরকার পড়ে না। হাসানের ব্যাখ্যায় খোঁচাটা হতে পারে একটা চাহনি বা ইশারা, যা অন্যরা দেখছে।"
          },
          {
            "en": "Then a pair of opposites. Al-Qurtubi reports from Abu al-Aliya, Ata' ibn Abi Rabah and al-Hasan as well that the hammaz mentions people to their faces and the lammaz mentions them in their absence. Muqatil said the reverse: the humaza is the one who backbites, the lumaza the one who finds fault to the face. Al-Qurtubi also records the view that the two are the same. Then he adds that the hammaz is the qattat, the one who stabs at a man when he is absent, and that something similar comes from Ibn Abbas and Qatadah.",
            "bn": "এরপর দুটি বিপরীত মত। কুরতুবী আবুল আলিয়া, আতা ইবন আবী রাবাহ আর হাসান থেকেও বর্ণনা করেন: হাম্মায মানুষের দোষ বলে তাদের মুখের উপর, আর লাম্মায বলে তাদের অনুপস্থিতিতে। মুকাতিল বলেছেন ঠিক উল্টো। তাঁর মতে হুমাযা পেছনে গীবত করে, আর লুমাযা দোষ ধরে মুখের সামনে। কুরতুবী এই মতটিও এনেছেন যে দুটো একই জিনিস। তারপর তিনি যোগ করেন, হাম্মাযই কাত্তাত, যে কেউ অনুপস্থিত থাকলে তার নিন্দায় খোঁচা দেয়। ইবন আব্বাস ও কাতাদা থেকেও এর কাছাকাছি কথা এসেছে।"
          },
          {
            "en": "As-Sa'di draws the range into one line: the hammaz is much given to faulting people and stabbing at them, by backbiting, by mockery and by other means. His gloss does not choose between the readings; it names the habit by what it does. Al-Qurtubi quotes a line of verse to the same effect, addressed to a man who offers a false show of affection when the two meet, and who, once the poet is absent, becomes the hamiz and the lumaza.",
            "bn": "সা'দী সব ব্যাখ্যাকে এক লাইনে টেনে আনেন: হাম্মায সে, যে মানুষের দোষ ধরতে আর তাদের খোঁচা দিতে খুব অভ্যস্ত, গীবত দিয়ে, ঠাট্টা-বিদ্রুপ দিয়ে, আরও নানা উপায়ে। তাঁর ব্যাখ্যা কোনো এক মত বেছে নেয় না। অভ্যাসটা কী করে, তা দিয়েই তার নাম দেয়। কুরতুবী একই অর্থে এক কবিতার পঙ্‌ক্তি উদ্ধৃত করেন। কবি এমন এক লোককে বলছেন, যে দুজনের দেখা হলে মিথ্যা ভালোবাসা দেখায়, আর কবি আড়ালে গেলেই সে হয়ে যায় হামিয, লুমাযা।"
          }
        ]
      },
      {
        "h": {
          "en": "Walking With Other People's Words",
          "bn": "অন্যের কথা কাঁধে নিয়ে হাঁটা"
        },
        "p": [
          {
            "en": "Mashsha'in bi-namim: one who goes about with namim. At-Tabari explains it as one who goes about with people's talk about each other, carrying the talk of some to others, and he cites Qatadah in almost the same words. From Ibn Abbas (RA) he gives a sharper gloss: he walks with lies. Al-Qurtubi lists the forms of the verb, namma, yanimmu, namman, namiman and namimatan, meaning to walk and strive with corruption. He reports al-Farra' that namim and namima are two usages of one word, and others that namim is the plural of namima.",
            "bn": "মাশশাইম বিনামীম: যে নামীম নিয়ে ঘুরে বেড়ায়। তাবারী এর ব্যাখ্যা দেন: যে মানুষের একে অপরের সম্পর্কে বলা কথা নিয়ে ঘোরে, একজনের কথা আরেকজনের কাছে পৌঁছে দেয়। কাতাদা থেকেও তিনি প্রায় একই ভাষার বর্ণনা আনেন। ইবন আব্বাস (রাঃ) থেকে আনেন আরও কড়া এক অর্থ: সে মিথ্যা নিয়ে হাঁটে। কুরতুবী ক্রিয়াটির রূপগুলো গুনিয়ে দেন: নাম্মা, ইয়ানিম্মু, নাম্মান, নামীমান, নামীমাতান। এর মানে ফাসাদ নিয়ে হাঁটা ও দৌড়ঝাঁপ করা। ফাররা থেকে তিনি বর্ণনা করেন, নামীম আর নামীমা একই শব্দের দুই ব্যবহার। আবার কেউ বলেছেন, নামীম হলো নামীমার বহুবচন।"
          },
          {
            "en": "What turns carried talk into namima, in these texts, is its aim. As-Sa'di defines namima as carrying the words of some people to others with the intent of corrupting relations between them and casting enmity and hatred among them. The Muyassar says the same: he carries their talk to one another by way of spoiling things between them. Al-Qurtubi and al-Baghawi both end their glosses with the words to corrupt between them, and al-Baghawi calls the man a qattat who strives with talebearing among people.",
            "bn": "এ তাফসীরগুলোতে বয়ে নেওয়া কথাকে নামীমা বানায় তার উদ্দেশ্য। সা'দী নামীমার সংজ্ঞা দেন এভাবে: কিছু মানুষের কথা অন্যদের কাছে পৌঁছে দেওয়া, তাদের সম্পর্ক নষ্ট করার আর তাদের মধ্যে শত্রুতা ও ঘৃণা ছড়ানোর উদ্দেশ্যে। মুয়াসসারও একই কথা বলে: সে তাদের একের কথা অন্যের কাছে নিয়ে যায়, তাদের মাঝে ফাসাদ বাধানোর জন্য। কুরতুবী আর বাগাভী দুজনেই তাঁদের ব্যাখ্যা শেষ করেন একই কথায়: যাতে তাদের মধ্যে ফাসাদ বাধে। বাগাভী লোকটিকে বলেন কাত্তাত, যে মানুষের মাঝে চোগলখুরি নিয়ে দৌড়ঝাঁপ করে।"
          },
          {
            "en": "Ibn Kathir (ar) describes the man as one who walks among people, stirs them up against each other, and carries talk to ruin the bond between them, fasad dhat al-bayn. Then he adds three words: and it is al-haliqa, literally the one that shaves, a word he leaves without further comment. Ibn Kathir (en) renders the passage as instigating discord and carrying tales in order to corrupt relations between people when they are good and pleasant. The target, on that rendering, is a bond that was sound until the talk arrived.",
            "bn": "ইবন কাসীর (আরবি) লোকটির বর্ণনা দেন এভাবে: সে মানুষের মাঝে চলাফেরা করে, একজনকে আরেকজনের বিরুদ্ধে উসকে দেয়, আর কথা বয়ে নিয়ে যায় তাদের মধ্যকার সম্পর্ক নষ্ট করতে, ফাসাদু যাতিল বাইন। তারপর তিনটি শব্দ জুড়ে দেন: আর এটাই আল-হালিকা। শব্দটির আক্ষরিক মানে যা মুড়িয়ে ফেলে, এর বেশি ব্যাখ্যা তিনি দেননি। ইবন কাসীরের ইংরেজি সংক্ষেপে আছে, সে বিভেদ উসকে দেয় আর কথা লাগায়, যাতে মানুষের সম্পর্ক ভালো ও মধুর থাকা অবস্থায় নষ্ট হয়ে যায়। সে হিসেবে নিশানা এমন এক বন্ধন, যা কথাটা পৌঁছানোর আগ পর্যন্ত ঠিকঠাক ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Graves and a Closed Gate",
          "bn": "দুই কবর, এক বন্ধ দরজা"
        },
        "p": [
          {
            "en": "Ibn Kathir attaches a hadith here, established, he says, in the two Sahihs by way of Mujahid from Tawus from Ibn Abbas (RA). Sahih al-Bukhari 6052 carries that chain. Its wording: Allah's Messenger ﷺ passed by two graves and said, these two are being punished, and not for something big. As for this one, he used not to screen himself from his urine; as for this one, he used to go about with namima. Then he called for a fresh palm stalk, split it in two, planted one on each grave, and said: perhaps it will be lightened for them as long as they have not dried.",
            "bn": "ইবন কাসীর এখানে একটি হাদিস জুড়ে দেন এবং বলেন, এটি দুই সহীহ গ্রন্থে প্রমাণিত, মুজাহিদ থেকে, তাউস থেকে, ইবন আব্বাস (রাঃ) থেকে। সহীহ বুখারীর ৬০৫২ নম্বর হাদিসে ঠিক এই সনদ আছে, আর তার ভাষা এই: রাসূলুল্লাহ ﷺ দুটি কবরের পাশ দিয়ে যাচ্ছিলেন। তিনি বললেন, এ দুজনকে আযাব দেওয়া হচ্ছে, আর কোনো বড় ব্যাপারে আযাব দেওয়া হচ্ছে না। এই লোকটি নিজের পেশাব থেকে আড়াল রাখত না। আর এই লোকটি চোগলখুরি নিয়ে ঘুরে বেড়াত। তারপর তিনি খেজুরের একটা কাঁচা ডাল আনালেন, সেটা দুই ভাগ করে একটি এই কবরে আর একটি ওই কবরে গেঁথে দিলেন। তারপর বললেন, ডাল দুটি না শুকানো পর্যন্ত হয়তো তাদের আযাব হালকা করা হবে।"
          },
          {
            "en": "The words not for something big could be misread as making talebearing light. Another narration in the same collection, Sahih al-Bukhari 6055, from Mansur from Mujahid from Ibn Abbas, has the Prophet ﷺ say they are not punished for a major sin, and then: and yet it is great. That is a separate narration, cited here only for that clause. Both stand in al-Bukhari's Sahih, which is the grading he gave them. Notice the verb used of the second man, yamshi bil-namima, he used to walk with namima: the same walking as mashsha' in the verse.",
            "bn": "কোনো বড় ব্যাপারে নয়, এ কথা থেকে কেউ ভুল বুঝতে পারেন যে চোগলখুরি হালকা জিনিস। একই গ্রন্থের আরেকটি বর্ণনা, সহীহ বুখারীর ৬০৫৫ নম্বর, মানসূর থেকে, মুজাহিদ থেকে, ইবন আব্বাস থেকে। সেখানে নবী ﷺ বলেন, তাদের কোনো কবীরা গুনাহর জন্য আযাব হচ্ছে না, তারপর বলেন: অথচ তা বড়। এটি আলাদা বর্ণনা, এখানে আনা হলো শুধু ওই কথাটুকুর জন্য। দুটিই বুখারী তাঁর সহীহ গ্রন্থে রেখেছেন, আর এটাই তাঁর দেওয়া মান। দ্বিতীয় লোকটির বেলায় ক্রিয়াটা খেয়াল করুন: ইয়ামশী বিন-নামীমা, সে চোগলখুরি নিয়ে হাঁটত। আয়াতের মাশশা শব্দেও সেই একই হাঁটা।"
          },
          {
            "en": "Al-Qurtubi attaches a second saying and names Sahih Muslim. Muslim's wording, at 105a: from Hudhayfah (RA), that word reached him of a man who spread talk about, and Hudhayfah said, I heard Allah's Messenger ﷺ say, a nammam will not enter Paradise. Ibn Kathir gives the saying from Hudhayfah through Ahmad with the word qattat, explained in one chain as nammam; Sahih al-Bukhari 6056 also has qattat. Ibn Kathir further brings, through Ahmad, a report naming the worst of people as those who walk with namima; it could not be confirmed here and is left aside.",
            "bn": "কুরতুবী আরেকটি হাদিস জুড়ে দেন এবং বলেন, এটি সহীহ মুসলিমে আছে। মুসলিমের ১০৫ক নম্বরে ভাষাটা এই: হুযাইফা (রাঃ)-এর কাছে খবর পৌঁছাল যে এক লোক কথা লাগিয়ে বেড়ায়। তখন হুযাইফা বললেন, আমি রাসূলুল্লাহ ﷺ-কে বলতে শুনেছি, নাম্মাম জান্নাতে প্রবেশ করবে না। ইবন কাসীর একই হাদিস হুযাইফা থেকে ইমাম আহমাদের সূত্রে আনেন কাত্তাত শব্দে। সেসব সনদের একটিতে শব্দটির ব্যাখ্যা দেওয়া আছে নাম্মাম। সহীহ বুখারীর ৬০৫৬ নম্বরেও হুযাইফা থেকে কাত্তাত শব্দে হাদিসটি আছে। ইবন কাসীর আহমাদের সূত্রে আরেকটি বর্ণনাও আনেন, যেখানে চোগলখুরি নিয়ে চলা লোকদের সবচেয়ে মন্দ মানুষ বলা হয়েছে। সেটি এখানে যাচাই করা যায়নি, তাই বাদ রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "The Names the Sources Give",
          "bn": "উৎসে যে নামগুলো আসে"
        },
        "p": [
          {
            "en": "Who was the man? The texts consulted here give two names and do not settle between them. At-Tabari, under mashsha'in bi-namim, records from Ma'mar from al-Kalbi that he was al-Akhnas ibn Shariq, originally of Thaqif and counted among Banu Zuhra. The Muyassar, closing its paraphrase of 68:10 to 68:15, says these verses came down concerning some of the idolaters, such as al-Walid ibn al-Mughira. Ma'arif al-Qur'an, on 68:10 to 68:13, also names al-Walid ibn al-Mughira, citing Ibn Jarir on the authority of Ibn Abbas (RA).",
            "bn": "লোকটি কে ছিল? সংগ্রহ করা তাফসীরগুলোতে দুটি নাম আসে, আর কোনটি ঠিক তা তারা মীমাংসা করে না। তাবারী মাশশাইম বিনামীম অংশে মা'মার থেকে, কালবী থেকে বর্ণনা করেন: সে ছিল আখনাস ইবন শারীক, মূলে সাকীফ গোত্রের, আর গণ্য হতো বনু যুহরার লোক হিসেবে। মুয়াসসার ৬৮:১০ থেকে ৬৮:১৫-এর ব্যাখ্যার শেষে বলে, এ আয়াতগুলো নাজিল হয়েছিল কয়েকজন মুশরিকের ব্যাপারে, যেমন ওয়ালীদ ইবনুল মুগীরা। মাআরিফুল কুরআন ৬৮:১০ থেকে ৬৮:১৩-এর আলোচনায় ওয়ালীদ ইবনুল মুগীরার নামই নেয়, আর সূত্র দেয় ইবন জারীর, ইবন আব্বাস (রাঃ) থেকে।"
          },
          {
            "en": "Ibn Kathir (en), at 68:13, quotes Ibn Abbas describing the zanim as a man from Quraysh who stood out among them like a sheep with a piece cut from its ear, and that report gives no name. These are the names the sources offer, each on its own authority. This article does not choose between them and adds none of its own. More useful to the reader is what the Muyassar says in the very sentence that names al-Walid, which the next section takes up.",
            "bn": "ইবন কাসীর (ইংরেজি) ৬৮:১৩-এ ইবন আব্বাসের কথা উদ্ধৃত করেন: যানীম হলো কুরাইশের এক লোক, যে তাদের মধ্যে আলাদা করে চোখে পড়ত, যেমন কানের একটু অংশ কাটা ভেড়া পালের মধ্যে চোখে পড়ে। এ বর্ণনায় কারও নাম নেই। উৎসগুলো যে নাম দেয়, প্রত্যেকটি তার নিজের সূত্রে দেয়। এ লেখা তাদের মধ্যে কোনোটি বেছে নেয় না, নিজের পক্ষ থেকে কোনো নামও যোগ করে না। পাঠকের জন্য বেশি কাজের কথা হলো, মুয়াসসার যে বাক্যে ওয়ালীদের নাম নেয়, সে বাক্যেরই বাকি অংশ। পরের অংশ সেটা নিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Portrait, Not a Charge Sheet",
          "bn": "ছবি, অভিযোগনামা নয়"
        },
        "p": [
          {
            "en": "The Muyassar's sentence runs in full: although these verses came down concerning some of the idolaters, such as al-Walid ibn al-Mughira, they carry a warning to the Muslim against going along with whoever has these blameworthy traits. The warning points inward. The verse describes one man, or a type of man, who opposed the Prophet ﷺ, and it describes only what the text describes. It licenses nothing against any living person or community. It gives no one the right to call a neighbour, a rival or a group the hammaz of 68:11.",
            "bn": "মুয়াসসারের পুরো বাক্যটা এই: এ আয়াতগুলো যদিও কয়েকজন মুশরিকের ব্যাপারে নাজিল হয়েছিল, যেমন ওয়ালীদ ইবনুল মুগীরা, তবু এতে মুসলিমের জন্য সতর্কবাণী আছে, যেন সে এমন নিন্দনীয় স্বভাবের লোকের সঙ্গে তাল না মেলায়। সতর্কবাণীর মুখ তাই নিজের দিকে। আয়াতটি বর্ণনা দেয় একজন লোকের, বা এক ধরনের লোকের, যে নবী ﷺ-এর বিরোধিতায় দাঁড়িয়েছিল। পাঠ যা বর্ণনা করে, আয়াত শুধু সেটুকুই বলে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। প্রতিবেশী, প্রতিদ্বন্দ্বী বা কোনো দলকে ৬৮:১১-এর হাম্মায বলে ডাকার অধিকারও কাউকে দেয় না।"
          },
          {
            "en": "This needs saying plainly, because the verse is easy to turn into a list for sorting people. Read that way, it repeats the very fault it names. To go about telling others that so-and-so is the talebearer of 68:11 is to carry talk about a person to other people, and to jab at his honour while he is absent. The glosses gathered above describe a habit. The use this article makes of them is a mirror held up to the reader, not a test to be administered to anyone else.",
            "bn": "কথাটা সোজাসুজি বলা দরকার, কারণ আয়াতটিকে মানুষ বাছাইয়ের তালিকা বানিয়ে ফেলা খুব সহজ। সেভাবে পড়লে আয়াত যে দোষের কথা বলে, পাঠক নিজেই সেই দোষ করে বসেন। অমুক লোকই ৬৮:১১-এর চোগলখোর, এ কথা লোকের কাছে বলে বেড়ানো মানে একজন মানুষ সম্পর্কে কথা অন্যদের কাছে বয়ে নেওয়া। তার অনুপস্থিতিতে তার ইজ্জতে খোঁচা দেওয়াও। উপরে যে ব্যাখ্যাগুলো এসেছে, সেগুলো একটা অভ্যাসের বর্ণনা। এ লেখা সেগুলো ব্যবহার করে পাঠকের সামনে আয়না ধরতে, অন্য কারও উপর পরীক্ষা চালাতে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Talk Stops",
          "bn": "কথা যেখানে থেমে যায়"
        },
        "p": [
          {
            "en": "Read inward, the two words raise two questions. The first is about the hand, the eye and the tongue: whether jabbing at people, spoken or unspoken, to their faces or behind their backs, has become a habit. The commentators' disagreement over hammaz turns out to be useful here, because between them the readings leave hardly any form of the jab uncovered: backbiting, the blow of the hand, the signal in a gathering, the fault named to a face, the fault named in absence.",
            "bn": "নিজের দিকে ফিরিয়ে পড়লে শব্দ দুটি দুটি প্রশ্ন তোলে। প্রথমটা হাত, চোখ আর জিহ্বা নিয়ে: মানুষকে খোঁচা দেওয়া, মুখে বা বিনা কথায়, সামনে বা আড়ালে, আমার অভ্যাস হয়ে গেছে কি না। হাম্মায নিয়ে তাফসীরকারদের মতভেদ এখানে কাজে আসে। সব ব্যাখ্যা মিলিয়ে খোঁচার প্রায় কোনো রূপই বাদ থাকে না। গীবত, হাতের আঘাত, মজলিসে ইশারা, মুখের উপর দোষ বলা, আড়ালে দোষ বলা, সবই এর মধ্যে এসে যায়।"
          },
          {
            "en": "The second question is about the errand. Namima, in as-Sa'di's definition, is talk carried with the intent of spoiling what is between people. So the question is not only what was said, but why it was carried and what it did on arrival. The answer the verse invites is simple: let the remark stop where it reached you. The two graves and Hudhayfah's report show how gravely the Prophet ﷺ weighed the walk between people that this verse names.",
            "bn": "দ্বিতীয় প্রশ্নটা কথা বয়ে নেওয়ার কাজ নিয়ে। সা'দীর সংজ্ঞায় নামীমা হলো মানুষের মধ্যকার সম্পর্ক নষ্ট করার উদ্দেশ্যে বয়ে নেওয়া কথা। তাই প্রশ্ন শুধু এটুকু নয় যে কী বলা হয়েছিল। প্রশ্ন হলো আমি কেন সেটা বয়ে নিলাম, আর পৌঁছে সেটা কী করল। আয়াতটি যে জবাবের দিকে ডাকে তা সহজ: কথাটা যেখানে আপনার কাছে এসে পৌঁছেছে, সেখানেই থামিয়ে দিন। দুই কবরের ঘটনা আর হুযাইফা (রাঃ)-এর বর্ণনা দেখায়, এ আয়াত মানুষের মাঝে যে হাঁটার কথা বলে, নবী ﷺ তাকে কত ভারী মনে করতেন।"
          },
          {
            "en": "The next verse, 68:12, turns to the hinderer of good, who in Ibn Kathir's (en) words withholds what he has of good, and 68:13 to the 'utull and the zanim. Those belong to their own pages. Here three words are enough: a jab, a walk, and the talk carried along it. The man in the portrait was not to be obeyed. The reader's task is smaller and harder: not to become, in any measure, one who walks between people with words that divide them.",
            "bn": "পরের আয়াত ৬৮:১২ কথা বলে ভালো কাজে বাধাদানকারীর, ইবন কাসীরের (ইংরেজি) ভাষায় যে নিজের কাছে থাকা কল্যাণ আটকে রাখে। ৬৮:১৩ বলে উতুল্ল আর যানীমের কথা। সেসব স্বভাবের আলোচনা তাদের নিজ নিজ পাতায়। এখানে তিনটি শব্দই যথেষ্ট: একটা খোঁচা, একটা হাঁটা, আর সে পথে বয়ে নেওয়া কথা। ছবির লোকটির কথা মানা নিষেধ ছিল। পাঠকের কাজ তার চেয়ে ছোট, তবে কঠিন: কোনো মাত্রাতেই এমন মানুষ না হওয়া, যে বিভেদের কথা নিয়ে মানুষের মাঝে হাঁটে।"
          }
        ]
      }
    ]
  },
  "68:13": {
    "sections": [
      {
        "h": {
          "en": "The Last Two Names",
          "bn": "তালিকার শেষ দুই নাম"
        },
        "p": [
          {
            "en": "'Utullin ba'da dhalika zanim: 'utull, and with all that, zanim. These four Arabic words close the chain of blame that began in 68:10 with the ready swearer and ran on through the backbiter, the carrier of talk, the hinderer of good, the transgressor and the sinner. The next verse, 68:14, turns from what the man is like to what he owns. Between these last two names, a short phrase fastens the second to everything before it.",
            "bn": "উতুল্লিন বা'দা যালিকা যানীম: উতুল্ল, আর এত কিছুর সঙ্গে যানীম। ৬৮:১০ আয়াতে কথায় কথায় কসম খাওয়া লোকটিকে দিয়ে যে দোষের সারি শুরু হয়েছিল, এই চারটি আরবি শব্দে তা শেষ হলো। মাঝে এসেছে পরনিন্দা, কথা লাগানো, ভালো কাজে বাধা দেওয়া, সীমা ছাড়ানো আর গুনাহে ডুবে থাকা। পরের আয়াত ৬৮:১৪ লোকটির স্বভাব ছেড়ে তার সম্পদের দিকে যায়। শেষ এই দুই নামের মাঝখানের ছোট কথাটি দ্বিতীয় নামকে আগের সবকিছুর সঙ্গে বেঁধে দেয়।"
          },
          {
            "en": "On zanim the commentators do not agree. Some hear a mark by which a man is known. Some hear a man attached to a people who are not his own. Others hear plain wrongdoing. Each reading is given below under its holders' names. A further question is what is being blamed, because one reading touches on birth, and a careless reader could turn it against people who have done nothing.",
            "bn": "যানীম শব্দে এসে তাফসীরকারেরা একমত নন। কেউ এতে শোনেন একটা চিহ্ন, যা দিয়ে লোকটিকে চেনা যায়। কেউ শোনেন এমন একজনের কথা, যে কোনো গোত্রের সঙ্গে জুড়ে আছে অথচ তাদের লোক নয়। আবার কেউ শোনেন সোজাসুজি অন্যায়ের কথা। এ আলোচনায় অর্থগুলো আলাদা রাখা হলো, কোনটি কার মত তা-ও বলা হলো। দোষটা আসলে কিসের, সে প্রশ্নও থাকছে। কারণ একটি অর্থ জন্মের প্রসঙ্গ ছুঁয়ে যায়, আর অসাবধান পাঠক সেটাকে নির্দোষ মানুষের বিরুদ্ধে অস্ত্র বানিয়ে ফেলতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hard in Temper and Will",
          "bn": "মেজাজে কঠোর, মনেও কঠোর"
        },
        "p": [
          {
            "en": "At-Tabari explains 'utull as the rough man who is hard in his disbelief, and says the Arabs call everything hard and strong 'utull. Al-Baghawi says the coarse and rough one. Al-Hasan moves from hardness to manners: foul and bad in character. Al-Farra', in al-Baghawi and al-Qurtubi, hears a man who disputes fiercely for what is false. Mujahid, in at-Tabari, says extreme in insolence.",
            "bn": "তাবারীর ব্যাখ্যায় উতুল্ল হলো রুক্ষ লোক, নিজের কুফরে যে কঠোর। তিনি জানান, শক্ত ও মজবুত যেকোনো কিছুকেই আরবরা উতুল্ল বলে। বাগাভী বলেন, কর্কশ ও রুক্ষ লোক। হাসান কঠোরতা থেকে চলে যান আচরণে: যার স্বভাব অশ্লীল ও মন্দ। বাগাভী ও কুরতুবীর উদ্ধৃতিতে ফাররা শোনেন এমন একজনের কথা, যে বাতিলের পক্ষে প্রচণ্ড ঝগড়া করে। তাবারীর বর্ণনায় মুজাহিদ বলেন, ঔদ্ধত্যে যে চরম।"
          },
          {
            "en": "A second group of glosses describes a body. Abu Razin, in at-Tabari, says the healthy man, and 'Ubayd ibn 'Umayr says the great eater and drinker, strong and hard. Ibn Kathir joins the two sides: coarse, harsh, sound of body, gathering and withholding. As this reflection reads it, health and appetite are no sins in themselves. What is ugly is strength turned to harshness, and plenty that is gathered and kept back.",
            "bn": "আরেক দল ব্যাখ্যা শরীরের কথা বলে। তাবারীর বর্ণনায় আবু রাযীন বলেন, সুস্থ লোক। উবাইদ ইবন উমাইর বলেন, যে প্রচুর খায় ও পান করে, শক্তিশালী ও কঠোর। ইবন কাসীর দুই দিককে মেলান: কর্কশ, রূঢ়, সুস্থ দেহের, যে জমায় আর আটকে রাখে। এ আলোচনা যেভাবে পড়ছে, তাতে স্বাস্থ্য বা খাওয়ার রুচি নিজে কোনো গুনাহ নয়। কুৎসিত হলো সেই শক্তি, যা রূঢ়তায় বদলে গেছে, আর সেই প্রাচুর্য, যা জমা হয় কিন্তু কারও কাছে পৌঁছায় না।"
          },
          {
            "en": "As-Sa'di comes closest to daily life: coarse, ill-tempered, hard, not yielding to the truth. The last phrase goes deepest. This is not firmness of conviction; it is a will that truth cannot lead. In 68:4 the surah told the Prophet ﷺ that he stands upon a great character. Setting the two verses side by side is this reflection's own step, but the portraits do face each other: one man is praised for his character, and another is not to be obeyed because of his.",
            "bn": "রোজকার জীবনের সবচেয়ে কাছে আসে সা'দীর কথা: কর্কশ, বদমেজাজি, কঠোর, সত্যের কাছে নত হয় না। শেষ কথাটাই সবচেয়ে গভীরে যায়। এ কঠোরতা বিশ্বাসের দৃঢ়তা নয়; এ এমন এক জেদ, যাকে সত্যও পথ দেখাতে পারে না। এর আগে ৬৮:৪ আয়াতে নবী ﷺ-কে বলা হয়েছে, তিনি মহান চরিত্রের উপর আছেন। দুটি আয়াত পাশাপাশি রাখা এ আলোচনার নিজের কাজ, তবু ছবি দুটি যেন মুখোমুখি দাঁড়িয়ে। একজনের প্রশংসা তাঁর চরিত্রের জন্য, আরেকজনের কথা মানতে নিষেধ তার চরিত্রের কারণেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verb for Dragging",
          "bn": "টেনে নেওয়ার এক ক্রিয়া"
        },
        "p": [
          {
            "en": "Where does the word come from? Al-Baghawi traces it to 'atl, pushing with violence. Al-Qurtubi records, as something said, that the 'utull drags people off to prison or punishment, from 'atl in the sense of dragging, and he cites 44:47: khudhuhu fa'tiluhu, seize him and drag him. At-Tabari explains the verb there as driving someone along by pushing and pulling. In that verse it is the sinner himself who is hauled towards the Fire.",
            "bn": "শব্দটা এল কোথা থেকে? বাগাভী একে নিয়ে যান আতল শব্দে, যার অর্থ তিনি করেন জোর করে ধাক্কা দেওয়া। কুরতুবী 'বলা হয়' কথাটি দিয়ে আরেকটি মত আনেন: উতুল্ল সেই লোক, যে মানুষকে টেনে নিয়ে যায় জেলে বা শাস্তিতে। এখানে আতল মানে টানা। প্রমাণ হিসেবে তিনি আনেন ৪৪:৪৭ আয়াত: খুযূহু ফা'তিলূহু, তাকে ধরো, তারপর টেনে নিয়ে যাও। সেখানে তাবারী ক্রিয়াটির অর্থ করেন ধাক্কা দিয়ে ও টেনে কাউকে হাঁকিয়ে নেওয়া। ওই আয়াতে আগুনের দিকে টেনে নেওয়া হচ্ছে খোদ গুনাহগারকেই।"
          },
          {
            "en": "Al-Qurtubi keeps some ordinary uses of the root as well. To pull a man violently is 'atl. A thick spear is called 'utull. And someone who says la an'atilu ma'aka means, I will not budge from my place with you. Taken together, and this is a reader's observation, the uses lean two ways: one who shoves others, and one who cannot be moved himself. Many of us have been both on a bad day.",
            "bn": "এ মূল থেকে আসা কিছু সাধারণ ব্যবহারও কুরতুবী ধরে রেখেছেন। কাউকে সজোরে টানা হলো আতল। মোটা বর্শাকেও উতুল্ল বলে। আর কেউ যদি বলে লা আনআতিলু মা'আকা, তার মানে: তোমার সঙ্গে আমি জায়গা ছেড়ে নড়ব না। সব মিলিয়ে দেখলে ব্যবহারগুলো দুই দিকে ঝোঁকে, আর এটি পাঠক হিসেবে আমাদের লক্ষ করা কথা: একজন অন্যদের ঠেলে, আরেকজনকে কিছুতেই নড়ানো যায় না। কোনো এক খারাপ দিনে আমরা অনেকেই হয়তো দুটোই ছিলাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Piled On, Not Later",
          "bn": "পরে নয়, তার সঙ্গে"
        },
        "p": [
          {
            "en": "Ba'da dhalika looks like a note about time: after that. At-Tabari says that in this place ba'da carries the sense of ma'a, with, so the phrase means that along with being 'utull he is zanim. Al-Baghawi says the same and reaches further back: with all that We have described him by. On this reading the last fault did not arrive after the others. It sits on top of them. The reflection on 79:30 shows how some used this very verse to explain another 'after' in the Qur'an.",
            "bn": "বা'দা যালিকা শুনলে মনে হয় সময়ের কথা: তার পরে। তাবারী বলেন, এ জায়গায় বা'দা এসেছে মা'আ অর্থে, মানে সঙ্গে। তাহলে কথাটা দাঁড়ায়, উতুল্ল হওয়ার সঙ্গে সঙ্গে সে যানীমও। বাগাভীও তা-ই বলেন, তবে আরও পেছন থেকে ধরেন: যা কিছু দিয়ে আমরা তার বর্ণনা দিয়েছি, সেসবের সঙ্গে। এভাবে পড়লে শেষ দোষটা অন্যগুলোর পরে আসেনি, চেপে বসেছে সেগুলোর উপরে। কুরআনের আরেক জায়গার 'পরে' বোঝাতে কেউ কেউ এ আয়াতকেই দলিল করেছেন, ৭৯:৩০ আয়াতের আলোচনায় তা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Known by What He Did",
          "bn": "কাজ দিয়েই যার পরিচয়"
        },
        "p": [
          {
            "en": "A zanama is a small piece of flesh that hangs at a sheep's throat; Ibn Kathir describes the zanma' as the sheep with two of them. Al-Bukhari (4917) records Ibn 'Abbas (RA) saying of this verse: a man of Quraysh who had a zanama like the zanama of a sheep (our translation). At-Tabari has him add, through 'Ikrimah, that the man was described and not recognised until the word zanim was said.",
            "bn": "যানামা হলো ভেড়ার গলায় ঝুলে থাকা ছোট মাংসের টুকরা। ইবন কাসীর জানান, যে ভেড়ার এমন দুটি থাকে, তাকে বলে যানমা। বুখারী (৪৯১৭) এ আয়াত নিয়ে ইবন আব্বাস (রাঃ)-এর কথা সংকলন করেছেন: কুরাইশের এক লোক, যার ছিল ভেড়ার যানামার মতো একটি যানামা (আমাদের অনুবাদ)। তাবারীর বর্ণনায় ইকরিমার সূত্রে তিনি আরও বলেন, লোকটির বর্ণনা এসেছিল, তবু যানীম শব্দটি বলার আগে তাকে চেনা যায়নি।"
          },
          {
            "en": "Was the mark flesh, or reputation? Ibn Kathir takes the report in al-Bukhari to mean fame: the man was as well known for evil as a sheep with a zanama is among its sisters. Sa'id ibn Jubayr says the zanim is known for evil as a sheep is known by its zanama, and 'Ikrimah says the same of meanness. Ibn Kathir concludes that the many views return to one sense, the person famous for evil. Yet in at-Tabari's report Ibn 'Abbas also says the man was known by a zanama on his neck. Both ways of hearing it remain.",
            "bn": "চিহ্নটা কি মাংসের, নাকি দুর্নামের? বুখারীর বর্ণনাটিকে ইবন কাসীর পরিচিতির অর্থে নেন: যানামাওয়ালা ভেড়া যেমন পালের মধ্যে চেনা, লোকটি মন্দের জন্য তেমনই চেনা ছিল। সাঈদ ইবন জুবাইর বলেন, যানীম হলো সে, যাকে মন্দ দিয়ে চেনা যায়, যেমন ভেড়াকে চেনা যায় তার যানামা দিয়ে। ইকরিমা একই কথা বলেন নীচতা নিয়ে। ইবন কাসীরের সিদ্ধান্ত, এত মত শেষে এক অর্থেই ফেরে: মন্দের জন্য যে বিখ্যাত। তবে তাবারীর ওই বর্ণনাতেই ইবন আব্বাস আরও বলেন, লোকটির গলায় একটি যানামা ছিল, তা দিয়েই তাকে চেনা যেত। শব্দটি দুভাবেই বোঝার সুযোগ থাকে।"
          },
          {
            "en": "Other glosses leave the sheep aside. At-Tabari relays from Ibn 'Abbas the word zalum, a great wrongdoer, and in another report the suspect man known for evil. From Abu Razin he has fajir, the wicked, and also a sign of disbelief. Shahr ibn Hawshab says the coarse, rough man who eats and drinks from what is unlawful. As-Sa'di turns the mark itself into morals: he has a zanama, meaning a sign in evil by which he is known. In each of these the word describes what a man does.",
            "bn": "অন্য ব্যাখ্যাগুলোতে ভেড়ার কথা নেই। তাবারী ইবন আব্বাস থেকে আনেন যালূম শব্দটি, মানে বড় জালিম। আরেক বর্ণনায় তাঁর কথা: সন্দেহভাজন লোক, মন্দ দিয়ে যাকে চেনা যায়। আবু রাযীন থেকে আনেন ফাজির, মানে পাপাচারী, আবার কুফরের আলামতও। শাহর ইবন হাওশাব বলেন, কর্কশ ও রুক্ষ লোক, যে হারাম থেকে খায় ও পান করে। সা'দী চিহ্নটাকেই নিয়ে আসেন চরিত্রে: তার একটি যানামা আছে, মানে মন্দের একটি আলামত, যা দিয়ে তাকে চেনা যায়। এর প্রতিটিতে শব্দটি বলে মানুষ কী করে, সে কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Attached to Another People",
          "bn": "অন্য গোত্রের সঙ্গে জোড়া"
        },
        "p": [
          {
            "en": "The other main reading is about belonging, and at-Tabari puts it first. In the speech of the Arabs, he says, the zanim is one attached to a people and not of them. He quotes a line by Hassan ibn Thabit in which a man hangs on a clan as a single cup hangs behind a rider. Sa'id ibn al-Musayyab says the same. Ibn 'Abbas and 'Ikrimah use the word da'i, a man called the son of someone who is not his father.",
            "bn": "আরেকটি প্রধান অর্থ আপন-পরের প্রশ্ন নিয়ে, আর তাবারী এটিকেই আগে রাখেন। তাঁর কথায়, আরবদের ভাষায় যানীম সেই লোক, যে কোনো গোত্রের সঙ্গে জুড়ে আছে অথচ তাদের কেউ নয়। তিনি হাসসান ইবন সাবিতের একটি চরণ আনেন, যেখানে একজন লোক এক গোত্রে ঝুলে আছে, যেমন আরোহীর পেছনে ঝোলে একলা একটি পেয়ালা। সাঈদ ইবনুল মুসাইয়াবও একই কথা বলেন। ইবন আব্বাস ও ইকরিমা বলেন দাঈ, মানে যাকে এমন কারও ছেলে বলে ডাকা হয়, যে তার পিতা নয়।"
          },
          {
            "en": "Al-Qurtubi also relays from Mujahid, Ibn al-Musayyab and 'Ikrimah that it means a child born outside marriage and joined to a people's lineage, and Ma'arif al-Qur'an says the man's descent was uncertain. In their setting these are remarks about one opponent in Quraysh. Nor is birth the only explanation. Ibn Ishaq, in al-Qurtubi, says the verse came down about al-Akhnas ibn Shariq, who was called zanim because he was an ally attached to Banu Zuhra. That is an alliance, not parentage.",
            "bn": "কুরতুবী মুজাহিদ, ইবনুল মুসাইয়াব ও ইকরিমা থেকে আরও আনেন যে এর অর্থ বিবাহের বাইরে জন্ম নেওয়া এমন সন্তান, যাকে এক গোত্রের বংশে জুড়ে নেওয়া হয়েছে। মাআরিফুল কুরআন বলে, লোকটির বংশপরিচয় নিশ্চিত ছিল না। নিজ প্রসঙ্গে এগুলো কুরাইশের একজন বিরোধীকে নিয়ে বলা কথা। এই অর্থের ভেতরেও জন্মই একমাত্র ব্যাখ্যা নয়। কুরতুবীর উদ্ধৃতিতে ইবন ইসহাক বলেন, আয়াতটি নাজিল হয় আখনাস ইবন শারীকের ব্যাপারে। তাকে যানীম বলা হয়েছে, কারণ সে ছিল বনু যুহরার সঙ্গে জুড়ে থাকা মিত্র। সেখানে শব্দটির পেছনে আছে মৈত্রী, কারও মা-বাবার কথা নয়।"
          },
          {
            "en": "The man's name stays open. Al-Qurtubi says most commentators hold that it came down about al-Walid ibn al-Mughira, and the Muyassar and Ma'arif al-Qur'an name him too. A report from Ibn 'Abbas in at-Tabari mentions al-Akhnas, under the words it is said, and adds that some of Banu Zuhra claimed it was al-Aswad ibn 'Abd Yaghuth, but it was not he. This reflection chooses none of them. The reflections on 68:10 and 68:11 say more.",
            "bn": "লোকটির নাম খোলাই থেকে যায়। কুরতুবী বলেন, বেশির ভাগ তাফসীরকারের মতে আয়াতটি নাজিল হয়েছে ওয়ালীদ ইবনুল মুগীরার ব্যাপারে। মুয়াসসার আর মাআরিফুল কুরআনও তার নাম নেয়। তাবারীতে ইবন আব্বাসের একটি বর্ণনায় 'বলা হয়' কথাটি দিয়ে আসে আখনাসের নাম। সেখানে আরও আছে, বনু যুহরার কিছু লোকের দাবি ছিল সে আসওয়াদ ইবন আবদ ইয়াগূস, কিন্তু আসলে সে নয়। এ আলোচনা কাউকে বেছে নেয় না। নামগুলোর কথা আরও খুলে বলা আছে ৬৮:১০ ও ৬৮:১১ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "No Blame in Being Born",
          "bn": "জন্মে কারও দোষ নেই"
        },
        "p": [
          {
            "en": "Does the verse then blame anyone for being born? The Qur'an's own rule stands in 6:164: no bearer of burdens bears the burden of another. At-Tabari explains there that a soul is guilty by its own sin, not by someone else's, and is punished for that alone. Ma'arif al-Qur'an, on the same verse, brings the child born outside marriage under this rule, and points to a report from 'A'isha (RA) through al-Hakim, which is only mentioned here. On the verse's own rule it can be said plainly: no child carries any blame for its birth.",
            "bn": "তাহলে আয়াতটি কি কাউকে জন্মের জন্য দোষ দেয়? কুরআনের নিজের নিয়ম আছে ৬:১৬৪ আয়াতে: কোনো ভারবাহী অন্যের ভার বইবে না। তাবারী সেখানে বোঝান, মানুষ দোষী হয় নিজের গুনাহে, অন্যের গুনাহে নয়, আর শাস্তিও পায় কেবল সেটুকুর জন্য। একই আয়াতে মাআরিফুল কুরআন বিবাহের বাইরে জন্ম নেওয়া সন্তানকে এই নিয়মের আওতায় আনে। সঙ্গে হাকিমের সূত্রে আয়েশা (রাঃ)-এর একটি বর্ণনার দিকে ইঙ্গিত করে, যা এখানে শুধু উল্লেখ করা হলো। আয়াতের নিজের নিয়ম ধরেই সোজা কথায় বলা যায়: কোনো শিশু তার জন্মের জন্য এতটুকু দোষও বহন করে না।"
          },
          {
            "en": "The Qur'an also says what to call a person whose father is not known. In 33:5 the answer is: your brothers in religion and your mawali, a word al-Baghawi also relays as allies in religion. Al-Qurtubi says there that this concerns the da'i, the very word the commentators use for zanim here, and that whoever's descent is unknown is a mawla and a brother in religion. The reflection on 33:5 tells how a Companion found his own place in those words. A lost lineage is met there with a family, and not with an insult.",
            "bn": "যার পিতা জানা নেই, তাকে কী বলে ডাকতে হবে, কুরআন তা-ও বলে দিয়েছে। ৩৩:৫ আয়াতের উত্তর: তোমাদের দ্বীনি ভাই ও তোমাদের মাওয়ালী। বাগাভী মাওয়ালীর একটি অর্থ এনেছেন দ্বীনের বন্ধু। সে আয়াতে কুরতুবী বোঝান, কথাটা দাঈ-কে নিয়ে। এখানে যানীমের ব্যাখ্যায় তাফসীরকারেরা ঠিক এই শব্দটিই ব্যবহার করেন। তিনি বলেন, যার বংশ জানা নেই, সে মাওলা ও দ্বীনি ভাই। এক সাহাবী কীভাবে ওই কথাগুলোর মধ্যে নিজের জায়গা খুঁজে পেয়েছিলেন, তা আছে ৩৩:৫ আয়াতের আলোচনায়। বংশপরিচয় হারানো মানুষ সেখানে অপমান পায় না, পায় একটি পরিবার।"
          },
          {
            "en": "As-Sa'di shows how even the lineage gloss can end in conduct. He gives the word da'i, then turns to the man's morals, which he calls the ugliest of morals, and to the sign in evil by which he is known. Summing up the passage, he says Allah forbade obeying every lying swearer, base of soul and bad in character, above all in self-admiration, arrogance towards the truth and people, and contempt for others. That summary names contempt, not birth. Whoever sneers at someone's parentage with this verse has taken up a fault it condemns.",
            "bn": "বংশের ব্যাখ্যাও যে শেষে আচরণে গিয়ে দাঁড়াতে পারে, সা'দী তা দেখান। তিনি দাঈ শব্দটি আনেন, তারপর যান লোকটির চরিত্রে, যাকে তিনি বলেন সবচেয়ে কুৎসিত চরিত্র, আর মন্দের সেই আলামতে, যা দিয়ে তাকে চেনা যায়। পুরো অংশের সারকথায় তিনি বলেন, আল্লাহ নিষেধ করেছেন প্রত্যেক মিথ্যুক কসমখোরের কথা মানতে, যার মন নীচ আর চরিত্র মন্দ। বিশেষ করে যেখানে আছে আত্মমুগ্ধতা, সত্য ও মানুষের সামনে অহংকার, আর অন্যকে তুচ্ছ করা। সে সারকথায় জন্মের কথা নেই, তুচ্ছ করার কথা আছে। এ আয়াত দিয়ে যে কারও জন্মপরিচয় নিয়ে বিদ্রূপ করে, সে আয়াতের নিন্দিত একটি দোষই তুলে নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Those People Look Down Upon",
          "bn": "লোকে যাদের ছোট চোখে দেখে"
        },
        "p": [
          {
            "en": "Al-Qurtubi, al-Baghawi and Ibn Kathir all place one hadith here, and it is in both Sahihs. Al-Bukhari (4918) records that Haritha ibn Wahb al-Khuza'i (RA) heard the Prophet ﷺ saying: \"May I tell you of the people of Paradise? Every weak and poor obscure person whom the people look down upon but his oath is fulfilled by Allah when he takes an oath to do something. And may I inform you of the people of the Hell-Fire? They are all those violent, arrogant and stubborn people.\"",
            "bn": "কুরতুবী, বাগাভী ও ইবন কাসীর তিনজনই এখানে একটি হাদীস আনেন, যা দুই সহীহ গ্রন্থেই আছে। বুখারীর (৪৯১৮) বর্ণনায় হারিসা ইবন ওয়াহব আল-খুযাঈ (রাঃ) নবী ﷺ-কে বলতে শুনেছেন: \"আমি কি তোমাদের জান্নাতবাসীদের কথা বলব না? প্রত্যেক দুর্বল মানুষ, লোকে যাকে দুর্বল মনে করে, অথচ সে আল্লাহর নামে কসম করলে আল্লাহ তা পূর্ণ করে দেন। আমি কি তোমাদের জাহান্নামবাসীদের কথা বলব না? প্রত্যেক রূঢ়, দাম্ভিক, অহংকারী লোক\" (আমাদের অনুবাদ)।"
          },
          {
            "en": "In Arabic the last group is every 'utull, jawwaz, mustakbir, and it opens with our verse's first word. In Sahih Muslim (2853) one narration has the other word: jawwaz, zanim, mutakabbir, and al-Qurtubi notes it. The published English there has 'mean' for zanim, not a word about birth. Both words are kept in the company of pride. The first half turns the scale over. The man of 68:10 swears constantly to be believed; here someone whom people look down upon swears, and Allah fulfils the oath. That pairing is this reflection's own.",
            "bn": "আরবিতে শেষ দলটির পরিচয়: প্রত্যেক উতুল্ল, জাওয়ায, মুস্তাকবির। অর্থাৎ শুরুতেই আছে আমাদের আয়াতের প্রথম শব্দটি। সহীহ মুসলিমের (২৮৫৩) এক বর্ণনায় আছে অন্য শব্দটিও: জাওয়ায, যানীম, মুতাকাব্বির। কুরতুবীও তা উল্লেখ করেছেন। সেখানে প্রকাশিত ইংরেজি অনুবাদে যানীমের জায়গায় আছে 'mean', মানে নীচ স্বভাবের; জন্মের কোনো কথা নয়। দুটি শব্দই বসেছে অহংকারের পাশে। হাদীসের প্রথম অর্ধেক পাল্লাটাই উল্টে দেয়। ৬৮:১০ আয়াতের লোকটি বিশ্বাস আদায় করতে অনবরত কসম খায়। এখানে কসম করে এমন একজন, লোকে যাকে ছোট চোখে দেখে, আর আল্লাহ সে কসম পূর্ণ করেন। এই মিলিয়ে দেখাটা এ আলোচনার নিজের।"
          },
          {
            "en": "There are further reports, relayed by at-Tabari, al-Qurtubi and Ibn Kathir, in which the Prophet ﷺ himself speaks about the 'utull and the zanim. They come through Ahmad and other routes, and their wording was not confirmed in a hadith collection for this reflection. They are only mentioned, and nothing above rests on them. The narration in the two Sahihs is enough to show where the first word points: harshness joined to pride.",
            "bn": "তাবারী, কুরতুবী ও ইবন কাসীর আরও কিছু বর্ণনা আনেন, যেখানে নবী ﷺ নিজেই উতুল্ল ও যানীম নিয়ে কথা বলেছেন। সেগুলো এসেছে আহমাদ ও অন্যান্য সূত্রে। এ আলোচনার জন্য কোনো হাদীসগ্রন্থে সেগুলোর ভাষ্য যাচাই করা যায়নি। তাই বিষয়বস্তু না বলে শুধু উল্লেখ করা হলো, উপরের কোনো কথাও সেগুলোর উপর দাঁড়িয়ে নেই। প্রথম শব্দটির মুখ কোন দিকে, তা বোঝাতে দুই সহীহ গ্রন্থের বর্ণনাটিই যথেষ্ট: অহংকারের সঙ্গে মেশা রূঢ়তার দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Mark I Am Making",
          "bn": "নিজের হাতে গড়া চিহ্ন"
        },
        "p": [
          {
            "en": "The verse describes a man, or a kind of man, who opposed the Prophet ﷺ and was not to be obeyed. It licenses nothing against any living person or community: no nickname, no prying into anyone's father, no harshness towards a child, an adopted person or a family. The Muyassar ends its comment on 68:10 to 68:15 by warning the Muslim against going along with whoever has these blameworthy traits. The warning is about traits, and it speaks to the reader.",
            "bn": "আয়াতটি বর্ণনা দেয় এমন একজন লোকের, বা এমন এক ধরনের লোকের, যে নবী ﷺ-এর বিরোধিতা করেছিল এবং যার কথা মানা নিষেধ ছিল। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। কাউকে বিদ্রূপের নাম দেওয়া নয়, কারও পিতৃপরিচয় নিয়ে খোঁড়াখুঁড়ি নয়, কোনো শিশু, পালিত সন্তান বা পরিবারের সঙ্গে রূঢ়তাও নয়। মুয়াসসার ৬৮:১০ থেকে ৬৮:১৫ আয়াতের ব্যাখ্যা শেষ করে মুসলিমকে সতর্ক করে, যেন সে এমন নিন্দনীয় স্বভাবের লোকের সঙ্গে তাল না মেলায়। সতর্কতাটা স্বভাব নিয়ে, আর তা বলা হচ্ছে পাঠককেই।"
          },
          {
            "en": "So each word can become a question. 'Utull, in as-Sa'di's sense, asks what happens in me when the truth comes from someone I think little of: do I yield, or set harder? Zanim, in Sa'id ibn Jubayr's sense, asks what I have done so often that people know me by it. A sheep does not choose what hangs at its throat. A person's mark is different. It is made by repetition, in small acts, and while there is time another can be begun.",
            "bn": "তাহলে দুটি শব্দই প্রশ্ন হয়ে উঠতে পারে। সা'দীর অর্থে উতুল্ল জিজ্ঞেস করে: যাকে তেমন গুরুত্ব দিই না, তার মুখ থেকে সত্য এলে আমার ভেতরে কী ঘটে? আমি কি মেনে নিই, নাকি আরও শক্ত হয়ে যাই? সাঈদ ইবন জুবাইরের অর্থে যানীম জিজ্ঞেস করে: কোন কাজটা এত বেশি করেছি যে লোকে আমাকে সেটা দিয়েই চেনে? গলায় কী ঝুলবে, ভেড়া তা বেছে নেয় না। মানুষের চিহ্ন আলাদা। ছোট ছোট কাজ বারবার করতে করতে তা তৈরি হয়, আর সময় থাকতে নতুন একটা চিহ্ন শুরু করা যায়।"
          }
        ]
      }
    ]
  },
  "68:14": {
    "sections": [
      {
        "h": {
          "en": "Where the List Turns",
          "bn": "তালিকা যেখানে মোড় নেয়"
        },
        "p": [
          {
            "en": "An kana dha malin wa banin: that he was a possessor of wealth and sons. Five words, and not one of them names a fault. The verses before it pile up blame without a pause. 68:10 forbids obeying every hallaf mahin, a habitual swearer held in contempt, and 68:11 to 68:13 add the backbiter, the carrier of talk, the hinderer of good, the transgressor, the sinner, the 'utull and the zanim. Then the list stops naming vices and names two possessions. What are those possessions doing at the end of such a list?",
            "bn": "আন কানা যা মালিন ওয়া বানীন: যে সে ছিল সম্পদ আর পুত্রসন্তানের মালিক। পাঁচটি শব্দ, অথচ এর একটিও কোনো দোষের নাম নয়। আগের আয়াতগুলো একটানা দোষের পর দোষ গুনে গেছে। ৬৮:১০ নিষেধ করে প্রত্যেক হাল্লাফ মাহীনের কথা মানতে, যে কথায় কথায় কসম খায় আর মানুষের চোখে হীন। ৬৮:১১ থেকে ৬৮:১৩ তাতে যোগ করে গীবতকারী, চোগলখোর, ভালো কাজে বাধাদানকারী, সীমালঙ্ঘনকারী, পাপিষ্ঠ, উতুল্ল আর যানীম। তারপর তালিকা হঠাৎ দোষ ছেড়ে দুটি সম্পদের নাম নেয়। এমন তালিকার শেষে এই দুটি জিনিস কী করছে?"
          },
          {
            "en": "Dha means possessor, and banin is the plural of ibn, a son. The Muyassar, paraphrasing 68:10 to 68:15 as one passage, renders the phrase sahib mal wa banin, a holder of wealth and sons. Everything turns on the first small word, an. Is the phrase a plain statement that gives a cause, or the opening of a question? The readers of the Qur'an, as the commentators report them, recited it both ways, and the two recitations open different meanings. The next verse, 68:15, carries the sentence on: when Our verses are recited to him, he says, legends of the ancients.",
            "bn": "যা মানে মালিক বা অধিকারী, আর বানীন হলো ইবন, অর্থাৎ ছেলের বহুবচন। মুয়াসসার ৬৮:১০ থেকে ৬৮:১৫ পর্যন্ত এক টানে ব্যাখ্যা করে, আর কথাটিকে বলে সাহিবু মালিন ওয়া বানীন, সম্পদ আর পুত্রসন্তানের অধিকারী। সব কিছু ঝুলে আছে প্রথম ছোট্ট শব্দটির উপর, আন। এটা কি সোজা সংবাদ, যা একটা কারণ জানায়? নাকি একটা প্রশ্নের শুরু? তাফসীরকারেরা জানান, কুরআনের কারীরা দুইভাবেই পড়েছেন, আর দুই পাঠ দুই রকম অর্থের দরজা খোলে। পরের আয়াত ৬৮:১৫ বাক্যটিকে সামনে টেনে নেয়: তার কাছে যখন আমার আয়াত পড়া হয়, সে বলে, এ তো আগের লোকদের কিসসা।"
          }
        ]
      },
      {
        "h": {
          "en": "One Hamza or Two",
          "bn": "এক হামযা, না দুই"
        },
        "p": [
          {
            "en": "At-Tabari opens his comment by saying that the readers differed over an kana. Abu Ja'far al-Madani and Hamza read it a-an kana, with two hamzas, as a question. After them the rest of the readers of Medina, Kufa and Basra read an kana with a single hamza, as khabar, a statement, with no question in it. At-Tabari does not leave the question reading with a single meaning. He says it can be turned in two directions, and he calls one of them the more evident of its two aspects.",
            "bn": "তাবারী শুরুতেই বলেন, আন কানা পড়া নিয়ে কারীদের মধ্যে মতভেদ হয়েছে। আবু জা'ফর আল-মাদানী ও হামযা পড়েছেন আ-আন কানা, দুই হামযা দিয়ে, প্রশ্ন হিসেবে। এরপর মদীনা, কুফা ও বসরার বাকি কারীরা পড়েছেন আন কানা, এক হামযা দিয়ে, খবর বা সংবাদ হিসেবে, তাতে কোনো প্রশ্ন নেই। প্রশ্নবোধক পাঠটিকে তাবারী একটিমাত্র অর্থে বেঁধে রাখেন না। তিনি বলেন, এটি দুই দিকে যেতে পারে, আর তার একটিকে বলেন দুই দিকের মধ্যে বেশি স্পষ্ট।"
          },
          {
            "en": "Al-Qurtubi gives a longer list and divides the question reading in two. Abu Ja'far, Ibn Amir, Abu Haywa, al-Mughira and al-A'raj read aan kana, with one hamza drawn long, as a question. Al-Mufaddal, Abu Bakr and Hamza read it with two hamzas, both fully pronounced. The rest read a single hamza, as a statement. Whoever reads either form of the question, he says, reads tawbikh, a reproach. Such a reader, he adds, does well to pause on zanim, the last word of 68:13, and begin afresh with an kana as a question.",
            "bn": "কুরতুবীর তালিকা আরও লম্বা, আর তিনি প্রশ্নবোধক পাঠকে দুই ভাগে ভাগ করেন। আবু জা'ফর, ইবন আমির, আবু হাইওয়া, মুগীরা ও আ'রাজ পড়েছেন আ-ন কানা, একটি হামযা টেনে লম্বা করে, প্রশ্ন হিসেবে। মুফাদ্দাল, আবু বকর ও হামযা পড়েছেন দুটি হামযাই পুরোপুরি উচ্চারণ করে। বাকিরা পড়েছেন এক হামযা দিয়ে, সংবাদ হিসেবে। কুরতুবী বলেন, দুই রকম প্রশ্নবোধক পাঠের যে কোনোটি যে পড়ে, সে আসলে তিরস্কারের কথা পড়ে, যাকে বলে তাওবীখ। তিনি আরও বলেন, এমন পাঠকের পক্ষে ৬৮:১৩-এর শেষ শব্দ যানীমে থেমে আন কানা থেকে প্রশ্ন হিসেবে নতুন করে শুরু করা ভালো।"
          },
          {
            "en": "Al-Baghawi's list differs again. He names Abu Ja'far, Ibn Amir, Hamza, Abu Bakr and Ya'qub for the question. Hamza and Abu Bakr, he says, take the two hamzas without lengthening, while Abu Ja'far, Ibn Amir and Ya'qub lengthen the first and soften the second. The others read without a question, as a statement. The three lists do not match name for name. At-Tabari gives two readers for the question, al-Qurtubi places Abu Ja'far and Hamza in different forms of it, and al-Baghawi adds Ya'qub. Each list is reported here as its author gives it.",
            "bn": "বাগাভীর তালিকা আবার আলাদা। প্রশ্নবোধক পাঠের জন্য তিনি নাম নেন আবু জা'ফর, ইবন আমির, হামযা, আবু বকর ও ইয়াকুবের। তাঁর বর্ণনায় হামযা ও আবু বকর দুই হামযা পড়েন টানা ছাড়া। আবু জা'ফর, ইবন আমির ও ইয়াকুব প্রথমটি টেনে লম্বা করেন, আর দ্বিতীয়টি নরম করে পড়েন। বাকিরা পড়েছেন প্রশ্ন ছাড়া, সংবাদ হিসেবে। তিনটি তালিকা নামে নামে মেলে না। তাবারী প্রশ্নবোধক পাঠে দুজন কারীর নাম দেন। কুরতুবী আবু জা'ফর ও হামযাকে রাখেন প্রশ্নের দুই ভিন্ন রূপে। বাগাভী যোগ করেন ইয়াকুবকে। প্রত্যেক তালিকা এখানে এসেছে তার লেখক যেভাবে দিয়েছেন, সেভাবেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Rich, and So Obeyed?",
          "bn": "ধনী বলেই কি মানতে হবে?"
        },
        "p": [
          {
            "en": "On the question reading, at-Tabari offers two senses. In the first, the reproach falls on the hallaf mahin himself: is it because he has wealth and sons that, when Our verses are recited to him, he says, legends of the ancients? This, he says, is the more evident of the two. In the second, the reproach falls on whoever obeyed him: is it because he has wealth and sons that you obey him? The same Arabic words, voiced as a question, can be aimed at the man himself, or at the people who follow him.",
            "bn": "প্রশ্নবোধক পাঠে তাবারী দুটি অর্থ দেন। প্রথম অর্থে তিরস্কার পড়ে সেই হাল্লাফ মাহীনের উপরেই: সম্পদ আর পুত্রসন্তান আছে বলেই কি আমার আয়াত তার কাছে পড়া হলে সে বলে, এ তো আগের লোকদের কিসসা? তাবারীর মতে দুটির মধ্যে এটিই বেশি স্পষ্ট। দ্বিতীয় অর্থে তিরস্কার পড়ে তাদের উপর, যারা তার কথা মেনেছিল: সম্পদ আর পুত্রসন্তান আছে বলেই কি তুমি তার কথা মানো? একই আরবী শব্দ প্রশ্নের সুরে উচ্চারিত হলে তা তাক করা যায় লোকটির দিকে, আবার তার অনুসারীদের দিকেও।"
          },
          {
            "en": "Al-Qurtubi lays out three ways to complete the question, since the verb it hangs on is not spoken. Is it because he has wealth and sons that you obey him? Or: is it because he has wealth and sons that he says, when Our verses are recited to him, legends of the ancients? Or: is it because he has wealth and sons that he disbelieves and is arrogant? The missing verb, he explains, is shown by the speech before it, so it is as good as stated. Al-Baghawi gives the question bare, is it because he has wealth and sons, and adds nothing after it.",
            "bn": "প্রশ্নটি যে ক্রিয়ার উপর দাঁড়িয়ে, তা উচ্চারিত নয়। তাই কুরতুবী প্রশ্নটি পূর্ণ করার তিনটি পথ দেখান। সম্পদ আর পুত্রসন্তান আছে বলেই কি তুমি তার কথা মানো? অথবা, সে কারণেই কি আমার আয়াত পড়া হলে সে বলে, আগের লোকদের কিসসা? অথবা, সে কারণেই কি সে কুফরী করে আর অহংকার দেখায়? কুরতুবী বুঝিয়ে বলেন, আগের কথাগুলোই অনুচ্চারিত ক্রিয়াটিকে দেখিয়ে দেয়, ফলে সেটি যেন বলাই হয়ে গেছে। বাগাভী প্রশ্নটি দেন খালি রূপে, সম্পদ আর পুত্রসন্তান আছে বলেই কি, এরপর আর কিছু যোগ করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Cause Stated Outright",
          "bn": "সরাসরি বলা কারণ"
        },
        "p": [
          {
            "en": "The remaining readers, in all three lists given here, recited the verse as a statement. At-Tabari explains what it then means by joining it to the prohibition at the head of the passage: and do not obey every hallaf mahin, an kana dha malin wa banin. It is, he says, as though He forbade obeying the man on account of his being a possessor of wealth and sons. On this reading the wealth is the reason someone might be drawn to obey him, and the verse shuts that door.",
            "bn": "এখানে দেওয়া তিনটি তালিকাতেই বাকি কারীরা আয়াতটি পড়েছেন সংবাদ হিসেবে। তখন এর অর্থ কী দাঁড়ায়, তাবারী তা বোঝান অংশটির শুরুর নিষেধের সঙ্গে জুড়ে দিয়ে: প্রত্যেক হাল্লাফ মাহীনের কথা মেনো না, আন কানা যা মালিন ওয়া বানীন। তিনি বলেন, যেন আল্লাহ নিষেধ করছেন সম্পদ আর পুত্রসন্তানের মালিক বলে তার কথা মানতে। এ পাঠে সম্পদই সেই কারণ, যার টানে কেউ তার কথা মানতে চাইতে পারে। আয়াতটি সেই দরজা বন্ধ করে দেয়।"
          },
          {
            "en": "Al-Qurtubi parses the statement reading differently. An kana, he says, is a maf'ul min ajlih, a phrase giving the reason for an action, and the action it explains is a verb left unspoken. His supplied wording is: he disbelieves because he has wealth and sons. Here the wealth explains the man's own disbelief, not anyone's obedience to him. The two commentators read the same statement and attach it to different verbs, one spoken at the start of the passage and one supplied from its sense.",
            "bn": "সংবাদমূলক পাঠের বিশ্লেষণ কুরতুবী করেন অন্যভাবে। তাঁর মতে আন কানা হলো মাফউল মিন আজলিহ, অর্থাৎ এমন অংশ যা কোনো কাজের কারণ জানায়। আর যে কাজের কারণ জানায়, সেটি একটি অনুচ্চারিত ক্রিয়া। তিনি বাক্যটি পূর্ণ করেন এভাবে: সম্পদ আর পুত্রসন্তান আছে বলে সে কুফরী করে। এখানে সম্পদ ব্যাখ্যা করে লোকটির নিজের কুফরীকে, অন্য কারও আনুগত্যকে নয়। দুই তাফসীরকার একই সংবাদ পড়েন, কিন্তু জোড়েন দুই ভিন্ন ক্রিয়ার সঙ্গে। একটি অংশের শুরুতে উচ্চারিত, অন্যটি অর্থ থেকে বুঝে নেওয়া।"
          },
          {
            "en": "The Muyassar and as-Sa'di both read the phrase as the cause of his conduct. The Muyassar: because he was a holder of wealth and sons he transgressed and was arrogant towards the truth, and when anyone recited the verses of the Qur'an to him he denied them and called them the falsehoods and fables of the ancients. As-Sa'di: because of his abundant wealth and children he transgressed, was arrogant towards the truth, pushed it away when it came to him, and counted it among the legends of the ancients, which may be true or false. This page records the readings and does not choose among them.",
            "bn": "মুয়াসসার ও সা'দী দুজনেই কথাটিকে পড়েন লোকটির আচরণের কারণ হিসেবে। মুয়াসসার বলে, সম্পদ আর পুত্রসন্তানের মালিক ছিল বলে সে সীমা ছাড়িয়েছিল, সত্যের সামনে অহংকার করেছিল। কেউ তাকে কুরআনের আয়াত পড়ে শোনালে সে মিথ্যা বলে উড়িয়ে দিত, বলত এসব আগের লোকদের বাজে কথা আর কল্পকাহিনি। সা'দী বলেন, প্রচুর সম্পদ আর সন্তানের কারণে সে সীমা ছাড়িয়েছিল, সত্যের সামনে অহংকার করেছিল। সত্য যখন তার কাছে এল, সে তা ঠেলে সরিয়ে দিল, আর তাকে গণ্য করল আগের লোকদের কিসসার মধ্যে, যা সত্যও হতে পারে, মিথ্যাও। এ লেখা পাঠগুলো তুলে ধরে, তাদের মধ্যে কোনোটি বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Gifts Answered With Denial",
          "bn": "নিয়ামতের জবাবে অস্বীকার"
        },
        "p": [
          {
            "en": "Ibn Kathir (ar) gives the verse a single sentence: this is muqabala, his meeting, of what Allah bestowed on him of wealth and sons. The word suggests a return, what is given back for what was received. Ibn Kathir (en) spells it out: this is how he responds to the favours Allah has bestowed on him of wealth and children, by disbelieving in Allah's Ayat and turning away from them, claiming they are a lie taken from the tales of the ancients. In this reading the wealth and sons are favours. The fault lies in the reply.",
            "bn": "ইবন কাসীর (আরবী) আয়াতটির ব্যাখ্যা দেন এক বাক্যে: আল্লাহ তাকে যে সম্পদ আর পুত্রসন্তান দিয়েছিলেন, এ হলো তার মুকাবালা, অর্থাৎ সেই দানের সামনে তার দাঁড়ানোর ধরন। শব্দটিতে আছে প্রতিদানের ভাব, যা পাওয়া গেল তার বদলে কী ফেরত দেওয়া হলো। ইবন কাসীর (ইংরেজি) কথাটা খুলে বলেন: আল্লাহ তাকে সম্পদ আর সন্তানের যে নিয়ামত দিয়েছিলেন, তার জবাব সে দিল এভাবে। আল্লাহর আয়াতে সে কুফরী করল, মুখ ফিরিয়ে নিল, আর দাবি করল সেগুলো আগের লোকদের কিসসা থেকে নেওয়া মিথ্যা। এ ব্যাখ্যায় সম্পদ আর সন্তান নিয়ামত। দোষ জবাবটায়।"
          },
          {
            "en": "Ibn Kathir then calls the verse similar to a passage in another surah and quotes 74:11 to 74:30. Its opening runs: leave Me with the one I created alone, and for whom I made wealth extended, and sons present, and smoothed things for him; then he hopes that I should add more. No: he has been stubborn towards Our signs. The Arabic of 74:12 and 74:13, checked here, repeats the pairing of 68:14, malan and banin. Ibn Kathir (en), in the text consulted, does not name the man of either passage. He sets the two side by side as one answer given to the same two gifts.",
            "bn": "এরপর ইবন কাসীর আয়াতটিকে অন্য এক সূরার একটি অংশের সঙ্গে তুলনীয় বলেন, আর ৭৪:১১ থেকে ৭৪:৩০ উদ্ধৃত করেন। তার শুরুটা এমন: আমাকে ছেড়ে দাও তার সঙ্গে, যাকে আমি সৃষ্টি করেছি একা। তাকে দিয়েছি বিপুল সম্পদ, আর চোখের সামনে থাকা ছেলেরা। তার জন্য সব কিছু সহজ করে দিয়েছি। তবু সে আশা করে আমি আরও বাড়িয়ে দেব। কখনো না, সে আমার আয়াতের বিরুদ্ধে জেদ ধরে আছে। ৭৪:১২ ও ৭৪:১৩-এর আরবী এখানে মিলিয়ে দেখা হয়েছে। তাতে ৬৮:১৪-এর জোড়াটিই ফিরে আসে, মালান আর বানীন। সংগৃহীত লেখায় ইবন কাসীর (ইংরেজি) কোনো অংশের লোকটির নাম নেন না। তিনি দুটিকে পাশাপাশি রাখেন একই দুই দানের একই জবাব হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Man, a General Rule",
          "bn": "এক ব্যক্তি, সবার জন্য নিয়ম"
        },
        "p": [
          {
            "en": "The page on 68:11 sets out the names the sources give for the man in this portrait. On 68:14 two of the texts consulted here return to the question. The Muyassar again says the verses came down concerning some of the idolaters, such as al-Walid ibn al-Mughira. As-Sa'di, quoting 68:14 and 68:15 as his evidence, says they came down concerning some of the idolaters, such as al-Walid ibn al-Mughira or someone else. That small hedge, or someone else, is his own. This page keeps it.",
            "bn": "এ ছবির লোকটির ব্যাপারে উৎসগুলো যে নাম দেয়, ৬৮:১১-এর পাতায় তা আলোচিত হয়েছে। ৬৮:১৪-এ সংগৃহীত দুটি লেখা আবার প্রসঙ্গটিতে ফেরে। মুয়াসসার আবারও বলে, আয়াতগুলো নাজিল হয়েছিল কয়েকজন মুশরিকের ব্যাপারে, যেমন ওয়ালীদ ইবনুল মুগীরা। সা'দী ৬৮:১৪ ও ৬৮:১৫ প্রমাণ হিসেবে উদ্ধৃত করে বলেন, এগুলো নাজিল হয়েছিল কয়েকজন মুশরিকের ব্যাপারে, যেমন ওয়ালীদ ইবনুল মুগীরা বা অন্য কেউ। ওই ছোট্ট সংশয়টুকু, বা অন্য কেউ, তাঁর নিজের কথা। এ লেখাও সেটুকু রেখে দেয়।"
          },
          {
            "en": "As-Sa'di then states the principle that governs his reading. Although the verses came down concerning a particular man, he says, they are general to everyone who carries this description, because the Qur'an came down to guide all of creation, the first of this community and its last. Sometimes a verse comes down over a cause or a person so that the general rule becomes clear through it, and the particular cases that fall under that rule can be recognised. The rule he draws out concerns a trait. It is not a verdict on a household, a lineage or a people.",
            "bn": "এরপর সা'দী সেই নীতিটি বলেন, যার আলোয় তিনি আয়াতগুলো পড়েন। তিনি বলেন, আয়াতগুলো একজন নির্দিষ্ট লোকের ব্যাপারে নাজিল হলেও এই বর্ণনা যার সঙ্গেই মেলে, তার জন্যই এগুলো প্রযোজ্য। কারণ কুরআন নাজিল হয়েছে সমগ্র সৃষ্টির হিদায়াতের জন্য, এ উম্মতের প্রথম জন থেকে শেষ জন পর্যন্ত। কখনো কোনো আয়াত নাজিল হয় একটি ঘটনা বা একজন মানুষকে কেন্দ্র করে, যাতে তার মাধ্যমে সাধারণ নিয়মটি পরিষ্কার হয়। তখন সেই নিয়মের আওতায় পড়া খুঁটিনাটি ঘটনাগুলোও চেনা যায়। তিনি যে নিয়ম বের করেন, তা একটি স্বভাব নিয়ে। কোনো পরিবার, বংশ বা জাতির বিরুদ্ধে রায় নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Plenty Is Not the Accusation",
          "bn": "প্রাচুর্য নিজে অভিযোগ নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks only of what it names: a man who swore much, carried talk, hindered good, and met the recitation of the Qur'an with contempt. It licenses nothing against any living person or community. Nobody may use it to label a neighbour, a rival, a family that is wealthy or large as the man of 68:14. Used that way, the verse would turn the reader into the very tongue that 68:11 condemns, jabbing at people's honour on the strength of a verse about someone else.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। পাঠ যা বর্ণনা করে, আয়াতও শুধু তা-ই বর্ণনা করে: এমন এক লোক, যে কথায় কথায় কসম খেত, কথা লাগিয়ে বেড়াত, ভালো কাজে বাধা দিত, আর কুরআন তিলাওয়াতের জবাব দিত তাচ্ছিল্য দিয়ে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। প্রতিবেশী, প্রতিদ্বন্দ্বী, কোনো ধনী পরিবার বা বড় পরিবারকে ৬৮:১৪-এর লোক বলে দাগানোর অধিকার কারও নেই। এভাবে ব্যবহার করলে পাঠক নিজেই হয়ে যান ৬৮:১১-এ নিন্দিত সেই জিহ্বা, যে অন্যের ব্যাপারে নাজিল হওয়া আয়াতের জোরে মানুষের ইজ্জতে খোঁচা দেয়।"
          },
          {
            "en": "Nor are wealth and children a charge against anyone who has them. None of the commentators consulted here blames the possessions themselves. Ibn Kathir calls them favours Allah bestowed. The Muyassar and as-Sa'di blame what the man did because of them: transgression, arrogance towards the truth, and denial. At-Tabari's statement reading forbids obeying a man for his wealth; it does not fault him for having it. The question reading, on every completion al-Qurtubi gives, reproaches a response: the obeying, the scoffing, or the disbelief and arrogance. None turns the gifts into the accusation.",
            "bn": "সম্পদ আর সন্তান থাকাটাও কারও বিরুদ্ধে অভিযোগ নয়। সংগৃহীত কোনো তাফসীরকারই সম্পদ বা সন্তানকে দোষ দেন না। ইবন কাসীর এগুলোকে বলেন আল্লাহর দেওয়া নিয়ামত। মুয়াসসার ও সা'দী দোষ দেন লোকটি এগুলোর কারণে যা করেছিল তাকে: সীমালঙ্ঘন, সত্যের সামনে অহংকার আর অস্বীকার। তাবারীর সংবাদমূলক পাঠ সম্পদের খাতিরে কারও কথা মানতে নিষেধ করে, সম্পদ থাকার জন্য তাকে দোষ দেয় না। কুরতুবী প্রশ্নটি যেভাবেই পূর্ণ করুন, তিরস্কার পড়ে একটা প্রতিক্রিয়ার উপর: কথা মানা, ঠাট্টা করা, কিংবা কুফরী আর অহংকার। এসব পাঠের কোনোটিই দানকে অভিযোগে পরিণত করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Questions to Carry",
          "bn": "সঙ্গে রাখার দুই প্রশ্ন"
        },
        "p": [
          {
            "en": "Read inward, the two readings leave two questions. The statement reading, as the Muyassar and as-Sa'di hear it, asks about my own plenty: whether what I have been given has made me harder to reach, quicker to call a reminder old talk. Ibn Kathir's word muqabala sharpens the point. Every gift is met somehow, and the meeting is what this verse weighs. The man in the portrait was given wealth and sons and answered with denial. Every reader is given something, less or more, and answers too.",
            "bn": "নিজের দিকে ফিরিয়ে পড়লে দুই পাঠ দুটি প্রশ্ন রেখে যায়। মুয়াসসার ও সা'দী যেভাবে সংবাদমূলক পাঠ বোঝেন, সেভাবে এটি প্রশ্ন তোলে আমার নিজের প্রাচুর্য নিয়ে। আমাকে যা দেওয়া হয়েছে, তা কি আমার কাছে পৌঁছানো কঠিন করে দিয়েছে? নসীহতকে পুরোনো কথা বলে উড়িয়ে দিতে কি আমাকে আরও তৎপর করেছে? ইবন কাসীরের মুকাবালা শব্দটি প্রশ্নটিকে আরও ধারালো করে। প্রতিটি দানেরই কোনো না কোনো জবাব হয়, আর এ আয়াত মাপে সেই জবাবটাই। ছবির লোকটি সম্পদ আর পুত্রসন্তান পেয়ে জবাব দিয়েছিল অস্বীকার দিয়ে। প্রত্যেক পাঠককেও কিছু না কিছু দেওয়া হয়েছে, কম বা বেশি, আর তিনিও জবাব দেন।"
          },
          {
            "en": "The question reading, in at-Tabari's second sense and al-Qurtubi's first completion, asks about the people I defer to: is it because he has wealth and sons that you obey him? That question is aimed at the follower, and its shape is easy to recognise in daily life, in the deference that money, standing and a large family can buy. The passage sets that deference against the command of 68:10. In these verses wealth does not earn obedience against the truth.",
            "bn": "প্রশ্নবোধক পাঠ, তাবারীর দ্বিতীয় অর্থে আর কুরতুবীর প্রথম পূরণে, প্রশ্ন তোলে তাদের নিয়ে যাদের কথায় আমি মাথা নোয়াই: সম্পদ আর পুত্রসন্তান আছে বলেই কি তুমি তার কথা মানো? প্রশ্নটির লক্ষ্য অনুসারী। আর এর চেহারা রোজকার জীবনে চিনতে কষ্ট হয় না। টাকা, পদমর্যাদা আর বড় পরিবার যে খাতির কিনে নিতে পারে, সেখানেই এর দেখা মেলে। এই অংশ সেই খাতিরকে দাঁড় করায় ৬৮:১০-এর আদেশের বিপরীতে। এ আয়াতগুলোতে সত্যের বিরুদ্ধে আনুগত্য সম্পদ দিয়ে কেনা যায় না।"
          },
          {
            "en": "No commentator consulted here attaches a hadith to 68:14, and none is offered here. The next verse, 68:15, gives the reply that the Muyassar and as-Sa'di read as the fruit of this pride: when Our verses are recited to him, he says, legends of the ancients. That verse, and the brand of 68:16, belong to their own pages. Here five words are enough. They name two gifts, and they leave each reader to weigh what he does with what he has been given, and whom he follows because of what others have.",
            "bn": "সংগৃহীত কোনো তাফসীরকার ৬৮:১৪-এর সঙ্গে কোনো হাদিস যুক্ত করেননি, তাই এখানেও কোনো হাদিস আনা হয়নি। পরের আয়াত ৬৮:১৫ সেই জবাব দেয়, মুয়াসসার ও সা'দী যাকে এই অহংকারের ফল হিসেবে পড়েন: তার কাছে যখন আমার আয়াত পড়া হয়, সে বলে, এ তো আগের লোকদের কিসসা। সেই আয়াত আর ৬৮:১৬-এর দাগের কথা তাদের নিজ নিজ পাতায়। এখানে পাঁচটি শব্দই যথেষ্ট। এগুলো দুটি দানের নাম নেয়। তারপর প্রত্যেক পাঠকের হাতে ছেড়ে দেয় একটি হিসাব: নিজেকে যা দেওয়া হয়েছে তা দিয়ে তিনি কী করছেন, আর অন্যের যা আছে তার খাতিরে তিনি কার পেছনে চলছেন।"
          }
        ]
      }
    ]
  },
  "68:15": {
    "sections": [
      {
        "h": {
          "en": "Seven Words in His Voice",
          "bn": "সাত শব্দে তার নিজের গলা"
        },
        "p": [
          {
            "en": "Idha tutla 'alayhi ayatuna qala asatiru al-awwalin: when Our verses are recited to him, he says, legends of the former peoples. In Arabic it is seven words. The verses before it have described one man by his habits. 68:10 forbids obeying every habitual swearer held in contempt; 68:11 to 68:13 add the backbiter, the carrier of talk, the hinderer of good, the transgressor, the sinner, the harsh one and the zanim; and 68:14 names what he possessed, wealth and sons. Here, for the first time in the passage, the portrait quotes him.",
            "bn": "ইযা তুতলা আলাইহি আয়াতুনা কালা আসাতীরুল আওয়ালীন: তার কাছে যখন আমার আয়াত পড়া হয়, সে বলে, আগের লোকদের কিসসা। আরবিতে সাতটি শব্দ। এর আগের আয়াতগুলো একজন মানুষকে চিনিয়েছে তার স্বভাব দিয়ে। ৬৮:১০ নিষেধ করেছে কথায় কথায় কসম খাওয়া হীন লোকের কথা মানতে। ৬৮:১১ থেকে ৬৮:১৩ যোগ করেছে আরও কিছু: পেছনে নিন্দা করা, কথা লাগিয়ে বেড়ানো, ভালো কাজে বাধা দেওয়া, সীমালঙ্ঘন, গুনাহ, রূঢ়তা আর যানীম হওয়া। ৬৮:১৪ জানিয়েছে তার কী ছিল: সম্পদ আর পুত্রসন্তান। এই আয়াতে এসে প্রথমবার বর্ণনাটি লোকটির নিজের কথা তুলে ধরে।"
          },
          {
            "en": "What he says is short. The verse spends five words setting the scene and gives him two: asatir al-awwalin. Ayatuna, Our verses, is Allah speaking of His own words, so the sentence has Allah Himself reporting the reply that was made to them. Ma'arif al-Qur'an, treating 68:10 to 68:15 together, reads these verses as a description of the man's bad manners and arrogance, which leads into the brand of 68:16. That next verse, We will brand him upon the snout, belongs to its own page, and this page stays with the reply.",
            "bn": "তার কথা খুবই ছোট। আয়াতটি পাঁচ শব্দে দৃশ্যটা সাজায়, আর তাকে দেয় দুই শব্দ: আসাতীরুল আওয়ালীন। আয়াতুনা, আমার আয়াত, এখানে আল্লাহ নিজের বাণীর কথা বলছেন। ফলে নিজের বাণীর জবাবে কী বলা হয়েছিল, সেটা আল্লাহ নিজেই আমাদের শোনাচ্ছেন। মাআরিফুল কুরআন ৬৮:১০ থেকে ৬৮:১৫ এক সঙ্গে আলোচনা করে। তার মতে এই আয়াতগুলো লোকটির বদ আচরণ আর অহংকারের বর্ণনা, যার পরে আসে ৬৮:১৬-এর দাগ দেওয়ার কথা। আমি তার শুঁড়ের উপর দাগ দেব, পরের এই আয়াত তার নিজের পাতায় থাকুক। এখানে আমরা থাকব জবাবটার সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Condition and Its Reply",
          "bn": "শর্ত আর তার জবাব"
        },
        "p": [
          {
            "en": "Al-Qurtubi, on this verse, explains how the sentence is built. Idha, when, is joined to the clause that comes after it, and qala, he says, is jawab al-jaza', the answer of the condition. From this he draws a point that concerns the verse before. Neither tutla nor qala can govern the an kana of 68:14, because what follows idha does not act on what precedes it, and an answer cannot govern a word placed before its condition: a governing word must come first, an answer must come after, and it cannot be both at once.",
            "bn": "এই আয়াতে কুরতুবী বাক্যটির গঠন খুলে দেখান। ইযা, অর্থাৎ যখন, যুক্ত থাকে তার পরের বাক্যাংশের সঙ্গে। আর কালা, সে বলে, হলো জাওয়াবুল জাযা, শর্তের জবাব। এখান থেকে তিনি আগের আয়াত নিয়ে একটা কথা বের করেন। ৬৮:১৪-এর আন কানা শব্দকে তুতলা বা কালা কোনোটাই নিয়ন্ত্রণ করতে পারে না। কারণ ইযার পরে যা আসে, তা ইযার আগের শব্দে কাজ করে না। আবার শর্তের জবাব শর্তের আগে রাখা শব্দকে নিয়ন্ত্রণ করতে পারে না। নিয়ন্ত্রক শব্দকে আগে থাকতে হয়, জবাবকে থাকতে হয় পরে, একই সঙ্গে দুটো হওয়া সম্ভব নয়।"
          },
          {
            "en": "That grammar settles a question the page on 68:14 lays out, and it is not retold here. Read as a sentence about the man, the shape says something too. The condition is the recitation and the answer is his reply, and in the verse's own wording nothing stands between them. The verb tutla is passive, so the verse does not name the reciter. The Muyassar supplies a word of its own: fa-idha qara'a 'alayhi ahadun, if anyone recited the verses of the Qur'an to him, he denied them. Whoever brought him the verses, the answer was the same.",
            "bn": "এই ব্যাকরণ যে প্রশ্নের মীমাংসা করে, ৬৮:১৪-এর পাতায় তা সাজানো আছে, এখানে আর বলা হলো না। তবে বাক্যটিকে লোকটির ছবি হিসেবে পড়লে গঠনটাও কিছু বলে। শর্ত হলো তিলাওয়াত, জবাব হলো তার উত্তর। আয়াতের নিজের শব্দে এ দুয়ের মাঝখানে আর কিছু নেই। তুতলা ক্রিয়াটি কর্মবাচ্যে, তাই কে পড়ে শোনাচ্ছে আয়াত তা বলে না। মুয়াসসার নিজের একটা শব্দ বসিয়ে দেয়: ফা ইযা কারাআ আলাইহি আহাদুন, যে কেউ তাকে কুরআনের আয়াত পড়ে শোনালেই সে তা মিথ্যা বলত। আয়াত যে-ই নিয়ে আসুক, জবাব ছিল একই।"
          }
        ]
      },
      {
        "h": {
          "en": "Mockery, Fable, Borrowed Lie",
          "bn": "ঠাট্টা, উপকথা, ধার করা মিথ্যা"
        },
        "p": [
          {
            "en": "At-Tabari paraphrases the reply in a full sentence: when the verses of Our Book are read to him, he says, hadha mimma katabahu al-awwalun, this is among what the ancients wrote. Then he gives the reason it was said: istihza'an bihi wa inkaran minhu an yakuna dhalika min 'ind Allah, in mockery of it, and in denial on his part that it is from Allah. Two motives sit in that clause. One is a tone, the scoffer's laugh. The other is a claim about origin: whatever the verses say, they did not come from Allah.",
            "bn": "তাবারী জবাবটিকে একটা পূর্ণ বাক্যে খুলে বলেন: আমার কিতাবের আয়াত যখন তাকে পড়ে শোনানো হয়, সে বলে, হাযা মিম্মা কাতাবাহুল আওয়ালূন, এ তো আগের লোকেরা যা লিখে গেছে তারই অংশ। তারপর বলেন কেন এ কথা বলা হতো: ইসতিহযাআন বিহী ওয়া ইনকারান মিনহু আন ইয়াকূনা যালিকা মিন ইনদিল্লাহ। মানে, ঠাট্টা করে, আর এটা আল্লাহর কাছ থেকে এসেছে তা অস্বীকার করে। ছোট্ট এই অংশে দুটি উদ্দেশ্য আছে। একটা হলো সুর, বিদ্রূপকারীর হাসি। অন্যটা উৎস নিয়ে দাবি: আয়াতে যা-ই থাকুক, তা আল্লাহর কাছ থেকে আসেনি।"
          },
          {
            "en": "Al-Qurtubi defines the phrase with three nouns: asatir al-awwalin are their abatil, turrahat and khurafat, their falsehoods, trifles and fables. He adds wa qad taqaddam, it has already been discussed, pointing back to an earlier place in his commentary; the page on 16:24 records his gloss on that verse. The Muyassar's paraphrase uses two of the same nouns. When anyone recited the verses of the Qur'an to him, it says, he denied them and said, these are abatil al-awwalin wa khurafatuhum, the falsehoods of the ancients and their fables. For both, the label is a charge that the verses are false.",
            "bn": "কুরতুবী শব্দবন্ধটির অর্থ দেন তিনটি বিশেষ্য দিয়ে: আসাতীরুল আওয়ালীন মানে তাদের আবাতীল, তুররাহাত আর খুরাফাত, অর্থাৎ মিথ্যা কথা, অর্থহীন বুলি আর উপকথা। সঙ্গে যোগ করেন ওয়া কাদ তাকাদ্দাম, এ নিয়ে আগেই আলোচনা হয়েছে। মানে তাঁর তাফসীরের আগের কোনো জায়গার দিকে ইঙ্গিত, ১৬:২৪-এর পাতায় সেই আয়াতে তাঁর ব্যাখ্যা দেওয়া আছে। মুয়াসসারও এর দুটি শব্দই ব্যবহার করে। কেউ তাকে কুরআনের আয়াত পড়ে শোনালে সে তা মিথ্যা বলত আর বলত, এগুলো আবাতীলুল আওয়ালীন ওয়া খুরাফাতুহুম, আগের লোকদের মিথ্যা কথা আর উপকথা। দুজনের কাছেই তকমাটা আসলে আয়াতকে মিথ্যা বলার অভিযোগ।"
          },
          {
            "en": "Ibn Kathir (ar) gives the verse one sentence with three verbs: kafara bi-ayat Allah wa a'rada 'anha wa za'ama annaha kadhib ma'khudh min asatir al-awwalin. He disbelieved in Allah's verses, turned away from them, and claimed that they were a lie taken from the legends of the ancients. In his wording the label carries two accusations at once: the verses are false, and they are borrowed. Ibn Kathir (en) gives the same sentence and frames it as the way the man responded to the favours of wealth and children, a link taken up below.",
            "bn": "ইবন কাসীর (আরবি) আয়াতটির জন্য একটি বাক্যে তিনটি ক্রিয়া ব্যবহার করেন: কাফারা বিআয়াতিল্লাহ, ওয়া আরাদা আনহা, ওয়া যাআমা আন্নাহা কাযিবুন মা'খূযুন মিন আসাতীরিল আওয়ালীন। সে আল্লাহর আয়াত অস্বীকার করল, সেগুলো থেকে মুখ ফিরিয়ে নিল, আর দাবি করল যে এগুলো আগের লোকদের কিসসা থেকে নেওয়া মিথ্যা। তাঁর ভাষায় তকমাটা একসঙ্গে দুটি অভিযোগ বহন করে: আয়াতগুলো মিথ্যা, আর এগুলো অন্য জায়গা থেকে ধার করা। ইবন কাসীর (ইংরেজি) একই কথা বলেন, আর একে দেখান সম্পদ ও সন্তানের নিয়ামতের প্রতি লোকটির জবাব হিসেবে। সে প্রসঙ্গে একটু পরে আসছি।"
          }
        ]
      },
      {
        "h": {
          "en": "Perhaps True, Perhaps Not",
          "bn": "সত্যও হতে পারে, মিথ্যাও"
        },
        "p": [
          {
            "en": "As-Sa'di's wording is different, and it repays a slower reading. Because of his many possessions and children, he says, the man transgressed and grew arrogant towards the truth, and pushed it away when it came to him, wa ja'alahu min jumlat asatir al-awwalin allati yumkinu sidquha wa kadhibuha: and counted it among the mass of the legends of the ancients, the kind that may be true or may be false. The page on 68:14 quotes this sentence in passing. Its last clause deserves a section of its own.",
            "bn": "সা'দীর ভাষা আলাদা, আর তা ধীরে পড়ার মতো। তিনি বলেন, বিপুল সম্পদ আর সন্তানের কারণে লোকটি সীমা ছাড়াল, সত্যের সামনে অহংকার করল, আর সত্য যখন তার কাছে এল, সে তা ঠেলে সরিয়ে দিল। তারপর: ওয়া জাআলাহু মিন জুমলাতি আসাতীরিল আওয়ালীন, আল্লাতী ইউমকিনু সিদকুহা ওয়া কাযিবুহা। মানে, সে একে আগের লোকদের কিসসার ভিড়ে ফেলে দিল, যেসব কিসসা সত্যও হতে পারে, মিথ্যাও হতে পারে। ৬৮:১৪-এর পাতায় এই বাক্যটি প্রসঙ্গক্রমে এসেছে। কিন্তু এর শেষ অংশটুকু আলাদা করে ভাবার দাবি রাখে।"
          },
          {
            "en": "In the other glosses the man mocks the verses, denies they came from Allah, or calls them lies. On as-Sa'di's wording he does something quieter. He does not need to prove anything false. He places the revelation on a shelf of old tales, where truth and falsehood sit together and nobody is obliged to choose between them. A claim that the verses were lies would at least have to be argued. Calling them lore asks for no argument at all. It lowers revelation, which commands and warns, to stories that can be heard and then left where they were. Pushing the truth away can be done that politely.",
            "bn": "অন্য ব্যাখ্যাগুলোতে লোকটি আয়াত নিয়ে ঠাট্টা করে, এগুলো আল্লাহর কাছ থেকে আসার কথা অস্বীকার করে, কিংবা সরাসরি মিথ্যা বলে। সা'দীর ভাষা অনুযায়ী সে করে আরও নিঃশব্দ একটা কাজ। কোনো কিছু মিথ্যা প্রমাণ করার দায় তার নেই। সে ওহিকে তুলে রাখে পুরোনো গল্পের তাকে, যেখানে সত্য আর মিথ্যা পাশাপাশি থাকে, আর কাউকে বেছে নিতে হয় না কোনটা কী। আয়াতকে মিথ্যা বললে অন্তত তর্ক করতে হতো। কিসসা বললে কোনো তর্কই লাগে না। যে ওহি আদেশ দেয়, সতর্ক করে, তাকে নামিয়ে আনা হয় এমন গল্পে, যা শুনে যেখানে ছিল সেখানেই রেখে দেওয়া যায়। সত্যকে ঠেলে সরানোর কাজটা এত ভদ্রভাবেও করা যায়।"
          },
          {
            "en": "The difference matters to a reader. Open mockery is easy to recognise and to refuse. The quieter move is harder to notice, because it sounds measured: these are old stories, perhaps true, perhaps not. As-Sa'di puts two verbs before it, tagha wa-stakbara, he transgressed and was arrogant, and ties them to the wealth and children of 68:14. On his reading, then, the calm filing was not neutrality. It was arrogance that had found a reasonable voice, and it had already pushed the truth away before it spoke.",
            "bn": "পাঠকের জন্য এই পার্থক্যটা জরুরি। খোলাখুলি ঠাট্টা সহজেই চেনা যায়, ফিরিয়েও দেওয়া যায়। নিঃশব্দ কৌশলটা চোখে পড়ে কম, কারণ শুনতে মাপা মাপা লাগে: এগুলো পুরোনো গল্প, সত্যও হতে পারে, না-ও হতে পারে। সা'দী এর আগে দুটি ক্রিয়া বসান, তাগা ওয়াসতাকবারা, সে সীমা ছাড়াল আর অহংকার করল। আর এ দুটিকে জুড়ে দেন ৬৮:১৪-এর সম্পদ ও সন্তানের সঙ্গে। তাঁর পাঠে তাই এই শান্ত তাকে-তোলা নিরপেক্ষতা ছিল না। ছিল অহংকার, যে একটা যুক্তিসংগত গলা খুঁজে পেয়েছে। মুখ খোলার আগেই সে সত্যকে ঠেলে সরিয়ে দিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Favours Repaid in Disbelief",
          "bn": "নিয়ামতের বদলে কুফর"
        },
        "p": [
          {
            "en": "Al-Baghawi reads the verse as the end of an exchange: ja'ala mujazat al-ni'am allati khawwalahu min al-banin wa-l-mal al-kufra bi-ayatina, he made disbelief in Our verses the repayment for the favours granted him, of sons and wealth. Mujazat is a return made for something received. The man was given, and what he gave back was the rejection of the very verses recited to him. Ibn Kathir (en) makes the same link in other words: this is how he responds to the favours Allah bestowed on him of wealth and children.",
            "bn": "বাগাভী আয়াতটিকে পড়েন একটা লেনদেনের শেষ ধাপ হিসেবে: জাআলা মুজাযাতান নিআমিল্লাতী খাওয়ালাহু মিনাল বানীনা ওয়াল মালি আলকুফরা বিআয়াতিনা। মানে, পুত্রসন্তান আর সম্পদের যে নিয়ামত তাকে দেওয়া হয়েছিল, তার বিনিময় সে দিল আমার আয়াত অস্বীকার করে। মুজাযাত মানে কিছু পাওয়ার বদলে কিছু ফিরিয়ে দেওয়া। লোকটিকে দেওয়া হয়েছিল, আর সে ফিরিয়ে দিল তাকে পড়ে শোনানো আয়াতকে প্রত্যাখ্যান করে। ইবন কাসীর (ইংরেজি) অন্য শব্দে একই সম্পর্ক টানেন: আল্লাহ তাকে সম্পদ আর সন্তানের যে নিয়ামত দিয়েছিলেন, তার জবাব সে দেয় এভাবে।"
          },
          {
            "en": "The others build the same bridge between the two verses. The Muyassar: because he was a holder of wealth and sons he transgressed and was arrogant towards the truth, and when anyone recited the verses to him he denied them. As-Sa'di, as above, puts the wealth and children first and the arrogance after. Al-Baghawi then gives the two readings of an kana, and al-Qurtubi the words it may attach to. Those belong to 68:14, whose page sets them out. Here it is enough that on each account the reply of 68:15 comes after the gifts.",
            "bn": "বাকিরাও দুই আয়াতের মাঝে একই সেতু বাঁধেন। মুয়াসসার বলে: সম্পদ আর পুত্রসন্তানের মালিক ছিল বলে সে সীমা ছাড়িয়েছিল, সত্যের সামনে অহংকার করেছিল, আর কেউ তাকে আয়াত পড়ে শোনালে তা মিথ্যা বলত। সা'দীও, আগেই যেমন দেখা গেল, আগে আনেন সম্পদ ও সন্তান, পরে অহংকার। এরপর বাগাভী আন কানার দুই পাঠ উল্লেখ করেন, আর কুরতুবী দেখান শব্দটি কোন কোন শব্দের সঙ্গে যুক্ত হতে পারে। সেগুলো ৬৮:১৪-এর বিষয়, তার পাতায় সাজানো আছে। এখানে এটুকুই যথেষ্ট: প্রতিটি ব্যাখ্যায় ৬৮:১৫-এর জবাব আসে দানের পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Read Beside al-Muddaththir",
          "bn": "সূরা মুদ্দাসসিরের পাশে রেখে"
        },
        "p": [
          {
            "en": "Ibn Kathir introduces a parallel with ka-qawlihi, like His saying, and quotes Surat al-Muddaththir, 74:11 to 74:26 in the Arabic and through 74:30 in the abridged English. The passage opens: leave Me with the one I created alone, and to whom I granted extensive wealth, and children present with him. 74:15 and 74:16 go on: then he desires that I should add more. No! Indeed, he has been toward Our verses obstinate. The same word ayatuna stands in both surahs, and so do the same two gifts, wealth and sons.",
            "bn": "ইবন কাসীর কা-কাওলিহী, অর্থাৎ যেমন আল্লাহ বলেছেন, বলে একটা মিল দেখান, আর উদ্ধৃত করেন সূরা মুদ্দাসসির। আরবিতে ৭৪:১১ থেকে ৭৪:২৬, সংক্ষিপ্ত ইংরেজিতে ৭৪:৩০ পর্যন্ত। অংশটি শুরু হয় এভাবে: ছেড়ে দাও আমাকে তার সঙ্গে, যাকে আমি একা সৃষ্টি করেছি, যাকে দিয়েছি অঢেল সম্পদ, আর চোখের সামনে থাকা ছেলেরা। ৭৪:১৫ ও ৭৪:১৬ আয়াতে আছে: এরপরও সে লোভ করে যে আমি আরও দেব। কক্ষনো না, সে আমার আয়াতের বিরুদ্ধে ছিল একগুঁয়ে। দুই সূরাতেই আছে একই শব্দ আয়াতুনা, আছে একই দুটি দান, সম্পদ আর পুত্রসন্তান।"
          },
          {
            "en": "The passage Ibn Kathir quotes ends with that man's own verdict in 74:24 and 74:25: this is not but magic imitated, this is not but the word of a human being. Set beside 68:15, it is a second reply of the same kind to the recitation of Our verses. The page on 16:24 follows Ibn Kathir further on that pairing, and the pages on 6:25 and 83:14 trace asatir al-awwalin through the Qur'an; 83:13 repeats 68:15 word for word. As for who is meant here, as-Sa'di and the Muyassar name al-Walid b. al-Mughira, as-Sa'di adding 'or another'; 68:11 sets out the names.",
            "bn": "ইবন কাসীরের উদ্ধৃত অংশটি শেষ হয় ৭৪:২৪ ও ৭৪:২৫ আয়াতে সেই লোকের নিজের রায় দিয়ে: এ তো আগে থেকে চলে আসা জাদু ছাড়া কিছু নয়, এ তো মানুষের কথা মাত্র। ৬৮:১৫-এর পাশে রাখলে এটা আমার আয়াতের তিলাওয়াতের জবাবে একই ধাঁচের দ্বিতীয় উত্তর। এই জোড়া নিয়ে ইবন কাসীরের কথা আরও বিস্তারিত আছে ১৬:২৪-এর পাতায়। আর ৬:২৫ ও ৮৩:১৪-এর পাতা কুরআনজুড়ে আসাতীরুল আওয়ালীন শব্দবন্ধের খোঁজ নিয়েছে। ৮৩:১৩ হুবহু ৬৮:১৫-এর পুনরাবৃত্তি। এখানে কার কথা বলা হচ্ছে? সা'দী ও মুয়াসসার নাম নেন ওয়ালীদ ইবনুল মুগীরার, সা'দী সঙ্গে যোগ করেন 'অথবা অন্য কেউ'। নামগুলোর আলোচনা আছে ৬৮:১১-এর পাতায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Warning for the Believer",
          "bn": "মুমিনের জন্য সতর্কবার্তা"
        },
        "p": [
          {
            "en": "The Muyassar closes its paraphrase of 68:10 to 68:15 with a sentence about the reader. Although these verses came down concerning some of the idolaters, such as al-Walid b. al-Mughira, they carry tahdhir, a warning, to the Muslim against muwafaqa, agreeing with or matching, whoever has these blameworthy traits. As-Sa'di makes a related point that the page on 68:14 gives in full: a verse may come down about a particular person so that a general rule becomes clear through it, and it then applies to everyone who carries the description.",
            "bn": "৬৮:১০ থেকে ৬৮:১৫-এর ব্যাখ্যা মুয়াসসার শেষ করে পাঠককে নিয়ে একটি বাক্যে। এই আয়াতগুলো যদিও কিছু মুশরিককে নিয়ে নাযিল হয়েছে, যেমন ওয়ালীদ ইবনুল মুগীরা, তবু এতে মুসলিমের জন্য তাহযীর আছে, অর্থাৎ সতর্কবার্তা। সতর্কবার্তাটা মুওয়াফাকা নিয়ে, মানে এসব নিন্দনীয় স্বভাবের মানুষের সঙ্গে সায় দেওয়া বা তাদের মতো হয়ে যাওয়া। সা'দীও কাছাকাছি একটা কথা বলেন, ৬৮:১৪-এর পাতায় তা পুরোটা আছে: কোনো আয়াত কখনো নির্দিষ্ট এক ব্যক্তিকে উপলক্ষ করে নাযিল হয়, যাতে তার মাধ্যমে একটা সাধারণ নিয়ম স্পষ্ট হয়। তারপর সে বর্ণনা যার মধ্যে পাওয়া যাবে, আয়াত তার উপরই প্রযোজ্য।"
          },
          {
            "en": "This needs saying plainly. The verse describes what it describes: a man of that time who met the recitation of the Qur'an with contempt. It licenses nothing against any living person or community. It gives no one a name to pin on a neighbour, a relative, a stranger or anyone who doubts, and no warrant for harshness towards them. The Muyassar's warning points the other way, at the believer, and asks whether any of these traits, the swearing, the carrying of talk, the arrogance that waves the verses off, has found room in him.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, তা-ই বর্ণনা করে: সেই সময়ের এক লোক, যে কুরআনের তিলাওয়াতের জবাব দিয়েছিল তাচ্ছিল্য দিয়ে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। প্রতিবেশী, আত্মীয়, অপরিচিত কিংবা সন্দেহে থাকা কারও গায়ে এই নাম সেঁটে দেওয়ার অধিকার কাউকে দেয় না, তাদের সঙ্গে রূঢ় হওয়ার ছাড়পত্রও দেয় না। মুয়াসসারের সতর্কবার্তা বরং উল্টো দিকে, মুমিনের দিকে ফেরে। সে জানতে চায়, কথায় কথায় কসম, কথা লাগানো, কিংবা আয়াতকে তুচ্ছ করে উড়িয়ে দেওয়ার অহংকার, এর কোনোটা কি তার ভেতরে জায়গা পেয়েছে?"
          }
        ]
      },
      {
        "h": {
          "en": "Between Recitation and Reply",
          "bn": "তিলাওয়াত আর জবাবের মাঝখানে"
        },
        "p": [
          {
            "en": "The surah opened with an oath: Nun, by the pen and what they inscribe, wa ma yasturun (68:1). The verb yasturun and the noun asatir share the same root letters, s-t-r, and at-Tabari's gloss on 68:15 turns on writing: mimma katabahu al-awwalun, among what the ancients wrote. The surah begins by swearing by what is written, and in this verse a man waves the revelation away as old writing. No commentator consulted here draws that link. It is offered as a reading of the surah's own words, for the reader to weigh.",
            "bn": "সূরাটি শুরু হয়েছিল এক শপথ দিয়ে: নূন, কলমের শপথ, আর তারা যা লেখে তার শপথ, ওয়া মা ইয়াসতুরূন (৬৮:১)। ইয়াসতুরূন ক্রিয়া আর আসাতীর বিশেষ্য, দুটোর মূল অক্ষর একই: স-ত-র। আর ৬৮:১৫-এ তাবারীর ব্যাখ্যাও ঘোরে লেখাকে ঘিরে: মিম্মা কাতাবাহুল আওয়ালূন, আগের লোকেরা যা লিখে গেছে তারই অংশ। সূরা শুরু হয় লেখার শপথে, আর এই আয়াতে একজন ওহিকে উড়িয়ে দেয় পুরোনো লেখা বলে। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিতে এই যোগসূত্র টানা হয়নি। এটা সূরার নিজের শব্দ থেকে একটা পাঠ মাত্র, পাঠক নিজে বিচার করে দেখবেন।"
          },
          {
            "en": "Read inward, the verse asks a hard question of people who would never say its two words. Familiarity can do what the man did. A verse heard since childhood, a story known by heart, can be filed away before it is heard: I know this one. As-Sa'di's phrase, tales that may be true or false, describes an attitude as much as a sentence, a way of holding scripture at arm's length. The man of 68:15 had the verses recited to him and answered at once. A believer can answer at once too, without listening.",
            "bn": "নিজের দিকে ফিরিয়ে পড়লে আয়াতটি এমন মানুষকেও কঠিন প্রশ্ন করে, যারা এই দুই শব্দ কোনোদিন মুখে আনবে না। চেনা হয়ে যাওয়াও সেই কাজ করতে পারে, যা লোকটি করেছিল। ছোটবেলা থেকে শোনা আয়াত, মুখস্থ কাহিনি, শোনার আগেই তাকে তুলে রাখা যায়: এটা তো জানি। সা'দীর কথা, এমন কিসসা যা সত্যও হতে পারে মিথ্যাও, শুধু একটা বাক্য নয়, একটা মনোভাবও। কিতাবকে হাত বাড়ানো দূরত্বে রেখে দেওয়ার মনোভাব। ৬৮:১৫-এর লোকটিকে আয়াত পড়ে শোনানো হয়েছিল, আর সে সঙ্গে সঙ্গে জবাব দিয়েছিল। একজন মুমিনও সঙ্গে সঙ্গে জবাব দিয়ে ফেলতে পারে, না শুনেই।"
          },
          {
            "en": "None of the commentators consulted here attaches a hadith to 68:15, and none is offered. The verse that follows answers the man, We will brand him upon the snout (68:16), and that belongs to its own page, as does the opening command of 68:10. What this verse leaves with each reader is the moment between recitation and reply. The man filled it with a label. The same moment returns whenever the Qur'an is read aloud, and what fills it is chosen again each time, by the one who is listening.",
            "bn": "যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই ৬৮:১৫-এর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এখানেও কোনো হাদীস আনা হলো না। পরের আয়াতেই লোকটির জবাব আসে, আমি তার শুঁড়ের উপর দাগ দেব (৬৮:১৬)। সে আয়াতের আলোচনা তার নিজের পাতায়, ৬৮:১০-এর শুরুর নিষেধাজ্ঞার আলোচনাও তেমনি। এই আয়াত প্রত্যেক পাঠকের হাতে রেখে যায় তিলাওয়াত আর জবাবের মাঝখানের মুহূর্তটুকু। লোকটি সেটা ভরেছিল একটা তকমা দিয়ে। যখনই কুরআন জোরে পড়া হয়, সেই মুহূর্ত ফিরে আসে। আর প্রতিবার নতুন করে ঠিক হয়, তা কী দিয়ে ভরবে, ঠিক করে যে শুনছে সে-ই।"
          }
        ]
      }
    ]
  },
  "68:16": {
    "sections": [
      {
        "h": {
          "en": "After the List, a Promise",
          "bn": "তালিকার শেষে এক হুঁশিয়ারি"
        },
        "p": [
          {
            "en": "Sanasimuhu 'ala al-khurtum: We will brand him on the snout. The verse is three Arabic words long. From 68:10 onward the surah has told the Prophet ﷺ whom not to obey, and it has listed the man's habits: swearing, backbiting, carrying talk, hindering good, harshness. 68:14 named his wealth and sons, and 68:15 gave his answer to the recitation, legends of the former peoples. Each of those verses has its own reflection. Here the description ends, and for the first time something is promised to him.",
            "bn": "সানাসিমুহূ আলাল খুরতূম: আমি তার নাকে দাগ দিয়ে দেব। আয়াতটি আরবিতে মাত্র তিনটি শব্দের। ৬৮:১০ থেকে সূরাটি নবী ﷺ-কে জানিয়ে আসছে কার কথা মানা যাবে না, আর একে একে বলেছে লোকটির অভ্যাস: কসম খাওয়া, পেছনে নিন্দা করা, কথা লাগিয়ে বেড়ানো, ভালো কাজে বাধা দেওয়া, রুক্ষতা। ৬৮:১৪ বলেছে তার সম্পদ আর পুত্রদের কথা। ৬৮:১৫ শুনিয়েছে তিলাওয়াতের জবাবে তার কথা: আগের লোকদের কিসসা। ওই আয়াতগুলোর প্রতিটির আলাদা আলোচনা আছে। এখানে এসে বর্ণনা থামে, আর এই প্রথম তাকে জানানো হয় তার জন্য কী অপেক্ষা করছে।"
          },
          {
            "en": "Al-Baghawi opens his comment with thumma aw'adahu, then He threatened him. As-Sa'di begins in the same way: then Allah threatened the one from whom the things He described had come. For both, the verse is a reply to conduct. The man had passed judgement on what 68:15 calls Our verses, and now the same We speaks about him. Ma'arif al-Qur'an makes a similar link, in the plural: since the disbelievers, out of pride, rejected the divine message in this world, Allah will disgrace them on the Day of Resurrection.",
            "bn": "বাগাভী তাঁর ব্যাখ্যা শুরু করেন সুম্মা আওআদাহূ দিয়ে, মানে এরপর আল্লাহ তাকে হুঁশিয়ারি দিলেন। সা'দীর শুরুটাও একই রকম: আল্লাহ যেসব স্বভাবের বর্ণনা দিলেন, সেগুলো যার মধ্যে ছিল, এবার তাকে তিনি হুঁশিয়ারি দিলেন। দুজনের কাছেই আয়াতটি আচরণের জবাব। ৬৮:১৫ যাকে বলে আমার আয়াত, লোকটি তার উপর রায় দিয়েছিল। এবার সেই আমি-ই কথা বলছেন তাকে নিয়ে। মাআরিফুল কুরআনও কাছাকাছি একটা যোগসূত্র দেখায়, তবে বহুবচনে: কাফেররা দুনিয়ায় অহংকারে আল্লাহর বাণী প্রত্যাখ্যান করেছিল, তাই কিয়ামতের দিন আল্লাহ তাদের অপমানিত করবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "An Iron and a Snout",
          "bn": "গরম লোহা আর খুরতূম"
        },
        "p": [
          {
            "en": "The verb comes from wasm, branding. At-Tabari glosses sanasimuhu as sanakwihi, We will sear him, and al-Qurtubi explains that one says wasamtuhu after leaving a mark on something by searing it. At-Tabari also quotes a line of poetry and explains a word in it: a disease of camels, for which they are seared on the nose. The root occurs in only one other verse of the Qur'an, 15:75, where it describes people who read signs; the reflection there follows the word back to the brand on an animal's hide.",
            "bn": "ক্রিয়াটি এসেছে ওয়াসম থেকে, মানে ছ্যাঁকা দিয়ে দাগ বসানো। তাবারী সানাসিমুহূ শব্দের অর্থ করেন সানাকউইহি, আমি তাকে ছ্যাঁকা দেব। কুরতুবী বোঝান, ছ্যাঁকা দিয়ে কোনো কিছুর গায়ে চিহ্ন রেখে দিলে আরবরা বলে ওয়াসামতুহূ। তাবারী কবিতার একটি চরণও আনেন আর তার একটি শব্দ বুঝিয়ে দেন: উটের এক রোগ, যা হলে উটের নাকে ছ্যাঁকা দেওয়া হয়। এ ধাতু কুরআনে আর মাত্র এক জায়গায় আছে, ১৫:৭৫ আয়াতে। সেখানে কথা হচ্ছে তাদের নিয়ে, যারা আলামত দেখে বুঝতে পারে। পশুর চামড়ায় বসানো দাগ পর্যন্ত শব্দটির সূত্র সেখানকার আলোচনায় আছে।"
          },
          {
            "en": "Al-khurtum occurs nowhere else in the Qur'an. Al-Baghawi says simply: the nose. Al-Qurtubi says it is the nose in a human being and the place of the lip in beasts of prey, and that the kharatim of a people are its chiefs. Ma'arif al-Qur'an hears a rebuke in the choice of word: his nose is called a khurtum by way of reproach, since the word refers to the long nose of a pig or the trunk of an elephant. So one commentary lists a human meaning, and the other finds the reproach in the word itself.",
            "bn": "খুরতূম শব্দটি কুরআনে আর কোথাও নেই। বাগাভী এক কথায় বলেন: নাক। কুরতুবী বলেন, মানুষের বেলায় এটা নাক, হিংস্র পশুর বেলায় ঠোঁটের জায়গা, আর কোনো গোত্রের খারাতীম মানে তাদের নেতারা। মাআরিফুল কুরআন শব্দ বাছাইয়ের মধ্যেই তিরস্কার শোনে: লোকটির নাককে খুরতূম বলা হয়েছে নিন্দা করে, কারণ শব্দটি বোঝায় শূকরের লম্বা নাক বা হাতির শুঁড়। একটি তাফসীর তাহলে শব্দটির মানবদেহের অর্থও দেখায়, অন্যটি তিরস্কার খুঁজে পায় শব্দটির ভেতরেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Blow Remembered From Badr",
          "bn": "বদরের এক আঘাতের কথা"
        },
        "p": [
          {
            "en": "When will this happen? At-Tabari begins with those who place it in this world: We will strike him across the nose with the sword, and make that a lasting sign on him for as long as he lives. The report he cites comes from Ibn 'Abbas (RA), and says that the man fought on the day of Badr and was struck across the nose with a sword in the fighting. Ibn Kathir gives the same report and names al-'Awfi as the one who passed it on.",
            "bn": "এটা ঘটবে কখন? তাবারী শুরু করেন তাদের দিয়ে, যারা একে দুনিয়ার ঘটনা মনে করেন: আমি তলোয়ার দিয়ে তার নাকে আঘাত করব, আর সেটাকে তার গায়ে এক স্থায়ী চিহ্ন বানিয়ে দেব, যতদিন সে বাঁচে। তিনি যে বর্ণনা আনেন, তা ইবন আব্বাস (রাঃ) থেকে। তাতে আছে, লোকটি বদরের দিন লড়াই করেছিল আর লড়াইয়ের মধ্যে তার নাকে তলোয়ারের আঘাত লেগেছিল। ইবন কাসীর একই বর্ণনা আনেন, আর বর্ণনাকারী হিসেবে আওফীর নাম বলেন।"
          },
          {
            "en": "Al-Qurtubi's version, also from Ibn 'Abbas (RA), adds that the man about whom the verse came down carried the mark until he died. Al-Baghawi has it briefly: that was done on the day of Badr. In none of these versions is the man named. On this reading the brand is no figure of speech, and the threat was carried out within the lifetime of those who first heard it.",
            "bn": "কুরতুবীর ভাষ্যও ইবন আব্বাস (রাঃ) থেকে। তাতে বাড়তি আছে, আয়াতটি যার ব্যাপারে নাযিল হয়েছিল, মৃত্যু পর্যন্ত সে ওই দাগ বয়ে বেড়িয়েছে। বাগাভী সংক্ষেপে বলেন: বদরের দিন তা করা হয়েছে। এসব ভাষ্যের কোনোটিতে লোকটির নাম নেই। এভাবে পড়লে দাগটা কোনো উপমা নয়। আয়াতটি প্রথম যারা শুনেছিল, তাদের জীবদ্দশাতেই হুঁশিয়ারিটি সত্য হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Shame That Does Not Wash",
          "bn": "যে অপমান মোছে না"
        },
        "p": [
          {
            "en": "A second group hears disgrace. At-Tabari relays from Qatada, through Sa'id, the words shaynun la yufariquhu, a disgrace that does not part from him, and through Ma'mar, a brand on his nose. Ibn Kathir has both and says as-Suddi spoke likewise. In al-Qurtubi, Qatada is quoted as saying that the mark is set on his nose on the Day of Resurrection and that he will be recognised by it. One early voice is thus heard in more than one way, as a ruined name and as a sign on the face.",
            "bn": "আরেক দল এতে শোনেন অপমানের কথা। তাবারী কাতাদা থেকে সাঈদের সূত্রে আনেন শাইনুন লা ইউফারিকুহূ, এমন কলঙ্ক যা তাকে ছেড়ে যায় না। মা'মারের সূত্রে আনেন, তার নাকের উপর দাগ। ইবন কাসীর দুটোই উল্লেখ করেন আর বলেন, সুদ্দীর কথাও একই রকম। কুরতুবীতে কাতাদার কথা এসেছে এভাবে: কিয়ামতের দিন তার নাকে একটা চিহ্ন বসানো হবে, তা দিয়েই তাকে চেনা যাবে। পূর্বসূরি একজনের কথাই তাহলে একাধিকভাবে পৌঁছেছে, কোথাও নষ্ট হওয়া সুনাম হিসেবে, কোথাও চেহারার আলামত হিসেবে।"
          },
          {
            "en": "At-Tabari then says which view he finds most correct: We will make his matter so plain that they will know him, and he will not be hidden from them, just as a brand on the snout is not hidden. The point of the image, for him, is that it can be seen. He leaves room for the first reading as well. It is possible, he says, that the man was also struck with the sword, so that the exposing of his faults to people and the blow came together.",
            "bn": "এরপর তাবারী জানান কোন মতটি তাঁর কাছে সবচেয়ে সঠিক: আমি তার ব্যাপারটা এত স্পষ্ট করে দেব যে লোকে তাকে চিনে ফেলবে, সে তাদের কাছে আড়াল থাকবে না, যেমন নাকের উপরের দাগ আড়াল থাকে না। তাঁর কাছে উপমাটির আসল কথা হলো, জিনিসটা চোখে পড়ে। প্রথম মতের জন্যও তিনি জায়গা রাখেন। তিনি বলেন, হতে পারে লোকটিকে তলোয়ারের আঘাতও করা হয়েছিল। তাহলে মানুষের সামনে তার দোষ প্রকাশ আর সেই আঘাত, দুটোই একসঙ্গে তার ভাগ্যে জুটেছে।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi quote al-Qutabi on an Arab idiom. Of a man who has been given an ugly and lasting insult they say, he has been branded with an evil iron: shame has stuck to him, and like a brand its trace is not rubbed out. By the faults He mentioned, al-Baghawi's text continues, Allah fastened to this man a shame that leaves him neither in this world nor in the Hereafter. If so, part of the brand may be the passage itself. He called the recitation old tales, and the recitation still tells what he did.",
            "bn": "কুরতুবী আর বাগাভী কুতাবীর মুখে আরবদের একটি বাগধারা শোনান। কাউকে কুৎসিত আর স্থায়ী কোনো অপবাদ দেওয়া হলে তারা বলে, তাকে মন্দ লোহা দিয়ে দাগানো হয়েছে। মানে তার গায়ে লজ্জা সেঁটে গেছে, আর দাগের মতোই তার চিহ্ন মোছে না। বাগাভীর লেখায় এরপর আছে, আল্লাহ তার যেসব দোষ উল্লেখ করেছেন, তা দিয়ে তিনি তার গায়ে এমন লজ্জা লাগিয়ে দিয়েছেন যা দুনিয়া বা আখিরাত কোথাও তাকে ছাড়ে না। তা-ই যদি হয়, তবে এ আয়াতগুলোই হয়তো সেই দাগের একটা অংশ। সে তিলাওয়াতকে বলেছিল পুরোনো কিসসা, আর সেই তিলাওয়াত আজও বলে চলেছে সে কী করেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Recognised When Faces Change",
          "bn": "যেদিন চেহারাই চিনিয়ে দেবে"
        },
        "p": [
          {
            "en": "A third group looks to the Hereafter. Al-Baghawi relays from Abu al-'Aliya and Mujahid: We will blacken his face and give him a sign in the Hereafter by which he is known. Why, then, does the verse speak of the nose? Al-Farra', quoted by both al-Baghawi and al-Qurtubi, answers that the snout has been singled out for the brand but carries the sense of the face, because part of a thing can express the whole. The darkened face here is a sign of disgrace on that Day. It says nothing about the colour of anyone's skin.",
            "bn": "তৃতীয় দলের চোখ আখিরাতের দিকে। বাগাভী আবুল আলিয়া ও মুজাহিদ থেকে আনেন: আমি তার মুখ কালো করে দেব আর আখিরাতে তাকে এমন এক আলামত দেব যা দিয়ে তাকে চেনা যাবে। তাহলে আয়াতে নাকের কথা কেন? বাগাভী ও কুরতুবী দুজনেই ফাররার উত্তর আনেন: দাগের জন্য আলাদা করে খুরতূমের নাম নেওয়া হয়েছে, তবে এর অর্থ পুরো মুখ, কারণ কোনো জিনিসের অংশ দিয়ে গোটাটাই বোঝানো যায়। এখানে মুখ কালো হওয়া সেদিনের অপমানের আলামত। কারও গায়ের রং নিয়ে এতে কোনো কথা নেই।"
          },
          {
            "en": "Al-Qurtubi sets the verse in a series. In 3:106 faces turn white and faces turn black, and that is one open sign. In 20:102 the criminals are gathered zurqan, blue-eyed in the published English, and that is another. This verse, he says, adds a third: a brand on the nose with fire. He compares 55:41, where the criminals are known by their marks, and credits the explanation to al-Kalbi and others. Each of those verses has its own reflection.",
            "bn": "কুরতুবী আয়াতটিকে একটা ধারায় বসান। ৩:১০৬ আয়াতে কিছু মুখ উজ্জ্বল হয়, কিছু মুখ কালো হয়, এটা এক প্রকাশ্য আলামত। ২০:১০২ আয়াতে অপরাধীদের জড়ো করা হয় যুরকান অবস্থায়, প্রকাশিত ইংরেজি অনুবাদে যার অর্থ নীল চোখ, এটা আরেক আলামত। তিনি বলেন, এ আয়াত যোগ করে তৃতীয়টি: নাকের উপর আগুনের দাগ। তিনি ৫৫:৪১ আয়াতের সঙ্গে মিল দেখান, যেখানে অপরাধীদের চেনা যায় তাদের আলামত দিয়ে। ব্যাখ্যাটির সূত্র হিসেবে তিনি কালবী ও অন্যদের নাম নেন। আয়াতগুলোর প্রতিটির নিজস্ব আলোচনা আছে।"
          },
          {
            "en": "As-Sa'di reads the brand as part of an open punishment, a mark set on what is hardest for the man to bear it on, his face. Ma'arif al-Qur'an says the disgrace will be seen on that Day by the earlier and the later generations. The Muyassar names no time: Allah will put on his nose a mark that never leaves him, as a punishment, so that he stands exposed by it before people. Al-Baghawi closes with ad-Dahhak and al-Kisa'i, who say only, We will sear him on his face.",
            "bn": "সা'দী দাগটিকে দেখেন প্রকাশ্য এক আযাবের অংশ হিসেবে। চিহ্নটা বসে এমন জায়গায়, যেখানে তা সহ্য করা লোকটির পক্ষে সবচেয়ে কঠিন, মানে তার মুখে। মাআরিফুল কুরআন বলে, সেদিন আগের ও পরের সব প্রজন্ম এ অপমান দেখতে পাবে। মুয়াসসার কোনো সময়ের কথা বলে না: আল্লাহ শাস্তি হিসেবে তার নাকে এমন এক চিহ্ন দেবেন যা তাকে ছাড়বে না, যাতে মানুষের সামনে সে লাঞ্ছিত হয়। বাগাভী শেষ করেন দাহহাক ও কিসাঈর কথা দিয়ে, তাঁরা শুধু বলেন: আমি তার মুখে ছ্যাঁকা দেব।"
          }
        ]
      },
      {
        "h": {
          "en": "This World, the Next, Either",
          "bn": "দাগ পড়বে এখানে, না ওখানে"
        },
        "p": [
          {
            "en": "So the commentators do not agree on the time. The Badr report places the brand here; Abu al-'Aliya, Mujahid and Ma'arif al-Qur'an place it there. Al-Qurtubi also relays from Ibn Bahr that it is the harm and humiliation with which Allah tried the man in this world, in his person, his wealth and his family. Ibn Kathir reports that at-Tabari inclined to seeing no obstacle to all of it being joined upon him, in this world and the Hereafter, and he calls that view muttajih, a reasonable view.",
            "bn": "সময় নিয়ে তাফসীরকারেরা তাহলে একমত নন। বদরের বর্ণনা দাগটিকে রাখে এখানে। আবুল আলিয়া, মুজাহিদ আর মাআরিফুল কুরআন রাখে ওখানে। কুরতুবী ইবন বাহরের একটি মতও আনেন: আল্লাহ দুনিয়াতেই লোকটিকে তার শরীর, সম্পদ আর পরিবারে যে দুর্দশা ও লাঞ্ছনা দিয়ে পরীক্ষা করেছেন, দাগ মানে সেটাই। ইবন কাসীর জানান, তাবারীর ঝোঁক এই দিকে যে দুনিয়া ও আখিরাত মিলিয়ে সবগুলোই তার উপর একত্র হতে কোনো বাধা নেই। মতটিকে তিনি বলেন মুত্তাজিহ, মানে যুক্তিসঙ্গত।"
          },
          {
            "en": "One more reading stands apart. Al-Qurtubi relays from an-Nadr ibn Shumayl that khurtum here is a name for wine, and that the verse speaks of a penalty for drinking it. The other commentaries read here do not mention this. Ibn Kathir also relays, through Ibn Abi Hatim, a report raised to the Prophet ﷺ that touches on such a mark. He gives it no grading, so it is only mentioned. None of these commentaries brings a sound hadith that explains what the brand is.",
            "bn": "আরেকটি ব্যাখ্যা সবার থেকে আলাদা। কুরতুবী নাদর ইবন শুমাইল থেকে আনেন, খুরতূম এখানে মদের একটি নাম, আর আয়াতে বলা হচ্ছে মদপানের শাস্তির কথা। এখানে পড়া অন্য তাফসীরগুলোতে এ কথা নেই। ইবন কাসীর ইবন আবী হাতিমের সূত্রে নবী ﷺ-এর নামে বর্ণিত একটি রেওয়ায়েতও আনেন, যাতে এমন চিহ্নের প্রসঙ্গ আছে। তিনি তার কোনো মান বলেননি, তাই এখানে শুধু উল্লেখটুকু থাকল। দাগটা আসলে কী, তা বুঝিয়ে দেয় এমন কোনো সহীহ হাদীস এসব তাফসীরে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "One Man, and No Successor",
          "bn": "একজন লোক, কোনো উত্তরসূরি নয়"
        },
        "p": [
          {
            "en": "Who was he? Al-Qurtubi, still quoting al-Qutabi, says that all of this came down about al-Walid ibn al-Mughira. As-Sa'di names no one at this verse and speaks only of the one in whom these traits were found. The reflection on 68:11 sets out the other name the sources give, and this page does not choose between them. Ibn Kathir places 74:11 to 74:30 beside these verses, where a man given wealth and sons turns away from the same recitation; 74:26 has its own reflection.",
            "bn": "লোকটি কে ছিল? কুরতুবী কুতাবীর কথার সূত্র ধরেই বলেন, এর সবটাই নাযিল হয়েছিল ওয়ালীদ ইবনুল মুগীরার ব্যাপারে। সা'দী এ আয়াতে কারও নাম নেন না, শুধু বলেন তার কথা, যার মধ্যে এসব স্বভাব ছিল। উৎসগুলোতে আরেকটি যে নাম আছে, তা ৬৮:১১ আয়াতের আলোচনায় পাবেন। এ লেখা দুটির কোনোটিকে বেছে নেয় না। ইবন কাসীর এ আয়াতগুলোর পাশে রাখেন ৭৪:১১ থেকে ৭৪:৩০। সেখানেও সম্পদ আর পুত্র পাওয়া এক লোক একই তিলাওয়াত থেকে মুখ ফিরিয়ে নেয়। ৭৪:২৬ আয়াতের আলাদা আলোচনা আছে।"
          },
          {
            "en": "This needs saying plainly. The verse describes what it describes: a man of that time who met the Qur'an with contempt, and what Allah promised him. It licenses nothing against any living person or community. The speaker is We, and the promise is Allah's alone to keep. Nobody is told to shame a neighbour in its name, to give anyone this man's title, or to announce whose face will be dark on that Day. How another person's life will end is known to Allah, and not to us.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: সে সময়ের এক লোক, যে কুরআনের জবাব দিয়েছিল তাচ্ছিল্য দিয়ে, আর আল্লাহ তাকে যা জানিয়ে দিয়েছিলেন। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। এখানে বক্তা আল্লাহ নিজে, আর এ হুঁশিয়ারি পূরণ করাও একমাত্র তাঁরই কাজ। এ আয়াতের নামে প্রতিবেশীকে লজ্জা দিতে, কাউকে এই লোকের উপাধি দিতে, বা সেদিন কার মুখ কালো হবে তা ঘোষণা করতে কাউকে বলা হয়নি। কার জীবন কীভাবে শেষ হবে, তা আল্লাহ জানেন, আমরা জানি না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Face Is Ours to Mark",
          "bn": "কারও মুখে দাগ দেওয়ার অধিকার নেই"
        },
        "p": [
          {
            "en": "Nor does the verse blame a body. The passage condemns oaths, backbiting, hindering good and contempt for revelation, all of them things a man does. A nose, a skin, a scar or a birthmark is none of these, and no one may borrow the word snout to laugh at a face. The Qur'an forbids that in 49:11, where people are told not to ridicule others or call them by offensive names. To mock someone's features with this verse would be to take up the scorn it answers.",
            "bn": "আয়াতটি কারও শরীরকেও দোষ দেয় না। এ অংশ নিন্দা করে কসমবাজি, পেছনে নিন্দা, ভালো কাজে বাধা আর ওহির প্রতি তাচ্ছিল্যকে। এর সবই মানুষের করা কাজ। নাক, গায়ের রং, কাটা দাগ বা জন্মদাগ এর কোনোটিই নয়। শুঁড় শব্দটি ধার করে কারও চেহারা নিয়ে হাসার অধিকার কারও নেই। কুরআন ৪৯:১১ আয়াতে তা নিষেধ করেছে। সেখানে বলা হয়েছে, মানুষ যেন একে অন্যকে বিদ্রূপ না করে, মন্দ নামে না ডাকে। এ আয়াত দিয়ে যে কারও চেহারাকে বিদ্রূপ করে, সে সেই তাচ্ছিল্যই হাতে তুলে নেয়, আয়াতটি যার জবাব।"
          },
          {
            "en": "A general narration, not attached to this verse, stands close to its wording. In Sahih Muslim (2116), Jabir (RA) says: \"The Messenger of Allah ﷺ forbade striking on the face and branding on the face.\" (our translation) The word for branding is al-wasm, from the same root as the verb of 68:16. The published English understands the report to be about animals. If even an animal's face is to be spared, a human face has the stronger claim. What Allah announced for one man was never handed to people to carry out.",
            "bn": "একটি সাধারণ বর্ণনা এ আয়াতের শব্দের খুব কাছাকাছি, যদিও তা এ আয়াতের সঙ্গে যুক্ত নয়। সহীহ মুসলিমে (২১১৬) জাবির (রাঃ) বলেন: \"রাসূলুল্লাহ ﷺ মুখে আঘাত করতে এবং মুখে দাগ দিতে নিষেধ করেছেন।\" (আমাদের অনুবাদ) দাগ দেওয়ার শব্দটি এখানে আল-ওয়াসম, ৬৮:১৬-এর ক্রিয়াটিও একই ধাতুর। প্রকাশিত ইংরেজি অনুবাদ বর্ণনাটিকে পশুর ব্যাপারে ধরে। পশুর মুখকেই যদি রেহাই দিতে হয়, মানুষের মুখের হক তো আরও বেশি। আল্লাহ একজন লোকের ব্যাপারে যা জানিয়েছেন, তা কার্যকর করার ভার মানুষের হাতে কখনো দেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Another Mark, Freely Chosen",
          "bn": "আরেকটি চিহ্ন, নিজের ইচ্ছায়"
        },
        "p": [
          {
            "en": "Al-Qurtubi ends with a thought from Ibn al-'Arabi: the greatest humiliation is that of the face, yet to lower it in obedience to Allah brings lasting good and keeps it from the Fire. For this he points to the Sahih. In al-Bukhari (806), in a long narration from Abu Hurayra (RA), the angels bring out of the Fire people who worshipped Allah alone, knowing them by the traces of prostration, \"for Allah has forbidden the (Hell) fire to eat away those traces.\" Other parts of that narration are told at 45:28 and 78:38.",
            "bn": "কুরতুবী শেষ করেন ইবনুল আরাবীর একটি ভাবনা দিয়ে। সবচেয়ে বড় লাঞ্ছনা মুখের লাঞ্ছনা। অথচ আল্লাহর আনুগত্যে সেই মুখ নিচু করলে তা আনে চিরকালের কল্যাণ, আর জাহান্নামের আগুন থেকে তাকে বাঁচায়। এর প্রমাণে তিনি সহীহ হাদীসের দিকে ইশারা করেন। বুখারীতে (৮০৬) আবু হুরায়রা (রাঃ)-এর দীর্ঘ এক বর্ণনায় আছে, যারা একমাত্র আল্লাহর ইবাদত করত, ফেরেশতারা তাদের জাহান্নাম থেকে বের করে আনবেন সিজদার চিহ্ন দেখে চিনে, \"কারণ আল্লাহ আগুনের জন্য সিজদার চিহ্ন খেয়ে ফেলা হারাম করে দিয়েছেন।\" (আমাদের অনুবাদ) বর্ণনাটির অন্য অংশ আছে ৪৫:২৮ ও ৭৮:৩৮ আয়াতের আলোচনায়।"
          },
          {
            "en": "So the same face can carry two kinds of mark. One is fastened on a man who would not bow to what was recited to him. The other is left by bowing, and 48:29 speaks of it; the reflection there shows that the commentators did not reduce it to a spot on the forehead. The first is imposed, the second is chosen, and it is chosen while there is time. What do I do so often that it is becoming visible? Would I be content to be known by it when nothing is hidden?",
            "bn": "একই মুখ তাহলে দুই রকম চিহ্ন বইতে পারে। একটা সেঁটে দেওয়া হয় এমন লোকের গায়ে, তিলাওয়াত শুনেও যে মাথা নোয়ায়নি। অন্যটা রেখে যায় সিজদা, যার কথা আছে ৪৮:২৯ আয়াতে। সেখানকার আলোচনায় দেখবেন, তাফসীরকারেরা সেটাকে কপালের একটা দাগে সীমাবদ্ধ করেননি। প্রথম চিহ্নটা চাপিয়ে দেওয়া হয়, দ্বিতীয়টা মানুষ নিজে বেছে নেয়, আর বেছে নিতে হয় সময় থাকতেই। কোন কাজটা আমি এত বেশি করি যে তা এখন চোখে পড়তে শুরু করেছে? যেদিন কিছুই গোপন থাকবে না, সেদিন কি ওটা দিয়ে পরিচিত হতে আমি রাজি?"
          }
        ]
      }
    ]
  },
  "68:17": {
    "sections": [
      {
        "h": {
          "en": "The Pronoun Turns Plural",
          "bn": "সর্বনাম যখন বহুবচন হলো"
        },
        "p": [
          {
            "en": "Inna balawnahum kama balawna ashab al-jannah, idh aqsamu la-yasrimunnaha musbihin: indeed, We have tested them as We tested the owners of the garden, when they swore they would cut its fruit in the early morning. The verses just before it, 68:10 to 68:16, drew one man in a run of single words, ending with the promise to brand him on the snout. Here the pronoun changes. It is no longer he but them, and the surah leaves the portrait for a story.",
            "bn": "ইন্না বালাওনাহুম কামা বালাওনা আসহাবাল জান্নাহ, ইয আকসামূ লাইয়াসরিমুন্নাহা মুসবিহীন: আমি এদের পরীক্ষা করেছি, যেমন পরীক্ষা করেছিলাম বাগানের মালিকদের, যখন তারা কসম খেয়েছিল যে ভোরবেলা অবশ্যই এর ফল কেটে নেবে। ঠিক আগের আয়াতগুলো, ৬৮:১০ থেকে ৬৮:১৬, একের পর এক বিশেষণ দিয়ে একজন মানুষের ছবি এঁকেছে। শেষ হয়েছে তার নাকে দাগ দেওয়ার ঘোষণায়। এখানে এসে সর্বনাম বদলে যায়। আর সে নয়, এবার তারা। সূরাটি একজনের ছবি ছেড়ে একটা কাহিনিতে ঢোকে।"
          },
          {
            "en": "Who are they? At-Tabari answers in his first line: the idolaters of Quraysh, whom Allah says He tried and tested. Al-Qurtubi, al-Baghawi and the Muyassar all name the people of Makkah. The sources agree on the listeners. Where they part, as later sections show, is over what the test was. The verse itself names only the comparison: what happened to them is like what happened to a garden's owners, a story the following verses tell in full and which other entries here treat verse by verse.",
            "bn": "এরা কারা? তাবারী প্রথম বাক্যেই জবাব দেন: কুরাইশের মুশরিকরা, যাদের আল্লাহ পরখ করেছেন, পরীক্ষা করেছেন। কুরতুবী, বাগাভী আর মুয়াসসার সবাই বলেন মক্কাবাসীর কথা। শ্রোতা কারা, এ নিয়ে সূত্রগুলো একমত। মতভেদ পরীক্ষাটা কী ছিল, তা নিয়ে, যা পরের অংশগুলোতে আসবে। আয়াত নিজে শুধু তুলনাটুকু বলে: এদের সঙ্গে যা ঘটেছে, তা এক বাগানের মালিকদের সঙ্গে ঘটা ঘটনার মতো। সেই কাহিনি পরের আয়াতগুলো পুরোটা বলে, আর এখানকার অন্য লেখাগুলো আয়াত ধরে ধরে তা আলোচনা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Test, Not a Verdict",
          "bn": "রায় নয়, পরীক্ষা"
        },
        "p": [
          {
            "en": "Balawna is the verb that carries the verse, and it comes twice: We tested them, as We tested. The commentators gloss it with the same small family of words. At-Tabari writes imtahannahum fa-khtabarnahum, We put them to trial and tested them, and repeats imtahanna for the garden's owners. Al-Qurtubi defines it in three words, al-ibtila' al-ikhtibar, trial is testing. Ibn Kathir gives ikhtabarnahum, and al-Baghawi glosses the second balawna with ibtalayna. None of them reads it as punishment.",
            "bn": "আয়াতের ভার বইছে বালাওনা ক্রিয়াটি, আর তা এসেছে দুবার: আমি এদের পরীক্ষা করেছি, যেমন পরীক্ষা করেছিলাম। তাফসীরকারেরা একই গোত্রের কয়েকটি শব্দ দিয়ে এর ব্যাখ্যা দেন। তাবারী লেখেন ইমতাহান্নাহুম ফাখতাবারনাহুম, আমি তাদের যাচাই করেছি, পরখ করেছি। বাগানের মালিকদের বেলায়ও তিনি একই ইমতাহান্না ব্যবহার করেন। কুরতুবী তিনটি শব্দে সংজ্ঞা দেন: আল-ইবতিলা আল-ইখতিবার, অর্থাৎ পরীক্ষা মানে যাচাই। ইবন কাসীর লেখেন ইখতাবারনাহুম, আর বাগাভী দ্বিতীয় বালাওনার অর্থ দেন ইবতালাইনা। তাঁদের কেউই শব্দটিকে শাস্তি অর্থে পড়েন না।"
          },
          {
            "en": "That matters for the whole story. The garden's owners were tested before anything was taken from them. Their test was the garden itself, ripe and ready, and the oath they swore over it. As-Sa'di makes the same point about the deniers of Makkah in a phrase worth keeping: Allah tested them bil-khayr, with good. A test, on this reading, is not yet a verdict. It is the question set before the answer is given, and the answer still belongs to the one being tested.",
            "bn": "গোটা কাহিনির জন্য কথাটা গুরুত্বপূর্ণ। বাগানের মালিকদের কাছ থেকে কিছু কেড়ে নেওয়ার আগেই তাদের পরীক্ষা শুরু হয়েছিল। তাদের পরীক্ষা ছিল বাগানটাই, পাকা ফলে ভরা, কাটার অপেক্ষায়। আর ছিল সেই কসম, যা তারা এর উপর খেয়েছিল। মক্কার অস্বীকারকারীদের সম্পর্কে সা'দীও একই কথা বলেন, আর তাঁর শব্দটা মনে রাখার মতো: আল্লাহ তাদের পরীক্ষা করেছেন বিল-খাইর, অর্থাৎ কল্যাণ দিয়ে। এ পাঠে পরীক্ষা মানে এখনো রায় নয়। এ হলো উত্তর দেওয়ার আগের প্রশ্ন, আর উত্তরটা এখনো যাকে পরীক্ষা করা হচ্ছে তার হাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hunger, Plenty or a Messenger",
          "bn": "ক্ষুধা, প্রাচুর্য নাকি রাসূল"
        },
        "p": [
          {
            "en": "On what the test of Makkah was, the commentators give three answers. The first is hardship. Al-Baghawi writes that Allah tested the people of Makkah bil-qaht wal-ju', with drought and hunger, and the Muyassar says the same in its own words. Al-Qurtubi tells it as a sequence. We gave them wealth, he paraphrases, so that they would be grateful, not insolent; when they grew insolent and took Muhammad ﷺ as an enemy, We tried them with hunger and drought, as We tried the people of the garden.",
            "bn": "মক্কার পরীক্ষা কী ছিল, এ প্রশ্নে তাফসীরকারেরা তিনটি জবাব দেন। প্রথম জবাব কষ্ট। বাগাভী লেখেন, আল্লাহ মক্কাবাসীকে পরীক্ষা করেছেন বিল-কাহতি ওয়াল-জূ', অর্থাৎ খরা আর ক্ষুধা দিয়ে। মুয়াসসারও নিজের ভাষায় একই কথা বলে। কুরতুবী বিষয়টা সাজান ধাপে ধাপে। তাঁর ব্যাখ্যায় আল্লাহ যেন বলছেন: আমি তাদের সম্পদ দিয়েছিলাম, যাতে তারা শোকর করে, দম্ভ না করে। যখন তারা দম্ভ করল আর মুহাম্মাদ ﷺ-এর সঙ্গে শত্রুতা শুরু করল, তখন আমি তাদের ক্ষুধা আর খরা দিয়ে পরীক্ষা করলাম, যেমন পরীক্ষা করেছিলাম বাগানের লোকদের।"
          },
          {
            "en": "The second answer is ease. As-Sa'di reads the test as good things granted and time allowed: Allah gave these deniers respite and supplied them with wealth, children, long life and the like, whatever suited their desires. This was not, he says, because they were honoured before Him; it may have been istidraj, a drawing-on by degrees from where they do not perceive. Their being deceived by it, he adds, matches the deception of the garden's owners. The list echoes 68:14, where wealth and children were the man's ground for pride.",
            "bn": "দ্বিতীয় জবাব স্বাচ্ছন্দ্য। সা'দী পরীক্ষাটাকে পড়েন কল্যাণ দান আর সময় দেওয়া হিসেবে। তাঁর ভাষায়, আল্লাহ এই অস্বীকারকারীদের অবকাশ দিয়েছেন, সম্পদ, সন্তান, দীর্ঘ আয়ু আর এ রকম আরও যা তাদের মনমতো, তা দিয়ে তাদের ভরিয়ে দিয়েছেন। তিনি বলেন, এটা আল্লাহর কাছে তাদের মর্যাদার কারণে নয়। হতে পারে এ ছিল ইসতিদরাজ, অর্থাৎ এমনভাবে ধীরে ধীরে টেনে নেওয়া যে তারা টেরই পায় না। তিনি যোগ করেন, এতে তাদের ধোঁকা খাওয়া বাগানের মালিকদের ধোঁকা খাওয়ার মতোই। তালিকাটা ৬৮:১৪ আয়াতের কথা মনে করিয়ে দেয়, যেখানে সম্পদ আর সন্তান ছিল সেই লোকটির অহংকারের ভিত্তি।"
          },
          {
            "en": "The third answer is a gift of another kind. Ibn Kathir calls the story a parable Allah struck for the disbelievers of Quraysh, over the great mercy He gave them and the immense blessing He granted: His sending Muhammad ﷺ to them. They met it, he says, with denial, rejection and war. On this reading the test was the Messenger himself. Each answer has its holders, and nothing in the fetched texts settles between them; this article leaves the three side by side, as the sources do.",
            "bn": "তৃতীয় জবাব অন্য রকম এক দান। ইবন কাসীর কাহিনিটিকে বলেন কুরাইশের কাফিরদের জন্য আল্লাহর দেওয়া উপমা। আল্লাহ তাদের বিরাট রহমত দিয়েছিলেন, বিশাল নিয়ামত দিয়েছিলেন: তাদের কাছে মুহাম্মাদ ﷺ-কে পাঠিয়েছিলেন। তাঁর ভাষায়, তারা এর জবাব দিয়েছিল অস্বীকার, প্রত্যাখ্যান আর যুদ্ধ দিয়ে। এ পাঠে পরীক্ষাটা ছিল রাসূল নিজেই। প্রতিটি জবাবের পক্ষে বলার লোক আছেন, আর এখানে আনা তাফসীরগুলোর কোনোটিই তিনটির মধ্যে ফয়সালা করে না। এ লেখাও তিনটিকে পাশাপাশি রেখে দেয়, যেমন সূত্রগুলো রেখেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Readings in Ma'arif",
          "bn": "মাআরিফুল কুরআনের দুই পাঠ"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an holds two of these answers at once. It first reads the test as favour: the greatest favour upon the Makkans was the coming of the Messenger ﷺ, and besides this their trade flourished and they prospered, a test of whether they would be grateful and believe, or persist in denial. If they persisted, they should take a lesson from the garden's owners. This reading, it says, holds even if the verses are Makkan. It then adds that most commentators take them to be Madani.",
            "bn": "মাআরিফুল কুরআন এই জবাবগুলোর দুটিকে একসঙ্গে ধরে রাখে। প্রথমে পরীক্ষাটাকে পড়ে অনুগ্রহ হিসেবে। মক্কাবাসীর উপর সবচেয়ে বড় অনুগ্রহ ছিল রাসূল ﷺ-এর আগমন। তার উপর তাদের ব্যবসা জমজমাট ছিল, তারা সচ্ছল ছিল। এ ছিল পরীক্ষা, তারা শোকর করে ঈমান আনে, নাকি জেদ ধরে অস্বীকারেই থেকে যায়। অস্বীকারে থাকলে বাগানের মালিকদের কাহিনি থেকে শিক্ষা নেওয়া উচিত। গ্রন্থটি বলে, আয়াতগুলোকে মাক্কী ধরলেও এই ব্যাখ্যা খাটে। এরপর যোগ করে, বেশিরভাগ তাফসীরকার এগুলোকে মাদানী মনে করেন।"
          },
          {
            "en": "On that Madani reading, Ma'arif says, the test meant here is a terrible famine that gripped Makkah for several years after the Prophet ﷺ prayed against its people, until they ate carrion and the leaves of trees and begged him to pray for relief, and it places this after the migration. It names no collection for the account. Whether the verses are Makkan or Madani is Ma'arif's claim to make, and this article reports it as Ma'arif's without settling it.",
            "bn": "মাআরিফুল কুরআন বলে, মাদানী পাঠে এখানে যে পরীক্ষার কথা, তা এক ভয়াবহ দুর্ভিক্ষ। নবী ﷺ মক্কাবাসীর বিরুদ্ধে দোয়া করার পর সেই দুর্ভিক্ষ কয়েক বছর মক্কাকে চেপে ধরে রেখেছিল। মানুষ মরা পশু আর গাছের পাতা খেতে বাধ্য হয়েছিল, শেষে তারা নবী ﷺ-এর কাছে মুক্তির দোয়া চেয়ে মিনতি করেছিল। গ্রন্থটি ঘটনাটিকে হিজরতের পরে স্থাপন করে, তবে কোনো হাদিসগ্রন্থের নাম দেয় না। আয়াতগুলো মাক্কী না মাদানী, এ দাবি মাআরিফুল কুরআনের। এ লেখা দাবিটি তাদের নামেই জানায়, কোনো ফয়সালা দেয় না।"
          },
          {
            "en": "A famine of this kind is recorded in Sahih al-Bukhari (1007), from 'Abdullah ibn Mas'ud (RA), in a narration that is not attached to this verse and does not mention the garden. When the Prophet ﷺ saw the people turning away from Islam, he said: O Allah! Send (famine) years on them for (seven years) like the seven years (of famine during the time) of (Prophet) Joseph. The narration ties the event to 44:10, not to 68:17, and gives no date; nothing here builds on it beyond that.",
            "bn": "এ ধরনের এক দুর্ভিক্ষের কথা আছে সহীহ বুখারীতে (১০০৭), আবদুল্লাহ ইবন মাসঊদ (রাঃ)-এর বর্ণনায়। তবে বর্ণনাটি এ আয়াতের সঙ্গে যুক্ত নয়, বাগানের কথাও এতে নেই। নবী ﷺ যখন দেখলেন মানুষ ইসলাম থেকে মুখ ফিরিয়ে নিচ্ছে, তিনি বললেন: হে আল্লাহ! ইউসুফ (আঃ)-এর সময়ের দুর্ভিক্ষের সাতটি বছরের মতো সাতটি বছর এদের উপর পাঠাও। বর্ণনাটি ঘটনাটিকে যুক্ত করেছে ৪৪:১০ আয়াতের সঙ্গে, ৬৮:১৭ আয়াতের সঙ্গে নয়, আর কোনো সময়ও উল্লেখ করেনি। এর বাইরে এ লেখা এর উপর কিছু দাঁড় করায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Story Its Hearers Knew",
          "bn": "শ্রোতাদের চেনা কাহিনি"
        },
        "p": [
          {
            "en": "Why this garden? Al-Qurtubi gives a short answer in passing. The comparison is with ahl al-jannah al-ma'ruf khabaruha 'indahum, the people of the garden whose story was known among them. It lay, he says, in the land of Yemen, near them, some farsakhs from San'a', and it is also said two. A comparison works best when the listener already holds one half of it. The Makkans were not handed a distant tale; they were reminded of one they already knew, from a land near them.",
            "bn": "এই বাগানই কেন? কুরতুবী প্রসঙ্গক্রমে ছোট্ট একটা জবাব দেন। তুলনাটা আহলুল জান্নাতিল মা'রূফি খাবারুহা ইনদাহুম-এর সঙ্গে, অর্থাৎ সেই বাগানের লোকদের সঙ্গে, যাদের খবর এদের কাছে জানা ছিল। তাঁর ভাষায়, বাগানটি ছিল ইয়েমেনে, এদের কাছাকাছি, সানআ থেকে কয়েক ফারসাখ দূরে। এ-ও বলা হয়, দুই ফারসাখ। তুলনা সবচেয়ে কাজ করে, যখন শ্রোতার হাতে আগে থেকেই তার একটা দিক থাকে। মক্কাবাসীকে দূর দেশের কোনো গল্প শোনানো হয়নি। তাদের মনে করিয়ে দেওয়া হয়েছে তাদেরই জানা এক কাহিনি, কাছের এক দেশের।"
          },
          {
            "en": "The reports about the place are relayed, not settled. Al-Baghawi gives one from Ibn Abbas (RA), through Muhammad ibn Marwan and al-Kalbi: an orchard in Yemen called ad-Darawan, two farsakhs short of San'a'. Al-Qurtubi also reports, with the words it is said, that its owners lived a little after 'Isa (AS) was raised. Ma'arif al-Qur'an mentions others who place it in Abyssinia and says the owners were of the People of the Book. The verse names none of this, and the entries on 68:24 and 68:26 set the details out.",
            "bn": "জায়গাটি নিয়ে বর্ণনাগুলো শুধু উদ্ধৃত হয়েছে, মীমাংসা হয়নি। বাগাভী ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা আনেন, মুহাম্মাদ ইবন মারওয়ান ও কালবীর সূত্রে: ইয়েমেনে আদ-দারওয়ান নামে এক বাগান, সানআর দুই ফারসাখ আগে। কুরতুবীও 'বলা হয়' কথাটি দিয়ে জানান, বাগানের মালিকেরা ছিল ঈসা (আঃ)-কে তুলে নেওয়ার কিছু পরের লোক। মাআরিফুল কুরআন উল্লেখ করে, কেউ কেউ বাগানটিকে হাবশায় বলেছেন, আর মালিকেরা ছিল আহলে কিতাবের লোক। আয়াত এর কোনোটিই বলে না। বিস্তারিত আছে ৬৮:২৪ ও ৬৮:২৬ আয়াতের লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Finding the Point of Likeness",
          "bn": "মিলটা কোথায়"
        },
        "p": [
          {
            "en": "Kama, as, joins two peoples, and each commentator finds the likeness in a different place. For as-Sa'di it lies in self-deception. The garden's owners, partners in it, saw its fruit bloom and its trees ripen, and the time of cutting arrive. They were certain it was in their hands and under their command, with nothing to stop them, and so they swore without exception. They did not know, he says, that Allah was lying in wait. The deniers were deceived by their plenty in the same way.",
            "bn": "কামা, অর্থাৎ যেমন, শব্দটি দুই জাতিকে জুড়ে দেয়, আর প্রত্যেক তাফসীরকার মিলটা খোঁজেন ভিন্ন জায়গায়। সা'দীর কাছে মিলটা আত্মপ্রবঞ্চনায়। বাগানের মালিকেরা ছিল এর অংশীদার। তারা দেখল ফল ঝলমল করছে, গাছ পেকে উঠেছে, কাটার সময় এসে গেছে। তারা নিশ্চিত হয়ে গেল, বাগান তাদের হাতের মুঠোয়, তাদের হুকুমের অধীন, আটকানোর কেউ নেই। তাই তারা কোনো ব্যতিক্রম না রেখেই কসম খেল। তাঁর ভাষায়, তারা জানত না যে আল্লাহ ওত পেতে আছেন। অস্বীকারকারীরাও নিজেদের প্রাচুর্যে ঠিক এভাবেই ধোঁকা খেয়েছিল।"
          },
          {
            "en": "For al-Qurtubi the likeness lies in a right withheld. The garden belonged to a man who paid Allah's due from it; when he died it passed to his sons, who kept its good from people and were miserly with Allah's right in it, and Allah destroyed it in a way they could not ward off. The Makkans, in his paraphrase, were given wealth to be grateful and grew insolent instead. In both, what was given carried a claim, and the claim was refused.",
            "bn": "কুরতুবীর কাছে মিলটা আটকে রাখা হকে। বাগানটি ছিল এমন এক মানুষের, যিনি এ থেকে আল্লাহর হক আদায় করতেন। তিনি মারা গেলে বাগান গেল তাঁর ছেলেদের হাতে। তারা মানুষকে এর কল্যাণ থেকে বঞ্চিত করল, এতে আল্লাহর যে হক ছিল, তাতে কৃপণতা করল। ফলে আল্লাহ বাগানটি এমনভাবে ধ্বংস করলেন যে তারা ঠেকাতে পারল না। তাঁর ব্যাখ্যায় মক্কাবাসীকেও সম্পদ দেওয়া হয়েছিল শোকরের জন্য, তারা উল্টো দম্ভ করল। দুই ক্ষেত্রেই যা দেওয়া হয়েছিল, তার উপর একটা দাবি ছিল, আর সেই দাবি অস্বীকার করা হয়েছিল।"
          },
          {
            "en": "Ibn Kathir draws the line between a mercy and its refusal. The Quraysh were sent the Messenger and answered with denial; the garden's owners, he says, swore to cut the fruit by night so that no poor person or beggar would know of them, the whole crop would stay theirs and they would give none of it in charity. On each reading the two halves meet at the same point: a gift held as though no one else had a share in it, not even its Giver.",
            "bn": "ইবন কাসীর রেখা টানেন রহমত আর তা প্রত্যাখ্যানের মাঝে। কুরাইশের কাছে রাসূল পাঠানো হয়েছিল, তারা অস্বীকার দিয়ে জবাব দিল। আর বাগানের মালিকেরা, তাঁর ভাষায়, কসম খেয়েছিল রাতেই ফল কেটে নেবে, যাতে কোনো গরিব বা ভিক্ষুক তাদের টের না পায়, পুরো ফসল তাদের থাকে, আর এ থেকে কিছুই সদকা করতে না হয়। প্রতিটি পাঠেই দুই দিক মেলে একই বিন্দুতে: এমন এক দান, যা আঁকড়ে রাখা হয়েছে যেন এতে আর কারও কোনো ভাগ নেই, এমনকি দাতারও না।"
          }
        ]
      },
      {
        "h": {
          "en": "Cutting at the Edge of Dawn",
          "bn": "ভোরের মুখে ফল কাটা"
        },
        "p": [
          {
            "en": "Idh aqsamu la-yasrimunnaha: when they swore they would surely cut it. Al-Qurtubi explains the verb. As-sarm is cutting; it is said sarama al-'idhq 'an al-nakhla, he cut the date cluster from the palm, and asrama al-nakhl, the palms are ready for cutting, as it is said that the colt is ready to ride or the crop is ready to reap. The word itself tells the hearer the season: the fruit was ripe, and nothing but the owners' hands stood between it and the basket.",
            "bn": "ইয আকসামূ লাইয়াসরিমুন্নাহা: যখন তারা কসম খেল, অবশ্যই তারা এর ফল কেটে নেবে। কুরতুবী ক্রিয়াটির ব্যাখ্যা দেন। আস-সারম মানে কেটে ফেলা। বলা হয় সারামাল ইযকা আনিন নাখলাহ, সে খেজুর গাছ থেকে কাঁদিটা কেটে নিল। আবার বলা হয় আসরামান নাখল, অর্থাৎ খেজুর গাছ কাটার উপযুক্ত হয়েছে। ঠিক যেমন বলা হয়, ঘোড়ার বাচ্চাটা চড়ার উপযুক্ত হয়েছে, কিংবা ফসল কাটার সময় হয়েছে। শব্দটাই শ্রোতাকে মৌসুমটা জানিয়ে দেয়। ফল পেকে গেছে, আর ঝুড়ি পর্যন্ত পৌঁছাতে মাঝখানে শুধু মালিকদের হাত বাকি।"
          },
          {
            "en": "Musbihin, at the coming of morning, fixes the hour, and the sources tilt it toward darkness. At-Tabari keeps it plain: they swore to cut the fruit idha asbahu, when they woke into morning. The Muyassar adds early, mubakkirin. Al-Baghawi and al-Qurtubi, in reports from Ibn Abbas (RA), put the hour bi-sudfatin min al-layl, in the last dimness of night, before the poor could notice, and Ibn Kathir's paraphrase says laylan, by night. The hour was chosen for the people it would leave out.",
            "bn": "মুসবিহীন, অর্থাৎ সকাল হতেই, শব্দটা সময় বেঁধে দেয়, আর সূত্রগুলো সেই সময়টাকে অন্ধকারের দিকে ঠেলে দেয়। তাবারী সোজা কথায় রাখেন: তারা কসম খেয়েছিল ফল কাটবে ইযা আসবাহূ, যখন সকাল হবে। মুয়াসসার যোগ করে মুবাক্কিরীন, অর্থাৎ খুব ভোরে। বাগাভী ও কুরতুবী ইবন আব্বাস (রাঃ)-এর বর্ণনায় সময়টা বলেন বিসুদফাতিম মিনাল লাইল, রাতের শেষ আবছায়ায়, যাতে মিসকীনরা টের না পায়। আর ইবন কাসীরের ব্যাখ্যায় শব্দটা লাইলান, অর্থাৎ রাতে। সময়টা বাছা হয়েছিল তাদের কথা ভেবে, যাদের বাইরে রাখা হবে।"
          },
          {
            "en": "The Muyassar states the aim in one clause: so that none but they would eat of it, not the needy nor any like them. What they left out of the oath belongs to the next verse, 68:18, and what came upon the garden while they slept is told at 68:19. Al-Qurtubi also draws a ruling here on sharing a harvest with those present, tied to 6:141, and weighs a reported ban on reaping at night; 68:24 sets both out, and they are not repeated here.",
            "bn": "মুয়াসসার উদ্দেশ্যটা এক বাক্যে বলে দেয়: যাতে তারা ছাড়া আর কেউ, মিসকীন বা তাদের মতো কেউ, এ থেকে খেতে না পায়। কসমে তারা কী বাদ দিয়েছিল, তা পরের আয়াত ৬৮:১৮-এর বিষয়। আর তারা ঘুমিয়ে থাকার সময় বাগানের উপর কী নেমে এসেছিল, তা বলা হয়েছে ৬৮:১৯ আয়াতে। কুরতুবী এখানে উপস্থিত লোকদের ফসলের ভাগ দেওয়ার একটি বিধানও টানেন, যা ৬:১৪১ আয়াতের সঙ্গে যুক্ত। রাতে ফসল কাটা নিষেধের এক বর্ণনাও তিনি বিচার করেন। দুটিই ৬৮:২৪ আয়াতের লেখায় আছে, এখানে আর পুনরাবৃত্তি করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "What My Blessings Are Asking",
          "bn": "নিয়ামতগুলো আমাকে কী জিজ্ঞেস করে"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse compares one people to another: the deniers of Makkah who first heard it, and the owners of one garden in a story. It describes what the text describes and licenses nothing against any living person or community. It gives no reader the right to read a famine, a failed harvest or a lost business today as proof against a people or a neighbour. None of the commentaries fetched for this verse attaches a sound hadith to it, and the famine narration above is not about this verse.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি এক জাতিকে আরেক জাতির সঙ্গে তুলনা করে: মক্কার সেই অস্বীকারকারীরা, যারা প্রথম এটি শুনেছিল, আর এক কাহিনির একটি বাগানের মালিকেরা। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। জীবিত কোনো ব্যক্তি বা জনগোষ্ঠীর বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। আজকের কোনো দুর্ভিক্ষ, নষ্ট ফসল বা ডুবে যাওয়া ব্যবসাকে কোনো জাতি বা প্রতিবেশীর বিরুদ্ধে প্রমাণ হিসেবে পড়ার অধিকার এটি কোনো পাঠককে দেয় না। এ আয়াতের জন্য আনা তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো সহীহ হাদিস যুক্ত করেনি, আর উপরের দুর্ভিক্ষের বর্ণনাটি এ আয়াত নিয়ে নয়।"
          },
          {
            "en": "What the verse hands the reader is a question about himself. Whichever reading one follows, the first listeners were tested by what they were given or by what was taken, and the garden's owners by a harvest they thought was already theirs. Most of us hold something of the kind: an income, health, a family, a plan for tomorrow sealed in our minds as firmly as an oath. The verse asks what each of these is testing in me, and whether I am answering with gratitude or with certainty that it is mine.",
            "bn": "আয়াতটি পাঠকের হাতে তুলে দেয় নিজের সম্পর্কে একটা প্রশ্ন। যে পাঠই ধরা হোক, প্রথম শ্রোতাদের পরীক্ষা হয়েছিল যা দেওয়া হয়েছিল তা দিয়ে, কিংবা যা কেড়ে নেওয়া হয়েছিল তা দিয়ে। আর বাগানের মালিকদের পরীক্ষা হয়েছিল এমন এক ফসল দিয়ে, যাকে তারা আগেই নিজেদের ভেবে বসেছিল। আমাদের বেশিরভাগের হাতেই এমন কিছু আছে: আয়, সুস্থতা, পরিবার, কিংবা আগামীকালের এমন পরিকল্পনা, যা মনে কসমের মতো পাকা হয়ে আছে। আয়াতটি জিজ্ঞেস করে, এগুলোর প্রত্যেকটি আমার ভেতরে কী পরীক্ষা করছে, আর আমি জবাব দিচ্ছি শোকর দিয়ে, নাকি এই নিশ্চয়তা দিয়ে যে এসব আমারই।"
          }
        ]
      }
    ]
  },
  "68:19": {
    "sections": [
      {
        "h": {
          "en": "A Visitor Who Came Round",
          "bn": "যে চারপাশ ঘুরে এল"
        },
        "p": [
          {
            "en": "Fa-tafa 'alayha ta'ifun min rabbika wa hum na'imun: so there came round it a ta'if from your Lord while they were asleep. The verse has seven Arabic words, and the fa at its head ties them to what came just before. In 68:17 the owners of a garden swore they would cut its fruit in the early morning, and 68:18 adds that they made no exception. This verse answers the oath before the morning it named had come. The garden is the object of the verb, and the owners appear only at the end, asleep.",
            "bn": "ফাতাফা আলাইহা তাইফুম মির রব্বিকা ওয়া হুম নাইমূন: অতঃপর তোমার রবের পক্ষ থেকে এক তাইফ তার চারপাশ ঘুরে গেল, আর তারা তখন ঘুমিয়ে। আরবিতে আয়াতটি সাতটি শব্দের। শুরুর ফা অক্ষরটি একে বেঁধে রেখেছে আগের কথার সঙ্গে। ৬৮:১৭ আয়াতে এক বাগানের মালিকেরা কসম খেয়েছিল, ভোর হতেই তারা বাগানের ফল কেটে নেবে। ৬৮:১৮ আয়াত যোগ করে, তারা কোনো ব্যতিক্রম রাখেনি। কসমে যে সকালের কথা ছিল, সেই সকাল আসার আগেই এ আয়াত কসমের জবাব দিয়ে দেয়। ক্রিয়ার লক্ষ্য বাগান। মালিকেরা আসে একেবারে শেষে, ঘুমন্ত অবস্থায়।"
          },
          {
            "en": "Tafa and ta'if come from the same root, and the verb means to go round something, so the verse sets the doer beside his own deed: there went round it a goer-round. At-Tabari paraphrases with a different night word. Taraqa jannata ha'ula'i al-qawmi laylan tariqun min amri Allah: a night-comer from the command of Allah came upon these people's garden by night, while they slept. Ma'arif al-Qur'an keeps the motion instead. It renders the word a whirl, a whirl of calamity, through which Divine punishment overtook the garden in a sudden and swift sweep.",
            "bn": "তাফা আর তাইফ একই ধাতুর শব্দ। ক্রিয়াটির অর্থ কোনো কিছুর চারপাশে ঘোরা। তাই আয়াতে কাজ আর কর্তা পাশাপাশি বসেছে: ঘুরে গেল এক ঘূর্ণনকারী। তাবারী ব্যাখ্যা করেন রাতের আরেকটি শব্দ দিয়ে। তারাকা জান্নাতা হাউলাইল কাওমি লাইলান তারিকুম মিন আমরিল্লাহ: আল্লাহর হুকুম থেকে এক নিশি-আগন্তুক রাতের বেলায় এ লোকদের বাগানে হানা দিল, আর তারা তখন ঘুমিয়ে। মাআরিফুল কুরআন বরং ঘোরার ছবিটাই ধরে রাখে। শব্দটিকে সে বলে এক ঘূর্ণি, বিপদের ঘূর্ণি। তার ভেতর দিয়ে আল্লাহর শাস্তি হঠাৎ, দ্রুত এক ঝাপটায় গোটা বাগানকে গ্রাস করে নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Kept for Night",
          "bn": "রাতের জন্য রাখা শব্দ"
        },
        "p": [
          {
            "en": "Several of the commentators stop on a point of usage before they say what the ta'if was. At-Tabari states it outright: in the speech of the Arabs a ta'if comes only by night and never by day. Al-Qurtubi gives the same rule in a short line and credits it to al-Farra', and al-Baghawi writes it into his own gloss, saying the ta'if is only by night. As-Sa'di does not state the rule, but his paraphrase carries it all the same: a punishment that came down on the garden by night.",
            "bn": "তাইফটা কী ছিল, সে কথায় যাওয়ার আগে কয়েকজন তাফসীরকার শব্দের ব্যবহার নিয়ে থামেন। তাবারী সোজাসুজি বলেন, আরবদের ভাষায় তাইফ আসে কেবল রাতে, দিনে কখনো নয়। কুরতুবী একই নিয়ম ছোট্ট এক লাইনে বলেন এবং কথাটা ফাররার বলে উল্লেখ করেন। বাগাভী নিয়মটা নিজের ব্যাখ্যার ভেতরেই বসিয়ে দেন: তাইফ কেবল রাতেই হয়। সা'দী নিয়মটা আলাদা করে বলেন না। তবু তাঁর ব্যাখ্যায় কথাটা থেকেই যায়: এক শাস্তি, যা রাতের বেলায় বাগানের উপর নেমে এসেছিল।"
          },
          {
            "en": "At-Tabari does not hide the exception. People do say atafa biha naharan, I came round it by day, and he cites a line of verse that al-Farra' reported Abu al-Jarrah reciting to him: I came round it by day, not by night, while its owner was kept busy seeking young ewes. The editor's note in the printed text quotes al-Farra' directly. The Arabs have used the word of the day, he says, but the day is not its place. The rule is about where the word belongs, and the verse uses it where it belongs.",
            "bn": "ব্যতিক্রমটাও তাবারী লুকান না। লোকে বলে বৈকি, আতাফতু বিহা নাহারান, অর্থাৎ দিনের বেলায় আমি তার চারপাশে ঘুরে এলাম। এর প্রমাণে তিনি একটি কবিতার চরণ আনেন। ফাররা জানিয়েছেন, আবুল জাররাহ তাঁকে চরণটি শুনিয়েছিলেন: দিনের বেলায় তার চারপাশে ঘুরে এলাম, রাতে নয়, আর তার মালিক তখন মাদি ভেড়ার বাচ্চা খুঁজতে ব্যস্ত। ছাপা গ্রন্থের সম্পাদকীয় টীকায় ফাররার নিজের কথা উদ্ধৃত আছে। আরবরা দিনের বেলাতেও শব্দটা ব্যবহার করেছে, তবে দিন তার আসল জায়গা নয়। অর্থাৎ নিয়মটা শব্দের আসল জায়গা নিয়ে। আর আয়াত শব্দটিকে বসিয়েছে ঠিক সেই জায়গাতেই।"
          }
        ]
      },
      {
        "h": {
          "en": "What Came, in Their Words",
          "bn": "কী এসেছিল, তাঁদের ভাষায়"
        },
        "p": [
          {
            "en": "Then comes the question of what the ta'if was, and here the sources give several answers. At-Tabari reports Ibn Abbas (RA) by two chains, with nearly the same wording each time: it was a command from among the commands of Allah, amrun min amri Allah, and the second chain adds, while they were asleep. Al-Qurtubi carries Ibn Abbas (RA) in a shorter form, a command from your Lord, and sets beside it the gloss of Qatada: 'adhabun min rabbika, a punishment from your Lord. The first names its source and leaves its form open; the second names it by its effect.",
            "bn": "এরপর প্রশ্ন, তাইফটা আসলে কী ছিল। এখানে সূত্রগুলো একাধিক জবাব দেয়। তাবারী দুটি সনদে ইবন আব্বাস (রাঃ)-এর কথা আনেন, দুবারই প্রায় একই ভাষায়: এটি ছিল আল্লাহর হুকুমগুলোর মধ্যে এক হুকুম, আমরুম মিন আমরিল্লাহ। দ্বিতীয় সনদে যোগ হয়েছে, আর তারা তখন ঘুমিয়ে ছিল। কুরতুবী ইবন আব্বাস (রাঃ)-এর কথা আনেন আরও ছোট আকারে, তোমার রবের এক হুকুম। পাশে রাখেন কাতাদার ব্যাখ্যা: আযাবুম মির রব্বিকা, তোমার রবের পক্ষ থেকে এক আযাব। প্রথম ব্যাখ্যা বলে দেয় কোথা থেকে এসেছে, আকারটা খোলা রাখে। দ্বিতীয়টি তাকে চেনায় তার পরিণাম দিয়ে।"
          },
          {
            "en": "Al-Qurtubi records two more, and both are pictures. The first, introduced with qila, it is said, makes the ta'if Jibril (AS), and al-Qurtubi points back to what he mentioned earlier in his commentary, a passage that was not consulted for this verse. The second is the gloss of Ibn Jurayj: 'unuqun min narin kharaja min wadi Jahannam, a neck of fire that came out of a valley of Jahannam. Al-Qurtubi lists the glosses in sequence without ranking them, nothing in the text consulted here decides between them, and none is chosen here.",
            "bn": "কুরতুবী আরও দুটি মত লিখে রাখেন, আর দুটোই ছবির মতো। প্রথমটি আসে কীলা, অর্থাৎ বলা হয়, শব্দ দিয়ে। এ মতে তাইফ ছিলেন জিবরীল (আঃ)। কুরতুবী এখানে তাঁর তাফসীরের আগের এক জায়গায় বলা কথার দিকে ইঙ্গিত করেন। সে অংশ এ আয়াতের জন্য সংগ্রহ করা হয়নি। দ্বিতীয়টি ইবন জুরাইজের ব্যাখ্যা: উনুকুম মিন নারিন খারাজা মিন ওয়াদি জাহান্নাম, জাহান্নামের এক উপত্যকা থেকে বেরিয়ে আসা আগুনের এক গলা। কুরতুবী মতগুলো পরপর সাজিয়ে দেন, কোনোটিকে আগে-পিছে করেন না। সংগৃহীত লেখায় এদের মধ্যে মীমাংসার কিছু নেই, তাই এখানেও কোনোটি বেছে নেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Fire, Blight or Ruin",
          "bn": "আগুন, আপদ, না সর্বনাশ"
        },
        "p": [
          {
            "en": "Other commentators name the form outright. Al-Baghawi glosses ta'if as 'adhab, a punishment, and says that this ta'if was a fire that came down from the sky and burnt the garden. The Muyassar, which treats this verse together with the next, gives the same picture: Allah sent down upon it a fire that burnt it by night while they slept. Ma'arif al-Qur'an mentions fire more cautiously, as what some narratives report, a fire which burnt every standing crop. What the garden looked like by morning belongs to 68:20, and is left to that verse here.",
            "bn": "অন্য তাফসীরকারেরা আকারটাও নাম ধরে বলেন। বাগাভী তাইফের অর্থ করেন আযাব, অর্থাৎ শাস্তি। তিনি বলেন, এই তাইফ ছিল আকাশ থেকে নামা আগুন, যা বাগান পুড়িয়ে দিয়েছিল। মুয়াসসার এ আয়াত আর পরের আয়াত একসঙ্গে ব্যাখ্যা করে, আর ছবিটা একই দেয়: আল্লাহ বাগানের উপর আগুন নাজিল করলেন, যা রাতের বেলায় তা পুড়িয়ে দিল, আর তারা তখন ঘুমিয়ে। মাআরিফুল কুরআন আগুনের কথা বলে আরও সাবধানে, কিছু বর্ণনায় যা এসেছে সেভাবে: এমন আগুন, যা দাঁড়িয়ে থাকা সব ফসল জ্বালিয়ে দেয়। সকালে বাগানটা দেখতে কেমন হয়েছিল, সে কথা ৬৮:২০ আয়াতের। তাই এখানে তা সেই আয়াতের জন্যই রেখে দেওয়া হলো।"
          },
          {
            "en": "Ibn Kathir's Arabic comment is a single sentence, and it is less specific: asabatha afatun samawiyya, a heavenly blight struck it. The word afa names a blight or bane, and samawiyya places its source above, without saying whether it was fire. As-Sa'di likewise names no form. For him it was a punishment that came down by night, fa-abadaha wa atlafaha, and it wiped the garden out and destroyed it. So the readings run from fire, named by al-Baghawi and the Muyassar, to a punishment or blight whose form is left unsaid, and the verse itself names no form.",
            "bn": "ইবন কাসীরের আরবি মন্তব্য মাত্র এক বাক্যের, আর তা কম নির্দিষ্ট: আসাবাতহা আফাতুন সামাবিয়্যা, আসমানি এক আপদ বাগানে আঘাত হানল। আফা মানে আপদ বা বালা। সামাবিয়্যা শব্দটি জানিয়ে দেয় তা এসেছে উপর থেকে, কিন্তু আগুন ছিল কি না, তা বলে না। সা'দীও কোনো আকারের নাম করেন না। তাঁর মতে এক আযাব রাতের বেলায় নেমে এসেছিল, ফাআবাদাহা ওয়া আতলাফাহা, আর তা বাগানকে নিশ্চিহ্ন ও বরবাদ করে দিল। ফলে ব্যাখ্যাগুলোর একদিকে আগুন, যার নাম করেন বাগাভী আর মুয়াসসার। অন্যদিকে এমন আযাব বা আপদ, যার আকার বলা হয়নি। আয়াত নিজেও কোনো আকারের নাম করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Sent, Not Happened Upon",
          "bn": "পাঠানো, আপনা থেকে নয়"
        },
        "p": [
          {
            "en": "Min rabbika, from your Lord, is where the sources meet beneath their differences. The gloss of Ibn Abbas (RA) in at-Tabari makes the ta'if a command of Allah, and at-Tabari's own paraphrase calls it a night-comer min amri Allah. Al-Baghawi brings his fire down from the sky, Ibn Kathir calls the blight heavenly, and the Muyassar makes Allah the subject of the verb: fa-anzala Allah, so Allah sent down. Whatever form each gives it, none of them treats the loss as weather that happened to fall on that night. The phrase makes it something sent.",
            "bn": "মির রব্বিকা, তোমার রবের পক্ষ থেকে: মতভেদের নিচে সূত্রগুলো এখানে এসে মেলে। তাবারীতে ইবন আব্বাস (রাঃ)-এর ব্যাখ্যায় তাইফ আল্লাহর এক হুকুম। তাবারী নিজের ভাষায় একে বলেন মিন আমরিল্লাহ, আল্লাহর হুকুম থেকে আসা নিশি-আগন্তুক। বাগাভীর আগুন নামে আকাশ থেকে। ইবন কাসীর আপদটিকে বলেন আসমানি। আর মুয়াসসার ক্রিয়ার কর্তা করে আল্লাহকে: ফাআনযালাল্লাহ, অতঃপর আল্লাহ নাজিল করলেন। আকার যে যেমনই বলুন, কেউই ক্ষতিটাকে এমন আবহাওয়া ভাবেন না, যা ঘটনাক্রমে সেই রাতে এসে পড়েছিল। শব্দগুচ্ছটি একে বানিয়ে দেয় পাঠানো জিনিস।"
          },
          {
            "en": "Ibn Kathir ties the phrase to the oath. His sentence opens wa-li-hadha hannathahum Allahu fi aymanihim, and for this reason Allah made them break their oaths, and only then quotes the verse. The reason itself is given in his comment on the verses before, which are not quoted here. They had sworn la-yasrimunnaha, they would surely cut it, and the oath came undone by night, before any hand could keep it. The pronoun in rabbika is singular, your Lord, the same address as in 68:2, spoken to the Prophet ﷺ.",
            "bn": "ইবন কাসীর শব্দগুচ্ছটিকে কসমের সঙ্গে জুড়ে দেন। তাঁর বাক্য শুরু হয় এভাবে: ওয়ালিহাযা হান্নাসাহুমুল্লাহু ফী আইমানিহিম, আর এ কারণেই আল্লাহ তাদের কসম ভাঙিয়ে দিলেন। এরপর তিনি আয়াতটি উদ্ধৃত করেন। কারণটা তিনি বলেছেন আগের আয়াতগুলোর আলোচনায়, যা এখানে উদ্ধৃত হয়নি। তারা কসম খেয়েছিল লাইয়াসরিমুন্নাহা, তারা অবশ্যই ফল কেটে নেবে। কোনো হাত সে কসম রাখার আগেই রাতের বেলায় তা ভেঙে গেল। রব্বিকা শব্দের সর্বনাম একবচন, তোমার রব। ৬৮:২ আয়াতেও একই সম্বোধন, যা নবী ﷺ-কে উদ্দেশ করে বলা।"
          }
        ]
      },
      {
        "h": {
          "en": "Asleep on a Sworn Plan",
          "bn": "কসম-খাওয়া পরিকল্পনা নিয়ে ঘুম"
        },
        "p": [
          {
            "en": "Wa hum na'imun closes the verse with a clause of circumstance: and they were asleep. At-Tabari, as-Sa'di, al-Baghawi and the Muyassar all keep it as plain sleep, the owners in their beds while the garden was struck, and Ma'arif al-Qur'an says the devastating disaster overtook the entire garden while its owners were asleep. No source consulted here reads the sleep as a figure for heedlessness, and none is offered here. The clause records their state at the hour it happened, and the commentators leave it at that.",
            "bn": "ওয়া হুম নাইমূন, আর তারা ঘুমিয়ে ছিল: আয়াত শেষ হয় অবস্থা জানানো এই বাক্যাংশে। তাবারী, সা'দী, বাগাভী আর মুয়াসসার সবাই একে সাধারণ ঘুম হিসেবেই রাখেন। বাগান যখন আক্রান্ত হচ্ছিল, মালিকেরা তখন বিছানায়। মাআরিফুল কুরআন বলে, সর্বনাশা বিপদ গোটা বাগানকে গ্রাস করল যখন তার মালিকেরা ঘুমিয়ে ছিল। সংগৃহীত কোনো সূত্র এই ঘুমকে গাফিলতির রূপক হিসেবে পড়েনি, এখানেও তেমন কিছু বলা হচ্ছে না। বাক্যাংশটি শুধু জানায়, ঘটনার মুহূর্তে তারা কোন অবস্থায় ছিল। তাফসীরকারেরাও সেখানেই থামেন।"
          },
          {
            "en": "The verse makes its point without comment. In 68:17 the owners named a time, musbihin, in the early morning, as though the hours between were already theirs. The verse fills those hours with something they neither saw nor heard. A plan sealed with an oath was left lying in the dark, with nobody awake to guard it. Their sleep was not their sin, since everyone sleeps. It shows only how little of the night was in their hands, and that the garden they were so sure of was in other keeping all along.",
            "bn": "আয়াতটি কোনো মন্তব্য ছাড়াই নিজের কথা বলে দেয়। ৬৮:১৭ আয়াতে মালিকেরা সময় ঠিক করেছিল, মুসবিহীন, ভোরবেলায়। যেন মাঝের ঘণ্টাগুলো আগে থেকেই তাদের দখলে। আয়াত সেই ঘণ্টাগুলো ভরে দেয় এমন কিছু দিয়ে, যা তারা দেখেনি, শোনেওনি। কসম দিয়ে পাকা করা পরিকল্পনা অন্ধকারে পড়ে রইল, পাহারা দেওয়ার মতো জেগে কেউ নেই। ঘুমানো তাদের গুনাহ ছিল না, ঘুম তো সবারই আসে। ঘুম শুধু দেখিয়ে দেয়, রাতের কতটুকু তাদের হাতে ছিল। আর যে বাগান নিয়ে তারা এত নিশ্চিত, তা আসলে বরাবরই ছিল অন্য কারও হেফাজতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Taken to Account for Resolve",
          "bn": "সংকল্পেরও হিসাব আছে"
        },
        "p": [
          {
            "en": "Al-Qurtubi draws a ruling from the verse, under the third of the issues he numbers here. Fi hadhihi al-ayati dalilun 'ala anna al-'azma mimma yu'akhadhu bihi al-insan: in this verse is evidence that resolve is among the things a person is held to account for, because they resolved to do something and were punished before they did it. The owners had not cut a single fruit when the ta'if came. What they had done was to swear, and to settle the matter in their hearts.",
            "bn": "কুরতুবী আয়াত থেকে একটি বিধান বের করেন। এখানে তিনি যে মাসআলাগুলো গুনে গুনে বলেন, এটি তার তৃতীয়। ফী হাযিহিল আয়াতি দালীলুন আলা আন্নাল আযমা মিম্মা ইউআখাযু বিহিল ইনসান: এ আয়াতে প্রমাণ আছে যে সংকল্পও এমন জিনিস, যার জন্য মানুষকে ধরা হয়। কারণ তারা একটা কাজের সংকল্প করেছিল, আর কাজটা করার আগেই শাস্তি পেয়েছিল। তাইফ যখন এল, মালিকেরা তখনো একটা ফলও কাটেনি। তারা যা করেছিল তা হলো কসম খাওয়া, আর মনে মনে ব্যাপারটা পাকা করে ফেলা।"
          },
          {
            "en": "As a parallel he cites 22:25: wa man yurid fihi bi-ilhadin bi-zulmin nudhiqhu min 'adhabin alim, and whoever intends therein deviation by wrongdoing, We will make him taste of a painful punishment. That verse speaks of the Sacred Mosque, and its verb is yurid, intends, rather than a verb of doing. Al-Qurtubi also sends the reader to his fuller treatment at 3:135, on the words wa lam yusirru 'ala ma fa'alu, and do not persist in what they have done.",
            "bn": "এর সমর্থনে তিনি আনেন ২২:২৫ আয়াত: ওয়া মাই ইউরিদ ফীহি বিইলহাদিম বিযুলমিন নুযিকহু মিন আযাবিন আলীম, আর যে সেখানে জুলুম করে বক্রপথের ইচ্ছা করে, আমি তাকে যন্ত্রণাদায়ক শাস্তির স্বাদ দেব। সে আয়াত মসজিদুল হারাম নিয়ে। তার ক্রিয়া ইউরিদ, অর্থাৎ ইচ্ছা করে, করার কোনো ক্রিয়া সেখানে নেই। কুরতুবী পাঠককে আরও পাঠান ৩:১৩৫ আয়াতে তাঁর বিস্তারিত আলোচনার দিকে, ওয়ালাম ইউসিররূ আলা মা ফাআলূ, আর তারা নিজেদের কৃতকর্মে অটল থাকে না, এই কথার ব্যাখ্যায়।"
          },
          {
            "en": "He then cites a hadith fi al-sahih, in the Sahih, and Sahih al-Bukhari records it as number 31, narrated by al-Ahnaf ibn Qais from Abu Bakra (RA). In its English rendering the Prophet ﷺ said: 'When two Muslims fight (meet) each other with their swords, both the murderer as well as the murdered will go to the Hell-fire.' Abu Bakra said, 'O Allah's Messenger (ﷺ)! It is all right for the murderer but what about the murdered one?' He replied, 'He surely had the intention to kill his companion.' The narration's opening scene, where Abu Bakra stops al-Ahnaf, is left out here. Al-Qurtubi attaches it to the point about resolve.",
            "bn": "এরপর তিনি সহীহ গ্রন্থ থেকে একটি হাদিস আনেন। সহীহ বুখারী এটি এনেছে ৩১ নম্বরে, আহনাফ ইবন কাইস আবু বাকরা (রাঃ) থেকে বর্ণনা করেছেন। এর ইংরেজি অনুবাদে আছে, নবী ﷺ বলেছেন: দুজন মুসলিম যখন তলোয়ার নিয়ে পরস্পরের মুখোমুখি হয়, তখন হত্যাকারী ও নিহত দুজনেই জাহান্নামে যাবে। আবু বাকরা বললেন, হে আল্লাহর রাসূল ﷺ! হত্যাকারীর কথা তো বোঝা গেল, কিন্তু নিহত ব্যক্তির কী দোষ? তিনি বললেন, তার সঙ্গীকে হত্যা করার নিয়ত তো তারও ছিল। বর্ণনার শুরুর দৃশ্যটি, যেখানে আবু বাকরা আহনাফকে থামান, এখানে বাদ দেওয়া হয়েছে। কুরতুবী একে জুড়েছেন সংকল্পের প্রশ্নের সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Story Told to Listeners",
          "bn": "শ্রোতাদের শোনানো কাহিনি"
        },
        "p": [
          {
            "en": "The story is told for a purpose given in its first line. In 68:17 Allah says, inna balawnahum kama balawna ashab al-janna, We have tried them as We tried the companions of the garden. The Muyassar says that them here means the people of Makkah, and the verses just before describe a man who calls the revelation legends of the former peoples (68:15). The story runs on to 68:33, which closes it: such is the punishment, and the punishment of the Hereafter is greater, if they only knew.",
            "bn": "কাহিনিটি কেন বলা, তা এর প্রথম লাইনেই আছে। ৬৮:১৭ আয়াতে আল্লাহ বলেন, ইন্না বালাওনাহুম কামা বালাওনা আসহাবাল জান্নাহ, আমি এদের পরীক্ষা করেছি, যেমন পরীক্ষা করেছিলাম বাগানের মালিকদের। মুয়াসসার বলে, 'এদের' বলতে এখানে মক্কাবাসী। ঠিক আগের আয়াতগুলোতে এমন এক লোকের বর্ণনা, যে ওহিকে বলে আগের কালের লোকদের কিসসা-কাহিনি (৬৮:১৫)। কাহিনি চলে ৬৮:৩৩ পর্যন্ত, আর সেখানেই শেষ: আযাব এমনই হয়, আর আখিরাতের আযাব আরও বড়, যদি তারা জানত।"
          },
          {
            "en": "Because the story speaks of a punishment, one thing should be said plainly. The verse describes what befell the owners of a garden, in a story the Qur'an tells as a comparison to those who first heard it. It speaks only of what it names and licenses nothing against any living person or community. It gives nobody the right to name a group today as the people of the garden, or to read a neighbour's lost harvest as a punishment they have identified for themselves. Its listener is meant to look at his own oaths and his own nights.",
            "bn": "কাহিনিতে শাস্তির কথা আছে, তাই একটি কথা সোজাসুজি বলে রাখা দরকার। আয়াতটি বর্ণনা করে এক বাগানের মালিকদের কী হয়েছিল। কাহিনিটি কুরআন শুনিয়েছে প্রথম শ্রোতাদের সামনে তুলনা হিসেবে। লেখায় যা আছে আয়াত শুধু তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। আজ কোনো দলকে বাগানের মালিক বলে চিহ্নিত করার অধিকার কারও নেই। প্রতিবেশীর ফসল নষ্ট হলে তাকে নিজের মতো করে শাস্তি বলে রায় দেওয়ার অধিকারও নেই। শ্রোতার কাজ নিজের কসম আর নিজের রাতগুলোর দিকে তাকানো।"
          },
          {
            "en": "What remains for the reader is small and practical. Say in sha' Allah over tomorrow's plans, for al-Baghawi and al-Qurtubi explain the exception of 68:18, which the owners never made, as exactly those words. Hold what you own as something kept through the night by its true Owner. And take seriously a resolve to do wrong, even before the hand moves, since al-Qurtubi reads this verse as evidence that resolve is taken to account. The owners of the garden slept on a sworn plan. The verse is set before its listeners so that they might sleep on a better plan.",
            "bn": "পাঠকের জন্য যা থাকে, তা ছোট আর কাজের কথা। আগামীকালের পরিকল্পনায় ইনশাআল্লাহ বলুন। ৬৮:১৮ আয়াতে মালিকেরা যে ব্যতিক্রম রাখেনি, বাগাভী ও কুরতুবীর ব্যাখ্যায় তা এ কথাটিই। আপনার যা আছে, তাকে এমন জিনিস মনে করুন, যা রাতভর আগলে রাখেন তার আসল মালিক। আর অন্যায়ের সংকল্পকে হালকা ভাববেন না, হাত নড়ার আগেও নয়। কারণ কুরতুবী এ আয়াতকে প্রমাণ হিসেবে পড়েন যে সংকল্পেরও হিসাব হয়। বাগানের মালিকেরা কসম খাওয়া এক পরিকল্পনা মাথায় নিয়ে ঘুমিয়েছিল। আয়াতটি শ্রোতাদের সামনে রাখা হয়েছে, যাতে তারা এর চেয়ে ভালো পরিকল্পনা নিয়ে ঘুমাতে যায়।"
          }
        ]
      }
    ]
  },
  "68:20-21": {
    "sections": [
      {
        "h": {
          "en": "Two Words, Then Two More",
          "bn": "দুই শব্দ, তারপর আরও দুই"
        },
        "p": [
          {
            "en": "Fa-asbahat kas-sarim: so by morning it was like as-sarim. Fa-tanadaw musbihin: so they called to one another as morning came. Each verse is two Arabic words, and each opens with fa, so. The first finishes what 68:19 began, when something from your Lord went round the garden while its owners slept. The second turns to the owners as they wake. Everything in 68:20 hangs on a single word of comparison, and the commentators do not agree on what that word means.",
            "bn": "ফাআসবাহাত কাসসারীম: ফলে সকাল হতে হতে তা হয়ে গেল আস-সারীমের মতো। ফাতানাদাও মুসবিহীন: তারপর সকাল হতেই তারা একে অপরকে ডাকল। দুটি আয়াতেই আছে দুটি করে আরবি শব্দ, আর দুটিই শুরু হয়েছে ‘ফা’ দিয়ে, অর্থাৎ ফলে বা তারপর। ৬৮:১৯ আয়াতে মালিকেরা ঘুমিয়ে থাকতেই আপনার রবের পক্ষ থেকে কিছু একটা বাগান ঘিরে ঘুরে গিয়েছিল। প্রথম আয়াতটি সেই কথা শেষ করে। দ্বিতীয়টি ফেরে সদ্য জেগে ওঠা মালিকদের দিকে। ৬৮:২০ আয়াতের সবটুকু ঝুলে আছে তুলনার একটি শব্দের উপর, আর সেই শব্দের অর্থ নিয়ে তাফসীরকারেরা একমত নন।"
          },
          {
            "en": "Read together, the verses place two things in one morning. The garden's verb is asbahat, it became, from the same root as musbihin, at morning, the word used of the owners; the reflection on 18:42 gives al-Qurtubi's remark on that verb. The garden meets the day in one state and its owners in another, and neither verse says that they have seen it. That waits until 68:26. The pairing is our own observation from the wording.",
            "bn": "আয়াত দুটি একসঙ্গে পড়লে একই সকালে দুটি দৃশ্য পাশাপাশি দাঁড়ায়। বাগানের বেলায় ক্রিয়াটি আসবাহাত, হয়ে গেল। মালিকদের বেলায় শব্দটি মুসবিহীন, সকালবেলায়। দুটি শব্দের মূল এক। এই ক্রিয়া নিয়ে কুরতুবীর মন্তব্য আছে ১৮:৪২ আয়াতের আলোচনায়। বাগান দিনের মুখ দেখল এক অবস্থায়, আর মালিকেরা আরেক অবস্থায়। তারা যে বাগানটা দেখেছে, এমন কথা দুই আয়াতের কোনোটিতেই নেই। সে কথা আসবে ৬৮:২৬ আয়াতে। শব্দ দুটিকে এভাবে মিলিয়ে দেখা আমাদের নিজেদের পর্যবেক্ষণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Black as an Unlifted Night",
          "bn": "না-কাটা রাতের মতো কালো"
        },
        "p": [
          {
            "en": "The reading that comes up most often in the commentaries read here is night. Al-Qurtubi gives it from Ibn Abbas (RA), al-Farra' and others: like the dark night, meaning that the garden burnt and became like the black night. Ibn Kathir's Arabic relays it from Ibn Abbas (RA) too. As-Sa'di gives it as his only gloss and al-Baghawi as his first, in both cases without naming a source, and the Muyassar, which treats 68:19 and 68:20 together, says the garden was left burnt and black like the dark night.",
            "bn": "এখানে পড়া তাফসীরগুলোতে যে অর্থটি সবচেয়ে বেশি আসে, তা হলো রাত। কুরতুবী এটি আনেন ইবন আব্বাস (রাঃ), ফাররা ও অন্যদের থেকে: অন্ধকার রাতের মতো, অর্থাৎ বাগান পুড়ে কালো রাতের মতো হয়ে গেল। ইবন কাসীরের আরবি তাফসীরেও অর্থটি ইবন আব্বাস (রাঃ) থেকে এসেছে। সা'দী এই একটি ব্যাখ্যাই দেন, আর বাগাভী এটি দেন সবার আগে। দুজনের কেউই এখানে কারও নাম নেন না। মুয়াসসার ৬৮:১৯ ও ৬৮:২০ একসঙ্গে ব্যাখ্যা করে বলে, বাগানটি পুড়ে অন্ধকার রাতের মতো কালো হয়ে রইল।"
          },
          {
            "en": "At-Tabari reports some who said the word means the black night, and some who said that the garden became burnt, as black as a night of unbroken darkness. He carries a report in which Ibn Abbas (RA) says simply that as-sarim is the night. He then quotes verse from Abu 'Amr ibn al-'Ala'. In the first, a woman comes early with her reproaches while as-sarim has not yet lifted. In the second a pitch-dark night drags on, and whenever the speaker says it has cleared, clouds run in from every side.",
            "bn": "তাবারী জানান, কেউ বলেছেন শব্দটির অর্থ কালো রাত। আর কেউ বলেছেন, বাগানটি পুড়ে নিশ্ছিদ্র অন্ধকার রাতের মতো কালো হয়ে গেল। তাঁর আনা এক বর্ণনায় ইবন আব্বাস (রাঃ) সোজা কথায় বলেন, আস-সারীম মানে রাত। এরপর তিনি আবু আমর ইবনুল আলা থেকে কয়েক চরণ কবিতা তোলেন। এক জায়গায় এক নারী ভোর না হতেই তিরস্কার নিয়ে হাজির, অথচ ‘সারীম’ তখনো কাটেনি। আরেক জায়গায় ঘুটঘুটে কালো রাত ফুরাতেই চায় না। কবি যতবার বলেন এবার পরিষ্কার হলো, ততবার চারদিক থেকে মেঘ ছুটে আসে।"
          },
          {
            "en": "As-Sa'di adds what the darkness stood for: the trees and the fruit were gone. That keeps the comparison from being about colour alone. At night the eye loses the differences that make a garden, leaf from branch and ripe from unripe. This garden, on his reading, had lost them in fact. The thought about the eye is ours; the loss is his.",
            "bn": "এই অন্ধকারের মানে কী, সা'দী তা যোগ করেন: গাছপালা আর ফল সব শেষ হয়ে গিয়েছিল। ফলে তুলনাটা আর শুধু রঙের থাকে না। বাগানকে বাগান বলে চেনায় যেসব তফাত, ডাল থেকে পাতার, কাঁচা থেকে পাকার, রাতে চোখ সেগুলো হারিয়ে ফেলে। সা'দীর ব্যাখ্যায় এ বাগান সেগুলো সত্যি সত্যিই হারিয়েছিল। চোখের কথাটা আমাদের নিজেদের ভাবনা, আর সব শেষ হয়ে যাওয়ার কথাটা তাঁর।"
          }
        ]
      },
      {
        "h": {
          "en": "Ash, or a Place Name",
          "bn": "ছাই, নাকি জায়গার নাম"
        },
        "p": [
          {
            "en": "A second gloss is also carried from Ibn Abbas (RA), by both al-Qurtubi and al-Baghawi: like black ash. The ground given for it is dialect, since as-sarim is black ash in the speech of Khuzayma. Its colour is close to the first, but the thing seen is different. Night is a darkness over what may still be there, while ash is what remains of something that is not. That contrast is ours. Neither commentator says which of the two glosses is to be preferred, and no choice is made here.",
            "bn": "ইবন আব্বাস (রাঃ) থেকে আরেকটি অর্থও এসেছে, কুরতুবী ও বাগাভী দুজনেই তা আনেন: কালো ছাইয়ের মতো। এর ভিত্তি আঞ্চলিক ভাষা, খুযাইমা গোত্রের ভাষায় আস-সারীম মানে কালো ছাই। রঙের দিক থেকে অর্থটি প্রথমটির কাছাকাছি, কিন্তু চোখের সামনের জিনিসটা আলাদা। রাতের অন্ধকারে ঢাকা জিনিস হয়তো তখনো আছে। আর ছাই পড়ে থাকে সেই জিনিসের, যা আর নেই। এই তুলনাটুকু আমাদের নিজেদের। দুটি অর্থের কোনটি বেশি গ্রহণযোগ্য, দুই তাফসীরকারের কেউ তা বলেননি, এখানেও কোনোটি বেছে নেওয়া হলো না।"
          },
          {
            "en": "At-Tabari also records others who took the word as a name: the garden became like a land called as-Sarim, known by that name. Under this he places a report from Sa'id ibn Jubayr, who says it is a land in Yemen called Darwan, six miles from San'a'. The report as he gives it has the name Darwan, not as-Sarim, and he adds nothing to explain the link. Where the garden itself was said to lie is told in the reflections on 68:17 and 68:26.",
            "bn": "তাবারী আরেক দলের কথাও লিখেছেন, যাঁরা শব্দটিকে নাম ধরেছেন: বাগানটি হয়ে গেল আস-সারীম নামের এক ভূমির মতো, যা ওই নামেই পরিচিত। এর নিচে তিনি সাঈদ ইবন জুবাইরের একটি বর্ণনা রাখেন। সাঈদ বলেন, এটি ইয়েমেনের এক ভূমি, নাম দারওয়ান, সানআ থেকে ৬ মাইল দূরে। তাবারীর দেওয়া বর্ণনায় নামটি দারওয়ান, আস-সারীম নয়। দুটির যোগ কোথায়, তা তিনি খুলে বলেননি। বাগানটি কোথায় ছিল বলে বর্ণনায় এসেছে, তা আছে ৬৮:১৭ ও ৬৮:২৬ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Field Already Reaped",
          "bn": "ফসল কাটা শেষ যে মাঠে"
        },
        "p": [
          {
            "en": "Other scholars hear the root itself in the word, and the root means cutting. Ibn Kathir's Arabic reports from ath-Thawri and as-Suddi: like the crop when it has been reaped, that is, dry and broken stalks. Al-Qurtubi gives ath-Thawri the same reading and draws out the form: as-sarim here is al-masrum, a thing whose contents have been cut away. Ma'arif al-Qur'an puts this sense first, saying the fire burnt the field and stripped it bare, and then allows the other, burnt up and black like night.",
            "bn": "অন্য আলিমেরা শব্দটির ভেতরে শোনেন তার মূল অর্থ, আর সেই অর্থ হলো কাটা। ইবন কাসীরের আরবি তাফসীরে সাওরী ও সুদ্দীর কথা এসেছে: কেটে নেওয়া ফসলের মতো, অর্থাৎ শুকনো ভাঙা খড়কুটো। কুরতুবীও সাওরীর এই অর্থ আনেন এবং শব্দের গড়নটা খুলে দেন: এখানে আস-সারীম মানে আল-মাসরূম, যার ভেতরের সবকিছু কেটে নেওয়া হয়েছে। মাআরিফুল কুরআন এই অর্থকেই আগে রাখে: আগুন ক্ষেতটা পুড়িয়ে একেবারে ন্যাড়া করে দিল। তারপর অন্য অর্থটিকেও জায়গা দেয়, পুড়ে রাতের মতো কালো।"
          },
          {
            "en": "Al-Hasan's words, in al-Qurtubi and al-Baghawi, move from the stalks to what they were worth: its good was cut away from it. Al-Baghawi's version adds that there was nothing in it. The garden looks like a field after its harvest, and its owners have not harvested. The Qur'an has a similar picture in 10:24, where land whose people were sure of it is made hasid, reaped, by night or by day. The parallel is our own observation: no commentator read here on 68:20 joins the two verses. The word hasid is taken up in the reflection on 10:24.",
            "bn": "কুরতুবী ও বাগাভীর আনা হাসানের কথাটি খড়কুটো ছাড়িয়ে তার মূল্যের দিকে যায়: বাগানের কল্যাণ তা থেকে কেটে নেওয়া হয়েছে। বাগাভীর বর্ণনায় বাড়তি আছে, ফলে তাতে আর কিছুই নেই। বাগানটা দেখতে ফসল তোলার পরের মাঠের মতো, অথচ মালিকেরা ফসল তোলেইনি। ১০:২৪ আয়াতে কাছাকাছি এক ছবি আছে। সেখানে যে জমি নিয়ে মানুষ নিশ্চিত ছিল, রাতে বা দিনে তা হাসীদ, অর্থাৎ কাটা ফসল হয়ে যায়। এই মিলটা আমাদের নিজেদের পর্যবেক্ষণ। ৬৮:২০ আয়াতে এখানে পড়া কোনো তাফসীরকার আয়াত দুটিকে মেলাননি। হাসীদ শব্দটি নিয়ে কথা আছে ১০:২৪ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Sand, Daybreak and Day",
          "bn": "বালু, ভোর আর দিন"
        },
        "p": [
          {
            "en": "Al-Qurtubi keeps three more readings, each under a name. Al-Mu'arrij: like a stretch of sand that has parted from the main body of the sand, and such sand grows nothing of any use. Al-Akhfash: like the dawn when it has parted from the night, a gloss al-Baghawi reports as well. Al-Mubarrad: like the day, so that there is nothing in it. The last two are startling beside black night, but al-Mubarrad's few words show where his likeness lies: in being empty, not in being bright. For al-Akhfash no reason is given beyond the parting itself. Al-Qurtubi calls none of them wrong.",
            "bn": "কুরতুবী আরও তিনটি অর্থ রেখেছেন, প্রতিটি একজনের নামে। মুআররিজ বলেন, বালুর এমন এক ফালির মতো, যা মূল বালুরাশি থেকে আলাদা হয়ে গেছে, আর এমন বালুতে কাজে লাগার মতো কিছু জন্মায় না। আখফাশ বলেন, রাত থেকে আলাদা হয়ে আসা ভোরের মতো। বাগাভীও এই অর্থটি আনেন। মুবাররাদ বলেন, দিনের মতো, ফলে তাতে কিছুই নেই। কালো রাতের পাশে শেষ দুটি চমকে দেয়। তবে মুবাররাদের ছোট্ট কথাটিই দেখিয়ে দেয় মিলটা কোথায়: শূন্যতায়, উজ্জ্বলতায় নয়। আখফাশের বেলায় আলাদা হয়ে যাওয়াটুকু ছাড়া আর কোনো কারণ বলা নেই। কুরতুবী এর কোনোটিকেই ভুল বলেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Night and Day Share",
          "bn": "রাত আর দিনের মিল যেখানে"
        },
        "p": [
          {
            "en": "How can one word serve for night, dawn and day? Al-Qurtubi quotes Shamir: as-sarim is the night and as-sarim is the day, because each parts from the other. Al-Baghawi reasons in the same way. At root, he says, sarim is masrum, cut, just as qatil is maqtul, slain, and everything that has been cut is sarim; the dawn has the name because night and dawn each part from the other. Night, dawn and day meet, then, in the idea of something severed.",
            "bn": "একটি শব্দ রাত, ভোর আর দিন, সবকিছু বোঝায় কীভাবে? কুরতুবী শামিরের কথা তোলেন: আস-সারীম রাত, আবার আস-সারীম দিনও, কারণ এরা একে অন্যের থেকে আলাদা হয়ে যায়। বাগাভীর যুক্তিও একই। তিনি বলেন, সারীমের মূলে আছে মাসরূম, অর্থাৎ যা কাটা হয়েছে। ঠিক যেমন কাতীল মানে মাকতূল, যাকে হত্যা করা হয়েছে। যা কিছু কাটা হয়েছে, তা-ই সারীম। ভোরের এই নাম, কারণ রাত আর ভোর একে অন্যের থেকে আলাদা হয়ে যায়। রাত, ভোর আর দিন তাহলে এসে মেলে বিচ্ছিন্ন হওয়ার ধারণায়।"
          },
          {
            "en": "Al-Qurtubi also relays, with the words it is said, that night is called sarim because its darkness cuts people off from going about their business. The word would then name what cuts, not what is cut. He adds al-Qushayri's objection: the day is called sarim too, and it cuts no one off from any business. The exchange is about why night bears the name, not about whether this verse means night.",
            "bn": "‘বলা হয়’ কথাটি দিয়ে কুরতুবী আরেকটি মতও আনেন: রাতকে সারীম বলা হয়, কারণ তার অন্ধকার মানুষকে কাজকর্ম থেকে বিচ্ছিন্ন করে দেয়। সে হিসেবে শব্দটি যা কাটা হয়েছে তার নাম নয়, যা কাটে তার নাম। এরপর তিনি কুশাইরীর আপত্তি তুলে দেন: দিনকেও তো সারীম বলা হয়, অথচ দিন কাউকে কাজ থেকে বিচ্ছিন্ন করে না। আলোচনাটা রাতের এই নাম কেন, তা নিয়ে। এ আয়াতে রাত বোঝানো হয়েছে কি না, তা নিয়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Own Verb Comes Back",
          "bn": "তাদের নিজেদের ক্রিয়াই ফিরে আসে"
        },
        "p": [
          {
            "en": "The root s-r-m occurs three times in the Qur'an, each time in a different form, and all three are in this story. In 68:17 it is a verb, la-yasrimunnaha: the owners swear that they will cut the fruit. In 68:22 it is an active participle, sarimin: if you would cut, they call out. Between the oath and the call stands the noun as-sarim in 68:20, and what it describes was done before any of them lifted a hand. The count and the placing are our own observation, and they do not settle which gloss is right.",
            "bn": "স-র-ম মূলটি কুরআনে এসেছে তিনবার, তিনবার তিন রূপে, আর তিনটিই এই কাহিনিতে। ৬৮:১৭ আয়াতে তা ক্রিয়া, লাইয়াসরিমুন্নাহা: মালিকেরা কসম খায়, তারা ফল কাটবেই। ৬৮:২২ আয়াতে তা কর্তাবাচক বিশেষ্য, সারিমীন: তারা ডাক দেয়, যদি তোমরা কাটতে চাও। কসম আর ডাকের মাঝখানে দাঁড়িয়ে আছে ৬৮:২০ আয়াতের বিশেষ্য আস-সারীম। শব্দটি যে অবস্থার কথা বলে, তা ঘটে গেছে তাদের কেউ হাত তোলার আগেই। এই গণনা আর শব্দের এই অবস্থান আমাদের নিজেদের পর্যবেক্ষণ। কোন অর্থটি ঠিক, তার ফয়সালাও এতে হয় না।"
          },
          {
            "en": "The echo, still our own hearing of it, carries on several readings. If the word means a reaped field, the garden has been harvested, though not by those who swore to do so. If it means night, a word from the root of their promise now names the darkness lying on it. If it means that the good was cut away, then the men who meant to cut the poor off from the fruit, as 68:24 will tell, have been cut off from it themselves.",
            "bn": "এই প্রতিধ্বনিও আমাদের নিজেদের শোনা, আর তা কয়েকটি অর্থেই শোনা যায়। শব্দটির মানে যদি হয় কাটা ফসলের মাঠ, তাহলে বাগানের ফসল তোলা হয়ে গেছে, তবে যারা কসম খেয়েছিল তাদের হাতে নয়। মানে যদি হয় রাত, তাহলে তাদের প্রতিজ্ঞার মূল থেকে আসা শব্দই এখন বাগানের উপর নেমে আসা অন্ধকারের নাম। আর মানে যদি হয় কল্যাণ কেটে নেওয়া, তাহলে যারা মিসকীনদের ফল থেকে বঞ্চিত করতে চেয়েছিল, যেমনটা ৬৮:২৪ আয়াতে আসবে, তারা নিজেরাই তা থেকে বঞ্চিত হয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Voices in the Early Light",
          "bn": "ভোরের আলোয় ডাকাডাকি"
        },
        "p": [
          {
            "en": "At-Tabari explains that these people, the owners of the garden, called each other after they had come into morning. Al-Baghawi says the same, and al-Qurtubi needs only a few words: they call to each other. Ibn Kathir's Arabic adds the errand, to go to the cutting. Ma'arif al-Qur'an pictures them waking each other in the early morning, so that they could set out early if they wanted to harvest.",
            "bn": "তাবারী বলেন, এই লোকেরা, অর্থাৎ বাগানের মালিকেরা, সকাল হওয়ার পর একে অপরকে ডাকল। বাগাভীও তা-ই বলেন। কুরতুবী সারেন অল্প কথায়: তারা একে অপরকে ডাকছে। ইবন কাসীরের আরবি তাফসীরে ডাকার উদ্দেশ্যটাও আছে, ফল কাটতে যাওয়া। মাআরিফুল কুরআনের ছবিতে তারা ভোরবেলা একে অপরকে জাগাচ্ছে, যাতে ফসল তুলতে চাইলে সকাল সকাল বেরিয়ে পড়া যায়।"
          },
          {
            "en": "As-Sa'di ties the two verses together by their sense. On 68:20 he says that all this had happened while they were unaware of the calamity. He then opens 68:21 with wa li-hadha, and for this reason: not knowing, they called to each other when morning came, and he runs straight on into the words of 68:22, go early to your crop. The Muyassar also explains 68:21 and 68:22 together. Nothing in 68:21 blames the call itself, but it is a call to a harvest that is no longer there.",
            "bn": "অর্থের দিক থেকে আয়াত দুটিকে গেঁথে দেন সা'দী। ৬৮:২০ আয়াতে তিনি বলেন, এত কিছু ঘটে গেল, অথচ এই বিপদের কোনো টেরই তারা পেল না। তারপর ৬৮:২১ শুরু করেন ‘ওয়া লিহাযা’ দিয়ে, আর এ কারণেই। জানত না বলেই সকাল হতে তারা একে অপরকে ডাকল। সেখান থেকে তিনি সোজা চলে যান ৬৮:২২ আয়াতের কথায়, সকাল সকাল তোমাদের ক্ষেতে চলো। মুয়াসসারও ৬৮:২১ ও ৬৮:২২ একসঙ্গে ব্যাখ্যা করে। ৬৮:২১ আয়াতে ডাকাডাকিকে দোষ দেওয়া হয়নি। তবে যে ফসলের জন্য এই ডাক, তা আর নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Calling Others to an Unseen Day",
          "bn": "অদেখা দিনের দিকে ডাক"
        },
        "p": [
          {
            "en": "One narration is attached to these verses. Ibn Kathir relays from Ibn Abi Hatim a report from Ibn Mas'ud (RA), raised to the Prophet ﷺ, on sin and provision, which ends with a recitation of 68:19 and 68:20. It is given there without a grading, so its wording is not quoted and nothing is built on it here. The other commentaries read here attach no narration from the Prophet ﷺ to 68:20 or 68:21.",
            "bn": "এ আয়াত দুটির সঙ্গে একটি বর্ণনা যুক্ত আছে। ইবন কাসীর ইবন আবী হাতিম থেকে ইবন মাসউদ (রাঃ)-এর একটি বর্ণনা আনেন, যা নবী ﷺ-এর কথা হিসেবে বর্ণিত। বিষয় গুনাহ ও রিযিক, আর শেষে আছে ৬৮:১৯ ও ৬৮:২০ তিলাওয়াতের কথা। বর্ণনাটির মান কী, সেখানে বলা নেই। তাই এর কথাগুলো এখানে তোলা হলো না, এর উপর কিছু দাঁড় করানোও হলো না। এখানে পড়া অন্য তাফসীরগুলো ৬৮:২০ বা ৬৮:২১ আয়াতের সঙ্গে নবী ﷺ-এর কোনো বর্ণনা যুক্ত করেনি।"
          },
          {
            "en": "One thing needs saying plainly. These verses describe one garden and its owners, in a story that 68:17 sets before its first hearers as a comparison, and they license nothing against any living person or community. No loss and no illness of a living person may be read as a punishment on the strength of them, not a burnt field, a flooded shop or a lost job. Nobody may take the word as-sarim and lay it on a neighbour's loss.",
            "bn": "একটি কথা সোজাসুজি বলা দরকার। আয়াত দুটি একটি বাগান আর তার মালিকদের কথা বলে, এমন এক কাহিনিতে, যা ৬৮:১৭ আয়াত প্রথম শ্রোতাদের সামনে তুলনা হিসেবে রেখেছে। জীবিত কোনো ব্যক্তি বা জনগোষ্ঠীর বিরুদ্ধে এতে কোনো কিছুর অনুমতি নেই। এ আয়াত দুটির জোরে জীবিত কারও কোনো ক্ষতি বা অসুস্থতাকে শাস্তি বলে ধরা যাবে না, তা ক্ষেত পোড়া হোক, দোকান ডোবা হোক বা চাকরি যাওয়া। আস-সারীম শব্দটি তুলে নিয়ে প্রতিবেশীর ক্ষতির গায়ে সেঁটে দেওয়ার অধিকার কারও নেই।"
          },
          {
            "en": "What stays with the reader is the gap between the two verses. The owners are planning for something already gone, and they sound no different from people whose garden is safe. We too wake and call others to a day we have not seen. We can go on calling, but with 'if Allah wills', the words missing from their oath in 68:18, and we can ask whether the work we are waking people for is work we would want Allah to find us at.",
            "bn": "পাঠকের মনে থেকে যায় দুই আয়াতের মাঝখানের ফাঁকটুকু। যা আর নেই, মালিকেরা তা নিয়েই পরিকল্পনা করছে। যাদের বাগান নিরাপদ, তাদের গলার সঙ্গে এদের গলার কোনো তফাত নেই। আমরাও রোজ ঘুম থেকে উঠে অন্যকে এমন এক দিনের দিকে ডাকি, যা আমরা দেখিনি। তাই বলে ডাকা থামাতে হবে না। বরং বলতে হবে ‘ইনশাআল্লাহ’, ৬৮:১৮ আয়াতে তাদের কসমে যে কথাটি ছিল না। আর নিজেকে জিজ্ঞেস করতে হবে, যে কাজের জন্য মানুষকে জাগাচ্ছি, আল্লাহ আমাদের সেই কাজে দেখুন, তা কি আমরা চাই?"
          }
        ]
      }
    ]
  },
  "68:24": {
    "sections": [
      {
        "h": {
          "en": "Words Said Under the Breath",
          "bn": "চাপা গলার কথা"
        },
        "p": [
          {
            "en": "An la yadkhulannaha al-yawma 'alaykum miskin: that no poor person shall enter it upon you today. The verse is six words long and has no verb of speaking of its own. It hangs on the verse before it, where the owners of the garden set out wa-hum yatakhafatun, lowering their voices to each other, and the opening an introduces what the lowered voices were saying. The commentators read the two together. Ibn Kathir quotes 68:23 and 68:24 as a single sentence and glosses it: some of them saying to others, do not allow a poor man to come in upon you today.",
            "bn": "আন লা ইয়াদখুলান্নাহাল ইয়াওমা আলাইকুম মিসকীন: আজ যেন কোনো মিসকীন সেখানে তোমাদের কাছে ঢুকতে না পারে। আয়াতটি মাত্র ছয়টি শব্দের, আর এতে 'বলল' ধরনের কোনো ক্রিয়া নেই। আয়াতটি জুড়ে আছে আগের আয়াতের সঙ্গে। সেখানে বাগানের মালিকেরা রওনা হয় ওয়া হুম ইয়াতাখাফাতূন অবস্থায়, মানে নিজেদের মধ্যে গলা নামিয়ে কথা বলতে বলতে। শুরুর 'আন' শব্দটি জানিয়ে দেয়, সেই চাপা গলায় তারা কী বলছিল। তাফসীরকারেরা তাই দুটি আয়াত একসঙ্গে পড়েন। ইবন কাসীর ৬৮:২৩ ও ৬৮:২৪ একটি বাক্য হিসেবে উদ্ধৃত করেন, তারপর ব্যাখ্যা দেন: তারা পরস্পরকে বলছিল, আজ কোনো ফকিরকে তোমাদের কাছে সেখানে ঢুকতে দিয়ো না।"
          },
          {
            "en": "Al-Baghawi says the same in fewer words: they whisper, some saying to others in secret. The Muyassar joins the two verses in its paraphrase: they hurried off, confiding the talk among themselves, that you are not to let anyone of the poor into your garden today. So the verse is the content of a secret. The verse before it has its own place in the story and is used here only as these commentators use it, to say who is speaking and in what voice. What they said is what this article reads.",
            "bn": "বাগাভী একই কথা বলেন আরও সংক্ষেপে: তারা ফিসফিস করছিল, পরস্পরকে গোপনে বলছিল। মুয়াসসার দুটি আয়াত মিলিয়ে ব্যাখ্যা করে: তারা দ্রুত রওনা হলো, নিজেদের মধ্যে কানে কানে কথা চালাচালি করতে করতে, যেন আজ কোনো মিসকীনকে তোমাদের বাগানে ঢুকতে দেওয়া না হয়। তাহলে আয়াতটি আসলে এক গোপন কথার বিষয়বস্তু। আগের আয়াতের নিজস্ব জায়গা আছে এই কাহিনিতে। এখানে তাকে আনা হয়েছে কেবল তাফসীরকারেরা যেভাবে এনেছেন সেভাবে, কে বলছে আর কোন গলায় বলছে তা বোঝাতে। তারা কী বলেছিল, এ লেখা সেটাই পড়ে দেখবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Ban Turned on Themselves",
          "bn": "নিষেধ আসলে নিজেদের প্রতি"
        },
        "p": [
          {
            "en": "In form the sentence is a prohibition: la with the verb in the jussive and the heavy nun of emphasis attached, and its grammatical subject is the poor person himself. Let no poor man enter it. Yet the poor were not there to hear it; the words passed only among the owners. The commentators therefore turn the sentence round to face the speakers. Ibn Kathir writes la tumakkinu, do not enable, and the Muyassar uses the same verb: do not let anyone of the poor in. The ban is addressed to the poor in form and to the owners in fact.",
            "bn": "গঠনের দিক থেকে বাক্যটি নিষেধ। 'লা'-এর পরের ক্রিয়ায় জোর দেওয়ার ভারী নূন যুক্ত হয়েছে, আর বাক্যে যে কাজটা করছে সে মিসকীন নিজেই: কোনো মিসকীন যেন না ঢোকে। অথচ মিসকীনরা তো সেখানে ছিল না যে শুনবে। কথাটা চলছিল শুধু মালিকদের নিজেদের মধ্যে। তাফসীরকারেরা তাই বাক্যটিকে ঘুরিয়ে বক্তাদের দিকেই ফেরান। ইবন কাসীর লেখেন লা তুমাক্কিনূ, মানে সুযোগ দিয়ো না। মুয়াসসারও একই ক্রিয়া ব্যবহার করে: কোনো মিসকীনকে ঢুকতে দিয়ো না। নিষেধটা বাইরে থেকে মিসকীনের প্রতি, ভেতরে ভেতরে মালিকদের নিজেদের প্রতি।"
          },
          {
            "en": "The noun is miskin, indefinite, and the Muyassar draws out what that does: ahadan min al-masakin, anyone at all of the poor. Ibn Kathir uses faqir, another common word for the needy, in his gloss. Then there are two small words. Al-yawm, today, fixes the plan to a particular day, this harvest. 'Alaykum, upon you, pictures the poor coming in on the owners, into their company and their presence, and Ibn Kathir keeps the phrase in his paraphrase: yadkhuluha 'alaykum, enter it upon you. The sentence is short, and every part of it is aimed at the gate.",
            "bn": "বিশেষ্যটি মিসকীন, কোনো নির্দিষ্ট লোক নয়। মুয়াসসার এর অর্থটা খুলে বলে: আহাদান মিনাল মাসাকীন, মিসকীনদের যে-কেউ। ইবন কাসীর তাঁর ব্যাখ্যায় ব্যবহার করেন ফকির শব্দটি, অভাবী মানুষের জন্য আরেকটি পরিচিত শব্দ। এরপর আছে ছোট দুটি শব্দ। আল-ইয়াওম, আজ, পরিকল্পনাকে বেঁধে দেয় নির্দিষ্ট একটি দিনে, এই ফসল তোলার দিনে। আলাইকুম, তোমাদের কাছে, এমন ছবি আঁকে যেন মিসকীনরা মালিকদের মাঝখানে, তাদের চোখের সামনে এসে পড়ছে। ইবন কাসীরও ব্যাখ্যায় কথাটা রেখে দেন: ইয়াদখুলুহা আলাইকুম, সেখানে ঢুকে তোমাদের সামনে এসে পড়বে। বাক্য ছোট, কিন্তু এর প্রতিটি অংশের নিশানা ওই ফটক।"
          }
        ]
      },
      {
        "h": {
          "en": "The Regulars of the Harvest",
          "bn": "ফসলের দিনের চেনা মুখ"
        },
        "p": [
          {
            "en": "Who were the poor the owners meant to keep out? The commentators answer from the garden's history. Al-Qurtubi, at this very verse, gives a single line: their father used to let the poor and the needy know, so that they would be present at the time of reaping and cutting the fruit. The poor, then, were not strangers who might wander in by chance. They were people who had been told to come, and who knew the season when it arrived. What the owners whispered about was the end of an invitation.",
            "bn": "মালিকেরা যে মিসকীনদের ঠেকাতে চাইছিল, তারা কারা? তাফসীরকারেরা উত্তর দেন বাগানের অতীত থেকে। কুরতুবী ঠিক এই আয়াতে একটি মাত্র বাক্য বলেন: তাদের বাবা ফকির-মিসকীনদের খবর দিয়ে রাখতেন, যাতে ফসল কাটা আর ফল পাড়ার সময় তারা হাজির থাকে। তাহলে এই মিসকীনরা হঠাৎ ঢুকে পড়া অচেনা লোক ছিল না। তাদের আসতে বলা হতো, মৌসুম এলে তারা নিজেরাই টের পেত। মালিকেরা চুপিচুপি যা নিয়ে কথা বলছিল, তা আসলে বহুদিনের এক দাওয়াত বন্ধ করে দেওয়া।"
          },
          {
            "en": "Al-Baghawi, at the opening of the story in 68:17, relates through Muhammad ibn Marwan from al-Kalbi from Abu Salih from Ibn Abbas (RA) what the poor used to receive. When the date palms were cut, everything the sickle passed over was for the poor, and so was fruit falling where the mat was spread; at the grain harvest, what the sickle missed, and at threshing, whatever scattered. Al-Qurtubi, at the same verse, carries a version of this report from Ibn Abbas, with fruit falling off the mat rather than onto it, and adds that in their father's lifetime orphans, widows and the poor lived on it.",
            "bn": "গল্পের শুরুতে, ৬৮:১৭ আয়াতে, বাগাভী মুহাম্মাদ ইবন মারওয়ান থেকে, তিনি কালবী থেকে, তিনি আবু সালিহ থেকে, তিনি ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন মিসকীনরা কী পেত। খেজুর কাটার সময় কাস্তে যা এড়িয়ে যেত, তা ছিল মিসকীনদের। বিছানো চাটাইয়ে যে ফল পড়ত, তাও তাদের। শস্য কাটার সময় কাস্তে যা ফেলে যেত, তা তাদের, আর মাড়াইয়ের সময় যা ছিটকে পড়ত, তাও। কুরতুবীও ওই আয়াতেই ইবন আব্বাস থেকে এ বর্ণনার একটি রূপ আনেন। তাঁর ভাষ্যে ফল চাটাইয়ে পড়লে নয়, চাটাইয়ের বাইরে পড়লে তা মিসকীনদের। সঙ্গে তিনি যোগ করেন, তাদের বাবার জীবদ্দশায় এতিম, বিধবা আর মিসকীনরা এর উপর ভর করেই বাঁচত।"
          },
          {
            "en": "Al-Qurtubi, still at 68:17, also cites as-Suddi through Asbat for a simpler picture: their father was a righteous man, and when his fruit ripened the poor would come to him, and he did not stop them from going in, eating from it and taking provision away. Ma'arif al-Qur'an, telling the story at 68:17, says that for this reason the poor always gathered at the orchard when the fruit was picked and the grain separated from the chaff. In these reports, the miskin of the verse are the regulars of the harvest.",
            "bn": "৬৮:১৭ আয়াতেই কুরতুবী আসবাতের সূত্রে সুদ্দীর বর্ণনাও আনেন, যেখানে ছবিটা আরও সরল। তাদের বাবা ছিলেন নেককার মানুষ। ফল পাকলে মিসকীনরা তাঁর কাছে আসত, আর তিনি তাদের ভেতরে ঢুকতে, খেতে, সঙ্গে করে কিছু নিয়ে যেতে বাধা দিতেন না। মাআরিফুল কুরআন ৬৮:১৭ আয়াতে কাহিনিটি বলতে গিয়ে জানায়, এ কারণেই ফল পাড়া আর তুষ থেকে শস্য আলাদা করার সময় মিসকীনরা সব সময় বাগানে জড়ো হতো। এসব বর্ণনায় আয়াতের মিসকীন তাই ফসলের দিনের চেনা মুখ।"
          }
        ]
      },
      {
        "h": {
          "en": "After the Father Was Gone",
          "bn": "বাবা চলে যাওয়ার পর"
        },
        "p": [
          {
            "en": "The verse says today, and the reports explain what had changed. At-Tabari, at this verse, cites Qatada: when their father died, they went early to the garden and said, la yadkhulannaha al-yawma 'alaykum miskin. Al-Qurtubi, at 68:17, frames it the same way in his own words. The garden belonged to a man who paid Allah's due from it, and when he died it passed to his children, who withheld its good from people and were stingy with Allah's right in it. The father's practice is the background against which today is spoken.",
            "bn": "আয়াতে আছে 'আজ', আর বর্ণনাগুলো বলে দেয় কী বদলে গিয়েছিল। তাবারী এই আয়াতে কাতাদার কথা আনেন: তাদের বাবা মারা গেলে তারা ভোরে বাগানে গিয়ে বলল, লা ইয়াদখুলান্নাহাল ইয়াওমা আলাইকুম মিসকীন। কুরতুবী ৬৮:১৭ আয়াতে নিজের ভাষায় কথাটা একইভাবে বলেন। বাগানটি ছিল এমন এক লোকের, যিনি এর থেকে আল্লাহর হক আদায় করতেন। তিনি মারা গেলে বাগান গেল তাঁর সন্তানদের হাতে। তারা মানুষকে এর কল্যাণ থেকে বঞ্চিত করল, আর এতে আল্লাহর যে হক ছিল তা দিতে কার্পণ্য করল। 'আজ' কথাটার পেছনে তাই দাঁড়িয়ে আছে বাবার সেই রীতি।"
          },
          {
            "en": "The reports also give the heirs' reasoning, and they do not all give the same reason. In the Ibn Abbas report as al-Baghawi has it, the father died and his three sons inherited, and they said: by Allah, the wealth is little and the dependants are many; this used to be done when the wealth was much and the dependants few, and now we cannot do it. Al-Qurtubi's version of the report has them say briefly that wealth has shrunk and dependants have grown. As-Suddi's version, in al-Qurtubi, is blunter: why should we give our wealth to these poor?",
            "bn": "উত্তরাধিকারীরা কেন এমন ভাবল, বর্ণনাগুলো তাও জানায়, তবে সবাই একই কারণ বলে না। বাগাভী যেভাবে ইবন আব্বাসের বর্ণনা এনেছেন, তাতে বাবা মারা যাওয়ার পর তাঁর তিনজন ছেলে বাগানের মালিক হলো। তারা বলল, আল্লাহর কসম, সম্পদ কম, খাওয়ার মুখ অনেক। এ কাজ চলত যখন সম্পদ ছিল বেশি আর পরিবার ছিল ছোট। এখন আর আমাদের পক্ষে তা সম্ভব নয়। কুরতুবীর আনা রূপে তারা সংক্ষেপে বলে, সম্পদ কমেছে, পরিবার বেড়েছে। কুরতুবীর উদ্ধৃত সুদ্দীর বর্ণনায় কথাটা আরও খোলামেলা: এসব মিসকীনকে আমরা আমাদের সম্পদ দেব কেন?"
          },
          {
            "en": "On where the garden was, al-Baghawi's Ibn Abbas report places it in Yemen, two farsakhs short of San'a, and names it ad-Darawan. Al-Qurtubi reports al-Kalbi giving the same distance, and then, under the words it is said, a garden at Dawran, a farsakh from San'a. He also reports, again with it is said, that the owners lived a short while after Isa (AS) was raised up. None of this changes what the verse says. The details are kept here as the sources give them, attributed, and nothing is added to them.",
            "bn": "বাগানটি কোথায় ছিল, সে বিষয়ে বাগাভীর আনা ইবন আব্বাসের বর্ণনা বলে, ইয়েমেনে, সানআ থেকে দুই ফারসাখ আগে, আর এর নাম ছিল আদ-দারওয়ান। কুরতুবী কালবী থেকে একই দূরত্বের কথা আনেন। তারপর 'বলা হয়' বলে উল্লেখ করেন দাওরানের এক বাগানের কথা, যা সানআ থেকে এক ফারসাখ দূরে। 'বলা হয়' বলেই তিনি আরও জানান, বাগানের মালিকেরা ছিল ঈসা (আঃ)-কে তুলে নেওয়ার কিছুকাল পরের লোক। এর কোনোটিই আয়াতের বক্তব্য বদলায় না। তথ্যগুলো এখানে রাখা হলো উৎস যেভাবে দিয়েছে সেভাবে, নাম উল্লেখ করে, কিছু না জুড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Voices Dropped",
          "bn": "গলা নামল কেন"
        },
        "p": [
          {
            "en": "As-Sa'di reads the whole plan from this verse. They went early, he says, before people had spread out, and they urged each other besides to keep the poor and the needy away; and from the intensity of their greed and their stinginess, they spoke these words in a whisper, afraid that someone would hear them and tell the poor. Ma'arif al-Qur'an says the same of the low voices: they spoke softly lest a poor man should overhear and come along with them. In both, the whisper is a precaution taken against the poor.",
            "bn": "সা'দী এই আয়াত থেকেই পুরো পরিকল্পনাটা পড়ে নেন। তাঁর ভাষায়, মানুষ চারদিকে ছড়িয়ে পড়ার আগেই তারা ভোরে বেরিয়ে পড়ল। সঙ্গে পরস্পরকে তাগিদ দিল, ফকির-মিসকীনদের যেন ঢুকতে দেওয়া না হয়। আর লোভ ও কৃপণতা এত তীব্র ছিল যে কথাগুলো তারা বলছিল ফিসফিস করে, পাছে কেউ শুনে ফেলে আর গিয়ে মিসকীনদের জানিয়ে দেয়। মাআরিফুল কুরআনও নিচু গলার একই ব্যাখ্যা দেয়: তারা আস্তে কথা বলছিল, যাতে কোনো মিসকীন শুনে তাদের সঙ্গ না নেয়। দুই ব্যাখ্যাতেই ফিসফিসানি হলো মিসকীনদের বিরুদ্ধে নেওয়া সাবধানতা।"
          },
          {
            "en": "Ibn Kathir, at 68:17, states the aim that precaution served. They swore among themselves to cut the fruit at night so that no poor person or beggar would know about them, so that the whole crop would remain theirs and they would give none of it in charity. Al-Baghawi has them set out while it was still dark, to cut it before the poor came out. The secrecy, the early hour and the sentence in this verse are three parts of the same plan, and the sentence is its centre: it names who must not get in.",
            "bn": "সেই সাবধানতার উদ্দেশ্য কী ছিল, ইবন কাসীর ৬৮:১৭ আয়াতে তা স্পষ্ট করেন। তারা নিজেদের মধ্যে কসম খেল, রাতেই ফল কেটে নেবে, যাতে কোনো ফকির বা ভিক্ষুক তাদের খবর না পায়। তাহলে পুরো ফসল তাদের হাতেই থাকবে, এর থেকে কিছুই সদকা করতে হবে না। বাগাভীর বর্ণনায় তারা রওনা হয় রাতের অন্ধকার থাকতেই, মিসকীনরা বের হওয়ার আগেই ফল কেটে নিতে। গোপনীয়তা, ভোরের আগের সময় আর এই আয়াতের বাক্য, তিনটি একই পরিকল্পনার অংশ। আর বাক্যটিই এর কেন্দ্র, কারণ কাকে ঢুকতে দেওয়া যাবে না, তা সে-ই নাম ধরে বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Share on Reaping Day",
          "bn": "ফসল কাটার দিনের ভাগ"
        },
        "p": [
          {
            "en": "Al-Qurtubi draws a point of law from the story at 68:17. Some scholars, he reports, said that whoever reaps a crop or cuts fruit should share some of it with those who are present, and that this is the meaning of wa-atu haqqahu yawma hasadihi, and give its due on the day of its harvest, in 6:141. The report continues that this due is other than zakat, and al-Qurtubi refers the reader to his discussion under al-An'am. Others, he says, held that the harvester must leave what the reapers miss, and some devout people sought their food from such leavings.",
            "bn": "কুরতুবী ৬৮:১৭ আয়াতে এই কাহিনি থেকে একটি বিধানের কথা টানেন। তিনি জানান, কিছু আলিম বলেছেন, কেউ ফসল কাটলে বা ফল পাড়লে উপস্থিত লোকদেরও তা থেকে কিছু ভাগ দেবে। তাঁদের মতে ৬:১৪১ আয়াতের ওয়া আতূ হাক্কাহু ইয়াওমা হাসাদিহী, অর্থাৎ ফসল কাটার দিন এর হক আদায় করো, কথাটির অর্থ এটাই। বর্ণনাটি আরও বলে, এই হক যাকাত থেকে আলাদা। কুরতুবী এ বিষয়ে পাঠককে সূরা আনআমে তাঁর আলোচনার দিকে ফিরিয়ে দেন। অন্যরা বলেছেন, ফসল কাটার সময় যা কাটুনিদের হাত ফসকে থেকে যায়, মালিককে তা রেখে দিতে হবে। কিছু ইবাদতগুজার মানুষ এমন পড়ে থাকা শস্য থেকেই নিজেদের খাবার জোগাড় করতেন।"
          },
          {
            "en": "Whether that due is zakat or something separate is a question al-Qurtubi sends to his commentary on al-An'am, which was not consulted for this article, and the article does not rule on it. He then weighs two explanations of a reported ban on reaping at night, a report he gives without a source and which is not relied on here, and prefers the explanation tied to the poor, because, he says, the punishment came on account of what the owners intended in barring the poor. None of the commentaries consulted for this verse attaches a hadith with a confirmable source, so none is quoted.",
            "bn": "সেই হক যাকাতই, নাকি আলাদা কিছু, এ প্রশ্নের জন্য কুরতুবী পাঠককে পাঠান সূরা আনআমের তাফসীরে। সেই অংশ এ লেখার জন্য আনা হয়নি, তাই এখানে এ নিয়ে কোনো রায় দেওয়া হচ্ছে না। এরপর তিনি রাতে ফসল কাটা নিষেধের এক বর্ণনার দুটি ব্যাখ্যা তুলনা করেন। বর্ণনাটি তিনি কোনো সূত্র ছাড়া আনেন, আর এ লেখা তার উপর নির্ভর করে না। তিনি মিসকীনদের সঙ্গে যুক্ত ব্যাখ্যাটিকেই বেশি সঠিক মনে করেন। কারণ তাঁর ভাষায়, শাস্তি এসেছিল মালিকেরা মিসকীনদের আটকাতে চেয়েছিল বলেই। এ আয়াতের জন্য যে তাফসীরগুলো আনা হয়েছে, তার কোনোটিতেই যাচাই করা যায় এমন সূত্রসহ কোনো হাদিস নেই, তাই এখানে কোনো হাদিস উদ্ধৃত করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Story Told to Makkah",
          "bn": "মক্কাকে শোনানো কাহিনি"
        },
        "p": [
          {
            "en": "The commentators read the garden as a parable, and they differ on the test it mirrors. Ibn Kathir calls it a parable Allah struck for the disbelievers of Quraysh, over the great mercy of sending Muhammad ﷺ to them, which they met with denial. As-Sa'di says the deniers were given wealth, children and long life, perhaps as a leading-on, and were deluded by it as the garden's partners were, sure it lay in their hands. Al-Baghawi and al-Qurtubi name drought and hunger as the test, and Ma'arif al-Qur'an a famine that gripped Makkah after the migration.",
            "bn": "তাফসীরকারেরা বাগানের কাহিনিকে উপমা হিসেবে পড়েন, তবে এটি কোন পরীক্ষার প্রতিচ্ছবি, তা নিয়ে তাঁদের মত ভিন্ন। ইবন কাসীর বলেন, এ উপমা আল্লাহ দিয়েছেন কুরাইশের কাফিরদের জন্য। মুহাম্মাদ ﷺ-কে তাদের কাছে পাঠানো ছিল বিরাট রহমত, আর তারা তার জবাব দিয়েছিল অস্বীকার দিয়ে। সা'দী বলেন, অস্বীকারকারীদের সম্পদ, সন্তান আর দীর্ঘ আয়ু দেওয়া হয়েছিল, হয়তো ঢিল দিয়ে ধীরে ধীরে পাকড়াওয়ের দিকে টেনে নিতে। বাগানের অংশীদারেরা যেমন ধরে নিয়েছিল সবকিছু তাদের হাতের মুঠোয়, এরাও তেমনি ধোঁকায় পড়েছিল। বাগাভী ও কুরতুবীর মতে পরীক্ষাটি ছিল খরা আর ক্ষুধা। মাআরিফুল কুরআনের মতে, হিজরতের পর মক্কাকে চেপে ধরা এক দুর্ভিক্ষ।"
          },
          {
            "en": "Because this article speaks of the owners as a group, this needs saying plainly. The verse describes these owners, in this story, and what they said to each other on that morning. It licenses nothing against any living person or community, and it is no verdict on the wealthy as a class, on heirs, or on anybody who has had to give less than before. The commentators read the story as a parable for its first hearers. A reader who wants to use it rightly begins with his own harvest, not with somebody else's.",
            "bn": "এ লেখা যেহেতু মালিকদের কথা দল হিসেবে বলছে, তাই একটা কথা সোজাসুজি বলা দরকার। আয়াতটি এই কাহিনির এই মালিকদের বর্ণনা দেয়, আর সেই সকালে তারা পরস্পরকে কী বলেছিল তা জানায়। জীবিত কোনো ব্যক্তি বা কোনো জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। ধনীদের গোটা শ্রেণি, উত্তরাধিকারী, কিংবা আগের চেয়ে কম দান করতে বাধ্য হয়েছেন এমন কারও সম্পর্কেও এটি কোনো রায় নয়। তাফসীরকারেরা কাহিনিটিকে পড়েছেন এর প্রথম শ্রোতাদের জন্য উপমা হিসেবে। যে পাঠক একে ঠিকভাবে কাজে লাগাতে চান, তিনি শুরু করেন নিজের ফসল দিয়ে, অন্যের ফসল দিয়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Harvest Has Its Today",
          "bn": "প্রতিটি ফসলেরই একটা আজ আছে"
        },
        "p": [
          {
            "en": "What the verse leaves its reader lies in its own words. Miskin, indefinite: the plan was drawn so that no poor person at all would be let in, not some particular troublesome man. Al-yawm: a custom from the father's lifetime, in the reports, was to stop on a particular day, and to stop quietly. 'Alaykum: the poor are spoken of as coming in on the owners, when the reports remember them as people the father had told to come. Each word moves the poor from the inside of the harvest to the far side of the gate.",
            "bn": "আয়াতটি পাঠকের জন্য যা রেখে যায়, তা এর নিজের শব্দগুলোতেই। মিসকীন, অনির্দিষ্ট: পরিকল্পনা এমনভাবে করা, যাতে কোনো মিসকীনই ঢুকতে না পারে, বিশেষ কোনো ঝামেলার লোক নয়। আল-ইয়াওম: বর্ণনা অনুযায়ী বাবার আমল থেকে চলে আসা রীতি থামবে নির্দিষ্ট একটি দিনে, আর থামবে নিঃশব্দে। আলাইকুম: মিসকীনদের কথা বলা হচ্ছে এমনভাবে, যেন তারা মালিকদের উপর এসে পড়ছে। অথচ বর্ণনাগুলো তাদের মনে রেখেছে এমন মানুষ হিসেবে, যাদের বাবা নিজেই আসতে বলতেন। প্রতিটি শব্দ মিসকীনদের ফসলের ভেতর থেকে সরিয়ে ফটকের বাইরে নিয়ে যায়।"
          },
          {
            "en": "A reader's own harvests are rarely gardens: a wage, a good month in business, an inheritance, a table with food to spare. Each has its day, and on that day there is usually somebody who used to be let in. The verse does not set out what to give; that belongs to the law and to 6:141 in its place. It shows how a closed gate sounds, and that the closing was spoken softly. What had come upon the garden in the night, and what the owners found there in 68:25 to 68:33, belongs to the verses that tell it.",
            "bn": "পাঠকের নিজের ফসল সাধারণত বাগান নয়। বেতন, ব্যবসার ভালো একটা মাস, উত্তরাধিকার, কিংবা বাড়তি খাবারে ভরা দস্তরখান। প্রত্যেকটির একটা দিন আছে, আর সেদিন সাধারণত এমন কেউ থাকে, যাকে আগে ঢুকতে দেওয়া হতো। কী দিতে হবে, আয়াতটি তা বলে না। সেটা শরীয়তের বিষয়, আর নিজের জায়গায় ৬:১৪১ আয়াতের বিষয়। আয়াতটি দেখায়, ফটক বন্ধ করার কথা শুনতে কেমন, আর সেই কথা বলা হয়েছিল নিচু গলায়। রাতের বেলা বাগানের উপর কী নেমে এসেছিল, আর ৬৮:২৫ থেকে ৬৮:৩৩ আয়াতে মালিকেরা সেখানে গিয়ে কী দেখল, তা সেসব আয়াতেরই আলোচনা।"
          }
        ]
      }
    ]
  },
  "68:25": {
    "sections": [
      {
        "h": {
          "en": "Four Words on the Road",
          "bn": "পথের চারটি শব্দ"
        },
        "p": [
          {
            "en": "Wa-ghadaw 'ala hardin qadirin: and they went out early upon hard, able. The verse has four Arabic words and stands between a whisper and a shock. In 68:24 the owners of the garden agree that no poor person shall come in today; in 68:26 they see what is left of it. This verse holds them in between, on the way. Its first word is their own. In 68:22 they had called to each other ighdu, go early, and ghadaw says that they did so.",
            "bn": "ওয়া গাদাও আলা হারদিন কাদিরীন: আর তারা ভোরে বেরিয়ে পড়ল 'হারদ'-এর উপর, সক্ষম হয়ে। আয়াতে আরবি শব্দ চারটি। একদিকে ফিসফিসানি আর অন্যদিকে ধাক্কা, মাঝখানে এর জায়গা। ৬৮:২৪ আয়াতে বাগানের মালিকেরা ঠিক করে নেয়, আজ কোনো মিসকীন ঢুকবে না। ৬৮:২৬ আয়াতে তারা দেখে বাগানের কী দশা হয়েছে। এ আয়াত তাদের ধরে রাখে দুইয়ের মাঝে, পথে। প্রথম শব্দটা তাদেরই মুখের। ৬৮:২২ আয়াতে তারা একে অপরকে ডেকেছিল ইগদূ বলে, ভোরে চলো। গাদাও জানিয়ে দেয়, তারা ঠিক তা-ই করেছে।"
          },
          {
            "en": "The word that slows every commentator down is the third, hard, from the letters h-r-d. A search of the Qur'an's text finds it nowhere else, so no second verse settles its meaning. At-Tabari says plainly that the interpreters differed over it, and lists their answers in turn; al-Baghawi begins from the language, where he says it can mean aim, withholding or anger. What follows keeps those answers apart, with their owners, because each gives the owners of the garden a slightly different face as they walk.",
            "bn": "যে শব্দে এসে সব তাফসীরকার থামেন, তা তৃতীয় শব্দটি, হারদ। এর মূল অক্ষর হা, রা, দাল। কুরআনের পাঠে খুঁজলে শব্দটি আর কোথাও মেলে না, তাই অন্য কোনো আয়াত এসে এর অর্থ ঠিক করে দেয় না। তাবারী সোজাসুজি বলেন, এর ব্যাখ্যায় মুফাসসিরদের মতভেদ আছে। তারপর একে একে মতগুলো সাজিয়ে দেন। বাগাভী শুরু করেন ভাষা থেকে: শব্দটির অর্থ হতে পারে লক্ষ্য, আটকে রাখা অথবা রাগ। নিচে মতগুলো আলাদা আলাদাই রাখা হলো, কার কোনটি তা বলে। কারণ একেক অর্থে পথচলা মালিকদের চেহারা একটু একটু বদলে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "In Earnest and Agreed",
          "bn": "পাকা ইরাদা, এক মত"
        },
        "p": [
          {
            "en": "The first group hears determination. In at-Tabari, Mujahid says 'ala jidd, in earnest, and able in themselves; Qatada says in earnest about their affair; Ibn Zayd says much the same. Al-Hasan's answer comes with the narrator's hesitation left in: with effort, or he said, in earnest. At-Tabari places at the head of this group a gloss from Ibn Abbas (RA), dhawi qudra, people possessed of ability, and al-Baghawi also relates from him 'ala qudra, upon ability. Here the word describes the force they went with.",
            "bn": "প্রথম দল শব্দটিতে শোনেন দৃঢ়তা। তাবারীর বর্ণনায় মুজাহিদ বলেন আলা জিদ্দিন, মানে মন শক্ত করে, আর নিজেদের ধারণায় সক্ষম হয়ে। কাতাদা বলেন, নিজেদের কাজে তারা ছিল একাগ্র। ইবন যায়দের কথাও প্রায় এক। হাসানের উত্তরটি এসেছে বর্ণনাকারীর দ্বিধাসহ: পরিশ্রম নিয়ে, অথবা তিনি বলেছেন, মন শক্ত করে। এ দলের শুরুতে তাবারী রেখেছেন ইবন আব্বাস (রাঃ)-এর ব্যাখ্যা, যাবী কুদরাহ, সামর্থ্যের অধিকারী। বাগাভীও তাঁর থেকে আনেন আলা কুদরাহ, সামর্থ্যের উপর। এখানে শব্দটি বলে দেয়, তারা কতটা জোর নিয়ে চলছিল।"
          },
          {
            "en": "A second group hears agreement. Mujahid, through another chain, and Ikrima say 'ala amrin mujma', upon a matter settled together, and al-Baghawi adds al-Qurazi to them. A report from Mujahid in at-Tabari gives the talk behind it: the field had been their father's, they were brothers, and they said, we will feed no poor man from it until we know what it yields. Al-Baghawi joins this group to the meaning of aim, since a person who aims at something is earnest and decided about it.",
            "bn": "দ্বিতীয় দল শোনেন ঐকমত্য। অন্য এক সনদে মুজাহিদ, আর ইকরিমা, দুজনেই বলেন আলা আমরিন মুজমা, মানে সবাই মিলে ঠিক করা এক সিদ্ধান্তের উপর। বাগাভী তাঁদের সঙ্গে কুরাযীর নামও যোগ করেন। মুজাহিদ থেকে তাবারীর এক বর্ণনায় পেছনের আলাপটুকুও আছে। ক্ষেতটা ছিল তাদের বাবার, তারা ছিল ভাই ভাই। তারা বলল, কতটা ফলন হয় তা না জানা পর্যন্ত কোনো মিসকীনকে এখান থেকে খাওয়াব না। বাগাভী এ মতকে মিলিয়ে দেন লক্ষ্য অর্থটির সঙ্গে। যে কোনো কিছুর দিকে লক্ষ্য স্থির করে, সে তাতে একাগ্র আর কৃতসংকল্পই হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Flood Heading for Fruit",
          "bn": "ফলের বাগানমুখী ঢল"
        },
        "p": [
          {
            "en": "At-Tabari does choose. The known meaning of hard in the speech of the Arabs, he says, is qasd, heading for something, and he brings a line of verse to show it: a flood has come by the command of Allah, yahrudu harda al-jannati al-mughillah, heading straight for the fruitful garden (our translation). So the reading he finds most fitting is that they went out early upon a matter they had aimed at and relied on, and had kept secret among themselves, able to do it as they saw it.",
            "bn": "তাবারী এখানে একটি মত বেছে নেন। তিনি বলেন, আরবদের ভাষায় হারদ শব্দের পরিচিত অর্থ কাসদ, মানে কোনো কিছুর দিকে সোজা এগোনো। প্রমাণ হিসেবে আনেন কবিতার একটি চরণ: আল্লাহর হুকুমে এক ঢল এসেছে, ইয়াহরুদু হারদাল জান্নাতিল মুগিল্লাহ, সোজা ছুটছে ফলে ভরা বাগানের দিকে (আমাদের অনুবাদ)। তাই তাঁর কাছে সবচেয়ে মানানসই ব্যাখ্যা হলো, তারা ভোরে বেরিয়েছিল এমন এক কাজে, যা তারা লক্ষ্য ঠিক করে, তাতে ভরসা রেখে, নিজেদের মধ্যে গোপন করে রেখেছিল, আর নিজেদের ধারণায় তা করতে সক্ষম ছিল।"
          },
          {
            "en": "Al-Qurtubi opens with the same sense: upon an aim, and an ability within themselves, thinking they already had what they wanted in hand. He says Ibn Abbas (RA) and others gave this meaning, quotes the same verse in two wordings, and cites al-Mubarrad that mughillah means having a yield. The line stays in the mind for a reason the commentators do not mention, so it is offered only as our own observation. In the poem something sent by Allah's command heads for a garden. In 68:19 something from their Lord had reached this one before its owners set out.",
            "bn": "কুরতুবীও শুরু করেন একই অর্থ দিয়ে: লক্ষ্য নিয়ে, মনে মনে সামর্থ্য ধরে, এই ভেবে যে যা চেয়েছিল তা হাতের মুঠোয় এসে গেছে। তিনি বলেন, এ অর্থ ইবন আব্বাস (রাঃ) ও অন্যরা দিয়েছেন। একই চরণ তিনি দুই রকম শব্দে আনেন, আর মুবাররাদ থেকে জানান, মুগিল্লাহ মানে যার ফলন আছে। চরণটি মনে গেঁথে থাকার আরেকটি কারণ আছে। তাফসীরকারেরা তা বলেননি, তাই এটুকু কেবল আমাদের নিজেদের ভাবনা। কবিতায় আল্লাহর হুকুমে পাঠানো কিছু ছুটছে এক বাগানের দিকে। আর ৬৮:১৯ আয়াতে মালিকেরা রওনা হওয়ার আগেই তাদের রবের কাছ থেকে কিছু একটা এসে এ বাগান ঘুরে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Like Camels Gone Dry",
          "bn": "দুধ কমে যাওয়া উটের মতো"
        },
        "p": [
          {
            "en": "Abu Ubayda and al-Qutaybi, in al-Qurtubi and al-Baghawi, take hard as withholding. Their evidence is how Arabs spoke of animals and weather: haradat al-ibil, the camels' milk ran low, and haradat as-sanah, the year held back its rain. On this reading, al-Baghawi says, they went out with their intention fixed on keeping the poor away. As-Sa'di explains the verse along this line: upon holding back and refusing what was Allah's right, and that in an ugly state of hardness and lack of mercy.",
            "bn": "কুরতুবী ও বাগাভীর বর্ণনায় আবু উবাইদা আর কুতাবী হারদ শব্দের অর্থ ধরেন আটকে রাখা। তাঁদের প্রমাণ পশু আর আবহাওয়া নিয়ে আরবদের মুখের কথা: হারাদাতিল ইবিল, উটের দুধ কমে গেছে; হারাদাতিস সানাহ, বছরটা বৃষ্টি আটকে রেখেছে। বাগাভী বলেন, এ অর্থে তারা বেরিয়েছিল মিসকীনদের ঠেকানোর নিয়ত পাকা করে। সা'দীও আয়াতটি এ ধারায় বোঝান: আল্লাহর হক আটকে রাখা আর না দেওয়ার উপর, তাও আবার নিষ্ঠুর, দয়াহীন এক কুৎসিত অবস্থায়।"
          },
          {
            "en": "At-Tabari knows this reading too, from some of the Basran experts in Arabic, and holds back from it. He grants that it has a basis, but says he knows of no early scholar who gave it, and he does not think it allowed to go past what the early authorities agreed on. The Muyassar brings the two senses together: upon their evil aim of keeping the poor from the garden's fruit. The dispute is about one word. The plan itself is not in doubt, since 68:24 has already put it in the owners' own mouths.",
            "bn": "এ মত তাবারীরও জানা, বসরার কয়েকজন আরবি ভাষাবিদের কাছ থেকে। তবু তিনি এটি নেন না। এর একটা ভিত্তি আছে, তা তিনি মানেন। কিন্তু বলেন, আগের যুগের কোনো আলিম এ কথা বলেছেন বলে তাঁর জানা নেই, আর তাঁরা যে বিষয়ে একমত তার বাইরে যাওয়া তাঁর মতে জায়েয নয়। মুয়াসসার দুটি অর্থকে এক করে আনে: বাগানের ফল থেকে মিসকীনদের বঞ্চিত করার মন্দ লক্ষ্য নিয়ে। মতভেদ কেবল একটি শব্দ নিয়ে। পরিকল্পনাটা নিয়ে কোনো সন্দেহ নেই, ৬৮:২৪ আয়াতে মালিকেরা নিজের মুখেই তা বলে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Rage, Want, or Keeping Apart",
          "bn": "ক্ষোভ, অভাব, নাকি আলাদা থাকা"
        },
        "p": [
          {
            "en": "Others hear a mood. At-Tabari reports from Sufyan 'ala hanaq, upon rage, and sets beside it a line of Arabic poetry in which hard is anger. Al-Qurtubi gives anger from as-Suddi and Sufyan, and al-Baghawi, from ash-Sha'bi and Sufyan, says at whom: rage and anger at the poor. Ma'arif al-Qur'an mentions both preventing and anger. Nothing in these verses shows the poor doing anything to earn it. Our own reflection is that a gate may be easier to shut once we have made ourselves angry with the people outside it.",
            "bn": "কেউ কেউ শব্দটিতে শোনেন মনের অবস্থা। তাবারী সুফিয়ান থেকে আনেন আলা হানাক, মানে ক্ষোভ নিয়ে। পাশে রাখেন আরবি কবিতার এক চরণ, যেখানে হারদ মানে রাগ। কুরতুবী রাগের অর্থটি আনেন সুদ্দী ও সুফিয়ান থেকে। বাগাভী শা'বী ও সুফিয়ান থেকে এনে বলে দেন রাগটা কাদের উপর: মিসকীনদের উপর ক্ষোভ আর রাগ। মাআরিফুল কুরআন ঠেকানো আর রাগ, দুটোই উল্লেখ করে। অথচ মিসকীনরা রাগের মতো কিছু করেছে, এ আয়াতগুলোতে তার কোনো চিহ্ন নেই। আমাদের নিজেদের ভাবনা: বাইরের মানুষগুলোর উপর মনটাকে একবার রাগিয়ে তুলতে পারলে দরজা বন্ধ করা হয়তো সহজ হয়ে যায়।"
          },
          {
            "en": "Al-Hasan appears a second time, with a different answer. Through Ma'mar, at-Tabari reports from him 'ala faqah, in need, and al-Qurtubi has it as need and want. Neither explains it further. Al-Qurtubi then adds, under the words it is said, being alone: hard as moving away from one's people and not mixing with them, as a star is called harid when it stands apart from the others. He also relays that hard was a name, of their town according to al-Azhari, of their garden according to as-Suddi. He ranks none of these.",
            "bn": "হাসানের নাম আসে দ্বিতীয়বার, এবার অন্য উত্তর নিয়ে। মা'মারের সূত্রে তাবারী তাঁর থেকে আনেন আলা ফাকাহ, মানে অভাবের মধ্যে। কুরতুবীর ভাষ্যে তা প্রয়োজন ও অভাব। দুজনের কেউই এর বেশি খুলে বলেন না। এরপর কুরতুবী 'বলা হয়' বলে যোগ করেন একা থাকার অর্থ: নিজের লোকজন থেকে সরে যাওয়া, তাদের সঙ্গে না মেশা। যে তারা অন্য তারাদের থেকে দূরে একলা থাকে, তাকেও বলে হারীদ। হারদ একটি নাম, এমন মতও তিনি আনেন: আযহারীর মতে তাদের জনপদের নাম, সুদ্দীর মতে তাদের বাগানের। এগুলোর কোনোটিকে তিনি অন্যটির উপরে রাখেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Able, as They Saw It",
          "bn": "নিজেদের চোখে সক্ষম"
        },
        "p": [
          {
            "en": "The last word, qadirin, able, raises its own question: able to do what? Qatada says, over their garden, in their own minds. Al-Baghawi spells that out: over their garden and its fruit, with no one to come between them and it. Ash-Sha'bi, in al-Qurtubi, says, over the poor. Al-Farra' takes the word another way, from measuring and deciding: they had settled their affair and built on it. Al-Qurtubi adds one more, under it is said: they had the means, and withheld although they had.",
            "bn": "শেষ শব্দ কাদিরীন, সক্ষম। এ শব্দও একটা প্রশ্ন তোলে: কিসে সক্ষম? কাতাদা বলেন, নিজেদের বাগানের উপর, তাদের নিজেদের মনে। বাগাভী কথাটা খুলে দেন: নিজেদের বাগান আর তার ফলের উপর, মাঝখানে বাধা দেওয়ার কেউ নেই। কুরতুবীর বর্ণনায় শা'বী বলেন, মিসকীনদের উপর। ফাররা শব্দটিকে নেন অন্য দিক থেকে, হিসাব করে স্থির করার অর্থে: তারা নিজেদের ব্যাপার ঠিক করে নিয়েছিল আর তার উপরই সব সাজিয়েছিল। কুরতুবী 'বলা হয়' বলে আরেকটি মত যোগ করেন: তাদের সংগতি ছিল, থাকার পরও তারা দেয়নি।"
          },
          {
            "en": "One small phrase keeps returning in these explanations. Mujahid, Qatada and Ibn Zayd all say fi anfusihim, in themselves; al-Qurtubi says they were thinking so; the Muyassar says fully able to carry it out, as they claimed; as-Sa'di says they were certain of their power over it. The verse just says able. The commentators, who know the next verse, place that ability inside the owners' heads. As-Sa'di had written at 68:17 that they were sure the fruit was in their hands, with nothing to prevent them, and did not know that Allah was watching.",
            "bn": "এসব ব্যাখ্যায় ছোট একটি কথা বারবার ফিরে আসে। মুজাহিদ, কাতাদা, ইবন যায়দ, সবাই বলেন ফী আনফুসিহিম, নিজেদের মনে। কুরতুবী বলেন, তারা এমনটা ভাবছিল। মুয়াসসার বলে, তাদের দাবি অনুযায়ী তারা কাজটা করতে পুরোপুরি সক্ষম। সা'দী বলেন, এর উপর নিজেদের ক্ষমতা নিয়ে তারা নিশ্চিত ছিল। আয়াতে আছে শুধু 'সক্ষম'। তাফসীরকারেরা পরের আয়াত জানেন, তাই সেই সক্ষমতাকে তাঁরা বসান মালিকদের মনের ভেতরে। ৬৮:১৭ আয়াতে সা'দী লিখেছিলেন, তারা ধরে নিয়েছিল ফল তাদের হাতে, ঠেকানোর কেউ নেই। আল্লাহ যে নজর রাখছেন, তা তারা জানত না।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Power Is Not Supposed",
          "bn": "যাঁর ক্ষমতা নিছক ধারণা নয়"
        },
        "p": [
          {
            "en": "Two other verses sharpen the word, and the comparison is ours rather than the commentators'. In 10:24 the earth puts on its finery and its people think that they are qadiruna 'alayha, able over it; then Allah's command comes by night or by day, and it is left as though reaped. At-Tabari explains their supposed power there as power over what the land had grown. That verse says 'they think' aloud. The present verse leaves the thinking unsaid, and lets the sight of the garden in the next verse say it.",
            "bn": "আরও দুটি আয়াত শব্দটিকে স্পষ্ট করে তোলে। এ তুলনা আমাদের, তাফসীরকারদের নয়। ১০:২৪ আয়াতে জমিন সাজগোজ করে, আর তার লোকেরা ভাবে তারা কাদিরূনা আলাইহা, এর উপর সক্ষম। তারপর রাতে বা দিনে আল্লাহর হুকুম আসে, আর জমিন পড়ে থাকে কেটে নেওয়া ক্ষেতের মতো। তাবারী সেখানে তাদের সেই ধারণার ক্ষমতাকে বোঝান জমিনে যা ফলেছে তার উপর ক্ষমতা হিসেবে। ওই আয়াত 'তারা ভাবে' কথাটা মুখে বলে দেয়। এ আয়াত তা বলে না। পরের আয়াতে বাগানের দৃশ্যটাই তা জানিয়ে দেয়।"
          },
          {
            "en": "The other is 75:4. The form qadirin stands in the Qur'an only there and here, by our own search. There it is Allah who speaks: yes, able to set right even his fingertips. Here are people who feel able to pick fruit by morning and are mistaken; there is the Lord who is able to remake a human being, and His power is not a thing supposed. Ability among people is real, but it is lent. The owners could walk, plan and carry baskets. What they could not do was keep the garden standing until they arrived.",
            "bn": "অন্যটি ৭৫:৪। আমাদের খোঁজে কাদিরীন রূপটি কুরআনে আছে শুধু সেখানে আর এখানে। সেখানে কথা বলছেন আল্লাহ: হ্যাঁ, তার আঙুলের ডগা পর্যন্ত ঠিকঠাক করে দিতে সক্ষম। এক আয়াতে কিছু মানুষ ভাবছে সকালেই ফল তুলতে পারবে, আর তাদের সে ভাবনা ভুল। অন্য আয়াতে সেই রব, যিনি মানুষকে নতুন করে গড়তে সক্ষম, আর তাঁর ক্ষমতা নিছক দাবি নয়, সত্য। মানুষের সামর্থ্য মিথ্যা নয়, তবে তা ধার দেওয়া। মালিকেরা হাঁটতে পারত, পরিকল্পনা করতে পারত, ঝুড়ি বইতে পারত। পৌঁছানো পর্যন্ত বাগানটা টিকিয়ে রাখার সাধ্য তাদের ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Hand That Holds Back",
          "bn": "যে হাত দিতে চায় না"
        },
        "p": [
          {
            "en": "None of the commentaries read here attaches a hadith to this verse or reports an occasion for it. One general narration, not linked to it by them, speaks to the sense of withholding. In Sahih al-Bukhari (1433), Asma (RA) relates: 'The Prophet (ﷺ) said to me, \"Do not withhold your money, (for if you did so) Allah would withhold His blessings from you.\"' It is advice given to a believer about her own hand, and the warning in it is best taken the same way: as a word to oneself about what one is holding, and not as a measure to hold against others.",
            "bn": "এখানে পড়া তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস জুড়ে দেয়নি, নাযিলের কোনো উপলক্ষও জানায়নি। একটি সাধারণ হাদীস আছে, তাঁরা একে আয়াতটির সঙ্গে যুক্ত করেননি, তবে আটকে রাখার অর্থটির সঙ্গে তা মেলে। সহীহ বুখারীতে (১৪৩৩) আসমা (রাঃ) বলেন, নবী ﷺ আমাকে বলেছেন, 'তোমার সম্পদ আটকে রেখো না, তাহলে আল্লাহও তোমার থেকে তাঁর বরকত আটকে রাখবেন।' উপদেশটি দেওয়া হয়েছে একজন মুমিন নারীকে, তাঁর নিজের হাত নিয়ে। এর সতর্কবাণীও সেভাবেই নেওয়া ভালো: নিজের হাতে কী আটকে আছে তা নিয়ে নিজেকে বলা কথা, অন্যকে মাপার কাঠি নয়।"
          },
          {
            "en": "So this needs saying plainly. The verse describes the owners of one garden on one morning, and it licenses nothing against any living person or community. It does not allow anyone to look at a neighbour's loss and call it the wage of stinginess, or to treat every confident and well-off person as one of these owners. Whether a resolve is itself counted against a person is a question al-Qurtubi takes up at 68:19, and the reflection on that verse carries it. What the owners said about themselves begins in 68:26.",
            "bn": "তাই কথাটা সোজাসুজি বলা দরকার। আয়াতটি একটি বাগানের মালিকদের একদিন সকালের কথা বলে। জীবিত কোনো মানুষ বা গোষ্ঠীর বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। প্রতিবেশীর ক্ষতি দেখে তাকে কৃপণতার ফল বলার সুযোগ এখানে নেই। আত্মবিশ্বাসী আর সচ্ছল মানুষ মাত্রই এই মালিকদের মতো, এমন ভাবারও সুযোগ নেই। শুধু সংকল্পের জন্যই মানুষকে ধরা হয় কি না, সে প্রশ্ন কুরতুবী তুলেছেন ৬৮:১৯ আয়াতে, ওই আয়াতের আলোচনায় তা আছে। মালিকেরা নিজেদের সম্পর্কে কী বলেছিল, তার শুরু ৬৮:২৬ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "How Strongly, and Which Way",
          "bn": "কত জোরে, কোন দিকে"
        },
        "p": [
          {
            "en": "Set the readings side by side and the walkers hardly change their pace. In earnest, agreed, aiming, withholding, angry, in want: in each case they are on the road early, and sure. What follows is our own reflection. Rising early, agreeing, planning and feeling equal to the work are things we ask for in our children and praise in our colleagues. This verse shows them all harnessed to a plan for keeping hungry people away. They measure the force of a deed. They cannot say whether the deed is good.",
            "bn": "মতগুলো পাশাপাশি রাখলে দেখা যায়, পথচারীদের চলার গতি তেমন বদলায় না। একাগ্র, একমত, লক্ষ্যমুখী, আটকে রাখতে ব্যস্ত, রাগান্বিত, অভাবী: যে অর্থই ধরি, তারা ভোরে পথে নেমেছে, আর তারা নিশ্চিত। এরপরের কথাটুকু আমাদের নিজেদের ভাবনা। ভোরে ওঠা, একমত হওয়া, পরিকল্পনা করা, কাজটা পারব বলে ভরসা রাখা: এসব আমরা সন্তানদের মধ্যে দেখতে চাই, সহকর্মীদের মধ্যে দেখলে প্রশংসা করি। এ আয়াতে সবগুলোই জোতা হয়েছে মিসকীনদের দূরে রাখার কাজে। কাজে কতটা জোর আছে, এগুলো তা মাপে। কাজটা ভালো কি না, তা বলতে পারে না।"
          },
          {
            "en": "So there are two questions to ask on the way, before the garden comes into view. The first is about direction: who is meant to lose if this works? If the answer is someone weaker than I am, then my energy is the last thing I should be admiring. The second is about ability: what am I counting on that only Allah can keep? An early start can carry a parcel of food to a door as easily as it can carry a lock. The owners learned where they were going when they arrived. A reader can ask sooner.",
            "bn": "তাই বাগান চোখে পড়ার আগে, পথেই দুটি প্রশ্ন করে নেওয়া যায়। প্রথমটি দিক নিয়ে: কাজটা সফল হলে কার হারানোর কথা? উত্তর যদি হয় আমার চেয়ে দুর্বল কেউ, তবে নিজের উদ্যম নিয়ে মুগ্ধ হওয়ার কিছু নেই। দ্বিতীয়টি সামর্থ্য নিয়ে: এমন কিসের উপর ভরসা করে আছি, যা কেবল আল্লাহই টিকিয়ে রাখতে পারেন? ভোরে বেরিয়ে কারও দরজায় খাবারের পুঁটলি পৌঁছে দেওয়া যায়, আবার দরজায় তালাও ঝোলানো যায়। মালিকেরা কোথায় যাচ্ছিল, তা বুঝেছিল পৌঁছানোর পর। পাঠক প্রশ্নটা আগেই করতে পারেন।"
          }
        ]
      }
    ]
  },
  "68:26": {
    "sections": [
      {
        "h": {
          "en": "Five Words at the Gate",
          "bn": "বাগানের মুখে পাঁচ শব্দ"
        },
        "p": [
          {
            "en": "Fa-lamma ra'awha qalu inna la-dallun: so when they saw it, they said, we are surely lost. The verse is five Arabic words, and they are the first thing the owners of the garden say once their plan meets what came in the night. The story opened at 68:17 with owners who swore to reap at dawn; a visitation from their Lord came while they slept (68:19 and 68:20); they whispered that no poor person should get in (68:24), and set out early in 68:25, sure of themselves. Those verses are treated in their own places. Here the owners arrive.",
            "bn": "ফালাম্মা রাআওহা কালূ ইন্না লাদাল্লূন: অতঃপর যখন তারা সেটি দেখল, বলল, আমরা নিশ্চয়ই পথ হারিয়েছি। আয়াতটি আরবিতে পাঁচ শব্দের। রাতে যা ঘটে গেছে, তার মুখোমুখি হয়ে বাগানের মালিকেরা প্রথম যে কথা বলে, এ সেই কথা। কাহিনির শুরু ৬৮:১৭ আয়াতে। মালিকেরা কসম খেয়েছিল, ভোরেই ফল কেটে ঘরে তুলবে। তারা যখন ঘুমিয়ে, তখন রবের পক্ষ থেকে এক আপদ এসে বাগান ঘিরে ফেলে (৬৮:১৯ ও ৬৮:২০)। তারা ফিসফিস করে বলাবলি করে, কোনো মিসকীন যেন ঢুকতে না পারে (৬৮:২৪)। তারপর ৬৮:২৫ আয়াতে নিজেদের উপর পুরো ভরসা নিয়ে সকাল সকাল রওনা দেয়। সেসব আয়াতের আলোচনা নিজ নিজ জায়গায় আছে। এ আয়াত পৌঁছানোর মুহূর্তের।"
          },
          {
            "en": "Ibn Kathir describes what met them. When they reached the garden and looked over it, it was in the state Allah had described: changed from its freshness, its bloom and its abundant fruit into something black and dark, of which nothing could be put to use. Al-Qurtubi's picture is close to his: burnt, with nothing left in it, gone like the black night, so that they looked at it as at ashes. As-Sa'di ties the sight back to 68:20: they saw it as Allah described it, like as-sarim. The verse itself gives none of this detail. It says only that they saw it.",
            "bn": "ইবন কাসীর বলেন, তারা বাগানে পৌঁছে উপর থেকে তাকাল। আল্লাহ যে অবস্থার কথা বলেছেন, বাগান ঠিক সেই অবস্থায়। সেই সতেজ ভাব, সেই ফুলের বাহার, ফলের সেই প্রাচুর্য, কিছুই নেই। সবকিছু কালো, অন্ধকার, কোনো কিছুই আর কাজে লাগার মতো নয়। কুরতুবীর ছবিও প্রায় একই: পুড়ে গেছে, ভেতরে কিছু নেই, যেন কালো রাত। তারা সেদিকে তাকাচ্ছিল যেন ছাইয়ের স্তূপ দেখছে। সা'দী দৃশ্যটিকে ৬৮:২০ আয়াতের শব্দের সঙ্গে জুড়ে দেন: আল্লাহ যেমন বলেছেন, কাটা ফসলের মতো, তারা বাগানটিকে ঠিক তেমনই দেখল। এসব খুঁটিনাটি অবশ্য আয়াতে নেই। আয়াত শুধু বলে, তারা সেটি দেখল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Garden They Did Not Recognise",
          "bn": "নিজের বাগান, তবু অচেনা"
        },
        "p": [
          {
            "en": "At-Tabari's account of the first reaction rests on two verbs. When the owners came to their garden and saw its crop burnt, ankaruha wa shakku fiha: they did not recognise it, and they doubted it, wondering whether it was their garden at all. Al-Qurtubi uses the same pair of verbs. Al-Baghawi gives their words more fully: we are mistaking the road, we have lost the place of our garden, this is not our garden. The Muyassar keeps to the plain line: they saw their garden burnt, did not recognise it, and said, we have mistaken the way to it.",
            "bn": "প্রথম প্রতিক্রিয়ার বর্ণনায় তাবারী দুটি ক্রিয়া ব্যবহার করেন। মালিকেরা বাগানে এসে দেখল ফসল পুড়ে ছারখার। আনকারূহা ওয়া শাক্কূ ফীহা: তারা বাগানটি চিনতে পারল না, তাতে সন্দেহ জাগল, এটা আদৌ তাদের বাগান কি না। কুরতুবীও ঠিক এই দুটি ক্রিয়াই ব্যবহার করেন। বাগাভী তাদের কথাগুলো আরও খুলে বলেন: আমরা রাস্তা ভুল করছি, বাগানের জায়গা হারিয়ে ফেলেছি, এটা আমাদের বাগান নয়। মুয়াসসার সাদামাটা কথায় থাকে: পোড়া বাগান দেখে তারা চিনতে পারল না, বলল, আমরা সেখানে যাওয়ার পথ ভুল করেছি।"
          },
          {
            "en": "At-Tabari brings this reading from Qatada through two chains. In one, Qatada glosses the words as: we have lost the road. In the other: they say, we mistook the road, this is not our garden. Ibn Kathir says the owners believed they had gone the wrong way; we took a road to it other than the right one, and so wandered from it. He attributes this to Ibn Abbas (RA) and others. Ma'arif al-Qur'an puts it in the same order: when they did not find their garden on that spot, they first thought they had lost their way and come to the wrong place.",
            "bn": "তাবারী এই ব্যাখ্যা কাতাদা থেকে দুটি সনদে আনেন। এক বর্ণনায় কাতাদা শব্দগুলোর অর্থ করেন: আমরা রাস্তা হারিয়েছি। অন্য বর্ণনায়: তারা বলছে, আমরা পথ ভুল করেছি, এটা আমাদের বাগান নয়। ইবন কাসীর বলেন, মালিকদের ধারণা হয়েছিল তারা ভুল রাস্তায় এসেছে। ঠিক পথ ছেড়ে অন্য পথ ধরে আসায় তারা বাগান খুঁজে পায়নি। এ ব্যাখ্যা তিনি ইবন আব্বাস (রাঃ) ও অন্যদের দিকে সম্পর্কিত করেন। মাআরিফুল কুরআনও একই ধারা ধরে বলে: সেই জায়গায় বাগান না পেয়ে তারা প্রথমে ভাবল, নিশ্চয়ই পথ হারিয়ে ভুল জায়গায় চলে এসেছে।"
          },
          {
            "en": "As-Sa'di looks at what lay behind the words. They spoke, he says, out of bewilderment and alarm: we are wandering from it, perhaps it is another garden. The sentence itself is cast as a firm claim, with inna at its head and la- fixed to its last word, so the owners do not ask whether they are lost; they announce it. The same men had set out in 68:25 sure they could carry out their plan. On this first reading, that sureness has not yet broken; it has simply attached itself to a wrong explanation.",
            "bn": "কথাগুলোর পেছনে মনের অবস্থা কী ছিল, সা'দী সেদিকে তাকান। তাঁর মতে তারা কথাটা বলেছিল দিশাহারা আর আতঙ্কিত হয়ে: আমরা পথ ভুলে ঘুরছি, এটা হয়তো অন্য কোনো বাগান। বাক্যটির গড়নেও জোর আছে। শুরুতে ইন্না, শেষ শব্দের সঙ্গে লা। তাই মালিকেরা জিজ্ঞেস করছে না যে তারা পথ হারিয়েছে কি না। তারা ঘোষণা দিচ্ছে। এরাই ৬৮:২৫ আয়াতে নিশ্চিত হয়ে বেরিয়েছিল যে পরিকল্পনা মতো কাজ সেরে ফেলবে। প্রথম এই পাঠে সেই নিশ্চয়তা তখনো ভাঙেনি। শুধু ভুল একটা ব্যাখ্যার সঙ্গে গিয়ে জুড়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Voice or Two",
          "bn": "এক কণ্ঠ, নাকি দুই"
        },
        "p": [
          {
            "en": "The commentators differ on who said what. At-Tabari divides the two sentences between two kinds of speaker. One of them said to his companions, he explains, out of a belief that they had missed the way to their garden and that the one they saw was another: we are lost from the road to our garden. Then one who knew it was their garden, and that they had not mistaken the road, answered in the next verse: rather, we are deprived. Al-Qurtubi also frames the first sentence as some of them speaking to others.",
            "bn": "কে কোন কথা বলেছিল, তা নিয়ে তাফসীরকারদের মধ্যে ভিন্নতা আছে। তাবারী দুই বাক্যকে দুই ধরনের বক্তার মধ্যে ভাগ করেন। তাঁর ব্যাখ্যায়, তাদের একজন সঙ্গীদের বলল: আমরা বাগানের পথ হারিয়েছি। তার ধারণা ছিল, তারা ভুল পথে এসেছে আর সামনে যা দেখছে তা অন্য বাগান। তখন আরেকজন, যে বুঝতে পেরেছিল এটা তাদেরই বাগান আর পথ ভুল হয়নি, পরের আয়াতের কথাটি বলল: না, আমরা তো বঞ্চিত। কুরতুবীও প্রথম বাক্যটিকে দেখেন তাদের কারও কারও পরস্পরকে বলা কথা হিসেবে।"
          },
          {
            "en": "Ibn Kathir reads the two verses as the same people moving from one state to another. They thought they had lost the way; then, he says, they went back on what they had been saying, became certain that it was the garden, and said: rather, we are deprived. As-Sa'di has the same movement inside each of them: once they had made sure of it and their senses came back to them. The Muyassar and Ma'arif al-Qur'an follow the same order. The plural qalu, they said, can carry either picture, and neither side here is set above the other.",
            "bn": "ইবন কাসীর দুই আয়াতকে পড়েন একই মানুষের এক অবস্থা থেকে আরেক অবস্থায় যাওয়া হিসেবে। প্রথমে তারা ভেবেছিল পথ হারিয়েছে। তারপর, তিনি বলেন, আগের কথা থেকে সরে এল, নিশ্চিত হলো যে এটাই সেই বাগান, আর বলল: না, আমরা তো বঞ্চিত। সা'দীর বর্ণনায় একই পরিবর্তন ঘটে প্রত্যেকের ভেতরে: যখন তারা ভালো করে যাচাই করল আর তাদের হুঁশ ফিরে এল। মুয়াসসার ও মাআরিফুল কুরআনও এই ক্রমই ধরে। কালূ, অর্থাৎ তারা বলল, বহুবচনের এ ক্রিয়ায় দুই ছবিরই জায়গা আছে। এখানে কোনো পক্ষকে অন্যটির উপরে রাখা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Lost, Then Deprived",
          "bn": "আগে পথহারা, পরে বঞ্চিত"
        },
        "p": [
          {
            "en": "Whichever way the voices fall, 68:26 is the first of two stages, and 68:27 turns away from it with bal, rather. Ma'arif al-Qur'an describes the turn: when they looked at the surroundings, they saw it was the right place, and the garden had been burnt up. Ibn Kathir gives the second sentence its meaning: rather, this is it, but we have no share in it and no portion. At-Tabari has them deprived of the benefit of their garden by the loss of its crop, and Qatada, in his report, puts it more sharply: rather, we were requited, and so we were deprived.",
            "bn": "কণ্ঠ একটি হোক বা দুটি, ৬৮:২৬ দুই ধাপের প্রথম ধাপ। ৬৮:২৭ আয়াত বাল, অর্থাৎ বরং, শব্দ দিয়ে সেখান থেকে মুখ ফেরায়। মাআরিফুল কুরআন মোড়টা এভাবে দেখায়: চারপাশে তাকিয়ে তারা বুঝল, জায়গা ঠিকই আছে, বাগানটাই পুড়ে শেষ। ইবন কাসীর দ্বিতীয় বাক্যের অর্থ করেন: বরং এটাই সেই বাগান, কিন্তু এতে আমাদের কোনো ভাগ নেই, কোনো অংশ নেই। তাবারীর ব্যাখ্যায়, ফসল নষ্ট হওয়ায় তারা বাগানের ফায়দা থেকে বঞ্চিত হলো। কাতাদার বর্ণনায় কথাটা আরও তীক্ষ্ণ: বরং আমাদের প্রতিফল দেওয়া হয়েছে, তাই আমরা বঞ্চিত।"
          },
          {
            "en": "As-Sa'di marks what the second stage added: then they knew it was a punishment. Others name the cause. Al-Baghawi has them deprived of its good and its benefit by their withholding from the poor and their leaving off the istithna', the 'if Allah wills'. The Muyassar says deprived of its good because of their resolve on stinginess and on keeping the poor out, and al-Qurtubi, on 68:27, because of what they had done. So the first stage was an error about a place, and the second an admission about themselves. Their confession in 68:29 belongs to that verse.",
            "bn": "দ্বিতীয় ধাপে নতুন কী যোগ হলো, সা'দী তা ধরিয়ে দেন: তখন তারা বুঝল, এটা শাস্তি। অন্যরা কারণটাও বলেন। বাগাভীর ব্যাখ্যায়, মিসকীনদের ঠেকিয়ে রাখা আর ইসতিসনা, অর্থাৎ 'ইনশাআল্লাহ' বলা ছেড়ে দেওয়ার কারণে তারা বাগানের কল্যাণ ও ফায়দা থেকে বঞ্চিত হলো। মুয়াসসার বলে, কৃপণতা আর মিসকীনদের ঢুকতে না দেওয়ার সংকল্পের কারণে। কুরতুবী ৬৮:২৭ আয়াতে বলেন, নিজেদের কৃতকর্মের কারণে। তাহলে প্রথম ধাপের ভুল ছিল জায়গা নিয়ে, আর দ্বিতীয় ধাপে এল নিজেদের নিয়ে স্বীকারোক্তি। ৬৮:২৯ আয়াতে তাদের দোষ স্বীকারের কথা সে আয়াতেরই বিষয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Astray From What Was Right",
          "bn": "সঠিক পথ থেকে সরে যাওয়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a second reading of la-dallun itself. After Qatada's explanation, that they had lost the road to their garden, he adds under the words it is said: we have strayed from what is right in setting out early with the intention of keeping the poor away, and for that we have been punished. On this reading the owners are not confused about a road at all. The admission that the other commentators place in 68:27 is already present in 68:26, and the two verses become a statement and its sharpening rather than an error and its correction.",
            "bn": "কুরতুবী লাদাল্লূন শব্দেরই আরেকটি পাঠ উল্লেখ করেন। কাতাদার ব্যাখ্যা, অর্থাৎ বাগানের রাস্তা হারানোর কথা বলার পর তিনি 'বলা হয়' কথাটি দিয়ে আনেন: মিসকীনদের ঠেকানোর নিয়তে সকাল সকাল বেরিয়ে আমরা সঠিক পথ থেকে সরে গেছি, আর সে জন্যই আমাদের শাস্তি হয়েছে। এ পাঠে মালিকেরা রাস্তা নিয়ে মোটেই বিভ্রান্ত নয়। অন্য তাফসীরকারেরা যে স্বীকারোক্তি ৬৮:২৭ আয়াতে রাখেন, তা ৬৮:২৬ আয়াতেই চলে আসে। তখন দুই আয়াত আর ভুল ও তার সংশোধন থাকে না। হয়ে যায় একটি কথা, আর পরের আয়াতে তারই আরও ধারালো রূপ।"
          },
          {
            "en": "Most of the commentators consulted here read the word as the road, and al-Qurtubi gives the second reading without weighing it against the first; this article does not choose between them. A reader may still notice where the root d-l-l stands elsewhere. Earlier in this surah, 68:7 says that your Lord knows best who has strayed, dalla, from His way, and every recitation of al-Fatiha ends by asking not to be among ad-dallin in 1:7. That is an observation from the Qur'an's own text, not a claim any of these commentators makes about this verse.",
            "bn": "এখানে যেসব তাফসীর দেখা হয়েছে, তার বেশিরভাগই শব্দটিকে রাস্তা হারানো অর্থে পড়ে। কুরতুবী দ্বিতীয় পাঠটি আনেন, কিন্তু প্রথমটির সঙ্গে তুলনা করে কোনোটিকে প্রাধান্য দেন না। এ লেখাও কোনো একটিকে বেছে নিচ্ছে না। তবে পাঠক একটা জিনিস খেয়াল করতে পারেন: দ-ল-ল ধাতু কুরআনের আর কোথায় এসেছে। এই সূরারই ৬৮:৭ আয়াত বলে, কে তাঁর পথ থেকে সরে গেছে (দাল্লা), তোমার রব তা সবচেয়ে ভালো জানেন। আর ১:৭ আয়াতে প্রতিবার সূরা ফাতিহা শেষ হয় আদ-দাল্লীন, অর্থাৎ পথভ্রষ্টদের দলে না পড়ার প্রার্থনা দিয়ে। এটা কুরআনের নিজের পাঠ থেকে করা পর্যবেক্ষণ, এ আয়াত নিয়ে এই তাফসীরকারদের কারও দাবি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Reports Add",
          "bn": "বর্ণনাগুলো যা যোগ করে"
        },
        "p": [
          {
            "en": "The verse does not say who the owners were or where the garden stood. The commentators, at the opening of the story in 68:17, relay reports that do. Al-Baghawi gives one through al-Kalbi, from Abu Salih, from Ibn Abbas (RA): an orchard in Yemen called ad-Darawan, two farsakhs short of San'a. Al-Qurtubi places it in the land of Yemen, some farsakhs from San'a, adding that it is also said two, and records a report from as-Suddi that they were a people of Yemen. These are reports carried by the commentators, not words of the verse, and nothing in 68:26 turns on them.",
            "bn": "মালিকেরা কারা ছিল, বাগান কোথায় ছিল, আয়াত তা বলে না। কাহিনির শুরুতে, ৬৮:১৭ আয়াতের আলোচনায়, তাফসীরকারেরা কিছু বর্ণনা আনেন যেখানে এসব কথা আছে। বাগাভী একটি বর্ণনা দেন কালবী থেকে, তিনি আবু সালিহ থেকে, তিনি ইবন আব্বাস (রাঃ) থেকে: ইয়ামানে আদ-দারাওয়ান নামে একটি বাগান, সানআ থেকে দুই ফারসাখ আগে। কুরতুবী বাগানটিকে রাখেন ইয়ামানের মাটিতে, সানআ থেকে কয়েক ফারসাখ দূরে। সঙ্গে বলেন, দুই ফারসাখের কথাও বলা হয়। সুদ্দী থেকেও তিনি বর্ণনা আনেন যে তারা ছিল ইয়ামানের এক সম্প্রদায়। এগুলো তাফসীরকারদের আনা বর্ণনা, আয়াতের শব্দ নয়। ৬৮:২৬ আয়াতের কোনো কথা এগুলোর উপর নির্ভর করে না।"
          },
          {
            "en": "On narrations: none of the commentators consulted on this verse attaches a hadith to it. On 68:27, al-Qurtubi cites a report through Asbat from Ibn Mas'ud (RA), attributed to the Prophet ﷺ, which ties sin to lost provision and ends with a recitation of 68:19 and 68:20. The text fetched names no collection and gives no grading, and it could not be checked here against a graded collection, so this article does not rely on it. The verse's own words carry the point without it.",
            "bn": "হাদীস প্রসঙ্গে: এ আয়াতের যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো হাদীস জুড়ে দেয়নি। ৬৮:২৭ আয়াতে কুরতুবী আসবাতের সূত্রে ইবন মাসউদ (রাঃ) থেকে একটি বর্ণনা আনেন, যা নবী ﷺ-এর বাণী হিসেবে উদ্ধৃত। তাতে গুনাহের সঙ্গে রিজিক হারানোর সম্পর্কের কথা আছে, আর শেষে ৬৮:১৯ ও ৬৮:২০ আয়াত তিলাওয়াতের উল্লেখ। যে পাঠ পাওয়া গেছে, তাতে কোনো হাদীসগ্রন্থের নাম নেই, মানের কোনো উল্লেখও নেই। কোনো মানযুক্ত সংকলনের সঙ্গে মিলিয়ে দেখারও সুযোগ হয়নি। তাই এ লেখা এর উপর ভর করছে না। আয়াতের নিজের শব্দই কথাটা বহন করে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Gate Closes Both Ways",
          "bn": "বন্ধ দরজা দুই দিকেই"
        },
        "p": [
          {
            "en": "Read with the verses around it, the owners' journey has a shape. They set out to make sure that no miskin, no poor person, would enter the garden that day (68:24), and they arrived to find nothing in it worth entering for. The word they reach for once the truth lands, mahrumun, deprived, is one the Qur'an uses elsewhere for the needy: in 51:19, in the wealth of the righteous there is a right for the one who asks and al-mahrum, and 70:24 and 70:25 speak of a known right for the same two.",
            "bn": "আশপাশের আয়াতসহ পড়লে মালিকদের এই যাত্রার একটা আকার চোখে পড়ে। তারা বেরিয়েছিল এটা নিশ্চিত করতে যে সেদিন কোনো মিসকীন বাগানে ঢুকবে না (৬৮:২৪)। পৌঁছে দেখল, ঢোকার মতো কিছুই আর বাগানে নেই। সত্যটা যখন মাথায় ঢুকল, নিজেদের বোঝাতে তারা যে শব্দ বেছে নিল, মাহরূমূন, অর্থাৎ বঞ্চিত, কুরআন অন্য জায়গায় সেই শব্দ ব্যবহার করে অভাবীর জন্য। ৫১:১৯ আয়াতে নেককারদের সম্পদে হক আছে প্রার্থীর আর আল-মাহরূমের। ৭০:২৪ ও ৭০:২৫ আয়াতও এই দুজনের জন্য নির্দিষ্ট হকের কথা বলে।"
          },
          {
            "en": "Men who meant to shut out the deprived ended the morning among them. This is the reader's observation from the Qur'an's own wording, not a claim the commentators make here; what they do say, in al-Baghawi and the Muyassar, is that the owners were deprived because they withheld from the poor and resolved on stinginess. The lesson on stinginess sits in that causal line. A harvest withheld from those with a share in it did not stay with the owners either, and they were left with neither the fruit nor the good of giving it.",
            "bn": "যারা বঞ্চিতদের বাইরে রাখতে চেয়েছিল, সকাল শেষে তারা নিজেরাই সেই দলে। এটা কুরআনের নিজের শব্দ থেকে পাঠকের পর্যবেক্ষণ, এখানে তাফসীরকারদের দাবি নয়। তাঁরা যা বলেন, বাগাভী ও মুয়াসসারে, তা হলো: মিসকীনদের ঠেকিয়ে রাখা আর কৃপণতার সংকল্পের কারণেই মালিকেরা বঞ্চিত হয়েছে। কৃপণতার শিক্ষা এই কার্যকারণের ভেতরেই। যাদের ভাগ ছিল, তাদের কাছ থেকে আটকে রাখা ফসল মালিকদের হাতেও থাকেনি। ফলও গেল, দেওয়ার কল্যাণটুকুও গেল।"
          },
          {
            "en": "This needs saying plainly. The verse describes what the owners of one garden said at one sight, in a parable set before the deniers of Makkah, and it licenses nothing against any living person or community. It gives no one the right to look at a neighbour's burnt field, failed shop or empty account and announce that this is a punishment for stinginess. The owners reached that verdict about themselves, in their own words. That is the only direction in which the story teaches anyone to apply it: inward, to one's own harvest.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি একটি বাগানের মালিকদের কথা বলে, একটি দৃশ্য দেখে তারা যা বলেছিল, এমন এক উপমায় যা মক্কার অস্বীকারকারীদের সামনে রাখা হয়েছিল। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। প্রতিবেশীর পোড়া খেত, লোকসানে বন্ধ দোকান বা খালি হিসাব দেখে কেউ ঘোষণা দিতে পারে না যে এটা কৃপণতার শাস্তি। মালিকেরা এই রায় দিয়েছিল নিজেদের সম্পর্কে, নিজেদের মুখে। কাহিনি এটা প্রয়োগ করতে শেখায় কেবল একটি দিকে: নিজের ভেতরে, নিজের ফসলের উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Calling a Loss by Its Name",
          "bn": "ক্ষতিকে ক্ষতি বলা"
        },
        "p": [
          {
            "en": "On the reading most of the commentators give, the first words spoken at the ruined garden blamed the road. That is how loss often arrives for anyone: the business failed because of the market, the friendship cooled because of the other person, the prayer slipped because of a busy season. Sometimes the road really was wrong. But the owners had not mistaken any road; at-Tabari's second speaker knew it was their garden, and Ibn Kathir has all of them come back from their first words to certainty. The sight was asking for a different sentence.",
            "bn": "বেশিরভাগ তাফসীরকারের পাঠে, পোড়া বাগানের সামনে প্রথম কথাতেই দোষ গেল রাস্তার ঘাড়ে। যে কারও জীবনে ক্ষতি প্রায়ই এভাবেই আসে। ব্যবসা ডুবেছে বাজারের কারণে, বন্ধুত্বে টান পড়েছে অন্যজনের দোষে, নামাজ ঢিলে হয়েছে ব্যস্ততার মৌসুমে। কখনো কখনো রাস্তাটা সত্যিই ভুল ছিল। কিন্তু মালিকেরা কোনো রাস্তা ভুল করেনি। তাবারীর দ্বিতীয় বক্তা জানত এটা তাদেরই বাগান, আর ইবন কাসীরের বর্ণনায় তারা সবাই প্রথম কথা থেকে ফিরে এসে নিশ্চিত হয়েছিল। দৃশ্যটা অন্য একটা বাক্য দাবি করছিল।"
          },
          {
            "en": "As-Sa'di says that once their senses came back, they knew it was a punishment. Recognising a loss is not yet repenting of it, and what the owners did next belongs to 68:28 and 68:29. But nothing can be mended while it is still being called a wrong turning. The verse asks the reader for an honest first sentence: when something I counted on lies black before me, can I say 'this is mine, and I have lost it', and then ask what part I played, before I go looking for another road?",
            "bn": "সা'দী বলেন, হুঁশ ফিরে এলে তারা বুঝল, এটা শাস্তি। ক্ষতি চিনতে পারা মানেই তওবা নয়। মালিকেরা এরপর কী করল, তা ৬৮:২৮ ও ৬৮:২৯ আয়াতের বিষয়। তবে যতক্ষণ কোনো কিছুকে ভুল মোড় বলে চালানো হয়, ততক্ষণ তা সারানো যায় না। আয়াতটি পাঠকের কাছে একটা সৎ প্রথম বাক্য চায়। যার উপর ভরসা ছিল, তা যখন কালো হয়ে সামনে পড়ে থাকে, আমি কি বলতে পারি, 'এটা আমারই, আর আমি তা হারিয়েছি'? তারপর অন্য রাস্তা খুঁজতে যাওয়ার আগে কি জিজ্ঞেস করি, এতে আমার নিজের ভূমিকা কতটুকু?"
          }
        ]
      }
    ]
  },
  "68:29": {
    "sections": [
      {
        "h": {
          "en": "Answering the One Who Warned",
          "bn": "ভর্ৎসনার জবাবে ছয় শব্দ"
        },
        "p": [
          {
            "en": "Qalu subhana rabbina inna kunna zalimin: they said, glory be to our Lord, we were indeed wrongdoers. Six Arabic words make up the whole reply of the garden's owners to a question put to them one verse earlier. In 68:28 the one the Qur'an calls awsatuhum, the middle or most balanced of them, had asked: did I not say to you, why do you not glorify? This verse is what they said back. It has two halves, a glorification and a confession, and the commentators read each closely.",
            "bn": "কালূ সুবহানা রাব্বিনা ইন্না কুন্না জালিমীন: তারা বলল, আমাদের রব পবিত্র, আমরাই ছিলাম জালিম। আরবিতে মাত্র ছয়টি শব্দ। এক আয়াত আগে বাগানের মালিকদের সামনে একটা প্রশ্ন রাখা হয়েছিল, এই ছয় শব্দই তার পুরো জবাব। ৬৮:২৮ আয়াতে কুরআন যাকে আওসাতুহুম বলেছে, অর্থাৎ তাদের মধ্যে সবচেয়ে ভারসাম্যপূর্ণ জন, সে জিজ্ঞেস করেছিল: আমি কি তোমাদের বলিনি, তোমরা তাসবীহ করো না কেন? এ আয়াত তারই উত্তর। এর দুটি অংশ: একটি তাসবীহ, অন্যটি স্বীকারোক্তি। তাফসীরকারেরা দুটিকেই খুঁটিয়ে পড়েছেন।"
          },
          {
            "en": "What leads up to this moment belongs to the verses before it, and other entries here treat it: the oath sworn by night in 68:17, the affliction from their Lord that passed over the garden in 68:19, the whispered ban on the poor in 68:24. This article begins where those end, with the words spoken once the loss was plain. Its questions are narrow. What did the owners mean by these two clauses, what exactly did they admit, and did saying it do them any good?",
            "bn": "এই মুহূর্ত পর্যন্ত যা ঘটেছে, তা আগের আয়াতগুলোর বিষয়, আর এখানকার অন্য লেখাগুলো সেসব নিয়ে আলোচনা করেছে। ৬৮:১৭ আয়াতে রাতের বেলার কসম, ৬৮:১৯ আয়াতে রবের পক্ষ থেকে বাগানের উপর দিয়ে বয়ে যাওয়া বিপদ, ৬৮:২৪ আয়াতে মিসকীনদের ঢুকতে না দেওয়ার ফিসফিস পরিকল্পনা। এই লেখা শুরু হচ্ছে সেখান থেকে, যেখানে ওগুলো থেমেছে: ক্ষতি স্পষ্ট হয়ে যাওয়ার পর মুখ থেকে বের হওয়া কথাগুলো থেকে। প্রশ্নগুলো সীমিত। এই দুটি বাক্য দিয়ে মালিকেরা কী বোঝাল, ঠিক কী স্বীকার করল, আর এ কথা বলে তাদের কোনো লাভ হলো কি না?"
          }
        ]
      },
      {
        "h": {
          "en": "The Question From the Fairest",
          "bn": "সবচেয়ে ন্যায়পরায়ণের প্রশ্ন"
        },
        "p": [
          {
            "en": "First, the question they were answering. Ibn Kathir reports from Ibn Abbas (RA), Mujahid, Sa'id ibn Jubayr, 'Ikrima, Muhammad ibn Ka'b, ar-Rabi' ibn Anas, ad-Dahhak and Qatada that awsatuhum means the most just and best of them. At-Tabari gives the same meaning, a'daluhum, by chain, and in one report Ibn Abbas ties it to 2:143, a middle nation, where the middle means justice. Qatada, in at-Tabari, adds a portrait: the most just of them in speech, the quickest of them to take alarm, and the best of them in returning.",
            "bn": "আগে সেই প্রশ্নটা দেখা যাক, যার জবাব তারা দিচ্ছিল। ইবন কাসীর ইবন আব্বাস (রাঃ), মুজাহিদ, সাঈদ ইবন জুবাইর, ইকরিমা, মুহাম্মাদ ইবন কা'ব, রাবী' ইবন আনাস, দাহহাক ও কাতাদা থেকে বর্ণনা করেন: আওসাতুহুম মানে তাদের মধ্যে সবচেয়ে ন্যায়পরায়ণ ও সবচেয়ে ভালো জন। তাবারীও সনদসহ একই অর্থ দেন, আ'দালুহুম। এক বর্ণনায় ইবন আব্বাস (রাঃ) একে ২:১৪৩ আয়াতের 'মধ্যপন্থী উম্মত'-এর সঙ্গে মেলান, যেখানে মধ্য মানে ন্যায়। তাবারীতে কাতাদা লোকটার একটা ছবিও আঁকেন। কথায় সে ছিল সবচেয়ে ন্যায্য, বিপদ টের পেতে সবার আগে, আর ফিরে আসায় সবার সেরা।"
          },
          {
            "en": "Then lawla tusabbihun, why do you not glorify? At-Tabari reads it as: why did you not make the exception when you swore to cut the fruit at dawn, and say, if Allah wills. He cites Mujahid: the tasbih among them was the exception. Ibn Kathir carries the same from Mujahid, as-Suddi and Ibn Jurayj, with as-Suddi's explanation that in that time their way of making the exception was tasbih. Al-Qurtubi adds Abu Salih's report that their exception was the words subhan Allah.",
            "bn": "তারপর লাওলা তুসাব্বিহূন: তোমরা তাসবীহ করো না কেন? তাবারীর ব্যাখ্যায় এর মানে: ভোরে ফল কাটার কসম খাওয়ার সময় তোমরা কেন ইসতিসনা করলে না, কেন বললে না ইনশাআল্লাহ? তিনি মুজাহিদকে উদ্ধৃত করেন: তাদের মধ্যে তাসবীহ মানেই ছিল ইসতিসনা। ইবন কাসীর একই কথা আনেন মুজাহিদ, সুদ্দী ও ইবন জুরাইজ থেকে। সুদ্দী ব্যাখ্যা দেন, সে যুগে তাদের ইসতিসনার ধরনটাই ছিল তাসবীহ। কুরতুবী যোগ করেন আবু সালিহের বর্ণনা: তাদের ইসতিসনা ছিল সুবহানাল্লাহ বলা।"
          },
          {
            "en": "Why would an exception be called glorification? Al-Qurtubi gives an-Nahhas's answer: the root of tasbih is declaring Allah free of what does not befit Him, and Mujahid set it in place of if Allah wills because the meaning is that nothing comes to be except by His will. Al-Baghawi says the same in his own words. As-Sa'di widens it: declare Allah free of what does not befit Him, including your belief that your own power stood on its own. Other readings are recorded too: thank Him for what He gave, or seek His forgiveness.",
            "bn": "ইসতিসনাকে তাসবীহ বলা হলো কেন? কুরতুবী নাহহাসের জবাব আনেন। তাসবীহের মূল কথা আল্লাহকে অশোভন সবকিছু থেকে মুক্ত ঘোষণা করা। মুজাহিদ ইনশাআল্লাহর জায়গায় তাসবীহ বসিয়েছেন, কারণ দুটোর সারকথা এক: তাঁর ইচ্ছা ছাড়া কিছুই ঘটে না। বাগাভী নিজের ভাষায় একই কথা বলেন। সা'দী অর্থটা আরও বিস্তৃত করেন। আল্লাহকে অশোভন সবকিছু থেকে মুক্ত ঘোষণা করো, তোমাদের এই ধারণা থেকেও যে তোমাদের ক্ষমতা নিজের জোরেই চলে। আরও কিছু ব্যাখ্যা লিপিবদ্ধ আছে: যা দিয়েছেন তার জন্য তাঁর শোকর করা, অথবা তাঁর কাছে মাফ চাওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Clearing Their Lord First",
          "bn": "আগে রবকে নির্দোষ ঘোষণা"
        },
        "p": [
          {
            "en": "Now the reply. Al-Qurtubi and al-Baghawi read subhana rabbina in almost the same words: they declared Allah free of being unjust in what He had done. Al-Qurtubi opens by saying they admitted the disobedience. The Muyassar spells the two halves out, saying they spoke after coming back to their senses: our Lord is exalted above injustice in what has struck us; rather, we were the ones who wronged ourselves. Ma'arif al-Qur'an has them admit that Allah is pure, free of every weakness and shortcoming.",
            "bn": "এবার জবাবটা। কুরতুবী আর বাগাভী সুবহানা রাব্বিনাকে প্রায় একই ভাষায় ব্যাখ্যা করেন: তিনি যা করেছেন তাতে তিনি জুলুম করেছেন, এমন ধারণা থেকে তারা আল্লাহকে মুক্ত ঘোষণা করল। কুরতুবী শুরুতেই বলেন, তারা নাফরমানির কথা স্বীকার করল। মুয়াসসার দুটি অংশ খুলে বলে, আর জানায় যে তারা কথাটা বলেছিল হুঁশ ফেরার পর। আমাদের উপর যা এসেছে, তাতে আমাদের রব জুলুম থেকে পবিত্র। বরং আমরাই নিজেদের উপর জুলুম করেছি। মাআরিফুল কুরআনের ভাষায়, তারা মেনে নিল যে আল্লাহ পবিত্র, সব দুর্বলতা ও ত্রুটি থেকে মুক্ত।"
          },
          {
            "en": "Al-Qurtubi also gives Ibn Abbas (RA) on the words: subhana rabbina means we seek Allah's forgiveness for our sin. On that reading the glorification is itself a plea for pardon. The Qur'an puts the same two elements, subhanaka and inni kuntu mina-z-zalimin, on the tongue of Yunus (AS) in 21:87. None of the commentators consulted here on this verse draws that comparison, so this article notes only that the wording is shared and draws nothing further from it.",
            "bn": "কুরতুবী এ শব্দগুলো নিয়ে ইবন আব্বাস (রাঃ)-এর ব্যাখ্যাও আনেন: সুবহানা রাব্বিনা মানে আমরা আমাদের গুনাহর জন্য আল্লাহর কাছে মাফ চাই। এ ব্যাখ্যায় তাসবীহটাই হয়ে যায় ইস্তিগফার। কুরআন একই দুটি উপাদান, সুবহানাকা আর ইন্নী কুনতু মিনায জালিমীন, ২১:৮৭ আয়াতে ইউনুস (আঃ)-এর মুখে রেখেছে। তবে এ আয়াতের যে তাফসীরগুলো এখানে দেখা হয়েছে, তার কোনোটিই এই তুলনা টানেনি। তাই এ লেখা শুধু এটুকু উল্লেখ করছে যে শব্দগুলো মিলে যায়, এর বেশি কিছু এখান থেকে বের করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Wrongdoers in What, Exactly",
          "bn": "জুলুমটা ঠিক কোথায়"
        },
        "p": [
          {
            "en": "Inna kunna zalimin names no object: the verse does not say whom they wronged or how. The commentators supply it, and they do not all supply the same thing. At-Tabari names two faults: their leaving out the exception in their oath, and their resolve to stop feeding the poor from the fruit of their garden. One fault lies in how they spoke about tomorrow, as if it were theirs to command. The other lies in what they planned to do to the people at the gate.",
            "bn": "ইন্না কুন্না জালিমীন বাক্যে কোনো কর্ম নেই। কার উপর বা কীভাবে জুলুম করেছে, আয়াত তা বলে না। তাফসীরকারেরা সেটা পূরণ করেন, আর সবাই একই জিনিস দিয়ে পূরণ করেন না। তাবারী দুটি দোষের কথা বলেন। এক, কসম খাওয়ার সময় ইসতিসনা বাদ দেওয়া। দুই, বাগানের ফল থেকে মিসকীনদের খাওয়ানো বন্ধ করার সংকল্প। প্রথম দোষটা আগামী দিন নিয়ে তাদের কথা বলার ধরনে, যেন কালকের দিনটা তাদের হুকুমেই চলবে। দ্বিতীয়টা ফটকে আসা মানুষগুলোর সঙ্গে তারা যা করার মতলব এঁটেছিল তাতে।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi name only the second fault. For al-Qurtubi they were wrongdoers against themselves by withholding from the poor; for al-Baghawi, by withholding from the poor. Ma'arif al-Qur'an says they were unjust to the poor, intending to deprive them of their share and consume it themselves. The Muyassar, like at-Tabari, keeps both: they wronged themselves by leaving out the exception and by their evil intent. So the sources agree that a wrong was done, and differ over how much of it the confession covers.",
            "bn": "কুরতুবী আর বাগাভী শুধু দ্বিতীয় দোষটার কথা বলেন। কুরতুবীর মতে, মিসকীনদের বঞ্চিত করে তারা নিজেদের উপর জুলুম করেছিল। বাগাভী বলেন, মিসকীনদের বঞ্চিত করার মাধ্যমে। মাআরিফুল কুরআন বলে, তারা মিসকীনদের উপর অন্যায় করেছিল, তাদের ভাগটা কেড়ে নিয়ে নিজেরাই ভোগ করতে চেয়েছিল। মুয়াসসার তাবারীর মতো দুটোই রাখে: ইসতিসনা বাদ দিয়ে আর মন্দ নিয়ত করে তারা নিজেদের উপর জুলুম করেছিল। কাজেই জুলুম যে হয়েছে, এতে সব সূত্র একমত। স্বীকারোক্তি সেই জুলুমের কতখানি জুড়ে আছে, সেখানে তাদের মধ্যে পার্থক্য।"
          },
          {
            "en": "Notice too where the wrong lands in these readings. Al-Qurtubi and the Muyassar say the owners wronged themselves; Ma'arif speaks of injustice to the poor. Both stand in the sources. The poor were the ones the plan was built to shut out, and the owners were the ones who woke to a ruined harvest. And the confession is spoken in the past tense and in the plural: we were wrongdoers. No one in the verse speaks for himself alone.",
            "bn": "এই ব্যাখ্যাগুলোতে জুলুমটা কার উপর গিয়ে পড়ে, সেটাও লক্ষ করার মতো। কুরতুবী আর মুয়াসসার বলেন, মালিকেরা নিজেদের উপর জুলুম করেছিল। মাআরিফুল কুরআন বলে মিসকীনদের উপর অন্যায়ের কথা। সূত্রে দুটোই আছে। পরিকল্পনাটা সাজানো হয়েছিল মিসকীনদের বাইরে রাখার জন্য, অথচ সকালে উঠে নষ্ট ফসল দেখল মালিকেরাই। আর স্বীকারোক্তিটা অতীতকালে, বহুবচনে: আমরা জালিম ছিলাম। আয়াতে কেউ শুধু নিজের হয়ে কথা বলছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Too Late, or Still Counted",
          "bn": "দেরির কথা, তবু কি গণ্য"
        },
        "p": [
          {
            "en": "Did the words help them? Ibn Kathir is blunt: they brought obedience where it did not benefit, and they regretted and confessed where it availed nothing; that is why they said, we were wrongdoers. On Mujahid's reading of 68:28 there is a further edge to this. The word they had left out before the harvest, the tasbih that served as their exception, is the word they now say after it, when the garden can no longer be kept by saying it.",
            "bn": "এ কথাগুলো কি তাদের কোনো কাজে এল? ইবন কাসীর সোজাসুজি বলেন: তারা আনুগত্য দেখাল তখন, যখন তাতে আর লাভ নেই। অনুশোচনা আর স্বীকারোক্তি করল তখন, যখন তা আর কাজে আসে না। এ কারণেই তারা বলল, আমরা জালিম ছিলাম। ৬৮:২৮ আয়াতের মুজাহিদের ব্যাখ্যা ধরলে কথাটা আরও ধার পায়। ফসল কাটার আগে যে শব্দটা তারা বাদ দিয়েছিল, সেই তাসবীহ যা ছিল তাদের ইসতিসনা, সেটাই তারা এখন বলছে ফসলের পরে। এখন আর তা বলে বাগান রক্ষা করা যাবে না।"
          },
          {
            "en": "As-Sa'di weighs the moment more gently. They made amends afterwards, he says, but only after the punishment had fallen on their garden, a punishment that would not be lifted. Yet perhaps this tasbih of theirs, and their admission of wrongdoing against themselves, would benefit them by lightening the sin and would count as repentance. And for that reason, he adds, they regretted with a great regret.",
            "bn": "সা'দী মুহূর্তটাকে একটু নরমভাবে মাপেন। তিনি বলেন, তারা পরে শুধরে নিতে চাইল, তবে বাগানের উপর শাস্তি নেমে আসার পর, যে শাস্তি আর ফিরিয়ে নেওয়া হবে না। তবু হয়তো তাদের এই তাসবীহ আর নিজেদের জুলুমের স্বীকারোক্তি গুনাহ হালকা করতে কাজে আসবে, তওবা হিসেবে গণ্য হবে। আর এ কারণেই, তিনি যোগ করেন, তারা গভীরভাবে অনুতপ্ত হয়েছিল।"
          },
          {
            "en": "The two readings weigh the same words differently. Ibn Kathir does not say in what respect the confession availed nothing. As-Sa'di draws a line between the garden, which stays burnt, and the sin, where he leaves room with the word la'alla, perhaps. Neither text settles whether their repentance was accepted. This article keeps both as each wrote them, without choosing between them.",
            "bn": "একই কথাকে দুজন দুইভাবে ওজন করেন। স্বীকারোক্তি কোন দিক থেকে কাজে আসেনি, ইবন কাসীর তা বলেন না। সা'দী বাগান আর গুনাহর মধ্যে রেখা টানেন। বাগান পোড়াই থাকবে, কিন্তু গুনাহর বেলায় তিনি লা'আল্লা, অর্থাৎ 'হয়তো' শব্দ দিয়ে আশার জায়গা রাখেন। তাদের তওবা কবুল হয়েছিল কি না, দুজনের কারও লেখাই তা চূড়ান্ত করে না। এ লেখা দুটো মতই যার যেভাবে লেখা সেভাবে রাখছে, কোনোটিকে বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Right Advice, Same Loss",
          "bn": "ঠিক পরামর্শ, তবু একই ক্ষতি"
        },
        "p": [
          {
            "en": "The verse says qalu, they said, and does not set apart the one who had warned them. Al-Qurtubi, on 68:28, reads his question as evidence that this middle one had told them to make the exception and they did not obey him. He also records, with it has been said, that when they resolved on their plan he told them to seek Allah's forgiveness and repent of their bad intention, and reminded them of how Allah takes vengeance on the guilty.",
            "bn": "আয়াতে আছে কালূ, তারা বলল। সাবধান করেছিল যে একজন, তাকে আলাদা করা হয়নি। কুরতুবী ৬৮:২৮ আয়াতের আলোচনায় তার প্রশ্নটাকে প্রমাণ হিসেবে পড়েন যে এই মধ্যজন তাদের ইসতিসনা করতে বলেছিল, কিন্তু তারা তার কথা মানেনি। 'বলা হয়' বলে তিনি এটাও আনেন যে তারা যখন পরিকল্পনা পাকা করল, তখন সে তাদের আল্লাহর কাছে মাফ চাইতে আর খারাপ নিয়ত থেকে তওবা করতে বলেছিল। অপরাধীদের থেকে আল্লাহ কীভাবে প্রতিশোধ নেন, সেটাও মনে করিয়ে দিয়েছিল।"
          },
          {
            "en": "Ma'arif al-Qur'an draws a warning from this. Although the best of the three brothers gave the right advice, it says, he joined the others in following their wrong opinion, and so suffered the same loss. Whoever stops others from sin but does not keep away from it himself, and joins them in the wrong, will meet the same fate. Qatada's portrait in at-Tabari points the other way, to what was good in him: quickest to take alarm, best in returning.",
            "bn": "মাআরিফুল কুরআন এখান থেকে একটা সতর্কবার্তা বের করে। তিনজন ভাইয়ের মধ্যে যে সবচেয়ে ভালো, সে ঠিক পরামর্শই দিয়েছিল। কিন্তু পরে সে বাকিদের ভুল মতের সঙ্গে চলেছে, তাই ক্ষতিও হয়েছে একই রকম। যে অন্যদের গুনাহ থেকে থামায় অথচ নিজে বিরত থাকে না, বরং তাদের সঙ্গে অন্যায়ে শরিক হয়, তার পরিণতিও তাদের মতোই হবে। তাবারীতে কাতাদার আঁকা ছবিটা দেখায় অন্য দিক, তার ভেতরের ভালোটুকু: বিপদ টের পেতে সবার আগে, ফিরে আসায় সবার সেরা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Better Garden, Reportedly",
          "bn": "বর্ণনায় এক উত্তম বাগান"
        },
        "p": [
          {
            "en": "A little later, in 68:32, the owners say: perhaps our Lord will give us something better than it in exchange. At-Tabari reads the hope as resting on their repentance: better than our garden, through our turning back from the fault we committed. Ibn Kathir records two views, each with it has been said: they hoped for it in this world, or they sought its reward in the Hereafter, and Allah knows best. The Qur'an itself does not say whether the hope was answered.",
            "bn": "একটু পরে, ৬৮:৩২ আয়াতে, মালিকেরা বলে: হয়তো আমাদের রব এর বদলে আমাদের এর চেয়ে ভালো কিছু দেবেন। তাবারী এই আশাকে তাদের তওবার উপর দাঁড় করান: আমাদের করা ভুল থেকে ফিরে আসার বিনিময়ে আমাদের বাগানের চেয়ে ভালো কিছু। ইবন কাসীর দুটি মত আনেন, দুটোই 'বলা হয়' দিয়ে। এক, তারা দুনিয়াতেই এর বদলা আশা করেছিল। দুই, তারা আখিরাতে এর সওয়াবের আশা রেখেছিল। আর আল্লাহই ভালো জানেন। আশাটা পূরণ হয়েছিল কি না, কুরআন নিজে তা বলে না।"
          },
          {
            "en": "Some reports say it was. Al-Baghawi has Abdullah ibn Mas'ud (RA) say: it reached me that the people became sincere, Allah knew their truthfulness, and He gave them in its place a garden called al-Hayawan, with grapes of which a mule would carry a single cluster. Al-Qurtubi carries the same from Ibn Mas'ud, and an unattributed account that they pledged to do as their fathers had done and were given a better garden that same night. These are reports in the commentaries, not words of the Prophet ﷺ, and none was checked here against a graded source.",
            "bn": "কিছু বর্ণনা বলে, পূরণ হয়েছিল। বাগাভী আব্দুল্লাহ ইবন মাসউদ (রাঃ)-এর কথা আনেন: আমার কাছে খবর পৌঁছেছে যে লোকগুলো খাঁটি হয়ে গিয়েছিল। আল্লাহ তাদের সত্যতা জানলেন এবং বদলে তাদের আল-হায়াওয়ান নামের একটা বাগান দিলেন, যার আঙুরের একটা থোকা বইতে একটা খচ্চর লাগত। কুরতুবীও ইবন মাসউদ (রাঃ) থেকে একই কথা আনেন। সঙ্গে আনেন বর্ণনাকারীর নাম ছাড়া একটা বিবরণ: তারা অঙ্গীকার করেছিল যে বাপদাদার মতোই চলবে, আর সে রাতেই তাদের আরও ভালো বাগান দেওয়া হয়। এগুলো তাফসীরে থাকা বর্ণনা, নবী ﷺ-এর বাণী নয়। মান নির্ণয় করা কোনো সংকলনের সঙ্গে এখানে এগুলো মিলিয়ে দেখা হয়নি।"
          },
          {
            "en": "Not everyone was so sure. Al-Qurtubi gives al-Hasan: I do not know whether this was faith on their part, or what idolaters do when hardship strikes them. Qatada, asked whether they were of the people of Paradise or of the Fire, replied: you have put me to toil. Al-Qurtubi then reports, through al-Qushayri, that most say they repented and became sincere. As-Sa'di reasons from the verse itself: if they were as they said, the apparent is that Allah gave them better in this world.",
            "bn": "সবাই এত নিশ্চিত ছিলেন না। কুরতুবী আল-হাসানের কথা আনেন: আমি জানি না, এটা তাদের ঈমান থেকে এসেছিল, নাকি বিপদে পড়লে মুশরিকরা যা করে তেমন কিছু। কাতাদাকে জিজ্ঞেস করা হয়েছিল, তারা জান্নাতবাসী না জাহান্নামবাসী। তিনি বললেন: তুমি আমাকে কঠিন কাজে ফেলে দিলে। এরপর কুরতুবী কুশাইরীর সূত্রে জানান, বেশির ভাগের মত হলো তারা তওবা করেছিল এবং খাঁটি হয়ে গিয়েছিল। সা'দী আয়াত থেকেই যুক্তি দেন: তারা যদি সত্যিই নিজেদের কথামতো হয়ে থাকে, তবে বাহ্যত আল্লাহ দুনিয়াতেই তাদের আরও ভালো কিছু দিয়েছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Owning It Before the Blame",
          "bn": "দোষাদোষির আগেই স্বীকার"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse reports what the owners of one garden said once their harvest was lost, in a parable Ibn Kathir reads as aimed at the deniers of Quraysh. It licenses nothing against any living person or community. It gives no one leave to read another person's loss as proof of a hidden sin, or to demand a confession from them. Its question is for the reader about himself. None of the commentators consulted here attaches a hadith to this verse, so none is quoted.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। একটি বাগানের মালিকেরা ফসল হারানোর পর কী বলেছিল, আয়াত শুধু সেটুকু জানায়। ইবন কাসীর এ দৃষ্টান্তকে কুরাইশের অস্বীকারকারীদের উদ্দেশে বলা বলে পড়েন। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। কারও ক্ষতি দেখে তাকে লুকানো গুনাহর প্রমাণ ধরার, কিংবা তার কাছে স্বীকারোক্তি দাবি করার অধিকার এটা কাউকে দেয় না। এর প্রশ্নটা পাঠকের নিজের কাছে, নিজের সম্পর্কে। এখানে দেখা কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই কোনো হাদীস উদ্ধৃত হলো না।"
          },
          {
            "en": "What the verse does offer is an order. Before they turn on one another in 68:30, before the woe of 68:31 and the hope of 68:32, the first thing out of their mouths clears their Lord and names their own fault. Ibn Kathir notes that even their exchange of blame came down to confessing their error and sin. Owning a wrong costs few words; here, six. The harder part is saying them first, before reaching for anyone else, and saying we were, with no one left outside the we.",
            "bn": "আয়াত যা দেয়, তা একটা ক্রম। ৬৮:৩০ আয়াতে একে অপরের উপর দোষ চাপানোর আগে, ৬৮:৩১ আয়াতের হায় আফসোসের আগে, ৬৮:৩২ আয়াতের আশার আগে, তাদের মুখ থেকে প্রথম যে কথা বের হয় তা রবকে নির্দোষ ঘোষণা করে আর নিজেদের দোষটা নাম ধরে বলে। ইবন কাসীর লক্ষ করেন, পরস্পরকে দোষারোপ করতে গিয়েও শেষ পর্যন্ত তাদের কথা দাঁড়িয়েছিল ভুল আর গুনাহ স্বীকারে। নিজের অন্যায় মেনে নিতে কথা বেশি লাগে না, এখানে মাত্র ছয়টি শব্দ। কঠিন হলো কথাগুলো সবার আগে বলা, অন্য কারও দিকে হাত বাড়ানোর আগেই। আর 'আমরা' বলা, যেখানে কেউ বাইরে থাকে না।"
          },
          {
            "en": "Most of us will meet a smaller version of that morning: a plan made without if Allah wills, a share quietly held back, a warning brushed aside, and then the loss. The verse supplies the words for the moment after. Declare your Lord free of any wrong in what has happened, then name the wrong that was yours, quickly, before the loss has time to harden into a grievance against Him or against the people around you.",
            "bn": "আমাদের বেশির ভাগের জীবনেই সেই সকালের একটা ছোট সংস্করণ আসে। ইনশাআল্লাহ না বলে বানানো কোনো পরিকল্পনা, চুপচাপ আটকে রাখা কারও ভাগ, কানে না তোলা কোনো সতর্কবাণী, তারপর ক্ষতি। তার পরের মুহূর্তের জন্য আয়াত কথাগুলো জুগিয়ে দেয়। যা ঘটেছে তাতে আপনার রবকে সব অন্যায় থেকে মুক্ত ঘোষণা করুন। তারপর যে অন্যায়টা আপনার নিজের, সেটা স্বীকার করুন, দেরি না করে। ক্ষতিটা যেন তাঁর বিরুদ্ধে বা আশপাশের মানুষের বিরুদ্ধে ক্ষোভ হয়ে জমাট বাঁধার সময় না পায়।"
          }
        ]
      }
    ]
  },
  "68:31": {
    "sections": [
      {
        "h": {
          "en": "Voices Joined After the Quarrel",
          "bn": "ঝগড়ার পর এক সুরে"
        },
        "p": [
          {
            "en": "Qalu ya waylana inna kunna taghin: they said, woe to us, we were indeed transgressors. Five Arabic words, spoken by the owners of the garden in the story that runs from 68:17. One verse earlier, in 68:30, they had turned on one another, blaming. Here the blaming gives way to a sentence said by all of them together. It has two parts, a cry, ya waylana, and a confession, inna kunna taghin, and the commentators consulted here do not all read the second part the same way.",
            "bn": "কালূ ইয়া ওয়াইলানা ইন্না কুন্না ত্বাগীন: তারা বলল, হায় আমাদের দুর্ভোগ, আমরা তো ছিলাম সীমালঙ্ঘনকারী। আরবিতে মাত্র পাঁচটি শব্দ। বলছে সেই বাগানের মালিকেরা, যাদের কাহিনি শুরু হয়েছে ৬৮:১৭ থেকে। ঠিক আগের আয়াতে, ৬৮:৩০-এ, তারা একে অপরের দিকে ফিরে দোষারোপ করছিল। এখানে সেই দোষারোপ থেমে যায়, আর সবাই মিলে একটি বাক্য বলে। বাক্যের দুটি অংশ। একটি আর্তনাদ, ইয়া ওয়াইলানা। আরেকটি স্বীকারোক্তি, ইন্না কুন্না ত্বাগীন। এখানে যে তাফসীরগুলো দেখা হয়েছে, দ্বিতীয় অংশটি সেগুলো সবাই একভাবে পড়ে না।"
          },
          {
            "en": "What came before is treated elsewhere in these entries: the whispered ban on the poor at 68:24, which also sets out what the reports say about the father who used to give from the harvest, and the first confession, inna kunna zalimin, at 68:29. This article begins after both. Its questions are three: what the cry does, what changes when the confession's last word moves from zalimin to taghin, and what exactly the owners say they went past. The hope of 68:32 is noted only where a commentator joins the two verses.",
            "bn": "এর আগের ঘটনা এখানকার অন্য লেখাগুলোতে আছে। ৬৮:২৪-এ আছে গরিবদের ঢুকতে না দেওয়ার সেই ফিসফিস করা সিদ্ধান্ত। সেখানেই বলা আছে বর্ণনাগুলো সেই বাবা সম্পর্কে কী বলে, যিনি ফসল থেকে দান করতেন। আর প্রথম স্বীকারোক্তি, ইন্না কুন্না যালিমীন, আছে ৬৮:২৯-এ। এ লেখা শুরু হচ্ছে দুটোর পর থেকে। প্রশ্ন তিনটি। আর্তনাদটি কী কাজ করে? স্বীকারোক্তির শেষ শব্দ যালিমীন থেকে ত্বাগীন হলে কী বদলায়? আর মালিকেরা ঠিক কোন সীমা পেরোনোর কথা বলছে? ৬৮:৩২-এর আশার কথা আসবে কেবল সেখানে, যেখানে কোনো তাফসীরকার দুটি আয়াতকে জুড়ে পড়েন।"
          }
        ]
      },
      {
        "h": {
          "en": "Woe Called Down on Themselves",
          "bn": "নিজেদের ঘাড়েই দুর্ভোগের ডাক"
        },
        "p": [
          {
            "en": "Al-Baghawi opens his comment with a short clause before he quotes the verse: wa nadaw 'ala anfusihim bil-wayl, and they called out woe upon themselves. The cry has no other target. Nobody else is cursed, and nothing outside the owners is blamed; the suffix -na, us, lays the woe on the speakers. Ma'arif al-Qur'an renders the words as Woe to us! and frames the verse with and at last, as the close of the exchange that 68:30 began.",
            "bn": "আয়াতটি উদ্ধৃত করার আগেই বাগাভী এক বাক্যে বলে নেন: ওয়া নাদাও আলা আনফুসিহিম বিল-ওয়াইল, তারা নিজেদের উপরই দুর্ভোগ ডেকে আনল। এ আর্তনাদের আর কোনো লক্ষ্য নেই। অন্য কাউকে অভিশাপ দেওয়া হয়নি, মালিকদের বাইরের কোনো কিছুকে দোষও দেওয়া হয়নি। শব্দের শেষে যুক্ত -না, অর্থাৎ আমাদের, দুর্ভোগটাকে বক্তাদের ঘাড়েই রাখে। মাআরিফুল কুরআন শব্দগুলোর ইংরেজি করে Woe to us! আর আয়াতের শুরুতে জুড়ে দেয় and at last, অর্থাৎ অবশেষে। মানে ৬৮:৩০-এ যে কথা কাটাকাটি শুরু হয়েছিল, এখানে তার শেষ।"
          },
          {
            "en": "The same cry occurs elsewhere in the Qur'an, once in nearly the same frame. In 21:14 the people of a town overtaken by punishment say qalu ya waylana inna kunna zalimin, woe to us, we were wrongdoers, and 21:15 says that cry of theirs did not cease until they were made like a harvest mown down. 21:46 repeats the words. None of the commentators consulted here on 68:31 draws the comparison, so this article notes only that the wording is shared, and that in 21:15 the cry comes at the end, while here 68:32 follows it.",
            "bn": "কুরআনে এই আর্তনাদ আরও জায়গায় এসেছে, একবার প্রায় হুবহু একই ছাঁচে। ২১:১৪-এ শাস্তিতে ধরা পড়া এক জনপদের লোকেরা বলে: কালূ ইয়া ওয়াইলানা ইন্না কুন্না যালিমীন, হায় আমাদের দুর্ভোগ, আমরা ছিলাম জালিম। ২১:১৫ বলে, তাদের সেই আর্তনাদ থামেনি, যতক্ষণ না তাদের কেটে ফেলা ফসলের মতো করে দেওয়া হলো। ২১:৪৬-এ একই কথা আবার আছে। ৬৮:৩১ নিয়ে এখানে যে তাফসীরকারদের দেখা হয়েছে, তাঁদের কেউ এই তুলনা টানেননি। তাই এ লেখা শুধু এটুকু বলে রাখে যে শব্দগুলো এক। আর ২১:১৫-তে আর্তনাদটি আসে একেবারে শেষে, অথচ এখানে তার পরে আসে ৬৮:৩২।"
          }
        ]
      },
      {
        "h": {
          "en": "Same Frame, Last Word Changed",
          "bn": "একই ছাঁচ, শেষ শব্দটি ভিন্ন"
        },
        "p": [
          {
            "en": "Set the two confessions side by side. 68:29 ends inna kunna zalimin; 68:31 ends inna kunna taghin. The frame, qalu and then inna kunna, is the same, and only the final word changes. The commentators gloss the new word in one direction. Ibn Kathir: i'tadayna wa baghayna wa taghayna wa jawazna al-hadd hatta asabana ma asabana, we aggressed, we wronged, we transgressed and went past the bound, until there befell us what befell us. The Muyassar and as-Sa'di both use the same expression, mutajawizin al-hadd, going past the bound.",
            "bn": "দুটি স্বীকারোক্তি পাশাপাশি রাখুন। ৬৮:২৯ শেষ হয় ইন্না কুন্না যালিমীন দিয়ে, ৬৮:৩১ শেষ হয় ইন্না কুন্না ত্বাগীন দিয়ে। কাঠামো একই: আগে কালূ, তারপর ইন্না কুন্না। বদলেছে কেবল শেষ শব্দটি। তাফসীরকারেরা নতুন শব্দটির ব্যাখ্যা দেন একই দিকে। ইবন কাসীর বলেন: ই'তাদাইনা ওয়া বাগাইনা ওয়া তাগাইনা ওয়া জাওয়াযনাল হাদ্দ, হাত্তা আসাবানা মা আসাবানা। অর্থাৎ আমরা বাড়াবাড়ি করেছি, জুলুম করেছি, সীমালঙ্ঘন করেছি, সীমা পেরিয়ে গেছি, শেষে আমাদের উপর যা আসার তা-ই এসেছে। মুয়াসসার আর সা'দী দুজনেই একই কথা ব্যবহার করেন: মুতাজাউইযীনাল হাদ্দ, সীমা পেরিয়ে যাওয়া লোক।"
          },
          {
            "en": "Now compare how two of the same sources glossed zalimin two verses earlier. Al-Qurtubi there: wrongdoers against ourselves, in withholding from the poor. The Muyassar there: we wronged ourselves, by leaving the exception and by our bad intent. At 68:31 al-Qurtubi's word is 'asin, disobedient, and the Muyassar adds mukhalafat amr Allah, opposing Allah's command. At-Tabari at 68:31 has the same idea, mukhalifin amr Allah. In these glosses the first confession speaks of harm done to themselves; the second speaks of a command opposed and a bound crossed.",
            "bn": "এবার দেখুন, দুই আয়াত আগে যালিমীন শব্দের ব্যাখ্যা এদেরই দুজন কীভাবে দিয়েছিলেন। কুরতুবী সেখানে বলেন: গরিবদের বঞ্চিত করে আমরা নিজেদের উপর জুলুম করেছি। মুয়াসসার সেখানে বলে: ইনশাআল্লাহ না বলে আর মন্দ নিয়ত করে আমরা নিজেদের উপর জুলুম করেছি। ৬৮:৩১-এ এসে কুরতুবীর শব্দ হয় আসীন, অর্থাৎ নাফরমান। মুয়াসসার যোগ করে মুখালাফাতু আমরিল্লাহ, আল্লাহর হুকুমের বিরোধিতা। ৬৮:৩১-এ তাবারীর ব্যাখ্যাতেও একই ভাব: মুখালিফীনা আমরাল্লাহ। এসব ব্যাখ্যায় প্রথম স্বীকারোক্তি নিজের ক্ষতির কথা বলে। দ্বিতীয়টি বলে অমান্য করা এক হুকুম আর পেরিয়ে যাওয়া এক সীমার কথা।"
          },
          {
            "en": "That is a pattern in the wording of the glosses, not a claim any of them makes. None of the commentators consulted here remarks on the change of word from 68:29 to 68:31, or says that the second confession goes further than the first. Ibn Kathir's gloss on 68:29 dwelt on timing: they brought obedience where it no longer benefited. His gloss on 68:31 dwells on cause, with the word hatta, until, tying the transgression to the loss.",
            "bn": "এটা ব্যাখ্যাগুলোর শব্দচয়নে চোখে পড়া একটা ধরন, কোনো তাফসীরকারের নিজের দাবি নয়। এখানে যাঁদের দেখা হয়েছে, তাঁদের কেউ ৬৮:২৯ থেকে ৬৮:৩১-এ শব্দ বদলের কথা তোলেননি। দ্বিতীয় স্বীকারোক্তি প্রথমটির চেয়ে বেশি দূর যায়, এমন কথাও কেউ বলেননি। ইবন কাসীর ৬৮:২৯-এর ব্যাখ্যায় জোর দিয়েছিলেন সময়ের উপর: তারা আনুগত্য দেখাল তখন, যখন তাতে আর লাভ নেই। ৬৮:৩১-এর ব্যাখ্যায় তাঁর জোর কারণের উপর। হাত্তা, অর্থাৎ শেষে গিয়ে, শব্দটি সীমালঙ্ঘনকে ক্ষতির সঙ্গে বেঁধে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Past Which Bound, Exactly",
          "bn": "ঠিক কোন সীমা পেরোল"
        },
        "p": [
          {
            "en": "Taghin, like zalimin, names no object. The verse does not say what bound was crossed, and the commentators fill the gap in different ways. At-Tabari puts it wholly on the side of Allah's command: mukhalifin amr Allah fi tarkina al-istithna' wa-t-tasbih, opposing Allah's command in our leaving the exception and the glorification. The exception is if Allah wills, missing from their oath in 68:18, and the glorification is what the most balanced of them asked about in 68:28. At-Tabari's gloss on this verse does not mention the poor.",
            "bn": "যালিমীনের মতো ত্বাগীন শব্দও কোনো কর্ম উল্লেখ করে না। কোন সীমা পেরোনো হয়েছে, আয়াত তা বলে না। ফাঁকটা তাফসীরকারেরা ভরেন ভিন্ন ভিন্নভাবে। তাবারী পুরোটাই রাখেন আল্লাহর হুকুমের দিকে: মুখালিফীনা আমরাল্লাহ ফী তারকিনাল ইসতিসনা ওয়াত-তাসবীহ। অর্থাৎ ইসতিসনা আর তাসবীহ ছেড়ে দিয়ে আমরা আল্লাহর হুকুমের বিরোধিতা করেছি। ইসতিসনা মানে ইনশাআল্লাহ বলা, যা ৬৮:১৮ অনুযায়ী তাদের কসমে ছিল না। আর তাসবীহর কথাই তাদের মধ্যকার সবচেয়ে ভারসাম্যপূর্ণ লোকটি জিজ্ঞেস করেছিলেন ৬৮:২৮-এ। এ আয়াতে তাবারীর ব্যাখ্যায় গরিবদের কথা নেই।"
          },
          {
            "en": "Al-Baghawi sits at the other end. For him they were taghin fi man'ina haqq al-fuqara', in our withholding the right of the poor, and he names nothing else. Between the two, al-Qurtubi joins both faults: 'asin bi-man'i haqq al-fuqara' wa tarki al-istithna', disobedient by withholding the right of the poor and by leaving the exception. The Muyassar also keeps both, in its own order: going past the bound in our withholding from the poor and in opposing Allah's command. Each of these three names the poor in so many words.",
            "bn": "বাগাভী আছেন উল্টো প্রান্তে। তাঁর মতে তারা ত্বাগীন ফী মানইনা হাক্কাল ফুকারা, গরিবদের হক আটকে রেখে সীমালঙ্ঘনকারী। এর বাইরে তিনি আর কিছু উল্লেখ করেন না। দুজনের মাঝামাঝি কুরতুবী দুটো দোষই একসঙ্গে রাখেন: আসীনা বিমানই হাক্কিল ফুকারা ওয়া তারকিল ইসতিসনা। অর্থাৎ গরিবদের হক আটকে রেখে আর ইনশাআল্লাহ না বলে তারা নাফরমানি করেছে। মুয়াসসারও দুটোই রাখে, নিজের ক্রমে: গরিবদের বঞ্চিত করায় আর আল্লাহর হুকুমের বিরোধিতায় আমরা সীমা পেরিয়ে গেছি। এই তিনজনের প্রত্যেকেই গরিবদের কথা স্পষ্ট ভাষায় বলেন।"
          },
          {
            "en": "Ibn Kathir names no object at all. His four verbs describe the transgression without saying what it was in, and the loss is its result. As-Sa'di names the two sides most broadly: mutajawizin lil-hadd fi haqq Allah wa haqq 'ibadih, past the bound in the right of Allah and the right of His servants. So the sides are clear. At-Tabari names Allah's command only; al-Baghawi names the poor only; al-Qurtubi, the Muyassar and as-Sa'di name both. This article keeps the difference as it stands.",
            "bn": "ইবন কাসীর কোনো কর্মই উল্লেখ করেন না। তাঁর চারটি ক্রিয়া সীমালঙ্ঘনের বর্ণনা দেয়, কিন্তু কোন বিষয়ে, তা বলে না। আর ক্ষতিটা তার ফল। সা'দী দুটি দিক বলেন সবচেয়ে ব্যাপকভাবে: মুতাজাউইযীনা লিল-হাদ্দি ফী হাক্কিল্লাহ ওয়া হাক্কি ইবাদিহ। অর্থাৎ আল্লাহর হকে আর তাঁর বান্দাদের হকে তারা সীমা পেরিয়েছে। তাহলে পক্ষগুলো পরিষ্কার। তাবারী বলেন শুধু আল্লাহর হুকুমের কথা। বাগাভী বলেন শুধু গরিবদের কথা। কুরতুবী, মুয়াসসার আর সা'দী বলেন দুটোরই কথা। এ লেখা মতভেদটা যেমন আছে তেমনই রাখে, কোনো পক্ষ বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Rights in One Line",
          "bn": "এক লাইনে দুই হক"
        },
        "p": [
          {
            "en": "As-Sa'di's gloss is a single line, but it changes the shape of the confession. A right, haqq, is something owed. To go past the bound in Allah's right and in His servants' right is to admit two debts at once: one to the Lord of the garden, and one to the people who used to come to its gate. As-Sa'di does not say which acts fall under each right. He leaves the pairing to the reader.",
            "bn": "সা'দীর ব্যাখ্যা মাত্র এক লাইনের, কিন্তু তাতে স্বীকারোক্তির চেহারাটাই বদলে যায়। হক মানে যা কারও পাওনা। আল্লাহর হকে আর তাঁর বান্দাদের হকে সীমা পেরোনোর কথা মানা মানে একসঙ্গে দুটি দেনা স্বীকার করা। একটি বাগানের রবের কাছে। আরেকটি সেই মানুষদের কাছে, যারা বাগানের দরজায় আসত। কোন কাজ কোন হকের মধ্যে পড়ে, সা'দী তা বলেন না। জোড়া মেলানোর কাজটা তিনি পাঠকের হাতে ছেড়ে দেন।"
          },
          {
            "en": "The other commentators supply candidates for each side, and setting them out this way is this article's reading, not as-Sa'di's. On the side of Allah's right stand the exception left out of the oath (at-Tabari, al-Qurtubi) and the command opposed (at-Tabari, the Muyassar). On the side of His servants stands the share of the poor (al-Baghawi, al-Qurtubi, the Muyassar). The plan touched both at once: it was sworn in 68:17 and 68:18 without if Allah wills, and it was made, as 68:24 says, so that no poor person would enter.",
            "bn": "বাকি তাফসীরকারদের কথায় প্রতিটি দিকের জন্য কিছু নমুনা পাওয়া যায়। তবে এভাবে সাজানোটা এ লেখার নিজের পাঠ, সা'দীর নয়। আল্লাহর হকের দিকে পড়ে কসমে ইনশাআল্লাহ না বলা (তাবারী, কুরতুবী) আর হুকুমের বিরোধিতা (তাবারী, মুয়াসসার)। বান্দাদের হকের দিকে পড়ে গরিবদের ভাগ (বাগাভী, কুরতুবী, মুয়াসসার)। পরিকল্পনাটা দুটো হকেই একসঙ্গে হাত দিয়েছিল। ৬৮:১৭ ও ৬৮:১৮ অনুযায়ী কসম খাওয়া হয়েছিল ইনশাআল্লাহ ছাড়া। আর ৬৮:২৪ বলছে, পরিকল্পনার উদ্দেশ্যই ছিল কোনো মিসকিন যেন ঢুকতে না পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Fathers Had Thanked",
          "bn": "বাপ-দাদারা যার শুকরিয়া করতেন"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi each add one more reading under one name, Ibn Kaysan's. In al-Qurtubi: taghayna ni'am Allah fa-lam nashkurha kama shakaraha aba'una min qabl, we transgressed against Allah's blessings and did not thank them as our fathers thanked them before. Al-Baghawi has nearly the same words: we did not thank them, and we did not do what our fathers did before. On this reading the bound they crossed is gratitude itself. The blessing was answered with its opposite.",
            "bn": "কুরতুবী আর বাগাভী দুজনেই একজনের নামে আরেকটি ব্যাখ্যা আনেন, তিনি ইবন কাইসান। কুরতুবীর বর্ণনায়: তাগাইনা নিআমাল্লাহি ফালাম নাশকুরহা কামা শাকারাহা আবাউনা মিন কাবল। অর্থাৎ আল্লাহর নিয়ামত নিয়ে আমরা সীমালঙ্ঘন করেছি, আমাদের বাপ-দাদারা আগে যেভাবে শুকরিয়া করতেন, আমরা তেমন শুকরিয়া করিনি। বাগাভীর শব্দ প্রায় একই: আমরা শুকরিয়া করিনি, বাপ-দাদারা আগে যা করতেন তা-ও করিনি। এই পাঠে পেরিয়ে যাওয়া সীমাটা স্বয়ং শুকরিয়া। নিয়ামতের জবাব দেওয়া হয়েছে উল্টোটা দিয়ে।"
          },
          {
            "en": "The fathers here point to the background the reports give the story: a father who gave from his harvest, and heirs who decided to stop. The entry on 68:24 sets out those reports, with where the garden is placed and who tells it, and this article does not repeat them. Ibn Kaysan's words carry what his reading needs on their own: a blessing that earlier generations had thanked, and speakers who chose not to answer it as their fathers had. Both wordings agree on that much: what changed was the people, not the garden.",
            "bn": "এখানে বাপ-দাদার কথা ইঙ্গিত করে সেই পটভূমির দিকে, যা বর্ণনাগুলো কাহিনিকে দেয়: এক বাবা ফসল থেকে দান করতেন, আর তাঁর উত্তরাধিকারীরা তা বন্ধ করার সিদ্ধান্ত নিল। ৬৮:২৪-এর লেখায় সেই বর্ণনাগুলো আছে, বাগানটা কোথায় ছিল আর কে তা বর্ণনা করেছেন সেসহ। এ লেখা সেগুলো আবার বলছে না। ইবন কাইসানের পাঠের যা দরকার, তাঁর নিজের কথাতেই তা আছে। এক নিয়ামত, যার শুকরিয়া আগের প্রজন্ম করত। আর এমন কিছু মানুষ, যারা বাপ-দাদার মতো করে তার জবাব না দেওয়ার সিদ্ধান্ত নিল। দুটি বর্ণনাই এটুকুতে একমত। বদলেছিল মানুষগুলো, বাগান নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Blame Bending Into Admission",
          "bn": "দোষারোপ থেকে দায় স্বীকারে"
        },
        "p": [
          {
            "en": "The verse follows 68:30 without a break, and the sources read the two together. The Muyassar describes the quarrel: each of them blaming the other for leaving out the exception and for their bad intent. Ibn Kathir's abridged English says they blamed each other for what they had resolved to do, preventing the poor from receiving their right of the harvested fruit, and adds: their response to each other was only to confess their error and sin. On his reading, even the blaming was already a confession in another form.",
            "bn": "আয়াতটি ৬৮:৩০-এর ঠিক পরেই আসে, আর সূত্রগুলো দুটিকে একসঙ্গে পড়ে। মুয়াসসার ঝগড়াটার বর্ণনা দেয়: ইনশাআল্লাহ না বলা আর মন্দ নিয়তের জন্য তারা প্রত্যেকে অন্যকে দোষ দিচ্ছিল। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বলে, তারা যা করার সংকল্প করেছিল, অর্থাৎ ফসলে গরিবদের হক থেকে তাদের বঞ্চিত করা, তা নিয়েই একে অপরকে দোষ দিচ্ছিল। তারপর যোগ করে: পরস্পরের প্রতি তাদের জবাব ছিল কেবল নিজেদের ভুল আর গুনাহ স্বীকার করা। তাঁর পাঠে দোষারোপটাও আসলে ভিন্ন চেহারার এক স্বীকারোক্তি।"
          },
          {
            "en": "Ma'arif al-Qur'an, in a passage grouped over 68:31 and 68:32, tells it as a movement in stages. At the beginning they accused each other of the sin. Then, when they considered the matter carefully, they admitted that they were all in the wrong; they lamented and admitted their guilt, and Ma'arif says this amounted to repentance. It then joins the verse to the verse after it: on the basis of this repentance they hoped for a better garden. That hope belongs to 68:32, and so do the reports about whether it was answered.",
            "bn": "মাআরিফুল কুরআন ৬৮:৩১ ও ৬৮:৩২ একসঙ্গে আলোচনা করে, আর ঘটনাটাকে বলে ধাপে ধাপে এগোনো এক পরিবর্তন হিসেবে। শুরুতে তারা গুনাহের জন্য একে অপরকে দায়ী করছিল। তারপর বিষয়টা ভালো করে ভেবে দেখে মেনে নিল, ভুল তাদের সবারই। তারা আফসোস করল, নিজেদের অপরাধ স্বীকার করল। মাআরিফের ভাষায়, এই স্বীকারোক্তি তওবার পর্যায়ে পৌঁছেছিল। এরপর মাআরিফ আয়াতটিকে পরের আয়াতের সঙ্গে জোড়ে: এই তওবার ভিত্তিতেই তারা আরও ভালো বাগানের আশা করেছিল। সেই আশার কথা ৬৮:৩২-এর বিষয়। আশা পূরণ হয়েছিল কি না, সে বর্ণনাগুলোও সেখানকার।"
          },
          {
            "en": "The Muyassar reads it the same way at 68:32, where the hope rests bi-sababi tawbatina wa-'tirafina bi-khati'atina, because of our repentance and our admission of our fault. On these readings the cry of 68:31 is where the turning back begins. The verse itself does not say whether it was accepted, and the commentators consulted on 68:29 differ over how much such a confession availed; that difference is set out there. None of the commentators consulted here attaches a hadith to this verse, so none is quoted.",
            "bn": "৬৮:৩২-এ মুয়াসসারও একইভাবে পড়ে। সেখানে আশার ভিত্তি হলো বিসাবাবি তাওবাতিনা ওয়া'তিরাফিনা বিখাতীআতিনা, অর্থাৎ আমাদের তওবা আর নিজেদের ভুলের স্বীকারোক্তির কারণে। এসব পাঠে ৬৮:৩১-এর আর্তনাদ থেকেই ফিরে আসার শুরু। তওবা কবুল হয়েছিল কি না, আয়াত নিজে তা বলে না। এমন স্বীকারোক্তি কতটা কাজে এসেছিল, তা নিয়ে ৬৮:২৯-এর আলোচনায় দেখা তাফসীরকারদের মধ্যে মতভেদ আছে। সে মতভেদ সেখানেই তুলে ধরা হয়েছে। এখানে দেখা তাফসীরকারদের কেউ এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেননি, তাই কোনো হাদীস উদ্ধৃত করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Confession, Not a Charge",
          "bn": "স্বীকারোক্তি, কারও বিরুদ্ধে অভিযোগ নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse reports what the owners of one garden said, in a parable that Ibn Kathir's abridged English reads as made for the Quraysh disbelievers who met the Prophet ﷺ with denial. It describes those owners and licenses nothing against any living person or community. It gives no one leave to call a neighbour taghin because a harvest failed or a business collapsed, or to demand that someone in trouble confess a transgression. The confession in it is spoken by the owners, about themselves.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি জানায় একটি বাগানের মালিকেরা কী বলেছিল। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এ কাহিনিকে পড়ে কুরাইশের সেই কাফিরদের জন্য দেওয়া দৃষ্টান্ত হিসেবে, যারা নবী ﷺ-কে অস্বীকার করেছিল। আয়াত শুধু ওই মালিকদের বর্ণনা দেয়। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। কারও ফসল নষ্ট হলে বা ব্যবসা ডুবে গেলে তাকে ত্বাগী বলার অধিকার এ আয়াত কাউকে দেয় না। বিপদে পড়া কাউকে সীমালঙ্ঘন স্বীকার করতে চাপ দেওয়ার অধিকারও দেয় না। এখানকার স্বীকারোক্তি মালিকদের নিজেদের মুখে, নিজেদের সম্পর্কে।"
          },
          {
            "en": "What the verse does give the reader is a sequence. In 68:30 the fault is passed from hand to hand; in 68:31 it comes back to the only people who can answer for it, the speakers themselves, all of them together. And the word they choose is a precise one. They do not say only that they went wrong. They say they went past a bound, which supposes there was a bound, a known limit that was not theirs to set.",
            "bn": "পাঠককে আয়াতটি যা দেয়, তা একটা ক্রম। ৬৮:৩০-এ দোষটা এক হাত থেকে আরেক হাতে ঘোরে। ৬৮:৩১-এ তা ফিরে আসে সেই মানুষদের কাছে, যারা এর জবাব দিতে পারে: বক্তারা নিজেরা, সবাই একসঙ্গে। আর তারা যে শব্দটি বেছে নেয়, তা খুব মাপা। তারা শুধু বলে না যে ভুল হয়ে গেছে। বলে, তারা একটা সীমা পেরিয়েছে। তার মানে সীমা একটা ছিল। জানা এক সীমারেখা, যা টানার এখতিয়ার তাদের ছিল না।"
          },
          {
            "en": "Few readers will lose a garden in a single night. Many will know the quieter version: a share held back that was owed to someone, an if Allah wills left out of a confident plan, a blessing used for years without thanks, and then the argument about whose fault it was. The verse supplies the words that end the argument. Say them about yourself first, say we when the fault was shared, and name both debts: what was owed to Allah, and what was owed to the people at the gate.",
            "bn": "এক রাতে পুরো বাগান হারানোর অভিজ্ঞতা খুব কম পাঠকেরই হবে। তবে এর নিচু স্বরের রূপটা অনেকের চেনা। কারও পাওনা একটা ভাগ চুপচাপ আটকে রাখা, আত্মবিশ্বাসী কোনো পরিকল্পনা থেকে ইনশাআল্লাহ বাদ পড়ে যাওয়া, বছরের পর বছর কোনো নিয়ামত ভোগ করেও শুকরিয়া না করা। তারপর শুরু হয় দোষটা কার, সেই তর্ক। আয়াত সেই তর্ক থামানোর কথাগুলো জুগিয়ে দেয়। কথাগুলো আগে নিজের সম্পর্কে বলুন। দোষ সবার হলে বলুন আমরা। আর দুটি দেনারই নাম নিন: আল্লাহর কাছে যা পাওনা ছিল, আর দরজায় আসা মানুষদের যা পাওনা ছিল।"
          }
        ]
      }
    ]
  },
  "68:33": {
    "sections": [
      {
        "h": {
          "en": "Stepping Out of the Garden",
          "bn": "বাগানের কাহিনি থেকে বেরিয়ে"
        },
        "p": [
          {
            "en": "The story that begins at 68:17 ends at 68:32 in a changed mood. The owners of the garden had sworn to cut its fruit at dawn so that no poor person would have a share, and they found it blackened. From 68:29 to 68:32 they glorify their Lord, admit they were wrongdoers, blame each other and hope for something better in exchange. Then, with no break in the recitation, the voice steps outside the story and addresses the listener in a verse of eight Arabic words.",
            "bn": "যে কাহিনি শুরু হয়েছে ৬৮:১৭ আয়াতে, ৬৮:৩২ আয়াতে এসে তার সুর বদলে যায়। বাগানের মালিকেরা কসম খেয়েছিল, ভোর হতেই ফল কেটে নেবে, যাতে কোনো গরিব তার ভাগ না পায়। গিয়ে দেখে বাগান পুড়ে কালো। ৬৮:২৯ থেকে ৬৮:৩২ আয়াতে তারা রবের পবিত্রতা ঘোষণা করে, নিজেদের জালিম বলে স্বীকার করে, একে অপরকে দোষ দেয়, আর আশা করে রব এর বদলে ভালো কিছু দেবেন। তারপর তিলাওয়াতে কোনো বিরতি ছাড়াই কণ্ঠ কাহিনির বাইরে চলে আসে। আরবি আটটি শব্দের এক আয়াতে সে সরাসরি শ্রোতার সঙ্গে কথা বলে।"
          },
          {
            "en": "Kadhalika al-'adhab: like that is the punishment. Wa la-'adhabu al-akhirati akbar: and the punishment of the Hereafter is surely greater. Law kanu ya'lamun: if they had known. Two clauses make a comparison, and a short third clause holds it open. The first points back at the burnt garden, the second points beyond this world, and the last turns the whole comparison into a question about knowledge. The commentators read each part in turn, and they do not always read it the same way.",
            "bn": "কাযালিকাল আযাব: শাস্তি এ রকমই। ওয়া লা-আযাবুল আখিরাতি আকবার: আর আখিরাতের শাস্তি নিশ্চয়ই আরও বড়। লাও কানূ ইয়া'লামূন: যদি তারা জানত! দুটি বাক্যাংশ মিলে একটা তুলনা দাঁড় করায়, আর ছোট শেষ অংশটি তুলনাটাকে খোলা রেখে দেয়। প্রথম অংশ ইশারা করে পেছনের পোড়া বাগানের দিকে। দ্বিতীয়টি দৃষ্টি নিয়ে যায় দুনিয়ার ওপারে। আর শেষ অংশে পুরো তুলনাটা হয়ে ওঠে জানা-না-জানার প্রশ্ন। তাফসীরকারেরা প্রতিটি অংশ আলাদা করে পড়েন, আর সবসময় একইভাবে পড়েন না।"
          }
        ]
      },
      {
        "h": {
          "en": "As It Went With the Garden",
          "bn": "বাগানের যে দশা হয়েছিল"
        },
        "p": [
          {
            "en": "At-Tabari reads kadhalika as a comparison with what was done to the garden. As We did to the garden of its owners, when it became like a field stripped bare through the affliction and ruinous blight We sent upon it, so We do, in the immediate life of this world, to whoever opposes Our command and disbelieves in Our messengers. Al-Baghawi gives the same comparison in fewer words: as We did to them, We do to whoever oversteps Our limits and opposes Our command.",
            "bn": "তাবারী কাযালিকাকে পড়েন বাগানের সঙ্গে যা ঘটেছিল তার তুলনা হিসেবে। আমি যে বিপদ আর বিনাশী আপদ পাঠিয়েছিলাম, তাতে বাগানটা ফসল-কাটা ন্যাড়া মাঠের মতো হয়ে গিয়েছিল। বাগানের মালিকদের সঙ্গে যেমন করেছি, দুনিয়ার এই জীবনেই তেমন করি তার সঙ্গে, যে আমার আদেশের বিরোধিতা করে আর আমার রাসূলদের অস্বীকার করে। বাগাভী একই তুলনা দেন আরও কম কথায়: তাদের সঙ্গে যেমন করেছি, তেমন করি তার সঙ্গে, যে আমার সীমা লঙ্ঘন করে আর আমার আদেশের বিরোধিতা করে।"
          },
          {
            "en": "At-Tabari adds that the people of interpretation said the same, and he cites three of them by chain. Ibn 'Abbas (RA): by this is meant the punishment of this world. Qatada: the penalty of this world. Ibn Zayd: the punishment of this world, the destruction of their wealth. Al-Qurtubi opens his own comment with Ibn Zayd's words. On these readings the first clause is about loss here and now: a harvest that never came in, property that stood at night and was gone by morning.",
            "bn": "তাবারী জানান, তাফসীরের আলেমরা এ কথাই বলেছেন, আর সনদসহ তিনজনের বক্তব্য উদ্ধৃত করেন। ইবন আব্বাস (রাঃ): এর দ্বারা দুনিয়ার শাস্তি বোঝানো হয়েছে। কাতাদা: দুনিয়ার সাজা। ইবন যাইদ: দুনিয়ার শাস্তি, তাদের সম্পদের বিনাশ। কুরতুবীও নিজের আলোচনা শুরু করেন ইবন যাইদের কথা দিয়েই। এসব ব্যাখ্যায় প্রথম অংশের বিষয় এখানকার, এখনকার ক্ষতি। যে ফসল আর ঘরে ওঠেনি, রাতে যে সম্পদ দাঁড়িয়ে ছিল আর সকালে আর নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Loss This Describes",
          "bn": "এ ক্ষতি কাদের বেলায়"
        },
        "p": [
          {
            "en": "Ibn Kathir names whom this punishment fits. Such is the punishment, he says, of whoever opposes Allah's command, is stingy with what Allah gave him and blessed him with, withholds the right of the poor, the needy and those in want, and answers Allah's favour with kufr, ingratitude or disbelief. The Muyassar draws the same circle: like the penalty that struck the people of the garden is Our penalty in this world for everyone who opposes Allah's command and is stingy with the blessings He gave, not rendering Allah's right in them.",
            "bn": "এ শাস্তি কার জন্য, ইবন কাসীর তা স্পষ্ট করে বলেন। শাস্তি এমনই হয় তার, যে আল্লাহর আদেশের বিরোধিতা করে, আল্লাহ তাকে যা দিয়েছেন আর যে নিয়ামত দান করেছেন তাতে কৃপণতা করে, গরিব, মিসকিন ও অভাবীদের হক আটকে রাখে, আর আল্লাহর নিয়ামতের জবাব দেয় কুফর দিয়ে, মানে অকৃতজ্ঞতা বা অবিশ্বাস দিয়ে। মুয়াসসারও একই গণ্ডি টানে। বাগানের লোকদের উপর যে সাজা এসেছিল, দুনিয়াতে আমার সাজা তেমনই হয় তাদের সবার জন্য, যারা আল্লাহর আদেশের বিরোধিতা করে, তাঁর দেওয়া নিয়ামতে কৃপণতা করে আর তাতে আল্লাহর হক আদায় করে না।"
          },
          {
            "en": "As-Sa'di describes the shape of such a punishment more than its target. The worldly punishment, for whoever brings on its causes, is that Allah strips a servant of the very thing with which he transgressed and wronged others, the thing for which he preferred the life of this world, and takes it from him when he most needs it. The garden matches his description closely: the owners lost the harvest on the very morning they had set aside to gather it.",
            "bn": "সা'দী শাস্তির লক্ষ্যের চেয়ে বেশি দেখান তার ধরন। যে শাস্তির কারণগুলো নিজে ডেকে আনে, তার দুনিয়ার শাস্তি এই: যে জিনিস নিয়ে বান্দা সীমা ছাড়িয়েছে আর জুলুম করেছে, যার জন্য সে দুনিয়ার জীবনকে বেছে নিয়েছে, আল্লাহ ঠিক সেটাই তার কাছ থেকে কেড়ে নেন। আর নেন তখন, যখন তার সেটা সবচেয়ে বেশি দরকার। বাগানের ঘটনার সঙ্গে তাঁর এ বর্ণনা খুব মেলে। যে সকালটা মালিকেরা ফসল তোলার জন্য ঠিক করে রেখেছিল, সেই সকালেই তারা ফসল হারাল।"
          },
          {
            "en": "Al-Qurtubi raises a question the story leaves open. The right that the garden owners withheld from the poor, he says, may have been obligatory on them, or it may have been voluntary charity; the first is the more apparent, and Allah knows best. Across these readings the loss is tied to what the owners did, and resolved to do, with a blessing: opposing the command, withholding a right, overstepping a limit. None of the commentators ties it to the blessing itself or to the owning of a garden.",
            "bn": "কাহিনিতে একটা প্রশ্ন খোলা থেকে যায়, কুরতুবী সেটা তোলেন। বাগানের মালিকেরা গরিবদের যে হক আটকে রেখেছিল, তা হয়তো তাদের উপর ফরজ ছিল, হয়তো ছিল নফল দান। তাঁর মতে প্রথমটাই বেশি স্পষ্ট, আর আল্লাহই ভালো জানেন। এসব ব্যাখ্যার সবকটিতে ক্ষতিটা জুড়ে আছে নিয়ামত নিয়ে মালিকেরা যা করেছে আর যা করার সংকল্প নিয়েছে তার সঙ্গে: আদেশের বিরোধিতা, হক আটকানো, সীমা লঙ্ঘন। নিয়ামতটার সঙ্গে, কিংবা বাগানের মালিক হওয়ার সঙ্গে, কোনো তাফসীরকার একে জোড়েননি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Parable Heard in Makkah",
          "bn": "মক্কার কানে এক দৃষ্টান্ত"
        },
        "p": [
          {
            "en": "Several of the sources consulted here hear the parable as addressed to the Quraysh. Ibn Kathir's abridged English, in the passage grouped with this verse, opens by calling it a parable Allah made of the Quraysh disbelievers: He showed them great mercy by sending Muhammad ﷺ to them, and they met him with denial, rejection and opposition. Ma'arif al-Qur'an says the verse comes after a brief reference to the famine faced by the Makkans and a detailed account of the garden, and that it then sets down a general rule.",
            "bn": "সংগৃহীত কয়েকটি সূত্র দৃষ্টান্তটিকে কুরাইশদের উদ্দেশে বলা কথা হিসেবে পড়ে। এ আয়াতের সঙ্গে একত্রে রাখা অংশে ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর শুরুই হয় এ কথা দিয়ে যে, এটি কুরাইশ কাফিরদের নিয়ে আল্লাহর দেওয়া দৃষ্টান্ত। মুহাম্মাদ ﷺ-কে তাদের কাছে পাঠিয়ে আল্লাহ তাদের উপর বিরাট রহমত করেছিলেন, আর তারা তাঁকে অস্বীকার করেছিল, প্রত্যাখ্যান করেছিল, তাঁর বিরোধিতা করেছিল। মাআরিফুল কুরআন বলে, মক্কাবাসীদের দুর্ভিক্ষের সংক্ষিপ্ত উল্লেখ আর বাগানের বিস্তারিত কাহিনির পর এ আয়াত আসে, আর এখানে এসে একটা সাধারণ নিয়ম বেঁধে দেয়।"
          },
          {
            "en": "Al-Qurtubi records two Makkan readings. In the first, introduced with it has been said, the verse is an admonition to the people of Makkah to return to Allah when He tried them with drought through the Prophet's ﷺ supplication: as We did to the garden owners, We do in this world to whoever oversteps Our limits. In the second, from Ibn 'Abbas (RA), it is a parable of the Makkans who set out for Badr swearing to kill Muhammad ﷺ and his Companions, then return to Makkah, circle the House, drink wine and have singing girls play over their heads.",
            "bn": "কুরতুবী মক্কা-সংশ্লিষ্ট দুটি ব্যাখ্যা উল্লেখ করেন। প্রথমটি তিনি আনেন 'বলা হয়' কথাটি দিয়ে। নবী ﷺ-এর দোয়ায় আল্লাহ যখন মক্কাবাসীকে খরা দিয়ে পরীক্ষা করেন, তখন এ আয়াত ছিল তাদের প্রতি আল্লাহর দিকে ফেরার উপদেশ। বাগানের মালিকদের সঙ্গে যেমন করেছি, দুনিয়াতে তেমন করি তার সঙ্গে, যে আমার সীমা লঙ্ঘন করে। দ্বিতীয়টি ইবন আব্বাস (রাঃ) থেকে। এটি সেই মক্কাবাসীদের দৃষ্টান্ত, যারা বদরের দিকে রওনা হয়েছিল কসম খেয়ে। কসম ছিল, মুহাম্মাদ ﷺ ও তাঁর সাহাবিদের হত্যা করবে, তারপর মক্কায় ফিরে কাবা তাওয়াফ করবে, মদ পান করবে, আর গায়িকারা তাদের মাথার কাছে বাজনা বাজাবে।"
          },
          {
            "en": "Allah belied their expectation, al-Qurtubi continues: they were captured, killed and routed, like the people of this garden who set out resolved to harvest and came away disappointed. He then records an objection, again with it has been said: the surah is Makkan, so reading the verse as about the drought that struck Makkah and the fighting at Badr is far-fetched. Al-Qurtubi sets the readings and the objection side by side without settling between them, and this article leaves them where he left them.",
            "bn": "কুরতুবী বলে চলেন, আল্লাহ তাদের ধারণা মিথ্যা করে দিলেন। তারা বন্দি হলো, নিহত হলো, পরাজিত হয়ে পালাল। ঠিক এই বাগানের লোকদের মতো, যারা ফসল কাটার সংকল্প নিয়ে বেরিয়েছিল আর খালি হাতে ফিরেছিল। তারপর তিনি একটা আপত্তিও উল্লেখ করেন, আবারও 'বলা হয়' দিয়ে: সূরাটি মাক্কী, তাই আয়াতটিকে মক্কার খরা আর বদরের যুদ্ধের উপর প্রয়োগ করা দূরবর্তী ব্যাখ্যা। কুরতুবী ব্যাখ্যাগুলো আর আপত্তিটা পাশাপাশি রাখেন, কোনোটির পক্ষে রায় দেন না। এই লেখাও সেগুলো সেখানেই রেখে দিচ্ছে, যেখানে তিনি রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Greater and Harder to Bear",
          "bn": "আরও বড়, আরও দুঃসহ"
        },
        "p": [
          {
            "en": "Wa la-'adhabu al-akhirati akbar. At-Tabari keeps the comparison exact: the punishment of the Hereafter, for whoever disobeys his Lord and disbelieves in Him, is greater on the Day of Resurrection than the punishment and penalty of this world. Ibn Kathir reaches for a different word to carry the same contrast: this is the penalty of this world, as you have heard, and the punishment of the Hereafter is ashaqq, harder to bear. The Muyassar joins both ideas: greater and more severe than the punishment of this world.",
            "bn": "ওয়া লা-আযাবুল আখিরাতি আকবার। তাবারী তুলনাটা নিখুঁত রাখেন। যে রবের নাফরমানি করে আর তাঁকে অস্বীকার করে, কিয়ামতের দিন তার আখিরাতের শাস্তি দুনিয়ার শাস্তি ও সাজার চেয়ে বড়। ইবন কাসীর একই তফাত বোঝাতে অন্য একটি শব্দ বেছে নেন। এ হলো দুনিয়ার সাজা, যেমনটা তোমরা শুনলে, আর আখিরাতের শাস্তি আশাক্ক, অর্থাৎ আরও দুঃসহ। মুয়াসসার দুটো ভাবই এক জায়গায় আনে: দুনিয়ার শাস্তির চেয়ে আরও বড়, আরও কঠিন।"
          },
          {
            "en": "Ma'arif al-Qur'an draws out a consequence. When a divine punishment comes, it comes in this way, and this kind of punishment in the mortal world does not serve as an expiation for the punishment in the Hereafter, which is greater and more severe. Read with the story, the point cuts both ways. The garden owners lost a season's harvest, and that was real; yet the verse measures that loss against a larger one, so the listener cannot treat what happened in the garden as the end of the account.",
            "bn": "মাআরিফুল কুরআন এখান থেকে আরেকটি কথা বের করে আনে। আল্লাহর শাস্তি যখন আসে, এভাবেই আসে। আর নশ্বর দুনিয়ার এ ধরনের শাস্তি আখিরাতের শাস্তির কাফফারা হয়ে যায় না, কারণ আখিরাতেরটা আরও বড়, আরও কঠিন। কাহিনির সঙ্গে মিলিয়ে পড়লে কথাটা দুদিকেই খাটে। বাগানের মালিকেরা এক মৌসুমের ফসল হারিয়েছিল, সে ক্ষতি মিথ্যা ছিল না। তবু আয়াত সেটাকে মাপছে আরও বড় এক ক্ষতির পাশে রেখে। তাই বাগানে যা ঘটেছে, শ্রোতা সেটাকে হিসাবের শেষ পাতা ভাবতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Clause Left Unfinished",
          "bn": "অসমাপ্ত রেখে দেওয়া বাক্য"
        },
        "p": [
          {
            "en": "Law kanu ya'lamun: if they had known. The Arabic gives the condition and leaves its answer unspoken. At-Tabari supplies the answer and names who is meant: if these idolaters knew that Allah's punishment of the people of shirk is greater than His punishment of them in this world, they would have been deterred, repented and turned back to Him. But, he adds, they are ignorant of it and do not know. On his reading, what they lack is the knowledge itself, and the verse names that lack.",
            "bn": "লাও কানূ ইয়া'লামূন: যদি তারা জানত! আরবিতে শর্তটুকু আছে, তার জবাব বলা হয়নি। তাবারী জবাবটা পূরণ করে দেন, আর কাদের কথা বলা হচ্ছে তাও জানান। এই মুশরিকেরা যদি জানত, শিরককারীদের জন্য আল্লাহর শাস্তি দুনিয়ায় তাদের দেওয়া শাস্তির চেয়ে বড়, তবে তারা থেমে যেত, তওবা করত, তাঁর দিকে ফিরে আসত। তিনি যোগ করেন, কিন্তু এ ব্যাপারে তারা অজ্ঞ, তারা জানে না। তাঁর পাঠে তাদের ঘাটতিটা জ্ঞানেরই ঘাটতি, আর আয়াত সেই ঘাটতির নাম ধরে ডাকে।"
          },
          {
            "en": "The Muyassar and as-Sa'di supply the answer in nearly the same words but widen whom it covers. The Muyassar: if they knew, they would hold back from every cause that brings on punishment. As-Sa'di turns it into a statement about knowledge itself: whoever knows this, that knowledge obliges him to hold back from every cause that brings on punishment and makes the penalty fall. At-Tabari speaks of these idolaters; as-Sa'di speaks of anyone who knows. Both readings stand in the sources, and neither displaces the other.",
            "bn": "মুয়াসসার আর সা'দী প্রায় একই ভাষায় জবাবটা পূরণ করেন, তবে পরিধিটা বাড়িয়ে দেন। মুয়াসসার বলে, তারা যদি জানত, তবে শাস্তি ডেকে আনে এমন প্রতিটি কারণ থেকে বিরত থাকত। সা'দী কথাটাকে জ্ঞানেরই এক সাধারণ নিয়ম বানিয়ে ফেলেন। যে এটা জানে, তার এই জানাই তাকে বাধ্য করে শাস্তি ডেকে আনা আর সাজা নামিয়ে আনা প্রতিটি কারণ থেকে বিরত থাকতে। তাবারী বলেন এই মুশরিকদের কথা, সা'দী বলেন যে-ই জানে তার কথা। সূত্রে দুটি পাঠই আছে, কোনোটি অন্যটিকে বাতিল করে না।"
          },
          {
            "en": "This makes the clause less a reproach than a measure. In these readings, knowing is described by what it does: it deters, it brings a person to repentance, it turns him back. That is a demanding sense of the word. A listener can recite the verse, explain its grammar and repeat its commentators, and still not have known it in the sense at-Tabari and as-Sa'di describe, if nothing in the listener's conduct has changed because of it.",
            "bn": "এতে শেষ অংশটা যতটা না তিরস্কার, তার চেয়ে বেশি মাপকাঠি। এসব ব্যাখ্যায় জানাকে চেনানো হয় তার কাজ দিয়ে: জানা মানুষকে থামায়, তওবার দিকে নেয়, ফিরিয়ে আনে। শব্দটার এ অর্থ বেশ কঠিন দাবি রাখে। কেউ আয়াতটা তিলাওয়াত করতে পারেন, এর ব্যাকরণ বুঝিয়ে দিতে পারেন, তাফসীরকারদের কথাও শোনাতে পারেন। তবু তাবারী আর সা'দী যে অর্থে জানার কথা বলেন, সে অর্থে হয়তো তিনি এখনো জানেননি, যদি এর কারণে তাঁর আচরণে কিছুই না বদলায়।"
          }
        ]
      },
      {
        "h": {
          "en": "No Licence to Label Anyone",
          "bn": "কারও গায়ে তকমা লাগানো নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what befell the owners of a single garden in a parable, and the deniers it was addressed to. It speaks only of what it names, and it licenses nothing against any living person or community. It gives no reader a test for deciding who around them is being punished, and no right to read a neighbour's failed harvest, lost business or illness as Allah's verdict on that neighbour. The commentators speak of whoever opposes Allah's command; none of them hands the reader names.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি এক দৃষ্টান্তে একটিমাত্র বাগানের মালিকদের পরিণতির কথা বলে, আর বলে সেই অস্বীকারকারীদের কথা, যাদের উদ্দেশে কথাটা বলা হয়েছিল। আয়াত যা বলে, তার বাইরে কিছু বলে না। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। আশপাশের কে শাস্তি পাচ্ছে, তা ঠিক করার কোনো মাপকাঠি পাঠকের হাতে এটি তুলে দেয় না। প্রতিবেশীর ফসল নষ্ট হওয়া, ব্যবসা ডোবা বা অসুখকে তার বিরুদ্ধে আল্লাহর রায় বলে পড়ার অধিকারও দেয় না। তাফসীরকারেরা কথা বলেন সাধারণভাবে, যে-ই আল্লাহর আদেশের বিরোধিতা করে তাকে নিয়ে। কারও নাম তাঁরা পাঠকের হাতে তুলে দেন না।"
          },
          {
            "en": "The sources consulted here themselves block that kind of reading. Ma'arif al-Qur'an, in the discussion that follows this verse, observes that the wicked and the unjust generally lead comfortable lives in this world while good people seem unsuccessful, and argues from this that a Day of Judgment is a necessity. Prosperity in this life is no proof of a person's standing with Allah, and loss is no proof against it. The verse is a warning to be turned inward, at what I do with what I have been given.",
            "bn": "সংগৃহীত সূত্রগুলোই এমন পাঠের পথ আটকে দেয়। মাআরিফুল কুরআন এ আয়াতের পরের আলোচনায় লক্ষ করে, দুনিয়াতে অসৎ আর জালিম লোকেরা সাধারণত আরামে জীবন কাটায়, আর ভালো মানুষদের ব্যর্থ মনে হয়। এখান থেকেই সে যুক্তি দেয় যে বিচার দিবস অপরিহার্য। দুনিয়ার সচ্ছলতা তাই আল্লাহর কাছে কারও মর্যাদার প্রমাণ নয়, আর ক্ষতিও তার বিরুদ্ধে প্রমাণ নয়। এ আয়াত নিজের দিকে ফেরানোর সতর্কবার্তা: আমাকে যা দেওয়া হয়েছে, তা দিয়ে আমি কী করছি।"
          },
          {
            "en": "On narrations: Ibn Kathir closes his comment on this verse with a report he says al-Hafiz al-Bayhaqi narrated through Ja'far ibn Muhammad, from his father, from his grandfather, from the Prophet ﷺ. It could not be checked here against a graded collection, so this article does not use it. None of the other commentators consulted here attaches a hadith to the verse, and none sets another verse beside it as a parallel, so no parallel verse is quoted here either.",
            "bn": "হাদিস প্রসঙ্গে: ইবন কাসীর এ আয়াতের আলোচনা শেষ করেন একটি বর্ণনা দিয়ে। তিনি বলেন, হাফিয বায়হাকী তা বর্ণনা করেছেন জা'ফর ইবন মুহাম্মাদের সূত্রে, তাঁর পিতা থেকে, তাঁর দাদা থেকে, নবী ﷺ থেকে। হাদিসের মান নির্ধারণ করা আছে এমন কোনো সংকলনের সঙ্গে মিলিয়ে এখানে এটি যাচাই করা যায়নি, তাই এ লেখায় তা নেওয়া হয়নি। সংগৃহীত অন্য কোনো তাফসীরকার এ আয়াতের সঙ্গে কোনো হাদিস জোড়েননি। পাশে রেখে পড়ার মতো অন্য কোনো আয়াতও কেউ উল্লেখ করেননি, তাই এখানেও তেমন কোনো আয়াত উদ্ধৃত হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Next Harvest",
          "bn": "পরের ফসল তোলার আগে"
        },
        "p": [
          {
            "en": "The verse leaves its listener with a question to ask of himself rather than a rule to apply to others. Most of us hold something that carries a right owed to someone else: a harvest, a wage, a salary, our time, a skill. On the readings above, the garden owners did not lose their garden for owning it. They lost it for resolving by night to keep the poor out of it, and for answering a blessing with ingratitude. The first question the verse asks is what I have quietly resolved to keep.",
            "bn": "আয়াতটি শ্রোতার হাতে অন্যের উপর খাটানোর নিয়ম দেয় না, দেয় নিজেকে করার মতো একটা প্রশ্ন। আমাদের প্রায় সবার কাছেই এমন কিছু আছে, যাতে অন্য কারও হক জড়িয়ে আছে: ফসল, মজুরি, বেতন, সময়, কোনো দক্ষতা। ওপরের ব্যাখ্যাগুলো অনুযায়ী বাগানের মালিকেরা বাগান হারায়নি বাগানের মালিক হওয়ার কারণে। হারিয়েছে রাতের বেলা গরিবদের সেখান থেকে দূরে রাখার সংকল্প করার কারণে, আর নিয়ামতের জবাব অকৃতজ্ঞতা দিয়ে দেওয়ার কারণে। তাই আয়াতের প্রথম প্রশ্ন: চুপিচুপি আমি কী আটকে রাখার সংকল্প করে রেখেছি?"
          },
          {
            "en": "The second question is about knowing. If knowing that the Hereafter's punishment is greater would deter, as at-Tabari, the Muyassar and as-Sa'di say, then the honest question is not whether I can repeat the verse but whether it has held me back from anything. The story itself leaves a door open: the owners confessed, turned to their Lord and hoped for better in 68:32. The next verse, 68:34, speaks of the Gardens of Bliss with their Lord for the God-fearing, and Ma'arif al-Qur'an notes that the verses that follow describe the reward of the righteous.",
            "bn": "দ্বিতীয় প্রশ্ন জানা নিয়ে। তাবারী, মুয়াসসার আর সা'দীর কথামতো আখিরাতের শাস্তি বড়, এ কথা জানা যদি মানুষকে থামিয়ে দেয়, তবে আসল প্রশ্ন এটা নয় যে আমি আয়াতটা মুখস্থ বলতে পারি কি না। প্রশ্ন হলো, এ আয়াত আমাকে কোনো কিছু থেকে আদৌ থামিয়েছে কি না। কাহিনি নিজেই একটা দরজা খোলা রাখে। ৬৮:৩২ আয়াতে মালিকেরা দোষ স্বীকার করেছে, রবের দিকে ফিরেছে, ভালো কিছুর আশা করেছে। পরের আয়াত ৬৮:৩৪ বলে মুত্তাকীদের জন্য তাদের রবের কাছে নিয়ামতে ভরা জান্নাতের কথা। মাআরিফুল কুরআন উল্লেখ করে, পরের আয়াতগুলোতে নেককারদের পুরস্কারের বর্ণনা আছে।"
          }
        ]
      }
    ]
  },
  "68:34": {
    "sections": [
      {
        "h": {
          "en": "Six Words After the Loss",
          "bn": "ক্ষতির পরে ছয়টি শব্দ"
        },
        "p": [
          {
            "en": "Inna lil-muttaqina 'inda rabbihim jannati an-na'im: indeed, for the righteous, with their Lord, are the Gardens of Pleasure. Six Arabic words follow straight on from the story of the garden, which runs from 68:17 to 68:33 and is treated in the articles on those verses. That story closed on two punishments, the one that fell on the garden and the greater one of the Hereafter. This verse does not add a third warning. It turns to a reward, and it names that reward with the very word the story was built on: jannah, a garden.",
            "bn": "ইন্না লিল মুত্তাকীনা ইনদা রব্বিহিম জান্নাতিন নাঈম: নিশ্চয়ই মুত্তাকীদের জন্য তাদের রবের কাছে আছে নিয়ামতে ভরা জান্নাত। আরবিতে মাত্র ছয়টি শব্দ। এর ঠিক আগে শেষ হয়েছে বাগানের কাহিনি, যা চলেছে ৬৮:১৭ থেকে ৬৮:৩৩ পর্যন্ত, আর সেসব আয়াতের প্রবন্ধে তার আলোচনা আছে। কাহিনিটা থেমেছিল দুই শাস্তির কথায়। একটা নেমেছিল বাগানের উপর, আরেকটা আখিরাতের, যা আরও বড়। এ আয়াত তৃতীয় কোনো সতর্কবাণী যোগ করে না। সে ফিরে যায় পুরস্কারের দিকে। আর সেই পুরস্কারের নাম দেয় ঠিক সেই শব্দে, যার উপর পুরো কাহিনি দাঁড়িয়ে ছিল: জান্নাত, বাগান।"
          },
          {
            "en": "Ibn Kathir states the link in a single sentence. When Allah had mentioned the state of the people of the worldly garden, and the retribution that struck them in it when they disobeyed Him and went against His command, He made clear that whoever feared Him and obeyed Him has, in the abode of the Hereafter, the Gardens of Pleasure. Al-Baghawi's note is shorter still: then He told of what He has with Him for the righteous, and he quotes the verse. Both read it against what came just before it, as the other side of one account.",
            "bn": "ইবন কাসীর যোগসূত্রটা বলে দেন এক বাক্যে। দুনিয়ার বাগানের মালিকদের অবস্থা আল্লাহ বর্ণনা করলেন। তারা তাঁর নাফরমানি করেছিল, তাঁর হুকুমের বিরুদ্ধে গিয়েছিল, আর সেখানেই তাদের উপর শাস্তি নেমেছিল। এরপর তিনি স্পষ্ট করলেন, যে তাঁকে ভয় করে আর তাঁর আনুগত্য করে, আখিরাতের ঘরে তার জন্য আছে নিয়ামতে ভরা জান্নাত। বাগাভীর কথা আরও ছোট: এরপর মুত্তাকীদের জন্য তাঁর কাছে যা আছে, তিনি তার খবর দিলেন। তারপর তিনি আয়াতটি উদ্ধৃত করেন। দুজনেই আয়াতটিকে পড়েন ঠিক আগের অংশের পাশে রেখে, একই হিসাবের অন্য পিঠ হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Garden, Then Gardens",
          "bn": "এক বাগান, তারপর বহু বাগান"
        },
        "p": [
          {
            "en": "The story in 68:17 speaks of ashab al-jannah, the owners of the garden, in the singular. Here the word returns as jannat, gardens, in the plural. Ibn Kathir describes them with three negations: gardens that do not perish, that do not run empty, and whose pleasure does not come to an end. A reader who has just followed the story can lay those three beside it. The brothers' garden was struck in one night, its fruit was gone by morning, and whatever good it had held for them was finished.",
            "bn": "৬৮:১৭ আয়াতের কাহিনিতে আছে আসহাবুল জান্নাহ, বাগানের মালিকেরা। সেখানে বাগান একটাই, শব্দটা একবচন। এখানে শব্দটা ফিরে এসেছে বহুবচনে, জান্নাত। ইবন কাসীর এ জান্নাতের পরিচয় দেন তিনটি না-বাচক কথায়: তা ধ্বংস হয় না, খালি হয়ে যায় না, আর তার নিয়ামত কখনো শেষ হয় না। কাহিনিটা সবে পড়ে আসা পাঠক এ তিনটি কথা তার পাশে রেখে দেখতে পারেন। ভাইদের বাগানে আঘাত এসেছিল এক রাতে। সকাল হতেই ফল উধাও। আর তাদের জন্য সেখানে যত কল্যাণ ছিল, সব শেষ।"
          },
          {
            "en": "Al-Qurtubi makes the contrast with the world explicit. In the Hereafter, he says, the righteous have gardens in which there is nothing but pure enjoyment, at-tana'um al-khalis, not mixed with anything that spoils it, as the gardens of this world are mixed. He opens his note by saying that the verse's words have already been discussed earlier in his work, and so he moves straight to this point. Put in everyday terms, a garden here can be beautiful and still bring worry, labour and the fear of losing it. On his reading, the promised gardens hold nothing of that kind.",
            "bn": "দুনিয়ার সঙ্গে তুলনাটা কুরতুবী খোলাখুলি বলেন। তাঁর ভাষায়, আখিরাতে মুত্তাকীদের জন্য এমন জান্নাত, যেখানে খাঁটি সুখ ছাড়া আর কিছু নেই। সেই সুখে এমন কিছু মেশে না যা তাকে তেতো করে দেয়, যেমনটা দুনিয়ার বাগানে মেশে। নোটের শুরুতেই তিনি বলে নেন, আয়াতের শব্দগুলো নিয়ে আগেই আলোচনা হয়ে গেছে। তাই তিনি সরাসরি এ কথায় চলে আসেন। রোজকার ভাষায় বললে, এখানকার বাগান সুন্দর হয়েও সঙ্গে আনতে পারে দুশ্চিন্তা, খাটুনি আর হারানোর ভয়। তাঁর ব্যাখ্যায়, ওয়াদা করা জান্নাতে এমন কিছুই নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Shielded From What, and How",
          "bn": "কিসের থেকে, কীভাবে বাঁচা"
        },
        "p": [
          {
            "en": "Lil-muttaqin: for the righteous, more literally those who guard themselves. The commentators say what they guard against and how. At-Tabari: those who guarded against Allah's punishment by performing His obligations and avoiding acts of disobedience to Him. The Muyassar is close to him in sense: those who guarded against Allah's punishment by doing what He commanded them and leaving what He forbade them. In both, taqwa is a shield against punishment, and the shield is made of two things done in practice, a duty carried out and a wrong left alone.",
            "bn": "লিল মুত্তাকীন: মুত্তাকীদের জন্য। শব্দে শব্দে ধরলে, যারা নিজেদের বাঁচিয়ে চলে। কিসের থেকে আর কীভাবে বাঁচে, তাফসীরকারেরা তা বলে দেন। তাবারী বলেন, যারা আল্লাহর ফরজগুলো আদায় করে আর তাঁর নাফরমানি এড়িয়ে তাঁর শাস্তি থেকে নিজেদের বাঁচিয়েছে। মুয়াসসারের অর্থও কাছাকাছি: আল্লাহ যা হুকুম করেছেন তা করে আর যা নিষেধ করেছেন তা ছেড়ে যারা তাঁর শাস্তি থেকে বেঁচে থেকেছে। দুই ব্যাখ্যাতেই তাকওয়া শাস্তির সামনে এক ঢাল। আর সেই ঢাল তৈরি হয় হাতে-কলমে করা দুটি কাজে: দায়িত্ব পালন, আর অন্যায় থেকে দূরে থাকা।"
          },
          {
            "en": "As-Sa'di names a different object. He speaks of what Allah has prepared for al-muttaqina lil-kufri wal-ma'asi, those who guard themselves against disbelief and sins. Here what is avoided is not first the punishment but the things that lead to it. Ibn Kathir, in the sentence already quoted, names the One who is feared: liman ittaqahu wa ata'ahu, for whoever feared Him and obeyed Him. These are not rival readings. One looks at the consequence, one at the cause, one at the Lord Himself, and each joins the fear to obedience.",
            "bn": "সা'দী অন্য একটা দিক সামনে আনেন। তিনি বলেন সেই নিয়ামতের কথা, যা আল্লাহ তৈরি রেখেছেন তাদের জন্য, যারা কুফর আর গুনাহ থেকে নিজেদের বাঁচিয়ে চলে। এখানে প্রথমে শাস্তি এড়ানোর কথা আসেনি। এসেছে সেসব জিনিস এড়ানোর কথা, যা শাস্তির দিকে টেনে নেয়। ইবন কাসীর আগে উদ্ধৃত বাক্যে নাম নেন খোদ তাঁর, যাঁকে ভয় করা হয়: যে তাঁকে ভয় করে আর তাঁর আনুগত্য করে। এগুলো পরস্পরবিরোধী মত নয়। একজন তাকান পরিণামের দিকে, একজন কারণের দিকে, আরেকজন রবের দিকে। আর প্রত্যেকেই ভয়ের সঙ্গে আনুগত্যকে জুড়ে দেন।"
          },
          {
            "en": "That joining matters in this passage. The owners of the garden were not short of planning or effort. They swore an oath at night and set out early, and the Qur'an's account of them, treated in the articles on 68:17 to 68:33, turns on what they meant to withhold. The definitions gathered here describe the opposite habit. Taqwa, in every one of them, shows itself in conduct: what is owed is given, and what is forbidden is left, whether or not anyone is watching the gate.",
            "bn": "এই জুড়ে দেওয়াটা এ অংশে বিশেষ অর্থ বহন করে। বাগানের মালিকদের পরিকল্পনা বা চেষ্টার কোনো ঘাটতি ছিল না। রাতে তারা কসম খেয়েছিল, ভোর না হতেই বেরিয়ে পড়েছিল। আর তাদের নিয়ে কুরআনের বর্ণনা, যার আলোচনা ৬৮:১৭ থেকে ৬৮:৩৩ আয়াতের প্রবন্ধে আছে, ঘুরেছে একটা প্রশ্ন ঘিরে: তারা কী আটকে রাখতে চেয়েছিল। এখানে জড়ো করা সংজ্ঞাগুলো উল্টো অভ্যাসের ছবি আঁকে। প্রতিটিতেই তাকওয়া ধরা দেয় আচরণে। যা পাওনা তা দেওয়া হয়, যা নিষেধ তা ছেড়ে দেওয়া হয়, দরজায় কেউ পাহারা দিক বা না দিক।"
          }
        ]
      },
      {
        "h": {
          "en": "Kept Beside Their Lord",
          "bn": "রবের কাছে গচ্ছিত"
        },
        "p": [
          {
            "en": "'Inda rabbihim: with their Lord. The Muyassar places it in time: lahum 'inda rabbihim fi al-akhirah, they have, with their Lord, in the Hereafter. Ibn Kathir's sentence places it in the same abode, fi ad-dar al-akhirah. As-Sa'di places it in a nearness: the righteous have kinds of bliss and sound living fi jiwar akram al-akramin, in the neighbourhood of the Most Generous of the generous. Al-Baghawi's short note uses the same word as the verse: what He has with Him, ma 'indahu, for the righteous.",
            "bn": "ইনদা রব্বিহিম: তাদের রবের কাছে। মুয়াসসার একে বসান সময়ের মধ্যে: আখিরাতে তাদের রবের কাছে তাদের জন্য আছে। ইবন কাসীরের বাক্যও একে রাখে একই ঘরে, আখিরাতের ঘরে। সা'দী একে দেখেন নৈকট্য হিসেবে। তাঁর ভাষায়, মুত্তাকীরা নানা রকম নিয়ামত আর নিরাপদ জীবন পাবে সবচেয়ে বড় দাতার প্রতিবেশে, আকরামুল আকরামীনের সান্নিধ্যে। বাগাভীর ছোট নোটে আছে আয়াতেরই শব্দ: মুত্তাকীদের জন্য তাঁর কাছে যা আছে।"
          },
          {
            "en": "Set beside the story, the phrase changes who holds the reward. The brothers spoke of their harvest as though its fate were theirs to settle by an early start, and the garden was taken while they slept. These gardens are described as being with their Lord. Nothing in the verse puts them in the keeping of the righteous themselves, to be guarded by a plan or a lock. They are held with Him, and Ibn Kathir has already said that they do not perish. As-Sa'di's phrase adds the warmth of where they are held: near the Most Generous.",
            "bn": "কাহিনির পাশে রাখলে এ শব্দ বদলে দেয় পুরস্কার কার হাতে থাকে। ভাইয়েরা ফসলের কথা বলেছিল এমনভাবে, যেন ভোরে উঠে গেলেই তার ভাগ্য ঠিক করে ফেলা যায়। আর তারা ঘুমিয়ে থাকতেই বাগানটা চলে গেল। এ জান্নাতের পরিচয় দেওয়া হয়েছে রবের কাছে থাকা জান্নাত বলে। মুত্তাকীরা নিজেরা পাহারা দিয়ে, কৌশল বা তালা দিয়ে তা আগলে রাখবে, এমন কোনো কথা আয়াতে নেই। তা আছে তাঁর কাছে, আর ইবন কাসীর আগেই বলেছেন, তা ধ্বংস হয় না। সা'দীর কথাটা সে জায়গার উষ্ণতাও জানিয়ে দেয়: সবচেয়ে বড় দাতার কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Pleasure That Lasts, Unspoiled",
          "bn": "স্থায়ী, নির্ভেজাল নিয়ামত"
        },
        "p": [
          {
            "en": "Jannat an-na'im: gardens of pleasure, of bliss. The glosses on an-na'im fall into two groups. The first is about duration. At-Tabari explains the phrase as basatin an-na'im ad-da'im, orchards of lasting bliss. The Muyassar has gardens in which there is an-na'im al-muqim, abiding bliss. Ibn Kathir, as quoted above, says their pleasure does not come to an end. Three commentators, three wordings, and one claim between them: what is given there is not given for a season.",
            "bn": "জান্নাতুন নাঈম: নিয়ামতের জান্নাত, সুখের বাগান। নাঈম শব্দের ব্যাখ্যাগুলো দুই ভাগে পড়ে। প্রথম ভাগের কথা স্থায়িত্ব। তাবারী শব্দবন্ধটির অর্থ করেন বাসাতীনুন নাঈমিদ দাইম, চিরস্থায়ী নিয়ামতের বাগিচা। মুয়াসসারে আছে এমন জান্নাত, যেখানে আছে আন-নাঈমুল মুকীম, অটল নিয়ামত। ইবন কাসীর, আগে যেমন উদ্ধৃত হয়েছে, বলেন তার নিয়ামত কখনো শেষ হয় না। তিনজন তাফসীরকার, তিন রকম শব্দ, কিন্তু দাবি একটাই: সেখানে যা দেওয়া হয়, তা কোনো এক মৌসুমের জন্য দেওয়া হয় না।"
          },
          {
            "en": "The second group is about quality. Al-Qurtubi, as seen, calls it pure enjoyment with nothing mixed in to spoil it. As-Sa'di speaks of anwa' an-na'im wal-'aysh as-salim, kinds of bliss and a sound life, a life that is whole and free of harm. Neither of them contradicts the first group; they simply describe another side. Taken together, the commentators give the word two edges. The bliss neither ends nor sours, and each of those is exactly what the lost garden could not promise its owners.",
            "bn": "দ্বিতীয় ভাগের কথা গুণ। কুরতুবী, আগেই দেখা গেছে, একে বলেন খাঁটি সুখ, যাতে নষ্ট করার মতো কিছু মেশে না। সা'দী বলেন নানা রকম নিয়ামত আর আল-আইশুস সালীমের কথা, নিরাপদ জীবন, যে জীবন অটুট আর ক্ষতি থেকে মুক্ত। তাঁদের কেউই প্রথম ভাগের বিরোধিতা করেন না। তাঁরা শুধু আরেকটা দিক দেখান। সব মিলিয়ে তাফসীরকারেরা শব্দটিকে দুই দিক থেকে ধরেন। এ নিয়ামত শেষও হয় না, বিস্বাদও হয় না। আর হারানো বাগান তার মালিকদের ঠিক এ দুটির কোনোটারই নিশ্চয়তা দিতে পারেনি।"
          },
          {
            "en": "At-Tabari's choice of word repays a second look. He glosses jannat with basatin, orchards or gardens of trees, the same kind of place the brothers set out to harvest at dawn. The comparison the verse draws is therefore close. It does not set a garden against something of a wholly different kind. It sets a garden that could be stripped overnight against gardens of the same name that last, and lets the listener weigh one against the other.",
            "bn": "তাবারীর শব্দ বাছাই আরেকবার দেখার মতো। তিনি জান্নাতের অর্থ করেন বাসাতীন দিয়ে, অর্থাৎ ফলের বাগান, গাছপালার বাগিচা। ঠিক এমন জায়গাতেই ভাইয়েরা ভোরবেলা ফসল কাটতে বেরিয়েছিল। তাই আয়াতের তুলনাটা খুব কাছাকাছি। বাগানের বিপরীতে সম্পূর্ণ ভিন্ন কোনো জিনিস দাঁড় করানো হয়নি। এক রাতেই উজাড় হয়ে যেতে পারে এমন এক বাগানের পাশে রাখা হয়েছে একই নামের এমন বাগান, যা টিকে থাকে। তারপর ওজন করার ভার ছেড়ে দেওয়া হয়েছে শ্রোতার উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "A Ranking Carried Over",
          "bn": "দুনিয়ার ক্রম আখিরাতে টেনে নেওয়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives the setting in which the promise was heard. The leading men of Quraysh, he says, saw how large their share of this world was and how small the Muslims' share. When they heard talk of the Hereafter and of what Allah had promised the believers, they said: if it is true that we will be raised, as Muhammad ﷺ and those with him claim, our state and theirs will be just as it is in this world; and if not that, they will not rise above us or be preferred over us, and the most they can hope for is to equal us.",
            "bn": "প্রতিশ্রুতিটা কোন পরিবেশে শোনা গিয়েছিল, কুরতুবী তা জানান। কুরাইশের নেতারা দেখত, দুনিয়ায় তাদের ভাগ কত বড়, আর মুসলিমদের ভাগ কত ছোট। আখিরাতের কথা আর মুমিনদের প্রতি আল্লাহর ওয়াদার কথা কানে এলে তারা বলত: মুহাম্মাদ ﷺ আর তাঁর সঙ্গীরা যেমন দাবি করে, সত্যিই যদি আমাদের আবার ওঠানো হয়, তবে আমাদের আর তাদের অবস্থা হবে দুনিয়ার মতোই। তা না হলেও তারা আমাদের ছাড়িয়ে যাবে না, আমাদের উপর মর্যাদাও পাবে না। বড়জোর আমাদের সমান হতে পারবে।"
          },
          {
            "en": "Ma'arif al-Qur'an describes the same claim: they took resurrection for a fiction, and held that even if it came they would receive the same blessings and wealth as here. Ma'arif adds that several verses respond to it, beginning with the question of 68:35, and those questions run on to 68:39. This verse only states the promise that the claim had assumed away. It answers a claim made in the passage; it is not a list sorting who today is righteous. It licenses nothing against any living person or community, and a reader holds it first as a hope for himself.",
            "bn": "মাআরিফুল কুরআনও একই দাবির কথা বলে। তারা পুনরুত্থানকে মনে করত বানানো গল্প। আর ভাবত, যদি তা ঘটেও, তবু এখানকার মতোই নিয়ামত আর সম্পদ তারা সেখানেও পাবে। মাআরিফ আরও বলে, এ দাবির জবাব দিয়েছে কয়েকটি আয়াত, শুরু ৬৮:৩৫ আয়াতের প্রশ্ন দিয়ে। সে প্রশ্নগুলো চলেছে ৬৮:৩৯ পর্যন্ত। এ আয়াত শুধু সেই ওয়াদাটা জানিয়ে দেয়, যা দাবিটা ধরে নিয়েছিল নেই বলে। আয়াতটি এ অংশে ওঠা একটা দাবির জবাব দেয়। আজ কে মুত্তাকী আর কে নয়, তা বাছাই করার তালিকা এটি নয়। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। পাঠক একে প্রথমে ধরে রাখেন নিজের জন্য এক আশা হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Commentaries Agree",
          "bn": "তাফসীরকারদের এক সুর"
        },
        "p": [
          {
            "en": "On this verse the commentaries consulted do not divide. Each gloss adds a facet, the object of taqwa, the place of the gardens, the duration or purity of their bliss, and none of them takes issue with another. None of them attaches a hadith to the verse, so this article cites none. Al-Qurtubi's account of the Quraysh is given as the setting in which such promises were heard; he does not label it an occasion of revelation for this verse, and none was found in the sources fetched, so none is claimed here.",
            "bn": "এ আয়াতে দেখা তাফসীরগুলোর মধ্যে কোনো মতভেদ নেই। প্রতিটি ব্যাখ্যা একটা করে দিক যোগ করে: তাকওয়া কিসের থেকে, জান্নাত কোথায়, তার নিয়ামত কতদিনের আর কতটা খাঁটি। কেউ কারও সঙ্গে দ্বিমত করেন না। কোনো তাফসীরই এ আয়াতের সঙ্গে কোনো হাদীস জুড়ে দেয়নি, তাই এ প্রবন্ধেও কোনো হাদীস নেই। কুরাইশ নেতাদের যে কথা কুরতুবী আনেন, তা এমন প্রতিশ্রুতি শোনার পরিবেশের বর্ণনা। তিনি একে এ আয়াতের শানে নুযূল বলেননি। সংগৃহীত উৎসগুলোতে শানে নুযূল পাওয়াও যায়নি, তাই এখানে তা দাবি করা হচ্ছে না।"
          },
          {
            "en": "Ma'arif al-Qur'an groups this verse with 68:33 and reads the two as a hinge. After the account of the garden, it says, the verse before sets down a general rule about punishment, and the verses that follow describe the reward of the righteous and then refute a false claim of the pagans of Makkah. Its longer argument for why a day of account must come is built on the questions of 68:35 onwards, and the articles on that stretch of the surah are the place for it. Here the verse's own work is the promise.",
            "bn": "মাআরিফুল কুরআন এ আয়াতকে ৬৮:৩৩-এর সঙ্গে এক দলে রাখে এবং দুটিকে পড়ে একটা সংযোগস্থল হিসেবে। তার বক্তব্য, বাগানের কাহিনির পর আগের আয়াত শাস্তি নিয়ে একটা সাধারণ নিয়ম বেঁধে দেয়। পরের আয়াতগুলো প্রথমে মুত্তাকীদের পুরস্কারের কথা বলে, তারপর মক্কার মুশরিকদের এক মিথ্যা দাবি খণ্ডন করে। হিসাবের দিন কেন আসতেই হবে, সে বিষয়ে তার দীর্ঘ যুক্তি দাঁড়িয়ে আছে ৬৮:৩৫ থেকে শুরু হওয়া প্রশ্নগুলোর উপর। সূরার সে অংশের প্রবন্ধগুলোই তার জায়গা। এখানে আয়াতের নিজের কাজ হলো প্রতিশ্রুতিটা জানানো।"
          }
        ]
      },
      {
        "h": {
          "en": "What I Am Sending Ahead",
          "bn": "আমি কী আগে পাঠাচ্ছি"
        },
        "p": [
          {
            "en": "The verse is easy to hear as a description of other people's reward. It reads better as a question about my own garden. Most of us are tending something: a business, a career, a household, a reputation. Like the brothers' orchard, it can be lost in a night, and even while it stands it is never wholly free of worry. The verse does not tell me to neglect it. It sets beside it gardens that are with my Lord, that last and are not spoiled, and asks which of the two I am really working for.",
            "bn": "আয়াতটিকে সহজেই অন্যদের পুরস্কারের বর্ণনা বলে শোনা যায়। কিন্তু একে নিজের বাগান নিয়ে প্রশ্ন হিসেবে পড়লেই বেশি কাজে আসে। আমরা প্রায় সবাই কিছু না কিছুর যত্ন নিচ্ছি: ব্যবসা, চাকরি, সংসার, সুনাম। ভাইদের বাগানের মতো তা এক রাতেই হাতছাড়া হতে পারে। আর টিকে থাকলেও দুশ্চিন্তা থেকে পুরো মুক্ত থাকে না। আয়াত আমাকে এগুলো অবহেলা করতে বলে না। সে এর পাশে রাখে রবের কাছে থাকা জান্নাত, যা টিকে থাকে, যাতে কিছু মেশে না। তারপর জিজ্ঞেস করে, এ দুটির কোনটার জন্য আমি আসলে খাটছি।"
          },
          {
            "en": "The definitions of taqwa give the answer a practical shape. At-Tabari and the Muyassar speak of obligations performed and prohibitions left; as-Sa'di of disbelief and sins avoided. That is a short list to test a week against. Which duty did I delay, and which forbidden thing did I keep within reach? The garden owners lost their harvest by planning to keep back what was owed. The verse that follows their story promises gardens that never run out to those who carry out what Allah has made binding and leave what He has forbidden.",
            "bn": "তাকওয়ার সংজ্ঞাগুলো জবাবটাকে হাতে-কলমে ধরার মতো করে দেয়। তাবারী আর মুয়াসসার বলেন ফরজ আদায় আর নিষেধ ছেড়ে দেওয়ার কথা। সা'দী বলেন কুফর আর গুনাহ থেকে বেঁচে থাকার কথা। পুরো একটা সপ্তাহ মেপে দেখার জন্য তালিকাটা ছোটই। কোন দায়িত্ব আমি পিছিয়ে দিয়েছি? কোন নিষিদ্ধ জিনিস হাতের নাগালে রেখে দিয়েছি? বাগানের মালিকেরা ফসল হারিয়েছিল পাওনা আটকে রাখার পরিকল্পনা করে। তাদের কাহিনির পরের আয়াতটিই কখনো না ফুরানো জান্নাতের ওয়াদা দেয় তাদের, যারা আল্লাহর ফরজ পালন করে আর তাঁর নিষেধ ছেড়ে দেয়।"
          }
        ]
      }
    ]
  },
  "68:36-37": {
    "sections": [
      {
        "h": {
          "en": "Nine Words, Two Questions",
          "bn": "নয় শব্দে দুটি প্রশ্ন"
        },
        "p": [
          {
            "en": "Ma lakum kayfa tahkumun. Am lakum kitabun fihi tadrusun. What is the matter with you? How do you judge? Or do you have a book in which you study? Four Arabic words, then five, and both verses are questions. They come straight after a promise and a question. In 68:34 the surah states that the righteous have, with their Lord, the Gardens of Pleasure; in 68:35 it asks whether the Muslims will be treated like the criminals. These two verses press that question further, and put it to the listeners directly.",
            "bn": "মা লাকুম কাইফা তাহকুমূন। আম লাকুম কিতাবুন ফীহি তাদরুসূন। তোমাদের কী হয়েছে? কেমন বিচার করছ? নাকি তোমাদের কাছে এমন কোনো কিতাব আছে, যা তোমরা পড়ে থাক? আরবিতে প্রথম আয়াতে চারটি শব্দ, দ্বিতীয়টিতে পাঁচ, আর দুটিই প্রশ্ন। এদের ঠিক আগে আছে একটি প্রতিশ্রুতি আর একটি প্রশ্ন। ৬৮:৩৪ আয়াতে সূরা জানায়, মুত্তাকীদের জন্য তাদের রবের কাছে আছে নিয়ামতে ভরা জান্নাত। ৬৮:৩৫ আয়াতে প্রশ্ন আসে: মুসলিমদের কি অপরাধীদের মতো গণ্য করা হবে? এই দুই আয়াত সেই প্রশ্নকে আরও এগিয়ে নেয়, আর এবার তা সরাসরি শ্রোতাদের সামনে রাখে।"
          },
          {
            "en": "The Muyassar explains 68:35 and 68:36 together, and its paraphrase shows how they join. Shall We make al-khadi'in lillah bit-ta'ah, those who humble themselves to Allah in obedience, like the disbelievers? Then: what is wrong with you, how did you pass this unjust judgement, making them equal in reward? The first verse asks whether Allah would do such a thing; the second asks the listeners how they came to decide that He would. The run of questions goes on after these two, and its later links are treated in the articles on 68:39 and 68:41.",
            "bn": "মুয়াসসার ৬৮:৩৫ ও ৬৮:৩৬ আয়াতের ব্যাখ্যা দেয় একসঙ্গে, আর তার ভাষ্য থেকেই বোঝা যায় দুটি কীভাবে জোড়া লেগেছে। যারা আনুগত্যের মাধ্যমে আল্লাহর সামনে বিনত হয়, তাদের কি আমি কাফিরদের মতো করে দেব? তারপর: তোমাদের কী হলো, এমন অন্যায় রায় তোমরা কীভাবে দিলে, সওয়াবে দুই দলকে সমান করে দিলে? প্রথম আয়াত জানতে চায়, আল্লাহ কি এমন করবেন। দ্বিতীয়টি শ্রোতাদের জিজ্ঞেস করে, তিনি এমন করবেন বলে তারা সিদ্ধান্তে পৌঁছাল কীভাবে। এ দুটির পরও প্রশ্নের ধারা চলতে থাকে। তার পরের কড়িগুলো নিয়ে আলোচনা আছে ৬৮:৩৯ ও ৬৮:৪১ আয়াতের প্রবন্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verdict Already Passed",
          "bn": "যে রায় আগেই দেওয়া হয়ে গেছে"
        },
        "p": [
          {
            "en": "Ma lakum, literally what is with you, is a question that expects no answer. Kayfa tahkumun follows: how do you judge? The verb comes from the root h-k-m, the root of hukm, a ruling or verdict, and al-Qurtubi, as-Sa'di and the Muyassar all use the word hukm in their glosses. None of the commentators reads the verse as a request for information. Each treats what is being asked about as a judgement the listeners have already made, and made wrongly. Where they differ is in what they say was wrong with it.",
            "bn": "মা লাকুম, আক্ষরিক অর্থে তোমাদের সঙ্গে কী আছে। এ এমন প্রশ্ন, যার কোনো উত্তর আশা করা হয় না। তারপর কাইফা তাহকুমূন: কেমন বিচার করছ? ক্রিয়াটি এসেছে হা-কাফ-মীম ধাতু থেকে, যা থেকে এসেছে হুকুম, মানে রায় বা ফয়সালা। কুরতুবী, সা'দী আর মুয়াসসার তিনজনই নিজেদের ব্যাখ্যায় হুকুম শব্দটি ব্যবহার করেন। তাফসীরকারদের কেউই আয়াতটিকে কিছু জানতে চাওয়ার প্রশ্ন হিসেবে পড়েন না। প্রত্যেকের কাছে প্রশ্নের বিষয়টা এমন এক রায়, যা শ্রোতারা আগেই দিয়ে ফেলেছে, আর রায়টা ভুল। তাঁদের পার্থক্য শুধু এখানে: রায়ের ভুলটা ঠিক কোথায়।"
          },
          {
            "en": "Ibn Kathir's gloss is the shortest: kayfa tazunnuna dhalik, how do you suppose that? He places the fault in what they supposed. The Muyassar changes the tense. Where the verse has the present, tahkumun, its paraphrase has the past, kayfa hakamtum hadha al-hukm al-ja'ir, how did you pass this unjust judgement, as though the verdict were already on record. The same verb returns at the close of 68:39, where the listeners are asked whether they hold oaths from Allah that they will have whatever they judge.",
            "bn": "ইবন কাসীরের ব্যাখ্যা সবচেয়ে ছোট: কাইফা তাযুন্নূনা যালিক, এমন ধারণা তোমরা কীভাবে কর? ভুলটা তিনি রাখেন তাদের ধারণার মধ্যে। মুয়াসসার কালটাই বদলে দেয়। আয়াতে আছে বর্তমান কালের তাহকুমূন, অথচ তার ভাষ্যে অতীত কাল: কাইফা হাকামতুম হাযাল হুকমাল জাইর, এমন অন্যায় রায় তোমরা কীভাবে দিলে? যেন রায়টা আগেই লেখা হয়ে গেছে। একই ক্রিয়া আবার ফিরে আসে ৬৮:৩৯ আয়াতের শেষে। সেখানে শ্রোতাদের জিজ্ঞেস করা হয়, আল্লাহর কাছ থেকে তাদের কাছে কি এমন শপথ আছে যে, তারা যা রায় দেবে তা-ই পাবে?"
          }
        ]
      },
      {
        "h": {
          "en": "Equal in His Honour?",
          "bn": "তাঁর সম্মানে কি দুজন সমান?"
        },
        "p": [
          {
            "en": "At-Tabari's paraphrase names the two parties and the thing in which they would be made equal. A-taj'aluna al-muti' lillah min 'abidihi wal-'asi lahu minhum fi karamatihi sawa'an: do you make the one of His servants who obeys Allah and the one of them who disobeys Him equal in His honour? Both are called His servants. The question is not whether they belong to Him but whether they will be treated alike, and karama, honour, is at-Tabari's word for what is at stake.",
            "bn": "তাবারীর ভাষ্যে দুই পক্ষের নাম আছে, আর আছে সেই জিনিসের নাম যাতে তাদের সমান করে দেওয়া হচ্ছে। আতাজআলূনাল মুতীআ লিল্লাহি মিন ইবাদিহি ওয়াল আসিয়া লাহু মিনহুম ফী কারামাতিহি সাওয়াআ: তাঁর বান্দাদের মধ্যে যে আল্লাহর আনুগত্য করে, আর যে তাঁর নাফরমানি করে, তোমরা কি তাঁর সম্মানে দুজনকে সমান করে দিচ্ছ? দুজনকেই বলা হয়েছে তাঁর বান্দা। প্রশ্নটা তাই এ নিয়ে নয় যে তারা তাঁর কি না। প্রশ্ন হলো, দুজনের সঙ্গে কি একই আচরণ হবে। আর যা নিয়ে কথা, তার জন্য তাবারীর শব্দ কারামা, অর্থাৎ সম্মান।"
          },
          {
            "en": "He then gives the meaning as Allah's own address, opening with yaqulu jalla thana'uhu, He says, exalted be His praise: la tusawwu baynahuma, do not make the two equal, for they are not equal with Allah. Bal al-muti' lahu al-karama ad-da'ima, wal-'asi lahu al-hawan al-baqi: rather, the one who obeys Him has lasting honour, and the one who disobeys Him has abiding disgrace. The two outcomes are set as exact opposites, honour against disgrace, and both are given the same permanence.",
            "bn": "এরপর তিনি অর্থটি তুলে ধরেন আল্লাহর নিজের সম্বোধন হিসেবে। শুরু করেন ইয়াকূলু জাল্লা সানাউহু দিয়ে, অর্থাৎ মহিমান্বিত প্রশংসার অধিকারী তিনি বলছেন: লা তুসাওয়ূ বাইনাহুমা, দুজনকে সমান কোরো না, কারণ আল্লাহর কাছে তারা সমান নয়। বরং যে তাঁর আনুগত্য করে, তার জন্য স্থায়ী সম্মান, আল কারামাতুদ দাইমা। আর যে তাঁর নাফরমানি করে, তার জন্য চিরস্থায়ী লাঞ্ছনা, আল হাওয়ানুল বাকী। দুই পরিণতি একেবারে বিপরীত, সম্মানের সামনে লাঞ্ছনা। অথচ দুটিকেই দেওয়া হয়েছে একই রকম স্থায়িত্ব।"
          },
          {
            "en": "The Muyassar names the two parties in other terms. For al-muslimin in 68:35 it writes those who humble themselves to Allah in obedience, and for al-mujrimin it writes al-kafirin, the disbelievers. At-Tabari writes the obedient and the disobedient. The two pairs describe one division from different sides: the Muyassar by where a person stands in faith, at-Tabari by what a person does. Neither sets his wording against the other's, and nothing in the sources consulted treats the two as rival readings of the verse.",
            "bn": "মুয়াসসার দুই পক্ষকে চেনায় অন্য শব্দে। ৬৮:৩৫ আয়াতের আল মুসলিমীনের জায়গায় সে লেখে: যারা আনুগত্যের মাধ্যমে আল্লাহর সামনে বিনত হয়। আর আল মুজরিমীনের জায়গায় লেখে আল কাফিরীন, অর্থাৎ কাফিররা। তাবারী লেখেন অনুগত আর নাফরমান। একই ভাগাভাগিকে দুই জোড়া শব্দ দেখায় দুই দিক থেকে। মুয়াসসার দেখায় ঈমানের দিক থেকে মানুষটি কোথায় দাঁড়িয়ে, তাবারী দেখান সে কী করে। কেউ কারও শব্দের বিরোধিতা করেননি। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ দুটিকে আয়াতের পরস্পরবিরোধী ব্যাখ্যা হিসেবে দেখে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Crooked Ruling, a Corrupt View",
          "bn": "বাঁকা রায়, নষ্ট মত"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives the judgement a name: hadha al-hukm al-a'waj, this crooked judgement. Then he says what made it crooked. Ka-anna amr al-jaza' mufawwadun ilaykum: as if the matter of recompense had been handed over to you, so that you could rule in it as you wished, that you have of good what the Muslims have. The fault he points to lies not only in what the verdict says but in the seat from which it was given. Recompense was never theirs to assign.",
            "bn": "কুরতুবী রায়টার একটা নাম দেন: হাযাল হুকমুল আওয়াজ, এই বাঁকা রায়। তারপর বলেন, বাঁকা হলো কেন। কাআন্না আমরাল জাযাই মুফাওয়াদুন ইলাইকুম: যেন প্রতিদানের বিষয়টা তোমাদের হাতে ছেড়ে দেওয়া হয়েছে, আর তোমরা ইচ্ছেমতো তাতে রায় দিতে পার যে, মুসলিমদের ভাগে যে কল্যাণ আছে, তোমাদের ভাগেও তা-ই আছে। তাঁর চোখে ভুলটা শুধু রায়ের কথায় নয়, যে আসনে বসে রায়টা দেওয়া হলো সেখানেও। প্রতিদান বণ্টনের ভার কখনো তাদের হাতে ছিল না।"
          },
          {
            "en": "As-Sa'di frames the point as a general rule. Man zanna annahu yusawwihim fi ath-thawab: whoever thinks that He makes them equal in reward has judged badly, asa'a al-hukm. His judgement, as-Sa'di goes on, is hukmun batil, a false judgement, and his view ra'yun fasid, a corrupt one. The wording names no time, place or people; it is said of anyone who holds the thought. And it uses the same verb as Ibn Kathir, zanna, to think or suppose, so both men locate the error in a supposition.",
            "bn": "সা'দী কথাটাকে সাধারণ নিয়মের রূপ দেন। মান যান্না আন্নাহু ইউসাওয়ীহিম ফিস সাওয়াব: যে ভাবে, তিনি সওয়াবে তাদের সমান করে দেবেন, সে মন্দ রায় দিল, আসাআল হুকম। সা'দী আরও বলেন, তার রায় হুকমুন বাতিল, অর্থাৎ ভ্রান্ত রায়, আর তার মত রায়ুন ফাসিদ, নষ্ট মত। এ কথায় কোনো কাল, জায়গা বা জনগোষ্ঠীর নাম নেই। যে-ই এমন ভাবনা মনে রাখে, কথাটা তার সম্পর্কেই। ক্রিয়াটিও সেই একই, যা ইবন কাসীর ব্যবহার করেছেন: যান্না, অর্থাৎ ধারণা করা। দুজনই তাই ভুলটা খুঁজে পান একটা ধারণার মধ্যে।"
          },
          {
            "en": "Set side by side, the glosses on 68:36 do not disagree. They look at one wrong verdict from several angles. At-Tabari names what it would deny, the honour owed to obedience. Ibn Kathir names the kind of thought it is, a supposition. The Muyassar calls it unjust and places its harm in reward. Al-Qurtubi calls it crooked and places its error in presumption. As-Sa'di calls it false and its holder's view corrupt. Together they describe one mistake: deciding, without warrant, that obedience makes no difference.",
            "bn": "৬৮:৩৬ আয়াতের ব্যাখ্যাগুলো পাশাপাশি রাখলে কোনো মতবিরোধ চোখে পড়ে না। একটি ভুল রায়কে তাঁরা দেখেন কয়েকটি দিক থেকে। তাবারী দেখান রায়টা কী অস্বীকার করে: আনুগত্যের প্রাপ্য সম্মান। ইবন কাসীর দেখান এটা কোন জাতের ভাবনা: নিছক ধারণা। মুয়াসসার একে বলে অন্যায়, আর তার ক্ষতি দেখায় সওয়াবের হিসাবে। কুরতুবী একে বলেন বাঁকা, আর ভুলটা দেখান অনধিকার স্পর্ধায়। সা'দী বলেন রায়টা ভ্রান্ত, আর যার রায় তার মত নষ্ট। সব মিলিয়ে তাঁরা একটিই ভুলের বর্ণনা দেন: কোনো দলিল ছাড়াই ধরে নেওয়া যে আনুগত্যে কিছু আসে যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Studied, Memorised, Handed Down",
          "bn": "পড়া, মুখস্থ, হাতে হাতে পৌঁছানো"
        },
        "p": [
          {
            "en": "The second question moves from how they judged to the authority for it. Am lakum kitabun: or do you have a book? Al-Baghawi supplies the missing words, nazala min 'ind Allah, sent down from Allah, so the book in question is revealed scripture. Fihi, in it, he glosses as fi hadha al-kitab, in this book, and tadrusun as taqra'un, you read. On his reading the verse asks, in a few words, whether there is a revealed text these people read that tells them so.",
            "bn": "দ্বিতীয় প্রশ্ন রায়ের ধরন থেকে সরে যায় রায়ের দলিলের দিকে। আম লাকুম কিতাবুন: নাকি তোমাদের কাছে কোনো কিতাব আছে? বাগাভী এখানে না-বলা কথাটুকু জুড়ে দেন: নাযালা মিন ইনদিল্লাহ, যা আল্লাহর কাছ থেকে নাযিল হয়েছে। অর্থাৎ এখানে যে কিতাবের কথা, তা আসমানি কিতাব। ফীহি, তাতে, এর ব্যাখ্যায় তিনি বলেন ফী হাযাল কিতাব, এই কিতাবে। আর তাদরুসূন মানে তাকরাঊন, তোমরা পড়। তাঁর পাঠে আয়াতের প্রশ্ন অল্প কথায় এই: এমন কোনো নাযিল হওয়া কিতাব কি আছে, যা পড়ে এরা এ কথা জেনেছে?"
          },
          {
            "en": "Ibn Kathir, quoting 68:37 and 68:38 together, describes the book such a claim would need. Is there then in your hands a book sent down from heaven, tadrusunahu wa tahfazunahu wa tatadawalunahu, which you study, memorise and pass among yourselves, the later generations taking it from the earlier, containing a firm ruling, as you claim? Each item raises the bar: a text in the hand, kept by study and memory, carried down the generations, and plain enough to settle the matter. His closing words, kama tadda'unahu, as you claim, keep the claim theirs.",
            "bn": "ইবন কাসীর ৬৮:৩৭ ও ৬৮:৩৮ আয়াত একসঙ্গে উদ্ধৃত করে বলেন, এমন দাবির জন্য কেমন কিতাব লাগবে। তোমাদের হাতে কি আসমান থেকে নাযিল হওয়া এমন কোনো কিতাব আছে, তাদরুসূনাহু ওয়া তাহফাযূনাহু ওয়া তাতাদাওয়ালূনাহু, যা তোমরা পড়, মুখস্থ রাখ, আর নিজেদের মধ্যে হাতবদল কর, পরের প্রজন্ম আগের প্রজন্মের কাছ থেকে নেয়? যাতে আছে পাকা কোনো ফয়সালা, যেমনটা তোমরা দাবি কর? প্রতিটি শর্তে মাপকাঠি আরও উঁচু হয়। হাতে থাকা লেখা, পড়া আর মুখস্থের মাধ্যমে রক্ষা করা, প্রজন্ম থেকে প্রজন্মে পৌঁছানো, আর বিষয়টা মীমাংসা করার মতো স্পষ্ট। শেষের কথাটি, কামা তাদ্দাঊনাহু, যেমনটা তোমরা দাবি কর, দাবিটাকে তাদের ঘাড়েই রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Page Where Both Look Alike",
          "bn": "যে পাতায় দুজনই এক"
        },
        "p": [
          {
            "en": "At-Tabari names those addressed: yaqulu ta'ala dhikruhu lil-mushrikina bihi min Quraysh, He says to those of Quraysh who associate partners with Him. His paraphrase ties the book to the verdict of 68:36. Do you, O people, in making the Muslims and the criminals equal in Allah's honour, have a book sent down from Allah, brought to you by one of His messengers, saying that you shall have whatever you choose, so that you study in it what you say? On his reading such a book would also need a messenger to bring it.",
            "bn": "কাদের সম্বোধন করা হচ্ছে, তাবারী তা জানিয়ে দেন: ইয়াকূলু তাআলা যিকরুহু লিল মুশরিকীনা বিহী মিন কুরাইশ, কুরাইশের যারা তাঁর সঙ্গে শিরক করে, তিনি তাদের বলছেন। তাঁর ভাষ্য কিতাবের প্রশ্নকে বেঁধে দেয় ৬৮:৩৬ আয়াতের রায়ের সঙ্গে। হে লোকেরা, আল্লাহর সম্মানে মুসলিম আর অপরাধীদের যে তোমরা সমান করে দিচ্ছ, তার পক্ষে কি তোমাদের কাছে আল্লাহর কাছ থেকে নাযিল হওয়া কোনো কিতাব আছে, যা তাঁর কোনো রাসূল তোমাদের কাছে নিয়ে এসেছেন? যাতে লেখা আছে, তোমরা যা বেছে নেবে তা-ই পাবে, আর তোমরা যা বলছ তা তাতে পড়ে নাও? তাঁর পাঠে এমন কিতাবের জন্য একজন রাসূলও লাগত, যিনি তা নিয়ে আসবেন।"
          },
          {
            "en": "At-Tabari adds that the people of interpretation said the same, and cites one of them. Ibn Zayd, in a report that reached him through Yunus from Ibn Wahb, explained the verse: fihi alladhi taquluna taqra'unahu, in it is what you say, you read it, which is what tadrusunahu means. Ibn Zayd then recited 35:40, am ataynahum kitaban fa-hum 'ala bayyinatin minhu, or have We given them a book so that they stand on evidence from it, to the end of that verse. At-Tabari records the recitation without further comment.",
            "bn": "তাবারী জানান, তাফসীরবিদরাও একই কথা বলেছেন, আর তাঁদের একজনের কথা উদ্ধৃত করেন। ইউনুস ও ইবন ওয়াহবের সূত্রে তাঁর কাছে পৌঁছানো বর্ণনায় ইবন যায়দ আয়াতটির ব্যাখ্যা দেন: ফীহিল্লাযী তাকূলূনা তাকরাঊনাহু, তোমরা যা বলছ তা তাতে আছে, তোমরা তা পড়। তাদরুসূনাহু মানে এটাই। এরপর ইবন যায়দ ৩৫:৪০ আয়াত পড়েন: আম আতাইনাহুম কিতাবান ফাহুম আলা বাইয়্যিনাতিম মিনহু, নাকি আমি তাদের এমন কোনো কিতাব দিয়েছি, যার স্পষ্ট প্রমাণের উপর তারা দাঁড়িয়ে আছে? তিনি আয়াতটি শেষ পর্যন্ত পড়েন। তাবারী এই তিলাওয়াতের কথা উল্লেখ করেন, তবে এর উপর আর কোনো মন্তব্য করেন না।"
          },
          {
            "en": "Al-Qurtubi and the Muyassar say what that book would have to contain. Al-Qurtubi's gloss is a single line: do you have a book tajiduna fihi al-muti' kal-'asi, in which you find the obedient like the disobedient? The Muyassar has the same words, calls the book one sent down from heaven, and adds fa-antum tadrusuna fihi ma taqulun, so that you study in it what you say, a phrase at-Tabari also uses. In both glosses the book would have to state exactly what 68:35 denies.",
            "bn": "সে কিতাবে কী লেখা থাকতে হতো, তা বলেন কুরতুবী আর মুয়াসসার। কুরতুবীর ব্যাখ্যা এক লাইনের: তোমাদের কাছে কি এমন কিতাব আছে, তাজিদূনা ফীহিল মুতীআ কাল আসী, যাতে তোমরা অনুগতকে নাফরমানের মতো দেখতে পাও? মুয়াসসারেও একই শব্দ। সে কিতাবটিকে বলে আসমান থেকে নাযিল হওয়া কিতাব, আর যোগ করে: ফাআনতুম তাদরুসূনা ফীহি মা তাকূলূন, ফলে তোমরা যা বলছ তা তাতে পড়ে নাও। তাবারীও ঠিক এই কথাটি ব্যবহার করেছেন। দুই ব্যাখ্যাতেই সে কিতাবকে বলতে হতো ঠিক সেই কথা, যা ৬৮:৩৫ আয়াত অস্বীকার করে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Backing to Lean On",
          "bn": "দাবির নিচে কোনো ভিত নেই"
        },
        "p": [
          {
            "en": "As-Sa'di states the conclusion the question is built to reach. Al-mujrimun idha idda'aw dhalik fa-laysa lahum mustanad: the criminals, if they claim that, have no support, no book in which they study and recite that they are of the people of Paradise and that they shall have what they sought and chose. Mustanad is something to lean on, a backing. The question about a book asks for that backing, and as-Sa'di gives the answer the question implies: there is none.",
            "bn": "প্রশ্নটা যে সিদ্ধান্তে পৌঁছানোর জন্য গড়া, সা'দী সেটাই বলে দেন। আল মুজরিমূনা ইযাদ্দাআও যালিকা ফালাইসা লাহুম মুসতানাদ: অপরাধীরা যদি এমন দাবি করে, তাদের কোনো ভিত্তি নেই। এমন কোনো কিতাব নেই, যা পড়ে আর তিলাওয়াত করে তারা জানবে যে তারা জান্নাতবাসী, আর তারা যা চেয়েছে ও বেছে নিয়েছে তা-ই পাবে। মুসতানাদ মানে যার উপর ভর দেওয়া যায়, পেছনের খুঁটি। কিতাবের প্রশ্ন আসলে সেই খুঁটিই চায়। আর প্রশ্নের ভেতরে যে উত্তর লুকিয়ে আছে, সা'দী তা খুলে বলেন: কোনো খুঁটি নেই।"
          },
          {
            "en": "Several of these glosses already reach into the next verse, which completes the sentence: that indeed for you is whatever you choose (68:38). At-Tabari's 'whatever you choose' and as-Sa'di's 'what they sought and chose' both draw on it, and the Muyassar, explaining the two verses together, ends with a flat reply: laysa lakum dhalik, that is not yours. None of the commentaries consulted attaches a hadith or an occasion of revelation to 68:36 or 68:37, so this article cites neither.",
            "bn": "এসব ব্যাখ্যার কয়েকটি এর মধ্যেই পরের আয়াতে ঢুকে পড়েছে, যেখানে বাক্যটা পূর্ণ হয়: নিশ্চয়ই তোমাদের জন্য তাতে আছে যা তোমরা পছন্দ কর (৬৮:৩৮)। তাবারীর কথা, যা বেছে নেবে তা-ই পাবে, আর সা'দীর কথা, যা চেয়েছে ও বেছে নিয়েছে, দুটিই সেখান থেকে নেওয়া। মুয়াসসার দুই আয়াত একসঙ্গে ব্যাখ্যা করে শেষ করে এক সোজা জবাবে: লাইসা লাকুম যালিক, ওটা তোমাদের নয়। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই ৬৮:৩৬ বা ৬৮:৩৭ আয়াতের সঙ্গে কোনো হাদীস বা শানে নুযূল জুড়ে দেয় না। তাই এ প্রবন্ধে এর কোনোটিই নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Checking Hope Against the Book",
          "bn": "কিতাবের মাপে নিজের আশা"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verses question a claim made by those the passage addresses, whom at-Tabari names as the idolaters of Quraysh and 68:35 calls al-mujrimin, the criminals. They describe what the text describes, and they license nothing against any living person or community. They give no reader the right to sort people into the obedient and the criminals, or to announce anyone's end. That would repeat the very fault al-Qurtubi names: ruling as if the matter of recompense had been handed over to oneself.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত দুটি প্রশ্ন তোলে সেই দাবির উপর, যা করেছিল এই অংশে সম্বোধিত লোকেরা। তাবারী তাদের পরিচয় দেন কুরাইশের মুশরিক হিসেবে, আর ৬৮:৩৫ আয়াত তাদের বলে আল মুজরিমীন, অপরাধী। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। আজকের কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এটি কোনো অনুমতি দেয় না। মানুষকে অনুগত আর অপরাধী দুই ভাগে ভাগ করার, বা কারও শেষ পরিণতি ঘোষণা করার অধিকার কোনো পাঠককে এ আয়াত দেয় না। তা করলে ঠিক সেই ভুলটাই হবে, যার কথা কুরতুবী বলেছেন: যেন প্রতিদানের বিষয়টা নিজের হাতে তুলে দেওয়া হয়েছে, এমন ভেবে রায় দেওয়া।"
          },
          {
            "en": "Turned inward, the verses ask about a different book: the one a Muslim actually holds. A reader of the Qur'an can still carry assumptions it does not support: that belonging is enough, that a good name or a long record settles the account, that a duty put off will cost nothing in the end. Each is a small hukm about one's own outcome. The test of 68:37 applies to it as it applied to the first claim. Is this in the Book I study, or only in what I wish it said?",
            "bn": "নিজের দিকে ফেরালে আয়াত দুটি আরেকটি কিতাবের কথা জিজ্ঞেস করে: যে কিতাব একজন মুসলিমের হাতে সত্যিই আছে। কুরআন পড়েও মানুষ এমন সব ধারণা বয়ে বেড়াতে পারে, যার পক্ষে কুরআনে কিছু নেই। যেমন, দলের লোক হওয়াই যথেষ্ট। সুনাম বা লম্বা আমলনামা হিসাব মিটিয়ে দেবে। ফেলে রাখা ফরজের দাম শেষে আর দিতে হবে না। এর প্রতিটিই নিজের পরিণতি নিয়ে ছোট্ট এক হুকুম। প্রথম দাবির বেলায় ৬৮:৩৭ আয়াতের যে পরীক্ষা, এখানেও সেটাই খাটে। যে কিতাব আমি পড়ি, এ কথা কি তাতে আছে, নাকি শুধু আমার মনে, যা আমি চাই সেখানে লেখা থাকুক?"
          },
          {
            "en": "The test cuts both ways. It takes away the false comfort of an outcome settled in advance, and it also takes away despair, which is another verdict passed without warrant. What the Book does say stands just before these verses: for the righteous, with their Lord, are the Gardens of Pleasure (68:34). At-Tabari names what awaits whoever obeys Him, al-karama ad-da'ima, lasting honour. That is the hope the verses leave standing, and it rests on Allah's word and on obedience, not on any self-made ruling.",
            "bn": "এ পরীক্ষা দুই দিকেই কাটে। আগে থেকে ঠিক করে রাখা পরিণতির মিথ্যা সান্ত্বনা সে কেড়ে নেয়। আবার হতাশাকেও কেড়ে নেয়, কারণ হতাশাও দলিল ছাড়া দেওয়া আরেকটা রায়। কিতাব আসলে কী বলে, তা আছে এই দুই আয়াতের ঠিক আগে: মুত্তাকীদের জন্য তাদের রবের কাছে আছে নিয়ামতে ভরা জান্নাত (৬৮:৩৪)। অনুগত বান্দার জন্য কী অপেক্ষা করছে, তাবারী তার নাম দেন: আল কারামাতুদ দাইমা, স্থায়ী সম্মান। আয়াত দুটি এই আশাটুকু অটুট রেখে যায়। আর তা দাঁড়িয়ে আছে আল্লাহর কথা ও আনুগত্যের উপর, নিজের দেওয়া কোনো রায়ের উপর নয়।"
          }
        ]
      }
    ]
  },
  "68:39": {
    "sections": [
      {
        "h": {
          "en": "Questions Laid End to End",
          "bn": "সারি বেঁধে আসা প্রশ্ন"
        },
        "p": [
          {
            "en": "The surah has just set the Gardens of Pleasure beside their Lord for the righteous, in 68:34, and a chain of questions follows. Ma'arif al-Qur'an reads 68:35 as showing that a day of account is rationally necessary: if the obedient and the sinners ended alike, no evil would be evil and no sin would be sin, and divine justice would be rendered meaningless. The verse studied here belongs to that chain. It does not open a new subject; it presses the same one harder.",
            "bn": "৬৮:৩৪ আয়াতে সূরাটি মুত্তাকীদের জন্য তাদের রবের কাছে নিয়ামতে ভরা জান্নাতের কথা বলেছে। এরপর শুরু হয় প্রশ্নের এক সারি। মাআরিফুল কুরআন ৬৮:৩৫ আয়াত থেকে দেখায়, হিসাবের একটা দিন আসা যুক্তির দিক থেকেই জরুরি। অনুগত আর অপরাধীর পরিণাম যদি একই হয়, তবে কোনো মন্দই আর মন্দ থাকে না, কোনো গুনাহই আর গুনাহ থাকে না, আর আল্লাহর ন্যায়বিচার অর্থহীন হয়ে পড়ে। আমাদের আলোচ্য আয়াতটি সেই সারিরই অংশ। আয়াতটি নতুন কোনো বিষয় শুরু করে না, একই কথাকে আরও জোরে চেপে ধরে।"
          },
          {
            "en": "Al-Qurtubi names that pressure in his first words on the verse: thumma zada fi at-tawbikh, then He increased the rebuke. The question of a scripture has already been put in 68:37 and 68:38; now the question is whether the listeners hold sworn pledges binding on Allah. As-Sa'di, writing on this verse, gathers the run together and shuts each door in turn: they have no book, no covenant with Allah for their salvation, and no partners to help them reach what they sought.",
            "bn": "আয়াতটির আলোচনায় কুরতুবীর প্রথম কথাতেই এই চাপের নাম আছে: সুম্মা যাদা ফিত তাওবীখ, তারপর তিনি তিরস্কার আরও বাড়িয়ে দিলেন। কিতাবের প্রশ্ন ইতিমধ্যে এসে গেছে ৬৮:৩৭ ও ৬৮:৩৮ আয়াতে। এবার প্রশ্ন, শ্রোতাদের হাতে কি কসম খেয়ে পাকা করা এমন কোনো অঙ্গীকার আছে, যা আল্লাহকে বেঁধে রাখে? সা'দী এই আয়াতের আলোচনায় পুরো সারিটাকে এক জায়গায় এনে একটা একটা করে দরজা বন্ধ করেন। তাদের কোনো কিতাব নেই। নাজাতের ব্যাপারে আল্লাহর সঙ্গে তাদের কোনো অঙ্গীকার নেই। আর যা চেয়েছিল তা পাইয়ে দেওয়ার মতো কোনো শরীকও তাদের নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Oaths Read as Covenants",
          "bn": "কসম মানে পাকা অঙ্গীকার"
        },
        "p": [
          {
            "en": "Am lakum aymanun 'alayna: or do you have oaths upon Us? The commentators agree on how to gloss aymanun. Ibn Kathir writes 'uhud minna wa mawathiq mu'akkada, covenants from Us and firm pledges. The Muyassar has 'uhud wa mawathiq 'alayna, covenants and pledges upon Us. Al-Qurtubi and al-Baghawi give the same pair, 'uhud wa mawathiq. At-Tabari keeps the Qur'an's own word in his paraphrase: hal lakum aymanun 'alayna, do you have oaths upon Us. As-Sa'di puts it in the singular beside its partner: 'ahd wa yamin, a covenant and an oath.",
            "bn": "আম লাকুম আইমানুন আলাইনা: নাকি আমার উপর তোমাদের কোনো কসম আছে? আইমানুন শব্দের ব্যাখ্যায় তাফসীরকারেরা একমত। ইবন কাসীর লেখেন উহূদুন মিন্না ওয়া মাওয়াসীকু মুআক্কাদা, আমার পক্ষ থেকে অঙ্গীকার আর পাকা প্রতিশ্রুতি। মুয়াসসার বলে উহূদুন ওয়া মাওয়াসীকু আলাইনা, আমার উপর অঙ্গীকার ও প্রতিশ্রুতি। কুরতুবী ও বাগাভীও এই জোড়া শব্দই দেন, উহূদ ওয়া মাওয়াসীক। তাবারী নিজের ব্যাখ্যায় কুরআনের শব্দটাই রেখে দেন: হাল লাকুম আইমানুন আলাইনা, আমার উপর কি তোমাদের কোনো কসম আছে? সা'দী শব্দটা আনেন একবচনে, সঙ্গীর পাশে বসিয়ে: আহদ ওয়া ইয়ামীন, অঙ্গীকার আর কসম।"
          },
          {
            "en": "The weight of the question sits in 'alayna, upon Us. The pledge imagined is not one the listeners made to Allah but one they would hold over Him. Al-Baghawi spells out the transaction the question supposes: covenants 'ahadnakum 'alayha fa-stawthaqtum biha minna, which We pledged to you and which you took from Us as your security. Al-Qurtubi uses the same verb: covenants upon Allah istawthaqtum biha, that you have secured. The question is framed so that the answer is no, and as-Sa'di gives it outright: laysa lahum 'inda Allah 'ahd, they have no covenant with Allah.",
            "bn": "প্রশ্নের ভার রয়েছে আলাইনা শব্দে, আমার উপর। যে অঙ্গীকারের কথা কল্পনা করা হচ্ছে, তা শ্রোতারা আল্লাহকে দেয়নি। বরং সেটা এমন অঙ্গীকার, যা দিয়ে তারা উল্টো আল্লাহকেই বেঁধে রাখবে। প্রশ্নটা যে লেনদেন ধরে নেয়, বাগাভী তা খুলে বলেন: এমন অঙ্গীকার, আহাদনাকুম আলাইহা ফাসতাওসাকতুম বিহা মিন্না, যা আমি তোমাদের সঙ্গে করেছি আর তোমরা আমার কাছ থেকে জামানত হিসেবে নিয়ে রেখেছ। কুরতুবীও একই ক্রিয়া ব্যবহার করেন: আল্লাহর উপর এমন অঙ্গীকার, ইসতাওসাকতুম বিহা, যা তোমরা পাকা করে নিয়েছ। প্রশ্নটা এমনভাবে সাজানো যে এর উত্তর একটাই: না। সা'দী সেটা সোজাসুজিই বলে দেন: লাইসা লাহুম ইনদাল্লাহি আহদ, আল্লাহর কাছে তাদের কোনো অঙ্গীকার নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Firm and Lasting to the Day",
          "bn": "পাকা, আর কিয়ামত পর্যন্ত টেকসই"
        },
        "p": [
          {
            "en": "Balighatun describes those oaths, and the commentators read it first as strength. Al-Qurtubi and al-Baghawi both gloss it with a single word, mu'akkada, made firm. Al-Qurtubi then adds a line that sharpens the picture: al-baligha al-mu'akkada billahi ta'ala, the balighah is the one made firm bi-llah, by Allah, exalted is He. Ibn Kathir's phrase mawathiq mu'akkada carries the same sense. The question, then, is not about a loose promise or a hopeful expectation. It asks about a pledge sealed as strongly as a pledge can be.",
            "bn": "বালিগাতুন শব্দটি সেই কসমগুলোর বিশেষণ, আর তাফসীরকারেরা প্রথমে এর মধ্যে দেখেন দৃঢ়তা। কুরতুবী ও বাগাভী দুজনেই এক শব্দে ব্যাখ্যা দেন: মুআক্কাদা, পাকা করা। কুরতুবী এরপর আরেকটা বাক্য যোগ করে ছবিটা আরও স্পষ্ট করেন: আলবালিগাতু আলমুআক্কাদাতু বিল্লাহি তাআলা, বালিগা হলো সেই কসম, যা বিল্লাহ, অর্থাৎ মহান আল্লাহর দ্বারা পাকা করা। ইবন কাসীরের মাওয়াসীকু মুআক্কাদা কথাতেও একই অর্থ। তাই প্রশ্নটা কোনো আলগা প্রতিশ্রুতি বা আশাভরা অনুমান নিয়ে নয়। প্রশ্ন এমন এক অঙ্গীকার নিয়ে, যা যতটা পাকা করা সম্ভব ততটাই পাকা।"
          },
          {
            "en": "Ila yawm al-qiyamah, to the Day of Resurrection, adds duration to strength. At-Tabari paraphrases the oaths as ones tantahi bikum ila yawm al-qiyamah, that would carry you through to the Day of Resurrection. Al-Baghawi says the same from the other side: fa-la yanqati' 'ahdukum, so that your covenant would not break off until that Day. Read together, the two glosses describe a guarantee that never lapses before the reckoning itself arrives. That is the document the question asks the listeners to produce.",
            "bn": "ইলা ইয়াওমিল কিয়ামাহ, কিয়ামতের দিন পর্যন্ত। এ কথা দৃঢ়তার সঙ্গে যোগ করে স্থায়িত্ব। তাবারী কসমগুলোর ব্যাখ্যা দেন এভাবে: তানতাহী বিকুম ইলা ইয়াওমিল কিয়ামাহ, যা তোমাদেরকে কিয়ামতের দিন পর্যন্ত পৌঁছে দেবে। বাগাভী একই কথা বলেন উল্টো দিক থেকে: ফালা ইয়ানকাতিউ আহদুকুম, যাতে সেদিন পর্যন্ত তোমাদের অঙ্গীকার ছিন্ন না হয়। দুই ব্যাখ্যা পাশাপাশি রাখলে এমন এক নিশ্চয়তার ছবি পাওয়া যায়, যার মেয়াদ খোদ হিসাবের দিন আসার আগে কখনো ফুরায় না। প্রশ্নটা শ্রোতাদের কাছে ঠিক এই দলিলটাই দেখতে চায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verdict of Their Own",
          "bn": "নিজেদের পক্ষে নিজেদের রায়"
        },
        "p": [
          {
            "en": "Inna lakum lama tahkumun: that you shall surely have whatever you decide. At-Tabari restates the clause twice. First, bi-anna lakum ma tahkumun, that you have what you judge; then, more tightly, bi-anna lakum hukmakum, that yours is your own ruling. His second paraphrase turns the verb tahkumun into the noun hukm, a ruling, and keeps that sense in view. The oath the question imagines would not promise a reward fixed by Allah. It would hand the listeners the right to fix it themselves.",
            "bn": "ইন্না লাকুম লামা তাহকুমূন: তোমরা যা ফায়সালা করবে, নিশ্চয়ই তোমাদের জন্য তা-ই থাকবে। তাবারী অংশটি দুবার নতুন করে বলেন। প্রথমে, বিআন্না লাকুম মা তাহকুমূন, যে তোমরা যা রায় দেবে তা তোমাদেরই। তারপর আরও আঁটসাঁট করে, বিআন্না লাকুম হুকমাকুম, যে তোমাদের রায়ই তোমাদের প্রাপ্য। দ্বিতীয় ব্যাখ্যায় তাবারী তাহকুমূন ক্রিয়াটিকে বিশেষ্য হুকম, অর্থাৎ রায়, দিয়ে প্রকাশ করেন। ফলে রায়ের অর্থটাই সামনে থাকে। প্রশ্নে যে কসমের কল্পনা, তা আল্লাহর ঠিক করে দেওয়া কোনো প্রতিদানের ওয়াদা নয়। সেটা বরং প্রতিদান ঠিক করার অধিকারই শ্রোতাদের হাতে তুলে দিত।"
          },
          {
            "en": "The other commentators name what that self-made verdict would contain, and they name it at different levels. Ibn Kathir and the Muyassar use the same words: sa-yahsulu lakum ma turiduna wa tashtahun, you will obtain whatever you want and desire. Al-Baghawi specifies it as li-anfusikum min al-khayr wa-l-karama 'inda Allah, whatever good and honour with Allah you decree for yourselves, and he places that outcome fi dhalika al-'ahd, within that covenant, so the claim stands or falls with the pledge. Al-Qurtubi is the most concrete: covenants on Allah fi an yudkhilakum al-jannah, that He would admit you to Paradise.",
            "bn": "নিজেদের বানানো সেই রায়ে কী থাকত, অন্য তাফসীরকারেরা তা বলে দেন, তবে ভিন্ন ভিন্ন মাত্রায়। ইবন কাসীর আর মুয়াসসার একই শব্দ ব্যবহার করেন: সাইয়াহসুলু লাকুম মা তুরীদূনা ওয়া তাশতাহূন, তোমরা যা চাও আর যা কামনা কর তা-ই পাবে। বাগাভী তা নির্দিষ্ট করে বলেন: লিআনফুসিকুম মিনাল খাইরি ওয়াল কারামাতি ইনদাল্লাহ, আল্লাহর কাছে কল্যাণ ও সম্মানের যা কিছু তোমরা নিজেদের জন্য স্থির করবে। সেই প্রাপ্তিকে তিনি রাখেন ফী যালিকাল আহদ, অর্থাৎ ওই অঙ্গীকারের ভেতরে। ফলে অঙ্গীকার টিকলে দাবি টেকে, না টিকলে দাবিও পড়ে যায়। কুরতুবী সবচেয়ে স্পষ্ট: আল্লাহর উপর এমন অঙ্গীকার, ফী আন ইউদখিলাকুমুল জান্নাহ, যে তিনি তোমাদেরকে জান্নাতে প্রবেশ করাবেন।"
          },
          {
            "en": "These glosses are not rival readings so much as a widening lens. The Muyassar and Ibn Kathir describe the bare shape of the claim: whatever we wish. Al-Baghawi locates it with Allah, as a claim to good and honour in His sight. Al-Qurtubi gives the claim its final object, entry into Paradise. Each step makes the question more pointed. The listeners are asked whether they hold, sealed and lasting, the very thing that only Allah grants, and whether they hold it on terms they have written.",
            "bn": "এই ব্যাখ্যাগুলো পরস্পরবিরোধী মত নয়। বরং একটার পর একটা দৃষ্টি আরও প্রসারিত হয়। মুয়াসসার আর ইবন কাসীর দাবিটার মূল কাঠামো দেখান: আমরা যা চাই, তা-ই। বাগাভী সেটাকে স্থাপন করেন আল্লাহর কাছে, তাঁর দৃষ্টিতে কল্যাণ ও সম্মানের দাবি হিসেবে। কুরতুবী দাবিটার শেষ লক্ষ্য দেখিয়ে দেন: জান্নাতে প্রবেশ। প্রতিটি ধাপে প্রশ্নটা আরও ধারালো হয়। শ্রোতাদের জিজ্ঞেস করা হচ্ছে, যা শুধু আল্লাহই দান করেন, ঠিক সেই জিনিসটা কি তাদের হাতে পাকা ও স্থায়ী অবস্থায় আছে? আর আছে কি তাদের নিজেদের লেখা শর্তে?"
          }
        ]
      },
      {
        "h": {
          "en": "Why Inna Takes a Kasra",
          "bn": "ইন্না কেন যের নিয়ে"
        },
        "p": [
          {
            "en": "Three commentators pause on a point of grammar. At-Tabari's paraphrase reads bi-anna lakum, that you have, with anna and a fatha, while the text has inna with a kasra. He explains that the alif of inna was given a kasra because the lam entered its predicate, la-ma tahkumun. Al-Baghawi says the same of both verses, this one and 68:38, where la-ma takhayyarun carries the same lam. Al-Qurtubi agrees and adds that the clause is part of aymanun and stands in the accusative position, as when one says: halaftu inna laka la-kadha, I swore that you shall surely have such and such.",
            "bn": "তিনজন তাফসীরকার একটা ব্যাকরণগত বিষয়ে থামেন। তাবারীর ব্যাখ্যায় আছে বিআন্না লাকুম, যে তোমাদের জন্য আছে, অর্থাৎ যবর দিয়ে আন্না। অথচ আয়াতে আছে যের দিয়ে ইন্না। তাবারী কারণ বলেন, ইন্নার আলিফে যের এসেছে, কারণ তার খবরে, লামা তাহকুমূন অংশে, লাম ঢুকেছে। বাগাভী একই কথা বলেন দুই আয়াত সম্পর্কে, এই আয়াত আর ৬৮:৩৮, যেখানে লামা তাখাইয়ারূন অংশে একই লাম আছে। কুরতুবীও একমত। তিনি যোগ করেন, অংশটি আইমানুনের সঙ্গে যুক্ত এবং নসবের অবস্থানে আছে। যেমন বলা হয়: হালাফতু ইন্না লাকা লাকাযা, আমি কসম করে বললাম, তোমার জন্য অবশ্যই এই এই থাকবে।"
          },
          {
            "en": "Read that way, the clause is the content of the oaths: do you have oaths upon Us that you shall have whatever you decide? Al-Qurtubi then records a second view, introduced with qila, it was said. On it the sentence is complete at ila yawm al-qiyamah, and inna lakum lama tahkumun begins afresh, with the sense idhan, then: in that case you would have whatever you decide. He glosses this reading at once: ay laysa al-amru ka-dhalik, that is, the matter is not so. Neither reading leaves the claim standing.",
            "bn": "এভাবে পড়লে অংশটি হয়ে যায় কসমগুলোর বিষয়বস্তু: আমার উপর কি তোমাদের এমন কোনো কসম আছে যে, তোমরা যা ফায়সালা করবে তা-ই পাবে? এরপর কুরতুবী দ্বিতীয় একটি মত উল্লেখ করেন, শুরু করেন কীলা, অর্থাৎ বলা হয়েছে, কথাটি দিয়ে। এই মতে বাক্য শেষ হয়ে যায় ইলা ইয়াওমিল কিয়ামাহ পর্যন্ত এসে। তারপর ইন্না লাকুম লামা তাহকুমূন নতুন করে শুরু হয় ইযান অর্থে: তাহলে তো তোমরা যা ফায়সালা করবে তা-ই পাবে! কুরতুবী সঙ্গে সঙ্গে এর ব্যাখ্যা দেন: আই লাইসাল আমরু কাযালিক, অর্থাৎ ব্যাপারটা মোটেই এমন নয়। কোনো পাঠেই দাবিটা টিকে থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Readings al-Qurtubi Records",
          "bn": "কুরতুবীর লিপিবদ্ধ কিরাআত"
        },
        "p": [
          {
            "en": "Al-Qurtubi also records how some reciters read these words. The general body of readers, al-'amma, read balighatun in the nominative, as an adjective of aymanun: oaths that are binding. Ibn Hurmuz read both this verse and 68:38 as direct questions with ayna, where: ayna lakum fihi lama takhayyarun and ayna lakum lama tahkumun, where do you have whatever you choose, where do you have whatever you decide? These are reports al-Qurtubi gives without comment, and this article passes them on in the same spirit.",
            "bn": "কিছু কারী এই শব্দগুলো কীভাবে পড়েছেন, কুরতুবী তা-ও উল্লেখ করেছেন। সাধারণ কারীগণ, আলআম্মাহ, বালিগাতুন পড়েছেন পেশ দিয়ে, আইমানুনের বিশেষণ হিসেবে: এমন কসম, যা বলবৎ। ইবন হুরমুয এই আয়াত আর ৬৮:৩৮, দুটোকেই পড়েছেন আইনা, অর্থাৎ কোথায়, দিয়ে সরাসরি প্রশ্ন হিসেবে: আইনা লাকুম ফীহি লামা তাখাইয়ারূন, আর আইনা লাকুম লামা তাহকুমূন। কোথায় তোমাদের জন্য আছে যা তোমরা বেছে নাও? কোথায় তোমাদের জন্য আছে যা তোমরা ফায়সালা কর? কুরতুবী কোনো মন্তব্য ছাড়াই এগুলো উল্লেখ করেন, আর এই লেখাও সেভাবেই তা তুলে ধরছে।"
          },
          {
            "en": "Al-Hasan al-Basri read balighatan in the accusative, as a hal, a word describing a state. Al-Qurtubi lays out where that state could attach: to the pronoun understood in lakum, since lakum is the predicate of aymanun; or to the pronoun in 'alayna, if 'alayna is taken as a description of the oaths; or to aymanun itself, though it is indefinite, just as grammarians allowed haqqan to be a hal from mata'un in 2:241. On every reading the verse remains a question whose expected answer is no.",
            "bn": "হাসান বসরী বালিগাতান পড়েছেন যবর দিয়ে, হাল হিসেবে, অর্থাৎ অবস্থা বোঝানো শব্দ রূপে। এই হাল কোথায় যুক্ত হতে পারে, কুরতুবী তা খুলে বলেন। হতে পারে লাকুম শব্দে লুকানো সর্বনামের সঙ্গে, কারণ লাকুম আইমানুনের খবর। হতে পারে আলাইনা শব্দের সর্বনামের সঙ্গে, যদি আলাইনাকে কসমগুলোর বিশেষণ ধরা হয়। আবার হতে পারে খোদ আইমানুনের সঙ্গে, যদিও শব্দটি অনির্দিষ্ট। ২:২৪১ আয়াতে ব্যাকরণবিদেরা যেভাবে হাক্কানকে মাতাউন থেকে হাল ধরার অনুমতি দিয়েছেন, এটাও তেমন। যে পাঠই ধরা হোক, আয়াতটি এমন এক প্রশ্নই থাকে, যার প্রত্যাশিত উত্তর না।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Left in Their Hands",
          "bn": "হাতে কিছুই রইল না"
        },
        "p": [
          {
            "en": "As-Sa'di draws the conclusion that the run of questions is built to reach. He sets the claimants' possible supports side by side: a book, a covenant with Allah for salvation, and partners and helpers to win them what they asked. If they had such partners, he says, echoing 68:41, let them bring them, if they are truthful. Then he closes: it is known that all of this is absent, fa-'ulima anna da'wahum batila fasida, so it is known that their claim is false and corrupt.",
            "bn": "প্রশ্নের এই সারি যে উপসংহারে পৌঁছানোর জন্য সাজানো, সা'দী সেটাই টানেন। দাবিদারদের সম্ভাব্য অবলম্বনগুলো তিনি পাশাপাশি রাখেন: কোনো কিতাব, নাজাতের ব্যাপারে আল্লাহর সঙ্গে কোনো অঙ্গীকার, আর তাদের চাওয়া জিনিস পাইয়ে দেওয়ার মতো শরীক ও সাহায্যকারী। ৬৮:৪১ আয়াতের প্রতিধ্বনি তুলে তিনি বলেন, এমন শরীক থাকলে তারা তাদের হাজির করুক, যদি সত্যবাদী হয়। তারপর তিনি শেষ করেন: জানা কথা, এর সবই অনুপস্থিত। ফাউলিমা আন্না দাওয়াহুম বাতিলাতুন ফাসিদাহ, তাই বোঝা গেল, তাদের দাবি বাতিল ও অসার।"
          },
          {
            "en": "Al-Baghawi ends his note on this verse with the words thumma qala li-nabiyyihi ﷺ, then He said to His Prophet ﷺ, pointing to the instruction in 68:40 to ask them which of them vouches for it. Ma'arif al-Qur'an, on the passage as a whole, says that once the reward of good and the punishment of evil are established as real, the verses that follow turn to the horrors of the Day of Judgement, including the uncovering of the shin in 68:42. Those verses are not this article's ground.",
            "bn": "বাগাভী এই আয়াতের আলোচনা শেষ করেন এই কথায়: সুম্মা কালা লিনাবিয়্যিহী ﷺ, তারপর তিনি তাঁর নবী ﷺ-কে বললেন। এতে তিনি ইঙ্গিত করেন ৬৮:৪০ আয়াতের নির্দেশের দিকে, তাদের জিজ্ঞেস কর, তাদের মধ্যে কে এর জামিনদার। মাআরিফুল কুরআন পুরো অংশটি নিয়ে বলে, নেক আমলের প্রতিদান আর মন্দ কাজের শাস্তি যখন বাস্তব বলে প্রমাণিত, তখন পরের আয়াতগুলো চলে যায় বিচার দিবসের বিভীষিকার বর্ণনায়। এর মধ্যে আছে ৬৮:৪২ আয়াতে পায়ের গোছা উন্মোচনের কথা। সেই আয়াতগুলো এই লেখার আলোচ্য বিষয় নয়।"
          },
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith to it, so this article cites none. None of them gives an occasion of revelation either. What they offer instead is the verse's place in the passage: one link in a chain of questions that al-Qurtubi calls an increase in rebuke and that as-Sa'di closes with a verdict on the claim. The verse does its work by asking, and the commentators let the question stand without softening it.",
            "bn": "এই আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদিস জোড়েনি, তাই এ লেখাতেও কোনো হাদিস উদ্ধৃত করা হয়নি। নাজিলের কোনো প্রেক্ষাপটও তাঁরা উল্লেখ করেননি। তার বদলে তাঁরা দেখান, পুরো অংশে আয়াতটির জায়গা কোথায়। এটি প্রশ্নের এক শিকলের একটি কড়া। কুরতুবী এই শিকলকে বলেন তিরস্কার আরও বাড়ানো, আর এর শেষে সা'দী দাবিটার উপর রায় দেন। আয়াতটি তার কাজ সারে প্রশ্ন করে, আর তাফসীরকারেরা প্রশ্নটাকে নরম না করে যেমন আছে তেমনই থাকতে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Mirror, Not a Sorting List",
          "bn": "আয়না, বাছাইয়ের তালিকা নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse questions the people it addresses in the passage, those whose claim as-Sa'di calls false, and it speaks only of what it names. It licenses nothing against any living person or community. It does not hand the reader a list for sorting the people around them into the deceived and the safe, and no one is given the standing to say of another that he is among those addressed here. The verdict on every claim belongs to Allah, which is the very point the question makes.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি প্রশ্ন করছে অংশটির সেই শ্রোতাদের, যাদের দাবিকে সা'দী বাতিল বলেছেন। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটা কোনো কিছুর অনুমতি দেয় না। আশপাশের মানুষকে প্রতারিত আর নিরাপদ, এই দুই ভাগে ভাগ করার কোনো তালিকা আয়াতটি পাঠকের হাতে তুলে দেয় না। অন্য কারও সম্পর্কে এ কথা বলার অধিকার কাউকে দেওয়া হয়নি যে, সে এখানে সম্বোধিতদের একজন। প্রতিটি দাবির রায় আল্লাহর হাতে। প্রশ্নটা ঠিক এই কথাই বলে।"
          },
          {
            "en": "What the verse does offer is a mirror. The claim it questions is a heart's quiet certainty about its own end: whatever I decide will be mine, good and honour with Allah are already settled for me. A believer can carry a softer version of the same assumption without ever voicing it. The question then reaches inward: do I hold a sealed, lasting covenant from Allah on terms I have set? The honest answer is the one the verse expects, and it is a healthy answer to give.",
            "bn": "আয়াতটি বরং এক আয়না। যে দাবিকে এটি প্রশ্ন করে, তা হলো নিজের পরিণাম নিয়ে মনের ভেতরের চুপচাপ নিশ্চয়তা: আমি যা ঠিক করব তা-ই আমার হবে, আল্লাহর কাছে কল্যাণ আর সম্মান আমার জন্য আগেই পাকা। একজন মুমিনও কখনো মুখে না এনে এই ধারণারই নরম এক রূপ বয়ে বেড়াতে পারে। তখন প্রশ্নটা ভেতরের দিকে ঘুরে যায়। আমার নিজের ঠিক করা শর্তে আল্লাহর কাছ থেকে পাকা ও স্থায়ী কোনো অঙ্গীকার কি আমার হাতে আছে? সৎভাবে ভাবলে উত্তর সেটাই, যা আয়াত প্রত্যাশা করে। আর এ উত্তর দিতে পারাটা মনের জন্য ভালো।"
          },
          {
            "en": "That answer does not close the door on hope. The verse just before the chain, 68:34, states a promise: for the righteous, with their Lord, are the Gardens of Pleasure. That promise is Allah's own statement, made on His terms, and it is a different thing from a pledge the listener imagines extracting from Him. The verse invites the reader to move from the second to the first: to stop writing a verdict for oneself, and to work and hope within what Allah has actually said.",
            "bn": "এই উত্তরে আশার দরজা বন্ধ হয় না। প্রশ্নের সারির ঠিক আগের আয়াত, ৬৮:৩৪, একটা ওয়াদা ঘোষণা করে: মুত্তাকীদের জন্য তাদের রবের কাছে আছে নিয়ামতে ভরা জান্নাত। এই ওয়াদা আল্লাহর নিজের কথা, তাঁরই শর্তে দেওয়া। শ্রোতা তাঁর কাছ থেকে আদায় করে নিয়েছে বলে যে অঙ্গীকারের কল্পনা করে, তার সঙ্গে এর কোনো মিল নেই। আয়াতটি পাঠককে ডাকে দ্বিতীয়টি ছেড়ে প্রথমটির দিকে আসতে। নিজের জন্য নিজে রায় লেখা বন্ধ করে আল্লাহ সত্যিই যা বলেছেন, তার সীমার ভেতরে থেকে আমল আর আশা করে যেতে।"
          }
        ]
      }
    ]
  },
  "68:41": {
    "sections": [
      {
        "h": {
          "en": "The Last Question Before the Scene",
          "bn": "দৃশ্যের আগে শেষ প্রশ্ন"
        },
        "p": [
          {
            "en": "Am lahum shuraka'u fal-ya'tu bi-shuraka'ihim in kanu sadiqin: or do they have partners? Then let them bring their partners, if they are truthful. Eight Arabic words, and the last link in a run of questions. The passage has asked whether the obedient will be treated like the criminals (68:35 and 68:36), whether the listeners have a scripture promising them whatever they choose (68:37 and 68:38), and whether they hold oaths binding on Allah until the Day of Resurrection (68:39). This verse asks about one support more.",
            "bn": "আম লাহুম শুরাকাউ ফালইয়া'তূ বিশুরাকাইহিম ইন কানূ সাদিকীন: নাকি তাদের কোনো শরীক আছে? থাকলে তারা তাদের শরীকদের হাজির করুক, যদি তারা সত্যবাদী হয়। আরবিতে মাত্র আটটি শব্দ, আর প্রশ্নের এক লম্বা সারির শেষ কড়া। আগে জিজ্ঞেস করা হয়েছে, আনুগত্যশীলদের কি অপরাধীদের মতো গণ্য করা হবে (৬৮:৩৫ ও ৬৮:৩৬)। তারপর প্রশ্ন, শ্রোতাদের কাছে কি এমন কিতাব আছে যাতে লেখা, তারা যা বেছে নেবে তা-ই পাবে (৬৮:৩৭ ও ৬৮:৩৮)। এরপর প্রশ্ন, কিয়ামত পর্যন্ত বলবৎ কোনো কসম কি আল্লাহর উপর তাদের পক্ষে বাঁধা আছে (৬৮:৩৯)। এ আয়াত জানতে চায় আরও একটি ভরসার কথা।"
          },
          {
            "en": "Something changes in the address just before it. Through 68:39 the questions speak to the listeners directly: lakum, do you have. Then 68:40 turns to the Prophet ﷺ, sal-hum, ask them which of them vouches for that, and from there they are spoken about rather than spoken to: lahum, do they have. The challenge in this verse comes as a message to be carried to them. Al-Muyassar, which explains 68:40 and 68:41 as one passage, reads them as a pair: first a guarantor for the claim is asked for, then partners who might guarantee it.",
            "bn": "ঠিক আগের আয়াতে সম্বোধনের ধরন বদলে যায়। ৬৮:৩৯ পর্যন্ত প্রশ্নগুলো শ্রোতাদের সরাসরি বলা: লাকুম, তোমাদের কি আছে। তারপর ৬৮:৪০ কথা বলে নবী ﷺ-এর সঙ্গে: সালহুম, তাদের জিজ্ঞেস করো, এর জামিন তাদের মধ্যে কে। সেখান থেকে তাদের সঙ্গে আর কথা হয় না, কথা হয় তাদের নিয়ে: লাহুম, তাদের কি আছে। এ আয়াতের চ্যালেঞ্জ তাই এক বার্তা, যা তাদের কাছে পৌঁছে দেওয়ার। মুয়াসসার ৬৮:৪০ ও ৬৮:৪১-কে একটি অংশ ধরে একসঙ্গে ব্যাখ্যা দেয়, আর দুটোকে জোড়া বেঁধে পড়ে। আগে দাবির জামিনদার চাওয়া হয়, তারপর এমন শরীক, যারা হয়তো সে দাবির জামিন হবে।"
          },
          {
            "en": "After it the run breaks off. The next verse opens a scene of the Day of Resurrection (68:42), and the questions do not resume until 68:46 and 68:47, which ask whether the Prophet ﷺ seeks a wage from them and whether the unseen is in their hands. In the run that begins at 68:35, then, the question about partners comes last, and what follows it is not another question but a picture of that Day. The verse is the final demand before the scene changes.",
            "bn": "এরপর প্রশ্নের সারি থেমে যায়। পরের আয়াত খোলে কিয়ামত দিবসের এক দৃশ্য (৬৮:৪২)। প্রশ্ন আবার ফেরে ৬৮:৪৬ ও ৬৮:৪৭-এ: নবী ﷺ কি তাদের কাছে কোনো পারিশ্রমিক চান, নাকি গায়েবের খবর তাদের হাতে। ৬৮:৩৫ থেকে শুরু হওয়া সারিতে তাই শরীকের প্রশ্নটাই শেষ। এর পরে আর কোনো প্রশ্ন আসে না, আসে সেই দিনের ছবি। দৃশ্য বদলের আগে এটাই শেষ দাবি।"
          }
        ]
      },
      {
        "h": {
          "en": "Am Read as a Plain Question",
          "bn": "'আম' মানে সরল প্রশ্ন"
        },
        "p": [
          {
            "en": "Al-Qurtubi begins with the grammar of the opening word. Am lahum, he says, means a-lahum, do they have, and the mim is a connective, sila. On his reading the particle simply asks, and its mim adds no separate meaning. At-Tabari's paraphrase comes out the same way: a-li-ha'ula'i al-qawmi shuraka'u, do these people have partners? Both commentators read the verse as a direct question put to the claimants. Neither turns it into a statement, and the verse itself waits until its second clause to say what would settle the question.",
            "bn": "কুরতুবী শুরু করেন প্রথম শব্দের ব্যাকরণ দিয়ে। তাঁর কথায় আম লাহুম মানে আ-লাহুম, তাদের কি আছে; আর মীম অক্ষরটি সিলা, বাড়তি সংযোজক। মানে অব্যয়টি শুধু প্রশ্ন করছে, মীম আলাদা কোনো অর্থ যোগ করছে না। তাবারীর ভাষ্যও একই দিকে যায়: আ-লিহাউলাইল কাওমি শুরাকা, এই লোকদের কি শরীক আছে? দুজনেই আয়াতটিকে পড়েন দাবিদারদের প্রতি সরাসরি প্রশ্ন হিসেবে। কেউই একে ঘোষণা বানান না। আর ব্যাপারটার মীমাংসা কিসে হবে, আয়াত নিজেই তা বলে দ্বিতীয় অংশে গিয়ে।"
          },
          {
            "en": "The form shapes the argument. The verse does not begin by declaring that they have no partners. It asks, and then names the test that would settle the matter: bring them. A claim that leans on a backer is tested by asking for the backer in the open, where everyone can see whether anyone comes forward. The plural stands on both sides of the sentence, shuraka', partners, and bi-shuraka'ihim, their partners. The second time they are called their partners, the claimants' own, named as the ones the claimants would have to produce.",
            "bn": "প্রশ্নের এই ধরনটাই যুক্তির কাজ করে। আয়াত শুরুতেই ঘোষণা দেয় না যে তাদের কোনো শরীক নেই। আগে প্রশ্ন করে, তারপর বলে দেয় কোন পরীক্ষায় ব্যাপারটার মীমাংসা হবে: হাজির করো। যে দাবি কোনো পৃষ্ঠপোষকের উপর ভর করে দাঁড়ায়, তার পরীক্ষা হয় সেই পৃষ্ঠপোষককে প্রকাশ্যে ডেকে, যেখানে সবাই দেখবে কেউ এগিয়ে আসে কি না। বাক্যের দুই দিকেই শব্দটা বহুবচনে: শুরাকা, শরীকেরা, আর বিশুরাকাইহিম, তাদের শরীকদের। দ্বিতীয়বার বলা হয়েছে তাদের শরীক, অর্থাৎ শরীকগুলো দাবিদারদের নিজেদের, আর হাজির করার দায়ও তাদেরই।"
          }
        ]
      },
      {
        "h": {
          "en": "Rivals Set Beside Allah",
          "bn": "আল্লাহর পাশে দাঁড় করানো সমকক্ষ"
        },
        "p": [
          {
            "en": "Who are these partners? The commentators answer in three ways, and the first is the most direct. Ibn Kathir glosses shuraka' in a few words: min al-asnam wa al-andad, from among the idols and the andad, rivals set up as equals. On this reading the partners are the objects of worship the idolaters already had, and the challenge is to bring those very things forward. Nothing new is being asked for. The demand is only that what they already worship be produced, in the open, for the claim it is supposed to support.",
            "bn": "এই শরীক কারা? তাফসীরকারদের উত্তর তিনটি, আর প্রথমটিই সবচেয়ে সোজা। ইবন কাসীর শুরাকার ব্যাখ্যা দেন কয়েকটি শব্দে: মিনাল আসনামি ওয়াল আনদাদ, মূর্তি আর আনদাদ থেকে, অর্থাৎ যাদের সমকক্ষ বলে দাঁড় করানো হয়েছে। এ ব্যাখ্যায় শরীক মানে মুশরিকদের হাতে আগে থেকেই থাকা উপাস্যগুলো, আর চ্যালেঞ্জ হলো ঠিক সেগুলোকেই সামনে আনা। নতুন কিছু চাওয়া হচ্ছে না। চাওয়া হচ্ছে শুধু এটুকু: যাদের তারা পূজা করে, যে দাবির ভরসা তারা, সেই দাবির পক্ষে তাদের প্রকাশ্যে হাজির করা হোক।"
          },
          {
            "en": "Al-Baghawi says much the same and adds what such partners would have to do. 'Indahum shuraka'u lillah, they have with them partners to Allah, arbab taf'alu hadha, lords who would do this. The 'this' points back to what the passage says the claimants have assumed for themselves. So the question becomes: is there a lord besides Allah who could bring that about for them? The verse leaves the answer unspoken. The demand to bring such lords forward, with no one able to bring them, is answer enough.",
            "bn": "বাগাভীও প্রায় একই কথা বলেন, সঙ্গে যোগ করেন এমন শরীককে কী করতে হতো। ইনদাহুম শুরাকাউ লিল্লাহ, তাদের কাছে আল্লাহর শরীক আছে কি, আরবাবুন তাফআলু হাযা, এমন রব যারা এ কাজ করে দেবে। 'এ কাজ' ইঙ্গিত করে পেছনের দিকে: এই অংশ জানাচ্ছে দাবিদারেরা নিজেদের জন্য যা ধরে নিয়েছে, সেটার দিকে। প্রশ্নটা তাহলে দাঁড়ায়: আল্লাহ ছাড়া এমন কোনো রব কি আছে, যে তাদের জন্য তা ঘটিয়ে দিতে পারে? আয়াত উত্তরটা মুখে বলে না। এমন রবদের হাজির করার দাবি, আর কারও তা করতে না পারা, এটাই যথেষ্ট উত্তর।"
          }
        ]
      },
      {
        "h": {
          "en": "Partners in the Claim Itself",
          "bn": "খোদ দাবির অংশীদার"
        },
        "p": [
          {
            "en": "At-Tabari reads the word differently. The partners are partners in the claim: shuraka'u fima yaquluna wa yasifuna min al-umuri allati yaz'umuna annaha lahum, partners in what they say and describe of the things they allege are theirs. Let them bring their partners in that, he continues, if they are truthful in the partners they claim. On this reading the question is not first about worship. It asks whether anyone at all shares the assertion with them, so that it would be more than their own word.",
            "bn": "তাবারী শব্দটা পড়েন অন্যভাবে। তাঁর মতে এরা দাবির শরীক: শুরাকাউ ফীমা ইয়াকূলূনা ওয়া ইয়াসিফূনা মিনাল উমূরিল্লাতী ইয়াযউমূনা আন্নাহা লাহুম, অর্থাৎ তারা যা বলে আর বর্ণনা করে, যেসব জিনিস নিজেদের বলে দাবি করে, সেসবে অংশীদার। তিনি আরও বলেন, তাহলে সে ব্যাপারে তারা তাদের শরীকদের নিয়ে আসুক, শরীক থাকার যে দাবি তারা করে তাতে যদি সত্যবাদী হয়। এ ব্যাখ্যায় প্রশ্নটা প্রথমে ইবাদত নিয়ে নয়। প্রশ্ন হলো, এই দাবিতে আদৌ কেউ কি তাদের সঙ্গে আছে, যাতে কথাটা শুধু তাদের নিজেদের মুখের কথা না থাকে?"
          },
          {
            "en": "Al-Muyassar, explaining 68:40 and 68:41 together, gives the partners a role tied to the guarantor of the previous verse. First the Prophet ﷺ is to ask the idolaters which of them is kafil wa damin, surety and guarantor, that the verdict will be theirs. Then comes the question: or do they have aliha, gods, takfulu lahum ma yaquluna, that guarantee for them what they say, wa tu'inuhum 'ala idraki ma talabu, and help them reach what they seek? On this reading the partners are a second surety, asked for after the first.",
            "bn": "মুয়াসসার ৬৮:৪০ ও ৬৮:৪১ একসঙ্গে ব্যাখ্যা করে, আর শরীকদের এমন ভূমিকা দেয় যা আগের আয়াতের জামিনদারের সঙ্গে বাঁধা। প্রথমে নবী ﷺ মুশরিকদের জিজ্ঞেস করবেন, তাদের মধ্যে কে কাফীল ও দামিন, মানে জিম্মাদার ও জামিনদার, যে রায়টা তাদের পক্ষেই যাবে। তারপর প্রশ্ন: নাকি তাদের এমন আলিহা, উপাস্য আছে, তাকফুলু লাহুম মা ইয়াকূলূন, যারা তাদের কথার জামিন হবে, ওয়া তুঈনুহুম আলা ইদরাকি মা তালাবূ, আর যা তারা চায় তা পেতে সাহায্য করবে? এ পাঠে শরীকেরা দ্বিতীয় জামিন, প্রথমটির পরে যাদের খোঁজ পড়ে।"
          },
          {
            "en": "As-Sa'di keeps the helping role and leaves out the word gods. He opens: wa laysa lahum shuraka'u wa a'wanun 'ala idraki ma talabu, they have no partners and helpers for attaining what they seek. Then he puts the challenge as a condition: if they did have partners and helpers, let them bring them, if they are truthful. For him the partners are whoever might carry the claimants to the outcome they want, and he states before the challenge is even made that there are none.",
            "bn": "সা'দী সাহায্যের ভূমিকাটা রাখেন, কিন্তু উপাস্য শব্দটা আনেন না। তাঁর প্রথম কথা: ওয়া লাইসা লাহুম শুরাকাউ ওয়া আ'ওয়ানুন আলা ইদরাকি মা তালাবূ, যা তারা চায় তা পাওয়ার জন্য তাদের কোনো শরীক বা সাহায্যকারী নেই। এরপর চ্যালেঞ্জটা তিনি শর্তের আকারে বলেন: যদি তাদের শরীক ও সাহায্যকারী থেকে থাকে, তবে তাদের নিয়ে আসুক, যদি সত্যবাদী হয়। তাঁর কাছে শরীক মানে এমন যে কেউ, যে দাবিদারদের তাদের কাঙ্ক্ষিত পরিণতিতে পৌঁছে দিতে পারত। আর চ্যালেঞ্জ দেওয়ার আগেই তিনি জানিয়ে দেন, এমন কেউ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Witnesses to Back the Word",
          "bn": "কথার পক্ষে সাক্ষী"
        },
        "p": [
          {
            "en": "Al-Qurtubi's main gloss takes the word in a third direction. Shuraka', he says, means shuhada', witnesses: fal-ya'tu bi-shuraka'ihim yash-haduna 'ala ma za'amu, let them bring their partners to testify to what they have alleged. A claim made in a dispute needs evidence, and on this reading the verse asks for it. Al-Baghawi records the same view as a second reading, opened with wa qila, it has been said: shuhada'u yash-haduna lahum bi-sidqi ma yadda'unahu, witnesses who testify for them to the truth of what they claim.",
            "bn": "কুরতুবীর মূল ব্যাখ্যা শব্দটাকে নিয়ে যায় তৃতীয় দিকে। তাঁর কথায় শুরাকা মানে শুহাদা, সাক্ষী: ফালইয়া'তূ বিশুরাকাইহিম ইয়াশহাদূনা আলা মা যাআমূ, তারা যা দাবি করেছে তার পক্ষে সাক্ষ্য দিতে তাদের শরীকদের নিয়ে আসুক। বিবাদে কেউ দাবি তুললে প্রমাণ লাগে, আর এ পাঠে আয়াত সেই প্রমাণই চাইছে। বাগাভীও এ মত আনেন দ্বিতীয় ব্যাখ্যা হিসেবে, শুরু করেন ওয়া কীলা, অর্থাৎ বলা হয়েছে, দিয়ে: শুহাদাউ ইয়াশহাদূনা লাহুম বিসিদকি মা ইয়াদ্দাঊনাহু, এমন সাক্ষী, যারা তাদের দাবির সত্যতার পক্ষে সাক্ষ্য দেবে।"
          },
          {
            "en": "The three readings stand side by side in the sources, and none of the commentators consulted here argues against the others. On the first, the partners are rivals set beside Allah (Ibn Kathir, al-Baghawi). On the second, they share in the claim itself (at-Tabari), as gods who would guarantee it (al-Muyassar) or as helpers to win it (as-Sa'di). On the third, they are witnesses to its truth (al-Qurtubi, and al-Baghawi's second view). This article does not choose between them. Each names a different thing a claim might lean on, and the demand to bring them reaches all of them.",
            "bn": "তিনটি পাঠ তাফসীরে পাশাপাশি আছে, আর এখানে দেখা কোনো তাফসীরকার অন্য মত খণ্ডন করেননি। প্রথম পাঠে শরীক মানে আল্লাহর পাশে দাঁড় করানো প্রতিদ্বন্দ্বী (ইবন কাসীর, বাগাভী)। দ্বিতীয় পাঠে তারা খোদ দাবির অংশীদার (তাবারী): দাবির জামিন হওয়া উপাস্য (মুয়াসসার), কিংবা তা আদায়ে সাহায্যকারী (সা'দী)। তৃতীয় পাঠে তারা দাবির সত্যতার সাক্ষী (কুরতুবী, আর বাগাভীর দ্বিতীয় মত)। এ লেখা কোনো একটিকে বেছে নেয় না। প্রতিটি পাঠ আলাদা এক জিনিসের নাম বলে, যার উপর দাবি ভর করতে পারে। আর 'হাজির করো' কথাটা পৌঁছে যায় সবগুলোর কাছেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Command Meant to Go Unmet",
          "bn": "যে আদেশ পালন করা যায় না"
        },
        "p": [
          {
            "en": "Fal-ya'tu, then let them bring, is grammatically a command. Al-Qurtubi records a reading, again introduced with wa qila, that says what kind of command it is: let them bring their partners in amkanahum, if they are able, fa-huwa amrun ma'nahu at-ta'jiz, so it is a command whose meaning is to show their inability. It is not issued in the expectation of being obeyed. Its point is that it cannot be met. As-Sa'di reaches the same place by another road: wa min al-ma'lumi anna jami'a dhalika muntafin, it is known that all of that is absent.",
            "bn": "ফালইয়া'তূ, তাহলে নিয়ে আসুক, ব্যাকরণের দিক থেকে এক আদেশ। কুরতুবী আরেকটি মত আনেন, এটিও ওয়া কীলা দিয়ে, যা বলে দেয় আদেশটা কোন ধরনের: পারলে তারা তাদের শরীকদের নিয়ে আসুক, ইন আমকানাহুম; ফাহুয়া আমরুন মা'নাহুত তা'জীয, অর্থাৎ এ এমন আদেশ যার অর্থ তাদের অক্ষমতা দেখিয়ে দেওয়া। পালিত হবে, এই আশায় এ আদেশ দেওয়া হয়নি। এর মূল কথাই হলো, তা পালন করা সম্ভব নয়। সা'দী অন্য পথে একই জায়গায় পৌঁছান: ওয়া মিনাল মা'লূমি আন্না জামীআ যালিকা মুনতাফিন, জানা কথা, এর কোনোটিই নেই।"
          },
          {
            "en": "Then the condition: in kanu sadiqin, if they are truthful. Truthful in what? Al-Qurtubi and al-Muyassar both say fi da'wahum, in their claim, the claim the whole passage has been questioning. At-Tabari words it a little more narrowly: if they are truthful fima yadda'una min ash-shuraka', in the partners they claim to have. The difference is slight, and both readings point the same way. Either way, the condition places the burden of proof on those making the claim, which is where the burden of a claim belongs.",
            "bn": "তারপর শর্ত: ইন কানূ সাদিকীন, যদি তারা সত্যবাদী হয়। সত্যবাদী কোন ব্যাপারে? কুরতুবী আর মুয়াসসার দুটোতেই আছে ফী দা'ওয়াহুম, তাদের দাবিতে; গোটা অংশটা যে দাবি নিয়ে প্রশ্ন তুলে আসছে, সেই দাবিতে। তাবারী কথাটা একটু সংকীর্ণ করে বলেন: যদি তারা সত্যবাদী হয় ফীমা ইয়াদ্দাঊনা মিনাশ শুরাকা, শরীক থাকার যে দাবি তারা করে তাতে। পার্থক্যটা সামান্য, দুই পাঠই একই দিকে যায়। যেভাবেই পড়া হোক, শর্তটা প্রমাণের ভার চাপায় দাবিদারদের কাঁধে, যেখানে সে ভার থাকারই কথা।"
          },
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith to it, so this article cites none, and none of them gives an occasion of revelation. Ma'arif al-Qur'an comments on 68:35 to 68:43 as one group, and of its opening question it says that a day of account is rationally necessary, since otherwise no evil would count as evil and divine justice would lose its meaning. That note concerns the run as a whole rather than this verse, but it names what the claim being questioned here runs up against.",
            "bn": "এ আয়াতের জন্য দেখা কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এ লেখায় কোনো হাদীস উদ্ধৃত হয়নি। কোনো তাফসীর নাযিলের প্রেক্ষাপটও উল্লেখ করেনি। মাআরিফুল কুরআন ৬৮:৩৫ থেকে ৬৮:৪৩ পর্যন্ত আয়াতগুলোকে একটি গুচ্ছ ধরে আলোচনা করে। গুচ্ছের প্রথম প্রশ্ন প্রসঙ্গে বলে, হিসাবের এক দিন আসা যুক্তির দাবি; নইলে কোনো মন্দই আর মন্দ থাকত না, আল্লাহর ইনসাফও অর্থ হারাত। কথাটা পুরো সারির, শুধু এ আয়াতের নয়। তবু এখানে যে দাবি প্রশ্নের মুখে, সেটা কিসের সঙ্গে ধাক্কা খায়, তা এতে স্পষ্ট হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "No Label for a Neighbour",
          "bn": "প্রতিবেশীর জন্য কোনো তকমা নয়"
        },
        "p": [
          {
            "en": "One thing should be said plainly. The verse answers a claim made at the time by those the passage questions, whom al-Muyassar names al-mushrikin, the idolaters, and it describes only what it describes. It licenses nothing against any living person or community. It gives no one the standing to point at a neighbour, a rival group or a fellow Muslim and announce that his partners have been called for and have failed to appear. The challenge was issued by Allah, about a claim on His own judgement, and the verdict on it stays with Him.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। আয়াতটি জবাব দেয় সেই সময়ের এক দাবির, আর যারা দাবি করেছিল তাদের মুয়াসসার বলে আল-মুশরিকীন, মুশরিকেরা। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। প্রতিবেশী, প্রতিপক্ষ কোনো দল বা কোনো মুসলিম ভাইয়ের দিকে আঙুল তুলে কেউ বলতে পারে না যে তার শরীকদের ডাকা হয়েছিল, কেউ আসেনি। চ্যালেঞ্জটা দিয়েছেন আল্লাহ, তাঁর নিজের বিচার নিয়ে তোলা এক দাবির বিষয়ে। রায়ও তাঁরই হাতে।"
          },
          {
            "en": "Nor is the verse a weapon for winning arguments. A reader who throws fal-ya'tu bi-shuraka'ihim at someone he disagrees with has turned a question about where hope rests into a taunt, and has appointed himself to issue Allah's challenge. The commentators read the verse as a test of the claimants' own case. The safe use of it now is the same: to put the question to your own case first, while the answer can still change what you do.",
            "bn": "তর্কে জেতার অস্ত্রও এ আয়াত নয়। মতের অমিল হলেই কেউ যদি অন্যের দিকে ফালইয়া'তূ বিশুরাকাইহিম ছুড়ে মারে, তবে ভরসা কোথায় রাখা উচিত সেই প্রশ্নকে সে খোঁচায় পরিণত করল। আল্লাহর চ্যালেঞ্জ দেওয়ার অধিকারও সে নিজের হাতে তুলে নিল। তাফসীরকারেরা আয়াতটিকে পড়েছেন দাবিদারদের নিজেদের দাবির পরীক্ষা হিসেবে। আজও এর নিরাপদ ব্যবহার সেটাই: প্রশ্নটা আগে নিজের দিকে ফেরানো, যতক্ষণ উত্তরটা আমলে কিছু বদলাতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "What I Lean On Instead",
          "bn": "আমি আসলে কিসে ভর দিই"
        },
        "p": [
          {
            "en": "Turned inward, the verse asks something uncomfortable. A believer would never call an idol a partner of Allah, yet the heart can lean on supports it never names. Lineage, a respected circle, a long record of good deeds, the standing of a teacher or a community: any of these can become what a person quietly counts on to make his end secure. None of the commentaries discusses this directly. The question still fits: do I have partners in my hope, and could I bring them forward?",
            "bn": "নিজের দিকে ফেরালে আয়াতটি এক অস্বস্তিকর প্রশ্ন তোলে। মুমিন কখনো মূর্তিকে আল্লাহর শরীক বলবে না। তবু অন্তর এমন সব ভরসায় হেলান দিতে পারে, যাদের নাম সে কখনো মুখে আনে না। বংশ, সম্মানিত মহল, নেক আমলের লম্বা হিসাব, কোনো উস্তাদ বা জামাতের মর্যাদা: এর যেকোনোটিই হয়ে উঠতে পারে সেই জিনিস, যার ভরসায় মানুষ চুপচাপ ধরে নেয় তার শেষটা ভালো হবেই। তাফসীরগুলো সরাসরি এ নিয়ে কথা বলেনি। তবু প্রশ্নটা খাটে: আমার আশায় কি কোনো শরীক আছে, আর তাদের কি আমি হাজির করতে পারব?"
          },
          {
            "en": "Each reading gives the question its own edge. If the partners are rivals beside Allah, I ask what is taking the love and fear that are His due. If they are backers of a claim, I ask whom I expect to guarantee my outcome. If they are witnesses, I ask whose good opinion of me I have mistaken for evidence before Allah. In each case the honest answer is the same: nothing besides Allah could be brought forward to make that end secure.",
            "bn": "প্রতিটি পাঠ প্রশ্নটাকে নিজের মতো করে ধারালো করে। শরীক যদি হয় আল্লাহর পাশে দাঁড় করানো প্রতিদ্বন্দ্বী, তবে আমার জিজ্ঞাসা: যে ভালোবাসা আর ভয় তাঁর হক, তা কে নিয়ে নিচ্ছে? যদি হয় দাবির জামিনদার, তবে জিজ্ঞাসা: আমার পরিণতির জামিন আমি কাকে ভেবে বসে আছি? যদি হয় সাক্ষী, তবে জিজ্ঞাসা: কার ভালো ধারণাকে আমি আল্লাহর সামনে প্রমাণ বলে ভুল করেছি? সব ক্ষেত্রে সৎ উত্তর একটাই: সেই শেষ নিশ্চিত করতে আল্লাহ ছাড়া আর কাউকে হাজির করা যায় না।"
          },
          {
            "en": "That answer is no reason for despair. The run of questions opens just after a promise Allah Himself makes in 68:34 to the righteous. Hope placed in what He has said needs no partner behind it, because it rests on His own word. The verse clears away the false supports so that the true support is left standing. To read it well is to ask, whenever confidence rises, where that confidence rests, and to move it back to Him.",
            "bn": "এ উত্তর হতাশার কারণ নয়। প্রশ্নের সারি শুরু হয় ৬৮:৩৪-এ মুত্তাকীদের প্রতি আল্লাহর নিজের দেওয়া এক প্রতিশ্রুতির ঠিক পরে। তিনি যা বলেছেন তার উপর রাখা আশার পেছনে কোনো শরীক লাগে না, কারণ সে আশা দাঁড়িয়ে আছে তাঁরই কথার উপর। আয়াত মিথ্যা ভরসাগুলো সরিয়ে দেয়, যাতে সত্য ভরসাটাই শুধু থেকে যায়। আয়াতটি ঠিকভাবে পড়া মানে, মনে আত্মবিশ্বাস জাগলেই খুঁজে দেখা তা কিসের উপর দাঁড়িয়ে, আর তা আবার তাঁর দিকে ফিরিয়ে দেওয়া।"
          }
        ]
      }
    ]
  },
  "68:42": {
    "sections": [
      {
        "h": {
          "en": "What the Day Hangs On",
          "bn": "দিনটি কোন কথার সঙ্গে জোড়া"
        },
        "p": [
          {
            "en": "Yawma yukshafu 'an saqin wa yud'awna ila s-sujudi fa-la yastati'un: the Day a shin is laid bare and they are called to prostration, but they are not able. Nine Arabic words hold three movements: something is uncovered, a call goes out, and people fail to answer it. The verse opens on a word of time, yawma, and the commentators first ask what that Day is attached to. The verse before it ended in a demand: let them bring their partners, if they are truthful (68:41).",
            "bn": "ইয়াওমা ইউকশাফু 'আন সাকিন ওয়া ইউদ'আওনা ইলাস সুজূদি ফালা ইয়াসতাতী'ঊন: যেদিন পায়ের গোছা উন্মোচিত হবে, তাদের সিজদার জন্য ডাকা হবে, কিন্তু তারা পারবে না। আরবিতে নয়টি শব্দ, তার ভেতরে তিনটি ধাপ। কিছু একটা উন্মোচিত হয়, একটা ডাক আসে, আর একদল মানুষ সাড়া দিতে পারে না। আয়াতের শুরু সময়বাচক শব্দ 'ইয়াওমা' দিয়ে। তাফসীরকারেরা তাই আগে খোঁজেন, এই দিনটি কোন কথার সঙ্গে জোড়া। আগের আয়াত শেষ হয়েছে একটি দাবিতে: তারা তাদের শরীকদের হাজির করুক, যদি সত্যবাদী হয় (৬৮:৪১)।"
          },
          {
            "en": "Al-Qurtubi allows two answers. The Day may belong to the demand in 68:41: let them bring their partners on the Day a shin is laid bare, so that the partners may intercede for them. Or an unspoken verb stands before it: mention the Day. A reciter may pause at the end of 68:41 on the second view, he says, but not on the first. Al-Baghawi relays only the first, as something that has been said. Ibn Kathir looks further back. Allah has spoken of gardens of delight for the mindful (68:34), and here He makes clear when that will be.",
            "bn": "কুরতুবী দুটি উত্তরের সুযোগ রাখেন। দিনটি ৬৮:৪১ আয়াতের দাবির সঙ্গে যুক্ত হতে পারে: যেদিন পায়ের গোছা উন্মোচিত হবে, সেদিন তারা শরীকদের হাজির করুক, যেন শরীকেরা তাদের জন্য সুপারিশ করে। অথবা এর আগে একটি ক্রিয়া ঊহ্য আছে: সেই দিনের কথা স্মরণ করুন। তিনি বলেন, দ্বিতীয় মতে তিলাওয়াতকারী ৬৮:৪১-এর শেষে থামতে পারেন, প্রথম মতে পারেন না। বাগাভী কেবল প্রথমটি এনেছেন, 'বলা হয়েছে' বলে। ইবন কাসীর তাকান আরও পেছনে। আল্লাহ মুত্তাকীদের জন্য নেয়ামতভরা জান্নাতের কথা বলেছেন (৬৮:৩৪), আর এখানে জানিয়ে দিচ্ছেন তা কবে হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hardship in the Arabs' Speech",
          "bn": "আরবদের মুখে কঠিন সময়"
        },
        "p": [
          {
            "en": "At-Tabari opens with what he attributes to a group of the Companions and the Successors: a severe matter appears. Ibn 'Abbas (RA) is the main voice, in several wordings. It is a day of war and hardship. It is a grave matter, and he points to a poet's line about war standing on a shin. It is the severe matter, dreadful in its terror, on the Day of Resurrection. Through Mujahid he calls it the hardest hour of that Day, though one chain from Mujahid has the first hour instead.",
            "bn": "তাবারী শুরু করেন একদল সাহাবী ও তাবেয়ীর কথা দিয়ে: এক কঠিন ব্যাপার প্রকাশ পাবে। এখানে প্রধান কণ্ঠ ইবন আব্বাস (রাঃ), আর তাঁর কথা এসেছে কয়েকভাবে। এটি যুদ্ধ ও কষ্টের দিন। এটি এক গুরুতর ব্যাপার, আর এর প্রমাণে তিনি এক কবির চরণ শোনান, যেখানে যুদ্ধ পায়ের গোছার উপর দাঁড়িয়েছে। এটি কিয়ামতের দিনের সেই কঠিন ব্যাপার, যার বিভীষিকা ভয়ংকর। মুজাহিদের সূত্রে তিনি একে বলেন সেদিনের সবচেয়ে কঠিন মুহূর্ত, যদিও মুজাহিদ থেকে একটি সূত্রে আছে প্রথম মুহূর্ত।"
          },
          {
            "en": "Mujahid himself says the severity and earnestness of the matter, Sa'id ibn Jubayr its severity, and Qatada a dreadful and momentous matter. At-Tabari explains the usage: the Arabs say a matter has uncovered a shin when it has turned to hardship. Al-Qurtubi traces the phrase to its origin. Someone who falls into a thing that demands effort tucks up his garment from his shin, so the shin and its uncovering were borrowed for hardship. Al-Baghawi gives a similar account from Ibn Qutayba. The idiom is met again under 75:29.",
            "bn": "মুজাহিদের নিজের কথা: ব্যাপারটির কঠোরতা ও গুরুত্ব। সাঈদ ইবন জুবাইর বলেন এর কঠোরতা, আর কাতাদা বলেন ভয়াবহ ও বিরাট এক ব্যাপার। তাবারী কথাটির ব্যবহার বুঝিয়ে দেন। কোনো ব্যাপার কঠিন হয়ে উঠলে আরবরা বলে, তা পায়ের গোছা খুলে দিয়েছে। কুরতুবী যান কথাটির গোড়ায়। যে কাজে খাটুনি লাগে, তাতে পড়লে মানুষ পায়ের গোছা থেকে কাপড় গুটিয়ে নেয়। সেখান থেকেই পায়ের গোছা আর তা খোলার কথা কষ্টের অর্থে ধার করা হয়েছে। বাগাভী ইবন কুতাইবা থেকে কাছাকাছি কথা আনেন। ৭৫:২৯ আয়াতের আলোচনায়ও এই বাগধারা এসেছে।"
          },
          {
            "en": "A second strand is less about hardship than about disclosure. In another report at-Tabari carries from Ibn 'Abbas, it is when the matter is uncovered and deeds appear, and its uncovering is the entry into the Hereafter. In ad-Dahhak's report Ibn 'Abbas recalls how people before Islam said that war had tucked up its garment from a shin, and the sense given is the Hereafter arriving and this world departing. Ar-Rabi' says the covering is taken away. So even this side is not of a single mind: some hear how hard the Day is, others what it brings into view.",
            "bn": "আরেকটি ধারায় কষ্টের চেয়ে বড় কথা প্রকাশ পাওয়া। ইবন আব্বাস থেকে তাবারীর আনা অন্য এক বর্ণনায় এটি সেই সময়, যখন ব্যাপারটি খুলে যাবে আর আমলগুলো সামনে আসবে; আর এই খুলে যাওয়া মানে আখিরাতে প্রবেশ। দাহহাকের বর্ণনায় ইবন আব্বাস মনে করিয়ে দেন, ইসলামের আগে লোকেরা বলত যুদ্ধ পায়ের গোছা থেকে কাপড় গুটিয়েছে; অর্থ দাঁড়ায় আখিরাতের আগমন আর দুনিয়ার বিদায়। রাবী বলেন, আবরণ সরিয়ে দেওয়া হবে। তাই এই পক্ষের সবাইও এক কথা বলেন না। কেউ শোনেন দিনটি কত কঠিন, কেউ শোনেন সেদিন কী সামনে আসবে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Two Sahihs Carry",
          "bn": "দুই সহীহ গ্রন্থের বর্ণনা"
        },
        "p": [
          {
            "en": "The second account comes by way of hadith. Al-Bukhari (4919) records from Abu Sa'id al-Khudri (RA) that he heard the Prophet ﷺ speak of our Lord uncovering His shin, of every believing man and woman prostrating to Him, and of those who had prostrated in this world to be seen and heard of, whose backs will not bend when they try. The published wording is given in the reflection on 68:43, so only its gist stands here. Ibn Kathir and al-Baghawi both bring this narration under 68:42 itself, and al-Muyassar quotes it in explaining the verse.",
            "bn": "দ্বিতীয় বর্ণনাটি আসে হাদিসের পথে। বুখারী (৪৯১৯) আবু সাঈদ খুদরী (রাঃ) থেকে বর্ণনা করেন, তিনি নবী ﷺ-কে বলতে শুনেছেন আমাদের রবের নিজের পায়ের গোছা উন্মোচন করার কথা, প্রত্যেক মুমিন নারী-পুরুষের তাঁকে সিজদা করার কথা, আর সেই লোকদের কথা যারা দুনিয়ায় সিজদা করত মানুষকে দেখাতে ও শোনাতে, চেষ্টা করলেও যাদের পিঠ বাঁকবে না। হাদিসটির প্রকাশিত পাঠ ৬৮:৪৩ আয়াতের আলোচনায় আছে, এখানে তাই শুধু সারকথা। ইবন কাসীর ও বাগাভী দুজনেই বর্ণনাটি এনেছেন খোদ ৬৮:৪২ আয়াতের অধীনে, আর মুয়াসসার আয়াতটি বোঝাতে গিয়ে এটি উদ্ধৃত করে।"
          },
          {
            "en": "A longer narration from Abu Sa'id stands in al-Bukhari (7439) and Muslim (183). People ask whether they will see their Lord, and the scene is part of the answer. In al-Bukhari's Arabic the phrase is again His shin. In Muslim's, which al-Baghawi transmits here with his own chain, it is fa-yukshafu 'an saq, a shin is laid bare, without the word His. The difference is reported as it stands, and nothing is built on it. Muslim's next sentence, in the published English: \"Those who used to prostrate themselves before God of their own accord would be permitted by God to prostrate themselves.\"",
            "bn": "আবু সাঈদ (রাঃ) থেকে আরও দীর্ঘ একটি বর্ণনা আছে বুখারী (৭৪৩৯) ও মুসলিমে (১৮৩)। লোকেরা জানতে চায় তারা তাদের রবকে দেখবে কি না, আর এই দৃশ্য সেই উত্তরেরই অংশ। বুখারীর আরবি পাঠে এখানেও আছে 'তাঁর পায়ের গোছা'। মুসলিমের পাঠটি বাগাভী এখানে নিজের সনদে এনেছেন। সেখানে আছে 'ফা-ইউকশাফু 'আন সাক', পায়ের গোছা উন্মোচিত হবে; 'তাঁর' শব্দটি নেই। পার্থক্যটি যেমন আছে তেমনই জানানো হলো, এর উপর কিছু দাঁড় করানো হচ্ছে না। মুসলিমের বর্ণনায় এর পরের বাক্যটি: \"যারা নিজের ইচ্ছায় আল্লাহকে সিজদা করত, আল্লাহ তাদের সিজদা করার অনুমতি দেবেন।\""
          },
          {
            "en": "Another narration uses the verse's own words, though none of the commentaries read here attaches it to 68:42. In Muslim (2940), 'Abdullah ibn 'Amr (RA) relates a long report from the Prophet ﷺ on the last days. One clause on the Day of rising, in the published English: \"that would be the day which would make the children old because of its terror and that would be the day about which it has been said: 'On the day when the shank would be uncovered'.\" It names the Day by this phrase and does not explain it.",
            "bn": "আরেকটি বর্ণনায় এ আয়াতের নিজের শব্দই এসেছে, যদিও এখানে পড়া কোনো তাফসীর সেটিকে ৬৮:৪২-এর সঙ্গে জোড়েনি। মুসলিমে (২৯৪০) আবদুল্লাহ ইবন আমর (রাঃ) শেষ যুগ নিয়ে নবী ﷺ থেকে এক দীর্ঘ হাদিস বর্ণনা করেন। পুনরুত্থানের দিন সম্পর্কে তার একটি অংশ: \"সেটিই সেই দিন, যার বিভীষিকা শিশুদের বৃদ্ধ করে দেবে, আর সেটিই সেই দিন যার সম্পর্কে বলা হয়েছে: 'যেদিন পায়ের গোছা উন্মোচিত হবে'।\" হাদিসটি এই কথা দিয়ে দিনটির পরিচয় দেয়, কথাটির কোনো ব্যাখ্যা যোগ করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Accounts, Often Side by Side",
          "bn": "পাশাপাশি রাখা দুই বর্ণনা"
        },
        "p": [
          {
            "en": "The commentaries do not divide neatly. Ibn Kathir first explains the verse as the Day of Resurrection with its terrors, earthquakes and trials, then quotes al-Bukhari's narration, then gives the reports from Ibn 'Abbas on hardship. At-Tabari begins with hardship, then transmits long narrations from 'Abdullah, Abu Hurayra and Abu Sa'id (RA) in which a shin is uncovered and the believers fall in prostration, and ends with the Arab usage. Al-Baghawi sets the severe matter first and the two Sahihs after it. None of the three says that one account cancels the other.",
            "bn": "তাফসীরগুলো পরিষ্কার দুই ভাগে ভাগ হয়ে যায়নি। ইবন কাসীর প্রথমে আয়াতটিকে বোঝান কিয়ামতের দিন হিসেবে, তার বিভীষিকা, ভূকম্পন আর পরীক্ষাসহ। এরপর আনেন বুখারীর হাদিস, তারপর কষ্টের অর্থে ইবন আব্বাসের বর্ণনাগুলো। তাবারী শুরু করেন কষ্টের অর্থ দিয়ে। পরে আবদুল্লাহ, আবু হুরাইরা ও আবু সাঈদ (রাঃ) থেকে দীর্ঘ বর্ণনা আনেন, যেখানে পায়ের গোছা উন্মোচিত হয় আর মুমিনেরা সিজদায় লুটিয়ে পড়ে। শেষে ফেরেন আরবদের ব্যবহারে। বাগাভী আগে রাখেন কঠিন ব্যাপারের অর্থ, পরে দুই সহীহের বর্ণনা। তিনজনের কেউ বলেন না যে একটি বর্ণনা অন্যটিকে বাতিল করে।"
          },
          {
            "en": "Others speak more directly. As-Sa'di says that shocks and terrors beyond imagining are laid open, that the Creator comes to judge between His servants, and that He uncovers His noble shin, which nothing resembles. Al-Muyassar says the matter grows severe, and then speaks of the shin in almost the same words as as-Sa'di. Al-Qurtubi takes up what is narrated about Allah uncovering His shin and says that He is exalted above limbs and parts, and above being uncovered and covered. Its meaning, he says, is that He uncovers what is mighty of His affair.",
            "bn": "অন্যরা আরও সোজাসুজি বলেন। সাদী বলেন, সেদিন কল্পনারও বাইরের কম্পন ও বিভীষিকা প্রকাশ পাবে, সৃষ্টিকর্তা আসবেন বান্দাদের মধ্যে ফয়সালা করতে, আর তিনি উন্মোচন করবেন তাঁর সম্মানিত পায়ের গোছা, যার মতো কিছুই নেই। মুয়াসসার বলে, ব্যাপার কঠিন হয়ে উঠবে; এরপর পায়ের গোছার কথা বলে প্রায় সাদীর ভাষাতেই। আল্লাহ নিজের পায়ের গোছা উন্মোচন করবেন বলে যা বর্ণিত হয়েছে, কুরতুবী তা নিয়ে বলেন, আল্লাহ অঙ্গ ও অংশ থেকে ঊর্ধ্বে, খোলা বা ঢাকা পড়া থেকেও ঊর্ধ্বে। তাঁর মতে এর অর্থ, আল্লাহ তাঁর ব্যাপারের যা মহান, তা প্রকাশ করবেন।"
          },
          {
            "en": "These are the commentators' own words, set down with their names. This reflection does not choose between them, and it offers no account of how. At-Tabari, al-Qurtubi and Ibn Kathir also relay a report from Abu Musa (RA), raised to the Prophet ﷺ, explaining this phrase. In at-Tabari's chain it passes through an unnamed freedman of 'Umar ibn 'Abd al-'Aziz, and Ibn Kathir remarks on the unnamed man. It is only mentioned here, and nothing rests on it.",
            "bn": "এগুলো তাফসীরকারদের নিজেদের কথা, যাঁর যাঁর নামসহ তুলে ধরা হলো। এ আলোচনা কোনো একটিকে বেছে নেয় না, কেমন করে তা হবে সে কথাও বলে না। এই কথাটির ব্যাখ্যায় আবু মূসা (রাঃ) থেকে নবী ﷺ পর্যন্ত পৌঁছানো একটি বর্ণনাও তাবারী, কুরতুবী ও ইবন কাসীর এনেছেন। তাবারীর সনদে সেটি এসেছে উমর ইবন আবদুল আযীযের এক মুক্তদাসের মাধ্যমে, যার নাম বলা হয়নি। ইবন কাসীরও এই নামহীন ব্যক্তির কথা উল্লেখ করেন। এখানে শুধু উল্লেখ করা হলো; এর উপর কিছু নির্ভর করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Readings Left Without a Name",
          "bn": "কার কথা, বলা হয়নি"
        },
        "p": [
          {
            "en": "Al-Qurtubi gathers several more readings, each opened only with wa qila, it has been said. In one, the saq of a thing is the base it stands on, like the trunk of a tree or the leg of a person, so this is the Day when the root of the matter is laid bare and the truths of things appear. In another it is the shin of Hell, and in another the shin of the Throne. He names no one for these and does not argue for them.",
            "bn": "কুরতুবী আরও কয়েকটি মত জড়ো করেন, প্রতিটির শুরুতে শুধু 'ওয়া কীলা', বলা হয়েছে। একটি মতে কোনো জিনিসের 'সাক' হলো তার মূল, যার উপর সে দাঁড়িয়ে থাকে, যেমন গাছের কাণ্ড বা মানুষের পা। তখন অর্থ দাঁড়ায়, সেদিন ব্যাপারের গোড়াটা খুলে যাবে আর সবকিছুর আসল রূপ প্রকাশ পাবে। আরেক মতে এটি জাহান্নামের সাক, অন্য মতে আরশের সাক। এসব মত কার, তিনি তা বলেননি, পক্ষে যুক্তিও দেননি।"
          },
          {
            "en": "One of them moves the scene into this life. The time meant is when a person's term draws near and the body weakens: the sick man uncovers his shin to see how weak it has become, the muezzin calls him to prayer, and he cannot rise and go out. No other commentary read here gives this reading; they place the verse on the Day of Resurrection. Nor is it blame of the sick, since it describes only a body that has lost its strength.",
            "bn": "একটি মত দৃশ্যটিকে নিয়ে আসে এই জীবনে। এখানে সেই সময়ের কথা, যখন মানুষের আয়ু ফুরিয়ে আসে আর শরীর দুর্বল হয়ে পড়ে। অসুস্থ মানুষটি পায়ের গোছার কাপড় সরিয়ে দেখে তা কতটা দুর্বল হয়েছে, মুয়াজ্জিন নামাজে ডাকে, আর সে উঠে বেরোতে পারে না। এখানে পড়া আর কোনো তাফসীরে এই মত নেই, সেগুলো আয়াতটিকে কিয়ামতের দিনেই রাখে। একে অসুস্থ মানুষের প্রতি দোষারোপ হিসেবেও শোনা চলে না, কারণ এতে শুধু শক্তি হারানো এক শরীরের কথা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Call With No Caller Named",
          "bn": "ডাক আছে, কে ডাকছে বলা নেই"
        },
        "p": [
          {
            "en": "Wa yud'awna ila s-sujud: and they are called to prostration. The verse does not say who calls. At-Tabari gives the sentence an unexpected subject: the uncovering of the shin itself calls them to prostrate to Allah. As-Sa'di keeps an order of events. The creatures see of the majesty and greatness of Allah what cannot be put into words, and then, at that moment, they are called to prostrate to Him. In both, the call comes out of what has just been shown.",
            "bn": "ওয়া ইউদ'আওনা ইলাস সুজূদ: আর তাদের সিজদার জন্য ডাকা হবে। কে ডাকবে, আয়াতে তা বলা নেই। তাবারীর বাক্যে কর্তা হয়ে আসে এমন কিছু, যা সহজে মাথায় আসে না: পায়ের গোছা উন্মোচিত হওয়াটাই তাদের ডাকবে আল্লাহকে সিজদা করতে। সাদী ঘটনার একটা ক্রম রাখেন। সৃষ্টিকুল আল্লাহর এমন মহিমা ও বড়ত্ব দেখবে যা ভাষায় প্রকাশ করা যায় না, আর ঠিক তখনই তাদের ডাকা হবে তাঁকে সিজদা করতে। দুজনের কথাতেই ডাকটা আসে সদ্য দেখা দৃশ্যের ভেতর থেকে।"
          },
          {
            "en": "Some answer it. Those who prostrate then, as-Sa'di says, are the believers who used to prostrate to Allah, willingly and by choice. The same words, called to prostration, return in the next verse for invitations that reached people in this world, and what those were is discussed under 68:43. One of at-Tabari's reports from 'Abdullah joins the two times. The hypocrites are left behind, and the answer given them echoes the next verse: the call had reached them while they were sound.",
            "bn": "কেউ কেউ সাড়া দেবে। সাদী বলেন, তখন সিজদা করবে সেই মুমিনরা, যারা আল্লাহকে সিজদা করত স্বেচ্ছায়, নিজের পছন্দে। 'সিজদার জন্য ডাকা' কথাটি পরের আয়াতে আবার আসে দুনিয়ায় পাওয়া ডাকের অর্থে; সে ডাক কী ছিল, তার আলোচনা আছে ৬৮:৪৩-এ। আবদুল্লাহ থেকে তাবারীর একটি বর্ণনা দুই সময়কে মিলিয়ে দেয়। মুনাফিকরা পেছনে রয়ে যাবে, আর তাদের দেওয়া জবাবে পরের আয়াতেরই প্রতিধ্বনি: সুস্থ থাকতেই তাদের কাছে ডাক পৌঁছেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Trying, and Still Unable",
          "bn": "চেষ্টা আছে, সাধ্য নেই"
        },
        "p": [
          {
            "en": "Fa-la yastati'un: but they are not able. At-Tabari glosses it with another word for lacking the power to do a thing. The verse does not say that they refuse. As-Sa'di says they go to prostrate and cannot, and the narration in al-Bukhari also speaks of a person who tries. Al-Baghawi and as-Sa'di liken their backs to the horns of cattle, and a report from 'Abdullah in at-Tabari says it is as if skewers were in them.",
            "bn": "ফালা ইয়াসতাতী'ঊন: কিন্তু তারা পারবে না। তাবারী এর অর্থ করেন আরেকটি শব্দে, যার মানে কোনো কাজের সাধ্য না থাকা। আয়াত বলছে না যে তারা অস্বীকার করবে। সাদী বলেন, তারা সিজদা করতে যাবে কিন্তু পারবে না। বুখারীর বর্ণনাতেও এমন মানুষের কথা আছে, যে চেষ্টা করে। বাগাভী ও সাদী তাদের পিঠের তুলনা দেন গরুর শিংয়ের সঙ্গে। তাবারীতে আবদুল্লাহর এক বর্ণনায় আছে, পিঠের ভেতর যেন লোহার শিক গাঁথা।"
          },
          {
            "en": "Who are they? The verse says only they. Al-Baghawi says the disbelievers and the hypocrites. Ibrahim, in at-Tabari, speaks of the disbeliever, whose back hardens into a single bone. The reports from Ibn Mas'ud there name the hypocrites, and as-Sa'di says the wicked, the hypocrites. Abu Sa'id's narration in al-Bukhari describes them by something they did: they prostrated in this world to be seen and to be heard of. So the answers run from open denial to a prostration performed for an audience.",
            "bn": "তারা কারা? আয়াতে শুধু 'তারা'। বাগাভী বলেন, কাফির ও মুনাফিকরা। তাবারীতে ইবরাহীম বলেন কাফিরের কথা, যার পিঠ শক্ত হয়ে একটিমাত্র হাড় হয়ে যাবে। সেখানে ইবন মাসউদের বর্ণনাগুলোতে আছে মুনাফিকদের কথা, আর সাদী বলেন পাপাচারী মুনাফিকরা। বুখারীতে আবু সাঈদের হাদিস তাদের চেনায় একটি কাজ দিয়ে: দুনিয়ায় তারা সিজদা করত মানুষকে দেখাতে ও শোনাতে। তাই উত্তরগুলো ছড়িয়ে আছে প্রকাশ্য অস্বীকার থেকে দর্শকের জন্য করা সিজদা পর্যন্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a List to Fill In",
          "bn": "কারও নাম বসানোর জায়গা নয়"
        },
        "p": [
          {
            "en": "This has to be said plainly. The verse describes people on the Day of Resurrection who are called to prostrate and cannot. It licenses nothing against any living person or community. It does not let anyone say which neighbour, which worshipper in the next row or which group will be standing there. Prostrating to be seen is a matter of intention, and Allah alone knows what is in a heart. A back that cannot bend in this life is no sign either. Illness, age and disability are not what this verse is speaking of.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি কিয়ামতের দিনের এমন কিছু মানুষের বর্ণনা দেয়, যাদের সিজদার জন্য ডাকা হবে কিন্তু তারা পারবে না। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুরই অনুমতি দেয় না। কোন প্রতিবেশী, পাশের কাতারের কোন মুসল্লি বা কোন দল সেদিন দাঁড়িয়ে থাকবে, তা বলার অধিকার কাউকে দেয় না। লোক দেখানোর ব্যাপারটা নিয়তের, আর মনের খবর জানেন শুধু আল্লাহ। এই জীবনে কারও পিঠ না বাঁকাও কোনো কিছুর আলামত নয়। অসুস্থতা, বার্ধক্য বা প্রতিবন্ধিতার কথা এ আয়াত বলছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "While the Back Still Bends",
          "bn": "পিঠ যতদিন নোয়"
        },
        "p": [
          {
            "en": "A reader can leave the scholars' difference with the scholars and still be stopped by the last words. On an ordinary day no one thinks of prostration as an ability. We think of it as a duty, or a habit, or something to fit in before the next task. The verse shows a Day when it is a thing people reach for and do not have. Seen from there, this evening's prayer looks different. The knees fold, the forehead finds the floor, and that is a gift.",
            "bn": "আলেমদের মতভেদ আলেমদের হাতে রেখেও পাঠক আয়াতের শেষ কথাটায় এসে থমকে যেতে পারেন। সাধারণ দিনে সিজদাকে কেউ সামর্থ্য বলে ভাবে না। আমরা ভাবি দায়িত্ব, অভ্যাস, কিংবা পরের কাজের আগে সেরে ফেলার মতো কিছু। আয়াত এমন এক দিন দেখায়, যখন মানুষ সিজদার দিকে হাত বাড়াবে কিন্তু নাগাল পাবে না। সেখান থেকে তাকালে আজ সন্ধ্যার নামাজটা অন্যরকম লাগে। হাঁটু ভাঁজ হয়, কপাল মেঝে ছোঁয়, আর এটাই নেয়ামত।"
          },
          {
            "en": "The narration adds the question of who it is for. Few people are free of the wish to be thought well of, and the cure is not to stop praying where people can see. It is to have some prostration that no one will ever hear about: two rak'at in a dark room, or a longer stay on the ground when the house is asleep. Whoever keeps a little of it has somewhere to return to when the public prayer begins to feel like a performance, and can ask Allah to make the one as sincere as the other.",
            "bn": "হাদিসটি আরেকটা প্রশ্ন যোগ করে: সিজদাটা কার জন্য? মানুষ আমাকে ভালো ভাবুক, এই ইচ্ছা থেকে মুক্ত মানুষ কমই আছে। এর চিকিৎসা লোকের সামনে নামাজ ছেড়ে দেওয়া নয়। চিকিৎসা হলো এমন কিছু সিজদা রাখা, যার কথা কেউ কোনোদিন জানবে না: অন্ধকার ঘরে দুই রাকাত, কিংবা বাড়ির সবাই ঘুমালে মাটিতে একটু বেশি সময় থাকা। যে এর সামান্যও ধরে রাখে, লোকের সামনের নামাজ যখন অভিনয়ের মতো লাগে, তখন তার ফেরার একটা জায়গা থাকে। সে আল্লাহর কাছে চাইতে পারে, প্রকাশ্য নামাজটাও যেন গোপনটার মতো খাঁটি হয়।"
          }
        ]
      }
    ]
  },
  "68:43": {
    "sections": [
      {
        "h": {
          "en": "Eyes Kept on the Ground",
          "bn": "মাটিতে আটকে থাকা চোখ"
        },
        "p": [
          {
            "en": "The previous verse, 68:42, ends with a people who are invited to prostration and are not able to. This verse, eleven Arabic words long, describes their faces at that moment: khashi'atan absaruhum, their eyes humbled; tarhaquhum dhillah, humiliation covering them. Then it turns back to the life they have left: wa qad kanu yud'awna ila al-sujud wa hum salimun, and they used to be invited to prostration while they were sound. The article stays with these eleven words and leaves the previous verse to its own place.",
            "bn": "আগের আয়াত ৬৮:৪২ শেষ হয়েছে এমন একদল মানুষের কথায়, যাদের সিজদার দিকে ডাকা হয় অথচ তারা পারে না। ১১ শব্দের এই আয়াত সেই মুহূর্তে তাদের চেহারার বর্ণনা দেয়। খাশিআতান আবসারুহুম: তাদের দৃষ্টি অবনত। তারহাকুহুম যিল্লাহ: অপমান তাদের ঢেকে ফেলছে। এরপর আয়াত ফিরে যায় ফেলে আসা জীবনের দিকে। ওয়া কাদ কানূ ইউদআওনা ইলাস সুজূদি ওয়া হুম সালিমূন: তারা যখন সুস্থ ছিল, তখন তাদের সিজদার দিকে ডাকা হতো। এ লেখা এই ১১টি শব্দের ভেতরেই থাকবে। আগের আয়াতের আলোচনা থাকুক তার নিজের জায়গায়।"
          },
          {
            "en": "Al-Qurtubi glosses khashi'ah in two words, dhalilah mutawadi'ah: abased and lowered. He adds a note on the grammar: the word is in the accusative as a hal, a description of their state at that moment. The Muyassar draws the picture more fully. Their eyes are munkasirah, broken, and they do not raise them. Ibn Kathir places the scene in the abode of the Hereafter and gives its cause in a phrase: because of their crimes and their arrogance in this world.",
            "bn": "কুরতুবী খাশিআহ শব্দের ব্যাখ্যা দেন দুই শব্দে: যালীলাহ মুতাওয়াদিআহ, অর্থাৎ লাঞ্ছিত ও নত। ব্যাকরণের একটা কথাও তিনি যোগ করেন। শব্দটি মানসূব হয়েছে হাল হিসেবে, মানে সেই মুহূর্তে তাদের অবস্থা কেমন, তার বর্ণনা। মুয়াসসার ছবিটা আরও পরিষ্কার করে। তাদের চোখ মুনকাসিরাহ, ভেঙে পড়া, তারা তা উপরে তোলে না। ইবন কাসীর দৃশ্যটি রাখেন আখিরাতের জগতে। কারণও বলে দেন এক কথায়: দুনিয়াতে তাদের অপরাধ আর অহংকারের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "A Disgrace That Overtakes",
          "bn": "যে অপমান ছেয়ে ফেলে"
        },
        "p": [
          {
            "en": "For tarhaquhum dhillah, at-Tabari uses the verb taghshahum: a humiliation from the punishment of Allah covers them over. The Muyassar keeps the same verb and strengthens the noun, a severe humiliation from Allah's punishment. Al-Baghawi names what the humiliation is made of: dhull al-nadamah wa al-hasrah, the abasement of regret and bitter sorrow. Each reading keeps the picture of something that comes over them from outside and stays, and none of the three says they can shake it off.",
            "bn": "তারহাকুহুম যিল্লাহ বোঝাতে তাবারী ব্যবহার করেন তাগশাহুম ক্রিয়া: আল্লাহর আযাব থেকে আসা এক অপমান তাদের ঢেকে ফেলে। মুয়াসসার একই ক্রিয়া রাখে, তবে বিশেষ্যটাকে আরও ভারী করে: আল্লাহর আযাবের কঠিন অপমান। বাগাভী বলে দেন অপমানটা কিসের তৈরি: যুল্লুন নাদামাতি ওয়াল হাসরাহ, অনুশোচনা আর গভীর আক্ষেপের লাঞ্ছনা। তিনটি ব্যাখ্যাতেই ছবিটা এক। কিছু একটা বাইরে থেকে তাদের উপর নেমে আসে আর থেকে যায়। তিনজনের কেউই বলেন না যে তারা তা ঝেড়ে ফেলতে পারবে।"
          },
          {
            "en": "Al-Baghawi and al-Qurtubi both set the scene against the believers beside them. Al-Baghawi writes that the believers raise their heads from prostration with faces whiter than snow, while the faces of the disbelievers and the hypocrites turn black. Al-Qurtubi gives the same contrast and adds that those faces darken until they are blacker than pitch. He then notes, in his own voice, that the meaning of the narrations of Abu Musa and Ibn Mas'ud is established in Sahih Muslim through the hadith of Abu Sa'id al-Khudri and others.",
            "bn": "বাগাভী ও কুরতুবী দুজনেই দৃশ্যটি দাঁড় করান পাশের মুমিনদের সঙ্গে মিলিয়ে। বাগাভী লেখেন, মুমিনরা সিজদা থেকে মাথা তোলে, তাদের চেহারা বরফের চেয়েও সাদা। আর কাফির ও মুনাফিকদের চেহারা কালো হয়ে যায়। কুরতুবীও একই তুলনা দেন, আর যোগ করেন যে সেই চেহারাগুলো কালো হতে হতে আলকাতরার চেয়েও কালো হয়ে যায়। তারপর তিনি নিজের কথায় বলেন, আবু মূসা (রাঃ) ও ইবন মাসঊদ (রাঃ)-এর বর্ণনার অর্থ সহীহ মুসলিমে আবু সাঈদ খুদরী (রাঃ) ও অন্যদের হাদিস দিয়ে প্রমাণিত।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Invitation Was",
          "bn": "দাওয়াতটা কিসের ছিল"
        },
        "p": [
          {
            "en": "Wa qad kanu yud'awna ila al-sujud: and they used to be invited to prostration. Qatada, in at-Tabari, says only that this was in this world. At-Tabari's own wording keeps it general: in this world they were called to prostrate to Him. Then he records a second view with the words wa qad qila, and it has been said: the prostration here is al-salah al-maktubah, the obligatory prayer. He gives it from Ibrahim at-Taymi by two chains, and from Sa'id ibn Jubayr, who says the man hears the caller to the obligatory prayer and does not answer him.",
            "bn": "ওয়া কাদ কানূ ইউদআওনা ইলাস সুজূদ: আর তাদের সিজদার দিকে ডাকা হতো। তাবারীর বর্ণনায় কাতাদা শুধু এটুকু বলেন যে এ ডাক ছিল দুনিয়াতে। তাবারী নিজের কথায় বিষয়টা সাধারণ রাখেন: দুনিয়াতে তাদের ডাকা হতো তাঁকে সিজদা করতে। তারপর ওয়া কাদ কীলা, অর্থাৎ 'বলা হয়েছে' কথাটি দিয়ে তিনি আরেকটি মত আনেন। এখানে সিজদা মানে আসসালাতুল মাকতূবাহ, ফরজ নামাজ। এ মত তিনি ইবরাহীম আত-তাইমী থেকে দুটি সনদে আনেন, আর আনেন সাঈদ ইবন জুবাইর থেকেও। সাঈদ বলেন, লোকটি ফরজ নামাজের দিকে আহ্বানকারীর ডাক শোনে, কিন্তু তার ডাকে সাড়া দেয় না।"
          },
          {
            "en": "Al-Baghawi and al-Qurtubi carry the same two names with sharper detail. Ibrahim at-Taymi, in their wording, means the call by the adhan and the iqamah; al-Baghawi has him name the obligatory prayer, and al-Qurtubi adds that they refuse it. Sa'id ibn Jubayr says they used to hear hayya 'ala al-falah, come to success, and did not answer. Al-Qurtubi then records one more view under wa qila: the invitation is the legal charge laid on them by the Shari'ah. He judges that the meanings are close to one another.",
            "bn": "বাগাভী ও কুরতুবীও এই দুটি নাম আনেন, তবে আরও খুঁটিনাটিসহ। তাঁদের ভাষ্যে ইবরাহীম আত-তাইমীর কথা হলো আযান ও ইকামতের ডাক। বাগাভী তাঁর মুখে ফরজ নামাজের নাম আনেন, আর কুরতুবী যোগ করেন যে তারা তা প্রত্যাখ্যান করত। সাঈদ ইবন জুবাইর বলেন, তারা হাইয়া আলাল ফালাহ, সফলতার দিকে এসো, শুনত, তবু সাড়া দিত না। কুরতুবী এরপর ওয়া কীলা বলে আরেকটি মত লেখেন: দাওয়াত মানে শরীয়তের পক্ষ থেকে তাদের উপর চাপানো দায়িত্ব। তাঁর বিচারে এসব অর্থ একটা আরেকটার কাছাকাছি।"
          },
          {
            "en": "The Muyassar and as-Sa'di give the widest frame. The Muyassar says they were called in this world to prayer for Allah and to His worship. As-Sa'di says they were called to prostration to Allah, to His oneness and to His worship. So the sources set out a range: prostration to Allah in general, the obligatory prayer, the call of the adhan and iqamah, the legal charge, and worship with tawhid. Al-Qurtubi calls the meanings close, and none of the commentators here sets one against another; this article does not choose among them either.",
            "bn": "সবচেয়ে বড় পরিসরে কথা বলেন মুয়াসসার ও সা'দী। মুয়াসসার বলে, দুনিয়াতে তাদের ডাকা হতো আল্লাহর জন্য নামাজের দিকে, তাঁর ইবাদতের দিকে। সা'দী বলেন, তাদের ডাকা হতো আল্লাহকে সিজদা করতে, তাঁর তাওহিদ ও ইবাদতের দিকে। ফলে উৎসগুলো কয়েকটি অর্থ সামনে রাখে। সাধারণভাবে আল্লাহকে সিজদা, ফরজ নামাজ, আযান ও ইকামতের ডাক, শরীয়তের দায়িত্ব, আর তাওহিদসহ ইবাদত। কুরতুবী অর্থগুলোকে কাছাকাছি বলেন। এখানকার কোনো তাফসীরকার একটিকে আরেকটির বিপক্ষে দাঁড় করান না। এ লেখাও তাদের মধ্যে কোনোটি বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Sound When the Call Came",
          "bn": "ডাক যখন আসত, তারা সুস্থ"
        },
        "p": [
          {
            "en": "Wa hum salimun: while they were sound. The commentators fill the word with health and ability. Al-Qurtubi glosses it mu'afun asihha', kept in wellbeing and healthy. Al-Baghawi says asihha', healthy, and adds fa la ya'tunahu: and still they did not come to it. The Muyassar pairs the two halves, asihha' qadiruna 'alayha, healthy and able to do it, and then states the outcome: they did not prostrate, out of self-importance and arrogance. As-Sa'di says la 'illata fihim, there was no ailment in them.",
            "bn": "ওয়া হুম সালিমূন: তারা তখন সুস্থ। তাফসীরকারেরা শব্দটি ভরে দেন সুস্থতা আর সামর্থ্যের অর্থে। কুরতুবী বলেন মুআফূনা আসিহহা, নিরাপদে থাকা ও সুস্থ। বাগাভী বলেন আসিহহা, সুস্থ, আর যোগ করেন ফালা ইয়াতূনাহু: তবুও তারা সেদিকে আসত না। মুয়াসসার দুটি দিক একসঙ্গে বলে, আসিহহা কাদিরূনা আলাইহা, সুস্থ এবং তা করতে সক্ষম। তারপর পরিণতিটাও জানায়: নিজেদের বড় ভাবা আর অহংকারের কারণে তারা সিজদা করত না। সা'দী বলেন, লা ইল্লাতা ফীহিম, তাদের মধ্যে কোনো রোগ বা অক্ষমতা ছিল না।"
          },
          {
            "en": "At-Tabari reads the word as the absence of any obstacle: nothing prevented them and no barrier came between them and prostration. Ibn Kathir joins the two words together, ma'a sihhatihim wa salamatihim, with their health and their soundness, they refused. The report from Ibn 'Abbas in at-Tabari, through 'Ali ibn Abi Talha, gives the word a different colour. They used to be called in this world while they were aminun, safe and secure, and today, he says, He calls them while they are afraid.",
            "bn": "তাবারী শব্দটা পড়েন যেকোনো বাধার অনুপস্থিতি হিসেবে। কোনো কিছু তাদের আটকায়নি, তাদের আর সিজদার মাঝে কোনো দেয়ালও দাঁড়ায়নি। ইবন কাসীর দুটি শব্দ পাশাপাশি রাখেন, মাআ সিহহাতিহিম ওয়া সালামাতিহিম: নিজেদের সুস্থতা আর নিরাপত্তা নিয়েই তারা অস্বীকৃতি জানিয়েছিল। তাবারীতে আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ)-এর যে বর্ণনা, তা শব্দটাকে একটু ভিন্ন রঙ দেয়। দুনিয়াতে তাদের যখন ডাকা হতো, তারা ছিল আমিনূন, নিরাপদ ও নিশ্চিন্ত। আর আজ, তিনি বলেন, তিনি তাদের ডাকছেন যখন তারা ভীত।"
          },
          {
            "en": "The readings do not pull against each other. Health of body, the ability to act, the lack of any hindrance and the safety of ordinary days are all ways the sources describe one condition: the call reached them at a time when answering it was within reach. The contrast at-Tabari records from Ibn 'Abbas sets that condition against the Day itself, when the same people are afraid and their eyes are lowered. The verse puts the two times side by side and lets the listener see the distance between them.",
            "bn": "এই ব্যাখ্যাগুলো একটা আরেকটার বিরুদ্ধে যায় না। শরীরের সুস্থতা, কাজ করার সামর্থ্য, কোনো বাধা না থাকা, স্বাভাবিক দিনের নিরাপত্তা, সবই একটা অবস্থার কথা বলে। ডাক তাদের কাছে পৌঁছেছিল এমন সময়ে, যখন সাড়া দেওয়া তাদের হাতের নাগালে ছিল। তাবারী ইবন আব্বাস (রাঃ) থেকে যে তুলনা আনেন, তা এই অবস্থাকে দাঁড় করায় সেই দিনের বিপরীতে, যেদিন একই মানুষগুলো ভীত আর তাদের চোখ নিচু। আয়াত দুই সময়কে পাশাপাশি রাখে। মাঝখানের দূরত্বটা শ্রোতা নিজেই দেখে নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Sources Name Here",
          "bn": "উৎসগুলো এখানে কাদের কথা বলে"
        },
        "p": [
          {
            "en": "The commentators do not draw the circle in the same place. Ibn 'Abbas, in the report at-Tabari gives, says plainly: hum al-kuffar, they are the disbelievers. Ibn Kathir names two groups, saying that no one of the disbelievers or the hypocrites will be able to prostrate, and al-Baghawi and al-Qurtubi likewise speak of the faces of the disbelievers and the hypocrites. The Muyassar and as-Sa'di describe the people by what they did: they were called while sound and turned away in arrogance.",
            "bn": "তাফসীরকারেরা সবাই একই জায়গায় সীমারেখা টানেন না। তাবারীর আনা বর্ণনায় ইবন আব্বাস (রাঃ) সোজা বলেন: হুমুল কুফফার, তারা কাফির। ইবন কাসীর দুটি দলের নাম নেন। তাঁর ভাষায়, কাফির বা মুনাফিকদের কেউই সিজদা করতে পারবে না। বাগাভী ও কুরতুবীও কাফির ও মুনাফিকদের চেহারার কথা বলেন। মুয়াসসার ও সা'দী মানুষগুলোর পরিচয় দেন তাদের কাজ দিয়ে। সুস্থ অবস্থায় তাদের ডাকা হয়েছিল, আর তারা অহংকারে মুখ ফিরিয়ে নিয়েছিল।"
          },
          {
            "en": "A different line comes from Ka'b al-Ahbar, quoted by both al-Baghawi and al-Qurtubi: by Allah, this verse was revealed only about those who stay away from the congregations. Al-Qurtubi follows it by pointing back to his discussion in Surat al-Baqarah on the obligation of congregational prayer. The sources therefore hold two readings side by side, one that names the disbelievers and hypocrites and one, from Ka'b, that ties the verse to those absent from congregational prayer. Both are kept here with their names, and neither is ruled on.",
            "bn": "ভিন্ন একটি কথা আসে কা'ব আল-আহবার থেকে, যা বাগাভী ও কুরতুবী দুজনেই উদ্ধৃত করেন। তিনি বলেন, আল্লাহর কসম, এ আয়াত নাজিল হয়েছে কেবল তাদের ব্যাপারে, যারা জামাআত থেকে পিছিয়ে থাকে। কুরতুবী এরপর পাঠককে ফিরিয়ে দেন সূরা বাকারায় তাঁর নিজের আলোচনার দিকে, যেখানে জামাআতে নামাজের আবশ্যকতার কথা আছে। ফলে উৎসগুলোতে দুটি পাঠ পাশাপাশি রয়েছে। একটি কাফির ও মুনাফিকদের নাম নেয়। কা'বের অন্যটি আয়াতকে জুড়ে দেয় জামাআতে অনুপস্থিতদের সঙ্গে। দুটিই এখানে রাখা হলো নামসহ, কোনোটির পক্ষে রায় না দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Refusal Met by Inability",
          "bn": "অস্বীকারের জবাবে অক্ষমতা"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the verse as a reversal: fa 'uqibu bi-naqidi ma kanu 'alayh, they were punished with the opposite of what they had been. They were arrogant, so humiliation covers them; they refused to prostrate when healthy, so they are unable to prostrate in the Hereafter. As-Sa'di frames the same correspondence from the other side. He calls it a recompense min jins 'amalihim, of the same kind as their deed: they did not bend when they could, and on that Day they cannot bend.",
            "bn": "ইবন কাসীর আয়াতটিকে পড়েন উল্টে যাওয়ার ছবি হিসেবে: ফাউকিবূ বিনাকীদি মা কানূ আলাইহ, তারা যে অবস্থায় ছিল, তার বিপরীত দিয়েই তাদের শাস্তি দেওয়া হলো। তারা অহংকার করেছিল, তাই অপমান তাদের ঢেকে ফেলে। সুস্থ থাকতে তারা সিজদা করতে রাজি হয়নি, তাই আখিরাতে সিজদা করতে পারবে না। সা'দী একই মিলটা দেখেন অন্য দিক থেকে। তাঁর ভাষায় এ প্রতিফল মিন জিনসি আমালিহিম, তাদের কাজেরই জাতের। যখন পারত, তখন তারা নোয়ায়নি। সেদিন তারা নুইতে পারবে না।"
          },
          {
            "en": "The report from Ibn 'Abbas in at-Tabari goes further. Allah, he says, came between the people of shirk and obedience to Him in both worlds. In this world, the verse 11:20 says of them that they were not able to hear and they did not see. In the Hereafter, he quotes the words that join 68:42 to this verse: so they are not able, their eyes humbled. Ma'arif al-Qur'an, covering this stretch of the surah, presents these verses as a description of the horrors of the Day of Judgment and the punishment of the evil ones.",
            "bn": "তাবারীতে ইবন আব্বাস (রাঃ)-এর বর্ণনা আরও এক ধাপ এগোয়। তিনি বলেন, আল্লাহ শিরককারীদের আর তাঁর আনুগত্যের মাঝে দুই জগতেই আড়াল তৈরি করে দিয়েছেন। দুনিয়ার ব্যাপারে ১১:২০ আয়াত তাদের সম্পর্কে বলে, তারা শুনতে পারত না, আর তারা দেখত না। আখিরাতের ব্যাপারে তিনি উদ্ধৃত করেন সেই শব্দগুলো, যা ৬৮:৪২ আয়াতকে এই আয়াতের সঙ্গে জুড়ে দেয়: ফলে তারা পারবে না, তাদের দৃষ্টি অবনত। মাআরিফুল কুরআন সূরার এ অংশের আলোচনায় এই আয়াতগুলোকে দেখায় কিয়ামতের বিভীষিকা আর মন্দ লোকদের শাস্তির বর্ণনা হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Back That Will Not Bend",
          "bn": "যে পিঠ আর বাঁকে না"
        },
        "p": [
          {
            "en": "Ibn Kathir, commenting on this passage, cites a hadith that al-Bukhari recorded in his Sahih, and it is quoted here in the published English, whole but for the translator's two bracketed glosses. Abu Sa'id al-Khudri said he heard the Prophet ﷺ say: \"Our Lord Allah will lay bare His Shin, and then all the Believers, men and women, will prostrate themselves before Him, but there will remain those who used to prostrate in the world for showing off and for gaining good reputation. Such people will try to prostrate but their backs will be as stiff as if it is one bone.\"",
            "bn": "এই অংশের আলোচনায় ইবন কাসীর একটি হাদিস আনেন, যা বুখারী তাঁর সহীহ গ্রন্থে বর্ণনা করেছেন। এখানে তা দেওয়া হলো প্রকাশিত ইংরেজি পাঠ অনুসারে, অনুবাদকের বন্ধনীভুক্ত দুটি ব্যাখ্যা বাদ দিয়ে। আবু সাঈদ খুদরী (রাঃ) বলেন, আমি নবী ﷺ-কে বলতে শুনেছি: \"আমাদের রব তাঁর পায়ের গোছা উন্মোচন করবেন। তখন প্রত্যেক মুমিন পুরুষ ও মুমিন নারী তাঁকে সিজদা করবে। বাকি থেকে যাবে সেই লোকেরা, যারা দুনিয়াতে সিজদা করত লোক দেখানো ও সুনাম কুড়ানোর জন্য। তারা সিজদা করতে যাবে, কিন্তু তাদের পিঠ এমন শক্ত হয়ে যাবে, যেন তা একটিমাত্র হাড়।\""
          },
          {
            "en": "Ibn Kathir notes that the hadith is in both Sahihs and other books, by different routes and in various wordings, as part of a long narration. His Arabic commentary on this verse draws the same picture: the back of each of them becomes a single plate, and whenever one tries to prostrate he falls onto the back of his neck, the reverse of prostration. What the uncovering of the shin means belongs to 68:42 and is not taken up here. At-Tabari also has a saying from Qatada introduced only as \"it was mentioned to us\", with no Companion named; it is left aside.",
            "bn": "ইবন কাসীর জানান, হাদিসটি দুই সহীহ গ্রন্থসহ অন্যান্য কিতাবে বিভিন্ন সূত্রে ভিন্ন ভিন্ন শব্দে এসেছে। এটি এক দীর্ঘ বর্ণনার অংশ। এ আয়াতের আরবি তাফসীরেও তিনি একই ছবি আঁকেন। তাদের প্রত্যেকের পিঠ হয়ে যায় একটিমাত্র তক্তার মতো। কেউ সিজদা করতে চাইলেই ঘাড়ের ওপর চিত হয়ে উল্টে পড়ে, সিজদার ঠিক উল্টো। পায়ের গোছা খুলে দেওয়ার অর্থ ৬৮:৪২ আয়াতের আলোচনার বিষয়, এখানে তা তোলা হচ্ছে না। তাবারীতে কাতাদার একটি কথাও আছে। সেটি শুধু 'আমাদের কাছে উল্লেখ করা হয়েছে' বলে শুরু হয়েছে, কোনো সাহাবীর নাম নেই। তাই সেটি এখানে বাদ রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Gauge for Others",
          "bn": "অন্যকে মাপার মানদণ্ড নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks only of what it names: a people on the Day of Resurrection whose eyes are lowered and who cannot prostrate. It licenses nothing against any living person or community. It gives no one a test for judging another's prayer, sincerity or standing with Allah, and no one alive today is to be described as one of these people. The hadith speaks of prostration for show, and it tells no listener who did that; Ka'b's line about the congregations names no one either.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি কেবল নিজের বিষয়টুকুই বলে: কিয়ামতের দিন একদল মানুষ, যাদের চোখ নিচু, আর যারা সিজদা করতে পারে না। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত ব্যবহার করা যায় না। কারও নামাজ, কারও ইখলাস বা আল্লাহর কাছে কারও মর্যাদা যাচাই করার কোনো মাপকাঠি এ আয়াত কাউকে দেয় না। আজ বেঁচে আছেন এমন কাউকে এদের একজন বলা যাবে না। হাদিসটি লোক দেখানো সিজদার কথা বলে, কিন্তু কে তা করেছিল, শ্রোতাদের কাউকে তা বলে না। জামাআত নিয়ে কা'বের কথাতেও কারও নাম নেই।"
          },
          {
            "en": "Al-Qurtubi's own illustrations point the reader inward. He tells of al-Rabi' ibn Khuthaym, who was paralysed and was helped to the mosque between two men. Told that he had a concession to pray at home, he said that whoever hears hayya 'ala al-falah should answer, even crawling. Sa'id ibn al-Musayyib, warned that a man named Tariq wanted to kill him and urged to stay in his house, answered: I hear hayya 'ala al-falah and do not answer? Both men are measuring themselves, not their neighbours.",
            "bn": "কুরতুবী নিজে যে উদাহরণগুলো আনেন, সেগুলো পাঠকের চোখ ফেরায় নিজের দিকে। তিনি রাবী' ইবন খুসাইমের কথা বলেন। তিনি পক্ষাঘাতে পঙ্গু ছিলেন, দুজন মানুষ দুপাশ থেকে ধরে তাঁকে মসজিদে নিয়ে যেত। তাঁকে বলা হলো, আপনার তো ঘরে নামাজ পড়ার ছাড় আছে। তিনি বললেন, যে হাইয়া আলাল ফালাহ শোনে, সে যেন সাড়া দেয়, হামাগুড়ি দিয়ে হলেও। সাঈদ ইবনুল মুসাইয়্যিবকে সাবধান করা হলো, তারিক নামে একজন আপনাকে হত্যা করতে চায়, ঘরেই থাকুন। তিনি বললেন, আমি হাইয়া আলাল ফালাহ শুনব, আর সাড়া দেব না? দুজনেই মাপছিলেন নিজেকে, প্রতিবেশীকে নয়।"
          },
          {
            "en": "As-Sa'di closes his comment on the verse with a word to the reader. In this, he says, is what should shake hearts loose from persisting in sins, and what obliges a person to make amends while the time for it remains. The verse looks back at a soundness that was spent without answering. Whoever reads it still has that soundness, in whatever measure Allah has given, and the call still comes several times a day. The question the verse leaves is about the reader's own reply.",
            "bn": "সা'দী আয়াতের আলোচনা শেষ করেন পাঠকের উদ্দেশে একটি কথা বলে। তিনি বলেন, এতে এমন কিছু আছে যা অন্তরকে নাড়া দিয়ে গুনাহে অটল থাকা থেকে ছাড়িয়ে আনে, আর সময় থাকতে থাকতেই নিজেকে শুধরে নেওয়া মানুষের জন্য জরুরি করে দেয়। আয়াতটি পেছন ফিরে দেখায় এমন এক সুস্থতা, যা সাড়া না দিয়েই খরচ হয়ে গেছে। যিনি আয়াতটি পড়ছেন, তাঁর কাছে সেই সুস্থতা এখনো আছে, আল্লাহ যতটুকু দিয়েছেন ততটুকু। ডাকও এখনো দিনে কয়েকবার আসে। আয়াতটি যে প্রশ্ন রেখে যায়, তা পাঠকের নিজের সাড়া নিয়ে।"
          }
        ]
      }
    ]
  },
  "68:44": {
    "sections": [
      {
        "h": {
          "en": "So, After the Scene",
          "bn": "দৃশ্যের পর ‘কাজেই’"
        },
        "p": [
          {
            "en": "Fa-dharni wa man yukadhdhibu bi-hadha l-hadith, sanastadrijuhum min haythu la ya'lamun: so leave Me with whoever denies this discourse; We will draw them on from where they do not know. The verse has ten Arabic words. The two before it, 68:42 and 68:43, showed people called to prostration on the Day and unable to answer. With one small fa, so, the surah steps out of that scene and speaks to the Prophet ﷺ about people still walking around Makkah.",
            "bn": "ফাযারনী ওয়া মাইঁ ইউকাযযিবু বিহাযাল হাদীস, সানাসতাদরিজুহুম মিন হাইসু লা ইয়ালামূন: কাজেই এ বাণীকে যে অস্বীকার করে তাকে আমার হাতে ছেড়ে দিন, আমি তাদের ধাপে ধাপে এমন দিক থেকে টেনে নেব যা তারা জানে না। আরবিতে আয়াতটি দশটি শব্দের। আগের দুই আয়াত ৬৮:৪২ ও ৬৮:৪৩-এ ছিল সেদিনের দৃশ্য, মানুষকে সিজদায় ডাকা হচ্ছে আর তারা পারছে না। ছোট্ট একটি ‘ফা’, মানে কাজেই, সূরাকে সেই দৃশ্য থেকে বের করে আনে। কথা এবার নবী ﷺ-এর সঙ্গে, মক্কায় তখনো চলাফেরা করা মানুষদের নিয়ে।"
          },
          {
            "en": "The verse falls into two halves. The first is a request made of the Prophet ﷺ: leave Me with him. The second says what will happen once he has stepped aside. Early in the surah he was told not to obey the deniers (68:8). Here he is told whose concern they are. The voice moves as well, and this is our own observation: leave Me, then We will draw them on, then in 68:45, I will give them time. The singular stands on both sides of the plural.",
            "bn": "আয়াতটির দুই ভাগ। প্রথম ভাগে নবী ﷺ-কে বলা হচ্ছে, তাকে আমার হাতে ছেড়ে দিন। দ্বিতীয় ভাগ জানায়, তিনি সরে দাঁড়ালে কী ঘটবে। সূরার শুরুর দিকে তাঁকে বলা হয়েছিল অস্বীকারকারীদের কথা না মানতে (৬৮:৮)। এখানে বলা হচ্ছে, তাদের ব্যাপারটা আসলে কার হাতে। বক্তার সর্বনামও বদলায়, এটুকু আমাদের নিজেদের লক্ষ করা: প্রথমে ‘আমাকে ছেড়ে দিন’, তারপর বহুবচনে ‘আমরা টেনে নেব’, আবার ৬৮:৪৫-এ একবচনে ‘আমি সময় দেব’। বহুবচনের দুই পাশেই একবচন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Threat in Everyday Speech",
          "bn": "রোজকার ভাষায় এক হুমকি"
        },
        "p": [
          {
            "en": "At-Tabari explains the first half from ordinary speech. The meaning, he says, is: entrust to Me, O Muhammad, the affair of these people who deny the Qur'an. It is like a man who is threatening someone and says to a third person, leave me and him, leave me alone with him, meaning that he intends to bring him harm. So nobody was physically holding anything back. The phrase tells the listener that the speaker has taken the matter up himself.",
            "bn": "প্রথম ভাগটা তাবারী বোঝান মানুষের রোজকার কথা দিয়ে। তাঁর মতে অর্থ হলো: হে মুহাম্মাদ, কুরআন অস্বীকারকারী এই লোকদের ব্যাপার আমার উপর ছেড়ে দিন। কেউ যখন কাউকে হুমকি দেয়, তখন তৃতীয় একজনকে বলে, আমাকে আর ওকে ছেড়ে দাও, ওকে আমার হাতে দাও। মানে, সে ওই লোকের অনিষ্ট করতে চায়। কেউ যে সত্যি সত্যি কাউকে আটকে রেখেছিল, তা নয়। এমন কথায় শ্রোতা বোঝে, বক্তা ব্যাপারটা নিজের হাতে তুলে নিয়েছেন।"
          },
          {
            "en": "The grammar carries the same picture. At-Tabari puts man, whoever, in the accusative and compares an Arab saying: if you were left with your opinion, you would not succeed, which means, if I had handed you over to your opinion. Al-Qurtubi allows two parsings: whoever is an object of accompaniment, leave Me together with him, or it is joined to the pronoun Me. Ibn Kathir hears the tone: this is a severe threat. Leave Me and him to each other, he paraphrases, for I know best how to draw him on.",
            "bn": "ব্যাকরণও একই ছবি আঁকে। তাবারী ‘মান’ (যে) শব্দটিকে মানসূব ধরেন আর আরবদের একটি কথার সঙ্গে মেলান: তোমাকে তোমার মতের সঙ্গে ছেড়ে দিলে তুমি সফল হতে না। অর্থাৎ, তোমাকে যদি তোমার মতের হাতেই সঁপে দিতাম। কুরতুবী দুটি বিশ্লেষণের সুযোগ রাখেন। হয় ‘মান’ এখানে সঙ্গ বোঝায়, তার সঙ্গে আমাকে ছেড়ে দিন, নয়তো তা ‘আমাকে’ সর্বনামের সঙ্গে যুক্ত। ইবন কাসীর শোনেন কথার সুর: এটি কঠিন হুমকি। তাঁর ব্যাখ্যায়, আমাকে আর তাকে ছেড়ে দিন, তাকে কীভাবে ধাপে ধাপে টানতে হয় তা আমিই ভালো জানি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Weight Off His Heart",
          "bn": "যে ভার নামিয়ে রাখতে বলা হলো"
        },
        "p": [
          {
            "en": "What is a threat towards one side is relief for the other. Al-Baghawi quotes the grammarian az-Zajjaj on what the words ask of the Prophet ﷺ: do not occupy your heart with them. Al-Qurtubi calls the sentence a tasliyah, a consolation for him, meaning: I will repay them and take retribution from them. As-Sa'di adds a word about time: their recompense is upon Me, so do not seek to hasten it for them. Ma'arif al-Qur'an takes leave Me as an idiom that means, rely on Allah.",
            "bn": "এক পক্ষের জন্য যা হুমকি, অন্য পক্ষের জন্য তা-ই স্বস্তি। কথাটা নবী ﷺ-এর কাছে কী চায়, বাগাভী তা জানান ব্যাকরণবিদ যাজ্জাজের ভাষায়: ওদের নিয়ে আপনার মনকে ব্যস্ত রাখবেন না। কুরতুবী বাক্যটিকে বলেন তাসলিয়া, নবী ﷺ-এর জন্য সান্ত্বনা। মানে, আমিই তাদের প্রতিফল দেব, আমিই তাদের থেকে প্রতিশোধ নেব। সা'দী সময়ের কথাটা যোগ করেন: তাদের প্রতিদান আমার জিম্মায়, তাই তাদের জন্য তাড়াহুড়া করবেন না। মাআরিফুল কুরআনের মতে ‘আমাকে ছেড়ে দিন’ একটি বাগধারা, যার অর্থ আল্লাহর উপর ভরসা রাখুন।"
          },
          {
            "en": "A verse this article adds shows how heavy that load could be. In 18:6 the Prophet ﷺ is told that perhaps he would destroy himself with grief over them, if they do not believe in this discourse. The closing words there, bi-hadha l-hadith, are the very words of our verse. There they name what he grieved over; here they name what is lifted from him. He goes on reciting and calling. What he is asked to set down is the settling of accounts with those who refuse.",
            "bn": "সেই ভার কতটা ছিল, তা বোঝাতে এ লেখা আরেকটি আয়াত পাশে রাখছে। ১৮:৬ আয়াতে নবী ﷺ-কে বলা হয়, তারা এ বাণীতে ঈমান না আনলে তাদের পেছনে দুঃখ করতে করতে আপনি হয়তো নিজেকেই শেষ করে দেবেন। সেখানকার ‘বিহাযাল হাদীস’ আর আমাদের আয়াতের শব্দ হুবহু এক। ওখানে শব্দটি জানায় তাঁর দুঃখ কী নিয়ে, এখানে জানায় কোন বোঝা তাঁর কাঁধ থেকে নামানো হলো। তিলাওয়াত আর দাওয়াত চলতেই থাকবে। নামিয়ে রাখতে বলা হচ্ছে শুধু অস্বীকারকারীদের সঙ্গে হিসাব চুকানোর ভার।"
          }
        ]
      },
      {
        "h": {
          "en": "This Discourse, or That Day",
          "bn": "এই বাণী, নাকি সেই দিন"
        },
        "p": [
          {
            "en": "What exactly is being denied? Al-hadith is something spoken, a discourse. Al-Qurtubi gives as-Suddi's answer first, the Qur'an, and then a second under it is said: the Day of Resurrection. At-Tabari, al-Baghawi, Ibn Kathir, as-Sa'di and al-Muyassar all explain it as the Qur'an and mention nothing else. Al-Qurtubi names no one for the second view and does not argue against it. Both are kept here as he left them, one with a name and wide company, one without.",
            "bn": "অস্বীকারটা ঠিক কিসের? হাদীস মানে বলা কথা, বাণী। কুরতুবী প্রথমে দেন সুদ্দীর উত্তর, কুরআন। তারপর ‘বলা হয়’ বলে আনেন দ্বিতীয় মত, কিয়ামতের দিন। তাবারী, বাগাভী, ইবন কাসীর, সা'দী আর মুয়াসসার সবাই এর অর্থ করেন কুরআন, অন্য কিছুর কথা তোলেন না। দ্বিতীয় মতটি কার, কুরতুবী তা বলেননি, আবার খণ্ডনও করেননি। তিনি যেভাবে রেখেছেন, এখানেও মত দুটি সেভাবেই থাকল। একটির সঙ্গে নাম আছে, সঙ্গীও অনেক। অন্যটির সঙ্গে কারও নাম নেই।"
          },
          {
            "en": "The surah around the verse has room for each, and what follows is our own reading of the setting. On the first, 68:15 has already let us hear a denier call Allah's verses tales of the former peoples, and 68:52 will end the surah by calling it a reminder to the worlds. On the second, the lines just before are about that very Day. The reflection on 53:59 looks more closely at the Qur'an calling itself hadith.",
            "bn": "আশপাশের আয়াতে দুটি মতেরই জায়গা আছে। এ অংশটুকু প্রসঙ্গ দেখে আমাদের নিজেদের পাঠ। প্রথম মতের দিকে তাকালে, ৬৮:১৫ আয়াতে আমরা আগেই শুনেছি একজন অস্বীকারকারী আল্লাহর আয়াতকে বলছে আগের লোকদের কাহিনি। আর ৬৮:৫২ সূরাটি শেষ করবে একে বিশ্ববাসীর জন্য উপদেশ বলে। দ্বিতীয় মতের দিকে তাকালে, ঠিক আগের আয়াতগুলো তো সেই দিনেরই কথা। কুরআন নিজেকে হাদীস বলছে, এ বিষয়ে আরও কথা আছে ৫৩:৫৯ আয়াতের আলোচনায়।"
          },
          {
            "en": "Notice also how the grammar counts people. Whoever denies is singular: one person, facing one discourse. Then the sentence turns plural, We will draw them on. Ibn Kathir keeps the singular in his paraphrase of the threat, Me and him, as though each case were known on its own. Denial is done one heart at a time, and the verse describes it as an act, he denies, before it says anything about a group. No tribe, city or family is named in its ten words.",
            "bn": "আয়াতে মানুষ গোনার ধরনটাও খেয়াল করার মতো। ‘যে অস্বীকার করে’ একবচন: একজন মানুষ, সামনে একটি বাণী। তারপর বাক্য চলে যায় বহুবচনে, ‘তাদের টেনে নেব’। হুমকির ব্যাখ্যায় ইবন কাসীর একবচনই রাখেন, আমি আর সে, যেন প্রত্যেকের ব্যাপার আলাদা করে জানা। অস্বীকার ঘটে একেকটি অন্তরে। আয়াত আগে কাজটার কথা বলে, সে অস্বীকার করে, তারপর আসে দলের কথা। দশটি শব্দের কোথাও কোনো গোত্র, শহর বা পরিবারের নাম নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Slowly Led, How Taken?",
          "bn": "ধীরে টানা, ধরা কীভাবে"
        },
        "p": [
          {
            "en": "The second half rests on the verb sanastadrijuhum. The reflection on 7:182, where the same clause appears, opens up its root; here al-Qurtubi adds some notes of his own. Istidraj, he says, is to leave off hurrying. Its origin is moving from one state to another, like going by degrees, and a daraja is one station after another. People also say that one man did this to another when he drew out what he had, a little at a time.",
            "bn": "দ্বিতীয় ভাগ দাঁড়িয়ে আছে সানাসতাদরিজুহুম ক্রিয়ার উপর। একই বাক্য আছে ৭:১৮২ আয়াতে, শব্দটির মূল নিয়ে কথা সেখানকার আলোচনায় হয়েছে। এখানে কুরতুবী আরও কিছু যোগ করেন। তাঁর মতে ইসতিদরাজ মানে তাড়াহুড়া না করা। এর গোড়ার অর্থ এক অবস্থা থেকে আরেক অবস্থায় যাওয়া, যেমন ধাপে ধাপে চলা। আর দারাজা হলো একটির পর একটি স্তর। একজন যখন আরেকজনের কাছে যা আছে তা অল্প অল্প করে বের করে আনে, তখনও আরবরা এ শব্দ বলে।"
          },
          {
            "en": "On what the clause means, the glosses differ in weight. Al-Qurtubi begins: We will take them while they are heedless and do not know. Al-Baghawi says simply, We will take them with the punishment. At-Tabari has, We will plan against them from where they do not know, and al-Qurtubi relays from Ibn 'Abbas (RA) a close neighbour of that, using the verb of makr. How the commentators understand such words when Allah says them of Himself is set out in the reflection on 7:98.",
            "bn": "বাক্যটির অর্থ বলতে গিয়ে একেকজন একেক জায়গায় জোর দেন। কুরতুবী শুরু করেন এভাবে: তারা যখন গাফেল, কিছুই জানে না, তখন আমি তাদের ধরব। বাগাভী সোজা বলেন, আমি তাদের আযাব দিয়ে ধরব। তাবারীর ভাষায়, তারা জানে না এমন দিক থেকে আমি তাদের বিরুদ্ধে কৌশল করব। ইবন আব্বাস (রাঃ) থেকে কুরতুবী এর কাছাকাছি একটি কথা আনেন, সেখানে ক্রিয়াটি ‘মকর’ থেকে। আল্লাহ নিজের ব্যাপারে এমন শব্দ বললে তাফসীরকারেরা কী বোঝেন, তা আছে ৭:৯৮ আয়াতের আলোচনায়।"
          },
          {
            "en": "One difference should stay open. At-Tabari ends his account with a sudden seizure: then He takes them all at once, while they are unaware. Al-Qurtubi records, under it is said, the opposite picture: that We take them little by little and do not come upon them suddenly. In the first the approach is slow and the end is abrupt; in the second the taking itself is slow. Neither commentator mentions the other view here, and the verse's own closing words, from where they do not know, are true of both.",
            "bn": "একটি মতভেদ খোলাই থাকা উচিত। তাবারীর বর্ণনা শেষ হয় আচমকা ধরায়: তারপর তিনি তাদের হঠাৎ ধরে ফেলেন, তারা টেরও পায় না। কুরতুবী ‘বলা হয়’ বলে উল্টো ছবিটা আনেন: আমি তাদের অল্প অল্প করে ধরি, হঠাৎ চড়াও হই না। প্রথম ছবিতে এগোনোটা ধীর, শেষটা আকস্মিক। দ্বিতীয় ছবিতে ধরাটাই ধীর। দুজনের কেউই এখানে অন্য মতটির কথা তোলেননি। আর আয়াতের শেষ কথা, যেদিক থেকে তারা জানে না, দুই ছবিতেই খাটে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Honour That Was Not One",
          "bn": "যে সম্মান সম্মান ছিল না"
        },
        "p": [
          {
            "en": "Why do they not know? Because what reaches them looks good. At-Tabari says Allah lets them enjoy the goods of this world until they suppose it was given for some good they have with Him, and so they go on in their excess. Al-Muyassar lists wealth, children and blessings, and says they do not sense that these are a cause of their ruin. Ibn Kathir puts it in a pair of opposites: they believe it is an honour from Allah, while in truth it is a humiliation.",
            "bn": "তারা জানে না কেন? কারণ যা আসে, দেখতে তা ভালো। তাবারী বলেন, আল্লাহ তাদের দুনিয়ার সামগ্রী ভোগ করতে দেন। শেষে তারা ধরে নেয়, আল্লাহর কাছে তাদের কোনো কল্যাণ আছে বলেই এসব পেয়েছে, আর সীমালঙ্ঘনে আরও এগিয়ে যায়। মুয়াসসার গুনে দেখান সম্পদ, সন্তান আর নিয়ামত। এগুলোই যে তাদের ধ্বংসের কারণ, তা তারা টের পায় না। ইবন কাসীর কথাটা বলেন দুটি বিপরীত শব্দে: তারা ভাবে এ আল্লাহর দেওয়া সম্মান, অথচ আসলে তা অপমান।"
          },
          {
            "en": "Ibn Kathir then lets two passages explain this one: 23:55 and 23:56, where people take wealth and sons for good things rushed to them, and 6:44, where the doors of everything open to those who forgot the reminder. The first pair has its own reflections, so they are only named here. This surah has its own example too, and the link is ours: the man of 68:14 and 68:15 had wealth and sons, and what he said on hearing the verses was, tales.",
            "bn": "এরপর ইবন কাসীর এ আয়াত বোঝান কুরআনেরই দুটি জায়গা দিয়ে। একটি ২৩:৫৫ ও ২৩:৫৬, সেখানে মানুষ সম্পদ আর সন্তানকে ভাবে তাদের দিকে ছুটে আসা কল্যাণ। অন্যটি ৬:৪৪, সেখানে উপদেশ ভুলে যাওয়া লোকদের সামনে সবকিছুর দরজা খুলে যায়। প্রথম দুই আয়াতের আলাদা আলোচনা আছে, তাই এখানে শুধু নামটুকু থাকল। এ সূরার ভেতরেও নমুনা আছে, যোগসূত্রটা আমাদের: ৬৮:১৪ ও ৬৮:১৫ আয়াতের লোকটির সম্পদ ছিল, সন্তান ছিল, আর আয়াত শুনে সে বলেছিল, এসব কাহিনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Kindness, Praise and Cover",
          "bn": "অনুগ্রহ, প্রশংসা আর পর্দা"
        },
        "p": [
          {
            "en": "Al-Qurtubi gathers three early voices on how the drawing-on feels from inside. Sufyan ath-Thawri says blessings are poured on them and they are made to forget thanks, a saying the reflection on 7:182 dwells on. Abu Rawq says that whenever they commit a new sin, a new blessing is given to them, and they are made to forget to ask forgiveness. Set the two side by side and they name two silences. Something good arrived and nobody said thank you; something wrong was done and nobody said forgive me.",
            "bn": "এই টান ভেতর থেকে কেমন লাগে, তা নিয়ে কুরতুবী আগের যুগের তিনজনের কথা একত্র করেন। সুফিয়ান সাওরী বলেন, তাদের উপর নিয়ামত ঢেলে দেওয়া হয় আর শোকর ভুলিয়ে দেওয়া হয়। ৭:১৮২ আয়াতের আলোচনায় এ কথা নিয়ে আরও আছে। আবু রাওক বলেন, তারা যতবার নতুন গুনাহ করে, ততবার নতুন নিয়ামত পায়, আর ইস্তিগফার ভুলিয়ে দেওয়া হয়। কথা দুটি পাশাপাশি রাখলে দুটি নীরবতা ধরা পড়ে। ভালো কিছু এল, কেউ শোকর করল না। মন্দ কিছু হলো, কেউ মাফ চাইল না।"
          },
          {
            "en": "The third voice is al-Hasan, and he does not mention wealth at all: \"How many a person is drawn on by being treated kindly, how many a person is put to the test by being praised, and how many a person is deceived by being covered\" (our translation). Kindness, praise and cover are all things we ask for. People can lack money and still have all three. His words are general and name no one, which lets a believer hear them about himself.",
            "bn": "তৃতীয়জন হাসান। তাঁর কথায় সম্পদের নামই নেই: \"কত মানুষকে অনুগ্রহ করে ধাপে ধাপে টেনে নেওয়া হয়, কত মানুষ প্রশংসা পেয়ে পরীক্ষায় পড়ে, আর কত মানুষ দোষ ঢাকা থাকায় ধোঁকা খায়\" (আমাদের অনুবাদ)। অনুগ্রহ, প্রশংসা আর দোষ ঢাকা থাকা, তিনটিই আমরা চাই। টাকাপয়সা না থাকলেও এ তিনটি মানুষের থাকতে পারে। কথাটা তিনি সাধারণভাবে বলেছেন, কারও নাম নেননি। তাই একজন মুমিন এটা নিজের ব্যাপারেই শুনতে পারেন।"
          },
          {
            "en": "The last of the three is the easiest to miss. A fault that stayed hidden can be read in two ways: as a mercy that leaves room to put it right, or as a sign that it did not matter. The covering is the same in both, and what differs is what the person does next. The remedy lies in the words Abu Rawq and ath-Thawri say were forgotten, asking forgiveness and giving thanks, and both are still within reach of anyone who remembers them.",
            "bn": "তিনটির মধ্যে শেষেরটাই সবচেয়ে সহজে চোখ এড়ায়। যে দোষ গোপন থেকে গেছে, তাকে দুভাবে পড়া যায়। হয় তা রহমত, শুধরে নেওয়ার সুযোগ। নয়তো মনে হয়, ওটা তেমন কিছু ছিল না। পর্দা দুই বেলাতেই এক, তফাত হয় মানুষটি এরপর কী করে তাতে। আবু রাওক আর সাওরী যে দুটি জিনিস ভুলে যাওয়ার কথা বলেন, প্রতিকারও সেখানেই: ইস্তিগফার আর শোকর। যার মনে পড়ে, তার জন্য দুটিই এখনো হাতের নাগালে।"
          }
        ]
      },
      {
        "h": {
          "en": "Badr, or No Date Given",
          "bn": "বদর, নাকি তারিখহীন"
        },
        "p": [
          {
            "en": "Did this come to pass at a known time? Al-Baghawi and al-Qurtubi both say so in the same few words: and they were punished on the day of Badr. At-Tabari, Ibn Kathir, as-Sa'di and al-Muyassar give no event for this verse and leave the threat undated. None of the commentaries read here reports an occasion on which it was revealed. So Badr stands as two commentators' account of how the warning was carried out, and not as a story of why the verse came down.",
            "bn": "এটা কি জানা কোনো সময়ে ঘটেছিল? বাগাভী আর কুরতুবী দুজনেই একই অল্প কথায় বলেন, হ্যাঁ: তারপর বদরের দিন তাদের আযাব দেওয়া হলো। তাবারী, ইবন কাসীর, সা'দী আর মুয়াসসার এ আয়াতে কোনো ঘটনার নাম নেন না, হুমকিটা তারিখ ছাড়াই থাকে। আয়াতটি কোন উপলক্ষে নাযিল হলো, এখানে পড়া কোনো তাফসীরে তার বর্ণনা নেই। তাই বদরের কথাটা দুজন তাফসীরকারের মতে সতর্কবাণী কীভাবে ফলল তার বিবরণ। আয়াত কেন নাযিল হলো, সে কাহিনি নয়।"
          },
          {
            "en": "No commentary read here attaches a sound hadith to this verse itself. Ibn Kathir, on the next verse, cites the Prophet's ﷺ words about the respite an oppressor is given before he is seized; al-Bukhari records them (4686), and the reflection on 11:20 has the wording. Al-Qurtubi also relays a report about a man of the Children of Israel who wondered why he went unpunished. He gives it no chain, collector or grading, so it is only mentioned here and nothing is built on it.",
            "bn": "এখানে পড়া কোনো তাফসীর খোদ এ আয়াতের সঙ্গে কোনো সহীহ হাদীস জুড়ে দেয়নি। পরের আয়াতে ইবন কাসীর নবী ﷺ-এর একটি কথা আনেন, যালিমকে ধরার আগে যে অবকাশ দেওয়া হয় তা নিয়ে। বুখারী সেটি বর্ণনা করেছেন (৪৬৮৬), পুরো কথাটি আছে ১১:২০ আয়াতের আলোচনায়। কুরতুবী আরেকটি বর্ণনা আনেন বনী ইসরাঈলের এক লোকের, যে ভাবছিল তার শাস্তি হচ্ছে না কেন। তিনি এর সনদ, সংকলক বা মান কিছুই দেননি। তাই এখানে শুধু উল্লেখ থাকল, এর উপর কোনো কথা দাঁড় করানো হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "His to Settle, Not Ours",
          "bn": "ফয়সালা তাঁর, আমাদের নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what Allah says He will do with those who deny this discourse, and it licenses nothing against any living person or community. It hands no one a tool for reading a neighbour's comfort as a trap or a neighbour's trouble as a sentence. Its first word to the Prophet ﷺ was leave. If he was told to leave the deniers of his own day with Allah, a later reader has no claim to take their case back.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এ বাণী যারা অস্বীকার করে, আল্লাহ তাদের সঙ্গে কী করবেন বলেছেন, আয়াত সেটুকুই জানায়। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। প্রতিবেশীর সুখকে ফাঁদ কিংবা প্রতিবেশীর কষ্টকে শাস্তি বলে পড়ার হাতিয়ারও এ আয়াত কাউকে দেয় না। নবী ﷺ-এর প্রতি এর প্রথম কথাই ছিল, ছেড়ে দিন। নিজের যুগের অস্বীকারকারীদের যদি তাঁকেই আল্লাহর হাতে ছেড়ে দিতে বলা হয়, পরের যুগের পাঠক সে মামলা ফিরিয়ে নেওয়ার কে?"
          },
          {
            "en": "Two things are left for that reader. When someone mocks what you hold true, say what you have to say, and then let az-Zajjaj's advice do its work: do not let them fill your heart. And when life is going well, ask al-Hasan's questions of yourself. Who has been kind to me, who has praised me, what has been kept covered for me, and have I answered with thanks and with asking forgiveness? The surah's own next instruction to the Prophet ﷺ, in 68:48, is patience.",
            "bn": "সেই পাঠকের জন্য থাকে দুটি কাজ। আপনি যা সত্য মানেন তা নিয়ে কেউ বিদ্রূপ করলে, যা বলার বলুন। তারপর যাজ্জাজের কথাটা মনে রাখুন, ওদের দিয়ে মন ভরে রাখবেন না। আর জীবন যখন ভালো চলছে, হাসানের কথাগুলো প্রশ্ন বানিয়ে নিজেকে করুন। কে আমার উপর অনুগ্রহ করেছে, কে প্রশংসা করেছে, আমার কোন দোষ ঢাকা আছে? জবাবে আমি কি শোকর করেছি, ইস্তিগফার করেছি? সূরায় নবী ﷺ-এর জন্য এর পরের নির্দেশ আসে ৬৮:৪৮ আয়াতে, আর তা হলো সবর।"
          }
        ]
      }
    ]
  },
  "68:48": {
    "sections": [
      {
        "h": {
          "en": "When Only Patience Remains",
          "bn": "হাতে রইল কেবল ধৈর্য"
        },
        "p": [
          {
            "en": "Fa-isbir li-hukmi rabbika: so be patient for the decree of your Lord. The command arrives at the end of a run of questions. In 68:46 and 68:47 the surah has just asked whether the Prophet ﷺ demands a payment of the deniers that leaves them weighed down by debt, or whether they hold the unseen and write it down. As-Sa'di reads the turn plainly. With every excuse shown to be empty, nothing is left but patience with their harm, bearing what comes from them, and keeping on with the call.",
            "bn": "ফাসবির লিহুকমি রাব্বিকা: কাজেই তোমার রবের ফয়সালার জন্য ধৈর্য ধরো। নির্দেশটা আসে একের পর এক প্রশ্নের শেষে। ৬৮:৪৬ ও ৬৮:৪৭ আয়াতে সূরাটি সবে জিজ্ঞেস করেছে, নবী ﷺ কি অস্বীকারকারীদের কাছে এমন পারিশ্রমিক চাইছেন যে দেনার ভারে তারা নুয়ে পড়ছে? নাকি গায়বের খবর তাদের কাছে আছে আর তারা তা লিখে রাখে? এই মোড়ের অর্থ সা'দী সোজা ভাষায় বলেন। সব অজুহাত যখন ফাঁপা প্রমাণ হলো, তখন বাকি রইল শুধু ধৈর্য। তাদের দেওয়া কষ্টে সবর করা, তাদের কাছ থেকে যা আসে তা সয়ে নেওয়া, আর দাওয়াত চালিয়ে যাওয়া।"
          },
          {
            "en": "Ibn Kathir hears the command as spoken to the Prophet by name: O Muhammad, persevere against the harm your people do you and against their denial. He gives the reason in the same breath. Allah will judge in your favour against them, and will make the final outcome yours and your followers', in this world and in the Hereafter. At-Tabari names what the patience must not allow: that their denial of you and their harm should turn you back from conveying what you were commanded to convey.",
            "bn": "ইবন কাসীরের কাছে নির্দেশটা নবীকে নাম ধরে বলা: হে মুহাম্মাদ, তোমার কওম তোমাকে যে কষ্ট দেয় আর তোমাকে যে মিথ্যা বলে, তার উপর অটল থাকো। কারণটাও তিনি সঙ্গে সঙ্গে বলেন। আল্লাহ তাদের বিরুদ্ধে তোমার পক্ষে ফয়সালা করবেন, আর দুনিয়া ও আখিরাতে শেষ পরিণাম তোমার ও তোমার অনুসারীদের করে দেবেন। এই ধৈর্যের মধ্যে কী ঘটতে দেওয়া যাবে না, তাবারী তা বলে দেন: তাদের অস্বীকার আর তাদের দেওয়া কষ্ট যেন তোমাকে সেই বার্তা পৌঁছানো থেকে ফিরিয়ে না রাখে, যা পৌঁছাতে তোমাকে আদেশ করা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Decree, Message, or Victory",
          "bn": "ফয়সালা, রিসালাত না বিজয়"
        },
        "p": [
          {
            "en": "What is the hukm the Prophet ﷺ waits for? Al-Qurtubi gives the first answer in two words, li-qada'i rabbika, for the decree of your Lord, and adds that hukm here means qada'. At-Tabari uses the same word and spreads it across two parties: the decree and judgement of your Lord concerning you, and concerning these idolaters, because of the Qur'an and the religion you have brought them. Al-Baghawi ties the patience to its object in one line: be patient with their harm, for the decree of your Lord.",
            "bn": "নবী ﷺ যে হুকমের অপেক্ষা করবেন, সেটা কী? কুরতুবী প্রথম উত্তর দেন দুই শব্দে, লিকাদাই রাব্বিকা, তোমার রবের ফয়সালার জন্য। সঙ্গে বলেন, এখানে হুকম মানে কাদা, অর্থাৎ ফয়সালা। তাবারীও একই শব্দ ব্যবহার করেন, তবে তা ছড়িয়ে দেন দুই পক্ষের উপর। তোমার ব্যাপারে তোমার রবের ফয়সালা ও বিচার, আর এই মুশরিকদের ব্যাপারেও, কারণ তুমি তাদের কাছে এই কুরআন আর এই দ্বীন নিয়ে এসেছ। বাগাভী এক লাইনে ধৈর্যকে তার বিষয়ের সঙ্গে জুড়ে দেন: তোমার রবের ফয়সালার জন্য তাদের দেওয়া কষ্টে সবর করো।"
          },
          {
            "en": "Al-Qurtubi then records other readings beside his first. One, introduced with qila, it is said, takes the hukm as what your Lord has laid upon you, the conveying of the message. Ibn Bahr reads it as be patient for the help of your Lord, His nasr. Qatada's line, as al-Qurtubi gives it, points the same way: do not hasten and do not be angered, for your victory must come. Al-Qurtubi ends with one more report under qila, that the command was abrogated by the verse of the sword. He names it and does not weigh it.",
            "bn": "এরপর কুরতুবী প্রথম মতের পাশে আরও কয়েকটি মত উল্লেখ করেন। 'কীলা', অর্থাৎ 'বলা হয়' দিয়ে আনা একটি মতে হুকম হলো তোমার রব তোমার উপর যে দায়িত্ব দিয়েছেন, মানে রিসালাত পৌঁছে দেওয়া। ইবন বাহরের মতে অর্থ দাঁড়ায়: তোমার রবের সাহায্যের জন্য, তাঁর নাসরের জন্য ধৈর্য ধরো। কুরতুবী কাতাদার যে কথা আনেন, সেটিও একই দিকে যায়: তাড়াহুড়ো কোরো না, রাগ কোরো না, তোমার বিজয় আসবেই। শেষে কুরতুবী 'কীলা' দিয়ে আরেকটি মত আনেন যে, তরবারির আয়াত দিয়ে এ নির্দেশ মানসূখ হয়ে গেছে। তিনি মতটা উল্লেখ করেই থেমে যান, এর পক্ষে বা বিপক্ষে কিছু বলেন না।"
          },
          {
            "en": "Al-Muyassar makes the delay itself part of the decree. Be patient, O Messenger, with what your Lord has ruled and decided, and among that is His granting them respite and putting off your victory over them. As-Sa'di divides the word in two. There is the hukm of decree, al-qadari, whose painful part is endured without resentment or panic. And there is the hukm of law, ash-shar'i, which is met with acceptance, submission and full compliance with His command.",
            "bn": "মুয়াসসার দেরিটাকেও ফয়সালার ভেতরে ধরে। হে রাসূল, তোমার রব যা হুকুম ও ফয়সালা করেছেন তাতে ধৈর্য ধরো। তার মধ্যে আছে তাদের অবকাশ দেওয়া আর তাদের বিরুদ্ধে তোমার বিজয় পিছিয়ে রাখা। সা'দী শব্দটাকে দুই ভাগে ভাগ করেন। একটি তাকদীরের হুকম, আল-কাদারী। এর কষ্টের দিকটা সয়ে নিতে হয়, বিরক্ত বা অস্থির না হয়ে। আরেকটি শরীয়তের হুকম, আশ-শার'ঈ। এটি গ্রহণ করতে হয় সন্তুষ্ট মনে, মাথা পেতে, আর তাঁর আদেশ পুরোপুরি মেনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Known by the Fish",
          "bn": "মাছের সূত্রে পরিচয়"
        },
        "p": [
          {
            "en": "Wa-la takun ka-sahibi al-hut: and do not be like the companion of the fish. The commentators agree on who is meant. Ibn Kathir names him Dhun-Nun, Yunus ibn Matta, peace be upon him, and at-Tabari, al-Baghawi, al-Qurtubi and as-Sa'di all name Yunus (AS) as well. Ma'arif al-Qur'an explains the title: he is called the man of the fish here because a fish swallowed him and he remained in its belly for some time. At-Tabari's gloss keeps the same picture, the companion of the fish that held him in its belly.",
            "bn": "ওয়ালা তাকুন কাসাহিবিল হূত: আর মাছের সঙ্গীর মতো হয়ো না। কার কথা বলা হচ্ছে, তা নিয়ে তাফসীরকারেরা একমত। ইবন কাসীর তাঁর নাম বলেন যুন-নূন, ইউনুস ইবন মাত্তা, তাঁর উপর শান্তি বর্ষিত হোক। তাবারী, বাগাভী, কুরতুবী ও সা'দীও ইউনুস (আঃ)-এর নামই বলেন। এই উপাধির কারণ মাআরিফুল কুরআন খুলে বলে। একটি মাছ তাঁকে গিলে ফেলেছিল আর তিনি কিছুকাল তার পেটে ছিলেন, তাই এখানে তাঁকে মাছের সঙ্গী বলা হয়েছে। তাবারীর ব্যাখ্যাতেও একই ছবি: সেই মাছের সঙ্গী, যে মাছ তাঁকে নিজের পেটে আটকে রেখেছিল।"
          },
          {
            "en": "Al-Qurtubi notes that the story has already been told in Surahs Yunus, al-Anbiya and as-Saffat, and that under Surah Yunus he set out the difference between naming him with dhu, as in Dhun-Nun, and with sahib, as here. He does not repeat it here, nor does this article. The as-Saffat telling has its own entry at 37:142, and the entry at 21:87 takes the call from the darkness phrase by phrase. What 68:48 adds is the address. The story is turned towards the Prophet ﷺ as a caution about how to wait.",
            "bn": "কুরতুবী জানান, কাহিনিটি আগেই সূরা ইউনুস, আল-আম্বিয়া আর আস-সাফফাতে বলা হয়ে গেছে। যুন-নূনের মতো 'যু' দিয়ে তাঁর পরিচয় দেওয়া আর এখানকার মতো 'সাহিব' দিয়ে দেওয়ার মধ্যে কী তফাত, তা তিনি সূরা ইউনুসের আলোচনায় বলেছেন। এখানে তিনি তা আর বলেন না, এ লেখাও বলবে না। আস-সাফফাতের বর্ণনা নিয়ে আলাদা লেখা আছে ৩৭:১৪২ আয়াতে। আর অন্ধকার থেকে আসা ডাকটির প্রতিটি অংশ খুলে দেখা হয়েছে ২১:৮৭ আয়াতের লেখায়। ৬৮:৪৮ নতুন যা যোগ করে, তা হলো সম্বোধন। কাহিনিটি এখানে নবী ﷺ-এর দিকে ফেরানো, অপেক্ষা কীভাবে করতে হবে সে ব্যাপারে তাঁকে সাবধান করতে।"
          }
        ]
      },
      {
        "h": {
          "en": "The State He Is Warned From",
          "bn": "যে অবস্থা থেকে সাবধান করা হলো"
        },
        "p": [
          {
            "en": "What, exactly, is the Prophet ﷺ not to resemble? At-Tabari answers with Qatada, whom he quotes by two chains. In one he says: do not be like him in haste and in anger. In the other: do not hasten as he hastened, and do not be angered as he was. Al-Qurtubi carries Qatada too, framed as consolation. Allah is consoling His Prophet ﷺ, commanding him to be patient and not to hasten as the companion of the fish hastened.",
            "bn": "নবী ﷺ ঠিক কোন দিক দিয়ে তাঁর মতো হবেন না? তাবারী উত্তর দেন কাতাদার কথা দিয়ে, যা তিনি এনেছেন দুটি সনদে। একটিতে কাতাদা বলেন: তাড়াহুড়ো আর রাগের ক্ষেত্রে তাঁর মতো হয়ো না। অন্যটিতে: তিনি যেমন তাড়াহুড়ো করেছিলেন তুমি তেমন কোরো না, তিনি যেমন রাগ করেছিলেন তুমি তেমন কোরো না। কুরতুবীও কাতাদার কথা আনেন, সান্ত্বনার সুরে। আল্লাহ তাঁর নবী ﷺ-কে সান্ত্বনা দিচ্ছেন। তাঁকে ধৈর্য ধরতে বলছেন, আর বলছেন মাছের সঙ্গী যেমন তাড়াহুড়ো করেছিলেন, তিনি যেন তেমন না করেন।"
          },
          {
            "en": "The other glosses fill in the same picture with their own words. Al-Qurtubi's is anger, irritation and haste, al-ghadab wa-d-dajar wa-l-'ajala. Al-Baghawi keeps two of them, irritation and haste. Ibn Kathir names the occasion: when he went off in anger with his people. Al-Muyassar names the object of the patience that was missing. Do not be like him, it says, in his anger and his lack of patience with his people, when he called on his Lord filled with grief, asking that the punishment be hastened upon them.",
            "bn": "বাকি তাফসীরকারেরা নিজ নিজ শব্দে একই ছবিটা পূর্ণ করেন। কুরতুবীর শব্দ তিনটি: রাগ, বিরক্তি আর তাড়াহুড়ো, আল-গাদাব, আদ-দাজার, আল-আজালা। বাগাভী রাখেন দুটি, বিরক্তি আর তাড়াহুড়ো। ইবন কাসীর বলে দেন কখনকার কথা: যখন তিনি নিজের কওমের উপর রাগ করে চলে গিয়েছিলেন। মুয়াসসার বলে দেয় কাদের ব্যাপারে ধৈর্যের ঘাটতি ছিল। সেখানে আছে: তাঁর রাগে আর নিজের কওমের ব্যাপারে তাঁর অধৈর্যে তাঁর মতো হয়ো না। তখন তিনি দুঃখে ভরা অবস্থায় রবকে ডেকেছিলেন, কওমের উপর আযাব তাড়াতাড়ি নামানোর আবেদন নিয়ে।"
          },
          {
            "en": "As-Sa'di frames it as a likeness of state: do not resemble him in the condition that brought him to confinement in the fish, which was his not keeping the patience asked of him with his people, and, in his words, mughadiban li-rabbihi, his going off in anger from his Lord. He traces the rest: the ship, the lots cast when it grew heavy, the lot falling on him, the fish. At-Tabari reads the clause with its consequence spelled out: do not be like him, lest your Lord punish you for leaving off the conveying, as He punished him by holding him in its belly.",
            "bn": "সা'দী বিষয়টাকে দেখেন অবস্থার মিল হিসেবে। যে অবস্থা তাঁকে মাছের পেটে আটকে পড়া পর্যন্ত নিয়ে গিয়েছিল, তাতে তাঁর মতো হয়ো না। সেই অবস্থা হলো, নিজের কওমের ব্যাপারে তাঁর কাছে যে ধৈর্য চাওয়া হয়েছিল তা ধরে না রাখা, আর তাঁর ভাষায় মুগাদিবান লি-রাব্বিহি, অর্থাৎ নিজের রব থেকে রাগ করে চলে যাওয়া। এরপরের ঘটনাও তিনি বলেন: জাহাজ, জাহাজ ভারী হয়ে গেলে লটারি, লটারি তাঁর নামে ওঠা, তারপর মাছ। তাবারী বাক্যটির পরিণামও খুলে বলেন। তাঁর মতো হয়ো না, তাহলে রিসালাত পৌঁছানো ছেড়ে দেওয়ার জন্য তোমার রব তোমাকে শাস্তি দেবেন, যেমন তাঁকে শাস্তি দিয়েছিলেন মাছের পেটে আটকে রেখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Grief Held Inside",
          "bn": "ভেতরে চেপে রাখা দুঃখ"
        },
        "p": [
          {
            "en": "Idh nada wa-huwa makzum: when he called out while he was makzum. The early glosses go two ways. Ibn Abbas and Mujahid, by the chains at-Tabari lists, say maghmum, grief-stricken, and Ibn Kathir adds as-Suddi beside them. Ata' al-Khurasani and Abu Malik say makrub, in anguish, and al-Qurtubi assigns the two readings to the same names. At-Tabari's own gloss thickens the first: grief-stricken, the grief having weighed on him and pressed him in. Al-Baghawi and al-Qurtubi both put it as mamlu' ghamman, filled with grief.",
            "bn": "ইয নাদা ওয়াহুয়া মাকযূম: যখন তিনি মাকযূম অবস্থায় ডেকেছিলেন। প্রথম যুগের ব্যাখ্যা দুই দিকে যায়। তাবারী যে সনদগুলো দেন, তাতে ইবন আব্বাস ও মুজাহিদ বলেন মাগমূম, অর্থাৎ দুঃখে কাতর। ইবন কাসীর তাঁদের পাশে সুদ্দীর নামও যোগ করেন। আতা আল-খুরাসানী আর আবু মালিক বলেন মাকরূব, অর্থাৎ যন্ত্রণায় পিষ্ট। কুরতুবীও দুটি মত এই নামগুলোর সঙ্গেই জোড়েন। তাবারীর নিজের ব্যাখ্যা প্রথম অর্থটাকে আরও গাঢ় করে: দুঃখে কাতর, দুঃখ তাঁকে ভারী করে দিয়েছিল, ভেতরে চেপে ধরেছিল। বাগাভী ও কুরতুবী দুজনেই বলেন মামলূউ গাম্মান, দুঃখে ভরা।"
          },
          {
            "en": "Al-Qurtubi keeps a distinction from al-Mawardi between the two words: ghamm is in the heart, and karb is in the breathing. He then records two readings drawn from the root sense of kazm. Ibn Bahr takes makzum as mahbus, confined, since kazm is holding in, as when people say a man kazama his rage, meaning he held his anger back. Al-Mubarrad takes it as one seized by his kazm, the passage of the breath. Al-Qurtubi adds that he treated this and more under Surah Yusuf.",
            "bn": "দুই শব্দের মধ্যে মাওয়ারদীর করা একটি পার্থক্য কুরতুবী উল্লেখ করেন: গাম্ম থাকে অন্তরে, আর কারব থাকে নিঃশ্বাসে। এরপর তিনি কাযম শব্দের মূল অর্থ থেকে আরও দুটি ব্যাখ্যা আনেন। ইবন বাহরের মতে মাকযূম মানে মাহবূস, অর্থাৎ আটকে পড়া। কারণ কাযম মানে ভেতরে ধরে রাখা। লোকে যেমন বলে, অমুক তার রাগ কাযম করেছে, মানে রাগটা চেপে রেখেছে। মুবাররাদের মতে মাকযূম সেই ব্যক্তি, যাকে তার কাযম চেপে ধরেছে, আর কাযম হলো নিঃশ্বাস চলাচলের পথ। কুরতুবী যোগ করেন, এ নিয়ে এবং আরও কিছু কথা তিনি সূরা ইউসুফে বলেছেন।"
          },
          {
            "en": "As-Sa'di offers both senses as alternatives. Either he called from inside the fish, which had closed upon him, or he called while grieved and anxious. The call itself, in as-Sa'di and al-Qurtubi alike, is what 21:87 records: there is no god but You, glory be to You, I have been among the wrongdoers. Ibn Kathir quotes it here with 21:88, which says that Allah answered him and saved him min al-ghamm, from the grief. It is the very word the glosses of makzum reach for.",
            "bn": "সা'দী দুটি অর্থই বিকল্প হিসেবে রাখেন। হয় তিনি ডেকেছিলেন মাছের পেটের ভেতর থেকে, মাছটি তাঁকে চেপে ধরে রেখেছিল। নয়তো ডেকেছিলেন দুঃখ আর দুশ্চিন্তায় ভরা অবস্থায়। ডাকটি কী ছিল, সা'দী আর কুরতুবী দুজনেই বলেন ২১:৮৭ আয়াতের কথাগুলো: আপনি ছাড়া কোনো ইলাহ নেই, আপনি পবিত্র, আমি জালিমদের অন্তর্ভুক্ত ছিলাম। ইবন কাসীর এখানে আয়াতটি ২১:৮৮ আয়াতসহ উদ্ধৃত করেন। সেখানে আছে, আল্লাহ তাঁর ডাকে সাড়া দিলেন আর তাঁকে গাম্ম থেকে, দুঃখ থেকে মুক্ত করলেন। মাকযূমের ব্যাখ্যায় তাফসীরকারেরা ঠিক এই শব্দটির কাছেই যান।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Calling Is Meant",
          "bn": "কোন ডাকের কথা"
        },
        "p": [
          {
            "en": "The commentators do not all hear the same call in idh nada. For al-Qurtubi it means when he prayed in the belly of the fish and said the words of 21:87, and as-Sa'di gives the same words. Al-Baghawi places the call there in a phrase: he called his Lord in the belly of the fish. Ibn Kathir narrates his way to it: the ship, the swallowing, the darkness of the deep, the sea and all within it glorifying Allah in his hearing, and then he called out in the darknesses.",
            "bn": "ইয নাদা কথাটিতে সব তাফসীরকার একই ডাক শোনেন না। কুরতুবীর কাছে এর মানে, যখন তিনি মাছের পেটে দোয়া করেছিলেন আর ২১:৮৭ আয়াতের কথাগুলো বলেছিলেন। সা'দীও একই কথাগুলো আনেন। বাগাভী এক কথায় ডাকটাকে সেখানেই রাখেন: তিনি মাছের পেটে তাঁর রবকে ডেকেছিলেন। ইবন কাসীর ঘটনা বলতে বলতে সেখানে পৌঁছান। জাহাজে চড়া, মাছের পেটে চলে যাওয়া, গভীর সাগরের অন্ধকার। তিনি শুনতে পান, সাগর আর তার ভেতরের সবকিছু আল্লাহর তাসবীহ পড়ছে। তারপর অন্ধকারের পর অন্ধকারের ভেতর থেকে তিনি ডেকে ওঠেন।"
          },
          {
            "en": "Al-Muyassar hears it differently. In its gloss, he called on his Lord filled with grief, asking that the punishment be hastened upon his people. So the two readings part on what the call was. For al-Qurtubi and as-Sa'di it is the glorification and confession that was answered; for al-Muyassar it belongs with the impatience the Prophet ﷺ is told to avoid. Both are reported here as given, with neither chosen. Ibn Kathir adds 37:143 and 37:144: had he not been of those who glorify, he would have stayed in its belly until the Day they are raised.",
            "bn": "মুয়াসসার ডাকটাকে শোনে অন্যভাবে। তার ব্যাখ্যায়, তিনি দুঃখে ভরা অবস্থায় রবকে ডেকেছিলেন, কওমের উপর তাড়াতাড়ি আযাব নামানোর আবেদন নিয়ে। ডাকটি কী ছিল, এখানে এসে দুই ব্যাখ্যা আলাদা হয়ে যায়। কুরতুবী ও সা'দীর কাছে এ হলো সেই তাসবীহ আর স্বীকারোক্তি, যার জবাব এসেছিল। মুয়াসসারের কাছে এ সেই অধৈর্যেরই অংশ, যা থেকে নবী ﷺ-কে দূরে থাকতে বলা হচ্ছে। দুটি ব্যাখ্যাই এখানে যেমন পাওয়া গেছে তেমন রাখা হলো, কোনোটিকে বেছে নেওয়া হলো না। ইবন কাসীর ৩৭:১৪৩ ও ৩৭:১৪৪ আয়াতও আনেন: তিনি যদি তাসবীহকারীদের একজন না হতেন, তবে যেদিন সবাইকে ওঠানো হবে, সেদিন পর্যন্ত মাছের পেটেই থেকে যেতেন।"
          }
        ]
      },
      {
        "h": {
          "en": "None Better Than Yunus",
          "bn": "কেউ যেন না বলে, আমি ইউনুসের চেয়ে উত্তম"
        },
        "p": [
          {
            "en": "Ibn Kathir closes his comment on this verse with a hadith. Imam Ahmad, he says, recorded from Abdullah that the Messenger of Allah ﷺ said it is not fitting for anyone to say he is better than Yunus ibn Matta, and he notes that al-Bukhari recorded it by way of Sufyan ath-Thawri. That narration is in Sahih al-Bukhari, 3412, through Sufyan, al-A'mash and Abu Wa'il from Abdullah, and its wording is: None of you should say, I am better than Yunus. In a second chain, through Musaddad, it adds: Yunus ibn Matta.",
            "bn": "এই আয়াতের আলোচনা ইবন কাসীর শেষ করেন একটি হাদিস দিয়ে। তিনি বলেন, ইমাম আহমাদ আবদুল্লাহ (রাঃ) থেকে বর্ণনা করেছেন, রাসূলুল্লাহ ﷺ বলেছেন, কারও জন্য এ কথা বলা উচিত নয় যে সে ইউনুস ইবন মাত্তার চেয়ে উত্তম। সঙ্গে তিনি জানান, বুখারী তা সুফইয়ান আস-সাওরীর সূত্রে বর্ণনা করেছেন। সেই বর্ণনা সহীহ বুখারীতে আছে, ৩৪১২ নম্বরে, সুফইয়ান, আ'মাশ ও আবু ওয়াইলের মাধ্যমে আবদুল্লাহ (রাঃ) থেকে। তার ভাষা: তোমাদের কেউ যেন না বলে, আমি ইউনুসের চেয়ে উত্তম। মুসাদ্দাদের মাধ্যমে আসা দ্বিতীয় সনদে যোগ হয়েছে: ইউনুস ইবন মাত্তা।"
          },
          {
            "en": "Ibn Kathir adds that the hadith is also in both Sahihs from Abu Hurayrah. Al-Bukhari's report of that narration, 3416, reads: It is not fitting for a servant to say, I am better than Yunus ibn Matta. A sister narration from Ibn Abbas is treated at 37:142. Al-Bukhari placed these reports in his Sahih, his own standard of soundness, and no other grading is claimed for them here.",
            "bn": "ইবন কাসীর আরও বলেন, আবু হুরায়রা (রাঃ) থেকেও হাদিসটি সহীহ বুখারী ও সহীহ মুসলিম দুটিতেই আছে। সেই বর্ণনা বুখারীতে ৩৪১৬ নম্বরে, ভাষা এই: কোনো বান্দার জন্য এ কথা বলা উচিত নয় যে, আমি ইউনুস ইবন মাত্তার চেয়ে উত্তম। ইবন আব্বাস (রাঃ) থেকে আসা আরেকটি বর্ণনা নিয়ে কথা হয়েছে ৩৭:১৪২ আয়াতের লেখায়। বুখারী এসব বর্ণনা তাঁর সহীহ গ্রন্থে রেখেছেন, যেখানে বিশুদ্ধতার মাপকাঠি তাঁর নিজের। এর বাইরে এগুলোর আর কোনো মান এখানে দাবি করা হচ্ছে না।"
          },
          {
            "en": "This needs saying plainly. The verse sets a state before the Prophet ﷺ as a caution. It passes no sentence of its own on Yunus (AS), and nothing in it lets a reader belittle him. The words above about haste, anger and punishment belong to the mufassirun, each under his own name. Two verses on, in 68:50, the same passage says that his Lord chose him and made him one of the righteous, and that verse is left for its own entry. The hadith Ibn Kathir attaches guards the same line from the other side.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নবী ﷺ-এর সামনে একটি অবস্থা তুলে ধরে সতর্ক করার জন্য। ইউনুস (আঃ)-এর ব্যাপারে আয়াতটি নিজে কোনো রায় দেয় না, আর পাঠককে তাঁকে ছোট করে দেখার কোনো সুযোগও দেয় না। ওপরে তাড়াহুড়ো, রাগ আর শাস্তি নিয়ে যে কথাগুলো এসেছে, সেগুলো তাফসীরকারদের। প্রত্যেকের কথা তাঁর নিজের নামেই বলা হয়েছে। দুই আয়াত পরে, ৬৮:৫০ আয়াতে, একই প্রসঙ্গে বলা হয়েছে, তাঁর রব তাঁকে বেছে নিলেন আর নেককারদের একজন করলেন। সে আয়াতের আলোচনা তার নিজের জায়গায় হবে। ইবন কাসীর যে হাদিসটি জুড়ে দিয়েছেন, সেটিও অন্য দিক থেকে একই সীমা টেনে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Staying Inside the Wait",
          "bn": "অপেক্ষার ভেতরে টিকে থাকা"
        },
        "p": [
          {
            "en": "The verse also speaks about the deniers of Makkah, whose harm and rejection the patience is for, and about the judgement that Ibn Kathir and at-Tabari say would come concerning them. It speaks only of what it names: one people's denial of one Messenger ﷺ, and the decree Allah held over them. It licenses nothing against any living person or community. It gives no one the right to point at others as the people whose punishment is being held back.",
            "bn": "আয়াতটি মক্কার অস্বীকারকারীদের কথাও বলে, যাদের দেওয়া কষ্ট আর প্রত্যাখ্যানের জন্যই এই ধৈর্য। আরও বলে সেই ফয়সালার কথা, যা ইবন কাসীর ও তাবারীর মতে তাদের ব্যাপারে আসার ছিল। আয়াতটি কেবল ততটুকুই বলে, যতটুকু তার শব্দে আছে: একটি কওম একজন রাসূল ﷺ-কে অস্বীকার করেছিল, আর আল্লাহ তাদের ব্যাপারে নিজের ফয়সালা ধরে রেখেছিলেন। আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত ব্যবহার করা যায় না। অন্যদের দিকে আঙুল তুলে বলার অধিকারও এটি কাউকে দেয় না যে, এদেরই শাস্তি পিছিয়ে রাখা হয়েছে।"
          },
          {
            "en": "What the verse asks of a reader is quieter. Patience here is not standing still. At-Tabari's gloss keeps the Prophet ﷺ moving, conveying what he was told to convey, and as-Sa'di's keeps the call going. What it rules out is the shortcut of walking away from people because the result is slow, or asking for their ruin because they will not listen. Al-Muyassar counts the delay of victory as part of the decree itself. On that reading the waiting is not a gap in what Allah has decided. It is part of it, and patience is the way to stay inside it.",
            "bn": "পাঠকের কাছে আয়াতটির দাবি আরও নিরিবিলি। এখানে ধৈর্য মানে থেমে থাকা নয়। তাবারীর ব্যাখ্যায় নবী ﷺ চলতেই থাকেন, যা পৌঁছাতে বলা হয়েছে তা পৌঁছে দেন। সা'দীর ব্যাখ্যায় দাওয়াত চলতেই থাকে। আয়াতটি নিষেধ করে সহজ পথে সরে পড়া: ফল আসতে দেরি হচ্ছে বলে মানুষকে ছেড়ে চলে যাওয়া, কিংবা তারা শুনছে না বলে তাদের ধ্বংস চাওয়া। মুয়াসসার বিজয়ের দেরিকেও ফয়সালার অংশ ধরে। এই ব্যাখ্যা ধরলে অপেক্ষাটা আল্লাহর সিদ্ধান্তের কোনো ফাঁক নয়, বরং তারই অংশ। আর ধৈর্য হলো সেই অপেক্ষার ভেতরে টিকে থাকার উপায়।"
          }
        ]
      }
    ]
  },
  "68:49": {
    "sections": [
      {
        "h": {
          "en": "A Favour That Caught Up",
          "bn": "যে অনুগ্রহ সময়মতো পৌঁছাল"
        },
        "p": [
          {
            "en": "Lawla an tadarakahu ni'matun min rabbihi la-nubidha bil-'ara'i wa-huwa madhmum: had a favour from his Lord not reached him, he would have been thrown onto the open land while blameworthy. The verse completes a thought the verse before it opened. In 68:48 the Prophet ﷺ is told to be patient for the decree of his Lord and not to be like the companion of the fish, who called out while weighed down with grief. That verse has its own entry. Here the sentence goes on to name what saved him.",
            "bn": "লাওলা আন তাদারাকাহু নি'মাতুম মিন রাব্বিহী লানুবিযা বিল-আরা-ই ওয়াহুয়া মাযমূম: তাঁর রবের অনুগ্রহ যদি তাঁর কাছে না পৌঁছাত, তাহলে তাঁকে নিন্দিত অবস্থায় খোলা প্রান্তরে ফেলে দেওয়া হতো। আগের আয়াত যে কথা শুরু করেছিল, এ আয়াত তা শেষ করে। ৬৮:৪৮ আয়াতে নবী ﷺ-কে বলা হয়েছে, রবের ফায়সালার জন্য ধৈর্য ধরো, আর মাছের সঙ্গীর মতো হয়ো না, যিনি দুঃখে ভারাক্রান্ত অবস্থায় ডেকেছিলেন। সে আয়াত নিয়ে আলাদা লেখা আছে। এ আয়াত বলে, কী তাঁকে রক্ষা করেছিল।"
          },
          {
            "en": "The sentence turns on lawla, were it not that, and its answer opens with the particle la-: la-nubidha, he would surely have been thrown. What follows lawla is what took place; what follows la- is what that event held back. The favour came, so the outcome in the second half did not. Al-Baghawi glosses the verb with a plainer verb, adrakathu, it reached him, and says when: when his Lord had mercy on him and turned to him. The picture is of mercy arriving in time.",
            "bn": "বাক্যটি ঘুরছে লাওলা শব্দের উপর, যার মানে, যদি না হতো। আর এর জবাব শুরু হয়েছে লা- অব্যয় দিয়ে: লানুবিযা, তাঁকে অবশ্যই ফেলে দেওয়া হতো। লাওলার পরে আছে যা সত্যিই ঘটেছিল। লা-এর পরে আছে সেই পরিণতি, যা ওই ঘটনার কারণে আর ঘটেনি। অনুগ্রহ এসেছিল, তাই দ্বিতীয় অংশের পরিণতি আসেনি। বাগাভী ক্রিয়াটির ব্যাখ্যা দেন আরেকটু সহজ শব্দে, আদরাকাতহু, তাঁর কাছে পৌঁছাল। কখন, তাও বলেন: যখন তাঁর রব তাঁর উপর রহম করলেন আর তাঁর তওবা কবুল করলেন। ছবিটা এমন, রহমত ঠিক সময়ে এসে পৌঁছেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Ways to Say Tadarakahu",
          "bn": "তাদারাকাহু পড়ার তিন রকম"
        },
        "p": [
          {
            "en": "Al-Qurtubi records how the verb was read. The common reading, qira'at al-'amma, is tadarakahu, a past tense: it reached him. Ibn Hurmuz and al-Hasan read taddarakuhu, with the dal doubled, a present tense in which the ta' has merged into the dal. Al-Qurtubi explains it as hikayat al-hal, a narration of the state as it was, as if to say: had it not been that it was said of him, a favour is reaching him. Ibn Abbas and Ibn Mas'ud read tadarakathu, with a feminine ending.",
            "bn": "ক্রিয়াটি কীভাবে পড়া হয়েছে, কুরতুবী তা লিখে রাখেন। সাধারণ কিরাআত, কিরাআতুল আম্মা, হলো তাদারাকাহু, অতীত কাল: তাঁর কাছে পৌঁছাল। ইবন হুরমুয ও হাসান পড়েছেন তাদ্দারাকুহু, দাল-এ তাশদীদ দিয়ে। এটি বর্তমান কালের রূপ, যেখানে তা অক্ষরটি দাল-এর ভেতরে মিশে গেছে। কুরতুবী একে বলেন হিকায়াতুল হাল, অর্থাৎ সে সময়ের অবস্থাটা যেমন ছিল তেমন করে বলা। যেন বলা হচ্ছে: তাঁর ব্যাপারে যদি এ কথা বলা না হতো যে, একটি অনুগ্রহ তাঁর কাছে পৌঁছাচ্ছে। আর ইবন আব্বাস (রাঃ) ও ইবন মাসউদ (রাঃ) পড়েছেন তাদারাকাতহু, স্ত্রীলিঙ্গের চিহ্নসহ।"
          },
          {
            "en": "Al-Qurtubi adds that this last reading goes against the written form of the mushaf, khilaf al-marsum. He also explains why the standard text can pair a masculine verb with a feminine noun. Ni'ma, favour, is feminine in form, but its femininity is not real, ghayr haqiqi, so the verb may follow the meaning and stand in the masculine, while tadarakathu follows the word's outward shape. None of the three readings changes who acted or what was spared. Each says that a favour from his Lord reached him.",
            "bn": "কুরতুবী জানান, শেষ পাঠটি মুসহাফের লিখিত রূপের সঙ্গে মেলে না, খিলাফুল মারসূম। প্রচলিত পাঠে স্ত্রীলিঙ্গ বিশেষ্যের সঙ্গে পুংলিঙ্গ ক্রিয়া কেন বসেছে, তাও তিনি বুঝিয়ে দেন। নি'মা বা অনুগ্রহ শব্দটি দেখতে স্ত্রীলিঙ্গ, কিন্তু এর স্ত্রীলিঙ্গতা প্রকৃত নয়, গাইরু হাকীকী। তাই ক্রিয়া অর্থের দিকে তাকিয়ে পুংলিঙ্গে আসতে পারে। আর তাদারাকাতহু চলে শব্দের বাহ্যিক রূপ ধরে। তিনটি পাঠের কোনোটিই বদলায় না কে কাজটি করলেন বা কী থেকে রক্ষা পাওয়া গেল। প্রতিটিই বলে, তাঁর রবের অনুগ্রহ তাঁর কাছে পৌঁছেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Naming the Favour",
          "bn": "অনুগ্রহটি আসলে কী"
        },
        "p": [
          {
            "en": "What was the favour? Al-Qurtubi says the commentators differed and gives five answers. Ad-Dahhak said it was prophethood. Sa'id ibn Jubayr said it was the worship Yunus (AS) had offered before. Ibn Zayd said it was his call: there is no god but You, glory be to You, I have been among the wrongdoers, the words of 21:87. Ibn Bahr said it was Allah bringing him out of the belly of the fish. A fifth view, introduced with qila, it is said, takes it as mercy from his Lord: He had mercy on him and turned to him.",
            "bn": "অনুগ্রহটি কী ছিল? কুরতুবী বলেন, তাফসীরকারদের মধ্যে মতভেদ আছে, আর তিনি পাঁচটি উত্তর দেন। দাহহাক বলেছেন, তা নবুওয়াত। সাঈদ ইবন জুবাইর বলেছেন, ইউনুস (আঃ) আগে যে ইবাদত করেছিলেন, সেটাই। ইবন যায়দ বলেছেন, তা তাঁর সেই ডাক: আপনি ছাড়া কোনো ইলাহ নেই, আপনি পবিত্র, আমি জালিমদের অন্তর্ভুক্ত ছিলাম। এ কথাগুলো ২১:৮৭ আয়াতের। ইবন বাহরের মতে, আল্লাহ যে তাঁকে মাছের পেট থেকে বের করে আনলেন, সেটাই অনুগ্রহ। পঞ্চম মতটি কুরতুবী আনেন 'বলা হয়' কথাটি দিয়ে: তা তাঁর রবের রহমত। তিনি তাঁর উপর রহম করলেন আর তাঁর তওবা কবুল করলেন।"
          },
          {
            "en": "At-Tabari's paraphrase gives that last reading in full, in his own careful words: had a favour from his Lord not reached the companion of the fish, so that He had mercy on him by it and accepted his repentance from his going off in anger from his Lord. Al-Muyassar finds two steps inside the one favour: Allah granted him the success to repent, tawfiq, and then accepted it. Ma'arif al-Qur'an reports the same core from Maulana Ashraf Ali Thanawi: the favour from his Lord means the acceptance of his repentance.",
            "bn": "তাবারী তাঁর ব্যাখ্যায় এই শেষ মতটিই পুরোপুরি বলেন, নিজের সতর্ক ভাষায়: মাছের সঙ্গীর কাছে যদি তাঁর রবের অনুগ্রহ না পৌঁছাত, যার মাধ্যমে তিনি তাঁর উপর রহম করলেন, আর রবের প্রতি তাঁর রাগ করে চলে যাওয়ার ব্যাপারে তাঁর তওবা কবুল করলেন। মুয়াসসার এক অনুগ্রহের ভেতরে দুটি ধাপ দেখে। প্রথমে আল্লাহ তাঁকে তওবার তাওফীক দিলেন, তারপর সেই তওবা কবুল করলেন। মাআরিফুল কুরআন মাওলানা আশরাফ আলী থানভী থেকে একই মূল কথা জানায়: রবের অনুগ্রহ মানে তাঁর তওবা কবুল হওয়া।"
          },
          {
            "en": "The answers are not far apart, and al-Qurtubi lists them without choosing, so they are kept that way here. Two of them point to something Yunus (AS) did: his worship in earlier days and his call from the dark. The others point to what was done for him: prophethood given, mercy shown, repentance accepted, a release from the fish. Whichever is meant, the verse keeps the source in plain view in two words, min rabbihi, from his Lord. The rest of the sentence depends on that favour arriving.",
            "bn": "উত্তরগুলো একটি থেকে আরেকটি খুব দূরে নয়। কুরতুবী এগুলো পাশাপাশি রাখেন, কোনোটিকে বেছে নেন না, এখানেও তেমনই রাখা হলো। দুটি উত্তর ইউনুস (আঃ)-এর নিজের কাজের দিকে ইশারা করে: আগের দিনগুলোর ইবাদত আর অন্ধকার থেকে তাঁর ডাক। বাকিগুলো দেখায় তাঁর জন্য কী করা হয়েছিল: নবুওয়াত দেওয়া, রহম করা, তওবা কবুল করা, মাছের পেট থেকে মুক্তি। যেটাই উদ্দেশ্য হোক, উৎসটা আয়াত দুই শব্দে স্পষ্ট রাখে: মিন রাব্বিহী, তাঁর রবের পক্ষ থেকে। বাক্যের বাকি অংশ নির্ভর করে সেই অনুগ্রহ পৌঁছানোর উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Land Without Any Cover",
          "bn": "আড়ালহীন খোলা প্রান্তর"
        },
        "p": [
          {
            "en": "Then the place: al-'ara'. At-Tabari defines it as al-fada' min al-ard, the open expanse of the earth, and supports the word with a line from the poet Qays ibn Ja'da, in which the speaker throws down his clothes in al-balad al-'ara', the open country. Al-Qurtubi is more exact: wide, open land with no mountain and no tree in it to give cover. As-Sa'di calls it al-ard al-khaliya, the empty land. Every gloss describes a place where nothing shelters the one who lies in it.",
            "bn": "এবার জায়গাটির কথা: আল-আরা। তাবারী এর অর্থ বলেন আল-ফাদা মিনাল আরদ, জমিনের খোলা বিস্তার। শব্দটির সমর্থনে তিনি কবি কায়স ইবন জা'দার একটি পঙ্‌ক্তি আনেন, যেখানে বক্তা আল-বালাদিল আরা-য়, খোলা ময়দানে নিজের কাপড় ছুড়ে ফেলে। কুরতুবী আরও নিখুঁত করে বলেন: প্রশস্ত খোলা জমিন, যেখানে আড়াল দেওয়ার মতো কোনো পাহাড় নেই, কোনো গাছ নেই। সা'দী বলেন আল-আরদুল খালিয়া, শূন্য জমিন। সব ব্যাখ্যাই এমন এক জায়গার ছবি আঁকে, যেখানে পড়ে থাকা মানুষটিকে কিছুই আড়াল দেয় না।"
          },
          {
            "en": "Al-Baghawi and al-Muyassar both name where the throw would have come from: the belly of the fish. Al-Muyassar gives the open land an adjective, al-muhlika, the land that destroys, where a man in that state could perish. Ibn Kathir's account of these verses ends with Allah commanding the fish, and it cast him onto al-'ara'; the report around that has its own treatment at 37:144. Surah as-Saffat records the throw itself in 37:145: so We threw him onto the open land, while he was ill, wa-huwa saqim.",
            "bn": "বাগাভী ও মুয়াসসার দুজনেই বলেন, কোথা থেকে তাঁকে ফেলা হতো: মাছের পেট থেকে। মুয়াসসার খোলা জমিনের সঙ্গে একটি বিশেষণ জুড়ে দেয়, আল-মুহলিকা, ধ্বংস করে দেয় এমন জমিন। সে অবস্থায় কেউ সেখানে পড়লে মারা যেতে পারত। ইবন কাসীর এ আয়াতগুলোর আলোচনা শেষ করেন এভাবে: আল্লাহ মাছটিকে হুকুম দিলেন, আর সে তাঁকে আল-আরা-য় ফেলে দিল। এর আশপাশের বর্ণনা নিয়ে কথা হয়েছে ৩৭:১৪৪ আয়াতের লেখায়। আর ফেলে দেওয়ার ঘটনাটি সূরা আস-সাফফাত লিখে রেখেছে ৩৭:১৪৫ আয়াতে: আমি তাঁকে খোলা প্রান্তরে ফেলে দিলাম, তিনি তখন অসুস্থ, ওয়াহুয়া সাকীম।"
          }
        ]
      },
      {
        "h": {
          "en": "Thrown Out, Yet Not Blamed",
          "bn": "নিক্ষিপ্ত, তবু নিন্দিত নন"
        },
        "p": [
          {
            "en": "That raises a plain question. If this verse says he would have been thrown onto the open land, and 37:145 says he was thrown there, what did the favour change? Al-Qurtubi answers in a single line: he would have been thrown out blameworthy, but he was thrown out ill and not blameworthy, nubidha saqiman ghayra madhmum. The condition does not rest on the throwing. It rests on the last clause, wa-huwa madhmum, the state he would have been in. The throw took place; the blame did not.",
            "bn": "এখানে একটা সোজা প্রশ্ন ওঠে। এ আয়াত বলছে তাঁকে খোলা প্রান্তরে ফেলা হতো, আর ৩৭:১৪৫ আয়াত বলছে তাঁকে সেখানে ফেলাই হয়েছিল। তাহলে অনুগ্রহ কী বদলাল? কুরতুবী উত্তর দেন এক লাইনে: তাঁকে ফেলা হতো নিন্দিত অবস্থায়, কিন্তু ফেলা হলো অসুস্থ অবস্থায়, নিন্দিত হিসেবে নয়, নুবিযা সাকীমান গাইরা মাযমূম। শর্তটা তাই ফেলে দেওয়ার উপর নয়। শর্তটা শেষ অংশের উপর, ওয়াহুয়া মাযমূম, অর্থাৎ তিনি কোন অবস্থায় থাকতেন তার উপর। ফেলে দেওয়া ঘটেছে, নিন্দা ঘটেনি।"
          },
          {
            "en": "As-Sa'di carries the point further. Allah, he says, covered him with His mercy, taghammadahu bi-rahmatihi, so he was thrown out mamduh, praised, and his state became better than his first state. The word he chooses is the exact opposite of madhmum, cast in the same pattern: one blamed, one praised. On as-Sa'di's reading, the mercy did more than cancel a blame. It left Yunus (AS) on that bare shore in a better state than the one he had been in before any of it began.",
            "bn": "সা'দী কথাটা আরও এগিয়ে নেন। তিনি বলেন, আল্লাহ তাঁকে নিজের রহমতে ঢেকে নিলেন, তাগাম্মাদাহু বিরাহমাতিহী। ফলে তাঁকে ফেলা হলো মামদূহ অবস্থায়, প্রশংসিত হয়ে, আর তাঁর অবস্থা আগের অবস্থার চেয়ে ভালো হয়ে গেল। সা'দীর বেছে নেওয়া শব্দটি মাযমূমের ঠিক উল্টো, গঠনও একই ছাঁচের। একটির মানে নিন্দিত, অন্যটির প্রশংসিত। সা'দীর ব্যাখ্যায় রহমত কেবল নিন্দা সরিয়ে দেয়নি। ওই খোলা তীরে ইউনুস (আঃ)-কে রেখেছে আগের চেয়ে ভালো অবস্থায়।"
          },
          {
            "en": "Ma'arif al-Qur'an gives Thanawi's reading of the same tension by setting this verse beside 37:143 and 37:144. Had Yunus (AS) not offered tasbih and taubah, he would have stayed in the belly of the fish for good. Had he repented but not been favoured with its acceptance, he would have been cast into the wilderness in a reproachable state. Since Allah favoured him by accepting his repentance, Ma'arif says, he was no longer reproachable. Three outcomes are laid side by side, and only the third took place.",
            "bn": "মাআরিফুল কুরআন এ জটের সমাধানে থানভীর ব্যাখ্যা দেয়, আয়াতটিকে ৩৭:১৪৩ ও ৩৭:১৪৪ আয়াতের পাশে রেখে। ইউনুস (আঃ) যদি তাসবীহ ও তওবা না করতেন, চিরদিন মাছের পেটেই থেকে যেতেন। যদি তওবা করতেন কিন্তু তা কবুল হওয়ার অনুগ্রহ না পেতেন, তাহলে মাছ তাঁকে প্রান্তরে ফেলে দিত নিন্দনীয় অবস্থায়। আল্লাহ যেহেতু তাঁর তওবা কবুল করে অনুগ্রহ করলেন, মাআরিফ বলে, তিনি আর নিন্দার যোগ্য রইলেন না। তিনটি সম্ভাব্য পরিণতি পাশাপাশি রাখা হলো। ঘটেছে কেবল তৃতীয়টি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Blame That Never Came",
          "bn": "যে নিন্দা আর আসেনি"
        },
        "p": [
          {
            "en": "At-Tabari says the people of interpretation differed over wa-huwa madhmum. Ibn Abbas, by the chain at-Tabari gives, said it means wa-huwa mulim, one who has done what deserves blame; that is the word Surah as-Saffat uses in 37:142, which has its own entry. Others said mudhnib, and at-Tabari's report gives that to Bakr: one at fault. Al-Qurtubi records both, naming Bakr ibn Abdullah for the second, and adds a third under qila: madhmum means kept far from every good.",
            "bn": "তাবারী বলেন, ওয়াহুয়া মাযমূম কথাটির অর্থ নিয়ে তাফসীরকারদের মধ্যে মতভেদ আছে। তাবারী যে সনদ দেন, তাতে ইবন আব্বাস (রাঃ) বলেছেন, এর মানে ওয়াহুয়া মুলীম, অর্থাৎ যিনি নিন্দার যোগ্য কিছু করেছেন। সূরা আস-সাফফাতের ৩৭:১৪২ আয়াতে এই শব্দটিই এসেছে, আর সে আয়াত নিয়ে আলাদা লেখা আছে। অন্যরা বলেছেন মুযনিব, আর তাবারীর বর্ণনায় এ কথা বকরের: যিনি দোষ করেছেন। কুরতুবী দুটি মতই আনেন, দ্বিতীয়টির সঙ্গে নাম দেন বকর ইবন আবদুল্লাহর। তারপর 'বলা হয়' দিয়ে তৃতীয় একটি মত যোগ করেন: মাযমূম মানে সব কল্যাণ থেকে দূরে সরিয়ে রাখা।"
          },
          {
            "en": "Al-Muyassar renders the phrase as someone who has come with something he would be reproached for, and al-Baghawi as a man blamed and reproached for a fault. Each of these glosses describes the state that the lawla shut out. None is a description of what Yunus (AS) became, because the verse says that state never came about. The commentators' words stand here under their own names, and this article does not repeat them as its own verdict. The Qur'an gives its own verdict in the very next verse.",
            "bn": "মুয়াসসারের ভাষায়, এমন কেউ, যিনি তিরস্কারের যোগ্য কিছু নিয়ে এসেছেন। বাগাভীর ভাষায়, যাঁকে দোষের জন্য নিন্দা ও তিরস্কার করা হয়। এই সব ব্যাখ্যা সেই অবস্থার বর্ণনা, যা লাওলা ঠেকিয়ে দিয়েছে। ইউনুস (আঃ) শেষে কেমন হলেন, এগুলো তার বর্ণনা নয়। কারণ আয়াত নিজেই বলছে, সে অবস্থা কখনো আসেনি। তাফসীরকারদের কথা এখানে তাঁদের নিজ নিজ নামেই রাখা হলো। এ লেখা সেগুলোকে নিজের রায় হিসেবে বলে না। কুরআন তার নিজের রায় দিয়েছে ঠিক পরের আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Or the Plain of Gathering",
          "bn": "নাকি হাশরের ময়দান"
        },
        "p": [
          {
            "en": "Not every reading places this open land on an earthly shore. Al-Qurtubi records a second view under qila: had it not been for Allah's grace upon him, he would have stayed in the belly of the fish until the Day of Resurrection, and then been thrown onto the open land of the Resurrection, blameworthy. He points to 37:143 and 37:144 as its support: had he not been among those who glorify, he would have remained in its belly until the Day they are raised. On this view al-'ara' is the plain where creation is gathered.",
            "bn": "সব ব্যাখ্যা এই খোলা প্রান্তরকে দুনিয়ার কোনো তীরে রাখে না। কুরতুবী 'বলা হয়' দিয়ে দ্বিতীয় একটি মত আনেন। আল্লাহর অনুগ্রহ না থাকলে তিনি কিয়ামত পর্যন্ত মাছের পেটেই থেকে যেতেন, তারপর কিয়ামতের খোলা প্রান্তরে তাঁকে নিন্দিত অবস্থায় ফেলা হতো। এর পক্ষে কুরতুবী দেখান ৩৭:১৪৩ ও ৩৭:১৪৪ আয়াত: তিনি যদি তাসবীহকারীদের একজন না হতেন, তবে যেদিন সবাইকে ওঠানো হবে সেদিন পর্যন্ত মাছের পেটেই থেকে যেতেন। এই মতে আল-আরা হলো সেই ময়দান, যেখানে সব সৃষ্টিকে একত্র করা হবে।"
          },
          {
            "en": "Ma'arif al-Qur'an reports the same view from some other scholars: the wilderness here refers to the plain of Hashr, and the verse means that had Allah not accepted his repentance, he would have been cast onto that plain in a reproachable state. So the readings part on where al-'ara' lies: the bare shore he was in fact thrown onto, or the plain where all are gathered. Al-Qurtubi gives the first as his own gloss and the second as something said. Both are reported here, and neither is chosen.",
            "bn": "মাআরিফুল কুরআন একই মত জানায় অন্য কয়েকজন আলিমের সূত্রে। তাঁদের মতে এখানে খোলা প্রান্তর মানে হাশরের ময়দান। আয়াতের অর্থ তখন দাঁড়ায়: আল্লাহ যদি তাঁর তওবা কবুল না করতেন, তাহলে তাঁকে নিন্দনীয় অবস্থায় সেই ময়দানে ফেলা হতো। তাহলে মতভেদটা হলো আল-আরা কোথায়, তা নিয়ে। যে খোলা তীরে তাঁকে সত্যিই ফেলা হয়েছিল, সেটা? নাকি সেই ময়দান, যেখানে সবাইকে জড়ো করা হবে? প্রথমটি কুরতুবী দেন নিজের ব্যাখ্যা হিসেবে, দ্বিতীয়টি আনেন 'বলা হয়' দিয়ে। দুটিই এখানে রাখা হলো, কোনোটিকে বেছে নেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Chosen in the Next Breath",
          "bn": "পরের নিঃশ্বাসেই বাছাই"
        },
        "p": [
          {
            "en": "The passage does not end on the shore. 68:50 says: so his Lord chose him and made him one of the righteous. Al-Muyassar, which comments on 68:49 and 68:50 together, reads the choosing as Allah selecting him for His message, and the righteous as those whose intentions, deeds and words were sound. Ibn Kathir joins the two verses in sequence: Allah commanded the fish and it cast him onto al-'ara', and for this reason Allah said, so his Lord chose him. Here 68:50 shows where the favour led.",
            "bn": "অংশটি তীরে এসে থেমে যায় না। ৬৮:৫০ আয়াত বলে: অতঃপর তাঁর রব তাঁকে বেছে নিলেন আর নেককারদের একজন করলেন। মুয়াসসার ৬৮:৪৯ ও ৬৮:৫০ আয়াতের ব্যাখ্যা একসঙ্গে দেয়। তার মতে বেছে নেওয়া মানে আল্লাহ তাঁকে নিজের রিসালাতের জন্য বাছাই করলেন। আর নেককার তাঁরা, যাঁদের নিয়ত, আমল ও কথা খাঁটি হয়ে গেছে। ইবন কাসীর দুই আয়াতকে পরপর জুড়ে দেন: আল্লাহ মাছকে হুকুম দিলেন, সে তাঁকে আল-আরা-য় ফেলে দিল, আর এ কারণেই আল্লাহ বলেছেন, অতঃপর তাঁর রব তাঁকে বেছে নিলেন। এখানে ৬৮:৫০ দেখায়, অনুগ্রহ তাঁকে কোথায় নিয়ে গেল।"
          },
          {
            "en": "No tafsir fetched for this verse attaches a hadith to its own words. Ibn Kathir closes his comment on 68:48 to 68:50 together with a narration that al-Bukhari also records in his Sahih (3412), from Abdullah: None of you should say that I am better than Yunus. Its chains and its sister narrations are set out at 68:48. It is named here because the verse and the hadith guard the same honour from two sides: the verse holds the blame back, and the hadith forbids anyone to rank himself above him.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো আনা হয়েছে, তার কোনোটিই এর নিজের শব্দের সঙ্গে কোনো হাদিস জোড়ে না। ইবন কাসীর ৬৮:৪৮ থেকে ৬৮:৫০ পর্যন্ত আয়াতের আলোচনা শেষ করেন একটি বর্ণনা দিয়ে, যা বুখারীও তাঁর সহীহ গ্রন্থে (৩৪১২) আবদুল্লাহ (রাঃ) থেকে এনেছেন: তোমাদের কেউ যেন না বলে, আমি ইউনুসের চেয়ে উত্তম। এর সনদ আর একই ধরনের অন্য বর্ণনাগুলো নিয়ে কথা হয়েছে ৬৮:৪৮ আয়াতের লেখায়। এখানে এর উল্লেখ এজন্য যে, আয়াত আর হাদিস একই মর্যাদা দুই দিক থেকে রক্ষা করে। আয়াত নিন্দাকে ঠেকিয়ে রাখে, আর হাদিস কাউকে তাঁর চেয়ে নিজেকে বড় ভাবতে নিষেধ করে।"
          },
          {
            "en": "This needs saying plainly. The verse describes what would have been, not what was, and it gives no reader leave to speak of Yunus (AS) as blamed. The word madhmum enters his story only to be held back. What the verse offers a reader is closer to home. A favour from Allah may not lift a person off the bare ground they land on. It can change the state in which they lie there, and on this verse that is the difference that counts.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বলছে কী হতে পারত, কী হয়েছিল তা নয়। ইউনুস (আঃ)-কে নিন্দিত বলে উল্লেখ করার কোনো সুযোগ এ আয়াত কোনো পাঠককে দেয় না। মাযমূম শব্দটি তাঁর কাহিনিতে এসেছেই কেবল ঠেকিয়ে দেওয়া হবে বলে। পাঠকের জন্য আয়াতের শিক্ষাটা আরও কাছের। আল্লাহর অনুগ্রহ হয়তো মানুষকে সেই খালি জমিন থেকে তুলে নেয় না, যেখানে সে এসে পড়েছে। কিন্তু সেখানে সে কোন অবস্থায় পড়ে থাকে, তা বদলে দিতে পারে। এ আয়াতে আসল পার্থক্যটা সেখানেই।"
          }
        ]
      }
    ]
  },
  "68:51": {
    "sections": [
      {
        "h": {
          "en": "Almost, and No Further",
          "bn": "প্রায়, এর বেশি নয়"
        },
        "p": [
          {
            "en": "Wa-in yakadu alladhina kafaru la-yuzliqunaka bi-absarihim: and those who disbelieve almost make you slip with their eyes. The surah has just told the Prophet ﷺ to be patient for his Lord's decision and not to be like the companion of the fish (68:48 and 68:49). Now it shows him what that patience will meet: eyes fixed on him so hard that they nearly throw him down when they hear the Reminder, and one sentence said against him, innahu la-majnun, he is surely mad.",
            "bn": "ওয়া ইন ইয়াকাদুল্লাযীনা কাফারূ লাইউযলিকূনাকা বিআবসারিহিম: যারা কুফরি করেছে, তারা যেন চোখ দিয়েই তোমাকে পিছলে ফেলে দেবে। ঠিক আগে সূরাটি নবী ﷺ-কে বলেছে রবের ফয়সালার জন্য ধৈর্য ধরতে, মাছওয়ালার মতো না হতে (৬৮:৪৮ ও ৬৮:৪৯)। এবার দেখানো হচ্ছে, সেই ধৈর্যকে কীসের মুখোমুখি হতে হবে। কুরআন শুনলেই তারা তাঁর দিকে এমন দৃষ্টিতে তাকায়, যেন তাঁকে মাটিতে ফেলে দেবে। আর মুখে একটাই কথা: ইন্নাহু লামাজনূন, সে অবশ্যই পাগল।"
          },
          {
            "en": "Two small words carry the grammar. Al-Qurtubi says the in at the start is lightened from inna, so the clause is not a condition but an assertion: they really do almost. Al-Baghawi adds that the lam on la-yuzliqunaka enters because of that in, and that the sense is wa-yakadu, and they almost. Yakadu is the verb of nearness; it brings the act close and stops there. At-Tabari reads lamma sami'u adh-dhikr as when they heard the Book of Allah being recited, so the look falls on a man reciting.",
            "bn": "ব্যাকরণের ভার বইছে দুটি ছোট শব্দ। কুরতুবী বলেন, শুরুর ‘ইন’ আসলে ‘ইন্না’-র হালকা রূপ। তাই বাক্যটা শর্ত নয়, জোর দিয়ে বলা কথা: তারা সত্যিই প্রায় তা করে ফেলে। বাগাভী যোগ করেন, লাইউযলিকূনাকা শব্দের ‘লাম’ এসেছে ওই ‘ইন’-এর কারণে, আর অর্থ দাঁড়ায় ওয়া ইয়াকাদু, তারা প্রায়। ইয়াকাদু নৈকট্যের ক্রিয়া। কাজটাকে কাছাকাছি এনে সেখানেই থেমে যায়। তাবারী লাম্মা সামিউয যিকর-এর ব্যাখ্যা দেন: যখন তারা আল্লাহর কিতাব তিলাওয়াত হতে শুনল। চাহনিটা তাই পড়ে তিলাওয়াতরত একজন মানুষের উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Eyes That Go Through Like Arrows",
          "bn": "তীরের মতো ভেদ করা চাহনি"
        },
        "p": [
          {
            "en": "At-Tabari gives his own explanation first: they almost pierce you with their eyes from the intensity of their enmity for you, and dislodge you and throw you down when they look at you, in rage at you. From Ibn 'Abbas he brings yunfidhunaka bi-absarihim, they pierce you through with their eyes, and in one chain Ibn 'Abbas explains the image with a word used of arrows: it is said of an arrow, zahaqa or zalaqa, when it goes through. Al-Qurtubi relays the same and says it is Mujahid's view too.",
            "bn": "তাবারী প্রথমে নিজের ব্যাখ্যা দেন: তোমার প্রতি তীব্র শত্রুতার কারণে তারা চোখ দিয়ে তোমাকে প্রায় এফোঁড়-ওফোঁড় করে ফেলে। তোমার দিকে তাকিয়ে রাগে তোমাকে জায়গা থেকে সরিয়ে ছুড়ে ফেলতে চায়। ইবন আব্বাস (রাঃ) থেকে তিনি আনেন ইউনফিযূনাকা বিআবসারিহিম, চোখ দিয়ে তোমাকে ভেদ করে ফেলে। এক সনদে ইবন আব্বাস (রাঃ) ছবিটা বোঝান তীরের একটি শব্দ দিয়ে। তীর লক্ষ্য ভেদ করে বেরিয়ে গেলে আরবরা বলে যাহাকাস সাহম, বা যালাকা। কুরতুবীও কথাটা এনেছেন এবং বলেছেন, এটি মুজাহিদেরও মত।"
          },
          {
            "en": "Qatada, in one of at-Tabari's chains, gives la-yuzhiqunaka; in another, that they pierce you with their eyes out of enmity to the Book of Allah and to the remembrance of Allah. That second gloss ties the look to what he brought, not only to his person. Ad-Dahhak says they pierce you with their eyes out of enmity and hatred. In the same report as Qatada's first gloss, at-Tabari adds al-Kalbi's la-yasra'unaka, they throw you to the ground.",
            "bn": "তাবারীর একটি সনদে কাতাদা বলেন লাইউযহিকূনাকা। আরেক সনদে বলেন, আল্লাহর কিতাব আর আল্লাহর জিকিরের প্রতি শত্রুতা থেকে তারা চোখ দিয়ে তোমাকে বিঁধে ফেলে। এই দ্বিতীয় ব্যাখ্যা চাহনিটাকে কেবল তাঁর ব্যক্তির সঙ্গে নয়, তাঁর আনা বাণীর সঙ্গেও জুড়ে দেয়। দাহহাক বলেন, শত্রুতা আর বিদ্বেষ থেকে তারা চোখ দিয়ে তোমাকে বিঁধে ফেলে। কাতাদার প্রথম ব্যাখ্যার বর্ণনাতেই তাবারী কালবীর কথাও এনেছেন: লাইয়াসরাঊনাকা, তোমাকে মাটিতে আছড়ে ফেলে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Verb, a Dozen Glosses",
          "bn": "এক ক্রিয়া, ডজনখানেক ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Al-Qurtubi gathers the widest list. Al-Kalbi says they throw you down; from al-Kalbi again, and from as-Suddi and Sa'id ibn Jubayr, they turn you from what you are doing in conveying the message. Al-'Awfi says they shoot at you; Mu'arrij, they remove you; an-Nadr ibn Shumayl and al-Akhfash, they lure you into trial. Ibn Zayd says they touch you, Ja'far as-Sadiq that they devour you, and al-Hasan and Ibn Kaysan that they kill you, as people say: he felled me with his glance.",
            "bn": "সবচেয়ে লম্বা তালিকা দেন কুরতুবী। কালবী বলেন, তোমাকে আছড়ে ফেলে। কালবী থেকেই আরেক বর্ণনায়, সঙ্গে সুদ্দী ও সাঈদ ইবন জুবাইর: রিসালাত পৌঁছানোর যে কাজে তুমি আছ, তা থেকে তোমাকে ফিরিয়ে দিতে চায়। আওফী বলেন, তোমার দিকে ছুড়ে মারে। মুআররিজ বলেন, তোমাকে সরিয়ে দেয়। নাদর ইবন শুমাইল ও আখফাশ বলেন, তোমাকে ফিতনায় ফেলে। ইবন যায়দ বলেন, তোমাকে ছুঁয়ে দেয়। জাফর সাদিক বলেন, তোমাকে গিলে খায়। হাসান ও ইবন কায়সান বলেন, তোমাকে মেরে ফেলে, যেমন লোকে বলে: চাহনি দিয়েই আমাকে ধরাশায়ী করল।"
          },
          {
            "en": "He then shows why such different words can stand together. Zalaqahu and azlaqahu, he says, mean to move someone aside and put him at a distance, and the root is also used of shaving the head. The core of the word is removal, and for the Prophet ﷺ that could only mean his destruction and death. Al-Harawi, as al-Qurtubi relays him, reads it: they would strike you with their eyes and remove you from the station in which Allah placed you, out of enmity for you.",
            "bn": "এত ভিন্ন ভিন্ন শব্দ কীভাবে একসঙ্গে খাটে, কুরতুবী তা-ও দেখান। যালাকাহু আর আযলাকাহু মানে কাউকে একপাশে সরিয়ে দূরে ঠেলে দেওয়া। মাথা কামানো বোঝাতেও এ ধাতু চলে। শব্দটার মূলে তাই আছে সরিয়ে দেওয়া। নবী ﷺ-এর বেলায় তার অর্থ একটাই হতে পারত: তাঁর ধ্বংস ও মৃত্যু। কুরতুবী হারাভীর ব্যাখ্যাও আনেন। শত্রুতা থেকে তারা চোখ দিয়ে তোমাকে আঘাত করে সেই জায়গা থেকে সরিয়ে দিতে চায়, যেখানে আল্লাহ তোমাকে দাঁড় করিয়েছেন।"
          },
          {
            "en": "The other sources overlap without matching. Al-Baghawi has as-Suddi say they strike you with their eyes, and gives an-Nadr ibn Shumayl the gloss ya'inunaka, they strike you with the eye, where al-Qurtubi gave him they lure you into trial. Ma'arif al-Qur'an, citing Raghib, takes izlaq as tripping someone up or making him fall. At-Tabari, al-Qurtubi and al-Baghawi record that Madinah read la-yazliqunaka and the rest la-yuzliqunaka, two dialects with one meaning. Al-Qurtubi calls la-yuzhiqunaka, from Ibn Mas'ud and others, a reading by way of explanation.",
            "bn": "অন্য সূত্রগুলো কিছুটা মেলে, পুরোটা মেলে না। বাগাভীতে সুদ্দী বলেন, চোখ দিয়ে তোমাকে আঘাত করে। নাদর ইবন শুমাইলের নামে বাগাভী দেন ইউইনূনাকা, তোমাকে নজর লাগায়; অথচ কুরতুবী তাঁর নামে দিয়েছেন ফিতনায় ফেলার অর্থ। মাআরিফুল কুরআন রাগিবের বরাতে ইযলাক মানে ধরে পা হড়কে দেওয়া বা ফেলে দেওয়া। তাবারী, কুরতুবী ও বাগাভী জানান, মদীনার কারীরা পড়েছেন লাইয়াযলিকূনাকা, বাকিরা লাইউযলিকূনাকা। দুটোই একই অর্থের দুই উপভাষা। ইবন মাসঊদ (রাঃ) প্রমুখের লাইউযহিকূনাকা পাঠকে কুরতুবী বলেন ব্যাখ্যামূলক পাঠ।"
          }
        ]
      },
      {
        "h": {
          "en": "Envy's Eye or Hatred's Glare",
          "bn": "বদনজর, নাকি বিদ্বেষের চাহনি"
        },
        "p": [
          {
            "en": "Behind the glosses lies a real disagreement over what kind of look this was. One side reads it as the evil eye. Ibn Kathir, after Ibn 'Abbas and Mujahid, explains la-yuzliqunaka as they strike you with their eyes, meaning they envy you out of their hatred for you, were it not for Allah's shielding and protection of you. He adds that the verse is evidence that the eye's striking and its effect are real, by the command of Allah. Al-Muyassar and as-Sa'di also read it as the eye.",
            "bn": "এসব ব্যাখ্যার পেছনে আছে সত্যিকারের এক মতভেদ: চাহনিটা কী ধরনের ছিল? একটা পক্ষ বলেন, এটা বদনজর। ইবন কাসীর ইবন আব্বাস (রাঃ) ও মুজাহিদের বরাতে লাইউযলিকূনাকা-র অর্থ করেন: চোখ দিয়ে তোমাকে নজর লাগায়। মানে, তোমার প্রতি বিদ্বেষ থেকে তারা তোমাকে হিংসা করে, আর আল্লাহ তোমাকে আগলে না রাখলে তা লেগেই যেত। তিনি যোগ করেন, এ আয়াত প্রমাণ করে যে আল্লাহর হুকুমে বদনজরের আঘাত ও প্রভাব সত্য। মুয়াসসার ও সা'দীও একে বদনজর হিসেবেই পড়েন।"
          },
          {
            "en": "The other side comes through al-Baghawi. Ibn Qutayba says the verse does not mean they strike you with their eyes as one with the eye strikes what pleases him; it means that when you recite the Qur'an they look at you so hard, with enmity and hatred, that the look almost brings you down. Az-Zajjaj says the same and cites the Arab saying: he looked at me in a way that nearly felled me, nearly ate me. The case made for this reading is that the look is joined to hearing the Reminder, which they bitterly hated.",
            "bn": "অন্য মতটা আসে বাগাভীর মাধ্যমে। ইবন কুতাইবা বলেন, এর মানে এই নয় যে বদনজরওয়ালা যেমন পছন্দের জিনিসে নজর লাগায়, তারা তেমনি তোমাকে নজর লাগায়। মানে হলো, তুমি কুরআন পড়লে তারা শত্রুতা আর বিদ্বেষ নিয়ে এমন কড়া চোখে তাকায় যে সে চাহনি তোমাকে প্রায় ফেলে দেয়। যাজ্জাজও একই কথা বলেন, আর আরবদের প্রচলিত কথা টানেন: এমনভাবে তাকাল, যেন আমাকে আছড়ে ফেলবে, যেন গিলে খাবে। এ মতের পক্ষে যুক্তি হলো, চাহনিটা জোড়া হয়েছে কুরআন শোনার সঙ্গে, আর কুরআন শোনা তারা ভীষণ অপছন্দ করত।"
          },
          {
            "en": "Al-Qurtubi sets the two sides against each other. He relays al-Qushayri's objection: the eye strikes with admiration and approval, not with loathing and hatred. Al-Qurtubi answers that the words of the commentators and linguists support his reading, that their aim in looking at him was to kill him, and that loathing a thing does not stop it being struck by the eye out of enmity. The meaning that gathers it all, he says, is that they strike you with the eye. At-Tabari gave both: piercing with enmity as his own view, and the eye under it is said.",
            "bn": "কুরতুবী দুই পক্ষকে মুখোমুখি দাঁড় করান। তিনি কুশাইরীর আপত্তি তুলে ধরেন: বদনজর লাগে মুগ্ধতা আর ভালো লাগা থেকে, ঘৃণা আর বিদ্বেষ থেকে নয়। কুরতুবীর জবাব, মুফাসসির ও ভাষাবিদদের কথা তাঁর ব্যাখ্যার পক্ষে। তাদের তাকানোর উদ্দেশ্য ছিল তাঁকে মেরে ফেলা, আর কোনো কিছু অপছন্দ করলেও শত্রুতাবশে তাতে নজর লাগতে পারে। তাঁর মতে সব কথার সারকথা: তারা তোমাকে নজর লাগায়। তাবারী দুটোই দিয়েছেন। শত্রুতায় বিঁধে ফেলা তাঁর নিজের মত, আর ‘বলা হয়েছে’ বলে এনেছেন বদনজরের কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Stories Told of the Occasion",
          "bn": "উপলক্ষ নিয়ে যত কাহিনি"
        },
        "p": [
          {
            "en": "Several commentators tell stories about the occasion, and none of them gives a chain it confirms. Al-Baghawi and al-Qurtubi say the disbelievers wanted to strike the Prophet ﷺ with the eye, and a group of Quraysh looked at him and said: we have never seen his like, nor the like of his proofs. Both add, under it is said, that the eye was known among Banu Asad, so that a fat camel or cow would pass one of them and collapse soon after. At-Tabari's it is said carries a similar report of Quraysh.",
            "bn": "কয়েকজন মুফাসসির উপলক্ষ নিয়ে কাহিনি বলেছেন, তবে কোনোটার সনদই তাঁরা প্রমাণিত বলে দেখাননি। বাগাভী ও কুরতুবী বলেন, কাফিররা নবী ﷺ-কে বদনজরে ঘায়েল করতে চেয়েছিল। কুরাইশের একদল তাঁর দিকে তাকিয়ে বলেছিল: এমন মানুষ আমরা আর দেখিনি, তাঁর মতো যুক্তিও না। দুজনেই ‘বলা হয়’ বলে যোগ করেন, বনু আসাদে বদনজরের খ্যাতি ছিল। মোটাতাজা উট বা গাভি তাদের একজনের সামনে দিয়ে গেলে অল্পক্ষণ পরই লুটিয়ে পড়ত। তাবারীও ‘বলা হয়েছে’ বলে কুরাইশ সম্পর্কে এমনই এক বর্ণনা আনেন।"
          },
          {
            "en": "Both also relay from al-Kalbi the story of an Arab who would go without food for a few days and then praise the camels passing his tent, after which some of them fell. The disbelievers asked him to do the same to the Prophet ﷺ, and, the report says, Allah protected His Prophet. Al-Qurtubi gives a line of verse the man is said to have recited and notes that al-Mawardi tells something similar; Ma'arif retells it through al-Baghawi. These are reports of the occasion, and nothing here is built on them.",
            "bn": "কালবী থেকেও দুজনে এক আরবের কাহিনি আনেন। লোকটা কয়েক দিন না খেয়ে থাকত, তারপর তাঁবুর পাশ দিয়ে যাওয়া উটের প্রশংসা করত, আর অল্প পরেই কয়েকটা উট মরে পড়ে যেত। কাফিররা তাকে নবী ﷺ-এর উপর একই কাজ করতে বলে। বর্ণনা বলছে, আল্লাহ তাঁর নবীকে রক্ষা করেন। কুরতুবী লোকটার আবৃত্তি করা বলে কথিত এক পঙক্তিও দেন, আর জানান মাওয়ারদীও এমন বর্ণনা দিয়েছেন। মাআরিফুল কুরআন বাগাভীর সূত্রে কাহিনিটা আবার বলে। এগুলো উপলক্ষের বর্ণনা মাত্র। এখানে এগুলোর উপর কিছুই দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Refuge in the Perfect Words",
          "bn": "পূর্ণাঙ্গ বাণীর আশ্রয়"
        },
        "p": [
          {
            "en": "No tafsir fetched for this verse attaches a sound hadith to it. Ibn Kathir instead gathers general narrations on the eye from many routes, to support his point that its effect is real by Allah's command. The best known, al-'aynu haqq, and the story of Sahl ibn Hunayf and 'Amir ibn Rabi'ah (RA) are discussed at 12:67 and not retold here. Some in his list are only mentioned: a report from Abu Sa'id on the Mu'awwidhatan and the eye, which at-Tirmidhi grades hasan gharib, and others Ibn Kathir himself calls gharib.",
            "bn": "এ আয়াতের জন্য আনা কোনো তাফসীরই কোনো সহীহ হাদীসকে আয়াতটির সঙ্গে যুক্ত করেনি। ইবন কাসীর বরং বদনজর নিয়ে নানা সূত্রের সাধারণ হাদীস জড়ো করেছেন, তাঁর এ কথার পক্ষে যে আল্লাহর হুকুমে বদনজরের প্রভাব সত্য। সবচেয়ে পরিচিত হাদীস আল-আইনু হাক্ক, আর সাহল ইবন হুনাইফ ও আমির ইবন রাবীআ (রাঃ)-এর ঘটনা ১২:৬৭ আয়াতের আলোচনায় এসেছে, এখানে আবার বলা হলো না। তাঁর তালিকার কিছু বর্ণনা শুধু উল্লেখযোগ্য: মুআওয়িযাতাইন ও বদনজর নিয়ে আবূ সাঈদ (রাঃ)-এর এক বর্ণনা, যাকে তিরমিযী বলেছেন হাসান গারীব, আর কয়েকটি, যেগুলোকে ইবন কাসীর নিজেই গারীব বলেছেন।"
          },
          {
            "en": "Al-Bukhari records from Ibn 'Abbas (RA): “The Prophet (ﷺ) used to seek Refuge with Allah for Al-Hasan and Al-Husain and say: \"Your forefather (i.e. Abraham) used to seek Refuge with Allah for Ishmael and Isaac by reciting the following: 'O Allah! I seek Refuge with Your Perfect Words from every devil and from poisonous pests and from every evil, harmful, envious eye.' \"” (Bukhari 3371). Ibn Kathir gives it through another route and says al-Bukhari and the compilers of the Sunan recorded it. Like the rest, it is general and not attached to this verse.",
            "bn": "বুখারী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ হাসান ও হুসাইনের জন্য আশ্রয় চাইতেন আর বলতেন: ‘তোমাদের পিতা এ কথাগুলো দিয়ে ইসমাঈল ও ইসহাকের জন্য আশ্রয় চাইতেন: আমি আল্লাহর পূর্ণাঙ্গ বাণীসমূহের আশ্রয় চাই প্রত্যেক শয়তান ও বিষাক্ত প্রাণী থেকে, আর প্রত্যেক অনিষ্টকর চোখ থেকে।’ (আমাদের অনুবাদ) (বুখারী ৩৩৭১)। ইবন কাসীর অন্য এক সূত্রে হাদীসটি এনে বলেন, বুখারী ও সুনান সংকলকেরা এটি বর্ণনা করেছেন। বাকিগুলোর মতো এটিও সাধারণ হাদীস, এ আয়াতের সঙ্গে যুক্ত নয়।"
          },
          {
            "en": "Muslim records the words Jibril used when the Prophet ﷺ was unwell: “Abu Sa'id reported that Gabriel came to Allah's Messenger (ﷺ) and said: Muhammad, have you fallen ill? Thereupon he said: Yes. He (Gabriel) said: \"In the name of Allah I exorcise you from everything and safeguard you from every evil that may harm you and from the eye of a jealous one. Allah would cure you and I invoke the name of Allah for you.\"” (Muslim 2186). Both narrations meet the eye with the name of Allah, not with suspicion of anyone.",
            "bn": "নবী ﷺ অসুস্থ হলে জিবরীল (আঃ) যে কথাগুলো বলেছিলেন, মুসলিম তা বর্ণনা করেন আবূ সাঈদ (রাঃ) থেকে। জিবরীল এসে বললেন, ‘হে মুহাম্মাদ, আপনি কি অসুস্থ?’ তিনি বললেন, ‘হ্যাঁ।’ জিবরীল বললেন: ‘আল্লাহর নামে আপনাকে ঝাড়ফুঁক করছি, যা কিছু আপনাকে কষ্ট দেয় তার সব থেকে, প্রত্যেক প্রাণের অনিষ্ট বা হিংসুকের চোখ থেকে। আল্লাহ আপনাকে আরোগ্য দিন। আল্লাহর নামে আপনাকে ঝাড়ফুঁক করছি।’ (আমাদের অনুবাদ) (মুসলিম ২১৮৬)। দুটি হাদীসই একই পথে বদনজরের মোকাবিলা করে, আল্লাহর নাম দিয়ে, কাউকে সন্দেহ করে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Mad, Said Over the Reminder",
          "bn": "কুরআন শুনে ‘পাগল’ বলা"
        },
        "p": [
          {
            "en": "Wa yaquluna innahu la-majnun: and they say, he is surely mad. At-Tabari spells out the charge: these idolaters say Muhammad is mad, and that what he has brought them is the raving he raves in his madness. Al-Baghawi ties the word to the same moment as the look: they attribute madness to him when they hear him recite the Qur'an. Ibn Kathir joins the two halves of the verse: they look down on him with their eyes and hurt him with their tongues, calling him mad because he came with the Qur'an.",
            "bn": "ওয়া ইয়াকূলূনা ইন্নাহু লামাজনূন: আর তারা বলে, সে অবশ্যই পাগল। তাবারী অভিযোগটা খুলে বলেন: এই মুশরিকরা বলে মুহাম্মাদ পাগল, আর তিনি যা নিয়ে এসেছেন তা পাগলামির ঘোরে বকা প্রলাপ। বাগাভী শব্দটাকে চাহনির সেই মুহূর্তের সঙ্গেই জোড়েন: তাঁকে কুরআন পড়তে শুনলে তারা তাঁকে পাগল বলত। ইবন কাসীর আয়াতের দুই অংশ মিলিয়ে দেন। চোখ দিয়ে তারা তাঁকে তুচ্ছ করে, জিভ দিয়ে কষ্ট দেয়, আর কুরআন নিয়ে আসার কারণেই তাঁকে পাগল বলে।"
          },
          {
            "en": "As-Sa'di separates two kinds of harm. Striking him with their eyes, out of envy, rage and fury, was the furthest they could reach in harm by deed, and Allah was his guardian and helper. Harm by word they gave freely, saying whatever their hearts suggested: now madman, now sorcerer, now poet. The charge of madness is answered at the surah's opening, in 68:2 and 68:6, and Ma'arif al-Qur'an notes that the surah rebuts it again, in a different style, at its close in 68:52.",
            "bn": "সা'দী দুই রকম কষ্টকে আলাদা করেন। হিংসা, রাগ আর ক্ষোভ থেকে চোখ দিয়ে তাঁকে ঘায়েল করতে চাওয়াই ছিল কাজের মাধ্যমে কষ্ট দেওয়ার শেষ সীমা, এর বেশি তারা পারেনি। আর আল্লাহ ছিলেন তাঁর হেফাজতকারী ও সাহায্যকারী। মুখের কষ্ট তারা দিয়েছে অবাধে, মনে যা আসত তা-ই বলত: কখনো পাগল, কখনো জাদুকর, কখনো কবি। পাগল অপবাদের জবাব সূরার শুরুতেই আছে, ৬৮:২ ও ৬৮:৬ আয়াতে। মাআরিফুল কুরআন বলে, সূরার শেষে ৬৮:৫২ আয়াতে ভিন্ন ভঙ্গিতে আবার তা খণ্ডন করা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Kept Safe Under the Glare",
          "bn": "কড়া চাহনির নিচেও নিরাপদ"
        },
        "p": [
          {
            "en": "At bottom the verse is about protection. Al-Muyassar builds the condition into its gloss: they would strike you with the eye, out of hatred for you, but for Allah's shielding and protection of you. Ibn Kathir says the same, and as-Sa'di opens by saying that Allah gave him the good outcome, for the outcome belongs to the God-fearing, and his enemies got nothing from him but what grieved them. The verse that began with almost ends, in each of their readings, with a Prophet kept safe.",
            "bn": "মূলত আয়াতটা হেফাজতের কথা বলে। মুয়াসসার ব্যাখ্যার ভেতরেই শর্তটা জুড়ে দেয়: বিদ্বেষের কারণে তারা তোমাকে নজর লাগিয়েই দিত, যদি না আল্লাহ তোমাকে আগলে রাখতেন। ইবন কাসীরও একই কথা বলেন। সা'দী শুরুই করেন এভাবে: আল্লাহ তাঁকে শুভ পরিণাম দিয়েছেন, কেননা শেষ ফল মুত্তাকীদেরই, আর শত্রুরা তাঁর কাছ থেকে নিজেদের মনঃকষ্ট ছাড়া কিছুই পায়নি। যে আয়াত শুরু হয়েছিল ‘প্রায়’ দিয়ে, তাঁদের প্রত্যেকের পাঠে তা শেষ হয় নিরাপদ এক নবীতে।"
          },
          {
            "en": "That decides what the verse can be used for. It describes particular people who glared at the Prophet ﷺ in hatred while he recited, and it licenses nothing against any living person or community. It gives no one leave to suspect a neighbour, a relative or a guest of carrying the eye, as 12:67 also makes plain. Ma'arif relays from al-Hasan al-Basri a practice of reciting these verses over one struck by the eye; it is his practice, given there without a chain, and is only mentioned here.",
            "bn": "আয়াতটা দিয়ে কী করা যায়, তা এখান থেকেই ঠিক হয়। আয়াতটি নির্দিষ্ট কিছু লোকের বর্ণনা দেয়, যারা তিলাওয়াতের সময় বিদ্বেষ নিয়ে নবী ﷺ-এর দিকে কটমট করে তাকাত। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। প্রতিবেশী, আত্মীয় বা মেহমানকে বদনজরওয়ালা বলে সন্দেহ করার অনুমতিও দেয় না, ১২:৬৭ আয়াতের আলোচনাতেও যা স্পষ্ট। মাআরিফুল কুরআন হাসান বাসরী থেকে বদনজর লাগা মানুষের উপর এ আয়াতগুলো পড়ার একটি আমল আনে। সেটা তাঁর আমল, সেখানে সনদ ছাড়াই এসেছে, তাই এখানে শুধু উল্লেখ করা হলো।"
          },
          {
            "en": "What it asks of the reader turns inward, back to 68:48. Patience for the Lord's decision there meant staying with people who would not listen; here it means reciting on under looks that nearly felled him and words that called him mad. Hard looks may come to anyone who holds to what is true. The verse sets Allah's protection above them, and it leaves the reader two tasks: to keep going, and to watch his own heart for the envy that Ibn Kathir found behind the look.",
            "bn": "পাঠকের কাছে আয়াতটা যা চায়, তা ভেতরের দিকে, ৬৮:৪৮ আয়াতের দিকে ফিরে যায়। সেখানে রবের ফয়সালার জন্য ধৈর্য মানে ছিল যারা শোনে না তাদের মাঝে টিকে থাকা। এখানে তার মানে, যে চাহনি প্রায় ফেলে দিচ্ছিল আর যে কথা পাগল বলছিল, তার মধ্যেও তিলাওয়াত চালিয়ে যাওয়া। সত্যে অটল যে কারও দিকেই কড়া চাহনি আসতে পারে। আয়াত সেগুলোর উপরে রেখেছে আল্লাহর হেফাজত। আর পাঠকের জন্য রেখে গেছে দুটি কাজ: থেমে না যাওয়া, আর নিজের মনে সেই হিংসার দিকে নজর রাখা, যা ইবন কাসীর ওই চাহনির পেছনে দেখেছিলেন।"
          }
        ]
      }
    ]
  }
});
