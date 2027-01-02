/**
 * Tadabbur long-form articles — surah 54.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "54:1": {
    "sections": [
      {
        "h": {
          "en": "Recited at Both Eids",
          "bn": "দুই ঈদের নামাজের সূরা"
        },
        "p": [
          {
            "en": "Surah al-Qamar opens with four Arabic words: iqtarabati s-sa'atu wa-nshaqqa l-qamar, the Hour has drawn near, and the moon has split. Sahih Muslim preserves a report of how the Prophet ﷺ used this surah. 'Umar ibn al-Khattab asked Abu Waqid al-Laythi what the Messenger of Allah ﷺ used to recite at al-Adha and al-Fitr, and he said: he used to recite in them Qaf, wa-l-Qur'ani l-majid, and Iqtarabati s-sa'atu wa-nshaqqa l-qamar. Muslim gives it in his Sahih, with no separate grading of his own.",
            "bn": "সূরা আল-কামার শুরু হয় আরবি চারটি শব্দে: ইকতারাবাতিস সাআতু ওয়ানশাক্কাল কামার। কিয়ামত কাছে এসে গেছে, আর চাঁদ ফেটে গেছে। নবী ﷺ এ সূরা কোথায় পড়তেন, সহীহ মুসলিমে তার একটি বর্ণনা আছে। উমর ইবনুল খাত্তাব (রাঃ) আবু ওয়াকিদ আল-লাইসী (রাঃ)-কে জিজ্ঞেস করলেন, ঈদুল আযহা ও ঈদুল ফিতরে আল্লাহর রাসূল ﷺ কী পড়তেন। তিনি বললেন, দুই ঈদে তিনি পড়তেন কাফ, ওয়াল কুরআনিল মাজীদ, আর ইকতারাবাতিস সাআতু ওয়ানশাক্কাল কামার। ইমাম মুসলিম বর্ণনাটি তাঁর সহীহ গ্রন্থে এনেছেন, আলাদা কোনো মান উল্লেখ করেননি।"
          },
          {
            "en": "Ibn Kathir opens his commentary on the surah with this report and gives his own reason for the choice: the Prophet ﷺ recited the two surahs at great gatherings because they hold promise and warning, the beginning of creation and its return, tawhid, the affirmation of prophethood and other great aims. Ma'arif al-Qur'an points to the link with what comes before. Surah an-Najm closed on azifati l-azifa, the approaching has approached, in 53:57, and this surah opens on the same note, then follows it with one of its proofs.",
            "bn": "ইবন কাসীর এ সূরার তাফসীর শুরু করেন এই বর্ণনা দিয়েই, আর নিজের পক্ষ থেকে কারণটাও বলেন। বড় বড় সমাবেশে নবী ﷺ এ দুই সূরা পড়তেন, কেননা এগুলোতে আছে প্রতিশ্রুতি ও সতর্কবাণী, সৃষ্টির শুরু ও পুনরায় সৃষ্টি, তাওহিদ, নবুওয়াতের প্রমাণ এবং আরও বড় বড় উদ্দেশ্য। মাআরিফুল কুরআন আগের সূরার সঙ্গে সম্পর্কটা ধরিয়ে দেয়। সূরা আন-নাজম শেষ হয়েছিল আযিফাতিল আযিফা দিয়ে, অর্থাৎ আসন্ন বিষয়টি আসন্ন হয়েছে (৫৩:৫৭)। এ সূরা শুরু হয় সেই একই সুরে, তারপর তার পক্ষে একটি প্রমাণ সামনে আনে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verb of Closing In",
          "bn": "কাছে এসে পড়ার ক্রিয়া"
        },
        "p": [
          {
            "en": "At-Tabari explains the first verb: iqtarabat is on the pattern ifta'alat, from qurb, nearness, and it means that the Hour in which the Resurrection stands has drawn close. He reads the sentence as a warning from Allah to His servants that the Resurrection is near and the passing of this world is close, and as a command to make ready for its terrors before they fall upon people while they are heedless and distracted. Al-Qurtubi glosses iqtarabat simply as qarubat, it came near, like azifati l-azifa.",
            "bn": "প্রথম ক্রিয়াটি তাবারী খুলে বলেন। ইকতারাবাত শব্দটি ইফতাআলাত ছাঁচে গড়া, এসেছে কুরব থেকে, যার মানে নৈকট্য। অর্থ দাঁড়ায়: যে মুহূর্তে কিয়ামত কায়েম হবে, সেটি কাছে চলে এসেছে। তাবারীর মতে বাক্যটি বান্দাদের প্রতি আল্লাহর সতর্কবাণী: কিয়ামত কাছে, দুনিয়ার বিদায়ও কাছে। সেই সঙ্গে এতে আছে প্রস্তুত হওয়ার আদেশ। মানুষ যখন উদাসীন আর অন্যমনস্ক, তখনই কিয়ামতের বিভীষিকা হঠাৎ ঘাড়ে এসে পড়বে, তার আগেই প্রস্তুত হয়ে থাকতে হবে। কুরতুবী ইকতারাবাতের অর্থ করেন সংক্ষেপে কারুবাত, কাছে এসেছে, ঠিক আযিফাতিল আযিফার মতো।"
          },
          {
            "en": "How can something announced so long ago be called near? Al-Qurtubi answers that it is near in relation to what has already passed, since most of the world's span is over. Ibn Kathir sets the verse beside two others spoken in the same voice: the command of Allah has come, so do not seek to hasten it, 16:1; and mankind's reckoning has drawn near while they turn away in heedlessness, 21:1. As-Sa'di adds the human side: the Hour's time has come, and still the deniers stayed in denial, unprepared for it.",
            "bn": "যার ঘোষণা এসেছে এত আগে, তাকে কাছে বলা হয় কীভাবে? কুরতুবীর জবাব: যা পেরিয়ে গেছে তার তুলনায় এটি কাছে, কারণ দুনিয়ার আয়ুর বেশির ভাগই ফুরিয়ে গেছে। ইবন কাসীর আয়াতটিকে একই সুরের আরও দুটি আয়াতের পাশে রাখেন। একটি ১৬:১, আল্লাহর আদেশ এসে গেছে, তাই তা নিয়ে তাড়াহুড়া কোরো না। অন্যটি ২১:১, মানুষের হিসাবের সময় কাছে এসে গেছে, অথচ তারা উদাসীন হয়ে মুখ ফিরিয়ে আছে। সাদী মানুষের দিকটা যোগ করেন। কিয়ামতের সময় হয়ে এসেছে, তবু অস্বীকারকারীরা অস্বীকারেই অটল থেকেছে, তার জন্য কোনো প্রস্তুতি নেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sign Asked For",
          "bn": "চেয়ে নেওয়া নিদর্শন"
        },
        "p": [
          {
            "en": "Then the second clause, wa-nshaqqa l-qamar, and the moon split. At-Tabari says it means the moon was cleft, and that this was, as reported, in the time of the Messenger of Allah ﷺ while he was in Makkah, before his emigration to Madinah. The disbelievers of Makkah had asked him for a sign, and he showed them the splitting of the moon as proof of the truth of his words and the reality of his prophethood. When they saw it, at-Tabari continues, they turned away and denied, and said: a continuing magic; Muhammad has bewitched us.",
            "bn": "এরপর দ্বিতীয় অংশ, ওয়ানশাক্কাল কামার: আর চাঁদ ফেটে গেছে। তাবারী বলেন, এর মানে চাঁদ দুই ভাগ হয়ে গিয়েছিল। বর্ণনা অনুযায়ী ঘটনাটি ঘটেছিল আল্লাহর রাসূল ﷺ-এর জীবদ্দশায়, তিনি তখন মক্কায়, মদীনায় হিজরতের আগে। মক্কার কাফেররা তাঁর কাছে একটি নিদর্শন চেয়েছিল। তাঁর কথার সত্যতা আর নবুওয়াতের বাস্তবতার প্রমাণ হিসেবে তিনি তাদের চাঁদ ফেটে যাওয়া দেখালেন। তাবারী আরও বলেন, দেখার পর তারা মুখ ফিরিয়ে নিল, অস্বীকার করল, আর বলল: এ তো চলমান যাদু, মুহাম্মাদ আমাদের যাদু করেছে।"
          },
          {
            "en": "The other commentators consulted for this verse tell it in their own words. The Muyassar says the moon split into two halves when the disbelievers of Makkah asked the Prophet ﷺ for a sign, so he called on Allah, and Allah showed them that sign. As-Sa'di says that when the deniers asked him for something beyond the ordinary course of things to show his truthfulness, he pointed to the moon by Allah's leave, and it split into two halves, one on the mountain of Abu Qubays and one on Qu'ayqi'an, while the idolaters and others watched.",
            "bn": "এ আয়াতের অন্য তাফসীরকারেরাও নিজ নিজ ভাষায় ঘটনাটি বলেন। মুয়াসসার বলে, মক্কার কাফেররা যখন নবী ﷺ-এর কাছে নিদর্শন চাইল, তিনি আল্লাহর কাছে দোয়া করলেন, আর আল্লাহ তাদের সেই নিদর্শন দেখালেন। চাঁদ দুই টুকরো হয়ে গেল। সাদীর বর্ণনায়, অস্বীকারকারীরা তাঁর সত্যবাদিতার প্রমাণ হিসেবে স্বাভাবিক নিয়মের বাইরের কিছু দেখতে চেয়েছিল। তিনি আল্লাহর অনুমতিতে চাঁদের দিকে ইশারা করলেন। চাঁদ দুই খণ্ড হয়ে গেল, একটি খণ্ড আবু কুবাইস পাহাড়ের ওপর, অন্যটি কুআইকিআন পাহাড়ের ওপর। মুশরিকরা আর অন্যরা তখন তা নিজের চোখে দেখছিল।"
          },
          {
            "en": "As-Sa'di calls it a great sign in the upper world, which no creature could fake or conjure as an illusion. Al-Baghawi records from Muqatil that the moon split and then joined together again afterwards. At-Tabari carries a report from Ibn Mas'ud that they were with the Prophet ﷺ at Mina when it happened, and others that place it in Makkah; Ma'arif al-Qur'an's summary has him sitting at Mina in Makkah. Al-Qurtubi adds that it came at the Prophet's ﷺ request to Allah, at the time of the challenge.",
            "bn": "সাদী একে বলেন ঊর্ধ্বজগতের এক মহান নিদর্শন, যা কোনো সৃষ্টির পক্ষে নকল করা বা চোখের ভ্রম বানিয়ে দেখানো সম্ভব নয়। বাগাভী মুকাতিলের সূত্রে আনেন, চাঁদ ফেটে গিয়েছিল, পরে আবার জোড়া লেগে যায়। তাবারী ইবন মাসউদ (রাঃ)-এর একটি বর্ণনা আনেন যে ঘটনার সময় তাঁরা নবী ﷺ-এর সঙ্গে মিনায় ছিলেন। অন্য বর্ণনাগুলোতে জায়গাটি মক্কা। মাআরিফুল কুরআনের সারসংক্ষেপে তিনি তখন মক্কার মিনায় বসে ছিলেন। কুরতুবী যোগ করেন, চ্যালেঞ্জের মুহূর্তে নবী ﷺ আল্লাহর কাছে চেয়েছিলেন বলেই এ নিদর্শন এসেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Narrations from al-Bukhari",
          "bn": "বুখারীর দুটি বর্ণনা"
        },
        "p": [
          {
            "en": "Al-Baghawi does not only paraphrase. He quotes, with al-Bukhari's own chains, two of the reports in the Sahih, and Ibn Kathir cites both as well. The first is from Ibn Mas'ud, in Sahih al-Bukhari, 4864: 'The moon split in the time of the Messenger of Allah ﷺ into two parts, one part above the mountain and one part below it, and the Messenger of Allah ﷺ said: Bear witness.' Being in al-Bukhari's Sahih, it carries no separate grading from its collector.",
            "bn": "বাগাভী শুধু নিজের ভাষায় ঘটনা বলেই থামেন না। ইমাম বুখারীর নিজস্ব সনদসহ তিনি সহীহ বুখারীর দুটি বর্ণনা উদ্ধৃত করেন, আর ইবন কাসীরও দুটোই আনেন। প্রথমটি ইবন মাসউদ (রাঃ)-এর, সহীহ বুখারী, ৪৮৬৪: 'আল্লাহর রাসূল ﷺ-এর যুগে চাঁদ ফেটে দুই ভাগ হয়ে গেল, একটি ভাগ পাহাড়ের ওপরে, আরেকটি তার নিচে। তখন আল্লাহর রাসূল ﷺ বললেন: তোমরা সাক্ষী থাকো।' বর্ণনাটি সহীহ বুখারীর অন্তর্ভুক্ত, সংকলক আলাদা করে এর কোনো মান উল্লেখ করেননি।"
          },
          {
            "en": "The second is from Anas ibn Malik, in Sahih al-Bukhari, 3868: 'The people of Makkah asked the Messenger of Allah ﷺ to show them a sign, so he showed them the moon in two halves, until they saw Hira' between them.' Al-Baghawi adds, from Shayban's route through Qatada, the wording that he showed them the splitting of the moon marratayn, a word al-Qurtubi and at-Tabari also carry. Ma'arif al-Qur'an, citing Bayan al-Qur'an, says that some reports speak of the miracle occurring twice, but the more authentic reports confirm it occurred once.",
            "bn": "দ্বিতীয়টি আনাস ইবন মালিক (রাঃ)-এর, সহীহ বুখারী, ৩৮৬৮: 'মক্কাবাসীরা আল্লাহর রাসূল ﷺ-এর কাছে চাইল, তিনি যেন তাদের একটি নিদর্শন দেখান। তখন তিনি তাদের চাঁদকে দুই খণ্ড করে দেখালেন, এমনকি তারা দুই খণ্ডের মাঝখানে হেরা পাহাড় দেখতে পেল।' বাগাভী কাতাদা থেকে শাইবানের সূত্রে আরেকটি ভাষ্যও আনেন, যেখানে আছে মাররাতাইন শব্দটি: তিনি তাদের চাঁদ ফাটা দেখিয়েছিলেন দুবার। কুরতুবী আর তাবারীর কাছেও শব্দটি আছে। মাআরিফুল কুরআন বায়ানুল কুরআনের বরাতে বলে, কিছু বর্ণনায় দুবারের কথা থাকলেও অধিকতর বিশুদ্ধ বর্ণনাগুলো একবারের কথাই নিশ্চিত করে।"
          },
          {
            "en": "Ibn Kathir goes further than citing. He says the splitting took place in the time of the Messenger of Allah ﷺ, as established in mutawatir hadiths with sound chains, and he calls it a matter agreed upon among the scholars and one of the dazzling miracles. He then gathers the reports Companion by Companion: Anas, Jubayr ibn Mut'im, Ibn 'Abbas, Ibn 'Umar and Ibn Mas'ud. Ma'arif al-Qur'an names at-Tahawi and Ibn Kathir as having called these reports mutawatir, transmitted by so many that their agreement on a falsehood is inconceivable.",
            "bn": "ইবন কাসীর শুধু উদ্ধৃতিতে থামেন না। তিনি বলেন, চাঁদ ফাটার ঘটনা নবী ﷺ-এর যুগেই ঘটেছিল, সহীহ সনদের মুতাওয়াতির হাদিসে তা প্রমাণিত। তাঁর ভাষায় এ বিষয়ে আলেমদের মধ্যে ঐকমত্য আছে, আর এটি ছিল উজ্জ্বল মুজিযাগুলোর একটি। এরপর তিনি সাহাবি ধরে ধরে বর্ণনাগুলো সাজান: আনাস, জুবাইর ইবন মুতইম, ইবন আব্বাস, ইবন উমর ও ইবন মাসউদ (রাঃ)। মাআরিফুল কুরআন জানায়, ইমাম তাহাবী আর ইবন কাসীর এসব বর্ণনাকে মুতাওয়াতির বলেছেন। অর্থাৎ এত বেশি মানুষ তা বর্ণনা করেছেন যে সবাই মিলে মিথ্যায় একমত হওয়া কল্পনাও করা যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Already Split, or Still to Come",
          "bn": "ঘটে গেছে, নাকি ঘটবে"
        },
        "p": [
          {
            "en": "Al-Qurtubi reads wa-nshaqqa l-qamar as wa-qad inshaqqa l-qamar, and the moon has already split, and notes that Hudhayfa recited it that way, with qad added. This, he says, is the position of the majority of scholars, established in Sahih al-Bukhari and elsewhere from Ibn Mas'ud, Ibn 'Umar, Anas, Jubayr ibn Mut'im and Ibn 'Abbas. At-Tabari gathers the same view from the early authorities: Ibn 'Abbas said it had already passed, before the Hijra; Mujahid said they saw it split; Ibrahim and ad-Dahhak said it had passed, in Makkah.",
            "bn": "কুরতুবী ওয়ানশাক্কাল কামারকে পড়েন ওয়া কাদ ইনশাক্কাল কামার অর্থে, অর্থাৎ চাঁদ ইতিমধ্যে ফেটে গেছে। তিনি জানান, হুযায়ফা (রাঃ) আয়াতটি এভাবেই পড়তেন, কাদ শব্দটি যোগ করে। কুরতুবীর ভাষায় এটিই অধিকাংশ আলেমের মত, যা সহীহ বুখারী ও অন্যান্য গ্রন্থে ইবন মাসউদ, ইবন উমর, আনাস, জুবাইর ইবন মুতইম ও ইবন আব্বাস (রাঃ) থেকে প্রমাণিত। তাবারী প্রথম যুগের ব্যাখ্যাকারদের কাছ থেকে একই মত জড়ো করেন। ইবন আব্বাস (রাঃ) বলেছেন, ঘটনাটি ঘটে গেছে, হিজরতের আগে। মুজাহিদ বলেছেন, তারা চাঁদকে ফাটা অবস্থায় দেখেছে। ইবরাহীম ও দাহহাক বলেছেন, মক্কায় তা ঘটে গেছে।"
          },
          {
            "en": "Ibn Mas'ud's own words, cited by Ibn Kathir as in the Sahih and carried by at-Tabari through a chain of his own, are in Sahih al-Bukhari, 4825: 'Five things have passed: al-lizam, ar-Rum, al-batsha, the moon and the smoke.' It is the Companion's statement, not the Prophet's ﷺ. Al-Qurtubi then records the other side. A group said the splitting has not happened yet and is awaited: the rising of the Hour and the splitting of the moon have both drawn near, and when the Hour stands the sky will split, with the moon and all else in it. He names al-Qushayri as saying the same.",
            "bn": "ইবন মাসউদ (রাঃ)-এর নিজের কথাটি আছে সহীহ বুখারীতে, ৪৮২৫। ইবন কাসীর একে সহীহের বর্ণনা বলে উদ্ধৃত করেন, তাবারীও নিজের সনদে আনেন: 'পাঁচটি বিষয় ঘটে গেছে: লিযাম, রূম, বাতশা, চাঁদ আর ধোঁয়া।' এটি সাহাবির উক্তি, নবী ﷺ-এর বাণী নয়। এরপর কুরতুবী অন্য পক্ষের মতও তুলে ধরেন। একদল বলেছেন, চাঁদ এখনো ফাটেনি, ঘটনাটির অপেক্ষা চলছে। তাঁদের ব্যাখ্যায় কিয়ামত কায়েম হওয়া আর চাঁদ ফাটা দুটোই কাছে এসেছে। কিয়ামত যখন কায়েম হবে, তখন আকাশ ফেটে যাবে, সঙ্গে চাঁদসহ তাতে যা কিছু আছে সবই। কুরতুবী জানান, কুশাইরীও এ কথাই বলেছেন।"
          },
          {
            "en": "Al-Qurtubi adds that al-Mawardi called this the majority view, reasoning that had the moon split, nobody would have remained who did not see it, since people are equal before signs. Al-Hasan said: the Hour has drawn near, and when it comes the moon will split, after the second blowing. Al-Qurtubi answers in his own name: reliable reports establish that the moon split in Makkah, it is the apparent sense of the revelation, and not everyone had to see it, because it was a sign by night. This article reports both sides and decides between neither.",
            "bn": "কুরতুবী আরও জানান, মাওয়ারদী এ মতকেই অধিকাংশের মত বলেছেন। তাঁর যুক্তি: চাঁদ সত্যিই ফেটে থাকলে এমন কেউ বাকি থাকত না যে তা দেখেনি, কারণ নিদর্শনের সামনে সব মানুষ সমান। হাসান বলেছেন, কিয়ামত কাছে এসেছে, আর তা যখন আসবে তখন দ্বিতীয় ফুঁৎকারের পর চাঁদ ফাটবে। কুরতুবী নিজের পক্ষ থেকে এর জবাব দেন। তাঁর মতে নির্ভরযোগ্য বর্ণনাকারীদের সূত্রে প্রমাণিত যে মক্কায় চাঁদ ফেটেছিল, আর এটিই আয়াতের বাহ্যিক অর্থ। সবার দেখা জরুরি ছিল না, কারণ নিদর্শনটি ছিল রাতের। এ লেখা দুই পক্ষের কথাই তুলে ধরে, কোনো পক্ষে রায় দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Other Readings al-Qurtubi Lists",
          "bn": "কুরতুবীর তালিকায় আরও ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Al-Qurtubi lists two further readings, both introduced with qila, it has been said, and neither given a named holder. In one, wa-nshaqqa l-qamar means the matter became clear and plain, since the Arabs use the moon as a byword for whatever is evident, and he cites a line of poetry for it. In the other, the splitting is the darkness splitting away from the moon as it rises within the night, just as the dawn is called falaq because the darkness is cloven from it.",
            "bn": "কুরতুবী আরও দুটি ব্যাখ্যার উল্লেখ করেন, দুটোই শুরু হয় কীলা দিয়ে, অর্থাৎ 'বলা হয়েছে'। কোনোটির সঙ্গেই কারও নাম নেই। প্রথম ব্যাখ্যায় ওয়ানশাক্কাল কামার মানে বিষয়টি পরিষ্কার হয়ে গেছে। আরবরা যে কোনো স্পষ্ট জিনিসের উপমা দেয় চাঁদ দিয়ে, আর এর পক্ষে তিনি একটি কবিতার চরণ আনেন। দ্বিতীয় ব্যাখ্যায় ফেটে যাওয়া মানে রাতের ভেতর চাঁদ ওঠার সময় তার চারপাশ থেকে অন্ধকার সরে যাওয়া। ঠিক যেমন ভোরকে ফালাক বলা হয়, কারণ অন্ধকার চিরে ভোর বেরিয়ে আসে।"
          },
          {
            "en": "He also records a point about word order. Ibn Kaysan said the verse is a case of fronting and delay, so that its sense is: the moon split, and the Hour drew near. Al-Qurtubi recalls al-Farra's rule, given earlier at 53:8, that when two verbs are close in meaning you may put either one first. Alongside all of these, al-Qurtubi's own position stays as he states it in his own name: that the moon split in Makkah, and that this is the apparent sense of the text. The reader is given the whole range of what was said.",
            "bn": "শব্দের ক্রম নিয়েও তিনি একটি কথা উল্লেখ করেন। ইবন কাইসান বলেছেন, আয়াতে আগের কথা পরে আর পরের কথা আগে এসেছে। তাঁর মতে অর্থটা এমন: চাঁদ ফেটেছে, আর কিয়ামত কাছে এসেছে। কুরতুবী এখানে ফাররার একটি নিয়ম মনে করিয়ে দেন, যা ৫৩:৮ আয়াতের আলোচনায় আগেই এসেছে। দুটি ক্রিয়ার অর্থ কাছাকাছি হলে যেকোনোটিকে আগে আনা যায়। এসব ব্যাখ্যার পাশাপাশি কুরতুবী নিজের নামে যে মত দেন, তা অপরিবর্তিত থাকে: মক্কায় চাঁদ ফেটেছিল, আর আয়াতের বাহ্যিক অর্থ এটাই। পাঠকের সামনে থাকল আলেমদের বক্তব্যের পুরো পরিসর।"
          }
        ]
      },
      {
        "h": {
          "en": "Ask the Travellers",
          "bn": "মুসাফিরদের জিজ্ঞেস করো"
        },
        "p": [
          {
            "en": "What did the people who saw it say? At-Tabari and al-Baghawi each carry, with his own chain, a report from Masruq from Ibn Mas'ud: the moon split in the time of the Messenger of Allah ﷺ, and Quraysh said, this is the magic of Ibn Abi Kabsha; he has bewitched you, so ask the travellers. They asked them, and the travellers said: yes, we saw it. The report ends: then Allah revealed iqtarabati s-sa'atu wa-nshaqqa l-qamar. Neither commentator grades it in the text consulted.",
            "bn": "যারা নিজের চোখে দেখেছিল, তারা কী বলেছিল? তাবারী ও বাগাভী দুজনেই নিজ নিজ সনদে মাসরূকের মাধ্যমে ইবন মাসউদ (রাঃ)-এর একটি বর্ণনা আনেন। আল্লাহর রাসূল ﷺ-এর যুগে চাঁদ ফেটে গেল। কুরাইশরা বলল, এ ইবন আবী কাবশার যাদু, সে তোমাদের যাদু করেছে, মুসাফিরদের জিজ্ঞেস করো। তারা মুসাফিরদের জিজ্ঞেস করল। মুসাফিররা বলল: হ্যাঁ, আমরাও দেখেছি। বর্ণনার শেষে আছে, তখন আল্লাহ নাজিল করলেন ইকতারাবাতিস সাআতু ওয়ানশাক্কাল কামার। যে পাঠ হাতে আছে, তাতে দুজনের কেউই বর্ণনাটির মান উল্লেখ করেননি।"
          },
          {
            "en": "Jubayr ibn Mut'im's report, which Ibn Kathir cites from Imam Ahmad, gives the same exchange more briefly: they said, Muhammad has bewitched us, then said, if he has bewitched us, he cannot bewitch all the people. The next verse, 54:2, records the outcome: if they see a sign, they turn away and say, a continuing magic. That verse has its own place. What 54:1 to 54:3 describe is one group's response to one sign at one time. The verses license nothing against any living person or community.",
            "bn": "ইবন কাসীর ইমাম আহমাদের সূত্রে জুবাইর ইবন মুতইম (রাঃ)-এর একটি বর্ণনা আনেন। তাতে একই কথাবার্তা আরও সংক্ষেপে আছে। তারা বলল, মুহাম্মাদ আমাদের যাদু করেছে। পরে বলল, আমাদের যাদু করলেও সব মানুষকে তো সে যাদু করতে পারবে না। পরের আয়াত ৫৪:২ জানিয়ে দেয় শেষে কী হলো: নিদর্শন দেখলে তারা মুখ ফিরিয়ে নেয় আর বলে, এ তো চলমান যাদু। সে আয়াতের আলোচনা তার নিজের জায়গায়। ৫৪:১ থেকে ৫৪:৩ আয়াতে আছে এক সময়ে, এক নিদর্শনের সামনে, এক দলের প্রতিক্রিয়া। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াতগুলো কোনো কিছুরই অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Today the Training Ground",
          "bn": "আজ প্রস্তুতির মাঠ"
        },
        "p": [
          {
            "en": "At-Tabari and Ibn Kathir both preserve a Friday sermon given by Hudhayfa at al-Mada'in, told by Abu 'Abd ar-Rahman as-Sulami, who attended it with his father. Hudhayfa recited the verse and said: the Hour has drawn near, the moon has split, the world has announced its departure; today is the training ground, and tomorrow the race. The son asked his father whether people would be racing tomorrow. His father answered: my son, you are ignorant; it is only the race in deeds. These are Hudhayfa's words, not a hadith of the Prophet ﷺ.",
            "bn": "তাবারী ও ইবন কাসীর দুজনেই মাদায়েনে হুযায়ফা (রাঃ)-এর একটি জুমার খুতবা সংরক্ষণ করেছেন। বর্ণনা করেছেন আবু আবদির রহমান আস-সুলামী, যিনি বাবার সঙ্গে সেখানে উপস্থিত ছিলেন। হুযায়ফা (রাঃ) আয়াতটি তিলাওয়াত করে বললেন: কিয়ামত কাছে এসে গেছে, চাঁদ ফেটে গেছে, দুনিয়া বিদায়ের ঘোষণা দিয়েছে। আজ প্রস্তুতির মাঠ, কাল দৌড়। ছেলে বাবাকে জিজ্ঞেস করল, কাল কি তাহলে মানুষ দৌড় প্রতিযোগিতায় নামবে? বাবা বললেন: বাবা, তুমি অবুঝ, এ তো কেবল আমলের দৌড়। এগুলো হুযায়ফা (রাঃ)-এর কথা, নবী ﷺ-এর হাদিস নয়।"
          },
          {
            "en": "The next Friday Hudhayfa repeated it and added the ending: the final point is the Fire, and the winner is whoever is first to reach the Garden. The sermon makes at-Tabari's reading of the verse concrete: news that the Hour is near is a command to get ready now. As-Sa'di's note supplies the other half of the picture. The deniers had been shown great signs, the kind on which human beings believe, and still they stayed unprepared. Nearness, on its own, makes no one ready. The training is what the verse asks for.",
            "bn": "পরের জুমায় হুযায়ফা (রাঃ) একই কথা আবার বললেন, আর শেষে যোগ করলেন: শেষ সীমা জাহান্নাম, আর বিজয়ী সে, যে সবার আগে জান্নাতে পৌঁছায়। তাবারী আয়াতটিকে যেভাবে পড়েছেন, খুতবাটি তাকে চোখের সামনে এনে দেয়। কিয়ামত কাছে, এ খবরের মানেই হলো এখনই প্রস্তুত হও। সাদীর কথায় ছবির বাকি অর্ধেকটা পাওয়া যায়। অস্বীকারকারীদের এমন সব বড় নিদর্শন দেখানো হয়েছিল, যা দেখে মানুষ ঈমান আনে। তবু তারা অপ্রস্তুতই রয়ে গেল। কিয়ামত শুধু কাছে এলেই কেউ প্রস্তুত হয়ে যায় না। আয়াত চায় সেই প্রস্তুতিটাই।"
          }
        ]
      }
    ]
  },
  "54:2": {
    "sections": [
      {
        "h": {
          "en": "Seeing, Turning, Then Speaking",
          "bn": "দেখা, মুখ ফেরানো, তারপর কথা"
        },
        "p": [
          {
            "en": "Wa-in yaraw ayatan yu'ridu wa-yaqulu sihrun mustamirr: and if they see a sign, they turn away and say, sihrun mustamirr. The seven Arabic words follow straight on from 54:1, where the Hour has drawn near and the moon has split. The verse is built as a condition, and three verbs carry it: they see, they turn away, they say. No verb of weighing or thinking stands between the seeing and the turning. The sentence passes from the eye to the back, and from the back to the tongue.",
            "bn": "ওয়া ইন ইয়ারাও আয়াতাই ইউ'রিদূ ওয়া ইয়াকূলূ সিহরুম মুসতামির: আর তারা কোনো নিদর্শন দেখলে মুখ ফিরিয়ে নেয় এবং বলে, সিহরুম মুসতামির। আরবি সাতটি শব্দ সরাসরি ৫৪:১ আয়াতের পরে আসে, যেখানে কিয়ামত কাছে এসেছে আর চাঁদ ফেটে গেছে। আয়াতটি শর্তবাক্য, তাকে বহন করে তিনটি ক্রিয়া: দেখে, মুখ ফেরায়, বলে। দেখা আর মুখ ফেরানোর মাঝখানে ভাবা বা যাচাই করার কোনো ক্রিয়া নেই। বাক্যটা চোখ থেকে সোজা চলে যায় পিঠ ফেরানোয়, আর সেখান থেকে মুখের কথায়।"
          },
          {
            "en": "At-Tabari opens the sentence out. If the idolaters see a mark that points them to the reality of Muhammad's ﷺ prophethood, and an indication of his truthfulness in what he brought from their Lord, they turn from it and go off denying it, refusing that it could be certain truth. Ibn Kathir glosses ayah as proof, argument and demonstration, and the turning away as this: they do not yield to it, but turn from it and leave it behind their backs. The Muyassar says they turn from believing in him and accepting him.",
            "bn": "তাবারী বাক্যটা খুলে বলেন। মুশরিকরা যদি এমন কোনো আলামত দেখে, যা মুহাম্মাদ ﷺ-এর নবুওয়াতের বাস্তবতা দেখিয়ে দেয়, আর রবের কাছ থেকে তিনি যা এনেছেন তাতে তাঁর সত্যবাদিতার প্রমাণ দেয়, তবে তারা তা থেকে মুখ ফিরিয়ে নেয়। অস্বীকার করতে করতে চলে যায়, মানতে চায় না যে এটা নিশ্চিত সত্য হতে পারে। ইবন কাসীর আয়াত শব্দের অর্থ করেন দলিল, যুক্তি ও প্রমাণ। আর মুখ ফেরানোর ব্যাখ্যা দেন এভাবে: তারা তার কাছে নত হয় না, বরং তা থেকে সরে যায় আর পিঠের পেছনে ফেলে রাখে। মুয়াসসার বলে, তারা তাঁর প্রতি ঈমান আনা আর তাঁকে সত্য বলে মেনে নেওয়া থেকে মুখ ফেরায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Proof That They Saw It",
          "bn": "তারা যে দেখেছিল, তার প্রমাণ"
        },
        "p": [
          {
            "en": "Al-Qurtubi draws a conclusion from the first clause: this shows that they saw the moon split. The verse is then the witnesses' own answer to 54:1. At-Tabari gives that answer in their voice: this is magic with which Muhammad has bewitched us, when by his magic he made us imagine that we saw the moon cleft in two. Ibn Kathir has them say: what we witnessed of these proofs is magic worked on us. Ma'arif al-Qur'an says the Quraysh alleged that the sign they saw was an illusion and false.",
            "bn": "প্রথম অংশ থেকে কুরতুবী একটা সিদ্ধান্ত টানেন: এ থেকে বোঝা যায়, তারা চাঁদ ফেটে যাওয়া দেখেছিল। তাহলে আয়াতটি হলো ৫৪:১ আয়াতের ঘটনার প্রত্যক্ষদর্শীদের নিজেদের জবাব। তাবারী জবাবটা তাদের মুখেই বসান: এ তো যাদু, মুহাম্মাদ আমাদের যাদু করেছে। তার যাদুর জোরে আমাদের মনে হয়েছে যে আমরা চাঁদকে দুই ভাগ হতে দেখছি। ইবন কাসীরের ভাষায় তারা বলে: যেসব প্রমাণ আমরা দেখলাম, সেগুলো আমাদের ওপর করা যাদু। মাআরিফুল কুরআন বলে, কুরাইশরা দাবি করেছিল, তারা যে নিদর্শন দেখেছে তা চোখের ভ্রম, মিথ্যা।"
          },
          {
            "en": "At-Tabari also carries a short report from Sufyan: when the moon split into two pieces, one piece behind the mountain and the other gone off, the idolaters said on seeing it, sihrun mustamirr. Ibn Kathir's English abridgement records from Ibn Jarir that Ibn 'Abbas said of these two verses: this happened before the Hijra; the moon split and they saw it in two parts. The commentators read the verse as speech that followed a sight, not as a judgement on a rumour heard at second hand.",
            "bn": "তাবারী সুফইয়ানের একটি ছোট বর্ণনাও আনেন। চাঁদ যখন দুই টুকরো হলো, এক টুকরো পাহাড়ের ওপাশে আর অন্য টুকরো সরে গেল, মুশরিকরা তা দেখে বলল: সিহরুম মুসতামির। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণে ইবন জারীরের সূত্রে আছে, ইবন আব্বাস (রাঃ) এ দুই আয়াত সম্পর্কে বলেছেন: এটা হিজরতের আগের ঘটনা, চাঁদ ফেটে গিয়েছিল আর তারা তাকে দুই ভাগে দেখেছিল। তাফসীরকারেরা তাই আয়াতটিকে পড়েন চোখে দেখার পরের কথা হিসেবে। লোকমুখে শোনা কোনো গুজব নিয়ে মন্তব্য হিসেবে নয়।"
          },
          {
            "en": "As-Sa'di describes the moment before the words. They witnessed something whose like they had never seen, and had not even heard had happened to any messenger before. They were dazzled by it, yet faith did not enter their hearts, and Allah did not will good for them, so they fled to their slander and their transgression. The commentator's order matters for a reader: astonishment came first, and it was real, but astonishment is not faith. Something can amaze a person and leave him exactly where he stood.",
            "bn": "কথাগুলো বলার আগের মুহূর্তটা সা'দী বর্ণনা করেন। তারা এমন কিছু দেখল, যার মতো কিছু আগে কখনো দেখেনি। আগের কোনো রাসূলের বেলায় এমন কিছু ঘটেছে বলে শোনেওনি। তারা হতভম্ব হয়ে গেল, তবু ঈমান তাদের অন্তরে ঢুকল না। আল্লাহও তাদের কল্যাণ চাননি। তাই তারা ছুটে গেল নিজেদের অপবাদ আর সীমালঙ্ঘনের আশ্রয়ে। সা'দীর এই ক্রমটা পাঠকের জন্য গুরুত্বপূর্ণ। বিস্ময় এসেছিল আগে, আর তা সত্যিই এসেছিল। কিন্তু বিস্ময় আর ঈমান এক জিনিস নয়। কোনো কিছু মানুষকে তাক লাগিয়ে দিয়েও ঠিক যেখানে ছিল সেখানেই রেখে যেতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Magic That Will Not Last",
          "bn": "যে যাদু টিকবে না"
        },
        "p": [
          {
            "en": "Everything then turns on mustamirr, and the commentators read it in more than one way. The first reading is passing, soon gone. At-Tabari gives it as his own: magic that is going, from the Arabs' saying qad marra hadha s-sihr, this magic has passed, when it has gone. He says the people of interpretation said the same, and names Mujahid, through Ibn Abi Najih by two chains, with one word: dhahib, going. He gives Qatada, through Ma'mar, with the same word.",
            "bn": "এরপর সবকিছু ঘুরছে মুসতামির শব্দটিকে ঘিরে, আর তাফসীরকারেরা একে একাধিকভাবে পড়েন। প্রথম পাঠ: চলে যাবে, শিগগিরই মিলিয়ে যাবে। তাবারী এটিকে নিজের মত হিসেবে দেন: যে যাদু চলে যাচ্ছে। আরবরা বলে কাদ মাররা হাযাস সিহর, এ যাদু পেরিয়ে গেছে, অর্থাৎ চলে গেছে। শব্দটি সেখান থেকেই। তাবারী বলেন, তাফসীরবিদেরাও একই কথা বলেছেন। প্রমাণ হিসেবে মুজাহিদের কথা আনেন, ইবন আবী নাজীহের মাধ্যমে দুটি সনদে, এক শব্দে: যাহিব, চলে যাওয়া। মা'মারের মাধ্যমে কাতাদার কাছ থেকেও একই শব্দ আনেন।"
          },
          {
            "en": "A longer report from Qatada, through Sa'id, gives the shape of the whole habit: when the people of misguidance see one of the signs of Allah, they say, this is only the work of magic; it will soon pass and go. Ibn Kathir names Mujahid, Qatada and others for going, and adds his own gloss: void, fading away, with no permanence. The Muyassar has the same chain of words. Al-Baghawi gives going, it will go and come to nothing, from marra and istamarra, and he sets the pair beside qarra and istaqarra.",
            "bn": "সাঈদের মাধ্যমে কাতাদার আরেকটি দীর্ঘ বর্ণনায় গোটা অভ্যাসটার চেহারা ধরা পড়ে। পথভ্রষ্ট লোকেরা আল্লাহর কোনো নিদর্শন দেখলে বলে: এ তো যাদুর কাজ ছাড়া কিছু নয়, শিগগিরই পেরিয়ে চলে যাবে। ইবন কাসীর চলে যাওয়া অর্থের জন্য মুজাহিদ, কাতাদা ও আরও কয়েকজনের নাম নেন। নিজের দিক থেকে যোগ করেন: বাতিল, মিলিয়ে যাওয়া, যার কোনো স্থায়িত্ব নেই। মুয়াসসারেও একই শব্দগুলো পরপর আসে। বাগাভী বলেন: চলে যাচ্ছে, চলে যাবে আর বাতিল হয়ে যাবে। শব্দটি মাররা ও ইসতামাররা থেকে, আর তিনি এ জোড়াকে কাররা ও ইসতাকাররার পাশে রাখেন।"
          },
          {
            "en": "Al-Qurtubi gives the same derivation, from marra sh-shay'u wa-stamarra, a thing went, and lists those who held it: Anas, Qatada, Mujahid, al-Farra', al-Kisa'i and Abu 'Ubayda; an-Nahhas, he adds, chose it. Ma'arif al-Qur'an adds a note for readers of Urdu and Persian, where the word usually means lasting or enduring. In Arabic, it says, it is sometimes used for passing away, and Mujahid and Qatada apply that sense here: the Quraysh claimed the effect of the sign would soon diminish and fade.",
            "bn": "কুরতুবীও একই উৎস দেখান, মাররাশ শাইউ ওয়াসতামাররা, অর্থাৎ জিনিসটা চলে গেল। যাঁরা এ মত দিয়েছেন তাঁদের নাম তিনি গুনে দেন: আনাস (রাঃ), কাতাদা, মুজাহিদ, ফাররা, কিসাঈ ও আবু উবাইদা। সঙ্গে জানান, নাহহাস এ মতটিই বেছে নিয়েছেন। মাআরিফুল কুরআন উর্দু ও ফারসি পাঠকের জন্য একটা কথা যোগ করে। ওসব ভাষায় শব্দটির চলতি অর্থ স্থায়ী, টেকসই। কিন্তু আরবিতে, মাআরিফ বলে, কখনো কখনো এর মানে হয় চলে যাওয়া, শেষ হয়ে যাওয়া। মুজাহিদ ও কাতাদা এখানে সে অর্থই নিয়েছেন। কুরাইশদের দাবি ছিল, নিদর্শনটির প্রভাব শিগগিরই কমে মিলিয়ে যাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Rope Twisted Hard",
          "bn": "শক্ত করে পাকানো দড়ি"
        },
        "p": [
          {
            "en": "The second reading runs almost the other way: strong, firm, overpowering. Al-Qurtubi gives it from Abu l-'Aliya and ad-Dahhak: firm, strong, severe, from mirra, strength, and he cites a line of Laqit about a resolve that grew firm, hard of will, neither worn out nor feeble. Al-Baghawi has the same two names and the same sense: strong and severe, rising above every other magic. Ma'arif al-Qur'an reports Abu l-'Aliya and ad-Dahhak too, and puts it plainly: a very potent sorcery.",
            "bn": "দ্বিতীয় পাঠ প্রায় উল্টো দিকে যায়: শক্তিশালী, মজবুত, সবকিছু ছাপিয়ে যাওয়া। কুরতুবী এটি আনেন আবুল আলিয়া ও দাহহাকের সূত্রে: সুদৃঢ়, শক্তিশালী, কঠিন। শব্দটি মির্রা থেকে, যার মানে শক্তি। সঙ্গে তিনি লাকীতের একটি কবিতার চরণ আনেন, যেখানে এক সংকল্পের কথা আছে, যা পোক্ত হয়ে উঠেছে, দৃঢ় তার ইচ্ছা, না জরাগ্রস্ত, না দুর্বল। বাগাভীও একই দুই নাম আর একই অর্থ দেন: শক্তিশালী, কঠিন, অন্য সব যাদুর ওপরে। মাআরিফুল কুরআনও আবুল আলিয়া ও দাহহাকের মত উল্লেখ করে, আর সোজা ভাষায় বলে: অত্যন্ত জোরালো যাদু।"
          },
          {
            "en": "The image behind this reading is a rope. At-Tabari reports it from an unnamed Basran scholar of Arabic: mustamirr is the istif'al form from imrar, from the saying marra l-hablu, the rope hardened and grew strong, and amrartuhu, I twisted it hard. On that view the phrase means severe magic. Al-Qurtubi gives the same derivation to al-Akhfash, and al-Baghawi spells it out in the same terms. At-Tabari leads with going; the rope reading he reports after it without comment. Both senses are put in the same deniers' mouths.",
            "bn": "এ পাঠের পেছনে আছে দড়ির ছবি। তাবারী এটি আনেন বসরার এক আরবি ভাষাবিদের সূত্রে, নাম বলেননি। তাঁর মতে মুসতামির শব্দটি ইমরার থেকে ইসতিফআল ছাঁচে গড়া। আরবরা বলে মাররাল হাবলু, অর্থাৎ দড়িটা শক্ত আর মজবুত হয়ে গেছে। আবার বলে আমরারতুহু, আমি একে কষে পাকিয়েছি। এ মতে কথাটির মানে কঠিন যাদু। কুরতুবী একই উৎস আখফাশের নামে দেন, আর বাগাভীও একই ভাষায় খুলে বলেন। তাবারী শুরু করেন চলে যাওয়ার অর্থ দিয়ে, দড়ির পাঠটি পরে কোনো মন্তব্য ছাড়াই উল্লেখ করেন। দুটো অর্থই বসানো হয়েছে একই অস্বীকারকারীদের মুখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Bitter, Piercing, or All Alike",
          "bn": "তিক্ত, ভেদকারী, নাকি সব একরকম"
        },
        "p": [
          {
            "en": "Al-Qurtubi does not stop at two. It is said, he writes, that the word comes from bitterness: amarra sh-shay'u, a thing became bitter. Ar-Rabi' said penetrating, nafidh. Yaman said proceeding, madin. Abu 'Ubayda is given again with void. And it is said, lasting, for which al-Qurtubi quotes Imru' al-Qays: wa-laysa 'ala shay'in qawimin bi-mustamirr, and nothing upright is mustamirr, that is, lasting. Each gloss pulls the same root letters towards a different picture of the charge.",
            "bn": "কুরতুবী দুই মতে থামেন না। তিনি লেখেন, বলা হয়েছে শব্দটি তিক্ততা থেকে এসেছে: আমাররাশ শাইউ, জিনিসটা তেতো হয়ে গেল। রাবী বলেছেন নাফিয, ভেদ করে যায় এমন। ইয়ামান বলেছেন মাদিন, চলমান। আবু উবাইদার নামে আবার আসে বাতিল অর্থটি। আরও বলা হয়েছে, স্থায়ী। এর পক্ষে কুরতুবী ইমরুল কায়সের একটি চরণ আনেন: ওয়া লাইসা আলা শাইয়িন কাবীমিন বিমুসতামির, কোনো খাড়া জিনিসই মুসতামির নয়, অর্থাৎ স্থায়ী নয়। প্রতিটি ব্যাখ্যা একই মূল বর্ণগুলোকে অভিযোগটির ভিন্ন এক ছবির দিকে টেনে নেয়।"
          },
          {
            "en": "Two more glosses close his list. One: it resembles itself throughout, meaning that, as the deniers put it, Muhammad's ﷺ acts have run on in this one manner, so that nothing he brings has reality and all of it is illusion. The other: it has passed from the earth to the sky. Al-Qurtubi ranks none of these beyond noting an-Nahhas's choice. The same word ends 54:19, on the day of 'Ad, where the commentators hear continuance, bitterness and tight twisting; that article lays out those readings, so they are not repeated here.",
            "bn": "তাঁর তালিকা শেষ হয় আরও দুটি ব্যাখ্যায়। একটি: পুরোটাই একরকম, অর্থাৎ অস্বীকারকারীদের ভাষায়, মুহাম্মাদ ﷺ-এর সব কাজ এই একই ধারায় চলে আসছে, তিনি যা আনেন তার কোনো বাস্তবতা নেই, সবই চোখের ভেলকি। অন্যটি: এ যাদু জমিন থেকে আকাশ পর্যন্ত পৌঁছে গেছে। নাহহাস কোনটি বেছে নিয়েছেন সেটুকু জানানো ছাড়া কুরতুবী কোনো মতকে অন্যটির ওপরে রাখেন না। একই শব্দ ৫৪:১৯ আয়াতের শেষেও আছে, আদ জাতির দিনের বর্ণনায়। সেখানে তাফসীরকারেরা শোনেন ধারাবাহিকতা, তিক্ততা আর কষে পাকানোর অর্থ। সেই প্রবন্ধে পাঠগুলো খুলে বলা আছে, তাই এখানে আর পুনরাবৃত্তি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Us, and Others Besides",
          "bn": "আমাদের, আর অন্যদেরও"
        },
        "p": [
          {
            "en": "As-Sa'di reads the word through what came just before it. The deniers had said, Muhammad has bewitched us, and had proposed a test: ask whoever arrives from a journey, since a man who could bewitch you could not bewitch someone who was not there. The travellers' account belongs to 54:1 and is told there. Here as-Sa'di's point is what they said once every arrival confirmed it: sihrun mustamirr, he has bewitched us and bewitched others besides us. On his reading the word stretches the charge to cover the new witnesses.",
            "bn": "সা'দী শব্দটিকে পড়েন ঠিক আগের ঘটনার আলোয়। অস্বীকারকারীরা বলেছিল, মুহাম্মাদ আমাদের যাদু করেছে। সঙ্গে একটা পরীক্ষার কথাও বলেছিল: সফর থেকে যে-ই আসে তাকে জিজ্ঞেস করো, কারণ যে তোমাদের যাদু করতে পারে, সে অনুপস্থিত কাউকে যাদু করতে পারবে না। মুসাফিরদের সেই কাহিনি ৫৪:১ আয়াতের, সেখানেই বলা আছে। এখানে সা'দীর কথা হলো, প্রত্যেক আগন্তুক ঘটনার সত্যতা জানানোর পর তারা কী বলল: সিহরুম মুসতামির, সে আমাদেরও যাদু করেছে, অন্যদেরও। তাঁর পাঠে শব্দটি অভিযোগকে টেনে লম্বা করে নতুন সাক্ষীদেরও তার ভেতরে ঢুকিয়ে নেয়।"
          },
          {
            "en": "As-Sa'di's judgement on it is blunt: this is slander that passes only with the most foolish of people and those furthest from guidance and reason. The point is not that the deniers lacked intelligence, but that the explanation they chose could no longer be tested. If every new witness is simply added to the bewitched, then no witness can count. A claim that absorbs every piece of evidence against it has stopped being a claim about the world and become a way of not looking at it.",
            "bn": "এ নিয়ে সা'দীর রায় স্পষ্ট: এটা এমন অপবাদ, যা কেবল সবচেয়ে নির্বোধ আর হিদায়াত ও বুদ্ধি থেকে সবচেয়ে দূরের লোকদের কাছেই চলে। এখানে কথা অস্বীকারকারীদের বুদ্ধির অভাব নিয়ে নয়। কথা হলো, তারা যে ব্যাখ্যা বেছে নিল, তা আর যাচাই করার উপায় রইল না। প্রত্যেক নতুন সাক্ষীকে যদি যাদুগ্রস্তদের দলে ঢুকিয়ে দেওয়া হয়, তবে কোনো সাক্ষ্যেরই আর দাম থাকে না। যে দাবি নিজের বিরুদ্ধে আসা সব প্রমাণ গিলে ফেলে, তা আর দুনিয়া সম্পর্কে কোনো দাবি থাকে না। হয়ে যায় দুনিয়ার দিকে না তাকানোর একটা কৌশল।"
          },
          {
            "en": "At-Tabari adds a comparison from ad-Dahhak: they said it as the idolaters say when the moon is eclipsed, this is the work of sorcerers. A sky that does something unexpected is handed straight to sorcery, and the question of what it might mean is never asked. Ad-Dahhak's name thus stands in two places: with the strong reading of the word in al-Qurtubi and al-Baghawi, and with this comparison in at-Tabari. The two reports concern different things, the meaning of the word and the habit behind it.",
            "bn": "তাবারী দাহহাকের একটি তুলনা যোগ করেন: তারা কথাটা বলেছিল সেভাবেই, যেভাবে চন্দ্রগ্রহণ হলে মুশরিকরা বলে, এ তো যাদুকরদের কাজ। আকাশে অপ্রত্যাশিত কিছু ঘটলেই তা যাদুর ঘাড়ে চাপিয়ে দেওয়া হয়। এর মানে কী হতে পারে, সে প্রশ্ন আর ওঠেই না। দাহহাকের নাম তাই দুই জায়গায় আসে। কুরতুবী ও বাগাভীতে শব্দটির শক্তিশালী অর্থের সঙ্গে, আর তাবারীতে এই তুলনার সঙ্গে। দুটি বর্ণনার বিষয় আলাদা: একটি শব্দের অর্থ নিয়ে, অন্যটি তার পেছনের অভ্যাস নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Any Sign, Not Only This",
          "bn": "শুধু এটি নয়, যেকোনো নিদর্শন"
        },
        "p": [
          {
            "en": "As-Sa'di then makes a point from the wording itself. The verse does not turn its pronoun back to the splitting of the moon. It does not say wa-in yarawha, and if they see it; it says wa-in yaraw ayatan, and if they see a sign. So, he writes, this was not a denial of this one sign only: every sign that comes to them, they stand ready to meet with falsehood and rejection. Their aim was not to follow the truth and guidance, only to follow desire.",
            "bn": "এরপর সা'দী আয়াতের শব্দচয়ন থেকেই একটি কথা বের করেন। আয়াতের সর্বনাম চাঁদ ফেটে যাওয়ার দিকে ফেরেনি। আয়াত বলেনি ওয়া ইন ইয়ারাওহা, যদি তারা সেটা দেখে। বলেছে ওয়া ইন ইয়ারাও আয়াতান, যদি তারা কোনো নিদর্শন দেখে। তাই, সা'দী লেখেন, এ অস্বীকার কেবল এই একটি নিদর্শনের বেলায় নয়। যে নিদর্শনই তাদের কাছে আসুক, তারা বাতিল কথা আর প্রত্যাখ্যান দিয়ে তার মোকাবিলা করতে তৈরি। তাদের লক্ষ্য সত্য আর হিদায়াতের অনুসরণ ছিল না, ছিল কেবল প্রবৃত্তির অনুসরণ।"
          },
          {
            "en": "That last phrase looks ahead to 54:3, wa-kadhdhabu wa-ttaba'u ahwa'ahum, and they denied and followed their desires. Ibn Kathir explains it there as rejecting the truth when it came to them and following what their lusts and desires called them to. Ibn Kathir also sets the sura's opening beside 21:1, where reckoning draws near for mankind while they turn away in heedlessness, mu'ridun, from the same root as yu'ridu here, and beside 16:1, Allah's command has come, so do not seek to hasten it.",
            "bn": "শেষ কথাটি সামনের ৫৪:৩ আয়াতের দিকে ইঙ্গিত করে: ওয়া কাযযাবূ ওয়াত্তাবাঊ আহওয়াআহুম, তারা মিথ্যা বলে উড়িয়ে দিল আর নিজেদের খেয়ালখুশির পেছনে চলল। ইবন কাসীর সেখানে ব্যাখ্যা দেন: সত্য যখন তাদের কাছে এল, তারা তা প্রত্যাখ্যান করল, আর কামনা-বাসনা তাদের যেদিকে ডাকল সেদিকেই চলল। ইবন কাসীর সূরার শুরুটাকে ২১:১ আয়াতের পাশেও রাখেন। সেখানে মানুষের হিসাব কাছে এসেছে, অথচ তারা উদাসীন হয়ে মুখ ফিরিয়ে আছে, মু'রিদূন, এখানকার ইউ'রিদূ শব্দের একই ধাতু থেকে। আর রাখেন ১৬:১ আয়াতের পাশে: আল্লাহর আদেশ এসে গেছে, তাই তা নিয়ে তাড়াহুড়া কোরো না।"
          },
          {
            "en": "The narrations about the splitting, from Anas, Ibn Mas'ud, Ibn 'Abbas and others, several of which Ibn Kathir traces to al-Bukhari and Muslim, concern 54:1 and are given in its article. No tafsir read for this verse attaches a further sound narration to 54:2 itself. Two reports touch its words and are only mentioned: Jubayr ibn Mut'im's, which Ibn Kathir says only Imam Ahmad recorded with its chain, with a similar one in al-Bayhaqi's Dala'il; and one from Ibn 'Abbas in al-Qurtubi, given without a collection. Neither is quoted here.",
            "bn": "চাঁদ ফেটে যাওয়া নিয়ে আনাস (রাঃ), ইবন মাসঊদ (রাঃ), ইবন আব্বাস (রাঃ) ও অন্যদের বর্ণনাগুলো, যার কয়েকটি ইবন কাসীর বুখারী ও মুসলিমের সূত্রে দেখান, ৫৪:১ আয়াতের বিষয়। সেগুলো সেই আয়াতের প্রবন্ধে আছে। এ আয়াতের জন্য পড়া কোনো তাফসীর ৫৪:২ আয়াতের সঙ্গে আলাদা কোনো সহীহ বর্ণনা জুড়ে দেয়নি। দুটি বর্ণনা এর শব্দ ছুঁয়ে যায়, তবে এখানে কেবল উল্লেখ করা হলো। একটি জুবাইর ইবন মুতইম (রাঃ)-এর, যার ব্যাপারে ইবন কাসীর বলেন, এই সনদে কেবল ইমাম আহমাদ এটি এনেছেন, আর বাইহাকীর দালাইলে অন্য সনদে এর কাছাকাছি একটি বর্ণনা আছে। অন্যটি কুরতুবীতে ইবন আব্বাস (রাঃ)-এর সূত্রে, কোনো গ্রন্থের নাম ছাড়া। কোনোটিই এখানে উদ্ধৃত করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Word Settles In",
          "bn": "শব্দটা মনে বসে যাওয়ার আগে"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what it describes: how the idolaters of Quraysh met the signs set before them, at one time, in one town. It licenses nothing against any living person or community. It gives no reader the right to fasten its words on a neighbour who does not share his faith, or to call another person's doubt turning away from signs. The commentators read it as a record of a response, and the response it records is one a reader can find in himself.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: এক সময়ে, এক শহরে, কুরাইশের মুশরিকরা তাদের সামনে রাখা নিদর্শনের মোকাবিলা কীভাবে করেছিল। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। ভিন্ন বিশ্বাসের প্রতিবেশীর গায়ে এর শব্দগুলো সেঁটে দেওয়ার, কিংবা অন্য কারও সংশয়কে নিদর্শন থেকে মুখ ফেরানো বলে দেওয়ার অধিকারও কোনো পাঠককে দেয় না। তাফসীরকারেরা একে পড়েন একটি প্রতিক্রিয়ার বিবরণ হিসেবে। আর সেই প্রতিক্রিয়া পাঠক খুঁজে পেতে পারেন নিজের ভেতরেই।"
          },
          {
            "en": "Each reading of mustamirr names a way of staying unmoved. It will pass: wait out the feeling, and the sign that shook you will fade on its own. It is strong: admit the force of what you saw, and still call it a trick. Both leave the hearer where he stood. As-Sa'di's point cuts deepest, because the answer was ready before the sign arrived. A reader can ask, after a verse that stopped him or a loss that shook him, whether he let it work, or reached for a word that made it small.",
            "bn": "মুসতামির শব্দের প্রতিটি পাঠ যেন না নড়ার একেকটা কৌশলের নাম। এ তো কেটে যাবে: অনুভূতিটা পার হতে দাও, যে নিদর্শন নাড়িয়ে দিয়েছিল তা নিজে থেকেই ফিকে হয়ে যাবে। এ তো জোরালো: যা দেখলে তার শক্তি মেনে নাও, তবু একে ভেলকি বলো। দুটোতেই শ্রোতা যেখানে ছিল সেখানেই থাকে। সা'দীর কথাটা সবচেয়ে গভীরে লাগে, কারণ নিদর্শন আসার আগেই জবাব তৈরি ছিল। তাই কোনো আয়াত থামিয়ে দিলে বা কোনো ক্ষতি নাড়িয়ে দিলে পাঠক নিজেকে জিজ্ঞেস করতে পারেন: আমি কি তাকে ভেতরে কাজ করতে দিয়েছি, নাকি এমন এক শব্দ খুঁজে নিয়েছি যা তাকে ছোট করে দেয়?"
          }
        ]
      }
    ]
  },
  "54:4": {
    "sections": [
      {
        "h": {
          "en": "Told Before They Refused",
          "bn": "অস্বীকারের আগেই জানানো"
        },
        "p": [
          {
            "en": "Wa-laqad ja'ahum mina l-anba'i ma fihi muzdajar: and there has already come to them, of the news, that in which there is deterrence. Seven Arabic words, and they arrive straight after a scene of refusal. In 54:1 the Hour draws near and the moon splits. In 54:2 the onlookers turn away from a sign and call it passing magic. In 54:3 they deny and follow their desires, and are told that every matter will settle. The fourth verse turns from what they saw to what they had already been told.",
            "bn": "ওয়া লাকাদ জাআহুম মিনাল আনবাই মা ফীহি মুযদাজার: তাদের কাছে তো এমন সংবাদ এসেছেই, যাতে আছে থামিয়ে দেওয়ার মতো উপদেশ। আরবিতে মোট সাতটি শব্দ, আর তা আসে একটানা প্রত্যাখ্যানের দৃশ্যের ঠিক পরে। ৫৪:১ আয়াতে কিয়ামত কাছে এসেছে, চাঁদ দুই ভাগ হয়েছে। ৫৪:২ আয়াতে দর্শকেরা নিদর্শন দেখে মুখ ফিরিয়ে নিয়েছে, বলেছে এ তো চলতি জাদু। ৫৪:৩ আয়াতে তারা মিথ্যা বলে উড়িয়ে দিয়েছে, নিজেদের খেয়ালখুশির পেছনে চলেছে, আর শুনেছে যে প্রতিটি বিষয় একদিন স্থির হবেই। চতুর্থ আয়াত তাদের চোখে দেখা জিনিস থেকে সরে আসে তাদের আগেই শোনা কথার দিকে।"
          },
          {
            "en": "At-Tabari names the people meant and ties them straight back to the verse before. Those to whom the news came, he says, are the idolaters of Quraysh who denied the signs of Allah and followed their desires. The Muyassar also says the disbelievers of Quraysh, and al-Baghawi says the people of Makkah. As-Sa'di introduces the verse by its purpose: Allah says it to make clear that they had no sound intention and no following of guidance. On his framing, the verse removes an excuse before anyone can offer it.",
            "bn": "কাদের কথা বলা হচ্ছে, তাবারী তা স্পষ্ট করে দেন এবং আগের আয়াতের সঙ্গে সরাসরি জুড়ে দেন। তাঁর ভাষায় এরা কুরাইশের সেই মুশরিকরা, যারা আল্লাহর আয়াতকে মিথ্যা বলেছিল আর নিজেদের খেয়ালখুশির অনুসরণ করেছিল। মুয়াসসারও বলে কুরাইশের কাফিরদের কথা, আর বাগাভী বলেন মক্কাবাসীর কথা। সা'দী আয়াতটির শুরুতেই এর উদ্দেশ্য বলে দেন: আল্লাহ এ কথা বলছেন এটা দেখাতে যে তাদের কোনো সৎ উদ্দেশ্য ছিল না, হেদায়াত মেনে চলার ইচ্ছাও ছিল না। তাঁর এই উপস্থাপনায় আয়াতটি এমন এক অজুহাত আগেভাগেই বাতিল করে দেয়, যা কেউ তখনো মুখে আনেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Reports Had Reached Them",
          "bn": "কোন খবর তাদের কাছে পৌঁছেছিল"
        },
        "p": [
          {
            "en": "Ibn Kathir explains mina l-anba' as reports of the stories of the nations that denied the messengers, and of the punishment, exemplary penalty and torment that came down on them, as recited to them in this Qur'an. At-Tabari says much the same: reports of past nations who had denied Allah's messengers just as these were doing, and on whom Allah brought the punishments He has narrated in this Qur'an. The Muyassar and al-Baghawi also speak of the news of the nations that denied, al-Baghawi adding the words: in the Qur'an.",
            "bn": "ইবন কাসীর মিনাল আনবা-র ব্যাখ্যা দেন এভাবে: রাসূলদের অস্বীকারকারী জাতিগুলোর কাহিনির খবর, আর তাদের উপর নেমে আসা শাস্তি, দৃষ্টান্তমূলক সাজা ও আজাবের খবর, যা এই কুরআনে তাদের সামনে তেলাওয়াত করা হয়। তাবারীর কথাও প্রায় একই। বিগত জাতিগুলো এদের মতোই আল্লাহর রাসূলদের মিথ্যা বলেছিল, আর আল্লাহ তাদের উপর যে শাস্তি নামিয়েছিলেন তার বিবরণ তিনি এই কুরআনে দিয়েছেন। মুয়াসসার ও বাগাভীও অস্বীকারকারী জাতিগুলোর সংবাদের কথা বলেন। বাগাভী সঙ্গে জুড়ে দেন: কুরআনে।"
          },
          {
            "en": "Two other glosses draw the circle differently. At-Tabari records from Qatada, through his own chain, a short gloss on the whole verse: that is, this Qur'an. On that wording the news is the Book itself and not only the stories inside it. As-Sa'di widens the word in another direction. The anba', he says, are the reports, both earlier and later, and the manifest miracles. His list reaches beyond the past alone, and counts plain signs among what had already come to them.",
            "bn": "আরও দুটি ব্যাখ্যা গণ্ডিটা টানে অন্যভাবে। তাবারী নিজের সনদে কাতাদা থেকে পুরো আয়াতের এক সংক্ষিপ্ত ব্যাখ্যা বর্ণনা করেন: অর্থাৎ এই কুরআন। এই ভাষ্যে সংবাদ বলতে শুধু কুরআনের ভেতরের কাহিনিগুলো নয়, গোটা কিতাবটাই। সা'দী শব্দটিকে প্রসারিত করেন অন্য দিকে। তাঁর মতে আনবা মানে আগের ও পরের সব খবর, সেই সঙ্গে প্রকাশ্য মুজিযাগুলোও। তাঁর তালিকা কেবল অতীতের গণ্ডিতে আটকে থাকে না। যা তাদের কাছে আগেই এসে গেছে, তার মধ্যে তিনি স্পষ্ট নিদর্শনগুলোকেও গোনেন।"
          },
          {
            "en": "So the commentators give three ways of drawing the word's edge: the reports of nations that denied, which most of them name; the Qur'an itself, in Qatada's gloss; and reports of every time together with open miracles, in as-Sa'di's. Each stands in its own author's words, and this article does not choose between them. What they share is the verse's own claim: the information had already arrived, before the deniers turned away from the sign and settled on their verdict of magic.",
            "bn": "তাহলে শব্দটির সীমা টানার তিনটি ধরন পাওয়া গেল। বেশির ভাগ তাফসীরকারের কাছে এ হলো অস্বীকারকারী জাতিগুলোর খবর। কাতাদার ব্যাখ্যায় স্বয়ং কুরআন। আর সা'দীর ব্যাখ্যায় সব কালের খবর, সঙ্গে প্রকাশ্য মুজিযা। প্রতিটি মত তার বক্তার নিজের ভাষায় রইল, এ লেখা এর কোনোটিকে বেছে নেয় না। তিনটির মধ্যে যা এক, তা আয়াতেরই দাবি: খবর আগেই পৌঁছে গিয়েছিল। অস্বীকারকারীরা নিদর্শন থেকে মুখ ফেরানোর আর জাদু বলে রায় দেওয়ার আগেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Some of the News, Chosen",
          "bn": "বাছাই করা কিছু খবর"
        },
        "p": [
          {
            "en": "Al-Qurtubi reads the min of mina l-anba' as partitive: some of the news, not all of it. Of those reports, he says, Allah mentioned what He knew they needed and what held healing for them. There were matters beyond these, but He related to us only what He knew we had need of, and was silent about everything else. On his reading the accounts in the Qur'an are a selection, and the selection was made for the listeners and for their need.",
            "bn": "কুরতুবী মিনাল আনবা-র মিন শব্দটিকে আংশিক অর্থে পড়েন: সব খবর নয়, কিছু খবর। তিনি বলেন, সেসব খবরের মধ্যে আল্লাহ সেটুকুই উল্লেখ করেছেন যা তাদের দরকার বলে তিনি জানতেন, আর যাতে তাদের জন্য শিফা ছিল। এর বাইরেও আরও অনেক ঘটনা ছিল। কিন্তু আমাদের যা প্রয়োজন বলে তিনি জানতেন, শুধু তা-ই আমাদের শুনিয়েছেন, বাকিটা নিয়ে নীরব থেকেছেন। তাঁর পাঠে কুরআনের কাহিনিগুলো তাই বাছাই করা, আর বাছাইটা হয়েছে শ্রোতাদের কথা ভেবে, তাদের প্রয়োজন মেপে।"
          },
          {
            "en": "That reading changes how the stories can be approached. A reader who wants every name, date and detail of a destroyed people will not find them in the text, and al-Qurtubi's comment gives a reason: the accounts were cut to the measure of need. What remains is what heals and what restrains. The question the verse leaves, then, is not how much is known about those nations. It is whether the part that was told has done the work it was told for.",
            "bn": "এ পাঠ কাহিনিগুলোর দিকে তাকানোর ভঙ্গিই বদলে দেয়। ধ্বংস হয়ে যাওয়া কোনো জাতির প্রতিটি নাম, সাল আর খুঁটিনাটি যে পাঠক খোঁজেন, কুরআনে তিনি তা পাবেন না। কুরতুবীর মন্তব্যে এর কারণও মেলে: বিবরণগুলো ছাঁটা হয়েছে প্রয়োজনের মাপে। যা রয়ে গেছে, তা আরোগ্য দেয় আর থামিয়ে রাখে। কাজেই আয়াতের রেখে যাওয়া প্রশ্নটা এ নয় যে ওই জাতিগুলো সম্পর্কে কতটা জানা আছে। প্রশ্ন হলো, যেটুকু বলা হয়েছে, যে কাজের জন্য বলা হয়েছে সে কাজটা তা করতে পেরেছে কি না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Ta' That Became a Dal",
          "bn": "তা যখন দাল হয়ে গেল"
        },
        "p": [
          {
            "en": "The key word, muzdajar, is built from zajr, to check someone or drive him back. At-Tabari names its pattern in a phrase: it is mufta'al from zajr. Al-Baghawi and al-Qurtubi both note that its base shape would be muztajar, and that the ta' of the pattern was turned into a dal. The word that reaches the ear, in other words, already carries a small sound change, and al-Qurtubi is the one who explains why it happened.",
            "bn": "মূল শব্দ মুযদাজার এসেছে যাজর থেকে, যার অর্থ কাউকে আটকানো বা পেছনে হটিয়ে দেওয়া। তাবারী এক কথায় এর গঠন বলে দেন: যাজর থেকে মুফতাআল ওজনের শব্দ। বাগাভী ও কুরতুবী দুজনেই জানান, শব্দটির মূল চেহারা হতো মুযতাজার, পরে ওজনের তা (ت) অক্ষরটি দাল (د) হয়ে গেছে। অর্থাৎ যে শব্দ কানে আসে, তার ভেতরে আগেই ছোট্ট একটা ধ্বনি-বদল ঘটে আছে। কেন ঘটল, সে ব্যাখ্যা দেন কুরতুবী।"
          },
          {
            "en": "The ta', he says, is a whispered letter and the zay a voiced letter, so the ta' was replaced by a dal, which matches the ta' in its point of articulation and the zay in its voicing. He gives the usage too: zajartuhu fa-nzajara, I checked him and he held back, which he explains as kafaftuhu fa-kaff, I restrained him and he refrained. He also reports, from az-Zamakhshari, a reading muzzajar, with the ta' turned into a zay and merged into it, and adds nothing on who read it so.",
            "bn": "তিনি বলেন, তা (ت) হলো মাহমূস বা চাপা স্বরের অক্ষর, আর যা (ز) অক্ষরটি মাজহূর বা জোরালো স্বরের। তাই তা-অক্ষরের জায়গায় এসেছে দাল। উচ্চারণের স্থানে দাল মেলে তা-অক্ষরের সঙ্গে, আর স্বরের জোরে মেলে যা-অক্ষরের সঙ্গে। শব্দের ব্যবহারও তিনি দেখান: যাজারতুহু ফানযাজারা, আমি তাকে আটকালাম আর সে থেমে গেল। এর ব্যাখ্যায় বলেন কাফাফতুহু ফাকাফফা, আমি তাকে বিরত রাখলাম আর সে বিরত হলো। যামাখশারী থেকে তিনি মুয্যাজার পাঠটিও উল্লেখ করেন, যেখানে তা-অক্ষর বদলে যা-অক্ষর হয়ে আগের যা-অক্ষরের সঙ্গে মিশে গেছে। কারা এভাবে পড়েছেন, সে বিষয়ে তিনি আর কিছু বলেন না।"
          },
          {
            "en": "Al-Qurtubi then cites a line by an unnamed poet about a man who no longer goes after the fair women: he has become muzdajaran 'an hawahu, held back from his desire. The poet's hawa is the singular of the ahwa' that the deniers followed in 54:3. The line and the verse sit on either side of the same movement: a desire that runs ahead, and something that checks it. In the poem the check worked. In the surah, the next verse says, the warnings did not avail.",
            "bn": "এরপর কুরতুবী এক অজ্ঞাতনামা কবির পঙ্‌ক্তি উদ্ধৃত করেন। সেখানে এক লোকের কথা, যে আর সুন্দরী নারীদের পেছনে ছোটে না, সে হয়ে গেছে মুযদাজারান আন হাওয়াহু, নিজের কামনা থেকে নিবৃত্ত। কবির এই হাওয়া শব্দটি একবচন। ৫৪:৩ আয়াতে অস্বীকারকারীরা যে আহওয়া-র অনুসরণ করেছিল, তা এরই বহুবচন। কবিতার পঙ্‌ক্তি আর আয়াত তাই একই টানাপোড়েনের দুই দিকে দাঁড়িয়ে। একদিকে কামনা ছুটে চলে, অন্যদিকে কিছু একটা তাকে থামায়। কবিতায় সেই থামানো কাজে লেগেছিল। সূরায় পরের আয়াত জানিয়ে দেয়, সতর্কবাণী কোনো কাজে আসেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "What Checks, and Where to Stop",
          "bn": "যা আটকায়, যেখানে থামতে হয়"
        },
        "p": [
          {
            "en": "On the meaning, the glosses share a centre and differ at the edges. At-Tabari: what deters them and drives them back from the denial of Allah's signs in which they persist. Ibn Kathir: something that admonishes them against associating partners with Allah and against carrying on in denial. As-Sa'di: a deterrent that drives them back from their error and misguidance. The Muyassar adds a measure: what is enough to deter them from their disbelief and their straying.",
            "bn": "অর্থের প্রশ্নে ব্যাখ্যাগুলোর কেন্দ্র এক, কিনারায় কিছু তফাত। তাবারীর ভাষায়: যা তাদের আটকায় আর পেছনে হটিয়ে দেয় আল্লাহর আয়াত অস্বীকারের সেই অবস্থান থেকে, যাতে তারা অনড় হয়ে আছে। ইবন কাসীরের ভাষায়: এমন কিছু, যা তাদের শিরক থেকে আর অস্বীকারে লেগে থাকা থেকে উপদেশ দিয়ে ফেরায়। সা'দীর ভাষায়: এক বাধা, যা তাদের বিপথগামিতা আর গোমরাহি থেকে ফিরিয়ে রাখে। মুয়াসসার এর সঙ্গে একটা মাপও জুড়ে দেয়: তাদের কুফর আর পথভ্রষ্টতা থেকে আটকানোর জন্য যতটুকু যথেষ্ট।"
          },
          {
            "en": "At-Tabari then lists two early glosses from a different angle. Mujahid, through Ibn Abi Najih, said of muzdajar: muntaha, an end point or limit. Sufyan said the same in almost the same words: al-muzdajar is al-muntaha. On this gloss the word names the place where a person is meant to stop, rather than the warning that tells him so. Al-Qurtubi's own definition sits near it: muzdajar comes from zajr, and zajr, he says, is intiha', desisting.",
            "bn": "এরপর তাবারী ভিন্ন দিক থেকে আসা প্রথম যুগের দুটি ব্যাখ্যা উল্লেখ করেন। ইবন আবী নাজীহের সূত্রে মুজাহিদ মুযদাজার সম্পর্কে বলেছেন: মুনতাহা, অর্থাৎ শেষ সীমা। সুফিয়ানও প্রায় একই শব্দে একই কথা বলেছেন: আল-মুযদাজার মানে আল-মুনতাহা। এই ব্যাখ্যায় শব্দটি সতর্কবাণীর নাম নয়। এটা সেই জায়গার নাম, যেখানে মানুষের থেমে যাওয়ার কথা। কুরতুবীর নিজের সংজ্ঞাও এর কাছাকাছি। তিনি বলেন, মুযদাজার এসেছে যাজর থেকে, আর যাজর মানে ইনতিহা, অর্থাৎ বিরত হওয়া।"
          },
          {
            "en": "Al-Baghawi treats the word as a verbal noun meaning izdijar, being held back, and explains it as prohibition and admonition; zajartuhu and izdajartuhu, he notes, are both said of forbidding someone from evil. At-Tabari, for his part, places Mujahid and Sufyan under the heading that the interpreters said something like what he himself said. A thing that restrains, a limit at which to stop, an act of restraint: the article leaves the glosses side by side, as at-Tabari does.",
            "bn": "বাগাভী শব্দটিকে মাসদার বা ক্রিয়াবাচক বিশেষ্য হিসেবে নেন, যার অর্থ ইযদিজার, অর্থাৎ নিবৃত্ত হওয়া। তাঁর ব্যাখ্যায় এর মানে নিষেধ ও উপদেশ। তিনি জানান, কাউকে মন্দ কাজ থেকে নিষেধ করলে বলা হয় যাজারতুহু, আবার ইযদাজারতুহু। তাবারী নিজে মুজাহিদ ও সুফিয়ানের কথাকে রাখেন এই শিরোনামের নিচে যে তাফসীরকারেরা তাঁর কথার মতোই বলেছেন। যা আটকায়, যে সীমায় থামতে হয়, কিংবা থেমে যাওয়ার কাজটি: তাবারীর মতো এ লেখাও ব্যাখ্যাগুলোকে পাশাপাশি রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Enough, Had It Been Accepted",
          "bn": "যথেষ্ট, যদি তারা মেনে নিত"
        },
        "p": [
          {
            "en": "Two small words in the commentaries carry much of the verse's weight. The Muyassar says the news held kifaya, a sufficiency, to deter them. Al-Qurtubi adds a condition: the news held what would have deterred them from disbelief law qabiluhu, had they accepted it. Between those two words lies the whole difficulty. The warning was adequate to its task. What it could not do was accept itself on their behalf, and the verse places the failure with those who heard.",
            "bn": "তাফসীরের দুটি ছোট্ট শব্দ আয়াতের ভারের অনেকটাই বহন করে। মুয়াসসার বলে, সেই খবরে তাদের থামানোর জন্য কিফায়া ছিল, অর্থাৎ যথেষ্ট পরিমাণ। কুরতুবী একটি শর্ত জুড়ে দেন: খবরে এমন কিছু ছিল যা তাদের কুফর থেকে থামিয়ে দিত, লাও কাবিলূহু, যদি তারা তা মেনে নিত। পুরো সমস্যাটা এই দুই শব্দের মাঝখানে। সতর্কবাণী তার কাজের জন্য যথেষ্টই ছিল। শুধু তাদের হয়ে নিজেকে মেনে নেওয়া তার পক্ষে সম্ভব ছিল না। ব্যর্থতার দায় তাই শ্রোতাদের ঘাড়েই পড়ে।"
          },
          {
            "en": "The next verse names the outcome. 54:5 calls the news hikmatun balighah, wisdom that reaches its mark, and then says the warnings did not avail. Ibn Kathir, commenting on the two verses together, sets that line beside 6:149 and 10:101; those belong to the discussion of 54:5. Then 54:6 tells the Prophet ﷺ to turn away from them, and the surah moves to the Day of the caller, which the articles on 54:7 and 54:8 have already described.",
            "bn": "পরের আয়াত পরিণতির কথা জানায়। ৫৪:৫ আয়াত এই খবরকে বলে হিকমাতুন বালিগাহ, লক্ষ্যে পৌঁছে যাওয়া প্রজ্ঞা, তারপর বলে সতর্কবাণী কোনো কাজে আসেনি। ইবন কাসীর দুই আয়াত একসঙ্গে ব্যাখ্যা করতে গিয়ে এ কথার পাশে রাখেন ৬:১৪৯ ও ১০:১০১ আয়াত। সে আলোচনা ৫৪:৫ আয়াতের জায়গা। এরপর ৫৪:৬ আয়াতে নবী ﷺ-কে বলা হয় তাদের থেকে মুখ ফিরিয়ে নিতে। সূরা তখন চলে যায় আহ্বানকারীর সেই দিনের দিকে, যার বর্ণনা ৫৪:৭ ও ৫৪:৮ আয়াতের লেখায় আগেই এসেছে।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it. The narrations in Ibn Kathir's comment on this group of verses concern the splitting of the moon and the nearness of the Hour, and belong with 54:1, whose article sets out two of them from al-Bukhari. Ma'arif al-Qur'an, commenting on 54:3 to 54:7 together, speaks only of the phrase every matter will settle, from 54:3, and says nothing particular to this verse.",
            "bn": "এ আয়াতের জন্য সংগৃহীত কোনো তাফসীরে এর সঙ্গে কোনো হাদীস যুক্ত করা হয়নি। এই আয়াতগুচ্ছের ব্যাখ্যায় ইবন কাসীর যেসব বর্ণনা এনেছেন, সেগুলো চাঁদ দ্বিখণ্ডিত হওয়া আর কিয়ামত নিকটবর্তী হওয়া নিয়ে। সেগুলোর জায়গা ৫৪:১ আয়াত, যার লেখায় বুখারী থেকে তার দুটি বর্ণনা দেওয়া আছে। মাআরিফুল কুরআন ৫৪:৩ থেকে ৫৪:৭ পর্যন্ত একসঙ্গে আলোচনা করেছে। সেখানে কথা শুধু ৫৪:৩ আয়াতের প্রতিটি বিষয় স্থির হবেই অংশটি নিয়ে, এ আয়াত নিয়ে আলাদা কিছু নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Root Returns at 54:9",
          "bn": "৫৪:৯ আয়াতে একই ধাতু"
        },
        "p": [
          {
            "en": "The surah itself goes on to lay out accounts of the kind this verse speaks of: the people of Nuh (AS) from 54:9, 'Ad from 54:18, Thamud from 54:23, the people of Lut (AS) from 54:33, and Pharaoh's people from 54:41. A reader who reaches 54:9 meets the same root again. Nuh's people called him a madman, wa-zdujir: and he was driven back. It is the same eighth form as muzdajar, now in the passive, and now aimed at a messenger.",
            "bn": "এ আয়াত যে ধরনের খবরের কথা বলে, সূরা নিজেই এরপর তেমন বিবরণ একে একে সাজিয়ে দেয়। ৫৪:৯ থেকে নূহ (আঃ)-এর জাতি, ৫৪:১৮ থেকে আদ, ৫৪:২৩ থেকে সামূদ, ৫৪:৩৩ থেকে লূত (আঃ)-এর জাতি, আর ৫৪:৪১ থেকে ফিরআউনের লোকজন। ৫৪:৯ আয়াতে পৌঁছে পাঠক আবার একই ধাতুর দেখা পান। নূহের জাতি তাঁকে পাগল বলেছিল, ওয়াযদুজির: আর তাঁকে হটিয়ে দেওয়া হয়েছিল। শব্দটি মুযদাজারের মতোই অষ্টম রূপের ক্রিয়া, তবে এবার কর্মবাচ্যে, আর এবার তার লক্ষ্য একজন রাসূল।"
          },
          {
            "en": "This observation comes from the text, not from a commentator, and it should be held lightly. The news that ought to have held the deniers back is told through a people who turned restraint the other way: instead of holding themselves back, they tried to hold back the man who warned them. What 54:9 says in full belongs to its own page. After 'Ad, the refrain at 54:22 asks whether anyone will take heed, and the article on that verse already sets out the glosses that read it as being held back by the verses.",
            "bn": "এ পর্যবেক্ষণ আয়াতের শব্দ থেকে নেওয়া, কোনো তাফসীরকারের কথা নয়। তাই একে হালকা হাতেই ধরা উচিত। যে খবর অস্বীকারকারীদের থামিয়ে দেওয়ার কথা ছিল, তা বলা হয়েছে এমন এক জাতির মধ্য দিয়ে, যারা থামানোকে উল্টো দিকে ঘুরিয়ে দিয়েছিল। নিজেদের থামানোর বদলে তারা থামাতে চেয়েছিল সতর্ককারী মানুষটিকেই। ৫৪:৯ আয়াতের পুরো কথা তার নিজের জায়গায় আলোচনার বিষয়। আদের পরে ৫৪:২২ আয়াতের ঘুরে আসা বাক্যটি প্রশ্ন করে, কেউ কি উপদেশ নেবে? সেই আয়াতের লেখায় আয়াতের মাধ্যমে থেমে যাওয়ার অর্থে পড়া ব্যাখ্যাগুলো আগেই এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Restraint, Not a Weapon",
          "bn": "থামানোর জন্য, আঘাতের জন্য নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks of the deniers of Quraysh, as the commentators identify them, and of nations whose end the Qur'an has narrated. It describes what the text describes. It licenses nothing against any living person or community: it gives no one the right to name a present-day people as the heirs of 'Ad or Thamud, or to read a modern disaster as one of these punishments. The news was told as a restraint, and it is misused when it is turned into a verdict on others.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। তাফসীরকারদের বর্ণনা অনুযায়ী আয়াতটি কুরাইশের অস্বীকারকারীদের কথা বলে, আর বলে সেসব জাতির কথা যাদের পরিণতি কুরআন বর্ণনা করেছে। পাঠে যা আছে, আয়াত শুধু তা-ই বর্ণনা করে। বর্তমানের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। আজকের কোনো জাতিকে আদ বা সামূদের উত্তরসূরি বলার অধিকার এটি কাউকে দেয় না। এ যুগের কোনো দুর্যোগকে ওই শাস্তিগুলোর একটি বলে পড়ার অধিকারও দেয় না। খবরগুলো বলা হয়েছে থামানোর জন্য। অন্যের বিরুদ্ধে রায় বানালে তার অপব্যবহার হয়।"
          },
          {
            "en": "What the verse does ask is turned inward. The deniers had the news, and by the Muyassar's word it was enough; what they lacked, in al-Qurtubi's condition, was acceptance. Most people who read this surah have heard the same accounts many times. The test the verse sets them is small and practical: whether one story they already know has, even once, stopped a hand or a word before it moved. Al-Qurtubi's remark that the stories were chosen for need suggests that each was meant for exactly that.",
            "bn": "আয়াত যা চায়, তা ভেতরের দিকে ফেরানো। অস্বীকারকারীদের কাছে খবর ছিল, আর মুয়াসসারের ভাষায় তা যথেষ্ট ছিল। কুরতুবীর শর্ত অনুযায়ী তাদের যা ছিল না, তা হলো মেনে নেওয়া। এ সূরা যাঁরা পড়েন, তাঁদের বেশির ভাগই এই কাহিনিগুলো বহুবার শুনেছেন। আয়াত তাঁদের সামনে যে পরীক্ষা রাখে, তা ছোট আর বাস্তব। জানা কোনো একটি কাহিনি কি অন্তত একবার কোনো হাত বা কোনো কথাকে এগোনোর আগেই থামিয়ে দিয়েছে? প্রয়োজন মেপে কাহিনিগুলো বাছাই করা হয়েছে, কুরতুবীর এ মন্তব্য ইঙ্গিত দেয় যে প্রতিটি কাহিনির উদ্দেশ্য ঠিক এটাই।"
          },
          {
            "en": "A muzdajar works only on someone who lets it work. The same verse that tells of news already sent also implies a hearer free to accept it or not, and the surah's later refrains keep asking that hearer the same question. The news is in hand. The stories of the nations are short, chosen, and told for a purpose. What remains open is whether, when the next desire runs ahead, any of them will be allowed to reach it in time.",
            "bn": "মুযদাজার কেবল তার উপরই কাজ করে, যে তাকে কাজ করতে দেয়। যে আয়াত আগেই পাঠানো খবরের কথা বলে, তার ভেতরেই আছে এমন এক শ্রোতার ইঙ্গিত, যে মেনে নিতেও পারে, না-ও নিতে পারে। সূরার পরের ঘুরে আসা বাক্যগুলো সেই শ্রোতাকে বারবার একই প্রশ্ন করে। খবর হাতে এসে গেছে। জাতিগুলোর কাহিনি সংক্ষিপ্ত, বাছাই করা, আর একটা উদ্দেশ্য নিয়ে বলা। খোলা থাকে শুধু একটি প্রশ্ন: পরের বার কামনা যখন আগে ছুটে যাবে, এর কোনো একটি কাহিনিকে কি সময়মতো তার নাগাল পেতে দেওয়া হবে?"
          }
        ]
      }
    ]
  },
  "54:7": {
    "sections": [
      {
        "h": {
          "en": "A Sentence Across Three Verses",
          "bn": "তিনটি আয়াত জুড়ে এক বাক্য"
        },
        "p": [
          {
            "en": "Khushsha'an absaruhum yakhrujuna mina l-ajdathi ka-annahum jaradun muntashir: their eyes humbled, they come out of the graves as though they were locusts spreading. The verse does not open a new sentence. It completes a picture begun in 54:6, where the Prophet ﷺ is told to turn away from the deniers on the day the caller calls to a terrible thing, and it runs on into 54:8, where they hasten towards that caller. Ibn Kathir, in the abridged English, reads the three verses as a single passage about the terrible end that awaits the disbelievers.",
            "bn": "খুশশাআন আবসারুহুম ইয়াখরুজূনা মিনাল আজদাসি কাআন্নাহুম জারাদুম মুনতাশির: অবনত চোখে তারা কবর থেকে বেরিয়ে আসবে, যেন ছড়িয়ে পড়া পঙ্গপাল। আয়াতটি নতুন কোনো বাক্য শুরু করে না। ছবিটা শুরু হয়েছে ৫৪:৬ আয়াতে। সেখানে নবী ﷺ-কে বলা হয়েছে অস্বীকারকারীদের থেকে মুখ ফিরিয়ে নিতে, সেই দিনের অপেক্ষায় যেদিন আহ্বানকারী এক ভয়াবহ জিনিসের দিকে ডাকবেন। আর ছবিটা গড়িয়ে গেছে ৫৪:৮ পর্যন্ত, যেখানে তারা সেই আহ্বানকারীর দিকে ছুটে যায়। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ তিনটি আয়াতকে একটানা একটি অংশ হিসেবে পড়ে, যার বিষয় কাফিরদের জন্য অপেক্ষা করে থাকা ভয়াবহ পরিণতি।"
          },
          {
            "en": "Al-Qurtubi shows how tightly the words are bound together. Khushsha'an is in the accusative as a hal, a word describing the state of someone, and he offers two anchors for it. If it describes the pronoun in 'anhum, from them, near the start of 54:6, then pausing after 'anhum is poor, because the description would be cut off from the people it describes. If it describes the subject of yakhrujuna, they come out, the pause after 'anhum is allowed. On both readings the lowered eyes belong to the people the passage has been speaking about.",
            "bn": "শব্দগুলো কতটা আঁটসাঁট করে বাঁধা, কুরতুবী তা দেখান। খুশশাআন শব্দটি হাল হিসেবে নসব অবস্থায় আছে। হাল মানে এমন শব্দ, যা কারও তখনকার অবস্থা বোঝায়। শব্দটি কার অবস্থা বোঝাচ্ছে, তা নিয়ে তিনি দুটি সম্ভাবনা দেখান। এক, এটি যদি ৫৪:৬ আয়াতের শুরুর দিকের আনহুম (তাদের থেকে) শব্দের সর্বনামের অবস্থা হয়, তবে আনহুম-এ থামা ভালো নয়। কারণ তখন অবস্থার বর্ণনাটা যাদের, তাদের থেকেই বিচ্ছিন্ন হয়ে যায়। দুই, এটি যদি ইয়াখরুজূনা (তারা বেরিয়ে আসবে) ক্রিয়ার কর্তার অবস্থা হয়, তবে আনহুম-এ থামা চলে। দুই পাঠেই নত চোখগুলো সেই লোকদেরই, যাদের কথা এ অংশ জুড়ে চলছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Eyes Lowered in Abasement",
          "bn": "লাঞ্ছনায় নুয়ে পড়া চোখ"
        },
        "p": [
          {
            "en": "What does khushsha' mean when it is said of eyes? At-Tabari answers: abased are their eyes, humbled, with no injury in them. The lowering is a state of disgrace, then, and not damage to sight. He adds that the people of interpretation said the same, and gives Qatada's words through his chain: abased are their eyes. Ibn Kathir, in the Arabic, uses the same gloss, dhalilatun absaruhum, and al-Muyassar opens with it too. The core meaning is settled among them without dispute.",
            "bn": "চোখের বেলায় খুশূ মানে কী? তাবারীর উত্তর: তাদের চোখ লাঞ্ছিত, অবনত, অথচ চোখে কোনো আঘাত নেই। অর্থাৎ চোখ নুয়ে পড়েছে অপমানের অবস্থায়, দৃষ্টিশক্তির কোনো ক্ষতিতে নয়। তিনি যোগ করেন, তাফসীরকারেরাও এ কথাই বলেছেন। নিজের সনদে তিনি কাতাদার কথা আনেন: তাদের চোখ লাঞ্ছিত। ইবন কাসীর আরবিতে একই ব্যাখ্যা দেন, যালীলাতান আবসারুহুম, আর মুয়াসসারও শুরু করে এ কথা দিয়েই। মূল অর্থে তাঁদের মধ্যে কোনো মতভেদ নেই।"
          },
          {
            "en": "Al-Qurtubi defines the word from the language. Khushu' in the eye is submission and abasement. People say khasha'a and ikhtasha'a when someone has been humbled, and khasha'a bi-basarihi means he lowered his gaze. Both senses meet in this verse: the eyes are cast down, and the casting down is a sign of disgrace. Al-Baghawi glosses the phrase as abased and submissive at the sight of the punishment, which ties the lowered eyes to what those eyes are now seeing.",
            "bn": "কুরতুবী শব্দটির অর্থ বের করেন ভাষা থেকে। চোখের খুশূ মানে নতি আর লাঞ্ছনা। কেউ অপমানিত হলে আরবরা বলে খাশাআ বা ইখতাশাআ। আর খাশাআ বিবাসারিহি মানে সে দৃষ্টি নামিয়ে নিল। এ আয়াতে দুটো অর্থই মিলেছে: চোখ নিচের দিকে নামানো, আর সেই নামানোটাই অপমানের চিহ্ন। বাগাভী শব্দগুচ্ছটির ব্যাখ্যা দেন এভাবে: আযাব দেখে লাঞ্ছিত ও অবনত। এভাবে তিনি চোখ নামানোকে জুড়ে দেন সেই দৃশ্যের সঙ্গে, যা চোখগুলো তখন দেখছে।"
          },
          {
            "en": "As-Sa'di looks inward for the cause. Their eyes are humbled, he says, from the terror and fright that has reached their hearts, so that the hearts submitted and were abased, and the eyes were lowered because of it. Al-Baghawi locates the cause in what the eyes see, as-Sa'di in what the heart already feels. Ibn Kathir's abridged English puts it in a phrase: their eyes will be covered with disgrace. Every gloss turns on that same word, and none of them softens it.",
            "bn": "সা'দী কারণটা খোঁজেন ভেতরে। তাঁর মতে, যে আতঙ্ক আর ভয় তাদের অন্তরে পৌঁছেছে, তাতেই অন্তর নত ও লাঞ্ছিত হয়েছে, আর সে কারণেই চোখ নুয়ে পড়েছে। বাগাভী কারণ খোঁজেন চোখ যা দেখছে তাতে, সা'দী অন্তর যা অনুভব করছে তাতে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ কথাটা বলে এক বাক্যে: তাদের চোখ অপমানে ঢাকা থাকবে। সব ব্যাখ্যাই ঘুরেছে এই একই শব্দকে ঘিরে, আর কোনো ব্যাখ্যাই এর ধার কমায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Verse Names the Eyes",
          "bn": "আয়াত কেন চোখের নাম নেয়"
        },
        "p": [
          {
            "en": "The whole person is abased on that Day, so why does the verse speak only of the eyes? At-Tabari raises the question himself. Allah described the eyes with khushu' rather than the rest of their bodies, he says, while meaning all of their bodies, because the trace of every abased person's abasement, and of every mighty person's might, shows in his eyes rather than in the rest of his body. That is why the eyes were singled out for the description.",
            "bn": "সেদিন তো পুরো মানুষটাই লাঞ্ছিত, তবে আয়াত শুধু চোখের কথা বলে কেন? প্রশ্নটা তাবারী নিজেই তোলেন। তাঁর উত্তর: আল্লাহ খুশূর বিশেষণ দিয়েছেন চোখকে, শরীরের বাকি অংশকে নয়, যদিও উদ্দেশ্য তাদের গোটা শরীর। কারণ প্রত্যেক লাঞ্ছিত মানুষের লাঞ্ছনার ছাপ, আর প্রত্যেক মর্যাদাবান মানুষের মর্যাদার ছাপ, ধরা পড়ে তার চোখে, শরীরের অন্য কোথাও নয়। এ কারণেই বর্ণনার জন্য চোখকে আলাদা করে বেছে নেওয়া হয়েছে।"
          },
          {
            "en": "Al-Qurtubi gives the same reason in nearly the same words: the trace of might and of abasement shows in a person's gaze. He then sets the verse beside two others that speak the same way. Absaruha khashi'a, their eyes humbled, is 79:9. Khashi'ina mina dh-dhulli yanzuruna min tarfin khafiyy, humbled by abasement, looking with a furtive glance, is 42:45. Al-Qurtubi quotes both without numbers; the keys given here were checked against the text of the mushaf.",
            "bn": "কুরতুবীও প্রায় একই ভাষায় একই কারণ দেন: মর্যাদা আর লাঞ্ছনার ছাপ ফুটে ওঠে মানুষের দৃষ্টিতে। তারপর তিনি আয়াতটিকে আরও দুটি আয়াতের পাশে রাখেন, যেগুলো একই ভঙ্গিতে কথা বলে। আবসারুহা খাশিআহ, তাদের চোখ অবনত, এটি ৭৯:৯ আয়াত। খাশিঈনা মিনায যুল্লি ইয়ানযুরূনা মিন তারফিন খাফিয়্যি, অপমানে অবনত হয়ে আড়চোখে তাকাবে, এটি ৪২:৪৫ আয়াত। কুরতুবী দুটিই উদ্ধৃত করেছেন আয়াত নম্বর ছাড়া। এখানে দেওয়া নম্বরগুলো মুসহাফের পাঠের সঙ্গে মিলিয়ে দেখা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Khushsha'an or Khashi'an",
          "bn": "খুশশাআন, নাকি খাশিআন"
        },
        "p": [
          {
            "en": "The first word has come down in more than a single form. At-Tabari reports that the readers of Madina generally read khushsha'an, with damma on the kha' and a doubled shin, a plural meaning khashi', humbled. Most readers of Kufa and some of Basra read khashi'an, with an alif, in the singular, following the reading of 'Abd Allah, which had khashi'atan absaruhum. Al-Baghawi names those who read khashi'an as Abu 'Amr, Ya'qub, Hamza and al-Kisa'i; al-Qurtubi names Hamza, al-Kisa'i and Abu 'Amr.",
            "bn": "প্রথম শব্দটি একাধিক রূপে পৌঁছেছে। তাবারী জানান, মদীনার কারীরা সাধারণত পড়েছেন খুশশাআন, খা-তে পেশ আর শীন-এ তাশদীদ দিয়ে। এটি বহুবচন, অর্থ খাশি-র মতোই: অবনত। কুফার অধিকাংশ কারী আর বসরার কয়েকজন পড়েছেন খাশিআন, আলিফসহ, একবচনে। তাঁরা অনুসরণ করেছেন আবদুল্লাহর পাঠ, যেখানে ছিল খাশিআতান আবসারুহুম। বাগাভীর হিসাবে খাশিআন পড়েছেন আবু আমর, ইয়াকুব, হামযা ও কিসাঈ। কুরতুবী নাম বলেন হামযা, কিসাঈ ও আবু আমরের।"
          },
          {
            "en": "Why may the word be singular when the eyes are many? The rule the three commentators give is that an adjective placed before a plural noun may be singular or plural, masculine or feminine. Al-Baghawi shows it with ordinary speech: you may say you passed men hasan, hasana or hisan of face. All three cite a line of verse, which al-Qurtubi attributes to al-Harith ibn Daws al-Iyadi, where hasanun stays singular before awjuhuhum, their faces. Whatever the form, the meaning holds: the eyes are lowered.",
            "bn": "চোখ তো অনেক, তবু শব্দটি একবচনে আসে কীভাবে? তিন তাফসীরকারই একই নিয়ম দেন: বহুবচন বিশেষ্যের আগে বিশেষণ বসলে তা একবচন বা বহুবচন, পুংলিঙ্গ বা স্ত্রীলিঙ্গ, যেকোনোটা হতে পারে। বাগাভী বোঝান রোজকার কথাবার্তা দিয়ে: সুন্দর চেহারার লোকদের পাশ দিয়ে গেলাম, এ কথায় হাসান, হাসানা বা হিসান, তিনটিই বলা চলে। তিনজনই কবিতার একটি চরণ উদ্ধৃত করেন, যেখানে আওজুহুহুম (তাদের চেহারা) শব্দের আগে হাসানুন একবচনেই থাকে। কুরতুবী চরণটিকে হারিস ইবন দাওস আল-ইয়াদীর বলে উল্লেখ করেন। রূপ যা-ই হোক, অর্থ একই: চোখগুলো অবনত।"
          }
        ]
      },
      {
        "h": {
          "en": "Pouring Out of the Ajdath",
          "bn": "আজদাস থেকে বেরিয়ে আসা"
        },
        "p": [
          {
            "en": "Yakhrujuna mina l-ajdath: they come out of the ajdath. At-Tabari and al-Qurtubi both explain the word as a plural whose singular is jadath, and both give its meaning as the graves. Ibn Kathir, as-Sa'di, al-Baghawi and al-Muyassar say the same in a word: the graves. The commentators add nothing to the scene of emergence itself beyond what the verse states, and this article follows them in that restraint. What they do discuss at length is the comparison that ends the verse.",
            "bn": "ইয়াখরুজূনা মিনাল আজদাস: তারা আজদাস থেকে বেরিয়ে আসবে। তাবারী ও কুরতুবী দুজনেই বলেন, শব্দটি বহুবচন, এর একবচন জাদাস, আর অর্থ কবরসমূহ। ইবন কাসীর, সা'দী, বাগাভী ও মুয়াসসারও এক কথায় একই অর্থ দেন: কবর। বেরিয়ে আসার দৃশ্যে আয়াত যা বলেছে, তার বাইরে তাফসীরকারেরা কিছুই যোগ করেননি। এ লেখাও সেই সংযম মেনে চলে। তাঁরা বিস্তারিত আলোচনা করেছেন আয়াতের শেষের উপমাটি নিয়ে।"
          },
          {
            "en": "Ka-annahum jaradun muntashir: as though they were locusts spreading. At-Tabari reads the likeness as one of movement: they come out of their graves as if, in their spreading and their hastening to the place of reckoning, they were spreading locusts. Ibn Kathir, in the Arabic, joins speed to purpose: in their spreading and the swiftness of their going to the place of reckoning, in answer to the caller, they are like locusts spread across the horizons. Al-Muyassar has nearly the same words, and adds that they hasten to what they were called to.",
            "bn": "কাআন্নাহুম জারাদুম মুনতাশির: যেন তারা ছড়িয়ে পড়া পঙ্গপাল। তাবারী উপমাটিকে দেখেন চলার ছবি হিসেবে। কবর থেকে বেরিয়ে তারা যেভাবে চারদিকে ছড়িয়ে পড়ে আর হিসাবের জায়গার দিকে ছুটে যায়, তাতে মনে হয় যেন ছড়িয়ে পড়া পঙ্গপাল। ইবন কাসীর আরবিতে গতির সঙ্গে লক্ষ্যও জুড়ে দেন। আহ্বানকারীর ডাকে সাড়া দিয়ে তারা ছড়িয়ে পড়ে, দ্রুত ছুটে যায় হিসাবের জায়গার দিকে, যেন দিগন্তজুড়ে ছড়ানো পঙ্গপাল। মুয়াসসারের কথাও প্রায় একই, সঙ্গে যোগ করে: যেদিকে তাদের ডাকা হয়েছে, সেদিকেই তারা ছুটে চলেছে।"
          },
          {
            "en": "As-Sa'di draws a different feature out of the same image. They are like locusts, he says, because of how many they are and how they surge against each other: locusts scattered over the earth, multiplied beyond measure. Ibn Kathir's abridged English holds both features together, speaking of people gathering towards the area of reckoning in haste and in crowds. Speed and direction on one side, sheer number and crowding on the other: the commentators find more than a single likeness folded into the plain words jaradun muntashir.",
            "bn": "একই উপমা থেকে সা'দী বের করেন আরেকটি দিক। তাঁর মতে তারা পঙ্গপালের মতো, কারণ তারা সংখ্যায় অগণিত, আর ঢেউয়ের মতো একে অপরের গায়ে আছড়ে পড়ছে। যেন জমিনজুড়ে ছড়িয়ে থাকা অসংখ্য পঙ্গপাল। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ দুটো দিকই একসঙ্গে ধরে রাখে: মানুষ দলে দলে, তাড়াহুড়ো করে হিসাবের স্থানের দিকে জড়ো হচ্ছে। একদিকে গতি আর লক্ষ্য, অন্যদিকে বিপুল সংখ্যা আর ভিড়। জারাদুম মুনতাশির, এই সাদামাটা দুটি শব্দের ভেতরেই তাফসীরকারেরা একাধিক মিল খুঁজে পান।"
          }
        ]
      },
      {
        "h": {
          "en": "Moths, Then Locusts?",
          "bn": "আগে পতঙ্গ, তারপর পঙ্গপাল?"
        },
        "p": [
          {
            "en": "Elsewhere the Qur'an uses a different insect for the same Day: yawma yakunu n-nasu ka-l-farashi l-mabthuth, the day people will be like scattered moths, in 101:4. Al-Qurtubi sets that verse beside this one and asks how the two images fit. His answer is that they are two descriptions at two different times. The first is at the moment of coming out of the graves: they come out terrified, not knowing where to turn, entering into each other, like scattered moths with no direction to aim for.",
            "bn": "একই দিনের বর্ণনায় কুরআন অন্য জায়গায় আরেক পতঙ্গের নাম নিয়েছে: ইয়াওমা ইয়াকূনুন নাসু কাল ফারাশিল মাবসূস, যেদিন মানুষ হবে বিক্ষিপ্ত পতঙ্গের মতো, ১০১:৪ আয়াতে। কুরতুবী সেই আয়াতকে এ আয়াতের পাশে রেখে প্রশ্ন করেন, দুটি ছবি মেলে কীভাবে। তাঁর উত্তর: এ দুটি দুই ভিন্ন সময়ের দুই বর্ণনা। প্রথমটি কবর থেকে বেরোনোর মুহূর্তের। তারা বেরিয়ে আসে আতঙ্কিত হয়ে, কোন দিকে যাবে জানে না, একে অপরের গায়ে গিয়ে পড়ে। তখন তারা বিক্ষিপ্ত পতঙ্গের মতো, যাদের যাওয়ার কোনো নির্দিষ্ট দিক নেই।"
          },
          {
            "en": "The second time, in al-Qurtubi's account, comes when they hear the caller. Then they make for him, and they become like spreading locusts, because locusts have a direction they aim for. He quotes the verse running straight on into muhti'ina ila d-da'i, hastening towards the caller, at the start of 54:8. On his reading, the locust image here is the moment after the confusion: a crowd that has heard the call and now streams towards it, no longer milling about. For him the moths and the locusts are two stages of the same rising.",
            "bn": "কুরতুবীর বর্ণনায় দ্বিতীয় সময়টি আসে যখন তারা আহ্বানকারীর ডাক শোনে। তখন তারা তাঁর দিকে রওনা হয়, আর হয়ে যায় ছড়িয়ে পড়া পঙ্গপালের মতো। কারণ পঙ্গপালের যাওয়ার একটা নির্দিষ্ট দিক থাকে। আয়াতটি উদ্ধৃত করতে গিয়ে তিনি না থেমে সোজা চলে যান ৫৪:৮ আয়াতের শুরুতে: মুহতিঈনা ইলাদ দাঈ, আহ্বানকারীর দিকে ছুটে চলা। তাঁর পাঠে এখানকার পঙ্গপালের ছবিটি বিভ্রান্তির পরের মুহূর্ত। ভিড়টা ডাক শুনে ফেলেছে, এখন আর এলোমেলো ঘুরছে না, সেই দিকে স্রোতের মতো এগোচ্ছে। তাঁর কাছে পতঙ্গ আর পঙ্গপাল তাই একই পুনরুত্থানের দুটি ধাপ।"
          },
          {
            "en": "Al-Baghawi reads the same comparison the other way. Jaradun muntashir, he says, means scattered and bewildered, and he cites 101:4 as a parallel, not as an earlier stage. The meaning, in his words, is that they come out terrified, none of them having a direction to aim for, like locusts that have no direction, mixed into each other. So al-Qurtubi's locusts have a direction and al-Baghawi's have none. Both readings are given here as they stand; the article takes no side between them.",
            "bn": "বাগাভী একই উপমা পড়েন উল্টো দিক থেকে। তাঁর মতে জারাদুম মুনতাশির মানে বিক্ষিপ্ত ও দিশেহারা। ১০১:৪ আয়াতকে তিনি এর সমতুল্য হিসেবে আনেন, আগের কোনো ধাপ হিসেবে নয়। তাঁর ভাষায় অর্থ হলো, তারা আতঙ্কিত হয়ে বেরিয়ে আসবে, তাদের কারও যাওয়ার নির্দিষ্ট দিক থাকবে না। যেমন পঙ্গপালের কোনো দিক থাকে না, একে অপরের সঙ্গে মিশে থাকে। তাহলে কুরতুবীর পঙ্গপালের দিক আছে, বাগাভীর পঙ্গপালের নেই। দুটি পাঠই এখানে যেমন আছে তেমন রাখা হলো। এ লেখা কোনো পক্ষ নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Deniers in This Scene",
          "bn": "এ দৃশ্যের অস্বীকারকারীরা"
        },
        "p": [
          {
            "en": "Who are the people whose eyes are lowered here? Ibn Kathir's abridged English names them through the turn of 54:6: the Prophet ﷺ is told to turn away from those who, when they see a miracle, deny it and call it continuous magic, and to wait for the day the caller calls them to the Recompense and its horrors. Al-Muyassar carries the sentence into 54:8 and closes it on their own words: the disbelievers say, this is a hard day, intense in its terror.",
            "bn": "এখানে যাদের চোখ নত, তারা কারা? ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৫৪:৬ আয়াতের মুখ ফেরানোর নির্দেশ দিয়েই তাদের চিনিয়ে দেয়। নবী ﷺ-কে বলা হয়েছে তাদের থেকে মুখ ফিরিয়ে নিতে, যারা মুজিযা দেখলে অস্বীকার করে আর বলে এ তো চলমান যাদু। আর অপেক্ষা করতে সেই দিনের, যেদিন আহ্বানকারী তাদের ডাকবেন প্রতিদান আর তার বিভীষিকার দিকে। মুয়াসসার বাক্যটিকে টেনে নিয়ে যায় ৫৪:৮ পর্যন্ত, আর শেষ করে তাদের নিজেদের কথায়: কাফিররা বলবে, এ এক কঠিন দিন, ভয়ংকর তার বিভীষিকা।"
          },
          {
            "en": "Ibn Kathir explains that hard day as terrible, horrifying and distressful, and supports it with 74:9 and 74:10: that Day will be a hard day, far from easy for the disbelievers. This must be said plainly. The verse speaks only of what it names: a scene on the Day of Resurrection, and the deniers the passage has named. It licenses nothing against any living person or community. It gives nobody the right to look at a neighbour and assign him lowered eyes and a place in that crowd.",
            "bn": "ইবন কাসীর সেই কঠিন দিনের ব্যাখ্যা দেন ভয়াবহ, আতঙ্কজনক ও যন্ত্রণাদায়ক দিন হিসেবে। সমর্থনে আনেন ৭৪:৯ ও ৭৪:১০ আয়াত: সেদিন হবে এক কঠিন দিন, কাফিরদের জন্য মোটেই সহজ নয়। কথাটা সোজাসুজি বলা দরকার। আয়াত ঠিক ততটুকুই বলে, যতটুকু তার ভাষায় আছে: কিয়ামতের দিনের একটি দৃশ্য, আর এ অংশে যে অস্বীকারকারীদের কথা এসেছে, তারা। আজ জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না। প্রতিবেশীর দিকে তাকিয়ে তার চোখ নত বলে রায় দেওয়া, আর ওই ভিড়ে তার জায়গা ঠিক করে দেওয়ার অধিকার এ আয়াত কাউকে দেয়নি।"
          },
          {
            "en": "None of the eight commentaries read for this verse attaches a hadith to it, so no narration is quoted here. Nor do they give an occasion of revelation for it; the verse is read as the continuation of 54:6. Ma'arif al-Qur'an, in the English section that covers this group of verses, comments only on 54:3, every matter reaching its settled end, and says nothing particular on this verse. The commentators who do speak have been allowed to say no more than they said.",
            "bn": "এ আয়াতের জন্য যে আটটি তাফসীর পড়া হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদিস যুক্ত করেনি। তাই এখানে কোনো বর্ণনা উদ্ধৃত করা হয়নি। আয়াতটির কোনো শানে নুযূলও তাঁরা দেননি। তাঁরা একে পড়েছেন ৫৪:৬ আয়াতের ধারাবাহিকতা হিসেবে। মাআরিফুল কুরআনের ইংরেজি অংশটি এই আয়াতগুচ্ছ জুড়ে থাকলেও তাতে আলোচনা কেবল ৫৪:৩ আয়াত নিয়ে, প্রতিটি বিষয় তার নির্ধারিত পরিণতিতে পৌঁছানোর কথা। এ আয়াত নিয়ে আলাদা কিছু সেখানে নেই। যে তাফসীরকারেরা কথা বলেছেন, তাঁদের কথার বাইরে এখানে কিছু যোগ করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Gaze Chosen While Choosing Lasts",
          "bn": "বেছে নেওয়ার সময়েই দৃষ্টি নামানো"
        },
        "p": [
          {
            "en": "Al-Qurtubi's gloss holds a quiet contrast. Khasha'a bi-basarihi means he lowered his gaze, and a person can do that today by choice, in humility before Allah, or have it done to him on that Day by abasement. At-Tabari's observation cuts both ways as well: might and abasement both show in the eyes. The verse invites a plain question. What do my eyes carry now, and what would I want them to carry when there is nothing left to choose?",
            "bn": "কুরতুবীর ব্যাখ্যার ভেতরে একটা নীরব বৈপরীত্য আছে। খাশাআ বিবাসারিহি মানে সে দৃষ্টি নামিয়ে নিল। মানুষ আজ নিজের ইচ্ছায়, আল্লাহর সামনে বিনয় নিয়ে চোখ নামাতে পারে। আবার সেদিন লাঞ্ছনার কারণে তার চোখ নামিয়ে দেওয়া হতে পারে। তাবারীর পর্যবেক্ষণও দুদিকেই খাটে: মর্যাদা আর লাঞ্ছনা দুটোই ধরা পড়ে চোখে। আয়াতটি একটা সরল প্রশ্ন সামনে রাখে। আমার চোখ আজ কী বয়ে বেড়ায়? আর যখন বেছে নেওয়ার কিছুই বাকি থাকবে না, তখন চোখে কী থাকুক বলে আমি চাইব?"
          },
          {
            "en": "The direction of the crowd matters too. Whether its locusts have a goal, as al-Qurtubi says, or none, as al-Baghawi says, on that Day nobody sets his own course; Ibn Kathir's English adds, on 54:8, that they hasten without being able to hesitate or slow down. The verses just before, 54:4 and 54:5, say that warnings full of deterrence had already reached the deniers and did not avail them. For the reader, the call that matters is whichever call can still be answered freely, today.",
            "bn": "ভিড়ের দিকটাও ভাবার মতো। কুরতুবীর কথামতো পঙ্গপালের লক্ষ্য থাকুক, বা বাগাভীর কথামতো না থাকুক, সেদিন কেউ নিজের পথ নিজে ঠিক করবে না। ইবন কাসীরের ইংরেজি সংস্করণ ৫৪:৮ আয়াতের আলোচনায় যোগ করে, তারা ছুটবে থামার বা ধীরে চলার কোনো উপায় ছাড়াই। ঠিক আগের ৫৪:৪ ও ৫৪:৫ আয়াত বলে, সাবধান করার মতো সংবাদ অস্বীকারকারীদের কাছে আগেই পৌঁছেছিল, কিন্তু সতর্কবাণী তাদের কোনো কাজে আসেনি। পাঠকের জন্য আসল ডাক তাই সেটিই, যাতে আজও স্বাধীনভাবে সাড়া দেওয়া যায়।"
          }
        ]
      }
    ]
  },
  "54:8": {
    "sections": [
      {
        "h": {
          "en": "Eight Words, Two Halves",
          "bn": "আট শব্দ, দুই ভাগ"
        },
        "p": [
          {
            "en": "Muhti'ina ila d-da'i, yaqulu l-kafiruna hadha yawmun 'asir: hastening towards the caller, the disbelievers say, this is a hard Day. Eight words, and they close a sentence that began in 54:6, where the Prophet ﷺ is told to turn away from the deniers on the day the caller calls to a terrible thing, and ran on through 54:7, where they come out of the graves with lowered eyes. The new verse keeps describing the same people, now in motion.",
            "bn": "মুহতিঈনা ইলাদ দাঈ, ইয়াকূলুল কাফিরূনা হাযা ইয়াওমুন আসির: আহ্বানকারীর দিকে ছুটে চলেছে, কাফিররা বলে, এ তো কঠিন দিন। মাত্র আটটি শব্দ, অথচ এগুলো একটি বাক্যের সমাপ্তি টানে। বাক্যটির শুরু ৫৪:৬ আয়াতে। সেখানে নবী ﷺ-কে বলা হয় অস্বীকারকারীদের থেকে মুখ ফিরিয়ে নিতে, সেদিনের অপেক্ষায় যেদিন আহ্বানকারী এক ভয়ংকর জিনিসের দিকে ডাকবে। ৫৪:৭ আয়াতে তারা অবনত চোখে কবর থেকে বেরিয়ে আসে। নতুন আয়াতটি সেই একই মানুষদের কথা বলে চলে, এবার তারা চলমান।"
          },
          {
            "en": "The verse has two halves, and they do different work. The first is motion: a crowd hurrying in one direction. The second is speech: one sentence, put in the mouths of a group the verse names. Al-Muyassar, whose comment covers 54:7 and 54:8 together, joins them in a single line: hastening to what they were called to, the disbelievers say, this is a hard day, severe in its terror. This article follows the same order: the word first, then the caller, then the words spoken.",
            "bn": "আয়াতের দুটি ভাগ, আর দুই ভাগের কাজ আলাদা। প্রথম ভাগে চলা: একদল মানুষ একই দিকে তাড়াহুড়ো করে যাচ্ছে। দ্বিতীয় ভাগে কথা: একটিমাত্র বাক্য, যা আয়াত একটি নির্দিষ্ট দলের নাম ধরে তাদের মুখে দেয়। মুয়াসসার ৫৪:৭ ও ৫৪:৮ একসঙ্গে ব্যাখ্যা করেছে, আর দুটিকে জুড়েছে এক লাইনে: যেদিকে ডাকা হয়েছে সেদিকে তারা ছুটে যায়, আর কাফিররা বলে, এ তো কঠিন দিন, যার বিভীষিকা প্রচণ্ড। এই লেখাও সেই ক্রম মেনে চলবে। আগে শব্দটি, তারপর আহ্বানকারী, শেষে উচ্চারিত কথাটি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Neck Stretched Forward",
          "bn": "সামনে বাড়ানো ঘাড়"
        },
        "p": [
          {
            "en": "Al-Qurtubi begins with the plain sense. Muhti'in means hastening, he says, and he gives it as the view of Abu 'Ubayda, with a line of verse in support: by the Tigris is their home, and I have seen them by the Tigris, muhti'ina ila s-sama', hurrying towards the listening. The poet is not named. The line sets the same word beside the same preposition, ila, and uses it of people drawn eagerly towards something they hear.",
            "bn": "কুরতুবী শুরু করেন সরল অর্থ দিয়ে। মুহতিঈন মানে দ্রুত ছুটে চলা, আর এই মত তিনি আবু উবায়দার বলে উল্লেখ করেন। সমর্থনে আনেন একটি কবিতার লাইন: দিজলার তীরে তাদের ঘর, আর দিজলার তীরেই আমি তাদের দেখেছি শোনার দিকে মুহতিঈন হয়ে ছুটে যেতে। কবির নাম তিনি বলেননি। লাইনটিতে একই শব্দ এসেছে একই অব্যয় ইলা-র সঙ্গে। আর শব্দটি বলা হয়েছে এমন লোকদের সম্পর্কে, যারা কিছু শোনার টানে আগ্রহভরে এগিয়ে যায়।"
          },
          {
            "en": "He then opens the root. Hata'a r-rajulu yahta'u hutu'an is said when a man turns to a thing with his gaze and does not take his eyes off it. Ahta'a is said when he stretches out his neck and sawwaba ra'sahu, lowers his head forward. A camel is called muhti' when its neck has that downward slant by nature. And ahta'a fi 'adwihi means he went fast in his running. Gaze, neck, head and speed all live in a single root.",
            "bn": "এরপর তিনি শব্দের মূল খুলে দেখান। হাতাআর রাজুলু ইয়াহতাউ হুতূআন বলা হয় তখন, যখন কেউ দৃষ্টি দিয়ে কোনো কিছুর দিকে মনোযোগী হয় আর সেখান থেকে চোখ সরায় না। আহতাআ বলা হয়, যখন সে ঘাড় লম্বা করে দেয় আর মাথা সামনের দিকে নুইয়ে আনে। যে উটের ঘাড়ে জন্মগতভাবেই এমন নিচের দিকে ঝোঁক থাকে, তাকে বলে মুহতি। আর আহতাআ ফী আদভিহী মানে, সে দৌড়ে গতি বাড়াল। দৃষ্টি, ঘাড়, মাথা আর গতি, সবই এই এক মূলের ভেতরে।"
          },
          {
            "en": "A second line of verse in al-Qurtubi shows the word used of a single man, not a crowd: Namir ibn Sa'd has made me his servant, though I once saw Namir ibn Sa'd obedient to me and muhti'. Here muhti' stands next to muti', obedient, as the stance of someone who waits on another with his neck bent towards him. Again the poet is not named. Between the two lines, the word covers both the eager rush and the bent neck of attendance.",
            "bn": "কুরতুবীর দ্বিতীয় কবিতার লাইনে শব্দটি এসেছে কোনো ভিড় নয়, একজন মানুষ সম্পর্কে: নামির ইবন সা'দ আমাকে নিজের গোলাম বানিয়েছে, অথচ একসময় আমি নামির ইবন সা'দকে দেখেছি আমার অনুগত ও মুহতি হয়ে থাকতে। এখানে মুহতি বসেছে মুতী, অর্থাৎ অনুগত শব্দের পাশে। যে অন্যের খেদমতে ঘাড় নুইয়ে তার দিকে চেয়ে থাকে, শব্দটি তার ভঙ্গি। এ কবিরও নাম নেই। দুটি লাইন মিলিয়ে দেখলে শব্দটির ভেতরে আগ্রহের ছুটে চলা যেমন আছে, তেমনি আছে খেদমতে নুয়ে থাকা ঘাড়ও।"
          }
        ]
      },
      {
        "h": {
          "en": "Staring, Facing, Making For",
          "bn": "চেয়ে থাকা, মুখ ফেরানো, এগিয়ে যাওয়া"
        },
        "p": [
          {
            "en": "At-Tabari's own gloss is precise: hastening bi-nazarihim, with their gaze, towards their caller to that standing-place. He says he has already explained ihta' earlier in his commentary, with its evidence, and will not repeat it, but will give reports he had not cited before. From Tamim ibn Hadhlam, through his chain, and again from Abu d-Duha: muhti'ina ila d-da'i is at-tahmij. At-Tabari gives that noun alone and does not explain it further here.",
            "bn": "তাবারীর নিজের ব্যাখ্যা খুব নিখুঁত: তারা দৃষ্টি নিয়ে ছুটে চলে, সেই দাঁড়ানোর স্থানের দিকে যে তাদের ডাকছে তার দিকে। তিনি বলেন, ইহতা শব্দের অর্থ প্রমাণসহ তিনি আগেই তাঁর তাফসীরে বুঝিয়ে দিয়েছেন, তাই আর পুনরাবৃত্তি করবেন না। তবে আগে আনেননি এমন কিছু বর্ণনা এখানে দেবেন। নিজের সনদে তামীম ইবন হাযলাম থেকে, আবার আবুদ দুহা থেকেও তিনি আনেন: মুহতিঈনা ইলাদ দাঈ মানে আত-তাহমীজ। তাবারী এখানে শুধু শব্দটিই দেন, এর আর কোনো ব্যাখ্যা দেন না।"
          },
          {
            "en": "The next report, from Sufyan, describes the posture with a gesture: like this, their eyes fixed and staring towards the sky. From Qatada comes 'amidin, making deliberately for the caller. From Ibn 'Abbas, through at-Tabari's chain, comes nazirin, looking. Al-Qurtubi's list repeats the glosses of Qatada and Ibn 'Abbas and adds two more. Ad-Dahhak said muqbilin, turning to face. 'Ikrima said fatihina adhanahum ila s-sawt, opening their ears to the sound.",
            "bn": "পরের বর্ণনাটি সুফিয়ানের। তিনি ভঙ্গিটা দেখিয়ে বলেন: এভাবে, তাদের চোখ আকাশের দিকে স্থির হয়ে চেয়ে আছে। কাতাদা থেকে এসেছে আমিদীন, অর্থাৎ লক্ষ্য স্থির করে আহ্বানকারীর দিকে এগিয়ে যাওয়া। তাবারীর সনদে ইবন আব্বাস (রাঃ) থেকে এসেছে নাযিরীন, অর্থাৎ তাকিয়ে থাকা। কুরতুবীর তালিকায় কাতাদা ও ইবন আব্বাসের ব্যাখ্যা আবার এসেছে, সঙ্গে আরও দুটি। দাহহাক বলেছেন মুকবিলীন, অর্থাৎ মুখ ফিরিয়ে সামনে আসা। ইকরিমা বলেছেন, তারা আওয়াজের দিকে কান খুলে রাখে।"
          },
          {
            "en": "Read one after another, the glosses can look like a dispute: one says hastening, another looking, another listening. Al-Qurtubi closes his list with three words, wa-l-ma'na mutaqarib: the meaning is close. They describe one movement from different sides. The speed is in the legs, the stare is in the eyes, the stretch is in the neck, and the open ear is turned to the voice. What every gloss shares is direction: the whole person points towards the caller.",
            "bn": "একটার পর একটা পড়লে ব্যাখ্যাগুলোকে মতভেদ মনে হতে পারে। কেউ বলছেন ছুটে চলা, কেউ তাকিয়ে থাকা, কেউ কান পেতে শোনা। কুরতুবী তালিকা শেষ করেন তিনটি শব্দে: ওয়াল মা'না মুতাকারিব, অর্থ কাছাকাছি। সবাই একই চলাকে ভিন্ন ভিন্ন দিক থেকে দেখছেন। গতি পায়ে, স্থির দৃষ্টি চোখে, টান ঘাড়ে, আর খোলা কান আওয়াজের দিকে ফেরানো। সব ব্যাখ্যায় যা মিলে যায় তা হলো দিক। মানুষটির পুরো সত্তা আহ্বানকারীর দিকে তাক করা।"
          }
        ]
      },
      {
        "h": {
          "en": "Lowered Eyes, Fixed Stare",
          "bn": "নত চোখ, স্থির দৃষ্টি"
        },
        "p": [
          {
            "en": "A question rises from the text itself. One verse earlier the eyes are khushsha', humbled and lowered. Now Sufyan has them staring towards the sky, Ibn 'Abbas says looking, and at-Tabari speaks of hastening with the gaze. Ma'arif al-Qur'an raises the same point and answers it. The words with their eyes humbled in 54:7, it says, are in no conflict with this verse, because there will be many different occasions in the gathering, and on some of them the eyes of all the people will be cast down.",
            "bn": "প্রশ্নটা আয়াতের ভেতর থেকেই ওঠে। মাত্র একটি আয়াত আগে, ৫৪:৭ আয়াতে, চোখ খুশশা, অপমানে নত ও অবনমিত। আর এখানে সুফিয়ানের বর্ণনায় চোখ আকাশের দিকে স্থির, ইবন আব্বাস (রাঃ) বলছেন তাকিয়ে থাকা, তাবারী বলছেন দৃষ্টি নিয়ে ছুটে চলা। মাআরিফুল কুরআন এই প্রশ্নটা তুলে নিজেই জবাব দেয়। তার কথা, ৫৪:৭ আয়াতের নত চোখের বর্ণনার সঙ্গে এ আয়াতের কোনো বিরোধ নেই। হাশরের ময়দানে অবস্থা আসবে নানা রকম, আর তার কোনো কোনোটিতে সব মানুষের চোখ নিচু হয়ে থাকবে।"
          },
          {
            "en": "The commentaries also picture the head differently. Ma'arif al-Qur'an says the word literally denotes walking quickly with one's head raised. Al-Qurtubi's definition of ahta'a has the neck stretched out and the head lowered forward, and his camel is muhti' for the downward slant in its neck. One account raises the head and the other bends it down, and both are describing the same word. Neither writer addresses the other's picture, and this article does not choose between them.",
            "bn": "মাথার ছবিটাও তাফসীরগুলোতে আলাদা। মাআরিফুল কুরআন বলে, শব্দটির আক্ষরিক অর্থ মাথা উঁচু করে দ্রুত হাঁটা। অথচ কুরতুবীর সংজ্ঞায় আহতাআ মানে ঘাড় লম্বা করে মাথা সামনে নুইয়ে আনা, আর তাঁর উটটি মুহতি হয় ঘাড়ের নিচের দিকে ঝোঁকের কারণে। এক বর্ণনায় মাথা উঁচু, অন্যটিতে নিচু, অথচ দুজনেই একই শব্দের কথা বলছেন। কেউ অন্যজনের ছবি নিয়ে কিছু বলেননি। এই লেখাও দুটির কোনোটির পক্ষ নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Calls, and Who Answers",
          "bn": "কে ডাকে, কে সাড়া দেয়"
        },
        "p": [
          {
            "en": "The verse calls the caller only ad-da'i, with no name attached. Al-Baghawi's gloss supplies one: ila sawti Israfil, to the voice of Israfil. He is the only one of the eight tafsir texts read here to name him. At-Tabari speaks of their caller to that standing-place, al-Muyassar says only that they hasten to what they were called to, and Ma'arif al-Qur'an speaks of the voice of the Caller. The others leave him as the verse leaves him.",
            "bn": "আয়াত আহ্বানকারীকে শুধু আদ-দাঈ বলেছে, কোনো নাম জোড়েনি। বাগাভী তাঁর ব্যাখ্যায় একটি নাম দেন: ইসরাফীলের আওয়াজের দিকে। এখানে পড়া আটটি তাফসীরের মধ্যে শুধু তিনিই নামটি বলেছেন। তাবারী বলেন, সেই দাঁড়ানোর স্থানের দিকে যে তাদের ডাকছে। মুয়াসসার শুধু বলে, যেদিকে তাদের ডাকা হয়েছে সেদিকে তারা ছুটে যায়। মাআরিফুল কুরআন বলে আহ্বানকারীর আওয়াজের কথা। বাকিরা আহ্বানকারীকে সেভাবেই রেখে দেন, যেভাবে আয়াত রেখেছে।"
          },
          {
            "en": "As-Sa'di draws something about the call out of the word itself. Hastening to answer the summons of the caller, he says, shows that the caller calls them and commands them to attend the standing-place of the Resurrection, and that they answer his call, yulabbuna, and hurry to respond. Ibn Kathir, in the Arabic, adds a short phrase of his own: la yukhalifuna wa la yata'akhkharun, they do not go against him and they do not lag behind.",
            "bn": "সা'দী শব্দটির ভেতর থেকেই ডাকের ধরন সম্পর্কে একটি কথা বের করেন। তাঁর মতে, আহ্বানকারীর ডাকে সাড়া দিতে ছুটে চলা বোঝায় যে আহ্বানকারী তাদের ডাকবে এবং কিয়ামতের দাঁড়ানোর স্থানে হাজির হওয়ার আদেশ দেবে। তারা তার ডাকে লাব্বাইক বলে সাড়া দেবে, জবাব দিতে দ্রুত ছুটে যাবে। ইবন কাসীর আরবি তাফসীরে ছোট্ট একটি কথা জুড়ে দেন: লা ইউখালিফূনা ওয়ালা ইয়াতাআখখারূন। তারা তার বিরুদ্ধে যায় না, পিছিয়েও থাকে না।"
          },
          {
            "en": "Set beside 54:2, the phrase has an edge. There, when the deniers saw a sign, yu'ridu, they turned away. In 54:6 the Prophet ﷺ is told to turn away from them in turn. In 54:8 the same people turn towards a voice and hurry to it, with nothing of the old turning away left in them. The verbs at the surah's opening and in this verse face opposite ways, and the reversal is there in the text before any commentator explains it.",
            "bn": "৫৪:২ আয়াতের পাশে রাখলে কথাটা আরও ধারালো হয়। সেখানে অস্বীকারকারীরা নিদর্শন দেখে ইউরিদূ, মুখ ফিরিয়ে নেয়। ৫৪:৬ আয়াতে নবী ﷺ-কে বলা হয় এবার তিনিও যেন তাদের থেকে মুখ ফিরিয়ে নেন। আর ৫৪:৮ আয়াতে সেই মানুষগুলোই একটি আওয়াজের দিকে মুখ করে ছুটে যায়। আগের সেই মুখ ফিরিয়ে নেওয়ার কিছুই তখন আর অবশিষ্ট নেই। সূরার শুরুর ক্রিয়াগুলো আর এই আয়াতের ক্রিয়া দুই বিপরীত দিকে মুখ করা। কোনো তাফসীরকার ব্যাখ্যা করার আগেই উল্টে যাওয়াটা আয়াতের ভেতরেই দেখা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Day Called 'Asir",
          "bn": "যে দিনের নাম আসির"
        },
        "p": [
          {
            "en": "Then the speech: yaqulu l-kafiruna hadha yawmun 'asir. At-Tabari explains that the disbelievers in Allah say it on the day the caller calls to a terrible thing, and that they describe the day as hard because of the severity of its terrors and its balbal, its turmoil and agitation. Al-Qurtubi says the day meant is the Day of Resurrection, called hard for the hardship that reaches them in it. Al-Baghawi gives two words: sa'b shadid, difficult and severe.",
            "bn": "এরপর কথাটি: ইয়াকূলুল কাফিরূনা হাযা ইয়াওমুন আসির। তাবারী ব্যাখ্যা করেন, আল্লাহকে অস্বীকারকারীরা এ কথা বলবে সেদিন, যেদিন আহ্বানকারী এক ভয়ংকর জিনিসের দিকে ডাকবে। দিনটিকে তারা কঠিন বলবে তার বিভীষিকার তীব্রতা আর তার বালবালের কারণে, অর্থাৎ অস্থিরতা ও উৎকণ্ঠার কারণে। কুরতুবী বলেন, এ দিন মানে কিয়ামতের দিন। একে কঠিন বলা হয়েছে, কারণ সেদিন তাদের উপর কষ্ট নেমে আসবে। বাগাভী দুটি শব্দে বলেন: সা'ব শাদীদ, দুরূহ ও প্রচণ্ড।"
          },
          {
            "en": "Ibn Kathir's Arabic gloss borrows a pair of words from another surah: a day intense in terror, 'abus qamtarir. Those two words describe the Day in 76:10, where those who feed others for the sake of Allah say, we fear from our Lord a Day grim and distressful. Ibn Kathir does not give the reference; it was checked against the text of the mushaf. He then cites 74:9 and 74:10, a hard Day, far from easy for the disbelievers, and as-Sa'di cites 74:10 as well.",
            "bn": "ইবন কাসীর আরবি ব্যাখ্যায় অন্য এক সূরা থেকে দুটি শব্দ ধার নেন: বিভীষিকায় প্রচণ্ড এক দিন, আবূস কামতারীর। এই দুটি শব্দেই ৭৬:১০ আয়াতে দিনটির বর্ণনা এসেছে। সেখানে যারা আল্লাহর সন্তুষ্টির জন্য অন্যকে খাওয়ায়, তারা বলে: আমরা আমাদের রবের কাছ থেকে এক ভয়ংকর, বিভীষিকাময় দিনের ভয় করি। ইবন কাসীর আয়াত নম্বর দেননি, মুসহাফের পাঠ মিলিয়ে তা যাচাই করা হয়েছে। এরপর তিনি ৭৪:৯ ও ৭৪:১০ উদ্ধৃত করেন: সে এক কঠিন দিন, কাফিরদের জন্য মোটেই সহজ নয়। সা'দীও ৭৪:১০ উদ্ধৃত করেছেন।"
          },
          {
            "en": "Who says it? The verse moves from describing a crowd to naming a speaker: al-kafirun, the disbelievers. As-Sa'di narrows the group further: the disbelievers whose punishment has come upon them. The verse reports that group's sentence and no one else's, and the hardness it names is theirs to declare. In 74:10 the Qur'an draws the same line in its own words, 'ala l-kafirin, for the disbelievers, and this article goes no further than that line.",
            "bn": "কথাটা কে বলে? আয়াত ভিড়ের বর্ণনা থেকে সরে এসে বক্তার নাম বলে: আল-কাফিরূন, কাফিররা। সা'দী দলটিকে আরও নির্দিষ্ট করেন: সেই কাফিররা, যাদের শাস্তি এসে হাজির হয়েছে। আয়াত শুধু এই দলের কথাই জানায়, আর কারও নয়। যে কাঠিন্যের কথা বলা হচ্ছে, তা ঘোষণা করছে তারাই। ৭৪:১০ আয়াতে কুরআন নিজের ভাষায় একই সীমা টেনেছে, আলাল কাফিরীন, কাফিরদের জন্য। এই লেখা সেই সীমার বাইরে যাচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "From Passing Magic to Hardship",
          "bn": "চলমান জাদু থেকে কঠিন দিন"
        },
        "p": [
          {
            "en": "The passage gives the deniers two sentences. In 54:2, faced with a sign, they say sihrun mustamirr, passing magic. In 54:8 they say hadha yawmun 'asir, this is a hard day. The first sentence explained the sign away. The second admits what stands in front of them, and nothing in it is argued or denied. The verse lets the change of speech stand without comment, and a reader can hardly miss how late the honest sentence comes.",
            "bn": "এই অংশে অস্বীকারকারীদের মুখে দুটি কথা আছে। ৫৪:২ আয়াতে নিদর্শন দেখে তারা বলে সিহরুম মুসতামির, চলমান জাদু। আর ৫৪:৮ আয়াতে বলে হাযা ইয়াওমুন আসির, এ তো কঠিন দিন। প্রথম কথায় তারা নিদর্শনকে উড়িয়ে দিয়েছিল। দ্বিতীয় কথায় চোখের সামনে যা আছে তা মেনে নেয়, এতে কোনো তর্ক নেই, কোনো অস্বীকারও নেই। কথার এই বদলের উপর আয়াত কোনো মন্তব্য করে না। তবু পাঠকের চোখ এড়ায় না, সত্য কথাটা কত দেরিতে এল।"
          },
          {
            "en": "None of the eight tafsir texts read for this verse attaches a hadith to it, so no narration is quoted here, and none gives an occasion of revelation; the verse is read as the close of the sentence begun in 54:6. This also needs saying plainly. The verse describes what it describes: a scene on the Day of Resurrection, a crowd hastening to the caller, and words given to the disbelievers. It licenses nothing against any living person or community, and gives no reader the right to point at a neighbour and assign him that sentence or a place in that crowd.",
            "bn": "এ আয়াতের জন্য পড়া আটটি তাফসীরের কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এখানে কোনো বর্ণনা উদ্ধৃত হলো না। কোনোটিতে নাযিলের প্রেক্ষাপটও নেই। আয়াতটিকে পড়া হয় ৫৪:৬ আয়াতে শুরু হওয়া বাক্যের সমাপ্তি হিসেবে। আরেকটি কথা সোজাসুজি বলা দরকার। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: কিয়ামতের দিনের একটি দৃশ্য, আহ্বানকারীর দিকে ছুটে চলা এক ভিড়, আর কাফিরদের মুখে দেওয়া একটি কথা। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কোনো প্রতিবেশীর দিকে আঙুল তুলে তার মুখে ওই কথা বসানোর বা তাকে ওই ভিড়ে দাঁড় করানোর অধিকারও কোনো পাঠককে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ears Opened Before the Call",
          "bn": "ডাকের আগেই খোলা কান"
        },
        "p": [
          {
            "en": "'Ikrima's gloss stays with the reader: opening their ears to the sound. On that Day attention is total and given without being asked for. The necks are stretched, the eyes fixed, the ears turned and the feet hurrying, as the glosses gather them, and Ibn Kathir says they neither go against the caller nor lag behind. The same faculties are in use now, at a recitation, a reminder or a call to prayer. Now, though, they can be turned away, and often are.",
            "bn": "ইকরিমার ব্যাখ্যাটা পাঠকের মনে থেকে যায়: তারা আওয়াজের দিকে কান খুলে রাখে। সেদিন মনোযোগ হবে পুরোপুরি, কেউ চাওয়ার আগেই। ব্যাখ্যাগুলো মিলিয়ে দেখলে ঘাড় লম্বা, চোখ স্থির, কান ফেরানো, পা ছুটন্ত। আর ইবন কাসীর বলেন, তারা আহ্বানকারীর বিরুদ্ধে যায় না, পিছিয়েও থাকে না। এই একই চোখ-কান আজও কাজ করছে, তিলাওয়াতের সময়, নসিহতের সময়, আজানের সময়। তফাত এটুকুই, আজ এগুলোকে অন্য দিকে ফিরিয়ে রাখা যায়। আর প্রায়ই ফিরিয়ে রাখা হয়।"
          },
          {
            "en": "The verse offers a plain test, not a verdict on anyone else. What do I give my full attention to in a day, neck stretched and eyes fixed? When the Qur'an is recited, how much of me turns towards it? The people who said passing magic found their honest sentence only when it could change nothing. A reader still has time to let the honest sentence come early, and to hurry now, by choice, towards a call that everyone will one day answer.",
            "bn": "আয়াতটি অন্য কারও উপর রায় দেয় না, আমার সামনে একটি সহজ পরীক্ষা রাখে। দিনের কোন জিনিসে আমি ঘাড় বাড়িয়ে, চোখ স্থির করে পুরো মনোযোগ দিই? কুরআন তিলাওয়াত হলে আমার কতটুকু সেদিকে ফেরে? যারা চলমান জাদু বলেছিল, তারা সত্য কথাটা খুঁজে পেয়েছে তখন, যখন তাতে আর কিছুই বদলায় না। পাঠকের হাতে এখনো সময় আছে। সত্য কথাটা আগেভাগে বলে ফেলার সময়, আর নিজের ইচ্ছায় এখনই সেই ডাকের দিকে ছুটে যাওয়ার সময়, যে ডাকে একদিন সবাইকেই সাড়া দিতে হবে।"
          }
        ]
      }
    ]
  },
  "54:9": {
    "sections": [
      {
        "h": {
          "en": "The First of the Old Cases",
          "bn": "পুরোনো ঘটনাগুলোর প্রথমটি"
        },
        "p": [
          {
            "en": "Kadhdhabat qablahum qawmu Nuhin fa-kadhdhabu 'abdana wa-qalu majnunun wa-zdujir: before them the people of Nuh denied; they denied Our servant and said, a madman, and he was driven back. Nine Arabic words, and the scene has changed. Up to 54:8 the surah was speaking of those who called a sign passing magic, and of the Day they will find hard. Now it turns to the first of the past peoples it tells of, the people of Nuh (AS).",
            "bn": "কাযযাবাত কাবলাহুম কাওমু নূহিন ফাকাযযাবূ আবদানা ওয়া কালূ মাজনূনুন ওয়াযদুজির: তাদের আগে নূহের কওমও অস্বীকার করেছিল। তারা আমার বান্দাকে অস্বীকার করল, বলল পাগল, আর তাঁকে ধমকে তাড়ানো হল। আরবিতে নয়টি শব্দ, আর এতেই দৃশ্য বদলে যায়। ৫৪:৮ পর্যন্ত কথা চলছিল তাদের নিয়ে, যারা নিদর্শন দেখে বলেছিল চলমান জাদু, আর সেই দিন নিয়ে, যা তাদের কাছে কঠিন ঠেকবে। এবার সূরা ফেরে অতীতের জাতিগুলোর দিকে। সবার আগে আসে নূহ (আঃ)-এর কওম।"
          },
          {
            "en": "At-Tabari hears a threat in that turn. He calls the verse a wa'id from Allah, a warning of punishment to the idolaters of Makkah and to all the others to whom Muhammad ﷺ was sent, over their denial of him. Unless they turn back, he writes, Allah will bring on them what He brought on the nations whose stories this surah tells, and He will save His Prophet and those who believe in him, as He saved the messengers before him and their followers. What threatens the deniers is, in the same breath, a promise to the believers.",
            "bn": "এই মোড় ঘোরার মধ্যে তাবারী হুঁশিয়ারি শুনতে পান। তিনি আয়াতটিকে বলেন আল্লাহর পক্ষ থেকে ওয়াঈদ, অর্থাৎ শাস্তির সতর্কবাণী। এর লক্ষ্য মক্কার মুশরিকরা, আর মুহাম্মদ ﷺ-কে যাদের কাছে পাঠানো হয়েছে তাদের বাকি সবাই, কারণ তারা তাঁকে অস্বীকার করছিল। তাবারী লেখেন, তারা ফিরে না এলে এই সূরায় বর্ণিত জাতিগুলোর উপর যা নেমেছিল, তাদের উপরও আল্লাহ তা-ই নামাবেন। আর নবী ও তাঁর উপর ঈমান আনা মানুষদের তিনি বাঁচাবেন, যেমন আগের রাসূল ও তাঁদের অনুসারীদের বাঁচিয়েছিলেন। অস্বীকারকারীদের জন্য যা হুমকি, মুমিনদের জন্য সেটাই প্রতিশ্রুতি।"
          },
          {
            "en": "Al-Qurtubi hears comfort. Allah mentions a number of the events of past nations, he says, to put the Prophet ﷺ at ease and to console him: ta'nisan and ta'ziyatan are his words. As-Sa'di stands nearer to at-Tabari. Having described those who denied His Messenger, on whom the signs had no effect, Allah warned them and made them fear the punishments of earlier deniers. These need not be rival readings. The word them in before them means the Prophet's own people, as al-Qurtubi says. They are listening to this story, and so is he.",
            "bn": "কুরতুবী শোনেন সান্ত্বনা। তিনি বলেন, আল্লাহ অতীতের জাতিগুলোর বেশ কিছু ঘটনা এনেছেন নবী ﷺ-এর মন হালকা করতে আর তাঁকে সান্ত্বনা দিতে। তাঁর নিজের শব্দ দুটি হল তা'নীস ও তা'যিয়া। সা'দী তাবারীর কাছাকাছি। রাসূলকে যারা অস্বীকার করেছে, নিদর্শন যাদের কোনো কাজে আসে না, তাদের অবস্থা বলার পর আল্লাহ তাদের সতর্ক করলেন, আগের অস্বীকারকারীদের শাস্তির কথা বলে ভয় দেখালেন। দুই পাঠকে পরস্পরের প্রতিপক্ষ ভাবার দরকার নেই। কুরতুবীর কথামতো, 'তাদের আগে' বলতে নবীর নিজের কওমের আগে। এ কাহিনি তারাও শুনছে, তিনিও শুনছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Denied, So They Denied",
          "bn": "অস্বীকারের পরে আবার অস্বীকার"
        },
        "p": [
          {
            "en": "The verse says its verb twice: kadhdhabat, the people of Nuh denied, and then fa-kadhdhabu, so they denied Our servant. Al-Qurtubi passes on a question from az-Zamakhshari: what does the second add after the first? The first answer is about repetition. They denied him with one denial on the heels of another; whenever a generation of deniers passed away, another generation of deniers followed it. On this reading the second verb is time going by, with the same refusal taken up again by those who came next.",
            "bn": "আয়াতে একই ক্রিয়া এসেছে দুবার। প্রথমে কাযযাবাত, নূহের কওম অস্বীকার করল। তারপর ফাকাযযাবূ, তারা আমার বান্দাকে অস্বীকার করল। কুরতুবী এখানে যামাখশারীর একটি প্রশ্ন তুলে আনেন: প্রথমবারের পর দ্বিতীয়বার বলায় নতুন কী পাওয়া গেল? প্রথম উত্তর পুনরাবৃত্তি নিয়ে। তারা তাঁকে অস্বীকার করেছে একবারের পিঠে আরেকবার। অস্বীকারকারীদের এক প্রজন্ম চলে গেলে তার জায়গা নিয়েছে অস্বীকারকারী আরেক প্রজন্ম। এভাবে পড়লে দ্বিতীয় ক্রিয়াটি যেন সময়ের বয়ে চলা, যেখানে পরের লোকেরা একই প্রত্যাখ্যান আবার হাতে তুলে নেয়।"
          },
          {
            "en": "The second answer is about cause. The people of Nuh denied the messengers, so they denied Our servant: since they rejected messengers and refused prophethood from the root, they denied Nuh, because he was one of the messengers. The small fa, so, then carries a reason. On this reading they did not weigh one man and find him wanting; the refusal was older than the meeting. The wording of 26:105 sits easily beside it, though al-Qurtubi does not cite it here: the people of Nuh denied the messengers, in the plural.",
            "bn": "দ্বিতীয় উত্তর কারণ নিয়ে। নূহের কওম রাসূলদেরই অস্বীকার করত, তাই আমার বান্দাকেও অস্বীকার করল। তারা রাসূলদের মানত না, নবুয়তকেই গোড়া থেকে প্রত্যাখ্যান করত। নূহ যেহেতু রাসূলদের একজন, তাঁকেও তারা মানল না। ছোট্ট ফা হরফটি তখন কারণ বয়ে আনে। এভাবে পড়লে বোঝা যায়, তারা একজন মানুষকে যাচাই করে অযোগ্য পায়নি। তাঁর সঙ্গে দেখা হওয়ার আগে থেকেই প্রত্যাখ্যানটা তৈরি ছিল। ২৬:১০৫ আয়াতের ভাষা এর সঙ্গে সহজেই মেলে, যদিও কুরতুবী এখানে সেটি আনেন না: নূহের কওম রাসূলদের অস্বীকার করেছিল, বহুবচনে।"
          },
          {
            "en": "Others hear the second clause as telling how the denial was done. Ibn Kathir explains it as sarrahu lahu bi-t-takdhib: they declared their denial to him openly, and accused him of madness. At-Tabari ties it to a moment: they denied Our servant Nuh when We sent him to them, just as Quraysh denied you when you brought them the truth from Us. Al-Qurtubi, for his part, reports the two answers side by side and does not choose between them, and this reflection leaves them as he does.",
            "bn": "অন্যরা দ্বিতীয় বাক্যাংশে শোনেন অস্বীকারটা কীভাবে হয়েছিল তার বিবরণ। ইবন কাসীরের ব্যাখ্যা, সাররাহূ লাহূ বিত-তাকযীব: তারা তাঁর মুখের উপর খোলাখুলি অস্বীকার জানিয়ে দিল, আর তাঁকে পাগল বলে অপবাদ দিল। তাবারী একে বাঁধেন একটি মুহূর্তের সঙ্গে: আমি যখন আমার বান্দা নূহকে তাদের কাছে পাঠালাম, তখন তারা তাঁকে অস্বীকার করল, ঠিক যেমন আপনি আমার কাছ থেকে সত্য নিয়ে এলে কুরাইশ আপনাকে অস্বীকার করেছে। কুরতুবী উত্তর দুটি পাশাপাশি রেখে দেন, কোনোটি বেছে নেন না। এই আলোচনাও তা-ই করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Our Servant, Their Madman",
          "bn": "আমার বান্দা, তাদের চোখে পাগল"
        },
        "p": [
          {
            "en": "One man is given two names in this verse. Allah calls him 'abdana, Our servant. His people call him majnun, a madman. The commentators identify the servant in a word, Nuh, and move on, so what follows is our own observation and not theirs. The people are introduced through his name, qawmu Nuh, the people of Nuh; yet when he himself enters the sentence, the name gives way to a relation. What he is to Allah stands in the text before what they called him.",
            "bn": "এক আয়াতে একই মানুষের দুটি পরিচয়। আল্লাহ তাঁকে বলছেন আবদানা, আমার বান্দা। তাঁর কওম বলছে মাজনূন, পাগল। বান্দাটি যে নূহ, তাফসীরকারেরা এক কথায় তা জানিয়ে এগিয়ে যান। তাই এরপরের কথাটুকু আমাদের নিজেদের পর্যবেক্ষণ, তাঁদের নয়। কওমের পরিচয় দেওয়া হয়েছে তাঁর নাম দিয়ে, কাওমু নূহ, নূহের কওম। অথচ তিনি নিজে যখন বাক্যে এলেন, তখন নামের জায়গায় এল সম্পর্ক। লোকে তাঁকে কী বলেছে, তার আগেই আয়াতে লেখা হয়ে গেছে আল্লাহর কাছে তিনি কে।"
          },
          {
            "en": "The Qur'an uses the same word of him elsewhere. In 17:3 he was a grateful servant. In 37:81 he was one of Our believing servants. In 66:10 he and Lut (AS) are two of Our righteous servants. In al-Bukhari (3340), from Abu Hurayra (RA), people seeking intercession on the Day of Resurrection remind Nuh that Allah gave him the name of a thankful servant. None of the commentaries read here attaches that narration to this verse; the reflection on 11:25 carries its words.",
            "bn": "কুরআন তাঁর বেলায় এই শব্দ আরও ব্যবহার করেছে। ১৭:৩ আয়াতে তিনি কৃতজ্ঞ বান্দা। ৩৭:৮১ আয়াতে তিনি আমার মুমিন বান্দাদের একজন। ৬৬:১০ আয়াতে তিনি ও লূত (আঃ) আমার নেক বান্দাদের মধ্যে দুজন। বুখারীতে (৩৩৪০) আবু হুরায়রা (রাঃ)-এর বর্ণনায় আছে, কিয়ামতের দিন সুপারিশ খুঁজতে আসা মানুষ নূহকে মনে করিয়ে দেবে যে আল্লাহ তাঁর নাম দিয়েছেন কৃতজ্ঞ বান্দা। এখানে পড়া কোনো তাফসীর বর্ণনাটিকে এ আয়াতের সঙ্গে যুক্ত করেনি। তার ভাষ্য আছে ১১:২৫ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What They Took Reason to Be",
          "bn": "যুক্তি বলতে তারা যা বুঝত"
        },
        "p": [
          {
            "en": "Why madness, of all charges? As-Sa'di answers from inside their own thinking. They claimed that the shirk they and their fathers followed was what reason pointed to, and that what Nuh (AS) brought was ignorance and error, such as comes only from madmen. He sets the charge in its story. Nuh, whom he calls the first messenger Allah sent to a people who worshipped idols, called them to worship Allah alone. They refused, and told each other, in the words of 71:23, never to leave their gods, naming five of them.",
            "bn": "এত অপবাদ থাকতে পাগল কেন? সা'দী উত্তর খোঁজেন তাদের নিজেদের চিন্তার ভেতরে। তাদের দাবি ছিল, তারা আর তাদের বাপ-দাদারা যে শিরক করে আসছে, বুদ্ধি সেদিকেই পথ দেখায়। আর নূহ (আঃ) যা এনেছেন তা মূর্খতা ও ভ্রান্তি, পাগল ছাড়া কারও মুখ থেকে এমন কথা বেরোয় না। সা'দী অপবাদটিকে কাহিনির ভেতরে বসিয়ে দেখান। মূর্তিপূজারি কোনো জাতির কাছে আল্লাহর পাঠানো প্রথম রাসূল বলে তিনি নূহের পরিচয় দেন। নূহ তাদের ডাকলেন এক আল্লাহর ইবাদতে। তারা মানল না। ৭১:২৩ আয়াতের ভাষায় একে অন্যকে বলল উপাস্যদের কখনো না ছাড়তে, আর পাঁচটির নামও বলল।"
          },
          {
            "en": "As-Sa'di's verdict is that they lied in this and turned settled truths upside down. What Nuh brought was the firm truth that guides sound minds; the ignorance and error were theirs. On 23:25, where the same people call Nuh a man with madness in him, he notices something more. Just before it, in 23:24, they had accused him of wanting to rise above them. That charge, he argues, grants him a mind clever enough to plot against them. How, he asks, can it be fitted together with the claim that he is mad?",
            "bn": "সা'দীর রায়, এ দাবিতে তারা মিথ্যা বলেছে, প্রতিষ্ঠিত সত্যকে উল্টে দিয়েছে। নূহ যা এনেছিলেন সেটাই অটল সত্য, সুস্থ বুদ্ধিকে যা পথ দেখায়। মূর্খতা আর ভ্রান্তি ছিল তাদের দিকেই। ২৩:২৫ আয়াতে এই লোকেরাই নূহকে বলে এমন মানুষ, যাকে পাগলামিতে পেয়েছে। সেখানে সা'দী আরেকটি জিনিস লক্ষ করেন। ঠিক আগে, ২৩:২৪ আয়াতে তারা অভিযোগ করেছিল, তিনি তাদের উপরে উঠতে চান। সা'দীর যুক্তি, এ অভিযোগ মানলে ধরে নিতে হয় তাদের বিরুদ্ধে কৌশল আঁটার মতো বুদ্ধি তাঁর আছে। তাহলে তিনি পাগল, এই দাবির সঙ্গে সেটা মেলে কীভাবে?"
          }
        ]
      },
      {
        "h": {
          "en": "Rebuked by Slur or by Threat",
          "bn": "ধমকটা অপবাদে, নাকি হুমকিতে"
        },
        "p": [
          {
            "en": "The verse ends on wa-zdujir, and at-Tabari says the interpreters differed over how Nuh was rebuked. The first view is Mujahid's, and at-Tabari brings it by several chains: ustutira jununan, he was carried off by madness (our translation). At-Tabari introduces the view with a useful line: their rebuke of him was that they said this. On that account the insult was itself the blow. They pushed him back by what they called him.",
            "bn": "আয়াত শেষ হয় ওয়াযদুজির শব্দে। তাবারী বলেন, নূহকে কীভাবে ধমকানো হয়েছিল তা নিয়ে ব্যাখ্যাকারদের মধ্যে মতভেদ আছে। প্রথম মত মুজাহিদের, তাবারী তা এনেছেন কয়েকটি সনদে: উসতুতীরা জুনূনান, পাগলামি তাঁকে উড়িয়ে নিয়েছে (আমাদের অনুবাদ)। মতটির শুরুতে তাবারী একটি কাজের কথা বলে দেন: তাঁকে তাদের ধমকানোটা ছিল এ কথা বলাই। এ হিসাবে অপবাদটাই ছিল আঘাত। যে নামে তারা তাঁকে ডাকল, তা দিয়েই তাঁকে ঠেলে সরাতে চাইল।"
          },
          {
            "en": "The second view is Ibn Zayd's. They accused him, rebuked him and threatened that he would be among al-marjumin if he did not comply; and he recited 26:116, where Nuh's people say it. At-Tabari's own heading for this view is that their rebuke was a threat of abuse, and of being pelted with ugly speech. Whether al-marjumin means stones, death or insults is disputed, and the reflection on 26:117 sets out who said what. For this verse the point is narrower: on Ibn Zayd's view a threat was added to the slur.",
            "bn": "দ্বিতীয় মত ইবন যায়দের। তারা তাঁকে অপবাদ দিল, ধমকাল, আর হুমকি দিল যে কথা না শুনলে তিনি মারজূমীনের একজন হবেন। এরপর ইবন যায়দ ২৬:১১৬ আয়াত পড়লেন, যেখানে নূহের কওম এ কথাই বলে। মতটির শিরোনামে তাবারী লেখেন, তাদের ধমক ছিল গালির হুমকি, কুৎসিত কথা ছুড়ে মারার হুমকি। মারজূমীন মানে পাথর, মৃত্যু না গালি, তা নিয়ে মতভেদ আছে। কে কী বলেছেন, ২৬:১১৭ আয়াতের আলোচনায় তা সাজানো আছে। এ আয়াতের জন্য কথাটা আরও ছোট: ইবন যায়দের মতে অপবাদের সঙ্গে হুমকিও যোগ হয়েছিল।"
          },
          {
            "en": "Ibn Kathir gives both and says of Ibn Zayd's view that it is well directed and good. Al-Baghawi puts the rebuke first, by abuse and threat, to turn Nuh from his call and his words, and then adds Mujahid's gloss. The Muyassar and Ma'arif al-Qur'an explain the word only as rebuke and threat, and as-Sa'di says his people rebuked him and were harsh with him when he called them to Allah. At-Tabari records the two views and, in this passage, does not say which he prefers.",
            "bn": "ইবন কাসীর দুটি মতই আনেন, আর ইবন যায়দের মত সম্পর্কে বলেন, এটি সঙ্গত ও সুন্দর। বাগাভী আগে রাখেন ধমকের অর্থ: গালি ও হুমকি দিয়ে নূহকে তাঁর দাওয়াত ও কথা থেকে ফেরানোর চেষ্টা। তারপর যোগ করেন মুজাহিদের ব্যাখ্যা। মুয়াসসার ও মাআরিফুল কুরআন শব্দটিকে শুধু ধমক ও হুমকি অর্থেই ব্যাখ্যা করে। সা'দী বলেন, তিনি আল্লাহর দিকে ডাকলে তাঁর কওম তাঁকে ধমকাত, রূঢ় আচরণ করত। তাবারী মত দুটি লিপিবদ্ধ করেন, তবে কোনটি তাঁর পছন্দ, এ জায়গায় তা বলেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verb Without Its Doers",
          "bn": "কর্তার নাম নেই যে ক্রিয়ায়"
        },
        "p": [
          {
            "en": "The word shares its root with muzdajar in 54:4, and the reflection there explains its letters. Al-Qurtubi looks at its voice. The verb is passive: he was driven back, and by whom is left unsaid. He first explains what Nuh was being driven from: he was rebuked away from his claim to prophethood, with insults and the threat of killing. Then he reports a view, introduced only by it has been said, that the passive form was used because the word falls at the end of a verse. The sound of the ending, on that view, is what called for this form.",
            "bn": "৫৪:৪ আয়াতের মুযদাজার আর এই শব্দের ধাতু একই, হরফের ব্যাখ্যা আছে সেখানকার আলোচনায়। কুরতুবীর নজর ক্রিয়ার রূপে। ক্রিয়াটি কর্মবাচ্যের: তাঁকে ধমকে তাড়ানো হল, কিন্তু কে তাড়াল তা বলা নেই। নূহকে কী থেকে সরানোর চেষ্টা হচ্ছিল, কুরতুবী আগে সেটা বলেন: গালি আর হত্যার হুমকি দিয়ে তাঁকে নবুয়তের দাবি থেকে ফেরানোর চেষ্টা। এরপর তিনি একটি মত আনেন, শুধু 'বলা হয়' কথাটি দিয়ে। শব্দটি আয়াতের শেষে পড়েছে বলেই নাকি কর্মবাচ্য ব্যবহার হয়েছে। এ মতে আয়াতের শেষের ধ্বনিই এই রূপটি চেয়েছে।"
          },
          {
            "en": "That much can be heard. The verses around it close on 'asir, izdujir, fa-ntasir and munhamir, and every verse of this surah ends on the letter ra. Whatever the reason for the form, it does something to a listener, and this is our remark and not al-Qurtubi's. The men who drove him back go unnamed at the very point where they do it, and the sentence comes to rest on the one who bore it. The next voice we hear, in 54:10, is his.",
            "bn": "ধ্বনির এই মিল কানেই ধরা পড়ে। আশপাশের আয়াতগুলো থামে আসির, উযদুজির, ফানতাসির আর মুনহামির শব্দে। গোটা সূরার প্রতিটি আয়াতই শেষ হয়েছে রা হরফে। কারণ যা-ই হোক, এই রূপ শ্রোতার মনে একটা ছাপ ফেলে। কথাটা আমাদের, কুরতুবীর নয়। যারা তাঁকে তাড়াল, ঠিক তাড়ানোর জায়গাতেই তাদের উল্লেখ নেই। বাক্য এসে থামে তাঁর উপর, যিনি তা সয়েছেন। এরপর ৫৪:১০ আয়াতে যে কণ্ঠ শোনা যায়, সেটি তাঁরই।"
          }
        ]
      },
      {
        "h": {
          "en": "How Far the Harm Went",
          "bn": "কষ্ট কত দূর গড়িয়েছিল"
        },
        "p": [
          {
            "en": "The verse gives no details of the harm, and the commentaries mostly speak in general terms. As-Sa'di says it was not enough for them to disbelieve in him and deny him; they went on to do him whatever harm they could, and he adds that all the enemies of the messengers were like this with their prophets. Ma'arif al-Qur'an relays, from Mujahid through 'Abd ibn Humayd, a report of bodily assault, and gives it no grading. A similar report is described, with due caution, in the reflection on 11:36. Nothing is built on it here.",
            "bn": "কষ্টের খুঁটিনাটি আয়াতে নেই, তাফসীরগুলোও বেশির ভাগ সাধারণভাবেই বলে। সা'দী বলেন, ঈমান না আনা আর অস্বীকার করাই তাদের জন্য যথেষ্ট হয়নি, সাধ্যে যতটা কুলায় ততটা কষ্টও তারা তাঁকে দিয়েছে। তিনি যোগ করেন, রাসূলদের সব শত্রুই তাদের নবীদের সঙ্গে এমন করেছে। মাআরিফুল কুরআন আবদ ইবন হুমায়দের সূত্রে মুজাহিদ থেকে শারীরিক আক্রমণের একটি বর্ণনা আনে, কিন্তু তার মান জানায় না। কাছাকাছি একটি বর্ণনার কথা সতর্কতার সঙ্গে বলা আছে ১১:৩৬ আয়াতের আলোচনায়। এখানে তার উপর কিছু দাঁড় করানো হয়নি।"
          },
          {
            "en": "None of the commentaries read here attaches a saying of the Prophet ﷺ to this verse, and none gives an occasion for its revelation. One narration may stand beside it as a general principle, not as its explanation. In al-Bukhari (3477), 'Abdullah (RA) recalls the Prophet ﷺ telling of a prophet whose people struck him until he bled, and who asked Allah to forgive them. The narration does not name that prophet, so it should not be retold as Nuh's story. Its wording is in the reflection on 36:26.",
            "bn": "এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো বাণী যুক্ত করেনি, নাযিলের কোনো উপলক্ষও জানায়নি। একটি বর্ণনা পাশে রাখা যায় সাধারণ মূলনীতি হিসেবে, আয়াতের ব্যাখ্যা হিসেবে নয়। বুখারীতে (৩৪৭৭) আবদুল্লাহ (রাঃ) স্মরণ করেন, নবী ﷺ এমন এক নবীর কথা বলছিলেন যাঁকে তাঁর কওম মেরে রক্তাক্ত করেছিল, আর তিনি আল্লাহর কাছে তাদের জন্য ক্ষমা চেয়েছিলেন। সেই নবীর নাম বর্ণনায় নেই। তাই একে নূহের কাহিনি বলে চালানো ঠিক হবে না। পুরো ভাষ্য আছে ৩৬:২৬ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "When a Label Replaces an Answer",
          "bn": "জবাবের বদলে যখন তকমা"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what one past people did to their prophet, and it licenses nothing against any living person or community. No group today is the people of Nuh, and being contradicted does not put any of us in a prophet's place. Nor is the verse a comment on illness of the mind. Majnun here is a false charge thrown at a prophet to push him back. A person who lives with such an illness is owed care, and has no share in this insult.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। অতীতের এক জাতি তাদের নবীর সঙ্গে কী করেছিল, আয়াত তার বর্ণনা দেয়। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। আজকের কোনো গোষ্ঠী নূহের কওম নয়, আর কেউ আমাদের কথার বিরোধিতা করলেই আমরা নবীর আসনে বসে যাই না। মানসিক অসুস্থতা নিয়েও আয়াতটি কোনো মন্তব্য করছে না। মাজনূন এখানে মিথ্যা অপবাদ, একজন নবীকে হটিয়ে দিতে ছুড়ে মারা। এমন অসুস্থতা নিয়ে যিনি বেঁচে আছেন, তাঁর প্রাপ্য যত্ন। এই অপমানের সঙ্গে তাঁর কোনো সম্পর্ক নেই।"
          },
          {
            "en": "Most of us can find ourselves on the wrong side of this verse in small ways. When a truth is unwelcome, it is quicker to say something about the speaker than to answer what was said: he is bitter, she is strange, they are extreme. The verse shows a road that runs from denial to a label, and from the label to pressure. The second of the two answers al-Qurtubi passes on leaves a question to put to oneself. Did I refuse this because I weighed it, or had I refused it before anyone spoke?",
            "bn": "ছোটখাটো ব্যাপারে আমরা অনেকেই এ আয়াতের ভুল পাশে নিজেকে খুঁজে পাব। কোনো সত্য শুনতে ভালো না লাগলে কথার জবাব দেওয়ার চেয়ে মানুষটাকে নিয়ে কিছু বলে দেওয়া সহজ: লোকটা তিক্ত, মেয়েটা অদ্ভুত, ওরা বাড়াবাড়ি করে। আয়াতে দেখা যায় সেই রাস্তা, যা অস্বীকার থেকে যায় তকমায়, আর তকমা থেকে চাপে। কুরতুবীর আনা দুই উত্তরের দ্বিতীয়টি নিজেকে করার মতো একটা প্রশ্ন রেখে যায়। আমি কি কথাটা যাচাই করে ফিরিয়ে দিয়েছি, নাকি কেউ মুখ খোলার আগেই ফিরিয়ে দিয়ে বসে ছিলাম?"
          },
          {
            "en": "For anyone who has been given a label for saying something true, the verse holds a quieter word. It does not promise that the labels will stop. It keeps his people's word for Nuh only as a quotation, something they said, while 'abdana is what Allah Himself says of him. Al-Qurtubi told us that these stories were told to console the Prophet ﷺ, and the consolation is partly here: people may choose what they call a servant of Allah, but they do not decide whose servant he is.",
            "bn": "সত্য বলার জন্য যাঁর গায়ে তকমা লেগেছে, তাঁর জন্য আয়াতে আছে একটি শান্ত কথা। তকমা দেওয়া থেমে যাবে, এমন প্রতিশ্রুতি এখানে নেই। নূহ সম্পর্কে তাঁর কওমের শব্দটা আয়াতে আছে কেবল উদ্ধৃতি হিসেবে, তাদের বলা একটা কথা। কিন্তু আবদানা হল তাঁর সম্পর্কে স্বয়ং আল্লাহর কথা। কুরতুবী জানিয়েছেন, এসব কাহিনি এসেছে নবী ﷺ-কে সান্ত্বনা দিতে। সেই সান্ত্বনার একটা অংশ এখানেই। আল্লাহর বান্দাকে মানুষ যা খুশি ডাকতে পারে, কিন্তু তিনি কার বান্দা, তা ঠিক করার ক্ষমতা তাদের নেই।"
          }
        ]
      }
    ]
  },
  "54:11": {
    "sections": [
      {
        "h": {
          "en": "A Prayer, Then the Fa'",
          "bn": "দোয়া, তারপর একটি ফা"
        },
        "p": [
          {
            "en": "Fa-fatahna abwaba s-sama'i bi-ma'in munhamir: so We opened the gates of the sky with water munhamir, a word taken up below. The verse is five Arabic words, and so is the prayer before it. In 54:9 the people of Nuh (AS) deny Allah's servant, call him mad and drive him back; in 54:10 he calls on his Lord, anni maghlubun fa-ntasir, I am overpowered, so help. Then comes this verse, and the speaker changes from Nuh (AS) to Allah, speaking as We.",
            "bn": "ফাফাতাহনা আবওয়াবাস সামায়ি বিমায়িম মুনহামির: অতঃপর আমি আকাশের দরজাগুলো খুলে দিলাম মুনহামির পানি দিয়ে। মুনহামির শব্দটি নিয়ে কথা হবে নিচে। আয়াতটি আরবিতে পাঁচ শব্দের, ঠিক আগের আয়াতের দোয়াটিও পাঁচ শব্দের। ৫৪:৯ আয়াতে নূহ (আঃ)-এর কওম আল্লাহর বান্দাকে মিথ্যাবাদী বলে, পাগল বলে, তাড়িয়ে দেয়। ৫৪:১০ আয়াতে তিনি রবকে ডাকেন: আন্নী মাগলূবুন ফানতাসির, আমি পরাস্ত, তুমি প্রতিবিধান করো। তারপরই এই আয়াত। বক্তা বদলে যান। এবার কথা বলছেন আল্লাহ নিজে, 'আমি' বলে।"
          },
          {
            "en": "The verse opens with fa, the particle of consequence, and the commentators spell out what it joins. At-Tabari paraphrases: so We opened, when Nuh called on Us seeking Our rescue against his people. The Muyassar, which explains 54:11 and 54:12 as one unit, begins with fa-ajabna du'a'ahu, so We answered his prayer. As-Sa'di writes that Allah answered his request and took his side against his people. Al-Qurtubi gives the same answer with one step added: We answered his prayer and commanded him to take the ship.",
            "bn": "আয়াত শুরু হয় ফা দিয়ে, যে হরফ ফলাফল বোঝায়। কোন জিনিসকে কোন জিনিসের সঙ্গে সে জুড়ছে, মুফাসসিররা তা খুলে বলেছেন। তাবারীর ভাষ্যে: নূহ যখন তাঁর কওমের বিরুদ্ধে আমার কাছে উদ্ধার চেয়ে ডাকলেন, তখন আমি খুলে দিলাম। মুয়াসসার ৫৪:১১ ও ৫৪:১২ একসঙ্গে ব্যাখ্যা করে, আর শুরু করে ফাআজাবনা দুআআহু দিয়ে: আমি তাঁর দোয়া কবুল করলাম। সা'দী লেখেন, আল্লাহ তাঁর আবেদনে সাড়া দিলেন এবং তাঁর কওমের বিরুদ্ধে তাঁর পক্ষ নিলেন। কুরতুবীও একই জবাবের কথা বলেন, তবে মাঝে একটি ধাপ যোগ করেন: আমি তাঁর দোয়া কবুল করলাম এবং তাঁকে নৌকা বানিয়ে নিতে আদেশ দিলাম।"
          },
          {
            "en": "That added step matters for reading the verse. The fa ties the opening of the sky to the prayer as its result; in al-Qurtubi's telling it does not erase the work that came between them, and the building of the ark is told elsewhere, from 11:37 on. This article stays with the five words: the plea, the gates, the water, the verb's reading and the reports.",
            "bn": "এই বাড়তি ধাপটি আয়াত বোঝার জন্য জরুরি। ফা আকাশ খোলাকে দোয়ার ফল হিসেবে জুড়ে দেয়। কিন্তু কুরতুবীর বর্ণনায় এর মানে এই নয় যে মাঝখানের কাজটুকু বাদ পড়ে গেল। নৌকা তৈরির কাহিনি অন্যত্র আছে, ১১:৩৭ থেকে। এই আলোচনা থাকবে আয়াতের পাঁচটি শব্দের সঙ্গেই: আকুতি, আকাশের দরজা, পানি, ক্রিয়াটির কিরাআত আর বর্ণনাগুলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Overpowered, Then Answered",
          "bn": "পরাস্ত, তারপর সাড়া"
        },
        "p": [
          {
            "en": "The prayer this verse answers is short, and the commentators read it as a plea. Ibn Kathir, in the abridged English that covers 54:9 to 54:17, glosses the prayer as: I am weak and cannot overcome or resist my people, so help Your religion. In that reading what Nuh (AS) asks for is help for the message he carried. The word maghlub admits the limit of a man's strength, and it is said to Him whose strength has no limit. That is the posture of a servant, and the very next verse is the answer.",
            "bn": "যে দোয়ার জবাব এই আয়াত, তা খুবই ছোট, আর মুফাসসিররা একে আকুতি হিসেবেই পড়েন। ইবন কাসীর, ৫৪:৯ থেকে ৫৪:১৭ পর্যন্ত একসঙ্গে আলোচনা করা সংক্ষিপ্ত ইংরেজি তাফসীরে, দোয়াটির ব্যাখ্যা দেন এভাবে: আমি দুর্বল, আমার কওমকে আমি পরাস্ত করতে পারি না, ঠেকাতেও পারি না, তাই তোমার দ্বীনকে সাহায্য করো। এই পাঠে নূহ (আঃ) সাহায্য চাইছেন তাঁর বয়ে আনা বার্তার জন্য। মাগলূব শব্দে মানুষের শক্তির সীমা স্বীকার করা হয়, আর তা বলা হয় তাঁকে, যাঁর শক্তির কোনো সীমা নেই। এ এক বান্দার ভঙ্গি, আর ঠিক পরের আয়াতটিই তার জবাব।"
          },
          {
            "en": "Ma'arif al-Qur'an, commenting on 54:9 to 54:11 together, places the prayer at the end of long endurance. His people rebuked and threatened him, and on another occasion threatened to stone him, as 26:116 records. Ma'arif also relays, through 'Abd ibn Humayd, a report from Mujahid about how his people treated him and how he prayed for them; the text fetched gives it no grading, and nothing here is built on it. The length of his stay among them is given in 29:14.",
            "bn": "মাআরিফুল কুরআন ৫৪:৯ থেকে ৫৪:১১ একসঙ্গে আলোচনা করে, আর দোয়াটিকে রাখে দীর্ঘ সবরের শেষ প্রান্তে। তাঁর কওম তাঁকে ধমক দিত, ভয় দেখাত। আরেক জায়গায় তারা তাঁকে পাথর মেরে হত্যার হুমকিও দিয়েছিল, যা ২৬:১১৬ আয়াতে আছে। মাআরিফ আবদ ইবন হুমাইদের সূত্রে মুজাহিদের একটি বর্ণনাও আনে, তাঁর কওম তাঁর সঙ্গে কেমন আচরণ করত আর তিনি তাদের জন্য কী দোয়া করতেন সে বিষয়ে। যে লেখা আনা হয়েছে তাতে এর কোনো মান নির্ণয় নেই, তাই এখানে এর উপর কিছু দাঁড় করানো হচ্ছে না। তাদের মাঝে তিনি কত দিন ছিলেন, তা আছে ২৯:১৪ আয়াতে।"
          },
          {
            "en": "Ma'arif's own summary is that when the situation became intolerable and he could no longer resist his people, he invoked Allah to help him against them, and Allah opened the gates of the sky with torrential rain. The order is worth keeping: patience first, then a plea, then an answer that came from Allah alone. None of it is weakness on the prophet's part. It is a servant telling his Lord the truth of his state, and asking.",
            "bn": "মাআরিফের নিজের সারকথা হলো: পরিস্থিতি যখন অসহনীয় হয়ে উঠল এবং কওমকে ঠেকানোর সামর্থ্য আর রইল না, তখন তিনি তাদের বিরুদ্ধে আল্লাহর সাহায্য চাইলেন। আল্লাহ তখন প্রবল বর্ষণে আকাশের দরজা খুলে দিলেন। ক্রমটা মনে রাখার মতো। আগে সবর, তারপর আকুতি, তারপর জবাব, যা এসেছে কেবল আল্লাহর কাছ থেকে। এর কোথাও নবীর দুর্বলতা নেই। আছে এক বান্দা, যিনি রবকে নিজের অবস্থার সত্যটা জানাচ্ছেন এবং চাইছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Bolts Drawn Back",
          "bn": "খুলে গেল আকাশের খিল"
        },
        "p": [
          {
            "en": "Abwab as-sama', the gates of the sky. Al-Qurtubi records two understandings, each introduced with it has been said. In the first, the opening means undoing its ritaj, the fastenings of its doors, and widening its paths, so that the water had passages it had not had before. The second, which al-Qurtubi attributes to 'Ali (RA), connects the gates with al-majarra, the Milky Way. Ibn Kathir relays that view as a report from Ibn Abi Hatim, in which Ibn al-Kawwa' asked 'Ali about al-majarra.",
            "bn": "আবওয়াবুস সামা, আকাশের দরজাগুলো। কুরতুবী দুটি ব্যাখ্যা উল্লেখ করেন, দুটিই 'বলা হয়' দিয়ে শুরু। প্রথমটিতে খোলা মানে আকাশের রিতাজ, অর্থাৎ দরজার খিল খুলে দেওয়া এবং তার পথগুলো প্রশস্ত করা, যাতে পানি এমন পথ পায় যা আগে ছিল না। দ্বিতীয়টি কুরতুবী আলী (রাঃ)-এর বলে উল্লেখ করেন। তাতে দরজাগুলোকে যুক্ত করা হয় আল-মাজাররা, অর্থাৎ ছায়াপথের সঙ্গে। ইবন কাসীর এই মতটি আনেন ইবন আবী হাতিমের এক বর্ণনা হিসেবে, যেখানে ইবনুল কাওয়া আলী (রাঃ)-কে মাজাররা সম্পর্কে জিজ্ঞেস করেছিলেন।"
          },
          {
            "en": "Neither commentator grades the report from 'Ali (RA), and it is not a saying of the Prophet ﷺ. It is mentioned so the reader knows the view exists, and nothing here is built on it. Al-Qurtubi sets the two side by side without choosing, and they stay side by side here. What the verse itself fixes is the agent and the direction: the opening is Allah's, spoken in the first person, and the water comes from above, through gates He opened.",
            "bn": "আলী (রাঃ)-এর বর্ণনাটির মান দুই মুফাসসিরের কেউই নির্ণয় করেননি, আর এটি নবী ﷺ-এর বাণীও নয়। পাঠক যাতে জানেন এমন একটি মত আছে, শুধু সেজন্যই উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হচ্ছে না। কুরতুবী দুটি মত পাশাপাশি রেখেছেন, কোনোটি বেছে নেননি। এখানেও তা পাশাপাশিই থাকল। আয়াত নিজে যা নিশ্চিত করে তা হলো কর্তা আর দিক। খুলেছেন আল্লাহ, নিজেই 'আমি' বলে। আর পানি এসেছে উপর থেকে, তাঁর খুলে দেওয়া দরজা দিয়ে।"
          },
          {
            "en": "The phrase has company in the Qur'an, and the root f-t-h, to open, runs through each instance. In 7:40 the gates of the sky are not opened for those who deny Allah's signs and turn from them in arrogance. In 15:14 Allah speaks of opening a gate from the sky for deniers who would still not believe. In 78:19 the sky is opened and becomes gates. Here the opening is neither withheld nor supposed. It happens, and what comes through it is water.",
            "bn": "কুরআনে এই কথার আরও সঙ্গী আছে, আর প্রতিটিতেই আছে ফ-ত-হ ধাতু, যার অর্থ খোলা। ৭:৪০ আয়াতে যারা আল্লাহর আয়াতকে মিথ্যা বলে আর অহংকারে মুখ ফিরিয়ে নেয়, তাদের জন্য আকাশের দরজা খোলা হবে না। ১৫:১৪ আয়াতে আল্লাহ বলেন, অস্বীকারকারীদের জন্য আকাশের একটি দরজা খুলে দিলেও তারা ঈমান আনত না। ৭৮:১৯ আয়াতে আকাশ খুলে দেওয়া হবে, আর তা হয়ে যাবে অনেক দরজা। এখানে খোলাটা অস্বীকৃতিও নয়, অনুমানও নয়। সত্যিই খুলেছে, আর তা দিয়ে নেমেছে পানি।"
          }
        ]
      },
      {
        "h": {
          "en": "Plenty, or Force of Flow",
          "bn": "প্রাচুর্য, নাকি প্রবল ধারা"
        },
        "p": [
          {
            "en": "Munhamir describes the water, and the commentators give two glosses that sit close together. The first is quantity. Ibn Kathir, in Arabic and in the English abridgement, records as-Suddi saying it means abundant, kathir, and al-Qurtubi opens his comment with the same gloss under as-Suddi's name. Ibn Kathir's Arabic gives kathir again in the report he relays from Ibn 'Abbas (RA) through Ibn Jurayj. As-Sa'di goes a step further: kathir jiddan mutatabi', very abundant and following on without a break.",
            "bn": "মুনহামির পানির বিশেষণ, আর মুফাসসিররা এর দুটি কাছাকাছি ব্যাখ্যা দেন। প্রথমটি পরিমাণের। ইবন কাসীর, আরবি তাফসীরে এবং সংক্ষিপ্ত ইংরেজি তাফসীরে, সুদ্দীর কথা আনেন: এর অর্থ কাসীর, প্রচুর। কুরতুবীও সুদ্দীর নামে একই ব্যাখ্যা দিয়ে তাঁর আলোচনা শুরু করেন। ইবন জুরাইজের সূত্রে ইবন আব্বাস (রাঃ)-এর যে বর্ণনা ইবন কাসীর আনেন, তাঁর আরবি পাঠে সেখানেও আছে কাসীর। সা'দী আরও এক ধাপ এগিয়ে বলেন: কাসীরুন জিদ্দান মুতাতাবি, অতি প্রচুর, একটানা, বিরতিহীন।"
          },
          {
            "en": "The second gloss is force of flow. At-Tabari explains munhamir as al-mundafiq, gushing out, and supports it with a line of Imru' al-Qays describing a rainstorm, in which a burst of rain on the south wind is called munhamir. He then gives, with its chain through Ibn Humayd and Mihran, Sufyan's gloss: yansabbu nsibaban, it pours, a pouring out. Al-Baghawi writes munsabbun nsibaban shadidan, pouring with great force. Al-Qurtubi records this second gloss too, under it has been said, and quotes the same line.",
            "bn": "দ্বিতীয় ব্যাখ্যাটি ধারার জোরের। তাবারী মুনহামিরের অর্থ করেন আল-মুনদাফিক, উপচে ছুটে আসা। প্রমাণ হিসেবে আনেন ইমরুল কায়সের এক পঙ্‌ক্তি, যেখানে কবি এক ঝড়বৃষ্টির ছবি আঁকেন, আর দক্ষিণা বাতাসে ভর করা বৃষ্টির ঝাপটাকে বলেন মুনহামির। তারপর ইবন হুমাইদ ও মিহরানের সূত্রে আনেন সুফিয়ানের ব্যাখ্যা: ইয়ানসাব্বু ইনসিবাবা, ঢেলে পড়ে, ঢালার মতো ঢেলে পড়ে। বাগাভী লেখেন: মুনসাব্বুন ইনসিবাবান শাদীদা, প্রবল বেগে ঢেলে পড়া। কুরতুবীও 'বলা হয়' দিয়ে এই দ্বিতীয় ব্যাখ্যা আনেন, আর একই পঙ্‌ক্তি উদ্ধৃত করেন।"
          },
          {
            "en": "The two glosses do not compete, and one fetched commentary joins them outright. The Muyassar renders the phrase as ma' kathir mutadaffiq, abundant water, streaming. Abundance answers how much; pouring answers how it came. Read together, the commentators describe water that was both great in amount and hard in its falling, and none of them argues that one gloss shuts out the other.",
            "bn": "দুই ব্যাখ্যার মধ্যে কোনো লড়াই নেই, আর একটি তাফসীর সরাসরি দুটিকে এক করেছে। মুয়াসসার অংশটির অর্থ করে মাউন কাসীরুন মুতাদাফফিক: প্রচুর পানি, উপচে ছুটে আসা। প্রাচুর্য বলে কতটা, আর ঢেলে পড়া বলে কীভাবে এল। একসঙ্গে পড়লে মুফাসসিররা এমন পানির ছবি দেন, যা পরিমাণেও বিপুল, পড়ার বেগেও প্রবল। তাঁদের কেউ বলেননি যে একটি ব্যাখ্যা অন্যটিকে বাতিল করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Tears, Talk and Open Hands",
          "bn": "অশ্রু, কথা আর খোলা হাত"
        },
        "p": [
          {
            "en": "Al-Qurtubi then turns to the root. Al-hamr, he says, is as-sabb, pouring; one says hamara of water and of tears when they pour. The word also reaches beyond liquid. Hamara is said of a man who talks much and fast, and hamara lahu min malihi means he gave to him from his wealth. In each use something comes out in quantity and without holding back: water from the sky, tears from an eye, words from a mouth, wealth from a hand.",
            "bn": "এরপর কুরতুবী ধাতুর দিকে যান। তিনি বলেন, আল-হামর মানে আস-সাব্ব, ঢালা। পানি আর চোখের জল যখন ঢেলে পড়ে, তখন বলা হয় হামারা। শব্দটা শুধু তরলে আটকে নেই। কেউ বেশি আর দ্রুত কথা বললেও তাকে বলা হয় হামারা। আর হামারা লাহু মিন মালিহি মানে সে তাকে নিজের সম্পদ থেকে দিল। প্রতিটি ব্যবহারে কিছু একটা বেরিয়ে আসে প্রচুর পরিমাণে, আটকে না রেখে। আকাশ থেকে পানি, চোখ থেকে অশ্রু, মুখ থেকে কথা, হাত থেকে সম্পদ।"
          },
          {
            "en": "For the sense of abundance al-Qurtubi quotes an unnamed poet speaking to his own eyes: a-'ayniyya juda bi-d-dumu'i l-hawamiri, my eyes, be generous with pouring tears (our translation), in grief for the best of Ma'add, nomad or settled. The poet uses for weeping the same root the Qur'an uses here for the sky. In ordinary Arabic, then, the root that carries the flood is also the root for tears that will not stop.",
            "bn": "প্রাচুর্যের অর্থ বোঝাতে কুরতুবী এক অনামা কবির পঙ্‌ক্তি আনেন। কবি নিজের চোখকে বলছেন: আআইনাইয়া জূদা বিদ্দুমূইল হাওয়ামিরি, হে আমার দুই চোখ, ঝরঝর অশ্রু ঢেলে দানশীল হও (আমাদের অনুবাদ)। শোক মাআদ গোত্রের সেরা মানুষটির জন্য, সে মরুবাসী হোক বা জনপদবাসী। কুরআন এখানে আকাশের জন্য যে ধাতু ব্যবহার করেছে, কবি কান্নার জন্য সেই ধাতুই ব্যবহার করেছেন। অর্থাৎ সাধারণ আরবিতে যে ধাতু প্লাবন বহন করে, সেই ধাতুই থামতে না চাওয়া অশ্রুরও।"
          }
        ]
      },
      {
        "h": {
          "en": "Fatahna or Fattahna",
          "bn": "ফাতাহনা, নাকি ফাত্তাহনা"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a difference in reading the verb. Ibn 'Amir and Ya'qub read fa-fattahna, with the ta' doubled, which he explains with one phrase, 'ala t-taktir, for multiplying the action. The rest read fa-fatahna, with a single ta'. Al-Qurtubi names the readers and gives the reason for the doubled form, and he does not prefer either. The Arabic text shown with this verse has the single form.",
            "bn": "ক্রিয়াটির পাঠে একটি পার্থক্যের কথা কুরতুবী উল্লেখ করেন। ইবন আমির ও ইয়াকূব পড়েছেন ফাফাত্তাহনা, তা হরফে তাশদীদ দিয়ে। কুরতুবী এর কারণ বলেন এক কথায়: আলাত তাকসীর, অর্থাৎ কাজটিকে বহুগুণ বোঝাতে। বাকিরা পড়েছেন ফাফাতাহনা, তাশদীদ ছাড়া। কুরতুবী কারীদের নাম বলেন, তাশদীদওয়ালা রূপের কারণ বলেন, কিন্তু কোনোটিকে প্রাধান্য দেন না। এই আয়াতের সঙ্গে যে আরবি পাঠ দেখানো হয়েছে, তাতে তাশদীদ নেই।"
          },
          {
            "en": "Al-Qurtubi gives no further reason, but the plural object is at least consistent with a verb of many-ness: the gates are abwab, many, not a single bab. The single form says the same event more plainly. Either way the opening was of more than one gate, and either way it is Allah who speaks, in the first person plural, as the One who opened.",
            "bn": "কুরতুবী এর বেশি কারণ দেননি। তবে এটুকু বলা যায় যে ক্রিয়ার কর্ম বহুবচন, আবওয়াব, অনেক দরজা, একটিমাত্র বাব নয়। বহুগুণ বোঝানো ক্রিয়ার সঙ্গে তা মানানসই। তাশদীদ ছাড়া রূপটি একই ঘটনা বলে আরও সাদামাটাভাবে। যেভাবেই পড়া হোক, খুলেছে একাধিক দরজা। যেভাবেই পড়া হোক, যিনি খুললেন তিনি আল্লাহ, যিনি নিজেই 'আমি' বলে কথা বলছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Forty Days, by Report",
          "bn": "চল্লিশ দিন, বর্ণনার সূত্রে"
        },
        "p": [
          {
            "en": "Some reports add details the verse itself does not give. Ibn Kathir relays through Ibn Jurayj a report from Ibn 'Abbas (RA); in the English abridgement's wording, the water that fell from the sky before that day and ever since came from clouds, but that day the gates were opened and the water did not come from clouds. That report is discussed at 54:12 and is not repeated at length here. Al-Qurtubi gives Ibn 'Abbas's words more briefly: without cloud, and it did not let up for forty days.",
            "bn": "কিছু বর্ণনা এমন খুঁটিনাটি যোগ করে, যা আয়াতে নেই। ইবন কাসীর ইবন জুরাইজের সূত্রে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা আনেন। সংক্ষিপ্ত ইংরেজি তাফসীরের ভাষায়: সেদিনের আগে আর পরে আকাশ থেকে যত পানি পড়েছে, সবই মেঘ থেকে। কিন্তু সেদিন আকাশের দরজা খুলে দেওয়া হয়েছিল, পানি মেঘ থেকে আসেনি। ৫৪:১২ আয়াতের আলোচনায় এ বর্ণনা এসেছে, তাই এখানে বিস্তারিত বলা হচ্ছে না। কুরতুবী ইবন আব্বাসের কথা আনেন আরও সংক্ষেপে: মেঘ ছাড়াই, আর চল্লিশ দিন তা থামেনি।"
          },
          {
            "en": "Al-Baghawi has the forty days without naming anyone: it poured with great force and did not stop for forty days. He then records a saying of Yaman: it filled all that lies between the sky and the earth. None of these is a saying of the Prophet ﷺ, and none comes with a grading in the texts fetched. The verse names no number of days and no depth, and this article adds no figure of its own.",
            "bn": "বাগাভীতেও চল্লিশ দিনের কথা আছে, তবে কারও নাম ছাড়া: প্রবল বেগে ঢেলে পড়েছে, চল্লিশ দিন থামেনি। এরপর তিনি ইয়ামানের একটি কথা আনেন: আসমান আর জমিনের মাঝের সবটুকু তা ভরে দিয়েছিল। এগুলোর কোনোটিই নবী ﷺ-এর বাণী নয়, আর আনা লেখাগুলোতে কোনোটির মান নির্ণয়ও নেই। আয়াত দিনের সংখ্যা বলে না, গভীরতাও বলে না, আর এই আলোচনাও নিজের পক্ষ থেকে কোনো সংখ্যা যোগ করছে না।"
          },
          {
            "en": "Al-Qurtubi's verb for not letting up, lam yuqli', has a Qur'anic echo. When the flood ends in 11:44, the word to the sky is aqli'i, withhold, from the same root q-l-'. The water that pours through opened gates here is stopped by a single word there. The account in Surat Hud, with the oven at 11:40, is not retold here. None of the fetched commentators attaches a hadith of the Prophet ﷺ to this verse, and none gives an occasion of revelation for it.",
            "bn": "থামেনি বোঝাতে কুরতুবী যে ক্রিয়া ব্যবহার করেছেন, লাম ইউকলি, তার একটি কুরআনি প্রতিধ্বনি আছে। ১১:৪৪ আয়াতে প্লাবন যখন শেষ হয়, আকাশকে বলা হয় আকলিঈ, থামো। শব্দটি একই ক-ল-আ ধাতু থেকে। এখানে খোলা দরজা দিয়ে যে পানি ঢেলে পড়ে, সেখানে একটিমাত্র শব্দে তা থেমে যায়। সূরা হূদের বিবরণ, ১১:৪০ আয়াতের চুলাসহ, এখানে আবার বলা হচ্ছে না। আনা তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি, নাযিলের কোনো প্রেক্ষাপটও উল্লেখ করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Saying Maghlub Without Shame",
          "bn": "নির্দ্বিধায় বলা, আমি পরাস্ত"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse tells of the people of Nuh (AS), a past people who rejected their prophet and were drowned, and it licenses nothing against any living person or community. A flood, a storm or a season of heavy rain that falls on others today is not to be read from this verse as a sentence on them, and no group alive is to be called the people of Nuh. The water here fell by Allah's command, on a people whose account He alone closed. The reader takes warning; no reader passes judgement.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নূহ (আঃ)-এর কওমের কথা বলে, এক অতীত জাতি, যারা তাদের নবীকে প্রত্যাখ্যান করেছিল এবং ডুবে মরেছিল। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজ অন্য কারও উপর বন্যা, ঝড় বা টানা বর্ষণ নেমে এলে এ আয়াত দিয়ে তাকে তাদের শাস্তির রায় বলে পড়া যাবে না। জীবিত কোনো দলকে নূহের কওম বলাও যাবে না। এখানকার পানি নেমেছিল আল্লাহর হুকুমে, এমন এক জাতির উপর, যাদের হিসাব তিনি একাই চুকিয়েছেন। পাঠকের কাজ সতর্ক হওয়া, রায় দেওয়া নয়।"
          },
          {
            "en": "What remains for the reader is quieter. A prophet who had been mocked and threatened told his Lord, in five words, that he was overpowered. He did not dress it up, and the commentators do not treat it as defeat; they treat it as the prayer that was answered. Many believers know a smaller version of that moment: a pressure that will not lift, an argument that cannot be won. The verse shows that the truth of one's state may be said to Allah exactly as it is.",
            "bn": "পাঠকের জন্য যা থাকে, তা আরও নিভৃত। যে নবীকে বিদ্রূপ করা হয়েছে, হুমকি দেওয়া হয়েছে, তিনি পাঁচ শব্দে রবকে জানালেন যে তিনি পরাস্ত। কোনো সাজসজ্জা নেই। মুফাসসিররাও একে পরাজয় হিসেবে দেখেননি, দেখেছেন সেই দোয়া হিসেবে, যা কবুল হয়েছে। অনেক মুমিন এই মুহূর্তের ছোট একটা রূপ চেনেন। এমন চাপ যা সরে না, এমন তর্ক যাতে জেতা যায় না। আয়াত দেখায়, নিজের অবস্থার সত্যটা আল্লাহকে ঠিক যেমন তেমনই বলা যায়।"
          },
          {
            "en": "And the answer is His to measure. The prayer was five words; the reply, as the glosses describe it, was water in abundance, without a break. The root that al-Qurtubi traces also means to give from one's wealth, and the giving here was Allah's alone. Yet the same water that rescued one servant drowned those who mocked him. The verse invites the plea of Nuh (AS) and his patience, and warns against the stubbornness of his people.",
            "bn": "আর জবাবের মাপ তাঁর হাতে। দোয়া ছিল পাঁচ শব্দের। ব্যাখ্যাগুলো যেমন বলে, জবাব এসেছে প্রচুর পানিতে, বিরতিহীন। কুরতুবী যে ধাতুর খোঁজ দেন, তার আরেক অর্থ নিজের সম্পদ থেকে দেওয়া, আর এখানে দেওয়াটা কেবল আল্লাহর। তবু যে পানি একজন বান্দাকে রক্ষা করল, সেই পানিই ডুবিয়ে দিল তাঁকে যারা বিদ্রূপ করত তাদের। আয়াত ডাকে নূহ (আঃ)-এর আকুতি আর সবরের দিকে, আর সাবধান করে তাঁর কওমের একগুঁয়েমি থেকে।"
          }
        ]
      }
    ]
  },
  "54:12": {
    "sections": [
      {
        "h": {
          "en": "The Second Half of an Answer",
          "bn": "এক জবাবের দ্বিতীয় অর্ধেক"
        },
        "p": [
          {
            "en": "Wa-fajjarna l-arda 'uyunan fa-ltaqa l-ma'u 'ala amrin qad qudir: and We made the earth burst with springs, and the water met upon a matter already decreed. Nine Arabic words sit in the middle of a short run in which Surat al-Qamar retells the story of Nuh (AS). In 54:9 his people deny Allah's servant, call him mad and drive him back. In 54:10 he prays in five words: I am overpowered, so help. In 54:11 the gates of the sky open with pouring water.",
            "bn": "ওয়া ফাজ্জারনাল আরদা উয়ূনান ফালতাকাল মাউ আলা আমরিন কাদ কুদির: আর আমি জমিনকে ফাটিয়ে ঝর্ণা বইয়ে দিলাম, তারপর পানি মিলিত হলো আগেই স্থির করা এক বিষয়ের উপর। আরবিতে নয়টি শব্দ। সূরা কামারে নূহ (আঃ)-এর কাহিনি যে ছোট্ট অংশে আবার বলা হয়েছে, আয়াতটি তার মাঝখানে। ৫৪:৯ আয়াতে তাঁর জাতি আল্লাহর বান্দাকে অস্বীকার করে, তাঁকে পাগল বলে, ধমক দিয়ে তাড়িয়ে দেয়। ৫৪:১০ আয়াতে তিনি পাঁচ শব্দে দোয়া করেন: আমি পরাস্ত, তুমি সাহায্য করো। ৫৪:১১ আয়াতে মুষলধারে পানি নিয়ে আকাশের দরজা খুলে যায়।"
          },
          {
            "en": "Commenting on 54:10, Ibn Kathir glosses that prayer as: I am weak, I cannot overcome or resist my people, so help Your religion. The Muyassar, explaining 54:11 and 54:12 as one unit, opens with fa-ajabna du'a'ahu, so We answered his prayer, and runs on: We opened the gates of the sky with abundant, streaming water, split the earth into springs bursting with water, and the water of the sky and the water of the earth met. Read that way, 54:12 is the second half of a single answer.",
            "bn": "৫৪:১০ আয়াতের আলোচনায় ইবন কাসীর সেই দোয়ার ব্যাখ্যা দেন এভাবে: আমি দুর্বল, আমার জাতিকে পরাস্ত করার বা ঠেকানোর শক্তি আমার নেই, তুমি তোমার দ্বীনকে সাহায্য করো। মুয়াসসার ৫৪:১১ ও ৫৪:১২ আয়াতকে একসঙ্গে ব্যাখ্যা করে। শুরুতেই বলে, ফাআজাবনা দুআআহু: আমি তাঁর দোয়া কবুল করলাম। তারপর দুটি আয়াতকে এক টানে বলে যায়: অঢেল, প্রবল বেগে নামা পানি দিয়ে আকাশের দরজা খুলে দিলাম, জমিনকে চিরে দিলাম পানিভরা ঝর্ণায়, আর আকাশের পানি ও জমিনের পানি এসে মিলল। এভাবে পড়লে ৫৪:১২ একই জবাবের দ্বিতীয় অর্ধেক।"
          },
          {
            "en": "So the prayer asked for help, and the help came from above and below at once. The gushing oven is discussed at 11:40 and 23:27, the earth swallowing its water at 11:44, and the building of the ark at 11:37; none of that is retold here. This article stays with what the verse itself adds: the earth made into springs, the waters meeting, and the decree they met upon.",
            "bn": "দোয়ায় চাওয়া হয়েছিল সাহায্য, আর সাহায্য এল একসঙ্গে উপর থেকে আর নিচ থেকে। চুলা থেকে পানি উথলে ওঠার আলোচনা আছে ১১:৪০ ও ২৩:২৭ আয়াতে, জমিনের পানি গিলে নেওয়ার কথা ১১:৪৪ আয়াতে, আর নৌকা বানানোর কথা ১১:৩৭ আয়াতে। সেগুলো এখানে আবার বলা হবে না। এ লেখা থাকবে আয়াতটি নিজে যা যোগ করে, সেটুকুর সঙ্গে: ঝর্ণা হয়ে যাওয়া জমিন, দুই পানির মিলন, আর যে ফয়সালার উপর তারা মিলেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Earth Made Into Springs",
          "bn": "ঝর্ণা হয়ে গেল গোটা জমিন"
        },
        "p": [
          {
            "en": "The verb is fajjarna, We caused to burst forth, and its object is the earth itself; 'uyunan, springs, follows as what the earth was made to pour out. At-Tabari paraphrases it as asalna l-arda 'uyuna l-ma', We made the earth run with springs of water. He then records Sufyan, through Ibn Humayd and Mihran, saying: We burst the earth with water, and water came from the sky.",
            "bn": "ক্রিয়াটি ফাজ্জারনা, আমি ফাটিয়ে বের করলাম। আর তার কর্ম হলো খোদ জমিন। এরপর আসে উয়ূনান, ঝর্ণা, অর্থাৎ জমিন থেকে যা বইয়ে দেওয়া হলো। তাবারী কথাটা নিজের ভাষায় বলেন: আসালনাল আরদা উয়ূনাল মা, জমিনকে আমি পানির ঝর্ণায় বইয়ে দিলাম। তারপর ইবন হুমাইদ ও মিহরানের সূত্রে সুফিয়ানের কথা আনেন: আমি জমিনকে পানি দিয়ে ফাটালাম, আর পানি এল আকাশ থেকেও।"
          },
          {
            "en": "How much of the earth? Ibn Kathir answers in his first clause: every part of the earth gushed, down to the ovens, the places where fire is kept, which gushed with springs too. As-Sa'di says the sky sent down water in a way that broke the ordinary course of things, and the whole earth burst open, even the oven, where water is not normally found at all, let alone springing up, since it is the place of fire. The oven itself is treated at 11:40 and 23:27.",
            "bn": "জমিনের কতখানি? ইবন কাসীর প্রথম বাক্যেই জবাব দেন: জমিনের সব প্রান্ত থেকে পানি উথলে উঠেছিল, এমনকি চুলাগুলো থেকেও, যেখানে আগুন জ্বলে। সেগুলোও ঝর্ণা হয়ে বয়েছিল। সা'দী বলেন, আকাশ থেকে এমনভাবে পানি নামল যা স্বাভাবিক নিয়ম ভেঙে দেয়। আর পুরো জমিন ফেটে গেল, এমনকি চুলাও। চুলায় সাধারণত পানিই থাকে না, পানির উৎস হওয়া তো দূরের কথা, কারণ সেটা আগুনের জায়গা। চুলার আলোচনা আছে ১১:৪০ ও ২৩:২৭ আয়াতে।"
          },
          {
            "en": "Ma'arif al-Qur'an joins the two halves of the picture: torrential rain from the skies and water bubbling up from under the ground caused the flood, and so the divine decree was carried out on the people of Nuh (AS). None of the fetched commentators gives a depth, a duration or an area for this verse, and this article supplies none. The only measure any of them raises is a proportion between the two waters, taken up below.",
            "bn": "মাআরিফুল কুরআন ছবির দুই অংশ একসঙ্গে জোড়া দেয়। আকাশ থেকে মুষলধারায় বৃষ্টি নামল, মাটির নিচ থেকে পানি বুদবুদ তুলে উঠে এল। এই দুইয়ে মিলে প্লাবন হলো, আর এভাবেই নূহ (আঃ)-এর জাতির উপর আল্লাহর ফয়সালা কার্যকর হলো। এ আয়াতের আলোচনায় সংগ্রহ করা কোনো তাফসীর পানির গভীরতা, স্থায়িত্বের সময় বা কতটা এলাকা ডুবেছিল তার মাপ দেয় না। এ লেখাও তা দেবে না। তাঁদের কেউ যদি কোনো মাপের কথা তোলেন, তা কেবল দুই পানির অনুপাত। সেটা আয়াতের শেষ শব্দগুলোর আলোচনা, সামনে আসছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports Told at the Margins",
          "bn": "কিনারায় বলা কিছু বর্ণনা"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens his comment with a report from 'Ubayd ibn 'Umayr: Allah inspired the earth to bring out its water, and it burst with springs; one spring held back, so He was angry with it and made its water bitter and brackish until the Day of Resurrection. In the text fetched, al-Qurtubi gives no chain for it, and it is 'Ubayd's own account, not a saying of the Prophet ﷺ. It is reported here as al-Qurtubi reports it, and nothing is built on it.",
            "bn": "কুরতুবী আলোচনা শুরু করেন উবাইদ ইবন উমাইরের একটি বর্ণনা দিয়ে। আল্লাহ জমিনকে নির্দেশ দিলেন তার পানি বের করে দিতে, আর জমিন ঝর্ণায় ফেটে পড়ল। একটি ঝর্ণা পিছিয়ে রইল। তিনি তার উপর অসন্তুষ্ট হলেন, আর কিয়ামত পর্যন্ত তার পানি তেতো ও লোনা করে দিলেন। সংগ্রহ করা লেখায় কুরতুবী এর কোনো সনদ দেননি। এটি উবাইদের নিজের বর্ণনা, নবী ﷺ-এর বাণী নয়। কুরতুবী যেভাবে এনেছেন, এখানে সেভাবেই উল্লেখ করা হলো। এর উপর কিছু দাঁড় করানো হচ্ছে না।"
          },
          {
            "en": "Ibn Kathir, in comments that cover 54:9 to 54:17 together, relays through Ibn Jurayj a report from Ibn 'Abbas (RA) on the verse before: the water that fell from the sky before that day and ever since came from clouds, but that day the gates of the sky were opened and the water did not come from clouds, and so the two waters met upon a matter ordained. The abridged text gives it no grading.",
            "bn": "৫৪:৯ থেকে ৫৪:১৭ পর্যন্ত আয়াতগুলোর একসঙ্গে করা আলোচনায় ইবন কাসীর ইবন জুরাইজের সূত্রে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা আনেন, আগের আয়াতটি নিয়ে। সেদিনের আগে আর পরে আকাশ থেকে যত পানি পড়েছে, সবই এসেছে মেঘ থেকে। কিন্তু সেদিন আকাশের দরজা খুলে দেওয়া হয়েছিল, পানি মেঘ থেকে নামেনি। আর এভাবেই দুই পানি মিলেছিল নির্ধারিত এক বিষয়ের উপর। সংক্ষিপ্ত সংস্করণে এর কোনো মান উল্লেখ নেই।"
          },
          {
            "en": "Al-Qurtubi also records, under the words it has been said and with no name attached, that the sky's water was cold like snow and the earth's water hot like scalding water. None of the fetched commentators links a saying of the Prophet ﷺ to this verse. These reports sit at the edge of the picture. The verse itself states only that the earth burst, that the waters met, and that the meeting answered to a matter already settled.",
            "bn": "কুরতুবী 'বলা হয়' কথাটি দিয়ে, কারও নাম ছাড়াই, আরেকটি কথা আনেন: আকাশের পানি ছিল বরফের মতো ঠান্ডা, আর জমিনের পানি ফুটন্ত পানির মতো গরম। সংগ্রহ করা কোনো তাফসীর এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি। এসব বর্ণনা ছবির কিনারায় থাকে। আয়াত নিজে শুধু এটুকু বলে: জমিন ফেটে গেল, পানি মিলিত হলো, আর সেই মিলন ঘটল আগেই স্থির হয়ে থাকা এক বিষয় অনুযায়ী।"
          }
        ]
      },
      {
        "h": {
          "en": "One Noun for Two Waters",
          "bn": "এক শব্দে দুই পানি"
        },
        "p": [
          {
            "en": "Fa-ltaqa l-ma'u: and the water met. A meeting needs at least two parties, yet the noun is singular. At-Tabari raises the difficulty himself: meeting does not happen from one, only between two or more. His answer is that al-ma', water, can be a collective as well as a single thing, and here it means the waters of the sky and the waters of the earth, so it came out in the singular while its sense is plural. Al-Baghawi gives the same explanation in almost the same words.",
            "bn": "ফালতাকাল মাউ: আর পানি মিলিত হলো। মিলনের জন্য অন্তত দুই পক্ষ লাগে, অথচ বিশেষ্যটি একবচন। প্রশ্নটা তাবারী নিজেই তোলেন: একজন দিয়ে মিলন হয় না, মিলন হয় দুই বা তার বেশির মধ্যে। তাঁর জবাব হলো, আল-মা অর্থাৎ পানি শব্দটি সমষ্টিও বোঝাতে পারে, আবার একককেও। এখানে উদ্দেশ্য আকাশের পানিরাশি আর জমিনের পানিরাশি। তাই শব্দটা একবচন রূপে এসেছে, কিন্তু অর্থ বহুবচনের। বাগাভীও প্রায় একই ভাষায় একই ব্যাখ্যা দেন।"
          },
          {
            "en": "Al-Qurtubi repeats that explanation and adds a second under the words it has been said: once the two came together, they became a single water. Which two, the commentators agree. At-Tabari records Sufyan saying simply, the water of the sky and the water of the earth, and Ibn Kathir, al-Baghawi, as-Sa'di and the Muyassar each name the same pair. No fetched commentator offers another pair.",
            "bn": "কুরতুবী এ ব্যাখ্যাটি আবার বলেন, আর 'বলা হয়' কথাটি দিয়ে দ্বিতীয় একটি যোগ করেন: দুটি পানি যখন একসঙ্গে এল, তখন সেগুলো এক পানিতে পরিণত হলো। কোন দুটি পানি, তা নিয়ে তাফসীরকারদের মতভেদ নেই। তাবারী সুফিয়ানের ছোট্ট কথাটি আনেন: আকাশের পানি আর জমিনের পানি। ইবন কাসীর, বাগাভী, সা'দী ও মুয়াসসারও একই জোড়ার নাম বলেন। সংগ্রহ করা কোনো তাফসীর অন্য কোনো জোড়ার কথা বলে না।"
          },
          {
            "en": "Al-Qurtubi also lists readings that make the two explicit. Al-Jahdari read fa-ltaqa l-ma'an, and al-Hasan read fa-ltaqa l-mawan, both in the dual, and al-Qurtubi says plainly that both go against the written text of the mushaf. He adds from al-Qushayri that some copies had al-mawan, which is the dialect of Tayyi'. Al-Baghawi names 'Asim al-Jahdari for al-ma'an. The text as recited reads al-ma'u, in the singular; these readings are reported, not recited.",
            "bn": "কুরতুবী এমন কিছু পাঠও উল্লেখ করেন, যেখানে দুই পানির কথা খোলাখুলি এসেছে। জাহদারী পড়েছেন ফালতাকাল মাআন, আর হাসান পড়েছেন ফালতাকাল মাওয়ান, দুটিই দ্বিবচনে। কুরতুবী পরিষ্কার বলে দেন, দুটি পাঠই মুসহাফের লিখিত রূপের বিপরীত। তিনি কুশাইরী থেকে আরও আনেন যে কিছু কপিতে আল-মাওয়ান লেখা ছিল, আর সেটা তাই গোত্রের ভাষা। বাগাভী মাআন পাঠটির জন্য আসিম আল-জাহদারীর নাম বলেন। যে পাঠ তিলাওয়াত করা হয়, তাতে আছে আল-মাউ, একবচন। এ পাঠগুলো বর্ণনায় আছে, তিলাওয়াতে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Measure, or a Sentence",
          "bn": "মাপ, নাকি রায়"
        },
        "p": [
          {
            "en": "'Ala amrin qad qudir: upon a matter already qudir. Al-Qurtubi sets out two senses for that last word, and the commentators divide between them. The first he relays from Ibn Qutayba: upon a measure, neither water exceeding the other, so that the water of the sky and the water of the earth were equal. Al-Baghawi records Muqatil to the same effect: Allah decreed that the two waters would be equal, and they were as He decreed. On this reading the phrase looks at the water itself.",
            "bn": "আলা আমরিন কাদ কুদির: আগেই কুদির হয়ে থাকা এক বিষয়ের উপর। শেষ শব্দটির দুটি অর্থ কুরতুবী তুলে ধরেন, আর তাফসীরকারেরা এ দুইয়ের মাঝে ভাগ হয়ে যান। প্রথম অর্থটি তিনি আনেন ইবন কুতাইবা থেকে: একটা মাপের উপর, কোনো পানি অন্যটিকে ছাড়িয়ে যায়নি। অর্থাৎ আকাশের পানি আর জমিনের পানি ছিল সমান সমান। বাগাভী মুকাতিলের কথাও একই অর্থে আনেন: আল্লাহ স্থির করেছিলেন দুই পানি সমান হবে, আর সেগুলো তাঁর স্থির করা মাপেই হয়েছিল। এ পাঠে বাক্যাংশটির নজর পানির উপর।"
          },
          {
            "en": "The second sense, which al-Qurtubi introduces with it has been said, takes qudir as decreed against them. He quotes Qatada: it was decreed for them that, if they disbelieved, they would be drowned. Al-Baghawi's own gloss is decreed against them in Umm al-Kitab, the Mother of the Book. As-Sa'di reads it as a command from Allah, written by Him from eternity and decreed as a punishment for these wrongdoing transgressors, and the Muyassar says the waters met upon the destruction Allah had decreed for them, in recompense for their shirk.",
            "bn": "দ্বিতীয় অর্থটি কুরতুবী আনেন 'বলা হয়' কথাটি দিয়ে। এখানে কুদির মানে তাদের বিরুদ্ধে ফয়সালা হয়ে গিয়েছিল। তিনি কাতাদার কথা উদ্ধৃত করেন: তাদের জন্য স্থির করা ছিল, তারা কুফরি করলে ডুবে মরবে। বাগাভীর নিজের ব্যাখ্যা: উম্মুল কিতাবে তাদের বিরুদ্ধে ফয়সালা লেখা হয়ে গিয়েছিল। সা'দীর কাছে এটি আল্লাহর এক নির্দেশ, যা তিনি অনাদিকালেই লিখে রেখেছিলেন আর এই জালিম, সীমালঙ্ঘনকারীদের শাস্তি হিসেবে স্থির করেছিলেন। মুয়াসসার বলে, দুই পানি মিলিত হয়েছিল তাদের সেই ধ্বংসের উপর, যা আল্লাহ তাদের শিরকের বদলা হিসেবে নির্ধারণ করেছিলেন।"
          },
          {
            "en": "At-Tabari's own wording is a matter that Allah had decreed and determined, and he adds, as a further view, that it was a matter Allah had decreed in the Preserved Tablet. So one reading fixes a proportion between two sources of water, and the other fixes an outcome for a people. Al-Qurtubi places both on the page without choosing between them, and al-Baghawi likewise records both. The difference stays open here.",
            "bn": "তাবারীর নিজের ভাষা: এমন এক বিষয়, যা আল্লাহ নির্ধারণ করেছিলেন ও ফয়সালা করে রেখেছিলেন। আরেকটি মত হিসেবে তিনি যোগ করেন, বিষয়টি আল্লাহ লাওহে মাহফুজে ফয়সালা করে রেখেছিলেন। তাহলে এক পাঠে স্থির করা হয়েছে দুই উৎসের পানির অনুপাত, অন্য পাঠে একটি জাতির পরিণতি। কুরতুবী দুটিকেই পাশাপাশি রাখেন, কোনোটি বেছে নেন না। বাগাভীও দুটি মতই উল্লেখ করেন। মতভেদটা এখানেও খোলা রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "Decree Comes Before the Trial",
          "bn": "পরীক্ষার আগেই তাকদীর"
        },
        "p": [
          {
            "en": "At-Tabari closes his comment with a saying of Muhammad ibn Ka'b, given with its chain through Ibn Bashshar, Mu'ammal, Sufyan and Musa ibn 'Ubayda: provisions came before bodies, and decree came before affliction. Then he recited this verse. Al-Qurtubi relays the same words. It is Muhammad ibn Ka'b's own saying, not a hadith of the Prophet ﷺ, and neither commentator grades it. Its point is an order of events: what struck the people of Nuh (AS) had been settled before the first spring opened.",
            "bn": "তাবারী তাঁর আলোচনা শেষ করেন মুহাম্মাদ ইবন কা'বের একটি উক্তি দিয়ে। সনদ দেন ইবন বাশশার, মুআম্মাল, সুফিয়ান আর মূসা ইবন উবাইদার মাধ্যমে: রিজিক এসেছে দেহের আগে, আর তাকদীর এসেছে বিপদের আগে। এরপর তিনি এ আয়াতটি তিলাওয়াত করেন। কুরতুবীও হুবহু এ কথা আনেন। এটি মুহাম্মাদ ইবন কা'বের নিজের কথা, নবী ﷺ-এর হাদীস নয়। দুই তাফসীরকারের কেউই এর মান বলেননি। কথাটির মূল বক্তব্য ঘটনার এক ক্রম: নূহ (আঃ)-এর জাতির উপর যা নেমেছিল, প্রথম ঝর্ণা খোলার আগেই তা স্থির হয়ে ছিল।"
          },
          {
            "en": "The sources do not present that decree as blind. Qatada's wording ties it to a condition, that they would drown if they disbelieved. As-Sa'di calls it a punishment for wrongdoers who had overstepped all bounds, and the Muyassar calls it recompense for their shirk. In each case what was settled in advance answers to what the people did, and the passage itself has already reported it: they denied, they called Allah's servant mad, and they drove him back.",
            "bn": "সূত্রগুলো এই তাকদীরকে অন্ধ কিছু হিসেবে দেখায় না। কাতাদার ভাষায় এর সঙ্গে একটি শর্ত জড়িয়ে আছে: কুফরি করলে তারা ডুবে মরবে। সা'দী একে বলেন সব সীমা ছাড়িয়ে যাওয়া জালিমদের শাস্তি। মুয়াসসার বলে, এটা তাদের শিরকের বদলা। প্রতিটি ব্যাখ্যায় আগে থেকে যা স্থির ছিল, তা তাদের কাজেরই জবাব। আর সে কাজের কথা এ অংশ আগেই জানিয়ে দিয়েছে: তারা অস্বীকার করেছিল, আল্লাহর বান্দাকে পাগল বলেছিল, আর ধমক দিয়ে তাঁকে তাড়িয়ে দিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Planks on the Same Water",
          "bn": "একই পানির উপর তক্তা"
        },
        "p": [
          {
            "en": "54:13 turns to the vessel: wa-hamalnahu 'ala dhati alwahin wa-dusur, and We carried him on a thing of planks and dusur. Ibn Kathir reports from Ibn 'Abbas (RA), Sa'id ibn Jubayr, al-Qurazi, Qatada and Ibn Zayd that dusur means nails, and says Ibn Jarir preferred that view. In 54:14 it runs bi-a'yunina, which he explains as by Our command, under Our protection and observation, a reward for him who had been rejected. What 54:12 gathers from above and below is the water it rides on.",
            "bn": "৫৪:১৩ আয়াত নজর ফেরায় নৌযানের দিকে: ওয়া হামালনাহু আলা যাতি আলওয়াহিন ওয়া দুসুর, আর আমি তাঁকে বহন করলাম তক্তা আর দুসুরের তৈরি এক বাহনে। ইবন কাসীর ইবন আব্বাস (রাঃ), সাঈদ ইবন জুবাইর, কুরাযী, কাতাদা ও ইবন যায়দ থেকে বর্ণনা করেন যে দুসুর মানে পেরেক। আর বলেন, ইবন জারীর এ মতটিকেই অগ্রাধিকার দিয়েছেন। ৫৪:১৪ আয়াতে নৌকাটি চলে বিআ'ইউনিনা, যার ব্যাখ্যা তিনি দেন: আমার নির্দেশে, আমার হেফাজত আর তত্ত্বাবধানে, যাকে প্রত্যাখ্যান করা হয়েছিল তাঁর প্রতিদান হিসেবে। ৫৪:১২ আয়াত উপর আর নিচ থেকে যে পানি জড়ো করে, নৌকা ভাসে তার উপরেই।"
          },
          {
            "en": "So one meeting of waters carries two outcomes, a verse apart: here the waters meet upon what was decreed, and in the next verse the man who called rides above them. What was left as a sign, in 54:15, is discussed at 54:17. The refrain of 54:16, how then were My punishment and My warnings, closes the episode before the story of 'Ad opens in 54:18.",
            "bn": "তাহলে দুই পানির একটিমাত্র মিলনে দুটি পরিণতি, মাঝে মাত্র এক আয়াতের ব্যবধান। এ আয়াতে পানি মিলিত হয় নির্ধারিত ফয়সালার উপর, পরের আয়াতে যিনি ডেকেছিলেন তিনি সেই পানির উপরে ভেসে চলেন। ৫৪:১৫ আয়াতে যা নিদর্শন হিসেবে রেখে দেওয়া হয়েছিল, তার আলোচনা আছে ৫৪:১৭ আয়াতে। তারপর ৫৪:১৬ আয়াতের ধুয়া, কেমন ছিল আমার শাস্তি আর আমার সতর্কবাণী, এ ঘটনা শেষ করে। আর ৫৪:১৮ আয়াতে শুরু হয় আদ জাতির কাহিনি।"
          },
          {
            "en": "This needs saying plainly. The verse describes what the Qur'an reports about the people of Nuh (AS), a past people who denied their prophet, and it licenses nothing against any living person or community. It gives no one the right to read a flood or any disaster that strikes others today as their sentence, or to call any group the people of Nuh. The decree here is Allah's, spoken by Him about a people whose account He has closed. The reader is asked to take warning, not to pass judgement.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নূহ (আঃ)-এর জাতি সম্পর্কে কুরআন যা জানায় তারই বর্ণনা দেয়। তারা ছিল অতীতের এক জাতি, যারা নিজেদের নবীকে অস্বীকার করেছিল। আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। আজ অন্যদের উপর কোনো বন্যা বা বিপর্যয় এলে সেটাকে তাদের প্রতি রায় বলে পড়ার অধিকার এ আয়াত কাউকে দেয় না। কোনো দলকে নূহের জাতি বলে ডাকারও অধিকার দেয় না। এখানে ফয়সালা আল্লাহর, আর তিনি নিজেই তা বলেছেন এমন এক জাতি সম্পর্কে, যাদের হিসাব তিনি বন্ধ করে দিয়েছেন। পাঠকের কাছে চাওয়া হয়েছে সতর্ক হওয়া, বিচার করা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Help From Every Side",
          "bn": "সব দিক থেকে সাহায্য"
        },
        "p": [
          {
            "en": "Nuh (AS) asked for help in five words and named no method. The answer, as these verses tell it, came from the sky above him and from the ground beneath his feet. The verse promises no one today a flood. What it does show is that the One who is asked holds every direction at once, and a believer who feels outnumbered can still ask as plainly as Nuh (AS) asked, without first deciding where the help ought to come from.",
            "bn": "নূহ (আঃ) পাঁচ শব্দে সাহায্য চেয়েছিলেন, কোনো উপায়ের নাম বলেননি। এ আয়াতগুলো যেমন বলে, জবাব এল তাঁর মাথার উপরের আকাশ থেকে আর পায়ের নিচের মাটি থেকে। আজকের কাউকে আয়াতটি বন্যার প্রতিশ্রুতি দেয় না। তবে এটুকু দেখায়: যাঁর কাছে চাওয়া হয়, সব দিক একসঙ্গে তাঁর হাতে। তাই নিজেকে সংখ্যায় কম আর একা মনে হলেও একজন মুমিন নূহ (আঃ)-এর মতো সোজা ভাষায় চাইতে পারেন। সাহায্য কোন দিক থেকে আসা উচিত, তা আগে থেকে ঠিক করে নেওয়ার দরকার নেই।"
          },
          {
            "en": "Both readings of qad qudir end in the same place for the reader. Whether the phrase fixes the proportion of the waters or the outcome for a people, nothing in the scene happens by chance. Muhammad ibn Ka'b's line, decree before affliction, can then be carried as calm rather than as an excuse: pray as the prophet prayed in 54:10, do your work as the planks of 54:13 were joined, and leave the measuring of what follows to the One who had already measured it.",
            "bn": "কাদ কুদিরের দুটি পাঠই পাঠককে একই জায়গায় পৌঁছে দেয়। বাক্যাংশটি পানির অনুপাত স্থির করুক বা কোনো জাতির পরিণতি, দৃশ্যের কিছুই কাকতালীয়ভাবে ঘটে না। তখন মুহাম্মাদ ইবন কা'বের কথা, বিপদের আগে তাকদীর, অজুহাত না হয়ে মনের প্রশান্তি হয়ে উঠতে পারে। ৫৪:১০ আয়াতে নবী যেভাবে দোয়া করেছিলেন, সেভাবে দোয়া করুন। ৫৪:১৩ আয়াতের তক্তাগুলো যেভাবে জোড়া লেগেছিল, সেভাবে সামনের কাজটা করে যান। আর এরপর কী হবে তার মাপ ছেড়ে দিন তাঁর হাতে, যিনি আগেই তা মেপে রেখেছেন।"
          }
        ]
      }
    ]
  },
  "54:13": {
    "sections": [
      {
        "h": {
          "en": "Lifted Above Two Waters",
          "bn": "দুই পানির উপরে একজন"
        },
        "p": [
          {
            "en": "Wa-hamalnahu 'ala dhati alwahin wa-dusur: and We carried him on a thing of planks and dusur. The verse is five Arabic words. The last of them is left in Arabic here, because the commentators explain it in several ways: nails, cords, the breast of a ship, its ribs, its ends. The two verses before this one opened the sky and split the earth, and the reflection on 54:12 tells how those waters met. This verse lifts one man above them.",
            "bn": "ওয়া হামালনাহু আলা যাতি আলওয়াহিন ওয়া দুসুর: আর আমি তাঁকে বহন করলাম তক্তা আর দুসুরওয়ালা এক বাহনে। আরবিতে পাঁচটি শব্দ। শেষ শব্দটি এখানে আরবিতেই রাখা হলো, কারণ তাফসীরকারেরা এর ব্যাখ্যা দেন নানাভাবে: পেরেক, দড়ি, নৌকার বুক, তার পাঁজর, তার দুই মাথা। আগের দুই আয়াতে আকাশ খুলেছে, জমিন ফেটেছে। সেই দুই পানি কীভাবে মিলল, তা ৫৪:১২-এর আলোচনায় আছে। এ আয়াত সেই পানির উপরে একজন মানুষকে তুলে ধরে।"
          },
          {
            "en": "Ibn 'Ashur explains why the sentence comes exactly here. The verses have told of water sent against a people, and now they pass to the saving of Nuh (AS) from that great distress. He calls this joining ihtiras, a term for guarding a statement against being misheard, and sums up the sense: We drowned them, and We saved him.",
            "bn": "বাক্যটি ঠিক এখানেই কেন, ইবন আশূর তা বুঝিয়ে দেন। এতক্ষণ বলা হচ্ছিল এক জাতির উপর পাঠানো পানির কথা। এবার কথা ঘুরে যায় সেই মহা বিপদ থেকে নূহ (আঃ)-এর রক্ষা পাওয়ার দিকে। এই জুড়ে দেওয়াকে তিনি বলেন ইহতিরাস, অর্থাৎ কথাটা যেন কেউ ভুল না বোঝে সেই সতর্কতা। সারকথা তিনি এভাবে দেন: আমি তাদের ডুবিয়ে দিলাম, আর তাঁকে বাঁচালাম।"
          },
          {
            "en": "As-Sa'di's gloss is: We saved Our servant Nuh on the ship. Our servant is what Allah called him in 54:9, in the same breath in which his people called him mad, so, as we read it, the gloss lets the rescue answer the insult. Al-Mawardi gives, among the meanings of the recompense in 54:14, a repayment to Nuh (AS), when his people rejected him, in that he was carried on a thing of planks and dusur.",
            "bn": "সা'দীর ব্যাখ্যা: আমি আমার বান্দা নূহকে নৌকায় চড়িয়ে বাঁচালাম। ৫৪:৯ আয়াতে আল্লাহ তাঁকে এই নামেই ডেকেছেন, আমার বান্দা, আর সেখানেই তাঁর জাতি তাঁকে বলেছে পাগল। তাই আমাদের মনে হয়, এ ব্যাখ্যায় উদ্ধারটাই যেন সেই অপমানের জবাব হয়ে ওঠে। ৫৪:১৪ আয়াতের প্রতিদানের যে অর্থগুলো মাওয়ারদী দেন, তার একটি এই: জাতি যখন নূহ (আঃ)-কে প্রত্যাখ্যান করল, তখন তাঁর প্রতিদান হলো তক্তা আর দুসুরের বাহনে তাঁকে বহন করা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Ship Without Its Name",
          "bn": "নাম না নেওয়া নৌকা"
        },
        "p": [
          {
            "en": "The verse never says ship. Al-Baghawi notes it briefly: the description is mentioned and the name is left out. Elsewhere the Qur'an does name the vessel. It is al-fulk, the ship, in 11:37 and 23:28; al-jariya, that which runs, in 69:11; and as-safina, again the ship, in 29:15. Here it is called by what it was made of.",
            "bn": "আয়াতে কোথাও নৌকা শব্দটি নেই। বাগাভী অল্প কথায় বলেন, গুণের কথা বলা হয়েছে, নামটা ছেড়ে দেওয়া হয়েছে। অন্য জায়গায় কুরআন বাহনটির নাম নিয়েছে। ১১:৩৭ ও ২৩:২৮ আয়াতে আল-ফুলক, মানে নৌযান। ৬৯:১১ আয়াতে আল-জারিয়া, মানে যা ভেসে চলে। ২৯:১৫ আয়াতে আস-সাফীনা, সেটারও মানে নৌকা। আর এখানে তার পরিচয় দেওয়া হলো সে কী দিয়ে গড়া, তা বলে।"
          },
          {
            "en": "Az-Zamakhshari explains how the Arabic works. Some descriptions stand in the place of the thing described and do its work, and this is such a case. He compares a poet who says that his shirt is woven of iron and means a coat of mail. Set the noun beside such a description, he adds, and it would not be right. Al-Alusi calls it kinaya, allusion, as when someone says upright in build and broad of nail, and means a human being.",
            "bn": "আরবি বাক্যটি কীভাবে কাজ করে, যামাখশারী তা খুলে বলেন। কিছু গুণ আছে যা খোদ জিনিসটার জায়গায় বসে তার কাজ সেরে দেয়। এখানেও তাই। তিনি এক কবির তুলনা দেন, যিনি বলেন তাঁর জামা লোহায় বোনা, আর বোঝান বর্ম। এমন গুণের পাশে নামটাও বসিয়ে দিলে, তিনি বলেন, কথাটা আর ঠিক থাকত না। আলূসী একে বলেন কিনায়া, ইশারায় বলা। যেমন কেউ বলল, খাড়া গড়ন, চওড়া নখ, আর বোঝাল মানুষ।"
          },
          {
            "en": "Al-Baydawi and Abu's-Su'ud give a shorter reason: the description takes the ship's place because it is like an explanation of it. Ibn 'Ashur adds a habit of eloquent speakers. When a quality needs mentioning, and mentioning it already shows what it belongs to, they leave the noun out for brevity. His example is 34:11, where Dawud (AS) is told to make full-length ones, and coats of mail are meant.",
            "bn": "বায়যাবী ও আবুস সুঊদ কারণটা দেন আরও ছোট করে: গুণটা নৌকার জায়গায় বসেছে, কারণ তা যেন নৌকারই ব্যাখ্যা। ইবন আশূর যোগ করেন বাকপটু মানুষদের এক রীতি। কোনো গুণ যখন বলা দরকার, আর গুণটা বললেই বোঝা যায় কার কথা, তখন কথা ছোট রাখতে তাঁরা নামটা বাদ দেন। তাঁর উদাহরণ ৩৪:১১। সেখানে দাঊদ (আঃ)-কে বলা হয় পূর্ণ মাপের তৈরি করতে, আর বোঝানো হয় বর্ম।"
          }
        ]
      },
      {
        "h": {
          "en": "Built Firm, or Easily Undone",
          "bn": "মজবুত, নাকি সহজেই খুলে যাওয়ার মতো"
        },
        "p": [
          {
            "en": "What does the description tell us about the vessel? Two commentators draw nearly opposite pictures from the same words. For Ibn 'Ashur, planks and dusur show how solid the ship was and how well it was made. In that he sees Allah's care for the rescue of Nuh (AS) and those with him, since Allah commanded him to build it and revealed to him how, and he cites 11:36 and 11:37. No ship, he writes, was known before it.",
            "bn": "এ বর্ণনা থেকে নৌকাটা সম্পর্কে কী জানা যায়? একই শব্দ থেকে দুই তাফসীরকার প্রায় উল্টো দুটি ছবি আঁকেন। ইবন আশূরের কাছে তক্তা আর দুসুর বলে দেয় নৌকাটা কত মজবুত ছিল, কত নিপুণ ছিল তার গড়ন। এতে তিনি দেখেন নূহ (আঃ) ও তাঁর সঙ্গীদের বাঁচানোর ব্যাপারে আল্লাহর যত্ন। কারণ বানানোর হুকুম আল্লাহই দিয়েছিলেন, কীভাবে বানাতে হবে তাও ওহী করেছিলেন। দলিল হিসেবে তিনি ১১:৩৬ ও ১১:৩৭ আনেন। তিনি লেখেন, এর আগে কোনো নৌকা কারও জানা ছিল না।"
          },
          {
            "en": "Ar-Razi looks at the same planks and sees how easily they might have failed. The noun was dropped, he says, to point out that the vessel was made of planks put together and fastened, and that for it to come apart would have been extremely easy. Yet that did not happen, fa-huwa bi-fadli llah, so it was by the favour of Allah. In his comment the weight moves from the workmanship to the One who kept it whole.",
            "bn": "রাযী সেই একই তক্তার দিকে তাকিয়ে দেখেন, কত সহজেই তা ভেঙে পড়তে পারত। তাঁর মতে নামটা বাদ দেওয়া হয়েছে একটা ইশারা হিসেবে: বাহনটা ছিল জোড়া দেওয়া, আঁটা কিছু তক্তা, আর তার খুলে যাওয়াটা ছিল একেবারেই সহজ। তবু তা ঘটেনি। ফাহুয়া বিফাদলিল্লাহ, তিনি বলেন, কাজেই এ আল্লাহর অনুগ্রহে। তাঁর কথায় জোরটা কারিগরি থেকে সরে যায় তাঁর দিকে, যিনি নৌকাটাকে আস্ত রেখেছিলেন।"
          },
          {
            "en": "The two are left here side by side, for neither commentator answers the other. Yet, as we read them, neither gives the credit to the wood. In Ibn 'Ashur's reading the skill itself was taught by revelation; in ar-Razi's the joints held by Allah's favour. A reader who builds anything, a house, a family, a piece of work, can keep both. Make it as sound as you know how, and do not suppose that soundness alone is what holds it together.",
            "bn": "দুটি কথা এখানে পাশাপাশিই রইল, কারণ দুজনের কেউ অন্যজনের জবাব দেননি। তবে আমরা যতটুকু বুঝি, কৃতিত্বটা কাঠকে কেউ দেন না। ইবন আশূরের কথায় কারিগরিটাই ওহীর শেখানো। রাযীর কথায় জোড়াগুলো টিকে ছিল আল্লাহর অনুগ্রহে। যিনি কিছু গড়ছেন, ঘর হোক, সংসার হোক, কোনো কাজ হোক, তিনি দুটোই সঙ্গে রাখতে পারেন। যতটা জানেন ততটা মজবুত করে গড়ুন। কিন্তু ভাববেন না যে শুধু সেই মজবুতিই সব ধরে রেখেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Broad Timbers, Driven Nails",
          "bn": "চওড়া কাঠ, ঠুকে দেওয়া পেরেক"
        },
        "p": [
          {
            "en": "The planks cause less trouble than the word beside them. Al-Baghawi says they are the broad timbers of the ship. Ibn 'Ashur explains alwah as the plural of lawh, a levelled piece of wood. Qatada, in at-Tabari's report, calls them ma'arid as-safina, which we render as the ship's cross-timbers. For dusur, nails is the answer with the longest list of names behind it.",
            "bn": "তক্তা শব্দটি নিয়ে ঝামেলা কম, তার পাশের শব্দটি নিয়েই বেশি। বাগাভী বলেন, এ হলো নৌকার চওড়া কাঠগুলো। ইবন আশূর জানান, আলওয়াহ হলো লাওহ-এর বহুবচন, মানে সমান করা কাঠের টুকরা। তাবারীর বর্ণনায় কাতাদা একে বলেন মাআরীদুস সাফীনা, আমাদের অনুবাদে নৌকার আড়াআড়ি কাঠ। আর দুসুরের বেলায় সবচেয়ে বেশি নাম পাওয়া যায় পেরেক ব্যাখ্যাটির পেছনে।"
          },
          {
            "en": "At-Tabari reports nails from al-Qurazi, Qatada and Ibn Zayd, and from Ibn 'Abbas (RA) by one of the two routes he brings from him. Al-Qurtubi adds Ibn Jubayr. Ibn Kathir names these five together and says that Ibn Jarir, who is at-Tabari, chose this view. Al-Alusi calls it the view of the majority. As-Sa'di, who also says nails, adds that with them the planks were nailed and the frame made tight.",
            "bn": "তাবারী পেরেকের ব্যাখ্যাটি আনেন কুরাযী, কাতাদা ও ইবন যায়দ থেকে। ইবন আব্বাস (রাঃ) থেকে তিনি দুটি সূত্র আনেন, তার একটিতেও এ কথা আছে। কুরতুবী যোগ করেন ইবন জুবাইরের নাম। ইবন কাসীর এই পাঁচজনের নাম একসঙ্গে নেন। তিনি জানান, ইবন জারীর, অর্থাৎ তাবারী, এ মতটিই বেছে নিয়েছেন। আলূসী একে বলেন অধিকাংশের মত। সা'দীও বলেন পেরেক, আর তার কাজটাও জানিয়ে দেন: এ দিয়ে তক্তাগুলো গাঁথা হয়েছিল, কাঠামোটা আঁটসাঁট করা হয়েছিল।"
          },
          {
            "en": "At-Tabari begins from the word itself. Dusur is the plural of disar, and the singular may also be dasir, as people say both habik and hibak. A disar is the nail with which a ship is made fast, and people say dasartu as-safina after fastening it with nails or with something else. To us, those last words leave a little room, even in the account of the commentator who prefers nails.",
            "bn": "তাবারী শুরু করেন শব্দটা থেকেই। দুসুর হলো দিসার-এর বহুবচন। একবচনে দাসীরও বলা চলে, যেমন লোকে হাবীকও বলে, হিবাকও বলে। দিসার মানে সেই পেরেক, যা দিয়ে নৌকা শক্ত করে আঁটা হয়। আর পেরেক বা অন্য কিছু দিয়ে নৌকা আঁটলে বলা হয় দাসারতুস সাফীনা। ওই 'অন্য কিছু' কথাটুকু আমাদের চোখে একটু জায়গা খোলা রাখে, যদিও তিনি নিজে পেরেকের মতটিই পছন্দ করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Breast That Meets Waves",
          "bn": "ঢেউয়ের সামনে নৌকার বুক"
        },
        "p": [
          {
            "en": "Another group hears a different part of the ship. Al-Hasan, in at-Tabari's report, says that it thrusts the water with its breast, tadsuru al-ma'a bi-sadriha. At-Tabari gives the reason offered for this view: the breast of the ship was described so because it pushes the water away. Al-Qurtubi names Shahr ibn Hawshab and 'Ikrima beside al-Hasan, and has them say that dusur is the breast of the ship, with which the waves are struck.",
            "bn": "আরেক দল শব্দটিতে শোনেন নৌকার অন্য এক অংশের কথা। তাবারীর বর্ণনায় হাসান বলেন, নৌকা তার বুক দিয়ে পানি ঠেলে দেয়, তাদসুরুল মাআ বিসাদরিহা। এ মতের পক্ষে যে কারণ দেওয়া হয়, তাবারী তাও জানান: নৌকার বুককে এ নামে ডাকা হয়েছে, কারণ তা পানিকে ঠেলে সরিয়ে দেয়। কুরতুবী হাসানের পাশে শাহর ইবন হাওশাব ও ইকরিমার নাম নেন। তাঁদের কথায় দুসুর হলো নৌকার বুক, যা দিয়ে ঢেউয়ে আঘাত করা হয়।"
          },
          {
            "en": "Ibn 'Abbas (RA) is named on this side too. Through al-'Awfi he is reported to have said that dusur is the kalkal of the ship, which is again its breast. So two explanations go back to one Companion: nails through al-Walibi, and the breast through al-'Awfi. Al-Qurtubi and Ibn al-Jawzi set down both reports without weighing one against the other, and this article leaves them as they stand.",
            "bn": "এ পক্ষেও ইবন আব্বাস (রাঃ)-এর নাম আছে। আওফীর সূত্রে বর্ণিত, তিনি বলেছেন দুসুর হলো নৌকার কালকাল, মানে সেই বুকই। তাহলে একজন সাহাবী থেকেই দুটি ব্যাখ্যা পাওয়া গেল: ওয়ালিবীর সূত্রে পেরেক, আর আওফীর সূত্রে বুক। কুরতুবী ও ইবনুল জাওযী দুটি বর্ণনাই লিখে রাখেন, একটিকে অন্যটির সঙ্গে ওজন করেন না। এখানেও দুটি যেমন আছে তেমনই রইল।"
          },
          {
            "en": "Both explanations lean on one root. Dasr is pushing, says al-Qurtubi, and he quotes Ibn 'Abbas (RA) on ambergris: it is only a thing that the sea thrusts out. Al-Alusi and Tantawi bring the nail under the same sense, because it is hammered and so driven with force. Ibn al-Jawzi quotes az-Zajjaj: whatever is like nailing, or putting one thing into another with strength, is dasr. The ship's breast pushes the sea, and the nail is pushed into the plank.",
            "bn": "দুটি ব্যাখ্যাই দাঁড়িয়ে আছে একই ধাতুর উপর। কুরতুবী বলেন, দাসর মানে ঠেলা। আম্বর নিয়ে ইবন আব্বাস (রাঃ)-এর একটি কথাও তিনি আনেন: এ তো এমন জিনিস, যা সাগর ঠেলে বের করে দেয়। আলূসী ও তানতাবী পেরেককেও এই অর্থের ভেতরে আনেন, কারণ তা ঠোকা হয়, আর তাই জোরে ঢুকে যায়। ইবনুল জাওযী উদ্ধৃত করেন যাজ্জাজকে: পেরেক মারার মতো যা কিছু, কিংবা জোর খাটিয়ে এক জিনিস আরেক জিনিসে ঢোকানো, সবই দাসর। নৌকার বুক সাগরকে ঠেলে, আর পেরেককে ঠেলে দেওয়া হয় তক্তার ভেতরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ribs, Ends and Palm Cord",
          "bn": "পাঁজর, দুই মাথা, খেজুর আঁশের দড়ি"
        },
        "p": [
          {
            "en": "Mujahid is reported in two ways. At-Tabari has from him that dusur are the ship's 'awarid, which al-Alusi explains as timbers laid across its middle, and, by a second route, that they are its ribs. Ad-Dahhak divides the vessel between the two words. In al-Baghawi's wording from him, the planks are its two sides, and the dusur are its base and its two ends.",
            "bn": "মুজাহিদের কথা এসেছে দুইভাবে। তাবারী তাঁর থেকে আনেন, দুসুর হলো নৌকার আওয়ারিদ। আলূসী এর মানে করেন নৌকার মাঝ বরাবর আড়াআড়ি বসানো কাঠ। দ্বিতীয় সূত্রে আছে, দুসুর হলো নৌকার পাঁজর। দাহহাক গোটা বাহনটাকে দুই শব্দের মধ্যে ভাগ করে দেন। বাগাভীর ভাষায় তাঁর কথা: তক্তা হলো নৌকার দুই পাশ, আর দুসুর হলো তার তলা ও দুই মাথা।"
          },
          {
            "en": "Others think of rope. Al-Qurtubi quotes al-Layth: a disar is a cord of palm fibre with which the planks of a ship are tied. He also quotes the dictionary as-Sihah, where dusur are cords that bind the planks, and where it is added that they are said to be nails. Ma'arif al-Qur'an gives the nail first and then the cord of palm fibre.",
            "bn": "অন্যরা ভাবেন দড়ির কথা। কুরতুবী লাইসের কথা আনেন: দিসার হলো খেজুর আঁশের দড়ি, যা দিয়ে নৌকার তক্তা বাঁধা হয়। সিহাহ অভিধানের কথাও তিনি আনেন। সেখানে দুসুর হলো তক্তা বাঁধার দড়ি, আর সঙ্গে বলা আছে, কেউ কেউ একে পেরেকও বলেন। মাআরিফুল কুরআন আগে পেরেকের কথা বলে, তারপর খেজুর আঁশের দড়ির কথা।"
          },
          {
            "en": "So the word has been taken for what joins the planks, for what meets the sea, and for the frame and its ends. None of the commentaries read here attaches to this verse a hadith of the Prophet ﷺ that would settle it, and this article leaves each answer with those who gave it. All of them describe ordinary parts of a boat. None of them treats the word as a marvel, and none of them, at this verse, adds a length, a height or a kind of wood.",
            "bn": "শব্দটির মানে তাহলে কেউ ধরেছেন যা তক্তা জোড়ে, কেউ ধরেছেন যা সাগরের মুখোমুখি হয়, কেউ ধরেছেন কাঠামো আর তার দুই মাথা। যে তাফসীরগুলো এখানে দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে নবী ﷺ-এর এমন কোনো হাদীস আনে না যা বিষয়টা মিটিয়ে দেয়। তাই যাঁর ব্যাখ্যা তাঁর নামেই রইল। তবে সবাই বলছেন নৌকার সাধারণ অংশেরই কথা। শব্দটিকে কেউ আজব কিছু বানান না। এ আয়াতে এসে কেউ দৈর্ঘ্য, উচ্চতা বা কাঠের জাতও যোগ করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Why It Says Only Him",
          "bn": "কেন শুধু তাঁর কথা"
        },
        "p": [
          {
            "en": "The pronoun is singular: We carried him. Yet Nuh (AS) was not alone on board. Al-Muyassar says so in its gloss, We carried Nuh and those with him, and 23:28 speaks to him of you and those with you upon the ship. Tantawi and Ibn 'Ashur both explain why he alone is mentioned here, and they give the same reason: this carrying was the response to his prayer. That prayer is in 54:10, I am overpowered, so help.",
            "bn": "সর্বনামটি একবচন: আমি তাঁকে বহন করলাম। অথচ নৌকায় নূহ (আঃ) একা ছিলেন না। মুয়াসসার ব্যাখ্যাতেই তা বলে দেয়: আমি নূহ ও তাঁর সঙ্গীদের বহন করলাম। ২৩:২৮ আয়াতেও তাঁকে বলা হয়েছে, আপনি ও আপনার সঙ্গীরা যখন নৌকায় স্থির হয়ে বসবেন। এখানে শুধু তাঁর কথা কেন, তানতাবী ও ইবন আশূর দুজনেই তা বলেন, আর কারণও দেন একই: এই বহন ছিল তাঁর দোয়ার জবাব। সে দোয়া আছে ৫৪:১০ আয়াতে: আমি পরাস্ত, তুমি সাহায্য করো।"
          },
          {
            "en": "Ibn 'Ashur goes further. Nuh (AS) was the first intended by this rescue, and the rescue of his people came through their being with him. He finds support in 54:14, a recompense for him who had been denied, since he takes this to be Nuh (AS), whom his people rejected; the reflection on 54:14 sets out the other views. We find comfort here for anyone who keeps good company. The passengers are not named in the verse, and they were carried all the same.",
            "bn": "ইবন আশূর আরও এগিয়ে বলেন, এই উদ্ধারের প্রথম লক্ষ্য ছিলেন নূহ (আঃ)। তাঁর জাতির যাঁরা রক্ষা পেলেন, তা তাঁর সঙ্গে থাকার সুবাদেই। এর সমর্থন তিনি পান ৫৪:১৪ আয়াতে: যাঁকে অস্বীকার করা হয়েছিল তাঁর প্রতিদান। তাঁর মতে সেই ব্যক্তি নূহ (আঃ), যাঁকে তাঁর জাতি মানেনি। অন্য মতগুলো ৫৪:১৪-এর আলোচনায় আছে। যিনি ভালো মানুষের সঙ্গ ধরে থাকেন, তাঁর জন্য আমরা এখানে সান্ত্বনা খুঁজে পাই। আয়াতে সেই যাত্রীদের উল্লেখ নেই, তবু তাঁদেরও বহন করা হয়েছিল।"
          },
          {
            "en": "He also pauses over 'ala, on. A passenger sits in the hollow of a ship, and elsewhere the Qur'an says in: load in it, in 11:40, and in the running ship, in 69:11. So on, here as in 23:28, is figurative, he says, and means being firmly settled. As for the verb, it does not say that Nuh (AS) boarded or that he sailed. It says We carried, a wording that the reflections on 17:3 and 36:41 dwell on.",
            "bn": "আলা, মানে উপর, এ শব্দটিতেও ইবন আশূর একটু থামেন। যাত্রী তো বসে নৌকার খোলের ভেতরে। অন্য জায়গায় কুরআন ভেতরেই বলে: ১১:৪০ আয়াতে এর ভেতরে তুলে নাও, আর ৬৯:১১ আয়াতে ভেসে চলা নৌকার ভেতরে। তাই এখানে, আর ২৩:২৮ আয়াতেও, উপর কথাটা রূপক, তিনি বলেন, এর মানে স্থির হয়ে জমে বসা। আর ক্রিয়াটি বলে না যে নূহ (আঃ) চড়লেন, বা ভেসে গেলেন। বলে, আমি বহন করলাম। এ কথাটি নিয়ে বিশদ আলোচনা আছে ১৭:৩ ও ৩৬:৪১-এ।"
          }
        ]
      },
      {
        "h": {
          "en": "Fastening What You Were Given",
          "bn": "হাতে যা আছে, তা-ই আঁটা"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse belongs to the account of the people of Nuh (AS), a past people who denied their prophet and were drowned, and it licenses nothing against any living person or community. Nobody caught in a flood today may be told that they were left uncarried because of what they are. Nor does the verse send anyone on a search. The commentators here explain what the parts were, and this article makes no claim about any remains.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নূহ (আঃ)-এর জাতির কাহিনির অংশ। তারা অতীতের এক জাতি, নিজেদের নবীকে অস্বীকার করেছিল, তারপর ডুবে গিয়েছিল। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজ বন্যায় আটকে পড়া কাউকে বলা যাবে না যে সে এমন বলেই তাকে বহন করা হয়নি। আয়াতটি কাউকে খোঁজে বেরোতেও বলে না। তাফসীরকারেরা এখানে বলেছেন অংশগুলো কী ছিল। কোনো ধ্বংসাবশেষ নিয়ে এ লেখার কোনো দাবি নেই।"
          },
          {
            "en": "What we take from the verse is a way of looking at plain means. Nuh (AS) had been told to build, and he built, while the chiefs of his people laughed as they passed, as 11:38 tells. When the water came the planks were there, and still the verse says We carried him. The work was his and the carrying was Allah's. Neither cancels the other.",
            "bn": "আয়াতটি থেকে আমরা শিখি সাদামাটা উপায়ের দিকে কীভাবে তাকাতে হয়। নূহ (আঃ)-কে গড়তে বলা হয়েছিল, তিনি গড়েছেন। তাঁর জাতির নেতারা পাশ দিয়ে যেতে যেতে হেসেছে, ১১:৩৮ আয়াতে যেমন আছে। পানি যখন এল, তক্তাগুলো তৈরি ছিল। তবু আয়াত বলে, আমি তাঁকে বহন করলাম। কাজটা ছিল তাঁর, বহন করাটা আল্লাহর। একটি অন্যটিকে বাতিল করে না।"
          },
          {
            "en": "Most of us are handed planks: a small income, a few free hours, a skill still being learned, a few people who stand with us. This week, choose one of these and fasten it properly. Finish the task you left loose, or mend what has begun to come apart at home or in your prayer. Then ask Allah to carry you on it. And when you reach the far side of a hard day, say what Nuh (AS) was told to say in 23:28: al-hamdu li-llah.",
            "bn": "আমাদের বেশির ভাগের হাতে আসে কিছু তক্তাই: অল্প আয়, কয়েক ঘণ্টা অবসর, আধশেখা কোনো কাজ, পাশে থাকা কয়েকজন মানুষ। এ সপ্তাহে এর একটা বেছে নিয়ে ঠিকমতো আঁটুন। যে কাজটা ঢিলে করে ফেলে রেখেছেন সেটা শেষ করুন, কিংবা ঘরে বা নামাযে যা খুলে আসতে শুরু করেছে তা সারিয়ে নিন। তারপর আল্লাহর কাছে চান, তিনি যেন এর উপর আপনাকে বহন করেন। আর কঠিন একটা দিন পার হয়ে গেলে বলুন সেই কথা, ২৩:২৮ আয়াতে নূহ (আঃ)-কে যা বলতে বলা হয়েছিল: আলহামদুলিল্লাহ।"
          }
        ]
      }
    ]
  },
  "54:14": {
    "sections": [
      {
        "h": {
          "en": "Six Words Afloat",
          "bn": "ভেসে চলা ছয় শব্দ"
        },
        "p": [
          {
            "en": "Tajri bi-a'yunina jaza'an li-man kana kufira: it runs under Our eyes, a recompense for him who had been denied. Six Arabic words carry on from 54:13, wa-hamalnahu 'ala dhati alwahin wa-dusur, and We carried him on a thing of planks and dusur. What the planks and the dusur were belongs to 54:13 itself. The verb tajri, it runs or sails, has the vessel as its subject, and at-Tabari spells that out: the ship in which We carried Nuh.",
            "bn": "তাজরী বিআ'য়ুনিনা জাযাআন লিমান কানা কুফিরা: তা চলছিল আমার চোখের সামনে, সেই ব্যক্তির প্রতিদান হিসেবে যাঁকে অস্বীকার করা হয়েছিল। আরবিতে মাত্র ছয়টি শব্দ, যা ৫৪:১৩-এর কথাটাকে এগিয়ে নেয়: আর আমি তাঁকে বহন করলাম তক্তা আর দুসুরের তৈরি এক বাহনে। তক্তা আর দুসুর আসলে কী, সে আলোচনা ৫৪:১৩-এর নিজস্ব। তাজরী মানে চলে বা ভেসে যায়, আর এর কর্তা নৌযানটি। তাবারী কথাটা খুলে বলেন: সেই নৌকা, যাতে আমি নূহকে বহন করেছিলাম।"
          },
          {
            "en": "As-Sa'di widens who is aboard: it runs carrying Nuh, those who believed with him, and the kinds of creatures He had him carry. The water it sails on was described in 54:11 and 54:12, the gates of the sky opened and the earth made into springs, and the article on 54:12 discusses how those two waters met; this article does not retell it. After this verse, 54:15 says it was left as a sign and 54:16 asks how Allah's punishment and warnings were. Both are only pointed to here.",
            "bn": "সা'দী নৌকার আরোহীদের তালিকা আরেকটু বড় করেন। তাঁর ভাষায় নৌকাটি বয়ে নিয়ে চলছিল নূহকে, তাঁর সঙ্গে যাঁরা ঈমান এনেছিলেন তাঁদেরকে, আর নানা জাতের সেই প্রাণীদের, যেগুলো আল্লাহ তাঁকে তুলে নিতে বলেছিলেন। যে পানির উপর দিয়ে নৌকাটি চলছিল, তার কথা আছে ৫৪:১১ ও ৫৪:১২ আয়াতে। আকাশের দরজা খুলে গিয়েছিল, জমিন হয়ে গিয়েছিল ঝর্ণা। দুই পানির সেই মিলন নিয়ে ৫৪:১২-এর প্রবন্ধে আলোচনা আছে, এখানে আর তা বলা হবে না। এর পরে ৫৪:১৫ বলে, একে নিদর্শন হিসেবে রেখে দেওয়া হয়েছে, আর ৫৪:১৬ প্রশ্ন করে, কেমন ছিল আল্লাহর শাস্তি ও সতর্কবাণী। এ দুটির দিকে এখানে শুধু ইঙ্গিত করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "In Sight, by Command",
          "bn": "নজরের ভেতর, হুকুমমতো"
        },
        "p": [
          {
            "en": "Bi-a'yunina is literally with or by Our eyes, and the commentators explain it in plain words. At-Tabari says Allah, exalted be His praise, is telling us that the ship runs bi-mar'an minna wa-manzar, within Our sight and Our view. Al-Baghawi opens with the same gloss, bi-mar'an minna, and so does al-Qurtubi before he lists other views. Al-Muyassar, which treats 54:13 and 54:14 together, says the ship ran within Our sight and keeping while the deniers were drowned.",
            "bn": "বিআ'য়ুনিনা শব্দের আক্ষরিক মানে আমার চোখ দিয়ে বা আমার চোখের সঙ্গে। তাফসীরকারেরা এর ব্যাখ্যা দেন সহজ কথায়। তাবারী বলেন, আল্লাহ জানাচ্ছেন যে নৌকাটি চলছিল বিমার'আন মিন্না ওয়া মানযার, অর্থাৎ আমার দৃষ্টির ভেতরে, আমার চোখের সামনে। বাগাভীও শুরু করেন একই ব্যাখ্যা দিয়ে, বিমার'আন মিন্না। কুরতুবীও প্রথমে এ কথাই বলেন, তারপর অন্য মতগুলো তুলে ধরেন। মুয়াসসার ৫৪:১৩ ও ৫৪:১৪ একসঙ্গে ব্যাখ্যা করে। সেখানে বলা হয়েছে, নৌকাটি চলছিল আমার দৃষ্টি আর হেফাজতের ভেতরে, আর মিথ্যাবাদীদের ডুবিয়ে দেওয়া হয়েছিল।"
          },
          {
            "en": "A second gloss is command. At-Tabari reports it from Sufyan through a chain, Ibn Humayd from Mihran from Sufyan, who said of tajri bi-a'yunina: bi-amrina, by Our command. Al-Baghawi names Sufyan for the same, and al-Qurtubi lists by Our command without naming anyone. Ibn Kathir gathers command, sight and care into a single line: by Our command, within Our sight, and under Our keeping and protection, hifzina wa-kila'atina. The English abridgement of Ibn Kathir keeps the same three.",
            "bn": "দ্বিতীয় ব্যাখ্যা হলো হুকুম। তাবারী এটি সুফিয়ান থেকে সনদসহ বর্ণনা করেন: ইবন হুমায়দ, মিহরান থেকে, তিনি সুফিয়ান থেকে। সুফিয়ান তাজরী বিআ'য়ুনিনা সম্পর্কে বলেছেন: বিআমরিনা, আমার হুকুমে। বাগাভীও এ মতের জন্য সুফিয়ানের নাম নেন। কুরতুবী 'আমার হুকুমে' ব্যাখ্যাটি আনেন কারও নাম না করে। ইবন কাসীর হুকুম, দৃষ্টি আর যত্ন তিনটিকে এক বাক্যে বাঁধেন: আমার হুকুমে, আমার চোখের সামনে, আমার হেফাজত ও তত্ত্বাবধানে, হিফযিনা ওয়া কিলাআতিনা। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণেও এই তিনটিই আছে।"
          },
          {
            "en": "Read side by side, these glosses each draw out something the phrase holds: the ark was not drifting unseen, it moved as it had been commanded, and it was guarded on the way. The same phrase is spoken to Nuh (AS) while he builds the ark, in 11:37, and the article on that verse sets out the commentators' glosses there. Al-Qurtubi himself notes, at the gloss of keeping, that the matter was already treated in Surat Hud.",
            "bn": "ব্যাখ্যাগুলো পাশাপাশি রাখলে দেখা যায়, প্রতিটি বাক্যাংশের ভেতরের একেকটি দিক সামনে আনে। নৌকাটি অদেখা অবস্থায় ভেসে বেড়াচ্ছিল না। হুকুম অনুযায়ী চলছিল, আর পথে পথে তাকে আগলে রাখা হচ্ছিল। নূহ (আঃ) যখন নৌকা বানাচ্ছিলেন, তখনও ১১:৩৭ আয়াতে তাঁকে এই একই বাক্যাংশে সম্বোধন করা হয়েছে। সেখানে তাফসীরকারদের ব্যাখ্যাগুলো ওই আয়াতের প্রবন্ধে সাজানো আছে। কুরতুবী নিজেও হেফাজতের ব্যাখ্যাটি দিতে গিয়ে বলেন, বিষয়টি সূরা হূদে আগেই আলোচিত হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Phrase Said at Parting",
          "bn": "বিদায়বেলার এক বাক্য"
        },
        "p": [
          {
            "en": "The third gloss is keeping. Al-Baghawi reports Muqatil ibn Hayyan: bi-hifzina, by Our keeping, and adds that from this comes what people say to someone setting out: 'aynu llahi 'alayk, the eye of Allah be upon you. Al-Qurtubi gives the same gloss, by keeping and protection from Us, and explains the farewell phrase as meaning His keeping and protection. So the commentators heard in the verse an expression people already used when they let someone go on a journey.",
            "bn": "তৃতীয় ব্যাখ্যা হলো হেফাজত। বাগাভী মুকাতিল ইবন হাইয়ান থেকে বর্ণনা করেন: বিহিফযিনা, আমার হেফাজতে। সঙ্গে যোগ করেন, এখান থেকেই এসেছে বিদায় নেওয়া মানুষকে বলা সেই কথা: 'আয়নুল্লাহি 'আলাইক, তোমার উপর আল্লাহর চোখ থাকুক। কুরতুবীও একই ব্যাখ্যা দেন, আমার পক্ষ থেকে হেফাজত ও তত্ত্বাবধান। বিদায়ের ওই কথার মানেও তিনি বলেন আল্লাহর হেফাজত ও তত্ত্বাবধান। অর্থাৎ মানুষ কাউকে সফরে বিদায় দেওয়ার সময় যে কথা আগে থেকেই বলত, তাফসীরকারেরা আয়াতের মধ্যে সেই কথাটিই শুনতে পেয়েছেন।"
          },
          {
            "en": "As-Sa'di dwells longest on the care. The ark ran with Nuh and those with him under ri'aya, watchful care, from Allah, with His keeping of it from drowning, His regard and His protection, and he closes the clause: He is the best of keepers and guardians. His gloss joins seeing to keeping, so that the eyes of the phrase describe a vessel held above the drowning that, in his next sentence, overtook everyone else.",
            "bn": "যত্নের দিকটায় সবচেয়ে বেশি সময় দেন সা'দী। তাঁর ভাষায়, নূহ ও তাঁর সঙ্গীদের নিয়ে নৌকাটি চলছিল আল্লাহর রি'আয়ার ভেতরে, মানে সজাগ দেখভালের ভেতরে। আল্লাহ তাকে ডুবে যাওয়া থেকে রক্ষা করছিলেন, তার দিকে নজর রাখছিলেন, তাকে আগলে রাখছিলেন। বাক্যটা তিনি শেষ করেন এভাবে: আর তিনিই উত্তম রক্ষাকারী, উত্তম কর্মবিধায়ক। তাঁর ব্যাখ্যায় দেখা আর রক্ষা করা এক হয়ে যায়। বাক্যাংশের চোখগুলো তখন এমন এক নৌকার ছবি আঁকে, যাকে সেই ডুবে যাওয়ার উপরে ভাসিয়ে রাখা হয়েছিল, যা তাঁর পরের বাক্যের ভাষায় আর সবাইকে গ্রাস করেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Springs, Angels, Revelation",
          "bn": "ঝর্ণা, ফেরেশতা আর ওহি"
        },
        "p": [
          {
            "en": "Al-Qurtubi goes further, listing views he introduces only with it was said. One is bi-wahyina, by Our revelation. Another reads a'yun not as eyes but as springs: the ark ran by the springs gushing from the earth. The noun is 'ayn, and its other plural, 'uyun, named the earth's springs in 54:12. A third takes the eyes as those of Our allies among the angels charged with guarding the ark, and he reasons that everything Allah created may be attributed to Him.",
            "bn": "কুরতুবী আরও এগিয়ে যান। কিছু মত তিনি আনেন শুধু 'বলা হয়েছে' বলে। একটি হলো বিওয়াহয়িনা, আমার ওহি অনুযায়ী। আরেকটি মতে আ'য়ুন এখানে চোখ নয়, ঝর্ণা: নৌকাটি চলছিল জমিন থেকে উথলে ওঠা ঝর্ণাগুলোর পানিতে। শব্দটির একবচন 'আয়ন, আর এর অন্য বহুবচন 'উয়ূন দিয়েই ৫৪:১২ আয়াতে জমিনের ঝর্ণার কথা বলা হয়েছে। তৃতীয় মতে চোখগুলো আমার সেই বন্ধু ফেরেশতাদের, যাঁদের নৌকা পাহারার দায়িত্ব দেওয়া হয়েছিল। কুরতুবী এর পক্ষে যুক্তি দেন: আল্লাহর সৃষ্ট সবকিছুকেই তাঁর দিকে সম্বন্ধিত করা যায়।"
          },
          {
            "en": "A last view in his list reads the phrase as it runs with Our allies, bi-awliya'ina. Al-Qurtubi supports it with a report he calls a khabar, on the topic of visiting the sick, and he gives it no chain, no collector and no grading. It could not be confirmed in a canonical collection for this article, so it is only mentioned here: it is not quoted, and nothing is built on it.",
            "bn": "তাঁর তালিকার শেষ মতটি বাক্যাংশটিকে পড়ে এভাবে: নৌকা চলছিল আমার বন্ধুদের নিয়ে, বিআওলিয়াইনা। কুরতুবী এর সমর্থনে একটি বর্ণনা আনেন, যাকে তিনি খবর বলেন। বিষয় অসুস্থকে দেখতে যাওয়া। কিন্তু তিনি এর কোনো সনদ দেন না, কোন সংকলক এনেছেন তা বলেন না, মানও উল্লেখ করেন না। এ প্রবন্ধের জন্য কোনো প্রামাণ্য হাদীস সংকলনে বর্ণনাটি নিশ্চিত করা যায়নি। তাই এখানে শুধু এর উল্লেখটুকু থাকল। এর ভাষা উদ্ধৃত করা হয়নি, আর এর উপর কোনো কথাও দাঁড় করানো হয়নি।"
          },
          {
            "en": "Al-Muyassar adds a statement of creed: in this verse is the affirmation of the attribute of the two eyes for Allah, glorified and exalted is He, as befits Him. That is its authors' sentence. It stands beside the glosses gathered above, which explain the phrase by sight, command, keeping, revelation, springs or angels. Each is reported here as its author wrote it, and this article settles nothing between them. The article on 11:37 records al-Qurtubi's fuller remarks on the plural eyes.",
            "bn": "মুয়াসসার এখানে আকীদার একটি কথা যোগ করে: এ আয়াতে আল্লাহ সুবহানাহু ওয়া তা'আলার জন্য দুই চোখের সিফাত সাব্যস্ত হয়, যেভাবে তাঁর শানের উপযুক্ত। কথাটি মুয়াসসারের রচয়িতাদের। এর পাশেই রয়েছে উপরের ব্যাখ্যাগুলো, যেগুলো বাক্যাংশটিকে বুঝিয়েছে দৃষ্টি, হুকুম, হেফাজত, ওহি, ঝর্ণা বা ফেরেশতা দিয়ে। প্রতিটি মত এখানে তার প্রবক্তার ভাষাতেই রাখা হলো, এ প্রবন্ধ এগুলোর মধ্যে কোনো মীমাংসা করে না। বহুবচন 'চোখ' নিয়ে কুরতুবীর বিস্তারিত কথা আছে ১১:৩৭-এর প্রবন্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "Kufira, a Verb in the Passive",
          "bn": "কুফিরা: কর্মবাচ্যের ক্রিয়া"
        },
        "p": [
          {
            "en": "The second half turns on a passive verb. Jaza'an li-man kana kufira: a recompense for the one who had been kufira, disbelieved in, rejected, denied. The verse does not name him, and the commentators differ over who he is. The first answer is Nuh (AS). Al-Qurtubi: We made that a reward and recompense for Nuh for his patience under his people's harm, since he is al-makfur bihi, the one disbelieved in. The lam of li-man, he adds, gives the purpose.",
            "bn": "আয়াতের দ্বিতীয় অর্ধেক ঘোরে একটি কর্মবাচ্যের ক্রিয়াকে ঘিরে। জাযাআন লিমান কানা কুফিরা: প্রতিদান তাঁর জন্য, যাঁকে কুফর করা হয়েছিল, মানে অবিশ্বাস, প্রত্যাখ্যান আর অস্বীকার করা হয়েছিল। আয়াত তাঁর নাম বলে না, আর তিনি কে, তা নিয়ে তাফসীরকারদের মধ্যে মতভেদ আছে। প্রথম জবাব: নূহ (আঃ)। কুরতুবী বলেন, কওমের দেওয়া কষ্টে নূহ যে সবর করেছিলেন, তার পুরস্কার ও প্রতিদান হিসেবেই আমি এটা করেছি। কারণ তিনিই আল-মাকফূর বিহী, যাঁকে অবিশ্বাস করা হয়েছিল। কুরতুবী আরও বলেন, লিমান-এর লাম এখানে উদ্দেশ্য বোঝায়।"
          },
          {
            "en": "Al-Baghawi reports the same from Muqatil ibn Hayyan: what We did to him and to them, saving Nuh and drowning his people, was a reward for the one who had been disbelieved in and whose command was denied, and that is Nuh (AS). As-Sa'di gives it as his first reading. We did for Nuh what We did, rescuing him from the drowning that took all, as recompense for him, since his people called him a liar and disbelieved in him, and he was patient in calling them and kept to Allah's command.",
            "bn": "বাগাভী মুকাতিল ইবন হাইয়ান থেকে একই কথা বর্ণনা করেন। তাঁর সঙ্গে আর তাদের সঙ্গে যা করা হয়েছে, অর্থাৎ নূহকে বাঁচানো আর তাঁর কওমকে ডুবিয়ে দেওয়া, তা ছিল সেই ব্যক্তির পুরস্কার, যাঁকে অবিশ্বাস করা হয়েছিল এবং যাঁর কথা অস্বীকার করা হয়েছিল। তিনি নূহ (আঃ)। সা'দীর প্রথম ব্যাখ্যাও এটাই। সবকিছু গ্রাস করা প্লাবন থেকে নূহকে আমি রক্ষা করেছি তাঁর প্রতিদান হিসেবে। কারণ তাঁর কওম তাঁকে মিথ্যাবাদী বলেছিল, তাঁকে অবিশ্বাস করেছিল, আর তিনি সবর করে তাদের দাওয়াত দিয়ে গিয়েছিলেন, আল্লাহর হুকুমে অটল ছিলেন।"
          },
          {
            "en": "No one turned him back from it, as-Sa'di says, and he cites 11:48, where Nuh is told to go down with peace from Us and blessings upon him and upon nations from those with him. Ibn Kathir joins both sides of the event in a single line: a recompense for them for their disbelief in Allah, and intisar, help and vindication, for Nuh (AS). On this first reading the verse ends on the man his people dismissed as mad in 54:9, who called himself overpowered in 54:10.",
            "bn": "সা'দী বলেন, কেউ তাঁকে সে পথ থেকে ফেরাতে পারেনি। এরপর তিনি ১১:৪৮ উদ্ধৃত করেন, যেখানে নূহকে বলা হয়েছে: আমার পক্ষ থেকে শান্তি আর বরকত নিয়ে নেমে যাও, তোমার উপর আর তোমার সঙ্গীদের থেকে আসা জাতিগুলোর উপর। ইবন কাসীর ঘটনার দুই দিককে এক বাক্যে বাঁধেন: আল্লাহর প্রতি কুফরের কারণে তাদের প্রতিফল, আর নূহ (আঃ)-এর পক্ষে ইনতিসার, মানে সাহায্য ও তাঁর পক্ষে প্রতিশোধ। এই প্রথম পাঠে আয়াতটি শেষ হয় সেই মানুষটির উপর, যাঁকে তাঁর কওম ৫৪:৯ আয়াতে পাগল বলে উড়িয়ে দিয়েছিল, আর যিনি ৫৪:১০ আয়াতে নিজেকে পরাস্ত বলেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The One Whose Divinity They Denied",
          "bn": "যাঁর উলূহিয়াত তারা অস্বীকার করেছিল"
        },
        "p": [
          {
            "en": "At-Tabari opens this clause by saying that the people of interpretation differed. Some said: We did that as a reward for the one who had been disbelieved in, meaning disbelief in Allah. He brings this from Mujahid through Ibn Abi Najih by two chains, in two wordings: kafara bi-llah, disbelief in Allah, and li-man kana kufira fihi, for the one disbelieved in it. Al-Qurtubi lists the same as a separate view: man refers to Allah, and the recompense means punishment for their disbelief in Him.",
            "bn": "এই অংশের শুরুতেই তাবারী বলেন, ব্যাখ্যাকারদের মধ্যে মতভেদ হয়েছে। কেউ কেউ বলেছেন: যাঁকে অবিশ্বাস করা হয়েছিল, তাঁর পুরস্কার হিসেবে আমি এটা করেছি, অর্থাৎ আল্লাহর প্রতি কুফর। এ মত তিনি মুজাহিদ থেকে আনেন ইবন আবী নাজীহের মাধ্যমে, দুটি সনদে, দুই রকম শব্দে। একটিতে আছে কাফারা বিল্লাহ, আল্লাহর প্রতি কুফর। অন্যটিতে লিমান কানা কুফিরা ফীহি, যাঁর ব্যাপারে কুফর করা হয়েছিল তাঁর জন্য। কুরতুবীও এটিকে আলাদা মত হিসেবে উল্লেখ করেন: মান বলতে এখানে আল্লাহকে বোঝানো হয়েছে, আর প্রতিদানের মানে শাস্তি, তাঁর প্রতি তাদের কুফরের সাজা।"
          },
          {
            "en": "This is the view at-Tabari himself prefers, and he gives his reason. Kufr means juhud, denial, and what the people of Nuh denied was Allah's divinity and oneness, as when they said among themselves, do not leave your gods, in 71:23. So the meaning runs: We opened the gates of the sky and made the earth into springs, drowned the people of Nuh and saved Nuh, as a punishment from Allah and a reward for Him who was denied. On this reading, he says, they were punished for Allah and for their disbelief in Him.",
            "bn": "তাবারী নিজে এই মতটিকেই প্রাধান্য দেন, আর কারণও বলেন। কুফর মানে জুহূদ, অস্বীকার। নূহের কওম যা অস্বীকার করেছিল, তা আল্লাহর উলূহিয়াত আর একত্ব। ৭১:২৩ আয়াতে তারা একে অন্যকে বলেছিল: তোমাদের উপাস্যদের ছেড়ো না। তাহলে অর্থ দাঁড়ায় এমন: আমি আকাশের দরজা খুলে দিলাম, জমিনকে ঝর্ণা বানিয়ে দিলাম, নূহের কওমকে ডুবিয়ে দিলাম আর নূহকে বাঁচালাম। এটা ছিল আল্লাহর পক্ষ থেকে শাস্তি, আর যাঁকে অস্বীকার করা হয়েছিল তাঁর প্রতিদান। তাবারী বলেন, এই ব্যাখ্যায় তাদের সাজা হয়েছে আল্লাহর জন্য, তাঁর প্রতি তাদের কুফরের কারণে।"
          },
          {
            "en": "At-Tabari does not shut out the first reading. If someone took the verse to mean Nuh and those who believed with him, he writes, that would be a valid approach: We did that as recompense for Nuh and those with him in the ark, as if to say, We drowned them for Nuh, and for what they did to Nuh in disbelieving him. So the scholar who prefers one reading records the other as sound, and this article leaves the two where he leaves them.",
            "bn": "প্রথম ব্যাখ্যার পথ তাবারী বন্ধ করে দেন না। তিনি লেখেন, কেউ যদি ধরে নেয় যে এখানে নূহ ও তাঁর সঙ্গী মুমিনদের বোঝানো হয়েছে, সেটাও একটা গ্রহণযোগ্য মত। তখন অর্থ হবে: নূহ আর নৌকায় তাঁর সঙ্গে যাঁরা ছিলেন, তাঁদের প্রতিদান হিসেবে আমি এটা করেছি। যেন বলা হচ্ছে, নূহের জন্য আমি তাদের ডুবিয়েছি, আর নূহকে অবিশ্বাস করে তারা তাঁর সঙ্গে যা করেছিল, তার জন্য। যিনি একটি মত বেছে নেন, তিনিই অন্যটিকে বৈধ বলে লিখে রাখেন। এ প্রবন্ধও দুটিকে সেখানেই রেখে দেয়, যেখানে তিনি রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Favours Denied, and Kafara",
          "bn": "অস্বীকৃত নিয়ামত, আর কাফারা পাঠ"
        },
        "p": [
          {
            "en": "A third view changes what man refers to. At-Tabari files it under those who turn man, who, into ma, what: a recompense for what had been denied of Allah's gifts and favours among the drowned people of Nuh. For it he brings Ibn Zayd, through Ibn Wahb: whoever denied the favours of Allah, His gifts and bounties, His messengers and His books, that is a recompense for him. Al-Baghawi gives the man-as-ma reading without naming Ibn Zayd, and adds another: a recompense for what was done to Nuh and his companions.",
            "bn": "তৃতীয় মতে বদলে যায় মান শব্দটি কাকে বোঝায়। তাবারী এটি রাখেন তাঁদের মতের মধ্যে, যাঁরা মান (যে) শব্দকে মা (যা) অর্থে নেন। তখন অর্থ হয়: ডুবে যাওয়া নূহের কওমের কাছে আল্লাহর যে দান ও নিয়ামত ছিল, যা তারা অস্বীকার করেছিল, তার প্রতিফল। এর পক্ষে তিনি ইবন ওয়াহবের মাধ্যমে ইবন যায়দের কথা আনেন: যে আল্লাহর নিয়ামত, তাঁর দান ও অনুগ্রহ, তাঁর রাসূল ও কিতাবসমূহ অস্বীকার করেছে, এটা তারই প্রতিফল। বাগাভী মান-কে মা অর্থে নেওয়ার মতটি আনেন ইবন যায়দের নাম না করে। সঙ্গে আরেকটি সম্ভাবনা যোগ করেন: নূহ ও তাঁর সঙ্গীদের সঙ্গে যা করা হয়েছিল, তার প্রতিফল।"
          },
          {
            "en": "The last position is a different reading of the word itself. Al-Qurtubi reports that Yazid ibn Ruman, Qatada, Mujahid and Humayd read kafara, with kaf and fa' voweled with a, in the active: the drowning was a recompense and punishment for whoever disbelieved in Allah. Al-Baghawi names Mujahid for this reading and glosses it as a recompense for whoever disbelieved in Allah and denied His messenger. As-Sa'di's second reading, that the people of Nuh were destroyed and disgraced as recompense for their disbelief and obstinacy, he says fits the reading kafara.",
            "bn": "শেষ মতটি শব্দটিরই ভিন্ন এক পাঠ। কুরতুবী জানান, ইয়াযীদ ইবন রূমান, কাতাদা, মুজাহিদ ও হুমায়দ পড়েছেন কাফারা, কাফ ও ফা-তে যবর দিয়ে, কর্তৃবাচ্যে। তখন অর্থ: ডুবে যাওয়াটা ছিল প্রতিফল ও শাস্তি তাদের জন্য, যারা আল্লাহর প্রতি কুফর করেছে। বাগাভী এ পাঠের জন্য মুজাহিদের নাম নেন। তাঁর ব্যাখ্যায় এটা তার প্রতিফল, যে আল্লাহর প্রতি কুফর করেছে আর তাঁর রাসূলকে মিথ্যা বলেছে। সা'দীর দ্বিতীয় ব্যাখ্যা হলো, নূহের কওমকে ধ্বংস ও লাঞ্ছিত করা হয়েছে তাদের কুফর আর হঠকারিতার প্রতিফল হিসেবে। তিনি বলেন, এ ব্যাখ্যা কাফারা পাঠের সঙ্গেই মেলে।"
          },
          {
            "en": "So one short phrase holds several answers to a single question: is the recompense a reward for Nuh, a punishment for Allah's sake, a return for denied favours, or the penalty of those who disbelieved? The sources name their sides, and this article names them too and settles none. None of the tafsir texts fetched for this verse attaches a sound hadith to it, and the article therefore cites none.",
            "bn": "তাহলে ছোট্ট একটি বাক্যাংশে একটিমাত্র প্রশ্নের কয়েকটি জবাব জমা হয়েছে। প্রতিদানটি কি নূহের পুরস্কার, নাকি আল্লাহর জন্য দেওয়া শাস্তি? অস্বীকৃত নিয়ামতের প্রতিফল, নাকি কুফরকারীদের সাজা? উৎসগুলো প্রত্যেক পক্ষের নাম বলে দিয়েছে। এ প্রবন্ধও সেই নামগুলো উল্লেখ করল, কোনোটির পক্ষে রায় দিল না। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই আয়াতটির সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। তাই এ প্রবন্ধেও কোনো হাদীস উদ্ধৃত হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Rejected, Yet Kept in View",
          "bn": "প্রত্যাখ্যাত, তবু নজরে রাখা"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the Qur'an reports of the people of Nuh (AS), a past people who denied their prophet and were drowned, and it licenses nothing against any living person or community. It gives no one the right to call any group today the people of Nuh, or to read a flood that strikes others as their recompense. The recompense here is Allah's, named by Him, for a people whose account He has closed.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নূহ (আঃ)-এর কওম সম্পর্কে কুরআনের বর্ণনা দেয়। তারা অতীতের এক জাতি, যারা নিজেদের নবীকে অস্বীকার করেছিল এবং ডুবে গিয়েছিল। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজকের কোনো দলকে নূহের কওম বলার অধিকার এ আয়াত কাউকে দেয় না। অন্যদের উপর নেমে আসা বন্যাকে তাদের প্রতিফল বলে পড়ার অধিকারও দেয় না। এখানে প্রতিফল আল্লাহর, তিনি নিজেই তার নাম দিয়েছেন, এমন এক জাতির ব্যাপারে, যাদের হিসাব তিনি বন্ধ করে দিয়েছেন।"
          },
          {
            "en": "What the verse leaves the reader is narrower and nearer. Nuh (AS) had been called mad and rebuffed in 54:9, and had told his Lord in 54:10 that he was overpowered. Every gloss of bi-a'yunina, whether sight, command or keeping, says that the one his people dismissed was not unseen. Whoever is rejected for keeping to what Allah commands can take the verse as a reason to keep going: the ark ran, and it was watched the whole way.",
            "bn": "পাঠকের জন্য আয়াতটি যা রেখে যায়, তা আরও কাছের, আরও নির্দিষ্ট। ৫৪:৯ আয়াতে নূহ (আঃ)-কে পাগল বলা হয়েছিল, ধমক দিয়ে তাড়ানো হয়েছিল। ৫৪:১০ আয়াতে তিনি রবকে বলেছিলেন, আমি পরাস্ত। বিআ'য়ুনিনার প্রতিটি ব্যাখ্যা, দৃষ্টি হোক, হুকুম হোক বা হেফাজত, একই কথা বলে: যাঁকে তাঁর কওম উড়িয়ে দিয়েছিল, তিনি অদেখা ছিলেন না। আল্লাহর হুকুমে অটল থাকার কারণে যাকে প্রত্যাখ্যান সইতে হয়, সে এ আয়াত থেকে এগিয়ে চলার সাহস নিতে পারে। নৌকাটি চলেছিল, আর পুরো পথ জুড়ে তার উপর নজর ছিল।"
          },
          {
            "en": "The commentators also heard in the verse the words people say at a parting, the eye of Allah be upon you. Said with attention, that phrase is more than a habit of speech. It entrusts whoever leaves to the same keeping that carried the ark over the water. When you send someone off, or set out yourself on a road you did not choose, the verse gives that farewell its weight.",
            "bn": "তাফসীরকারেরা আয়াতে বিদায়বেলার সেই কথাটিও শুনতে পেয়েছেন: তোমার উপর আল্লাহর চোখ থাকুক। মন দিয়ে বললে কথাটা আর নিছক মুখের অভ্যাস থাকে না। যে চলে যাচ্ছে, তাকে সঁপে দেওয়া হয় সেই হেফাজতের হাতে, যা পানির উপর দিয়ে নৌকাটিকে বয়ে নিয়েছিল। কাউকে বিদায় দেওয়ার সময়, কিংবা নিজে এমন পথে রওনা হওয়ার সময়, যা আপনি বেছে নেননি, এ আয়াত ওই বিদায়ী কথাটিকে তার পূর্ণ ওজন ফিরিয়ে দেয়।"
          }
        ]
      }
    ]
  },
  "54:15": {
    "sections": [
      {
        "h": {
          "en": "One Small Word for 'It'",
          "bn": "ছোট্ট একটি 'হা'"
        },
        "p": [
          {
            "en": "Wa-laqad taraknaha ayatan fa-hal min muddakir: and We left it as a sign, so is there anyone who will remember? Six Arabic words follow the flood. Until now everything has been moving: the sky opened, the earth broke into springs, and the ark ran under Our eyes, as the reflection on 54:14 describes. Now a single verb, tarakna, We left, looks at what stayed behind, and the second half of the verse turns from the story to whoever is listening.",
            "bn": "ওয়ালাকাদ তারাকনাহা আয়াতান ফাহাল মিম মুদ্দাকির: আর আমি একে নিদর্শন করে রেখে দিলাম, অতএব মনে রাখার কেউ আছে কি? প্লাবনের পরে আরবিতে মাত্র ছয়টি শব্দ। এতক্ষণ সবকিছু চলছিল। আকাশ খুলে গেল, জমিন ফেটে ঝর্ণা বেরোল, নৌকা ভেসে চলল আমার চোখের সামনে, যার কথা ৫৪:১৪ আয়াতের প্রবন্ধে আছে। এবার তারাকনা, আমি রেখে দিলাম, এই একটি ক্রিয়া তাকায় পেছনে যা রয়ে গেল তার দিকে। আর আয়াতের বাকি অর্ধেক কাহিনি ছেড়ে মুখ ফেরায় শ্রোতার দিকে।"
          },
          {
            "en": "What was it that stayed behind? The Arabic has only -ha, it, at the end of taraknaha, and the verse does not name what is meant. The commentaries read here fill the gap in four ways: the deed itself, the story, the very ship that carried Nuh (AS), and ships as a kind. They are set out below under the names that hold them, and this article settles none of them.",
            "bn": "পেছনে কী রয়ে গেল? আরবিতে তারাকনাহা শব্দের শেষে আছে শুধু একটি 'হা', অর্থাৎ 'একে'। কাকে, আয়াত তার নাম বলে না। এখানে দেখা তাফসীরগুলো এই ফাঁকা জায়গা ভরে চারটি উপায়ে: সেই ঘটনা নিজে, তার কাহিনি, নূহ (আঃ)-কে বহন করা সেই নৌকাটি, আর জাত হিসেবে সব নৌযান। কোন মত কার, নিচে নাম ধরে ধরে তা বলা হলো। এ প্রবন্ধ কোনোটির পক্ষে রায় দিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Deed Kept, a Story Told",
          "bn": "যা ঘটেছিল, যা বলা হয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi begins with the event. He means this deed, he writes, as a lesson: hadhihi al-fa'lata 'ibratan. The ship comes second in his commentary, under the words it is said. Al-Baghawi keeps the same order. His first gloss turns on the verb We did, a sign from which a lesson is taken, and only then does he add that it is said the ship was meant. On this reading nothing has to be standing anywhere. What Allah did to that people is itself the thing that was left.",
            "bn": "কুরতুবী শুরু করেন ঘটনা দিয়ে। তিনি লেখেন, এখানে উদ্দেশ্য এই কাজটি, শিক্ষা হিসেবে: হাযিহিল ফা'লাতা ইবরাতান। নৌকার কথা তাঁর তাফসীরে আসে দ্বিতীয় স্থানে, 'বলা হয়' কথাটির পরে। বাগাভীও একই ক্রম রাখেন। তাঁর প্রথম ব্যাখ্যা দাঁড়িয়ে আছে 'আমি করেছি' ক্রিয়াটির উপর, এমন এক নিদর্শন যা থেকে শিক্ষা নেওয়া হয়। তারপরই কেবল তিনি যোগ করেন, বলা হয় উদ্দেশ্য হলো নৌকাটি। এই পাঠে কোথাও কিছু দাঁড়িয়ে থাকার দরকার পড়ে না। আল্লাহ সেই জাতির সঙ্গে যা করেছেন, সেটাই রেখে যাওয়া জিনিস।"
          },
          {
            "en": "Two others say the story. Al-Muyassar, which comments on 54:15 and 54:16 together, has: We kept the story of Nuh with his people as a lesson and a proof of Our power for those after Nuh, so that they would take heed of what befell that nation. As-Sa'di's first reading is the story too, and he spells out what it teaches: whoever disobeys the messengers and stubbornly opposes them, Allah destroys with a severe punishment that takes them all. And a story lasts by being told, as this surah is telling it now.",
            "bn": "আরও দুটি তাফসীর বলে, এটা কাহিনি। মুয়াসসার ৫৪:১৫ ও ৫৪:১৬ আয়াতের ব্যাখ্যা একসঙ্গে করে। তার কথায়: নূহ ও তাঁর জাতির কাহিনি আমি টিকিয়ে রেখেছি শিক্ষা হিসেবে, নূহের পরের মানুষদের জন্য আমার ক্ষমতার প্রমাণ হিসেবে, যাতে ওই জাতির উপর যা নেমে এসেছিল তা থেকে তারা উপদেশ নেয়। সা'দীর প্রথম পাঠও কাহিনি। সেটা কী শেখায়, তাও তিনি খুলে বলেন: যে রাসূলদের অবাধ্য হয় আর হঠকারিতা করে তাঁদের বিরোধিতা করে, আল্লাহ তাকে ধ্বংস করেন এমন কঠিন শাস্তিতে, যা সবাইকে ঘিরে ধরে। আর কাহিনি টিকে থাকে বলার মধ্য দিয়ে, যেমন এ সূরা এখন তা বলছে।"
          },
          {
            "en": "The Qur'an's wording elsewhere leaves room for more than one answer. In 25:37 the people of Nuh are drowned and made a sign for mankind: there the sign is the people themselves. In 29:15 Allah saved him and the companions of the ship, and made it a sign for the worlds: again a bare it, close after the word ship. None of the commentaries read here brings either verse to 54:15, so this is a comparison of wordings, not an argument for a side.",
            "bn": "কুরআনের অন্য জায়গার শব্দও একাধিক জবাবের সুযোগ রাখে। ২৫:৩৭ আয়াতে নূহের জাতি ডুবে যায়, আর আল্লাহ বলেন, আমি তাদেরকে মানুষের জন্য নিদর্শন বানালাম। সেখানে নিদর্শন ওই মানুষগুলোই। ২৯:১৫ আয়াতে আল্লাহ তাঁকে আর নৌকার সঙ্গীদের বাঁচালেন, আর একে বিশ্ববাসীর জন্য নিদর্শন বানালেন। সেখানেও নৌকা শব্দটির ঠিক পরেই একটি খোলা 'একে'। এখানে দেখা তাফসীরগুলোর কোনোটিই ৫৪:১৫ আয়াতের ব্যাখ্যায় এই দুই আয়াত আনেনি। তাই এটা কেবল শব্দ পাশাপাশি রেখে দেখা, কোনো পক্ষের দলিল নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Ship He Was Carried In",
          "bn": "যে নৌকা তাঁকে বয়েছিল"
        },
        "p": [
          {
            "en": "At-Tabari names the object at once, and in full: We left the ship in which We carried Nuh and those who were with him as a sign. He explains sign by two words, 'ibra and 'iza, a lesson and an admonition, and says whom it is for: the nations that came after the people of Nuh. Then comes the purpose. They were to take the lesson and stop short of that people's road, disbelief in Allah and denial of His messengers, so that the like of their punishment would not strike them too.",
            "bn": "তাবারী শুরুতেই জিনিসটার নাম বলে দেন, পুরো করেই বলেন: যে নৌকায় আমি নূহ ও তাঁর সঙ্গীদের বহন করেছিলাম, সেই নৌকাকে আমি নিদর্শন করে রেখে দিলাম। নিদর্শন বলতে কী বোঝায়, তা তিনি বলেন দুটি শব্দে, ইবরা আর ইযা, শিক্ষা আর উপদেশ। কাদের জন্য, তাও বলেন: নূহের জাতির পরে আসা জাতিগুলোর জন্য। তারপর আসে উদ্দেশ্য। তারা যেন শিক্ষা নেয়, আর আল্লাহকে অস্বীকার ও তাঁর রাসূলদের মিথ্যা বলার সেই পথে পা দেওয়ার আগেই থেমে যায়। তাহলে আগের লোকদের উপর যে শাস্তি এসেছিল, তা এদের উপর আসবে না।"
          },
          {
            "en": "The second view that al-Qurtubi records runs close to this: the ship was meant, left as a sign for those after the people of Nuh, who would take a lesson from it and so not call the messengers liars. On either wording the ship is not kept for its own sake. Planks and nails, which is all that 54:13 calls it, say little to a passer-by who does not know their story.",
            "bn": "কুরতুবী দ্বিতীয় যে মতটি উল্লেখ করেন, তা এর খুব কাছাকাছি: উদ্দেশ্য হলো নৌকাটি, নূহের জাতির পরের মানুষদের জন্য তা নিদর্শন হিসেবে রাখা হয়েছে, যাতে তারা তা থেকে শিক্ষা নেয় আর রাসূলদের মিথ্যাবাদী না বলে। দুজনের কথাতেই নৌকাটি নিছক নৌকা বলে রাখা হয়নি। ৫৪:১৩ একে বলেছে শুধু তক্তা আর কীলকের জিনিস। যে পথিক এর কাহিনি জানে না, তক্তা আর কীলক তাকে বিশেষ কিছু বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Qatada's Report of Baqarda",
          "bn": "কাতাদার মুখে বাকারদার কথা"
        },
        "p": [
          {
            "en": "Behind the ship reading stands a report from Qatada. The reflection on 54:17 touches it in a line; here is the whole, as at-Tabari has it through Sa'id. Allah left it at Baqarda, in the land of al-Jazira, as a lesson and a sign, until the first of this Ummah looked upon it, and how many a ship that came after it has turned to ash. Al-Qurtubi gives it in nearly the same words, without a chain. Al-Baghawi has it too, but stops before the remark about the later ships.",
            "bn": "নৌকার পাঠের পেছনে আছে কাতাদার একটি বর্ণনা। ৫৪:১৭ আয়াতের প্রবন্ধে তা এক লাইনে এসেছে। এখানে পুরোটা দেওয়া হলো, তাবারী যেভাবে সাঈদের সূত্রে এনেছেন। আল্লাহ একে আল-জাযীরা অঞ্চলের বাকারদায় রেখে দিয়েছিলেন, শিক্ষা আর নিদর্শন হিসেবে, যতদিন না এই উম্মতের প্রথম দিকের মানুষেরা তা চোখে দেখল। অথচ তার পরের কত নৌযান ছাই হয়ে গেছে। কুরতুবী প্রায় একই শব্দে কথাটি আনেন, সনদ ছাড়া। বাগাভীও এনেছেন, তবে পরের নৌযানগুলো নিয়ে মন্তব্যটুকুর আগেই থেমে গেছেন।"
          },
          {
            "en": "At-Tabari adds a second wording from Qatada, through Ma'mar: Allah cast the ship of Nuh onto al-Judi, until the first of this Ummah reached it. The mountain is named in 11:44, and the reflection there gathers what the commentators say of its place. At-Tabari sets Baqarda and al-Judi one after the other with no remark on the difference. Ibn Kathir passes on a shorter form that names no place: Allah kept the ship of Nuh until the first of this Ummah reached it.",
            "bn": "তাবারী মা'মারের সূত্রে কাতাদার আরেকটি বর্ণনা যোগ করেন: আল্লাহ নূহের নৌকাকে জুদীর উপর ফেললেন, অবশেষে এই উম্মতের প্রথম দিকের মানুষেরা তা পেল। পাহাড়টির নাম আছে ১১:৪৪ আয়াতে। সেটি কোথায়, তা নিয়ে তাফসীরকারদের কথা ওই আয়াতের প্রবন্ধে আছে। এক বর্ণনায় বাকারদা, অন্যটিতে জুদী। তাবারী দুটিকে পরপর রাখেন, পার্থক্য নিয়ে কোনো মন্তব্য করেন না। ইবন কাসীর আনেন আরও ছোট একটি রূপ, তাতে কোনো জায়গার নামই নেই: আল্লাহ নূহের নৌকা রেখে দিয়েছিলেন, যতদিন না এই উম্মতের প্রথম দিকের মানুষেরা তা পেল।"
          },
          {
            "en": "This is Qatada's own explanation, not words raised to the Prophet ﷺ, and the commentaries that carry it here give it no grading. It speaks of what people saw in the first days of this Ummah. It does not say that anything can be seen now, and this article makes no claim about a site, a search or a find. The weight of the report falls on its last contrast: newer ships became ash, and one older ship was left, because Allah left it.",
            "bn": "এটি কাতাদার নিজের ব্যাখ্যা, নবী ﷺ-এর বাণী হিসেবে বর্ণিত কিছু নয়। যে তাফসীরগুলো এখানে এটি এনেছে, তারা এর কোনো মানও উল্লেখ করেনি। বর্ণনাটি বলে এই উম্মতের প্রথম যুগের মানুষ কী দেখেছিল। এখনো কিছু দেখা যায়, এমন কথা এতে নেই। কোনো জায়গা, অনুসন্ধান বা আবিষ্কার নিয়ে এ প্রবন্ধও কোনো দাবি করছে না। বর্ণনার আসল জোর শেষের তুলনায়: নতুন নতুন নৌযান ছাই হয়ে গেল, আর পুরোনো একটি নৌকা রয়ে গেল, কারণ আল্লাহ তা রেখে দিয়েছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Kind, and a Craft",
          "bn": "নৌযানের জাত, নির্মাণের বিদ্যা"
        },
        "p": [
          {
            "en": "The fourth answer is the widest. Having reported Qatada, Ibn Kathir finds it more apparent that the kind is meant, ships in general; the reflections on 54:17 and 69:11 give his view with the verses he sets beside it. What it changes here is where the sign is to be found: not one hull in one land, seen by one generation, but on every river and coast, in front of people who may never have thought of it as a sign.",
            "bn": "চতুর্থ জবাবটি সবচেয়ে প্রশস্ত। কাতাদার কথা উল্লেখ করার পর ইবন কাসীর বলেন, বেশি স্পষ্ট মনে হয় যে উদ্দেশ্য হলো নৌযানের জাত, অর্থাৎ সাধারণভাবে সব নৌযান। এর পাশে তিনি যে আয়াতগুলো রাখেন, সেগুলোসহ তাঁর মত আছে ৫৪:১৭ ও ৬৯:১১ আয়াতের প্রবন্ধে। এতে এখানে যা বদলায়, তা হলো নিদর্শনটা কোথায় খুঁজব। তা আর এক দেশে পড়ে থাকা একটিমাত্র নৌকা নয়, যা দেখেছে শুধু এক প্রজন্ম। তা আছে প্রতিটি নদীতে, প্রতিটি উপকূলে, এমন মানুষের চোখের সামনে যারা হয়তো একে কখনো নিদর্শন বলে ভাবেইনি।"
          },
          {
            "en": "As-Sa'di allows this as his second reading: the pronoun may go back to the ship and to its kind. What he adds is about the craft. The making of the ship was, at its origin, something Allah taught His servant Nuh (AS). Then Allah kept that making, and the kind itself, among people, so that it would point to His mercy to His creatures and His care for them, to the perfection of His power and the wonder of His making. His verb for keeping, abqa, is the verb Qatada used of the ship.",
            "bn": "সা'দী এটিকে রাখেন তাঁর দ্বিতীয় পাঠ হিসেবে: 'একে' কথাটি নৌকা আর তার জাতের দিকেও ফিরতে পারে। তিনি যা যোগ করেন, তা নির্মাণবিদ্যা নিয়ে। নৌকা বানানোর কাজটি গোড়াতে ছিল আল্লাহর শেখানো, তিনি তা শিখিয়েছিলেন তাঁর বান্দা নূহ (আঃ)-কে। তারপর আল্লাহ সেই নির্মাণবিদ্যা আর নৌযানের জাত মানুষের মধ্যে টিকিয়ে রাখলেন। উদ্দেশ্য, তা যেন সৃষ্টির প্রতি তাঁর রহমত ও যত্নের দিকে ইশারা করে, আর ইশারা করে তাঁর ক্ষমতার পূর্ণতা ও তাঁর অপূর্ব কারিগরির দিকে। টিকিয়ে রাখার জন্য তাঁর ক্রিয়াটি আবকা, কাতাদা নৌকাটি নিয়ে ঠিক এ শব্দই বলেছিলেন।"
          },
          {
            "en": "On that reading, what was left is a skill as well as a thing. Someone shaping a hull works inside a lesson first given to a prophet, for the sake of a rescue. The tone of the sign shifts with it: the deed and the story warn, while the craft also shows kindness, since the means of escape was not taken back once the water had gone down. The reflection on 36:42 has as-Sa'di's wider remarks on the vessels that came later.",
            "bn": "এই পাঠে পেছনে শুধু একটি জিনিস রয়ে যায়নি, রয়ে গেছে একটি বিদ্যাও। আজ যে মানুষটি নৌকার কাঠামো গড়ছেন, তিনি কাজ করছেন এমন এক শিক্ষার ভেতরে, যা প্রথম দেওয়া হয়েছিল একজন নবীকে, মানুষ বাঁচানোর জন্য। তাতে নিদর্শনের সুরও একটু বদলে যায়। ঘটনা আর কাহিনি সতর্ক করে। নির্মাণবিদ্যা দয়াও দেখায়, কারণ পানি নেমে যাওয়ার পর বাঁচার সেই উপায়টা ফিরিয়ে নেওয়া হয়নি। পরের যুগের যানবাহন নিয়ে সা'দীর আরও বিস্তৃত কথা আছে ৩৬:৪২ আয়াতের প্রবন্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Who Fears the Like",
          "bn": "নিজের বেলায় যে ভয় পায়"
        },
        "p": [
          {
            "en": "Then the question: fa-hal min muddakir, so is there anyone who will remember? For al-Baghawi this is someone who remembers, is admonished, takes the lesson, and fears a punishment like theirs. Al-Qurtubi is shorter: admonished and afraid. At-Tabari follows the movement to its end. Is there anyone who calls to mind what We did to this nation, which disbelieved in its Lord and disobeyed His messenger Nuh, so that he takes the lesson, is wary of the like for himself, turns to repentance and goes back to obedience?",
            "bn": "তারপর প্রশ্ন: ফাহাল মিম মুদ্দাকির, মনে রাখার কেউ আছে কি? বাগাভীর কাছে এ এমন একজন, যে স্মরণ করে, উপদেশ মানে, শিক্ষা নেয়, আর তাদের মতো শাস্তিকে ভয় পায়। কুরতুবীর কথা আরও ছোট: উপদেশ গ্রহণকারী, ভীত। তাবারী পুরো পথটা শেষ পর্যন্ত দেখান। এমন কেউ আছে কি, যে মনে করে এই জাতির সঙ্গে আমি কী করেছি, যারা নিজেদের রবকে অস্বীকার করেছিল আর তাঁর রাসূল নূহের অবাধ্য হয়েছিল? মনে করে সে শিক্ষা নেয়, নিজের বেলায় তেমন কিছুর ভয় করে, তওবার দিকে ফেরে, আর আনুগত্যে ফিরে আসে।"
          },
          {
            "en": "As-Sa'di hears a question about attention. Is there anyone who remembers the signs, who casts his mind and his thought upon what comes to him from them? For they are, he says, as clear and as easy as can be. The word muddakir has a history of its own. At-Tabari and al-Qurtubi explain that it began as mudhtakir, from dhikr, and that the dhal and the ta' after it ended as one doubled dal. The reflection on 54:4 shows a like change in muzdajar.",
            "bn": "সা'দী এখানে শোনেন মনোযোগের প্রশ্ন। এমন কেউ আছে কি, যে নিদর্শনগুলো স্মরণ করে, আর সেগুলো থেকে যা তার কাছে আসে তার দিকে নিজের মন আর চিন্তা ঢেলে দেয়? কারণ তাঁর কথায়, এগুলো একেবারে স্পষ্ট, একেবারে সহজ। মুদ্দাকির শব্দটিরও নিজের একটি ইতিহাস আছে। তাবারী ও কুরতুবী বোঝান, শব্দটি গোড়ায় ছিল মুযতাকির, এসেছে যিকর থেকে। যাল আর তার পরের তা মিলে শেষে হয়ে গেছে তাশদীদযুক্ত একটি দাল। ৫৪:৪ আয়াতের প্রবন্ধে মুযদাজার শব্দে এ রকমই এক বদল দেখানো হয়েছে।"
          },
          {
            "en": "Put side by side, these glosses make remembering more than recall. It begins in the mind, which as-Sa'di asks to be turned to the signs. It passes through fear, which al-Baghawi and al-Qurtubi both name. It comes out in conduct, in the repentance and return that at-Tabari describes. A person could recite the whole story of the flood without a mistake and still not have answered the question.",
            "bn": "ব্যাখ্যাগুলো পাশাপাশি রাখলে বোঝা যায়, এখানে মনে রাখা মানে শুধু স্মৃতিতে ধরে রাখা নয়। শুরুটা মনের ভেতরে, সা'দী সেই মনকেই নিদর্শনের দিকে ফেরাতে বলেন। তারপর তা যায় ভয়ের ভেতর দিয়ে, যার কথা বাগাভী ও কুরতুবী দুজনেই বলেছেন। শেষে তা বেরিয়ে আসে আমলে, যেখানে তাবারী বলেন তওবা আর আনুগত্যে ফেরার কথা। কেউ হয়তো প্লাবনের পুরো কাহিনি নির্ভুল শুনিয়ে দিতে পারেন। তাতেও প্রশ্নটার জবাব দেওয়া হয়ে যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Letter, a Man Asked",
          "bn": "কোন অক্ষর, জানতে চাইলেন একজন"
        },
        "p": [
          {
            "en": "The same word was once put as a question to a teacher. Ibn Kathir and al-Baghawi both bring under this verse what al-Bukhari records as 4871: “From Abu Ishaq, that he heard a man ask al-Aswad: fa-hal min muddakir, or mudhdhakir? He said: I heard 'Abdullah recite it fa-hal min muddakir. He said: And I heard the Prophet ﷺ recite it fa-hal min muddakir, with a dal.” (our translation) The published English gives 'Abdullah's full name: he is 'Abdullah ibn Mas'ud (RA).",
            "bn": "এই শব্দটি নিয়েই একবার এক শিক্ষকের কাছে প্রশ্ন এসেছিল। এ আয়াতের ব্যাখ্যায় ইবন কাসীর ও বাগাভী দুজনেই হাদীসটি এনেছেন, বুখারীতে এর নম্বর ৪৮৭১: “আবু ইসহাক থেকে বর্ণিত, তিনি এক ব্যক্তিকে আসওয়াদের কাছে জিজ্ঞেস করতে শুনলেন: ফাহাল মিম মুদ্দাকির, নাকি মুয্‌যাকির? তিনি বললেন: আমি আবদুল্লাহকে তা পড়তে শুনেছি ফাহাল মিম মুদ্দাকির। তিনি বললেন: আর আমি নবী ﷺ-কে তা পড়তে শুনেছি ফাহাল মিম মুদ্দাকির, দাল দিয়ে।” (আমাদের অনুবাদ) প্রকাশিত ইংরেজি অনুবাদে আবদুল্লাহর পুরো নাম দেওয়া আছে: আবদুল্লাহ ইবন মাসউদ (রাঃ)।"
          },
          {
            "en": "The hearing from the Prophet ﷺ is Ibn Mas'ud's. In another route, through Shu'ba, which al-Bukhari also records and Ibn Kathir sets beside it, 'Abdullah himself says that the Prophet ﷺ used to recite it so. The report stands in al-Bukhari's Sahih, and he adds no separate grading. A companion report, 4874, where the Prophet ﷺ corrects Ibn Mas'ud's own reading of the word, is given in the reflection on 54:17.",
            "bn": "নবী ﷺ-এর মুখ থেকে শোনার কথাটি ইবন মাসউদের। শু'বার সূত্রে আরেকটি বর্ণনা আছে, বুখারী সেটিও সংকলন করেছেন, আর ইবন কাসীর এর পাশেই তা রেখেছেন। সেখানে আবদুল্লাহ নিজেই বলছেন, নবী ﷺ এভাবেই পড়তেন। হাদীসটি আছে বুখারীর সহীহ গ্রন্থে, তিনি আলাদা কোনো মান উল্লেখ করেননি। সঙ্গের আরেকটি হাদীস, ৪৮৭৪, যেখানে নবী ﷺ ইবন মাসউদের নিজের পড়াই শুধরে দেন, তা আছে ৫৪:১৭ আয়াতের প্রবন্ধে।"
          },
          {
            "en": "Neither report explains what was left as a sign. They show something else: a verse that asks for someone who remembers was itself remembered down to one letter, from the Prophet ﷺ to Ibn Mas'ud, and from him to al-Aswad. The man who asked is not named. He had two sounds in his ear and did not settle the matter by guessing; he went to someone who had learned it. That is one small way of being the person the verse looks for.",
            "bn": "নিদর্শন হিসেবে কী রেখে যাওয়া হয়েছে, এ দুই হাদীসের কোনোটিই তা ব্যাখ্যা করে না। তবে আরেকটি জিনিস দেখায়। যে আয়াত মনে রাখার মানুষ খোঁজে, সেই আয়াতটিই মনে রাখা হয়েছে একটি অক্ষর পর্যন্ত ঠিক রেখে, নবী ﷺ থেকে ইবন মাসউদ, তাঁর কাছ থেকে আসওয়াদ। প্রশ্নকারী লোকটির নাম বলা হয়নি। তাঁর কানে দুটি উচ্চারণ ছিল। তিনি আন্দাজে ফয়সালা করেননি। গেছেন এমন একজনের কাছে, যিনি তা শিখেছেন। আয়াতটি যাকে খুঁজছে, তার মতো হওয়ার এটিও ছোট একটি পথ।"
          }
        ]
      },
      {
        "h": {
          "en": "Left for Whoever Is Listening",
          "bn": "এখন যিনি শুনছেন, তাঁর জন্য"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks of one people of the past, who denied Nuh (AS) and were drowned, and it licenses nothing against any living person or community. No flood that strikes a town today may be read as this sentence passed on the people who live there, and nobody is entitled to call others the people of Nuh. At-Tabari's account of the lesson runs the opposite way. The one who takes heed is wary for himself, and the road he changes is his own.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি অতীতের একটি জাতির কথা বলে, যারা নূহ (আঃ)-কে অস্বীকার করেছিল এবং ডুবে গিয়েছিল। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজ কোনো জনপদে বন্যা এলে তাকে সেখানকার মানুষের উপর এই শাস্তির রায় বলে পড়া যাবে না। অন্যকে নূহের জাতি বলে ডাকার অধিকারও কারও নেই। তাবারীর বলা শিক্ষাটা চলে ঠিক উল্টো দিকে। যে উপদেশ নেয়, সে ভয় করে নিজের জন্য, আর যে পথ সে বদলায়, সেটা তার নিজের পথ।"
          },
          {
            "en": "So the question returns to whoever has just heard the story. Of the four things that may have been left, two at least are within anyone's reach: the story, whenever these verses are recited, and ships, wherever there is water. This week, let a boat on a river, or these few verses read slowly, hold your mind for a minute. Ask which warning you have been putting off. Then turn back from that one thing, while the question is still open.",
            "bn": "প্রশ্নটা তাই ফিরে আসে তাঁর কাছে, যিনি এইমাত্র কাহিনিটা শুনলেন। যে চারটি জিনিস রেখে যাওয়া হয়ে থাকতে পারে, তার অন্তত দুটি সবার নাগালে। কাহিনিটা আছে, যখনই এ আয়াতগুলো তিলাওয়াত হয়। নৌযান আছে, যেখানেই পানি আছে। এ সপ্তাহে নদীর একটি নৌকা, কিংবা ধীরে পড়া এই কয়টি আয়াত, এক মিনিট আপনার মন ধরে রাখুক। নিজেকে জিজ্ঞেস করুন, কোন সতর্কবাণীটা আমি ঠেলে সরিয়ে রাখছি? তারপর সেই একটা জিনিস থেকে ফিরে আসুন, প্রশ্নটা খোলা থাকতে থাকতেই।"
          }
        ]
      }
    ]
  },
  "54:17": {
    "sections": [
      {
        "h": {
          "en": "The Ark Left as a Sign",
          "bn": "নিদর্শন হয়ে থাকা নৌকা"
        },
        "p": [
          {
            "en": "Wa laqad yassarna-l-Qur'ana lidh-dhikri fa-hal min muddakir: and We have certainly made the Qur'an easy for remembrance, so is there anyone who will remember? Surah al-Qamar says this for the first time here, straight after the story of Nuh (AS). In 54:9 to 54:14 his people deny him and call him mad, he calls on his Lord, and the waters of sky and earth meet while he is carried on planks and nails. Then 54:15 says: We left it as a sign, so is there anyone who will remember? And 54:16 asks how My punishment and My warnings were.",
            "bn": "ওয়ালাকাদ ইয়াসসারনাল কুরআনা লিয্‌যিকরি ফাহাল মিম মুদ্দাকির: আমি কুরআনকে উপদেশ গ্রহণের জন্য সহজ করে দিয়েছি, অতএব উপদেশ গ্রহণকারী কেউ আছে কি? সূরা আল-কামারে কথাটা প্রথম আসে এখানেই, নূহ (আঃ)-এর কাহিনি শেষ হওয়ামাত্র। ৫৪:৯ থেকে ৫৪:১৪ আয়াতে তাঁর জাতি তাঁকে অস্বীকার করে, পাগল বলে। তিনি রবকে ডাকেন। আসমান আর যমীনের পানি এক হয়ে যায়, আর তাঁকে বহন করা হয় তক্তা ও কীলকের নৌযানে। তারপর ৫৪:১৫ বলে: একে আমি নিদর্শন করে রেখে দিলাম, উপদেশ গ্রহণকারী কেউ আছে কি? আর ৫৪:১৬ জিজ্ঞেস করে, কেমন ছিল আমার আযাব ও আমার সতর্কবাণী।"
          },
          {
            "en": "What was the sign? Ibn Kathir's abridged English commentary on 54:15 records Qatadah's view that Allah left Nuh's ship intact until the first generation of this Ummah saw it. Ibn Kathir himself thinks the meaning is rather that Allah kept ships as a sign, and cites 36:41 and 36:42, on offspring carried in the laden ship, and 69:11 and 69:12, on the vessel made a reminder for retaining ears. On either view the sign is something seen. Two verses later the same question returns word for word, now attached to a Book rather than a vessel.",
            "bn": "নিদর্শনটা কী ছিল? ৫৪:১৫ আয়াতের ব্যাখ্যায় ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর কাতাদার মত উল্লেখ করে: আল্লাহ নূহের নৌকা অক্ষত রেখেছিলেন, যতদিন না এই উম্মতের প্রথম প্রজন্ম তা দেখতে পায়। ইবন কাসীর নিজে মনে করেন, অর্থটা বরং এই যে আল্লাহ নৌযানকেই নিদর্শন করে রেখেছেন। প্রমাণ হিসেবে আনেন ৩৬:৪১ ও ৩৬:৪২, যেখানে বোঝাই নৌকায় বংশধরদের বহনের কথা আছে, আর ৬৯:১১ ও ৬৯:১২, যেখানে নৌযানকে স্মারক বানানো হয়েছে যাতে মনোযোগী কান তা ধরে রাখে। যে মতই ধরুন, নিদর্শনটা চোখে দেখার জিনিস। দুই আয়াত পরে হুবহু একই প্রশ্ন ফিরে আসে, এবার নৌযানের সঙ্গে নয়, একটি কিতাবের সঙ্গে জুড়ে।"
          },
          {
            "en": "These verses describe what the text describes: a people who denied Nuh (AS) and were drowned. They license nothing against any living person or community, and they make no reader a judge of anyone today. The question that closes the story points the other way, towards whoever is listening now. Straight after it, 54:18 opens the account of 'Ad, who also denied, and 54:19 to 54:21 tell of the wind sent against them; the same line follows that story at 54:22.",
            "bn": "এ আয়াতগুলো ঠিক ততটুকুই বলে, যতটুকু পাঠে আছে: একটি জাতি নূহ (আঃ)-কে অস্বীকার করেছিল এবং ডুবে গিয়েছিল। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এগুলো দেয় না। কোনো পাঠককে আজকের কারও বিচারকও বানায় না। কাহিনির শেষ প্রশ্নটা বরং উল্টো দিকে তাকায়, এখন যিনি শুনছেন তাঁর দিকে। এরপরই ৫৪:১৮ শুরু করে আদ জাতির কথা, তারাও অস্বীকার করেছিল। ৫৪:১৯ থেকে ৫৪:২১ বলে তাদের ওপর পাঠানো বাতাসের কথা। সে কাহিনির পরেও ৫৪:২২ আয়াতে এই একই পঙক্তি আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Line Between the Stories",
          "bn": "দুই কাহিনির মাঝের পঙক্তি"
        },
        "p": [
          {
            "en": "The line comes back at 54:22 after 'Ad, at 54:32 after Thamud, and at 54:40 after the people of Lut (AS), four times in all and always in the same seven Arabic words. Each time it follows a punishment the surah has just named: the flood here, the screaming wind of 54:19, the single blast of 54:31, and in 54:34 what the verse calls hasib, sent on Lut's people. The closing question on its own, fa-hal min muddakir, also stands at 54:15 and again at 54:51.",
            "bn": "পঙক্তিটি আবার আসে ৫৪:২২ আয়াতে আদের পরে, ৫৪:৩২ আয়াতে সামূদের পরে, আর ৫৪:৪০ আয়াতে লূত (আঃ)-এর জাতির পরে। সব মিলিয়ে চারটি জায়গায়, প্রতিবার আরবির সেই একই সাতটি শব্দে। প্রতিবারই আগে থাকে সদ্য বর্ণিত কোনো শাস্তি: এখানে প্লাবন, ৫৪:১৯ আয়াতে গর্জনশীল বাতাস, ৫৪:৩১ আয়াতে একটিমাত্র বিকট আওয়াজ, আর ৫৪:৩৪ আয়াতে যাকে বলা হয়েছে হাসিব, যা পাঠানো হয়েছিল লূতের জাতির ওপর। শেষের প্রশ্নটুকু, ফাহাল মিম মুদ্দাকির, আলাদাভাবে আছে ৫৪:১৫ আয়াতে, আবার ৫৪:৫১ আয়াতেও।"
          },
          {
            "en": "Why repeat it? Al-Qurtubi's short answer under this verse is that it was repeated in this surah for alerting and for making understood. He then reports, with the words it is said, a fuller account: each story told to this community carried a reminder for the listener, if only he took it, and the line comes as a question because hal calls on the understanding placed within the hearers and makes it a proof against them. The reflection on 54:40 sets that account out in full.",
            "bn": "বারবার কেন? এ আয়াতের ব্যাখ্যায় কুরতুবীর সংক্ষিপ্ত জবাব: সতর্ক করা আর বুঝিয়ে দেওয়ার জন্য এ সূরায় কথাটা বারবার এসেছে। এরপর 'বলা হয়' বলে তিনি আরও বিস্তারিত একটি ব্যাখ্যা উল্লেখ করেন। এই উম্মতকে যে কাহিনিগুলো শোনানো হয়েছে, তার প্রতিটিতে শ্রোতার জন্য উপদেশ ছিল, যদি সে তা গ্রহণ করত। আর পঙক্তিটি প্রশ্নের আকারে আসে, কারণ 'হাল' শব্দটি শ্রোতাদের ভেতরে রাখা বোধশক্তিকে ডাক দেয় এবং সেটিকেই তাদের বিরুদ্ধে প্রমাণ বানায়। ৫৪:৪০ আয়াতের প্রবন্ধে এ ব্যাখ্যা পুরোটা আছে।"
          },
          {
            "en": "The Muyassar draws a practical conclusion from the repetition itself. In this verse and the ones like it in the surah, it says, there is an urging to recite the Qur'an a great deal, to learn it and to teach it. On that reading the refrain is not only a comment on the stories between which it stands. Its four soundings are also four nudges towards the Book, placed where a listener has just watched a people refuse a warning and has every reason to ask what he himself will do.",
            "bn": "মুয়াসসার এই পুনরাবৃত্তি থেকেই একটি বাস্তব শিক্ষা বের করে। তার ভাষায়, এ আয়াতে এবং সূরার অনুরূপ আয়াতগুলোতে কুরআন বেশি বেশি তিলাওয়াত করা, তা শেখা ও শেখানোর প্রতি উৎসাহ রয়েছে। এভাবে পড়লে ধ্রুবপদটি শুধু দুই কাহিনির মাঝখানে বসা কোনো মন্তব্য নয়। চারটি জায়গায় বেজে ওঠা মানে কিতাবের দিকে চারটি মৃদু ঠেলা। আর ঠেলাটা আসে ঠিক সেই জায়গায়, যেখানে শ্রোতা এইমাত্র দেখলেন একটি জাতি সতর্কবাণী ফিরিয়ে দিয়েছে। তখন নিজেকে জিজ্ঞেস করার পুরো কারণ তাঁর আছে: আমি কী করব?"
          }
        ]
      },
      {
        "h": {
          "en": "Plain, Detailed, Made Light",
          "bn": "স্পষ্ট, বিশদ, হালকা"
        },
        "p": [
          {
            "en": "At-Tabari glosses yassarna with three verbs in one sentence: We made the Qur'an easy, We made it clear and set it out in detail for remembrance, for whoever wants to remember, take the lesson and be admonished, and We made it light. He then supports the last word with a chain to Mujahid, who said hawwannahu, We made it light, and the second with a report from Ibn Zayd, who said yassarna means bayyanna, We made clear. His sentence holds both: content laid open, and a load made bearable.",
            "bn": "তাবারী ইয়াসসারনা শব্দের ব্যাখ্যা দেন এক বাক্যে তিনটি ক্রিয়া দিয়ে: আমি কুরআনকে সহজ করেছি, উপদেশের জন্য একে স্পষ্ট করেছি ও বিশদভাবে খুলে বলেছি, তার জন্য যে স্মরণ করতে, শিক্ষা নিতে ও উপদেশ গ্রহণ করতে চায়। আর একে হালকা করেছি। শেষ কথাটির পক্ষে তিনি সনদসহ আনেন মুজাহিদের উক্তি: হাওয়ান্নাহু, আমি একে হালকা করেছি। দ্বিতীয়টির পক্ষে আনেন ইবন যায়দের কথা: ইয়াসসারনা মানে বাইয়ান্না, আমি স্পষ্ট করেছি। তাঁর একটি বাক্যেই দুটো দিক ধরা আছে। বিষয়বস্তু খুলে দেওয়া হয়েছে, আর বোঝাটা বহনযোগ্য করা হয়েছে।"
          },
          {
            "en": "Ibn Kathir gathers more early voices. Mujahid, in his report, said We made its reading light; as-Suddi said We made its recitation easy on the tongues. Ad-Dahhak reports from Ibn Abbas (RA): had Allah not made it easy on the tongue of human beings, none of His creation could have spoken the speech of Allah. Ibn Kathir then counts among this easing of recitation the Prophet's ﷺ saying that this Qur'an was sent down in seven ahruf, a hadith he says he gave earlier with its chains and wordings.",
            "bn": "ইবন কাসীর আরও কয়েকজন পূর্বসূরির কথা একত্র করেন। তাঁর বর্ণনায় মুজাহিদ বলেছেন: আমি এর পড়াকে হালকা করেছি। সুদ্দী বলেছেন: আমি জিহ্বার ওপর এর তিলাওয়াত সহজ করেছি। যাহহাক ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: আল্লাহ যদি মানুষের জিহ্বায় একে সহজ না করতেন, তাহলে তাঁর সৃষ্টির কেউই আল্লাহর কালাম উচ্চারণ করতে পারত না। এরপর ইবন কাসীর তিলাওয়াত সহজ করার মধ্যে গণ্য করেন নবী ﷺ-এর সেই বাণী, এই কুরআন সাতটি হরফে নাযিল হয়েছে। হাদীসটি সনদ ও শব্দভেদসহ আগেই উল্লেখ করেছেন বলে তিনি জানান।"
          }
        ]
      },
      {
        "h": {
          "en": "Memory, Meaning, or Both",
          "bn": "মুখস্থ, অর্থ, নাকি দুটোই"
        },
        "p": [
          {
            "en": "Easy for what, exactly? One reading places the ease in memory. Al-Qurtubi's first gloss is that We made it easy to memorise and help whoever wants to memorise it. Al-Baghawi reports Sa'id ibn Jubayr: We made it easy for memorising and reading, and nothing among the Books of Allah is recited in full from memory except the Qur'an; al-Qurtubi carries the same report. Ma'arif al-Qur'an adds that followers of earlier scriptures were not given to memorise their whole book word for word, while even young children memorise the whole Qur'an.",
            "bn": "ঠিক কীসের জন্য সহজ? একটি পাঠ সহজকে রাখে মুখস্থের মধ্যে। কুরতুবীর প্রথম ব্যাখ্যা: আমি একে মুখস্থ করার জন্য সহজ করেছি, আর যে মুখস্থ করতে চায় তাকে সাহায্য করি। বাগাভী সাঈদ ইবন জুবাইরের কথা উল্লেখ করেন: আমি একে মুখস্থ ও পাঠের জন্য সহজ করেছি। আল্লাহর কিতাবগুলোর মধ্যে কুরআন ছাড়া আর কোনোটি পুরোটা মুখস্থ থেকে পড়া হয় না। কুরতুবীও একই বর্ণনা এনেছেন। মাআরিফুল কুরআন যোগ করে, আগের কিতাবের অনুসারীরা নিজেদের পুরো কিতাব হুবহু মুখস্থ করার সুযোগ পায়নি, অথচ ছোট শিশুরাও পুরো কুরআন মুখস্থ করে ফেলে।"
          },
          {
            "en": "A second reading places it in understanding and admonition. At-Tabari reads the easing as being for whoever wants to remember, take the lesson and be admonished, and al-Baghawi's own gloss is so that one may remember and take the lesson by it. A third holds both together. Ibn Kathir says We made its wording easy and its meaning easy for whoever wants it; the Muyassar says wording for recitation and memorising, meanings for understanding and reflection; as-Sa'di divides it the same way. Ma'arif al-Qur'an says both senses of dhikr apply here equally.",
            "bn": "দ্বিতীয় পাঠ সহজকে রাখে বোঝা আর উপদেশ নেওয়ার মধ্যে। তাবারীর কাছে সহজ করা হয়েছে তার জন্য, যে স্মরণ করতে, শিক্ষা নিতে ও উপদেশ গ্রহণ করতে চায়। বাগাভীর নিজের ব্যাখ্যাও তাই: যাতে মানুষ এর দ্বারা স্মরণ করে আর শিক্ষা নেয়। তৃতীয় পাঠ দুটোকেই একসঙ্গে ধরে। ইবন কাসীর বলেন, আমি এর শব্দও সহজ করেছি, অর্থও সহজ করেছি, যে চায় তার জন্য। মুয়াসসার বলে, শব্দ তিলাওয়াত ও মুখস্থের জন্য, অর্থ বোঝা ও চিন্তার জন্য। সা'দীও একইভাবে ভাগ করেন। মাআরিফুল কুরআনের মতে যিকর শব্দের দুটো অর্থই এখানে সমানভাবে খাটে।"
          },
          {
            "en": "These are genuine readings of one phrase, held by the scholars named, and the sources do not settle among them; this article picks none. Al-Qurtubi also allows yassarna to mean We made it ready, from the Arab saying for a camel saddled for a journey, which the 54:40 article explains. What every reading shares is that the ease is offered to someone who wants it: the phrase for whoever wants it recurs in at-Tabari, Ibn Kathir and the Muyassar.",
            "bn": "এগুলো একই বাক্যাংশের প্রকৃত পাঠ, প্রত্যেকটির পেছনে নাম-উল্লেখিত আলেম আছেন। উৎসগুলো এদের কোনোটিকে চূড়ান্ত করেনি, এ প্রবন্ধও কোনোটি বেছে নিচ্ছে না। কুরতুবী আরও একটি অর্থের সুযোগ রাখেন: ইয়াসসারনা মানে আমি একে প্রস্তুত করে রেখেছি। এটি এসেছে সফরের জন্য উটের পিঠে জিন কষা নিয়ে আরবদের প্রচলিত কথা থেকে, যার ব্যাখ্যা ৫৪:৪০ আয়াতের প্রবন্ধে আছে। সব পাঠে একটি জিনিস এক: সহজটা দেওয়া হয়েছে তাকে, যে তা চায়। 'যে চায় তার জন্য' কথাটি তাবারী, ইবন কাসীর ও মুয়াসসার তিন জায়গাতেই ফিরে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Easy, but Not for Everything",
          "bn": "সহজ, তবে সবকিছুর জন্য নয়"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an draws a limit from the wording. The verb yassarna is qualified by lidh-dhikr, so the Qur'an has been made easy for memorising and for heeding its advice and warnings, from which a learned scholar and an unlearned person, young and old, can all benefit. That does not imply, it says, that deriving laws and rulings from the Qur'an, ijtihad and istinbat, is easy for everyone. That is a science with its own complex rules, which scholars spend years of their lives acquiring.",
            "bn": "মাআরিফুল কুরআন আয়াতের শব্দ থেকেই একটি সীমা টানে। ইয়াসসারনা ক্রিয়াটিকে বেঁধে দেওয়া হয়েছে লিয্‌যিকর দিয়ে। কাজেই কুরআন সহজ করা হয়েছে মুখস্থের জন্য, আর এর উপদেশ ও সতর্কবাণী মেনে নেওয়ার জন্য। এর উপকার আলেম ও সাধারণ মানুষ, ছোট ও বড়, সবাই পেতে পারেন। তবে মাআরিফুল কুরআনের কথায়, এর মানে এই নয় যে কুরআন থেকে বিধান বের করা, অর্থাৎ ইজতিহাদ ও ইস্তিম্বাত, সবার জন্য সহজ। সেটা আলাদা একটি শাস্ত্র, যার নিজস্ব জটিল নিয়ম আছে। আলেমরা তা আয়ত্ত করতে জীবনের বহু বছর ব্যয় করেন।"
          },
          {
            "en": "It calls it an error when people use this verse to pose as mujtahids without full knowledge of the Qur'an and its principles. As-Sa'di speaks to the breadth instead: the dhikr covers everything by which those who act take reminder, the lawful and the unlawful, commands and prohibitions, recompense, admonitions and lessons, sound beliefs and true reports. So knowledge of the Qur'an, by memory and by explanation, is in his words the easiest of sciences and the most exalted. One says what the easing does not promise; the other says how much the remembrance includes.",
            "bn": "যারা পূর্ণ জ্ঞান আর মূলনীতি আয়ত্ত না করেই এ আয়াতের জোরে নিজেকে মুজতাহিদ হিসেবে দাঁড় করাতে চায়, মাআরিফুল কুরআন তাদের এ কাজকে ভুল বলে। সা'দী কথা বলেন অন্য দিক থেকে, যিকরের ব্যাপ্তি নিয়ে। তাঁর মতে আমলকারীরা যা দিয়ে উপদেশ নেয়, তার সবই এর ভেতরে: হালাল-হারাম, আদেশ-নিষেধের বিধান, প্রতিদানের বিধান, উপদেশ ও শিক্ষা, উপকারী আকীদা আর সত্য সংবাদ। তাই তাঁর ভাষায় কুরআনের জ্ঞান, মুখস্থ হোক বা তাফসীর, সবচেয়ে সহজ শাস্ত্র এবং সবচেয়ে মর্যাদাপূর্ণও। একজন বলছেন সহজ করার প্রতিশ্রুতিতে কী নেই, অন্যজন বলছেন যিকরের মধ্যে কত কিছু আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Mudhdhakir Corrected to Muddakir",
          "bn": "মুয্‌যাকির নয়, মুদ্দাকির"
        },
        "p": [
          {
            "en": "The last word, muddakir, is built on dhikr. Al-Qurtubi names its pattern when he says Allah eased the memorising of His Book so that this community would remember what is in it, yafta'ilu adh-dhikr, taking on remembrance in the form called ifti'al. Ifti'al, he explains, is that the thing takes effect in them until it becomes like their very self. Ibn Kathir's abridged English commentary, at the same question in 54:15, adds two reports from 'Abdullah ibn Mas'ud (RA) about how the word is pronounced.",
            "bn": "শেষ শব্দ মুদ্দাকির গড়ে উঠেছে যিকর থেকে। কুরতুবী এর গঠনরীতির নাম বলে দেন। তাঁর কথায়, আল্লাহ এই উম্মতের জন্য তাঁর কিতাব মুখস্থ করা সহজ করেছেন, যাতে তারা এর ভেতরের কথা স্মরণ রাখে, ইয়াফতাইলুয যিকর, অর্থাৎ ইফতিআল ছাঁচে স্মরণকে ধারণ করে। তিনি বোঝান, ইফতিআল মানে জিনিসটা তাদের ভেতরে এমনভাবে কাজ করে যে তা যেন তাদের সত্তারই অংশ হয়ে যায়। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ৫৪:১৫ আয়াতের একই প্রশ্নের কাছে শব্দটির উচ্চারণ নিয়ে আবদুল্লাহ ইবন মাসউদ (রাঃ) থেকে দুটি বর্ণনা যোগ করে।"
          },
          {
            "en": "One is from Imam Ahmad; the other, he says, al-Bukhari collected. Al-Bukhari records it as 4874: “Narrated 'Abdullah: I recited before the Prophet ﷺ 'Fahal-min-Mudhdhakir'. The Prophet ﷺ said, 'It is Fahal-min Muddakir.'” It is in Sahih al-Bukhari, and al-Bukhari's inclusion is its grading; Ibn Kathir gives none. The report shows the word passed on by ear and corrected letter by letter: a doubled dhal was set aside for a doubled dal. The Book made easy was taught with exactness.",
            "bn": "একটি ইমাম আহমাদের, অন্যটি, তাঁর ভাষায়, বুখারী সংকলন করেছেন। বুখারীতে এটি ৪৮৭৪ নম্বরে আছে: “আবদুল্লাহ বর্ণনা করেন, আমি নবী ﷺ-এর সামনে পড়লাম, ফাহাল মিম মুয্‌যাকির। নবী ﷺ বললেন, ফাহাল মিম মুদ্দাকির।” হাদীসটি সহীহ বুখারীর, আর বুখারীর সংকলনে স্থান পাওয়াই এর মান। ইবন কাসীর এখানে আলাদা কোনো মান উল্লেখ করেননি। বর্ণনাটি দেখায়, শব্দটি কানে শুনে শুনে পৌঁছেছে, আর অক্ষর ধরে ধরে শুধরে দেওয়া হয়েছে। তাশদীদযুক্ত 'যাল' বাদ দিয়ে রাখা হয়েছে তাশদীদযুক্ত 'দাল'। যে কিতাব সহজ করা হয়েছে, তা শেখানো হয়েছে নিখুঁতভাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Answers to Fa-hal",
          "bn": "ফাহাল প্রশ্নের জবাব"
        },
        "p": [
          {
            "en": "Fa-hal min muddakir names nobody, and the commentators fill the empty place differently. At-Tabari: is there anyone who takes the lesson and is admonished, who remembers and draws the lesson from the lessons and reminders in it? He records Qatadah, by two chains: is there any seeker of good, that he may be helped in it? And Matar: any seeker of knowledge, that he may be helped? He calls that close in meaning to his own, but keeps his wording because it is the more prevalent meaning of the verse on its surface.",
            "bn": "ফাহাল মিম মুদ্দাকির কারও নাম বলে না, আর তাফসীরকারেরা এই ফাঁকা জায়গাটা ভরেন ভিন্ন ভিন্নভাবে। তাবারীর কাছে প্রশ্নটা হলো: এমন কেউ আছে কি, যে শিক্ষা নেয় ও উপদেশ গ্রহণ করে, এতে যত শিক্ষা আর উপদেশ আছে তা স্মরণ করে শিক্ষা নেয়? তিনি দুই সনদে কাতাদার কথা আনেন: কল্যাণের কোনো অন্বেষী আছে কি, যাকে এতে সাহায্য করা হবে? আর মাতারের কথা: জ্ঞানের কোনো অন্বেষী আছে কি, যাকে সাহায্য করা হবে? তাবারী বলেন, এটি তাঁর ব্যাখ্যার কাছাকাছি অর্থই। তবু নিজের ভাষাটাই রাখেন, কারণ আয়াতের বাহ্য অর্থে সেটাই বেশি প্রবল।"
          },
          {
            "en": "Ibn Kathir: is there anyone who remembers by this Qur'an, whose memorising and meaning Allah has made easy? He quotes Muhammad ibn Ka'b al-Qurazi: is there anyone who refrains from acts of disobedience? He also gives Matar al-Warraq's seeker of knowledge, noting that al-Bukhari cites it without a chain in decisive form. Al-Qurtubi's own gloss is a reader who recites it, and he cites Abu Bakr al-Warraq and Ibn Shawdhab for the seeker of good and knowledge. Al-Baghawi: a person admonished by its admonitions. These emphases differ, and this article chooses none.",
            "bn": "ইবন কাসীরের কাছে: এই কুরআন দিয়ে স্মরণ করার কেউ আছে কি, যার মুখস্থ ও অর্থ আল্লাহ সহজ করে দিয়েছেন? তিনি মুহাম্মাদ ইবন কা'ব আল-কুরাযীর কথা আনেন: গুনাহ থেকে বিরত থাকার কেউ আছে কি? মাতার আল-ওয়াররাকের জ্ঞান-অন্বেষীর কথাও আনেন, আর জানান যে বুখারী তা সনদ ছাড়া দৃঢ় ভাষায় উল্লেখ করেছেন। কুরতুবীর নিজের ব্যাখ্যা: এমন পাঠক, যে তা পড়ে। কল্যাণ ও জ্ঞানের অন্বেষীর কথাটি তিনি আবু বকর আল-ওয়াররাক ও ইবন শাওযাবের নামে আনেন। বাগাভীর কাছে: যে এর উপদেশে উপদেশ গ্রহণ করে। ঝোঁকগুলো আলাদা, আর এ প্রবন্ধ এদের কোনোটিকে বেছে নিচ্ছে না।"
          },
          {
            "en": "As-Sa'di reads the question as an invitation: by fa-hal min muddakir Allah calls His servants to turn towards the Book and take reminder from it, and whoever turns towards it has what he seeks made easy. Beyond the reports on the word's pronunciation and Ibn Kathir's pointer to the seven ahruf, none of the commentaries consulted for this verse attaches a hadith to it, so the article cites no other narration.",
            "bn": "সা'দী প্রশ্নটিকে পড়েন আমন্ত্রণ হিসেবে। তাঁর মতে ফাহাল মিম মুদ্দাকির বলে আল্লাহ বান্দাদের ডাকছেন কিতাবের দিকে মনোযোগ দিতে আর তা থেকে উপদেশ নিতে। যে এর দিকে এগিয়ে আসে, আল্লাহ তার চাওয়াটা সহজ করে দেন। শব্দের উচ্চারণ নিয়ে ওই বর্ণনাগুলো আর সাতটি হরফের দিকে ইবন কাসীরের ইঙ্গিত ছাড়া, এ আয়াতের জন্য দেখা তাফসীরগুলোর কোনোটিই আয়াতের সঙ্গে কোনো হাদীস জুড়ে দেয়নি। তাই এ প্রবন্ধ আর কোনো বর্ণনা উদ্ধৃত করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Beginning at the First Refrain",
          "bn": "প্রথম ধ্রুবপদ থেকে শুরু"
        },
        "p": [
          {
            "en": "The line first sounds after a sign that was seen and then left behind, and it moves the same question onto a Book anyone can carry. The first answer it asks for is small: begin. Qatadah and Matar read the question as help offered to a seeker, and as-Sa'di promises ease to whoever turns towards the Book. Learn a short passage properly, and recite it to someone who can correct you, as the Prophet ﷺ corrected a single letter in Ibn Mas'ud's (RA) recitation.",
            "bn": "পঙক্তিটি প্রথম বাজে এমন এক নিদর্শনের পরে, যা চোখে দেখা হয়েছিল, তারপর পেছনে পড়ে ছিল। আর সেই একই প্রশ্নকে তা তুলে দেয় এমন এক কিতাবের ওপর, যা যে-কেউ বুকে বহন করতে পারে। প্রথম যে জবাবটি সে চায়, তা ছোট: শুরু করুন। কাতাদা ও মাতার প্রশ্নটিকে পড়েন অন্বেষীর জন্য সাহায্যের প্রস্তাব হিসেবে। সা'দী আশ্বাস দেন, যে কিতাবের দিকে এগোয় তার জন্য সহজ হবে। ছোট একটি অংশ ঠিকভাবে শিখুন। তারপর এমন কাউকে শোনান, যিনি ভুল ধরিয়ে দিতে পারেন, যেমন নবী ﷺ ইবন মাসউদ (রাঃ)-এর তিলাওয়াতে একটি অক্ষর শুধরে দিয়েছিলেন।"
          },
          {
            "en": "Then keep Ma'arif al-Qur'an's limit in view: the Book is easy to remember and to heed, and rulings are taken from those trained to derive them. Let al-Qurazi's reading do its work too, so that a verse you hold stops something you were about to do. The surah asks its question four times. This first time, it comes straight after the Ark, and the answer is given by what a listener starts doing tomorrow.",
            "bn": "সঙ্গে মাআরিফুল কুরআনের সীমাটাও মনে রাখুন। কিতাবটি স্মরণ রাখা আর মেনে চলার জন্য সহজ, কিন্তু বিধান নিতে হয় তাঁদের কাছ থেকে, যাঁরা তা বের করার যোগ্যতা অর্জন করেছেন। কুরাযীর পাঠটিকেও কাজ করতে দিন। মুখস্থ কোনো আয়াত যেন এমন কিছু থেকে আপনাকে থামিয়ে দেয়, যা আপনি করতে যাচ্ছিলেন। সূরায় প্রশ্নটি আসে চারটি জায়গায়। প্রথমবার তা আসে নৌকার কাহিনির ঠিক পরে। আর এর জবাব হয় সেই কাজে, যা একজন শ্রোতা কাল থেকে শুরু করেন।"
          }
        ]
      }
    ]
  },
  "54:19": {
    "sections": [
      {
        "h": {
          "en": "Where the Refrain Is Answered",
          "bn": "প্রশ্নের জবাব যেখানে"
        },
        "p": [
          {
            "en": "Verse 54:18 opens with kadhdhabat 'Ad, 'Ad denied, and at once asks fa-kayfa kana 'adhabi wa nudhur: so how were My punishment and My warnings? The next words are the answer, and they begin with an emphatic particle: inna arsalna 'alayhim, indeed We sent upon them. At-Tabari supplies the moment. We sent upon 'Ad, he paraphrases, when they persisted in their transgression and in their disbelief in Allah. The verse names no messenger and retells no preaching; it goes from the denial straight to the wind.",
            "bn": "৫৪:১৮ আয়াত শুরু হয় কাযযাবাত ‘আদ দিয়ে: ‘আদ জাতি অস্বীকার করল। সঙ্গে সঙ্গে প্রশ্ন আসে, ফাকাইফা কানা ‘আযাবী ওয়া নুযুর: তাহলে কেমন ছিল আমার শাস্তি আর আমার সতর্কবাণী? পরের কথাগুলোই জবাব, আর জবাবের শুরু জোর দেওয়ার একটি শব্দে: ইন্না আরসালনা ‘আলাইহিম, নিশ্চয়ই আমি তাদের উপর পাঠিয়েছিলাম। কখন পাঠানো হলো, তাবারী তা জানিয়ে দেন। তাঁর ব্যাখ্যায়, ‘আদ যখন সীমালঙ্ঘনে আর আল্লাহকে অস্বীকারে লেগেই রইল, তখন আমি তাদের উপর পাঠালাম। আয়াতে কোনো রাসূলের নাম নেই, দাওয়াতের কাহিনিও নেই। অস্বীকারের কথা থেকে আয়াত সোজা চলে যায় বাতাসে।"
          },
          {
            "en": "Ma'arif al-Qur'an, commenting on the passage as a whole, explains why the telling is so brief. The stories of these nations are recounted in detail on several occasions in the Qur'an, it says, and here they have been condensed. It counts five nations in this stretch of the surah and calls them the strongest and most resourceful, so that the passage shows how such powers were brought down. After each comes the question of how the punishment and the warnings were, and for 'Ad the answer is this single verse of nine words, followed by 54:20.",
            "bn": "মাআরিফুল কুরআন পুরো অংশটি একসঙ্গে আলোচনা করে, আর বলে দেয় বর্ণনা এত সংক্ষিপ্ত কেন। এসব জাতির কাহিনি কুরআনে কয়েক জায়গায় বিস্তারিত এসেছে, এখানে সেগুলোকে গুটিয়ে আনা হয়েছে। সূরার এ অংশে মাআরিফুল কুরআন পাঁচটি জাতির কথা গোনে, আর বলে এরা ছিল সবচেয়ে শক্তিশালী, সবচেয়ে সম্পদশালী। অংশটির কাজ দেখানো, এমন শক্তিগুলো কীভাবে ধসে পড়েছিল। প্রত্যেক জাতির পরে আসে একই প্রশ্ন, কেমন ছিল শাস্তি আর সতর্কবাণী। ‘আদের বেলায় জবাব এই একটি আয়াত, মাত্র নয়টি শব্দের, আর তার পরে ৫৪:২০।"
          }
        ]
      },
      {
        "h": {
          "en": "Cold, Shrieking, Hard-Blowing",
          "bn": "হিম, তীক্ষ্ণ শব্দ, প্রবল ঝাপটা"
        },
        "p": [
          {
            "en": "Rihan sarsaran: a sarsar wind. At-Tabari's own gloss gathers three qualities into one phrase: a wind severe in its blast, in cold, whose sound has a shriek, sarir. The name, he says, is taken from the force of the sound of its blowing, heard as though someone were saying sarr, and the doubled form is built like kubkibu from kubbu. His reports then lean to the cold. Ibn 'Abbas, Qatada through two chains, and ad-Dahhak all say cold. Sufyan says severe, and adds that the sarsar is the cold one; Ibn Zayd says severe.",
            "bn": "রীহান সারসারান: সারসার বাতাস। তাবারী নিজের ব্যাখ্যায় তিনটি গুণ একটি বাক্যে বেঁধে দেন: এমন বাতাস, যার ঝাপটা প্রচণ্ড, যাতে আছে শীত, আর যার শব্দে আছে তীক্ষ্ণ চিৎকার, সারীর। তিনি বলেন, নামটি এসেছে বাতাস জোরে বইলে তার যে আওয়াজ শোনা যায় তা থেকে, যেন কেউ বলছে ‘সার্‌’। দ্বিগুণ রূপটা গড়া হয়েছে কুব্বূ থেকে কুবকিবূ যেভাবে গড়া হয়েছে, সেভাবে। এরপর তাঁর বর্ণনাগুলো ঝুঁকে পড়ে শীতের দিকে। ইবন আব্বাস (রাঃ), দুই সূত্রে কাতাদা, আর দাহহাক, সবাই বলেন ঠান্ডা। সুফইয়ান বলেন প্রচণ্ড, সঙ্গে যোগ করেন যে সারসার মানে ঠান্ডা বাতাস। ইবন যায়দ বলেন প্রচণ্ড।"
          },
          {
            "en": "The other commentators divide the same way. Ibn Kathir: the cold one, intensely cold, which the English abridgement of his tafsir renders bitterly cold and furious. Al-Muyassar: intensely cold. Al-Baghawi: hard-blowing. As-Sa'di: extremely severe. Al-Qurtubi gives intensely cold from Qatada and ad-Dahhak, adds under it is said that it means loud, and then sends the reader back to Ha Mim as-Sajda, the surah also called Fussilat, where the same two words stand in 41:16. His fuller list of voices on the word belongs to that verse, and is not repeated here.",
            "bn": "বাকি তাফসীরকারেরাও একইভাবে ভাগ হয়ে যান। ইবন কাসীর বলেন, ঠান্ডা বাতাস, তীব্র ঠান্ডা। তাঁর তাফসীরের ইংরেজি সংক্ষেপ একে বলেছে কনকনে ঠান্ডা আর উন্মত্ত। মুয়াসসার বলে, তীব্র ঠান্ডা। বাগাভী বলেন, প্রবল বেগে বয়ে যাওয়া। সা'দী বলেন, অত্যন্ত প্রচণ্ড। কুরতুবী কাতাদা আর দাহহাক থেকে আনেন তীব্র ঠান্ডার অর্থ, ‘বলা হয়’ বলে যোগ করেন উচ্চ আওয়াজের অর্থ। তারপর পাঠককে ফিরিয়ে দেন হা-মীম আস-সাজদার দিকে, যে সূরার আরেক নাম ফুসসিলাত। সেখানে ৪১:১৬ আয়াতে এই দুটি শব্দই আছে। শব্দটি নিয়ে তাঁর দীর্ঘ তালিকা সে আয়াতেরই বিষয়, এখানে তা আর বলা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Nahs as Noun or Adjective",
          "bn": "নাহস: সম্বন্ধপদ, নাকি বিশেষণ"
        },
        "p": [
          {
            "en": "Fi yawmi nahsin: the two words are joined as a construct, a day of nahs, not a noun followed by its adjective. At-Tabari glosses the phrase as a day of evil and ill omen for them, and says the people of interpretation spoke in the same way. Qatada, through Ma'mar, defines nahs as shu'm, ill omen. Ibn Zayd defines it as sharr, evil, and reads the phrase as a day of evil. Al-Muyassar keeps the construct and the sense: a day of ill omen, continuing upon them with punishment and destruction.",
            "bn": "ফী ইয়াওমি নাহসিন: শব্দ দুটি সম্বন্ধপদে জোড়া, মানে নাহসের দিন। এখানে বিশেষ্যের পরে বিশেষণ বসেনি। তাবারী এর ব্যাখ্যা দেন, তাদের জন্য অমঙ্গল আর অশুভের দিন। তিনি জানান, ব্যাখ্যাকারেরা এভাবেই বলেছেন। মা‘মারের সূত্রে কাতাদা নাহসের অর্থ করেন শু’ম, অর্থাৎ অশুভ। ইবন যায়দ এর অর্থ করেন শার্‌র, অমঙ্গল, আর পুরো কথাটা পড়েন অমঙ্গলের দিন হিসেবে। মুয়াসসারও সম্বন্ধপদ আর অর্থ দুটোই রাখে: অশুভের এক দিন, যা শাস্তি আর ধ্বংস নিয়ে তাদের উপর চলতেই থাকল।"
          },
          {
            "en": "Others took nahs to mean severe. At-Tabari reports that Ibn 'Abbas glossed the phrase as severe days, and ad-Dahhak as a severe day, and he follows the grammar through. Whoever reads it so makes the word a description of the day, and then the recitation would have to be yawmin nahisin, with tanwin on the day and kasra on the ha, as in fi ayyamin nahisat in 41:16. He knows of no one who recited it that way in this place, he says, though the reports suggest it was once a reading. Al-Qurtubi names one: Harun al-A'war recited nahis, with kasra on the ha.",
            "bn": "কেউ কেউ নাহসের অর্থ ধরেছেন প্রচণ্ড। তাবারী জানান, ইবন আব্বাস (রাঃ) এর অর্থ করেছেন প্রচণ্ড দিনগুলো, আর দাহহাক বলেছেন প্রচণ্ড দিন। তাবারী এ অর্থের ব্যাকরণটা শেষ পর্যন্ত টেনে দেখান। এভাবে পড়লে শব্দটা হয়ে যায় দিনের বিশেষণ। তখন পাঠ হওয়া উচিত ইয়াওমিন নাহিসিন, দিন শব্দে তানবীন আর হা অক্ষরে যের দিয়ে, যেমন ৪১:১৬ আয়াতে আছে ফী আইয়ামিন নাহিসাত। তিনি বলেন, এ জায়গায় কেউ এভাবে পড়েছেন বলে তাঁর জানা নেই। তবে বর্ণনাগুলো ইঙ্গিত দেয় যে একসময় এমন পাঠ ছিল। কুরতুবী একজনের নামও বলেন: হারূন আল-আ‘ওয়ার হা অক্ষরে যের দিয়ে নাহিস পড়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Misfortune It Was",
          "bn": "দুর্ভাগ্যটা ছিল কার"
        },
        "p": [
          {
            "en": "Several glosses fix the misfortune to its target. Ibn Kathir reads fi yawmi nahsin as a day of ill omen 'alayhim, against them, and names ad-Dahhak, Qatada and as-Suddi for that reading. Al-Qurtubi writes a day that was ill-omened upon them. As-Sa'di has a day severe in punishment and wretchedness upon them, and al-Muyassar a day continuing upon them with punishment and destruction. The verse itself has already aimed the wind with arsalna 'alayhim, We sent upon them, and the glosses keep the day aimed in the same direction.",
            "bn": "কয়েকটি ব্যাখ্যা দুর্ভাগ্যকে তার লক্ষ্যের সঙ্গে বেঁধে দেয়। ইবন কাসীর ফী ইয়াওমি নাহসিন পড়েন এভাবে: ‘আলাইহিম, তাদের বিরুদ্ধে অশুভ এক দিন। এ অর্থের জন্য তিনি দাহহাক, কাতাদা আর সুদ্দীর নাম বলেন। কুরতুবী লেখেন, এমন দিন যা তাদের উপর অশুভ হয়ে নেমেছিল। সা'দীর ভাষায়, তাদের উপর শাস্তি আর দুর্দশায় কঠিন এক দিন। মুয়াসসার বলে, শাস্তি আর ধ্বংস নিয়ে তাদের উপর চলতে থাকা দিন। আয়াত নিজেই আরসালনা ‘আলাইহিম বলে বাতাসকে তাদের দিকে তাক করেছে। ব্যাখ্যাগুলো দিনটিকেও সেই একই দিকে তাক করে রাখে।"
          },
          {
            "en": "Al-Qurtubi also reports a different angle from Ibn 'Abbas: a day on which they used to draw an ill omen, kanu yatasha'amuna bihi. On that reading it was the people themselves who held the day to be unlucky. Al-Qurtubi gives the report in one line and builds nothing on it, and nothing is built on it here. What the glosses consulted here share is narrower and plainer. The ill of that day is described as 'Ad's, it fell on them, and none of these glosses on the phrase makes it a property of the day for everyone.",
            "bn": "কুরতুবী ইবন আব্বাস (রাঃ) থেকে আরেকটি দৃষ্টিকোণও আনেন: এমন দিন, যাকে তারা অশুভ মনে করত, কানূ ইয়াতাশাআমূনা বিহী। এ ব্যাখ্যায় দিনটাকে অপয়া ভাবত ওই লোকেরা নিজেরাই। কুরতুবী বর্ণনাটি একটিমাত্র লাইনে দেন, এর উপর কিছু দাঁড় করান না। এখানেও এর উপর কিছু দাঁড় করানো হলো না। যেসব ব্যাখ্যা হাতে এসেছে, সেগুলোর মিল আরও সরল জায়গায়। সেদিনের অমঙ্গলকে বলা হয়েছে ‘আদেরই, তা নেমেছিল তাদেরই উপর। এ ব্যাখ্যাগুলোর কোনোটিই কথাটাকে সবার জন্য দিনের কোনো স্থায়ী গুণ বানায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Wednesday Reports, Weighed",
          "bn": "বুধবারের বর্ণনাগুলো যাচাই"
        },
        "p": [
          {
            "en": "Two of the commentators consulted here carry a report naming the day. Al-Qurtubi quotes az-Zajjaj: it is said, on a Wednesday. He then quotes Ibn 'Abbas: it was the last Wednesday of the month, and it wiped out their young and their old. Al-Baghawi gives the same detail under it is said: that was on a Wednesday at the end of the month. None of these lines comes with a chain in the text consulted, and the verse itself names no weekday. Here they are reported as what these scholars recorded, and no more.",
            "bn": "যেসব তাফসীর আনা হয়েছে, তার দুটিতে দিনটির নাম নিয়ে একটি বর্ণনা আছে। কুরতুবী যাজ্জাজ থেকে উদ্ধৃত করেন: বলা হয়, দিনটি ছিল বুধবার। তারপর ইবন আব্বাস (রাঃ) থেকে আনেন: সেটা ছিল মাসের শেষ বুধবার, আর তা তাদের ছোট-বড় সবাইকে শেষ করে দিয়েছিল। বাগাভী ‘বলা হয়’ বলে একই কথা আনেন: সেটা ছিল মাসের শেষে এক বুধবার। যে পাঠ হাতে এসেছে, তাতে এ কথাগুলোর কোনোটির সঙ্গে সনদ নেই। আয়াত নিজেও সপ্তাহের কোনো বারের নাম বলে না। এখানে কথাগুলো শুধু এই আলেমদের লিখে রাখা বর্ণনা হিসেবেই উল্লেখ করা হলো।"
          },
          {
            "en": "Al-Qurtubi then raises an objection against himself. If Wednesday is a day of continuous ill omen, how can prayer be answered on it, when it has come that the Prophet ﷺ was answered on it between Zuhr and 'Asr, in a hadith of Jabir that he says he gave under al-Baqara? His answer rests on a report that, he says, Masruq narrates from the Prophet ﷺ, ending with the words that Wednesday is a day of continuous ill omen. It is known, he argues, that this was not meant as ill-omened for the righteous, only for the wicked and the corrupt.",
            "bn": "এরপর কুরতুবী নিজেই নিজের বিরুদ্ধে একটি আপত্তি তোলেন। বুধবার যদি একটানা অশুভের দিন হয়, তাহলে সেদিন দোয়া কবুল হয় কী করে? বর্ণনায় তো এসেছে, জোহর আর আসরের মাঝে সেদিন নবী ﷺ-এর দোয়া কবুল হয়েছিল। এ বিষয়ে জাবির (রাঃ)-এর হাদিস তিনি সূরা বাকারায় এনেছেন বলে জানান। জবাবে তিনি নির্ভর করেন এমন এক বর্ণনার উপর, যা তাঁর কথায় মাসরূক নবী ﷺ থেকে বর্ণনা করেছেন। তার শেষ কথা হলো, বুধবার একটানা অশুভের দিন। কুরতুবীর যুক্তি, জানা কথা যে এর মানে নেককারদের জন্য অশুভ নয়, অশুভ কেবল পাপাচারী আর ফাসাদ সৃষ্টিকারীদের জন্য।"
          },
          {
            "en": "He compares the ill-omened days named in the Qur'an, which were so for the disbelievers among 'Ad and not for their prophet and the believers with him. The wrongdoer, he suggests, may be given respite from the start of the day until the sun passes its height, and if the day wanes and he has made no return, the prayer of the person he wronged is answered against him. Neither the Jabir report nor the Masruq report appears in the text consulted with a collection or a grading, and neither could be confirmed here. So neither is quoted as hadith, and no rule about any weekday is drawn from them.",
            "bn": "তিনি তুলনা টানেন কুরআনে উল্লেখ করা অশুভ দিনগুলোর সঙ্গে। সেগুলো অশুভ ছিল ‘আদের কাফেরদের জন্য, তাদের নবী আর তাঁর সঙ্গী মুমিনদের জন্য নয়। তাঁর ধারণা, জালিমকে হয়তো দিনের শুরু থেকে সূর্য মাথার উপর থেকে হেলে পড়া পর্যন্ত অবকাশ দেওয়া হয়। তারপর দিন গড়িয়ে যায়, আর সে যদি না ফেরে, তবে মজলুমের দোয়া তার বিরুদ্ধে কবুল হয়। জাবির (রাঃ)-এর বর্ণনা বা মাসরূকের বর্ণনা, কোনোটিই হাতে আসা পাঠে কোনো হাদিসগ্রন্থের নাম বা মানের উল্লেখসহ আসেনি। এখানে কোনোটিকে যাচাই করাও যায়নি। তাই কোনোটিকেই হাদিস হিসেবে উদ্ধৃত করা হলো না, আর এগুলো থেকে সপ্তাহের কোনো বার নিয়ে কোনো বিধানও টানা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Lasting, Bitter, or Tightly Twisted",
          "bn": "স্থায়ী, তিক্ত, নাকি শক্ত পাকানো"
        },
        "p": [
          {
            "en": "Mustamirr closes the verse, and the commentators hear three things in it. The first is continuance. Ibn Kathir: its ill omen and destruction continued upon them, because it was a day on which their punishment in this world was joined to the punishment of the next. At-Tabari: a day in which trial and punishment continued with them until it brought them to Jahannam, and he quotes Qatada: it continues with them to the Fire of Jahannam. Al-Qurtubi: lasting in its ill omen, continuing upon them until destruction, and, it is said, until the Fire.",
            "bn": "আয়াতের শেষ শব্দ মুসতামির্‌র। তাফসীরকারেরা এতে তিনটি অর্থ শোনেন। প্রথমটি হলো চলতে থাকা। ইবন কাসীর বলেন, এর অশুভ আর ধ্বংস তাদের উপর চলতেই থাকল, কারণ সেদিন তাদের দুনিয়ার শাস্তি গিয়ে মিলেছিল আখিরাতের শাস্তির সঙ্গে। তাবারী বলেন, এমন দিন, যেদিন বিপদ আর শাস্তি তাদের সঙ্গে লেগে থেকে শেষে তাদের জাহান্নামে পৌঁছে দিল। তিনি কাতাদার কথাও আনেন: তা তাদের সঙ্গে চলতে থাকে জাহান্নামের আগুন পর্যন্ত। কুরতুবী বলেন, অশুভ হয়ে টিকে থাকা দিন, যা ধ্বংস পর্যন্ত তাদের উপর চলল। আর বলা হয়, আগুন পর্যন্ত।"
          },
          {
            "en": "Two commentators keep the continuance on earth instead. As-Sa'di says it continued upon them for seven nights and eight days in succession, in words that are those of 69:7. Al-Baghawi has severe and lasting in its ill omen, continuing upon them until it left none of them without destroying him. Ibn Kathir's English abridgement keeps his point that the torment of that day continued into the Hereafter. So the word is read both as a stretch of days and as a line that runs past death, and the commentators set the two side by side without quarrel.",
            "bn": "দুজন তাফসীরকার এই চলতে থাকাকে দুনিয়ার ভেতরেই রাখেন। সা'দী বলেন, তা তাদের উপর চলেছিল টানা সাতটি রাত আর আটটি দিন। কথাগুলো হুবহু ৬৯:৭ আয়াতের। বাগাভী বলেন, প্রচণ্ড, অশুভে স্থায়ী, তাদের উপর চলতেই থাকল, শেষে তাদের একজনকেও রেহাই দিল না, সবাইকে ধ্বংস করল। ইবন কাসীরের তাফসীরের ইংরেজি সংক্ষেপেও তাঁর কথাটি আছে, সেদিনের শাস্তি আখিরাত পর্যন্ত গড়িয়েছিল। ফলে শব্দটিকে একদিকে পড়া হয় কয়েক দিনের মেয়াদ হিসেবে, অন্যদিকে মৃত্যু পেরিয়ে চলা এক রেখা হিসেবে। তাফসীরকারেরা দুটোকে পাশাপাশি রাখেন, বিরোধ করেন না।"
          },
          {
            "en": "The second sense is bitterness. Al-Qurtubi reports ad-Dahhak: it was bitter, murr, upon them; and al-Kisa'i reported that some took the word from bitterness, since a thing is called bitter when the soul hates it. Al-Qurtubi recalls the command fa-dhuqu, so taste, because what is tasted may be bitter. The third sense he gives under it is said: from mirra, strength, a day firm in its ill omen, like something so tightly twisted that it cannot be unpicked. He lists all three readings and does not choose between them.",
            "bn": "দ্বিতীয় অর্থ তিক্ততা। কুরতুবী দাহহাকের কথা আনেন: দিনটি ছিল তাদের উপর তিক্ত, মুর্‌র। কিসাঈ জানিয়েছেন, কেউ কেউ শব্দটিকে তিক্ততা থেকে নিয়েছেন। মন যা অপছন্দ করে, তাকেই তো তিক্ত বলা হয়। এখানে কুরতুবী মনে করিয়ে দেন ফাযূকূ, অর্থাৎ ‘তবে স্বাদ নাও’ কথাটি, কারণ যা চাখা হয় তা তিক্তও হতে পারে। তৃতীয় অর্থ তিনি আনেন ‘বলা হয়’ বলে: মিররা থেকে, যার মানে শক্তি। অর্থাৎ অশুভে পাকাপোক্ত এক দিন, এমন শক্ত করে পাকানো দড়ির মতো, যার পাক খোলা যায় না। তিনটি ব্যাখ্যাই তিনি তালিকায় রাখেন, কোনোটিকে বেছে নেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Licensing Nothing for Today",
          "bn": "আজকের জন্য কোনো ছাড়পত্র নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks only of what it names: a wind sent upon 'Ad, a people who, in 54:18, denied. It licenses nothing against any living person or community. It gives nobody standing to call a storm that strikes people today a punishment upon them, to identify any present nation, tribe or place as 'Ad, or to declare a weekday or a date cursed. The Wednesday reports remain reports, attributed to those who gave them, and nothing in this article rests on them.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত ঠিক ততটুকুই বলে, যতটুকু তার ভাষায় আছে: ‘আদ জাতির উপর পাঠানো এক বাতাসের কথা, যে জাতি ৫৪:১৮ আয়াতে অস্বীকার করেছিল। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না। আজ কোনো ঝড় কারও উপর এলে তাকে তাদের শাস্তি বলে ঘোষণা করার অধিকার এ আয়াত কাউকে দেয় না। বর্তমানের কোনো জাতি, গোত্র বা জায়গাকে ‘আদ বলে চিহ্নিত করার অধিকারও দেয় না। সপ্তাহের কোনো বার বা কোনো তারিখকে অভিশপ্ত বলারও না। বুধবারের বর্ণনাগুলো বর্ণনাই থেকে যায়, যাঁরা বলেছেন তাঁদের নামে। এ লেখার কোনো কথা সেগুলোর উপর দাঁড়িয়ে নেই।"
          },
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith that could be confirmed, and none gives an occasion of revelation. The two narrations al-Qurtubi mentions are left aside for the reason given above. The verse's own neighbours carry the rest of the scene: 54:20 shows the wind pulling people out as though they were uprooted palm trunks, and 54:21 repeats the question of 54:18. Those verses have their own work, and they are only pointed to here, so that this verse can be read for its own words.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর আনা হয়েছে, তার কোনোটিই এমন হাদিস যুক্ত করেনি যা যাচাই করা গেছে। কোনোটি নাজিলের প্রেক্ষাপটও দেয়নি। কুরতুবীর উল্লেখ করা বর্ণনা দুটি আগে বলা কারণেই বাদ রাখা হলো। দৃশ্যের বাকিটা বহন করে পাশের আয়াতগুলো। ৫৪:২০ আয়াত দেখায়, বাতাস মানুষকে উপড়ে তুলছে, যেন তারা শিকড়সুদ্ধ উপড়ানো খেজুর গাছের কাণ্ড। আর ৫৪:২১ আয়াতে ফিরে আসে ৫৪:১৮ আয়াতের প্রশ্ন। ওই আয়াতগুলোর নিজস্ব কাজ আছে। এখানে শুধু সেগুলোর দিকে ইঙ্গিত করা হলো, যাতে এই আয়াতকে তার নিজের শব্দ দিয়েই পড়া যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Turned Back",
          "bn": "যে শব্দ ফিরে এল"
        },
        "p": [
          {
            "en": "One echo is worth noticing in the text itself. The same word, mustamirr, ends 54:2, where those who turn away from a sign say sihrun mustamirr, magic that is mustamirr. In the surah's opening the deniers apply the word to the signs; in 54:19 it is applied to the day that fell on a people who denied. The commentaries consulted for this verse do not draw that link, and it is offered here only as a reader's observation from the wording, not as anyone's tafsir.",
            "bn": "কুরআনের ভাষাতেই একটি প্রতিধ্বনি চোখে পড়ার মতো। এই মুসতামির্‌র শব্দটিই আছে ৫৪:২ আয়াতের শেষে। সেখানে যারা নিদর্শন থেকে মুখ ফিরিয়ে নেয়, তারা বলে সিহরুন মুসতামির্‌র, এ তো মুসতামির্‌র জাদু। সূরার শুরুতে অস্বীকারকারীরা শব্দটা লাগায় নিদর্শনের গায়ে। আর ৫৪:১৯ আয়াতে শব্দটা বসেছে সেই দিনের গায়ে, যা নেমে এসেছিল এক অস্বীকারকারী জাতির উপর। এ আয়াতের জন্য আনা তাফসীরগুলো এ যোগসূত্র টানেনি। এখানে কথাটা কেবল শব্দ দেখে এক পাঠকের পর্যবেক্ষণ, কারও তাফসীর নয়।"
          },
          {
            "en": "What the verse leaves the reader is not a calendar to fear but a question about consequences. Those who read mustamirr as continuance trace the same line: what began in this world did not stop at its edge. And in every gloss consulted here, the ill of that day belongs to a people who had denied. A reader who stops blaming dates and asks instead what he or she is setting in motion today, and whether it will taste bitter or sweet as it runs on, has turned the refrain's question toward the right person.",
            "bn": "আয়াত পাঠকের হাতে ভয় পাওয়ার মতো কোনো পঞ্জিকা দেয় না, দেয় পরিণাম নিয়ে একটি প্রশ্ন। যাঁরা মুসতামির্‌রকে চলতে থাকা অর্থে পড়েন, তাঁরা সবাই একই রেখা টানেন: দুনিয়ায় যা শুরু হয়েছিল, দুনিয়ার সীমানায় এসে তা থামেনি। আর এখানে আনা প্রতিটি ব্যাখ্যায় সেদিনের অমঙ্গল এক অস্বীকারকারী জাতিরই। যে পাঠক তারিখকে দোষ দেওয়া ছেড়ে নিজেকে জিজ্ঞেস করেন, আজ আমি কী চালু করছি, আর চলতে চলতে তার স্বাদ তিক্ত হবে নাকি মিষ্টি, তিনি সূরার বারবার ফিরে আসা প্রশ্নটাকে ঠিক মানুষের দিকেই ঘুরিয়েছেন।"
          }
        ]
      }
    ]
  },
  "54:20": {
    "sections": [
      {
        "h": {
          "en": "What the Wind Did Next",
          "bn": "বাতাস তারপর যা করল"
        },
        "p": [
          {
            "en": "Tanzi'u an-nasa ka-annahum a'jazu nakhlin munqa'ir: it plucks people out as though they were the trunks of palm trees torn up by the root. The verse is six Arabic words, and it is the second of the two verses Surah al-Qamar gives to the wind that struck 'Ad. In 54:18 'Ad deny, and the question is asked: how were My punishment and My warnings? In 54:19 the wind is sent, a sarsar wind on a day of lasting ill. This verse shows what that wind did, and 54:21 asks the same question again.",
            "bn": "তানযিউন নাসা কাআন্নাহুম আ'জাযু নাখলিন মুনকা'ইর: তা মানুষকে উপড়ে নিচ্ছিল, যেন তারা শিকড়সুদ্ধ উপড়ানো খেজুরগাছের কাণ্ড। আয়াতটি আরবিতে ছয়টি শব্দের। ‘আদ জাতিকে যে বাতাস আঘাত করেছিল, সূরা আল-কামার তার জন্য দুটি আয়াত রেখেছে, এটি তার দ্বিতীয়টি। ৫৪:১৮ আয়াতে ‘আদ অস্বীকার করে, আর প্রশ্ন ওঠে: কেমন ছিল আমার শাস্তি আর আমার সতর্কবাণী? ৫৪:১৯ আয়াতে বাতাস পাঠানো হয়, এক অবিরাম অশুভ দিনে সারসার বাতাস। এই আয়াত দেখায় সেই বাতাস কী করল। তারপর ৫৪:২১ আয়াতে একই প্রশ্ন আবার ফিরে আসে।"
          },
          {
            "en": "The article on 54:19 treats the names given to the wind, and the one on 54:22 treats the refrain that closes the account; neither is retold here. This verse turns on one verb and one image. Al-Qurtubi places tanzi'u grammatically as a description of the wind, so the sentence runs straight on from the verse before: a wind, on such a day, plucking people out. The verse never says in so many words that they died. It gives the picture and leaves the listener to see what the picture means.",
            "bn": "বাতাসের নামগুলো নিয়ে আলোচনা আছে ৫৪:১৯ আয়াতের প্রবন্ধে, আর বিবরণ শেষ করা ধুয়াটি নিয়ে ৫৪:২২ আয়াতের প্রবন্ধে। সেসব কথা এখানে আবার বলা হবে না। এই আয়াতের কেন্দ্রে একটি ক্রিয়া আর একটি ছবি। কুরতুবী ব্যাকরণের দিক থেকে তানযিউ শব্দটিকে বাতাসের বিশেষণ ধরেছেন। ফলে বাক্যটি আগের আয়াত থেকে সোজা চলে আসে: এমন দিনে এক বাতাস, যা মানুষকে উপড়ে নিচ্ছিল। তারা যে মারা গেল, আয়াতটি তা স্পষ্ট ভাষায় বলে না। ছবিটা সামনে রাখে, আর তার অর্থ বুঝে নেওয়ার ভার দেয় শ্রোতার উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Torn From Where They Stood",
          "bn": "দাঁড়ানোর জায়গা থেকে উপড়ে"
        },
        "p": [
          {
            "en": "At-Tabari glosses the verb with taqtali'u: it tears the people out, then throws them down on their heads, so that their necks are broken and their heads part from their bodies. Al-Baghawi's gloss is nearly the same: it pulls them up, then throws them on their heads and crushes their necks. Al-Muyassar has the wind tear people from their places on the earth and cast them on their heads. As-Sa'di names the cause: it was the wind's severity that lifted them into the air of the sky and then drove them against the ground.",
            "bn": "তাবারী ক্রিয়াটির ব্যাখ্যা দেন তাকতালিউ দিয়ে: বাতাস মানুষকে উপড়ে তোলে, তারপর মাথার উপর আছড়ে ফেলে। তাতে তাদের ঘাড় ভেঙে যায়, মাথা দেহ থেকে আলাদা হয়ে পড়ে। বাগাভীর ব্যাখ্যাও প্রায় একই: বাতাস তাদের তুলে নেয়, তারপর মাথার উপর ফেলে ঘাড় চূর্ণ করে দেয়। মুয়াসসার বলে, বাতাস মানুষকে মাটির উপর তাদের জায়গা থেকে উপড়ে মাথার উপর ছুড়ে ফেলেছিল। সা'দী কারণটাও বলে দেন: বাতাসের প্রচণ্ডতাই তাদের আকাশের শূন্যে তুলে নিয়েছিল, তারপর মাটিতে আছড়ে ফেলে ধ্বংস করেছিল।"
          },
          {
            "en": "From where were they pulled? Al-Qurtubi's own gloss is simply from their places, and he then lists other answers, each introduced with it is said. One: the wind tore them from beneath their feet as a palm is torn from its root. Another: it pulled people out of their houses. A third: they had dug pits and gone down into them, and the wind dragged them out and broke them. He adds, again as something narrated, that seven of them dug pits and stood in them to hold back the wind.",
            "bn": "তাদের কোথা থেকে টেনে তোলা হয়েছিল? কুরতুবীর নিজের ব্যাখ্যা সংক্ষিপ্ত: তাদের জায়গা থেকে। তারপর তিনি 'বলা হয়' কথাটি দিয়ে আরও কয়েকটি উত্তর তুলে ধরেন। একটি মতে, খেজুরগাছ যেভাবে শিকড় থেকে উপড়ে আসে, বাতাস তাদের পায়ের তলা থেকে সেভাবে উপড়ে নিয়েছিল। আরেক মতে, বাতাস মানুষকে ঘরের ভেতর থেকে টেনে বের করেছিল। তৃতীয় মতে, তারা গর্ত খুঁড়ে তার ভেতরে নেমে গিয়েছিল, আর বাতাস তাদের সেখান থেকে টেনে বের করে ভেঙেচুরে ফেলেছিল। বর্ণিত আছে বলে তিনি আরও জানান, তাদের সাতজন গর্ত খুঁড়ে তাতে দাঁড়িয়েছিল বাতাস ঠেকাতে।"
          },
          {
            "en": "Two further lines touch the same question. Al-Baghawi adds one with the words it is narrated and no source. Al-Qurtubi gives a similar line raised to the Prophet ﷺ through Muhammad ibn Ka'b from his father, naming no collection and giving no grading. Both are left as mentions, and nothing here is built on them. What the fetched commentaries share is plainer than any of these details: the wind took hold of people wherever they were, lifted them, and did not leave them standing.",
            "bn": "একই প্রশ্নে আরও দুটি বর্ণনা আছে। বাগাভী একটি এনেছেন 'বর্ণিত আছে' বলে, কোনো সূত্র ছাড়া। কুরতুবী প্রায় একই রকম একটি কথা এনেছেন, যা মুহাম্মাদ ইবন কা'ব তাঁর পিতার সূত্রে নবী ﷺ পর্যন্ত পৌঁছিয়েছেন। কোনো হাদীসগ্রন্থের নাম নেই, মানও উল্লেখ নেই। দুটিই এখানে শুধু উল্লেখ হিসেবে থাকল, এগুলোর উপর কিছু দাঁড় করানো হয়নি। খুঁটিনাটি যা-ই হোক, তাফসীরগুলো যে কথায় একমত তা আরও সহজ: মানুষ যেখানেই ছিল, বাতাস সেখানেই তাদের ধরে ফেলল, তুলে নিল, আর দাঁড়িয়ে থাকতে দিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Bodies Left Without Heads",
          "bn": "মাথাহীন দেহ, পড়ে থাকা"
        },
        "p": [
          {
            "en": "The first picture is the most widely given. Al-Qurtubi reports Mujahid: the wind tore them from the ground and threw them on their heads, so that their necks snapped and their heads parted from their bodies. Ibn Kathir describes the same end, a body left without a head, and draws the simile from it; his account is set out in the article on 54:22. Al-Muyassar gives the same sequence and ends with the comparison: the wind left them like palm trees torn out from their root.",
            "bn": "প্রথম ছবিটিই সবচেয়ে বেশি জনের বর্ণনায় আছে। কুরতুবী মুজাহিদের কথা আনেন: বাতাস তাদের মাটি থেকে উপড়ে মাথার উপর আছড়ে ফেলত, তাতে ঘাড় ভেঙে যেত আর মাথা দেহ থেকে আলাদা হয়ে যেত। ইবন কাসীরও একই পরিণতির কথা বলেন, মাথা ছাড়া একটি দেহ পড়ে থাকে, আর এখান থেকেই তিনি উপমাটি বোঝান। তাঁর বর্ণনা ৫৪:২২ আয়াতের প্রবন্ধে বিস্তারিত আছে। মুয়াসসারও একই ধারায় বলে, আর শেষ করে উপমা দিয়ে: বাতাস তাদের ফেলে রাখল গোড়া থেকে উপড়ানো খেজুরগাছের মতো।"
          },
          {
            "en": "Al-Baghawi explains why the verse chose the word a'jaz. The a'jaz of palms, he says, are their lower trunks whose branches have been cut away, and the verse uses it because the wind severed their heads from their bodies and left the bodies without heads. At-Tabari gives the same reason under it is said, then cites Mujahid through Hilal ibn Khabbab: their heads fell like tents, and their necks were parted. At-Tabari notes that he is unsure which of two near-identical verbs the report used for the necks.",
            "bn": "আয়াতটি কেন আ'জায শব্দটি বেছে নিল, বাগাভী তা ব্যাখ্যা করেন। তাঁর কথায়, খেজুরগাছের আ'জায হলো নিচের কাণ্ড, যার ডালপালা কেটে ফেলা হয়েছে। আয়াতে এ শব্দ এসেছে কারণ বাতাস তাদের মাথা দেহ থেকে বিচ্ছিন্ন করে দিয়েছিল, দেহগুলো পড়ে ছিল মাথা ছাড়া। তাবারী 'বলা হয়' বলে একই কারণ উল্লেখ করেন, তারপর হিলাল ইবন খাব্বাবের সূত্রে মুজাহিদের কথা আনেন: তাদের মাথাগুলো তাঁবুর মতো খসে পড়েছিল, আর ঘাড়গুলো আলাদা হয়ে গিয়েছিল। ঘাড়ের বেলায় বর্ণনাটি প্রায় একই রকম দুটি ক্রিয়ার কোনটি ব্যবহার করেছিল, তা নিয়ে তাবারী নিজের সংশয়ের কথা লিখে রেখেছেন।"
          },
          {
            "en": "Ibn 'Abbas, in at-Tabari's chain through Muhammad ibn Sa'd and his family, puts it differently: these are 'Ad when the wind threw them down, as though they were fuluq nakhl, split palm trunks. His word dwells on wood broken open rather than on a missing head. At-Tabari sets these reports side by side without choosing between them, and so does this article. Each describes the same felled people, and each leaves the reader looking at a field of trunks where a crowd had stood.",
            "bn": "তাবারীর বর্ণনায় মুহাম্মাদ ইবন সা'দ ও তাঁর পরিবারের সূত্রে ইবন আব্বাস (রাঃ) কথাটা বলেন অন্যভাবে: এরা ‘আদ, বাতাস যখন তাদের আছড়ে ফেলেছিল, তখন তারা যেন ফুলুক নাখল, চিরে যাওয়া খেজুরকাণ্ড। তাঁর শব্দে জোর পড়েছে ফেটে যাওয়া কাঠের উপর, মাথা না থাকার উপর নয়। তাবারী এই বর্ণনাগুলো পাশাপাশি রেখেছেন, কোনোটিকে বেছে নেননি। এই প্রবন্ধও বেছে নেবে না। প্রতিটিতেই একই ভূপাতিত জাতির ছবি। আর প্রতিটিই পাঠককে দাঁড় করিয়ে দেয় এমন এক মাঠের সামনে, যেখানে একদিন মানুষের ভিড় ছিল, আজ শুধু পড়ে আছে কাণ্ড।"
          }
        ]
      },
      {
        "h": {
          "en": "Pits, Sockets and Hollow Trunks",
          "bn": "গর্ত, গোড়া আর ফাঁপা কাণ্ড"
        },
        "p": [
          {
            "en": "Al-Qurtubi records other ways of reading the likeness, each under it is said. On one, what is compared is not the people at all but the pits they had dug: the wind pulled them out and broke them, and the pits remained like the root-holes of palms whose trees had perished, their places left hollowed out, munqa'ira. He states it directly: the simile, it is said, refers to the pits they were in. On another, the wind tore them from beneath their feet as a palm is uprooted from its base.",
            "bn": "কুরতুবী উপমাটি পড়ার আরও কয়েকটি ধরন তুলে ধরেন, প্রতিটি 'বলা হয়' দিয়ে। একটি মতে, তুলনা মানুষের সঙ্গে নয়, তাদের খোঁড়া গর্তগুলোর সঙ্গে। বাতাস তাদের টেনে বের করে ভেঙে ফেলেছিল, আর গর্তগুলো পড়ে ছিল সেই খেজুরগাছের গোড়ার গহ্বরের মতো, যার গাছ শেষ হয়ে গেছে। জায়গাগুলো রয়ে গিয়েছিল ফাঁপা হয়ে, মুনকা'ইরা। তিনি স্পষ্ট করেই বলেন: বলা হয়, উপমাটি সেই গর্তগুলোর, যার ভেতরে তারা ছিল। আরেক মতে, খেজুরগাছ যেমন গোড়া থেকে উপড়ে আসে, বাতাস তাদের তেমনি পায়ের তলা থেকে উপড়ে নিয়েছিল।"
          },
          {
            "en": "Al-Qurtubi also notes that 'Ad were described as tall in stature, so they were likened to palms that had toppled onto their faces. As-Sa'di reads the image as their corpses after death: like the trunks of hollow palms that the wind has struck and brought down to the ground. His word for hollow, khawi, matches the adjective that 69:7 uses for the same people. Four pictures, then: headless bodies, split trunks, emptied pits, fallen hollow trees. Most commentaries give one or two of them; this article sets all four side by side and chooses none.",
            "bn": "কুরতুবী আরও উল্লেখ করেন, ‘আদ জাতির বর্ণনা আছে দীর্ঘদেহী বলে, তাই তাদের তুলনা করা হয়েছে মুখ থুবড়ে পড়া খেজুরগাছের সঙ্গে। সা'দী ছবিটি পড়েন মৃত্যুর পর তাদের লাশ হিসেবে: যেন ফাঁপা খেজুরগাছের কাণ্ড, বাতাসের আঘাতে যা মাটিতে লুটিয়ে পড়েছে। ফাঁপা বোঝাতে তাঁর শব্দ খাভী, আর ৬৯:৭ আয়াত এই জাতিকেই যে বিশেষণে বর্ণনা করে, এটি সেই শব্দ। তাহলে ছবি চারটি: মাথাহীন দেহ, চিরে যাওয়া কাণ্ড, খালি গর্ত, আর ভূপাতিত ফাঁপা গাছ। বেশির ভাগ তাফসীর এর একটি বা দুটি এনেছে। এই প্রবন্ধ চারটিকেই পাশাপাশি রাখল, কোনোটিকে বেছে নিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Roots, Haunches, a Reached Bottom",
          "bn": "গোড়া, পশ্চাদ্ভাগ, তলদেশ"
        },
        "p": [
          {
            "en": "A'jaz is a plural; al-Baghawi gives its singular as 'ajuz, on the pattern of 'adud and a'dad. He then records two glosses that do not quite agree. Ibn 'Abbas says the a'jaz of palms are their usul, their roots or bases; ad-Dahhak says they are their awrak, their haunches. Al-Qurtubi defines 'ajuz as the hind part of anything. Taken together, the word names the lower end of the palm, what remains when the crown is gone, and the two glosses differ over which part of that lower end is meant.",
            "bn": "আ'জায বহুবচন। বাগাভী এর একবচন বলেন 'আজুয, যেমন 'আদুদ থেকে আ'দাদ। তারপর তিনি দুটি ব্যাখ্যা আনেন, যা পুরোপুরি মেলে না। ইবন আব্বাস (রাঃ) বলেন, খেজুরগাছের আ'জায মানে তার উসূল, অর্থাৎ গোড়া বা মূল। দাহহাক বলেন, এর অর্থ আওরাক, গাছের পশ্চাদ্ভাগ। কুরতুবী 'আজুযের সংজ্ঞা দেন যেকোনো জিনিসের পেছনের অংশ। সব মিলিয়ে শব্দটি বোঝায় খেজুরগাছের নিচের দিক, মাথা চলে গেলে যা থেকে যায়। দুই ব্যাখ্যার মতভেদ শুধু এ নিয়ে, সেই নিচের দিকের ঠিক কোন অংশ উদ্দেশ্য।"
          },
          {
            "en": "Munqa'ir, al-Qurtubi says, is what has been torn out from its root: qa'artu ash-shajara, I pulled the tree out from its base, and it came out, inqa'arat. He then quotes al-Kisa'i on the same root: qa'artu al-bi'r means I went down the well until I reached its bottom, and the same is said of a vessel drunk to the bottom. Al-Baghawi glosses munqa'ir as cut off from its place and fallen to the ground. Set side by side, which al-Qurtubi does not comment on, the uses suggest an uprooting that reaches the very bottom.",
            "bn": "কুরতুবী বলেন, মুনকা'ইর হলো যা গোড়া থেকে উপড়ে এসেছে: কা'আরতুশ শাজারা, আমি গাছটিকে গোড়া থেকে উপড়ে ফেললাম, ফলে তা উপড়ে এল, ইনকা'আরাত। তারপর তিনি একই ধাতু নিয়ে কিসাঈর কথা আনেন: কা'আরতুল বি'র মানে কূপে নামতে নামতে তার তলায় পৌঁছে গেলাম। পাত্রের পানি তলা পর্যন্ত পান করে ফেললেও একই কথা বলা হয়। বাগাভী মুনকা'ইরের অর্থ বলেন, নিজের জায়গা থেকে বিচ্ছিন্ন হয়ে মাটিতে পড়ে থাকা। প্রয়োগগুলো পাশাপাশি রাখলে মনে হয়, এ উপড়ানো একেবারে তলা পর্যন্ত পৌঁছায়। কুরতুবী নিজে অবশ্য এ নিয়ে কোনো মন্তব্য করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "An Unspoken Verb, Two Genders",
          "bn": "উহ্য ক্রিয়া, দুই লিঙ্গ"
        },
        "p": [
          {
            "en": "The grammar of the likeness is read two ways. At-Tabari says the sentence has a word left out: the meaning is that the wind plucks them and then leaves them as though they were palm trunks, and fa-yatrukuhum, and it leaves them, is dropped because the context makes it plain. Al-Qurtubi relays this and adds that on at-Tabari's reading the particle ka sits in the accusative through the omitted verb. He then gives az-Zajjaj's view: the ka is circumstantial, so the sense is that it plucks people while they resemble palm trunks.",
            "bn": "উপমাটির ব্যাকরণ দুইভাবে পড়া হয়েছে। তাবারী বলেন, বাক্যে একটি শব্দ উহ্য আছে। অর্থ দাঁড়ায়: বাতাস তাদের উপড়ে নেয়, তারপর তাদের ফেলে রাখে যেন তারা খেজুরকাণ্ড। ফা-ইয়াতরুকুহুম, অর্থাৎ 'আর তাদের ফেলে রাখে', কথাটি বাদ পড়েছে, কারণ প্রসঙ্গ থেকেই তা বোঝা যায়। কুরতুবী এ মত উদ্ধৃত করে যোগ করেন, তাবারীর পাঠে কা অব্যয়টি উহ্য ক্রিয়ার কারণে কর্মকারকে বসেছে। তারপর তিনি যাজ্জাজের মত আনেন: কা এখানে অবস্থা বোঝায়। তখন অর্থ হয়, বাতাস মানুষকে উপড়ে নিচ্ছিল এমন অবস্থায় যে তারা খেজুরকাণ্ডের মতো।"
          },
          {
            "en": "The difference touches when the likeness applies. On at-Tabari's reading it describes what was left lying afterwards; on az-Zajjaj's it describes the people even as they were being pulled up. A second point concerns gender. Here the adjective is munqa'ir, masculine; in 69:7 the same phrase about the same people ends with khawiya, feminine. Al-Qurtubi explains that the masculine follows the word nakhl, which is one of the plurals that may be treated as either masculine or feminine.",
            "bn": "দুই পাঠের পার্থক্য হলো উপমাটি কোন মুহূর্তের। তাবারীর পাঠে এটি বর্ণনা করে পরে যা মাটিতে পড়ে ছিল। যাজ্জাজের পাঠে এটি বর্ণনা করে মানুষগুলোকে, যখন তাদের উপড়ে তোলা হচ্ছিল তখনই। দ্বিতীয় প্রশ্নটি লিঙ্গ নিয়ে। এখানে বিশেষণটি মুনকা'ইর, পুংলিঙ্গ। অথচ ৬৯:৭ আয়াতে একই জাতি সম্পর্কে একই শব্দবন্ধ শেষ হয়েছে খাভিয়া দিয়ে, যা স্ত্রীলিঙ্গ। কুরতুবী ব্যাখ্যা করেন, পুংলিঙ্গ এসেছে নাখল শব্দের অনুসরণে। এটি সেই বহুবচনগুলোর একটি, যাকে পুংলিঙ্গ বা স্ত্রীলিঙ্গ দুইভাবেই ব্যবহার করা চলে।"
          },
          {
            "en": "He then relays from Abu Bakr ibn al-Anbari that al-Mubarrad was once put a thousand questions in the presence of Isma'il the judge, and this was one of them: why the wind is 'asifa in 21:81 but 'asif in 10:22, and why the palms are khawiya in 69:7 but munqa'ir here. Al-Mubarrad answered that whatever comes to you of this kind, you may refer it to the word and make it masculine, or to the meaning and make it feminine. The two verses picture one people, one by form and one by sense.",
            "bn": "তারপর তিনি আবু বকর ইবনুল আনবারীর সূত্রে জানান, একবার কাযী ইসমাঈলের উপস্থিতিতে মুবাররাদকে এক হাজার প্রশ্ন করা হয়েছিল, তার একটি ছিল এই: ২১:৮১ আয়াতে বাতাস কেন 'আসিফা, অথচ ১০:২২ আয়াতে 'আসিফ? আর ৬৯:৭ আয়াতে খেজুরগাছ কেন খাভিয়া, অথচ এখানে মুনকা'ইর? মুবাররাদ উত্তর দেন, এ ধরনের যা-ই সামনে আসুক, চাইলে শব্দের দিকে ফিরিয়ে পুংলিঙ্গ করতে পারো, অথবা অর্থের দিকে ফিরিয়ে স্ত্রীলিঙ্গ। দুই আয়াত একই জাতির ছবি আঁকে, একটি শব্দের রূপ ধরে, অন্যটি অর্থ ধরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Narratives Kept at the Margin",
          "bn": "প্রান্তে রাখা বিবরণ"
        },
        "p": [
          {
            "en": "At-Tabari, through two chains that end at Ibn Ishaq, carries a narrative about some of the strongest men of 'Ad who tried to stand against the wind at the mouth of a mountain pass, with lines of verse and a conversation with Hud (AS). Al-Qurtubi relays the same account. Its chains stop at Ibn Ishaq and reach neither a Companion nor the Prophet ﷺ. This article mentions it so the reader knows it exists, repeats none of its names, speeches or verses, and builds nothing on it.",
            "bn": "তাবারী দুটি সনদে, যার দুটিই শেষ হয়েছে ইবন ইসহাকে, একটি বিবরণ এনেছেন। তাতে আছে, ‘আদের কয়েকজন সবচেয়ে শক্তিশালী লোক এক পাহাড়ি গিরিপথের মুখে দাঁড়িয়ে বাতাস ঠেকাতে চেয়েছিল। সেই সঙ্গে আছে কিছু কবিতার চরণ আর হূদ (আঃ)-এর সঙ্গে এক কথোপকথন। কুরতুবীও একই বিবরণ এনেছেন। এর সনদ ইবন ইসহাকে গিয়ে থেমে যায়, কোনো সাহাবী বা নবী ﷺ পর্যন্ত পৌঁছায় না। পাঠক যেন জানেন যে এমন বিবরণ আছে, সেজন্যই এর উল্লেখ। এর কোনো নাম, কথা বা কবিতা এখানে উদ্ধৃত হয়নি, এর উপর কিছু দাঁড় করানোও হয়নি।"
          },
          {
            "en": "At-Tabari also gives, with his own chains, a report from al-Hasan about how 'Ad met the wind, and one from Abu Hurayra, through Shahr ibn Hawshab, about the bodily strength of 'Ad's men. Neither is raised to the Prophet ﷺ, and neither carries a grading in the text. They are mentioned here and go no further. The same applies to the line raised to the Prophet ﷺ in al-Qurtubi that was noted earlier, and to al-Baghawi's unsourced it is narrated beside it.",
            "bn": "তাবারী নিজের সনদে আরও দুটি বর্ণনা এনেছেন। একটি হাসান থেকে, ‘আদ কীভাবে বাতাসের মুখোমুখি হয়েছিল সে বিষয়ে। অন্যটি শাহর ইবন হাওশাবের সূত্রে আবু হুরায়রা (রাঃ) থেকে, ‘আদের লোকদের দৈহিক শক্তি নিয়ে। কোনোটিই নবী ﷺ পর্যন্ত পৌঁছানো নয়, আর পাঠে কোনোটির মানও উল্লেখ নেই। এখানে এগুলোর শুধু উল্লেখ থাকল, এর বেশি কিছু নয়। কুরতুবীর যে কথাটি নবী ﷺ পর্যন্ত পৌঁছানো বলে আগে উল্লেখ করা হয়েছে, আর তার পাশে বাগাভীর সূত্রহীন 'বর্ণিত আছে', সেগুলোর বেলায়ও একই কথা।"
          },
          {
            "en": "None of the commentaries consulted attaches a sound hadith to this verse, and none gives an occasion of revelation. One general narration, not tied to the verse, names the wind itself. It is the hadith of Ibn 'Abbas (RA) in Sahih al-Bukhari (1035), in which the Prophet ﷺ names the dabur, the westerly wind, as what destroyed 'Ad. Its wording is in the reflection on 41:16. It says which wind it was, and nothing about the scene this verse paints; it is cited here only for that.",
            "bn": "কোনো তাফসীরই এই আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি, নাযিলের কোনো উপলক্ষও বলেনি। একটি সাধারণ বর্ণনা আছে, যা এই আয়াতের সঙ্গে যুক্ত নয়, তবে বাতাসটির নাম বলে। এটি সহীহ বুখারীতে (১০৩৫) ইবন আব্বাস (রাঃ)-এর হাদীস। তাতে নবী ﷺ দাবূর, অর্থাৎ পশ্চিমা বাতাসের নাম বলেন, যা ‘আদকে ধ্বংস করেছিল। হাদীসটির পুরো কথা আছে ৪১:১৬ আয়াতের আলোচনায়। হাদীসটি জানায় বাতাসটি কোনটি ছিল, এই আয়াতের আঁকা দৃশ্য নিয়ে কিছু বলে না। শুধু সেই কারণেই এখানে এর উল্লেখ।"
          }
        ]
      },
      {
        "h": {
          "en": "Felled Trunks, a Warning Kept",
          "bn": "ভূপাতিত কাণ্ড, রেখে দেওয়া সতর্কবাণী"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what it describes: a wind sent upon 'Ad, a people who, in 54:18, denied. It licenses nothing against any living person or community. It gives no one standing to call the victims of a storm today a punished people, or to name any present nation, tribe or place as 'Ad. The Qur'an tells the same end elsewhere, in 46:24 and 46:25 and in 69:6 to 69:8, and those passages carry their own words; they are only pointed to here.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: ‘আদ জাতির উপর পাঠানো এক বাতাস, যে জাতি ৫৪:১৮ আয়াতে অস্বীকার করেছিল। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে আয়াতটি কিছুরই অনুমতি দেয় না। আজ কোনো ঝড়ে যারা মারা যায়, তাদের শাস্তিপ্রাপ্ত জাতি বলার অধিকার এটি কাউকে দেয় না। বর্তমানের কোনো জাতি, গোত্র বা জায়গাকে ‘আদ বলে চিহ্নিত করারও নয়। কুরআন অন্য জায়গায়ও এই পরিণতির কথা বলেছে, ৪৬:২৪ ও ৪৬:২৫ আয়াতে এবং ৬৯:৬ থেকে ৬৯:৮ আয়াতে। সেসব আয়াতের নিজস্ব ভাষা আছে, এখানে শুধু সেদিকে ইঙ্গিত করা হলো।"
          },
          {
            "en": "Ma'arif al-Qur'an, on this group of verses, says the nations named in the surah were the strongest and best supplied of their time, and that when the punishment came they were killed like flies and mosquitoes; the later verses then ask the Prophet's own hearers whether they are any stronger. Thamud follows in 54:23, and their objection in 54:24 has its own verse. The image stays with the reader: a trunk lies where a palm once stood, and the verse asks, in effect, what holds us upright.",
            "bn": "মাআরিফুল কুরআন এই আয়াতগুলোর আলোচনায় বলে, সূরায় যেসব জাতির নাম এসেছে, তারা ছিল নিজেদের যুগের সবচেয়ে শক্তিশালী আর সবচেয়ে সম্পদশালী। তবু শাস্তি যখন এল, তারা মারা পড়ল মাছি আর মশার মতো। পরের আয়াতগুলো নবী ﷺ-এর সময়ের শ্রোতাদের জিজ্ঞেস করে, তারা কি এদের চেয়ে বেশি শক্তিশালী? ৫৪:২৩ আয়াতে আসে সামূদের কথা, আর ৫৪:২৪ আয়াতে তাদের আপত্তি, যার আলোচনা সেই আয়াতেই। ছবিটা পাঠকের মনে থেকে যায়: যেখানে খেজুরগাছ দাঁড়িয়ে ছিল, সেখানে পড়ে আছে একটা কাণ্ড। আয়াতটি যেন জিজ্ঞেস করে, আমাদের সোজা দাঁড় করিয়ে রেখেছে কী?"
          }
        ]
      }
    ]
  },
  "54:22": {
    "sections": [
      {
        "h": {
          "en": "Four Verses for 'Ad",
          "bn": "আদের জন্য চার আয়াত"
        },
        "p": [
          {
            "en": "Wa laqad yassarna-l-Qur'ana lidh-dhikri fa-hal min muddakir: and We have certainly made the Qur'an easy for remembrance, so is there anyone who will take heed? This is the second of the four times Surah al-Qamar sounds the line, after 54:17 and before 54:32 and 54:40. The article on 54:17 treats its first sounding, after the story of Nuh (AS). This article stays with where the second falls: straight after the account of 'Ad, the people of Hud (AS), and straight before 54:23 names Thamud.",
            "bn": "ওয়া লাকাদ ইয়াসসারনাল কুরআনা লিয্‌যিকরি ফাহাল মিম মুদ্দাকির: আমি কুরআনকে উপদেশ গ্রহণের জন্য সহজ করে দিয়েছি, উপদেশ নেওয়ার কেউ আছে কি? সূরা আল-কামার এ পঙক্তি শোনায় চারটি জায়গায়। এটি তার দ্বিতীয়বার। প্রথমবার ৫৪:১৭ আয়াতে, পরের দুবার ৫৪:৩২ ও ৫৪:৪০ আয়াতে। নূহ (আঃ)-এর কাহিনির পরে প্রথমবার যে পঙক্তি এসেছে, তার আলোচনা আছে ৫৪:১৭ আয়াতের প্রবন্ধে। এ প্রবন্ধ থাকবে দ্বিতীয়বারের জায়গাটা নিয়ে। পঙক্তিটি আসে হূদ (আঃ)-এর জাতি আদের বর্ণনা শেষ হতেই, আর ৫৪:২৩ আয়াতে সামূদের নাম আসার ঠিক আগে।"
          },
          {
            "en": "That account is the shortest in the surah. Nuh's story runs from 54:9 to 54:16, Thamud's from 54:23 to 54:31, and Lut's from 54:33 to 54:39; 'Ad's takes 54:18 to 54:21, four verses in all. It is also the only one closed at both ends by the same question. 54:18 opens: 'Ad denied, so how were My punishment and My warnings? The wind follows in 54:19 and 54:20, and 54:21 asks the identical question again. Only then does the refrain come. A story told in a breath is closed twice, and then turned towards the listener.",
            "bn": "সূরার কাহিনিগুলোর মধ্যে এটিই সবচেয়ে ছোট। নূহ (আঃ)-এর কাহিনি চলে ৫৪:৯ থেকে ৫৪:১৬ পর্যন্ত, সামূদের কাহিনি ৫৪:২৩ থেকে ৫৪:৩১ পর্যন্ত, লূত (আঃ)-এর জাতির কাহিনি ৫৪:৩৩ থেকে ৫৪:৩৯ পর্যন্ত। আদের কাহিনি শুধু ৫৪:১৮ থেকে ৫৪:২১, মোট চারটি আয়াত। আর শুধু এই কাহিনিরই শুরু ও শেষ বাঁধা একই প্রশ্নে। ৫৪:১৮ আয়াত শুরু হয়: আদ অস্বীকার করেছিল, তাহলে কেমন ছিল আমার আযাব ও আমার সতর্কবাণী? এরপর ৫৪:১৯ ও ৫৪:২০ আয়াতে আসে বাতাসের কথা, আর ৫৪:২১ আয়াতে হুবহু একই প্রশ্ন আবার। তারপরই আসে ধ্রুবপদটি। এক নিঃশ্বাসে বলা একটি কাহিনি দুবার বন্ধ করা হলো, তারপর ঘুরিয়ে দেওয়া হলো শ্রোতার দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked at Both Ends",
          "bn": "দুই প্রান্তে একই প্রশ্ন"
        },
        "p": [
          {
            "en": "At-Tabari, on 54:21, turns the question outward. Its sense, he says, is this: so look, O company of the disbelievers of Quraysh, how My punishment of 'Ad was when they disbelieved in their Lord and denied His messenger, for that is the way of Allah, sunnat Allah, with those like them; and look how My warning through them was to those I warned. Ibn Kathir keeps the question on 'Ad themselves: I punished them, so how was My punishment of them for their disbelief in Me and their denial of My messenger?",
            "bn": "৫৪:২১ আয়াতের ব্যাখ্যায় তাবারী প্রশ্নটাকে বাইরের দিকে ঘুরিয়ে দেন। তাঁর ভাষায় এর মর্ম: হে কুরাইশের কাফির দল, দেখো, আদ জাতি যখন তাদের রবকে অস্বীকার করল আর তাঁর রাসূলকে মিথ্যা বলল, তখন তাদের ওপর আমার আযাব কেমন ছিল। কারণ তাদের মতো লোকদের বেলায় এটাই আল্লাহর নিয়ম, সুন্নাতুল্লাহ। আর দেখো, তাদের দিয়ে যাদের আমি সতর্ক করেছি, তাদের প্রতি আমার সতর্কবাণী কেমন ছিল। ইবন কাসীর প্রশ্নটাকে আদের ওপরেই রাখেন: আমি তাদের শাস্তি দিলাম। আমাকে অস্বীকার করা আর আমার রাসূলকে মিথ্যা বলার জন্য তাদের ওপর আমার শাস্তি তাহলে কেমন ছিল?"
          },
          {
            "en": "The word nudhur draws a note from al-Qurtubi on 54:21. He glosses it as indhari, My warning, and reports the same gloss from al-Farra'. It is also said, he adds, that nudhur is the plural of nadhir, and that nadhir here carries the sense of warning, just as nakir carries the sense of rejection. As-Sa'di answers the question outright: it was, by Allah, the painful punishment, and a warning that left no one any argument against Him. The Muyassar's answer is shorter still: great and painful. Asked twice, the question is answered before the refrain arrives.",
            "bn": "নুযুর শব্দটি নিয়ে ৫৪:২১ আয়াতে কুরতুবী একটি টীকা দেন। তাঁর ব্যাখ্যায় এর অর্থ ইনযারী, আমার সতর্কবাণী। ফাররা থেকেও তিনি একই ব্যাখ্যা উল্লেখ করেন। এরপর যোগ করেন, এ কথাও বলা হয় যে নুযুর হলো নাযীরের বহুবচন, আর নাযীর এখানে সতর্ক করা অর্থে এসেছে, যেমন নাকীর আসে প্রত্যাখ্যান অর্থে। সা'দী প্রশ্নটার সরাসরি জবাব দেন: আল্লাহর কসম, তা ছিল যন্ত্রণাদায়ক আযাব, আর এমন সতর্কবাণী, যা তাঁর বিরুদ্ধে কারও কোনো যুক্তি অবশিষ্ট রাখেনি। মুয়াসসারের জবাব আরও ছোট: বিশাল ও যন্ত্রণাদায়ক। দুবার করা প্রশ্নের জবাব তাই ধ্রুবপদ আসার আগেই মিলে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Uprooted Trunks, a Lightened Book",
          "bn": "উপড়ানো কাণ্ড, হালকা কিতাব"
        },
        "p": [
          {
            "en": "Between the two questions stands the image of 54:20, which the article on 54:19 leaves to its own verse. Ibn Kathir describes the wind coming to one of them and lifting him until he passed out of sight, then turning him over onto the crown of his head, so that he fell to the ground, his head was smashed, and a body was left without a head. That, he says, is why the verse likens them to the trunks of uprooted palms, and his quotation then runs on without a break into 54:21 and the refrain of 54:22.",
            "bn": "দুই প্রশ্নের মাঝখানে আছে ৫৪:২০ আয়াতের ছবি, ৫৪:১৯ আয়াতের প্রবন্ধ যা তার নিজের আয়াতের জন্য রেখে দিয়েছে। ইবন কাসীরের বর্ণনায় বাতাস তাদের একেকজনের কাছে আসত, তাকে এত উঁচুতে তুলত যে চোখের আড়াল হয়ে যেত। তারপর মাথা নিচের দিকে করে উল্টে দিত। সে মাটিতে আছড়ে পড়ত, মাথা চূর্ণ হয়ে যেত, পড়ে থাকত মাথাহীন একটা দেহ। তাঁর কথায়, এ কারণেই আয়াতটি তাদের তুলনা করেছে উপড়ে ফেলা খেজুর গাছের কাণ্ডের সঙ্গে। এরপর তাঁর উদ্ধৃতি না থেমেই চলে যায় ৫৪:২১ আয়াতে, তারপর ৫৪:২২ আয়াতের ধ্রুবপদে।"
          },
          {
            "en": "At-Tabari and the Muyassar describe the same end: people torn from their places and thrown on their heads, necks broken, heads parted from bodies. As-Sa'di closes 54:20 with an exclamation: fa-ma ahwana al-khalqa 'ala Allah idha 'asaw amrahu, how slight creation is before Allah when they disobey His command. Two verses on, at-Tabari glosses yassarna as sahhalnahu wa hawwannahu: We made it easy and made it light. The two words share the root h-w-n. The commentaries do not link them, and the link is offered here only as a reader's observation: a people made slight for disobeying, then a Book made light for whoever wants it.",
            "bn": "তাবারী ও মুয়াসসারও একই পরিণতির কথা বলেন: মানুষকে জায়গা থেকে উপড়ে মাথার ওপর আছড়ে ফেলা হয়, ঘাড় ভেঙে যায়, মাথা দেহ থেকে আলাদা হয়ে যায়। সা'দী ৫৪:২০ আয়াতের আলোচনা শেষ করেন একটি বিস্ময়বাক্যে: ফামা আহওয়ানাল খালকা আলাল্লাহি ইযা আসাও আমরাহু। সৃষ্টি যখন আল্লাহর হুকুম অমান্য করে, তখন তাঁর কাছে তারা কতই না তুচ্ছ! দুই আয়াত পরে তাবারী ইয়াসসারনা শব্দের ব্যাখ্যা দেন সাহহালনাহু ওয়া হাওয়ান্নাহু দিয়ে: আমি একে সহজ করেছি আর হালকা করেছি। দুটি শব্দের ধাতু একই, হা-ওয়াও-নূন। তাফসীরগুলো এ দুটিকে মেলায়নি। মিলটা এখানে রাখা হলো শুধু পাঠকের চোখে পড়া একটি বিষয় হিসেবে: নাফরমানির কারণে একটি জাতি তুচ্ছ হয়ে গেল, আর যে চায় তার জন্য একটি কিতাব হালকা করে দেওয়া হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Mercy in the Repetition",
          "bn": "পুনরাবৃত্তির ভেতরে রহমত"
        },
        "p": [
          {
            "en": "The commentators on this verse give more than one reason why the line returns. As-Sa'di's whole comment on 54:22 is a reason: Allah repeated it out of mercy for His servants and care for them, since He was calling them to what would set right both their worldly life and their hereafter. On his reading the repetition is not an ornament of style but a kindness. The same door is shown again to someone who may have walked past it the first time, and it is shown just after he has watched what happened to those who never went through.",
            "bn": "পঙক্তিটি কেন ফিরে আসে, এ আয়াতের তাফসীরকারেরা তার একাধিক কারণ দেন। ৫৪:২২ আয়াতে সা'দীর পুরো মন্তব্যটাই একটি কারণ: আল্লাহ বান্দাদের প্রতি রহমত ও যত্ন থেকে কথাটা বারবার বলেছেন, কারণ তিনি তাদের ডাকছিলেন এমন জিনিসের দিকে, যাতে তাদের দুনিয়া ও আখিরাত দুটোই ঠিক হয়। তাঁর পাঠে এই পুনরাবৃত্তি ভাষার অলংকার নয়, দয়া। প্রথমবার যে হয়তো দরজাটা পাশ কাটিয়ে চলে গেছে, তাকে একই দরজা আবার দেখানো হচ্ছে। আর দেখানো হচ্ছে ঠিক তখন, যখন সে এইমাত্র দেখল, যারা কখনো সে দরজা দিয়ে ঢোকেনি তাদের কী হয়েছিল।"
          },
          {
            "en": "Ma'arif al-Qur'an, commenting on 54:18 to 54:27 together, gives a second reason. After each nation's punishment, it says, the question how then was My torment and My warnings returns, and the refrain is repeated to advise the Muslims and the disbelievers in general. It is there to indicate that the only way to avoid the terrible chastisement is to take the advice of the Qur'an, which Allah has made easy to the extent of heeding its admonitions and warnings. Only the most ill-fated person, it adds, will not take advantage of those warnings.",
            "bn": "মাআরিফুল কুরআন ৫৪:১৮ থেকে ৫৪:২৭ পর্যন্ত আয়াতগুলো একসঙ্গে আলোচনা করে দ্বিতীয় একটি কারণ দেয়। প্রতিটি জাতির শাস্তির বর্ণনার পরে ফিরে আসে প্রশ্নটি: কেমন ছিল আমার আযাব ও আমার সতর্কবাণী? আর ধ্রুবপদটি বারবার আসে মুসলিম ও কাফির সবাইকে উপদেশ দিতে। এর ইঙ্গিত হলো, ভয়াবহ আযাব থেকে বাঁচার একমাত্র পথ কুরআনের উপদেশ গ্রহণ করা। আর আল্লাহ কুরআনকে এতটুকু সহজ করেছেন যে এর উপদেশ ও সতর্কবাণী মেনে নেওয়া যায়। মাআরিফুল কুরআন যোগ করে, সবচেয়ে হতভাগা লোকটিই কেবল এই সতর্কবাণী থেকে উপকার নেবে না।"
          },
          {
            "en": "Al-Qurtubi, under this verse, says briefly that the line was repeated in this surah for alerting and for making understood, and he records a fuller account introduced with it is said, which the articles on 54:17 and 54:40 set out. Mercy, a way out of punishment, a mind alerted: the three reasons do not compete, and each stands in its own author's words. Read with at-Tabari's sunnat Allah on 54:21, they show the order of the passage. The pattern of the past is shown first, and then the way out of it is offered.",
            "bn": "এ আয়াতের ব্যাখ্যায় কুরতুবী সংক্ষেপে বলেন, সতর্ক করা আর বুঝিয়ে দেওয়ার জন্য এ সূরায় পঙক্তিটি বারবার এসেছে। এরপর 'বলা হয়' বলে তিনি আরও বিস্তারিত একটি ব্যাখ্যা উল্লেখ করেন, যা ৫৪:১৭ ও ৫৪:৪০ আয়াতের প্রবন্ধে দেওয়া আছে। রহমত, আযাব থেকে বেরোনোর পথ, আর মনকে সজাগ করা: তিনটি কারণ পরস্পরের প্রতিদ্বন্দ্বী নয়, প্রতিটি নিজ নিজ লেখকের ভাষায় দাঁড়িয়ে আছে। ৫৪:২১ আয়াতে তাবারীর সুন্নাতুল্লাহর কথার পাশে রাখলে অংশটির ক্রম বোঝা যায়। আগে দেখানো হয় অতীতের নিয়ম, তারপর বাড়িয়ে দেওয়া হয় তা থেকে বেরোনোর পথ।"
          }
        ]
      },
      {
        "h": {
          "en": "Held Back by Its Verses",
          "bn": "আয়াতের টানে থেমে যাওয়া"
        },
        "p": [
          {
            "en": "Who, then, is the muddakir sought after 'Ad? At-Tabari's gloss on this verse is brief: mutta'iz wa munzajir bi-ayatihi, someone who takes admonition and is held back by its verses. Ibn Kathir reports Muhammad ibn Ka'b al-Qurazi in the same direction: is there anyone who holds back from acts of disobedience? The Muyassar asks simply whether there is anyone admonished by it. Placed straight after a people who heard a warning and did not stop, these glosses ask for the one thing 'Ad did not do.",
            "bn": "তাহলে আদের পরে যে মুদ্দাকিরকে খোঁজা হচ্ছে, সে কে? এ আয়াতে তাবারীর ব্যাখ্যা ছোট: মুত্তাইয ওয়া মুনযাজির বি-আয়াতিহি, এমন কেউ, যে উপদেশ নেয় আর এর আয়াতের টানে থেমে যায়। ইবন কাসীর একই দিকে মুহাম্মাদ ইবন কা'ব আল-কুরাযীর কথা আনেন: গুনাহ থেকে বিরত থাকার কেউ আছে কি? মুয়াসসার শুধু জিজ্ঞেস করে, এ থেকে উপদেশ নেওয়ার কেউ আছে কি? যে জাতি সতর্কবাণী শুনেও থামেনি, ঠিক তাদের পরেই বসানো এই ব্যাখ্যাগুলো সেই একটা জিনিসই চায়, যা আদ করেনি।"
          },
          {
            "en": "Other glosses put the weight elsewhere. Ibn Kathir's own is anyone who takes heed by this Qur'an, whose memorising and meaning Allah has made easy. He also gives Matar al-Warraq, is there any seeker of knowledge, that he may be helped in it, and notes that al-Bukhari cites it without a chain in decisive form. Al-Qurtubi's gloss is a reader who recites it, and he names Abu Bakr al-Warraq and Ibn Shawdhab for a seeker of good and knowledge. Reciter, seeker, someone held back: the emphases differ, and this article chooses none.",
            "bn": "অন্য ব্যাখ্যাগুলো জোর দেয় অন্য জায়গায়। ইবন কাসীরের নিজের ব্যাখ্যা: এই কুরআন দিয়ে উপদেশ নেওয়ার কেউ আছে কি, যার মুখস্থ ও অর্থ আল্লাহ সহজ করে দিয়েছেন? তিনি মাতার আল-ওয়াররাকের কথাও আনেন: জ্ঞানের কোনো অন্বেষী আছে কি, যাকে এতে সাহায্য করা হবে? সঙ্গে জানান, বুখারী কথাটি সনদ ছাড়া দৃঢ় ভাষায় উল্লেখ করেছেন। কুরতুবীর ব্যাখ্যা: এমন পাঠক, যে তা পড়ে। কল্যাণ ও জ্ঞানের অন্বেষীর কথাটি তিনি আবু বকর আল-ওয়াররাক ও ইবন শাওযাবের নামে আনেন। পাঠক, অন্বেষী, নাকি যে থেমে যায়: ঝোঁকগুলো আলাদা, আর এ প্রবন্ধ এদের কোনোটিকে বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Tongue, Memory, Understanding",
          "bn": "জিহ্বা, স্মৃতি, বোধ"
        },
        "p": [
          {
            "en": "The readings of easy for remembrance are set out at length in the articles on 54:17 and 54:40, and the texts fetched for this verse repeat them, so a short account is enough here. Ibn Kathir: We made its wording easy and its meaning easy, for whoever wants it. He reports Mujahid, We made its reading light; as-Suddi, We made its recitation easy on the tongues; and ad-Dahhak from Ibn Abbas (RA): had Allah not made it easy on human tongues, none of His creation could have spoken the speech of Allah.",
            "bn": "উপদেশের জন্য সহজ করা কথাটির বিভিন্ন পাঠ ৫৪:১৭ ও ৫৪:৪০ আয়াতের প্রবন্ধে বিস্তারিত আছে। এ আয়াতের জন্য আনা তাফসীরগুলোও সেগুলোই আবার বলে, তাই এখানে সংক্ষেপে বলাই যথেষ্ট। ইবন কাসীর বলেন, আমি এর শব্দ সহজ করেছি, অর্থও সহজ করেছি, যে চায় তার জন্য। তিনি মুজাহিদের কথা আনেন: আমি এর পড়াকে হালকা করেছি। সুদ্দীর কথা: আমি জিহ্বার ওপর এর তিলাওয়াত সহজ করেছি। আর যাহহাক ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: আল্লাহ যদি মানুষের জিহ্বায় একে সহজ না করতেন, তাঁর সৃষ্টির কেউই আল্লাহর কালাম উচ্চারণ করতে পারত না।"
          },
          {
            "en": "The Muyassar divides the ease between wording, for recitation and memorising, and meanings, for understanding and reflection. Al-Qurtubi's first gloss puts it in memory: We made it easy to memorise, and We help whoever wants to memorise it. He also allows the sense of made ready, from a camel saddled for a journey, and reports Sa'id ibn Jubayr that no Book of Allah is recited whole from memory except the Qur'an. These readings place the ease in the tongue, the memory or the understanding, and the sources do not settle among them.",
            "bn": "মুয়াসসার সহজতাকে দুই ভাগে ভাগ করে: শব্দ সহজ তিলাওয়াত ও মুখস্থের জন্য, অর্থ সহজ বোঝা ও চিন্তার জন্য। কুরতুবীর প্রথম ব্যাখ্যা সহজতাকে রাখে স্মৃতিতে: আমি একে মুখস্থ করা সহজ করেছি, আর যে মুখস্থ করতে চায় তাকে সাহায্য করি। তিনি প্রস্তুত করে রাখা অর্থটিরও সুযোগ রাখেন, সফরের জন্য জিন কষা উটের উপমা থেকে। আর সাঈদ ইবন জুবাইরের কথা আনেন: আল্লাহর কিতাবগুলোর মধ্যে কুরআন ছাড়া আর কোনোটি পুরোটা মুখস্থ থেকে পড়া হয় না। এই পাঠগুলো সহজতাকে রাখে জিহ্বায়, স্মৃতিতে বা বোধে। উৎসগুলো এদের কোনোটিকে চূড়ান্ত করেনি।"
          },
          {
            "en": "What they share is a condition, and it suits the verse's place. At-Tabari, Ibn Kathir and the Muyassar all say the ease is for whoever wants it. 'Ad, in the verses just before, denied the warning brought to them; the refrain offers the same kind of warning again, lightened, to anyone who does. Whichever reading a reader follows, the verse does not promise that the Qur'an will take hold of someone who keeps it at arm's length. It promises that it will not be heavy for someone who comes towards it.",
            "bn": "সব পাঠে একটি শর্ত এক, আর আয়াতের অবস্থানের সঙ্গে সেটা খুব মানানসই। তাবারী, ইবন কাসীর ও মুয়াসসার তিনজনই বলেন, সহজটা তার জন্য, যে তা চায়। ঠিক আগের আয়াতগুলোতে আদ তাদের কাছে আসা সতর্কবাণী অস্বীকার করেছিল। ধ্রুবপদটি একই রকম সতর্কবাণী আবার বাড়িয়ে দেয়, হালকা করে, যে চায় তার দিকে। পাঠক যে ব্যাখ্যাই গ্রহণ করুন, আয়াতটি এমন প্রতিশ্রুতি দেয় না যে কুরআনকে দূরে সরিয়ে রাখলেও তা নিজে থেকে কাউকে ধরে ফেলবে। প্রতিশ্রুতি এটুকু: যে এর দিকে এগিয়ে আসে, তার জন্য এটা ভারী হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Easy, Yet Still Laboured Over",
          "bn": "সহজ, তবু কষ্টের পাঠ"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse quotes a hadith attached to it. Ibn Kathir only points to the Prophet's ﷺ saying that this Qur'an was sent down in seven ahruf, counting it as part of the easing of recitation, and refers back to where he gave it; the article on 54:40 quotes it. One general narration, which none of these sources ties to this verse, speaks to the kind of ease the verse promises. Muslim records it, as 798: 'A'isha (RA) reported Allah's Messenger ﷺ as saying:",
            "bn": "এ আয়াতের জন্য আনা তাফসীরগুলোর কোনোটিই আয়াতের সঙ্গে যুক্ত কোনো হাদীস উদ্ধৃত করেনি। ইবন কাসীর শুধু নবী ﷺ-এর সেই বাণীর দিকে ইঙ্গিত করেন, এই কুরআন সাতটি হরফে নাযিল হয়েছে। তিলাওয়াত সহজ করার মধ্যে তিনি এটাকে গণ্য করেন, আর জানান যে হাদীসটি আগেই উল্লেখ করেছেন। ৫৪:৪০ আয়াতের প্রবন্ধে তা উদ্ধৃত আছে। একটি সাধারণ বর্ণনা আছে, যা এই উৎসগুলোর কোনোটিই এ আয়াতের সঙ্গে জোড়েনি, তবু আয়াতের প্রতিশ্রুত সহজতার ধরন নিয়ে কথা বলে। মুসলিম তা ৭৯৮ নম্বরে সংকলন করেছেন। আয়েশা (রাঃ) বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন:"
          },
          {
            "en": "“One who is proficient in the Qur'an is associated with the noble, upright, recording angels; and he who falters in it, and finds it difficult for him, will have two rewards.” It is in Sahih Muslim, and Muslim's inclusion is its grading. It is cited here only as a general narration on reciting, not as an explanation of 54:22. Read beside the verse, it keeps the promise of ease from being misheard. The Book has been made easy, yet the hadith expects some to falter in it, and it counts their effort as reward, not failure.",
            "bn": "“কুরআনে দক্ষ ব্যক্তি থাকবে সম্মানিত, পুণ্যবান, লিপিকার ফেরেশতাদের সঙ্গে। আর যে কুরআন পড়তে গিয়ে আটকে যায়, পড়াটা তার জন্য কষ্টকর হয়, তার জন্য রয়েছে দুটি প্রতিদান।” হাদীসটি সহীহ মুসলিমের, আর মুসলিমের সংকলনে স্থান পাওয়াই এর মান। এখানে এটি আনা হয়েছে শুধু তিলাওয়াত বিষয়ে একটি সাধারণ বর্ণনা হিসেবে, ৫৪:২২ আয়াতের ব্যাখ্যা হিসেবে নয়। আয়াতের পাশে রেখে পড়লে হাদীসটি সহজতার প্রতিশ্রুতিকে ভুল বোঝা থেকে রক্ষা করে। কিতাব সহজ করা হয়েছে, তবু হাদীসটি ধরে নেয় যে কেউ কেউ পড়তে গিয়ে আটকাবে। আর তাদের চেষ্টাকে ব্যর্থতা নয়, প্রতিদান হিসেবেই গণ্য করে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Pause Before Thamud",
          "bn": "সামূদের আগে এক বিরতি"
        },
        "p": [
          {
            "en": "Something needs saying plainly. These verses describe what the text describes: a people, 'Ad, who denied, and a wind sent upon them. They license nothing against any living person or community, give no one standing to name a present nation, tribe or place as 'Ad, and make no reader a judge of anyone. At-Tabari's address to the disbelievers of Quraysh and Ma'arif's remark that the verses which follow address the people of the Prophet's ﷺ time concern the warning's first hearers. The refrain itself names nobody, and asks only who will take heed.",
            "bn": "একটি কথা সোজাসুজি বলা দরকার। এ আয়াতগুলো শুধু তা-ই বর্ণনা করে, যা পাঠে আছে: আদ নামের একটি জাতি অস্বীকার করেছিল, আর তাদের ওপর বাতাস পাঠানো হয়েছিল। জীবিত কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এগুলো কিছুই অনুমোদন করে না। আজকের কোনো জাতি, গোত্র বা জায়গাকে আদ বলে চিহ্নিত করার অধিকার কাউকে দেয় না, কোনো পাঠককে কারও বিচারকও বানায় না। তাবারী কুরাইশের কাফিরদের সম্বোধন করেছেন, আর মাআরিফুল কুরআন বলেছে পরের আয়াতগুলো নবী ﷺ-এর যুগের লোকদের উদ্দেশে। এসব কথা সতর্কবাণীর প্রথম শ্রোতাদের নিয়ে। ধ্রুবপদটি নিজে কারও নাম নেয় না, শুধু জিজ্ঞেস করে, উপদেশ নেওয়ার কেউ আছে কি।"
          },
          {
            "en": "The line stands where it does in a way a reader can use. Between 'Ad and Thamud there is one verse of pause, and it is about neither people. It is the moment to ask what the story just told should stop in oneself. At-Tabari's munzajir and al-Qurazi's reading supply the test: a verse taken to heart holds a person back from something. As-Sa'di's reading supplies the tone: the repetition is mercy, an invitation renewed rather than a door closing. Ma'arif's supplies the stakes: this is the way out, offered while it is still open.",
            "bn": "পঙক্তিটি যেখানে দাঁড়িয়ে আছে, পাঠক তা কাজে লাগাতে পারেন। আদ আর সামূদের মাঝখানে বিরতি মাত্র একটি আয়াতের, আর সে আয়াত দুই জাতির কোনোটিকে নিয়েই নয়। এ মুহূর্তটা নিজেকে জিজ্ঞেস করার: এইমাত্র শোনা কাহিনিটা আমার ভেতরের কোন জিনিসকে থামিয়ে দেওয়া উচিত? তাবারীর মুনযাজির আর কুরাযীর ব্যাখ্যা পরীক্ষাটা ধরিয়ে দেয়। যে আয়াত মনে গেঁথে যায়, তা মানুষকে কোনো কিছু থেকে ফিরিয়ে রাখে। সা'দীর ব্যাখ্যা দেয় সুরটা: এই পুনরাবৃত্তি রহমত, বন্ধ হয়ে যাওয়া দরজা নয়, নতুন করে দেওয়া দাওয়াত। আর মাআরিফুল কুরআন জানায় কী নির্ভর করছে এর ওপর: এটাই বেরোনোর পথ, যা এখনো খোলা থাকতেই বাড়িয়ে দেওয়া হয়েছে।"
          },
          {
            "en": "So a reader might do something simple when reciting this surah: pause at each of the four refrains, and name one thing the story just told should change. Learn the line itself; it is seven words and easy to keep. Where recitation is hard, the general narration above is a reason to continue, not to stop. The surah asks the question again after Thamud, at 54:32. The answer it hopes for between these two stories is given in what a person does before the next one begins.",
            "bn": "তাই এ সূরা তিলাওয়াতের সময় পাঠক একটা সহজ কাজ করতে পারেন। চারটি ধ্রুবপদের প্রতিটিতে একটু থামুন, আর এইমাত্র শোনা কাহিনি আপনার মধ্যে কোন একটা জিনিস বদলাতে বলছে, তা নিজের কাছে স্পষ্ট করে বলুন। পঙক্তিটি নিজেও মুখস্থ করে নিন। মাত্র সাতটি শব্দ, মনে রাখা সহজ। তিলাওয়াত কঠিন লাগলে ওপরের সাধারণ বর্ণনাটি থেমে যাওয়ার নয়, চালিয়ে যাওয়ার কারণ। সামূদের পরে ৫৪:৩২ আয়াতে সূরা আবার একই প্রশ্ন করবে। এই দুই কাহিনির মাঝখানে যে জবাবটা চাওয়া হচ্ছে, তা দেওয়া হয় পরের কাহিনি শুরু হওয়ার আগেই, মানুষ কী করে তা দিয়ে।"
          }
        ]
      }
    ]
  },
  "54:24": {
    "sections": [
      {
        "h": {
          "en": "Thamud's First Spoken Line",
          "bn": "সামূদের মুখে প্রথম কথা"
        },
        "p": [
          {
            "en": "After the refrain closes the account of 'Ad at 54:22, the surah turns to Thamud in three words: kadhdhabat Thamudu bi-n-nudhur, Thamud denied the warnings. The next verse gives their reason in their own voice: fa-qalu a-basharan minna wahidan nattabi'uhu, inna idhan la-fi dalalin wa su'ur. They said: a human being, one from among us, shall we follow him? Then we would surely be in error and su'ur. Al-Muyassar reads the two verses as one sentence: Thamud, the people of Salih (AS), denied the signs by which they had been warned, and then said this.",
            "bn": "৫৪:২২ আয়াতে বারবার ফিরে আসা প্রশ্নটি দিয়ে ‘আদ জাতির কাহিনি শেষ হয়। তারপর সূরাটি মাত্র তিনটি শব্দে সামূদের দিকে ফেরে: কায্যাবাত সামূদু বিন-নুযুর, সামূদ সতর্কবাণী মিথ্যা বলেছিল। পরের আয়াতে কারণটা তারা নিজেরাই বলে: ফাকালূ আবাশারাম মিন্না ওয়াহিদান নাত্তাবি‘উহু, ইন্না ইযাল লাফী দালালিন ওয়া সুউর। তারা বলেছিল, আমাদেরই মধ্যেকার একজন মানুষ, একা একজন, তার পেছনে আমরা চলব? তাহলে তো আমরা গোমরাহি আর সুউরে পড়ে যাব। মুয়াসসার দুই আয়াতকে এক বাক্যে পড়ে: সালিহ (আঃ)-এর কওম সামূদ যে নিদর্শনগুলো দিয়ে সতর্ক হয়েছিল, সেগুলো মিথ্যা বলল, তারপর এ কথা বলল।"
          },
          {
            "en": "The objection does not stop here. In 54:25 it runs on: has the reminder been cast on him, out of all of us? Rather, he is an insolent liar. Then 54:26 answers in Allah's voice: they will know tomorrow who the insolent liar is. Ibn Kathir's abridged English commentary treats 54:23 to 54:32 as one passage, the story of Thamud. The article on 54:32 has already traced how the words dhikr and wahid return later in that passage, so this one keeps to the ten Arabic words of 54:24: who the man is, what error means, and what su'ur might mean.",
            "bn": "আপত্তি এখানেই থামেনি। ৫৪:২৫ আয়াতে তা আরও এগোয়: আমাদের সবার মধ্যে শুধু তার উপরই কি উপদেশবাণী নাযিল হলো? বরং সে বড় মিথ্যুক, দাম্ভিক। তারপর ৫৪:২৬ আয়াতে আল্লাহ জবাব দেন: কাল তারা জানবে, বড় মিথ্যুক দাম্ভিক আসলে কে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ৫৪:২৩ থেকে ৫৪:৩২ পর্যন্ত আয়াতগুলোকে সামূদের কাহিনির একটি অংশ হিসেবে পড়ে। যিকর আর ওয়াহিদ শব্দ দুটি ওই অংশে পরে কীভাবে ফিরে আসে, ৫৪:৩২ আয়াতের প্রবন্ধে তা দেখানো হয়েছে। তাই এ প্রবন্ধ থাকবে ৫৪:২৪ আয়াতের দশটি আরবি শব্দের ভেতরে: মানুষটি কে, গোমরাহি মানে কী, আর সুউর বলতে কী বোঝানো হতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Human, Ours, and Alone",
          "bn": "মানুষ, আমাদের, তাও একা"
        },
        "p": [
          {
            "en": "Each of the first three words narrows the target. As-Sa'di unpacks them in turn. A-basharan: how can we follow a human being, and not an angel? Minna: one of us, and not someone from outside us who stands higher in people's eyes than we do. Wahidan: and on top of that, he is a single individual. Al-Baghawi glosses bashar as adamiyyan, a son of Adam. Read this way, the complaint is built up word by word: the man is too ordinary in kind, too near in rank, and too alone in number to be followed.",
            "bn": "প্রথম তিনটি শব্দের প্রতিটি নিশানাকে আরও সরু করে আনে। সা'দী একে একে খুলে বলেন। আবাশারান: ফেরেশতা নয়, একজন মানুষের পেছনে আমরা চলব কী করে? মিন্না: আমাদেরই একজন, বাইরের এমন কেউ নয় যে লোকের চোখে আমাদের চেয়ে বড়। ওয়াহিদান: তার উপর সে একা একজন ব্যক্তি। বাগাভী বাশার শব্দের অর্থ করেন আদমিয়্যান, আদমের সন্তান। এভাবে পড়লে আপত্তিটা শব্দে শব্দে গড়ে ওঠে। মানুষটা জাতে বড় সাধারণ, মর্যাদায় বড় কাছের, আর সংখ্যায় একেবারে একা, তাই তাকে মানা যায় না।"
          },
          {
            "en": "Al-Baghawi and al-Muyassar both hear the last word against a crowd. Al-Baghawi supplies what the speakers left unsaid: while we are a large group and he is one. Al-Muyassar adds the same clause to its paraphrase: we are the large community, and he is one? Al-Qurtubi completes the phrase differently after nattabi'uhu: and leave a whole community. With these glosses, wahid is more than a count. It becomes an argument from numbers, the many set against the one, as though the side with more people must be the side with the truth.",
            "bn": "বাগাভী আর মুয়াসসার দুজনেই শেষ শব্দটিকে শোনেন ভিড়ের বিপরীতে। বক্তারা যা মুখে আনেনি, বাগাভী তা জুড়ে দেন: অথচ আমরা বিরাট দল, আর সে একা। মুয়াসসারের ব্যাখ্যাতেও একই কথা: আমরা এত বড় জামাত, আর সে মাত্র একজন? কুরতুবী নাত্তাবি‘উহুর পরে অন্যভাবে বাক্যটা পূর্ণ করেন: আর গোটা একটা জামাতকে ছেড়ে দেব? এসব ব্যাখ্যায় ওয়াহিদ শুধু গোনার শব্দ থাকে না। তা হয়ে যায় সংখ্যার যুক্তি, অনেকের বিপরীতে একজন। যেন যে পক্ষে লোক বেশি, সত্যও সেই পক্ষে।"
          },
          {
            "en": "Ibn Kathir's Arabic commentary puts the same objection in terms of leadership. They were saying, in his words, that they would have failed and lost if all of them handed their qiyad to one man from among them; the word is the rope by which an animal is led. As-Sa'di names the attitude behind all of it. They denied Salih (AS) and were arrogant towards him, and they spoke these words kibran wa tihan, out of pride and conceit. The verse records their reasoning, and the commentators record what drove it.",
            "bn": "ইবন কাসীরের আরবি তাফসীর একই আপত্তিকে নেতৃত্বের ভাষায় বলে। তাঁর ভাষায় তারা বলছিল, আমরা সবাই যদি আমাদেরই একজনের হাতে নিজেদের কিয়াদ তুলে দিই, তাহলে আমরা ব্যর্থ হলাম, ক্ষতিগ্রস্ত হলাম। কিয়াদ হলো সেই রশি, যা ধরে পশুকে টেনে নেওয়া হয়। এ সবের পেছনের মনোভাবটা সা'দী নাম ধরে বলেন। তারা সালিহ (আঃ)-কে মিথ্যা বলেছিল, তাঁর সামনে অহংকার দেখিয়েছিল, আর এ কথাগুলো বলেছিল কিবরান ওয়া তীহান, দম্ভ আর আত্মম্ভরিতা থেকে। আয়াত তাদের যুক্তিটা তুলে ধরে, আর তাফসীরকারেরা দেখান সেই যুক্তির পেছনে কী কাজ করছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "One, With No One Behind Him",
          "bn": "একা, পেছনে কেউ নেই"
        },
        "p": [
          {
            "en": "Al-Qurtubi records how the opening words were read. The majority have a-basharan and wahidan in the accusative, with the sense: shall we follow a human being from among us, one, and follow him? Abu l-Ashhab, Ibn as-Samayfa' and Abu s-Sammal al-'Adawi read both nouns in the nominative, as a subject with nattabi'uhu for its predicate. From Abu s-Sammal al-Qurtubi also reports a mixed reading, a-basharun minna wahidan, explaining the nominative by a verb implied from a-ulqiya in 54:25: is a human from among us to be given the news? These minority readings are noted here and not built on.",
            "bn": "শুরুর শব্দগুলো কীভাবে পড়া হয়েছে, কুরতুবী তা লিখে রাখেন। অধিকাংশ কারী আবাশারান ও ওয়াহিদান পড়েন নসবে। তখন অর্থ দাঁড়ায়: আমাদের মধ্যকার একজন মানুষ, একজনই, আমরা কি তার অনুসরণ করব? আবুল আশহাব, ইবনুস সামাইফা‘ আর আবুস সাম্মাল আল-আদাভী দুটি শব্দই পড়েন রফ‘-এ। তখন প্রথমটি উদ্দেশ্য, আর নাত্তাবি‘উহু তার বিধেয়। আবুস সাম্মাল থেকে কুরতুবী একটি মিশ্র পাঠও আনেন, আবাশারুম মিন্না ওয়াহিদান। সেখানে রফ‘-এর কারণ ৫৪:২৫ আয়াতের আউলকিয়া থেকে বোঝা একটি উহ্য ক্রিয়া: আমাদেরই একজন মানুষকে কি খবর দেওয়া হবে? সংখ্যালঘু এই পাঠগুলো এখানে শুধু উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হলো না।"
          },
          {
            "en": "The same discussion gives wahidan a further shade. Al-Qurtubi allows it two places as a word describing a state. It may describe the man as he comes from among them: a human from us, set apart on his own. Or it may attach to the pronoun in nattabi'uhu, and then the question is: shall we follow him while he is alone, munfaridan la nasira lahu, by himself with no helper? On that second parsing the sneer is not only that he is one man. It is that no one stands behind him.",
            "bn": "একই আলোচনায় ওয়াহিদান শব্দে আরেকটা সূক্ষ্ম অর্থ মেলে। কুরতুবী শব্দটিকে অবস্থা বোঝানো শব্দ হিসেবে দুই জায়গায় বসানোর সুযোগ দেন। এক, তা মানুষটির বিবরণ: আমাদের মধ্য থেকে আসা এক মানুষ, যে আলাদা, একা। দুই, তা নাত্তাবি‘উহুর সর্বনামের সঙ্গে যুক্ত। তখন প্রশ্নটা হয়: সে একা, মুনফারিদান লা নাসিরা লাহু, পাশে দাঁড়ানোর কেউ নেই, এ অবস্থায় আমরা তার পেছনে চলব? এই দ্বিতীয় বিশ্লেষণে বিদ্রূপটা শুধু এই নয় যে সে একজন মানুষ। বিদ্রূপটা হলো, তার পেছনে কেউ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Straying From What Is Right",
          "bn": "সঠিক থেকে দূরে সরে যাওয়া"
        },
        "p": [
          {
            "en": "Then comes their verdict: inna idhan, we would then. At-Tabari spells out the condition folded into idhan: if we followed Salih, while he is a human, one of us. As-Sa'di puts it the same way: if we followed him while he is in this condition. So the error they foresee is not located in anything Salih (AS) says. In their reckoning it would come from the bare act of following a man of that description, before any question about what he was calling them to.",
            "bn": "তারপর আসে তাদের রায়: ইন্না ইযান, তাহলে তো আমরা। ইযান শব্দে যে শর্ত ভাঁজ হয়ে আছে, তাবারী তা খুলে বলেন: আমরা যদি সালিহের অনুসরণ করি, অথচ সে আমাদেরই মতো একজন মানুষ, একা। সা'দীও একই কথা বলেন: সে এই অবস্থায় থাকতে যদি আমরা তার অনুসরণ করি। অর্থাৎ তারা যে গোমরাহির আশঙ্কা করছে, তা সালিহ (আঃ)-এর কোনো কথায় নয়। তাদের হিসাবে গোমরাহি আসবে এমন একজন মানুষের পেছনে চলার কাজটা থেকেই। তিনি কোন দিকে ডাকছেন, সে প্রশ্ন ওঠার আগেই।"
          },
          {
            "en": "Dalal is glossed with one voice. At-Tabari: dhahab 'an as-sawab, going away from what is right, and taking a course that is not straight. Al-Qurtubi: going away from what is right. Al-Baghawi: khata', mistake, and going away from what is right. Al-Muyassar: bu'd 'an as-sawab, being far from what is right. On the first word of their verdict the commentators agree, and the picture they share is of distance, a path left behind. It is on the second word, su'ur, that they part company, and widely.",
            "bn": "দালাল শব্দের ব্যাখ্যায় সবাই এক সুরে কথা বলেন। তাবারী বলেন, যাহাব ‘আনিস সাওয়াব: সঠিক থেকে সরে যাওয়া, আর বাঁকা পথ ধরা। কুরতুবী বলেন, সঠিক থেকে সরে যাওয়া। বাগাভী বলেন, খাতা’, ভুল, আর সঠিক থেকে সরে যাওয়া। মুয়াসসার বলে, বু‘দ ‘আনিস সাওয়াব, সঠিক থেকে দূরে থাকা। তাদের রায়ের প্রথম শব্দে তাফসীরকারেরা একমত, আর সবার ছবিতেই আছে দূরত্ব, পেছনে ফেলে আসা একটা পথ। পথ আলাদা হয়ে যায় দ্বিতীয় শব্দ সুউরে এসে, আর বেশ অনেকটা দূর পর্যন্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "Five Readings of Su'ur",
          "bn": "সুউরের পাঁচ রকম পাঠ"
        },
        "p": [
          {
            "en": "One group reads su'ur as madness. Al-Muyassar says it plainly: junun. Al-Qurtubi gives the same gloss and its root in usage, naqa mas'ura, a she-camel so intensely lively that she seems mad, and says Ibn 'Abbas mentioned it; he adds a poet's line about a camel you would think had su'ur when the journey shook her into a tiring pace. Al-Baghawi reports al-Farra' for madness, with the same image: a she-camel is called mas'ura when she is light-headed and roams aimlessly. Ma'arif al-Qur'an takes the word here, in Thamud's own mouth, as madness or insanity.",
            "bn": "একদল সুউরকে পড়েন পাগলামি অর্থে। মুয়াসসার সোজা বলে: জুনূন। কুরতুবী একই অর্থ দেন, আর ভাষায় এর ব্যবহারও দেখান: নাকা মাস‘ঊরা, এমন উটনী যে প্রচণ্ড চঞ্চলতায় পাগল বলে মনে হয়। তিনি বলেন, এ অর্থ ইবন আব্বাস (রাঃ) উল্লেখ করেছেন। সঙ্গে এক কবির পঙক্তিও আনেন, যেখানে সফরের ঝাঁকুনিতে ক্লান্তিকর চালে চলা উটনীকে দেখে মনে হয় তার সুউর হয়েছে। বাগাভী ফাররা থেকে পাগলামি অর্থই আনেন, একই ছবি দিয়ে: উটনী হালকা মাথার হয়ে উদ্দেশ্যহীন ঘুরে বেড়ালে তাকে মাস‘ঊরা বলা হয়। মাআরিফুল কুরআন বলে, এখানে শব্দটি সামূদের নিজেদের মুখের, আর অর্থ পাগলামি বা উন্মাদনা।"
          },
          {
            "en": "A second group reads it as torment or hardship. Al-Qurtubi reports Ibn 'Abbas a second time, now saying al-'adhab, torment, and adds that al-Farra' said the same. Al-Baghawi reports Ibn 'Abbas for torment, al-Hasan for severe torment, and Qatadah for 'ana', toil. At-Tabari gives Qatadah through two chains: in toil and torment, and in the second, error and toil. A third group takes su'ur as the plural of sa'ir, blazing fire. This is at-Tabari's own gloss, and al-Baghawi reports it from Sufyan ibn 'Uyayna; al-Qurtubi gives it from Abu 'Ubayda, who calls sa'ir the flame of fire.",
            "bn": "দ্বিতীয় দল এর অর্থ করেন আযাব বা কষ্ট। কুরতুবী ইবন আব্বাস (রাঃ) থেকে দ্বিতীয় একটি কথা আনেন, এবার অর্থ আল-‘আযাব, শাস্তি। তিনি যোগ করেন, ফাররাও তাই বলেছেন। বাগাভী ইবন আব্বাস (রাঃ) থেকে আনেন আযাব, হাসান থেকে কঠিন আযাব, আর কাতাদা থেকে ‘আনা’, হয়রানি। তাবারী কাতাদার কথা আনেন দুটি সূত্রে: একটিতে হয়রানি ও আযাব, অন্যটিতে গোমরাহি ও হয়রানি। তৃতীয় দল সুউরকে ধরেন সা‘ঈরের বহুবচন, মানে জ্বলন্ত আগুন। এটি তাবারীর নিজের ব্যাখ্যা। বাগাভী তা আনেন সুফিয়ান ইবন উয়াইনা থেকে, আর কুরতুবী আবু উবাইদা থেকে, যিনি সা‘ঈর বলতে বোঝান আগুনের শিখা।"
          },
          {
            "en": "Two smaller readings remain. As-Suddi, in al-Qurtubi, says: in burning, and al-Qurtubi cites a line on love as a madness that blazes. Mujahid, in al-Qurtubi, and Wahb, in al-Baghawi, say: far from the truth. Ibn 'Abbas stands on two sides of al-Qurtubi's list, and al-Farra' is given for madness by al-Baghawi and for torment by al-Qurtubi; each is reported here as his source reports him. Al-Qurtubi even ties two senses together: a mad camel runs this way and that from the sharpness flaming in it. The texts leave the choice open, and this article does the same.",
            "bn": "বাকি থাকে আরও দুটি ছোট পাঠ। কুরতুবীর বর্ণনায় সুদ্দী বলেন, জ্বলে-পুড়ে যাওয়া। কুরতুবী এক পঙক্তিও আনেন, যেখানে ভালোবাসাকে বলা হয়েছে দাউ দাউ জ্বলা এক পাগলামি। কুরতুবীর বর্ণনায় মুজাহিদ আর বাগাভীর বর্ণনায় ওয়াহব বলেন: সত্য থেকে দূরে থাকা। লক্ষ করুন, কুরতুবীর তালিকায় ইবন আব্বাস (রাঃ)-এর নাম দুই দিকেই আছে। আর ফাররা বাগাভীর বর্ণনায় পাগলামির পক্ষে, কুরতুবীর বর্ণনায় আযাবের পক্ষে। যার সূত্র যা বলে, এখানে তাঁকে সেভাবেই রাখা হলো। কুরতুবী দুটি অর্থকে জুড়েও দেন: পাগলা উট এদিক-ওদিক ছোটে, কারণ ভেতরে তীব্রতা জ্বলতে থাকে। কোনটি নিতে হবে, মূল লেখাগুলো তা খোলা রেখেছে। এ প্রবন্ধও খোলা রাখল।"
          }
        ]
      },
      {
        "h": {
          "en": "Obedience Counted as Loss",
          "bn": "আনুগত্যকেই লোকসান ধরা"
        },
        "p": [
          {
            "en": "Whatever su'ur means, several commentators read the clause as a forecast of what following would cost. Al-Qurtubi gives the sense of the whole verse: we would then be in shaqa' and 'ana', wretchedness and toil, from what would be laid on us. Al-Baghawi names the burden: toil and torment from the obedience to him that would bind us. As-Sa'di says: we would be misguided and wretched. In their reckoning the risk lay entirely on the side of obeying, and refusal looked like the safe course.",
            "bn": "সুউরের অর্থ যা-ই হোক, কয়েকজন তাফসীরকার বাক্যটিকে পড়েন অনুসরণের দামের হিসাব হিসেবে। কুরতুবী গোটা আয়াতের অর্থ বলেন এভাবে: তাহলে আমাদের উপর যা চাপবে, তাতে আমরা পড়ব শাকা’ আর ‘আনা’, দুর্দশা আর হয়রানিতে। বাগাভী বোঝাটার নাম বলে দেন: তার আনুগত্য আমাদের উপর যা বাধ্যতামূলক করবে, তা থেকে হয়রানি আর আযাব। সা'দী বলেন: আমরা হব পথভ্রষ্ট আর হতভাগা। তাদের হিসাবে সব ঝুঁকি ছিল মেনে চলার দিকে। না মানাটাই মনে হয়েছিল নিরাপদ পথ।"
          },
          {
            "en": "Ibn Kathir's lead-rope belongs to the same reckoning: by handing it to one of their own they would have failed and lost. What 54:24 captures is the moment before anything else happened, a people certain that the danger lay in following and that keeping their own counsel was the sensible choice. The verses that follow show where the loss really lay, and the articles on 54:27, 54:29 and 54:32 take the story there. This one stays with the calculation itself, because it is the part of the story a reader is most likely to repeat.",
            "bn": "ইবন কাসীরের সেই রশির কথাও একই হিসাবের অংশ: নিজেদের একজনের হাতে তা তুলে দিলে তারা ব্যর্থ হতো, লোকসানে পড়ত। ৫৪:২৪ আয়াত ধরে রাখে আর সবকিছু ঘটার আগের মুহূর্তটা। একটা জাতি নিশ্চিত যে বিপদ অনুসরণে, আর নিজেদের বুদ্ধিতে চলাই বুদ্ধিমানের কাজ। আসল লোকসান কোথায় ছিল, পরের আয়াতগুলো তা দেখায়, আর ৫৪:২৭, ৫৪:২৯ ও ৫৪:৩২ আয়াতের প্রবন্ধ কাহিনিকে সেখানে নিয়ে যায়। এ প্রবন্ধ থাকে হিসাবটার কাছেই, কারণ কাহিনির এই অংশটাই পাঠকের জীবনে আবার ঘটার সম্ভাবনা সবচেয়ে বেশি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sentence Turned on Its Speakers",
          "bn": "বক্তার দিকেই ফেরা বাক্য"
        },
        "p": [
          {
            "en": "As-Sa'di turns their sentence back on them. This very speech, he says, came from their misguidance and their wretchedness. They scorned to follow a messenger who was human, yet they did not scorn to be worshippers of trees, stones and images. Pride that would not take guidance from a man of flesh bowed readily before things that could neither speak nor guide. On his reading, the error and wretchedness they feared from obedience were already theirs, and the very words they used to describe the danger described their own state.",
            "bn": "সা'দী তাদের বাক্যটা তাদের দিকেই ফিরিয়ে দেন। তিনি বলেন, এ কথাটাই এসেছে তাদের গোমরাহি আর দুর্ভাগ্য থেকে। মানুষ রাসূলের অনুসরণ করতে তাদের নাক উঁচু হয়েছিল, অথচ গাছ, পাথর আর মূর্তির পূজারি হতে তাদের কোনো আপত্তি হয়নি। রক্তমাংসের একজন মানুষের কাছ থেকে হিদায়াত নিতে যে অহংকার বাধা দিল, সেই অহংকারই মাথা নোয়াল এমন জিনিসের সামনে, যা কথাও বলে না, পথও দেখায় না। তাঁর পাঠে যে গোমরাহি আর দুর্ভাগ্যের ভয় তারা আনুগত্যে দেখছিল, তা আগে থেকেই তাদের ছিল। বিপদ বোঝাতে যে শব্দ তারা বলল, তা আসলে তাদের নিজেদের অবস্থারই বিবরণ।"
          },
          {
            "en": "The surah makes a similar turn in its own wording. In 54:47 the same pair returns, fi dalalin wa su'ur, but now Allah is the speaker and the subject is the criminals. Ma'arif al-Qur'an notes both occurrences: in 54:24 the word is Thamud's own and means madness, while in 54:47 it is Allah's word and may also be taken as the Fire of Hell; the lexicologists, it says, use the word in both senses. Set side by side, the phrase Thamud used for the cost of obeying reappears as the description of where denial ends.",
            "bn": "সূরাটি নিজের শব্দেও একই রকম মোড় নেয়। ৫৪:৪৭ আয়াতে ঠিক এই জোড়াটি ফিরে আসে, ফী দালালিন ওয়া সুউর। তবে এবার বক্তা আল্লাহ, আর কথা অপরাধীদের নিয়ে। মাআরিফুল কুরআন দুটি জায়গাই লক্ষ করে। ৫৪:২৪ আয়াতে শব্দটি সামূদের নিজেদের, অর্থ পাগলামি। ৫৪:৪৭ আয়াতে তা আল্লাহর বাণী, আর সেখানে জাহান্নামের আগুন অর্থও নেওয়া যায়। মাআরিফুল কুরআন বলে, ভাষাবিদেরা শব্দটি দুই অর্থেই ব্যবহার করেন। পাশাপাশি রাখলে দেখা যায়, আনুগত্যের দাম বোঝাতে সামূদ যে কথা বলেছিল, তা-ই আবার ফিরে আসে অস্বীকারের শেষ ঠিকানার বিবরণ হয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Salih (AS) Untouched by It",
          "bn": "সালিহ (আঃ)-কে ছোঁয় না অভিযোগ"
        },
        "p": [
          {
            "en": "Nothing in the verse, or in any commentary fetched for it, lends the charge any weight. Salih (AS) is the one attacked: for being human, for being one of them, for standing alone. The Qur'an reports the words as Thamud's speech and answers them two verses later: they will know tomorrow who the insolent liar is. No commentary fetched for this verse attaches a hadith to it or gives an occasion of revelation, so none is quoted here.",
            "bn": "আয়াতে, কিংবা এর জন্য সংগ্রহ করা কোনো তাফসীরে, অভিযোগটির পক্ষে এক বিন্দু ভারও নেই। আক্রমণের লক্ষ্য সালিহ (আঃ): তিনি মানুষ, তিনি তাদেরই একজন, তিনি একা, এই তাঁর দোষ। কুরআন কথাগুলোকে সামূদের মুখের কথা হিসেবেই উদ্ধৃত করে, আর দুই আয়াত পরেই জবাব দেয়: কাল তারা জানবে, বড় মিথ্যুক দাম্ভিক আসলে কে। এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি, নাযিলের কোনো উপলক্ষও বলেনি। তাই এখানে কোনো হাদীস উদ্ধৃত হয়নি।"
          },
          {
            "en": "This must also be said plainly. Thamud are a people the Qur'an describes as having denied their messenger and been destroyed. The verse describes only what the text describes: the words one ancient people spoke about their prophet. It licenses nothing against any living person or community. It is no label for anyone who disagrees with a leader, a teacher or a preacher today, and no ground for calling any group Thamud. Its lesson points inward, towards how each reader hears.",
            "bn": "এ কথাও সোজাসুজি বলা দরকার। কুরআন সামূদকে বর্ণনা করে এমন এক জাতি হিসেবে, যারা নিজেদের রাসূলকে অস্বীকার করেছিল আর ধ্বংস হয়ে গিয়েছিল। আয়াতটি কেবল ততটুকুই বলে, যতটুকু কুরআনের ভাষ্যে আছে: প্রাচীন একটি জাতি তাদের নবীর ব্যাপারে কী বলেছিল। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। আজ কেউ কোনো নেতা, শিক্ষক বা বক্তার সঙ্গে দ্বিমত করলে তার গায়ে লাগানোর লেবেলও এটি নয়, কোনো দলকে সামূদ বলার ভিত্তিও নয়। এর শিক্ষা ভেতরের দিকে, প্রত্যেক পাঠক কীভাবে শোনেন সেদিকে।"
          },
          {
            "en": "That inward lesson is close at hand. Most people meet guidance through someone ordinary: a parent, a colleague, a younger relative, a voice in the minority. It is easy to ask, as Thamud asked, who this person is to tell us, and to feel the size of the crowd as proof. As-Sa'di's remark keeps the reader honest: the same pride that refuses a human messenger can follow a habit or a fashion without asking anything at all. The verse invites a check on both.",
            "bn": "ভেতরের সেই শিক্ষাটা খুব কাছেই। বেশির ভাগ মানুষের কাছে হিদায়াত আসে কোনো সাধারণ মানুষের মুখে: মা-বাবা, সহকর্মী, বয়সে ছোট কোনো আত্মীয়, কিংবা সংখ্যায় কম কোনো পক্ষের কণ্ঠ। সামূদের মতো প্রশ্ন তোলা সহজ: এ লোক আমাদের বলার কে? আর ভিড়ের আকারকেই প্রমাণ মনে করাও সহজ। সা'দীর কথাটা পাঠককে নিজের কাছে সৎ রাখে। যে অহংকার মানুষ রাসূলকে ফিরিয়ে দেয়, সেই অহংকারই কোনো প্রশ্ন না করে কোনো অভ্যাস বা চলতি হাওয়ার পেছনে চলতে পারে। আয়াতটি দুটোই যাচাই করে দেখতে ডাকে।"
          }
        ]
      }
    ]
  },
  "54:27": {
    "sections": [
      {
        "h": {
          "en": "After the Threat, a Sign",
          "bn": "হুমকির পরে নিদর্শন"
        },
        "p": [
          {
            "en": "Four verses earlier the account of Thamud opened in three Arabic words: kadhdhabat thamudu bi-n-nudhur, Thamud denied the warnings (54:23). They asked whether they should follow a single man from among themselves, and they called him an insolent liar (54:24, 54:25). Then came the reply: they will know tomorrow who the insolent liar is (54:26). The abridged Ibn Kathir reads that line as a warning, a threat and a sure promise. Our verse follows directly as Allah's next word: inna mursilu n-naqati fitnatan lahum fa-rtaqibhum wa-stabir.",
            "bn": "চারটি আয়াত আগে সামূদের কাহিনি শুরু হয়েছিল আরবি তিনটি শব্দে: কাযযাবাত সামূদু বিন-নুযুর, সামূদ সতর্কবাণী অস্বীকার করেছিল (৫৪:২৩)। তারা প্রশ্ন তুলেছিল, নিজেদেরই একজন মানুষের পেছনে চলবে কেন? তাঁকে তারা বলেছিল দাম্ভিক মিথ্যুক (৫৪:২৪, ৫৪:২৫)। তারপর জবাব এল: কাল তারা জানবে আসল দাম্ভিক মিথ্যুক কে (৫৪:২৬)। সংক্ষিপ্ত ইবন কাসীর এ বাক্যে দেখেন সতর্কবাণী, হুমকি আর নিশ্চিত প্রতিশ্রুতি। আমাদের আয়াত ঠিক এর পরেই আল্লাহর পরবর্তী কথা হয়ে আসে: ইন্না মুরসিলুন-নাকাতি ফিতনাতাল লাহুম ফারতাকিবহুম ওয়াসতাবির।"
          },
          {
            "en": "The verse is seven Arabic words long. Ma'arif al-Qur'an, writing on the whole passage, notes that the stories of these destroyed nations are told in detail on several occasions elsewhere in the Qur'an and are condensed here, each closing with the refrain asking how Allah's punishment and warnings were. So the verse does not retell the she-camel's story. It holds one moment: the sign announced, its purpose named, and two commands to the prophet. What followed, the water divided and the hamstringing, belongs to 54:28 and 54:29.",
            "bn": "আয়াতটি আরবিতে মাত্র সাতটি শব্দের। মাআরিফুল কুরআন পুরো অংশটির আলোচনায় বলে, ধ্বংস হয়ে যাওয়া এই জাতিগুলোর কাহিনি কুরআনের অন্য জায়গায় একাধিকবার বিস্তারিত এসেছে, আর এখানে এসেছে সংক্ষেপে। প্রতিটির শেষে ফিরে আসে একই প্রশ্ন: কেমন ছিল আমার শাস্তি আর সতর্কবাণী? তাই এ আয়াত উষ্ট্রীর পুরো কাহিনি নতুন করে শোনায় না, ধরে রাখে কেবল একটি মুহূর্ত: নিদর্শনের ঘোষণা, তার উদ্দেশ্য, আর নবীকে দেওয়া দুটি আদেশ। এরপর যা ঘটেছে, পানির ভাগ আর উষ্ট্রীর পা কেটে ফেলা, তা আছে ৫৪:২৮ ও ৫৪:২৯ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sending Meant Bringing Out",
          "bn": "পাঠানো মানে বের করে আনা"
        },
        "p": [
          {
            "en": "Mursilu n-naqati: senders of the she-camel, rendered here as We are sending. The commentators gloss the word with others of the same shape. At-Tabari has ba'ithu, those who raise her up; al-Muyassar has mukhriju, those who bring her out; al-Qurtubi has mukhrijuha, and al-Baghawi joins both, ba'ithuha wa-mukhrijuha. Sending, in their reading, meant bringing her out. At-Tabari says from where: she was the she-camel Thamud had asked Salih (AS) for, from the hadbah, the high rocky ground, out of which they had asked him to raise her.",
            "bn": "মুরসিলুন-নাকাতি: উষ্ট্রীর প্রেরক, বাংলায় বলা যায় আমি উষ্ট্রী পাঠাচ্ছি। তাফসীরকারেরা শব্দটির ব্যাখ্যা দেন একই গড়নের অন্য শব্দে। তাবারী বলেন বাইসূ, অর্থাৎ যারা তাকে উঠিয়ে আনবে। মুয়াসসার বলে মুখরিজূ, যারা বের করে আনবে। কুরতুবী বলেন মুখরিজূহা, আর বাগাভী দুটোকেই একসঙ্গে রাখেন: বাইসূহা ওয়া মুখরিজূহা। তাঁদের পাঠে পাঠানো মানে তাকে বের করে আনা। কোথা থেকে, তাবারী তা-ও বলেন। সামূদ সালিহ (আঃ)-এর কাছে এই উষ্ট্রীই চেয়েছিল, হাদবা থেকে, অর্থাৎ উঁচু পাথুরে ভূমি থেকে। সেখান থেকেই তাকে বের করে আনার দাবি তারা তুলেছিল।"
          },
          {
            "en": "Each commentator adds a line on that request. At-Tabari calls her a sign for them, and a proof for Salih (AS) of the reality of his prophethood and the truth of his word. Al-Baghawi says they were being obstinate with him (ta'annatu), asking him to bring out of a rock a red she-camel, heavy with young. Ibn Kathir says Allah brought out for them a great she-camel, heavy with young, from a solid rock, in accordance with what they had asked, so that she would be Allah's proof against them.",
            "bn": "সেই দাবি নিয়ে প্রত্যেক তাফসীরকার একটা করে কথা যোগ করেন। তাবারীর ভাষায় উষ্ট্রী ছিল তাদের জন্য নিদর্শন, আর সালিহ (আঃ)-এর পক্ষে প্রমাণ যে তাঁর নবুওয়াত সত্য, তাঁর কথাও সত্য। বাগাভী বলেন, তারা তাঁর সঙ্গে জেদ ধরেছিল (তাআন্নাতূ)। দাবি ছিল, পাথরের ভেতর থেকে লাল রঙের এক গর্ভবতী উষ্ট্রী বের করে আনতে হবে। ইবন কাসীর বলেন, তারা যেমন চেয়েছিল ঠিক তেমনি আল্লাহ নিরেট পাথর থেকে তাদের জন্য বিশাল এক গর্ভবতী উষ্ট্রী বের করে আনলেন, যাতে সে তাদের বিরুদ্ধে আল্লাহর প্রমাণ হয়ে থাকে।"
          },
          {
            "en": "Al-Qurtubi adds a narration introduced only with fa-ruwiya, it is narrated: that Salih (AS) prayed two rak'ahs and made supplication, and the rock they had specified split open and a she-camel came out. He gives no chain and no grading for it, so it is reported here as he frames it, a narration and nothing firmer. The fuller account of the emergence and the terms at the well is in the article on 26:155, a verse the abridged Ibn Kathir cites in this same passage.",
            "bn": "কুরতুবী একটি বর্ণনা আনেন শুধু 'ফারুবিয়া', অর্থাৎ 'বর্ণিত আছে' বলে। বর্ণনাটি হলো, সালিহ (আঃ) দুই রাকআত নামাজ পড়ে দোয়া করলেন। তখন তাদের ঠিক করে দেওয়া পাথরটি ফেটে গেল, আর বেরিয়ে এল একটি উষ্ট্রী। কুরতুবী এর কোনো সনদ দেননি, মানও বলেননি। তাই এখানে বর্ণনাটি তিনি যেভাবে এনেছেন সেভাবেই রাখা হলো, এর বেশি জোর দিয়ে নয়। উষ্ট্রীর বের হয়ে আসা আর কূপের পালার পুরো বিবরণ আছে ২৬:১৫৫ আয়াতের প্রবন্ধে। সংক্ষিপ্ত ইবন কাসীর এই একই আলোচনায় সে আয়াতটি উদ্ধৃত করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Six Glosses for Fitna",
          "bn": "ফিতনার ছয় ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Fitnatan lahum: a trial for them. Every commentator consulted for this verse glosses the word from the same family of meaning. Ibn Kathir and al-Muyassar say ikhtibaran lahum, as a testing of them, and al-Qurtubi says ikhtibaran too. Al-Baghawi says mihnatan wa-ikhtibaran, an ordeal and a testing. As-Sa'di says ikhtibaran minhu lahum wa-imtihanan, a testing from Him for them and an examination. At-Tabari says ibtila'an lahum wa-ikhtibaran, a trial for them and a testing. On this word the six agree, and none of them reads it any other way here.",
            "bn": "ফিতনাতাল লাহুম: তাদের জন্য পরীক্ষা। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, সবগুলোই শব্দটির ব্যাখ্যা দেয় কাছাকাছি অর্থের শব্দ দিয়ে। ইবন কাসীর আর মুয়াসসার বলেন ইখতিবারান লাহুম, তাদের যাচাই করার জন্য। কুরতুবীও বলেন ইখতিবারান। বাগাভী বলেন মিহনাতান ওয়া ইখতিবারান, কঠিন পরীক্ষা ও যাচাই। সা'দী বলেন ইখতিবারান মিনহু লাহুম ওয়া ইমতিহানান, তাঁর পক্ষ থেকে তাদের যাচাই ও পরীক্ষা। তাবারী বলেন ইবতিলাআন লাহুম ওয়া ইখতিবারান, তাদের জন্য পরীক্ষা ও যাচাই। এ শব্দে ছয়টি তাফসীরই একমত। এখানে কেউ একে অন্য কোনো অর্থে পড়েননি।"
          },
          {
            "en": "At-Tabari spells out what was being tested, as a question with two sides. Once the she-camel was sent, would they believe in Allah, follow Salih (AS) and accept the tawhid he called them to? Or would they call him a liar and disbelieve in Allah? The sign does not settle that question; it puts it to them. Al-Qurtubi adds a note of grammar that points the same way: fitnatan is a maf'ul lahu, an object of purpose. The she-camel was sent for the sake of the testing.",
            "bn": "কী যাচাই হচ্ছিল, তাবারী তা খুলে বলেন দুই দিকের এক প্রশ্নে। উষ্ট্রী পাঠানোর পর তারা কি আল্লাহর উপর ঈমান আনবে, সালিহ (আঃ)-এর অনুসরণ করবে, আর তিনি যে তাওহিদের দিকে ডাকছেন তা মেনে নেবে? নাকি তাঁকে মিথ্যুক বলবে আর আল্লাহকে অস্বীকার করবে? নিদর্শন প্রশ্নের মীমাংসা করে না, প্রশ্নটা তাদের সামনে রাখে। কুরতুবী ব্যাকরণের একটা কথা যোগ করেন, যা একই দিকে ইঙ্গিত করে। ফিতনাতান শব্দটি মাফঊল লাহু, অর্থাৎ উদ্দেশ্য বোঝানো কর্ম। উষ্ট্রী পাঠানো হয়েছিল পরীক্ষারই জন্য।"
          },
          {
            "en": "Whose she-camel was she? The verse says only an-naqah, the she-camel. At-Tabari, explaining the commands that follow, names her naqat Allah: wait, he has Allah tell Salih (AS), and see what they will do with Allah's she-camel. The possessive is his wording on this verse, and it is reported here as his phrase rather than the verse's. It fits his reading of the test, since what they did to her would show what they did with a sign that belonged to Allah.",
            "bn": "উষ্ট্রীটি কার? আয়াতে আছে শুধু আন-নাকা, উষ্ট্রীটি। পরের আদেশগুলোর ব্যাখ্যায় তাবারী তাকে বলেন নাকাতুল্লাহ, আল্লাহর উষ্ট্রী। তাঁর ভাষ্যে আল্লাহ সালিহ (আঃ)-কে বলছেন, অপেক্ষা করো, দেখো তারা আল্লাহর উষ্ট্রীর সঙ্গে কী করে। \"আল্লাহর\" কথাটি এখানে তাবারীর নিজের ভাষা, আয়াতের নয়। তাই এখানে তা তাঁর কথা হিসেবেই রাখা হলো। পরীক্ষা নিয়ে তাঁর পাঠের সঙ্গে কথাটা মিলে যায়। উষ্ট্রীর সঙ্গে তারা কী করে, তাতেই বোঝা যাবে আল্লাহর নিদর্শনের সঙ্গে তারা কী করল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Gift Was the Exam",
          "bn": "নিয়ামতটাই ছিল পরীক্ষা"
        },
        "p": [
          {
            "en": "As-Sa'di brings out something the others leave implicit. Allah sent the she-camel, he writes, as one of the greatest blessings upon them (min akbar an-ni'am 'alayhim): a sign among the signs of Allah, and a blessing from whose udder they drew milk enough for all of them. Then he moves straight to the verse's word: fitnatan lahum, a testing from Him for them. In his reading the gift and the trial are not two different things. The very creature that fed them was the examination they were sitting.",
            "bn": "অন্যরা যা ইঙ্গিতে রেখে দেন, সা'দী তা সামনে আনেন। তিনি লেখেন, আল্লাহ উষ্ট্রীটি পাঠিয়েছিলেন তাদের উপর সবচেয়ে বড় নিয়ামতগুলোর একটি হিসেবে (মিন আকবারিন নিআমি আলাইহিম)। সে ছিল আল্লাহর নিদর্শনগুলোর একটি, আবার এমন এক নিয়ামত, যার ওলানের দুধে তাদের সবার চলে যেত। এর পরপরই তিনি আসেন আয়াতের শব্দে: ফিতনাতাল লাহুম, তাঁর পক্ষ থেকে তাদের যাচাই। তাঁর পাঠে নিয়ামত আর পরীক্ষা আলাদা দুটি জিনিস নয়। যে প্রাণী তাদের খাওয়াচ্ছিল, সে-ই ছিল তাদের পরীক্ষার খাতা।"
          },
          {
            "en": "That is worth sitting with. We tend to file blessings and trials in separate drawers, the first to be enjoyed and the second to be endured. As-Sa'di's sentence joins them. A gift is also a question about what its receiver will do with it. Thamud asked for a wonder, received it as they had described it, and the wonder became the measure of them. The verse does not say the test was heavy. It says only that it was a test, and that their response would be watched.",
            "bn": "কথাটা নিয়ে একটু থামা দরকার। আমরা সাধারণত নিয়ামত আর পরীক্ষাকে দুই আলাদা তাকে তুলে রাখি। প্রথমটা উপভোগের জন্য, দ্বিতীয়টা সহ্য করার জন্য। সা'দীর বাক্য দুটোকে এক করে দেয়। প্রতিটি দানই আসলে প্রশ্নও: যে পেল, সে এটা দিয়ে কী করবে? সামূদ এক আশ্চর্য নিদর্শন চেয়েছিল, যেমনটা বলেছিল তেমনটাই পেয়েছিল। আর সেই নিদর্শনই হয়ে গেল তাদের মাপার দাঁড়িপাল্লা। আয়াত বলে না যে পরীক্ষাটা ভারী ছিল। শুধু বলে, এটা পরীক্ষা, আর তাদের আচরণের দিকে নজর রাখা হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Watching for Which Outcome",
          "bn": "নজর কোন পরিণতির দিকে"
        },
        "p": [
          {
            "en": "Fa-rtaqibhum: so watch them. Ibn Kathir says the command is addressed to Allah's servant and messenger Salih (AS), and at-Tabari and al-Muyassar also name him as the person spoken to. At-Tabari renders the verb with two of his own, intazirhum wa-tabassar, wait for them and look closely at what they will do with her. Al-Qurtubi says wait for what they do, and al-Baghawi says wait for what they are going to do. For these three the watching is fixed on the people's conduct toward the sign.",
            "bn": "ফারতাকিবহুম: তাই তাদের লক্ষ্য করো। ইবন কাসীর বলেন, আদেশটি আল্লাহর বান্দা ও রাসূল সালিহ (আঃ)-কে। তাবারী আর মুয়াসসারও বলেন, কথাটা তাঁকেই বলা হচ্ছে। তাবারী ক্রিয়াটির অর্থ বলেন নিজের দুটি ক্রিয়া দিয়ে: ইনতাযিরহুম ওয়া তাবাসসার, তাদের জন্য অপেক্ষা করো, আর ভালো করে দেখো উষ্ট্রীর সঙ্গে তারা কী করে। কুরতুবী বলেন, তারা কী করে তার অপেক্ষা করো। বাগাভীও বলেন, তারা কী করতে যাচ্ছে তার অপেক্ষা করো। এই তিনজনের পাঠে নজর থাকে নিদর্শনের প্রতি মানুষের আচরণের দিকে।"
          },
          {
            "en": "Al-Muyassar points the watching elsewhere: wait, O Salih, for the punishment that will come down upon them. Ibn Kathir keeps it open: wait for what their affair will come to. As-Sa'di holds both readings and joins them with aw, or: watch for what will befall them, or watch whether they will believe or disbelieve. So one reading watches the people's choice, and another watches the end that Allah will bring. The commentators record both, and this article keeps them both without choosing between them.",
            "bn": "মুয়াসসার নজরটা অন্য দিকে ঘোরায়: হে সালিহ, তাদের উপর যে আযাব নেমে আসবে তার অপেক্ষা করো। ইবন কাসীর কথাটা খোলা রাখেন: তাদের ব্যাপারটা শেষে কোথায় গিয়ে দাঁড়ায়, তার অপেক্ষা করো। সা'দী দুই পাঠই রাখেন, আর 'আও' বা 'অথবা' দিয়ে জুড়ে দেন। তাদের উপর কী নেমে আসে তা লক্ষ্য করো, অথবা লক্ষ্য করো তারা ঈমান আনে নাকি কুফরি করে। তাহলে একটি পাঠ দেখে মানুষের বেছে নেওয়া পথ, আরেক পাঠ দেখে আল্লাহ যে পরিণতি আনবেন। তাফসীরকারেরা দুটোই লিখে রেখেছেন। এ প্রবন্ধও কোনোটাকে বেছে না নিয়ে দুটোই রাখল।"
          }
        ]
      },
      {
        "h": {
          "en": "Patience Without a Stated Object",
          "bn": "যে ধৈর্যের বিষয় বলা নেই"
        },
        "p": [
          {
            "en": "Wa-stabir: and be patient. The verse names no object for the patience, and the commentators supply different ones. At-Tabari reads it as patience in the watching itself: be patient in waiting on them, and do not hasten. Al-Baghawi gives the same first, patience in watching them, and then adds, under wa-qila, it is said, patience over the harm that reaches you. Al-Qurtubi takes that second reading as the meaning: be patient with their harm (adhahum). Al-Muyassar joins two fronts: be patient in calling them, and with their harm to you.",
            "bn": "ওয়াসতাবির: আর ধৈর্য ধরো। কিসের উপর ধৈর্য, আয়াত তা বলেনি। তাফসীরকারেরা ভিন্ন ভিন্ন বিষয় বসান। তাবারী একে পড়েন অপেক্ষার ভেতরের ধৈর্য হিসেবে: তাদের অপেক্ষায় ধৈর্য ধরো, তাড়াহুড়া কোরো না। বাগাভীও প্রথমে একই কথা বলেন, তাদের লক্ষ্য করার ধৈর্য। তারপর 'ওয়া কীলা', অর্থাৎ 'বলা হয়' দিয়ে যোগ করেন, তোমার উপর যে কষ্ট আসে তাতে ধৈর্য। কুরতুবী এই দ্বিতীয় পাঠটিকেই অর্থ হিসেবে নেন: তাদের দেওয়া কষ্টে (আযাহুম) ধৈর্য ধরো। মুয়াসসার দুটি দিক একসঙ্গে রাখে: তাদের দাওয়াত দেওয়ায় ধৈর্য, আর তোমাকে দেওয়া তাদের কষ্টে ধৈর্য।"
          },
          {
            "en": "As-Sa'di keeps the patience on the work itself: be patient in your calling them. Ibn Kathir widens it into a promise: be patient with them, for the final outcome is yours, and victory is yours, in this world and the Hereafter. Laid side by side, the readings name four places where patience is asked for: in waiting without hurrying, in bearing harm, in going on with the call, and in trusting the end. Each commentator names the front he sees; the verse's single word, left without an object, leaves room for them all.",
            "bn": "সা'দী ধৈর্যকে রাখেন কাজের উপরেই: তাদের দাওয়াত দিয়ে যাওয়ায় ধৈর্য ধরো। ইবন কাসীর একে আরও বড় করে প্রতিশ্রুতিতে নিয়ে যান: তাদের ব্যাপারে ধৈর্য ধরো, কেননা শেষ পরিণতি তোমারই, বিজয়ও তোমার, দুনিয়াতে আর আখিরাতে। পাঠগুলো পাশাপাশি রাখলে ধৈর্যের চারটি জায়গা চোখে পড়ে: তাড়াহুড়া না করে অপেক্ষা, কষ্ট সহ্য করা, দাওয়াত চালিয়ে যাওয়া, আর পরিণতির উপর আস্থা। প্রত্যেক তাফসীরকার যে দিকটা দেখেছেন, সেটার কথাই বলেছেন। আয়াতের একটিমাত্র শব্দ কোনো বিষয় না বলে সবগুলোর জন্যই জায়গা রেখে দিয়েছে।"
          },
          {
            "en": "Two commentators stop on the form of the word. At-Tabari notes that in wa-stabir the original letter was ta, which was turned into ta', and that the verb is the ifta'ala pattern built from sabr, patience. Al-Qurtubi gives the reason for the change: the ta became ta' to agree with the sad in itbaq, a quality of articulation that the two letters share. The shift is a matter of pronunciation. Neither commentator draws a further meaning from it, and this article does not add any.",
            "bn": "দুজন তাফসীরকার শব্দটির গড়ন নিয়ে থামেন। তাবারী বলেন, ওয়াসতাবির শব্দে মূল হরফ ছিল তা (ت), যা বদলে ত্বা (ط) হয়েছে। ক্রিয়াটি সবর বা ধৈর্য থেকে ইফতাআলা ছাঁচে গড়া। বদলের কারণ বলেন কুরতুবী: সোয়াদের সঙ্গে ইতবাকে মিল রাখতে তা হয়েছে ত্বা। ইতবাক উচ্চারণের এমন এক গুণ, যা দুই হরফেই আছে। বদলটা উচ্চারণের ব্যাপার। দুজনের কেউই এ থেকে বাড়তি কোনো অর্থ বের করেননি, এ প্রবন্ধও করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Closed Story, Not a Label",
          "bn": "শেষ হওয়া কাহিনি, কারও তকমা নয়"
        },
        "p": [
          {
            "en": "This must be said plainly. Thamud are a people the Qur'an describes as having denied their messenger and been destroyed; 54:31 tells of the single blast that ended them. The verse describes only what the text describes: a sign sent to one ancient people, a test set before them, and commands given to their prophet. It licenses nothing against any living person or community. It is no verdict on anyone alive today, no ground for calling any group Thamud, and no warrant to despise a single living soul.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। কুরআনের বর্ণনায় সামূদ এমন এক জাতি, যারা তাদের রাসূলকে অস্বীকার করেছিল এবং ধ্বংস হয়ে গিয়েছিল। ৫৪:৩১ আয়াত বলে সেই একটিমাত্র গর্জনের কথা, যা তাদের শেষ করে দিয়েছিল। এ আয়াত কেবল ততটুকুই বলে, যতটুকু কুরআনের ভাষ্যে আছে। প্রাচীন এক জাতির কাছে পাঠানো নিদর্শন, তাদের সামনে রাখা পরীক্ষা, আর তাদের নবীকে দেওয়া আদেশ। আজ জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। এটি আজকের কারও উপর রায় নয়, কোনো দলকে সামূদ বলে ডাকার ভিত্তি নয়, কোনো জীবিত মানুষকে তুচ্ছ করার ছাড়পত্রও নয়।"
          },
          {
            "en": "Nor does the verse place Thamud on a modern map. The commentators consulted for it speak of a rock and of the high rocky ground they had pointed to, and go no further; this article stops where they stop. None of them attaches a hadith to this verse, so none is quoted here. And nothing in the verse or its glosses points to any fault in Salih (AS). He is the one addressed, commanded to watch and to be patient, with the promise, in Ibn Kathir's words, that the final outcome is his.",
            "bn": "আয়াতটি সামূদকে আজকের কোনো মানচিত্রেও বসায় না। এর জন্য যে তাফসীরগুলো পড়া হয়েছে, সেগুলো একটি পাথর আর তাদের দেখিয়ে দেওয়া উঁচু পাথুরে ভূমির কথা বলে, এর বেশি যায় না। এ প্রবন্ধও সেখানেই থামছে। কোনো তাফসীরকার এ আয়াতের সঙ্গে কোনো হাদিস যুক্ত করেননি, তাই এখানেও কোনো হাদিস আনা হলো না। আর আয়াতে বা তার ব্যাখ্যায় সালিহ (আঃ)-এর কোনো ত্রুটির ইঙ্গিত নেই। কথা তাঁকেই বলা হচ্ছে। তাঁকে বলা হয়েছে লক্ষ্য রাখতে আর ধৈর্য ধরতে, সঙ্গে ইবন কাসীরের ভাষায় এই প্রতিশ্রুতি যে শেষ পরিণতি তাঁরই।"
          }
        ]
      },
      {
        "h": {
          "en": "Waiting Well, Not Forcing",
          "bn": "জোর নয়, সুন্দর অপেক্ষা"
        },
        "p": [
          {
            "en": "What the verse asked of its first hearer it asks, in smaller measure, of anyone who calls others to the good. Salih (AS) had delivered his message and been called a liar for it. He was not told to argue harder or to bring the punishment nearer. He was told, in at-Tabari's words, to wait and not hasten, and in the words of others to bear the harm and keep calling. The result belonged to Allah. What was left in human hands was the watching, the patience and the call.",
            "bn": "যে-ই মানুষকে ভালোর দিকে ডাকে, তার কাছেও আয়াত ছোট পরিসরে তা-ই চায়, যা চেয়েছিল তার প্রথম শ্রোতার কাছে। সালিহ (আঃ) বার্তা পৌঁছে দিয়েছিলেন, আর জবাবে লোকেরা তাঁকে মিথ্যুক বলেছিল। তাঁকে আরও জোরে তর্ক করতে বলা হয়নি, আযাব কাছে টেনে আনতেও বলা হয়নি। তাবারীর ভাষায় তাঁকে বলা হয়েছিল অপেক্ষা করতে, তাড়াহুড়া না করতে। অন্যদের ভাষায় কষ্ট সইতে আর দাওয়াত চালিয়ে যেতে। ফল ছিল আল্লাহর হাতে। মানুষের হাতে বাকি ছিল শুধু লক্ষ্য রাখা, ধৈর্য আর দাওয়াত।"
          },
          {
            "en": "For the reader there are two questions here. The first is about gifts: what did I ask for, receive, and fail to recognise as a test of what I would do with it? The second is about the people I hope will change. Can I keep watching with patience, without forcing the outcome and without giving up on them? Thamud failed their test, as the next two verses show. The verse that sets that test before them also shows a prophet told to wait well, and that waiting is what the reader is invited to learn.",
            "bn": "পাঠকের জন্য এখানে দুটি প্রশ্ন। প্রথমটি নিয়ামত নিয়ে: কী চেয়েছিলাম, পেয়েও গেছি, অথচ বুঝিনি যে এটা নিয়ে আমি কী করি, সেটাই পরীক্ষা? দ্বিতীয়টি সেই মানুষদের নিয়ে, যাদের বদলে যাওয়ার আশা করি। ফল জোর করে না চাপিয়ে, আবার তাদের থেকে হাল না ছেড়ে, আমি কি ধৈর্য ধরে লক্ষ্য রাখতে পারি? সামূদ তাদের পরীক্ষায় ব্যর্থ হয়েছিল, পরের দুই আয়াতে তা স্পষ্ট। যে আয়াত তাদের সামনে সেই পরীক্ষা রাখে, সেই আয়াতই দেখায় একজন নবীকে, যাঁকে বলা হয়েছে সুন্দরভাবে অপেক্ষা করতে। পাঠকের শেখার বিষয় সেই অপেক্ষাটাই।"
          }
        ]
      }
    ]
  },
  "54:29": {
    "sections": [
      {
        "h": {
          "en": "Four Words Before the Refrain",
          "bn": "ধুয়ার আগে চারটি শব্দ"
        },
        "p": [
          {
            "en": "Fa-nadaw sahibahum fa-ta'ata fa-'aqara: but they called their companion, and he dared, and hamstrung her. In Arabic the verse is four words, three of them opening with the particle fa, and the she-camel is not named in it at all; the translation has to supply her in brackets. It belongs to the account of Thamud that opened at 54:23 with their denial of the warnings. At 54:27 the she-camel was announced as a trial for them, and at 54:28 Salih (AS) was told to inform them that the water was shared between them and her.",
            "bn": "ফানাদাও সাহিবাহুম ফাতাআতা ফাআকারা: শেষে তারা তাদের সঙ্গীকে ডাকল, সে দুঃসাহস দেখাল, আর উটনীর পা কেটে দিল। আরবিতে আয়াতটি মাত্র চারটি শব্দের। তার তিনটিই শুরু হয়েছে ফা অব্যয় দিয়ে। উটনীর নাম আয়াতে একবারও আসেনি, অনুবাদককে বন্ধনীতে তা যোগ করে দিতে হয়। সামূদের যে কাহিনি ৫৪:২৩ আয়াতে সতর্কবাণী অস্বীকারের কথা দিয়ে শুরু হয়েছিল, এ আয়াত তারই অংশ। ৫৪:২৭ আয়াতে উটনীকে তাদের জন্য পরীক্ষা বলে ঘোষণা করা হয়েছিল। ৫৪:২৮ আয়াতে সালিহ (আঃ)-কে বলা হয়েছিল, তাদের জানিয়ে দাও যে পানি তাদের আর উটনীর মধ্যে ভাগ করা।"
          },
          {
            "en": "What follows comes fast. At 54:30 the surah asks how Allah's punishment and warnings were, the line already heard at 54:16, 54:18 and 54:21, and 54:31 answers it: a single blast, after which they were like the dry fragments of a pen-builder's fence. The abridged Ibn Kathir, on the passage, says they all perished and none of them remained. The she-camel's coming, the well and the terms of the sharing are taken up in the articles on 26:155 and 54:27 and are not retold here. This verse holds one moment only: how the deed was brought about.",
            "bn": "এরপর সব ঘটে দ্রুত। ৫৪:৩০ আয়াতে প্রশ্ন আসে, কেমন ছিল আল্লাহর শাস্তি ও সতর্কবাণী। এ বাক্য এর আগেও শোনা গেছে ৫৪:১৬, ৫৪:১৮ ও ৫৪:২১ আয়াতে। ৫৪:৩১ আয়াত তার জবাব দেয়: একটিমাত্র প্রচণ্ড শব্দ, আর তারা হয়ে গেল খোঁয়াড়ের বেড়ার শুকনো ভাঙা ডালপালার মতো। সংক্ষিপ্ত ইবন কাসীর এই অংশের ব্যাখ্যায় বলেন, তারা সবাই ধ্বংস হয়ে গেল, একজনও বাকি রইল না। উটনীর আগমন, কূপ আর পানি ভাগের শর্তের কথা ২৬:১৫৫ ও ৫৪:২৭ আয়াতের প্রবন্ধে আছে, এখানে তা আবার বলা হচ্ছে না। এ আয়াত ধরে রাখে কেবল একটি মুহূর্ত: কাজটা ঘটানো হলো কীভাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Voice Raised for One Act",
          "bn": "এক কাজের জন্য হাঁক"
        },
        "p": [
          {
            "en": "Fa-nadaw: so they called out. At-Tabari makes the subject explicit. Thamud, he says, called out to their companion, the one who hamstrung the she-camel, Qudar ibn Salif, so that he would hamstring her, haddan minhum lahu 'ala dhalik: as an urging from them to him to do it. On his reading the call was not a greeting and not a summons to a council. It was a push toward a single act, and the act was named in the push. The people did the calling; the man was the one called.",
            "bn": "ফানাদাও: তখন তারা হাঁক দিল। কারা ডাকল, তাবারী তা খুলে বলেন। সামূদ জাতি তাদের সঙ্গীকে ডেকেছিল, সেই লোককে যে উটনীর পা কেটেছিল, কুদার ইবন সালিফ। ডেকেছিল যেন সে উটনীর পা কাটে। তাবারীর ভাষায়, হাদ্দান মিনহুম লাহু আলা যালিক: কাজটা করতে তাকে তাদের পক্ষ থেকে উসকানি। তাঁর ব্যাখ্যায় এ ডাক কুশল জিজ্ঞাসা ছিল না, পরামর্শসভায় ডাকাও ছিল না। এ ছিল একটিমাত্র কাজের দিকে ঠেলে দেওয়া, আর কাজটার নাম সেই ঠেলার মধ্যেই ছিল। ডাকল গোটা জাতি, ডাক শুনল একজন।"
          },
          {
            "en": "Al-Qurtubi and al-Muyassar use the same word for that call. They called him, both say, bi-l-hadd 'ala 'aqriha, with urging to hamstring her. Hadd is to press someone on, to spur him toward a thing. None of the three describes a people weighing the matter among themselves, and the verse describes none either. It moves straight from the warning about the shared water to a voice raised and a man sent for. What the commentators add is the purpose of the voice: it was raised to get the deed done by someone's hand.",
            "bn": "কুরতুবী আর মুয়াসসার এ ডাকের জন্য একই শব্দ ব্যবহার করেন। দুজনেই বলেন, তারা তাকে ডেকেছিল বিল-হাদ্দি আলা আকরিহা, অর্থাৎ উটনীর পা কাটতে উসকে দিয়ে। হাদ্দ মানে কাউকে তাড়া দেওয়া, কোনো কাজের দিকে খোঁচা দিয়ে এগিয়ে দেওয়া। তিনজনের কেউই বলেন না যে লোকেরা নিজেদের মধ্যে বসে ব্যাপারটা ভেবে দেখেছিল। আয়াতও তেমন কিছু বলে না। ভাগ করা পানির সতর্কবাণী থেকে আয়াত সরাসরি চলে আসে একটা হাঁকে, একজন লোককে ডেকে আনায়। তাফসীরকারেরা যোগ করেন সেই হাঁকের উদ্দেশ্য: কারও না কারও হাত দিয়ে কাজটা করিয়ে নেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Own Man, and His Name",
          "bn": "তাদেরই লোক, আর তার নাম"
        },
        "p": [
          {
            "en": "Sahibahum: their companion. The word makes him one of them, their own man, and the verse goes no further than that. The commentators supply a name. Ibn Kathir writes that the mufassirun say he is the one who hamstrung the she-camel, that his name was Qudar ibn Salif, and that he was the most wretched of his people. He links him to 91:12, idh inba'atha ashqaha, when the most wretched of them rose up. At-Tabari and al-Baghawi give the same name, Qudar ibn Salif, without further comment.",
            "bn": "সাহিবাহুম: তাদের সঙ্গী। শব্দটা তাকে তাদেরই একজন বানায়, তাদের নিজেদের লোক। আয়াত এর বেশি কিছু বলে না। নামটা আসে তাফসীরকারদের কাছ থেকে। ইবন কাসীর লেখেন, মুফাসসিরগণ বলেন সে-ই উটনীর পা কেটেছিল, তার নাম কুদার ইবন সালিফ, আর সে ছিল তার জাতির সবচেয়ে হতভাগা লোক। তিনি তাকে মিলিয়ে দেখান ৯১:১২ আয়াতের সঙ্গে: ইযিনবাআসা আশকাহা, যখন তাদের সবচেয়ে হতভাগা লোকটি উঠে দাঁড়াল। তাবারী আর বাগাভীও একই নাম দেন, কুদার ইবন সালিফ, আর কোনো মন্তব্য করেন না।"
          },
          {
            "en": "Al-Qurtubi handles the name more cautiously. He writes yuqalu fi ismihi, it is said regarding his name, Qudar ibn Salif, and so marks it as a report. As-Sa'di gives no name at all. For him the companion is the one who carried out the hamstringing himself, the most wretched of the tribe, and that description is all he needs. So the name stands in this article as the commentators give it: a report several of them carry, not a word of the verse. What the verse fixes is his relation to them. He was theirs.",
            "bn": "কুরতুবী নামটা নিয়ে একটু বেশি সাবধান। তিনি লেখেন ইউকালু ফী ইসমিহি, তার নাম সম্পর্কে বলা হয়, কুদার ইবন সালিফ। এভাবে তিনি একে বর্ণনা হিসেবেই চিহ্নিত করেন। সা'দী কোনো নামই দেন না। তাঁর কাছে এই সঙ্গী সেই লোক, যে নিজ হাতে উটনীর পা কেটেছিল, গোত্রের সবচেয়ে হতভাগা মানুষ। এ পরিচয়ই তাঁর জন্য যথেষ্ট। তাই এ প্রবন্ধে নামটা থাকছে তাফসীরকারেরা যেভাবে দিয়েছেন সেভাবে: কয়েকজনের বহন করা একটা বর্ণনা হিসেবে, আয়াতের কোনো শব্দ হিসেবে নয়। আয়াত যা পাকা করে দেয় তা তাদের সঙ্গে তার সম্পর্ক। সে ছিল তাদেরই লোক।"
          }
        ]
      },
      {
        "h": {
          "en": "A Name Turned Into a Byword",
          "bn": "যে নাম প্রবাদ হয়ে গেল"
        },
        "p": [
          {
            "en": "Al-Qurtubi records how the name lived on in Arabic speech. The Arabs, he says, called a butcher qudar, likening him to Qudar ibn Salif, whom he calls the ill-omened one of the people of Thamud. He cites a line of Muhalhil that compares striking with swords to the blow a qudar deals at a slaughter. Before that he quotes al-Afwah al-Awdi on Qudar, when peoples followed him into going astray, and they perished.",
            "bn": "আরবদের মুখের ভাষায় নামটা কীভাবে টিকে রইল, কুরতুবী তা লিখে রাখেন। তিনি বলেন, আরবরা কসাইকে কুদার বলত, কুদার ইবন সালিফের সঙ্গে তুলনা করে। কুরতুবী তাকে বলেন সামূদ সম্প্রদায়ের অপয়া লোকটি। তিনি মুহালহিলের একটি পঙ্‌ক্তি উদ্ধৃত করেন, যেখানে তলোয়ারের আঘাতকে তুলনা করা হয়েছে জবাইয়ের সময় কুদারের আঘাতের সঙ্গে। তার আগে তিনি আনেন আফওয়াহ আল-আওদীর পঙ্‌ক্তি: কুদারের মতো, যখন বহু লোক বিপথে তার অনুসরণ করল, আর তারা নিশ্চিহ্ন হয়ে গেল।"
          },
          {
            "en": "That second line deserves a closer look. The poet does not remember Qudar alone. He remembers him together with the peoples who followed him into error, and he remembers that they perished. Al-Qurtubi also cites Zuhayr, who in a line about war speaks of the Ahmar of 'Ad, and explains that the poet meant Thamud and referred to them by the name of 'Ad. None of this is tafsir in the strict sense. It is the memory of a language, and that memory kept the deed and its consequence side by side.",
            "bn": "দ্বিতীয় পঙ্‌ক্তিটা একটু খুঁটিয়ে দেখার মতো। কবি কুদারকে একা মনে রাখেননি। তাকে মনে রেখেছেন সেই লোকদের সঙ্গে, যারা বিপথে তার পিছু নিয়েছিল। আর মনে রেখেছেন যে তারা ধ্বংস হয়ে গিয়েছিল। কুরতুবী যুহাইরের একটি পঙ্‌ক্তিও আনেন, যেখানে যুদ্ধের প্রসঙ্গে আদের আহমারের কথা আছে। কুরতুবী ব্যাখ্যা করেন, কবি এখানে সামূদকেই বুঝিয়েছেন, তবে উল্লেখ করেছেন আদের নামে। কঠোর অর্থে এর কিছুই তাফসীর নয়। এ এক ভাষার স্মৃতি, আর সেই স্মৃতি কাজটা আর তার পরিণতিকে পাশাপাশি রেখে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Dared, Took Hold, Went Along",
          "bn": "সাহস, হাতে নেওয়া, মেনে চলা"
        },
        "p": [
          {
            "en": "Fa-ta'ata: a verb found nowhere else in the Qur'an, and the commentators give it more than one gloss. Ibn Kathir says fa-jasara, he dared, the sense the translation here follows. At-Tabari says tanawala n-naqata bi-yadihi, he took hold of the she-camel with his hand, and al-Muyassar says the same. Al-Baghawi changes one word: he took hold of the she-camel bi-sayfihi, with his sword. So one reading looks at the man's nerve, and the others at what he laid his hand on.",
            "bn": "ফাতাআতা: এ ক্রিয়া কুরআনে আর কোথাও নেই, আর তাফসীরকারেরা এর একাধিক অর্থ দেন। ইবন কাসীর বলেন ফাজাসারা, সে দুঃসাহস দেখাল। এখানকার অনুবাদ এই অর্থটাই নিয়েছে। তাবারী বলেন তানাওয়ালান নাকাতা বিয়াদিহি, সে নিজ হাতে উটনীকে ধরল। মুয়াসসারও একই কথা বলে। বাগাভী শুধু একটা শব্দ বদলান: সে উটনীকে ধরল বিসাইফিহি, তলোয়ার দিয়ে। এক ব্যাখ্যার নজর লোকটার বুকের পাটার দিকে, বাকিগুলোর নজর সে কীসে হাত দিল তার দিকে।"
          },
          {
            "en": "Al-Qurtubi explains the form. Ta'ata, he says, means tanawala l-fi'l, he took up the act, from the Arabs' saying 'atawtu, I reached for a thing and took it. He supports it with a line of Hassan in which a drinker says fa-'atini bi-zujajah, so hand me a glass. On this reading the verb is about reaching out and taking. The image fits the scene the commentators describe: a deed was held out to the companion by his people, and he reached for it.",
            "bn": "শব্দের গড়ন কুরতুবী ব্যাখ্যা করেন। তাঁর মতে তাআতা মানে তানাওয়ালাল ফি'ল, সে কাজটা হাতে তুলে নিল। এসেছে আরবদের কথা আতাওতু থেকে, যার মানে আমি হাত বাড়িয়ে জিনিসটা নিলাম। প্রমাণ হিসেবে তিনি হাসসানের একটি পঙ্‌ক্তি আনেন, যেখানে এক পানকারী বলে, ফাআতিনী বিযুজাজাহ, আমাকে একটা পেয়ালা এগিয়ে দাও। এ ব্যাখ্যায় ক্রিয়াটির মূল কথা হাত বাড়িয়ে নেওয়া। তাফসীরকারেরা যে দৃশ্য আঁকেন, তার সঙ্গে ছবিটা মিলে যায়। লোকেরা কাজটা তাদের সঙ্গীর দিকে বাড়িয়ে ধরল, আর সে হাত বাড়িয়ে তা নিল।"
          },
          {
            "en": "As-Sa'di reads the word another way again. Fa-ta'ata, he says, means inqada lima amaruhu bihi min 'aqriha: he complied with what they ordered him to do, the hamstringing. Here the weight falls on obedience to the people rather than on boldness or on the hand. The commentators do not set these glosses against one another; each names one side of the act. Laid together, they describe a man who dared, who took the animal or the weapon in hand, and who did it because he had been told to.",
            "bn": "সা'দী শব্দটা পড়েন আরেকভাবে। তাঁর মতে ফাতাআতা মানে ইনকাদা লিমা আমারূহু বিহি মিন আকরিহা: তারা তাকে উটনীর পা কাটার যে হুকুম দিয়েছিল, সে তা মেনে নিল। এখানে জোরটা পড়ে লোকদের কথা মেনে চলার উপর, সাহস বা হাতের উপর নয়। তাফসীরকারেরা এই অর্থগুলোকে একটার বিরুদ্ধে আরেকটা দাঁড় করান না। প্রত্যেকে কাজটার একটা দিক দেখান। সব মিলিয়ে ছবিটা এমন এক লোকের, যে দুঃসাহস দেখাল, উটনী বা অস্ত্র হাতে নিল, আর কাজটা করল কারণ তাকে করতে বলা হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Deed in Ibn Ishaq's Telling",
          "bn": "ইবন ইসহাকের বর্ণনায় ঘটনাটি"
        },
        "p": [
          {
            "en": "Fa-'aqara: and he hamstrung. The verb has no object; the verse leaves the she-camel unnamed to the end. Al-Muyassar glosses it fa-naharaha, he slaughtered her. Al-Qurtubi relays an account from Muhammad ibn Ishaq. The man lay in wait for her at the foot of a tree on her path and shot her with an arrow that pierced the muscle of her leg. Then he rushed at her with the sword and laid open her hamstring. She fell and gave a single cry, her young one dropped from her belly, and he slaughtered her.",
            "bn": "ফাআকারা: আর সে পা কেটে দিল। ক্রিয়াটির কোনো কর্ম নেই। শেষ পর্যন্তও আয়াত উটনীর নাম নেয় না। মুয়াসসার এর অর্থ করে ফানাহারাহা, সে তাকে জবাই করল। কুরতুবী মুহাম্মাদ ইবন ইসহাকের একটি বর্ণনা উদ্ধৃত করেন। লোকটা উটনীর চলার পথে একটা গাছের গোড়ায় ওত পেতে ছিল। সে তীর ছুড়ল, তীর গিয়ে বিঁধল উটনীর পায়ের মাংসপেশিতে। তারপর তলোয়ার নিয়ে তার উপর ঝাঁপিয়ে পড়ে পায়ের রগ কেটে দিল। উটনী পড়ে গেল, একবার আর্তনাদ করল, তার পেট থেকে বাচ্চাটা বেরিয়ে পড়ল। তারপর লোকটা তাকে জবাই করল।"
          },
          {
            "en": "In the same account the young one ran to a rock at the top of a mountain, cried out and sheltered there, and Salih (AS) came. When he saw that the she-camel had been hamstrung he wept and said: you have violated what Allah made sacred, so receive the news of Allah's punishment. Al-Qurtubi gives all this under Ibn Ishaq's name, without a chain, and adds that he explained it earlier in his commentary on al-A'raf. It is reported here as Ibn Ishaq's account, nothing firmer. None of the commentators fetched for this verse attaches a hadith to it, so none is quoted.",
            "bn": "একই বর্ণনায় আছে, বাচ্চাটা দৌড়ে গেল এক পাহাড়ের চূড়ার একটা পাথরের কাছে, সেখানে ডাক ছেড়ে কেঁদে আশ্রয় নিল। তখন সালিহ (আঃ) এলেন। উটনীর পা কাটা দেখে তিনি কাঁদলেন আর বললেন: তোমরা আল্লাহর মর্যাদার সীমা লঙ্ঘন করেছ, এবার আল্লাহর আযাবের খবর শোনো। কুরতুবী পুরো ঘটনাটি ইবন ইসহাকের নামে আনেন, কোনো সনদ ছাড়া। সঙ্গে বলেন, সূরা আ'রাফের তাফসীরে তিনি এর ব্যাখ্যা আগেই দিয়েছেন। এখানেও তাই এটি ইবন ইসহাকের বর্ণনা হিসেবেই থাকছে, এর বেশি কিছু নয়। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এখানে কোনো হাদীস উদ্ধৃত হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Many Who Called, One Who Struck",
          "bn": "ডাকল অনেকে, আঘাত করল একজন"
        },
        "p": [
          {
            "en": "Set the verb beside its other occurrences in the Qur'an. 'Aqara is used of the she-camel in five verses, and in four of them it is plural: fa-'aqaru n-naqah at 7:77, and fa-'aqaruha at 11:65, 26:157 and 91:14. Only here is it singular, fa-'aqara, he hamstrung, and just before it stands a plural verb, fa-nadaw, they called. The article on 26:157 takes up the plural and what it says about a whole people owning the deed. This verse shows something else: how a deed counted against many was done by one.",
            "bn": "কুরআনে এ ক্রিয়া আর যেখানে যেখানে এসেছে, সেগুলোর পাশে একে রেখে দেখুন। উটনীর প্রসঙ্গে আকারা এসেছে পাঁচটি আয়াতে, তার চারটিতেই বহুবচনে। ৭:৭৭ আয়াতে ফাআকারুন নাকাহ, আর ১১:৬৫, ২৬:১৫৭ ও ৯১:১৪ আয়াতে ফাআকারূহা। শুধু এখানেই ক্রিয়াটি একবচন, ফাআকারা, সে পা কাটল। আর তার ঠিক আগে আছে একটি বহুবচন ক্রিয়া, ফানাদাও, তারা ডাকল। বহুবচনটা আর গোটা জাতির কাজটার দায় নেওয়ার কথা আছে ২৬:১৫৭ আয়াতের প্রবন্ধে। এ আয়াত দেখায় অন্য একটা জিনিস: অনেকের নামে লেখা একটা কাজ কীভাবে করল একজন।"
          },
          {
            "en": "The commentators' glosses fill in that picture without arguing it. In at-Tabari's words the people called to him as an urging to the act; in as-Sa'di's, he complied with what they ordered. Ibn Kathir calls him the most wretched of his people and as-Sa'di the most wretched of the tribe, and the plural verses elsewhere keep the rest of them inside the deed. The punishment at 54:31 is sent 'alayhim, upon them, not upon him alone. Read together, these verses place the one who struck and the many who called him under the same verdict.",
            "bn": "তাফসীরকারদের ব্যাখ্যা কোনো তর্ক ছাড়াই ছবিটা পূর্ণ করে দেয়। তাবারীর কথায়, লোকেরা তাকে ডেকেছিল কাজটার জন্য উসকে দিতে। সা'দীর কথায়, তারা যা হুকুম করেছিল সে তা মেনে নিয়েছিল। ইবন কাসীর তাকে বলেন তার জাতির সবচেয়ে হতভাগা লোক, সা'দী বলেন গোত্রের সবচেয়ে হতভাগা। আর অন্য আয়াতগুলোর বহুবচন বাকিদেরও কাজটার ভেতরে রেখে দেয়। ৫৪:৩১ আয়াতে শাস্তি পাঠানো হয়েছে আলাইহিম, তাদের উপর, শুধু তার একার উপর নয়। আয়াতগুলো পাশাপাশি পড়লে দেখা যায়, যে আঘাত করল আর যারা তাকে ডাকল, সবাই একই রায়ের অধীনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Kept Where the Text Keeps It",
          "bn": "পাঠ যেখানে রাখে, সেখানেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what it describes: one ancient people who called on one of their own to kill a sign sent to them, and the punishment that followed. It licenses nothing against any living person or community. It names no people of today, and this article identifies Thamud with none; the commentators fetched for this verse give a name for the man and go no further. No one alive may be called Thamud, or Qudar, on the strength of this verse.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: প্রাচীন এক জাতি, যারা নিজেদেরই একজনকে ডেকে এনে তাদের কাছে পাঠানো এক নিদর্শনকে হত্যা করাল, আর তারপর যে শাস্তি এল। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। আজকের কোনো জাতির নাম এতে নেই, আর এ প্রবন্ধও সামূদকে কারও সঙ্গে এক করে না। এ আয়াতের জন্য দেখা তাফসীরগুলো লোকটির একটা নাম দেয়, তার বেশি এগোয় না। এ আয়াতের জোরে আজকের কাউকে সামূদ বা কুদার বলে ডাকার অধিকার কারও নেই।"
          },
          {
            "en": "Nor does any blame here touch Salih (AS). He had delivered his message, told them of the sharing, and been called a liar for it; in Ibn Ishaq's account as al-Qurtubi gives it, he wept when he saw what they had done. The weight of the verse rests on those who called and the one who answered. The poets' use of Qudar's name for a butcher belongs to the history of the Arabic language, and it is reported here as that, not offered as a way to speak of anyone now.",
            "bn": "সালিহ (আঃ)-এর উপরও এখানে কোনো দোষ পড়ে না। তিনি বার্তা পৌঁছে দিয়েছিলেন, পানি ভাগের কথা জানিয়েছিলেন, আর এর জন্য তাঁকে মিথ্যাবাদী বলা হয়েছিল। কুরতুবীর উদ্ধৃত ইবন ইসহাকের বর্ণনায়, তারা যা করেছে তা দেখে তিনি কেঁদেছিলেন। আয়াতের ভার পড়ে যারা ডাকল আর যে একজন সাড়া দিল, তাদের উপর। কসাই বোঝাতে কবিরা যে কুদারের নাম ব্যবহার করতেন, তা আরবি ভাষার ইতিহাসের অংশ। এখানে সেটা সেভাবেই বলা হলো, আজকের কাউকে কিছু বলার উপায় হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Hearing the Call, Making It",
          "bn": "ডাক শোনা, ডাক দেওয়া"
        },
        "p": [
          {
            "en": "The verse is short, and it puts two questions to a reader. The first is for the one who calls. It is easy to urge, to egg someone on, to say that somebody ought to do something about it, and then to feel that the hand which acts is the only hand involved. The verb fa-nadaw keeps the callers in the sentence. In this account they were part of the deed from its first word, and the punishment that followed did not separate them from the man they had sent.",
            "bn": "আয়াতটা ছোট, কিন্তু পাঠকের সামনে দুটি প্রশ্ন রাখে। প্রথমটা যে ডাকে তার জন্য। উসকে দেওয়া সহজ, কাউকে তাতিয়ে তোলা সহজ, 'কারও কিছু একটা করা উচিত' বলে দেওয়াও সহজ। তারপর মনে হয়, যে হাত কাজটা করল, দায় শুধু তারই। ফানাদাও ক্রিয়াটা ডাকদাতাদের বাক্যের ভেতরেই রেখে দেয়। এ বিবরণে প্রথম শব্দ থেকেই তারা কাজটার অংশ। আর পরে যে শাস্তি এল, তা তাদের আলাদা করেনি সেই লোকটির থেকে, যাকে তারা পাঠিয়েছিল।"
          },
          {
            "en": "The second question is for the one who is called. As-Sa'di's gloss, he complied with what they ordered, describes a man who went along. Ibn Kathir's gloss, he dared, describes a man who was bold. Both are familiar in anyone pressed by the people around him, and the two can live in one person at once. Many wrongs are done not by a crowd all together but by one person who answers when others call. The verse invites a reader to be the one who, called to such a thing, does not reach for it.",
            "bn": "দ্বিতীয় প্রশ্নটা যাকে ডাকা হয় তার জন্য। সা'দীর ব্যাখ্যা, তারা যা হুকুম করল সে তা মেনে নিল, এমন এক লোকের ছবি, যে স্রোতে গা ভাসিয়েছে। ইবন কাসীরের ব্যাখ্যা, সে দুঃসাহস দেখাল, এমন এক লোকের ছবি, যার বুকের পাটা আছে। চারপাশের মানুষের চাপে পড়া যে কারও মধ্যে এ দুটিই চেনা যায়, আর একই মানুষের মধ্যে দুটি একসঙ্গেও থাকতে পারে। বহু অন্যায় গোটা ভিড় মিলে করে না। করে একজন, যখন অন্যরা ডাকে আর সে সাড়া দেয়। আয়াতটি পাঠককে ডাকে সেই মানুষ হতে, যে এমন ডাক শুনেও হাত বাড়ায় না।"
          }
        ]
      }
    ]
  },
  "54:31": {
    "sections": [
      {
        "h": {
          "en": "Eight Words After the Question",
          "bn": "প্রশ্নের পরে আট শব্দ"
        },
        "p": [
          {
            "en": "Inna arsalna 'alayhim sayhatan wahidatan fa-kanu ka-hashimi l-muhtazir: indeed, We sent upon them one cry, and they became like the dry, crumbled stalks of the fence-maker. Eight Arabic words close the account of Thamud, the people of Salih (AS), which Surah al-Qamar begins at 54:23. The verse before, 54:30, had asked: so how were My punishment and My warnings? This verse is the answer, and it is brief. It describes no day, no hour and no place. It gives one cry, and one picture of what was left afterwards.",
            "bn": "ইন্না আরসালনা আলাইহিম সাইহাতান ওয়াহিদাতান ফাকানূ কাহাশীমিল মুহতাযির: আমি তাদের উপর পাঠিয়েছিলাম একটিমাত্র বিকট শব্দ, ফলে তারা হয়ে গেল বেড়া-নির্মাতার শুকনো, গুঁড়িয়ে যাওয়া ডালপালার মতো। আরবিতে আটটি শব্দ। সূরা আল-কামার ৫৪:২৩ থেকে সালিহ (আঃ)-এর জাতি সামূদের যে কাহিনি শুরু করেছে, এ আয়াতে তা শেষ হয়। আগের আয়াত ৫৪:৩০ জিজ্ঞেস করেছিল: কেমন ছিল আমার শাস্তি আর আমার সতর্কবাণী? এ আয়াত তারই জবাব, আর জবাবটা খুব ছোট। কোন দিন, কোন প্রহর, কোন জায়গা, তার কোনো বিবরণ নেই। আছে কেবল একটি শব্দ, আর পরে যা পড়ে রইল তার একটি ছবি।"
          },
          {
            "en": "The steps that led here have their own articles. The she-camel sent as a trial is treated under 54:27, and the companion who was called and struck her under 54:29, so neither is retold here. The refrain that follows in 54:32 is treated in its own place as well. This article stays with the verse's two halves: first the cry, whose it was and what the commentators say came with it; then the simile, which turns out to be the part they disagree about most, both in what the picture shows and in how one word is vowelled.",
            "bn": "এখানে পৌঁছানোর আগের ধাপগুলো নিয়ে আলাদা প্রবন্ধ আছে। পরীক্ষা হিসেবে পাঠানো উষ্ট্রীর কথা ৫৪:২৭-এ, আর যে সঙ্গীকে ডাকা হলো এবং যে তাকে আঘাত করল তার কথা ৫৪:২৯-এ। তাই সেগুলো এখানে আবার বলা হবে না। পরের আয়াত ৫৪:৩২-এর ধুয়াটিও নিজের জায়গায় আলোচিত। এ প্রবন্ধ থাকবে আয়াতের দুই অংশ নিয়ে। প্রথমে শব্দটি: কার ছিল, আর তাফসীরকারদের মতে তার সঙ্গে কী এসেছিল। তারপর উপমাটি। দেখা যাবে, মতভেদ সবচেয়ে বেশি এখানেই। ছবিটা ঠিক কিসের, তা নিয়েও মতভেদ, আবার একটি শব্দের স্বরচিহ্ন নিয়েও।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Cry Fell on Them",
          "bn": "শব্দটি ছিল কার"
        },
        "p": [
          {
            "en": "Who gave the cry? The verse says only that Allah sent it. Three of the commentaries fetched for this verse name Jibril (AS). The Muyassar paraphrases: We sent Jibril upon them, and he cried out at them with one cry, and they perished to the last of them. Al-Qurtubi says the cry meant is the cry of Jibril, peace be upon him, and adds that the matter has already been discussed under Surah Hud. Al-Baghawi reports the same identification from 'Ata': he means the cry of Jibril.",
            "bn": "শব্দটি কে করেছিল? আয়াত শুধু বলে, আল্লাহ তা পাঠিয়েছিলেন। এ আয়াতের জন্য দেখা তাফসীরগুলোর তিনটি জিবরাঈল (আঃ)-এর নাম নেয়। মুয়াসসার আয়াতটি এভাবে খুলে বলে: আমি তাদের উপর জিবরাঈলকে পাঠালাম, তিনি তাদের উদ্দেশে একটিমাত্র চিৎকার দিলেন, আর তারা শেষ ব্যক্তিটি পর্যন্ত ধ্বংস হয়ে গেল। কুরতুবী বলেন, এখানে জিবরাঈল আলাইহিস সালামের চিৎকারই উদ্দেশ্য, আর বিষয়টি সূরা হূদে আগেই আলোচিত হয়েছে। বাগাভী একই কথা আতা থেকে উদ্ধৃত করেন: এর দ্বারা জিবরাঈলের চিৎকার বোঝানো হয়েছে।"
          },
          {
            "en": "At-Tabari does not tell the story again. He writes that he has already explained the matter of the cry, how it came to them, and the reports narrated about it, and that this spares him repeating it here. Al-Qurtubi likewise points back to Hud. Neither account is brought in from elsewhere, since the texts fetched for this verse do not give it. The Qur'an's own wording in Hud is short enough to cite: in 11:67 the cry, as-sayha, seized those who had done wrong, and they lay fallen prone in their homes.",
            "bn": "তাবারী কাহিনিটা আবার বলেন না। তিনি লেখেন, শব্দটির বিষয়, তা কীভাবে তাদের কাছে এসেছিল, আর এ নিয়ে বর্ণিত আসারগুলো তিনি আগেই বলে এসেছেন। তাই এখানে আর পুনরাবৃত্তির দরকার নেই। কুরতুবীও সূরা হূদের দিকেই ইঙ্গিত করেন। এ আয়াতের জন্য দেখা লেখাগুলোতে সে বিবরণ নেই, তাই অন্য কোথাও থেকে তা এখানে টেনে আনা হলো না। তবে হূদে কুরআনের নিজের ভাষা এত ছোট যে উল্লেখ করা যায়: ১১:৬৭ আয়াতে বিকট শব্দ, আস-সাইহা, জালিমদের পাকড়াও করল, আর তারা নিজেদের ঘরে উপুড় হয়ে পড়ে রইল।"
          },
          {
            "en": "As-Sa'di adds a second element. In his words, Allah sent upon them a cry and a quake, rajfa, which destroyed them to the last of them, and Allah saved Salih and those who believed with him. Rajfa is the word the Qur'an itself uses for Thamud's end in 7:78, where the quake seized them; 11:67 names the cry. As-Sa'di's short paraphrase holds the two together. No hadith attached to this verse appears in any of the commentaries fetched for it, so none is offered here.",
            "bn": "সা'দী আরেকটি দিক যোগ করেন। তাঁর ভাষায়, আল্লাহ তাদের উপর পাঠালেন বিকট শব্দ আর ভূকম্পন, রাজফা, যা তাদের শেষজন পর্যন্ত ধ্বংস করে দিল। আর আল্লাহ সালিহ (আঃ) ও তাঁর সঙ্গে যারা ঈমান এনেছিল তাদের রক্ষা করলেন। সামূদের পরিণতির কথা বলতে কুরআন নিজেই ৭:৭৮ আয়াতে রাজফা শব্দটি ব্যবহার করেছে: ভূকম্পন তাদের পাকড়াও করল। আর ১১:৬৭ আয়াত বলে বিকট শব্দের কথা। সা'দীর ছোট্ট ব্যাখ্যায় দুই কথাই একসঙ্গে এসেছে। এ আয়াতের জন্য দেখা কোনো তাফসীরে এ আয়াতের সঙ্গে যুক্ত কোনো হাদীস নেই, তাই এখানেও কোনো হাদীস আনা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Gone to the Last of Them",
          "bn": "শেষজন পর্যন্ত নিঃশেষ"
        },
        "p": [
          {
            "en": "What did the cry leave? Ibn Kathir's Arabic commentary says: they perished to the last of them, no remnant of them remained, and they went still and lifeless, khamadu wa hamadu, as dry crops and plants go still; and he says that more than one of the commentators said so. The Muyassar draws the same comparison with a practical detail. They became like dry crops, quick to break, of the kind that is set up as a fence around camels and livestock. Both keep the picture close to the field and the pasture.",
            "bn": "বিকট শব্দটি কী রেখে গেল? ইবন কাসীরের আরবি তাফসীর বলে: তারা শেষজন পর্যন্ত ধ্বংস হলো, তাদের একজনও বাকি রইল না। তারা নিভে গেল, নিথর হয়ে গেল, খামাদূ ওয়া হামাদূ, যেমন শুকনো ফসল আর গাছপালা নিস্তেজ হয়ে পড়ে। তিনি জানান, একাধিক তাফসীরকার এ কথা বলেছেন। মুয়াসসার একই তুলনা টানে, সঙ্গে একটা ব্যবহারিক খুঁটিনাটি জুড়ে দিয়ে। তারা হয়ে গেল শুকনো ফসলের মতো, যা সহজেই ভেঙে যায়, আর যা দিয়ে উট ও গবাদিপশুর চারপাশে বেড়া দেওয়া হয়। দুজনেই ছবিটাকে রাখেন খেত আর চারণভূমির কাছাকাছি।"
          },
          {
            "en": "At-Tabari's own explanation sets the before beside the after. He paraphrases: through their destruction by the cry, after their freshness while they lived and their fine appearance before their ruin, they became like the dried trees with which someone fenced an enclosure, after their growth had been handsome and their leaves green before they dried. In his reading the simile turns on that change. What had been green and living ends as dry wood in someone's fence, and the green that came before is part of the picture, not only the breakage that came after.",
            "bn": "তাবারীর নিজের ব্যাখ্যা আগের অবস্থাকে পরের অবস্থার পাশে রাখে। তিনি খুলে বলেন: বিকট শব্দে ধ্বংস হয়ে তারা হয়ে গেল সেই শুকনো গাছের মতো, যা দিয়ে কেউ খোঁয়াড়ের বেড়া দিয়েছে। অথচ জীবিত থাকতে তারা ছিল সতেজ, ধ্বংসের আগে ছিল সুদর্শন, ঠিক যেমন শুকানোর আগে সেই গাছের বাড় ছিল সুন্দর, পাতা ছিল সবুজ। তাঁর পাঠে উপমাটির মূল কথা এই বদলটাই। যা ছিল সবুজ আর জীবন্ত, তা শেষ হলো কারও বেড়ার শুকনো কাঠ হয়ে। ছবিতে শুধু পরের ভাঙাচোরা অবস্থাই নেই, আগের সবুজটুকুও আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hashim and the Man Who Fences",
          "bn": "হাশীম আর বেড়া-নির্মাতা"
        },
        "p": [
          {
            "en": "Two words carry the simile. The first is hashim. Several of the glosses quoted below use its verb for breaking and crumbling, and Sufyan ath-Thawri's gloss in al-Qurtubi makes it concrete: it is what scatters from an enclosure when you strike it with a stick. The same passage in al-Qurtubi notes that hashim is of the pattern fa'il in the sense of maf'ul, something broken rather than something that breaks. A broader sense is reported as well. Al-Qurtubi gives it as Ibn Zayd's: the Arabs call everything that was fresh and then dried hashim. Al-Baghawi states the same in his own voice, and at-Tabari's text closes on the same sentence.",
            "bn": "উপমাটা দাঁড়িয়ে আছে দুটি শব্দের উপর। প্রথমটি হাশীম। নিচে যেসব ব্যাখ্যা আসবে, তার কয়েকটিতে এ শব্দের ক্রিয়াটি এসেছে ভাঙা আর গুঁড়িয়ে যাওয়ার অর্থে। কুরতুবীর উদ্ধৃত সুফিয়ান সাওরীর ব্যাখ্যা একে চোখের সামনে এনে দেয়: খোঁয়াড়ের বেড়ায় লাঠি দিয়ে আঘাত করলে যা ঝরে পড়ে, তা-ই হাশীম। কুরতুবীর একই অংশে আছে, শব্দটি ফাঈল ওজনে, কিন্তু অর্থ মাফঊলের, অর্থাৎ যা ভাঙে তা নয়, যা ভাঙা হয়েছে। এর একটা ব্যাপক অর্থও বর্ণিত আছে। কুরতুবী তা ইবন যায়দের কথা হিসেবে আনেন: যা কিছু তাজা ছিল তারপর শুকিয়ে গেছে, আরবরা তাকেই হাশীম বলে। বাগাভী নিজের ভাষায় একই কথা বলেন, আর তাবারীর আলোচনাও শেষ হয় এই বাক্যে।"
          },
          {
            "en": "The second word is muhtazir. Al-Qurtubi explains that hazr means preventing, and that muhtazir is on the pattern ifta'ala: one says a man ihtazara over his camels when he gathers branches and lays them one on another to keep the cold of the wind and the predators away from them. He quotes the dictionary as-Sihah: al-muhtazir is the one who makes the enclosure, the hazira. He also records an idiom. A man of little good is called nakid al-hazira, and Abu 'Ubayd suggests that his wealth is called his hazira because he fences it in and holds it back.",
            "bn": "দ্বিতীয় শব্দটি মুহতাযির। কুরতুবী বুঝিয়ে বলেন, হাযর মানে বাধা দেওয়া, আর মুহতাযির ইফতাআলা ওজনের শব্দ। কেউ যখন গাছের ডাল জড়ো করে একটার উপর আরেকটা সাজিয়ে দেয়, যাতে ঠান্ডা বাতাস আর হিংস্র জন্তু তার উটের কাছে না পৌঁছায়, তখন বলা হয় সে উটের উপর ইহতাযারা করেছে। তিনি আস-সিহাহ অভিধান থেকে উদ্ধৃত করেন: আল-মুহতাযির হলো সে, যে খোঁয়াড় বা হাযীরা বানায়। একটা বাগধারাও তিনি লিখে রাখেন। যার কাছ থেকে কল্যাণ কম আসে, তাকে বলা হয় নাকিদুল হাযীরা। আবু উবাইদের ধারণা, লোকটির সম্পদকে হাযীরা বলা হয়েছে, কারণ সে তা বেড়া দিয়ে আটকে রাখে, কাউকে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Burnt Bones or Wall Dust",
          "bn": "পোড়া হাড়, নাকি দেয়ালের ধুলো"
        },
        "p": [
          {
            "en": "At-Tabari states plainly that the interpreters differ over what ka-hashimi l-muhtazir means, and he sets out the views with their chains. Some said it means burnt bones; they took it, he explains, as likening the people after their ruin to something a burner had burnt in his enclosure. He gives this from Ibn 'Abbas through two chains, in one as like burnt bones and in the other simply as the burnt, and from Qatadah as like burnt hashim. Al-Qurtubi also reports from Ibn 'Abbas, like decayed burnt bones, and says it is Qatadah's view; al-Baghawi gives the same from Qatadah.",
            "bn": "তাবারী সোজাসুজি জানান, কাহাশীমিল মুহতাযিরের অর্থ নিয়ে ব্যাখ্যাকারদের মতভেদ আছে, আর সনদসহ মতগুলো তুলে ধরেন। কেউ বলেছেন, এর মানে পোড়া হাড়। তাবারী ব্যাখ্যা করেন, তারা ধ্বংসের পরের এই জাতিকে তুলনা করেছেন এমন কিছুর সঙ্গে, যা কোনো আগুন-দাতা নিজের খোঁয়াড়ে পুড়িয়েছে। এ মত তিনি ইবন আব্বাস (রাঃ) থেকে দুটি সনদে আনেন। একটিতে আছে পোড়া হাড়ের মতো, অন্যটিতে শুধু পোড়া জিনিস। কাতাদা থেকে আনেন: পোড়া হাশীমের মতো। কুরতুবীও ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, জীর্ণ পোড়া হাড়ের মতো, আর বলেন এটাই কাতাদার মত। বাগাভী কাতাদা থেকে একই কথা আনেন।"
          },
          {
            "en": "Others said it means dust. At-Tabari reports from Sa'id ibn Jubayr: the dust that scatters from a wall. Al-Baghawi gives the same, and al-Qurtubi's version adds the occasion, dust scattering from walls on a windy day. Ibn Kathir records Sa'id's view and then weighs it: this is a strange saying, gharib, and the first is stronger, and Allah knows best. That verdict is Ibn Kathir's, and it is reported here as his. At-Tabari lists Sa'id's view among the others without ruling on it; his own opening paraphrase, given above, follows the picture of dried wood in a fence.",
            "bn": "আরেক দল বলেছেন, এর মানে ধুলো। তাবারী সাঈদ ইবন জুবাইর থেকে বর্ণনা করেন: দেয়াল থেকে যে মাটি ঝরে ঝরে পড়ে। বাগাভীও একই কথা আনেন। কুরতুবীর বর্ণনায় সময়টাও আছে: ঝড়ো বাতাসের দিনে দেয়াল থেকে ঝরে পড়া মাটি। ইবন কাসীর সাঈদের মত উল্লেখ করে তার উপর রায় দেন: এটি গরীব, অর্থাৎ অপ্রচলিত মত, প্রথমটিই বেশি জোরালো, আর আল্লাহই ভালো জানেন। রায়টি ইবন কাসীরের, এখানে তাঁর রায় হিসেবেই বলা হলো। তাবারী সাঈদের মতকে অন্য মতগুলোর সঙ্গে রেখেছেন, আলাদা কোনো ফয়সালা দেননি। তবে তাঁর নিজের শুরুর ব্যাখ্যা, যা আগে এসেছে, বেড়ার শুকনো কাঠের ছবির দিকেই যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Pens, Tents and Fallen Leaves",
          "bn": "খোঁয়াড়, তাঁবু, ঝরা পাতা"
        },
        "p": [
          {
            "en": "A third group took muhtazir from the herdsman's pen. At-Tabari reports from Abu Ishaq: al-muhtazir is the shepherd's enclosure for sheep. From ad-Dahhak he reports a fuller version: the enclosure made for sheep dries out and becomes like hashim; it is the thorn with which the Arabs fence around their livestock against predators, and the hashim is the dry thorny wood. Ibn Kathir gives a close statement from Ibn Zayd: the Arabs used to put a fence of dry thorn around camels and livestock, and that is what ka-hashimi l-muhtazir means.",
            "bn": "তৃতীয় একদল মুহতাযিরকে নিয়েছেন রাখালের খোঁয়াড় থেকে। তাবারী আবু ইসহাক থেকে বর্ণনা করেন: আল-মুহতাযির হলো ভেড়া-ছাগলের জন্য রাখালের ঘের। দাহহাক থেকে আনেন আরও বিস্তারিত রূপ: ছাগল-ভেড়ার জন্য বানানো ঘের শুকিয়ে হাশীমের মতো হয়ে যায়। এ হলো সেই কাঁটা, যা দিয়ে আরবরা হিংস্র জন্তুর হাত থেকে বাঁচাতে নিজেদের পশুর চারদিকে বেড়া দিত, আর সেই কাঁটাওয়ালা শুকনো ডালই হাশীম। ইবন কাসীর ইবন যায়দ থেকে কাছাকাছি একটি কথা আনেন: আরবরা উট আর গবাদিপশুর চারপাশে শুকনো কাঁটার বেড়া দিত, কাহাশীমিল মুহতাযির বলে সেটাই বোঝানো হয়েছে।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both give Ibn 'Abbas a version of this picture: al-muhtazir is the man who makes his sheep an enclosure of trees and thorns, and whatever falls from it and the sheep trample is the hashim. Al-Qurtubi then records two further glosses from Ibn 'Abbas. One is like grass that the sheep eat. The other is that they were like wheat that had been threshed and crushed, so that the muhtazir is the one who fences in his crop and the hashim is the broken ears and the straw. Al-Baghawi's report from Ibn Zayd is different again: old, worn trees that crumbled until the wind scattered them.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই ইবন আব্বাস (রাঃ)-এর নামে এ ছবির একটি রূপ আনেন: আল-মুহতাযির সেই লোক, যে গাছ আর কাঁটা দিয়ে নিজের ছাগল-ভেড়ার জন্য ঘের বানায়। তা থেকে যা ঝরে পড়ে আর পশুরা পায়ে মাড়ায়, সেটাই হাশীম। কুরতুবী এরপর ইবন আব্বাস (রাঃ) থেকে আরও দুটি ব্যাখ্যা লিখে রাখেন। একটি হলো, ছাগল-ভেড়া যে ঘাস খায় তার মতো। অন্যটি হলো, তারা হয়ে গিয়েছিল মাড়াই করা, গুঁড়িয়ে যাওয়া গমের মতো। সে হিসেবে মুহতাযির সেই লোক, যে নিজের ফসলের চারপাশে ঘের দেয়, আর হাশীম হলো শিষের ভাঙা টুকরো আর খড়। বাগাভীর বর্ণনায় ইবন যায়দের কথা আবার আলাদা: পুরোনো জীর্ণ গাছ, যা ভেঙে ভেঙে শেষে বাতাসে উড়ে গেছে।"
          },
          {
            "en": "Three more views complete at-Tabari's list and Ibn Kathir's. Mujahid, in two of at-Tabari's chains, took it from the tent: a man breaking up the tent, and the hashim being the tent, which at-Tabari files as the broken pieces of its wood. Sufyan said it is the leaves: when the enclosure is struck with a stick, those leaves break off and fall. And Ibn Kathir reports as-Suddi: it is the desert pasture when it has dried, been burnt, and been blown away by the wind. None of these commentators sets one of the others aside except Ibn Kathir, in the single verdict already noted.",
            "bn": "আরও তিনটি মত দিয়ে তাবারী ও ইবন কাসীরের তালিকা পূর্ণ হয়। তাবারীর দুটি সনদে মুজাহিদ একে নিয়েছেন তাঁবু থেকে: কেউ তাঁবু ভেঙে ফেলছে, আর হাশীম হলো সেই তাঁবু। তাবারী এ মতকে রাখেন তাঁবুর কাঠের ভাঙা টুকরো শিরোনামে। সুফিয়ান বলেছেন, এ হলো পাতা: ঘেরের বেড়ায় লাঠি দিয়ে আঘাত করলে সেই পাতাগুলো ভেঙে ঝরে পড়ে। আর ইবন কাসীর সুদ্দী থেকে বর্ণনা করেন: এ হলো মরুভূমির চারণভূমি, যখন তা শুকিয়ে যায়, পুড়ে যায়, আর বাতাস তা উড়িয়ে নিয়ে যায়। এসব তাফসীরকারের কেউ অন্য কারও মত বাতিল করেননি, ব্যতিক্রম কেবল ইবন কাসীর, তাঁর যে একটি রায়ের কথা আগেই বলা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fence-Maker or Fenced Enclosure",
          "bn": "ঘের-নির্মাতা, নাকি ঘের"
        },
        "p": [
          {
            "en": "The disagreement reaches the vowels as well. Al-Qurtubi reports that al-Hasan, Qatadah and Abu l-'Aliya read al-muhtazar, with a on the za', meaning the enclosure itself, while the rest read al-muhtazir, with i, meaning the owner of the enclosure. He sums it up: whoever reads i makes it the doer, and whoever reads a makes it the thing acted upon. Al-Mahdawi, as al-Qurtubi relays him, offers two ways to take the a reading: as a verbal noun, giving like the hashim of fencing, or as the trees from which the enclosure is made.",
            "bn": "মতভেদ স্বরচিহ্ন পর্যন্তও গড়িয়েছে। কুরতুবী জানান, হাসান, কাতাদা ও আবুল আলিয়া পড়তেন আল-মুহতাযার, যোয়া হরফে যবর দিয়ে, আর তাঁদের উদ্দেশ্য ছিল খোঁয়াড়টি নিজেই। বাকিরা পড়েছেন আল-মুহতাযির, যের দিয়ে, যার অর্থ খোঁয়াড়ের মালিক। কুরতুবী সারকথা বলেন এভাবে: যে যের দিয়ে পড়ে, সে একে কর্তা বানায়, আর যে যবর দিয়ে পড়ে, সে একে কর্ম বানায়। কুরতুবীর উদ্ধৃতিতে মাহদাভী যবরের পাঠ বোঝার দুটি পথ দেখান। এক, একে ক্রিয়াবাচক বিশেষ্য ধরা, তখন অর্থ হয় বেড়া দেওয়ার হাশীমের মতো। দুই, এ হলো সেই গাছ, যা থেকে খোঁয়াড় বানানো হয়।"
          },
          {
            "en": "At-Tabari comes to the same question through Ibn 'Abbas. He says that nothing in the report tells him how Ibn 'Abbas read the word. He took the gloss of burnt bones as fitting the reading of the great cities, with i, yet allows that Ibn 'Abbas may have read it with a, the muhtazar then describing the hashim and joined to its own description, in the way the Qur'an says haqq al-yaqin, the truth of certainty, in 56:95. He adds that al-Hasan and Qatadah are reported to have read it so and to have explained it as Ibn 'Abbas did.",
            "bn": "তাবারী একই প্রশ্নে পৌঁছান ইবন আব্বাস (রাঃ)-এর বর্ণনা ধরে। তিনি বলেন, বর্ণনাটিতে এমন কিছু নেই যা থেকে বোঝা যায় ইবন আব্বাস (রাঃ) শব্দটি কীভাবে পড়তেন। পোড়া হাড়ের ব্যাখ্যাকে তিনি বড় শহরগুলোর প্রচলিত পাঠ, অর্থাৎ যেরের পাঠের সঙ্গে মিলিয়ে নিয়েছেন। তবু সম্ভাবনা রাখেন যে ইবন আব্বাস (রাঃ) হয়তো যবর দিয়ে পড়তেন। তখন মুহতাযার হবে হাশীমের বিশেষণ, আর বিশেষ্যকে তার নিজের বিশেষণের সঙ্গে জুড়ে দেওয়া হয়েছে, যেমন ৫৬:৯৫ আয়াতে কুরআন বলে হাক্কুল ইয়াকীন, নিশ্চিত সত্য। তিনি যোগ করেন, হাসান ও কাতাদা এভাবে পড়তেন বলে বর্ণিত আছে, আর তাঁরাও ইবন আব্বাস (রাঃ)-এর মতোই ব্যাখ্যা করতেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What Every Picture Shares",
          "bn": "সব ছবির অভিন্ন রেখা"
        },
        "p": [
          {
            "en": "Laid side by side, the pictures differ in material and agree in shape. Bones, dust, a thorn fence, tent wood, leaves, chaff, desert grass: each is something that was once whole, or green, or living, and is now dry, broken and loose enough for the wind or a passing hoof to carry off. The common ground, recorded in three of the texts, is the sentence that the Arabs call whatever was fresh and then dried hashim. This article leaves the choice among the pictures where the commentators left it. The verse needed only one cry, and everything that had stood became that.",
            "bn": "ছবিগুলো পাশাপাশি রাখলে দেখা যায়, উপাদান আলাদা, কিন্তু আকার এক। হাড়, ধুলো, কাঁটার বেড়া, তাঁবুর কাঠ, পাতা, খড়, মরুভূমির ঘাস। প্রতিটিই একসময় ছিল আস্ত, কিংবা সবুজ, কিংবা জীবন্ত। এখন তা শুকনো, ভাঙা, এত আলগা যে বাতাস বা পথচলতি পশুর খুর তাকে উড়িয়ে নিতে পারে। অভিন্ন জায়গাটা তিনটি তাফসীরে লেখা আছে: যা কিছু তাজা ছিল তারপর শুকিয়ে গেছে, আরবরা তাকে হাশীম বলে। কোন ছবিটা নেওয়া হবে, তাফসীরকারেরা যেখানে সে প্রশ্ন খোলা রেখেছেন, এ প্রবন্ধও সেখানেই রাখল। আয়াতের দরকার হয়েছিল মাত্র একটি শব্দের, আর যা কিছু দাঁড়িয়ে ছিল সবই হয়ে গেল ওই রকম।"
          },
          {
            "en": "This needs saying plainly. The verse describes what it describes: one ancient people, Thamud, who rejected their messenger and were ended by one cry, while, as as-Sa'di notes, Salih (AS) and those who believed with him were saved. It licenses nothing against any living person or community, and no one alive may be called Thamud on the strength of it. What it leaves the reader is a question about himself. Whatever in him is green today, strength, time or standing, was given to him, and the verse shows how little it takes for green to become hashim.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: প্রাচীন এক জাতি সামূদ, যারা নিজেদের রাসূলকে প্রত্যাখ্যান করেছিল আর একটিমাত্র বিকট শব্দে শেষ হয়ে গিয়েছিল। সা'দী যেমন বলেন, সালিহ (আঃ) আর তাঁর সঙ্গে যারা ঈমান এনেছিল, তারা রক্ষা পেয়েছিল। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। এ আয়াতের জোরে আজকের কাউকে সামূদ বলে ডাকার অধিকার কারও নেই। পাঠকের জন্য আয়াতটি রেখে যায় নিজেকে নিয়ে একটি প্রশ্ন। শক্তি, সময়, মর্যাদা, আজ তার যা কিছু সবুজ, সবই তাকে দেওয়া হয়েছে। আর আয়াতটি দেখায়, সবুজের হাশীম হয়ে যেতে কত অল্পই লাগে।"
          }
        ]
      }
    ]
  },
  "54:32": {
    "sections": [
      {
        "h": {
          "en": "The Refrain After the Shout",
          "bn": "চিৎকারের পরে সেই প্রশ্ন"
        },
        "p": [
          {
            "en": "Wa laqad yassarna al-Qur'ana lidh-dhikri fa-hal min muddakir: and We have certainly made the Qur'an easy for remembrance, so is there anyone who will take heed? Surah al-Qamar sounds these seven words four times, at 54:17, 54:22, here, and 54:40. This is the third sounding. The articles on the other three set out the readings of the line itself at length. This article stays with where the third falls: straight after the account of Thamud, the people of Salih (AS), told from 54:23 to 54:31.",
            "bn": "ওয়া লাকাদ ইয়াসসারনাল কুরআনা লিয্‌যিকরি ফাহাল মিম মুদ্দাকির: আমি কুরআনকে উপদেশ গ্রহণের জন্য সহজ করে দিয়েছি, উপদেশ নেওয়ার কেউ আছে কি? সূরা আল-কামারে এই সাতটি শব্দ চারটি জায়গায় আসে: ৫৪:১৭, ৫৪:২২, এখানে, আর ৫৪:৪০। এটি তৃতীয়বার। বাকি তিনটি জায়গার প্রবন্ধে বাক্যটির নানা ব্যাখ্যা বিস্তারিত আলোচিত হয়েছে। এখানে নজর থাকবে এর অবস্থানে। তৃতীয়বার বাক্যটি আসে ঠিক সামূদের কাহিনির পরে। সালিহ (আঃ)-এর এই জাতির কথা বলা হয়েছে ৫৪:২৩ থেকে ৫৪:৩১ পর্যন্ত।"
          },
          {
            "en": "That account moves quickly. Thamud deny the warnings (54:23), refuse to follow a single man from among themselves (54:24), and ask why the reminder should be cast on him of all of them (54:25). A she-camel is sent as a trial (54:27), the water is divided (54:28), they call their companion and he strikes (54:29), and 54:30 asks how the punishment and the warnings were. Then 54:31 ends it with one shout. The articles on 54:27 and 54:29 treat the she-camel and the deed, so neither is retold here.",
            "bn": "কাহিনিটি দ্রুত এগোয়। সামূদ সতর্কবাণী অস্বীকার করে (৫৪:২৩)। নিজেদেরই এক মানুষের অনুসরণ করতে তারা রাজি নয় (৫৪:২৪)। তাদের প্রশ্ন, এত লোক থাকতে উপদেশ কেন ওই একজনের উপরই নামল (৫৪:২৫)। পরীক্ষা হিসেবে আসে একটি উষ্ট্রী (৫৪:২৭), পানি ভাগ হয়ে যায় (৫৪:২৮), তারা তাদের সঙ্গীকে ডাকে আর সে আঘাত হানে (৫৪:২৯)। ৫৪:৩০ জিজ্ঞেস করে, কেমন ছিল আমার শাস্তি আর সতর্কবাণী? তারপর ৫৪:৩১ একটিমাত্র চিৎকারে সব শেষ করে দেয়। উষ্ট্রী আর সেই কাজের কথা ৫৪:২৭ ও ৫৪:২৯-এর প্রবন্ধে আছে, তাই এখানে তা আর বলা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Reminder Cast on One Man",
          "bn": "একজনের কাছে আসা উপদেশ"
        },
        "p": [
          {
            "en": "One word links the story to the refrain: dhikr. In 54:25 Thamud ask, a-ulqiya adh-dhikru 'alayhi min baynina: has the reminder been cast on him, out of all of us? Seven verses later the refrain says the Qur'an was made easy lidh-dhikr, for remembrance, for the reminder. The same noun stands in both places. In the first it is something resented because of the man it came to. In the second it is something laid open to anyone who will take it.",
            "bn": "কাহিনি আর এই প্রশ্নকে জুড়ে দেয় একটি শব্দ: যিকর। ৫৪:২৫-এ সামূদ বলে, আউলকিয়ায যিকরু আলাইহি মিম বাইনিনা: আমাদের সবার মধ্যে কেবল তার উপরই কি উপদেশ নামানো হলো? সাতটি আয়াত পরে এসে বলা হচ্ছে, কুরআনকে সহজ করা হয়েছে লিয্‌যিকর, অর্থাৎ উপদেশ ও স্মরণের জন্য। দুই জায়গায় একই শব্দ। প্রথমবার যিকর এমন জিনিস, যার উপর রাগ, কারণ তা এসেছে ওই মানুষটির কাছে। দ্বিতীয়বার সেই যিকরই খুলে রাখা হয়েছে যে কেউ নিতে চায় তার জন্য।"
          },
          {
            "en": "Ibn Kathir's abridged English commentary, which treats 54:23 to 54:32 as one passage, reads their objection this way. They said they would have earned failure and loss had they all submitted to a man from among them. They were amazed that the Reminder had been sent to him alone among them, and so they accused him of being a liar; insolent, it explains, means that he had trespassed the limits in his lies. As that commentary reports it, the objection turns on whom the reminder came to.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ৫৪:২৩ থেকে ৫৪:৩২ পর্যন্ত একসঙ্গে আলোচনা করে। সেখানে তাদের আপত্তির ব্যাখ্যা এরকম। তারা বলেছিল, নিজেদেরই একজন মানুষের কাছে সবাই মাথা নোয়ালে তাদের ভাগে জুটবে ব্যর্থতা আর ক্ষতি। গোটা জাতির মধ্যে কেবল তার কাছেই উপদেশ এসেছে দেখে তারা অবাক হয়েছিল, আর সে কারণেই তাঁকে মিথ্যাবাদী বলেছিল। দাম্ভিক কথাটির অর্থ, সেখানে বলা হয়েছে, মিথ্যায় সে সীমা ছাড়িয়ে গেছে। এই তাফসীরের বর্ণনায় আপত্তির মূল কথা হলো, উপদেশটা এসেছে কার কাছে।"
          },
          {
            "en": "Set the two verses side by side and the refrain reads like an answer in kind. No commentary fetched for this verse draws that link, so it is offered here only as an observation on the wording. Thamud asked why the reminder should go to one man. The refrain does not argue the point. It says the reminder has been made easy, and asks whether there is anyone, min muddakir, a single person at all, who will take heed. A question about the messenger has become a question about the hearer.",
            "bn": "দুটি আয়াত পাশাপাশি রাখলে মনে হয়, শেষের প্রশ্নটি যেন আগের প্রশ্নেরই জবাব। তবে এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটি এই যোগসূত্র টানেনি। তাই এটা শুধু শব্দের দিকে তাকিয়ে একটা পর্যবেক্ষণ। সামূদ জানতে চেয়েছিল, উপদেশ কেন ওই একজনের কাছে যাবে। এর জবাবে কোনো তর্ক নেই। বলা হচ্ছে, উপদেশকে সহজ করে দেওয়া হয়েছে। তারপর জিজ্ঞাসা, মিম মুদ্দাকির: একজনও কি আছে, যে উপদেশ নেবে? রাসূলকে নিয়ে তোলা প্রশ্ন এখন শ্রোতার নিজের দিকে ফিরে এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Man, Then One Shout",
          "bn": "এক মানুষ, তারপর এক চিৎকার"
        },
        "p": [
          {
            "en": "A second word does similar work. In 54:24 Thamud say: a-basharan minna wahidan nattabi'uhu, a human being, one from among us, shall we follow him? Then we would be in error and distress. In 54:31 Allah says: inna arsalna 'alayhim sayhatan wahidatan, We sent upon them one shout. The word they used to belittle the messenger, one, returns as the measure of what ended them. Again this is the wording itself, not a reading taken from a commentator, and it is offered only as something a reciter can notice.",
            "bn": "আরেকটি শব্দও একই রকম কাজ করে। ৫৪:২৪-এ সামূদ বলে: আবাশারাম মিন্না ওয়াহিদান নাত্তাবিউহু, আমাদেরই মধ্যকার একজন মানুষ, তার অনুসরণ করব? তাহলে তো আমরা বিভ্রান্তি আর দুর্দশায় পড়ব। ৫৪:৩১-এ আল্লাহ বলেন: ইন্না আরসালনা আলাইহিম সাইহাতাও ওয়াহিদাতান, আমি তাদের উপর পাঠালাম একটিমাত্র চিৎকার। রাসূলকে ছোট করতে তারা যে শব্দ ব্যবহার করেছিল, সেই 'এক' শব্দই ফিরে আসে তাদের শেষ করে দেওয়ার মাপ হয়ে। এটাও আয়াতের শব্দ থেকে দেখা, কোনো তাফসীরকারের ব্যাখ্যা নয়। পাঠক চাইলে খেয়াল করতে পারেন, এটুকুই।"
          },
          {
            "en": "Ibn Kathir's abridged commentary describes the end briefly. They all perished and none of them remained; they died out as plants and grass dry and die out. It reports as-Suddi that they became like dry desert grass that is burned and scattered by the wind, and Ibn Zayd that the Arabs used to put up fences, hizar, of dried bushes around their camels and cattle, from which the word al-muhtazir in 54:31 comes. A story that began with a refusal ends as dry stalks by a pen.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত তাফসীর পরিণতির কথা অল্পে বলে। তারা সবাই ধ্বংস হয়ে গেল, একজনও বাকি রইল না। গাছপালা আর ঘাস যেমন শুকিয়ে মরে যায়, তারাও তেমনি শেষ হয়ে গেল। সেখানে সুদ্দীর কথা আছে: তারা হয়ে গেল মরুভূমির শুকনো ঘাসের মতো, যা পুড়ে যায় আর বাতাস চারদিকে উড়িয়ে নেয়। আর ইবন যায়দের কথা: আরবরা উট ও গবাদিপশুর চারপাশে শুকনো ঝোপ দিয়ে বেড়া দিত, যার নাম হিযার। ৫৪:৩১-এর আল-মুহতাযির শব্দ সেখান থেকেই এসেছে। যে কাহিনির শুরু অস্বীকারে, তার শেষ খোঁয়াড়ের পাশে শুকনো ডালপালায়।"
          },
          {
            "en": "Then the refrain comes, and it stands differently in time. The account of Thamud is about a people already finished. The refrain's verb is past as well, We have made easy, but the ease it reports is still in place, and its question has no closing date: is there anyone who will take heed? Whoever hears it is not mainly being told what happened to Thamud. He is being asked what he will do, now that he has heard.",
            "bn": "তারপর আসে সেই প্রশ্ন, আর সময়ের হিসাবে তার অবস্থান আলাদা। সামূদের কাহিনি এমন এক জাতির কথা, যারা আর নেই। এ বাক্যের ক্রিয়াও অতীতকালের: আমি সহজ করে দিয়েছি। কিন্তু সেই সহজ করে দেওয়া আজও বহাল, আর প্রশ্নটার কোনো শেষ তারিখ নেই: উপদেশ নেওয়ার কেউ আছে কি? যে শুনছে, তাকে সামূদের কী হয়েছিল সেটা জানানোই এখানে মূল কথা নয়। তাকে জিজ্ঞেস করা হচ্ছে, শোনার পর এখন সে কী করবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowing It Only Tomorrow",
          "bn": "জানবে, তবে আগামীকাল"
        },
        "p": [
          {
            "en": "Between their objection and the she-camel stands 54:26: sa-ya'lamuna ghadan mani al-kadhdhabu al-ashir, they will know tomorrow who is the insolent liar. Ibn Kathir's abridged commentary calls this a warning and a threat to them, and a sure promise delivered to them. The verse places Thamud's knowledge in the future. They would learn the answer to their own accusation, but by the time they learned it, the learning could no longer change what they did.",
            "bn": "তাদের আপত্তি আর উষ্ট্রীর মাঝখানে আছে ৫৪:২৬: সাইয়ালামূনা গাদাম মানিল কাযযাবুল আশির, আগামীকালই তারা জানবে কে আসলে দাম্ভিক মিথ্যাবাদী। ইবন কাসীরের সংক্ষিপ্ত তাফসীর একে বলে তাদের প্রতি সতর্কবাণী ও হুমকি, আর তাদের কাছে পৌঁছে দেওয়া এক নিশ্চিত প্রতিশ্রুতি। আয়াতটি সামূদের জানাকে রেখে দেয় ভবিষ্যতে। নিজেদের তোলা অভিযোগের জবাব তারা পাবে ঠিকই। কিন্তু যখন পাবে, তখন সেই জানা দিয়ে আর নিজেদের কাজ বদলানো যাবে না।"
          },
          {
            "en": "The refrain at 54:32 offers another kind of knowing. It does not wait for tomorrow. It asks, once the story has been told, whether anyone will take heed now, while the account is still a warning and has not become an experience. At-Tabari's gloss on muddakir, set out below, describes someone who draws the lesson and is held back by it. Read in this placement, the refrain holds open for the listener the kind of knowing that Thamud put off until it came as a shout.",
            "bn": "৫৪:৩২-এর প্রশ্ন অন্য এক জানার কথা বলে। সে আগামীকালের অপেক্ষা করে না। কাহিনি বলা শেষ হলে সে জিজ্ঞেস করে, এখনই কেউ উপদেশ নেবে কি না। কাহিনিটা এখনো সতর্কবাণী, নিজের জীবনে ঘটা ঘটনা হয়ে যায়নি। মুদ্দাকির শব্দের যে ব্যাখ্যা তাবারী দেন, তা নিচে আসছে: যে শিক্ষা নেয়, আর সেই শিক্ষা তাকে থামিয়ে দেয়। এই অবস্থানে পড়লে মনে হয়, যে জানা সামূদ পিছিয়ে রেখেছিল, যতক্ষণ না তা চিৎকার হয়ে এল, সেই জানার দরজাই শ্রোতার জন্য খুলে রাখা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Answers to Easy",
          "bn": "সহজ কথাটির তিন উত্তর"
        },
        "p": [
          {
            "en": "What has been made easy? The commentaries fetched for this verse answer in three ways, which the articles on 54:17 and 54:40 set out more fully. The first places the ease in the tongue and the memory. Ibn Kathir reports Mujahid, We made its reading light, and as-Suddi, We made its recitation easy on the tongues. Al-Qurtubi's first gloss is: We made it easy to memorise, and We help whoever wants to memorise it. He also allows the sense made ready, as a mount is saddled for travel.",
            "bn": "সহজ করা হয়েছে কী? এ আয়াতের জন্য দেখা তাফসীরগুলো তিনটি উত্তর দেয়। ৫৪:১৭ ও ৫৪:৪০-এর প্রবন্ধে এর বিস্তারিত আছে। প্রথম উত্তর সহজতাকে রাখে জিভে আর স্মৃতিতে। ইবন কাসীর মুজাহিদের কথা আনেন: আমি এর পাঠ হালকা করেছি। আর সুদ্দীর কথা: আমি জিভের উপর এর তিলাওয়াত সহজ করেছি। কুরতুবীর প্রথম ব্যাখ্যা হলো, আমি একে মুখস্থ করার জন্য সহজ করেছি, আর যে মুখস্থ করতে চায় তাকে সাহায্য করি। তিনি আরেকটি অর্থও সম্ভব বলেন: প্রস্তুত করে দেওয়া, যেমন সফরের জন্য বাহনে জিন চড়ানো হয়।"
          },
          {
            "en": "A second answer spreads the ease across wording and meaning. Ibn Kathir: We made its wording easy and its meaning easy for whoever wants it, so that people take heed, and he cites 38:29 and 19:97 beside it. The Muyassar divides it the same way, wording for recitation and memorising, meanings for understanding and reflection. A third answer is at-Tabari's: hawwanna al-Qur'an, bayyannahu lidh-dhikr, We made the Qur'an light and made it clear, for whoever wants to take heed by it and be admonished.",
            "bn": "দ্বিতীয় উত্তরে সহজতা ছড়িয়ে আছে শব্দ আর অর্থ দুটোতেই। ইবন কাসীর বলেন, যে চায় তার জন্য আমি এর শব্দ সহজ করেছি, অর্থও সহজ করেছি, যাতে মানুষ উপদেশ নেয়। পাশে তিনি ৩৮:২৯ ও ১৯:৯৭ উল্লেখ করেন। মুয়াসসারও একইভাবে ভাগ করে: শব্দ তিলাওয়াত ও মুখস্থের জন্য, অর্থ বোঝা ও তাদাব্বুরের জন্য। তৃতীয় উত্তর তাবারীর: হাওওয়ান্নাল কুরআন, বাইয়ান্নাহু লিয্‌যিকর। আমি কুরআনকে হালকা করেছি, স্পষ্ট করেছি, যে এর দ্বারা উপদেশ নিতে আর সতর্ক হতে চায় তার জন্য।"
          },
          {
            "en": "These are different emphases, and the sources do not settle between them. One measures the ease by what a reciter finds on the tongue, another by what a reader can understand, at-Tabari's by what a hearer can take admonition from. This article leaves all three standing. What the texts share is a condition. Ibn Kathir, at-Tabari and the Muyassar each say the ease is for whoever wants it, and al-Qurtubi's help is for whoever wants to memorise. After a people who refused the reminder, the condition is pointed.",
            "bn": "এগুলো ভিন্ন ভিন্ন জোর, আর উৎসগুলো কোনোটিকে চূড়ান্ত বলে না। একটিতে সহজতার মাপ পাঠকের জিভ, আরেকটিতে বোঝার ক্ষমতা, আর তাবারীর কাছে শ্রোতা কতটা উপদেশ নিতে পারে। এই প্রবন্ধ তিনটিকেই যার যার জায়গায় রেখে দেয়। তবে সবগুলো লেখায় একটা শর্ত আছে। ইবন কাসীর, তাবারী আর মুয়াসসার প্রত্যেকে বলেন, সহজতা তার জন্য যে চায়। কুরতুবীর সাহায্যও তার জন্য, যে মুখস্থ করতে চায়। যে জাতি উপদেশ ফিরিয়ে দিয়েছিল, তাদের কাহিনির পরে এই শর্তটা আলাদা করে চোখে পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Admonished, Reciting, or Seeking",
          "bn": "উপদেশগ্রাহী, পাঠক, না অন্বেষী"
        },
        "p": [
          {
            "en": "The commentaries also differ on who the muddakir is. At-Tabari: someone admonished by it, who draws the lesson so that he is held back, fa-yartadi'u, from what Allah dislikes. The Muyassar asks simply whether there is anyone admonished by it. Ibn Kathir reports Muhammad ibn Ka'b al-Qurazi: is there anyone restrained from acts of disobedience? On this side, the person being sought is one whose conduct the reminder changes, and the proof of having heard is something left undone.",
            "bn": "মুদ্দাকির কে, তা নিয়েও তাফসীরগুলোর বক্তব্য আলাদা। তাবারী বলেন: যে এর দ্বারা উপদেশ নেয়, শিক্ষা গ্রহণ করে, আর তাতে আল্লাহ যা অপছন্দ করেন তা থেকে থেমে যায়। তাঁর শব্দ ফাইয়ারতাদিউ, অর্থাৎ থেমে যায়। মুয়াসসার সোজা জিজ্ঞেস করে: এর দ্বারা উপদেশ নেওয়ার কেউ আছে কি? ইবন কাসীর মুহাম্মাদ ইবন কা'ব আল-কুরাযীর কথা আনেন: গুনাহ থেকে বিরত থাকার কেউ আছে কি? এই ব্যাখ্যায় যাকে খোঁজা হচ্ছে, উপদেশ তার আমল বদলে দেয়। শুনেছে কি না তার প্রমাণ, কোনো একটা কাজ সে আর করেনি।"
          },
          {
            "en": "Others describe a reader, or a seeker who is helped. Al-Qurtubi's own gloss is a reader who recites it, and he reports Abu Bakr al-Warraq and Ibn Shawdhab: is there a seeker of good and of knowledge, so that he may be helped in it? Ibn Kathir's own gloss is anyone who takes heed by this Qur'an, whose memorising and meaning Allah has made easy. He also mentions a seeker-of-knowledge reading from Matar al-Warraq, which al-Bukhari cites without a chain. Neither side is chosen here.",
            "bn": "অন্যরা বলেন পাঠকের কথা, কিংবা এমন অন্বেষীর কথা যাকে সাহায্য করা হয়। কুরতুবীর নিজের ব্যাখ্যা: এমন পাঠক, যে তা পড়ে। তিনি আবু বকর আল-ওয়াররাক ও ইবন শাওযাবের কথাও আনেন: কল্যাণ আর ইলমের এমন কোনো অন্বেষী আছে কি, যাকে এতে সাহায্য করা হবে? ইবন কাসীরের নিজের ব্যাখ্যা: এই কুরআন দিয়ে উপদেশ নেওয়ার কেউ আছে কি, যার মুখস্থ আর অর্থ আল্লাহ সহজ করে দিয়েছেন? তিনি মাতার আল-ওয়াররাকের একটি কথাও উল্লেখ করেন, ইলম অন্বেষীর অর্থে, যা বুখারী সনদ ছাড়া এনেছেন। এখানে কোনো পক্ষ বেছে নেওয়া হচ্ছে না।"
          },
          {
            "en": "Placed after Thamud, both descriptions gain an edge. Thamud, by the abridged commentary's account, were given a sign they had asked for, and it did not restrain them. A muddakir in at-Tabari's sense is the reverse of that: someone a warning actually stops. A muddakir in al-Qurtubi's sense is someone who goes looking for what Thamud had in front of them and pushed away. The story does not choose between the two readings; it makes each of them easier to see.",
            "bn": "সামূদের কাহিনির পরে রাখলে দুটো ব্যাখ্যাই আরও ধারালো হয়ে ওঠে। সংক্ষিপ্ত তাফসীরের বর্ণনায় সামূদ নিজেরাই একটা নিদর্শন চেয়েছিল, পেয়েওছিল, তবু সেটা তাদের থামাতে পারেনি। তাবারীর অর্থে মুদ্দাকির ঠিক তার উল্টো: সতর্কবাণী যাকে সত্যিই থামিয়ে দেয়। কুরতুবীর অর্থে মুদ্দাকির সেই মানুষ, যে খুঁজে খুঁজে সেই জিনিসের কাছে যায়, যা সামূদের চোখের সামনে ছিল আর তারা ঠেলে সরিয়ে দিয়েছিল। কাহিনিটি দুই ব্যাখ্যার কোনোটিকে বেছে নেয় না। শুধু দুটোকেই স্পষ্ট করে দেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What Thamud's Story Holds",
          "bn": "সামূদের কাহিনিতে যে উপদেশ"
        },
        "p": [
          {
            "en": "Why does the line follow Thamud at all? Al-Qurtubi's text says it was repeated in this surah for alerting and for making understood, and records a fuller view introduced with qila, it is said: in this surah Allah recounted to this community the reports of earlier nations and the stories of the messengers, and in every story there was a reminder for the listener, if only he would take heed. The article on 54:40 sets that view out in full. Here it is enough to apply it to Thamud.",
            "bn": "সামূদের কাহিনির পরেই বাক্যটি কেন? কুরতুবীর লেখায় আছে, এ সূরায় এর পুনরাবৃত্তি সজাগ করা আর বুঝিয়ে দেওয়ার জন্য। তারপর তিনি 'বলা হয়' কথাটি দিয়ে আরও বিস্তারিত একটি মত আনেন। সে মতে, এ সূরায় আল্লাহ এই উম্মতকে আগের জাতিগুলোর খবর আর রাসূলদের কাহিনি শুনিয়েছেন। প্রতিটি কাহিনিতে শ্রোতার জন্য উপদেশ ছিল, যদি সে উপদেশ নিত। মতটির পুরো আলোচনা ৫৪:৪০-এর প্রবন্ধে আছে। এখানে শুধু সামূদের কাহিনিতে তা মিলিয়ে দেখাই যথেষ্ট।"
          },
          {
            "en": "What reminder might a listener take from this story? The verses from 54:23 to 54:31 supply the material: a reminder refused because of the man who brought it, a messenger called a liar, a sign they had asked for and then struck down, and a promise that they would know tomorrow. The refrain does not say which of these to take. It asks whether anyone is taking any of them, and it leaves the choosing to the person who has just heard the story through.",
            "bn": "এই কাহিনি থেকে শ্রোতা কী উপদেশ নিতে পারে? ৫৪:২৩ থেকে ৫৪:৩১ পর্যন্ত আয়াতগুলোতেই উপকরণ আছে। উপদেশ ফিরিয়ে দেওয়া হয়েছে, কারণ যিনি এনেছেন তাঁকে তারা পছন্দ করেনি। রাসূলকে মিথ্যাবাদী বলা হয়েছে। নিজেদের চাওয়া নিদর্শনকেই তারা আঘাত করে শেষ করেছে। আর তাদের বলা হয়েছে, আগামীকাল তারা জানবে। এর কোনটা নিতে হবে, শেষ বাক্যটি তা বলে দেয় না। সে শুধু জিজ্ঞেস করে, কেউ কি কোনোটা নিচ্ছে? বেছে নেওয়ার ভার থাকে তার উপর, যে এইমাত্র পুরো কাহিনি শুনে উঠল।"
          }
        ]
      },
      {
        "h": {
          "en": "Pausing Before the People of Lut",
          "bn": "লূতের কওমের আগে একটু থামা"
        },
        "p": [
          {
            "en": "Something needs saying plainly. These verses describe what the text describes: Thamud, who denied their messenger, struck down the she-camel, and were ended by one shout. The account is closed. It licenses nothing against any living person or community, gives no one standing to name a present people, tribe or place as Thamud, and makes no reader a judge of anyone. The refrain itself turns away from them. Its question is put to whoever is listening now, and that includes the one reading this.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এই আয়াতগুলো কেবল তা-ই বর্ণনা করে, যা কুরআনে আছে: সামূদ তাদের রাসূলকে অস্বীকার করেছিল, উষ্ট্রীকে মেরে ফেলেছিল, আর একটিমাত্র চিৎকারে শেষ হয়ে গিয়েছিল। কাহিনিটি বন্ধ হয়ে গেছে। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। আজকের কোনো জাতি, গোত্র বা জায়গাকে সামূদ বলে চিহ্নিত করার অধিকারও কাউকে দেয় না, কোনো পাঠককে কারও বিচারকও বানায় না। প্রশ্নটা বরং তাদের থেকে মুখ ফিরিয়ে নেয়। তা করা হচ্ছে এখন যে শুনছে তাকে, যিনি এ লেখা পড়ছেন তাঁকেও।"
          },
          {
            "en": "On hadith, the result is short. No commentary fetched for this verse attaches a sound hadith to it with its wording. Ibn Kathir only alludes to the Prophet's ﷺ statement that this Qur'an was sent down in seven ahruf, counting it among the ways recitation was eased, and refers back to where he gave its chains; the article on 54:40 quotes al-Bukhari's text. The Matar al-Warraq reading is a gloss on the verse, not a saying of the Prophet ﷺ, and nothing here is built on it.",
            "bn": "হাদীসের ব্যাপারে ফলাফল সংক্ষিপ্ত। এ আয়াতের জন্য দেখা কোনো তাফসীর এর সঙ্গে কোনো সহীহ হাদীস তার শব্দসহ যুক্ত করেনি। ইবন কাসীর কেবল নবী ﷺ-এর সেই কথার দিকে ইঙ্গিত করেন যে, এই কুরআন সাতটি হরফে নাজিল হয়েছে। তিলাওয়াত সহজ করার একটা দিক হিসেবে তিনি এটা গণ্য করেন, আর সনদের জন্য আগের আলোচনার দিকে ফিরিয়ে দেন। বুখারীর বর্ণনাটি ৫৪:৪০-এর প্রবন্ধে উদ্ধৃত আছে। মাতার আল-ওয়াররাকের কথাটি আয়াতের একটি ব্যাখ্যা, নবী ﷺ-এর বাণী নয়। এখানে তার উপর কিছু দাঁড় করানো হয়নি।"
          },
          {
            "en": "What can a reader do with the line in this place? Perhaps notice which part of Thamud's story sits closest. Many people do not refuse the Qur'an itself; they refuse a reminder because of who carries it, a younger relative, a plain speaker, someone they think no better than themselves. The refrain answers that the reminder has been made easy, and asks only whether anyone will take heed. The next verse, 54:33, opens on the people of Lut (AS), and the question waits to be answered before the story moves on.",
            "bn": "এই জায়গায় বাক্যটি নিয়ে পাঠক কী করতে পারেন? হয়তো খেয়াল করতে পারেন, সামূদের কাহিনির কোন অংশটা তাঁর নিজের সবচেয়ে কাছে। অনেকে কুরআনকে সরাসরি ফিরিয়ে দেন না। তাঁরা ফিরিয়ে দেন উপদেশটা, কারণ কে বলছে সেটা তাঁদের পছন্দ নয়। হয়তো বয়সে ছোট কোনো আত্মীয়, সাদামাটা কথার কোনো মানুষ, কিংবা এমন কেউ যাকে তাঁরা নিজেদের চেয়ে বড় মনে করেন না। এর জবাবে বলা হচ্ছে, উপদেশকে সহজ করে দেওয়া হয়েছে। জিজ্ঞাসা শুধু এটুকু: কেউ কি তা নেবে? পরের আয়াত ৫৪:৩৩ শুরু হয় লূত (আঃ)-এর কওমের কথা দিয়ে। কাহিনি এগোনোর আগে প্রশ্নটা জবাবের অপেক্ষায় থাকে।"
          }
        ]
      }
    ]
  },
  "54:34": {
    "sections": [
      {
        "h": {
          "en": "Nine Words, Two Endings",
          "bn": "নয় শব্দে দুই পরিণতি"
        },
        "p": [
          {
            "en": "Inna arsalna 'alayhim hasiban illa ala Lutin, najjaynahum bi-saharin: indeed We sent upon them a hasib, except the family of Lut; We saved them at sahar. The verse is nine Arabic words long. The story of the people of Lut opened one verse earlier, in 54:33, with just four: they denied the warnings. This verse gives the consequence of that denial and, before the sentence is over, the exception to it. The punishment and the rescue are not told in separate scenes. They share a single breath.",
            "bn": "ইন্না আরসালনা আলাইহিম হাসিবান ইল্লা আলা লূতিন, নাজ্জাইনাহুম বিসাহারিন: নিশ্চয় আমি তাদের উপর পাঠিয়েছিলাম হাসিব, লূতের পরিবার ছাড়া; তাদের আমি বাঁচিয়েছিলাম সাহারের সময়। আরবিতে আয়াতটি মাত্র নয়টি শব্দের। লূতের জাতির কাহিনি শুরু হয়েছে এক আয়াত আগে, ৫৪:৩৩ আয়াতে, মাত্র চারটি শব্দে: তারা সতর্কবাণী অস্বীকার করেছিল। এই আয়াত সেই অস্বীকারের পরিণাম জানায়। আর বাক্য শেষ হওয়ার আগেই জানিয়ে দেয় তার ব্যতিক্রম। শাস্তি আর উদ্ধারের কথা আলাদা দৃশ্যে আসেনি, এসেছে একই নিঃশ্বাসে।"
          },
          {
            "en": "The opening words are not new to the surah. Three verses earlier, 54:31 began the ending of Thamud in exactly the same way, inna arsalna 'alayhim, We sent upon them, and what was sent there was one shout. Between the two stories stands 54:32, the refrain that the Qur'an has been made easy for remembrance, and the question whether anyone will remember. The frame repeats so that the reader notices what changes inside it. Here the thing sent is a hasib, and here, unlike in 54:31, an exception follows at once.",
            "bn": "শুরুর শব্দগুলো এই সূরায় নতুন নয়। তিনটি আয়াত আগে ৫৪:৩১ আয়াতে সামূদের পরিণতিও শুরু হয়েছিল হুবহু এভাবে: ইন্না আরসালনা আলাইহিম, আমি তাদের উপর পাঠিয়েছিলাম। সেখানে পাঠানো হয়েছিল একটিমাত্র বিকট আওয়াজ। দুই কাহিনির মাঝখানে আছে ৫৪:৩২ আয়াত, সেই বারবার ফিরে আসা কথা: কুরআনকে উপদেশ গ্রহণের জন্য সহজ করা হয়েছে, উপদেশ নেওয়ার কেউ আছে কি? কাঠামো একই থাকে, যাতে পাঠক খেয়াল করেন ভেতরে কী বদলাল। এখানে পাঠানো হয়েছে হাসিব। আর ৫৪:৩১ আয়াতে যা ছিল না, এখানে তা-ই আসে সঙ্গে সঙ্গে: একটি ব্যতিক্রম।"
          }
        ]
      },
      {
        "h": {
          "en": "Stones, or a Wind That Throws",
          "bn": "পাথর, নাকি পাথর ছোড়া বাতাস"
        },
        "p": [
          {
            "en": "Three of the commentators gloss the word in one step. At-Tabari: We sent upon them stones, hijaratan. Ibn Kathir: wa-hiya al-hijara, and it is the stones. Al-Muyassar repeats the same: We sent upon them stones. For these three, hasib names what fell on the people of Lut and nothing more needs to be said about it. Their reading is short because they are not interested here in how the stones arrived, only in what struck. An English rendering such as a storm of stones keeps close to this reading.",
            "bn": "তিনজন মুফাসসির শব্দটির ব্যাখ্যা দেন এক কথায়। তাবারী বলেন: আমি তাদের উপর পাঠিয়েছিলাম পাথর, হিজারাতান। ইবন কাসীর বলেন: ওয়া হিয়াল হিজারা, তা হল পাথর। মুয়াসসারও একই কথা বলে: আমি তাদের উপর পাথর পাঠিয়েছিলাম। এই তিনজনের কাছে হাসিব মানে লূতের জাতির উপর যা পড়েছিল, তার বেশি কিছু বলার দরকার নেই। পাথর কীভাবে এল, এখানে সে প্রশ্নে তাঁরা যান না। কী আঘাত করেছিল, শুধু সেটুকু বলেন। ইংরেজিতে \"পাথরের ঝড়\" ধরনের অনুবাদ এই পাঠেরই কাছাকাছি থাকে।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both read a wind into the word: rihan tarmihim bil-hasba', a wind that pelted them with hasba', which is gravel. Al-Qurtubi gathers the philologists behind it. An-Nadr said the hasib is gravel carried in the wind; Abu 'Ubaydah said the hasib is stones; and al-Sihah defines it as the violent wind that raises gravel. He then quotes two poets, Labid and al-Farazdaq. In al-Farazdaq's line, the poet and his companions, facing the north wind of Sham, are struck by a hasib like carded cotton scattered.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই শব্দটির ভেতরে বাতাস দেখেন: রীহান তারমীহিম বিল হাসবা, এমন বাতাস যা তাদের উপর হাসবা ছুড়ে মারছিল, আর হাসবা মানে কাঁকর। এর পেছনে ভাষাবিদদের কথাও কুরতুবী জড়ো করেন। নাদর বলেন, হাসিব হল বাতাসে উড়ে আসা কাঁকর। আবূ উবাইদা বলেন, হাসিব মানে পাথর। আর আস-সিহাহ অভিধানে আছে, হাসিব সেই প্রচণ্ড বাতাস যা কাঁকর উড়িয়ে আনে। এরপর তিনি দুজন কবির কবিতা আনেন, লাবীদ ও ফারাযদাক। ফারাযদাকের পঙক্তিতে কবি ও তাঁর সঙ্গীরা শামের উত্তুরে হাওয়ার মুখোমুখি, আর তাদের গায়ে আছড়ে পড়ছে এমন হাসিব, যেন ধুনো তুলো চারদিকে ছড়ানো।"
          },
          {
            "en": "Al-Baghawi narrows the size. From ad-Dahhak: it means small pebbles. And it is said, he adds, that hasba' is a stone smaller than a palmful. He also keeps a grammatical possibility open: hasib can be the thrower, so the sense would be, We sent upon them a punishment that pelts them with stones. As-Sa'di does not pause on the word at all; he says it followed them with stones of sijjil, layered, marked with your Lord for the musrifin. The glosses differ on what the word names, and each of them has stones striking the people.",
            "bn": "বাগাভী আকারটা আরও নির্দিষ্ট করেন। দাহহাক থেকে তিনি আনেন: এর মানে ছোট ছোট কাঁকর। তারপর যোগ করেন, বলা হয়, হাসবা হল হাতের মুঠো ভরে না এমন ছোট পাথর। ব্যাকরণের আরেকটা সম্ভাবনাও তিনি খোলা রাখেন: হাসিব মানে হতে পারে নিক্ষেপকারী। তখন অর্থ দাঁড়ায়, আমি তাদের উপর এমন শাস্তি পাঠালাম যা তাদের দিকে পাথর ছোড়ে। সা'দী শব্দটির উপর থামেনই না। তিনি বলেন, তা তাদের পিছু নিয়েছিল সিজ্জীলের স্তরে স্তরে সাজানো পাথর নিয়ে, যা তোমার রবের কাছে মুসরিফীনদের জন্য চিহ্নিত। শব্দটি ঠিক কী বোঝায়, তা নিয়ে ব্যাখ্যাগুলো আলাদা। কিন্তু প্রত্যেকটিতেই পাথর গিয়ে আঘাত করে সেই জাতিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Drawn Out by Following",
          "bn": "অনুসরণই যাদের বের করে আনল"
        },
        "p": [
          {
            "en": "Illa ala Lut: except the family of Lut. At-Tabari explains who they are before he says anything about their number: other than the family of Lut, those who believed him and followed him in his religion, for We saved them from the punishment with which We punished his people, who denied him. Al-Qurtubi gives the same definition in fewer words: the family of Lut means whoever followed him in his religion. For both commentators the word al, family, is drawn here by belief and following, and the line between the saved and the struck runs exactly where the denial runs.",
            "bn": "ইল্লা আলা লূত: লূতের পরিবার ছাড়া। সংখ্যার কথা বলার আগে তাবারী জানিয়ে দেন তারা কারা: লূতের পরিবার ছাড়া, অর্থাৎ যারা তাঁকে সত্য বলে মেনেছিল আর তাঁর দীনে তাঁর অনুসরণ করেছিল। তাঁর যে জাতি তাঁকে অস্বীকার করেছিল, তাদের যে শাস্তি দিয়েছিলাম, তা থেকে আমি এদের বাঁচিয়েছিলাম। কুরতুবী একই সংজ্ঞা দেন আরও কম কথায়: লূতের পরিবার মানে যে-ই তাঁর দীনে তাঁকে অনুসরণ করেছিল। দুজনের কাছেই আল, অর্থাৎ পরিবার শব্দটি এখানে ঠিক হয় ঈমান আর অনুসরণ দিয়ে। বেঁচে যাওয়া আর আঘাতপ্রাপ্তদের মাঝের রেখাটা ঠিক সেখান দিয়েই যায়, যেখান দিয়ে গেছে অস্বীকার।"
          },
          {
            "en": "Then the count. Al-Qurtubi adds: and there were none but his two daughters. Al-Baghawi glosses the phrase as Lut and his two daughters. Ibn Kathir puts it from the other side: not one of his people believed in Lut, not a single man, not even his wife; what struck her people struck her. And the Prophet of Allah, Lut, went out from among them with daughters of his, safe, untouched by harm. Ibn Kathir says daughters without giving a number, while al-Qurtubi and al-Baghawi say two; the difference is kept as they left it.",
            "bn": "এরপর সংখ্যা। কুরতুবী যোগ করেন: আর তাঁর দুই কন্যা ছাড়া কেউ ছিল না। বাগাভী কথাটির ব্যাখ্যা দেন এভাবে: লূত ও তাঁর দুই কন্যা। ইবন কাসীর বলেন উল্টো দিক থেকে: তাঁর জাতির একজনও লূতের উপর ঈমান আনেনি, একজন পুরুষও না, এমনকি তাঁর স্ত্রীও না। তার জাতির উপর যা নেমেছিল, তার উপরও তা-ই নেমেছিল। আর আল্লাহর নবী লূত তাদের মাঝখান থেকে বেরিয়ে গেলেন তাঁর কন্যাদের নিয়ে, নিরাপদে, কোনো অনিষ্ট তাঁকে ছুঁতে পারেনি। ইবন কাসীর কন্যাদের কথা বলেন সংখ্যা ছাড়া, আর কুরতুবী ও বাগাভী বলেন দুজন। পার্থক্যটা যেমন ছিল তেমনই রাখা হল।"
          },
          {
            "en": "The verse itself names no wife and no daughters. Of the commentaries consulted for this verse, only Ibn Kathir mentions the wife, and he does so to say that she was not among the saved. The others define the family, and count it, without her. Read together, the sources make one point without strain: living in the prophet's house did not place a person inside the exception. Believing him and following him did. That is all they say here, and the article says no more.",
            "bn": "আয়াত নিজে কোনো স্ত্রী বা কন্যার নাম নেয় না। এ আয়াতের জন্য আনা তাফসীরগুলোর মধ্যে শুধু ইবন কাসীর স্ত্রীর কথা তোলেন, আর তোলেন এটুকু বলতে যে সে বেঁচে যাওয়াদের মধ্যে ছিল না। বাকিরা পরিবারের সংজ্ঞা দেন, সংখ্যাও বলেন, তাকে বাদ রেখেই। একসঙ্গে পড়লে উৎসগুলো সহজেই একটা কথা বলে: নবীর ঘরে থাকলেই কেউ ব্যতিক্রমের ভেতরে ঢুকে যায়নি। ঢুকেছিল তাঁকে বিশ্বাস করে আর তাঁর অনুসরণ করে। এখানে তাঁরা এটুকুই বলেন, আর এ লেখাও এর বেশি বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Night Mixes With Day",
          "bn": "যেখানে রাত মেশে দিনের সঙ্গে"
        },
        "p": [
          {
            "en": "Najjaynahum bi-sahar: We saved them at sahar. Al-Qurtubi defines the hour precisely. Sahar is what lies between the last of the night and the rising of dawn, and in the speech of the Arabs it is the mixing of the night's blackness with the whiteness of the day's beginning, because at that time there are traces of the night and traces of the day together. Ibn Kathir says they went out at the end of the night and were saved from what struck their people. Al-Muyassar likewise: We saved them from the punishment in the last part of the night.",
            "bn": "নাজ্জাইনাহুম বিসাহার: তাদের আমি বাঁচিয়েছিলাম সাহারের সময়। কুরতুবী প্রহরটির নিখুঁত সংজ্ঞা দেন। সাহার হল রাতের শেষ অংশ থেকে ফজর উদয় হওয়া পর্যন্ত সময়। আরবদের ভাষায় তা রাতের কালোর সঙ্গে দিনের শুরুর সাদার মিশে যাওয়া, কারণ এ সময়ে রাতের চিহ্ন আর দিনের চিহ্ন একসঙ্গে থাকে। ইবন কাসীর বলেন, তারা রাতের শেষভাগে বেরিয়ে পড়েছিল, আর তাদের জাতির উপর যা নেমেছিল তা থেকে বেঁচে গিয়েছিল। মুয়াসসারও একই কথা বলে: রাতের শেষ ভাগে আমি তাদের শাস্তি থেকে বাঁচিয়েছিলাম।"
          },
          {
            "en": "Al-Qurtubi then turns to the grammar of the single word. He reports al-Akhfash: the word takes tanwin, the final n sound, because it is indefinite; had a particular day's sahar been meant, it would not. He gives a parallel from the Qur'an. Ihbitu misran, go down to a city, in 2:61, is indefinite and takes tanwin; udkhulu Misra in sha' Allah, enter Egypt, if Allah wills, in 12:99, names one place and does not. Az-Zajjaj, in al-Qurtubi, says the same: an indefinite sahar means one of the many pre-dawn hours.",
            "bn": "এরপর কুরতুবী এই একটি শব্দের ব্যাকরণে যান। তিনি আখফাশের কথা আনেন: শব্দটিতে তানবীন, অর্থাৎ শেষের ন-ধ্বনি এসেছে, কারণ তা অনির্দিষ্ট। কোনো নির্দিষ্ট দিনের সাহার বোঝানো হলে তানবীন আসত না। এর একটা নজির তিনি কুরআন থেকেই দেন। ২:৬১ আয়াতে ইহবিতূ মিসরান, কোনো এক শহরে নেমে যাও, অনির্দিষ্ট, তাই তানবীনসহ। আর ১২:৯৯ আয়াতে উদখুলূ মিসরা ইনশাআল্লাহ, মিসরে প্রবেশ কর, ইনশাআল্লাহ, একটি নির্দিষ্ট জায়গার নাম, তাই তানবীন নেই। কুরতুবীর বর্ণনায় যাজ্জাজও একই কথা বলেন: অনির্দিষ্ট সাহার মানে অনেক ভোররাতের মধ্যে একটি।"
          },
          {
            "en": "So on their reading bi-saharin points to a time of night, not to a named date. The hour is fixed by its character, the last dark before the first light, and the verse does not stop to say which night it was. A few verses later, 54:38 says that the punishment came upon them bukratan, early in the morning; that verse belongs to its own place. The sources consulted here put the departure at the end of the night and do not measure the gap between leaving and the stones, so this article does not measure it either.",
            "bn": "তাঁদের পাঠে বিসাহারিন তাই রাতের একটা সময়কে বোঝায়, নির্দিষ্ট কোনো তারিখকে নয়। প্রহরটি চেনা যায় তার বৈশিষ্ট্য দিয়ে: প্রথম আলোর ঠিক আগের শেষ অন্ধকার। কোন রাত ছিল, আয়াত থেমে তা বলে না। কয়েক আয়াত পরে ৫৪:৩৮ আয়াত বলে, শাস্তি তাদের উপর এসেছিল বুকরাতান, ভোরবেলা। সে আয়াতের আলোচনা তার নিজের জায়গায়। এখানে আনা উৎসগুলো বেরিয়ে পড়াকে রাখে রাতের শেষে। বেরিয়ে পড়া আর পাথর নামার মাঝে কতটা সময় ছিল, তা তারা মাপে না। তাই এ লেখাও তা মাপতে যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Saved, and Honoured",
          "bn": "রক্ষা, সঙ্গে সম্মান"
        },
        "p": [
          {
            "en": "Najjaynahum is a strong verb: We delivered them, We brought them out safe. At-Tabari does not let it stand alone. He reads the rescue straight into the words that open the next verse, ni'matan min 'indina, as a favour from Us, and explains: a favour We bestowed on Lut and his family, and an honour, karama, with which We honoured them, from Us. For at-Tabari the departure before dawn is not good timing or quick wits. It is a gift, and a mark of standing with Allah, given to those who had believed.",
            "bn": "নাজ্জাইনাহুম একটা জোরালো ক্রিয়া: আমি তাদের উদ্ধার করেছিলাম, নিরাপদে বের করে এনেছিলাম। তাবারী একে একা দাঁড়াতে দেন না। পরের আয়াতের শুরুর শব্দগুলোর সঙ্গে তিনি এই উদ্ধারকে সরাসরি জুড়ে পড়েন: নি'মাতাম মিন ইন্দিনা, আমার পক্ষ থেকে অনুগ্রহ হিসেবে। তারপর ব্যাখ্যা দেন: এ এক নিয়ামত, যা আমি লূত ও তাঁর পরিবারকে দিয়েছিলাম, আর এক কারামত, এক সম্মান, যা দিয়ে আমি নিজের পক্ষ থেকে তাদের সম্মানিত করেছিলাম। তাবারীর কাছে ভোরের আগে বেরিয়ে পড়াটা ঠিক সময়ের হিসাব বা চটপটে বুদ্ধির ফল নয়। এ এক দান, আল্লাহর কাছে মর্যাদার চিহ্ন, যা দেওয়া হয়েছিল ঈমান আনা মানুষদের।"
          },
          {
            "en": "Al-Muyassar, which comments on this verse and the next together, ties the favour to a pattern. As We rewarded Lut and his family, favoured them and saved them from Our punishment, so We reward whoever believes in Us and thanks Us. Ibn Kathir describes Lut (AS) going out salim, safe, with no harm touching him. That next verse, with its line about how Allah rewards the grateful, has its own place and is only pointed to here. What this verse already shows is that the rescue arrives in the language of gift.",
            "bn": "মুয়াসসার এই আয়াত আর পরের আয়াতের ব্যাখ্যা একসঙ্গে দেয়, আর অনুগ্রহটাকে একটা নিয়মের সঙ্গে বাঁধে। যেভাবে আমি লূত ও তাঁর পরিবারকে প্রতিদান দিয়েছি, তাদের উপর অনুগ্রহ করেছি আর আমার শাস্তি থেকে তাদের বাঁচিয়েছি, সেভাবেই আমি প্রতিদান দিই তাকে, যে আমার উপর ঈমান আনে আর আমার শোকর করে। ইবন কাসীর বলেন, লূত (আঃ) বেরিয়েছিলেন সালিম, নিরাপদে, কোনো অনিষ্ট তাঁকে ছোঁয়নি। কৃতজ্ঞদের আল্লাহ কীভাবে প্রতিদান দেন, পরের আয়াতের সেই কথার আলোচনা তার নিজের জায়গায়, এখানে শুধু ইশারা। এই আয়াত এটুকু দেখিয়ে দেয় যে উদ্ধার আসে দানের ভাষায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Only What the Sources Name",
          "bn": "উৎস যা বলে, শুধু ততটুকু"
        },
        "p": [
          {
            "en": "What had the people done? The verse names nothing beyond what 54:33 says, that they denied the warnings. The Arabic commentaries consulted for this verse add no list of deeds: at-Tabari speaks of his people who denied him, Ibn Kathir of a people none of whom believed. Only the abridged English Ibn Kathir, which treats 54:33 to 54:40 as one passage, names more. In its words, the people of Lut defied and denied their Messenger and committed sodomy, the awful immoral sin that no people in the history of mankind had committed before.",
            "bn": "জাতিটি কী করেছিল? ৫৪:৩৩ আয়াত যা বলে, অর্থাৎ তারা সতর্কবাণী অস্বীকার করেছিল, এই আয়াত তার বেশি কিছু নাম ধরে বলে না। এ আয়াতের জন্য আনা আরবি তাফসীরগুলোও কাজের কোনো তালিকা দেয় না। তাবারী বলেন তাঁর সেই জাতির কথা, যারা তাঁকে অস্বীকার করেছিল। ইবন কাসীর বলেন এমন এক জাতির কথা, যাদের একজনও ঈমান আনেনি। শুধু ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ, যা ৫৪:৩৩ থেকে ৫৪:৪০ পর্যন্ত এক অংশ ধরে আলোচনা করে, আরও কিছু নাম ধরে বলে। তার ভাষায়, লূতের জাতি তাদের রাসূলকে অমান্য ও অস্বীকার করেছিল, আর লিপ্ত হয়েছিল পায়ুকামে, সেই জঘন্য অশ্লীল পাপে, যা মানবজাতির ইতিহাসে তাদের আগে কোনো জাতি করেনি।"
          },
          {
            "en": "The same abridgement says this is why Allah destroyed them with a kind of torment He had inflicted on no nation before them, and describes Jibril commanded to raise their cities and overturn them, followed by stones of marked sijjil; it then quotes this verse. It gives no chain for that description, and it is reported here as Ibn Kathir's account. As for hadith, none of the tafsirs consulted for 54:34 attaches a narration of the Prophet ﷺ to this verse, so the article quotes none. None of them reports an occasion of revelation for it either.",
            "bn": "একই সংক্ষিপ্ত সংস্করণ বলে, এ কারণেই আল্লাহ তাদের এমন ধরনের শাস্তিতে ধ্বংস করেছিলেন, যা তাদের আগে কোনো জাতির উপর দেননি। সেখানে বর্ণনা আছে, জিবরীলকে আদেশ করা হয়েছিল তাদের শহরগুলো উপরে তুলে উল্টে দিতে, তারপর তাদের উপর পড়েছিল চিহ্নিত সিজ্জীলের পাথর। এরপর সে এই আয়াতটি উদ্ধৃত করে। এ বর্ণনার কোনো সনদ সেখানে দেওয়া নেই, তাই এখানে তা আনা হল ইবন কাসীরের বিবরণ হিসেবেই। আর হাদিসের কথা: ৫৪:৩৪ আয়াতের জন্য আনা কোনো তাফসীর নবী ﷺ-এর কোনো বর্ণনা এ আয়াতের সঙ্গে যুক্ত করেনি, তাই এ লেখাও কোনো হাদিস উদ্ধৃত করে না। আয়াতটির কোনো শানে নুযূলও এই তাফসীরগুলোর কোনোটিতে আসেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verdict Already Given",
          "bn": "যে রায় দেওয়া হয়ে গেছে"
        },
        "p": [
          {
            "en": "This must be said plainly. The verse speaks only of what it names: a people of the past who denied the warnings, the wrong the sources name in their own words, and a punishment that Allah sent. It licenses nothing against any living person or community. It gives no individual, crowd or state a warrant to identify any group of today with that people, to put a modern name in the place of theirs, or to threaten, shame or harm anyone. Their verdict was given by Allah and carried out by Him, and it closed with them.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি শুধু ততটুকুই বর্ণনা করে, যতটুকু কুরআনের পাঠে আছে: অতীতের এক জাতি, যারা সতর্কবাণী অস্বীকার করেছিল; তাদের যে অন্যায়ের নাম উৎসগুলো নিজেদের ভাষায় বলেছে; আর আল্লাহর পাঠানো শাস্তি। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না। এ আয়াতের জোরে কোনো ব্যক্তি, জনতা বা রাষ্ট্র আজকের কোনো দলকে সেই জাতি বলে চিহ্নিত করতে পারে না, তাদের জায়গায় কোনো আধুনিক নাম বসাতে পারে না, কাউকে হুমকি দিতে, অপমান করতে বা ক্ষতি করতেও পারে না। তাদের রায় দিয়েছেন আল্লাহ, কার্যকরও করেছেন তিনিই, আর সে রায় তাদের সঙ্গেই শেষ হয়ে গেছে।"
          },
          {
            "en": "The verse shows where the action lay. Arsalna, We sent; najjaynahum, We saved. Both verbs belong to Allah, and neither is handed to a reader. Lut (AS), by the account of 54:36, warned his people; the stones were not his to throw. The place the surah gives its reader is not the place of the one who punishes but of the one being reminded. That is why 54:32 comes before this story and 54:40 after it, with the same question: is there anyone who will take heed?",
            "bn": "কাজটা কার হাতে ছিল, আয়াত তা দেখিয়ে দেয়। আরসালনা, আমি পাঠিয়েছিলাম; নাজ্জাইনাহুম, আমি বাঁচিয়েছিলাম। দুটি ক্রিয়াই আল্লাহর, কোনোটিই পাঠকের হাতে তুলে দেওয়া হয়নি। ৫৪:৩৬ আয়াতের বর্ণনায় লূত (আঃ) তাঁর জাতিকে সতর্ক করেছিলেন। পাথর ছোড়া তাঁর কাজ ছিল না। সূরা তার পাঠককে শাস্তিদাতার জায়গায় বসায় না, বসায় যাকে মনে করিয়ে দেওয়া হচ্ছে তার জায়গায়। এ কারণেই এই কাহিনির আগে আছে ৫৪:৩২ আয়াত, আর পরে ৫৪:৪০ আয়াত, একই প্রশ্ন নিয়ে: উপদেশ নেওয়ার কেউ আছে কি?"
          }
        ]
      },
      {
        "h": {
          "en": "Moving Before the Light",
          "bn": "আলো ফোটার আগেই রওনা"
        },
        "p": [
          {
            "en": "What can a reader carry from the hour? Sahar, as al-Qurtubi defines it, is the time when traces of the night and traces of the day lie together. The saved were those who moved in that hour, on a word they had believed, before anything around them had visibly changed. The town still looked as it always had. Rescue in this verse belongs to people who acted on a warning while the street was still ordinary, and not to those who waited for the light to prove it.",
            "bn": "এই প্রহর থেকে পাঠক কী নিয়ে যেতে পারেন? কুরতুবীর সংজ্ঞায় সাহার সেই সময়, যখন রাতের চিহ্ন আর দিনের চিহ্ন পাশাপাশি থাকে। বেঁচে গিয়েছিল তারাই, যারা সেই প্রহরে রওনা দিয়েছিল একটা কথার উপর ভরসা করে, যা তারা বিশ্বাস করেছিল। তখনও চারপাশে চোখে পড়ার মতো কিছুই বদলায়নি। শহর দেখতে তখনও আগের মতোই। এ আয়াতে উদ্ধার তাদের, যারা রাস্তা স্বাভাবিক থাকতেই সতর্কবাণী মেনে কাজ করেছিল। তাদের নয়, যারা অপেক্ষা করছিল আলো এসে কথাটা প্রমাণ করে দিক।"
          },
          {
            "en": "And there is the measure of who was counted in. In at-Tabari's reading the family is those who believed and followed; Ibn Kathir notes that not even Lut's wife was among the saved. Nearness to a prophet's house did not, by itself, count. Following did. That is a mirror to hold up to oneself, never a ruler to lay across other people; who is inside and who is outside is known to Allah alone. The question the verse leaves is personal: when the warning comes to me, am I among those who move?",
            "bn": "আরেকটা কথা: কারা গণ্য হলো, তার মাপকাঠি। তাবারীর পাঠে পরিবার মানে যারা ঈমান এনেছিল আর অনুসরণ করেছিল। ইবন কাসীর জানান, লূতের স্ত্রীও বেঁচে যাওয়াদের মধ্যে ছিল না। নবীর ঘরের কাছাকাছি থাকা নিজে থেকে কোনো কাজে আসেনি, কাজে এসেছিল অনুসরণ। এ এক আয়না, যা নিজের সামনে ধরতে হয়। অন্যদের মাপার ফিতা হিসেবে একে কখনো ব্যবহার করা চলে না। কে ভেতরে আর কে বাইরে, তা জানেন শুধু আল্লাহ। আয়াত যে প্রশ্নটা রেখে যায়, তা একান্ত নিজের: সতর্কবাণী যখন আমার কাছে আসে, আমি কি তাদের দলে, যারা রওনা দেয়?"
          }
        ]
      }
    ]
  },
  "54:37": {
    "sections": [
      {
        "h": {
          "en": "Between Warning and Morning",
          "bn": "সতর্কবাণী আর ভোরের মাঝখানে"
        },
        "p": [
          {
            "en": "Surah al-Qamar tells the story of Lut's people in a few short verses. 54:33 says they denied the warnings, and 54:34 and 54:35 give the storm and the rescue before dawn, read on their own pages. Then three verses in a row open with the same emphatic words, wa-laqad, and indeed. In 54:36 he had warned them of Our seizing, and they disputed the warnings. In 54:38 an abiding punishment came upon them in the morning. Our verse stands between the two: the night itself.",
            "bn": "সূরা কামার লূত (আঃ)-এর জাতির কাহিনি বলে অল্প কয়েকটি ছোট আয়াতে। ৫৪:৩৩ জানায়, তারা সতর্কবাণী অস্বীকার করেছিল। ৫৪:৩৪ ও ৫৪:৩৫ আয়াতে আসে পাথরের ঝড় আর ভোরের আগে উদ্ধারের কথা, সেগুলো নিজ নিজ পাতায় পড়া হয়েছে। এরপর পরপর তিনটি আয়াত শুরু হয় একই জোরালো শব্দে: ওয়া লাকাদ, অবশ্যই। ৫৪:৩৬ আয়াতে তিনি তাদের আমার পাকড়াও সম্পর্কে সতর্ক করেছিলেন, আর তারা সতর্কবাণী নিয়ে তর্ক করল। ৫৪:৩৮ আয়াতে ভোরবেলা তাদের উপর স্থায়ী শাস্তি নেমে এলো। আমাদের আয়াতটি এই দুইয়ের মাঝখানে, অর্থাৎ সেই রাতটি।"
          },
          {
            "en": "The verse runs to nine Arabic words in three movements, each joined to the last by a plain fa, and so. First what the people did: wa-laqad rawaduhu 'an dayfihi, they sought to take his guests from him. Then what Allah did: fa-tamasna a'yunahum, so We blotted out their eyes. Then what was said: fa-dhuqu 'adhabi wa nudhur, so taste My punishment and My warnings. The verse spends no words on what the crowd wanted, and this page follows it. Its centre is the guests and the man who sheltered them.",
            "bn": "আয়াতে আরবি শব্দ নয়টি, আর তা এগোয় তিনটি ধাপে। প্রতিটি ধাপ আগেরটির সঙ্গে জুড়েছে ছোট্ট একটি ফা দিয়ে, যার মানে 'তখন'। প্রথমে লোকেরা যা করল: ওয়া লাকাদ রাওয়াদূহু আন দাইফিহি, তারা তাঁর কাছ থেকে তাঁর মেহমানদের ছিনিয়ে নিতে চাইল। তারপর আল্লাহ যা করলেন: ফা তামাসনা আ'ইউনাহুম, তখন আমি তাদের চোখ মুছে দিলাম। তারপর যা বলা হলো: ফা যূকূ আযাবী ওয়া নুযুর, এবার আমার শাস্তি ও সতর্কবাণীর স্বাদ নাও। ভিড় কী চেয়েছিল, আয়াত তা নিয়ে কিছু বলে না, এই লেখাও সে পথেই চলবে। এখানে মূল কথা মেহমানরা আর সেই মানুষটি, যিনি তাঁদের আশ্রয় দিয়েছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Pressing for Those He Kept",
          "bn": "যাঁরা তাঁর আশ্রয়ে ছিলেন"
        },
        "p": [
          {
            "en": "Rawaduhu comes from the root r-w-d. Al-Qurtubi glosses the clause: they wanted him to let them have those angels who had come to him in the form of guests. He then explains the word. Arabs say rawadtuhu 'ala kadha, meaning I wanted it of him, and the same root gives rada al-kala', to go looking for pasture. The verb carries seeking and pressing. Al-Baghawi puts it in five words: they demanded that he hand his guests over to them. The Muyassar names their aim in one clause, and that clause is enough.",
            "bn": "রাওয়াদূহু শব্দটি র-ও-দ ধাতু থেকে এসেছে। কুরতুবী বাক্যাংশটির ব্যাখ্যা দেন এভাবে: যে ফেরেশতারা মেহমানের বেশে তাঁর কাছে এসেছিলেন, লোকেরা চাইছিল তিনি তাঁদের তাদের হাতে ছেড়ে দিন। তারপর তিনি শব্দটি খুলে বলেন। আরবরা বলে রাওয়াদতুহু আলা কাযা, অর্থাৎ আমি তার কাছে জিনিসটা চাইলাম। একই ধাতু থেকে আসে রাদাল কালা', চারণভূমির খোঁজে বের হওয়া। তাই ক্রিয়াটির ভেতরে আছে খোঁজা আর চাপ দেওয়া, দুটোই। বাগাভী কথাটা বলেন পাঁচ শব্দে: তারা দাবি করল, তিনি যেন মেহমানদের তাদের হাতে সঁপে দেন। মুয়াসসার তাদের উদ্দেশ্য এক বাক্যাংশে উল্লেখ করে, আর সেটুকুই যথেষ্ট।"
          },
          {
            "en": "The shape of the phrase is worth a look, and what follows is an observation on the wording, not a point the commentators consulted make. Rawada with 'an appears in Surah Yusuf too. In 12:23 the woman of the house pressed Yusuf (AS) 'an nafsihi, for his own self. In 12:61 his brothers say sa-nurawidu 'anhu abahu: we will press his father to part with him. Here the object is 'an dayfihi. What the crowd pressed Lut (AS) for was not anything of his own but the people under his roof, those he had made himself answerable for.",
            "bn": "বাক্যাংশটির গঠনও খেয়াল করার মতো। তবে এটি শব্দবিন্যাস থেকে নেওয়া একটি পর্যবেক্ষণ, যেসব তাফসীর দেখা হয়েছে সেগুলোর কোনোটি এ কথা বলেনি। 'আন' সহ রাওয়াদা ক্রিয়াটি সূরা ইউসুফেও আছে। ১২:২৩ আয়াতে গৃহকর্ত্রী ইউসুফ (আঃ)-এর কাছে চেয়েছিল 'আন নাফসিহি', তাঁর নিজেকেই। ১২:৬১ আয়াতে তাঁর ভাইয়েরা বলে, সানুরাওয়িদু আনহু আবাহু: আমরা তার ব্যাপারে তার বাবাকে রাজি করানোর চেষ্টা করব, যাতে তিনি তাকে ছাড়েন। এখানে আছে 'আন দাইফিহি'। লূত (আঃ)-এর কাছে ভিড় যা চাইছিল, তা তাঁর নিজের কিছু নয়। তা ছিল তাঁর ছাদের নিচের মানুষগুলো, যাঁদের দায় তিনি নিজের কাঁধে নিয়েছিলেন।"
          },
          {
            "en": "How he answered the pressure is in the reports, not the verse. Ibn Kathir describes him shutting the door against them while they tried to break it, and pushing them back and holding them off from his guests, yudafi'uhum wa yumani'uhum duna adyafihi. In at-Tabari, Ibn Zayd adds that they had already told Lut not to let anyone stay with him or host anyone at all. If so, opening his door that evening was itself a stand. His plea at the door belongs to 11:78 and 15:68, whose pages read it.",
            "bn": "চাপের মুখে তিনি কী করেছিলেন, তা আছে বর্ণনায়, আয়াতে নয়। ইবন কাসীর লেখেন, তিনি তাদের মুখের উপর দরজা বন্ধ করে দিলেন, আর তারা তা ভাঙার চেষ্টা করছিল। তিনি তাদের ঠেলে সরাচ্ছিলেন, মেহমানদের কাছ থেকে আটকে রাখছিলেন: ইউদাফিউহুম ওয়া ইউমানিউহুম দূনা আদইয়াফিহি। তাবারীর তাফসীরে ইবন যায়দ যোগ করেন, তারা আগেই লূত (আঃ)-কে বলে রেখেছিল, তিনি যেন কাউকে নিজের কাছে থাকতে না দেন, কাউকে মেহমান না বানান। তা-ই যদি হয়, সেই সন্ধ্যায় দরজা খোলাটাই ছিল এক অবস্থান। দরজায় দাঁড়িয়ে তাঁর মিনতির কথা ১১:৭৮ ও ১৫:৬৮ আয়াতের, সেগুলোর পাতায় তা পড়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Guests Sent as Messengers",
          "bn": "মেহমান, যাঁরা ছিলেন দূত"
        },
        "p": [
          {
            "en": "Who were the guests? Ibn Kathir names them: that night the angels Jibril, Mika'il and Israfil came to Lut in the form of handsome young men, a trial from Allah for the people through them. Ad-Dahhak, in at-Tabari, says the angels came in the form of men, as they used to come, and that Lut's people saw them as they entered the town. Al-Qurtubi and as-Sa'di both describe them as angels who came in the guise of guests, and the Muyassar calls them his guests from among the angels.",
            "bn": "মেহমানরা কারা ছিলেন? ইবন কাসীর নাম বলেন: সেই রাতে জিবরীল, মীকাঈল ও ইসরাফীল (আঃ) সুদর্শন তরুণের বেশে লূত (আঃ)-এর কাছে এসেছিলেন। তাঁদের দিয়ে আল্লাহ সেই জাতিকে পরীক্ষায় ফেলেছিলেন। তাবারীর তাফসীরে দাহহাক বলেন, ফেরেশতারা এসেছিলেন মানুষের রূপে, যেমন তাঁরা আসতেন। জনপদে ঢোকার সময়ই লূত (আঃ)-এর জাতি তাঁদের দেখে ফেলেছিল। কুরতুবী ও সা'দী দুজনেই বলেন, তাঁরা ছিলেন মেহমানের বেশে আসা ফেরেশতা। মুয়াসসার তাঁদের বলে ফেরেশতাদের মধ্য থেকে আসা তাঁর মেহমান।"
          },
          {
            "en": "So, on the commentators' account, the crowd at the door was pressing for the very messengers who carried its sentence. In Ibn Zayd's narration in at-Tabari, and again in al-Baghawi, the messengers tell Lut that they are messengers of his Lord and that the people will not reach him. That sentence is 11:81, read on its own page. What it shows here is a reversal: the host who stood in front of his guests was, all along, under their protection, and under the protection of the One who sent them.",
            "bn": "তাফসীরকারদের বর্ণনা ধরলে, দরজার সামনের ভিড় যাঁদের চাইছিল, তাঁরাই ছিলেন তাদের শাস্তির ফয়সালা বয়ে আনা দূত। তাবারীতে ইবন যায়দের বর্ণনায় এবং বাগাভীতেও দূতেরা লূত (আঃ)-কে বলেন, আমরা আপনার রবের পাঠানো দূত, ওরা আপনার কাছে পৌঁছাতে পারবে না। কথাটি ১১:৮১ আয়াতের, সেটির পাতায় তা পড়া হয়েছে। এখানে তা দেখায় একটা উল্টো ছবি। যে মেজবান মেহমানদের সামনে ঢাল হয়ে দাঁড়িয়েছিলেন, তিনি নিজেই আগাগোড়া ছিলেন তাঁদের হেফাজতে, আর যিনি তাঁদের পাঠিয়েছিলেন, সেই আল্লাহর হেফাজতে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Wing, as Reported",
          "bn": "ডানার কথা, বর্ণনা হিসেবে"
        },
        "p": [
          {
            "en": "The verse says only fa-tamasna, so We blotted out. The act and its agent are fixed in the text, and the agent is Allah. How it happened comes from reports, and none of those fetched here is a saying of the Prophet ﷺ. At-Tabari carries Qatada, who opens with dhukira lana, it was mentioned to us: Jibril (AS) asked his Lord's permission to punish them the night they came to Lut, and when they worked at the door to get in, he struck them with his wing and left them blind, wandering back and forth.",
            "bn": "আয়াত শুধু বলে ফা তামাসনা, তখন আমি মুছে দিলাম। কাজটি আর তার কর্তা আয়াতেই নির্দিষ্ট, আর কর্তা আল্লাহ। ঘটনাটা কীভাবে ঘটল, তা এসেছে বর্ণনা থেকে। এখানে যেসব বর্ণনা দেখা হয়েছে, তার কোনোটি নবী ﷺ-এর বাণী নয়। তাবারী কাতাদার বর্ণনা আনেন, যা শুরু হয় 'যুকিরা লানা' দিয়ে, অর্থাৎ আমাদের কাছে উল্লেখ করা হয়েছে। লোকেরা যে রাতে লূত (আঃ)-এর কাছে এলো, জিবরীল (আঃ) তাদের শাস্তি দেওয়ার জন্য রবের অনুমতি চাইলেন। তারা যখন ভেতরে ঢুকতে দরজা নিয়ে টানাটানি করছিল, তিনি তাদের ডানা দিয়ে আঘাত করলেন। তারা অন্ধ হয়ে এদিক-ওদিক ঘুরতে লাগল।"
          },
          {
            "en": "Ibn Zayd, also in at-Tabari, says Jibril spread one of his wings and snatched away their sight, and they began milling into one another. Al-Baghawi has the messengers tell Lut to let the crowd come in; they entered the house, Jibril struck them with his wing by Allah's leave, and they were left blind and bewildered, unable to find the door, until Lut led them out. Ibn Kathir has Jibril go out to them and strike their eyes with the tip of his wing. Al-Qurtubi introduces it with yurwa, it is narrated.",
            "bn": "তাবারীতেই ইবন যায়দ বলেন, জিবরীল (আঃ) তাঁর একটি ডানা মেলে দিয়ে তাদের দৃষ্টি কেড়ে নিলেন, আর তারা একে অপরের গায়ে ধাক্কা খেয়ে ঘুরপাক খেতে লাগল। বাগাভীর বর্ণনায় দূতেরা লূত (আঃ)-কে বলেন, ওদের ঢুকতে দিন। তারা ঘরে ঢুকল, আর আল্লাহর অনুমতিতে জিবরীল (আঃ) ডানা দিয়ে তাদের আঘাত করলেন। তারা অন্ধ আর দিশেহারা হয়ে গেল, দরজাও খুঁজে পাচ্ছিল না। শেষে লূত (আঃ) তাদের বের করে দিলেন। ইবন কাসীরের বর্ণনায় জিবরীল (আঃ) বেরিয়ে এসে ডানার ডগা দিয়ে তাদের চোখে আঘাত করেন। কুরতুবী কথাটি আনেন 'ইউরওয়া' দিয়ে, অর্থাৎ বর্ণিত আছে।"
          },
          {
            "en": "As-Sa'di keeps it brief: Allah commanded Jibril, and he blotted out their eyes with his wing. The tellings that name the wing agree on it and differ on the scene. Qatada places the crowd still at the door, al-Baghawi has them already inside, and Ibn Kathir has Jibril go out to meet them. These are reports, from early commentators or introduced as narrated, and they are held here as reports. The verse leaves the means unspoken and keeps the reader's eye on Who acted.",
            "bn": "সা'দী কথাটা ছোট করে বলেন: আল্লাহ জিবরীল (আঃ)-কে আদেশ দিলেন, আর তিনি ডানা দিয়ে তাদের চোখ মুছে দিলেন। যে বর্ণনাগুলো ডানার কথা বলে, তারা এ বিষয়ে একমত, তফাত দৃশ্যের খুঁটিনাটিতে। কাতাদার বর্ণনায় ভিড় তখনো দরজায়, বাগাভীর বর্ণনায় তারা ভেতরে ঢুকে পড়েছে, আর ইবন কাসীরের বর্ণনায় জিবরীল (আঃ) বেরিয়ে তাদের মুখোমুখি হন। এগুলো প্রথম যুগের মুফাসসিরদের মুখে বা 'বর্ণিত আছে' বলে আসা বর্ণনা, এখানেও বর্ণনা হিসেবেই রাখা হলো। উপায়ের কথা আয়াত বলে না। পাঠকের চোখ সে ধরে রাখে কাজটি যিনি করেছেন, তাঁর দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sealed Over, or Unseeing",
          "bn": "চোখ মিলিয়ে গেল, নাকি দৃষ্টি"
        },
        "p": [
          {
            "en": "What did tams do to their eyes? Al-Baghawi gives the reading he calls the view of most commentators: We made them like the rest of the face, with no slit to be seen. Al-Qurtubi records the same and adds a picture: as the wind blots out waymarks with the dust it blows over them. Ibn Kathir carries two further sayings, each under it is said: that their eyes sank from their faces, and that no eyes were left to them at all. On these readings the eyes themselves were effaced.",
            "bn": "তামস তাদের চোখের কী করেছিল? বাগাভী একটি ব্যাখ্যা দেন এবং বলেন, এটাই অধিকাংশ মুফাসসিরের মত: আমি সেগুলোকে মুখের বাকি অংশের মতো করে দিলাম, কোনো ফাটল আর দেখা যায় না। কুরতুবীও একই কথা লেখেন, সঙ্গে একটা ছবি জুড়ে দেন: বাতাস যেমন ধুলো উড়িয়ে পথের চিহ্ন ঢেকে মুছে দেয়। ইবন কাসীর আরও দুটি কথা আনেন, দুটোই 'বলা হয়' দিয়ে। একটি হলো, তাদের চোখ মুখের ভেতরে বসে গিয়েছিল। অন্যটি, তাদের চোখ বলতে আর কিছুই ছিল না। এসব ব্যাখ্যায় চোখ নিজেই মুছে গিয়েছিল।"
          },
          {
            "en": "The other reading keeps the eyes and takes the sight. Ad-Dahhak, as al-Qurtubi and al-Baghawi carry him, with the same account in at-Tabari, says Allah blotted out their sight so that they did not see the messengers. They said: we saw them when they entered the house, so where have they gone? And they went back without seeing them. Al-Qurtubi adds, under it is said, that Allah blinded them while their eyes stayed sound. Ibn Abbas, through at-Tabari's chain, says Allah hid the angels from their sight when they came in to Lut.",
            "bn": "অন্য ব্যাখ্যায় চোখ থেকে যায়, চলে যায় দৃষ্টি। কুরতুবী ও বাগাভী দাহহাকের কথা আনেন, তাবারীতেও একই বর্ণনা আছে: আল্লাহ তাদের দৃষ্টি মুছে দিলেন, ফলে তারা দূতদের দেখতে পেল না। তারা বলল, ওরা যখন ঘরে ঢুকল, আমরা তো দেখেছি, তাহলে গেল কোথায়? তারপর তাঁদের না দেখেই তারা ফিরে গেল। কুরতুবী 'বলা হয়' দিয়ে যোগ করেন, আল্লাহ তাদের অন্ধ করেছিলেন, অথচ চোখ ছিল অক্ষত। তাবারীর সনদে ইবন আব্বাস (রাঃ) বলেন, লূত (আঃ)-এর কাছে ঢোকার সময় আল্লাহ ফেরেশতাদের তাদের দৃষ্টি থেকে আড়াল করে দিয়েছিলেন।"
          },
          {
            "en": "The Muyassar says simply that they saw nothing. The commentators leave the two readings side by side, effaced eyes or sight withheld, and so does this page. One more verse uses the same verb with the same noun. In 36:66 Allah says: had We willed, We would have blotted out their eyes, la-tamasna 'ala a'yunihim. There it is a possibility held back. Here, and this is an observation on the wording rather than a commentator's point, the same blotting is told as something that happened on one night.",
            "bn": "মুয়াসসার সোজা বলে, তারা কিছুই দেখতে পায়নি। চোখ মুছে যাওয়া, নাকি দৃষ্টি আটকে যাওয়া, তাফসীরকারেরা দুটি ব্যাখ্যাই পাশাপাশি রেখে দেন, এই লেখাও তা-ই করছে। একই ক্রিয়া একই বিশেষ্যের সঙ্গে আরেকটি আয়াতে এসেছে। ৩৬:৬৬ আয়াতে আল্লাহ বলেন, আমি চাইলে তাদের চোখ মুছে দিতাম: লাতামাসনা আলা আ'ইউনিহিম। সেখানে এটি এক সম্ভাবনা, যা স্থগিত রাখা হয়েছে। আর এখানে একই মুছে দেওয়ার কথা আসে এক রাতে সত্যিই ঘটে যাওয়া ঘটনা হিসেবে। এটি শব্দ থেকে নেওয়া পর্যবেক্ষণ, কোনো মুফাসসিরের কথা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Taste Before Daybreak",
          "bn": "ভোর হওয়ার আগেই স্বাদ"
        },
        "p": [
          {
            "en": "Fa-dhuqu 'adhabi wa nudhur: so taste My punishment and My warnings. Who is speaking, and when? Al-Qurtubi supplies the missing words, fa-qulna lahum, so We said to them, taste, and explains that the command here carries the force of a report: I made them taste My punishment, of which Lut had warned them. The Muyassar has it was said to them, and names the warning as the one Lut gave. Al-Baghawi glosses nudhur the same way, as the punishment Lut warned you of.",
            "bn": "ফা যূকূ আযাবী ওয়া নুযুর: এবার আমার শাস্তি ও সতর্কবাণীর স্বাদ নাও। কে বলছেন, কখন বলছেন? কুরতুবী বাদ পড়া শব্দগুলো জুড়ে দেন: ফা কুলনা লাহুম, তখন আমি তাদের বললাম, স্বাদ নাও। তিনি বুঝিয়ে দেন, এখানে আদেশটির মানে আসলে একটি সংবাদ: আমি তাদের সেই শাস্তির স্বাদ দিলাম, যার ব্যাপারে লূত (আঃ) তাদের সতর্ক করেছিলেন। মুয়াসসার বলে, তাদের বলা হলো। সতর্কবাণী বলতে সেও লূত (আঃ)-এর দেওয়া সতর্কবাণীই বোঝায়। বাগাভীও নুযুরের অর্থ করেন একইভাবে: লূত তোমাদের যে শাস্তির ভয় দেখিয়েছিলেন।"
          },
          {
            "en": "At-Tabari widens the address. Taste, O people of Lut from Sadum, he paraphrases, My punishment that has come down on you, and My warning, which I gave other nations of exemplary punishments. The phrase fa-dhuqu 'adhabi wa nudhur occurs in the whole Qur'an only here and in 54:39, two verses apart. Earlier in the surah, after Nuh, 'Ad and Thamud, the line was a question to the listener: fa-kayfa kana 'adhabi wa nudhur, so how were My punishment and My warnings? In Lut's story the words turn and speak to the people themselves.",
            "bn": "তাবারী সম্বোধনটা আরও বড় করে দেখেন। তাঁর ভাষায়: হে সাদূমের লূত-জাতি, তোমাদের উপর যে শাস্তি নেমেছে তার স্বাদ নাও, আর আমার সেই সতর্কবাণীর, যা দিয়ে আমি অন্য জাতিগুলোকে দৃষ্টান্তমূলক শাস্তির ভয় দেখিয়েছিলাম। ফা যূকূ আযাবী ওয়া নুযুর কথাটি পুরো কুরআনে আছে কেবল এখানে আর ৫৪:৩৯ আয়াতে, দুই আয়াতের ব্যবধানে। সূরার আগের অংশে নূহ (আঃ), আদ ও সামূদের পর বাক্যটি ছিল শ্রোতার প্রতি প্রশ্ন: ফা কাইফা কানা আযাবী ওয়া নুযুর, তাহলে কেমন ছিল আমার শাস্তি ও সতর্কবাণী? লূত (আঃ)-এর কাহিনিতে কথাগুলো ঘুরে সরাসরি সেই জাতিকেই সম্বোধন করে।"
          },
          {
            "en": "The order of the verses adds one more thing, offered as an observation on the sequence. The blinding comes in 54:37 and the morning in 54:38, so the night gave them a first taste before the last. Ibn Kathir's abridged English commentary describes them going back feeling along the walls, threatening Lut with what would befall him in the morning. The next verse answers: an abiding punishment came upon them in the morning. The morning they promised him was theirs, and the warning they had disputed in 54:36 arrived as something they could taste.",
            "bn": "আয়াতগুলোর ক্রম আরেকটি কথা যোগ করে। এটি ক্রম থেকে নেওয়া একটি পর্যবেক্ষণ। অন্ধ করার কথা ৫৪:৩৭ আয়াতে, আর ভোরের কথা ৫৪:৩৮ আয়াতে। অর্থাৎ শেষ স্বাদের আগে রাতটাই তাদের প্রথম স্বাদ দিয়েছিল। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর বলে, তারা দেয়াল হাতড়ে হাতড়ে ফিরে গেল, আর লূত (আঃ)-কে শাসাচ্ছিল, সকালে তাঁর কী দশা হবে। পরের আয়াতেই জবাব: ভোরে তাদের উপর স্থায়ী শাস্তি নেমে এলো। যে সকালের ভয় তারা তাঁকে দেখিয়েছিল, সেটা এলো তাদেরই জন্য। ৫৪:৩৬ আয়াতে যে সতর্কবাণী নিয়ে তারা তর্ক করেছিল, তা এলো স্বাদ হয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Hadith on That Night",
          "bn": "সেই রাত নিয়ে কোনো হাদীস নেই"
        },
        "p": [
          {
            "en": "None of the commentaries consulted here attaches a hadith of the Prophet ﷺ to this verse. The accounts of how the blinding happened come from Ibn Abbas (RA), Qatada, Ibn Zayd and ad-Dahhak, or are told without a named source, and none of these texts gives an occasion of revelation. That is where the trail stops. A sound narration on another subject does name the duty that Lut's door stood for.",
            "bn": "এখানে যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি। অন্ধ করার ঘটনা কীভাবে ঘটেছিল, সে বর্ণনা এসেছে ইবন আব্বাস (রাঃ), কাতাদা, ইবন যায়দ ও দাহহাকের কাছ থেকে, অথবা কোনো সূত্রের নাম ছাড়াই। এসব তাফসীরের কোনোটি শানে নুযূলও বলেনি। সূত্রের খোঁজ এখানেই শেষ। তবে অন্য বিষয়ে একটি সহীহ বর্ণনা সেই দায়িত্বের নাম বলে দেয়, লূত (আঃ)-এর দরজা যার পক্ষে দাঁড়িয়েছিল।"
          },
          {
            "en": "In Sahih al-Bukhari (6018), Abu Hurayrah (RA) reports that the Messenger of Allah ﷺ said: \"Anybody who believes in Allah and the Last Day should not harm his neighbor, and anybody who believes in Allah and the Last Day should entertain his guest generously and anybody who believes in Allah and the Last Day should talk what is good or keep quiet.\" The narration is general and is not attached to this verse. It sets honouring a guest beside faith in Allah and the Last Day.",
            "bn": "সহীহ বুখারীতে (৬০১৮) আবু হুরায়রা (রাঃ) বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: \"যে আল্লাহ ও শেষ দিনের প্রতি ঈমান রাখে, সে যেন প্রতিবেশীকে কষ্ট না দেয়। যে আল্লাহ ও শেষ দিনের প্রতি ঈমান রাখে, সে যেন মেহমানের সম্মান করে। আর যে আল্লাহ ও শেষ দিনের প্রতি ঈমান রাখে, সে যেন ভালো কথা বলে, নয়তো চুপ থাকে।\" হাদীসটি সাধারণ, এ আয়াতের সঙ্গে যুক্ত নয়। তবে মেহমানের সম্মানকে এটি আল্লাহ ও শেষ দিনের প্রতি ঈমানের পাশে বসিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Keeping the Door Tonight",
          "bn": "আজ রাতে দরজা আগলে রাখা"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: a people who pressed a host for his guests, and what Allah did to them on one night. It licenses nothing against any living person or community. The blotting out was Allah's act, and it hands no reader a power to strike, shame or expose anyone. The tellings above keep the guests and their protector at the centre, and a reader who turns the story into a weapon has stood on the wrong side of the door.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত সেটুকুই বর্ণনা করে, যা তার শব্দে আছে: একটি জাতি এক মেজবানের কাছে তাঁর মেহমানদের দাবি করেছিল, আর এক রাতে আল্লাহ তাদের সঙ্গে যা করেছিলেন। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। চোখ মুছে দেওয়া ছিল আল্লাহর কাজ। কাউকে আঘাত, অপমান বা লোকসমক্ষে হেয় করার ক্ষমতা এটি কোনো পাঠকের হাতে তুলে দেয় না। ওপরের বর্ণনাগুলোর কেন্দ্রে আছেন মেহমানরা আর তাঁদের রক্ষাকারী। যে পাঠক এ কাহিনিকে অস্ত্র বানায়, সে দাঁড়িয়েছে দরজার ভুল পাশে।"
          },
          {
            "en": "What the verse leaves is a question about one's own door. Guests, newcomers, a colleague with no one to speak for him, a child, anyone whose name or privacy has been placed in our keeping: pressure on them can come quietly. Lut (AS) stood at his door alone, and was not in fact alone. A prayer in the verse's spirit, not a transmitted du'a: O Allah, make me a faithful keeper of those entrusted to me, and let me heed Your warnings before I taste them.",
            "bn": "আয়াতটি পাঠকের সামনে রেখে যায় তার নিজের দরজা নিয়ে একটি প্রশ্ন। মেহমান, নতুন আসা মানুষ, যে সহকর্মীর পক্ষে কথা বলার কেউ নেই, কোনো শিশু, কিংবা যার সুনাম বা গোপনীয়তা আমাদের জিম্মায় রাখা হয়েছে, তাদের উপর চাপ আসতে পারে নিঃশব্দে। লূত (আঃ) দরজায় একা দাঁড়িয়েছিলেন, অথচ আসলে তিনি একা ছিলেন না। আয়াতের ভাবনা থেকে একটি দোয়া, যা হাদীসে বর্ণিত নয়: হে আল্লাহ, যারা আমার জিম্মায় আছে, আমাকে তাদের বিশ্বস্ত রক্ষক বানাও। আর তোমার সতর্কবাণীর স্বাদ পাওয়ার আগেই তা মেনে চলার তাওফীক দাও।"
          }
        ]
      }
    ]
  },
  "54:38": {
    "sections": [
      {
        "h": {
          "en": "Five Words at Daybreak",
          "bn": "ভোরবেলার পাঁচটি শব্দ"
        },
        "p": [
          {
            "en": "Wa-laqad sabbahahum bukratan 'adhabun mustaqirr: and there came upon them by morning an abiding punishment. In Arabic the verse is five words long, and it carries the end of the people of Lut (AS) as Surat al-Qamar tells it. Their passage opens at 54:33 with their denial of the warnings, names the storm of stones and the rescue of Lut's family before dawn in 54:34, and closes with the refrain at 54:40. This verse is where the story's night gives way to its morning.",
            "bn": "ওয়ালাকাদ সাব্বাহাহুম বুকরাতান আযাবুম মুসতাকির: অতি সকালে নির্ধারিত শাস্তি তাদেরকে গ্রাস করল। আরবিতে আয়াতটি মাত্র পাঁচটি শব্দের। সূরা আল-কামার লূতের জাতির পরিণতি যেভাবে বলে, তার শেষটুকু এ আয়াতেই। তাদের অংশ শুরু হয় ৫৪:৩৩ আয়াতে, সতর্কবাণী প্রত্যাখ্যানের কথা দিয়ে। ৫৪:৩৪ আয়াতে আসে প্রস্তরবর্ষী ঝড় আর ভোরের আগে লূতের পরিবারকে উদ্ধারের কথা। আর অংশটি শেষ হয় ৫৪:৪০ আয়াতের বারবার ফিরে আসা বাক্যে। কাহিনির রাত এখানে এসে ভোরে গড়ায়।"
          },
          {
            "en": "The verses leading here form a chain. 54:36 opens with wa-laqad: he had warned them of Our seizing, and they disputed the warnings. 54:37 opens with wa-laqad again: they demanded his guests, and their eyes were blotted out. 54:38 opens with the same two words a third time. Each link is a fact stated with emphasis, moving the account from the warning, to the night of the guests, to the morning that answered both.",
            "bn": "এখানে পৌঁছানোর আয়াতগুলো যেন শিকলের কড়া। ৫৪:৩৬ শুরু হয় ওয়ালাকাদ দিয়ে: লূত (আঃ) তাদের আমার কঠোর পাকড়াওয়ের ভয় দেখিয়েছিলেন, তারা সতর্কবাণী নিয়ে বিতণ্ডা করল। ৫৪:৩৭ আবার ওয়ালাকাদ দিয়ে শুরু: তারা তাঁর মেহমানদের দাবি করেছিল, আর তাদের চোখ মুছে দেওয়া হলো। ৫৪:৩৮ তৃতীয়বার সেই দুটি শব্দ দিয়েই খোলে। প্রতিটি কড়া জোর দিয়ে বলা একেকটি ঘটনা। প্রতিটি কাহিনিকে এক ধাপ এগিয়ে নেয়: সতর্কবাণী থেকে মেহমানদের রাত, আর সেখান থেকে সেই ভোর, যা দুটোরই জবাব দিল।"
          },
          {
            "en": "The night of the guests belongs to 54:37 and the departure before dawn to 54:34, and both have their own pages. What follows takes this verse's words in order: the verb that brings the punishment with the morning, the word for the hour, what the commentators say the punishment was, and the adjective mustaqirr, on which they say the most and differ the most.",
            "bn": "মেহমানদের রাতের কথা ৫৪:৩৭ আয়াতের, আর ভোরের আগে বেরিয়ে পড়ার কথা ৫৪:৩৪ আয়াতের। দুটোরই আলাদা পাতা আছে। এরপর এ আয়াতের শব্দগুলো ধরা হবে ক্রমানুসারে। প্রথমে সেই ক্রিয়া, যা শাস্তিকে ভোরের সঙ্গে হাজির করে। তারপর সময়ের শব্দটি। তারপর তাফসীরকারদের মতে শাস্তিটা কী ছিল। শেষে মুসতাকির বিশেষণটি, যা নিয়ে তাঁরা সবচেয়ে বেশি কথা বলেছেন, মতভেদও সবচেয়ে বেশি সেখানেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verb Built From Morning",
          "bn": "সকাল থেকে গড়া ক্রিয়া"
        },
        "p": [
          {
            "en": "Sabbahahum is formed from the root of subh, morning. Al-Baghawi glosses it as ja'ahum waqt as-subh, it came to them at the time of morning, and al-Muyassar says almost the same, ja'ahum waqt as-sabah. At-Tabari restates the clause in the passive: the people of Lut were come upon in the morning, subbiha qawmu Lut. The verb does more than give a time. It says that the thing arrived with the morning, and was already there when their day began.",
            "bn": "সাব্বাহাহুম ক্রিয়াটি এসেছে সুবহ, অর্থাৎ সকাল শব্দের মূল থেকে। বাগাভী এর ব্যাখ্যা দেন জাআহুম ওয়াকতাস সুবহ: সকালের সময়ে তা তাদের কাছে এলো। মুয়াসসারও প্রায় একই কথা বলে: জাআহুম ওয়াকতাস সাবাহ। তাবারী বাক্যটিকে কর্মবাচ্যে ঘুরিয়ে বলেন: সুব্বিহা কাওমু লূত, লূতের জাতির উপর সকালবেলা তা নেমে এলো। ক্রিয়াটি কেবল সময় জানায় না। জানায় যে জিনিসটা সকালের সঙ্গে সঙ্গেই এসে পৌঁছেছিল, তাদের দিন শুরু হওয়ার সময় সেটি আগে থেকেই হাজির।"
          },
          {
            "en": "Notice which word is the subject. In the Arabic, what arrives is 'adhabun, a punishment; the people are only the object, the pronoun hum attached to the verb. They do not go out to meet their morning. It comes to them. The word order holds the subject back as well: the verb, the people and the hour come first, and the punishment is named only in the fourth word, with its description last.",
            "bn": "কর্তা কোন শব্দটি, সেদিকে খেয়াল করুন। আরবিতে যে এসে পৌঁছায় সে হলো আযাবুন, অর্থাৎ শাস্তি। লোকেরা কেবল কর্ম, ক্রিয়ার সঙ্গে জোড়া সর্বনাম হুম। তারা নিজেরা তাদের ভোরের দিকে এগিয়ে যায়নি। ভোরই তাদের কাছে এসেছে। শব্দের ক্রমও কর্তাকে পিছিয়ে রাখে। প্রথমে ক্রিয়া, তারপর লোকেরা, তারপর সময়। শাস্তির নাম আসে চতুর্থ শব্দে, আর তার বিশেষণ একেবারে শেষে।"
          }
        ]
      },
      {
        "h": {
          "en": "Bukra, at the Rising Dawn",
          "bn": "বুকরা: ফজর ফোটার ক্ষণে"
        },
        "p": [
          {
            "en": "Bukratan narrows the hour. At-Tabari says it is mentioned, dhukira, that this was at the rising of the dawn, 'inda tulu' al-fajr, and he gives the same words from Sufyan with a chain. Al-Baghawi and al-Muyassar, as above, speak only of the time of morning. Al-Qurtubi adds a note of grammar: bukra here is indefinite, nakira, and that is why it takes the full ending, bukratan, in the recitation. None of them names a day or a season.",
            "bn": "বুকরাতান শব্দটি সময়কে আরও সরু করে আনে। তাবারী বলেন, উল্লেখ আছে (যুকিরা) যে এটি ঘটেছিল ফজর উদয়ের সময়, ইনদা তুলূইল ফাজর। সুফিয়ান থেকেও তিনি সনদসহ হুবহু এ কথাই আনেন। বাগাভী আর মুয়াসসার, আগেই যেমন দেখা গেল, শুধু সকালের সময়ের কথা বলেন। কুরতুবী ব্যাকরণের একটি টীকা যোগ করেন: এখানে বুকরা অনির্দিষ্ট, নাকিরা, তাই তিলাওয়াতে শব্দটি পূর্ণ সমাপ্তিসহ বুকরাতান পড়া হয়। তাঁদের কেউই কোনো দিন বা ঋতুর নাম বলেন না।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari's report, ties this morning to the night before it: then the morning came upon them after this, meaning after Allah had blotted out their eyes. In his reading the blinding of 54:37 and the punishment of 54:38 belong to a single night and the morning that followed it. Elsewhere the Qur'an gives the hour in the words of the messengers to Lut (AS) in 11:81: their appointment is the morning; is not the morning near?",
            "bn": "তাবারীর বর্ণনায় ইবন যায়দ এ ভোরকে তার আগের রাতের সঙ্গে জুড়ে দেন: এরপর সকাল তাদের উপর এসে পড়ল, অর্থাৎ আল্লাহ তাদের চোখ মুছে দেওয়ার পরে। তাঁর পাঠে ৫৪:৩৭ আয়াতের অন্ধ করে দেওয়া আর ৫৪:৩৮ আয়াতের শাস্তি একই রাত আর তার পরের ভোরের ঘটনা। কুরআনের অন্য জায়গায় সময়টা এসেছে লূত (আঃ)-এর কাছে আসা বার্তাবাহকদের মুখে, ১১:৮১ আয়াতে: সকাল হলো তাদের নির্ধারিত সময়, সকাল কি নিকটবর্তী নয়?"
          },
          {
            "en": "Surat al-Hijr tells the same end with its own word for the time, mushriqin, at sunrise, in 15:73, followed by the overturning and the stones in 15:74. The commentary fetched for this verse does not set that word beside bukra or Sufyan's rising of the dawn, and this article does not try to measure the time between them. What the passages share is plain enough: the punishment came with the start of a day, at the hour when a town wakes.",
            "bn": "সূরা আল-হিজর একই পরিণতির কথা বলে সময়ের নিজস্ব শব্দ দিয়ে। ১৫:৭৩ আয়াতে শব্দটি মুশরিকীন, সূর্যোদয়ের সময়। তারপর ১৫:৭৪ আয়াতে আসে জনপদ উল্টে দেওয়া আর পাথর বর্ষণের কথা। এ আয়াতের জন্য যে তাফসীরগুলো আনা হয়েছে, সেগুলো এ শব্দকে বুকরা বা সুফিয়ানের ফজর উদয়ের পাশে রেখে মেলায় না। এ লেখাও দুটোর মাঝের সময় মাপতে যাবে না। দুই জায়গার মিলটা অবশ্য স্পষ্ট: শাস্তি এসেছিল দিনের শুরুতে, যখন একটা জনপদ ঘুম থেকে জাগে।"
          }
        ]
      },
      {
        "h": {
          "en": "Overturned, Then Pelted",
          "bn": "উল্টে দেওয়া, তারপর পাথর"
        },
        "p": [
          {
            "en": "The verse says only 'adhab, a punishment, and leaves its form to the verses around it. At-Tabari spells it out: the overturning of the land with them in it, the making of its highest part its lowest, and then following them with stones of sijjil, mandud, set in layers. Sufyan, in his report on this verse, says of the punishment: stones they were pelted with. So at-Tabari names two things, in order, and Sufyan names the stones alone.",
            "bn": "আয়াত শুধু বলে আযাব, শাস্তি। তার রূপ কেমন ছিল, তা ছেড়ে দেয় আশপাশের আয়াতের উপর। তাবারী খুলে বলেন: তাদেরসহ ভূমিকে উল্টে দেওয়া, তার উপরের অংশকে নিচে নিয়ে যাওয়া, তারপর সিজ্জীলের পাথর দিয়ে তাদের পিছু নেওয়া, মানদূদ, অর্থাৎ স্তরে স্তরে সাজানো। এ আয়াত প্রসঙ্গে সুফিয়ানের বর্ণনায় শাস্তির কথা এভাবে: পাথর, যা তাদের দিকে ছোড়া হয়েছিল। তাহলে তাবারী দুটি জিনিসের কথা বলেন, ক্রম মেনে। আর সুফিয়ান বলেন শুধু পাথরের কথা।"
          },
          {
            "en": "The later commentators keep the same two elements but arrange them differently. Al-Muyassar names the stoning first and then the overturning of their towns, making their highest part their lowest, joined by a plain and, with no order stated. Al-Qurtubi names only the overturning: their town turned over upon them, its highest part made its lowest. As-Sa'di mentions both, in the same sequence as at-Tabari: Allah turned their dwellings over upon them, made their lowest part their highest, and followed them with stones of sijjil.",
            "bn": "পরের তাফসীরকারেরা একই দুটি উপাদান রাখেন, তবে সাজান ভিন্নভাবে। মুয়াসসার আগে বলে পাথর মারার কথা, তারপর তাদের জনপদগুলো উল্টে দেওয়া আর উপরকে নিচে করে দেওয়ার কথা। দুটোকে জোড়ে সাধারণ 'এবং' দিয়ে, কোনটা আগে কোনটা পরে তা বলে না। কুরতুবী বলেন শুধু উল্টে দেওয়ার কথা: তাদের জনপদ তাদের উপরেই উল্টে দেওয়া হলো, উপরের অংশ হলো নিচের অংশ। সা'দী দুটোরই উল্লেখ করেন, তাবারীর মতো একই ক্রমে: আল্লাহ তাদের উপর তাদের বসতি উল্টে দিলেন, নিচকে করলেন উপর, আর সিজ্জীলের পাথর দিয়ে তাদের পিছু নিলেন।"
          },
          {
            "en": "As-Sa'di's wording leans on other verses. His stones of sijjil mandud echo 11:82, his marked with your Lord echoes 11:83, and his for the transgressors, lil-musrifin, echoes 51:34. He then turns to the other side of the story: Allah saved Lut and his family from the great distress, as a reward for their gratitude to their Lord and their worship of Him alone, with no partner. That rescue is the subject of 54:34 and 54:35, and is left to those verses here.",
            "bn": "সা'দীর ভাষা অন্য আয়াতের উপর ভর করে আছে। তাঁর 'সিজ্জীলের স্তরে স্তরে সাজানো পাথর' কথাটি ১১:৮২ আয়াতের প্রতিধ্বনি। 'তোমার রবের কাছে চিহ্নিত' এসেছে ১১:৮৩ থেকে। আর 'সীমালঙ্ঘনকারীদের জন্য', লিল-মুসরিফীন, শোনা যায় ৫১:৩৪ আয়াতে। এরপর তিনি কাহিনির অন্য দিকটায় যান: আল্লাহ লূত (আঃ) ও তাঁর পরিবারকে মহাসংকট থেকে উদ্ধার করলেন, রবের প্রতি তাঁদের শোকর আর শরিকহীনভাবে একমাত্র তাঁরই ইবাদতের প্রতিদান হিসেবে। সে উদ্ধারের কথা ৫৪:৩৪ ও ৫৪:৩৫ আয়াতের বিষয়, এখানে তা সেখানেই রেখে দেওয়া হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Settled In Until Jahannam",
          "bn": "জাহান্নাম পর্যন্ত থিতু শাস্তি"
        },
        "p": [
          {
            "en": "Mustaqirr is the word the commentators dwell on, and at-Tabari reads it as settling: istaqarra, that punishment settled in them until the Day of Resurrection, until they meet Allah's greater punishment in Jahannam. He adds that the people of interpretation said the like, and names those who did. Qatada: an abiding punishment came upon them in the morning; it settled with them into the fire of Jahannam. Sufyan's gloss is a single word: istaqarra, it settled.",
            "bn": "মুসতাকির শব্দটিতেই তাফসীরকারেরা সবচেয়ে বেশি থেমেছেন। তাবারী একে পড়েন থিতু হয়ে বসা অর্থে, ইসতাকাররা: সে শাস্তি কিয়ামতের দিন পর্যন্ত তাদের মধ্যে থিতু হয়ে থাকল, যতক্ষণ না তারা জাহান্নামে আল্লাহর বড় শাস্তির মুখোমুখি হয়। তিনি যোগ করেন, তাফসীরের আলেমরাও এমনই বলেছেন, আর তাঁদের নামও আনেন। কাতাদা বলেন: সকালে তাদের উপর স্থায়ী শাস্তি এসে পড়ল, তাদের নিয়ে তা থিতু হলো জাহান্নামের আগুন পর্যন্ত। সুফিয়ানের ব্যাখ্যা একটিমাত্র শব্দ: ইসতাকাররা, থিতু হলো।"
          },
          {
            "en": "Ibn Zayd: then the morning came upon them after this, and they are in that punishment until the Day of Resurrection. Al-Muyassar puts the reading in a line: a lasting punishment, da'im, that settled in them until it delivers them to the punishment of the Hereafter. Al-Baghawi has nearly the same words, lasting and settled in them until it delivered them to the punishment of the Hereafter, and al-Qurtubi has them too, with a further word added.",
            "bn": "ইবন যায়দ বলেন: এরপর সকাল তাদের উপর এসে পড়ল, আর কিয়ামতের দিন পর্যন্ত তারা সেই শাস্তির মধ্যেই আছে। মুয়াসসার পুরো পাঠটা এক লাইনে বলে: স্থায়ী শাস্তি, দায়িম, যা তাদের মধ্যে থিতু হয়ে থাকল, যতক্ষণ না তাদের আখিরাতের শাস্তিতে পৌঁছে দেয়। বাগাভীর কথাও প্রায় হুবহু: স্থায়ী, তাদের মধ্যে থিতু হয়ে থেকেছে, শেষে তাদের পৌঁছে দিয়েছে আখিরাতের শাস্তিতে। কুরতুবীও এ কথাই বলেন, সঙ্গে আরও একটি শব্দ জুড়ে দিয়ে।"
          },
          {
            "en": "That added word is 'amm, general: al-Qurtubi calls the punishment lasting and general. Ibn Zayd, in the same report, adds a remark about the people themselves: and all his people were like that. As evidence he cites Lut's question in 11:78, is there not among you a man of reason? The surah has already named the exception, the family of Lut saved before dawn in 54:34, and none of these commentators reopens it.",
            "bn": "জুড়ে দেওয়া শব্দটি হলো আম্ম, অর্থাৎ ব্যাপক। কুরতুবী শাস্তিটিকে বলেন স্থায়ী ও ব্যাপক। ওই একই বর্ণনায় ইবন যায়দ লোকদের নিয়েও একটি মন্তব্য যোগ করেন: তার গোটা জাতিই এমন ছিল। প্রমাণ হিসেবে তিনি আনেন ১১:৭৮ আয়াতে লূত (আঃ)-এর প্রশ্ন: তোমাদের মধ্যে কি একজনও সুবুদ্ধিসম্পন্ন লোক নেই? ব্যতিক্রম কারা, সূরা আগেই বলে দিয়েছে: ৫৪:৩৪ আয়াতে ভোরের আগে উদ্ধার পাওয়া লূতের পরিবার। এ তাফসীরকারদের কেউ সে প্রসঙ্গ আবার খোলেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Inescapable, or Simply True",
          "bn": "অনিবার্য, নাকি কেবল সত্য"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the word from another side. His Arabic commentary says: there is no turning aside for them from it, la mahid lahum 'anhu, and no release for them from it, wa la infikak lahum minhu. His abridged English tafsir gives the same sense: a torment that they had no way of escaping or avoiding. At-Tabari's reading follows the punishment forward, past death; Ibn Kathir's looks at the people inside it.",
            "bn": "ইবন কাসীর শব্দটিকে পড়েন অন্য দিক থেকে। তাঁর আরবি তাফসীরে আছে: লা মাহীদা লাহুম আনহু, তা থেকে সরে যাওয়ার কোনো পথ তাদের নেই, ওয়া লা ইনফিকাকা লাহুম মিনহু, তা থেকে ছাড়া পাওয়ারও উপায় নেই। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণেও একই অর্থ: এমন শাস্তি, যা থেকে পালানোর বা এড়ানোর কোনো পথ তাদের ছিল না। তাবারীর পাঠ শাস্তিকে সামনের দিকে, মৃত্যুর ওপারে নিয়ে যায়। ইবন কাসীরের দৃষ্টি শাস্তির ভেতরে আটকে পড়া মানুষদের দিকে।"
          },
          {
            "en": "Al-Baghawi, after giving the majority reading, records another under the word qila, it has been said: 'adhabun haqq, a true punishment. So the fetched commentaries hold three readings. Settled in them until the Hereafter is the one most of them give, from at-Tabari and those he cites to al-Muyassar, al-Baghawi and al-Qurtubi. Inescapable is Ibn Kathir's. True is the reading al-Baghawi reports without naming who held it. The commentaries do not weigh them against each other, and neither does this article.",
            "bn": "বাগাভী অধিকাংশের পাঠটি দেওয়ার পর কীলা, অর্থাৎ 'বলা হয়েছে' কথাটি দিয়ে আরেকটি পাঠ উল্লেখ করেন: আযাবুন হাক্ক, সত্য শাস্তি। তাহলে আনা তাফসীরগুলোতে পাঠ তিনটি। আখিরাত পর্যন্ত তাদের মধ্যে থিতু থাকা, এটিই অধিকাংশের পাঠ: তাবারী ও তাঁর উদ্ধৃত আলেমরা থেকে শুরু করে মুয়াসসার, বাগাভী আর কুরতুবী। অনিবার্য, এটি ইবন কাসীরের পাঠ। আর সত্য, এ পাঠটি বাগাভী উল্লেখ করেন, কিন্তু কার মত তা বলেন না। তাফসীরগুলো এ তিনটিকে একটার বিপরীতে আরেকটাকে মেপে দেখে না, এ লেখাও দেখবে না।"
          },
          {
            "en": "The word itself returns from the surah's opening. In 54:3 those who denied followed their desires, and the verse answers: wa kullu amrin mustaqirr, rendered in the translation used here as for every matter is a time of settlement. The commentaries fetched for 54:38 do not link the two verses, so the link is offered only as something a reader can notice: the word comes first as a general statement, then in a town's morning.",
            "bn": "শব্দটি আসলে সূরার শুরু থেকেই ফিরে এসেছে। ৫৪:৩ আয়াতে অস্বীকারকারীরা নিজেদের খেয়ালখুশির পেছনে চলেছিল, আর আয়াত জবাব দেয়: ওয়া কুল্লু আমরিম মুসতাকির, প্রতিটি বিষয়েরই একটা নির্দিষ্ট সময় আছে। ৫৪:৩৮ আয়াতের জন্য আনা তাফসীরগুলো দুই আয়াতকে মেলায় না। তাই সংযোগটা এখানে রাখা হলো শুধু এমন কিছু হিসেবে, যা পাঠক নিজেই খেয়াল করতে পারেন: শব্দটি প্রথমে আসে সাধারণ ঘোষণা হিসেবে, তারপর একটা জনপদের ভোরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Explanations, Not Narrations",
          "bn": "ব্যাখ্যা আছে, বর্ণনা নেই"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith of the Prophet ﷺ to it, and none gives a cause of revelation for it. The reports at-Tabari brings, from Qatada, Ibn Zayd and Sufyan, are their own explanations of the words, not narrations from the Prophet ﷺ, and they are presented here as explanations. That is the whole of what the sources supply on the wording of the verse, and this article keeps to it.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো আনা হয়েছে, তার কোনোটিই নবী ﷺ-এর কোনো হাদীস এর সঙ্গে যুক্ত করে না। নাযিলের কোনো প্রেক্ষাপটও কেউ উল্লেখ করে না। তাবারী কাতাদা, ইবন যায়দ ও সুফিয়ান থেকে যে বর্ণনাগুলো আনেন, সেগুলো শব্দের ব্যাখ্যায় তাঁদের নিজেদের কথা, নবী ﷺ থেকে বর্ণিত কিছু নয়। এখানেও সেগুলো ব্যাখ্যা হিসেবেই রাখা হয়েছে। আয়াতের শব্দ নিয়ে উৎসগুলো যা দেয়, তা এটুকুই, আর এ লেখা তার বাইরে যায় না।"
          },
          {
            "en": "Ibn Kathir's abridged English commentary treats 54:33 to 54:40 as a single passage and tells the night before the morning at length: the guests, the crowd at the door, the blinding. Those details belong to 54:37, whose page already reports them, and his account of the overturning is reported on the page for 54:34. For 54:38 itself he gives one sentence, the gloss on mustaqirr quoted above, and that is all that is taken from him here.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ৫৪:৩৩ থেকে ৫৪:৪০ পর্যন্ত আয়াতগুলোকে একটিমাত্র অংশ হিসেবে ধরে, আর ভোরের আগের রাতটার কথা বিস্তারিত বলে: মেহমানরা, দরজায় ভিড়, অন্ধ করে দেওয়া। এসব বিবরণ ৫৪:৩৭ আয়াতের, যার পাতায় এগুলো আগেই এসেছে। জনপদ উল্টে দেওয়ার যে বর্ণনা তিনি দেন, তা আছে ৫৪:৩৪ আয়াতের পাতায়। খোদ ৫৪:৩৮ আয়াতের জন্য তিনি দেন একটিমাত্র বাক্য, মুসতাকিরের সেই ব্যাখ্যা, যা উপরে উদ্ধৃত হয়েছে। তাঁর কাছ থেকে এখানে নেওয়া হয়েছে কেবল ততটুকুই।"
          }
        ]
      },
      {
        "h": {
          "en": "Judged Then, Licensing Nothing Now",
          "bn": "সেদিনের বিচার, আজকের ছাড়পত্র নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what happened to the people of Lut, a community of the past, judged by Allah through a punishment He sent, and the surah reports it as His act. Lut's wife was among those it struck, as 11:81 foretold, and the verse names no other person. It licenses nothing against any living person or community: no act of harm, no contempt, and no verdict passed by anyone on anyone today.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে লূতের জাতির কী হয়েছিল। তারা অতীতের এক সম্প্রদায়, যাদের বিচার আল্লাহ নিজে করেছেন তাঁর পাঠানো শাস্তি দিয়ে, আর সূরা এটিকে তাঁরই কাজ হিসেবে বলে। লূতের স্ত্রীও ছিল তাদের মধ্যে, যাদের উপর শাস্তি নেমেছিল, যেমনটি ১১:৮১ আয়াতে আগেই বলা হয়েছিল। আয়াত আর কারও নাম নেয় না। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না: কোনো ক্ষতি করার নয়, কোনো অবজ্ঞার নয়, কারও উপর কারও রায় দেওয়ারও নয়।"
          },
          {
            "en": "Lut (AS) appears in this passage warning his people of Allah's seizing, in 54:36, and rescued with his family before dawn, in 54:34. Nothing in the verse or its commentary lays any fault on him. The reader's share in the story is to take its warning as addressed to oneself, not as a stick to hold over others.",
            "bn": "এ অংশে লূত (আঃ)-কে দেখা যায় দুইভাবে। ৫৪:৩৬ আয়াতে তিনি নিজের জাতিকে আল্লাহর পাকড়াও সম্পর্কে সতর্ক করছেন। ৫৪:৩৪ আয়াতে তিনি পরিবারসহ ভোরের আগে উদ্ধার পাচ্ছেন। আয়াতে বা তার তাফসীরে কোথাও তাঁর উপর কোনো দোষ চাপানো হয়নি। পাঠকের ভাগে কাহিনির শিক্ষা হলো সতর্কবাণীকে নিজের প্রতি বলা কথা হিসেবে নেওয়া, অন্যের মাথার উপর তোলা লাঠি হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Answering Before the Morning",
          "bn": "ভোর আসার আগেই সাড়া"
        },
        "p": [
          {
            "en": "The verse that follows repeats the words of the night before, so taste My punishment and My warnings, in 54:39. Then comes the refrain of 54:40, the Qur'an made easy for remembrance and the question whether anyone will take heed, and 54:42 will tell the seizing of Pharaoh's people in its own words. Between these, the morning of 54:38 stands as the moment a long-disputed warning stopped being disputed and became something that settled.",
            "bn": "পরের আয়াত, ৫৪:৩৯, আগের রাতের কথাটাই আবার বলে: আমার শাস্তি ও সতর্কবাণীর স্বাদ গ্রহণ কর। তারপর আসে ৫৪:৪০ আয়াতের বারবার ফিরে আসা বাক্য: কুরআনকে উপদেশ গ্রহণের জন্য সহজ করা হয়েছে, উপদেশ নেওয়ার কেউ আছে কি? আর ৫৪:৪২ আয়াত নিজের ভাষায় বলবে ফেরাউন গোষ্ঠীকে পাকড়াও করার কথা। এদের মাঝখানে ৫৪:৩৮ আয়াতের ভোর সেই মুহূর্ত, যখন দীর্ঘদিনের তর্কের বিষয় সতর্কবাণী আর তর্কের বিষয় থাকল না, হয়ে গেল থিতু হয়ে বসা বাস্তবতা।"
          },
          {
            "en": "For a reader today, the lesson lies in mustaqirr as most of the commentators read it. A punishment that settles and stays, until it hands its people on to the Hereafter, says that the end of a life in this world is not the end of its account. The time to answer a warning is the night before, while turning back is still open. Each of us has a morning appointed, and the question is what it will find.",
            "bn": "আজকের পাঠকের জন্য শিক্ষাটা লুকিয়ে আছে মুসতাকির শব্দে, অধিকাংশ তাফসীরকার যেভাবে পড়েছেন সেভাবে। যে শাস্তি থিতু হয়ে থেকে যায়, শেষে মানুষদের আখিরাতের হাতে তুলে দেয়, তা জানিয়ে দেয়: দুনিয়ার জীবন শেষ হওয়া মানেই হিসাব শেষ হওয়া নয়। সতর্কবাণীর জবাব দেওয়ার সময় আগের রাতটাই, যতক্ষণ তওবার পথ খোলা। আমাদের প্রত্যেকের জন্য একটা ভোর নির্ধারিত আছে। প্রশ্ন শুধু, সে ভোর আমাদের কী অবস্থায় পাবে।"
          }
        ]
      }
    ]
  },
  "54:40": {
    "sections": [
      {
        "h": {
          "en": "After the Night of Guests",
          "bn": "মেহমানদের রাতের পরে"
        },
        "p": [
          {
            "en": "This is the fourth and last time Surah al-Qamar sounds its refrain, and the place where it falls is worth reading slowly. Just before it, 54:33 to 54:39 tell of the people of Lut (AS). In 54:36 he had warned them of Our seizing, fa-tamaraw bin-nudhur: and they disputed the warnings. Ibn Kathir's abridged English commentary puts it plainly: they did not heed the warning, nor listen to Lut, but doubted and disputed it. Then 54:37 and 54:39 both end with the same words: so taste My punishment and My warnings.",
            "bn": "সূরা আল-কামারের ধ্রুবপদটি এখানে চতুর্থ ও শেষবারের মতো বাজে। কোথায় বাজে, সেটা ধীরে পড়ার মতো। ঠিক আগে ৫৪:৩৩ থেকে ৫৪:৩৯ আয়াতে আছে লূত (আঃ)-এর জাতির কাহিনি। ৫৪:৩৬ আয়াত বলছে, তিনি তাদেরকে আমার কঠোর পাকড়াও সম্পর্কে সতর্ক করেছিলেন, ফা-তামারাও বিন-নুযুর: কিন্তু তারা সতর্কবাণী নিয়ে বিতর্ক করল। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর সোজা কথায় বলে, তারা সতর্কবাণীতে কান দেয়নি, লূতের কথাও শোনেনি, বরং তাতে সন্দেহ আর তর্ক করেছে। এরপর ৫৪:৩৭ ও ৫৪:৩৯ আয়াত শেষ হয় একই কথায়: অতএব আমার আযাব ও আমার সতর্কবাণীর স্বাদ নাও।"
          },
          {
            "en": "Into that silence the refrain speaks: and We have certainly made the Qur'an easy for remembrance, so is there anyone who will take heed? Set beside 54:36, the contrast is sharp. Those people argued with the warnings sent to them; this Book is offered to whoever might take heed of its warnings. Straight after, 54:41 and 54:42 turn to Pharaoh's people, to whom the warnings also came and who denied all Our signs. Then 54:43 addresses the hearers directly: are your disbelievers better than those?",
            "bn": "সেই নীরবতার মধ্যে ধ্রুবপদটি কথা বলে ওঠে: আমি কুরআনকে উপদেশ গ্রহণের জন্য সহজ করে দিয়েছি, উপদেশ নেওয়ার কেউ আছে কি? ৫৪:৩৬ আয়াতের পাশে রাখলে বৈপরীত্যটা চোখে পড়ে। ওই লোকেরা তাদের কাছে আসা সতর্কবাণী নিয়ে তর্ক করেছিল। আর এই কিতাব পেশ করা হচ্ছে তার কাছে, যে এর সতর্কবাণী থেকে শিক্ষা নিতে পারে। এর পরপরই ৫৪:৪১ ও ৫৪:৪২ আয়াত ফেরাউনের লোকদের দিকে ফেরে। তাদের কাছেও সতর্কবাণী এসেছিল, আর তারা আমার সব নিদর্শন অস্বীকার করেছিল। তারপর ৫৪:৪৩ আয়াত সরাসরি শ্রোতাদের জিজ্ঞেস করে: তোমাদের কাফিররা কি ওদের চেয়ে ভালো?"
          },
          {
            "en": "Something needs saying plainly before going further. These verses speak of the people of Lut: a warning disputed, guests demanded, and a punishment that arrived in the morning. They license nothing against any living person or community, and they hand no reader a list of others to condemn. The refrain itself points the other way. Its question is not about that people at all. It is put to whoever is listening, which is why the rest of this article stays with the listener.",
            "bn": "সামনে এগোনোর আগে একটা কথা সোজাসুজি বলে রাখা দরকার। এই আয়াতগুলো লূত (আঃ)-এর জাতির কথা বলে: সতর্কবাণী নিয়ে বিতর্ক, মেহমানদের দাবি, আর ভোরবেলা নেমে আসা আযাব। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াতগুলো দেয় না। কোনো পাঠকের হাতে অন্যদের দোষী সাব্যস্ত করার তালিকাও তুলে দেয় না। ধ্রুবপদটি নিজেই উল্টো দিকে ইশারা করে। এর প্রশ্ন ওই জাতিকে নিয়ে নয়। প্রশ্নটা করা হয়েছে যে শুনছে তাকে। তাই এ লেখার বাকি অংশ শ্রোতার সঙ্গেই থাকবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Line Returns",
          "bn": "বাক্যটি কেন বারবার ফেরে"
        },
        "p": [
          {
            "en": "Al-Qurtubi's commentary on this verse gives a short reason for the repetition: it was repeated in this surah for alerting and for making understood. He then records a fuller explanation, introduced with the words it is said. In this surah, on that view, Allah recounted to this community the reports of earlier nations and the stories of the messengers, how the nations treated them, and how matters ended for both. So in every story and report there was a reminder for the listener, if only he would take heed.",
            "bn": "এই আয়াতের ব্যাখ্যায় কুরতুবীর তাফসীর পুনরাবৃত্তির একটি সংক্ষিপ্ত কারণ দেয়: সতর্ক করা আর বুঝিয়ে দেওয়ার জন্যই এ সূরায় বাক্যটি বারবার এসেছে। এরপর তিনি 'বলা হয়' কথাটি দিয়ে আরেকটু বিস্তারিত ব্যাখ্যা উদ্ধৃত করেন। সেই মত অনুযায়ী, এ সূরায় আল্লাহ এই উম্মতকে আগের জাতিগুলোর খবর আর রাসূলদের কাহিনি শুনিয়েছেন। জাতিগুলো রাসূলদের সঙ্গে কেমন আচরণ করেছিল, আর দুই পক্ষের পরিণাম কী হয়েছিল, তাও শুনিয়েছেন। ফলে প্রতিটি কাহিনি আর প্রতিটি খবরে শ্রোতার জন্য উপদেশ ছিল, যদি সে উপদেশ নিত।"
          },
          {
            "en": "The same report explains why the line comes after each story in the form of a question. Hal, in al-Qurtubi's text, is a word of asking that calls upon the understanding placed within the hearers, and makes that understanding a proof against them. It adds that the lam of hal is for laying the matter before them and the ha for drawing a response out. A statement can be received and set aside; a question waits for an answer. Here it waits a fourth time, after the fourth story.",
            "bn": "প্রতিটি কাহিনির পরে বাক্যটি কেন প্রশ্নের আকারে আসে, সে ব্যাখ্যাও ওই একই বর্ণনায় আছে। কুরতুবীর পাঠে 'হাল' প্রশ্নবোধক শব্দ। শ্রোতাদের ভেতরে যে বোধশক্তি বসিয়ে দেওয়া হয়েছে, এ শব্দ সেই বোধকে ডেকে আনে, আর সেই বোধকেই তাদের বিরুদ্ধে প্রমাণ বানিয়ে দেয়। সেখানে আরও বলা হয়েছে, 'হাল'-এর লাম বিষয়টা তাদের সামনে মেলে ধরার জন্য, আর হা তাদের কাছ থেকে জবাব বের করে আনার জন্য। কোনো বিবৃতি শুনে পাশে সরিয়ে রাখা যায়। প্রশ্ন কিন্তু উত্তরের অপেক্ষায় থাকে। চতুর্থ কাহিনির পরে এখানে প্রশ্নটা চতুর্থবার অপেক্ষা করছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Mount Saddled for Travel",
          "bn": "সফরের জন্য তৈরি সওয়ারি"
        },
        "p": [
          {
            "en": "What does yassarna, We made easy, actually claim? Al-Qurtubi's first answer is concrete: We made it easy for memorising, and We help whoever wants to memorise it. On this reading the question that follows becomes: is there anyone seeking to memorise it, so that he may be helped? The help is not abstract. It is promised to a person who sets out to carry the text, and the easing is measured by what such a person finds once he actually tries.",
            "bn": "ইয়াস্‌সারনা, আমি সহজ করেছি, এ কথা আসলে কী দাবি করে? কুরতুবীর প্রথম উত্তর একেবারে বাস্তব: আমি একে মুখস্থ করার জন্য সহজ করেছি, আর যে মুখস্থ করতে চায় তাকে আমি সাহায্য করি। এ ব্যাখ্যায় পরের প্রশ্নটা দাঁড়ায় এমন: একে মুখস্থ করতে চায় এমন কেউ আছে কি, যাতে তাকে সাহায্য করা হয়? এ সাহায্য কোনো বিমূর্ত কথা নয়। সাহায্যের ওয়াদা সেই মানুষের জন্য, যে এ কিতাব বুকে ধারণ করতে রওনা হয়। আর সহজতা কতখানি, তা বোঝা যায় সে সত্যিই চেষ্টা শুরু করলে।"
          },
          {
            "en": "He then allows a second meaning: We have made it ready for remembrance. The sense, he says, comes from the Arab usage yassara naqatahu lis-safar, he made his camel ready for the journey, said when he had saddled it, and yassara farasahu lil-ghazw, he made his horse ready for a campaign, once he had put on its saddle and bridle. He supports it with a line of old verse about rising to a mount with the bridle in hand. The Qur'an, on this reading, is a mount already saddled and waiting.",
            "bn": "এরপর তিনি দ্বিতীয় একটি অর্থের সুযোগ রাখেন: আমি একে স্মরণের জন্য প্রস্তুত করে রেখেছি। তাঁর মতে এ অর্থ এসেছে আরবদের প্রচলিত কথা থেকে। উটের পিঠে গদি চাপিয়ে সফরের জন্য তৈরি করলে বলা হয় ইয়াস্‌সারা নাকাতাহু লিস-সাফার। ঘোড়ায় জিন আর লাগাম পরিয়ে যুদ্ধযাত্রার জন্য তৈরি করলে বলা হয় ইয়াস্‌সারা ফারাসাহু লিল-গাযও। কথাটির সমর্থনে তিনি প্রাচীন এক কবিতার পঙক্তি আনেন, যেখানে কবি লাগাম হাতে সওয়ারির দিকে উঠে যান। এ পাঠে কুরআন যেন জিন পরানো এক সওয়ারি, আরোহীর অপেক্ষায় দাঁড়িয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Wording, Recitation, Meaning",
          "bn": "শব্দ, তিলাওয়াত, অর্থ"
        },
        "p": [
          {
            "en": "Ibn Kathir's gloss widens the easing from the words to their sense: We made its wording easy and its meaning easy, for whoever wants it, so that people may take heed. He supports this with 38:29, a blessed Book We have sent down to you, that they may reflect on its verses and that people of understanding may take heed, and also with 19:97. Then he gathers the early readers. Mujahid said it means We made its reading easy; as-Suddi said, We made its recitation easy on the tongues.",
            "bn": "ইবন কাসীরের ব্যাখ্যা সহজতাকে শব্দ থেকে অর্থ পর্যন্ত টেনে নেয়: যে চায় তার জন্য আমি এর শব্দ সহজ করেছি, এর অর্থও সহজ করেছি, যাতে মানুষ উপদেশ নেয়। এর সমর্থনে তিনি আনেন ৩৮:২৯ আয়াত: এক বরকতময় কিতাব, যা আমি তোমার প্রতি নাজিল করেছি, যাতে তারা এর আয়াতগুলো নিয়ে চিন্তা করে আর বোধসম্পন্নরা উপদেশ গ্রহণ করে। সঙ্গে আনেন ১৯:৯৭ আয়াতও। তারপর তিনি পূর্বসূরিদের কথা জড়ো করেন। মুজাহিদ বলেছেন, এর মানে আমি এর পড়া সহজ করেছি। সুদ্দী বলেছেন, আমি জিহ্বায় এর তিলাওয়াত সহজ করেছি।"
          },
          {
            "en": "Ad-Dahhak reports from Ibn Abbas (RA) a stronger form of the same point: had Allah not made it easy on the tongues of human beings, none of His creation could have spoken the speech of Allah. The Muyassar divides the ease the way Ibn Kathir does, wording for recitation and memorising, meanings for understanding and reflection, for whoever wants to take heed. At-Tabari's short gloss is that Allah made the Qur'an easy for remembrance for whoever wants to take heed by it.",
            "bn": "দাহহাক ইবন আব্বাস (রাঃ) থেকে একই কথার আরও জোরালো রূপ বর্ণনা করেন: আল্লাহ যদি মানুষের জিহ্বায় একে সহজ না করতেন, তবে তাঁর সৃষ্টির কেউই আল্লাহর কালাম উচ্চারণ করতে পারত না। মুয়াসসার সহজতাকে ভাগ করে ইবন কাসীরের মতোই। শব্দ সহজ তিলাওয়াত ও মুখস্থের জন্য, অর্থ সহজ বোঝা ও তাদাব্বুরের জন্য, আর তা তার জন্য, যে উপদেশ নিতে চায়। তাবারীর সংক্ষিপ্ত ব্যাখ্যা হল, যে কুরআন দিয়ে উপদেশ নিতে চায়, তার জন্য আল্লাহ একে স্মরণের উপযোগী করে সহজ করেছেন।"
          },
          {
            "en": "Two emphases sit side by side here, and the sources do not settle between them. Al-Qurtubi's first reading, with Mujahid and as-Suddi as Ibn Kathir reports them, places the ease in memorising, reading and reciting. Ibn Kathir and the Muyassar extend it to the meanings, eased for understanding and reflection. They answer the question easy for what differently, and this article leaves both standing. What they share is a condition. At-Tabari, Ibn Kathir and the Muyassar all say for whoever wants it, and al-Qurtubi's help goes to whoever wants to memorise.",
            "bn": "এখানে দুটি ঝোঁক পাশাপাশি আছে, আর সূত্রগুলো এ দুয়ের মীমাংসা করে দেয় না। কুরতুবীর প্রথম ব্যাখ্যা সহজতাকে রাখে মুখস্থ করা, পড়া আর তিলাওয়াতে। ইবন কাসীর মুজাহিদ ও সুদ্দীর যে কথা এনেছেন, তা-ও একই দিকে। ইবন কাসীর ও মুয়াসসার তা অর্থ পর্যন্ত বাড়িয়ে দেন, বোঝা ও তাদাব্বুরের জন্য সহজ। কীসের জন্য সহজ, এ প্রশ্নের উত্তর তাঁরা আলাদাভাবে দেন। এ লেখা দুটি মতকেই রেখে দিচ্ছে, কোনোটিকে বেছে নিচ্ছে না। তবে একটা শর্তে সবাই এক। তাবারী, ইবন কাসীর ও মুয়াসসার বলেন, যে চায় তার জন্য। আর কুরতুবীর সাহায্যও যায় তার কাছে, যে মুখস্থ করতে চায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Read Without the Page",
          "bn": "পাতা না দেখেই পড়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a report that makes the memorising reading vivid. Sa'id ibn Jubayr said: there is no Book among the Books of Allah that is recited in its entirety from memory except the Qur'an. Someone else, whom al-Qurtubi does not name, adds that this was not so for the Children of Israel. They read the Torah only by looking at it, he says, apart from a handful of named exceptions, Musa (AS) and Harun (AS) among them.",
            "bn": "মুখস্থের ব্যাখ্যাটিকে জীবন্ত করে তোলে কুরতুবীর উদ্ধৃত একটি বর্ণনা। সাঈদ ইবন জুবাইর বলেছেন, আল্লাহর কিতাবগুলোর মধ্যে কুরআন ছাড়া আর কোনো কিতাব নেই, যা পুরোটা মুখস্থ থেকে পড়া হয়। আরেকজন, যাঁর নাম কুরতুবী উল্লেখ করেননি, যোগ করেন যে বনী ইসরাঈলের বেলায় এমনটা ছিল না। তাঁর কথায়, তারা তাওরাত পড়ত কেবল দেখে দেখে। ব্যতিক্রম ছিলেন হাতে গোনা কয়েকজন, যাঁদের নাম তিনি বলেছেন। মূসা (আঃ) ও হারূন (আঃ) তাঁদের মধ্যে আছেন।"
          },
          {
            "en": "Al-Qurtubi then draws the conclusion for this community: Allah made the memorising of His Book easy for it, li-yadhkuru ma fihi, so that they would remember what is in it. The purpose clause matters. Memory is not the goal in his sentence but the means; the text is carried inside so that what it says stays present. A person who holds a surah by heart has, on this reading, been handed the material of remembrance, and what remains open is whether he uses it.",
            "bn": "এরপর কুরতুবী এই উম্মতের জন্য সিদ্ধান্ত টানেন: আল্লাহ এ উম্মতের জন্য তাঁর কিতাব মুখস্থ করা সহজ করেছেন, লি-ইয়াযকুরূ মা ফীহি, যাতে তারা এর ভেতরের কথাগুলো স্মরণ রাখে। উদ্দেশ্যের এই অংশটুকুই আসল। তাঁর বাক্যে মুখস্থ লক্ষ্য নয়, মাধ্যম। কিতাবটি ভেতরে বহন করা হয়, যাতে এর কথাগুলো সবসময় সামনে থাকে। এ পাঠ অনুযায়ী, যার একটি সূরা মুখস্থ, তার হাতে স্মরণের উপকরণ তুলে দেওয়া হয়েছে। বাকি প্রশ্ন শুধু এটুকু: সে তা কাজে লাগায় কি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Remembrance That Settles In",
          "bn": "স্মরণ যখন স্বভাবে বসে যায়"
        },
        "p": [
          {
            "en": "The same sentence of al-Qurtubi's carries a remark on the shape of the remembering. To remember what is in it, he says, means yafta'ilu adh-dhikr: they take on remembrance in the pattern called ifti'al. And ifti'al, he explains, is that the thing takes effect in them until it becomes like their very self, like something built into their make-up. On his account the remembering asked for here is not a visit paid to a text now and then. It is remembrance that has settled in and stays.",
            "bn": "কুরতুবীর ওই একই বাক্যে স্মরণের ধরন নিয়েও একটি কথা আছে। তাঁর মতে, এর ভেতরের কথা স্মরণ রাখার মানে ইয়াফতাইলুয-যিকর, অর্থাৎ ইফতিআল ছাঁচে স্মরণকে নিজের মধ্যে ধারণ করা। আর ইফতিআলের ব্যাখ্যা তিনি দেন এভাবে: জিনিসটা তাদের ভেতরে এমনভাবে কাজ করে যে শেষে তা তাদের সত্তার মতো হয়ে যায়, যেন তাদের গড়নের ভেতরেই গাঁথা। তাঁর বিবরণে এখানে যে স্মরণ চাওয়া হচ্ছে, তা মাঝেমধ্যে কিতাবের কাছে একবার ঘুরে আসা নয়। এ সেই স্মরণ, যা ভেতরে বসে গেছে এবং থেকে যায়।"
          },
          {
            "en": "Set that beside al-Qurtubi's gloss on fa-hal min muddakir itself, which is brief: a reader who recites it. The two remarks belong together. The person being asked for is someone who reads, and the reading is meant to sink in until remembering is no longer an effort but a trait. That is a demanding picture of an easy thing. The ease lies in the access; the change in the person is what the access was opened for, and it comes by staying with the text.",
            "bn": "এবার এর পাশে রাখুন ফা-হাল মিম মুদ্দাকির অংশের কুরতুবীর ব্যাখ্যা, যা খুবই সংক্ষিপ্ত: এমন পাঠক, যে এটি পড়ে। দুটি কথা একসঙ্গে মিলিয়ে পড়ার মতো। যাকে খোঁজা হচ্ছে, সে পড়ে। আর সেই পড়া ভেতরে এমনভাবে বসে যাওয়ার কথা, যাতে স্মরণ আর কষ্ট করে করতে না হয়, স্বভাব হয়ে যায়। সহজ একটা জিনিসের এ এক কঠিন ছবি। সহজতা হল নাগাল পাওয়ায়। আর মানুষটির বদলে যাওয়াই সেই উদ্দেশ্য, যার জন্য নাগাল খুলে দেওয়া হয়েছে। সে বদল আসে কিতাবের সঙ্গে লেগে থাকলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is Being Sought",
          "bn": "কাকে খোঁজা হচ্ছে"
        },
        "p": [
          {
            "en": "The commentaries consulted for this verse fill in the muddakir in noticeably different ways. Ibn Kathir: anyone who takes heed by this Qur'an, whose memorising and meaning Allah has made easy. Muhammad ibn Ka'b al-Qurazi, whom he quotes: anyone restrained from acts of disobedience? At-Tabari: anyone who takes admonition and draws the lesson, so that it restrains him from what Allah forbade him, towards what He commanded and permitted. The Muyassar: anyone who takes admonition from it. Al-Qurtubi: a reader who recites it.",
            "bn": "এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলো মুদ্দাকিরকে বেশ আলাদা আলাদা ভাবে চেনায়। ইবন কাসীর: এমন কেউ, যে এই কুরআন থেকে উপদেশ নেয়, যার মুখস্থ ও অর্থ আল্লাহ সহজ করেছেন। তাঁর উদ্ধৃত মুহাম্মাদ ইবন কা'ব আল-কুরাযী: গুনাহ থেকে বিরত হওয়ার কেউ আছে কি? তাবারী: এমন কেউ, যে উপদেশ ও শিক্ষা নেয়, ফলে তা তাকে আল্লাহর নিষেধ থেকে ফিরিয়ে তাঁর আদেশ ও অনুমতির দিকে নিয়ে যায়। মুয়াসসার: এমন কেউ, যে এ থেকে উপদেশ নেয়। কুরতুবী: এমন পাঠক, যে এটি পড়ে।"
          },
          {
            "en": "Al-Qurtubi also cites Abu Bakr al-Warraq and Ibn Shawdhab: is there any seeker of good and of knowledge, that he may be helped in it? These are not rival creeds, but the emphasis differs and the difference is real. In al-Qurtubi's own gloss the muddakir is a reciter; for at-Tabari and al-Qurazi he is someone whose conduct changes. Neither side is chosen here. Al-Baghawi's commentary, as consulted for this verse, gives only the verse's wording and no gloss, so he is cited for no reading.",
            "bn": "কুরতুবী আবু বকর আল-ওয়াররাক ও ইবন শাওযাবের কথাও আনেন: কল্যাণ ও জ্ঞানের কোনো অন্বেষী আছে কি, যাতে এতে তাকে সাহায্য করা হয়? এগুলো পরস্পরবিরোধী আকীদা নয়। তবে জোর পড়ে আলাদা জায়গায়, আর পার্থক্যটা সত্যি। কুরতুবীর নিজের ব্যাখ্যায় মুদ্দাকির একজন তিলাওয়াতকারী। তাবারী ও কুরাযীর কাছে সে এমন মানুষ, যার আচরণ বদলে যায়। এখানে কোনো পক্ষ বেছে নেওয়া হচ্ছে না। এ আয়াতের জন্য সংগ্রহ করা বাগাভীর তাফসীরে শুধু আয়াতের পাঠটুকু আছে, কোনো ব্যাখ্যা নেই। তাই কোনো মতের জন্য তাঁর নাম নেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Seven Ways of Reading",
          "bn": "সাত হরফে পড়া"
        },
        "p": [
          {
            "en": "Ibn Kathir attaches a single hadith here. Part of Allah's easing of recitation, he says, is the Prophet's ﷺ statement that this Qur'an was sent down in seven ahruf, whose chains he says he gave earlier. Al-Bukhari records, as 4991, from Ibn Abbas (RA) that Allah's Messenger ﷺ said: “Gabriel recited the Qur'an to me in one way. Then I requested him (to read it in another way), and continued asking him to recite it in other ways, and he recited it in several ways till he ultimately recited it in seven different ways.”",
            "bn": "ইবন কাসীর এখানে একটিমাত্র হাদিস যুক্ত করেন। তাঁর মতে, আল্লাহ যে তিলাওয়াত সহজ করেছেন, তার একটা অংশ নবী ﷺ-এর এই বাণী: এই কুরআন সাতটি হরফে নাজিল হয়েছে। এর সনদগুলো আগেই দিয়েছেন বলে তিনি জানান। বুখারী ৪৯৯১ নম্বরে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেছেন, আল্লাহর রাসূল ﷺ বলেছেন: “জিবরীল আমাকে একটি হরফে কুরআন পড়িয়েছেন। আমি তাঁর কাছে বারবার ফিরে গেলাম। আমি বাড়াতে বলতেই থাকলাম, আর তিনি বাড়াতেই থাকলেন, শেষে তা সাতটি হরফে গিয়ে পৌঁছাল।”"
          },
          {
            "en": "It is in Sahih al-Bukhari, and al-Bukhari's inclusion is its grading; Ibn Kathir gives none here. The exact words Ibn Kathir cites close a longer narration in al-Bukhari, 4992, in which Umar (RA) hears Hisham ibn Hakim (RA) recite Surah al-Furqan differently from him, and both are told it was revealed that way. No commentary consulted for this verse attaches any other hadith to it, including narrations on the reward of reciting the Qur'an, so none is quoted here.",
            "bn": "হাদিসটি সহীহ বুখারীতে আছে, আর বুখারীর সংকলনে স্থান পাওয়াই এর মান। ইবন কাসীর এখানে আলাদা কোনো মান উল্লেখ করেননি। তিনি যে শব্দগুলো উদ্ধৃত করেন, সেগুলো বুখারীর ৪৯৯২ নম্বরের দীর্ঘ এক বর্ণনার শেষ অংশ। সেখানে উমার (রাঃ) শোনেন, হিশাম ইবন হাকীম (রাঃ) সূরা আল-ফুরকান তাঁর চেয়ে ভিন্নভাবে পড়ছেন। পরে দুজনকেই বলা হয়, এভাবেই নাজিল হয়েছে। এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর এর সঙ্গে আর কোনো হাদিস যুক্ত করেনি, কুরআন তিলাওয়াতের সওয়াব নিয়ে বর্ণনাও নয়। তাই এখানে আর কোনো হাদিস উদ্ধৃত হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Answering in Conduct",
          "bn": "উত্তর দেওয়া আমলে"
        },
        "p": [
          {
            "en": "What follows for a reader now? The setting suggests the first thing. The people in 54:36 heard warnings and turned them into an argument. A reader can do something similar with the Qur'an itself, treating its verses as material for debate rather than as warnings addressed to him. At-Tabari's muddakir is the opposite: a person who is turned by what he hears, away from what Allah forbade and towards what He commanded and allowed. That answer is given in conduct, not only in agreement.",
            "bn": "আজকের পাঠকের জন্য এ থেকে কী বেরিয়ে আসে? প্রথম কথাটা প্রেক্ষাপটই বলে দেয়। ৫৪:৩৬ আয়াতের লোকেরা সতর্কবাণী শুনে তা তর্কের বিষয় বানিয়ে ফেলেছিল। পাঠকও কুরআনের সঙ্গে প্রায় একই কাজ করতে পারে। আয়াতগুলোকে নিজের প্রতি সতর্কবাণী না ভেবে বিতর্কের উপকরণ বানিয়ে ফেলতে পারে। তাবারীর মুদ্দাকির ঠিক এর উল্টো। সে এমন মানুষ, যাকে শোনা কথা ঘুরিয়ে দেয়: আল্লাহর নিষেধ থেকে সরিয়ে তাঁর আদেশ ও অনুমতির দিকে। এ উত্তর দেওয়া হয় আমল দিয়ে, শুধু সম্মতি জানিয়ে নয়।"
          },
          {
            "en": "Al-Qurtubi's readings add the rest. The Book is a mount already saddled, and help is promised to whoever sets out to memorise it. Memorising is for remembering what is in it, and remembering, pursued, settles until it becomes part of a person's nature. So the practical steps are modest and lasting: learn a passage, keep it, and let a verse you hold check something you were about to do. The question asked after the fourth story is still waiting for that kind of answer.",
            "bn": "বাকিটা যোগ করে কুরতুবীর ব্যাখ্যাগুলো। কিতাবটি জিন পরানো সওয়ারির মতো তৈরি, আর যে মুখস্থ করতে রওনা হয় তার জন্য সাহায্যের ওয়াদা আছে। মুখস্থ করা হয় ভেতরের কথাগুলো মনে রাখার জন্য। আর স্মরণ লেগে থাকলে ধীরে ধীরে বসে যায়, শেষে মানুষের স্বভাবের অংশ হয়ে যায়। তাই বাস্তব পদক্ষেপগুলো ছোট, কিন্তু টেকসই। একটা অংশ শিখুন, তা ধরে রাখুন। আর যে কাজ করতে যাচ্ছিলেন, মুখস্থ কোনো আয়াত যেন তার আগে আপনাকে একবার থামিয়ে দেয়। চতুর্থ কাহিনির পরের প্রশ্নটা এখনো এমন উত্তরের অপেক্ষায়।"
          }
        ]
      }
    ]
  },
  "54:42": {
    "sections": [
      {
        "h": {
          "en": "Two Verses for Fir'awn's People",
          "bn": "ফেরাউন গোষ্ঠীর জন্য দুই আয়াত"
        },
        "p": [
          {
            "en": "Kadhdhabu bi-ayatina kulliha fa-akhadhnahum akhdha 'azizin muqtadir: they denied Our signs, all of them, so We seized them with the seizure of the Mighty, the Able. In Arabic it is seven words. It completes a story that began in the verse before, 54:41, where warnings came to the people of Fir'awn. These two verses are the whole of Fir'awn's account in Surat al-Qamar, far shorter than the stories of the people of Nuh (AS), of 'Ad, of Thamud and of the people of Lut (AS) that precede it.",
            "bn": "কাযযাবূ বিআয়াতিনা কুল্লিহা ফাআখাযনাহুম আখযা আযীযিম মুকতাদির: তারা আমার সব নিদর্শনকে মিথ্যা বলেছিল, তাই আমি তাদের ধরলাম মহাপরাক্রমশালী, সর্বক্ষমতাবানের পাকড়াওয়ে। আরবিতে মাত্র সাতটি শব্দ। কাহিনির শুরু আগের আয়াতে, ৫৪:৪১-এ, যেখানে বলা হয়েছে ফেরাউন গোষ্ঠীর কাছে সতর্কবাণী এসেছিল। সূরা কামারে ফেরাউনের কাহিনি বলতে এই দুই আয়াতই। এর আগে এসেছে নূহ (আঃ)-এর কওম, আদ, সামূদ আর লূত (আঃ)-এর কওমের কাহিনি। সেগুলোর পাশে এ কাহিনি অনেক ছোট।"
          },
          {
            "en": "The verse moves in two steps, joined by the particle fa, so. First comes what they did: kadhdhabu, they declared false. Then comes what was done to them: fa-akhadhnahum, so We seized them. The speaker is Allah, in the plural of majesty: Our signs, We seized. The halves answer each other. The denial reaches all the signs, and the seizure is described by the full might of Him who seized. Nothing in the verse pauses to explain or to soften. It states the sequence and stops.",
            "bn": "আয়াতটি এগোয় দুই ধাপে, আর ধাপ দুটিকে জুড়ে দিয়েছে ছোট্ট 'ফা', মানে 'তাই'। প্রথমে তারা কী করল: কাযযাবূ, তারা মিথ্যা সাব্যস্ত করল। তারপর তাদের সঙ্গে কী করা হলো: ফাআখাযনাহুম, তাই আমি তাদের ধরলাম। বক্তা আল্লাহ, কথা বলছেন মর্যাদার বহুবচনে: আমার নিদর্শন, আমি ধরলাম। দুই অংশ যেন একে অপরের জবাব। অস্বীকার পৌঁছেছে সব নিদর্শন পর্যন্ত, আর পাকড়াওয়ের পরিচয় এসেছে যিনি ধরেছেন তাঁর পূর্ণ শক্তি দিয়ে। আয়াত কোথাও থেমে ব্যাখ্যা দেয় না, কথাকে নরমও করে না। ঘটনার ক্রমটুকু বলে, তারপর থেমে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Nine Signs, or Every Proof",
          "bn": "নয়টি নিদর্শন, নাকি সব দলিল"
        },
        "p": [
          {
            "en": "What were 'Our signs, all of them'? Al-Baghawi answers briefly: they are the nine signs. Al-Qurtubi names them, nine items in his list: the staff, the hand, the years, the obliteration, the flood, the locusts, the lice, the frogs and the blood. He calls them Our miracles, which point to Our oneness and to the prophethood of Our prophets. On this reading, 'all' gathers a known list, and every sign on it was set before Fir'awn's people and denied in turn.",
            "bn": "'আমার সব নিদর্শন' বলতে কী বোঝানো হয়েছে? বাগাভীর উত্তর সংক্ষিপ্ত: এগুলো সেই নয়টি নিদর্শন। কুরতুবী নাম ধরে ধরে নয়টিই গুনিয়ে দেন: লাঠি, হাত, বছরগুলো, মুছে দেওয়া (তামসা), তুফান, পঙ্গপাল, উকুন, ব্যাঙ আর রক্ত। তিনি এগুলোকে বলেন 'আমার মুজিযা', যা আমার একত্ব আর আমার নবীদের নবুওয়াত প্রমাণ করে। এ পাঠে 'সব' মানে জানা এক তালিকার পুরোটা। তালিকার প্রতিটি নিদর্শন ফেরাউন গোষ্ঠীর সামনে রাখা হয়েছিল, আর প্রতিটিকেই তারা একে একে মিথ্যা বলেছিল।"
          },
          {
            "en": "At-Tabari reads the phrase more widely. In his paraphrase the people of Fir'awn denied Our proofs that came to them from Us, and Our arguments that reached them, that there is no god but Allah alone, all of them. The Muyassar's wording stands between the two: they denied all Our proofs that point to Our oneness and to the prophethood of Our prophets. Nothing in these texts sets the readings against each other. The nine are the signs that al-Baghawi and al-Qurtubi count; at-Tabari's proofs and arguments take in every evidence that reached them.",
            "bn": "তাবারী কথাটা পড়েন আরও বিস্তৃত অর্থে। তাঁর ব্যাখ্যায় ফেরাউন গোষ্ঠী অস্বীকার করেছিল আমার কাছ থেকে তাদের কাছে আসা সব দলিল, আর তাদের কাছে পৌঁছানো সব যুক্তি, যা প্রমাণ করে যে আল্লাহ ছাড়া কোনো ইলাহ নেই, তিনি একা। মুয়াসসারের ভাষা এ দুইয়ের মাঝামাঝি: আমার একত্ব আর আমার নবীদের নবুওয়াতের প্রমাণ বহনকারী সব দলিলই তারা অস্বীকার করেছিল। এ লেখাগুলো পাঠ দুটিকে পরস্পরের বিপক্ষে দাঁড় করায় না। নয়টি হলো সেই নিদর্শন, যা বাগাভী ও কুরতুবী গুনে দেখান। আর তাবারীর দলিল ও যুক্তির মধ্যে ধরা আছে তাদের কাছে পৌঁছানো প্রতিটি প্রমাণ।"
          },
          {
            "en": "Two details in this wording repay attention. Al-Qurtubi and the Muyassar both write 'Our prophets', in the plural, though the story here concerns Musa (AS). Read closely, their phrasing ties these signs to prophethood itself, so that refusing them was more than a quarrel with a single messenger. And the word kulliha, all of them, carries a pronoun that points back to ayat, the signs. Ibn Kathir keeps it in his own paraphrase: they denied them, all of them. Nothing that was given escaped the refusal.",
            "bn": "এ ভাষ্যে দুটি খুঁটিনাটি খেয়াল করার মতো। কুরতুবী ও মুয়াসসার দুজনেই লেখেন 'আমার নবীগণ', বহুবচনে, অথচ এখানে কাহিনি মূসা (আঃ)-এর। মন দিয়ে পড়লে বোঝা যায়, তাঁদের ভাষায় এ নিদর্শনগুলো নবুওয়াতেরই প্রমাণ। তাই সেগুলো ফিরিয়ে দেওয়া কেবল একজন রাসূলের সঙ্গে বিবাদ ছিল না। আর কুল্লিহা, মানে সবগুলো, শব্দের শেষের 'হা' ফিরে গেছে আয়াত, অর্থাৎ নিদর্শন শব্দের দিকে। ইবন কাসীরও নিজের ব্যাখ্যায় শব্দটা রেখে দেন: তারা সেগুলোর সবকটিকে মিথ্যা বলল। যা দেওয়া হয়েছিল, তার কিছুই এই প্রত্যাখ্যানের বাইরে থাকেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Carried the Warnings",
          "bn": "সতর্কবাণী বয়ে এনেছিলেন যাঁরা"
        },
        "p": [
          {
            "en": "Ibn Kathir tells the story from the messengers' side. A Messenger of Allah came to Fir'awn and his people, Musa (AS) and his brother Harun (AS), with good news if they believed and warning if they disbelieved. Allah supported the two of them with great miracles and many signs, and they denied them all. His English abridgement keeps the same order: good news, warning, support, rejection. Read this way, what Fir'awn's people turned down was an offer as well as a threat, and the offer came first.",
            "bn": "ইবন কাসীর কাহিনিটা বলেন রাসূলদের দিক থেকে। ফেরাউন ও তার কওমের কাছে আল্লাহর রাসূল এসেছিলেন, মূসা (আঃ) ও তাঁর ভাই হারূন (আঃ)। ঈমান আনলে সুসংবাদ, কুফরি করলে সতর্কবাণী, এই নিয়ে তাঁরা এসেছিলেন। আল্লাহ তাঁদের দুজনকে শক্তি জুগিয়েছিলেন বড় বড় মুজিযা আর বহু নিদর্শন দিয়ে, আর তারা সবই মিথ্যা বলল। তাঁর ইংরেজি সংক্ষিপ্ত সংস্করণেও একই ক্রম: সুসংবাদ, সতর্কবাণী, সমর্থন, প্রত্যাখ্যান। এভাবে পড়লে ফেরাউন গোষ্ঠী কেবল হুমকি নয়, একটা প্রস্তাবও ফিরিয়ে দিয়েছিল। আর প্রস্তাবটাই এসেছিল আগে।"
          },
          {
            "en": "Al-Qurtubi, within his comment on this verse, also explains the word an-nudhur from the verse before, and records two readings, each introduced with 'it is said'. In the first, the warners were messengers: Yusuf (AS) and his sons came to them, until Musa (AS) came. In the second, an-nudhur is the warning itself. Either way, 54:41 reports that warning reached them, and this verse gives their answer. The verse before is not the subject here; its role is to show that the denial followed a delivery.",
            "bn": "কুরতুবী এ আয়াতের আলোচনার ভেতরেই আগের আয়াতের 'আন-নুযুর' শব্দের ব্যাখ্যা দেন। সেখানে তিনি দুটি মত আনেন, দুটিই 'বলা হয়' দিয়ে শুরু। প্রথম মতে সতর্ককারীরা ছিলেন রাসূল: ইউসুফ (আঃ) ও তাঁর পুত্ররা তাদের কাছে এসেছিলেন, তারপর এলেন মূসা (আঃ)। দ্বিতীয় মতে আন-নুযুর মানে সতর্ক করাটাই। যে মতই ধরা হোক, ৫৪:৪১ জানায় সতর্কবাণী তাদের কাছে পৌঁছেছিল, আর এ আয়াত জানায় তাদের জবাব। আগের আয়াত এখানে আলোচনার বিষয় নয়। তার কাজ শুধু এটুকু দেখানো যে অস্বীকার এসেছিল বার্তা পৌঁছানোর পরে।"
          },
          {
            "en": "As-Sa'di adds a note of scale. Allah, he writes, made them witness lessons that He made no others witness, and they denied the signs of Allah, all of them. On his reading the denial was not for want of evidence. They had been shown more than other peoples were shown. That turns kulliha from a simple count into a measure: the larger the store of signs, the larger the refusal that met it, and the less room was left for any excuse of not having known.",
            "bn": "সা'দী যোগ করেন পরিমাণের একটা ইঙ্গিত। তিনি লেখেন, আল্লাহ তাদের এমন সব শিক্ষণীয় ঘটনা চোখে দেখিয়েছিলেন, যা আর কাউকে দেখাননি, তবু তারা আল্লাহর সব নিদর্শনকে মিথ্যা বলল। তাঁর পাঠে অস্বীকারের কারণ প্রমাণের অভাব ছিল না। অন্য জাতিদের যা দেখানো হয়েছিল, তাদের দেখানো হয়েছিল তার চেয়েও বেশি। এতে কুল্লিহা শব্দটা নিছক গণনা থাকে না, হয়ে ওঠে মাপকাঠি। নিদর্শনের ভাণ্ডার যত বড়, তাকে ফিরিয়ে দেওয়ার দায়ও তত বড়। আর 'জানতাম না' বলার অজুহাতও তত কম।"
          }
        ]
      },
      {
        "h": {
          "en": "Seized in the Seizer's Name",
          "bn": "যিনি ধরেন, তাঁর নামেই পাকড়াও"
        },
        "p": [
          {
            "en": "Fa-akhadhnahum akhdha: so We seized them with a seizing. The verb is followed by its own verbal noun, akhdh, in the accusative. The repetition holds the act in view and then defines it by whose it was: the seizing of 'aziz, mighty, and muqtadir, able. Both words are indefinite in the Arabic, and the translation renders them as descriptions of Allah: Exalted in Might, Perfect in Ability. The verse does not say here how they were seized. It says whose grip it was, and lets that answer every other question.",
            "bn": "ফাআখাযনাহুম আখযা: আমি তাদের পাকড়াও করলাম, এমন পাকড়াও। ক্রিয়ার ঠিক পরে একই শব্দমূল থেকে আবার এসেছে 'আখয', মানে পাকড়াও। এই পুনরাবৃত্তি কাজটাকে চোখের সামনে ধরে রাখে, তারপর বলে দেয় কাজটা কার: আযীয, পরাক্রমশালী, আর মুকতাদির, ক্ষমতাবান, তাঁর পাকড়াও। আরবিতে দুটি শব্দই অনির্দিষ্ট রূপে এসেছে, আর অনুবাদে এগুলো এসেছে আল্লাহর গুণ হিসেবে: মহাপরাক্রমশালী, ক্ষমতাবান। তাদের কীভাবে ধরা হয়েছিল, আয়াত এখানে তা বলে না। বলে, মুঠিটা কার ছিল। বাকি সব প্রশ্নের জবাব ওই কথাতেই।"
          },
          {
            "en": "On 'aziz the commentators agree in substance. At-Tabari paraphrases: We punished them for their disbelief in Allah with the punishment of the Strong, who is not overcome. He adds that the people of interpretation said the like, and reports through his chain to Qatadah that 'aziz here means mighty in His vengeance when He takes vengeance. Al-Qurtubi and al-Baghawi both gloss it with the same phrase, ghalib fi intiqamihi, prevailing in His retribution. The Muyassar says: the punishment of a Mighty who is not overcome.",
            "bn": "আযীয শব্দের অর্থে তাফসীরকারদের মূল কথা এক। তাবারীর ব্যাখ্যা: আল্লাহর সঙ্গে কুফরির কারণে আমি তাদের শাস্তি দিলাম, এমন শক্তিমানের শাস্তি, যাঁকে কেউ হারাতে পারে না। তিনি জানান, তাফসীরবিদরাও এমনই বলেছেন। তারপর নিজের সনদে কাতাদা থেকে বর্ণনা করেন: আযীয মানে, তিনি যখন প্রতিশোধ নেন, তখন প্রতিশোধে পরাক্রমশালী। কুরতুবী ও বাগাভী দুজনেই একই কথায় ব্যাখ্যা দেন: গালিবুন ফী ইনতিকামিহী, প্রতিশোধে তিনি বিজয়ী। মুয়াসসারের ভাষায়: এমন পরাক্রমশালীর শাস্তি, যাঁকে পরাস্ত করা যায় না।"
          },
          {
            "en": "Muqtadir comes from the root q-d-r, the same root that gives qadar in 54:49. At-Tabari explains it as able to do whatever He wills, neither incapable nor weak. Al-Qurtubi: able to do what He intended. Al-Baghawi ties it to the event: able to destroy them, and nothing He wills is beyond Him. The Muyassar repeats 'able to do what He wills'. Between them, the two names answer two questions a listener might ask: could anyone resist Him, and could anything slip from His hand?",
            "bn": "মুকতাদির এসেছে ক-দ-র শব্দমূল থেকে, ৫৪:৪৯ আয়াতের 'কাদার' শব্দও এই মূলেরই। তাবারী এর ব্যাখ্যা দেন: তিনি যা চান তা করতে সক্ষম, অক্ষমও নন, দুর্বলও নন। কুরতুবী: তিনি যা ইচ্ছা করেন তাতে সক্ষম। বাগাভী শব্দটাকে ঘটনার সঙ্গে বেঁধে দেন: তাদের ধ্বংস করতে তিনি সক্ষম, তিনি যা চান তার কিছুই তাঁকে অপারগ করে না। মুয়াসসারও বলে, তিনি যা চান তাতে সক্ষম। দুটি নাম মিলে শ্রোতার মনের দুটি প্রশ্নের জবাব দেয়। কেউ কি তাঁকে ঠেকাতে পারত? কিছু কি তাঁর হাত ফসকে যেতে পারত?"
          }
        ]
      },
      {
        "h": {
          "en": "None Left to Bring Word",
          "bn": "খবর দেওয়ার কেউ রইল না"
        },
        "p": [
          {
            "en": "What the seizure was, the verse leaves to the reader's knowledge of the story. As-Sa'di names it: Allah drowned them in the sea, Fir'awn together with his troops. Al-Baghawi says only that He seized them with punishment, and at-Tabari that He punished them for their disbelief. Ibn Kathir describes the result rather than the means: Allah wiped them out and left of them no one to bring word, no eye and no trace. His English abridgement has: \"He destroyed them all leaving none surviving to tell the story of what happened to them.\"",
            "bn": "পাকড়াওটা আসলে কী ছিল, আয়াত তা ছেড়ে দেয় কাহিনি সম্পর্কে পাঠকের জানাশোনার উপর। সা'দী স্পষ্ট করে বলেন: আল্লাহ তাদের সমুদ্রে ডুবিয়ে দিলেন, ফেরাউনকে আর তার সৈন্যবাহিনীকে। বাগাভী শুধু বলেন, তিনি তাদের শাস্তি দিয়ে ধরলেন, আর তাবারী বলেন, কুফরির কারণে তিনি তাদের শাস্তি দিলেন। ইবন কাসীর উপায়ের চেয়ে পরিণতির কথা বলেন: আল্লাহ তাদের নিশ্চিহ্ন করে দিলেন, খবর দেওয়ার মতো কাউকে রাখলেন না, না কোনো চোখ, না কোনো চিহ্ন। তাঁর ইংরেজি সংক্ষিপ্ত সংস্করণে আছে: তিনি তাদের সবাইকে ধ্বংস করলেন, কী ঘটেছিল তা বলার মতো কেউ বেঁচে রইল না।"
          },
          {
            "en": "At-Tabari's phrase 'for their disbelief' matters for how the verse is read. In his paraphrase the seizure is a consequence, tied to a cause the verse has just named. The fa between the halves carries that link: they denied, so We seized. The verse does not set out the end of Fir'awn's people as a display of power for its own sake. It sets out power answering a refusal that had run through every sign sent, after messengers, warnings and good news had all come first.",
            "bn": "তাবারীর 'কুফরির কারণে' কথাটা আয়াত বোঝার জন্য জরুরি। তাঁর ব্যাখ্যায় পাকড়াও একটা পরিণাম, আর তার কারণ আয়াত এইমাত্র বলে দিয়েছে। দুই অংশের মাঝের 'ফা' সেই বাঁধনটাই বহন করে: তারা মিথ্যা বলল, তাই আমি ধরলাম। ফেরাউন গোষ্ঠীর পরিণতিকে আয়াত নিছক শক্তি দেখানোর ঘটনা হিসেবে হাজির করে না। দেখায়, শক্তি জবাব দিয়েছে এমন প্রত্যাখ্যানের, যা পাঠানো প্রতিটি নিদর্শন ছুঁয়ে গেছে। আর তার আগে রাসূল এসেছেন, সতর্কবাণী এসেছে, সুসংবাদও এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Last in the Line of Stories",
          "bn": "কাহিনির সারিতে সবার শেষে"
        },
        "p": [
          {
            "en": "Set beside the earlier stories, this one is shaped differently. The people of Nuh (AS), 'Ad, Thamud and the people of Lut (AS) are each introduced with the verb kadhdhabat, denied, in 54:9, 54:18, 54:23 and 54:33. Each of those stories carries a returning line about Allah's punishment and warnings, and each closes with the line on the Qur'an made easy for remembrance. The story of Fir'awn's people opens instead with the warnings arriving, in 54:41, and the denial comes second. No returning line follows it.",
            "bn": "আগের কাহিনিগুলোর পাশে রাখলে এটির গড়ন আলাদা। নূহ (আঃ)-এর কওম, আদ, সামূদ আর লূত (আঃ)-এর কওম, প্রত্যেকের কাহিনি শুরু হয়েছে 'কাযযাবাত', অর্থাৎ মিথ্যা বলল, ক্রিয়া দিয়ে: ৫৪:৯, ৫৪:১৮, ৫৪:২৩ ও ৫৪:৩৩ আয়াতে। প্রতিটি কাহিনিতে আল্লাহর শাস্তি ও সতর্কবাণী নিয়ে একটা বারবার ফিরে আসা বাক্য আছে। আর প্রতিটির শেষে আছে উপদেশের জন্য কুরআনকে সহজ করে দেওয়ার কথা। ফেরাউন গোষ্ঠীর কাহিনি শুরু হয় উল্টো দিক থেকে, ৫৪:৪১-এ সতর্কবাণী পৌঁছানো দিয়ে, আর অস্বীকার আসে পরে। এর পরে কোনো ফিরে আসা বাক্য নেই।"
          },
          {
            "en": "What follows instead is a question turned on the listeners: are your disbelievers better than those? That question comes in 54:43. Al-Baghawi marks the turn at the end of his comment on this verse: then He made the people of Mecca afraid, and said. As-Sa'di states the purpose of the whole series: the aim of mentioning these stories is to warn those who denied Muhammad ﷺ. Ibn Kathir's English abridgement heads the next verses 'Advising and Threatening the Quraysh'. This verse is the last link before the address turns to the present.",
            "bn": "তার বদলে আসে শ্রোতাদের দিকে ঘুরিয়ে দেওয়া এক প্রশ্ন: তোমাদের কাফিররা কি ওদের চেয়ে ভালো? প্রশ্নটা আসে ৫৪:৪৩ আয়াতে। বাগাভী এ আয়াতের আলোচনার শেষে মোড়টা চিহ্নিত করেন: তারপর তিনি মক্কাবাসীদের ভয় দেখালেন এবং বললেন। সা'দী গোটা ধারাবাহিকতার উদ্দেশ্য বলে দেন: এসব কাহিনি বলার উদ্দেশ্য, যারা মুহাম্মাদ ﷺ-কে মিথ্যা বলেছিল তাদের সতর্ক করা। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণে পরের আয়াতগুলোর শিরোনাম 'কুরাইশকে উপদেশ ও হুঁশিয়ারি'। অতীতের কাহিনি থেকে কথা বর্তমানের দিকে ঘোরার আগে এ আয়াতই শেষ ধাপ।"
          },
          {
            "en": "A reader may also notice that muqtadir returns once more, as the last word of the surah, in 54:55, where the God-fearing are placed in a seat of truth near a Sovereign who is muqtadir. The same quality that seized Fir'awn's people there honours those who guarded themselves. That verse has its own place, and it is enough here to note the echo: the ability that ends a refusal is the ability that keeps a promise.",
            "bn": "পাঠক আরেকটা জিনিস খেয়াল করতে পারেন। মুকতাদির শব্দটি আবার ফিরে আসে সূরার একেবারে শেষ শব্দ হয়ে, ৫৪:৫৫ আয়াতে। সেখানে মুত্তাকীদের জায়গা সত্যের আসনে, এমন অধিপতির কাছে, যিনি মুকতাদির। যে গুণ ফেরাউন গোষ্ঠীকে পাকড়াও করেছিল, সেই গুণই সেখানে তাকওয়াবান বান্দাদের সম্মান দেয়। সে আয়াতের আলোচনা তার নিজের জায়গায়। এখানে প্রতিধ্বনিটুকু খেয়াল করাই যথেষ্ট: যে ক্ষমতা প্রত্যাখ্যানের ইতি টানে, সেই ক্ষমতাই প্রতিশ্রুতি রক্ষা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Hadith, and a Firm Limit",
          "bn": "হাদীস নেই, সীমা অটল"
        },
        "p": [
          {
            "en": "None of the commentaries read for this verse attaches a hadith to it, and none reports an occasion of revelation for it. The narrations that Ibn Kathir's English abridgement brings in this passage belong to the verses that follow, on the routed gathering and on the Hour, and not to this verse. So the verse is read here as the commentators read it: from its own words, from the story it completes, and from its place in the surah.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর পড়া হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস জুড়ে দেয়নি, আর কোনোটিই এর নাযিলের প্রেক্ষাপট বর্ণনা করেনি। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণে এ অংশে যেসব বর্ণনা এসেছে, সেগুলো পরের আয়াতগুলোর, যেখানে দলের পরাজয় আর কিয়ামতের কথা। এ আয়াতের নয়। তাই আয়াতটিকে এখানে পড়া হয়েছে তাফসীরকারেরা যেভাবে পড়েছেন সেভাবেই: তার নিজের শব্দ থেকে, যে কাহিনি সে শেষ করে তা থেকে, আর সূরায় তার অবস্থান থেকে।"
          },
          {
            "en": "It also needs saying plainly. The verse describes what happened to Fir'awn's people as the text describes it: a denial and a seizure, closed history, judged by Allah. It licenses nothing against any living person or community, whether a people living in Egypt today or anyone a reader happens to dislike. The commentators read it as a warning to those who first heard it, and that is how it reaches each reader now: as a warning to the self before it is anything else.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। ফেরাউন গোষ্ঠীর সঙ্গে যা ঘটেছিল, আয়াত তা বর্ণনা করে ঠিক যেভাবে পাঠে আছে: অস্বীকার আর পাকড়াও, যা শেষ হয়ে যাওয়া ইতিহাস, আর তার বিচার আল্লাহর। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজকের মিসরের কোনো জনগোষ্ঠীর বিরুদ্ধেও না, পাঠকের অপছন্দের কারও বিরুদ্ধেও না। তাফসীরকারেরা আয়াতটিকে পড়েছেন প্রথম শ্রোতাদের জন্য সতর্কবাণী হিসেবে। আজও প্রত্যেক পাঠকের কাছে তা সেভাবেই পৌঁছায়: সবার আগে নিজের জন্য সতর্কবাণী হয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Last Sign Comes",
          "bn": "শেষ নিদর্শন আসার আগেই"
        },
        "p": [
          {
            "en": "For a reader, the verse's most searching word is kulliha. A heart rarely refuses everything at once. It sets aside a reminder because the timing is poor, another because the speaker is disliked, a third because the demand seems too large. Each refusal has its reason. The verse looks only at the total. Al-Qurtubi's list makes that total concrete: nine signs, each a fresh opening, each met the same way. The question for the reader is which of the reminders reaching them today they have learned to explain away.",
            "bn": "পাঠকের জন্য আয়াতের সবচেয়ে গভীর শব্দ কুল্লিহা। মন সাধারণত সবকিছু একসঙ্গে ফিরিয়ে দেয় না। একটা উপদেশ সরিয়ে রাখে, কারণ সময়টা ভালো নয়। আরেকটা সরায়, কারণ বক্তাকে পছন্দ হয় না। তৃতীয়টা সরায়, কারণ দাবিটা অনেক বড় মনে হয়। প্রতিটি প্রত্যাখ্যানের নিজস্ব কারণ থাকে। আয়াত তাকায় কেবল যোগফলের দিকে। কুরতুবীর তালিকা সেই যোগফলকে চোখের সামনে এনে দেয়: নয়টি নিদর্শন, প্রতিটি নতুন সুযোগ, আর প্রতিটির সঙ্গে একই আচরণ। নিজেকে জিজ্ঞেস করুন: আজ যেসব উপদেশ আপনার কাছে পৌঁছাচ্ছে, তার কোনগুলো আপনি ব্যাখ্যা দিয়ে সরিয়ে রাখতে শিখে গেছেন?"
          },
          {
            "en": "The two names close the thought from the other side. Because Allah is 'aziz, no rank, crowd or army stands between Him and what He decrees; because He is muqtadir, a delay is never inability. Ibn Kathir's opening detail completes the picture: the messengers came first with good news. Between that good news and the seizure lay every sign. The practical answer is to treat the first reminder as if it might be the last, and to let 'all of them' describe the signs a reader has accepted.",
            "bn": "দুটি নাম কথাটা শেষ করে অন্য দিক থেকে। আল্লাহ আযীয, তাই কোনো পদ, কোনো ভিড়, কোনো বাহিনী তাঁর ফয়সালার পথে দাঁড়াতে পারে না। তিনি মুকতাদির, তাই দেরি মানে কখনো অক্ষমতা নয়। ইবন কাসীরের শুরুর কথাটা ছবিটা পূর্ণ করে: রাসূলরা প্রথমে এসেছিলেন সুসংবাদ নিয়ে। সেই সুসংবাদ আর পাকড়াওয়ের মাঝে ছিল প্রতিটি নিদর্শন। বাস্তব জবাব তাই এই: প্রথম উপদেশটাকেই ধরুন এমনভাবে, যেন এটাই শেষ। আর 'সবগুলো' শব্দটা হোক সেই নিদর্শনগুলোর বর্ণনা, যা আপনি মেনে নিয়েছেন।"
          }
        ]
      }
    ]
  },
  "54:45": {
    "sections": [
      {
        "h": {
          "en": "A Reply in Four Words",
          "bn": "চার শব্দে দেওয়া উত্তর"
        },
        "p": [
          {
            "en": "Sa-yuhzamu l-jam'u wa-yuwalluna d-dubur: the gathering will be routed, and they will turn their backs. The verse is four Arabic words, and it is a reply. In 54:43 the listeners are asked whether their disbelievers are better than the peoples already destroyed, or whether they hold an immunity in the scriptures. Then 54:44 quotes what they say: nahnu jami'un muntasir, we are a gathering that will prevail. The answer takes up their own word. They called themselves jami', a gathering; the verse says that al-jam', the gathering, will be routed.",
            "bn": "সাইউহজামুল জামউ ওয়া ইউওয়াল্লূনাদ দুবুর: দলটি পরাজিত হবে, আর তারা পিঠ ফিরিয়ে পালাবে। আরবিতে আয়াতটি মাত্র চারটি শব্দের, আর পুরোটাই একটা জবাব। ৫৪:৪৩ আয়াতে শ্রোতাদের জিজ্ঞেস করা হয়েছে, তোমাদের কাফিররা কি আগের ধ্বংস হওয়া জাতিগুলোর চেয়ে ভালো, নাকি আসমানি কিতাবে তোমাদের জন্য কোনো দায়মুক্তি লেখা আছে? এরপর ৫৪:৪৪ আয়াত তাদের মুখের কথা তুলে ধরে: নাহনু জামীউম মুনতাসির, আমরা সংঘবদ্ধ দল, জয় আমাদেরই। জবাবে তাদের নিজেদের শব্দটাই ফিরে আসে। তারা নিজেদের বলেছিল জামী, সংঘবদ্ধ দল। আয়াত বলছে, আল-জাম, ওই দলটিই পরাজিত হবে।"
          },
          {
            "en": "Ibn Kathir explains the reply in one phrase: their unity will be scattered and they will be overcome. In the English abridgement of his commentary, the boast of 54:44 is that they believed they would support each other, and that their great gathering would avail them against anyone who meant them harm. The verse does not argue with the claim of numbers. It names what the numbers will come to: the crowd that counted itself as one body will break apart and turn away.",
            "bn": "ইবন কাসীর জবাবটা একটা বাক্যাংশে খুলে বলেন: তাদের ঐক্য ছত্রভঙ্গ হবে, আর তারা পরাজিত হবে। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে ৫৪:৪৪ আয়াতের বড়াইটা এভাবে ধরা হয়েছে: তারা ভাবত, একে অন্যকে সাহায্য করবে, আর তাদের বিশাল দল যে কারও ক্ষতির চেষ্টা ঠেকিয়ে দেবে। সংখ্যার দাবি নিয়ে আয়াত তর্কে যায় না। সংখ্যাটা শেষে কোথায় গিয়ে দাঁড়াবে, শুধু সেটাই বলে দেয়। যে ভিড় নিজেকে এক দেহ ভেবেছিল, সে ভেঙে ছড়িয়ে পড়বে, আর মুখ ফিরিয়ে পালাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Gathering Is Meant",
          "bn": "কোন দলের কথা বলা হলো"
        },
        "p": [
          {
            "en": "The commentators fetched for this verse agree on who the gathering is. Al-Muyassar names it the gathering of the disbelievers of Makkah, routed before the believers. Al-Qurtubi says the same in a short phrase: the gathering of the disbelievers of Makkah. Al-Baghawi, after recording the readings, adds: meaning the disbelievers of Makkah. Ibn Kathir's abridged English commentary, on 54:43, addresses the idolaters of Quraysh directly. None of the texts consulted here reads the gathering as a general term for every crowd that opposes the truth.",
            "bn": "এ আয়াতের যেসব তাফসীর সংগ্রহ করা হয়েছে, দলটি কারা তা নিয়ে সবাই একমত। মুয়াসসার বলছে, এরা মক্কার কাফিরদের দল, যারা মুমিনদের সামনে পরাজিত হবে। কুরতুবীও ছোট্ট এক বাক্যে একই কথা বলেন: মক্কার কাফিরদের দল। বাগাভী কিরাআতগুলো উল্লেখ করার পর যোগ করেন: অর্থাৎ মক্কার কাফিররা। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ৫৪:৪৩ আয়াতে সরাসরি কুরাইশের মুশরিকদের সম্বোধন করে। এখানে দেখা কোনো তাফসীরেই দলটিকে সত্যের বিরোধী যেকোনো ভিড়ের সাধারণ নাম হিসেবে পড়া হয়নি।"
          },
          {
            "en": "As-Sa'di frames the verse by its purpose. Allah said it, he writes, to make clear their weakness, and that they are a people who will be defeated. That is a pointed word for a gathering that has just called itself muntasir, the one that wins. The boast and the reply sit in adjacent verses and use the same root for the crowd. What the deniers offered as their strength is the very thing the verse says will be broken.",
            "bn": "সা'দী আয়াতটি পড়েন তার উদ্দেশ্য দিয়ে। তিনি লেখেন, আল্লাহ এ কথা বলেছেন তাদের দুর্বলতা স্পষ্ট করতে, আর এটা জানাতে যে তারা পরাজিত হওয়ার লোক। যে দল এইমাত্র নিজেকে মুনতাসির, মানে বিজয়ী বলে ঘোষণা করেছে, তার জন্য কথাটা বেশ তীক্ষ্ণ। বড়াই আর জবাব পাশাপাশি দুই আয়াতে, আর দুটোতেই দলটির জন্য একই ধাতুর শব্দ। অস্বীকারকারীরা যাকে নিজেদের শক্তি বলে দেখিয়েছিল, আয়াত বলছে ঠিক সেটাই ভেঙে পড়বে।"
          }
        ]
      },
      {
        "h": {
          "en": "Routed, or We Will Rout",
          "bn": "পরাজিত হবে, নাকি আমি করব"
        },
        "p": [
          {
            "en": "Al-Qurtubi records how the verse is read. The general reading is sa-yuhzamu with the letter ya, in the passive, whose doer is not named, and al-jam'u in the nominative. Ruways, from Ya'qub, reads sa-nahzimu with nun and a kasra under the za, and al-jam'a in the accusative: We will rout the gathering. Al-Baghawi gives the nun reading to Ya'qub, and says the others read with ya, the gathering in the nominative, without naming the doer.",
            "bn": "আয়াতটি কীভাবে পড়া হয়, কুরতুবী তা লিখে রেখেছেন। সাধারণ কিরাআত হলো সাইউহজামু, ইয়া অক্ষর দিয়ে, কর্মবাচ্যে, যেখানে কাজটা কে করবে তার নাম নেই, আর আল-জামউ কর্তৃকারকে। ইয়াকূব থেকে রুওয়াইস পড়েন সানাহযিমু, নূন দিয়ে আর যা-এর নিচে যের দিয়ে, আর আল-জামআ কর্মকারকে। অর্থ দাঁড়ায়: আমি দলটিকে পরাজিত করব। বাগাভী নূনের কিরাআতটি ইয়াকূবের নামে উল্লেখ করেন। তিনি বলেন, বাকিরা পড়েন ইয়া দিয়ে, দলটি কর্তৃকারকে, কাজের কর্তার নাম না নিয়ে।"
          },
          {
            "en": "There is a second difference, on the verb that follows. The general reading is wa-yuwalluna with ya, as a report about them: and they will turn their backs. Al-Qurtubi names 'Isa, Ibn Ishaq and Ruways from Ya'qub as reading wa-tuwalluna with ta, as direct address: and you will turn your backs. The readings sit side by side. One leaves the one who routs unnamed. One says it in the first person. One turns from speaking about the deniers to speaking to them.",
            "bn": "পরের ক্রিয়াটিতেও একটা পার্থক্য আছে। সাধারণ কিরাআত ওয়া ইউওয়াল্লূনা, ইয়া দিয়ে, তাদের সম্পর্কে খবর হিসেবে: আর তারা পিঠ ফিরিয়ে পালাবে। কুরতুবী জানান, ঈসা, ইবন ইসহাক এবং ইয়াকূব থেকে রুওয়াইস পড়েন ওয়া তুওয়াল্লূনা, তা দিয়ে, সরাসরি সম্বোধনে: আর তোমরা পিঠ ফিরিয়ে পালাবে। কিরাআতগুলো পাশাপাশি থাকে। একটিতে যিনি পরাজিত করবেন, তাঁর নাম উহ্য। আরেকটিতে আল্লাহ নিজেই বলছেন, আমি। তৃতীয়টিতে অস্বীকারকারীদের সম্পর্কে কথা বলা থেকে সরে এসে সরাসরি তাদেরই বলা হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Back for Many",
          "bn": "অনেকের জন্য এক পিঠ"
        },
        "p": [
          {
            "en": "Ad-dubur is singular: the back. The deniers are many, so why one back? Al-Qurtubi answers that dubur is a generic noun, like dirham and dinar, put in the singular while the plural is meant, and he gives the reason: for the sake of the verse-endings. Al-Baghawi says the same. It means al-adbar, the backs, made singular for the verse-endings, and he offers an Arabic parallel: one may say we struck their heads, or we struck their head, when the single word carries the sense of many.",
            "bn": "আদ-দুবুর শব্দটি একবচন, মানে পিঠ। অস্বীকারকারীরা তো অনেক, তবে পিঠ একটা কেন? কুরতুবীর জবাব: দুবুর জাতিবাচক বিশেষ্য, দিরহাম আর দীনারের মতো। শব্দটা একবচনে এসেছে, কিন্তু উদ্দেশ্য বহুবচন। কারণও তিনি বলে দেন: আয়াতের শেষগুলোর মিল রাখার জন্য। বাগাভীও একই কথা বলেন। এর মানে আল-আদবার, অর্থাৎ পিঠগুলো, আয়াতের শেষের মিলের জন্য একবচন করা হয়েছে। তিনি আরবি ভাষা থেকে উদাহরণও দেন: আমরা তাদের মাথাগুলোতে আঘাত করেছি, কিংবা তাদের মাথায় আঘাত করেছি, দুটোই বলা যায়, যখন একটা শব্দই অনেকের অর্থ বহন করে।"
          },
          {
            "en": "The verses around it bear this out. The verse before ends on muntasir and the verse after on amarr, and through this passage the endings keep returning to the letter ra. So the singular is a matter of the surah's sound, and both commentators keep the meaning plural: many men, many backs. Al-Baghawi then spells out the sense of the whole clause. Allah told that they would turn their backs in flight, routed, and he adds that Allah made His promise true.",
            "bn": "আশপাশের আয়াতগুলোও এ কথার সাক্ষী। আগের আয়াত শেষ হয়েছে মুনতাসির দিয়ে, পরেরটা আমার্র দিয়ে, আর এই অংশজুড়ে আয়াতের শেষে বারবার রা অক্ষরটি ফিরে আসে। তাই একবচনটা সূরার ধ্বনির ব্যাপার। দুই তাফসীরকারই অর্থটা বহুবচনে রাখেন: অনেক মানুষ, অনেক পিঠ। এরপর বাগাভী পুরো বাক্যাংশের অর্থ খুলে বলেন। আল্লাহ জানিয়ে দিয়েছিলেন, তারা পরাজিত হয়ে পিঠ ফিরিয়ে পালাবে। সঙ্গে তিনি যোগ করেন, আল্লাহ তাঁর ওয়াদা সত্য করে দেখিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Day They Name Badr",
          "bn": "যে দিনের নাম বদর"
        },
        "p": [
          {
            "en": "The commentators also name the day on which the verse came true. At-Tabari gathers short explanations from the early generations, each with his own chain. From ar-Rabi' ibn Anas: the day of Badr. From 'Ikrima: the gathering will be routed means the gathering of Badr. From Ibn Zayd: this is the day of Badr. And through 'Ali ibn Abi Talha from Ibn 'Abbas: that was the day of Badr; they said, we are a gathering that will prevail, and this verse came down.",
            "bn": "আয়াতের কথাটা কোন দিন সত্য হয়েছিল, তাফসীরকারেরা সেই দিনের নামও বলেন। তাবারী প্রথম যুগের মানুষদের ছোট ছোট ব্যাখ্যা জড়ো করেছেন, প্রত্যেকটি নিজের সনদে। রাবী ইবন আনাস বলেন: বদরের দিন। ইকরিমা বলেন: দলটি পরাজিত হবে মানে বদরের দল। ইবন যায়দ বলেন: এটা বদরের দিন। আর আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) বলেন: সেটা ছিল বদরের দিন। তারা বলেছিল, আমরা সংঘবদ্ধ দল, জয় আমাদেরই, তখন এ আয়াত নাজিল হয়।"
          },
          {
            "en": "Al-Muyassar says plainly that this happened on the day of Badr. Al-Baghawi writes that Allah made His promise true and routed them at Badr. As-Sa'di gives the fullest account of the outcome: it happened as He had told; Allah routed their greatest gathering on the day of Badr, enough of their chiefs and great men were killed to humble them, and Allah gave victory to His religion, His Prophet and His party, the believers. Al-Qurtubi's wording is wider: that was on the day of Badr, and on others.",
            "bn": "মুয়াসসার সোজাসুজি বলে, এটা ঘটেছিল বদরের দিন। বাগাভী লেখেন, আল্লাহ তাঁর ওয়াদা সত্য করেছেন আর বদরে তাদের পরাজিত করেছেন। ফলাফলের সবচেয়ে বিস্তারিত বিবরণ দেন সা'দী: যেমন তিনি জানিয়েছিলেন, তেমনই ঘটেছে। বদরের দিন আল্লাহ তাদের সবচেয়ে বড় দলটিকে পরাজিত করেন। তাদের নেতা আর বড় বড় লোকদের এত জন নিহত হয় যে তারা লাঞ্ছিত হয়ে পড়ে। আর আল্লাহ তাঁর দ্বীন, তাঁর নবী আর তাঁর দল মুমিনদের সাহায্য করেন। কুরতুবীর ভাষা আরেকটু প্রশস্ত: এটা ঘটেছিল বদরের দিন, এবং অন্য দিনেও।"
          },
          {
            "en": "At-Tabari also carries two reports in which words are given to the Prophet ﷺ on that day: one from Qatada, introduced as something mentioned to us, and one from 'Ikrima with no Companion in its chain. Neither is graded in the text consulted, so both are only mentioned here, and their wording is left aside. What remains is the early scholars' own explanation of the verse, and on Badr they agree. Al-Qurtubi's added phrase, and on others, is the one note that leaves the fulfilment open beyond that single day.",
            "bn": "তাবারী আরও দুটি বর্ণনা এনেছেন, যেখানে সেদিন নবী ﷺ-এর মুখে কিছু কথা দেওয়া হয়েছে। একটি কাতাদা থেকে, শুরু হয়েছে 'আমাদের কাছে উল্লেখ করা হয়েছে' বলে। অন্যটি ইকরিমা থেকে, যার সনদে কোনো সাহাবীর নাম নেই। এখানে দেখা পাঠে কোনোটিরই মান যাচাই করা নেই, তাই শুধু উল্লেখ করা হলো, কথাগুলো উদ্ধৃত করা হলো না। বাকি থাকে প্রথম যুগের আলিমদের নিজেদের ব্যাখ্যা, আর বদরের ব্যাপারে তাঁরা একমত। কুরতুবীর বাড়তি কথাটুকু, 'এবং অন্য দিনেও', একমাত্র ইঙ্গিত যা পূর্ণতাকে ওই এক দিনের বাইরেও খোলা রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Words Came Down",
          "bn": "কথাগুলো কখন নাজিল হলো"
        },
        "p": [
          {
            "en": "When was the verse revealed? Al-Qurtubi relays two answers and leaves them standing together. Ibn 'Abbas said that between the revelation of this verse and Badr were seven years, and al-Qurtubi draws the consequence: on this view, the verse is Makkan. Muqatil gives an occasion on the battlefield itself. Abu Jahl, he says, struck his horse on the day of Badr and rode out ahead of the line, saying: today we take our victory over Muhammad and his companions. And Allah revealed the words of 54:44 and 54:45.",
            "bn": "আয়াতটি কখন নাজিল হয়েছিল? কুরতুবী দুটি উত্তর বর্ণনা করেন, আর দুটোকেই পাশাপাশি রেখে দেন। ইবন আব্বাস (রাঃ) বলেছেন, এ আয়াত নাজিল হওয়া আর বদরের মাঝে ৭ বছরের ব্যবধান ছিল। কুরতুবী এর ফল টেনে বলেন: এ মত অনুযায়ী আয়াতটি মাক্কী। মুকাতিল নাজিলের উপলক্ষ দেখান খোদ রণাঙ্গনে। তাঁর বর্ণনায়, বদরের দিন আবু জাহল ঘোড়াকে আঘাত করে সারি থেকে সামনে এগিয়ে আসে আর বলে: আজ আমরা মুহাম্মাদ আর তার সঙ্গীদের উপর জয়ী হব। তখন আল্লাহ ৫৪:৪৪ ও ৫৪:৪৫ আয়াতের কথাগুলো নাজিল করেন।"
          },
          {
            "en": "These are two different pictures, and the texts consulted here do not settle between them. On Ibn 'Abbas's report, as al-Qurtubi gives it, the promise was spoken years before the battle. On Muqatil's, the verse answered a boast made on the field. This study reports both with their names and takes neither side. The account through 'Ali ibn Abi Talha, quoted above, ties the verse to the boast of 54:44 but gives no time, so it does not decide the question either.",
            "bn": "দুটো দুই রকম ছবি, আর এখানে দেখা তাফসীরগুলো এর মীমাংসা করে না। কুরতুবীর উদ্ধৃত ইবন আব্বাস (রাঃ)-এর বর্ণনা মানলে প্রতিশ্রুতিটা এসেছিল যুদ্ধের অনেক বছর আগে। মুকাতিলের বর্ণনা মানলে আয়াতটি ছিল ময়দানে করা এক বড়াইয়ের জবাব। এ আলোচনা দুটো মতই নামসহ তুলে ধরে, কোনো পক্ষ নেয় না। আলী ইবন আবী তালহার সূত্রে যে বর্ণনা ওপরে এসেছে, তা আয়াতটিকে ৫৪:৪৪ আয়াতের বড়াইয়ের সঙ্গে যুক্ত করে, কিন্তু সময় বলে না। তাই সেটাও প্রশ্নটার ফয়সালা করে না।"
          },
          {
            "en": "Two further reports touch the same question and are only mentioned. Ibn Kathir relays from Ibn Abi Hatim, and at-Tabari gives with his own chain, a report from 'Ikrima that 'Umar heard the verse and did not know which gathering was meant until the day of Badr; in at-Tabari's chain, Ayyub says he knows it only from 'Ikrima. Al-Qurtubi relays a similar account from Sa'd ibn Abi Waqqas through Sa'id ibn Jubayr, naming no collection. Both include words of the Prophet ﷺ that are not graded in the texts consulted, so nothing here is built on them.",
            "bn": "আরও দুটি বর্ণনা একই প্রশ্নের সঙ্গে জড়িত, সেগুলো শুধু উল্লেখ করা হলো। ইবন কাসীর ইবন আবী হাতিম থেকে, আর তাবারী নিজের সনদে, ইকরিমা থেকে একটি বর্ণনা আনেন: উমর (রাঃ) আয়াতটি শুনেছিলেন, কিন্তু বদরের দিন পর্যন্ত বুঝতে পারেননি কোন দলের কথা বলা হচ্ছে। তাবারীর সনদে আইয়ূব বলেন, তিনি এটা শুধু ইকরিমা থেকেই জানেন। কুরতুবী সাঈদ ইবন জুবাইরের সূত্রে সা'দ ইবন আবী ওয়াক্কাস (রাঃ) থেকে প্রায় একই রকম বিবরণ আনেন, কোনো হাদীসগ্রন্থের নাম ছাড়া। দুটোতেই নবী ﷺ-এর এমন কথা আছে, যার মান এখানে দেখা পাঠে যাচাই করা নেই। তাই এগুলোর উপর এখানে কিছু দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Told, and as It Was Told",
          "bn": "যেমন বলা, তেমনই ঘটা"
        },
        "p": [
          {
            "en": "Al-Qurtubi counts the verse among the miracles of the Prophet ﷺ, and gives his reason in a single line: he told of something unseen, and it was as he told. As-Sa'di says, in his own words, that it happened just as it was told. Al-Baghawi's phrase is that Allah made His promise true. Each reads the verse as a promise given in words and later seen in events. That is their reading, and it is reported here as theirs, in the terms each of them uses.",
            "bn": "কুরতুবী আয়াতটিকে নবী ﷺ-এর মুজিযাগুলোর মধ্যে গণ্য করেন, আর কারণটা দেন এক লাইনে: তিনি অদৃশ্যের একটা খবর দিয়েছিলেন, আর তিনি যেমন বলেছিলেন, তেমনই ঘটেছিল। সা'দী নিজের ভাষায় বলেন, যেমন জানানো হয়েছিল ঠিক তেমনই ঘটেছে। বাগাভীর কথা: আল্লাহ তাঁর ওয়াদা সত্য করেছেন। তিনজনই আয়াতটিকে পড়েন কথায় দেওয়া এক প্রতিশ্রুতি হিসেবে, যা পরে ঘটনায় দেখা গেছে। এটা তাঁদের পাঠ। এখানে তা তাঁদেরই কথা হিসেবে, প্রত্যেকের নিজের শব্দে তুলে ধরা হলো।"
          },
          {
            "en": "Ibn Kathir and al-Baghawi also cite through al-Bukhari, and al-Qurtubi gives from Ibn 'Abbas, the report in which the Prophet ﷺ, after pleading with his Lord in his tent on the day of Badr, went out in his armour reciting this verse. Al-Bukhari gives it in his Sahih, and one of his versions, 4875, ends the recitation at this verse. That report and its longer version are quoted whole in the study of 54:46, and they are not repeated here. That study also follows the turn the next verse takes, from the rout to the Hour.",
            "bn": "ইবন কাসীর ও বাগাভী বুখারীর সূত্রে, আর কুরতুবী ইবন আব্বাস (রাঃ) থেকে, সেই বর্ণনাও আনেন, যেখানে বদরের দিন নবী ﷺ তাঁবুতে রবের কাছে কাতর মিনতি করার পর বর্ম পরে বেরিয়ে আসেন আর এ আয়াত তিলাওয়াত করেন। বুখারী এটি তাঁর সহীহ গ্রন্থে এনেছেন। তাঁর একটি বর্ণনায়, ৪৮৭৫ নম্বরে, তিলাওয়াত এ আয়াতেই থেমেছে। বর্ণনাটি আর তার দীর্ঘ রূপ ৫৪:৪৬ আয়াতের আলোচনায় পুরোটা উদ্ধৃত হয়েছে, এখানে আর পুনরাবৃত্তি করা হলো না। পরের আয়াত যে বাঁক নেয়, পরাজয় থেকে কিয়ামতের দিকে, সেটাও ওই আলোচনাতেই আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Closed Day, Not a Slogan",
          "bn": "শেষ হয়ে যাওয়া দিন, স্লোগান নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks of one gathering, the disbelievers of Makkah who boasted in 54:44, and of the day the commentators name as Badr. That event is closed. The verse describes what it describes and licenses nothing against any living person or community. No one may take the gathering will be routed as a promise about a present-day party, army, nation or rival, or as a warrant for violence, and no one may cast themselves as the victors of Badr in a quarrel of their own. Judgement belongs to Allah.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি একটি দলের কথা বলে: মক্কার সেই কাফিররা, যারা ৫৪:৪৪ আয়াতে বড়াই করেছিল। আর বলে সেই দিনের কথা, তাফসীরকারেরা যার নাম দিয়েছেন বদর। সে ঘটনা শেষ হয়ে গেছে। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। 'দলটি পরাজিত হবে' কথাটাকে আজকের কোনো দল, বাহিনী, জাতি বা প্রতিপক্ষ সম্পর্কে প্রতিশ্রুতি বানানো যাবে না, সহিংসতার ছাড়পত্রও নয়। নিজের কোনো ঝগড়ায় নিজেকে বদরের বিজয়ী সাজানোরও সুযোগ নেই। বিচারের ভার আল্লাহর।"
          },
          {
            "en": "The verses that follow continue the same passage, and they are read here only as pointers. 54:46 turns from the rout to the Hour, which it calls more calamitous and more bitter, and 54:48 describes the criminals dragged on their faces into the Fire. Both have studies of their own, and their material is not retold here. What 54:45 holds by itself is narrow and complete: a boast made by a crowd that trusted its numbers, a reply of four words, and a day on which the reply was seen.",
            "bn": "পরের আয়াতগুলো একই অংশের ধারাবাহিকতা, এখানে শুধু সেগুলোর দিকে ইশারা করা হলো। ৫৪:৪৬ আয়াত পরাজয় থেকে কিয়ামতের দিকে ফেরে, আর কিয়ামতকে বলে আরও ভয়াবহ, আরও তিক্ত। ৫৪:৪৮ আয়াতে অপরাধীদের মুখের ভরে আগুনে হিঁচড়ে নেওয়ার বর্ণনা আছে। দুটোরই নিজস্ব আলোচনা আছে, সেগুলোর কথা এখানে আবার বলা হলো না। ৫৪:৪৫ আয়াত নিজে যা ধরে রাখে, তা ছোট, কিন্তু পূর্ণ: সংখ্যার উপর ভরসা করা এক ভিড়ের বড়াই, চারটি শব্দের এক জবাব, আর এমন এক দিন, যেদিন জবাবটা চোখের সামনে দেখা গেল।"
          }
        ]
      },
      {
        "h": {
          "en": "Counting the Wrong Thing",
          "bn": "ভুল জিনিসের হিসাব"
        },
        "p": [
          {
            "en": "Read today, the verse asks the reader a quieter question. The deniers trusted a number: we are many, we stand together, we will win. A person can trust the same thing in smaller ways: a family name, a circle of friends, a following, a majority in the room. None of these is wrong to have. The warning is against making them the reason one feels safe from Allah's reckoning, or the reason one stops asking whether one is in the right at all.",
            "bn": "আজ পড়লে আয়াতটি পাঠকের সামনে একটা নিচু স্বরের প্রশ্ন রাখে। অস্বীকারকারীরা ভরসা করেছিল একটা সংখ্যার উপর: আমরা অনেক, আমরা একসঙ্গে, আমরাই জিতব। মানুষ ছোট ছোট উপায়ে একই জিনিসের উপর ভরসা করতে পারে। বংশের নাম, বন্ধুর দল, অনুসারীর সংখ্যা, ঘরের বেশির ভাগ মানুষ যার পক্ষে। এগুলোর কোনোটা থাকা দোষের নয়। সতর্কতা হলো এগুলোকে আল্লাহর হিসাব থেকে নিরাপদ বোধ করার কারণ বানানো নিয়ে, কিংবা আমি আদৌ ঠিক পথে আছি কি না, সে প্রশ্ন করা বন্ধ করে দেওয়া নিয়ে।"
          },
          {
            "en": "It also speaks to whoever feels outnumbered. The commentators read the verse as a promise that was kept. That does not mean every small group is in the right, or that every crowd is wrong. It means that numbers decide nothing about the truth, and that Allah's promise does not wait on them. The fitting response is what the next verse turns toward: to weigh every victory and every defeat, ours or anyone else's, against the Hour, and to prepare for that above all.",
            "bn": "যে নিজেকে সংখ্যায় কম মনে করে, আয়াতটি তার সঙ্গেও কথা বলে। তাফসীরকারেরা আয়াতটিকে পড়েছেন এমন এক প্রতিশ্রুতি হিসেবে, যা পূর্ণ হয়েছে। এর মানে এই নয় যে প্রতিটি ছোট দলই সঠিক, কিংবা প্রতিটি ভিড়ই ভুল। মানে হলো, সত্য কোনটা তা সংখ্যা ঠিক করে না, আর আল্লাহর ওয়াদা সংখ্যার অপেক্ষায় থাকে না। উপযুক্ত জবাব সেটাই, পরের আয়াত যেদিকে ফেরে: নিজের হোক বা অন্যের, প্রতিটি জয় আর প্রতিটি পরাজয়কে কিয়ামতের সঙ্গে মেপে দেখা, আর সবকিছুর আগে সেদিনের জন্য প্রস্তুত হওয়া।"
          }
        ]
      }
    ]
  },
  "54:46": {
    "sections": [
      {
        "h": {
          "en": "Rather: The Word That Turns",
          "bn": "বরং: যে শব্দে মোড় ঘোরে"
        },
        "p": [
          {
            "en": "The verse is six Arabic words: bali s-sa'atu maw'iduhum wa-s-sa'atu adha wa-amarr. Rather, the Hour is their appointment, and the Hour is more calamitous and more bitter. It opens on bal, rather, and at-Tabari spells out what that word sets aside: the matter is not as these polytheists claim, that they will not be raised after they die. What came before is a short exchange. In 54:43 the listeners are asked whether their disbelievers are better than the peoples already destroyed, or whether they hold an immunity in the scriptures. In 54:44 the boast is quoted, and in 54:45 it is answered.",
            "bn": "আয়াতটি আরবিতে ছয়টি শব্দের: বালিস সা'আতু মাও'ইদুহুম ওয়াস সা'আতু আদহা ওয়া আমার্র। বরং কিয়ামতই তাদের নির্ধারিত সময়, আর কিয়ামত আরও ভয়াবহ, আরও তিক্ত। শুরু হয়েছে 'বাল' দিয়ে, যার অর্থ বরং। এ শব্দ কোন কথাকে নাকচ করছে, তাবারী তা খুলে বলেন: ব্যাপারটা মোটেই তেমন নয়, যেমন এ মুশরিকরা দাবি করে যে মৃত্যুর পর তাদের আর ওঠানো হবে না। এর আগে আছে ছোট্ট এক কথোপকথন। ৫৪:৪৩ আয়াতে শ্রোতাদের জিজ্ঞেস করা হয়েছে, তাদের কাফিররা কি ধ্বংস হয়ে যাওয়া আগের জাতিগুলোর চেয়ে ভালো, নাকি আসমানী কিতাবে তাদের জন্য কোনো দায়মুক্তি লেখা আছে। ৫৪:৪৪ আয়াতে তাদের দম্ভের কথা উদ্ধৃত হয়েছে, আর ৫৪:৪৫ আয়াতে তার জবাব এসেছে।"
          },
          {
            "en": "Ibn Kathir names the addressees: the idolaters of Quraysh. They are asked whether they are better than the nations just mentioned, destroyed for rejecting the messengers, and whether they hold a promise from Allah that punishment will not touch them. Their boast in 54:44 is that they are a gathering that will help each other and prevail. The reply in 54:45 is that the gathering will be routed and will turn their backs. Then 54:46 adds, with bal, that this defeat is not the end of their story.",
            "bn": "কাদের উদ্দেশে কথা, ইবন কাসীর তা বলে দেন: কুরাইশের মুশরিকরা। তাদের জিজ্ঞেস করা হচ্ছে, রাসূলদের অস্বীকার করার কারণে যে জাতিগুলো ধ্বংস হয়েছে, তারা কি তাদের চেয়ে উত্তম? নাকি আল্লাহর কাছ থেকে তারা এমন কোনো প্রতিশ্রুতি পেয়েছে যে আযাব তাদের ছোঁবে না? ৫৪:৪৪ আয়াতে তাদের দম্ভ: আমরা এমন দল, যারা একে অপরকে সাহায্য করবে আর জয়ী হবে। ৫৪:৪৫ আয়াতের জবাব: এ দল পরাজিত হবে, পিঠ ফিরিয়ে পালাবে। তারপর ৫৪:৪৬ 'বাল' দিয়ে যোগ করে, এ পরাজয়েই তাদের কাহিনি শেষ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "An Appointment Kept by Allah",
          "bn": "আল্লাহর ঠিক করে রাখা সময়"
        },
        "p": [
          {
            "en": "Maw'id is a time fixed in advance, an appointment. Al-Qurtubi says that the Hour here means the Resurrection, al-qiyama. At-Tabari says what the appointment is for: the raising of the dead and the punishment. The Muyassar describes it as the appointment in which they are repaid with what they deserve. As-Sa'di adds the scale of justice: it is the appointment in which they are recompensed and the right is taken from them in full measure. The deniers do not set this date. It is set for them.",
            "bn": "মাও'ইদ মানে আগে থেকে ঠিক করা সময়, নির্ধারিত সাক্ষাৎ। কুরতুবী বলেন, এখানে সা'আহ মানে কিয়ামত। তাবারী বলেন, এ সাক্ষাৎ কীসের জন্য: মৃতদের পুনরুত্থান আর শাস্তি। মুয়াসসারের ভাষায়, এ সেই নির্ধারিত সময়, যখন তারা যা পাওনা তার প্রতিফল পাবে। সা'দী ইনসাফের মাপটা যোগ করেন: সেদিন তাদের প্রতিদান দেওয়া হবে, আর ন্যায্যভাবে তাদের কাছ থেকে হক আদায় করে নেওয়া হবে। তারিখটা অস্বীকারকারীরা ঠিক করে না। তাদের জন্য তা ঠিক করে রাখা হয়েছে।"
          },
          {
            "en": "Then come the two comparatives. Adha, al-Qurtubi explains, is from dahiya, the grave matter; one says dahahu amr, a thing befell him. He cites Ibn as-Sikkit for the phrase dahathu dahiyatun dahwa'u, or dahya'u, where the added word only intensifies the calamity. Ma'arif al-Qur'an gives adha as more, or most, calamitous, and traces amarr to murr, which first means bitter and by extension came to mean anything hard or painful. One word names a blow that lands. The other names a taste that stays.",
            "bn": "তারপর আসে দুটি তুলনাবাচক শব্দ। কুরতুবী বোঝান, আদহা এসেছে দাহিয়া থেকে, যার অর্থ গুরুতর বিরাট ব্যাপার। আরবিতে বলা হয় 'দাহাহু আমর', অর্থাৎ কোনো বিপদ তার উপর এসে পড়ল। ইবনুস সিক্কীতের সূত্রে তিনি একটি বাক্যাংশ আনেন: 'দাহাতহু দাহিয়াতুন দাহওয়াউ', কিংবা 'দাহইয়াউ'। শেষের শব্দটি কেবল বিপদের ভার আরও বাড়িয়ে দেয়। মাআরিফুল কুরআন বলে, আদহা মানে অধিকতর বা সবচেয়ে ভয়াবহ। আর আমার্র এসেছে মুর্র থেকে, যার আদি অর্থ তিক্ত, পরে যেকোনো কঠিন বা কষ্টদায়ক জিনিসকেও এ নামে ডাকা হয়েছে। একটি শব্দ আঘাতের ছবি আঁকে, অন্যটি এমন স্বাদের, যা মুখে লেগে থাকে।"
          },
          {
            "en": "The other commentators gloss the pair in their own words. As-Sa'di: greater and harder, and larger than anything a person could imagine or that could pass through the mind. The Muyassar: greater and harsher. Al-Baghawi: a greater calamity and a more intense bitterness. None of them attempts a description of what the Hour will hold. As-Sa'di's phrase is the honest limit of language here: whatever a person pictures, the Hour is beyond the picture. The verse gives two comparatives and leaves the rest unsaid.",
            "bn": "বাকি তাফসীরকারেরাও শব্দ দুটির অর্থ নিজেদের ভাষায় বলেছেন। সা'দীর ভাষায়: আরও বিরাট, আরও কষ্টকর, মানুষ যা কল্পনা করতে পারে বা যা মনে উঁকি দিতে পারে, তার সবকিছুর চেয়ে বড়। মুয়াসসারের ভাষায়: আরও বিরাট, আরও নির্মম। বাগাভীর ভাষায়: আরও বড় বিপদ, আরও তীব্র তিক্ততা। কিয়ামতে কী থাকবে, তার বিবরণ দিতে তাঁদের কেউ চেষ্টা করেননি। এখানে ভাষার সৎ সীমা সা'দীর বাক্যেই ধরা পড়ে। মানুষ যে ছবিই আঁকুক, কিয়ামত সেই ছবির বাইরে। আয়াত দুটি তুলনা দিয়ে থেমে যায়, বাকিটা না বলেই রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Heavier Than the Rout at Badr",
          "bn": "বদরের পরাজয়ের চেয়েও ভারী"
        },
        "p": [
          {
            "en": "A comparative needs a second term: more calamitous than what? Four of the commentators supply the same one. At-Tabari: more calamitous and more bitter for them than the defeat they would suffer when they met the believers at Badr. Al-Qurtubi: more than what befell them on the day of Badr. The Muyassar: greater and harsher than the punishment that reached them on the day of Badr. Al-Baghawi names it most concretely: a greater calamity and a more intense bitterness than captivity and killing on the day of Badr.",
            "bn": "তুলনা করতে হলে দ্বিতীয় একটি পক্ষ লাগে: কীসের চেয়ে বেশি ভয়াবহ? চারজন তাফসীরকার একই উত্তর দেন। তাবারী বলেন, বদরে মুমিনদের মুখোমুখি হয়ে তারা যে পরাজয়ের শিকার হবে, তার চেয়েও কিয়ামত তাদের জন্য বেশি ভয়াবহ, বেশি তিক্ত। কুরতুবী বলেন, বদরের দিন তাদের উপর যা এসেছিল তার চেয়ে বেশি। মুয়াসসার বলে, বদরের দিন তাদের উপর যে শাস্তি এসেছিল তার চেয়ে আরও বিরাট, আরও নির্মম। বাগাভী সবচেয়ে স্পষ্ট করে নাম দেন: বদরের দিনের বন্দিত্ব ও হত্যার চেয়ে আরও বড় বিপদ, আরও তীব্র তিক্ততা।"
          },
          {
            "en": "So these four read the defeat promised in 54:45 as Badr, and the Hour as something beyond it. Ibn Kathir reaches Badr through a report, given below, rather than through a gloss. Among the texts consulted for this verse, none reads the routing of 54:45 as an event of the Hereafter, so there is no disagreement on that point to report here. As-Sa'di keeps a wider frame. He compares the Hour not with one battle but with anything a mind could imagine, so his reading holds whatever loss a reader brings to it.",
            "bn": "তাহলে এ চারজনের মতে ৫৪:৪৫ আয়াতে প্রতিশ্রুত পরাজয় হলো বদর, আর কিয়ামত তার চেয়েও বড় কিছু। ইবন কাসীর বদরে পৌঁছান কোনো শব্দার্থ দিয়ে নয়, একটি বর্ণনার মাধ্যমে, যা নিচে আসছে। এ আয়াতের জন্য যে তাফসীরগুলো সংগ্রহ করা হয়েছে, তার কোনোটিই ৫৪:৪৫ আয়াতের পরাজয়কে আখিরাতের ঘটনা বলে পড়েনি। তাই এ বিষয়ে কোনো মতভেদ এখানে উল্লেখ করার নেই। সা'দী আরও বড় পরিসর রাখেন। তিনি কিয়ামতকে একটি যুদ্ধের সঙ্গে নয়, মানুষের কল্পনায় আসতে পারে এমন সবকিছুর সঙ্গে তুলনা করেন। ফলে পাঠক যে ক্ষতিই সঙ্গে আনুন, তাঁর ব্যাখ্যা তা ধারণ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Revealed While She Was Playing",
          "bn": "যখন তিনি খেলার বয়সী মেয়ে"
        },
        "p": [
          {
            "en": "Ibn Kathir, on this verse, cites al-Bukhari with his chain to Yusuf ibn Mahak. The wording, from the text consulted, is Sahih al-Bukhari 4876: Yusuf bin Mahik said, I was in the house of Aisha, the mother of the Believers. She said, this revelation, Nay, but the Hour is their appointed time (for their full recompense); and the Hour will be more [grievous] and most bitter, was revealed to Muhammad at Mecca while I was a playful little girl. Al-Bukhari placed it in his Sahih and gives no further grading of his own.",
            "bn": "ইবন কাসীর এ আয়াতের আলোচনায় ইমাম বুখারীর সনদে ইউসুফ ইবন মাহাক থেকে একটি বর্ণনা আনেন। যে পাঠ থেকে নেওয়া হয়েছে, সেখানে এটি সহীহ বুখারী ৪৮৭৬, আর তার ভাষ্য এই: ইউসুফ ইবন মাহাক বলেন, আমি উম্মুল মুমিনীন আয়েশা (রাঃ)-এর কাছে ছিলাম। তিনি বললেন, এ আয়াত, 'বরং কিয়ামতই তাদের নির্ধারিত সময় (তাদের পূর্ণ প্রতিফলের জন্য), আর কিয়ামত আরও ভয়াবহ, আরও তিক্ত', মক্কায় মুহাম্মাদ ﷺ-এর উপর নাজিল হয়েছিল, যখন আমি খেলাধুলা করা ছোট্ট এক মেয়ে। ইমাম বুখারী এটি তাঁর সহীহ গ্রন্থে রেখেছেন, এর বাইরে আলাদা কোনো মান তিনি উল্লেখ করেননি।"
          },
          {
            "en": "Ibn Kathir adds that al-Bukhari gives the report here in brief and at length in the book of the virtues of the Qur'an, and that Muslim did not collect it. The longer version, Sahih al-Bukhari 4993, sets the sentence inside a larger answer, summarised here rather than quoted. A man from Iraq asked to see Aisha's (RA) copy of the Qur'an. She told him that the first revealed was a surah of the Mufassal mentioning Paradise and the Fire, and only when people had turned to Islam did the rulings on lawful and unlawful come down.",
            "bn": "ইবন কাসীর আরও বলেন, ইমাম বুখারী এখানে বর্ণনাটি সংক্ষেপে এনেছেন, আর কুরআনের ফযীলত অধ্যায়ে বিস্তারিতভাবে এনেছেন। ইমাম মুসলিম এটি সংকলন করেননি। দীর্ঘ রূপটি, সহীহ বুখারী ৪৯৯৩, বাক্যটিকে আরও বড় এক উত্তরের ভেতরে রাখে। এখানে তার সারকথা দেওয়া হলো, হুবহু উদ্ধৃতি নয়। ইরাকের এক লোক আয়েশা (রাঃ)-এর মুসহাফ দেখতে চেয়েছিল। তিনি তাকে বললেন, প্রথমে নাজিল হয়েছিল মুফাসসাল অংশের একটি সূরা, যাতে জান্নাত ও জাহান্নামের কথা ছিল। মানুষ যখন ইসলামের দিকে ফিরে এল, তখনই হালাল-হারামের বিধান নাজিল হলো।"
          },
          {
            "en": "In that same answer she adds a line worth keeping: had the first command been do not drink wine, people would have said, we will never leave wine. Then comes her memory of this verse revealed in Makkah while she was a girl at play, and her note that al-Baqara and an-Nisa came down only when she was with him. Read beside her own words, the verse fits the order she describes: the Hour, Paradise and the Fire first, and the detailed laws after hearts were ready for them.",
            "bn": "সেই উত্তরেই তিনি আরেকটি মনে রাখার মতো কথা বলেন: প্রথম আদেশই যদি হতো 'মদ পান করো না', লোকেরা বলত, আমরা কখনো মদ ছাড়ব না। তারপর আসে এ আয়াতের স্মৃতি, যা মক্কায় নাজিল হয়েছিল যখন তিনি খেলার বয়সী মেয়ে। সঙ্গে তাঁর এ কথাও যে সূরা বাকারা ও সূরা নিসা নাজিল হয়েছে কেবল তখন, যখন তিনি নবী ﷺ-এর কাছে ছিলেন। তাঁর নিজের কথার পাশে রেখে পড়লে আয়াতটি তাঁর বলা ক্রমের সঙ্গেই মেলে। আগে কিয়ামত, জান্নাত আর জাহান্নামের কথা, আর বিস্তারিত বিধান পরে, যখন অন্তর তা গ্রহণের জন্য তৈরি।"
          }
        ]
      },
      {
        "h": {
          "en": "Recited in Armour on the Field",
          "bn": "বর্ম পরে তিলাওয়াত"
        },
        "p": [
          {
            "en": "Ibn Kathir's second report moves the scene from Makkah to the field of Badr, and its wording, from the text consulted, is Sahih al-Bukhari 4877. Narrated Ibn Abbas: While in his tent on the day of the Battle of Badr, the Prophet ﷺ said, O Allah! I request You (to fulfill) Your promise and contract. O Allah! [If] You wish that the believers be destroyed, You will never be worshipped henceforth.",
            "bn": "ইবন কাসীরের দ্বিতীয় বর্ণনা দৃশ্যটিকে মক্কা থেকে বদরের ময়দানে নিয়ে যায়। যে পাঠ থেকে নেওয়া হয়েছে, সেখানে এটি সহীহ বুখারী ৪৮৭৭। ইবন আব্বাস (রাঃ) বর্ণনা করেন, বদর যুদ্ধের দিন নিজের তাঁবুতে থাকা অবস্থায় নবী ﷺ বললেন, হে আল্লাহ! আমি আপনার কাছে আপনার প্রতিশ্রুতি ও অঙ্গীকার পূরণের আবেদন করছি। হে আল্লাহ! আপনি যদি চান যে মুমিনরা ধ্বংস হয়ে যাক, তবে আজকের পর আর কখনো আপনার ইবাদত হবে না।"
          },
          {
            "en": "It continues: On that, Abu Bakr held the Prophet ﷺ by the hand and said, That is enough, O Allah's Messenger ﷺ! You have appealed to your Lord too pressingly. The Prophet ﷺ was wearing his armor and then went out reciting: their multitude will be put to flight and they will show their backs. Nay, but the Hour is their appointed time (for their full recompense), and the Hour will be more [grievous] and most bitter. Al-Bukhari placed the report in his Sahih and adds no grading of his own.",
            "bn": "বর্ণনাটি এগিয়ে চলে: তখন আবু বকর (রাঃ) নবী ﷺ-এর হাত ধরে বললেন, যথেষ্ট হয়েছে, হে আল্লাহর রাসূল ﷺ! আপনি আপনার রবের কাছে অনেক পীড়াপীড়ি করে চেয়েছেন। নবী ﷺ তখন বর্ম পরা ছিলেন। তিনি বেরিয়ে এলেন এ তিলাওয়াত করতে করতে: এ দল শীঘ্রই পরাজিত হবে আর পিঠ ফিরিয়ে পালাবে। বরং কিয়ামতই তাদের নির্ধারিত সময় (তাদের পূর্ণ প্রতিফলের জন্য), আর কিয়ামত আরও ভয়াবহ, আরও তিক্ত। ইমাম বুখারী বর্ণনাটি তাঁর সহীহ গ্রন্থে রেখেছেন, নিজের পক্ষ থেকে আলাদা কোনো মান যোগ করেননি।"
          },
          {
            "en": "The recitation is 54:45 and 54:46 together: the promise of a rout, and the verse that looks past it. Al-Bukhari's 4875, from the same Companion, has the same scene but ends the recitation at 54:45. Ibn Kathir reads 54:45 itself as a statement that their gathering would scatter and they would be defeated. The two verses therefore do different work. One speaks of a day in this world, and the other of the appointment after it.",
            "bn": "তিলাওয়াতটি ছিল ৫৪:৪৫ ও ৫৪:৪৬ আয়াত একসঙ্গে: পরাজয়ের প্রতিশ্রুতি, আর তার পরের আয়াত, যা পরাজয় ছাড়িয়ে আরও দূরে তাকায়। একই সাহাবী থেকে ইমাম বুখারীর ৪৮৭৫ নম্বর বর্ণনায় একই দৃশ্য আছে, তবে তিলাওয়াত সেখানে ৫৪:৪৫ আয়াতে থেমে গেছে। ইবন কাসীর ৫৪:৪৫ আয়াতকে পড়েন এ ঘোষণা হিসেবে যে তাদের দল ছত্রভঙ্গ হবে আর তারা পরাজিত হবে। তাই দুই আয়াতের কাজ আলাদা। প্রথমটি দুনিয়ার একটি দিনের কথা বলে, দ্বিতীয়টি তার পরের নির্ধারিত সাক্ষাতের।"
          },
          {
            "en": "Put the two narrations side by side. Aisha (RA) remembered the verse coming down in Makkah while she was a girl at play. Ibn Abbas (RA) reports the Prophet ﷺ reciting it at Badr, in armour, straight after pleading with his Lord in his tent. The same words reach the reader through two moments, a girl's memory and a field of battle. And when he recited them on the field, he did not stop at the promise of a rout. He went on to the verse that says the rout is not the last word.",
            "bn": "দুটি বর্ণনা পাশাপাশি রাখুন। আয়েশা (রাঃ)-এর মনে ছিল, আয়াতটি মক্কায় নাজিল হয়েছিল যখন তিনি খেলাধুলা করা মেয়ে। ইবন আব্বাস (রাঃ) জানাচ্ছেন, নবী ﷺ বদরে বর্ম পরা অবস্থায়, তাঁবুতে রবের কাছে কাতর মিনতির ঠিক পরেই, আয়াতটি তিলাওয়াত করছিলেন। একই বাক্য পাঠকের কাছে পৌঁছায় দুটি মুহূর্তের ভেতর দিয়ে: এক বালিকার স্মৃতি, আর এক যুদ্ধের ময়দান। আর ময়দানে তিলাওয়াতের সময় তিনি পরাজয়ের প্রতিশ্রুতিতে থেমে যাননি। এগিয়ে গেছেন সেই আয়াতে, যা বলে, এ পরাজয়ই শেষ কথা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The First and the Last Together",
          "bn": "আগের ও পরের সবাই একসঙ্গে"
        },
        "p": [
          {
            "en": "As-Sa'di opens his comment by looking back at the defeat. Even so, he says, they have an appointment at which the first of them and the last of them are gathered: whoever among them was struck down in this world, and whoever was left to enjoy its pleasures. His point is that a worldly blow reaches some of them and passes others by, so that among those who boasted in 54:44, some are struck down and others are left at ease. The appointment of the Hour leaves none of them out.",
            "bn": "সা'দী এ আয়াতের আলোচনা শুরু করেন আগের পরাজয়ের দিকে ফিরে তাকিয়ে। তিনি বলেন, এরপরও তাদের জন্য এমন এক নির্ধারিত সময় আছে, যেখানে তাদের আগের ও পরের সবাইকে একত্র করা হবে। তাদের মধ্যে যে দুনিয়াতেই বিপদে পড়েছে, সে-ও থাকবে, আর যাকে দুনিয়ার ভোগবিলাসে ছেড়ে রাখা হয়েছিল, সে-ও। তাঁর কথার মর্ম হলো, দুনিয়ার আঘাত তাদের কাউকে ছোঁয়, কাউকে পাশ কাটিয়ে যায়। ফলে ৫৪:৪৪ আয়াতে যারা দম্ভ করেছিল, তাদের কেউ আঘাতে পড়ে যায়, কেউ আরামে থেকে যায়। কিয়ামতের নির্ধারিত সময় কাউকেই বাদ দেয় না।"
          },
          {
            "en": "At-Tabari carries one report on the verse, with his own chain, from Shahr ibn Hawshab. As printed it is brief: this verse came down with destruction; their appointment is only the Hour. Then Shahr recited from 54:43 to 54:46. These are Shahr's own words, not a hadith of the Prophet ﷺ, and the clipped wording is left as it stands rather than filled out. What it plainly does is read the four verses as one passage, the warning to the deniers and its ending in the Hour.",
            "bn": "তাবারী এ আয়াতে নিজের সনদে একটিমাত্র বর্ণনা আনেন, শাহর ইবন হাওশাব থেকে। ছাপা পাঠে কথাটি সংক্ষিপ্ত: এ আয়াত ধ্বংস নিয়ে নাজিল হয়েছে; তাদের নির্ধারিত সময় কেবল কিয়ামত। তারপর শাহর ৫৪:৪৩ থেকে ৫৪:৪৬ পর্যন্ত তিলাওয়াত করেন। এ কথা শাহরের নিজের, নবী ﷺ-এর হাদিস নয়। ছাঁটা বাক্যটি আমরা যেমন আছে তেমনই রেখেছি, নিজের থেকে পূরণ করিনি। তবে এটুকু স্পষ্ট যে তিনি চারটি আয়াতকে একটি টানা অংশ হিসেবে পড়েছেন: অস্বীকারকারীদের প্রতি সতর্কবাণী, আর তার শেষ কিয়ামতে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Verdict on Anyone Today",
          "bn": "আজকের কারও উপর রায় নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks of the deniers of Quraysh whom 54:43 and 54:44 address, as Ibn Kathir names them, and of the defeat the commentators tie to Badr. It speaks only of what it names. It licenses nothing against any living person or community: no one may name a neighbour, a rival group or a nation as the people whose appointment is the Hour, and no one may treat the account of Badr as a warrant for hostility today. Judgement on that day belongs to Allah alone.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি কুরাইশের সেই অস্বীকারকারীদের কথা বলছে, ৫৪:৪৩ ও ৫৪:৪৪ আয়াত যাদের উদ্দেশে, আর ইবন কাসীরও তাদের এভাবেই চিহ্নিত করেছেন। সঙ্গে বলছে সেই পরাজয়ের কথা, তাফসীরকারেরা যাকে বদরের সঙ্গে যুক্ত করেছেন। আয়াতের শব্দে যা আছে, আয়াত সেটুকুই বলে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কোনো প্রতিবেশী, প্রতিপক্ষ দল বা জাতিকে দেখিয়ে বলা যাবে না যে এদেরই নির্ধারিত সময় কিয়ামত। বদরের বিবরণকেও আজকের শত্রুতার সনদ বানানো যাবে না। সেদিনের বিচার একমাত্র আল্লাহর।"
          },
          {
            "en": "The next two verses go on in the same passage, and they are read here only as pointers. 54:47 says that the criminals are in error and madness, and 54:48 speaks of the day they are dragged into the Fire on their faces and told to taste the touch of Saqar. Their own words belong to their own study. What 54:46 contributes is narrower and steadier: a worldly defeat is not the final reckoning, and the Hour is heavier than any defeat.",
            "bn": "পরের দুটি আয়াত একই অংশে কথাটা এগিয়ে নেয়। এখানে সেগুলোর দিকে শুধু ইশারা করা হলো। ৫৪:৪৭ আয়াত বলে, অপরাধীরা গুমরাহি আর উন্মাদনায় আছে। ৫৪:৪৮ আয়াত বলে সেই দিনের কথা, যেদিন তাদের মুখের ভরে আগুনে টেনে নেওয়া হবে আর বলা হবে, সাকারের স্পর্শ আস্বাদন করো। সেসব আয়াতের আলোচনা তাদের নিজের জায়গায়। ৫৪:৪৬ আয়াত যা দেয়, তা আরও সীমিত, তবে আরও স্থির: দুনিয়ার পরাজয় চূড়ান্ত হিসাব নয়, আর কিয়ামত যেকোনো পরাজয়ের চেয়ে ভারী।"
          }
        ]
      },
      {
        "h": {
          "en": "Measuring Setbacks by the Hour",
          "bn": "কিয়ামতের মাপে বিপদ মাপা"
        },
        "p": [
          {
            "en": "The verse was first heard by people who trusted their numbers. Read today, it asks a quieter question of the reader. What do I treat as the worst thing that could happen to me? A failure, a public loss, a defeat by people I resent? The verse sets every such loss beside the Hour and calls the Hour more calamitous and more bitter. That is no reason to stop caring about this world's hardships. It is a reason not to let them become the measure of everything.",
            "bn": "আয়াতটি প্রথম শুনেছিল এমন লোকেরা, যারা নিজেদের সংখ্যার উপর ভরসা করত। আজ পড়লে আয়াতটি পাঠকের সামনে আরও চুপচাপ একটা প্রশ্ন রাখে। আমার জীবনে সবচেয়ে খারাপ কী ঘটতে পারে বলে আমি ধরে নিই? কোনো ব্যর্থতা, সবার সামনে কোনো ক্ষতি, নাকি যাদের আমি পছন্দ করি না তাদের হাতে হার? আয়াতটি এমন প্রতিটি ক্ষতিকে কিয়ামতের পাশে রাখে, আর কিয়ামতকে বলে আরও ভয়াবহ, আরও তিক্ত। এর মানে এই নয় যে দুনিয়ার কষ্ট নিয়ে আর ভাবতে হবে না। মানে হলো, সেসব কষ্টকে সবকিছুর মাপকাঠি বানানো যাবে না।"
          },
          {
            "en": "It cuts the other way too. A person who has escaped every visible consequence has not escaped the appointment. As-Sa'di's words cover exactly that case: whoever was left to enjoy his pleasures is gathered with whoever was struck down. The Prophet ﷺ recited this verse as he went out to meet the enemy, and he did not stop at the promise of their rout. Even with a victory promised, the Hour stayed in view, and it is the appointment worth getting ready for, before any other.",
            "bn": "কথাটা উল্টো দিকেও খাটে। যে মানুষ চোখে দেখা সব পরিণতি এড়িয়ে গেছে, সে-ও নির্ধারিত সময় এড়াতে পারেনি। সা'দীর কথা ঠিক এ অবস্থাকেই ধরে: দুনিয়ার ভোগে যাকে ছেড়ে রাখা হয়েছিল, তাকেও একত্র করা হবে তার সঙ্গে, যে বিপদে পড়েছিল। নবী ﷺ শত্রুর মুখোমুখি হতে বেরিয়ে যাওয়ার সময় এ আয়াত তিলাওয়াত করেছিলেন, আর তাদের পরাজয়ের প্রতিশ্রুতিতে থেমে যাননি। বিজয়ের প্রতিশ্রুতি পাওয়ার পরও কিয়ামত তাঁর চোখের সামনে ছিল। আর সবকিছুর আগে প্রস্তুতি নিতে হয় সেই নির্ধারিত সময়ের জন্যই।"
          }
        ]
      }
    ]
  },
  "54:48": {
    "sections": [
      {
        "h": {
          "en": "Dragged, Then Spoken To",
          "bn": "টেনে আনা, তারপর সম্বোধন"
        },
        "p": [
          {
            "en": "The verse is nine Arabic words: yawma yushabuna fi n-nari 'ala wujuhihim, dhuqu massa saqar. The Day they are dragged in the Fire on their faces: taste the touch of Saqar. It opens with yawma, the Day, so it hangs on the sentence before it. Verse 54:47 has just said that the criminals are in dalal and su'ur, in error and in a blaze, or in madness. This verse says when that state reaches its end and what the end looks like. Al-Baghawi introduces it with a single clause: then He set out their punishment.",
            "bn": "আরবিতে আয়াতটি ৯টি শব্দের: ইয়াওমা ইউসহাবূনা ফিন নারি আলা উজূহিহিম, যূকূ মাসসা সাকার। যেদিন তাদের মুখের ভরে আগুনের মধ্যে হিঁচড়ে টানা হবে: সাকারের ছোঁয়ার স্বাদ নাও। শুরুর শব্দ ইয়াওমা, অর্থাৎ যেদিন। তাই আয়াতটি আগের বাক্যের সঙ্গে জোড়া। ৫৪:৪৭ আয়াত এইমাত্র বলেছে, অপরাধীরা দালাল আর সু'উরের মধ্যে আছে, মানে গুমরাহী আর জ্বলন্ত আগুনে, কিংবা পাগলামিতে। সে অবস্থার শেষ কবে, আর শেষটা দেখতে কেমন, এ আয়াত তা জানায়। বাগাভী আয়াতটি শুরু করার আগে ছোট্ট একটি বাক্য বলেন: এরপর আল্লাহ তাদের শাস্তির বিবরণ দিলেন।"
          },
          {
            "en": "The verse moves in two steps. First comes a passive verb with no named agent: yushabuna, they are dragged. Al-Baghawi and the Muyassar both gloss it with yujarrun, they are pulled along. Then, with no linking word, comes a plural command: dhuqu, taste. The one who speaks it is not named either. The Arabic passes from what is done to them straight to what is said to them, and the reader is left standing inside the scene, hearing the words at the moment they are spoken, with nothing in between to soften them.",
            "bn": "আয়াতটি এগোয় দুই ধাপে। প্রথমে এমন একটি ক্রিয়া, যেখানে কাজটা কে করছে তার নাম নেই: ইউসহাবূন, তাদের হিঁচড়ে টানা হবে। বাগাভী ও মুয়াসসার দুজনেই এর অর্থ করেছেন ইউজাররূন দিয়ে, অর্থাৎ টেনে নেওয়া হবে। তারপর কোনো সংযোজক শব্দ ছাড়াই বহুবচনের আদেশ: যূকূ, স্বাদ নাও। কে বলছে, সেটাও বলা নেই। তাদের সঙ্গে কী করা হচ্ছে, সেখান থেকে আরবি বাক্য সোজা চলে যায় তাদের কী বলা হচ্ছে সেখানে। পাঠক দাঁড়িয়ে থাকে দৃশ্যের ঠিক ভেতরে, কথাগুলো শোনে যে মুহূর্তে সেগুলো উচ্চারিত হচ্ছে। মাঝখানে নরম করার মতো কিছুই থাকে না।"
          },
          {
            "en": "The verse also sits inside a short closing run. Verse 54:46 has said that the Hour is their appointment, and that the Hour is more calamitous and more bitter. Verse 54:47 names the state of the criminals, and 54:48 shows what the Hour holds for them. Then 54:49 to 54:53 speak of measure and of a record in which every deed, small and great, is written, and 54:54 turns to those who guard themselves, among gardens and a river. The dragged faces and the gardens are only six verses apart.",
            "bn": "সূরার শেষ দিকের ছোট একটি ধারার ভেতরে আয়াতটির জায়গা। ৫৪:৪৬ আয়াত বলেছে, কিয়ামতই তাদের নির্ধারিত সময়, আর কিয়ামত আরও ভয়াবহ, আরও তিক্ত। ৫৪:৪৭ আয়াত জানায় অপরাধীদের অবস্থা, আর ৫৪:৪৮ দেখায় কিয়ামত তাদের জন্য কী নিয়ে আসছে। এরপর ৫৪:৪৯ থেকে ৫৪:৫৩ আয়াতে আছে পরিমাপের কথা, আর এমন এক দফতরের কথা যেখানে ছোট-বড় সব আমল লেখা থাকে। তারপর ৫৪:৫৪ আয়াত ফিরে তাকায় মুত্তাকীদের দিকে, যারা থাকবে বাগান আর নহরের মাঝে। মুখের ভরে টানা মানুষ আর বাগানের মানুষ, দুইয়ের মাঝে মাত্র ছয়টি আয়াত।"
          }
        ]
      },
      {
        "h": {
          "en": "The Criminals of the Verse Before",
          "bn": "আগের আয়াতের অপরাধীরা"
        },
        "p": [
          {
            "en": "At-Tabari names the subject at once: on the Day these criminals are dragged in the Fire on their faces. The pronoun reaches back to al-mujrimin in 54:47, and the passage before that is addressed to Makkah. Verse 54:43 asks whether \"your disbelievers\" are better than the peoples already destroyed, and 54:44 to 54:46 answer their boast of being a united host. Ma'arif al-Qur'an notes that su'ur in 54:47 is read in two ways: as the Hellfire, on one interpretation, and as madness, which is the meaning its own translation follows.",
            "bn": "তাবারী শুরুতেই জানিয়ে দেন কাদের কথা হচ্ছে: যেদিন এই অপরাধীদের মুখের ভরে আগুনের ভেতর টানা হবে। সর্বনামটি ফিরে যায় ৫৪:৪৭ আয়াতের আল-মুজরিমীন শব্দে। তার আগের অংশের সম্বোধন মক্কার দিকে। ৫৪:৪৩ আয়াত জিজ্ঞেস করে, 'তোমাদের কাফিররা' কি আগে ধ্বংস হওয়া জাতিগুলোর চেয়ে ভালো? আর ৫৪:৪৪ থেকে ৫৪:৪৬ আয়াত জবাব দেয় তাদের সেই দম্ভের, যে তারা এক সংঘবদ্ধ দল। মাআরিফুল কুরআন জানায়, ৫৪:৪৭ আয়াতের সু'উর শব্দটি দুইভাবে বোঝা হয়। একটি ব্যাখ্যায় এর মানে জাহান্নামের আগুন। অন্য অর্থ পাগলামি, আর তাদের নিজেদের অনুবাদ এই দ্বিতীয় অর্থটিই নিয়েছে।"
          },
          {
            "en": "Ibn Kathir, in the abridged English, describes the criminals as led away from the truth and caught in confusion because of the doubt and uncertainty they live in, and he adds that the description fits every disbeliever and every innovator, of whatever kind. The Muyassar, which treats 54:47 and 54:48 together, says it more briefly: the criminals are lost, wandering from the truth, in toil and punishment. That is a description of a kind of conduct and its end. It is not a list of names, and the article returns to that difference before it closes.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ অপরাধীদের বর্ণনা দেয় এভাবে: তারা সত্য থেকে দূরে সরে গেছে, আর যে সন্দেহ ও অনিশ্চয়তায় তারা ডুবে আছে, তার কারণে বিভ্রান্তিতে ঘেরা। তিনি যোগ করেন, এ বর্ণনা খাটে প্রত্যেক কাফির আর প্রত্যেক বিদআতির উপর, সে যে ধরনেরই হোক। মুয়াসসার ৫৪:৪৭ ও ৫৪:৪৮ আয়াত একসঙ্গে ব্যাখ্যা করে, আর কথাটা বলে আরও সংক্ষেপে: অপরাধীরা সত্য থেকে পথ হারিয়ে ঘুরছে, কষ্ট আর শাস্তির মধ্যে। এ হলো এক ধরনের আচরণ আর তার পরিণতির বর্ণনা, কারও নামের তালিকা নয়। লেখার শেষ দিকে এই পার্থক্যে আবার ফিরে আসা হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Led as They Lived",
          "bn": "যেমন জীবন, তেমন টেনে নেওয়া"
        },
        "p": [
          {
            "en": "Ibn Kathir reads 54:48 as the mirror of 54:47. Just as they were in su'ur, in doubt and wavering, that state left them the Fire as its inheritance; and just as they were astray, they are dragged in it on their faces, not knowing where they are being taken. On his reading the match is close. Dalal is losing the road, and here they are moved along a road they cannot see. Su'ur, whether it is read as a blaze or as a frenzy of the mind, is answered by a real burning. The end takes the shape of the life.",
            "bn": "ইবন কাসীর ৫৪:৪৮ আয়াতকে পড়েন ৫৪:৪৭-এর প্রতিচ্ছবি হিসেবে। তারা যেমন সু'উরে ছিল, সন্দেহ আর দোদুল্যমানতায়, সেই অবস্থাই উত্তরাধিকার হিসেবে তাদের আগুনে পৌঁছে দিয়েছে। আর তারা যেমন পথভ্রষ্ট ছিল, তেমনি আগুনের ভেতরে তাদের মুখের ভরে টানা হবে, কোথায় নেওয়া হচ্ছে তা তারা জানবে না। তাঁর ব্যাখ্যায় মিলটা খুব কাছাকাছি। দালাল মানে পথ হারানো, আর এখানে তাদের এমন পথে টেনে নেওয়া হচ্ছে, যা তারা দেখতে পায় না। সু'উরকে জ্বলন্ত আগুন ধরা হোক বা মনের উন্মত্ততা, তার জবাব আসে সত্যিকারের দহনে। জীবনের চেহারাই শেষে পরিণতির চেহারা হয়ে ফেরে।"
          },
          {
            "en": "As-Sa'di looks at the face itself. It is, he says, the noblest of a person's limbs, and its pain is sharper than the pain of any other; so by this they are humiliated and disgraced. The dragging is therefore not only pain but loss of honour, done to the part of the body that carries a person's dignity before others. The Qur'an returns to the same image in other places. Verse 25:34 speaks of those who are gathered on their faces to Hell, and 33:66 of a Day when their faces are turned over in the Fire.",
            "bn": "সা'দী তাকান মুখের দিকে। তিনি বলেন, মানুষের অঙ্গগুলোর মধ্যে মুখ সবচেয়ে সম্মানিত, আর এর ব্যথা অন্য যেকোনো অঙ্গের ব্যথার চেয়ে তীব্র। তাই এভাবে টেনে তাদের লাঞ্ছিত আর অপদস্থ করা হয়। কাজেই এ টানা শুধু যন্ত্রণা নয়, সম্মান কেড়ে নেওয়াও। আর তা করা হয় শরীরের সেই অংশের সঙ্গে, যা অন্যদের সামনে মানুষের মর্যাদা বয়ে বেড়ায়। কুরআন অন্য জায়গাতেও এ ছবিতে ফিরে আসে। ২৫:৩৪ আয়াত তাদের কথা বলে, যাদের মুখের ভরে জাহান্নামের দিকে জড়ো করা হবে। আর ৩৩:৬৬ আয়াত বলে সেই দিনের কথা, যেদিন আগুনে তাদের মুখ উল্টেপাল্টে দেওয়া হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "In the Fire, or Into It",
          "bn": "আগুনের ভেতরে, নাকি আগুনের দিকে"
        },
        "p": [
          {
            "en": "The preposition is fi, in. At-Tabari reports that some took fi n-nari here in the sense of ila n-nar, to the Fire, so that the dragging is the journey towards it rather than a movement within it. He adds that this is mentioned as the wording in the reading of Abdullah: yushabuna ila n-nari 'ala wujuhihim. At-Tabari's own gloss keeps fi, dragged in the Fire, and he gives the other view as a report without arguing against it. Both pictures show the same humiliation, seen at two points along one road.",
            "bn": "শব্দটি হলো ফী, যার অর্থ ভেতরে। তাবারী জানান, কেউ কেউ এখানে ফিন নার কথাটিকে ইলান নার অর্থে নিয়েছেন, মানে আগুনের দিকে। সে হিসেবে টানাটা আগুনের দিকে যাত্রা, আগুনের ভেতরে চলাচল নয়। তিনি আরও বলেন, উল্লেখ আছে যে আবদুল্লাহর কিরাআতে শব্দগুলো এরকম: ইউসহাবূনা ইলান নারি আলা উজূহিহিম। তাবারীর নিজের ব্যাখ্যায় ফী-ই থাকে, অর্থাৎ আগুনের ভেতরে টানা। অন্য মতটি তিনি বর্ণনা হিসেবে আনেন, তার বিরুদ্ধে যুক্তি দেন না। দুই ছবিতেই একই লাঞ্ছনা, শুধু একই পথের দুই জায়গা থেকে দেখা।"
          },
          {
            "en": "Between the dragging and the command, something is left unsaid. At-Tabari supplies it: it is said to them, taste the touch of Saqar. He explains that the words \"it is said to them\" were dropped because the sense of the speech already shows them. Al-Qurtubi, al-Baghawi, as-Sa'di and the Muyassar all supply the same phrase. Ibn Kathir adds the manner of it: the words are spoken to them by way of rebuke and reproach, taqri'an wa-tawbikhan. The command to taste is not an offer of anything. It is the reproach itself, spoken over them.",
            "bn": "টেনে নেওয়া আর আদেশের মাঝখানে একটা কথা উহ্য আছে। তাবারী সেটা পূরণ করে দেন: তাদের বলা হবে, সাকারের ছোঁয়ার স্বাদ নাও। তিনি বুঝিয়ে বলেন, 'তাদের বলা হবে' কথাটা বাদ পড়েছে, কারণ বক্তব্যের ধারাই তা বুঝিয়ে দেয়। কুরতুবী, বাগাভী, সা'দী আর মুয়াসসার সবাই একই কথা জুড়ে দেন। ইবন কাসীর বলার ধরনটাও জানান: কথাগুলো তাদের বলা হবে ধমক আর ভর্ৎসনা হিসেবে, তাকরীআন ওয়া তাওবীখান। স্বাদ নেওয়ার এ আদেশ কিছু দেওয়ার প্রস্তাব নয়। এটাই খোদ ভর্ৎসনা, তাদের উপর উচ্চারিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Tasting a Touch",
          "bn": "ছোঁয়ার স্বাদ"
        },
        "p": [
          {
            "en": "At-Tabari raises the obvious question himself: how can the touch of Saqar be tasted, and does it have a flavour to taste? He says the scholars differed. Some said the phrase is figurative speech, as one says, how did you find the taste of the beating? Another said it is like saying, I found the touch of the fever, meaning the first of it that reached me, and in the same way, I found the taste of your pardon. He records both answers and does not choose between them, so they stand here side by side.",
            "bn": "স্বাভাবিক প্রশ্নটা তাবারী নিজেই তোলেন: সাকারের ছোঁয়ার আবার স্বাদ নেওয়া যায় কীভাবে? তার কি কোনো স্বাদ আছে? তিনি বলেন, এ নিয়ে আলেমদের মতভেদ আছে। কেউ বলেছেন, এটা রূপক কথা, যেমন লোকে বলে, মারের স্বাদ কেমন লাগল? আরেকজন বলেছেন, এটা তেমন, যেমন কেউ বলে, জ্বরের ছোঁয়া পেলাম, মানে জ্বরের প্রথম যেটুকু গায়ে লাগল। একইভাবে বলা হয়, তোমার ক্ষমার স্বাদ পেলাম। তিনি দুটো জবাবই লিখে রাখেন, কোনোটাকে বেছে নেন না। তাই এখানেও দুটো পাশাপাশি রইল।"
          },
          {
            "en": "Others name what is tasted. Al-Qurtubi defines its touch as the pain they find as they fall into it. As-Sa'di expands the command: taste the pain of the Fire, its anguish, its fury and its flame. The Muyassar renders it as taste the severity of the punishment of Jahannam. These are fuller statements of one meaning rather than rival readings. On the second view at-Tabari records, even the word touch names only the first of what reaches them, and the verse does not go on to say what follows it.",
            "bn": "অন্যরা জানান, কীসের স্বাদ নিতে বলা হচ্ছে। কুরতুবী ছোঁয়ার সংজ্ঞা দেন এভাবে: আগুনে পড়ার সময় তারা যে ব্যথা পায়। সা'দী আদেশটাকে খুলে বলেন: আগুনের যন্ত্রণা, তার দুঃখ, তার ক্রোধ আর তার লেলিহান শিখার স্বাদ নাও। মুয়াসসার বলে: জাহান্নামের শাস্তির কঠোরতার স্বাদ নাও। এগুলো পরস্পরবিরোধী ব্যাখ্যা নয়, একই অর্থের আরও পূর্ণ বিবরণ। তাবারীর বর্ণিত দ্বিতীয় মত অনুযায়ী 'ছোঁয়া' শব্দটি তাদের কাছে যা পৌঁছায় তার কেবল প্রথম অংশের নাম। এর পরে কী আসে, আয়াত তা আর বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Name, Several Accounts",
          "bn": "এক নাম, কয়েক রকম ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Saqar is a proper name, and the commentators do not define it the same way. At-Tabari says it is the name of one of the gates of Jahannam. Al-Qurtubi calls it one of the names of Jahannam, like Laza and Jahannam itself, and he also relays from 'Ata' that Saqar is the sixth level of Jahannam. These are three different answers: a gate, the whole, and a level. None of the texts fetched for this verse settles between them, so the article keeps all three as they are reported.",
            "bn": "সাকার একটি নাম, আর তাফসীরকারেরা একে একইভাবে ব্যাখ্যা করেননি। তাবারী বলেন, এটা জাহান্নামের দরজাগুলোর একটির নাম। কুরতুবী বলেন, এটা জাহান্নামের নামগুলোর একটি, যেমন লাযা, যেমন জাহান্নাম নিজে। তিনি আতা থেকে এটাও বর্ণনা করেন যে সাকার জাহান্নামের ষষ্ঠ স্তর। জবাব তাহলে তিনটি: একটি দরজা, পুরো জাহান্নাম, আর একটি স্তর। এ আয়াতের জন্য যে লেখাগুলো পড়া হয়েছে, তার কোনোটিই এর মীমাংসা করে না। তাই তিনটি মতই এখানে যেভাবে বর্ণিত, সেভাবে রাখা হলো।"
          },
          {
            "en": "Both at-Tabari and al-Qurtubi note a point of grammar: the word does not take the full case ending, because it is a definite feminine name. Al-Qurtubi also gives an etymology from the grammarian Qutrub: saqarathu sh-shams, the sun scorched him and changed his colour, and a yawm musmaqirr is a day of fierce heat. The Qur'an itself treats the name as weighty. In 74:26 and 74:27 Allah says, I will drive him into Saqar, and what can make you know what Saqar is? In 74:40 to 74:42 those in the gardens ask the criminals what brought them into Saqar.",
            "bn": "তাবারী আর কুরতুবী দুজনেই শব্দটির আরবি রূপ নিয়ে একটি কথা বলেন: স্ত্রীলিঙ্গের নির্দিষ্ট নাম বলে এর শেষে পুরো স্বরচিহ্ন বসে না। কুরতুবী আরবি ভাষাবিদ কুতরুব থেকে শব্দটির উৎসও জানান: সাকারাতহুশ শামস, মানে রোদ তাকে ঝলসে দিয়েছে, গায়ের রং বদলে দিয়েছে। আর ইয়াওমুন মুসমাকির মানে প্রচণ্ড গরমের দিন। কুরআনও নামটিকে হালকাভাবে নেয় না। ৭৪:২৬ ও ৭৪:২৭ আয়াতে আল্লাহ বলেন, আমি তাকে সাকারে নিক্ষেপ করব, আর তুমি কি জানো সাকার কী? ৭৪:৪০ থেকে ৭৪:৪২ আয়াতে জান্নাতের বাগানে থাকা লোকেরা অপরাধীদের জিজ্ঞেস করে, কীসে তোমাদের সাকারে নিয়ে এল?"
          }
        ]
      },
      {
        "h": {
          "en": "A Quarrel About Measure",
          "bn": "পরিমাপ নিয়ে বিবাদ"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens his comment on this verse with a report that Muslim collects in his Sahih. Abu Hurayra said: \"The polytheists of Quraysh came disputing with the Messenger of Allah ﷺ about qadar, and then there was revealed: The Day they are dragged in the Fire on their faces, taste the touch of Saqar. Indeed, We created everything by measure.\" At-Tirmidhi records the same report (3290) through the same chain from Abu Hurayra, and he grades it himself: hasan sahih. It is the one sound narration attached to this verse in the sources read here.",
            "bn": "কুরতুবী এ আয়াতের আলোচনা শুরু করেন এমন একটি বর্ণনা দিয়ে, যা মুসলিম তাঁর সহীহ গ্রন্থে সংকলন করেছেন। আবূ হুরায়রা (রাঃ) বলেন: 'কুরাইশের মুশরিকরা তাকদীর নিয়ে রাসূলুল্লাহ ﷺ-এর সঙ্গে বিতর্ক করতে এল। তখন নাযিল হলো: যেদিন তাদের মুখের ভরে আগুনের মধ্যে টানা হবে, সাকারের ছোঁয়ার স্বাদ নাও। নিশ্চয়ই আমি সব কিছু সৃষ্টি করেছি নির্ধারিত পরিমাপে।' তিরমিযী একই বর্ণনা (৩২৯০) আবূ হুরায়রা (রাঃ) পর্যন্ত একই সনদে এনেছেন, আর নিজেই একে হাসান সহীহ বলেছেন। এখানে পড়া উৎসগুলোর মধ্যে এ আয়াতের সঙ্গে যুক্ত সহীহ বর্ণনা এটিই।"
          },
          {
            "en": "The report binds 54:48 to the verse after it. The disputants of that hour were polytheists of Quraysh arguing against the divine decree, and the answer came in two verses: a scene of the Fire, then the statement in 54:49 that everything was created bi-qadar, by measure. That second verse deserves its own reading; here it explains what the threat was answering. Ibn Kathir, in the abridged English, cites further narrations about people who would later deny the decree, but the texts read for this verse give no collector's grading for them, so they are left out.",
            "bn": "বর্ণনাটি ৫৪:৪৮ আয়াতকে পরের আয়াতের সঙ্গে বেঁধে দেয়। সেদিনের বিতর্ককারীরা ছিল কুরাইশের মুশরিক, যারা আল্লাহর নির্ধারণের বিরুদ্ধে তর্ক করছিল। জবাব এল দুটি আয়াতে: প্রথমে আগুনের একটি দৃশ্য, তারপর ৫৪:৪৯ আয়াতের ঘোষণা যে সব কিছু সৃষ্টি হয়েছে বি-কাদার, নির্ধারিত পরিমাপে। সেই দ্বিতীয় আয়াত আলাদা পাঠের দাবি রাখে। এখানে শুধু এটুকু বোঝা যায়, হুমকিটা কোন কথার জবাবে এসেছিল। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ পরে তাকদীর অস্বীকার করবে এমন লোকদের নিয়ে আরও কিছু বর্ণনা আনে। কিন্তু এ আয়াতের জন্য আনা পাঠগুলোতে সেগুলোর ব্যাপারে কোনো সংকলকের মান নির্ণয় নেই, তাই সেগুলো বাদ রাখা হলো।"
          },
          {
            "en": "Al-Qurtubi follows it with a second narration from Muslim, through Tawus. Tawus said he met Companions of the Messenger of Allah ﷺ who said, everything is by measure, and he heard Abdullah ibn Umar say that the Messenger of Allah ﷺ said: \"Everything is by measure, even incapacity and ability\", or \"ability and incapacity\". This is a general teaching on the decree. It is not a report about why 54:48 came down, and it sits with this verse only through the measure named in 54:49.",
            "bn": "কুরতুবী এর পরে মুসলিম থেকে তাউসের সূত্রে দ্বিতীয় একটি বর্ণনা আনেন। তাউস বলেন, তিনি রাসূলুল্লাহ ﷺ-এর কয়েকজন সাহাবীকে পেয়েছেন, যাঁরা বলতেন, সব কিছুই নির্ধারিত পরিমাপে। আর তিনি আবদুল্লাহ ইবন উমার (রাঃ)-কে বলতে শুনেছেন, রাসূলুল্লাহ ﷺ বলেছেন: 'সব কিছুই নির্ধারিত পরিমাপে, এমনকি অক্ষমতা আর দক্ষতাও', কিংবা 'দক্ষতা আর অক্ষমতাও'। এটা তাকদীর বিষয়ে একটি সাধারণ শিক্ষা, ৫৪:৪৮ আয়াত কেন নাযিল হলো তার বর্ণনা নয়। এ আয়াতের সঙ্গে এর সম্পর্ক কেবল ৫৪:৪৯ আয়াতে উল্লিখিত পরিমাপের সূত্রে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Label for Neighbours",
          "bn": "প্রতিবেশীর গায়ে লাগানোর তকমা নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: the end of those it calls criminals, and the report ties its revelation to polytheists of Quraysh who disputed with the Prophet ﷺ in his lifetime. It licenses nothing against any living person or community. No reader may point at a neighbour, a group or a questioner and say, that face will be dragged. Someone who asks about the decree, struggles with it, or seeks to understand it is not the disputant of that report. The judgement on that Day belongs to Allah alone.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি ঠিক ততটুকুই বর্ণনা করে, যতটুকু এর ভাষা বর্ণনা করে: যাদের সে অপরাধী বলেছে, তাদের পরিণতি। আর বর্ণনাটি এর নাযিলকে বেঁধে দেয় কুরাইশের সেই মুশরিকদের সঙ্গে, যারা নবী ﷺ-এর জীবদ্দশায় তাঁর সঙ্গে বিতর্ক করেছিল। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না। প্রতিবেশী, কোনো দল বা কোনো প্রশ্নকারীর দিকে আঙুল তুলে কেউ বলতে পারে না, ওই মুখই টানা হবে। যে তাকদীর নিয়ে প্রশ্ন করে, মনের ভেতর এ নিয়ে লড়াই করে বা বুঝতে চায়, সে ওই বর্ণনার বিতর্ককারী নয়। সেদিনের বিচার শুধুই আল্লাহর হাতে।"
          },
          {
            "en": "What the verse does hand the reader is a mirror. Ibn Kathir's reading ties the end to doubt and wavering that were never resolved, and to a road walked without knowing where it led. As-Sa'di's reading points at the face, the noblest part of a person. Both are about me before they are about anyone else. The face that can be lowered freely in prostration today is the same face this verse shows pulled along the ground. Choosing humility now, and taking honest doubts to people of knowledge, is the answer the verse leaves open.",
            "bn": "আয়াতটি পাঠকের হাতে যা তুলে দেয়, তা এক আয়না। ইবন কাসীরের ব্যাখ্যা পরিণতিকে বেঁধে দেয় এমন সন্দেহ আর দোদুল্যমানতার সঙ্গে, যার কখনো মীমাংসা হয়নি, আর এমন পথের সঙ্গে, যার শেষ কোথায় না জেনেই হাঁটা হয়েছে। সা'দীর ব্যাখ্যা আঙুল রাখে মুখের উপর, মানুষের সবচেয়ে সম্মানিত অঙ্গে। দুটোই অন্য কারও আগে আমার নিজের কথা। আজ যে মুখ নিজের ইচ্ছায় সিজদায় মাটিতে রাখা যায়, এ আয়াত সেই মুখকেই দেখায় মাটিতে ঘষটে টানা অবস্থায়। এখনই বিনয় বেছে নেওয়া, আর মনের সৎ সন্দেহগুলো আলেমদের কাছে নিয়ে যাওয়া, এ আয়াত সেই জবাবের দরজাই খোলা রেখেছে।"
          }
        ]
      }
    ]
  },
  "54:49": {
    "sections": [
      {
        "h": {
          "en": "A Calm Line After Saqar",
          "bn": "সাকারের পরে শান্ত এক বাক্য"
        },
        "p": [
          {
            "en": "Inna kulla shay'in khalaqnahu bi-qadar: indeed, every thing, We created it by a measure. The verse is five Arabic words, and it stands in a severe place. In 54:48 the criminals are dragged in the Fire and told to taste the touch of Saqar. In 54:50 Allah's command is as quick as a glance, and 54:51 recalls the peoples already destroyed. Between them comes a sentence with no threat in its own words.",
            "bn": "ইন্না কুল্লা শাইয়িন খালাকনাহু বিকাদার: নিশ্চয়ই প্রতিটি জিনিস আমি সৃষ্টি করেছি নির্ধারিত পরিমাপে। আরবিতে মাত্র পাঁচটি শব্দ, কিন্তু চারপাশটা কঠিন। ৫৪:৪৮ আয়াতে অপরাধীদের আগুনে টানা হয়, বলা হয় সাকারের ছোঁয়ার স্বাদ নিতে। ৫৪:৫০ আয়াতে আল্লাহর আদেশ চোখের পলকের মতো দ্রুত, আর ৫৪:৫১ মনে করিয়ে দেয় আগের ধ্বংস হওয়া জাতিগুলোর কথা। মাঝখানের এ বাক্যের নিজের শব্দে কোনো হুমকি নেই।"
          },
          {
            "en": "How wide is every thing? As-Sa'di answers that it takes in all created beings and the worlds above and below. Allah alone created them; they have no creator but Him, and He has no partner in creating them. Al-Qurtubi carries the same width from things to events: nothing takes place in the upper world or the lower except that it comes from Allah's knowledge, His power and His will.",
            "bn": "'প্রতিটি জিনিস' কথাটা কত বড়? সা'দী বলেন, এর মধ্যে পড়ে সমস্ত সৃষ্টি, উপরের জগৎ আর নিচের জগৎ। একা আল্লাহই এদের সৃষ্টি করেছেন। তিনি ছাড়া এদের কোনো স্রষ্টা নেই, সৃষ্টির কাজে তাঁর কোনো শরিকও নেই। কুরতুবী এই ব্যাপ্তিকে জিনিস থেকে নিয়ে যান ঘটনার দিকে: উপরের বা নিচের জগতে এমন কিছুই ঘটে না, যা আল্লাহর জ্ঞান, ক্ষমতা আর ইচ্ছা থেকে আসেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Measure That Suits It",
          "bn": "যার যেমন মাপ মানায়"
        },
        "p": [
          {
            "en": "At-Tabari explains bi-qadar in a short phrase: bi-miqdarin qaddarnahu wa qadaynahu, by a measure that We measured out and decreed. The Muyassar uses the same words. Al-Baghawi adds a saying of al-Hasan that brings the sentence close to each creature: Allah measured for every thing of His creation the measure that is fitting for it. In al-Hasan's words the measure is not a bare limit laid on things from outside.",
            "bn": "বিকাদার কথাটা তাবারী বোঝান ছোট একটি বাক্যাংশে: বিমিকদারিন কাদ্দারনাহু ওয়া কাদাইনাহু, এমন এক পরিমাপে, যা আমি মেপে দিয়েছি ও ফয়সালা করেছি। মুয়াসসারেও একই শব্দ। বাগাভী এর সঙ্গে হাসানের একটি উক্তি আনেন, যা কথাটাকে প্রতিটি সৃষ্টির কাছে নিয়ে আসে: আল্লাহ তাঁর সৃষ্টির প্রতিটি জিনিসের জন্য সেই মাপ ঠিক করেছেন, যা তার জন্য মানানসই। হাসানের কথায় এ মাপ বাইরে থেকে চাপানো নিছক সীমা নয়।"
          },
          {
            "en": "Ma'arif al-Qur'an begins from this plain sense. Literally, it says, qadar means measure, and to create by it is to create with proper proportion; the verse can carry that meaning. Its example is the reader's own hand. The fingers are not equal in length. The length and breadth of arms and legs are wisely set, and bones, muscles and skin are made able to stretch and contract. Look at any part of any limb, it says, and wonders of divine wisdom open up.",
            "bn": "মাআরিফুল কুরআন শুরু করে এই সোজা অর্থ থেকে। তার কথায়, কাদার শব্দের আক্ষরিক অর্থ পরিমাপ, আর পরিমাপে সৃষ্টি করা মানে ঠিকঠাক অনুপাতে সৃষ্টি করা। এ আয়াতে সে অর্থ নেওয়া যায়। উদাহরণটা পাঠকের নিজের হাত। আঙুলগুলো সমান লম্বা নয়। হাত-পায়ের দৈর্ঘ্য-প্রস্থ প্রজ্ঞার সঙ্গে বসানো, আর হাড়, পেশি ও চামড়া এমনভাবে গড়া যে টানলে বাড়ে, আবার গুটিয়ে আসে। যে কোনো অঙ্গের যে কোনো অংশে তাকালেই আল্লাহর প্রজ্ঞার বিস্ময় খুলে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Known, Written, Then Made",
          "bn": "আগে জানা, লেখা, তারপর সৃষ্টি"
        },
        "p": [
          {
            "en": "Ma'arif then gives the second sense: qadar as taqdir, the divine decree. Most authorities on tafsir, it says, take the word this way here because of the hadith on the verse. Al-Baghawi's own gloss belongs to this side: what We created is decreed and written in the Preserved Tablet. As-Sa'di says Allah created things by a decree that His knowledge preceded and His pen wrote, with its time, its amount and every quality it contains. And that, he adds, is easy for Allah.",
            "bn": "এরপর মাআরিফ দ্বিতীয় অর্থটি আনে: কাদার মানে তাকদীর, আল্লাহর নির্ধারণ। তার ভাষ্যে, এ আয়াত নিয়ে আসা হাদীসের কারণে তাফসীরের বেশির ভাগ ইমাম এখানে এ অর্থই নেন। বাগাভীর নিজের ব্যাখ্যাও এ দিকেই: আমি যা সৃষ্টি করেছি তা নির্ধারিত, আর লাওহে মাহফুযে লেখা। সা'দী বলেন, আল্লাহ সব কিছু সৃষ্টি করেছেন এমন এক ফয়সালায়, যার আগে থেকেই ছিল তাঁর জ্ঞান আর যা তাঁর কলম লিখে রেখেছে: তার সময়, তার পরিমাণ, তার ভেতরের প্রতিটি গুণসহ। আর তা আল্লাহর জন্য সহজ, এ কথাও তিনি জুড়ে দেন।"
          },
          {
            "en": "Al-Qurtubi sets this out as an order. Allah knew the amounts of things, their states and their times before bringing them into being; then He brought into being what He already knew He would, in the way He already knew. Ibn Kathir defines the prior decree in a similar pair: His knowledge of things before they exist, and His writing of them before they are made. He and al-Baghawi both place here the narration in Sahih Muslim (2653) about the measures written before the heavens and the earth; its wording is in the reflection on 85:19.",
            "bn": "কুরতুবী কথাটা সাজান ক্রম ধরে। জিনিসগুলো অস্তিত্বে আসার আগেই আল্লাহ জানতেন তাদের পরিমাণ, অবস্থা আর সময়। তারপর যা সৃষ্টি করবেন বলে তাঁর জানা ছিল, তা-ই সৃষ্টি করলেন, ঠিক যেভাবে জানা ছিল সেভাবে। ইবন কাসীরও আগাম নির্ধারণকে বোঝান দুটি কথায়: হওয়ার আগেই সব কিছু জানা, আর সৃষ্টির আগেই তা লিখে রাখা। আসমান-জমিনের আগে লেখা পরিমাপ নিয়ে সহীহ মুসলিমের বর্ণনাটি (২৬৫৩) তিনি ও বাগাভী দুজনেই এখানে আনেন। তার ভাষ্য আছে ৮৫:১৯ আয়াতের আলোচনায়।"
          },
          {
            "en": "Do the two senses compete? Ma'arif lays them side by side. At-Tabari's gloss already holds both verbs, We measured and We decreed. Ibn Kathir reads the verse with 25:2, where Allah created every thing and measured it out, and with 87:1 to 87:3, where He created and proportioned, measured and guided: He set a measure, and guided the creatures to it. The reflection on 25:2 follows a similar pair of meanings there, one about a thing's form and one about its course.",
            "bn": "দুই অর্থ কি একে অন্যের বিরুদ্ধে? মাআরিফ দুটিকে পাশাপাশি রাখে। তাবারীর ব্যাখ্যায় দুটি ক্রিয়াই আছে: আমি মেপেছি, আমি ফয়সালা করেছি। ইবন কাসীর আয়াতটি পড়েন ২৫:২-এর সঙ্গে, যেখানে আল্লাহ সব কিছু সৃষ্টি করে তার মাপ ঠিক করেছেন। সঙ্গে রাখেন ৮৭:১ থেকে ৮৭:৩ আয়াতও, যেখানে তিনি সৃষ্টি করে সুঠাম করেছেন, মাপ দিয়েছেন আর পথ দেখিয়েছেন। অর্থাৎ তিনি মাপ ঠিক করেছেন, আর সৃষ্টিকে সেদিকে চালিয়েছেন। ২৫:২ আয়াতের আলোচনায় কাছাকাছি দুটি অর্থ আছে: একটি জিনিসের গড়ন নিয়ে, অন্যটি তার চলার পথ নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Vowel, No Exceptions",
          "bn": "এক হরকত, কোনো ব্যতিক্রম নেই"
        },
        "p": [
          {
            "en": "The word kulla, every, ends in a, the ending of an object. At-Tabari reports that the scholars of Arabic differed over why. Some grammarians of Basra compared it to the speech of those who say 'Abda-llahi darabtuhu, 'Abdullah, I struck him, which they called frequent among the Arabs. Others said that after inna, indeed We, the verb We created has a better claim to come next than its object does, so the object ending was preferred. At-Tabari judges the second explanation nearer to what is correct.",
            "bn": "কুল্লা, অর্থাৎ 'প্রতিটি', শব্দটির শেষে যবর, যা কর্মের চিহ্ন। কেন যবর, তা নিয়ে আরবি ভাষাবিদদের মতভেদ তাবারী তুলে ধরেন। বসরার কোনো কোনো ব্যাকরণবিদ একে মিলিয়েছেন তাদের কথার সঙ্গে, যারা বলে 'আবদাল্লাহি দারাবতুহু', আবদুল্লাহ, তাকে আমি মেরেছি। তাঁদের মতে আরবদের মুখে এমন কথা অনেক। অন্যরা বলেন, ইন্না, 'নিশ্চয়ই আমি', বলার পর কর্মের চেয়ে 'সৃষ্টি করেছি' ক্রিয়াটিরই আগে আসার দাবি বেশি। তাই কর্মের চিহ্নটাই বেছে নেওয়া হয়েছে। তাবারীর বিচারে দ্বিতীয় ব্যাখ্যাটিই বেশি সঠিক।"
          },
          {
            "en": "The point is more than grammar. Could khalaqnahu be only a description, every thing that We created? The explanation at-Tabari prefers calls that far-fetched, because the meaning is: We created every thing by a measure. Al-Qurtubi also rejects it, and says the a ending points more strongly to generality over all that Allah has created, since the sentence in full would read, We created every thing by a measure. Heard this way, the measure belongs to the making of every thing, not to one class of things.",
            "bn": "ব্যাপারটা শুধু ব্যাকরণের নয়। খালাকনাহু কি কেবল একটা বিশেষণ হতে পারে, মানে 'আমার সৃষ্টি করা প্রতিটি জিনিস'? তাবারী যে ব্যাখ্যাকে এগিয়ে রাখেন, তাতে একে দূরের কথা বলা হয়েছে, কারণ অর্থ হলো: আমি প্রতিটি জিনিস সৃষ্টি করেছি পরিমাপে। কুরতুবীও এ সম্ভাবনা মানেন না। তাঁর মতে যবর থাকায় আল্লাহর সমস্ত সৃষ্টিকে শামিল করার অর্থ আরও জোরালো হয়, কেননা পুরো করে বললে বাক্যটি দাঁড়ায়: আমি সৃষ্টি করেছি প্রতিটি জিনিস, পরিমাপে। এভাবে শুনলে মাপ কেবল বিশেষ কোনো দলের জিনিসের জন্য নয়, সব কিছুর সৃষ্টির মধ্যেই মাপ আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Measured Does Not Mean Deserved",
          "bn": "মাপা মানেই প্রাপ্য শাস্তি নয়"
        },
        "p": [
          {
            "en": "Good and harm lie inside the word as well. At-Tabari relays from Ibn 'Abbas (RA) his explanation of this verse: Allah created all the creatures by a measure, and created good and evil for them by a measure; the best of good is happiness, and the worst of evil is wretchedness. The two words he ends on, sa'ada and shaqa', share their roots with the pair in 11:105, where on the Last Day some are wretched and some happy. His scale reaches past comfort and pain to where a life arrives.",
            "bn": "ভালো আর মন্দও এ শব্দের ভেতরে পড়ে। তাবারী ইবন আব্বাস (রাঃ) থেকে এ আয়াতের ব্যাখ্যা আনেন: আল্লাহ সমস্ত সৃষ্টিকে পরিমাপে সৃষ্টি করেছেন, তাদের জন্য ভালো ও মন্দও সৃষ্টি করেছেন পরিমাপে। সবচেয়ে বড় ভালো হলো সৌভাগ্য, আর সবচেয়ে বড় মন্দ হলো দুর্ভাগ্য। শেষের দুটি শব্দ, সাআদা ও শাকা, এসেছে ১১:১০৫ আয়াতের জোড়া শব্দের একই ধাতু থেকে। সেখানে শেষ দিনে কেউ হতভাগা, কেউ সৌভাগ্যবান। তাঁর মাপকাঠি তাই আরাম আর কষ্টে থেমে থাকে না, জীবন শেষে কোথায় পৌঁছায় সে পর্যন্ত যায়।"
          },
          {
            "en": "Something must be said here for anyone reading this in pain. The verse says that things are measured; it does not say that a hardship is a penalty. None of the commentaries read here uses it to explain why a particular person fell ill, lost a child or stayed poor, and no one should use it that way at a bedside. What it offers the sufferer is narrower and kinder: this did not escape Allah's knowledge. The reflections on 57:22 and 64:11 take up how a heart carries such a blow.",
            "bn": "যিনি কষ্টের মধ্যে বসে এটা পড়ছেন, তাঁর জন্য একটা কথা বলা দরকার। আয়াত বলে সব কিছু মাপা। কোনো বিপদ যে শাস্তি, সে কথা বলে না। একজন মানুষ কেন অসুস্থ হলেন, কেন সন্তান হারালেন, কেন অভাব কাটল না, তার কারণ বোঝাতে এখানে পড়া কোনো তাফসীর এ আয়াত টানেনি। রোগীর বিছানার পাশে দাঁড়িয়ে কারও এভাবে আয়াতটি শোনানো উচিত নয়। কষ্টে থাকা মানুষকে আয়াত যা দেয় তা ছোট, কিন্তু কোমল: এ ঘটনা আল্লাহর জ্ঞানের বাইরে ঘটেনি। এমন আঘাত মন কীভাবে বহন করে, সে আলোচনা আছে ৫৭:২২ ও ৬৪:১১ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Argument Quraysh Brought",
          "bn": "কুরাইশ যে তর্ক এনেছিল"
        },
        "p": [
          {
            "en": "The verse has an occasion. Sahih Muslim (2657) records from Abu Hurayra (RA) that polytheists of Quraysh came to argue with the Messenger of Allah ﷺ about qadar, and 54:48 and 54:49 were revealed; the reflection on 54:48 gives the wording. At-Tirmidhi records it too (2157 and 3290) and grades it hasan sahih. The versions differ over where the revealed passage begins: some in at-Tabari name 54:49 alone and another names 54:47, while al-Baghawi's runs from 54:47 to 54:49. At-Tabari concludes that Allah threatened these criminals for denying qadar along with their disbelief in Him.",
            "bn": "আয়াতটি নাযিলের একটি উপলক্ষ আছে। সহীহ মুসলিমে (২৬৫৭) আবূ হুরায়রা (রাঃ) জানান, কুরাইশের মুশরিকরা তাকদীর নিয়ে রাসূলুল্লাহ ﷺ-এর সঙ্গে তর্ক করতে এসেছিল, তখন ৫৪:৪৮ ও ৫৪:৪৯ নাযিল হয়। ভাষ্য আছে ৫৪:৪৮ আয়াতের আলোচনায়। তিরমিযীও এটি এনেছেন (২১৫৭ ও ৩২৯০), আর একে হাসান সহীহ বলেছেন। নাযিল হওয়া অংশ কোথা থেকে শুরু, তা নিয়ে বর্ণনাগুলোতে ভিন্নতা আছে। তাবারীর কয়েকটি বর্ণনায় শুধু ৫৪:৪৯, আরেকটিতে ৫৪:৪৭। বাগাভীর বর্ণনায় ৫৪:৪৭ থেকে ৫৪:৪৯ পর্যন্ত। তাবারীর সিদ্ধান্ত: এই অপরাধীরা আল্লাহকে অস্বীকার করার সঙ্গে তাকদীরকেও মিথ্যা বলেছিল, সে জন্যই এ হুমকি।"
          },
          {
            "en": "At-Tabari also relays a striking remark of Ibn 'Abbas (RA). He said he finds in the Book of Allah a people dragged on their faces because they denied qadar, yet he does not see them, and does not know whether they belonged to the time before or to what remains. Other reports, some of them set beside this verse, speak severely of later people who would deny the decree. They are only mentioned here, and nothing in this article rests on them.",
            "bn": "তাবারী ইবন আব্বাস (রাঃ)-এর একটি চোখে পড়ার মতো কথাও আনেন। তিনি বলতেন, আল্লাহর কিতাবে তিনি এমন এক দলের কথা পান, যাদের তাকদীর অস্বীকারের কারণে মুখের ভরে আগুনে টানা হবে। অথচ তিনি তাদের দেখতে পান না, আর জানেনও না তারা আগে ছিল নাকি সামনে আসবে। পরের যুগে যারা তাকদীর অস্বীকার করবে, তাদের নিয়ে কড়া ভাষার আরও বর্ণনা আছে, কয়েকটি এ আয়াতের পাশেই আনা হয়েছে। এখানে সেগুলোর শুধু উল্লেখ করা হলো, এ লেখার কোনো কথা সেগুলোর উপর দাঁড়িয়ে নেই।"
          },
          {
            "en": "So the limit should be plain. The occasion concerns polytheists of Quraysh who came to dispute with the Prophet ﷺ in his lifetime, and the passage describes what it describes. It licenses nothing against any living person or community. Someone who asks how the decree and human choice fit together, or who lies awake over it, is not the disputant in that report, and deserves patience and a good teacher.",
            "bn": "সীমাটা তাই স্পষ্ট থাকা চাই। উপলক্ষটি কুরাইশের সেই মুশরিকদের নিয়ে, যারা নবী ﷺ-এর জীবদ্দশায় তাঁর সঙ্গে তর্ক করতে এসেছিল। আয়াতগুলো যা বর্ণনা করে, তা-ই বর্ণনা করে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এখান থেকে কোনো কিছুর অনুমতি মেলে না। তাকদীর আর মানুষের ইচ্ছা কীভাবে মেলে, এ প্রশ্ন যে করে বা এ ভাবনায় যার ঘুম আসে না, সে ওই বর্ণনার লোক নয়। তার পাওনা ধৈর্য আর একজন ভালো শিক্ষক।"
          }
        ]
      },
      {
        "h": {
          "en": "If Measured, Why Work?",
          "bn": "সব মাপা হলে খাটব কেন?"
        },
        "p": [
          {
            "en": "The question came early. At-Tabari relays from Abu 'Abd ar-Rahman as-Sulami that when this verse was revealed a man asked the Prophet ﷺ what, then, deeds were for. The chain as at-Tabari gives it names no Companion, so the report is only mentioned. Al-Bukhari, however, records through the same as-Sulami, from 'Ali (RA), that people at a funeral asked whether to rely on what is written and leave deeds (4949). In gist, they were told to keep working, since each is eased towards what he was created for. The reflection on 80:19 gives the wording.",
            "bn": "প্রশ্নটা শুরুতেই উঠেছিল। তাবারী আবু আবদুর রহমান আস-সুলামী থেকে আনেন, এ আয়াত নাযিল হলে এক ব্যক্তি নবী ﷺ-কে জিজ্ঞেস করেন, তাহলে আমল কিসের জন্য? তাবারীর দেওয়া সনদে কোনো সাহাবীর নাম নেই, তাই বর্ণনাটির শুধু উল্লেখ করা হলো। তবে একই সুলামীর সূত্রে আলী (রাঃ) থেকে বুখারী বর্ণনা করেন (৪৯৪৯), এক জানাযায় লোকেরা জানতে চেয়েছিলেন, লেখার উপর ভরসা করে আমল ছেড়ে দেবেন কি না। জবাবের সারকথা: আমল করে যাও, যাকে যে জন্য সৃষ্টি করা হয়েছে তার জন্য সেটাই সহজ করা হয়। ভাষ্য আছে ৮০:১৯ আয়াতের আলোচনায়।"
          },
          {
            "en": "Al-Qurtubi keeps both sides in one sentence. People have a kind of earning, endeavour and attribution in their deeds, and all of it comes to them by Allah's easing, His power, His granting of success and His inspiration; there is no creator other than Him. So effort is itself among the measured things. Al-Baghawi and Ibn Kathir add the report of Ibn 'Umar (RA), in Sahih Muslim (2656), that the measure covers even a person's being unable and being capable; its wording is in the reflection on 54:48.",
            "bn": "কুরতুবী দুই দিককেই এক বাক্যে ধরে রাখেন। নিজেদের কাজে মানুষের এক ধরনের উপার্জন, চেষ্টা আর সম্পর্ক আছে। আর এর সবটাই তারা পায় আল্লাহর সহজ করে দেওয়া, তাঁর ক্ষমতা, তাওফীক আর ইলহামের মাধ্যমে। তিনি ছাড়া কোনো স্রষ্টা নেই। চেষ্টাও তাই মাপা জিনিসগুলোর মধ্যেই পড়ে। বাগাভী ও ইবন কাসীর এখানে সহীহ মুসলিমের (২৬৫৬) একটি বর্ণনা আনেন ইবন উমার (রাঃ) থেকে: মানুষের অক্ষম হওয়া আর দক্ষ হওয়াও এই পরিমাপের মধ্যে। ভাষ্য আছে ৫৪:৪৮ আয়াতের আলোচনায়।"
          },
          {
            "en": "Ibn Kathir then sets down part of another sound hadith, and its order teaches. Muslim records it from Abu Hurayra (RA) (2664), and the reflection on 3:154 gives the wording. First comes effort: be keen on what benefits you, ask Allah's help, do not give up. Only afterwards, when something has struck, comes the decree, in place of the sentence that begins with if. Qadar is taught there as rest after a blow. It is not handed to anyone as a reason to skip the trying.",
            "bn": "এরপর ইবন কাসীর আরেকটি সহীহ হাদীসের অংশ আনেন, যার ক্রমটাই শেখায়। মুসলিম এটি আবূ হুরায়রা (রাঃ) থেকে এনেছেন (২৬৬৪), ভাষ্য আছে ৩:১৫৪ আয়াতের আলোচনায়। আগে আসে চেষ্টা: যাতে উপকার তাতে আগ্রহী হওয়া, আল্লাহর সাহায্য চাওয়া, হাল না ছাড়া। তার পরে, যখন কিছু একটা ঘটে গেছে, তখন আসে তাকদীরের কথা, 'যদি' দিয়ে শুরু হওয়া বাক্যের জায়গায়। সেখানে তাকদীর শেখানো হয়েছে আঘাতের পরের আশ্রয় হিসেবে। চেষ্টা এড়ানোর অজুহাত হিসেবে তা কারও হাতে তুলে দেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Beliefs in One Sentence",
          "bn": "এক বাক্যে চার বিশ্বাস"
        },
        "p": [
          {
            "en": "Al-Baghawi and Ibn Kathir also bring under this verse a hadith of 'Ali (RA). At-Tirmidhi records it (2145): \"A slave (of Allah) shall not believe until he believes in four: The testimony of La Ilaha Illallah, and that I am the Messenger of Allah whom He sent with the Truth, and he believes in the death, and he believes in the Resurrection after death, and he believes in Al-Qadar.\" He gives the hadith no grade of its own there; he says only that this chain is sounder, in his view, than one that puts an unnamed man before 'Ali.",
            "bn": "বাগাভী ও ইবন কাসীর এ আয়াতের অধীনে আলী (রাঃ)-এর একটি হাদীসও আনেন। তিরমিযী এটি বর্ণনা করেছেন (২১৪৫): \"কোনো বান্দা ঈমানদার হবে না, যতক্ষণ না সে চারটি বিষয়ে ঈমান আনে: সে সাক্ষ্য দেবে যে আল্লাহ ছাড়া কোনো ইলাহ নেই, আর আমি আল্লাহর রাসূল, তিনি আমাকে সত্যসহ পাঠিয়েছেন; সে মৃত্যুতে ঈমান আনবে, মৃত্যুর পরে পুনরুত্থানে ঈমান আনবে, আর তাকদীরে ঈমান আনবে।\" সেখানে তিনি হাদীসটির আলাদা কোনো মান বলেননি। শুধু বলেছেন, যে সনদে আলী (রাঃ)-এর আগে নাম না-জানা এক ব্যক্তি আছেন, তার চেয়ে এ সনদ তাঁর কাছে বেশি সহীহ।"
          },
          {
            "en": "Notice the company qadar keeps in that list. It stands last, after Allah's oneness, the Messenger ﷺ, death and the rising, among the things a believer lives by. The sentence tells me what to hold; it does not appoint me to examine anyone else's heart. Ibn Kathir adds the counsel given to the young Ibn 'Abbas (RA), graded hasan sahih by at-Tirmidhi (2516): in gist, no gathering of people can bring a benefit or a harm that Allah has not written. The reflection on 7:192 has the wording.",
            "bn": "তালিকায় তাকদীর কাদের সঙ্গে দাঁড়িয়ে আছে, খেয়াল করার মতো। আল্লাহর একত্ব, রাসূল ﷺ, মৃত্যু আর পুনরুত্থানের পরে, সবার শেষে। এগুলো নিয়েই মুমিন বাঁচে। কথাটা আমাকে বলে দেয় আমি কী আঁকড়ে ধরব। অন্য কারও অন্তর পরীক্ষা করার দায়িত্ব আমাকে দেয় না। ইবন কাসীর সঙ্গে আনেন কিশোর ইবন আব্বাস (রাঃ)-কে দেওয়া উপদেশ, যাকে তিরমিযী (২৫১৬) হাসান সহীহ বলেছেন। তার সারকথা: আল্লাহ যা লেখেননি, সব মানুষ মিলেও তেমন কোনো উপকার বা ক্ষতি করতে পারবে না। ভাষ্য আছে ৭:১৯২ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Matter, and After",
          "bn": "ঘটার আগে, আর ঘটার পরে"
        },
        "p": [
          {
            "en": "How does a person live with a verse like this? The hadith about effort and the word if suggests two moments. Before a matter, the measure is hidden from me, so my work is clear: see the doctor, sit the exam, mend the quarrel, seek justice if I was wronged, and ask Allah for help in all of it. Saying it is written at that stage claims a knowledge I do not have.",
            "bn": "এমন আয়াত নিয়ে মানুষ চলবে কীভাবে? চেষ্টা আর 'যদি' নিয়ে উপরের হাদীসটি দুটি সময়ের কথা মনে করায়। কিছু ঘটার আগে পরিমাপ আমার কাছে গোপন, তাই আমার কাজটা পরিষ্কার: ডাক্তার দেখানো, পরীক্ষায় বসা, ঝগড়া মেটানো, আমার উপর অন্যায় হলে বিচার চাওয়া, আর সব কিছুতে আল্লাহর সাহায্য চাওয়া। তখন 'কপালে যা আছে' বলা মানে এমন জ্ঞানের দাবি করা, যা আমার নেই।"
          },
          {
            "en": "After the matter, the same verse becomes a place to rest. What happened was not careless, and going over it with if only will not reopen it. I may still grieve, still learn from my mistakes, still put right what I can. Al-Hasan's words help here: for each thing, the measure that is fitting for it. I may not see how it fits. But the One who set the lengths of my fingers before I could count them is the One who measured this day too, and I can ask Him for what comes next.",
            "bn": "ঘটে যাওয়ার পরে এই একই আয়াত হয়ে যায় বিশ্রামের জায়গা। যা ঘটেছে তা হেলাফেলায় ঘটেনি, আর 'ইশ, যদি' বলে বারবার ঘাঁটলেও তা আর খুলবে না। তবু আমি কাঁদতে পারি, ভুল থেকে শিখতে পারি, যতটুকু শোধরানো যায় শোধরাতে পারি। হাসানের কথাটা এখানে কাজে লাগে: প্রতিটি জিনিসের জন্য তার মানানসই মাপ। কীভাবে মানায়, আমি হয়তো দেখতে পাই না। কিন্তু গুনতে শেখার আগেই যিনি আমার আঙুলের মাপ ঠিক করেছেন, আজকের দিনটাও তিনিই মেপেছেন। সামনে যা আসছে, তার জন্য তাঁর কাছেই চাইতে পারি।"
          }
        ]
      }
    ]
  },
  "54:50": {
    "sections": [
      {
        "h": {
          "en": "Measure First, Then Command",
          "bn": "আগে পরিমাপ, তারপর আদেশ"
        },
        "p": [
          {
            "en": "Wa ma amruna illa wahidatun ka-lamhin bi-l-basar: and Our command is nothing but one, like a glance of the eye. Six Arabic words, and they come straight after a sentence about measure. In 54:49 Allah says, inna kulla shay'in khalaqnahu bi-qadar: indeed, every thing We created by a measure. That verse fixes each thing's measure; this one says how what is fixed is brought into being. The two stand together just before 54:51 turns back to the peoples already destroyed.",
            "bn": "ওয়ামা আমরুনা ইল্লা ওয়াহিদাতুন কালামহিম বিল-বাসার: আর আমার আদেশ তো একটিই, চোখের পলকের মতো। আরবিতে মাত্র ছয়টি শব্দ। এর ঠিক আগে এসেছে পরিমাপের কথা। ৫৪:৪৯ আয়াতে আল্লাহ বলেন, ইন্না কুল্লা শাইয়িন খালাকনাহু বিকাদার: নিশ্চয়ই আমি প্রতিটি জিনিস সৃষ্টি করেছি নির্ধারিত পরিমাপে। সেখানে প্রতিটি জিনিসের মাপ ঠিক হলো, আর এখানে বলা হচ্ছে, যা ঠিক করা আছে তা অস্তিত্বে আসে কীভাবে। আয়াত দুটি পাশাপাশি দাঁড়িয়ে আছে, তার পরেই ৫৪:৫১ ফিরে যায় আগের ধ্বংসপ্রাপ্ত জাতিগুলোর কথায়।"
          },
          {
            "en": "Ibn Kathir names the link between the two verses. This verse, he says, is information about the carrying-out of Allah's will in His creation, just as the verse before it gave information about the carrying-out of His decree in them. Decree and will run side by side: what was measured is then commanded, and what is commanded comes to be. The surah has spent its length on peoples who heard warnings and waved them away. Here, in six words, it says what it costs Allah to carry a warning out.",
            "bn": "দুই আয়াতের যোগসূত্রটা ইবন কাসীর নিজেই বলে দেন। তাঁর ভাষায়, এ আয়াত সৃষ্টির মধ্যে আল্লাহর ইচ্ছা কার্যকর হওয়ার সংবাদ, ঠিক যেমন আগের আয়াত সংবাদ দিয়েছে সৃষ্টির মধ্যে তাঁর তাকদীর কার্যকর হওয়ার। তাকদীর আর ইচ্ছা চলে পাশাপাশি। যা মাপা হয়েছে, তার জন্য আদেশ আসে, আর যার আদেশ আসে, তা ঘটে যায়। সূরাটি দীর্ঘ জায়গা জুড়ে বলেছে এমন সব জাতির কথা, যারা সতর্কবাণী শুনেছিল কিন্তু উড়িয়ে দিয়েছিল। এখানে ছয়টি শব্দে জানিয়ে দেওয়া হলো, কোনো সতর্কবাণী বাস্তবায়ন করতে আল্লাহর কতটুকু লাগে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Saying, or One Time",
          "bn": "একটি কথা, নাকি একবার"
        },
        "p": [
          {
            "en": "The commentators read wahida, one, in two ways, and the two readings sit together rather than against each other. At-Tabari supplies a noun: Our command to a thing, when We command it and will to bring it into being, is but one saying, qawla wahida: Kun, Be, and it is. Al-Muyassar says the same in its own words: one saying, and that saying is Be. As-Sa'di puts it as a condition: when He wills something, He says to it Be, and it is as He willed. On this reading, the one thing is a word.",
            "bn": "ওয়াহিদা, অর্থাৎ এক, শব্দটি তাফসীরকারেরা দুইভাবে পড়েন। দুটি পাঠ একে অপরের বিরোধী নয়, বরং পাশাপাশি থাকে। তাবারী এখানে একটি বিশেষ্য বসিয়ে দেন। তাঁর ব্যাখ্যায়, কোনো জিনিসকে যখন আমি আদেশ করি এবং তাকে অস্তিত্বে আনতে চাই, তখন আমার আদেশ একটিমাত্র কথা, কাওলা ওয়াহিদা: কুন, হও, আর তা হয়ে যায়। মুয়াসসারও নিজের ভাষায় একই কথা বলে: একটি কথা, আর সে কথা হলো ‘হও’। সা'দী বলেন শর্তের আকারে: তিনি কিছু চাইলে তাকে বলেন ‘হও’, আর তা হয়ে যায় ঠিক যেমন তিনি চেয়েছেন। এ পাঠে ‘এক’ মানে একটি কথা।"
          },
          {
            "en": "Al-Qurtubi supplies a different noun: illa marratan wahidatan, only one time. Ibn Kathir explains it the same way, in the Arabic and in the English abridgement alike: We command a thing only once, with no need to confirm it by a second. On this reading, the one thing is an occasion. The command is not issued, checked on and then issued again, as a person's order so often has to be. It is given once, and the matter is done.",
            "bn": "কুরতুবী বসান অন্য একটি বিশেষ্য: ইল্লা মাররাতান ওয়াহিদাতান, কেবল একবার। ইবন কাসীরও এভাবেই ব্যাখ্যা করেন, আরবি মূল আর ইংরেজি সংক্ষেপ দুই জায়গাতেই: আমি কোনো জিনিসের আদেশ দিই মাত্র একবার, দ্বিতীয়বার বলে তা পাকা করার দরকার পড়ে না। এ পাঠে ‘এক’ মানে একটি বার। মানুষের হুকুম যেমন দিতে হয়, খোঁজ নিতে হয়, আবার দিতে হয়, এ আদেশ তেমন নয়। একবার দেওয়া হয়, আর কাজ সম্পন্ন হয়ে যায়।"
          },
          {
            "en": "Al-Baghawi holds both. He notes first that wahida refers back to the meaning, not the wording: amr, command, is masculine in form and wahida is not, so the adjective agrees with a noun that is understood. His own gloss supplies it: one time. Then, under qila, it is said, he gives the other: one word, Be, and it is, with no going back over it. The article keeps both readings, a single word and a single occasion, without ranking them.",
            "bn": "বাগাভী দুটিই রাখেন। প্রথমে তিনি বলেন, ওয়াহিদা শব্দটি ফিরে যায় অর্থের দিকে, শব্দের দিকে নয়। আমর, অর্থাৎ আদেশ, গঠনে পুংলিঙ্গ, আর ওয়াহিদা তা নয়। তাই বিশেষণটি মিলেছে না-বলা একটি বিশেষ্যের সঙ্গে। তাঁর নিজের ব্যাখ্যাই সেটি জানিয়ে দেয়: একবার। এরপর ‘বলা হয়’ কথাটি দিয়ে তিনি অন্য মতটি আনেন: একটি কথা, ‘হও’, আর তা হয়ে যায়, তাতে ফিরে দেখার কিছু নেই। এ লেখাও দুটি পাঠই রাখছে, একটি কথা আর একটি বার, কোনোটিকে অগ্রাধিকার না দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Sent Back",
          "bn": "কিছুই ফেরত আসে না"
        },
        "p": [
          {
            "en": "What does one rule out? At-Tabari: la muraja'a fiha wa la muradda, no going back over it and no turning it back. Al-Baghawi's second view repeats the first half, la muraja'a fiha. Ibn Kathir: no need of a confirmation by a second command. As-Sa'di: min ghayr mumana'a wa la su'uba, without anything holding it back and without difficulty. Four phrasings give one picture: the command is not revised, not answered back, not resisted, and costs no effort.",
            "bn": "‘এক’ বলে কী কী বাদ দেওয়া হলো? তাবারী: লা মুরাজাআতা ফীহা ওয়ালা মুরাদ্দা, তাতে না আছে ফিরে দেখা, না আছে ফিরিয়ে দেওয়া। বাগাভীর দ্বিতীয় মতে প্রথম অংশটি আবার আসে: লা মুরাজাআতা ফীহা। ইবন কাসীর বলেন, দ্বিতীয় আদেশ দিয়ে পাকা করার দরকার নেই। সা'দী বলেন, মিন গাইরি মুমানাআতিন ওয়ালা সুউবা: কোনো বাধা ছাড়া, কোনো কষ্ট ছাড়া। চারটি ভিন্ন বাক্যে একই ছবি। আদেশটি সংশোধন হয় না, তার প্রতিবাদ হয় না, কিছু তাকে ঠেকায় না, আর তাতে কোনো শ্রমও লাগে না।"
          },
          {
            "en": "Set that beside the way a human command works. A person decides, gives an order, follows it up, repeats it, waits on others, and is often refused or misunderstood. The verse leaves out every one of those steps. It does not describe Allah's command as a strong order among other orders. It is of another kind: what is commanded is, in Ibn Kathir's words, present and existing like the glance of the eye, without lagging even the blink of an eye.",
            "bn": "এবার মানুষের হুকুমের কথা ভাবুন। মানুষ সিদ্ধান্ত নেয়, নির্দেশ দেয়, খোঁজ রাখে, আবার মনে করিয়ে দেয়, অন্যের ওপর নির্ভর করে থাকে। অনেক সময় তার কথা অমান্য হয়, কখনো কেউ ভুল বোঝে। আয়াতটি এর কোনো ধাপই রাখেনি। আল্লাহর আদেশকে এখানে অনেক হুকুমের ভিড়ে একটি জোরালো হুকুম হিসেবে দেখানো হয়নি। এর ধরনই আলাদা। ইবন কাসীরের ভাষায়, যার আদেশ হয় তা চোখের পলকের মতো উপস্থিত ও বিদ্যমান হয়ে যায়, এক পলকও দেরি করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Light, Hasty Look",
          "bn": "হালকা, ত্বরিত এক দৃষ্টি"
        },
        "p": [
          {
            "en": "The second half gives the likeness: ka-lamhin bi-l-basar, like a glance with the eye. Al-Qurtubi defines lamh as looking in haste, and gives the usage lamaha al-barqa bi-basarihi, he caught the lightning with his eye. He then quotes the dictionary as-Sihah: lamahahu and almahahu are said when a person sees a thing with a light look, and the noun is lamha; and lamaha al-barqu wa-n-najmu means the lightning or the star flashed. The word holds both the eye's quick look and the brief flash it catches.",
            "bn": "আয়াতের দ্বিতীয় অংশে উপমা: কালামহিম বিল-বাসার, চোখের পলকের মতো। কুরতুবী লামহ শব্দের অর্থ করেন তাড়াহুড়ো করে তাকানো। উদাহরণ দেন আরবদের কথা থেকে: লামাহাল বারকা বিবাসারিহী, সে চোখে বিদ্যুতের ঝলক ধরে ফেলল। তারপর তিনি আস-সিহাহ অভিধান থেকে উদ্ধৃত করেন। কোনো কিছুকে হালকা দৃষ্টিতে দেখলে বলা হয় লামাহাহু বা আলমাহাহু, আর বিশেষ্যটি হলো লামহা। আবার লামাহাল বারকু ওয়ান-নাজমু মানে বিদ্যুৎ বা তারা ঝলকে উঠল। শব্দটির ভেতরে তাই দুটিই আছে: চোখের দ্রুত চাহনি, আর সেই চাহনিতে ধরা পড়া ক্ষণিকের ঝলক।"
          },
          {
            "en": "The commentators use the likeness to say one thing: no delay. At-Tabari: what We command and say Be to comes into being with the speed of a glance of the eye, la yubti'u wa la yata'akhkharu, it neither lingers nor lags. Al-Muyassar and Ibn Kathir both add la yata'akhkharu tarfata 'ayn, it does not lag even the blink of an eye. Al-Qurtubi presses the comparison further: My decree in My creation is faster than the glance of the eye.",
            "bn": "এ উপমা দিয়ে তাফসীরকারেরা একটি কথাই বলতে চান: কোনো দেরি নেই। তাবারী বলেন, যাকে আমি আদেশ করি এবং বলি ‘হও’, তা অস্তিত্বে আসে চোখের পলকের গতিতে, লা ইউবতিউ ওয়ালা ইয়াতাআখখারু, না ধীর হয়, না পিছিয়ে যায়। মুয়াসসার আর ইবন কাসীর দুজনেই যোগ করেন, লা ইয়াতাআখখারু তারফাতা আইন, এক পলকও দেরি হয় না। কুরতুবী তুলনাটিকে আরও এগিয়ে নেন: সৃষ্টির মধ্যে আমার ফয়সালা চোখের পলকের চেয়েও দ্রুত।"
          },
          {
            "en": "None of the commentaries fetched for this verse turns the glance into a measurement of time, or into an account of how things come to be. They use it as the Arabic uses it, as a way of saying at once. Reading more into it, a speed to be calculated or a mechanism to be described, would make the verse say what it does not say. What it does say is enough: between Allah's willing a thing and its being, as as-Sa'di puts it, there is nothing that holds it back and no difficulty.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটিই পলককে সময়ের মাপ বানায়নি, কিংবা জিনিস কীভাবে অস্তিত্বে আসে তার বিবরণও বানায়নি। আরবি ভাষা যেভাবে কথাটি ব্যবহার করে, তাঁরাও সেভাবেই নিয়েছেন: সঙ্গে সঙ্গে, এই অর্থে। এর চেয়ে বেশি টেনে বের করা, যেমন হিসাব কষার মতো কোনো গতি বা ব্যাখ্যা করার মতো কোনো প্রক্রিয়া খোঁজা, আয়াতের মুখে এমন কথা বসানো হবে যা আয়াত বলেনি। আয়াত যা বলেছে তা-ই যথেষ্ট। সা'দীর ভাষায়, আল্লাহ কিছু চাওয়া আর তা হয়ে যাওয়ার মাঝে কোনো বাধা নেই, কোনো কষ্টও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "All Decree, or the Hour",
          "bn": "সব ফয়সালা, নাকি কিয়ামত"
        },
        "p": [
          {
            "en": "Which command is meant? Al-Baghawi relays two reports, both traced to Ibn 'Abbas (RA). In the report of 'Ata', he means: My decree in My creation is faster than the glance of the eye. That takes the command broadly, as everything Allah decides in what He has made. In the report of al-Kalbi, he means: Our command for the coming of the Hour, in its swiftness, is but like the blink of the eye. That takes it narrowly, as the command that brings the Hour.",
            "bn": "এখানে কোন আদেশের কথা? বাগাভী দুটি বর্ণনা আনেন, দুটিই ইবন আব্বাস (রাঃ)-এর সূত্রে। আতার বর্ণনায় তাঁর ব্যাখ্যা: সৃষ্টির মধ্যে আমার ফয়সালা চোখের পলকের চেয়েও দ্রুত। এ ব্যাখ্যায় আদেশ মানে আল্লাহ তাঁর সৃষ্টিতে যা কিছু ফয়সালা করেন, তার সবই। কালবীর বর্ণনায় তাঁর ব্যাখ্যা: কিয়ামত আনার জন্য আমার আদেশ দ্রুততায় চোখের পলকের মতোই। এ ব্যাখ্যায় আদেশ মানে বিশেষ করে সেই আদেশ, যা কিয়ামত নিয়ে আসবে।"
          },
          {
            "en": "Al-Baghawi does not choose between them, and neither does this article. Al-Qurtubi's own wording matches the first report, and Ibn Kathir's framing, the carrying-out of Allah's will in His creation, is general too; no commentary fetched here argues against the second. Elsewhere the Qur'an uses the same image for the Hour: wa ma amru s-sa'ati illa ka-lamhi l-basari aw huwa aqrab, and the matter of the Hour is but like a glance of the eye, or nearer still (16:77). That verse is cited for its wording only; none of the fetched commentaries on 54:50 brings it in.",
            "bn": "বাগাভী কোনোটিকে বেছে নেন না, এ লেখাও নেয় না। কুরতুবীর নিজের ভাষা প্রথম বর্ণনার সঙ্গে মেলে। ইবন কাসীরের কাঠামোও ব্যাপক: সৃষ্টির মধ্যে আল্লাহর ইচ্ছা কার্যকর হওয়া। আবার এখানে পড়া কোনো তাফসীর দ্বিতীয় ব্যাখ্যার বিরুদ্ধেও কিছু বলেনি। কুরআনের আরেক জায়গায় একই উপমা এসেছে কিয়ামতের জন্য: ওয়ামা আমরুস সাআতি ইল্লা কালামহিল বাসারি আও হুয়া আকরাব, কিয়ামতের ব্যাপার তো চোখের পলকের মতো, কিংবা তার চেয়েও নিকটে (১৬:৭৭)। আয়াতটি এখানে শুধু তার শব্দের জন্য আনা হলো। ৫৪:৫০ নিয়ে পড়া কোনো তাফসীর একে টেনে আনেনি।"
          },
          {
            "en": "Either way, the verse stands where it does for a reason the surah makes plain. Earlier, 54:46 named the Hour as the appointment of those who denied; that verse has its own article, and its point is not retold here. Whether the command in 54:50 is all of Allah's decree or the Hour in particular, the listeners who thought the threat far off are told something about its carrying-out. The appointment is His to set. When it comes, the command that fulfils it will not need repeating, and it will not lag.",
            "bn": "যে ব্যাখ্যাই নিন, আয়াতটি যেখানে বসেছে তার কারণ সূরাটিই স্পষ্ট করে দেয়। এর আগে ৫৪:৪৬ কিয়ামতকে অস্বীকারকারীদের নির্ধারিত সময় বলে ঘোষণা করেছে। সে আয়াতের নিজস্ব লেখা আছে, তার কথা এখানে আবার বলা হচ্ছে না। ৫৪:৫০ আয়াতের আদেশ আল্লাহর সব ফয়সালা হোক বা বিশেষ করে কিয়ামত, যারা হুমকিটাকে দূরের ভেবেছিল, তাদের জানিয়ে দেওয়া হলো তা বাস্তবায়নের ধরন কেমন। সময় ঠিক করা তাঁরই কাজ। আর সে সময় এলে যে আদেশ তা পূর্ণ করবে, তাকে দ্বিতীয়বার বলতে হবে না, এক মুহূর্তও দেরি হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Kun in Other Surahs",
          "bn": "অন্য সূরায় ‘কুন’"
        },
        "p": [
          {
            "en": "At-Tabari, al-Muyassar, as-Sa'di and al-Baghawi's second view all take the one word to be Kun, Be. The Qur'an says this in several other places in its own words. When He decrees a matter, He only says to it Be, and it is: 2:117, 3:47, 19:35 and 40:68. Our only saying to a thing, when We will it, is that We say to it Be, and it is: 16:40. His command, when He wills a thing, is only to say to it Be, and it is: 36:82. Some of these verses have their own articles, and they are pointed to here, not retold.",
            "bn": "তাবারী, মুয়াসসার, সা'দী আর বাগাভীর দ্বিতীয় মত, সবাই ‘একটি কথা’ বলতে বোঝেন কুন, অর্থাৎ ‘হও’। কুরআন নিজেও আরও কয়েক জায়গায় এ কথা নিজের ভাষায় বলেছে। তিনি যখন কোনো বিষয়ের ফয়সালা করেন, তখন শুধু বলেন ‘হও’, আর তা হয়ে যায়: ২:১১৭, ৩:৪৭, ১৯:৩৫ ও ৪০:৬৮। কোনো কিছু যখন আমি চাই, তখন তাকে শুধু বলি ‘হও’, আর তা হয়ে যায়: ১৬:৪০। তিনি কিছু চাইলে তাঁর কাজ কেবল তাকে বলা ‘হও’, আর তা হয়ে যায়: ৩৬:৮২। এর কয়েকটি আয়াতের নিজস্ব লেখা আছে। এখানে সেগুলোর দিকে শুধু ইঙ্গিত করা হলো, সেখানকার আলোচনা আবার করা হলো না।"
          },
          {
            "en": "Notice which word 36:82 uses: amruhu, His command, the same noun as amruna in this verse. Ibn Kathir closes his short comment with a line of verse, introduced only as something some poets said, and he admires it: idha ma arada Allahu amran fa-innama yaqulu lahu kun, qawlatan, fa-yakunu, when Allah wills a matter, He only says to it Be, one saying, and it is. No poet is named. The line joins the two halves of the reading: one saying, which is at-Tabari's qawla wahida, and the thing's being, which the glance of the eye describes.",
            "bn": "৩৬:৮২ আয়াতের শব্দটি লক্ষ করুন: আমরুহু, তাঁর আদেশ। এ আয়াতের আমরুনা শব্দের সঙ্গে বিশেষ্যটি একই। ইবন কাসীর তাঁর ছোট ব্যাখ্যাটি শেষ করেন একটি কবিতার চরণ দিয়ে। শুধু বলেন, কোনো কোনো কবি এ কথা বলেছেন, আর কী সুন্দরই না বলেছেন: ইযা মা আরাদাল্লাহু আমরান ফাইন্নামা ইয়াকূলু লাহু কুন, কাওলাতান, ফাইয়াকূনু। আল্লাহ যখন কোনো কিছু চান, তাকে শুধু বলেন ‘হও’, একটিমাত্র কথা, আর তা হয়ে যায়। কবির নাম তিনি দেননি। চরণটি ব্যাখ্যার দুই অংশকে জুড়ে দেয়: একটি কথা, যা তাবারীর কাওলা ওয়াহিদা, আর জিনিসটির হয়ে যাওয়া, যার ছবি আঁকে চোখের পলক।"
          }
        ]
      },
      {
        "h": {
          "en": "Read Within Its Sequence",
          "bn": "ধারাবাহিকতার ভেতরে পড়া"
        },
        "p": [
          {
            "en": "At-Tabari's comment does not stop at the end of this verse. Without a break, he moves on to the next: and We have already destroyed your likes, O Quraysh, among the nations of old, who were on the same denial as you. That part of his text belongs to 54:51, and it is pointed to here, not explained. What the run-on does show is the order he heard the words in: a statement of how Allah's command works, followed at once by a reminder of peoples on whom it had already been carried out.",
            "bn": "তাবারীর ব্যাখ্যা এ আয়াতের শেষে এসে থামে না। কোনো বিরতি ছাড়াই তিনি পরের আয়াতে চলে যান: হে কুরাইশ, তোমাদের মতো অতীতের জাতিগুলোকে আমি আগেই ধ্বংস করেছি, যারা তোমাদের মতোই অস্বীকারে ডুবে ছিল। তাঁর লেখার এ অংশ ৫৪:৫১ আয়াতের। এখানে কেবল সেদিকে ইঙ্গিত করা হলো, ব্যাখ্যা করা হলো না। তবে এই টানা লেখা থেকে একটা জিনিস বোঝা যায়: কোন ক্রমে তিনি কথাগুলো শুনেছেন। আগে আল্লাহর আদেশ কীভাবে কাজ করে তার বর্ণনা, তারপরেই সেই জাতিগুলোর কথা, যাদের ওপর এ আদেশ আগেই কার্যকর হয়েছে।"
          },
          {
            "en": "No commentary fetched for this verse attaches a hadith to it, and none names an occasion of revelation for 54:50 itself. The reports that appear nearby belong to the verse before. Ma'arif al-Qur'an's passage here is about 54:49 and the question of decree, and Ibn Kathir's English abridgement gives its narrations on decree under that verse as well. Those reports concern 54:49 and the debate around it, not this verse, so they are left aside here.",
            "bn": "এ আয়াতের জন্য পড়া কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি। ৫৪:৫০ আয়াত নাযিলের কোনো উপলক্ষও কেউ উল্লেখ করেননি। কাছাকাছি যেসব বর্ণনা দেখা যায়, সেগুলো আগের আয়াতের। এখানকার মাআরিফুল কুরআনের আলোচনা ৫৪:৪৯ আয়াত আর তাকদীরের প্রশ্ন নিয়ে। ইবন কাসীরের ইংরেজি সংক্ষেপও তাকদীর বিষয়ক বর্ণনাগুলো এনেছে ওই আয়াতের অধীনে। সেসব বর্ণনা ৫৪:৪৯ আর তাকে ঘিরে চলা আলোচনার, এ আয়াতের নয়। তাই এখানে সেগুলো আনা হলো না।"
          },
          {
            "en": "This needs saying plainly. The verse describes the command of Allah, and the verse after it speaks of peoples He destroyed. It describes what the text describes. It gives no one licence to name any living person or community as the next to be struck, and no licence to read a disaster in the news as Allah's verdict on those it falls upon. The swiftness of His command is His; the judgement on any people is His alone. The reader's part is to take the warning for himself.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি আল্লাহর আদেশের বর্ণনা দেয়, আর পরের আয়াত বলে সেই জাতিগুলোর কথা, যাদের তিনি ধ্বংস করেছেন। পাঠে যা আছে, আয়াত শুধু তা-ই বর্ণনা করে। আজকের কোনো মানুষ বা কোনো সম্প্রদায়কে পরবর্তী শিকার বলে চিহ্নিত করার অনুমতি এ আয়াত কাউকে দেয় না। খবরে দেখা কোনো দুর্যোগকে তার শিকার মানুষদের ওপর আল্লাহর রায় বলে পড়ারও অনুমতি দেয় না। আদেশের দ্রুততা তাঁর, যেকোনো জাতির বিচারও কেবল তাঁরই। পাঠকের কাজ হলো সতর্কবাণীটা নিজের জন্য গ্রহণ করা।"
          }
        ]
      },
      {
        "h": {
          "en": "Answering at the First Word",
          "bn": "প্রথম কথাতেই সাড়া"
        },
        "p": [
          {
            "en": "What does a reader do with a verse like this? Begin with the wait. Much of what Allah has promised, the answer to a prayer, relief after hardship, the reckoning itself, has not arrived for any of us yet. The verse does not say when it will. It says that when it is commanded, nothing slows it. So the delay we feel is not difficulty on His side, and it is not forgetting. The time belongs to Him, and the verse before it has already said that everything is created by its measure.",
            "bn": "এমন আয়াত পড়ে পাঠক কী করবেন? শুরু করুন অপেক্ষা দিয়ে। আল্লাহ যা ওয়াদা করেছেন, তার অনেক কিছুই আমাদের কারও কাছে এখনো আসেনি: দোয়ার জবাব, কষ্টের পরে স্বস্তি, এমনকি হিসাবের দিনও। কবে আসবে, আয়াত তা বলে না। বলে শুধু এটুকু: যখন আদেশ হবে, কোনো কিছু তাকে ধীর করবে না। তাই আমরা যে দেরি অনুভব করি, তা তাঁর দিকের কোনো কষ্ট নয়, ভুলে যাওয়াও নয়। সময় তাঁর হাতে। আর আগের আয়াতই জানিয়ে দিয়েছে, সব কিছু সৃষ্টি হয়েছে তার নির্ধারিত পরিমাপে।"
          },
          {
            "en": "Then turn the verse round. Allah's command needs one word and is never sent back. The commands He gives us are often heard many times before we act: the same reminder in the same prayer, the same intention made and remade. This is the reader's reflection, not a commentator's, but it follows from the contrast the commentators draw. What would it look like to answer His command the first time? Turning back to Him, when the moment comes, can be nearly as quick as a glance, if we stop putting it off.",
            "bn": "এবার আয়াতটিকে নিজের দিকে ঘুরিয়ে দেখুন। আল্লাহর আদেশে একটি কথাই যথেষ্ট, তা কখনো ফেরত আসে না। অথচ তিনি আমাদের যে আদেশ দেন, কাজে নামার আগে তা আমরা বহুবার শুনি। একই নামাযে একই স্মরণ, একই নিয়ত বারবার করা আর ভাঙা। এ ভাবনা পাঠকের নিজের, কোনো তাফসীরকারের নয়। তবে তাঁরা যে তুলনা দেখিয়েছেন, সেখান থেকেই এটি আসে। প্রথমবার শুনেই যদি তাঁর আদেশে সাড়া দিতাম, কেমন হতো? মুহূর্তটা এলে তাঁর দিকে ফিরে যাওয়া প্রায় এক পলকের মতোই দ্রুত হতে পারে, যদি আমরা বারবার পিছিয়ে না দিই।"
          }
        ]
      }
    ]
  },
  "54:53": {
    "sections": [
      {
        "h": {
          "en": "Four Words on Every Size",
          "bn": "চার শব্দে ছোট-বড় সব"
        },
        "p": [
          {
            "en": "Wa-kullu saghirin wa-kabirin mustatar: and every small and great thing is inscribed. The verse is four Arabic words long, and it is the third verse from the end of Surah al-Qamar. It follows a pair of short statements about peoples who came before. In 54:51 Allah says He has already destroyed their like, and asks whether there is anyone who will take heed. In 54:52 He says that everything they did is in the zubur, the written registers. Then comes this line, wider than the line before it.",
            "bn": "ওয়া কুল্লু সাগীরিন ওয়া কাবীরিন মুসতাতার: ছোট আর বড় সবই আছে লিপিবদ্ধ। আয়াতটি আরবিতে মাত্র চারটি শব্দের, আর সূরা আল-কামারের শেষ দিক থেকে তৃতীয় আয়াত। এর আগে আগের জাতিগুলো নিয়ে ছোট দুটি কথা এসেছে। ৫৪:৫১ আয়াতে আল্লাহ বলছেন, তাদের মতো লোকদের তিনি আগেই ধ্বংস করেছেন, তারপর জিজ্ঞেস করছেন, উপদেশ নেওয়ার কেউ আছে কি? ৫৪:৫২ আয়াতে বলছেন, তারা যা কিছু করেছে সবই আছে যুবুরে, অর্থাৎ লিখিত খাতায়। তারপর আসে এই লাইন, আগেরটার চেয়ে আরও বিস্তৃত।"
          },
          {
            "en": "The widening is visible in the words themselves. The verse before spoke of everything they did; this verse drops the verb and speaks of every small and great thing, with no subject named. Whether that still means their deeds, or now means everything that exists, is the main question the commentators answer differently, and a later section sets their answers side by side. The word order is also worth noticing: small is named before great. Whatever else the verse covers, it does not leave the small to be assumed.",
            "bn": "শব্দের দিকে তাকালেই বিস্তারটা চোখে পড়ে। আগের আয়াত বলেছিল তারা যা কিছু করেছে তার কথা। এ আয়াতে ক্রিয়াটা নেই, আছে শুধু ছোট আর বড় সব কিছু, কারও নাম উল্লেখ না করে। এর অর্থ কি এখনো তাদের আমল, নাকি এখন গোটা সৃষ্টিজগৎ, এটাই সেই প্রধান প্রশ্ন যার উত্তর তাফসীরকারেরা ভিন্ন ভিন্নভাবে দিয়েছেন। পরের এক অংশে তাঁদের উত্তরগুলো পাশাপাশি রাখা হয়েছে। শব্দের ক্রমটাও লক্ষ করার মতো: বড়র আগে এসেছে ছোট। আয়াতটি আর যা-ই বোঝাক, ছোট জিনিসকে অনুমানের ভরসায় ছেড়ে দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Built on a Line",
          "bn": "এক লাইন থেকে গড়া শব্দ"
        },
        "p": [
          {
            "en": "Mustatar is the verse's last word, and the commentators explain its shape before its meaning. At-Tabari's entry closes with the note that it is an ifta'al form of satartu, said when you have written a line, a satr. Al-Qurtubi gives the root verb, satara yasturu satran, meaning he wrote, and says istatara means the same. Al-Baghawi sets two pairs side by side: one says satartu and istatartu, as one says katabtu and iktatabtu. Both forms of each pair mean writing.",
            "bn": "আয়াতের শেষ শব্দটি মুসতাতার। তাফসীরকারেরা এর অর্থের আগে এর গড়নটা ব্যাখ্যা করেন। তাবারীর আলোচনা শেষ হয় এই মন্তব্যে: শব্দটি সাতারতু থেকে ইফতিআল রূপ, আর সাতারতু বলা হয় যখন কেউ একটা লাইন, অর্থাৎ সাতর, লেখে। কুরতুবী মূল ক্রিয়াটা দেন, সাতারা ইয়াসতুরু সাতরান, মানে লিখল, আর বলেন ইসতাতারা-ও একই অর্থের। বাগাভী দুই জোড়া শব্দ পাশাপাশি রাখেন: যেমন বলা হয় কাতাবতু ও ইকতাতাবতু, তেমনি বলা হয় সাতারতু ও ইসতাতারতু। প্রতিটি জোড়ার দুটি রূপই লেখা বোঝায়।"
          },
          {
            "en": "The early authorities at-Tabari cites keep the gloss short. Through the chain of Muhammad ibn Sa'd from his father, his uncle and his forebears, Ibn 'Abbas says simply: written. Ad-Dahhak and Ibn Zayd say the same single word. Qatadah, in the report through Ma'mar, says: preserved, written; in the report through Sa'id he says only: preserved. 'Ikrima, through 'Imran ibn Hudayr, gives the most pictorial answer: written in every line. At-Tabari's own gloss is fixed in the Book, written, and he says the people of interpretation said much the same.",
            "bn": "তাবারী যেসব প্রথম যুগের ব্যক্তির কথা আনেন, তাঁদের ব্যাখ্যা খুব সংক্ষিপ্ত। মুহাম্মাদ ইবন সা'দের সূত্রে, যিনি বর্ণনা করেন তাঁর বাবা, চাচা ও পূর্বপুরুষদের থেকে, ইবন আব্বাস (রাঃ) শুধু বলেন: লেখা। দাহহাক আর ইবন যায়দও একই এক শব্দ বলেন। মা'মারের সূত্রে কাতাদা বলেন: সংরক্ষিত, লেখা। সাঈদের সূত্রে তিনি বলেন কেবল: সংরক্ষিত। ইমরান ইবন হুদাইরের সূত্রে ইকরিমা দেন সবচেয়ে ছবির মতো উত্তর: প্রতিটি লাইনে লেখা। তাবারীর নিজের ব্যাখ্যা হলো, কিতাবে স্থির করে রাখা, লেখা। তিনি বলেন, তাফসীরের আলেমরাও প্রায় একই কথা বলেছেন।"
          },
          {
            "en": "Put together, these glosses describe one picture from two angles. Writing is the act, and preservation is the result: a thing set down in lines is a thing that stays. Qatadah's pairing of preserved and written makes that explicit, and 'Ikrima's every line pictures the page itself, filled line after line. None of them claims more than the word carries. They tell the reader what mustatar means and leave the question of what exactly is written to the words before it.",
            "bn": "এসব ব্যাখ্যা মিলিয়ে দেখলে একই ছবি দুই দিক থেকে দেখা যায়। লেখা হলো কাজটা, আর সংরক্ষণ তার ফল। লাইনে লাইনে যা লেখা হয়, তা থেকে যায়। কাতাদা সংরক্ষিত আর লেখা শব্দ দুটি একসঙ্গে বলে কথাটা স্পষ্ট করে দেন। ইকরিমার 'প্রতিটি লাইনে' কথাটা যেন পাতাটাই চোখের সামনে এনে দেয়, লাইনের পর লাইন ভরা। শব্দটা যতটুকু বহন করে, এঁদের কেউ তার বেশি দাবি করেন না। মুসতাতার মানে কী, তা তাঁরা পাঠককে বলে দেন। ঠিক কী লেখা হয়েছে, সে প্রশ্নের উত্তর রেখে দেন আগের শব্দগুলোর হাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Deeds, or All Things",
          "bn": "তাদের আমল, নাকি সব কিছু"
        },
        "p": [
          {
            "en": "The commentators part ways over what small and great describe. A first group reads the verse as continuing the verse before it, so that the small and great are deeds. Ibn Kathir adds two words to the text, min a'malihim, of their deeds. Al-Muyassar does the same: every small and great deed of theirs. Al-Qurtubi narrows it further still, to wrongdoing: every sin, great and small, is written against its doer. On this reading the verse is a sharpened repeat of 54:52.",
            "bn": "ছোট আর বড় বলতে কী বোঝানো হয়েছে, এ নিয়ে তাফসীরকারেরা দুই পথে যান। একদল আয়াতটিকে আগের আয়াতেরই ধারাবাহিকতা হিসেবে পড়েন। তাঁদের মতে ছোট-বড় মানে আমল। ইবন কাসীর মূল কথার সঙ্গে দুটি শব্দ যোগ করেন: মিন আ'মালিহিম, তাদের আমলের মধ্য থেকে। মুয়াসসারও তা-ই করে: তাদের আমলের প্রতিটি ছোট আর বড়। কুরতুবী একে আরও সংকীর্ণ করে আনেন গুনাহর মধ্যে: প্রতিটি গুনাহ, বড় হোক বা ছোট, যে করে তার নামে লেখা থাকে। এই পাঠে আয়াতটি ৫৪:৫২-এরই আরও ধারালো পুনরাবৃত্তি।"
          },
          {
            "en": "The other group reads the verse as reaching beyond the deeds of any people. At-Tabari's gloss adds min al-ashya', of things: every small and great thing is fixed in the Book. Al-Baghawi lists three: of the creation, and their deeds, and their terms, the appointed ends of their lives. As-Sa'di is the widest of all. For him the verse speaks of all things whatever, which Allah has known and has written with Him in the Preserved Tablet. On this reading 54:53 opens out from what a people did to everything that happens.",
            "bn": "অন্য দলের মতে আয়াতটি কোনো জাতির আমলের সীমা ছাড়িয়ে যায়। তাবারী তাঁর ব্যাখ্যায় যোগ করেন মিনাল আশইয়া, অর্থাৎ বস্তুসমূহের মধ্য থেকে: ছোট-বড় প্রতিটি জিনিস কিতাবে স্থির করে রাখা। বাগাভী তিনটি জিনিসের নাম করেন: সৃষ্টি, তাদের আমল আর তাদের আজাল, মানে জীবনের নির্ধারিত শেষ সময়। সবচেয়ে ব্যাপক অর্থ দেন সা'দী। তাঁর মতে আয়াতটি সব কিছুর কথা বলছে, যা আল্লাহ জানেন এবং নিজের কাছে লাওহে মাহফুজে লিখে রেখেছেন। এই পাঠে ৫৪:৫৩ একটি জাতির কাজ থেকে খুলে গিয়ে পৌঁছায় যা কিছু ঘটে তার সবটায়।"
          },
          {
            "en": "This article does not choose between them, and the sources give no reason to. Both readings stand on the same four words. The first leans on what came just before, where the subject was plainly what they did. The second leans on the fact that this verse, unlike the last, names no doer and uses no verb. Al-Baghawi's list shows the two need not exclude each other: it places deeds inside a larger whole. A reader may hold the verse as a word about the record of actions, a word about all that Allah has decreed, or both.",
            "bn": "এ লেখা কোনো একটি পাঠ বেছে নিচ্ছে না, আর উৎসগুলোও বেছে নেওয়ার কোনো কারণ দেয় না। দুটি পাঠই দাঁড়িয়ে আছে একই চারটি শব্দের উপর। প্রথমটি ভর দেয় ঠিক আগের আয়াতের উপর, যেখানে বিষয় ছিল স্পষ্টতই তাদের কাজ। দ্বিতীয়টি ভর দেয় এই বাস্তবতার উপর যে আগের আয়াতের মতো এখানে কোনো কর্তার নাম নেই, কোনো ক্রিয়াও নেই। বাগাভীর তালিকা দেখায়, দুটি পাঠ একে অপরকে বাদ দেয় না। সেখানে আমল আছে একটা বড় সমগ্রের ভেতরে। পাঠক আয়াতটিকে আমলনামার কথা হিসেবে নিতে পারেন, আল্লাহর সব নির্ধারণের কথা হিসেবে নিতে পারেন, কিংবা দুটোই।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Page Holds the Lines",
          "bn": "লাইনগুলো কোন পাতায়"
        },
        "p": [
          {
            "en": "A second difference follows from the first: where is the writing kept? Those who read the verse as being about deeds place it in the personal record. Ibn Kathir says the deeds are gathered against them and lined in their suhuf, their scrolls, and that it leaves nothing small or great without counting it, words that echo 18:49. Al-Muyassar says the deeds are lined in their scrolls and that they will be repaid for them. Ibn Kathir's English abridgement, on 54:52, speaks of books of record entrusted to the angels.",
            "bn": "প্রথম পার্থক্য থেকেই আসে দ্বিতীয়টি: লেখাটা রাখা আছে কোথায়? যাঁরা আয়াতটিকে আমলের কথা হিসেবে পড়েন, তাঁরা লেখাটা রাখেন ব্যক্তির আমলনামায়। ইবন কাসীর বলেন, আমলগুলো তাদের বিরুদ্ধে জমা করা আছে আর তাদের সুহুফে, মানে খাতায়, লাইনে লাইনে লেখা আছে। ছোট-বড় কিছুই তা হিসাব না করে ছাড়ে না। এ কথায় ১৮:৪৯ আয়াতের প্রতিধ্বনি শোনা যায়। মুয়াসসার বলে, আমলগুলো তাদের খাতায় লেখা আছে, আর এর প্রতিদান তারা পাবে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৫৪:৫২ আয়াতের আলোচনায় ফেরেশতাদের হাতে সোপর্দ করা আমলনামার কথা বলে।"
          },
          {
            "en": "Al-Qurtubi speaks of the writing in time rather than place, and he gives it twice. Every sin, he says, is written against the one who does it before he does it, so that he may be repaid for it, and it is written again when he does it. As-Sa'di places the writing at the widest scale: Allah has known all things and has set them down with Him in the Preserved Tablet. The first two give the record of a life. The last gives the record of everything, made before any of it happened.",
            "bn": "কুরতুবী লেখার কথা বলেন জায়গার দিক থেকে নয়, সময়ের দিক থেকে, আর লেখাটা তাঁর মতে হয় দুবার। প্রতিটি গুনাহ, তিনি বলেন, যে করে তার নামে লেখা থাকে সে করার আগেই, যাতে তাকে এর প্রতিদান দেওয়া যায়। আর সে যখন করে, তখন আবার লেখা হয়। সা'দী লেখাটাকে রাখেন সবচেয়ে বড় পরিসরে: আল্লাহ সব কিছু জানেন এবং নিজের কাছে লাওহে মাহফুজে লিখে রেখেছেন। প্রথম দুটি ব্যাখ্যা দেয় একটি জীবনের হিসাব। শেষটি দেয় সব কিছুর হিসাব, যা লেখা হয়েছে কোনো কিছু ঘটার আগেই।"
          },
          {
            "en": "At-Tabari's first report holds a further detail. Through the chain of Muhammad ibn Sa'd, Ibn 'Abbas says of the verse: written, and when Allah wills to send down a book, the safara copy it. Safara is the word the Qur'an uses at 80:15 for the hands that carry its pages. At-Tabari relays the report without comment and builds nothing on it. What it adds is a sequence: first the writing, then, when a book is to be sent down, a copying by the safara. The report says no more than that, and neither does this article.",
            "bn": "তাবারীর প্রথম বর্ণনায় আরও একটি খুঁটিনাটি আছে। মুহাম্মাদ ইবন সা'দের সূত্রে ইবন আব্বাস (রাঃ) আয়াতটি সম্পর্কে বলেন: লেখা আছে, আর আল্লাহ যখন কোনো কিতাব নাজিল করতে চান, সাফারা তা থেকে কপি করে নেন। সাফারা সেই শব্দ, যা কুরআন ৮০:১৫ আয়াতে ব্যবহার করেছে তার পাতাগুলো বহনকারী হাতের জন্য। তাবারী বর্ণনাটি কোনো মন্তব্য ছাড়াই উদ্ধৃত করেন, এর উপর কিছু দাঁড় করান না। বর্ণনাটি যা যোগ করে তা একটা ক্রম: আগে লেখা, তারপর কোনো কিতাব নাজিলের সময় সাফারার হাতে কপি। বর্ণনায় এর বেশি কিছু নেই, এ লেখাও এর বেশি কিছু বলছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Struck Could Not Miss",
          "bn": "যা পৌঁছেছে, তা ফসকানোর ছিল না"
        },
        "p": [
          {
            "en": "As-Sa'di draws a conclusion from his wide reading. This, he says, is the reality of al-qada' wa-l-qadar, Allah's decree and measuring: what Allah wills comes to be, and what He does not will does not. Then he states it in personal terms: what reaches a person was never going to miss him, and what misses him was never going to reach him. That is his sentence, and it is attributed to him here. The article takes no position of its own in the long debates over decree, and it leaves 54:49 to its own entry.",
            "bn": "নিজের ব্যাপক পাঠ থেকে সা'দী একটি সিদ্ধান্ত টানেন। তিনি বলেন, এটাই আল-কাযা ওয়াল-কাদার, অর্থাৎ আল্লাহর ফয়সালা ও নির্ধারণের আসল রূপ: আল্লাহ যা চান তা হয়, আর যা চান না তা হয় না। তারপর কথাটা তিনি বলেন মানুষের নিজের জীবনের ভাষায়: মানুষের কাছে যা পৌঁছায়, তা কখনো তাকে ফসকে যাওয়ার ছিল না, আর যা তাকে ফসকে যায়, তা কখনো তার কাছে পৌঁছানোর ছিল না। কথাটা তাঁর, আর এখানে তাঁর নামেই রাখা হলো। তাকদীর নিয়ে দীর্ঘ বিতর্কে এ লেখা নিজের কোনো অবস্থান নিচ্ছে না। ৫৪:৪৯ আয়াতের আলোচনা তার নিজের জায়গার জন্য রেখে দেওয়া হলো।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari, points the reader elsewhere in the Qur'an. After giving his one-word gloss, written, he recited two verses. One is 11:6, on the creatures of the earth whose provision is on Allah, ending that all is in a clear Book. The other is 6:38, on the creatures of earth and sky as communities, with the words that nothing has been neglected in the Book. He adds no comment to either. The parallels are given here as he gave them, as verses to read beside this one.",
            "bn": "তাবারীর বর্ণনায় ইবন যায়দ পাঠককে কুরআনের অন্য জায়গায় নিয়ে যান। 'লেখা' বলে এক শব্দের ব্যাখ্যা দেওয়ার পর তিনি দুটি আয়াত তিলাওয়াত করেন। একটি ১১:৬, পৃথিবীর জীবজন্তু নিয়ে, যাদের রিজিকের দায় আল্লাহর উপর। আয়াতটি শেষ হয় এই কথায় যে সবই আছে এক সুস্পষ্ট কিতাবে। অন্যটি ৬:৩৮, জমিনের প্রাণী আর আকাশের পাখি নিয়ে, যারা তোমাদের মতোই একেকটি জাতি। সেখানে আছে এই কথা: কিতাবে আমি কিছুই বাদ দিইনি। তিনি কোনোটির সঙ্গেই মন্তব্য জোড়েন না। এখানেও আয়াত দুটি রাখা হলো তিনি যেভাবে রেখেছেন সেভাবে, এ আয়াতের পাশে পড়ার জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "A Pursuer for Slight Deeds",
          "bn": "তুচ্ছ আমলেরও খোঁজকারী"
        },
        "p": [
          {
            "en": "Ibn Kathir places one hadith under this verse. He cites it from Imam Ahmad's Musnad through 'A'isha, and says an-Nasa'i and Ibn Majah also collected it. The wording given here is Ibn Majah's (4243), in the published English. It was narrated that ‘Aishah said: \"The Messenger of Allah (ﷺ) said to me: ‘O ‘Aishah, beware of (evil) deeds that are regarded as insignificant, for they have a pursuer from Allah. (i.e. accountability).\" Ibn Majah records it without a grading of his own.",
            "bn": "এ আয়াতের অধীনে ইবন কাসীর একটি হাদীস আনেন। তিনি তা উদ্ধৃত করেন ইমাম আহমাদের মুসনাদ থেকে, আয়েশা (রাঃ)-এর সূত্রে, আর বলেন নাসাঈ ও ইবন মাজাহও এটি সংকলন করেছেন। এখানে দেওয়া হলো ইবন মাজাহর ভাষ্য (৪২৪৩)। আয়েশা (রাঃ) বলেন, রাসূলুল্লাহ ﷺ আমাকে বললেন: \"হে আয়েশা, যেসব আমলকে তুচ্ছ মনে করা হয় সেগুলো থেকে সাবধান থেকো। কারণ আল্লাহর পক্ষ থেকে সেগুলোর একজন খোঁজকারী আছে।\" (আমাদের অনুবাদ) ইবন মাজাহ নিজে এর কোনো মান নির্ণয় করেননি।"
          },
          {
            "en": "Two words in the Arabic carry the warning. Muhaqqarat al-a'mal are deeds that are belittled, held to be of no account by the person who does them or by those who see them. Talib is a seeker or pursuer, and the translator of the published English explains it in a bracket as accountability. The hadith does not name this verse; the link is Ibn Kathir's placement. Read beside it, the report says in the Prophet's ﷺ voice what the verse says in its own: small is not a category that escapes.",
            "bn": "আরবি পাঠে দুটি শব্দ সতর্কবার্তাটা বহন করে। মুহাক্কারাতুল আ'মাল মানে এমন আমল যাকে ছোট করে দেখা হয়, যে করে সে বা যারা দেখে তারা কোনো গুরুত্বই দেয় না। তালিব মানে যে খোঁজে বা পিছু নেয়। প্রকাশিত ইংরেজির অনুবাদক বন্ধনীতে একে হিসাব-নিকাশ বলে ব্যাখ্যা করেছেন। হাদীসে এ আয়াতের নাম নেই, সংযোগটা ইবন কাসীরের স্থাপন। পাশাপাশি পড়লে দেখা যায়, আয়াত নিজের ভাষায় যা বলে, নবী ﷺ-এর কণ্ঠে এ বর্ণনাও তা-ই বলে: ছোট হলেই কোনো কিছু হিসাবের বাইরে চলে যায় না।"
          },
          {
            "en": "Ibn Kathir's Arabic adds one more item, and it needs to be kept in its place. From Ibn 'Asakir he relays an account in which lines of poetry about small sins came to Sulayman ibn al-Mughira in a dream, after a sin he had thought slight. That is a dream and a poem, not a hadith, and nothing in this article rests on it. The reports of a cause of revelation in Ibn Kathir's English abridgement concern 54:47 to 54:49, not this verse, and none of the fetched commentaries gives this verse one of its own.",
            "bn": "ইবন কাসীরের আরবি তাফসীরে আরও একটি জিনিস আছে, আর সেটাকে তার জায়গাতেই রাখা দরকার। ইবন আসাকিরের সূত্রে তিনি একটি ঘটনা বর্ণনা করেন: সুলায়মান ইবনুল মুগীরা একটি গুনাহকে হালকা মনে করেছিলেন, তারপর স্বপ্নে ছোট গুনাহ নিয়ে কয়েক লাইন কবিতা তাঁর কাছে আসে। এটা স্বপ্ন আর কবিতা, হাদীস নয়, আর এ লেখার কিছুই এর উপর দাঁড়িয়ে নেই। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে নাজিলের প্রেক্ষাপট নিয়ে যেসব বর্ণনা আছে, সেগুলো ৫৪:৪৭ থেকে ৫৪:৪৯ আয়াত সম্পর্কে, এ আয়াত সম্পর্কে নয়। যেসব তাফসীর আনা হয়েছে, তার কোনোটিই এ আয়াতের আলাদা কোনো শানে নুযূল দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Echoes, and Their Limits",
          "bn": "প্রতিধ্বনি আর তার সীমা"
        },
        "p": [
          {
            "en": "The thought of this verse is not alone in the Qur'an. In 18:49 the wrongdoers find a book that leaves nothing small or great without counting it, and Ibn Kathir's gloss here borrows that wording. In 99:7 and 99:8, whoever does an atom's weight of good will see it, and whoever does an atom's weight of evil will see it. These are cited only so that the reader can look them up and read them whole. Each has its own setting, and this article does not draw a doctrine from setting them in a row.",
            "bn": "এ আয়াতের ভাবনা কুরআনে একা নয়। ১৮:৪৯ আয়াতে জালিমরা এমন এক কিতাব পায় যা ছোট-বড় কিছুই হিসাব না করে ছাড়ে না। ইবন কাসীর এখানে তাঁর ব্যাখ্যায় সেই শব্দগুলোই ধার করেছেন। ৯৯:৭ ও ৯৯:৮ আয়াতে আছে, কেউ অণু পরিমাণ ভালো কাজ করলে তা দেখবে, আর অণু পরিমাণ মন্দ কাজ করলে তাও দেখবে। আয়াতগুলোর উল্লেখ এখানে শুধু এজন্য, যাতে পাঠক নিজে খুলে পুরোটা পড়তে পারেন। প্রতিটির নিজস্ব প্রেক্ষাপট আছে। পাশাপাশি সাজিয়ে এ লেখা সেগুলো থেকে কোনো মতবাদ দাঁড় করাচ্ছে না।"
          },
          {
            "en": "One limit needs stating plainly. The they of 54:51 and 54:52 are peoples the surah says were destroyed before, and those addressed as being like them. The verse describes what the text describes, and it licenses nothing against any living person or community. It does not hand any reader another's record to keep. The very next verse, 54:54, turns to the mindful and what awaits them, and its own entry treats that turn; it is not retold here.",
            "bn": "একটা সীমার কথা সোজাসুজি বলা দরকার। ৫৪:৫১ ও ৫৪:৫২ আয়াতের 'তারা' হলো সেসব জাতি, যাদের ধ্বংস হওয়ার কথা সূরা বলছে, আর যাদের সম্বোধন করা হচ্ছে তাদের মতো বলে। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এটি দেয় না। কোনো পাঠকের হাতে অন্যের আমলনামা রাখার দায়িত্বও এটি তুলে দেয় না। ঠিক পরের আয়াত ৫৪:৫৪ মুত্তাকীদের দিকে ফেরে, তাদের জন্য কী অপেক্ষা করছে সেদিকে। সেই মোড়ের আলোচনা আছে সে আয়াতের নিজের লেখায়, এখানে তা আবার বলা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Keeping Count of the Small",
          "bn": "ছোটর হিসাবটাও রাখা"
        },
        "p": [
          {
            "en": "On the readings that take small and great as deeds, the verse speaks to how a person weighs an ordinary day. Large decisions are rare and usually considered. Most of a life is made of small acts done without thought: a word, a look, a delay, a courtesy, a shortcut. Those are exactly the things one is tempted to leave off the account. The verse puts them back on it, and names them first. The hadith Ibn Kathir places here gives the same warning in another form: the belittled deed is still pursued.",
            "bn": "যে পাঠগুলোতে ছোট-বড় মানে আমল, সেখানে আয়াতটি কথা বলে একটা সাধারণ দিনকে মানুষ কীভাবে মাপে তা নিয়ে। বড় সিদ্ধান্ত কমই আসে, আর সাধারণত ভেবেচিন্তেই নেওয়া হয়। জীবনের বেশির ভাগটা গড়া ছোট ছোট কাজে, যা না ভেবেই হয়ে যায়: একটা কথা, একটা চাহনি, একটু দেরি, একটু ভদ্রতা, একটা শর্টকাট। হিসাব থেকে ঠিক এগুলোই বাদ দিতে মন চায়। আয়াতটি এগুলোকে আবার হিসাবে তুলে দেয়, আর নামও নেয় সবার আগে। ইবন কাসীর এখানে যে হাদীস আনেন, তা একই সতর্কবার্তা দেয় অন্য রূপে: তুচ্ছ করে দেখা আমলেরও খোঁজ নেওয়া হয়।"
          },
          {
            "en": "The same record cuts the other way. Ibn Kathir and al-Muyassar speak of deeds without limiting them to sins, so on their reading a small good is written as surely as a small wrong; al-Qurtubi's gloss speaks of sins. A practical response is modest: notice the small things before the day closes, ask forgiveness for the slights one made light of, and stop waiting for a good deed to be large enough to seem worth doing. If every line is being set down, the next one is still open.",
            "bn": "একই আমলনামা উল্টো দিকেও কাজ করে। ইবন কাসীর আর মুয়াসসার আমলের কথা বলেন, শুধু গুনাহর মধ্যে সীমিত না করে। তাই তাঁদের পাঠে ছোট একটা নেক কাজও লেখা হয়, ঠিক যেমন লেখা হয় ছোট একটা অন্যায়। কুরতুবীর ব্যাখ্যা অবশ্য গুনাহর কথা বলে। বাস্তবে এর জবাব খুব সাদামাটা। দিন শেষ হওয়ার আগে ছোট জিনিসগুলো খেয়াল করুন। যেসব ছোট অন্যায়কে হালকা ভেবেছেন, তার জন্য ইস্তিগফার করুন। আর কোনো নেক কাজ যথেষ্ট বড় মনে হওয়ার অপেক্ষায় বসে থাকবেন না। প্রতিটি লাইন যদি লেখা হতে থাকে, পরের লাইনটা এখনো খালি।"
          }
        ]
      }
    ]
  },
  "54:54": {
    "sections": [
      {
        "h": {
          "en": "Five Words After the Record",
          "bn": "আমলনামার পরে পাঁচ শব্দ"
        },
        "p": [
          {
            "en": "Inna l-muttaqina fi jannatin wa nahar: indeed, those mindful of Allah are in gardens and, word for word, a river. The verse is five Arabic words long, and it comes straight after two verses about records. Everything they did is in the zubur, the written registers, and every small and great thing is inscribed (54:52 and 54:53). The surah has just told its listener that nothing escapes the pen. Its next sentence names who comes out of that reckoning well, and where they are.",
            "bn": "ইন্নাল মুত্তাকীনা ফী জান্নাতিউঁ ওয়া নাহার: নিশ্চয়ই মুত্তাকীরা থাকবে বাগানে আর, শব্দে শব্দে ধরলে, এক নহরে। আরবিতে আয়াতটি মাত্র পাঁচ শব্দের। এর ঠিক আগে দুটি আয়াত লেখা আর হিসাবের কথা বলে। তারা যা করেছে সব আছে যুবুরে, অর্থাৎ লিখিত দপ্তরে। ছোট-বড় সবকিছু লিপিবদ্ধ (৫৪:৫২ ও ৫৪:৫৩)। শ্রোতা এইমাত্র শুনল, কলমের বাইরে কিছুই থাকে না। পরের বাক্যেই সূরা বলে দেয়, সেই হিসাব থেকে কারা ভালোভাবে বেরিয়ে আসবে, আর তারা থাকবে কোথায়।"
          },
          {
            "en": "Al-Qurtubi gives the link in one clause: having described the disbelievers, He described the believers too. The order matters. Fear is not left standing alone near the close of Surah al-Qamar, of which this is the second-to-last verse; the account of those dragged into the Fire is answered, within a few lines, by an account of those in gardens. Al-Muyassar keeps its gloss as short as the verse itself: the mindful are in great orchards and wide rivers on the Day of Resurrection.",
            "bn": "কুরতুবী সংযোগটা ধরিয়ে দেন একটি বাক্যেই: কাফিরদের বর্ণনা দেওয়ার পর আল্লাহ মুমিনদেরও বর্ণনা দিলেন। এই ক্রমটা গুরুত্বপূর্ণ। সূরা আল-কামারের এটি শেষের আগের আয়াত। সূরার শেষ প্রান্তে ভয়কে একা দাঁড় করিয়ে রাখা হয়নি। যাদের আগুনে হিঁচড়ে নেওয়া হবে, তাদের বিবরণের জবাব আসে কয়েক লাইনের মধ্যেই, বাগানবাসীদের বিবরণ দিয়ে। মুয়াসসারের ব্যাখ্যাও আয়াতের মতোই ছোট: মুত্তাকীরা কিয়ামতের দিন থাকবে বিশাল বাগিচায় আর প্রশস্ত নদীর মাঝে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Sentences, One Mould",
          "bn": "এক ছাঁচে দুই বাক্য"
        },
        "p": [
          {
            "en": "Set the verse beside 54:47 and the construction repeats. Inna l-mujrimina fi dalalin wa su'ur: indeed, the criminals are in error and blazing fire. Inna l-muttaqina fi jannatin wa nahar: indeed, the mindful are in gardens and a river. Each opens with inna, names a group, and places it fi, in, two nouns joined by wa. The listener hears the same mould twice, filled once with loss and once with reward, and the sameness of the frame makes the difference of the contents louder.",
            "bn": "আয়াতটিকে ৫৪:৪৭-এর পাশে রাখলে দেখা যায় গড়নটা ফিরে এসেছে। ইন্নাল মুজরিমীনা ফী দালালিউঁ ওয়া সুউর: নিশ্চয়ই অপরাধীরা আছে পথভ্রষ্টতা আর জ্বলন্ত আগুনে। ইন্নাল মুত্তাকীনা ফী জান্নাতিউঁ ওয়া নাহার: নিশ্চয়ই মুত্তাকীরা আছে বাগানে আর নহরে। দুটোই শুরু ইন্না দিয়ে। দুটোতেই একটি দলের নাম, তারপর ফী, অর্থাৎ ভেতরে, আর ওয়া দিয়ে জোড়া দুটি বিশেষ্য। শ্রোতা একই ছাঁচ দুবার শোনে। একবার তা ভরা ক্ষতি দিয়ে, আরেকবার প্রতিদান দিয়ে। কাঠামো এক বলেই ভেতরের ফারাকটা আরও জোরে কানে বাজে।"
          },
          {
            "en": "Ibn Kathir reads the verse openly as that reversal. His Arabic tafsir glosses the verse in one move: the mindful are placed in the opposite of what the wretched are in: misguidance, burning, and being dragged in the Fire on their faces, with rebuke, reproach and threat. The abridged English version keeps the same contrast: loss, confusion, being dragged into the Fire on their faces, disgraced, punished and threatened. Both point back to 54:48, the Day they are dragged on their faces and told to taste the touch of Saqar.",
            "bn": "ইবন কাসীর আয়াতটিকে সরাসরি এই উল্টো চিত্র হিসেবেই পড়েন। তাঁর আরবি তাফসীর আয়াতটির ব্যাখ্যা করে এক কথায়: হতভাগারা যে অবস্থায় আছে, মুত্তাকীরা আছে তার ঠিক বিপরীতে। তাদের ভাগে পথভ্রষ্টতা, দহন, আর মুখের ভরে আগুনে হিঁচড়ে নেওয়া, সঙ্গে ভর্ৎসনা, তিরস্কার ও হুমকি। সংক্ষিপ্ত ইংরেজি সংস্করণেও একই বৈপরীত্য: ক্ষতি, বিভ্রান্তি, মুখের ভরে আগুনে টেনে নেওয়া, অপমান, শাস্তি আর হুমকি। দুটো ভাষ্যই ইঙ্গিত করে ৫৪:৪৮-এর দিকে, যেদিন তাদের মুখের ভরে টেনে নিয়ে বলা হবে, সাকারের স্পর্শ আস্বাদন করো।"
          },
          {
            "en": "One thing needs saying plainly. These verses describe two groups as the Qur'an describes them, by their deeds and by their end on the Day of Resurrection. They license nothing against any living person or community. No reader is handed the right to name who the criminals are today, or to treat anyone as already condemned. The contrast is held up as a mirror for the one reading it, who is being asked which of the two descriptions their own record is building.",
            "bn": "একটা কথা সোজাসুজি বলে রাখা দরকার। এই আয়াতগুলো দুটি দলের বিবরণ দেয় ঠিক যেভাবে কুরআন দিয়েছে: তাদের আমল আর কিয়ামতের দিন তাদের পরিণতি দিয়ে। আজ বেঁচে থাকা কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। আজকের দিনে কারা অপরাধী, সে নাম ঠিক করার অধিকার কোনো পাঠককে দেওয়া হয়নি। কাউকে আগেভাগে দণ্ডিত ধরে নেওয়ারও না। এই বৈপরীত্য আসলে পাঠকের নিজের সামনে ধরা আয়না। প্রশ্নটা তাকেই: তার নিজের আমলনামা দুই বিবরণের কোনটা গড়ে তুলছে?"
          }
        ]
      },
      {
        "h": {
          "en": "Taqwa Spelled Out in Deeds",
          "bn": "আমলে লেখা তাকওয়ার সংজ্ঞা"
        },
        "p": [
          {
            "en": "Who are the muttaqin? At-Tabari answers in a single line: those who guarded themselves against Allah's punishment by obeying Him, performing what He made obligatory, and avoiding acts of disobedience to Him. They are, he says, in orchards on the Day of Resurrection, and rivers. His definition is made entirely of actions. Taqwa in at-Tabari's sentence is not first a mood; it is obedience, obligations kept and sins avoided, three things a person either does or fails to do on any given day.",
            "bn": "মুত্তাকী কারা? তাবারী উত্তর দেন এক লাইনে: যারা আল্লাহর শাস্তি থেকে নিজেদের বাঁচিয়েছে তাঁর আনুগত্য করে, তাঁর ফরজ আদায় করে আর তাঁর নাফরমানি থেকে দূরে থেকে। তাঁর ভাষায়, কিয়ামতের দিন তারা থাকবে বাগিচায়, আর নদীর মাঝে। লক্ষ করুন, তাঁর সংজ্ঞাটা পুরোটাই আমল দিয়ে গড়া। তাবারীর বাক্যে তাকওয়া আগে কোনো মনের অবস্থা নয়। তা হলো আনুগত্য, ফরজ পালন আর গুনাহ বর্জন। এই তিনটি কাজ মানুষ প্রতিদিন হয় করে, নয়তো করে না।"
          },
          {
            "en": "As-Sa'di's definition runs on the same lines and then goes further down: the mindful of Allah are those who do what He commands and leave what He forbids, who guarded against shirk, against the major sins, and against the minor sins. The reader may notice how closely that last item sits beside 54:53, every small and great thing is inscribed. Those whose small deeds are written are the ones described as having guarded against small sins as well as large, not only against the obvious ones.",
            "bn": "সা'দীর সংজ্ঞাও একই পথে চলে, তারপর আরও গভীরে নামে। তাঁর মতে মুত্তাকী তারা, যারা আল্লাহর আদেশ পালন করে আর তাঁর নিষেধ থেকে দূরে থাকে। যারা শিরক থেকে বেঁচেছে, কবীরা গুনাহ থেকে বেঁচেছে, সগীরা গুনাহ থেকেও বেঁচেছে। শেষ কথাটির সঙ্গে ৫৪:৫৩-এর মিল পাঠকের চোখে পড়তে পারে: ছোট-বড় সবকিছু লিপিবদ্ধ। যাদের ছোট আমলও লেখা হয়, তাদের প্রশংসা এখানে এ জন্য যে তারা শুধু বড় আর চোখে পড়া গুনাহ নয়, ছোট গুনাহ থেকেও নিজেকে সামলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Plural Gardens, Singular River",
          "bn": "বাগান বহু, নহর এক"
        },
        "p": [
          {
            "en": "The gardens, jannat, are plural; nahar, river, is singular. At-Tabari says the word was made singular in its wording while its meaning is plural, and he gives a parallel from this same surah: yuwalluna d-dubur in 54:45, they will turn their backs, where dubur is likewise singular in form with a wider meaning. On this reading the mindful are among orchards and rivers, and the one noun speaks for the whole kind, the way a single word can name a crowd.",
            "bn": "জান্নাত, অর্থাৎ বাগান, বহুবচন। নাহার, অর্থাৎ নদী, একবচন। তাবারী বলেন, শব্দটা শব্দরূপে একবচন রাখা হয়েছে, কিন্তু অর্থে তা বহুবচন। নজির হিসেবে তিনি এই সূরা থেকেই আনেন ৫৪:৪৫: ইউওয়াল্লূনাদ দুবুর, তারা পিঠ ফিরিয়ে পালাবে। সেখানেও দুবুর শব্দটা গঠনে একবচন, অথচ অর্থ তার চেয়ে প্রশস্ত। এই ব্যাখ্যায় মুত্তাকীরা থাকবে নানা বাগিচা আর নানা নদীর মাঝে। একটিমাত্র বিশেষ্য গোটা জাতের হয়ে কথা বলছে, যেমন একটা শব্দে একটা ভিড়ের নাম হয়ে যায়।"
          },
          {
            "en": "Al-Baghawi and al-Qurtubi add a reason for the singular: the verse ending. Al-Baghawi says it was made singular for the sake of the verse-ends; al-Qurtubi says it is because the word is ra's al-ayah, the verse's closing word, and adds that a singular can tell of a plural. Listen to the endings around it and the point is audible: su'ur, saqar, qadar, basar, muddakir, zubur, mustatar, nahar, muqtadir. Each closes on r after a short vowel, and the singular nahar fits that pattern.",
            "bn": "বাগাভী আর কুরতুবী একবচনের আরেকটা কারণ যোগ করেন: আয়াতের শেষ শব্দের মিল। বাগাভী বলেন, আয়াতগুলোর শেষের মিলের খাতিরেই শব্দটা একবচন। কুরতুবী বলেন, শব্দটি রা'সুল আয়াহ, অর্থাৎ আয়াতের শেষ শব্দ, তাই একবচন। সঙ্গে যোগ করেন, একবচন অনেক সময় বহুবচনের খবরও দেয়। আশপাশের আয়াতগুলোর শেষ শব্দ কানে শুনলেই কথাটা ধরা পড়ে: সুউর, সাকার, কাদার, বাসার, মুদ্দাকির, যুবুর, মুস্তাতার, নাহার, মুকতাদির। প্রতিটিই শেষ হয় হ্রস্ব স্বরের পরে র-ধ্বনিতে। একবচন নাহারও সেই ছাঁদেই বসে যায়।"
          },
          {
            "en": "Which rivers? Al-Qurtubi reports from Ibn Jurayj that nahar here means rivers of water, wine, honey and milk. Al-Baghawi says the same without naming anyone: the intended sense is the rivers of Paradise, of water, wine, milk and honey. Neither commentator goes further at this verse, and this article does not either. The verse names only gardens and a river; the commentators who read it as rivers name four kinds, and the reader is left there, with what the sources actually say.",
            "bn": "কোন নদী? কুরতুবী ইবন জুরাইজ থেকে বর্ণনা করেন, এখানে নাহার মানে পানি, শরাব, মধু আর দুধের নদী। বাগাভীও একই কথা বলেন, তবে কারও নাম না নিয়ে: উদ্দেশ্য জান্নাতের নদীগুলো, পানি, শরাব, দুধ আর মধুর। এই আয়াতের আলোচনায় দুজনের কেউই এর বেশি এগোননি। এই লেখাও এগোবে না। আয়াত নিজে শুধু বাগান আর এক নহরের নাম নেয়। যাঁরা একে নদী অর্থে পড়েছেন, তাঁরা নদীর চারটি ধরন বলেছেন। পাঠককে আমরা সেখানেই রেখে যাই, উৎসে যতটুকু আছে ততটুকুর সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Daylight and Open Room",
          "bn": "দিনের আলো, খোলা প্রশস্ততা"
        },
        "p": [
          {
            "en": "At-Tabari then records a second reading, introduced with it has been said: the mindful are in spaciousness and brightness on the Day of Resurrection, and those who held this took nahar towards an-nahar, daytime. He cites al-Farra', who said he heard an Arab recite: in taku layliyyan fa-inni nahir, if you are a man of the night, I am a man of the day; when morning comes, I do not wait. On this reading, at-Tabari explains, nahir means a companion of the day, not of the night.",
            "bn": "এরপর তাবারী দ্বিতীয় একটি ব্যাখ্যা উল্লেখ করেন, 'বলা হয়েছে' কথাটি দিয়ে শুরু করে। সেই ব্যাখ্যায় মুত্তাকীরা কিয়ামতের দিন থাকবে প্রশস্ততা আর ঔজ্জ্বল্যের মধ্যে। যাঁরা এ মত দিয়েছেন, তাঁরা নাহারকে টেনে নিয়েছেন আন-নাহার অর্থে, মানে দিন। তাবারী ফাররার বরাত দেন। ফাররা এক আরবকে আবৃত্তি করতে শুনেছিলেন: ইন তাকু লাইলিয়্যান ফাইন্নী নাহির। অর্থাৎ, তুমি যদি রাতের মানুষ হও, আমি তবে দিনের মানুষ; ভোর হলে আমি আর অপেক্ষা করি না। তাবারী বুঝিয়ে দেন, এই ব্যাখ্যায় নাহির মানে দিনের সঙ্গী, রাতের নয়।"
          },
          {
            "en": "Al-Qurtubi gives the same reading, also with and it was said: in light and spaciousness, from which comes nahar, day, for its light. He ties it to the phrase anhartu l-jurh, said of a wound, and quotes a line of poetry in which the same verb widens a tear until one standing in front can see what lies behind it. Al-Baghawi names the source of the reading: ad-Dahhak said it means in light and spaciousness, and from it comes the word for day. Light and width travel together in all three.",
            "bn": "কুরতুবীও একই ব্যাখ্যা আনেন, তিনিও 'বলা হয়েছে' দিয়ে: আলো আর প্রশস্ততার মধ্যে। এ থেকেই দিনের নাম নাহার, কারণ দিনে আলো থাকে। তিনি একে জুড়ে দেন আনহারতুল জুরহ কথাটির সঙ্গে, যা ক্ষত প্রসঙ্গে বলা হয়। একটি কবিতার পঙ্‌ক্তিও উদ্ধৃত করেন, যেখানে একই ক্রিয়া দিয়ে একটা ফাটল এত চওড়া করা হয় যে সামনে দাঁড়ানো লোক ওপাশের সবকিছু দেখতে পায়। বাগাভী এ ব্যাখ্যার উৎসের নাম বলেন: দাহহাক বলেছেন, এর মানে আলো আর প্রশস্ততা, আর এ থেকেই দিনের নাম। তিনজনের কাছেই আলো আর প্রশস্ততা একসঙ্গে চলে।"
          },
          {
            "en": "A further reading pushes the same idea. Al-Qurtubi reports that Abu Mijlaz, Abu Nahik, al-A'raj, Talha ibn Musarrif and Qatada read nuhur, with two dammas, as though it were the plural of nahar, day, meaning they have no night; he compares sahab and suhub. Al-Baghawi names al-A'raj alone for this reading and glosses it the same way: a day with no night for them. The text printed here reads nahar; nuhur is reported only as the reading of the people named.",
            "bn": "আরেকটি পাঠ একই ভাবনাকে আরও এগিয়ে নেয়। কুরতুবী জানান, আবু মিজলায, আবু নাহীক, আ'রাজ, তালহা ইবন মুসাররিফ আর কাতাদা পড়েছেন নুহুর, দুই পেশ দিয়ে, যেন তা নাহার অর্থাৎ দিনের বহুবচন। মানে, তাদের জন্য কোনো রাত নেই। তুলনা হিসেবে তিনি আনেন সাহাব আর সুহুব। বাগাভী এ পাঠের জন্য শুধু আ'রাজের নাম নেন, ব্যাখ্যাও দেন একইভাবে: এমন দিন, যার পরে তাদের জন্য রাত নেই। এখানে ছাপা পাঠে আছে নাহার। নুহুর পাঠটি এসেছে কেবল ওই নাম নেওয়া ব্যক্তিদের পাঠ হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Readings Left Side by Side",
          "bn": "পাশাপাশি রাখা দুই ব্যাখ্যা"
        },
        "p": [
          {
            "en": "How do the sources arrange the two? At-Tabari puts rivers in his own running gloss and brings light and spaciousness after it, introduced with it has been said. Al-Qurtubi and al-Baghawi follow the same order, and al-Baghawi credits the second reading to ad-Dahhak. Al-Muyassar and as-Sa'di give rivers only. Ibn Kathir's Arabic does not gloss the word at all, and the abridged English renders it as rivers. None of the texts consulted here argues against either reading, and this article reports both without choosing.",
            "bn": "উৎসগুলো দুটি ব্যাখ্যাকে কীভাবে সাজিয়েছে? তাবারী নিজের মূল ব্যাখ্যায় নদীর কথা বলেন। আলো আর প্রশস্ততার কথা আনেন পরে, 'বলা হয়েছে' দিয়ে। কুরতুবী আর বাগাভীও একই ক্রম মেনে চলেন, আর বাগাভী দ্বিতীয় ব্যাখ্যাটি দাহহাকের নামে উল্লেখ করেন। মুয়াসসার আর সা'দী শুধু নদীর কথাই বলেন। ইবন কাসীরের আরবি তাফসীর শব্দটির আলাদা কোনো ব্যাখ্যা দেয় না, আর সংক্ষিপ্ত ইংরেজি সংস্করণ এর অনুবাদ করেছে নদী। যেসব লেখা হাতে আছে তার কোনোটিই কোনো ব্যাখ্যার বিরুদ্ধে যুক্তি দেয় না। এই লেখাও দুটিই তুলে ধরে, কোনোটি বেছে নেয় না।"
          },
          {
            "en": "What the two share is worth noticing. Either way, the word names something given to the mindful in place of what 54:47 gave the criminals. As-Sa'di, who reads it among the rivers, describes the gardens at length: ripened trees, flowing rivers, lofty palaces, elegant dwellings, delicious food and drink, the beautiful hur, and radiant meadows. Yet he does not stop at things. His list ends with the good pleasure of the King, the Requiter, and the triumph of nearness to Him.",
            "bn": "দুই ব্যাখ্যার মিলটুকু খেয়াল করার মতো। যেভাবেই পড়ুন, শব্দটি এমন কিছুর নাম যা মুত্তাকীরা পাবে, ৫৪:৪৭ অপরাধীদের যা দিয়েছিল তার বদলে। সা'দী শব্দটিকে নদী অর্থেই নেন, আর বাগানের বর্ণনা দেন বিস্তারিত: পাকা ফলভরা গাছ, বয়ে চলা নদী, উঁচু প্রাসাদ, সুন্দর বাসস্থান, সুস্বাদু খাবার আর পানীয়, রূপসী হূর, ঝলমলে উদ্যান। কিন্তু জিনিসের তালিকায় তিনি থামেন না। তাঁর তালিকা শেষ হয় প্রতিদানদাতা মালিকের সন্তুষ্টি আর তাঁর নৈকট্য লাভের সাফল্য দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Toward the Seat of Truth",
          "bn": "সত্যের আসনের দিকে"
        },
        "p": [
          {
            "en": "The sentence does not end at nahar. 54:55 carries it on: in a seat of truth, near a Sovereign, Perfect in ability. That verse deserves its own reading, so here it is only a pointer, through Ibn Kathir's tafsir in its abridged English form. He glosses the seat of truth as the dwelling of Allah's honour, encompassed by His pleasure, favours, bounties, generosity and compassion, and the Sovereign as the Magnificent King who created everything and measured its destiny, able to grant them whatever they wish and ask for.",
            "bn": "বাক্যটা নাহারে এসে থামে না। ৫৪:৫৫ তাকে এগিয়ে নেয়: সত্যের আসনে, সর্বময় ক্ষমতার অধিকারী এক মহা অধিপতির সান্নিধ্যে। সে আয়াত নিয়ে আলাদা করে ভাবা দরকার। তাই এখানে কেবল একটু ইশারা, ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীরের মাধ্যমে। তাঁর ব্যাখ্যায় সত্যের আসন হলো আল্লাহর দেওয়া সম্মানের আবাস, যা ঘিরে আছে তাঁর সন্তুষ্টি, অনুগ্রহ, দান, বদান্যতা আর মমতা। আর সেই অধিপতি হলেন মহান বাদশাহ, যিনি সবকিছু সৃষ্টি করে তার পরিমাপ নির্ধারণ করেছেন। তারা যা চায়, যা প্রার্থনা করে, সবই দিতে তিনি সক্ষম।"
          },
          {
            "en": "Ibn Kathir's phrase, created everything and measured its destiny, reaches back to 54:49: indeed, all things We created with measure. The measuring announced in the middle of the passage returns at its close beside the mindful. As-Sa'di's ending to 54:54, nearness to the King, already leans into the next verse. No commentator consulted here attaches a hadith to 54:54. Ibn Kathir does close the surah with one narration, but he places it under 54:55, so this article leaves it with that verse.",
            "bn": "ইবন কাসীরের কথা, সবকিছু সৃষ্টি করে তার পরিমাপ নির্ধারণ করেছেন, ফিরিয়ে নিয়ে যায় ৫৪:৪৯-এ: আমি সবকিছু সৃষ্টি করেছি নির্ধারিত পরিমাপে। আয়াতগুচ্ছের মাঝখানে যে পরিমাপের ঘোষণা এসেছিল, শেষে তা ফিরে আসে মুত্তাকীদের পাশে। ৫৪:৫৪-এর ব্যাখ্যায় সা'দীর শেষ কথা, মালিকের নৈকট্য, এমনিতেই পরের আয়াতের দিকে ঝুঁকে আছে। হাতে থাকা কোনো তাফসীর ৫৪:৫৪-এর সঙ্গে কোনো হাদিস যুক্ত করেনি। ইবন কাসীর সূরার শেষে একটি বর্ণনা আনেন ঠিকই, তবে তা রাখেন ৫৪:৫৫-এর অধীনে। তাই এই লেখাও সেটি সেই আয়াতের জন্যই রেখে দিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Writing Toward the Garden",
          "bn": "বাগানের দিকে লেখা আমল"
        },
        "p": [
          {
            "en": "Read in its place, the verse is less a picture than a verdict that follows a record. 54:52 and 54:53 say the deeds are written; 54:54 says where the mindful go. Between the two stands nothing but what each person did. At-Tabari's definition makes that concrete: obedience, obligations kept, disobedience avoided. None of it is dramatic. Most of it happens in ordinary hours, and the surah has just said that the ordinary hours, the small along with the great, are recorded too.",
            "bn": "নিজের জায়গায় রেখে পড়লে আয়াতটা যতটা না ছবি, তার চেয়ে বেশি রায়, যা আসে হিসাবের খাতার পরে। ৫৪:৫২ ও ৫৪:৫৩ বলে, আমল লেখা হচ্ছে। ৫৪:৫৪ বলে, মুত্তাকীরা কোথায় যাবে। এ দুটি কথার মাঝখানে আর কিছু নেই, আছে শুধু প্রত্যেকের নিজের করা কাজ। তাবারীর সংজ্ঞা কথাটাকে হাতে-কলমে বুঝিয়ে দেয়: আনুগত্য, ফরজ আদায়, নাফরমানি বর্জন। এর কোনোটাই নাটকীয় নয়। বেশির ভাগই ঘটে সাধারণ সময়ে। আর সূরা এইমাত্র জানিয়েছে, সেই সাধারণ সময়ও, ছোট-বড় সবসহ, লেখা হয়ে যাচ্ছে।"
          },
          {
            "en": "The two readings of nahar also speak to the reader now. Whether the reward is named as rivers, or as light and open room with no night after it, it stands opposite error and blazing fire, opposite being dragged on one's face. A life that feels narrow and dark can take from this verse that light and width are among the words the commentators reached for. The hope is fastened to a description, al-muttaqin, and that description is earned in deeds, one written line at a time.",
            "bn": "নাহারের দুই ব্যাখ্যা আজকের পাঠকের সঙ্গেও কথা বলে। প্রতিদানকে নদী বলা হোক, কিংবা এমন আলো আর প্রশস্ততা যার পরে রাত নেই, দুই অবস্থাতেই তা পথভ্রষ্টতা আর জ্বলন্ত আগুনের উল্টো দিকে, মুখের ভরে হিঁচড়ে নেওয়ার উল্টো দিকে। যার জীবন সংকীর্ণ আর অন্ধকার লাগে, সে এ আয়াত থেকে এটুকু নিতে পারে: তাফসীরকারেরা যে শব্দগুলো বেছে নিয়েছেন, তার মধ্যে আলো আর প্রশস্ততাও আছে। আশাটা বাঁধা একটি পরিচয়ের সঙ্গে, আল-মুত্তাকীন। আর সেই পরিচয় অর্জিত হয় আমলে, খাতায় এক এক লাইন করে।"
          }
        ]
      }
    ]
  }
});
