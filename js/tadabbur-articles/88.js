/**
 * Tadabbur long-form articles — surah 88.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "88:1": {
    "sections": [
      {
        "h": {
          "en": "A Surah That Opens on News",
          "bn": "খবর দিয়ে শুরু এক সূরা"
        },
        "p": [
          {
            "en": "Hal ataka hadithu al-ghashiya: has the news of the Overwhelming reached you? The verse has 4 Arabic words. Hal opens a question; ataka is has it come to you; hadithu is the news or account of; and al-ghashiya is that which covers over. The verse opens Surat al-Ghashiya, and the surah takes its name from this last word. Al-Qurtubi records that the surah is Makkan by the statement of all, with 26 verses; Ibn Kathir and al-Baghawi also call it Makkan.",
            "bn": "হাল আতাকা হাদিসুল গাশিয়াহ: আচ্ছন্নকারীর খবর কি আপনার কাছে পৌঁছেছে? আরবিতে আয়াতটি মাত্র ৪ শব্দের। হাল দিয়ে প্রশ্ন শুরু হয়। আতাকা মানে তোমার কাছে এসেছে কি। হাদিসু মানে খবর বা বৃত্তান্ত। আর আল-গাশিয়াহ মানে যা ঢেকে ফেলে। এ আয়াত দিয়েই সূরা গাশিয়াহর শুরু, আর সূরার নামও এসেছে এই শেষ শব্দটি থেকে। কুরতুবী লিখেছেন, সবার মতেই সূরাটি মাক্কী, আর এর আয়াত ২৬টি। ইবন কাসীর ও বাগাভীও সূরাটির শুরুতে একে মাক্কী বলেছেন।"
          },
          {
            "en": "The verse names something and then holds it back. Nothing inside these words says what the Overwhelming is; the listener is given a title and a question, and waits. The verse that follows, 88:2, begins to describe faces on that Day, and it has its own entry. This article stays with this verse: what the commentators consulted for this verse say about the question, about the news and about the name al-ghashiya, and why the surah was heard so often in the Prophet's prayers ﷺ.",
            "bn": "আয়াতটি একটা নাম বলে, তারপর থেমে যায়। আচ্ছন্নকারী আসলে কী, এই শব্দগুলোর ভেতরে তার কোনো বিবরণ নেই। শ্রোতার হাতে থাকে শুধু একটা নাম আর একটা প্রশ্ন, বাকিটার জন্য তাকে অপেক্ষা করতে হয়। পরের আয়াত ৮৮:২ সেদিনের কিছু মুখের বর্ণনা শুরু করে, তার আলোচনা আলাদা আছে। এ লেখা এ আয়াতেই থাকবে। দেখা হবে, এ আয়াতের জন্য খুঁজে আনা তাফসীরগুলো প্রশ্নটি, খবর শব্দটি আর আল-গাশিয়াহ নামটি নিয়ে কী বলে। আর দেখা হবে, নবী ﷺ-এর সালাতে সূরাটি কেন এত বেশি শোনা যেত।"
          }
        ]
      },
      {
        "h": {
          "en": "Hal Ataka, Heard Three Ways",
          "bn": "হাল আতাকা: তিন রকম শোনা"
        },
        "p": [
          {
            "en": "The commentators do not hear the opening hal in a single way. Al-Qurtubi reports from Qutrub that hal here carries the meaning of qad, the particle that marks a thing as having truly happened, and compares hal ata 'ala al-insan in 76:1. On that reading he paraphrases: qad ja'aka ya Muhammad, the news of the Overwhelming has come to you, O Muhammad. Al-Baghawi's gloss, the shortest of the texts consulted here, takes the same line: qad ataka hadithu al-qiyama, the news of the Resurrection has come to you.",
            "bn": "শুরুর হাল শব্দটিকে তাফসীরকারেরা একভাবে শোনেননি। কুরতুবী কুতরুব থেকে বর্ণনা করেন, এখানে হাল এসেছে কাদ অর্থে। কাদ সেই শব্দ, যা বোঝায় ঘটনাটা সত্যিই ঘটে গেছে। তুলনা হিসেবে তিনি ৭৬:১ আয়াতের হাল আতা আলাল ইনসান উল্লেখ করেন। এ পাঠ ধরে তিনি অর্থ করেন: কাদ জাআকা ইয়া মুহাম্মাদ, হে মুহাম্মাদ, আচ্ছন্নকারীর খবর তোমার কাছে এসে গেছে। দেখা তাফসীরগুলোর মধ্যে বাগাভীর ব্যাখ্যা সবচেয়ে ছোট, তিনিও একই পথে যান: কাদ আতাকা হাদিসুল কিয়ামাহ, কিয়ামতের খবর তোমার কাছে এসেছে।"
          },
          {
            "en": "Others keep the form of a question. The Muyassar writes: has there come to you, ayyuha ar-rasul, O Messenger, the news of the Resurrection, and leaves it a question. At-Tabari keeps the words as Allah's address to His Prophet ﷺ, hal ataka ya Muhammad, and moves straight on to what the news is. The same opening, with al-junud, the hosts, in place of al-ghashiya, stands at 85:17, and that entry sets out how the commentators heard the question there.",
            "bn": "অন্যরা প্রশ্নের রূপটাই রেখে দেন। মুয়াসসার লেখে: আইয়ুহার রাসূল, হে রাসূল, কিয়ামতের খবর কি তোমার কাছে এসেছে? প্রশ্নটাকে প্রশ্ন হিসেবেই সেখানে রাখা হয়েছে। তাবারী শব্দগুলোকে নবী ﷺ-এর প্রতি আল্লাহর সম্বোধন হিসেবে পড়েন, হাল আতাকা ইয়া মুহাম্মাদ, তারপর সোজা চলে যান খবরটা কী, সেই আলোচনায়। একই শুরু ৮৫:১৭ আয়াতেও আছে, সেখানে আল-গাশিয়াহর জায়গায় আল-জুনূদ, অর্থাৎ বাহিনী। সেখানে তাফসীরকারেরা প্রশ্নটা কীভাবে শুনেছেন, তা ওই আয়াতের আলোচনায় পাওয়া যাবে।"
          },
          {
            "en": "Al-Qurtubi records two further readings. Under 'it is said', hal ataka means: this was not part of your knowledge, nor of your people's. Ibn Abbas, he reports, said it had not come to him before in the detail given here. And al-Kalbi held that the words came out as a question to the Messenger ﷺ with the sense: if the news of the Overwhelming had not come to you, it has now come. The texts consulted here thus give an affirmation, a question, and a question that answers itself. All are kept, and none is chosen here.",
            "bn": "কুরতুবী আরও দুটি পাঠ উল্লেখ করেন। প্রথমটি তিনি আনেন 'বলা হয়' দিয়ে: হাল আতাকার অর্থ, এ বিষয় তোমার জানা ছিল না, তোমার কওমেরও না। তিনি ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, এখানে যত বিস্তারিতভাবে এসেছে, খবরটা আগে সেভাবে তাঁর কাছে আসেনি। আর কালবীর মত হলো, কথাটা রাসূল ﷺ-এর প্রতি প্রশ্নের আকারে এসেছে, অর্থ এই: আচ্ছন্নকারীর খবর যদি তোমার কাছে না এসে থাকে, তবে এখন এসে গেল। দেখা তাফসীরগুলোতে তাহলে তিনটি রূপ মেলে: নিশ্চিত ঘোষণা, প্রশ্ন, আর এমন প্রশ্ন যা নিজেই নিজের উত্তর। তিনটিই এখানে রাখা হলো, কোনোটিকে বেছে নেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Hadith as a Report",
          "bn": "হাদিস মানে এখানে খবর"
        },
        "p": [
          {
            "en": "The third word is hadith. A reader who knows it mainly as the name for reports of the Prophet ﷺ should hear it here in the plain sense at-Tabari gives: hadithu al-ghashiya, ya'ni qissatuha wa khabaruha, that is, its story and its report. The Muyassar puts khabar, report, in its place in a plain paraphrase. Al-Baghawi keeps the word hadith as it stands and adds only what the news is about, the Resurrection. The question, then, is whether an account has reached the one addressed.",
            "bn": "তৃতীয় শব্দ হাদিস। নবী ﷺ-এর বাণীর বর্ণনা হিসেবেই শব্দটা আমাদের বেশি চেনা। কিন্তু এখানে তাবারী এর সাধারণ অর্থটা দেন: হাদিসুল গাশিয়াহ, ইয়া'নী কিসসাতুহা ওয়া খাবারুহা, অর্থাৎ তার কাহিনি ও তার খবর। মুয়াসসার সহজ ভাষায় অর্থ করতে গিয়ে শব্দটির জায়গায় খাবার, মানে খবর, বসিয়েছে। বাগাভী হাদিস শব্দটি যেমন আছে তেমনই রাখেন, শুধু জুড়ে দেন খবরটা কিসের, কিয়ামতের। তাহলে প্রশ্নটা হলো: যাকে সম্বোধন করা হচ্ছে, ঘটনার বিবরণ কি তার কাছে পৌঁছেছে?"
          },
          {
            "en": "A report is about something the hearer has not seen. It is believed or doubted on the strength of whoever brings it, and this one comes from Allah to His Messenger ﷺ. As-Sa'di does not stop on the single word. He reads the verse as the opening of a description: Allah mentions the states of the Day of Resurrection and its overwhelming terrors, how it covers all creatures with its hardships, how they are repaid for their deeds, and how they are separated into two groups, a group in the Garden and a group in the Blaze.",
            "bn": "খবর মানে এমন কিছুর বিবরণ, যা শ্রোতা নিজের চোখে দেখেনি। খবরটা বিশ্বাস করা হবে, না সন্দেহ, তা নির্ভর করে খবরটা কে আনল তার উপর। আর এ খবর এসেছে আল্লাহর কাছ থেকে, তাঁর রাসূল ﷺ-এর কাছে। সা'দী একটি শব্দ নিয়ে আটকে থাকেন না। তিনি আয়াতটিকে পড়েন এক বিবরণের শুরু হিসেবে: আল্লাহ এখানে কিয়ামতের দিনের অবস্থা আর তার প্রচণ্ড বিভীষিকার কথা বলছেন। সেদিনের কাঠিন্য সব সৃষ্টিকে ঢেকে ফেলবে, মানুষ নিজের আমলের প্রতিদান পাবে, আর সবাই ভাগ হয়ে যাবে দুই দলে: একদল জান্নাতে, একদল জ্বলন্ত আগুনে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Day That Covers All",
          "bn": "যে দিন সবাইকে ঢেকে ফেলে"
        },
        "p": [
          {
            "en": "Al-ghashiya is the one that covers, comes down over, envelops. The commentators consulted here name two things it may be, and give several ways of putting each. The first, and the most widely held, is the Day of Resurrection. Ibn Kathir writes that al-ghashiya is one of the names of the Day of Resurrection, citing Ibn Abbas, Qatada and Ibn Zayd, because it covers the people and takes them all in: taghsha an-nas wa ta'ummuhum. Al-Qurtubi says this is the view of most of the commentators.",
            "bn": "আল-গাশিয়াহ মানে যা ঢেকে দেয়, উপর থেকে নেমে এসে ঘিরে ফেলে। দেখা তাফসীরগুলো এর দুটি অর্থ বলে, আর প্রতিটি কয়েকভাবে প্রকাশ করে। প্রথমটি কিয়ামতের দিন, আর এ মতই সবচেয়ে বেশি প্রচলিত। ইবন কাসীর লেখেন, আল-গাশিয়াহ কিয়ামতের দিনের নামগুলোর একটি; এ কথা তিনি আনেন ইবন আব্বাস (রাঃ), কাতাদা ও ইবন যায়দের সূত্রে। নামটির কারণ, সেদিন মানুষকে ঢেকে ফেলবে, সবাইকে একসঙ্গে ঘিরে নেবে: তাগশান নাসা ওয়া তাউম্মুহুম। কুরতুবী বলেন, অধিকাংশ তাফসীরকারের মত এটাই।"
          },
          {
            "en": "At-Tabari begins by saying the people of interpretation differed over the meaning of al-ghashiya. His first group holds that it is the Resurrection, which covers people with terrors. He gives Ibn Abbas: al-ghashiya is one of the names of the Day of Resurrection, which Allah made great and warned His servants of. He gives Qatada, briefly: al-ghashiya is the Hour, as-sa'a. And through a second chain to Ibn Abbas he gives the same single word: the Hour.",
            "bn": "তাবারী শুরুতেই বলেন, আল-গাশিয়াহর অর্থ নিয়ে তাফসীরকারদের মধ্যে মতভেদ আছে। তাঁর বর্ণনায় প্রথম দলের মত: এটা কিয়ামত, যা মানুষকে বিভীষিকা দিয়ে ঢেকে দেবে। তিনি ইবন আব্বাস (রাঃ)-এর কথা আনেন: আল-গাশিয়াহ কিয়ামতের দিনের নামগুলোর একটি; আল্লাহ সে দিনকে মহান করে তুলে ধরেছেন আর তাঁর বান্দাদের সে দিন সম্পর্কে সাবধান করেছেন। কাতাদার কথাও আনেন, সংক্ষেপে: আল-গাশিয়াহ হলো আস-সাআহ, অর্থাৎ সেই মহাক্ষণ। আর ইবন আব্বাস (রাঃ) থেকে আরেকটি সনদেও তিনি একই এক শব্দের উত্তর আনেন: সেই মহাক্ষণ।"
          },
          {
            "en": "The shorter glosses agree on the Day and differ only on what it covers. Al-Qurtubi has the Resurrection covering all creatures with its terrors and its alarms, bi-ahwaliha wa afza'iha. Al-Baghawi has it covering everything with terrors. The Muyassar has it covering the people with its terrors. People, creatures, everything: the object widens from text to text, but each describes the same Day arriving over all who meet it.",
            "bn": "ছোট ব্যাখ্যাগুলো দিনটির ব্যাপারে একমত, পার্থক্য শুধু সে কাকে ঢেকে ফেলে তাতে। কুরতুবীর ভাষায়, কিয়ামত সব সৃষ্টিকে ঢেকে ফেলবে তার বিভীষিকা আর আতঙ্ক দিয়ে: বি-আহওয়ালিহা ওয়া আফযাইহা। বাগাভী বলেন, সে বিভীষিকা দিয়ে সবকিছু ঢেকে ফেলবে। মুয়াসসার বলে, সে মানুষকে ঢেকে ফেলবে তার বিভীষিকা দিয়ে। মানুষ, সৃষ্টিকুল, সবকিছু: এক তাফসীর থেকে আরেক তাফসীরে পরিধি বাড়তে থাকে। তবু সবাই একই দিনের কথা বলেন, যে দিন যাদের সামনে আসবে, তাদের সবাইকে ঘিরে ফেলবে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Fire Over the Faces",
          "bn": "মুখের উপর ছেয়ে যাওয়া আগুন"
        },
        "p": [
          {
            "en": "The second reading makes al-ghashiya the Fire. At-Tabari, after his first group, writes that others said: rather, al-ghashiya is the Fire, which covers the faces of the disbelievers, and he cites Sa'id: ghashiyat an-nar, the covering of the Fire. Al-Qurtubi names Sa'id ibn Jubayr and Muhammad ibn Ka'b for this reading, says that Abu Salih narrated it from Ibn Abbas, and gives its proof from the Qur'an: wa taghsha wujuhahum an-nar, and the Fire will cover their faces, in 14:50.",
            "bn": "দ্বিতীয় পাঠে আল-গাশিয়াহ মানে আগুন। প্রথম দলের পর তাবারী লেখেন, অন্যরা বলেছেন: বরং আল-গাশিয়াহ হলো সেই আগুন, যা কাফিরদের মুখ ঢেকে ফেলবে। এর পক্ষে তিনি সাঈদের কথা আনেন: গাশিয়াতুন নার, আগুনের আবরণ। কুরতুবী এ মতের জন্য সাঈদ ইবন জুবাইর ও মুহাম্মাদ ইবন কা'বের নাম বলেন। তিনি জানান, আবু সালিহ এ কথা ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেছেন। আর কুরআন থেকে এর দলিল দেন ১৪:৫০ আয়াত: ওয়া তাগশা উজূহাহুমুন নার, আর আগুন তাদের মুখ ঢেকে ফেলবে।"
          },
          {
            "en": "Ibn Abbas therefore stands behind both readings in the texts consulted here. At-Tabari has him on the Day of Resurrection and on the Hour; al-Qurtubi's report through Abu Salih has him on the Fire. At-Tabari sets out the two readings as a difference among the people of interpretation, and al-Qurtubi records both. The article does not weigh the chains against each other. It reports each as the commentator gives it, with his name attached.",
            "bn": "দেখা তাফসীরগুলোতে তাই দুই পাঠের পেছনেই ইবন আব্বাস (রাঃ)-এর নাম আছে। তাবারীর বর্ণনায় তিনি কিয়ামতের দিন আর সেই মহাক্ষণের কথা বলেছেন। কুরতুবীর আনা আবু সালিহের বর্ণনায় তিনি বলেছেন আগুনের কথা। তাবারী দুটি পাঠকে তাফসীরকারদের মতভেদ হিসেবে সাজিয়েছেন, আর কুরতুবী দুটিই উল্লেখ করেছেন। এ লেখা সনদগুলো মেপে কোনোটিকে অন্যটির উপরে রাখছে না। যে তাফসীরকার যেভাবে এনেছেন, তাঁর নামসহ সেভাবেই রাখা হলো।"
          },
          {
            "en": "Al-Qurtubi adds three more readings, each under 'it is said'. One: it covers creation. Another: what is meant is the second blowing, for the raising of the dead, because it covers all creatures. A third reverses the direction of the verb: al-ghashiya are the people of the Fire, who come down upon it, yaghshawnaha, and plunge into it. On that reading the covering is done to the Fire by those who enter it, rather than done by the Fire to them.",
            "bn": "কুরতুবী 'বলা হয়' দিয়ে আরও তিনটি পাঠ আনেন। একটি: এটা সৃষ্টিকে ঢেকে ফেলবে। আরেকটি: এখানে উদ্দেশ্য পুনরুত্থানের দ্বিতীয় ফুঁৎকার, কারণ তা সব সৃষ্টিকে ঢেকে ফেলবে। তৃতীয় পাঠে ঢেকে ফেলার দিকটাই উল্টে যায়। আল-গাশিয়াহ তখন জাহান্নামের অধিবাসীরা, যারা আগুনের উপর গিয়ে পড়বে, ইয়াগশাওনাহা, আর তাতে ঝাঁপিয়ে পড়বে। এ পাঠে আগুন কাউকে ঢাকছে না, বরং যারা তাতে ঢুকছে তারাই আগুনকে ছেয়ে ফেলছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Kept as Wide as Revealed",
          "bn": "যতটা ব্যাপক নাজিল, ততটাই রাখা"
        },
        "p": [
          {
            "en": "At-Tabari closes the difference with a judgement of his own. The right thing to say, he writes, is that Allah said to His Prophet ﷺ hal ataka hadithu al-ghashiya and did not tell us whether He meant the covering of the Resurrection or the covering of the Fire. Both are a ghashiya. The one covers people with trial, terrors and distress; the other covers the disbelievers with scorching of the face, with flame and with molten brass. So, he concludes, no statement is sounder than to say as Allah said, and to keep the report as general as He kept it.",
            "bn": "মতভেদের শেষে তাবারী নিজের সিদ্ধান্ত জানান। তিনি লেখেন, সঠিক কথা হলো: আল্লাহ তাঁর নবী ﷺ-কে বলেছেন হাল আতাকা হাদিসুল গাশিয়াহ, কিন্তু আমাদের জানাননি তিনি কিয়ামতের আবরণ বুঝিয়েছেন, নাকি আগুনের আবরণ। দুটিই গাশিয়াহ। একটি মানুষকে ঢেকে ফেলে বিপদ, বিভীষিকা আর দুঃখকষ্ট দিয়ে। অন্যটি কাফিরদের ঢেকে ফেলে মুখ ঝলসানো তাপে, আগুনের শিখায় আর গলিত তামায়। তাই তাঁর সিদ্ধান্ত: আল্লাহ যেভাবে বলেছেন, সেভাবে বলার চেয়ে সঠিক কথা আর নেই। আল্লাহ খবরটা যতটা ব্যাপক রেখেছেন, ততটা ব্যাপকই রাখতে হবে।"
          },
          {
            "en": "That is at-Tabari's own position, and it is reported here as his. It is not a ruling over the others: al-Qurtubi gives the Resurrection as the view of most commentators, the Muyassar and al-Baghawi write only the Resurrection, and as-Sa'di reads the passage as the states of that Day. Each gloss stays with its name. What at-Tabari's sentence offers a reader is a discipline rather than a verdict: where the revealed word is left wide, he declines to make it narrower than it was given.",
            "bn": "এটা তাবারীর নিজস্ব অবস্থান, আর এখানে তাঁর নামেই তা উল্লেখ করা হলো। অন্যদের উপর এটা কোনো রায় নয়। কুরতুবী কিয়ামতকেই অধিকাংশের মত বলেছেন। মুয়াসসার আর বাগাভী শুধু কিয়ামতের কথাই লিখেছেন। সা'দী পুরো অংশটাকে সেই দিনের অবস্থার বর্ণনা হিসেবে পড়েছেন। প্রতিটি ব্যাখ্যা যার, তার নামেই থাকল। তাবারীর বাক্যটা পাঠককে কোনো রায় দেয় না, দেয় এক ধরনের সংযম। আল্লাহ যে শব্দ ব্যাপক রেখে নাজিল করেছেন, তাবারী তাকে তার চেয়ে সংকীর্ণ করতে রাজি নন।"
          }
        ]
      },
      {
        "h": {
          "en": "On Fridays and Both Eids",
          "bn": "জুমায় আর দুই ঈদে"
        },
        "p": [
          {
            "en": "Ibn Kathir opens the surah with how it was recited. He recalls, as already mentioned, the report of an-Nu'man ibn Bashir (RA) that the Messenger of Allah ﷺ used to recite al-A'la and al-Ghashiya in the 'Id prayer and on Friday. He then gives Imam Malik's report that ad-Dahhak ibn Qays asked an-Nu'man what the Prophet ﷺ recited on Friday along with Surat al-Jumu'a, and that he answered: hal ataka hadithu al-ghashiya. He names Abu Dawud, an-Nasa'i, Muslim and Ibn Majah as recording it.",
            "bn": "ইবন কাসীর সূরাটির শুরুতেই বলেন, এটি কখন পড়া হতো। তিনি মনে করিয়ে দেন, আগেই নুমান ইবন বাশীর (রাঃ)-এর বর্ণনা এসেছে: রাসূলুল্লাহ ﷺ ঈদের সালাতে আর জুমার দিনে সূরা আ'লা ও সূরা গাশিয়াহ পড়তেন। তারপর তিনি ইমাম মালিকের বর্ণনা আনেন। দাহহাক ইবন কায়স নুমানকে জিজ্ঞেস করেছিলেন, জুমার দিনে সূরা জুমুআর সঙ্গে নবী ﷺ আর কী পড়তেন। তিনি উত্তর দিয়েছিলেন: হাল আতাকা হাদিসুল গাশিয়াহ। ইবন কাসীর জানান, আবু দাউদ, নাসাঈ, মুসলিম ও ইবন মাজাহ এটি বর্ণনা করেছেন।"
          },
          {
            "en": "Both reports stand in Sahih Muslim under the number 878, and Muslim placed them in his Sahih. In the published English of 878a: \"Nu'man b. Bashir reported that the Messenger of Allah (ﷺ) used to recite on two 'Ids and in Friday prayer: 'Glorify The name of Thy Lord, the Most High' (Surah lxxxvii.), and: 'Has there come to thee the news of the overwhelming event' (lxxxviii.). And when the 'Id and Jumu'a combined on a day he recited these two (surah) in both the prayers.\"",
            "bn": "দুটি বর্ণনাই সহীহ মুসলিমে ৮৭৮ নম্বরের অধীনে আছে, আর মুসলিম এগুলোকে তাঁর সহীহ গ্রন্থে স্থান দিয়েছেন। ৮৭৮a-এর প্রকাশিত ইংরেজির অর্থ এই: \"নুমান ইবন বাশীর বর্ণনা করেন, রাসূলুল্লাহ ﷺ দুই ঈদে আর জুমার সালাতে পড়তেন 'তোমার সুমহান রবের নামের পবিত্রতা ঘোষণা করো' (সূরা ৮৭) এবং 'আচ্ছন্নকারী ঘটনার খবর কি তোমার কাছে এসেছে' (সূরা ৮৮)। আর ঈদ ও জুমা একই দিনে পড়লে তিনি দুই সালাতেই এ দুটি সূরা পড়তেন।\""
          },
          {
            "en": "Under the same number, 878c reads: \"Dahhak b. Qais wrote to Nu'man b. Bashir asking him what the Messenger of Allah (ﷺ) recited on Friday besides Surah Jumu'a He said that he recited: 'Has there reached...' (Surah lxxxviii, ).\" The surah, then, was not a rare recitation. It was heard by a gathered congregation week after week, and again on the two days of festival, so that the opening question was put to the worshippers again and again.",
            "bn": "একই নম্বরের অধীনে ৮৭৮c-এর প্রকাশিত ইংরেজির অর্থ এই: \"দাহহাক ইবন কায়স নুমান ইবন বাশীরকে চিঠি লিখে জানতে চাইলেন, জুমার দিনে সূরা জুমুআর পাশাপাশি রাসূলুল্লাহ ﷺ কী পড়তেন। তিনি বললেন, তিনি পড়তেন: 'হাল আতাকা...' (সূরা ৮৮)।\" অর্থাৎ সূরাটি কালেভদ্রে পড়া কোনো সূরা ছিল না। জামাতে সমবেত মানুষ সপ্তাহের পর সপ্তাহ তা শুনত, আবার শুনত দুই ঈদের দিনে। ফলে শুরুর প্রশ্নটা মুসল্লিদের সামনে বারবার এসে দাঁড়াত।"
          }
        ]
      },
      {
        "h": {
          "en": "Has It Reached You?",
          "bn": "আপনার কাছে কি পৌঁছেছে?"
        },
        "p": [
          {
            "en": "None of the commentators consulted here gives an occasion of revelation for this verse. What they give instead is a question and a range of answers, and the reader can take it personally without choosing among them. Has the news reached me? Al-Qurtubi's report from Ibn Abbas, that the news had not come before in this detail, describes what the surah does: it supplies the detail. Whoever has recited the surah has received the report. Whether it has arrived, in the sense of changing anything, is the part the verse leaves to the one who hears it.",
            "bn": "দেখা তাফসীরগুলোর কোনোটিই এ আয়াত নাজিলের কোনো উপলক্ষ উল্লেখ করেনি। তার বদলে তারা দিয়েছে একটা প্রশ্ন আর তার কয়েক রকম উত্তর। কোনোটিকে বেছে না নিয়েও পাঠক প্রশ্নটাকে নিজের করে নিতে পারেন: খবরটা কি আমার কাছে পৌঁছেছে? কুরতুবী ইবন আব্বাস (রাঃ) থেকে আনেন, এই বিস্তারিত বিবরণে খবরটা আগে আসেনি। সূরাটি ঠিক সেই কাজটাই করে, বিবরণটা এনে দেয়। যিনি সূরাটি পড়েছেন, খবর তাঁর হাতে এসে গেছে। কিন্তু খবরটা সত্যিই পৌঁছাল কি না, মানে জীবনে কিছু বদলাল কি না, সে প্রশ্ন আয়াত শ্রোতার কাছেই রেখে দেয়।"
          },
          {
            "en": "Two cautions belong here. The verse names a Day that covers everyone, and the readings that mention the Fire over the faces of disbelievers speak only of what they name; they give no licence to assign any living person to either group. And the question is not a riddle to be solved before moving on. In the Prophet's practice ﷺ it came back on Fridays and on both Eids, and a reader can answer it each time in the sense al-Qurtubi and al-Baghawi read in it, with qad: it has come.",
            "bn": "এখানে দুটি সতর্কতা দরকার। আয়াতটি এমন এক দিনের কথা বলে, যা সবাইকে ঢেকে ফেলবে। যে পাঠগুলোতে কাফিরদের মুখের উপর আগুনের কথা আছে, সেগুলো আয়াতের বর্ণনাটুকুই তুলে ধরে। কোনো জীবিত মানুষকে এ দলে বা ও দলে ফেলার অনুমতি সেগুলো কাউকে দেয় না। আর প্রশ্নটা এমন কোনো ধাঁধা নয়, যার সমাধান করে সামনে এগিয়ে যেতে হবে। নবী ﷺ-এর নিয়মিত আমলে জুমায় আর দুই ঈদে প্রশ্নটা বারবার ফিরে আসত। কুরতুবী ও বাগাভী কাদ শব্দ ধরে আয়াতটির যে অর্থ করেছেন, পাঠক প্রতিবার সেই অর্থে উত্তর দিতে পারেন: এসে গেছে।"
          }
        ]
      }
    ]
  },
  "88:4": {
    "sections": [
      {
        "h": {
          "en": "Three Words After the Weariness",
          "bn": "ক্লান্তির পরে তিনটি শব্দ"
        },
        "p": [
          {
            "en": "Tasla naran hamiya: they will burn in a fire, intensely hot. The verse has three Arabic words. Tasla shares its root with sila', the burning of a fire, and al-Qurtubi glosses it: its burning and its heat strike them. Naran is a fire, left without the definite article. Hamiya is hot, heated through. The subject is the faces of 88:2, and at-Tabari paraphrases: these faces come down to a fire that has been heated, its heat grown intense. Al-Qurtubi on 88:2 and al-Baghawi on 88:3 both note that the faces stand for the people who own them.",
            "bn": "তাসলা নারান হামিয়া: তারা জ্বলবে আগুনে, প্রচণ্ড উত্তপ্ত আগুনে। আয়াতে আরবি শব্দ তিনটি। তাসলা এসেছে সেই ধাতু থেকে, যা থেকে এসেছে সিলা, মানে আগুনের দহন। কুরতুবী এর ব্যাখ্যা দেন এভাবে: আগুনের দহন আর তাপ তাদের গায়ে এসে লাগে। নারান মানে একটি আগুন, শব্দটিতে নির্দিষ্টবাচক আল নেই। হামিয়া মানে গরম, ভেতর পর্যন্ত তপ্ত। ক্রিয়ার কর্তা ৮৮:২ আয়াতের সেই মুখগুলো। তাবারীর ভাষায়: এই মুখগুলো গিয়ে নামবে এমন আগুনে, যাকে উত্তপ্ত করা হয়েছে আর যার তাপ তীব্র হয়ে উঠেছে। কুরতুবী ৮৮:২ আয়াতে এবং বাগাভী ৮৮:৩ আয়াতে মনে করিয়ে দেন, মুখ বলে এখানে বোঝানো হয়েছে মুখের মালিকদের।"
          },
          {
            "en": "The verse sits inside a short run. In 88:2 some faces are humbled on that Day; in 88:3 they are 'amilatun nasibah, labouring and weary; here they burn; in 88:5 they are given drink from a boiling spring, and 88:6 and 88:7 go on to their food. Then 88:8 turns to other faces, soft with bliss, which have their own entry. This article stays with 88:4 and with the three verses it cannot be read without: 88:2, 88:3 and 88:5.",
            "bn": "আয়াতটি ছোট একটা ধারার ভেতরে বসানো। ৮৮:২ আয়াতে সেদিন কিছু মুখ অবনত। ৮৮:৩ আয়াতে তারা আমিলাতুন নাসিবা, খেটে চলা আর ক্লান্ত। এখানে তারা জ্বলছে। ৮৮:৫ আয়াতে তাদের পান করানো হয় ফুটন্ত ঝরনা থেকে, আর ৮৮:৬ ও ৮৮:৭ আয়াতে আসে তাদের খাবারের কথা। এরপর ৮৮:৮ আয়াত ফেরে অন্য কিছু মুখের দিকে, যেগুলো সুখে কোমল। সেগুলোর আলোচনা আলাদা জায়গায়। এ লেখা থাকছে ৮৮:৪ আয়াতের সঙ্গে, আর সেই তিনটি আয়াতের সঙ্গে যেগুলো বাদ দিয়ে একে পড়া যায় না: ৮৮:২, ৮৮:৩ ও ৮৮:৫।"
          }
        ]
      },
      {
        "h": {
          "en": "Tasla or Tusla",
          "bn": "তাসলা, নাকি তুসলা"
        },
        "p": [
          {
            "en": "The first word is read in two ways, and the texts consulted name the readers differently. At-Tabari writes that the general body of the readers of Kufa read tasla, with a fatha on the ta', meaning that the faces burn. Abu 'Amr read tusla, with a damma, taking his lead from the verse that follows, tusqa min 'aynin aniya. At-Tabari then gives his judgement: these are two readings, both sound in meaning, and whichever of them the reciter reads, he is right.",
            "bn": "প্রথম শব্দটি দুইভাবে পড়া হয়, আর কারা কোনটা পড়েছেন, তা নিয়ে তাফসীরগুলোর বর্ণনায় নামের তফাত আছে। তাবারী লেখেন, কুফার কারীদের অধিকাংশ পড়েছেন তাসলা, তা অক্ষরে যবর দিয়ে। অর্থ: মুখগুলো জ্বলবে। আবু আমর পড়েছেন তুসলা, পেশ দিয়ে। পরের আয়াতের তুসকা মিন আইনিন আনিয়া শব্দটির দিকে তাকিয়েই তিনি এভাবে পড়েছেন। এরপর তাবারী নিজের রায় দেন: দুটোই কিরাআত, দুটোরই অর্থ সঠিক। কারী যেটাই পড়ুন, ঠিকই পড়লেন।"
          },
          {
            "en": "Al-Qurtubi names more readers: Abu 'Amr, Abu Bakr and Ya'qub read tusla with a damma, and the rest with a fatha. He adds that it was also read tussalla, with the lam doubled, names no reader for that, and refers back to his discussion in Surat al-Inshiqaq. Al-Baghawi gives the damma to the people of Basra and to Abu Bakr, again in view of tusqa, and the fatha to the others. Tasla is active in form: they burn. Tusla is passive, like tusqa beside it: the act is done to them.",
            "bn": "কুরতুবী আরও কয়েকজনের নাম দেন। আবু আমর, আবু বকর আর ইয়াকুব পড়েছেন তুসলা, পেশ দিয়ে, বাকিরা যবর দিয়ে। তিনি আরও জানান, তাশদীদসহ তুসাল্লা পাঠও আছে। এর কারীর নাম তিনি দেননি, শুধু সূরা ইনশিকাকে আগের আলোচনার দিকে ইঙ্গিত করেছেন। বাগাভীর বর্ণনায় পেশের পাঠ বসরার লোকদের আর আবু বকরের। এখানেও কারণ সেই তুসকা। বাকিরা পড়েছেন যবর দিয়ে। গঠনের দিক থেকে তাসলা কর্তৃবাচ্য: তারা জ্বলবে। তুসলা কর্মবাচ্য, পাশের তুসকার মতোই। কাজটা তাদের উপর ঘটানো হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Call a Fire Hot?",
          "bn": "আগুনকে গরম বলা কেন"
        },
        "p": [
          {
            "en": "The third word drew most of the comment. Ibn Kathir reports that Ibn Abbas, al-Hasan and Qatada said: hot, of intense heat. At-Tabari has a fire that has been heated, its heat grown fierce. Al-Baghawi gives from Ibn Abbas: it has been heated, and so it blazes against the enemies of Allah. Al-Qurtubi explains it as kindled and heated over a long stretch of time, and supports the word from ordinary speech: the day grew hot, the oven grew hot, and from al-Kisa'i, the heat of the sun grew fierce.",
            "bn": "সবচেয়ে বেশি আলোচনা হয়েছে তৃতীয় শব্দটি নিয়ে। ইবন কাসীর জানান, ইবন আব্বাস (রাঃ), হাসান আর কাতাদা বলেছেন: গরম, প্রচণ্ড তাপের। তাবারীর ব্যাখ্যায় এ আগুনকে উত্তপ্ত করা হয়েছে, তার তাপ ভীষণ হয়ে উঠেছে। বাগাভী ইবন আব্বাস (রাঃ) থেকে আনেন: একে তাতানো হয়েছে, তাই আল্লাহর শত্রুদের উপর তা দাউদাউ করে জ্বলছে। কুরতুবী বলেন, দীর্ঘ সময় ধরে একে জ্বালানো আর তাতানো হয়েছে। শব্দটির সমর্থনে তিনি আনেন রোজকার আরবি বুলি: দিন গরম হয়ে উঠল, চুলা তেতে উঠল। কিসাঈ থেকে আনেন: সূর্যের তাপ চড়ে গেল।"
          },
          {
            "en": "As-Sa'di adds one detail: its heat is intense, and it surrounds them from every side. The Muyassar writes of a fire fierce in its blaze that strikes them. Then al-Qurtubi relays a question from al-Mawardi. If it is asked why the fire is described as hot at all, when a fire is never anything but hot and heat is the least of its states, where is the force in so slight a description? Al-Mawardi answers that the meaning of hamiya here was disputed, and sets out four lines of explanation.",
            "bn": "সা'দী একটি কথা যোগ করেন: এর তাপ তীব্র, আর তা চারদিক থেকে তাদের ঘিরে রাখবে। মুয়াসসার লেখে, প্রচণ্ড শিখার এক আগুন তাদের গায়ে লাগবে। এরপর কুরতুবী মাওয়ার্দীর একটি প্রশ্ন তুলে আনেন। আগুন তো গরম ছাড়া কিছু হয় না, আর গরম হওয়াটা তার সবচেয়ে সামান্য অবস্থা। তাহলে এমন দুর্বল একটি বিশেষণে জোরটা কোথায়? মাওয়ার্দীর উত্তর, এখানে হামিয়া শব্দের অর্থ নিয়ে মতভেদ আছে। তারপর তিনি চারটি ব্যাখ্যা সাজিয়ে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Answers From al-Mawardi",
          "bn": "মাওয়ার্দীর চার জবাব"
        },
        "p": [
          {
            "en": "The first answer: hamiya means lasting in its heat. It is not like the fire of this world, whose heat ends when it is put out. Ma'arif al-Qur'an makes the same point: worldly fire's heat lessens or ends in time, while Hell's fire is everlasting and its heat neither lessens nor ends. The second answer reads hamiya from hima, a guarded preserve: the fire is a barrier against committing what is forbidden and violating what is sacred, and al-Mawardi supports this with a saying of the Prophet ﷺ, taken up below.",
            "bn": "প্রথম জবাব: হামিয়া মানে যার তাপ স্থায়ী। দুনিয়ার আগুনের মতো নয়, যার তাপ নিভিয়ে দিলেই শেষ। মাআরিফুল কুরআনও নিজের ভাষায় একই কথা বলে: দুনিয়ার আগুনের তাপ কোনো না কোনো সময় কমে আসে বা ফুরিয়ে যায়। জাহান্নামের আগুন চিরস্থায়ী, তার তাপ কমবেও না, ফুরাবেও না। দ্বিতীয় জবাবে হামিয়াকে পড়া হয়েছে হিমা থেকে, মানে সংরক্ষিত চারণভূমি। এ আগুন হারাম কাজে জড়ানো আর পবিত্র সীমা লঙ্ঘনের পথে এক বাধা। এর সমর্থনে মাওয়ার্দী নবী ﷺ-এর একটি বাণী আনেন। সে কথা একটু পরে আসছে।"
          },
          {
            "en": "The third answer: the fire guards itself, so that no one can bear to touch it or hope to handle it, as a lion guards its den. Al-Mawardi cites a line of an-Nabigha on the lion-like guardian, al-hami. The fourth: hamiya is the heat of rage and anger, the utmost in vengeance, not the heat of a substance, as a man is said to grow hot when he rages to take revenge. Allah, he says, made this meaning plain in 67:8: it almost bursts apart with rage. Al-Qurtubi lists the four and chooses none.",
            "bn": "তৃতীয় জবাব: আগুন নিজেকে আগলে রাখে। কেউ তাকে ছোঁয়ার কথা ভাবতেও পারে না, নাগাল পাওয়ার আশাও করতে পারে না, ঠিক যেমন সিংহ তার গুহা আগলে রাখে। মাওয়ার্দী এখানে নাবিগার একটি পঙ্‌ক্তি আনেন, সিংহের মতো পাহারাদার, আল-হামীকে নিয়ে। চতুর্থ জবাব: হামিয়া মানে রাগ আর ক্রোধের উত্তাপ, প্রতিশোধে চূড়ান্ত কঠোরতা। কোনো বস্তুর গরম নয়। প্রতিশোধ নিতে গিয়ে কেউ রেগে আগুন হলে আরবরা বলে, সে তেতে উঠেছে। তাঁর মতে আল্লাহ ৬৭:৮ আয়াতে এ অর্থ স্পষ্ট করেছেন: ক্রোধে তা যেন ফেটে পড়বে। কুরতুবী চারটি ব্যাখ্যাই তুলে ধরেন, কোনোটিকে বেছে নেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Preserve of Allah",
          "bn": "আল্লাহর সংরক্ষিত সীমানা"
        },
        "p": [
          {
            "en": "The saying al-Mawardi points to stands in Sahih al-Bukhari, number 52, and al-Bukhari placed it in his Sahih. An-Nu'man ibn Bashir (RA) said he heard the Messenger of Allah ﷺ, and part of its published English reads: \"And whoever indulges in these suspicious things is like a shepherd who grazes (his animals) near the Hima (private pasture) of someone else and at any moment he is liable to get in it. (O people!) Beware! Every king has a Hima and the Hima of Allah on the earth is His illegal (forbidden) things.\"",
            "bn": "মাওয়ার্দী যে বাণীর দিকে ইঙ্গিত করেন, তা আছে সহীহ বুখারীতে, ৫২ নম্বরে। বুখারী একে তাঁর সহীহ গ্রন্থে স্থান দিয়েছেন। নুমান ইবন বশীর (রাঃ) বলেন, তিনি আল্লাহর রাসূল ﷺ-কে বলতে শুনেছেন। সেখানকার একটি অংশ এরকম: যে ব্যক্তি সন্দেহজনক বিষয়ে জড়িয়ে পড়ে, সে যেন সেই রাখাল, যে অন্যের সংরক্ষিত চারণভূমির পাশে পশু চরায়, আর যেকোনো মুহূর্তে তার ভেতরে ঢুকে পড়ার আশঙ্কা থাকে। সাবধান! প্রত্যেক রাজার একটি সংরক্ষিত এলাকা আছে, আর পৃথিবীতে আল্লাহর সংরক্ষিত এলাকা হলো তাঁর হারাম করা বিষয়গুলো।"
          },
          {
            "en": "This is a general narration and is not attached to the verse. The full hadith begins with the lawful and the unlawful being evident and ends with the heart; al-Mawardi uses only its picture of a guarded preserve to explain one sense of a word. None of the commentators consulted for 88:4 attaches a sound hadith to the verse itself, and none gives an occasion of revelation for it.",
            "bn": "বর্ণনাটি সাধারণ, আয়াতের সঙ্গে সরাসরি যুক্ত নয়। পুরো হাদীসটি শুরু হয় এ কথা দিয়ে যে হালাল স্পষ্ট, হারামও স্পষ্ট। শেষ হয় অন্তরের কথায়। মাওয়ার্দী এর থেকে শুধু সংরক্ষিত চারণভূমির ছবিটুকু নিয়েছেন, একটি শব্দের একটি অর্থ বোঝাতে। ৮৮:৪ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। শানে নুযূলও কেউ উল্লেখ করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Spring Long on the Boil",
          "bn": "বহুকাল ধরে ফুটতে থাকা ঝরনা"
        },
        "p": [
          {
            "en": "The next verse, 88:5, continues: tusqa min 'aynin aniya, they are given drink from a spring that is aniya. Ibn Kathir explains: its heat and its boiling have reached their end, and names Ibn Abbas, Mujahid, al-Hasan and as-Suddi. At-Tabari paraphrases: a spring whose heat has come to its term and reached the limit of intensity. He gives Ibn Abbas: it is the spring whose moaning, anin, has gone on long. He gives al-Hasan: it has been cooking to its point since the day Allah created the world, or in another telling, the heavens and the earth.",
            "bn": "পরের আয়াত ৮৮:৫ বলছে: তুসকা মিন আইনিন আনিয়া, তাদের পান করানো হবে আনিয়া এক ঝরনা থেকে। ইবন কাসীরের ব্যাখ্যা: এর তাপ আর ফুটন্ত অবস্থা চূড়ান্তে পৌঁছেছে। এ মত তিনি দেন ইবন আব্বাস (রাঃ), মুজাহিদ, হাসান আর সুদ্দীর নামে। তাবারীর ভাষায়, এমন ঝরনা যার তাপ পূর্ণ মেয়াদে পৌঁছে তীব্রতার শেষ সীমা ছুঁয়েছে। তিনি ইবন আব্বাস (রাঃ) থেকে আনেন: এ সেই ঝরনা, যার গোঙানি, আনীন, দীর্ঘ হয়েছে। হাসান থেকে আনেন: আল্লাহ যেদিন দুনিয়া সৃষ্টি করেছেন, সেদিন থেকেই এর রান্না চূড়ান্তে পৌঁছেছে। আরেক বর্ণনায়: যেদিন আসমান ও জমিন সৃষ্টি করেছেন।"
          },
          {
            "en": "Mujahid, in at-Tabari, says it has reached its time and its drinking has fallen due. One view stands apart: Ibn Zayd read aniya as hadira, present and at hand. Al-Qurtubi derives the word from a root of delay, something held back until its heat is complete, and sets it beside hamimin an in 55:44. Al-Qurtubi and al-Baghawi both report from the commentators that a drop of it falling on the mountains of this world would melt them. As-Sa'di glosses it hot, intensely hot, and joins it to 18:29, on the water given to those who cry for relief.",
            "bn": "তাবারীর উদ্ধৃতিতে মুজাহিদ বলেন, এর সময় হয়ে গেছে, পান করার মেয়াদ এসে পড়েছে। একটি মত আলাদা পথে চলে। ইবন যায়দ আনিয়ার অর্থ করেছেন হাদিরা: হাজির, হাতের কাছে প্রস্তুত। কুরতুবী শব্দটির মূল খোঁজেন বিলম্ব অর্থের ধাতুতে। অর্থাৎ যা আটকে রাখা হয়েছে, যতক্ষণ না তাপ পূর্ণ হয়। তিনি একে পাশে রাখেন ৫৫:৪৪ আয়াতের হামীমিন আন কথাটির। কুরতুবী আর বাগাভী দুজনেই তাফসীরকারদের থেকে জানান, এর এক ফোঁটা দুনিয়ার পাহাড়ে পড়লে পাহাড় গলে যেত। সা'দী এর অর্থ করেন গরম, প্রচণ্ড গরম। তারপর একে মেলান ১৮:২৯ আয়াতের সঙ্গে, যেখানে ফরিয়াদকারীদের পানি দেওয়ার কথা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Toil in the Fire or Before?",
          "bn": "খাটুনি আগুনে, না আগুনের আগে"
        },
        "p": [
          {
            "en": "Who are these faces, and where did they grow weary? At-Tabari reads 'amila and nasiba of 88:3 both in the Fire. He gives Ibn Abbas: they labour and toil from the Fire; al-Hasan: it did not work for Allah in the world, so He set it to work in the Fire; Qatada: it was too proud in the world to obey Allah, so He set it to labour and toil in the Fire. Al-Qurtubi gives Qatada at greater length: dragging heavy chains, carrying shackles, standing barefoot and naked, on a day whose length is fifty thousand years.",
            "bn": "এই মুখগুলো কাদের, আর তারা ক্লান্ত হলো কোথায়? তাবারী ৮৮:৩ আয়াতের আমিলা আর নাসিবা দুটোকেই আগুনের ভেতরের অবস্থা হিসেবে পড়েন। ইবন আব্বাস (রাঃ) থেকে আনেন: আগুনের কারণে তারা খাটবে আর ক্লান্ত হবে। হাসান থেকে: দুনিয়ায় সে আল্লাহর জন্য কাজ করেনি, তাই আল্লাহ তাকে আগুনে খাটালেন। কাতাদা থেকে: দুনিয়ায় সে অহংকারে আল্লাহর আনুগত্য করেনি, তাই আল্লাহ তাকে আগুনে খাটিয়ে ক্লান্ত করলেন। কুরতুবী কাতাদার কথা আরও বিস্তারে দেন: ভারী শিকল টানা, বেড়ি বয়ে বেড়ানো, খালি পায়ে নগ্ন দাঁড়িয়ে থাকা, এমন এক দিনে যার দৈর্ঘ্য পঞ্চাশ হাজার বছর।"
          },
          {
            "en": "Al-Qurtubi also reports from al-Kalbi and others that they will be made to climb a mountain of iron in Hell, and says Ibn Abbas said it too; al-Baghawi gives the mountain to ad-Dahhak, and from Ibn Mas'ud: it wades through the Fire as camels wade through mud. As-Sa'di is plain: wearied in the punishment, dragged on their faces. Al-Qurtubi himself opens differently, though. This is in the world, he says, because the Hereafter is not an abode of work: faces that laboured and wearied in this world are humbled in the next. Ikrima and as-Suddi split the pair: labouring in the world in sins, wearied in the Fire.",
            "bn": "কুরতুবী কালবী ও অন্যদের থেকে আরও জানান, জাহান্নামে তাদের দিয়ে লোহার পাহাড়ে চড়ানো হবে। তাঁর ভাষ্যে ইবন আব্বাস (রাঃ)-ও এ কথা বলেছেন। বাগাভী পাহাড়ের কথাটি দেন দাহহাকের নামে। ইবন মাসঊদ (রাঃ) থেকে আনেন: কাদায় উট যেমন হাঁটে, সে তেমনি আগুনের ভেতর দিয়ে হাঁটবে। সা'দীর কথা সরল: শাস্তির ভেতরে ক্লান্ত, মুখের উপর ভর দিয়ে টেনে নেওয়া। তবে কুরতুবী নিজে শুরু করেন অন্যভাবে। তাঁর মতে এটি দুনিয়ার কথা, কারণ আখিরাত আমলের জায়গা নয়। দুনিয়ায় যে মুখ খেটে ক্লান্ত হয়েছে, আখিরাতে তা অবনত। ইকরিমা আর সুদ্দী জোড়াটা ভাগ করেন: দুনিয়ায় গুনাহের কাজে খাটুনি, আগুনে ক্লান্তি।"
          },
          {
            "en": "On the worldly reading, al-Qurtubi gives from Ibn Abbas, through ad-Dahhak, people who wore themselves out in disobedience and disbelief; al-Baghawi, through 'Ata', people who toiled on a religion other than Islam. Both name idol-worshippers and disbelievers among the People of the Book, such as monks. Sa'id ibn Jubayr and Zayd ibn Aslam held it, and Ibn Kathir reports that al-Bukhari cited Ibn Abbas: the Christians. As-Sa'di grants the reading is sound in meaning, deeds without faith, their condition, become scattered dust, but holds the first reading certainly correct: the verse is tied to 'that Day' and describes the people of the Fire as a whole.",
            "bn": "দুনিয়ার ব্যাখ্যায় কুরতুবী দাহহাকের সূত্রে ইবন আব্বাস (রাঃ) থেকে আনেন: এরা সেই লোক, যারা গুনাহ আর কুফরির পথে নিজেদের ক্ষয় করেছে। বাগাভী আতার সূত্রে আনেন: যারা ইসলাম ছাড়া অন্য দীনের উপর খেটেছে। উদাহরণে দুজনেই মূর্তিপূজারি আর আহলে কিতাবের কাফিরদের কথা বলেন, যেমন সন্ন্যাসীরা। সাঈদ ইবন জুবায়র আর যায়দ ইবন আসলামও এ মত দিয়েছেন। ইবন কাসীর জানান, বুখারী ইবন আব্বাস (রাঃ)-এর কথা এনেছেন: খ্রিস্টানরা। সা'দী মানেন, অর্থের দিক থেকে এ ব্যাখ্যা ঠিক আছে। ঈমান হলো আমলের শর্ত, তা না থাকলে আমল উড়ন্ত ধুলোর মতো হয়ে যায়। তবু তাঁর মতে নিশ্চিত সঠিক প্রথম ব্যাখ্যাটিই। কারণ আয়াত বাঁধা আছে সেদিন শব্দের সঙ্গে, আর এখানে বলা হচ্ছে গোটা জাহান্নামবাসীর অবস্থা।"
          }
        ]
      },
      {
        "h": {
          "en": "Why 'Umar Wept",
          "bn": "উমর (রাঃ) কেন কাঁদলেন"
        },
        "p": [
          {
            "en": "Ibn Kathir gives a report from al-Hafiz Abu Bakr al-Burqani, with his chain to Abu 'Imran al-Jawni. 'Umar ibn al-Khattab (RA) passed the monastery of a monk and called out to him, and the monk looked down from it. 'Umar looked at him and began to weep. He was asked: Commander of the Faithful, what makes you weep at this? He said: I remembered the words of Allah in His Book, 'amilatun nasibah, tasla naran hamiya, and that is what made me weep.",
            "bn": "ইবন কাসীর একটি বর্ণনা আনেন হাফিয আবু বকর বারকানী থেকে, যার সনদ গিয়ে পৌঁছেছে আবু ইমরান জাওনী পর্যন্ত। উমর ইবনুল খাত্তাব (রাঃ) এক সন্ন্যাসীর আশ্রমের পাশ দিয়ে যাচ্ছিলেন। তিনি সন্ন্যাসীকে ডাকলেন, সন্ন্যাসী উপর থেকে উঁকি দিল। উমর (রাঃ) তার দিকে তাকিয়ে রইলেন, আর কাঁদতে লাগলেন। তাঁকে জিজ্ঞেস করা হলো, আমীরুল মুমিনীন, এতে কাঁদার কী আছে? তিনি বললেন, আল্লাহর কিতাবে তাঁর বাণী মনে পড়ে গেল: আমিলাতুন নাসিবা, তাসলা নারান হামিয়া। সেটাই আমাকে কাঁদিয়েছে।"
          },
          {
            "en": "Al-Qurtubi relays it from al-Hasan in another form. When 'Umar came to Syria, an aged monk came to him, worn and shabby, dressed in black, and 'Umar wept on seeing him. He said: this poor man sought something and did not reach it, and hoped a hope and missed it; and he recited 88:2 and 88:3. Ma'arif al-Qur'an relays the same from al-Hasan al-Basri. None of these texts grades the report, and it is told of 'Umar, not raised to the Prophet ﷺ. What it records is tears and the word miskin, poor man: pity, not a verdict.",
            "bn": "কুরতুবী হাসান থেকে ঘটনাটি আনেন অন্য রূপে। উমর (রাঃ) যখন শামে এলেন, এক বৃদ্ধ সন্ন্যাসী তাঁর কাছে এল। জীর্ণ চেহারা, মলিন বেশ, গায়ে কালো পোশাক। তাকে দেখে উমর (রাঃ) কেঁদে ফেললেন। বললেন, এই বেচারা একটা জিনিস চেয়েছিল, পায়নি। একটা আশা করেছিল, তা ফসকে গেছে। তারপর তিনি তিলাওয়াত করলেন ৮৮:২ ও ৮৮:৩ আয়াত। মাআরিফুল কুরআনও হাসান বসরী থেকে একই ঘটনা আনে। এই তাফসীরগুলোর কোনোটিই বর্ণনাটির মান নিয়ে কিছু বলেনি। এটি উমর (রাঃ)-এর ঘটনা, নবী ﷺ-এর বাণী নয়। এতে যা ধরা আছে তা হলো চোখের পানি আর মিসকীন, বেচারা শব্দটি। এ করুণা, রায় নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "No Name Inside the Verse",
          "bn": "আয়াতে কারও নাম নেই"
        },
        "p": [
          {
            "en": "The verse names no community and no person. At-Tabari and the Muyassar speak of the faces of the disbelievers, and as-Sa'di of the people of the Fire as a whole. The monk belongs to one early reading of 88:3, held by named figures, and as-Sa'di sets it aside as the verse's meaning. On any reading, the verse describes what it describes on that Day. It licenses nothing against any living person or faith community, Christian or other, and no one may name another person as one of these faces. How any life ends is known to Allah alone.",
            "bn": "আয়াত কোনো সম্প্রদায় বা কোনো মানুষের নাম নেয়নি। তাবারী আর মুয়াসসার বলেন কাফিরদের মুখের কথা, সা'দী বলেন গোটা জাহান্নামবাসীর কথা। সন্ন্যাসীর প্রসঙ্গ ৮৮:৩ আয়াতের একটি প্রাচীন ব্যাখ্যার অংশ। কয়েকজন নির্দিষ্ট ব্যক্তি এ মত দিয়েছেন, আর সা'দী একে আয়াতের অর্থ হিসেবে মানেননি। যে ব্যাখ্যাই ধরুন, আয়াত শুধু সেদিনের সেই ছবি আঁকে, যা সে আঁকে। জীবিত কোনো মানুষ বা কোনো ধর্মীয় সম্প্রদায়ের বিরুদ্ধে, খ্রিস্টান হোক বা অন্য কেউ, এ আয়াত কিছুরই অনুমতি দেয় না। কাউকে আঙুল তুলে বলার অধিকার কারও নেই যে সে এই মুখগুলোর একজন। কার জীবন কীভাবে শেষ হবে, তা একমাত্র আল্লাহ জানেন।"
          },
          {
            "en": "Both readings turn the reader back on himself. On the first, al-Hasan and Qatada tie the toil in the Fire to what came before it: it did not work for Allah; it was too proud to obey Him. On the second, al-Qurtubi's report from Ibn Abbas says that Allah accepts only what was done purely for Him. Either way, the measure is not how tired a person grew, but for whom and on what terms. A Muslim reader hears the verse about his own prayer, his own fasting and his own daily labour.",
            "bn": "দুটো ব্যাখ্যাই পাঠককে ফিরিয়ে আনে তার নিজের দিকে। প্রথম ব্যাখ্যায় হাসান আর কাতাদা আগুনের খাটুনিকে বেঁধে দেন আগের জীবনের সঙ্গে। সে আল্লাহর জন্য কাজ করেনি, অহংকারে তাঁর আনুগত্য করেনি। দ্বিতীয় ব্যাখ্যায় কুরতুবীর বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, আল্লাহ শুধু সেটুকুই কবুল করেন যা খাঁটিভাবে তাঁর জন্য করা। দুই দিক থেকেই মাপকাঠি একটা। মানুষ কতটা ক্লান্ত হলো, সেটা নয়। কার জন্য খাটল, কোন শর্তে খাটল, সেটাই আসল। একজন মুসলিম পাঠক আয়াতটি শোনেন নিজের নামাজ, নিজের রোজা আর নিজের রোজকার পরিশ্রমের কথা ভেবে।"
          }
        ]
      }
    ]
  },
  "88:6": {
    "sections": [
      {
        "h": {
          "en": "First the Drink, Then This",
          "bn": "পানীয়ের পর এবার খাবার"
        },
        "p": [
          {
            "en": "Laysa lahum ta'amun illa min dari': they have no food except from dari'. Al-Qurtubi and al-Baghawi both notice the order. The drink of these people was mentioned in 88:5, a boiling spring, and now their food is mentioned. Al-Qurtubi takes lahum, for them, to mean the people of the Fire. At-Tabari ties the word to what came before it: the people of the humbled, labouring, weary faces of 88:2 and 88:3 will have no food on the Day of Resurrection except what they are given of dari'.",
            "bn": "লাইসা লাহুম তাআমুন ইল্লা মিন দারী': দারী' ছাড়া তাদের কোনো খাবার নেই। কুরতুবী ও বাগাভী দুজনেই ক্রমটা খেয়াল করেছেন। ৮৮:৫ আয়াতে এসেছে এদের পানীয়ের কথা, ফুটন্ত এক ঝরনা। এবার এল খাবারের কথা। লাহুম, অর্থাৎ 'তাদের জন্য', বলতে কুরতুবী বোঝেন জাহান্নামবাসীদের। তাবারী শব্দটিকে জুড়ে দেন আগের কথার সঙ্গে। ৮৮:২ ও ৮৮:৩ আয়াতে যাদের মুখ অবনত, খেটে চলা আর ক্লান্ত, কিয়ামতের দিন তাদের খাবার বলতে থাকবে শুধু সেই দারী', যা তাদের খেতে দেওয়া হবে।"
          },
          {
            "en": "The fire and the spring are followed in the reflection on 88:4, and the other faces, soft with bliss, in the one on 88:8. What is new here is one word, dari', which the Qur'an uses only in this verse. The next verse says only what the food fails to do: it neither nourishes nor avails against hunger. As-Sa'di reads the two verses together. Food is wanted for one of two things, he says, to still hunger and remove its pain, or to put flesh on a wasted body, and this food does neither.",
            "bn": "আগুন আর ঝরনার কথা আছে ৮৮:৪ আয়াতের আলোচনায়, আর সুখে কোমল অন্য মুখগুলোর কথা ৮৮:৮ আয়াতের আলোচনায়। এখানে নতুন কেবল একটি শব্দ, দারী'। কুরআনে শব্দটি এসেছে শুধু এই আয়াতে। পরের আয়াত শুধু জানায়, এ খাবার কী পারে না: শরীর পুষ্ট করে না, ক্ষুধাও মেটায় না। সা'দী দুই আয়াত একসঙ্গে পড়েন। তাঁর কথায়, মানুষ খাবার চায় দুটির একটির জন্য। হয় ক্ষুধা মিটিয়ে তার কষ্ট দূর করতে, নয়তো শুকিয়ে যাওয়া শরীরে মাংস লাগাতে। এ খাবারে দুটির কোনোটিই নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "One Bush, Two Seasons",
          "bn": "এক ঝোপ, দুই মৌসুম"
        },
        "p": [
          {
            "en": "Dari' among the Arabs, at-Tabari says, is a plant called shibriq. The people of the Hijaz call it dari' once it dries, others go on calling it shibriq, and it is poison. He reports the answer shibriq from Ibn 'Abbas (RA), 'Ikrimah, Mujahid, Qatadah and Sharik ibn 'Abd Allah. 'Ikrimah describes it: a thorny bush that hugs the ground, named shibriq by Quraysh in spring and dari' when its stalk withers. Ibn Kathir has Qatadah give the same two seasons, spring and summer, and adds Abu al-Jawza' to those who said it.",
            "bn": "তাবারী বলেন, আরবদের কাছে দারী' হলো শিবরিক নামের এক গাছ। শুকিয়ে গেলে হিজাযের লোকেরা একে বলে দারী', অন্যরা শিবরিকই বলে। আর তা বিষ। শিবরিক উত্তরটি তিনি বর্ণনা করেন ইবন আব্বাস (রাঃ), ইকরিমা, মুজাহিদ, কাতাদা ও শারীক ইবন আবদুল্লাহ থেকে। ইকরিমা গাছটির চেহারাও বলে দেন: মাটির গায়ে লেগে থাকা কাঁটাঝোপ। বসন্তে কুরাইশ একে ডাকত শিবরিক, আর ডাল শুকিয়ে এলে দারী'। ইবন কাসীরও কাতাদার মুখে একই দুই মৌসুমের কথা আনেন, বসন্ত আর গ্রীষ্ম। যাঁরা এ মত দিয়েছেন, তাঁদের মধ্যে তিনি আবুল জাওযার নামও যোগ করেন।"
          },
          {
            "en": "Al-Qurtubi, from 'Ikrimah and Mujahid, adds what the dried plant is like: no beast goes near it or grazes on it, it is a deadly poison, and it is the foulest of foods. Most commentators, he says, hold this view. He supports it with poetry. In a line of Abu Dhu'ayb the juicy shibriq is grazed until it withers and becomes dari'. A second line, from a poet he calls al-Hudhali, speaks of camels and the misery of their pasture, kept on broken dari' until all are gaunt. The first listeners, then, could have pictured it at once.",
            "bn": "শুকনো গাছটি কেমন, কুরতুবী তা ইকরিমা ও মুজাহিদ থেকে জানান। কোনো পশু এর কাছে ঘেঁষে না, এতে চরেও না। এটি মারাত্মক বিষ, আর সবচেয়ে জঘন্য খাবার। তাঁর কথায়, অধিকাংশ তাফসীরকার এ মতই ধরেছেন। পক্ষে তিনি কবিতাও আনেন। আবু যুওয়াইবের এক পঙ্‌ক্তিতে রসালো শিবরিক চরে খাওয়া হয়, শেষে তা শুকিয়ে দারী' হয়ে যায়। আরেক কবি, যাঁকে তিনি হুযালী বলে উল্লেখ করেন, বলেন উট আর তাদের বেহাল চারণভূমির কথা। ভাঙাচোরা দারী'র মধ্যে আটকে থেকে সব কটি উট হাড্ডিসার। বোঝা যায়, নামটি শুনেই প্রথম শ্রোতাদের চোখে একটা চেনা ছবি ভেসে উঠতে পারত।"
          }
        ]
      },
      {
        "h": {
          "en": "Fire, Stones or Sea Wrack",
          "bn": "আগুন, পাথর, না সাগরের আগাছা"
        },
        "p": [
          {
            "en": "Not everyone stopped at the shibriq. Through 'Ali ibn Abi Talhah, at-Tabari and Ibn Kathir report another answer from Ibn 'Abbas (RA): trees of fire. Al-Qurtubi's version adds that if it were in this world it would burn the earth and all that is on it. Ibn Zayd, in at-Tabari, keeps both pictures and gives each its place. In this world dari' is the dry, leafless thorn that the Arabs call by that name. In the Hereafter it is thorns of fire.",
            "bn": "সবাই শিবরিকে এসে থামেননি। আলী ইবন আবী তালহার সূত্রে তাবারী ও ইবন কাসীর ইবন আব্বাস (রাঃ) থেকে আরেকটি উত্তর বর্ণনা করেন: আগুনের গাছ। কুরতুবীর বর্ণনায় বাড়তি একটি কথা আছে। এ গাছ দুনিয়ায় থাকলে জমিন আর তার উপরের সবকিছু পুড়িয়ে দিত। তাবারীর বর্ণনায় ইবন যায়দ দুটি ছবিই রাখেন, তবে দুই জায়গায়। দুনিয়ায় দারী' হলো পাতাহীন শুকনো কাঁটা, আরবরা যাকে এ নামেই ডাকে। আর আখিরাতে তা আগুনের কাঁটা।"
          },
          {
            "en": "Other answers leave the bush behind. Sa'id ibn Jubayr said stones, and al-Qurtubi gives that from 'Ikrimah too. Ibn Kathir also has Sa'id say it is zaqqum, an answer al-Qurtubi reports from al-Hasan. Through ad-Dahhak, Ibn 'Abbas (RA) is said to have called it something the sea throws up, fodder for cattle and not for people, on which camels never fill themselves and waste away. Al-Khalil likewise describes a green, foul-smelling plant cast out by the sea. And it was said, with no name attached, that it is a valley in Hell.",
            "bn": "অন্য কিছু উত্তরে কাঁটাঝোপের কথাই নেই। সাঈদ ইবন জুবাইর বলেছেন পাথর, আর কুরতুবী এ কথা ইকরিমা থেকেও আনেন। ইবন কাসীরের বর্ণনায় সাঈদ একে যাক্কুমও বলেছেন। কুরতুবী সে উত্তরটি আনেন হাসান থেকে। দাহহাকের সূত্রে ইবন আব্বাস (রাঃ) থেকে বলা হয়, এটি সাগরের ছুড়ে ফেলা একটা জিনিস। তা গবাদি পশুর খাদ্য, মানুষের নয়। উট এতে পেট ভরাতে পারে না, শুকিয়ে মারা যায়। খলীলও এমন এক সবুজ, দুর্গন্ধ গাছের কথা বলেন, যা সাগর তীরে ছুড়ে ফেলে। আবার কারও নাম ছাড়াই বলা হয়েছে, এটি জাহান্নামের এক উপত্যকা।"
          },
          {
            "en": "How are these weighed? At-Tabari puts the shibriq first, as what he himself has said, and then lists stones and trees of fire as the words of others, without arguing against them. Al-Qurtubi does judge: the sound view is that of the majority, that it is a plant, and the most evident is that it is a thorny growth like the one in this world. He also keeps a saying of al-Hasan that attempts no picture at all. Dari', al-Hasan said, is some of what Allah has kept hidden of the punishment.",
            "bn": "এত উত্তরের ওজন কীভাবে মাপা হয়? তাবারী শিবরিককে সবার আগে রাখেন, নিজের কথা হিসেবে। তারপর পাথর আর আগুনের গাছের কথা আনেন অন্যদের মত বলে, কিন্তু কোনোটির জবাব দেন না। কুরতুবী রায় দেন। অধিকাংশের কথাই সঠিক, এটি গাছ। আর সবচেয়ে স্পষ্ট হলো, দুনিয়ার গাছটির মতোই তা কাঁটাওয়ালা। হাসানের একটি কথাও তিনি রেখে দিয়েছেন, যাতে ছবি আঁকার কোনো চেষ্টাই নেই। হাসান বলেন, আল্লাহ শাস্তির যা কিছু গোপন রেখেছেন, দারী' তারই একটা অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Can Both Exceptions Stand?",
          "bn": "দুই 'ছাড়া' কি একসঙ্গে টেকে?"
        },
        "p": [
          {
            "en": "A careful reader meets a question here. This verse allows no food except dari'. In 69:36 there is no food except ghislin, and in 44:43 and 44:44 the tree of zaqqum is the food of the sinful. Ma'arif al-Qur'an raises the point and answers that the exception is set against pleasant food, the kind fit for a person to eat. None of that will be given, only the likes of dari'. The word is there as an example and not as a limit, and so, it says, dari' takes in zaqqum and ghislin as well.",
            "bn": "মন দিয়ে পড়লে এখানে একটা প্রশ্ন জাগে। এ আয়াত বলছে, দারী' ছাড়া কোনো খাবার নেই। ৬৯:৩৬ আয়াত বলছে, গিসলীন ছাড়া কোনো খাবার নেই। আবার ৪৪:৪৩ ও ৪৪:৪৪ আয়াতে যাক্কুম গাছ পাপীর খাবার। মাআরিফুল কুরআন প্রশ্নটি তুলে জবাবও দেয়। 'ছাড়া' কথাটি এখানে রুচিকর খাবারের বিপরীতে, যে খাবার মানুষের খাওয়ার যোগ্য। তেমন কিছু মিলবে না, মিলবে কেবল দারী'র মতো জিনিস। শব্দটি এসেছে উদাহরণ হিসেবে, সীমা টানতে নয়। তাই এ তাফসীরের মতে যাক্কুম আর গিসলীনও দারী'র মধ্যেই পড়ে।"
          },
          {
            "en": "Al-Qurtubi goes another way. Dari' is not ghislin, he says, and the verses are joined by the Fire having levels: the food of some is zaqqum, of some ghislin, of some dari', just as some are given scalding water to drink and others sadid, pus. Al-Kalbi even places dari' in a level that holds nothing else. Or, al-Qurtubi adds, the two verses may describe two different conditions, as 55:44 has them going back and forth between the Fire and water heated to its limit.",
            "bn": "কুরতুবী যান অন্য পথে। তাঁর কথায়, দারী' আর গিসলীন এক জিনিস নয়। আয়াতগুলো মেলে এভাবে যে জাহান্নামের স্তর আছে। কারও খাবার যাক্কুম, কারও গিসলীন, কারও দারী'। পানীয়ও তেমনি, কারও জন্য ফুটন্ত পানি, কারও জন্য সাদীদ, অর্থাৎ পুঁজ। কালবী তো বলেন, দারী' যে স্তরে, সেখানে আর কোনো খাবারই নেই। কুরতুবী আরেকটি সম্ভাবনাও রাখেন। দুই আয়াত হয়তো দুই আলাদা অবস্থার কথা বলছে, যেমন ৫৫:৪৪ আয়াতে তারা আগুন আর চরম গরম পানির মধ্যে ঘুরতে থাকে।"
          },
          {
            "en": "The first answer widens the word until it covers the others; the second keeps every word narrow and spreads them over places or times. Neither commentary sees the verses pulling against each other, and neither says which person would be where. What ghislin is has been gathered in the reflection on 69:37, zaqqum has its own at 44:43, and the food that chokes, which al-Qurtubi has Ibn 'Abbas (RA) explain by all three names, is followed at 73:13.",
            "bn": "প্রথম জবাবে শব্দটির অর্থ এত চওড়া হয় যে বাকিগুলোও তাতে এঁটে যায়। দ্বিতীয় জবাবে প্রতিটি শব্দ নিজের অর্থেই থাকে, কেবল জায়গা বা সময় আলাদা হয়। আয়াতগুলোর মধ্যে বিরোধ দেখেনি কোনো তাফসীরই। কে কোথায় থাকবে, তা-ও কেউ বলেনি। গিসলীন কী, সে কথা জড়ো করা আছে ৬৯:৩৭ আয়াতের আলোচনায়, যাক্কুমের কথা ৪৪:৪৩ আয়াতে। আর গলায় আটকে যাওয়া খাবারের কথা আছে ৭৩:১৩ আয়াতে। কুরতুবীর বর্ণনায় ইবন আব্বাস (রাঃ) সে খাবারের ব্যাখ্যায় এই তিনটি নামই নিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Thorn the Flames Leave Standing",
          "bn": "আগুনে যে কাঁটা পোড়ে না"
        },
        "p": [
          {
            "en": "How does a plant live in fire? Ma'arif al-Qur'an answers that the Creator who raised plants here on water and air is able to make the fire itself their nourishment. Al-Qutabi, quoted by al-Qurtubi, suggests that dari' and zaqqum are two plants made of fire, or of a substance that fire does not consume. Then he states a principle. Allah has shown us what is hidden with Him by means of what is present with us: the names agree, while the realities differ. He says the same of the Garden's trees and furnishings.",
            "bn": "আগুনের মধ্যে গাছ বাঁচে কীভাবে? মাআরিফুল কুরআনের জবাব: যে স্রষ্টা দুনিয়ায় পানি আর বাতাস দিয়ে গাছ বড় করেন, তিনি আগুনকেই তার খাদ্য বানাতে পারেন। কুরতুবীর উদ্ধৃতিতে কুতাবী বলেন, দারী' আর যাক্কুম হতে পারে আগুনেরই দুই গাছ, কিংবা এমন উপাদানে গড়া যা আগুনে পোড়ে না। এরপর তিনি একটি মূলনীতি দেন। আমাদের সামনে যা আছে, তা দিয়েই আল্লাহ আমাদের চিনিয়েছেন তাঁর কাছে যা আড়ালে আছে। নামে মিল, কিন্তু আসল জিনিস আলাদা। জান্নাতের গাছ আর বিছানা নিয়েও তাঁর কথা একই।"
          },
          {
            "en": "Al-Qushayri prefers something simpler: the One who keeps people alive in the Fire keeps the plant there as well. Al-Qurtubi also records some who claimed that no dari' grows there and none is eaten, and that the word is a likeness for hunger, the state of anyone who had to live on such fodder. Al-Hakim at-Tirmidhi rejects this firmly, since it sounds like bewilderment before the power of Allah. He points to 36:80, fire brought out of the green tree, where neither destroys the other. That verse has its own reflection.",
            "bn": "কুশাইরীর পছন্দ আরও সোজা একটা কথা। যিনি আগুনের মধ্যে মানুষকে টিকিয়ে রাখেন, তিনি সেখানে গাছকেও টিকিয়ে রাখেন। কুরতুবী আরেক দলের দাবিও লিখেছেন। তাদের মতে সেখানে দারী' জন্মায় না, কেউ তা খায়ও না। শব্দটি ক্ষুধার উপমা, এমন পশুখাদ্য খেয়ে যাকে বাঁচতে হয় তার অবস্থা। হাকীম তিরমিযী জোরালোভাবে এ কথা নাকচ করেন, কারণ এতে মনে হয় আল্লাহর কুদরত নিয়ে মানুষ দিশাহারা। তিনি দেখান ৩৬:৮০ আয়াত, যেখানে সবুজ গাছ থেকে আগুন বের হয়, অথচ কেউ কাউকে শেষ করে না। সে আয়াতের আলোচনা আলাদা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Pleading Inside the Name",
          "bn": "নামের ভেতরেই মিনতি"
        },
        "p": [
          {
            "en": "Two authorities in al-Qurtubi look at the word itself. Ibn Kaysan says it is a food at which they are brought low and abased, and from which they plead with Allah, seeking to be rid of it. Hence the name, for whoever eats it begs to be spared it, so loathsome and rough it is. An-Nahhas says the word may be derived from dari', lowly: whoever takes it is abased, and lowliness overtakes him. On these readings the name describes the person at the meal more than the plant.",
            "bn": "কুরতুবীর তাফসীরে দুজন তাকান শব্দটির দিকেই। ইবন কাইসান বলেন, এ এমন খাবার যার সামনে তারা নত ও লাঞ্ছিত হয়, আর তা থেকে রেহাই চেয়ে আল্লাহর কাছে মিনতি করে। এ জন্যই এমন নাম। খাবারটা এতই জঘন্য আর খসখসে যে, যে খায় সে মাফ চেয়ে কাকুতি করে। নাহহাস বলেন, শব্দটি আসতে পারে দারি' থেকে, যার অর্থ নত, হীন। যে এটি মুখে নেয় সে লাঞ্ছিত, হীনতা তাকে পেয়ে বসে। এভাবে পড়লে নামটা গাছের চেয়ে বেশি বলে খাবারের সামনে বসা মানুষটির কথা।"
          },
          {
            "en": "The pleading Ibn Kaysan hears in the name is tadarru', and the Qur'an speaks of it elsewhere. In 6:43 it is what people failed to offer when hardship reached them, and the reflection there opens up the root. In 7:55 it is asked of everyone: call upon your Lord in humility and privately. Setting these verses beside ours is this page's step, not the commentators'. It leaves a plain thought. The lowliness that is forced at that table can be offered freely today, as worship, by someone who still has a choice.",
            "bn": "ইবন কাইসান নামের ভেতরে যে মিনতি শোনেন, আরবিতে তার নাম তাদাররু'। কুরআনে এর কথা অন্য জায়গাতেও আছে। ৬:৪৩ আয়াতে বিপদ আসার পরও মানুষ এই মিনতিটুকু করেনি। ধাতুটির আলোচনা আছে সেখানেই। ৭:৫৫ আয়াতে তা চাওয়া হয়েছে সবার কাছে: তোমাদের রবকে ডাকো বিনীত হয়ে, গোপনে। এ আয়াতগুলো পাশাপাশি রাখা এই লেখার নিজের কাজ, তাফসীরকারদের নয়। তবে তাতে সোজা একটা কথা বেরিয়ে আসে। ওই দস্তরখানে যে নতি বাধ্য হয়ে আসে, আজ তা নিজের ইচ্ছায় পেশ করা যায়, ইবাদত হিসেবে। সুযোগটা এখনো হাতে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports Given Only a Mention",
          "bn": "যা উল্লেখেই থেমে রইল"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi both relay a description of dari' through Ibn 'Abbas (RA), which al-Qurtubi raises to the Prophet ﷺ. Neither gives a chain or a grading, so it is only mentioned here. At-Tirmidhi (2586) records, from Abu ad-Darda' (RA), a longer account of hunger and dari' among the people of the Fire, and al-Baghawi tells much the same from Abu ad-Darda' (RA) and al-Hasan. At-Tirmidhi himself remarks that it is known as Abu ad-Darda''s own saying and is not raised to the Prophet ﷺ. Its details are left there.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই ইবন আব্বাস (রাঃ)-এর সূত্রে দারী'র একটি বিবরণ এনেছেন। কুরতুবী সেটিকে নবী ﷺ পর্যন্ত পৌঁছে দেন। কেউই সনদ বা মান জানাননি, তাই এখানে কেবল উল্লেখটুকু থাকল। তিরমিযী (২৫৮৬) আবুদ দারদা (রাঃ) থেকে জাহান্নামবাসীদের ক্ষুধা আর দারী' নিয়ে লম্বা একটি বর্ণনা এনেছেন। বাগাভীও প্রায় একই কথা আনেন আবুদ দারদা (রাঃ) ও হাসান থেকে। তিরমিযী নিজেই জানান, এটি আবুদ দারদা (রাঃ)-এর নিজের কথা হিসেবে পরিচিত, নবী ﷺ পর্যন্ত পৌঁছানো নয়। তাই এর খুঁটিনাটি এখানে আনা হলো না।"
          },
          {
            "en": "The commentaries read here attach no hadith with a stated grading to 88:6, and none of them gives an occasion for its revelation. Al-Qurtubi and al-Baghawi do tell of an exchange with the idolaters of Makkah about camels and dari', but they tell it about the words of 88:7, where it belongs. Qatadah, in at-Tabari and Ibn Kathir, sums up the food in a single line: it is among the worst of food, the ugliest and the foulest.",
            "bn": "এখানে দেখা তাফসীরগুলো ৮৮:৬ আয়াতের সঙ্গে মান উল্লেখ করা কোনো হাদিস জোড়েনি। নাযিলের কোনো উপলক্ষও কেউ বলেনি। উট আর দারী' নিয়ে মক্কার মুশরিকদের সঙ্গে একটি কথোপকথনের কথা কুরতুবী ও বাগাভী বলেন বটে, তবে তা ৮৮:৭ আয়াতের প্রসঙ্গে, আলোচনাটা সেখানকারই। তাবারী ও ইবন কাসীরের বর্ণনায় কাতাদা এক লাইনেই সারকথা বলে দেন: এ হলো নিকৃষ্টতম, কুৎসিততম আর জঘন্যতম খাবারের একটি।"
          }
        ]
      },
      {
        "h": {
          "en": "When Leaves Were the Whole Meal",
          "bn": "যখন পাতাই ছিল একমাত্র খাবার"
        },
        "p": [
          {
            "en": "One narration, not attached to this verse by any commentary read here, guards against a wrong turn. In Sahih Muslim (2967), Khalid ibn 'Umayr hears 'Utbah ibn Ghazwan (RA) say: \"I found myself as the seventh amongst the seven who had been along with Allah's Messenger (ﷺ). We had nothing to eat but the leaves of hubla (a wild tree) until the corners of our mouths were injured.\" His Arabic is built much like the verse: ma ta'amuna illa waraqu al-hubla, our food was nothing except the leaves of the hubla.",
            "bn": "একটি বর্ণনা ভুল পথে যাওয়া থেকে বাঁচায়, যদিও এখানে দেখা কোনো তাফসীর তা এ আয়াতের সঙ্গে জোড়েনি। সহীহ মুসলিমে (২৯৬৭) আছে, খালিদ ইবন উমাইর উতবা ইবন গাযওয়ান (রাঃ)-কে বলতে শুনেছেন: “আমি নিজেকে দেখেছি রাসূলুল্লাহ ﷺ-এর সঙ্গে থাকা সাতজনের সপ্তম জন হিসেবে। হুবলা গাছের পাতা ছাড়া আমাদের কোনো খাবার ছিল না, শেষে আমাদের মুখের কোণে ঘা হয়ে গিয়েছিল।” (আমাদের অনুবাদ) তাঁর আরবি বাক্যের গড়ন অনেকটা আয়াতটির মতোই: মা তাআমুনা ইল্লা ওয়ারাকুল হুবলা, হুবলার পাতা ছাড়া আমাদের খাবার ছিল না।"
          },
          {
            "en": "They were at the side of the Messenger of Allah ﷺ, and a wild plant was all they had. An empty or bitter table in this world is no sign of Allah's anger, and a full table is no proof of His pleasure; that conclusion is this page's. The Qur'an counts hunger among the trials in 2:155 and gives good news there to the patient. Nobody living through famine, poverty or illness should have 88:6 read over them. Its food belongs to the Day the surah is describing.",
            "bn": "এঁরা ছিলেন রাসূলুল্লাহ ﷺ-এর পাশের মানুষ, অথচ বুনো গাছের পাতা ছাড়া তাঁদের কিছুই ছিল না। তাই দুনিয়ায় কারও থালা খালি বা খাবার তেতো হলে তা আল্লাহর অসন্তোষের আলামত নয়। ভরা থালাও তাঁর সন্তুষ্টির প্রমাণ নয়। সিদ্ধান্তটি এই লেখার নিজের। কুরআন নিজেই ২:১৫৫ আয়াতে ক্ষুধাকে পরীক্ষার মধ্যে গুনেছে, আর ধৈর্যশীলদের সেখানে সুসংবাদ দিয়েছে। দুর্ভিক্ষ, অভাব বা অসুখে যে মানুষ দিন কাটাচ্ছে, তার দিকে আঙুল তুলে ৮৮:৬ শোনানো চলে না। এ আয়াতের খাবার সেই দিনের, যে দিনের বর্ণনা সূরাটি দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nobody's Name on the Plate",
          "bn": "থালায় কারও নাম লেখা নেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text says awaits the people of those weary faces on that Day. It licenses nothing against any living person or any community, and it does not let a reader decide whose food this will be. Nor does it make anyone's hunger deserved. The Prophet's ﷺ command to feed the hungry, recorded by al-Bukhari, is given in the reflection on 4:74 to 4:76, and it stands for whoever is hungry near us.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। ক্লান্ত সেই মুখগুলোর মানুষের জন্য সেদিন কী আছে, আয়াতটি কেবল তার বর্ণনা দেয়। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। কার ভাগে এ খাবার পড়বে, পাঠক তা ঠিক করার কেউ নয়। কারও ক্ষুধাকেও এ আয়াত তার প্রাপ্য বলে না। ক্ষুধার্তকে খাওয়াতে নবী ﷺ-এর আদেশ বুখারী বর্ণনা করেছেন, তা আছে ৪:৭৪ থেকে ৪:৭৬ আয়াতের আলোচনায়। আমাদের আশপাশের যেকোনো ক্ষুধার্তের বেলায় সে আদেশ খাটে।"
          },
          {
            "en": "As-Sa'di ends his note on this food with a short prayer: nas'alu Allaha al-'afiyah, we ask Allah for safety. It is a fitting way to leave the verse: asking for ourselves, sentencing nobody. Then comes the next meal. It will probably do both things as-Sa'di named, quiet the hunger and keep the body up, and it will go by without notice unless we stop. Say al-hamdu lillah over it slowly, and let someone hungry share in it this week.",
            "bn": "এ খাবারের কথা বলে সা'দী শেষ করেন ছোট্ট এক দোয়ায়: নাসআলুল্লাহাল আফিয়াহ, আল্লাহর কাছে আমরা নিরাপত্তা চাই। আয়াতটি পড়ে ওঠার এটাই সুন্দর পথ। নিজের জন্য চাওয়া, অন্যের ব্যাপারে রায় না দেওয়া। এরপর আসে আমাদের পরের বেলার খাবার। সা'দী যে দুটি কাজের কথা বলেছেন, সে খাবার হয়তো দুটিই করবে। ক্ষুধা মেটাবে, শরীরও ধরে রাখবে। অথচ একটু না থামলে তা খেয়ালই হবে না। ধীরে ধীরে আলহামদুলিল্লাহ বলুন, আর এ সপ্তাহে ক্ষুধার্ত কাউকে সে খাবারে শরিক করুন।"
          }
        ]
      }
    ]
  },
  "88:8": {
    "sections": [
      {
        "h": {
          "en": "Two Words Return, One Changes",
          "bn": "দুটি শব্দ ফেরে, একটি বদলায়"
        },
        "p": [
          {
            "en": "Wujuhun yawma'idhin na'imah: faces, that Day, glad with bliss. The verse has three Arabic words, and the first two are the very words that opened 88:2. There they led to faces bowed, toiling and worn, a scene with its own page. Here the same two words lead somewhere else, and only the third word has changed. Ibn Kathir describes the turn in one clause: having mentioned the state of the wretched, He follows it with mention of the happy.",
            "bn": "উজূহুই ইয়াওমাইযিন নাইমাহ: সেদিন কতক মুখ হবে সুখে উজ্জ্বল। আয়াতে আরবি শব্দ তিনটি, আর প্রথম দুটি হুবহু সেই শব্দ, যা দিয়ে ৮৮:২ শুরু হয়েছিল। সেখানে এ দুটি শব্দ নিয়ে গিয়েছিল নত, খেটে খেটে ক্লান্ত মুখের দিকে, যার আলোচনা আলাদা পাতায়। এখানে একই দুটি শব্দ অন্য দিকে নিয়ে যায়, বদলেছে শুধু তৃতীয় শব্দটি। ইবন কাসীর এই মোড় ঘোরাটা একটি বাক্যে বলেন: হতভাগাদের অবস্থা বলার পর আল্লাহ এবার ভাগ্যবানদের কথা আনলেন।"
          },
          {
            "en": "Al-Qurtubi notices what is missing between the two scenes. No 'and' stands before the second wujuh, yet he says a waw is implied: and faces, that Day, set apart from the faces that came before. He adds that the faces here are an expression for the selves. That note shapes what follows, because the next verse calls these faces content with their striving, and a face does not strive. The person strives, and the face is where that person's state is seen.",
            "bn": "দুই দৃশ্যের মাঝখানে কী অনুপস্থিত, কুরতুবী তা লক্ষ করেন। দ্বিতীয় উজূহ শব্দের আগে কোনো 'ওয়া' (এবং) নেই। তবু তাঁর মতে একটি ওয়া উহ্য আছে: আর সেদিন কতক মুখ। এতে আগের মুখগুলো থেকে এদের আলাদা করা হয়। তিনি আরও বলেন, এখানে মুখ বলে আসলে পুরো মানুষটিকেই বোঝানো হয়েছে। পরের আয়াত বুঝতে কথাটি কাজে লাগে। পরের আয়াত এই মুখগুলোকে বলে নিজের চেষ্টায় সন্তুষ্ট, অথচ মুখ তো চেষ্টা করে না। চেষ্টা করে মানুষ, আর তার অবস্থা ফুটে ওঠে মুখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Bliss That Shows",
          "bn": "যে সুখ চেহারায় ফোটে"
        },
        "p": [
          {
            "en": "What does na'imah carry? At-Tabari reads it as faces blessed because Allah has given bliss to their people in His gardens, and he names who they are: the people of faith in Allah. Al-Qurtubi's first gloss is dhat ni'mah, possessed of blessing, and he too says these are the faces of the believers. He gives a reason for their glow: they were gladdened by what they saw of how their affair ended, and of their righteous work. Al-Baghawi relays Muqatil: in blessing and in honour.",
            "bn": "নাইমাহ শব্দে কী আছে? তাবারীর ব্যাখ্যায় এ মুখগুলো সুখী, কারণ আল্লাহ তাঁর জান্নাতে এদের অধিকারীদের নিয়ামত দিয়েছেন। এরা কারা, তাও তিনি বলে দেন: আল্লাহর প্রতি ঈমান আনা মানুষ। কুরতুবীর প্রথম ব্যাখ্যা যাতু নি'মাহ, অর্থাৎ নিয়ামতের অধিকারী। তাঁর মতেও এগুলো মুমিনদের মুখ। এই ঔজ্জ্বল্যের কারণও তিনি দেন: নিজেদের পরিণতি আর নিজেদের নেক আমল চোখের সামনে দেখে তারা আনন্দিত। বাগাভী মুকাতিলের কথা উদ্ধৃত করেন: নিয়ামত আর সম্মানের মধ্যে।"
          },
          {
            "en": "Ibn Kathir's gloss is that bliss is recognised in them, and he adds at once that they reached this only by their striving. The Muyassar says it plainly: the faces of the believers on the Day of Resurrection are possessed of blessing. As-Sa'di describes it more fully: the radiance of bliss has passed over them, so their bodies grew fresh, their faces shone, and their joy was complete. His phrase, nadrat an-na'im, is the Qur'an's own in 83:24: you will recognise in their faces the radiance of bliss.",
            "bn": "ইবন কাসীরের ব্যাখ্যা: তাদের মুখে নিয়ামতের ছাপ চেনা যায়। সঙ্গে সঙ্গে তিনি যোগ করেন, এ অবস্থা তারা পেয়েছে কেবল নিজেদের চেষ্টার কারণে। মুয়াসসার সোজা কথায় বলে: কিয়ামতের দিন মুমিনদের মুখ হবে নিয়ামতে ভরা। সা'দী ছবিটা আরও খুলে আঁকেন। নিয়ামতের সজীবতা তাদের উপর বয়ে গেছে, ফলে দেহ হয়েছে সতেজ, মুখ হয়েছে আলোকিত, আর আনন্দ পৌঁছেছে চূড়ান্ত সীমায়। তাঁর ব্যবহৃত শব্দবন্ধ নাদরাতান নাঈম কুরআনেরই ভাষা, ৮৩:২৪ আয়াতে: তুমি তাদের চেহারায় নিয়ামতের সজীবতা চিনতে পারবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Content With Which Striving?",
          "bn": "কোন চেষ্টায় সন্তুষ্টি?"
        },
        "p": [
          {
            "en": "Li-sa'yiha radiyah: with their striving, content. Two Arabic words, and the commentators ask what exactly the contentment looks at. At-Tabari gives the first answer as his own: content with the work they did in the world in obedience to their Lord. Then, under the words it is said, he records a second: content with the reward of their striving in the Hereafter. One reading looks back at the deed itself. The other looks at what the deed has brought.",
            "bn": "লিসা'ইহা রাদিয়াহ: নিজেদের চেষ্টা-সাধনায় সন্তুষ্ট। আরবিতে মাত্র দুটি শব্দ, অথচ তাফসীরকারেরা প্রশ্ন তোলেন, সন্তুষ্টিটা ঠিক কীসের প্রতি। তাবারী প্রথম উত্তরটি দেন নিজের কথা হিসেবে: দুনিয়ায় রবের আনুগত্যে যে আমল তারা করেছে, তাতে তারা সন্তুষ্ট। তারপর 'বলা হয়' কথাটি জুড়ে দিয়ে দ্বিতীয় একটি মত আনেন: আখিরাতে নিজেদের চেষ্টার প্রতিদান পেয়ে তারা সন্তুষ্ট। প্রথম মত পেছন ফিরে আমলটির দিকেই তাকায়। দ্বিতীয় মত তাকায় আমলটি যা এনে দিয়েছে তার দিকে।"
          },
          {
            "en": "Al-Qurtubi joins the two. Their striving is the work they did in the world, and they are content in the Hereafter when they have been given the Garden for their work. He then states the underlying sense: content with the reward of their striving. Al-Baghawi has almost the same two clauses, striving in the world and contentment in the Hereafter when the Garden was given. The Muyassar ties both ends together too: content in the Hereafter because of their striving in the world through acts of obedience.",
            "bn": "কুরতুবী দুটিকে এক করেন। তাদের চেষ্টা মানে দুনিয়ায় করা আমল। আর আখিরাতে সেই আমলের বিনিময়ে যখন জান্নাত দেওয়া হলো, তখন তারা সন্তুষ্ট। এরপর তিনি বাক্যের ভেতরের অর্থটা খুলে বলেন: নিজেদের চেষ্টার প্রতিদানে সন্তুষ্ট। বাগাভীর কথাও প্রায় হুবহু, দুটি অংশেই: চেষ্টা দুনিয়ায়, আর সন্তুষ্টি আখিরাতে, যখন জান্নাত দেওয়া হলো। মুয়াসসারও দুই প্রান্ত এক সুতোয় বাঁধে: দুনিয়ায় আনুগত্যের কাজে চেষ্টার কারণে আখিরাতে তারা সন্তুষ্ট।"
          },
          {
            "en": "Ibn Kathir quotes Sufyan: they are pleased with their deeds. As-Sa'di widens what the striving held: the righteous deeds the person sent ahead in the world, and kindness to the servants of Allah. Then he gives the reason for the contentment. The face found the reward of that striving stored up and multiplied, so it praised how things ended, and everything it had wished for came to it. In his gloss, striving includes the way a person treated other people.",
            "bn": "ইবন কাসীর সুফিয়ানের ছোট্ট একটি কথা উদ্ধৃত করেন: তারা নিজেদের আমলে খুশি। সা'দী চেষ্টার পরিধি আরও বাড়িয়ে দেন। এর মধ্যে আছে দুনিয়ায় আগেভাগে পাঠানো নেক আমল, আর আল্লাহর বান্দাদের প্রতি সদাচরণ। তারপর তিনি সন্তুষ্টির কারণ বলেন। সেই চেষ্টার প্রতিদান মানুষটি জমা পেয়েছে, তাও বহুগুণ বাড়িয়ে। তাই শেষ ফলটির সে প্রশংসা করেছে, আর যা কিছু চেয়েছিল সবই পেয়েছে। তাঁর ব্যাখ্যায় তাই চেষ্টার মধ্যে পড়ে মানুষের সঙ্গে আচরণও।"
          }
        ]
      },
      {
        "h": {
          "en": "The Giver and the Effort",
          "bn": "দাতা আর চেষ্টা"
        },
        "p": [
          {
            "en": "Two kinds of phrase sit side by side here. Ibn Kathir says the faces reached their bliss only by their striving, and al-Qurtubi and al-Baghawi say the Garden was given to them for their work. At-Tabari's gloss on 88:8 puts the Giver first: the faces are blessed by Allah's giving of bliss to their people in His gardens. Neither cancels the other: the verse names the striving, the gloss names the Giver, and the commentators quoted here hold both.",
            "bn": "এসব ব্যাখ্যায় দুই ধরনের কথা পাশাপাশি বসে আছে। ইবন কাসীর বলেন, এই মুখগুলো সুখ পেয়েছে কেবল নিজেদের চেষ্টার কারণে। কুরতুবী আর বাগাভী বলেন, আমলের বিনিময়ে তাদের জান্নাত দেওয়া হয়েছে। আবার ৮৮:৮ আয়াতের ব্যাখ্যায় তাবারী আগে আনেন দাতাকে: মুখগুলো সুখী, কারণ আল্লাহ তাঁর জান্নাতে এদের নিয়ামত দিয়েছেন। এক কথা অন্য কথাকে বাতিল করে না। আয়াত বলে চেষ্টার কথা, ব্যাখ্যা বলে দাতার কথা, আর এখানে উদ্ধৃত তাফসীরকারেরা দুটিকেই একসঙ্গে ধরে রাখেন।"
          },
          {
            "en": "A single line of contrast is enough, since 88:2 to 88:7 have their own page: 88:3 calls those faces labouring and worn out, and these are content with their striving. The commentators do not leave this striving vague. They tie it to obedience to the Lord, to righteous deeds, and, in as-Sa'di's words, to kindness to Allah's servants. Much of it is small and unseen: a prayer guarded when tired, a debt paid on time, patience with a hard relative. Is mine the kind I would want shown on my face?",
            "bn": "তুলনার জন্য একটি লাইনই যথেষ্ট, কারণ ৮৮:২ থেকে ৮৮:৭ আয়াতের আলোচনা আলাদা পাতায়। ৮৮:৩ আয়াত ওই মুখগুলোকে বলে খেটে খেটে ক্লান্ত, আর এগুলো নিজেদের চেষ্টায় সন্তুষ্ট। তাফসীরকারেরা এই চেষ্টাকে অস্পষ্ট রাখেন না। তাঁরা একে বাঁধেন রবের আনুগত্যের সঙ্গে, নেক আমলের সঙ্গে, আর সা'দীর ভাষায় আল্লাহর বান্দাদের প্রতি সদাচরণের সঙ্গে। এর বেশির ভাগই ছোট, চোখের আড়ালে: ক্লান্ত শরীরেও নামাজ রক্ষা করা, সময়মতো ঋণ শোধ করা, কঠিন স্বভাবের আত্মীয়ের সঙ্গে ধৈর্য ধরা। আমার চেষ্টা কি এমন, যা সেদিন চেহারায় ফুটে উঠুক বলে আমি চাইব?"
          }
        ]
      },
      {
        "h": {
          "en": "High in Place, High in Worth",
          "bn": "স্থানে উঁচু, মর্যাদায় উঁচু"
        },
        "p": [
          {
            "en": "Fi jannatin 'aliyah: in a Garden set high. At-Tabari keeps it short: the jannah is a garden, and 'aliyah means raised. Ibn Kathir adds brightness and safety: raised and resplendent, and they are secure in the high chambers, wording close to the end of 34:37, wa-hum fi al-ghurufati aminun. The adjective can point to height of place or to height of worth. Some commentators leave the word general; others separate the two senses or join them.",
            "bn": "ফী জান্নাতিন আলিয়াহ: উঁচু জান্নাতে। তাবারী সংক্ষেপে বলেন: জান্নাত মানে বাগান, আর আলিয়াহ মানে উঁচু। ইবন কাসীর এর সঙ্গে যোগ করেন দীপ্তি আর নিরাপত্তা: উঁচু ও ঝলমলে, আর তারা উঁচু প্রাসাদকক্ষে নিরাপদ। তাঁর এ কথাটি ৩৪:৩৭ আয়াতের শেষাংশের খুব কাছাকাছি: ওয়া হুম ফিল গুরুফাতি আমিনূন। আলিয়াহ বিশেষণটি স্থানের উচ্চতাও বোঝাতে পারে, মর্যাদার উচ্চতাও। কোনো কোনো তাফসীরকার শব্দটিকে সাধারণ অর্থে রেখে দেন, অন্যরা দুই অর্থ আলাদা করেন কিংবা একসঙ্গে বলেন।"
          },
          {
            "en": "Al-Qurtubi gives both senses. First, raised, because the Garden is above the heavens, as he had set out earlier in his commentary. Then, under the words it is said, high in worth, because in it is whatever souls desire and eyes delight in, wording taken from 43:71. The Muyassar makes no choice and joins both in one phrase: a Garden high in place and in standing. Al-Baghawi's entry for 88:10 only restates the verse, and adds nothing on the word.",
            "bn": "কুরতুবী দুটি অর্থই দেন। প্রথমে বলেন উঁচু, কারণ জান্নাত আসমানসমূহের উপরে, যেমনটা তিনি আগেই ব্যাখ্যা করেছেন। তারপর 'বলা হয়' কথাটি জুড়ে দিয়ে আনেন মর্যাদায় উঁচু অর্থটি, কারণ সেখানে আছে মন যা চায় আর চোখ যাতে তৃপ্তি পায়। এ ভাষা ৪৩:৭১ আয়াত থেকে নেওয়া। মুয়াসসার কোনোটি বেছে নেয় না, দুটিকে একটি শব্দবন্ধে বেঁধে দেয়: স্থানে ও মর্যাদায় উঁচু জান্নাত। ৮৮:১০ আয়াতে বাগাভীর ব্যাখ্যা শুধু আয়াতটিই আবার বলে, শব্দটি নিয়ে কিছু যোগ করে না।"
          },
          {
            "en": "As-Sa'di explains the height through place and dwellings. Its location is the highest 'Illiyyin, he says, and its dwellings are lofty, with chambers built above chambers, from which the people look out over the honour Allah has prepared for them; the image of chambers above chambers is the wording of 39:20. He also draws in 69:23, its clusters hanging near: the fruit is easy to reach in whatever posture they are in, with no tree to climb. Height, in his reading, never puts anything out of reach.",
            "bn": "সা'দী উচ্চতা ব্যাখ্যা করেন জায়গা আর বাসস্থান দিয়ে। তাঁর ভাষায়, জান্নাতের অবস্থান সর্বোচ্চ ইল্লিয়্যীনে। এর বাসস্থানগুলো উঁচু, কক্ষের উপর নির্মিত কক্ষ, যেখান থেকে জান্নাতবাসীরা আল্লাহর প্রস্তুত করে রাখা সম্মানের দিকে তাকিয়ে দেখে। কক্ষের উপর কক্ষের এই ছবি ৩৯:২০ আয়াতের ভাষা। তিনি ৬৯:২৩ আয়াতও টেনে আনেন: এর ফলের গুচ্ছ ঝুলে থাকবে নাগালের মধ্যে। যে অবস্থাতেই তারা থাকুক, ফল হাতের কাছে, গাছে চড়ার দরকার নেই। তাঁর ব্যাখ্যায় এই উচ্চতা কোনো কিছুকে নাগালের বাইরে নিয়ে যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is It That Hears?",
          "bn": "কে শোনে, কী শোনা যায়"
        },
        "p": [
          {
            "en": "La tasma'u fiha laghiyah: in it they hear no idle word, or, in another reading, no idle word is heard in it. At-Tabari reports how the readers differed. The general body of Kufan readers, and among the Madinans Abu Ja'far, read tasma'u with an open ta: the faces do not hear. Ibn Kathir the Makkan reader, Nafi' and Abu 'Amr, he says, read tusma'u, with its doer left unnamed and the verb made feminine to match laghiyah. The unnamed-doer form with ya he records from Ibn Muhaysin.",
            "bn": "লা তাসমাউ ফীহা লাগিয়াহ: সেখানে তারা কোনো অনর্থক কথা শুনবে না। অন্য এক কিরাআতে অর্থ দাঁড়ায়: সেখানে কোনো অনর্থক কথা শোনা যাবে না। কারীদের মধ্যে কী ভিন্নতা ছিল, তাবারী তা জানান। কূফার কারীদের অধিকাংশ, আর মদীনার কারীদের মধ্যে আবু জা'ফর, পড়েছেন তাসমাউ, তা-তে যবর দিয়ে। অর্থ: মুখগুলো শুনবে না। তাঁর বর্ণনায় মক্কার কারী ইবন কাসীর, নাফে' আর আবু আমর পড়েছেন তুসমাউ। এখানে শ্রোতার নাম নেই, আর লাগিয়াহ স্ত্রীলিঙ্গ বলে ক্রিয়াও স্ত্রীলিঙ্গ। শ্রোতার নাম ছাড়া ইয়া দিয়ে পড়ার রূপটি তিনি উল্লেখ করেন ইবন মুহাইসিন থেকে।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi assign the forms differently. Al-Qurtubi has Abu 'Amr and Ibn Kathir reading la yusma'u, with ya and the doer unnamed, and Nafi' the same but with ta, because laghiyah is feminine; the ya is allowed, he explains, because the phrase fiha stands between verb and noun. Al-Baghawi gives the ya to the readers of Makkah and Basrah, with laghiyatun as subject, and the ta form to Nafi'. For Ibn Kathir and Abu 'Amr, then, at-Tabari has ta where these two have ya.",
            "bn": "কুরতুবী আর বাগাভী রূপগুলো ভিন্নভাবে বণ্টন করেন। কুরতুবীর বর্ণনায় আবু আমর ও ইবন কাসীর পড়েছেন লা ইউসমাউ, ইয়া দিয়ে, শ্রোতার নাম ছাড়া। নাফে'-ও তাই পড়েছেন, তবে তা দিয়ে, কারণ লাগিয়াহ স্ত্রীলিঙ্গ। তিনি বলেন, ইয়া দিয়ে পড়া চলে, কারণ ক্রিয়া আর বিশেষ্যের মাঝে ফীহা শব্দটি দাঁড়িয়ে আছে। বাগাভী ইয়া-র কিরাআতটি দেন মক্কা ও বসরার কারীদের নামে, লাগিয়াতুন তখন কর্তা। আর তা-র রূপটি দেন নাফে'-কে। অর্থাৎ ইবন কাসীর ও আবু আমরের বেলায় তাবারী বলেন তা, আর এ দুজন বলেন ইয়া।"
          },
          {
            "en": "Both give the remaining readers tasma'u with an open ta and laghiyatan as object, but they differ on who is addressed. Al-Qurtubi takes it as said of the faces: the faces will not hear an idle word there. Al-Baghawi takes it as address to the Prophet ﷺ: you will not hear. At-Tabari, like al-Qurtubi, makes the faces, meaning their owners, the ones who hear. His verdict on the forms is generous: all are known readings, sound in meaning, and whichever a reader recites, he is right.",
            "bn": "বাকি কারীদের কিরাআত দুজনেই দেন তাসমাউ, তা-তে যবর, আর লাগিয়াতান কর্ম। তবে সম্বোধন কার প্রতি, তা নিয়ে তাঁরা ভিন্ন। কুরতুবীর মতে কথাটি মুখগুলো সম্পর্কে: সেখানে মুখগুলো কোনো অনর্থক কথা শুনবে না। বাগাভীর মতে এ সম্বোধন নবী ﷺ-এর প্রতি: তুমি শুনবে না। তাবারীও কুরতুবীর মতো শ্রোতা বানান মুখগুলোকে, অর্থাৎ মুখের অধিকারীদের। কিরাআতগুলো নিয়ে তাঁর রায় উদার: সবগুলোই পরিচিত কিরাআত, অর্থেও সঠিক। কারী যেটিই পড়ুন, তিনি ঠিক পড়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Word the Garden Lacks",
          "bn": "যে কথা জান্নাতে নেই"
        },
        "p": [
          {
            "en": "What is the laghiyah that is never heard? At-Tabari says it is a word of laghw, and laghw is falsehood. The form names a word by what it carries, he explains, as Arabs call the man with a coat of mail dari' and the man with a horse faris. Some Kufans, he reports, read it as one who swears falsely. He grants that view a basis, but sets it aside because the interpreters among the Companions and Followers held otherwise, and no one may depart from what they agreed on.",
            "bn": "যে লাগিয়াহ কখনো কানে আসবে না, সেটা কী? তাবারী বলেন, লাগিয়াহ মানে লাগওয়ের কথা, আর লাগও মানে বাতিল, অসার মিথ্যা। তাঁর ব্যাখ্যায় শব্দটি কোনো কথাকে নাম দেয় তার ভেতরের জিনিস দিয়ে, আরবরা যেমন বর্মধারীকে বলে দারি', আর ঘোড়ার মালিককে বলে ফারিস। তিনি জানান, কূফার কিছু লোক এর অর্থ করেছেন মিথ্যা কসমকারী। তাবারী মতটির একটা ভিত্তি মানেন, কিন্তু গ্রহণ করেন না। কারণ সাহাবি ও তাবেঈ মুফাসসিরগণ এর বিপরীত মত দিয়েছেন, আর তাঁরা যে বিষয়ে একমত, তার বিরোধিতা কারও জন্য বৈধ নয়।"
          },
          {
            "en": "The early interpreters he cites name the content. From Ibn 'Abbas (RA): no harm and no falsehood. From Mujahid: abuse. From Qatada: neither falsehood nor anyone who abuses. Al-Qurtubi lists six views, and his report from Ibn 'Abbas (RA) differs in wording: lies, slander and disbelief in Allah. Qatada in his list: no falsehood and no sin. Mujahid: abuse. Al-Hasan: disobedience. Al-Farra': someone swearing a lying oath; al-Kalbi: no oath at all, true or false. Al-Farra' again: no idle word in their speech, since they speak only wisdom and praise of Allah.",
            "bn": "তাবারী যেসব প্রাচীন মুফাসসিরের কথা আনেন, তাঁরা বিষয়বস্তুর নাম বলেন। ইবন আব্বাস (রাঃ): কোনো কষ্টদায়ক কথা নয়, কোনো বাতিলও নয়। মুজাহিদ: গালি। কাতাদা: না বাতিল, না কোনো গালিদাতা। কুরতুবী ছয়টি মত গুনে দেন, আর তাঁর বর্ণনায় ইবন আব্বাস (রাঃ)-এর কথার ভাষা ভিন্ন: মিথ্যা, অপবাদ আর আল্লাহর সঙ্গে কুফরি। তাঁর তালিকায় কাতাদা: না বাতিল, না গুনাহ। মুজাহিদ: গালি। হাসান: নাফরমানি। ফাররা: মিথ্যা কসমকারী। কালবী: সত্য-মিথ্যা কোনো কসমই নয়। আবার ফাররা: তাদের কথায় কোনো অনর্থক শব্দ নেই, কারণ তারা কেবল হিকমতের কথা বলে আর আল্লাহর প্রশংসা করে।"
          },
          {
            "en": "Al-Qurtubi judges that last view the best, because it takes in all the others. As-Sa'di arrives at a similar place: not even a word of idle talk and falsehood is heard there, let alone forbidden speech. Their talk is good and beneficial, he says, full of the remembrance of Allah and His continuing favours, and of the courtesy companions show one another, talk that gladdens hearts and opens the chest. Ma'arif al-Qur'an lists words of disbelief, futile talk, obscene language, calumny and anything that hurts people's feelings.",
            "bn": "কুরতুবী শেষ মতটিকেই সবচেয়ে ভালো বলেন, কারণ এটি বাকি সবগুলোকে ধারণ করে। সা'দীও কাছাকাছি জায়গায় পৌঁছান। সেখানে অনর্থক বা বাতিল একটি কথাও শোনা যাবে না, হারাম কথা তো দূরের কথা। তাঁর বর্ণনায় জান্নাতবাসীদের কথা সুন্দর ও উপকারী। তাতে থাকে আল্লাহর জিকির, তাঁর অবিরাম নিয়ামতের আলোচনা, আর একসঙ্গে থাকা মানুষদের পরস্পরের প্রতি সুন্দর আদব। এমন কথা মনকে খুশি করে, বুক প্রশস্ত করে। মাআরিফুল কুরআন তালিকা দেয়: কুফরি কথা, অর্থহীন কথা, অশ্লীল ভাষা, অপবাদ, আর মানুষের মনে কষ্ট দেয় এমন যেকোনো কথা।"
          },
          {
            "en": "Ibn Kathir explains the verse through three others: 19:62, they hear no idle talk there, only peace; 52:23, no idle talk in it and no sin; and 56:25 and 56:26, which end on the words salaman salaman. Ma'arif al-Qur'an also cites 56:25 and draws from it that false accusation and absurd talk wound, which is why their absence is counted a blessing. The quiet of the Garden is not empty: in 19:62 and 56:26, peace fills it.",
            "bn": "ইবন কাসীর আয়াতটি বোঝান আরও তিনটি আয়াত দিয়ে। ১৯:৬২: সেখানে তারা কোনো অনর্থক কথা শুনবে না, শুধু সালাম। ৫২:২৩: সেখানে না আছে অনর্থক কথা, না গুনাহ। আর ৫৬:২৫ ও ৫৬:২৬, যার শেষ শব্দ সালামান সালামা। মাআরিফুল কুরআনও ৫৬:২৫ উদ্ধৃত করে, আর সেখান থেকে সিদ্ধান্ত টানে যে মিথ্যা অপবাদ আর অর্থহীন কথা মানুষকে আঘাত করে। এজন্যই এসব না থাকাকে জান্নাতবাসীদের জন্য নিয়ামত গণ্য করা হয়েছে। জান্নাতের এই নীরবতা ফাঁকা নয়। ১৯:৬২ আর ৫৬:২৬ বলছে, সেখানে ভরে থাকে সালাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Practising That Speech Now",
          "bn": "সেই ভাষার চর্চা এখনই"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for 88:8 to 88:11 attaches a hadith to these verses, so this page quotes none. The verses describe one outcome on the Day the surah calls al-ghashiyah, and like the scene before them they name a state, not a person or group a reader could point to. They license no judgement on any living person or community, in either direction. They speak to the one reading them, about his or her own face, own striving and own speech.",
            "bn": "৮৮:৮ থেকে ৮৮:১১ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতগুলোর সঙ্গে কোনো হাদিস যুক্ত করেনি। তাই এ পাতাও কোনো হাদিস উদ্ধৃত করছে না। আয়াতগুলো এমন এক দিনের একটি পরিণতির বর্ণনা, যাকে সূরাটি বলে আল-গাশিয়াহ। আগের দৃশ্যের মতো এখানেও আছে একটি অবস্থার কথা, এমন কোনো মানুষ বা দলের নাম নয়, যার দিকে পাঠক আঙুল তুলতে পারে। কোনো জীবিত মানুষ বা সম্প্রদায় সম্পর্কে, ভালো বা মন্দ, কোনো রায় দেওয়ার অনুমতি এ আয়াতগুলো দেয় না। এগুলো কথা বলে পাঠকের সঙ্গেই: তার নিজের মুখ, নিজের চেষ্টা আর নিজের কথা নিয়ে।"
          },
          {
            "en": "Three practices follow. Look at this week's striving with one question: will I be content with it on that Day? Choose one act of obedience, or one kindness to another of Allah's servants, that costs something, since that is the striving the commentators name. And begin now to keep the tongue and the ear from what the Garden will not hold: falsehood, abuse, careless oaths and talk that hurts. The speech of the Garden, remembrance and peace, can be practised long before it is reached.",
            "bn": "এখান থেকে তিনটি অনুশীলন আসে। এ সপ্তাহের চেষ্টাগুলোর দিকে একটি প্রশ্ন নিয়ে তাকান: সেদিন কি এতে আমি সন্তুষ্ট থাকব? এমন একটি আনুগত্যের কাজ, কিংবা আল্লাহর কোনো বান্দার প্রতি এমন একটি সদাচরণ বেছে নিন, যাতে কিছু খরচ হয়, কারণ তাফসীরকারেরা এই চেষ্টার কথাই বলেন। আর এখন থেকেই জিভ ও কানকে দূরে রাখুন সেসব থেকে, যার জায়গা জান্নাতে নেই: মিথ্যা, গালি, হেলাফেলার কসম আর কষ্ট দেওয়া কথা। জিকির আর সালাম, জান্নাতের এই ভাষা সেখানে পৌঁছানোর অনেক আগে থেকেই চর্চা করা যায়।"
          }
        ]
      }
    ]
  },
  "88:9": {
    "sections": [
      {
        "h": {
          "en": "Effort Placed Before Contentment",
          "bn": "সন্তুষ্টির আগে চেষ্টা"
        },
        "p": [
          {
            "en": "Li-sa'yiha radiyah: with their striving, content. The verse is two Arabic words long, and it carries on the sentence that 88:8 began, about faces glad with bliss on that Day. What the commentators say about these two words, from at-Tabari to as-Sa'di, is set out on the page for 88:8, and this page does not go over it again. It looks instead at the two words themselves, at where else the Qur'an uses them, and at what they ask of a reader who is still striving.",
            "bn": "লিসা'ইহা রাদিয়াহ: নিজেদের চেষ্টায় সন্তুষ্ট। আয়াতটি আরবিতে মাত্র দুই শব্দের। ৮৮:৮ আয়াত যে বাক্য শুরু করেছিল, সেদিন আনন্দে উজ্জ্বল কিছু মুখের কথা, এ আয়াত সেটাকেই এগিয়ে নেয়। তাবারী থেকে সা'দী পর্যন্ত তাফসীরকারেরা এই দুই শব্দ নিয়ে কী বলেছেন, তা ৮৮:৮ আয়াতের পাতায় সাজানো আছে, এখানে আর তার পুনরাবৃত্তি হবে না। এ পাতা বরং তাকাবে শব্দ দুটির দিকে, কুরআনের আর কোথায় এগুলো এসেছে সেদিকে, আর যে পাঠক এখনো চেষ্টার ভেতরেই আছেন, তাঁর কাছে এরা কী চায় সেদিকে।"
          },
          {
            "en": "The order of the Arabic is worth noticing. Li-sa'yiha, for their striving, comes first, and radiyah, content, comes last, and the translation used here keeps that order: with their effort they are satisfied. The suffix ha, their, points back to the faces of 88:8, so the striving is their own and nobody else's. The verse does not say what the striving was, how long it lasted or how hard it felt. It names only that there was striving, and that at the end it left them content.",
            "bn": "আরবি শব্দের ক্রমটাও খেয়াল করার মতো। আগে আসে লিসা'ইহা, নিজেদের চেষ্টার জন্য, আর শেষে রাদিয়াহ, সন্তুষ্ট। এখানে ব্যবহৃত অনুবাদও সে ক্রম রেখেছে: নিজেদের চেষ্টা-সাধনার জন্য সন্তুষ্ট। শব্দের শেষে যুক্ত 'হা' মানে তাদের, আর তা ফিরে যায় ৮৮:৮ আয়াতের মুখগুলোর দিকে। চেষ্টাটা তাই তাদের নিজেদের, অন্য কারও নয়। চেষ্টাটা কী ছিল, কতদিন চলেছিল, কতটা কষ্টের ছিল, আয়াত তা বলে না। শুধু বলে, চেষ্টা ছিল, আর শেষে সে চেষ্টা তাদের সন্তুষ্ট রেখে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Root That Also Runs",
          "bn": "যে ধাতু দৌড়ও বোঝায়"
        },
        "p": [
          {
            "en": "Sa'y comes from the root s-'-y, and the Qur'an uses that root for bodily movement as well as for work. In 28:20 a man comes from the farthest end of the city, yas'a, running, to warn Musa (AS) that the chiefs are conferring to kill him. In 36:20 another man comes from the farthest end of a city, again yas'a, to tell his people to follow the messengers. In 20:20 the staff that Musa (AS) throws down becomes a snake, tas'a, moving swiftly.",
            "bn": "সা'য়ি শব্দটি এসেছে স-আ-ই ধাতু থেকে। কুরআনে এই ধাতু যেমন কাজের জন্য আসে, তেমনি শরীরের চলাফেরার জন্যও আসে। ২৮:২০ আয়াতে নগরের দূর প্রান্ত থেকে এক লোক ইয়াস'আ, ছুটে আসে মূসা (আঃ)-কে সাবধান করতে: নেতারা তাঁকে হত্যার পরামর্শ করছে। ৩৬:২০ আয়াতেও আরেক নগরের দূর প্রান্ত থেকে একজন আসে, আবারও ইয়াস'আ, নিজের লোকদের বলতে, তোমরা রাসূলদের অনুসরণ করো। আর ২০:২০ আয়াতে মূসা (আঃ) লাঠি ছুড়ে ফেলতেই তা হয়ে যায় সাপ, তাস'আ, ছুটোছুটি করছে।"
          },
          {
            "en": "The root also names effort that has a destination. In 62:9 the believers are told that when the call to prayer is made on the day of Jumu'ah, fa-s'aw ila dhikr Allah: proceed to the remembrance of Allah, and leave trade. In 37:102 the son of Ibrahim (AS) is said to have reached as-sa'y with his father, which the translation renders as the age of exertion. In these verses the word carries both a pace and a direction: it is effort on its way somewhere.",
            "bn": "এই ধাতু এমন চেষ্টার কথাও বলে, যার একটা গন্তব্য আছে। ৬২:৯ আয়াতে মু'মিনদের বলা হয়েছে, জুমু'আর দিনে নামাজের ডাক এলে ফাস'আও ইলা যিকরিল্লাহ: আল্লাহর স্মরণের দিকে ধাবিত হও, আর বেচাকেনা ছেড়ে দাও। ৩৭:১০২ আয়াতে ইবরাহীম (আঃ)-এর ছেলে সম্পর্কে বলা হয়েছে, সে বাবার সঙ্গে আস-সা'য়ি পর্যন্ত পৌঁছল, অনুবাদে যার অর্থ বাবার সঙ্গে খাটাখাটুনি করার বয়স। এসব আয়াতে শব্দটির মধ্যে গতিও আছে, দিকও আছে। সা'য়ি এমন চেষ্টা, যা কোথাও না কোথাও যাচ্ছে।"
          },
          {
            "en": "The broadest use stands in 53:39 to 53:41, which have their own page: that there is nothing for a person except what he strove for, that his striving will be seen, and that he will then be recompensed with the fullest recompense. Ma sa'a and sa'yahu there come from the same root as sa'yiha here. Those verses state the rule in general terms. 88:9 shows one face at its end, already looking at what its striving has become, and content with what it sees.",
            "bn": "সবচেয়ে ব্যাপক ব্যবহার ৫৩:৩৯ থেকে ৫৩:৪১ আয়াতে, যার আলোচনা আলাদা পাতায় আছে। সেখানে বলা হয়েছে, মানুষ যা পাওয়ার জন্য চেষ্টা করে তা ছাড়া তার আর কিছু নেই। তার চেষ্টা শীঘ্রই দেখানো হবে। তারপর তাকে দেওয়া হবে পূর্ণ প্রতিফল। সেখানকার মা সা'আ আর সা'য়াহু আর এখানকার সা'য়িহা একই ধাতুর শব্দ। ওই আয়াতগুলো নিয়মটা বলে সাধারণভাবে। আর ৮৮:৯ আয়াত দেখায় শেষ প্রান্তে দাঁড়ানো একটি মুখ, যে নিজের চেষ্টার পরিণতির দিকে তাকিয়ে আছে, আর যা দেখছে তাতে সে সন্তুষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "Striving Seen, Written, Thanked",
          "bn": "দেখা, লেখা, কদর পাওয়া চেষ্টা"
        },
        "p": [
          {
            "en": "Other verses say what becomes of striving that is accepted. In 17:19, whoever desires the Hereafter and strives for it with the striving due to it, while a believer, kana sa'yuhum mashkura: their striving is appreciated. The verse sets three things in a row: the aim, the effort fitted to that aim, and faith. The same two words return in 76:22, this time spoken to the people of the Garden: this is a reward for you, and your striving has been appreciated.",
            "bn": "গৃহীত চেষ্টার পরিণতি কী, অন্য কিছু আয়াত তা বলে দেয়। ১৭:১৯ আয়াতে আছে: যে আখিরাত চায়, তার জন্য যতটা চেষ্টা দরকার ততটা করে, আর সে মু'মিনও, কানা সা'য়ুহুম মাশকূরা, তাদের চেষ্টার কদর করা হবে। আয়াতটি তিনটি জিনিস পরপর সাজায়: লক্ষ্য, লক্ষ্যের উপযোগী চেষ্টা, আর ঈমান। এই দুটি শব্দই আবার ফিরে আসে ৭৬:২২ আয়াতে, এবার জান্নাতবাসীদের উদ্দেশে: এটাই তোমাদের প্রতিদান, আর তোমাদের চেষ্টার কদর করা হয়েছে।"
          },
          {
            "en": "21:94 adds that nothing of such striving is denied: whoever does righteous deeds while a believer, fa-la kufrana li-sa'yihi, there will be no denial of his striving, and We are recording it for him. Li-sa'yihi, with the same preposition and the same noun, stands very close in form to li-sa'yiha in 88:9. One verse says the striving is written down and will not be denied. The other shows the face that did the striving, content with it when it is met again.",
            "bn": "২১:৯৪ আয়াত যোগ করে, এমন চেষ্টার কিছুই অস্বীকার করা হয় না। যে মু'মিন অবস্থায় নেক আমল করে, ফালা কুফরানা লিসা'য়িহি, তার চেষ্টা অস্বীকৃত হবে না, আর আমি তা তার জন্য লিখে রাখছি। লিসা'য়িহি শব্দে একই অব্যয়, একই বিশেষ্য, গড়নে ৮৮:৯ আয়াতের লিসা'ইহার খুব কাছাকাছি। এক আয়াত বলে, চেষ্টা লেখা থাকে, অস্বীকার করা হবে না। অন্য আয়াত দেখায় সেই মুখ, যে চেষ্টাটা করেছিল, আর আবার দেখা হওয়ার পর তাতে সে সন্তুষ্ট।"
          },
          {
            "en": "In 35:34 and 35:35 the people of the Garden speak for themselves: praise be to Allah, who has removed sorrow from us; our Lord is Forgiving and Appreciative, shakur, who has settled us in the home of lasting stay min fadlihi, out of His bounty. Read side by side, these verses name both the striving and the Giver. This is a reading of the Qur'an's own verses together, not a claim taken from the commentaries; none of the texts consulted for 88:9 draws these links.",
            "bn": "৩৫:৩৪ ও ৩৫:৩৫ আয়াতে জান্নাতবাসীরা নিজেরাই কথা বলে: সব প্রশংসা আল্লাহর, যিনি আমাদের দুঃখ দূর করেছেন। আমাদের রব পরম ক্ষমাশীল, শাকূর, কদরদান। তিনিই মিন ফাদলিহি, নিজের অনুগ্রহে আমাদের স্থায়ী আবাসে থাকতে দিয়েছেন। পাশাপাশি পড়লে এ আয়াতগুলো চেষ্টার কথাও বলে, দাতার কথাও বলে। এটা কুরআনের নিজের আয়াতগুলো একসঙ্গে পড়ার ফল, কোনো তাফসীর থেকে নেওয়া দাবি নয়। ৮৮:৯ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটি এ সংযোগগুলো টানেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "When Striving Loses Its Way",
          "bn": "যখন চেষ্টা পথ হারায়"
        },
        "p": [
          {
            "en": "The Qur'an does not call every effort good. In 18:103 and 18:104 the greatest losers in their deeds are those whose striving went astray in the life of this world, dalla sa'yuhum, while they reckoned they were doing well. In 2:205 the same verb describes a man who, when he turns away, strives through the land to spread corruption and destroy crops and livestock. And 92:4 says it in three words: inna sa'yakum la-shatta, your strivings are diverse. Effort, on its own, settles nothing.",
            "bn": "কুরআন সব চেষ্টাকেই ভালো বলে না। ১৮:১০৩ ও ১৮:১০৪ আয়াতে আমলের দিক থেকে সবচেয়ে ক্ষতিগ্রস্ত তারা, দুনিয়ার জীবনে যাদের চেষ্টা পথ হারিয়েছে, দাল্লা সা'য়ুহুম, অথচ তারা ভাবছে, ভালো কাজই করছে। ২:২০৫ আয়াতে একই ক্রিয়া এসেছে এমন লোকের বেলায়, যে মুখ ফিরিয়ে নিয়ে দেশে ফাসাদ ছড়াতে আর ফসল ও পশু ধ্বংস করতে ছুটে বেড়ায়। আর ৯২:৪ আয়াত কথাটা বলে তিনটি শব্দে: ইন্না সা'য়াকুম লাশাত্তা, তোমাদের চেষ্টা নানামুখী। শুধু খাটুনি দিয়ে কিছুই মীমাংসা হয় না।"
          },
          {
            "en": "Inside this surah the other faces are described in 88:3 as 'amilah nasibah, working and worn out. The Qur'an's own usage sharpens the word nasibah. Its root, n-s-b, names the fatigue Musa (AS) felt on his journey in 18:62, laqad laqina min safarina hadha nasaba. And the same root is what the Garden is free of: in 15:48 no nasab touches its people, and in 35:35 they say, no nasab touches us in it. The faces of 88:3 are worn out by the very thing the Garden never holds.",
            "bn": "এ সূরার ভেতরেই ৮৮:৩ আয়াতে অন্য মুখগুলোকে বলা হয়েছে আমিলাহ নাসিবাহ, খেটে খেটে ক্লান্ত-শ্রান্ত। কুরআনের নিজের ব্যবহারে নাসিবাহ শব্দটা আরও স্পষ্ট হয়। এর ধাতু ন-স-ব। ১৮:৬২ আয়াতে মূসা (আঃ) সফরের যে ক্লান্তির কথা বলেন, লাকাদ লাকীনা মিন সাফারিনা হাযা নাসাবা, সেটাও এই ধাতুরই শব্দ। আবার জান্নাত যা থেকে মুক্ত, তা-ও এই ধাতু। ১৫:৪৮ আয়াতে জান্নাতবাসীদের কোনো নাসাব স্পর্শ করে না, আর ৩৫:৩৫ আয়াতে তারা নিজেরাই বলে, সেখানে কোনো নাসাব আমাদের ছোঁয় না। ৮৮:৩ আয়াতের মুখগুলো ক্লান্ত ঠিক সেই জিনিসে, জান্নাতে যার কোনো অস্তিত্ব নেই।"
          },
          {
            "en": "Both scenes in the surah describe outcomes on the Day it calls al-ghashiyah. They name states, not persons or groups a reader could point to, and they license no judgement on any living person or community, in either direction. Nobody reading 88:3 is entitled to fit a neighbour's face to it. The surah addresses its reader while there is still time to change where the effort goes, and the question it leaves is about the reader's own striving, not anyone else's.",
            "bn": "সূরার দুটি দৃশ্যই সেই দিনের দুই পরিণতির বর্ণনা, সূরাটি যাকে বলে আল-গাশিয়াহ। দৃশ্য দুটি অবস্থার কথা বলে। এমন কোনো মানুষ বা দলের নাম বলে না, যার দিকে পাঠক আঙুল তুলতে পারে। কোনো জীবিত মানুষ বা সম্প্রদায় সম্পর্কে, ভালো বা মন্দ, কোনো রায় দেওয়ার অনুমতি এ আয়াতগুলো দেয় না। ৮৮:৩ আয়াত পড়ে প্রতিবেশীর মুখ তাতে বসিয়ে দেওয়ার অধিকার কারও নেই। চেষ্টার দিক বদলানোর সময় যখন এখনো হাতে আছে, সূরাটি তখনই পাঠকের সঙ্গে কথা বলছে। আর যে প্রশ্ন রেখে যায়, তা নিজের চেষ্টা নিয়ে, অন্য কারও নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Deed or Its Reward",
          "bn": "আমল, নাকি আমলের প্রতিদান"
        },
        "p": [
          {
            "en": "One question about this verse divides the commentators. At-Tabari gives as his own reading: content with the work they did in the world in obedience to their Lord. A second reading he introduces with \"it was said\": content with the reward of their striving in the Hereafter. Al-Qurtubi and al-Baghawi join the two, the striving in the world and the contentment in the Hereafter when the Garden was given for their work. The abridged Ibn Kathir says the bliss comes only due to their striving, and quotes Sufyan: they are pleased with their deeds. These positions stand side by side here, and the page chooses none.",
            "bn": "এ আয়াত নিয়ে একটি প্রশ্নে তাফসীরকারদের মত ভিন্ন। তাবারী নিজের মত হিসেবে বলেন: দুনিয়ায় রবের আনুগত্যে যে আমল তারা করেছে, তাতে তারা সন্তুষ্ট। দ্বিতীয় একটি মত তিনি আনেন 'বলা হয়' কথাটি দিয়ে: আখিরাতে নিজেদের চেষ্টার প্রতিদানে তারা সন্তুষ্ট। কুরতুবী আর বাগাভী দুটিকে জোড়া দেন: চেষ্টা দুনিয়ায়, আর সন্তুষ্টি আখিরাতে, যখন আমলের বিনিময়ে জান্নাত দেওয়া হলো। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বলে, এই সুখ আসে কেবল তাদের চেষ্টার কারণে, আর সেখানে সুফিয়ানের কথা উদ্ধৃত আছে: তারা নিজেদের আমলে খুশি। মতগুলো এখানে পাশাপাশি রইল, এ পাতা কোনোটিকে বেছে নিচ্ছে না।"
          },
          {
            "en": "None of the commentaries fetched for 88:9 attaches a hadith to the verse, so this page quotes none. Ibn Kathir's notes on the passage do carry a report from Abu Hurayrah (RA), through Ibn Abi Hatim, on the rivers of the Garden, but it concerns the springs of 88:12, it is not graded there, and it is left to that page. Ma'arif al-Qur'an's grouped entry that takes in this verse speaks only of 88:7. Nothing here rests on any narration.",
            "bn": "৮৮:৯ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদিস যুক্ত করেনি, তাই এ পাতাও কোনো হাদিস উদ্ধৃত করছে না। এই অংশের আলোচনায় ইবন কাসীর ইবন আবী হাতিমের সূত্রে আবু হুরায়রা (রাঃ)-এর একটি বর্ণনা আনেন, জান্নাতের নদী নিয়ে। কিন্তু সেটা ৮৮:১২ আয়াতের ঝর্ণার প্রসঙ্গে, সেখানে তার কোনো মান উল্লেখ নেই, আর সেটা ওই পাতার জন্যই রাখা হলো। মাআরিফুল কুরআনের যে সম্মিলিত আলোচনায় এ আয়াতও পড়ে, তা কথা বলে কেবল ৮৮:৭ আয়াত নিয়ে। এখানকার কোনো কথাই কোনো বর্ণনার উপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Pleased, and Pleasing Too",
          "bn": "সন্তুষ্ট, সন্তোষভাজনও"
        },
        "p": [
          {
            "en": "Radiyah describes the one who is pleased. The same word, in the same form, comes in the next surah: in 89:27 and 89:28 the soul at rest is told, return to your Lord radiyatan mardiyyah, well-pleased and pleasing. There the soul is given both sides of the pleasure, its own and the pleasure taken in it. Those verses have their own page. Set beside them, 88:9 names only the first side: the face's contentment with what it did.",
            "bn": "রাদিয়াহ শব্দটি তার বর্ণনা, যে নিজে সন্তুষ্ট। একই শব্দ, একই গড়নে, আসে পরের সূরায়। ৮৯:২৭ ও ৮৯:২৮ আয়াতে প্রশান্ত আত্মাকে বলা হয়: তোমার রবের দিকে ফিরে এসো রাদিয়াতান মারদিয়্যাহ, সন্তুষ্ট হয়ে এবং সন্তোষভাজন হয়ে। সেখানে আত্মা পায় সন্তুষ্টির দুই দিকই: নিজের সন্তুষ্টি, আর তার প্রতি সন্তুষ্টি। ওই আয়াতগুলোর আলোচনা আলাদা পাতায়। তবে পাশে রাখলে দেখা যায়, ৮৮:৯ আয়াত বলে কেবল প্রথম দিকটির কথা: যা করেছে তা নিয়ে মুখটির নিজের সন্তুষ্টি।"
          },
          {
            "en": "Several verses state the two sides together: radiya Allahu 'anhum wa radu 'anh, Allah pleased with them and they pleased with Him. The phrase stands in 5:119, of the truthful on the Day their truthfulness benefits them; in 9:100, of the first forerunners and those who followed them in good conduct; in 58:22, of those in whose hearts He has inscribed faith; and in 98:8, which closes: that is for whoever has feared his Lord. In the word order of each of them, Allah's pleasure is named first.",
            "bn": "কিছু আয়াত দুই দিক একসঙ্গে বলে: রাদিয়াল্লাহু আনহুম ওয়া রাদূ আনহু, আল্লাহ তাদের প্রতি সন্তুষ্ট, আর তারাও তাঁর প্রতি সন্তুষ্ট। ৫:১১৯ আয়াতে কথাটি এসেছে সত্যবাদীদের বেলায়, যেদিন তাদের সত্যবাদিতা তাদের কাজে আসবে। ৯:১০০ আয়াতে প্রথম সারির অগ্রগামীদের আর সৎকাজে তাদের অনুসারীদের বেলায়। ৫৮:২২ আয়াতে তাদের বেলায়, যাদের অন্তরে আল্লাহ ঈমান লিখে দিয়েছেন। আর ৯৮:৮ আয়াতে, যার শেষ কথা: এ সবই তার জন্য, যে নিজের রবকে ভয় করে। প্রতিটি আয়াতের শব্দক্রমে আল্লাহর সন্তুষ্টির কথা আসে আগে।"
          },
          {
            "en": "A life is also called radiyah. 69:21 and 101:7 both say fa-huwa fi 'ishatin radiyah, which the translation renders as a pleasant life. In 101:6 it belongs to one whose scales are heavy. In 69:19 and 69:20 it belongs to one given his record in his right hand, who says: here, read my record; I was certain I would meet my account. That is a picture of a person glad to have his record read, and it stands close to what 88:9 says of these faces.",
            "bn": "একটি জীবনকেও বলা হয়েছে রাদিয়াহ। ৬৯:২১ আর ১০১:৭ দুই আয়াতেই আছে ফাহুয়া ফী ঈশাতির রাদিয়াহ, অনুবাদে যার অর্থ সুখের জীবন। ১০১:৬ আয়াতে এ জীবন তার, যার পাল্লা ভারী হবে। আর ৬৯:১৯ ও ৬৯:২০ আয়াতে তার, যার আমলনামা দেওয়া হবে ডান হাতে। সে বলবে: এই যে, আমার আমলনামা পড়ে দেখো। আমি জানতাম, আমাকে আমার হিসাবের মুখোমুখি হতে হবে। নিজের আমলনামা অন্যকে পড়াতে পেরে খুশি এক মানুষের ছবি এটি। ৮৮:৯ আয়াত এই মুখগুলো সম্পর্কে যা বলে, তার খুব কাছের ছবি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Day Striving Is Remembered",
          "bn": "যেদিন চেষ্টার কথা মনে পড়বে"
        },
        "p": [
          {
            "en": "79:35 names the Day when a person will remember ma sa'a, what he strove for. In 88:9 that remembering has already happened, and what it found was contentment. Between the two verses lies the reader's own life: a long run of efforts, most of them small, some unfinished, many forgotten by everyone except Allah. None of them is too small to count, since 53:40 says that his striving will be seen. The verse invites a plain question: what will that looking back find?",
            "bn": "৭৯:৩৫ আয়াতে সেই দিনের কথা আছে, যেদিন মানুষ মনে করবে মা সা'আ, যা কিছুর জন্য সে চেষ্টা করেছিল। ৮৮:৯ আয়াতে সেই মনে পড়াটা ঘটে গেছে, আর তাতে মিলেছে সন্তুষ্টি। এই দুই আয়াতের মাঝখানে পাঠকের নিজের জীবন: চেষ্টার লম্বা এক সারি। বেশির ভাগই ছোট, কিছু অসমাপ্ত, অনেকগুলো আল্লাহ ছাড়া আর সবাই ভুলে গেছে। কোনোটাই এত ছোট নয় যে হিসাবে আসবে না, কারণ ৫৩:৪০ আয়াত বলে, তার চেষ্টা দেখানো হবে। আয়াতটি তাই সোজা একটা প্রশ্ন সামনে রাখে: পেছন ফিরে তাকালে সেদিন কী পাওয়া যাবে?"
          },
          {
            "en": "Much effort in this world ends in tiredness without contentment: long hours spent on something that did not last, an argument won and a relative lost, work done mainly to be seen. 88:9 describes the other kind, effort that, looked at again later, leaves the person who made it at peace. The verse does not list which acts produce that peace, and this page will not invent a list. It only keeps the order the verse keeps, the striving first and the contentment after it.",
            "bn": "দুনিয়ার অনেক চেষ্টা শেষ হয় ক্লান্তিতে, সন্তুষ্টিতে নয়। এমন কিছুর পেছনে লম্বা সময়, যা টেকেনি। তর্কে জিতে আত্মীয়কে হারানো। মূলত লোক দেখানোর জন্য করা কাজ। ৮৮:৯ আয়াত বলে অন্য ধরনের চেষ্টার কথা, পরে আবার তাকালে যা মানুষকে শান্তি দেয়। কোন কোন কাজে সেই শান্তি আসে, আয়াত তার তালিকা দেয় না, আর এ পাতাও কোনো তালিকা বানাবে না। আয়াত যে ক্রম রেখেছে, এ পাতা কেবল তা-ই ধরে রাখে: আগে চেষ্টা, পরে সন্তুষ্টি।"
          }
        ]
      },
      {
        "h": {
          "en": "Effort Worth Meeting Again",
          "bn": "আবার দেখা হওয়ার মতো চেষ্টা"
        },
        "p": [
          {
            "en": "Three practices follow from the verse. At the end of a day, name one effort from it and put to it the question this verse answers for these faces: could I be content with this when I meet it again? Choose one regular effort, at work, at study or at home, and aim it where 17:19 points, at the Hereafter, with the effort due to it and with faith. And when a good effort goes unnoticed, remember 21:94: it is being written down.",
            "bn": "আয়াতটি থেকে তিনটি অনুশীলন আসে। দিনের শেষে সেদিনের একটি চেষ্টার নাম বলুন, আর তাকে সেই প্রশ্নটা করুন, যার উত্তর এ আয়াত এই মুখগুলোর জন্য দিয়েছে: আবার দেখা হলে আমি কি এতে সন্তুষ্ট থাকব? কাজে, পড়াশোনায় বা ঘরে, নিয়মিত একটি চেষ্টা বেছে নিন, আর ১৭:১৯ আয়াত যেদিকে দেখায় সেদিকে তার লক্ষ্য ঠিক করুন: আখিরাত, তার উপযোগী চেষ্টা, আর ঈমান। আর কোনো ভালো চেষ্টা কারও চোখে না পড়লে ২১:৯৪ আয়াতের কথা মনে রাখুন: তা লিখে রাখা হচ্ছে।"
          },
          {
            "en": "The verse is two words, and every reader still lives inside the first of them. Striving is what a person holds now; contentment is what the verse shows at the end. In 35:35 the people of the Garden say they were settled there out of Allah's bounty, and in 17:19 He calls their striving appreciated. A reader can fill today's striving with what he or she would be glad to see again, and leave the rest of the verse, and its measure, to Allah.",
            "bn": "আয়াতটি দুই শব্দের, আর প্রত্যেক পাঠক এখনো তার প্রথম শব্দটির ভেতরেই বাস করছেন। চেষ্টা এখন মানুষের হাতে, আর সন্তুষ্টি আয়াত দেখায় একেবারে শেষে। ৩৫:৩৫ আয়াতে জান্নাতবাসীরা বলে, আল্লাহর অনুগ্রহেই তারা সেখানে ঠাঁই পেয়েছে। আর ১৭:১৯ আয়াতে আল্লাহ তাদের চেষ্টাকে বলেন কদর পাওয়া চেষ্টা। আজকের চেষ্টাকে পাঠক এমন জিনিসে ভরে তুলতে পারেন, যা আবার দেখলে খুশি হবেন। আয়াতের বাকিটা, আর তার পরিমাপ, থাকুক আল্লাহর হাতে।"
          }
        ]
      }
    ]
  },
  "88:12": {
    "sections": [
      {
        "h": {
          "en": "Three Words in the Garden",
          "bn": "জান্নাতের ভেতরে তিনটি শব্দ"
        },
        "p": [
          {
            "en": "Fiha 'aynun jariyah: in it is a flowing spring. The verse has three Arabic words, and its first word, fiha, in it, also stands inside the verse before it (88:11) and opens the verse after it (88:13). At-Tabari says what the pronoun points back to: in the lofty Garden there is a flowing spring. That Garden is the Garden named in 88:10, fi jannatin 'aliyah, a Garden set high, and the people in it are the faces of 88:8 and 88:9, glad on that Day and content with their striving.",
            "bn": "ফীহা আইনুন জারিয়াহ: সেখানে আছে বয়ে চলা ঝর্ণা। আরবিতে আয়াতটি মাত্র তিনটি শব্দের। প্রথম শব্দ ফীহা, মানে সেখানে। এই শব্দটি আগের আয়াতের (৮৮:১১) ভেতরেও আছে, পরের আয়াতও (৮৮:১৩) শুরু হয়েছে এ দিয়েই। 'সেখানে' বলতে কোথায়, তাবারী তা খুলে বলেন: উঁচু জান্নাতে আছে এক বয়ে চলা ঝর্ণা। এ সেই জান্নাত, ৮৮:১০ আয়াতে যার নাম এসেছে ফী জান্নাতিন আলিয়াহ, উঁচু জান্নাত। আর সেখানে যারা থাকবে, তারা ৮৮:৮ ও ৮৮:৯ আয়াতের সেই মুখগুলো, যারা সেদিন আনন্দে উজ্জ্বল, নিজেদের চেষ্টা-সাধনায় সন্তুষ্ট।"
          },
          {
            "en": "The Muyassar explains 88:9 to 88:16 as one passage, and its wording makes the sequence plain. The faces of the believers on the Day of Resurrection are in blessing; content in the Hereafter with their striving in the world through acts of obedience; in a Garden high in place and in rank, where not a single idle word is heard; and in it a spring whose waters gush. The list goes on in the verses that follow, and those belong to their own pages. This one stops at the water.",
            "bn": "মুয়াসসার ৮৮:৯ থেকে ৮৮:১৬ পর্যন্ত আয়াতগুলোকে এক টানে ব্যাখ্যা করে, আর তার ভাষায় ধারাটা পরিষ্কার হয়ে যায়। কিয়ামতের দিন মুমিনদের মুখ থাকবে নিয়ামতে ভরা। দুনিয়ায় আনুগত্যের কাজে যে চেষ্টা করেছে, আখিরাতে তা নিয়ে তারা সন্তুষ্ট। তারা থাকবে এমন জান্নাতে, যার অবস্থান উঁচু, মর্যাদাও উঁচু। সেখানে একটিও অনর্থক কথা কানে আসবে না। আর সেখানে আছে এক ঝর্ণা, যার পানি উছলে পড়ছে। তালিকা চলতে থাকে পরের আয়াতগুলোতে, সেগুলোর আলোচনা তাদের নিজেদের পাতায়। এ আয়াত থামে পানির কাছে এসে।"
          },
          {
            "en": "The shape of the verse is plain in the Arabic. Fiha comes first, then an indefinite noun, then an adjective that agrees with it: 'aynun jariyah. The verse after it, 88:13, has the same three-word shape, which is why the two are heard as items of a single list. This page keeps to the first item. The ear hears where before it hears what, and the commentators, as the next sections show, spend almost all of their few words on the what.",
            "bn": "আরবিতে আয়াতের গড়ন সহজেই চোখে পড়ে। প্রথমে ফীহা, তারপর একটি অনির্দিষ্ট বিশেষ্য, তারপর তার সঙ্গে মিল রেখে একটি বিশেষণ: আইনুন জারিয়াহ। পরের আয়াত ৮৮:১৩-এর গড়নও হুবহু একই, তিনটি শব্দের। তাই দুটিকে একই তালিকার অংশ বলে শোনায়। এ লেখা প্রথমটিতেই থাকবে। কান আগে শোনে কোথায়, তারপর শোনে কী। আর পরের অংশগুলোতে দেখা যাবে, তাফসীরকারেরা তাঁদের অল্প কথার প্রায় সবটুকুই খরচ করেছেন ওই 'কী'-এর পেছনে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Spring Standing for Many",
          "bn": "এক ঝর্ণায় বহু ঝর্ণা"
        },
        "p": [
          {
            "en": "'Ayn is a single noun in the singular: a spring. Ibn Kathir stops on its form. The word is indefinite in an affirmative statement, he says, and what is meant by it is not one spring alone; it is a genus. Its meaning, in his words, is that in it are flowing springs, 'uyun jariyat. The abridged English of his commentary carries the same point: the verse does not mean there is only one spring, and the word refers to springs collectively.",
            "bn": "আইন শব্দটি একবচন, মানে একটি ঝর্ণা। ইবন কাসীর শব্দের গড়নটা লক্ষ করেন। তিনি বলেন, ইতিবাচক বাক্যে শব্দটি এসেছে অনির্দিষ্ট রূপে, আর এর দ্বারা একটিমাত্র ঝর্ণা বোঝানো উদ্দেশ্য নয়। এটি জাতিবাচক। তাঁর ভাষায় অর্থ দাঁড়ায়: সেখানে আছে বহু বয়ে চলা ঝর্ণা, উয়ূন জারিয়াত। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণেও একই কথা: আয়াতের উদ্দেশ্য এ নয় যে ঝর্ণা মাত্র একটি, শব্দটি সব ঝর্ণাকে একসঙ্গে বোঝায়।"
          },
          {
            "en": "Al-Qurtubi reaches the same reading by another path. He notes that it has already been stated, in Surat al-Insan, that the Garden has springs, and so 'ayn here carries the sense of 'uyun, springs; he closes the remark with and Allah knows best. As-Sa'di uses the grammarian's term: this is an ism jins, a noun that names a kind, so the verse speaks of the flowing springs. Three commentators, three routes, and one result: the singular names the kind.",
            "bn": "কুরতুবী একই অর্থে পৌঁছান ভিন্ন পথে। তিনি মনে করিয়ে দেন, সূরা আল-ইনসানে আগেই এসেছে যে জান্নাতে বহু ঝর্ণা আছে। তাই এখানে আইন মানে উয়ূন, অর্থাৎ ঝর্ণাসমূহ। কথাটা তিনি শেষ করেন 'আল্লাহই ভালো জানেন' বলে। সা'দী ব্যবহার করেন ব্যাকরণের পরিভাষা: এটি ইসমে জিনস, এমন বিশেষ্য যা একটা জাতের নাম। কাজেই আয়াতটি বলছে বয়ে চলা ঝর্ণাগুলোর কথা। তিনজন তাফসীরকার, তিন রকম পথ, ফল একই: একবচন শব্দটি এখানে গোটা জাতের নাম।"
          },
          {
            "en": "At-Tabari and the Muyassar keep the singular as the verse has it, a flowing spring, without stopping on its number; neither argues for one spring against many. No commentary consulted for this verse names a particular spring of Paradise, or ties this word to any spring named elsewhere in the Qur'an. That silence is worth keeping. The page reports the reading the commentators give and does not add a name that none of them added.",
            "bn": "তাবারী ও মুয়াসসার আয়াতের মতো করেই একবচন রেখে দেন, বলেন এক বয়ে চলা ঝর্ণা। সংখ্যা নিয়ে তাঁরা থামেন না। একটি না বহু, এ নিয়ে কোনো পক্ষও নেন না। এ আয়াতের জন্য যত তাফসীর দেখা হয়েছে, তার কোনোটিই জান্নাতের নির্দিষ্ট কোনো ঝর্ণার নাম বলে না। কুরআনের অন্য কোথাও নাম পাওয়া কোনো ঝর্ণার সঙ্গেও এ শব্দকে জুড়ে দেয় না। এই নীরবতা রক্ষা করার মতো। তাফসীরকারেরা যা বলেছেন, এ লেখা শুধু সেটুকুই জানায়। যে নাম তাঁদের কেউ যোগ করেননি, সে নাম এখানেও যোগ হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Running Without a Channel",
          "bn": "নালা ছাড়াই বয়ে চলা"
        },
        "p": [
          {
            "en": "Jariyah means running or flowing, and each commentator says how. Ibn Kathir glosses it with one word, sarihah, which the abridged English renders as flowing freely. At-Tabari adds where it runs: fi ghayri ukhdud, in no furrow, without a trench cut for it. An ukhdud is a channel dug into the ground, and his phrase says that this spring runs without one. The Muyassar describes its waters with the verb tatadaffaq, pouring and gushing forth.",
            "bn": "জারিয়াহ মানে বয়ে চলা, প্রবাহিত। কীভাবে বয়ে চলে, তা প্রত্যেক তাফসীরকার নিজের মতো বলেন। ইবন কাসীর একটিমাত্র শব্দে অর্থ দেন: সারিহাহ। সংক্ষিপ্ত ইংরেজি সংস্করণ এর অনুবাদ করেছে অবাধে বয়ে চলা। তাবারী যোগ করেন, কোথায় বয়: ফী গাইরি উখদূদ, কোনো খাদ ছাড়া। উখদূদ হলো মাটিতে খুঁড়ে বানানো নালা। তাবারীর কথার অর্থ, এ ঝর্ণা বয়ে চলে কোনো নালা ছাড়াই। মুয়াসসার এর পানির বর্ণনায় ব্যবহার করে তাতাদাফফাক ক্রিয়া, যার মানে উছলে উছলে বেরিয়ে আসা।"
          },
          {
            "en": "Al-Qurtubi gathers several of these strands into one sentence. The spring flows, he says, with water pouring forth, and with kinds of delicious drinks, on the face of the ground, without a furrow. He shares the words ghayr ukhdud, without a furrow, with at-Tabari, so two of the commentators agree that the flow is on the surface and needs no dug course. Among the texts consulted, al-Qurtubi alone adds that what flows includes drinks of many kinds and not water only.",
            "bn": "কুরতুবী এসব সুতো একটি বাক্যে গেঁথে ফেলেন। তিনি বলেন, ঝর্ণা বয়ে চলে উছলে পড়া পানি নিয়ে, সঙ্গে নানা রকম সুস্বাদু পানীয় নিয়ে, মাটির উপর দিয়ে, কোনো খাদ ছাড়া। গাইরি উখদূদ, খাদ ছাড়া, এ কথাটি তাঁর আর তাবারীর দুজনেরই। অর্থাৎ দুজন তাফসীরকার একমত যে প্রবাহটা মাটির উপরে, খুঁড়ে বানানো পথের দরকার তার নেই। যত লেখা দেখা হয়েছে, তার মধ্যে কেবল কুরতুবীই যোগ করেন যে বয়ে চলে শুধু পানি নয়, নানা জাতের পানীয়ও।"
          },
          {
            "en": "These are not rival readings. One names the freedom of the flow, one the absence of a channel, one the gushing, one the variety of what flows. Read side by side, they make jariyah fuller without making it say more than the commentators say. Where one of them adds a detail the others do not give, the detail is his, and it is reported here as his: attributed by name, and not chosen over the rest.",
            "bn": "এগুলো পরস্পরবিরোধী ব্যাখ্যা নয়। একজন বলেন প্রবাহের মুক্তির কথা, একজন নালা না থাকার কথা, একজন উছলে ওঠার কথা, আরেকজন যা বয়ে চলে তার বৈচিত্র্যের কথা। পাশাপাশি পড়লে জারিয়াহ শব্দটা ভরাট হয়ে ওঠে, অথচ তাফসীরকারেরা যা বলেছেন তার বাইরে যায় না। কেউ যদি এমন কিছু যোগ করেন যা অন্যরা বলেননি, সে কথা তাঁরই। এখানে তা তাঁর নামেই জানানো হয়েছে, অন্যদের কথার উপরে তাকে বেছে নেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Springs Opened at Will",
          "bn": "ইচ্ছেমতো খুলে দেওয়া ঝর্ণা"
        },
        "p": [
          {
            "en": "As-Sa'di's short note turns from the water to the people. In it, he says, are the flowing springs which they cause to burst forth and which they direct however they wish and wherever they want. Yufajjirunaha: they make them gush. Yusarrifunaha: they turn them this way and that. The phrase gives the people of the Garden a part in the flowing, as those who open the springs and send them where they choose. It is his gloss; none of the other commentators consulted for this verse states it.",
            "bn": "সা'দীর ছোট্ট টীকা পানি থেকে চোখ ফেরায় মানুষের দিকে। তিনি বলেন, সেখানে আছে বয়ে চলা ঝর্ণাগুলো, যেগুলো তারা নিজেরাই ফুটিয়ে তোলে, আর যেমন খুশি, যেদিকে খুশি ঘুরিয়ে নেয়। ইউফাজ্জিরূনাহা: তারা সেগুলো উৎসারিত করে। ইউসাররিফূনাহা: তারা সেগুলো এদিক-ওদিক ঘুরিয়ে দেয়। এ কথায় জান্নাতবাসীরা প্রবাহের অংশীদার। তারাই ঝর্ণা খুলে দেয়, তারাই ঠিক করে পানি কোন দিকে যাবে। এ ব্যাখ্যা সা'দীর নিজের। এ আয়াতের জন্য দেখা অন্য কোনো তাফসীরে কথাটা নেই।"
          },
          {
            "en": "Set beside at-Tabari's in no furrow, the note makes a quiet pair. In this world a spring has to be found, a channel has to be cut, and water goes only where the ground lets it go. The commentators describe the spring of this verse in other terms: on the surface, free of a trench and, in as-Sa'di's words, directed at will. The page goes no further than their words. What that flowing is like belongs to the unseen, and the verse gives it three words.",
            "bn": "তাবারীর 'কোনো খাদ ছাড়া' কথাটির পাশে রাখলে সা'দীর টীকাটি তার সঙ্গে নিঃশব্দে জোড়া বাঁধে। এই দুনিয়ায় ঝর্ণা আগে খুঁজে পেতে হয়, তারপর নালা কাটতে হয়। মাটি যেদিকে যেতে দেয়, পানি কেবল সেদিকেই যায়। এ আয়াতের ঝর্ণাকে তাফসীরকারেরা বর্ণনা করেন অন্যভাবে: মাটির উপর দিয়ে বয়, খাদের দরকার নেই, আর সা'দীর ভাষায় ইচ্ছেমতো ঘোরানো যায়। তাঁদের কথার বাইরে এ লেখা যাবে না। সেই প্রবাহ দেখতে কেমন, তা গায়েবের বিষয়। আয়াত তার জন্য দিয়েছে তিনটি শব্দ।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Springs, One Surah",
          "bn": "এক সূরায় দুই ঝর্ণা"
        },
        "p": [
          {
            "en": "The noun 'ayn has already appeared once in this surah. In 88:5 the faces of the other group are given drink min 'aynin aniyah, which the translation used here renders as from a boiling spring. The abridged English of Ibn Kathir opens its comment on 88:8 by saying that after mentioning the situation of the wretched, Allah turns to those who will be happy. The surah uses the same noun for both springs, and the word that follows it, aniyah in one verse and jariyah in the other, tells the two apart.",
            "bn": "আইন শব্দটি এ সূরায় আগেও একবার এসেছে। ৮৮:৫ আয়াতে অন্য দলের মুখগুলোকে পান করানো হবে মিন আইনিন আনিয়াহ থেকে। এখানে ব্যবহৃত বাংলা অনুবাদে এর অর্থ টগবগে ফুটন্ত ঝর্ণা। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৮৮:৮ আয়াতের আলোচনা শুরু করে এ কথা দিয়ে: হতভাগাদের অবস্থা বলার পর আল্লাহ এবার সৌভাগ্যবানদের কথা বলছেন। দুই ঝর্ণার জন্য সূরাটি একই শব্দ ব্যবহার করেছে। পার্থক্য গড়ে দিয়েছে পরের শব্দটি: এক আয়াতে আনিয়াহ, অন্য আয়াতে জারিয়াহ।"
          },
          {
            "en": "Both verses speak only of what they name: two outcomes on the Day the surah calls al-ghashiya. Neither licenses assigning any living person or community to either spring. The people of the Garden are named by their state, faces glad and content with their striving, not by any label a reader could fasten on a neighbour, and the other group is likewise described, not named. The passage speaks to the one reading it, about his or her own striving, and that is where its weight is meant to fall.",
            "bn": "দুই আয়াতেই আছে কেবল বর্ণনা: যে দিনকে সূরাটি আল-গাশিয়াহ বলেছে, সেদিনের দুই পরিণতির ছবি। জীবিত কোনো মানুষ বা সম্প্রদায়কে এ দুই ঝর্ণার কোনো একটির সঙ্গে জুড়ে দেওয়ার অনুমতি কোনো আয়াতই দেয় না। জান্নাতবাসীদের পরিচয় এসেছে তাদের অবস্থা দিয়ে: আনন্দে উজ্জ্বল মুখ, নিজের চেষ্টায় সন্তুষ্ট। এমন কোনো তকমা দিয়ে নয়, যা পাঠক প্রতিবেশীর গায়ে লাগিয়ে দিতে পারেন। অন্য দলেরও শুধু বর্ণনা আছে, নাম নেই। আয়াতগুলো কথা বলে পাঠকের সঙ্গে, তাঁর নিজের চেষ্টা নিয়ে। ভারটা পড়ার কথা সেখানেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Brief Notes, Deliberate Silence",
          "bn": "সংক্ষিপ্ত টীকা, সচেতন নীরবতা"
        },
        "p": [
          {
            "en": "On this verse the commentators are brief. Al-Baghawi restates it and adds nothing, and Ma'arif al-Qur'an, commenting on 88:11 to 88:13 together, speaks wholly of the absence of idle talk. At-Tabari and as-Sa'di give one sentence each, al-Qurtubi a few short ones. The fullest note, Ibn Kathir's, is a few lines on the singular noun and the flowing. Between them they say that the spring is in the lofty Garden, that the one word stands for many springs, and that the water runs without a channel.",
            "bn": "এ আয়াতে তাফসীরকারেরা সংক্ষিপ্ত। বাগাভী শুধু আয়াতটিই আবার বলেন, বাড়তি কিছু যোগ করেন না। মাআরিফুল কুরআন ৮৮:১১ থেকে ৮৮:১৩ একসঙ্গে আলোচনা করে, কিন্তু কথা পুরোটাই অনর্থক কথা না থাকা নিয়ে। তাবারী আর সা'দী দেন একটি করে বাক্য, কুরতুবী কয়েকটি ছোট বাক্য। সবচেয়ে বিস্তারিত টীকা ইবন কাসীরের, সেটিও একবচন শব্দ আর প্রবাহ নিয়ে কয়েক লাইন মাত্র। সবার কথা মিলিয়ে দাঁড়ায়: ঝর্ণাটি সেই সুউচ্চ জান্নাতে, এক শব্দে বোঝানো হয়েছে বহু ঝর্ণা, আর পানি বয়ে চলে কোনো নালা ছাড়াই।"
          },
          {
            "en": "Ibn Kathir closes those lines with one saying attributed to the Prophet ﷺ, which he carries through the chain of Ibn Abi Hatim from Abu Hurayrah. He gives it no grading, and it was not confirmed in a hadith collection for this article, so it is left aside and nothing here rests on it. No commentary consulted here attaches a graded hadith to this verse, and none gives an occasion of revelation for it. That is a correct outcome, not a gap waiting to be filled.",
            "bn": "ইবন কাসীর এই কয়েক লাইন শেষ করেন নবী ﷺ-এর নামে বর্ণিত একটি কথা দিয়ে। কথাটি তিনি এনেছেন ইবন আবী হাতিমের সনদে, আবু হুরায়রা (রাঃ) থেকে। তিনি এর কোনো মান উল্লেখ করেননি, আর এ লেখার জন্য কোনো হাদিসগ্রন্থে তা যাচাইও করা যায়নি। তাই একে পাশে সরিয়ে রাখা হলো, এখানকার কোনো কথা এর উপর দাঁড়িয়ে নেই। দেখা তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে মান উল্লেখ করা কোনো হাদিস জুড়ে দেয়নি, নাজিলের কোনো প্রেক্ষাপটও কেউ বলেননি। এটা কোনো ফাঁক নয় যে ভরাট করতে হবে; এটাই সঠিক ফল।"
          },
          {
            "en": "The restraint matters because the subject is the unseen. A reader may want more: where the water comes from, what it tastes like, where it runs. The commentators, who had studied far more than most readers ever will, chose to say little here, and the page follows them. What is written is what the verse and the texts consulted here say. Anything beyond that would be description from imagination, and a promise of Allah is not the place to supply it.",
            "bn": "এই সংযম জরুরি, কারণ বিষয়টা গায়েবের। পাঠক আরও জানতে চাইতে পারেন: পানি আসে কোথা থেকে, স্বাদ কেমন, বয়ে যায় কোন দিকে। তাফসীরকারেরা আমাদের বেশিরভাগের চেয়ে অনেক বেশি পড়েছেন, তবু এখানে তাঁরা কম বলাই বেছে নিয়েছেন। এ লেখাও তাঁদের পথে চলে। এখানে যা লেখা, তা আয়াত আর দেখা তাফসীরের কথা। এর বাইরে যা কিছু, তা হবে কল্পনার বর্ণনা। আর আল্লাহর প্রতিশ্রুতিতে কল্পনা জুড়ে দেওয়ার জায়গা নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Contentment Tied to Striving",
          "bn": "চেষ্টার সঙ্গে বাঁধা সন্তুষ্টি"
        },
        "p": [
          {
            "en": "The flowing spring is not given on its own. It belongs to people already described in 88:9, li-sa'yiha radiyah, content with their striving. The Muyassar spells out which striving: their striving in the world through acts of obedience, which leaves them content in the Hereafter. The abridged English of Ibn Kathir quotes Sufyan on the same verse: they will be pleased with their deeds. The spring is part of what that contentment finds, and the passage keeps the two in one breath.",
            "bn": "বয়ে চলা ঝর্ণার কথা আলাদা করে আসেনি। এটি তাদের জন্য, যাদের বর্ণনা আগেই এসেছে ৮৮:৯ আয়াতে: লিসা'ইহা রাদিয়াহ, নিজেদের চেষ্টা-সাধনায় সন্তুষ্ট। কোন চেষ্টা, মুয়াসসার তা খুলে বলে: দুনিয়ায় আনুগত্যের কাজে তাদের চেষ্টা, যার কারণে আখিরাতে তারা সন্তুষ্ট। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ একই আয়াতে সুফিয়ানের কথা আনে: তারা নিজেদের আমলে খুশি থাকবে। ঝর্ণা সেই সন্তুষ্টিরই অংশ। আয়াতগুলো দুটি কথাকে একই নিঃশ্বাসে বলে যায়।"
          },
          {
            "en": "That link is where the verse turns towards the reader. Nobody reaches the spring by picturing it. What lies in a person's hands is the striving the passage names: the fast that leaves the mouth dry, the prayer kept when it was hard, the help given when it cost something. The passage does not set out a price for each blessing, and this page does not either. It only keeps the order the verses keep, with the striving first and the contentment after it.",
            "bn": "এই বাঁধনেই আয়াতটি পাঠকের দিকে ফেরে। ঝর্ণার ছবি কল্পনা করে কেউ সেখানে পৌঁছায় না। মানুষের হাতে আছে সেই চেষ্টা, যার কথা আয়াতগুলো বলে: যে রোজায় মুখ শুকিয়ে যায়, কষ্টের সময়েও যে নামাজ ছাড়া হয়নি, নিজের কিছু খুইয়েও যে সাহায্য করা হয়েছে। কোন নিয়ামতের বিনিময়ে কোন আমল, এমন কোনো দামের তালিকা আয়াতগুলো দেয় না, এ লেখাও দেবে না। এ লেখা শুধু আয়াতের ক্রমটা ধরে রাখে: আগে চেষ্টা, তারপর সন্তুষ্টি।"
          }
        ]
      },
      {
        "h": {
          "en": "Carrying Three Words Home",
          "bn": "তিনটি শব্দ সঙ্গে নিয়ে ফেরা"
        },
        "p": [
          {
            "en": "Most readers meet this verse with water close at hand. A tap runs, a bottle sits on the desk, and the glass is filled without a thought. The verse can sharpen the thanks owed for that ordinary water. A glass drunk with alhamdulillah can be one small act of the obedience the passage asks for, and a reminder that the water within reach is a gift from Allah, as is everything the verse promises in three words.",
            "bn": "বেশিরভাগ পাঠক এ আয়াত পড়েন হাতের কাছে পানি রেখে। কল খুললেই পানি পড়ে, টেবিলে বোতল রাখা থাকে, না ভেবেই গ্লাস ভরে নেওয়া হয়। এই সাধারণ পানির জন্য যে শোকর পাওনা, আয়াতটি তা আরও সজাগ করে দিতে পারে। আলহামদুলিল্লাহ বলে এক গ্লাস পানি পান করাও হতে পারে সেই আনুগত্যের একটা ছোট্ট আমল, যার কথা আয়াতগুলো বলে। সেই সঙ্গে মনে পড়ে, হাতের কাছের পানিটুকু আল্লাহর দান, ঠিক যেমন তিনটি শব্দে প্রতিশ্রুত সবকিছুই তাঁর দান।"
          },
          {
            "en": "Three practices follow from the page. Recite 88:8 to 88:12 slowly once, and pause on each fiha. When picturing the Garden, keep to what the verses say and leave the rest to Allah, who knows it. And choose one act of obedience this week that costs some effort, because that is the striving the passage ties to contentment. The spring is promised; the striving is the part placed in the reader's hands, today.",
            "bn": "এ লেখা থেকে তিনটি কাজ বেরিয়ে আসে। একবার ধীরে ধীরে ৮৮:৮ থেকে ৮৮:১২ পর্যন্ত তিলাওয়াত করুন, আর প্রতিটি ফীহা-তে একটু থামুন। জান্নাতের কথা ভাবার সময় আয়াত যতটুকু বলে ততটুকুতে থাকুন, বাকিটা আল্লাহর উপর ছেড়ে দিন, তিনিই জানেন। আর এ সপ্তাহে আনুগত্যের এমন একটা কাজ বেছে নিন, যাতে কিছুটা কষ্ট লাগে। কারণ আয়াতগুলো এই চেষ্টার সঙ্গেই সন্তুষ্টিকে বেঁধেছে। ঝর্ণার প্রতিশ্রুতি দেওয়া হয়ে গেছে। চেষ্টার ভার আজ পাঠকের হাতে।"
          }
        ]
      }
    ]
  },
  "88:13": {
    "sections": [
      {
        "h": {
          "en": "The First of Four Furnishings",
          "bn": "চার আসবাবের প্রথমটি"
        },
        "p": [
          {
            "en": "Fiha sururun marfu'ah: in it are couches raised high. With this verse the description of the Garden turns from what is heard and the spring that flows to what is sat on. Four short verses follow one pattern, 88:13 to 88:16: a plural noun, then a passive participle telling what has been done to it. Couches raised, cups set in place, cushions lined up, carpets spread. This page takes only the first of the four, the couches; the cushions and carpets of 88:15 and 88:16 have their own place.",
            "bn": "ফীহা সুরুরুম মারফূআহ: সেখানে আছে উঁচু করে রাখা খাট। এ আয়াতে এসে জান্নাতের বর্ণনা শোনার কথা আর বয়ে চলা ঝর্ণা ছেড়ে বসার জিনিসের দিকে ফেরে। ৮৮:১৩ থেকে ৮৮:১৬, এই চারটি ছোট আয়াত একই ছাঁচে গড়া। প্রথমে একটি বহুবচন বিশেষ্য, তারপর একটি কর্মবাচ্য বিশেষণ, যা বলে দেয় জিনিসটির সঙ্গে কী করা হয়েছে। খাট উঁচু করা, পানপাত্র সাজিয়ে রাখা, বালিশ সারি করে রাখা, গালিচা বিছিয়ে দেওয়া। এ লেখা চারটির কেবল প্রথমটি নিয়ে, অর্থাৎ খাট। ৮৮:১৫ ও ৮৮:১৬ আয়াতের বালিশ আর গালিচার আলোচনা আলাদা জায়গায়।"
          },
          {
            "en": "Marfu'ah is a passive participle, raised, and the verse does not name who raised the couches or when. The seat is already in place before anyone sits on it. At-Tabari and as-Sa'di both begin with the word itself: surur is the plural of sarir, a couch or raised seat. As-Sa'di calls them majalis, places for sitting. Al-Qurtubi and the Muyassar gloss marfu'ah with a single word, 'aliyah, high. So the plain sense the commentators share is a seat lifted above the ground, and the questions begin after that.",
            "bn": "মারফূআহ কর্মবাচ্য শব্দ, মানে যা উঁচু করা হয়েছে। কে উঁচু করলেন বা কখন, আয়াত তা বলে না। কেউ বসার আগেই আসন প্রস্তুত হয়ে আছে। তাবারী আর সা'দী দুজনেই শুরু করেন শব্দটা দিয়ে: সুরুর হলো সারীরের বহুবচন, অর্থাৎ খাট বা উঁচু আসন। সা'দী এগুলোকে বলেন মাজালিস, মানে বসার জায়গা। কুরতুবী আর মুয়াসসার মারফূআহর ব্যাখ্যা দেন এক শব্দে: আলিয়াহ, উঁচু। তাহলে তাফসীরকারদের সবার মিলিত সাদামাটা অর্থ হলো মাটি থেকে উপরে তোলা আসন। প্রশ্ন শুরু হয় এর পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Raised So the Eye Can Reach",
          "bn": "যতদূর চোখ যায়"
        },
        "p": [
          {
            "en": "Why raised? At-Tabari answers in one sentence. The couches are raised so that the believer, when he sits on them, sees all the bliss and dominion his Lord has granted him there, and his sight takes all of it in. The verb he uses, khawwalahu, means given and entrusted to him. In this reading the height serves sight: the one seated looks out over what was given to him, and none of it is out of view. The raised seat is a place to see the gift from, and the gift is named as his Lord's.",
            "bn": "উঁচু কেন? তাবারী উত্তর দেন একটি বাক্যে। খাটগুলো উঁচু, যাতে মুমিন সেখানে বসলে তার রব তাকে জান্নাতে যত নিয়ামত আর রাজত্ব দিয়েছেন, সব দেখতে পায়, আর সবকিছু তার দৃষ্টির ভেতরে চলে আসে। তিনি যে ক্রিয়া ব্যবহার করেন, খাওয়ালাহু, তার মানে দান করা, হাতে তুলে দেওয়া। এই ব্যাখ্যায় উচ্চতার কাজ দেখা। বসা মানুষটি চোখ মেলে দেখে তাকে কী দেওয়া হয়েছে, আর তার কিছুই দৃষ্টির বাইরে থাকে না। উঁচু আসন তাই দান দেখার জায়গা, আর দানটা যে তার রবের, সে কথাও বাক্যে স্পষ্ট।"
          },
          {
            "en": "Al-Qurtubi glosses the word with a single adjective, high, and then adds a report on the measure of that height. He introduces it with ruwiya, 'it is narrated', names no one for it and gives no chain or grading. It is mentioned here only so that the reader knows it exists, and nothing on this page rests on it. At-Tabari's reason, by contrast, is given in his own voice as the sense of the word, and it is the only reason for the height that any commentator read for this verse states in his own words.",
            "bn": "কুরতুবী শব্দটির অর্থ বলেন এক বিশেষণে, উঁচু। তারপর সেই উচ্চতার মাপ নিয়ে একটি বর্ণনা যোগ করেন। শুরু করেন রুউইয়া, অর্থাৎ 'বর্ণিত আছে' বলে। কার কাছ থেকে, তা বলেন না, সনদ বা মানও দেন না। পাঠক যেন জানেন এমন একটি বর্ণনা আছে, কেবল সে জন্যই এখানে এর উল্লেখ। এ লেখার কোনো কথা এর উপর দাঁড়িয়ে নেই। তাবারীর কারণটি অবশ্য ভিন্ন। সেটা তিনি দেন নিজের কথায়, শব্দের অর্থ হিসেবেই। এ আয়াতের জন্য পড়া তাফসীরকারদের মধ্যে উচ্চতার কারণ নিজের ভাষায় বলেছেন কেবল তিনিই।"
          },
          {
            "en": "Who is the one seated? The verse does not say; the commentators supply it. At-Tabari names him al-mu'min, the believer. The line Ibn Kathir reports calls him wali Allah, the friend of Allah, and the Muyassar, in its paraphrase of the passage, speaks of the faces of the believers. At-Tabari's two nouns for what that person sees are na'im and mulk, bliss and dominion: comforts to enjoy, and a domain held. Yet both sit under the same verb, what his Lord granted him, so the dominion is a gift before it is a possession.",
            "bn": "বসে কে? আয়াত বলে না, তাফসীরকারেরা বলেন। তাবারী তাকে বলেন আল-মুমিন, ঈমানদার। ইবন কাসীর যে বর্ণনা আনেন, তাতে তিনি ওয়ালিয়্যুল্লাহ, আল্লাহর ওলী। মুয়াসসার পুরো অংশের ব্যাখ্যায় বলে মুমিনদের মুখের কথা। সেই মানুষটি যা দেখে, তাবারী তার জন্য দুটি বিশেষ্য ব্যবহার করেন: নাঈম আর মুলক, নিয়ামত আর রাজত্ব। একদিকে উপভোগের আরাম, অন্যদিকে নিজের অধিকারে থাকা এক রাজ্য। তবু দুটিই বাঁধা একই ক্রিয়ায়: যা তার রব তাকে দান করেছেন। রাজত্বটা তাই মালিকানা হওয়ার আগে দান।"
          }
        ]
      },
      {
        "h": {
          "en": "Height That Is Also Softness",
          "bn": "উচ্চতার সঙ্গে কোমলতা"
        },
        "p": [
          {
            "en": "As-Sa'di explains how the couches are raised rather than why. They are elevated in themselves, he says, and also by what is spread on them: soft bedding, easy to sit and lie on. So in his reading part of the height is the height of layered comfort. The seat is lifted by its own frame, and lifted again by the softness laid over it. He adds nothing further, and his two short clauses are all the description he gives of the couches.",
            "bn": "উঁচু কেন, তার চেয়ে কীভাবে উঁচু, সা'দী সেটা ব্যাখ্যা করেন। তাঁর কথায় খাটগুলো নিজেরাই উঁচু, আবার উঁচু তাদের উপর বিছানো জিনিসের কারণেও। সেই বিছানা নরম, বসতে বা শুতে আরাম। তাঁর ব্যাখ্যায় তাই উচ্চতার একটা অংশ আসে স্তরে স্তরে সাজানো আরাম থেকে। আসন একবার উঁচু হয় নিজের কাঠামোয়, আরেকবার উপরে পাতা কোমলতায়। এর বেশি তিনি কিছু যোগ করেন না। খাটের বর্ণনা বলতে তাঁর কাছে এই দুটি ছোট বাক্যাংশই।"
          },
          {
            "en": "Ibn Kathir's Arabic gathers four descriptions into one line: high, soft and delightful, with many furnishings, and raised in their build. He then adds that the wide-eyed hur are upon them, and says no more about that. His list and as-Sa'di's meet at one point: both bring the bedding into their account of the couches, so that comfort stands beside height, and as-Sa'di goes further by counting the bedding as part of what raises them. Where at-Tabari explains what the height is for, these two describe what it is like.",
            "bn": "ইবন কাসীরের আরবি তাফসীর একটি লাইনেই চারটি বর্ণনা একসঙ্গে আনে: উঁচু, নরম ও আরামদায়ক, অনেক বিছানাপত্রে সাজানো, আর গড়নে উঁচু। তারপর তিনি যোগ করেন, এগুলোর উপর থাকবে ডাগর চোখের হূর। এ বিষয়ে আর কিছু বলেন না। তাঁর তালিকা আর সা'দীর ব্যাখ্যা এক জায়গায় মেলে। দুজনেই খাটের বর্ণনায় বিছানাপত্রের কথা আনেন, ফলে উচ্চতার পাশে আরামও জায়গা পায়। সা'দী আরেক ধাপ এগিয়ে বিছানাকেও খাট উঁচু হওয়ার কারণের মধ্যে গোনেন। তাবারী বলেন উচ্চতা কীসের জন্য। এই দুজন বলেন, খাটগুলো দেখতে কেমন।"
          }
        ]
      },
      {
        "h": {
          "en": "High, or Laid One Upon Another?",
          "bn": "উঁচু, নাকি একটির উপর আরেকটি?"
        },
        "p": [
          {
            "en": "At-Tabari does not stop at height. After giving his own explanation, he records a second view, introduced with qila, 'it was said': that marfu'ah here means mawdunah. He carries it from Ibn 'Abbas (RA) through a family chain: Muhammad ibn Sa'd from his father, from his uncle, and so on back through their forebears to Ibn 'Abbas. At-Tabari attaches no grading to it, so it is mentioned here as a report he carries and not quoted or built on.",
            "bn": "তাবারী উচ্চতায় থেমে থাকেন না। নিজের ব্যাখ্যা দেওয়ার পর তিনি আরেকটি মত উল্লেখ করেন, শুরু করেন কীলা দিয়ে, অর্থাৎ 'বলা হয়েছে'। সেই মতে এখানে মারফূআহর অর্থ মাওদূনাহ। মতটি তিনি আনেন ইবন আব্বাস (রাঃ) থেকে, এক পারিবারিক সূত্রে। মুহাম্মাদ ইবন সা'দ বর্ণনা করেন তাঁর পিতা থেকে, পিতা তাঁর চাচা থেকে, এভাবে পূর্বপুরুষদের হয়ে ইবন আব্বাস (রাঃ) পর্যন্ত। তাবারী এর কোনো মান উল্লেখ করেন না। তাই এখানে কেবল এটুকু বলা হলো যে বর্ণনাটি তিনি এনেছেন। এর ভাষা উদ্ধৃত করা হয়নি, এর উপর কিছু দাঁড় করানোও হয়নি।"
          },
          {
            "en": "What does mawdunah mean? At-Tabari explains it where it occurs in the Qur'an's own wording, at 56:15: couches woven, one part worked into another, as the rings of a coat of mail are laid over one another and doubled. That verse has its own page on the word. Here the point is only the shape of the disagreement. One side reads marfu'ah as raised high; the other reads it as woven, layered one upon another. At-Tabari gives the first in his own voice and the second with qila, and he does not argue between them. This page does not either.",
            "bn": "মাওদূনাহ মানে কী? শব্দটি কুরআনে সরাসরি এসেছে ৫৬:১৫ আয়াতে। সেখানে তাবারী এর ব্যাখ্যা দেন: বোনা খাট, যার এক অংশ আরেক অংশের ভেতরে গাঁথা, যেমন বর্মের কড়া একটির উপর আরেকটি বসিয়ে দ্বিগুণ করা হয়। শব্দটি নিয়ে সেই আয়াতের আলাদা আলোচনা আছে। এখানে কথা কেবল মতভেদের চেহারা নিয়ে। এক পক্ষ মারফূআহ পড়েন উঁচু অর্থে। অন্য পক্ষ পড়েন বোনা, একটির উপর আরেকটি স্তর অর্থে। প্রথমটি তাবারী বলেন নিজের ভাষায়, দ্বিতীয়টি আনেন কীলা দিয়ে। দুটির মধ্যে তিনি কোনো বিতর্কে যান না। এ লেখাও যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Seats That Lower for Their Owner",
          "bn": "মালিকের জন্য নেমে আসা আসন"
        },
        "p": [
          {
            "en": "If the couches are so high, how does anyone sit on them? Ibn Kathir answers with a word that marks a report, qalu, 'they said': whenever the friend of Allah wishes to sit on those high couches, they lower themselves for him. He does not say who 'they' are, and gives no chain. Al-Baghawi relays from Ibn 'Abbas (RA), with no chain either, a description of what the couches are made of and how they move when their owner comes. That report is mentioned here only; its details are not repeated.",
            "bn": "খাট যদি এত উঁচু হয়, কেউ তাতে বসবে কীভাবে? ইবন কাসীর উত্তর দেন একটি শব্দ দিয়ে, যা বর্ণনার চিহ্ন: কালূ, অর্থাৎ 'তাঁরা বলেছেন'। আল্লাহর ওলী যখনই সেই উঁচু খাটে বসতে চাইবেন, খাটগুলো তাঁর জন্য নিচু হয়ে আসবে। 'তাঁরা' কারা, ইবন কাসীর তা বলেন না, কোনো সনদও দেন না। বাগাভী ইবন আব্বাস (রাঃ) থেকে, এটাও সনদ ছাড়া, খাটগুলো কী দিয়ে তৈরি আর মালিক এলে সেগুলো কীভাবে নড়ে, তার একটি বর্ণনা আনেন। সেই বর্ণনার কেবল উল্লেখ রইল এখানে। খুঁটিনাটি পুনরায় বলা হয়নি।"
          },
          {
            "en": "The verb in Ibn Kathir's line, tawada'at, is the verb of humility: the couches make themselves low. It is worth noticing as a word, and no more, because the line is a report whose source is not named. The abridged English edition of Ibn Kathir keeps the same hedge, opening the line with 'They have mentioned'. The verse itself says only that the couches are raised. The page on 88:17 to 88:20 has already set out the link al-Qurtubi gives from Qatada and Muqatil between these couches and the camel that kneels and rises, so it is pointed to here and not told again.",
            "bn": "ইবন কাসীরের বাক্যের ক্রিয়াটি তাওয়াদাআত, বিনয়ের ক্রিয়া। খাটগুলো নিজেদের নিচু করে। শব্দ হিসেবে এটা লক্ষ করার মতো, এর বেশি কিছু নয়, কারণ বাক্যটি এমন এক বর্ণনা, যার উৎসের নাম নেই। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণেও একই সাবধানতা আছে। সেখানেও বাক্যটি শুরু হয় 'তাঁরা উল্লেখ করেছেন' দিয়ে। আয়াত নিজে শুধু বলে, খাটগুলো উঁচু। কাতাদা আর মুকাতিলের সূত্রে কুরতুবী এই খাট আর হাঁটু গেড়ে বসা ও উঠে দাঁড়ানো উটের মধ্যে যে যোগসূত্র দেখান, তা ৮৮:১৭ থেকে ৮৮:২০ আয়াতের আলোচনায় আগেই এসেছে। তাই এখানে কেবল সেদিকে ইঙ্গিত করা হলো, আবার বলা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Seat After the Weariness",
          "bn": "ক্লান্তির পরে একটি আসন"
        },
        "p": [
          {
            "en": "The surah sets its two groups of faces side by side. In 88:2 and 88:3 some faces are humbled, working hard and exhausted. In 88:8 and 88:9 other faces show pleasure and are content with their striving; those verses have their own pages. Only to the second group is a seat given. The Muyassar, paraphrasing 88:9 to 88:16 as one passage, reads that striving as striving in this world through acts of obedience, and then lists what the Garden holds for those faces, high couches among them.",
            "bn": "সূরাটি দুই দল মুখকে পাশাপাশি দাঁড় করায়। ৮৮:২ ও ৮৮:৩ আয়াতে কিছু মুখ অবনত, খেটে খেটে ক্লান্ত। ৮৮:৮ ও ৮৮:৯ আয়াতে অন্য কিছু মুখ আনন্দে উজ্জ্বল, নিজেদের চেষ্টা-সাধনায় সন্তুষ্ট। সেই আয়াতগুলোর আলোচনা আলাদা জায়গায় আছে। আসন দেওয়া হয় কেবল দ্বিতীয় দলকে। মুয়াসসার ৮৮:৯ থেকে ৮৮:১৬ পর্যন্ত এক অংশ হিসেবে ব্যাখ্যা করে। সেখানে এই চেষ্টা মানে দুনিয়াতে আনুগত্যের আমলে চেষ্টা। তারপর তালিকা দেয়, জান্নাত সেই মুখগুলোর জন্য কী রেখেছে। উঁচু খাট তার একটি।"
          },
          {
            "en": "The height also echoes the place. In 88:10 the Garden itself is called 'aliyah, high, and al-Qurtubi and the Muyassar gloss marfu'ah with that very word, so in their wording the seats repeat on a small scale the height of the Garden that holds them. The page on 88:8 has already discussed what the Garden's height means, in place and in worth, so that discussion is not repeated here; the echo of the word is the only point.",
            "bn": "উচ্চতা জায়গাটারও প্রতিধ্বনি। ৮৮:১০ আয়াতে জান্নাতকেই বলা হয়েছে আলিয়াহ, উঁচু। আর কুরতুবী ও মুয়াসসার মারফূআহর অর্থ বলেন ঠিক এই শব্দেই। ফলে তাঁদের ভাষায় আসনগুলো ছোট পরিসরে সেই জান্নাতেরই উচ্চতা ফিরিয়ে আনে, যার ভেতরে সেগুলো রাখা। জান্নাতের উচ্চতা জায়গায় ও মর্যাদায় কী বোঝায়, সে আলোচনা ৮৮:৮ আয়াতের লেখায় আগেই হয়েছে। তাই এখানে তা আর বলা হলো না। কথা কেবল শব্দের এই একটি প্রতিধ্বনি নিয়ে।"
          },
          {
            "en": "One more thing about the wording. The root of marfu'ah, r-f-', comes back a few verses later in 88:18, where the listener is asked to look at the sky and how it was raised, rufi'at. The surah uses the same root for a seat in the Garden and for the sky overhead. None of the commentaries read for this verse draws a lesson from that, so it is noted here as a feature of the text and left there. None of them attaches a hadith or an occasion of revelation to this verse either.",
            "bn": "শব্দ নিয়ে আরেকটি কথা। মারফূআহর ধাতু র-ফ-আ কয়েক আয়াত পরে ৮৮:১৮ আয়াতে আবার আসে। সেখানে শ্রোতাকে আসমানের দিকে তাকাতে বলা হয়, দেখতে বলা হয় কীভাবে তা উঁচু করা হয়েছে, রুফিআত। জান্নাতের আসন আর মাথার উপরের আকাশ, দুটির জন্যই সূরা একই ধাতু ব্যবহার করেছে। এ আয়াতের জন্য পড়া কোনো তাফসীর এ থেকে কোনো শিক্ষা টানে না। তাই এখানে শুধু লেখার একটি বৈশিষ্ট্য হিসেবে কথাটা উল্লেখ করে রাখা হলো। এ আয়াতের সঙ্গে কোনো হাদীস বা নাযিলের প্রেক্ষাপটও ওই তাফসীরগুলোর কোনোটি জুড়ে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Looking Up From Where We Sit",
          "bn": "যেখানে বসে আছি, সেখান থেকে"
        },
        "p": [
          {
            "en": "The verse gives three words and the commentators keep their notes short, so the reflection here stays close to what they said. At-Tabari's reason for the height is a reason about seeing: the person seated looks out over what his Lord gave him. That is a habit that can begin now. Most of us sit down many times a day, on a chair, a floor mat or a bus seat, and rarely look up from it at what we have been given. The verse invites that look before the Day it describes.",
            "bn": "আয়াতে তিনটি মাত্র শব্দ, তাফসীরকারদের ব্যাখ্যাও সংক্ষিপ্ত। তাই এখানকার ভাবনাও তাঁদের কথার কাছাকাছি থাকছে। উচ্চতার যে কারণ তাবারী দেন, সেটা দেখার কারণ: বসা মানুষটি চোখ মেলে দেখে তার রব তাকে কী দিয়েছেন। এই অভ্যাস এখনই শুরু করা যায়। আমরা দিনে বহুবার বসি, চেয়ারে, মাদুরে, বাসের সিটে। কিন্তু সেখান থেকে চোখ তুলে খুব কমই দেখি, আমাদের কী দেওয়া হয়েছে। আয়াতটি যে দিনের কথা বলে, তার আগেই সেই দেখার দিকে ডাকে।"
          },
          {
            "en": "The verse also never says who raised the couches. The seat is ready, and whoever sits on it did not build it. Much effort in this world goes into reaching a higher seat, a better post, a softer chair, a place nearer the front. The surah does not forbid that, but it places its raised seats after the faces content with their striving, not after the faces worn out by it. Which kind of striving fills my days is the question this verse leaves with its reader.",
            "bn": "খাটগুলো কে উঁচু করেছেন, আয়াত সে কথাও বলে না। আসন প্রস্তুত, আর যে তাতে বসবে, সে নিজে তা বানায়নি। দুনিয়াতে অনেক খাটুনি যায় আরও উঁচু আসনে পৌঁছাতে। ভালো পদ, নরম চেয়ার, সামনের সারিতে একটু জায়গা। সূরা এসব নিষেধ করে না। তবে উঁচু আসনের কথা সে আনে চেষ্টায় সন্তুষ্ট মুখগুলোর পরে, খেটে ক্লান্ত মুখগুলোর পরে নয়। আমার দিনগুলো কোন ধরনের চেষ্টায় ভরা, এ আয়াত পাঠকের কাছে সেই প্রশ্নই রেখে যায়।"
          }
        ]
      }
    ]
  },
  "88:15": {
    "sections": [
      {
        "h": {
          "en": "Cushions Between Cup and Carpet",
          "bn": "পেয়ালা আর গালিচার মাঝে বালিশ"
        },
        "p": [
          {
            "en": "Wa-namariqu masfufa: and cushions, set in rows. In Arabic it is two words, the third in a short run of verses that furnish the Garden of Surat al-Ghashiyah. 88:13 has couches raised high, and that verse keeps them for itself. 88:14 has cups set in place, this verse adds cushions, and 88:16 adds carpets. Each item comes with a passive participle: raised, set down, lined up, spread out. Nobody in these verses is shown doing the raising or the setting; the things are simply found in the state someone has already put them in.",
            "bn": "ওয়া নামারিকু মাসফূফা: আর সারি সারি সাজানো বালিশ। আরবিতে মাত্র দুটি শব্দ। সূরা আল-গাশিয়ার জান্নাতকে যে কয়েকটি ছোট আয়াত আসবাবে সাজিয়ে তোলে, এটি তার তৃতীয়টি। ৮৮:১৩-তে আছে উঁচু করে রাখা আসন, সেগুলো সে আয়াতেরই বিষয়। ৮৮:১৪-তে জায়গামতো রাখা পানপাত্র, এ আয়াতে বালিশ, আর ৮৮:১৬-তে গালিচা। প্রতিটি জিনিসের সঙ্গে এসেছে একটি কর্মবাচ্য বিশেষণ: উঁচু করা, রেখে দেওয়া, সারিতে সাজানো, বিছিয়ে দেওয়া। কে উঁচু করল বা কে সাজাল, আয়াতগুলো তা দেখায় না। জিনিসগুলো শুধু পাওয়া যায় সেই অবস্থায়, যে অবস্থায় আগে থেকেই কেউ রেখে গেছে।"
          },
          {
            "en": "Al-Muyassar runs 88:9 to 88:16 together in a single paragraph, and its wording for this stretch is plain: in the Garden are high couches, cups made ready for those who drink, cushions lined up one beside the other, and many carpets spread out. This article follows that order but leaves the couches at their own verse. What follows is about the other three things: what the cushions were, what lining them up adds, as-Sa'di's picture of them, and what the commentators say of the cups before them and the carpets after.",
            "bn": "মুয়াসসার ৮৮:৯ থেকে ৮৮:১৬ পর্যন্ত একটানা এক অনুচ্ছেদে ব্যাখ্যা করে। এ অংশের জন্য তার ভাষা সাদামাটা: জান্নাতে আছে উঁচু আসন, পানকারীদের জন্য প্রস্তুত পানপাত্র, একটির পাশে আরেকটি সাজানো বালিশ আর বিছানো অনেক গালিচা। এ লেখা সেই ক্রমই মেনে চলবে, তবে আসনগুলোকে রেখে দেবে তাদের নিজের আয়াতের জন্য। এখানে কথা বাকি তিনটি জিনিস নিয়ে। বালিশগুলো আসলে কী ছিল, সারিতে সাজানো কথাটা কী যোগ করে, সা'দী সেগুলোর কী ছবি আঁকেন, আর আগের পানপাত্র ও পরের গালিচা নিয়ে তাফসীরকারেরা কী বলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Pillows, Arm-Rests or Seats?",
          "bn": "বালিশ, হাতলের গদি, না বসার জায়গা?"
        },
        "p": [
          {
            "en": "Ibn Kathir answers the word in one line. Ibn Abbas (RA) said that an-namariq are al-wasa'id, cushions or pillows, and so said 'Ikrimah, Qatadah, ad-Dahhak, as-Suddi, ath-Thawri and others. Al-Qurtubi and as-Sa'di give the same word, wasa'id, and add no second sense. Al-Baghawi gives a pair: wasa'id and marafiq. Marafiq shares its root with mirfaq, the elbow, and the word is usually rendered arm-rests, so his pair covers both what one leans back against and what takes one's arm at the side.",
            "bn": "ইবন কাসীর শব্দটির জবাব দেন এক লাইনে। ইবন আব্বাস (রাঃ) বলেছেন, আন-নামারিক মানে আল-ওয়াসাইদ, অর্থাৎ বালিশ বা তাকিয়া। ইকরিমা, কাতাদা, দাহহাক, সুদ্দী, সাওরী ও আরও অনেকে একই কথা বলেছেন। কুরতুবী আর সা'দীও একই শব্দ দেন, ওয়াসাইদ, দ্বিতীয় কোনো অর্থ যোগ করেন না। বাগাভী দেন জোড়া অর্থ: ওয়াসাইদ আর মারাফিক। মারাফিক শব্দের মূল আর মিরফাক, অর্থাৎ কনুই, একই। সাধারণত এর অনুবাদ হয় হাতলের গদি। ফলে তাঁর জোড়ায় দুটোই আছে: পিঠ ঠেকানোর বালিশ, আর পাশে হাত রাখার গদি।"
          },
          {
            "en": "At-Tabari's own gloss is al-Baghawi's pair, cushions and arm-rests, and he says the people of interpretation said something like it. The reports he then lists do not all use the same word. Through a chain of Abu Salih, Mu'awiyah and 'Ali, Ibn Abbas (RA) glosses the phrase as al-marafiq, the arm-rests. Through a family chain that Muhammad ibn Sa'd traces back through his father, his uncle and their forebears, Ibn Abbas (RA) says that the namariq are al-majalis, places to sit. Through Bishr, Yazid and Sa'id, Qatadah says: an-namariq are the cushions.",
            "bn": "তাবারীর নিজের ব্যাখ্যাও বাগাভীর সেই জোড়া: বালিশ আর হাতলের গদি। তিনি বলেন, তাফসীরের আলেমরাও এমনই বলেছেন। কিন্তু এরপর যে বর্ণনাগুলো তিনি আনেন, সবগুলোতে একই শব্দ নেই। আবু সালিহ, মুআবিয়া ও আলীর সনদে ইবন আব্বাস (রাঃ) অংশটির অর্থ বলেন আল-মারাফিক, হাতলের গদি। মুহাম্মাদ ইবন সা'দ তাঁর বাবা, চাচা ও তাঁদের পূর্বপুরুষদের হয়ে যে পারিবারিক সনদ টানেন, তাতে ইবন আব্বাস (রাঃ) বলেন, নামারিক হলো আল-মাজালিস, বসার জায়গা। আর বিশর, ইয়াযীদ ও সাঈদের সনদে কাতাদা বলেন: আন-নামারিক মানে বালিশ।"
          },
          {
            "en": "So three glosses travel under the one word: cushions, arm-rests and places to sit. At-Tabari does not set them against each other, and nothing in his text calls any of them wrong; he files all three under a reading he holds to be shared. They describe one comfort from different sides: what the back rests on, what takes the elbow, and where one settles. A reader can keep all three, as at-Tabari does, and the verse loses nothing. What they have in common, and what as-Sa'di will say outright, is that these are things to sit on and lean on.",
            "bn": "তাহলে একটি শব্দের নিচে চলছে তিনটি ব্যাখ্যা: বালিশ, হাতলের গদি আর বসার জায়গা। তাবারী এগুলোকে পরস্পরের বিরুদ্ধে দাঁড় করান না। তাঁর লেখায় কোনোটিকেই ভুল বলা হয়নি। তিনটিকেই তিনি রাখেন এমন এক অর্থের নিচে, যাকে তিনি সবার মিলিত মত বলে ধরেন। আসলে একই আরামের তিনটি দিক: পিঠ যেখানে ঠেকে, কনুই যেখানে থামে, আর মানুষ যেখানে বসে থিতু হয়। পাঠক তাবারীর মতো তিনটিকেই ধরে রাখতে পারেন, আয়াতের কিছুই তাতে হারায় না। তিনটির মিল একটাই, আর সা'দী সেটা খোলাখুলি বলবেন: এগুলো বসার আর হেলান দেওয়ার জিনিস।"
          }
        ]
      },
      {
        "h": {
          "en": "Numruqa, Nimriqa and a Saddle",
          "bn": "নুমরুকা, নিমরিকা আর উটের গদি"
        },
        "p": [
          {
            "en": "Namariq is a broken plural, and the commentators stop on its singular. At-Tabari gives numruqa, with a damma on the nun, and adds that nimriqa, with a kasra on both the nun and the ra', was heard spoken by some of the tribe of Kalb. Al-Baghawi gives numruqa with the same damma. Al-Qurtubi gives numruqa too, then turns to the dictionary al-Sihah, which lists numruq and numruqa and defines them as wisada saghira, a small cushion. He adds that nimriqa with the kasra is a dialect form reported by Ya'qub.",
            "bn": "নামারিক ভাঙা বহুবচন, আর তাফসীরকারেরা এর একবচনে এসে থামেন। তাবারী বলেন নুমরুকা, নূন বর্ণে পেশ দিয়ে। সঙ্গে যোগ করেন, কালব গোত্রের কিছু লোকের মুখে নিমরিকা শোনা গেছে, নূন আর রা দুটোতেই যের দিয়ে। বাগাভীও বলেন নুমরুকা, একই পেশ দিয়ে। কুরতুবীও নুমরুকা দিয়ে শুরু করেন, তারপর ফেরেন সিহাহ অভিধানের দিকে। সেখানে নুমরুক আর নুমরুকা দুটো রূপই আছে, অর্থ ওয়িসাদা সাগীরা, অর্থাৎ ছোট বালিশ। কুরতুবী আরও বলেন, যের দিয়ে নিমরিকা একটি আঞ্চলিক রূপ, যা ইয়াকুব বর্ণনা করেছেন।"
          },
          {
            "en": "Then al-Qurtubi brings in Abu 'Ubayd: the Arabs sometimes called the tunfusa laid on top of the rahl, the mat over a camel's saddle, a numruqa as well. The word, then, did not belong only to the place where people sat at their ease. It also named the pad laid between a rider and his saddle. An Arab hearing namariq could think of both: the sitting room and the road. In this verse the word is used of the Garden, where the cushions are not carried on any journey but stand ready in rows.",
            "bn": "এরপর কুরতুবী আনেন আবু উবায়দের কথা। আরবরা কখনো কখনো রাহলের উপর পাতা তুনফুসাকেও নুমরুকা বলত, অর্থাৎ উটের পিঠের জিনের উপর বিছানো গদি। বোঝা গেল, শব্দটা শুধু আরাম করে বসার জায়গার জিনিস ছিল না। সওয়ার আর জিনের মাঝে পাতা গদির নামও ছিল এটাই। তাই নামারিক শুনে একজন আরবের মনে দুটো ছবিই আসতে পারত: বৈঠকখানা আর পথ। এ আয়াতে শব্দটা জান্নাতের জন্য। সেখানে বালিশ কোনো সফরে বয়ে নিতে হয় না, সারি বেঁধে তৈরি হয়ে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Laid Side by Side",
          "bn": "পাশাপাশি রাখা"
        },
        "p": [
          {
            "en": "On the second word, masfufa, the commentators agree outright. At-Tabari says the cushions are called masfufa because some of them are beside others. Al-Qurtubi says one to the side of the other, al-Baghawi says some beside others, and al-Muyassar says one beside the other. The root s-f-f gives saff, a row, the word the Qur'an uses for a line standing together, as in 37:1 and 61:4. Masfufa is its passive participle: lined up, put in a row by someone, not lying wherever they happened to fall.",
            "bn": "দ্বিতীয় শব্দ মাসফূফা নিয়ে তাফসীরকারেরা পুরোপুরি একমত। তাবারী বলেন, বালিশগুলোকে মাসফূফা বলা হয়েছে কারণ একটা আরেকটার পাশে। কুরতুবী বলেন, একটি অন্যটির পাশে। বাগাভী বলেন, কিছু কিছুর পাশে। মুয়াসসারও বলে, একটির পাশে আরেকটি। স-ফ-ফ মূল থেকে আসে সাফ্ফ, অর্থাৎ সারি। একসঙ্গে দাঁড়ানো কাতার বোঝাতে কুরআন এ শব্দই ব্যবহার করে, যেমন ৩৭:১ ও ৬১:৪-এ। মাসফূফা তারই কর্মবাচ্য রূপ: সারিতে সাজানো, কেউ যত্ন করে লাইন করে রেখেছে, যেখানে-সেখানে পড়ে থাকা নয়।"
          },
          {
            "en": "The Qur'an uses the same participle once more for the Garden's furniture, at 52:20: reclining on couches lined up, 'ala sururin masfufa. There it describes couches; here it describes cushions. Al-Qurtubi quotes a line of verse that puts the two side by side: kuhulun wa-shubbanun hisanun wujuhuhum, 'ala sururin masfufatin wa-namariq, men of age and youths with handsome faces, on couches lined up, and cushions (our translation). He cites a second line too, about a cup passed round a drinking company above the namariq. He names neither poet, and neither will this article.",
            "bn": "জান্নাতের আসবাব বোঝাতে কুরআন এই বিশেষণ আরেকবার ব্যবহার করেছে, ৫২:২০-এ: সারিবদ্ধ আসনে হেলান দিয়ে, আলা সুরুরিম মাসফূফা। সেখানে বিশেষণটা আসনের, এখানে বালিশের। কুরতুবী এক লাইন কবিতা উদ্ধৃত করেন, যেখানে দুটি পাশাপাশি এসেছে: কুহূলুন ওয়া শুব্বানুন হিসানুন উজূহুহুম, আলা সুরুরিম মাসফূফাতিন ওয়া নামারিক। অর্থাৎ, প্রবীণ আর তরুণ, সুন্দর তাদের চেহারা, সারিবদ্ধ আসনে আর বালিশে (আমাদের অনুবাদ)। তিনি আরেকটি লাইনও আনেন, যেখানে নামারিকের উপর বসা পানসভায় পেয়ালা ঘোরে। কোনো কবির নাম তিনি বলেননি, এ লেখাও বলবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Spared the Setting Out",
          "bn": "সাজানোর খাটুনি থেকে রেহাই"
        },
        "p": [
          {
            "en": "As-Sa'di is the one commentator here who says more about the cushions themselves. They are wasa'id of silk and of istabraq, thick brocade, and of other things besides, which only Allah knows. They have been lined up for sitting and for reclining on. Then comes a clause none of the others has: the people of the Garden have been given rest, urihu, from placing the cushions and lining them up with their own hands. The cushions are in their rows, and the work of putting them there was never theirs.",
            "bn": "এখানে একমাত্র সা'দীই বালিশগুলো নিয়ে আরও কিছু বলেন। সেগুলো রেশম আর ইসতাবরাক, অর্থাৎ পুরু রেশমি কাপড়ের তৈরি, আর এমন আরও জিনিসের, যা আল্লাহ ছাড়া কেউ জানে না। বসা আর হেলান দেওয়ার জন্য সেগুলো সারি করে রাখা। এরপর তিনি এমন একটি কথা বলেন, যা অন্য কেউ বলেননি: জান্নাতবাসীদের রেহাই দেওয়া হয়েছে, উরীহূ, নিজ হাতে বালিশ রাখা আর সারি করে সাজানোর কাজ থেকে। বালিশ সারিতেই আছে, অথচ সেগুলো সেখানে রাখার খাটুনি কখনো তাদের ছিল না।"
          },
          {
            "en": "His word for brocade is the Qur'an's own. Istabraq is one of the fabrics of the Garden's green garments in 18:31, and the lining of its beds in 55:54. His closing clause also gives the passive participle a face. Masfufa does not say who lined the cushions up, and as-Sa'di does not guess; he says only who did not, namely those who will sit on them. His other phrase, things which only Allah knows, keeps the description modest, in the spirit of 32:17: no soul knows what has been hidden for them of comfort for the eyes.",
            "bn": "পুরু রেশমের জন্য তাঁর শব্দটি কুরআনেরই। ১৮:৩১-এ জান্নাতের সবুজ পোশাকের এক কাপড় ইসতাবরাক, আর ৫৫:৫৪-এ জান্নাতের শয্যার আস্তরও তাই। তাঁর শেষ কথাটি কর্মবাচ্য বিশেষণটিকেও একটা চেহারা দেয়। বালিশগুলো কে সারি করেছে, মাসফূফা তা বলে না, সা'দীও অনুমান করেন না। তিনি শুধু বলেন কে করেনি: যারা এগুলোতে বসবে তারা। তাঁর আরেকটি কথা, যা আল্লাহ ছাড়া কেউ জানে না, বর্ণনাকে সংযত রাখে। ৩২:১৭-এর সুরও তাই: কেউ জানে না, তাদের জন্য চোখজুড়ানো কী লুকিয়ে রাখা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Cups Already Within Reach",
          "bn": "হাতের কাছে রাখা পানপাত্র"
        },
        "p": [
          {
            "en": "The verse just before gives the cups: wa-akwabun mawdu'a, and cups set in place. Ibn Kathir, in the English abridgement, explains them as drinking vessels prepared and presented for whichever of the Garden's people want them. Al-Muyassar says cups made ready for those who drink. Elsewhere the Qur'an has cups carried round among the people of the Garden: plates of gold and cups in 43:71, vessels of silver and cups clear as glass in 76:15. In 88:14 nobody carries them. They are already set down, waiting for whoever reaches out.",
            "bn": "ঠিক আগের আয়াতে আছে পানপাত্র: ওয়া আকওয়াবুম মাওদূআ, আর জায়গামতো রাখা পানপাত্র। ইবন কাসীরের ইংরেজি সংক্ষেপে এগুলোর ব্যাখ্যা: পান করার পাত্র, জান্নাতবাসীদের যে চাইবে তার জন্য প্রস্তুত করে সামনে রাখা। মুয়াসসার বলে, পানকারীদের জন্য তৈরি পানপাত্র। কুরআনের অন্য জায়গায় পানপাত্র জান্নাতবাসীদের মাঝে ঘুরিয়ে পরিবেশন করা হয়: ৪৩:৭১-এ সোনার থালা আর পানপাত্র, ৭৬:১৫-এ রুপার পাত্র আর কাচের মতো স্বচ্ছ পেয়ালা। ৮৮:১৪-তে কেউ সেগুলো বয়ে আনছে না। আগে থেকেই রাখা আছে, যে হাত বাড়াবে তার অপেক্ষায়।"
          },
          {
            "en": "Ma'arif al-Qur'an reads 88:14 to 88:16 as one passage but comments only on 88:14, and it takes the word mawdu'a in a direction of its own. It explains akwab as goblets, glasses or cups, set in their due places close to the water. From this it opens a chapter of manners. Drinking vessels at home should be kept where they belong, near the water, so that others in the house need not hunt for them. Other things in daily use, glasses and towels among them, should be put back in their places after use.",
            "bn": "মাআরিফুল কুরআন ৮৮:১৪ থেকে ৮৮:১৬ এক অংশ হিসেবে পড়ে, কিন্তু মন্তব্য করে শুধু ৮৮:১৪ নিয়ে। মাওদূআ শব্দটিকে সে নিয়ে যায় নিজস্ব এক দিকে। আকওয়াবের অর্থ বলে গবলেট, গ্লাস বা পেয়ালা, যা পানির কাছে নিজ নিজ জায়গায় রাখা থাকবে। এখান থেকে সে খোলে আদব-কায়দার একটি অধ্যায়। ঘরে পানির পাত্র থাকবে তার নির্দিষ্ট জায়গায়, পানির কাছে, যাতে ঘরের অন্যদের খুঁজে মরতে না হয়। প্রতিদিনের অন্যান্য জিনিস, যেমন গ্লাস আর তোয়ালে, ব্যবহারের পর আবার জায়গামতো রেখে দিতে হবে।"
          },
          {
            "en": "That is Ma'arif's derivation, and it rests on the word mawdu'a in 88:14, not on anything in this verse. Ma'arif itself says so: all of this, it writes, is deducible from mawdu'a, because Allah has arranged the goblets near the water for the comfort of the people of Paradise. It is still worth hearing beside the cushions, since both verses describe things found already in place. A home where things go back to where others will look for them is a small echo, at best, of what the verses describe.",
            "bn": "এটা মাআরিফের নিজস্ব সিদ্ধান্ত, আর এর ভিত্তি ৮৮:১৪-এর মাওদূআ শব্দ, এ আয়াতের কোনো কথা নয়। মাআরিফ নিজেই তা বলে: এই সবকিছু মাওদূআ শব্দ থেকে বের হয়, কারণ জান্নাতবাসীদের আরামের জন্য আল্লাহ পানপাত্রগুলো পানির কাছে সাজিয়ে রেখেছেন। বালিশের পাশে কথাটা শোনার মতো, কারণ দুটো আয়াতই এমন জিনিসের কথা বলে যা আগে থেকেই জায়গামতো আছে। যে ঘরে জিনিস ফিরে যায় সেখানে, যেখানে অন্যরা খুঁজবে, সে ঘর আয়াতগুলোর বর্ণনার বড়জোর এক ছোট্ট প্রতিধ্বনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Rows of Cushions, Scattered Carpets",
          "bn": "সারিতে বালিশ, ছড়ানো গালিচা"
        },
        "p": [
          {
            "en": "The verse after names the carpets: wa-zarabiyyu mabthutha. In Ibn Kathir's English abridgement, Ibn Abbas (RA) said that az-zarabi are carpets, and ad-Dahhak and others said the same. Mabthutha, he says, means placed here and there for whoever would like to sit on them. Al-Muyassar gives busut kathira mafrusha, many spreads laid out. A related word, 'abqari, comes in 55:76, reclining on green cushions and fine carpets, and the article on that verse traces its glosses, zarabi among them.",
            "bn": "পরের আয়াতে আসে গালিচা: ওয়া যারাবিয়্যু মাবসূসা। ইবন কাসীরের ইংরেজি সংক্ষেপে আছে, ইবন আব্বাস (রাঃ) বলেছেন যারাবি মানে গালিচা, দাহহাক ও অন্যরাও তাই বলেছেন। মাবসূসা সম্পর্কে তিনি বলেন: এখানে-সেখানে রাখা, যে বসতে চায় তার জন্য। মুয়াসসার বলে, বুসুত কাসীরা মাফরূশা, অর্থাৎ বিছানো অনেক গালিচা। কাছাকাছি একটি শব্দ, আবকারি, এসেছে ৫৫:৭৬-এ: সবুজ তাকিয়া আর সুন্দর গালিচায় হেলান দিয়ে। সে আয়াতের লেখায় শব্দটির ব্যাখ্যাগুলো খুঁজে দেখানো হয়েছে, যারাবিও তার একটি।"
          },
          {
            "en": "Set side by side, 88:15 and 88:16 describe two kinds of order. The cushions are masfufa, in rows, one beside the next. The carpets are mabthutha, spread about, laid wherever someone might wish to sit. Neither is clutter and neither is stiffness. What the commentators bring out for all three items is that each is there for the one who will use it: Ibn Kathir says it of the cups and the carpets, and as-Sa'di says it of the cushions, set out for sitting and reclining. The arranging is done; the sitting is left to the guest.",
            "bn": "৮৮:১৫ আর ৮৮:১৬ পাশাপাশি রাখলে দুই রকম শৃঙ্খলা চোখে পড়ে। বালিশ মাসফূফা, সারিতে, একটার পাশে আরেকটা। গালিচা মাবসূসা, ছড়ানো, যেখানে কেউ বসতে চাইতে পারে সেখানেই বিছানো। কোনোটাই এলোমেলো নয়, আবার কোনোটাই আড়ষ্টও নয়। তিনটি জিনিস নিয়েই তাফসীরকারেরা একটা কথা তুলে ধরেন: প্রতিটি আছে যে ব্যবহার করবে তার জন্য। পানপাত্র আর গালিচা নিয়ে এ কথা বলেন ইবন কাসীর, আর বালিশ নিয়ে সা'দী, বসা আর হেলান দেওয়ার জন্য সাজানো। সাজানোর কাজ শেষ, বসাটুকু মেহমানের।"
          }
        ]
      },
      {
        "h": {
          "en": "What Two Words Leave Us",
          "bn": "দুটি শব্দ যা রেখে যায়"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, and none gives an occasion of revelation; the verse is explained by its words and by the verses around it. That is enough. Two words tell the listener that rest in the Garden is not improvised. It has been prepared, arranged and set out, and whoever arrives is spared the arranging. The surah does not ask for the cushions to be pictured in detail, and as-Sa'di's phrase, things which only Allah knows, keeps the picture humble.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, কোনো শানে নুযূলও দেয়নি। আয়াতের ব্যাখ্যা এসেছে তার শব্দ আর আশপাশের আয়াত থেকে। এটুকুই যথেষ্ট। দুটি শব্দ শ্রোতাকে জানিয়ে দেয়, জান্নাতের বিশ্রাম তাৎক্ষণিক জোড়াতালি নয়। আগে থেকে প্রস্তুত, গোছানো, সাজানো। যে পৌঁছায়, সাজানোর খাটুনি থেকে তাকে রেহাই দেওয়া হয়। সূরাটি বালিশের খুঁটিনাটি ছবি আঁকতে বলে না। সা'দীর কথা, যা আল্লাহ ছাড়া কেউ জানে না, ছবিটাকে বিনয়ী রাখে।"
          },
          {
            "en": "What can be carried home is modest, and should stay so. The verse is a promise, not a plan for a room. But someone who hopes for a rest made ready can practise making rest ready for others: setting out a cushion for a guest before he comes, putting the cup back where the next person will look for it, sparing a tired parent the small work of arranging. Ma'arif drew manners from the cups. The cushions in their rows ask for nothing new, only the same care, offered here while the promised rest is still ahead.",
            "bn": "এখান থেকে ঘরে নেওয়ার মতো যা আছে, তা ছোট, ছোটই থাকা উচিত। আয়াতটি প্রতিশ্রুতি, ঘর সাজানোর নকশা নয়। তবে যে মানুষ প্রস্তুত করা বিশ্রামের আশা রাখে, সে এখনই অন্যের জন্য বিশ্রাম প্রস্তুত করার অভ্যাস করতে পারে। মেহমান আসার আগে একটা বালিশ পেতে রাখা, পরের জন যেখানে খুঁজবে সেখানে গ্লাসটা ফিরিয়ে রাখা, ক্লান্ত বাবা-মাকে ছোটখাটো গোছানোর কাজ থেকে রেহাই দেওয়া। মাআরিফ পানপাত্র থেকে আদব বের করেছিল। সারিতে সাজানো বালিশ নতুন কিছু চায় না, চায় সেই একই যত্ন, এখানে, যতক্ষণ প্রতিশ্রুত বিশ্রাম সামনে।"
          }
        ]
      }
    ]
  },
  "88:16": {
    "sections": [
      {
        "h": {
          "en": "The Garden's Last Furnishing",
          "bn": "জান্নাতের শেষ আসবাব"
        },
        "p": [
          {
            "en": "Wa-zarabiyyu mabthutha: and carpets spread about. Two Arabic words, and with them the surah finishes furnishing its Garden. The list began at 88:12 with a flowing spring; then came raised couches, cups set in place and cushions in rows. The carpets come last. After them the surah turns its listeners towards the camel, the sky, the mountains and the earth, which the reflection on 88:17 to 88:20 takes up. So this is the final thing the passage lets us see of that place before it brings us back to this world.",
            "bn": "ওয়া যারাবিয়্যু মাবসূসাহ: আর ছড়িয়ে বিছানো গালিচা। আরবিতে মাত্র দুটি শব্দ, আর এ দিয়েই সূরাটি তার জান্নাত সাজানো শেষ করে। তালিকা শুরু হয়েছিল ৮৮:১২ আয়াতের বহমান ঝর্ণা দিয়ে। তারপর এল উঁচু খাট, জায়গামতো রাখা পানপাত্র আর সারি বাঁধা বালিশ। গালিচা এল সবার শেষে। এরপর সূরাটি শ্রোতার চোখ ফেরায় উট, আকাশ, পাহাড় আর জমিনের দিকে, সে আলোচনা আছে ৮৮:১৭ থেকে ৮৮:২০ আয়াতের লেখায়। তাই আমাদের এই দুনিয়ায় ফিরিয়ে আনার আগে আয়াতগুলো ওই জায়গার শেষ যে দৃশ্য দেখায়, তা এটাই।"
          },
          {
            "en": "The verse is joined to what came before by a single wa, and. It has no 'in it' of its own, as 88:12 and 88:13 do. At-Tabari supplies one in his paraphrase: and in it are many tanafis and busut, spread and laid out. The neighbouring verses have their own pages, 88:13 for the couches and 88:15 for the cushions, and 88:15 has already compared rows with scattering. This page stays with two questions which that comparison leaves open: what kind of carpet the first word names, and what the second word says about how it lies.",
            "bn": "আয়াতটি আগের কথার সঙ্গে জোড়া কেবল একটি 'ওয়া' দিয়ে, মানে 'আর'। ৮৮:১২ ও ৮৮:১৩ আয়াতে যেমন 'সেখানে' কথাটি আছে, এখানে তা আলাদা করে নেই। তাবারী নিজের ব্যাখ্যায় সেটি বসিয়ে দেন: আর সেখানে আছে বহু তানাফিস ও বুসুত, ছড়ানো, বিছানো। পাশের আয়াতগুলোর নিজস্ব লেখা আছে, খাটের জন্য ৮৮:১৩, বালিশের জন্য ৮৮:১৫। সারি বাঁধা আর ছড়িয়ে রাখার তুলনাও ৮৮:১৫ আয়াতের লেখায় হয়ে গেছে। তার পরেও দুটি প্রশ্ন বাকি থাকে, এ লেখা সে দুটি নিয়েই। প্রথম শব্দটি কেমন গালিচার নাম? আর সেটি কীভাবে পাতা, দ্বিতীয় শব্দটি সে বিষয়ে কী বলে?"
          }
        ]
      },
      {
        "h": {
          "en": "A Rug With Fine Pile",
          "bn": "মিহি রোঁয়ার গালিচা"
        },
        "p": [
          {
            "en": "Zarabi is a plural. At-Tabari gives the singular as zirbiyya and defines it closely: it is the tunfusa that has a fine pile, khaml raqiq. Khaml is the nap that stands up from a woven surface, so the picture is of a rug with some softness and depth, not a bare mat. Al-Qurtubi brings the same definition from Ibn Abbas (RA), with the same singular. Al-Baghawi also has it from Ibn Abbas (RA), though his version says only that these rugs have a pile, and does not include the word fine.",
            "bn": "যারাবী বহুবচন। তাবারী একবচনটি বলেন যিরবিয়্যাহ, আর সংজ্ঞাও দেন খুঁটিয়ে: এ হলো সেই তুনফুসা, যার মিহি রোঁয়া আছে, খামলুন রাকীক। বোনা কাপড়ের গায়ে যে নরম রোঁয়া উঠে থাকে, তা-ই খামল। তাই ছবিটা খসখসে চাটাইয়ের নয়, নরম আর একটু পুরু গালিচার। কুরতুবী একই সংজ্ঞা আনেন ইবন আব্বাস (রাঃ) থেকে, একবচনটিও একই। বাগাভীও ইবন আব্বাস (রাঃ)-এর কথা আনেন। তবে তাঁর বর্ণনায় শুধু আছে যে এসব গালিচার রোঁয়া থাকে, 'মিহি' শব্দটি সেখানে নেই।"
          },
          {
            "en": "A second line of explanation is broader. Al-Qurtubi opens with Abu 'Ubaydah, who says the zarabi are busut, carpets or spreads, with nothing about a pile. Ibn Kathir reports that same single word from Ibn Abbas (RA), and says that ad-Dahhak and more than one other said so too. That leaves two explanations under the name of Ibn Abbas (RA), one narrow and one wide. None of the commentaries read here treats them as a conflict, and at-Tabari puts both nouns into one sentence: tanafis and busut.",
            "bn": "আরেকটি ব্যাখ্যা এর চেয়ে চওড়া। কুরতুবী শুরুই করেন আবু উবাইদাহকে দিয়ে। তিনি বলেন, যারাবী মানে বুসুত, অর্থাৎ গালিচা বা বিছানোর জিনিস। রোঁয়ার কোনো কথা তাতে নেই। ইবন কাসীর ইবন আব্বাস (রাঃ) থেকে ঠিক এই একটি শব্দই বর্ণনা করেন, আর বলেন দাহহাক এবং আরও একাধিক জন একই কথা বলেছেন। ফলে ইবন আব্বাস (রাঃ)-এর নামে দুটি ব্যাখ্যা পাওয়া গেল, একটি নির্দিষ্ট, আরেকটি ব্যাপক। এখানে পড়া কোনো তাফসীর এ দুটিকে পরস্পরবিরোধী বলে না। তাবারী তো দুটি শব্দই এক বাক্যে বসান: তানাফিস আর বুসুত।"
          },
          {
            "en": "Three commentators add an adjective each. Al-Baghawi, before he quotes anyone, says the word means wide carpets. As-Sa'di says beautiful carpets, al-busut al-hisan. Al-Muyassar, which paraphrases 88:9 to 88:16 in one passage, says many carpets, laid out. Put together, the rugs have a pile, and they are wide, beautiful and many. Each of those details belongs to the commentator who gave it; the verse itself gives the noun and leaves the rest. None of them describes a colour, a thread or a pattern, and this page will not supply one.",
            "bn": "তিনজন তাফসীরকার একটি করে বিশেষণ যোগ করেন। বাগাভী কারও উদ্ধৃতি দেওয়ার আগে নিজেই বলেন, এর মানে চওড়া গালিচা। সা'দী বলেন সুন্দর গালিচা, আল-বুসুতুল হিসান। মুয়াসসার ৮৮:৯ থেকে ৮৮:১৬ পর্যন্ত এক অনুচ্ছেদে ব্যাখ্যা করে, আর সেখানে বলে বহু বিছানো গালিচা। সব মিলিয়ে গালিচাগুলোর রোঁয়া আছে, আর সেগুলো চওড়া, দেখতে সুন্দর, সংখ্যায়ও অনেক। তবে যে বিবরণ যাঁর, তা তাঁরই। আয়াত শুধু নামটি বলে, বাকিটা খুলে বলে না। রং, সুতা বা নকশার কথা তাঁদের কেউ বলেননি, এ লেখাও বানিয়ে বলবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Seen Under 'Umar in Prayer",
          "bn": "উমর (রাঃ)-এর নামাজের গালিচা"
        },
        "p": [
          {
            "en": "At-Tabari supports his definition with something seen in this world. Through a chain that reaches 'Abdullah ibn 'Ammar he reports: \"I saw 'Umar ibn al-Khattab, may Allah be pleased with him, praying on an 'abqari, and it is the zarabi\" (our translation). At-Tabari passes no judgement on the chain, and the wording does not show whether the closing explanation is the witness's own or a later narrator's. In his text it serves one purpose: to show what sort of object people meant when they used the word.",
            "bn": "তাবারী তাঁর সংজ্ঞার পক্ষে আনেন এই দুনিয়ায় দেখা একটি ঘটনা। যে সনদ আবদুল্লাহ ইবন আম্মার পর্যন্ত পৌঁছায়, তা দিয়ে তিনি বর্ণনা করেন: \"আমি উমর ইবনুল খাত্তাব রাদিয়াল্লাহু আনহুকে একটি আবকারীর উপর নামাজ পড়তে দেখেছি, আর সেটাই যারাবী\" (আমাদের অনুবাদ)। সনদটি নিয়ে তাবারী কোনো মন্তব্য করেন না। শেষের ব্যাখ্যাটুকু সাক্ষীর নিজের, নাকি পরের কোনো বর্ণনাকারীর, কথার ধরন থেকে তা বোঝা যায় না। তাঁর লেখায় বর্ণনাটির কাজ একটাই: শব্দটি বলে মানুষ কেমন জিনিস বোঝাত, তা দেখানো।"
          },
          {
            "en": "'Abqari is itself a word of the Garden. It comes in 55:76, and the reflection on that verse follows it through its many glosses, zarabi among them. What this report adds is small. As it tells it, the name the Qur'an gives to carpets in Paradise was also a name for something in this world, a thing a man could stand on to pray. That is a help with the word, and it is all this page takes from the report. It draws no rule about prayer from it, and no detail of the Garden's carpets.",
            "bn": "আবকারী নিজেও জান্নাতের বর্ণনার একটি শব্দ। এটি এসেছে ৫৫:৭৬ আয়াতে, আর সে আয়াতের লেখায় শব্দটির নানা ব্যাখ্যা আছে, যার একটি যারাবী। এই বর্ণনা যা যোগ করে, তা সামান্য। এর ভাষ্যমতে, কুরআন জান্নাতের গালিচাকে যে নামে ডাকে, এই দুনিয়ারও একটি জিনিসের সেই নাম ছিল, যার উপর দাঁড়িয়ে একজন মানুষ নামাজ পড়তে পারতেন। শব্দটি বুঝতে এটুকু সাহায্য করে, আর এ লেখা বর্ণনাটি থেকে শুধু এটুকুই নেয়। এখান থেকে নামাজের কোনো বিধান বা জান্নাতের গালিচার কোনো বিবরণ বের করা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Views on Mabthutha",
          "bn": "মাবসূসাহ নিয়ে চার মত"
        },
        "p": [
          {
            "en": "The second word, mabthutha, is where opinions differ, and al-Qurtubi lays them out one after another. Qatadah says it means spread flat, al-mabsuta; at-Tabari carries the same word from him with a chain. 'Ikrimah says some of them are on top of others. Al-Farra' says it means many. Al-Qutabi says they are dispersed among the sitting places, mutafarriqa fi al-majalis. One participle, then, has been taken to describe how the carpets lie, how they are layered, how many there are, and where they are found.",
            "bn": "মতভেদ দেখা যায় দ্বিতীয় শব্দ মাবসূসাহ নিয়ে। কুরতুবী মতগুলো একে একে সাজিয়ে দেন। কাতাদাহ বলেন, এর মানে বিছিয়ে পাতা, আল-মাবসূতাহ। তাবারীও সনদসহ তাঁর কাছ থেকে একই শব্দ এনেছেন। ইকরিমাহ বলেন, একটির উপর আরেকটি। ফাররা বলেন, এর মানে অনেক। আর কুতাবী বলেন, বসার জায়গাগুলোতে ছড়িয়ে-ছিটিয়ে রাখা, মুতাফাররিকাতুন ফিল মাজালিস। অর্থাৎ একটি শব্দ থেকেই কেউ বুঝেছেন গালিচা কীভাবে পাতা, কেউ বুঝেছেন তার স্তর, কেউ সংখ্যা, আর কেউ তা কোথায় কোথায় আছে।"
          },
          {
            "en": "The pictures differ more than they first seem to. Spread flat gives a floor that is covered. One on another gives depth, rug over rug. Many gives plenty and says nothing of arrangement. Dispersed among the sitting places gives a wide scene, with carpet wherever people might gather. At-Tabari's own wording, many, spread and laid out, takes in the first and the third without discussing the others. Al-Baghawi writes spread flat in his own voice, then records dispersed among the sitting places with qila, it was said, and leaves the two side by side.",
            "bn": "প্রথমে যতটা মনে হয়, ছবিগুলোর তফাত তার চেয়ে বেশি। বিছিয়ে পাতা বললে চোখে ভাসে ঢাকা মেঝে। একটির উপর আরেকটি বললে আসে পুরু ভাব, গালিচার উপর গালিচা। অনেক বললে প্রাচুর্য বোঝায়, সাজানোর ধরন বোঝায় না। আর বসার জায়গায় ছড়ানো বললে দৃশ্যটা বড় হয়ে যায়, মানুষ যেখানেই বসুক সেখানেই গালিচা। তাবারীর নিজের কথা, বহু, ছড়ানো, বিছানো, প্রথম আর তৃতীয় অর্থকে ধরে, বাকি দুটি নিয়ে তিনি কিছু বলেন না। বাগাভী নিজের ভাষায় লেখেন বিছিয়ে পাতা। তারপর কীলা, মানে 'বলা হয়েছে', বলে বসার জায়গায় ছড়ানো অর্থটিও আনেন, আর দুটিকে পাশাপাশি রেখে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Qurtubi's Case for Scattered",
          "bn": "ছড়ানো অর্থে কুরতুবীর যুক্তি"
        },
        "p": [
          {
            "en": "Al-Qurtubi does not stop at listing. Qultu, he writes, I say: this is more correct, so they are many and dispersed. His choice falls on al-Qutabi's view, and he joins al-Farra's to it. His evidence is Qur'anic wording from the same root: wa-baththa fiha min kulli dabba, and He scattered in it every kind of creature, as in 2:164. The animals of the earth are not kept in one corner of it. They are many, and they are found all over. That is his preference; the other views remain with those who held them.",
            "bn": "কুরতুবী শুধু তালিকা দিয়ে থামেন না। তিনি লেখেন কুলতু, আমি বলি: এটাই বেশি সঠিক, তাই সেগুলো অনেক এবং ছড়ানো। তিনি বেছে নেন কুতাবীর মত, আর তার সঙ্গে জুড়ে দেন ফাররার মতটিও। প্রমাণ আনেন একই ধাতুর কুরআনের বাক্য থেকে: ওয়া বাসসা ফীহা মিন কুল্লি দাব্বাহ, আর তিনি তাতে ছড়িয়ে দিয়েছেন সব রকম প্রাণী, যেমন আছে ২:১৬৪ আয়াতে। পৃথিবীর প্রাণীরা এক কোণে জড়ো করা নেই। তারা সংখ্যায় অনেক, আর আছে সব জায়গায়। এটা তাঁর পছন্দের মত। অন্য মতগুলো যাঁদের, তাঁদেরই থাকল।"
          },
          {
            "en": "Two others describe a similar scene without arguing for it. Ibn Kathir says mabthutha means here and there, hahuna wa hahuna, for whoever wishes to sit on them. As-Sa'di says their gatherings are filled with them from every side. One has carpets placed about, each waiting for a guest; the other has sitting places where there is carpet in every direction. Both bring people into the verse. In these two notes the carpets are not a display to be admired from a distance. They are where somebody is going to sit, in company.",
            "bn": "আরও দুজন কাছাকাছি দৃশ্য আঁকেন, তবে যুক্তিতর্কে যান না। ইবন কাসীর বলেন, মাবসূসাহ মানে হাহুনা ওয়া হাহুনা, এখানে আর ওখানে, যে বসতে চায় তার জন্য। সা'দী বলেন, তাদের মজলিসগুলো চারদিক থেকে গালিচায় ভরা। একজনের কথায় গালিচা নানা জায়গায় পাতা, প্রতিটি যেন মেহমানের অপেক্ষায়। অন্যজনের কথায় বসার জায়গার যেদিকেই তাকানো যায়, সেদিকেই গালিচা। দুজনের ব্যাখ্যাতেই আয়াতের ভেতর মানুষ চলে আসে। দূর থেকে দেখে মুগ্ধ হওয়ার জন্য এ গালিচা নয়। এখানে কেউ এসে বসবে, সঙ্গী-সাথি নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Word Moths Also Carry",
          "bn": "পতঙ্গের বেলায়ও একই শব্দ"
        },
        "p": [
          {
            "en": "The root b-th-th comes in nine verses of the Qur'an. Most of them speak of living things spread over the earth, such as the men and women of 4:1 and the creatures of 42:29. In 12:86 it is the grief that Ya'qub (AS) takes to Allah, and in 56:6 it is the dust the mountains become. The participle used here is found in only one other verse, 101:4, where people on that Day are like scattered moths, al-farash al-mabthuth. The feminine form describes these carpets, and the masculine describes those moths.",
            "bn": "ব-স-স ধাতুটি কুরআনের নয়টি আয়াতে এসেছে। বেশিরভাগ জায়গায় কথা হচ্ছে পৃথিবীতে ছড়িয়ে দেওয়া প্রাণ নিয়ে, যেমন ৪:১ আয়াতে নারী-পুরুষ আর ৪২:২৯ আয়াতে জীবজন্তু। ১২:৮৬ আয়াতে এটি সেই দুঃখ, যা ইয়াকুব (আঃ) আল্লাহর কাছে খুলে বলেন। ৫৬:৬ আয়াতে এটি সেই ধুলা, পাহাড় যা হয়ে যাবে। এখানে শব্দটি যে রূপে আছে, তা আর একটিমাত্র আয়াতে পাওয়া যায়, ১০১:৪। সেখানে ওই দিন মানুষ হবে ছড়িয়ে পড়া পতঙ্গের মতো, আল-ফারাশিল মাবসূস। স্ত্রীলিঙ্গ রূপটি এই গালিচার জন্য, পুংলিঙ্গ রূপটি সেই পতঙ্গের জন্য।"
          },
          {
            "en": "No commentary read for this verse sets the two side by side, so this is only a reader's observation. In 101:4 it is people who are scattered, as unsettled as moths. In 88:16 it is the carpets that are scattered, and the people have somewhere to sit. The same word that pictures alarm in one surah pictures welcome in the other. The image of the moths speaks of mankind as a whole, and neither verse tells us where any living person will end. That knowledge is with Allah, and the hope and the fear are both meant for the one reading.",
            "bn": "এ আয়াতের জন্য পড়া কোনো তাফসীর দুটি আয়াতকে পাশাপাশি রাখেনি। তাই এটা কেবল একজন পাঠকের চোখে পড়া কথা। ১০১:৪ আয়াতে ছড়িয়ে আছে মানুষ, পতঙ্গের মতো অস্থির। ৮৮:১৬ আয়াতে ছড়িয়ে আছে গালিচা, আর মানুষ পেয়েছে বসার জায়গা। যে শব্দ এক সূরায় আতঙ্কের ছবি আঁকে, সেই শব্দই অন্য সূরায় আঁকে স্বাগত জানানোর ছবি। পতঙ্গের উপমা গোটা মানবজাতিকে নিয়ে। জীবিত কোনো মানুষের শেষ ঠিকানা কোথায়, দুই আয়াতের কোনোটিই তা বলে না। সে জ্ঞান আল্লাহর কাছে। আশা আর ভয় দুটোই তার জন্য, যে আয়াতটি পড়ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Ibn Kathir Places Beside It",
          "bn": "ইবন কাসীর পাশে যা রাখেন"
        },
        "p": [
          {
            "en": "After explaining the carpets, Ibn Kathir's Arabic tafsir closes the passage with a narration about preparing for Paradise. He takes it from Abu Bakr ibn Abi Dawud, from Usamah ibn Zayd (RA), and notes that Ibn Majah relates it too; it is number 4332 in his Sunan. Ibn Majah gives no grading there, and Ibn Kathir gives none here. It concerns Paradise in general and mentions neither carpets nor this verse. It is named for the reader who wishes to look it up, and nothing on this page is built on it.",
            "bn": "গালিচার ব্যাখ্যার পর ইবন কাসীর তাঁর আরবি তাফসীরে এই অংশ শেষ করেন জান্নাতের জন্য প্রস্তুতি নিয়ে একটি বর্ণনা দিয়ে। তিনি এটি নেন আবু বকর ইবন আবী দাউদ থেকে, উসামাহ ইবন যায়েদ (রাঃ)-এর সূত্রে। সঙ্গে জানান, ইবন মাজাহও এটি বর্ণনা করেছেন। তাঁর সুনানে এর নম্বর ৪৩৩২। সেখানে ইবন মাজাহ কোনো মান বলেননি, এখানে ইবন কাসীরও বলেননি। বর্ণনাটি সাধারণভাবে জান্নাত নিয়ে, তাতে গালিচা বা এই আয়াতের উল্লেখ নেই। যে পাঠক খুঁজে দেখতে চান, তাঁর জন্যই নামটুকু বলা। এ লেখার কোনো কথা এর উপর দাঁড়িয়ে নেই।"
          },
          {
            "en": "None of the commentaries read here gives an occasion of revelation for the verse. What they do give is its place in the passage. Al-Muyassar's paraphrase runs without a break from the faces of the believers, content because of their striving in this world through acts of obedience, down to the many carpets at the end. So the people who will sit here are the people of 88:9, and the reflection on that verse follows the striving itself. The carpets stand at the far end of the same sentence.",
            "bn": "এখানে পড়া কোনো তাফসীর আয়াতটি নাজিলের আলাদা কোনো প্রেক্ষাপট বলে না। তবে পুরো অংশের ভেতর এর জায়গাটা কোথায়, তা তাঁরা দেখান। মুয়াসসারের ব্যাখ্যা একটানা চলে। শুরু মুমিনদের মুখ দিয়ে, দুনিয়ায় আনুগত্যের কাজে চেষ্টা করেছিল বলে যারা আখিরাতে সন্তুষ্ট। শেষ বহু বিছানো গালিচায়। অর্থাৎ এখানে যারা বসবে, তারা ৮৮:৯ আয়াতেরই মানুষ। চেষ্টার কথাটা সে আয়াতের লেখায় আছে। একই বাক্যের এক মাথায় সেই চেষ্টা, আরেক মাথায় এই গালিচা।"
          }
        ]
      },
      {
        "h": {
          "en": "Making Room for Someone Else",
          "bn": "অন্যের জন্য জায়গা করা"
        },
        "p": [
          {
            "en": "Most of us know what it is to look for a place to sit. A late arrival at a gathering scans the room, sees every good spot taken and stays near the door. In Ibn Kathir's short note the carpets are here and there for whoever wishes to sit, and in as-Sa'di's they fill the gatherings on every side. Nobody in that scene needs to hunt for a space. It would be claiming too much to say the verse was sent to teach seating. Still, a person who hopes for such a welcome can offer a little of it now.",
            "bn": "বসার জায়গা খোঁজার অভিজ্ঞতা আমাদের প্রায় সবারই আছে। মজলিসে দেরিতে এসে একজন চারদিকে তাকায়, দেখে ভালো জায়গাগুলো সব ভরা, তারপর দরজার কাছেই থেকে যায়। ইবন কাসীরের ছোট্ট কথায় গালিচা আছে এখানে-ওখানে, যে বসতে চায় তার জন্য। সা'দীর কথায় মজলিস চারদিক থেকে গালিচায় ভরা। সে দৃশ্যে কাউকে জায়গা খুঁজে বেড়াতে হয় না। আয়াতটি বসার আদব শেখাতে নেমেছে, এমন বললে বাড়িয়ে বলা হবে। তবু যে মানুষ এমন অভ্যর্থনার আশা রাখে, সে এখনই তার একটুখানি অন্যকে দিতে পারে।"
          },
          {
            "en": "That may mean unrolling one more mat before the guests arrive, moving along to let someone in, or seeing that the quiet person at the edge has somewhere to sit. It may also mean using the prayer mat at home with more thought. At-Tabari's definition of the word, a rug with a fine pile, is not far from what many of us have at home. The next time a forehead rests on a soft pile, these two words can come to mind, and with them a simple request to Allah for a place in that Garden.",
            "bn": "সেটা হতে পারে মেহমান আসার আগে আরেকটা মাদুর পেতে রাখা, একটু সরে কাউকে বসতে দেওয়া, কিংবা এক পাশে চুপ করে থাকা মানুষটির বসার জায়গা হলো কি না দেখা। হতে পারে ঘরের জায়নামাজটি আরেকটু মন দিয়ে ব্যবহার করা। তাবারী শব্দটির যে সংজ্ঞা দেন, মিহি রোঁয়ার গালিচা, তা আমাদের অনেকের ঘরের জিনিস থেকে খুব দূরের নয়। এরপর যখন নরম রোঁয়ার উপর কপাল রাখবেন, শব্দ দুটি মনে পড়তে পারে। সেই সঙ্গে আল্লাহর কাছে একটা সহজ চাওয়া: ওই জান্নাতে একটু জায়গা।"
          }
        ]
      }
    ]
  },
  "88:17-20": {
    "sections": [
      {
        "h": {
          "en": "From News to Sight",
          "bn": "খবর থেকে চোখের দেখায়"
        },
        "p": [
          {
            "en": "Surah al-Ghashiyah opens in 88:1 with news: has the report of the Overwhelming reached you? Everything up to 88:16 is unseen, the Fire and then a Garden, where 88:12 sets a flowing spring and the list ends on carpets spread out. Then 88:17 turns to something any listener could check: a-fa-la yanzuruna ila-l-ibili kayfa khuliqat, do they not look at the camels, how they were created? The sky, the mountains and the earth follow, one to a verse, in the same mould.",
            "bn": "সূরা গাশিয়া শুরু হয় একটা খবর দিয়ে। ৮৮:১ জিজ্ঞেস করে: আচ্ছন্নকারী সেই ঘটনার খবর কি আপনার কাছে পৌঁছেছে? ৮৮:১৬ পর্যন্ত যা আসে, তার সবই অদেখা: আগুন, তারপর জান্নাত। সেখানে ৮৮:১২ রেখেছে প্রবহমান ঝরনা, আর তালিকা থামে বিছানো গালিচায়। এরপর ৮৮:১৭ ফেরে এমন কিছুর দিকে, যা যে কোনো শ্রোতা নিজেই যাচাই করতে পারে: আফালা ইয়ানযুরূনা ইলাল ইবিলি কাইফা খুলিকাত, তারা কি উটের দিকে তাকায় না, কীভাবে তাকে সৃষ্টি করা হয়েছে? তারপর একই ছাঁচে, এক আয়াতে একটি করে, আসে আকাশ, পাহাড় আর জমিন।"
          },
          {
            "en": "At-Tabari reads the verse as spoken to those who denied Allah's power over what this surah had just described, the punishment prepared for His enemies and the bliss prepared for His friends. Let them look at the camel, he paraphrases, how He created it, subjected it, and made it take up its load while kneeling and then rise with it. He who created that, he says, finds it no hard thing to create what He described in the Garden and the Fire.",
            "bn": "তাবারীর পাঠে আয়াতটি বলা হয়েছে তাদের উদ্দেশে, যারা অস্বীকার করত যে এই সূরা এইমাত্র যা বর্ণনা করল তার উপর আল্লাহর ক্ষমতা আছে: শত্রুদের জন্য তৈরি শাস্তি আর বন্ধুদের জন্য তৈরি নিয়ামত। তাবারীর ভাষ্যে কথাটা দাঁড়ায় এমন: তারা উটের দিকে তাকাক। তিনি কীভাবে তাকে সৃষ্টি করলেন, বশ মানালেন, বসা অবস্থায় বোঝা নিতে আর তা নিয়ে উঠে দাঁড়াতে শেখালেন। তাবারী বলেন, যিনি এটা সৃষ্টি করেছেন, জান্নাত ও জাহান্নামে যা বর্ণনা করেছেন তা সৃষ্টি করা তাঁর জন্য মোটেই কঠিন নয়।"
          },
          {
            "en": "At-Tabari then gives a report from Qatada: when Allah described what is in the Garden, the people of misguidance wondered at it, and Allah revealed this verse; the camel, Qatada adds, was part of the Arabs' living and of what they owned. It is a Successor's explanation, carried as the commentators carry it, and is not presented here as an established occasion of revelation.",
            "bn": "এরপর তাবারী কাতাদার একটি বর্ণনা আনেন। আল্লাহ যখন জান্নাতের বিবরণ দিলেন, পথভ্রষ্টরা তাতে অবাক হল, আর আল্লাহ এ আয়াত নাযিল করলেন। কাতাদা যোগ করেন, উট ছিল আরবদের জীবিকা আর সম্পদের অংশ। এটি একজন তাবেঈর ব্যাখ্যা। তাফসীরকারেরা যেভাবে এনেছেন সেভাবেই এখানে রাখা হল, প্রতিষ্ঠিত শানে নুযূল হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked of Those Who Denied",
          "bn": "প্রশ্নটা অস্বীকারকারীদের কাছে"
        },
        "p": [
          {
            "en": "The Muyassar names them plainly: the disbelievers who deny. As-Sa'di widens the circle, reading the verse as an urging both to those who did not believe the Messenger ﷺ and to other people, to reflect on Allah's creatures that point to His oneness. Ma'arif al-Qur'an makes the denial concrete: they rejected the Hereafter because a body decayed to bones could not, they thought, be put together and raised, and Allah turned their attention, for their guidance, to a few of His signs.",
            "bn": "মুয়াসসার সোজাসুজি নাম বলে: অস্বীকারকারী কাফিররা। সা'দী বৃত্তটা বড় করেন। তাঁর পাঠে আয়াতটি তাগিদ দেয় তাদেরকে, যারা রাসূল ﷺ-কে বিশ্বাস করেনি, আর তাদের বাইরের মানুষকেও, যেন তারা আল্লাহর সেই সৃষ্টিগুলো নিয়ে ভাবে যা তাঁর একত্বের দিকে ইশারা করে। মাআরিফুল কুরআন অস্বীকারটাকে স্পষ্ট করে দেয়। তারা আখিরাত মানত না, কারণ তাদের ধারণায় পচে হাড় হয়ে যাওয়া দেহ আবার জোড়া লাগিয়ে ওঠানো যায় না। তাদের হিদায়াতের জন্যই আল্লাহ তাদের দৃষ্টি ফেরালেন তাঁর কয়েকটি নিদর্শনের দিকে।"
          },
          {
            "en": "This is a description, and it should be read as one. The verses speak of people in the Prophet's time who heard of the Garden and the Fire and refused them, and the commentators name them by what they did. Nothing here licenses contempt for, or any action against, any living person or community. 88:22 itself says that even the Prophet ﷺ is not a controller over them. What the verses do with deniers is invite them to look.",
            "bn": "এটি একটি বর্ণনা, আর বর্ণনা হিসেবেই একে পড়তে হবে। আয়াতগুলো নবী ﷺ-এর যুগের সেই লোকদের কথা বলে, যারা জান্নাত ও জাহান্নামের কথা শুনে তা প্রত্যাখ্যান করেছিল। তাফসীরকারেরা তাদের পরিচয় দেন তাদের কাজ দিয়েই। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়কে তুচ্ছ করার, বা তাদের বিরুদ্ধে কিছু করার কোনো অনুমতি এখানে নেই। ৮৮:২২ নিজেই জানিয়ে দেয়, স্বয়ং নবী ﷺ-ও তাদের উপর জবরদস্তিকারী নন। অস্বীকারকারীদের প্রতি এ আয়াতগুলো যা করে, তা হল তাকিয়ে দেখার আমন্ত্রণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Camel Comes First",
          "bn": "উট কেন সবার আগে"
        },
        "p": [
          {
            "en": "Ibn Kathir calls the camel a wondrous creation with a strange build: extremely strong and hardy, yet it yields to a heavy load and lets a weak leader lead it; it is eaten, its hair is used and its milk is drunk. They were alerted by it, he says, because the camel was the commonest of the Arabs' beasts. Al-Qurtubi gives the same reason for its place: camels were plentiful among the Arabs, and they had not seen elephants.",
            "bn": "ইবন কাসীর উটকে বলেন বিস্ময়কর সৃষ্টি, যার গড়ন অদ্ভুত। শক্তি আর সহ্যক্ষমতায় সে চূড়ান্ত, তবু ভারী বোঝার নিচে নরম হয়ে যায়, দুর্বল চালকের হাতেও চলে। তার গোশত খাওয়া হয়, পশম কাজে লাগে, দুধ পান করা হয়। ইবন কাসীর বলেন, উট দিয়েই তাদের সজাগ করা হয়েছে, কারণ আরবদের পশুর মধ্যে উটই ছিল সবচেয়ে বেশি। উট কেন আগে, তার একই কারণ দেন কুরতুবী: আরবদের মধ্যে উট ছিল প্রচুর, আর হাতি তারা দেখেনি।"
          },
          {
            "en": "Al-Qurtubi then names the wonder. Allah alerted them to a great creature that He had made submissive to a small creature, who leads it, makes it kneel and makes it rise, and loads the heavy burden on it while it kneels, so that it rises under the weight; nothing else among the animals, he says, does that. A great creature subjected to a small creature, in his reading, points them to His oneness and the greatness of His power.",
            "bn": "এরপর কুরতুবী বিস্ময়টার নাম বলেন। আল্লাহ তাদের দৃষ্টি দিলেন এক বিশাল সৃষ্টির দিকে, যাকে তিনি বশ করে দিয়েছেন ছোট্ট এক সৃষ্টির হাতে। ছোটজন তাকে টেনে নেয়, বসায়, ওঠায়। বসা অবস্থায় তার পিঠে ভারী বোঝা চাপায়, আর সে সেই ভার নিয়ে উঠে দাঁড়ায়। কুরতুবী বলেন, আর কোনো প্রাণী এমনটা করে না। তাঁর পাঠে ছোটর হাতে বড়র এই বশ্যতা তাদের দেখিয়ে দেয় আল্লাহর একত্ব আর তাঁর ক্ষমতার বিশালতা।"
          },
          {
            "en": "Al-Baghawi lists what others said. Muqatil said they had never seen a beast greater than it, and only a rare few had seen an elephant; al-Kalbi said it rises with its load while kneeling. Al-Hasan, told that the elephant was the greater wonder, answered that the Arabs were far from the elephant, whose back is not ridden, whose flesh is not eaten and whose milk is not drawn, while the camel eats date-stones and fodder and gives milk.",
            "bn": "বাগাভী অন্যদের মতগুলো সাজিয়ে দেন। মুকাতিল বলেন, উটের চেয়ে বড় কোনো পশু তারা কখনো দেখেনি, আর হাতি দেখেছিল তাদের মধ্যে হাতে গোনা কয়েকজন। কালবী বলেন, উট বসা অবস্থায় বোঝা নিয়ে উঠে দাঁড়ায়। হাসানকে বলা হয়েছিল, হাতিই তো বড় বিস্ময়। তিনি জবাব দেন, হাতি আরবদের থেকে অনেক দূরের জিনিস। তার পিঠে চড়া যায় না, গোশত খাওয়া যায় না, দুধ দোহানো যায় না। আর উট খেজুরের আঁটি আর শুকনো ঘাস খেয়ে দুধ দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Ships of the Dry Land",
          "bn": "শুকনো ডাঙার জাহাজ"
        },
        "p": [
          {
            "en": "Al-Qurtubi adds that when Allah willed camels to be the ships of the dry land, He made them patient under thirst, so that the gap between their waterings can reach the tenth day and beyond, and made them graze on whatever grows in the wilds and waterless tracts, which other beasts will not graze. He also cites al-Mawardi: a herd animal serves in four ways, for milk, riding, eating and carrying, and the camel combines all four.",
            "bn": "কুরতুবী যোগ করেন, আল্লাহ যখন চাইলেন উট হবে শুকনো ডাঙার জাহাজ, তখন তাকে পিপাসা সইবার ধৈর্য দিলেন। দুই বার পানি খাওয়ার মাঝের ফাঁক দশম দিন ছাড়িয়েও যেতে পারে। আর তাকে এমন সব কিছু চরে খেতে দিলেন যা মরুভূমি আর পানিহীন প্রান্তরে জন্মায়, অথচ অন্য পশু তা মুখে তোলে না। তিনি মাওয়ার্দীর কথাও আনেন: গৃহপালিত পশু কাজে লাগে চারটি উপায়ে, দুধ, সওয়ারি, গোশত আর বোঝা বহন। উট এই চারটিকেই একসাথে ধারণ করে।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the four signs as suited to desert Arabs on the move. Of the camel it says that even a poor Bedouin can keep so large an animal, since let loose it finds its own food, with a long neck for high branches; that it kneels so riders can mount without a ladder, carries large loads, travels through the night, and is so obedient that a little child can lead it.",
            "bn": "মাআরিফুল কুরআনের পাঠে চারটি নিদর্শন বেছে নেওয়া হয়েছে মরুর পথচলা আরবদের অবস্থার সাথে মিলিয়ে। উট সম্পর্কে সেখানে বলা হয়েছে, এত বড় প্রাণী গরিব বেদুইনও পুষতে পারে, কারণ ছেড়ে দিলে সে নিজের খাবার নিজেই জোগাড় করে, আর লম্বা গলায় উঁচু ডাল পর্যন্ত নাগাল পায়। সে বসে পড়ে, ফলে সওয়ারির সিঁড়ি লাগে না। বড় বোঝা বয়, সারা রাত পথ চলে। আর এতই বাধ্য যে ছোট একটা শিশুও তাকে টেনে নিয়ে যেতে পারে।"
          },
          {
            "en": "Al-Qurtubi records al-Qushayri's view that the camel came first, that had something else come first it would have been just as sound, and that this is not a place to seek some particular wisdom. Another explanation, which al-Qurtubi gives from Qatada and Muqatil, ties the camel to 88:13: told of raised couches, they asked how they would climb them, and were shown a camel that kneels to be loaded and then rises, as those couches lower and rise.",
            "bn": "কুরতুবী কুশাইরীর মত উল্লেখ করেন: উট আগে এসেছে, অন্য কিছু আগে এলেও তা সমান সঠিক হত, আর এটা এমন জায়গা নয় যেখানে বিশেষ কোনো হিকমত খুঁজতে হবে। আরেকটি ব্যাখ্যা কুরতুবী আনেন কাতাদা ও মুকাতিলের সূত্রে, যা উটকে ৮৮:১৩-এর সাথে জুড়ে দেয়। উঁচু আসনের কথা শুনে তারা জিজ্ঞেস করেছিল, ওতে চড়ব কীভাবে? তখন তাদের দেখানো হল উট, যে বোঝা নিতে বসে পড়ে, তারপর উঠে দাঁড়ায়। সেই আসনগুলোও তেমনি নিচু হয়, তারপর আবার ওঠে।"
          }
        ]
      },
      {
        "h": {
          "en": "Camels, or Rain Clouds?",
          "bn": "উট, না কি বৃষ্টির মেঘ?"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a second reading of al-ibil itself, with its critics. Al-Mubarrad said it means great masses of cloud here. Ath-Tha'labi mentioned clouds as something said and added that he found no basis for it in the books of the imams. Al-Qurtubi answers that al-Asma'i reported it from Abu 'Amr: whoever reads the word light, al-ibil, means the camel, and whoever reads it doubled, al-ibill, means the clouds that carry water and rain.",
            "bn": "কুরতুবী আল-ইবিল শব্দটিরই আরেকটি পাঠ উল্লেখ করেন, সমালোচনাসহ। মুবাররাদ বলেছেন, এখানে এর অর্থ মেঘের বিশাল খণ্ড। সা'লাবী মেঘের কথাটা 'বলা হয়' হিসেবে এনে যোগ করেছেন, ইমামদের কিতাবে এর কোনো ভিত্তি তিনি পাননি। কুরতুবী জবাব দেন, আসমাঈ এটি আবূ আমরের সূত্রে বর্ণনা করেছেন: যে শব্দটি হালকা করে পড়ে, আল-ইবিল, সে উট বোঝায়। আর যে তাশদীদ দিয়ে পড়ে, আল-ইবিল্ল, সে বোঝায় পানি আর বৃষ্টি বয়ে আনা মেঘ।"
          },
          {
            "en": "Al-Mawardi, also in al-Qurtubi, sets the two views side by side. The first, which he calls the more apparent and better known, is the camels of the herds; the second is the clouds, meant for the signs of His power in them and their benefit to all creatures. The article reports both and leaves the weighing to the scholars. Al-Qurtubi adds that al-ibil has no singular from its own letters and is treated as feminine, and its plural is abal.",
            "bn": "কুরতুবীর তাফসীরেই মাওয়ার্দী দুটি মত পাশাপাশি রাখেন। প্রথমটি, যাকে তিনি বেশি স্পষ্ট ও বেশি প্রসিদ্ধ বলেন, তা হল পালের উট। দ্বিতীয়টি মেঘ, যার উদ্দেশ্য মেঘের ভেতরে আল্লাহর ক্ষমতার নিদর্শন আর সব সৃষ্টির জন্য তার উপকার। এই লেখা দুটি মতই তুলে ধরে, কোনটি ভারী, সে বিচার আলিমদের হাতেই ছেড়ে দেয়। কুরতুবী আরও জানান, আল-ইবিল শব্দের নিজস্ব অক্ষর থেকে কোনো একবচন নেই, শব্দটি স্ত্রীলিঙ্গ ধরা হয়, আর এর বহুবচন আবাল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sky Raised, Mountains Set",
          "bn": "উঁচু আকাশ, গাঁথা পাহাড়"
        },
        "p": [
          {
            "en": "For 88:18, Ibn Kathir explains rufi'at as how Allah raised it from the earth in this immense raising, and sets beside it 50:6: have they not looked at the sky above them, how We built it and adorned it, and it has no rifts? Al-Baghawi glosses it as raised from the earth without pillars, so that nothing reaches it; al-Qurtubi gives both glosses. At-Tabari asks them to see who raised it: He who told them what He has prepared for His friends and His enemies.",
            "bn": "৮৮:১৮-এর রুফিআত শব্দের ব্যাখ্যায় ইবন কাসীর বলেন, আল্লাহ কীভাবে একে জমিন থেকে এত বিশাল উচ্চতায় তুলেছেন। পাশে তিনি রাখেন ৫০:৬: তারা কি তাদের উপরের আকাশের দিকে তাকায় না, আমি কীভাবে তা বানিয়েছি, সাজিয়েছি, আর তাতে কোনো ফাটল নেই? বাগাভীর ব্যাখ্যায় আকাশ জমিন থেকে তোলা হয়েছে খুঁটি ছাড়া, ফলে কোনো কিছু তার নাগাল পায় না। কুরতুবীও দুটি ব্যাখ্যাই দেন। তাবারী বলেন, তারা দেখুক কে একে তুলেছেন: তিনিই, যিনি জানিয়েছেন বন্ধুদের ও শত্রুদের জন্য কী তৈরি রেখেছেন।"
          },
          {
            "en": "For 88:19, at-Tabari explains nusibat as set up standing, not toppling to spread flat on the earth, fixed and never leaving their place. Ibn Kathir says they were made firm and anchored so that the earth would not sway with its people, with benefits and minerals placed in them; al-Qurtubi cites 21:31 for the same. Qatada, in at-Tabari, adds a climber's picture: you climb a hard mountain most of the day and at its top find gushing springs and hanging fruit that no hand planted.",
            "bn": "৮৮:১৯-এর নুসিবাত শব্দের ব্যাখ্যায় তাবারী বলেন, পাহাড়কে দাঁড় করিয়ে রাখা হয়েছে। সে ধসে পড়ে জমিনে ছড়িয়ে যায় না, নিজের জায়গায় অটল থাকে, কখনো সরে না। ইবন কাসীর বলেন, পাহাড়কে মজবুত করে গেড়ে দেওয়া হয়েছে যেন জমিন তার বাসিন্দাদের নিয়ে দুলে না ওঠে, আর তার ভেতরে রাখা হয়েছে নানা উপকার ও খনিজ। কুরতুবী একই কথায় ২১:৩১ উদ্ধৃত করেন। তাবারীর তাফসীরে কাতাদা যোগ করেন এক আরোহীর ছবি: সারা দিন শক্ত পাহাড় বেয়ে উঠে চূড়ায় পৌঁছে আপনি পাবেন উপচে পড়া ঝরনা আর ঝুলে থাকা ফল, যা কোনো হাত লাগায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "How the Earth Was Spread",
          "bn": "জমিন যেভাবে বিছানো হল"
        },
        "p": [
          {
            "en": "For 88:20 the glosses agree. At-Tabari says sutihat means spread out, noting that a mountain is called musattah when its top is level. Ibn Kathir says spread, extended and made smooth; the Muyassar, spread out and made level. As-Sa'di says stretched wide and made easy, so that creatures can settle on it, plough and plant it, build on it and travel its roads. Qatada, in at-Tabari, draws the point: is not He who created this able to create what He wills in the Garden?",
            "bn": "৮৮:২০-এর ব্যাখ্যায় সবাই একমত। তাবারী বলেন, সুতিহাত মানে বিছিয়ে দেওয়া হয়েছে। তিনি শব্দের ব্যবহারও দেখান: যে পাহাড়ের চূড়া সমতল, তাকে বলা হয় মুসাত্তাহ। ইবন কাসীর বলেন, বিছানো, প্রসারিত আর মসৃণ করা। মুয়াসসার বলে, বিছিয়ে সমান করে দেওয়া। সা'দী বলেন, জমিনকে বহু দূর পর্যন্ত মেলে দেওয়া হয়েছে আর সহজ করা হয়েছে, যেন সৃষ্টিজীব তার পিঠে থিতু হতে পারে, চাষ করতে ও গাছ লাগাতে পারে, ঘর বানাতে আর পথ চলতে পারে। তাবারীর তাফসীরে কাতাদা কথাটা টেনে আনেন: যিনি এটা সৃষ্টি করেছেন, তিনি কি জান্নাতে যা ইচ্ছা সৃষ্টি করতে সক্ষম নন?"
          },
          {
            "en": "As-Sa'di raises the question of shape in his own name. Its being spread out, he writes, does not conflict with its being a round sphere, which he says transmitted texts, reason, sense and observation all indicate; spreading conflicts with roundness only in a very small body, while one as vast as the earth is round and spread at once. That is as-Sa'di's discussion. The verse, and the other commentators here, speak of the earth only as spread out.",
            "bn": "আকৃতির প্রশ্নটা সা'দী তোলেন নিজের নামে। তিনি লেখেন, জমিন বিছানো হওয়ার সাথে গোলাকার হওয়ার কোনো বিরোধ নেই। তাঁর মতে বর্ণনা, যুক্তি, ইন্দ্রিয় আর পর্যবেক্ষণ সবই এর গোলাকার হওয়ার দিকে ইঙ্গিত করে। খুব ছোট কোনো বস্তুকে বিছালে তবেই তার গোলভাব আর থাকে না। জমিনের মতো বিশাল বস্তু একই সাথে গোলও, বিছানোও। এটি সা'দীর নিজস্ব আলোচনা। আয়াতটি আর এখানে আনা অন্য তাফসীরকারেরা জমিনের কথা বলেন কেবল বিছানো হিসেবেই।"
          },
          {
            "en": "Al-Qurtubi also records how the verbs were read. Anas (RA) reported praying behind Ali (RA), who read khalaqtu, rafa'tu, nasabtu, satahtu, in the first person, the pronoun referring to Allah and the object understood: I created it, and so on. Al-Qurtubi names Ibn as-Samayfa' and Abu al-'Aliya as reading likewise, and al-Hasan and others as reading suttihat with a doubled t, while the body of reciters read sutihat.",
            "bn": "ক্রিয়াগুলো কীভাবে পড়া হয়েছে, কুরতুবী তাও লিখে রাখেন। আনাস (রাঃ) বলেন, তিনি আলী (রাঃ)-এর পেছনে নামায পড়েছিলেন, আর আলী (রাঃ) পড়েছিলেন খালাকতু, রাফা'তু, নাসাবতু, সাতাহতু, উত্তম পুরুষে। সর্বনাম আল্লাহর দিকে ফেরে, কর্ম উহ্য: আমি তাকে সৃষ্টি করেছি, এভাবে বাকিগুলোও। কুরতুবী জানান, ইবনুস সামাইফা' ও আবুল আলিয়াও এভাবে পড়তেন। হাসান ও আরও কয়েকজন পড়েছেন সুত্তিহাত, ত্বা-তে তাশদীদ দিয়ে। আর কারীদের সাধারণ জামাআত পড়েছেন সুতিহাত।"
          }
        ]
      },
      {
        "h": {
          "en": "What a Rider Sees",
          "bn": "সওয়ারির চোখে যা পড়ে"
        },
        "p": [
          {
            "en": "Ibn Kathir says the Bedouin is directed to reason from what he witnesses: the camel he rides, the sky over his head, the mountain facing him and the earth beneath him, all pointing to their Maker as the Lord, the Creator and Owner, the God besides whom none deserves worship. Al-Baghawi gives Ibn 'Abbas (RA), through 'Ata': could anyone but Me create the like of the camel, raise the like of the sky, set up the like of the mountains, or spread the like of the earth?",
            "bn": "ইবন কাসীর বলেন, বেদুইনকে বলা হচ্ছে নিজের চোখে যা দেখে তা থেকে যুক্তি টানতে: যে উটে সে চড়ে, মাথার উপরের আকাশ, সামনের পাহাড়, পায়ের নিচের জমিন। সবই দেখিয়ে দেয় এগুলোর স্রষ্টা রব, সৃষ্টিকর্তা ও মালিক, আর তিনিই সেই ইলাহ যিনি ছাড়া কেউ ইবাদতের যোগ্য নয়। বাগাভী আতার সূত্রে ইবন আব্বাস (রাঃ)-এর কথা আনেন: আমি ছাড়া কেউ কি উটের মতো সৃষ্টি করতে পারে, আকাশের মতো কিছু তুলতে পারে, পাহাড়ের মতো কিছু দাঁড় করাতে পারে, কিংবা জমিনের মতো কিছু বিছাতে পারে?"
          },
          {
            "en": "Ibn Kathir then attaches a hadith, saying these are the very things the bedouin Dimam ibn Tha'laba swore by, and that Muslim recorded it. In Sahih Muslim (12), Anas ibn Malik (RA) relates that they had been forbidden to ask the Prophet ﷺ about things, and were glad when a sensible man of the desert came to ask while they listened. Such a man came and said the Prophet's messenger had told them that Allah had sent him, and was told: \"He told the truth.\"",
            "bn": "এরপর ইবন কাসীর একটি হাদীস জুড়ে দেন। তিনি বলেন, বেদুইন দিমাম ইবন সা'লাবা ঠিক এই জিনিসগুলোরই কসম খেয়েছিলেন, আর মুসলিম হাদীসটি বর্ণনা করেছেন। সহীহ মুসলিমে (১২) আনাস ইবন মালিক (রাঃ) জানান, নবী ﷺ-কে নানা বিষয়ে প্রশ্ন করতে তাঁদের নিষেধ করা হয়েছিল। তাই মরুভূমির কোনো বুদ্ধিমান লোক এসে প্রশ্ন করলে আর তাঁরা বসে শুনলে তাঁদের ভালো লাগত। এমন একজন এসে বলল, আপনার দূত আমাদের জানিয়েছেন যে আল্লাহ আপনাকে পাঠিয়েছেন। নবী ﷺ বললেন: \"সে সত্য বলেছে।\""
          },
          {
            "en": "The exchange then runs, in the English rendering of Muslim: \"He said: Who created the heaven? He replied: Allah. He said: Who created the earth? He replied: Allah. He said: Who raised these mountains and who created in them whatever is created there? He replied: Allah. Upon this he remarked: By Him Who created the heaven and created the earth and raised mountains thereupon, has Allah sent you? He said: Yes.\" He asked in the same way about prayer, zakat, the Ramadan fast and Hajj. Muslim gives it no separate grading.",
            "bn": "এরপর কথোপকথনটা চলে এভাবে: \"সে বলল, আকাশ কে সৃষ্টি করেছেন? তিনি বললেন, আল্লাহ। সে বলল, জমিন কে সৃষ্টি করেছেন? তিনি বললেন, আল্লাহ। সে বলল, এই পাহাড়গুলো কে দাঁড় করিয়েছেন, আর এগুলোর মধ্যে যা কিছু রেখেছেন তা কে রেখেছেন? তিনি বললেন, আল্লাহ। তখন সে বলল, যিনি আকাশ সৃষ্টি করেছেন, জমিন সৃষ্টি করেছেন আর এই পাহাড়গুলো দাঁড় করিয়েছেন, তাঁর কসম, আল্লাহই কি আপনাকে পাঠিয়েছেন? তিনি বললেন, হ্যাঁ।\" এরপর সে একইভাবে নামায, যাকাত, রমযানের রোযা আর হজ সম্পর্কে জিজ্ঞেস করে। মুসলিম এর জন্য আলাদা কোনো মান উল্লেখ করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Only One Who Reminds",
          "bn": "কেবল একজন উপদেশদাতা"
        },
        "p": [
          {
            "en": "Then 88:21 and 88:22 turn to the Prophet ﷺ: so remind, you are only one who reminds; you are not a controller over them. Ibn Kathir paraphrases it as remind people with what you were sent with, and sets beside it 13:40: your duty is only to convey, and on Us is the reckoning. He reports Ibn 'Abbas (RA), Mujahid and others: you are not a dictator over them, meaning you cannot create faith in their hearts. The looking itself is left to each listener.",
            "bn": "এরপর ৮৮:২১ ও ৮৮:২২ ফেরে নবী ﷺ-এর দিকে: কাজেই উপদেশ দিন, আপনি তো কেবল একজন উপদেশদাতা; আপনি তাদের উপর জবরদস্তিকারী নন। ইবন কাসীরের ব্যাখ্যায় এর অর্থ, যা নিয়ে আপনাকে পাঠানো হয়েছে তা দিয়ে মানুষকে স্মরণ করিয়ে দিন। পাশে তিনি রাখেন ১৩:৪০: আপনার দায়িত্ব কেবল পৌঁছে দেওয়া, আর হিসাব নেওয়া আমার কাজ। তিনি ইবন আব্বাস (রাঃ), মুজাহিদ ও অন্যদের কথা আনেন: আপনি তাদের উপর স্বেচ্ছাচারী শাসক নন, অর্থাৎ তাদের অন্তরে ঈমান সৃষ্টি করা আপনার সাধ্যে নেই। তাকিয়ে দেখার কাজটা তাই প্রত্যেক শ্রোতার নিজের।"
          }
        ]
      }
    ]
  },
  "88:23": {
    "sections": [
      {
        "h": {
          "en": "Four Words After a Comfort",
          "bn": "সান্ত্বনার পরে চার শব্দ"
        },
        "p": [
          {
            "en": "Illa man tawalla wa kafara: except whoever turns away and disbelieves. These four Arabic words follow directly on 88:21 and 88:22, where the Prophet ﷺ is told: so remind, you are only one who reminds; you are not a controller over them. The surah moves from what can be seen to what the Messenger is charged with, and where that charge stops. This verse is the hinge between the charge and the closing lines on punishment, return and reckoning in 88:24 to 88:26.",
            "bn": "ইল্লা মান তাওয়াল্লা ওয়া কাফার: তবে যে মুখ ফিরিয়ে নেয় ও কুফরি করে। আরবিতে মাত্র চারটি শব্দ। এর ঠিক আগে ৮৮:২১ ও ৮৮:২২ আয়াতে নবী ﷺ-কে বলা হয়েছে: তুমি উপদেশ দাও, তুমি তো কেবল একজন উপদেশদাতা; তুমি তাদের ওপর জবরদস্তিকারী নও। সূরা এবার চোখে দেখার জিনিস ছেড়ে এসেছে রাসূলের দায়িত্বের কথায়, আর সেই দায়িত্ব কোথায় গিয়ে থামে সে কথায়। এই আয়াত সেই দায়িত্ব আর শেষের আয়াতগুলোর মাঝখানের কবজা। শেষের আয়াতগুলো, অর্থাৎ ৮৮:২৪ থেকে ৮৮:২৬, কথা বলে শাস্তি, ফিরে যাওয়া আর হিসাব নিয়ে।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the close of the surah as comfort for the Prophet ﷺ: he is a preacher who must keep preaching and need not worry beyond that, for it is Allah who will call the unbelievers to account. Al-Baghawi glosses this verse as whoever turns away and disbelieves after the reminding, and the Muyassar as whoever turned from the reminder and the admonition and persisted in disbelief. On these glosses the verse does not describe someone who never heard anything. It describes a response to a reminder that actually arrived.",
            "bn": "মাআরিফুল কুরআনের চোখে সূরার এই শেষাংশ নবী ﷺ-এর জন্য সান্ত্বনা। তিনি একজন প্রচারক, প্রচার চালিয়ে যাওয়াই তাঁর কাজ, এর বাইরে দুশ্চিন্তার কিছু নেই। অবিশ্বাসীদের ডেকে হিসাব নেবেন আল্লাহ নিজে। বাগাভী আয়াতটির ব্যাখ্যা দেন এভাবে: উপদেশ পৌঁছানোর পরও যে মুখ ফিরিয়ে নেয় ও কুফরি করে। মুয়াসসার বলে: যে উপদেশ আর নসিহত থেকে মুখ ফিরিয়েছে এবং কুফরিতে অটল থেকেছে। এই ব্যাখ্যাগুলো ধরলে আয়াতটি এমন কারও কথা বলছে না, যে কখনো কিছু শোনেনি। বলছে এমন এক সাড়ার কথা, যা এসেছে সত্যিই পৌঁছে যাওয়া উপদেশের জবাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Except, or Rather But?",
          "bn": "ব্যতিক্রম, নাকি 'তবে'?"
        },
        "p": [
          {
            "en": "The first question is grammatical: what does illa, except, cut out, and from what? Al-Qurtubi and al-Baghawi both call it istithna' munqati', a disconnected exception, one whose excepted case does not belong to the group named before it. Each then restates the verse with lakin, but: but whoever turns away from the admonition and the reminding, in al-Qurtubi's words; but whoever turns away and disbelieves after the reminding, in al-Baghawi's. As-Sa'di and the Muyassar use the same lakin without naming the term.",
            "bn": "প্রথম প্রশ্নটা ব্যাকরণের। ইল্লা, অর্থাৎ 'তবে' বা 'ছাড়া', কাকে বাদ দিচ্ছে, আর কোন দল থেকে? কুরতুবী ও বাগাভী দুজনেই একে বলেন ইস্তিসনা মুনকাতি, বিচ্ছিন্ন ব্যতিক্রম। এমন ব্যতিক্রমে যাকে বাদ দেওয়া হয়, সে আগের দলের অংশই নয়। দুজনেই এরপর আয়াতটা নতুন করে বলেন 'লাকিন' দিয়ে, যার মানে 'কিন্তু'। কুরতুবীর ভাষায়: কিন্তু যে নসিহত আর উপদেশ থেকে মুখ ফিরিয়ে নেয়। বাগাভীর ভাষায়: কিন্তু উপদেশ পৌঁছানোর পর যে মুখ ফিরিয়ে নেয় ও কুফরি করে। সা'দী ও মুয়াসসারও পরিভাষার নাম না নিয়ে একই লাকিন ব্যবহার করেন।"
          },
          {
            "en": "On this reading the verse removes no one from the Prophet's ﷺ duty to remind, nor from the statement that he is no controller. It opens a new thought: as for the one who turns away, Allah will punish him. In his comment on the next verse, al-Qurtubi offers as evidence for this interpretation, dalil hadha at-ta'wil, the reading of Ibn Mas'ud (RA): illa man tawalla wa kafara fa-innahu yu'adhdhibuhu Allah, with an added fa-innahu, so that it runs, whoever turns away and disbelieves, Allah will punish him. Only then, under it is said, does he turn to the view that the exception is connected.",
            "bn": "এভাবে পড়লে আয়াতটি কাউকে নবী ﷺ-এর উপদেশ দেওয়ার দায়িত্ব থেকে বাদ দেয় না, 'তুমি জবরদস্তিকারী নও' কথাটা থেকেও না। বরং নতুন একটা কথা শুরু করে: আর যে মুখ ফিরিয়ে নেয়, আল্লাহ তাকে শাস্তি দেবেন। পরের আয়াতের আলোচনায় কুরতুবী এই ব্যাখ্যার দলিল হিসেবে ইবন মাসউদ (রাঃ)-এর কিরাআত আনেন: ইল্লা মান তাওয়াল্লা ওয়া কাফারা ফাইন্নাহু ইউআযযিবুহুল্লাহ। এখানে বাড়তি আছে 'ফাইন্নাহু', ফলে অর্থ দাঁড়ায়: যে মুখ ফিরিয়ে নেয় ও কুফরি করে, আল্লাহ অবশ্যই তাকে শাস্তি দেবেন। এর পরেই কেবল তিনি 'বলা হয়' কথাটি দিয়ে সেই মতের দিকে যান, যেখানে ব্যতিক্রমটি সংযুক্ত।"
          },
          {
            "en": "Al-Qurtubi also reports that Ibn 'Abbas (RA) and Qatada read ala in place of illa, an opening particle that calls for attention. Read that way, man becomes conditional, whoever, and its answer is the next verse: whoever turns away and disbelieves, Allah will punish him. The grammar changes, but on each of these readings the warning falls on whoever turns away.",
            "bn": "কুরতুবী আরও জানান, ইবন আব্বাস (রাঃ) ও কাতাদা ইল্লা-র জায়গায় পড়েছেন 'আলা', যা মনোযোগ টানতে বাক্যের শুরুতে বসে। এভাবে পড়লে 'মান' হয়ে যায় শর্তবাচক, অর্থাৎ 'যে-ই'। আর তার জবাব পরের আয়াত: যে-ই মুখ ফিরিয়ে নেয় ও কুফরি করে, আল্লাহ তাকে শাস্তি দেবেন। বাক্যের গঠন এতে বদলায়। কিন্তু এর কোনো পাঠেই সতর্কবাণী মুখ ফেরানো মানুষটির ওপর থেকে সরে না।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari Leaves Two Roads",
          "bn": "তাবারীর রেখে যাওয়া দুই পথ"
        },
        "p": [
          {
            "en": "At-Tabari does not choose. The words, he says, point in two directions. In the first, the exception is taken from those the Prophet ﷺ was to remind: remind your people, O Muhammad, except whoever of them turns away from you, shuns the signs of Allah and so disbelieves. Illa then cuts someone out of the reminding, even though the reminded were never named in the verse. He compares it to saying: he went and called, except the one whose answer could not be hoped for, meaning he called the people except that one.",
            "bn": "তাবারী কোনো একটি বেছে নেন না। তাঁর ভাষায়, শব্দগুলো দুই দিকে যেতে পারে। প্রথম পথে ব্যতিক্রমটি নেওয়া হয়েছে তাদের মধ্য থেকে, যাদের উপদেশ দেওয়ার কথা নবী ﷺ-কে বলা হয়েছে। অর্থ দাঁড়ায়: হে মুহাম্মাদ, তোমার কওমকে উপদেশ দাও, তবে তাদের মধ্যে যে তোমার থেকে মুখ ফিরিয়ে নেয়, আল্লাহর আয়াত এড়িয়ে চলে আর এভাবে কুফরি করে, সে বাদে। তাহলে ইল্লা কাউকে উপদেশের আওতা থেকে বাদ দিচ্ছে, যদিও আয়াতে উপদেশপ্রাপ্তদের নাম আলাদা করে বলা হয়নি। তাবারী তুলনা দেন এমন এক কথার সঙ্গে: লোকটি গিয়ে ডাকল, তবে যার সাড়া দেওয়ার আশা নেই তাকে ছাড়া। মানে, সে সবাইকে ডাকল, শুধু ওই একজনকে বাদ দিয়ে।"
          },
          {
            "en": "In the second, the exception is cut off from what precedes: you are not a controller over them; but whoever turns away and disbelieves, Allah will punish him. At-Tabari then supplies a test. A disconnected exception is one with which inna sits well; if inna fits, the exception is disconnected, and if it does not, the exception is connected and sound, as in: the people travelled except Zayd. He sets out both roads and leaves them standing. The fa-innahu of Ibn Mas'ud's reading, as al-Qurtubi relays it, contains the very particle on which at-Tabari's test turns.",
            "bn": "দ্বিতীয় পথে ব্যতিক্রমটি আগের কথা থেকে বিচ্ছিন্ন। অর্থ: তুমি তাদের ওপর জবরদস্তিকারী নও; কিন্তু যে মুখ ফিরিয়ে নেয় ও কুফরি করে, আল্লাহ তাকে শাস্তি দেবেন। এরপর তাবারী একটা পরীক্ষাও বাতলে দেন। বিচ্ছিন্ন ব্যতিক্রমের সঙ্গে 'ইন্না' শব্দটি মানিয়ে যায়। মানিয়ে গেলে ব্যতিক্রমটি বিচ্ছিন্ন। না মানালে সেটি সংযুক্ত ও যথার্থ ব্যতিক্রম, যেমন: লোকেরা রওনা হলো, যায়দ ছাড়া। দুটি পথই তিনি তুলে ধরেন, কোনোটিকে বাতিল করেন না। লক্ষ করার মতো ব্যাপার হলো, কুরতুবীর উদ্ধৃত ইবন মাসউদ (রাঃ)-এর কিরাআতের 'ফাইন্নাহু'-তে ঠিক সেই শব্দটিই আছে, যার ওপর তাবারীর পরীক্ষা দাঁড়িয়ে।"
          },
          {
            "en": "Al-Qurtubi records a third attachment under it is said: the exception is connected, but to the words just before it. The meaning becomes: you are not set in control over them, except over whoever turns away and disbelieves, for over him you are given authority through jihad, and Allah will afterwards punish him with the greatest punishment. Al-Qurtubi adds that on this reckoning there is no abrogation in the verse. That remark leads to the question of 88:22.",
            "bn": "কুরতুবী 'বলা হয়' কথাটি দিয়ে তৃতীয় আরেকটি সংযোগের কথা লেখেন। এ মতে ব্যতিক্রমটি সংযুক্ত, তবে ঠিক আগের কথাটির সঙ্গে। অর্থ দাঁড়ায়: তুমি তাদের ওপর কর্তৃত্বশীল নও, তবে যে মুখ ফিরিয়ে নেয় ও কুফরি করে তার ওপর ছাড়া। কারণ তার ওপর তোমাকে জিহাদের মাধ্যমে কর্তৃত্ব দেওয়া হয়েছে, আর এরপর আল্লাহ তাকে মহাশাস্তি দেবেন। কুরতুবী যোগ করেন, এই হিসাবে আয়াতে কোনো নাসখ বা রহিতকরণ নেই। এই মন্তব্য আমাদের নিয়ে যায় ৮৮:২২ আয়াতের প্রশ্নে।"
          }
        ]
      },
      {
        "h": {
          "en": "Was the Controller Clause Lifted?",
          "bn": "'জবরদস্তিকারী নও' কি রহিত?"
        },
        "p": [
          {
            "en": "Lasta 'alayhim bi-musaytir: you are not a controller over them. At-Tabari glosses it as you are not set over them with power, nor a tyrant who drives them to what you want; leave them to Me and to My judgement. He reports from Ibn 'Abbas (RA) and Mujahid: not a tyrant, jabbar, and from Qatada: leave My servants to Me. Ibn Kathir adds from Ibn Zayd: it is not you who forces them to believe. As-Sa'di reads it as not appointed over their deeds; once you have done your part, no blame falls on you.",
            "bn": "লাসতা আলাইহিম বিমুসাইতির: তুমি তাদের ওপর জবরদস্তিকারী নও। তাবারী এর ব্যাখ্যা দেন এভাবে: তুমি তাদের ওপর ক্ষমতা দিয়ে বসানো কেউ নও, এমন জবরদস্তিকারীও নও যে নিজের ইচ্ছামতো তাদের চালাবে। তাদের আমার হাতে ছেড়ে দাও, আমার ফয়সালার হাতে। ইবন আব্বাস (রাঃ) ও মুজাহিদ থেকে তিনি বর্ণনা করেন: অর্থাৎ জাব্বার নও। কাতাদা থেকে: আমার বান্দাদের আমার কাছে সঁপে দাও। ইবন কাসীর যোগ করেন ইবন যায়দের কথা: তুমি এমন কেউ নও যে তাদের ঈমান আনতে বাধ্য করবে। সা'দীর পাঠে: তাদের আমলের দায়িত্ব দিয়ে তোমাকে পাঠানো হয়নি। নিজের কাজটুকু করে ফেললে এরপর তোমার ওপর আর কোনো দোষ নেই।"
          },
          {
            "en": "Whether this was later abrogated is where the sources part. At-Tabari, with his chain, reports Ibn Zayd: after this came the command to strive against the disbelievers and the hypocrites and be harsh with them (9:73, 66:9), and to sit in wait for them at every place of ambush (9:5), and it abrogated you are not a controller over them; but the reminding stands and was not abrogated, and he recites 51:55: and remind, for the reminder benefits the believers. Al-Qurtubi says on 88:22 that the verse of the sword then abrogated it, and al-Baghawi that the verse of fighting did.",
            "bn": "পরে এটি রহিত হয়েছে কি না, এখানে এসে সূত্রগুলো আলাদা হয়ে যায়। তাবারী নিজের সনদে ইবন যায়দের কথা আনেন: এর পরে এসেছে কাফির ও মুনাফিকদের বিরুদ্ধে জিহাদ করার এবং তাদের প্রতি কঠোর হওয়ার নির্দেশ, যে শব্দগুলো আছে ৯:৭৩ ও ৬৬:৯ আয়াতে। আরও এসেছে ৯:৫ আয়াতের নির্দেশ, প্রতিটি ঘাঁটিতে তাদের জন্য ওত পেতে বসার। এগুলো 'তুমি তাদের ওপর জবরদস্তিকারী নও' কথাটি রহিত করেছে। তবে উপদেশ দেওয়ার কাজটি, ইবন যায়দ যোগ করেন, যেমন ছিল তেমনই আছে, রহিত হয়নি। প্রমাণ হিসেবে তিনি ৫১:৫৫ পড়েন: আর উপদেশ দাও, কেননা উপদেশ মুমিনদের উপকারে আসে। কুরতুবী ৮৮:২২ আয়াতের আলোচনায় নিজেই বলেন, পরে তরবারির আয়াত একে রহিত করেছে। বাগাভী বলেন, কিতালের আয়াত একে রহিত করেছে।"
          },
          {
            "en": "Against this stands the connected reading al-Qurtubi records, which ends with no abrogation in the verse. At-Tabari relays Ibn Zayd's view without adding a verdict of his own, and Ibn Kathir and as-Sa'di do not mention abrogation at this verse. Both positions are in the sources, and this page does not decide between them. Even Ibn Zayd keeps one thing standing: whatever he held lifted, the duty to remind was not, and that duty is the command 88:21 opens with.",
            "bn": "এর বিপরীতে আছে কুরতুবীর লেখা সেই সংযুক্ত পাঠ, যার শেষ কথা: আয়াতে কোনো রহিতকরণ নেই। তাবারী ইবন যায়দের মত বর্ণনা করেন, নিজের কোনো রায় যোগ করেন না। আর ইবন কাসীর ও সা'দী এই আয়াতে রহিতকরণের কথা তোলেনই না। দুটি অবস্থানই সূত্রগুলোতে আছে, এই লেখা তাদের মধ্যে ফয়সালা করে না। তবে একটি জায়গায় ইবন যায়দও একমত। তাঁর মতে যা-ই রহিত হোক, উপদেশ দেওয়ার দায়িত্ব রহিত হয়নি। আর ৮৮:২১ আয়াত শুরুই হয়েছে সেই নির্দেশ দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Recited at a Hadith's End",
          "bn": "হাদীসের শেষে তিলাওয়াত"
        },
        "p": [
          {
            "en": "One sound narration is tied to this passage, though to 88:21 and 88:22 rather than to the exception itself. Muslim records it in his Sahih (Muslim 21), in the Book of Faith, from Jabir (RA): the Messenger of Allah ﷺ said: I have been commanded that I should fight against people till they declare that there is no god but Allah, and when they profess it that there is no god but Allah, their blood and riches are guaranteed protection on my behalf except where it is justified by law, and their affairs rest with Allah. Then he recited: innama anta mudhakkir, lasta 'alayhim bi-musaytir.",
            "bn": "একটি সহীহ বর্ণনা এই অংশের সঙ্গে যুক্ত, তবে ব্যতিক্রমের আয়াতটির সঙ্গে নয়, ৮৮:২১ ও ৮৮:২২ আয়াতের সঙ্গে। ইমাম মুসলিম তাঁর সহীহ গ্রন্থের ঈমান অধ্যায়ে (মুসলিম ২১) জাবির (রাঃ) থেকে এটি বর্ণনা করেছেন। রাসূলুল্লাহ ﷺ বলেছেন: আমাকে আদেশ দেওয়া হয়েছে মানুষের সঙ্গে লড়াই করতে, যতক্ষণ না তারা বলে, আল্লাহ ছাড়া কোনো ইলাহ নেই। যখন তারা বলে, আল্লাহ ছাড়া কোনো ইলাহ নেই, তখন তারা আমার কাছ থেকে নিজেদের রক্ত ও সম্পদ সুরক্ষিত করে নেয়, তবে এর ন্যায্য হক ছাড়া। আর তাদের হিসাব আল্লাহর ওপর। এরপর তিনি তিলাওয়াত করলেন: ইন্নামা আনতা মুযাক্কির, লাসতা আলাইহিম বিমুসাইতির।"
          },
          {
            "en": "At-Tabari and Ibn Kathir both place it under 88:22. At-Tabari gives it through several chains from Abu az-Zubayr from Jabir, and in one of them it is Abu az-Zubayr who says: then he recited. Ibn Kathir notes that Muslim, at-Tirmidhi and an-Nasa'i carry it with this addition of the verse, and that the hadith is found in both Sahihs from Abu Hurayra without mention of the verse. Its Arabic closes on hisabuhum 'ala Allah, their reckoning is upon Allah; the surah closes on 'alayna hisabahum, upon Us is their reckoning (88:26).",
            "bn": "তাবারী ও ইবন কাসীর দুজনেই হাদীসটি এনেছেন ৮৮:২২ আয়াতের আলোচনায়। তাবারী একাধিক সনদে আবুয যুবাইরের মাধ্যমে জাবির (রাঃ) থেকে এটি বর্ণনা করেন। তার একটি সনদে 'এরপর তিনি তিলাওয়াত করলেন' কথাটি আবুয যুবাইরের নিজের। ইবন কাসীর জানান, মুসলিম, তিরমিযী ও নাসাঈ আয়াতের এই সংযোজনসহ হাদীসটি এনেছেন। আর বুখারী ও মুসলিম দুটিতেই হাদীসটি আছে আবু হুরায়রা (রাঃ) থেকে, তবে আয়াতের উল্লেখ ছাড়া। হাদীসের আরবি শেষ হয় 'হিসাবুহুম আলাল্লাহ' দিয়ে, তাদের হিসাব আল্লাহর ওপর। আর সূরা শেষ হয় 'আলাইনা হিসাবাহুম' দিয়ে, তাদের হিসাব নেওয়া আমারই দায়িত্ব (৮৮:২৬)।"
          },
          {
            "en": "The hadith is quoted as the collector and these commentators give it, a saying after which the verses were recited, and nothing further is built on it; quoting it licenses nothing against any living person or community. No narration in the fetched sources is attached to 88:23 itself. Ibn Kathir relays one at 88:24 from Ahmad alone, as he himself notes, with no grading; it is only mentioned here.",
            "bn": "হাদীসটি এখানে উদ্ধৃত হয়েছে ঠিক যেভাবে সংকলক আর এই মুফাসসিররা এনেছেন: এমন একটি বাণী হিসেবে, যার পরে আয়াতগুলো তিলাওয়াত করা হয়েছিল। এর ওপর আর কিছু দাঁড় করানো হয়নি। এটি উদ্ধৃত করা কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। সংগ্রহ করা সূত্রগুলোতে খোদ ৮৮:২৩ আয়াতের সঙ্গে কোনো বর্ণনা যুক্ত পাওয়া যায়নি। ইবন কাসীর ৮৮:২৪ আয়াতে ইমাম আহমাদ থেকে একটি বর্ণনা আনেন এবং জানান, কেবল আহমাদই এটি বর্ণনা করেছেন। সেখানে এর কোনো মান নির্ধারণ করা হয়নি। তাই এখানে শুধু এর উল্লেখটুকু থাকল, এর ওপর কিছু দাঁড় করানো হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Back Turned, Then Denial",
          "bn": "পিঠ ফেরানো, তারপর অস্বীকার"
        },
        "p": [
          {
            "en": "What do the two verbs cover? Ibn Kathir divides them between deed and belief: tawalla, he turned away from acting by its pillars; kafara, he disbelieved in the truth with his heart and his tongue. He sets beside it 75:31 and 75:32: so he neither affirmed the truth nor prayed, but he denied and turned away. There too the turning away stands next to a refusal that is both inward and outward, and the prayer left unprayed stands beside the truth left unaffirmed.",
            "bn": "ক্রিয়া দুটি কতটা জায়গা জুড়ে? ইবন কাসীর এদের ভাগ করেন আমল আর বিশ্বাসের মধ্যে। তাওয়াল্লা: সে তার রুকন অনুযায়ী আমল করা থেকে মুখ ফিরিয়ে নিয়েছে। কাফারা: সে অন্তর ও মুখ দিয়ে সত্যকে অস্বীকার করেছে। পাশে তিনি রাখেন ৭৫:৩১ ও ৭৫:৩২ আয়াত: সে সত্যকে মানেনি, নামাযও পড়েনি; বরং অস্বীকার করেছে ও মুখ ফিরিয়ে নিয়েছে। সেখানেও মুখ ফেরানোর পাশেই আছে এমন এক প্রত্যাখ্যান, যা ভেতরেরও, বাইরেরও। না-পড়া নামায সেখানে দাঁড়িয়ে আছে না-মানা সত্যের ঠিক পাশে।"
          },
          {
            "en": "The others place the turning a little differently. As-Sa'di: he turned from obedience and disbelieved in Allah. The Muyassar: he turned from the reminding and the admonition and persisted in his disbelief. Al-Qurtubi: he turned from the admonition and the reminding. Al-Baghawi: he turned away and disbelieved after the reminding. Read together, they make the turning a refusal of something offered: the pillars of practice, obedience, an admonition actually delivered. The verse names a response to what was offered, not a lineage, a land or a group.",
            "bn": "অন্যরা মুখ ফেরানোর জায়গাটা একটু ভিন্নভাবে দেখান। সা'দী: সে আনুগত্য থেকে মুখ ফিরিয়েছে আর আল্লাহর সঙ্গে কুফরি করেছে। মুয়াসসার: সে উপদেশ ও নসিহত থেকে মুখ ফিরিয়েছে এবং কুফরিতে অটল থেকেছে। কুরতুবী: সে নসিহত ও উপদেশ থেকে মুখ ফিরিয়েছে। বাগাভী: উপদেশ পৌঁছানোর পর সে মুখ ফিরিয়েছে ও কুফরি করেছে। সব মিলিয়ে পড়লে মুখ ফেরানো মানে যা সামনে রাখা হয়েছিল, তা ফিরিয়ে দেওয়া। সেটা হতে পারে আমলের রুকন, আনুগত্য, কিংবা সত্যিই পৌঁছে যাওয়া কোনো নসিহত। আয়াতটি নাম দেয় একটি সাড়ার, কোনো বংশ, দেশ বা দলের নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Called the Greatest",
          "bn": "কেন সবচেয়ে বড় শাস্তি"
        },
        "p": [
          {
            "en": "The exception finds its answer in 88:24: then Allah will punish him with the greatest punishment. At-Tabari names it the punishment of Jahannam. As-Sa'di calls it severe and lasting, and the Muyassar the severe punishment in the Fire. Al-Qurtubi and al-Baghawi explain the word greatest by comparison: it is called the greater because those addressed had already been punished in this world with hunger, drought, captivity and killing. That describes what these two commentators say befell those addressed, and it licenses nothing against any living person or community.",
            "bn": "ব্যতিক্রমের জবাব আসে ৮৮:২৪ আয়াতে: আল্লাহ তাকে মহাশাস্তি দেবেন। তাবারী একে বলেন জাহান্নামের শাস্তি। সা'দী বলেন, কঠিন ও স্থায়ী। মুয়াসসার বলে, আগুনে কঠিন শাস্তি। কুরতুবী ও বাগাভী 'আকবার', অর্থাৎ সবচেয়ে বড়, শব্দটা বোঝান তুলনা দিয়ে। একে বড় বলা হয়েছে, কারণ যাদের সম্বোধন করা হয়েছিল তারা দুনিয়াতেই ক্ষুধা, দুর্ভিক্ষ, বন্দিত্ব আর হত্যার শাস্তি ভোগ করেছিল। এটা কেবল সেই বর্ণনা, যা এই দুই মুফাসসির সম্বোধিত লোকদের সম্পর্কে দেন। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটা কোনো কিছুর অনুমতি দেয় না।"
          },
          {
            "en": "Then 88:25 and 88:26 close the surah: indeed to Us is their return; then indeed upon Us is their reckoning. Ibn Kathir glosses the return as their place of return and their resort, and the reckoning as: We will reckon their deeds and requite them for them; if they did good they receive good, and if evil, evil. So the hand that punishes in 88:24 is not the reminder's. The passage that told the Prophet ﷺ he was no controller ends with two verses that put both the return and the reckoning with Allah.",
            "bn": "এরপর ৮৮:২৫ ও ৮৮:২৬ আয়াত দিয়ে সূরা শেষ হয়: নিশ্চয় আমার কাছেই তাদের ফিরে আসা; তারপর নিশ্চয় তাদের হিসাব নেওয়া আমারই দায়িত্ব। ইবন কাসীর ফিরে আসার ব্যাখ্যা দেন: তাদের ফেরার জায়গা, তাদের শেষ আশ্রয়। আর হিসাবের ব্যাখ্যা: আমি তাদের আমলের হিসাব নেব এবং সে অনুযায়ী প্রতিদান দেব। ভালো করলে ভালো পাবে, মন্দ করলে মন্দ। তাহলে ৮৮:২৪ আয়াতে শাস্তি যে হাতে, তা উপদেশদাতার হাত নয়। যে অংশটি নবী ﷺ-কে বলেছিল তিনি জবরদস্তিকারী নন, তা শেষ হয় এমন দুটি আয়াতে, যা ফিরে আসা আর হিসাব দুটোই রাখে আল্লাহর কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verdict Is Not Ours",
          "bn": "রায় আমাদের হাতে নেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes one who turns away and disbelieves after a reminder has reached him, and it places his punishment, his return and his reckoning with Allah. It names no one, and it licenses nothing against any living person or community. No reader is made a judge of who has turned away, and no one is handed the punishment that the next verse reserves to Allah. The disagreement over abrogation set out above is reported as a difference among the commentators; this page draws no instruction from it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে এমন একজনকে, যার কাছে উপদেশ পৌঁছানোর পরও সে মুখ ফিরিয়ে নেয় ও কুফরি করে। আর তার শাস্তি, তার ফিরে যাওয়া, তার হিসাব, সবকিছু রাখে আল্লাহর কাছে। আয়াতটি কারও নাম নেয় না। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। কে মুখ ফিরিয়েছে, তার বিচারক কোনো পাঠককে বানানো হয়নি। পরের আয়াত যে শাস্তি আল্লাহর জন্য রেখেছে, তা কারও হাতে তুলে দেওয়া হয়নি। রহিতকরণ নিয়ে ওপরের মতভেদটি এখানে এসেছে মুফাসসিরদের মতপার্থক্য হিসেবে। এই লেখা তা থেকে কোনো নির্দেশ বের করে না।"
          },
          {
            "en": "What the verse does hand its reader is two roles. To whoever reminds: remind, speak clearly, and do not mistake yourself for the controller of other hearts. To whoever is reminded: the turning the verse describes begins with a back turned on a reminder that arrived. The surah that opened by asking whether the news had reached you (88:1) ends by telling everyone where they will return, and who will take the account.",
            "bn": "আয়াতটি পাঠকের হাতে যা তুলে দেয়, তা দুটি ভূমিকা। যিনি উপদেশ দেন, তাঁর জন্য: উপদেশ দিন, স্পষ্ট করে বলুন, কিন্তু নিজেকে অন্যের অন্তরের নিয়ন্ত্রক ভাববেন না। আর যাকে উপদেশ দেওয়া হয়, তার জন্য: আয়াত যে মুখ ফেরানোর কথা বলে, তার শুরু পৌঁছে যাওয়া কোনো উপদেশের দিকে পিঠ ফেরানো দিয়ে। যে সূরা শুরু হয়েছিল এই প্রশ্নে, তোমার কাছে কি সেই খবর পৌঁছেছে (৮৮:১), তা শেষ হয় সবাইকে জানিয়ে: কোথায় তারা ফিরবে, আর হিসাব নেবেন কে।"
          }
        ]
      }
    ]
  },
  "88:25": {
    "sections": [
      {
        "h": {
          "en": "Three Words Before the Close",
          "bn": "শেষের আগের তিনটি শব্দ"
        },
        "p": [
          {
            "en": "Inna ilayna iyabahum: indeed, to Us is their return. These three Arabic words are the second-to-last verse of the surah, and 88:26 completes them: then indeed, upon Us is their reckoning. They close a short run that began at 88:21. The Prophet ﷺ was told to remind, since he is only one who reminds, and that he is not a controller over them. Then came the exception of whoever turns away and disbelieves, and in 88:24 the greatest punishment, which Allah Himself will bring on him.",
            "bn": "ইন্না ইলাইনা ইয়াবাহুম: নিশ্চয়ই আমার কাছেই তাদের ফিরে আসা। আরবিতে মাত্র তিনটি শব্দ, সূরার শেষের আগের আয়াত। ৮৮:২৬ এসে কথাটা পূর্ণ করে: তারপর নিশ্চয়ই তাদের হিসাব নেওয়া আমারই দায়িত্ব। ছোট যে ধারাটি ৮৮:২১ থেকে শুরু, এ দুই আয়াতে তা শেষ হয়। নবী ﷺ-কে বলা হয়েছিল উপদেশ দিতে, কারণ তিনি একজন উপদেশদাতা মাত্র, তিনি তাদের ওপর জবরদস্তিকারী নন। তারপর এল ব্যতিক্রম: যে মুখ ফিরিয়ে নেয় আর কুফরি করে। আর ৮৮:২৪ আয়াতে এল মহাশাস্তির কথা, যা আল্লাহ নিজেই তাকে দেবেন।"
          },
          {
            "en": "The surah opened at 88:1 with a question about the news of the Overwhelming, and it has spent its verses on humbled faces and faces in bliss, then on the camel, the sky, the mountains and the earth. It now closes by naming where all of that leads. The return in this verse is not described; it is placed. Nothing is said here about its scenes, only to whom it belongs. What follows traces the fetched commentators on the word, on whose return is meant, on one variant reading, and on the comfort the verse carries.",
            "bn": "সূরাটি ৮৮:১ আয়াতে শুরু হয়েছিল এক প্রশ্ন দিয়ে: আচ্ছন্নকারী দিনের খবর কি তোমার কাছে পৌঁছেছে? তারপর এসেছে অবনত চেহারা আর আনন্দে উজ্জ্বল চেহারার কথা, এরপর উট, আকাশ, পাহাড় আর জমিনের দিকে তাকানোর ডাক। এবার শেষে বলা হচ্ছে, এসব কোথায় গিয়ে থামে। এ আয়াতে ফিরে আসার কোনো দৃশ্য আঁকা হয়নি। শুধু জানানো হয়েছে, এই ফেরা কার কাছে। নিচের আলোচনায় দেখা হবে তাফসীরকারেরা শব্দটিকে কীভাবে ব্যাখ্যা করেন, কাদের ফেরার কথা বলা হচ্ছে, একটি ভিন্ন কিরাআত কী, আর আয়াতের ভেতরে কোন সান্ত্বনা লুকিয়ে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Aba, Ya'ubu: He Came Back",
          "bn": "আবা, ইয়াঊবু: সে ফিরে এল"
        },
        "p": [
          {
            "en": "Iyab is a verbal noun from the root a-w-b. Al-Qurtubi glosses the verse as their return after death and then gives the word's use: it is said aba ya'ubu, meaning he returned. Al-Baghawi gives the same gloss, their return after death, and lists the forms of the verb: aba ya'ubu awban wa iyaban. Iyab is therefore the plain noun of coming back. Neither commentator dwells on it further; for both of them the word needs only to be named, and its meaning is not in dispute.",
            "bn": "ইয়াব শব্দটি আ-ও-ব ধাতু থেকে আসা ক্রিয়াবাচক বিশেষ্য। কুরতুবী আয়াতের অর্থ করেন: মৃত্যুর পর তাদের ফিরে আসা। তারপর শব্দটির ব্যবহার দেখান: বলা হয় আবা ইয়াঊবু, অর্থাৎ সে ফিরে এল। বাগাভীও একই অর্থ দেন, মৃত্যুর পর তাদের ফিরে আসা, আর ক্রিয়াটির রূপগুলো সাজিয়ে দেন: আবা ইয়াঊবু আওবান ওয়া ইয়াবান। অর্থাৎ ইয়াব মানে সোজাসুজি ফিরে আসা। দুজনের কেউই এর বেশি কিছু বলেন না। তাঁদের কাছে শব্দটির নাম বলে দেওয়াই যথেষ্ট, এর অর্থ নিয়ে কোনো মতভেদ নেই।"
          },
          {
            "en": "To show the verb at work, al-Qurtubi quotes a line by 'Abid: every one who is absent comes back, but the one whom death has made absent does not come back. The line uses the same verb, ya'ubu, and al-Qurtubi gives it as a witness to the language only. Set beside the verse, the contrast is plain without any commentary. The poet grieves that the dead do not come home. The verse uses his very word to say that the dead, and everyone else, come back to Allah.",
            "bn": "ক্রিয়াটি কীভাবে ব্যবহৃত হয় তা দেখাতে কুরতুবী আবীদের একটি কবিতার চরণ উদ্ধৃত করেন: যে-ই দূরে যায় সে ফিরে আসে, কিন্তু মৃত্যু যাকে দূরে নিয়ে যায় সে আর ফেরে না। চরণটিতে একই ক্রিয়া, ইয়াঊবু। কুরতুবী একে এনেছেন শুধু ভাষার সাক্ষী হিসেবে। তবু আয়াতের পাশে রাখলে তফাতটা নিজেই চোখে পড়ে, কোনো ব্যাখ্যা লাগে না। কবি দুঃখ করেন, মৃতেরা আর ঘরে ফেরে না। আর আয়াত কবির সেই শব্দটি দিয়েই জানায়, মৃতেরা, এবং আর সবাই, আল্লাহর কাছে ফিরে আসবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Return Is Meant?",
          "bn": "কাদের ফেরার কথা?"
        },
        "p": [
          {
            "en": "At-Tabari glosses the verse as: to Us is the return of the one who disbelieved, and his resort. His pronoun reaches back to 88:23, to the one who turns away and disbelieves, so that on his reading the verse continues the warning that began there. He runs straight on into 88:26: then upon Allah is his reckoning, and He will requite him for the disobedience to his Lord that he committed before. On this reading, their return is the return of a particular kind of person, the one who heard the reminder and turned his back.",
            "bn": "তাবারী আয়াতের অর্থ করেন: যে কুফরি করেছে, তার ফিরে আসা আর তার প্রত্যাবর্তনস্থল আমার কাছেই। তাঁর কাছে সর্বনামটি ফিরে যায় ৮৮:২৩ আয়াতের সেই ব্যক্তির দিকে, যে মুখ ফিরিয়ে নেয় আর কুফরি করে। ফলে তাঁর পাঠে এ আয়াত সেখানে শুরু হওয়া সতর্কবাণীরই ধারাবাহিকতা। তিনি একটানা ৮৮:২৬ আয়াতে চলে যান: তারপর তার হিসাব আল্লাহর ওপর, আর রবের যে নাফরমানি সে আগে করেছে, তিনি তার প্রতিফল দেবেন। এ পাঠে ফিরে আসাটা এক বিশেষ ধরনের মানুষের, যে উপদেশ শুনেছিল আর পিঠ ফিরিয়ে নিয়েছিল।"
          },
          {
            "en": "As-Sa'di reads the same pronoun far more widely: the return of all creation, and their being gathered on the Day of Resurrection. On his gloss, their means everyone, and the verse speaks of the end of every person, not only of the one who turned away. Ibn Kathir's Arabic gloss keeps to the pronoun and names no group: their place of return and their resort. Al-Qurtubi, al-Baghawi and the Muyassar each gloss it as their return after death, which names the time without narrowing the people.",
            "bn": "সাদী একই সর্বনামকে পড়েন অনেক বিস্তৃত করে: গোটা সৃষ্টির ফিরে আসা, আর কিয়ামতের দিন তাদের একত্র করা। তাঁর ব্যাখ্যায় 'তাদের' মানে সবাই। তখন আয়াতটি শুধু মুখ ফিরিয়ে নেওয়া লোকটির কথা নয়, প্রত্যেক মানুষের শেষ পরিণতির কথা। ইবন কাসীরের আরবি ব্যাখ্যা সর্বনামেই থেমে থাকে, কোনো দলের নাম নেয় না: তাদের ফেরার জায়গা আর তাদের প্রত্যাবর্তনস্থল। কুরতুবী, বাগাভী ও মুয়াসসার প্রত্যেকে বলেন, মৃত্যুর পর তাদের ফিরে আসা। এতে সময়টা বলা হয়, কিন্তু মানুষের পরিধি সংকুচিত করা হয় না।"
          },
          {
            "en": "So the sources leave two scopes side by side. At-Tabari ties the pronoun to the disbeliever the passage has just named; as-Sa'di extends it to all creation; the others gloss the word without settling the question. The verse itself moves from him in 88:24 to their here, and the commentators fetched for this verse do not pause on the shift. Both readings are kept, and neither is preferred. What they share is the verse's fixed point: whoever is meant, the return is to Allah.",
            "bn": "উৎসগুলো তাই দুটি পরিধি পাশাপাশি রেখে দেয়। তাবারী সর্বনামটিকে বেঁধে দেন আগের আয়াতে উল্লিখিত কাফিরের সঙ্গে। সাদী একে ছড়িয়ে দেন গোটা সৃষ্টির ওপর। বাকিরা শব্দটির অর্থ বলেন, কিন্তু প্রশ্নটির মীমাংসা করেন না। আয়াতটি নিজেও ৮৮:২৪ আয়াতের 'তাকে' থেকে এখানে 'তাদের'-এ সরে আসে, আর এ আয়াতের জন্য দেখা তাফসীরগুলো এই পরিবর্তন নিয়ে থামেন না। দুটি পাঠই এখানে রাখা হলো, কোনোটিকে প্রাধান্য দেওয়া হলো না। দুটির মিল আয়াতের স্থির বিন্দুতে: যাদের কথাই হোক, ফিরে আসা আল্লাহর কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Iyyabahum, With a Doubled Ya'",
          "bn": "ইয়্যাবাহুম: দ্বিত্ব ইয়া-সহ"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi both record a variant. Abu Ja'far, named Abu Ja'far al-Madani in the words of az-Zamakhshari that al-Qurtubi quotes, read iyyabahum, with the ya' doubled. The common reading, iyabahum, has a single ya'. The meaning is return on both; the question the scholars raise is whether the doubled form is sound Arabic, and how it could be built. The verdicts differ, and each belongs to the scholar who gave it, so they are set out here one by one.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই একটি ভিন্ন কিরাআত উল্লেখ করেন। আবু জাফর পড়েছেন ইয়্যাবাহুম, অর্থাৎ ইয়া দ্বিত্বসহ। কুরতুবী যামাখশারীর যে বক্তব্য উদ্ধৃত করেন, তাতে তাঁর নাম আবু জাফর আল-মাদানী। প্রচলিত পাঠ ইয়াবাহুম, তাতে ইয়া একটি। দুই পাঠেই অর্থ ফিরে আসা। আলিমদের প্রশ্ন হলো, দ্বিত্বওয়ালা রূপটি শুদ্ধ আরবি কি না, আর তা কীভাবে গঠিত হতে পারে। রায়গুলো ভিন্ন ভিন্ন, প্রতিটি রায় যিনি দিয়েছেন তাঁরই। তাই নিচে একে একে সেগুলো রাখা হলো।"
          },
          {
            "en": "Al-Qurtubi first reports Abu Hatim: the doubling is not allowed, and if it were, the same would be allowed in siyam and qiyam. He then records, under it was said, that the two are dialects with one meaning. Last he quotes az-Zamakhshari's defence. The form could be a verbal noun of ayyaba, built with an added ya' and taken from iyab. Or its base could be iwwab, from awwaba, which became iywab, as diwan comes from diwwan, and was then handled as the base of sayyid is handled.",
            "bn": "কুরতুবী প্রথমে আবু হাতিমের মত আনেন: দ্বিত্ব জায়েজ নয়। জায়েজ হলে সিয়াম আর কিয়াম শব্দেও একই রকম দ্বিত্ব জায়েজ হয়ে যেত। তারপর 'বলা হয়েছে' কথাটি দিয়ে উল্লেখ করেন, দুটিই একই অর্থের দুই আঞ্চলিক রূপ। শেষে তিনি যামাখশারীর পক্ষ-সমর্থন উদ্ধৃত করেন। রূপটি হতে পারে আইয়াবা ক্রিয়ার ক্রিয়াবাচক বিশেষ্য, যা একটি বাড়তি ইয়া দিয়ে গঠিত আর ইয়াব থেকে নেওয়া। অথবা এর মূল রূপ হতে পারে ইওয়াব (ওয়াও দ্বিত্বসহ), আওয়াবা থেকে। তা থেকে হয়েছে ইয়ওয়াব, যেমন দিওয়ান (ওয়াও দ্বিত্বসহ) থেকে দীওয়ান। তারপর সাইয়িদ শব্দের মূল রূপের বেলায় যা করা হয়, এর বেলাতেও তা-ই করা হয়েছে।"
          },
          {
            "en": "Al-Baghawi is shorter and sterner. He calls the doubled reading shadhdh, irregular, and says that no one allowed it except az-Zajjaj, who held that one says ayyaba iyyaban, a verb and its verbal noun formed with an added ya'. So al-Qurtubi gives a refusal, a neutral report and a defence, while al-Baghawi gives a verdict of irregularity with one dissenting name. This article grades nothing. The reading is recorded as the two commentators record it, and on either reading the verse says the same thing.",
            "bn": "বাগাভী সংক্ষেপে আর কড়া ভাষায় বলেন। তাঁর মতে দ্বিত্বওয়ালা পাঠটি শায, অর্থাৎ বিরল ও নিয়মবহির্ভূত। যাজ্জাজ ছাড়া আর কেউ একে জায়েজ বলেননি। যাজ্জাজের মতে বলা হয় আইয়াবা ইয়্যাবান, অর্থাৎ বাড়তি ইয়া দিয়ে গঠিত একটি ক্রিয়া আর তার ক্রিয়াবাচক বিশেষ্য। তাহলে কুরতুবী দেন একটি প্রত্যাখ্যান, একটি নিরপেক্ষ বর্ণনা আর একটি পক্ষ-সমর্থন। বাগাভী দেন নিয়মবহির্ভূত হওয়ার রায়, সঙ্গে একজন ভিন্নমতের নাম। এ লেখা কোনো রায় দেয় না। দুই তাফসীরকার যেভাবে কিরাআতটি উল্লেখ করেছেন, সেভাবেই এখানে রাখা হলো। যে পাঠেই পড়া হোক, আয়াতের কথা একই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Load Lifted From the Messenger",
          "bn": "রাসূলের কাঁধ থেকে নামানো ভার"
        },
        "p": [
          {
            "en": "At-Tabari draws out the point of the closing pair in one sentence. By it, he says, Allah lets His Prophet Muhammad ﷺ know that He Himself takes charge of the disbeliever's punishment, not the Prophet; that He is the one who requites and punishes; and that what belongs to the Prophet is the reminding and the delivery of the message. He adds that the people of interpretation said the like, and gives one report with its chains: Mujahid, on illa man tawalla wa kafara in 88:23, said: his reckoning is upon Allah.",
            "bn": "শেষের এই জোড়া আয়াতের মূল কথা তাবারী এক বাক্যে বলে দেন। তাঁর ভাষায়, এর মাধ্যমে আল্লাহ তাঁর নবী মুহাম্মাদ ﷺ-কে জানিয়ে দিচ্ছেন যে কাফিরের শাস্তির ভার তিনি নিজেই নেবেন, নবী নন। প্রতিফল দেওয়া আর শাস্তি দেওয়া তাঁরই কাজ। আর নবীর ভাগে আছে উপদেশ দেওয়া আর রিসালাত পৌঁছে দেওয়া। তিনি যোগ করেন, তাফসীরের আলিমরাও এমনই বলেছেন। তারপর সনদসহ একটি বর্ণনা আনেন: ৮৮:২৩ আয়াতের ইল্লা মান তাওয়াল্লা ওয়া কাফার সম্পর্কে মুজাহিদ বলেছেন, তার হিসাব আল্লাহর ওপর।"
          },
          {
            "en": "Ibn Kathir draws the same line at the start of the passage. On 88:21 he explains so remind as: O Muhammad, remind the people with what you have been sent to them with. Beside it he sets 13:40: your duty is only to convey, and on Us is the reckoning. A little later he adds that the Prophet ﷺ cannot create faith in their hearts. Read from 88:21 to 88:26, then, the passage gives the reminding to the Messenger and gives the return and the reckoning to Allah, in nearly the words of 13:40.",
            "bn": "ইবন কাসীর ধারাটির শুরুতেই একই সীমারেখা টানেন। ৮৮:২১ আয়াতের 'উপদেশ দাও' কথার ব্যাখ্যায় তিনি বলেন: হে মুহাম্মাদ, যা নিয়ে তোমাকে পাঠানো হয়েছে, তা দিয়ে মানুষকে উপদেশ দাও। এর পাশে তিনি রাখেন ১৩:৪০ আয়াত: তোমার দায়িত্ব শুধু পৌঁছে দেওয়া, আর হিসাব নেওয়া আমার কাজ। একটু পরে যোগ করেন, তাদের অন্তরে ঈমান সৃষ্টি করা নবী ﷺ-এর সাধ্যে নেই। তাই ৮৮:২১ থেকে ৮৮:২৬ পর্যন্ত একসঙ্গে পড়লে দেখা যায়, উপদেশের কাজ রাসূলের, আর ফিরিয়ে নেওয়া ও হিসাব নেওয়া আল্লাহর। কথাটা প্রায় ১৩:৪০ আয়াতেরই ভাষা।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the end of the surah as comfort for the Messenger ﷺ. He is told that he is only a preacher, and as such he must keep on preaching, and that he should not worry beyond that. It is for Allah to call the unbelievers to Him to render account of their deeds, and to punish them accordingly. On this reading the verse is a relief to the one who speaks as well as a warning to the one who refuses. The work given to the Messenger has an edge, and the outcome lies beyond it.",
            "bn": "মাআরিফুল কুরআন সূরার শেষ অংশকে পড়ে রাসূল ﷺ-এর জন্য সান্ত্বনা হিসেবে। তাঁকে বলা হচ্ছে, তিনি কেবল একজন প্রচারক, তাই প্রচার চালিয়ে যাওয়াই তাঁর কাজ, এর বাইরে দুশ্চিন্তা করার দরকার নেই। কাফিরদের নিজের কাছে ডেকে তাদের কাজের হিসাব নেওয়া আর সে অনুযায়ী শাস্তি দেওয়া আল্লাহর কাজ। এ পাঠে আয়াতটি যে অস্বীকার করে তার জন্য সতর্কবাণী, আবার যে কথা বলে তার জন্য স্বস্তিও। রাসূলকে দেওয়া কাজের একটা সীমা আছে, আর পরিণাম সেই সীমার ওপারে।"
          }
        ]
      },
      {
        "h": {
          "en": "First the Return, Then the Account",
          "bn": "আগে ফেরা, তারপর হিসাব"
        },
        "p": [
          {
            "en": "88:26 completes the pair: thumma inna 'alayna hisabahum, then indeed, upon Us is their reckoning. The return comes first and the reckoning after it, joined by thumma, then. Ibn Kathir explains the second verse: We will reckon their deeds for them and requite them for those deeds; if they did good, they will receive good, and if they did evil, they will receive evil. The Muyassar, treating the two verses together, keeps the same order in one line: to Us is their return after death, then upon Us is their recompense for what they did.",
            "bn": "৮৮:২৬ আয়াত জোড়াটি পূর্ণ করে: সুম্মা ইন্না আলাইনা হিসাবাহুম, তারপর নিশ্চয়ই তাদের হিসাব নেওয়া আমারই দায়িত্ব। আগে ফেরা, তারপর হিসাব, মাঝে সংযোগ 'সুম্মা' শব্দে, অর্থাৎ তারপর। ইবন কাসীর দ্বিতীয় আয়াতের ব্যাখ্যায় বলেন: আমি তাদের আমলের হিসাব নেব আর সে অনুযায়ী প্রতিফল দেব। ভালো করে থাকলে ভালো পাবে, মন্দ করে থাকলে মন্দ। মুয়াসসার দুই আয়াত একসঙ্গে ব্যাখ্যা করে এক লাইনে একই ক্রম রাখে: মৃত্যুর পর তাদের ফিরে আসা আমার কাছে, তারপর তাদের কাজের প্রতিফল দেওয়া আমার দায়িত্ব।"
          },
          {
            "en": "The verse says nothing of how the return happens or what it looks like, and the commentators fetched here add no description. Only as-Sa'di's gloss names a gathering on the Day of Resurrection. On the hadith side, no narration in the fetched sources is attached to this verse. The one sound report tied to the passage, from Jabir (RA), is recited with 88:21 and 88:22 and is treated in this module's article on 88:23. Nothing in this article rests on a narration; everything here comes from the verse and its commentators.",
            "bn": "ফেরাটা কীভাবে ঘটবে বা দেখতে কেমন হবে, আয়াত সে বিষয়ে কিছু বলে না। এখানে দেখা তাফসীরগুলোও কোনো বর্ণনা যোগ করে না। শুধু সাদীর ব্যাখ্যায় কিয়ামতের দিন একত্র করার কথা আছে। হাদীসের দিক থেকে, দেখা উৎসগুলোর কোনো বর্ণনা এ আয়াতের সঙ্গে যুক্ত নয়। এ ধারার সঙ্গে যুক্ত একমাত্র সহীহ বর্ণনাটি জাবির (রাঃ) থেকে, যার শেষে ৮৮:২১ ও ৮৮:২২ তিলাওয়াত করা হয়েছে। সেটি এ মডিউলে ৮৮:২৩ আয়াতের লেখায় আলোচিত। এ লেখার কিছুই কোনো বর্ণনার ওপর দাঁড়িয়ে নেই, সবই আয়াত আর তার তাফসীর থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Pronoun That Names No One",
          "bn": "যে সর্বনাম কারও নাম নেয় না"
        },
        "p": [
          {
            "en": "This needs saying plainly. On at-Tabari's reading, their in this verse means those who turned away and disbelieved after the reminder reached them, and the verse places their return with Allah. It describes what the text describes. It names no one, it licenses nothing against any living person or community, and it gives no one the right to say of a neighbour, a relative or a stranger where his return will end. The passage took that question out of the Messenger's hands, and it was never placed in ours.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। তাবারীর পাঠে এ আয়াতের 'তাদের' মানে তারা, যাদের কাছে উপদেশ পৌঁছানোর পর মুখ ফিরিয়ে নিয়েছে আর কুফরি করেছে। আয়াত তাদের ফিরে আসাকে আল্লাহর কাছে রাখে। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। কারও নাম নেয় না। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি দেয় না। প্রতিবেশী, আত্মীয় বা অচেনা কারও ব্যাপারে তার শেষ ঠিকানা কোথায়, তা বলার অধিকারও কাউকে দেয় না। এই প্রশ্ন এ ধারা রাসূলের হাত থেকে সরিয়ে নিয়েছে, আর আমাদের হাতে তো কখনো দেওয়াই হয়নি।"
          },
          {
            "en": "On as-Sa'di's wider reading, the pronoun takes in all creation, and the reader is inside it. Either way the verse leaves no room to stand outside and watch. Whoever reads it is among those who will come back, and the verdict on every person, the reader included, is left to Allah, who reckons each by what he did. The surah's earlier picture of faces content with their striving, in 88:9, stands at the other end of the same return, and it is a reason to hope as well as to fear.",
            "bn": "সাদীর বিস্তৃত পাঠে সর্বনামটি গোটা সৃষ্টিকে ধারণ করে, আর পাঠকও তার ভেতরে। যে পাঠই ধরা হোক, বাইরে দাঁড়িয়ে দেখার জায়গা আয়াত রাখে না। যে পড়ছে, সে-ও ফিরে যাওয়াদের একজন। আর প্রত্যেকের ব্যাপারে রায়, পাঠকের নিজের ব্যাপারেও, আল্লাহর হাতে, যিনি প্রত্যেকের হিসাব নেন তার কাজ অনুযায়ী। সূরার শুরুর দিকে ৮৮:৯ আয়াতে নিজের চেষ্টায় সন্তুষ্ট চেহারার যে ছবি, তা এই একই ফেরার অন্য প্রান্তে দাঁড়িয়ে। তাই এ আয়াত ভয়ের কারণ যেমন, আশারও কারণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Living Toward an Address",
          "bn": "এক ঠিকানার দিকে জীবন"
        },
        "p": [
          {
            "en": "Two kinds of reader meet this verse. To the one who reminds, at-Tabari's sentence and the comfort in Ma'arif al-Qur'an say the same thing: speak clearly, keep speaking, and do not take the outcome on as your own. A parent, a teacher or a friend who gives good counsel and sees it refused has not failed at a task that was never theirs. Their task was the reminder. The return and the reckoning, the verses say, are with Allah, and leaving them there is obedience, not indifference.",
            "bn": "এ আয়াতের সামনে দুই ধরনের পাঠক দাঁড়ায়। যে উপদেশ দেয়, তার জন্য তাবারীর বাক্য আর মাআরিফুল কুরআনের সান্ত্বনা একই কথা বলে: স্পষ্ট করে বলুন, বলতে থাকুন, কিন্তু পরিণামের দায় নিজের কাঁধে তুলে নেবেন না। মা-বাবা, শিক্ষক বা বন্ধু ভালো পরামর্শ দিলেন, আর তা প্রত্যাখ্যাত হলো। এতে তাঁরা এমন কাজে ব্যর্থ হননি যা কখনো তাঁদের ছিল না। তাঁদের কাজ ছিল উপদেশ দেওয়া। ফিরে যাওয়া আর হিসাব আল্লাহর কাছে, আয়াত দুটি তা-ই বলে। সেগুলো তাঁর হাতে ছেড়ে দেওয়া উদাসীনতা নয়, আনুগত্য।"
          },
          {
            "en": "To the one who is reminded, the verse is a fixed point to steer by. Iyab is a coming back, and a coming back means one is expected. A life lived toward that return asks plain questions. What would I want finished before I arrive? What would I want put right, and whose rights would I want handed back to them? The verse gives no date and draws no scene. It gives only an address, and it says who will be waiting there, which is enough to plan a week by.",
            "bn": "আর যাকে উপদেশ দেওয়া হয়, তার জন্য আয়াতটি এক স্থির দিশা। ইয়াব মানে ফিরে আসা, আর ফিরে আসা মানে কোথাও কেউ অপেক্ষায় আছেন। সেই ফেরার দিকে তাকিয়ে যে জীবন, সে সোজা কিছু প্রশ্ন করে। পৌঁছানোর আগে কোন কাজটা শেষ করে যেতে চাই? কোন ভুলটা শুধরে নিতে চাই? কার হক তাকে ফিরিয়ে দিয়ে যেতে চাই? আয়াত কোনো তারিখ দেয় না, কোনো দৃশ্যও আঁকে না। শুধু একটা ঠিকানা দেয়, আর বলে দেয় সেখানে কে আছেন। একটা সপ্তাহের পরিকল্পনার জন্য এটুকুই যথেষ্ট।"
          },
          {
            "en": "The surah began with a question, has the news of the Overwhelming reached you, and it ends with two statements that need no answer: to Us is their return, then upon Us is their reckoning. Between them sit the faces, the camel, the sky, the mountains and the earth, and the Messenger's charge to remind. The last word of the surah belongs to Allah, to whom every traveller comes back.",
            "bn": "সূরাটি শুরু হয়েছিল এক প্রশ্নে: আচ্ছন্নকারী দিনের খবর কি তোমার কাছে পৌঁছেছে? আর শেষ হয় এমন দুটি ঘোষণায়, যার কোনো উত্তর লাগে না: আমার কাছেই তাদের ফিরে আসা, তারপর তাদের হিসাব নেওয়া আমারই দায়িত্ব। মাঝখানে আছে চেহারাগুলোর ছবি, উট, আকাশ, পাহাড় আর জমিন, আর রাসূলকে দেওয়া উপদেশের দায়িত্ব। সূরার শেষ কথাটি আল্লাহর, যাঁর কাছে প্রত্যেক মুসাফির শেষে ফিরে আসে।"
          }
        ]
      }
    ]
  }
});
