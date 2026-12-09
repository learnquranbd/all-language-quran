/**
 * Tadabbur long-form articles — surah 17.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "17:1": {
    "sections": [
      {
        "h": {
          "en": "One Word Before the Journey",
          "bn": "সফরের আগে একটি শব্দ"
        },
        "p": [
          {
            "en": "The surah opens not with the journey but with a word of glorification: Subḥān, Glory be to Him. Ibn Kathir explains that here Allah glorifies Himself for His power to do what none but He can do, for there is no god but He and no Lord besides Him. al-Muyassar reads the opening the same way: God magnifies His own affair because He alone is able to bring such a thing to pass. The wonder is placed first, before any detail, so the mind meets the Doer before it meets the deed.",
            "bn": "সূরাটি সফরের কথা দিয়ে শুরু হয়নি, শুরু হয়েছে তাসবীহের একটি শব্দ দিয়ে: সুবহান, তিনি পবিত্র। ইবন কাসীর বলেন, আল্লাহ এখানে নিজের পবিত্রতা ঘোষণা করছেন, কারণ এমন কাজ তিনি ছাড়া আর কেউ করতে পারে না। তিনি ছাড়া কোনো ইলাহ নেই, তিনি ছাড়া কোনো রব নেই। মুয়াসসারও শুরুটা একইভাবে বুঝেছে: আল্লাহ নিজের শান বড় করে তুলে ধরছেন, কারণ এমন ঘটনা ঘটানোর ক্ষমতা কেবল তাঁরই। কোনো বিবরণের আগেই বিস্ময়টা সামনে আনা হয়েছে, যাতে কাজের কথা শোনার আগেই মন কাজের কর্তাকে চিনে নেয়।"
          },
          {
            "en": "Classical readers noticed that Subḥān is the language of astonishment, spoken to mark a great marvel. Ma'arif al-Qur'an draws a point from this: had the night journey been merely a dream, there would be nothing so unusual in it, for any believer may dream of far places. The opening therefore signals something outside ordinary experience. It also guards the reader from a wrong thought. However dazzling the honour about to be described, the glory belongs to God alone, and never to the one He chooses to honour.",
            "bn": "তাফসীরকারেরা লক্ষ করেছেন, সুবহান বিস্ময়ের শব্দ। বড় কোনো আশ্চর্য ঘটনার কথা বলতে গিয়েই মানুষ এ শব্দ বলে। মাআরিফুল কুরআন এখান থেকে একটি যুক্তি দেখায়: রাতের এই সফর যদি নিছক স্বপ্ন হতো, তাতে অবাক হওয়ার তেমন কিছু থাকত না, কারণ যেকোনো মুমিনই দূর দেশের স্বপ্ন দেখতে পারে। তাই শুরুর এই শব্দই জানিয়ে দেয়, ঘটনাটা সাধারণ অভিজ্ঞতার বাইরের। পাশাপাশি শব্দটি পাঠককে একটি ভুল ধারণা থেকেও বাঁচায়। সামনে যত বড় সম্মানের কথাই আসুক, মহিমা কেবল আল্লাহর। যাকে তিনি সম্মান দেন, মহিমা কখনো তার নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Taken by Night",
          "bn": "রাতের বেলার সেই সফর"
        },
        "p": [
          {
            "en": "The verb is asrā, from a root meaning to make someone travel by night, and the word that follows, lailan, by night, makes the sense unmistakable. Ma'arif al-Qur'an notes that lailan is left indefinite on purpose: not the whole night, but a part of it. Ibn Kathir renders it as the depths of the night. as-Saʿdī draws out the marvel in the distance itself, for His servant was carried across a very great stretch of land and returned within that same night, a journey no ordinary traveller could make.",
            "bn": "এখানে ক্রিয়াপদটি আসরা। এর মূল ধাতুর অর্থ, কাউকে রাতের বেলা সফর করানো। পরের শব্দ লাইলান, মানে রাতে। এতে অর্থ নিয়ে আর কোনো সন্দেহ থাকে না। মাআরিফুল কুরআন বলে, লাইলান শব্দটি ইচ্ছে করেই অনির্দিষ্ট রাখা হয়েছে: গোটা রাত নয়, রাতের একটা অংশ। ইবন কাসীর এর অর্থ করেন গভীর রাত। সাদী দেখান, দূরত্বটাই এক বিস্ময়: আল্লাহ তাঁর বান্দাকে বিশাল পথ পার করিয়ে সেই রাতেই ফিরিয়ে এনেছেন। কোনো সাধারণ মুসাফিরের পক্ষে এমন সফর সম্ভব নয়।"
          },
          {
            "en": "The taking is God's own act: asrā bi-ʿabdihi, He caused His servant to travel. as-Saʿdī reads this as part of God's care and gentleness toward him, easing his every affair and granting him favours beyond those of the first people and the last. The night, in the tafsir, is not incidental. It is the hour of stillness and secrecy, when the servant who stood in prayer while others slept is now carried where nobody else has gone. The honour is quiet, unseen by the sleeping city.",
            "bn": "সফরটা আল্লাহ নিজেই করিয়েছেন: আসরা বিআবদিহি, তিনি তাঁর বান্দাকে সফর করালেন। সাদী এখানে দেখেন তাঁর প্রতি আল্লাহর যত্ন আর কোমলতা। আল্লাহ তাঁর প্রতিটি কাজ সহজ করে দিয়েছেন, আর তাঁকে এমন নিয়ামত দিয়েছেন যা আগের-পরের সবার নিয়ামতকে ছাড়িয়ে যায়। তাফসীরের চোখে রাতটা কাকতালীয় নয়। রাত নীরবতা আর গোপনীয়তার সময়। অন্যরা যখন ঘুমাত, এই বান্দা তখন দাঁড়িয়ে নামাজ পড়তেন। এখন তাঁকেই নেওয়া হচ্ছে এমন জায়গায়, যেখানে আর কেউ কখনো যায়নি। সম্মানটা আসে নিঃশব্দে, ঘুমন্ত শহর তা টেরও পায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Called Simply His Servant",
          "bn": "কেবল বান্দা বলে ডাকা"
        },
        "p": [
          {
            "en": "At the highest moment of his life, God does not name His Messenger by prophethood or by love, but by servitude: bi-ʿabdihi, His servant. Ma'arif al-Qur'an calls this the greatest honour a human being can ever hold. When Allah, of His own choosing, calls someone My servant in a setting of welcome and nearness, a unique bond of love lies hidden inside the word. The lesson the commentator draws is plain: the highest thing a person can reach is to become a true servant of God.",
            "bn": "জীবনের সবচেয়ে উঁচু মুহূর্তে আল্লাহ তাঁর রাসূলকে নবুয়তের পরিচয়ে বা ভালোবাসার নামে ডাকেননি, ডেকেছেন বন্দেগির পরিচয়ে: বিআবদিহি, তাঁর বান্দাকে। মাআরিফুল কুরআন বলে, একজন মানুষ এর চেয়ে বড় সম্মান কখনো পেতে পারে না। আল্লাহ যখন নিজে বেছে নিয়ে কাউকে আদর ও নৈকট্যের মুহূর্তে আমার বান্দা বলে ডাকেন, তখন সেই শব্দের ভেতরে লুকিয়ে থাকে ভালোবাসার এক অনন্য বন্ধন। তাফসীরকার এখান থেকে সোজা একটি শিক্ষা নেন: মানুষ সবচেয়ে উঁচুতে যেখানে পৌঁছাতে পারে, তা হলো আল্লাহর খাঁটি বান্দা হয়ে ওঠা।"
          },
          {
            "en": "as-Saʿdī notices that God names him His servant in three great settings: here in the night journey, at the sending down of the Qur'an, and in the challenge to produce its like. In each, he reads, the Prophet ﷺ attained these towering stations precisely because he perfected his servitude to his Lord. The title is not a step down from honour but its very source. He rose because he bowed. What lifted him above all people was that he belonged, more completely than anyone, to God alone.",
            "bn": "সাদী লক্ষ করেন, তিনটি বড় প্রসঙ্গে আল্লাহ তাঁকে বান্দা বলে ডেকেছেন: এখানে রাতের সফরে, কুরআন নাজিলের কথায়, আর কুরআনের মতো কিছু এনে দেখানোর চ্যালেঞ্জে। সাদীর মতে, তিনটি ক্ষেত্রেই নবী ﷺ এত উঁচু মর্যাদায় পৌঁছেছেন ঠিক এ কারণে যে তিনি তাঁর রবের বন্দেগি পূর্ণ করেছিলেন। তাই বান্দা পরিচয়টা সম্মান থেকে নিচে নামা নয়, এটাই সম্মানের উৎস। তিনি মাথা নত করেছিলেন বলেই উঁচু হয়েছিলেন। সব মানুষের উপরে তাঁকে তুলেছিল একটি জিনিস: অন্য যে কারও চেয়ে বেশি পূর্ণভাবে তিনি কেবল আল্লাহর ছিলেন।"
          },
          {
            "en": "Ma'arif al-Qur'an adds a second reason for the word. Because the journey from start to finish is filled with wonders, someone might slip, as others did over earlier prophets, into thinking its traveller more than a man. By naming him servant, the Qur'an closes that door: with all these marvels, he remains a servant of God, not a god. The same Qur'an calls the righteous the servants of the Most Merciful (25:63), where being a servant is a title of nearness and not of lowliness at all.",
            "bn": "মাআরিফুল কুরআন এই শব্দের আরও একটি কারণ বলে। সফরটা শুরু থেকে শেষ পর্যন্ত বিস্ময়ে ভরা। তাই কেউ ভুল করে ভাবতে পারত, এই মুসাফির মানুষের চেয়ে বেশি কিছু, যেমন আগের নবীদের বেলায় অনেকে ভেবেছিল। তাঁকে বান্দা বলে কুরআন সেই পথ বন্ধ করে দিয়েছে: এত বিস্ময়ের পরও তিনি আল্লাহর বান্দা, ইলাহ নন। এই কুরআনই নেককারদের বলেছে দয়াময়ের বান্দা (২৫:৬৩)। সেখানে বান্দা হওয়া নৈকট্যের পরিচয়, হীনতার একেবারেই নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Between Two Sacred Houses",
          "bn": "দুই পবিত্র ঘরের মাঝে"
        },
        "p": [
          {
            "en": "The journey runs from al-Masjid al-Ḥarām, the sacred mosque at Makkah, to al-Masjid al-Aqṣā, the farthest mosque at Jerusalem. as-Saʿdī calls the first the most honoured mosque without exception, and the second a mosque of high rank, the dwelling-place of many prophets. Both are named, and the verse binds them together within a single night, joining the house where the Prophet ﷺ prayed to the house where prophets before him had prayed. The whole line of prophecy is drawn as one road.",
            "bn": "সফর শুরু হয় মক্কার পবিত্র মসজিদ মাসজিদুল হারাম থেকে, শেষ হয় জেরুজালেমের দূরবর্তী মসজিদ মাসজিদুল আকসায়। সাদী প্রথমটিকে বলেন সব মসজিদের মধ্যে সবচেয়ে সম্মানিত, আর দ্বিতীয়টিকে বলেন উঁচু মর্যাদার মসজিদ, বহু নবীর বাসস্থান। আয়াত দুটিরই নাম নেয়, আর এক রাতের মধ্যে দুটিকে এক সুতোয় বাঁধে। যে ঘরে নবী ﷺ নামাজ পড়তেন, সেটি জুড়ে যায় সেই ঘরের সঙ্গে, যেখানে তাঁর আগের নবীরা নামাজ পড়েছেন। নবুয়তের গোটা ধারাটা যেন একটিই পথ হয়ে ফুটে ওঠে।"
          },
          {
            "en": "Of al-Aqṣā the verse says We have blessed its surroundings. Ibn Kathir reads the blessing as its crops and fruits; as-Saʿdī, as its abundant trees, rivers and lasting fertility, and also its rank among mosques and the reward of travelling to it for worship. Ma'arif al-Qur'an widens the word surroundings to the whole land of Syria and Palestine, blessed both in religion, as the home and qiblah of earlier prophets, and in the world, with its streams and green fields. The place itself carries the memory of worship.",
            "bn": "আকসা সম্পর্কে আয়াত বলছে, আমি তার চারপাশে বরকত দিয়েছি। ইবন কাসীরের মতে এই বরকত হলো সেখানকার ফসল আর ফলমূল। সাদীর মতে, সেখানকার অজস্র গাছপালা, নদী আর স্থায়ী উর্বরতা। সঙ্গে আছে মসজিদগুলোর মধ্যে এর মর্যাদা, আর ইবাদতের নিয়তে সেখানে সফর করার সওয়াব। মাআরিফুল কুরআন চারপাশ বলতে গোটা সিরিয়া ও ফিলিস্তিন অঞ্চলকে ধরে। এই ভূমি দ্বীনের দিক থেকে বরকতময়, কারণ এটা আগের নবীদের বাসভূমি ও কিবলা ছিল। দুনিয়ার দিক থেকেও বরকতময়, তার ঝরনা আর সবুজ মাঠের জন্য। জায়গাটা নিজেই ইবাদতের স্মৃতি বয়ে বেড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Forty Years Apart",
          "bn": "চল্লিশ বছরের ব্যবধান"
        },
        "p": [
          {
            "en": "One sound narration ties the two mosques together directly. al-Bukhārī records that Abū Dharr (may God be pleased with him) asked, \"O Messenger of God, which mosque was first built on the earth?\" He said, \"Al-Masjid al-Ḥarām.\" I said, \"Which was next?\" He said, \"Al-Masjid al-Aqṣā.\" I asked, \"How long between them?\" He said, \"Forty years.\" He added, \"Wherever the time for prayer overtakes you, pray, for the merit is in that.\" The same report is also recorded by Muslim in his Ṣaḥīḥ.",
            "bn": "একটি সহীহ হাদিস আয়াতের দুই মসজিদকে সরাসরি এক সূত্রে বাঁধে। বুখারী বর্ণনা করেছেন, আবু যর (রাঃ) জিজ্ঞেস করলেন, হে আল্লাহর রাসূল, পৃথিবীতে সবার আগে কোন মসজিদ বানানো হয়েছিল? তিনি বললেন, মাসজিদুল হারাম। আমি বললাম, তারপর কোনটি? তিনি বললেন, মাসজিদুল আকসা। আমি জিজ্ঞেস করলাম, দুটির মাঝে কত সময়ের ব্যবধান? তিনি বললেন, চল্লিশ বছর। তারপর বললেন, যেখানেই নামাজের সময় হয়ে যায়, সেখানেই নামাজ পড়ে নাও, ফজিলত তাতেই। মুসলিমও তাঁর সহীহ গ্রন্থে একই হাদিস বর্ণনা করেছেন।"
          },
          {
            "en": "The hadith honours both houses named in the verse and sets them in order: the Kaʿbah first, then al-Aqṣā, forty years apart. Yet its closing line keeps the worshipper from making holiness a matter of place alone. The whole earth has been made a place of prayer, so wherever the hour finds you, you may pray. The journey exalts al-Aqṣā without imprisoning worship inside its walls. The door of nearness to God, the hadith reminds us, opens on every patch of ground.",
            "bn": "আয়াতে যে দুই ঘরের নাম এসেছে, হাদিসটি দুটিকেই সম্মান দেয় এবং তাদের ক্রমও বলে দেয়: আগে কাবা, তারপর আকসা, মাঝে চল্লিশ বছরের ব্যবধান। তবে শেষ বাক্যটি ইবাদতকারীকে সাবধান করে, পবিত্রতাকে যেন শুধু জায়গার সঙ্গে বেঁধে ফেলা না হয়। গোটা জমিনকেই নামাজের জায়গা বানানো হয়েছে, তাই যেখানেই নামাজের সময় হয়, সেখানেই আপনি নামাজ পড়তে পারেন। এই সফর আকসাকে মর্যাদা দেয়, কিন্তু ইবাদতকে তার দেয়ালের ভেতরে আটকে রাখে না। হাদিসটি মনে করিয়ে দেয়, আল্লাহর নৈকট্যের দরজা জমিনের প্রতিটি কোণেই খোলা।"
          }
        ]
      },
      {
        "h": {
          "en": "Awake, or a Vision?",
          "bn": "জাগ্রত অবস্থায়, নাকি স্বপ্নে?"
        },
        "p": [
          {
            "en": "The early scholars differed over how the journey happened, and the tafsir keeps the difference open. al-Qurṭubī reports a group holding that it was a journey of the soul: the Prophet's body never left its resting place, and what he saw was a true vision, for the visions of prophets are true. He names Muʿāwiyah and ʿĀʾishah (may God be pleased with them) as holding this, and mentions it also from al-Ḥasan and Ibn Isḥāq. at-Tabari records ʿĀʾishah's own words, that his body was not missed; rather God made his soul journey.",
            "bn": "সফরটা কীভাবে হয়েছিল, তা নিয়ে শুরুর যুগের আলিমদের মধ্যে মতভেদ ছিল, আর তাফসীর সেই মতভেদ খোলাখুলিই রেখে দেয়। কুরতুবী জানান, একদল আলিমের মতে এটি ছিল রূহের সফর: নবীর দেহ তাঁর শোয়ার জায়গা ছেড়ে কোথাও যায়নি, আর তিনি যা দেখেছেন তা ছিল সত্য স্বপ্ন, কারণ নবীদের স্বপ্ন সত্য হয়। কুরতুবী বলেন, মুআবিয়া ও আয়িশা (রাঃ) এই মত পোষণ করতেন, আর হাসান ও ইবন ইসহাক থেকেও এ মত বর্ণিত আছে। তাবারী আয়িশা (রাঃ)-এর নিজের কথা উদ্ধৃত করেছেন: রাসূলের দেহ বিছানা থেকে হারিয়ে যায়নি, বরং আল্লাহ তাঁর রূহকে সফর করিয়েছেন।"
          },
          {
            "en": "A second group held that the journey to Jerusalem was in the body and while awake. al-Qurṭubī argues the point from the wording itself: God says He took His servant, and ʿabd names body and soul together, not His servant's soul alone; and He opens with Glory, which suits a bodily marvel rather than a dream. Ma'arif al-Qur'an reports this to be the position of the majority. at-Tabari, having laid out both readings, leaves the matter with God, who knows best which of them it was. The tafsir names the sides and forces no verdict.",
            "bn": "আরেক দলের মতে, জেরুজালেম পর্যন্ত সফর হয়েছিল দেহসহ, জাগ্রত অবস্থায়। কুরতুবী আয়াতের শব্দ থেকেই এর দলিল দেন। আল্লাহ বলেছেন, তিনি তাঁর বান্দাকে নিয়ে গেছেন। আর আবদ বা বান্দা বলতে দেহ ও রূহ দুটোই বোঝায়, শুধু রূহ নয়। তা ছাড়া আয়াতটি শুরু হয়েছে সুবহান দিয়ে, যা দেহসহ ঘটা কোনো বিস্ময়ের সঙ্গেই মানায়, স্বপ্নের সঙ্গে নয়। মাআরিফুল কুরআন জানায়, অধিকাংশ আলিমের মত এটাই। তাবারী দুই মতই তুলে ধরে বিষয়টা আল্লাহর ওপর ছেড়ে দেন, কোনটি ঘটেছিল তা তিনিই ভালো জানেন। তাফসীর দুই পক্ষের কথাই বলে, কোনো রায় চাপিয়ে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Shown the Signs",
          "bn": "নিদর্শন দেখানোর জন্য"
        },
        "p": [
          {
            "en": "The verse gives the purpose: li-nuriyahu min āyātinā, that We might show him some of Our signs. Ibn Kathir reads these as great signs. as-Saʿdī says God showed him of His signs what increased him in guidance, insight, firmness and discernment. The grammar is worth pausing on. The Prophet ﷺ is shown; it is God who does the showing. Even at the summit, he is the receiver of a gift, not its author. The night journey is something done to him and for him, by his Lord, from beginning to end.",
            "bn": "আয়াত নিজেই উদ্দেশ্যটা বলে দেয়: লিনুরিয়াহু মিন আয়াতিনা, যাতে আমি তাঁকে আমার কিছু নিদর্শন দেখাই। ইবন কাসীরের মতে এগুলো ছিল বড় বড় নিদর্শন। সাদী বলেন, আল্লাহ তাঁকে এমন নিদর্শন দেখিয়েছেন, যা তাঁর হেদায়েত, অন্তর্দৃষ্টি, দৃঢ়তা আর সত্য-মিথ্যা চেনার ক্ষমতা আরও বাড়িয়ে দিয়েছে। এখানে বাক্যের গঠনটা একটু থেমে দেখার মতো। নবী ﷺ দেখছেন, কিন্তু দেখাচ্ছেন আল্লাহ। এত উঁচুতে পৌঁছেও তিনি উপহার গ্রহণকারী, উপহারদাতা নন। রাতের এই সফর শুরু থেকে শেষ পর্যন্ত তাঁর রবই তাঁর জন্য ঘটিয়েছেন।"
          },
          {
            "en": "The verse then closes on His names: He is the Hearing, the Seeing. al-Muyassar unfolds them, that He hears every voice and sees all that can be seen, and gives everyone his due in this world and the next. The seal answers the opening. A God who is beyond compare, who alone could do such a thing, is also the God who hears and sees His servant closely. Distance and nearness meet in Him. The God exalted above all is not far from the servant He chooses to honour.",
            "bn": "আয়াত শেষ হয় তাঁর দুটি নাম দিয়ে: তিনি সর্বশ্রোতা, সর্বদ্রষ্টা। মুয়াসসার এর ব্যাখ্যায় বলে, তিনি প্রতিটি আওয়াজ শোনেন, যা কিছু দেখা যায় সবই দেখেন, আর দুনিয়া ও আখিরাতে প্রত্যেককে তার প্রাপ্য দেন। আয়াতের শেষটা এভাবে শুরুর সঙ্গে মিলে যায়। যে আল্লাহর কোনো তুলনা নেই, এমন কাজ যিনি একাই করতে পারেন, তিনিই আবার তাঁর বান্দার কথা কাছ থেকে শোনেন, তার অবস্থা কাছ থেকে দেখেন। দূরত্ব আর নৈকট্য তাঁর মধ্যেই মিলেছে। যিনি সবকিছুর ঊর্ধ্বে, তিনি সেই বান্দা থেকে দূরে নন, যাকে তিনি সম্মান দিতে বেছে নেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Title Worth Having",
          "bn": "পাওয়ার মতো পরিচয়"
        },
        "p": [
          {
            "en": "Read whole, the verse teaches by its very order. It begins with God's glory and ends with His hearing and sight; between the two it carries His servant by night and shows him wonders. And at the centre of it all stands one word: ʿabd. The most honoured human being, at his most honoured hour, is named by the plainest relationship a person can have with God, which is simply to belong to Him. as-Saʿdī's point returns here: he reached the heights by perfecting that belonging.",
            "bn": "পুরো আয়াতটা একসঙ্গে পড়লে দেখা যায়, এর সাজানোর ধরনটাই একটা শিক্ষা। শুরু আল্লাহর মহিমা দিয়ে, শেষ তাঁর শোনা ও দেখা দিয়ে। মাঝখানে তিনি রাতের বেলা তাঁর বান্দাকে নিয়ে যান, তাঁকে বিস্ময় দেখান। আর সবকিছুর কেন্দ্রে একটি শব্দ: আবদ। সবচেয়ে সম্মানিত মানুষটিকে তাঁর সবচেয়ে সম্মানের মুহূর্তে ডাকা হয়েছে আল্লাহর সঙ্গে মানুষের সবচেয়ে সাদামাটা সম্পর্কের নামে: কেবল তাঁর হয়ে থাকা। সাদীর কথাটা এখানে আবার আসে: এই হয়ে থাকাকে পূর্ণ করেই তিনি উঁচুতে পৌঁছেছিলেন।"
          },
          {
            "en": "For a reader, that reorders the whole idea of a life worth living. We reach for titles that raise us over other people; the verse hands us the title that sets us lowest before our Lord and calls it the summit. To be God's servant is not a station left behind on the way up. It is itself the way up. What honoured the Prophet ﷺ is offered, in its own measure, to anyone willing to belong to God before belonging to anything else at all.",
            "bn": "আমাদের জন্য এতে সার্থক জীবনের পুরো ধারণাটাই নতুন করে সাজাতে হয়। আমরা এমন পরিচয় খুঁজি, যা আমাদের অন্য মানুষের ওপরে তোলে। আয়াতটি আমাদের হাতে দেয় এমন এক পরিচয়, যা রবের সামনে আমাদের সবচেয়ে নিচু করে, আর সেটাকেই বলে চূড়া। আল্লাহর বান্দা হওয়া উপরে ওঠার পথে পেছনে ফেলে আসা কোনো ধাপ নয়। এটাই উপরে ওঠার পথ। যা নবী ﷺ-কে সম্মানিত করেছিল, নিজ নিজ মাপে তা যে কেউ পেতে পারে, যদি সে অন্য সবকিছুর আগে আল্লাহর হয়ে থাকতে রাজি হয়।"
          }
        ]
      }
    ]
  },
  "17:2": {
    "sections": [
      {
        "h": {
          "en": "From the Night Journey to Musa",
          "bn": "রাতের সফর থেকে মূসার কথায়"
        },
        "p": [
          {
            "en": "The surah opens with the night journey of 17:1, and its very next sentence turns to another prophet: wa-atayna Musa l-kitab, and We gave Musa (AS) the Book. Ibn Kathir explains the turn. Having told of the night journey of His servant Muhammad ﷺ, Allah follows it at once with Musa (AS), His servant, to whom He spoke. Allah often joins the mention of Musa and Muhammad, he says, and the mention of the Torah and the Qur'an.",
            "bn": "সূরাটি শুরু হয় ১৭:১ আয়াতের রাতের সফর দিয়ে, আর ঠিক পরের বাক্যেই কথা ঘুরে যায় আরেক নবীর দিকে: ওয়া আতাইনা মূসাল কিতাব, আর আমি মূসা (আঃ)-কে কিতাব দিয়েছিলাম। এই মোড় ঘোরার ব্যাখ্যা দেন ইবন কাসীর। নিজের বান্দা মুহাম্মাদ ﷺ-এর রাতের সফরের কথা বলার পরপরই আল্লাহ উল্লেখ করেন মূসা (আঃ)-কে, যিনি তাঁর বান্দা এবং যাঁর সঙ্গে তিনি কথা বলেছেন। ইবন কাসীর বলেন, আল্লাহ প্রায়ই মূসা ও মুহাম্মাদের কথা একসঙ্গে আনেন, তাওরাত ও কুরআনের কথাও আনেন পাশাপাশি।"
          },
          {
            "en": "As-Sa'di notes the same pairing and gives its reason. Their two books, he writes, are the best of books, their two laws the most complete of laws, their two prophethoods the highest of prophethoods, and their followers the most numerous of the believers. Al-Muyassar and al-Qurtubi read the pairing as two honours set side by side: as Allah honoured Muhammad ﷺ with the night journey, or in al-Qurtubi's word with the mi'raj, so He honoured Musa (AS) by giving him the Torah.",
            "bn": "সা'দীও একই কথা লক্ষ করেন, আর এর কারণও বলেন। তাঁর ভাষায়, এই দুজনের কিতাব সব কিতাবের সেরা, দুজনের শরীয়ত সবচেয়ে পূর্ণাঙ্গ, দুজনের নবুওয়াত সবচেয়ে উঁচু, আর তাঁদের অনুসারীরাই মুমিনদের মধ্যে সংখ্যায় সবচেয়ে বেশি। মুয়াসসার ও কুরতুবী এই জোড়াকে দেখেন পাশাপাশি রাখা দুটি সম্মান হিসেবে। আল্লাহ মুহাম্মাদ ﷺ-কে সম্মানিত করেছেন রাতের সফর দিয়ে, কুরতুবীর শব্দে মি'রাজ দিয়ে। তেমনি মূসা (আঃ)-কে সম্মানিত করেছেন তাওরাত দিয়ে।"
          },
          {
            "en": "The Qur'an makes the same pairing elsewhere in so many words. In 46:12: and before it was the scripture of Musa, a guide and a mercy, and this is a confirming Book in the Arabic tongue. Within this surah the thread runs on. The Book of Musa is named here, and seven verses later, in 17:9, comes this Qur'an that guides to what is most upright.",
            "bn": "কুরআন অন্য জায়গাতেও এই জোড়া সরাসরি বলে দিয়েছে। ৪৬:১২ আয়াতে আছে: এর আগে ছিল মূসার কিতাব, পথপ্রদর্শক ও রহমত হয়ে, আর এটি আরবি ভাষায় তার সত্যায়নকারী কিতাব। এই সূরার ভেতরেও সুতোটা চলতে থাকে। এখানে মূসার কিতাবের কথা, আর সাতটি আয়াত পরে ১৭:৯ আয়াতে এই কুরআনের কথা, যা সবচেয়ে সোজা পথ দেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Glory Be, Then We Gave",
          "bn": "সুবহানা, তারপর আতাইনা"
        },
        "p": [
          {
            "en": "The grammar of the join has drawn comment. Verse 17:1 speaks of Allah in the third person, subhana lladhi asra, glory be to Him who took His servant by night. Verse 17:2 speaks in the first person plural: wa-atayna, and We gave. At-Tabari reads the two as one statement in sense: glory be to Him who took His servant by night and gave Musa the Book. The speech then turned to atayna after opening with asra, he says, following a habit of the Arabs he had explained earlier: opening with a report about someone absent, then returning to address.",
            "bn": "দুই আয়াতের এই জোড়ার ব্যাকরণ নিয়েও কথা হয়েছে। ১৭:১ আয়াত আল্লাহর কথা বলে 'তিনি' দিয়ে: সুবহানাল্লাযী আসরা, পবিত্র তিনি, যিনি তাঁর বান্দাকে রাতে নিয়ে গেছেন। ১৭:২ আয়াতে বক্তা নিজেই, 'আমি' দিয়ে: ওয়া আতাইনা, আর আমি দিয়েছি। তাবারী দুটিকে অর্থের দিক থেকে একটি বক্তব্য ধরে পড়েন। অর্থাৎ পবিত্র তিনি, যিনি বান্দাকে রাতে নিয়ে গেছেন এবং মূসাকে কিতাব দিয়েছেন। আসরা দিয়ে শুরু করে কথাটা পরে আতাইনা-তে ফিরে এসেছে। তাবারী বলেন, এটা আরবদের এক পরিচিত রীতি, যা তিনি আগেই ব্যাখ্যা করেছেন। অনুপস্থিত কারও সম্পর্কে খবর দিয়ে শুরু করা হয়, তারপর ফিরে আসা হয় সরাসরি সম্বোধনে।"
          },
          {
            "en": "Al-Qurtubi records two explanations, each under qila, it is said. On the first, the sense is at-Tabari's: glory be to Him who took His servant by night and gave Musa the Book, the speech moving out of the third person into Allah's report about Himself. On the second, asra in 17:1 already means asrayna, We took by night, as the words that follow show: li-nuriyahu min ayatina, that We might show him of Our signs. Wa-atayna is then joined to it by meaning rather than by outward form.",
            "bn": "কুরতুবী দুটি ব্যাখ্যা উল্লেখ করেন, দুটিই 'বলা হয়' বলে। প্রথমটিতে অর্থ তাবারীর মতোই: পবিত্র তিনি, যিনি বান্দাকে রাতে নিয়ে গেছেন আর মূসাকে কিতাব দিয়েছেন। কথা এখানে 'তিনি' ছেড়ে চলে আসে আল্লাহর নিজের সম্পর্কে নিজের খবরে। দ্বিতীয় ব্যাখ্যায় ১৭:১ আয়াতের আসরা শব্দটিই আসলে আসরাইনা, আমি রাতে নিয়ে গেছি। তার প্রমাণ পরের কথাটি: লিনুরিয়াহু মিন আয়াতিনা, যাতে আমি তাঁকে আমার কিছু নিদর্শন দেখাই। এই হিসেবে ওয়া আতাইনা আগের কথার সঙ্গে যুক্ত হয়েছে বাহ্যিক রূপে নয়, অর্থের দিক থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Made It, or Made Him",
          "bn": "কিতাবকে, নাকি মূসাকে"
        },
        "p": [
          {
            "en": "The Book given to Musa (AS) is the Torah. At-Tabari, Ibn Kathir, as-Sa'di, al-Qurtubi and al-Muyassar all say so in plain words, and al-Baghawi's short note does not stop on the point. Then comes wa-ja'alnahu hudan, and We made it a guidance, and a small question follows: to what does the pronoun -hu refer? Ibn Kathir answers at once: the Book. At-Tabari's paraphrase says the same, and We made the Book, which is the Torah, a clear statement of the truth.",
            "bn": "মূসা (আঃ)-কে দেওয়া কিতাব হলো তাওরাত। তাবারী, ইবন কাসীর, সা'দী, কুরতুবী ও মুয়াসসার সবাই স্পষ্ট ভাষায় এ কথা বলেন। বাগাভীর সংক্ষিপ্ত টীকা এ প্রসঙ্গে থামেনি। এরপর আসে ওয়া জাআলনাহু হুদান, আর আমি একে হিদায়াত বানিয়েছি। এখানে ছোট্ট একটা প্রশ্ন ওঠে: 'হু', অর্থাৎ 'একে', কার দিকে ইঙ্গিত করছে? ইবন কাসীর সঙ্গে সঙ্গে উত্তর দেন: কিতাবের দিকে। তাবারীর ব্যাখ্যাও একই: আমি কিতাবকে, অর্থাৎ তাওরাতকে, সত্যের সুস্পষ্ট বিবরণ বানিয়েছি।"
          },
          {
            "en": "Al-Qurtubi gives the same first: that Book. Then, under qila, he records a second view, that the pronoun refers to Musa (AS) himself, so that it is the prophet who is made a guidance for his people. He sets the two down without arguing between them, and the article leaves them so. Either way the verb belongs to Allah: wa-ja'alnahu, and We made it, or him. Neither the Book nor the prophet is a guidance of its own accord. Each is made so by the One who gave it.",
            "bn": "কুরতুবীও প্রথমে একই কথা বলেন: সেই কিতাব। তারপর 'বলা হয়' বলে দ্বিতীয় একটি মত আনেন। সে মতে সর্বনামটি মূসা (আঃ)-কে বোঝায়, অর্থাৎ নবীকেই তাঁর জাতির জন্য হিদায়াত বানানো হয়েছে। দুটি মতের মধ্যে তিনি কোনো তর্ক তোলেন না, আমরাও এখানে মীমাংসা করছি না। তবে যেভাবেই পড়া হোক, কাজটা আল্লাহর: আমি বানিয়েছি, কিতাবকে কিংবা মূসাকে। কিতাব হোক বা নবী, কোনোটিই নিজে থেকে হিদায়াত নয়। যিনি দিয়েছেন, তিনিই তাদের হিদায়াত বানিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Out of the Dark, Into Light",
          "bn": "অন্ধকার ছেড়ে আলোর পথে"
        },
        "p": [
          {
            "en": "What did that guidance consist of? At-Tabari answers precisely: Allah made the Torah a clear statement of the truth, bayan, and a pointer for them to the clear road of what is right, in what He made obligatory on them, what He commanded them and what He forbade them. Guidance, on his reading, is a map of duties, commands and prohibitions. Al-Muyassar uses kindred words, bayan for the truth and irshad, direction, for the Children of Israel. Ibn Kathir glosses hudan as hadiyan, a guide.",
            "bn": "সেই হিদায়াতের ভেতরে কী ছিল? তাবারী খুব নির্দিষ্ট করে উত্তর দেন। আল্লাহ তাওরাতকে বানিয়েছেন সত্যের সুস্পষ্ট বিবরণ, আর তাদের জন্য সঠিক পথের নিশানা। যা তিনি তাদের উপর ফরজ করেছেন, যার আদেশ দিয়েছেন আর যা থেকে নিষেধ করেছেন, সব কিছুতে। তাঁর পাঠে হিদায়াত হলো দায়িত্ব, আদেশ আর নিষেধের এক নকশা। মুয়াসসারও কাছাকাছি শব্দ ব্যবহার করেন: সত্যের বয়ান, আর বনী ইসরাঈলের জন্য ইরশাদ, অর্থাৎ পথনির্দেশ। ইবন কাসীর হুদা শব্দের ব্যাখ্যা দেন হাদিয়ান দিয়ে, মানে পথপ্রদর্শক।"
          },
          {
            "en": "As-Sa'di frames the same thing as movement: they are guided by it, through the darknesses of ignorance, to knowledge of the truth. At-Tabari, after saying that the people of interpretation held views like his own, relays Qatada in a close picture: Allah made it a guidance for them that brings them out of the darknesses into the light, and He made it a mercy for them. Qatada's added word, mercy, matches the Qur'an's own pairing for the Book of Musa in 46:12: a guide and a mercy.",
            "bn": "সা'দী একই কথাকে দেখেন চলার ছবি হিসেবে। মূর্খতার অন্ধকারের ভেতর দিয়ে তারা এর সাহায্যে সত্যের জ্ঞানের দিকে পথ খুঁজে পায়। তাবারী জানান, তাফসীরকারেরা তাঁর মতোই ব্যাখ্যা করেছেন, তারপর কাতাদার কথা আনেন, যার ছবিটা খুব কাছাকাছি। আল্লাহ একে তাদের জন্য হিদায়াত বানিয়েছেন, যা তাদের অন্ধকার থেকে বের করে আলোয় নিয়ে আসে, আর একে বানিয়েছেন তাদের জন্য রহমত। কাতাদার যোগ করা শব্দ রহমত মিলে যায় ৪৬:১২ আয়াতে মূসার কিতাবের জন্য কুরআনের নিজের জোড়ার সঙ্গে: পথপ্রদর্শক ও রহমত।"
          },
          {
            "en": "The verse also names who received it: li-bani Isra'il, for the Children of Israel. What follows describes what the Book given to them enjoined. It describes and nothing more. It sets no present-day people, state or community on trial, and it gives no warrant for any political claim for or against anyone living. The reader's share in it lies elsewhere, in the command itself, which the Qur'an carries to every reader in its own voice.",
            "bn": "আয়াতটি কারা এটা পেয়েছিল তাও বলে দেয়: লিবানী ইসরাঈল, বনী ইসরাঈলের জন্য। এরপর যা আসে, তা সেই কিতাব তাদের কী নির্দেশ দিয়েছিল তারই বর্ণনা। এটুকু বর্ণনাই, এর বেশি কিছু নয়। বর্তমানের কোনো জাতি, রাষ্ট্র বা সম্প্রদায়কে এ আয়াত কাঠগড়ায় তোলে না। জীবিত কারও পক্ষে বা বিপক্ষে কোনো রাজনৈতিক দাবির ভিত্তিও এখানে নেই। পাঠকের ভাগ অন্য জায়গায়: আদেশটির মধ্যে, যা কুরআন নিজের ভাষায় প্রত্যেক পাঠকের কাছে পৌঁছে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Spoken To, or Spoken Of",
          "bn": "সরাসরি ডাক, নাকি তাদের খবর"
        },
        "p": [
          {
            "en": "Next comes alla tattakhidhu, that you not take, and here the reciters differ. At-Tabari reports that the general body of the reciters of Madinah and Kufa read tattakhidhu with ta, addressing the hearers: We gave Musa the Book on the terms that you, O Children of Israel, not take a wakil besides Me. Some reciters of Basra read yattakhidhu with ya, as a report about the Children of Israel: We made it guidance for them, that they not take a wakil besides Me.",
            "bn": "এরপর আসে আল্লা তাত্তাখিযূ, যেন তোমরা গ্রহণ না করো। এখানে কারীদের পাঠে পার্থক্য আছে। তাবারী জানান, মদীনা ও কূফার অধিকাংশ কারী পড়েছেন 'তা' দিয়ে, তাত্তাখিযূ, শ্রোতাদের সরাসরি সম্বোধন করে। অর্থ দাঁড়ায়: আমি মূসাকে কিতাব দিয়েছি এই শর্তে যে, হে বনী ইসরাঈল, তোমরা আমাকে ছাড়া কাউকে ওয়াকীল বানাবে না। বসরার কিছু কারী পড়েছেন 'ইয়া' দিয়ে, ইয়াত্তাখিযূ। তখন এটা বনী ইসরাঈল সম্পর্কে খবর: আমি একে তাদের জন্য হিদায়াত বানিয়েছি, যাতে তারা আমাকে ছাড়া কাউকে ওয়াকীল না বানায়।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both name the reciter of the ya reading as Abu 'Amr, with the rest reading ta. Al-Baghawi gives the grounds of each: ya, because it is a report about them; ta, in the sense of 'We said to them: do not take.' Al-Qurtubi, right after the ta reading, says this is then of the kind called talwin al-khitab, a varying of the address. On that reading the verse does pass from speaking about Musa and his people to speaking to them.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই 'ইয়া'-র পাঠের কারীর নাম বলেন: আবু আমর। বাকিরা পড়েছেন 'তা' দিয়ে। বাগাভী দুই পাঠেরই কারণ দেখান। 'ইয়া', কারণ এটা তাদের সম্পর্কে খবর। আর 'তা'-র অর্থ: আমি তাদের বলেছিলাম, তোমরা গ্রহণ কোরো না। 'তা'-র পাঠ উল্লেখ করার ঠিক পরেই কুরতুবী বলেন, এটা তালভীনুল খিতাবের অন্তর্ভুক্ত, অর্থাৎ সম্বোধনের ধরন বদলানো। আয়াতটি মূসা ও তাঁর জাতির কথা বলতে বলতে হঠাৎ তাদেরকেই সম্বোধন করে বসে।"
          },
          {
            "en": "At-Tabari then rules on the pair. They are two readings sound in meaning, he says, in agreement and not in conflict, and whichever of them a reciter follows, he has hit what is right. He prefers the reading with ta only because it is better known in recitation and more widely spread among the reciters than the reading with ya. By his own account, then, the sense does not change: whether the Book speaks to them or about them, the demand it carries is the same.",
            "bn": "এরপর তাবারী দুই পাঠ নিয়ে রায় দেন। তাঁর ভাষায়, দুটিই অর্থের দিক থেকে সঠিক পাঠ, একটি আরেকটির সঙ্গে মেলে, বিরোধ নেই। যে কারী যেটিই পড়ুন, তিনি সঠিকটাই পড়েছেন। তবু তিনি 'তা'-র পাঠকে অগ্রাধিকার দেন, শুধু এ কারণে যে, পাঠ হিসেবে সেটি বেশি পরিচিত আর কারীদের মধ্যে বেশি প্রচলিত। তাবারীর নিজের কথাতেই তাই অর্থে কিছু বদলায় না। কিতাব তাদের সরাসরি বলুক বা তাদের সম্পর্কে বলুক, দাবি একটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "How the Clause Hangs",
          "bn": "বাক্যাংশটি জুড়েছে কীভাবে"
        },
        "p": [
          {
            "en": "A smaller question sits in the word alla itself, a fusion of an and la. How does the clause attach to what comes before it? The fetched commentators give three accounts. At-Tabari and al-Baghawi read it as bi-an la, on the terms that not: We gave Musa the Book with this, that you not take another wakil. Ibn Kathir reads it as li-alla, lest, which gives purpose: the Book was made a guide so that they would not take one. Al-Qurtubi also reports this construction, under qila.",
            "bn": "আরও ছোট একটি প্রশ্ন লুকিয়ে আছে 'আল্লা' শব্দটির ভেতরেই, যা 'আন' ও 'লা' মিলে তৈরি। এই অংশটি আগের কথার সঙ্গে কীভাবে যুক্ত? যে তাফসীরগুলো আমরা দেখেছি, তাতে তিনটি ব্যাখ্যা পাওয়া যায়। তাবারী ও বাগাভী একে পড়েন 'বিআন লা' হিসেবে, অর্থাৎ এই শর্তে যে না। মানে, আমি মূসাকে কিতাব দিয়েছি এ কথা দিয়ে যে, তোমরা অন্য কাউকে ওয়াকীল বানাবে না। ইবন কাসীর পড়েন 'লিআল্লা', যাতে না, অর্থাৎ উদ্দেশ্য বোঝাতে: কিতাবকে পথপ্রদর্শক বানানো হয়েছে, যেন তারা কাউকে ওয়াকীল না বানায়। কুরতুবীও 'বলা হয়' বলে এ গঠনটি উল্লেখ করেন।"
          },
          {
            "en": "The third account is al-Farra's, which al-Qurtubi relays: the implied sense is 'We charged him in the Book that you not take a wakil besides Me.' On this reading alla tattakhidhu is the content of a charge laid on Musa (AS) for his people. As-Sa'di holds the ideas together: We said that to them, he writes, and We sent the Book down to them for that, so that they would worship Allah alone. None of the fetched texts refutes another, and the article leaves them side by side.",
            "bn": "তৃতীয় ব্যাখ্যাটি ফাররার, কুরতুবী তা উদ্ধৃত করেন। তাঁর মতে উহ্য অর্থ হলো: আমি কিতাবে তাঁকে নির্দেশ দিয়ে রেখেছিলাম যে, তোমরা আমাকে ছাড়া কাউকে ওয়াকীল বানাবে না। এ পাঠে আল্লা তাত্তাখিযূ হলো সেই নির্দেশের বিষয়বস্তু, যা তাঁর জাতির জন্য মূসা (আঃ)-কে দেওয়া হয়েছিল। সা'দী দুই ধারণাকে একসঙ্গে ধরেন। তাঁর ভাষায়: আমি তাদের এ কথা বলেছি, আর এ উদ্দেশ্যেই তাদের কাছে কিতাব নাযিল করেছি, যাতে তারা কেবল আল্লাহরই ইবাদত করে। তাফসীরগুলো এই ব্যাখ্যাগুলো পাশাপাশি রেখেছে, কেউ কাউকে খণ্ডন করেনি। আমরাও সেখানেই রেখে দিচ্ছি।"
          }
        ]
      },
      {
        "h": {
          "en": "Guardian, Partner, or Surety",
          "bn": "অভিভাবক, শরিক, নাকি জিম্মাদার"
        },
        "p": [
          {
            "en": "The weight of the verse falls on its last word, wakil. Al-Qurtubi gives the base sense: the wakil is whoever a matter is entrusted to. At-Tabari, noting that he has explained the word before, renders the verse here as: that you not take, besides Me, a hafiz for yourselves, a keeper who watches over you. Ibn Kathir widens it to three meanings: a wali, a protector; a nasir, a helper; and a ma'bud, an object of worship. Al-Muyassar joins the first and last: a wali or an object of worship to whom they hand their affairs.",
            "bn": "আয়াতের ভার পড়েছে শেষ শব্দটিতে: ওয়াকীল। কুরতুবী মূল অর্থটা দেন। ওয়াকীল সে, যার হাতে কোনো কাজ সঁপে দেওয়া হয়। তাবারী বলেন, শব্দটির অর্থ তিনি আগেই ব্যাখ্যা করেছেন। এখানে আয়াতের অর্থ দাঁড় করান এভাবে: আমাকে ছাড়া নিজেদের জন্য কোনো হাফীয বানিয়ো না, মানে এমন কাউকে, যে তোমাদের রক্ষা করে ও দেখে রাখে। ইবন কাসীর অর্থটা তিনটি দিকে ছড়িয়ে দেন: ওয়ালী, অর্থাৎ অভিভাবক; নাসীর, অর্থাৎ সাহায্যকারী; আর মা'বূদ, অর্থাৎ যার ইবাদত করা হয়। মুয়াসসার প্রথম ও শেষটিকে মিলিয়ে বলেন: এমন অভিভাবক বা উপাস্য, যার হাতে তারা নিজেদের কাজকর্ম সঁপে দেয়।"
          },
          {
            "en": "Others name the relation more narrowly. Al-Qurtubi reports from al-Kalbi a lord on whom they rely in their affairs, and from al-Farra' two glosses: a kafil, a surety for their affairs, and kafi, one who suffices. Al-Baghawi pairs two words, rabb and kafil, lord and guarantor. As-Sa'di describes the One they should take as wakil: the one who manages for them the affairs of their religion and their world, so that they do not attach themselves to any creature besides Him, creatures who own nothing and benefit them in nothing.",
            "bn": "অন্যরা সম্পর্কটাকে আরও নির্দিষ্ট করে বলেন। কুরতুবী কালবী থেকে আনেন: এমন রব, যার উপর তারা নিজেদের কাজে ভরসা করে। আর ফাররা থেকে আনেন দুটি অর্থ। একটি কাফীল, অর্থাৎ তাদের কাজের জিম্মাদার। অন্যটি কাফী, অর্থাৎ যিনি যথেষ্ট। বাগাভী দুটি শব্দ পাশাপাশি রাখেন: রব ও কাফীল, প্রতিপালক ও জামিন। সা'দী বর্ণনা করেন, কাকে ওয়াকীল বানানো উচিত। তিনি সেই সত্তা, যিনি তাদের দ্বীন ও দুনিয়ার কাজ সামলান। ফলে তারা আল্লাহ ছাড়া কোনো সৃষ্টির সঙ্গে নিজেদের বেঁধে রাখবে না, কারণ সৃষ্টির হাতে কিছুই নেই, আর তারা কোনো উপকারও করতে পারে না।"
          },
          {
            "en": "Mujahid gives the sharpest gloss: wakil here means sharik, a partner. At-Tabari reports it by its chain through Ibn Abi Najih and then explains what Mujahid saw in the word. It is as though, he writes, Mujahid held that whoever sets up anything besides Allah in His place has made it His partner, and a wakil for himself in Allah's place. On this view, a trustee set in Allah's place is already a partner.",
            "bn": "সবচেয়ে কড়া ব্যাখ্যাটি মুজাহিদের: এখানে ওয়াকীল মানে শারীক, অর্থাৎ শরিক। তাবারী ইবন আবী নাজীহের সূত্রে সনদসহ কথাটি আনেন, তারপর ব্যাখ্যা করেন মুজাহিদ শব্দটিতে কী দেখেছিলেন। তাঁর ভাষায়, মুজাহিদ যেন মনে করতেন, যে আল্লাহ ছাড়া অন্য কিছুকে আল্লাহর জায়গায় বসায়, সে সেটিকে আল্লাহর শরিক বানায়, আর নিজের জন্য বানায় আল্লাহর জায়গায় বসানো ওয়াকীল। এ মতে আল্লাহর জায়গায় বসানো ভরসার পাত্র আসলে শরিকই।"
          }
        ]
      },
      {
        "h": {
          "en": "Sent to Every Prophet",
          "bn": "প্রত্যেক নবীর কাছে একই বাণী"
        },
        "p": [
          {
            "en": "Why is this the command the verse names as the content of that guidance? Ibn Kathir gives the ground: Allah revealed to every prophet He sent that he worship Him alone, with no partner. The Qur'an says as much in 21:25: We sent no messenger before you except that We revealed to him that there is no god but Me, so worship Me. And the word itself returns in 73:9, addressed to the Prophet ﷺ: there is no god but He, so take Him as wakil.",
            "bn": "সেই হিদায়াতের বিষয় হিসেবে আয়াতটি এই আদেশটিকেই কেন সামনে আনল? ইবন কাসীর কারণটা বলেন: আল্লাহ যত নবী পাঠিয়েছেন, প্রত্যেকের কাছে ওহী পাঠিয়েছেন যে, শরিক ছাড়া কেবল তাঁরই ইবাদত করতে হবে। কুরআনও ২১:২৫ আয়াতে একই কথা বলে: তোমার আগে আমি যে রাসূলই পাঠিয়েছি, তার কাছে ওহী পাঠিয়েছি যে, আমি ছাড়া কোনো ইলাহ নেই, অতএব আমারই ইবাদত করো। আর শব্দটি নিজেই ফিরে আসে ৭৩:৯ আয়াতে, নবী ﷺ-কে সম্বোধন করে: তিনি ছাড়া কোনো ইলাহ নেই, অতএব তাঁকেই ওয়াকীল বানাও।"
          },
          {
            "en": "No hadith is attached to this verse in the commentaries fetched for it, and none is brought here. As-Sa'di's phrase names the hidden cost of any other wakil: creatures who own nothing and can do nothing for us. A salary, a patron, a reputation, the goodwill of one person can each be a means. What the verse rules out is making any of them the one on whom our affairs finally rest, as if it held what only Allah holds.",
            "bn": "যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিতে এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত নেই, তাই এখানেও কোনো হাদীস আনা হয়নি। অন্য কাউকে ওয়াকীল বানানোর গোপন খরচটা সা'দীর কথায় ধরা পড়ে: সৃষ্টির হাতে কিছু নেই, আমাদের জন্য তারা কিছুই করতে পারে না। বেতন, প্রভাবশালী কেউ, সুনাম, কোনো একজনের সুনজর, এর প্রত্যেকটা উপায় হতে পারে। আয়াত যা নিষেধ করে তা হলো এদের কাউকে এমন জায়গায় বসানো, যেন শেষ পর্যন্ত আমাদের সব কাজ তার উপরই দাঁড়িয়ে, যেন যা কেবল আল্লাহর হাতে তা তার হাতে।"
          },
          {
            "en": "Read with 17:1, the order is telling. One prophet is carried by night to be shown signs; another is given a Book; and the one instruction this verse records from that Book is neither a rite nor a rule of trade but a matter of trust. Who holds my affairs? The Children of Israel were told: no one besides Me. The Qur'an, which 17:9 calls the guide to what is most upright, puts the same question to its own reader.",
            "bn": "১৭:১ আয়াতের সঙ্গে মিলিয়ে পড়লে ক্রমটা নিজেই কথা বলে। একজন নবীকে রাতে নিয়ে যাওয়া হলো নিদর্শন দেখাতে। আরেকজনকে দেওয়া হলো কিতাব। আর সেই কিতাব থেকে এ আয়াত যে একটি নির্দেশ তুলে আনল, তা কোনো ইবাদতের রীতি নয়, লেনদেনের বিধানও নয়। তা ভরসার প্রশ্ন: আমার কাজকর্ম কার হাতে? বনী ইসরাঈলকে বলা হয়েছিল: আমাকে ছাড়া আর কারও হাতে নয়। ১৭:৯ আয়াত যে কুরআনকে সবচেয়ে সোজা পথের দিশারি বলেছে, সেই কুরআন তার নিজের পাঠকের সামনেও একই প্রশ্ন রাখে।"
          }
        ]
      }
    ]
  },
  "17:4": {
    "sections": [
      {
        "h": {
          "en": "Told Before It Happened",
          "bn": "ঘটার আগেই জানানো"
        },
        "p": [
          {
            "en": "After the night journey, 17:2 and 17:3 turn to Musa (AS): the Book was given to him as guidance for the Children of Israel, and they are addressed as descendants of those carried with Nuh (AS). Verse 17:4 follows directly: wa-qadayna ila bani isra'ila fi l-kitab, and We conveyed to the Children of Israel in the Book, la-tufsidunna fi l-ardi marratayn, you will surely cause corruption in the land twice, wa-la-ta'lunna 'uluwwan kabira, and you will surely rise to a great height of arrogance.",
            "bn": "রাতের সফরের পর ১৭:২ ও ১৭:৩ আয়াতে কথা ফেরে মূসা (আঃ)-এর দিকে। তাঁকে কিতাব দেওয়া হয়েছিল বানী ইসরাঈলের হিদায়াত হিসেবে। আর তাদের ডাকা হয়েছে নূহ (আঃ)-এর সঙ্গে নৌকায় তোলা মানুষদের বংশধর বলে। ঠিক এর পরেই ১৭:৪ আয়াত: ওয়া কাদাইনা ইলা বানী ইসরাঈলা ফিল কিতাব, আর আমি কিতাবে বানী ইসরাঈলকে জানিয়ে দিয়েছিলাম। লাতুফসিদুন্না ফিল আরদি মাররাতাইন, তোমরা অবশ্যই পৃথিবীতে দুবার বিপর্যয় ঘটাবে। ওয়া লাতা'লুন্না 'উলুওয়ান কাবীরা, আর অবশ্যই ঔদ্ধত্যে অনেক উঁচুতে উঠবে।"
          },
          {
            "en": "At-Tabari begins from the root. Al-qada', he says, is to finish with a thing and be done with it, and the word is then used of anything settled. So the verse means that God had settled the matter in what He revealed of His Book to Musa (AS), by informing them and telling them in advance. He relays the gloss a'lamnahum, We informed them, from Ibn Zayd and from Ibn Abbas by one chain, and from Mujahid akhbarna, We told. Ibn Kathir reads it the same way, citing 15:66.",
            "bn": "তাবারী শুরু করেন শব্দের মূল থেকে। তাঁর ব্যাখ্যায় কাদা মানে কোনো কাজ শেষ করে তার পাট চুকিয়ে ফেলা। পরে যা কিছু চূড়ান্ত হয়ে গেছে, সবকিছুর বেলায় শব্দটা চলে। তাই আয়াতের অর্থ দাঁড়ায়: মূসা (আঃ)-এর উপর নাযিল করা কিতাবে আল্লাহ বিষয়টা চূড়ান্ত করে রেখেছিলেন, তাদের আগেভাগে জানিয়ে দিয়ে, খবর দিয়ে। আ'লামনাহুম, আমি তাদের জানিয়েছি, এই ব্যাখ্যা তিনি আনেন ইবন যায়দ থেকে, আর এক সনদে ইবন আব্বাস (রাঃ) থেকে। মুজাহিদ থেকে আনেন আখবারনা, আমি খবর দিয়েছি। ইবন কাসীরও একই অর্থ নেন, আর প্রমাণ হিসেবে আনেন ১৫:৬৬ আয়াত।"
          }
        ]
      },
      {
        "h": {
          "en": "Informed, or Decreed Upon",
          "bn": "জানিয়ে দেওয়া, নাকি ফয়সালা"
        },
        "p": [
          {
            "en": "At-Tabari also records others who read the verb as a decree passed over them. Ibn Abbas, by a second chain, said it is a decree that went forth against them, and Qatada called it a decree He decreed upon the people. On that view, at-Tabari explains, God decreed it upon them in the Mother of the Book and in His prior knowledge. Al-Qurtubi gives the same split: from Ibn Abbas, We informed and told; from Qatada, hakamna, We ruled; and a third view, qila, that it means We revealed.",
            "bn": "তাবারী এমন কয়েকজনের কথাও সংরক্ষণ করেন, যাঁদের মতে এটি তাদের উপর জারি হওয়া ফয়সালা। ইবন আব্বাস (রাঃ) থেকে আরেক সনদে আসে: এ এক ফয়সালা, যা তাদের উপর কার্যকর হয়ে গেছে। কাতাদা বলেন: এ সেই ফয়সালা, যা তিনি এ জাতির উপর করেছেন। তাবারী বলেন, এ মত অনুযায়ী অর্থ হলো, উম্মুল কিতাবে এবং নিজের পূর্বজ্ঞানে আল্লাহ তাদের ব্যাপারে এ ফয়সালা করে রেখেছিলেন। কুরতুবীও একই ভাগ দেখান। ইবন আব্বাস (রাঃ) থেকে: জানিয়েছি, খবর দিয়েছি। কাতাদা থেকে: হাকামনা, হুকুম দিয়েছি। আর 'বলা হয়' দিয়ে তৃতীয় একটি মত: অর্থ হলো ওহী পাঠিয়েছি।"
          },
          {
            "en": "Al-Qurtubi then sets out the grammar of Qatada's view: ila stands for 'ala, so it reads We decreed against them and ruled, and he adds that Ibn Abbas said this too. At-Tabari says the views all come back to one meaning, then argues for informing from the recitation itself. The readers agree on la-tufsidunna with ta, addressing them directly. Had the sense been a decree passed over them, he says, the third person with ya would have been more fitting; because it was informing them and saying to them, the second person fits the address.",
            "bn": "এরপর কুরতুবী কাতাদার মতের ব্যাকরণ খুলে বলেন। এখানে ইলা এসেছে 'আলা অর্থে, তাই বাক্য দাঁড়ায়: আমি তাদের বিরুদ্ধে ফয়সালা করেছি, হুকুম দিয়েছি। তিনি যোগ করেন, ইবন আব্বাস (রাঃ)-ও এ কথা বলেছেন। তাবারী বলেন, সবগুলো মত শেষ পর্যন্ত একই অর্থে ফেরে। তারপর তিলাওয়াত থেকেই তিনি জানানো অর্থের পক্ষে যুক্তি দেন। কারীরা একমত যে লাতুফসিদুন্না পড়া হয় তা দিয়ে, অর্থাৎ তাদের সরাসরি সম্বোধন করে। তাঁর কথায়, যদি অর্থ হতো তাদের উপর জারি করা ফয়সালা, তবে ইয়া দিয়ে, তাদের কথা তৃতীয় কাউকে বলার ভঙ্গিতে পড়াই বেশি মানাত। কিন্তু কথাটা যেহেতু তাদেরই জানানো আর তাদেরই বলা, তাই সরাসরি সম্বোধনই এখানে খাপ খায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Torah or the Tablet",
          "bn": "তাওরাত, নাকি লাওহে মাহফূয"
        },
        "p": [
          {
            "en": "Which book is meant by fi l-kitab? Here the commentators divide again. The Muyassar names it outright: the Torah that was sent down to them. At-Tabari speaks of what God revealed of His Book to Musa (AS), Ibn Kathir of the Book He revealed to them, and as-Sa'di of their own book. Al-Qurtubi takes the other side: the Book meant is al-lawh al-mahfuz, the Preserved Tablet. Al-Baghawi first explains it as informing them in the books We gave them, then reports from Ibn Abbas and Qatada that the Book is the Preserved Tablet.",
            "bn": "ফিল কিতাব, কোন কিতাবের কথা? এখানেও তাফসীরকারদের পথ আলাদা হয়ে যায়। মুয়াসসার সরাসরি নাম বলে: তাদের উপর নাযিল হওয়া তাওরাত। তাবারী বলেন মূসা (আঃ)-এর উপর নাযিল করা আল্লাহর কিতাবের কথা, ইবন কাসীর বলেন তাদের প্রতি নাযিল করা কিতাবের কথা। সা'দী বলেন তাদের নিজেদের কিতাবের কথা। কুরতুবী নেন অন্য মত: এখানে কিতাব মানে লাওহে মাহফূয, সংরক্ষিত ফলক। বাগাভী প্রথমে ব্যাখ্যা করেন, তাদের দেওয়া কিতাবগুলোতে আমি তাদের জানিয়েছি। তারপর ইবন আব্বাস (রাঃ) ও কাতাদা থেকে আনেন যে কিতাব মানে লাওহে মাহফূয।"
          },
          {
            "en": "The two answers follow the two readings of the verb. Telling points to a scripture they held; decreeing, to where God's decrees are written. Al-Qurtubi also notes that Sa'id ibn Jubayr and Abu l-'Aliya recited fi l-kutub, in the books, and says the singular can carry a plural sense, so the two readings mean one thing. He and al-Baghawi both call the lam of la-tufsidunna the lam of an implied oath: by God, you will surely spread corruption. Torah or Tablet, the article leaves the question open.",
            "bn": "ক্রিয়াটির দুই অর্থ থেকেই এ দুই উত্তর আসে। জানানো হলে তা ঘটেছে তাদের হাতে থাকা কিতাবে। ফয়সালা হলে তা লেখা আছে সেখানে, যেখানে আল্লাহর ফয়সালা লেখা থাকে। কুরতুবী আরও জানান, সাঈদ ইবন জুবাইর ও আবুল 'আলিয়া পড়েছেন ফিল কুতুব, কিতাবগুলোতে, বহুবচনে। তাঁর মতে একবচন শব্দও বহুবচনের অর্থ বহন করতে পারে, তাই দুই কিরাআতের অর্থ একই। লাতুফসিদুন্না-র লাম সম্পর্কে কুরতুবী ও বাগাভী দুজনেই বলেন, এটি উহ্য কসমের লাম: আল্লাহর কসম, তোমরা অবশ্যই বিপর্যয় ঘটাবে। তাওরাত নাকি লাওহে মাহফূয, এ প্রশ্ন এ লেখা খোলাই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Against God, Over People",
          "bn": "আল্লাহর অবাধ্যতা, মানুষের উপর জুলুম"
        },
        "p": [
          {
            "en": "What is the corruption? At-Tabari glosses la-tufsidunna as: you will disobey God, O Children of Israel, and go against His command in His lands, twice. Al-Qurtubi defines the fasad as contravening the rulings of the Torah, and places fi l-ard in the land of Syria and Bayt al-Maqdis and what lies around it. The Muyassar names its content: injustice, killing the prophets, pride, tyranny and aggression. As-Sa'di lists sinful deeds, insolence toward God's blessings, and arrogance in the land.",
            "bn": "বিপর্যয়টা কী? তাবারী লাতুফসিদুন্না-র ব্যাখ্যা দেন এভাবে: হে বানী ইসরাঈল, তোমরা দুবার আল্লাহর নাফরমানি করবে, তাঁর জমিনে তাঁর হুকুমের বিরুদ্ধে চলবে। কুরতুবীর সংজ্ঞায় ফাসাদ মানে তাওরাতের বিধান অমান্য করা। ফিল আরদ, অর্থাৎ পৃথিবীতে, তাঁর মতে শাম অঞ্চল, বাইতুল মাকদিস ও তার আশপাশ। মুয়াসসার তার ভেতরের কথাগুলো গুনে বলে: জুলুম, নবীদের হত্যা, অহংকার, সীমালঙ্ঘন আর আগ্রাসন। সা'দী উল্লেখ করেন গুনাহের কাজ, আল্লাহর নিয়ামত পেয়ে বেপরোয়া হয়ে ওঠা, আর জমিনে দম্ভ।"
          },
          {
            "en": "The second clause, wa-la-ta'lunna 'uluwwan kabira, points two ways. At-Tabari's own gloss is upward: you will be arrogant against God, daring against Him with great arrogance. Mujahid, whom he quotes by two chains, turns it outward: you will rise over people with a great rising. Ibn Kathir joins both strands: they would act as tyrants, overstep all bounds, and behave wickedly toward people. Al-Qurtubi gathers a list: pride, wrongdoing, tyranny, overbearing, domination and aggression. The height is a moral one, and it faces both God and His creatures.",
            "bn": "দ্বিতীয় অংশ, ওয়া লাতা'লুন্না 'উলুওয়ান কাবীরা, দুই দিকে ইঙ্গিত করে। তাবারীর নিজের ব্যাখ্যা উপরের দিকে: তোমরা আল্লাহর বিরুদ্ধে ধৃষ্টতা দেখিয়ে ভীষণ অহংকার করবে। তিনি দুই সনদে মুজাহিদের কথা আনেন, যা দৃষ্টি ঘুরিয়ে দেয় মানুষের দিকে: তোমরা মানুষের উপর অনেক উঁচুতে চড়ে বসবে। ইবন কাসীর দুই দিক এক করেন: তারা স্বেচ্ছাচারী হবে, সীমা ছাড়াবে, মানুষের উপর পাপাচার চালাবে। কুরতুবী একটা পুরো তালিকা দেন: অহংকার, বাড়াবাড়ি, সীমালঙ্ঘন, দাপট, আধিপত্য আর আগ্রাসন। এ উচ্চতা চরিত্রের, আর তার মুখ একই সঙ্গে আল্লাহর দিকে এবং তাঁর সৃষ্টির দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Was Sent: The Reports",
          "bn": "কাদের পাঠানো হয়েছিল: বর্ণনাগুলো"
        },
        "p": [
          {
            "en": "The verse names neither the two corruptions nor those sent against them in 17:5 and 17:7, and the reports that fill the gap disagree. At-Tabari gives as-Suddi's chain back to Ibn Abbas and others: the first corruption was the killing of Zakariyya (AS), and God sent the king of the Nabataeans against them. Ibn Zayd made the two the killings of Zakariyya and of Yahya (AS), with Sabur Dhu l-Aktaf, a king of Persia, sent for the first and Nebuchadnezzar for the second. Ibn Ishaq made the first the killing of the prophet Sha'ya, with Nebuchadnezzar sent after it.",
            "bn": "দুটি বিপর্যয় কী ছিল, আর ১৭:৫ ও ১৭:৭ আয়াতে যাদের তাদের বিরুদ্ধে পাঠানো হয়েছিল তারা কারা, আয়াত কোনোটারই নাম বলে না। যে বর্ণনাগুলো এই ফাঁক ভরেছে, সেগুলো পরস্পর মেলে না। তাবারী সুদ্দীর সনদে ইবন আব্বাস (রাঃ) ও অন্যদের থেকে আনেন: প্রথম বিপর্যয় ছিল যাকারিয়া (আঃ)-কে হত্যা, আর আল্লাহ তাদের বিরুদ্ধে পাঠান নাবাতীদের রাজাকে। ইবন যায়দের মতে দুটি বিপর্যয় হলো যাকারিয়া (আঃ) ও ইয়াহইয়া (আঃ)-কে হত্যা। প্রথমটির জন্য পাঠানো হয় পারস্যের রাজা সাবূর যুল আকতাফকে, দ্বিতীয়টির জন্য বুখতে নসরকে। ইবন ইসহাকের মতে প্রথম বিপর্যয় ছিল নবী শা'ইয়াকে হত্যা, আর তার পরেই পাঠানো হয় বুখতে নসরকে।"
          },
          {
            "en": "On the second, at-Tabari says there is no disagreement among the scholars that it was the killing of Yahya ibn Zakariyya, though they differed over whom God sent to punish them for it. Qatada, as al-Baghawi reports him, said God sent Jalut in the first, the return of strength in 17:6 came in the time of Dawud (AS), and Nebuchadnezzar came in the second. The long narrative he gives, opening with Ibn Ishaq's name, makes the two Nebuchadnezzar and then Khardush, a king of Babylon, and later has Titus son of Vespasian the Roman lay the land waste.",
            "bn": "দ্বিতীয়টির ব্যাপারে তাবারী বলেন, আলেমদের মধ্যে কোনো মতভেদ নেই যে তা ছিল ইয়াহইয়া ইবন যাকারিয়া (আঃ)-কে হত্যা। তবে এর শাস্তি দিতে আল্লাহ কাকে পাঠিয়েছিলেন, তা নিয়ে তাঁরা ভিন্নমত পোষণ করেছেন। বাগাভীর বর্ণনায় কাতাদা বলেন, প্রথমবার আল্লাহ পাঠান জালূতকে। ১৭:৬ আয়াতে শক্তি ফিরে পাওয়ার কথা, তা ঘটে দাউদ (আঃ)-এর যুগে। আর দ্বিতীয়বার আসে বুখতে নসর। বাগাভী যে দীর্ঘ কাহিনি আনেন, যার শুরুতে ইবন ইসহাকের নাম, তাতে দুটি আঘাত হলো বুখতে নসর, তারপর বাবিলের রাজা খারদূশ। পরে ভেসপাসিয়ানের ছেলে রোমান টাইটাস দেশটা উজাড় করে দেয়।"
          },
          {
            "en": "Ma'arif al-Qur'an, citing Bayan al-Qur'an by way of Tafsir Haqqani, counts six such invasions in the history of Bayt al-Maqdis, from an Egyptian raid after Sulayman (AS) to the Roman destruction under Titus forty years after 'Isa (AS) was raised. It calls it difficult to fix precisely which two the Qur'an means, and suggests the fourth, Nebuchadnezzar's return and burning of the city, and the sixth, the Roman destruction, as the likeliest. At-Tabari's Ibn Ishaq narrative also names Sennacherib, whose army God destroyed near the city while Sha'ya still lived.",
            "bn": "মাআরিফুল কুরআন, বায়ানুল কুরআনের সূত্রে এবং তা তাফসীরে হাক্কানী থেকে, বাইতুল মাকদিসের ইতিহাসে এমন ছয়টি আক্রমণ গুনে দেখায়। প্রথমটি সুলাইমান (আঃ)-এর পর মিসরের এক রাজার হামলা, শেষটি ঈসা (আঃ)-কে তুলে নেওয়ার চল্লিশ বছর পর টাইটাসের অধীনে রোমানদের ধ্বংসযজ্ঞ। কুরআন ঠিক কোন দুটির কথা বলছে, তা নিখুঁতভাবে নির্ধারণ করা কঠিন, মাআরিফ নিজেই তা বলে। তবে সম্ভাব্য হিসেবে সে চতুর্থটি, অর্থাৎ বুখতে নসরের ফিরে এসে শহর পুড়িয়ে দেওয়া, আর ষষ্ঠটি, অর্থাৎ রোমানদের আক্রমণকে ধরে। তাবারীর আনা ইবন ইসহাকের কাহিনিতে সানহারীবের নামও আছে। শা'ইয়া তখনো জীবিত, আর সানহারীবের বাহিনীকে আল্লাহ শহরের কাছেই ধ্বংস করে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Reports Can Bear",
          "bn": "বর্ণনাগুলোর ভার কতটুকু"
        },
        "p": [
          {
            "en": "Ibn Kathir, in the abridged English of his commentary on these verses, says the earlier and later commentators differed over who the invaders were, and that many Isra'iliyyat, reports from Jewish sources, were narrated about it. He will not lengthen his book with them: some are fabricated, made up by their heretics, and others may be true, but there is no need of them. What God has told in His Book, he says, is sufficient. He keeps only Sa'id ibn al-Musayyib's report that Nebuchadnezzar conquered Syria and destroyed Jerusalem, which he calls sound from Sa'id.",
            "bn": "ইবন কাসীরের তাফসীরের সংক্ষিপ্ত ইংরেজি রূপে এই আয়াতগুলোর আলোচনায় তিনি বলেন, আগের ও পরের তাফসীরকারেরা আক্রমণকারীদের পরিচয় নিয়ে মতভেদ করেছেন, আর এ বিষয়ে প্রচুর ইসরাঈলী বর্ণনা চলে এসেছে। সেগুলো দিয়ে তিনি কিতাব লম্বা করবেন না। কারণ তার কিছু বানোয়াট, তাদের ধর্মদ্রোহীদের গড়া। আর কিছু হয়তো সত্য, কিন্তু সেগুলোর কোনো প্রয়োজন আমাদের নেই। তাঁর কথায়, আল্লাহ নিজের কিতাবে যা জানিয়েছেন, তা-ই যথেষ্ট। তিনি শুধু সাঈদ ইবনুল মুসাইয়্যিবের একটি বর্ণনা রাখেন: বুখতে নসর শাম জয় করে বাইতুল মাকদিস ধ্বংস করেছিল। ইবন কাসীর বলেন, সাঈদ পর্যন্ত এ বর্ণনা সহীহ।"
          },
          {
            "en": "The commentators who do relay the stories flag their own doubts. Al-Baghawi, after his long narrative, says that the report placing Nebuchadnezzar's invasion at the killing of Yahya (AS) is an error according to the historians, who agree that he came after the killing of Sha'ya in the time of Armiya, and he counts 461 years from that ruin to Yahya's birth. Wahb, asked whether Nebuchadnezzar had become a believer, answers in al-Baghawi that he found the People of the Book divided over him. Such are the sources of the names.",
            "bn": "যাঁরা কাহিনিগুলো বর্ণনা করেন, তাঁরা নিজেরাই নিজেদের সংশয়ের কথা জানিয়ে দেন। বাগাভী তাঁর দীর্ঘ কাহিনির পর বলেন, ইয়াহইয়া (আঃ)-এর হত্যার সময় বুখতে নসর আক্রমণ করেছিল, এই বর্ণনা ইতিহাসবিদদের মতে ভুল। তাঁরা একমত যে সে এসেছিল শা'ইয়াকে হত্যার পর, আরমিয়ার যুগে। সেই ধ্বংস থেকে ইয়াহইয়া (আঃ)-এর জন্ম পর্যন্ত তিনি হিসাব করেন ৪৬১ বছর। বাগাভীর বর্ণনায় ওয়াহবকে জিজ্ঞেস করা হয়, বুখতে নসর কি ঈমান এনেছিল? তিনি বলেন, আহলে কিতাবদের এ নিয়ে দুই রকম কথা বলতে দেখেছি। নামগুলো এসেছে এমন সূত্র থেকেই।"
          },
          {
            "en": "No fetched commentary attaches a sound hadith to this verse. At-Tabari and al-Baghawi both carry a long narration traced through Hudhayfah to the Prophet ﷺ, naming Nebuchadnezzar and later invaders; neither gives it a grading, and Ibn Kathir's abridged text, which sets the whole literature aside, does not use it. This article builds nothing on it. What the verse itself makes certain is smaller and firmer: two corruptions, told in advance, and two punishments that came.",
            "bn": "এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেছে, এমন কিছু সংগৃহীত তাফসীরগুলোতে নেই। তাবারী ও বাগাভী দুজনেই হুযাইফা (রাঃ)-এর মাধ্যমে নবী ﷺ পর্যন্ত পৌঁছানো একটি দীর্ঘ বর্ণনা আনেন। তাতে বুখতে নসর ও পরের আক্রমণকারীদের নাম আছে। দুজনের কেউই এর কোনো মান নির্ধারণ করেননি। আর ইবন কাসীরের সংক্ষিপ্ত তাফসীর, যা পুরো বর্ণনা-ভান্ডারকেই পাশে সরিয়ে রাখে, এটি ব্যবহার করে না। এ লেখাও এর উপর কিছু দাঁড় করাচ্ছে না। আয়াত নিজে যা নিশ্চিত করে, তা ছোট কিন্তু মজবুত: দুটি বিপর্যয়, যার খবর আগেই দেওয়া হয়েছিল, আর দুটি শাস্তি, যা এসেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Past Told, Not a Licence",
          "bn": "অতীতের খবর, আজকের ছাড়পত্র নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse tells of events in the past of the Children of Israel, made known to them in the Book they were given, and 17:5 says of the first punishment that it was a promise fulfilled, wa-kana wa'dan maf'ula. The verse describes what it describes. It licenses nothing against any living person or community, Jews today included, and it is no key for reading the politics or the conflicts of the present. Whoever pins its words on people now alive has added to the Qur'an something it never said.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বানী ইসরাঈলের অতীতের কিছু ঘটনার কথা বলে, যা তাদের দেওয়া কিতাবেই তাদের জানিয়ে দেওয়া হয়েছিল। আর প্রথম শাস্তি সম্পর্কে ১৭:৫ আয়াত বলে, ওয়া কানা ওয়া'দান মাফ'ূলা, এ ছিল পূর্ণ হওয়া এক প্রতিশ্রুতি। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। আজ জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে, আজকের ইহুদিদের বিরুদ্ধেও, এ আয়াত কোনো কিছুর অনুমতি দেয় না। বর্তমানের রাজনীতি বা সংঘাত বোঝার চাবিও এটি নয়। কেউ যদি এর কথাগুলো আজকের জীবিত মানুষের গায়ে সেঁটে দেয়, তবে সে কুরআনের সঙ্গে এমন কথা জুড়ে দিল, যা কুরআন কখনো বলেনি।"
          },
          {
            "en": "The commentators read the verse as a warning to those it first addressed, not a verdict on a people for all time. As-Sa'di says that whenever one of the two corruptions occurred God set enemies over them and took recompense, and that this was a warning and an admonition, la'allahum yarji'un, so that they might return and take heed. The passage keeps that door open: 17:8 begins 'asa rabbukum an yarhamakum, perhaps your Lord will have mercy on you. A warning that leaves room for return is itself a form of mercy.",
            "bn": "তাফসীরকারেরা আয়াতটিকে পড়েছেন তার প্রথম শ্রোতাদের প্রতি সাবধানবাণী হিসেবে, কোনো জাতির উপর চিরকালের রায় হিসেবে নয়। সা'দী বলেন, দুই বিপর্যয়ের কোনো একটি ঘটলেই আল্লাহ তাদের উপর শত্রুদের চাপিয়ে দিয়েছেন, তাদের থেকে প্রতিশোধ নিয়েছেন। আর তাঁর কথায় এ ছিল সতর্ক করা ও ভয় দেখানো, লা'আল্লাহুম ইয়ারজি'ঊন, যাতে তারা ফিরে আসে, উপদেশ নেয়। আয়াতগুলো সে দরজা খোলা রাখে। ১৭:৮ শুরু হয় 'আসা রাব্বুকুম আঁই ইয়ারহামাকুম দিয়ে: হয়তো তোমাদের রব তোমাদের উপর রহম করবেন। যে সাবধানবাণী ফেরার পথ খোলা রাখে, সেটাই এক ধরনের রহমত।"
          }
        ]
      },
      {
        "h": {
          "en": "The Pattern Turned Inward",
          "bn": "ধারাটা নিজের দিকে ফেরানো"
        },
        "p": [
          {
            "en": "Between the two punishments stands the sentence that turns the story toward every reader, in 17:7: in ahsantum ahsantum li-anfusikum wa-in asa'tum fa-laha, if you do good, you do good for yourselves, and if you do evil, it is against yourselves. Ibn Kathir sets beside it 45:15: whoever does a righteous deed, it is for himself, and whoever does evil, it is against himself. The rule is not tied to a single people. The Book given as guidance in 17:2 made those who held it answerable, and so does the Qur'an of 17:9.",
            "bn": "দুই শাস্তির মাঝখানে ১৭:৭ আয়াতে আছে সেই বাক্য, যা কাহিনিটাকে প্রত্যেক পাঠকের দিকে ঘুরিয়ে দেয়: ইন আহসানতুম আহসানতুম লি-আনফুসিকুম, ওয়া ইন আসা'তুম ফালাহা। তোমরা ভালো করলে নিজেদের জন্যই ভালো করবে, আর মন্দ করলে তাও নিজেদেরই বিরুদ্ধে। ইবন কাসীর এর পাশে রাখেন ৪৫:১৫ আয়াত: যে নেক আমল করে, নিজের জন্যই করে, আর যে মন্দ করে, তা তার নিজেরই বিরুদ্ধে যায়। নিয়মটা কোনো একটি জাতির সঙ্গে বাঁধা নয়। ১৭:২ আয়াতে হিদায়াত হিসেবে দেওয়া কিতাব তার ধারকদের জবাবদিহির আওতায় এনেছিল। ১৭:৯ আয়াতের কুরআনও তা-ই করে।"
          },
          {
            "en": "The pattern the commentators trace can recur in any community, the reader's own included. As-Sa'di names insolence toward blessings and arrogance in the land; Ma'arif describes peace and prosperity returning and the past being the first thing forgotten. The Prophet ﷺ warned his own community of the same road. The narration below is general and is not attached to this verse; it is quoted whole, in the collector's wording.",
            "bn": "তাফসীরকারেরা যে ধারা দেখান, তা যেকোনো সমাজে ফিরে আসতে পারে, পাঠকের নিজের সমাজেও। সা'দী বলেন নিয়ামত পেয়ে বেপরোয়া হওয়া আর জমিনে দম্ভের কথা। মাআরিফুল কুরআন দেখায়, শান্তি আর সচ্ছলতা ফিরে এলে সবার আগে ভুলে যাওয়া হয় অতীতটাই। নবী ﷺ তাঁর নিজের উম্মাহকেও এই পথ সম্পর্কে সাবধান করেছেন। নিচের বর্ণনাটি সাধারণ, এ আয়াতের সঙ্গে যুক্ত নয়। সংকলকের ভাষ্যে তা পুরোটাই তুলে দেওয়া হলো।"
          },
          {
            "en": "Al-Bukhari (7320) relates from Abu Sa'id al-Khudri (RA) that the Prophet ﷺ said, 'You will follow the ways of those nations who were before you, span by span and cubit by cubit (i.e., inch by inch) so much so that even if they entered a hole of a mastigure, you would follow them.' We said, 'O Allah's Messenger (ﷺ)! (Do you mean) the Jews and the Christians?' He said, 'Whom else?' It stands in his Sahih, and it places the reader inside the warning rather than above it.",
            "bn": "বুখারী (৭৩২০) আবূ সাঈদ খুদরী (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: 'তোমরা অবশ্যই তোমাদের পূর্ববর্তী জাতিগুলোর পথ অনুসরণ করবে, বিঘতে বিঘতে, হাতে হাতে। এমনকি তারা যদি গুইসাপের গর্তে ঢোকে, তোমরাও তাদের পেছনে ঢুকবে।' আমরা বললাম, 'হে আল্লাহর রাসূল, আপনি কি ইহুদি ও খ্রিস্টানদের কথা বলছেন?' তিনি বললেন, 'তবে আর কারা?' হাদীসটি বুখারীর সহীহ গ্রন্থে আছে। এটি পাঠককে সাবধানবাণীর উপরে দাঁড় করায় না, ভেতরে দাঁড় করায়।"
          },
          {
            "en": "So the question this verse leaves is personal. Where has blessing made me careless, and where has a little standing made me look down on others? Where have I read a warning about someone else and failed to hear it about myself? The way back that 17:8 names, perhaps your Lord will have mercy on you, stays open to whoever turns, and the good done on that way, 17:7 promises, comes home to whoever does it.",
            "bn": "তাই এ আয়াত যে প্রশ্ন রেখে যায়, তা একান্ত নিজের। নিয়ামত কোথায় আমাকে গাফেল করে দিয়েছে? সামান্য মর্যাদা পেয়ে কোথায় আমি অন্যদের ছোট চোখে দেখতে শুরু করেছি? কোথায় অন্যের ব্যাপারে সাবধানবাণী পড়েছি, অথচ নিজের বেলায় তা কানে তুলিনি? ১৭:৮ আয়াত ফেরার যে পথের কথা বলে, হয়তো তোমাদের রব তোমাদের উপর রহম করবেন, সে পথ খোলা আছে যে-ই ফেরে তার জন্য। আর ১৭:৭ আয়াতের কথা অনুযায়ী, সে পথে করা ভালো কাজ ফিরে আসে যে করে তারই কাছে।"
          }
        ]
      }
    ]
  },
  "17:6": {
    "sections": [
      {
        "h": {
          "en": "Then, After the Searched Homes",
          "bn": "তল্লাশির পরে, তারপর"
        },
        "p": [
          {
            "en": "Thumma radadna lakumu l-karrata 'alayhim: then We gave back to you the turn against them. In Arabic the whole verse is eleven words, and it comes straight after 17:5, where servants of Allah of terrible might were sent against the Children of Israel and went searching through their homes. Before that, 17:4 had told them in their Book that they would cause corruption on the earth twice. This verse tells what followed the first punishment. It is not a second disaster but a reversal, and it comes in three parts.",
            "bn": "ছুম্মা রাদাদনা লাকুমুল কাররাতা আলাইহিম: তারপর আমি তাদের বিরুদ্ধে পাল্টা জয় তোমাদের ফিরিয়ে দিলাম। আরবিতে পুরো আয়াতটি ১১টি শব্দের। এর ঠিক আগে ১৭:৫, যেখানে প্রবল যুদ্ধশক্তির অধিকারী আল্লাহর কিছু বান্দাকে বনী ইসরাঈলের বিরুদ্ধে পাঠানো হয়, আর তারা ঘরে ঘরে ঢুকে তল্লাশি চালায়। তারও আগে ১৭:৪ তাদের কিতাবেই জানিয়ে রেখেছিল যে তারা পৃথিবীতে দুবার বিপর্যয় ঘটাবে। প্রথম শাস্তির পর কী ঘটল, এ আয়াত সেটাই বলে। নতুন কোনো বিপদ নয়, বরং পাশা উল্টে যাওয়া। আর সেই পরিবর্তন আসে তিনটি ধাপে।"
          },
          {
            "en": "The three parts are the turn itself, a reinforcement with wealth and sons, and a greater number of those who rally to them. The opening word, thumma, then, sets the reversal after the defeat; the verse does not say how long after. Who the invaders of 17:5 were belongs to that verse: Ibn Kathir records Sennacherib, king of Mosul, from Sa'id ibn Jubayr, and Nebuchadnezzar of Babylon from him and from others. This article leaves that question where it stands and stays with what came back.",
            "bn": "তিনটি ধাপ হলো: পাল্টা জয়, ধন-সম্পদ আর সন্তান দিয়ে মদদ, আর ডাকে সাড়া দেওয়া লোকের সংখ্যা বাড়িয়ে দেওয়া। শুরুর শব্দ ছুম্মা, মানে তারপর। পরাজয়ের পরে এই পালাবদল, তবে কতদিন পরে তা আয়াত বলে না। ১৭:৫-এর আক্রমণকারী কারা ছিল, সে প্রশ্ন ওই আয়াতের। ইবন কাসীর সাঈদ ইবন জুবাইর থেকে মসুলের রাজা সানহারীবের নাম আনেন, আর তাঁর ও অন্যদের থেকে বাবিলের বুখতনাসরের নাম। এ প্রবন্ধ সে প্রশ্ন সেখানেই রেখে দিয়ে থাকবে যা ফিরে এল তার সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Karra, the Turn Returned",
          "bn": "কাররা: ফিরে আসা পালা"
        },
        "p": [
          {
            "en": "Al-karra is a turning back, a charge renewed after retreat. Al-Qurtubi glosses it as ad-dawla wa-r-raj'a, the turn of fortune and the return, and al-Baghawi gives the same two words in the other order. At-Tabari paraphrases the clause with another verb: adalnakum, We gave you the turn, O Children of Israel, over the people Allah had described as sent against you. The Muyassar puts it plainly: We gave back to you the upper hand and the dominance over your enemies who had been set over you.",
            "bn": "কাররা মানে ফিরে আসা, পিছু হটার পর আবার আক্রমণ। কুরতুবী এর অর্থ করেন আদ-দাওলা ওয়ার-রাজআ, অর্থাৎ পালাবদল আর ফিরে আসা। বাগাভীও একই দুটি শব্দ আনেন, শুধু উল্টো ক্রমে। তাবারী পুরো বাক্যটা অন্য ক্রিয়া দিয়ে বোঝান: আদালনাকুম। হে বনী ইসরাঈল, যে জাতিকে তোমাদের বিরুদ্ধে পাঠানোর কথা আল্লাহ বলেছেন, তাদের উপর পালা আমি তোমাদের হাতে দিলাম। মুয়াসসার সোজা ভাষায় বলে: যে শত্রুদের তোমাদের উপর চাপিয়ে দেওয়া হয়েছিল, তাদের উপর বিজয় আর প্রাধান্য আমি তোমাদের ফিরিয়ে দিলাম।"
          },
          {
            "en": "As-Sa'di says what the turn meant on the ground: over those who had been set upon you, so that you drove them out of your homes. At-Tabari also records two of the early commentators on the phrase. Ibn Zayd said it was for the Children of Israel, after the defeat had happened and the others had withdrawn from them. Qatadah, by Ma'mar's chain, restates it: then the turn was given back to the Children of Israel. Al-Qurtubi's word raj'a, return, sits well with the verb radadna: what comes back is something once held and lost.",
            "bn": "মাঠের বাস্তবতায় এ পালাবদলের মানে কী, সা'দী তা বলে দেন: যাদের তোমাদের উপর চাপিয়ে দেওয়া হয়েছিল, তাদের উপর জয়, ফলে তোমরা তাদের নিজেদের ঘরবাড়ি থেকে তাড়িয়ে দিলে। তাবারী এ বাক্যের উপর দুজন প্রাচীন মুফাসসিরের কথাও আনেন। ইবন যায়দ বলেছেন, এটা বনী ইসরাঈলের জন্য, পরাজয় ঘটে যাওয়ার পর, যখন অন্যরা তাদের ছেড়ে চলে গিয়েছিল। মা'মারের সূত্রে কাতাদাহ কথাটা আবার বলেন: তারপর পালা ফিরিয়ে দেওয়া হলো বনী ইসরাঈলকে। কুরতুবীর শব্দ রাজআ, ফিরে আসা, রাদাদনা ক্রিয়ার সঙ্গে মিলে যায়। যা ফিরে আসে, তা একসময় হাতে ছিল, তারপর হারিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Accounts of the Reversal",
          "bn": "পালাবদলের তিন বিবরণ"
        },
        "p": [
          {
            "en": "How did the turn come? The verse does not say, and at-Tabari lists the accounts he says he gave earlier in his commentary with their chains. In as-Suddi's account, the Children of Israel raided the invaders, took from them, and rescued what was in their hands. In the account of others, the king who had raided them released the captives he held and gave back the wealth he had taken from them, with no fighting at all. These are two different pictures: one a victory won in battle, the other a release granted without one.",
            "bn": "পালা ঘুরল কীভাবে? আয়াত তা বলে না। তাবারী এখানে সেই বিবরণগুলোর তালিকা দেন, যেগুলো তাঁর কথায় তিনি তাফসীরের আগের অংশে সনদসহ এনেছেন। সুদ্দীর বিবরণে বনী ইসরাঈল নিজেরাই আক্রমণকারীদের উপর হামলা চালায়, তাদের কাছ থেকে মাল নেয়, আর তাদের হাতে যা ছিল তা উদ্ধার করে। অন্য একদল বলেন, যে রাজা তাদের উপর হামলা করেছিল, সে নিজেই বন্দীদের ছেড়ে দেয় আর লুট করা সম্পদ ফিরিয়ে দেয়, কোনো লড়াই ছাড়াই। দুটি ছবি একেবারে আলাদা। একটিতে যুদ্ধে জেতা বিজয়, অন্যটিতে যুদ্ধ ছাড়াই পাওয়া মুক্তি।"
          },
          {
            "en": "At-Tabari lists a third view, from Ibn Abbas by a chain through 'Atiyya, that ties the turn to the fall of Jalut; it is mentioned here as a report he records, and nothing below rests on it. Qatadah, on the verse's last clause, places the growth in numbers in the time of Dawud (AS). Al-Qurtubi gives the options in one line: it is said that this came about by Dawud's killing of Jalut, or by the killing of another, according to the disagreement over who killed them.",
            "bn": "তাবারী তৃতীয় একটি মতও তালিকায় রাখেন। আতিয়্যার সূত্রে ইবন আব্বাস (রাঃ) থেকে বর্ণিত এ মত পালাবদলকে জালূতের পতনের সঙ্গে যুক্ত করে। এখানে শুধু এটুকু উল্লেখ করা হলো যে তাবারী এ বর্ণনা এনেছেন, এর উপর আর কিছু দাঁড় করানো হবে না। আয়াতের শেষ অংশের ব্যাখ্যায় কাতাদাহ সংখ্যা বাড়ার ঘটনাকে দাঊদ (আঃ)-এর যুগে রাখেন। কুরতুবী সম্ভাবনাগুলো এক লাইনে বলেন: বলা হয়েছে, এটা ঘটেছিল দাঊদের হাতে জালূত নিহত হওয়ার মাধ্যমে, কিংবা অন্য কারও হাতে নিহত হওয়ার মাধ্যমে। কে তাদের হত্যা করেছিল, সে বিষয়ে মতভেদ রয়েছে।"
          },
          {
            "en": "The commentators do not settle it, and neither does this article. A raid, a release, or a later victory in Dawud's time: each fits the words, and each leaves the same thing in view. The verse gives three verbs, and Allah is the speaker in all of them: radadna, We gave back; amdadnakum, We reinforced you; ja'alnakum, We made you. Whatever the human means were, the grammar keeps the giver at the centre of the restoration.",
            "bn": "মুফাসসিররা বিষয়টার মীমাংসা করেননি, এ প্রবন্ধও করবে না। হামলা, মুক্তি, কিংবা পরে দাঊদ (আঃ)-এর যুগের বিজয়, প্রতিটিই আয়াতের শব্দে খাপ খায়। আর প্রতিটিতেই একই জিনিস চোখের সামনে থাকে। আয়াতে তিনটি ক্রিয়া, আর তিনটিতেই বক্তা আল্লাহ: রাদাদনা, আমি ফিরিয়ে দিলাম; আমদাদনাকুম, আমি তোমাদের মদদ দিলাম; জাআলনাকুম, আমি তোমাদের বানালাম। মানুষের উপায় যা-ই হোক, বাক্যের গঠন দাতাকেই ফিরিয়ে দেওয়ার কেন্দ্রে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Turn Came",
          "bn": "পালা ঘুরল কেন"
        },
        "p": [
          {
            "en": "The verse names the gift and not its cause, but the commentators name the cause. Al-Qurtubi writes, right after his gloss of al-karra: that was when you repented and obeyed. He comes back to it at the end of his comment: after this first event they became more closely drawn together and better in their condition, as a recompense from Allah for their return to obedience. The Muyassar and as-Sa'di close with the same words: and that was because of your doing good and your humbling yourselves before Allah.",
            "bn": "আয়াত দানের কথা বলে, কারণের কথা বলে না। কারণটা বলেন মুফাসসিররা। কাররার অর্থ বলার ঠিক পরেই কুরতুবী লেখেন: এটা হয়েছিল যখন তোমরা তওবা করেছিলে আর আনুগত্য করেছিলে। ব্যাখ্যার শেষে তিনি আবার সে কথায় ফেরেন। প্রথম এ ঘটনার পর তারা আরও ঐক্যবদ্ধ হয়, অবস্থাও ভালো হয়। এটা ছিল আনুগত্যে ফিরে আসার জন্য আল্লাহর পক্ষ থেকে প্রতিদান। মুয়াসসার আর সা'দী দুজনেই একই কথায় শেষ করেন: আর এটা হয়েছিল তোমাদের সৎকর্ম আর আল্লাহর সামনে তোমাদের বিনয়ের কারণে।"
          },
          {
            "en": "Ma'arif al-Qur'an, commenting on 17:4 to 17:7 together, frames it as a rule set for them: they would prosper in both worlds as long as they obeyed Allah, and whenever they turned from the faith they would be humbled at the hands of enemies. It adds that on both occasions, when they repented and resolved not to go near their misdeeds again, Allah restored their country, their wealth and their children. So the hinge of 17:6 is a return. They came back to obedience, and the turn came back to them.",
            "bn": "মাআরিফুল কুরআন ১৭:৪ থেকে ১৭:৭ পর্যন্ত একসঙ্গে আলোচনা করে বিষয়টাকে তাদের জন্য বেঁধে দেওয়া এক নিয়ম হিসেবে দেখায়। যতদিন তারা আল্লাহর আনুগত্য করবে, দুনিয়া ও আখিরাত দুটোতেই সফল হবে। আর যখনই দ্বীন থেকে সরে যাবে, শত্রুর হাতে লাঞ্ছিত হবে। মাআরিফ আরও বলে, দুবারই যখন তারা তওবা করেছে আর ওই সব গুনাহর কাছে না যাওয়ার সংকল্প করেছে, আল্লাহ তাদের দেশ, সম্পদ আর সন্তান ফিরিয়ে দিয়েছেন। তাই ১৭:৬-এর কবজা হলো ফিরে আসা। তারা আনুগত্যে ফিরেছিল, পালাও তাদের দিকে ফিরে এসেছিল।"
          },
          {
            "en": "The next verse makes the link plain for every reader. 17:7 opens: if you do good, you do good for yourselves, and if you do evil, it is against yourselves. Read in order, the three verses run from punishment to restoration to a principle about the self. That principle is spoken to the people who have just been restored, not to the invaders. The enemy fades from view, and what remains in front of the restored people is their own conduct.",
            "bn": "পরের আয়াত এ সংযোগ সব পাঠকের সামনে খুলে দেয়। ১৭:৭ শুরু হয় এভাবে: তোমরা ভালো করলে নিজেদের জন্যই ভালো করবে, আর মন্দ করলে তা নিজেদেরই বিরুদ্ধে। পরপর পড়লে তিনটি আয়াতের ধারা দাঁড়ায় শাস্তি, তারপর ফিরিয়ে দেওয়া, তারপর নিজের সম্পর্কে এক মূলনীতি। মূলনীতিটা বলা হচ্ছে সদ্য ফিরে পাওয়া লোকদের, আক্রমণকারীদের নয়। শত্রু তখন চোখের আড়ালে চলে যায়। যারা সব ফিরে পেল, তাদের সামনে থাকে শুধু নিজেদের আমল।"
          }
        ]
      },
      {
        "h": {
          "en": "Reinforced With Wealth and Sons",
          "bn": "সম্পদ আর সন্তানে মদদ"
        },
        "p": [
          {
            "en": "Wa-amdadnakum bi-amwalin wa-banin: and We reinforced you with wealth and sons. At-Tabari glosses it: We increased what We had given you of wealth and sons. As-Sa'di reads it as: We increased your provision, made you many, and made you strong against them. The Muyassar pairs more provision with more children and adds that Allah strengthened them. Al-Qurtubi gives the result: until your affairs returned to what they had been. Al-Baghawi goes a step further: the land came back better than it was before.",
            "bn": "ওয়া আমদাদনাকুম বিআমওয়ালিন ওয়া বানীন: আর আমি তোমাদের মদদ দিলাম সম্পদ আর সন্তান দিয়ে। তাবারীর ব্যাখ্যা: সম্পদ আর সন্তানের যা তোমাদের দিয়েছিলাম, তাতে আরও বাড়িয়ে দিলাম। সা'দী পড়েন এভাবে: তোমাদের রিজিক বাড়িয়ে দিলাম, সংখ্যায় অনেক করলাম, আর তাদের বিরুদ্ধে শক্তিশালী করলাম। মুয়াসসার রিজিক বাড়ার সঙ্গে সন্তান বাড়ার কথা জোড়ে, তারপর বলে আল্লাহ তাদের শক্তি দিলেন। কুরতুবী ফলটা বলে দেন: শেষে তোমাদের অবস্থা আগের মতো হয়ে গেল। বাগাভী আরও এক ধাপ এগোন: দেশ আগের চেয়েও ভালো অবস্থায় ফিরে এল।"
          },
          {
            "en": "The same verb and the same pair appear again in the Qur'an, in Nuh's (AS) call to his people at 71:10 to 71:12: ask forgiveness of your Lord, for He is ever forgiving; He will send rain upon you in abundance and yumdidkum, reinforce you, with wealth and sons, and give you gardens and rivers. There the gift is promised on istighfar. Here al-Qurtubi reads it as the recompense for a return to obedience. Setting the two side by side is our own reading; none of the fetched commentaries on 17:6 draws the link.",
            "bn": "একই ক্রিয়া আর একই জোড়া কুরআনে আরেক জায়গায়ও আছে, নূহ (আঃ)-এর দাওয়াতে, ৭১:১০ থেকে ৭১:১২ আয়াতে। তিনি কওমকে বলেছিলেন, তোমাদের রবের কাছে ইস্তিগফার করো, তিনি বড়ই ক্ষমাশীল। তিনি তোমাদের উপর প্রচুর বৃষ্টি পাঠাবেন, ইউমদিদকুম, সম্পদ আর সন্তান দিয়ে তোমাদের মদদ দেবেন, বাগান আর নদী দেবেন। সেখানে এ দানের ওয়াদা ইস্তিগফারের সঙ্গে বাঁধা। এখানে কুরতুবী একে দেখেন আনুগত্যে ফেরার প্রতিদান হিসেবে। দুটি আয়াত পাশাপাশি রাখা আমাদের নিজস্ব পাঠ। ১৭:৬-এর উপর যে তাফসীরগুলো আনা হয়েছে, তার কোনোটিই এ সংযোগ টানেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Nafir: Those Who Answer the Call",
          "bn": "নাফীর: ডাকে যারা বেরিয়ে আসে"
        },
        "p": [
          {
            "en": "Wa-ja'alnakum akthara nafira: and We made you greater in nafir. At-Tabari explains it as: We made you greater in the number of those who go out than they were, and he says the people of interpretation read it the same way. He gives their words by chain. Qatadah said: in number, and that was in the time of Dawud. As-Suddi said: in number. Ibn Zayd said: We made you, after this, greater in number. Al-Baghawi agrees: in number, meaning those who go out with them.",
            "bn": "ওয়া জাআলনাকুম আকছারা নাফীরা: আর আমি তোমাদের নাফীরে বেশি করে দিলাম। তাবারীর ব্যাখ্যা: যারা বেরিয়ে পড়ে, তাদের সংখ্যায় আমি তোমাদের ওদের চেয়ে বেশি করে দিলাম। তিনি বলেন, ব্যাখ্যাকারেরা এভাবেই বুঝেছেন, আর সনদসহ তাঁদের কথা আনেন। কাতাদাহ বলেছেন: সংখ্যায়, আর সেটা দাঊদ (আঃ)-এর যুগে। সুদ্দী বলেছেন: সংখ্যায়। ইবন যায়দ বলেছেন: এরপর আমি তোমাদের সংখ্যায় বেশি করে দিলাম। বাগাভীও একমত: সংখ্যায়, অর্থাৎ যারা তাদের সঙ্গে বেরিয়ে আসে।"
          },
          {
            "en": "Al-Qurtubi adds the grammar. Nafir, he says, is from the men of a man's clan who go out with him, and it is another form of the participle for a man who goes out, as Arabic has two forms for the able. Or it may be a plural of nafar, a band of men, built like the plurals for dogs, goats and slaves. He cites a line of verse praising Qahtan and Himyar as a people great in nafir. His own gloss of the clause is: greater in number and in men than your enemy.",
            "bn": "কুরতুবী এর ব্যাকরণ জুড়ে দেন। তাঁর মতে নাফীর হলো কারও গোত্রের সেই লোকেরা, যারা তার সঙ্গে বেরিয়ে আসে। শব্দটা 'যে বেরিয়ে পড়ে' অর্থের কর্তৃবাচক বিশেষ্যের আরেক রূপ, যেমন 'সক্ষম' বোঝাতে আরবিতে দুটি রূপ আছে। আবার এটা নাফার শব্দের বহুবচনও হতে পারে, যার অর্থ একদল লোক। কুকুর, ছাগল আর গোলামের বহুবচন যে ছাঁচে গড়া, এটাও সেই ছাঁচে। তিনি কাহতান আর হিময়ারের প্রশংসায় এক কবিতার পঙক্তি আনেন, যেখানে তাদের নাফীরে বড় এক জাতি বলা হয়েছে। বাক্যটির নিজের ব্যাখ্যায় তিনি বলেন: শত্রুর চেয়ে সংখ্যায় আর পুরুষে বেশি।"
          },
          {
            "en": "Then al-Qurtubi gives the sense of the whole: after this first event they became akthar indimaman, more closely joined together, and better in their condition. The word he chooses is about cohesion, not only headcount. Nafir counts the people who come out when called. A community can be large and still not answer; what the verse describes is a people whose men would come.",
            "bn": "তারপর কুরতুবী পুরো আয়াতের মর্ম বলেন: প্রথম এ ঘটনার পর তারা হয়ে উঠল আকছারা ইনদিমামান, অর্থাৎ আরও বেশি একজোট, আর অবস্থায়ও আগের চেয়ে ভালো। তাঁর বেছে নেওয়া শব্দটা শুধু মাথা গোনার কথা নয়, একতার কথা। নাফীর গোনে তাদের, যারা ডাক পেলে বেরিয়ে আসে। কোনো জনগোষ্ঠী সংখ্যায় বড় হয়েও ডাকে সাড়া না দিতে পারে। আয়াত যাদের কথা বলছে, তাদের লোকেরা ডাকলে আসত।"
          }
        ]
      },
      {
        "h": {
          "en": "Restraint With the Old Stories",
          "bn": "পুরনো কাহিনিতে সংযম"
        },
        "p": [
          {
            "en": "Ibn Kathir, writing on these verses, says that many reports from the Israelite tradition were narrated about the invaders and what followed. Some of them, he says, were fabricated by heretics among them, and others may be true, but we have no need of them, praise be to Allah: what Allah has told us in His Book is enough, and neither Allah nor His Messenger ﷺ made us need them. He adds that had he found anything sound, or close to it, it would have been permissible to write it down and relate it. This article follows his restraint.",
            "bn": "ইবন কাসীর এ আয়াতগুলোর আলোচনায় বলেন, আক্রমণকারী আর পরের ঘটনা নিয়ে ইসরাঈলী ধারার বহু বর্ণনা চলে এসেছে। তাঁর ভাষায়, এর কিছু তাদেরই কিছু ধর্মদ্রোহীর বানানো, আর কিছু হয়তো সত্যও হতে পারে। কিন্তু আলহামদুলিল্লাহ, এগুলোর কোনো প্রয়োজন আমাদের নেই। আল্লাহ তাঁর কিতাবে যা জানিয়েছেন, তা-ই যথেষ্ট। আল্লাহ বা তাঁর রাসূল ﷺ কেউই আমাদের এগুলোর মুখাপেক্ষী করেননি। তিনি আরও বলেন, সহীহ বা তার কাছাকাছি কিছু পাওয়া গেলে তা লেখা ও বর্ণনা করা জায়েজ হতো। এ প্রবন্ধ তাঁর এই সংযমই অনুসরণ করে।"
          },
          {
            "en": "No commentary fetched for 17:6 attaches a sound hadith to this verse or gives an occasion of revelation for it. The details of the reversal, whether a raid, a release or a victory in Dawud's (AS) time, come from the early commentators as at-Tabari lists them, and they disagree. Where the sources stop, the verse itself is enough: a people humbled, a people who turned back, and a turn given back to them by Allah.",
            "bn": "১৭:৬-এর জন্য আনা কোনো তাফসীর এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি, শানে নুযূলও উল্লেখ করেনি। পালাবদলের খুঁটিনাটি, হামলা হোক, মুক্তি হোক বা দাঊদ (আঃ)-এর যুগের বিজয়, সবই এসেছে প্রাচীন মুফাসসিরদের কাছ থেকে, তাবারী যেভাবে তালিকা দিয়েছেন সেভাবে, আর তাঁরা একমত নন। সূত্র যেখানে থেমে যায়, সেখানে আয়াতটিই যথেষ্ট। এক জাতি লাঞ্ছিত হলো, তারা ফিরে এল, আর আল্লাহ তাদের পালা তাদের ফিরিয়ে দিলেন।"
          },
          {
            "en": "This needs saying plainly. The verse describes what the text describes: an episode in the history of the Children of Israel, spoken to them as a reminder of how Allah dealt with them. It licenses nothing against any living person or community, and it gives no ground for any claim about a present-day people, state or land. It is not a map of modern politics. What it offers every reader is a pattern: heedlessness, loss, a return to obedience, and a restoration that is itself a test.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত ঠিক ততটুকুই বলে, যতটুকু এর শব্দে আছে: বনী ইসরাঈলের ইতিহাসের একটি অধ্যায়, যা তাদের শোনানো হয়েছে আল্লাহ তাদের সঙ্গে কেমন আচরণ করেছিলেন তা মনে করিয়ে দিতে। আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। বর্তমান কালের কোনো জাতি, রাষ্ট্র বা ভূখণ্ড নিয়ে কোনো দাবিরও ভিত্তি এতে নেই। এটা আধুনিক রাজনীতির মানচিত্র নয়। প্রত্যেক পাঠকের জন্য এতে আছে একটি ধারা: গাফিলতি, ক্ষতি, আনুগত্যে ফেরা, আর এমন এক ফিরিয়ে দেওয়া যা নিজেই একটা পরীক্ষা।"
          }
        ]
      },
      {
        "h": {
          "en": "What Comes Back Is a Trust",
          "bn": "যা ফিরে আসে, তা আমানত"
        },
        "p": [
          {
            "en": "The restoration in this verse is not the end of the passage. 17:7 moves on to the second promise, and 17:8 holds out mercy with a warning: if you return, We return. The verse in between shows what a return to Allah brought this people: not only relief, but reinforcement and numbers. It also shows, by what follows, that what is given back can be lost again. That is why the principle about doing good for oneself stands between the two promises, and not after the danger has passed.",
            "bn": "এ আয়াতে ফিরিয়ে দেওয়াই অনুচ্ছেদের শেষ কথা নয়। ১৭:৭ চলে যায় দ্বিতীয় প্রতিশ্রুতির দিকে, আর ১৭:৮ রহমতের আশা দেয় এক সতর্কবাণীর সঙ্গে: তোমরা ফিরে গেলে আমিও ফিরে আসব। মাঝখানের এ আয়াত দেখায়, আল্লাহর দিকে ফেরা এ জাতির জন্য কী এনেছিল। শুধু স্বস্তি নয়, মদদ আর জনবলও। আবার পরের আয়াতগুলো দেখায়, যা ফিরে পাওয়া যায় তা আবার হারানোও যায়। এজন্যই নিজের জন্য ভালো করার মূলনীতিটা বসেছে দুই প্রতিশ্রুতির মাঝখানে, বিপদ কেটে যাওয়ার পরে নয়।"
          },
          {
            "en": "So the questions turn personal. What has been given back to me after I turned back to Allah: health after illness, means after hardship, a family drawn close again after a quarrel? Did I take it as proof of my own cleverness, or as His radd, His giving back? Al-Qurtubi's word for the result was indimam, being drawn together. Has what I was given drawn me closer to Allah and to the people around me, or has it only made me feel safe enough to forget the road that brought it?",
            "bn": "তাই প্রশ্নগুলো এবার নিজের দিকে ফেরে। আল্লাহর দিকে ফেরার পর আমাকে কী ফিরিয়ে দেওয়া হয়েছে? অসুখের পর সুস্থতা, টানাটানির পর সচ্ছলতা, ঝগড়ার পর আবার কাছাকাছি আসা পরিবার? আমি কি একে নিজের বুদ্ধির প্রমাণ ভেবেছি, নাকি তাঁর রাদ্দ, তাঁর ফিরিয়ে দেওয়া হিসেবে দেখেছি? এর ফলকে কুরতুবী বলেছিলেন ইনদিমাম, একজোট হওয়া। যা পেয়েছি, তা কি আমাকে আল্লাহর আর চারপাশের মানুষের কাছে টেনেছে? নাকি শুধু এতটা নিশ্চিন্ত করেছে যে, যে পথ ধরে এসব এল, সেটাই ভুলে গেছি?"
          }
        ]
      }
    ]
  },
  "17:9": {
    "sections": [
      {
        "h": {
          "en": "This Quran, After That One",
          "bn": "সেই কিতাবের পরে এই কুরআন"
        },
        "p": [
          {
            "en": "Surah al-Isra opens in 17:1 with the night journey, and in 17:2 turns at once to an earlier book: We gave Musa (AS) the Scripture and made it a guidance for the Children of Israel. Verses 17:4 to 17:8 then tell what that community was told in the Scripture, two corruptions on the earth and two reckonings, ending with: if you return, We return. Then comes our verse, and it opens with a pointing word: inna hadha al-Qur'an, indeed this Qur'an.",
            "bn": "সূরা আল-ইসরার শুরু ১৭:১ আয়াতে রাতের সফর দিয়ে। পরের আয়াতেই, ১৭:২-এ, কথা চলে যায় আগের এক কিতাবে: আমি মূসা (আঃ)-কে কিতাব দিয়েছিলাম, আর তাকে বনী ইসরাঈলের জন্য হিদায়াত বানিয়েছিলাম। ১৭:৪ থেকে ১৭:৮ আয়াত জানায়, সেই কিতাবে ওই জাতিকে কী বলে দেওয়া হয়েছিল: পৃথিবীতে দুই দফা বিপর্যয়, আর দুবারই তার পরিণতি। শেষ কথাটি ছিল, তোমরা আবার করলে আমিও আবার করব। এরপরই আমাদের আয়াত, শুরুতেই একটি ইশারার শব্দ: ইন্না হাযাল কুরআন, নিশ্চয়ই এই কুরআন।"
          },
          {
            "en": "Al-Qurtubi traces the thread. Having mentioned the ascension, he says, Allah mentioned what He had decreed for the Children of Israel, and that was itself a proof of the prophethood of Muhammad ﷺ; then He made clear that the Book He sent down to him is a cause of guidance. Ma'arif al-Qur'an reads the sequence the same way: the opening of the surah showed the majesty of his prophethood through the miracle of the Mi'raj, and these verses bring the miracle of the Qur'an as its confirmation.",
            "bn": "এই ধারাটা কুরতুবী খুলে দেখান। তাঁর কথায়, মি'রাজের কথা বলার পর আল্লাহ বনী ইসরাঈলের ব্যাপারে তাঁর ফয়সালার কথা বলেছেন, আর সেটিই ছিল মুহাম্মাদ ﷺ-এর নবুওয়াতের এক প্রমাণ। তারপর জানিয়ে দিয়েছেন, তাঁর উপর নাজিল করা কিতাব হিদায়াতের উপায়। মাআরিফুল কুরআনও ধারাটা একইভাবে পড়ে। সূরার শুরুতে মি'রাজের মু'জিযা দিয়ে রাসূলুল্লাহ ﷺ-এর নবুওয়াতের মহিমা দেখানো হয়েছে। আর এই আয়াতগুলো তার সমর্থনে নিয়ে আসে কুরআনের মু'জিযা।"
          },
          {
            "en": "So the word hadha, this, does work. The reader has just heard how a people who received a scripture fared, and is now turned to the Book in front of him. The root h-d-y appears in both places: as a noun, hudan, for the book of Musa (AS) in 17:2, and here as a present-tense verb, yahdi, it guides. Ibn Kathir opens his comment by saying that Allah here praises His mighty Book. As-Sa'di says the verse tells of the Qur'an's nobility and majesty.",
            "bn": "তাই হাযা, এই, শব্দটি এমনি আসেনি। একটি জাতি কিতাব পেয়ে কী করেছিল, পাঠক এইমাত্র তা শুনলেন। এবার তাঁর চোখ ফেরানো হয় সামনে থাকা কিতাবের দিকে। হ-দ-য় ধাতুটি দুই জায়গাতেই আছে। ১৭:২ আয়াতে মূসা (আঃ)-এর কিতাবের জন্য তা বিশেষ্য, হুদা। আর এখানে তা বর্তমান কালের ক্রিয়া, ইয়াহদী, পথ দেখায়। ইবন কাসীর তাঁর ব্যাখ্যা শুরু করেন এই বলে যে আল্লাহ এখানে নিজের মহান কিতাবের প্রশংসা করছেন। সা'দী বলেন, আয়াতটি কুরআনের মর্যাদা ও মহিমার খবর দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Guides, Then Keeps on Course",
          "bn": "পথ দেখায়, পথে রাখে"
        },
        "p": [
          {
            "en": "Yahdi, it guides. At-Tabari unpacks the verb with two of his own: yurshidu wa yusaddidu, it directs and it keeps on target. And he names whom: man ihtada bihi, whoever takes guidance from it. The Book does the acting, but the guidance lands on those who take it. He repeats the point a few lines later: this Qur'an guides the servants of Allah who seek guidance through it to the straight course of the path. Al-Muyassar keeps the first of his two verbs: it directs people to the best of ways.",
            "bn": "ইয়াহদী, পথ দেখায়। তাবারী ক্রিয়াটি খুলে বলেন নিজের দুটি ক্রিয়া দিয়ে: ইউরশিদু ওয়া ইউসাদ্দিদু, পথ বাতলে দেয় এবং লক্ষ্যে স্থির রাখে। কাকে, তাও বলেন: মান ইহতাদা বিহী, যে এর কাছ থেকে হিদায়াত নেয়। কাজটা কিতাবের, কিন্তু হিদায়াত গিয়ে পৌঁছায় তার কাছে, যে তা গ্রহণ করে। কয়েক লাইন পরে তিনি কথাটা আবার বলেন: আল্লাহর যে বান্দারা এর মাধ্যমে হিদায়াত খোঁজে, এই কুরআন তাদের সঠিক পথের মাঝরাস্তায় নিয়ে যায়। মুয়াসসার তাবারীর প্রথম ক্রিয়াটিই নেয়: কুরআন মানুষকে সবচেয়ে সুন্দর পথ বাতলে দেয়।"
          },
          {
            "en": "The two descriptions do not compete; they see one act from two sides. Al-Muyassar states the reach of the offer, which is people at large. At-Tabari states where it takes hold, in whoever turns to the Book for it. Ibn Kathir joins the same condition to the good news that follows: the believers in it, who do righteous deeds in accordance with it. A guide who walks ahead guides only those who follow, and the verse's own second clause describes the followers.",
            "bn": "দুটি বর্ণনা পরস্পরের প্রতিদ্বন্দ্বী নয়। একই কাজকে দুই দিক থেকে দেখা। মুয়াসসার বলে দেয় দাওয়াত কতদূর পৌঁছায়: সাধারণভাবে সব মানুষের কাছে। তাবারী বলেন তা কোথায় শিকড় গাড়ে: যে কিতাবের কাছে হিদায়াত চাইতে আসে, তার মধ্যে। পরের সুসংবাদের সঙ্গে ইবন কাসীরও একই শর্ত জোড়েন: যারা এতে ঈমান আনে, আর এর দাবি অনুযায়ী নেক আমল করে। সামনে হাঁটা পথপ্রদর্শক কেবল তাকেই পথ দেখান, যে তাঁর পিছু নেয়। আর সেই অনুসারীদের বর্ণনা আয়াতের দ্বিতীয় অংশেই আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Aqwam Is a Comparative",
          "bn": "আক্বওয়াম তুলনাবাচক শব্দ"
        },
        "p": [
          {
            "en": "Lillati hiya aqwam: to that which is aqwam. The word is an elative, the af'al form Arabic uses for more and most, built on the root q-w-m, to stand upright. At-Tabari makes the comparison explicit: the path that is more upright than the other paths. Ibn Kathir goes to the superlative: it guides to the straightest of ways, aqwam al-turuq, and the clearest of paths, awdah al-subul. Al-Muyassar renders it ahsan al-turuq, the best of ways.",
            "bn": "লিল্লাতী হিয়া আক্বওয়াম: যা আক্বওয়াম, তার দিকে। শব্দটি আফআল গঠনের, আরবি যা দিয়ে বেশি বা সবচেয়ে বোঝায়। ধাতু ক্ব-ও-ম, যার মূল অর্থ সোজা হয়ে দাঁড়ানো। তাবারী তুলনাটা স্পষ্ট করে দেন: সেই পথ, যা অন্য সব পথের চেয়ে বেশি সোজা। ইবন কাসীর সরাসরি সর্বোচ্চ মাত্রায় যান: কুরআন পথ দেখায় সবচেয়ে সোজা রাস্তার দিকে, আক্বওয়ামুত তুরুক, আর সবচেয়ে স্পষ্ট পথের দিকে, আওদাহুস সুবুল। মুয়াসসার বলে আহসানুত তুরুক, সবচেয়ে সুন্দর পথ।"
          },
          {
            "en": "Al-Qurtubi gives three elatives in a row to fill out the one: the way that is asadd, a'dal and aswab, most sound in its aim, most just, most correct. As-Sa'di uses two: a'dal wa a'la, most just and highest. Al-Baghawi keeps one: aswab, most correct. Read together, these are not rival definitions. Each picks out a facet of straightness: aim, justice, height, clarity, correctness. What they share is the comparison itself: set beside every other path, the Qur'an's is the straighter.",
            "bn": "কুরতুবী একটি শব্দের জায়গায় পরপর তিনটি তুলনাবাচক শব্দ বসান: সেই পথ, যা আসাদ্দ, আ'দাল ও আসওয়াব। অর্থাৎ লক্ষ্যের দিক থেকে সবচেয়ে নির্ভুল, সবচেয়ে ন্যায্য, সবচেয়ে সঠিক। সা'দী নেন দুটি: আ'দাল ওয়া আ'লা, সবচেয়ে ন্যায্য ও সবচেয়ে উঁচু। বাগাভী রাখেন একটি: আসওয়াব, সবচেয়ে সঠিক। পাশাপাশি পড়লে বোঝা যায়, এগুলো একে অন্যের প্রতিদ্বন্দ্বী সংজ্ঞা নয়। প্রত্যেকে সোজা হওয়ার একটি করে দিক তুলে ধরেছেন: লক্ষ্য, ন্যায়, উচ্চতা, স্পষ্টতা, নির্ভুলতা। সবার মিল তুলনাটিতে: অন্য সব পথের পাশে রাখলে কুরআনের পথটিই বেশি সোজা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Noun That Is Missing",
          "bn": "যে বিশেষ্যটি নেই"
        },
        "p": [
          {
            "en": "Allati is a feminine relative pronoun, that which, and the noun it describes is not in the verse. Al-Qurtubi states the grammar outright: allati is an attribute of an omitted noun, and he supplies al-tariqa, the way. Al-Baghawi supplies the same word first. At-Tabari writes al-sabil allati, the path which, treating that noun as feminine. Ibn Kathir's gloss stays inside the same picture of ways and paths. On all of these readings, what the Qur'an guides to is a road.",
            "bn": "আল্লাতী স্ত্রীলিঙ্গ সম্বন্ধবাচক সর্বনাম, মানে যেটি। কিন্তু কোন বিশেষ্যের কথা বলা হচ্ছে, তা আয়াতে নেই। কুরতুবী ব্যাকরণটা সরাসরি বলেন: আল্লাতী একটি উহ্য বিশেষ্যের বিশেষণ, আর সেখানে তিনি বসান আত-তারীক্বা, পথ। বাগাভীও প্রথমে একই শব্দ বসান। তাবারী লেখেন আস-সাবীল আল্লাতী, যে পথ, অর্থাৎ সাবীল শব্দটিকে তিনি স্ত্রীলিঙ্গ হিসেবে নেন। ইবন কাসীরের ব্যাখ্যাও রাস্তা আর পথের সেই একই ছবির মধ্যে থাকে। এসব পড়ায় কুরআন যেদিকে নিয়ে যায়, তা একটি রাস্তা।"
          },
          {
            "en": "Others supply a noun that turns the road into a condition or a word. Al-Qurtubi reports from al-Zajjaj: to the hal, the state, that is the most upright of states, and that is affirming the oneness of Allah and believing in His messengers; he adds that al-Kalbi and al-Farra' said the same. Al-Baghawi records a further reading under qila, it is said: the kalima, the word, that is most just, which is the testimony that there is no god but Allah.",
            "bn": "অন্যরা এমন বিশেষ্য বসান, যাতে রাস্তার ছবিটা বদলে হয়ে যায় অবস্থা বা বাক্য। কুরতুবী যাজ্জাজের মত উদ্ধৃত করেন: সেই হালের দিকে, অর্থাৎ সেই অবস্থার দিকে, যা সব অবস্থার মধ্যে সবচেয়ে সঠিক। আর তা হলো আল্লাহর তাওহীদ এবং তাঁর রাসূলদের প্রতি ঈমান। তিনি যোগ করেন, কালবী ও ফাররাও একই কথা বলেছেন। বাগাভী কীলা, অর্থাৎ বলা হয়, দিয়ে আরেকটি মত লিখে রাখেন: সেই কালিমা, যা সবচেয়ে ন্যায্য। আর তা হলো লা ইলাহা ইল্লাল্লাহর সাক্ষ্য।"
          },
          {
            "en": "These are different fillings, and they are kept apart here rather than reduced to one. A road is walked; a state is something a person is in; a word is said and held to. Al-Zajjaj's state and al-Baghawi's word both arrive at the oneness of Allah, the first adding belief in the messengers. The road readings arrive, in at-Tabari and al-Muyassar, at the religion itself. The verse left the noun unsaid, and the commentators between them heard more than one.",
            "bn": "এগুলো আলাদা আলাদা পূরণ, আর এখানে সেগুলোকে একটিতে নামিয়ে না এনে আলাদাভাবেই রাখা হলো। রাস্তার উপর দিয়ে হাঁটা হয়। অবস্থার মধ্যে মানুষ থাকে। কালিমা মুখে বলা হয়, আর আঁকড়ে ধরা হয়। যাজ্জাজের অবস্থা আর বাগাভীর কালিমা, দুটোই গিয়ে পৌঁছায় আল্লাহর তাওহীদে। প্রথমটির সঙ্গে আছে রাসূলদের প্রতি ঈমানও। আর রাস্তার পড়াগুলো তাবারী ও মুয়াসসারে গিয়ে পৌঁছায় খোদ দ্বীনে। আয়াত বিশেষ্যটি বলেনি, আর মুফাসসিররা মিলে তাতে একাধিক অর্থ শুনেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Road Has a Name",
          "bn": "পথটির একটি নাম আছে"
        },
        "p": [
          {
            "en": "At-Tabari names the path: that is the religion of Allah with which He sent His prophets, and it is Islam. Al-Muyassar says likewise: the best of ways, and that is the millah of Islam. At-Tabari then describes the straight course of the path as the path from which the rest of the people of the creeds who denied the Qur'an strayed. On his reading the comparison in aqwam lies between the religion the prophets brought and the paths that departed from it.",
            "bn": "তাবারী পথটির নাম বলেন: তা আল্লাহর দ্বীন, যা দিয়ে তিনি তাঁর নবীদের পাঠিয়েছেন, আর তা হলো ইসলাম। মুয়াসসারও বলে: সবচেয়ে সুন্দর পথ, আর তা হলো ইসলামের মিল্লাত। এরপর তাবারী সেই পথের মাঝরাস্তার বর্ণনা দেন এভাবে: কুরআনকে অস্বীকারকারী অন্য সব মিল্লাতের লোকেরা এ পথ থেকেই সরে গেছে। তাঁর পড়ায় আক্বওয়াম শব্দের তুলনাটা দুই জিনিসের মধ্যে: নবীদের আনা দ্বীন, আর তা থেকে সরে যাওয়া পথগুলো।"
          },
          {
            "en": "At-Tabari also preserves an early gloss from Ibn Zayd: allati hiya aswab, that which is most correct; it is the right and it is the truth, and what opposes it is falsehood. Ibn Zayd then recited two verses from the same root. One is 98:3, fiha kutubun qayyimah, of which he said: in them is the truth, with no crookedness. The other is 18:1 and 18:2, the Book in which Allah placed no crookedness, qayyiman, which Ibn Zayd glosses as mustaqiman, straight.",
            "bn": "তাবারী ইবন যায়দের একটি প্রাচীন ব্যাখ্যাও সংরক্ষণ করেছেন: আল্লাতী হিয়া আসওয়াব, যা সবচেয়ে সঠিক। সেটিই সঠিক, সেটিই হক, আর তার বিপরীত হলো বাতিল। এরপর ইবন যায়দ একই ধাতুর শব্দ আছে এমন দুটি আয়াত তিলাওয়াত করেন। একটি ৯৮:৩, ফীহা কুতুবুন ক্বাইয়িমা। এর ব্যাখ্যায় তিনি বলেন, এতে আছে হক, কোনো বক্রতা নেই। অন্যটি ১৮:১ ও ১৮:২, যে কিতাবে আল্লাহ কোনো বক্রতা রাখেননি, ক্বাইয়িমান। ইবন যায়দ এর অর্থ করেন মুস্তাক্বীমান, সোজা।"
          },
          {
            "en": "Set beside 17:9, the verse 18:2 runs on almost as ours does: it gives good tidings to the believers who do righteous deeds that they will have a reward. There the reward is hasan, good; here it is kabir, great. Ibn Zayd's pairing shows how an early reader heard aqwam. For him it was not an abstract ideal floating free of the text, but the quality of a Book with no bend anywhere in it.",
            "bn": "১৭:৯-এর পাশে রাখলে ১৮:২ আয়াতটি প্রায় আমাদের আয়াতের মতোই এগোয়: নেক আমলকারী মুমিনদের সুসংবাদ দেয় যে তাদের জন্য প্রতিদান আছে। সেখানে প্রতিদান হাসান, উত্তম। এখানে কাবীর, মহা। ইবন যায়দের এই জোড়া থেকে দেখা যায়, প্রথম যুগের এক পাঠক আক্বওয়াম শব্দটি কীভাবে শুনেছিলেন। তাঁর কাছে এটি পাঠ থেকে আলগা কোনো বিমূর্ত আদর্শ নয়। এটি এমন এক কিতাবের গুণ, যার কোথাও কোনো বাঁক নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Belief, Deed and Character",
          "bn": "বিশ্বাস, আমল আর আখলাক"
        },
        "p": [
          {
            "en": "As-Sa'di widens the field. Aqwam, he says, means most just and highest in beliefs, in deeds and in character. Then he draws the consequence for the person: whoever is guided by what the Qur'an calls to becomes the most complete of people, the most upright of them and the best guided in all his affairs. The elative of the verse returns in his sentence as aqwamuhum, the most upright of them. The quality of the path becomes the quality of whoever walks it.",
            "bn": "সা'দী ক্ষেত্রটা বড় করেন। তাঁর মতে আক্বওয়াম মানে আকীদা, আমল ও আখলাকে সবচেয়ে ন্যায্য ও সবচেয়ে উঁচু। তারপর মানুষের জন্য এর ফল দেখান: কুরআন যেদিকে ডাকে, সেদিকে যে হিদায়াত নেয়, সে হয় মানুষের মধ্যে সবচেয়ে পূর্ণ, সবচেয়ে সোজা, আর নিজের সব কাজে সবচেয়ে বেশি হিদায়াতপ্রাপ্ত। আয়াতের তুলনাবাচক শব্দটি তাঁর বাক্যে ফিরে আসে আক্বওয়ামুহুম হয়ে, তাদের মধ্যে সবচেয়ে সোজা। পথের গুণটাই হয়ে যায় পথিকের গুণ।"
          },
          {
            "en": "Ma'arif al-Qur'an, citing al-Qurtubi, explains aqwam as a way that is closer to the destination, easy, and free of dangers at the same time, and says the rules the Qur'an sets for human life combine all three. A person may at times find this way hard or dangerous, it adds, but that comes from his own limited comprehension. The Lord of the worlds knows what is most beneficial for human beings, while a person, not seeing things in their full setting, cannot fully identify even his own good or harm.",
            "bn": "মাআরিফুল কুরআন কুরতুবীর বরাতে আক্বওয়াম-এর ব্যাখ্যা দেয় এভাবে: এমন পথ, যা গন্তব্যের বেশি কাছে, সহজ, আবার একই সঙ্গে বিপদমুক্ত। এর মতে কুরআন মানুষের জীবনের জন্য যে বিধান দিয়েছে, তাতে এই তিনটি গুণই একসঙ্গে আছে। মাআরিফ আরও বলে, মানুষ কখনো কখনো এ পথকে কঠিন বা বিপজ্জনক ভাবতে পারে, কিন্তু তা তার নিজের বোঝার ঘাটতি থেকে আসে। মানুষের জন্য কোনটি সবচেয়ে উপকারী, বিশ্বজগতের রব তা জানেন। আর মানুষ সবকিছু পূর্ণ প্রেক্ষাপটে দেখে না, তাই নিজের ভালো-মন্দও সে পুরোপুরি চিনতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Receives the Good News",
          "bn": "সুসংবাদের হকদার যারা"
        },
        "p": [
          {
            "en": "Wa yubashshiru al-mu'minin alladhina ya'malun al-salihat: and it gives good tidings to the believers who do righteous deeds. At-Tabari defines them as those who believe in Allah and His Messenger, act in their worldly life by what Allah commanded them, and refrain from what He forbade. Al-Muyassar uses nearly the same words. As-Sa'di names what the righteous deeds include: the obligatory and the sunan. Ibn Kathir adds his two qualifiers: believers in it, doing those deeds in accordance with it.",
            "bn": "ওয়া ইউবাশশিরুল মু'মিনীনাল্লাযীনা ইয়া'মালূনাস সালিহাত: আর নেক আমলকারী মুমিনদের সুসংবাদ দেয়। তাবারী তাদের পরিচয় দেন: যারা আল্লাহ ও তাঁর রাসূলের উপর ঈমান আনে, দুনিয়ার জীবনে আল্লাহর হুকুম মেনে চলে, আর তিনি যা নিষেধ করেছেন তা থেকে বিরত থাকে। মুয়াসসারের ভাষাও প্রায় একই। নেক আমলের মধ্যে কী পড়ে, সা'দী তা বলে দেন: ফরজ ও সুন্নাত। ইবন কাসীর জোড়েন তাঁর দুটি শর্ত: এতে ঈমান রাখা, আর এর দাবি অনুযায়ী সেই আমল করা।"
          },
          {
            "en": "Anna lahum ajran kabira: that they will have a great reward. At-Tabari glosses it as an immense recompense and an ample return, which is Paradise, prepared by Allah for those whose deeds please Him, and he cites Ibn Jurayj: every great reward, noble reward and noble provision in the Qur'an is Paradise. Al-Qurtubi and al-Baghawi also say: Paradise. Ibn Kathir places it on the Day of Resurrection. As-Sa'di says Allah prepared it in the abode of His honour, and none knows its description but He.",
            "bn": "আন্না লাহুম আজরান কাবীরা: তাদের জন্য আছে মহা প্রতিদান। তাবারীর ব্যাখ্যায় এর মানে বিশাল সওয়াব ও প্রচুর বিনিময়, আর তা হলো জান্নাত। আল্লাহ তা প্রস্তুত রেখেছেন তাদের জন্য, যাদের আমলে তিনি সন্তুষ্ট। তিনি ইবন জুরাইজের কথা উদ্ধৃত করেন: কুরআনে যেখানেই আজরুন কাবীর, আজরুন কারীম বা রিযকুন কারীম এসেছে, তা জান্নাত। কুরতুবী ও বাগাভীও বলেন, জান্নাত। ইবন কাসীর একে রাখেন কিয়ামতের দিনে। সা'দী বলেন, আল্লাহ তা প্রস্তুত রেখেছেন তাঁর সম্মানের ঘরে, আর এর বর্ণনা তিনি ছাড়া কেউ জানে না।"
          },
          {
            "en": "The grammar of that clause carries a small disagreement, which al-Qurtubi records. On one view anna lahum is in the accusative, governed directly by yubashshiru. Al-Kisa'i and a group of the Basrans held that it is in the genitive, with the preposition bi understood: gives good tidings of the fact that. At-Tabari takes the first view, saying anna is accusative because the good tidings fall on it. The meaning holds either way, yet both views were kept.",
            "bn": "এই অংশের ব্যাকরণে একটি ছোট মতভেদ আছে, কুরতুবী তা লিখে রেখেছেন। এক মতে আন্না লাহুম অংশটি নসব অবস্থায়, অর্থাৎ যবরের অবস্থায়, সরাসরি ইউবাশশিরু ক্রিয়ার অধীনে। কিসাঈ ও বসরার একদল আলিমের মতে তা যেরের অবস্থায়, আগে একটি উহ্য বি অব্যয় ধরে নিয়ে: এই কথার সুসংবাদ দেয় যে। তাবারী প্রথম মতটি নেন। তাঁর কথায়, সুসংবাদ এর উপর গিয়ে পড়েছে বলেই আন্না যবরের অবস্থায়। দুই মতেই অর্থ একই থাকে, তবু দুটি মতই রেখে দেওয়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Good News and Its Counterpart",
          "bn": "সুসংবাদ আর তার জুড়ি"
        },
        "p": [
          {
            "en": "The sentence runs on into 17:10: and that those who do not believe in the Hereafter, We have prepared for them a painful punishment. At-Tabari notes that this second anna is coordinated with the first, so both stand under the one verb of good tidings. Ibn Kathir carries the telling on, a painful torment on the Day of Resurrection, and cites 84:24, fa-bashshirhum bi-'adhabin alim, give them tidings of a painful punishment, where the same verb carries a warning. Al-Muyassar places that punishment in the Fire.",
            "bn": "বাক্যটি গড়িয়ে যায় ১৭:১০ আয়াতে: আর যারা আখিরাতে ঈমান আনে না, তাদের জন্য আমি যন্ত্রণাদায়ক শাস্তি প্রস্তুত রেখেছি। তাবারী বলেন, এই দ্বিতীয় আন্না প্রথমটির সঙ্গে যুক্ত, ফলে দুটোই সুসংবাদের একই ক্রিয়ার অধীনে দাঁড়ায়। ইবন কাসীরও খবরটা এভাবেই এগিয়ে নেন: কিয়ামতের দিনের যন্ত্রণাদায়ক শাস্তি। তিনি উদ্ধৃত করেন ৮৪:২৪, ফাবাশশিরহুম বি'আযাবিন আলীম, তাদের যন্ত্রণাদায়ক শাস্তির সুসংবাদ দাও। সেখানে সুসংবাদের সেই ক্রিয়াই বহন করছে সতর্কবাণী। মুয়াসসার বলে দেয়, সেই শাস্তি জাহান্নামের আগুনে।"
          },
          {
            "en": "This needs saying plainly. 17:4 to 17:8 describe what was decreed for the Children of Israel in their Scripture; 17:10 describes those who do not believe in the Hereafter; at-Tabari speaks of the people of creeds who strayed from the straight course. The verses describe what the text describes and license nothing against any living person or community. They hand no reader a verdict on anyone. No hadith is attached to 17:9 in any of the commentaries read for it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। ১৭:৪ থেকে ১৭:৮ আয়াত বলে, বনী ইসরাঈলের কিতাবে তাদের ব্যাপারে কী ফয়সালা জানানো হয়েছিল। ১৭:১০ আয়াত বলে আখিরাতে অবিশ্বাসীদের কথা। আর তাবারী বলেন সঠিক পথ থেকে সরে যাওয়া মিল্লাতের লোকদের কথা। আয়াতগুলো কেবল তা-ই বর্ণনা করে, যা পাঠে আছে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এগুলো কোনো কিছুরই অনুমতি দেয় না। কোনো পাঠকের হাতে কারও ব্যাপারে রায় তুলে দেওয়া হয়নি। এই আয়াতের জন্য পড়া কোনো তাফসীরে ১৭:৯-এর সঙ্গে কোনো হাদীস যুক্ত নেই।"
          },
          {
            "en": "What the verse leaves with a reader is a measure and a promise. The measure is aqwam, which on as-Sa'di's reading reaches belief, deed and character, so it can be put to any day's choices: which course is more just, more correct, straighter? At-Tabari's condition comes with it: the guidance takes hold in whoever seeks it through the Book. The promise is for belief joined to deeds, and its full description, as-Sa'di says, Allah alone knows.",
            "bn": "আয়াতটি পাঠকের হাতে রেখে যায় একটি মাপকাঠি আর একটি প্রতিশ্রুতি। মাপকাঠি হলো আক্বওয়াম। সা'দীর পড়ায় তার আওতায় পড়ে বিশ্বাস, আমল আর আখলাক। তাই প্রতিদিনের যেকোনো সিদ্ধান্তে প্রশ্নটা তোলা যায়: কোন পথটা বেশি ন্যায্য, বেশি সঠিক, বেশি সোজা? সঙ্গে আছে তাবারীর শর্ত: হিদায়াত শিকড় গাড়ে তার মধ্যে, যে কিতাবের মাধ্যমে তা খোঁজে। আর প্রতিশ্রুতিটি তাদের জন্য, যারা ঈমানের সঙ্গে আমল জুড়েছে। সা'দী বলেন, তার পূর্ণ বর্ণনা আল্লাহ ছাড়া কেউ জানে না।"
          }
        ]
      }
    ]
  },
  "17:10": {
    "sections": [
      {
        "h": {
          "en": "A Verse That Starts Mid-Sentence",
          "bn": "বাক্যের মাঝখান থেকে শুরু"
        },
        "p": [
          {
            "en": "Wa-anna alladhina la yu'minuna bil-akhirati a'tadna lahum 'adhaban alima: and that those who do not believe in the Hereafter, We have prepared for them a painful punishment. The verse has nine Arabic words, and its opening, wa-anna, and that, shows it cannot stand alone. It completes the sentence begun in 17:9, where the Qur'an guides to what is most upright and gives good tidings to the believers who do righteous deeds. That verse has its own article.",
            "bn": "ওয়া আন্নাল্লাযীনা লা ইউ'মিনূনা বিল আখিরাতি আ'তাদনা লাহুম 'আযাবান আলীমা: আর এই যে, যারা আখিরাতে ঈমান আনে না, তাদের জন্য আমি যন্ত্রণাদায়ক শাস্তি প্রস্তুত করে রেখেছি। আয়াতে আরবি শব্দ নয়টি। শুরুর ওয়া আন্না, অর্থাৎ 'আর এই যে', বুঝিয়ে দেয় আয়াতটি একা দাঁড়াতে পারে না। ১৭:৯ আয়াতে যে বাক্য শুরু হয়েছিল, এটি তারই শেষাংশ। সেখানে কুরআন সবচেয়ে সোজা পথ দেখায় আর নেক আমলকারী মুমিনদের সুসংবাদ দেয়। সে আয়াতের আলাদা প্রবন্ধ আছে।"
          },
          {
            "en": "Al-Muyassar paraphrases both verses as a single sentence: this Qur'an directs people to the best of ways and gives the believers good news that they have an immense reward, and that those who do not affirm the abode of the Hereafter and its recompense, We have prepared for them a painful punishment in the Fire. What the second half adds is compact: a group named by one denial, a verb of preparation in the past tense, and a punishment with a single adjective.",
            "bn": "মুয়াসসার দুই আয়াতকে বলে দেন এক বাক্যে: এ কুরআন মানুষকে সবচেয়ে উত্তম পথ দেখায়, মুমিনদের সুসংবাদ দেয় যে তাদের জন্য আছে বিরাট প্রতিদান, আর এই যে, যারা আখিরাতের জগৎ ও সেখানকার প্রতিদানকে সত্য বলে মানে না, তাদের জন্য আমি আগুনে যন্ত্রণাদায়ক শাস্তি প্রস্তুত রেখেছি। দ্বিতীয় অর্ধেকের সংযোজন ছোট, কিন্তু ঘন। একটি দল, যাদের পরিচয় একটিমাত্র অস্বীকারে। অতীত কালের একটি প্রস্তুতির ক্রিয়া। আর একটিমাত্র বিশেষণসহ একটি শাস্তি।"
          }
        ]
      },
      {
        "h": {
          "en": "Good Tidings for Whom",
          "bn": "সুসংবাদটা কার জন্য"
        },
        "p": [
          {
            "en": "If anna hangs on the verb of 17:9, that verb, yubashshiru, it gives good tidings, needs a word. Ibn Kathir reads it straight across: wa yubashshiru alladhina la yu'minuna bil-akhirah, and it gives those who do not believe in the Hereafter tidings that they will have a painful punishment, on the Day of Resurrection. The tidings, on his reading, go to the deniers themselves, and he cites a verse that uses the same verb for a warning: fa-bashshirhum bi-'adhabin alim, so give them tidings of a painful punishment.",
            "bn": "আন্না যদি ১৭:৯-এর ক্রিয়ার সঙ্গে যুক্ত থাকে, তবে সেই ক্রিয়া, ইউবাশশিরু, অর্থাৎ সুসংবাদ দেয়, তা নিয়ে কিছু বলা দরকার। ইবন কাসীর সোজাসুজি পড়েন: ওয়া ইউবাশশিরুল্লাযীনা লা ইউ'মিনূনা বিল আখিরাহ। অর্থাৎ যারা আখিরাতে ঈমান আনে না, কুরআন তাদেরও সংবাদ দেয় যে কিয়ামতের দিন তাদের জন্য আছে যন্ত্রণাদায়ক শাস্তি। তাঁর পাঠে সংবাদটা যায় অস্বীকারকারীদের কাছেই। পক্ষে তিনি এমন এক আয়াত আনেন যেখানে একই ক্রিয়া সতর্কবাণী বহন করে: ফাবাশশিরহুম বি'আযাবিন আলীম, অতএব তাদের যন্ত্রণাদায়ক শাস্তির সংবাদ দাও।"
          },
          {
            "en": "The two editions of Ibn Kathir read for this verse cite that phrase from different places. The Arabic text gives Al 'Imran, verse 21, which is 3:21; the abridged English gives 84:24. The words stand in both verses, so either reference holds. Al-Qurtubi construes the clause another way: wa yubashshiruhum bi-anna li-a'da'ihim al-'iqab, and it gives them, the believers, the good news that their enemies will have the punishment. On his reading all of 17:10 belongs to the believers' good news.",
            "bn": "এ আয়াতের জন্য ইবন কাসীরের যে দুই সংস্করণ পড়া হয়েছে, তাতে বাক্যাংশটির উৎস দুই জায়গায় দেখানো। আরবি পাঠে আছে সূরা আলে ইমরান, আয়াত ২১, অর্থাৎ ৩:২১। সংক্ষিপ্ত ইংরেজি সংস্করণে আছে ৮৪:২৪। কথাটি দুই আয়াতেই আছে, তাই দুটো উল্লেখই ঠিক। কুরতুবী বাক্যটিকে সাজান অন্যভাবে: ওয়া ইউবাশশিরুহুম বিআন্না লিআ'দাইহিমুল 'ইকাব। অর্থাৎ কুরআন মুমিনদের সুসংবাদ দেয় যে তাদের শত্রুদের জন্য আছে শাস্তি। তাঁর পাঠে গোটা ১৭:১০ আয়াতই মুমিনদের সুসংবাদের অংশ।"
          },
          {
            "en": "Al-Jalalayn, on the quranx page for this verse, supplies a third verb: and this Qur'an informs that those who do not believe in the Hereafter, We have prepared for them a painful chastisement. The three construals are kept apart here. For Ibn Kathir the verb of good news is turned on the deniers as a warning; for al-Qurtubi the good news stays with the believers; for al-Jalalayn the clause is a report. They differ on who is addressed, not on what will happen.",
            "bn": "কুরআনএক্সের পাতায় এ আয়াতের নিচে জালালাইন তৃতীয় একটি ক্রিয়া বসান: আর এই কুরআন জানিয়ে দেয় যে, যারা আখিরাতে ঈমান আনে না, তাদের জন্য আমি যন্ত্রণাদায়ক শাস্তি প্রস্তুত রেখেছি। তিনটি ব্যাখ্যা এখানে আলাদাই রাখা হলো। ইবন কাসীরের কাছে সুসংবাদের ক্রিয়াটি অস্বীকারকারীদের দিকে ঘুরে সতর্কবাণী হয়ে যায়। কুরতুবীর কাছে সুসংবাদ থাকে মুমিনদের কাছেই। জালালাইনের কাছে বাক্যটি একটি খবর। তাঁদের পার্থক্য কথাটা কাকে বলা হচ্ছে তা নিয়ে, কী ঘটবে তা নিয়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Named by What They Deny",
          "bn": "পরিচয় তাদের অস্বীকারে"
        },
        "p": [
          {
            "en": "One verse earlier, at the close of 17:8, the surah used a plain noun: We have made Hell a prison for al-kafirin, the disbelievers. Here it uses a description instead: alladhina la yu'minuna bil-akhirah, those who do not believe in the Hereafter. The group is not named by lineage, place or nation. It is named by one belief that is missing. The commentators unfold that belief in their own words, and each of the glosses fetched for this verse brings out a different side of what the Hereafter means.",
            "bn": "এক আয়াত আগে, ১৭:৮-এর শেষে, সূরাটি একটি সাধারণ বিশেষ্য ব্যবহার করেছিল: আমি জাহান্নামকে কাফিরদের জন্য কারাগার বানিয়েছি। এখানে বিশেষ্যের বদলে এসেছে একটি বর্ণনা: আল্লাযীনা লা ইউ'মিনূনা বিল আখিরাহ, যারা আখিরাতে ঈমান আনে না। দলটির পরিচয় বংশ, জায়গা বা জাতি দিয়ে নয়। পরিচয় একটিমাত্র বিশ্বাসের অভাব দিয়ে। তাফসীরকারেরা সেই বিশ্বাসটিকে নিজেদের ভাষায় খুলে বলেন। এ আয়াতের জন্য সংগৃহীত প্রতিটি ব্যাখ্যা আখিরাতের অর্থের আলাদা একটি দিক তুলে ধরে।"
          },
          {
            "en": "At-Tabari explains them as those who do not affirm the ma'ad ila Allah, the return to Allah, and who do not acknowledge the reward and the punishment. Al-Muyassar speaks of those who do not affirm al-dar al-akhirah, the abode of the Hereafter, and the recompense that is in it. Tanwir al-Miqbas, the commentary attributed to Ibn 'Abbas on the quranx page, says: those who do not believe in resurrection after death. One gloss looks to the return, one to the recompense, one to the rising from the grave.",
            "bn": "তাবারী তাদের ব্যাখ্যা দেন এভাবে: যারা আল্লাহর কাছে ফিরে যাওয়াকে, অর্থাৎ মা'আদ ইলাল্লাহকে, সত্য বলে মানে না, আর সওয়াব ও শাস্তিকে স্বীকার করে না। মুয়াসসার বলেন, যারা আদ-দারুল আখিরাহ, আখিরাতের জগৎ, আর সেখানকার প্রতিদানকে সত্য বলে মানে না। কুরআনএক্সের পাতায় ইবন আব্বাসের নামে প্রচলিত তাফসীর তানবীরুল মিকবাস বলে: যারা মৃত্যুর পর পুনরুত্থানে বিশ্বাস করে না। একটি ব্যাখ্যার চোখ ফেরার দিকে, একটির প্রতিদানের দিকে, আরেকটির কবর থেকে ওঠার দিকে।"
          },
          {
            "en": "The same description returns in 17:45: when you recite the Qur'an, We place between you and those who do not believe in the Hereafter a hidden barrier. Both verses set this group beside the Qur'an itself: once as people the Book warns, and once as people a hidden barrier separates from the one reciting it. Each time the surah ties the denial to the Book.",
            "bn": "একই বর্ণনা আবার আসে ১৭:৪৫ আয়াতে: তুমি যখন কুরআন পাঠ করো, তখন তোমার আর যারা আখিরাতে ঈমান আনে না তাদের মাঝে আমি এক অদৃশ্য পর্দা টেনে দিই। দুই আয়াতেই দলটি দাঁড়িয়ে আছে কুরআনের পাশে। একবার তারা সেই মানুষ, যাদের কিতাব সতর্ক করে। আরেকবার তারা সেই মানুষ, যাদের আর পাঠকারীর মাঝে থাকে এক অদৃশ্য পর্দা। প্রতিবার সূরাটি অস্বীকারকে বেঁধে দেয় কিতাবের সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "When Nothing Holds Back",
          "bn": "যখন কিছুই আটকায় না"
        },
        "p": [
          {
            "en": "At-Tabari does not stop at defining the denial. He adds one clause that explains why it matters: fa-hum li-dhalika la yatahashawna min rukub ma'asi Allah, and so, because of that, they do not keep themselves away from committing acts of disobedience to Allah. On his reading, not believing in the return is more than a wrong opinion about the future. It removes the reason a person has for holding back now. Whoever expects no meeting with his Lord and no recompense has nothing left to weigh a sin against.",
            "bn": "তাবারী শুধু অস্বীকারের সংজ্ঞা দিয়ে থামেন না। একটি বাক্যাংশ যোগ করে দেখান কেন বিষয়টা গুরুত্বপূর্ণ: ফাহুম লিযালিকা লা ইয়াতাহাশাওনা মিন রুকূবি মা'আসিল্লাহ। অর্থাৎ এ কারণেই তারা আল্লাহর নাফরমানিতে লিপ্ত হওয়া থেকে নিজেদের দূরে রাখে না। তাঁর ব্যাখ্যায় ফেরার দিনে অবিশ্বাস ভবিষ্যৎ নিয়ে কেবল একটা ভুল মত নয়। এটা মানুষের হাত থেকে আজ নিজেকে সামলে রাখার কারণটাই কেড়ে নেয়। যে রবের সঙ্গে সাক্ষাৎ আশা করে না, প্রতিদানও আশা করে না, গুনাহকে মাপার মতো কোনো পাল্লা তার হাতে আর থাকে না।"
          },
          {
            "en": "This turns the verse toward the reader who does believe. If denial of the return is what lets the hand go, as at-Tabari says, then belief in it ought to make a person hesitate before a wrong. The surah speaks of that work in 17:19: whoever desires the Hereafter and strives for it as it deserves, being a believer, their striving is appreciated. A belief that never slows the hand has kept its words but lost its use. The honest question is whether it ever stops me.",
            "bn": "এ কথা আয়াতটিকে ঘুরিয়ে দেয় সেই পাঠকের দিকে, যিনি ঈমান রাখেন। তাবারীর কথামতো ফেরার দিনের অস্বীকারই যদি হাতের লাগাম খুলে দেয়, তবে সেই দিনের বিশ্বাসের কাজ হওয়া উচিত অন্যায়ের আগে মানুষকে থমকে দেওয়া। সেই কাজের কথা সূরাটি বলে ১৭:১৯ আয়াতে: যে আখিরাত চায়, আর মুমিন অবস্থায় তার জন্য যথাযথ চেষ্টা করে, তার চেষ্টার কদর করা হবে। যে বিশ্বাস কখনো হাত থামায় না, তার কথাগুলো রয়ে গেছে, কাজটা হারিয়ে গেছে। তাই সৎ প্রশ্নটা হলো, সে বিশ্বাস কখনো আমাকে থামায় কি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Already Made Ready",
          "bn": "আগে থেকেই প্রস্তুত"
        },
        "p": [
          {
            "en": "A'tadna lahum: We have prepared for them. At-Tabari glosses the verb with a more common one, a'dadna, We have made ready, and then says what it is made ready for: li-qudumihim 'ala rabbihim yawm al-qiyamah, for their arrival before their Lord on the Day of Resurrection. Al-Muyassar uses the same gloss, a'dadna. The verb is past in form while the meeting it looks toward is still ahead. The preparation is spoken of as done.",
            "bn": "আ'তাদনা লাহুম: আমি তাদের জন্য প্রস্তুত করে রেখেছি। তাবারী ক্রিয়াটির অর্থ দেন বেশি প্রচলিত আরেকটি ক্রিয়া দিয়ে, আ'দাদনা, আমি তৈরি করে রেখেছি। তারপর বলেন কীসের জন্য তৈরি: লিকুদূমিহিম 'আলা রব্বিহিম ইয়াওমাল কিয়ামাহ, কিয়ামতের দিন তাদের রবের সামনে হাজির হওয়ার জন্য। মুয়াসসারও একই অর্থ দেন, আ'দাদনা। ক্রিয়াটি গঠনে অতীত কালের, অথচ যে সাক্ষাতের দিকে সে তাকিয়ে আছে তা এখনো সামনে। প্রস্তুতির কথা বলা হচ্ছে শেষ হয়ে যাওয়া কাজ হিসেবে।"
          },
          {
            "en": "At-Tabari's phrase also frames the punishment as part of an arrival before the Lord. The return to Allah, the very thing he said these people deny, is the occasion on which what was prepared meets them. Ibn Kathir places the punishment on the same day, the Day of Resurrection; Tanwir al-Miqbas says simply: in the Hereafter. What they refused to expect is the meeting at which the prepared punishment is found.",
            "bn": "তাবারীর বাক্যাংশ শাস্তিকে দেখায় রবের সামনে হাজির হওয়ার অংশ হিসেবেও। আল্লাহর কাছে ফিরে যাওয়া, যাকে তিনি এই মানুষদের অস্বীকারের বিষয় বলেছিলেন, সেটাই সেই উপলক্ষ, যেখানে প্রস্তুত রাখা জিনিসটি তাদের সামনে আসবে। ইবন কাসীরও শাস্তিকে রাখেন সেই একই দিনে, কিয়ামতের দিনে। তানবীরুল মিকবাস শুধু বলে: আখিরাতে। যে সাক্ষাৎকে তারা আশা করতে চায়নি, প্রস্তুত শাস্তি অপেক্ষা করছে সেখানেই।"
          },
          {
            "en": "The verb itself carries no threat; it means making something ready. The Qur'an uses a'tadna for a Blaze in 25:11, for those who deny the Hour, and in 33:31 for a noble provision prepared for the one who obeys Allah and His Messenger and does righteousness. In 17:9 and 17:10 the two outcomes are worded differently, the reward with lahum alone and the punishment with a'tadna; the commentaries read for this verse do not remark on it.",
            "bn": "ক্রিয়াটি নিজে হুমকির অর্থ বহন করে না। এর মানে কোনো কিছু তৈরি করে রাখা। ২৫:১১ আয়াতে কুরআন আ'তাদনা বলেছে জ্বলন্ত আগুনের জন্য, যারা কিয়ামতকে অস্বীকার করে তাদের বেলায়। আবার ৩৩:৩১ আয়াতে একই শব্দ এসেছে সম্মানজনক রিজিকের জন্য, যা প্রস্তুত আল্লাহ ও তাঁর রাসূলের অনুগত নেক আমলকারীর জন্য। ১৭:৯ ও ১৭:১০ আয়াতে দুই পরিণামের ভাষা আলাদা: পুরস্কারের বেলায় শুধু লাহুম, শাস্তির বেলায় আ'তাদনা। এ আয়াতের জন্য পড়া তাফসীরগুলো এ পার্থক্য নিয়ে কিছু বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Painful, and in Which Abode",
          "bn": "যন্ত্রণাদায়ক, কোন জগতে"
        },
        "p": [
          {
            "en": "'Adhaban alima: a painful punishment. At-Tabari glosses alim as muji', that which causes pain, and then names it: dhalika 'adhab jahannam, that is the punishment of Hell. Al-Muyassar uses the same word, 'adhaban muji'an, and places it fi al-nar, in the Fire. Al-Baghawi's whole comment on the verse is three words: wa huwa al-nar, and it is the Fire. Al-Jalalayn says the same: namely the Fire. On where this punishment lies, these four commentaries speak with one voice.",
            "bn": "'আযাবান আলীমা: যন্ত্রণাদায়ক শাস্তি। তাবারী আলীম শব্দের অর্থ দেন মূজি', যা ব্যথা দেয়। তারপর নাম বলে দেন: যালিকা 'আযাবু জাহান্নাম, সেটা জাহান্নামের শাস্তি। মুয়াসসার একই শব্দ ব্যবহার করেন, 'আযাবান মূজি'আন, আর তা রাখেন ফিন নার, আগুনে। এ আয়াতে বাগাভীর পুরো মন্তব্য তিনটি শব্দের: ওয়া হুয়ান নার, আর তা হলো আগুন। জালালাইনও একই কথা বলেন: অর্থাৎ আগুন। শাস্তিটা কোথায়, এ প্রশ্নে এই চারটি তাফসীর এক সুরে কথা বলে।"
          },
          {
            "en": "Maududi, commenting on 17:9 and 17:10 together, reads the verses with their context: this means to warn those persons or people or nations who do not take a lesson from the admonitions of the Qur'an to be ready to undergo that chastisement which the Israelites had to suffer. He links the warning to 17:4 to 17:8, the account just told. The other commentaries fetched place the punishment in the Hereafter and the Fire. Both emphases are kept here, without choosing.",
            "bn": "মওদূদী ১৭:৯ ও ১৭:১০ আয়াতের আলোচনা একসঙ্গে করেন, এবং আয়াত দুটোকে পড়েন প্রসঙ্গসহ। তাঁর কথায়, এর উদ্দেশ্য সেই ব্যক্তি, গোষ্ঠী বা জাতিকে সতর্ক করা, যারা কুরআনের উপদেশ থেকে শিক্ষা নেয় না, যেন তারা সেই শাস্তির জন্য প্রস্তুত থাকে, যা বানী ইসরাঈলকে ভোগ করতে হয়েছিল। এভাবে তিনি সতর্কবাণীটিকে যুক্ত করেন ১৭:৪ থেকে ১৭:৮ আয়াতের সদ্য বলা ঘটনার সঙ্গে। সংগৃহীত বাকি তাফসীরগুলো শাস্তিকে রাখে আখিরাতে ও আগুনে। দুই ঝোঁকই এখানে রাখা হলো, কোনোটিকে বেছে না নিয়ে।"
          },
          {
            "en": "This needs saying plainly. 17:4 to 17:8 tell what was decreed for the Children of Israel in their Scripture, and 17:10 describes those who do not believe in the Hereafter. The verses describe what the text describes and license nothing against any living person or community. Al-Kashani, on the same page, gives an inward reading: the deniers are veiled from the world of light and imprisoned in the darkness of physical nature, and their punishment includes the fires of privation from pleasures and passionate desires.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। ১৭:৪ থেকে ১৭:৮ আয়াত জানায়, বানী ইসরাঈলের কিতাবে তাদের জন্য কী নির্ধারিত হয়েছিল। আর ১৭:১০ আয়াত বর্ণনা দেয় তাদের, যারা আখিরাতে ঈমান আনে না। আয়াতগুলো কেবল সেটুকুই বর্ণনা করে যা তাদের পাঠে আছে। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কোনো কিছুর অনুমতি তারা দেয় না। একই পাতায় কাশানী এক অন্তর্মুখী ব্যাখ্যা দেন। তাঁর মতে অস্বীকারকারীরা আলোর জগৎ থেকে পর্দায় ঢাকা, দেহজ স্বভাবের অন্ধকারে বন্দি। তাদের শাস্তির মধ্যে আছে ভোগ আর কামনা থেকে বঞ্চিত হওয়ার আগুনও।"
          }
        ]
      },
      {
        "h": {
          "en": "Promise and Threat Together",
          "bn": "প্রতিশ্রুতি ও হুঁশিয়ারি একসঙ্গে"
        },
        "p": [
          {
            "en": "Why is the warning placed inside the good news, rather than in a sentence of its own? Al-Qurtubi answers with a remark about the whole Book: wal-Qur'an mu'zamuhu wa'd wa wa'id, and the greater part of the Qur'an is promise and threat. On his account, 17:9 and 17:10 are not an exception but a sample. The promise of a great reward and the threat of a painful punishment come in one breath because that is how the Qur'an speaks for most of its length.",
            "bn": "সতর্কবাণীটিকে আলাদা বাক্যে না রেখে সুসংবাদের ভেতরেই কেন রাখা হলো? কুরতুবী উত্তর দেন গোটা কিতাব নিয়ে একটি মন্তব্যে: ওয়াল কুরআনু মু'যামুহু ওয়া'দুন ওয়া ওয়া'ঈদ, আর কুরআনের বেশির ভাগই প্রতিশ্রুতি ও হুঁশিয়ারি। তাঁর হিসাবে ১৭:৯ ও ১৭:১০ ব্যতিক্রম নয়, বরং নমুনা। বিরাট পুরস্কারের প্রতিশ্রুতি আর যন্ত্রণাদায়ক শাস্তির হুঁশিয়ারি এক নিঃশ্বাসে আসে, কারণ কুরআনের বেশির ভাগ অংশ জুড়ে কথা বলার ধরনটাই এমন।"
          },
          {
            "en": "As-Sa'di explains what the pairing does. Fal-Qur'an mushtamil 'ala al-bisharah wal-nidharah: the Qur'an contains both good news and warning. And it mentions the causes by which each is reached: the good news is attained through faith and righteous deeds, and the warning is deserved through their opposite. On his reading the verse does more than announce two outcomes. It names what leads to each, so a reader can see which road his own deeds are on.",
            "bn": "এ জোড়া কী কাজ করে, সা'দী তা ব্যাখ্যা করেন। ফাল কুরআনু মুশতামিলুন 'আলাল বিশারাতি ওয়ান নিযারাহ: কুরআনে সুসংবাদও আছে, সতর্কবাণীও আছে। সঙ্গে কুরআন উল্লেখ করে, কোন কারণে কোনটা পাওয়া যায়। সুসংবাদ মেলে ঈমান ও নেক আমলের মাধ্যমে, আর সতর্কবাণীর যোগ্য হয় মানুষ তার উল্টো কাজে। তাঁর ব্যাখ্যায় আয়াতটি শুধু দুটি পরিণাম ঘোষণা করে না। কোনটার দিকে কী নিয়ে যায়, তাও জানিয়ে দেয়, যাতে পাঠক দেখতে পান তাঁর নিজের আমল কোন পথে চলছে।"
          },
          {
            "en": "Al-Qurtubi closes with a note on the verb of 17:9 on which, for him, both clauses hang: Hamza and al-Kisa'i read wa yabshuru, in the lighter form, and he says the reading has been mentioned already. Either way the verb is one of glad tidings. A reader who keeps only the reward has heard half of the sentence, and a reader who keeps only the threat has heard the other half. The verse sees to it that neither is heard alone.",
            "bn": "কুরতুবী শেষ করেন ১৭:৯-এর সেই ক্রিয়া নিয়ে একটি টীকায়, তাঁর পাঠে যার উপর দুই অংশই নির্ভর করে। হামযা ও কিসাঈ পড়েছেন ওয়া ইয়াবশুরু, হালকা রূপে। তিনি বলেন, এ পাঠের কথা আগেই বলা হয়েছে। যে রূপেই পড়া হোক, ক্রিয়াটি সুসংবাদেরই। যে পাঠক শুধু পুরস্কারটুকু মনে রাখেন, তিনি বাক্যের অর্ধেক শুনেছেন। যিনি শুধু হুঁশিয়ারিটুকু রাখেন, তিনি শুনেছেন বাকি অর্ধেক। আয়াতটি নিশ্চিত করে, কোনোটিই যেন একা শোনা না হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Haste, Then the Open Record",
          "bn": "তাড়াহুড়া, তারপর খোলা খাতা"
        },
        "p": [
          {
            "en": "The verses that follow turn to the human being. 17:11, man prays for evil as he prays for good and is ever hasty, has its own commentary and is only pointed to here. Then 17:13 and 17:14 speak of each person's deeds fastened to his neck and a record spread open on the Day of Resurrection: read your record, your own self suffices against you today. The arrival before the Lord that at-Tabari named is described there from the inside.",
            "bn": "পরের আয়াতগুলো দৃষ্টি ফেরায় মানুষের দিকে। ১৭:১১ বলে, মানুষ অকল্যাণের জন্য দোয়া করে যেভাবে কল্যাণের জন্য করে, আর মানুষ বড়ই তাড়াহুড়াপ্রবণ। সে আয়াতের ব্যাখ্যা তার নিজের জায়গায়, এখানে শুধু ইঙ্গিত দেওয়া হলো। তারপর ১৭:১৩ ও ১৭:১৪ আয়াত বলে, প্রত্যেকের আমল তার গলায় বেঁধে দেওয়া, আর কিয়ামতের দিন খোলা অবস্থায় তার সামনে আসবে আমলনামা: তোমার কিতাব পড়ো, আজ তোমার হিসাবের জন্য তুমি নিজেই যথেষ্ট। তাবারী রবের সামনে যে হাজির হওয়ার কথা বলেছিলেন, সেখানে তার বর্ণনা আসে ভেতর থেকে।"
          },
          {
            "en": "And 17:15 completes the frame: whoever is guided is guided for his own soul, whoever strays strays against it, no bearer of burdens bears another's, and We never punish until We have sent a messenger. Read beside it, 17:10 is part of the sending. The warning arrives in the Book before anything it warns of. None of the commentaries fetched for this verse attaches a hadith to it, so this article quotes none. Nor do they report any occasion of revelation for it.",
            "bn": "আর ১৭:১৫ আয়াত কাঠামোটা পূর্ণ করে: যে হেদায়েত পায় সে নিজের জন্যই পায়, যে পথ হারায় সে নিজের ক্ষতিতেই হারায়, কোনো বোঝা বহনকারী অন্যের বোঝা বহন করবে না, আর রাসূল না পাঠানো পর্যন্ত আমি শাস্তি দিই না। সে আয়াতের পাশে রাখলে দেখা যায়, ১৭:১০ নিজেই সেই পাঠানো বার্তার অংশ। যা নিয়ে সতর্ক করা হচ্ছে, তা ঘটার আগেই সতর্কবাণী কিতাবে পৌঁছে গেছে। এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এ প্রবন্ধে কোনো হাদীস উদ্ধৃত হয়নি। আয়াতটির কোনো শানে নুযূলও তারা উল্লেখ করেনি।"
          },
          {
            "en": "What the verse leaves with a believing reader is a test of his own belief, not a verdict on anyone else. At-Tabari's clause is the measure: those who do not believe in the return do not hold back from sin. Turned around, belief that one will arrive before one's Lord ought to show in the sins a person leaves. The good news and the warning are one sentence; the reader is asked to keep both, and to let the second stay his hand.",
            "bn": "ঈমানদার পাঠকের হাতে আয়াতটি রেখে যায় নিজের বিশ্বাসের একটি পরীক্ষা, অন্য কারও উপর রায় নয়। মাপকাঠি তাবারীর সেই বাক্যাংশ: যারা ফেরার দিনে বিশ্বাস করে না, তারা গুনাহ থেকে নিজেদের সামলায় না। কথাটা উল্টে দেখলে দাঁড়ায়: রবের সামনে হাজির হতে হবে, এ বিশ্বাস থাকলে তা চোখে পড়ার কথা সেই গুনাহগুলোতে, যা মানুষ ছেড়ে দেয়। সুসংবাদ আর সতর্কবাণী মিলে একটিই বাক্য। পাঠকের কাছে চাওয়া হয় দুটোকেই ধরে রাখতে, আর দ্বিতীয়টিকে দিয়ে নিজের হাত থামাতে।"
          }
        ]
      }
    ]
  },
  "17:13": {
    "sections": [
      {
        "h": {
          "en": "Every Neck, Every Deed",
          "bn": "প্রত্যেক গলা, প্রত্যেক আমল"
        },
        "p": [
          {
            "en": "Wa-kulla insanin alzamnahu ta'irahu fi 'unuqihi: and every human, We have fastened his ta'ir to his neck. The line opens on kull insan, every single person, with none set outside it. As-Sa'di reads the whole verse as a statement about the perfection of God's justice: what a person did of good and evil, Allah makes cling to him and lets it pass to no other. The scope is the point. This is not said of some condemned nation or a named wrongdoer; it is said of everyone who acts, the reader included.",
            "bn": "ওয়া কুল্লা ইনসানিন আলঝামনাহু তায়িরাহু ফী উনুকিহি: আর প্রত্যেক মানুষের তায়ির আমি তার গলায় বেঁধে দিয়েছি। আয়াতের শুরুই কুল্লা ইনসান, প্রত্যেকটি মানুষ, কেউ বাদ নেই। সাদীর মতে পুরো আয়াতটি আল্লাহর পরিপূর্ণ ন্যায়বিচারের কথা বলছে। মানুষ ভালো-মন্দ যা করেছে, আল্লাহ তা তার সঙ্গেই লাগিয়ে রাখেন, অন্য কারও ঘাড়ে যেতে দেন না। এই “প্রত্যেক” কথাটাই আসল। কথাটা কোনো ধ্বংসপ্রাপ্ত জাতি বা নাম-ধরা কোনো জালিমকে নিয়ে নয়। যে-ই আমল করে, কথাটা তাকে নিয়েই, আর পাঠক, আপনিও তার মধ্যে আছেন।"
          },
          {
            "en": "From that one image al-Muyassar and as-Sa'di both draw the same rule, and draw it in both directions: a person is not called to account for anyone else's deed, and no one else is called to account for his. Your record is yours coming and going. Nothing you carry was earned by another, and nothing you did quietly attaches to a name that is not yours. Later in the same surah, 17:15, says it flatly, that no bearer of burdens bears the burden of another.",
            "bn": "এই একটি ছবি থেকে মুয়াসসার আর সাদী দুজনেই একই নিয়ম বের করেন, আর নিয়মটা দুই দিকেই খাটে। একজনের আমলের জন্য আরেকজনকে জবাবদিহি করতে হবে না, আবার তার আমলের জন্যও অন্য কাউকে ধরা হবে না। আপনার আমলনামা সব দিক থেকেই শুধু আপনার। আপনি যা বয়ে বেড়াচ্ছেন, তা অন্য কেউ কামাই করেনি। আর আপনি গোপনে যা করেছেন, তা অন্যের নামে লেখা হবে না। এই সূরারই একটু পরে ১৭:১৫ আয়াত সোজাসুজি বলে দেয়: কোনো বোঝা বহনকারী অন্যের বোঝা বহন করবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Taken from Birds",
          "bn": "পাখি থেকে নেওয়া এক শব্দ"
        },
        "p": [
          {
            "en": "The word ta'ir has a history that at-Tabari opens up. Fastening his ta'ir to his neck, he says, is a figure drawn from what the Arabs used to take as good or bad omen from the flights of birds, the ones that crossed from the right and the ones that crossed from the left. Al-Baghawi says the same in the same terms, sawanih and bawarih, the bird that runs before you and the bird that cuts across. A man loosed a bird and let its direction decide whether he travelled or stayed.",
            "bn": "তায়ির শব্দের পেছনে একটা ইতিহাস আছে, তাবারী সেটা খুলে বলেন। তাঁর মতে, গলায় তায়ির বেঁধে দেওয়া একটা উপমা। আরবরা পাখির ওড়া দেখে শুভ-অশুভ লক্ষণ ধরত: কোন পাখি ডান দিক দিয়ে উড়ে গেল, কোনটা বাঁ দিক দিয়ে। উপমাটা সেখান থেকেই নেওয়া। বাগাভীও প্রায় একই ভাষায় বলেন: সাওয়ানিহ আর বাওয়ারিহ, যে পাখি সামনে দিয়ে ছুটে যায় আর যে পাখি আড়াআড়ি পার হয়। লোকে একটা পাখি উড়িয়ে দিত, আর সেটা কোন দিকে গেল তা দেখে ঠিক করত সফরে বের হবে, নাকি ঘরে থাকবে।"
          },
          {
            "en": "The Qur'an keeps the very word and moves where it points. Your ta'ir is not a bird overhead; it is fastened to you, decreed and made of your own doing, whether an ill one that drives to the Fire or a happy one that leads to gardens, as at-Tabari puts the two ends. Ibn Abbas, whom he cites, says plainly that the ta'ir is a person's deed, and adds that the word runs through many things, one of them the very superstition people work against one another. The omen you feared is relocated: it was never in the sky, it is in your record.",
            "bn": "কুরআন শব্দটা রেখে দেয়, কিন্তু তার ইশারা বদলে দেয়। আপনার তায়ির মাথার ওপরে উড়ে যাওয়া কোনো পাখি নয়। তা আপনার সঙ্গেই বাঁধা, তাকদিরে লেখা, আর আপনার নিজের আমল দিয়ে গড়া। তাবারী এর দুই পরিণতির কথা বলেন: হয় অশুভ, যা জাহান্নামের দিকে টেনে নেয়, নয়তো শুভ, যা জান্নাতে পৌঁছে দেয়। তিনি ইবন আব্বাসের কথা উদ্ধৃত করেন। ইবন আব্বাস সোজা বলেন, তায়ির মানে মানুষের আমল। তিনি আরও বলেন, শব্দটা অনেক অর্থে চলে, তার একটা হলো সেই কুসংস্কার, যা দিয়ে মানুষ একে অন্যের বিরুদ্ধে অশুভ লক্ষণ টানে। যে লক্ষণকে আপনি ভয় পেতেন, তার ঠিকানাই বদলে গেছে। তা কখনো আকাশে ছিল না, আছে আপনার আমলনামায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Deed, Fate, or Share",
          "bn": "আমল, ভাগ্য, নাকি হিস্যা"
        },
        "p": [
          {
            "en": "On the plainest reading the ta'ir is simply a person's deeds. Ibn Kathir defines it as what flew off him of his doing, and reports it from Ibn Abbas, Mujahid and others: good deeds and bad, which he will be made to own and be repaid for. At-Tabari stacks the same chains, Ibn Abbas, Mujahid, Qatadah, each returning the one gloss, 'amaluhu, his deed, clinging to him wherever he goes and moving wherever he moves. The word that once named a bird now names the trail a life leaves.",
            "bn": "সবচেয়ে সোজা অর্থে তায়ির মানে মানুষের আমল। ইবন কাসীর এর সংজ্ঞা দেন: মানুষের কাজ থেকে যা উড়ে বেরিয়েছে। তিনি এ অর্থ বর্ণনা করেন ইবন আব্বাস, মুজাহিদ ও অন্যদের সূত্রে: ভালো আর মন্দ আমল, যা মানুষকে নিজের বলে মেনে নিতে হবে, আর যার প্রতিদান সে পাবে। তাবারী একই রকম অনেক সূত্র পরপর আনেন, ইবন আব্বাস, মুজাহিদ, কাতাদা। সবাই একই ব্যাখ্যায় ফেরেন: আমালুহু, তার আমল। সে যেখানে যায়, আমল তার সঙ্গে লেগে থাকে, যেখানে সরে, আমলও সঙ্গে সরে। যে শব্দ একসময় পাখির নাম ছিল, তা এখন একটি জীবনের রেখে যাওয়া চিহ্নের নাম।"
          },
          {
            "en": "Others widen it. Mujahid, in al-Qurtubi, joins to the deed a person's rizq, his allotted provision, and elsewhere reports that no child is born but with a slip on its neck marked wretched or blessed. Al-Hasan reads it as one's wretchedness and happiness and what flew to him of the decree. Al-Baghawi gathers a second line entirely: Abu 'Ubaydah and al-Qutaybi take ta'ir as a person's share, his lot, from the Arab phrase his arrow flew, meaning his portion came up. Deed, destiny, provision, portion, the readings press close without merging.",
            "bn": "কেউ কেউ অর্থটা আরও বড় করে দেখেন। কুরতুবীর বর্ণনায় মুজাহিদ আমলের সঙ্গে যোগ করেন মানুষের রিযিক, অর্থাৎ তার জন্য বরাদ্দ জীবিকা। অন্য জায়গায় তিনি বর্ণনা করেন, প্রতিটি শিশু জন্মায় গলায় একটি চিরকুট নিয়ে, তাতে লেখা থাকে সে হতভাগা না সৌভাগ্যবান। হাসানের মতে তায়ির মানে মানুষের দুর্ভাগ্য আর সৌভাগ্য, আর তাকদির থেকে তার ভাগে যা উড়ে এসেছে। বাগাভী একেবারে আলাদা আরেকটি মত আনেন। আবু উবাইদা আর কুতাইবী তায়িরকে ধরেন মানুষের ভাগ বা হিস্যা হিসেবে। এটা আরবদের একটি কথা থেকে নেওয়া: তার তীর উড়ল, মানে তার ভাগ উঠল। আমল, তাকদির, রিযিক, হিস্যা: অর্থগুলো একে অন্যের খুব কাছাকাছি, তবু এক হয়ে যায় না।"
          },
          {
            "en": "At-Tabari does not leave the two sides even. He judges the interpreters' reading the stronger, that the ta'ir is the fate a person comes to by his own deed, and says one may not overstep in the Qur'an's meaning what they held. Yet he grants that the share reading has a face, and that if it means one's share of deed and of misery or happiness, it does not fall far from theirs. He keeps the difference on the page rather than erasing it, which is why it can be reported here as a difference at all.",
            "bn": "তাবারী দুই মতকে সমান পাল্লায় রাখেন না। তাঁর রায়ে মুফাসসিরদের ব্যাখ্যাই বেশি মজবুত: তায়ির হলো সেই পরিণতি, নিজের আমলের কারণে মানুষ যেখানে গিয়ে পৌঁছায়। তিনি আরও বলেন, কুরআনের অর্থ করতে গিয়ে তাঁদের মতের সীমা ছাড়িয়ে যাওয়া চলে না। তবু তিনি মানেন, হিস্যার ব্যাখ্যারও একটা দিক আছে। হিস্যা বলতে যদি আমলের ভাগ আর দুর্ভাগ্য বা সৌভাগ্যের ভাগ বোঝানো হয়, তাহলে তা তাঁদের মত থেকে বেশি দূরে নয়। তিনি মতভেদটা মুছে না দিয়ে লিখে রেখেছেন। সে কারণেই আজ এখানে একে মতভেদ হিসেবে তুলে ধরা যাচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Neck",
          "bn": "গলাই কেন"
        },
        "p": [
          {
            "en": "The deed could have been fastened anywhere; the verse chooses fi 'unuqihi, on his neck. Al-Zajjaj, in al-Qurtubi, says the neck is named to express luzum, the clinging of a thing that will not come off, the way a collar clings to a neck. At-Tabari explains that the neck is where marks and necklaces and yokes are worn, whatever adorns a person or disgraces him, and that Arab speech pins clinging things to the neck the way it pins a body's crimes to the hand, saying by what his hands earned even when it was the tongue that did the harm.",
            "bn": "আমল তো যেকোনো জায়গায় বাঁধা যেত, কিন্তু আয়াত বেছে নিয়েছে ফী উনুকিহি, তার গলায়। কুরতুবীর বর্ণনায় যাজ্জাজ বলেন, গলার কথা এসেছে লুযুম বোঝাতে, মানে এমনভাবে লেগে থাকা যে আর খোলে না, যেমন বেড়ি গলায় এঁটে থাকে। তাবারী বুঝিয়ে বলেন, গলাতেই মানুষ চিহ্ন, হার আর জোয়াল পরে, যা তাকে সাজায় বা লজ্জায় ফেলে। আরবরা কথায় লেগে থাকা জিনিসকে গলার সঙ্গে জুড়ে দেয়, ঠিক যেমন শরীরের অপরাধকে জুড়ে দেয় হাতের সঙ্গে। তাই বলে, তার হাত যা কামিয়েছে, অথচ ক্ষতিটা হয়তো করেছিল জিভ।"
          },
          {
            "en": "Ibn Kathir gives the plainest reason of all. The neck is singled out, he says, because it is a part of the body that has no double, and once a person is held by it he has no escape. That is the force of the image. A load on the back can be set down and a thing in the hand let go, but what is bound at the throat travels with the person, un-droppable, for as long as he lives and beyond. The deed is not near you; it is on you.",
            "bn": "সবচেয়ে সোজা কারণটা দেন ইবন কাসীর। গলাকেই আলাদা করে বলা হয়েছে, তিনি বলেন, কারণ এ দেহের এমন এক অঙ্গ যার জোড়া নেই, আর একবার একে ধরা হলে মানুষের আর পালানোর পথ থাকে না। ছবিটার জোর এখানেই। পিঠের বোঝা নামানো যায়, হাতের জিনিস ছেড়ে দেওয়া যায়, কিন্তু গলায় বাঁধা জিনিস মানুষের সঙ্গেই চলে, খোলা যায় না, যতদিন সে বাঁচে ততদিন, তারপরও। আমল আপনার কাছে নয়, আমল আপনার গায়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Contagion, No Omen",
          "bn": "নেই সংক্রমণ, নেই কুলক্ষণ"
        },
        "p": [
          {
            "en": "Because the word came from the omen-culture, the sound tradition on it is the report that takes the omen apart. Al-Bukhari records, from Abu Hurayrah, that the Prophet (peace be upon him) said, \"There is no 'adwa (contagion of itself), nor tiyarah (evil omen), nor hamah, nor safar\" (Sahih al-Bukhari 5757, sound by its place in the collection). This report does not name the verse; it is set beside it here because it clears the very ground the word ta'ir grew in. A bird's flight decides nothing.",
            "bn": "শব্দটা যেহেতু কুলক্ষণ মানার সংস্কৃতি থেকে এসেছে, এ বিষয়ে সহীহ হাদিসটি ঠিক সেই কুলক্ষণকেই ভেঙে দেয়। বুখারী আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন, আদওয়া (নিজে নিজে রোগ ছড়ানো) বলে কিছু নেই, তিয়ারা (কুলক্ষণ) বলে কিছু নেই, হামা নেই, সফরও নেই (সহীহ বুখারী ৫৭৫৭, সহীহ বুখারীতে থাকায় বিশুদ্ধ)। এই হাদিসে আয়াতের উল্লেখ নেই। তবু আমরা একে আয়াতের পাশে রেখেছি, কারণ তায়ির শব্দটি যে মাটিতে জন্মেছিল, এই হাদিস সেই মাটিই সাফ করে দেয়। পাখির ওড়া কিছুই ঠিক করে না।"
          },
          {
            "en": "There is also a narration that joins the two of them directly. At-Tabari reports, through Qatadah from Jabir, the Prophet (peace be upon him) setting \"no contagion and no evil omen\" against the words of this very verse; Ibn Kathir cites Ahmad's wording, \"the ta'ir of every person is on his neck,\" where the sub-narrator Ibn Lahi'ah glossed ta'ir as tiyarah, and Ibn Kathir calls that gloss gharib jiddan, very strange. The texts consulted give these chains no explicit grade, and Ibn Lahi'ah is a known weak link, so the graded wording above is what carries the point, not this attachment.",
            "bn": "আরেকটি বর্ণনা দুটিকে সরাসরি জুড়ে দেয়। তাবারী কাতাদা থেকে জাবির (রাঃ)-এর সূত্রে বর্ণনা করেন, নবী ﷺ সংক্রমণ নেই, কুলক্ষণ নেই কথাটি এই আয়াতেরই শব্দের পাশাপাশি বলেছেন। ইবন কাসীর আহমাদের বর্ণনার ভাষা উদ্ধৃত করেন: প্রত্যেক মানুষের তায়ির তার গলায়। সেখানে নিচের স্তরের বর্ণনাকারী ইবন লাহীআ তায়িরের অর্থ করেছেন তিয়ারা, আর ইবন কাসীর এই ব্যাখ্যাকে বলেন গারীব জিদ্দান, খুবই অদ্ভুত। আমাদের হাতে থাকা গ্রন্থগুলো এই সনদগুলোর কোনো স্পষ্ট মান উল্লেখ করেনি, আর ইবন লাহীআ সুপরিচিত দুর্বল বর্ণনাকারী। তাই মূল কথাটা দাঁড়িয়ে আছে ওপরের সহীহ হাদিসের ওপর, এই বাড়তি সংযোগের ওপর নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Record Spread Open",
          "bn": "খোলা এক আমলনামা"
        },
        "p": [
          {
            "en": "The verse turns from the deed on the neck to the deed on the page: wa-nukhrij lahu yawma l-qiyamati kitaban yalqahu manshuran, and We will bring out for him on the Day of Resurrection a record he will meet spread open. Ibn Kathir reads it as the gathering of all a person's deeds into a single book, handed to him that Day, in the right hand if he is among the blessed or the left if among the wretched. At-Tabari says it more simply still: We bring that very deed out as a book.",
            "bn": "এবার আয়াত গলার আমল থেকে পাতার আমলের দিকে যায়: ওয়া নুখরিজু লাহু ইয়াওমাল কিয়ামাতি কিতাবান ইয়ালকাহু মানশুরা, আর কিয়ামতের দিন আমি তার জন্য বের করব এক কিতাব, যা সে খোলা অবস্থায় পাবে। ইবন কাসীরের ব্যাখ্যায়, মানুষের সব আমল একটি কিতাবে জমা করা হবে, আর সেদিন তা তার হাতে দেওয়া হবে: সৌভাগ্যবান হলে ডান হাতে, হতভাগা হলে বাঁ হাতে। তাবারী আরও সহজ করে বলেন: সেই আমলটাকেই আমি কিতাব বানিয়ে বের করব।"
          },
          {
            "en": "The word manshuran, spread open, does its own work. Al-Qurtubi reads the openness as a hastening, so that the good news for a good deed and the reproach for a bad deed reach a person without delay, nothing kept folded away from him. Ibn Kathir adds that open means legible to him and to others, holding all he did from the first of his life to the last. And Ma'arif al-Qur'an relays from Qatadah the mercy inside the terror of it: on that Day even a person who never learned to read will read his own book.",
            "bn": "মানশুরা, অর্থাৎ খোলা, এই শব্দটিরও আলাদা একটা ভূমিকা আছে। কুরতুবীর মতে, খোলা থাকা মানে দেরি না হওয়া। ভালো কাজের সুসংবাদ আর মন্দ কাজের তিরস্কার কোনো দেরি ছাড়াই মানুষের কাছে পৌঁছে যাবে, কিছুই ভাঁজ করে তার কাছ থেকে লুকিয়ে রাখা হবে না। ইবন কাসীর যোগ করেন, খোলা মানে সে নিজে যেমন পড়তে পারবে, অন্যরাও পারবে। জীবনের শুরু থেকে শেষ পর্যন্ত যা করেছে, সবই তাতে থাকবে। আর মাআরিফুল কুরআন কাতাদা থেকে এই ভয়ের মধ্যেও লুকানো একটি রহমতের কথা জানায়: যে কখনো পড়তে শেখেনি, সেদিন সেও নিজের কিতাব পড়তে পারবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Written While You Live",
          "bn": "বেঁচে থাকতেই লেখা"
        },
        "p": [
          {
            "en": "The commentators trace the book across a lifetime. Al-Baghawi relays reports that when a servant's term ends the angel is ordered to fold the sheet, and it is not spread again until the Day of Resurrection. Abu Sawwar al-'Adawi, quoted by al-Qurtubi, drew the whole shape in a breath: they are two unrollings and a folding. While you live, son of Adam, your sheet lies open, so write in it what you will; when you die it is rolled up; and when you are raised it is unrolled again.",
            "bn": "মুফাসসিররা দেখান, এই কিতাব গোটা জীবন ধরে লেখা হতে থাকে। বাগাভী বর্ণনা আনেন, বান্দার আয়ু ফুরালে ফেরেশতাকে পাতা গুটিয়ে নিতে আদেশ করা হয়, আর কিয়ামতের আগে তা আর খোলা হয় না। কুরতুবী আবু সাওয়ার আল-আদাবীর কথা উদ্ধৃত করেন, যিনি পুরো ছবিটা এক নিঃশ্বাসে বলে দিয়েছেন: দুই বার খোলা আর এক বার গোটানো। হে আদম-সন্তান, যতদিন তুমি বেঁচে আছ, তোমার পাতা খোলা, তাতে যা ইচ্ছা লেখো। মরলে তা গুটিয়ে রাখা হয়, আর যখন তোমাকে আবার ওঠানো হবে, তখন তা আবার খোলা হবে।"
          },
          {
            "en": "Al-Hasan al-Basri, whom Ibn Kathir preserves at length, said it to the human being directly: your sheet is laid out for you, and two noble angels are set on you, one on the right recording good, one on the left recording bad; so do what you will, little or much, until you die; then your book is folded and tied to your neck with you in the grave; then you come out on the Day of Resurrection and find it spread open. What is done now is what will be read then, and it is being written now.",
            "bn": "ইবন কাসীর হাসান বসরীর একটি কথা বিস্তারিত উদ্ধৃত করেছেন। তিনি মানুষকে সরাসরি সম্বোধন করে বলেছেন: তোমার পাতা তোমার সামনে বিছানো। তোমার ওপর নিযুক্ত আছেন দুই সম্মানিত ফেরেশতা, ডানের জন ভালো লেখেন, বাঁয়ের জন মন্দ। তাই যা ইচ্ছা করো, অল্প হোক বা বেশি, মৃত্যু পর্যন্ত। তারপর তোমার কিতাব গুটিয়ে কবরে তোমার গলায় বেঁধে দেওয়া হবে। তারপর কিয়ামতের দিন তুমি বেরিয়ে এসে তা খোলা অবস্থায় পাবে। এখন যা করা হচ্ছে, তখন সেটাই পড়া হবে, আর তা লেখা হচ্ছে এখনই।"
          }
        ]
      },
      {
        "h": {
          "en": "Carrying It Today",
          "bn": "আজই তা বয়ে চলা"
        },
        "p": [
          {
            "en": "Put the readings together and the verse cuts the same way for every person. The thing that decides you is not an omen crossing your path, nor a burden handed to you from outside, nor anything a neighbour did; it grows from your own doing and clings like a collar you cannot slip. This is said of the whole of humankind, not of any group to be pointed at. No sign in the sky bends a life. What a person ties to his own neck does, and each of us is tying something there in ordinary hours.",
            "bn": "সব ব্যাখ্যা একসঙ্গে রাখলে দেখা যায়, আয়াতটি প্রত্যেক মানুষের জন্য একই কথা বলে। আপনার পরিণতি ঠিক করে না পথের ওপর দিয়ে উড়ে যাওয়া কোনো লক্ষণ, বাইরে থেকে চাপিয়ে দেওয়া কোনো বোঝা, কিংবা প্রতিবেশীর কোনো কাজ। তা গড়ে ওঠে আপনার নিজের আমল থেকে, আর গলার বেড়ির মতো লেগে থাকে, খুলে ফেলা যায় না। কথাটা গোটা মানবজাতির জন্য, আঙুল তুলে দেখানোর মতো কোনো বিশেষ দলের জন্য নয়। আকাশের কোনো লক্ষণ জীবনের মোড় ঘোরায় না। ঘোরায় সেই জিনিস, যা মানুষ নিজের গলায় বাঁধে। আর আমরা প্রত্যেকে সাধারণ দিনের সাধারণ সময়েই সেখানে কিছু না কিছু বেঁধে চলেছি।"
          },
          {
            "en": "The sheet is still open, and it is being filled in these plain hours, not on some far Day. The folding and the reading come later. In the very next verse, 17:14, the book is placed in the hand with the words Read your record, you suffice today as your own reckoner, and that summons is its own beat, best met when it arrives. For now the verse asks only the earlier thing: to know the record is being made today, tied close and un-droppable, and to weigh with care what goes onto it.",
            "bn": "পাতা এখনো খোলা, আর তা ভরে উঠছে এই সাদামাটা সময়েই, দূরের কোনো দিনে নয়। গুটিয়ে রাখা আর পড়ে শোনানো আসবে পরে। ঠিক পরের আয়াতে, ১৭:১৪, কিতাব হাতে দিয়ে বলা হয়: পড়ো তোমার আমলনামা, আজ নিজের হিসাব নেওয়ার জন্য তুমিই যথেষ্ট। সেই ডাকের কথা ভাবার সময় আসবে, যখন সেই আয়াত সামনে আসবে। আপাতত এই আয়াত শুধু আগের কাজটুকু চায়: জেনে রাখা যে আমলনামা আজই লেখা হচ্ছে, গলায় শক্ত করে বাঁধা, খুলে ফেলার উপায় নেই। আর তাতে কী উঠছে, তা যত্ন করে মেপে দেখা।"
          }
        ]
      }
    ]
  },
  "17:17": {
    "sections": [
      {
        "h": {
          "en": "A Count No One Finishes",
          "bn": "যে গোনা কখনো শেষ হয় না"
        },
        "p": [
          {
            "en": "Wa kam ahlakna mina l-quruni min ba'di Nuh: and how many generations have We destroyed after Nuh (AS). Al-Qurtubi notes that kam stands in the place of an accusative, governed by ahlakna, and he glosses the clause as: how many a people who disbelieved had ruin come down on them. The Muyassar renders kam simply as many: many are the nations that denied their messengers whom We destroyed after Allah's Prophet Nuh. The question hands the listener a number too large to say.",
            "bn": "ওয়া কাম আহলাকনা মিনাল কুরূনি মিম বা'দি নূহ: নূহ (আঃ)-এর পর কত প্রজন্মকেই না আমি ধ্বংস করেছি! কুরতুবী জানান, এখানে কাম শব্দটি আহলাকনা ক্রিয়ার কর্ম হিসেবে নসবের স্থানে বসেছে। অর্থটা তিনি খুলে বলেন এভাবে: কুফরি করেছে এমন কত জাতির উপরই না সর্বনাশ নেমে এসেছে। মুয়াসসার কাম-কে সোজা 'অনেক' অর্থে নেয়: আল্লাহর নবী নূহ (আঃ)-এর পর রাসূলদের অস্বীকারকারী অনেক জাতিকে আমি ধ্বংস করেছি। শ্রোতার হাতে এমন এক সংখ্যা তুলে দেওয়া হচ্ছে, যা মুখে বলে শেষ করা যায় না।"
          },
          {
            "en": "Verse 17:15 has just said that no bearer of burdens carries another's burden, and that Allah never punishes until He has sent a messenger. At-Tabari draws the line from that verse to this one. Allah is saying, in his paraphrase: turn back to obedience to your Lord, for We have sent you a messenger to alert you to Our proofs and wake you from your heedlessness; We would not punish a people until We had sent them one, and you persist in your defiance.",
            "bn": "ঠিক আগে ১৭:১৫ বলেছে, কেউ অন্যের বোঝা বইবে না, আর রাসূল না পাঠিয়ে আল্লাহ কখনো শাস্তি দেন না। তাবারী সেই আয়াত থেকে এ আয়াত পর্যন্ত একটা রেখা টানেন। তাঁর ব্যাখ্যায় আল্লাহ যেন বলছেন: তোমাদের রবের আনুগত্যে ফিরে এসো। আমি তোমাদের কাছে রাসূল পাঠিয়েছি, যিনি আমার প্রমাণগুলোর দিকে তোমাদের সজাগ করেন আর গাফিলতি থেকে জাগিয়ে তোলেন। রাসূল না পাঠিয়ে আমি কোনো জাতিকে শাস্তি দিই না, অথচ তোমরা নাফরমানিতেই অটল।"
          },
          {
            "en": "Between the two stands 17:16, on a town whose affluent are commanded and then defy; Ma'arif al-Qur'an, which treats the two verses together, explains that they were first commanded through the prophets to believe and obey, and it records other readings of amarna, among them 'We multiplied'. That debate belongs to its own verse. Here the Qur'an widens the frame, from one town to the long line of towns, and from what was done to them to the One who saw it.",
            "bn": "মাঝখানে আছে ১৭:১৬, এমন এক জনপদের কথা যার বিত্তশালীদের আদেশ দেওয়া হয়, আর তারা নাফরমানি করে। মাআরিফুল কুরআন আয়াত দুটি একসঙ্গে আলোচনা করে, আর ব্যাখ্যা দেয় যে নবীদের মাধ্যমে আগে তাদের ঈমান ও আনুগত্যের আদেশ দেওয়া হয়েছিল। আমারনা শব্দের অন্য কিরাআতও সেখানে আছে, তার একটির অর্থ 'আমি সংখ্যায় বাড়িয়ে দিই'। সে বিতর্ক ওই আয়াতেরই বিষয়। এখানে কুরআন দৃষ্টি প্রসারিত করে। এক জনপদ থেকে জনপদের দীর্ঘ সারিতে, আর তাদের সঙ্গে কী ঘটেছিল তা থেকে তাঁর দিকে, যিনি সবটা দেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "People Joined by Their Age",
          "bn": "এক যুগে গাঁথা মানুষ"
        },
        "p": [
          {
            "en": "What is a qarn? Al-Qurtubi's first answer is: a nation of people, plural qurun. He quotes a poet: when the qarn you lived among has gone, and you are left behind in another qarn, you are a stranger. Every people in its era is a qarn, he says, the word taken from iqtiran, being joined: a world of people joined one to another. He adds that the root sense of qarn is something that rises up, like the horn of an animal that has one.",
            "bn": "কারন কী? কুরতুবীর প্রথম উত্তর: মানুষের একটি জাতি, বহুবচনে কুরূন। তিনি এক কবির পঙ্‌ক্তি উদ্ধৃত করেন: যে কারনের মাঝে তুমি ছিলে তারা চলে গেলে, আর তুমি রয়ে গেলে আরেক কারনে, তখন তুমি পরদেশি। তাঁর কথায়, নিজের যুগে প্রতিটি জনগোষ্ঠীই এক কারন। শব্দটি এসেছে ইকতিরান থেকে, মানে জুড়ে থাকা। এক যুগের মানুষ একে অপরের সঙ্গে জোড়া লাগানো এক জগৎ। তিনি আরও বলেন, কারন শব্দের মূল অর্থ উঁচু হয়ে ওঠা কিছু, যেমন শিংওয়ালা প্রাণীর শিং।"
          },
          {
            "en": "He supports this sense with the Prophet's saying khayru n-nasi qarni, my qarn is the best of people, glossing qarni as my Companions, and calls it the soundest of what has been said on the word. Al-Bukhari records it, number 2652, from 'Abdullah: the Prophet ﷺ said, \"The best of people are my generation, then those who follow them, then those who follow them. Then there will come peoples in whom the testimony of one of them runs ahead of his oath, and his oath ahead of his testimony.\"",
            "bn": "এ অর্থের পক্ষে তিনি নবী ﷺ-এর বাণী আনেন: খাইরুন নাসি কারনী, মানুষের মধ্যে শ্রেষ্ঠ আমার কারন। কারনী বলতে তিনি সাহাবিদের বোঝান, আর বলেন, শব্দটির ব্যাপারে যত কথা বলা হয়েছে তার মধ্যে এটিই সবচেয়ে বিশুদ্ধ। বুখারী হাদিসটি বর্ণনা করেছেন, নম্বর ২৬৫২, আবদুল্লাহ (রাঃ) থেকে। নবী ﷺ বলেছেন: \"মানুষের মধ্যে শ্রেষ্ঠ আমার প্রজন্ম, তারপর যারা তাদের পরে আসবে, তারপর যারা তাদের পরে আসবে। এরপর এমন সব লোক আসবে, যাদের একজনের সাক্ষ্য তার কসমের আগে চলে যাবে, আর কসম চলে যাবে সাক্ষ্যের আগে।\""
          },
          {
            "en": "Ibrahim, one of its narrators, adds that they used to be beaten for swearing by testimony and covenant. The hadith is in al-Bukhari's Sahih. It is not about this verse, and al-Qurtubi uses it only for what the word qarn means. On that reading the qurun of 17:17 are peoples, each bound together by its time, and the verse counts them as wholes: not so many individuals who died, but whole worlds of people that ended.",
            "bn": "বর্ণনাকারীদের একজন ইবরাহীম যোগ করেন, সাক্ষ্য আর অঙ্গীকারের নামে কসম খাওয়ার জন্য তাঁদের মারধর করা হতো। হাদিসটি সহীহ বুখারীতে আছে। তবে এর বিষয় এ আয়াত নয়। কুরতুবী একে আনেন শুধু কারন শব্দের অর্থ বোঝাতে। সে অর্থে ১৭:১৭-এর কুরূন হলো একেকটি জনগোষ্ঠী, নিজ নিজ সময় যাদের এক সুতোয় বেঁধে রেখেছিল। আয়াত তাদের গোনে গোটা হিসেবে। মারা যাওয়া কিছু মানুষ নয়, শেষ হয়ে যাওয়া আস্ত এক একটি জগৎ।"
          }
        ]
      },
      {
        "h": {
          "en": "Counting a Qarn in Years",
          "bn": "বছরের হিসাবে এক কারন"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives a second view: that a word is understood, people of a qarn, as in wa-s'ali l-qaryah, ask the town, in 12:82. On this view a qarn is a span of time, and he lists sixty years, seventy, eighty and a hundred. Most of the hadith scholars, he says, hold that it is a hundred, arguing from the Prophet's words to 'Abd Allah ibn Busr, you will live a qarn, after which he lived a hundred years; al-Qurtubi says an-Nahhas mentioned this.",
            "bn": "কুরতুবী দ্বিতীয় একটি মতও দেন। এখানে একটি শব্দ উহ্য আছে: কারনের লোকেরা, যেমন ১২:৮২-এ ওয়াসআলিল কারইয়াহ, জনপদকে জিজ্ঞেস করো, মানে জনপদের লোকদের। এ মতে কারন হলো সময়ের এক পরিমাপ। তিনি কয়েকটি মত গোনান: ৬০ বছর, ৭০, ৮০, আর ১০০। তাঁর কথায়, বেশির ভাগ মুহাদ্দিস ১০০ বছরের পক্ষে। দলিল হিসেবে তাঁরা আনেন আবদুল্লাহ ইবন বুসর (রাঃ)-কে বলা নবী ﷺ-এর কথা: তুমি এক কারন বাঁচবে। এরপর তিনি ১০০ বছর বেঁচেছিলেন। কুরতুবী জানান, এটি নাহহাস উল্লেখ করেছেন।"
          },
          {
            "en": "At-Tabari records that the span of a qarn is disputed. He gives 120 years from 'Abd Allah ibn Abi Awfa, who adds that the Prophet ﷺ was sent at the start of a qarn. He gives a hundred through the same Ibn Busr report, in which the Prophet ﷺ put his hand on the boy's head and said he would live a qarn; asked how long a qarn is, he answered, a hundred years. And he gives forty through Ibn Sirin. Al-Baghawi lists the same spans, and adds eighty from al-Kalbi.",
            "bn": "তাবারী জানান, কারনের মেয়াদ নিয়ে মতভেদ আছে। আবদুল্লাহ ইবন আবী আওফা (রাঃ) থেকে তিনি আনেন ১২০ বছরের মত। ইবন আবী আওফা (রাঃ) এ-ও বলেন যে নবী ﷺ প্রেরিত হয়েছিলেন এক কারনের শুরুতে। ১০০ বছরের মতটি তাবারী আনেন সেই ইবন বুসর (রাঃ)-এর বর্ণনা দিয়ে। নবী ﷺ বালকটির মাথায় হাত রেখে বলেছিলেন, সে এক কারন বাঁচবে। জিজ্ঞেস করা হলো, কারন কত দিনের? তিনি বললেন, ১০০ বছর। আর ৪০ বছরের মতটি তিনি আনেন ইবন সীরীনের সূত্রে। বাগাভীও একই মেয়াদগুলোর কথা বলেন, সঙ্গে কালবী থেকে ৮০ বছরের মত জুড়ে দেন।"
          },
          {
            "en": "What is the status of these reports? None is graded in the texts fetched. At-Tabari gives chains; al-Baghawi introduces the Ibn Busr report with ruwiya, it is reported; and at-Tabari's chain for forty years names no Companion between Ibn Sirin and the Prophet ﷺ. A grading for any of them could not be confirmed here, and at-Tabari himself lists the views without choosing. So the article builds nothing on a figure. The verse's point is how many they were, not how long.",
            "bn": "বর্ণনাগুলোর মান কেমন? যে তাফসীরগুলো সংগ্রহ করা হয়েছে, তার কোথাও এদের কোনোটির মান নির্ণয় করা হয়নি। তাবারী সনদ দিয়েছেন। বাগাভী ইবন বুসর (রাঃ)-এর বর্ণনাটি আনেন 'রুউইয়া', অর্থাৎ 'বর্ণিত আছে' বলে। আর ৪০ বছরের মতের জন্য তাবারীর সনদে ইবন সীরীন ও নবী ﷺ-এর মাঝে কোনো সাহাবির নাম নেই। এদের কোনোটির মান এখানে নিশ্চিত করা যায়নি, আর তাবারী নিজেও কোনো মত বেছে না নিয়ে শুধু তালিকা দিয়েছেন। তাই এ লেখা কোনো সংখ্যার উপর কিছু দাঁড় করায় না। আয়াতের জোর তারা কতজন ছিল তাতে, কত দিন ছিল তাতে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Line Starts at Nuh",
          "bn": "গণনা কেন নূহ (আঃ) থেকে"
        },
        "p": [
          {
            "en": "Why after Nuh (AS), and not after Adam (AS)? Ibn Kathir reads the phrase as evidence: it indicates that the generations between Adam and Nuh were on Islam, as Ibn 'Abbas said, between Adam and Nuh there were ten qurun, all of them on Islam. Ibn Kathir relays this from Ibn 'Abbas without a chain in the text fetched, and no grading accompanies it. It is a Companion's statement, not a saying of the Prophet ﷺ, and among the commentators fetched for this verse only Ibn Kathir draws this inference.",
            "bn": "নূহ (আঃ)-এর পরে কেন, আদম (আঃ)-এর পরে নয় কেন? ইবন কাসীর শব্দবন্ধটিকে একটি ইঙ্গিত হিসেবে পড়েন। এ থেকে বোঝা যায়, আদম (আঃ) ও নূহ (আঃ)-এর মাঝের প্রজন্মগুলো ইসলামের উপর ছিল। যেমন ইবন আব্বাস (রাঃ) বলেছেন: আদম ও নূহের মাঝে ১০টি কারন ছিল, তাদের সবাই ছিল ইসলামের উপর। সংগৃহীত পাঠে ইবন কাসীর কথাটি ইবন আব্বাস (রাঃ) থেকে সনদ ছাড়াই আনেন, সঙ্গে কোনো মানও দেওয়া নেই। এটি একজন সাহাবির উক্তি, নবী ﷺ-এর বাণী নয়। এ আয়াতের জন্য যাঁদের তাফসীর সংগ্রহ করা হয়েছে, তাঁদের মধ্যে শুধু ইবন কাসীরই এ সিদ্ধান্ত টানেন।"
          },
          {
            "en": "The others read min ba'di Nuh as the starting point of a line that reaches the listener. At-Tabari paraphrases: We have destroyed before you, from after Nuh down to your own time, many generations who were in denial of Allah's signs, disbelief in Him and rejection of His messengers, just as you are. As-Sa'di names some of them: many nations Allah wiped out with punishment after the people of Nuh, such as 'Ad, Thamud and the people of Lut (AS), and others. The listener in Makka stands at the near end of that line.",
            "bn": "বাকিরা মিম বা'দি নূহ-কে পড়েন এমন এক সারির শুরু হিসেবে, যা এসে ঠেকেছে শ্রোতার কাছে। তাবারীর ভাষায়: তোমাদের আগে, নূহ (আঃ)-এর পর থেকে তোমাদের এ কাল পর্যন্ত, আমি বহু প্রজন্ম ধ্বংস করেছি। তারা আল্লাহর আয়াত অস্বীকার করত, তাঁর সঙ্গে কুফরি করত, তাঁর রাসূলদের মিথ্যা বলত, ঠিক তোমাদের মতো। সা'দী কয়েকজনের নাম বলেন: নূহ (আঃ)-এর কওমের পর আল্লাহ শাস্তি দিয়ে বহু জাতিকে নিশ্চিহ্ন করেছেন, যেমন আদ, সামূদ, লূত (আঃ)-এর কওম, আরও অনেকে। মক্কার শ্রোতা দাঁড়িয়ে আছে সেই সারির এ মাথায়।"
          }
        ]
      },
      {
        "h": {
          "en": "No Nation Dearer to Him",
          "bn": "কোনো জাতি তাঁর বেশি আপন নয়"
        },
        "p": [
          {
            "en": "At-Tabari calls the verse a threat from Allah to the idolaters of Quraysh who denied His Messenger: if they do not stop, He will bring His anger on them as He brought it on the nations before them who walked the same road. His paraphrase goes on, in Allah's voice: you are not more honoured by Allah than they were, for there is no kinship between anyone and Allah such that He would punish one people for what He does not punish others for, or pardon some people's sins and punish others for them.",
            "bn": "তাবারী আয়াতটিকে বলেন কুরাইশের সেই মুশরিকদের প্রতি আল্লাহর হুঁশিয়ারি, যারা তাঁর রাসূলকে অস্বীকার করেছিল। তারা না থামলে আল্লাহ তাদের উপর ঠিক সেভাবেই গজব নামাবেন, যেভাবে নামিয়েছিলেন একই পথে হাঁটা আগের জাতিগুলোর উপর। তারপর আল্লাহর জবানিতে তিনি বলেন: আল্লাহর কাছে তোমরা তাদের চেয়ে বেশি সম্মানিত নও। কারণ আল্লাহর সঙ্গে কারও কোনো আত্মীয়তা নেই যে একই কাজে তিনি এক জাতিকে শাস্তি দেবেন আর অন্যকে দেবেন না, কিংবা কারও গুনাহ মাফ করবেন আর একই গুনাহে অন্যকে পাকড়াও করবেন।"
          },
          {
            "en": "Ibn Kathir's gloss is close: you who deny are not dearer to Allah than they were, and you have denied the noblest of the messengers and the most honoured of creation, so punishment is more fitting for you. Al-Baghawi and al-Qurtubi put the purpose in three Arabic words, yukhawwifu kuffara Makkah: He is warning the disbelievers of Makka. Al-Qurtubi adds the question the verse presses: will they not take a lesson from the nations We destroyed for denying their prophets?",
            "bn": "ইবন কাসীরের ব্যাখ্যাও কাছাকাছি: হে অস্বীকারকারীরা, আল্লাহর কাছে তোমরা তাদের চেয়ে প্রিয় নও। আর তোমরা মিথ্যা বলেছ রাসূলদের মধ্যে সবচেয়ে মর্যাদাবান, সৃষ্টির মধ্যে সবচেয়ে সম্মানিত জনকে। কাজেই শাস্তি তোমাদের বেলায় আরও বেশি প্রাপ্য। বাগাভী আর কুরতুবী উদ্দেশ্যটা বলে দেন তিনটি আরবি শব্দে, ইউখাওয়িফু কুফফারা মাক্কাহ: তিনি মক্কার কাফিরদের ভয় দেখাচ্ছেন। কুরতুবী সেই প্রশ্নটাও যোগ করেন, যা আয়াত চাপিয়ে দেয়: নবীদের অস্বীকার করায় যাদের আমি ধ্বংস করেছি, তাদের থেকে কি এরা শিক্ষা নেবে না?"
          },
          {
            "en": "As-Sa'di adds why the punishment fell: when their transgression multiplied and their disbelief grew severe, Allah sent His great punishment down on them. On the closing clause he notes the other side of the same knowledge: so let them not fear any injustice from Him, and He punishes them for what they did. The verse that warns of ruin also rules out caprice. The same deed meets the same measure, whoever does it.",
            "bn": "শাস্তি কেন নেমেছিল, সা'দী তা-ও বলেন: যখন তাদের সীমালঙ্ঘন বেড়ে গেল আর কুফর কঠিন হয়ে উঠল, তখন আল্লাহ তাদের উপর তাঁর ভয়াবহ শাস্তি নামালেন। আয়াতের শেষ অংশে তিনি একই জ্ঞানের অন্য দিকটা দেখান: তারা যেন তাঁর কাছ থেকে কোনো জুলুমের ভয় না করে, তিনি তাদের শাস্তি দেন তাদের নিজেদের কাজের জন্য। যে আয়াত ধ্বংসের ভয় দেখায়, সে আয়াতই খেয়ালখুশির সম্ভাবনা নাকচ করে। একই কাজ, একই মাপ, যে-ই করুক।"
          }
        ]
      },
      {
        "h": {
          "en": "A Letter That Signals Praise",
          "bn": "প্রশংসার চিহ্ন এক অক্ষর"
        },
        "p": [
          {
            "en": "Wa kafa bi-rabbika: and your Lord suffices. At-Tabari pauses on the small ba before rabbika. The noun is in the place of a subject, he says, since the sense is your Lord suffices you, your Lord is enough for you; the ba enters to signal praise. The Arabs do this, he explains, in any speech of praise or blame, as in akrim bihi rajulan, how noble a man he is. Without praise or blame they do not: qama bi-akhika cannot mean your brother stood.",
            "bn": "ওয়া কাফা বিরাব্বিকা: আর আপনার রবই যথেষ্ট। রাব্বিকা-র আগের ছোট্ট 'বা' অক্ষরটিতে তাবারী একটু থামেন। তাঁর কথায়, শব্দটি আসলে কর্তার স্থানে আছে, কারণ অর্থ দাঁড়ায়: আপনার রব আপনার জন্য যথেষ্ট। 'বা' যোগ হয়েছে প্রশংসা বোঝাতে। তিনি ব্যাখ্যা করেন, প্রশংসা বা নিন্দার যেকোনো কথায় আরবরা এমন করে, যেমন আকরিম বিহি রাজুলান, কী মহৎ মানুষ সে! প্রশংসা বা নিন্দা না থাকলে 'বা' বসে না। আপনার ভাই দাঁড়াল, এ অর্থে কামা বিআখীকা বলা চলে না।"
          },
          {
            "en": "Then the two names. Al-Qurtubi glosses khabiran as knowing them and basiran as seeing their deeds. At-Tabari joins them: Allah suffices as fully knowing His creatures' sins, for nothing of their acts is hidden from Him, and He sees it all, so that nothing of it is absent from Him, and not an atom's weight escapes Him in the earth or in the heaven, nor anything smaller or greater. Knowledge of what is concealed, sight of what is done: between them no corner is left.",
            "bn": "তারপর দুটি নাম। কুরতুবী খাবীরান-এর অর্থ করেন তাদের সম্পর্কে পূর্ণ জ্ঞাত, আর বাসীরান-এর অর্থ তাদের আমল যিনি দেখেন। তাবারী দুটিকে জুড়ে দেন: সৃষ্টির গুনাহ সম্পর্কে পূর্ণ অবগত হিসেবে আল্লাহই যথেষ্ট। তাদের কোনো কাজ তাঁর কাছে গোপন নয়। তিনি সবকিছু দেখেন, কোনো কিছু তাঁর দৃষ্টির আড়ালে থাকে না। পৃথিবীতে বা আকাশে অণু পরিমাণ জিনিসও তাঁর অগোচরে থাকে না, তার চেয়ে ছোট বা বড় কিছুও না। লুকানো জিনিসের জ্ঞান আর করা কাজের দর্শন, দুয়ের মাঝে কোনো কোণ বাকি থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Spoken to the Prophet ﷺ",
          "bn": "সম্বোধন নবী ﷺ-এর প্রতি"
        },
        "p": [
          {
            "en": "Notice whose Lord the verse names: rabbika, your Lord, in the singular. At-Tabari makes the address explicit: sufficient for you, O Muhammad, is Allah as the One who knows the sins of His creation, for nothing of the deeds of these idolaters of your people is hidden from Him. The Muyassar inserts the same address, ayyuha r-rasul, O Messenger. The sentence that warns the deniers is spoken to the one they denied.",
            "bn": "খেয়াল করুন, আয়াত কার রবের কথা বলছে: রাব্বিকা, তোমার রব, একবচনে। তাবারী সম্বোধনটা স্পষ্ট করে দেন: হে মুহাম্মাদ, সৃষ্টির গুনাহ সম্পর্কে অবগত হিসেবে আল্লাহই তোমার জন্য যথেষ্ট। তোমার কওমের এ মুশরিকদের কোনো কাজ তাঁর কাছে গোপন নেই। মুয়াসসারও একই সম্বোধন জুড়ে দেয়: আইয়্যুহার রাসূল, হে রাসূল। যে বাক্য অস্বীকারকারীদের সতর্ক করছে, তা বলা হচ্ছে তাঁকেই, যাঁকে তারা অস্বীকার করেছিল।"
          },
          {
            "en": "None of the texts fetched for this verse calls this a consolation, so what follows is a reading of the address, not a report. A man mocked and rejected by his own people is told that he need not keep the record of their deeds, nor settle it. His Lord, who knows and sees, is enough for that. Ibn Kathir widens the knowledge: He knows all their deeds, the good of them and the bad. The verse names sins; his gloss reminds the reader that unthanked good is seen as well.",
            "bn": "এ আয়াতের জন্য সংগৃহীত কোনো পাঠ একে সান্ত্বনা বলেনি। তাই নিচের কথাটি সম্বোধনের একটি পাঠ মাত্র, কারও বর্ণনা নয়। নিজের কওম যাঁকে উপহাস করছে, প্রত্যাখ্যান করছে, তাঁকে বলা হচ্ছে: তাদের কাজের হিসাব তোমাকে রাখতে হবে না, চুকাতেও হবে না। সে কাজের জন্য তোমার রবই যথেষ্ট, যিনি জানেন ও দেখেন। ইবন কাসীর জ্ঞানের পরিধি আরও বাড়িয়ে দেন: তিনি তাদের সব কাজ জানেন, ভালোগুলোও, মন্দগুলোও। আয়াতে বলা হয়েছে গুনাহের কথা। তাঁর ব্যাখ্যা পাঠককে মনে করিয়ে দেয়, যে নেকির কেউ কদর করেনি, তা-ও দেখা হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ruins That Turn the Eye Inward",
          "bn": "ধ্বংসস্তূপ চোখ ফেরায় নিজের দিকে"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks of peoples who denied their messengers, as the commentaries fetched for it say, and of what Allah did to them. It describes what it describes, and it licenses nothing against any living person or community. It gives no one the right to call a flood, an earthquake or a war today the punishment of a particular people, or to number any nation now living among these qurun. The verdict on each people is His, who knows and sees; that is exactly what the verse says.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি সেই জাতিগুলোর কথা বলে, যারা নিজেদের রাসূলদের অস্বীকার করেছিল, যেমনটা সংগৃহীত তাফসীরগুলো বলছে, আর বলে আল্লাহ তাদের সঙ্গে কী করেছিলেন। আয়াত যা বর্ণনা করে, তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। আজকের কোনো বন্যা, ভূমিকম্প বা যুদ্ধকে নির্দিষ্ট কোনো জাতির শাস্তি বলে ঘোষণা করার অধিকার এ আয়াত কাউকে দেয় না। বেঁচে থাকা কোনো জাতিকে এ কুরূনের দলে গোনারও না। প্রতিটি জাতির ফয়সালা তাঁর হাতে, যিনি জানেন ও দেখেন। আয়াত ঠিক এ কথাই বলে।"
          },
          {
            "en": "What the verse does give the reader is a mirror. At-Tabari heard in it an invitation as well as a threat: turn back to obedience to your Lord. No sin is hidden from the One who is khabir, and none goes unseen by the One who is basir. The question is not whether I am seen, since that is settled. It is whether I live as one who is seen, in the private hour as much as in the public one.",
            "bn": "আয়াত পাঠকের হাতে যা দেয়, তা এক আয়না। তাবারী এতে শুধু হুঁশিয়ারি নয়, একটা ডাকও শুনেছেন: তোমাদের রবের আনুগত্যে ফিরে এসো। যিনি খাবীর, তাঁর কাছে কোনো গুনাহ লুকানো নেই। যিনি বাসীর, তাঁর চোখ এড়িয়ে কোনো গুনাহ যায় না। আমাকে দেখা হচ্ছে কি না, প্রশ্ন সেটা নয়, সে তো মীমাংসিত। প্রশ্ন হলো, আমি কি এমনভাবে বাঁচি যেন আমাকে দেখা হচ্ছে, একা থাকার মুহূর্তেও, লোকের সামনেও?"
          },
          {
            "en": "Al-Qurtubi's poet spoke of the man left behind in another qarn, a stranger once his own has gone. Every reader belongs to a qarn, joined to the people of an age, and that qarn will also pass and be counted. The verse does not ask how long it will last. It asks what it will be known for, by Him who already knows its sins and sees its deeds, and what each of us has added to that record while there is still time to turn.",
            "bn": "কুরতুবীর উদ্ধৃত কবি বলেছিলেন সেই মানুষের কথা, যে নিজের কারন চলে যাওয়ার পর আরেক কারনে রয়ে গেছে পরদেশি হয়ে। প্রতিটি পাঠকই কোনো না কোনো কারনের মানুষ, নিজের যুগের লোকদের সঙ্গে জোড়া। সে কারনও একদিন চলে যাবে, তাকেও গোনা হবে। সেটা কত দিন টিকবে, আয়াত তা জানতে চায় না। জানতে চায়, তাকে কী দিয়ে চেনা হবে তাঁর কাছে, যিনি এখনই তার গুনাহ জানেন আর আমল দেখেন। আর ফেরার সময় থাকতে থাকতে সে খাতায় আমাদের প্রত্যেকে কী যোগ করছি।"
          }
        ]
      }
    ]
  },
  "17:19": {
    "sections": [
      {
        "h": {
          "en": "Two Wants, Side by Side",
          "bn": "দুই চাওয়া, পাশাপাশি"
        },
        "p": [
          {
            "en": "The verse opens with wa, and that small and carries weight. The verse before it, 17:18, described the person who wants al-'ajila, the hasty thing. Al-Qurtubi explains the word as the world, the abode that comes quickly, named by its quality in place of the noun. That person receives of it what Allah wills, for whom He intends, and then Hell. Now comes the counterpart: wa-man arada al-akhirah, and whoever wants the Hereafter. Ibn Kathir glosses it as wanting the final abode and the bliss and joy it holds.",
            "bn": "আয়াতটি শুরু হয়েছে ওয়া দিয়ে, আর এই ছোট্ট 'এবং'-এর ভার কম নয়। আগের আয়াত ১৭:১৮ বলেছে তার কথা, যে আল-আজিলা চায়, অর্থাৎ যা তাড়াতাড়ি আসে। কুরতুবী শব্দটির ব্যাখ্যা দেন দুনিয়া দিয়ে: দ্রুত হাতে আসা ঘর। বিশেষ্যের জায়গায় এখানে তার গুণটাই নাম হয়ে বসেছে। সে দুনিয়া থেকে পায় ততটুকু, যতটুকু আল্লাহ চান, যাকে তিনি দিতে চান। তারপর জাহান্নাম। এবার আসে তার বিপরীত ছবি: ওয়া মান আরাদাল আখিরাহ, আর যে আখিরাত চায়। ইবন কাসীর এর অর্থ করেন শেষ ঘর আর তার ভেতরের নিয়ামত ও আনন্দ কামনা করা।"
          },
          {
            "en": "At-Tabari draws the contrast with care. On 17:18 he describes the seeker of the hasty life as someone not certain of the return, expecting neither reward nor punishment from his Lord for what he does. On 17:19 he closes the clause on faith by saying the believer does not deny that reward, unlike the seeker of the hasty life. Whether 17:18 abrogates or narrows the promise in 11:15 is a question the article on that verse already treats, and it is not retold here.",
            "bn": "তাবারী তুলনাটা যত্ন করে দাঁড় করান। ১৭:১৮ আয়াতে তিনি দুনিয়াপ্রার্থীর বর্ণনা দেন এভাবে: পরকালে ফিরে যাওয়ার ব্যাপারে তার দৃঢ় বিশ্বাস নেই, নিজের কাজের জন্য রবের কাছে সে সওয়াব বা শাস্তি কোনোটারই প্রত্যাশা রাখে না। আর ১৭:১৯ আয়াতে ঈমানের অংশটা তিনি শেষ করেন এই বলে যে মুমিন সেই প্রতিদানকে অস্বীকার করে না, যেমন অস্বীকার করেছিল দুনিয়াপ্রার্থী। ১৭:১৮ আয়াত ১১:১৫ আয়াতের প্রতিশ্রুতিকে রহিত করে, নাকি সীমিত করে, সে প্রশ্ন ওই আয়াতের প্রবন্ধে আলোচিত হয়েছে। এখানে তার পুনরাবৃত্তি নেই।"
          },
          {
            "en": "Al-Qurtubi, on 17:18, applies its description to hypocrites and those who put on a show, who wear Islam and obedience to win a quick share of the world such as spoils. That is his reading of a type the verse describes. It gives no licence to point at any living person or community and place them in it. The pair of verses works the other way: each reader holds the two descriptions up to himself, and the only verdict that counts is Allah's.",
            "bn": "কুরতুবী ১৭:১৮ আয়াতের বর্ণনাটি প্রয়োগ করেন মুনাফিক আর লোক-দেখানো আমলকারীদের উপর, যারা গনিমতের মতো দুনিয়ার নগদ ভাগ পেতে ইসলাম আর আনুগত্যের পোশাক গায়ে চড়ায়। আয়াত যে ধরনের মানুষের বর্ণনা দিয়েছে, এ তাঁর ব্যাখ্যা। এতে জীবিত কোনো মানুষ বা সম্প্রদায়কে আঙুল তুলে ওই দলে ফেলার অনুমতি নেই। আয়াত দুটির কাজ বরং উল্টো দিকে। প্রত্যেক পাঠক বর্ণনা দুটি নিজের সামনে ধরে নিজেকে মেপে দেখবেন। রায় দেওয়ার মালিক কেবল আল্লাহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Wanting Begins",
          "bn": "চাওয়ার শুরু যেখানে"
        },
        "p": [
          {
            "en": "The first condition sits in the heart. As-Sa'di explains arada al-akhirah as being content with the Hereafter and preferring it over the world. The Muyassar puts the aim inside the deed itself: whoever, by his righteous work, seeks the reward of the lasting abode. At-Tabari pairs the wanting with seeking: whoever wants the Hereafter, it is the Hereafter he seeks. None of them treats the wanting as a passing wish. In each account it is a preference that has already chosen between two abodes, and it shapes what the person then does.",
            "bn": "প্রথম শর্তের জায়গা অন্তরে। সা'দী আরাদাল আখিরাহর ব্যাখ্যা দেন এভাবে: আখিরাতে সন্তুষ্ট থাকা আর দুনিয়ার উপর তাকে প্রাধান্য দেওয়া। মুয়াসসার উদ্দেশ্যটাকে রাখে আমলের ভেতরেই: যে নিজের নেক আমল দিয়ে চিরস্থায়ী ঘরের সওয়াব চায়। তাবারী চাওয়ার সঙ্গে খোঁজাকে জুড়ে দেন: যে আখিরাত চায়, সে আখিরাতকেই খোঁজে। তাঁদের কেউই এই চাওয়াকে ক্ষণিকের শখ মনে করেন না। প্রত্যেকের ব্যাখ্যায় এ এমন এক পছন্দ, যা দুই ঘরের মধ্যে আগেই বেছে নিয়েছে। মানুষটি এরপর যা করে, তা এই পছন্দ থেকেই আকার পায়।"
          },
          {
            "en": "A well-known narration speaks to the same point, though no commentator fetched here cites it on this verse, and it is not attached to it. Al-Bukhari opens his Sahih (no. 1) with the report of Umar ibn al-Khattab (RA) that he heard the Messenger of Allah ﷺ say: \"The reward of deeds depends upon the intentions and every person will get the reward according to what he has intended. So whoever emigrated for worldly benefits or for a woman to marry, his emigration was for what he emigrated for.\"",
            "bn": "একটি সুপরিচিত হাদীস একই কথা বলে। তবে এখানে পড়া কোনো তাফসীর এ আয়াতের আলোচনায় তা আনেনি, আর হাদীসটি এ আয়াতের সঙ্গে যুক্তও নয়। বুখারী তাঁর সহীহ শুরু করেছেন এই হাদীস দিয়ে (নং ১)। উমর ইবনুল খাত্তাব (রাঃ) বলেন, তিনি আল্লাহর রসূল ﷺ-কে বলতে শুনেছেন: \"আমলের প্রতিদান নিয়তের উপর নির্ভর করে, আর প্রত্যেক মানুষ তা-ই পাবে, যার সে নিয়ত করেছে। কাজেই যে দুনিয়া লাভের জন্য কিংবা কোনো নারীকে বিয়ে করার জন্য হিজরত করল, তার হিজরত সে দিকেই, যে জন্য সে হিজরত করেছে।\""
          }
        ]
      },
      {
        "h": {
          "en": "The Striving That Fits It",
          "bn": "যে চেষ্টা তার উপযুক্ত"
        },
        "p": [
          {
            "en": "Then the second condition: wa-sa'a laha sa'yaha, and strives for it its striving. At-Tabari explains the grammar. The pronoun ha attached to the effort points back to the Hereafter, so the phrase means he strove for the Hereafter with the striving of the Hereafter, that is, he worked for it the work that belongs to it. The Arabic leaves this compressed, he says, because listeners know what is meant. And the work that belongs to the Hereafter, in his words, is obedience to Allah and whatever earns His pleasure.",
            "bn": "এরপর দ্বিতীয় শর্ত: ওয়া সাআ লাহা সা'ইয়াহা, আর তার জন্য করে তার উপযুক্ত চেষ্টা। তাবারী ব্যাকরণটা খুলে বলেন। চেষ্টার সঙ্গে জোড়া 'হা' সর্বনামটি ফিরে যায় আখিরাতের দিকে। ফলে অর্থ দাঁড়ায়: সে আখিরাতের জন্য আখিরাতের চেষ্টাই করেছে, অর্থাৎ আখিরাতের জন্য সেই আমল করেছে, যা আখিরাতের প্রাপ্য। তাঁর মতে আরবিতে কথাটা সংক্ষেপে রাখা হয়েছে, কারণ শ্রোতারা অর্থটা জানে। আর আখিরাতের প্রাপ্য আমল কী, তাবারীর ভাষায়: আল্লাহর আনুগত্য, আর যা কিছু তাঁকে সন্তুষ্ট করে।"
          },
          {
            "en": "Al-Qurtubi says the same in his own phrasing: he worked for it its work of acts of obedience. Al-Baghawi needs only two words, 'amila 'amalaha, he did its work. As-Sa'di names where that work is learned: the striving that the revealed books and the prophetic traditions called people to. Then he adds a limit that is easy to read past: the person acted on it to the extent of his ability. The striving the verse asks for is measured, in as-Sa'di's reading, against what each person can actually do.",
            "bn": "কুরতুবী একই কথা নিজের ভাষায় বলেন: সে আখিরাতের জন্য আনুগত্যের আমলগুলো করেছে। বাগাভীর লাগে মাত্র দুটি শব্দ: আমিলা আমালাহা, সে তার কাজ করেছে। সা'দী জানিয়ে দেন, এই আমল কোথা থেকে শিখতে হয়: আসমানি কিতাবগুলো আর নবীর হাদীস-আসার মানুষকে যে চেষ্টার দিকে ডেকেছে। তারপর তিনি এমন একটি সীমা যোগ করেন, যা পড়তে গিয়ে সহজেই চোখ এড়িয়ে যায়: মানুষটি নিজের সাধ্য অনুযায়ী তার উপর আমল করেছে। সা'দীর ব্যাখ্যায় আয়াতের চাওয়া চেষ্টাকে মাপা হয় প্রত্যেকের আসল সামর্থ্য দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "By the Messenger's Road",
          "bn": "রসূলের দেখানো পথ ধরে"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the same words as a condition of method. Wa-sa'a laha sa'yaha, he says, means that the person sought the Hereafter by its own road, and that road is following the Messenger ﷺ. The abridged English edition of his tafsir keeps the gloss: seeking it in the right way, which is following the Messenger. On this reading the possessive in sa'yaha does more than intensify. It ties the effort to a particular way, so that wanting the right goal and working hard are not yet enough on their own.",
            "bn": "ইবন কাসীর একই শব্দগুলোকে পড়েন পদ্ধতির শর্ত হিসেবে। তাঁর মতে ওয়া সাআ লাহা সা'ইয়াহার অর্থ: মানুষটি আখিরাতকে খুঁজেছে তার নিজস্ব পথ ধরে, আর সেই পথ হলো রসূল ﷺ-এর অনুসরণ। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণেও ব্যাখ্যাটি আছে: সঠিক পথে তা খোঁজা, আর সে পথ রসূলের অনুসরণ। এ ব্যাখ্যায় সা'ইয়াহা শব্দের 'তার' কেবল জোর বাড়ায় না। চেষ্টাকে এটি বেঁধে দেয় নির্দিষ্ট একটি পথের সঙ্গে। ফলে সঠিক লক্ষ্য চাওয়া আর খুব খাটা, শুধু এই দুটি দিয়ে কাজ শেষ হয় না।"
          },
          {
            "en": "Ma'arif al-Qur'an builds a heading on this. By adding sa'yaha, it says, the verse makes explicit that not every deed or effort is beneficial or acceptable with Allah. Only the effort suited to the real objective counts, and whether it is suited can be learned only from what Allah and His Messenger ﷺ have said. Well-meant efforts that rest on personal opinion and self-made ways, including customs of bid'ah, may look good and useful, but Ma'arif judges them unsuited, neither accepted with Allah nor of use in the Hereafter.",
            "bn": "মাআরিফুল কুরআন এ নিয়ে আলাদা শিরোনাম দিয়েছে। তার কথা, সা'ইয়াহা শব্দটি যোগ করে আয়াত স্পষ্ট করেছে যে প্রতিটি আমল বা চেষ্টাই আল্লাহর কাছে উপকারী বা কবুল নয়। গণ্য হয় কেবল সেই চেষ্টা, যা আসল লক্ষ্যের উপযুক্ত। আর কোনটা উপযুক্ত, তা জানা যায় শুধু আল্লাহ ও তাঁর রসূল ﷺ-এর কথা থেকে। ব্যক্তিগত মত আর মনগড়া পথের উপর দাঁড়ানো চেষ্টা, বিদআতের প্রচলিত রেওয়াজও যার মধ্যে পড়ে, নিয়ত ভালো হলেও এবং দেখতে উপকারী লাগলেও মাআরিফের বিচারে উপযুক্ত নয়। আল্লাহর কাছে তা কবুল হয় না, আখিরাতে কোনো কাজেও আসে না।"
          },
          {
            "en": "Ma'arif then relays a further point from Ruh al-Ma'ani: the effort should accord with the Sunnah, and it should also have uprightness and firmness. A deed done haphazardly, in a cycle of doing and not doing, is not good, it says, and never yields the fullest benefit. Set beside as-Sa'di's limit of ability, the picture is consistent. The verse does not ask for more than a person can carry. It asks that what he carries be taken from the right source and carried steadily.",
            "bn": "এরপর মাআরিফ রূহুল মাআনী থেকে আরেকটি কথা তুলে আনে: চেষ্টা হতে হবে সুন্নাহ মোতাবেক, আর তাতে থাকতে হবে সোজা থাকা ও দৃঢ়তা। এলোমেলোভাবে করা আমল, একবার করা আর একবার ছেড়ে দেওয়ার চক্রে আটকে থাকা আমল, তার মতে ভালো নয়। এমন আমল থেকে পূর্ণ উপকার কখনো আসে না। সা'দীর সাধ্যের সীমার পাশে রাখলে ছবিটা মিলে যায়। মানুষ যতটা বইতে পারে, আয়াত তার বেশি চায় না। চায় শুধু এটুকু: যা সে বইবে, তা নেওয়া হোক সঠিক উৎস থেকে, আর বহন করা হোক নিয়মিতভাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Faith Held Beneath the Deed",
          "bn": "আমলের নিচে ঈমানের ভিত"
        },
        "p": [
          {
            "en": "The third condition is wa-huwa mu'min, while he is a believer. Ibn Kathir explains it as a believing heart, one that affirms the reward and the recompense. At-Tabari says much the same: a believer who affirms Allah's reward and the greatness of His recompense for his striving. For both, the faith named here is tied closely to the goal of the first condition. The person who wants the Hereafter and works for it must also hold as true that the Hereafter and its reward are real.",
            "bn": "তৃতীয় শর্ত ওয়া হুয়া মু'মিন: আর সে মুমিন। ইবন কাসীর এর ব্যাখ্যা দেন বিশ্বাসী অন্তর দিয়ে, যে অন্তর সওয়াব আর প্রতিদানকে সত্য বলে মানে। তাবারীও প্রায় একই কথা বলেন: এমন মুমিন, যে আল্লাহর সওয়াব আর নিজের চেষ্টার বিনিময়ে তাঁর বিরাট প্রতিদানকে সত্য বলে জানে। দুজনের কাছেই এখানকার ঈমান প্রথম শর্তের লক্ষ্যের সঙ্গে ঘনিষ্ঠভাবে বাঁধা। যে আখিরাত চায় আর তার জন্য খাটে, তাকে এটাও সত্য বলে ধরে রাখতে হবে যে আখিরাত আর তার প্রতিদান বাস্তব।"
          },
          {
            "en": "As-Sa'di widens the clause to the full creed: belief in Allah, His angels, His books, His messengers and the Last Day. The Muyassar names belief in Allah, His reward and His great recompense. Al-Qurtubi gives the reason the condition is there at all: acts of obedience are accepted only from a believer. The commentators differ here in breadth rather than in substance. Some keep the faith close to the reward being sought, while as-Sa'di spells out everything faith includes. All of them make it a condition, not an ornament.",
            "bn": "সা'দী অংশটিকে প্রসারিত করেন পূর্ণ আকীদা পর্যন্ত: আল্লাহ, তাঁর ফেরেশতা, তাঁর কিতাব, তাঁর রসূল আর শেষ দিবসের উপর ঈমান। মুয়াসসার বলে আল্লাহ, তাঁর সওয়াব আর তাঁর বিরাট প্রতিদানের উপর ঈমানের কথা। শর্তটা কেন আছে, কুরতুবী তার কারণ বলেন: মুমিন ছাড়া আর কারও আনুগত্যের আমল কবুল হয় না। এখানে তাফসীরকারদের পার্থক্য বিস্তারে, মূল কথায় নয়। কেউ ঈমানকে রাখেন প্রত্যাশিত প্রতিদানের কাছাকাছি, আর সা'দী ঈমানের সবকিছু খুলে বলেন। তবে সবার কাছেই এটি শর্ত, সাজসজ্জা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "When Allah Thanks a Servant",
          "bn": "আল্লাহ যখন বান্দার কদর করেন"
        },
        "p": [
          {
            "en": "Then the outcome: fa-ula'ika kana sa'yuhum mashkura, those are the ones whose striving is thanked. At-Tabari explains what Allah's thanking means. It is His good recompense to them for their righteous deeds, together with His passing over their bad deeds by His mercy. He supports it with Qatada, through Bishr, Yazid and Sa'id: Allah thanked them for their good deeds and passed over their bad ones. On this reading the thanks covers more than the reward. It also covers what was imperfect in the record.",
            "bn": "তারপর ফল: ফাউলাইকা কানা সা'ইয়ুহুম মাশকূরা, এরাই তারা, যাদের চেষ্টার কদর করা হয়। আল্লাহর কদর করার অর্থ কী, তাবারী তা ব্যাখ্যা করেন। তা হলো তাদের নেক আমলের জন্য তাঁর উত্তম প্রতিদান, সঙ্গে নিজের রহমতে তাদের মন্দ আমলগুলো মাফ করে দেওয়া। এর সমর্থনে তিনি আনেন কাতাদার কথা, বিশর, ইয়াযীদ ও সাঈদের সূত্রে: আল্লাহ তাদের নেকির কদর করেছেন আর তাদের গুনাহ ক্ষমা করেছেন। এ ব্যাখ্যায় কদর শুধু প্রতিদানে থেমে থাকে না। আমলনামায় যা অপূর্ণ ছিল, তাও এর ভেতরে পড়ে।"
          },
          {
            "en": "Others give the word in its plainest sense. Al-Baghawi has a single gloss: maqbulan, accepted. Al-Qurtubi adds the other side of it: accepted, not turned back. The Muyassar carries the deed forward: accepted, stored up for them with their Lord, and they will be rewarded for it. As-Sa'di gathers three things: accepted, made to grow, and kept in store, their wage and reward held for them with their Lord. Taken together, the glosses describe an effort that is received, kept and enlarged rather than simply counted.",
            "bn": "অন্যরা শব্দটিকে নেন তার সবচেয়ে সরল অর্থে। বাগাভীর ব্যাখ্যা একটিই: মাকবূলান, কবুল। কুরতুবী এর অন্য দিকটাও যোগ করেন: কবুল, ফিরিয়ে দেওয়া নয়। মুয়াসসার আমলটিকে সামনে নিয়ে যায়: কবুল, তাদের জন্য রবের কাছে জমা রাখা, আর এর বিনিময়ে তারা সওয়াব পাবে। সা'দী এক জায়গায় তিনটি জিনিস আনেন: কবুল, বাড়িয়ে তোলা, আর সঞ্চিত রাখা। তাদের পারিশ্রমিক আর সওয়াব রবের কাছে তাদের জন্য রাখা থাকে। সব ব্যাখ্যা একসঙ্গে পড়লে ছবিটা দাঁড়ায় এমন এক চেষ্টার, যা শুধু গোনা হয় না। তা গ্রহণ করা হয়, রেখে দেওয়া হয়, আর বড় করা হয়।"
          },
          {
            "en": "It is worth pausing on who is thanking. A servant's effort is owed to his Lord, and the ability to make it came from Him in the first place. Yet the verse describes that effort as mashkur, thanked, as if the giving ran the other way. The commentators explain that thanks through acceptance, reward and pardon. The striver is not told that he has earned a debt from Allah. He is told that Allah receives his effort generously.",
            "bn": "কে কদর করছেন, সেখানে একটু থামা দরকার। বান্দার চেষ্টা তো তার রবেরই প্রাপ্য, আর চেষ্টা করার সামর্থ্যও শুরুতে তাঁর কাছ থেকেই এসেছে। তবু আয়াত সেই চেষ্টাকে বলছে মাশকূর, কদর-পাওয়া, যেন দেওয়াটা চলছে উল্টো দিকে। তাফসীরকারেরা এই কদরকে ব্যাখ্যা করেন কবুল, প্রতিদান আর ক্ষমা দিয়ে। চেষ্টাকারীকে বলা হচ্ছে না যে আল্লাহ তার কাছে ঋণী হয়ে গেছেন। বলা হচ্ছে, আল্লাহ তার চেষ্টাকে উদারভাবে গ্রহণ করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Tenfold and Far Beyond",
          "bn": "দশগুণ, তারও বহু ওপরে"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a second reading of mashkur, introduced with qila, it has been said: multiplied, so that good deeds are increased tenfold, seventyfold, seven-hundredfold and to many multiples. He follows it with a report from Abu Hurayra (RA) about how far a single good deed may be multiplied. Al-Qurtubi gives no source or grading for that report here, so this article only mentions it and builds nothing on it. No commentator fetched for this verse attaches a sound hadith to it.",
            "bn": "কুরতুবী মাশকূরের দ্বিতীয় একটি ব্যাখ্যাও উল্লেখ করেন, শুরু করেন কীলা দিয়ে, অর্থাৎ 'বলা হয়েছে': বহুগুণ করা। নেকি বাড়িয়ে দেওয়া হয় দশগুণ, সত্তর গুণ, সাতশো গুণ, এমনকি আরও বহুগুণে। এরপর তিনি আবু হুরায়রা (রাঃ) থেকে একটি বর্ণনা আনেন, একটি নেকি কতদূর বাড়ানো হতে পারে সে বিষয়ে। কুরতুবী এখানে বর্ণনাটির কোনো সূত্র বা মান উল্লেখ করেননি। তাই এ প্রবন্ধে শুধু তার উল্লেখ থাকল, এর উপর কিছু দাঁড় করানো হলো না। এ আয়াতের জন্য পড়া কোনো তাফসীর এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি।"
          },
          {
            "en": "A sound narration on multiplied reward does exist, though it is general and not attached to this verse. Al-Bukhari records (no. 42) from Abu Hurayra (RA) that the Messenger of Allah ﷺ said: \"If any one of you improve (follows strictly) his Islamic religion then his good deeds will be rewarded ten times to seven hundred times for each good deed and a bad deed will be recorded as it is.\" It sits near the verse's own pairing of effort with faith, though none of the commentators here draws the link.",
            "bn": "বহুগুণ প্রতিদান নিয়ে একটি সহীহ হাদীস অবশ্য আছে, তবে তা সাধারণ, এ আয়াতের সঙ্গে যুক্ত নয়। বুখারী (নং ৪২) আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেন, আল্লাহর রসূল ﷺ বলেছেন: \"তোমাদের কেউ যখন নিজের ইসলামকে সুন্দর করে, তখন সে যে নেকিই করে, তা তার জন্য লেখা হয় ১০ গুণ থেকে ৭০০ গুণ পর্যন্ত। আর সে যে গুনাহই করে, তা লেখা হয় ঠিক তার সমান।\" চেষ্টার সঙ্গে ঈমানকে জুড়ে দেওয়ার যে কথা আয়াতে আছে, হাদীসটি তার কাছাকাছি। তবে এখানকার কোনো তাফসীরকার এ দুটিকে মেলাননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Both Fed, Not Both Thanked",
          "bn": "রিজিক দুজনেরই, কদর একজনের"
        },
        "p": [
          {
            "en": "The next verse, 17:20, adds that Allah extends His gift to both groups. At-Tabari explains that He provides for those who want the hasty life and those who want the Hereafter alike, until each reaches the term written for him; after death their conditions part. As-Sa'di, on that verse, says plainly that those who want the Hereafter do not lose their share of the world. The fuller reading of 17:20 belongs to that verse. Here it is enough to see that worldly provision is not the measure of whose effort is thanked.",
            "bn": "পরের আয়াত ১৭:২০ যোগ করে যে আল্লাহ তাঁর দান দুই দলের দিকেই বাড়িয়ে দেন। তাবারী ব্যাখ্যা করেন: দুনিয়াপ্রার্থী আর আখিরাতপ্রার্থী, দুজনকেই তিনি রিজিক দেন, যতক্ষণ না প্রত্যেকে তার জন্য লেখা মেয়াদে পৌঁছে। মৃত্যুর পর তাদের অবস্থা আলাদা হয়ে যায়। সা'দী ওই আয়াতে সোজাসুজি বলেন, আখিরাতপ্রার্থীরা দুনিয়ার ভাগ থেকে বঞ্চিত হয় না। ১৭:২০ আয়াতের পূর্ণ আলোচনা সেই আয়াতেরই প্রাপ্য। এখানে এটুকু দেখাই যথেষ্ট যে কার চেষ্টার কদর হলো, দুনিয়ার রিজিক তার মাপকাঠি নয়।"
          },
          {
            "en": "Read with the verse before it, then, 17:19 sets out three conditions that stand together: a wanting that has chosen the Hereafter, an effort shaped by what the Hereafter asks and steady within one's ability, and faith in Allah and in His reward beneath both. Remove any one, and the commentators no longer describe the same person. Each reader can ask which of the three is weakest in his own life, and begin there, trusting that such effort is received, kept and enlarged by Allah.",
            "bn": "আগের আয়াতের সঙ্গে মিলিয়ে পড়লে তাই ১৭:১৯ আয়াতে পাওয়া যায় তিনটি শর্ত, যা একসঙ্গে থাকতে হয়। এমন চাওয়া, যা আখিরাতকে বেছে নিয়েছে। এমন চেষ্টা, যা আখিরাতের চাহিদামতো গড়া আর নিজের সাধ্যের ভেতরে নিয়মিত। আর এ দুয়ের নিচে আল্লাহ ও তাঁর প্রতিদানের উপর ঈমান। যেকোনো একটি সরিয়ে নিলে তাফসীরকারদের বর্ণনার মানুষটি আর একই থাকে না। প্রত্যেক পাঠক নিজেকে জিজ্ঞেস করতে পারেন, নিজের জীবনে তিনটির কোনটি সবচেয়ে দুর্বল। শুরু করুন সেখান থেকেই, এই ভরসা রেখে যে এমন চেষ্টা আল্লাহ গ্রহণ করেন, রেখে দেন, আর বাড়িয়ে দেন।"
          }
        ]
      }
    ]
  },
  "17:21": {
    "sections": [
      {
        "h": {
          "en": "Told to Look Closely",
          "bn": "ভালো করে দেখার আদেশ"
        },
        "p": [
          {
            "en": "The verse opens with a single command: unzur, look. It follows straight on from 17:20, where Allah says that to each group, these and those, He extends from the gift of your Lord, and that His gift is never restricted. Ibn Kathir, in the abridged English, glosses that last clause as a gift no one can withhold or prevent. Having said that both groups are given, the next verse turns to how they are given, and the answer is: not equally. The order to look sits at the hinge between the two statements.",
            "bn": "আয়াতটি শুরু হয় একটিমাত্র আদেশে: উনযুর, দেখো। ঠিক আগের আয়াত ১৭:২০-এ আল্লাহ বলেছেন, এদের আর ওদের, প্রত্যেক দলকেই তিনি তোমার রবের দান থেকে দিয়ে যান, আর সে দান কখনো আটকে রাখা হয় না। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ শেষ অংশটির ব্যাখ্যা দেয় এভাবে: এমন দান, যা কেউ ঠেকাতে বা আটকাতে পারে না। দুই দলই পায়, এ কথা বলার পর পরের আয়াত দেখায় কীভাবে পায়। উত্তর হলো, সমানভাবে নয়। দেখার আদেশটি তাই দুই কথার সংযোগস্থলে দাঁড়িয়ে।"
          },
          {
            "en": "Three of the commentators name who is addressed. At-Tabari supplies the name: look, O Muhammad, with the eye of your heart, bi-'ayni qalbika. Al-Baghawi likewise inserts \"O Muhammad\" after the verb. Al-Muyassar renders the command as ta'ammal, reflect, O Messenger. So the looking asked for is not a passing glance at a crowd. It is a considered look at a pattern, and the verse asks about its manner as well as its fact: kayfa, how We have favoured some of them over others.",
            "bn": "কাকে বলা হচ্ছে, তিনজন তাফসীরকার তা স্পষ্ট করে দেন। তাবারী নামটা জুড়ে দেন: হে মুহাম্মাদ, তোমার অন্তরের চোখ দিয়ে দেখো, বি-আইনি কালবিকা। বাগাভীও ক্রিয়ার পরে 'হে মুহাম্মাদ' যোগ করেন। মুয়াসসার আদেশটিকে প্রকাশ করে তাআম্মাল শব্দে, অর্থাৎ ভেবে দেখো, হে রাসূল। কাজেই এখানে ভিড়ের দিকে একঝলক চোখ ফেলার কথা নয়। কথা হলো একটি ধারা মন দিয়ে লক্ষ করার। আয়াতটি শুধু ঘটনাটা নয়, তার ধরনও দেখতে বলে: কাইফা, কীভাবে আমি তাদের কাউকে কারও উপর শ্রেষ্ঠত্ব দিয়েছি।"
          }
        ]
      },
      {
        "h": {
          "en": "Unequal Shares of This World",
          "bn": "দুনিয়ার ভাগে কমবেশি"
        },
        "p": [
          {
            "en": "Who are \"some of them\" and \"others\"? Most of the commentators read the phrase as people at large, in this world. Ibn Kathir fills it with three pairs: among them the rich and the poor and those between; the fair and the plain and those between; the one who dies young and the one who lives on into great old age, and those between. As-Sa'di widens the list: breadth and narrowness of provision, ease and hardship, knowledge and ignorance, sound sense and folly, and other matters in which Allah has favoured some servants over others.",
            "bn": "\"তাদের কেউ\" আর \"অন্যরা\" বলতে কারা? বেশির ভাগ তাফসীরকারের মতে এখানে দুনিয়ার সাধারণ মানুষের কথা। ইবন কাসীর তিনটি জোড়া উদাহরণে কথাটা ভরে দেন। তাদের মধ্যে আছে ধনী, আছে গরিব, আর আছে মাঝামাঝি। আছে সুন্দর, আছে কুশ্রী, আর আছে মাঝামাঝি। একজন অল্প বয়সে মারা যায়, আরেকজন বেঁচে থাকে অতি বৃদ্ধ বয়স পর্যন্ত, কেউ থাকে মাঝখানে। সা'দী তালিকা আরও বড় করেন: রিযিকের প্রাচুর্য ও টানাটানি, সচ্ছলতা ও কষ্ট, জ্ঞান ও অজ্ঞতা, বুদ্ধি ও নির্বুদ্ধিতা, আর এমন আরও বহু বিষয়, যাতে আল্লাহ বান্দাদের কাউকে কারও উপর শ্রেষ্ঠত্ব দিয়েছেন।"
          },
          {
            "en": "Al-Qurtubi and al-Muyassar compress it into two words: in provision and in deed, fi'r-rizqi wa'l-'amal. Al-Qurtubi adds that some have little and some have much, muqillun wa-mukthir. Qatadah, as at-Tabari relays him, says only: in this world. Notice what Ibn Kathir's pairs include. Looks and length of life are not earned by anyone; nobody chooses to die young. On this reading the verse points to gaps that Allah Himself sets, faddalna, We have favoured, and asks the reader to see them for what they are.",
            "bn": "কুরতুবী ও মুয়াসসার কথাটা দুই শব্দে গুটিয়ে আনেন: রিযিকে ও আমলে, ফির-রিযকি ওয়াল-আমাল। কুরতুবী যোগ করেন, কারও আছে অল্প, কারও অনেক, মুকিল্লুন ওয়া মুকসির। তাবারীর বর্ণনায় কাতাদা শুধু বলেন: দুনিয়াতে। ইবন কাসীরের জোড়াগুলোর দিকে খেয়াল করুন। চেহারা বা আয়ু কেউ উপার্জন করে না। অল্প বয়সে মারা যাওয়া কেউ বেছে নেয় না। এ ব্যাখ্যায় আয়াতটি এমন ফারাকের দিকে আঙুল তোলে, যা আল্লাহ নিজেই রেখেছেন, ফাদ্দালনা, আমি শ্রেষ্ঠত্ব দিয়েছি। আর পাঠককে বলে এগুলোর আসল চেহারাটা চিনে নিতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Seekers Set Side by Side",
          "bn": "দুই সন্ধানী, মুখোমুখি"
        },
        "p": [
          {
            "en": "Two commentators read the pronoun differently. For at-Tabari, \"them\" are the two parties just described in 17:18 and 17:19: one wants the hasty abode, seeks it and works for it; the other wants the Hereafter and strives for it, certain of Allah's reward for his striving. Al-Baghawi says the same in a phrase: the seeker of the fleeting and the seeker of the Hereafter. On this reading the comparison is not between the rich and the poor at all. It is between two kinds of wanting, and the favour lies in which way a person is turned.",
            "bn": "দুজন তাফসীরকার সর্বনামটি অন্যভাবে পড়েন। তাবারীর মতে \"তাদের\" বলতে ১৭:১৮ ও ১৭:১৯ আয়াতে বর্ণিত দুই দল। একজন চায় তাড়াহুড়ার দুনিয়া, তা-ই খোঁজে, তার জন্যই কাজ করে। অন্যজন চায় আখিরাত, তার জন্য চেষ্টা করে, নিজের চেষ্টার জন্য আল্লাহর পুরস্কারে পূর্ণ বিশ্বাস রেখে। বাগাভী একই কথা বলেন এক বাক্যাংশে: নগদের সন্ধানী আর আখিরাতের সন্ধানী। এ পাঠে তুলনাটা ধনী-গরিবের মধ্যে নয়। তুলনা দুই রকম চাওয়ার মধ্যে, আর অনুগ্রহটা হলো মানুষটির মুখ কোন দিকে ফেরানো, সেখানে।"
          },
          {
            "en": "At-Tabari then answers the verse's \"how\" in his own order. We favoured one party over the other in that We made this one see his right course, guided him to the path that is most upright, and eased him toward what is better guided and more sound; and We forsook the other, led him astray from the way of truth, and covered his sight from the path of right conduct. His phrase for the first, the path that is most upright, echoes the word aqwam that 17:9 uses of what the Qur'an guides to.",
            "bn": "এরপর আয়াতের \"কীভাবে\" প্রশ্নের জবাব তাবারী দেন নিজের ক্রমে। আমি একটি দলকে অন্য দলের উপর শ্রেষ্ঠত্ব দিয়েছি এভাবে: এ জনকে তার সঠিক পথ দেখিয়েছি, সবচেয়ে সরল পথে চালিয়েছি, আর যা বেশি হেদায়েতপূর্ণ ও বেশি সঠিক, তার দিকে তার জন্য সহজ করে দিয়েছি। আর অন্যজনকে আমি সাহায্যহীন ছেড়ে দিয়েছি, সত্যের পথ থেকে বিপথে নিয়েছি, আর সঠিক আচরণের পথ থেকে তার দৃষ্টি ঢেকে দিয়েছি। প্রথমজনের জন্য তাঁর শব্দ, সবচেয়ে সরল পথ, মনে করিয়ে দেয় আকওয়াম শব্দটি, যা ১৭:৯ আয়াতে কুরআনের দেখানো পথের বেলায় এসেছে।"
          },
          {
            "en": "Both readings stand in the sources, and this article keeps both without choosing. Ibn Kathir, as-Sa'di, al-Qurtubi and al-Muyassar read worldly provision and circumstance; at-Tabari and al-Baghawi read the two seekers of the verses before. At-Tabari's account names guidance and forsaking as Allah's acts, in the order given above. Theologians have long debated how such statements sit with human choice; that debate lies outside this verse, and we report his words as he gives them and take no side in it.",
            "bn": "সূত্রে দুই পাঠই আছে, আর এ লেখা কোনোটিকে বেছে না নিয়ে দুটোই রাখে। ইবন কাসীর, সা'দী, কুরতুবী ও মুয়াসসার পড়েন দুনিয়ার রিযিক ও অবস্থার কথা। তাবারী ও বাগাভী পড়েন আগের আয়াতের দুই সন্ধানীর কথা। তাবারীর বর্ণনায় হেদায়েত দেওয়া আর সাহায্যহীন ছেড়ে দেওয়া দুটোই আল্লাহর কাজ, উপরের ক্রমে। মানুষের ইচ্ছার সঙ্গে এমন কথা কীভাবে মেলে, তা নিয়ে আলেমদের মধ্যে দীর্ঘ আলোচনা আছে। সে আলোচনা এ আয়াতের বাইরে। আমরা তাঁর কথা যেমন আছে তেমনই জানাই, কোনো পক্ষ নিই না।"
          }
        ]
      },
      {
        "h": {
          "en": "Steps Up and Steps Down",
          "bn": "উপরে ধাপ, নিচে খাদ"
        },
        "p": [
          {
            "en": "The second half reads: wa-la'l-akhiratu akbaru darajatin wa-akbaru tafdila, and the Hereafter is greater in degrees and greater in distinction. Greater for whom? Al-Qurtubi and al-Muyassar answer in two words: for the believers. At-Tabari, keeping to his two parties, says the party that wants the Hereafter is greater in degrees in the next abode, one above another, because their stations in Paradise differ by their deeds; and greater in distinction than the favour given the other party in this world, in what was spread out for them there.",
            "bn": "আয়াতের দ্বিতীয় অংশ: ওয়া লাল-আখিরাতু আকবারু দারাজাতিন ওয়া আকবারু তাফদীলা, আর আখিরাত মর্যাদার স্তরে আরও বড়, শ্রেষ্ঠত্বেও আরও বড়। কার জন্য বড়? কুরতুবী ও মুয়াসসার দুই শব্দে উত্তর দেন: মু'মিনদের জন্য। তাবারী তাঁর দুই দলের পাঠেই থাকেন। তাঁর মতে আখিরাত-প্রত্যাশী দলের মর্যাদার স্তর পরকালে বড়, একজন আরেকজনের উপরে, কারণ জান্নাতে তাদের অবস্থান আমল অনুযায়ী ভিন্ন। আর তাদের শ্রেষ্ঠত্ব বড় সেই অনুগ্রহের চেয়ে, যা অন্য দলকে দুনিয়াতে দেওয়া হয়েছিল, যা তাদের জন্য সেখানে ছড়িয়ে দেওয়া হয়েছিল।"
          },
          {
            "en": "Qatadah, in at-Tabari's report, says the same of Paradise alone: the believers have stations there, and merits according to their deeds. Ibn Kathir measures a wider span. Their difference in the Hereafter, he says, is greater than in this world, for some will be in the darakat, the levels of Hell, with its chains and fetters, and some in the lofty darajat, the degrees of Paradise, with its bliss and joy. Then he adds a second step: the people of the levels differ among themselves, just as the people of the degrees do.",
            "bn": "তাবারীর বর্ণনায় কাতাদাও শুধু জান্নাতের কথাই বলেন: সেখানে মু'মিনদের আছে নানা অবস্থান, আর আমল অনুযায়ী নানা মর্যাদা। ইবন কাসীর মাপেন আরও বড় পরিসর। তাঁর মতে আখিরাতে মানুষে মানুষে ফারাক দুনিয়ার চেয়ে বড়। কেউ থাকবে জাহান্নামের দারাকাতে, তার নিচের স্তরগুলোতে, শিকল আর বেড়ির মধ্যে। কেউ থাকবে জান্নাতের উঁচু দারাজাতে, তার নিয়ামত আর আনন্দের মধ্যে। এরপর তিনি আরেক ধাপ যোগ করেন: নিচের স্তরের লোকেরাও নিজেদের মধ্যে ভিন্ন, ঠিক যেমন উপরের স্তরের লোকেরা।"
          },
          {
            "en": "As-Sa'di takes the same wide view and states it as a rule: there is no ratio at all, in any respect, between the delight of this world and that of the Hereafter. How far apart, he asks, is the person in the high chambers, amid varied pleasures, joy and good things, from the person turning over in the Blaze under painful punishment, on whom the anger of the Merciful Lord has fallen. And within each of the two abodes, he adds, the disparity among its people is more than anyone could count.",
            "bn": "সা'দীও এই বড় পরিসরটাই দেখেন, আর একে নিয়মের মতো বলেন: দুনিয়ার নিয়ামত ও স্বাদের সঙ্গে আখিরাতের কোনো দিক থেকেই কোনো তুলনা চলে না। তিনি প্রশ্ন রাখেন, উঁচু প্রাসাদে নানা স্বাদ, আনন্দ আর কল্যাণের মধ্যে থাকা মানুষটি থেকে জাহান্নামে যন্ত্রণাদায়ক শাস্তিতে ছটফট করা মানুষটির দূরত্ব কত, যার উপর দয়াময় রবের ক্রোধ নেমে এসেছে? তিনি যোগ করেন, দুই জগতের প্রত্যেকটির ভেতরেও বাসিন্দাদের মধ্যে এত ফারাক, যা কেউ গুনে শেষ করতে পারবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Shared Out Only Once",
          "bn": "ভাগ হবে একবারই"
        },
        "p": [
          {
            "en": "So the commentators measure two different spans. Al-Qurtubi, al-Muyassar and at-Tabari speak of the degrees among the believers; Ibn Kathir and as-Sa'di stretch the measure from the top of Paradise to the depths of Hell. The verse's comparison reads differently in each, and this article keeps both measures side by side. What al-Qurtubi adds next gives the verse its edge, whichever span a reader prefers, because it says why the second gap matters more than the first.",
            "bn": "তাহলে তাফসীরকারেরা দুটি আলাদা পরিসর মাপছেন। কুরতুবী, মুয়াসসার ও তাবারী বলেন মু'মিনদের পরস্পরের স্তরের কথা। ইবন কাসীর ও সা'দী মাপটা টেনে নেন জান্নাতের চূড়া থেকে জাহান্নামের গভীর পর্যন্ত। দুই পাঠে আয়াতের তুলনাটা দুইভাবে শোনায়, আর এ লেখা দুটো মাপই পাশাপাশি রাখে। এরপর কুরতুবী যা যোগ করেন, তা যে পরিসরই ধরা হোক, আয়াতের ধার বাড়িয়ে দেয়। কারণ তিনি বলেন, দ্বিতীয় ফারাকটা কেন প্রথমটার চেয়ে বেশি গুরুত্বপূর্ণ।"
          },
          {
            "en": "His words: the disbeliever, even if he is given ample provision in this world for a time, and the believer is kept short for a time, the Hereafter is divided only once, according to their deeds; and whoever misses anything of it will not make it up there. The worldly shares come round again and again; a person can be poor at thirty and comfortable at fifty. The share of the Hereafter has no second round. That is why the verse can call the first gap real and still call the second greater.",
            "bn": "তাঁর কথা: কাফিরকে দুনিয়াতে কোনো এক সময় রিযিকে প্রশস্ততা দেওয়া হলেও, আর মু'মিনকে কোনো এক সময় টানাটানিতে রাখা হলেও, আখিরাত ভাগ হয় একবারই, তাদের আমল অনুযায়ী। আর সেখানে যার কিছু ছুটে যায়, সে তা আর ফিরে পায় না। দুনিয়ার ভাগ ঘুরে ঘুরে আসে। ত্রিশে যে গরিব, পঞ্চাশে সে সচ্ছল হতে পারে। আখিরাতের ভাগে দ্বিতীয় দফা নেই। এ কারণেই আয়াত প্রথম ফারাককে সত্যি বলেও দ্বিতীয়টিকে বলতে পারে আরও বড়।"
          },
          {
            "en": "The wording itself sets up the comparison. The verse uses one root, f-d-l, for both halves: faddalna, We have favoured, for this world, and tafdila, distinction, for the next. It then repeats akbaru, greater, twice, once for degrees and once for distinction. The reader is asked to set a favour beside a favour of the same kind, and to find the second larger in both its steps and its scale. The worldly gap is not denied; it is placed beside a bigger one.",
            "bn": "শব্দগুলোই তুলনাটা সাজিয়ে দেয়। দুই অংশেই আয়াত ব্যবহার করে একই ধাতু, ফ-দ-ল। দুনিয়ার জন্য ফাদ্দালনা, আমি শ্রেষ্ঠত্ব দিয়েছি। আখিরাতের জন্য তাফদীলা, শ্রেষ্ঠত্ব। তারপর আকবারু, আরও বড়, শব্দটি আসে দুবার, একবার স্তরের জন্য, একবার শ্রেষ্ঠত্বের জন্য। পাঠককে বলা হয় একই জাতের দুই অনুগ্রহ পাশাপাশি রাখতে, আর দেখতে যে দ্বিতীয়টি ধাপেও বড়, মাপেও বড়। দুনিয়ার ফারাক অস্বীকার করা হয়নি। তাকে রাখা হয়েছে আরও বড় এক ফারাকের পাশে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Star Low on the Horizon",
          "bn": "দিগন্তের দূর তারা"
        },
        "p": [
          {
            "en": "Ibn Kathir supports the size of that gap with two narrations. The first he gives without naming a source: Paradise has a hundred degrees, and between every two of them is as between heaven and earth. That saying is in Sahih al-Bukhari (2790), from Abu Hurayra (RA), where the Prophet ﷺ says the hundred degrees are prepared by Allah for those who strive in His cause, and tells his listeners that when they ask Allah, they should ask for al-Firdaus. Al-Bukhari does not place it under this verse; Ibn Kathir brings it here.",
            "bn": "ফারাকটা কত বড়, ইবন কাসীর তা বোঝাতে দুটি বর্ণনা আনেন। প্রথমটি তিনি কোনো সূত্রের নাম না নিয়ে বলেন: জান্নাতের একশটি স্তর, আর প্রতি দুই স্তরের মাঝে আসমান-জমিনের দূরত্ব। কথাটি সহীহ বুখারীতে (২৭৯০) আছে, আবু হুরায়রা (রাঃ) থেকে। সেখানে নবী ﷺ বলেন, এই একশ স্তর আল্লাহ প্রস্তুত রেখেছেন তাঁর পথে সংগ্রামকারীদের জন্য। আর শ্রোতাদের বলেন, আল্লাহর কাছে চাইলে ফিরদাউস চাইবে। বুখারী একে এ আয়াতের অধীনে আনেননি, ইবন কাসীর এনেছেন এখানে।"
          },
          {
            "en": "The second he says is in the two Sahihs, about the people of Paradise seeing those above them like a distant star. The wording confirmed here is al-Bukhari's (3256), from Abu Sa'id al-Khudri (RA). The Prophet (ﷺ) said, \"The people of Paradise will look at the dwellers of the lofty mansions (i.e. a superior place in Paradise) in the same way as one looks at a brilliant star far away in the East or in the West on the horizon; all that is because of their superiority over one another (in rewards).\"",
            "bn": "দ্বিতীয়টি, তাঁর ভাষায়, দুই সহীহ গ্রন্থে আছে: জান্নাতবাসীরা তাদের উপরের লোকদের দেখবে দূরের তারার মতো। এখানে যে শব্দরূপ যাচাই করা হয়েছে, তা বুখারীর (৩২৫৬), আবু সাঈদ খুদরী (রাঃ) থেকে। নবী ﷺ বলেছেন, \"জান্নাতবাসীরা তাদের উপরের সুউচ্চ প্রাসাদের বাসিন্দাদের এমনভাবে দেখবে, যেমন কেউ পূর্ব বা পশ্চিম দিগন্তে দূরে মিলিয়ে যেতে থাকা একটি উজ্জ্বল তারা দেখে। এ তাদের পরস্পরের মর্যাদার ফারাকের কারণে।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "The hadith continues: 'On that the people said, \"O Allah's Messenger (ﷺ)! Are these lofty mansions for the prophets which nobody else can reach? The Prophet (ﷺ) replied,\" No! \"By Allah in whose Hands my life is, these are for the men who believed in Allah and also believed in the Apostles.\"' It is in al-Bukhari's Sahih, and he does not tie it to this verse. Its reason clause, li-tafadul ma baynahum, uses the verse's own root. At-Tabari also relays from Qatadah a report \"mentioned to us\" on the same theme, without a chain to the Prophet ﷺ; we only note it.",
            "bn": "হাদীসটি এগিয়ে চলে: লোকেরা বলল, \"হে আল্লাহর রাসূল, এগুলো তো নবীদের মর্যাদা, অন্য কেউ সেখানে পৌঁছাতে পারবে না।\" তিনি বললেন, \"পারবে। যাঁর হাতে আমার প্রাণ, তাঁর কসম, তারা এমন মানুষ, যারা আল্লাহর উপর ঈমান এনেছে আর রাসূলদের সত্য বলে মেনেছে।\" (আমাদের অনুবাদ) হাদীসটি বুখারীর সহীহ গ্রন্থে আছে, তবে তিনি একে এ আয়াতের সঙ্গে জোড়েননি। এর কারণ-বাক্য, লি-তাফাদুলি মা বাইনাহুম, আয়াতের ধাতুটিই ব্যবহার করে। তাবারী কাতাদা থেকে এ বিষয়ে 'আমাদের জানানো হয়েছে' বলে একটি বর্ণনাও আনেন, নবী ﷺ পর্যন্ত কোনো সনদ ছাড়া। আমরা শুধু এর উল্লেখ করছি।"
          }
        ]
      },
      {
        "h": {
          "en": "Rank Here Is No Verdict",
          "bn": "দুনিয়ার পদ কোনো রায় নয়"
        },
        "p": [
          {
            "en": "A verse that sets the favoured beside those given less is easy to misread, so this needs saying plainly. Worldly rank says nothing about a person's worth before Allah. Al-Qurtubi's own line grants that the disbeliever may be given more in this world for a time and the believer less. Ibn Kathir's and as-Sa'di's lists, wealth and poverty, beauty and plainness, long life and short, knowledge and ignorance, are things Allah distributes. They are not presented as signs of who is dear to Him.",
            "bn": "যে আয়াত বেশি পাওয়া মানুষকে কম পাওয়া মানুষের পাশে দাঁড় করায়, তার ভুল পাঠ সহজ। তাই কথাটা সোজাসুজি বলা দরকার। দুনিয়ার পদমর্যাদা আল্লাহর কাছে কারও মূল্য সম্পর্কে কিছুই বলে না। কুরতুবীর নিজের কথাতেই আছে, কোনো এক সময় কাফিরকে দুনিয়ায় বেশি দেওয়া হতে পারে, আর মু'মিনকে কম। ইবন কাসীর ও সা'দীর তালিকার জিনিসগুলো, ধন ও দারিদ্র্য, সৌন্দর্য ও সাধারণ চেহারা, দীর্ঘ ও অল্প আয়ু, জ্ঞান ও অজ্ঞতা, এগুলো আল্লাহর বণ্টন। কে তাঁর প্রিয়, এগুলোকে তার আলামত হিসেবে পেশ করা হয়নি।"
          },
          {
            "en": "The verse therefore licenses nothing against anyone. It gives no ground to look down on the poor, the plain, the slow learner or the family that buried a child young, and none to label any living person or community as high or low before Allah on the strength of what they hold. Nor, on at-Tabari's reading, does it let anyone name another as among the forsaken; that knowledge belongs to Allah. The look the verse commands is turned first on the pattern, and then on oneself.",
            "bn": "কাজেই এ আয়াত কারও বিরুদ্ধে কোনো অনুমতি দেয় না। গরিব, সাধারণ চেহারার মানুষ, ধীরে শেখা মানুষ, কিংবা যে পরিবার অল্প বয়সে সন্তান হারিয়েছে, তাদের ছোট করে দেখার কোনো ভিত্তি এতে নেই। কারও হাতে কী আছে, তা দেখে জীবিত কোনো মানুষ বা জনগোষ্ঠীকে আল্লাহর কাছে উঁচু বা নিচু বলে চিহ্নিত করারও কোনো সুযোগ নেই। তাবারীর পাঠেও কেউ অন্য কাউকে সাহায্যবঞ্চিতদের দলে ফেলতে পারে না। সে জ্ঞান আল্লাহর। আয়াত যে দেখার আদেশ দেয়, তা আগে পড়ে ধারাটির উপর, তারপর নিজের উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Measuring the Wider Gap",
          "bn": "বড় ফারাকটার মাপ"
        },
        "p": [
          {
            "en": "Most of us make the comparison this verse describes every day without meaning to: a salary, a house, a child's marks, how someone else looks in a photograph. The verse does not call those gaps imaginary. It says, look how We have favoured some over others. What it adds is a second and larger measure, and an order of looking: first see the gaps of this world for what they are, then lift the eye to the ones that will not shift.",
            "bn": "এ আয়াত যে তুলনার কথা বলে, আমাদের বেশির ভাগই না চাইতেও তা রোজ করি: বেতন, বাড়ি, সন্তানের পরীক্ষার নম্বর, ছবিতে অন্য কাউকে কেমন দেখায়। আয়াত এসব ফারাককে কাল্পনিক বলে না। বলে, দেখো, আমি কীভাবে কাউকে কারও উপর শ্রেষ্ঠত্ব দিয়েছি। সঙ্গে যোগ করে আরও বড় এক মাপকাঠি, আর দেখার একটা ক্রম। আগে দুনিয়ার ফারাকগুলোকে তাদের আসল রূপে দেখুন, তারপর চোখ তুলুন সেই ফারাকের দিকে, যা আর বদলাবে না।"
          },
          {
            "en": "If as-Sa'di is right that there is no ratio between the two, then envy spent on the worldly gap is aimed at the smaller thing, and the larger gap is still open while deeds can be done. The verse that follows, 17:22, turns at once to a command: set up no other god beside Allah. Whoever has more here holds a trust, and whoever has less has not been judged. The degrees that last are still being earned, and the verse asks where one's eyes are fixed.",
            "bn": "সা'দীর কথা মতো দুইয়ের মধ্যে যদি কোনো তুলনাই না চলে, তবে দুনিয়ার ফারাক নিয়ে যত হিংসা, সবই ছোট জিনিসের পেছনে খরচ হচ্ছে। আর বড় ফারাকটা এখনো খোলা, যতক্ষণ আমল করার সময় আছে। পরের আয়াত ১৭:২২ সঙ্গে সঙ্গে চলে যায় এক আদেশে: আল্লাহর সঙ্গে অন্য কোনো ইলাহ স্থির কোরো না। এখানে যার বেশি আছে, সে একটি আমানত বহন করছে। যার কম আছে, তার বিচার হয়ে যায়নি। টিকে থাকা স্তরগুলো এখনো অর্জনের সময় চলছে। আয়াত জানতে চায়, আপনার চোখ কোথায় স্থির।"
          }
        ]
      }
    ]
  },
  "17:23-24": {
    "sections": [
      {
        "h": {
          "en": "A Command, Not a Fate",
          "bn": "হুকুম, তাকদির নয়"
        },
        "p": [
          {
            "en": "Wa-qada rabbuka: and your Lord has decreed. The verse follows straight on from 17:22, do not set up another god with Allah, and as-Sa'di joins them: having forbidden shirk, Allah now commands tawhid, by a religious decree and a legal command. At-Tabari reports amara, He commanded, from Ibn Abbas (RA) and Qatada. He also tells of a man who had divorced his wife three times and said Allah had decreed it for him; al-Hasan answered that Allah had commanded no such thing, and recited this verse.",
            "bn": "ওয়া কাদা রব্বুকা: আর আপনার রব ফয়সালা দিয়েছেন। ঠিক আগের আয়াত ১৭:২২ বলেছে, আল্লাহর সঙ্গে অন্য কোনো ইলাহ দাঁড় করাবেন না। সা'দী দুটোকে জুড়ে দেন: শিরক নিষেধ করার পর আল্লাহ এবার তাওহীদের হুকুম দিচ্ছেন, আর এই ফয়সালা দ্বীনি ফয়সালা, শরীয়তের হুকুম। তাবারী ইবনে আব্বাস (রাঃ) ও কাতাদা থেকে অর্থ বর্ণনা করেন: আমারা, তিনি আদেশ করেছেন। তিনি এক লোকের ঘটনাও আনেন। লোকটি স্ত্রীকে তিনটি তালাক দিয়ে বলেছিল, আল্লাহ তো আমার ভাগ্যে এটাই লিখেছেন। হাসান জবাব দিলেন, আল্লাহ এমন কোনো হুকুম দেননি, তারপর এই আয়াত পড়ে শোনালেন।"
          },
          {
            "en": "Al-Qurtubi takes the point further. Qada has several senses in the Qur'an: command, creation, judgment, completion, will and covenant. Because the word can bear all of these, he says, it may not be stated without qualification that sins happen by Allah's qada, since if command is meant, all agree it cannot be said: Allah does not command indecency. Here the sense is command, and he gathers the glosses into three verbs: Allah commanded, obliged and made binding. What follows is therefore not advice but an obligation.",
            "bn": "কুরতুবী কথাটা আরও এগিয়ে নেন। কুরআনে কাদা শব্দের অর্থ একাধিক: আদেশ, সৃষ্টি, বিচার, শেষ করা, ইচ্ছা আর অঙ্গীকার। শব্দটা এতগুলো অর্থ বহন করে বলে তিনি সতর্ক করেন, গুনাহ আল্লাহর কাদা অনুযায়ী ঘটে, এ কথা ঢালাওভাবে বলা চলে না। কারণ কাদা মানে যদি আদেশ হয়, তবে সবাই একমত যে এমন বলা নাজায়েজ, আল্লাহ অশ্লীলতার আদেশ দেন না। এখানে অর্থ আদেশ। কুরতুবী সব ব্যাখ্যাকে তিনটি ক্রিয়ায় গুছিয়ে দেন: আদেশ করেছেন, অপরিহার্য করেছেন, ফরজ করেছেন। তাই সামনে যা আসছে, তা পরামর্শ নয়, দায়িত্ব।"
          },
          {
            "en": "Several reports concern the wording itself. At-Tabari, from Qatada, says the reading of Ibn Mas'ud (RA) had wassa, He enjoined; he reports a codex on the reading of Ubayy ibn Ka'b (RA) with wa-wassa; and he records that ad-Dahhak read wa-wassa, claiming the waw had run into the sad and become a qaf. Al-Qurtubi carries these, and adds that Abu Hatim refused to accept that Ibn Abbas (RA) ever said so, warning that heretics would use it against the mushaf. The received text reads qada, and every gloss gives one sense.",
            "bn": "শব্দটির পাঠ নিয়েও কয়েকটি বর্ণনা আছে। তাবারী কাতাদা থেকে বর্ণনা করেন, ইবনে মাসউদ (রাঃ)-এর পাঠে ছিল ওয়াসসা, অর্থাৎ তিনি নির্দেশ দিয়েছেন। উবাই ইবনে কা'ব (রাঃ)-এর পাঠ অনুযায়ী লেখা এক মুসহাফেও ছিল ওয়া ওয়াসসা। দাহহাক নিজেও ওয়া ওয়াসসা পড়তেন। তাঁর দাবি, ওয়াও অক্ষর সোয়াদের গায়ে লেগে গিয়ে কাফ হয়ে গেছে। কুরতুবী এসব বর্ণনা আনেন, সঙ্গে এটাও জানান যে আবু হাতিম মানতে রাজি হননি ইবনে আব্বাস (রাঃ) এমন কথা বলেছেন। তাঁর আশঙ্কা ছিল, ধর্মদ্রোহীরা এ দিয়ে মুসহাফের ওপর আঘাত হানবে। প্রচলিত পাঠ কাদা, আর সব ব্যাখ্যার অর্থ একটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "His Right, Then Theirs",
          "bn": "আগে তাঁর হক, তারপর তাঁদের"
        },
        "p": [
          {
            "en": "Wa-bil-walidayni ihsana: and to the two parents, excellent treatment. At-Tabari explains the grammar: He commanded you to do good to your parents, with the particle an dropped, so the one verb qada governs both clauses. Ibn Kathir draws the consequence: this is why Allah joined dutifulness to parents with His own worship, citing 31:14, be grateful to Me and to your parents. Al-Qurtubi pairs them with the same verse. As-Sa'di gives the reason: the parents are the cause of the servant's existence, and their love and nearness make the right firm.",
            "bn": "ওয়া বিল ওয়ালিদাইনি ইহসানা: আর মা-বাবার সঙ্গে উত্তম আচরণ। তাবারী ব্যাকরণটা খুলে বলেন। আসল কথা হলো, তিনি আপনাদের আদেশ করেছেন মা-বাবার প্রতি সদাচরণ করতে। মাঝখানের আন অব্যয়টি বাদ পড়েছে, ফলে কাদা একটি ক্রিয়াই দুই বাক্যাংশকে ধরে রেখেছে। ইবনে কাসীর এখান থেকে সিদ্ধান্ত টানেন: এ কারণেই আল্লাহ নিজের ইবাদতের সঙ্গে মা-বাবার প্রতি সদ্ব্যবহারকে জুড়ে দিয়েছেন। প্রমাণ হিসেবে আনেন ৩১:১৪, আমার শুকরিয়া আদায় করো এবং তোমার মা-বাবারও। কুরতুবীও একই আয়াত দিয়ে দুটোকে জোড়েন। সা'দী কারণ বলেন: মা-বাবাই বান্দার অস্তিত্বের মাধ্যম, আর সন্তানের প্রতি তাঁদের ভালোবাসা ও নৈকট্য এই হককে মজবুত করে।"
          },
          {
            "en": "Al-Qurtubi attaches a hadith to this pairing, and it is in Sahih al-Bukhari 527, from Abdullah (RA): I asked the Prophet ﷺ which deed is most beloved to Allah. He said: prayer at its time. I said: then which? He said: then dutifulness to the parents. I said: then which? He said: jihad in the way of Allah. Abdullah said: he told me these, and had I asked for more he would have told me more. Its grading is al-Bukhari's placing it in his Sahih. Al-Qurtubi notes the ordering by thumma, then.",
            "bn": "এই জোড়ার সঙ্গে কুরতুবী একটি হাদীস যুক্ত করেন। সেটি আছে সহীহ বুখারী ৫২৭-এ, আবদুল্লাহ (রাঃ) থেকে: আমি নবী ﷺ-কে জিজ্ঞেস করলাম, কোন আমল আল্লাহর কাছে সবচেয়ে প্রিয়? তিনি বললেন, সময়মতো নামাজ। বললাম, তারপর কোনটি? বললেন, তারপর মা-বাবার সঙ্গে সদ্ব্যবহার। বললাম, তারপর কোনটি? বললেন, আল্লাহর পথে জিহাদ। আবদুল্লাহ বলেন, তিনি আমাকে এগুলো বললেন, আরও জানতে চাইলে আরও বলতেন। এর মান হলো ইমাম বুখারী একে নিজের সহীহতে রেখেছেন। কুরতুবী খেয়াল করিয়ে দেন, ক্রমগুলো সাজানো হয়েছে সুম্মা, অর্থাৎ তারপর, দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "When Age Comes Home",
          "bn": "ঘরে যখন বার্ধক্য আসে"
        },
        "p": [
          {
            "en": "Imma yablughanna 'indaka al-kibara ahaduhuma aw kilahuma: if one of them or both reach old age with you. Al-Qurtubi asks why old age is singled out. It is when they most need dutifulness, because weakness has changed them; they now depend on the child, who must tend them in their age as they tended him in his childhood. He adds a second reason: a long stay under one roof ordinarily breeds a sense of burden and weariness, until anger shows, and the least of it is a sigh of irritation.",
            "bn": "ইম্মা ইয়াবলুগান্না ইনদাকাল কিবারা আহাদুহুমা আও কিলাহুমা: তাঁদের একজন বা দুজনই যদি আপনার কাছে বার্ধক্যে পৌঁছান। কুরতুবী প্রশ্ন তোলেন, বার্ধক্যের কথা আলাদা করে কেন? কারণ এ সময়েই তাঁদের সদ্ব্যবহারের প্রয়োজন সবচেয়ে বেশি। দুর্বলতা তাঁদের অবস্থা বদলে দিয়েছে, এখন তাঁরা সন্তানের ওপর নির্ভরশীল। শৈশবে তাঁরা যেভাবে তার দেখাশোনা করেছেন, এখন বার্ধক্যে তাকে সেভাবে তাঁদের দেখাশোনা করতে হবে। কুরতুবী আরেকটি কারণও বলেন। এক ছাদের নিচে দীর্ঘদিন থাকলে সাধারণত মানুষ ভার বোধ করে, বিরক্তি জমে, একসময় রাগ বেরিয়ে আসে। তার সবচেয়ে হালকা রূপ হলো বিরক্তির একটা দীর্ঘশ্বাস।"
          },
          {
            "en": "The verb has two readings. At-Tabari reports that most readers of Madinah and Basrah, with some Kufans, read yablughanna, singular, agreeing with ahaduhuma, one of them; most Kufan readers read yablughanni, dual, referring back to the parents, with one of them or both as a fresh clause. Al-Baghawi names Hamzah and al-Kisa'i for the dual. At-Tabari prefers the singular, since the command about parents ends at ihsana and a new sentence begins with imma. Either way, the case of just one parent is named outright.",
            "bn": "ক্রিয়াটির দুটি পাঠ আছে। তাবারী জানান, মদীনা ও বসরার অধিকাংশ কারী এবং কূফার কয়েকজন পড়েছেন ইয়াবলুগান্না, একবচনে, যা আহাদুহুমা অর্থাৎ তাঁদের একজনের সঙ্গে মেলে। কূফার অধিকাংশ কারী পড়েছেন ইয়াবলুগান্নি, দ্বিবচনে, যা আগের মা-বাবার দিকে ফেরে। সে ক্ষেত্রে একজন বা দুজনই অংশটা নতুন বাক্যের শুরু। বাগাভী দ্বিবচন পাঠের কারী হিসেবে হামযা ও কিসাঈর নাম বলেন। তাবারী একবচন পাঠকে অগ্রাধিকার দেন। তাঁর যুক্তি, মা-বাবা সংক্রান্ত আদেশ ইহসানা শব্দে শেষ হয়েছে, আর ইম্মা দিয়ে নতুন বাক্য শুরু। যে পাঠই হোক, মা-বাবার কেবল একজনের বার্ধক্যের কথাও আয়াতে স্পষ্ট করে বলা আছে।"
          },
          {
            "en": "Al-Qurtubi and Ibn Kathir both attach to this clause a hadith that, Ibn Kathir notes, Muslim recorded. In Sahih Muslim 2551, from Abu Hurayrah (RA), Allah's Messenger ﷺ said: may his nose be rubbed in the dust, then may his nose be rubbed in the dust, then may his nose be rubbed in the dust. It was said: who, Messenger of Allah? He said: whoever finds his parents in old age, one of them or both, and then does not enter Paradise. Ibn Kathir calls the route sahih; Muslim's grading is its place in his Sahih.",
            "bn": "কুরতুবী ও ইবনে কাসীর দুজনেই এই অংশের সঙ্গে একটি হাদীস যুক্ত করেন, যা ইবনে কাসীরের ভাষ্যমতে ইমাম মুসলিম বর্ণনা করেছেন। সহীহ মুসলিম ২৫৫১-এ আবু হুরায়রা (রাঃ) থেকে বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন: তার নাক ধুলোয় মলিন হোক, তারপর তার নাক ধুলোয় মলিন হোক, তারপর তার নাক ধুলোয় মলিন হোক। জিজ্ঞেস করা হলো, কে সে, হে আল্লাহর রাসূল? তিনি বললেন, যে তার মা-বাবার একজনকে বা দুজনকেই বার্ধক্যে পেল, তারপরও জান্নাতে প্রবেশ করল না। ইবনে কাসীর এই সূত্রকে সহীহ বলেছেন, আর মুসলিমের মূল্যায়ন হলো তিনি এটি নিজের সহীহতে রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Less Than a Word",
          "bn": "একটা শব্দেরও কম"
        },
        "p": [
          {
            "en": "Fa-la taqul lahuma uff: do not say to them uff. Ibn Kathir and al-Muyassar give one gloss: let them hear nothing bad from you, not even uff, the lowest rank of bad speech. As-Sa'di calls it the lowest grade of harm, named to point to everything above it. At-Tabari turns it into patience: do not say uff at anything you see from them that people find hard to bear, but bear it and count your patience toward reward, as they were patient with you when you were small.",
            "bn": "ফালা তাকুল লাহুমা উফ: তাঁদের উফ বলবেন না। ইবনে কাসীর ও মুয়াসসারের ব্যাখ্যা একই: আপনার মুখ থেকে তাঁরা যেন কোনো মন্দ কথা না শোনেন, এমনকি উফও না, যা মন্দ কথার সবচেয়ে নিচের স্তর। সা'দীর ভাষায় এটি কষ্ট দেওয়ার সবচেয়ে নিচু ধাপ। এর উল্লেখ দিয়ে তার ওপরের সব কিছুর দিকে ইঙ্গিত করা হয়েছে। তাবারী একে সবরের শিক্ষা হিসেবে পড়েন। তাঁদের কারও কাছ থেকে এমন কিছু দেখলে যা মানুষের কাছে কষ্টকর লাগে, উফ বলবেন না। বরং সয়ে নিন, আর সেই সবরের প্রতিদান আল্লাহর কাছে আশা করুন, যেমন ছোটবেলায় তাঁরা আপনার বেলায় সবর করেছেন।"
          },
          {
            "en": "Mujahid, in at-Tabari and al-Baghawi, gives a concrete case: if they reach an age when they soil themselves, do not say uff in disgust while you clean them, as they cleaned you when you were small. Al-Qurtubi widens it: the verse is more general than this. Ma'arif al-Qur'an counts even a long breath, drawn after hearing what they said, as uff. Both relay a report from Ali (RA) that had anything been lower than uff, it would have been named; al-Qurtubi gives it as narrated, with no chain or grading, so it stands here as their report, not a graded hadith.",
            "bn": "তাবারী ও বাগাভীতে মুজাহিদ একটি বাস্তব ছবি দেন। তাঁরা যদি এমন বয়সে পৌঁছান যে মলমূত্র সামলাতে পারেন না, তবে পরিষ্কার করার সময় ঘৃণায় উফ বলবেন না। ছোটবেলায় তাঁরাও তো আপনাকে এভাবেই পরিষ্কার করেছেন। কুরতুবী কথাটা মেনে নিয়ে পরিসর বাড়ান: আয়াতের অর্থ এর চেয়ে ব্যাপক। মাআরিফুল কুরআন তাঁদের কথা শুনে লম্বা নিঃশ্বাস ফেলাকেও উফের মধ্যে গণ্য করে। কুরতুবী ও মাআরিফ দুটিতেই আলী (রাঃ) থেকে একটি বর্ণনা আছে: উফের চেয়ে নিচু কিছু থাকলে সেটারও উল্লেখ হতো। কুরতুবী এটি এনেছেন শুধু বর্ণিত আছে বলে, কোনো সনদ বা মান উল্লেখ করেননি। তাই এখানে এটি তাঁদের উদ্ধৃত বর্ণনা, মান যাচাই করা হাদীস নয়।"
          },
          {
            "en": "The word itself drew the grammarians. Al-Baghawi lists three readings: uffa, from Ibn Kathir (the reader, not the commentator), Ibn Amir and Ya'qub; uffin, from Abu Ja'far, Nafi' and Hafs; and uffi from the rest. The meaning is one, he says: a word of displeasure. At-Tabari counts six forms in Arabic and prefers uffi; al-Qurtubi counts ten. On its origin, al-Baghawi cites Abu Ubaydah: the grime on the fingers when you roll them. Al-Qurtubi cites al-Asma'i: uff is earwax and its partner tuff is nail-dirt, and use spread the word to anything irksome.",
            "bn": "শব্দটি নিয়ে ব্যাকরণবিদেরাও ভেবেছেন। বাগাভী তিনটি পাঠ উল্লেখ করেন: ইবনে কাসীর (এখানে কারী ইবনে কাসীর, মুফাসসির নন), ইবনে আমির ও ইয়াকুব পড়েছেন উফফা; আবু জা'ফর, নাফে' ও হাফস পড়েছেন উফফিন; বাকিরা উফফি। তাঁর মতে অর্থ একটাই: অপছন্দ প্রকাশের শব্দ। তাবারী আরবিতে এর ছয়টি রূপ গোনেন এবং উফফি পাঠকে অগ্রাধিকার দেন, আর কুরতুবী গোনেন দশটি। শব্দের উৎস নিয়ে বাগাভী আবু উবাইদার কথা আনেন: আঙুল ঘষলে যে ময়লা জমে। কুরতুবী আনেন আসমাঈর কথা: উফ হলো কানের ময়লা, আর তার জোড়া শব্দ তুফ নখের ময়লা। ব্যবহার বাড়তে বাড়তে শব্দটা বিরক্তিকর যে কোনো কিছুর জন্যই বলা হতে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Raised Hand, a Noble Word",
          "bn": "ধমক নয়, সম্মানের কথা"
        },
        "p": [
          {
            "en": "Wa la tanharhuma: and do not rebuke them. At-Tabari glosses it as do not chide them, and reports from 'Ata' ibn Abi Rabah: do not shake your hand at your parents. As-Sa'di defines it as scolding them and speaking to them roughly. Ibn Kathir reads the pair as a pattern: uff is the ugly word and the rebuke the ugly act, and having forbidden both, Allah commands their opposites, the good word and the good deed.",
            "bn": "ওয়ালা তানহারহুমা: আর তাঁদের ধমক দেবেন না। তাবারীর ব্যাখ্যা, তাঁদের ঝাড়ি দেবেন না। তিনি আতা ইবনে আবি রাবাহ থেকে বর্ণনা করেন: মা-বাবার দিকে হাত ঝাড়বেন না। সা'দীর সংজ্ঞায় এর মানে বকাঝকা করা আর রূঢ় ভাষায় কথা বলা। ইবনে কাসীর দুটোকে একটা ছক হিসেবে দেখেন। উফ হলো মন্দ কথা, ধমক মন্দ আচরণ। দুটোই নিষেধ করার পর আল্লাহ তাদের বিপরীতটার আদেশ দেন: ভালো কথা আর ভালো আচরণ।"
          },
          {
            "en": "Wa qul lahuma qawlan karima: and speak to them a noble word. At-Tabari reports from Ibn Jurayj, the best speech you can find, and from Qatada, soft and easy speech. Asked what this noble word was, Sa'id ibn al-Musayyib answered: the speech of a servant who has done wrong to a stern master. Al-Baghawi has Mujahid, and al-Qurtubi 'Ata', say: do not call them by their names, but say O my father, O my mother. As-Sa'di adds that it is speech they love, and that it differs with circumstances, customs and times.",
            "bn": "ওয়া কুল লাহুমা কাওলান কারীমা: আর তাঁদের সঙ্গে সম্মানের কথা বলুন। তাবারী ইবনে জুরাইজ থেকে আনেন, আপনার জানা সবচেয়ে সুন্দর কথা; আর কাতাদা থেকে, নরম ও সহজ কথা। সাঈদ ইবনুল মুসাইয়িবকে জিজ্ঞেস করা হয়েছিল, এই সম্মানের কথা কেমন? তিনি বলেছিলেন, কঠোর মনিবের সামনে অপরাধী গোলাম যেভাবে কথা বলে। বাগাভী মুজাহিদ থেকে এবং কুরতুবী আতা থেকে বর্ণনা করেন: তাঁদের নাম ধরে ডাকবেন না, বলুন আব্বা, বলুন আম্মা। সা'দী যোগ করেন, এমন কথা যা তাঁরা শুনতে ভালোবাসেন, আর অবস্থা, প্রথা ও যুগভেদে তার রূপ বদলায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Wing Lowered in Mercy",
          "bn": "রহমতে নামানো ডানা"
        },
        "p": [
          {
            "en": "Wa-khfid lahuma janaha adh-dhulli mina ar-rahmah: and lower to them the wing of humility, out of mercy. Al-Qurtubi calls it a metaphor for tenderness, taken from a bird spreading its wing over its young. He glosses dhull as softness: a person should hold himself before his parents in the best humility, in word, stillness and look, and never fix a hard stare on them, for that is the look of the angry. Ibn Kathir's gloss is short: be humble to them in your actions.",
            "bn": "ওয়াখফিদ লাহুমা জানাহায যুল্লি মিনার রহমাহ: আর রহমতের সঙ্গে তাঁদের জন্য বিনয়ের ডানা নামিয়ে দিন। কুরতুবী একে স্নেহ ও মমতার রূপক বলেন। ছবিটা এসেছে পাখির কাছ থেকে, যে বাচ্চার ওপর ডানা মেলে দেয়। তাঁর মতে যুল মানে কোমলতা। মা-বাবার সামনে মানুষ নিজেকে রাখবে সবচেয়ে সুন্দর বিনয়ে, কথায়, চুপ থাকায়, চাহনিতে। তাঁদের দিকে কড়া চোখে তাকাবে না, কারণ ওটা রাগী মানুষের চাহনি। ইবনে কাসীরের ব্যাখ্যা ছোট: কাজেকর্মে তাঁদের প্রতি বিনয়ী হোন।"
          },
          {
            "en": "Urwah ibn az-Zubayr, in at-Tabari and al-Baghawi, makes it practical: be gentle with them until you refuse nothing they love. At-Tabari sets the bound in the same breath: obey them in what they command, so long as it is no disobedience to Allah. Min ar-rahmah names the source. Al-Qurtubi says it marks a humility rising from mercy settled in the soul, not put on for use; Ma'arif warns against mere show; as-Sa'di says it is for mercy and reward, not fear of them or hope of their wealth.",
            "bn": "তাবারী ও বাগাভীতে উরওয়া ইবনুয যুবাইর কথাটাকে বাস্তবে নামিয়ে আনেন: তাঁদের সঙ্গে এতটা নরম হোন যে তাঁদের পছন্দের কোনো কিছুতে না বলবেন না। তাবারী সঙ্গে সঙ্গে সীমাও টেনে দেন: তাঁরা যা আদেশ করেন তা মানুন, যতক্ষণ তা আল্লাহর নাফরমানি না হয়। মিনার রহমাহ বলে দেয় এই বিনয়ের উৎস কোথায়। কুরতুবী বলেন, এ বিনয় জন্মায় মনের গভীরে থাকা রহমত থেকে, কাজ আদায়ের জন্য পরা মুখোশ থেকে নয়। মাআরিফ সতর্ক করে, এ যেন লোক দেখানো না হয়। সা'দীর মতে এর পেছনে থাকবে রহমত আর সওয়াবের আশা, তাঁদের ভয় বা তাঁদের সম্পদের লোভ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "As They Raised Me Small",
          "bn": "যেমন তাঁরা ছোটবেলায় লালন করেছেন"
        },
        "p": [
          {
            "en": "Wa qul rabbi-rhamhuma kama rabbayani saghira: and say, my Lord, have mercy on them as they raised me when I was small. At-Tabari paraphrases: incline to them with Your forgiveness and mercy, as they inclined to me in my childhood, until I could stand on my own. Qatada, in at-Tabari: this is how you have been taught; take Allah's teaching. As-Sa'di and al-Muyassar say to pray for them living and dead, and Ma'arif notes that this one instruction outlasts them.",
            "bn": "ওয়া কুল রব্বির হামহুমা কামা রব্বাইয়ানী সগীরা: আর বলুন, হে আমার রব, তাঁদের প্রতি রহম করুন, যেমন তাঁরা ছোটবেলায় আমাকে লালন করেছেন। তাবারীর ব্যাখ্যায় দোয়াটা এমন: আপনার মাগফিরাত ও রহমত দিয়ে তাঁদের দিকে ফিরুন, যেমন শৈশবে তাঁরা আমার দিকে ফিরেছিলেন, যতদিন না আমি নিজের পায়ে দাঁড়াতে পেরেছি। তাবারীতে কাতাদা বলেন: এভাবেই তোমাদের শেখানো হয়েছে, আল্লাহর শিক্ষা গ্রহণ করো। সা'দী ও মুয়াসসার বলেন, জীবিত অবস্থায় এবং মৃত্যুর পরেও তাঁদের জন্য দোয়া করতে হবে। মাআরিফ মনে করিয়ে দেয়, এই একটি নির্দেশ তাঁদের মৃত্যুর পরও কাজে থাকে।"
          },
          {
            "en": "Does the prayer cover parents who die as idolaters? Here there is a genuine disagreement. At-Tabari reports from Ibn Abbas (RA) and 'Ikrimah that it was abrogated by 9:113, it is not for the Prophet and the believers to ask forgiveness for the idolaters, even if they are near of kin; Ibn Kathir and al-Baghawi carry the same from Ibn Abbas, and al-Qurtubi from Ibn Abbas and Qatada. Al-Qurtubi narrows it: only the prayer for mercy after they die in disbelief was abrogated, and all else in the passage still applies.",
            "bn": "মুশরিক অবস্থায় মারা যাওয়া মা-বাবাও কি এই দোয়ার মধ্যে পড়েন? এখানে সত্যিকারের মতভেদ আছে। তাবারী ইবনে আব্বাস (রাঃ) ও ইকরিমা থেকে বর্ণনা করেন, আয়াতটি ৯:১১৩ দিয়ে মানসূখ হয়েছে: নবী ও মুমিনদের জন্য সংগত নয় মুশরিকদের জন্য মাগফিরাত চাওয়া, তারা নিকটাত্মীয় হলেও। ইবনে কাসীর ও বাগাভী একই কথা ইবনে আব্বাস (রাঃ) থেকে আনেন, আর কুরতুবী আনেন ইবনে আব্বাস (রাঃ) ও কাতাদা থেকে। কুরতুবী পরিসরটা ছোট করে আনেন। তাঁর বর্ণনায় মানসূখ হয়েছে কেবল কুফরের ওপর মৃত্যুর পর রহমতের দোয়া, অংশটির বাকি সব হুকুম বহাল আছে।"
          },
          {
            "en": "Others see restriction, not abrogation. At-Tabari says the verse can bear a specific sense with nothing abrogated: say it if they are believers. Al-Baghawi's own gloss is: if they are Muslims. Al-Qurtubi adds the view that it is a prayer for worldly mercy while they live, and himself calls the general reading correct; Ma'arif, abridging him, allows it in their lifetime, for relief and for faith, but not after death. On treatment, al-Qurtubi says dutifulness is not limited to Muslim parents where there is a covenant, citing 60:8. This article does not choose between the readings.",
            "bn": "অন্য আলেমরা একে মানসূখ নয়, সীমিত হুকুম হিসেবে দেখেন। তাবারী বলেন, কিছু মানসূখ না ধরেও আয়াতটির একটি বিশেষ অর্থ হতে পারে: তাঁরা মুমিন হলে এ দোয়া করো। বাগাভীর নিজের ব্যাখ্যাও তাই: যদি তাঁরা মুসলিম হন। কুরতুবী আরেকটি মত আনেন, এ হলো জীবিত অবস্থায় দুনিয়াবি রহমতের দোয়া, এবং নিজে ব্যাপক অর্থটিকেই সঠিক বলেন। মাআরিফ তাঁর কথা সংক্ষেপ করে বলে, জীবদ্দশায় কষ্ট লাঘব আর ঈমানের তাওফিকের জন্য এ দোয়া জায়েজ, মৃত্যুর পর নয়। আচরণের প্রশ্নে কুরতুবী বলেন, সদ্ব্যবহার শুধু মুসলিম মা-বাবার জন্য নয়, চুক্তির আওতায় থাকা অমুসলিম মা-বাবারও তা প্রাপ্য, প্রমাণ ৬০:৮। কোন মতটি সঠিক, এ লেখা তা বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "When Home Is Not Easy",
          "bn": "ঘর যখন সহজ নয়"
        },
        "p": [
          {
            "en": "Nothing in these verses makes the command wait on the parents being easy. The commentators do mark one limit. At-Tabari bounds obedience at disobedience to Allah, and Ma'arif reports scholarly agreement that obedience is owed only in what is permissible; for parents who are not Muslims it cites 31:15: do not obey them in shirk, yet keep them company in this world with kindness. What the verses ask is a guarded tongue, a lowered bearing and a prayer, and the prayer stays within reach even where closeness is hard.",
            "bn": "এই দুই আয়াতের কোথাও হুকুমটাকে মা-বাবার সহজ মানুষ হওয়ার শর্তে বাঁধা হয়নি। তবে মুফাসসিররা একটি সীমা টানেন। তাবারীর কাছে আনুগত্যের সীমা আল্লাহর নাফরমানি পর্যন্ত। মাআরিফ জানায়, আলেমরা একমত যে মা-বাবার আনুগত্য কেবল জায়েজ বিষয়ে। অমুসলিম মা-বাবার প্রসঙ্গে সেখানে আসে ৩১:১৫: শিরকের ব্যাপারে তাঁদের কথা মানবেন না, তবু দুনিয়াতে তাঁদের সঙ্গে সদ্ভাবে থাকুন। আয়াত দুটি চায় সংযত জিহ্বা, নত আচরণ আর দোয়া। কাছাকাছি থাকা যেখানে কঠিন, দোয়ার পথ সেখানেও খোলা থাকে।"
          },
          {
            "en": "The next verse speaks to anyone who has failed here. 17:25: your Lord knows best what is in your souls; if you are righteous, He is ever forgiving to those who keep returning. Al-Muyassar explains that Allah knows the good and bad in your hearts, and for whoever aims at His pleasure, with a heart that holds only turning back to Him, He pardons the small lapses that come from human nature. The sigh regretted is not the end of the matter. Then 17:26 widens the circle to kin, the poor and the traveller.",
            "bn": "যে এখানে কখনো পিছলে গেছে, পরের আয়াত তাকেই সম্বোধন করে। ১৭:২৫: তোমাদের রব ভালো জানেন তোমাদের মনে কী আছে; তোমরা নেককার হলে, বারবার ফিরে আসা মানুষদের তিনি ক্ষমা করেন। মুয়াসসারের ব্যাখ্যা, আল্লাহ আপনার মনের ভালো-মন্দ সবই জানেন। যার উদ্দেশ্য তাঁর সন্তুষ্টি, যার মনে তাঁর দিকে ফেরা ছাড়া আর কিছু নেই, মানুষের স্বভাব থেকে আসা তার ছোটখাটো ভুলগুলো তিনি মাফ করে দেন। যে দীর্ঘশ্বাসের জন্য পরে অনুতাপ হয়েছে, সেখানেই সব শেষ নয়। তারপর ১৭:২৬ বৃত্তটা বাড়িয়ে আত্মীয়, মিসকীন ও মুসাফিরকে টেনে আনে।"
          }
        ]
      }
    ]
  },
  "17:26": {
    "sections": [
      {
        "h": {
          "en": "After the Parents, the Kin",
          "bn": "মা-বাবার পরে আত্মীয়"
        },
        "p": [
          {
            "en": "Wa ati dha al-qurba haqqahu wa al-miskina wa ibna as-sabil, wa la tubadhdhir tabdhira: give the relative his right, and the poor and the traveller, and do not squander. Ten Arabic words, set inside the run of commands that opens in 17:23 with worshipping none but Allah and goodness to parents. For Ibn Kathir the order is deliberate: after devotion to parents, Allah joins kindness to relatives and keeping family ties. Al-Qurtubi puts the link as an instruction: as you have honoured your parents' right, so join your kin, then give charity to the poor and the traveller.",
            "bn": "ওয়া আতি যাল-কুরবা হাক্কাহু ওয়াল-মিসকীনা ওয়াবনাস-সাবীল, ওয়া লা তুবাযযির তাবযীরা: আত্মীয়কে তার হক দাও, মিসকীন ও মুসাফিরকেও, আর অপচয় করো না। আরবিতে মাত্র দশটি শব্দ। আয়াতটি বসেছে সেই নির্দেশমালার ভেতরে, যা ১৭:২৩ আয়াতে শুরু হয়েছে আল্লাহ ছাড়া কারও ইবাদত না করা আর মা-বাবার সঙ্গে সদ্ব্যবহারের হুকুম দিয়ে। ইবন কাসীরের চোখে এই ক্রম ভেবেচিন্তে সাজানো। মা-বাবার প্রতি সদাচরণের কথা বলে আল্লাহ তার সঙ্গে জুড়লেন আত্মীয়দের প্রতি সদ্ব্যবহার আর আত্মীয়তার বন্ধন রক্ষার কথা। কুরতুবী যোগসূত্রটা বলেন উপদেশের ভাষায়: মা-বাবার হক যেমন রক্ষা করেছ, তেমনি আত্মীয়তার সম্পর্ক জুড়ে রাখো, তারপর মিসকীন ও মুসাফিরকে সদকা দাও।"
          },
          {
            "en": "At-Tabari notices who is addressed. The verb ati is singular, spoken on its face to the Prophet ﷺ, yet he says its ruling covers everyone on whom Allah's obligations fall. His evidence is the passage's own opening: wa qada rabbuka is addressed to the Prophet, alla ta'budu turns to the plural, and imma yablughanna 'indaka singles out one listener again. Ibn Zayd, quoted by at-Tabari, sums up the order: He began with the parents, and when He had finished with them and their right, He mentioned these. The parents are the subject of the article on 17:23 and 17:24.",
            "bn": "কথাটা কাকে বলা হচ্ছে, তাবারী সেদিকে নজর দেন। আতি ক্রিয়াটি একবচন, বাহ্যত নবী ﷺ-কে সম্বোধন। তবু তাবারীর মতে এর বিধান তাদের সবার জন্য, যাদের ওপর আল্লাহর ফরজ বর্তায়। প্রমাণ তিনি নেন এই অংশের শুরু থেকেই। ওয়া কাদা রাব্বুকা বলা হয়েছে নবীকে, আল্লা তা'বুদূ-তে সম্বোধন চলে গেছে বহুবচনে, আবার ইম্মা ইয়াবলুগান্না ইনদাকা-তে ফিরে এসেছে একজনের দিকে। তাবারীর উদ্ধৃতিতে ইবন যায়দ ক্রমটা এক কথায় বলে দেন: তিনি শুরু করেছেন মা-বাবা দিয়ে, তাঁদের আর তাঁদের হকের কথা শেষ করে এদের কথা বলেছেন। মা-বাবার প্রসঙ্গ আছে ১৭:২৩ ও ১৭:২৪ আয়াতের প্রবন্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Kinsman Is Meant",
          "bn": "কোন আত্মীয়ের কথা"
        },
        "p": [
          {
            "en": "At-Tabari opens by noting that the commentators differed over who dha al-qurba means. The first group says it is a person's own relatives through father and mother, whom Allah commanded His servants to join. He gives three reports. A man asked al-Hasan whether he might give his zakat to his relatives; al-Hasan answered that they have a right in it besides the zakat, and recited this verse. 'Ikrimah said the right is the kindness with which you mean to join him. Ibn 'Abbas (RA) said it is to join the relative and the poor, and to treat the traveller well.",
            "bn": "তাবারী শুরুই করেন একটি মতভেদ দিয়ে: যাল-কুরবা বলে কাকে বোঝানো হয়েছে, তা নিয়ে মুফাসসিরদের মধ্যে ভিন্নমত আছে। প্রথম দলের মতে, এরা মানুষের নিজের আত্মীয়, বাবার দিক থেকে আর মায়ের দিক থেকে। আল্লাহ বান্দাদের এদের সঙ্গে সম্পর্ক রাখার হুকুম দিয়েছেন। এ মতের পক্ষে তিনি তিনটি বর্ণনা আনেন। এক লোক হাসানকে জিজ্ঞেস করল, আত্মীয়দের কি নিজের মালের যাকাত দিতে পারি? হাসান বললেন, যাকাতের বাইরেও তাদের হক আছে, তারপর এই আয়াত পড়লেন। ইকরিমা বলেন, তার হক হলো সেই সদাচরণ, যা দিয়ে তুমি তার সঙ্গে সম্পর্ক জুড়তে চাও। ইবন আব্বাস (রাঃ) বলেন, এর মানে আত্মীয় ও মিসকীনের সঙ্গে সম্পর্ক রাখা আর মুসাফিরের প্রতি সদয় হওয়া।"
          },
          {
            "en": "Al-Baghawi gives the same reading: it means joining the tie of kinship, a person's own relatives are intended, and most scholars hold this. The Muyassar mentions no other view: be good to everyone who has a tie of kinship with you, and give him his right of kindness and devotion. Ma'arif al-Qur'an calls this a turn from parents to common relatives. It says the verse proves at least this much: every person is obliged to fulfil the right of his ordinary relatives, though what that right is and how much, the verse does not specify.",
            "bn": "বাগাভীও একই ব্যাখ্যা দেন, আর জানিয়ে দেন বেশির ভাগ আলেম কোথায় দাঁড়িয়ে: এখানে আত্মীয়তার বন্ধন রক্ষার কথা, উদ্দেশ্য মানুষের নিজের আত্মীয়, আর অধিকাংশের মত এটাই। মুয়াসসার অন্য কোনো মতের উল্লেখই করে না। তার ভাষায়: যার সঙ্গেই আপনার আত্মীয়তার সম্পর্ক, তার প্রতি সদয় হোন, সদাচরণ ও সদ্ব্যবহারে তার হক তাকে দিন। মাআরিফুল কুরআন মা-বাবার হকের আলোচনা সেরে বলে, এবার সাধারণ আত্মীয়দের কথা এসেছে। তার মতে আয়াত থেকে অন্তত এটুকু প্রমাণিত যে প্রত্যেককে তার সাধারণ আত্মীয়দের হক আদায় করতে হবে। তবে সেই হক কী, কতটুকু, তার খুঁটিনাটি এখানে বলা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Second Reading, and Fadak",
          "bn": "দ্বিতীয় মত ও ফাদাকের বর্ণনা"
        },
        "p": [
          {
            "en": "The second group, at-Tabari continues, says the verse means the kin of the Messenger of Allah ﷺ. He relates it from 'Ali ibn al-Husayn, who asked a man from Syria whether he had read, in Bani Isra'il, the words wa ati dha al-qurba haqqahu. The man asked whether they were the kin whose right Allah had commanded be given, and he said yes. Al-Baghawi lists the view under the same name. Al-Qurtubi spells it out: the Prophet ﷺ was commanded to give them their rights from the public treasury, from the kin's share of spoils, so the address falls on rulers and those in their place.",
            "bn": "দ্বিতীয় দলের মত, তাবারী জানান, আয়াতে রাসূলুল্লাহ ﷺ-এর আত্মীয়দের কথা বলা হয়েছে। তিনি এটি বর্ণনা করেন আলী ইবনুল হুসাইন থেকে। শামের এক লোককে তিনি জিজ্ঞেস করেছিলেন, বনী ইসরাঈল সূরায় ওয়া আতি যাল-কুরবা হাক্কাহু পড়োনি? লোকটি জানতে চাইল, আপনারাই কি সেই আত্মীয়, যাদের হক দিতে আল্লাহ হুকুম করেছেন? তিনি বললেন, হ্যাঁ। বাগাভীও একই নামে এই মত উল্লেখ করেন। কুরতুবী বলেন এর বাস্তব রূপ: নবী ﷺ-কে হুকুম দেওয়া হয়েছিল বায়তুল মাল থেকে তাদের হক দিতে, অর্থাৎ যুদ্ধ ও গনিমতে আত্মীয়দের যে অংশ, তা থেকে। সে হিসেবে সম্বোধনটা শাসকদের প্রতি, কিংবা যাঁরা তাঁদের স্থলাভিষিক্ত।"
          },
          {
            "en": "At-Tabari then weighs the two and gives his reason. The sounder interpretation, he says, is that this is Allah's counsel to His servants to join their own relatives through fathers and mothers, because Allah placed it directly after urging them to honour fathers and mothers. It should therefore urge the joining of their own lineage, not a lineage that has not been mentioned. Hence his paraphrase: give, O Muhammad, your relative his right of your joining, your kindness and your tenderness. That is his judgement; this article keeps both readings and takes neither side.",
            "bn": "তারপর তাবারী দুই মত মেপে দেখেন এবং কারণসহ নিজের রায় দেন। তাঁর মতে বেশি সঠিক ব্যাখ্যা হলো, এখানে আল্লাহ বান্দাদের নিজ নিজ আত্মীয়, বাবা-মায়ের দিকের আত্মীয়দের সঙ্গে সম্পর্ক রাখার উপদেশ দিচ্ছেন। কারণ আল্লাহ কথাটা এনেছেন মা-বাবার প্রতি সদাচরণের তাগিদের ঠিক পরেই। কাজেই তাগিদটা হওয়া উচিত তাদের নিজেদের বংশের ব্যাপারে, এমন কারও বংশ নয় যার উল্লেখই আসেনি। সেই অনুযায়ী তাঁর ব্যাখ্যা: হে মুহাম্মাদ, তোমার আত্মীয়কে তার হক দাও, তোমার সম্পর্ক, সদাচরণ আর মমতা দিয়ে। এটি তাবারীর রায়। এই প্রবন্ধ দুটি মতই রাখছে, কোনো পক্ষ নিচ্ছে না।"
          },
          {
            "en": "Ibn Kathir records a report tied to the second reading. Al-Bazzar narrated with his chain from Abu Sa'id (RA) that when this verse came down, the Messenger of Allah ﷺ called Fatimah (RA) and gave her Fadak. Al-Bazzar adds that he knows of only two men who related it from Fudayl ibn Marzuq. Ibn Kathir judges: this hadith is problematic even if its chain were sound, because the verse is Makkan, while Fadak was conquered only with Khaybar in the seventh year of the Hijra, so how can the one fit the other? That is all the fetched commentaries say of it.",
            "bn": "দ্বিতীয় মতের সঙ্গে যুক্ত একটি বর্ণনা ইবন কাসীর উল্লেখ করেন। বাযযার নিজের সনদে আবূ সাঈদ (রাঃ) থেকে বর্ণনা করেছেন: এই আয়াত নাযিল হলে রাসূলুল্লাহ ﷺ ফাতিমা (রাঃ)-কে ডেকে তাঁকে ফাদাক দিয়ে দেন। বাযযার আরও বলেন, ফুযাইল ইবন মারযূক থেকে এটি মাত্র দুজন বর্ণনা করেছেন বলে তিনি জানেন। এরপর ইবন কাসীরের নিজের মূল্যায়ন: সনদ সহীহ হলেও হাদীসটি জটিলতামুক্ত হতো না। কারণ আয়াতটি মক্কী, অথচ ফাদাক জয় হয়েছে খায়বারের সঙ্গে, হিজরতের সপ্তম বছরে। তাহলে এ দুটো মেলে কী করে? সংগৃহীত তাফসীরগুলো এ বিষয়ে এটুকুই বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "What His Right Contains",
          "bn": "হকের ভেতরে কী আছে"
        },
        "p": [
          {
            "en": "Whichever relative is meant, what is his right? As-Sa'di answers: kindness and honour, both the obligatory and the recommended, and that right varies with circumstances, with the relatives themselves, with need or its absence, and with the times. Al-Qurtubi's list is concrete: the right in this verse is what becomes due of joining the tie, filling the gap of want, sharing wealth in time of need, and help in every way. The Muyassar names ihsan and birr, goodness and devotion.",
            "bn": "আত্মীয় বলতে যাকেই বোঝানো হোক, তার হকটা কী? সা'দীর জবাব: সদ্ব্যবহার ও সম্মান, যার কিছু ওয়াজিব, কিছু মুস্তাহাব। আর এই হক এক রকম থাকে না। অবস্থা, আত্মীয়ের ধরন, অভাব থাকা না থাকা আর সময়ভেদে তা বদলায়। কুরতুবীর তালিকা একেবারে হাতে-কলমে: এই আয়াতে হক মানে যা আবশ্যক হয়ে দাঁড়ায়, আত্মীয়তার সম্পর্ক রক্ষা, অভাবের ফাঁক পূরণ, প্রয়োজনের সময় সম্পদ দিয়ে পাশে দাঁড়ানো, আর সব রকমের সাহায্য। মুয়াসসার বলে ইহসান ও বির, অর্থাৎ সদয়তা ও সদ্ব্যবহার।"
          },
          {
            "en": "Ma'arif al-Qur'an describes a floor. The least degree is to share with relatives the graces of good social living and treat them well; if they are needy, helping them with money, within one's means, is included. It then reports, through Tafsir Mazhari, Imam Abu Hanifah's view that this command obliges support of a needy relative within the degrees that bar marriage: a woman or child with no means and no ability to earn, or one who is disabled or blind. Relatives of equal means share the cost, with 2:233 cited in support: on the heir is the like of that.",
            "bn": "মাআরিফুল কুরআন একটা ন্যূনতম সীমা দেখায়। সবচেয়ে কম যা করতে হবে, তা হলো আত্মীয়দের সঙ্গে সুন্দর সামাজিক আচরণ ভাগ করে নেওয়া আর তাদের সঙ্গে ভালো ব্যবহার করা। তারা অভাবী হলে নিজের সামর্থ্য অনুযায়ী টাকাপয়সা দিয়ে সাহায্য করাও এর মধ্যে পড়ে। এরপর তাফসীরে মাযহারীর সূত্রে ইমাম আবূ হানীফার মত আনা হয়েছে। তাঁর মতে এই হুকুমের ভিত্তিতেই অভাবী মাহরাম আত্মীয়ের ভরণপোষণ দিতে হবে। যেমন এমন নারী বা শিশু, যার সম্বল নেই, রোজগারের সামর্থ্যও নেই, কিংবা যে পঙ্গু বা অন্ধ। খরচ ভাগ হবে সমান সচ্ছল আত্মীয়দের মধ্যে। সমর্থনে আনা হয়েছে ২:২৩৩: ওয়ারিসের ওপরও একই দায়িত্ব।"
          },
          {
            "en": "Two remarks in the sources give haqqahu its weight. Al-Hasan's answer, that relatives have a right besides the zakat, treats the claim as something beyond the minimum alms. And Ma'arif al-Qur'an draws a lesson from the possessive: because the help is called their right, the giver has no reason to remind anyone of the favour, in front of them or behind their backs. Their right is his duty. He is doing that duty, Ma'arif says, not showering favours on anyone.",
            "bn": "উৎসগুলোর দুটি মন্তব্য হাক্কাহু শব্দটিকেই ভারী করে তোলে। হাসানের জবাব ছিল, যাকাতের বাইরেও আত্মীয়দের হক আছে। অর্থাৎ এই দাবি ন্যূনতম যাকাতে শেষ হয় না। আর মাআরিফুল কুরআন সর্বনামটি থেকে একটা শিক্ষা টানে। সাহায্যটাকে যেহেতু তাদের হক বলা হয়েছে, তাই দাতার কোনো কারণ নেই কারও সামনে বা আড়ালে অনুগ্রহের খোঁটা দেওয়ার। তাদের হক মানেই তার দায়িত্ব। মাআরিফের ভাষায়, সে কেবল নিজের দায়িত্ব পালন করছে, কারও ওপর দয়া বর্ষণ করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Poor and the Stranded",
          "bn": "মিসকীন আর পথে আটকে পড়া"
        },
        "p": [
          {
            "en": "The verse names two more. At-Tabari glosses al-miskin as the lowly among people in need, and refers back to his earlier discussion of the word. The Muyassar defines him as a person who does not own what suffices him and meets his need. As-Sa'di says: give him his right from the zakat and from beyond it, so that his want is removed. Ibn Kathir says only that he has already discussed the poor and the traveller in Surah Bara'ah and will not repeat it here.",
            "bn": "আয়াতে আরও দুজনের নাম আছে। তাবারী আল-মিসকীনের ব্যাখ্যা দেন অভাবীদের মধ্যে যে দীনহীন, সে। শব্দটির বিস্তারিত আলোচনা তিনি আগেই করেছেন বলে সেদিকে ইঙ্গিত করেন। মুয়াসসারের সংজ্ঞায় মিসকীন সেই লোক, যার কাছে প্রয়োজন মেটানোর মতো যথেষ্ট কিছু নেই। সা'দী বলেন, যাকাত থেকে এবং যাকাতের বাইরে থেকেও তার হক দাও, যাতে তার অভাব দূর হয়। ইবন কাসীর শুধু বলেন, মিসকীন ও মুসাফিরের আলোচনা তিনি সূরা বারাআতে করে এসেছেন, এখানে আর দোহরাবেন না।"
          },
          {
            "en": "Ibn as-sabil, the son of the road, is for at-Tabari the traveller cut off on his way: help him, and strengthen him to finish his journey. A narrower view, introduced with it has been said, limits the traveller's right to three days of hospitality. At-Tabari prefers the general reading, because Allah did not single out one of the traveller's rights over another, in His Book or on His Messenger's tongue; so the right covers hospitality, a mount, or help on the road. As-Sa'di calls him the stranger cut off from his land, and the Muyassar the traveller cut off from his family and wealth.",
            "bn": "ইবনুস সাবীল, আক্ষরিক অর্থে পথের সন্তান। তাবারীর কাছে সে এমন মুসাফির, যে পথে আটকে পড়েছে। তাকে সাহায্য করো, সফর শেষ করার মতো শক্তি জোগাও। তিনি 'বলা হয়েছে' দিয়ে একটি সংকীর্ণ মতও উল্লেখ করেন: মুসাফিরের হক হলো তিনটি দিন তাকে মেহমান রাখা। তবে তাবারী সাধারণ অর্থটাই পছন্দ করেন। কারণ আল্লাহ তাঁর কিতাবে বা রাসূলের মুখে মুসাফিরের কোনো একটি হককে আলাদা করে নির্দিষ্ট করেননি। তাই মেহমানদারি, বাহন কিংবা সফরে সাহায্য, সবই এর মধ্যে পড়ে। সা'দীর ভাষায় সে নিজের দেশ থেকে বিচ্ছিন্ন পরদেশি, মুয়াসসারের ভাষায় পরিবার ও সম্পদ থেকে বিচ্ছিন্ন মুসাফির।"
          }
        ]
      },
      {
        "h": {
          "en": "Scattering Wealth Wrongly",
          "bn": "অন্যায় পথে সম্পদ ছড়ানো"
        },
        "p": [
          {
            "en": "Then the prohibition: wa la tubadhdhir tabdhira, a verb followed by its own verbal noun. At-Tabari paraphrases: do not scatter, O Muhammad, the wealth Allah has given you in disobedience to Him. The root of tabdhir, he says, is scattering in excess, citing a line of poetry. Then the Companions, through many chains. 'Abdullah ibn Mas'ud (RA), asked what tabdhir is, said: spending wealth in other than its right. In one chain he adds that the Companions of Muhammad ﷺ used to speak of it that way. Ibn 'Abbas (RA) defines the squanderer the same way.",
            "bn": "তারপর নিষেধ: ওয়া লা তুবাযযির তাবযীরা। ক্রিয়ার পরে এসেছে তারই ক্রিয়াবাচক বিশেষ্য। তাবারীর ব্যাখ্যা: হে মুহাম্মাদ, আল্লাহ তোমাকে যে সম্পদ দিয়েছেন, তা তাঁর নাফরমানিতে ছড়িয়ে দিয়ো না। তিনি বলেন, তাবযীরের মূল অর্থ বাড়াবাড়ি করে ছড়িয়ে ফেলা, আর এই অর্থে শব্দটির ব্যবহার দেখাতে একটি কবিতার চরণ আনেন। এরপর সাহাবিদের কথা, বহু সনদে। আবদুল্লাহ ইবন মাসঊদ (রাঃ)-কে তাবযীর সম্পর্কে জিজ্ঞেস করা হলে তিনি বলেন: সম্পদ তার হকের বাইরে খরচ করা। এক সনদে তিনি যোগ করেন, মুহাম্মাদ ﷺ-এর সাহাবিরা নিজেদের মধ্যে একে এভাবেই বলতেন। ইবন আব্বাস (রাঃ)-ও অপচয়কারীর একই সংজ্ঞা দেন।"
          },
          {
            "en": "Mujahid's line, in at-Tabari, al-Baghawi and Ibn Kathir, is the sharpest: if a person spent all his wealth in the right, it would not be tabdhir, and if he spent a single mudd in falsehood, it would be. Qatadah: spending in disobedience to Allah, in what is not right, and in corruption. Ibn Zayd: do not give in disobedience to Allah. At-Tabari and al-Baghawi also relate that Shu'bah, walking with Abu Ishaq on a road in Kufa, passed a house being built of gypsum and baked brick, and Abu Ishaq said: this is tabdhir in 'Abdullah's sense.",
            "bn": "সবচেয়ে ধারালো কথাটি মুজাহিদের, তাবারী, বাগাভী ও ইবন কাসীর সবাই তা উল্লেখ করেন: কেউ যদি তার সব সম্পদ হক পথে খরচ করে, সেটা তাবযীর নয়। আর যদি অন্যায় পথে এক মুদ্দও খরচ করে, সেটাই তাবযীর। কাতাদা বলেন, আল্লাহর নাফরমানিতে, নাহক পথে আর ফাসাদে খরচ করা। ইবন যায়দ বলেন, আল্লাহর নাফরমানিতে দিয়ো না। তাবারী ও বাগাভী আরও বর্ণনা করেন, শু'বা একবার আবূ ইসহাকের সঙ্গে কূফার পথে হাঁটছিলেন। চুন-সুরকি আর পোড়া ইটে গাঁথা একটি বাড়ির পাশ দিয়ে যাওয়ার সময় আবূ ইসহাক বললেন: আবদুল্লাহর কথার অর্থে এটাই তাবযীর।"
          },
          {
            "en": "Al-Qurtubi records al-Shafi'i: tabdhir is spending wealth in other than its right, and there is no tabdhir in doing good; this, he says, is the view of the majority. Ashhab relates from Malik that it is taking wealth from its proper source and placing it where it has no right, that this is israf, and that it is forbidden because of 17:27. Ibn Kathir reads the ban as measure: having commanded spending, Allah forbade excess in it, citing 25:67. As-Sa'di: give in a way that neither harms the giver nor exceeds the fitting amount, for that would be tabdhir.",
            "bn": "কুরতুবী শাফেয়ীর কথা উদ্ধৃত করেন: তাবযীর মানে সম্পদ তার হকের বাইরে খরচ করা, আর ভালো কাজে কোনো তাবযীর নেই। কুরতুবী বলেন, অধিকাংশ আলেমের মত এটাই। আশহাব ইমাম মালেক থেকে বর্ণনা করেন: তাবযীর হলো সম্পদ বৈধ উৎস থেকে নিয়ে এমন জায়গায় রাখা, যেখানে তার হক নেই। এটাই ইসরাফ, আর ১৭:২৭ আয়াতের কারণে তা হারাম। ইবন কাসীর নিষেধটিকে পড়েন ভারসাম্যের নির্দেশ হিসেবে। আল্লাহ খরচের হুকুম দিয়ে তাতে বাড়াবাড়ি নিষেধ করেছেন, যেন খরচ হয় মাঝামাঝি। প্রমাণে তিনি আনেন ২৫:৬৭। সা'দী বলেন দাতার দিক থেকে: এমনভাবে দাও যাতে দাতার ক্ষতি না হয় আর উপযুক্ত পরিমাণও ছাড়িয়ে না যায়, কারণ সেটাও তাবযীর।"
          }
        ]
      },
      {
        "h": {
          "en": "Neighbouring Verses, One Narration",
          "bn": "পাশের আয়াত, একটি হাদীস"
        },
        "p": [
          {
            "en": "Two neighbours get a line each. Of 17:27, the squanderers are brothers of the devils, Ibn Kathir says they are their brothers in extravagance, folly, abandoning obedience to Allah and committing sin, and that Shaytan is ungrateful because he denied Allah's blessings. The verse describes a kind of conduct and the company it keeps; it licenses nothing against any living person or community. Of 17:28, Ibn Kathir says that when the needy ask and you have nothing, speak to them a gentle word, meaning a promise, the view of Mujahid, 'Ikrimah, al-Hasan, Qatadah and others.",
            "bn": "পাশের দুটি আয়াত, এক লাইন করে। ১৭:২৭ আয়াত বলে, অপচয়কারীরা শয়তানের ভাই। ইবন কাসীরের ব্যাখ্যা: তারা শয়তানের ভাই অপচয়ে, নির্বুদ্ধিতায়, আল্লাহর আনুগত্য ছেড়ে দেওয়ায় আর গুনাহে লিপ্ত হওয়ায়। আর শয়তান না-শোকর, কারণ সে আল্লাহর নিয়ামত অস্বীকার করেছে। আয়াতটি এক ধরনের আচরণ আর তার সঙ্গী কারা, সেটুকুই বর্ণনা করে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি দেয় না। ১৭:২৮ সম্পর্কে ইবন কাসীর বলেন, অভাবীরা চাইলে আর দেওয়ার কিছু না থাকলে তাদের নরম কথা বলো, অর্থাৎ প্রতিশ্রুতি দাও। এটি মুজাহিদ, ইকরিমা, হাসান, কাতাদা প্রমুখের মত।"
          },
          {
            "en": "Ibn Kathir also cites, without naming a collection, the narration on keeping ties of kinship. Al-Bukhari records it in his Sahih (5986) from Anas ibn Malik (RA): Allah's Apostle said, \"Whoever loves that he be granted more wealth and that his lease of life be prolonged then he should keep good relations with his Kith and kin.\" He brings it for the theme of kinship, not as the occasion of this verse's revelation. The other narrations he places here could not be checked against a collection, and are left out.",
            "bn": "ইবন কাসীর কোনো গ্রন্থের নাম না নিয়ে আত্মীয়তার সম্পর্ক রক্ষার হাদীসটিও উল্লেখ করেন। ইমাম বুখারী তাঁর সহীহ গ্রন্থে (৫৯৮৬) আনাস ইবন মালিক (রাঃ) থেকে এটি বর্ণনা করেছেন: রাসূলুল্লাহ ﷺ বলেছেন, \"যে চায় তার রিযিক প্রশস্ত হোক আর তার আয়ু বৃদ্ধি পাক, সে যেন আত্মীয়তার সম্পর্ক বজায় রাখে।\" ইবন কাসীর হাদীসটি এনেছেন আত্মীয়তার প্রসঙ্গে, আয়াতটি নাযিলের উপলক্ষ হিসেবে নয়। এখানে তাঁর আনা অন্য বর্ণনাগুলো কোনো গ্রন্থের সঙ্গে মিলিয়ে দেখা যায়নি, তাই সেগুলো বাদ রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "A Right, Not a Favour",
          "bn": "হক, দয়া নয়"
        },
        "p": [
          {
            "en": "Read through its commentators, the verse sets out a short map of obligation. Relatives come first, because the command follows the parents; then the one whose need is plain, and the one whose road has failed him. The word that holds it together is haqqahu. As-Sa'di's note that the right varies with circumstance, need and time keeps the command from hardening into a fixed sum, and al-Qurtubi's list, from joining the tie to help in every way, keeps it from shrinking to money alone.",
            "bn": "তাফসীরকারদের চোখ দিয়ে পড়লে আয়াতটি দায়িত্বের একটা ছোট মানচিত্র এঁকে দেয়। প্রথমে আত্মীয়, কারণ হুকুমটা এসেছে মা-বাবার পরেই। তারপর সেই মানুষ, যার অভাব চোখের সামনে, আর সেই মানুষ, যাকে পথ মাঝপথে ফেলে দিয়েছে। সবকিছুকে এক সুতোয় বাঁধে হাক্কাহু শব্দটি। সা'দী বলেছেন, এই হক অবস্থা, প্রয়োজন আর সময়ভেদে বদলায়। ফলে হুকুমটা কোনো বাঁধা অঙ্কে আটকে যায় না। আর কুরতুবীর তালিকা, সম্পর্ক রক্ষা থেকে সব রকমের সাহায্য পর্যন্ত, হুকুমটাকে কেবল টাকাপয়সায় ছোট হয়ে যেতে দেয় না।"
          },
          {
            "en": "The prohibition beside it is not a brake on giving. In al-Shafi'i's words there is no tabdhir in doing good, and Mujahid's single mudd shows how small a wrong outlay can be. Yet as-Sa'di's caution stands as well: a gift that harms the giver or passes the fitting amount falls under what the verse forbids. Know whose right sits in your wealth, hand it over without reminding anyone of it, and look hardest at the spending that goes nowhere good.",
            "bn": "পাশের নিষেধটি দানের পথে বাধা নয়। শাফেয়ীর ভাষায় ভালো কাজে কোনো তাবযীর নেই। আর মুজাহিদের এক মুদ্দের কথা দেখায়, অন্যায় খরচ কত সামান্যও হতে পারে। তবু সা'দীর সতর্কবাণীও থেকে যায়: যে দান দাতার ক্ষতি করে বা উপযুক্ত পরিমাণ ছাড়িয়ে যায়, সেটাও আয়াতের নিষেধের মধ্যে পড়ে। আপনার সম্পদে কার হক আছে, জেনে নিন। খোঁটা না দিয়ে তা পৌঁছে দিন। আর সবচেয়ে কড়া নজর রাখুন সেই খরচের ওপর, যা কোনো ভালো কাজে যায় না।"
          }
        ]
      }
    ]
  },
  "17:29": {
    "sections": [
      {
        "h": {
          "en": "A Hand Shackled to the Neck",
          "bn": "গলার সঙ্গে শিকলে বাঁধা হাত"
        },
        "p": [
          {
            "en": "The passage has just told the believer to give the relative his right without squandering, in 17:26, and to offer a gentle word when there is nothing to give, in 17:28. Now it turns to the giver's own hand. Wa la taj'al yadaka maghlulatan ila 'unuqika: do not make your hand chained to your neck. At-Tabari calls this a parable Allah strikes for whoever refuses to spend in the rights He made obligatory in the wealth of those who own it, so that he is like a man whose hand is bound to his neck and can neither take with it nor give.",
            "bn": "আত্মীয়কে তার হক দেওয়া আর অপচয় না করার কথা আয়াতগুলো এইমাত্র বলেছে ১৭:২৬ আয়াতে। দেওয়ার মতো কিছু না থাকলে নরম কথা বলার নির্দেশ এসেছে ১৭:২৮ আয়াতে। এবার কথা দাতার নিজের হাত নিয়ে। ওয়া লা তাজআল ইয়াদাকা মাগলূলাতান ইলা উনুকিকা: তোমার হাত গলার সঙ্গে শিকলে বেঁধে রেখো না। তাবারী বলেন, এ এক উপমা। সম্পদশালীর সম্পদে আল্লাহ যেসব হক ফরয করেছেন, তাতে যে খরচ করতে অস্বীকার করে, আল্লাহ তার জন্য এই উপমা দিয়েছেন। সে যেন এমন লোক, যার হাত গলার সঙ্গে বাঁধা, তা দিয়ে সে কিছু নিতেও পারে না, দিতেও পারে না।"
          },
          {
            "en": "The others name the figure in their own terms. Al-Qurtubi calls it a metaphor for the miser who cannot bring himself, from within his heart, to part with anything of his wealth; the image chosen is the shackle, which stops the hand from doing anything at all. As-Sa'di calls it an allusion to extreme withholding and stinginess. Al-Baghawi paraphrases: do not hold your hand back from spending in what is right, like the man whose hand is chained and cannot stretch it out. Ibn Kathir opens with the verse's whole aim: a command to moderation in living, a censure of miserliness and a ban on extravagance.",
            "bn": "অন্য তাফসীরকারেরা উপমাটির নাম দেন নিজেদের ভাষায়। কুরতুবীর কাছে এটি রূপক, সেই কৃপণের ছবি যে মন থেকে নিজের সম্পদের কিছুই বের করতে পারে না। ছবি হিসেবে বেছে নেওয়া হয়েছে শিকল, যা হাতকে কোনো কাজই করতে দেয় না। সা'দী বলেন, এটি চরম আঁকড়ে ধরা আর কৃপণতার ইঙ্গিত। বাগাভীর ব্যাখ্যা: হক পথে খরচ থেকে নিজের হাত গুটিয়ে রেখো না, সেই লোকের মতো যার হাত শিকলে বাঁধা, বাড়াতে পারে না। ইবন কাসীর শুরুতেই আয়াতের পুরো উদ্দেশ্য বলে দেন: জীবনযাপনে মিতব্যয়ের নির্দেশ, কৃপণতার নিন্দা আর অপচয়ের নিষেধ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Palm Opened All the Way",
          "bn": "পুরোপুরি মেলে দেওয়া হাতের তালু"
        },
        "p": [
          {
            "en": "Wa la tabsutha kulla al-bast: nor extend it with the whole of extending. Al-Qurtubi explains the figure: the opening of the hand is struck as a parable for wealth going, since a closed palm holds what is in it and an opened palm lets it fall. At-Tabari paraphrases: do not open it with giving to the full, so that nothing is left with you, and when you are asked you find nothing to give whoever asks. Al-Baghawi: so that you give away all you have. Ibn Kathir: do not be extravagant, giving beyond your capacity and paying out more than comes in.",
            "bn": "ওয়া লা তাবসুতহা কুল্লাল বাসত: আর তা পুরোপুরি মেলেও দিয়ো না। কুরতুবী উপমাটি খুলে বলেন। হাত মেলে দেওয়াকে সম্পদ চলে যাওয়ার উপমা করা হয়েছে, কারণ মুঠো বন্ধ থাকলে ভেতরের জিনিস থেকে যায়, আর মুঠো খুললে সব পড়ে যায়। তাবারীর ব্যাখ্যা: দান করতে গিয়ে হাত এতটা খুলে দিয়ো না যে তোমার কাছে কিছুই না থাকে, আর কেউ চাইতে এলে তাকে দেওয়ার মতো কিছু খুঁজে না পাও। বাগাভী বলেন: ফলে তোমার যা আছে সবই দিয়ে ফেলো। ইবন কাসীর বলেন: খরচে বাড়াবাড়ি কোরো না, সামর্থ্যের বেশি দিয়ো না, আয়ের চেয়ে বেশি ব্যয় কোরো না।"
          },
          {
            "en": "At-Tabari's chains carry the early readings. Al-Hasan: do not keep it chained from spending, and do not extend it, squandering in excess. Ibn 'Abbas (RA): this is about spending, and extending it fully means tabdhir. Qatadah: do not hold it back from obeying Allah or from His right, and do not spend it in disobedience to Him or in what is not fitting for you; that, he says, is israf. Ibn Zayd: extending it in right and wrong alike, until what you hold runs out. As-Sa'di names two forms: spending on what is not fitting, or more than is fitting.",
            "bn": "প্রথম যুগের ব্যাখ্যাগুলো তাবারী বিভিন্ন সনদে আনেন। হাসান বসরী বলেন: খরচ থেকে হাত বেঁধে রেখো না, আবার হাত মেলে দিয়ে বাড়াবাড়ি করে উড়িয়েও দিয়ো না। ইবন আব্বাস (রাঃ) বলেন: এ কথা খরচ নিয়ে, আর পুরোপুরি মেলে দেওয়া মানে তাবযীর। কাতাদা বলেন: আল্লাহর আনুগত্য আর তাঁর হক থেকে হাত গুটিয়ে রেখো না। আবার আল্লাহর নাফরমানিতে বা যা তোমার জন্য শোভন নয় তাতেও খরচ কোরো না। তাঁর ভাষায় এটাই ইসরাফ। ইবন যায়দ বলেন: হক-নাহক সব পথেই হাত খুলে দেওয়া, যতক্ষণ না হাতের সব ফুরিয়ে যায়। সা'দী দুটি রূপ দেখান: অনুচিত খাতে খরচ, অথবা উচিত পরিমাণের চেয়ে বেশি খরচ।"
          },
          {
            "en": "Al-Qurtubi draws a boundary that keeps the two halves from being misread. All of this, he says, concerns spending on good. Spending on corruption is another matter: a little of it and a lot of it are equally forbidden. So the second image is not about money thrown at wrong, which needs no measure to condemn it. It is about too much given to what is right, all at once, by someone who will then have nothing. Ibn Kathir adds that Ibn 'Abbas, al-Hasan, Qatadah, Ibn Jurayj, Ibn Zayd and others read the verse this way, as miserliness and extravagance.",
            "bn": "কুরতুবী একটি সীমারেখা টানেন, যাতে দুই অংশের ভুল পাঠ না হয়। তিনি বলেন, এসবই ভালো কাজে খরচের কথা। ফাসাদের পথে খরচ আলাদা বিষয়, তার অল্পও হারাম, বেশিও হারাম। তাই দ্বিতীয় ছবিটি অন্যায় পথে টাকা ছোড়ার কথা বলছে না। সেটা নিন্দা করতে কোনো মাপজোখ লাগে না। এখানে কথা হলো হক কাজেই একসঙ্গে এত বেশি দিয়ে ফেলা, যার পর দাতার হাতে আর কিছু থাকে না। ইবন কাসীর জানান, ইবন আব্বাস, হাসান বসরী, কাতাদা, ইবন জুরাইজ, ইবন যায়দ ও আরও অনেকে আয়াতটিকে এভাবেই পড়েছেন: কৃপণতা আর অপচয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Blamed, and by Whom",
          "bn": "তিরস্কার, তবে কার কাছে"
        },
        "p": [
          {
            "en": "Fa-taq'uda maluman mahsura: so that you sit down, blamed and worn out. Ibn Kathir reads the two words as laff wa nashr, a pattern in which two conditions are named and then two outcomes, each returning to its own. If you are miserly you sit malum: people blame you, censure you and learn to do without you. He cites a line of Zuhayr ibn Abi Sulma's Mu'allaqa: whoever has wealth and withholds it from his people, they will do without him and he will be censured. If you open your hand beyond your means, you sit mahsur, with nothing left to spend.",
            "bn": "ফাতাকউদা মালূমান মাহসূরা: ফলে তুমি বসে পড়বে তিরস্কৃত ও ক্লান্ত-নিঃস্ব হয়ে। ইবন কাসীর এখানে লাফ্ফ ওয়া নাশর দেখেন। এ এমন এক বিন্যাস, যেখানে আগে দুটি অবস্থা আসে, পরে দুটি পরিণাম, আর প্রতিটি পরিণাম ফিরে যায় নিজের অবস্থার কাছে। কৃপণতা করলে তুমি হবে মালূম: লোকে তোমাকে দোষ দেবে, নিন্দা করবে, তোমাকে ছাড়াই চলতে শিখে যাবে। প্রমাণে তিনি যুহাইর ইবন আবী সুলমার মুআল্লাকা থেকে একটি চরণ আনেন: যার সম্পদ আছে অথচ নিজের লোকদের তা থেকে বঞ্চিত রাখে, লোকে তাকে ছাড়াই চলে, আর তার নিন্দা হয়। আর সামর্থ্যের বাইরে হাত খুলে দিলে তুমি হবে মাহসূর, খরচ করার মতো কিছুই আর থাকবে না।"
          },
          {
            "en": "At-Tabari lets both words fall on the second fault. You sit with those who asked blaming you, because you gave them nothing when they asked, and with your own self blaming you for having rushed through your wealth until it was gone. Al-Baghawi has the askers blame you for holding back when you do not give them, and defines al-malum as a person who has done what makes him blame himself or makes others blame him. Al-Qurtubi gives two senses side by side: a man blamed for having destroyed his own wealth, or a man blamed by the person he does not give to.",
            "bn": "তাবারী দুটি শব্দই ফেলেন দ্বিতীয় দোষের উপর। তুমি বসে থাকবে, আর যারা চেয়েছিল তারা তোমাকে দোষ দেবে, কারণ চাওয়ার সময় তুমি তাদের কিছুই দাওনি। তোমার নিজের মনও তোমাকে দোষ দেবে, কারণ তুমি তাড়াহুড়ো করে সম্পদ শেষ করে ফেলেছ। বাগাভীর বর্ণনায় প্রার্থীরা তোমাকে দোষ দেয় আটকে রাখার জন্য, যখন তুমি তাদের দাও না। তিনি মালূমের সংজ্ঞা দেন এভাবে: যে এমন কাজ করেছে, যার জন্য সে নিজেকে দোষ দেয় বা অন্যরা তাকে দোষ দেয়। কুরতুবী দুটি অর্থ পাশাপাশি রাখেন: নিজের সম্পদ নষ্ট করার জন্য যাকে দোষ দেওয়া হয়, অথবা যাকে সে দেয় না সেই লোক যাকে দোষ দেয়।"
          },
          {
            "en": "The early authorities in at-Tabari divide in the same way. Ibn 'Abbas (RA): he blames himself for the wealth he has lost. Qatadah: blamed among Allah's servants. Ibn Jurayj takes malum as mudhnib, one at fault. Ibn Zayd describes the scene: what you had runs out, then someone comes wanting you to give, and he blames you for having given to those others and not to him. As-Sa'di keeps it wide: you are blamed for what you did. So the sources hold two readings, one word for each fault or both words for overspending, and the article leaves the difference as they leave it.",
            "bn": "তাবারীর আনা প্রথম যুগের ব্যাখ্যাতেও একই ভাগ দেখা যায়। ইবন আব্বাস (রাঃ) বলেন: হাতছাড়া হওয়া সম্পদের জন্য সে নিজেকেই দোষ দেয়। কাতাদা বলেন: আল্লাহর বান্দাদের মাঝে সে তিরস্কৃত। ইবন জুরাইজ মালূমের অর্থ করেন মুযনিব, অর্থাৎ দোষী। ইবন যায়দ দৃশ্যটা এঁকে দেন: তোমার কাছে যা ছিল ফুরিয়ে গেল। তারপর কেউ এল তোমার কাছে কিছু পাওয়ার আশায়। সে তোমাকে দোষ দেয়, ওদের দিয়েছ অথচ তাকে দাওনি। সা'দী কথাটা খোলা রাখেন: তোমার কাজের জন্য তোমাকে তিরস্কার করা হবে। তাহলে উৎসগুলোতে দুটি পাঠ পাওয়া যায়। একটিতে দুই দোষের জন্য দুই শব্দ, অন্যটিতে দুটি শব্দই অপচয়ের পরিণাম। মতভেদটা তাঁরা যেভাবে রেখেছেন, এখানেও সেভাবেই থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Mount That Gives Out",
          "bn": "পথে বসে পড়া সওয়ারি"
        },
        "p": [
          {
            "en": "Mahsur is where the image turns physical. At-Tabari glosses it as faulted, cut off, with nothing left to spend, and traces it to what the Arabs say of a riding beast driven until it can go no further, worn out and collapsing on the road: it is hasir. From the same root, he says, one has worn out a mount by travel, pressed a man by asking until he is drained, and the eye tires when it reaches the farthest it can see, as in 67:4. Al-Qurtubi relays Ibn 'Arafah: like the exhausted camel whose strength is gone and cannot be roused.",
            "bn": "মাহসূর শব্দে এসে ছবিটা শরীরী হয়ে ওঠে। তাবারী এর অর্থ করেন দোষযুক্ত, পথে আটকে পড়া, খরচ করার মতো কিছুই যার নেই। শব্দটির মূল তিনি খুঁজে পান আরবদের একটি কথায়। সওয়ারির পশুকে চালাতে চালাতে যখন তা আর চলতে পারে না, ক্লান্ত হয়ে পথে লুটিয়ে পড়ে, তখন তাকে বলে হাসীর। তাবারী বলেন, একই ধাতু থেকে আসে সফরে পশুকে নিঃশেষ করে ফেলা, চেয়ে চেয়ে কাউকে নিংড়ে ফেলা, আর দৃষ্টি শেষ সীমায় পৌঁছে ক্লান্ত হয়ে পড়া, যেমন আছে ৬৭:৪ আয়াতে। কুরতুবী ইবন আরাফার কথা আনেন: সেই ক্লান্ত উটের মতো, যার শক্তি ফুরিয়ে গেছে, আর তাকে ওঠানো যায় না।"
          },
          {
            "en": "Qatadah reads it differently: regretful over what you let slip, which takes the word from hasrah, remorse. Al-Qurtubi records that reading and calls it unlikely, because the agent noun from hasrah is hasir or hasran, and mahsur is not said in that sense. Al-Baghawi keeps both: cut off, with nothing to spend, then Qatadah's regret. As-Sa'di pictures the hand itself, bare and empty, with neither the wealth left in it nor praise standing in its place. The Muyassar joins the two strands: blamed and censured by people, and regretful over your waste and the loss of your wealth.",
            "bn": "কাতাদা শব্দটি অন্যভাবে পড়েন: যা হাতছাড়া করেছ তার জন্য অনুতপ্ত। এতে শব্দটি আসে হাসরাত থেকে, যার অর্থ আফসোস। কুরতুবী এই পাঠ উল্লেখ করে বলেন, এটা দূরবর্তী। কারণ হাসরাত থেকে কর্তাবাচক শব্দ হয় হাসির বা হাসরান, এ অর্থে মাহসূর বলা হয় না। বাগাভী দুটোই রাখেন: প্রথমে পথে আটকে পড়া, খরচের কিছু না থাকা, তারপর কাতাদার আফসোস। সা'দী হাতটারই ছবি আঁকেন। হাত শূন্য, খালি। তাতে সম্পদও আর নেই, সম্পদের বদলে প্রশংসাও আসেনি। মুয়াসসার দুটি ধারা মিলিয়ে দেয়: লোকে তোমাকে দোষ দেবে, নিন্দা করবে, আর তুমি অপচয় আর সম্পদ হারানোর জন্য অনুতপ্ত হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Said to Him, Meant for All",
          "bn": "সম্বোধন তাঁকে, উদ্দেশ্য সবাই"
        },
        "p": [
          {
            "en": "At-Tabari's paraphrase names the addressee: do not hold back your hand, O Muhammad, from spending in the rights of Allah. Al-Qurtubi says the verse speaks to the Prophet ﷺ while meaning his community, as often in the Qur'an, since he was their leader and their link to their Lord. Ma'arif al-Qur'an agrees, and gives the purpose: a moderate course in spending that neither stops a person helping others nor lands him in hardship. Al-Qurtubi then records a second view, introduced with it is said: the address is to the Prophet ﷺ himself, teaching him how to spend.",
            "bn": "তাবারীর ব্যাখ্যায় সম্বোধিত ব্যক্তির নাম আছে: হে মুহাম্মাদ, আল্লাহর হকে খরচ থেকে তোমার হাত গুটিয়ে রেখো না। কুরতুবী বলেন, আয়াতটি নবী ﷺ-কে সম্বোধন করছে, কিন্তু উদ্দেশ্য তাঁর উম্মত। কুরআনে এমন প্রায়ই ঘটে, কারণ তিনি ছিলেন তাদের নেতা, তাদের আর তাদের রবের মাঝে মাধ্যম। মাআরিফুল কুরআনও তাই বলে, আর উদ্দেশ্যটাও জানায়: খরচে এমন মাঝামাঝি পথ, যা মানুষকে অন্যের সাহায্য থেকেও বিরত রাখে না, আবার তাকে কষ্টেও ফেলে না। এরপর কুরতুবী 'বলা হয়' দিয়ে দ্বিতীয় একটি মত আনেন: সম্বোধন নবী ﷺ-এর নিজের প্রতি, তাঁকে খরচের পদ্ধতি শেখানো হচ্ছে।"
          },
          {
            "en": "With that second view comes a report. Al-Qurtubi gives it from Jabir and Ibn Mas'ud (RA): a boy came and said his mother was asking for something; the Prophet ﷺ said there was nothing with them that day; the boy said that she then asked him to clothe her with his shirt, and he took it off, gave it, and sat at home without it. In Jabir's version Bilal (RA) called the prayer, the people waited, some went in and found him so, and the verse came down. Al-Baghawi gives Jabir's version; Ma'arif names Ibn Marduwayh from Ibn Mas'ud and al-Baghawi from Jabir.",
            "bn": "এই দ্বিতীয় মতের সঙ্গে একটি বর্ণনা আসে। কুরতুবী তা আনেন জাবির ও ইবন মাসঊদ (রাঃ) থেকে। এক বালক এসে বলল, তার মা কিছু চাইছেন। নবী ﷺ বললেন, আজ আমাদের কাছে কিছু নেই। বালক তখন বলল, মা বলছেন, আপনার জামাটা দিয়ে আমাকে কাপড় পরান। তিনি জামা খুলে তাকে দিয়ে দিলেন, আর খালি গায়ে ঘরে বসে রইলেন। জাবিরের বর্ণনায় আছে, বিলাল (রাঃ) নামাযের আযান দিলেন, লোকেরা অপেক্ষা করল, কেউ কেউ ভেতরে গিয়ে তাঁকে এ অবস্থায় দেখল, আর তখন আয়াতটি নাযিল হলো। বাগাভী জাবিরের বর্ণনাটি আনেন। মাআরিফ জানায়, ইবন মারদুওয়াইহ এটি এনেছেন ইবন মাসঊদ থেকে, আর বাগাভী জাবির থেকে।"
          },
          {
            "en": "None of the commentaries fetched for this verse gives the report a chain or a grading. Al-Qurtubi files it under a view introduced with it is said, and at-Tabari and Ibn Kathir do not bring it. It is a report the tafsirs carry, not a settled occasion of revelation; the verse's place between the gentle word of 17:28 and the provision of 17:30 is enough to explain it.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই বর্ণনাটির সনদ বা মান উল্লেখ করেনি। কুরতুবী একে রেখেছেন 'বলা হয়' দিয়ে শুরু করা একটি মতের অধীনে। তাবারী ও ইবন কাসীর বর্ণনাটি আনেনইনি। তাই এটি তাফসীরে উল্লিখিত একটি বর্ণনা, নাযিলের নিশ্চিত প্রেক্ষাপট নয়। আয়াতটি বুঝতে এর অবস্থানই যথেষ্ট: আগে ১৭:২৮ আয়াতের নরম কথা, পরে ১৭:৩০ আয়াতের রিযকের কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Who Gave Everything",
          "bn": "যাঁরা সবটুকুই দিয়েছিলেন"
        },
        "p": [
          {
            "en": "Al-Qurtubi raises the obvious objection himself. The Prophet ﷺ stored nothing for the next day, and went hungry until he tied a stone over his stomach. Many of the Companions spent all their wealth in the path of Allah, and he did not rebuke them or object, because their certainty was sound and their insight strong. What Allah forbade, al-Qurtubi says, is excess in spending, emptying the hand by someone who is feared to be overtaken by regret for what has left it. Whoever trusts Allah's promise and the reward of what he spends is not the person the verse means.",
            "bn": "আপত্তিটা কুরতুবী নিজেই তোলেন। নবী ﷺ পরের দিনের জন্য কিছুই জমিয়ে রাখতেন না, ক্ষুধায় পেটে পাথর বাঁধতেন। অনেক সাহাবি আল্লাহর পথে নিজের সব সম্পদ খরচ করেছেন। তিনি তাঁদের ভর্ৎসনা করেননি, আপত্তিও করেননি, কারণ তাঁদের ইয়াকীন ছিল খাঁটি আর অন্তর্দৃষ্টি ছিল গভীর। কুরতুবী বলেন, আল্লাহ যা নিষেধ করেছেন তা হলো খরচে বাড়াবাড়ি। হাত খালি করে ফেলা নিষেধ সেই লোকের জন্য, যার ব্যাপারে আশঙ্কা আছে যে হাতছাড়া সম্পদের জন্য তার আফসোস জাগবে। আল্লাহর প্রতিশ্রুতি আর খরচের বিপুল সওয়াবের উপর যার ভরসা আছে, আয়াত তাকে উদ্দেশ্য করেনি।"
          },
          {
            "en": "His third point turns this into a measure. The verse, he says, forbids pouring out everything one has on the first requests that arrive, so that those who come later find nothing, or the giver leaves his own dependents without. He adds a saying of wisdom: I never saw extravagance without a right neglected beside it. And he calls this one of the verses whose ruling depends on the person's state, made clear only by looking at each person in turn. The Qur'an praises the same middle in 25:67: those who, when they spend, are neither extravagant nor stingy, but stand between.",
            "bn": "তাঁর তৃতীয় আলোচনা কথাটিকে মাপকাঠিতে নিয়ে আসে। তিনি বলেন, প্রথমে যে চাওয়াগুলো আসে, তাতেই সব ঢেলে দেওয়া আয়াতটি নিষেধ করেছে। তাতে পরে যারা আসবে তারা কিছুই পাবে না, অথবা দাতা নিজের পরিবারকেই বঞ্চিত করবে। এর সঙ্গে তিনি একটি প্রজ্ঞার কথা জুড়ে দেন: যেখানেই অপচয় দেখেছি, তার পাশেই দেখেছি কোনো হক নষ্ট হয়েছে। তিনি আরও বলেন, এ সেই আয়াতগুলোর একটি, যার বিধান মানুষের অবস্থার উপর নির্ভর করে। প্রত্যেক মানুষকে আলাদা করে দেখলেই তা স্পষ্ট হয়। এই মাঝামাঝি পথের প্রশংসা কুরআন করেছে ২৫:৬৭ আয়াতে: যারা খরচ করার সময় অপব্যয়ও করে না, কৃপণতাও করে না, বরং এ দুয়ের মাঝে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Cloaks of Iron",
          "bn": "লোহার দুটি জামা"
        },
        "p": [
          {
            "en": "Al-Bukhari's Sahih (1443) records from Abu Hurayrah (RA) the Prophet's ﷺ words: \"The example of an almsgiver and a miser is like the example of two persons who have two iron cloaks on them from their breasts to their collar bones, and when the almsgiver wants to give in charity, the cloak becomes capacious till it covers his whole body to such an extent that it hides his fingertips and covers his footprints (obliterates his tracks). And when the miser wants to spend, it (the iron cloak) sticks and every ring gets stuck to its place and he tries to widen it, but it did not become wide.\"",
            "bn": "বুখারী তাঁর সহীহ গ্রন্থে (১৪৪৩) আবূ হুরায়রা (রাঃ) থেকে বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: \"দানশীল আর কৃপণের দৃষ্টান্ত এমন দুই ব্যক্তির মতো, যাদের গায়ে বুক থেকে কণ্ঠার হাড় পর্যন্ত লোহার দুটি জামা। দানশীল যখনই দান করতে চায়, জামাটি প্রশস্ত হয়ে তার সারা শরীর ঢেকে ফেলে, এমনকি তার আঙুলের ডগা ঢেকে যায় আর পায়ের চিহ্ন মুছে যায়। আর কৃপণ যখন কিছু খরচ করতে চায়, প্রতিটি কড়া নিজের জায়গায় এঁটে বসে যায়। সে তা ঢিলা করতে চায়, কিন্তু তা ঢিলা হয় না।\""
          },
          {
            "en": "Ibn Kathir and al-Qurtubi both bring this hadith here, and neither presents it as the occasion of the verse. It is a general narration on giving and withholding, placed beside the verse for its theme. The two pictures meet all the same. The miser's rings that will not loosen answer the hand shackled to the neck, and the giver's cloak, spreading until it covers his tracks, answers the hand that opens to give.",
            "bn": "ইবন কাসীর ও কুরতুবী দুজনেই এখানে হাদীসটি আনেন, তবে কেউই একে আয়াত নাযিলের প্রেক্ষাপট বলেননি। এটি দান আর কৃপণতা নিয়ে একটি সাধারণ হাদীস, বিষয়ের মিলের কারণে আয়াতের পাশে রাখা। তবু দুই ছবি এক জায়গায় এসে মেলে। কৃপণের যে কড়াগুলো কিছুতেই ঢিলা হয় না, তা গলার সঙ্গে বাঁধা হাতেরই জবাব। আর দাতার যে জামা ছড়িয়ে গিয়ে পায়ের চিহ্ন পর্যন্ত ঢেকে দেয়, তা দানের জন্য খুলে যাওয়া হাতের ছবি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Hand Only Passes On",
          "bn": "হাত শুধু পৌঁছে দেয়"
        },
        "p": [
          {
            "en": "The next verse, 17:30, gives the ground beneath both warnings: your Lord extends provision for whom He wills and restricts it. Ibn Kathir, commenting on the two verses together, says it is Allah who provides and withholds, enriching and impoverishing by His wisdom, and knows who is fit for which. The giver's hand only passes on what was extended to it. Kept open for the rights it carries and closed enough for tomorrow, it leaves the exact measure, as al-Qurtubi said, to each person's state.",
            "bn": "পরের আয়াত, ১৭:৩০, দুটি সতর্কবাণীর নিচের ভিতটা দেখিয়ে দেয়: তোমার রব যার জন্য ইচ্ছা রিযক প্রশস্ত করেন, যার জন্য ইচ্ছা সীমিত করেন। দুই আয়াত একসঙ্গে ব্যাখ্যা করতে গিয়ে ইবন কাসীর বলেন, রিযক দেওয়া আর আটকে রাখা আল্লাহরই কাজ। নিজের প্রজ্ঞায় তিনি কাউকে ধনী করেন, কাউকে গরিব, আর জানেন কে কিসের উপযুক্ত। দাতার হাত তাই শুধু পৌঁছে দেয়, যা তার দিকে প্রসারিত করা হয়েছে। হাতে যে হকগুলো আছে তার জন্য খোলা থাকুক, আর কালকের জন্য কিছুটা বন্ধ। ঠিক কতটা, কুরতুবীর কথামতো, তা নির্ভর করে প্রত্যেকের নিজের অবস্থার উপর।"
          }
        ]
      }
    ]
  },
  "17:31": {
    "sections": [
      {
        "h": {
          "en": "Still Under the Same Decree",
          "bn": "একই ফরমানের ভেতরে"
        },
        "p": [
          {
            "en": "Wa-la taqtulu awladakum khashyata imlaq: and do not kill your children for fear of want. At-Tabari begins by placing the sentence. He reads it back to the head of the passage, wa-qada rabbuka alla ta'budu illa iyyahu, your Lord has decreed that you worship none but Him (17:23), and says taqtulu stands in the accusative position because it is joined to alla ta'budu. On his reading the prohibition is grammatically part of the same decree that began with worship and kindness to parents. Ma'arif al-Qur'an counts it the sixth injunction in a run of instructions it describes as human rights.",
            "bn": "ওয়া লা তাকতুলূ আওলাদাকুম খাশইয়াতা ইমলাক: অভাবের ভয়ে তোমরা তোমাদের সন্তানদের হত্যা করো না। তাবারী শুরুতেই বাক্যটির জায়গা ঠিক করে দেন। তিনি একে ফিরিয়ে নেন অনুচ্ছেদের শুরুর কথায়: ওয়া কাদা রাব্বুকা আল্লা তা'বুদূ ইল্লা ইয়্যাহু, তোমার রব ফয়সালা দিয়েছেন যে তোমরা তাঁকে ছাড়া আর কারও ইবাদত করবে না (১৭:২৩)। তাঁর ব্যাখ্যায় তাকতুলূ শব্দটি আল্লা তা'বুদূর সঙ্গে যুক্ত, তাই ব্যাকরণে তার অবস্থান নসব। অর্থাৎ ইবাদত আর বাবা-মায়ের প্রতি সদাচরণ দিয়ে যে ফরমান শুরু হয়েছিল, এই নিষেধও সেই একই ফরমানের অংশ। মাআরিফুল কুরআন একে গোনে মানুষের হক বিষয়ক নির্দেশমালার ষষ্ঠ নির্দেশ হিসেবে।"
          },
          {
            "en": "The neighbours show the road that leads here. The passage has moved from parents (17:23 and 17:24) to the kin, the poor and the traveller (17:26), then to the hand that is neither chained to the neck nor stretched out all the way (17:29). Then 17:30 states that your Lord extends provision for whom He wills and restricts it. Al-Muyassar opens its explanation of this verse from exactly that point: since you know that provision is in Allah's hand, do not kill your children for fear of poverty. After it come 17:32, on zina, and 17:33, on taking a life.",
            "bn": "আশপাশের আয়াতগুলো দেখায় পথটা কীভাবে এখানে এসে পৌঁছেছে। অনুচ্ছেদ শুরু হয়েছে বাবা-মা দিয়ে (১৭:২৩ ও ১৭:২৪), তারপর আত্মীয়, মিসকীন আর মুসাফির (১৭:২৬), তারপর সেই হাত, যা গলায় বাঁধাও নয়, পুরোপুরি মেলে দেওয়াও নয় (১৭:২৯)। এরপর ১৭:৩০ জানায়, আপনার রব যার জন্য ইচ্ছা রিযক বাড়িয়ে দেন, যার জন্য ইচ্ছা মেপে দেন। মুয়াসসার এ আয়াতের ব্যাখ্যা ঠিক সেখান থেকেই শুরু করে: যখন জানলেন রিযক আল্লাহর হাতে, তখন দারিদ্র্যের ভয়ে সন্তানদের হত্যা করবেন না। এর পরে আসে ১৭:৩২, যিনা নিয়ে, আর ১৭:৩৩, প্রাণ নেওয়া নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Girls Counted as a Burden",
          "bn": "মেয়েকে যখন বোঝা ভাবা হতো"
        },
        "p": [
          {
            "en": "At-Tabari says Allah addressed this to the Arabs because they used to kill the females among their children, fearing for themselves the cost of providing for them. He supports it with two reports from Qatada. In the first, the people of the Jahiliyya killed their children for fear of want, so Allah admonished them and told them that their provision and their children's provision rest with Allah. In the second, through another chain, Qatada says only: they used to kill the girls. Al-Baghawi uses the specific verb: they would bury their daughters alive, ya'iduna banatihim, for fear of want.",
            "bn": "তাবারী বলেন, আল্লাহ এ কথা আরবদের উদ্দেশে বলেছেন, কারণ তারা নিজেদের সন্তানদের মধ্যে মেয়েদের মেরে ফেলত। ভয় ছিল, তাদের পেছনে খরচ করতে গিয়ে নিজেরাই টানাটানিতে পড়বে। এর সমর্থনে তিনি কাতাদা থেকে দুটি বর্ণনা আনেন। প্রথমটিতে আছে, জাহিলিয়াতের লোকেরা অভাবের ভয়ে সন্তান হত্যা করত। তাই আল্লাহ তাদের উপদেশ দিলেন এবং জানিয়ে দিলেন, তাদের রিযক আর তাদের সন্তানদের রিযক আল্লাহরই দায়িত্বে। অন্য এক সনদে আসা দ্বিতীয়টিতে কাতাদা শুধু বলেন: তারা মেয়েদের মেরে ফেলত। বাগাভী নির্দিষ্ট ক্রিয়াটিই ব্যবহার করেন: অভাবের ভয়ে তারা মেয়েদের জীবন্ত কবর দিত, ইয়াইদূনা বানাতিহিম।"
          },
          {
            "en": "Ibn Kathir adds a detail of law. The people of the Jahiliyya did not let daughters inherit, and a man might kill his daughter so that his dependants would not multiply. He sets the prohibition beside the inheritance command in which Allah enjoins parents concerning their children (4:11): the Lord who guarded the children's shares also forbade taking their lives. Ma'arif al-Qur'an describes the custom as some people killing their children, particularly daughters, at birth, fearing the expense of their upkeep, and calls it a cruel custom the verse came to correct. The verse itself says awlad, children, and names no sex.",
            "bn": "ইবন কাসীর এর সঙ্গে আইনের একটি দিক যোগ করেন। জাহিলিয়াতের লোকেরা মেয়েদের মীরাস দিত না, আর কেউ কেউ নিজের মেয়েকেই মেরে ফেলত, যাতে পোষ্যের সংখ্যা না বাড়ে। তিনি এই নিষেধকে রাখেন মীরাসের সেই বিধানের পাশে, যেখানে আল্লাহ সন্তানদের ব্যাপারে বাবা-মাকে নির্দেশ দেন (৪:১১)। যে রব সন্তানদের অংশের হেফাজত করেছেন, তিনিই তাদের প্রাণ কেড়ে নেওয়া নিষেধ করেছেন। মাআরিফুল কুরআনের বর্ণনায়, কিছু লোক ভরণপোষণের খরচের ভয়ে জন্মের সময়েই সন্তানদের, বিশেষ করে মেয়েদের, মেরে ফেলত। একে সে বলে এক নিষ্ঠুর প্রথা, যা শোধরাতেই আয়াতটি এসেছে। তবে আয়াত নিজে বলে আওলাদ, সন্তান। ছেলে বা মেয়ে, কারও নাম আলাদা করে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Left but Smooth Stone",
          "bn": "হাতে শুধু মসৃণ পাথর"
        },
        "p": [
          {
            "en": "Imlaq is poverty. At-Tabari glosses khashyata imlaq as fear of scarcity and poverty, and brings the early glosses: Ibn 'Abbas, poverty; Mujahid, want and poverty; Qatada, fear of want. Al-Qurtubi defines it as poverty and owning nothing, then opens the picture inside the word. Amlaqa al-rajul, he explains, means nothing was left to the man but the malaqat, the great smooth stones, and he cites a poet of Hudhayl who uses malaqat for such rocks. From the lexicographer Shamir he adds that the verb works both ways: a man amlaqa when he became poor, and time amlaqa what was in his hand.",
            "bn": "ইমলাক মানে দারিদ্র্য। তাবারী খাশইয়াতা ইমলাকের অর্থ করেন অভাব আর দারিদ্র্যের ভয়, তারপর আগের যুগের ব্যাখ্যাগুলো আনেন। ইবন আব্বাস (রাঃ) বলেছেন দারিদ্র্য, মুজাহিদ বলেছেন অভাব ও দারিদ্র্য, কাতাদা বলেছেন অভাবের আশঙ্কা। কুরতুবী সংজ্ঞা দেন: দারিদ্র্য, নিজের বলে কিছু না থাকা। তারপর শব্দের ভেতরের ছবিটা খুলে দেখান। আমলাকার রাজুল মানে লোকটির কাছে মালাকাত ছাড়া কিছুই রইল না, আর মালাকাত হলো বড় বড় মসৃণ পাথর। এ অর্থে তিনি হুযাইল গোত্রের এক কবির পঙক্তি উদ্ধৃত করেন। ভাষাবিদ শামির থেকে আরও জানান, ক্রিয়াটি দুভাবেই চলে: মানুষ আমলাকা করল মানে সে গরিব হয়ে গেল, আর সময় আমলাকা করল মানে তার হাতে যা ছিল তা কেড়ে নিল।"
          },
          {
            "en": "The picture fits the fear the verse names. On Ibn Kathir's reading, taken up next, the fear is of poverty still to come: the parent in view is not starving at this moment but looking ahead at a field of bare rock. The verse does not mock the fear or call poverty unreal. It moves the question of provision from the parent's hands to Allah's, and it does so in the very next phrase, before the verdict on the deed. The worry is answered first; only then is the act condemned. That order leaves the frightened parent no excuse and no reason to despair.",
            "bn": "আয়াত যে ভয়ের নাম নিয়েছে, ছবিটা তার সঙ্গে মিলে যায়। ইবন কাসীরের ব্যাখ্যায়, যা পরে আসছে, এ ভয় সামনের দারিদ্র্যের। যে বাবা-মায়ের কথা হচ্ছে, তারা এই মুহূর্তে না খেয়ে নেই। তারা সামনে তাকিয়ে দেখছে ন্যাড়া পাথরের মাঠ। আয়াত এই ভয়কে ঠাট্টা করে না, দারিদ্র্যকে অবাস্তবও বলে না। বরং রিযকের প্রশ্নটা বাবা-মায়ের হাত থেকে সরিয়ে আল্লাহর হাতে রাখে, আর তা করে ঠিক পরের বাক্যাংশেই, কাজটির রায় দেওয়ার আগে। আগে দুশ্চিন্তার জবাব, তারপর কাজের নিন্দা। এই ক্রমের ফলে ভীত বাবা-মায়ের হাতে কোনো অজুহাতও থাকে না, হতাশ হওয়ার কারণও থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Bread Named Before Yours",
          "bn": "আপনার আগে তাদের রিযক"
        },
        "p": [
          {
            "en": "Ibn Kathir explains khashyata imlaq as fear that you will become poor later on, and draws the consequence: that is why the verse puts the children's provision first, nahnu narzuquhum wa iyyakum, We provide for them and for you. In al-An'am the wording is min imlaq, which he glosses simply as from poverty, and there the order turns: nahnu narzuqukum wa iyyahum, We provide for you and for them (6:151). Set side by side, his reading gives two situations. Where the want is only feared, the child's share is promised first; where the phrase is from poverty, the parent's own bread comes first.",
            "bn": "ইবন কাসীর খাশইয়াতা ইমলাকের ব্যাখ্যা করেন এভাবে: ভবিষ্যতে গরিব হয়ে পড়ার ভয়। তারপর এর ফল টানেন: এ কারণেই আয়াত সন্তানদের রিযকের কথা আগে এনেছে, নাহনু নারযুকুহুম ওয়া ইয়্যাকুম, আমিই তাদের রিযক দিই, তোমাদেরও। সূরা আনআমে শব্দটি মিন ইমলাক, তিনি এর অর্থ করেন সরাসরি দারিদ্র্যের কারণে। সেখানে ক্রমও উল্টে গেছে: নাহনু নারযুকুকুম ওয়া ইয়্যাহুম, আমিই তোমাদের রিযক দিই, তাদেরও (৬:১৫১)। দুটো পাশাপাশি রাখলে তাঁর ব্যাখ্যায় দুই অবস্থা দাঁড়ায়। যেখানে অভাব কেবল আশঙ্কা, সেখানে সন্তানের ভাগের প্রতিশ্রুতি আগে। যেখানে কথা দারিদ্র্যের কারণে, সেখানে বাবা-মায়ের নিজের রুটির কথা আগে।"
          },
          {
            "en": "Ma'arif al-Qur'an reads a further hint in the order: Allah indicates that He gives to the children first, then to the parents, and that when He sees a servant supporting his family or helping the weak, He gives him in proportion. It cites a hadith of this meaning without naming a collection. Al-Bukhari (2896) records one close in sense, not attached to this verse, reported by Mus'ab bin Sa'd. Once Sa`d (bin Abi Waqqas) thought that he was superior to those who were below him in rank. On that the Prophet (ﷺ) said, \"You gain no victory or livelihood except through (the blessings and invocations of) the poor amongst you.\"",
            "bn": "মাআরিফুল কুরআন এই ক্রমে আরেকটি ইঙ্গিত দেখে। আল্লাহ বুঝিয়ে দিয়েছেন, তিনি আগে সন্তানদের দেন, তারপর বাবা-মাকে। আর কোনো বান্দাকে পরিবার চালাতে বা দুর্বলদের সাহায্য করতে দেখলে তিনি সেই অনুপাতে তাকে দেন। মাআরিফ এ অর্থের একটি হাদীস আনে, তবে কোনো গ্রন্থের নাম বলে না। বুখারী (২৮৯৬) কাছাকাছি অর্থের একটি বর্ণনা রেখেছেন, যা এ আয়াতের সঙ্গে যুক্ত নয়। মুসআব ইবন সা'দ জানান, সা'দ ইবন আবী ওয়াক্কাস (রাঃ) একবার মনে করলেন, তাঁর চেয়ে নিচু অবস্থানের লোকদের উপর তাঁর শ্রেষ্ঠত্ব আছে। তখন নবী ﷺ বললেন: \"তোমাদের দুর্বলদের কারণেই কি তোমরা সাহায্য আর রিযক পাও না?\" (আমাদের অনুবাদ)"
          }
        ]
      },
      {
        "h": {
          "en": "Kinder Than the Child's Father",
          "bn": "বাবার চেয়েও বেশি দয়ালু"
        },
        "p": [
          {
            "en": "Two commentators open the verse with the same observation. Ibn Kathir: this noble verse shows that Allah is more merciful to His servants than a father to his child, since He forbids killing children just as He gave instructions about children in inheritance. As-Sa'di: this is of His mercy to His servants, for He is more merciful to them than their parents; He forbade parents to kill their children for fear of poverty and took on the provision of all of them. Al-Muyassar puts the same guarantee in plain words: He provides for the children as He provides for the fathers.",
            "bn": "দুজন তাফসীরকার আয়াতটি একই পর্যবেক্ষণ দিয়ে শুরু করেন। ইবন কাসীর বলেন, এই মহান আয়াত প্রমাণ করে, বাবা নিজের সন্তানের প্রতি যতটা দয়ালু, আল্লাহ তাঁর বান্দাদের প্রতি তার চেয়েও বেশি দয়ালু। কারণ মীরাসে তিনি যেমন সন্তানদের ব্যাপারে নির্দেশ দিয়েছেন, তেমনি সন্তান হত্যাও নিষেধ করেছেন। সা'দী বলেন, এ তাঁর বান্দাদের প্রতি রহমত, কারণ তিনি তাদের প্রতি তাদের বাবা-মায়ের চেয়েও বেশি দয়ালু। দারিদ্র্যের ভয়ে সন্তান হত্যা করতে তিনি বাবা-মাকে নিষেধ করেছেন এবং সবার রিযকের দায়িত্ব নিজে নিয়েছেন। মুয়াসসার একই নিশ্চয়তা সহজ ভাষায় বলে: তিনি সন্তানদের রিযক দেন, যেমন বাবাদের দেন।"
          },
          {
            "en": "The thought turns the usual picture around. We think of the parent as the child's protector, and most parents are. In the case the verse addresses, the parent has become the danger, and the newborn has no voice in the household's reckoning. So Allah speaks for the child who cannot. In the report at-Tabari relays from Qatada, Allah admonished them, wa'azahum, and told them that their provision and their children's rest with Him. The verse is addressed to the adults, but its mercy is aimed at the smallest person in the house.",
            "bn": "এ চিন্তা চেনা ছবিটাকে উল্টে দেয়। আমরা বাবা-মাকে সন্তানের রক্ষক ভাবি, আর বেশির ভাগ বাবা-মা তা-ই। কিন্তু আয়াত যে অবস্থার কথা বলছে, সেখানে বাবা-মা নিজেই বিপদ হয়ে দাঁড়িয়েছে। সংসারের হিসাব-নিকাশে নবজাতকের কোনো কথা বলার সুযোগ নেই। তাই যে কথা বলতে পারে না, আল্লাহ তার হয়ে কথা বলেন। কাতাদার যে বর্ণনা তাবারী এনেছেন, তাতে আছে, আল্লাহ তাদের উপদেশ দিলেন, ওয়াআজাহুম, এবং জানালেন, তাদের রিযক আর তাদের সন্তানদের রিযক তাঁরই দায়িত্বে। আয়াতের সম্বোধন বড়দের প্রতি, কিন্তু এর রহমতের লক্ষ্য ঘরের সবচেয়ে ছোট মানুষটি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sin Chosen, Not a Slip",
          "bn": "ভুল নয়, জেনেশুনে গুনাহ"
        },
        "p": [
          {
            "en": "The verse closes inna qatlahum kana khit'an kabira, and the readers differed over the key word. Al-Qurtubi calls khit'an, with kasra and a silent ta, the reading of the majority, and at-Tabari prefers it because the authoritative readers agree on it and the rest are isolated. Ibn 'Amir and Abu Ja'far read khata'an, as al-Qurtubi and al-Baghawi both report. For Ibn Kathir of Mecca, the reader rather than the commentator, both give a lengthened form, khita'an; an-Nahhas knew no sense for it and Abu Hatim judged it an error, while Abu 'Ali defended it. Al-Baghawi's summary: all carry one meaning, a great sin.",
            "bn": "আয়াত শেষ হয় ইন্না কাতলাহুম কানা খিত'আন কাবীরা দিয়ে, আর মূল শব্দটির উচ্চারণে কারীদের মধ্যে মতভেদ আছে। কুরতুবী বলেন, খা-তে যের আর তা সাকিন দিয়ে খিত'আন অধিকাংশ কারীর কিরাআত। তাবারীও এটিকেই অগ্রাধিকার দেন, কারণ প্রামাণ্য কারীরা এতে একমত, বাকিগুলো বিচ্ছিন্ন। কুরতুবী ও বাগাভী দুজনেই জানান, ইবন আমির ও আবু জাফর পড়েছেন খাতাআন। মক্কার ইবন কাসীরের জন্য, যিনি কারী, তাফসীরকার নন, দুজনেই দীর্ঘ রূপ খিতাআন উল্লেখ করেন। নাহহাস এর কোনো অর্থ খুঁজে পাননি, আবু হাতিম একে ভুল বলেছেন, আর আবু আলী এর পক্ষে যুক্তি দিয়েছেন। বাগাভীর সারকথা: সবগুলোর অর্থ একটিই, বড় গুনাহ।"
          },
          {
            "en": "At-Tabari then fixes the sense. Read as khit'an, the word can come from khati'a, to sin, and he reports that the Arabs say khati'tu when a man sins on purpose and akhta'tu when a wrong befalls him without intent. His conclusion: the meaning is ithm and khati'a, sin, not an error in the act, because they killed them deliberately and not by mistake, and it was for that deliberateness that their Lord reproached them. He gives Mujahid and Ibn 'Abbas glossing the word as khati'a. Al-Qurtubi relays the same distinction from al-Azhari: khati'a when the wrong is intended, akhta'a when it is not.",
            "bn": "এরপর তাবারী অর্থটা স্থির করেন। খিত'আন পড়লে শব্দটি আসতে পারে খাতিআ থেকে, যার মানে গুনাহ করা। তিনি আরবদের থেকে বর্ণনা করেন, কেউ জেনেশুনে গুনাহ করলে তারা বলে খাতি'তু, আর অনিচ্ছায় কোনো অন্যায় ঘটে গেলে বলে আখতা'তু। তাঁর সিদ্ধান্ত: এখানে অর্থ ইসম ও খাতীআ, অর্থাৎ গুনাহ, কাজের মধ্যে ঘটে যাওয়া ভুল নয়। কারণ তারা ভুল করে নয়, জেনেশুনেই সন্তানদের হত্যা করত, আর তাদের রব সেই ইচ্ছাকৃত কাজের জন্যই তাদের তিরস্কার করেছেন। মুজাহিদ ও ইবন আব্বাস (রাঃ) থেকেও তিনি আনেন, শব্দটির অর্থ খাতীআ। কুরতুবী আযহারী থেকে একই পার্থক্য তুলে ধরেন: অন্যায় ইচ্ছাকৃত হলে খাতিআ, অনিচ্ছাকৃত হলে আখতাআ।"
          },
          {
            "en": "Then kabir, great. As-Sa'di explains it as among the gravest of the major sins and gives three reasons: the mercy that has gone out of the heart, the great undutifulness, and the boldness to kill children who had committed no sin and no disobedience. Each reason looks at the killer as much as the killed. A heart that can do this has already lost something before the child is lost. The word the verse chooses leaves no room for the plea that it simply happened; the fear may have been real, but the hand was not forced.",
            "bn": "তারপর কাবীর, বড়। সা'দী একে বলেন কবীরা গুনাহগুলোর মধ্যে সবচেয়ে গুরুতরগুলোর একটি, আর কারণ দেখান তিনটি। অন্তর থেকে রহমত উঠে যাওয়া, আপনজনের হক চরমভাবে নষ্ট করা, আর এমন শিশুদের হত্যার দুঃসাহস, যারা কোনো গুনাহ বা নাফরমানি করেনি। প্রতিটি কারণ যতটা নিহতের দিকে তাকায়, ততটাই হত্যাকারীর দিকেও। যে অন্তর এ কাজ পারে, শিশুটি হারানোর আগেই সে নিজের ভেতরের কিছু একটা হারিয়ে ফেলেছে। আয়াত যে শব্দ বেছে নিয়েছে, তাতে 'এমনিই ঘটে গেছে' বলার সুযোগ থাকে না। ভয় হয়তো সত্যিই ছিল, কিন্তু হাতকে কেউ বাধ্য করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Second Only to Shirk",
          "bn": "শিরকের ঠিক পরেই"
        },
        "p": [
          {
            "en": "Ibn Kathir cites a hadith he says is in the two Sahihs. Al-Bukhari's wording (4477) reads as follows. Narrated `Abdullah: I asked the Prophet, \"What is the greatest sin in the Sight of Allah?\" He said, \"That you set up a rival unto Allah though He Alone created you.\" I said, \"That is indeed a great sin.\" Then asked, \"What is next?\" He said, \"To kill your son lest he should share your food with you.\" I asked, \"What is next?\" He said, \"To commit illegal sexual intercourse with the wife of your neighbor.\" It is in Sahih al-Bukhari, and Muslim records it as well (86).",
            "bn": "ইবন কাসীর একটি হাদীস আনেন এবং বলেন, তা দুই সহীহ গ্রন্থে আছে। বুখারীর (৪৪৭৭) ভাষ্যে আবদুল্লাহ ইবন মাসঊদ (রাঃ) বলেন: \"আমি নবী ﷺ-কে জিজ্ঞেস করলাম, আল্লাহর কাছে সবচেয়ে বড় গুনাহ কোনটি? তিনি বললেন, আল্লাহর সমকক্ষ দাঁড় করানো, অথচ তিনিই তোমাকে সৃষ্টি করেছেন। আমি বললাম, এ তো সত্যিই বড় গুনাহ। তারপর কোনটি? তিনি বললেন, তোমার সঙ্গে খাবে এই ভয়ে নিজের সন্তানকে হত্যা করা। আমি জিজ্ঞেস করলাম, তারপর কোনটি? তিনি বললেন, প্রতিবেশীর স্ত্রীর সঙ্গে ব্যভিচার করা।\" (আমাদের অনুবাদ) হাদীসটি সহীহ বুখারীতে আছে, মুসলিমও (৮৬) এটি বর্ণনা করেছেন।"
          },
          {
            "en": "The second answer carries the verse's own motive. The Arabic is an taqtula waladaka takhafu an yat'ama ma'aka: that you kill your child, afraid he will eat with you. It is the same fear of want, put into one plain image of a shared plate. Walad means a child of either sex; the English rendering above says son. The report is not given as the occasion of this verse, and in one of Muslim's chains it ends by saying that Allah revealed 25:68 in confirmation. What it adds here is rank: the deed comes directly after setting up a rival to Allah.",
            "bn": "দ্বিতীয় উত্তরটিতে আয়াতের নিজের কারণটাই আছে। আরবি পাঠ: আন তাকতুলা ওয়ালাদাকা তাখাফু আন ইয়াত'আমা মা'আক, অর্থাৎ সন্তান তোমার সঙ্গে খাবে, এই ভয়ে তাকে হত্যা করা। অভাবের সেই একই ভয়, একসঙ্গে খাওয়ার থালার এক সহজ ছবিতে বলা। ওয়ালাদ শব্দে ছেলে-মেয়ে দুই-ই বোঝায়। হাদীসটি এ আয়াতের শানে নুযূল হিসেবে আসেনি। মুসলিমের এক সনদে বরং এর শেষে আছে, আল্লাহ এর সত্যায়নে ২৫:৬৮ নাযিল করেছেন। এখানে হাদীসটি যা যোগ করে তা হলো স্থান: আল্লাহর সঙ্গে সমকক্ষ দাঁড় করানোর ঠিক পরেই এ কাজের জায়গা।"
          }
        ]
      },
      {
        "h": {
          "en": "Mouths Counted Against Pay",
          "bn": "বেতনের সঙ্গে মুখ গোনা"
        },
        "p": [
          {
            "en": "A word on what the verse is and is not. It describes, as the commentators report it, a custom of the Jahiliyya in which some fathers killed their children, chiefly daughters, for fear of want. The verse names that past practice and forbids it; it licenses nothing against any living person or community, and gives no ground for scorn of any people, past or present. Nor is it a word against women. The girls the commentators name are the ones the verse defends, and the Lord who forbade their killing is the One who gave daughters their share in inheritance.",
            "bn": "আয়াতটি কী বলে আর কী বলে না, সে বিষয়ে একটি কথা। তাফসীরকারদের বর্ণনা অনুযায়ী এটি জাহিলিয়াতের এক প্রথার কথা বলে। তখন কিছু বাবা অভাবের ভয়ে সন্তানদের, বিশেষ করে মেয়েদের, মেরে ফেলত। আয়াত সেই অতীত প্রথার নাম নিয়ে তা নিষেধ করেছে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো অনুমতি দেয় না। অতীত বা বর্তমানের কোনো জাতিকে তুচ্ছ করারও ভিত্তি দেয় না। নারীদের বিরুদ্ধেও এ আয়াতে কিছু নেই। তাফসীরকারেরা যে মেয়েদের কথা বলেছেন, আয়াত তাদেরই রক্ষা করছে। আর যে রব তাদের হত্যা নিষেধ করেছেন, তিনিই মীরাসে মেয়েদের অংশ নির্ধারণ করেছেন।"
          },
          {
            "en": "The fear itself has not left the world. Few readers will ever stand where those fathers stood, but the same arithmetic still creeps into how a household counts its mouths: a dependant seen only as a cost, a relative's need weighed only against one's own pay, a newborn greeted with a sum before a prayer. The verse answers that arithmetic in three Arabic words, We provide for them and for you, before it says anything about sin. The ring of commands closes at 17:39, which calls them part of the wisdom your Lord revealed. Here the wisdom begins with trust.",
            "bn": "ভয়টা কিন্তু দুনিয়া থেকে চলে যায়নি। সেই বাবাদের জায়গায় পাঠকদের খুব কমজনকেই কখনো দাঁড়াতে হবে। তবু সেই একই অঙ্ক চুপিসারে ঢুকে পড়ে সংসারের মুখ গোনার হিসাবে। নির্ভরশীল কাউকে শুধু খরচ হিসেবে দেখা হয়। আত্মীয়ের প্রয়োজন মাপা হয় কেবল নিজের বেতনের সঙ্গে। নবজাতককে দোয়ার আগে স্বাগত জানায় একটা হিসাব। গুনাহের কথা বলার আগেই আয়াত তিনটি আরবি শব্দে সেই অঙ্কের জবাব দেয়: আমিই তাদের রিযক দিই, তোমাদেরও। নির্দেশমালার এই বৃত্ত শেষ হয় ১৭:৩৯-এ, যেখানে এগুলোকে বলা হয়েছে আপনার রবের ওহী করা হিকমতের অংশ। এখানে সেই হিকমতের শুরু তাওয়াক্কুল দিয়ে।"
          }
        ]
      }
    ]
  },
  "17:33": {
    "sections": [
      {
        "h": {
          "en": "The Life Set Apart",
          "bn": "যে প্রাণ পবিত্র করা হয়েছে"
        },
        "p": [
          {
            "en": "This command does not stand alone. It falls inside a run of instructions that the sura calls wisdom your Lord has revealed (17:39), and it comes straight after two other prohibitions: do not kill your children for fear of poverty (17:31), and do not approach unlawful intercourse (17:32). Read together, these verses fence a human life on every side. Here the fence is plainest of all: do not kill the soul that Allah has made inviolable, except by right. The soul comes first; the exceptions come after, and narrowly.",
            "bn": "এই আদেশ একা দাঁড়িয়ে নেই। এটি একগুচ্ছ নির্দেশের ভেতরে রয়েছে, যেগুলোকে সূরাটি বলে আপনার রবের নাজিল করা হিকমাত (১৭:৩৯)। আর এর ঠিক আগে আছে আরও দুটি নিষেধ: দারিদ্র্যের ভয়ে সন্তানদের হত্যা কোরো না (১৭:৩১), আর যিনার কাছেও যেয়ো না (১৭:৩২)। একসঙ্গে পড়লে এই আয়াতগুলো মানুষের প্রাণকে চারদিক থেকে ঘিরে রাখে। এখানে বেড়াটা সবচেয়ে স্পষ্ট: আল্লাহ যে প্রাণকে পবিত্র করেছেন তা যথাযথ কারণ ছাড়া হত্যা কোরো না। প্রাণের কথা আগে, ছাড়পত্রের কথা পরে এবং তা সংকীর্ণভাবে।"
          },
          {
            "en": "Whose life? As-Sa'di reads the soul Allah forbade as sweeping in its reach: it takes in the young and the old, male and female, the free and the slave, the Muslim and the non-Muslim who lives under a covenant of protection. None of these may be killed but by right. Ad-Dahhak notes that this was the first passage of the Qur'an revealed about killing, and that it came down in Mecca, before any command to fight. The law of blood, in other words, was set before the community held any power to enforce it.",
            "bn": "কার প্রাণ? সা'দী বলেন, আল্লাহ যে প্রাণ হারাম করেছেন তার পরিধি অনেক বিস্তৃত। এতে আসে ছোট ও বড়, পুরুষ ও নারী, স্বাধীন ও দাস, মুসলিম, আর নিরাপত্তার চুক্তির অধীনে থাকা অমুসলিমও। যথাযথ কারণ ছাড়া এদের কাউকেই হত্যা করা যায় না। দাহহাক জানান, হত্যার ব্যাপারে কুরআনে সবার আগে নাজিল হওয়া অংশ এটিই, আর তা নেমেছিল মক্কায়, যুদ্ধের কোনো আদেশ আসার আগেই। অর্থাৎ রক্তের বিধান স্থির হয়ে গিয়েছিল সমাজের হাতে তা কার্যকর করার শক্তি আসার আগেই।"
          },
          {
            "en": "Ma'arif al-Qur'an observes that virtually every people, faith, and sect has treated the unjust taking of life as a grave crime; the Qur'an does not invent the horror of murder but names it and ranks it. And the placement matters. A verse that has just forbidden killing your own children out of fear of want now widens the circle to every protected soul. The command is not narrow self-interest; it is the sanctity of a human life as such.",
            "bn": "মাআরিফুল কুরআন বলছে, দুনিয়ার প্রায় সব জাতি, ধর্ম আর সম্প্রদায় অন্যায়ভাবে প্রাণ নেওয়াকে গুরুতর অপরাধ বলে মেনেছে। খুন যে ভয়াবহ, এ কথা কুরআন নতুন করে বানায়নি; কুরআন একে নাম ধরে ডাকে আর বুঝিয়ে দেয় অপরাধটা কত বড়। আয়াতটা কোথায় বসেছে, সেটাও গুরুত্বপূর্ণ। একটু আগেই অভাবের ভয়ে নিজের সন্তান হত্যা নিষেধ করা হয়েছে; এবার গণ্ডিটা বড় হয়ে প্রতিটি সুরক্ষিত প্রাণকে ভেতরে নিয়ে নেয়। এই আদেশ কোনো সংকীর্ণ স্বার্থের হিসাব নয়। কথাটা মানুষের প্রাণের পবিত্রতা নিয়ে, প্রাণটা মানুষের বলেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Except by Right",
          "bn": "কেবল যথাযথ কারণে"
        },
        "p": [
          {
            "en": "The exception is a single phrase: illa bi'l-haqq, except by right. At-Tabari spells out what that right is. A life may be taken, he says, only for disbelief after Islam, for unlawful intercourse after marriage, or as retaliation for a life already taken; a disbeliever forfeits protection only when no covenant of safety stands over him. Notice the shape of it. The clause does not loosen the prohibition. It lists the narrow, named grounds on which it does not apply, and closes the door on every other.",
            "bn": "ব্যতিক্রমটা মাত্র একটি শব্দগুচ্ছে: ইল্লা বিল-হাক্ক, অর্থাৎ যথাযথ কারণ ছাড়া। সেই কারণ কী, তাবারী খুলে বলেছেন। তাঁর মতে প্রাণ নেওয়া যায় কেবল তিন কারণে: ইসলাম গ্রহণের পর কুফরি করলে, বিয়ের পর যিনা করলে, কিংবা কারও প্রাণ নেওয়ার বদলা হিসেবে। আর কোনো অমুসলিম নিরাপত্তা হারায় কেবল তখনই, যখন তার জন্য কোনো নিরাপত্তা-চুক্তি বহাল থাকে না। বাক্যটির গড়ন খেয়াল করুন। এটি নিষেধকে ঢিলে করে না। যে কয়টি সংকীর্ণ, নির্দিষ্ট কারণে নিষেধ খাটে না, শুধু সেগুলোর নাম বলে দেয়, আর বাকি সব পথের দরজা বন্ধ করে দেয়।"
          },
          {
            "en": "Al-Muyassar gathers the same grounds under one word, shar'i, lawful: retaliation, the stoning of the married adulterer, and the killing of the apostate. As-Sa'di keeps that list and adds the armed aggressor in the act of his aggression, when nothing short of killing will stop him. None of these is a private matter. Each is a judgement of the law, carried out by lawful authority, not a warrant any individual holds over another.",
            "bn": "মুয়াসসার এই একই কারণগুলোকে একটি শব্দে জড়ো করেন: শরঈ, অর্থাৎ শরীয়তসম্মত। কারণগুলো হলো কিসাস, বিবাহিত ব্যভিচারীকে রজম, আর মুরতাদকে হত্যা। সা'দী এই তালিকা রেখে আরেকটি যোগ করেন: সশস্ত্র হামলাকারী, হামলা চলাকালেই, যখন হত্যা ছাড়া তাকে থামানোর আর কোনো উপায় থাকে না। এর কোনোটিই ব্যক্তিগত ব্যাপার নয়। প্রতিটিই শরীয়তের রায়, যা কার্যকর করে বৈধ কর্তৃপক্ষ। কারও হাতে অন্যের প্রাণ নেওয়ার কোনো ছাড়পত্র এখানে নেই।"
          },
          {
            "en": "Al-Qurtubi passes quickly over the phrase here, noting that he treated it fully in Sura al-An'am (6:151), where the same prohibition appears. That brevity is itself instructive: the exceptions are settled, few, and defined, so there is little left to argue. The weight of the verse sits on the rule, not the exception. Inviolability is the standing state of every soul named above; except by right opens only a small and guarded door, and it is the courts, not the aggrieved party, who decide whether a given case has passed through it.",
            "bn": "কুরতুবী এখানে বাক্যাংশটি নিয়ে বেশি কথা বলেননি। তিনি জানিয়ে দেন, সূরা আনআমে (৬:১৫১), যেখানে একই নিষেধ এসেছে, সেখানে এর পুরো আলোচনা করেছেন। এই সংক্ষিপ্ততাও কিছু শেখায়: ব্যতিক্রমগুলো মীমাংসিত, সংখ্যায় অল্প, সীমা টানা; তাই তর্কের জায়গা সামান্য। আয়াতের ভার নিয়মের উপর, ব্যতিক্রমের উপর নয়। উপরে বলা প্রতিটি প্রাণের স্বাভাবিক অবস্থাই হলো সে অলঙ্ঘনীয়। ইল্লা বিল-হাক্ক কেবল একটা ছোট, পাহারা দেওয়া দরজা খোলে। আর কোনো ঘটনা সেই দরজা দিয়ে পার হয়েছে কি না, তা ঠিক করে আদালত, ক্ষতিগ্রস্ত পক্ষ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Authority Given the Heir",
          "bn": "উত্তরাধিকারীর হাতে অধিকার"
        },
        "p": [
          {
            "en": "And whoever is killed unjustly, We have given his heir authority. The heir, as-Sa'di explains, is the nearest of the slain man's male kin; where none exists, al-Muyassar and Ma'arif al-Qur'an say it passes to the ruler, who stands as guardian of every Muslim. Authority for what? The commentators agree: the heir may have the killer put to death in retaliation, or accept blood-money and spare him, or pardon him outright with nothing taken. Three roads open, and the choice sits in the heir's hand.",
            "bn": "আর কাউকে অন্যায়ভাবে হত্যা করা হলে আমি তার উত্তরাধিকারীকে অধিকার দিয়েছি। সা'দী বলেন, এই উত্তরাধিকারী হলেন নিহত ব্যক্তির সবচেয়ে নিকট পুরুষ আত্মীয়। এমন কেউ না থাকলে, মুয়াসসার ও মাআরিফুল কুরআন বলছে, অধিকারটা যায় শাসকের হাতে, কারণ তিনিই প্রতিটি মুসলিমের অভিভাবক। কীসের অধিকার? তাফসীরকারেরা একমত: উত্তরাধিকারী চাইলে খুনির উপর কিসাস কার্যকর করাতে পারেন, চাইলে রক্তমূল্য নিয়ে তাকে প্রাণে বাঁচিয়ে দিতে পারেন, আবার চাইলে কিছু না নিয়েই মাফ করে দিতে পারেন। তিনটি পথ খোলা, আর কোনটা বেছে নেবেন তা উত্তরাধিকারীর হাতে।"
          },
          {
            "en": "On the word sultan the commentators divide, and the difference is worth keeping. Ibn Abbas reads it as a clear proof, a warrant from Allah the heir presents when he claims his due; Malik, as al-Qurtubi reports, reads it as the command of Allah. Beyond that they split on what the command grants. Ibn Abbas, ad-Dahhak, and ash-Shafi'i take it as the whole choice among killing, blood-money, and pardon; Qatada, and Malik and Abu Hanifa in another report, take it narrowly, as the right of retaliation itself. The verse is read both ways.",
            "bn": "সুলতান শব্দের অর্থ নিয়ে তাফসীরকারদের মত ভিন্ন, আর এই মতভেদ মনে রাখার মতো। ইবন আব্বাসের মতে এর অর্থ সুস্পষ্ট দলিল: আল্লাহর দেওয়া এমন প্রমাণ, যা উত্তরাধিকারী নিজের হক দাবি করার সময় পেশ করেন। কুরতুবীর বর্ণনায় মালিকের মতে এর অর্থ আল্লাহর আদেশ। এরপর প্রশ্ন ওঠে, এই আদেশ ঠিক কী দেয়, আর সেখানেও তাঁদের মত দুই রকম। ইবন আব্বাস, দাহহাক আর শাফিঈর মতে এটি পুরো এখতিয়ার: কিসাস, রক্তমূল্য বা ক্ষমা, যেকোনোটি বেছে নেওয়া। কাতাদা, আর অন্য এক বর্ণনায় মালিক ও আবু হানিফা, একে আরও সংকীর্ণ অর্থে নেন: শুধু কিসাসের অধিকার। আয়াতটি দুভাবেই পড়া হয়েছে।"
          },
          {
            "en": "As-Sa'di adds the conditions under which that authority even arises: the killing must have been deliberate, wrongful, and between parties of comparable standing. And the right belongs to the heir, not to the state acting over his head. No retaliation is carried out except by his leave; if he pardons, it falls away entirely. The verse does not merely permit justice for the slain. It entrusts the decision to the person the loss fell upon, and then, as the next clause shows, it binds him.",
            "bn": "সা'দী সেই শর্তগুলোও বলে দেন, যেগুলো পূরণ হলে তবেই এই অধিকার জন্মায়: হত্যাটি হতে হবে ইচ্ছাকৃত ও অন্যায়, আর দুই পক্ষ হতে হবে সমমর্যাদার। আর অধিকারটা উত্তরাধিকারীর; তাঁকে পাশ কাটিয়ে রাষ্ট্র নিজে থেকে এটা প্রয়োগ করতে পারে না। তাঁর অনুমতি ছাড়া কিসাস কার্যকর হয় না, আর তিনি মাফ করলে কিসাস পুরোপুরি বাতিল হয়ে যায়। আয়াত শুধু নিহতের পক্ষে বিচারের অনুমতি দেয় না। ক্ষতিটা যার উপর পড়েছে, সিদ্ধান্ত তুলে দেয় তারই হাতে। তারপর, পরের অংশে যেমন দেখা যাবে, তাকে বেঁধেও দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Sahih Records",
          "bn": "সহীহ বুখারীর বর্ণনা"
        },
        "p": [
          {
            "en": "The clearest commentary on except by right is a hadith the mufassirun cite here in one voice. Al-Bukhari records, from Abdullah ibn Mas'ud, that the Messenger of Allah said: The blood of a Muslim who bears witness that none has the right to be worshipped but Allah and that I am the Messenger of Allah is not lawful except in one of three cases: a life for a life, a married person who commits adultery, and one who abandons his religion and forsakes the community. It is a sound report, recorded by al-Bukhari in his Sahih.",
            "bn": "যথাযথ কারণ বলতে কী বোঝায়, তার সবচেয়ে স্পষ্ট ব্যাখ্যা একটি হাদিস, যা তাফসীরকারেরা এখানে একবাক্যে উল্লেখ করেন। বুখারী আবদুল্লাহ ইবন মাসঊদ (রাঃ) থেকে বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: যে মুসলিম সাক্ষ্য দেয় যে আল্লাহ ছাড়া কোনো ইলাহ নেই এবং আমি আল্লাহর রাসূল, তিনটি অবস্থার কোনো একটি ছাড়া তার রক্ত হালাল নয়: প্রাণের বদলে প্রাণ, বিবাহিত ব্যভিচারী, আর যে নিজের দ্বীন ছেড়ে জামাআত থেকে বেরিয়ে যায়। হাদিসটি সহীহ; বুখারী তাঁর সহীহ গ্রন্থে এটি এনেছেন।"
          },
          {
            "en": "Read the three against the verse and they line up exactly. A life for a life is retaliation for murder, the ground the whole verse turns on. The other two, the married adulterer and the person who leaves the faith and the community, are matters for the court, not the street. The hadith is why except by right cannot be stretched: the Prophet named the cases, and they are closed. Outside them the prohibition returns, and the believer's blood stays, as the report puts it, unlawful to shed.",
            "bn": "তিনটিকে আয়াতের পাশে রেখে দেখুন, হুবহু মিলে যায়। প্রাণের বদলে প্রাণ মানে খুনের কিসাস, গোটা আয়াত যাকে ঘিরে। বাকি দুটি, বিবাহিত ব্যভিচারী আর দ্বীন ও জামাআত ত্যাগকারী, আদালতের বিষয়, রাস্তার নয়। এই হাদিসের কারণেই যথাযথ কারণ কথাটাকে টেনে বড় করা যায় না: নবী ﷺ অবস্থাগুলোর নাম বলে দিয়েছেন, তালিকা সেখানেই শেষ। এর বাইরে গেলেই নিষেধ আবার ফিরে আসে, আর মুমিনের রক্ত, হাদিসের ভাষায়, ঝরানো হারামই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Measured, One for One",
          "bn": "মেপে, একের বদলে এক"
        },
        "p": [
          {
            "en": "Then the guard: but let him not exceed limits in taking life. The commentators give three faces to this excess, and at-Tabari, al-Qurtubi, and al-Baghawi record all of them. First, that the heir must not kill anyone but the killer himself. Second, that he must not kill two, or several, in return for one. Third, that he must not mutilate the killer's body. Mujahid, Sa'id ibn Jubayr, Qatada, and others are named behind these readings, and the commentators note that all three are meant, since each is a kind of excess the verse forbids.",
            "bn": "এরপর আসে লাগাম: তবে সে যেন হত্যার ব্যাপারে সীমা না ছাড়ায়। তাফসীরকারেরা এই সীমালঙ্ঘনের তিনটি রূপ বলেছেন, আর তাবারী, কুরতুবী ও বাগভী তিনটিই উল্লেখ করেছেন। এক, উত্তরাধিকারী খুনি ছাড়া অন্য কাউকে হত্যা করবেন না। দুই, একজনের বদলে দুজন বা কয়েকজনকে হত্যা করবেন না। তিন, খুনির দেহ বিকৃত করবেন না। মুজাহিদ, সাঈদ ইবন জুবায়র, কাতাদা প্রমুখ থেকে এই ব্যাখ্যাগুলো এসেছে। তাফসীরকারেরা বলেন, তিনটিই আয়াতের উদ্দেশ্য, কারণ প্রতিটিই এমন বাড়াবাড়ি, যা আয়াত নিষেধ করেছে।"
          },
          {
            "en": "The excess had a concrete history. Ma'arif al-Qur'an describes the custom of the age before Islam: when a man was killed, his people would not rest with the killer's life alone. If the slain was someone of rank, they would take two lives for one, or three, or more, and some, carried away by rage, would cut off the nose and ears of the dead. Against all of this the verse sets a single measure. Retaliation is like for like, one life for the one taken, and the body is left whole.",
            "bn": "এই বাড়াবাড়ির একটা বাস্তব ইতিহাস ছিল। মাআরিফুল কুরআন ইসলাম-পূর্ব যুগের রীতি বর্ণনা করে: কেউ খুন হলে তার লোকজন কেবল খুনির প্রাণেই সন্তুষ্ট হতো না। নিহত যদি মর্যাদাবান কেউ হতো, তারা একজনের বদলে দুজন, তিনজন বা আরও প্রাণ নিত, আর কেউ কেউ রাগে অন্ধ হয়ে মৃতের নাক-কান কেটে ফেলত। এই সবকিছুর বিপরীতে আয়াত একটি মাপ বসিয়ে দেয়। কিসাস হলো সমানে সমান, একটি প্রাণের বদলে একটি প্রাণ, আর দেহ অক্ষত রেখে দেওয়া হয়।"
          },
          {
            "en": "Ma'arif draws the principle out. Injustice is answered not with injustice but with justice, even while the wrongdoer is being punished. So long as the heir keeps to lawful retaliation, the Shari'a stands behind him. But if revenge blinds him and he crosses the line, the roles reverse: the wronged party becomes a wrongdoer, and the killer, now wronged in turn, gains the law's protection. Allah's help withdraws from whoever exceeds and shields the other side instead.",
            "bn": "মাআরিফুল কুরআন নীতিটা টেনে বের করে। অন্যায়ের জবাব অন্যায় দিয়ে নয়, বিচার দিয়ে দিতে হয়, অপরাধীকে শাস্তি দেওয়ার সময়েও। উত্তরাধিকারী যতক্ষণ বৈধ কিসাসের ভেতরে থাকেন, শরীয়তের বিধান ততক্ষণ তাঁর পক্ষে দাঁড়ায়। কিন্তু প্রতিশোধে অন্ধ হয়ে তিনি সীমা পেরোলে ভূমিকা উল্টে যায়: যে মজলুম ছিল সে জালিম হয়ে যায়, আর খুনি, এবার নিজেই মজলুম, পেয়ে যায় আইনের আশ্রয়। যে সীমা ছাড়ায় আল্লাহর সাহায্য তার কাছ থেকে সরে গিয়ে অন্যজনকে আগলে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is Told Not To",
          "bn": "নিষেধটা কার প্রতি"
        },
        "p": [
          {
            "en": "A second thing hides in how the words are recited. Most readers say fa-la yusrif, in the third person, so the one warned not to exceed is the heir. But Hamza and al-Kisa'i, al-Baghawi reports, read fa-la tusrif, in direct address. At-Tabari and al-Qurtubi explain that this falls on the Prophet and the leaders after him, the holders of lawful authority. And in one report from Mujahid, the address turns instead to the original killer, warned not to shed blood unlawfully at all.",
            "bn": "খেয়াল করার মতো দ্বিতীয় একটা জিনিস লুকিয়ে আছে শব্দগুলো কীভাবে তিলাওয়াত হয় তার ভেতরে। বেশির ভাগ পাঠক পড়েন ফালা ইউসরিফ, নাম-পুরুষে, ফলে সীমা না ছাড়ানোর সতর্কবাণী যায় উত্তরাধিকারীর দিকে। কিন্তু বাগভী জানান, হামযা ও কিসাঈ পড়েন ফালা তুসরিফ, সরাসরি সম্বোধনে। তাবারী ও কুরতুবী ব্যাখ্যা করেন যে এই সম্বোধন পড়ে নবী ﷺ আর তাঁর পরের সমাজ-নেতাদের উপর, অর্থাৎ বৈধ কর্তৃপক্ষের উপর। আর মুজাহিদ থেকে একটি বর্ণনায় সম্বোধন বরং আসল খুনির দিকে ফেরে, তাকে গোড়াতেই সতর্ক করা হয় যেন সে অন্যায়ভাবে রক্তপাত না করে।"
          },
          {
            "en": "At-Tabari brings the readings together. When Allah directs a command to His Prophet in a matter of religion, he says, it is a ruling upon all His servants; and when He forbids one of them, He forbids them all. So it makes little difference whether the verse restrains the heir, the ruler, or the killer from excess. Each reading forbids the same thing to everyone with a hand in the taking of life. The ban on going too far is not aimed at one party alone; it fences the whole chain of vengeance.",
            "bn": "তাবারী পাঠ দুটিকে এক জায়গায় আনেন। তিনি বলেন, আল্লাহ যখন দ্বীনের কোনো বিষয়ে তাঁর নবীকে আদেশ দেন, তা তাঁর সব বান্দার উপরই বিধান। আর তিনি যখন তাদের একজনকে নিষেধ করেন, তখন সবাইকেই নিষেধ করেন। তাই আয়াত উত্তরাধিকারী, শাসক না খুনি, কাকে বাড়াবাড়ি থেকে ঠেকায় তাতে খুব একটা তফাত হয় না। প্রতিটি পাঠই একই জিনিস নিষেধ করে তাদের সবার প্রতি, প্রাণ নেওয়ার সঙ্গে যাদের হাত জড়িত। সীমা ছাড়ানোর নিষেধ কেবল কোনো এক পক্ষের জন্য নয়, তা গোটা প্রতিশোধের শেকলটাকেই বেঁধে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Supported by the Law",
          "bn": "শরীয়ত তার পক্ষে"
        },
        "p": [
          {
            "en": "The verse ends: indeed, he has been supported. Supported who? The commentators divide again. At-Tabari holds that he is the heir, backed against the killer, and prefers this because the heir is the wronged party nearest to the words. But al-Baghawi carries a reading from Mujahid that he is the slain man himself, supported in this world by the retaliation owed on his behalf and in the next by the expiation of his sins. Ibn Kathir sums it plainly: the heir is helped against the killer by the Shari'a, and usually by divine decree as well.",
            "bn": "আয়াত শেষ হয় এই কথায়: নিশ্চয়ই তাকে সাহায্য করা হয়েছে। কাকে? এখানেও তাফসীরকারদের মত ভিন্ন। তাবারীর মতে সে উত্তরাধিকারী, খুনির বিরুদ্ধে যাকে সাহায্য করা হয়। এই মতটিকেই তিনি অগ্রাধিকার দেন, কারণ শব্দগুলোর সবচেয়ে কাছে যে মজলুম পক্ষের উল্লেখ, সে এই উত্তরাধিকারীই। কিন্তু বাগভী মুজাহিদ থেকে আরেকটি ব্যাখ্যা আনেন: সে হলো নিহত ব্যক্তি নিজেই। দুনিয়ায় তাকে সাহায্য করা হয় তার পক্ষে পাওনা কিসাস দিয়ে, আর আখিরাতে তার গুনাহ মাফ করে দিয়ে। ইবন কাসীর সোজা কথায় বলেন: শরীয়ত উত্তরাধিকারীকে খুনির বিরুদ্ধে সাহায্য করে, আর সাধারণত তাকদিরও তার পক্ষে থাকে।"
          },
          {
            "en": "Al-Qurtubi raises the obvious objection: how many an heir is failed and never reaches his right? His answer is careful. The help comes sometimes through the truth being made plain, sometimes through the right being carried out, sometimes through both; whichever it is, it is help from Allah. Supported, then, is no guarantee that vengeance always succeeds in the world. It is the assurance that the law and the truth stand with the wronged, whatever a particular case turns out to be.",
            "bn": "কুরতুবী মনে আসা আপত্তিটা নিজেই তোলেন: কত উত্তরাধিকারীই তো ব্যর্থ হন, নিজের হক আর পান না! তাঁর জবাব মেপে মেপে দেওয়া। সাহায্য কখনো আসে সত্য প্রকাশ হয়ে যাওয়ার মধ্য দিয়ে, কখনো হক আদায় হওয়ার মধ্য দিয়ে, কখনো দুটোই। যেভাবেই আসুক, তা আল্লাহরই সাহায্য। তাই ‘সাহায্যপ্রাপ্ত’ কথার মানে এই নিশ্চয়তা নয় যে দুনিয়ায় প্রতিশোধ সবসময় সফল হবে। এর মানে এই আশ্বাস যে আইন আর সত্য মজলুমের পাশে আছে, কোনো নির্দিষ্ট মামলার পরিণতি যা-ই হোক।"
          }
        ]
      },
      {
        "h": {
          "en": "Justice, Not Private Vengeance",
          "bn": "বিচার, ব্যক্তিগত প্রতিশোধ নয়"
        },
        "p": [
          {
            "en": "One thing must be said plainly. This verse describes justice that Allah ordained and that lawful authority administers: the courts that weigh a case, the ruler who guards the community, the heir who acts under the law and within its limits. It licenses nothing against any living person or community, and it is no warrant for private vengeance. The verse that hands the heir authority is the same verse that forbids him to exceed, and reverses the roles the moment he does. Justice here is measured, answerable, and never his to seize alone.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। এই আয়াত সেই বিচারের কথা বলে, যা আল্লাহ বিধান করেছেন আর বৈধ কর্তৃপক্ষ কার্যকর করে: আদালত মামলা যাচাই করে, শাসক সমাজকে আগলে রাখেন, আর উত্তরাধিকারী আইনের অধীনে, তার সীমার ভেতরে থেকে কাজ করেন। আয়াতটি কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছুরই অনুমতি দেয় না, ব্যক্তিগত প্রতিশোধেরও কোনো সনদ দেয় না। যে আয়াত উত্তরাধিকারীকে অধিকার দেয়, সেই আয়াতই তাকে সীমা ছাড়াতে নিষেধ করে, আর সীমা ছাড়ানো মাত্র ভূমিকা উল্টে দেয়। এখানে বিচার মাপা, জবাবদিহির অধীন, আর তা কখনোই কারও একার হাতে তুলে নেওয়ার জিনিস নয়।"
          },
          {
            "en": "Most of us will never stand as a slain man's heir. What the verse trains is a disposition we carry into far smaller things. It asks us to hold every life inviolable, in our speech, our driving, our anger, and not to spend what is not ours to spend. It asks us, when genuinely wronged, to want justice and not an ounce more, and never to let grief reach past the guilty toward someone easier to strike. The right to redress is real; so is the duty to keep it measured.",
            "bn": "আমাদের বেশির ভাগকেই কখনো কোনো নিহত ব্যক্তির উত্তরাধিকারী হয়ে দাঁড়াতে হবে না। কিন্তু আয়াতটি এমন এক মনোভাব গড়ে তোলে, যা আমরা অনেক ছোট ছোট ব্যাপারেও সঙ্গে রাখি। আয়াত চায়, আমরা প্রতিটি প্রাণকে অলঙ্ঘনীয় মনে করি: কথায়, গাড়ি চালানোয়, রাগের মুহূর্তে। আর যা খরচ করার অধিকার আমাদের নেই, তা যেন খরচ না করি। আয়াত চায়, সত্যিই অন্যায়ের শিকার হলে আমরা বিচার চাইব, তার চেয়ে এক রতিও বেশি নয়। আর শোক যেন কখনো দোষীকে পেরিয়ে এমন কারও দিকে হাত না বাড়ায়, যাকে আঘাত করা সহজ। প্রতিকারের অধিকার সত্যি; তা মেপে রাখার দায়ও সত্যি।"
          }
        ]
      }
    ]
  },
  "17:35": {
    "sections": [
      {
        "h": {
          "en": "One Link in a Long Chain",
          "bn": "লম্বা শিকলের একটি কড়া"
        },
        "p": [
          {
            "en": "Wa-awfu al-kayla idha kiltum wa-zinu bil-qistasi al-mustaqim; dhalika khayrun wa-ahsanu ta'wila: and give full measure when you measure, and weigh with the straight balance; that is better and finer in outcome. The verse is one link in the chain of commands that runs from 17:22 to 17:39, a chain that opens and closes with the warning against setting up another god beside Allah. At-Tabari reads each link back to the verb of 17:23, your Lord has decreed. In his paraphrase this verse begins: and He decreed that you give full measure.",
            "bn": "ওয়া আওফুল কাইলা ইযা কিলতুম ওয়া যিনূ বিল কিসতাসিল মুসতাকীম, যালিকা খাইরুঁও ওয়া আহসানু তা'ওয়ীলা: মেপে দেওয়ার সময় পুরো মাপ দাও, আর সোজা দাঁড়িপাল্লায় ওজন করো; এটাই উত্তম, পরিণামেও সুন্দর। ১৭:২২ থেকে ১৭:৩৯ পর্যন্ত যে আদেশের শিকল চলেছে, এ আয়াত তার একটি কড়া। শিকলটা শুরু হয়েছে আল্লাহর সঙ্গে অন্য ইলাহ না বানানোর সতর্কবাণী দিয়ে, শেষও হয়েছে সেই কথায়। তাবারী প্রতিটি আদেশকে ফিরিয়ে নেন ১৭:২৩ আয়াতের ক্রিয়ার কাছে: তোমার রব ফয়সালা করে দিয়েছেন। তাই তাঁর ব্যাখ্যায় এ আয়াতের শুরুটা দাঁড়ায় এমন: আর তিনি ফয়সালা করেছেন যে, তোমরা পুরো মাপ দেবে।"
          },
          {
            "en": "The nearest neighbours make a pattern worth seeing. Verse 17:34 forbids going near an orphan's wealth except in the best way and commands keeping covenants, for the covenant will be asked about. Verse 17:36 forbids following what one has no knowledge of, since hearing, sight and heart will all be asked about. Weights and measures sit between two things that are questioned. The abridged English Ibn Kathir takes 17:34 and 17:35 under one heading, the orphan's wealth and honesty in weights and measures, and 6:152 sets the same two commands side by side in the same order.",
            "bn": "কাছের দুই প্রতিবেশী আয়াতে একটা নকশা চোখে পড়ে। ১৭:৩৪ আয়াত ইয়াতীমের সম্পদের কাছে যেতে নিষেধ করে, উত্তম পন্থা ছাড়া, আর ওয়াদা পূরণের আদেশ দেয়, কারণ ওয়াদা সম্পর্কে জিজ্ঞাসা করা হবে। ১৭:৩৬ আয়াত নিষেধ করে যে বিষয়ে জ্ঞান নেই তার পেছনে চলতে, কারণ কান, চোখ আর অন্তর, সবকিছু সম্পর্কেই জিজ্ঞাসা করা হবে। মাপ আর ওজনের আদেশটা তাই বসে আছে জিজ্ঞাসার দুই বিষয়ের মাঝখানে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ১৭:৩৪ ও ১৭:৩৫ একই শিরোনামে আলোচনা করে: ইয়াতীমের সম্পদ আর মাপে-ওজনে সততা। ৬:১৫২ আয়াতেও এ দুই আদেশ পাশাপাশি এসেছে, একই ক্রমে।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Measuring Is Yours",
          "bn": "মাপার দায় যখন আপনার"
        },
        "p": [
          {
            "en": "The condition idha kiltum, when you measure, fixes the moment the command speaks to: the hand that pours out to someone else. At-Tabari spells it out as giving people full measure when you measure out to them the rights they hold against you, and not shortchanging them. The Muyassar puts it plainly: complete the measure, and do not reduce it when you measure for others. Ibn Kathir glosses it as measuring without tatfif, short-weighting, and adds wa-la tabkhasu an-nasa ashya'ahum, do not diminish people's goods, the words Shu'ayb (AS) speaks at 11:85.",
            "bn": "ইযা কিলতুম, যখন তোমরা মেপে দাও। এ শর্তটুকু ঠিক করে দেয় আদেশটা কোন মুহূর্তের জন্য: যে হাত অন্যের পাত্রে ঢেলে দিচ্ছে, সেই হাতের জন্য। তাবারী খুলে বলেন, তোমাদের কাছে মানুষের যে হক পাওনা আছে, তা মেপে দেওয়ার সময় পুরো মাপ দাও, তাদের ঠকিয়ো না। মুয়াসসার সাদামাটা ভাষায় বলে: অন্যকে মেপে দেওয়ার সময় মাপ পুরো করো, কম করো না। ইবন কাসীর এর ব্যাখ্যা দেন তাতফীফ ছাড়া মাপা, অর্থাৎ ওজনে না ঠকানো। সঙ্গে জুড়ে দেন ওয়া লা তাবখাসুন নাসা আশইয়াআহুম: মানুষের জিনিস কম দিয়ো না। ১১:৮৫ আয়াতে শুআইব (আঃ)-এর মুখে এই কথাগুলোই আছে।"
          },
          {
            "en": "Al-Qurtubi widens the frame. For him the command means balance in taking and in giving, at the time of buying and selling. The contrast appears in 83:1 to 83:3, which pictures the opposite habit: those who take full measure when they receive from people, and give short when they measure or weigh for them. The verse here names only the side on which a person is tempted. It leaves the reader to notice that the cheat of 83:3 is exacting enough when the measure runs his way, and that the failure lies in how he measures for someone else.",
            "bn": "কুরতুবী পরিসরটা বড় করেন। তাঁর মতে আদেশটা হলো কেনাবেচার সময় নেওয়া আর দেওয়া, দুই দিকেই ভারসাম্য রাখা। উল্টো অভ্যাসের ছবি আছে ৮৩:১ থেকে ৮৩:৩ আয়াতে: মানুষের কাছ থেকে মেপে নেওয়ার সময় তারা পুরো নেয়, আর মেপে বা ওজন করে দেওয়ার সময় কম দেয়। এখানকার আয়াত শুধু সেই দিকটার নাম নেয়, যেখানে মানুষ প্রলোভনে পড়ে। পাঠক নিজেই খেয়াল করেন, ৮৩:৩-এর ঠকবাজ নিজের পাওনার বেলায় দিব্যি হিসাবি। তার গলদ ধরা পড়ে অন্যকে মেপে দেওয়ার বেলায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Seller's Hand on the Scale",
          "bn": "পাল্লা থাকে বিক্রেতার হাতে"
        },
        "p": [
          {
            "en": "Al-Qurtubi draws one legal point from the wording: the verse requires that the measuring is the seller's duty. He does not argue it again here, saying the matter was already treated in Surah Yusuf and there is no point repeating it. Ma'arif al-Qur'an reaches the same place through Abu Hayyan's al-Bahr al-Muhit, which it reports as saying that the responsibility for full weight and measure in this verse has been placed on the seller, who is the one responsible for weighing, measuring and seeing that it is full as due.",
            "bn": "শব্দগুলো থেকে কুরতুবী একটি ফিকহি কথা বের করেন: আয়াতের দাবি হলো, মাপার দায়িত্ব বিক্রেতার। তিনি এখানে আর যুক্তি দেখান না। বলেন, সূরা ইউসুফে বিষয়টার আলোচনা হয়ে গেছে, আবার বলার দরকার নেই। মাআরিফুল কুরআন একই সিদ্ধান্তে পৌঁছায় আবু হাইয়ানের আল-বাহরুল মুহীত-এর সূত্রে। সেখানে আছে, এ আয়াতে পুরো ওজন ও পুরো মাপের দায় চাপানো হয়েছে বিক্রেতার উপর। ওজন করা, মাপা, আর প্রাপ্য অনুযায়ী পুরো হলো কিনা দেখা, এসবের দায় তারই।"
          },
          {
            "en": "The point follows from who holds the scale. The buyer can watch, but it is the seller's hand that fills the vessel and settles the pan, so the command goes to the person with the power to give short. The same logic reaches past a market stall. Whoever stands where a shortfall can be hidden, in a delivery, a wage or a service, is the person the verse is speaking to, and the care it asks of him cannot wait until the other party thinks to check.",
            "bn": "কথাটা আসে পাল্লা কার হাতে, সেখান থেকে। ক্রেতা চেয়ে চেয়ে দেখতে পারেন, কিন্তু পাত্র ভরে বিক্রেতার হাত, পাল্লাও স্থির হয় তারই হাতে। তাই আদেশটা যায় তার কাছে, কম দেওয়ার ক্ষমতা যার আছে। এই যুক্তি বাজারের দোকান ছাড়িয়ে আরও দূরে যায়। মাল পৌঁছে দেওয়া, মজুরি দেওয়া বা কোনো সেবা দেওয়া, যেখানেই কেউ এমন জায়গায় দাঁড়িয়ে, যেখান থেকে ঘাটতি লুকানো যায়, আয়াত তার সঙ্গেই কথা বলছে। আর অপর পক্ষ কবে যাচাই করার কথা ভাববে, সে অপেক্ষায় এ সতর্কতা বসে থাকতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Steelyard, Justice or Any Balance",
          "bn": "কাব্বান, ইনসাফ, না যেকোনো পাল্লা"
        },
        "p": [
          {
            "en": "Then the second command: wa-zinu bil-qistas, and weigh with the qistas. At-Tabari says plainly that the commentators differed over what the word means, and gives three positions with their sources. Al-Hasan, through a chain at-Tabari cites, said it is al-qabban, the steelyard. Mujahid, through Ibn Jurayj, said it is al-'adl, justice, in the Roman tongue. A third group said it is the balance, whether small or large. Al-Baghawi repeats al-Hasan's steelyard, and al-Qurtubi gives the third view in the name of az-Zajjaj: the qistas is the balance, small or large.",
            "bn": "এরপর দ্বিতীয় আদেশ: ওয়া যিনূ বিল কিসতাস, কিসতাস দিয়ে ওজন করো। তাবারী সোজাসুজি বলেন, শব্দটার অর্থ নিয়ে মুফাসসিরদের মধ্যে মতভেদ আছে। তিনি সূত্রসহ তিনটি মত আনেন। তাঁর উল্লেখ করা সনদে হাসান বলেছেন, এটা কাব্বান, অর্থাৎ দণ্ডপাল্লা। ইবন জুরাইজের সূত্রে মুজাহিদ বলেছেন, রোমান ভাষায় এর অর্থ আদল, মানে ইনসাফ। তৃতীয় দলের মতে, এটা দাঁড়িপাল্লা, ছোট হোক বা বড়। বাগাভীও হাসানের কাব্বানের কথা আনেন। আর তৃতীয় মতটা কুরতুবী আনেন যাজ্জাজের নামে: কিসতাস মানে দাঁড়িপাল্লা, ছোট বা বড় যা-ই হোক।"
          },
          {
            "en": "Al-Qurtubi adds two more voices. Ibn 'Aziz said the qistas is the balance in the language of the Romans. And al-Qurtubi reports Mujahid as saying the qistas is justice, noting that Mujahid used to call it a Roman word, and then draws out what that reading does to the command: it is as though people had been told, weigh with fairness in your weighing. On Mujahid's reading the verse names justice itself as the thing a person weighs with. The instrument matters, but what it must carry is fairness.",
            "bn": "কুরতুবী আরও দুটি মত যোগ করেন। ইবন আযীয বলেছেন, কিসতাস হলো রোমানদের ভাষায় দাঁড়িপাল্লা। আর মুজাহিদের কথা কুরতুবী এভাবে আনেন: কিসতাস মানে ইনসাফ, আর মুজাহিদ একে রোমান শব্দ বলতেন। তারপর কুরতুবী দেখান, এ অর্থ ধরলে আদেশটা কেমন দাঁড়ায়। যেন মানুষকে বলা হয়েছে: ওজন করার সময় ইনসাফের সঙ্গে ওজন করো। মুজাহিদের ব্যাখ্যায় তাই যা দিয়ে ওজন করার কথা, তা খোদ ইনসাফ। যন্ত্রটা জরুরি ঠিকই, কিন্তু তাকে বহন করতে হবে ন্যায্যতা।"
          }
        ]
      },
      {
        "h": {
          "en": "Borrowed Word or Arabic Root",
          "bn": "ধার করা শব্দ, না আরবি মূল"
        },
        "p": [
          {
            "en": "Where the word comes from is a second disagreement. Al-Baghawi sets it out in a line: Mujahid said it is Roman; another said it is Arabic, taken from al-qist, which is justice. Al-Baghawi does not name the second speaker and does not choose between the two. Ibn Kathir, in his Arabic tafsir, glosses the qistas as the balance and adds only Mujahid's report that it means justice in the Roman tongue. The texts fetched for this verse say nothing more about the word's history, so this article says nothing more either.",
            "bn": "শব্দটা কোথা থেকে এসেছে, তা নিয়ে দ্বিতীয় মতভেদ। বাগাভী এক লাইনে দুটি মত রাখেন: মুজাহিদ বলেছেন, এটা রোমান শব্দ। আরেকজন বলেছেন, এটা আরবি, এসেছে কিসত থেকে, যার অর্থ ইনসাফ। দ্বিতীয় বক্তার নাম বাগাভী বলেন না, কোন মতটা ঠিক, সে রায়ও দেন না। ইবন কাসীর তাঁর আরবি তাফসীরে কিসতাসের অর্থ বলেন দাঁড়িপাল্লা, আর সঙ্গে শুধু মুজাহিদের বর্ণনাটা আনেন, রোমান ভাষায় এর অর্থ ইনসাফ। এ আয়াতের জন্য যে তাফসীরগুলো সংগ্রহ করা হয়েছে, শব্দের ইতিহাস নিয়ে সেগুলো এর বেশি কিছু বলে না। তাই এ লেখাও এর বেশি বলবে না।"
          },
          {
            "en": "The word is also read in two ways. At-Tabari says it has two forms, qistas with kasra and qustas with damma, like qirtas and qurtas. Most readers of Kufa read the kasra; most of Medina and Basra read the damma, with some Kufans too. Whichever form a reader uses is right, he says, since both are well known and both are widely read in the cities. Al-Baghawi and al-Qurtubi name Hamza, al-Kisa'i and Hafs from 'Asim for the kasra, and the Arabic text given with this verse carries the kasra: bil-qistas.",
            "bn": "শব্দটা পড়াও হয় দুইভাবে। তাবারী বলেন, এর দুটি রূপ আছে: কাফে যের দিয়ে কিসতাস, আর পেশ দিয়ে কুসতাস, ঠিক যেমন কিরতাস ও কুরতাস। কুফার অধিকাংশ কারী যের দিয়ে পড়েন। মদীনা ও বসরার অধিকাংশ পড়েন পেশ দিয়ে, কুফার কেউ কেউও তা-ই পড়েন। তাবারীর মতে যেভাবেই পড়া হোক, পাঠ সঠিক, কারণ দুটো রূপই সুপরিচিত, আর দুটোই নানা শহরের কারীদের মধ্যে ব্যাপকভাবে প্রচলিত। বাগাভী ও কুরতুবী যেরের কিরাআতে হামযা, কিসাঈ এবং আসিম থেকে হাফসের নাম করেন। এ আয়াতের সঙ্গে দেওয়া আরবি পাঠেও যের আছে: বিল কিসতাস।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Crooked in the Beam",
          "bn": "পাল্লার দণ্ডে কোনো বাঁক নেই"
        },
        "p": [
          {
            "en": "Al-mustaqim, straight, describes the balance. Ibn Kathir explains it as a balance in which there is no crookedness, no deviation and no wobble. At-Tabari folds the moral into the instrument: the straight balance is justice in which there is no crookedness, no dagal, hidden corruption, and no khadi'a, deceit. A scale can be bent where anyone can see it, or it can look level while it cheats. At-Tabari's three words shut all three ways at once: the visible bend, the concealed flaw, and the trick played with an honest-looking pan.",
            "bn": "আল-মুসতাকীম, সোজা, দাঁড়িপাল্লার বিশেষণ। ইবন কাসীর এর ব্যাখ্যা দেন: যার মধ্যে কোনো বাঁক নেই, কোনো হেলে পড়া নেই, কোনো দোলাচল নেই। তাবারী যন্ত্রটার ভেতরেই নৈতিকতা ঢুকিয়ে দেন। তাঁর ভাষায় সোজা পাল্লা মানে এমন ইনসাফ, যাতে বাঁক নেই, দাগাল বা গোপন গলদ নেই, খাদীআ বা প্রতারণাও নেই। পাল্লা এমনভাবে বাঁকানো যায় যে সবাই দেখতে পায়। আবার সমান দেখিয়েও তা ঠকাতে পারে। তাবারীর তিনটি শব্দ তিনটি পথই একসঙ্গে বন্ধ করে দেয়: চোখে পড়া বাঁক, লুকানো ত্রুটি, আর সৎ চেহারার পাল্লা দিয়ে খেলা চালাকি।"
          },
          {
            "en": "As-Sa'di carries the command past the scale. He calls the verse a command to justice and to full measures and weights, without diminishing or shortfall. Then he says its general sense yields a prohibition of every kind of cheating, in the price, in the goods sold, or in anything contracted for, together with a command to sincerity and truthfulness in dealing. On his reading the verse covers the whole transaction. The same words, wa-zinu bil-qistasi al-mustaqim, return at 26:182 in the preaching of Shu'ayb (AS), and 11:84 and 11:85 carry his call against short measure.",
            "bn": "সা'দী আদেশটাকে দাঁড়িপাল্লার বাইরেও নিয়ে যান। তাঁর কথায় আয়াতটি ইনসাফের আদেশ, মাপ ও ওজন পুরো করার আদেশ, কোনো কমতি বা ঘাটতি ছাড়া। তারপর বলেন, এর অর্থের ব্যাপকতা থেকে নিষেধ বেরিয়ে আসে সব রকম প্রতারণার: দামে, বিক্রির জিনিসে, কিংবা যে কোনো চুক্তির বিষয়ে। সঙ্গে আসে লেনদেনে আন্তরিকতা আর সত্যবাদিতার আদেশ। তাঁর ব্যাখ্যায় তাই আয়াতের আওতায় পড়ে পুরো লেনদেনটাই। ওয়া যিনূ বিল কিসতাসিল মুসতাকীম, এই শব্দগুলোই ২৬:১৮২ আয়াতে আবার এসেছে শুআইব (আঃ)-এর দাওয়াতে। আর ১১:৮৪ ও ১১:৮৫ আয়াতে আছে মাপে কম দেওয়ার বিরুদ্ধে তাঁর আহ্বান।"
          }
        ]
      },
      {
        "h": {
          "en": "Better Now, Finer at the End",
          "bn": "আজও উত্তম, শেষেও সুন্দর"
        },
        "p": [
          {
            "en": "The verse closes with a reason: dhalika khayrun wa-ahsanu ta'wila. Every commentator fetched here takes ta'wil in this verse as outcome, where a thing ends up, but they place the two words differently. Ibn Kathir says khayr means better for you in your livelihood and in your return, while ahsanu ta'wila means finer in result and in where you end up, in your hereafter. The Muyassar divides it another way: justice in measure and weight is better for you in this world, and finer in outcome with Allah in the hereafter. Al-Baghawi and al-Qurtubi gloss ta'wil simply as 'aqiba, outcome.",
            "bn": "আয়াত শেষ হয় একটি কারণ দেখিয়ে: যালিকা খাইরুঁও ওয়া আহসানু তা'ওয়ীলা। এখানে যত তাফসীর সংগ্রহ করা হয়েছে, সবগুলোই এ আয়াতে তা'ওয়ীল মানে নিয়েছে পরিণাম, কোনো কিছু শেষে যেখানে গিয়ে দাঁড়ায়। তবে দুই শব্দের জায়গা তাঁরা ভিন্নভাবে ঠিক করেন। ইবন কাসীরের মতে খাইর মানে তোমাদের জীবিকায় আর প্রত্যাবর্তনে, দুই জায়গাতেই উত্তম। আর আহসানু তা'ওয়ীলা মানে আখিরাতে তোমাদের শেষ ঠিকানা ও পরিণতির দিক থেকে সুন্দর। মুয়াসসার ভাগ করে অন্যভাবে: মাপে ও ওজনে ইনসাফ দুনিয়াতে তোমাদের জন্য উত্তম, আর আখিরাতে আল্লাহর কাছে পরিণামে সুন্দর। বাগাভী ও কুরতুবী তা'ওয়ীলের অর্থ বলেন শুধু আকিবা, অর্থাৎ পরিণাম।"
          },
          {
            "en": "At-Tabari ties both words to the other person. Your giving full measure, he says, is better for you than shortchanging and wronging them, and finer in what comes back to you from it, because Allah is pleased with that from you and rewards you well for it. Qatada, in both at-Tabari and Ibn Kathir, says better in reward and in final result. Al-Qurtubi has better with your Lord and more blessed. As-Sa'di names two fruits: by it the servant is kept safe from the claims that follow a wrong, and by it blessing comes down.",
            "bn": "তাবারী দুটো শব্দকেই বেঁধে দেন অপর মানুষটির সঙ্গে। তাঁর কথায়, মানুষকে ঠকানো আর তাদের উপর জুলুম করার চেয়ে পুরো মাপ দেওয়া তোমাদের জন্য উত্তম। আর এর বিনিময়ে যা তোমাদের দিকে ফিরে আসে, সে হিসেবেও সুন্দর, কারণ আল্লাহ তোমাদের এ কাজে সন্তুষ্ট হন, আর এর জন্য উত্তম প্রতিদান দেন। তাবারী ও ইবন কাসীর দুজনের কাছেই কাতাদার কথা আছে: সওয়াবে উত্তম, পরিণামেও উত্তম। কুরতুবী বলেন, তোমার রবের কাছে উত্তম, বরকতেও বেশি। সা'দী দুটি ফলের কথা বলেন: এর মাধ্যমে বান্দা অন্যায়ের পেছনে আসা দাবি-দাওয়া থেকে বেঁচে যায়, আর এর মাধ্যমেই বরকত নামে।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the pair as two separate claims. Khayr says the rule is good in itself: no normal and decent person regards short weighing as something nice, whether religiously, rationally or naturally. Ahsanu ta'wila says it is better in the end, which takes in the reward of the hereafter and also a happy outcome in this life, since, it says, no business can prosper until its goodwill stands recognised in the market. The same three words, dhalika khayrun wa-ahsanu ta'wila, also close 4:59, after the command to refer disputes back to Allah and the Messenger.",
            "bn": "মাআরিফুল কুরআন জোড়াটাকে পড়ে দুটি আলাদা দাবি হিসেবে। খাইর বলছে, নিয়মটা নিজেই ভালো। স্বাভাবিক ও ভদ্র কোনো মানুষ ওজনে কম দেওয়াকে ভালো কাজ মনে করে না, ধর্মের দিক থেকেও না, বুদ্ধির দিক থেকেও না, স্বভাবের দিক থেকেও না। আহসানু তা'ওয়ীলা বলছে, শেষ ফলেও এটা উত্তম। এর মধ্যে আখিরাতের প্রতিদান যেমন আছে, তেমনি দুনিয়ার জীবনের সুখকর পরিণতিও আছে। কারণ, মাআরিফুল কুরআন বলে, বাজারে সুনাম প্রতিষ্ঠিত না হলে কোনো ব্যবসাই উন্নতি করতে পারে না। যালিকা খাইরুঁও ওয়া আহসানু তা'ওয়ীলা, ঠিক এই তিনটি শব্দ দিয়েই শেষ হয়েছে ৪:৫৯ আয়াত, বিরোধের বিষয় আল্লাহ ও রাসূলের দিকে ফিরিয়ে দেওয়ার আদেশের পর।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Trusts That Ruined Peoples",
          "bn": "দুই দায়িত্ব, যাতে জাতি ধ্বংস হয়েছে"
        },
        "p": [
          {
            "en": "Qatada, in the report at-Tabari carries, says that Ibn 'Abbas (RA) used to say: O company of mawali, you have been put in charge of two things by which people before you were destroyed: this measure and this balance. Ibn Kathir carries the same words, and his abridged English renders the address as O people. Ibn 'Abbas names no nation. A reader of the Qur'an may recall Madyan, to whom Shu'ayb (AS) said at 11:84, do not decrease the measure and the scale, but the words of Ibn 'Abbas as relayed here do not say whom he meant.",
            "bn": "তাবারীর আনা বর্ণনায় কাতাদা জানান, ইবন আব্বাস (রাঃ) বলতেন: হে মাওয়ালিরা, তোমাদের হাতে এমন দুটি জিনিসের দায়িত্ব এসেছে, যার কারণে তোমাদের আগের মানুষেরা ধ্বংস হয়েছে: এই মাপের পাত্র আর এই দাঁড়িপাল্লা। ইবন কাসীরও একই কথা আনেন, তবে তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণে সম্বোধনটা হয়েছে, হে লোকসকল। ইবন আব্বাস (রাঃ) কোনো জাতির নাম বলেননি। কুরআনের পাঠকের হয়তো মাদইয়ানের কথা মনে পড়বে, যাদের ১১:৮৪ আয়াতে শুআইব (আঃ) বলেছিলেন, মাপে ও ওজনে কম দিয়ো না। কিন্তু এখানে বর্ণিত কথায় ইবন আব্বাস (রাঃ) কাদের বুঝিয়েছেন, তা বলা নেই।"
          },
          {
            "en": "This needs saying plainly. The warning of Ibn 'Abbas and the Qur'an's accounts of Shu'ayb's people describe what those texts describe, and no more. They license nothing against any living person or community, and nothing against traders, shopkeepers or any trade as a class. The verse speaks to the one reading it, about his own scale. Nor does any tafsir fetched here attach a sound hadith to this verse. Qatada, whom al-Qurtubi names as al-Hasan, relays as something mentioned to them a saying attributed to the Prophet ﷺ on leaving the unlawful; it has no chain and no grading, and nothing here rests on it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। ইবন আব্বাস (রাঃ)-এর সতর্কবাণী আর শুআইব (আঃ)-এর জাতি নিয়ে কুরআনের বর্ণনা, এ পাঠগুলো যা বলে শুধু তা-ই বলে, তার বেশি নয়। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এগুলো কোনো অনুমতি দেয় না। ব্যবসায়ী, দোকানদার বা কোনো পেশার মানুষকে গোটা দল হিসেবে সন্দেহ করারও অনুমতি দেয় না। আয়াত কথা বলছে পাঠকের সঙ্গে, তার নিজের পাল্লা নিয়ে। আর এখানে সংগ্রহ করা কোনো তাফসীর এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। কাতাদা, কুরতুবী যাঁর জায়গায় হাসানের নাম বলেন, নবী ﷺ-এর নামে হারাম ছেড়ে দেওয়া বিষয়ে একটি কথা আনেন 'আমাদের কাছে উল্লেখ করা হয়েছে' বলে। এর কোনো সনদ নেই, কোনো মানও নির্ধারিত নেই, তাই এখানে কোনো কিছুই এর উপর দাঁড় করানো হয়নি।"
          },
          {
            "en": "What stays is the shape of the command. It does not ask for honesty in general terms. It names the moment the hand pours and the moment the pan settles, and it gives a reason that looks past the till. A few grams kept back are a gain only if the account closes today, and the verse says the account does not close today. Each of us holds a measure somewhere: at a counter, on a timesheet, in a report or in a promise, and the command is spoken to the hand that holds it.",
            "bn": "শেষে যা থেকে যায়, তা আদেশটার গড়ন। আয়াত সাধারণভাবে সৎ হতে বলে থেমে যায়নি। সে নাম ধরে বলেছে সেই মুহূর্তের কথা, যখন হাত পাত্রে ঢালে, যখন পাল্লা স্থির হয়। আর এমন এক কারণ দেখিয়েছে, যা ক্যাশবাক্স ছাড়িয়ে আরও দূরে তাকায়। কয়েক গ্রাম কম দেওয়া লাভ হতো, যদি হিসাব আজই বন্ধ হয়ে যেত। আয়াত জানিয়ে দেয়, হিসাব আজ বন্ধ হয় না। আমাদের প্রত্যেকের হাতেই কোথাও না কোথাও একটা মাপ আছে: দোকানের কাউন্টারে, কাজের হাজিরা খাতায়, কোনো রিপোর্টে, কিংবা দেওয়া কথায়। আদেশটা সেই হাতকেই উদ্দেশ করে।"
          }
        ]
      }
    ]
  },
  "17:37": {
    "sections": [
      {
        "h": {
          "en": "A Ring of Commands",
          "bn": "আদেশের এক বৃত্ত"
        },
        "p": [
          {
            "en": "Wa la tamshi fi'l-ardi marahan: and do not walk upon the earth exultantly. The verse belongs to a run of commands in Surah al-Isra that opens at 17:22 with do not set up another god beside Allah, and closes at 17:39 with the same prohibition, right after calling everything between them part of the wisdom your Lord has revealed to you. Ma'arif al-Qur'an counts the commands one by one and numbers this the thirteenth. The others concern parents, kin, the poor and the traveller, children, chastity, life, the orphan's property, promises and honest measure.",
            "bn": "ওয়া লা তামশি ফিল আরদি মারাহান: আর যমীনে দম্ভভরে চলো না। সূরা আল-ইসরায় একটানা কয়েকটি আদেশ আছে। শুরু ১৭:২২ আয়াতে, 'আল্লাহর সঙ্গে আর কোনো ইলাহ স্থির করো না' দিয়ে। শেষ ১৭:৩৯ আয়াতে, ঠিক সেই নিষেধ দিয়েই, আর তার ঠিক আগে মাঝের সবকিছুকে বলা হয়েছে তোমার রবের ওয়াহী করা হিকমাতের অংশ। এ আয়াত সেই ধারারই একটি। মাআরিফুল কুরআন আদেশগুলো এক এক করে গুনে এটিকে বলে তেরো নম্বর আদেশ। বাকিগুলোর বিষয় বাবা-মা, আত্মীয়, অভাবী ও মুসাফির, সন্তান, সতীত্ব, প্রাণ, ইয়াতীমের সম্পদ, অঙ্গীকার আর সঠিক মাপ।"
          },
          {
            "en": "Just before it, 17:36 forbids following what you have no knowledge of. Just after it, 17:38 gives the verdict on the whole list: all of that, its evil is hateful in the sight of your Lord. So the way a person carries himself across the ground is weighed in the same series as killing and false measure. The neighbouring commands on parents (17:23 and 17:24) and on the relative's right (17:26) have their own articles; this one stays with the walk, and with what the commentators found inside one word.",
            "bn": "ঠিক আগে ১৭:৩৬ আয়াত নিষেধ করে, যে বিষয়ে জ্ঞান নেই তার পেছনে ছোটা। ঠিক পরে ১৭:৩৮ আয়াত পুরো তালিকার উপর রায় দেয়: এসবের মধ্যে যা মন্দ, তোমার রবের কাছে তা ঘৃণিত। অর্থাৎ মাটির উপর দিয়ে মানুষ কীভাবে হাঁটে, সেটাও মাপা হচ্ছে একই সারিতে, যেখানে আছে হত্যা আর মাপে কম দেওয়া। বাবা-মা বিষয়ক আদেশ (১৭:২৩ ও ১৭:২৪) আর আত্মীয়ের হক বিষয়ক আদেশ (১৭:২৬) নিয়ে আলাদা লেখা আছে। এ লেখা থাকবে হাঁটার কথায়, আর একটি শব্দের ভেতরে তাফসীরকারেরা যা পেয়েছেন তার কথায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Pride Worn in the Stride",
          "bn": "হাঁটার ভঙ্গিতে অহংকার"
        },
        "p": [
          {
            "en": "What is marah? At-Tabari glosses the whole command as do not walk upon the earth mukhtalan mustakbiran, vain and proud. He brings two reports from Qatada: by your pride and your marah, and, in the second, do not walk upon the earth in boasting and pride, for that will not bring you to the mountains nor pierce the earth. From Ibn Jurayj he has the shortest gloss of all: do not boast. The Muyassar keeps at-Tabari's pair of words, vain and proud.",
            "bn": "মারাহ মানে কী? তাবারী পুরো আদেশটির ব্যাখ্যা দেন এভাবে: যমীনে মুখতাল মুসতাকবির হয়ে, অর্থাৎ দেমাক আর অহংকার নিয়ে হেঁটো না। কাতাদা থেকে তিনি দুটি বর্ণনা আনেন। একটিতে আছে: তোমার অহংকার আর তোমার মারাহ দিয়ে। অন্যটিতে: গর্ব আর অহংকার নিয়ে যমীনে হেঁটো না, কারণ তা তোমাকে পাহাড়ের উচ্চতায় পৌঁছাবে না, যমীনও ফুঁড়তে দেবে না। ইবন জুরাইজ থেকে তিনি আনেন সবচেয়ে ছোট ব্যাখ্যাটি: গর্ব করো না। মুয়াসসার তাবারীর সেই শব্দজোড়াই রাখে: দেমাকি আর অহংকারী।"
          },
          {
            "en": "Ibn Kathir makes the bearing visible. Allah, he says, forbids His servants tajabbur and tabakhtur in their walk; marahan means mutabakhtiran mutamayilan, strutting and swaying, the walk of the overbearing. Al-Baghawi lists three nouns, batar, kibr and khuyala: insolence, pride and vanity. As-Sa'di gives his own three, kibr, tih and batar, then names the two directions this pride faces: proud against the truth, and holding himself great over the creation. The glosses differ in emphasis, not in substance: boasting, the visible strut, the stance behind it.",
            "bn": "ইবন কাসীর ভঙ্গিটা চোখের সামনে এনে দেন। তাঁর কথায়, আল্লাহ বান্দাদের নিষেধ করছেন চলনে তাজাব্বুর আর তাবাখতুর থেকে, অর্থাৎ জবরদস্তি আর ঠমক থেকে। মারাহান মানে মুতাবাখতিরান মুতামায়িলান: ঠমক দেখিয়ে, দুলে দুলে, জালিম দাম্ভিকদের মতো হাঁটা। বাগাভী তিনটি শব্দ গোনান: বাতার, কিবর আর খুয়ালা, মানে ঔদ্ধত্য, অহংকার আর দেমাক। সা'দী দেন নিজের তিনটি: কিবর, তীহ আর বাতার। তারপর বলেন এ অহংকারের দুই দিক: সত্যের বিরুদ্ধে অহংকার, আর সৃষ্টির উপর নিজেকে বড় ভাবা। ব্যাখ্যাগুলোর জোর ভিন্ন জায়গায়, সারকথা এক: কেউ দেখেন গর্ব, কেউ চোখে পড়া ঠমক, কেউ তার পেছনের মনোভাব।"
          }
        ]
      },
      {
        "h": {
          "en": "Joy That Is Not Blamed",
          "bn": "যে আনন্দ নিন্দনীয় নয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens by calling the verse a prohibition of vanity and a command to humility, then lists what marah has been said to mean: intense joy; pride in walking; a person going beyond his measure; Qatada's vanity in walking; insolence and arrogance; and liveliness. These sayings are close, he says, but they fall into two kinds. Pride, insolence, vanity and overstepping one's measure are blamed. Joy and liveliness are praised, and Allah has described Himself with one of them.",
            "bn": "কুরতুবী শুরুতেই বলেন, আয়াতটি দেমাকের নিষেধ আর বিনয়ের আদেশ। তারপর মারাহ-এর যত অর্থ বলা হয়েছে, তা গুনে দেখান: প্রচণ্ড আনন্দ; চলনে অহংকার; নিজের সীমা ছাড়িয়ে যাওয়া; কাতাদার মতে চলনে দেমাক; ঔদ্ধত্য আর বড়াই; আর উদ্যম। তাঁর মতে কথাগুলো কাছাকাছি, তবে দুই ভাগে পড়ে। অহংকার, ঔদ্ধত্য, দেমাক আর নিজের সীমা ছাড়ানো নিন্দনীয়। আনন্দ আর উদ্যম প্রশংসনীয়, আর এর একটি দিয়ে আল্লাহ নিজেকেই বর্ণনা করেছেন।"
          },
          {
            "en": "For that he points to the sound hadith of Allah's joy at repentance, which al-Bukhari relates from Anas (6309): Allah is more pleased with the repentance of His servant than one of you who comes upon his camel after losing it in a desert land. Laziness, al-Qurtubi adds, is blamed in the Sharia, and liveliness is its opposite. Even pride can be praised, he says, when it is shown against the enemies of Allah and against oppressors, and he cites a narration from Jabir ibn 'Atik.",
            "bn": "এর প্রমাণ হিসেবে তিনি সহীহ হাদীসটির দিকে ইঙ্গিত করেন, যেখানে বান্দার তওবায় আল্লাহর আনন্দের কথা আছে। বুখারী আনাস (রাঃ) থেকে এটি বর্ণনা করেছেন (৬৩০৯): মরুভূমিতে উট হারিয়ে আবার তা খুঁজে পেলে তোমাদের কেউ যতটা খুশি হয়, বান্দার তওবায় আল্লাহ তার চেয়েও বেশি খুশি হন। কুরতুবী আরও বলেন, শরীয়তে অলসতা নিন্দনীয়, আর উদ্যম তার বিপরীত। এমনকি অহংকারও প্রশংসনীয় হতে পারে, যখন তা আল্লাহর দুশমন আর জালিমদের সামনে দেখানো হয়। এ নিয়ে তিনি জাবির ইবন আতীক (রাঃ)-এর একটি বর্ণনা আনেন।"
          },
          {
            "en": "In Abu Dawud's wording (2659): There is jealousy which Allah loves and jealousy which Allah hates; what He loves is jealousy where there is cause for suspicion, and what He hates is jealousy where there is none. There is pride which Allah hates and pride which Allah loves; what He loves is a man's pride in himself in battle and in giving charity, and what He hates is his pride in wrongdoing. The page consulted shows no grading. The verse, on this account, does not condemn gladness, only gladness turned into self-exaltation.",
            "bn": "আবু দাউদের ভাষায় (২৬৫৯): এক ধরনের গাইরত, অর্থাৎ মর্যাদাবোধ থেকে জাগা ঈর্ষা, আল্লাহ ভালোবাসেন, আরেক ধরনের গাইরত অপছন্দ করেন। তিনি ভালোবাসেন সন্দেহের সঙ্গত কারণ থাকলে যে গাইরত জাগে তা, আর অপছন্দ করেন কারণ ছাড়া গাইরত। এক ধরনের দেমাক আল্লাহ অপছন্দ করেন, আরেক ধরনের দেমাক ভালোবাসেন। তিনি ভালোবাসেন যুদ্ধের সময় আর সদকা দেওয়ার সময় মানুষের দেমাক, আর অপছন্দ করেন জুলুমের বেলায় তার দেমাক। যে পাতা দেখা হয়েছে, তাতে এর কোনো মান উল্লেখ নেই। এ ব্যাখ্যায় আয়াতটি আনন্দকে দোষ দেয় না, দোষ দেয় সেই আনন্দকে যা নিজেকে বড় করে তোলায় গড়িয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Marahan, Not Marihan",
          "bn": "মারিহান নয়, মারাহান"
        },
        "p": [
          {
            "en": "A small grammatical choice carries meaning here. The word is marahan, a verbal noun, not marihan, an adjective for the walker. At-Tabari explains why: the sentence does not mean do not be exultant, which would make the word a description of the one walking. It means do not exult upon the earth with exultation, so the word explains what is meant by do not walk. He compares a line of rajaz in which a man likes certain foods hubban, with love, because liking already carries the sense of loving.",
            "bn": "এখানে ব্যাকরণের ছোট্ট একটা বাছাই অর্থ বহন করে। শব্দটি মারাহান, ক্রিয়ার মূল বিশেষ্য। মারিহান নয়, যা হলে শব্দটি হতো পথচারীর বিশেষণ। তাবারী কারণ বুঝিয়ে বলেন। বাক্যের অর্থ এই নয় যে 'দম্ভী হয়ো না', তাহলে শব্দটি হাঁটা মানুষটির গুণ বর্ণনা করত। অর্থ হলো: যমীনে দম্ভ করে বেড়িয়ো না। ফলে শব্দটি খুলে বলছে 'হেঁটো না' দিয়ে কী বোঝানো হয়েছে। তুলনায় তিনি রাজায ছন্দের একটি চরণ আনেন, যেখানে কারও কাছে কিছু খাবার ভালো লাগে 'হুব্বান', ভালোবাসায়। কারণ ভালো লাগার মধ্যেই ভালোবাসার অর্থ আছে।"
          },
          {
            "en": "Al-Baghawi says the same in one clause: marah is the explanation of the walking, which is why it comes as a verbal noun. Al-Qurtubi adds the reading. The majority read marahan, with a fatha; a group, as Ya'qub reported, read marihan, with a kasra, on the pattern of the active participle. He prefers the first as more forceful, since saying Zayd came at a run says more than saying Zayd came running. The verbal noun makes the walk itself the exultation.",
            "bn": "বাগাভীও এক বাক্যে একই কথা বলেন: মারাহ হলো হাঁটারই ব্যাখ্যা, এজন্যই শব্দটি এসেছে ক্রিয়ার মূল বিশেষ্য রূপে। কুরতুবী যোগ করেন কিরাআতের কথা। অধিকাংশ কারী পড়েছেন রা-তে যবর দিয়ে, মারাহান। ইয়াকূবের বর্ণনামতে একদল পড়েছেন যের দিয়ে, মারিহান, কর্তৃবাচক বিশেষ্যের ছাঁচে। কুরতুবী প্রথমটিকে বেশি জোরালো মনে করেন। কারণ আরবিতে মূল বিশেষ্য দিয়ে 'জাআ যায়দুন রাকদান' বলা কর্তৃবাচক রূপে 'রাকিদান' বলার চেয়ে বেশি জোরালো, মারাহান শব্দেও তাই। মূল বিশেষ্যে হাঁটাটাই হয়ে যায় দম্ভ।"
          }
        ]
      },
      {
        "h": {
          "en": "Cutting Across or Boring Down",
          "bn": "পাড়ি দেওয়া, না ফুঁড়ে ফেলা"
        },
        "p": [
          {
            "en": "Then the first impossibility: innaka lan takhriqa al-ard. At-Tabari reads the verb as cutting across: you will never traverse the earth by your vanity. He cites the rajaz poet Ru'ba, whose line speaks of a dark, empty mukhtaraq, meaning a passage cut through. Ibn Kathir repeats this, naming Ibn Jarir and the same verse. Al-Baghawi has it the same way and adds a measure: you will never cut across it by your pride until you reach its end.",
            "bn": "এরপর প্রথম অসম্ভব কাজটি: ইন্নাকা লান তাখরিকাল আরদ। তাবারী ক্রিয়াটির অর্থ করেন পাড়ি দেওয়া: দেমাক দেখিয়ে তুমি কখনো যমীন পাড়ি দিতে পারবে না। সাক্ষী হিসেবে তিনি আনেন রাজায কবি রু'বার চরণ, যেখানে এক অন্ধকার, শূন্য মুখতারাকের কথা আছে, মানে চিরে যাওয়া পথ। ইবন কাসীর এ কথাই বলেন, ইবন জারীরের নাম নিয়ে আর ওই চরণ উদ্ধৃত করে। বাগাভীও একইভাবে বলেন, সঙ্গে একটা মাপ জুড়ে দেন: অহংকার দিয়ে তুমি যমীন পাড়ি দিয়ে তার শেষ মাথায় পৌঁছাতে পারবে না।"
          },
          {
            "en": "Al-Qurtubi sets out both senses and chooses between them. Kharaqa a garment means tore it, kharaqa the earth means crossed it, and al-khirq is a wide stretch of land. Yet he concludes that the tearing meant here is boring into the earth, not crossing a distance, and glosses it as entering its depths to know what lies inside. He then reports al-Azhari, who said it means you will never cross it, and an-Nahhas, who called that clearer, deriving it from al-khirq, the wide desert. The difference stands.",
            "bn": "কুরতুবী দুটি অর্থই সামনে রাখেন, তারপর একটি বেছে নেন। খারাকাস সাওব মানে কাপড় ছিঁড়ল, খারাকাল আরদ মানে যমীন পাড়ি দিল, আর আল-খিরক মানে বিস্তীর্ণ ভূমি। তবু তাঁর সিদ্ধান্ত, এখানে ছেঁড়া মানে যমীন ফুঁড়ে ভেতরে ঢোকা, দূরত্ব পাড়ি দেওয়া নয়। তিনি ব্যাখ্যা করেন: তুমি এর গভীরে ঢুকে ভেতরে কী আছে জানতে পারবে না। তারপর তিনি আযহারীর মত আনেন, যাঁর মতে অর্থ হলো তুমি তা পাড়ি দিতে পারবে না। আর আনেন নাহহাসের কথা, যিনি এটিকেই বেশি স্পষ্ট বলেছেন, আল-খিরক অর্থাৎ বিস্তীর্ণ মরুভূমি থেকে নিয়ে। মতভেদটা মতভেদ হিসেবেই থাকছে।"
          }
        ]
      },
      {
        "h": {
          "en": "On Heels, Then on Toes",
          "bn": "কখনো গোড়ালিতে, কখনো আঙুলে"
        },
        "p": [
          {
            "en": "Why name these two impossibilities? At-Tabari answers that the verse is a prohibition from Allah against pride, boasting and vanity, sent ahead to His servants to make them know that by their pride they gain nothing that others fall short of. Al-Baghawi puts it as an image: the proud man gains nothing by his pride and insolence, like someone who wants to pierce the earth and rival the mountains in height, and comes away with nothing.",
            "bn": "এই দুটি অসম্ভব কাজের কথাই কেন? তাবারীর উত্তর: আয়াতটি অহংকার, গর্ব আর দেমাকের বিরুদ্ধে আল্লাহর নিষেধ। বান্দাদের তিনি আগেভাগে জানিয়ে দিচ্ছেন, অহংকার দিয়ে তারা এমন কিছু পাবে না যা অন্যরা পায় না। বাগাভী কথাটা বলেন একটা ছবি দিয়ে। অহংকার আর ঔদ্ধত্য দিয়ে মানুষ কিছুই পায় না, ঠিক যেমন কেউ যমীন ফুঁড়ে ফেলতে আর উচ্চতায় পাহাড়ের সঙ্গে পাল্লা দিতে চাইলে খালি হাতে ফেরে।"
          },
          {
            "en": "Al-Baghawi then reports a second reading, introduced with it is said. A man who walks in vanity walks at one moment on his heels and at another on the fronts of his feet. So he is told: you will not bore through the earth if you walk on your heels, and you will not reach the mountains in height if you walk on your toes. On this reading the two clauses answer the two halves of the strut itself, the pressing down and the stretching up.",
            "bn": "এরপর বাগাভী 'বলা হয়' কথাটি দিয়ে আরেকটি ব্যাখ্যা আনেন। দেমাক নিয়ে যে হাঁটে, সে কখনো হাঁটে গোড়ালিতে ভর দিয়ে, কখনো পায়ের সামনের দিকে ভর দিয়ে। তাই তাকে বলা হলো: গোড়ালিতে ভর দিয়ে হাঁটলেও তুমি যমীন ফুঁড়তে পারবে না, আর আঙুলে ভর দিয়ে উঁচু হলেও পাহাড়ের উচ্চতায় পৌঁছাবে না। এ ব্যাখ্যায় দুটি বাক্য ঠমকের দুই ভঙ্গির জবাব: একটি নিচে চাপ দেওয়া, অন্যটি উপরে টান দেওয়া।"
          },
          {
            "en": "Al-Qurtubi draws the lesson as a description of the human condition: you are a lowly servant, hemmed in from beneath you and above you, and whoever is hemmed in is confined and weak, so pride does not befit you. As-Sa'di gives the outcome: the proud man does not reach any part of what he wanted, and ends contemptible before Allah and despised by people, having put on the worst of character.",
            "bn": "কুরতুবী শিক্ষাটা টানেন মানুষের অবস্থার বর্ণনা দিয়ে। তুমি এক অসহায় বান্দা, নিচ থেকেও ঘেরা, উপর থেকেও ঘেরা। আর যে ঘেরাও হয়ে আছে, সে আটকা পড়া, দুর্বল। কাজেই অহংকার তোমাকে মানায় না। সা'দী বলেন পরিণামের কথা। অহংকারী যা চায় তার কিছুই পায় না। উল্টো আল্লাহর কাছে সে হয় তুচ্ছ, মানুষের কাছে ঘৃণিত, আর গায়ে চাপায় সবচেয়ে নিকৃষ্ট চরিত্রের পোশাক।"
          }
        ]
      },
      {
        "h": {
          "en": "The Man the Earth Swallowed",
          "bn": "যাকে মাটি গিলে নিল"
        },
        "p": [
          {
            "en": "Ibn Kathir adds that whoever walks this way may be repaid with the opposite of what he intended, and cites, as established in the Sahih, the man who strutted and was swallowed. Muslim relates it from Abu Hurayrah (2088) in several wordings; one reads: While a man was strutting, walking in his two cloaks, pleased with himself, Allah caused the earth to swallow him, and he goes on sinking down in it until the Day of Resurrection. Al-Bukhari also relates it from Abu Hurayrah (5789), in other words.",
            "bn": "ইবন কাসীর যোগ করেন, এভাবে যে হাঁটে, তাকে অনেক সময় তার উদ্দেশ্যের ঠিক উল্টো প্রতিফল দেওয়া হয়। তারপর 'সহীহতে প্রমাণিত' বলে তিনি আনেন সেই লোকের কথা, যে ঠমক দেখিয়ে হাঁটছিল আর মাটি তাকে গিলে নিল। মুসলিম আবু হুরায়রা (রাঃ) থেকে এটি কয়েকটি শব্দে বর্ণনা করেছেন (২০৮৮)। তার একটি: এক লোক নিজের দুটি চাদর পরে ঠমক দেখিয়ে হাঁটছিল, নিজেকে নিয়ে মুগ্ধ। তখন আল্লাহ তাকে মাটিতে ধসিয়ে দিলেন, আর কিয়ামতের দিন পর্যন্ত সে তার ভেতরে তলিয়ে যেতেই থাকবে। বুখারীও আবু হুরায়রা (রাঃ) থেকে ভিন্ন শব্দে এটি বর্ণনা করেছেন (৫৭৮৯)।"
          },
          {
            "en": "Beside the verse the irony is plain: he was told he would never pierce the earth, and the earth opened under him. Ibn Kathir sets Qarun beside him, who went out before his people in his finery (28:79), and of whom Allah says: so We caused the earth to swallow him and his home (28:81). Both reports describe what happened to particular men. They give no one the right to call a living person's misfortune a punishment for his walk, or to read another's gait as proof of his heart.",
            "bn": "আয়াতের পাশে রাখলে পরিহাসটা স্পষ্ট। তাকে বলা হয়েছিল, তুমি কখনো যমীন ফুঁড়তে পারবে না। শেষে যমীন নিজেই তার নিচে ফাঁক হয়ে গেল। ইবন কাসীর তার পাশে রাখেন কারূনকে, যে জাঁকজমক নিয়ে নিজের কওমের সামনে বেরিয়েছিল (২৮:৭৯), আর যার সম্পর্কে আল্লাহ বলেন: অতঃপর আমি তাকে ও তার প্রাসাদকে যমীনে ধসিয়ে দিলাম (২৮:৮১)। দুটি বর্ণনাই নির্দিষ্ট কিছু মানুষের পরিণতির কথা। জীবিত কারও বিপদকে তার হাঁটার শাস্তি বলার অধিকার এগুলো কাউকে দেয় না। অন্যের চলন দেখে তার অন্তরের রায় দেওয়ার অধিকারও দেয় না।"
          },
          {
            "en": "Ibn Kathir also passes on, from Ibn Abi al-Dunya's book on obscurity and humility, a scene in the company of al-Hasan. Ibn al-Ahtam passed by on his way to al-Mansur, in layered silk, strutting, and al-Hasan spoke sharply of a man admiring his own sides amid blessings for which he gives no thanks. Ibn al-Ahtam heard it and came back to apologise. Al-Hasan said: do not apologise to me; repent to your Lord. Have you not heard the words of Allah, and do not walk upon the earth exultantly?",
            "bn": "ইবন কাসীর ইবন আবিদ দুনিয়ার অখ্যাতি ও বিনয় বিষয়ক গ্রন্থ থেকে হাসানের মজলিসের একটি দৃশ্যও তুলে দেন। ইবনুল আহতাম মানসূরের কাছে যাচ্ছিলেন। গায়ে পরতে পরতে রেশমি জোব্বা, চলনে ঠমক। হাসান তাঁর দিকে তাকিয়ে কড়া কথা বললেন: লোকটা নিজের পাশ ফিরে ফিরে দেখছে, অথচ যে নিয়ামতের মধ্যে আছে তার শোকর নেই। ইবনুল আহতাম শুনতে পেয়ে ফিরে এসে মাফ চাইলেন। হাসান বললেন: আমার কাছে মাফ চেয়ো না, তোমার রবের কাছে তওবা করো। তুমি কি আল্লাহর এই বাণী শোনোনি, আর যমীনে দম্ভভরে চলো না?"
          }
        ]
      },
      {
        "h": {
          "en": "Brisk but Not Proud",
          "bn": "দ্রুত পায়ে, নত মনে"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an moves from the gait to its source. Arrogance, it says, is a major sin that can wound the heart mortally; it is taking yourself to be superior and rating others below you, and even its outward signs are to be guarded against. Among the hadith it cites is Ibn Mas'ud's, which Muslim records (91): Whoever has an atom's weight of pride in his heart will not enter Paradise. A man said: A man likes his garment to be fine and his sandals fine. He said: Allah is beautiful and loves beauty. Pride is rejecting the truth and looking down on people.",
            "bn": "মাআরিফুল কুরআন চলন থেকে তার উৎসের দিকে যায়। তার কথায়, অহংকার কবীরা গুনাহ, যা অন্তরে মরণঘাতী ক্ষত করতে পারে। অহংকার মানে নিজেকে অন্যদের চেয়ে বড় আর অন্যদের নিজের চেয়ে ছোট ভাবা, আর এর বাইরের আলামত থেকেও বেঁচে থাকতে হবে। যে হাদীসগুলো সেখানে আনা হয়েছে, তার একটি ইবন মাসউদ (রাঃ)-এর বর্ণনা, যা মুসলিম রেখেছেন (৯১): যার অন্তরে অণু পরিমাণ অহংকার আছে, সে জান্নাতে প্রবেশ করবে না। এক ব্যক্তি বলল: মানুষ তো চায় তার পোশাক সুন্দর হোক, জুতা সুন্দর হোক। তিনি বললেন: আল্লাহ সুন্দর, তিনি সৌন্দর্য ভালোবাসেন। অহংকার হলো সত্যকে প্রত্যাখ্যান করা আর মানুষকে তুচ্ছ জ্ঞান করা।"
          },
          {
            "en": "Its two halves echo as-Sa'di's two phrases. It also removes a misreading: liking a fine garment is not the sin. Nor is a humble walk a slow one. Al-Baghawi closes his comment with how the Prophet ﷺ walked. At-Tirmidhi relates from 'Ali (3637): The Messenger of Allah ﷺ was neither tall nor short; his palms and feet were thick, his head large, his joints large, the line of hair down his chest long; when he walked, he leaned forward as if coming down a slope; I never saw anyone like him before him or after him. At-Tirmidhi grades it hasan sahih.",
            "bn": "সংজ্ঞার দুই অংশ সা'দীর সেই দুই কথার প্রতিধ্বনি। হাদীসটি একটা ভুল ধারণাও দূর করে: সুন্দর পোশাক পছন্দ করা গুনাহ নয়। আবার বিনয়ের চলন মানে ঢিমেতালে হাঁটাও নয়। বাগাভী এ আয়াতের আলোচনা শেষ করেন নবী ﷺ কীভাবে হাঁটতেন সে কথা দিয়ে। তিরমিযী আলী (রাঃ) থেকে বর্ণনা করেছেন (৩৬৩৭): রাসূলুল্লাহ ﷺ বেশি লম্বাও ছিলেন না, বেঁটেও ছিলেন না। তাঁর হাত-পা ছিল পুরু, মাথা বড়, হাড়ের জোড় মোটা, বুক থেকে নাভি পর্যন্ত লোমের রেখা লম্বা। হাঁটার সময় সামনের দিকে ঝুঁকে চলতেন, যেন ঢাল বেয়ে নামছেন। তাঁর আগে বা পরে তাঁর মতো কাউকে আমি দেখিনি। তিরমিযী একে হাসান সহীহ বলেছেন।"
          },
          {
            "en": "That is the figure the verse leaves standing: someone walking with purpose, leaning into his path, his eyes on where he is going rather than on who is watching. The earth under him is not his to pierce and the mountains around him are not his to match, and he has no need for either. Al-Qurtubi quotes a couplet that says it in a line: do not walk upon the earth except in humility, for how many beneath it are higher than you.",
            "bn": "আয়াতটি শেষে যে ছবি রেখে যায়, তা এমন একজনের, যে উদ্দেশ্য নিয়ে হাঁটে, পথের দিকে ঝুঁকে, চোখ তার গন্তব্যে, কে দেখছে সেদিকে নয়। পায়ের নিচের যমীন ফুঁড়ে ফেলা তার কাজ নয়, চারপাশের পাহাড়ের সমান হওয়াও নয়, আর এর কোনোটার দরকারও তার নেই। কুরতুবী একটি কবিতা উদ্ধৃত করেন, যা কথাটা এক চরণে বলে দেয়: বিনয় ছাড়া যমীনের উপর দিয়ে হেঁটো না, কারণ এর নিচে কত মানুষ শুয়ে আছে, যারা তোমার চেয়ে উঁচু।"
          }
        ]
      }
    ]
  },
  "17:39": {
    "sections": [
      {
        "h": {
          "en": "The List Given a Name",
          "bn": "তালিকাটির নাম দেওয়া হলো"
        },
        "p": [
          {
            "en": "Dhalika mimma awha ilayka rabbuka mina'l-hikmah: that is from what your Lord has revealed to you of wisdom. The verse comes straight after 17:38, which passes one verdict on everything listed before it: all of that, its evil is hateful in the sight of your Lord. Now the list itself is called wisdom, and its source is named: revelation from your Lord.",
            "bn": "যালিকা মিম্মা আওহা ইলাইকা রব্বুকা মিনাল হিকমাহ: এসব সেই হিকমাতের অন্তর্ভুক্ত, যা আপনার রব আপনার প্রতি ওয়াহী করেছেন। আয়াতটি এসেছে ঠিক ১৭:৩৮-এর পরে। সেখানে আগের পুরো তালিকার উপর একটি রায় দেওয়া হয়েছিল: এর সবকিছুর মন্দ দিকটি আপনার রবের কাছে ঘৃণিত। এবার গোটা তালিকাকেই বলা হলো হিকমাহ, আর এর উৎসও জানিয়ে দেওয়া হলো: আপনার রবের ওয়াহী।"
          },
          {
            "en": "As-Sa'di notices the shape of the passage. Having called the rulings wisdom, he says, Allah closed them with the prohibition of worshipping anyone other than Him, just as He had opened them with it. The opening is 17:22, which carries the same words: do not set up another god with Allah. So the second half of this verse repeats the first command of the series, and everything between the two sits inside that frame. The commands within it have articles of their own.",
            "bn": "সা'দী অংশটির গড়ন লক্ষ করেন। তিনি বলেন, বিধানগুলোকে হিকমাহ বলার পর আল্লাহ এগুলো শেষ করেছেন তিনি ছাড়া অন্য কারও ইবাদতের নিষেধ দিয়ে, ঠিক যেভাবে শুরুও করেছিলেন এই নিষেধ দিয়েই। শুরুটা ১৭:২২-এ, সেখানেও একই শব্দ: আল্লাহর সঙ্গে অন্য কোনো ইলাহ স্থির করো না। ফলে এ আয়াতের দ্বিতীয় অর্ধেক ধারাবাহিকতার প্রথম হুকুমটিকেই আবার শোনায়, আর দুই প্রান্তের মাঝখানের সবকিছু এই কাঠামোর ভেতরে পড়ে। ভেতরের হুকুমগুলোর প্রতিটি নিয়ে আলাদা আলোচনা আছে।"
          },
          {
            "en": "Ma'arif al-Qur'an adds two remarks on the passage as a whole. It reads the commands as a description of the effort that counts with Allah, the effort as due named at 17:19, and notes that they take up the rights of Allah first and then the rights of His servants. It also relays, citing Tafsir Mazhari and giving no chain, a saying of Ibn 'Abbas (RA) that the commandments of the whole Torah are gathered in fifteen verses of this surah.",
            "bn": "মাআরিফুল কুরআন পুরো অংশটি নিয়ে দুটি কথা যোগ করে। এক, হুকুমগুলো সেই চেষ্টারই বিবরণ যা আল্লাহর কাছে গ্রহণযোগ্য, ১৭:১৯-এ যাকে বলা হয়েছে যথাযথ চেষ্টা। আর এগুলোতে আগে এসেছে আল্লাহর হক, তারপর তাঁর বান্দাদের হক। দুই, তাফসীরে মাযহারীর বরাতে, কোনো সনদ ছাড়া, ইবন আব্বাস (রাঃ)-এর একটি কথা উদ্ধৃত করে: পুরো তাওরাতের বিধানগুলো এই সূরার পনেরোটি আয়াতে এসে জমা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Pointer Gathers",
          "bn": "ইঙ্গিতটি যা কুড়িয়ে আনে"
        },
        "p": [
          {
            "en": "Dhalika, that, is a pointer, and the commentators say what it points back to. At-Tabari paraphrases: this that We have made clear to you, O Muhammad, of the fine traits of character, commanding you what is fine in them and forbidding you what is ugly. Ibn Kathir's wording is close: what We commanded you of beautiful character and forbade you of base qualities, revealed to you, O Muhammad, so that you may command the people with it. On his reading the wisdom reaches the Prophet ﷺ in order to be passed on.",
            "bn": "যালিকা, অর্থাৎ ওটা, একটি ইঙ্গিতবাচক শব্দ। তাফসীরকারেরা বলে দেন এটি পেছনের কোন দিকে ইশারা করছে। তাবারীর ভাষ্য: হে মুহাম্মাদ, সুন্দর চরিত্রের যে গুণগুলো আমি আপনার কাছে স্পষ্ট করেছি, তার সুন্দর দিকের আদেশ দিয়েছি আর কুৎসিত দিক থেকে নিষেধ করেছি, এ হলো সেগুলোই। ইবন কাসীরের কথাও কাছাকাছি: সুন্দর আখলাকের যা আমি আদেশ করেছি আর নিকৃষ্ট স্বভাবের যা নিষেধ করেছি, হে মুহাম্মাদ, তা আপনার প্রতি ওয়াহী করেছি, যাতে আপনি মানুষকে এর আদেশ দেন। তাঁর পাঠে হিকমাহ নবী ﷺ-এর কাছে আসে অন্যদের কাছে পৌঁছে দেওয়ার জন্য।"
          },
          {
            "en": "Al-Muyassar and as-Sa'di both describe the referent as these weighty rulings that We have explained and made plain, and al-Muyassar adds what they consist of: the command to fine deeds and the prohibition of base traits of character. Al-Baghawi is the briefest: that which We have mentioned. Al-Qurtubi gives the widest account. The pointer, he says, refers to the manners, the narratives and the rulings contained in the preceding verses, which Jibril (AS) brought down.",
            "bn": "মুয়াসসার আর সা'দী দুজনেই বলেন, ইশারাটি সেই মহান বিধানগুলোর দিকে, যা আমি ব্যাখ্যা করেছি ও স্পষ্ট করে দিয়েছি। মুয়াসসার এর ভেতরের কথাটাও বলে দেয়: ভালো কাজের আদেশ আর নীচ স্বভাবের নিষেধ। বাগাভী সবচেয়ে সংক্ষেপে বলেন: যা আমি উল্লেখ করেছি। কুরতুবীর বিবরণ সবচেয়ে বিস্তৃত। তাঁর মতে ইশারাটি আগের আয়াতগুলোর আদব, ঘটনা ও বিধানের দিকে, যা নিয়ে জিবরীল (আঃ) অবতীর্ণ হয়েছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Wisdom in Five Wordings",
          "bn": "হিকমাহ, পাঁচ রকম ভাষায়"
        },
        "p": [
          {
            "en": "What is the hikmah, the wisdom, of this verse? At-Tabari answers in his paraphrase: the wisdom that We revealed to you in this Book of Ours. He supports it with Ibn Zayd, through Yunus from Ibn Wahb, who said of the phrase: the Qur'an. At-Tabari adds that he has explained the meaning of hikmah earlier in his commentary and will not repeat it here. That discussion is not among the texts fetched here, so it is left aside.",
            "bn": "এ আয়াতের হিকমাহ বা প্রজ্ঞা আসলে কী? তাবারী তাঁর ভাষ্যেই উত্তর দেন: সেই হিকমাহ, যা আমি আমার এই কিতাবে আপনার প্রতি ওয়াহী করেছি। এর সমর্থনে তিনি আনেন ইবন যায়দের কথা, ইউনুস থেকে ইবন ওয়াহবের সূত্রে। ইবন যায়দ এই অংশ সম্পর্কে বলেছেন: কুরআন। তাবারী আরও জানান, হিকমাহর অর্থ তিনি তাঁর তাফসীরের আগের অংশে ব্যাখ্যা করেছেন, তাই এখানে আর দোহরাবেন না। সেই আলোচনা এখানে সংগ্রহ করা লেখাগুলোর মধ্যে নেই, তাই তা বাদ রাখা হলো।"
          },
          {
            "en": "Al-Qurtubi describes the contents as among the muhkam acts, the firmly made ones, that Allah's wisdom requires among His servants, created for them from the finest traits of character, from wisdom, from the firm rules of meaning and from virtuous deeds. He sets muhkam and hikmah side by side, two words from the same root. Al-Baghawi puts it in one line: everything Allah commanded or forbade is wisdom. On his wording wisdom is not a rare extra beyond the commands; the commands themselves are it.",
            "bn": "কুরতুবী এগুলোকে বলেন সেই মুহকাম, অর্থাৎ সুদৃঢ় কাজগুলোর অন্তর্ভুক্ত, যা বান্দাদের মধ্যে আল্লাহর হিকমাহরই দাবি। এগুলো তাদের জন্য তৈরি করা হয়েছে উত্তম আখলাক, হিকমাহ, অর্থের সুদৃঢ় নিয়ম আর মর্যাদাপূর্ণ কাজ দিয়ে। মুহকাম আর হিকমাহ, একই ধাতুর দুটি শব্দ, তিনি পাশাপাশি রেখেছেন। বাগাভী কথাটা এক লাইনে বলেন: আল্লাহ যা কিছু আদেশ করেছেন বা নিষেধ করেছেন, সবই হিকমাহ। তাঁর কথায় হিকমাহ হুকুমের বাইরে আলাদা কোনো দুর্লভ জিনিস নয়। হুকুমগুলোই হিকমাহ।"
          },
          {
            "en": "As-Sa'di defines it outright: wisdom is commanding the best deeds and the noblest character, and forbidding the vilest character and the worst deeds. These commands, he says, are of the high wisdom that the Lord of the worlds revealed to the master of the messengers in the noblest of books, to command the best of nations. He ends with the words of 2:269: whoever is given it has been given much good. The five accounts differ in emphasis and agree in substance. The article does not choose between them.",
            "bn": "সা'দী সরাসরি সংজ্ঞা দেন: হিকমাহ মানে সবচেয়ে ভালো আমল আর সবচেয়ে মহৎ চরিত্রের আদেশ, এবং সবচেয়ে নীচ স্বভাব আর সবচেয়ে মন্দ আমলের নিষেধ। তিনি বলেন, এই হুকুমগুলো সেই উঁচু স্তরের হিকমাহ, যা রাব্বুল আলামীন শ্রেষ্ঠ কিতাবে রাসূলদের সর্দারের প্রতি ওয়াহী করেছেন, যাতে তিনি শ্রেষ্ঠ উম্মতকে এর আদেশ দেন। শেষ করেন ২:২৬৯-এর শব্দে: যাকে তা দেওয়া হয়েছে, তাকে অনেক কল্যাণ দেওয়া হয়েছে। পাঁচটি বিবরণের জোর ভিন্ন জায়গায়, কিন্তু সারকথায় তারা এক। এ লেখা তাদের মধ্যে কোনো একটিকে বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Verse, Two Addressees",
          "bn": "এক আয়াতে দুই সম্বোধন"
        },
        "p": [
          {
            "en": "The first half of the verse speaks of what your Lord revealed to you, and that you is the Prophet ﷺ, who received the revelation. The second half, wa la taj'al, do not set up, also uses a singular you, and the commentators explain whom it means. Ibn Kathir: the intended addressee of this speech is the Ummah, through the Messenger ﷺ, for he, blessings and peace be upon him, is ma'sum, protected. Al-Baghawi says Allah addressed the Prophet ﷺ in these verses and meant his community by it.",
            "bn": "আয়াতের প্রথম অর্ধেকে আছে আপনার রব আপনার প্রতি যা ওয়াহী করেছেন। এখানে আপনি মানে নবী ﷺ, যিনি ওয়াহী পেয়েছেন। দ্বিতীয় অর্ধেকে, ওয়ালা তাজআল, স্থির করো না, এখানেও একবচনের সম্বোধন। কাকে বলা হচ্ছে, তাফসীরকারেরা তা খুলে বলেন। ইবন কাসীর বলেন: এই সম্বোধনের উদ্দেশ্য উম্মত, রাসূল ﷺ-এর মাধ্যমে, কেননা তিনি মাসূম, সুরক্ষিত। বাগাভী বলেন, এই আয়াতগুলোতে আল্লাহ সম্বোধন করেছেন নবী ﷺ-কে, আর উদ্দেশ্য তাঁর উম্মত।"
          },
          {
            "en": "Al-Qurtubi frames it the same way and widens the circle: the address is to the Prophet ﷺ, and what is meant is every human being who hears the verse. Al-Muyassar makes the shift visible inside its own paraphrase. For the revelation it says, O Prophet; for the prohibition it says, O human. On every one of these readings, the warning travels through the one who brought the message to everyone who hears it.",
            "bn": "কুরতুবীও একইভাবে বলেন, তবে বৃত্তটা আরও বড় করেন: সম্বোধন নবী ﷺ-এর প্রতি, আর উদ্দেশ্য সেই প্রত্যেক মানুষ, যে আয়াতটি শোনে। মুয়াসসার নিজের ভাষ্যের ভেতরেই এই বদলটা দেখিয়ে দেয়। ওয়াহীর কথায় বলে, হে নবী। নিষেধের কথায় বলে, হে মানুষ। এর প্রতিটি পাঠেই সতর্কবাণীটি বার্তাবাহকের হাত দিয়ে পৌঁছে যায় প্রত্যেক শ্রোতার কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Partner Set Beside Him",
          "bn": "তাঁর পাশে দাঁড় করানো শরীক"
        },
        "p": [
          {
            "en": "La taj'al ma'a'llahi ilahan akhar: do not set up with Allah another god. At-Tabari explains it as: do not make a partner with Allah in your worship. Al-Muyassar uses almost the same words, a partner to Him in His worship, and as-Sa'di calls it the worship of other than Allah. None of them frames the sin as denying Allah outright. The word ma'a, with, places the second god beside Him, and the commentators locate the fault in worship that is shared.",
            "bn": "লা তাজআল মাআল্লাহি ইলাহান আখার: আল্লাহর সঙ্গে অন্য কোনো ইলাহ স্থির করো না। তাবারীর ব্যাখ্যা: তোমার ইবাদতে আল্লাহর সঙ্গে কোনো শরীক বানিয়ো না। মুয়াসসার প্রায় একই শব্দ ব্যবহার করে: তাঁর ইবাদতে তাঁর কোনো শরীক। সা'দী একে বলেন আল্লাহ ছাড়া অন্যের ইবাদত। তাঁদের কেউই গুনাহটিকে আল্লাহকে সরাসরি অস্বীকার করা হিসেবে দেখান না। মাআ, অর্থাৎ সঙ্গে, শব্দটি দ্বিতীয় ইলাহকে তাঁর পাশে বসায়। তাফসীরকারেরা দোষটা খুঁজে পান ভাগ করে দেওয়া ইবাদতে।"
          },
          {
            "en": "At-Tabari then states the positive side of the prohibition in his own words: rather, make your worship sincerely for Allah, the One, the Overpowering, and you will be saved from His punishment. Al-Qurtubi adds a grammatical point. The wa of wa la taj'al, he says, joins this prohibition to the prohibitions that came before it. Shirk is not set apart from the list as a separate subject. It is the last item in it, and as-Sa'di's remark about the frame makes it the first as well.",
            "bn": "এরপর তাবারী নিজের ভাষায় নিষেধটির ইতিবাচক দিকটি বলেন: বরং এক ও পরাক্রমশালী আল্লাহর জন্য ইবাদতকে খাঁটি করো, তাহলে তাঁর আযাব থেকে বেঁচে যাবে। কুরতুবী একটি ব্যাকরণগত কথা যোগ করেন। ওয়ালা তাজআলের ওয়াও, তাঁর মতে, এই নিষেধকে আগের নিষেধগুলোর সঙ্গে জুড়ে দেয়। শিরককে তালিকা থেকে আলাদা কোনো বিষয় হিসেবে সরিয়ে রাখা হয়নি। এটি তালিকারই শেষ দফা। আর কাঠামো নিয়ে সা'দীর কথা মানলে এটিই তালিকার প্রথম দফাও।"
          },
          {
            "en": "Set beside each other, the two ends of the frame differ in their closing words. 17:22 says fa-taq'uda madhmuman makhdhula: so that you sit, condemned and forsaken. 17:39 says fa-tulqa fi jahannama maluman madhura: so that you are thrown into Hell, blamed and banished. Sitting becomes being thrown, and the place is named only here. This article notes the wording and leaves 17:22 itself aside.",
            "bn": "কাঠামোর দুই প্রান্ত পাশাপাশি রাখলে শেষ শব্দগুলোতে পার্থক্য চোখে পড়ে। ১৭:২২ বলে, ফাতাকউদা মাযমূমান মাখযূলা: ফলে তুমি নিন্দিত ও সহায়হীন হয়ে বসে থাকবে। ১৭:৩৯ বলে, ফাতুলকা ফী জাহান্নামা মালূমান মাদহূরা: ফলে তুমি নিন্দিত ও বিতাড়িত হয়ে জাহান্নামে নিক্ষিপ্ত হবে। বসে থাকা বদলে হয়েছে নিক্ষিপ্ত হওয়া, আর জায়গার নাম এসেছে কেবল এখানে। এ লেখা শুধু শব্দের পার্থক্যটুকু লক্ষ করছে, ১৭:২২ নিয়ে আলোচনায় যাচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Does the Blaming",
          "bn": "নিন্দাটা করে কারা"
        },
        "p": [
          {
            "en": "Maluman: blamed. The word is a passive participle and leaves the blamer unnamed, so the commentators supply the blamer. At-Tabari: your own self blames you, and so do the people who know you. Al-Muyassar: your self and the people blame you. Ibn Kathir widens it: your self blames you, and Allah, and creation. As-Sa'di goes furthest: blame, curse and censure have overtaken you from Allah, His angels and all people, in a phrase that echoes the wording of 2:161.",
            "bn": "মালূমান: নিন্দিত। শব্দটি কর্মবাচ্য, নিন্দাকারীর নাম এতে নেই। তাই তাফসীরকারেরা নিজেরাই তা বসিয়ে দেন। তাবারী বলেন, তোমার নিজের মন তোমাকে দোষ দেবে, আর দেবে মানুষের মধ্যে যারা তোমাকে চেনে। মুয়াসসার বলে, তোমার মন আর মানুষ তোমাকে দোষ দেবে। ইবন কাসীর পরিধি বাড়ান: তোমার মন তোমাকে দোষ দেবে, আল্লাহও দেবেন, সৃষ্টিও দেবে। সা'দী সবচেয়ে দূর পর্যন্ত যান: আল্লাহ, তাঁর ফেরেশতারা আর সব মানুষের পক্ষ থেকে নিন্দা, লানত আর ভর্ৎসনা তোমাকে ঘিরে ধরেছে। তাঁর এই কথাটিতে ২:১৬১-এর শব্দের প্রতিধ্বনি শোনা যায়।"
          },
          {
            "en": "At-Tabari also brings Qatadah, through Ma'mar: blamed regarding the worship of Allah, banished in the Fire. On that reading the blame attaches to the very thing the person got wrong, his worship. The accounts can be held together, since none of them rules out the others. What stands out is that at-Tabari, Ibn Kathir and al-Muyassar all name the self first.",
            "bn": "তাবারী মা'মারের সূত্রে কাতাদার কথাও আনেন: আল্লাহর ইবাদতের ব্যাপারে নিন্দিত, আগুনে বিতাড়িত। এই পাঠে নিন্দাটা গিয়ে পড়ে ঠিক সেই জিনিসের উপর, যেখানে মানুষটি ভুল করেছে: তার ইবাদত। বিবরণগুলো একসঙ্গে রাখা যায়, কারণ কোনোটিই অন্যটিকে বাতিল করে না। লক্ষ করার মতো ব্যাপার হলো, তাবারী, ইবন কাসীর আর মুয়াসসার তিনজনই সবার আগে নিজের মনের কথা বলেন।"
          },
          {
            "en": "The same word appeared ten verses earlier. In 17:29, the hand chained to the neck, or spread all the way open, leaves a person sitting maluman mahsura, blamed and worn out. There the blame falls on someone sitting with an emptied hand; here it follows a person into Jahannam. The surah uses one word for the one who mismanages his wealth and the one who misplaces his worship, and changes the place where the blame is felt.",
            "bn": "শব্দটি দশটি আয়াত আগেও এসেছিল। ১৭:২৯-এ ঘাড়ের সঙ্গে বাঁধা হাত, কিংবা পুরোপুরি খুলে দেওয়া হাত মানুষকে বসিয়ে দেয় মালূমান মাহসূরা অবস্থায়, নিন্দিত ও নিঃস্ব। সেখানে নিন্দা পড়ে খালি হাতে বসে থাকা মানুষের উপর। এখানে নিন্দা মানুষটির পিছু নিয়ে জাহান্নাম পর্যন্ত যায়। সম্পদ ভুলভাবে সামলানো মানুষ আর ইবাদত ভুল জায়গায় রাখা মানুষ, দুজনের জন্যই সূরাটি একই শব্দ ব্যবহার করে। বদলে যায় শুধু নিন্দা টের পাওয়ার জায়গা।"
          }
        ]
      },
      {
        "h": {
          "en": "Pushed Away and Kept Far",
          "bn": "ঠেলে সরানো, দূরে রাখা"
        },
        "p": [
          {
            "en": "Madhura: driven off. At-Tabari explains it as mub'ad, put far away, and muqsa, removed to the furthest edge, in the Fire. Through a chain that runs from Mu'awiyah through 'Ali to Ibn 'Abbas (RA): matrud, cast out. Qatadah, in the report already quoted, places it: banished in the Fire. Ibn Kathir names Ibn 'Abbas and Qatadah together for the meaning matrud. Al-Baghawi and al-Muyassar give it a reach beyond place: driven out and kept far from every good.",
            "bn": "মাদহূরা: তাড়িয়ে দেওয়া। তাবারী এর ব্যাখ্যা দেন মুবআদ, দূরে সরানো, আর মুকসা, একেবারে শেষ প্রান্তে ঠেলে দেওয়া, আগুনের ভেতরে। মুআবিয়া থেকে আলী হয়ে ইবন আব্বাস (রাঃ) পর্যন্ত পৌঁছানো এক সনদে: মাতরূদ, বিতাড়িত। কাতাদা, আগে উদ্ধৃত বর্ণনায়, জায়গাটাও বলে দেন: আগুনে বিতাড়িত। ইবন কাসীর মাতরূদ অর্থের জন্য ইবন আব্বাস ও কাতাদা দুজনের নামই নেন। বাগাভী আর মুয়াসসার অর্থটিকে জায়গার বাইরেও নিয়ে যান: বিতাড়িত, সব কল্যাণ থেকে দূরে রাখা।"
          },
          {
            "en": "Al-Qurtubi defines al-madhur as the one humiliated, put far away and removed, and notes that the word has already come in this surah. It came at 17:18, of the one who wants only the fleeting world: he will burn in Hell, condemned and madhur. Al-Qurtubi then gives a usage from supplication: Allahumma-dhur 'anna'sh-shaytan, O Allah, drive Shaytan far from us. The Qur'an also uses the word at 7:18, where Iblis is ordered out, madh'uman madhura. The word for the end of shirk is the word for his expulsion.",
            "bn": "কুরতুবী আল-মাদহূরের সংজ্ঞা দেন: অপমানিত, দূরে সরানো, সরিয়ে দেওয়া। তিনি জানান, শব্দটি এই সূরায় আগেও এসেছে। এসেছে ১৭:১৮-এ, যে শুধু নগদ দুনিয়া চায় তার প্রসঙ্গে: সে নিন্দিত ও মাদহূর হয়ে জাহান্নামে প্রবেশ করবে। এরপর কুরতুবী দোয়ার একটি ব্যবহার দেখান: আল্লাহুম্মাদহুর আন্নাশ শাইতান, হে আল্লাহ, শয়তানকে আমাদের থেকে দূরে সরিয়ে দিন। কুরআনে শব্দটি ৭:১৮-তেও আছে, যেখানে ইবলীসকে বের হয়ে যেতে বলা হয়: মাযঊমান মাদহূরা। শিরকের পরিণতির জন্য যে শব্দ, ইবলীসের বিতাড়নের জন্যও সেই শব্দ।"
          },
          {
            "en": "As-Sa'di reads fa-tulqa fi jahannam, thrown into Hell, as khalidan mukhalladan, abiding there for ever, and gives the reason in the words of 5:72: whoever associates others with Allah, Allah has forbidden Paradise to him, and his refuge is the Fire. The commentaries fetched for this verse attach no hadith to it, and the article adds none. Its whole weight rests on the Qur'an's own words and the commentators' reading of them.",
            "bn": "সা'দী ফাতুলকা ফী জাহান্নাম, অর্থাৎ জাহান্নামে নিক্ষিপ্ত হবে, কথাটির ব্যাখ্যা দেন খালিদান মুখাল্লাদান, সেখানে চিরকাল থাকবে। কারণ হিসেবে আনেন ৫:৭২-এর শব্দ: যে আল্লাহর সঙ্গে শরীক করে, আল্লাহ তার জন্য জান্নাত হারাম করে দিয়েছেন, আর তার ঠিকানা আগুন। এ আয়াতের জন্য যে তাফসীরগুলো সংগ্রহ করা হয়েছে, সেগুলো এর সঙ্গে কোনো হাদীস যুক্ত করে না, এ লেখাও কোনো হাদীস যোগ করছে না। এর পুরো ভার কুরআনের নিজের শব্দ আর সেগুলোর উপর তাফসীরকারদের পাঠের উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Heard From the Inside",
          "bn": "ভেতর থেকে শোনা সতর্কবাণী"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes the end of whoever sets up another god beside Allah, as the text describes it, and the commentators explain it as a warning addressed to each hearer. It gives no licence to name any living person or community as thrown into Hell, blamed and banished, or to treat anyone with contempt on its strength. Al-Qurtubi's phrase, every human being who hears the verse, puts the reader inside the address, not above it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। যে আল্লাহর পাশে অন্য ইলাহ দাঁড় করায়, তার পরিণতি আয়াতটি বর্ণনা করে, ঠিক যতটুকু কুরআন বলেছে ততটুকুই। তাফসীরকারেরা একে প্রত্যেক শ্রোতার প্রতি সতর্কবাণী হিসেবে ব্যাখ্যা করেন। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়কে নাম ধরে জাহান্নামে নিক্ষিপ্ত, নিন্দিত ও বিতাড়িত বলে ঘোষণা করার অনুমতি এ আয়াত দেয় না। এর জোরে কাউকে অবজ্ঞা করার অনুমতিও দেয় না। কুরতুবীর কথাটি মনে রাখুন: উদ্দেশ্য সেই প্রত্যেক মানুষ, যে আয়াতটি শোনে। এ কথা পাঠককে সম্বোধনের ভেতরে দাঁড় করায়, উপরে নয়।"
          },
          {
            "en": "The passage that ends here moved from worship to parents, kin, the poor and the traveller, children, chastity, life, the orphan, promises, honest measure, knowledge and the way a person walks, and then back to worship. At-Tabari and Ibn Kathir call its contents character, commanded and forbidden; al-Qurtubi calls them the firm acts that wisdom requires. On their accounts good conduct is not a field separate from tawhid. It is part of what the verse calls wisdom, and it stands between two reminders of the One for whom it is done.",
            "bn": "যে অংশটি এখানে শেষ হলো, তা ইবাদত থেকে শুরু করে এগিয়েছে বাবা-মা, আত্মীয়, গরীব ও মুসাফির, সন্তান, সতীত্ব, প্রাণ, ইয়াতীম, অঙ্গীকার, সঠিক মাপ, জ্ঞান আর মানুষের হাঁটার ধরনের দিকে। তারপর আবার ফিরে এসেছে ইবাদতে। তাবারী ও ইবন কাসীর এর বিষয়বস্তুকে বলেন আদেশ ও নিষেধ করা আখলাক। কুরতুবী বলেন হিকমাহর দাবি করা সুদৃঢ় কাজ। তাঁদের বিবরণে ভালো আচরণ তাওহীদ থেকে আলাদা কোনো ক্ষেত্র নয়। আয়াত যাকে হিকমাহ বলে, এটি তারই অংশ। আর যাঁর জন্য এই আচরণ, সেই একজনের কথা মনে করানো দুটি স্মরণের মাঝখানে এর জায়গা।"
          },
          {
            "en": "The verse also leaves a question for a reader who has never thought of setting up an idol. At-Tabari and Qatadah both speak of worship, and at-Tabari's remedy is ikhlas: make the worship purely for Allah. A person can keep every command in this list and still need to ask whom he keeps it for. The blame this verse names begins, in more than one commentary, with the self. Better to hear that voice now, while it can still change something.",
            "bn": "যে পাঠক কখনো মূর্তি দাঁড় করানোর কথা ভাবেননি, তাঁর জন্যও আয়াতটি একটা প্রশ্ন রেখে যায়। তাবারী ও কাতাদা দুজনেই ইবাদতের কথা বলেন, আর তাবারীর প্রতিকার ইখলাস: ইবাদতকে শুধু আল্লাহর জন্য খাঁটি করুন। একজন মানুষ এই তালিকার প্রতিটি হুকুম মেনে চলতে পারেন, তবু তাঁকে জিজ্ঞেস করতে হয়, কার জন্য মানছেন। একাধিক তাফসীরে এ আয়াতের নিন্দা শুরু হয় নিজের মন থেকে। সেই কণ্ঠ এখনই শোনা ভালো, যখন শুনে কিছু বদলানো এখনো সম্ভব।"
          }
        ]
      }
    ]
  },
  "17:41": {
    "sections": [
      {
        "h": {
          "en": "After a Grave Saying",
          "bn": "এক ভয়ানক কথার পর"
        },
        "p": [
          {
            "en": "Al-Isra' has just run through a long string of commands, opened in 17:22 and closed in 17:39 with the same charge: do not set up another god beside Allah. Then 17:40 confronts a specific claim. Has your Lord chosen sons for you and taken daughters for Himself from among the angels? Indeed, you say a grave saying. The verse after that charge steps back from the argument and speaks about the Qur'an itself: how it has been delivered, what it was meant to do, and what it actually did to those who heard it.",
            "bn": "সূরা ইসরা একটানা অনেকগুলো আদেশ শুনিয়েছে। ১৭:২২ আয়াতে শুরু, ১৭:৩৯ আয়াতে শেষ, আর দুই জায়গাতেই একই কথা: আল্লাহর সঙ্গে আর কোনো ইলাহ স্থির করো না। এরপর ১৭:৪০ আয়াত একটি নির্দিষ্ট দাবির মুখোমুখি হয়। তোমাদের রব কি তোমাদের জন্য পুত্র বেছে দিয়েছেন, আর নিজের জন্য ফেরেশতাদের মধ্য থেকে কন্যা নিয়েছেন? তোমরা তো বড় ভয়ানক কথা বলছ। সেই অভিযোগের পরের আয়াতে আলোচনা একটু থেমে কুরআনের নিজের দিকে ফেরে: কীভাবে তা পৌঁছানো হয়েছে, কী করার জন্য এসেছে, আর যারা শুনেছে তাদের উপর আসলে কী প্রভাব ফেলেছে।"
          },
          {
            "en": "At-Tabari ties the two verses together in his first clause. We have varied, he says, for these idolaters who fabricate lies against Allah. The verse is ten Arabic words, opening with wa-la-qad, an emphatic 'and indeed'. Its two halves sit side by side without comment: a purpose, that they may take heed, and an outcome, that it increased them only in aversion. Straight afterwards, 17:42 and 17:43 return to the argument, answering those who say there are other gods with Him.",
            "bn": "দুই আয়াতকে তাবারী তাঁর প্রথম বাক্যেই জুড়ে দেন। তাঁর ভাষায়, আমি নানাভাবে বর্ণনা করেছি এই মুশরিকদের জন্য, যারা আল্লাহর নামে মিথ্যা রটায়। আয়াতটি আরবিতে ১০টি শব্দের। শুরু হয়েছে ওয়া লাকাদ দিয়ে, জোর দিয়ে বলা: নিশ্চয়ই। তার দুটি অংশ পাশাপাশি বসানো, মাঝে কোনো মন্তব্য নেই। একদিকে উদ্দেশ্য: যাতে তারা উপদেশ নেয়। অন্যদিকে ফল: তা তাদের বিমুখতাই শুধু বাড়িয়েছে। ঠিক পরেই ১৭:৪২ ও ১৭:৪৩ আয়াত আবার যুক্তিতে ফেরে, তাদের জবাব দিতে যারা বলে তাঁর সঙ্গে আরও ইলাহ আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Turned From Side to Side",
          "bn": "নানা দিক থেকে বলা কথা"
        },
        "p": [
          {
            "en": "Sarrafna comes from tasrif. Al-Qurtubi gives the root sense first: tasrif is turning a thing from one direction to another. Then he sets out what it means here. One gloss is bayyanna, We have made clear; another, introduced with qila, is karrarna, We have repeated; and he concludes that the tasrif intended is clarification and repetition. A further qila takes it as variation: We made the admonitions differ from one another, so that they might take heed, reflect and be admonished.",
            "bn": "সাররাফনা এসেছে তাসরীফ থেকে। কুরতুবী আগে মূল অর্থটা বলেন: কোনো জিনিসকে এক দিক থেকে আরেক দিকে ঘুরিয়ে দেওয়াই তাসরীফ। তারপর এখানে এর মানে কী, তা খুলে বলেন। এক ব্যাখ্যায় এর অর্থ বাইয়্যান্না, আমি স্পষ্ট করেছি। কীলা বলে আনা আরেক ব্যাখ্যায় কাররারনা, আমি বারবার বলেছি। তাঁর সিদ্ধান্ত, এখানে তাসরীফ মানে বর্ণনা আর পুনরাবৃত্তি। কীলা দিয়ে আনা আরও এক মত একে বৈচিত্র্য হিসেবে পড়ে: আমি উপদেশগুলোকে একটি থেকে আরেকটি আলাদা করে দিয়েছি, যাতে তারা শিক্ষা নেয়, ভাবে আর সতর্ক হয়।"
          },
          {
            "en": "The other commentators fill in what was turned. At-Tabari lists lessons, signs and proofs, and adds that parables were struck for them, and that they were cautioned and warned. Al-Baghawi names lessons, wisdom, parables, rulings, proofs and tidings, and explains the doubled consonant of sarrafna as conveying abundance and repetition. Ibn Kathir narrows it to the warnings, min al-wa'id, a phrase that also stands in 20:113. Al-Muyassar puts it in two verbs, We made plain and We made varied, the rulings, parables and admonitions.",
            "bn": "কী কী ঘুরিয়ে বলা হয়েছে, অন্য তাফসীরকারেরা তা ভরিয়ে দেন। তাবারী গোনেন শিক্ষা, নিদর্শন আর প্রমাণ। সঙ্গে যোগ করেন, তাদের জন্য উপমা দেওয়া হয়েছে, তাদের সাবধান করা হয়েছে, ভয় দেখানো হয়েছে। বাগাভী নাম করেন শিক্ষা, হিকমত, উপমা, বিধান, প্রমাণ আর সংবাদের। তিনি বলেন, সাররাফনা শব্দের তাশদীদ বোঝায় আধিক্য আর পুনরাবৃত্তি। ইবন কাসীর একে সীমিত করেন সতর্কবাণীতে, মিনাল ওয়াঈদ। এই শব্দবন্ধটি ২০:১১৩ আয়াতেও আছে। মুয়াসসার দুই ক্রিয়ায় বলে দেয়: বিধান, উপমা আর উপদেশ আমি স্পষ্ট করেছি, নানা রকম করেছি।"
          },
          {
            "en": "As-Sa'di reads the verb as Allah varying the rulings for His servants and making them clear, multiplying the proofs for what He calls to, admonishing and reminding, so that they would recall what benefits them and take that path, and what harms them and leave it. He then names the matter on which the Qur'an turns its signs most of all: tawhid, which he calls the root of roots. It commanded it, forbade its opposite, and raised so many proofs of reason and of revelation that whoever listens to even some of them is left without doubt.",
            "bn": "সা'দীর পাঠে এর অর্থ: আল্লাহ তাঁর বান্দাদের জন্য বিধানগুলো নানা রকম করে স্পষ্ট করেছেন, যেদিকে ডাকেন তার পক্ষে প্রমাণ বাড়িয়েছেন, উপদেশ দিয়েছেন, স্মরণ করিয়েছেন। উদ্দেশ্য, তারা যেন মনে রাখে কী তাদের উপকার করে, আর সে পথে চলে, কী তাদের ক্ষতি করে, আর তা ছেড়ে দেয়। তারপর তিনি সেই বিষয়ের নাম করেন, যা নিয়ে কুরআন সবচেয়ে বেশি নিদর্শন ঘুরিয়ে এনেছে: তাওহীদ। তাঁর ভাষায়, এটাই সব মূলের মূল। কুরআন এর আদেশ দিয়েছে, এর বিপরীত থেকে নিষেধ করেছে, আর বুদ্ধি ও ওহীর এত প্রমাণ দাঁড় করিয়েছে যে কেউ তার কিছু অংশেও কান দিলে মনে আর সন্দেহ থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Like Winds From Every Quarter",
          "bn": "চার দিকের বাতাসের মতো"
        },
        "p": [
          {
            "en": "Al-Qurtubi also quotes ath-Tha'labi, who heard Abu al-Qasim al-Husayn say, in the presence of the shaykh Abu at-Tayyib, that sarrafna carries two meanings. The first is that Allah did not make the Qur'an a single kind. It is promise and threat, clear and ambiguous, prohibition and command, abrogating and abrogated, reports and parables. He likens it to the tasrif of the winds, which blow as saba, dabur, janub and shamal, and to the way a verb is turned through past and future, command and prohibition, doer and done-to.",
            "bn": "কুরতুবী সা'লাবীর একটি বক্তব্যও উদ্ধৃত করেন। সা'লাবী শুনেছিলেন, শায়খ আবুত তাইয়িবের উপস্থিতিতে আবুল কাসিম হুসাইন বলছেন, সাররাফনা শব্দের দুটি অর্থ। প্রথম অর্থ: আল্লাহ কুরআনকে এক রকম করে রাখেননি। এতে আছে ওয়াদা আর হুঁশিয়ারি, মুহকাম আর মুতাশাবিহ, নিষেধ আর আদেশ, নাসিখ আর মানসূখ, সংবাদ আর উপমা। তিনি একে তুলনা করেন বাতাসের তাসরীফের সঙ্গে। বাতাস কখনো বয় পূবালি হয়ে, কখনো পশ্চিমা, কখনো দখিনা, কখনো উত্তুরে। আবার তুলনা করেন ক্রিয়াপদের রূপবদলের সঙ্গে: অতীত আর ভবিষ্যৎ, আদেশ আর নিষেধ, কর্তা আর কর্ম।"
          },
          {
            "en": "The second meaning is that the Qur'an was not sent down all at once but in portions, as in wa-qur'anan faraqnahu, a Qur'an We have divided, later in this surah at 17:106. The sense then is: We sent Jibril (AS) to you many times. Al-Qurtubi records another view, on fi hadha l-qur'an. Some take the fi as extra, so that it means We have varied this Qur'an, comparing wa-aslih li fi dhurriyyati in 46:15. Otherwise, he says, it means the parables, lessons, wisdom, admonitions, rulings and tidings within it.",
            "bn": "দ্বিতীয় অর্থ: কুরআন একবারে নাযিল হয়নি, এসেছে কিস্তিতে কিস্তিতে। যেমন এ সূরারই ১৭:১০৬ আয়াতে আছে, ওয়া কুরআনান ফারাকনাহু, এমন কুরআন যাকে আমি ভাগ ভাগ করে দিয়েছি। তখন অর্থ দাঁড়ায়: আমি জিবরীল (আঃ)-কে তোমার কাছে বহুবার পাঠিয়েছি। ফী হাযাল কুরআন নিয়েও কুরতুবী আরেকটি মত উল্লেখ করেন। কেউ কেউ এই ফী-কে অতিরিক্ত ধরেন। তখন অর্থ হয়, আমি এই কুরআনকেই নানাভাবে বর্ণনা করেছি। তুলনা হিসেবে তাঁরা আনেন ৪৬:১৫ আয়াতের ওয়া আসলিহ লী ফী যুররিয়্যাতী। নইলে, তিনি বলেন, এর মানে কুরআনের ভেতরের উপমা, শিক্ষা, হিকমত, উপদেশ, বিধান আর সংবাদ।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Readings of Taking Heed",
          "bn": "উপদেশ গ্রহণের দুই পাঠ"
        },
        "p": [
          {
            "en": "The reading of the majority, al-Qurtubi notes, is sarrafna with the doubled ra', conveying frequency, wherever the verb occurs; al-Hasan read it light. The next verb has its own two readings. Al-Qurtubi names Yahya, al-A'mash, Hamza and al-Kisa'i as reading li-yadhkuru, light, and says they read the same in al-Furqan, in wa-la-qad sarrafnahu baynahum li-yadhdhakkaru at 25:50. The rest read it doubled. Al-Baghawi confirms the light reading from Hamza and al-Kisa'i, with the dhal unvowelled and the kaf with damma, and likewise in al-Furqan.",
            "bn": "কুরতুবী জানান, অধিকাংশ কারীর পাঠ সাররাফনা, রা-তে তাশদীদ দিয়ে। এই ক্রিয়া যেখানেই এসেছে, সেখানেই এভাবে পড়া হয়, আর তাশদীদ বোঝায় বারবার করা। হাসান একে হালকা করে পড়েছেন। পরের ক্রিয়াটিরও দুই পাঠ আছে। কুরতুবী নাম করেন ইয়াহইয়া, আ'মাশ, হামযা আর কিসাঈর, যাঁরা হালকা করে পড়েছেন লিয়াযকুরূ। তিনি বলেন, সূরা ফুরকানের ২৫:৫০ আয়াতেও, ওয়া লাকাদ সাররাফনাহু বাইনাহুম লিয়াযযাক্কারূ, তাঁরা একইভাবে পড়েছেন। বাকিরা পড়েছেন তাশদীদসহ। বাগাভীও হামযা আর কিসাঈর হালকা পাঠের কথা বলেন: যাল সাকিন আর কাফে পেশ। ফুরকানেও তাঁদের পাঠ একই।"
          },
          {
            "en": "The difference is more than a sound. Abu 'Ubayd preferred the doubled reading, al-Qurtubi reports, because its meaning is to take heed and be admonished. Al-Mahdawi says that whoever reads it doubled intends tadabbur, pondering. Al-Qurtubi then pairs each reading with a verse. The doubled one matches 28:51, We have conveyed the word to them in succession that they might take heed, yatadhakkarun. The light one matches 2:63, wa-dhkuru ma fihi, remember what is in it. One asks for reflection worked at; the other for keeping in mind what was said.",
            "bn": "পার্থক্যটা শুধু উচ্চারণের নয়। কুরতুবী জানান, আবু উবাইদ তাশদীদের পাঠ পছন্দ করেছেন, কারণ এর অর্থ শিক্ষা নেওয়া আর উপদেশ গ্রহণ করা। মাহদাবী বলেন, যে তাশদীদ দিয়ে পড়ে, সে বোঝাতে চায় তাদাব্বুর, অর্থাৎ গভীরভাবে ভাবা। এরপর কুরতুবী প্রতিটি পাঠের পাশে একটি করে আয়াত রাখেন। তাশদীদের পাঠের মিল ২৮:৫১ আয়াতের সঙ্গে: আমি তাদের কাছে একের পর এক বাণী পৌঁছে দিয়েছি, যাতে তারা উপদেশ নেয়, ইয়াতাযাক্কারূন। হালকা পাঠের মিল ২:৬৩ আয়াতের সঙ্গে: ওয়াযকুরূ মা ফীহি, এতে যা আছে তা মনে রাখো। একটি চায় খেটে খুটে ভাবনা, অন্যটি চায় শোনা কথা মনে ধরে রাখা।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Reminding Added",
          "bn": "উপদেশ যা বাড়িয়ে দিল"
        },
        "p": [
          {
            "en": "Wa ma yaziduhum illa nufura. The commentators supply the subject the verse leaves unstated. At-Tabari: our reminding them. Al-Baghawi: our varying and our reminding. Al-Qurtubi: the tasrif and the reminder. Al-Muyassar: the explanation and the making clear. That is the sharp edge of the sentence. What added to the aversion was not neglect or silence but the very care taken over them. At-Tabari explains nufur as going away from the truth, distance from it and flight, and notes that it is the verbal noun of nafara, as when someone shies away from a matter.",
            "bn": "ওয়া মা ইয়াযীদুহুম ইল্লা নুফূরা। আয়াতে কর্তাটা উহ্য, তাফসীরকারেরা তা বসিয়ে দেন। তাবারীর মতে, তাদের প্রতি আমার উপদেশ। বাগাভীর মতে, আমার নানাভাবে বলা আর স্মরণ করানো। কুরতুবীর মতে, তাসরীফ আর উপদেশ। মুয়াসসারের মতে, বর্ণনা আর স্পষ্ট করে দেওয়া। বাক্যের ধারালো দিকটা এখানেই। তাদের বিমুখতা বাড়িয়েছে অবহেলা বা নীরবতা নয়, বরং তাদের জন্য নেওয়া এত যত্নই। তাবারী নুফূর ব্যাখ্যা করেন সত্য থেকে সরে যাওয়া, দূরে থাকা আর পালানো হিসেবে। তিনি বলেন, এটি নাফারা ক্রিয়ার মাসদার, যেমন বলা হয়, অমুক লোক এই ব্যাপার থেকে ছিটকে সরে গেল।"
          },
          {
            "en": "Ibn Kathir has the same two notes, aversion from the truth and distance from it, and he limits who is meant: the wrongdoers among them. Al-Qurtubi and al-Muyassar add a second element, heedlessness of looking and of taking lesson. The word itself returns five verses later. In 17:46, when the Lord is mentioned alone in the Qur'an, they turn on their backs, nufura, in aversion. The aversion named here is given a picture there: backs turned at the very mention of Allah alone, the matter that 17:40 to 17:43 are arguing.",
            "bn": "ইবন কাসীরেও একই দুই কথা: সত্য থেকে বিমুখতা আর তা থেকে দূরে সরে যাওয়া। সঙ্গে তিনি সীমা টেনে দেন কাদের কথা হচ্ছে: তাদের মধ্যে যারা যালিম। কুরতুবী আর মুয়াসসার আরেকটি দিক যোগ করেন: ভেবে দেখা আর শিক্ষা নেওয়ার ব্যাপারে গাফলতি। শব্দটি পাঁচ আয়াত পরে আবার আসে। ১৭:৪৬ আয়াতে বলা হয়েছে, কুরআনে যখন শুধু তোমার রবের কথা বলা হয়, তারা নুফূরা, বিমুখ হয়ে পিঠ ফিরিয়ে চলে যায়। এখানে যে বিমুখতার নাম, সেখানে তার ছবি: আল্লাহর একত্বের কথা উঠতেই ফিরিয়ে নেওয়া পিঠ। আর ১৭:৪০ থেকে ১৭:৪৩ আয়াতের তর্কও ঠিক এই বিষয় নিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "Healing for Some, Loss for Others",
          "bn": "কারও জন্য শিফা, কারও জন্য ক্ষতি"
        },
        "p": [
          {
            "en": "Why would more clarity yield more distance? The commentators on this verse place the reason in the hearers. Al-Qurtubi: because they had decided that the Qur'an was a trick, magic, soothsaying and poetry. As-Sa'di: most people refused all but aversion from Allah's signs, out of hatred for the truth and love for the falsehood they were on, until they clung to that falsehood out of partisanship, gave the signs no hearing and paid them no heed. At-Tabari puts it simply: they took no lesson from the signs and warnings that kept coming to them.",
            "bn": "স্পষ্টতা বাড়লে দূরত্ব বাড়ে কেন? এ আয়াতের তাফসীরকারেরা কারণটা খোঁজেন শ্রোতাদের ভেতরে। কুরতুবী বলেন, কারণ তারা আগেই ধরে নিয়েছিল কুরআন এক চালাকি, জাদু, গণকের কথা আর কবিতা। সা'দী বলেন, বেশিরভাগ মানুষ আল্লাহর আয়াত থেকে বিমুখ হওয়া ছাড়া আর কিছুতেই রাজি হলো না। কারণ তারা সত্যকে ঘৃণা করত, আর যে বাতিলের উপর ছিল তাকে ভালোবাসত। শেষে দলীয় জেদে নিজেদের বাতিল আঁকড়ে ধরল, আয়াতের দিকে কান দিল না, মনও দিল না। তাবারী সোজা কথায় বলেন: একের পর এক যে নিদর্শন আর সতর্কবাণী আসছিল, তা থেকে তারা কোনো শিক্ষা নেয়নি।"
          },
          {
            "en": "The Qur'an describes this pattern elsewhere in its own words. Later in this surah, 17:82: We send down of the Qur'an what is healing and mercy for the believers, and it increases the wrongdoers only in loss. In at-Tawba, 9:124 and 9:125: when a surah is sent down, it increases those who believe in faith, and they rejoice, while those in whose hearts is disease it increases in evil upon their evil. And 17:60: We warn them, and it increases them only in great transgression. These links are the article's own; none of the tafsirs fetched on 17:41 cites them.",
            "bn": "কুরআন অন্য জায়গাতেও নিজের ভাষায় এই ধারা বর্ণনা করেছে। এ সূরারই ১৭:৮২ আয়াতে: আমি কুরআনে এমন জিনিস নাযিল করি যা মুমিনদের জন্য শিফা ও রহমত, আর যালিমদের তা কেবল ক্ষতিই বাড়ায়। সূরা তাওবার ৯:১২৪ ও ৯:১২৫ আয়াতে: কোনো সূরা নাযিল হলে মুমিনদের ঈমান বাড়ে, তারা আনন্দিত হয়। আর যাদের অন্তরে রোগ, তাদের নোংরামির উপর আরও নোংরামি যোগ হয়। আবার ১৭:৬০ আয়াতে: আমি তাদের ভয় দেখাই, কিন্তু তা তাদের সীমালঙ্ঘনই বাড়িয়ে দেয়। এই সংযোগগুলো এ লেখার নিজের। ১৭:৪১ আয়াতের যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এগুলো উল্লেখ করেনি।"
          },
          {
            "en": "Then 17:45 and 17:46 speak of a hidden partition set between the Prophet ﷺ and those who do not believe in the Hereafter, and of coverings placed over their hearts, and they describe that as Allah's act. The commentators read here do not take up how that act and the hearers' own hatred fit together; on this verse they keep to the hearers' side. How the two meet is a question theologians have long discussed. This article does not settle it, and leaves both halves as the Qur'an gives them.",
            "bn": "এরপর ১৭:৪৫ ও ১৭:৪৬ আয়াত বলে, নবী ﷺ আর আখিরাতে অবিশ্বাসীদের মাঝে এক অদৃশ্য পর্দা দেওয়া হয়েছে, আর তাদের অন্তরের উপর আবরণ রাখা হয়েছে। আয়াত দুটি একে আল্লাহর কাজ বলেই উল্লেখ করে। সেই কাজ আর শ্রোতাদের নিজেদের সত্যবিদ্বেষ কীভাবে একসঙ্গে মেলে, এখানে উদ্ধৃত তাফসীরকারেরা সে প্রশ্নে যান না। এ আয়াতে তাঁরা শ্রোতাদের দিকটাই বলেন। দুটো কীভাবে মেলে, তা নিয়ে আলেমরা বহুকাল ধরে আলোচনা করেছেন। এ লেখা সেই মীমাংসায় যায় না। কুরআন যেভাবে দুটো দিক রেখেছে, সেভাবেই রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Proof For or Against",
          "bn": "পক্ষে অথবা বিপক্ষে প্রমাণ"
        },
        "p": [
          {
            "en": "No tafsir fetched on 17:41 attaches a hadith to the verse. One sound narration, which none of them links to it, states its principle in general terms: the same Qur'an does not leave its hearer where it found him. It is in the Sahih of Imam Muslim, and that placement is the only grading given here. It is cited on that footing alone, as a general teaching and not as commentary on this verse.",
            "bn": "১৭:৪১ আয়াতের যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস জুড়ে দেয়নি। একটি সহীহ বর্ণনা আছে, যাকে তাঁদের কেউ এ আয়াতের সঙ্গে যুক্ত করেননি, তবে আয়াতের মূল কথাটা তাতে সাধারণভাবে এসেছে: একই কুরআন শ্রোতাকে যেখানে পেয়েছিল, সেখানে রেখে যায় না। হাদীসটি ইমাম মুসলিমের সহীহ গ্রন্থে আছে, আর এখানে তার মান বলতে শুধু সেটুকুই। এটি আনা হলো সাধারণ শিক্ষা হিসেবে, এ আয়াতের ব্যাখ্যা হিসেবে নয়।"
          },
          {
            "en": "In Sahih Muslim 223: 'Abu Malik al-Ash'ari reported: The Messenger of Allah ﷺ said: Cleanliness is half of faith and al-Hamdu Lillah (all praise and gratitude is for Allah alone) fills the scale, and Subhan Allah (Glory be to Allah) and al-Hamdu Lillah fill up what is between the heavens and the earth, and prayer is a light, and charity is proof (of one's faith) and endurance is a brightness and the Holy Qur'an is a proof on your behalf or against you. All men go out early in the morning and sell themselves, thereby setting themselves free or destroying themselves.'",
            "bn": "সহীহ মুসলিম ২২৩: আবু মালিক আশআরী (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: পবিত্রতা ঈমানের অর্ধেক। আলহামদুলিল্লাহ মীযান ভরে দেয়। সুবহানাল্লাহ আর আলহামদুলিল্লাহ আসমান ও যমীনের মাঝখান ভরে দেয়। নামায আলো, সাদাকা প্রমাণ, সবর উজ্জ্বল দীপ্তি। আর কুরআন এমন একটি প্রমাণ, যা হয় তোমার পক্ষে, নয়তো তোমার বিপক্ষে। প্রত্যেক মানুষ ভোরে বের হয় আর নিজেকে বিক্রি করে। তাতে কেউ নিজেকে মুক্ত করে, কেউ ধ্বংস করে।"
          },
          {
            "en": "This needs saying plainly. The verse describes what it describes. At-Tabari names its subject as the idolaters who fabricated against Allah, and Ibn Kathir narrows it to the wrongdoers among them. It licenses nothing against any living person or community. It gives no one the right to look at someone who turns away today and pronounce that the Qur'an has only increased them in aversion. That report belongs to Allah, about those He meant, and the stated purpose of all the varying remains li-yadhdhakkaru, that they may take heed.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত যা বর্ণনা করে, ততটুকুই বর্ণনা করে। তাবারী এর বিষয় বলেছেন সেই মুশরিকদের, যারা আল্লাহর নামে মিথ্যা রটাত। ইবন কাসীর আরও সীমিত করে বলেছেন, তাদের মধ্যে যারা যালিম। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজ কেউ মুখ ফিরিয়ে নিলে তার দিকে তাকিয়ে কেউ রায় দিতে পারে না যে কুরআন তার বিমুখতাই শুধু বাড়িয়েছে। সে খবর আল্লাহর, যাদের কথা তিনি বলেছেন তাদের ব্যাপারে। আর এত বৈচিত্র্যের ঘোষিত উদ্দেশ্য এখনো লিয়াযযাক্কারূ: যাতে তারা উপদেশ নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Hearing It the Hundredth Time",
          "bn": "শততম বার শোনার সময়"
        },
        "p": [
          {
            "en": "Turned inward, the verse asks how I hear what I have heard before. Tasrif means a reminder rarely comes in only one form. The warning I let pass as a command may return as a story, then as a parable, then as a plain argument. As-Sa'di's words for the refusers are exact: they gave the signs no hearing and paid them no heed. A person can recite a verse every day and do the same, letting familiarity do to him what hostility did to them.",
            "bn": "নিজের দিকে ফেরালে আয়াতটি প্রশ্ন করে: আগে যা শুনেছি, তা এখন কীভাবে শুনি? তাসরীফ মানে উপদেশ খুব কমই এক রূপে আসে। যে সতর্কবাণী আদেশ হিসেবে এসে আমার পাশ কাটিয়ে গেছে, তা ফিরে আসতে পারে কাহিনি হয়ে, তারপর উপমা হয়ে, তারপর সোজা যুক্তি হয়ে। অস্বীকারকারীদের নিয়ে সা'দীর কথাটা একদম ঠিক: তারা আয়াতের দিকে কান দেয়নি, মনও দেয়নি। কেউ রোজ একটি আয়াত তিলাওয়াত করেও একই কাজ করতে পারে। তাদের বেলায় যা করেছিল শত্রুতা, তার বেলায় তা করে দেয় অভ্যস্ততা।"
          },
          {
            "en": "So the practice is simple and hard. When a reminder returns, treat its new form as a fresh approach from Him who sent it, not as a repetition to be waved through. Ask which of the winds has reached you today: a promise, a warning, a parable, a ruling. Watch for the small signs of aversion in yourself, the impatience, the ready answer, the quiet sense that this reminder is meant for someone else. The verse names its purpose as remembrance; let it reach that end in you.",
            "bn": "তাই করণীয় সহজ, আবার কঠিনও। কোনো উপদেশ ফিরে এলে তার নতুন রূপটাকে দেখুন যিনি পাঠিয়েছেন তাঁর পক্ষ থেকে নতুন করে কাছে ডাকা হিসেবে, পুরোনো কথার পুনরাবৃত্তি ভেবে পাশ কাটাবেন না। নিজেকে জিজ্ঞেস করুন, আজ কোন দিকের বাতাস এসে পৌঁছাল: ওয়াদা, সতর্কবাণী, উপমা, নাকি বিধান? নিজের ভেতরে বিমুখতার ছোট ছোট আলামত খেয়াল করুন: অধৈর্য, মুখে তৈরি জবাব, আর চুপচাপ এই ভাবনা যে কথাটা অন্য কারও জন্য। আয়াত তার উদ্দেশ্য বলেছে উপদেশ গ্রহণ। আপনার ভেতরে সে যেন সেই লক্ষ্যে পৌঁছাতে পারে।"
          }
        ]
      }
    ]
  },
  "17:42": {
    "sections": [
      {
        "h": {
          "en": "Said Back to the Idolaters",
          "bn": "মূর্তিপূজকদের উদ্দেশে জবাব"
        },
        "p": [
          {
            "en": "Qul law kana ma'ahu alihatun: say, if there had been with Him gods. The verse is thirteen Arabic words, and it opens with a command to the Prophet ﷺ to speak. At-Tabari names the audience: say, O Muhammad, to these idolaters who have set up another god alongside Allah. The Muyassar says the same in a line: say, O Messenger, to the idolaters. Al-Qurtubi places it in the surah. He says it is connected to the command do not set up another god with Allah, which is 17:39, and that it is a reply to those who worship idols.",
            "bn": "কুল লাও কানা মাআহু আলিহাতুন: বলুন, যদি তাঁর সঙ্গে আরও ইলাহ থাকত। আরবিতে আয়াতটি তেরো শব্দের, আর শুরু হয়েছে নবী ﷺ-কে কথা বলার নির্দেশ দিয়ে। কাদের বলতে হবে, তাবারী তা স্পষ্ট করেন: হে মুহাম্মাদ, এই মুশরিকদের বলুন, যারা আল্লাহর সঙ্গে আরেক ইলাহ দাঁড় করিয়েছে। মুয়াসসারও এক লাইনে একই কথা বলে: হে রাসূল, মুশরিকদের বলুন। কুরতুবী আয়াতটিকে সূরার ভেতরে তার জায়গায় বসান। তাঁর মতে এটি জুড়ে আছে ১৭:৩৯ আয়াতের সেই নির্দেশের সঙ্গে, আল্লাহর সঙ্গে অন্য কোনো ইলাহ স্থির করো না। আর এটি মূর্তিপূজকদের প্রতি এক জবাব।"
          },
          {
            "en": "So the verse is not a free-standing statement about God. It is an answer handed to the Prophet ﷺ to give, in the middle of a running exchange. Just before it, 17:41 describes how the varied reminders of the Qur'an only increased some hearers in aversion. Straight after it, 17:43 answers the claim itself with glorification: exalted is He, high above what they say. Our verse sits between them, and it does something neither does. It takes the claim of partners seriously for a moment, follows it to its end, and lets the listener see where it leads.",
            "bn": "তাই আয়াতটি আল্লাহ সম্পর্কে আলাদা কোনো ঘোষণা নয়। চলমান এক কথোপকথনের মাঝখানে নবী ﷺ-এর হাতে তুলে দেওয়া একটি জবাব। ঠিক আগে ১৭:৪১ আয়াত জানায়, কুরআনের নানা রকম উপদেশ কিছু শ্রোতার মধ্যে কেবল বিমুখতাই বাড়িয়েছে। ঠিক পরে ১৭:৪৩ আয়াত দাবিটির জবাব দেয় তাসবীহ দিয়ে: তিনি পবিত্র, তারা যা বলে তার বহু ঊর্ধ্বে। আমাদের আয়াত এ দুয়ের মাঝখানে, আর এর কাজটা দুটো থেকেই আলাদা। শরিকের দাবিটাকে কিছুক্ষণের জন্য গুরুত্ব দিয়ে নেয়, শেষ পর্যন্ত টেনে নিয়ে যায়, আর শ্রোতাকে দেখিয়ে দেয় সেটা কোথায় গিয়ে ঠেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "They Say, or You Say",
          "bn": "তারা বলে, নাকি তোমরা বলো"
        },
        "p": [
          {
            "en": "Two readings of one word are recorded here. Al-Qurtubi and al-Baghawi both report that Ibn Kathir and Hafs read kama yaquluna, as they say, with the letter ya', and that the other readers read kama taquluna, as you say, with ta', as direct address. The Ibn Kathir in this report is a reciter of the Qur'an, not the commentator Ibn Kathir quoted later in this article. The translation printed with the verse follows the reading of Hafs: as they say.",
            "bn": "এখানে একটি শব্দের দুটি কিরাআত বর্ণিত আছে। কুরতুবী ও বাগাভী দুজনেই জানান, ইবন কাসীর ও হাফস পড়েছেন কামা ইয়াকূলূনা, যেমন তারা বলে, ইয়া অক্ষর দিয়ে। আর বাকি কারীরা পড়েছেন কামা তাকূলূনা, যেমন তোমরা বলো, তা অক্ষর দিয়ে, সরাসরি সম্বোধনে। এই বর্ণনার ইবন কাসীর কুরআনের একজন কারী। এই লেখায় পরে যে মুফাসসির ইবন কাসীরের উদ্ধৃতি আসবে, তিনি ভিন্ন মানুষ। আয়াতের সঙ্গে ছাপা অনুবাদটি হাফসের কিরাআত অনুসরণ করেছে: যেমন তারা বলে।"
          },
          {
            "en": "The difference is one of voice, and the commentators report both without choosing. With ya', the Prophet ﷺ is told about the idolaters in the third person, and the words he is to say keep them at a distance. With ta', the words he is to say turn and face them. Both at-Tabari and the Arabic Ibn Kathir, paraphrasing the command, have the Prophet ﷺ speak to them directly: if the matter were as you say. The meaning is the same claim either way, answered either way.",
            "bn": "পার্থক্যটা বলার ভঙ্গিতে, আর তাফসীরকারেরা দুটিই উল্লেখ করেন, কোনোটিকে বেছে নেন না। ইয়া দিয়ে পড়লে মুশরিকদের কথা বলা হচ্ছে তাদের অনুপস্থিতিতে, যেন তারা সামনে নেই, আর যে কথা তিনি বলবেন তাতে তারা খানিক দূরে থাকে। তা দিয়ে পড়লে সেই কথাই ঘুরে সরাসরি তাদের মুখোমুখি হয়। তাবারী এবং আরবি ইবন কাসীর দুজনেই নির্দেশটির ব্যাখ্যা দিতে গিয়ে নবী ﷺ-এর মুখে সরাসরি সম্বোধন বসিয়েছেন: ব্যাপারটা যদি তোমরা যেমন বলো তেমন হতো। দুই পাঠেই দাবি একটাই, আর জবাবও একটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Granting the Claim to Test It",
          "bn": "যাচাই করতে দাবিটা মেনে নেওয়া"
        },
        "p": [
          {
            "en": "The verse is built as a supposition: law, if, followed by idhan, then. It grants the opponents their premise only in order to show what follows from it. The commentators are careful to say that granting it is not accepting it. At-Tabari's paraphrase stops to add, and that is not as you say. In one of the two reports from Qatada that he relays, the same disclaimer is there: they would have sought nearness to Him, though it is not as they say. As-Sa'di glosses kama yaquluna as on what their claim and their fabrication require.",
            "bn": "আয়াতটি একটি অনুমানের আকারে গড়া: লাও, যদি, তারপর ইযান, তাহলে। প্রতিপক্ষের মূল দাবিটা সে মেনে নেয় কেবল দেখানোর জন্য যে তা থেকে কী বেরিয়ে আসে। তাফসীরকারেরা সাবধানে বলে দেন, মেনে নেওয়া মানে স্বীকার করা নয়। তাবারী ব্যাখ্যার মাঝখানে থেমে যোগ করেন: আর ব্যাপারটা তোমরা যেমন বলো তেমন নয়। তিনি কাতাদা থেকে যে দুটি বর্ণনা আনেন, তার একটিতেও একই সতর্কতা আছে: তারা তাঁর নৈকট্য খুঁজত, যদিও ব্যাপারটা তারা যেমন বলে তেমন নয়। সা'দী কামা ইয়াকূলূনার ব্যাখ্যা দেন এভাবে: তাদের দাবি আর মনগড়া কথা যা দাবি করে, সে অনুযায়ী।"
          },
          {
            "en": "Then who does the seeking? La-btaghaw, they would have sought: al-Qurtubi and al-Baghawi both stop on the pronoun and say it means the gods. Ibn Kathir in the Arabic says the same in his own words, those who are worshipped. So the subject of the verb is the very thing the idolaters had raised up. The argument does not ask what the worshippers would do. It asks what their objects of worship would do if they were real, and lets the answer come from the logic of godhood itself.",
            "bn": "তাহলে পথ খুঁজত কারা? লাবতাগাও, তারা খুঁজত: কুরতুবী ও বাগাভী দুজনেই এই সর্বনামে থেমে বলেন, এর মানে সেই ইলাহরা। আরবি ইবন কাসীরও নিজের ভাষায় একই কথা বলেন: যাদের ইবাদত করা হয় তারা। অর্থাৎ ক্রিয়ার কর্তা ঠিক সেই জিনিসগুলো, যাদের মুশরিকরা উঁচু আসনে বসিয়েছিল। যুক্তিটা জানতে চায় না পূজারিরা কী করত। জানতে চায়, তাদের পূজার পাত্ররা সত্যিই থাকলে কী করত। আর উত্তরটা আসতে দেয় ইলাহ হওয়ার নিজস্ব যুক্তি থেকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Rivals Climbing Toward the Throne",
          "bn": "আরশের দিকে প্রতিদ্বন্দ্বীদের অভিযান"
        },
        "p": [
          {
            "en": "The first reading takes the way they would have sought as a way to fight. Al-Qurtubi relays it from Ibn Abbas: they would have sought contention and combat with Allah, as the kings of this world do to each other. He relays from Sa'id ibn Jubayr: they would have sought a road to reach Him, to remove His dominion, because they would be His partners. The Muyassar gives this reading alone, in a single line: those gods would have sought a road to overpowering Allah, the Owner of the mighty Throne.",
            "bn": "প্রথম ব্যাখ্যায় তারা যে পথ খুঁজত, তা লড়াইয়ের পথ। কুরতুবী এটি ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: দুনিয়ার রাজারা যেমন একে অপরের সঙ্গে করে, তেমনি তারা আল্লাহর সঙ্গে বিবাদ আর যুদ্ধ বাঁধাতে চাইত। সাঈদ ইবন জুবাইর থেকে তিনি আনেন: তারা তাঁর কাছে পৌঁছানোর পথ খুঁজত তাঁর রাজত্ব কেড়ে নিতে, কারণ তারা তো তাঁর শরিক। মুয়াসসার শুধু এই ব্যাখ্যাটিই দেয়, এক লাইনে: ওই ইলাহরা মহান আরশের অধিপতি আল্লাহকে পরাস্ত করার পথ খুঁজত।"
          },
          {
            "en": "Al-Baghawi states it as his main gloss: they would have sought a way to the Owner of the Throne by force and subjugation, to remove His dominion, as the kings of this world do to each other. He then gives the other reading, introduced only with it is said, quotes Qatada for it, and closes with a verdict of his own: the first is more correct. On this view the verse argues from rivalry. Partners in rule do not stay partners. Each would reach for what the other holds, and the struggle itself would show that none of them was what a god must be.",
            "bn": "বাগাভী এটিকেই মূল ব্যাখ্যা হিসেবে দেন: দুনিয়ার রাজারা যেমন একে অপরের সঙ্গে করে, তেমনি তারা জোর খাটিয়ে আর দমন করে আরশের মালিকের দিকে পথ খুঁজত, তাঁর রাজত্ব সরিয়ে দিতে। তারপর অন্য ব্যাখ্যাটি আনেন 'বলা হয়' শব্দে, তার পক্ষে কাতাদার উক্তি উদ্ধৃত করেন, আর শেষে নিজের রায় দেন: প্রথমটিই বেশি সঠিক। এই মতে আয়াতের যুক্তি প্রতিদ্বন্দ্বিতা থেকে। রাজত্বের অংশীদাররা অংশীদার হয়ে থাকে না। প্রত্যেকে অন্যের হাতের জিনিসের দিকে হাত বাড়াত। আর সেই টানাটানিই দেখিয়ে দিত, তাদের কেউই ইলাহ হওয়ার যোগ্য নয়।"
          },
          {
            "en": "As-Sa'di gives this reading second, as a meaning the words can bear, and he takes it a step further. They would have sought the way and striven to overpower Allah. Either they would rise above Him, and then whoever rose and prevailed would be the Lord, the god. But the idolaters themselves admit that the gods they worship besides Allah are overpowered and subdued, with no share in the command. So why take them, in that state? He compares 23:91, where any god would have gone off with what it created, and some would have risen over others.",
            "bn": "সা'দী এই ব্যাখ্যাটি দেন দ্বিতীয় স্থানে, শব্দগুলো যা বহন করতে পারে তেমন এক সম্ভাবনা হিসেবে, আর তিনি এটিকে এক ধাপ এগিয়ে নেন। তারা পথ খুঁজত, আল্লাহকে পরাস্ত করার চেষ্টা চালাত। হয় তারা তাঁর উপর বিজয়ী হতো, তখন যে বিজয়ী হলো আর দমন করল, সে-ই হতো রব, সে-ই ইলাহ। কিন্তু মুশরিকরা নিজেরাই মানে, আল্লাহকে ছেড়ে তারা যাদের পূজা করে, তারা পরাজিত ও অধীন, কোনো বিষয়ে তাদের কোনো হাত নেই। তাহলে এই দশায় তাদের গ্রহণ করা কেন? তিনি পাশে রাখেন ২৩:৯১ আয়াত, যেখানে প্রত্যেক ইলাহ নিজের সৃষ্টি নিয়ে আলাদা হয়ে যেত, আর একে অপরের উপর চড়াও হতো।"
          }
        ]
      },
      {
        "h": {
          "en": "Seekers of Nearness Themselves",
          "bn": "তারাও নৈকট্যের প্রার্থী"
        },
        "p": [
          {
            "en": "The second reading takes the way as a way of approach. At-Tabari gives no other. Then those gods would have sought nearness, qurbah, from Allah, the Owner of the mighty Throne, and looked for closeness, zulfah, to Him, and a rank from Him. He supports it with Qatada through two chains. In the first, Qatada says: had there been gods with Him, they would have known His excellence, His rank and His standing above them, and sought what would bring them near to Him. In the second: they would have sought nearness to Him.",
            "bn": "দ্বিতীয় ব্যাখ্যায় পথটি কাছে যাওয়ার পথ। তাবারী শুধু এটিই দেন। তাহলে ওই ইলাহরা মহান আরশের অধিপতি আল্লাহর কাছে কুরবাহ, অর্থাৎ নৈকট্য খুঁজত, তাঁর কাছে যুলফাহ, অর্থাৎ ঘনিষ্ঠতা চাইত, আর তাঁর কাছ থেকে মর্যাদা চাইত। এর পক্ষে তিনি দুটি সনদে কাতাদার উক্তি আনেন। প্রথমটিতে কাতাদা বলেন: তাঁর সঙ্গে আরও ইলাহ থাকলে তারা চিনত তাঁর শ্রেষ্ঠত্ব, তাঁর মর্যাদা আর তাদের উপর তাঁর অবস্থান, আর এমন কিছু খুঁজত যা তাদের তাঁর কাছে নিয়ে যায়। দ্বিতীয়টিতে: তারা তাঁর নৈকট্য খুঁজত।"
          },
          {
            "en": "In al-Qurtubi's account, Qatada's reading comes with a further step that shows why it defeats the claim. The people believed that their idols would bring them near to Allah in closeness. So if they themselves held that the idols were in need of Allah, they had already undone the idols' standing as gods. The worshippers' own reason for worship gives the case away. They said these beings were a way to Allah. The verse replies that, on your own account, they would be seeking a way to Him themselves, which makes them servants, not gods.",
            "bn": "কুরতুবীর বর্ণনায় কাতাদার ব্যাখ্যার সঙ্গে আরও এক ধাপ আছে, যা দেখায় কেন এটি দাবিটাকে ভেঙে দেয়। লোকেরা বিশ্বাস করত, তাদের মূর্তিগুলো তাদের আল্লাহর ঘনিষ্ঠ করে দেবে। তাহলে মূর্তিরা নিজেরাই আল্লাহর মুখাপেক্ষী, এ কথা যদি তারা মানে, তবে মূর্তিদের ইলাহ হওয়ার দাবি তারা নিজেরাই বাতিল করে দিয়েছে। পূজারিদের পূজার কারণটাই তাদের মামলা হারিয়ে দেয়। তারা বলত, এরা আল্লাহর কাছে পৌঁছানোর পথ। আয়াত জবাব দেয়: তোমাদের নিজেদের কথা অনুযায়ীই তো এরা নিজেরা তাঁর দিকে পথ খুঁজত। তাহলে এরা বান্দা, ইলাহ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Worship Him as They Would",
          "bn": "তারা যেভাবে করত, সেভাবে ইবাদত"
        },
        "p": [
          {
            "en": "Ibn Kathir, in the Arabic, builds his whole comment on this second reading and draws a practical conclusion from it. If the matter were as you say, those you worship would themselves be worshipping Him, drawing near to Him and seeking the means, al-wasilah, of approach. So worship Him alone, as those you call on besides Him worship Him. You have no need of an object of worship to stand between you and Him. He does not love that or accept it; He dislikes and refuses it, and He forbade it on the tongues of all His messengers and prophets.",
            "bn": "আরবি ইবন কাসীর তাঁর পুরো ব্যাখ্যাটাই এই দ্বিতীয় অর্থের উপর দাঁড় করান, আর তা থেকে একটি বাস্তব সিদ্ধান্ত টানেন। ব্যাপারটা যদি তোমরা যেমন বলো তেমন হতো, তাহলে তোমরা যাদের পূজা করো তারা নিজেরাই তাঁর ইবাদত করত, তাঁর নৈকট্য খুঁজত, তাঁর কাছে পৌঁছানোর উপায়, অর্থাৎ ওয়াসীলা চাইত। কাজেই তোমরা কেবল তাঁরই ইবাদত করো, তাঁকে ছেড়ে যাদের ডাকো তারা যেমন তাঁর ইবাদত করে। তোমাদের আর তাঁর মাঝখানে দাঁড়ানোর জন্য কোনো উপাস্যের প্রয়োজন তোমাদের নেই। তিনি তা ভালোবাসেন না, পছন্দ করেন না। বরং অপছন্দ করেন, প্রত্যাখ্যান করেন। আর তাঁর সব রাসূল ও নবীর মুখে তিনি তা নিষেধ করেছেন।"
          },
          {
            "en": "As-Sa'di gives this reading first. They would have taken a way to Allah by worshipping Him, turning back to Him, drawing near and seeking the means. Then he asks how a needy servant, aware of his need to serve his Lord, could be made a god alongside Allah. Is that anything but the worst of wrongs and the most foolish of folly? On this meaning, he says, the verse is like 17:57, where those they call on seek the means to their Lord, and like 25:17 and 25:18, where on the Day of gathering the worshipped say it was not fitting for them to take protectors besides Him.",
            "bn": "সা'দী এই ব্যাখ্যাটি দেন প্রথমে। তারা আল্লাহর দিকে পথ ধরত তাঁর ইবাদত করে, তাঁর দিকে ফিরে, তাঁর নৈকট্য আর ওয়াসীলা খুঁজে। তারপর তিনি প্রশ্ন তোলেন: যে অভাবী বান্দা দেখে, রবের দাসত্ব তার কত বেশি প্রয়োজন, তাকে কীভাবে আল্লাহর সঙ্গে ইলাহ বানানো যায়? এটা কি সবচেয়ে বড় জুলুম আর সবচেয়ে বড় নির্বুদ্ধিতা ছাড়া আর কিছু? তাঁর কথায়, এই অর্থ ধরলে আয়াতটি ১৭:৫৭ আয়াতের মতো, যেখানে বলা হয়েছে, তারা যাদের ডাকে, তারাই রবের দিকে ওয়াসীলা খোঁজে। আর ২৫:১৭ ও ২৫:১৮ আয়াতের মতো, যেখানে হাশরের দিনে উপাস্যরা বলবে, আপনাকে ছেড়ে অন্য কাউকে অভিভাবক বানানো আমাদের শোভা পেত না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Roads, Neither Closed",
          "bn": "দুই পথ, কোনোটিই বন্ধ নয়"
        },
        "p": [
          {
            "en": "This is a real disagreement, and it is best left as one. On one side stand Ibn Abbas and Sa'id ibn Jubayr as al-Qurtubi relays them, the Muyassar, and al-Baghawi, who calls the reading of contention the more correct. On the other stand Qatada, through at-Tabari's two chains and in al-Qurtubi, at-Tabari's own paraphrase, and Ibn Kathir in the Arabic, who read it as seeking nearness. As-Sa'di holds both, the second first and the first as a possibility. Nothing in the files fetched for this verse decides between them, and this article does not try to.",
            "bn": "এটি সত্যিকারের মতভেদ, আর মতভেদ হিসেবেই রাখা ভালো। এক পক্ষে আছেন ইবন আব্বাস (রাঃ) ও সাঈদ ইবন জুবাইর, কুরতুবীর বর্ণনায়। আছে মুয়াসসার। আর আছেন বাগাভী, যিনি লড়াইয়ের ব্যাখ্যাটিকেই বেশি সঠিক বলেন। অন্য পক্ষে আছেন কাতাদা, তাবারীর দুই সনদে ও কুরতুবীর বর্ণনায়। আছে তাবারীর নিজের ব্যাখ্যা, আর আরবি ইবন কাসীর। তাঁরা এটিকে নৈকট্য খোঁজা অর্থে নেন। সা'দী দুটিই রাখেন: দ্বিতীয়টি আগে, প্রথমটি একটি সম্ভাবনা হিসেবে। এই আয়াতের জন্য সংগৃহীত তাফসীরগুলোর কোনোটিই এর মীমাংসা করে না, আর এই লেখাও সে চেষ্টা করছে না।"
          },
          {
            "en": "What can be said is that the two readings reach the same end by different roads. On the first, a god beside Him would be a rival, and rivalry in rule would expose every rival as limited. On the second, a god beside Him would be a servant, and servanthood would expose it as needy. Either way the premise collapses. A being who must seek a way to the Owner of the Throne, whether to seize it or to approach it, is not the Owner, and cannot be a god with Him.",
            "bn": "এটুকু বলা যায় যে দুই ব্যাখ্যা দুই পথ ধরে একই জায়গায় পৌঁছায়। প্রথম ব্যাখ্যায় তাঁর পাশের ইলাহ হতো প্রতিদ্বন্দ্বী, আর রাজত্বের প্রতিদ্বন্দ্বিতা প্রত্যেক প্রতিদ্বন্দ্বীর সীমাবদ্ধতা খুলে দিত। দ্বিতীয় ব্যাখ্যায় সে হতো বান্দা, আর দাসত্ব তার অভাব খুলে দিত। দুই পথেই মূল দাবিটা ধসে পড়ে। আরশের মালিকের দিকে যাকে পথ খুঁজতে হয়, দখল করতে হোক বা কাছে যেতে হোক, সে আরশের মালিক নয়। তাঁর সঙ্গে ইলাহও সে হতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Name the Throne's Owner",
          "bn": "কেন আরশের মালিকের নাম"
        },
        "p": [
          {
            "en": "The verse does not say a way to Allah. It says ila dhi l-'arsh, to the Owner of the Throne. At-Tabari and the Muyassar both expand it in their paraphrase to the Owner of the mighty Throne. The title fits either reading. Those who would contend would be contending for the seat of rule, which is why Sa'id ibn Jubayr and al-Baghawi speak of removing His dominion, and Ibn Abbas of combat. Those who would draw near would be drawing near to Him whose rank above them, in Qatada's words, they would have recognised.",
            "bn": "আয়াত বলে না, আল্লাহর দিকে পথ। বলে, ইলা যিল আরশ, আরশের মালিকের দিকে। তাবারী ও মুয়াসসার দুজনেই ব্যাখ্যায় একে বাড়িয়ে বলেন: মহান আরশের অধিপতি। উপাধিটি দুই ব্যাখ্যার সঙ্গেই মানানসই। যারা লড়াই করত, তারা লড়ত রাজত্বের আসন নিয়ে। তাই সাঈদ ইবন জুবাইর আর বাগাভী তাঁর রাজত্ব সরিয়ে দেওয়ার কথা বলেন, আর ইবন আব্বাস (রাঃ) বলেন যুদ্ধের কথা। আর যারা কাছে যেতে চাইত, তারা যেতে চাইত তাঁর দিকে, যাঁর মর্যাদা তাদের উপরে, কাতাদার ভাষায়, তারা চিনতে পারত।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the verse as a proof of the oneness of Allah: if He had partners in godhead, differences would necessarily have arisen among them, and with difference the whole order of the universe would have gone to ruin, since lasting peace between them is not to be expected. It adds that books of 'Ilm al-Kalam, scholastic theology, set out the reasoning in detail, and leaves the learned to consult them. Its argument from discord among partners sits nearer the first reading, of rivalry, than the second.",
            "bn": "মাআরিফুল কুরআন আয়াতটিকে আল্লাহর একত্বের একটি প্রমাণ হিসেবে পড়ে: ইলাহ হওয়ায় তাঁর শরিক থাকলে তাদের মধ্যে মতভেদ অবশ্যই দেখা দিত, আর মতভেদ হলে গোটা বিশ্বব্যবস্থা ধ্বংস হয়ে যেত, কারণ তাদের মধ্যে স্থায়ী শান্তি আশা করা যায় না। সেখানে আরও বলা হয়, ইলমুল কালামের বইগুলোতে এই যুক্তির বিস্তারিত বিশ্লেষণ আছে, আগ্রহী জ্ঞানীরা সেখানে দেখে নিতে পারেন। শরিকদের মধ্যে বিরোধ থেকে টানা এই যুক্তি দ্বিতীয় ব্যাখ্যার চেয়ে প্রথমটির, অর্থাৎ প্রতিদ্বন্দ্বিতার ব্যাখ্যার বেশি কাছাকাছি।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Standing in Between",
          "bn": "মাঝখানে কারও প্রয়োজন নেই"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, so none is offered here. The verse was spoken, as at-Tabari and al-Qurtubi say, to idolaters who set up gods beside Allah, and it describes their claim and answers it. It licenses nothing against any living person or community, and it gives no one a warrant to cast a neighbour as the target of its rebuke. Its edge is turned first towards the reader's own heart.",
            "bn": "এই আয়াতের জন্য সংগৃহীত তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো হাদীস জোড়েনি, তাই এখানে কোনো হাদীস আনা হলো না। তাবারী ও কুরতুবীর কথা অনুযায়ী আয়াতটি বলা হয়েছিল সেই মূর্তিপূজকদের উদ্দেশে, যারা আল্লাহর পাশে অন্য ইলাহ দাঁড় করিয়েছিল। আয়াত তাদের দাবির বর্ণনা দেয় আর তার জবাব দেয়। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো অনুমতি দেয় না। প্রতিবেশীকে এর তিরস্কারের লক্ষ্য বানানোর অধিকারও কাউকে দেয় না। এর ধার প্রথমে পাঠকের নিজের অন্তরের দিকেই ফেরানো।"
          },
          {
            "en": "Ibn Kathir's conclusion is the verse's own call: worship Him alone, as those you call on would worship Him. For a reader today it can reach past idols of stone to whatever the heart treats as able to carry it without Him: wealth, a patron, standing, a plan. Each of these is itself in need. A god who would have to seek a way to the Owner of the Throne is no god, and the next verse, 17:43, answers with glorification.",
            "bn": "ইবন কাসীরের সিদ্ধান্তই আয়াতের নিজের আহ্বান: কেবল তাঁরই ইবাদত করো, তোমরা যাদের ডাকো তারা যেমন তাঁর ইবাদত করত। আজকের পাঠকের কাছে এ ডাক পাথরের মূর্তি ছাড়িয়েও পৌঁছাতে পারে, অন্তর যাকে তাঁকে ছাড়াই নিজের ভার বইতে সক্ষম ভাবে তার কাছে: সম্পদ, কোনো পৃষ্ঠপোষক, পদমর্যাদা, কোনো পরিকল্পনা। এগুলোর প্রত্যেকটি নিজেই মুখাপেক্ষী। আরশের মালিকের দিকে যাকে পথ খুঁজতে হতো, সে ইলাহ নয়। আর পরের আয়াত, ১৭:৪৩, এর জবাব দেয় তাসবীহ দিয়ে।"
          }
        ]
      }
    ]
  },
  "17:44": {
    "sections": [
      {
        "h": {
          "en": "Where the Throne Argument Lands",
          "bn": "আরশের যুক্তি যেখানে গিয়ে থামে"
        },
        "p": [
          {
            "en": "This verse completes the two before it. In 17:42 the Prophet ﷺ is told to say that if there were gods beside Allah, as the idolaters claim, those gods would have sought a way to the Owner of the Throne. Then 17:43 sets Him apart: glory be to Him, high above what they say, by a great height. Our verse takes that declaration of glory out of a single mouth and gives it to everything: the seven heavens and the earth, and whoever is in them, glorify Him.",
            "bn": "আগের দুটি আয়াতের কথাকে এ আয়াত পূর্ণ করে। ১৭:৪২ আয়াতে নবী ﷺ-কে বলতে বলা হয়েছে: মুশরিকরা যেমন দাবি করে, তেমন যদি আল্লাহর সঙ্গে আরও ইলাহ থাকত, তবে তারা আরশের মালিকের কাছে পৌঁছানোর পথ খুঁজত। তারপর ১৭:৪৩ আয়াত তাঁকে সবকিছু থেকে আলাদা করে ঘোষণা দেয়: তিনি পবিত্র, তারা যা বলে তা থেকে তিনি অনেক অনেক ঊর্ধ্বে। এ আয়াত সেই পবিত্রতার ঘোষণাকে একজনের মুখ থেকে তুলে সবার মুখে দিয়ে দেয়। সাতটি আসমান, যমীন আর এগুলোর ভেতরে যারা আছে, সবাই তাঁর তাসবীহ পাঠ করে।"
          },
          {
            "en": "At-Tabari reads it as spoken to the idolaters themselves: the heavens and the earth, and the believers in them, declare Allah free of what you have ascribed to Him, while you, for all His favours to you, invent lies against Him. Ibn Kathir's gloss runs close: they exalt Him above what these idolaters say, and bear witness to His oneness in His lordship and His divinity, for in everything there is a sign of Him pointing to His oneness. He sets beside it 19:90 to 19:92, where the heavens almost burst at the claim that ar-Rahman has taken a son.",
            "bn": "তাবারী আয়াতটিকে পড়েন সরাসরি মুশরিকদের উদ্দেশে বলা কথা হিসেবে। আসমান-যমীন আর এগুলোর ভেতরের মুমিনরা আল্লাহকে পবিত্র ঘোষণা করে সেসব থেকে, যা তোমরা তাঁর প্রতি আরোপ করেছ। অথচ তাঁর এত নিয়ামত পেয়েও তোমরা তাঁর নামে মিথ্যা রটাও। ইবন কাসীরের ব্যাখ্যাও কাছাকাছি। এই মুশরিকরা যা বলে, তা থেকে তারা তাঁকে পবিত্র ও মহান ঘোষণা করে, আর সাক্ষ্য দেয় যে রুবুবিয়্যাতে ও উলুহিয়্যাতে তিনি এক। কারণ প্রতিটি জিনিসে তাঁর এমন নিদর্শন আছে, যা তাঁর একত্বের দিকে ইশারা করে। এর পাশে তিনি রাখেন ১৯:৯০ থেকে ১৯:৯২ আয়াত, যেখানে রহমানের সন্তান আছে এই দাবিতে আসমান প্রায় ফেটে পড়ার উপক্রম হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Heavens Spoken of as Persons",
          "bn": "আসমান যেন বোধসম্পন্ন"
        },
        "p": [
          {
            "en": "Al-Qurtubi pauses on a point of grammar. Glorifying is the act of a being that reasons, and since the verse assigns that act to the heavens and the earth, it refers back to them with the pronoun used for reasoning beings. Then comes wa man fihinna, and whoever is in them. Al-Qurtubi takes it to mean the angels, humans and jinn, and notes that the verse widens to all things only in its next clause. At-Tabari names the same three kinds but narrows them to the believers among them.",
            "bn": "কুরতুবী এখানে ব্যাকরণের একটি ছোট বিষয়ে থামেন। তাসবীহ এমন সত্তার কাজ, যার বোধবুদ্ধি আছে। আয়াত যেহেতু কাজটি আসমান ও যমীনের উপর আরোপ করেছে, তাই তাদের দিকে ফিরেছে সেই সর্বনাম দিয়ে, যা বোধসম্পন্নদের বেলায় ব্যবহৃত হয়। এরপর আসে ওয়া মান ফীহিন্না, আর এগুলোর ভেতরে যারা আছে। কুরতুবীর মতে এর অর্থ ফেরেশতা, মানুষ ও জিন। তিনি লক্ষ করেন, সবকিছুকে শামিল করার কথাটা আয়াত বলে পরের বাক্যাংশে গিয়ে। তাবারীও এই তিনটি শ্রেণির নাম নেন, তবে সীমিত রাখেন তাদের মধ্যকার মুমিনদের মধ্যে।"
          },
          {
            "en": "Others read the phrase more widely: Ibn Kathir glosses it as the created beings in them, and the Muyassar as all the creatures in them. Al-Baghawi records a difference over the verb's first letter. Abu 'Amr, Hamza, al-Kisa'i, Hafs and Ya'qub read tusabbihu, with ta, and the others yusabbihu, with ya, which he explains by the words standing between the verb and its feminine subject. Either way the subject and the claim are the same.",
            "bn": "অন্যরা শব্দটিকে আরও প্রশস্ত অর্থে নেন। ইবন কাসীরের ব্যাখ্যায় এর অর্থ এগুলোর ভেতরের সৃষ্টিজগৎ, আর মুয়াসসারের ভাষায় এগুলোর ভেতরের সব সৃষ্টি। ক্রিয়াটির প্রথম অক্ষর নিয়ে কিরাআতের একটি পার্থক্যও বাগাভী উল্লেখ করেন। আবু আমর, হামযা, কিসাঈ, হাফস ও ইয়াকূব পড়েছেন তুসাব্বিহু, তা দিয়ে। অন্যরা পড়েছেন ইউসাব্বিহু, ইয়া দিয়ে। দ্বিতীয় পাঠের কারণ হিসেবে তিনি বলেন, ক্রিয়া আর তার স্ত্রীলিঙ্গ কর্তার মাঝে অন্য শব্দ এসে পড়েছে। যেভাবেই পড়া হোক, কর্তা একই, দাবিও একই।"
          }
        ]
      },
      {
        "h": {
          "en": "Not One Thing Left Out",
          "bn": "একটি জিনিসও বাদ নেই"
        },
        "p": [
          {
            "en": "Wa in min shay'in illa yusabbihu bi-hamdihi: and there is not a thing but glorifies with His praise. At-Tabari: there is nothing of His creation that does not glorify with His praise. The Muyassar spells out the pairing in bi-hamdihi: everything in existence declares Allah free of fault, a declaration joined to praise of Him. As-Sa'di lists what the clause takes in: animals that speak and animals that do not, trees and plants, the inanimate, the living and the dead. Al-Baghawi reports Mujahid: all things glorify Allah, living, dead or inanimate, and their glorification is subhan Allah wa bi-hamdihi.",
            "bn": "ওয়া ইন মিন শাইইন ইল্লা ইউসাব্বিহু বিহামদিহী: আর এমন কোনো জিনিস নেই, যা তাঁর প্রশংসাসহ তাসবীহ পড়ে না। তাবারীর ভাষায়, তাঁর সৃষ্টির এমন কিছুই নেই যা তাঁর হামদসহ তাসবীহ পড়ে না। বিহামদিহীর জোড়টা মুয়াসসার খুলে বলে: অস্তিত্বের সবকিছু আল্লাহকে ত্রুটিমুক্ত ঘোষণা করে, আর সেই ঘোষণার সঙ্গে থাকে তাঁর প্রশংসা। বাক্যাংশটি কী কী শামিল করে, সা'দী তার তালিকা দেন: কথা বলা প্রাণী ও কথা না বলা প্রাণী, গাছপালা ও উদ্ভিদ, জড়বস্তু, জীবিত ও মৃত। বাগাভী মুজাহিদের মত উল্লেখ করেন। জীবিত, মৃত বা জড়, সব জিনিসই আল্লাহর তাসবীহ পড়ে, আর তাদের তাসবীহ হলো সুবহানাল্লাহি ওয়া বিহামদিহী।"
          },
          {
            "en": "The early reports turn this into manners. At-Tabari brings from 'Ikrimah: let none of you find fault with his riding animal or his garment, for everything glorifies with His praise. Al-Qurtubi relays, from Ibn al-Mubarak, a saying of 'Abdullah ibn Mas'ud (RA): one mountain asks another whether anyone remembering Allah passed over it that day, and is glad if the answer is yes. Ibn Mas'ud then recited 19:88 and what follows, and asked: do you suppose they hear falsehood and do not hear good?",
            "bn": "পূর্ববর্তীদের বর্ণনায় এ কথা আচরণের শিক্ষা হয়ে ওঠে। তাবারী ইকরিমা থেকে আনেন: তোমাদের কেউ যেন নিজের বাহন পশু বা কাপড়ের দোষ না ধরে, কারণ প্রতিটি জিনিস তাঁর প্রশংসাসহ তাসবীহ পড়ে। কুরতুবী ইবনুল মুবারকের সূত্রে আবদুল্লাহ ইবন মাসউদ (রাঃ)-এর একটি কথা আনেন। এক পাহাড় আরেক পাহাড়কে জিজ্ঞেস করে, আজ তোমার উপর দিয়ে আল্লাহর জিকিরকারী কেউ গেছে কি? উত্তর হ্যাঁ হলে সে খুশি হয়। এরপর ইবন মাসউদ (রাঃ) ১৯:৮৮ ও তার পরের আয়াতগুলো তিলাওয়াত করে বলেন: তোমরা কি মনে কর, এরা মিথ্যা কথা শোনে অথচ ভালো কথা শোনে না?"
          }
        ]
      },
      {
        "h": {
          "en": "Spoken Praise or Silent Witness",
          "bn": "মুখের তাসবীহ, না নীরব সাক্ষ্য"
        },
        "p": [
          {
            "en": "Here the commentators divide, and al-Qurtubi sets out the division most fully. One group holds that the clause is not restricted at all, and that what is meant is the glorification of indication: everything that has come into being testifies of itself that Allah is its Creator and has power over it. Another group holds that the glorification is real, that everything without exception glorifies in a way humans neither hear nor understand. Were it only the mark of craftsmanship, they argue, it would be understood, and the verse says it is not.",
            "bn": "এখানে এসে তাফসীরকারেরা দুই ভাগ হয়ে যান, আর বিভাজনটা সবচেয়ে বিস্তারিতভাবে তুলে ধরেন কুরতুবী। একটি দলের মতে বাক্যাংশটি কোনোভাবেই সীমিত নয়, তবে এখানে উদ্দেশ্য দালালাতের তাসবীহ, অর্থাৎ নির্দেশনার তাসবীহ। যা কিছু অস্তিত্বে এসেছে, তা নিজের ব্যাপারেই সাক্ষ্য দেয় যে আল্লাহ তার স্রষ্টা, তার উপর ক্ষমতাবান। আরেক দলের মতে এ তাসবীহ বাস্তব। ব্যতিক্রম ছাড়াই সবকিছু এমনভাবে তাসবীহ পড়ে, যা মানুষ শোনে না, বোঝেও না। তাদের যুক্তি: এটা যদি শুধু নির্মাণকৌশলের ছাপ হতো, তবে তো বোঝা যেত। অথচ আয়াত বলছে, তা বোঝা যায় না।"
          },
          {
            "en": "The first group has a reply, which al-Qurtubi records too: you do not understand is addressed to disbelievers who turn away from reflection and so miss Allah's wisdom in things. Al-Baghawi credits the indication reading to some scholars of meaning: creation points, by its fine composition and wondrous form, to its Maker, and that pointing stands in place of glorification. He adds that the first view, real glorification, is the one transmitted from the early generations, and that Allah's knowledge of inanimate things is beyond anyone else, so it should be left to Him.",
            "bn": "প্রথম দলের একটি জবাবও কুরতুবী উল্লেখ করেন: 'তোমরা বোঝ না' কথাটি সেই কাফিরদের উদ্দেশে, যারা চিন্তাভাবনা থেকে মুখ ফিরিয়ে নেয়, তাই জিনিসের ভেতরে আল্লাহর হিকমত তাদের চোখে পড়ে না। বাগাভী নির্দেশনার ব্যাখ্যাটি উল্লেখ করেন কিছু আহলুল মাআনীর নামে। তাঁদের মতে সৃষ্টি তার সূক্ষ্ম গঠন আর বিস্ময়কর আকৃতি দিয়ে স্রষ্টার দিকে ইশারা করে, আর এই ইশারাই তাসবীহর স্থান নেয়। বাগাভী যোগ করেন, প্রথম মতটি, অর্থাৎ বাস্তব তাসবীহ, সালাফ থেকে বর্ণিত। জড়বস্তুর ব্যাপারে আল্লাহর এমন জ্ঞান আছে যার নাগাল আর কেউ পায় না, তাই বিষয়টি তাঁর উপরই ছেড়ে দেওয়া উচিত।"
          },
          {
            "en": "Al-Qurtubi ends on the side of real glorification: were it a glorification of indication, why single out Dawud (AS), with whom, in 38:18, the mountains were made to glorify at evening and sunrise? It is, he says, a glorification of speech, Allah creating life in things and making them utter it, and the Sunnah confirms the outward sense of the Qur'an. As-Sa'di joins the two: everything glorifies by the tongue of its state and the tongue of speech. Ma'arif al-Qur'an gives the state reading as that of some scholars, then follows al-Qurtubi to a real glorification beyond our grasp.",
            "bn": "কুরতুবী শেষে বাস্তব তাসবীহর পক্ষেই দাঁড়ান। তাঁর প্রশ্ন: এ যদি দালালাতের তাসবীহ হতো, তবে দাউদ (আঃ)-এর বেলায় আলাদা করে বলার কী দরকার ছিল? ৩৮:১৮ আয়াতে তো পাহাড়গুলোকে তাঁর সঙ্গে সন্ধ্যা ও সকালে তাসবীহ পড়ার জন্য বশীভূত করা হয়েছিল। তাঁর মতে এটি কথার তাসবীহ: আল্লাহ জিনিসের মধ্যে জীবন সৃষ্টি করেন আর তাকে তাসবীহ উচ্চারণ করান। কুরআনের বাহ্যিক অর্থকে সুন্নাহও সমর্থন করে। সা'দী দুটিকে মিলিয়ে দেন: প্রতিটি জিনিস তাসবীহ পড়ে তার অবস্থার ভাষায়, আবার কথার ভাষায়ও। মাআরিফুল কুরআন অবস্থার ব্যাখ্যাটিকে কিছু আলেমের মত বলে উল্লেখ করে, তারপর কুরতুবীর অনুসরণে বলে, এ তাসবীহ বাস্তব, যদিও আমাদের বোধের বাইরে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Living Only, or All?",
          "bn": "শুধু প্রাণবান, না সবকিছু?"
        },
        "p": [
          {
            "en": "Among those who take the glorification as real, a second question opens: does a thing mean every thing, or every living and growing thing? Ibn Kathir names the two views and calls the first, covering animals, plants and inanimate things alike, the better known. For the second, at-Tabari carries al-Hasan and ad-Dahhak, everything that has a spirit, and Qatadah, a tree or anything else with a spirit. Al-Qurtubi gives it as general wording with a specific meaning, and al-Baghawi has a report from Ibn 'Abbas: there is no living thing but glorifies.",
            "bn": "যাঁরা তাসবীহকে বাস্তব বলে ধরেন, তাঁদের মধ্যে আরেকটি প্রশ্ন ওঠে: 'জিনিস' মানে কি সব জিনিস, নাকি শুধু জীবিত ও বর্ধনশীল জিনিস? ইবন কাসীর দুটি মতের কথা বলেন। প্রথমটিতে প্রাণী, উদ্ভিদ ও জড়বস্তু সবই শামিল, আর তাঁর মতে এটিই বেশি প্রসিদ্ধ। দ্বিতীয় মতটি তাবারী আনেন হাসান ও দাহহাক থেকে: যার মধ্যে রূহ আছে, এমন প্রতিটি জিনিস। কাতাদা থেকেও আনেন: গাছ হোক বা অন্য কিছু, যার মধ্যে রূহ আছে। কুরতুবী একে বলেন শব্দ ব্যাপক কিন্তু অর্থ নির্দিষ্ট। বাগাভী ইবন আব্বাস (রাঃ) থেকে একটি বর্ণনা আনেন: এমন কোনো জীবিত জিনিস নেই যা তাসবীহ পড়ে না।"
          },
          {
            "en": "'Ikrimah's saying reaches the books in two forms. At-Tabari and Ibn Kathir give it as: the tree glorifies, and the pillar glorifies. Al-Qurtubi and al-Baghawi give it as: the tree glorifies, and the pillar does not. At-Tabari also reports that Yazid ar-Raqashi, at a meal with al-Hasan, asked whether the table before them glorified, and al-Hasan said: it used to, once. Ibn Kathir explains that the table was wood: while it was a living green tree it glorified, and once cut and dried its glorification stopped.",
            "bn": "ইকরিমার কথাটি কিতাবগুলোতে দুই রূপে পৌঁছেছে। তাবারী ও ইবন কাসীরের বর্ণনায়: গাছ তাসবীহ পড়ে, খুঁটিও তাসবীহ পড়ে। কুরতুবী ও বাগাভীর বর্ণনায়: গাছ তাসবীহ পড়ে, খুঁটি পড়ে না। তাবারী আরও বর্ণনা করেন, হাসানের সঙ্গে খেতে বসে ইয়াযীদ রাকাশী জানতে চাইলেন, সামনে রাখা খাবারের এই টেবিলটি কি তাসবীহ পড়ে? হাসান বললেন: একসময় পড়ত। ইবন কাসীর বুঝিয়ে দেন, টেবিলটি ছিল কাঠের। যতদিন তা সবুজ জীবন্ত গাছ ছিল, তাসবীহ পড়ত। কেটে শুকিয়ে ফেলার পর তার তাসবীহ থেমে গেছে।"
          },
          {
            "en": "In its support, al-Qurtubi and Ibn Kathir bring the report of the two graves, which Ibn Kathir says both Sahihs record: the Prophet ﷺ split a fresh palm stalk, planted a half on each grave, and said that perhaps the punishment would be lightened for the two buried there as long as the halves did not dry. Some explained the condition by the green stalks glorifying. The other side reads thing at full width: Ibrahim, in at-Tabari, says food glorifies, and al-Qurtubi and al-Baghawi report an-Nakha'i extending it to inanimate things, down to the creak of a door.",
            "bn": "এ মতের সমর্থনে কুরতুবী ও ইবন কাসীর দুই কবরের হাদীসটি আনেন। ইবন কাসীর বলেন, দুই সহীহ গ্রন্থেই এটি আছে। নবী ﷺ একটি তাজা খেজুরের ডাল চিরে দুই ভাগ করলেন, প্রতিটি কবরে একটি করে গেড়ে দিলেন, আর বললেন, ডাল দুটি না শুকানো পর্যন্ত হয়তো সেখানে শায়িত দুজনের আযাব কিছুটা হালকা হবে। কেউ কেউ এ শর্তের ব্যাখ্যা দেন এভাবে: সবুজ থাকা পর্যন্ত ডালগুলো তাসবীহ পড়ে। অন্য পক্ষ 'জিনিস' শব্দটিকে পুরো প্রশস্ততায় নেন। তাবারীর বর্ণনায় ইবরাহীম বলেন, খাবারও তাসবীহ পড়ে। কুরতুবী ও বাগাভী নাখঈর মত আনেন, যিনি জড়বস্তুকেও এর মধ্যে ধরেন, এমনকি দরজার কাঁচকাঁচ শব্দকেও।"
          }
        ]
      },
      {
        "h": {
          "en": "The Food They Heard",
          "bn": "খাবারের যে তাসবীহ তাঁরা শুনেছিলেন"
        },
        "p": [
          {
            "en": "Al-Bukhari records it in his Sahih (3579): \"Narrated 'Abdullah: We used to consider miracles as Allah's Blessings, but you people consider them to be a warning. Once we were with Allah's Messenger (ﷺ) on a journey, and we ran short of water. He said, 'Bring the water remaining with you.' The people brought a utensil containing a little water. He placed his hand in it and said, 'Come to the blessed water, and the Blessing is from Allah.' I saw the water flowing from among the fingers of Allah's Messenger (ﷺ), and no doubt, we heard the meal glorifying Allah, when it was being eaten (by him).\"",
            "bn": "বুখারী তাঁর সহীহ গ্রন্থে (৩৫৭৯) এটি বর্ণনা করেছেন। আবদুল্লাহ (রাঃ) বলেন: \"আমরা মুজিযাগুলোকে বরকত মনে করতাম, আর তোমরা সেগুলোকে মনে কর ভয় দেখানো। একবার আমরা সফরে আল্লাহর রাসূল ﷺ-এর সঙ্গে ছিলাম, পানি কমে গেল। তিনি বললেন, 'বেঁচে যাওয়া পানি খুঁজে আনো।' লোকেরা অল্প পানিসহ একটি পাত্র নিয়ে এল। তিনি পাত্রে হাত ঢুকিয়ে বললেন, 'বরকতময় পবিত্র পানির দিকে এসো, আর বরকত আল্লাহর পক্ষ থেকে।' আমি দেখেছি, আল্লাহর রাসূল ﷺ-এর আঙুলের ফাঁক দিয়ে পানি উথলে বের হচ্ছে। আর খাবার যখন খাওয়া হতো, আমরা সেই খাবারের তাসবীহ শুনতাম।\""
          },
          {
            "en": "Being in al-Bukhari's Sahih, it carries his own judgment that it is sound. The report itself does not mention this verse; the commentators bring it here. Al-Baghawi cites it through al-Bukhari's own chain from 'Abdullah ibn Mas'ud (RA), and Ibn Kathir offers it as evidence for the view that everything glorifies. Al-Qurtubi adds, without naming a collection, a wording in which the Companions ate with the Prophet ﷺ and heard the food's glorification. He also points to a stone in Makkah that greeted the Prophet ﷺ before his mission, from Sahih Muslim, and to the palm trunk's report, which he says al-Bukhari records.",
            "bn": "বুখারীর সহীহ গ্রন্থে থাকায় এর সঙ্গে আছে তাঁর নিজের রায়: বর্ণনাটি সহীহ। তবে বর্ণনাটি নিজে এ আয়াতের কথা বলে না, তাফসীরকারেরাই একে এখানে এনেছেন। বাগাভী এটি এনেছেন বুখারীর নিজস্ব সনদে, আবদুল্লাহ ইবন মাসউদ (রাঃ) থেকে। ইবন কাসীর একে পেশ করেন সবকিছুর তাসবীহ পড়ার মতের প্রমাণ হিসেবে। কুরতুবী কোনো গ্রন্থের নাম না নিয়ে আরেকটি পাঠ উল্লেখ করেন, যেখানে সাহাবিরা নবী ﷺ-এর সঙ্গে খেতেন আর খাবারের তাসবীহ শুনতেন। তিনি সহীহ মুসলিম থেকে মক্কার সেই পাথরের কথাও বলেন, যা নবুওয়াতের আগে নবী ﷺ-কে সালাম দিত। আর খেজুরগাছের কাণ্ডের ঘটনার কথা বলেন, যা তাঁর ভাষায় বুখারী বর্ণনা করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Tongue Unlike Ours",
          "bn": "আমাদের ভাষার বাইরের ভাষা"
        },
        "p": [
          {
            "en": "Wa lakin la tafqahuna tasbihahum: but you do not understand their glorification. At-Tabari: you do not understand the glorification of whatever does not glorify with tongues like yours. Ibn Kathir: you do not understand it, O people, because it is unlike your language. Al-Baghawi: you do not know the glorification of whatever does not glorify in your languages. As-Sa'di: the glorification of the rest of creation is not in your language, though the Knower of the unseen encompasses it. The Muyassar: you do not perceive it, O people.",
            "bn": "ওয়া লাকিল লা তাফকাহূনা তাসবীহাহুম: কিন্তু তোমরা তাদের তাসবীহ বোঝ না। তাবারী বলেন, যারা তোমাদের মতো জিহ্বায় তাসবীহ পড়ে না, তাদের তাসবীহ তোমরা বোঝ না। ইবন কাসীর বলেন, হে মানুষ, তোমরা তা বোঝ না, কারণ তা তোমাদের ভাষার মতো নয়। বাগাভীর ব্যাখ্যা: তোমাদের ভাষায় যারা তাসবীহ পড়ে না, তাদের তাসবীহ তোমরা জান না। সা'দী বলেন, বাকি সৃষ্টির তাসবীহ তোমাদের ভাষায় নয়, তবে গায়েবের জ্ঞানী আল্লাহ তা পুরোপুরি জানেন। মুয়াসসার বলে: হে মানুষ, তোমরা তা উপলব্ধি কর না।"
          },
          {
            "en": "On the indication view, as al-Qurtubi reports its defenders, these words rebuke disbelievers who will not reflect; on the reading most of these glosses take, they state that human hearing has limits. Ibn Kathir points to a further witness for the view that everything glorifies: the verse of prostration near the opening of Surah al-Hajj, 22:18, where the sun, the moon, the stars, the mountains, the trees and the beasts prostrate to Allah. Either way, the clause asks the listener for humility about what lies beyond his own perception.",
            "bn": "কুরতুবী নির্দেশনার মতের পক্ষের লোকদের যে জবাব উল্লেখ করেন, সে অনুযায়ী এ কথা সেই কাফিরদের প্রতি তিরস্কার, যারা ভেবে দেখতে চায় না। আর এখানকার অধিকাংশ ব্যাখ্যা যেভাবে পড়ে, সে অনুযায়ী এটি মানুষের শোনার সীমা নিয়ে সোজা একটি কথা। সবকিছুর তাসবীহ পড়ার মতের পক্ষে ইবন কাসীর আরেকটি সাক্ষ্যের দিকে ইশারা করেন: সূরা হজ্জের শুরুর দিকের সিজদার আয়াত, ২২:১৮। সেখানে সূর্য, চাঁদ, তারা, পাহাড়, গাছপালা ও জীবজন্তু আল্লাহকে সিজদা করে। যেভাবেই পড়া হোক, বাক্যাংশটি শ্রোতার কাছে চায় নিজের উপলব্ধির সীমা নিয়ে কিছুটা বিনয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Forbearing While They Spoke",
          "bn": "তারা বলছিল, তিনি সইছিলেন"
        },
        "p": [
          {
            "en": "Innahu kana haliman ghafura: He is ever Forbearing, Forgiving. At-Tabari ties the names to the passage. Allah is forbearing in that He does not hasten against those of His creation who oppose His command and disbelieve in Him; were it not so, He would have hastened punishment on these idolaters who call on other gods beside Him. He is forgiving in that He covers their sins when they repent. Al-Qurtubi divides the two: forbearing about His servants' sins in this world, forgiving to the believers in the next.",
            "bn": "ইন্নাহূ কানা হালীমান গাফূরা: নিশ্চয় তিনি পরম সহনশীল, ক্ষমাশীল। তাবারী নাম দুটিকে এই আলোচনার সঙ্গে জুড়ে দেন। আল্লাহ হালীম, কারণ তাঁর সৃষ্টির যারা তাঁর আদেশের বিরোধিতা করে আর তাঁকে অস্বীকার করে, তাদের বেলায় তিনি তাড়াহুড়া করেন না। তা না হলে তাঁর সঙ্গে অন্য ইলাহ ডাকা এই মুশরিকদের উপর তিনি দ্রুত শাস্তি নামাতেন। তিনি গাফূর, কারণ তারা তওবা করলে তিনি তাদের গুনাহ ঢেকে দেন। কুরতুবী দুটিকে ভাগ করে দেখান: দুনিয়াতে বান্দাদের গুনাহের ব্যাপারে তিনি সহনশীল, আখিরাতে মুমিনদের প্রতি ক্ষমাশীল।"
          },
          {
            "en": "Ibn Kathir gives the names a sequence. Allah does not hasten to punish whoever disobeys Him but defers him and waits; if he persists in disbelief and obstinacy, He seizes him with the seizing of the Mighty, the Able, and Ibn Kathir cites 11:102 and 22:48 here. Whoever gives up disbelief or sin and turns to Allah in repentance, Allah accepts it, as 4:110 says. He notes too that the same pair of names closes 35:41, where Allah holds the heavens and the earth lest they cease.",
            "bn": "ইবন কাসীর নাম দুটিকে একটি ধারাবাহিকতায় সাজান। যে আল্লাহর নাফরমানি করে, তাকে শাস্তি দিতে তিনি তাড়াহুড়া করেন না, বরং সময় দেন, অপেক্ষা করেন। সে যদি কুফর আর হঠকারিতায় অটল থাকে, তবে মহাপরাক্রমশালী, সর্বশক্তিমানের পাকড়াওয়ে তাকে ধরেন। এখানে ইবন কাসীর ১১:১০২ ও ২২:৪৮ আয়াত উদ্ধৃত করেন। আর যে কুফর বা গুনাহ ছেড়ে তওবা করে আল্লাহর দিকে ফেরে, আল্লাহ তার তওবা কবুল করেন, যেমন ৪:১১০ আয়াত বলে। তিনি আরও লক্ষ করেন, এই একই নামজোড়া দিয়ে শেষ হয়েছে ৩৫:৪১ আয়াত, যেখানে আল্লাহ আসমান ও যমীনকে ধরে রাখেন যাতে তা টলে না যায়।"
          },
          {
            "en": "As-Sa'di draws the pair back to the passage. Allah did not hasten to punish those who said of Him a word at which the heavens almost split, but gave them respite, blessings, health and provision, and called them to His door to repent and be forgiven. Were it not for His forbearance and forgiveness, he says, the heavens would have fallen upon the earth. The next verses, 17:45 and 17:46, turn to the veil between the Prophet ﷺ and those who do not believe in the Hereafter.",
            "bn": "সা'দী নামজোড়াকে আবার এই আলোচনায় ফিরিয়ে আনেন। যারা আল্লাহ সম্পর্কে এমন কথা বলেছিল, যাতে আসমান প্রায় ফেটে পড়ে, তাদের শাস্তি দিতে তিনি তাড়াহুড়া করেননি। বরং সময় দিয়েছেন, নিয়ামত দিয়েছেন, সুস্থ রেখেছেন, রিজিক দিয়েছেন, আর নিজের দরজায় ডেকেছেন, যাতে তারা তওবা করে মাগফিরাত পায়। সা'দীর ভাষায়, তাঁর হিলম আর মাগফিরাত না থাকলে আসমান ভেঙে যমীনের উপর পড়ত। পরের দুটি আয়াত, ১৭:৪৫ ও ১৭:৪৬, নবী ﷺ আর আখিরাতে অবিশ্বাসীদের মাঝের পর্দার কথা বলে।"
          }
        ]
      }
    ]
  },
  "17:47": {
    "sections": [
      {
        "h": {
          "en": "He Knows the Listening",
          "bn": "তিনি জানেন তারা কীভাবে শোনে"
        },
        "p": [
          {
            "en": "Nahnu a'lamu bima yastami'una bihi: We are most knowing of how they listen to it. The verse does not say Allah hears their words; it says He knows their listening — the ear and the aim behind it. Al-Baghawi and al-Qurtubi both pause on the small particle bihi, the bi in listen to it. Al-Baghawi reads it as they seek to hear it; al-Qurtubi notes the view that the bi is extra, so the sense is simply they listen to it. Either way, the listening itself is what is weighed.",
            "bn": "নাহনু আ‘লামু বিমা ইয়াসতামি‘উনা বিহি: তারা কীভাবে কান পাতে, তা আমিই ভাল জানি। আয়াত বলছে না যে আল্লাহ তাদের কথা শোনেন; বলছে, তিনি তাদের শোনাটাকেই জানেন, কান আর তার পেছনের উদ্দেশ্যটাকে। বাগভী ও কুরতুবী দুজনেই ছোট্ট ‘বিহি’ শব্দটায় থামেন, অর্থাৎ ‘তা শোনা’র ভেতরের ‘বি’। বাগভী পড়েন, তারা তা শুনতে চায়; কুরতুবী সেই মতটি তুলে ধরেন যে এখানে ‘বি’ অতিরিক্ত, তাই অর্থ দাঁড়ায় নিছক তারা তা শোনে। যেভাবেই হোক, শোনাটাই এখানে ওজন করা হচ্ছে।"
          },
          {
            "en": "This comes right after two verses about a veil. In 17:45 and 17:46 Allah describes a concealed partition set between the Prophet and those who deny the Hereafter, coverings laid over their hearts so they cannot grasp the Qur'an, and a heaviness in their ears. Now the reason surfaces. It was never that the sound failed to reach them; they heard the words plainly enough. What Allah knows, and what they will not admit, is why they bent their ears toward the recitation in the first place.",
            "bn": "এর ঠিক আগের দুটি আয়াত একটি পর্দার কথা বলে। ১৭:৪৫ ও ১৭:৪৬ আয়াতে আল্লাহ জানান, নবী আর আখিরাত অস্বীকারকারীদের মাঝে এক অদৃশ্য পর্দা টেনে দেওয়া হয়েছে; তাদের অন্তরে আবরণ, যাতে তারা কুরআন বুঝতে না পারে, আর কানে ভার। এবার কারণটা সামনে আসে। আওয়াজ তাদের কানে পৌঁছায়নি, ব্যাপারটা তা নয়; কথাগুলো তারা স্পষ্টই শুনত। আল্লাহ যা জানেন আর তারা যা মানতে চায় না, তা হলো: তারা তিলাওয়াতের দিকে কান পাতত কেন।"
          }
        ]
      },
      {
        "h": {
          "en": "An Ear Already Decided",
          "bn": "আগেই সিদ্ধান্ত নিয়ে রাখা কান"
        },
        "p": [
          {
            "en": "As-Sa'di reads the verse as the answer to a question the earlier verses raised: why did all that listening never benefit them? Because, he says, Allah knew their aims were corrupt. They did not come to be guided or to accept the truth; they came hoping to trip over the smallest thing they could seize on to attack it. A person in that state, as-Sa'di concludes, gains nothing at all from listening — and this, he notes, is precisely why the earlier barrier was placed between them and the words. The recitation entered ears that had already refused it.",
            "bn": "সাদী আয়াতটিকে দেখেন আগের আয়াতগুলোর তোলা একটি প্রশ্নের জবাব হিসেবে: এত শোনার পরও তাদের কোনো লাভ হলো না কেন? কারণ, তিনি বলেন, আল্লাহ জানতেন তাদের নিয়ত খারাপ। তারা হেদায়েত পেতে বা সত্য মেনে নিতে আসেনি। এসেছিল এই আশায় যে ছোটখাটো কিছু একটা পেয়ে যাবে, যা ধরে আক্রমণ করা যায়। সাদীর সিদ্ধান্ত: এমন মনের মানুষ শুনে কিছুই পায় না। আর তিনি বলেন, ঠিক এ কারণেই আগে তাদের আর কালামের মাঝে সেই পর্দা দেওয়া হয়েছিল। তিলাওয়াত ঢুকেছিল এমন কানে, যা আগেই তা ফিরিয়ে দিয়েছিল।"
          },
          {
            "en": "Al-Muyassar puts the same point plainly: We know best what the chiefs of Quraysh are listening to, and their motives are evil. Their listening was not for the sake of seeking right guidance and accepting the truth. This reframes an ordinary act. Two people can hear the identical words — the first leaning in to be corrected, another scanning for a weapon. The sound is the same; the heart behind the ear is not, and it is the heart that Allah reports He knows.",
            "bn": "মুয়াসসার একই কথা সোজা করে বলেন: কুরাইশ নেতারা কী শুনছে তা আমিই ভাল জানি, আর তাদের উদ্দেশ্য মন্দ। তাদের শোনা সঠিক পথের খোঁজ আর সত্য কবুলের জন্য ছিল না। এতে একটি সাধারণ কাজেরই নতুন চেহারা বেরিয়ে আসে। দুজন মানুষ হুবহু একই কথা শুনতে পারে, প্রথমজন ঝুঁকে পড়ে শুধরে নিতে, অন্যজন খোঁজে অস্ত্র। শব্দ এক, কিন্তু কানের পেছনের অন্তর এক নয়। আর আল্লাহ বলছেন, সেই অন্তরটাই তিনি জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Listening in the Dark",
          "bn": "অন্ধকারে কান পাতা"
        },
        "p": [
          {
            "en": "Ibn Kathir preserves a fuller scene, reported by Ibn Ishaq in the Sira on the authority of az-Zuhri. Three of the leaders, namely Abu Sufyan, Abu Jahl and al-Akhnas ibn Shurayq, went out at night to listen to the Messenger reciting in prayer inside his house. Each took up a hidden spot, none knowing the others were there, and each stayed until dawn. On the road home they met and blamed each other: do not come back, lest you give the wrong impression. This is a Sira report, and Ibn Kathir gives it no grading of its own.",
            "bn": "ইবন কাসীর এর আরও পূর্ণ একটি দৃশ্য তুলে রেখেছেন, যা ইবন ইসহাক সিরাতে যুহরীর সূত্রে বর্ণনা করেছেন। তিন নেতা, আবু সুফিয়ান, আবু জাহল আর আখনাস ইবন শুরাইক, রাতে বেরিয়েছিলেন রাসূলের ঘরে নামাজে তাঁর তিলাওয়াত শুনতে। প্রত্যেকে আলাদা এক গোপন জায়গায় লুকিয়ে বসলেন; কেউ জানত না অন্যরাও সেখানে আছে। ভোর পর্যন্ত সবাই সেখানেই রইলেন। ফেরার পথে তিনজনের দেখা হলো, আর তারা একে অপরকে দোষ দিলেন: আর এসো না, লোকে ভুল বুঝবে। এটি সিরাতের বর্ণনা; ইবন কাসীর নিজে এর কোনো মান নির্ধারণ করেননি।"
          },
          {
            "en": "The report has them repeat this for three nights, each night promising not to return and each night returning. At last al-Akhnas went to Abu Sufyan and asked what he made of what he had heard; Abu Sufyan admitted he had grasped some of it and not the rest. Going on to Abu Jahl, al-Akhnas heard the plainest confession of all: our clan and Banu Abd Manaf had competed for every honour until we were neck and neck, and now they claim a prophet receiving revelation — by Allah, we will never believe in him.",
            "bn": "বর্ণনায় আছে, পরপর তিন রাত এমনই হলো: প্রতি রাতে তারা আর না আসার ওয়াদা করেন, আর প্রতি রাতেই আবার আসেন। শেষে আখনাস আবু সুফিয়ানের কাছে গিয়ে জিজ্ঞেস করেন, যা শুনেছেন তা নিয়ে তিনি কী ভাবছেন। আবু সুফিয়ান স্বীকার করেন, কিছুটা তিনি বুঝেছেন, বাকিটা বোঝেননি। এরপর আখনাস যান আবু জাহলের কাছে, আর শোনেন সবচেয়ে খোলামেলা স্বীকারোক্তি: আমরা আর বনু আবদ মানাফ প্রতিটি সম্মান নিয়ে পাল্লা দিয়েছি, শেষে দুই পক্ষ সমানে সমান হয়ে গেছি। এখন তারা বলছে, তাদের মধ্যে এক নবী আছেন, যাঁর কাছে ওহি আসে! আল্লাহর কসম, আমরা কখনো তাঁর প্রতি ঈমান আনব না।"
          }
        ]
      },
      {
        "h": {
          "en": "What They Whispered Together",
          "bn": "গোপনে যা বলাবলি করত"
        },
        "p": [
          {
            "en": "And when they are in private counsel — wa idh hum najwa. At-Tabari records that the najwa was their secret consultation about the Messenger's affair. Qatada, whom both at-Tabari and al-Qurtubi cite, spells out its content: they whispered that he was possessed, that he was a magician, that he brought only tales of the ancients. Al-Baghawi lists the same crop of charges, some saying a madman, some a soothsayer, some a magician, some a poet, the labels contradicting each other, which is itself a sign that none was a considered verdict.",
            "bn": "‘আর যখন তারা গোপনে পরামর্শ করে’: ওয়া ইয হুম নাজওয়া। তাবারী লেখেন, এই নাজওয়া ছিল নবীর ব্যাপারে তাদের গোপন শলাপরামর্শ। কাতাদা, যাঁর কথা তাবারী ও কুরতুবী দুজনেই এনেছেন, খুলে বলেন সেখানে কী হতো: তারা কানাকানি করত, তিনি পাগল, তিনি জাদুকর, তিনি শুধু আগের লোকদের কিসসা-কাহিনি নিয়ে এসেছেন। বাগভী একই রকম অভিযোগের তালিকা দেন: কেউ বলত পাগল, কেউ গণক, কেউ জাদুকর, কেউ কবি। অভিযোগগুলো একটা আরেকটার সঙ্গে মেলে না, আর এটাই প্রমাণ যে কোনোটাই ভেবেচিন্তে দেওয়া রায় ছিল না।"
          },
          {
            "en": "Where were these whispers exchanged? Here the reports diverge, and the commentators flag them as uncertain with the word qila, it is said. At-Tabari relays, through Mujahid, that this echoes what al-Walid ibn al-Mughira and his circle said in Dar an-Nadwa, the assembly house of Quraysh. Al-Qurtubi adds two further settings: a meal Utba laid on for the nobles of Quraysh, or another that Ali prepared at the Prophet's request. Al-Qurtubi also cites az-Zajjaj that najwa is a noun standing for the act itself, secret talk. None is offered as established; the verse's point holds without deciding which gathering it was.",
            "bn": "এই কানাকানি কোথায় হয়েছিল? এখানে বর্ণনাগুলো আলাদা হয়ে যায়, আর তাফসিরকারেরা ‘কীলা’, অর্থাৎ ‘বলা হয়’ শব্দ দিয়ে জানিয়ে দেন যে এগুলো নিশ্চিত নয়। তাবারী মুজাহিদের সূত্রে জানান, এটি সেই কথারই প্রতিধ্বনি, যা ওয়ালিদ ইবন মুগিরা ও তার সঙ্গীরা কুরাইশের সভাঘর দারুন নাদওয়ায় বলেছিল। কুরতুবী আরও দুটি উপলক্ষের কথা বলেন: কুরাইশ নেতাদের জন্য উতবার দেওয়া এক ভোজ, অথবা নবীর অনুরোধে আলীর আয়োজন করা আরেক ভোজ। কুরতুবী যাজ্জাজের সূত্রে এটাও আনেন যে ‘নাজওয়া’ আসলে কাজটিরই নাম, অর্থাৎ গোপন কথা। কোনোটিকেই নিশ্চিত বলে পেশ করা হয়নি। আর কোন মজলিসে কথাগুলো হয়েছিল, তা ঠিক না করেও আয়াতের বক্তব্য পুরোপুরি টিকে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Bewitched, Out of His Mind",
          "bn": "যাদুগ্রস্ত, মাথা ঠিক নেই"
        },
        "p": [
          {
            "en": "Then the wrongdoers say: you follow only a man mashur. On the better-known reading, which Ibn Kathir calls al-mashhur, mashur means bewitched, a man worked on by magic. Al-Muyassar renders it a man whom sorcery has struck so that his mind is deranged. Al-Qurtubi glosses it as a man dosed with a spell that addled him and confused his affairs, and adds their purpose: they said it to drive people away from him. The charge dressed itself as diagnosis while doing the work of slander.",
            "bn": "তারপর জালিমরা বলে: তোমরা তো কেবল এক মাসহুর লোকের অনুসরণ করছ। বেশি প্রচলিত ব্যাখ্যায়, যাকে ইবন কাসীর ‘আল-মাশহুর’ বলেছেন, মাসহুর মানে যাদুগ্রস্ত, যার উপর জাদু কাজ করেছে। মুয়াসসারের ভাষায়: এমন লোক, যাকে জাদু ধরেছে আর তার বুদ্ধি এলোমেলো হয়ে গেছে। কুরতুবীর ব্যাখ্যায়: এমন লোক, যাকে জাদু করে বুদ্ধিভ্রষ্ট করা হয়েছে, যার সবকিছু গুলিয়ে গেছে। সঙ্গে তিনি তাদের উদ্দেশ্যও বলে দেন: মানুষকে তাঁর কাছ থেকে দূরে রাখতেই তারা এ কথা বলত। অভিযোগটা সেজেছিল রোগের বিবরণের মতো, অথচ আসলে কাজ করছিল অপবাদের।"
          },
          {
            "en": "As-Sa'di draws out what the label let them do. Having settled among themselves that he was bewitched, they held themselves excused from weighing a word he said; they treated him as a man raving, who does not know what comes out of his own mouth. Al-Baghawi's term is matbub, spellbound. The move is old and still with us: fasten on a speaker a label that makes listening pointless, and you never have to answer what he actually says. The verdict is entered first, so the evidence is never given a hearing at all.",
            "bn": "সাদী দেখান, এই তকমা তাদের কী সুবিধা করে দিয়েছিল। তিনি যাদুগ্রস্ত, নিজেদের মধ্যে এটা ঠিক করে ফেলার পর তাঁর কোনো কথা যাচাই করার দায় থেকে তারা নিজেদের রেহাই দিয়ে দেয়। তাঁকে তারা ধরে নেয় প্রলাপ বকা লোক হিসেবে, যে নিজেই জানে না মুখ দিয়ে কী বেরোচ্ছে। বাগভীর শব্দ ‘মাতবুব’, অর্থাৎ জাদুবদ্ধ। কৌশলটা পুরনো, আর আজও চলছে: বক্তার গায়ে এমন তকমা সেঁটে দেওয়া, যাতে তার কথা শোনাই অর্থহীন হয়ে যায়। তাহলে সে আসলে কী বলছে, তার জবাব আর কোনোদিন দিতে হয় না। রায় আগেই দিয়ে রাখা হয়, তাই প্রমাণের শুনানি আর হয়ই না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Man With Lungs",
          "bn": "ফুসফুসওয়ালা এক মানুষ"
        },
        "p": [
          {
            "en": "A second reading turns on a different root. The Arabs called the lung the sahr, so mashur could mean simply a man who has lungs — a creature that eats and drinks, a mere mortal and not an angel. Abu Ubayda held this sense, and al-Qurtubi and al-Baghawi both record it, citing the poet Labid: if you ask us what we are, we are but sparrows of these lung-bearing folk. Read this way, the taunt was: why follow someone as human as yourselves, who hungers and thirsts as you do?",
            "bn": "দ্বিতীয় একটি পাঠ ভিন্ন ধাতুর উপর দাঁড়ায়। আরবরা ফুসফুসকে বলত ‘সাহর’, তাই মাসহুর মানে হতে পারে নিছক এমন লোক যার ফুসফুস আছে, যে খায়দায়, নিছক এক মানুষ, ফেরেশতা নয়। আবু উবাইদা এ অর্থটাই ধরেন, আর কুরতুবী ও বাগভী দুজনেই তা লিপিবদ্ধ করেন, কবি লাবিদের পঙক্তি টেনে: তুমি যদি জিজ্ঞেস কর আমরা কী, আমরা এই ফুসফুসওয়ালা মানুষদেরই চড়ুই। এভাবে পড়লে খোঁচাটা দাঁড়ায়, তোমাদেরই মতো একজন মানুষ, যে তোমাদের মতোই ক্ষুধাতৃষ্ণা বোধ করে, তার পিছনে কেন?"
          },
          {
            "en": "The commentators do not agree on which reading is meant. At-Tabari inclines to the lung sense, judging it not far from correct: they meant a man with lungs who eats and drinks, unlike an angel with no need of food. Ibn Kathir records the same reading but finds it questionable, holding that here they meant he was under a spell that fed him a familiar's whispers of what he recited. Both preserve both senses; each weighs them differently. Where two careful readers part, the honest course is to keep the difference in view.",
            "bn": "কোন অর্থটি উদ্দেশ্য, তা নিয়ে তাফসিরকারেরা একমত নন। তাবারী ফুসফুসের অর্থের দিকে ঝোঁকেন; তাঁর মতে এটা সঠিক থেকে দূরে নয়। অর্থাৎ তারা বোঝাতে চেয়েছিল, ইনি ফুসফুসওয়ালা এক মানুষ, যে খায়-দায়, ফেরেশতার মতো নয়, যার খাবারের দরকার নেই। ইবন কাসীর এই ব্যাখ্যাটাও উল্লেখ করেন, তবে একে প্রশ্নসাপেক্ষ মনে করেন। তাঁর মতে এখানে তারা বলতে চেয়েছিল, তিনি জাদুর কবলে আছেন, আর কোনো জিন-সঙ্গী তাঁর কানে কানে বলে দেয় যা তিনি পাঠ করেন। দুজনেই দুটো অর্থ রেখেছেন, শুধু গুরুত্ব দিয়েছেন আলাদা। দুই মনোযোগী পাঠক যেখানে ভিন্ন পথে যান, সেখানে সৎ কাজ হলো মতভেদটা চোখের সামনে রাখা।"
          },
          {
            "en": "Alongside these, Mujahid offered a third gloss recorded by al-Qurtubi and al-Baghawi: mashur as deceived, taken in, as in the Qur'anic reproach how are you so deceived. Al-Baghawi notes a further shade, turned away from the truth. The single word carried a spread of insults, bewitched, deranged, merely human, duped, diverted, and the verse gathers them all under a single heading before answering none of them here.",
            "bn": "এগুলোর পাশাপাশি মুজাহিদ তৃতীয় একটি অর্থ দেন, যা কুরতুবী ও বাগভী লিখে রেখেছেন: মাসহুর মানে প্রতারিত, ধোঁকায় পড়া। যেমন কুরআনের তিরস্কার: ‘তবে তোমরা কীভাবে মোহগ্রস্ত হচ্ছ?’ বাগভী আরও একটি ছায়া-অর্থ দেন: সত্য থেকে ফিরিয়ে দেওয়া। একটিমাত্র শব্দে বোঝাই ছিল এক গাদা অপবাদ: যাদুগ্রস্ত, উন্মাদ, নিছক মানুষ, প্রতারিত, পথভ্রষ্ট। আয়াত এগুলো সবই এক শিরোনামের নিচে এনেছে, তবে এখানে কোনোটিরই জবাব দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Called The Wrongdoers",
          "bn": "কেন জালিম বলা হলো"
        },
        "p": [
          {
            "en": "Notice whom the verse names as the speakers. It does not say when they say, but when the wrongdoers say — az-zalimun. Al-Qurtubi identifies them as Abu Jahl, al-Walid ibn al-Mughira and their like; al-Baghawi names al-Walid and his companions. The naming is deliberate and damning. To hear the truth clearly, to gather in private to plan against it, and then to brand its bearer a madman is not a mere difference of opinion or an honest mistake. The Qur'an files the whole performance under zulm, wrongdoing, and lets the label settle on the deed rather than on the man they slandered.",
            "bn": "খেয়াল করুন, আয়াত কাদের বক্তা হিসেবে নাম দেয়। বলে না ‘যখন তারা বলে’, বলে ‘যখন জালিমরা বলে’, অর্থাৎ আয-যালিমুন। কুরতুবী তাদের চিহ্নিত করেন আবু জাহল, ওয়ালিদ ইবন মুগিরা ও তাদের মতো লোক হিসেবে; বাগভী নাম নেন ওয়ালিদ ও তার সঙ্গীদের। এই নাম দেওয়া ইচ্ছাকৃত এবং কঠোর। সত্য স্পষ্ট শুনে, তার বিরুদ্ধে ষড়যন্ত্র করতে আড়ালে বসে, তারপর তার বাহককে পাগল বলে দাগিয়ে দেওয়া—এ নিছক মতভেদ বা সরল ভুল নয়। কুরআন গোটা কাণ্ডটাকে যুলুমের খাতায় তোলে, আর তকমাটা ফেলে সেই কাজের উপর, যাদের অপবাদ দেওয়া হলো সেই মানুষের উপর নয়।"
          },
          {
            "en": "This must be said plainly. This verse speaks only of what it names: the slander of a particular group of Makkan chiefs against the Prophet in his own lifetime. It licenses nothing against any living person or community, and passes no verdict on anyone alive today. To read it as a warrant to brand this or that present-day group as the wrongdoers of the verse is to misuse it. It is a mirror held up to the reader's own listening, not a charge sheet to hand to someone else.",
            "bn": "কথাটা স্পষ্ট করে বলা দরকার। এ আয়াত একটি নির্দিষ্ট ঘটনার কথা বলে: নবীর জীবদ্দশায় মক্কার একদল নেতা তাঁর বিরুদ্ধে যে অপবাদ ছড়িয়েছিল। আয়াতটি কোনো জীবিত ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি দেয় না, আজ বেঁচে থাকা কারও ব্যাপারে কোনো রায়ও দেয় না। কেউ যদি একে আজকের এই বা ওই দলকে আয়াতের ‘জালিম’ বলে দাগানোর সনদ বানায়, সে আয়াতের অপব্যবহার করে। এ আয়াত পাঠকের সামনে ধরা এক আয়না, যাতে সে নিজের শোনাটা দেখে; অন্যের হাতে ধরিয়ে দেওয়ার অভিযোগপত্র নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Can Magic Touch a Prophet?",
          "bn": "নবীকে কি জাদু ছুঁতে পারে?"
        },
        "p": [
          {
            "en": "The charge of being bewitched raises an old question, and Ma'arif al-Qur'an takes it up: can magic affect a prophet at all? Its answer, drawing on Bayan al-Qur'an and Mufti Taqi Usmani, is careful. A prophet shares human vulnerabilities — he can be wounded, run a fever, feel pain — and magic, working through physical causes, could touch his body in the same way. But the disbelievers here meant something else entirely: that he was deranged, his message the raving of a broken mind. That, Ma'arif stresses, was impossible, and it is that claim the Qur'an refutes.",
            "bn": "যাদুগ্রস্ত বলার অভিযোগ একটা পুরনো প্রশ্ন সামনে আনে, আর মাআরিফুল কুরআন সে প্রশ্নের উত্তর দিয়েছে: জাদু কি আদৌ কোনো নবীর উপর প্রভাব ফেলতে পারে? বায়ানুল কুরআন ও মুফতি তাকি উসমানির কথার ভিত্তিতে দেওয়া উত্তরটি সতর্ক। নবীও মানুষ হিসেবে দুর্বলতার শিকার হতে পারেন: আহত হতে পারেন, জ্বরে ভুগতে পারেন, ব্যথা পেতে পারেন। জাদুও যেহেতু দৈহিক কারণের মাধ্যমে কাজ করে, তাই একইভাবে তা তাঁর শরীরে প্রভাব ফেলতে পারে। কিন্তু এখানে কাফিররা বোঝাতে চেয়েছিল একেবারে অন্য কিছু: তিনি পাগল, তাঁর বাণী বিকৃত মনের প্রলাপ। মাআরিফ জোর দিয়ে বলে, এটা ছিল অসম্ভব, আর কুরআন এই দাবিটাকেই খণ্ডন করে।"
          },
          {
            "en": "Ma'arif adds that a hadith does record the Prophet being affected by magic on a certain occasion — but, it explains, that touched only his body and never his prophetic function, so it does not concede the disbelievers' insult. Beyond this, none of the tafsirs consulted attaches a sound, verse-specific hadith to this ayah; the vivid scene of the night listening comes through the Sira, not a graded chain. Where there is no sound narration to add, the honest thing is to say so and let the verse speak.",
            "bn": "মাআরিফ আরও বলে, একটি হাদিসে অবশ্য আছে যে এক সময় নবী জাদুতে আক্রান্ত হয়েছিলেন। তবে এর ব্যাখ্যা হলো, তা কেবল তাঁর শরীর ছুঁয়েছিল, তাঁর নবুওয়াতের দায়িত্বে কখনো হাত দেয়নি; তাই এতে কাফিরদের অপবাদ মেনে নেওয়া হয় না। এর বাইরে, যেসব তাফসির দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে নির্দিষ্টভাবে জড়িত কোনো সহিহ হাদিস আনেনি। রাতে লুকিয়ে শোনার সেই জীবন্ত দৃশ্য এসেছে সিরাত থেকে, মান যাচাই করা কোনো সনদ থেকে নয়। যোগ করার মতো সহিহ বর্ণনা যেখানে নেই, সেখানে সৎ কাজ হলো সেটা খোলাখুলি বলা, আর আয়াতকেই কথা বলতে দেওয়া।"
          },
          {
            "en": "For the reader, the verse turns the question inward. Allah is most-knowing not merely of what is whispered in private but of how we listen — the posture of the heart as the words arrive. It is possible to attend a lecture, a recitation, a sincere warning, already armed with the label that will let us set it aside. The verse that follows, 17:48, will marvel at the comparisons they coined and where those led them; here, the summons is simpler: examine why you bent your ear.",
            "bn": "পাঠকের জন্য আয়াতটি প্রশ্নটাকে নিজের দিকে ঘুরিয়ে দেয়। গোপনে কী কানাকানি হলো, আল্লাহ শুধু সেটাই ভালো জানেন না; তিনি ভালো জানেন আমরা কীভাবে শুনি, কথা কানে আসার মুহূর্তে অন্তর কোন ভঙ্গিতে থাকে। এমন হতেই পারে যে আমরা কোনো বয়ান, তিলাওয়াত বা আন্তরিক নসিহত শুনতে বসেছি, আর হাতে আগে থেকেই একটা তকমা তৈরি, যা দিয়ে কথাটা একপাশে সরিয়ে রাখা যাবে। পরের আয়াত, ১৭:৪৮, বিস্ময় প্রকাশ করবে তারা কী সব উপমা বানিয়েছিল আর তা তাদের কোথায় নিয়ে গেল। এখানে ডাকটা সহজ: নিজেকে জিজ্ঞেস করুন, কেন কান পেতেছিলেন।"
          }
        ]
      }
    ]
  },
  "17:49": {
    "sections": [
      {
        "h": {
          "en": "The Grave as Their Evidence",
          "bn": "কবরই ওদের প্রমাণ"
        },
        "p": [
          {
            "en": "Wa-qalu a-idha kunna 'izaman wa-rufatan a-inna la-mab'uthuna khalqan jadida: and they say, when we are bones and crumbled fragments, will we really be raised as a new creation? The verse has nine Arabic words, and all but the first are a quotation. The verses before it described how the deniers listened to the Prophet ﷺ, what they whispered afterwards, and how they struck comparisons for him and strayed. Here the passage lets their objection be heard in their own words, and it is an objection built on the grave.",
            "bn": "ওয়া কালূ আ-ইযা কুন্না ইযামান ওয়া রুফাতান আ-ইন্না লামাবঊসূনা খালকান জাদীদা: আর তারা বলে, আমরা যখন হাড় আর চূর্ণ-বিচূর্ণ টুকরো হয়ে যাব, তখনো কি সত্যিই নতুন সৃষ্টি হয়ে উত্থিত হব? আয়াতে আরবি শব্দ নয়টি, আর প্রথমটি বাদে সবই ওদের মুখের কথা। আগের আয়াতগুলো দেখিয়েছে, অস্বীকারকারীরা কীভাবে নবী ﷺ-এর কথা শুনত, পরে গোপনে কী বলাবলি করত, আর কীভাবে তাঁর জন্য নানা উপমা গড়ে পথ হারাল। এবার আপত্তিটা শোনা যায় ওদের নিজেদের ভাষায়। আর সে আপত্তির ভিত হলো কবর।"
          },
          {
            "en": "At-Tabari names the speakers. They are, he writes, those who do not believe in the Hereafter from among the polytheists of Quraysh, the same description that 17:45 used, and he says they spoke bi-'anatihim, out of their obstinacy. Al-Qurtubi places the words inside a scene. They said this, he explains, while conferring together in private, once they had heard the Qur'an and heard the matter of the raising: had he not been bewitched and deceived, he would not have said this. On his reading, the charge of 17:47 and the denial of 17:49 belong to one conversation.",
            "bn": "বক্তারা কারা, তাবারী তা বলে দেন। তারা কুরাইশের সেই মুশরিকরা, যারা আখিরাতে বিশ্বাস করে না। ১৭:৪৫ আয়াতও তাদের এভাবেই চিনিয়েছিল। তাবারী আরও বলেন, কথাটা তারা বলেছিল বিআনাতিহিম, অর্থাৎ নিজেদের একগুঁয়েমি থেকে। কুরতুবী কথাগুলোকে একটা দৃশ্যের ভেতরে বসান। কুরআন শুনে আর পুনরুত্থানের কথা শুনে তারা নিজেদের মধ্যে কানাকানি করছিল: লোকটা যদি জাদুগ্রস্ত আর প্রতারিত না হতো, এমন কথা বলত না। তাঁর ব্যাখ্যায় তাই ১৭:৪৭-এর অপবাদ আর ১৭:৪৯-এর অস্বীকার একই আলাপের দুই অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Dust, Fine Dust, or Fragments",
          "bn": "মাটি, ধুলো, নাকি ভাঙা টুকরো"
        },
        "p": [
          {
            "en": "The verse pairs a familiar word with a rarer one. 'Izam are bones. Rufat is the word the commentators stop to explain. Mujahid, by at-Tabari's chains through Ibn Abi Najih and through Ibn Jurayj, glossed it as turab, earth or dust. 'Ali ibn Abi Talha reports from Ibn 'Abbas (RA) that it means ghubar, the fine dust that rises into the air. Ibn Kathir, in the Arabic, records both glosses with the same two attributions, and al-Baghawi gives Mujahid's turab before adding a third under the words it was said: hutam, broken pieces.",
            "bn": "আয়াতটি একটি চেনা শব্দের পাশে বসিয়েছে একটি অপেক্ষাকৃত বিরল শব্দ। ইযাম মানে হাড়। কিন্তু রুফাত শব্দে এসে তাফসীরকারেরা থেমে ব্যাখ্যা দেন। তাবারী ইবন আবী নাজীহ ও ইবন জুরাইজের সূত্রে মুজাহিদের ব্যাখ্যা আনেন: তুরাব, অর্থাৎ মাটি বা ধুলো। আলী ইবন আবী তালহা ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, এর অর্থ গুবার, বাতাসে ওড়া মিহি ধুলো। ইবন কাসীর আরবি তাফসীরে এই দুই ব্যাখ্যাই একই দুই নামে উল্লেখ করেন। বাগাভী মুজাহিদের তুরাব আগে আনেন, তারপর 'বলা হয়েছে' কথাটি দিয়ে যোগ করেন তৃতীয় একটি অর্থ: হুতাম, ভাঙা টুকরো।"
          },
          {
            "en": "Al-Qurtubi widens the definition. Rufat, he writes, is whatever of anything has been broken and has decayed, like futat, crumbs, hutam, debris, and rudad, crushed bits, and he names the grammarians behind this account: Abu 'Ubayda, al-Kisa'i, al-Farra' and al-Akhfash. From the root comes the verb rafata, to crush, and marfut, a thing crushed. At-Tabari adds that the word has no singular and stands beside duqaq and hutam, words for what has been ground fine; a thing becomes marfut, he says, when it is made like rubble and crushed fragments.",
            "bn": "কুরতুবী সংজ্ঞাটা আরও বড় করে দেন। তাঁর ভাষায়, রুফাত হলো যেকোনো জিনিসের যা কিছু ভেঙে গেছে আর পচে-গলে গেছে, যেমন ফুতাত বা গুঁড়ো, হুতাম বা ভাঙাচোরা অংশ, রুদাদ বা চূর্ণ কণা। এ ব্যাখ্যা তিনি নিয়েছেন আবু উবাইদা, কিসাঈ, ফাররা ও আখফাশ থেকে, নামগুলো তিনি নিজেই দেন। এই ধাতু থেকে ক্রিয়া রাফাতা, অর্থাৎ গুঁড়িয়ে দেওয়া, আর মারফূত মানে গুঁড়িয়ে দেওয়া জিনিস। তাবারী যোগ করেন, শব্দটির কোনো একবচন নেই। এর জাত দুকাক আর হুতামের মতো শব্দের, যা মিহি করে গুঁড়ানো জিনিস বোঝায়। কোনো কিছুকে ধ্বংসাবশেষ আর চূর্ণ টুকরোর মতো করে দিলে তাকে মারফূত বলা হয়।"
          },
          {
            "en": "The later works keep the same image in plainer words. Al-Muyassar renders the objection as their being created anew after their bones have decayed and turned to futat, crumbs. As-Sa'di explains the pair 'izaman wa-rufatan as ajsadan baliya, bodies worn away. None of these glosses contradicts another. Dust, fine dust, crumbs and broken pieces lie along one road, and each commentator stops at a different point on it. Together they show the deniers describing the body at its most undone, at the point where it seems least likely to return.",
            "bn": "পরের যুগের তাফসীরগুলো একই ছবি রাখে সহজ কথায়। মুয়াসসার আপত্তিটা বলে এভাবে: হাড় পচে-গলে ফুতাত বা গুঁড়ো হয়ে যাওয়ার পর আবার নতুন করে সৃষ্টি হওয়া? সা'দী ইযামান ওয়া রুফাতান জোড়াটির ব্যাখ্যা দেন আজসাদান বালিয়া দিয়ে, অর্থাৎ ক্ষয়ে যাওয়া দেহ। এই ব্যাখ্যাগুলোর কোনোটি অন্যটির বিরোধী নয়। মাটি, মিহি ধুলো, গুঁড়ো, ভাঙা টুকরো, সবই একই পথের নানা ধাপ। একেক তাফসীরকার থেমেছেন একেক ধাপে। সব মিলিয়ে দেখা যায়, অস্বীকারকারীরা দেহের কথা বলছে তার একেবারে বিলীন দশায়, যেখানে ফিরে আসাটা সবচেয়ে অসম্ভব মনে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Unbroken Bones, Then Crumbs",
          "bn": "আস্ত হাড়, তারপর গুঁড়ো"
        },
        "p": [
          {
            "en": "At-Tabari reads the two words as two stages. 'Izaman, he explains, means bones lam natahattam wa-lam natakassar: we have not yet been shattered or broken after our death and decay. Rufatan means dust in our graves. When he restates the whole objection he keeps the order: are we to be raised after we have become, in the graves, bones that are not crushed and rufat that is crushed, having decayed and turned to dust? The sentence moves from a skeleton that still holds its shape to a powder that holds none.",
            "bn": "তাবারী শব্দ দুটিকে পড়েন দুটি ধাপ হিসেবে। তাঁর ব্যাখ্যায় ইযামান মানে এমন হাড়, যা মৃত্যু আর ক্ষয়ের পরেও লাম নাতাহাত্তাম ওয়ালাম নাতাকাসসার, এখনো ভেঙে চুরমার হয়নি। আর রুফাতান মানে কবরের মাটি। পুরো আপত্তিটা নিজের ভাষায় বলার সময়ও তিনি এই ক্রম রাখেন: কবরে আমরা প্রথমে আস্ত হাড়, তারপর চূর্ণ রুফাত, ক্ষয়ে গিয়ে মাটি হয়ে যাওয়ার পরও কি আমাদের ওঠানো হবে? বাক্যটা তাই এগোয় আকার ধরে রাখা কঙ্কাল থেকে এমন গুঁড়োর দিকে, যার কোনো আকারই নেই।"
          },
          {
            "en": "Then comes the claim they reject: a-inna la-mab'uthuna khalqan jadida. Al-Qurtubi notes that the sentence has the form of a question while what is meant by it is al-jahd wal-inkar, flat denial and rejection, and that khalqan stands in the accusative as a verbal noun, as if to say ba'than jadidan, a new raising. He ends with a verdict: this was the utmost of denial on their part. At-Tabari spells out what new means here: a creation brought into being as we were before death, nu'adu kama budi'na, returned as we were first begun.",
            "bn": "এরপর আসে সেই দাবি, যা তারা মানতে রাজি নয়: আ-ইন্না লামাবঊসূনা খালকান জাদীদা। কুরতুবী বলেন, বাক্যটির চেহারা প্রশ্নের, কিন্তু উদ্দেশ্য আল-জাহদ ওয়াল-ইনকার, সোজা অস্বীকার আর প্রত্যাখ্যান। তিনি আরও বলেন, খালকান শব্দটি মাসদার হিসেবে যবরযুক্ত, যেন বলা হচ্ছে বা'সান জাদীদান, এক নতুন উত্থান। শেষে তাঁর মন্তব্য: এ ছিল তাদের অস্বীকারের চূড়ান্ত সীমা। নতুন বলতে কী বোঝায়, তাবারী তা খুলে বলেন। মৃত্যুর আগে আমরা যেমন ছিলাম, তেমন করে নতুনভাবে গড়া সৃষ্টি, নুআদু কামা বুদি'না: শুরুতে যেমন বানানো হয়েছিল, তেমন করেই ফিরিয়ে আনা।"
          },
          {
            "en": "Ibn Kathir, in the Arabic, frames the same words as the speech of those who held the return to be far-fetched, voiced as istifham inkar, a question of denial. His gloss on khalqan jadidan states the scale of what they thought impossible: after we have decayed and become 'adaman la yudhkar, a nothing not worth mentioning. The abridged English renders it as after we have disintegrated and become nothing, and have been forgotten. That is the picture they held, a person gone so completely that nothing seems left to raise.",
            "bn": "ইবন কাসীর আরবি তাফসীরে একই কথাকে দেখান তাদের বক্তব্য হিসেবে, যারা পুনরুত্থানকে বহু দূরের ব্যাপার মনে করত। কথাটা তারা বলেছিল ইস্তিফহামু ইনকার, অর্থাৎ অস্বীকারের প্রশ্ন হিসেবে। খালকান জাদীদান-এর ব্যাখ্যায় তিনি দেখান, তারা কতটা অসম্ভব জিনিস কল্পনা করছিল: আমরা ক্ষয়ে গিয়ে হয়ে যাব আদামান লা ইউযকার, এমন শূন্য যার উল্লেখেরও যোগ্যতা নেই। সংক্ষিপ্ত ইংরেজি সংস্করণ বলে: আমরা বিলীন হয়ে কিছুই না হয়ে যাব, সবাই আমাদের ভুলে যাবে। ওদের মনের ছবি এটাই। মানুষ এমনভাবে হারিয়ে গেছে যে ওঠানোর মতো কিছুই আর বাকি নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Their Reasoning Broke",
          "bn": "যেখানে ওদের যুক্তি ভাঙল"
        },
        "p": [
          {
            "en": "As-Sa'di calls their words takdhib and istib'ad, a denial and a reckoning that the thing is too remote, and glosses their question as: that will not happen, it is impossible, as they claimed. Then he names the error. They were utterly ignorant, he writes, for they belied Allah's messengers, rejected His signs, and qasu, measured, the power of the Creator of the heavens and the earth by their own weak and incapable power. Seeing that raising the dead was beyond them, they made Allah's power the same as theirs.",
            "bn": "সা'দী তাদের কথাকে বলেন তাকযীব আর ইস্তিবআদ: মিথ্যা বলে উড়িয়ে দেওয়া, আর ব্যাপারটাকে বহু দূরের মনে করা। তাদের প্রশ্নের অর্থ তিনি করেন এভাবে: এমন হবে না, তাদের ধারণায় এটা অসম্ভব। তারপর তিনি ভুলটা চিহ্নিত করেন। তারা চরম অজ্ঞতায় পড়েছিল। আল্লাহর রাসূলদের তারা মিথ্যাবাদী বলেছে, তাঁর আয়াত অস্বীকার করেছে। আর আসমান-যমীনের স্রষ্টার ক্ষমতাকে কাসূ, অর্থাৎ মেপেছে, নিজেদের দুর্বল আর অক্ষম ক্ষমতা দিয়ে। মৃতকে জীবিত করা তাদের সাধ্যের বাইরে দেখে তারা আল্লাহর ক্ষমতাকেও তেমনই ধরে নিয়েছে।"
          },
          {
            "en": "He does not stop at the refutation. He turns in wonder to what such a mistake reveals: glory to Him who made some of His creatures, who claim to be people of intellect and understanding, an example of ignorance about the plainest and clearest of things, so that His servants may see that there is nothing but His enabling and His help, or else ruin and straying. Then he closes with the prayer of 3:8: Our Lord, let not our hearts deviate after You have guided us, and grant us mercy from Yourself.",
            "bn": "খণ্ডন করেই তিনি থেমে যান না। এমন ভুল কী দেখিয়ে দেয়, বিস্ময় নিয়ে তিনি সেদিকে ফেরেন। পবিত্র সেই সত্তা, যিনি নিজের কিছু সৃষ্টিকে, যারা নিজেদের বুদ্ধিমান আর জ্ঞানী বলে দাবি করে, সবচেয়ে স্পষ্ট আর উজ্জ্বল বিষয়ে অজ্ঞতার দৃষ্টান্ত বানিয়ে দিয়েছেন। উদ্দেশ্য, বান্দারা যেন দেখে নেয়: হয় তাঁর তাওফীক আর সাহায্য, নয়তো ধ্বংস আর পথভ্রষ্টতা, এর বাইরে আর কিছু নেই। তারপর তিনি শেষ করেন ৩:৮ আয়াতের দুআ দিয়ে: হে আমাদের রব, হিদায়াত দেওয়ার পর আমাদের অন্তরকে বাঁকা করে দিয়ো না, আর তোমার কাছ থেকে আমাদের রহমত দাও।"
          }
        ]
      },
      {
        "h": {
          "en": "The Reply That Comes Next",
          "bn": "সঙ্গে সঙ্গে এল উত্তর"
        },
        "p": [
          {
            "en": "The objection is not left hanging; the answer follows at once. At-Tabari says Allah replied by making known His power to raise them after death and to bring them into being as they were before decay, a new creation, in whatever state they might be: bones or rufat, or stones or iron, or anything else they thought too great for such a thing to happen to it. Then he quotes the command that opens 17:50: say, O Muhammad, be stones or iron, or some creation greater in your breasts.",
            "bn": "আপত্তিটা ঝুলিয়ে রাখা হয়নি, জবাব আসে সঙ্গে সঙ্গে। তাবারী বলেন, আল্লাহ তাদের জবাব দিয়েছেন নিজের ক্ষমতা চিনিয়ে দিয়ে। মৃত্যুর পর তাদের ওঠাতে, ক্ষয়ের আগে যেমন ছিল তেমন করে নতুন সৃষ্টি হিসেবে গড়তে তিনি সক্ষম, তারা যে দশাতেই থাকুক। হাড় হোক বা রুফাত, পাথর হোক বা লোহা, কিংবা এমন কিছু, যার ক্ষেত্রে এমনটা ঘটা তাদের চোখে অনেক বড় ব্যাপার। তারপর তিনি উদ্ধৃত করেন ১৭:৫০ আয়াতের শুরুর নির্দেশ: হে মুহাম্মাদ, বলো, তোমরা পাথর হয়ে যাও বা লোহা, কিংবা এমন কোনো সৃষ্টি, যা তোমাদের মনে আরও বড়।"
          },
          {
            "en": "Ibn Kathir, in the abridged English, adds that stones and iron are harder to restore than bones and fragments, and carries the exchange to its centre in 17:51: who will bring us back? Say: He who created you the first time. In the Arabic he sets beside our verse two passages that make the same move. In 79:10 to 79:12 the deniers ask about being returned after they are crumbling bones, and in 36:78 and 36:79 the one who asks who will give life to rotten bones is told: He who produced them the first time.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ যোগ করে, হাড় আর টুকরোর চেয়ে পাথর আর লোহাকে ফিরিয়ে আনা আরও কঠিন। তারপর আলাপটা পৌঁছে যায় ১৭:৫১ আয়াতের মূল কথায়: কে আমাদের ফিরিয়ে আনবে? বলো, তিনিই, যিনি তোমাদের প্রথমবার সৃষ্টি করেছেন। আরবি তাফসীরে তিনি এ আয়াতের পাশে রাখেন আরও দুটি জায়গা, যেখানে একই যুক্তি চলে। ৭৯:১০ থেকে ৭৯:১২ আয়াতে অস্বীকারকারীরা জানতে চায়, পচা হাড় হয়ে যাওয়ার পরও কি তাদের ফেরানো হবে। আর ৩৬:৭৮ ও ৩৬:৭৯ আয়াতে যে জিজ্ঞেস করে পচে যাওয়া হাড়কে কে জীবিত করবে, তাকে বলা হয়: যিনি প্রথমবার সেগুলো বানিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Said Twice in One Surah",
          "bn": "এক সূরায় দুবার"
        },
        "p": [
          {
            "en": "The same words return near the surah's end. At 17:98, after 17:97 has described how the deniers will be gathered, the Qur'an says: that is their recompense, because they disbelieved in Our signs and said, when we are bones and crumbled fragments, will we really be raised as a new creation? From wa-qalu to jadida the wording matches this verse exactly. What 17:49 reports as their objection, 17:98 names as one reason for their recompense, so the surah itself shows where the sentence leads.",
            "bn": "সূরার শেষের দিকে একই কথা আবার ফিরে আসে। ১৭:৯৭ আয়াতে অস্বীকারকারীদের কীভাবে সমবেত করা হবে তার বর্ণনা, তারপর ১৭:৯৮ আয়াতে কুরআন বলে: এ-ই তাদের প্রতিফল, কারণ তারা আমার আয়াত অস্বীকার করেছিল আর বলেছিল, আমরা যখন হাড় আর চূর্ণ-বিচূর্ণ টুকরো হয়ে যাব, তখনো কি সত্যিই নতুন সৃষ্টি হয়ে উত্থিত হব? ওয়া কালূ থেকে জাদীদা পর্যন্ত শব্দগুলো হুবহু এ আয়াতের মতো। ১৭:৪৯ যে কথাকে তাদের আপত্তি হিসেবে তুলে ধরে, ১৭:৯৮ সেটাকেই তাদের প্রতিফলের একটি কারণ বলে চিহ্নিত করে। কথাটা শেষে কোথায় গিয়ে দাঁড়ায়, সূরা নিজেই তা দেখিয়ে দেয়।"
          },
          {
            "en": "Elsewhere a related sentence is spoken in different words. At 23:82, 37:16 and 56:47 the deniers say: when we have died and become dust and bones, are we to be raised? Those verses name death first, then turab, then bones. This verse names no death at all. It puts the bones first and rufat after them, and it adds what those three do not: khalqan jadida, as a new creation. Here the question presses less on the fact of dying than on the remade person they cannot picture.",
            "bn": "অন্য জায়গায় কাছাকাছি একটা কথা এসেছে ভিন্ন শব্দে। ২৩:৮২, ৩৭:১৬ ও ৫৬:৪৭ আয়াতে অস্বীকারকারীরা বলে: আমরা যখন মরে যাব আর মাটি ও হাড় হয়ে যাব, তখনো কি আমাদের ওঠানো হবে? ওই আয়াতগুলোতে আগে মৃত্যু, তারপর তুরাব বা মাটি, তারপর হাড়। এ আয়াতে মৃত্যুর উল্লেখই নেই। এখানে হাড় আগে, রুফাত পরে। আর এখানে এমন একটা কথা যোগ হয়েছে, যা ওই তিনটি আয়াতে নেই: খালকান জাদীদা, নতুন সৃষ্টি হয়ে। প্রশ্নটার জোর তাই মরে যাওয়ার ঘটনায় যতটা, তার চেয়ে বেশি নতুন করে গড়া সেই মানুষের ওপর, যাকে তারা কল্পনাই করতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Bone the Earth Leaves",
          "bn": "যে হাড় মাটি খায় না"
        },
        "p": [
          {
            "en": "One narration speaks to the very picture the deniers painted. Sahih Muslim 2955b gives this wording: Abu Huraira reported Allah's Messenger (ﷺ) as saying: The earth would consume all of the son of Adam except his tailbone. From it he was created, and from it he will be recreated (on the Day of Resurrection). Its place in Muslim's Sahih is the collector's own judgement of its soundness, and that is the grading this article reports. No other wording of the report is mixed into it here.",
            "bn": "একটি হাদীস ঠিক সেই ছবির কথাই বলে, যা অস্বীকারকারীরা এঁকেছিল। সহীহ মুসলিম ২৯৫৫খ-এ বর্ণনাটি এভাবে এসেছে: আবু হুরাইরা (রাঃ) বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: আদম সন্তানের সবটুকুই মাটি খেয়ে ফেলবে, শুধু তার মেরুদণ্ডের শেষ প্রান্তের হাড়টুকু ছাড়া। তা থেকেই তাকে সৃষ্টি করা হয়েছে, আর তা থেকেই (কিয়ামতের দিন) তাকে আবার গড়া হবে। ইমাম মুসলিম হাদীসটিকে তাঁর সহীহ গ্রন্থে স্থান দিয়েছেন, এটাই সংকলকের নিজের বিচারে এর বিশুদ্ধতার স্বীকৃতি। এ প্রবন্ধ সেই মানই উল্লেখ করে। অন্য কোনো বর্ণনার শব্দ এর সঙ্গে মেশানো হয়নি।"
          },
          {
            "en": "Two cautions belong beside it. None of the commentaries fetched for this verse attaches the narration to it; it is a general report about the raising, placed here because it speaks of the same bones. And the article reports only what the narration says, without reading anything into it beyond its words. Its weight lies in its last line. The deniers asked how the crumbled could come back. The narration speaks of a person created from something and built again from it, which is the argument 17:51 makes in its own words.",
            "bn": "এর পাশে দুটি সতর্কতা দরকার। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই হাদীসটিকে এ আয়াতের সঙ্গে যুক্ত করেনি। এটা পুনরুত্থান নিয়ে একটি সাধারণ বর্ণনা, এখানে আনা হয়েছে কারণ এ-ও একই হাড়ের কথা বলে। আর হাদীসের শব্দ যা বলে, প্রবন্ধ শুধু ততটুকুই বলে, তার বাইরে কিছু চাপিয়ে দেয় না। হাদীসের আসল ভার তার শেষ বাক্যে। অস্বীকারকারীরা জানতে চেয়েছিল, গুঁড়িয়ে যাওয়া জিনিস কীভাবে ফিরে আসবে। হাদীস বলে, মানুষকে যা থেকে সৃষ্টি করা হয়েছে, তা থেকেই আবার গড়া হবে। ১৭:৫১ আয়াত নিজের ভাষায় ঠিক এই যুক্তিটাই দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Living Toward the Return",
          "bn": "ফেরার দিকে মুখ করে বাঁচা"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse quotes what particular deniers said in Makkah, and the Qur'an's answer follows it at once. It describes what the text describes and licenses nothing against any living person or community. It does not make anyone who doubts the return, or who asks honestly how it could happen, a target for contempt or harm. The reply it models is an argument from creation, given in words, and 17:54 soon reminds the Prophet ﷺ that he was not sent over them as a keeper of their affairs.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি মক্কার নির্দিষ্ট কিছু অস্বীকারকারীর কথা উদ্ধৃত করে, আর কুরআনের জবাব আসে ঠিক তার পরেই। আয়াত শুধু ততটুকুই বর্ণনা করে, যতটুকু তার শব্দে আছে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। পুনরুত্থান নিয়ে যার সন্দেহ আছে, কিংবা যে আন্তরিকভাবে জানতে চায় এটা কীভাবে সম্ভব, তাকে অবজ্ঞা বা ক্ষতির নিশানা বানানোর সুযোগও এখানে নেই। আয়াত যে জবাব শেখায় তা সৃষ্টির যুক্তি, কথায় দেওয়া। আর একটু পরেই ১৭:৫৪ আয়াত নবী ﷺ-কে মনে করিয়ে দেয়, তাঁকে তাদের কাজকর্মের দায়িত্বশীল করে পাঠানো হয়নি।"
          },
          {
            "en": "For the believer the verse is a mirror before it is anything else. It is possible to affirm the raising with the tongue and still live as if bones and dust were the last word: to put off repentance as though time had no end, to wrong someone quietly as though no account would ever be opened, to treat this life as the whole of the story. As-Sa'di's closing prayer fits that danger. A heart that has been guided asks to be kept steady, because guidance held is a gift and not a possession.",
            "bn": "মুমিনের জন্য আয়াতটি সবার আগে একটা আয়না। মুখে পুনরুত্থান মেনে নিয়েও এমনভাবে বাঁচা সম্ভব, যেন হাড় আর ধুলোই শেষ কথা। যেন সময়ের কোনো শেষ নেই, তাই তওবা পিছিয়ে দেওয়া যায়। যেন হিসাবের খাতা কখনো খোলা হবে না, তাই চুপিচুপি কারও হক নষ্ট করা যায়। যেন এ দুনিয়ার জীবনটাই পুরো গল্প। সা'দীর শেষের দুআ ঠিক এই বিপদের কথাই মনে করায়। হিদায়াত পাওয়া অন্তর অবিচল থাকার জন্য দুআ করে, কারণ ধরে রাখা হিদায়াত আল্লাহর দান, নিজের অর্জিত সম্পদ নয়।"
          },
          {
            "en": "Certainty of return changes the weight of an ordinary day. If every person will stand again as a new creation, whole and answerable, then today's words and deeds are not lost when they pass; they are waiting. The body the deniers reduced to crumbs will be raised by the One who made it the first time, and the person raised will meet what that body did. To believe that the question in 17:49 has an answer is to live now as someone who expects to meet that answer.",
            "bn": "ফিরে যাওয়ার নিশ্চয়তা একটা সাধারণ দিনের ওজনও বদলে দেয়। প্রত্যেক মানুষ যদি নতুন সৃষ্টি হয়ে আবার দাঁড়ায়, পূর্ণ দেহে, জবাবদিহির দায় নিয়ে, তবে আজকের কথা আর কাজ পার হয়ে গেলেই হারিয়ে যায় না। সেগুলো অপেক্ষা করে থাকে। অস্বীকারকারীরা যে দেহকে গুঁড়ো বলে উড়িয়ে দিয়েছিল, তাকে আবার ওঠাবেন সেই সত্তা, যিনি প্রথমবার তাকে বানিয়েছিলেন। আর যে মানুষকে ওঠানো হবে, সে মুখোমুখি হবে সেই দেহের করা সব কিছুর। ১৭:৪৯-এর প্রশ্নের জবাব আছে, এ কথা বিশ্বাস করার মানে আজই এমনভাবে বাঁচা, যেন সেই জবাবের মুখোমুখি হওয়ার অপেক্ষায় আছি।"
          }
        ]
      }
    ]
  },
  "17:53": {
    "sections": [
      {
        "h": {
          "en": "Spoken to His Servants",
          "bn": "তাঁর বান্দাদের উদ্দেশে"
        },
        "p": [
          {
            "en": "The verse opens with Allah speaking through His Prophet ﷺ about a group He calls His own: wa-qul li-ʿibādī, \"and tell My servants.\" The verses just before had quoted the mockers of Makkah — the ones who called the Prophet ﷺ a bewitched man (17:47) and sneered at the very idea of resurrection (17:49). Against that noise, Allah turns to the people who believe and gives them a single instruction about how they are to speak. He does not hand them a sharper answer. He tells them to say the word that is best.",
            "bn": "আয়াতের শুরুতে আল্লাহ তাঁর নবী ﷺ-এর মাধ্যমে কথা বলছেন এমন একদল মানুষ সম্পর্কে, যাদের তিনি নিজের বলে ডাকেন: ওয়া কুল লিইবাদী, ‘আমার বান্দাদের বলে দাও।’ ঠিক আগের আয়াতগুলোয় মক্কার বিদ্রূপকারীদের কথা এসেছে। তারা নবী ﷺ-কে বলত যাদুগ্রস্ত লোক (১৭:৪৭), আর পুনরুত্থানের কথাকেই উপহাস করত (১৭:৪৯)। সেই হইচইয়ের মাঝে আল্লাহ ফেরেন ঈমানদারদের দিকে, আর কথা বলার ধরন নিয়ে তাদের একটিই নির্দেশ দেন। তিনি তাদের হাতে আরও ধারালো জবাব তুলে দেন না। তিনি বলেন, সবচেয়ে সুন্দর কথাটা বলো।"
          },
          {
            "en": "That He calls them ʿibādī, My servants, is itself part of the lesson. As-Saʿdi reads the whole command as a mark of Allah's gentleness toward His servants: He is directing them to the finest character, the finest deeds and the finest words — the very things, as-Saʿdi says, that earn happiness in this world and the next. The instruction is not a restraint fastened on them from outside. It is a gift handed to people He has already claimed as His own, and the shape of the gift is a better way of speaking.",
            "bn": "তিনি যে তাদের ‘আমার বান্দা’ বলে ডাকেন, সেটাও শিক্ষার একটা অংশ। সা'দী গোটা নির্দেশটিকেই দেখেন বান্দাদের প্রতি আল্লাহর কোমলতার চিহ্ন হিসেবে। তিনি তাদের পথ দেখাচ্ছেন সবচেয়ে সুন্দর চরিত্র, সবচেয়ে সুন্দর আমল আর সবচেয়ে সুন্দর কথার দিকে। সা'দী বলেন, এই জিনিসগুলোই দুনিয়া ও আখিরাতে সুখ এনে দেয়। এ নির্দেশ বাইরে থেকে চাপিয়ে দেওয়া কোনো বাঁধন নয়। এ যেন এক উপহার, যাদের তিনি আগেই নিজের বলে নিয়েছেন তাদের হাতে তুলে দেওয়া, আর সেই উপহারের রূপ হলো কথা বলার এক সুন্দরতর ঢং।"
          }
        ]
      },
      {
        "h": {
          "en": "The Word That Is Best",
          "bn": "যে কথা সবচেয়ে সুন্দর"
        },
        "p": [
          {
            "en": "The phrase is spare: allatī hiya aḥsan, \"that which is best.\" At-Tabari fills in the noun it leaves out — Allah tells the Prophet ﷺ to instruct His servants that they should say to one another the best of speech and address. He quotes al-Hasan al-Basri on what that looks like in practice: a man does not answer like with like; where he was insulted, he says instead, \"May Allah have mercy on you, may Allah forgive you.\" The best word, on this reading, is not the equal-and-opposite word. It is the one that refuses to trade.",
            "bn": "শব্দগুচ্ছটি খুবই সংক্ষিপ্ত: আল্লাতী হিয়া আহসান, ‘যা সবচেয়ে উত্তম।’ এখানে যে বিশেষ্যটি উহ্য, তাবারী তা পূরণ করে দেন। আল্লাহ নবী ﷺ-কে বলছেন তাঁর বান্দাদের এই নির্দেশ দিতে যে, তারা যেন একে অপরকে সবচেয়ে সুন্দর কথা বলে, সবচেয়ে সুন্দরভাবে সম্বোধন করে। বাস্তবে এর চেহারা কেমন, তা বোঝাতে তিনি হাসান বসরীর কথা আনেন: মানুষটি জবাবে একই রকম কথা ফিরিয়ে দেয় না। যেখানে তাকে গালি দেওয়া হয়েছে, সেখানে সে বরং বলে, ‘আল্লাহ আপনার প্রতি রহম করুন, আল্লাহ আপনাকে মাফ করুন।’ এই ব্যাখ্যায় সবচেয়ে সুন্দর কথা মানে সমান ওজনের পাল্টা কথা নয়। এ সেই কথা, যা পাল্টাপাল্টির খেলায় নামতেই রাজি নয়।"
          },
          {
            "en": "As-Saʿdi widens the frame. For him, \"that which is best\" reaches every kind of speech that draws a person nearer to Allah: recitation, remembrance, teaching, enjoining good and forbidding wrong, and gentle, kindly words to people of every rank and station. He adds a rule for the borderline case — when the choice lies between two good things and both cannot be said, prefer the better of the two. Good speech, he writes, calls to every beautiful trait and righteous deed; for whoever masters his tongue has, in effect, mastered his whole affair.",
            "bn": "সা'দী পরিসরটা আরও বড় করেন। তাঁর কাছে ‘যা সবচেয়ে উত্তম’ বলতে বোঝায় এমন সব কথা, যা মানুষকে আল্লাহর কাছে নিয়ে যায়: তিলাওয়াত, জিকির, ইলম শেখানো, সৎকাজের আদেশ ও অসৎকাজে নিষেধ, আর ছোট-বড় সব মানুষের সঙ্গে নরম, কোমল কথা। দোটানার ক্ষেত্রের জন্য তিনি একটা নিয়মও দেন: দুটি ভালো কথার মধ্যে একটি বেছে নিতে হলে, আর দুটো একসঙ্গে বলা না গেলে, যেটা বেশি ভালো সেটাই বলবে। সা'দী লেখেন, সুন্দর কথা প্রতিটি সুন্দর গুণ আর নেক আমলের দিকে ডাকে; কারণ যে নিজের জিভ বশে আনে, সে যেন নিজের সব কাজই বশে আনে।"
          },
          {
            "en": "Al-Baghawi gathers still more of the range. Some, he reports, took \"that which is best\" to mean the best trait of character; others took \"the best\" to be the word of sincerity itself, lā ilāha illā Allāh — the finest word a tongue can form. Al-Qurtubi records a reading in which the address is to people who admit that Allah created them yet still worship idols: let them say the best word, the word of oneness and the acknowledgment of prophethood. The single open phrase turns out to hold a whole scale of good speech.",
            "bn": "বাগাভী এই পরিসরের আরও দিক জড়ো করেন। তিনি জানান, কেউ কেউ ‘যা সবচেয়ে উত্তম’ বলতে বুঝেছেন সবচেয়ে সুন্দর চারিত্রিক গুণ; আবার কেউ ‘সবচেয়ে উত্তম’ বলতে বুঝেছেন খাঁটি তাওহিদের বাক্যটিকেই, লা ইলাহা ইল্লাল্লাহ, জিভে উচ্চারিত সবচেয়ে সুন্দর কথা। কুরতুবী এমন এক ব্যাখ্যাও আনেন, যেখানে সম্বোধনটি সেই লোকদের প্রতি, যারা স্বীকার করে আল্লাহ তাদের সৃষ্টি করেছেন, অথচ মূর্তির পূজা করে চলে: তারা যেন সবচেয়ে সুন্দর কথাটা বলে, অর্থাৎ তাওহিদের কথা আর নবুয়তের স্বীকৃতি। এভাবে একটিমাত্র খোলা শব্দগুচ্ছের ভেতরেই ধরা পড়ে সুন্দর কথার গোটা এক বিস্তার।"
          }
        ]
      },
      {
        "h": {
          "en": "Best With Whom",
          "bn": "সুন্দর কথা কার সাথে"
        },
        "p": [
          {
            "en": "The commentators divide over whom this best speech is owed to, and the split is worth keeping as a split. Al-Baghawi, citing al-Kalbi, reports that the mushrikīn were harming the Muslims, who complained to the Prophet ﷺ; the verse then told the believers to say to the disbelievers \"that which is best\" and not to repay their folly in kind. On this reading, the command governs how a believer speaks to an opponent — the case of daʿwah, of the argument with someone who rejects the message and provokes.",
            "bn": "এই সুন্দর কথা কার প্রাপ্য, তা নিয়ে তাফসীরকারেরা ভাগ হয়ে যান, আর মতভেদটাকে মতভেদ হিসেবেই রাখা ভালো। বাগাভী কালবীর সূত্রে জানান, মুশরিকরা মুসলিমদের কষ্ট দিচ্ছিল, আর মুসলিমরা তা নবী ﷺ-এর কাছে নালিশ করে। তখন আয়াতটি মুমিনদের বলে কাফিরদের সাথে ‘যা সবচেয়ে উত্তম’ তা-ই বলতে, তাদের মূর্খতার বদলা একই রকমে না দিতে। এ ব্যাখ্যায় নির্দেশটি ঠিক করে দেয় একজন মুমিন প্রতিপক্ষের সাথে কীভাবে কথা বলবে। এ হলো দাওয়াতের প্রসঙ্গ, যে বার্তা প্রত্যাখ্যান করে আর উসকে দেয় তার সাথে বাদানুবাদের প্রসঙ্গ।"
          },
          {
            "en": "Al-Qurtubi records that reading and several like it, including one that ties the verse to disputing the idolaters about tawhid — as in the warning of 6:108 not to insult the gods they call upon, lest they insult Allah in return out of ignorance. But al-Qurtubi then names a second group who held that the verse addresses the believers among themselves in particular: good manners, softened speech, a lowered wing, and the casting-off of Satan's promptings. He cites the Prophet's words ﷺ, \"Be, O servants of Allah, brothers,\" calls this the best of the readings, and holds the verse to be muḥkam, firm and in force.",
            "bn": "কুরতুবী এই ব্যাখ্যা আর এর মতো আরও কয়েকটি লিপিবদ্ধ করেন, যার একটি আয়াতটিকে জুড়ে দেয় তাওহিদ নিয়ে মূর্তিপূজকদের সাথে বিতর্কের সাথে। যেমন ৬:১০৮ আয়াতে সতর্ক করা হয়েছে, তারা আল্লাহ ছাড়া যাদের ডাকে তাদের যেন গালি দেওয়া না হয়, নইলে তারা না জেনে পাল্টা আল্লাহকে গালি দেবে। তবে কুরতুবী এরপর দ্বিতীয় একটি দলের নাম করেন, যারা মনে করতেন আয়াতটি বিশেষভাবে মুমিনদের নিজেদের মধ্যেকার আচরণ নিয়ে: সুন্দর আদব, নরম কথা, বিনয়ে নুয়ে থাকা, আর শয়তানের কুমন্ত্রণা ঝেড়ে ফেলা। তিনি নবী ﷺ-এর কথা আনেন, ‘হে আল্লাহর বান্দারা, তোমরা ভাই ভাই হয়ে যাও।’ এই ব্যাখ্যাকেই তিনি সবচেয়ে ভালো বলেন, আর আয়াতটিকে ধরেন মুহকাম, দৃঢ় ও বলবৎ।"
          },
          {
            "en": "Held side by side, the two readings do not cancel — they widen the verse. If it governs speech to an opponent, it disciplines how the message is carried to those who reject it. If it governs speech among believers, it guards the community from turning inward on itself. Al-Qurtubi's own choice was the second, yet nothing in the first is thereby lost. A believer stands to answer for both the word he sends outward and the word he sends to his brother, and the verse, read either way, asks for the better one.",
            "bn": "দুটি ব্যাখ্যা পাশাপাশি রাখলে একটি অন্যটিকে বাতিল করে না, বরং আয়াতটিকে চওড়া করে। এটি যদি প্রতিপক্ষের সাথে কথার নিয়ম হয়, তবে যারা বার্তা প্রত্যাখ্যান করে তাদের কাছে বার্তা পৌঁছানোর ধরনটাকে এটি শৃঙ্খলায় বাঁধে। আর এটি যদি মুমিনদের নিজেদের মধ্যেকার কথার নিয়ম হয়, তবে এটি সমাজকে নিজের ভেতরেই ভেঙে পড়া থেকে রক্ষা করে। কুরতুবীর নিজের পছন্দ ছিল দ্বিতীয়টি, তবু প্রথমটির কিছুই এতে হারায় না। বান্দাকে জবাব দিতে হবে বাইরে পাঠানো কথার জন্যও, ভাইয়ের কাছে পাঠানো কথার জন্যও। আয়াতটি যেভাবেই পড়া হোক, উত্তম কথাটাই চায়।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Verse Came Down",
          "bn": "আয়াতটি নাজিলের প্রেক্ষাপট"
        },
        "p": [
          {
            "en": "Several occasions of revelation are reported, and they do not agree. Al-Qurtubi relates — on the authority of ath-Thaʿlabi, al-Mawardi, Ibn ʿAtiyya and al-Wahidi — that the verse came down about ʿUmar ibn al-Khattab (RA): an Arab man insulted him, ʿUmar answered in kind and meant to kill him, and it nearly kindled a fitna, so Allah revealed these words. Ma'arif al-Qur'an carries the same account from al-Qurtubi. A different report, from al-Kalbi, sets the verse at the moment the Muslims asked leave to fight and were told the command to fight had not yet come.",
            "bn": "নাজিলের কয়েকটি প্রেক্ষাপট বর্ণিত হয়েছে, আর সেগুলো একমত নয়। কুরতুবী সালাবী, মাওয়ারদী, ইবন আতিয়্যা ও ওয়াহিদীর সূত্রে বর্ণনা করেন যে, আয়াতটি নাজিল হয়েছিল উমার ইবনুল খাত্তাব (রাঃ)-কে নিয়ে। এক আরব লোক তাঁকে গালি দেয়, উমার একই রকমে জবাব দেন আর তাকে মেরে ফেলতে চান, যা প্রায় এক ফিতনা বাধিয়ে দিচ্ছিল। তখন আল্লাহ এই কথাগুলো নাজিল করেন। মাআরিফুল কুরআন কুরতুবীর সূত্রে একই ঘটনা আনে। ভিন্ন একটি বর্ণনা, কালবীর সূত্রে, আয়াতটিকে বসায় সেই মুহূর্তে যখন মুসলিমরা যুদ্ধের অনুমতি চেয়েছিল আর তাদের বলা হয়েছিল যুদ্ধের নির্দেশ এখনো আসেনি।"
          },
          {
            "en": "Attached to that second report is a view the texts carry but do not settle. Al-Baghawi, quoting al-Hasan's gloss \"say to him, may Allah guide you,\" adds that \"this was before they were commanded to jihad and fighting,\" and al-Qurtubi preserves the same note. Read as those transmitters read it, the gentle-speech command belonged to a season before fighting the mushrikīn was permitted. It is reported here as their reading, not asserted as the verse's ruling — and al-Qurtubi's own preference, as we saw, was that the verse is firm and speaks to the believers with one another.",
            "bn": "সেই দ্বিতীয় বর্ণনার সাথে জড়ানো আছে এমন এক অভিমত, যা তাফসীরের পাঠ বহন করে কিন্তু চূড়ান্ত করে না। বাগাভী হাসানের ব্যাখ্যা ‘তাকে বলো, আল্লাহ তোমাকে হেদায়েত দিন’ উদ্ধৃত করে জুড়ে দেন, ‘এটা ছিল জিহাদ ও যুদ্ধের নির্দেশ আসার আগের কথা,’ আর কুরতুবীও একই মন্তব্য রেখে দেন। সেই বর্ণনাকারীরা যেভাবে পড়েছেন, সেভাবে দেখলে নরম কথার নির্দেশটি ছিল মুশরিকদের সাথে যুদ্ধের অনুমতির আগের এক সময়ের। এটি এখানে তাঁদের পাঠ হিসেবে বর্ণিত, আয়াতের বিধান হিসেবে দাবি করা নয়। আর কুরতুবীর নিজের পছন্দ, আগেই দেখেছি, ছিল এই যে আয়াতটি দৃঢ় এবং মুমিনদের নিজেদের মধ্যেকার কথা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Foothold in a Quarrel",
          "bn": "ঝগড়ায় শয়তানের পা রাখার ঠাঁই"
        },
        "p": [
          {
            "en": "Then the reason: inna ash-shaytāna yanzaghu baynahum, \"indeed Satan sows discord among them.\" At-Tabari glosses the verb plainly — Satan spoils their dealings with each other, stirring evil up between them. Al-Muyassar spells out what he casts among them: enmity, corruption and quarrelling. The link the verse draws is exact and unsentimental. Harsh speech is not merely unpleasant; it is the seam Satan works at, the point where he pries a conversation apart before the speakers have even noticed the gap opening.",
            "bn": "এরপর কারণটি: ইন্নাশ শাইতানা ইয়ানযাগু বাইনাহুম, ‘নিশ্চয় শয়তান তাদের মাঝে বিভেদ সৃষ্টি করে।’ তাবারী ক্রিয়াটির সোজা অর্থ দেন। শয়তান একে অপরের সাথে তাদের লেনদেন নষ্ট করে দেয়, তাদের মাঝে মন্দকে উসকে তোলে। মুয়াসসার খুলে বলেন সে তাদের মাঝে কী ছড়ায়: দুশমনি, ফাসাদ আর ঝগড়া। আয়াত যে যোগসূত্রটি টানে তা নিখুঁত ও আবেগহীন। কড়া কথা কেবল অপ্রীতিকর নয়, এ হলো সেই সেলাই-রেখা যেখানে শয়তান কাজ করে। বক্তারা ফাঁকটা খুলে যাওয়া টেরও পাওয়ার আগে সে সেখান থেকেই কথাটাকে টেনে ছিঁড়ে ফেলে।"
          },
          {
            "en": "Ibn Kathir traces the sequence. Allah commands the believers to say the best word, he writes, because if they do not, Satan sows discord among them — and the speech \"leads out into action,\" so that evil, dispute and fighting break out. Ma'arif al-Qur'an gives the same mechanism a sharper image: harsh words at the moment of disagreement are a trap door through which Satan pushes people down into mutual strife and disorder. The bad word is not the whole of the harm. It is where the fall begins.",
            "bn": "ইবন কাসীর ধাপগুলো খুলে দেখান। তিনি লেখেন, আল্লাহ মুমিনদের সবচেয়ে সুন্দর কথা বলতে আদেশ করেন, কারণ তা না বললে শয়তান তাদের মাঝে বিভেদ ঢুকিয়ে দেয়। তারপর কথা ‘গড়ায় কাজে’, আর তখন মন্দ, বিবাদ আর মারামারি বেধে যায়। মাআরিফুল কুরআন একই ব্যাপারটা আরও ধারালো ছবিতে বোঝায়: মতভেদের মুহূর্তে কড়া কথা যেন মেঝের এক চোরা দরজা, যেটা দিয়ে শয়তান মানুষকে ঠেলে ফেলে দেয় পরস্পরের ঝগড়া আর বিশৃঙ্খলার গর্তে। খারাপ কথাটাই পুরো ক্ষতি নয়। পতনটা শুরু হয় ওখান থেকেই।"
          },
          {
            "en": "The pronoun matters here. \"Among them,\" baynahum, means among the very servants just addressed; the discord Satan seeks is not out in the wide world but between people who might otherwise have stood as allies. That is why the cure is placed inside their own speech and nowhere else. Close the seam with a kind word and there is nothing for him to pry at; leave it open with a cutting word, and the verse says plainly who it is that steps through the gap.",
            "bn": "এখানে সর্বনামটি গুরুত্বপূর্ণ। ‘তাদের মাঝে,’ বাইনাহুম, মানে ঠিক যে বান্দাদের এইমাত্র সম্বোধন করা হলো তাদের মাঝেই। শয়তান যে বিভেদ খোঁজে তা দূরের বিশাল দুনিয়ায় নয়, বরং এমন মানুষদের মাঝে যারা নইলে পরস্পরের সঙ্গী হয়ে দাঁড়াতে পারত। এ কারণেই এর প্রতিকার রাখা হয়েছে তাদের নিজেদের কথার ভেতরেই, আর কোথাও নয়। নরম কথায় সেলাই বন্ধ করে দিলে শয়তানের টানার মতো কিছু থাকে না। কড়া কথায় খোলা রাখলে আয়াত সাফ বলে দেয়, ফাঁক দিয়ে কে ঢোকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Weapon and a Whisper",
          "bn": "অস্ত্র আর কুমন্ত্রণা"
        },
        "p": [
          {
            "en": "Ibn Kathir illustrates how small the opening can be. He brings, under this very verse, the report of Abu Hurayrah (RA) that the Prophet ﷺ said nobody should point a weapon at his brother, \"for he does not know — perhaps Satan will make it slip in his hand, and he falls into a pit of the Fire.\" Ibn Kathir records it from Imam Ahmad and notes that al-Bukhari and Muslim both narrated it through ʿAbdur-Razzaq; it is a sound, agreed-upon report. The wording given here is that of Sahih al-Bukhari.",
            "bn": "ফাঁকটা যে কত ছোট হতে পারে, ইবন কাসীর তা দেখিয়েছেন। ঠিক এই আয়াতের ব্যাখ্যায় তিনি আবু হুরায়রা (রাঃ)-এর বর্ণনাটি এনেছেন: নবী ﷺ বলেছেন, কেউ যেন তার ভাইয়ের দিকে অস্ত্র তাক না করে, ‘কারণ সে জানে না, হয়তো শয়তান তার হাত থেকে ওটা ফসকে দেবে, আর সে জাহান্নামের এক গর্তে গিয়ে পড়বে।’ ইবন কাসীর এটি ইমাম আহমাদের সূত্রে এনেছেন, আর জানিয়েছেন যে বুখারী ও মুসলিম দুজনেই আবদুর রাযযাকের সূত্রে এটি বর্ণনা করেছেন। বর্ণনাটি সহীহ, মুত্তাফাকুন আলাইহি। এখানে সহীহ বুখারীর শব্দই দেওয়া হলো।"
          },
          {
            "en": "The gesture in the hadith is not even speech — it is a raised weapon between two people who may only be playing. Yet the same enemy the verse named is at work: he needs only a hand already lifted and a temper already warm, and he turns a motion into a wound. If a pointed blade is that dangerous, the pointed word — which is what the verse is actually about — asks for at least the same care. Both hand Satan the very foothold the verse warned would let him in.",
            "bn": "হাদিসে যে কাজটার কথা, সেটা তো কথাও নয়। দুজন মানুষ, হয়তো নিছক খেলার ছলে, একজন আরেকজনের দিকে অস্ত্র তুলেছে। তবু আয়াত যে দুশমনের নাম নিয়েছে, সে-ই এখানে কাজ করছে। তার দরকার শুধু আগে থেকে ওঠানো একটা হাত আর আগে থেকে গরম হয়ে থাকা মেজাজ; তাতেই সে সামান্য এক নড়াচড়াকে জখমে পরিণত করে। তাক-করা অস্ত্র যদি এতটা বিপজ্জনক হয়, তবে তাক-করা কথা, আয়াত আসলে যার কথা বলছে, অন্তত ততটুকু সাবধানতা দাবি করে। দুটোই শয়তানের হাতে ঠিক সেই পা রাখার জায়গা তুলে দেয়, যেটা দিয়ে সে ঢুকে পড়বে বলে আয়াত সাবধান করেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Your Real Enemy",
          "bn": "আসল দুশমন কে"
        },
        "p": [
          {
            "en": "As-Saʿdi draws the cure straight from the verse. Satan, he writes, is the servants' true enemy, the adversary they ought to be fighting — so the remedy is not to obey him in the ugly speech he urges on them, but to be gentle with each other until the inciter between them is put down. The brother across the disagreement, even when Satan has stirred trouble between them, is not the target. The resolve, as-Saʿdi says, is to turn against the real enemy and to subdue the lower self through which Satan finds his way in.",
            "bn": "সা'দী চিকিৎসাটা আয়াত থেকেই বের করে আনেন। তিনি লেখেন, শয়তানই বান্দাদের আসল দুশমন; লড়াই হওয়া উচিত তার সঙ্গেই। তাই প্রতিকার হলো, সে যে কুৎসিত কথার দিকে উসকে দেয় তাতে তার কথা না শোনা, আর একে অপরের সঙ্গে নরম হওয়া, যতক্ষণ না মাঝখানে উসকানি দেওয়া শয়তান দমে যায়। মতভেদের ওপাশে দাঁড়ানো ভাইটি নিশানা নয়, শয়তান দুজনের মাঝে ঝামেলা বাধিয়ে দিলেও না। সা'দী বলেন, করণীয় হলো দৃঢ় মনে আসল দুশমনের বিরুদ্ধে ঘুরে দাঁড়ানো, আর নিজের সেই নফসকে বশে আনা, যার ভেতর দিয়ে শয়তান ঢোকার পথ পায়।"
          },
          {
            "en": "Al-Qurtubi closes with a related report. A group sat remembering Allah, and Satan came to break up their gathering but the angels held him off; so he went to people sitting nearby who were not remembering Allah, and set them against one another until they quarrelled and came to blows. The ones remembering Allah then rose to reconcile them — and at that, the report says, Satan rejoiced. Al-Qurtubi offers it as one glimpse of the enemy's work; it is related as a narration and given without a grading, so it is carried here as illustration, not as proof.",
            "bn": "কুরতুবী শেষ করেন এরই কাছাকাছি একটি বর্ণনা দিয়ে। একদল লোক বসে আল্লাহর জিকির করছিল। শয়তান এল তাদের মজলিস ভাঙতে, কিন্তু ফেরেশতারা তাকে ঠেকিয়ে দিলেন। তখন সে গেল কাছেই বসা কিছু লোকের কাছে, যারা জিকির করছিল না। সে তাদের একে অপরের বিরুদ্ধে লাগিয়ে দিল, শেষে তারা ঝগড়া করে হাতাহাতিতে জড়িয়ে পড়ল। তখন জিকিরকারীরা উঠে গেল তাদের মিটমাট করাতে, আর বর্ণনায় আছে, এতেই শয়তান খুশি হলো। কুরতুবী এটি এনেছেন দুশমনের কাজের এক ঝলক হিসেবে। এটি নিছক একটি বর্ণনা, এর মান সম্পর্কে কিছু বলা হয়নি; তাই এখানে এটি দলিল হিসেবে নয়, দৃষ্টান্ত হিসেবেই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Choosing the Kinder Word",
          "bn": "নরম কথাটাই বেছে নেওয়া"
        },
        "p": [
          {
            "en": "Put together, the verse is unusually practical. It does not ask the believer to feel differently about an opponent; it asks him to choose a different word — the better of the two that rise to the lips — and it explains what is at stake if he does not. Every commentator here, whether he read the verse as governing speech to disbelievers or speech among believers, agreed on the core instruction: the kindest true word, especially where feeling runs high and the pull to answer in kind is strongest.",
            "bn": "সব মিলিয়ে দেখলে আয়াতটি আশ্চর্য রকম বাস্তব। প্রতিপক্ষের প্রতি মনের অনুভূতি বদলাতে আয়াত মুমিনকে বলে না; বলে অন্য একটা কথা বেছে নিতে। মুখে যে দুটো কথা চলে আসে, তার মধ্যে ভালোটা। আর না বাছলে কী হারানোর আশঙ্কা, তাও বুঝিয়ে দেয়। এখানে যত তাফসীরকারের কথা এসেছে, কেউ আয়াতটিকে কাফিরদের সঙ্গে কথা বলার নিয়ম হিসেবে পড়ুন বা মুমিনদের নিজেদের মধ্যে কথার নিয়ম হিসেবে, মূল নির্দেশে সবাই একমত: সত্য কথাগুলোর মধ্যে যেটা সবচেয়ে নরম, সেটাই বলা। বিশেষ করে যখন মেজাজ চড়ে থাকে, আর পাল্টা জবাব দেওয়ার টান সবচেয়ে বেশি।"
          },
          {
            "en": "And the verse locates the enemy for us, so we do not mistake him. It is not the person disagreeing, however wrongly, but the one who profits from the disagreement. That reframing is itself a mercy: it lifts the heat off the human being in front of us and sets it where it belongs. What Allah then knows of each servant, and how He deals with them, the surah takes up in the words that follow. Here the servant is handed only his own task, and it is a small, daily one — the better word.",
            "bn": "আয়াতটি দুশমনকেও চিনিয়ে দেয়, যাতে আমরা ভুল মানুষকে দুশমন না ভাবি। যে দ্বিমত করছে, সে যত ভুলই করুক, সে দুশমন নয়; দুশমন সেই, যে এই দ্বিমত থেকে ফায়দা লোটে। এভাবে দেখতে শেখাটাই এক রহমত। সামনের মানুষটার ওপর থেকে রাগটা সরে যায়, গিয়ে পড়ে যেখানে তার পড়ার কথা। প্রত্যেক বান্দা সম্পর্কে আল্লাহ কী জানেন আর তাদের সঙ্গে তিনি কেমন আচরণ করেন, সূরাটি সে কথা বলে এর পরের অংশে। এখানে বান্দার হাতে শুধু তার নিজের কাজটুকু দেওয়া হয়েছে, আর সে কাজ ছোট, রোজকার: ভালো কথাটা বলা।"
          }
        ]
      }
    ]
  },
  "17:55": {
    "sections": [
      {
        "h": {
          "en": "Knowledge Stated Before Rank",
          "bn": "মর্যাদার আগে জ্ঞানের ঘোষণা"
        },
        "p": [
          {
            "en": "Wa-rabbuka a'lamu bi-man fi as-samawati wa-l-ard: and your Lord knows best whoever is in the heavens and the earth. One verse earlier the address was plural, rabbukum a'lamu bikum, your Lord knows you best (17:54). Now the pronoun narrows to one listener. At-Tabari reads it as spoken to the Prophet ﷺ, your Lord, O Muhammad, and al-Muyassar glosses it the same way, O Messenger. In fifteen Arabic words the verse takes three steps: a statement of knowledge, a statement of rank, and one named gift.",
            "bn": "ওয়া রাব্বুকা আ'লামু বিমান ফিস সামাওয়াতি ওয়াল আরদ: আসমান ও যমীনে যে-ই আছে, আপনার রব তাকে সবচেয়ে ভালো জানেন। এক আয়াত আগে সম্বোধন ছিল বহুবচনে, রাব্বুকুম আ'লামু বিকুম, তোমাদের রব তোমাদের সবচেয়ে ভালো জানেন (১৭:৫৪)। এখানে সম্বোধন এসে ঠেকেছে একজনে। তাবারী একে নবী ﷺ-এর প্রতি সম্বোধন হিসেবে পড়েন: হে মুহাম্মাদ, আপনার রব। মুয়াসসারও একই ব্যাখ্যা দেয়: হে রাসূল। আরবিতে পনেরোটি শব্দ, আর তাতে তিনটি ধাপ। প্রথমে জ্ঞানের কথা, তারপর মর্যাদার কথা, শেষে নাম ধরে একটি দানের উল্লেখ।"
          },
          {
            "en": "Al-Qurtubi asks why the knowledge is stated again so soon after 17:54. The repetition, he says, shows that He is their Creator and that He made them differ in their characters, their forms and their conditions, and he quotes the question, does He not know, He who created? (67:14). Then he joins the verse's two halves: the prophets too were preferred, some over others, from His knowledge of their state. The rank in the second sentence rests on the knowledge in the first.",
            "bn": "১৭:৫৪-এর এত কাছেই জ্ঞানের কথাটা আবার কেন এল, কুরতুবী সে প্রশ্ন তোলেন। তাঁর জবাব: এই পুনরাবৃত্তি দেখায় যে তিনিই তাদের স্রষ্টা, আর তিনিই তাদের স্বভাব, আকৃতি ও অবস্থায় ভিন্ন ভিন্ন করে গড়েছেন। এর পক্ষে তিনি উদ্ধৃত করেন সেই প্রশ্ন: যিনি সৃষ্টি করেছেন, তিনি কি জানবেন না? (৬৭:১৪)। তারপর আয়াতের দুই অংশকে তিনি জুড়ে দেন। নবীদেরও একজনকে অন্যজনের উপর মর্যাদা দেওয়া হয়েছে তাঁদের অবস্থা সম্পর্কে তাঁর জ্ঞান থেকেই। দ্বিতীয় বাক্যের মর্যাদা তাই দাঁড়িয়ে আছে প্রথম বাক্যের জ্ঞানের উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "No One Outside His Knowing",
          "bn": "কেউই তাঁর জ্ঞানের বাইরে নয়"
        },
        "p": [
          {
            "en": "What exactly does He know of them? Ibn Kathir answers in a phrase: their ranks in obedience and in disobedience. At-Tabari gives a longer answer. Your Lord knows those in the heavens and the earth and what sets them right, because He created them, provides for them and directs their affairs. He knows best who is fit for repentance and mercy, and who is fit for punishment. On both readings He knows people as they are, not as they present themselves.",
            "bn": "তাদের সম্পর্কে তিনি ঠিক কী জানেন? ইবন কাসীর এক কথায় উত্তর দেন: আনুগত্য ও নাফরমানিতে তাদের কার কোন স্তর। তাবারীর উত্তর আরেকটু দীর্ঘ। আসমান ও যমীনে যারা আছে, আপনার রব তাদের জানেন, আর জানেন কিসে তাদের কল্যাণ। কারণ তিনিই তাদের স্রষ্টা, তিনিই রিযিকদাতা, তিনিই তাদের সব কাজের পরিচালক। কে তওবা ও রহমতের যোগ্য আর কে শাস্তির যোগ্য, তা তিনিই সবচেয়ে ভালো জানেন। দুই ব্যাখ্যাতেই এ জ্ঞান মানুষের আসল অবস্থার জ্ঞান। মানুষ নিজেকে যেভাবে দেখায়, তার জ্ঞান নয়।"
          },
          {
            "en": "At-Tabari then lets the divine voice continue. I guide to the truth the one for whom mercy and felicity have gone before from Me, and I leave astray the one for whom wretchedness and abandonment have gone before. So let that not weigh heavily on you. That is My doing with them, he adds, just as I preferred some prophets over others. On his reading the verse is a consolation to the Prophet ﷺ over those who refuse him, and the sentence about the prophets belongs to the same argument.",
            "bn": "এরপর তাবারী আল্লাহর জবানিতেই কথাটা এগিয়ে নেন। যার জন্য আমার পক্ষ থেকে রহমত ও সৌভাগ্য আগেই নির্ধারিত হয়ে আছে, তাকে আমি সত্যের পথ দেখাই। আর যার জন্য দুর্ভাগ্য আর সাহায্য থেকে বঞ্চনা আগেই নির্ধারিত, তাকে পথহারা রাখি। কাজেই এ বিষয় যেন আপনার কাছে ভারী না ঠেকে। তিনি যোগ করেন, এ আমারই কাজ তাদের নিয়ে, যেমন আমি কতক নবীকে কতকের উপর মর্যাদা দিয়েছি। তাঁর পাঠে আয়াতটি নবী ﷺ-এর জন্য সান্ত্বনা, যারা তাঁকে প্রত্যাখ্যান করে তাদের ব্যাপারে। নবীদের নিয়ে বাক্যটিও সেই একই যুক্তির অংশ।"
          },
          {
            "en": "Al-Baghawi and as-Sa'di widen the frame. Al-Baghawi says He made them differ in their forms, characters, conditions and religions, and relays, under the words it is said, that He made the dwellers of the heavens and the earth different just as He preferred some prophets over others. As-Sa'di takes in every kind of creature. He gives each what it deserves, as His wisdom requires, and prefers some over others in every quality, outward and inward. The preference of prophets is then one case of a wider law.",
            "bn": "বাগাভী ও সা'দী পরিধিটা আরও বড় করেন। বাগাভী বলেন, তিনি তাদের আকৃতি, স্বভাব, অবস্থা ও ধর্মে ভিন্ন ভিন্ন করেছেন। 'বলা হয়' বলে তিনি আরেকটি মতও আনেন: যেমন কতক নবীকে কতকের উপর মর্যাদা দিয়েছেন, তেমনি আসমান ও যমীনের বাসিন্দাদেরও আলাদা আলাদা করে গড়েছেন। সা'দী সৃষ্টির সব শ্রেণিকেই এর আওতায় আনেন। প্রত্যেককে তিনি দেন যা তার প্রাপ্য, যেমন তাঁর হিকমত চায়। বাহ্যিক ও আত্মিক সব গুণে তিনি কাউকে কারও উপর শ্রেষ্ঠত্ব দেন। নবীদের মর্যাদার তারতম্য তখন এক বড় নিয়মেরই একটি উদাহরণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Preferred, but in What?",
          "bn": "শ্রেষ্ঠত্ব, তবে কোন দিক থেকে?"
        },
        "p": [
          {
            "en": "Wa-la-qad faddalna ba'da an-nabiyyina 'ala ba'd: and We have preferred some of the prophets over others. The commentators name the grounds. At-Tabari: by sending some to a part of creation and others to all of it, and by raising some above others in degrees. Ibn Jurayj, in at-Tabari's chain, gives two examples: Allah spoke to Musa (AS), and He sent Muhammad ﷺ to all people. Al-Muyassar lists virtues, the number of followers, and the sending down of books.",
            "bn": "ওয়া লাকাদ ফাদ্দালনা বা'দান নাবিয়্যীনা 'আলা বা'দ: আমি নবীদের কতককে কতকের উপর মর্যাদা দিয়েছি। মর্যাদার ভিত্তি কী, তাফসীরকারেরা তা খুলে বলেন। তাবারীর মতে, কাউকে পাঠানো হয়েছে সৃষ্টির এক অংশের কাছে, কাউকে সবার কাছে, আর কাউকে কারও উপর বহু স্তর উঁচু করা হয়েছে। তাবারীর সনদে ইবন জুরাইজ দুটি উদাহরণ দেন। আল্লাহ মূসা (আঃ)-এর সঙ্গে কথা বলেছেন, আর মুহাম্মাদ ﷺ-কে পাঠিয়েছেন সব মানুষের কাছে। মুয়াসসার গুনে দেয় তিনটি জিনিস: গুণাবলি, অনুসারীর সংখ্যা আর কিতাব নাযিল।"
          },
          {
            "en": "As-Sa'di spells the list out further. The preference lies in merits and particular distinctions, all of them favours Allah granted: praised qualities, pleasing character, righteous deeds, many followers, and books sent down to some of them containing the laws of the Shari'a and sound beliefs. Ibn Kathir sets the parallel of 2:253 beside the verse: those messengers, We preferred some of them over others; among them were those to whom Allah spoke, and He raised some of them in degrees. That parallel is only cited here.",
            "bn": "সা'দী তালিকাটা আরও বিস্তারিত করেন। এ মর্যাদা নানা গুণ ও বিশেষ বৈশিষ্ট্যে, আর এর সবই আল্লাহর দেওয়া অনুগ্রহ। প্রশংসনীয় গুণ, পছন্দনীয় চরিত্র, নেক আমল, অনুসারীর আধিক্য, আর কারও কারও উপর এমন কিতাব নাযিল, যাতে আছে শরীয়তের বিধান ও সঠিক আকীদা। ইবন কাসীর এর পাশে রাখেন ২:২৫৩: ওই রাসূলগণ, তাঁদের কতককে আমি কতকের উপর মর্যাদা দিয়েছি; তাঁদের কারও সঙ্গে আল্লাহ কথা বলেছেন, আর কাউকে বহু স্তর উঁচু করেছেন। সমান্তরাল আয়াতটির কথা এখানে শুধু উল্লেখ করে রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Qatada's Catalogue of Gifts",
          "bn": "কাতাদার গণনায় নবীদের দান"
        },
        "p": [
          {
            "en": "Qatada, in at-Tabari and in al-Baghawi, explains the verse with a list. Allah took Ibrahim (AS) as an intimate friend, and spoke to Musa (AS) directly. He made 'Isa (AS) like Adam, created from dust and then told, Be, and he was; at-Tabari's version adds that he is the servant of Allah and His messenger, from His word and His spirit. He gave Sulayman (AS) a kingdom that befits no one after him, and gave Dawud (AS) the Zabur. At-Tabari's version ends: and He forgave Muhammad ﷺ his sins, past and to come.",
            "bn": "তাবারী ও বাগাভী দুজনেই কাতাদার একটি তালিকা উদ্ধৃত করেন। আল্লাহ ইবরাহীম (আঃ)-কে খলীল, অর্থাৎ অন্তরঙ্গ বন্ধু হিসেবে গ্রহণ করেছেন। মূসা (আঃ)-এর সঙ্গে সরাসরি কথা বলেছেন। ঈসা (আঃ)-কে করেছেন আদমের মতো, মাটি থেকে সৃষ্টি, তারপর বলেছেন 'হও', আর তিনি হয়ে গেছেন। তাবারীর বর্ণনায় আরও আছে, তিনি আল্লাহর বান্দা ও রাসূল, তাঁর কালিমা ও রূহ থেকে। সুলায়মান (আঃ)-কে দিয়েছেন এমন রাজত্ব যা তাঁর পরে আর কারও জন্য শোভা পায় না। দাঊদ (আঃ)-কে দিয়েছেন যাবূর। তাবারীর বর্ণনা শেষ হয় এভাবে: আর মুহাম্মাদ ﷺ-এর আগের ও পরের গুনাহ তিনি মাফ করে দিয়েছেন।"
          },
          {
            "en": "The list is not a ladder with one prophet on each rung. Each name is paired with a gift of a different kind: friendship, direct speech, creation by a word, a kingdom, a book, forgiveness. Read this way, preference looks like a variety of honour as much as an order of rank. And the verse itself does the same thing in its last clause, setting aside every other name to mention one prophet and one gift.",
            "bn": "তালিকার গড়নটা খেয়াল করুন। এটা কোনো সিঁড়ি নয় যার প্রতিটি ধাপে একজন করে নবী দাঁড়িয়ে আছেন। প্রত্যেক নামের সঙ্গে জোড়া লেগেছে ভিন্ন ধরনের একটি দান: বন্ধুত্ব, সরাসরি কথা, 'হও' শব্দে সৃষ্টি, রাজত্ব, কিতাব, ক্ষমা। এভাবে পড়লে মর্যাদার তারতম্য যতটা ক্রম, ততটাই সম্মানের বৈচিত্র্য। আয়াতটিও তার শেষ অংশে ঠিক এ কাজটাই করে। আর সব নাম বাদ রেখে উল্লেখ করে একজন নবী আর একটি দানের কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Slap Over Two Prophets",
          "bn": "দুই নবীকে নিয়ে এক থাপ্পড়"
        },
        "p": [
          {
            "en": "Set beside this verse a report in Sahih al-Bukhari (3414), from Abu Hurayra (RA). A Jew offering his goods was given a price he disliked and swore, no, by Him who chose Musa over mankind. A man of the Ansar heard him, rose and struck his face: you say that while the Prophet ﷺ is among us? The Jew went to the Prophet ﷺ and said, Abu al-Qasim, I have a covenant of protection; why did so-and-so strike my face? The man told what had happened, and the Prophet ﷺ grew angry until it showed in his face.",
            "bn": "এ আয়াতের পাশে রাখা যায় সহীহ বুখারীর একটি বর্ণনা (৩৪১৪), আবু হুরায়রা (রাঃ) থেকে। এক ইহুদি তার পণ্য বিক্রি করছিল। তাকে এমন দাম বলা হলো যা তার পছন্দ হয়নি। সে কসম খেয়ে বলল, না, সেই সত্তার কসম যিনি মূসাকে সব মানুষের উপর বেছে নিয়েছেন। এক আনসারী তা শুনে উঠে গিয়ে তার মুখে চড় মারলেন: নবী ﷺ আমাদের মাঝে থাকতেই তুমি এ কথা বলছ? ইহুদি লোকটি নবী ﷺ-এর কাছে গিয়ে বলল, হে আবুল কাসিম, আমার নিরাপত্তার অঙ্গীকার আছে, তাহলে অমুক কেন আমার মুখে চড় মারল? লোকটি পুরো ঘটনা জানালেন। নবী ﷺ এত রেগে গেলেন যে তা তাঁর চেহারায় ফুটে উঠল।"
          },
          {
            "en": "Then he said: \"Do not prefer between the prophets of Allah. For the Trumpet will be blown, and whoever is in the heavens and whoever is on the earth will swoon, except whom Allah wills. Then it will be blown again, and I will be the first to be raised, and there will be Musa, holding the Throne. I do not know whether he was credited with his swoon on the Day of at-Tur, or was raised before me. And I do not say that anyone is better than Yunus ibn Matta.\"",
            "bn": "তারপর তিনি বললেন: \"আল্লাহর নবীদের মধ্যে একজনকে আরেকজনের উপর শ্রেষ্ঠ বানিয়ো না। কেননা শিঙায় ফুঁ দেওয়া হবে, তখন আসমানে যারা আছে আর যমীনে যারা আছে সবাই বেহুঁশ হয়ে পড়বে, আল্লাহ যাদের চান তারা ছাড়া। তারপর আবার ফুঁ দেওয়া হবে, আর আমিই সবার আগে উঠব। তখন দেখব মূসা আরশ ধরে আছেন। আমি জানি না, তূরের দিনের বেহুঁশ হওয়াটা তাঁর হিসাবে ধরা হয়েছে, নাকি তিনি আমার আগেই উঠে গেছেন। আর আমি বলি না যে কেউ ইউনুস ইবন মাত্তার চেয়ে উত্তম।\""
          },
          {
            "en": "A second report in al-Bukhari (2411), also from Abu Hurayra (RA), tells of a quarrel in which a Muslim swore by Him who chose Muhammad over the worlds and a Jew swore by Him who chose Musa, and the Muslim struck the Jew. There the Prophet ﷺ said not to prefer him over Musa, and described the same scene at the Throne. Neither report is tied to this verse as its occasion of revelation; Ibn Kathir brings the prohibition in as a general ruling.",
            "bn": "বুখারীতে আবু হুরায়রা (রাঃ) থেকে আরেকটি বর্ণনা আছে (২৪১১)। এক ঝগড়ায় একজন মুসলিম কসম খেলেন সেই সত্তার, যিনি মুহাম্মাদকে জগৎবাসীর উপর বেছে নিয়েছেন। এক ইহুদি কসম খেল সেই সত্তার, যিনি মূসাকে বেছে নিয়েছেন। মুসলিম লোকটি ইহুদির মুখে চড় মারলেন। সেখানে নবী ﷺ বললেন, তাঁকে যেন মূসার উপর শ্রেষ্ঠ বলা না হয়, আর আরশের কাছের সেই একই দৃশ্যের কথা বললেন। কোনো বর্ণনাই এ আয়াতের নাযিলের উপলক্ষ হিসেবে যুক্ত নয়। ইবন কাসীর নিষেধটি আনেন একটি সাধারণ বিধান হিসেবে, এখানেও সেভাবেই আনা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Evidence, Not Partisan Zeal",
          "bn": "দলীল চাই, দলাদলি নয়"
        },
        "p": [
          {
            "en": "Ibn Kathir faces the tension directly. This verse, he says, does not contradict what is established in the two Sahihs, that the Messenger ﷺ said, do not prefer between the prophets. What the prohibition targets is preference out of mere liking and partisan zeal, at-tashahhi wa-l-'asabiyya, not preference that evidence requires. When evidence points to something, it must be followed. On his reading, the verse affirms a ranking that Allah Himself made; the hadith forbids a ranking that people make from their own attachments.",
            "bn": "ইবন কাসীর টানাপোড়েনটার মুখোমুখি হন সরাসরি। তিনি বলেন, এ আয়াত দুই সহীহ গ্রন্থে প্রমাণিত সেই হাদীসের বিরোধী নয়, যেখানে রাসূল ﷺ বলেছেন, নবীদের মধ্যে একজনকে আরেকজনের উপর শ্রেষ্ঠ বানিয়ো না। নিষেধটা হলো শুধু মনের খেয়াল আর দলীয় গোঁড়ামি থেকে শ্রেষ্ঠত্ব দেওয়া, আরবিতে আত-তাশাহ্হী ওয়াল 'আসাবিয়্যা। দলীল যেখানে শ্রেষ্ঠত্ব দেখায়, সেটা নিষেধের আওতায় নয়। দলীল কোনো দিকে ইঙ্গিত করলে তা মানতেই হবে। তাঁর ব্যাখ্যায়, আয়াত যে তারতম্যের কথা বলে তা আল্লাহর নিজের করা। হাদীস যে তারতম্য নিষেধ করে, তা মানুষ বানায় নিজের টান থেকে।"
          },
          {
            "en": "He then gives the ranks that he says the evidence sets. There is no disagreement, he writes, that the messengers are above the other prophets, and that the Ulu al-'Azm, the messengers of firm resolve, are the best of them: the five named together in two verses, 33:7 and 42:13. And there is no disagreement that Muhammad ﷺ is the best of them, then Ibrahim (AS), then Musa (AS) on the best-known view. He adds that he has set out the proofs for this elsewhere.",
            "bn": "এরপর তিনি দলীলের ভিত্তিতে স্তরগুলো জানান। তিনি লেখেন, এতে কোনো মতভেদ নেই যে রাসূলগণ অন্য নবীদের চেয়ে শ্রেষ্ঠ। আর রাসূলদের মধ্যে শ্রেষ্ঠ হলেন উলুল আযম, অর্থাৎ দৃঢ় সংকল্পের রাসূলগণ। তাঁরা সেই পাঁচজন, দুটি আয়াতে যাঁদের নাম একসঙ্গে এসেছে: ৩৩:৭ ও ৪২:১৩। এতেও মতভেদ নেই যে তাঁদের মধ্যে সবার শ্রেষ্ঠ মুহাম্মাদ ﷺ। প্রসিদ্ধ মত অনুযায়ী তারপর ইবরাহীম (আঃ), তারপর মূসা (আঃ)। তিনি জানান, এর দলীলগুলো তিনি অন্য জায়গায় বিস্তারিত বলেছেন।"
          },
          {
            "en": "Of the commentaries fetched for this verse, only Ibn Kathir takes up the hadith. Al-Qurtubi notes that the question was discussed under al-Baqara and does not repeat it here. The reports show something more. Both were spoken over a quarrel in which one man struck another for the sake of a prophet, and in the first the man struck was under a covenant of protection. He brought his complaint to the Prophet ﷺ, and he was heard.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার মধ্যে কেবল ইবন কাসীরই হাদীসটি নিয়ে আলোচনা করেছেন। কুরতুবী শুধু জানান, বিষয়টি সূরা বাকারায় আলোচিত হয়েছে, এখানে তিনি তা আর দোহরান না। বর্ণনাগুলো নিজেরাই একটা জিনিস দেখায়, যা খেয়াল করার মতো। দুটি কথাই বলা হয়েছিল এমন ঝগড়ার প্রেক্ষিতে, যেখানে একজন নবীর মর্যাদার নামে একজন আরেকজনকে মেরেছে। প্রথম বর্ণনায় যাকে মারা হয়েছিল, সে ছিল নিরাপত্তার অঙ্গীকারভুক্ত। সে তার অভিযোগ নিয়ে নবী ﷺ-এর কাছে এসেছিল, আর তার কথা শোনা হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Dawud and His Book",
          "bn": "কেন দাঊদ (আঃ) ও তাঁর কিতাব"
        },
        "p": [
          {
            "en": "Wa-atayna Dawuda zabura: and to Dawud We gave the Zabur. Ibn Kathir calls the clause a pointer to his virtue and honour, and cites al-Bukhari. In Sahih al-Bukhari (4713), from Abu Hurayra (RA), the Prophet ﷺ said: \"The recitation was made light for Dawud. He would order his mount to be saddled, and he would recite before the saddling was done.\" A narrator adds, meaning the Qur'an, which the English abridgement of Ibn Kathir reads as Dawud's scripture, the Zabur.",
            "bn": "ওয়া আতাইনা দাঊদা যাবূরা: আর দাঊদকে আমি দিয়েছি যাবূর। ইবন কাসীর বলেন, এ বাক্য তাঁর ফযীলত ও মর্যাদার দিকে ইঙ্গিত। এর পক্ষে তিনি বুখারী উদ্ধৃত করেন। সহীহ বুখারীতে (৪৭১৩) আবু হুরায়রা (রাঃ) থেকে বর্ণিত, নবী ﷺ বলেছেন: \"দাঊদের জন্য তিলাওয়াত সহজ করে দেওয়া হয়েছিল। তিনি তাঁর বাহনে জিন কষার আদেশ দিতেন, আর জিন কষা শেষ হওয়ার আগেই তিনি তিলাওয়াত করে ফেলতেন।\" এক বর্ণনাকারী যোগ করেছেন, অর্থাৎ কুরআন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ একে দাঊদ (আঃ)-এর নিজের কিতাব, যাবূর, অর্থে ধরেছে।"
          },
          {
            "en": "Three commentators hear an argument in the clause. Al-Qurtubi: as We gave Dawud the Zabur, do not deny that Muhammad ﷺ is given the Qur'an; this, he says, was part of the debate with the Jews. Al-Baghawi: you did not deny that prophets are preferred, so how do you deny the merit of the Prophet ﷺ and his receiving the Qur'an? He says it addresses those of the People of the Book and others who accept that preference. As-Sa'di turns it on all who denied Muhammad ﷺ and what was sent down to him.",
            "bn": "তিনজন তাফসীরকার এ বাক্যে একটি যুক্তি শোনেন। কুরতুবী বলেন, আমি যেমন দাঊদকে যাবূর দিয়েছি, তেমনি মুহাম্মাদ ﷺ-কে কুরআন দেওয়া হয়েছে, এটা অস্বীকার কোরো না। তাঁর মতে কথাটা ইহুদিদের সঙ্গে বিতর্কের অংশ। বাগাভী বলেন, নবীদের মধ্যে মর্যাদার তারতম্য তোমরা অস্বীকার করোনি, তাহলে নবী ﷺ-এর মর্যাদা আর তাঁকে কুরআন দেওয়াকে কীভাবে অস্বীকার করো? তাঁর মতে আহলে কিতাব ও অন্যদের মধ্যে যারা এ তারতম্য মানে, কথাটা তাদের উদ্দেশে। সা'দী একে প্রয়োগ করেন তাদের সবার উপর, যারা মুহাম্মাদ ﷺ-কে আর তাঁর উপর যা নাযিল হয়েছে তা অস্বীকার করেছে।"
          },
          {
            "en": "Ma'arif al-Qur'an offers another reason, with a perhaps: the Zabur reports that the Prophet ﷺ would be a ruler as well as a messenger, and it cites 21:105, We have written in the Zabur that the land is inherited by My righteous servants. As for the book itself, Qatada in at-Tabari says, we used to be told: a prayer taught to Dawud, praise and glorification, with nothing of lawful or unlawful, obligations or limits. Al-Qurtubi gives the same description without naming anyone, and al-Baghawi adds that it has a hundred and fifty surahs.",
            "bn": "মাআরিফুল কুরআন 'সম্ভবত' বলে আরেকটি কারণ দেখায়। যাবূরে খবর আছে যে নবী ﷺ রাসূল হওয়ার পাশাপাশি শাসকও হবেন। এর পক্ষে সে আনে ২১:১০৫: আমি যাবূরে লিখে দিয়েছি যে যমীনের উত্তরাধিকারী হবে আমার নেক বান্দারা। আর কিতাবটি নিজে কেমন? তাবারীতে কাতাদা বলেন, আমাদের বলা হতো, এটা দাঊদকে শেখানো এক দোয়া, আল্লাহর হামদ আর মহিমার বর্ণনা। এতে হালাল-হারাম নেই, ফরয বা হুদূদ নেই। কুরতুবী কারও নাম না নিয়ে একই বর্ণনা দেন। বাগাভী যোগ করেন, এতে একশো পঞ্চাশটি সূরা আছে।"
          },
          {
            "en": "The argument these commentators hear was addressed to people who disputed the Prophet's ﷺ book in his own time. It describes that dispute and licenses nothing against any living person or community. The report above already showed as much: the man who was struck had a covenant of protection, and the Prophet ﷺ heard his complaint. Rank among the prophets was never given as a reason to wrong anyone.",
            "bn": "তাফসীরকারেরা যে যুক্তির কথা বলেন, তা ছিল নবী ﷺ-এর যুগে তাঁর কিতাব নিয়ে যারা বিতর্ক করত তাদের উদ্দেশে। আয়াতটি সেই বিতর্কের বর্ণনা দেয়, আজকের কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। উপরের বর্ণনাতেও তা-ই দেখা গেছে: যাকে মারা হয়েছিল তার নিরাপত্তার অঙ্গীকার ছিল, আর নবী ﷺ তার অভিযোগ শুনেছিলেন। নবীদের মর্যাদার তারতম্য কখনো কারও উপর অন্যায়ের কারণ হিসেবে দেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Honour Without a Contest",
          "bn": "পাল্লাপাল্লি ছাড়া সম্মান"
        },
        "p": [
          {
            "en": "The verse stands inside a longer passage. Just before it, 17:54 tells the Prophet ﷺ that he was not sent as a guardian over them, and just after it, 17:56 and 17:57 turn to those invoked besides Allah, who themselves seek a means to their Lord, each hoping to be nearest. The thread is plain: who is near, who is preferred and who is guided are all matters of His knowledge.",
            "bn": "আয়াতটি একটি দীর্ঘ আলোচনার ভেতরে বসানো। ঠিক আগে ১৭:৫৪ নবী ﷺ-কে জানায়, তাঁকে তাদের উপর দায়িত্বশীল করে পাঠানো হয়নি। ঠিক পরে ১৭:৫৬ ও ১৭:৫৭ ফিরে তাকায় আল্লাহ ছাড়া যাদের ডাকা হয় তাদের দিকে। তারা নিজেরাই রবের কাছে পৌঁছার উপায় খোঁজে, কে কত কাছে যেতে পারে। সে আয়াতগুলো আলাদা পাঠের দাবি রাখে। এখানে শুধু সুতোটা ধরা যথেষ্ট: কে কাছে, কে মর্যাদায় এগিয়ে, কে হেদায়েত পায়, সবই তাঁর জ্ঞানের বিষয়।"
          },
          {
            "en": "For a reader the verse sets a double task. Believe what it says, that the prophets differ in honour and that Allah made them differ. And refuse what the hadith refuses, a comparison carried on for the sake of a side. Love of the Prophet ﷺ is not shown by belittling Musa (AS) or Yunus (AS); it is shown by following him. And the only prophet named here was given a book of praise: a quiet hint of where knowing His ranking should lead.",
            "bn": "পাঠকের সামনে আয়াতটি দুটি কাজ রাখে। প্রথমত, আয়াত যা বলে তা বিশ্বাস করা: নবীরা মর্যাদায় ভিন্ন, আর এ ভিন্নতা আল্লাহরই সৃষ্টি। দ্বিতীয়ত, হাদীস যা নিষেধ করে তা থেকে দূরে থাকা: কোনো পক্ষ নিয়ে লড়ার জন্য তুলনা। মূসা (আঃ) বা ইউনুস (আঃ)-কে ছোট করে নবী ﷺ-এর প্রতি ভালোবাসা দেখানো যায় না। সে ভালোবাসা দেখা যায় তাঁর অনুসরণে। আর এখানে নাম ধরে যে নবীর কথা এসেছে, তাঁকে দেওয়া হয়েছিল প্রশংসার কিতাব। তাঁর করা মর্যাদার জ্ঞান শেষে কোথায় নিয়ে যাওয়ার কথা, এ যেন তারই নীরব ইঙ্গিত।"
          }
        ]
      }
    ]
  },
  "17:59": {
    "sections": [
      {
        "h": {
          "en": "Why the Asked-For Signs Waited",
          "bn": "চাওয়া নিদর্শন কেন এল না"
        },
        "p": [
          {
            "en": "The verse before, 17:58, has just said that every town will be destroyed or severely punished before the Day of Resurrection, as it stands written in the Book. Then 17:59 answers the demand the Makkans kept pressing: why no sign? Its twenty-one Arabic words make three statements. Earlier peoples' denial alone withheld the signs. Thamud were given the she-camel as a clear sign, and they wronged her. And signs are sent only to warn.",
            "bn": "আগের আয়াত, ১৭:৫৮, সবে বলেছে যে কিয়ামতের আগে প্রতিটি জনপদ হয় ধ্বংস হবে, নয়তো কঠিন শাস্তি পাবে, আর এ কথা কিতাবে লেখা আছে। এরপর ১৭:৫৯ জবাব দেয় মক্কাবাসীর সেই দাবির, যা তারা বারবার তুলত: নিদর্শন কোথায়? আয়াতের একুশটি আরবি শব্দে তিনটি কথা। আগের লোকদের অস্বীকারই কেবল নিদর্শন আটকে রেখেছে। সামূদকে স্পষ্ট নিদর্শন হিসেবে উটনী দেওয়া হয়েছিল, আর তারা তার উপর যুলম করেছিল। আর নিদর্শন পাঠানো হয় কেবল সতর্ক করতে।"
          },
          {
            "en": "The fetched commentators read the opening alike. At-Tabari paraphrases: nothing prevented Us, O Muhammad, from sending the signs your people asked for, except that nations before them asked the like, received it, still denied their messengers, and were hastened to punishment; had Quraysh been sent the signs and denied them, the same road awaited them. The Muyassar puts it briefly: those before them were answered, denied, and perished.",
            "bn": "যেসব তাফসীর দেখা হয়েছে, সবগুলো শুরুর অংশটা একইভাবে বোঝে। তাবারীর ব্যাখ্যা: হে মুহাম্মাদ, তোমার কওম যে নিদর্শন চেয়েছে, তা পাঠাতে আমাকে কিছুই আটকায়নি। আটকেছে শুধু এটুকু যে তাদের আগের জাতিগুলোও এমনটাই চেয়েছিল, পেয়েওছিল, তবু রাসূলদের মিথ্যা বলেছিল, আর তাড়াতাড়ি শাস্তিতে ধরা পড়েছিল। কুরাইশকে নিদর্শন দেওয়ার পর তারা অস্বীকার করলে তাদের জন্যও সেই পথই অপেক্ষা করত। মুয়াসসার সংক্ষেপে বলে: আগের লোকদের চাওয়া পূরণ হয়েছিল, তারা অস্বীকার করেছিল, তারপর ধ্বংস হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Gold on the Hill of as-Safa",
          "bn": "সাফা পাহাড়ে সোনার দাবি"
        },
        "p": [
          {
            "en": "The commentators tie the verse to a single demand. At-Tabari gives it with his chain to Sa'id ibn Jubayr from Ibn Abbas (RA): the people of Makkah asked the Prophet ﷺ to turn as-Safa into gold and move the mountains away so they could farm. He was told: if you wish, We will be patient with them, that perhaps We may gather some of them in; or We will give them what they asked, and if they then disbelieve they will be destroyed like those before them. He said: rather, be patient with them. Then Allah revealed this verse.",
            "bn": "তাফসীরকারেরা আয়াতটিকে একটি নির্দিষ্ট দাবির সঙ্গে জোড়েন। তাবারী নিজের সনদে সাঈদ ইবন জুবাইরের মাধ্যমে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: মক্কাবাসী নবী ﷺ-এর কাছে চেয়েছিল সাফা পাহাড়কে সোনা বানিয়ে দিতে আর পাহাড়গুলো সরিয়ে দিতে, যাতে তারা চাষাবাদ করতে পারে। তাঁকে বলা হলো: তুমি চাইলে আমি তাদের অবকাশ দেব, হয়তো তাদের মধ্য থেকে কিছু মানুষকে তুলে আনতে পারব। নয়তো তাদের চাওয়া জিনিস দিয়ে দেব, তবে তারপর কুফরি করলে আগের লোকদের মতো তারাও ধ্বংস হবে। তিনি বললেন: বরং তাদের অবকাশ দিন। তখন আল্লাহ এ আয়াত নাযিল করেন।"
          },
          {
            "en": "Ibn Kathir gives the same report through Imam Ahmad, noting an-Nasa'i's narration by way of Jarir; al-Baghawi gives it from Ibn Abbas without a chain. In a second report in Ahmad, Jibril (AS) brings his Lord's greeting of peace and a choice: as-Safa turned to gold, with a punishment unlike any other for whoever then disbelieves, or the gate of repentance and mercy opened. He chose the gate of repentance and mercy. Qatada and Ibn Jurayj give the same outline. None of the fetched commentators grades these reports, so they stand as the occasion the tafsirs give, not as a graded hadith.",
            "bn": "ইবন কাসীর একই বর্ণনা আনেন ইমাম আহমাদের সূত্রে, আর জানান যে নাসাঈ তা জারীরের সূত্রে বর্ণনা করেছেন। বাগাভী সনদ ছাড়াই ইবন আব্বাস (রাঃ) থেকে তা উল্লেখ করেন। আহমাদের আরেকটি বর্ণনায় জিবরীল (আঃ) রবের সালাম নিয়ে আসেন, সঙ্গে দুটি পথের একটি বেছে নেওয়ার সুযোগ। হয় সাফা সোনা হয়ে যাবে, আর তারপর যে কুফরি করবে তাকে এমন শাস্তি দেওয়া হবে যা আর কাউকে দেওয়া হয়নি। নয়তো তওবা ও রহমতের দরজা খুলে দেওয়া হবে। তিনি তওবা ও রহমতের দরজাই বেছে নিলেন। কাতাদা ও ইবন জুরাইজও একই কাঠামো দেন। দেখা তাফসীরগুলোর কোনোটিই এসব বর্ণনার মান নির্ধারণ করেনি। তাই এগুলো তাফসীরে বর্ণিত শানে নুযূল হিসেবেই থাকছে, মান-নির্ধারিত হাদীস হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Refusal Read as Mercy",
          "bn": "না-বলার ভেতরে রহমত"
        },
        "p": [
          {
            "en": "Why would withholding a sign be kind? Al-Hasan, in at-Tabari, answers directly: it was a mercy for you, O community; had We sent the signs and you denied them, what struck those before you would have struck you. Al-Qurtubi gives the reason for the delay: Allah postponed the punishment because He knew that among the disbelievers of Quraysh were some who would believe, and some who would be born believers. At-Tabari's first report carries the same hope: perhaps We may gather some of them in.",
            "bn": "নিদর্শন আটকে রাখা দয়া হয় কীভাবে? তাবারীর আনা বর্ণনায় হাসান সরাসরি জবাব দেন: হে উম্মত, এ ছিল তোমাদের প্রতি রহমত। আমি নিদর্শন পাঠাতাম আর তোমরা অস্বীকার করতে, তাহলে আগের লোকদের যা হয়েছিল তোমাদেরও তা-ই হতো। দেরির কারণ কুরতুবী খুলে বলেন। আল্লাহ শাস্তি পিছিয়ে দিয়েছিলেন, কারণ তিনি জানতেন কুরাইশের কাফিরদের মধ্যে কেউ কেউ ঈমান আনবে, আর কেউ কেউ মুমিন হয়েই জন্ম নেবে। তাবারীর প্রথম বর্ণনার শব্দেও একই আশা: হয়তো তাদের মধ্য থেকে কিছু মানুষকে তুলে আনতে পারব।"
          },
          {
            "en": "As-Sa'di begins there too: Allah is recalling His mercy in not sending the signs the deniers propose. What kept them from faith, he adds, was not that the message was hidden or doubtful, for many proofs of its truth had already come, enough for anyone seeking guidance. Further signs would have been treated as the earlier ones were, so leaving them unsent was better and more beneficial for them. The article on 17:90 follows the same thread through a later list of demands.",
            "bn": "সা'দীও শুরু করেন এখান থেকেই: মিথ্যারোপকারীরা যেসব নিদর্শনের ফরমায়েশ করে, তা না পাঠিয়ে আল্লাহ নিজের রহমতের কথা স্মরণ করাচ্ছেন। তিনি যোগ করেন, তাদের ঈমান আনতে বাধা দিয়েছিল বার্তার অস্পষ্টতা বা সন্দেহ নয়। সত্যতার পক্ষে অনেক প্রমাণ আগেই এসে গিয়েছিল, হিদায়াত যে খোঁজে তার জন্য তা-ই যথেষ্ট। নতুন নিদর্শনের সঙ্গেও তারা আগেরগুলোর মতোই আচরণ করত। তাই না পাঠানোই ছিল তাদের জন্য ভালো ও বেশি উপকারী। ১৭:৯০ আয়াতের প্রবন্ধ পরের দাবিগুলোর তালিকা ধরে একই সূত্র অনুসরণ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Can Allah Be Prevented?",
          "bn": "আল্লাহকে কি কিছু আটকায়?"
        },
        "p": [
          {
            "en": "'Nothing prevented Us' raises a question that al-Qurtubi meets head on. Allah, he says, is not prevented from anything; the expression emphasises that He will not do it, as though He were prevented. He and at-Tabari parse the two an-clauses alike, the first as the object of 'prevented', the second as its subject: nothing prevented Our sending the signs except the earlier peoples' denial. Al-Qurtubi also takes the ba in bi-l-ayat as an added particle, so the phrase means simply sending the signs.",
            "bn": "‘আমাকে কিছুই আটকায়নি’ কথাটা একটা প্রশ্ন তোলে, আর কুরতুবী সরাসরি তার মুখোমুখি হন। তিনি বলেন, আল্লাহকে কোনো কিছুই আটকাতে পারে না। এ প্রকাশভঙ্গি জোর দিয়ে বোঝায় যে তিনি কাজটা করবেন না, যেন তাঁকে আটকে রাখা হয়েছে। আন দিয়ে শুরু হওয়া দুটি অংশের বিশ্লেষণে তিনি ও তাবারী একমত। প্রথমটি ‘আটকানো’ ক্রিয়ার কর্ম, দ্বিতীয়টি তার কর্তা। অর্থ দাঁড়ায়: আগের জাতিগুলোর অস্বীকারই কেবল আমার নিদর্শন পাঠানো আটকে রেখেছে। কুরতুবী বিল-আয়াতের বা অক্ষরকে অতিরিক্ত ধরেন, ফলে কথাটার মানে সোজাসুজি নিদর্শন পাঠানো।"
          },
          {
            "en": "Ibn Kathir says it plainly: sending what your people asked of you is easy for Us. What stands in the way is a pattern. Earlier peoples asked for signs and denied them once they came, and Our way with them and their like is that they are given no respite after denying a sign that was sent. He points to the Table in 5:115, where Allah says He will send it down, and that whoever disbelieves afterwards He will punish as He punishes no other in the worlds.",
            "bn": "ইবন কাসীর সহজ ভাষায় বলেন: তোমার কওম যা চেয়েছে, তা পাঠানো আমার পক্ষে সহজ। পথে দাঁড়িয়ে আছে একটা নিয়ম। আগের জাতিগুলো নিদর্শন চেয়েছিল, আর তা আসার পর অস্বীকার করেছিল। তাদের ও তাদের মতো লোকদের বেলায় আমার রীতি এই যে, পাঠানো নিদর্শন অস্বীকার করার পর আর অবকাশ দেওয়া হয় না। দৃষ্টান্ত হিসেবে তিনি ৫:১১৫ আয়াতের খাদ্যভরা দস্তরখানের কথা আনেন। সেখানে আল্লাহ বলেন, তিনি তা নাযিল করবেন, তবে এরপর যে কুফরি করবে তাকে এমন শাস্তি দেবেন যা জগতের আর কাউকে দেবেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sign That Gives Sight",
          "bn": "যে নিদর্শন চোখ খুলে দেয়"
        },
        "p": [
          {
            "en": "The verse then names a people. At-Tabari explains that Thamud, before Quraysh, asked for a sign and were given a she-camel described as mubsiratan, literally seeing, or giving sight. The seeing is attributed to the camel, he says, the way Arabs call a head wound that bares the bone mudiha, revealing, or call a proof clear. What is meant is a bright, plain sign, such that whoever saw it gained insight that it was Allah's proof, as in the phrase 'and the day giving sight' at 10:67.",
            "bn": "এরপর আয়াত এক জাতির নাম নেয়। তাবারী ব্যাখ্যা করেন, কুরাইশের আগে সামূদ নিদর্শন চেয়েছিল, আর পেয়েছিল এক উটনী, যার বিশেষণ মুবসিরাহ। শব্দের অর্থ দেখছে এমন, কিংবা দেখিয়ে দেয় এমন। তাবারী বলেন, দেখার কাজটা উটনীর সঙ্গে জোড়া হয়েছে আরবদের এক চেনা রীতিতে। মাথার যে ক্ষত হাড় বের করে দেয়, তাকে তারা বলে মূদিহা, অর্থাৎ প্রকাশকারী, আর প্রমাণকে বলে স্পষ্ট। উদ্দেশ্য উজ্জ্বল, পরিষ্কার নিদর্শন, যে দেখবে সে বুঝবে এটি আল্লাহর প্রমাণ। ঠিক যেমন ১০:৬৭ আয়াতে দিনকে বলা হয়েছে ‘দেখার উপযোগী’।"
          },
          {
            "en": "The surah itself has already used the word: at 17:12 the sign of the day is made mubsiratan, so that people may seek their Lord's bounty. At-Tabari records Qatada's gloss, clear, and Mujahid's, a sign. Al-Qurtubi calls her a sign that points, shining and bright, to the truthfulness of Salih (AS) and to the power of Allah; al-Baghawi says shining and clear. Ibn Kathir names what she proved: the oneness of her Creator, and the truth of the messenger whose prayer was answered in her.",
            "bn": "এ সূরা নিজেও শব্দটা আগে ব্যবহার করেছে। ১৭:১২ আয়াতে দিনের নিদর্শনকে করা হয়েছে মুবসিরাহ, যাতে মানুষ রবের অনুগ্রহ খুঁজতে পারে। তাবারী কাতাদার ব্যাখ্যা দেন: স্পষ্ট। মুজাহিদের ব্যাখ্যা: নিদর্শন। কুরতুবীর ভাষায় উটনী ছিল উজ্জ্বল, আলোকিত এক নিদর্শন, যা সালিহ (আঃ)-এর সত্যতা আর আল্লাহর কুদরতের দিকে ইঙ্গিত করে। বাগাভী বলেন, আলোকিত ও স্পষ্ট। উটনী কী প্রমাণ করেছিল, ইবন কাসীর তা বলে দেন: তার স্রষ্টার একত্ব, আর সেই রাসূলের সত্যতা, যাঁর দোয়া উটনীর মাধ্যমে কবুল হয়েছিল।"
          },
          {
            "en": "As-Sa'di counts her among the greatest signs, a mighty, dazzling camel that the whole tribe drew from. Her story is told elsewhere and is not retold here: the sign named to Thamud at 7:73 and 11:64, the drinking by turns at 26:155, 'Allah's camel and her drink' at 91:13, the trial at 54:27. Ibn Kathir's account of her coming out of a rock Thamud had chosen belongs with 26:155. Here she is an example of what befell a people who asked and then denied.",
            "bn": "সা'দী উটনীকে সবচেয়ে বড় নিদর্শনগুলোর মধ্যে গণ্য করেন। বিশাল, বিস্ময়কর এক উটনী, যার কাছ থেকে গোটা গোত্র পানীয় নিত। তার কাহিনি অন্য জায়গায় বলা আছে, এখানে আবার বলা হবে না। ৭:৭৩ ও ১১:৬৪ আয়াতে সামূদের সামনে তাকে নিদর্শন বলা হয়েছে, ২৬:১৫৫ আয়াতে পালা করে পানি পানের কথা, ৯১:১৩ আয়াতে ‘আল্লাহর উটনী ও তার পানি’, আর ৫৪:২৭ আয়াতে পরীক্ষার কথা। সামূদের বেছে দেওয়া পাথর থেকে উটনী বের হওয়ার যে বর্ণনা ইবন কাসীর দেন, তার জায়গা ২৬:১৫৫। এখানে উটনী কেবল দৃষ্টান্ত, চেয়ে নিয়ে অস্বীকার করা জাতির কী পরিণতি হয় তার।"
          }
        ]
      },
      {
        "h": {
          "en": "Wronged by Means of Her",
          "bn": "উটনীকে ঘিরে যুলম"
        },
        "p": [
          {
            "en": "Fa-zalamu biha: and they did wrong by her. The commentators part over what the wrong was. At-Tabari takes the ba as cause: their wrongdoing came by means of her, in that they hamstrung and killed her. He reports that some said the meaning is 'they disbelieved in her', and answers that this has no sense unless whoever says it means they disbelieved in Allah by killing her; read that way, he allows it as a possible sense.",
            "bn": "ফাজালামূ বিহা: আর তারা তাকে ঘিরে যুলম করল। যুলমটা কী ছিল, এ নিয়ে তাফসীরকারদের পথ আলাদা। তাবারী বা অক্ষরকে কারণ অর্থে নেন। উটনীর মাধ্যমেই তাদের যুলম ঘটেছিল, কারণ তারা তার পা কেটে তাকে হত্যা করেছিল। তিনি জানান, কেউ কেউ অর্থ করেছেন ‘তারা উটনীকে অস্বীকার করল’। তাঁর জবাব: এ অর্থের কোনো ভিত্তি নেই, যদি না বক্তা বোঝাতে চান যে উটনীকে হত্যা করে তারা আল্লাহকে অস্বীকার করেছিল। সেভাবে পড়লে তিনি একে সম্ভাব্য অর্থ বলে মেনে নেন।"
          },
          {
            "en": "Others put the denial first. Al-Qurtubi glosses it as wronging by denying her, then gives 'they rejected that she came from Allah' under 'it was said'. Al-Baghawi leads with the rejection reading, citing 7:9, 'because they used to wrong Our signs', where the same verb means to reject, and adds as another view that they wronged themselves by denying her. Ibn Kathir joins them: they disbelieved in her, kept her from her drink and killed her, and Allah destroyed them to the last. The Muyassar says they disbelieved in her.",
            "bn": "অন্যরা অস্বীকারকেই আগে রাখেন। কুরতুবীর ব্যাখ্যা: উটনীকে মিথ্যা বলে তারা যুলম করেছিল। তারপর ‘বলা হয়’ দিয়ে আনেন আরেকটি মত: উটনী যে আল্লাহর পক্ষ থেকে, তা তারা মানতে অস্বীকার করেছিল। বাগাভী এই অস্বীকারের অর্থ দিয়েই শুরু করেন, আর প্রমাণ হিসেবে আনেন ৭:৯ আয়াত, ‘কারণ তারা আমার নিদর্শনের প্রতি যুলম করত’, যেখানে একই ক্রিয়ার মানে অস্বীকার করা। আরেকটি মত হিসেবে যোগ করেন, তাকে মিথ্যা বলে তারা নিজেদের উপরই যুলম করেছিল। ইবন কাসীর দুই মত মেলান: তারা উটনীকে অস্বীকার করল, তার পানি বন্ধ করল, তাকে হত্যা করল, আর আল্লাহ তাদের শেষ মানুষটি পর্যন্ত ধ্বংস করলেন। মুয়াসসার বলে, তারা উটনীকে অস্বীকার করেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Five Readings of Takhwif",
          "bn": "তাখওয়ীফের পাঁচ ব্যাখ্যা"
        },
        "p": [
          {
            "en": "The last clause widens from the camel to every sign: wa ma nursilu bi-l-ayati illa takhwifa, and We do not send the signs except to cause fear. At-Tabari reads the signs here as lessons and reminders, sent to put fear into the servants. Al-Qurtubi lists five views of which signs are meant: the lessons and miracles on the messengers' hands, as warnings to the deniers; signs of retribution, warning against sins; the Qur'an; al-Hasan's view, sweeping death; and a view he gives from Ahmad ibn Hanbal.",
            "bn": "শেষ বাক্যে কথা উটনী থেকে সব নিদর্শনে ছড়িয়ে পড়ে: ওয়া মা নুরসিলু বিল-আয়াতি ইল্লা তাখওয়ীফা, আর আমি নিদর্শন পাঠাই কেবল ভয় দেখানোর জন্য। তাবারীর মতে এখানে নিদর্শন মানে শিক্ষা ও উপদেশ, যা বান্দাদের মনে ভয় জাগাতে পাঠানো হয়। কোন নিদর্শন বোঝানো হয়েছে, এ নিয়ে কুরতুবী পাঁচটি মত উল্লেখ করেন। এক, রাসূলদের হাতে আসা শিক্ষা ও মুজিযা, মিথ্যারোপকারীদের সতর্ক করতে। দুই, প্রতিশোধের নিদর্শন, গুনাহ থেকে ভয় দেখাতে। তিন, কুরআন। চার, হাসানের মত: ব্যাপক মৃত্যু। আর পাঁচ, আহমাদ ইবন হাম্বল থেকে বর্ণিত একটি মত।"
          },
          {
            "en": "Ahmad's reading turns the verse inward. The signs, on this view, are the changes in a person's own states, from childhood to youth, then to middle age, then to grey hair, so that you take a lesson from your changing condition and fear how your affair will end. As-Sa'di defines the purpose by contrast: the signs were not meant to be what alone produces faith; they were meant to frighten and deter, so that people hold back from what they are doing.",
            "bn": "আহমাদের ব্যাখ্যা আয়াতটিকে মানুষের নিজের দিকে ফিরিয়ে দেয়। এ মতে নিদর্শন হলো মানুষের নিজের অবস্থার পালাবদল। শৈশব থেকে যৌবন, তারপর মাঝবয়স, তারপর চুলে পাক ধরা। উদ্দেশ্য, নিজের বদলে যাওয়া অবস্থা থেকে শিক্ষা নিয়ে শেষ পরিণতির কথা ভেবে ভয় পাওয়া। সা'দী উদ্দেশ্যটা বোঝান উল্টো দিক থেকে। নিদর্শনের কাজ এমন নয় যে শুধু তার মাধ্যমেই ঈমান আসবে। তার কাজ ভয় দেখানো ও সতর্ক করা, যাতে মানুষ যে পথে চলছে তা থেকে থেমে যায়।"
          },
          {
            "en": "Qatada, quoted by at-Tabari, al-Baghawi and Ibn Kathir, says Allah frightens people with whatever signs He wills, so that they may take heed, remember and return. At-Tabari and Ibn Kathir then relay, under Qatada's 'we were told', that Kufa shook in the time of Ibn Mas'ud (RA), who said: O people, your Lord is asking you to make amends, so make them. Ibn Kathir adds, as something reported, that Madinah quaked several times under Umar (RA), who told its people they had brought about something new, and warned them if it came again.",
            "bn": "তাবারী, বাগাভী ও ইবন কাসীর কাতাদার কথা উদ্ধৃত করেন: আল্লাহ যে নিদর্শন দিয়ে চান মানুষকে ভয় দেখান, যাতে তারা শিক্ষা নেয়, মনে করে এবং ফিরে আসে। তারপর তাবারী ও ইবন কাসীর কাতাদারই ‘আমাদের জানানো হয়েছে’ কথাটির অধীনে একটি ঘটনা আনেন। ইবন মাসঊদ (রাঃ)-এর সময়ে কুফা কেঁপে উঠেছিল। তিনি বলেছিলেন, হে লোকসকল, তোমাদের রব চান তোমরা তাঁর সন্তুষ্টি ফিরিয়ে আনো, তাই তা ফিরিয়ে আনো। ইবন কাসীর ‘বর্ণিত আছে’ বলে যোগ করেন, উমর (রাঃ)-এর সময়ে মদীনা কয়েকবার কেঁপেছিল। তিনি লোকদের বলেছিলেন, তোমরা নতুন কিছু ঘটিয়েছ, আর আবার এমন হলে কঠোর হওয়ার হুঁশিয়ারি দিয়েছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Sun Went Dark",
          "bn": "সূর্য যেদিন অন্ধকার হলো"
        },
        "p": [
          {
            "en": "Ibn Kathir ends with an eclipse hadith he calls agreed upon. Al-Bukhari's Sahih (1059) has this version from Abu Musa (RA): 'The sun eclipsed and the Prophet (ﷺ) got up, being afraid that it might be the Hour. He went to the Mosque and offered the prayer with the longest Qiyam, bowing and prostration that I had ever seen him doing. Then he said, \"These signs which Allah sends do not occur because of the life or death of somebody, but Allah makes His worshipers afraid by them. So when you see anything thereof, proceed to remember Allah, invoke Him and ask for His forgiveness.\"'",
            "bn": "ইবন কাসীর শেষ করেন সূর্যগ্রহণের একটি হাদীস দিয়ে, যাকে তিনি মুত্তাফাক আলাইহি বলেন। সহীহ বুখারীতে (১০৫৯) আবু মূসা (রাঃ) থেকে এর একটি রূপ এভাবে এসেছে: ‘সূর্যগ্রহণ হলো। নবী ﷺ কিয়ামত এসে গেল কিনা, এই ভয়ে উঠে দাঁড়ালেন। তিনি মসজিদে এলেন এবং এমন দীর্ঘ কিয়াম, রুকু ও সিজদা দিয়ে নামায পড়লেন, যা তাঁকে আমি আর কখনো করতে দেখিনি। তারপর বললেন, “আল্লাহ যেসব নিদর্শন পাঠান, তা কারও মৃত্যু বা জীবনের কারণে ঘটে না। বরং আল্লাহ এর মাধ্যমে তাঁর বান্দাদের ভয় দেখান। তাই এর কিছু দেখলে আল্লাহর জিকির, তাঁর কাছে দোয়া আর ইস্তিগফারের দিকে ছুটে যাও।”’"
          },
          {
            "en": "The hadith does not mention this verse; Ibn Kathir places it here, and quotes it in a different wording. Its Arabic meets the verse's own: yursilu, 'which Allah sends', shares its verb with nursilu, 'We send', and yukhawwifu, 'makes afraid', shares its root with takhwifa. The Prophet's response shows what the fear was for. He did not stop to explain the eclipse or to blame anyone. He went to the mosque, prayed at length, and sent people to remembrance, supplication and asking forgiveness.",
            "bn": "হাদীসটিতে এ আয়াতের উল্লেখ নেই। ইবন কাসীরই একে এখানে এনেছেন, আর উদ্ধৃত করেছেন ভিন্ন শব্দে। তবু হাদীসের আরবি আয়াতের আরবির সঙ্গে মিলে যায়। ‘আল্লাহ যা পাঠান’ বোঝাতে হাদীসে ইউরসিলু, আর আয়াতে ‘আমি পাঠাই’ বোঝাতে নুরসিলু, একই ক্রিয়া। ‘ভয় দেখান’ বোঝাতে হাদীসে ইউখাওয়িফু, যার ধাতু আয়াতের তাখওয়ীফার সঙ্গে এক। ভয়টা কিসের জন্য, নবী ﷺ-এর আচরণই তা দেখিয়ে দেয়। তিনি গ্রহণের কারণ ব্যাখ্যা করতে বা কাউকে দোষ দিতে বসেননি। তিনি মসজিদে গেলেন, দীর্ঘ নামায পড়লেন, আর মানুষকে জিকির, দোয়া ও ইস্তিগফারের দিকে পাঠালেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Past Peoples, Present Readers",
          "bn": "অতীতের জাতি, আজকের পাঠক"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes Thamud, who killed the camel, and the Quraysh of the Prophet's time who demanded gold; both are past peoples. It says what it says about them and licenses nothing against any living person or community. Nor do the tafsirs' earthquake reports hand anyone a verdict on others struck by disaster. Ibn Mas'ud (RA) told his own town that their Lord was asking them to make amends, and Umar (RA) spoke to his own city. As they used it, the warning points at whoever hears it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে সামূদের কথা, যারা উটনী হত্যা করেছিল, আর নবী ﷺ-এর সময়ের কুরাইশের কথা, যারা সোনা দাবি করেছিল। দুটোই অতীতের জাতি। তাদের সম্পর্কে আয়াত যা বলে তা-ই বলে, আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছুর অনুমতি দেয় না। তাফসীরে বর্ণিত ভূমিকম্পের ঘটনাগুলোও দুর্যোগে আক্রান্ত অন্য কারও উপর রায় দেওয়ার সুযোগ দেয় না। ইবন মাসঊদ (রাঃ) নিজের শহরের মানুষকেই বলেছিলেন রবের সন্তুষ্টি ফিরিয়ে আনতে, আর উমর (রাঃ) কথা বলেছিলেন নিজের শহরকে। তাঁদের হাতে সতর্কবাণীর আঙুল ছিল শ্রোতার নিজের দিকেই।"
          },
          {
            "en": "The next verse, 17:60, carries the thought on, 'And We threaten them, but it increases them not except in great transgression', and its own article follows that through. Here the verse leaves a quieter lesson. The askers wanted a spectacle on their terms; they were given time. A reader with the Qur'an, the passing years Ahmad pointed to, and signs that still darken the sky has no shortage of proof. What the verse asks is whether the fear it sends ends in turning back.",
            "bn": "পরের আয়াত, ১৭:৬০, কথাটা আরও এগিয়ে নেয়: ‘আমি তাদের ভয় দেখাই, কিন্তু তাতে তাদের চরম অবাধ্যতাই বাড়ে।’ সে আয়াতের প্রবন্ধ বিষয়টা নিজের মতো করে দেখেছে। এখানে আয়াত রেখে যায় শান্ত একটি শিক্ষা। দাবিদাররা চেয়েছিল নিজেদের শর্তে একটা চমক। তারা পেয়েছিল সময়। যে পাঠকের হাতে কুরআন আছে, আহমাদ যে বয়সের পালাবদলের কথা বলেছিলেন তা আছে, আর আকাশ অন্ধকার করা নিদর্শন আজও আছে, তার প্রমাণের অভাব নেই। আয়াতের প্রশ্ন এই: সে যে ভয় পাঠায়, তা কি শেষ পর্যন্ত ফিরে আসায় গিয়ে পৌঁছায়?"
          }
        ]
      }
    ]
  },
  "17:60": {
    "sections": [
      {
        "h": {
          "en": "A Lord Who Encompasses",
          "bn": "যিনি সবাইকে ঘিরে আছেন"
        },
        "p": [
          {
            "en": "The verse opens with a reminder set inside a reminder: 'when We told you, Indeed your Lord has encompassed the people.' At-Tabari reads the encompassing as power — the people sit in Allah's grip and cannot step outside His will — and hears in it a charge to the Prophet ﷺ to carry the message and fear nobody. As-Sa'di widens it to knowledge and power together: there is no refuge to flee to, no shelter to hide in, from Him who has encompassed all people.",
            "bn": "আয়াতটি শুরু হয় এক স্মরণের ভেতরে আরেক স্মরণ দিয়ে: 'যখন আমি তোমাকে বলেছিলাম, তোমার রব মানুষদের ঘিরে রেখেছেন।' তাবারী এই ঘিরে রাখাকে বোঝেন কুদরত অর্থে: মানুষ আল্লাহর মুঠোয়, তাঁর ইচ্ছার বাইরে এক পা-ও যেতে পারে না। তাঁর মতে এতে নবী ﷺ-এর প্রতি তাগিদ আছে: কাউকে পরোয়া না করে বার্তা পৌঁছে দেওয়ার। সাদী অর্থটা আরও চওড়া করেন: ইলম আর কুদরত দুটোই। যিনি সব মানুষকে ঘিরে রেখেছেন, তাঁর কাছ থেকে পালানোর কোনো আশ্রয় নেই, লুকানোর কোনো ঠাঁই নেই।"
          },
          {
            "en": "The commentators do not all press the word the same way. Al-Kalbi, cited by al-Qurtubi, makes it encompassing in knowledge; al-Hasan, Urwah and Qatadah make it protection — He has fenced the Arabs off from killing you until the message is delivered. Ibn Abbas, in al-Qurtubi's report, takes 'the people' as the people of Mecca and the encompassing as their coming destruction, fulfilled at Badr and the Conquest. One phrase wears several true faces: reassurance to the Messenger, warning to the deniers, and a wall around a life that still had work to finish.",
            "bn": "শব্দটির অর্থ সব তাফসীরকার একভাবে ধরেন না। কুরতুবী কালবীর মত উদ্ধৃত করেন: এ হলো ইলম দিয়ে ঘিরে রাখা। হাসান, উরওয়া ও কাতাদার মতে এর অর্থ হিফাযত: বার্তা পৌঁছানো শেষ না হওয়া পর্যন্ত আল্লাহ আরবদের হাত থেকে তোমাকে আগলে রেখেছেন, তারা তোমাকে হত্যা করতে পারবে না। কুরতুবীর বর্ণনায় ইবন আব্বাস 'মানুষ' বলতে বোঝেন মক্কার লোকদের, আর ঘিরে রাখা মানে তাদের আসন্ন ধ্বংস, যা বদরে আর মক্কা বিজয়ে সত্য হয়েছে। একটি কথার কয়েকটি সত্য রূপ: রাসূলের জন্য সান্ত্বনা, অস্বীকারকারীদের জন্য হুঁশিয়ারি, আর এমন এক জীবনের চারপাশে প্রাচীর, যার কাজ তখনো শেষ হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sight That Sifted",
          "bn": "যে দৃশ্য মানুষকে ছেঁকে নিল"
        },
        "p": [
          {
            "en": "Then the pivot: 'We did not make the sight which We showed you except as a trial for the people.' The overwhelming majority of the early authorities — Ibn Abbas, and after him Aisha, Muawiyah, al-Hasan, Mujahid, Qatadah, Saeed ibn Jubayr and others named by al-Qurtubi — read this sight as what the Prophet ﷺ was shown on the Night Journey, when he was carried to the Farthest Mosque. At-Tabari calls this the soundest of the readings. The weight of the verse falls not on the journey itself but on what the telling of it did to those who heard.",
            "bn": "এরপর আয়াতের মোড়: 'আমি তোমাকে যে দৃশ্য দেখিয়েছি, তা কেবল মানুষের জন্য পরীক্ষা হিসেবেই রেখেছি।' পূর্বসূরি আলিমদের সিংহভাগ এই দৃশ্যকে বুঝেছেন মিরাজের রাতের দেখা হিসেবে, যে রাতে নবী ﷺ-কে বায়তুল মুকাদ্দাস পর্যন্ত নিয়ে যাওয়া হয়েছিল। এঁদের মধ্যে আছেন ইবন আব্বাস, তাঁর পরে আয়েশা, মুআবিয়া, হাসান, মুজাহিদ, কাতাদা, সাঈদ ইবন জুবায়ের, আরও অনেকে, যাঁদের নাম কুরতুবী উল্লেখ করেছেন। তাবারী বলেন, সব মতের মধ্যে এটিই সবচেয়ে সঠিক। তবে আয়াতের জোর সফরটার ওপর নয়; সফরের খবর যারা শুনল, তাদের ওপর সেই খবর কী করল, তার ওপর।"
          },
          {
            "en": "A fitnah, in the Arabic of the tafsir, is a test that separates. Ibn Kathir explains that when the news reached Mecca, some who had been on the truth could not make their hearts and minds hold it, so they denied what their knowledge could not encompass and fell away, while Allah made the same news a firmness and certainty for others. Ma'arif al-Qur'an lists the senses the word can carry — going astray, trial, upheaval — and settles, with the early authorities, on the trial of apostasy that the report provoked.",
            "bn": "তাফসীরের ভাষায় ফিতনা মানে এমন পরীক্ষা, যা মানুষকে আলাদা করে ফেলে। ইবন কাসীর বলেন, খবরটা মক্কায় পৌঁছালে হকের ওপর থাকা কিছু লোক তা মনে আর মাথায় ধরে রাখতে পারল না। যা তাদের জ্ঞানে কুলাল না, তা তারা অস্বীকার করে সরে পড়ল। অথচ সেই একই খবরকে আল্লাহ অন্যদের জন্য করে দিলেন দৃঢ়তা আর ইয়াকীন। মাআরিফুল কুরআন শব্দটির কয়েকটি অর্থ উল্লেখ করে: পথভ্রষ্টতা, পরীক্ষা, গোলযোগ। তারপর পূর্বসূরিদের সঙ্গে একমত হয়ে বলে, এখানে ফিতনা মানে মুরতাদ হয়ে যাওয়ার সেই পরীক্ষা, যা খবরটা জাগিয়ে তুলেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Vision, Not a Dream",
          "bn": "স্বপ্ন নয়, চোখে দেখা"
        },
        "p": [
          {
            "en": "One reading had to be closed off. Some, al-Qurtubi notes, took the 'sight' to be a dream in sleep. He answers that the verse itself rules this out: a dream carries no trial in it, and no one would think to deny another man's dream. Ma'arif al-Qur'an makes the same argument from the wording — had it been a dream, there was no reason for anyone to apostatise, since dreams are dreams that all people see. The word was chosen, it says, precisely to signal a marvel witnessed while awake.",
            "bn": "একটি ব্যাখ্যার পথ বন্ধ করা দরকার ছিল। কুরতুবী জানান, কেউ কেউ এই 'দৃশ্য'-কে ঘুমের স্বপ্ন ধরেছিলেন। তাঁর জবাব, আয়াত নিজেই এ কথা নাকচ করে দেয়। স্বপ্নে তো কোনো পরীক্ষা নেই, আর অন্যের স্বপ্নকে কেউ অস্বীকার করতে বসে না। মাআরিফুল কুরআন শব্দ থেকেই একই যুক্তি দেয়: স্বপ্ন হলে কারও মুরতাদ হওয়ার কোনো কারণ ছিল না, স্বপ্ন তো সবাই দেখে। তার মতে, এই শব্দটি এসেছেই জেগে থেকে দেখা এক বিস্ময় বোঝাতে।"
          },
          {
            "en": "Two further readings are recorded and then weighed down. Al-Baghawi and a narration from Ibn Abbas tie the sight to the Prophet's ﷺ true vision of entering Mecca, fulfilled after Hudaybiyyah; al-Qurtubi marks this weak, since the surah is Meccan while that vision belonged to Medina. A third narration, from Sahl ibn Saad and others, has the Prophet ﷺ shown certain men leaping upon his pulpit. Ibn Atiyyah found this reading questionable, and it will need its own careful handling below.",
            "bn": "আরও দুটি ব্যাখ্যা তাফসীরে উল্লেখ আছে, তবে বিচারের পাল্লায় সেগুলো হালকা। বাগাভী আর ইবন আব্বাসের একটি বর্ণনা এই দৃশ্যকে মিলিয়েছে নবী ﷺ-এর সেই সত্য স্বপ্নের সঙ্গে, যাতে তিনি নিজেকে মক্কায় প্রবেশ করতে দেখেছিলেন, আর হুদায়বিয়ার পরে তা সত্য হয়। কুরতুবী একে দুর্বল বলেন, কারণ সূরাটি মক্কী, অথচ সেই স্বপ্ন মদীনার সময়ের। তৃতীয় একটি বর্ণনা এসেছে সাহল ইবন সাদ প্রমুখ থেকে: নবী ﷺ-কে দেখানো হয়েছিল, কিছু লোক তাঁর মিম্বারে লাফিয়ে উঠছে। ইবন আতিয়া এই ব্যাখ্যাকে প্রশ্নবিদ্ধ মনে করেছেন; সামনে এটি নিয়ে আলাদা করে সাবধানে কথা বলতে হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Tree in the Fire",
          "bn": "আগুনের ভেতরের গাছ"
        },
        "p": [
          {
            "en": "The verse pairs the sight with 'the accursed tree in the Qur'an.' Ibn Abbas, in the report al-Bukhari records, and the authorities who followed him, identify it plainly: it is the tree of Zaqqum. As-Sa'di places it 'growing at the root of the Blaze,' and at-Tabari chooses this reading as the sound one, citing the agreement of the authorities of interpretation. Telling people of a tree that lives inside the Fire was itself a strain on belief, one more thing the mind was asked to accept on the word of the Messenger.",
            "bn": "আয়াত এই দৃশ্যের সঙ্গে জুড়ে দেয় 'কুরআনে উল্লেখিত অভিশপ্ত গাছ'। বুখারীর বর্ণনায় ইবন আব্বাস, আর তাঁর পথ ধরে পরের ইমামরা, গাছটিকে সোজাসুজি চিনিয়ে দেন: এ হলো জাক্কুম গাছ। সাদীর ভাষায় গাছটি 'জাহান্নামের তলদেশে জন্মায়'। তাবারী তাফসীরের ইমামদের ইজমার কথা টেনে এই মতকেই সঠিক বলে গ্রহণ করেন। আগুনের ভেতরে বেঁচে থাকা গাছের কথা শোনানোই ছিল বিশ্বাসের ওপর এক চাপ। মনকে আরও একটি জিনিস মেনে নিতে বলা হলো, শুধু রাসূলের কথার ওপর ভরসা করে।"
          },
          {
            "en": "The narration sits directly on the verse. Al-Bukhari records from Ibn Abbas, on the words 'the vision which We showed you,' that 'it was an actual eyewitness which was shown to Allah's Messenger ﷺ during the night he was taken on a journey; and the cursed tree is the tree of Az-Zaqqum.' At-Tirmidhi records the same report and graded it sound. It is the one hadith the commentators lean on here, and it fixes both halves of the verse at once: a waking sight, and a real tree named in the Qur'an.",
            "bn": "বর্ণনাটি সরাসরি এই আয়াত নিয়েই। বুখারী ইবন আব্বাস থেকে বর্ণনা করেন, 'আমি তোমাকে যে দৃশ্য দেখিয়েছি' কথাটি সম্পর্কে তিনি বলেছেন: 'এ ছিল চোখে দেখা বাস্তব দৃশ্য, যা রাসূলুল্লাহ ﷺ-কে দেখানো হয়েছিল সেই রাতে, যে রাতে তাঁকে মিরাজের সফরে নেওয়া হয়; আর অভিশপ্ত গাছ হলো জাক্কুম গাছ।' তিরমিযীও একই বর্ণনা এনেছেন এবং একে সহীহ বলেছেন। এখানে তাফসীরকারেরা এই একটি হাদিসের ওপরই ভর করেন, আর এটি আয়াতের দুই অংশই একসঙ্গে পাকা করে দেয়: জেগে থেকে দেখা দৃশ্য, আর কুরআনে নাম নেওয়া এক সত্যিকারের গাছ।"
          },
          {
            "en": "A careful point about the word 'accursed.' Al-Qurtubi observes that the Qur'an nowhere pronounces a curse on this tree as such; rather Allah cursed the disbelievers who eat from it, so the phrase means the tree whose eaters are accursed. He and al-Baghawi add that the Arabs called any harmful, repugnant food 'accursed.' A minority reading, related from Ibn Abbas, took the tree to be the kashuth, a creeper that winds over trees and dries them out; the majority stayed with Zaqqum.",
            "bn": "'অভিশপ্ত' শব্দটি নিয়ে একটি সূক্ষ্ম কথা আছে। কুরতুবী খেয়াল করিয়ে দেন, কুরআন কোথাও এই গাছটিকে সরাসরি অভিশাপ দেয়নি। অভিশাপ দিয়েছেন আল্লাহ সেই কাফিরদের, যারা এ গাছ থেকে খাবে। তাই 'অভিশপ্ত গাছ' মানে সেই গাছ, যা খায় অভিশপ্তরা। তিনি ও বাগাভী আরও বলেন, আরবরা যেকোনো ক্ষতিকর, জঘন্য খাবারকে 'অভিশপ্ত' বলত। ইবন আব্বাস থেকে বর্ণিত অল্প কয়েকজনের একটি মত গাছটিকে কাশূস ধরে, এক ধরনের লতা, যা গাছ পেঁচিয়ে ধরে তাকে শুকিয়ে ফেলে। তবে অধিকাংশ আলিম জাক্কুমের মতেই থেকেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "How a Tree Became a Test",
          "bn": "গাছ যেভাবে পরীক্ষা হলো"
        },
        "p": [
          {
            "en": "Why should a tree divide people? Because of how the deniers met the news. Al-Baghawi and at-Tabari record that when they were warned of Zaqqum, Abu Jahl scoffed: Muhammad threatens you with a fire that burns stones, then claims a tree grows in it — and you know fire burns trees. Al-Qurtubi carries the same taunt and the man's next move: he called for dates and butter and told his companions, 'Zaqqum yourselves with this,' making a joke of the warning to blunt its edge.",
            "bn": "একটা গাছ মানুষকে দুই ভাগ করবে কেন? উত্তর আছে অস্বীকারকারীরা খবরটা যেভাবে নিয়েছিল তাতে। বাগাভী ও তাবারী লিখেছেন, জাক্কুমের ভয় দেখানো হলে আবু জাহল ঠাট্টা করে বলল: মুহাম্মদ তোমাদের এমন আগুনের ভয় দেখায় যা পাথর পর্যন্ত পোড়ায়, আবার বলে তার ভেতরে গাছ জন্মায়, অথচ তোমরা তো জানো আগুন গাছ পুড়িয়ে ফেলে। কুরতুবী একই বিদ্রূপ এনেছেন, সঙ্গে লোকটার পরের কাণ্ডও। সে খেজুর আর মাখন আনিয়ে সঙ্গীদের বলল, 'নাও, এ দিয়ে জাক্কুম খাও।' এভাবে সে সতর্কবাণীকে তামাশা বানিয়ে তার ধার ভোঁতা করতে চাইল।"
          },
          {
            "en": "The mockery had a second mouth. Al-Baghawi names Abdullah ibn az-Zibara, who said, 'Muhammad frightens us with Zaqqum, and we know no Zaqqum but butter and dates' — in the tongue of Yemen, al-Qurtubi explains, that is what the word meant. Both men may have said it. The lesson the commentators draw is not about them alone: a report from the unseen, met by a heart already set against it, becomes an occasion for ridicule, and the ridicule hardens the heart further into what it had chosen.",
            "bn": "বিদ্রূপ এসেছিল আরেকজনের মুখ থেকেও। বাগাভী নাম বলেন আবদুল্লাহ ইবন আয-যিবারার। সে বলেছিল, 'মুহাম্মদ আমাদের জাক্কুমের ভয় দেখায়, অথচ আমরা মাখন আর খেজুর ছাড়া কোনো জাক্কুম চিনি না।' কুরতুবী ব্যাখ্যা করেন, ইয়ামানের ভাষায় শব্দটার অর্থ ছিল এটাই। হয়তো দুজনেই কথাটা বলেছিল। তবে তাফসীরকাররা যে শিক্ষা বের করেন, তা শুধু এ দুজনকে নিয়ে নয়। গায়েবের কোনো খবর যখন আগে থেকেই বিমুখ হয়ে থাকা অন্তরে পৌঁছায়, তখন তা হয়ে ওঠে ঠাট্টার খোরাক। আর সেই ঠাট্টা অন্তরকে তার বেছে নেওয়া পথে আরও কঠিন করে তোলে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Warrant Against the Living",
          "bn": "জীবিত কারও বিরুদ্ধে নয়"
        },
        "p": [
          {
            "en": "This is where the disputed reading must be handled with care. A narration relates that the Prophet ﷺ was shown certain men — named in some reports as a clan — leaping upon his pulpit, and a few reporters read 'the accursed tree' as a lineage rather than Zaqqum. Ibn Kathir calls this identification odd and weak, and its chain 'very weak,' its narrator abandoned; al-Qurtubi calls it 'a weak, newly-introduced view,' noting the surah is Meccan while the claim would need it to be Medinan, which is not established.",
            "bn": "এবার সেই বিতর্কিত মতটি, যা খুব সাবধানে সামলাতে হয়। একটি বর্ণনায় আছে, নবী ﷺ-কে দেখানো হয়েছিল কিছু লোক তাঁর মিম্বারে লাফিয়ে উঠছে; কোনো কোনো বর্ণনায় তাদের একটি গোত্র বলে উল্লেখ করা হয়েছে। আর অল্প কয়েকজন বর্ণনাকারী 'অভিশপ্ত গাছ' বলতে জাক্কুম নয়, একটি বংশ বুঝেছেন। ইবন কাসীর এভাবে চিহ্নিত করাকে বলেন গরীব ও দুর্বল, এর সনদকে বলেন 'অত্যন্ত দুর্বল', আর এর বর্ণনাকারী পরিত্যক্ত। কুরতুবী একে বলেন 'এক দুর্বল, নতুন গজানো মত'। তিনি মনে করিয়ে দেন, সূরাটি মক্কী, অথচ এ দাবি টিকতে হলে সূরাটিকে মদীনী হতে হয়, আর তা প্রমাণিত নয়।"
          },
          {
            "en": "So this article holds to what the sources establish and refuses what they grade away. The verse names a tree in the Fire and a sight shown to the Prophet ﷺ, and it condemns the deniers who mocked them. It speaks only of what it names and licenses nothing against any living person, family or community. Ibn Kathir and at-Tabari both settled on Zaqqum by the agreement of the authorities; a report about any lineage that the scholars themselves graded weak cannot be turned, in our own voice, into a verdict on anyone alive.",
            "bn": "তাই এই লেখা শুধু সেটুকুই ধরে রাখে, যা সূত্রগুলো দিয়ে প্রমাণিত; আলিমরা যা দুর্বল বলে বাদ দিয়েছেন, তা এখানে নেওয়া হয়নি। আয়াত আগুনের ভেতরের এক গাছের নাম নেয়, নবী ﷺ-কে দেখানো এক দৃশ্যের কথা বলে, আর নিন্দা করে সেই অস্বীকারকারীদের, যারা এ নিয়ে ঠাট্টা করেছিল। আয়াতে যা আছে, আমরা ততটুকুই বলি। জীবিত কোনো মানুষ, পরিবার বা সম্প্রদায়ের বিরুদ্ধে কিছু বলার অনুমতি এতে নেই। ইবন কাসীর ও তাবারী দুজনেই ইমামদের ইজমার ভিত্তিতে জাক্কুমের মত গ্রহণ করেছেন। কোনো বংশ নিয়ে যে বর্ণনাকে আলিমরা নিজেরাই দুর্বল বলেছেন, তাকে আমরা নিজের মুখে জীবিত কারও বিরুদ্ধে রায় বানাতে পারি না।"
          }
        ]
      },
      {
        "h": {
          "en": "When Warning Hardens",
          "bn": "হুঁশিয়ারি যখন অন্তর শক্ত করে"
        },
        "p": [
          {
            "en": "The verse ends with a law of the heart: 'We threaten them, but it increases them not except in great transgression.' Ibn Kathir reads the threatening as Allah's warnings of punishment and reckoning, and the increase as the deniers being pushed further into their disbelief and misguidance — and he traces the cause to Allah's forsaking of those who had first forsaken Him. The same sun that softens wax hardens clay; the same warning that melts a yielding heart drives a stubborn heart deeper into what it fled.",
            "bn": "আয়াত শেষ হয় অন্তরের এক নিয়ম দিয়ে: 'আমি তাদের ভয় দেখাই, কিন্তু তাতে তাদের চরম অবাধ্যতাই কেবল বাড়ে।' ইবন কাসীরের মতে এই ভয় দেখানো হলো শাস্তি ও হিসাবের ব্যাপারে আল্লাহর হুঁশিয়ারি, আর বেড়ে যাওয়া মানে অস্বীকারকারীরা কুফর ও গোমরাহির আরও গভীরে চলে যায়। এর কারণও তিনি দেখান: যারা আগে আল্লাহকে ছেড়ে দিয়েছিল, আল্লাহও তাদের ছেড়ে দিয়েছেন। একই রোদ মোমকে নরম করে, আবার কাদামাটিকে শক্ত করে তোলে। একই হুঁশিয়ারি নরম অন্তরকে গলিয়ে দেয়, আর জেদি অন্তরকে আরও গভীরে ঠেলে দেয় সেখানে, যেখানে সে পালিয়ে গিয়েছিল।"
          },
          {
            "en": "As-Sa'di reads the closing words as the furthest reach of a heart in love with evil: warned, and growing only in tyranny and defiance. Yet he finds in the same verse a mercy hidden in restraint. This, he says, is why revelation states the great matters of the unseen in general terms rather than spelling out every overwhelming detail, for minds that have seen nothing like them might have stumbled had they been told in advance. Warning is measured out; it is meant to save, not to break.",
            "bn": "সাদীর মতে আয়াতের শেষ কথাগুলো দেখায়, মন্দকে ভালোবেসে ফেলা অন্তর কতদূর যেতে পারে: তাকে সতর্ক করা হয়, আর সে কেবল জুলুম ও হঠকারিতায় বাড়তে থাকে। তবু একই আয়াতে তিনি সংযমের ভেতরে লুকানো এক রহমতও খুঁজে পান। তিনি বলেন, এ কারণেই ওহি গায়েবের বড় বড় বিষয় সংক্ষেপে বলে, প্রতিটি বিস্ময়কর খুঁটিনাটি খুলে বলে না। যে মন এমন কিছু কখনো দেখেনি, আগেভাগে সব বলে দিলে সে হয়তো হোঁচট খেত। হুঁশিয়ারি দেওয়া হয় মেপে মেপে; উদ্দেশ্য বাঁচানো, ভেঙে দেওয়া নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Hearts, One Report",
          "bn": "এক খবর, দুই হৃদয়"
        },
        "p": [
          {
            "en": "The whole verse turns on a single fact: the same news reached different hearts and sorted them. Al-Qurtubi preserves the image of the other response. When Abu Bakr was told, the morning after the Night Journey, that his companion claimed to have reached Jerusalem and returned in a night, he answered, 'If he said it, he has spoken the truth' — and asked only to have it described. He believed the report on the strength of who carried it, and by that he was named as-Siddiq, the one who affirms the truth.",
            "bn": "গোটা আয়াত একটি সত্যকে ঘিরে: একই খবর ভিন্ন ভিন্ন অন্তরে পৌঁছে তাদের আলাদা করে দিল। অন্য রকম সাড়াটির ছবিও কুরতুবী ধরে রেখেছেন। মিরাজের পরের সকালে আবু বকর (রাঃ)-কে বলা হলো, তাঁর সঙ্গী দাবি করছেন, এক রাতেই তিনি বায়তুল মুকাদ্দাস গিয়ে ফিরে এসেছেন। তিনি বললেন, 'তিনি যদি এ কথা বলে থাকেন, তবে সত্যই বলেছেন।' তারপর শুধু চাইলেন, তিনি যেন সেটার বর্ণনা দেন। কে খবরটা এনেছেন, সেটা দেখেই তিনি তা বিশ্বাস করলেন, আর এ কারণেই তাঁর নাম হলো সিদ্দীক, যিনি সত্যকে সত্য বলে মেনে নেন।"
          },
          {
            "en": "That is the trial the verse leaves with the reader. Revelation still tells us of things the eye has not seen — the Fire, the tree, the scale, the meeting with our Lord. The mind cannot draw them, and it was never asked to. It was asked to trust the Lord who spoke. When the next hard truth arrives and your reason cannot picture it, you stand where those first hearers stood: soften and affirm, or scoff and harden. The sieve is still working, and each of us comes down on a side of it.",
            "bn": "আয়াত পাঠকের হাতে এই পরীক্ষাটাই রেখে যায়। ওহি আজও আমাদের এমন সব জিনিসের খবর দেয়, যা চোখ কখনো দেখেনি: জাহান্নাম, সেই গাছ, মিযান, রবের সঙ্গে সাক্ষাৎ। মন এগুলোর ছবি আঁকতে পারে না, আর তার কাছে তা কখনো চাওয়াও হয়নি। চাওয়া হয়েছে শুধু এটুকু: যে রব কথা বলেছেন, তাঁর ওপর ভরসা রাখা। পরের কোনো কঠিন সত্য যখন সামনে আসবে আর আপনার বুদ্ধি তার ছবি কল্পনা করতে পারবে না, তখন আপনি দাঁড়াবেন সেই প্রথম শ্রোতাদের জায়গায়: হয় নরম হয়ে মেনে নেবেন, নয়তো ঠাট্টা করে শক্ত হয়ে যাবেন। চালুনি আজও চলছে, আর আমরা প্রত্যেকেই তার কোনো না কোনো পাশে গিয়ে পড়ি।"
          }
        ]
      }
    ]
  },
  "17:61": {
    "sections": [
      {
        "h": {
          "en": "After a Warning Went Unheeded",
          "bn": "সতর্কবাণী উপেক্ষার পরে"
        },
        "p": [
          {
            "en": "Wa-idh qulna lil-mala'ikati sjudu li-Adam: and when We said to the angels, prostrate to Adam. The verse follows straight on from 17:60, which ends with a warning that only increases the deniers in great transgression. At-Tabari reads the link from there. Allah tells His Prophet ﷺ: remember, Muhammad, how far these polytheists have gone in their error, growing more defiant towards their Lord the more He warns them, and so making good the claim of their enemy, who is also their father's enemy.",
            "bn": "ওয়া ইয কুলনা লিল-মালাইকাতিসজুদূ লি-আদাম: আর যখন আমি ফেরেশতাদের বললাম, আদমকে সিজদা করো। আয়াতটি এসেছে ঠিক ১৭:৬০-এর পরে, যার শেষ কথা হলো, সতর্কবাণী অস্বীকারকারীদের চরম অবাধ্যতাই কেবল বাড়ায়। তাবারী সংযোগটা সেখান থেকেই পড়েন। আল্লাহ তাঁর নবী ﷺ-কে বলছেন: হে মুহাম্মাদ, স্মরণ করো, এই মুশরিকরা নিজেদের গোমরাহিতে কতদূর এগিয়েছে। তিনি যত সতর্ক করেন, রবের প্রতি তাদের ঔদ্ধত্য তত বাড়ে। এভাবে তারা সত্য করে দেখায় তাদের শত্রুর দাবি, যে তাদের পিতারও শত্রু।"
          },
          {
            "en": "That claim, at-Tabari says, is the one Iblis made when his Lord commanded him to prostrate and he disobeyed, out of envy and arrogance: if You delay me to the Day of Resurrection, I will master his offspring, all but a few (17:62). The polytheists, he adds, confirmed Iblis's opinion of them, opposed their Lord's command and followed their enemy's. Al-Qurtubi gives the same sense, and a second link: Satan had already been named as man's enemy, most plainly at 17:53, so the talk was drawn on to Adam (AS).",
            "bn": "তাবারী বলেন, দাবিটা ইবলীসের। রব তাকে সিজদার আদেশ দিলে হিংসা আর অহংকারে সে নাফরমানি করেছিল এবং বলেছিল: আপনি যদি আমাকে কিয়ামত পর্যন্ত অবকাশ দেন, তবে অল্প কয়েকজন ছাড়া তার বংশধরদের আমি কবজা করে ফেলব (১৭:৬২)। তাবারী যোগ করেন, মুশরিকরা তাদের সম্পর্কে ইবলীসের ধারণাকেই সত্য প্রমাণ করেছে। রবের আদেশ অমান্য করে তারা শত্রুর আদেশ মেনেছে। কুরতুবীও একই অর্থ দেন, সঙ্গে আরেকটি সংযোগ। শয়তানকে আগেই মানুষের শত্রু বলা হয়েছে, সবচেয়ে স্পষ্টভাবে ১৭:৫৩ আয়াতে। তাই কথা গড়িয়ে আদম (আঃ)-এর প্রসঙ্গে এসেছে।"
          },
          {
            "en": "As-Sa'di puts the purpose from the reader's side: Allah alerts His servants to how fierce Satan's enmity is and how eager he is to lead them astray. Ibn Kathir calls it an ancient enmity, dating from the creation of Adam. The scene is told in several surahs, and shipped articles on 7:12, 15:33, 18:50 and 38:76 already treat much of it, so this article stays with what al-Isra adds. The verse describes Iblis and, in at-Tabari's reading, the deniers of Makkah; it licenses nothing against any living person or community.",
            "bn": "সা'দী উদ্দেশ্যটা বলেন পাঠকের দিক থেকে। আল্লাহ তাঁর বান্দাদের সতর্ক করছেন, শয়তানের শত্রুতা কত তীব্র আর তাদের পথভ্রষ্ট করতে সে কতটা মরিয়া। ইবন কাসীর একে বলেন পুরনো শত্রুতা, যার শুরু আদমের সৃষ্টির সময় থেকে। দৃশ্যটি কয়েকটি সূরায় এসেছে। ৭:১২, ১৫:৩৩, ১৮:৫০ আর ৩৮:৭৬ আয়াতের প্রকাশিত প্রবন্ধে এর অনেকটাই আলোচিত। তাই এখানে কেবল সেটুকু, যা সূরা ইসরা নতুন যোগ করে। আয়াতটি ইবলীসের কথা বলে, আর তাবারীর পাঠে মক্কার অস্বীকারকারীদের কথা। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Eight Shared Words, a New Close",
          "bn": "আট শব্দ এক, শেষটা নতুন"
        },
        "p": [
          {
            "en": "The first eight Arabic words of this verse, from wa-idh to illa Iblis, stand word for word at the opening of 2:34, 18:50 and 20:116. Each surah then closes the sentence differently. In 2:34 he refused, was arrogant and was of the disbelievers. In 20:116, simply, he refused. In 18:50 he was of the jinn and departed from his Lord's command. Only here does the line end with Iblis speaking: qala a-asjudu li-man khalaqta tinan, he said, shall I prostrate to one You created of clay? Five words, and all of them his.",
            "bn": "এ আয়াতের প্রথম আটটি আরবি শব্দ, ওয়া ইয থেকে ইল্লা ইবলীস পর্যন্ত, হুবহু একই রূপে আছে ২:৩৪, ১৮:৫০ আর ২০:১১৬ আয়াতের শুরুতে। তারপর প্রতিটি সূরা বাক্যটা শেষ করে আলাদাভাবে। ২:৩৪-এ সে অস্বীকার করল, অহংকার করল এবং কাফিরদের অন্তর্ভুক্ত হলো। ২০:১১৬-এ শুধু এটুকু: সে অস্বীকার করল। ১৮:৫০-এ সে ছিল জিনদের একজন, আর রবের আদেশ থেকে বেরিয়ে গেল। কেবল এখানেই বাক্যের শেষে ইবলীস নিজে কথা বলে: কালা আ-আসজুদু লিমান খালাকতা তীনা, সে বলল, যাকে আপনি মাটি থেকে বানিয়েছেন, তাকে আমি সিজদা করব? পাঁচটি শব্দ, সবগুলোই তার নিজের।"
          },
          {
            "en": "Elsewhere the same stance is a statement. In 7:12 and 38:76 he says, I am better than him, You created me from fire and created him from clay. In 15:33 it is a flat refusal: never would I prostrate to a human You created from ringing clay of altered black mud. Here it is folded into a question, and only the clay is named. The fire and the word better are left unsaid. The commentators supply them: Ibn Kathir sets 7:12 beside the verse, and as-Sa'di adds that he claimed to be better because he was made of fire.",
            "bn": "অন্য জায়গায় একই মনোভাব এসেছে সোজা ঘোষণায়। ৭:১২ ও ৩৮:৭৬ আয়াতে সে বলে, আমি তার চেয়ে উত্তম, আমাকে আপনি আগুন থেকে আর তাকে মাটি থেকে সৃষ্টি করেছেন। ১৫:৩৩ আয়াতে সরাসরি প্রত্যাখ্যান: পচা কালো কাদার শুকনো ঠনঠনে মাটি থেকে যে মানুষকে আপনি বানিয়েছেন, তাকে আমি কখনো সিজদা করার নই। এখানে কথাটা ভাঁজ করে রাখা হয়েছে প্রশ্নের ভেতরে, আর নাম এসেছে শুধু মাটির। আগুনের কথা নেই, উত্তম শব্দটাও নেই। তাফসীরকারেরা সেটুকু পূরণ করে দেন। ইবন কাসীর আয়াতটির পাশে ৭:১২ রাখেন। সা'দী যোগ করেন, আগুনের তৈরি বলে সে নিজেকে উত্তম দাবি করত।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked, but Not to Learn",
          "bn": "প্রশ্ন, তবে জানার জন্য নয়"
        },
        "p": [
          {
            "en": "What kind of question is it? Al-Qurtubi names it in three words: wa-hadha istifham inkar, and this is a question of denial. It does not seek information. It rejects the thing it asks about. The Muyassar agrees and adds the tone: he refused to prostrate, saying it by way of denial and arrogance, shall I prostrate to this weakling, created from clay? The word weak is the Muyassar's gloss, not the verse's, but it catches what the hamza of a-asjudu carries here: not puzzlement, but scorn.",
            "bn": "প্রশ্নটা কোন ধরনের? কুরতুবী তিনটি শব্দে নাম দেন: ওয়া হাযা ইসতিফহামু ইনকার, এটি অস্বীকারের প্রশ্ন। এতে কিছু জানতে চাওয়া হয় না। যা নিয়ে প্রশ্ন, সেটাকেই নাকচ করা হয়। মুয়াসসার একমত, আর সুরটাও ধরিয়ে দেয়। সে সিজদা করতে অস্বীকার করল এবং অস্বীকার ও অহংকারের ভঙ্গিতে বলল: মাটির তৈরি এই দুর্বলটাকে আমি সিজদা করব? দুর্বল শব্দটা মুয়াসসারের ব্যাখ্যা, আয়াতের নয়। তবে আ-আসজুদু শব্দের প্রশ্নবোধক হামযা এখানে যা বহন করে, শব্দটা তা ঠিকই ধরে। এতে বিস্ময় নেই, আছে তাচ্ছিল্য।"
          },
          {
            "en": "Ibn Kathir names the same two feelings from the other side. Iblis was arrogant and refused to prostrate to him, iftikharan 'alayhi wa-htiqaran lahu: boasting over him and holding him in contempt. At-Tabari, explaining the clause, calls him al-jahil, the ignorant one, who boasts over Adam that he himself was created from fire and Adam from clay. So the commentators agree on what the question was for. It was a verdict in the grammar of a question, one that already knew its own answer.",
            "bn": "একই দুটি অনুভূতি ইবন কাসীর ধরেন অন্য দিক থেকে। ইবলীস অহংকার করল আর তাঁকে সিজদা করতে অস্বীকার করল, ইফতিখারান আলাইহি ওয়াহতিকারান লাহু: তাঁর উপর বড়াই করে আর তাঁকে তুচ্ছ জ্ঞান করে। বাক্যাংশটি ব্যাখ্যা করতে গিয়ে তাবারী তাকে বলেন আল-জাহিল, সেই মূর্খ, যে আদমের উপর বড়াই করে যে সে নিজে আগুনের তৈরি আর আদম মাটির। প্রশ্নটা কিসের জন্য ছিল, সে ব্যাপারে তাফসীরকারেরা তাই একমত। এটা ছিল প্রশ্নের ব্যাকরণে বাঁধা এক রায়। উত্তর তার আগে থেকেই জানা।"
          }
        ]
      },
      {
        "h": {
          "en": "Tinan, With Its Preposition Gone",
          "bn": "তীনা: অব্যয়টি যেখানে ঝরে গেছে"
        },
        "p": [
          {
            "en": "The last word is tinan, clay, and at-Tabari pauses on its grammar. The sense, he says, is li-man khalaqtahu min tin, one whom You created from clay. When the preposition min was dropped, the verb khalaqta took hold of the noun directly, and so it stands in the accusative. Al-Qurtubi, as-Sa'di and al-Baghawi gloss the word the same way, ay min tin, that is, from clay. None of the commentators fetched for this verse offers another parsing, so the meaning is settled: Adam is described by the stuff he was made from.",
            "bn": "শেষ শব্দটি তীনা, মাটি। তাবারী এর ব্যাকরণে একটু থামেন। তাঁর মতে অর্থ হলো লিমান খালাকতাহু মিন তীন, যাকে আপনি মাটি থেকে সৃষ্টি করেছেন। মিন অব্যয়টি বাদ পড়ায় খালাকতা ক্রিয়া সরাসরি বিশেষ্যটিকে আঁকড়ে ধরেছে, তাই শব্দটি যবরযুক্ত। কুরতুবী, সা'দী আর বাগাভী শব্দটির একই ব্যাখ্যা দেন: আই মিন তীন, অর্থাৎ মাটি থেকে। এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর ভিন্ন কোনো বিশ্লেষণ দেয় না। অর্থ তাই স্থির। আদমকে এখানে চেনানো হচ্ছে তাঁর গড়ার উপাদান দিয়ে।"
          },
          {
            "en": "That is the whole of Iblis's description of him. The command, as 15:29 and 38:72 report it, was tied to more than clay: when I have proportioned him and breathed into him of My spirit, fall down to him in prostration. The angels bowed to what Allah had made of the clay; Iblis looked only at the clay. And 17:70, a few verses on, says what the children of Adam were given: We have certainly honoured the children of Adam. The single word tinan leaves all of that out.",
            "bn": "আদম সম্পর্কে ইবলীসের বর্ণনা এটুকুই। অথচ ১৫:২৯ ও ৩৮:৭২ আয়াতে আদেশটা কেবল মাটির সঙ্গে বাঁধা ছিল না: যখন আমি তাকে সুঠাম করব আর তার মধ্যে আমার রূহ ফুঁকে দেব, তখন তোমরা তার সামনে সিজদায় লুটিয়ে পড়বে। মাটি দিয়ে আল্লাহ যা গড়েছেন, ফেরেশতারা সিজদা করেছিল সেটাকে। ইবলীস দেখেছিল শুধু মাটি। কয়েক আয়াত পরে ১৭:৭০ জানায় আদমসন্তানকে কী দেওয়া হয়েছে: আমি অবশ্যই আদমসন্তানকে সম্মানিত করেছি। তীনা শব্দটি এর সবকিছুই বাদ দিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Clay Iblis Carried",
          "bn": "ইবলীসের হাতে আনা মাটি"
        },
        "p": [
          {
            "en": "At-Tabari adds a report that reads the clause another way. Through his chain, from Ibn Humayd through Ya'qub and Ja'far to Sa'id ibn Jubayr, he relays from Ibn Abbas (RA): the Lord of Might sent Iblis, who took from adim al-ard, the surface of the earth, from its sweet soil and its salt, and from it Allah created Adam. Whatever was created from the sweet, the report goes on, is bound for felicity even if born of two disbelievers, and whatever from the salt is bound for wretchedness even if born of two prophets.",
            "bn": "তাবারী একটি বর্ণনা যোগ করেন, যা বাক্যাংশটি অন্যভাবে পড়ে। ইবন হুমাইদ থেকে ইয়াকূব ও জা'ফর হয়ে সাঈদ ইবন জুবাইর পর্যন্ত নিজের সনদে তিনি ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: মহাপরাক্রমশালী রব ইবলীসকে পাঠালেন। সে আদীমুল আরদ, অর্থাৎ পৃথিবীর উপরিভাগ থেকে মাটি নিল, তার মিষ্টি অংশ থেকেও, লোনা অংশ থেকেও। সেই মাটি থেকে আল্লাহ আদমকে সৃষ্টি করলেন। বর্ণনায় আরও আছে, মিষ্টি মাটি থেকে যা সৃষ্টি, তা সৌভাগ্যের দিকে চলে, যদিও সে দুই কাফিরের সন্তান হয়। আর লোনা মাটি থেকে যা সৃষ্টি, তা দুর্ভাগ্যের দিকে চলে, যদিও সে দুই নবীর সন্তান হয়।"
          },
          {
            "en": "Then comes the link to this verse. That, says the report, is why Iblis said, shall I prostrate to one You created of clay: meaning, this clay, I am the one who brought it. And that, at-Tabari's version adds, is why Adam was so named, because he was created from adim al-ard. Al-Baghawi relays the same from Sa'id ibn Jubayr from Ibn Abbas, with Iblis taking a handful of the earth's dust, and glosses the clause in the same words: You created him from clay that I brought.",
            "bn": "এরপর আসে এ আয়াতের সঙ্গে সংযোগ। বর্ণনা বলে, এজন্যই ইবলীস বলেছিল, যাকে আপনি মাটি থেকে বানিয়েছেন, তাকে আমি সিজদা করব? অর্থাৎ এই মাটি তো আমিই এনেছি। তাবারীর বর্ণনায় আরও আছে, এ কারণেই আদমের নাম আদম, কারণ তাঁকে সৃষ্টি করা হয়েছে আদীমুল আরদ থেকে। বাগাভীও সাঈদ ইবন জুবাইরের মাধ্যমে ইবন আব্বাস (রাঃ) থেকে একই কথা আনেন। তাঁর বর্ণনায় ইবলীস নেয় পৃথিবীর এক মুঠো ধুলো। বাক্যাংশটির ব্যাখ্যাও তিনি দেন একই ভাষায়: যে মাটি আমি এনেছি, তা থেকেই আপনি তাকে বানিয়েছেন।"
          },
          {
            "en": "This is a saying of Ibn Abbas, not words raised to the Prophet ﷺ, and neither at-Tabari nor al-Baghawi grades it. It gives Iblis's scorn a personal edge: he looked down on the clay he had carried himself. That is an early reading worth knowing, and no more; the verse makes its point without it. Neither commentator draws anything from its line about felicity, and it tells no one how any particular person will end. The handful taken from the whole earth is treated in the shipped article on 15:28.",
            "bn": "এটি ইবন আব্বাস (রাঃ)-এর বক্তব্য, নবী ﷺ পর্যন্ত পৌঁছানো কথা নয়। তাবারী বা বাগাভী কেউই এর মান নির্ণয় করেননি। বর্ণনাটি ইবলীসের তাচ্ছিল্যে একটা ব্যক্তিগত ধার যোগ করে: যে মাটি সে নিজে বয়ে এনেছিল, সেটাকেই সে হেয় করল। এটি জানার মতো একটি প্রাচীন পাঠ, এর বেশি কিছু নয়। আয়াত এর উপর ভর না দিয়েই নিজের কথা বলে। সৌভাগ্য ও দুর্ভাগ্যের অংশ থেকে দুই তাফসীরকারের কেউ কিছু বের করেননি, আর কোনো নির্দিষ্ট মানুষের শেষ পরিণতি এ থেকে জানা যায় না। পুরো পৃথিবী থেকে নেওয়া এক মুঠো মাটির কথা ১৫:২৮ আয়াতের প্রকাশিত প্রবন্ধে আলোচিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Envy Beneath the Scorn",
          "bn": "তাচ্ছিল্যের নিচে হিংসা"
        },
        "p": [
          {
            "en": "At-Tabari names the motive in two words: hasadan wa-stikbaran, out of envy and arrogance. The arrogance is on the surface of the question. The envy shows in the very next verse, where Iblis says what the clay talk was covering: do You see this one whom You have honoured above me? (17:62). So the objection was never really about the material. It was about the honour given to another. The talk of clay let him object to a gift without having to say that he begrudged it.",
            "bn": "তাবারী মূল কারণটা বলেন দুই শব্দে: হাসাদান ওয়াসতিকবারান, হিংসা আর অহংকারে। অহংকার প্রশ্নের গায়েই লেগে আছে। হিংসা ধরা পড়ে ঠিক পরের আয়াতে, যেখানে মাটির কথার আড়ালে যা ছিল, ইবলীস তা মুখে আনে: আপনি কি দেখছেন, একে আপনি আমার উপর সম্মান দিয়েছেন? (১৭:৬২)। আপত্তিটা তাই আসলে উপাদান নিয়ে ছিল না, ছিল অন্যকে দেওয়া সম্মান নিয়ে। মাটির কথা তুলে সে একটা দানের বিরুদ্ধে আপত্তি জানাতে পারল, অথচ মুখে বলতে হলো না যে দানটা তার সহ্য হচ্ছে না।"
          },
          {
            "en": "Ibn Kathir, reaching that next verse, notes how Iblis speaks: to his Lord, with audacity and disbelief, jur'atan wa-kufran. And he sets beside it a short clause about Allah: wa-r-Rabbu yahlumu wa-yunzir, and the Lord is forbearing and grants respite. The insolence is answered at first by patience, not by an instant end. What Iblis then threatens, and how Allah replies to him in 17:63 to 17:65, belongs to those verses; the shipped article on 17:64 treats the voice, the riders and the share in wealth and children.",
            "bn": "পরের আয়াতে পৌঁছে ইবন কাসীর লক্ষ করেন ইবলীস কীভাবে কথা বলছে: নিজের রবের সঙ্গে, ধৃষ্টতা আর কুফরি নিয়ে, জুরআতান ওয়া কুফরান। তার পাশেই তিনি আল্লাহ সম্পর্কে ছোট একটি বাক্যাংশ রাখেন: ওয়ার-রাব্বু ইয়াহলুমু ওয়া ইউনযির, আর রব সহনশীল, তিনি অবকাশ দেন। ঔদ্ধত্যের প্রথম জবাব তাই ধৈর্য, তাৎক্ষণিক শেষ নয়। এরপর ইবলীস যে হুমকি দেয় আর ১৭:৬৩ থেকে ১৭:৬৫ আয়াতে আল্লাহ তাকে যে জবাব দেন, তা ওই আয়াতগুলোর বিষয়। কণ্ঠস্বর, অশ্বারোহী বাহিনী আর সম্পদ ও সন্তানে ভাগ বসানোর কথা আছে ১৭:৬৪ আয়াতের প্রকাশিত প্রবন্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question Left Unanswered",
          "bn": "জবাবহীন রেখে দেওয়া প্রশ্ন"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an, in its comment filed with 17:62, says Iblis said two things in refusing. The first is the claim in this verse: Adam was made of mud and he of fire, so why should mud be preferred? It calls the question an effort to find out the wisdom of the order before complying, something a person under command has no right to ask. A master, it observes, does not let a servant refuse a task until its purpose is explained. So the question was treated as unworthy of a reply, and none was given.",
            "bn": "মাআরিফুল কুরআন ১৭:৬২ আয়াতের সঙ্গে রাখা আলোচনায় বলে, অস্বীকারের সময় ইবলীস দুটি কথা বলেছিল। প্রথমটি এটাই: আদম কাদার তৈরি আর সে আগুনের, তাহলে কাদাকে কেন অগ্রাধিকার দেওয়া হবে? মাআরিফের মতে প্রশ্নটা ছিল আদেশ মানার আগে তার হিকমত জেনে নেওয়ার চেষ্টা, আর আদিষ্ট ব্যক্তির এমন দাবি করার অধিকার নেই। মনিব তার চাকরকে এ সুযোগ দেয় না যে কাজের উদ্দেশ্য বুঝিয়ে না দিলে সে কাজটা করবে না। তাই প্রশ্নটাকে জবাবের যোগ্য ধরা হয়নি, কোনো জবাবও দেওয়া হয়নি।"
          },
          {
            "en": "Besides, Ma'arif adds, the answer is plain already: to rank one thing above another is the right of the One who created and nurtured all of them, and whatever He declares superior becomes so. Iblis's second claim, that he would lead Adam's offspring astray, is the one Allah does answer, in the verses that follow. As-Sa'di, for his part, does not argue the analogy again here. He says only that the corruption of this false analogy has been shown before from several angles; the shipped article on 38:76 sets out his answer.",
            "bn": "তা ছাড়া, মাআরিফ যোগ করে, জবাব তো এমনিতেই স্পষ্ট। একটিকে আরেকটির উপর মর্যাদা দেওয়ার অধিকার তাঁরই, যিনি সবাইকে সৃষ্টি করেছেন ও লালন করেছেন। তিনি যাকে উত্তম ঘোষণা করেন, সেটাই উত্তম হয়ে যায়। ইবলীসের দ্বিতীয় দাবি ছিল, সে আদমের বংশধরদের পথভ্রষ্ট করবে। সেটির জবাব আল্লাহ দিয়েছেন পরের আয়াতগুলোতে। সা'দী এখানে উপমার যুক্তি নিয়ে আর তর্কে যান না। তিনি শুধু বলেন, এই বাতিল কিয়াসের ভ্রান্তি আগেই নানা দিক থেকে দেখানো হয়েছে। তাঁর সেই জবাব ৩৮:৭৬ আয়াতের প্রকাশিত প্রবন্ধে আছে।"
          },
          {
            "en": "The point is narrow, and worth keeping narrow. Nothing in the commentaries faults asking as such, and this very surah records a question put to the Prophet ﷺ, about the ruh, and an answer to it (17:85). What Ma'arif singles out is a question made the price of obedience, the wisdom demanded first and the command obeyed only if the answer satisfies. Iblis's five words are that kind of question. They do not ask Allah to teach him. They ask Him to justify Himself, and they were left, rightly, without a reply.",
            "bn": "কথাটা সূক্ষ্ম, আর সূক্ষ্ম রাখাই ভালো। তাফসীরগুলোর কোথাও প্রশ্ন করাকে দোষ দেওয়া হয়নি। এই সূরাতেই নবী ﷺ-এর কাছে রূহ সম্পর্কে একটি প্রশ্ন এসেছে, আর তার জবাবও এসেছে (১৭:৮৫)। মাআরিফ আলাদা করে দেখান সেই প্রশ্ন, যাকে আনুগত্যের শর্ত বানানো হয়েছে: আগে হিকমত চাই, জবাব মনঃপূত হলে তবেই আদেশ মানব। ইবলীসের পাঁচ শব্দ ঠিক এমন প্রশ্ন। এগুলো আল্লাহর কাছে শিখতে চায় না। এগুলো চায় আল্লাহ নিজের পক্ষে কৈফিয়ত দিন। তাই সে প্রশ্ন যথার্থভাবেই জবাবহীন রয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Bow That Answers Him",
          "bn": "যে সিজদা তার জবাব"
        },
        "p": [
          {
            "en": "Two questions often raised here are left aside by the commentators fetched for this verse. Whether Iblis was an angel or of the jinn is stated at 18:50, and the shipped article there gives the positions. On the prostration itself, the Muyassar glosses the command as tahiyyatan wa-takriman, a greeting and an honour, and none of these texts calls it worship. Al-Qurtubi refers the reader back to his fuller treatment of Adam's creation under al-Baqara and al-An'am, which was not fetched here. None attaches a hadith to the verse.",
            "bn": "এখানে প্রায়ই যে দুটি প্রশ্ন ওঠে, এ আয়াতের জন্য সংগৃহীত তাফসীরগুলো সেগুলো তোলে না। ইবলীস ফেরেশতা ছিল নাকি জিন, তা ১৮:৫০ আয়াতে বলা আছে, আর সেখানকার প্রকাশিত প্রবন্ধে বিভিন্ন মত দেওয়া আছে। সিজদা প্রসঙ্গে মুয়াসসার আদেশটির ব্যাখ্যা দেয় তাহিয়্যাতান ওয়া তাকরীমান, অভিবাদন ও সম্মান হিসেবে। এসব তাফসীরের কোনোটি একে ইবাদত বলে না। কুরতুবী আদমের সৃষ্টি প্রসঙ্গে পাঠককে সূরা বাকারা ও সূরা আনআমে তাঁর বিস্তারিত আলোচনার দিকে ফিরিয়ে দেন, যা এখানে সংগ্রহ করা হয়নি। কোনো তাফসীরই আয়াতটির সঙ্গে কোনো হাদীস যুক্ত করেনি।"
          },
          {
            "en": "A general narration, not attached to this verse by any of them, sets the refusal beside every believer's sajdah. Muslim records in his Sahih (81) from Abu Hurayrah (RA) that the Messenger of Allah ﷺ said: when the son of Adam recites the verse of prostration and prostrates, Satan withdraws weeping and says, woe to him, the son of Adam was commanded to prostrate and he prostrated, so Paradise is his, and I was commanded to prostrate and I refused, so the Fire is mine.",
            "bn": "একটি সাধারণ বর্ণনা আছে, যা তাঁদের কেউ এ আয়াতের সঙ্গে যুক্ত করেননি, তবে এতে ইবলীসের অস্বীকারকে প্রত্যেক মুমিনের সিজদার পাশে রাখা হয়েছে। মুসলিম তাঁর সহীহ গ্রন্থে (৮১) আবূ হুরাইরা (রাঃ) থেকে বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: আদমসন্তান যখন সিজদার আয়াত তিলাওয়াত করে সিজদা করে, তখন শয়তান কাঁদতে কাঁদতে সরে যায় আর বলে, হায় তার দুর্ভাগ্য! আদমসন্তানকে সিজদার আদেশ দেওয়া হলো, সে সিজদা করল, তাই তার জন্য জান্নাত। আর আমাকে সিজদার আদেশ দেওয়া হয়েছিল, আমি অস্বীকার করলাম, তাই আমার জন্য জাহান্নাম।"
          },
          {
            "en": "Read beside 17:61, the narration turns the verse into a choice that each reader makes again. Iblis was given a clear command and met it with a question that measured, compared and refused. The believer, given the same kind of command, goes down without first asking what the ground is made of. Each time the forehead touches the earth, the clay Iblis scorned bows of its own will, and the question that was left without a reply is answered by the clay itself.",
            "bn": "১৭:৬১ আয়াতের পাশে রেখে পড়লে বর্ণনাটি আয়াতকে এমন এক বাছাইয়ে পরিণত করে, যা প্রত্যেক পাঠক নতুন করে করে। ইবলীস স্পষ্ট আদেশ পেয়েছিল, আর তার জবাব দিয়েছিল এমন এক প্রশ্নে, যা মেপেছে, তুলনা করেছে, তারপর অস্বীকার করেছে। মুমিন একই রকম আদেশ পেয়ে মাটি কিসের তৈরি তা আগে জিজ্ঞেস না করেই সিজদায় নেমে যায়। যতবার কপাল মাটি ছোঁয়, ইবলীস যে মাটিকে তুচ্ছ করেছিল, সেই মাটিই স্বেচ্ছায় নত হয়। যে প্রশ্নের কোনো জবাব দেওয়া হয়নি, তার জবাব দেয় মাটি নিজেই।"
          }
        ]
      }
    ]
  },
  "17:64": {
    "sections": [
      {
        "h": {
          "en": "The Reply to a Boast",
          "bn": "দম্ভের জবাব"
        },
        "p": [
          {
            "en": "This verse is the second half of a reply. In 17:61 Iblis refuses to prostrate to one created from clay, and in 17:62 he boasts: if You delay me to the Day of Resurrection, I will bring his descendants under my sway, all but a few. 17:63 answers: Go, and whoever of them follows you, Hell is the recompense of you all, an ample recompense. Ibn Kathir reads that Go as the granting of respite, citing 38:80 and 38:81, where Iblis is given time until the appointed day.",
            "bn": "এ আয়াত একটা জবাবের দ্বিতীয় অংশ। ১৭:৬১ আয়াতে ইবলীস মাটি থেকে তৈরি একজনকে সিজদা করতে অস্বীকার করে। ১৭:৬২ আয়াতে সে দম্ভ করে বলে: আপনি যদি আমাকে কিয়ামত পর্যন্ত অবকাশ দেন, তবে অল্প কয়েকজন ছাড়া তার বংশধরদের আমি কব্জা করে ফেলব। ১৭:৬৩ আয়াতে জবাব আসে: যাও, তাদের মধ্যে যে তোমার অনুসরণ করবে, জাহান্নামই তোমাদের সবার প্রতিফল, পূর্ণ প্রতিফল। ইবন কাসীর এই 'যাও' কথাটিকে অবকাশ মঞ্জুর করা হিসেবে পড়েন। প্রমাণ হিসেবে আনেন ৩৮:৮০ ও ৩৮:৮১ আয়াত, যেখানে ইবলীসকে নির্ধারিত দিন পর্যন্ত সময় দেওয়া হয়েছে।"
          },
          {
            "en": "Then 17:64 sets out, in four commands, the means Iblis may use: his voice, his riders and men on foot, a partnership in wealth and children, and his promises. Ma'arif al-Qur'an reads the passage as Allah's answer to the boast: even if Shaytan rallied his entire forces, he would have no control over Allah's sincere servants, which is what 17:65 goes on to say. The verse in between is a picture of those forces, drawn so that they can be recognised.",
            "bn": "তারপর ১৭:৬৪ আয়াত চারটি আদেশে সাজিয়ে দেয় ইবলীস কী কী উপায় কাজে লাগাতে পারে: তার আওয়াজ, তার অশ্বারোহী ও পদাতিক, সম্পদ ও সন্তানে অংশীদারি, আর তার প্রতিশ্রুতি। মাআরিফুল কুরআন পুরো অংশটিকে ওই দম্ভের জবাব হিসেবে পড়ে। শয়তান তার সব বাহিনী জড়ো করলেও আল্লাহর মুখলিস বান্দাদের উপর তার কোনো কর্তৃত্ব চলবে না, আর ১৭:৬৫ আয়াত ঠিক সেটাই বলে। মাঝখানের এ আয়াতটি সেই বাহিনীর ছবি, আঁকা হয়েছে যাতে তাকে চেনা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Commands That Are Warnings",
          "bn": "হুকুমের আড়ালে হুমকি"
        },
        "p": [
          {
            "en": "Wa-stafziz: unsettle. At-Tabari glosses it as make light and make foolish, from the Arab saying that someone istafazza another into this or that. Al-Qurtubi gives make slip and make light, and traces the word to cutting: a garment is said to tafazzaza when it tears apart. The sense, he says, is to make a person slip by cutting him off from the truth. The Muyassar says simply: make light of them.",
            "bn": "ওয়াসতাফযিয: টলিয়ে দাও। তাবারী এর অর্থ করেন হালকা করে ফেলা আর বোকা বানানো। আরবরা বলে, অমুক অমুককে এ কাজে ইসতাফাযযা করেছে, শব্দটা সেখান থেকে। কুরতুবীর ব্যাখ্যায় অর্থ পা পিছলে দেওয়া আর হালকা করা। শব্দের মূলে তিনি দেখান কেটে যাওয়া: কাপড় ছিঁড়ে আলাদা হলে বলা হয় তাফাযযাযা। তাঁর মতে ভাবটা হলো, মানুষকে সত্য থেকে কেটে আলাদা করে পিছলে দেওয়া। মুয়াসসার সোজা কথায় বলে: তাদের হালকা করে ফেলো।"
          },
          {
            "en": "Why would Allah command Iblis to do any of this? Al-Baghawi raises the question himself: how can these things be said when Allah says He does not command indecency (7:28)? His answer is that the words come by way of threat, like do what you will in 41:40. Al-Qurtubi calls istafziz a command of challenge to his inability: you cannot lead anyone astray and have no authority over anyone, so do what you like. Later he adds: a threat to Shaytan, or contempt for him and his followers.",
            "bn": "আল্লাহ কেন ইবলীসকে এসব করার আদেশ দেবেন? প্রশ্নটা বাগাভী নিজেই তোলেন। আল্লাহ তো বলেছেন তিনি অশ্লীলতার আদেশ দেন না (৭:২৮), তবে এসব কথা কীভাবে এল? তাঁর জবাব: এ কথাগুলো এসেছে হুমকি হিসেবে, যেমন ৪১:৪০ আয়াতে বলা হয়েছে, যা ইচ্ছা করো। কুরতুবী ইসতাফযিযকে বলেন অক্ষমতা দেখিয়ে দেওয়ার আদেশ: তুমি কাউকে পথভ্রষ্ট করতে পারো না, কারও উপর তোমার কর্তৃত্ব নেই, কাজেই যা খুশি করো। পরে তিনি যোগ করেন: এ আদেশ শয়তানের জন্য হুমকি, কিংবা তাকে ও তার অনুসারীদের তুচ্ছ করা।"
          },
          {
            "en": "Ibn Kathir reads the same words differently. He calls them a command of decree, of the kind 19:83 describes: We have sent the devils against the disbelievers, driving them on. In his reading Allah lets Iblis loose to use every power he has. So al-Baghawi and al-Qurtubi hear a threat, and Ibn Kathir hears a decree that permits a trial. As-Sa'di's summary sits with the trial: what is meant, he says, is that Allah has tested His servants with this open enemy who calls them to disobedience by his words and his deeds.",
            "bn": "ইবন কাসীর একই কথা পড়েন অন্যভাবে। তাঁর মতে এটি তাকদীরের আদেশ, ঠিক যেমন ১৯:৮৩ আয়াতে আছে: আমি কাফিরদের বিরুদ্ধে শয়তানদের ছেড়ে দিয়েছি, তারা তাদের উস্কে দেয়। তাঁর পাঠে আল্লাহ ইবলীসকে ছেড়ে দিচ্ছেন, যাতে সে তার সব ক্ষমতা খাটাতে পারে। অর্থাৎ বাগাভী ও কুরতুবী এখানে শোনেন হুমকি, আর ইবন কাসীর শোনেন এমন এক তাকদীর, যা একটা পরীক্ষার সুযোগ খুলে দেয়। সা'দীর সারকথা পরীক্ষার দিকেই: আসল উদ্দেশ্য হলো, আল্লাহ তাঁর বান্দাদের এই প্রকাশ্য দুশমন দিয়ে পরীক্ষা করেছেন, যে কথা ও কাজ দিয়ে তাদের আল্লাহর নাফরমানির দিকে ডাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Voice Is It?",
          "bn": "আওয়াজটা কার?"
        },
        "p": [
          {
            "en": "Bi-sawtika: with your voice. At-Tabari says the interpreters differed over which voice is meant. Some said the sound of singing and play: Mujahid, in two reports through Layth, glosses it as amusement and singing, and as play and amusement. Others said it is his calling people to obey him and disobey Allah. Ibn 'Abbas, in the report through 'Ali ibn Abi Talhah, says his voice is every caller who calls to disobedience of Allah, and Qatadah says simply: by your calling.",
            "bn": "বিসাওতিকা: তোমার আওয়াজ দিয়ে। তাবারী জানান, কোন আওয়াজ বোঝানো হয়েছে তা নিয়ে মুফাসসিরদের মতভেদ আছে। কেউ বলেছেন গান আর খেলাধুলার আওয়াজ। লাইসের সূত্রে মুজাহিদের দুটি বর্ণনায় এর অর্থ এসেছে আমোদ ও গান, আবার খেলা ও আমোদ। অন্যরা বলেছেন, এ হলো আল্লাহর নাফরমানি আর নিজের আনুগত্যের দিকে তার ডাক। আলী ইবন আবী তালহার বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, আল্লাহর নাফরমানির দিকে যে-ই ডাকে, সে-ই তার আওয়াজ। আর কাতাদা সংক্ষেপে বলেন: তোমার ডাক দিয়ে।"
          },
          {
            "en": "The others record the same split. Al-Qurtubi gives Ibn 'Abbas's every caller, Mujahid's singing, pipes and amusement, ad-Dahhak's the sound of the pipe, and a further view, said without a name: your whispering. Al-Baghawi has Ibn 'Abbas and Qatadah on the call to disobedience and Mujahid on singing and pipes. At-Tabari then gives his own choice: Allah did not single out one voice, so every voice that calls to Iblis and his work, against the call to obey Allah, is included.",
            "bn": "অন্য তাফসীরগুলোতেও একই ভাগ। কুরতুবী আনেন ইবন আব্বাস (রাঃ)-এর মত, যে-ই নাফরমানির দিকে ডাকে। মুজাহিদের মত: গান, বাঁশি আর আমোদ। দাহহাকের মত: বাঁশির আওয়াজ। আর নাম ছাড়া আরেকটি মত: তোমার ওয়াসওয়াসা দিয়ে। বাগাভীর কাছে ইবন আব্বাস (রাঃ) ও কাতাদা বলেন নাফরমানির দিকে ডাকের কথা, আর মুজাহিদ বলেন গান ও বাঁশির কথা। এরপর তাবারী নিজের মত দেন: আল্লাহ কোনো একটি আওয়াজকে আলাদা করে নির্দিষ্ট করেননি। কাজেই আল্লাহর আনুগত্যের ডাকের বিপরীতে যে আওয়াজই ইবলীস ও তার কাজের দিকে ডাকে, তা এর ভেতরে পড়ে।"
          },
          {
            "en": "Because Mujahid names singing and pipes, the verse has a place in the long debate over music. Al-Qurtubi, in the sixth of his questions on this verse, says it points to the prohibition of pipes, singing and amusement on Mujahid's reading, and that whatever is of Shaytan's voice or deed should be avoided. At-Tabari, as above, keeps the voice general. This article reports what the commentators said and does not settle that question. What every one of their glosses shares is the call to disobey.",
            "bn": "মুজাহিদ গান ও বাঁশির নাম নিয়েছেন বলে সংগীত নিয়ে দীর্ঘ বিতর্কে এ আয়াতের একটা জায়গা আছে। কুরতুবী এ আয়াতের ষষ্ঠ মাসআলায় বলেন, মুজাহিদের ব্যাখ্যা ধরলে আয়াতটি বাঁশি, গান ও আমোদ হারাম হওয়ার দিকে ইঙ্গিত করে, আর শয়তানের আওয়াজ বা কাজ যা কিছু, তা থেকে দূরে থাকা জরুরি। তাবারী, যেমনটা আগে এসেছে, আওয়াজকে ব্যাপক অর্থেই রাখেন। এ লেখা কেবল মুফাসসিরদের কথা তুলে ধরে, ওই প্রশ্নের মীমাংসা করে না। তাঁদের প্রতিটি ব্যাখ্যায় যা এক, তা হলো নাফরমানির দিকে ডাক।"
          }
        ]
      },
      {
        "h": {
          "en": "Riders, Walkers and Clamour",
          "bn": "সওয়ার, পদাতিক আর হইচই"
        },
        "p": [
          {
            "en": "Wa-ajlib 'alayhim: and rally against them. At-Tabari notes that ajlaba 'ala someone means to shout at him, and jalabah is noise; al-Qurtubi gives the root as driving animals with the driver's shouting, and ajlaba 'ala the enemy as gathering against them. Rajl is the plural of rajil, a man on foot, as sahb is of sahib. Hafs reads rajilika, with a kasrah, and al-Qurtubi and al-Baghawi call the two forms two dialects; al-Qurtubi records 'Ikrimah and Qatadah reading rijalika.",
            "bn": "ওয়া আজলিব আলাইহিম: আর তাদের বিরুদ্ধে জড়ো হয়ে চড়াও হও। তাবারী জানান, কারও উপর আজলাবা মানে তার উপর চিৎকার করা, আর জালাবা মানে শোরগোল। কুরতুবীর মতে মূল অর্থ হাঁকডাক দিয়ে পশু তাড়িয়ে নেওয়া, আর শত্রুর উপর আজলাবা মানে তাদের বিরুদ্ধে দল জড়ো করা। রাজল হলো রাজিল, অর্থাৎ পায়ে হাঁটা লোকের বহুবচন, যেমন সাহিবের বহুবচন সাহব। হাফস পড়েন রাজিলিকা, জীমে যের দিয়ে। কুরতুবী ও বাগাভী বলেন দুটোই আরবির দুই রূপ। কুরতুবী আরও জানান, ইকরিমা ও কাতাদা পড়েছেন রিজালিকা।"
          },
          {
            "en": "Who are these riders and walkers? Ibn 'Abbas, through 'Ali ibn Abi Talhah, says his horses are every rider in disobedience to Allah and his men every walker in it. Mujahid says whatever rider fights in disobedience to Allah is of Iblis's horses, and whatever man on foot in disobedience is of his men. Qatadah says he has horses and men from jinn and humans, those who obey him. Ma'arif al-Qur'an adds that this need not mean a literal cavalry, only his full force, though a literal force cannot be denied either.",
            "bn": "এই সওয়ার আর পদাতিক কারা? আলী ইবন আবী তালহার বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, আল্লাহর নাফরমানিতে যে-ই সওয়ার হয়ে চলে সে তার ঘোড়সওয়ার, আর যে পায়ে হেঁটে চলে সে তার পদাতিক। মুজাহিদ বলেন, আল্লাহর নাফরমানিতে যে সওয়ার লড়াই করে সে ইবলীসের অশ্বারোহী, আর নাফরমানিতে যে পায়ে হেঁটে চলে সে তার পদাতিক। কাতাদা বলেন, জিন ও মানুষের মধ্যে তার সওয়ার ও পদাতিক আছে, তারা তার আনুগত্য করে। মাআরিফুল কুরআন যোগ করে, এর মানে আক্ষরিক অশ্বারোহী বাহিনী হওয়া জরুরি নয়, তার পুরো শক্তিও হতে পারে। তবে আক্ষরিক বাহিনী থাকলেও তা অস্বীকার করা যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Partner in the Purse",
          "bn": "টাকার থলিতে অংশীদার"
        },
        "p": [
          {
            "en": "Wa-sharik-hum fi l-amwal: share with them in wealth. Mujahid: wealth they took from other than its lawful source, and whatever they spent outside its right. 'Ata' ibn Abi Rabah: the share in riba. Al-Hasan: he commanded them to earn it from what is foul and spend it on what is forbidden, which Ibn Kathir also gives as Qatadah's view. Ibn 'Abbas, in the report through 'Ali ibn Abi Talhah: all wealth used in disobedience to Allah.",
            "bn": "ওয়া শারিকহুম ফিল আমওয়াল: সম্পদে তাদের সঙ্গে অংশীদার হও। তাবারীর বর্ণনায় মুজাহিদ: যে সম্পদ তারা হালাল পথ ছাড়া অন্যভাবে পেয়েছে, আর যা তারা হকের বাইরে খরচ করেছে। আতা ইবন আবী রাবাহ: সুদের মধ্যে তার ভাগ। হাসান: শয়তান তাদের হুকুম দিয়েছে নোংরা পথে কামাতে আর হারাম পথে খরচ করতে। ইবন কাসীর এটাকে কাতাদারও মত বলেন। আর আলী ইবন আবী তালহার বর্ণনায় ইবন আব্বাস (রাঃ): আল্লাহর নাফরমানিতে লাগানো সব সম্পদ।"
          },
          {
            "en": "Others tied it to the customs of the Arabs before Islam. Ibn 'Abbas, through al-'Awfi and through Abu Salih, says it is the livestock they forbade themselves, the bahirah, sa'ibah and wasilah, set apart for other than Allah, and Qatadah says the same. Ad-Dahhak says it is what they slaughtered to their gods. At-Tabari will not narrow it: every wealth in which Allah is disobeyed, by earning, spending, sacrifice or any other way, is a partnership with Iblis. As-Sa'di widens it to withholding zakat, expiations and other due rights.",
            "bn": "অন্যরা একে জাহেলি যুগের আরব রীতির সঙ্গে মিলিয়েছেন। আওফী ও আবু সালিহের সূত্রে ইবন আব্বাস (রাঃ) বলেন, এ হলো সেসব গবাদিপশু, যা তারা নিজেদের জন্য হারাম করে নিয়েছিল: বাহীরা, সাইবা, ওয়াসীলা, যা আল্লাহ ছাড়া অন্যের নামে আলাদা করে রাখা হতো। কাতাদাও একই কথা বলেন। দাহহাক বলেন, তাদের দেবতাদের নামে যা জবাই হতো। তাবারী অর্থটাকে সংকীর্ণ করেন না। কামাই, খরচ, কুরবানি বা অন্য যেকোনোভাবে যে সম্পদে আল্লাহর নাফরমানি হয়, তা-ই ইবলীসের সঙ্গে অংশীদারি। সা'দী এর পরিধি আরও বাড়িয়ে আনেন যাকাত, কাফফারা আর অন্যান্য প্রাপ্য হক আটকে রাখা পর্যন্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "His Share in the Children",
          "bn": "সন্তানে তার ভাগ"
        },
        "p": [
          {
            "en": "Wal-awlad: and children. Here too at-Tabari records a spread. Ibn 'Abbas through al-'Awfi, Mujahid through several chains, and ad-Dahhak say children born of zina, ad-Dahhak adding that he means the people of shirk. Ibn 'Abbas, through 'Ali ibn Abi Talhah, says the children they killed and the forbidden things they did to them. Al-Hasan and Qatadah say they raised them as Magians, Jews and Christians, dyed in other than the dye of Islam. Ibn 'Abbas, through Abu Salih, says the names: 'Abd al-Harith, 'Abd Shams, 'Abd so-and-so.",
            "bn": "ওয়াল আওলাদ: আর সন্তানে। এখানেও তাবারী নানা মত তুলে ধরেন। আওফীর সূত্রে ইবন আব্বাস (রাঃ), কয়েক সূত্রে মুজাহিদ, আর দাহহাক বলেন: যিনার মাধ্যমে জন্ম নেওয়া সন্তান। দাহহাক যোগ করেন, এতে মুশরিকদের বোঝানো হয়েছে। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) বলেন: যে সন্তানদের তারা হত্যা করেছে, আর তাদের ব্যাপারে যেসব হারাম কাজ করেছে। হাসান ও কাতাদা বলেন: তারা তাদের অগ্নিপূজক, ইহুদি ও খ্রিস্টান বানিয়ে বড় করেছে, ইসলামের রঙ ছাড়া অন্য রঙে রাঙিয়েছে। আবু সালিহের সূত্রে ইবন আব্বাস (রাঃ) বলেন: নাম। আবদুল হারিস, আবদু শামস, আবদু অমুক।"
          },
          {
            "en": "At-Tabari again takes them all. Every child concerning whom Allah was disobeyed, by a name Allah dislikes, by being brought into a religion other than that which He approved, by zina with the mother, by being killed or buried alive, or anything else, falls under this sharing. Ibn Kathir calls that view sound and says each of the early scholars explained a part of the sharing. As-Sa'di adds failing to discipline children and raise them on good. Ma'arif al-Qur'an, relaying al-Qurtubi, adds raising them on unlawful income.",
            "bn": "তাবারী এবারও সব মত একসঙ্গে নেন। যে সন্তানের ব্যাপারে আল্লাহর নাফরমানি হয়েছে, আল্লাহ অপছন্দ করেন এমন নাম রেখে, তাঁর মনোনীত দ্বীন ছাড়া অন্য ধর্মে ঢুকিয়ে, তার মায়ের সঙ্গে যিনা করে, তাকে হত্যা করে বা জীবন্ত কবর দিয়ে, কিংবা অন্য যেকোনোভাবে, সবই এই অংশীদারির মধ্যে পড়ে। ইবন কাসীর এ মতকে যথার্থ বলেন। তাঁর ভাষায়, সালাফের প্রত্যেকে অংশীদারির একেকটা দিক ব্যাখ্যা করেছেন। সা'দী যোগ করেন সন্তানকে আদব না শেখানো আর ভালোর উপর গড়ে না তোলা। মাআরিফুল কুরআন কুরতুবীর বরাতে যোগ করে হারাম উপার্জনে তাদের লালনপালন।"
          },
          {
            "en": "One thing must be clear. At-Tabari's wording places the partnership with the one who disobeyed Allah in the child or through him; the child is where the wrong was done, not the one who did it. The same surah says no bearer of burdens bears another's burden (17:15). These glosses describe practices the commentators named in their own times. They license nothing against any child, whatever the circumstances of his birth, and nothing against any living person or community. The question they leave is the parent's own.",
            "bn": "একটা কথা পরিষ্কার থাকা দরকার। তাবারীর ভাষায় অংশীদারিটা তার, যে সন্তানের ব্যাপারে বা সন্তানকে দিয়ে আল্লাহর নাফরমানি করেছে। সন্তান সেখানে অন্যায়ের শিকার, অন্যায়কারী নয়। একই সূরায় আল্লাহ বলেছেন, কোনো বোঝা বহনকারী অন্যের বোঝা বইবে না (১৭:১৫)। এসব ব্যাখ্যা সেই রীতিগুলোর বর্ণনা, যা মুফাসসিররা তাঁদের সময়ে চিহ্নিত করেছেন। জন্মের পরিস্থিতি যা-ই হোক, কোনো সন্তানের বিরুদ্ধে এগুলো কিছুরই অনুমতি দেয় না। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধেও না। এগুলো যে প্রশ্ন রেখে যায়, তা মা-বাবার নিজের।"
          }
        ]
      },
      {
        "h": {
          "en": "A Name Said Beforehand",
          "bn": "আগেভাগে নেওয়া নাম"
        },
        "p": [
          {
            "en": "As-Sa'di reports that many commentators also place under this sharing the leaving of Allah's name at eating, drinking and intimacy: when Allah is not named, Shaytan takes part, as the hadith says. Ibn Kathir cites the narration from the two Sahihs. In al-Bukhari's wording (5165), from Ibn 'Abbas, the Prophet ﷺ said: If one of them, when he comes to his wife, were to say, In the name of Allah; O Allah, keep Satan away from me, and keep Satan away from what You provide us, and then it is decreed between them in that, or a child is ordained, no devil will ever harm him.",
            "bn": "সা'দী জানান, বহু মুফাসসির এ অংশীদারির মধ্যে আরও ধরেছেন খাওয়া, পান করা ও স্ত্রী-সহবাসের সময় আল্লাহর নাম না নেওয়া। আল্লাহর নাম না নিলে শয়তান তাতে শরিক হয়ে যায়, যেমনটা হাদীসে এসেছে। ইবন কাসীর বর্ণনাটি দুই সহীহ গ্রন্থ, বুখারী ও মুসলিমের বরাতে উল্লেখ করেন। বুখারীর ভাষ্যে (৫১৬৫), ইবন আব্বাস (রাঃ)-এর সূত্রে, নবী ﷺ বলেছেন: তাদের একজন যদি স্ত্রীর কাছে যাওয়ার সময় বলে, বিসমিল্লাহ, হে আল্লাহ, আমাকে শয়তান থেকে দূরে রাখুন, আর আমাদের আপনি যা দান করবেন তা থেকে শয়তানকে দূরে রাখুন, তারপর সে মিলনে তাদের জন্য সন্তান নির্ধারিত হয়, কিংবা ফয়সালা হয়, তবে কোনো শয়তান কখনো তার ক্ষতি করতে পারবে না।"
          },
          {
            "en": "The narration is in al-Bukhari's Sahih. It does not mention this verse; the link to the sharing in children is the commentators', not the hadith's. Al-Qurtubi and al-Baghawi relay further reports about jinn taking part in intercourse; none of these is confirmed here from a sound collection, and they are left aside. What remains is small and practical: the share Iblis reaches for can be closed off with a name said beforehand.",
            "bn": "বর্ণনাটি সহীহ বুখারীতে আছে। এতে এ আয়াতের কোনো উল্লেখ নেই। সন্তানে অংশীদারির সঙ্গে এর সম্পর্ক মুফাসসিরদের জোড়া, হাদীসের নিজের নয়। কুরতুবী ও বাগাভী সহবাসে জিনের অংশ নেওয়া নিয়ে আরও কিছু বর্ণনা আনেন। এগুলোর কোনোটিই এখানে কোনো সহীহ সংকলন থেকে নিশ্চিত করা যায়নি, তাই বাদ রাখা হলো। যা থাকে, তা ছোট ও কাজের কথা: যে ভাগে ইবলীস হাত বাড়ায়, আগেভাগে আল্লাহর নাম নিয়ে সে পথ বন্ধ করা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Falsehood Made to Glitter",
          "bn": "চকচকে মিথ্যার প্রতিশ্রুতি"
        },
        "p": [
          {
            "en": "Wa 'id-hum: and make them promises. At-Tabari says the promise is to his followers of victory over anyone who means them harm, and it is empty because he can avail them nothing against Allah's punishment when it comes. Al-Qurtubi gives false hopes: that there is no resurrection and no reckoning, and that if there is a Garden and a Fire, you are more deserving of the Garden than others. Al-Baghawi has two: promise them good for obeying you, or tell them there is no Garden, no Fire and no raising.",
            "bn": "ওয়া ইদহুম: আর তাদের প্রতিশ্রুতি দাও। তাবারী বলেন, অনুসারীদের সে কথা দেয়, যে তাদের ক্ষতি করতে চাইবে তার বিরুদ্ধে সাহায্য মিলবে। এ প্রতিশ্রুতি ফাঁপা, কারণ আল্লাহর আযাব যখন নেমে আসে, তখন সে তাদের কোনো কাজেই আসে না। কুরতুবী বলেন মিথ্যা আশার কথা: কিয়ামত নেই, হিসাব নেই, আর জান্নাত-জাহান্নাম যদি থেকেও থাকে, জান্নাতের হকদার অন্যদের চেয়ে তোমরাই বেশি। বাগাভী দুটি মত দেন: তার আনুগত্যের বিনিময়ে তাদের ভালো কিছুর আশ্বাস দাও, কিংবা তাদের বলো, জান্নাত নেই, জাহান্নাম নেই, পুনরুত্থানও নেই।"
          },
          {
            "en": "Then Allah's own comment: wa ma ya'iduhumu sh-shaytanu illa ghurura, and Satan promises them nothing but delusion. Al-Baghawi defines ghurur as adorning falsehood with what makes it seem true. As-Sa'di calls it falsehood that fades away, as when Shaytan makes sins and corrupt beliefs look fine and promises reward for them, so that people think themselves in the right. The same clause closes 4:120, and at-Tabari here, as there, points to 14:22, where Shaytan disowns his promises on the Day itself.",
            "bn": "এরপর আল্লাহর নিজের মন্তব্য: ওয়া মা ইয়াইদুহুমুশ শাইতানু ইল্লা গুরূরা, শয়তান তাদের যে প্রতিশ্রুতি দেয় তা ধোঁকা ছাড়া কিছু নয়। বাগাভী গুরূরের সংজ্ঞা দেন এভাবে: মিথ্যাকে এমনভাবে সাজানো, যাতে তা সত্য মনে হয়। সা'দীর ভাষায় এ এমন মিথ্যা যা মিলিয়ে যায়। যেমন শয়তান গুনাহ আর ভ্রান্ত বিশ্বাসকে সুন্দর করে দেখায়, তার উপর সওয়াবেরও আশ্বাস দেয়, ফলে মানুষ ভাবে সে ঠিক পথেই আছে। ঠিক এই বাক্যেই ৪:১২০ আয়াত শেষ হয়েছে। সেখানের মতো এখানেও তাবারী দেখিয়ে দেন ১৪:২২ আয়াত, যেখানে সেই দিনে শয়তান নিজেই তার প্রতিশ্রুতি অস্বীকার করবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Learning to Hear Him",
          "bn": "তার আওয়াজ চিনতে শেখা"
        },
        "p": [
          {
            "en": "At-Tabari's rule on the voice turns the verse into a test anyone can carry: every voice that calls to Iblis and his work, against the call to obey Allah, belongs to him. Read inward: his voice rarely announces itself. It can arrive as a friend's suggestion, a screen, a crowd, or one's own thought, and the test is not where it comes from but where it calls. The next verse says that over Allah's servants he has no authority; the work of this verse is learning to hear him before following.",
            "bn": "আওয়াজ নিয়ে তাবারীর নিয়মটা আয়াতটিকে এমন এক কষ্টিপাথর বানিয়ে দেয়, যা যে কেউ সঙ্গে রাখতে পারে। আল্লাহর আনুগত্যের ডাকের বিপরীতে যে আওয়াজই ইবলীস ও তার কাজের দিকে ডাকে, তা তারই আওয়াজ। নিজের ভেতরের দিকে তাকিয়ে পড়লে বোঝা যায়, এ আওয়াজ খুব কমই নিজের পরিচয় দিয়ে আসে। আসতে পারে বন্ধুর পরামর্শ হয়ে, একটা পর্দা হয়ে, ভিড়ের হইচই হয়ে, কিংবা নিজেরই কোনো ভাবনা হয়ে। পরখের বিষয় সেটা কোথা থেকে এল তা নয়, কোন দিকে ডাকছে সেটা। পরের আয়াত বলে, আল্লাহর বান্দাদের উপর তার কোনো কর্তৃত্ব নেই। এ আয়াতের কাজ হলো, পিছু নেওয়ার আগেই তাকে চিনে ফেলা।"
          },
          {
            "en": "The rest of the list gives the same kind of check. Wealth: how was this earned, how will it be spent, and has the zakat gone out? Children: what names, what faith and what habits are they receiving from me? Intimacy and meals: was Allah named first? And the promises: as-Sa'di's gloss suggests asking whether a thought is promising reward for what Allah has forbidden. If it is, the verse has already said what that promise is worth.",
            "bn": "তালিকার বাকি অংশও একই রকম যাচাইয়ের সুযোগ দেয়। সম্পদ: এটা কীভাবে কামানো, কীভাবে খরচ হবে, যাকাত কি বের হয়েছে? সন্তান: আমার কাছ থেকে তারা কোন নাম, কোন দ্বীন, কোন অভ্যাস পাচ্ছে? সহবাস আর খাবার: শুরুতে কি আল্লাহর নাম নেওয়া হয়েছে? আর প্রতিশ্রুতি: সা'দীর ব্যাখ্যা থেকে একটা প্রশ্ন উঠে আসে। মনের কোনো ভাবনা কি আল্লাহর হারাম করা কাজের জন্য সওয়াবের আশ্বাস দিচ্ছে? যদি দেয়, সে প্রতিশ্রুতির দাম কত, আয়াত আগেই বলে দিয়েছে।"
          }
        ]
      }
    ]
  },
  "17:68": {
    "sections": [
      {
        "h": {
          "en": "Safe Ashore, Then Asked",
          "bn": "তীরে পৌঁছে প্রশ্নের মুখে"
        },
        "p": [
          {
            "en": "Afa-amintum an yakhsifa bikum janiba al-barri aw yursila 'alaykum hasiban, thumma la tajidu lakum wakila: do you then feel secure that He will not cause a side of the land to swallow you, or send against you a hasib, and that you would then find no one to defend you? The verse is fifteen Arabic words, and it opens with a question rather than a statement. Its opening fa ties it to 17:66 and 17:67, which speak of ships driven through the sea, a danger met at sea and a rescue.",
            "bn": "আফা-আমিনতুম আন ইয়াখসিফা বিকুম জানিবাল বাররি আও ইউরসিলা আলাইকুম হাসিবান, সুম্মা লা তাজিদূ লাকুম ওয়াকীলা: তোমরা কি তবে নিশ্চিন্ত হয়ে গেছ যে তিনি স্থলভাগের এক পাশসহ তোমাদের ধসিয়ে দেবেন না, কিংবা তোমাদের উপর হাসিব পাঠাবেন না, আর তখন তোমাদের রক্ষা করার কাউকে পাবে না? আয়াতটি আরবিতে পনেরো শব্দের। শুরুটা কোনো ঘোষণা দিয়ে নয়, প্রশ্ন দিয়ে। শুরুর ফা অক্ষরটি একে বেঁধে দেয় ১৭:৬৬ ও ১৭:৬৭ আয়াতের সঙ্গে। সেখানে কথা হচ্ছিল সাগরে চালিয়ে নেওয়া নৌযানের, সাগরের বিপদের আর উদ্ধারের।"
          },
          {
            "en": "In 17:67, when harm touches people at sea, every name they used to call on fades except His; once He brings them safely to land, they turn away, and the verse ends: and man is ever ungrateful. Ibn Kathir reads 17:68 as the reply to that turning: do you suppose that once We bring you out onto land, you are safe from His vengeance and His punishment? At-Tabari names those addressed: people who denied His favour in rescuing them from the terror they faced at sea, and who, once on land, disbelieved and gave Him partners in worship.",
            "bn": "১৭:৬৭ আয়াতে বলা হয়েছে, সাগরে বিপদ ছুঁয়ে গেলে যাদের তারা ডাকত, তাঁকে ছাড়া সবাই মন থেকে হারিয়ে যায়। তিনি তাদের নিরাপদে ডাঙায় পৌঁছে দিলে তারা মুখ ফিরিয়ে নেয়। আয়াতের শেষ কথা: মানুষ বড়ই অকৃতজ্ঞ। ইবন কাসীর ১৭:৬৮ আয়াতকে পড়েন সেই মুখ ফেরানোর জবাব হিসেবে: তোমরা কি ভাবছ, তোমাদের ডাঙায় তুলে আনলেই তাঁর প্রতিশোধ আর শাস্তি থেকে বেঁচে গেলে? তাবারী জানিয়ে দেন কাদের সম্বোধন করা হচ্ছে। এরা সেই মানুষ, সাগরের ভয়াবহতা থেকে উদ্ধারের নিয়ামত যারা অস্বীকার করেছে। ডাঙায় উঠেই তারা কুফরি করেছে, তাঁর ইবাদতে অন্যকে শরিক করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Ground Gives Way",
          "bn": "মাটি যখন ধসে পড়ে"
        },
        "p": [
          {
            "en": "Yakhsifa bikum: cause the ground to sink with you. Al-Qurtubi defines khasf as the earth collapsing with something on it, and gathers the word's uses to show its sense. A well is called khasif when its base caves in; an eye is khasif when its pupil sinks into the head; a spring is khasifa when its water sinks away; and khasafat al-shams is said when the sun disappears from the earth. Each use is a going down and out of sight.",
            "bn": "ইয়াখসিফা বিকুম: তোমাদের নিয়ে মাটি দেবে যাবে। কুরতুবী খাসফের সংজ্ঞা দেন এভাবে: কোনো কিছুকে নিয়ে মাটি ধসে পড়া। শব্দের অর্থ বোঝাতে তিনি এর নানা ব্যবহার জড়ো করেন। কুয়ার তলা ভেঙে পড়লে তাকে বলে খাসীফ। চোখের মণি মাথার ভেতরে বসে গেলে সে চোখও খাসিফ। ঝরনার পানি মাটির নিচে নেমে গেলে বলে খাসিফা। আর সূর্য পৃথিবী থেকে আড়াল হলে বলা হয় খাসাফাতিশ শামস। প্রতিটি ব্যবহারেই আছে নিচে নেমে চোখের আড়াল হয়ে যাওয়া।"
          },
          {
            "en": "He also records from Abu 'Amr a use that runs the other way: a khasif well is one dug into rock whose water never runs short. The other commentators keep the gloss brief. Al-Baghawi explains yakhsifa bikum as yaghuru bikum, to sink down with you. The Muyassar paraphrases it as the earth caving in beneath them. At-Tabari passes over the verb and explains only its object. In each gloss the people go down with the ground; it is not the land alone that sinks.",
            "bn": "আবু আমর থেকে তিনি উল্টো দিকের একটি ব্যবহারও উল্লেখ করেন: পাথর খুঁড়ে বানানো যে কুয়ার পানি কখনো কমে না, তাকেও বলে খাসীফ। অন্য তাফসীরকারেরা ব্যাখ্যা ছোট রাখেন। বাগাভী ইয়াখসিফা বিকুমের অর্থ করেন ইয়াগূরু বিকুম, অর্থাৎ তোমাদের নিয়ে নিচে বসে যাবে। মুয়াসসার বলে, তাদের নিয়ে মাটি ভেঙে পড়বে। তাবারী ক্রিয়াটির ব্যাখ্যায় যান না, শুধু এর কর্মপদটা খুলে বলেন। সব ব্যাখ্যাতেই মানুষ মাটির সঙ্গে নিচে নেমে যায়। শুধু ডাঙা দেবে যায়, এমন নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Side of the Land",
          "bn": "ডাঙার কোন পাশ"
        },
        "p": [
          {
            "en": "Janiba al-barr, a side of the land. At-Tabari and al-Baghawi both explain it as nahiyat al-barr, a quarter of the land, and al-Baghawi adds: that is, the earth. Al-Qurtubi offers two reasons for the word janib. The ground is called a side because after the collapse it becomes a side. And the sea is one side and the land is the other, so the verse names the side to which the travellers have just been brought, the side they reached in relief.",
            "bn": "জানিবাল বাররি, অর্থাৎ ডাঙার এক পাশ। তাবারী ও বাগাভী দুজনেই এর অর্থ করেন নাহিয়াতুল বাররি, ডাঙার এক অংশ। বাগাভী যোগ করেন: অর্থাৎ জমিন। জানিব শব্দটি কেন এল, কুরতুবী তার দুটি কারণ দেখান। প্রথমত, ধসে পড়ার পর মাটির ওই অংশ একটা পাশ হয়ে যায়, তাই তাকে পাশ বলা হয়েছে। দ্বিতীয়ত, সাগর এক পাশ আর ডাঙা আরেক পাশ। যাত্রীরা এইমাত্র যে পাশে এসে পৌঁছেছে, স্বস্তি নিয়ে যেখানে পা রেখেছে, আয়াত সেই পাশটির নামই নিচ্ছে।"
          },
          {
            "en": "He records a third view under qila, it is said: that the people were on the seashore, which is the land's edge, and felt safe there from the terrors of the sea. So He warned them about what they felt safe from on land, as He had warned them about what they feared at sea. On that view the verse finds them at the very line between the two, standing on the beach where they believe the danger has ended.",
            "bn": "'কীলা', অর্থাৎ 'বলা হয়' কথাটি দিয়ে তিনি তৃতীয় একটি মতও আনেন। এ মতে লোকগুলো ছিল সাগরের তীরে, আর তীরই হলো ডাঙার কিনারা। সাগরের ভয়াবহতা থেকে সেখানে তারা নিজেদের নিরাপদ ভাবছিল। তাই সাগরে যা নিয়ে তারা ভয় পেত, তা নিয়ে যেমন সতর্ক করা হয়েছে, ডাঙায় যা নিয়ে তারা নিশ্চিন্ত ছিল, তা নিয়েও তেমনি সতর্ক করা হলো। এ মত অনুযায়ী আয়াতটি তাদের ধরে ঠিক দুইয়ের সীমারেখায়। তারা দাঁড়িয়ে আছে বালুর তীরে, ভাবছে বিপদ শেষ।"
          }
        ]
      },
      {
        "h": {
          "en": "Stones, or a Pelting Wind",
          "bn": "পাথর, নাকি কাঁকর-ছোড়া বাতাস"
        },
        "p": [
          {
            "en": "Aw yursila 'alaykum hasiban: or send against you a hasib. Here the commentators part. Ibn Kathir explains it as rain with stones in it, a view he gives from Mujahid and others. At-Tabari glosses it as raining stones on you from the sky that kill you, as was done to the people of Lut (AS), and relays Qatada, stones from the sky, and Ibn Jurayj: the rain of stones, when you come out of the sea. Al-Baghawi and the Muyassar give the same stone-rain reading.",
            "bn": "আও ইউরসিলা আলাইকুম হাসিবান: অথবা তোমাদের উপর হাসিব পাঠাবেন। এখানে এসে তাফসীরকারদের পথ আলাদা হয়ে যায়। ইবন কাসীর এর অর্থ করেন পাথরভরা বৃষ্টি, আর মতটি দেন মুজাহিদ ও আরও কয়েকজনের নামে। তাবারীর ব্যাখ্যায়, আকাশ থেকে তোমাদের উপর এমন পাথর বর্ষণ করবেন যা তোমাদের মেরে ফেলবে, যেমন করা হয়েছিল লূত (আঃ)-এর কওমের সঙ্গে। তিনি কাতাদার কথাও আনেন: আকাশ থেকে পাথর। আর ইবন জুরাইজের কথা: সাগর থেকে বেরোলে পাথরের বৃষ্টি। বাগাভী ও মুয়াসসারও পাথর-বৃষ্টির অর্থই নেন।"
          },
          {
            "en": "The other reading is a wind. At-Tabari reports that one of the scholars of Arabic took hasib to mean a violent wind that pelts, and that he cited a line of verse about facing the north wind from Syria as it strikes with a hasib like carded cotton; al-Qurtubi quotes the same line and gives it to al-Farazdaq. Al-Baghawi and al-Qurtubi name two scholars for this reading: Abu 'Ubayda and al-Qutaybi, for whom the hasib is the wind that throws hasba', small pebbles. Al-Qurtubi gives this reading first, then Qatada's stones from the sky.",
            "bn": "অন্য ব্যাখ্যায় হাসিব হলো বাতাস। তাবারী জানান, আরবি ভাষার একজন পণ্ডিত হাসিবের অর্থ নিয়েছেন প্রচণ্ড ঝোড়ো বাতাস, যা কাঁকর ছুড়ে মারে। প্রমাণ হিসেবে তিনি একটি কবিতার চরণ আনেন। তাতে শামের দিক থেকে আসা উত্তুরে হাওয়ার মুখোমুখি হওয়ার কথা, যে হাওয়া ধুনা তুলার মতো হাসিব দিয়ে আঘাত করে। কুরতুবীও চরণটি উদ্ধৃত করেন এবং একে ফারাযদাকের বলে উল্লেখ করেন। বাগাভী ও কুরতুবী এ ব্যাখ্যার জন্য দুজন পণ্ডিতের নাম বলেন: আবু উবাইদা ও কুতাইবী। তাঁদের মতে হাসিব সেই বাতাস, যা হাসবা অর্থাৎ ছোট ছোট কাঁকর ছোড়ে। কুরতুবী এ ব্যাখ্যাটি আগে আনেন, তারপর কাতাদার 'আকাশ থেকে পাথর'।"
          },
          {
            "en": "Both readings meet in the root. At-Tabari explains that the hasib is at origin the wind that pelts with hasba', ground with sand and small stones in it, and that the Arabs say hasaba fulanun fulanan when a man throws pebbles at another; the wind is called hasib because it throws such things at people. Al-Qurtubi adds that a cloud throwing hail is also called a hasib. The difference stands as a difference: a rain of stones from above, or a wind that hurls them.",
            "bn": "দুই ব্যাখ্যা এসে মেলে শব্দের মূলে। তাবারী বোঝান, হাসিবের আসল অর্থ সেই বাতাস যা হাসবা দিয়ে আঘাত করে। হাসবা হলো বালু আর ছোট নুড়িতে ভরা মাটি। কেউ কাউকে নুড়ি ছুড়ে মারলে আরবিতে বলে, হাসাবা ফুলানুন ফুলানান। মানুষের দিকে এসব ছুড়ে মারে বলেই বাতাসকে হাসিব বলা হয়। কুরতুবী যোগ করেন, শিলা ঝরানো মেঘকেও হাসিব বলা হয়। মতভেদটা মতভেদ হিসেবেই থাকে: উপর থেকে পাথরের বৃষ্টি, নাকি পাথর ছুড়ে মারা বাতাস।"
          }
        ]
      },
      {
        "h": {
          "en": "From Below and From Above",
          "bn": "নিচ থেকে, উপর থেকে"
        },
        "p": [
          {
            "en": "As-Sa'di draws the two threats into one picture. He has power over everything; if He wills, He sends punishment from beneath you by the collapse, or from above you by the hasib, and you are left destroyed. Then he names the mistake the verse corrects: do not think that destruction happens only at sea. Al-Qurtubi says the same from the other side: the verse shows that He is able to destroy them on land, even if they came safely through the sea.",
            "bn": "সা'দী দুই হুমকিকে এক ছবিতে মিলিয়ে দেন। তিনি সব কিছুর উপর ক্ষমতাবান। চাইলে তিনি শাস্তি পাঠাবেন নিচ থেকে, মাটি ধসিয়ে, কিংবা উপর থেকে, হাসিব দিয়ে, আর তোমরা ধ্বংস হয়ে পড়ে থাকবে। তারপর তিনি সেই ভুলটির নাম বলেন, যা আয়াতটি শুধরে দেয়: ভেবো না যে ধ্বংস কেবল সাগরেই আসে। কুরতুবী একই কথা বলেন উল্টো দিক থেকে। আয়াতটি দেখিয়ে দেয়, সাগর থেকে বেঁচে ফিরলেও ডাঙায় তাদের ধ্বংস করতে তিনি পুরোপুরি সক্ষম।"
          },
          {
            "en": "Ibn Kathir sets the verse beside others that use the same words. In 67:16 and 67:17 the same two verbs appear in the same order: do you feel secure from the One above the heaven that He will not cause the earth to swallow you, or that He will not send a hasib against you? In 54:34 a hasib was sent upon the people of Lut (AS), all but his family, who were saved before dawn, and in 11:82 stones of baked clay were rained on their town.",
            "bn": "ইবন কাসীর আয়াতটিকে রাখেন একই শব্দ ব্যবহার করা অন্য আয়াতগুলোর পাশে। ৬৭:১৬ ও ৬৭:১৭ আয়াতে একই দুটি ক্রিয়া এসেছে একই ক্রমে: আকাশের উপরে যিনি আছেন, তাঁর ব্যাপারে কি তোমরা নিশ্চিন্ত যে তিনি তোমাদের নিয়ে মাটি ধসিয়ে দেবেন না? কিংবা তোমাদের উপর হাসিব পাঠাবেন না? ৫৪:৩৪ আয়াতে লূত (আঃ)-এর কওমের উপর হাসিব পাঠানো হয়েছিল, শুধু তাঁর পরিবার বাদে, যাদের ভোর হওয়ার আগেই বাঁচিয়ে নেওয়া হয়। আর ১১:৮২ আয়াতে তাদের জনপদের উপর বর্ষিত হয়েছিল পোড়া মাটির পাথর।"
          },
          {
            "en": "The verses in Surat al-Qamar and Surat Hud tell what happened to one people. This verse does something else with the same history: it turns it into a question for travellers who have just been spared. The ground and the sky, which seemed the safe part of the journey, are named as being under the same command as the waves. The point is not that the land is dangerous, but that safety anywhere is held on trust, never owned.",
            "bn": "সূরা কামার ও সূরা হূদের আয়াতগুলো একটি জাতির পরিণতির বিবরণ দেয়। এ আয়াত সেই ইতিহাসকে কাজে লাগায় অন্যভাবে। সদ্য বেঁচে ফেরা যাত্রীদের সামনে সে ইতিহাস হয়ে ওঠে একটা প্রশ্ন। যাত্রার যে অংশটা নিরাপদ মনে হয়েছিল, সেই মাটি আর আকাশও যে ঢেউয়ের মতোই তাঁর হুকুমের অধীন, আয়াত তা মনে করিয়ে দেয়। কথাটা এই নয় যে ডাঙা বিপজ্জনক। কথাটা হলো, নিরাপত্তা কোথাও মানুষের মালিকানায় থাকে না, থাকে আমানত হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Wakil Against Him",
          "bn": "তাঁর বিরুদ্ধে কোনো ওয়াকীল নেই"
        },
        "p": [
          {
            "en": "Thumma la tajidu lakum wakila: then you would find for yourselves no wakil. Ibn Kathir explains it as a helper who would turn that away from you and rescue you from it. At-Tabari: nothing that could stand to defend you from His punishment and hold it back from you. Qatada, as at-Tabari relays him, says no protection and no helper, and al-Baghawi gives from him a single word, mani', one who prevents. Al-Qurtubi gathers both: a guardian and helper who would keep the might of Allah from you.",
            "bn": "সুম্মা লা তাজিদূ লাকুম ওয়াকীলা: তখন তোমরা নিজেদের জন্য কোনো ওয়াকীল পাবে না। ইবন কাসীরের ব্যাখ্যায়, এমন কোনো সাহায্যকারী, যে বিপদটা তোমাদের থেকে ফিরিয়ে দেবে আর তোমাদের উদ্ধার করবে। তাবারীর ব্যাখ্যায়, তাঁর শাস্তি থেকে তোমাদের পক্ষে দাঁড়িয়ে লড়বে আর তা ঠেকিয়ে রাখবে, এমন কিছুই পাবে না। তাবারীর বর্ণনায় কাতাদা বলেন: কোনো রক্ষাব্যূহ নেই, কোনো সাহায্যকারীও নেই। বাগাভী তাঁর থেকে আনেন একটিমাত্র শব্দ, মানি', অর্থাৎ যে বাধা দেয়। কুরতুবী দুটোকে মিলিয়ে বলেন: এমন রক্ষক ও সাহায্যকারী, যে আল্লাহর পাকড়াও থেকে তোমাদের আগলে রাখবে।"
          },
          {
            "en": "The word has already appeared three verses earlier. In 17:65, after Iblis is told he has no authority over Allah's servants, the verse closes: and sufficient is your Lord as Wakil. The word that names the Lord as the Guardian who takes charge of His servants' affairs names here what the ungrateful will not find. There is no second guardian to appeal to against Him. Whoever has Him as wakil needs no other; whoever turns from Him has no one left.",
            "bn": "শব্দটি তিনটি আয়াত আগেই একবার এসেছে। ১৭:৬৫ আয়াতে ইবলীসকে জানিয়ে দেওয়া হয় যে আল্লাহর বান্দাদের উপর তার কোনো আধিপত্য নেই, আর আয়াত শেষ হয় এ কথায়: কর্মবিধায়ক হিসেবে তোমার রবই যথেষ্ট। যে শব্দে রবকে বলা হয়েছে বান্দাদের সব কাজের দায়িত্ব নেওয়া সত্তা, সেই শব্দেই এখানে বলা হচ্ছে অকৃতজ্ঞরা কী খুঁজে পাবে না। তাঁর বিরুদ্ধে নালিশ জানানোর মতো দ্বিতীয় কোনো অভিভাবক নেই। তিনি যার ওয়াকীল, তার আর কাউকে লাগে না। আর যে তাঁর থেকে মুখ ফেরায়, তার আর কেউ থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Question, Turned Seaward",
          "bn": "একই প্রশ্ন, এবার সাগরের দিকে"
        },
        "p": [
          {
            "en": "17:69 is the pair to this verse. It opens am amintum, or do you feel secure, and turns the threat back towards the sea: that He will return you to it another time, send against you a wind that smashes, and drown you for your denial, and then you would find no one to pursue your claim against Us. The two verses together leave no place out of reach: the land beneath, the sky above, and the sea they thought they had left behind.",
            "bn": "১৭:৬৯ আয়াত এ আয়াতের জোড়া। এর শুরু আম আমিনতুম, অর্থাৎ নাকি তোমরা নিশ্চিন্ত হয়ে গেছ। এবার হুমকিটা ফিরে যায় সাগরের দিকে: তিনি তোমাদের আরেকবার সেখানে ফিরিয়ে নেবেন না, তোমাদের উপর সব ভেঙেচুরে দেওয়া ঝড়ো বাতাস পাঠাবেন না, আর তোমাদের অকৃতজ্ঞতার কারণে ডুবিয়ে দেবেন না? তখন আমার বিরুদ্ধে তোমাদের হয়ে দাবি আদায় করার কাউকে পাবে না। দুটি আয়াত মিলে কোনো জায়গাই তাঁর নাগালের বাইরে রাখে না। নিচে ডাঙা, উপরে আকাশ, আর যে সাগর তারা পেছনে ফেলে এসেছে বলে ভেবেছিল, সেটিও।"
          },
          {
            "en": "None of the tafsir texts fetched for this verse attaches a hadith to it, and none gives an occasion of revelation. The commentators read it from its place in the passage: the sea, the rescue, the turning away, and then this question. That is enough. The verse needs no story behind it to be heard, because its story is told in 17:67, and anyone who has been afraid and then relieved has lived some version of it.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, নাযিলের কোনো প্রেক্ষাপটও উল্লেখ করেনি। তাফসীরকারেরা আয়াতটি পড়েন অনুচ্ছেদে এর অবস্থান থেকে: সাগর, উদ্ধার, মুখ ফেরানো, তারপর এই প্রশ্ন। এটুকুই যথেষ্ট। আয়াতটি বুঝতে পেছনের কোনো কাহিনি লাগে না। কাহিনিটা বলা আছে ১৭:৬৭ আয়াতেই। আর যে মানুষ কখনো ভয় পেয়েছে, তারপর স্বস্তি পেয়েছে, সে নিজেই সে কাহিনির কোনো না কোনো রূপ পার করে এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Verdict on Disasters",
          "bn": "দুর্যোগ নিয়ে কোনো রায় নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse addresses people who were rescued at sea and then turned away from Him who rescued them, and it asks whether they feel secure. It describes what the text describes, and no more. It gives no one licence to read any present-day earthquake, landslide, storm or other disaster as a punishment of the people it strikes, and none to point at any living person or community and call their suffering a verdict. Those who die or lose their homes in such events are not named here.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি তাদের সম্বোধন করছে, যারা সাগরে উদ্ধার পেয়ে উদ্ধারকারীর দিক থেকেই মুখ ফিরিয়ে নিয়েছিল। তাদের কাছে প্রশ্ন, তারা কি নিশ্চিন্ত হয়ে গেছে। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে, এর বেশি কিছু নয়। আজকের কোনো ভূমিকম্প, ভূমিধস, ঝড় বা অন্য কোনো দুর্যোগকে আক্রান্ত মানুষের শাস্তি বলে পড়ার অনুমতি এ আয়াত কাউকে দেয় না। জীবিত কোনো মানুষ বা জনগোষ্ঠীর দিকে আঙুল তুলে তাদের দুর্ভোগকে রায় বলারও অনুমতি দেয় না। এমন দুর্যোগে যারা প্রাণ হারায় বা ঘরবাড়ি হারায়, এ আয়াতে তাদের কথা বলা হয়নি।"
          },
          {
            "en": "Its address runs the other way. The question is put to the person who feels safe, not to the person who has been struck. It asks the reader who stands on firm ground, after a fear has passed, whether that firmness is being thanked for or taken for granted. Read like that, the verse is no lens for judging the misfortunes of others. It is a mirror held up at the moment of relief, which is exactly the moment when, as 17:67 says, people turn away.",
            "bn": "আয়াতের সম্বোধন বরং উল্টো দিকে। প্রশ্নটা তার কাছে, যে নিজেকে নিরাপদ ভাবছে, তার কাছে নয় যার উপর বিপদ নেমেছে। ভয় কেটে যাওয়ার পর যে পাঠক শক্ত মাটিতে দাঁড়িয়ে আছে, আয়াত তাকে জিজ্ঞেস করে: এই পায়ের নিচের দৃঢ়তার জন্য সে কি শুকরিয়া আদায় করছে, নাকি একে প্রাপ্য বলে ধরে নিয়েছে? এভাবে পড়লে আয়াতটি অন্যের দুর্ভাগ্য বিচারের চশমা নয়। এ এক আয়না, যা তুলে ধরা হয় স্বস্তির মুহূর্তে। আর ১৭:৬৭ আয়াত বলছে, ঠিক সেই মুহূর্তেই মানুষ মুখ ফিরিয়ে নেয়।"
          },
          {
            "en": "So the verse leaves a practical question. When the danger ends, does the remembrance end with it? The rescued travellers called on one name at sea and set it aside on land, as though the shore stood outside His reach. The verse answers that the ground and the sky are His as surely as the waves. Security that rests on the floor beneath us is borrowed; security that rests on Him is the only kind that holds on both sides of the water.",
            "bn": "তাই আয়াতটি একটা বাস্তব প্রশ্ন রেখে যায়। বিপদ শেষ হলে আল্লাহর জিকিরও কি তার সঙ্গেই শেষ হয়ে যায়? উদ্ধার পাওয়া যাত্রীরা সাগরে একটাই নাম ডেকেছিল, আর ডাঙায় উঠে সেটা সরিয়ে রেখেছিল, যেন তীরটা তাঁর নাগালের বাইরে। আয়াতের জবাব: ঢেউ যেমন তাঁর, মাটি আর আকাশও ঠিক তেমনি তাঁর। পায়ের নিচের মেঝের উপর দাঁড়ানো নিরাপত্তা ধার করা জিনিস। যে নিরাপত্তা তাঁর উপর ভর করে, পানির দুই পারেই কেবল সেটাই টিকে থাকে।"
          }
        ]
      }
    ]
  },
  "17:70": {
    "sections": [
      {
        "h": {
          "en": "After the Storm, the Gift",
          "bn": "ঝড়ের পরে অনুগ্রহের হিসাব"
        },
        "p": [
          {
            "en": "The preceding verses are set at sea. In 17:66 it is your Lord who drives the ship for you through the sea, so that you may seek His bounty. In 17:67, when harm touches you at sea, everyone you call upon besides Him is lost to you; when He brings you safely to land, you turn away, and man is ever ungrateful. Then 17:68 and 17:69 ask whether you feel secure that the land will not swallow you, or that He will not send you back to sea and drown you.",
            "bn": "এর আগের আয়াতগুলোর দৃশ্য সমুদ্র। ১৭:৬৬ বলছে, তোমাদের রবই সমুদ্রে তোমাদের জন্য নৌযান চালান, যাতে তোমরা তাঁর অনুগ্রহ খুঁজতে পার। ১৭:৬৭ বলছে, সমুদ্রে বিপদ ছুঁয়ে গেলে তিনি ছাড়া যাদের ডাকতে, তারা সবাই হারিয়ে যায়। আবার তিনি নিরাপদে ডাঙায় পৌঁছে দিলেই মুখ ফিরিয়ে নাও। মানুষ বড়ই অকৃতজ্ঞ। এরপর ১৭:৬৮ ও ১৭:৬৯ প্রশ্ন তোলে: তোমরা কি নিশ্চিন্ত যে ডাঙাই তোমাদের গিলে ফেলবে না, কিংবা তিনি তোমাদের আবার সমুদ্রে ফিরিয়ে নিয়ে ডুবিয়ে দেবেন না?"
          },
          {
            "en": "Then comes wa-laqad karramna bani Adama: and We have certainly honoured the children of Adam. Al-Qurtubi names the turn briefly: having set out the warning that He set out, Allah now makes plain His blessing upon them as well. The verse makes four statements in the divine We. We honoured them, We carried them on land and sea, We provided them with good things, and We preferred them over many of those We created. The ungrateful passenger of 17:67 is among those to whom all four were given.",
            "bn": "তারপরই আসে: ওয়া লাকাদ কাররামনা বানী আদাম, আর আমি অবশ্যই আদম সন্তানকে সম্মানিত করেছি। কুরতুবী মোড়টা সংক্ষেপে ধরিয়ে দেন। ভয় দেখানোর কথা যা বলার ছিল, বলা হয়ে গেছে। এবার আল্লাহ তাদের উপর তাঁর নিয়ামতের কথাও খুলে বলছেন। আয়াতে আল্লাহ 'আমি' বলে চারটি কাজের কথা জানান: সম্মান দিয়েছি, জলে স্থলে বহন করেছি, পবিত্র জিনিস থেকে রিযক দিয়েছি, আর আমার বহু সৃষ্টির উপর শ্রেষ্ঠত্ব দিয়েছি। ১৭:৬৭-এর সেই অকৃতজ্ঞ যাত্রীও এই চারটির ভাগীদার।"
          }
        ]
      },
      {
        "h": {
          "en": "Carriage on Land and Water",
          "bn": "জলে স্থলে বহনের দান"
        },
        "p": [
          {
            "en": "The second verb returns to that setting. Ibn Kathir reads the land as the beasts people ride, cattle, horses and mules, and the sea as ships great and small. At-Tabari says: on the backs of riding animals and mounts, and in the ships We subjected to them. As-Sa'di lists camels, mules, donkeys and land vehicles, then ships and vessels at sea. Al-Muyassar sets the carriage beside a wider gift: Allah subjected to them all that is in the universe, beasts on land and ships at sea to bear them.",
            "bn": "দ্বিতীয় ক্রিয়াটি আগের আয়াতগুলোর দৃশ্যেই ফিরে যায়। ইবন কাসীরের ব্যাখ্যায় স্থলের বাহন হলো গবাদি পশু, ঘোড়া আর খচ্চর, আর সমুদ্রের বাহন ছোট বড় জাহাজ। তাবারী বলেন, স্থলে সওয়ারি পশু ও বাহনের পিঠে, আর সমুদ্রে সেই নৌযানে যা আমি তাদের অধীন করে দিয়েছি। সা'দী গুনে দেন উট, খচ্চর, গাধা ও স্থলের অন্য বাহন, তারপর সমুদ্রের জাহাজ ও নৌযান। মুয়াসসার এর পাশে আরও বড় একটা দান রাখেন: মহাবিশ্বে যা কিছু আছে, সবই আল্লাহ তাদের অধীন করেছেন। তাদের বহনের জন্য স্থলে পশু আর সমুদ্রে জাহাজ দিয়েছেন।"
          },
          {
            "en": "Al-Qurtubi sees something in the carrying that the others leave unsaid. He counts it within the honour because no animal other than the children of Adam can have itself carried by its own will, intention and planning. The point is the deliberate traveller, not the vessel. In the verses just before, that same planned voyage had become the scene of forgetting. Here it is named among the marks of honour, so the sea that tested the passenger also records his rank.",
            "bn": "বহনের ব্যাপারে কুরতুবী এমন একটা দিক দেখান, যা অন্যরা বলেননি। তিনি একে সম্মানের মধ্যে গোনেন, কারণ আদম সন্তান ছাড়া আর কোনো প্রাণী নিজের ইচ্ছা, সংকল্প আর পরিকল্পনায় নিজেকে বহন করাতে পারে না। আসল কথা বাহন নয়, সচেতন যাত্রী। ঠিক আগের আয়াতগুলোতে এই পরিকল্পিত সফরই ভুলে যাওয়ার মঞ্চ হয়ে উঠেছিল। এখানে সেটাকেই সম্মানের নিদর্শন বলা হলো। যে সমুদ্র যাত্রীকে পরীক্ষা করেছিল, সেই সমুদ্রই তার মর্যাদার সাক্ষী।"
          }
        ]
      },
      {
        "h": {
          "en": "Many Glosses on One Verb",
          "bn": "এক ক্রিয়ার নানা ব্যাখ্যা"
        },
        "p": [
          {
            "en": "What is the honour? Al-Qurtubi first defines it: karramna intensifies karam, so We gave them nobility and excellence, the karam that negates deficiency and not the karam of wealth. Then he gathers the early answers. Ad-Dahhak said speech and discernment; 'Ata' said the balanced, upright stature; Yaman said beauty of form; Muhammad ibn Ka'b said that Muhammad ﷺ was made from among them. Al-Baghawi relates from Ibn 'Abbas (RA) that they eat with their hands while other creatures eat from the ground with their mouths, and, from him too, that it is the intellect.",
            "bn": "সম্মানটা আসলে কী? কুরতুবী আগে শব্দটার মানে বলেন। কাররামনা এসেছে কারাম থেকে, জোর দেওয়া রূপে। অর্থাৎ আমি তাদের মর্যাদা ও শ্রেষ্ঠত্ব দিয়েছি। এ সেই কারাম, যা ঘাটতি দূর করে, ধনসম্পদের কারাম নয়। তারপর তিনি পূর্বসূরিদের জবাবগুলো জড়ো করেন। দাহহাক বলেছেন কথা বলার শক্তি ও বিচারবোধ, আতা বলেছেন সুষম, সোজা দেহকাঠামো, ইয়ামান বলেছেন সুন্দর গড়ন। মুহাম্মাদ ইবনে কা'ব বলেছেন, মুহাম্মাদ ﷺ-কে তাদের মধ্য থেকে করা হয়েছে। বাগাভী ইবনে আব্বাস (রাঃ) থেকে বর্ণনা করেন, মানুষ হাতে খায়, অন্য প্রাণী মুখ দিয়ে মাটি থেকে খায়। তাঁর থেকে আরেক বর্ণনায় আছে: সম্মানটা আকলের।"
          },
          {
            "en": "Al-Qurtubi records the hand reading as reported from Ibn 'Abbas by al-Mahdawi and an-Nahhas, and as the view of al-Kalbi and Muqatil according to al-Mawardi. Ibn Kathir begins with form, citing 95:4, We created man in the best of stature: he walks upright on two feet and eats with his hands, unlike other animals, and he was given hearing, sight and a heart to tell benefit from harm. Al-Muyassar names the intellect and the sending of messengers. As-Sa'di adds knowledge, the books sent down, and the friends of Allah raised from among them.",
            "bn": "কুরতুবী জানান, হাতে খাওয়ার ব্যাখ্যাটি মাহদাবী ও নাহহাস ইবনে আব্বাস (রাঃ) থেকে উল্লেখ করেছেন, আর মাওয়ারদীর বর্ণনায় এটি কালবী ও মুকাতিলের মত। ইবন কাসীর শুরু করেন দেহের গড়ন দিয়ে, প্রমাণ হিসেবে আনেন ৯৫:৪: আমি মানুষকে সৃষ্টি করেছি সর্বোত্তম গঠনে। অন্য প্রাণীর মতো নয়, মানুষ দুই পায়ে সোজা হয়ে হাঁটে, হাতে খায়। তাকে দেওয়া হয়েছে শ্রবণ, দৃষ্টি আর হৃদয়, যা দিয়ে সে উপকার আর ক্ষতি আলাদা করে চেনে। মুয়াসসার বলেন আকল আর রাসূল পাঠানোর কথা। সা'দী এর সঙ্গে যোগ করেন ইলম, কিতাব নাযিল আর তাদের মধ্য থেকে আল্লাহর বন্ধুদের উঠে আসা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Eye and the Sun",
          "bn": "চোখ আর সূর্যের উপমা"
        },
        "p": [
          {
            "en": "At-Tabari divides the verse differently. For karramna he says: by giving them mastery over the rest of creation and subjecting all creation to them. The hand, in his reading, belongs to the last verb. It was mentioned to us, he says, that the preference is their ability to work with their hands and to lift food and drink to their mouths with them, which is not easy for other creatures. He then gives Ibn Jurayj: faddalnahum, in the two hands, with which he eats and works.",
            "bn": "তাবারী আয়াতটা ভাগ করেন অন্যভাবে। কাররামনার ব্যাখ্যায় তিনি বলেন: বাকি সৃষ্টির উপর তাদের কর্তৃত্ব দিয়ে, আর গোটা সৃষ্টিকে তাদের অধীন করে দিয়ে। হাতের কথাটা তাঁর পাঠে শেষ ক্রিয়ার সঙ্গে যুক্ত। তিনি বলেন, আমাদের কাছে বলা হয়েছে, শ্রেষ্ঠত্বটা হলো হাত দিয়ে কাজ করতে পারা, হাতে খাবার আর পানীয় তুলে মুখে দিতে পারা। অন্য সৃষ্টির জন্য এটা সহজ নয়। এরপর তিনি ইবনে জুরাইজের কথা আনেন: ফাদ্দালনাহুম মানে দুই হাতে, যা দিয়ে মানুষ খায় আর কাজ করে।"
          },
          {
            "en": "Al-Qurtubi lists all of this and then decides. The sound view to rely on, he says, is that the preference was by the intellect, the pillar of moral responsibility, by which Allah is known, His speech understood and His messengers believed. Yet because the intellect cannot carry all that is asked of the servant, messengers were sent and books revealed. His image: the revealed law is like the sun and the intellect like the eye; when the eye opens and is sound, it sees the sun and makes out the details of things.",
            "bn": "কুরতুবী সব মত সাজিয়ে রেখে তারপর রায় দেন। তাঁর মতে নির্ভরযোগ্য সঠিক কথা হলো, শ্রেষ্ঠত্ব দেওয়া হয়েছে আকল দিয়ে। আকলই শরীয়তের দায়িত্বের ভিত। এর দ্বারাই আল্লাহকে চেনা যায়, তাঁর কালাম বোঝা যায়, তাঁর রাসূলদের সত্য বলে মানা যায়। তবে বান্দার কাছে যা চাওয়া হয়েছে, তার সবটা একা আকল বইতে পারে না। তাই রাসূল পাঠানো হয়েছে, কিতাব নাযিল হয়েছে। তাঁর উপমাটা এ রকম। শরীয়ত সূর্যের মতো, আকল চোখের মতো। চোখ সুস্থ থাকলে, খুললেই সূর্য দেখে, আর সব জিনিসের খুঁটিনাটি ধরতে পারে।"
          },
          {
            "en": "He adds a check on pride. Allah has given some animals traits in which they surpass the son of Adam: the horse its speed, hearing and sight, the elephant its strength, the lion its courage, the rooster its generosity. So the honour is not bodily superiority. The other reports, al-Qurtubi grants, are some stronger than others, but he closes on his own conclusion: the honouring and the preferring are by the intellect, as he has explained, and Allah knows best.",
            "bn": "অহংকারে একটা লাগামও তিনি টেনে দেন। আল্লাহ কিছু প্রাণীকে এমন গুণ দিয়েছেন, যাতে তারা আদম সন্তানকে ছাড়িয়ে যায়। ঘোড়ার আছে গতি, শ্রবণ আর দৃষ্টি, হাতির শক্তি, সিংহের সাহস, মোরগের উদারতা। কাজেই সম্মানটা শারীরিক শ্রেষ্ঠত্বের নয়। কুরতুবী মানেন, অন্য বর্ণনাগুলোর কোনোটা অন্যটার চেয়ে জোরালো। তবু তিনি শেষ করেন নিজের সিদ্ধান্তে: সম্মান আর শ্রেষ্ঠত্ব আকলের কারণেই, যেমনটা তিনি ব্যাখ্যা করেছেন। আর আল্লাহই ভালো জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Provided With Good Things",
          "bn": "পবিত্র রিযকের আয়োজন"
        },
        "p": [
          {
            "en": "Wa-razaqnahum mina-t-tayyibat: and We provided them with good things. At-Tabari explains these as good foods and drinks, meaning their lawful and delicious kinds. Ibn Kathir spreads the list wide: crops, fruits, meats and milks of every desirable flavour and colour, and fine clothes of every kind, some made by people themselves and some brought by others from distant regions. As-Sa'di adds clothing and marriage, and says there is no good thing their needs depend on but Allah has honoured them with it and made it easy for them.",
            "bn": "ওয়া রাযাকনাহুম মিনাত তাইয়্যিবাত: আর আমি তাদের পবিত্র জিনিস থেকে রিযক দিয়েছি। তাবারীর ব্যাখ্যায় এ হলো উত্তম খাদ্য ও পানীয়, মানে সেগুলোর হালাল আর সুস্বাদু রকম। ইবন কাসীর তালিকাটা অনেক বড় করেন: শস্য, ফল, মাংস, দুধ, নানা লোভনীয় স্বাদ আর রঙের খাবার। সঙ্গে নানা রকমের সুন্দর পোশাক, যার কিছু মানুষ নিজে বানায়, কিছু অন্যরা দূর দেশ থেকে এনে দেয়। সা'দী যোগ করেন পোশাক আর বিয়ে। তিনি বলেন, মানুষের প্রয়োজন জড়িত এমন কোনো ভালো জিনিস নেই, যা দিয়ে আল্লাহ তাদের সম্মানিত করেননি এবং যা তিনি সহজ করে দেননি।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both relate from Muqatil a homely list: ghee, butter, dates and sweets, with al-Qurtubi adding honey, while the provision of other creatures is plain to see, straw and bones in al-Qurtubi's version. Al-Qurtubi counts the manner of eating within the honour: people earn wealth, wear clothes and eat foods made of many ingredients, while the most an animal manages is raw meat or unmixed food. Ma'arif al-Qur'an makes the same observation, that compounding food with spices and herbs belongs to human beings alone.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই মুকাতিল থেকে ঘরোয়া একটা তালিকা দেন: ঘি, মাখন, খেজুর আর মিষ্টান্ন। কুরতুবী সঙ্গে মধুও রাখেন। অন্য প্রাণীর রিযক কী, তা তো সবার চোখের সামনে। কুরতুবীর ভাষ্যে তা খড় আর হাড়। খাওয়ার ধরনকেও কুরতুবী সম্মানের অংশ ধরেন। মানুষ সম্পদ উপার্জন করে, কাপড় পরে, নানা উপাদান মিশিয়ে রান্না করা খাবার খায়। আর কোনো প্রাণীর দৌড় বড়জোর কাঁচা মাংস কিংবা মিশ্রণহীন খাবার পর্যন্ত। মাআরিফুল কুরআনও একই কথা বলে: মসলা আর ভেষজ মিশিয়ে খাবার তৈরি কেবল মানুষেরই কাজ।"
          },
          {
            "en": "From this clause al-Qurtubi draws a ruling. He says the verse refutes a report attributed to 'A'isha (RA) telling people to deny themselves good food, which many Sufis used to justify abandoning good things; it has no basis, he says, since the Qur'an rejects it and the established Sunnah runs against it. He relates that Ibrahim ibn Adham bought butter, honey and fine white bread, and said: when we find, we eat as men eat, and when we lack, we are patient as men are patient.",
            "bn": "এই অংশ থেকে কুরতুবী একটা বিধানও বের করেন। আয়িশা (রাঃ)-এর নামে একটা বর্ণনা চলে, যাতে উত্তম খাবার থেকে নিজেকে বঞ্চিত রাখতে বলা হয়েছে। বহু সূফী এটাকে ভালো জিনিস ত্যাগ করার দলিল বানাতেন। কুরতুবী বলেন, আয়াতটি এই বর্ণনাকে খণ্ডন করে। এর কোনো ভিত্তি নেই, কারণ কুরআন একে প্রত্যাখ্যান করে আর প্রতিষ্ঠিত সুন্নাহ এর বিপরীত। তিনি বর্ণনা করেন, ইবরাহীম ইবনে আদহাম মাখন, মধু আর মিহি সাদা রুটি কিনেছিলেন। প্রশ্ন উঠলে বলেছিলেন: পেলে আমরা পুরুষের মতো খাই, না পেলে পুরুষের মতো সবর করি।"
          }
        ]
      },
      {
        "h": {
          "en": "Over Many, Not Over All",
          "bn": "অনেকের উপর, সবার উপর নয়"
        },
        "p": [
          {
            "en": "The last clause carries the verse's open question: wa-faddalnahum 'ala kathirin mimman khalaqna tafdila, and We preferred them over many of those We created. Ibn Kathir names the obvious ones, all animals and kinds of creatures, and al-Qurtubi says cattle, beasts, wild animals and birds, surpassed by mastery and dominion, by reward and recompense, by discernment and accurate insight. Then the question: who stands outside many? Al-Baghawi states the plain sense first. He preferred them over many of His creatures, not over all.",
            "bn": "শেষ বাক্যাংশেই আয়াতের খোলা প্রশ্নটা: ওয়া ফাদ্দালনাহুম আলা কাসীরিম মিম্মান খালাকনা তাফদীলা, আর আমি তাদের আমার সৃষ্টির অনেকের উপর শ্রেষ্ঠত্ব দিয়েছি। যাদের কথা স্পষ্ট, তাদের নাম ইবন কাসীর বলেন: সব প্রাণী ও নানা জাতের সৃষ্টি। কুরতুবী বলেন গবাদি পশু, চতুষ্পদ, বন্য জন্তু আর পাখি। মানুষ তাদের ছাড়িয়ে গেছে প্রাধান্য ও কর্তৃত্বে, সওয়াব ও প্রতিদানে, বিচারবোধ ও নির্ভুল অন্তর্দৃষ্টিতে। এরপর প্রশ্ন: 'অনেক'-এর বাইরে কারা? বাগাভী আগে আয়াতের বাহ্যিক অর্থটা বলেন। আল্লাহ তাদের শ্রেষ্ঠত্ব দিয়েছেন অনেকের উপর, সবার উপর নয়।"
          },
          {
            "en": "Then he lays out the views. Some said humans were preferred over all creation except the angels. Al-Kalbi said over all except a group of angels: Jibril, Mika'il, Israfil, the Angel of Death and their like. Others said over all creation, the angels included, since most can stand in place of all, as in 26:221, 26:222 and 26:223, where most of them are liars means all of them. Al-Baghawi's own preference is a split: ordinary believers are better than ordinary angels, and the elite of the believers better than the elite of the angels, citing 98:7.",
            "bn": "তারপর তিনি মতগুলো সাজান। কেউ বলেছেন, ফেরেশতা ছাড়া সব সৃষ্টির উপর মানুষকে শ্রেষ্ঠত্ব দেওয়া হয়েছে। কালবী বলেছেন, সবার উপর, শুধু একদল ফেরেশতা বাদে: জিবরীল, মীকাঈল, ইসরাফীল, মৃত্যুর ফেরেশতা ও তাঁদের মতো আরও কয়েকজন। অন্যরা বলেছেন, ফেরেশতাসহ গোটা সৃষ্টির উপর। তাঁদের যুক্তি, 'অধিকাংশ' কখনো 'সবাই' অর্থে আসে। যেমন ২৬:২২১, ২৬:২২২ ও ২৬:২২৩, যেখানে 'তাদের অধিকাংশই মিথ্যাবাদী' মানে তারা সবাই। বাগাভীর নিজের পছন্দ মাঝামাঝি: সাধারণ মুমিন সাধারণ ফেরেশতার চেয়ে উত্তম, আর বিশিষ্ট মুমিন বিশিষ্ট ফেরেশতার চেয়ে উত্তম। প্রমাণ হিসেবে তিনি আনেন ৯৮:৭।"
          },
          {
            "en": "Al-Qurtubi takes up the opposite inference. A faction, he reports, said the verse requires the angels to be preferred over humans and jinn, since they are the ones set apart, as in the words nor the angels brought near, from 4:172. He answers that this does not follow from the verse. The comparison here is between humans and jinn: the jinn are the many who are surpassed, and the angels stand outside it, for the verse does not mention them. The angels may be better, or the reverse, or they are equal; on the whole, he says, the question does not reach certainty.",
            "bn": "কুরতুবী উল্টো দিকের সিদ্ধান্তটা নিয়ে কথা বলেন। তিনি জানান, একদল বলেছে, আয়াত থেকে প্রমাণ হয় ফেরেশতারা মানুষ ও জিনের চেয়ে শ্রেষ্ঠ, কারণ আলাদা করে উল্লেখ পেয়েছেন তাঁরাই, যেমন ৪:১৭২-এর কথায়: আর নৈকট্যপ্রাপ্ত ফেরেশতারাও না। কুরতুবীর জবাব, আয়াত থেকে এটা অনিবার্যভাবে আসে না। এখানে তুলনা মানুষ আর জিনের মধ্যে। জিনরাই সেই 'অনেক', যাদের উপর মানুষকে শ্রেষ্ঠত্ব দেওয়া হয়েছে। ফেরেশতারা এর বাইরে, আয়াত তাঁদের কথা তোলেইনি। হতে পারে ফেরেশতারা শ্রেষ্ঠ, হতে পারে উল্টো, হতে পারে সমান। মোটকথা, তাঁর ভাষায়, এ প্রশ্নের আলোচনা নিশ্চিত সিদ্ধান্তে পৌঁছায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports, Ranks and Their Grades",
          "bn": "বর্ণনা, মর্যাদা ও সনদের মান"
        },
        "p": [
          {
            "en": "Ibn Kathir records that the verse has been cited as evidence that humankind is superior to the angels as a kind; the abridged English edition renders this as the verse indicating it. He brings reports and grades them himself. One, from Zayd ibn Aslam, which at-Tabari also gives, has the angels ask for the next world since Adam's children were given this one; Allah answers that He will not make the righteous offspring of the one He created with His hands like the one to whom He said Be. Ibn Kathir calls that route mursal.",
            "bn": "ইবন কাসীর জানান, এই আয়াতকে দলিল বানানো হয়েছে যে জাতি হিসেবে মানুষ ফেরেশতার চেয়ে শ্রেষ্ঠ। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে কথাটা এসেছে এভাবে: আয়াতটি তা-ই নির্দেশ করে। এরপর তিনি কয়েকটি বর্ণনা আনেন এবং নিজেই সেগুলোর মান বলেন। যায়দ ইবনে আসলাম থেকে একটি বর্ণনা তাবারীও এনেছেন। তাতে ফেরেশতারা আবেদন করেন, আদম সন্তানকে দুনিয়া দেওয়া হয়েছে, তাই তাঁদের আখিরাত দেওয়া হোক। আল্লাহ জবাব দেন, যাকে তিনি নিজ হাতে সৃষ্টি করেছেন তার নেক বংশধরকে তিনি তার সমান করবেন না, যাকে তিনি বলেছিলেন 'হও', আর সে হয়ে গেল। ইবন কাসীর এই সূত্রকে মুরসাল বলেন।"
          },
          {
            "en": "He adds versions traced to the Prophet ﷺ through at-Tabarani and Ibn 'Asakir, and ends with one saying nothing is more honoured with Allah on the Day of Resurrection than the son of Adam, not even the angels, which he calls very strange. Al-Baghawi gives a similar report from Jabir (RA) without a grading, and Abu Hurayra's (RA) saying that the believer is more honoured with Allah than the angels with Him. No fetched tafsir attaches to this verse a hadith from al-Bukhari, Muslim or the Sunan.",
            "bn": "এরপর তিনি তাবারানী ও ইবনে আসাকিরের সূত্রে নবী ﷺ পর্যন্ত পৌঁছানো কয়েকটি রূপ আনেন। শেষে আনেন একটি বর্ণনা, যাতে বলা হয়েছে, কিয়ামতের দিন আল্লাহর কাছে আদম সন্তানের চেয়ে সম্মানিত কিছু নেই, ফেরেশতারাও নয়। এটিকে তিনি অত্যন্ত গরীব বলেন। বাগাভী জাবির (রাঃ) থেকে এ রকম একটি বর্ণনা আনেন, মান উল্লেখ না করে। সঙ্গে আবু হুরায়রা (রাঃ)-এর উক্তি: আল্লাহর কাছে মুমিন তাঁর নিকটবর্তী ফেরেশতাদের চেয়েও বেশি সম্মানিত। বুখারী, মুসলিম কিংবা সুনান গ্রন্থের কোনো হাদীস সংগৃহীত কোনো তাফসীর এই আয়াতের সঙ্গে যুক্ত করেনি।"
          },
          {
            "en": "Ma'arif al-Qur'an gives a tiered answer: righteous believers in general above angels in general, special angels such as Jibra'il and Mika'il above the general righteous, and the prophets (AS) above even the special angels. Its reason: animals have desire without reason, angels reason without desire, humans both, and whoever masters desire by reason reaches a station above many angels. These are the views; this article takes none of them, and al-Qurtubi's caution stands beside the rest.",
            "bn": "মাআরিফুল কুরআন স্তরভিত্তিক একটা জবাব দেয়। সাধারণ নেককার মুমিন সাধারণ ফেরেশতার উপরে। জিবরীল ও মীকাঈলের মতো বিশিষ্ট ফেরেশতা সাধারণ নেককারদের উপরে। আর নবীগণ (আঃ) বিশিষ্ট ফেরেশতাদেরও উপরে। এর কারণ হিসেবে বলা হয়, পশুর আছে কামনা, আকল নেই। ফেরেশতার আকল আছে, কামনা নেই। মানুষের দুটোই আছে। যে আকল দিয়ে কামনাকে বশে আনে, সে বহু ফেরেশতার চেয়ে উঁচু মর্যাদায় পৌঁছায়। মতগুলো এই। এ লেখা এর কোনোটাকে নিজের মত বলে নেয় না, আর কুরতুবীর সতর্ক কথাটাও এদের পাশেই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Honour That Asks Thanks",
          "bn": "যে সম্মান শুকরিয়া চায়"
        },
        "p": [
          {
            "en": "As-Sa'di closes his comment with a question. Will they not give thanks to the One who granted the blessings and turned away harm, and not let the blessings veil them from the Giver, so that they are busied with them instead of worshipping their Lord, or even use them to disobey Him? It is the question 17:67 raised at sea. The next verses carry it to its end: 17:71 speaks of the Day every people is called with its imam, and 17:72 says that whoever is blind in this life is blind in the Hereafter.",
            "bn": "সা'দী তাঁর ব্যাখ্যা শেষ করেন একটা প্রশ্নে। যিনি নিয়ামত দিয়েছেন আর বিপদ সরিয়ে দিয়েছেন, তারা কি তাঁর শুকরিয়া আদায় করবে না? নিয়ামত যেন দাতার কাছ থেকে তাদের আড়াল না করে, এমন না হয় যে রবের ইবাদত ছেড়ে তারা নিয়ামতেই মগ্ন থাকে, কিংবা সেগুলো দিয়েই তাঁর নাফরমানি করে। এই প্রশ্নই ১৭:৬৭ তুলেছিল সমুদ্রের বুকে। পরের আয়াতগুলো একে শেষ পর্যন্ত নিয়ে যায়। ১৭:৭১ বলে সেই দিনের কথা, যেদিন প্রত্যেক দলকে তার ইমামসহ ডাকা হবে। আর ১৭:৭২ বলে, যে এখানে অন্ধ, সে আখিরাতেও অন্ধ।"
          },
          {
            "en": "The honour is given to the children of Adam as a whole, not to a particular nation, lineage or creed among them. The stature, speech, intellect and provision the commentators list belong to the stranger as much as to oneself, so contempt for any person slights what Allah says He honoured. And for oneself, the intellect was given to see the sun of revelation, and the good things to be eaten with thanks, neither refused nor turned against the Giver.",
            "bn": "সম্মানটা দেওয়া হয়েছে আদম সন্তানকে, তাদের ভেতরের কোনো এক জাতি, বংশ বা ধর্মের লোককে নয়। মুফাসসিররা যে দেহগঠন, বাকশক্তি, আকল আর রিযকের কথা বলেছেন, তা অচেনা মানুষটিরও যেমন, আপনারও তেমন। তাই কাউকে তুচ্ছ করা মানে আল্লাহ যাকে সম্মানিত বলেছেন, তাকে ছোট করা। আর নিজের বেলায়: আকল দেওয়া হয়েছে ওহীর সূর্য দেখার জন্য, আর পবিত্র রিযক দেওয়া হয়েছে শুকরিয়ার সঙ্গে খাওয়ার জন্য। তা প্রত্যাখ্যান করার জন্য নয়, দাতার বিরুদ্ধে কাজে লাগানোর জন্যও নয়।"
          }
        ]
      }
    ]
  },
  "17:71": {
    "sections": [
      {
        "h": {
          "en": "Called on That Day",
          "bn": "সেদিনের সেই ডাক"
        },
        "p": [
          {
            "en": "After honouring the children of Adam and carrying them over land and sea, the surah lifts its gaze to the end of the road. Remember the Day, it says, when We call every people with their imam. Al-Muyassar reads the whole verse as at once glad tidings and warning: a herald will summon each community together with whoever it followed in the world. The scene opens not on a courtroom's terror but on a name being called, and a crowd rising to answer to it.",
            "bn": "আদমসন্তানকে সম্মান দেওয়ার পর, জলে-স্থলে তাদের বহন করার কথা বলার পর, সূরাটি চোখ তোলে পথের শেষ মাথার দিকে। আয়াত বলছে, স্মরণ করো সেই দিন, যেদিন আমি প্রতিটি সম্প্রদায়কে তাদের ইমামসহ ডাকব। মুয়াসসার পুরো আয়াতটিকে একই সঙ্গে সুসংবাদ ও সতর্কবাণী হিসেবে পড়েন: একজন ঘোষক প্রতিটি দলকে ডাকবেন, আর সঙ্গে ডাকবেন দুনিয়ায় তারা যাকে অনুসরণ করত তাকেও। দৃশ্যটা শুরু হয় আদালতের আতঙ্ক দিয়ে নয়; শুরু হয় নাম ধরে ডাক দিয়ে, আর সেই ডাকে সাড়া দিতে উঠে দাঁড়ানো এক জনতা দিয়ে।"
          },
          {
            "en": "The verse makes three moves in a single breath. First the summons, every people called with their imam. Then a division: whoever is given his record in his right hand. Then a promise about that group — they read their record, and they are not wronged so much as a fatil. Much of the surah before this warned the ungrateful; here the light falls on the people of the right hand. Their portion is joy, and the article that follows stays with them, as the verse does, before the darker hand is ever named.",
            "bn": "আয়াতটি এক নিঃশ্বাসে তিনটি কাজ করে। প্রথমে ডাক: প্রতিটি সম্প্রদায়কে ডাকা হবে তাদের ইমামসহ। তারপর ভাগ: যাকে তার আমলনামা ডান হাতে দেওয়া হবে। তারপর সেই দলকে নিয়ে এক প্রতিশ্রুতি: তারা নিজেদের আমলনামা পড়বে, আর তাদের ওপর সুতো পরিমাণও জুলুম করা হবে না। এর আগে সূরার অনেকটা অংশ অকৃতজ্ঞদের সতর্ক করেছে; এখানে আলো পড়েছে ডান হাতের লোকদের ওপর। তাদের ভাগে আনন্দ। আর এই লেখাও, আয়াতের মতোই, তাদের সঙ্গেই থাকে; আঁধার হাতের কথা ওঠার আগেই।"
          }
        ]
      },
      {
        "h": {
          "en": "What 'Imam' Means Here",
          "bn": "ইমাম এখানে কী বোঝায়"
        },
        "p": [
          {
            "en": "The commentators genuinely differ over what imam means, and the difference is old and unforced. Mujahid and Qatadah read it as their prophet: every nation summoned with the messenger sent to it. Ibn Kathir sets this beside another verse — for every nation there is a messenger, and when their messenger comes it is judged with justice (10:47). Some of the early scholars, he notes, saw in this a great honour for the people of hadith, since their imam on that Day would be the Prophet himself.",
            "bn": "ইমাম শব্দের অর্থ নিয়ে তাফসীরকারদের মধ্যে সত্যিই মতভেদ আছে, আর এই মতভেদ পুরোনো ও স্বাভাবিক। মুজাহিদ ও কাতাদার মতে ইমাম মানে তাদের নবী: প্রতিটি জাতিকে ডাকা হবে তাদের কাছে পাঠানো রাসূলসহ। ইবন কাসীর এর পাশে আরেকটি আয়াত রাখেন: প্রতিটি জাতির জন্য আছেন একজন রাসূল; তাদের রাসূল যখন আসবেন, তখন তাদের মধ্যে ন্যায়ের সঙ্গে ফয়সালা করা হবে (১০:৪৭)। তিনি জানান, পূর্বসূরি আলিমদের কেউ কেউ এতে হাদিসের লোকদের জন্য বড় সম্মান দেখেছেন, কারণ সেদিন তাদের ইমাম হবেন স্বয়ং নবী ﷺ।"
          },
          {
            "en": "A second group read imam as the record of a person's own deeds. Ibn Abbas, al-Hasan, Abu al-Aliyah and ad-Dahhak took it this way, and Ibn Kathir judged this the strongest reading. He rests it on another verse, where God says He has counted everything in a clear register, imamin mubin (36:12), and on this verse's own next words: whoever is given his record. A book is called an imam, al-Qurtubi explains, because people turn back to it to settle a dispute, as they turn to a leader.",
            "bn": "আরেক দলের মতে ইমাম মানে মানুষের নিজের আমলনামা। ইবন আব্বাস, হাসান, আবুল আলিয়া ও দাহহাক এ অর্থই নিয়েছেন, আর ইবন কাসীর এটিকেই সবচেয়ে শক্ত মত বলেছেন। এর দলিল হিসেবে তিনি আনেন আরেকটি আয়াত, যেখানে আল্লাহ বলেন, তিনি সবকিছু গুনে রেখেছেন এক সুস্পষ্ট কিতাবে, ইমামিম মুবীন (৩৬:১২)। আর আনেন এই আয়াতেরই পরের কথা: যাকে তার আমলনামা দেওয়া হবে। কুরতুবী ব্যাখ্যা করেন, কিতাবকে ইমাম বলা হয়, কারণ বিবাদ মেটাতে মানুষ তার কাছে ফিরে যায়, যেমন ফিরে যায় নেতার কাছে।"
          },
          {
            "en": "Two further readings survive. Ibn Zayd took imam as the scripture revealed to each people: the people of the Torah called by the Torah, the people of the Qur'an by the Qur'an, each asked whether they kept its commands. Ali reportedly read it as the leader of their own age, and al-Baghawi records from Ibn Abbas the same: the imam who summoned them in the world, whether to guidance or astray — God speaks of leaders who guide by His command (21:73) and of leaders who call to the Fire (28:41).",
            "bn": "আরও দুটি মত টিকে আছে। ইবন যায়দের মতে ইমাম মানে প্রতিটি জাতির ওপর নাজিল হওয়া কিতাব: তাওরাতের লোকদের ডাকা হবে তাওরাত ধরে, কুরআনের লোকদের কুরআন ধরে, আর প্রত্যেককে জিজ্ঞেস করা হবে, তারা তার হুকুম মেনেছে কি না। আলী (রাঃ) থেকে বর্ণিত, তিনি একে বুঝেছেন নিজেদের যুগের নেতা হিসেবে। বাগাভীও ইবন আব্বাস থেকে একই কথা এনেছেন: দুনিয়ায় যে ইমাম তাদের ডাকত, হেদায়েতের দিকে হোক বা গোমরাহির দিকে। আল্লাহ এমন নেতাদের কথাও বলেছেন, যাঁরা তাঁর হুকুমে পথ দেখান (২১:৭৩), আবার এমন নেতাদের কথাও, যারা জাহান্নামের দিকে ডাকে (২৮:৪১)।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Reading the Scholars Chose",
          "bn": "আলিমরা কোন মত বেছে নিয়েছেন"
        },
        "p": [
          {
            "en": "Here two great commentators part ways, and the verse leaves room for both. At-Tabari weighs the readings and prefers the leader followed in the world, on a plain linguistic ground: in the speech of the Arabs, imam most commonly means whoever is imitated and followed, and that likeliest sense is the default unless proof forces another. Ibn Kathir, weighing the same evidence, prefers the record of deeds, held up by the clear register of 36:12 and by the verse's own turn to the record given in the right hand.",
            "bn": "এখানে দুই বড় তাফসীরকারের পথ আলাদা হয়ে যায়, আর আয়াতে দুজনের মতেরই জায়গা আছে। তাবারী সব মত যাচাই করে দুনিয়ায় অনুসৃত নেতার অর্থটিকেই অগ্রাধিকার দেন, আর তাঁর যুক্তি সোজা ভাষাগত: আরবদের কথায় ইমাম বলতে সাধারণত তাকেই বোঝায়, যাকে অনুকরণ ও অনুসরণ করা হয়। অন্য অর্থ নিতে বাধ্য করার মতো দলিল না থাকলে সবচেয়ে প্রচলিত অর্থটাই ধরতে হয়। ইবন কাসীর একই প্রমাণ যাচাই করে অগ্রাধিকার দেন আমলনামার অর্থকে। তাঁর পক্ষে আছে ৩৬:১২-এর সুস্পষ্ট কিতাব, আর আয়াতেরই পরের অংশে ডান হাতে দেওয়া আমলনামার কথা।"
          },
          {
            "en": "A further view deserves noting for how the tradition itself checks it. Muhammad ibn Ka'b read imam as a plural, meaning people would be summoned by their mothers. Al-Qurtubi records the three reasons some gave for it, then sets against it a report from al-Bukhari and Muslim: on the Day of Resurrection a banner is raised for every treacherous person, and it is said, this is the treachery of so-and-so, son of so-and-so. Being named by the father, he argues, tells against being called by the mother. The plainest sense stays with the imam a people followed.",
            "bn": "আরেকটি মত উল্লেখ করার মতো, কারণ এতে দেখা যায় আমাদের আলিমরা নিজেরাই কীভাবে মত যাচাই করেছেন। মুহাম্মদ ইবন কা'ব 'ইমাম' শব্দটিকে বহুবচন ধরে পড়েছেন, অর্থাৎ মানুষকে ডাকা হবে তাদের মায়ের নামে। কুরতুবী এই মতের পক্ষে দেওয়া তিনটি কারণ উল্লেখ করেন, তারপর এর বিপরীতে রাখেন বুখারী ও মুসলিমের একটি বর্ণনা: কিয়ামতের দিন প্রত্যেক বিশ্বাসঘাতকের জন্য একটি পতাকা তোলা হবে, আর বলা হবে, এ হলো অমুকের ছেলে অমুকের বিশ্বাসঘাতকতা। তাঁর যুক্তি, বাবার নামে ডাকা হবে, এটাই মায়ের নামে ডাকার মতের বিপক্ষে যায়। তাই সবচেয়ে সহজ অর্থ সেটাই থাকে: যে ইমামকে কোনো সম্প্রদায় অনুসরণ করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sixty Cubits and a Crown",
          "bn": "ষাট হাত আর এক মুকুট"
        },
        "p": [
          {
            "en": "A narration ties the whole scene together, and at-Tirmidhi records it directly under this verse. On the authority of Abu Hurayrah, the Prophet, explaining the Day We call every people with their imam, said: one of them will be called and given his record in his right hand, his body made to grow sixty cubits tall, his face turned white, and on his head a crown of pearls that gleams. At-Tirmidhi graded the report hasan gharib — sound but singular in its chain.",
            "bn": "একটি বর্ণনা গোটা দৃশ্যটিকে এক সুতোয় গেঁথে দেয়, আর তিরমিযী তা এনেছেন ঠিক এই আয়াতের ব্যাখ্যায়। আবু হুরায়রা (রাঃ) থেকে বর্ণিত, নবী ﷺ 'যেদিন আমি প্রতিটি সম্প্রদায়কে তাদের ইমামসহ ডাকব' আয়াতের ব্যাখ্যায় বলেছেন: তাদের একজনকে ডাকা হবে, তার ডান হাতে আমলনামা দেওয়া হবে, তার শরীর বাড়িয়ে ষাট হাত লম্বা করে দেওয়া হবে, চেহারা সাদা উজ্জ্বল করে দেওয়া হবে, আর মাথায় পরানো হবে ঝলমলে মুক্তার মুকুট। তিরমিযী বর্ণনাটিকে বলেছেন হাসান গারীব, অর্থাৎ গ্রহণযোগ্য, তবে এর সনদ একটিই।"
          },
          {
            "en": "Ibn Kathir cites the very same hadith through al-Hafiz al-Bazzar, by the same chain of al-Suddi, from his father, from Abu Hurayrah, and notes that al-Bazzar said it is related only through this single route. That candour matters: the report is not concealed behind a claim of mass transmission, and a lone chain is exactly what hasan gharib records. Both Ma'arif al-Qur'an and al-Qurtubi cite the Tirmidhi wording too, so the narration's tie to this verse rests on more than a single book.",
            "bn": "ইবন কাসীর ঠিক এই হাদিসটিই এনেছেন হাফিজ আল-বাযযারের সূত্রে, একই সনদে: সুদ্দী থেকে, তিনি তাঁর বাবা থেকে, তিনি আবু হুরায়রা (রাঃ) থেকে। সঙ্গে জানিয়েছেন, আল-বাযযার বলেছেন এটি কেবল এই একটি সূত্রেই বর্ণিত। এই খোলাখুলি স্বীকারোক্তির দাম আছে। বর্ণনাটিকে বহু সূত্রে বর্ণিত বলে দাবি করে আড়াল করা হয়নি; আর একক সনদের কথাই তো 'হাসান গারীব' পরিভাষায় লেখা থাকে। মাআরিফুল কুরআন ও কুরতুবী দুজনেই তিরমিযীর শব্দ উদ্ধৃত করেছেন, তাই এই আয়াতের সঙ্গে বর্ণনাটির যোগ কেবল একটি বইয়ের ওপর দাঁড়িয়ে নেই।"
          },
          {
            "en": "Then, the hadith goes on, he walks to his companions, who see him from afar and pray, our Lord, bring him to us and bless us through him; and he reaches them and says, rejoice, for every one of you will have the like of this. The disbeliever, by contrast, is blackened of face and his companions recoil. The report keeps its warning, yet its centre of gravity is the joy of the man holding his own good news in his hand.",
            "bn": "বর্ণনায় এরপর আছে, সে হেঁটে যায় তার সঙ্গীদের দিকে। তারা দূর থেকে তাকে দেখে দোয়া করে: হে আমাদের রব, একে আমাদের কাছে এনে দিন, আর তাকে দিয়ে আমাদের বরকত দিন। সে তাদের কাছে পৌঁছে বলে, খুশি হও, তোমাদের প্রত্যেকে এমনটাই পাবে। কাফিরের দশা ঠিক উল্টো: তার চেহারা কালো করে দেওয়া হয়, আর সঙ্গীরা তাকে দেখে পিছিয়ে যায়। বর্ণনাটিতে সতর্কবাণীও আছে, তবু এর মূল সুর সেই মানুষের আনন্দ, যার হাতে তার নিজের সুসংবাদ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Record Read in Joy",
          "bn": "আনন্দে পড়া আমলনামা"
        },
        "p": [
          {
            "en": "Why does the verse say they read their record, rather than that they receive it? Ibn Kathir answers from the heart of it: out of their gladness and delight at the good deeds recorded there, they read it and love to read it. As-Sa'di draws the two halves of the verse together — this is the person who followed his guiding imam and was steered by his book, so his good deeds grew many and his failings few. The right hand is not an accident of that Day; it is the harvest of a life spent behind a true guide.",
            "bn": "আয়াত কেন বলছে তারা আমলনামা পড়বে, শুধু হাতে পাবে বলছে না? ইবন কাসীর এর জবাব দেন একেবারে মনের কথা থেকে: সেখানে লেখা নেক আমল দেখে তারা এত খুশি হয় যে পড়ে, আর পড়তে ভালোবাসে। সা'দী আয়াতের দুই অংশকে মিলিয়ে দেন। এ সেই মানুষ, যে তার হেদায়েতের ইমামকে অনুসরণ করেছে আর তার কিতাব মেনে চলেছে; তাই তার নেকি বেড়েছে, আর ভুলত্রুটি কমেছে। সেদিন ডান হাত কোনো কাকতালীয় ব্যাপার নয়; সত্য পথপ্রদর্শকের পেছনে কাটানো এক জীবনের ফসল।"
          },
          {
            "en": "Ma'arif al-Qur'an notes that the happy believer does not read in silence — he calls others to read it too, the way a man shares a letter that clears his name. His joy, it adds, is the joy of faith kept intact and of rescue from lasting punishment, even if some deeds still await their account. The same delight rings in another passage, where the man given his record in the right hand cries out, here, read my record (69:19). On this Day, the good is not hidden away; it is announced. The believer's shame, if any remained, is covered; only the good is read out.",
            "bn": "মাআরিফুল কুরআন লক্ষ করে, খুশি মুমিন চুপচাপ পড়ে না। সে অন্যদেরও ডেকে পড়তে বলে, যেমন কেউ নিজেকে নির্দোষ প্রমাণ করা চিঠি সবাইকে দেখায়। বইটি আরও বলে, তার আনন্দ ঈমান অটুট থাকার আনন্দ, স্থায়ী শাস্তি থেকে বেঁচে যাওয়ার আনন্দ, যদিও কিছু আমলের হিসাব হয়তো তখনো বাকি। একই খুশি বাজে আরেক আয়াতে, যেখানে ডান হাতে আমলনামা পাওয়া মানুষটি চিৎকার করে বলে: এই নাও, আমার আমলনামা পড়ে দেখো (৬৯:১৯)। সেদিন ভালোকে লুকিয়ে রাখা হয় না, ঘোষণা করা হয়। মুমিনের লজ্জার কিছু থেকে থাকলেও তা ঢেকে দেওয়া হয়; সবার সামনে পড়া হয় শুধু ভালোটুকু।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Thread's Worth",
          "bn": "সুতো পরিমাণও নয়"
        },
        "p": [
          {
            "en": "The verse ends with a startlingly small measure: they are not wronged by so much as a fatil. At-Tabari, al-Qurtubi and Ibn Kathir all give the same picture — the fatil is the fine, twisted thread that lies in the long groove on the face of a date-stone. Split a date-pit and look: that hair-thin fibre is the byword the Arabs reached for when they meant the most negligible thing imaginable. Not even that much of anyone's due, the verse says, will be shaved off. The image is deliberately homely, a thing you could pinch between your fingers, so that the scale of God's precision is unmistakable.",
            "bn": "আয়াত শেষ হয় অবাক করার মতো ছোট এক মাপ দিয়ে: তাদের ওপর সুতো পরিমাণও জুলুম করা হবে না। তাবারী, কুরতুবী ও ইবন কাসীর সবাই একই ছবি দেন: খেজুরের আঁটির গায়ে যে লম্বা খাঁজ, তার ভেতরে পড়ে থাকা সরু, পাকানো সুতোটাই ফাতীল। একটা খেজুরের আঁটি চিরে দেখুন। চুলের মতো সরু ওই আঁশটাই ছিল আরবদের প্রবাদ; সবচেয়ে তুচ্ছ জিনিস বোঝাতে তারা এর কথাই বলত। আয়াত বলছে, কারও প্রাপ্য থেকে ততটুকুও কেটে নেওয়া হবে না। ছবিটা ইচ্ছে করেই ঘরোয়া, দুই আঙুলে চিমটি দিয়ে ধরা যায় এমন জিনিস, যাতে আল্লাহর হিসাব কতটা নিখুঁত, তা নিয়ে কোনো সংশয় না থাকে।"
          },
          {
            "en": "For the people of the right hand, this measure works in a single direction. As-Sa'di is precise: they are not wronged of a fatil of the good they did. Al-Baghawi and al-Muyassar say the same — not the smallest fraction of their reward will be diminished. Justice here does not mean a cold ledger balanced to the last entry; it means that every hidden kindness, every unseen struggle, every prayer nobody witnessed is weighed and paid in full. Nothing good is lost in God's keeping. That is why the reading is joy and not dread.",
            "bn": "ডান হাতের লোকদের বেলায় এই মাপ কাজ করে এক দিকেই। সা'দী কথাটা স্পষ্ট করে দেন: তারা যে ভালো কাজ করেছে, তার সুতো পরিমাণও তাদের থেকে কমানো হবে না। বাগাভী ও মুয়াসসারও একই কথা বলেন: তাদের প্রতিদানের সামান্যতম অংশও কমবে না। এখানে ন্যায়বিচার মানে শেষ অঙ্ক পর্যন্ত মেলানো কোনো নীরস হিসাবের খাতা নয়। এর মানে, প্রতিটি গোপন দয়া, প্রতিটি অদেখা সংগ্রাম, কেউ দেখেনি এমন প্রতিটি নামাজ ওজন করা হবে, আর তার পুরো প্রতিদান দেওয়া হবে। আল্লাহর কাছে রাখা কোনো ভালো কাজ হারিয়ে যায় না। তাই আমলনামা পড়া সেদিন আনন্দের, ভয়ের নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Hand the Verse Names",
          "bn": "আয়াত যে হাতের কথা বলে"
        },
        "p": [
          {
            "en": "It is worth noticing what this verse does not say. It names only the people of the right hand and stops there; the left hand is left for other passages to describe. Ma'arif al-Qur'an points out that, across the Qur'an, it is the disbelievers who receive their record in the left hand, while those who take it in the right are the people of faith, whether steady or stumbling. Ibn Kathir sets our verse beside a fuller scene where both hands appear side by side (69:19), but here the verse deliberately keeps its light on the joyful hand.",
            "bn": "এ আয়াত কী বলে না, সেটাও খেয়াল করার মতো। এটি শুধু ডান হাতের লোকদের কথা বলে, আর সেখানেই থামে; বাঁ হাতের বর্ণনা রেখে দেয় অন্য আয়াতের জন্য। মাআরিফুল কুরআন দেখিয়ে দেয়, গোটা কুরআনে বাঁ হাতে আমলনামা পায় কাফিররা, আর ডান হাতে পায় ঈমানদাররা, তারা অবিচল থাকুক বা মাঝে মাঝে হোঁচট খাক। ইবন কাসীর আমাদের আয়াতটিকে রাখেন আরেকটি পূর্ণ দৃশ্যের পাশে, যেখানে দুই হাতের কথাই পাশাপাশি এসেছে (৬৯:১৯)। তবে এখানে আয়াত ইচ্ছে করেই তার আলো ধরে রাখে আনন্দের হাতটির ওপর।"
          },
          {
            "en": "This restraint carries a caution. The verse assigns no living person to either hand, and neither may we. It does not hand us a test for sorting our neighbours into the saved and the doomed; the disbeliever it warns of is a matter left to God, who alone reads the heart. What the verse does is turn the listener's eye inward — not to rank others, but to ask which hand his own life is reaching toward. The summons is public, but the reckoning it points to is deeply personal.",
            "bn": "এই সংযমের মধ্যে একটা সতর্কতাও আছে। আয়াত কোনো জীবিত মানুষকে কোনো হাতে বসায় না, আমরাও বসাতে পারি না। প্রতিবেশীদের নাজাতপ্রাপ্ত আর ধ্বংসপ্রাপ্ত দুই দলে ভাগ করার কোনো মাপকাঠি আয়াত আমাদের হাতে দেয় না। যে কাফিরের ব্যাপারে আয়াত সতর্ক করে, তার ফয়সালা আল্লাহর হাতে; অন্তরের খবর একমাত্র তিনিই জানেন। আয়াত বরং শ্রোতার চোখ ফিরিয়ে দেয় তার নিজের দিকে। অন্যদের বিচার করতে নয়, নিজেকে জিজ্ঞেস করতে: আমার জীবন কোন হাতের দিকে এগোচ্ছে? ডাকটা হবে সবার সামনে, কিন্তু যে হিসাবের দিকে তা ইঙ্গিত করে, তা একান্তই ব্যক্তিগত।"
          }
        ]
      },
      {
        "h": {
          "en": "Choosing Your Imam Now",
          "bn": "এখনই নিজের ইমাম বেছে নিন"
        },
        "p": [
          {
            "en": "If the summons on that Day is by the imam a people followed, then the most practical question the verse asks is present-tense: whom am I following now? As-Sa'di's link makes it plain — the hand that receives the record is set by the guide the life was spent behind. A person is always following something: a teacher, a crowd, an appetite, a book. The verse quietly asks whether that leader is bound for the right hand or away from it, and it asks while there is still time to change guides.",
            "bn": "সেদিনের ডাক যদি হয় সেই ইমামের নামে, যাকে কোনো সম্প্রদায় অনুসরণ করেছে, তাহলে আয়াতের সবচেয়ে কাজের প্রশ্নটা আজকের: আমি এখন কাকে অনুসরণ করছি? সা'দীর ব্যাখ্যা কথাটা পরিষ্কার করে দেয়: আমলনামা কোন হাতে আসবে, তা ঠিক হয় সেই পথপ্রদর্শক দিয়ে, যার পেছনে জীবন কেটেছে। মানুষ সবসময় কিছু-না-কিছুর পেছনে চলে: কোনো শিক্ষক, লোকের ভিড়, কোনো খায়েশ, কোনো বই। আয়াত চুপচাপ জিজ্ঞেস করে, সেই নেতা কি ডান হাতের দিকে যাচ্ছে, নাকি তার উল্টো দিকে। আর প্রশ্নটা করে এমন সময়ে, যখন পথপ্রদর্শক বদলানোর সময় এখনো হাতে আছে।"
          },
          {
            "en": "The second half of the answer is being written now, line by line. The record read in joy on that Day is the same record my hands are filling today, in deeds seen and unseen. Nothing true will be left out of it, and nothing good will be shaved away — which is a mercy if the page is worth reading, and a warning if it is not. So the verse turns tomorrow's joy into today's work: follow a guide who leads to the right hand, and write, this week, a line you would be glad to read aloud on the Day you are called.",
            "bn": "জবাবের দ্বিতীয় অংশটা লেখা হচ্ছে এখনই, লাইনের পর লাইন। সেদিন আনন্দে যে আমলনামা পড়া হবে, সেটা তো এই আমলনামাই, যা আজ আমার হাত দুটো ভরে তুলছে দেখা-অদেখা আমলে। সত্য কিছুই এখান থেকে বাদ যাবে না, ভালো কিছুই কেটে নেওয়া হবে না। পাতাটা পড়ার মতো হলে এ এক রহমত, না হলে এক সতর্কবাণী। তাই আয়াত আগামীকালের আনন্দকে আজকের কাজে পরিণত করে: এমন পথপ্রদর্শকের পেছনে চলুন, যিনি ডান হাতের দিকে নিয়ে যান। আর এই সপ্তাহেই এমন একটা লাইন লিখুন, ডাক পড়ার দিনে যা সবাইকে পড়ে শোনাতে আপনার ভালো লাগবে।"
          }
        ]
      }
    ]
  },
  "17:72": {
    "sections": [
      {
        "h": {
          "en": "The Other Side of the Summons",
          "bn": "ডাকের অন্য পাশ"
        },
        "p": [
          {
            "en": "Wa man kana fi hadhihi a'ma fa-huwa fi-l-akhirati a'ma wa adallu sabila: and whoever is blind in this will be blind in the Hereafter, and further astray from the way. The verse follows straight on from 17:71, where every people is called with their imam and those given their record in the right hand read it gladly. That verse kept its light on the right hand; the present verse completes the picture with the person who never saw.",
            "bn": "ওয়া মান কানা ফী হাযিহী আ'মা ফাহুয়া ফিল আখিরাতি আ'মা ওয়া আদাল্লু সাবীলা: আর যে এখানে অন্ধ, সে আখিরাতেও অন্ধ, আর পথ থেকে আরও বেশি বিচ্যুত। আয়াতটি এসেছে ঠিক ১৭:৭১-এর পরেই। সেখানে প্রত্যেক দলকে তাদের ইমামসহ ডাকা হয়, আর যাদের আমলনামা ডান হাতে দেওয়া হয়, তারা খুশি মনে তা পড়ে। সে আয়াতের আলো ছিল ডান হাতের মানুষদের উপর। এ আয়াত ছবিটা শেষ করে সেই মানুষকে দিয়ে, যে কখনো দেখেনি।"
          },
          {
            "en": "As-Sa'di reads the two verses as one lesson. Every community, he says, is called to its religion and its book and asked whether it acted on it. No people is held to the law of a prophet it was not commanded to follow, and Allah punishes no one until the proof has been established against him and he has gone against it. The people of good receive their books in their right hands with great joy; the people of evil cannot even read theirs for grief.",
            "bn": "সা'দী দুটি আয়াতকে একটি শিক্ষা হিসেবে পড়েন। তাঁর কথায়, প্রত্যেক উম্মতকে তার দ্বীন ও তার কিতাবের দিকে ডাকা হবে, আর জিজ্ঞেস করা হবে সে তার উপর আমল করেছে কি না। যে নবীর শরিয়ত মানার হুকুম কোনো জাতিকে দেওয়া হয়নি, তার ভিত্তিতে তাদের পাকড়াও করা হবে না। আর কারও উপর প্রমাণ প্রতিষ্ঠিত হওয়ার পর সে তার বিরোধিতা না করা পর্যন্ত আল্লাহ কাউকে শাস্তি দেন না। ভালো মানুষেরা ডান হাতে আমলনামা পেয়ে খুব খুশি হবে। মন্দ লোকেরা দুঃখ আর বিষাদের ভারে নিজেদের আমলনামা পড়তেও পারবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Word 'This' Points To",
          "bn": "'এটি' শব্দের ইশারা কোন দিকে"
        },
        "p": [
          {
            "en": "At-Tabari opens by saying the interpreters differed over what hadhihi points to. One group took it as the blessings Allah has just counted out. He gives a report through Muhammad ibn Abi Musa in which a question about the verse was answered by reciting 17:70, on the honour given to the children of Adam, their carrying over land and sea and their good provision. Then he said: whoever is blind to giving thanks for these blessings in this world is blind in the Hereafter.",
            "bn": "তাবারী শুরুতেই বলেন, হাযিহী কোন দিকে ইশারা করছে, তা নিয়ে তাফসীরকারদের মধ্যে মতভেদ আছে। একদল একে ধরেছেন সেই নিয়ামতগুলো হিসেবে, যা আল্লাহ এইমাত্র গুনে গুনে বলেছেন। এর পক্ষে তিনি মুহাম্মাদ ইবন আবী মূসার সূত্রে একটি বর্ণনা আনেন। তাতে আয়াতটি সম্পর্কে প্রশ্নের জবাবে ১৭:৭০ তিলাওয়াত করা হয়, যেখানে আছে আদম সন্তানের সম্মান, জলে-স্থলে তাদের বহন আর ভালো রিযিকের কথা। তারপর বলেন, দুনিয়াতে যে এসব নিয়ামতের শোকর আদায়ের ব্যাপারে অন্ধ, সে আখিরাতে অন্ধ।"
          },
          {
            "en": "Al-Qurtubi carries the same direction from Ibn Abbas (RA), through Ikrima. A group from Yemen asked him about the verse, and he told them to read what comes before it, from Your Lord is the One who drives the ship for you over the sea (17:66) to the end of 17:70. Whoever is blind in these blessings and signs that he has seen, Ibn Abbas said, is blind about the Hereafter that he has not witnessed. Al-Baghawi reports this view from Ibn Abbas as well.",
            "bn": "কুরতুবী একই দিকের কথা আনেন ইবন আব্বাস (রাঃ) থেকে, ইকরিমার সূত্রে। ইয়েমেনের একদল লোক তাঁকে আয়াতটির কথা জিজ্ঞেস করলে তিনি বললেন, এর আগের অংশটা পড়ো। শুরু করো 'তোমাদের রব তিনিই, যিনি সাগরে তোমাদের জন্য নৌযান চালান' (১৭:৬৬) থেকে, আর থামো ১৭:৭০-এর শেষে। ইবন আব্বাস বলেন, যে নিয়ামত আর নিদর্শন সে নিজের চোখে দেখেছে, তাতেই যে অন্ধ, না দেখা আখিরাতের ব্যাপারে সে অন্ধ। বাগাভীও এ মতটি ইবন আব্বাস থেকে বর্ণনা করেন।"
          },
          {
            "en": "The other group took hadhihi as this world. At-Tabari carries Ibn Abbas again, by a different chain: whoever is blind to Allah's power in this world. Mujahid says simply: the world. Qatada says: blind to what he saw in it of Allah's blessings, His creation and His wonders, and in a second report he names the heavens, the earth, the mountains and the stars. Ibn Kathir lists Ibn Abbas, Mujahid, Qatada and Ibn Zayd for this worldly life.",
            "bn": "অন্য দল হাযিহী বলতে বুঝেছেন এই দুনিয়া। তাবারী এখানে আবার ইবন আব্বাসকে আনেন, তবে ভিন্ন সূত্রে: যে দুনিয়াতে আল্লাহর কুদরতের ব্যাপারে অন্ধ। মুজাহিদ ছোট্ট করে বলেন: দুনিয়া। কাতাদা বলেন, দুনিয়াতে আল্লাহর নিয়ামত, তাঁর সৃষ্টি আর তাঁর বিস্ময়কর কাজ যা সে দেখেছে, তা থেকে অন্ধ। আরেক বর্ণনায় কাতাদা নিদর্শনগুলোর নামও বলেন: আকাশ, পৃথিবী, পাহাড় আর নক্ষত্র। ইবন কাসীর ইবন আব্বাস, মুজাহিদ, কাতাদা ও ইবন যায়দের নাম নিয়ে বলেন, এর অর্থ দুনিয়ার জীবন।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari Keeps It General",
          "bn": "তাবারী অর্থটা খোলা রাখেন"
        },
        "p": [
          {
            "en": "Ibn Abbas (RA) thus stands on both sides, through different chains, and at-Tabari has to choose. The soundest view, he says, is this: whoever is blind in this world to Allah's proofs that He alone created it, governs it and turns its affairs, is blind in the matter of the Hereafter, which he has not seen or witnessed, and in what will come to pass there. And he is further astray in that matter than he was in the matter of this world, which he did see.",
            "bn": "ফলে ইবন আব্বাস (রাঃ) ভিন্ন ভিন্ন সূত্রে দুই দিকেই আছেন, আর তাবারীকে একটা বেছে নিতে হয়। তাঁর মতে সবচেয়ে সঠিক কথা এই: আল্লাহই একা দুনিয়া সৃষ্টি করেছেন, তিনিই এর ব্যবস্থাপনা করেন, তিনিই এর সবকিছু ঘোরান। এর যে প্রমাণ দুনিয়াতে আছে, তা থেকে যে অন্ধ, সে আখিরাতের ব্যাপারেও অন্ধ। সে আখিরাত সে দেখেনি, চোখের সামনে পায়নি, সেখানে কী ঘটবে তা-ও জানে না। আর যে দুনিয়া সে নিজের চোখে দেখেছে, তার ব্যাপারে সে যতটা বিচ্যুত ছিল, আখিরাতের ব্যাপারে তার চেয়েও বেশি বিচ্যুত।"
          },
          {
            "en": "His reason is the wording itself. Allah did not tie the disbeliever's blindness to some of His proofs rather than others, he argues, so that it could be steered toward the blessings counted in 17:70 alone. He made the statement general, and it stays as general as He made it. The two readings are close, then. On either, the blessings of 17:66 to 17:70 lie inside the field; the question is only whether they are all of it.",
            "bn": "তাঁর যুক্তি আয়াতের ভাষা নিজেই। তিনি বলেন, আল্লাহ কাফিরের অন্ধত্বকে তাঁর কিছু প্রমাণের সঙ্গে বেঁধে দেননি, বাকিগুলো বাদ দিয়ে, যাতে একে শুধু ১৭:৭০-এর নিয়ামতের দিকে ফেরানো যায়। আল্লাহ কথাটা বলেছেন সাধারণভাবে, তাই অর্থও তেমনই সাধারণ থাকবে। অর্থাৎ দুই ব্যাখ্যার দূরত্ব বেশি নয়। যেটাই নিন, ১৭:৬৬ থেকে ১৭:৭০-এর নিয়ামতগুলো এর ভেতরেই পড়ে। প্রশ্ন শুধু এটুকু: এরাই কি সব, নাকি এরা বড় এক তালিকার অংশ।"
          },
          {
            "en": "Ibn Zayd's answer, also in at-Tabari, shows the wider reading at work. Asked about the verse, he recited verses of signs, among them and in yourselves, will you not then see? (51:21), and the passage of ar-Rum from 30:20, He created you from dust, to 30:26, all are devoutly obedient to Him. Everything obeys Him, he said, except the son of Adam. Whoever is blind in these signs, knowing they are from Us and seeing Our power and blessing, is blind in the Hereafter he has not seen.",
            "bn": "ইবন যায়দের জবাব, যা তাবারীতেই আছে, দেখায় বড় অর্থটা দেখতে কেমন। আয়াতটি সম্পর্কে জিজ্ঞেস করা হলে তিনি নিদর্শনের কয়েকটি আয়াত তিলাওয়াত করেন। এর মধ্যে ছিল: আর তোমাদের নিজেদের মধ্যেও, তবু কি তোমরা দেখবে না? (৫১:২১)। আরও পড়েন সূরা রূমের ৩০:২০ থেকে ৩০:২৬ পর্যন্ত অংশ, যা শুরু হয় মাটি থেকে মানুষ সৃষ্টির কথায়, আর শেষ হয় 'সবাই তাঁর অনুগত' কথায়। তারপর বলেন, আদম সন্তান ছাড়া সবাই তাঁর আনুগত্য করে। যে জানে এসব নিদর্শন আমার, আমার কুদরত আর নিয়ামত দেখেও যে এগুলোতে অন্ধ, না দেখা আখিরাতে সে অন্ধ।"
          }
        ]
      },
      {
        "h": {
          "en": "Blind There, or Blind About It?",
          "bn": "সেখানে অন্ধ, নাকি সে বিষয়ে অন্ধ"
        },
        "p": [
          {
            "en": "Fi-l-akhira, in the Hereafter, can be heard in two ways. The first takes it as a time and a place: on that Day, he is blind. As-Sa'di says he is blind there to the road to Paradise, just as he did not walk it in this world, because the recompense is of the same kind as the deed: as you deal, so you are dealt with. The Muyassar has him, on the Day of Resurrection, more blind to the path to Paradise and further from guidance.",
            "bn": "ফিল আখিরাহ, অর্থাৎ আখিরাতে, কথাটা দুইভাবে শোনা যায়। প্রথম ধারা একে ধরে সময় আর স্থান হিসেবে: সেদিন সে অন্ধ। সা'দী বলেন, সেখানে সে জান্নাতে যাওয়ার পথ দেখবে না, ঠিক যেমন দুনিয়াতে সে পথে হাঁটেনি। কারণ প্রতিদান আমলের মতোই হয়: যেমন আচরণ করবে, তেমন আচরণ পাবে। মুয়াসসারের ভাষায়, কিয়ামতের দিন জান্নাতের পথে চলার ব্যাপারে সে আরও বেশি অন্ধ হবে, আর হিদায়াত থেকে আরও দূরে থাকবে।"
          },
          {
            "en": "Mujahid, in a report at-Tabari places at the end of his discussion, says he is blind to his argument in the Hereafter: he will have no case to make. Al-Qurtubi adds, under it is said, that whoever was blind in this world to Allah's proofs will be raised blind, and cites 20:124, We will gather him on the Day of Resurrection blind, and 17:97, blind, dumb and deaf. Both ship here with their own articles on that blindness.",
            "bn": "তাবারী তাঁর আলোচনার শেষে মুজাহিদের যে বর্ণনা রাখেন, তাতে মুজাহিদ বলেন: আখিরাতে সে নিজের পক্ষের দলিলের ব্যাপারে অন্ধ, অর্থাৎ বলার মতো কোনো যুক্তি তার থাকবে না। কুরতুবী 'বলা হয়' দিয়ে আরও আনেন: যে দুনিয়াতে আল্লাহর দলিল থেকে অন্ধ ছিল, তাকে অন্ধ করে ওঠানো হবে। এর পক্ষে তিনি দুটি আয়াত আনেন: ২০:১২৪, কিয়ামতের দিন আমি তাকে অন্ধ অবস্থায় একত্র করব, আর ১৭:৯৭, অন্ধ, বোবা ও বধির অবস্থায়। দুটি আয়াতেরই আলাদা প্রবন্ধ এখানে আছে, সে অন্ধত্বের আলোচনা সেখানেই।"
          },
          {
            "en": "The other line hears fi-l-akhira as fi amri-l-akhira, in the matter of the Hereafter. Al-Qurtubi glosses it so in his first comment. Ibn Abbas, in the Ikrima report, says blind about the Hereafter he has not witnessed, and Qatada says blind in what is hidden from him of the Hereafter. At-Tabari's chosen reading belongs here too. On this line the comparison runs from the seen to the unseen: whoever cannot read the signs before his eyes will find the way beyond them harder still.",
            "bn": "অন্য ধারা ফিল আখিরাহ শোনে ফী আমরিল আখিরাহ হিসেবে, অর্থাৎ আখিরাতের বিষয়ে। কুরতুবী তাঁর প্রথম মন্তব্যেই এভাবে ব্যাখ্যা দেন। ইকরিমার বর্ণনায় ইবন আব্বাস বলেন, না দেখা আখিরাতের ব্যাপারে অন্ধ। কাতাদা বলেন, আখিরাতের যা তার চোখের আড়ালে, সে বিষয়ে অন্ধ। তাবারীর বেছে নেওয়া ব্যাখ্যাও এই ধারার। এ ব্যাখ্যায় তুলনাটা চলে দেখা থেকে না দেখার দিকে। চোখের সামনের নিদর্শনই যে পড়তে পারে না, তার ওপারের জিনিসের পথ খুঁজে পাওয়া তার পক্ষে আরও কঠিন।"
          }
        ]
      },
      {
        "h": {
          "en": "Blind Again, or Blinder Still",
          "bn": "আবার অন্ধ, নাকি আরও অন্ধ"
        },
        "p": [
          {
            "en": "The second a'ma has the same letters as the first but can be read two ways. It can be the adjective again, blind, or a comparative, more blind, in step with adallu, further astray, that follows it. Ibn Kathir takes it the first way: so he will be, likewise, and further astray than he was in this world. The Muyassar takes the second: ashaddu 'aman, greater in blindness. Al-Baghawi, explaining the this-world reading, also glosses it as more intensely blind.",
            "bn": "দ্বিতীয় আ'মা শব্দের অক্ষর প্রথমটার মতোই, কিন্তু পড়া যায় দুইভাবে। এটি আবার সেই বিশেষণ হতে পারে, অর্থাৎ অন্ধ। আবার তুলনাবাচকও হতে পারে, অর্থাৎ আরও অন্ধ, ঠিক পরের শব্দ আদাল্লু বা আরও বিচ্যুতের সঙ্গে মিল রেখে। ইবন কাসীর প্রথম অর্থ নেন: সেখানেও সে এমনই থাকবে, আর দুনিয়াতে যতটা বিচ্যুত ছিল তার চেয়ে বেশি বিচ্যুত হবে। মুয়াসসার নেয় দ্বিতীয় অর্থ: আশাদ্দু আমান, অন্ধত্বে আরও তীব্র। দুনিয়া-অর্থের ব্যাখ্যা দিতে গিয়ে বাগাভীও একে আরও গভীর অন্ধত্ব বলে ব্যাখ্যা করেন।"
          },
          {
            "en": "Al-Qurtubi reports, under it is said, that on every one of the readings the meaning is more blind, because this is blindness of the heart, and that form is not used of the blindness of the eye. He gives the grammarians' reasons. Al-Khalil and Sibawayh: blindness of the eye is part of the body's make, like the hand and the foot, so Arabs do not say ma a'mahu, how blind he is, just as they do not say ma aydahu. Some grammarians, al-Qurtubi adds, allowed ma a'mahu all the same.",
            "bn": "কুরতুবী 'বলা হয়' কথাটি দিয়ে একটি মত আনেন: প্রতিটি ব্যাখ্যাতেই অর্থ দাঁড়ায় আরও অন্ধ। কারণ এ অন্ধত্ব অন্তরের, আর চোখের অন্ধত্বের বেলায় এ রূপ ব্যবহার হয় না। এর কারণ হিসেবে তিনি ব্যাকরণবিদদের কথা আনেন। খলীল ও সীবাওয়াইহ বলেন, চোখের অন্ধত্ব শরীরের গড়নের অংশ, হাত-পায়ের মতো। তাই আরবরা 'মা আ'মাহু', অর্থাৎ সে কত অন্ধ, বলে না, যেমন 'মা আইদাহু' বলে না। কুরতুবী আরও জানান, কোনো কোনো ব্যাকরণবিদ তবুও 'মা আ'মাহু' বলা বৈধ মনে করেছেন।"
          },
          {
            "en": "At-Tabari meets the objection head on. Those who disliked reading it as more blind, he says, assumed the verse meant the blindness of the eyes, in which no one is blinder than another blind person, since that blindness has no degrees. But this is not so. The blindness here is of the heart, which does have degrees: the blindness of the disbelievers' hearts to proofs that their eyes had already seen. That is why the comparison is allowed and fitting.",
            "bn": "তাবারী আপত্তিটার সরাসরি জবাব দেন। তিনি বলেন, যারা 'আরও অন্ধ' অর্থ পছন্দ করেননি, তারা ধরে নিয়েছিলেন আয়াতে চোখের অন্ধত্বের কথা। চোখের অন্ধত্বে কম-বেশি নেই, এক অন্ধ আরেক অন্ধের চেয়ে বেশি অন্ধ হয় না। কিন্তু ব্যাপারটা তেমন নয়। এখানে অন্ধত্ব অন্তরের, আর অন্তরের অন্ধত্বে কম-বেশি আছে। কাফিরদের চোখ আল্লাহর যে দলিল দেখে ফেলেছে, তাদের অন্তর সেগুলো দেখে না। এ জন্যই তুলনা বৈধ, তাবারী বলেন, আর মানানসইও।"
          }
        ]
      },
      {
        "h": {
          "en": "Heard in the Recitation",
          "bn": "তিলাওয়াতেও শোনা যায়"
        },
        "p": [
          {
            "en": "The difference can be heard in recitation. Some readers pronounce the final vowel of a'ma with imala, leaning it toward an i sound, and some read it open. Al-Qurtubi names Abu Bakr, Hamza, al-Kisa'i and Khalaf as giving both words imala; the rest, he says, read both open; and Abu 'Amr gave the first imala and read the second open. Al-Baghawi reports the same three patterns and gives Abu 'Amr's reason: the second means more intensely blind, because of wa adallu sabila after it.",
            "bn": "পার্থক্যটা তিলাওয়াতেও কানে আসে। কোনো কোনো কারী আ'মা শব্দের শেষ স্বরে ইমালা করেন, অর্থাৎ আওয়াজটা ই-এর দিকে হেলিয়ে পড়েন। কেউ কেউ পড়েন খোলা আওয়াজে। কুরতুবী আবু বকর, হামযা, কিসাঈ ও খালাফের নাম বলেন, যাঁরা দুটি শব্দেই ইমালা করেছেন। তাঁর কথায় বাকিরা দুটিই খোলা পড়েছেন, আর আবু আমর প্রথমটিতে ইমালা করে দ্বিতীয়টি খোলা পড়েছেন। বাগাভীও পড়ার এই তিনটি ধারার কথা বলেন, আর আবু আমরের কারণটাও জানান: দ্বিতীয়টির অর্থ আরও গভীর অন্ধ, কারণ পরেই আছে ওয়া আদাল্লু সাবীলা।"
          },
          {
            "en": "At-Tabari's report differs on the first word. He says the readers all gave it imala; the general body of Kufan readers gave the second imala as well; and a reader of Basra read the second open, taking it as more blind and citing wa adallu sabila as their witness. He calls this the better of the two readings, for that witness. Only the split reading ties the sound to a meaning, and both sources that explain it point to that same phrase.",
            "bn": "প্রথম শব্দের ব্যাপারে তাবারীর বর্ণনা একটু আলাদা। তিনি বলেন, সব কারীই প্রথমটিতে ইমালা করেছেন। কুফার সাধারণ কারীরা দ্বিতীয়টিতেও ইমালা করেছেন। আর বসরার একজন কারী দ্বিতীয়টি খোলা পড়েছেন, এর অর্থ নিয়েছেন আরও অন্ধ, আর সাক্ষী হিসেবে এনেছেন ওয়া আদাল্লু সাবীলা। তাবারী এই সাক্ষীর কারণেই একে দুই পড়ার মধ্যে উত্তম বলেন। শুধু ভাগ করা পড়াটিই আওয়াজের সঙ্গে একটি অর্থ বেঁধে দেয়, আর যে দুই উৎস এর কারণ বলেছে, দুটিই দেখিয়েছে ওই একই কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verse About Hearts, Not Eyes",
          "bn": "চোখ নয়, অন্তরের কথা"
        },
        "p": [
          {
            "en": "This needs saying plainly: the verse is not about people who cannot see with their eyes. Every commentary fetched for it reads the blindness as blindness to proofs and to truth. The Muyassar and al-Baghawi both say blind of heart; al-Qurtubi says blind to taking a lesson and to seeing the truth; at-Tabari, blind to proofs the eyes had seen. The Qur'an says it outright at 22:46, which has its own article here: it is not the eyes that go blind, but the hearts within the breasts. A believer without sight is untouched by this verse.",
            "bn": "কথাটা সোজাসুজি বলা দরকার: যারা চোখে দেখতে পান না, এ আয়াত তাঁদের নিয়ে নয়। এ আয়াতের যত তাফসীর আনা হয়েছে, সবগুলোই এ অন্ধত্বকে পড়ে দলিল আর সত্যের ব্যাপারে অন্ধত্ব হিসেবে। মুয়াসসার ও বাগাভী দুজনেই বলেন অন্তরের অন্ধ। কুরতুবী বলেন, শিক্ষা নেওয়া আর সত্য দেখার ব্যাপারে অন্ধ। তাবারী বলেন, চোখ যে দলিল দেখেছে, তা থেকে অন্তরের অন্ধত্ব। কুরআন ২২:৪৬ আয়াতে কথাটা সরাসরি বলেছে, আর সে আয়াতের আলাদা প্রবন্ধ এখানে আছে: চোখ অন্ধ হয় না, অন্ধ হয় বুকের ভেতরের অন্তর। দৃষ্টিহীন মুমিনকে এ আয়াত ছোঁয় না।"
          },
          {
            "en": "No living person may be called blind-hearted on the strength of this verse. It describes a state and where that state leads; it hands the reader no verdict on a neighbour, a relative or a community. As-Sa'di's note points the same way: Allah punishes no one until the proof has been established against him and he has gone against it. Only Allah knows what reached a person. The lesson is inward. None of the commentaries fetched attaches a hadith to this verse, so none is quoted here.",
            "bn": "এ আয়াতের জোরে কোনো জীবিত মানুষকে অন্তরের অন্ধ বলা যাবে না। আয়াতটি একটি অবস্থা আর তার পরিণামের বর্ণনা দেয়। প্রতিবেশী, আত্মীয় বা কোনো জনগোষ্ঠীর ব্যাপারে রায় দেওয়ার অধিকার পাঠকের হাতে তুলে দেয় না। সা'দীর কথাও একই দিকে যায়: প্রমাণ প্রতিষ্ঠিত হওয়ার পর কেউ তার বিরোধিতা না করা পর্যন্ত আল্লাহ তাকে শাস্তি দেন না। কার কাছে কী পৌঁছেছে, তা কেবল আল্লাহই জানেন। শিক্ষাটা তাই নিজের ভেতরের দিকে। যে তাফসীরগুলো আনা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এখানে কোনো হাদীস উদ্ধৃত হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Sight Is Recovered Only Here",
          "bn": "দৃষ্টি ফেরানো যায় এখানেই"
        },
        "p": [
          {
            "en": "Al-Hasan, in al-Baghawi and al-Qurtubi, reads the verse as a contrast of two worlds: whoever is in this world a disbeliever, astray, is in the Hereafter blind and further astray. Al-Baghawi gives his reason: in this world his repentance is accepted, and in the Hereafter it is not. Al-Qurtubi gives a related reading under it is said: whoever was blind in the world, where he was given respite and room and promised acceptance of repentance, is blind in the Hereafter, where there is no repentance.",
            "bn": "বাগাভী ও কুরতুবীতে হাসানের যে বক্তব্য আছে, তাতে আয়াতটি দুই জগতের তুলনা। যে দুনিয়াতে কাফির ও পথভ্রষ্ট, আখিরাতে সে অন্ধ আর আরও বিচ্যুত। বাগাভী তাঁর কথার সঙ্গে কারণটাও দেন: দুনিয়াতে তার তওবা কবুল হয়, আখিরাতে হয় না। কুরতুবী 'বলা হয়' দিয়ে কাছাকাছি একটি ব্যাখ্যা আনেন। দুনিয়াতে তাকে অবকাশ দেওয়া হয়েছিল, সুযোগ দেওয়া হয়েছিল, তওবা কবুলের প্রতিশ্রুতিও দেওয়া হয়েছিল। সেখানে যে অন্ধ ছিল, আখিরাতে সে অন্ধ, যেখানে তওবার কোনো সুযোগ নেই।"
          },
          {
            "en": "Al-Baghawi adds a neat pair under it is said: whoever in this world is blind to taking a lesson will be blind in the Hereafter to offering an excuse. Al-Qurtubi has another: whoever was blind to the blessings Allah gave him in this world is blind to the blessings of the Hereafter. Together these readings say why the second blindness is worse. The first could have been cured: repentance was open and the signs were in view. The second comes when all of that has closed.",
            "bn": "বাগাভী 'বলা হয়' দিয়ে চমৎকার একটি জোড়া কথা আনেন: দুনিয়াতে যে শিক্ষা নেওয়ার ব্যাপারে অন্ধ, আখিরাতে সে ওজর পেশ করার ব্যাপারে অন্ধ হবে। কুরতুবী আনেন আরেকটি: দুনিয়াতে আল্লাহ যে নিয়ামত দিয়েছেন, তাতে যে অন্ধ ছিল, আখিরাতের নিয়ামতের ব্যাপারেও সে অন্ধ। এসব ব্যাখ্যা একসঙ্গে রাখলে বোঝা যায়, দ্বিতীয় অন্ধত্ব কেন বেশি কঠিন। প্রথমটার চিকিৎসা সম্ভব ছিল: তওবার দরজা খোলা ছিল, নিদর্শন চোখের সামনে ছিল। দ্বিতীয়টা আসে যখন এর সবই বন্ধ হয়ে গেছে।"
          },
          {
            "en": "So the verse names its own remedy by the comparison it draws: sight can still be recovered here. A reader can take 17:66 to 17:70 as a daily practice of looking. The ship that carries, the rescue from the storm, the good provision and the honour given to the children of Adam are each a sign to be seen and thanked for. Ibn Kathir ends his comment with words that suit any reader: we seek refuge in Allah from that.",
            "bn": "তুলনার ভেতর দিয়েই আয়াতটি নিজের চিকিৎসার কথা বলে দেয়: দৃষ্টি ফিরিয়ে আনা যায় এখানেই। পাঠক ১৭:৬৬ থেকে ১৭:৭০ পর্যন্ত আয়াতগুলোকে রোজকার দেখার অনুশীলন হিসেবে নিতে পারেন। যে নৌযান বয়ে নেয়, ঝড় থেকে যে উদ্ধার, যে ভালো রিযিক, আদম সন্তানকে দেওয়া যে সম্মান, এর প্রতিটিই এমন নিদর্শন যা দেখতে হয়, আর যার জন্য শোকর করতে হয়। এ আয়াত নিয়ে ইবন কাসীর তাঁর কথা শেষ করেন এমন কথায়, যা পাঠকেরও মানায়: এ থেকে আমরা আল্লাহর আশ্রয় চাই।"
          }
        ]
      }
    ]
  },
  "17:75": {
    "sections": [
      {
        "h": {
          "en": "A Sentence Built on If",
          "bn": "শর্তের উপর দাঁড়ানো বাক্য"
        },
        "p": [
          {
            "en": "Idhan la-adhaqnaka di'fa al-hayati wa di'fa al-mamati thumma la tajidu laka 'alayna nasira: then We would have made you taste double of life and double of death, and you would have found no helper for yourself against Us. Twelve Arabic words, all hanging on the verses before. 17:73 says the idolaters almost tempted the Prophet ﷺ away from what was revealed to him, to invent something else about Allah. 17:74 says that had Allah not made him firm, he would almost have inclined to them a little.",
            "bn": "ইযান লা-আযাকনাকা দি'ফাল হায়াতি ওয়া দি'ফাল মামাতি সুম্মা লা তাজিদু লাকা 'আলাইনা নাসীরা: তখন আমি তোমাকে জীবনের দ্বিগুণ আর মৃত্যুর দ্বিগুণ স্বাদ নিতে বাধ্য করতাম, আর আমার বিরুদ্ধে তুমি নিজের জন্য কোনো সাহায্যকারী পেতে না। আরবিতে বারোটি শব্দ, আর প্রতিটিই আগের আয়াতগুলোর সঙ্গে বাঁধা। ১৭:৭৩ বলে, মুশরিকরা নবী ﷺ-কে তাঁর প্রতি নাযিল হওয়া ওহী থেকে প্রায় সরিয়ে দিচ্ছিল, যাতে তিনি আল্লাহর নামে অন্য কিছু বানিয়ে বলেন। ১৭:৭৪ বলে, আল্লাহ তাঁকে অবিচল না রাখলে তিনি তাদের দিকে সামান্য প্রায় ঝুঁকে পড়তেন।"
          },
          {
            "en": "The opening word idhan therefore carries a condition, and the commentators write it out. At-Tabari begins: had you inclined to these idolaters a little, Muhammad, in what they asked of you, then We would have made you taste double the punishment of life and double the punishment of death. Al-Muyassar opens with the same supposed condition, as-Sa'di with had you inclined to them in what they desire, and al-Baghawi with had you done that. Ma'arif al-Qur'an calls it supposing the impossible.",
            "bn": "তাই শুরুর শব্দ ইযান একটা শর্ত বহন করে, আর তাফসীরকারেরা সেই শর্ত খুলে লেখেন। তাবারী শুরু করেন এভাবে: হে মুহাম্মাদ, এই মুশরিকরা তোমার কাছে যা চেয়েছিল, তাতে তুমি যদি তাদের দিকে সামান্য ঝুঁকতে, তবে আমি তোমাকে জীবনের দ্বিগুণ শাস্তি আর মৃত্যুর দ্বিগুণ শাস্তির স্বাদ দিতাম। মুয়াসসারও একই কল্পিত শর্ত দিয়ে শুরু করে। সা'দী লেখেন, তারা যা চায় তাতে যদি তুমি ঝুঁকতে। বাগাভী লেখেন, যদি তুমি তা করতে। মাআরিফুল কুরআন একে বলে অসম্ভবকে ধরে নিয়ে বলা কথা।"
          },
          {
            "en": "The leaning that would have earned this punishment stands behind two barriers in 17:74: kada, almost, and lawla, had it not been. Neither the inclining nor even the near-inclining came to pass. As-Sa'di says so outright at the close of his comment on this verse: Allah protected you from the causes of evil and from people, made you firm and guided you to the straight path, and you did not incline to them in any way at all.",
            "bn": "যে ঝোঁকের জন্য এই শাস্তি, ১৭:৭৪ আয়াতে তার সামনে দুটি দেয়াল: কাদা, অর্থাৎ প্রায়, আর লাওলা, অর্থাৎ যদি না হতো। ঝুঁকে পড়া তো দূরের কথা, প্রায় ঝুঁকে পড়াও ঘটেনি। সা'দী এ আয়াতের ব্যাখ্যার শেষে কথাটা সরাসরি বলেন: আল্লাহ তোমাকে অনিষ্টের কারণগুলো থেকে আর মানুষের হাত থেকে রক্ষা করেছেন, অবিচল রেখেছেন, সরল পথ দেখিয়েছেন, আর তুমি কোনোভাবেই তাদের দিকে ঝোঁকোনি।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Reports Say Was Asked",
          "bn": "বর্ণনায় কী চাওয়ার কথা আছে"
        },
        "p": [
          {
            "en": "What had the idolaters asked for? The verse does not say, and at-Tabari, commenting on 17:73, opens by noting that the people of interpretation differed. Some connected it with the idols. He relays from Sa'id ibn Jubayr that Quraysh barred the Prophet ﷺ from touching the Black Stone unless he also touched their gods, and from Mujahid that they said: come to our gods and touch them. Al-Qurtubi and al-Baghawi give the Black Stone report too.",
            "bn": "মুশরিকরা আসলে কী চেয়েছিল? আয়াত তা বলে না। তাবারী ১৭:৭৩ আয়াতের ব্যাখ্যা শুরুই করেন এ কথা বলে যে, তাফসীরবিদদের মধ্যে এ নিয়ে মতভেদ আছে। একদল একে প্রতিমার সঙ্গে যুক্ত করেছেন। সাঈদ ইবন জুবাইর থেকে তিনি বর্ণনা করেন, কুরাইশ নবী ﷺ-কে হাজরে আসওয়াদ স্পর্শ করতে বাধা দিয়েছিল, যতক্ষণ না তিনি তাদের দেবতাদেরও স্পর্শ করেন। মুজাহিদ থেকে বর্ণনা করেন, তারা বলেছিল: আমাদের দেবতাদের কাছে এসো, ওদের ছুঁয়ে দাও। কুরতুবী ও বাগাভীও হাজরে আসওয়াদের বর্ণনাটি এনেছেন।"
          },
          {
            "en": "Qatadah's account, which at-Tabari gives through two chains, is of another kind. The first version opens with dhukira lana, it was mentioned to us: the leaders of Quraysh sat alone with the Prophet ﷺ through a night until morning, praising and honouring him and calling him our master and son of our master. Others, through a report from Ibn Abbas, tied the passage to Thaqif, who asked for a year's respite to collect the offerings brought to their gods, after which they would accept Islam and break the idols.",
            "bn": "কাতাদার বর্ণনা, যা তাবারী দুটি সনদে এনেছেন, ভিন্ন ধরনের। প্রথম সনদের বর্ণনাটি শুরু হয় যুকিরা লানা দিয়ে, অর্থাৎ আমাদের কাছে বলা হয়েছে। কুরাইশের নেতারা এক রাতে ভোর পর্যন্ত নবী ﷺ-এর সঙ্গে আলাদা বসে ছিল। তারা তাঁর প্রশংসা করছিল, সম্মান দেখাচ্ছিল, তাঁকে ডাকছিল আমাদের নেতা ও আমাদের নেতার পুত্র বলে। আরেক দল ইবন আব্বাস (রাঃ)-এর এক বর্ণনার সূত্রে আয়াতটিকে সাকীফ গোত্রের সঙ্গে যুক্ত করেছেন। তারা এক বছরের অবকাশ চেয়েছিল, যাতে দেবতাদের নামে আসা নজরানা তুলে নিতে পারে। তারপর তারা ইসলাম গ্রহণ করবে আর প্রতিমা ভেঙে ফেলবে।"
          },
          {
            "en": "Al-Qurtubi adds, in Ibn Abbas's report through 'Ata', that Thaqif also asked for their valley to be made a sanctuary as Makkah is, and he reads lit-taftariya 'alayna ghayrahu, to invent something else about Us, as exactly that: a ruling Allah had not given. He records too, under it is said, that the chiefs of Quraysh asked for the poor and the freedmen to be sent away so that they could sit with him. Ma'arif al-Qur'an prefers this last account, relaying it from Ibn Abi Hatim without a grading.",
            "bn": "কুরতুবী আতার সূত্রে ইবন আব্বাস (রাঃ)-এর বর্ণনায় আরও যোগ করেন, সাকীফ চেয়েছিল তাদের উপত্যকাকেও মক্কার মতো হারাম ঘোষণা করা হোক। লিতাফতারিয়া 'আলাইনা গাইরাহু, অর্থাৎ আমার নামে অন্য কিছু বানিয়ে বলা, কথাটির অর্থ তাঁর কাছে ঠিক এটাই: আল্লাহ যে বিধান দেননি, তা তাঁর নামে চালিয়ে দেওয়া। 'বলা হয়' শব্দে তিনি আরও আনেন, কুরাইশ নেতারা চেয়েছিল গরিব আর মুক্ত দাসদের সরিয়ে দেওয়া হোক, তবেই তারা তাঁর কাছে বসবে। মাআরিফুল কুরআন এই শেষ বর্ণনাটিকেই বেশি মানানসই মনে করে, আর তা আনে ইবন আবী হাতিম থেকে, কোনো মান উল্লেখ না করে।"
          },
          {
            "en": "At-Tabari declines to choose. What Allah tells us, he writes, is that the idolaters almost tempted His Prophet away from what was revealed to him, so that he would act on something else, and that is inventing against Allah. It may have been the touching of their gods, the matter of Thaqif, or something else. Neither the Book nor any report that settles the question says which, so nothing is sounder than believing the verse's outward meaning until a report comes that must be accepted. He grades none of them.",
            "bn": "তাবারী কোনোটিকে বেছে নেন না। তিনি লেখেন, আল্লাহ আমাদের এটুকুই জানিয়েছেন যে, মুশরিকরা তাঁর নবীকে ওহী থেকে প্রায় সরিয়ে দিচ্ছিল, যাতে তিনি অন্য কিছুর উপর আমল করেন, আর সেটাই আল্লাহর নামে মিথ্যা রচনা। হতে পারে তা ছিল দেবতা স্পর্শ করার ব্যাপার, সাকীফের ব্যাপার, কিংবা অন্য কিছু। কিতাবে বা চূড়ান্ত কোনো বর্ণনায় এর ফয়সালা নেই। তাই মেনে নিতেই হয় এমন কোনো বর্ণনা না আসা পর্যন্ত আয়াতের বাহ্যিক অর্থে ঈমান রাখার চেয়ে সঠিক আর কিছু নেই। কোনো বর্ণনারই তিনি মান উল্লেখ করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Made Firm Against the Pull",
          "bn": "টানের মুখে অবিচল রাখা"
        },
        "p": [
          {
            "en": "On 17:74, at-Tabari glosses thabbatnaka as: made you firm through Our protection of you from the trial these idolaters invited you to; and tarkanu as: to lean towards them and settle with them. Al-Qurtubi and al-Muyassar both say: made firm upon the truth and protected from agreeing with them. Al-Baghawi has: upon the truth, by Our protection. In all these glosses the firmness is Allah's act, and the subject of the verb is We.",
            "bn": "১৭:৭৪ আয়াতে তাবারী সাব্বাতনাকা-র অর্থ করেন: এই মুশরিকরা তোমাকে যে ফিতনার দিকে ডাকছিল, তা থেকে আমার হেফাজত দিয়ে তোমাকে অবিচল রেখেছি। আর তারকানু মানে তাদের দিকে ঝুঁকে পড়া, তাদের সঙ্গে স্থির হয়ে যাওয়া। কুরতুবী ও মুয়াসসার দুজনেই বলেন: সত্যের উপর অবিচল রাখা আর তাদের সঙ্গে একমত হওয়া থেকে রক্ষা করা। বাগাভীর ভাষায়: আমার হেফাজতে, সত্যের উপর। প্রতিটি ব্যাখ্যায় অবিচল রাখার কাজটি আল্লাহর, আর ক্রিয়ার কর্তা ‘আমি’।"
          },
          {
            "en": "Why any pull at all? Neither commentator who answers points to a wish for what was asked. Al-Muyassar names the strength of their deception, the intensity of their scheming, and the Prophet's ﷺ desire for their guidance. As-Sa'di gives the sheer persistence of their pressing and his love for their being guided. Ma'arif al-Qur'an, following Tafsir Mazhari, says the verse shows the moral disposition of the prophets: such a proposal could never have drawn him, and Allah's protection kept him even from the slight approach.",
            "bn": "টান আসবেই বা কেন? যাঁরা উত্তর দেন, তাঁদের কেউই বলেন না যে চাওয়া জিনিসটার প্রতি তাঁর কোনো আকর্ষণ ছিল। মুয়াসসার কারণ বলে তিনটি: তাদের প্রতারণার জোর, তাদের কৌশলের তীব্রতা, আর তাদের হেদায়াতের জন্য নবী ﷺ-এর আকাঙ্ক্ষা। সা'দী বলেন, তারা বারবার চাপ দিচ্ছিল, আর তাদের হেদায়াত পাওয়া তাঁর খুব প্রিয় ছিল। মাআরিফুল কুরআন তাফসীরে মাযহারী অনুসরণ করে বলে, এ আয়াত নবীদের নৈতিক স্বভাব দেখিয়ে দেয়। এমন প্রস্তাব তাঁকে কখনো টানতে পারত না, আর আল্লাহর হেফাজত তাঁকে সামান্য কাছে যাওয়া থেকেও রক্ষা করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "How the Scholars Read Almost",
          "bn": "‘প্রায়’ শব্দটি কে কীভাবে পড়েন"
        },
        "p": [
          {
            "en": "Al-Baghawi raises the objection directly: if the Prophet ﷺ was protected from error, how could he come near what they asked, when what they asked was disbelief? He gives one answer, that it was a passing thought of the heart and not a resolve, and that Allah has pardoned what the self says to itself. Then he gives what he calls the correct answer: Allah said had We not made you firm, and Allah did make him firm, and he did not incline. He compares 4:83.",
            "bn": "বাগাভী আপত্তিটা সরাসরি তোলেন: নবী ﷺ যদি ভুল থেকে সুরক্ষিত থাকেন, তবে তারা যা চেয়েছিল তার কাছে তিনি যান কী করে, যেখানে সেই চাওয়াটাই ছিল কুফর? তিনি একটি উত্তর দেন: এটা ছিল মনের এক ক্ষণিক ভাবনা, কোনো সংকল্প নয়, আর মনের ভেতরের কথা আল্লাহ মাফ করে দিয়েছেন। তারপর দেন সেই উত্তর, যাকে তিনি বলেন সঠিক উত্তর: আল্লাহ বলেছেন, আমি যদি তোমাকে অবিচল না রাখতাম। আর আল্লাহ তাঁকে অবিচল রেখেছেন, তিনি ঝোঁকেননি। তিনি ৪:৮৩ আয়াতের সঙ্গে তুলনা করেন।"
          },
          {
            "en": "At-Tabari, on 17:74, takes the almost to refer to something of what they asked that the Prophet ﷺ had considered doing. Al-Qurtubi relays readings that go further the other way. From al-Qushayri: there was no resolve to lean at all; the meaning is that but for Allah's favour there would have been a leaning, but His favour was complete, so you did not. From al-Mahdawi: the address is outwardly to the Prophet ﷺ and inwardly a report about Thaqif, who almost spread it about that he had leaned to them.",
            "bn": "তাবারী ১৭:৭৪ আয়াতে ‘প্রায়’ শব্দটিকে বোঝেন এভাবে: তারা যা চেয়েছিল, তার কিছু করার কথা নবী ﷺ ভেবেছিলেন। কুরতুবী উল্টো দিকে আরও এগিয়ে যাওয়া মতগুলো আনেন। কুশাইরীর মতে, ঝোঁকার কোনো সংকল্পই ছিল না। অর্থ হলো, আল্লাহর অনুগ্রহ না থাকলে ঝোঁক আসত, কিন্তু তাঁর অনুগ্রহ পূর্ণ ছিল, তাই তুমি তা করোনি। মাহদাবীর মতে, সম্বোধন বাহ্যত নবী ﷺ-কে, কিন্তু ভেতরের অর্থ সাকীফ সম্পর্কে খবর। তারা প্রায় রটিয়েই দিচ্ছিল যে তিনি তাদের কথার দিকে ঝুঁকেছেন।"
          },
          {
            "en": "Al-Qurtubi also relays from Ibn Abbas that the Messenger ﷺ was protected, and that the passage instructs the community, so that none of them leans towards the idolaters in anything of Allah's rulings and laws. These readings differ, and the difference is real: at-Tabari speaks of something considered, al-Baghawi's first answer of a passing thought, al-Qushayri of no resolve at all, and al-Mahdawi moves the leaning into what others would say. None of them says that he inclined. The dispute is only over what the word almost touched.",
            "bn": "কুরতুবী ইবন আব্বাস (রাঃ) থেকে আরও আনেন: রাসূল ﷺ ছিলেন সুরক্ষিত, আর এ আয়াত উম্মতের জন্য শিক্ষা, যাতে আল্লাহর বিধান ও শরীয়তের কোনো বিষয়ে তাদের কেউ মুশরিকদের দিকে না ঝোঁকে। মতগুলো আলাদা, আর পার্থক্যটা আসল। তাবারী বলেন ভেবে দেখার কথা, বাগাভীর প্রথম উত্তর বলে ক্ষণিক ভাবনার কথা, কুশাইরী বলেন সংকল্পই ছিল না, আর মাহদাবী ঝোঁকের কথাটাকে সরিয়ে নেন অন্যদের রটনায়। তাঁদের কেউই বলেন না যে তিনি ঝুঁকেছিলেন। মতভেদ কেবল এ নিয়ে যে, ‘প্রায়’ শব্দটা ঠিক কতদূর ছুঁয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Double of Life, Double of Death",
          "bn": "জীবনের দ্বিগুণ, মৃত্যুর দ্বিগুণ"
        },
        "p": [
          {
            "en": "At-Tabari explains di'f al-hayat and di'f al-mamat as double the punishment of life and double the punishment of death, and says the people of interpretation read it so. He relays it from Ibn Abbas as the punishment of this world and of the Hereafter, from Mujahid through three chains, and in the same sense from Qatadah and ad-Dahhak. Al-Qurtubi gives it from Ibn Abbas, Mujahid and others: twice the punishment of life in this world, twice the punishment of death in the Hereafter.",
            "bn": "তাবারী দি'ফাল হায়াত আর দি'ফাল মামাত-এর ব্যাখ্যা করেন জীবনের শাস্তির দ্বিগুণ আর মৃত্যুর শাস্তির দ্বিগুণ বলে, আর বলেন তাফসীরবিদেরা এভাবেই পড়েছেন। ইবন আব্বাস (রাঃ) থেকে তিনি আনেন: দুনিয়া ও আখিরাতের শাস্তি। মুজাহিদ থেকে আনেন তিনটি সনদে, আর একই অর্থ কাতাদা ও দাহহাক থেকেও। কুরতুবী ইবন আব্বাস (রাঃ), মুজাহিদ ও অন্যদের সূত্রে বলেন: দুনিয়ার জীবনে শাস্তির দুই গুণ, আর আখিরাতে মৃত্যুর শাস্তির দুই গুণ।"
          },
          {
            "en": "Behind the phrase is an ellipsis. At-Tabari reports a Basran grammarian who reads it as shortened from di'fa 'adhabi al-hayat, double the punishment of life, adding that they are two punishments. Ma'arif al-Qur'an takes death to mean what follows it, in the grave or the Hereafter. Al-Qurtubi defines di'f as a thing's like taken twice, noting it can also mean a share, as in 7:38. Al-Baghawi relays, under it is said, that di'f is a name for the punishment itself, because the pain in it is multiplied.",
            "bn": "শব্দগুচ্ছের ভেতরে একটা উহ্য অংশ আছে। তাবারী বসরার এক ব্যাকরণবিদের মত আনেন: আসলে কথাটা দি'ফা 'আযাবিল হায়াত, অর্থাৎ জীবনের শাস্তির দ্বিগুণ, সংক্ষেপে বলা হয়েছে। তিনি যোগ করেন, এ দুটি আলাদা শাস্তি। মাআরিফুল কুরআন মৃত্যু বলতে বোঝে তার পরের অবস্থা, কবরে বা আখিরাতে। কুরতুবী দি'ফ-এর সংজ্ঞা দেন: কোনো জিনিসের সমান আরেকটা, মানে দুই গুণ। তিনি এটাও বলেন যে শব্দটির অর্থ অংশও হতে পারে, যেমন ৭:৩৮ আয়াতে। বাগাভী ‘বলা হয়’ বলে আনেন: দি'ফ শাস্তিরই আরেক নাম, কারণ তাতে যন্ত্রণা বহুগুণ হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Height That Raises the Stakes",
          "bn": "মর্যাদা যত উঁচু, দায় তত ভারী"
        },
        "p": [
          {
            "en": "Why double? Al-Qurtubi calls this the utmost of threat and states the principle: the higher the rank, the greater the punishment on going against the command. He cites the verse addressed to the Prophet's wives, 33:30, where whoever of them commits a clear indecency is promised a punishment doubled twofold. Ma'arif al-Qur'an makes the same comparison and says that even a slight error by those near to Allah counts as grave. The doubling measures the rank of the one addressed.",
            "bn": "দ্বিগুণ কেন? কুরতুবী একে বলেন সতর্কবাণীর চূড়ান্ত রূপ, আর মূলনীতিটা বলে দেন: মর্যাদা যত উঁচু, হুকুম অমান্য করলে শাস্তি তত বড়। তিনি নবী ﷺ-এর স্ত্রীদের উদ্দেশে নাযিল হওয়া ৩৩:৩০ আয়াত উদ্ধৃত করেন, যেখানে তাঁদের কেউ স্পষ্ট অশ্লীল কাজ করলে তার শাস্তি দ্বিগুণ করার কথা আছে। মাআরিফুল কুরআনও একই তুলনা টানে, আর বলে, যাঁরা আল্লাহর নিকটবর্তী, তাঁদের সামান্য ত্রুটিও গুরুতর ধরা হয়। দ্বিগুণ শাস্তির মাপকাঠি তাই সম্বোধিত ব্যক্তির মর্যাদা।"
          },
          {
            "en": "Al-Muyassar and as-Sa'di give the reason in almost the same words: because of the completeness of Allah's favour upon you and the perfection of your knowledge of your Lord. The gift and the reckoning rise together. Whoever has seen more of the truth would answer for more if they traded it away, and no one had seen more than the one to whom the revelation came. The verse sets that weight inside a conditional, so the warning is heard in full while the deed it warns against stays unrealised.",
            "bn": "মুয়াসসার আর সা'দী কারণটা বলেন প্রায় একই ভাষায়: কারণ তোমার উপর আল্লাহর নিয়ামত পূর্ণ, আর তোমার রবকে তুমি পূর্ণভাবে চেনো। দান যত বাড়ে, হিসাবও তত বাড়ে। যে সত্যের যত বেশি দেখেছে, তা বেচে দিলে তাকে তত বেশি জবাব দিতে হতো। আর যাঁর উপর ওহী নাযিল হয়েছে, তাঁর চেয়ে বেশি কেউ দেখেনি। আয়াতটি সেই ভারটা রেখেছে একটি শর্তের ভেতরে। ফলে সতর্কবাণী পুরোটাই শোনা যায়, কিন্তু যে কাজের বিরুদ্ধে সতর্ক করা হচ্ছে, তা কখনো বাস্তবে আসে না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Helper Against Us",
          "bn": "আমার বিরুদ্ধে কেউ নেই"
        },
        "p": [
          {
            "en": "Thumma la tajidu laka 'alayna nasira. At-Tabari reads it: had We made you taste the punishment of life and of death for leaning towards these idolaters, had you leaned, you would find no helper to aid you against Us, or rescue you from Our punishment. Al-Baghawi has a helper to hold Our punishment back; as-Sa'di, someone to rescue you from it; al-Muyassar, nobody to help you and push it away.",
            "bn": "সুম্মা লা তাজিদু লাকা 'আলাইনা নাসীরা। তাবারী একে পড়েন এভাবে: যদি তুমি ঝুঁকতে, আর সেই ঝোঁকের জন্য আমি তোমাকে জীবন ও মৃত্যুর শাস্তির স্বাদ দিতাম, তবে আমার বিরুদ্ধে তোমাকে সাহায্য করার, কিংবা আমার শাস্তি থেকে উদ্ধার করার মতো কাউকে পেতে না। বাগাভীর ভাষায়, আমার শাস্তি আটকানোর মতো সাহায্যকারী। সা'দীর ভাষায়, শাস্তি থেকে বাঁচানোর মতো কেউ। মুয়াসসারের ভাষায়, সাহায্য করে শাস্তি সরিয়ে দেওয়ার মতো কেউ নেই।"
          },
          {
            "en": "Ibn Kathir reads the same passage from the other side. Of 17:73 to 17:75 he writes a single paragraph: Allah tells of His support for His Messenger, of making him firm, and of his protection and safety from the evil of the wicked and the plotting of the corrupt. Allah takes charge of his affair and his support and does not entrust him to anyone of His creation. He is his protector, guardian and helper, and makes his religion prevail, east and west.",
            "bn": "ইবন কাসীর একই অংশ পড়েন অন্য দিক থেকে। ১৭:৭৩ থেকে ১৭:৭৫ নিয়ে তিনি লেখেন মাত্র একটি অনুচ্ছেদ। আল্লাহ জানাচ্ছেন, তিনি তাঁর রাসূলকে সাহায্য করেছেন, অবিচল রেখেছেন, দুষ্টদের অনিষ্ট আর পাপাচারীদের চক্রান্ত থেকে রক্ষা করেছেন। তাঁর সব বিষয় আর তাঁকে সাহায্যের ভার আল্লাহ নিজের হাতে রেখেছেন, সৃষ্টির কারও হাতে ছেড়ে দেননি। তিনিই তাঁর অভিভাবক, রক্ষক ও সাহায্যকারী। পূর্বে-পশ্চিমে তিনি তাঁর দ্বীনকে বিজয়ী করেন।"
          },
          {
            "en": "The two readings meet. The verse says no one could help him against Allah, and Ibn Kathir answers that Allah Himself was his helper. None of the commentaries fetched for this verse attaches a sound hadith to it. At-Tabari, al-Qurtubi and al-Baghawi each relay from Qatadah a short supplication of the Prophet ﷺ, said to have followed 17:74. At-Tabari introduces it with fima dhukira, as is reported; the chain stops at Qatadah and none of the three grades it, so this article builds nothing on it.",
            "bn": "দুটি পাঠ এখানে মিলে যায়। আয়াত বলে, আল্লাহর বিরুদ্ধে কেউ তাঁকে সাহায্য করতে পারত না। আর ইবন কাসীর উত্তর দেন, আল্লাহ নিজেই ছিলেন তাঁর সাহায্যকারী। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। তাবারী, কুরতুবী ও বাগাভী প্রত্যেকে কাতাদা থেকে নবী ﷺ-এর একটি ছোট দোয়ার কথা আনেন, যা ১৭:৭৪ নাযিলের পরে বলা হয়েছিল বলে বর্ণিত। তাবারী একে আনেন ফীমা যুকিরা, অর্থাৎ ‘যেমন বলা হয়’ বলে। সনদ কাতাদায় এসে থেমে গেছে, তিনজনের কেউ এর মান বলেননি। তাই এ লেখা এর উপর কিছুই দাঁড় করায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Pressure Dressed as Friendship",
          "bn": "বন্ধুত্বের পোশাকে চাপ"
        },
        "p": [
          {
            "en": "The reports describe not swords but flattery through a long night, a request for time, a valley to be honoured, a seat at the table if the poor were sent away. As-Sa'di, on 17:73, says that had he done what they wanted, they would have taken him as a close and dear friend, because of the noble character Allah had given him. Their enmity, he adds, was for the truth he brought and not for his person (6:33).",
            "bn": "বর্ণনাগুলোতে তলোয়ার নেই। আছে সারা রাতের তোষামোদ, কিছু সময়ের আবদার, একটা উপত্যকার সম্মান, আর গরিবদের সরিয়ে দিলে পাশে বসার প্রস্তাব। সা'দী ১৭:৭৩ আয়াতে বলেন, তারা যা চাইছিল তা করলে তারা তাঁকে অন্তরঙ্গ প্রিয় বন্ধু বানিয়ে নিত, কারণ আল্লাহ তাঁকে মহৎ চরিত্র দিয়েছিলেন। তিনি আরও বলেন, তাদের শত্রুতা ছিল তাঁর আনা সত্যের সঙ্গে, তাঁর ব্যক্তির সঙ্গে নয়। (৬:৩৩)।"
          },
          {
            "en": "This verse describes a threat never carried out, against a choice never made, and the reports name Quraysh and Thaqif only as they stood then; it licenses nothing against any living person or community. Its lesson for the reader is what al-Qurtubi relays from Ibn Abbas: that none of the community should lean towards the idolaters in anything of Allah's rulings. When a bargain with the truth arrives looking like friendship, what you know is the measure of what you owe. 17:76 turns next from offers to the plot to drive him out.",
            "bn": "এ আয়াত এমন এক শাস্তির কথা বলে, যা কখনো আসেনি, এমন এক সিদ্ধান্তের বিরুদ্ধে, যা কখনো নেওয়া হয়নি। বর্ণনাগুলো কুরাইশ ও সাকীফের নাম নেয় কেবল তখনকার অবস্থান হিসেবে। আজকের কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। পাঠকের জন্য এর শিক্ষা সেটাই, যা কুরতুবী ইবন আব্বাস (রাঃ) থেকে আনেন: আল্লাহর বিধানের কোনো বিষয়ে উম্মতের কেউ যেন মুশরিকদের দিকে না ঝোঁকে। সত্য নিয়ে দরকষাকষি যখন বন্ধুত্বের চেহারায় আসে, তখন আপনি যতটা জানেন, ততটাই আপনার দায়। এরপর ১৭:৭৬ প্রস্তাব থেকে সরে যায় তাঁকে দেশছাড়া করার চক্রান্তে।"
          }
        ]
      }
    ]
  },
  "17:78-79": {
    "sections": [
      {
        "h": {
          "en": "When the Pressure Mounted",
          "bn": "চাপের মুখে নামাজের হুকুম"
        },
        "p": [
          {
            "en": "The two verses arrive straight after a hard passage. In 17:73 to 17:77 the unbelievers nearly tempted the Prophet ﷺ away from what was revealed to him, Allah held him firm, and they nearly unsettled him from the land to drive him out. Al-Qurtubi opens his commentary on exactly this: having mentioned the plots of the idolaters, Allah commanded His Prophet to patience and to guarding the prayer, and in the prayer lies the seeking of help against enemies. He sets 15:97 and 15:98 beside it, where a chest tightened by their words is answered with glorification and prostration.",
            "bn": "আয়াত দুটি আসে এক কঠিন অংশের ঠিক পরে। ১৭:৭৩ থেকে ১৭:৭৭ আয়াতে দেখা যায়, কাফেররা নবী ﷺ-কে তাঁর প্রতি নাযিল হওয়া ওহী থেকে প্রায় সরিয়ে দিচ্ছিল। আল্লাহ তাঁকে অটল রাখলেন। তারা তাঁকে দেশ থেকে উৎখাত করে বের করে দেওয়ার উপক্রমও করেছিল। কুরতুবী তাঁর ব্যাখ্যা ঠিক এখান থেকেই শুরু করেন। মুশরিকদের চক্রান্তের কথা বলার পর আল্লাহ তাঁর নবীকে সবর আর নামাজের হেফাজতের হুকুম দিলেন, আর নামাজের ভেতরেই আছে শত্রুর বিরুদ্ধে সাহায্য চাওয়া। পাশে তিনি রাখেন ১৫:৯৭ ও ১৫:৯৮, যেখানে তাদের কথায় সংকুচিত বুকের জবাব দেওয়া হয়েছে তাসবীহ আর সিজদা দিয়ে।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the placement the same way: prayer is offered as the best remedy against the harm enemies cause, and it adds 2:153, seek help through patience and prayer. As-Sa'di describes the command itself: Allah orders His Prophet to establish the prayer complete, outwardly and inwardly, in its times. Al-Qurtubi records the consensus of the commentators that the verse points to the obligatory prayers. The answer given to pressure here is not a counter-plot. It is a set of times for standing before Allah.",
            "bn": "মাআরিফুল কুরআনও অবস্থানটা এভাবেই পড়ে। শত্রুরা যে কষ্ট দেয়, তার সবচেয়ে ভালো প্রতিকার হিসেবে নামাজকে সামনে আনা হয়েছে। সেখানে ২:১৫৩ আয়াতও যোগ হয়: সবর ও নামাজের মাধ্যমে সাহায্য চাও। হুকুমটা কেমন, সা'দী তা বলেন: আল্লাহ তাঁর নবীকে বলছেন নামাজ পূর্ণভাবে কায়েম করতে, বাইরে ও ভেতরে, তার নির্ধারিত সময়ে। কুরতুবী জানান, এ আয়াত যে ফরজ নামাজের দিকেই ইশারা করছে, তাতে মুফাসসিরদের ইজমা আছে। চাপের জবাবে এখানে পাল্টা চক্রান্ত নেই। আছে আল্লাহর সামনে দাঁড়ানোর কয়েকটি নির্দিষ্ট সময়।"
          }
        ]
      },
      {
        "h": {
          "en": "Noon or Sunset?",
          "bn": "দুপুর, নাকি সূর্যাস্ত?"
        },
        "p": [
          {
            "en": "Establish the prayer li-duluki ash-shams, at the duluk of the sun. Its meaning is genuinely disputed. At-Tabari reports that some took it to be the sun's setting, so that the prayer meant is Maghrib. Ibn Mas'ud (RA), on a roof at sunset, recited the verse and swore by Him in whose hand his soul is that this was when the sun did duluk, the fasting person breaks his fast, and the prayer's time comes. Others took duluk to be the sun's slipping from the zenith, so that the prayer meant is Zuhr; at-Tabari gives this from Ibn Abbas through ash-Sha'bi, Ibn Umar, Abu Barzah al-Aslami, al-Hasan and Mujahid.",
            "bn": "লিদুলূকিশ শামস: সূর্যের দুলূকের সময় নামাজ কায়েম করো। দুলূক বলতে কী বোঝায়, তা নিয়ে সত্যিকারের মতভেদ আছে। তাবারী জানান, কেউ কেউ একে সূর্যাস্ত ধরেছেন, তখন উদ্দিষ্ট নামাজ মাগরিব। ইবন মাসউদ (রাঃ) একবার সূর্যাস্তের সময় এক ছাদে আয়াতটি পড়লেন। তারপর সেই সত্তার কসম খেয়ে বললেন, যাঁর হাতে তাঁর প্রাণ: এটাই সেই সময়, যখন সূর্যের দুলূক হলো, রোজাদার ইফতার করে, আর নামাজের ওয়াক্ত আসে। অন্যরা দুলূক ধরেছেন মাঝ আকাশ থেকে সূর্যের হেলে পড়া, তখন উদ্দিষ্ট নামাজ যোহর। তাবারী এ মত আনেন শা'বীর সূত্রে ইবন আব্বাস (রাঃ) থেকে, আর ইবন উমর (রাঃ), আবু বারযা আসলামী (রাঃ), হাসান ও মুজাহিদ থেকে।"
          },
          {
            "en": "The lists do not line up neatly. Al-Qurtubi names Ali, Ibn Mas'ud and Ubayy ibn Ka'b for sunset, adding that it is also narrated from Ibn Abbas, and Umar, his son, Abu Hurayrah and Ibn Abbas for the decline. Al-Baghawi puts an-Nakha'i, ad-Dahhak and as-Suddi with Ibn Mas'ud, and Mujahid, Qatada and most of the Successors with Ibn Abbas and Ibn Umar. Ibn Kathir puts ad-Dahhak on the side of the decline and records the decline from Ibn Mas'ud and Mujahid as well. Some of the same names, Ibn Abbas, Ibn Mas'ud and Mujahid, are reported on both sides.",
            "bn": "নামের তালিকাগুলো সুন্দরভাবে মেলে না। কুরতুবী সূর্যাস্তের পক্ষে আনেন আলী (রাঃ), ইবন মাসউদ (রাঃ) ও উবাই ইবন কা'ব (রাঃ)-এর নাম, আর বলেন, ইবন আব্বাস (রাঃ) থেকেও এটি বর্ণিত। হেলে পড়ার পক্ষে তিনি রাখেন উমর (রাঃ), তাঁর ছেলে, আবু হুরাইরা (রাঃ) ও ইবন আব্বাস (রাঃ)-কে। বাগাভী ইবন মাসউদের সঙ্গে রাখেন নাখাঈ, যাহহাক ও সুদ্দীকে। আর ইবন আব্বাস ও ইবন উমরের সঙ্গে রাখেন মুজাহিদ, কাতাদা ও অধিকাংশ তাবেয়ীকে। ইবন কাসীর আবার যাহহাককে রাখেন হেলে পড়ার দলে, আর ইবন মাসউদ ও মুজাহিদ থেকেও সে মত বর্ণনা করেন। ইবন আব্বাস, ইবন মাসউদ, মুজাহিদ: একই নাম দুই দিকেই পাওয়া যায়।"
          },
          {
            "en": "The word itself allows both. At-Tabari says duluk in the speech of the Arabs means inclining; al-Baghawi says the meaning gathers both senses, since the sun inclines when it passes the zenith and when it sets; al-Qurtubi quotes Ibn Atiyyah that the first of duluk is the decline and its last is the setting. Each commentator then states a preference. At-Tabari chooses the decline and cites reports from the Prophet ﷺ, conceding that some of their chains are open to question; al-Baghawi chooses it because more hold it and because the verse then gathers every prayer time. This article reports both readings and chooses neither.",
            "bn": "শব্দটি নিজেই দুটোর জায়গা রাখে। তাবারী বলেন, আরবদের ভাষায় দুলূক মানে হেলে পড়া। বাগাভী বলেন, অর্থটি দুই অর্থকেই ধারণ করে, কারণ সূর্য মাঝ আকাশ পেরোলেও হেলে, অস্ত যাওয়ার সময়ও হেলে। কুরতুবী ইবন আতিয়্যার কথা আনেন: দুলূকের শুরু হেলে পড়া, আর তার শেষ সূর্যাস্ত। এরপর প্রত্যেক মুফাসসির নিজের পছন্দ জানান। তাবারী হেলে পড়াকে বেছে নেন এবং নবী ﷺ থেকে কিছু বর্ণনা আনেন, তবে স্বীকার করেন, সেগুলোর কোনো কোনো সনদ প্রশ্নের ঊর্ধ্বে নয়। বাগাভীও এটাই বেছে নেন, কারণ এ মতের লোক বেশি, আর তখন আয়াতটি সব ওয়াক্তকে একসঙ্গে ধরে। এ লেখা দুটো মতই তুলে ধরে, কোনোটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "From Decline to Darkness",
          "bn": "হেলে পড়া থেকে গাঢ় অন্ধকার"
        },
        "p": [
          {
            "en": "On the reading of the decline, the commentators show the verse holding all five prayers. The Muyassar runs from the sun's passing the zenith at midday to the darkness of night, and says Zuhr, Asr, Maghrib and Isha enter it, with Fajr named after. As-Sa'di divides the span: li-duluk, the sun's leaning towards the western horizon, brings in Zuhr and Asr; ila ghasaq, its darkness, brings in Maghrib and Isha; so the verse mentions the five times of the prescribed prayers. Ibn Kathir agrees: the verse takes in the five times.",
            "bn": "হেলে পড়ার মত ধরলে মুফাসসিরগণ দেখান, আয়াতটি পাঁচ ওয়াক্তকেই ধরে রেখেছে। মুয়াসসার সময়টা টানে দুপুরে সূর্য মাঝ আকাশ পেরোনো থেকে রাতের অন্ধকার পর্যন্ত, আর বলে, এর ভেতরে পড়ে যোহর, আসর, মাগরিব ও ইশা। ফজরের কথা আসে আলাদা করে। সা'দী সময়টাকে ভাগ করেন। লিদুলূক, অর্থাৎ সূর্যের পশ্চিম দিগন্তের দিকে ঝুঁকে পড়া, এতে আসে যোহর ও আসর। ইলা গাসাক, অর্থাৎ রাতের অন্ধকার, এতে আসে মাগরিব ও ইশা। তাই এ আয়াতে ফরজ নামাজের পাঁচটি ওয়াক্তের উল্লেখ আছে। ইবন কাসীরও একমত: আয়াতটি পাঁচ ওয়াক্তকেই ধরে।"
          },
          {
            "en": "Ghasaq al-layl has its own spread of glosses. At-Tabari explains it as the night's coming on and drawing near with its darkness. He reports the beginning of the night from Ibn Abbas and 'Ikrimah, sunset from Mujahid, the Maghrib prayer from Qatada, and the Asr prayer from Abu Ja'far; he prefers Maghrib, since ghasaq can only come after the sun has gone. Al-Qurtubi gives, through Malik, Ibn Abbas's words that duluk is the sun's inclining and ghasaq is the gathering of the night and its darkness.",
            "bn": "গাসাকুল লাইলেরও কয়েক রকম ব্যাখ্যা আছে। তাবারী একে ব্যাখ্যা করেন অন্ধকার নিয়ে রাতের এগিয়ে আসা ও কাছে আসা হিসেবে। ইবন আব্বাস (রাঃ) ও ইকরিমা থেকে তিনি আনেন রাতের শুরু, মুজাহিদ থেকে সূর্যাস্ত, কাতাদা থেকে মাগরিবের নামাজ, আর আবু জা'ফর থেকে আসরের নামাজ। তাবারী মাগরিবকেই অগ্রাধিকার দেন, কারণ গাসাক সূর্য ডোবার পরেই আসতে পারে। কুরতুবী মালিকের সূত্রে ইবন আব্বাস (রাঃ)-এর কথা আনেন: দুলূক হলো সূর্যের হেলে পড়া, আর গাসাক হলো রাতের জমাট বাঁধা ও তার অন্ধকার।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer Named for Recitation",
          "bn": "তিলাওয়াতের নামে এক নামাজ"
        },
        "p": [
          {
            "en": "Wa-qur'ana al-fajr: and the qur'an of dawn. The commentators here take it as the Fajr prayer, at-Tabari as what is recited in it. Why name a prayer after its recitation? Al-Baghawi says because it is not valid without the Qur'an. Al-Qurtubi, from az-Zajjaj, says because its recitation is long and aloud. As-Sa'di says because lengthening the recitation is prescribed in it more than in other prayers, and naming an act of worship by one of its parts shows that part is obligatory.",
            "bn": "ওয়া কুরআনাল ফাজর: আর ভোরের কুরআন। এখানকার মুফাসসিরগণ এর মানে ধরেন ফজরের নামাজ, তাবারী ধরেন তাতে যা তিলাওয়াত হয়। একটি নামাজকে তার তিলাওয়াতের নামে ডাকা হলো কেন? বাগাভী বলেন, কারণ কুরআন ছাড়া এ নামাজ শুদ্ধ হয় না। কুরতুবী যাজ্জাজের সূত্রে বলেন, কারণ এর তিলাওয়াত লম্বা ও উচ্চস্বরে। সা'দী বলেন, অন্য নামাজের চেয়ে এতে লম্বা তিলাওয়াতের বিধান বেশি। আর কোনো ইবাদতকে তার একটি অংশের নামে ডাকলে বোঝা যায়, সেই অংশটি ফরজ।"
          },
          {
            "en": "Then the reason: inna qur'ana al-fajri kana mashhuda, the recitation of dawn is witnessed. Ibn Kathir, al-Qurtubi and al-Baghawi all cite Abu Hurayrah's report, which al-Bukhari records: 'The prayer in congregation exceeds the prayer of one person alone by twenty-five degrees, and the angels of the night and the angels of the day gather at the Subh prayer.' Abu Hurayrah would then say: recite if you wish, and the recitation of dawn; indeed the recitation of dawn is ever witnessed.",
            "bn": "তারপর কারণ: ইন্না কুরআনাল ফাজরি কানা মাশহূদা, ভোরের তিলাওয়াতে সাক্ষীরা হাজির থাকে। ইবন কাসীর, কুরতুবী ও বাগাভী তিনজনই আবু হুরাইরা (রাঃ)-এর বর্ণনা আনেন, যা বুখারী সংকলন করেছেন: 'একা একজনের নামাজের চেয়ে জামাতের নামাজ পঁচিশ গুণ বেশি মর্যাদার, আর রাতের ফেরেশতা ও দিনের ফেরেশতারা সুবহের নামাজে একত্র হন।' তারপর আবু হুরাইরা (রাঃ) বলতেন: চাইলে পড়ো, ওয়া কুরআনাল ফাজর, ইন্না কুরআনাল ফাজরি কানা মাশহূদা।"
          },
          {
            "en": "Ibn Mas'ud (RA) describes the meeting as a change of guard; Ibn Kathir quotes him: the two watches meet at the Fajr prayer, and one ascends while the other stays. At-Tabari also gives a long report from Abu ad-Darda' linking the verse to the hour before dawn, in which Allah and the angels witness it; Ibn Kathir notes that one narrator, Ziyada, is alone in transmitting it. So the hour that feels the least observed is the one the verse calls attended.",
            "bn": "ইবন মাসউদ (রাঃ) এই মিলনকে বর্ণনা করেন পাহারা বদলের মতো করে। ইবন কাসীর তাঁর কথা আনেন: দুই পাহারাদার দল ফজরের নামাজে মিলিত হয়, একদল ওপরে উঠে যায়, আরেক দল থেকে যায়। তাবারী আবুদ দারদা (রাঃ) থেকে একটি দীর্ঘ বর্ণনাও আনেন, যা আয়াতটিকে ভোরের আগের প্রহরের সঙ্গে যুক্ত করে, আর তাতে বলা হয়েছে, আল্লাহ ও ফেরেশতারা এর সাক্ষী থাকেন। ইবন কাসীর মনে করিয়ে দেন, যিয়াদা নামের এক বর্ণনাকারী একাই এটি বর্ণনা করেছেন। যে প্রহরকে সবচেয়ে অদেখা মনে হয়, আয়াত সেটাকেই বলছে সাক্ষীতে ভরা।"
          }
        ]
      },
      {
        "h": {
          "en": "Rising From Sleep",
          "bn": "ঘুম ভেঙে দাঁড়ানো"
        },
        "p": [
          {
            "en": "Wa-mina al-layli fa-tahajjad bihi: and in part of the night, keep vigil with it. The root is one of the Arabic words with opposite meanings: hajada can mean he slept and he stayed awake. At-Tabari defines tahajjud as waking and keeping vigil after a sleep in the night, hujud itself being sleep. Ibn Kathir says tahajjud is what comes after sleep, the view of 'Alqamah, al-Aswad and an-Nakha'i and the known usage of the Arabs, and he reads al-Hasan's gloss, whatever comes after Isha, in that light. Ma'arif, following al-Mazhari, says the words do not make prior sleep a condition.",
            "bn": "ওয়া মিনাল লাইলি ফাতাহাজ্জাদ বিহী: আর রাতের কিছু অংশে এর সঙ্গে জেগে থাকো। ধাতুটি আরবি ভাষার সেই শব্দগুলোর একটি, যার অর্থ পরস্পরবিরোধী: হাজাদা মানে ঘুমাল, আবার জেগে থাকল। তাবারী তাহাজ্জুদের সংজ্ঞা দেন রাতে এক ঘুমের পর জেগে ওঠা ও জেগে থাকা, আর হুজূদ মানে খোদ ঘুম। ইবন কাসীর বলেন, তাহাজ্জুদ হলো ঘুমের পরের নামাজ। এটা আলকামা, আসওয়াদ ও নাখাঈর মত, আর আরবদের পরিচিত ব্যবহারও তা-ই। হাসানের ব্যাখ্যা, ইশার পরে যা কিছু, সেটাও তিনি এ অর্থেই পড়েন। মাআরিফুল কুরআন মাযহারীর অনুসরণে বলে, আয়াতের শব্দে আগে ঘুমানোর শর্ত নেই।"
          },
          {
            "en": "At-Tabari keeps a picture of it. A man of the Ansar travelling with the Prophet ﷺ resolved to watch how he prayed. The Prophet ﷺ slept, woke and recited four verses from the end of Al Imran, beginning at 3:190, then used the tooth-stick, made wudu and prayed, then slept and did the same again; and they hold, the report says, that this is the tahajjud Allah commanded. Ibn Kathir sets the verse beside a hadith in Muslim from Abu Hurayrah: 'The best fasting after Ramadan is Allah's month al-Muharram, and the best prayer after the obligatory prayer is the night prayer.'",
            "bn": "তাবারী এর একটি ছবি ধরে রেখেছেন। এক আনসারি সাহাবি নবী ﷺ-এর সঙ্গে সফরে ছিলেন। তিনি ঠিক করলেন, দেখবেন নবী ﷺ কীভাবে নামাজ পড়েন। নবী ﷺ ঘুমালেন, তারপর জেগে আলে ইমরানের শেষ দিকের চারটি আয়াত পড়লেন, ৩:১৯০ থেকে শুরু করে। তারপর মিসওয়াক করলেন, অজু করলেন, নামাজ পড়লেন। আবার ঘুমালেন, আবার একইভাবে করলেন। বর্ণনায় আছে, লোকেরা মনে করে, এটাই সেই তাহাজ্জুদ, যার হুকুম আল্লাহ দিয়েছেন। ইবন কাসীর আয়াতের পাশে রাখেন মুসলিমে আবু হুরাইরা (রাঃ) থেকে বর্ণিত হাদীস: 'রমজানের পরে সবচেয়ে উত্তম রোজা আল্লাহর মাস মুহাররমের রোজা, আর ফরজ নামাজের পরে সবচেয়ে উত্তম নামাজ রাতের নামাজ।'"
          }
        ]
      },
      {
        "h": {
          "en": "Extra, and Only His",
          "bn": "অতিরিক্ত, শুধু তাঁর জন্য"
        },
        "p": [
          {
            "en": "Nafilatan laka: as an extra for you. Night prayer is extra for anyone who has prayed his obligations, so why single out the Prophet ﷺ? At-Tabari reports two answers. The first, from Ibn Abbas, is that it was obligatory on him alone and voluntary for others; at-Tabari prefers it. Al-Baghawi adds that night prayer was first obligatory on all through 73:2, then lightened for the community through 73:20, while the duty stayed on him. The other answer, from Mujahid, is that his sins past and future were forgiven, so his extra deeds expiated nothing and stayed pure extras, while other people's extras expiate their sins.",
            "bn": "নাফিলাতান লাকা: তোমার জন্য অতিরিক্ত। যে ফরজ আদায় করেছে, তার জন্য তো রাতের নামাজ এমনিতেই অতিরিক্ত। তাহলে নবী ﷺ-কে আলাদা করে বলা কেন? তাবারী দুটি উত্তর আনেন। ইবন আব্বাস (রাঃ) থেকে প্রথমটি: এটা শুধু তাঁর ওপর ফরজ ছিল, অন্যদের জন্য নফল। তাবারী এটাকেই অগ্রাধিকার দেন। বাগাভী যোগ করেন, রাতের নামাজ প্রথমে ৭৩:২ আয়াত দিয়ে সবার ওপর ফরজ ছিল। পরে ৭৩:২০ আয়াতে উম্মতের জন্য তা হালকা হলো, কিন্তু তাঁর ওপর দায়িত্ব রয়ে গেল। মুজাহিদ থেকে দ্বিতীয় উত্তর: তাঁর আগের ও পরের সব গুনাহ মাফ হয়ে গিয়েছিল, তাই তাঁর অতিরিক্ত আমল কোনো কাফফারা হতো না, খাঁটি অতিরিক্তই থাকত। অন্যদের অতিরিক্ত আমল তাদের গুনাহের কাফফারা হয়।"
          },
          {
            "en": "The two sides answer each other. At-Tabari calls Mujahid's view meaningless: after 48:2 the Prophet ﷺ sought forgiveness more than ever, he was told in 110:3 to glorify and seek forgiveness, and a hundred such requests were counted from him in one sitting. Al-Qurtubi finds the first view far-fetched: calling an obligation nafl is only a figure of speech, and the hadith fixes the obligatory prayers at five. As-Sa'di keeps both open: a raising in rank for him where it is expiation for others, or an extra duty given out of his honour with Allah.",
            "bn": "দুই পক্ষই একে অপরের জবাব দেয়। তাবারী মুজাহিদের মতকে অর্থহীন বলেন। তাঁর যুক্তি: ৪৮:২ নাযিলের পর নবী ﷺ আগের চেয়েও বেশি ইস্তিগফার করতেন, ১১০:৩ আয়াতে তাঁকে তাসবীহ ও ইস্তিগফারের হুকুম দেওয়া হয়েছিল, আর এক মজলিসেই তাঁর কাছ থেকে একশবার ইস্তিগফার গোনা হতো। কুরতুবী আবার প্রথম মতটিকে দূরবর্তী মনে করেন। ফরজকে নফল বলা কেবল রূপক অর্থে চলে, আর হাদীস ফরজ নামাজকে পাঁচেই বেঁধে দিয়েছে। সা'দী দুটো সম্ভাবনাই খোলা রাখেন। অন্যদের জন্য যা কাফফারা, তাঁর জন্য তা মর্যাদা বাড়ানো। অথবা আল্লাহর কাছে তাঁর সম্মানের কারণেই তাঁকে একটি বাড়তি দায়িত্ব দেওয়া হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Station of Intercession",
          "bn": "শাফাআতের মাকাম"
        },
        "p": [
          {
            "en": "'Asa an yab'athaka rabbuka maqaman mahmuda: it may be that your Lord will raise you to a praised station. At-Tabari, al-Baghawi and al-Qurtubi all say that 'asa from Allah is binding. At-Tabari reports that most of the people of knowledge took the station to be where the Prophet ﷺ stands on the Day of Resurrection to intercede for people, so that their Lord relieves them. Ibn Kathir gives this from Ibn Abbas, Mujahid, al-Hasan and Qatada, and as-Sa'di and al-Baghawi call it the station where the first and the last praise him.",
            "bn": "আসা আন ইয়াব'আসাকা রাব্বুকা মাকামাম মাহমূদা: আশা করা যায়, তোমার রব তোমাকে এক প্রশংসিত মাকামে উঠাবেন। তাবারী, বাগাভী ও কুরতুবী তিনজনই বলেন, আল্লাহর পক্ষ থেকে 'আসা' মানে অবধারিত। তাবারী জানান, অধিকাংশ আলেমের মতে এ সেই মাকাম, যেখানে কিয়ামতের দিন নবী ﷺ মানুষের জন্য সুপারিশ করতে দাঁড়াবেন, যাতে তাদের রব তাদের কষ্ট থেকে স্বস্তি দেন। ইবন কাসীর এ মত আনেন ইবন আব্বাস (রাঃ), মুজাহিদ, হাসান ও কাতাদা থেকে। সা'দী ও বাগাভী একে বলেন সেই মাকাম, যেখানে আগের ও পরের সবাই তাঁর প্রশংসা করবে।"
          },
          {
            "en": "Al-Qurtubi and Ibn Kathir cite Ibn Umar's words, which al-Bukhari records: 'On the Day of Resurrection the people will become kneeling crowds, each nation following its prophet, saying: O so-and-so, intercede, until the intercession ends with the Prophet ﷺ. That is the day Allah raises him to the praised station.' Al-Qurtubi also cites at-Tirmidhi's report from Abu Hurayrah that the Messenger of Allah ﷺ, asked about this verse, said: 'It is the intercession.' At-Tirmidhi grades it hasan.",
            "bn": "কুরতুবী ও ইবন কাসীর ইবন উমর (রাঃ)-এর কথা আনেন, যা বুখারী সংকলন করেছেন: 'কিয়ামতের দিন মানুষ দলে দলে হাঁটু গেড়ে বসে পড়বে। প্রত্যেক জাতি নিজ নবীর পেছনে যাবে আর বলবে, হে অমুক, সুপারিশ করুন। শেষে সুপারিশের দায় গিয়ে পৌঁছাবে নবী ﷺ-এর কাছে। সেদিনই আল্লাহ তাঁকে প্রশংসিত মাকামে উঠাবেন।' কুরতুবী তিরমিযীর বর্ণনাও আনেন। আবু হুরাইরা (রাঃ) বলেন, রাসূলুল্লাহ ﷺ-কে এ আয়াত সম্পর্কে জিজ্ঞেস করা হলে তিনি বললেন: 'এটা শাফাআত।' তিরমিযী একে হাসান বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Readings Beside the Majority",
          "bn": "সংখ্যাগরিষ্ঠ মতের পাশের ব্যাখ্যা"
        },
        "p": [
          {
            "en": "The station has other glosses too. Al-Qurtubi counts four: the intercession, which he calls the soundest; being given the banner of praise, which he says does not clash with the first; bringing out of the Fire those he intercedes for, from Jabir in Muslim; and a report from Mujahid. At-Tabari gives that report through Layth: He will seat him with Him on His Throne. Al-Baghawi records from Mujahid that He will seat him on the Throne, and from Abdullah ibn Salam that He will seat him on the Kursi. Ibn Kathir, as-Sa'di, the Muyassar and Ma'arif do not raise the Mujahid report.",
            "bn": "মাকামটির আরও কয়েকটি ব্যাখ্যা আছে। কুরতুবী চারটি গোনেন। প্রথমটি শাফাআত, যাকে তিনি সবচেয়ে সহীহ বলেন। দ্বিতীয়টি হামদের পতাকা পাওয়া, যা তাঁর মতে প্রথমটির সঙ্গে সাংঘর্ষিক নয়। আরেকটি হলো, যাদের জন্য তিনি সুপারিশ করবেন তাদের জাহান্নাম থেকে বের করে আনা, যা মুসলিমে জাবির (রাঃ) থেকে এসেছে। আর আছে মুজাহিদের একটি বর্ণনা। তাবারী সেটি আনেন লাইসের সূত্রে: তিনি তাঁকে নিজের সঙ্গে তাঁর আরশে বসাবেন। বাগাভী মুজাহিদ থেকে আনেন, তিনি তাঁকে আরশে বসাবেন, আর আবদুল্লাহ ইবন সালাম (রাঃ) থেকে আনেন, কুরসিতে বসাবেন। ইবন কাসীর, সা'দী, মুয়াসসার ও মাআরিফুল কুরআন মুজাহিদের বর্ণনাটি আনেন না।"
          },
          {
            "en": "The two commentators who discuss the Mujahid report handle it differently. At-Tabari holds the intercession to be the correct reading, because the report from the Prophet ﷺ establishes it, yet says Mujahid's statement is not refuted by any report or by reasoning. Al-Qurtubi calls at-Tabari's defence of it an overreach that works only with a subtle reading and is far-fetched, though he also calls the reading not impossible; he quotes Abu Umar that it is one of two opinions of Mujahid the scholars set aside, and says the word with Him points to rank and honour, not place. Neither handling is weighed here.",
            "bn": "যে দুই মুফাসসির মুজাহিদের বর্ণনাটি নিয়ে আলোচনা করেন, তাঁরা একে দুই রকমভাবে দেখেন। তাবারী শাফাআতকেই সঠিক ব্যাখ্যা মনে করেন, কারণ নবী ﷺ থেকে আসা বর্ণনা তা প্রতিষ্ঠিত করে। তবু তিনি বলেন, মুজাহিদের কথাটি কোনো বর্ণনা বা যুক্তি দিয়ে খণ্ডিত হয়নি। কুরতুবী তাবারীর এই সমর্থনকে বাড়াবাড়ি বলেন। তাঁর মতে এটা কেবল সূক্ষ্ম ব্যাখ্যায় টেকে, আর তা দূরবর্তী, যদিও ব্যাখ্যাটিকে তিনি অসম্ভবও বলেন না। তিনি আবু উমরের কথা আনেন যে এটি মুজাহিদের সেই দুই মতের একটি, যা আলেমগণ পরিত্যাগ করেছেন। তিনি আরও বলেন, 'তাঁর সঙ্গে' কথাটি মর্যাদা ও সম্মান বোঝায়, স্থান নয়। এখানে কোনো দৃষ্টিভঙ্গিকেই পাল্লায় তোলা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Night Leads There",
          "bn": "রাত কেন সেখানে পৌঁছে দেয়"
        },
        "p": [
          {
            "en": "Why should night prayer lead to that station? Al-Qurtubi reports two answers. One is that Allah makes whatever He wills a cause of His favour, whether or not the wisdom is known. The other is that night prayer is solitude with Allah and intimate speech with Him apart from people, so he was given that solitude and speech, the praised station, in which creation differs by rank and Muhammad ﷺ is highest. Then 17:80 gives the prayer for a sound entry and exit.",
            "bn": "রাতের নামাজ কেন সেই মাকামে পৌঁছে দেবে? কুরতুবী দুটি উত্তর আনেন। একটি হলো, আল্লাহ যা চান তাকেই নিজের অনুগ্রহের উপলক্ষ বানান, তার হিকমত জানা যাক বা না যাক। অন্যটি হলো, রাতের নামাজ মানে মানুষ থেকে দূরে আল্লাহর সঙ্গে নির্জনে থাকা আর তাঁর সঙ্গে একান্তে কথা বলা। তাই তাঁকে সেই নির্জনতা ও একান্ত কথাই দেওয়া হলো, আর সেটাই প্রশংসিত মাকাম, যেখানে সৃষ্টিকুল মর্যাদায় ভিন্ন ভিন্ন, আর সবার ওপরে মুহাম্মাদ ﷺ। এরপর ১৭:৮০ আয়াত শেখায় সঠিকভাবে প্রবেশ ও সঠিকভাবে বের হওয়ার দোয়া।"
          }
        ]
      }
    ]
  },
  "17:80": {
    "sections": [
      {
        "h": {
          "en": "Fourteen Words After a Threat",
          "bn": "হুমকির পরে চৌদ্দটি শব্দ"
        },
        "p": [
          {
            "en": "Wa qul rabbi adkhilni mudkhala sidqin wa akhrijni mukhraja sidqin waj'al li min ladunka sultanan nasira: and say, My Lord, cause me to enter an entrance of truth and cause me to exit an exit of truth, and grant me from Yourself a supporting authority. Fourteen Arabic words, given to the Prophet ﷺ as a command to pray them. At-Tabari reads them against 17:76, where the Makkans had nearly provoked him out of the land to expel him from it. Between that threat and this prayer come the prayer times and night vigil of 17:78 and 17:79.",
            "bn": "ওয়া কুল রাব্বি আদখিলনী মুদখালা সিদকিন ওয়া আখরিজনী মুখরাজা সিদকিন ওয়াজ'আল লী মিন লাদুনকা সুলতানান নাসীরা: বলো, হে আমার রব, আমাকে প্রবেশ করাও সত্যের প্রবেশে, বের করো সত্যের প্রস্থানে, আর তোমার কাছ থেকে আমাকে দাও সাহায্যকারী এক কর্তৃত্ব। আরবিতে মোট চৌদ্দটি শব্দ। নবী ﷺ-কে এগুলো দেওয়া হয়েছে দোয়া হিসেবে পড়ার হুকুমসহ। তাবারী আয়াতটি পড়েন ১৭:৭৬ আয়াতের প্রসঙ্গ মাথায় রেখে। সেখানে বলা হয়েছে, মক্কাবাসী তাঁকে দেশ থেকে উৎখাত করে বের করে দেওয়ার উপক্রম করেছিল। সেই হুমকি আর এই দোয়ার মাঝখানে আছে ১৭:৭৮ ও ১৭:৭৯ আয়াতের নামাজের সময় আর রাতের তাহাজ্জুদ।"
          },
          {
            "en": "Mudkhal and mukhraj carry a damma on the mim. Al-Baghawi and al-Qurtubi both take them as verbal nouns: the causing to enter, the causing to exit. Al-Qurtubi compares the wording of 23:29, my Lord, land me at a blessed landing. He calls the damma the reading of the generality, and notes that al-Hasan, Abu al-'Aliya and Nasr ibn 'Asim read madkhal and makhraj with a fatha, from the three-letter verb, meaning the plain entering and exiting. Ma'arif al-Qur'an treats the words instead as nouns of place and time.",
            "bn": "মুদখাল আর মুখরাজ শব্দ দুটির মীমে পেশ। বাগাভী ও কুরতুবী দুজনেই এগুলোকে কাজের নাম হিসেবে পড়েন: প্রবেশ করানো আর বের করে আনা। কুরতুবী তুলনা করেন ২৩:২৯ আয়াতের সঙ্গে, যেখানে আছে: হে আমার রব, আমাকে বরকতময় স্থানে নামাও। কুরতুবী বলেন, পেশসহ পড়াই অধিকাংশের কিরাআত। তবে হাসান, আবুল আলিয়া ও নাসর ইবন আসিম মীমে যবর দিয়ে মাদখাল ও মাখরাজ পড়েছেন, তিন অক্ষরের ক্রিয়া থেকে, যার অর্থ শুধু ঢোকা আর বের হওয়া। মাআরিফুল কুরআন আবার শব্দ দুটিকে প্রবেশ ও প্রস্থানের জায়গা আর সময়ের নাম হিসেবে ব্যাখ্যা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Sidq Adds",
          "bn": "সিদক শব্দটি যা যোগ করে"
        },
        "p": [
          {
            "en": "Both requests hang on one word, sidq, truth. Ma'arif al-Qur'an explains that Arabic uses sidq for any act that is right and good both outwardly and inwardly, so an entrance of sidq is one wholly in line with Allah's will and pleasure and made in the best of circumstances. It sets the phrase beside three others built the same way: qadama sidqin, a footing of truth, in 10:2; lisana sidqin, a tongue of truth, in 26:84; and maq'adi sidqin, a seat of truth, in 54:55.",
            "bn": "দুটি চাওয়াই একটি শব্দের ওপর দাঁড়িয়ে: সিদক, মানে সত্য। মাআরিফুল কুরআন বুঝিয়ে বলে, আরবিতে সিদক বলা হয় এমন প্রতিটি কাজকে, যা বাইরে-ভেতরে দুই দিক থেকেই ঠিক ও উত্তম। তাই সত্যের প্রবেশ হলো সেই প্রবেশ, যা পুরোপুরি আল্লাহর ইচ্ছা ও সন্তুষ্টি মেনে হয়, আর হয় সবচেয়ে ভালো অবস্থায়। একই গড়নের আরও তিনটি কথা পাশে রাখে সে: ১০:২ আয়াতে কাদামা সিদকিন, সত্যের পদক্ষেপ; ২৬:৮৪ আয়াতে লিসানা সিদকিন, সত্যের সুনাম; আর ৫৪:৫৫ আয়াতে মাক'আদি সিদকিন, সত্যের আসন।"
          },
          {
            "en": "Al-Baghawi gives another reason for the adjective. The entering and the leaving are called truthful, he says, because of what they lead to: help, honour and the rising power of the religion, just as Allah spoke of a footing of truth in 10:2. His reading looks ahead to where the journey ends; Ma'arif's describes the journey itself. The two do not collide.",
            "bn": "বিশেষণটির আরেকটি কারণ দেখান বাগাভী। তাঁর মতে, ঢোকা আর বের হওয়াকে সত্যের বলা হয়েছে এগুলোর পরিণতির কারণে: সাহায্য, সম্মান আর দ্বীনের প্রতিষ্ঠা। যেমন ১০:২ আয়াতে আল্লাহ এক পদক্ষেপকে বলেছেন সত্যের পদক্ষেপ। বাগাভীর চোখ পথের শেষ মাথায়, আর মাআরিফুল কুরআন বলে পথটা নিজে কেমন। দুই ব্যাখ্যায় কোনো সংঘাত নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Out of Makkah, Into Madinah",
          "bn": "মক্কা ছেড়ে মদীনার পথে"
        },
        "p": [
          {
            "en": "At-Tirmidhi records the report of Ibn 'Abbas (RA), which Ibn Kathir also gives through Imam Ahmad and at-Tabari through his own teachers. In the Dar-us-Salam translation it reads: \"The Prophet (ﷺ) was in Makkah, then Hijrah was ordered, so the following was revealed to him: Say: 'My Lord! Let my entry be good, and likewise my exit be good. And grant me from You a helping authority (17:80).'\" At-Tirmidhi grades it hasan sahih (Jami' at-Tirmidhi 3139). Al-Baghawi and Ma'arif al-Qur'an build their readings on it as well.",
            "bn": "তিরমিযী ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা এনেছেন। ইবন কাসীর এটি এনেছেন ইমাম আহমাদের সূত্রে, আর তাবারী নিজের শিক্ষকদের সূত্রে। ইবন আব্বাস (রাঃ) বলেন: \"নবী ﷺ মক্কায় ছিলেন। তারপর তাঁকে হিজরতের হুকুম দেওয়া হলো। তখন তাঁর ওপর নাজিল হলো: বলো, হে আমার রব, আমাকে প্রবেশ করাও সত্যের প্রবেশে, বের করো সত্যের প্রস্থানে, আর তোমার কাছ থেকে আমাকে দাও সাহায্যকারী এক কর্তৃত্ব (১৭:৮০)।\" তিরমিযী নিজে একে হাসান সহীহ বলেছেন (জামি' আত-তিরমিযী ৩১৩৯)। বাগাভী আর মাআরিফুল কুরআনও এর ওপর ভর করেই ব্যাখ্যা সাজিয়েছে।"
          },
          {
            "en": "Al-Hasan al-Basri tells the setting. When the disbelievers of Makkah plotted against the Messenger ﷺ to kill him, drive him out or bind him, and Allah willed that the people of Makkah be fought, He commanded him to leave for Madinah; that, al-Hasan says, is what this verse means. Qatada makes the mapping exact: the entrance of truth is Madinah, the exit of truth is Makkah. Ibn Zayd adds the moment: he said these words when he left as an emigrant.",
            "bn": "প্রেক্ষাপটটা বলেন হাসান বসরী। মক্কার কাফিররা যখন রাসূল ﷺ-কে হত্যা, বিতাড়ন বা বন্দি করার ষড়যন্ত্র করল, আর আল্লাহ চাইলেন মক্কাবাসীর বিরুদ্ধে লড়াই হোক, তখন তিনি তাঁকে মদীনায় চলে যাওয়ার হুকুম দিলেন। হাসান বলেন, এ আয়াত সেই কথাই বলছে। কাতাদা জায়গা দুটো স্পষ্ট করে দেন: সত্যের প্রবেশ মদীনা, সত্যের প্রস্থান মক্কা। ইবন যায়দ মুহূর্তটাও জানিয়ে দেন: হিজরতের জন্য বের হওয়ার সময়ই তিনি এ কথাগুলো বলেছিলেন।"
          },
          {
            "en": "Ibn Kathir calls this the best known of the views, then the soundest, and notes that it is the choice of Ibn Jarir, that is at-Tabari. At-Tabari's reason is the context. The verse follows the news that the idolaters meant to provoke the Prophet ﷺ out of Makkah, so it is a command to ask Allah to bring him out of that town with an exit of truth and into the town He moved him to with an entrance of truth. Ma'arif al-Qur'an asks why entering is named first, and suggests, with a perhaps, that the journey's aim was put before the pain of leaving the House.",
            "bn": "ইবন কাসীর এই মতকে বলেন সবচেয়ে প্রসিদ্ধ, তারপর বলেন সবচেয়ে বিশুদ্ধ, আর জানান যে ইবন জারীর অর্থাৎ তাবারীও এটাই বেছে নিয়েছেন। তাবারীর যুক্তি প্রসঙ্গ। আয়াতটি এসেছে মুশরিকদের সেই চক্রান্তের খবরের পরেই, যারা নবী ﷺ-কে মক্কা থেকে উৎখাত করতে চেয়েছিল। তাই এখানে হুকুম হলো আল্লাহর কাছে চাওয়া: যে শহর থেকে তারা তাঁকে তাড়াতে চায়, সেখান থেকে যেন সত্যের প্রস্থান হয়, আর যে শহরে আল্লাহ তাঁকে নিয়ে যাচ্ছেন, সেখানে যেন সত্যের প্রবেশ হয়। মাআরিফুল কুরআন প্রশ্ন তোলে, প্রবেশের কথা আগে কেন? তারপর 'সম্ভবত' বলে উত্তর দেয়: কাবা ছাড়ার বেদনার চেয়ে সফরের লক্ষ্যটাকেই আগে রাখা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Grave and Other Doors",
          "bn": "কবর এবং আরও কিছু দরজা"
        },
        "p": [
          {
            "en": "At-Tabari opens by noting that the people of interpretation differed here, and lists them. Through al-'Awfi, Ibn 'Abbas (RA) is reported to have said that the entering is death and the exiting is life after death. At-Tabari words that view as: let me die a death of truth, and bring me out of my grave on the Day of Resurrection with an exit of truth. Al-Qurtubi gives a version from Ibn 'Abbas that names the grave outright: enter me into the grave with truth at death, and bring me out with truth at the raising.",
            "bn": "তাবারী আলোচনা শুরু করেন এই কথা বলে যে, ব্যাখ্যাকারেরা এখানে মতভেদ করেছেন। তারপর মতগুলো একে একে সাজান। আওফীর সূত্রে ইবন আব্বাস (রাঃ) থেকে বর্ণিত: প্রবেশ মানে মৃত্যু, আর প্রস্থান মানে মৃত্যুর পরের জীবন। তাবারী এই মতকে এভাবে বলেন: আমাকে সত্যের মৃত্যু দাও, আর কিয়ামতের দিন কবর থেকে সত্যের প্রস্থানে বের করো। কুরতুবী ইবন আব্বাস (রাঃ) থেকে আরেকটি রূপ আনেন, যেখানে সরাসরি কবরের নাম আছে: মৃত্যুর সময় আমাকে সত্যের সঙ্গে কবরে ঢোকাও, আর পুনরুত্থানের সময় সত্যের সঙ্গে বের করো।"
          },
          {
            "en": "Al-Qurtubi also records, under it is said, a reading that ties the verse to 17:79 just before it: make me die a death of truth and raise me on the Day of Resurrection a raising of truth. Once Allah had promised the Prophet ﷺ a praised station, the reasoning goes, He told him to pray for the promise to be kept. Mujahid reads the doors as the mission itself: enter me into the prophethood You sent me with as an entrance of truth, and bring me out of it with an exit of truth. Al-Qurtubi completes Mujahid's words with: when You cause me to die.",
            "bn": "কুরতুবী 'বলা হয়' কথাটি দিয়ে আরেকটি ব্যাখ্যা আনেন, যা আয়াতটিকে ঠিক আগের ১৭:৭৯ আয়াতের সঙ্গে জুড়ে দেয়: আমাকে সত্যের মৃত্যু দাও, আর কিয়ামতের দিন সত্যের পুনরুত্থান দাও। এই যুক্তিতে, আল্লাহ যখন নবী ﷺ-কে প্রশংসিত মর্যাদার ওয়াদা দিলেন, তখন সেই ওয়াদা পূরণের জন্য দোয়া করতেও বললেন। মুজাহিদ দরজাগুলোকে দেখেন নবুওয়াতের দায়িত্ব হিসেবে: যে নবুওয়াত দিয়ে তুমি আমাকে পাঠিয়েছ, তাতে আমাকে সত্যের প্রবেশ দাও, আর তা থেকে বের করো সত্যের প্রস্থানে। কুরতুবী মুজাহিদের কথার সঙ্গে যোগ করেন: যখন তুমি আমাকে মৃত্যু দেবে।"
          },
          {
            "en": "Others place the doors elsewhere. Al-Hasan, in a chain at-Tabari gives through Qatada, said the entrance is Paradise and the exit is from Makkah to Madinah. Abu Salih said: enter me into Islam with an entrance of truth, and bring me out of it with an exit of truth. Ad-Dahhak, in at-Tabari, said Makkah: he entered it safe and left it safe. Al-Baghawi and al-Qurtubi give his view as leaving Makkah safe from the idolaters and entering it victorious at the conquest. Al-Qurtubi adds Abu Sahl, who placed it at the return from Tabuk.",
            "bn": "কেউ কেউ দরজাগুলো দেখেন অন্য জায়গায়। তাবারী কাতাদার মাধ্যমে হাসানের যে বর্ণনা এনেছেন, তাতে প্রবেশ মানে জান্নাত, আর প্রস্থান মানে মক্কা থেকে মদীনায় যাওয়া। আবু সালিহ বলেন: আমাকে ইসলামে সত্যের প্রবেশ দাও, আর তা থেকে বের করো সত্যের প্রস্থানে। তাবারীর বর্ণনায় দাহহাক বলেন, এ হলো মক্কা: তিনি সেখানে নিরাপদে ঢুকেছেন, নিরাপদে বেরিয়েছেন। বাগাভী ও কুরতুবী দাহহাকের মত বলেন এভাবে: মুশরিকদের হাত থেকে নিরাপদে মক্কা ছাড়া, আর বিজয়ের দিন বিজয়ী হয়ে মক্কায় ঢোকা। কুরতুবী আরও আনেন আবু সাহলের মত। তিনি একে জুড়েছেন তাবুক থেকে ফেরার সময়ের সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Going In and Out",
          "bn": "জীবনের প্রতিটি আসা-যাওয়া"
        },
        "p": [
          {
            "en": "A last group of readings ties the verse to no single place. Al-Muyassar: enter me into what is good for me, and bring me out of what is bad for me. As-Sa'di: make all my entrances and exits in Your obedience and towards Your pleasure, because such entrances hold sincerity and agree with the command. Al-Qurtubi and al-Baghawi each record a further view: enter me with truth wherever You enter me, and bring me out with truth; do not make me a man who enters wearing a face and leaves wearing a different face, for the two-faced man is not held in honour with You.",
            "bn": "শেষ একদল ব্যাখ্যা আয়াতটিকে কোনো নির্দিষ্ট জায়গায় বাঁধে না। মুয়াসসার বলে: যা আমার জন্য কল্যাণকর, তাতে আমাকে ঢোকাও, আর যা অকল্যাণকর, তা থেকে বের করো। সা'দী বলেন: আমার সব ঢোকা আর বের হওয়া তোমার আনুগত্যে ও তোমার সন্তুষ্টির পথে রাখো। কারণ এমন প্রবেশে থাকে ইখলাস, আর তা হুকুমের সঙ্গে মেলে। কুরতুবী ও বাগাভী দুজনেই আরেকটি মত আনেন: যেখানেই আমাকে ঢোকাও, সত্যের সঙ্গে ঢোকাও, আর সত্যের সঙ্গেই বের করো। আমাকে এমন মানুষ বানিয়ো না, যে এক চেহারা নিয়ে ঢোকে আর আরেক চেহারা নিয়ে বের হয়। কারণ দুমুখো মানুষ তোমার কাছে সম্মান পায় না।"
          },
          {
            "en": "Al-Qurtubi gives the widest form: the verse is general, covering every matter a person takes up, every journey and task attempted, and every turn of the decrees in death and life still awaited. It is then a prayer meaning: Lord, set right my going in and my coming out in all things. Ma'arif al-Qur'an reports that some scholars say every believer should make this prayer at the start of whatever aim he pursues. These readings stand here side by side, unranked. At-Tabari and Ibn Kathir favour the hijrah; as-Sa'di and al-Muyassar give only the general sense.",
            "bn": "সবচেয়ে বিস্তৃত রূপটি দেন কুরতুবী। তাঁর উদ্ধৃত মতে আয়াতটি সাধারণ। মানুষ যে কাজ হাতে নেয়, যে সফর বা আমলের চেষ্টা করে, আর মৃত্যু ও জীবনে তাকদীরের যে পালাবদলের অপেক্ষায় থাকে, সবই এর ভেতরে। তখন দোয়াটির মানে দাঁড়ায়: হে রব, সব কাজে আমার ঢোকা আর বের হওয়া দুটোই ঠিক করে দাও। মাআরিফুল কুরআন জানায়, কিছু আলেম বলেছেন, প্রত্যেক মুমিনের উচিত যেকোনো লক্ষ্যের শুরুতে এই দোয়া পড়া। এখানে মতগুলো পাশাপাশি রইল, কোনোটিকে ওপরে তোলা হলো না। তাবারী ও ইবন কাসীর হিজরতের মত পছন্দ করেন। সা'দী ও মুয়াসসার শুধু সাধারণ অর্থটাই দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Proof, or Power?",
          "bn": "প্রমাণ, নাকি ক্ষমতা?"
        },
        "p": [
          {
            "en": "Sultanan nasira, the third request, divided the early authorities too. Mujahid said: a clear proof, hujja bayyina; at-Tabari, Ibn Kathir and al-Baghawi all carry this from him. Ash-Sha'bi and 'Ikrima, in al-Qurtubi, said: a firm proof. As-Sa'di reads it the same way, as a manifest proof and decisive evidence for everything a person does and leaves. Al-Muyassar: a firm proof by which You help me against all who oppose me.",
            "bn": "তৃতীয় চাওয়া, সুলতানান নাসীরা, নিয়েও আগের যুগের আলেমরা দুই ভাগ হয়েছেন। মুজাহিদ বলেন: স্পষ্ট প্রমাণ, হুজ্জাতুন বাইয়িনা। তাবারী, ইবন কাসীর ও বাগাভী তিনজনই তাঁর এ কথা এনেছেন। কুরতুবীর বর্ণনায় শা'বী ও ইকরিমা বলেন: সুদৃঢ় প্রমাণ। সা'দীও এভাবেই পড়েন। তাঁর মতে এ হলো মানুষ যা করে আর যা ছাড়ে, তার সবকিছুর পক্ষে প্রকাশ্য প্রমাণ ও অকাট্য দলিল। মুয়াসসার বলে: এমন সুদৃঢ় প্রমাণ, যা দিয়ে তুমি আমার বিরোধীদের সবার বিরুদ্ধে আমাকে সাহায্য করবে।"
          },
          {
            "en": "Al-Hasan al-Basri read it as power. At-Tabari words it: grant me a helping kingship that aids me against whoever opposes me, and an honour by which I establish Your religion and defend it from anyone who means it harm. Al-Hasan adds that Allah promised He would take the kingdom and might of Persia and give it to him, and the kingdom and might of Byzantium and give it to him. Al-Qurtubi sums up al-Hasan's view as honour, help and the triumph of his religion over every religion.",
            "bn": "হাসান বসরী একে পড়েছেন ক্ষমতা হিসেবে। তাবারী এ মত বলেন এভাবে: আমাকে এমন সাহায্যকারী রাজত্ব দাও, যা আমার বিরোধীদের বিরুদ্ধে আমার পাশে দাঁড়াবে। আর দাও এমন মর্যাদা, যা দিয়ে আমি তোমার দ্বীন কায়েম করব এবং কেউ তার ক্ষতি চাইলে তাকে ঠেকাব। হাসান আরও বলেন, আল্লাহ তাঁকে ওয়াদা দিয়েছিলেন, পারস্যের রাজত্ব ও প্রতাপ কেড়ে নিয়ে তাঁকে দেবেন, রোমের রাজত্ব ও প্রতাপও কেড়ে নিয়ে তাঁকে দেবেন। কুরতুবী হাসানের মতটির সারকথা বলেন এভাবে: মর্যাদা, সাহায্য, আর সব দ্বীনের ওপর তাঁর দ্বীনের বিজয়।"
          },
          {
            "en": "Qatada gives a reason, and it is his report, not the verse's own words. As at-Tabari and Ibn Kathir relate it, the Prophet of Allah ﷺ knew that he had no strength for this matter except by authority, so he asked for a helping authority for the Book of Allah, His limits, His obligations and the establishing of His religion. Qatada goes on: authority is a mercy Allah has placed among His servants; were it not for it, some would raid others and the strong among them would devour the weak.",
            "bn": "কাতাদা একটি কারণ বলেন। মনে রাখা দরকার, এটা তাঁর বর্ণনা, আয়াতের নিজের শব্দ নয়। তাবারী ও ইবন কাসীরের বর্ণনায় কাতাদা বলেন: আল্লাহর নবী ﷺ জানতেন, কর্তৃত্ব ছাড়া এই দায়িত্ব বহনের শক্তি তাঁর নেই। তাই তিনি সাহায্যকারী কর্তৃত্ব চাইলেন আল্লাহর কিতাবের জন্য, তাঁর সীমারেখা ও ফরজগুলোর জন্য, আর তাঁর দ্বীন কায়েমের জন্য। কাতাদা আরও বলেন: কর্তৃত্ব আল্লাহর এক রহমত, যা তিনি বান্দাদের মাঝে রেখেছেন। তা না থাকলে মানুষ একে অন্যের ওপর হামলা করত, আর সবল দুর্বলকে গিলে খেত।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Truth Needs a Guard",
          "bn": "সত্যের কেন পাহারা লাগে"
        },
        "p": [
          {
            "en": "At-Tabari weighs the two and in the end keeps both. The soundest reading, he says, is that Allah commanded His Prophet ﷺ to ask for a helping authority against whoever wronged him, plotted against him and tried to stop him establishing Allah's obligations in himself and among His servants. Then he closes the gap: whoever is given that has, without doubt, been given a clear proof as well. Ibn Zayd, whom at-Tabari cites in support, glossed nasir as: he helps me, pointing to Allah's words to Musa (AS) in 28:35: We will give you both an authority.",
            "bn": "তাবারী দুই মত মেপে দেখেন, আর শেষে দুটোকেই রাখেন। তাঁর মতে সবচেয়ে সঠিক ব্যাখ্যা হলো: আল্লাহ তাঁর নবী ﷺ-কে হুকুম দিয়েছেন সাহায্যকারী কর্তৃত্ব চাইতে, তাদের বিরুদ্ধে যারা তাঁর ওপর জুলুম করেছে, তাঁর বিরুদ্ধে চক্রান্ত করেছে, আর নিজের জীবনে ও বান্দাদের মাঝে আল্লাহর ফরজ কায়েম করতে তাঁকে বাধা দিয়েছে। তারপর তিনি দুই মতের ফাঁক মিলিয়ে দেন: যাকে এই কর্তৃত্ব দেওয়া হয়, নিঃসন্দেহে তাকে স্পষ্ট প্রমাণও দেওয়া হয়। তাবারী সমর্থনে ইবন যায়দের কথা আনেন। নাসীরের অর্থ তিনি বলেছেন: সে আমাকে সাহায্য করবে, আর দলিল দিয়েছেন ২৮:৩৫ আয়াত থেকে, যেখানে আল্লাহ মূসা (আঃ)-কে বলেন: আমি তোমাদের দুজনকে কর্তৃত্ব দেব।"
          },
          {
            "en": "Ibn Kathir also judges the view of al-Hasan and Qatada the more likely, and his reason is a principle: alongside truth there must be force against whoever opposes and resists it. He cites 57:25, where Allah sent His messengers with clear proofs, sent down with them the Book and the balance so that people would uphold justice, and sent down iron, in which there is great might and benefit for people. In that verse proof and power are not rivals; the Book and the iron come in one sending.",
            "bn": "ইবন কাসীরও হাসান ও কাতাদার মতকেই বেশি অগ্রগণ্য মনে করেন। তাঁর যুক্তি একটি নীতি: সত্যের সঙ্গে এমন শক্তি থাকতেই হবে, যা তার বিরোধী ও শত্রুকে দমন করতে পারে। তিনি দলিল আনেন ৫৭:২৫ আয়াত থেকে। সেখানে আল্লাহ বলেন, তিনি রাসূলদের পাঠিয়েছেন স্পষ্ট প্রমাণসহ, তাঁদের সঙ্গে নাজিল করেছেন কিতাব ও মানদণ্ড, যাতে মানুষ ইনসাফে দাঁড়ায়। আর নাজিল করেছেন লোহা, যাতে আছে প্রচণ্ড শক্তি আর মানুষের উপকার। সেই আয়াতে প্রমাণ আর শক্তি প্রতিদ্বন্দ্বী নয়; কিতাব আর লোহা এসেছে একই পাঠানোর সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Idols Around the House",
          "bn": "কাবার চারপাশের মূর্তি"
        },
        "p": [
          {
            "en": "The next verse, 17:81, says: and say, truth has come and falsehood has vanished. The English Ibn Kathir reads it as a warning to Quraysh and attaches a narration found in al-Bukhari's Sahih (4720). In the Dar-us-Salam translation: \"Narrated 'Abdullah bin Masud: Allah's Messenger (ﷺ) entered Mecca (in the year of the Conquest) and there were three-hundred and sixty idols around the Ka'ba. He then started hitting them with a stick in his hand and say: 'Truth (i.e. Islam) has come and falsehood (disbelief) vanished. Truly falsehood (disbelief) is ever bound to vanish.' (17.81) 'Truth has come and falsehood (Iblis) can not create anything.' (34.49)\"",
            "bn": "পরের আয়াত ১৭:৮১ বলে: আর বলো, সত্য এসেছে, মিথ্যা বিলুপ্ত হয়েছে। ইংরেজি ইবন কাসীর একে কুরাইশের প্রতি সতর্কবাণী হিসেবে পড়েন, আর এর সঙ্গে জুড়ে দেন সহীহ বুখারীর একটি বর্ণনা (৪৭২০)। আবদুল্লাহ ইবন মাসউদ (রাঃ) বলেন: \"নবী ﷺ (বিজয়ের বছর) মক্কায় ঢুকলেন। তখন কাবাঘরের চারপাশে ছিল তিনশ ষাটটি মূর্তি। তিনি হাতের একটি লাঠি দিয়ে সেগুলোতে আঘাত করতে লাগলেন আর বলতে লাগলেন: সত্য এসেছে, মিথ্যা বিলুপ্ত হয়েছে, মিথ্যা তো বিলুপ্ত হওয়ারই (১৭.৮১)। সত্য এসেছে, আর মিথ্যা না কিছু শুরু করতে পারে, না ফিরিয়ে আনতে পারে (৩৪.৪৯)।\""
          }
        ]
      },
      {
        "h": {
          "en": "A Du'a for Thresholds",
          "bn": "চৌকাঠ পেরোনোর দোয়া"
        },
        "p": [
          {
            "en": "What does the verse hand to a reader who is not migrating? First, a wording. The Prophet ﷺ was told to say it, and al-Qurtubi records the view that he was being taught what to ask for in his prayer and beyond it. On every reading above, the request has the same shape: Allah does the bringing in and the bringing out, and both are to be marked by truth. Whatever the door, the asking stays with the One who opens and closes it.",
            "bn": "যিনি হিজরত করছেন না, তাঁর হাতে আয়াতটি কী তুলে দেয়? প্রথমত, দোয়ার শব্দ। নবী ﷺ-কে এটি বলতে হুকুম দেওয়া হয়েছিল। কুরতুবী একটি মত আনেন যে, নামাজে ও নামাজের বাইরে কী চাইতে হবে, তা-ই তাঁকে শেখানো হচ্ছিল। ওপরের সব ব্যাখ্যাতেই চাওয়ার গড়ন এক: ঢোকানো আর বের করা দুটোই আল্লাহর কাজ, আর দুটোতেই চাই সত্যের ছাপ। দরজা যেটাই হোক, চাওয়াটা থাকে তাঁরই কাছে, যিনি দরজা খোলেন আর বন্ধ করেন।"
          },
          {
            "en": "Second, a test of oneself. The view al-Qurtubi and al-Baghawi record asks not to be double-faced. We judge beginnings by success and endings by comfort; the verse asks of both: was it true? And its last clause admits that doing right in the world often needs backing, proof first and then strength, asked for min ladunka, from Allah's own presence. Then 17:82 turns to the Qur'an as healing.",
            "bn": "দ্বিতীয়ত, নিজেকে যাচাইয়ের একটা মাপকাঠি। কুরতুবী ও বাগাভীর আনা মতটি চায়, আপনি যেন এক চেহারায় ঢুকে আরেক চেহারায় বেরিয়ে না যান। আমরা শুরুকে মাপি সাফল্য দিয়ে, শেষকে মাপি স্বস্তি দিয়ে। আয়াতটি দুটোর কাছেই জানতে চায়: সেটা কি সত্য ছিল? আর শেষ অংশটি মেনে নেয়, দুনিয়ায় ঠিক কাজ করতে গেলে প্রায়ই পেছনে জোর লাগে, আগে প্রমাণ, তারপর শক্তি। সেটাও চাইতে হয় মিন লাদুনকা, আল্লাহর নিজের কাছ থেকে। তারপর ১৭:৮২ আয়াত কুরআনকে বলে আরোগ্য।"
          }
        ]
      }
    ]
  },
  "17:82": {
    "sections": [
      {
        "h": {
          "en": "A Verse About the Book",
          "bn": "কিতাবের কথা কিতাবেরই মুখে"
        },
        "p": [
          {
            "en": "Wa nunazzilu mina-l-Qur'ani ma huwa shifa'un wa rahmatun lil-mu'minina, wa la yazidu-z-zalimina illa khasara: and We send down of the Qur'an that which is healing and mercy for the believers, and it increases the wrongdoers in nothing but loss. Just before it, 17:80 and 17:81 give the Prophet ﷺ a prayer for a sound entry and exit and the words: truth has come and falsehood has vanished. Just after it, 17:83 turns to man, who turns away when he is favoured and despairs when evil touches him.",
            "bn": "ওয়া নুনাযযিলু মিনাল কুরআনি মা হুয়া শিফাউন ওয়া রাহমাতুল লিল মু'মিনীন, ওয়া লা ইয়াযীদুয যালিমীনা ইল্লা খাসারা: আর আমি কুরআন থেকে এমন কিছু নাযিল করি যা মু'মিনদের জন্য শিফা ও রহমত, আর যালিমদের তা কেবল ক্ষতিই বাড়ায়। ঠিক আগে ১৭:৮০ ও ১৭:৮১ নবী ﷺ-কে শিখিয়েছে সত্যের সঙ্গে প্রবেশ আর সত্যের সঙ্গে বের হওয়ার দোয়া, আর এই ঘোষণা: সত্য এসেছে, মিথ্যা বিলুপ্ত হয়েছে। ঠিক পরে ১৭:৮৩ মানুষের কথায় যায়। নিয়ামত পেলে সে মুখ ফিরিয়ে নেয়, আর বিপদ ছুঁলে হতাশ হয়ে পড়ে।"
          },
          {
            "en": "Between the two stands a sentence about the Book itself. At-Tabari reads it as an address to the Prophet: and We send down to you, O Muhammad, of the Qur'an what is healing. Al-Qurtubi records a difference in the reading. The majority read nunazzilu, with the letter nun: We send down. Mujahid read yunzilu, with ya' and without the doubled consonant: He sends down, and al-Marwazi transmitted this from Hafs. On either reading the sender is God, and the verse names three effects of what He sends: healing, mercy and loss.",
            "bn": "এ দুইয়ের মাঝখানে আছে কিতাবকে নিয়েই একটি বাক্য। তাবারী একে পড়েন নবী ﷺ-এর প্রতি সম্বোধন হিসেবে: হে মুহাম্মাদ, আমি তোমার উপর কুরআন থেকে নাযিল করি যা শিফা। কুরতুবী এখানে কিরাআতের একটি পার্থক্য উল্লেখ করেন। অধিকাংশ কারী পড়েছেন নুনাযযিলু, নূন দিয়ে, অর্থাৎ আমি নাযিল করি। মুজাহিদ পড়েছেন ইউনযিলু, ইয়া দিয়ে এবং তাশদীদ ছাড়া, অর্থাৎ তিনি নাযিল করেন। মারওয়াযী এ কিরাআত হাফস থেকেও বর্ণনা করেছেন। যেভাবেই পড়া হোক, নাযিলকারী আল্লাহ। আর তিনি যা পাঠান তার তিনটি প্রভাবের কথা আয়াতে আছে: শিফা, রহমত আর ক্ষতি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Portion, or the Whole",
          "bn": "কিছু অংশ, না পুরোটা"
        },
        "p": [
          {
            "en": "Al-Qurtubi stops first on the small word min, of. He says it marks the starting point, ibtida' al-ghaya, and may properly be read as explaining the kind, li-bayan al-jins, as if the verse said: We send down what has healing in it, from the Qur'an. He then reports that some interpreters refused to read min as partitive, tab'id. They were guarding against what that reading seemed to imply: that some part of the Qur'an carries no healing at all.",
            "bn": "কুরতুবী প্রথমে থামেন ছোট্ট শব্দ মিন-এর উপর। তাঁর মতে এটি সূচনাবিন্দু বোঝায়, যাকে বলে ইবতিদাউল গায়া। আবার একে জাতি বা ধরন বোঝানোর জন্যও পড়া যায়, লি বায়ানিল জিনস, যেন আয়াতটি বলছে: কুরআন থেকে আমি তা-ই নাযিল করি যার মধ্যে শিফা আছে। এরপর তিনি জানান, কোনো কোনো ব্যাখ্যাকার মিন-কে অংশবাচক, অর্থাৎ তাবঈদ হিসেবে পড়তে রাজি হননি। তাঁদের আশঙ্কা ছিল, তাহলে মনে হবে কুরআনের কোনো অংশে বুঝি শিফা নেই।"
          },
          {
            "en": "Al-Qurtubi then quotes Ibn 'Atiyya's reply: that does not follow. Min may well be partitive, because the sending down itself came in portions, as if the verse said: We send down of the Qur'an something that is healing, all of which is healing. Al-Baghawi gives only the first view, introduced with it is said: min here is not partitive, and the meaning is that We send down of the Qur'an what is wholly healing. Read either way, no verse is left outside the healing. The disagreement is about grammar, not about which verses heal.",
            "bn": "কুরতুবী এরপর ইবন আতিয়্যার জবাব উদ্ধৃত করেন: এমন অর্থ দাঁড়ায় না। মিন অংশবাচক হতেই পারে, কারণ কুরআন নাযিলই হয়েছে ভাগে ভাগে। তখন অর্থ হবে: আমি কুরআন থেকে এমন কিছু নাযিল করি যা শিফা, আর তার পুরোটাই শিফা। বাগাভী শুধু প্রথম মতটি আনেন, 'বলা হয়েছে' কথাটি দিয়ে: এখানে মিন অংশবাচক নয়, অর্থ হলো কুরআন থেকে আমি যা নাযিল করি তার সবটাই শিফা। যেভাবেই পড়া হোক, কোনো আয়াত শিফার বাইরে থাকে না। মতভেদটা ব্যাকরণের, কোন আয়াত আরোগ্য দেয় তা নিয়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Healing for What Hearts Hide",
          "bn": "অন্তরের লুকোনো রোগের চিকিৎসা"
        },
        "p": [
          {
            "en": "Ibn Kathir names the illnesses. The Qur'an takes away what is in hearts of disease: doubt and hypocrisy, shirk, zaygh (swerving) and mayl (leaning away), and he adds that the Qur'an heals all of that. At-Tabari puts it in terms of knowledge and sight: a healing by which cure is sought from ignorance and from misguidance, and by which a person is made to see out of blindness.",
            "bn": "ইবন কাসীর রোগগুলোর নাম ধরে বলেন। অন্তরে যত ব্যাধি আছে, কুরআন তা দূর করে: সন্দেহ ও মুনাফিকি, শিরক, যাইগ অর্থাৎ বাঁকা হয়ে যাওয়া, আর মাইল অর্থাৎ সত্য থেকে সরে ঝুঁকে পড়া। তিনি বলেন, কুরআন এর সবকিছু থেকেই আরোগ্য দেয়। তাবারী বিষয়টি দেখেন জ্ঞান আর দৃষ্টির দিক থেকে। এ এমন শিফা, যা দিয়ে মূর্খতা ও পথভ্রষ্টতা থেকে আরোগ্য চাওয়া হয়, আর যা অন্ধত্ব থেকে মানুষকে দেখতে শেখায়।"
          },
          {
            "en": "Al-Baghawi defines the healing as bayan, a making clear. It clears away misguidance and ignorance: by it what people differ over is made plain, what is obscure becomes clear, cure is sought from shubha (doubt that confuses), and guidance is found out of bewilderment. So it is the healing of hearts by the removal of ignorance from them. As-Sa'di lists doubts, ignorance, corrupt opinions, evil deviation and evil intentions, and explains the cure: the Qur'an holds certain knowledge that removes every doubt, and admonition that removes every desire opposed to God's command.",
            "bn": "বাগাভী শিফার অর্থ করেন বায়ান, অর্থাৎ স্পষ্ট করে দেওয়া। এটি পথভ্রষ্টতা আর অজ্ঞতা দূর করে। মানুষ যা নিয়ে মতভেদ করে তা পরিষ্কার হয়, যা জটিল তা খোলাসা হয়। শুবহা, অর্থাৎ বিভ্রান্তিকর সংশয় থেকে আরোগ্য মেলে, আর দিশেহারা অবস্থা থেকে পথ পাওয়া যায়। তাই এ হলো অন্তর থেকে অজ্ঞতা সরিয়ে অন্তরের আরোগ্য। সা'দী তালিকা দেন: সংশয়, অজ্ঞতা, ভ্রান্ত মত, মন্দ বিচ্যুতি আর মন্দ উদ্দেশ্য। চিকিৎসাটাও তিনি বলে দেন। কুরআনে আছে নিশ্চিত জ্ঞান, যা সব সংশয় মুছে দেয়। আর আছে নসীহত, যা আল্লাহর আদেশের বিরোধী প্রতিটি কামনা দূর করে।"
          },
          {
            "en": "The Muyassar keeps it short: verses that heal hearts of diseases such as doubt, hypocrisy and ignorance. Ma'arif al-Qur'an says that the Qur'an cures hearts and delivers people from shirk and kufr, low morals and spiritual ailments, and that the entire Muslim ummah agrees on this. Al-Qurtubi adds a further view, introduced with it is said: a healing in the obligations and rulings, because of the clarity they bring. On the healing of the heart, then, every commentator fetched for this verse stands together. They part on the next question.",
            "bn": "মুয়াসসার সংক্ষেপে বলে: এমন আয়াত, যা সন্দেহ, মুনাফিকি ও অজ্ঞতার মতো রোগ থেকে অন্তরকে সারিয়ে তোলে। মাআরিফুল কুরআন বলে, কুরআন অন্তরের চিকিৎসা করে এবং মানুষকে শিরক ও কুফর, হীন চরিত্র আর আত্মিক রোগ থেকে মুক্তি দেয়। গোটা মুসলিম উম্মাহ এতে একমত। কুরতুবী 'বলা হয়েছে' কথাটি দিয়ে আরেকটি মত যোগ করেন: ফরজ বিধান ও আহকামের মধ্যেও শিফা আছে, কারণ সেগুলো বিষয়কে স্পষ্ট করে দেয়। অন্তরের আরোগ্যের প্রশ্নে তাই এ আয়াতের জন্য পড়া সব তাফসীর এক জায়গায় দাঁড়িয়ে। পথ আলাদা হয় পরের প্রশ্নে।"
          }
        ]
      },
      {
        "h": {
          "en": "Does It Heal Bodies Too?",
          "bn": "শরীরেরও কি আরোগ্য?"
        },
        "p": [
          {
            "en": "Al-Qurtubi states the question as a disagreement: the scholars differed over how the Qur'an is a healing, on two views. The first is that it heals hearts, by removing ignorance and doubt from them and by lifting the covering of ignorance from the heart, so that it understands the miracles and the signs that point to God. The second is that it heals outward illnesses, through ruqa (recitation over the sick), seeking refuge with God, and the like. He sets the two side by side and gives the rest of his discussion to the reports about recitation over the sick.",
            "bn": "কুরতুবী প্রশ্নটি তোলেন মতভেদ হিসেবেই: কুরআন কীভাবে শিফা, এ নিয়ে আলেমদের দুটি মত। প্রথম মত, এটি অন্তরের আরোগ্য। অন্তর থেকে অজ্ঞতা ও সংশয় সরিয়ে দেয়, অজ্ঞতার পর্দা তুলে নেয়, যাতে অন্তর মুজিযা আর আল্লাহর দিকে নির্দেশকারী নিদর্শনগুলো বুঝতে পারে। দ্বিতীয় মত, এটি বাহ্যিক রোগেরও আরোগ্য, রুকা অর্থাৎ রোগীর উপর পড়ে ফুঁ দেওয়া, আল্লাহর আশ্রয় চাওয়া এবং এ জাতীয় আমলের মাধ্যমে। তিনি দুটি মত পাশাপাশি রাখেন। তারপর আলোচনার বাকিটা দেন রোগীর উপর তিলাওয়াত সংক্রান্ত বর্ণনাগুলোতে।"
          },
          {
            "en": "The other commentators fall on either side of that line. Ibn Kathir, at-Tabari and al-Baghawi describe only the healing of hearts and say nothing about bodies on this verse. The Muyassar names both: what heals hearts of their diseases, and what heals bodies by ruqya with it. As-Sa'di calls the healing general, for hearts and also for bodies, from their pains and illnesses. Ma'arif al-Qur'an reports that according to some 'ulama' the Qur'an is a cure for physical diseases as it is for spiritual ones. This article reports both readings and chooses neither.",
            "bn": "বাকি তাফসীরকারেরা এ রেখার দুই পাশে পড়েন। ইবন কাসীর, তাবারী ও বাগাভী এ আয়াতে কেবল অন্তরের আরোগ্যের কথা বলেন, শরীর নিয়ে কিছু বলেন না। মুয়াসসার দুটোই উল্লেখ করে: যা অন্তরের রোগ সারায়, আর যা দিয়ে রুকইয়া করলে শরীর সেরে ওঠে। সা'দী শিফাকে ব্যাপক বলেন। এতে অন্তরের আরোগ্য আছে, শরীরের ব্যথা আর অসুখ থেকে আরোগ্যও আছে। মাআরিফুল কুরআন জানায়, কিছু আলেমের মতে কুরআন যেমন আত্মিক রোগের চিকিৎসা, তেমনি শারীরিক রোগেরও। এই লেখা দুটি মতই তুলে ধরে, কোনোটির পক্ষ নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Chief Stung on the Road",
          "bn": "পথের ধারে দংশিত সর্দার"
        },
        "p": [
          {
            "en": "Al-Qurtubi and Ma'arif al-Qur'an both attach a hadith of Abu Sa'id al-Khudri (RA) here. Al-Bukhari's wording (5736) reads: 'Narrated Abu Sa`id Al-Khudri: Some of the companions of the Prophet (ﷺ) came across a tribe amongst the tribes of the Arabs, and that tribe did not entertain them. While they were in that state, the chief of that tribe was bitten by a snake (or stung by a scorpion). They said, (to the companions of the Prophet (ﷺ) ), \"Have you got any medicine with you or anybody who can treat with Ruqya?\"",
            "bn": "কুরতুবী ও মাআরিফুল কুরআন দুজনেই এখানে আবু সাঈদ খুদরী (রাঃ)-এর একটি হাদীস যুক্ত করেন। বুখারীর ভাষ্যে (৫৭৩৬) হাদীসটি এরকম: আবু সাঈদ খুদরী (রাঃ) থেকে বর্ণিত, নবী ﷺ-এর কয়েকজন সাহাবী আরবের এক গোত্রের কাছে এলেন। গোত্রের লোকেরা তাঁদের মেহমানদারি করল না। এ অবস্থাতেই হঠাৎ সেই গোত্রের সর্দারকে দংশন করা হলো। তারা বলল, আপনাদের কাছে কি কোনো ওষুধ আছে, কিংবা ঝাড়ফুঁক করতে পারে এমন কেউ?"
          },
          {
            "en": "The Prophet's companions said, \"You refuse to entertain us, so we will not treat (your chief) unless you pay us for it.\" So they agreed to pay them a flock of sheep. One of them (the Prophet's companions) started reciting Surat-al-Fatiha and gathering his saliva and spitting it (at the snake-bite). The patient got cured and his people presented the sheep to them, but they said, \"We will not take it unless we ask the Prophet (whether it is lawful).\" When they asked him, he smiled and said, \"How do you know that Surat-al-Fatiha is a Ruqya? Take it (flock of sheep) and assign a share for me.\"'",
            "bn": "সাহাবীরা বললেন, তোমরা আমাদের মেহমানদারি করোনি, তাই আমাদের জন্য পারিশ্রমিক ঠিক না করলে আমরা কিছু করব না। তারা তখন একপাল বকরি দিতে রাজি হলো। একজন সাহাবী উম্মুল কুরআন, অর্থাৎ সূরা ফাতিহা পড়তে লাগলেন, মুখে থুথু জমিয়ে দংশনের জায়গায় ছিটাতে লাগলেন। লোকটি সেরে উঠল। গোত্রের লোকেরা বকরি নিয়ে এল। কিন্তু সাহাবীরা বললেন, নবী ﷺ-কে জিজ্ঞেস না করে আমরা এগুলো নেব না। জিজ্ঞেস করলে তিনি হাসলেন এবং বললেন: তুমি কী করে জানলে যে এটা রুকইয়া? এগুলো নাও, আর আমার জন্যও একটা ভাগ রেখো।"
          },
          {
            "en": "Al-Bukhari placed it in his Sahih, and that inclusion is the grading this article reports. Al-Qurtubi's own text gives the story in ad-Daraqutni's wording, with further details: a party of thirty riders, Abu Sa'id himself as the reciter, al-hamdu lillahi rabbi-l-'alamin recited seven times, and thirty sheep. Ma'arif al-Qur'an also says the Fatiha was recited seven times, and adds that, by other reports, the Prophet ﷺ himself would recite from the Qur'an and blow his breath over the sick. Those who include bodies cite these reports on this verse; the heart-only commentators do not.",
            "bn": "বুখারী হাদীসটি তাঁর সহীহ গ্রন্থে রেখেছেন। সহীহ গ্রন্থে স্থান পাওয়াটাই এ লেখায় উল্লিখিত মান। কুরতুবীর নিজের পাঠে ঘটনাটি এসেছে দারাকুতনীর ভাষ্যে। সেখানে আরও কিছু খুঁটিনাটি আছে: দলটি ছিল ত্রিশজন অশ্বারোহীর, পড়েছিলেন আবু সাঈদ (রাঃ) নিজে, আলহামদু লিল্লাহি রাব্বিল আলামীন পড়েছিলেন ৭ বার, আর পারিশ্রমিক ছিল ত্রিশটি বকরি। মাআরিফুল কুরআনও বলে, ফাতিহা পড়া হয়েছিল ৭ বার। সঙ্গে যোগ করে, অন্য বর্ণনা অনুযায়ী নবী ﷺ নিজেও কুরআন থেকে পড়ে অসুস্থের গায়ে ফুঁ দিতেন। যাঁরা শরীরের আরোগ্যকেও ধরেন, তাঁরা এ আয়াতে এসব বর্ণনা আনেন। যাঁরা কেবল অন্তরের কথা বলেন, তাঁরা আনেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Scholars Drew Lines",
          "bn": "আলেমরা যেখানে সীমা টেনেছেন"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a report from Ibn Mas'ud (RA) that the Prophet ﷺ disliked ruqa except with the mu'awwidhat, and answers it with at-Tabari's words. Such a hadith, at-Tabari says, cannot serve as proof in religion, since among its transmitters is one who is unknown; and were it sound, it would be either an error or abrogated, because of the Prophet's question about the Fatiha: what told you it was a ruqya? If ruqya with the two mu'awwidhas is allowed, then ruqya with the rest of the Qur'an is equally allowed, since all of it is Qur'an.",
            "bn": "কুরতুবী ইবন মাসঊদ (রাঃ) থেকে একটি বর্ণনা আনেন যে নবী ﷺ মুআওয়িযাত ছাড়া অন্য ঝাড়ফুঁক অপছন্দ করতেন। এর জবাব তিনি দেন তাবারীর ভাষায়। তাবারী বলেন, এমন হাদীস দ্বীনের ব্যাপারে দলিল হতে পারে না, কারণ এর বর্ণনাকারীদের মধ্যে অপরিচিত লোক আছে। আর যদি সহীহও হতো, তবে হয় তা ভুল, নয়তো রহিত। কারণ ফাতিহা সম্পর্কে নবী ﷺ নিজেই জিজ্ঞেস করেছিলেন: তুমি কী করে জানলে এটা রুকইয়া? মুআওয়িযাতাইন, অর্থাৎ ওই দুই সূরা দিয়ে রুকইয়া জায়েয হলে বাকি কুরআন দিয়েও তেমনি জায়েয, কারণ পুরোটাই কুরআন।"
          },
          {
            "en": "He then reports a sharper dispute over nushra: writing God's names or verses, washing them off in water, then wiping the sick person with it or giving it to drink. Sa'id ibn al-Musayyib permitted it; al-Hasan and Ibrahim an-Nakha'i forbade it. Against it stands a report from Jabir, which reads in Abu Dawud (3868): 'The Messenger of Allah (ﷺ) was asked about a charm for one who is possessed (nashrah). He replied: It pertains to the work of the devil.' Abu Dawud adds no grading. Al-Qurtubi relays Ibn 'Abd al-Barr's verdict that such reports are soft, and concludes that nushra may only be from the Book of God.",
            "bn": "এরপর তিনি নুশরা নিয়ে আরও তীব্র একটি মতভেদের কথা বলেন। নুশরা হলো আল্লাহর নাম বা কুরআনের আয়াত লিখে পানিতে ধুয়ে ফেলা, তারপর সেই পানি রোগীর গায়ে মুছে দেওয়া বা তাকে পান করানো। সাঈদ ইবনুল মুসাইয়িব একে জায়েয বলেছেন, হাসান ও ইবরাহীম নাখঈ নিষেধ করেছেন। বিপক্ষে আছে জাবির (রাঃ)-এর একটি বর্ণনা, আবু দাউদে (৩৮৬৮) যা এরকম: রাসূলুল্লাহ ﷺ-কে নুশরা সম্পর্কে জিজ্ঞেস করা হলো। তিনি বললেন, এটা শয়তানের কাজের অন্তর্ভুক্ত। আবু দাউদ এর কোনো মান উল্লেখ করেননি। কুরতুবী ইবন আবদিল বারের রায় জানান যে এসব বর্ণনা দুর্বল। আর শেষে নিজের সিদ্ধান্ত দেন: নুশরা কেবল আল্লাহর কিতাব থেকেই হতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Mercy Beside the Cure",
          "bn": "আরোগ্যের পাশে রহমত"
        },
        "p": [
          {
            "en": "The second word is rahma, mercy. At-Tabari explains why it belongs to the believers and not to those who deny it: they act on the obligations God set in it, hold lawful what it makes lawful and unlawful what it forbids, and so He admits them to Paradise and saves them from His punishment. Ibn Kathir calls it a mercy in which faith, wisdom, the seeking of good and the desire for it come about. As-Sa'di finds the mercy in the means the Qur'an urges: whoever acts on them wins mercy and lasting happiness, with reward now and later.",
            "bn": "দ্বিতীয় শব্দটি রহমত। তাবারী বুঝিয়ে দেন, কেন এ রহমত মু'মিনদের, অস্বীকারকারীদের নয়। তারা কুরআনে আল্লাহর দেওয়া ফরজগুলো পালন করে, যা হালাল তাকে হালাল আর যা হারাম তাকে হারাম মানে। ফলে আল্লাহ তাদের জান্নাতে দেন এবং আযাব থেকে বাঁচান। ইবন কাসীর বলেন, এ এমন রহমত যার ভেতরে ঈমান, হিকমত, কল্যাণের সন্ধান আর তার প্রতি আগ্রহ জন্ম নেয়। সা'দী রহমত দেখেন সেই উপায়গুলোর মধ্যে যেগুলোর দিকে কুরআন উৎসাহ দেয়। বান্দা সেগুলো করলে রহমত আর চিরস্থায়ী সৌভাগ্য পায়, সঙ্গে দুনিয়া ও আখিরাতের সওয়াব।"
          },
          {
            "en": "Al-Qurtubi gives the mercy a list of its own: the relief of distress, the cleansing of faults and the expiation of sins, together with the reward God attaches to recitation. For the reward he cites at-Tirmidhi's report from Ibn Mas'ud, which reads in at-Tirmidhi (2910): '[Whoever recites a letter] from Allah's Book, then he receives the reward from it, and the reward of ten the like of it. I do not say that Alif Lam Mim is a letter, but Alif is a letter, Lam is a letter and Mim is a letter.' At-Tirmidhi grades it hasan sahih gharib by this route.",
            "bn": "কুরতুবী রহমতের আলাদা একটি তালিকা দেন: দুশ্চিন্তা থেকে মুক্তি, দোষত্রুটি থেকে পবিত্রতা, গুনাহের কাফফারা, আর সেই সঙ্গে তিলাওয়াতের সওয়াব। সওয়াবের পক্ষে তিনি ইবন মাসঊদ (রাঃ) থেকে তিরমিযীর বর্ণনা আনেন। তিরমিযীতে (২৯১০) তা এরকম: যে আল্লাহর কিতাবের একটি হরফ পড়ে, সে তার বিনিময়ে একটি নেকি পায়, আর প্রতিটি নেকি দশটি নেকির সমান। আমি বলি না আলিফ-লাম-মীম একটি হরফ। বরং আলিফ একটি হরফ, লাম একটি হরফ, মীম একটি হরফ। তিরমিযী এ সূত্রে হাদীসটিকে হাসান সহীহ গরীব বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Loss Added to Loss",
          "bn": "ক্ষতির উপর ক্ষতি"
        },
        "p": [
          {
            "en": "Wa la yazidu-z-zalimina illa khasara. At-Tabari identifies the wrongdoers as those who disbelieve in it, and glosses khasar as destruction, ihlak. Whenever a command or a prohibition came down in it they rejected it, neither obeying nor refraining, so it added loss to the loss they were already in, and filth to their earlier filth. Ibn Kathir speaks of the disbeliever who wrongs himself by that denial: hearing the Qur'an only increases him in distance, denial and disbelief. The fault, he says, lies with the disbeliever, not with the Qur'an.",
            "bn": "ওয়া লা ইয়াযীদুয যালিমীনা ইল্লা খাসারা। তাবারী বলেন, এখানে যালিম তারা, যারা কুরআনকে অস্বীকার করে। আর খাসার মানে ধ্বংস, ইহলাক। কুরআনে যখনই কোনো আদেশ বা নিষেধ নাযিল হতো, তারা তা প্রত্যাখ্যান করত। আদেশও মানত না, নিষেধ থেকেও বিরত থাকত না। ফলে আগে থেকে যে ক্ষতিতে তারা ছিল, তার উপর আরও ক্ষতি যোগ হতো, আগের অপবিত্রতার উপর আরও অপবিত্রতা। ইবন কাসীর বলেন সেই কাফিরের কথা, যে অস্বীকার করে নিজের উপর যুলুম করে। কুরআন শুনলে তার কেবল দূরত্ব, মিথ্যারোপ আর কুফরই বাড়ে। তাঁর ভাষায়, দোষ কাফিরের, কুরআনের নয়।"
          },
          {
            "en": "Ibn Kathir supports this with 41:44, which al-Qurtubi also names as the verse's counterpart: for those who believe it is guidance and healing, and for those who do not believe there is heaviness in their ears, and it is blindness for them. He adds 9:124 and 9:125, where a surah increases the believers in faith and adds filth to the filth of those with disease in their hearts. As-Sa'di counts as wrongdoers those who do not affirm it or do not act on it, since by it the proof stands against them.",
            "bn": "ইবন কাসীর এর পক্ষে আনেন ৪১:৪৪, কুরতুবীও যাকে এ আয়াতের সমতুল্য বলেছেন: যারা ঈমান এনেছে তাদের জন্য এটি হিদায়াত ও শিফা, আর যারা ঈমান আনে না তাদের কানে আছে বধিরতা, আর তাদের জন্য এটি অন্ধত্ব। তিনি আরও আনেন ৯:১২৪ ও ৯:১২৫। সেখানে একটি সূরা মু'মিনদের ঈমান বাড়ায়, আর যাদের অন্তরে রোগ, তাদের অপবিত্রতার উপর অপবিত্রতা বাড়ায়। সা'দী যালিম বলেন তাদের, যারা কুরআনকে সত্য বলে মানে না, অথবা মানলেও সে অনুযায়ী আমল করে না। কারণ কুরআন দিয়েই তাদের বিরুদ্ধে দলিল প্রতিষ্ঠিত হয়।"
          },
          {
            "en": "This needs saying plainly: the verse describes what the text describes, those who met the revelation with denial, and it licenses nothing against any living person or community. Its measure is turned on the listener. Qatada, as at-Tabari and Ibn Kathir report, said that the believer who hears it benefits, memorises it and takes it in, while the wrongdoer does none of these. Al-Baghawi and al-Qurtubi give his other saying: no one sits with this Qur'an but rises from it with an increase or a decrease.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি কেবল তা-ই বর্ণনা করে যা পাঠে আছে, অর্থাৎ যারা ওহিকে অস্বীকার দিয়ে গ্রহণ করেছিল তাদের কথা। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। এর মাপকাঠি ঘুরে আসে শ্রোতার দিকেই। তাবারী ও ইবন কাসীর কাতাদার কথা বর্ণনা করেন: মু'মিন কুরআন শুনলে উপকৃত হয়, মুখস্থ করে, অন্তরে ধারণ করে। যালিম এর কোনোটাই করে না। বাগাভী ও কুরতুবী কাতাদার আরেকটি কথা আনেন: যে-ই এ কুরআনের সঙ্গে বসে, সে ওঠে হয় কিছু বাড়িয়ে, নয়তো কিছু কমিয়ে।"
          }
        ]
      }
    ]
  },
  "17:85": {
    "sections": [
      {
        "h": {
          "en": "A Question in Fourteen Words",
          "bn": "চৌদ্দ শব্দে এক প্রশ্নোত্তর"
        },
        "p": [
          {
            "en": "Wa yas'alunaka 'ani r-ruh: and they ask you about the ruh. Say: the ruh is min amri rabbi, of my Lord's amr, and you have not been given of knowledge except a little. The verse is fourteen Arabic words. It sits between a verse about the Qur'an itself, sent down as healing and mercy for the believers (17:82), and a pair about what was revealed and could, if Allah willed, be taken back (17:86 and 17:87).",
            "bn": "ওয়া ইয়াসআলূনাকা আনির রূহ: তারা তোমাকে রূহ সম্পর্কে জিজ্ঞেস করে। বল, রূহ মিন আমরি রব্বী, আমার রবের আমরের অন্তর্ভুক্ত। আর তোমাদের জ্ঞান দেওয়া হয়েছে সামান্যই। আরবিতে আয়াতটি চৌদ্দ শব্দের। এর আগে আছে কুরআন নিয়েই এক আয়াত, যা মু'মিনদের জন্য আরোগ্য ও রহমত হয়ে নাযিল হয় (১৭:৮২)। পরে আছে দুটি আয়াত, আল্লাহ চাইলে যে ওয়াহী দেওয়া হয়েছে তা ফিরিয়ে নিতে পারতেন (১৭:৮৬ ও ১৭:৮৭)।"
          },
          {
            "en": "Ma'arif al-Qur'an takes up why a question about the ruh should stand among verses about the Book. Some early commentators, it notes, read ruh here as revelation, the Qur'an, or Jibril who brought it, because the Qur'an is mentioned on both sides. Its own answer is different. The earlier verses had already recorded hostile questions put to test the Prophet's ﷺ claim to be Allah's messenger, and this question is one more link in that chain, so the passage stays coherent. Who asked it, and where, is a harder matter.",
            "bn": "রূহ নিয়ে একটি প্রশ্ন কিতাব-সংক্রান্ত আয়াতগুলোর মাঝখানে কেন, মাআরিফুল কুরআন সে প্রশ্ন তোলে। সে জানায়, পূর্ববর্তী কয়েকজন তাফসীরকার এখানে রূহ বলতে ওয়াহী, কুরআন বা কুরআন বহনকারী জিবরীল (আঃ)-কে বুঝেছেন, কারণ আগে-পরে দুই দিকেই কুরআনের কথা। মাআরিফের নিজের জবাব অন্য। আগের আয়াতগুলোতেই এমন বৈরী প্রশ্নের কথা এসেছে, যেগুলো করা হয়েছিল নবী ﷺ-এর রিসালাতের দাবি যাচাই করতে। এ প্রশ্ন সেই শিকলেরই আরেকটি কড়া। তাই প্রসঙ্গ ছিন্ন হয়নি। কে প্রশ্নটা করেছিল আর কোথায়, সেটা আরও জটিল বিষয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Leaning on a Palm-Stalk",
          "bn": "খেজুরের ডালে ভর দিয়ে"
        },
        "p": [
          {
            "en": "In al-Bukhari (4721), Ibn Mas'ud said: \"While I was with the Prophet ﷺ in a field, and he was leaning on a palm-stalk, the Jews passed by. Some said to others, Ask him about the ruh. One said, What urges you to it? Some said, He may meet you with something you dislike. They said, Ask him. So they asked him about the ruh. The Prophet ﷺ held back and gave them no reply, and I knew that revelation was coming to him, so I stayed where I stood. When the revelation had come down, he said: And they ask you about the ruh,\" to the end of the verse.",
            "bn": "বুখারীর বর্ণনায় (৪৭২১) ইবন মাসউদ (রাঃ) বলেন: \"আমি নবী ﷺ-এর সঙ্গে একটি ক্ষেতে ছিলাম। তিনি খেজুরের একটা ডালে ভর দিয়ে ছিলেন। এমন সময় ইহুদিরা পাশ দিয়ে যাচ্ছিল। তাদের কেউ কেউ অন্যদের বলল, তাঁকে রূহ সম্পর্কে জিজ্ঞেস কর। একজন বলল, এতে তোমাদের কী দরকার? কেউ কেউ বলল, তিনি হয়তো তোমাদের এমন কিছু শোনাবেন যা তোমাদের অপছন্দ। তারা বলল, জিজ্ঞেস কর। তারা তাঁকে রূহ সম্পর্কে জিজ্ঞেস করল। নবী ﷺ থেমে রইলেন, তাদের কোনো জবাব দিলেন না। আমি বুঝলাম, তাঁর উপর ওয়াহী আসছে। তাই আমি নিজের জায়গায় দাঁড়িয়ে রইলাম। ওয়াহী নাযিল হয়ে গেলে তিনি বললেন: আর তারা তোমাকে রূহ সম্পর্কে জিজ্ঞেস করে,\" আয়াতের শেষ পর্যন্ত।"
          },
          {
            "en": "Muslim has the same report (2794), and al-Qurtubi notes two points in its wording: the Prophet ﷺ was silenced (fa-uskita), and the verse reads wa ma utu, and they have not been given. At-Tirmidhi's version (3141) places the field in Madina and says he stood a while and raised his head toward the sky until the revelation had passed; at-Tirmidhi grades it hasan sahih.",
            "bn": "মুসলিমেও একই বর্ণনা আছে (২৭৯৪)। কুরতুবী তার শব্দে দুটি বিষয় লক্ষ করেন। সেখানে আছে, নবী ﷺ-কে নীরব করে দেওয়া হলো (ফা-উসকিতা), আর আয়াতের পাঠ সেখানে ওয়া মা উতূ, অর্থাৎ তাদের দেওয়া হয়নি। তিরমিযীর বর্ণনায় (৩১৪১) ক্ষেতটি মদীনায়। সেখানে আছে, তিনি কিছুক্ষণ দাঁড়িয়ে রইলেন, আকাশের দিকে মাথা তুললেন, যতক্ষণ না ওয়াহী শেষ হলো। তিরমিযী একে হাসান সহীহ বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Madina, or Makka Before It?",
          "bn": "মদীনা, নাকি তার আগে মক্কা?"
        },
        "p": [
          {
            "en": "At-Tirmidhi (3140) has Ibn 'Abbas placing it in Makka: \"Quraysh said to the Jews: Give us something we can ask this man about. He said: Ask him about the ruh. So they asked him about the ruh, and Allah sent down: And they ask you about the ruh ... except a little. They said: We have been given much knowledge, the Torah, and whoever is given the Torah has been given much good. Then was sent down: Say: if the sea were ink for the words of my Lord, the sea would run out,\" to the end of the verse (18:109).",
            "bn": "তিরমিযীর (৩১৪০) বর্ণনায় ইবন আব্বাস (রাঃ) ঘটনাটি মক্কায় রাখেন: \"কুরাইশ ইহুদিদের বলল, আমাদের এমন কিছু দাও, যা নিয়ে আমরা এ লোকটিকে প্রশ্ন করতে পারি। সে বলল, তাঁকে রূহ সম্পর্কে জিজ্ঞেস কর। তারা তাঁকে রূহ সম্পর্কে জিজ্ঞেস করল। তখন আল্লাহ নাযিল করলেন: আর তারা তোমাকে রূহ সম্পর্কে জিজ্ঞেস করে ... সামান্যই। তারা বলল, আমাদের তো অনেক জ্ঞান দেওয়া হয়েছে, তাওরাত। আর যাকে তাওরাত দেওয়া হয়েছে, তাকে অনেক কল্যাণ দেওয়া হয়েছে। তখন নাযিল হলো: বল, আমার রবের কথা লেখার জন্য সমুদ্র যদি কালি হয়, তবে সমুদ্র শেষ হয়ে যাবে,\" আয়াতের শেষ পর্যন্ত (১৮:১০৯)।"
          },
          {
            "en": "At-Tirmidhi grades this report hasan sahih gharib by this route. Ibn Kathir sets the two side by side. Ibn Mas'ud's account, he says, would seem at first sight to make the verse Madinan, revealed when the Jews asked in Madina, although the whole surah is Makkan. He offers two answers: it may have been sent down to him in Madina a second time, as it had been in Makka before; or revelation came telling him to answer them with the verse already revealed. Ibn 'Abbas's report, which he cites from Ahmad, he takes as pointing to Makka.",
            "bn": "তিরমিযী এ বর্ণনাকে এই সূত্রে হাসান সহীহ গারীব বলেছেন। ইবন কাসীর দুটি বর্ণনা পাশাপাশি রাখেন। তিনি বলেন, ইবন মাসউদ (রাঃ)-এর বর্ণনা প্রথম দেখায় মনে হয় আয়াতটি মাদানী, মদীনায় ইহুদিদের প্রশ্নের সময় নাযিল। অথচ গোটা সূরাটি মাক্কী। তিনি দুটি জবাব দেন। হতে পারে মক্কায় আগে নাযিল হওয়ার পর মদীনায় তা দ্বিতীয়বার নাযিল হয়েছিল। অথবা ওয়াহী এসে তাঁকে জানিয়েছিল, আগে নাযিল হওয়া আয়াত দিয়েই তাদের জবাব দিন। ইবন আব্বাস (রাঃ)-এর বর্ণনা তিনি আহমাদ থেকে উদ্ধৃত করেন, মক্কায় নাযিলের পক্ষে প্রমাণ হিসেবে।"
          },
          {
            "en": "Ma'arif al-Qur'an keeps the question open from the other side. It reports that Tafsir Mazhari prefers Ibn Mas'ud's account and so calls the verse Madinan, for two reasons: the report is in both Sahihs and stronger, and Ibn Mas'ud was present, while Ibn 'Abbas, too young at the time, would have heard it from someone. Al-Baghawi relays, as narrated from Ibn 'Abbas and without a chain, a longer Makkan story in which Quraysh send to the Jews of Madina and are given three questions, the ruh among them.",
            "bn": "মাআরিফুল কুরআন অন্য দিক থেকে প্রশ্নটা খোলা রাখে। সে জানায়, তাফসীরে মাযহারী ইবন মাসউদ (রাঃ)-এর বর্ণনাকে অগ্রাধিকার দিয়ে আয়াতটিকে মাদানী বলেছে, দুই কারণে। এক, বর্ণনাটি বুখারী ও মুসলিম দুই সহীহতেই আছে, তাই অধিক শক্তিশালী। দুই, ইবন মাসউদ (রাঃ) নিজে ঘটনাস্থলে ছিলেন। আর ইবন আব্বাস (রাঃ) তখন ছোট, কারও কাছ থেকে শুনে থাকবেন। বাগাভী ইবন আব্বাস (রাঃ) থেকে বর্ণিত বলে, সনদ ছাড়া, মক্কার এক দীর্ঘ কাহিনি আনেন। কুরাইশ মদীনার ইহুদিদের কাছে লোক পাঠায়, আর ইহুদিরা তিনটি প্রশ্ন শিখিয়ে দেয়, যার একটি রূহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Soul, Angel or Book?",
          "bn": "প্রাণ, ফেরেশতা, নাকি কিতাব?"
        },
        "p": [
          {
            "en": "What ruh means here is itself disputed. Al-Qurtubi says most of the people of interpretation held that they asked about the ruh by which the body lives, and that those given to reasoning among them took the question to be how it moves in the body and joins with it, which only Allah knows. Al-Baghawi calls the ruh set in creatures, by which a person lives, the more correct view. Ibn Kathir lists the spirits of the children of Adam first, citing al-'Awfi from Ibn 'Abbas: the Jews asked how the spirit in the body is punished. Ma'arif al-Qur'an calls this the majority view.",
            "bn": "এখানে রূহ বলতে কী বোঝানো হয়েছে, সেটাই মতভেদের বিষয়। কুরতুবী বলেন, অধিকাংশ তাফসীরকারের মতে তারা জিজ্ঞেস করেছিল সেই রূহ সম্পর্কে, যার দ্বারা দেহ জীবিত থাকে। তাঁদের মধ্যে যুক্তিবিচারে অভ্যস্তরা বলেছেন, প্রশ্ন ছিল দেহে রূহ কীভাবে চলে, কীভাবে দেহের সঙ্গে মেশে। আর এ কথা আল্লাহ ছাড়া কেউ জানে না। বাগাভীর মতে অধিক সঠিক কথা হলো, এটি সৃষ্টির ভেতরে রাখা সেই রূহ, যার দ্বারা মানুষ বেঁচে থাকে। ইবন কাসীর প্রথমে আদমসন্তানের রূহের মতটি আনেন। প্রমাণ হিসেবে আওফীর সূত্রে ইবন আব্বাস (রাঃ)-এর কথা: ইহুদিরা জানতে চেয়েছিল, দেহের ভেতরের রূহকে কীভাবে শাস্তি দেওয়া হয়। মাআরিফুল কুরআন এটিকেই অধিকাংশের মত বলে।"
          },
          {
            "en": "Others named an angel. At-Tabari gives Qatada: it is Jibril, and Qatada adds that Ibn 'Abbas used to keep this quiet; al-Baghawi has the Jibril view from Ibn 'Abbas, al-Hasan and Qatada. At-Tabari also has 'Ali ibn Abi Talha from Ibn 'Abbas: the ruh is an angel, a view Ibn Kathir describes as a great angel the size of all creation. A report from 'Ali gives that angel seventy thousand faces. Its chain in at-Tabari has an unnamed link; Ibn Kathir calls it a strange and wondrous report, and al-Qurtubi cites Ibn 'Atiyya doubting it is sound from 'Ali.",
            "bn": "কেউ কেউ বলেছেন, এখানে রূহ একজন ফেরেশতা। তাবারী কাতাদার কথা আনেন: ইনি জিবরীল (আঃ)। কাতাদা আরও বলেন, ইবন আব্বাস (রাঃ) এ কথা প্রকাশ করতেন না। বাগাভী জিবরীলের মতটি আনেন ইবন আব্বাস (রাঃ), হাসান ও কাতাদা থেকে। তাবারী আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ)-এর কথাও আনেন: রূহ একজন ফেরেশতা। ইবন কাসীর এ মতকে বর্ণনা করেন এভাবে: সমগ্র সৃষ্টির সমান বিশাল এক ফেরেশতা। আলী (রাঃ)-এর নামে এক বর্ণনায় সেই ফেরেশতার সত্তর হাজার মুখ। তাবারীতে এর সনদে এক অজ্ঞাতনামা বর্ণনাকারী আছেন। ইবন কাসীর একে অদ্ভুত ও বিস্ময়কর বর্ণনা বলেছেন। কুরতুবী ইবন আতিয়্যার কথা আনেন, তিনি মনে করেন না যে এটি আলী (রাঃ) থেকে সহীহভাবে প্রমাণিত।"
          },
          {
            "en": "Still others are listed. Al-Baghawi gives Mujahid: a creation in the form of humans, with hands, feet and heads, neither angels nor people, who eat food; al-Qurtubi has a similar line from Abu Salih. Both al-Qurtubi and al-Baghawi also record, without names, that the ruh here is the Qur'an, or 'Isa (AS). Al-Baghawi lists attempts to define it, as blood, breath or a subtle body, and sets them aside: the most fitting position is to leave its knowledge to Allah. At-Tabari names the Jibril and angel views and does not choose here, saying he explained ruh elsewhere in his book.",
            "bn": "আরও কিছু মত আছে। বাগাভী মুজাহিদের কথা আনেন: এরা মানুষের আকৃতির এক সৃষ্টি, তাদের হাত, পা ও মাথা আছে, তারা খাবার খায়, তবে না ফেরেশতা, না মানুষ। কুরতুবী আবূ সালিহ থেকে প্রায় একই কথা আনেন। কুরতুবী ও বাগাভী দুজনেই কারও নাম ছাড়া আরও দুটি মত উল্লেখ করেন: এখানে রূহ মানে কুরআন, অথবা ঈসা (আঃ)। এরপর বাগাভী জীবন্ত রূহের সংজ্ঞা দেওয়ার কয়েকটি চেষ্টার কথা বলেন। কেউ বলেছেন রক্ত, কেউ শ্বাস, কেউ সূক্ষ্ম দেহ। তিনি এগুলো সরিয়ে রাখেন। তাঁর মতে সবচেয়ে উপযুক্ত অবস্থান হলো, এর জ্ঞান আল্লাহর উপর ছেড়ে দেওয়া। তাবারী জিবরীল ও ফেরেশতার মত দুটি উল্লেখ করেন, এখানে কোনোটিকে বেছে নেন না। তিনি বলেন, রূহের অর্থ তিনি তাঁর গ্রন্থের অন্য জায়গায় ব্যাখ্যা করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Kept in His Knowledge",
          "bn": "যে জ্ঞান তিনি নিজের কাছে রেখেছেন"
        },
        "p": [
          {
            "en": "Then min amri rabbi. At-Tabari reads it as of the matter Allah knows apart from you: you do not know it, and He knows what it is. Ibn Kathir: of His affair, among the things He has kept the knowledge of to Himself. The Muyassar says the reality of the ruh and its states are among what Allah has kept to Himself. Al-Qurtubi holds that the sound position is to leave it unexplained: a great affair of Allah's, left without detail, so that a person knows for certain he cannot grasp the reality of his own self, while knowing it exists.",
            "bn": "এরপর মিন আমরি রব্বী। তাবারীর ব্যাখ্যা: এটি সেই বিষয়ের অন্তর্ভুক্ত, যা আল্লাহ জানেন, তোমরা নও। তোমরা তা জানো না, তিনিই জানেন সেটা কী। ইবন কাসীর বলেন: তাঁর ব্যাপার, যার জ্ঞান তিনি তোমাদের বাদ দিয়ে নিজের কাছে রেখেছেন। মুয়াসসার বলে, রূহের প্রকৃত স্বরূপ ও তার অবস্থা সেসব বিষয়ের মধ্যে, যার জ্ঞান আল্লাহ নিজের জন্য রেখেছেন। কুরতুবীর মতে সঠিক হলো বিষয়টিকে অব্যাখ্যাত রাখা। এটি আল্লাহর এক মহান ব্যাপার, যার খুঁটিনাটি তিনি খুলে বলেননি। উদ্দেশ্য, মানুষ নিশ্চিতভাবে জানুক যে নিজের অস্তিত্ব জেনেও সে নিজের স্বরূপ বুঝতে অক্ষম।"
          },
          {
            "en": "Al-Qurtubi draws the conclusion himself: if a person is this way with knowing his own self, he is all the more unable to grasp the reality of the Real, and the wisdom is that reason, unable to know a created thing right beside it, is shown to be still less able to know its Creator. As-Sa'di reads amr differently: the ruh is among His creations, which He commanded to be, and they were. Ma'arif al-Qur'an, from Tafsir Mazhari, takes the same line further: it is not made from matter and procreation like ordinary things, but directly by the command kun, be.",
            "bn": "কুরতুবী নিজেই উপসংহার টানেন। নিজের সত্তা চেনার বেলায় মানুষ যদি এমন হয়, তবে মহাসত্য আল্লাহর স্বরূপ বোঝায় সে আরও বেশি অক্ষম। এর হিকমত হলো, পাশে থাকা এক সৃষ্টিকেই যে বুদ্ধি চিনতে পারে না, সে তার স্রষ্টাকে চিনতে আরও বেশি অক্ষম, এটা দেখিয়ে দেওয়া। সা'দী আমর শব্দটি অন্যভাবে পড়েন। তাঁর মতে রূহ আল্লাহর সৃষ্টির অন্তর্ভুক্ত, যাকে তিনি হতে আদেশ করেছেন, আর তা হয়ে গেছে। মাআরিফুল কুরআন তাফসীরে মাযহারী থেকে কথাটা আরেকটু এগিয়ে নেয়। সাধারণ জিনিসের মতো রূহ পদার্থ বা প্রজনন থেকে তৈরি নয়। সরাসরি কুন, হও, এই আদেশে তা সৃষ্ট।"
          },
          {
            "en": "Was it known to anyone? Al-Baghawi cites 'Abdullah ibn Burayda: Allah did not disclose the ruh to an angel brought near or a prophet sent. He also records, under it is said, that the Prophet ﷺ knew what the ruh is but told no one, and judges the first view more correct, because Allah kept its knowledge to Himself. Ma'arif al-Qur'an takes the other side: the verse neither denies nor affirms such knowledge, and if a prophet were given it by revelation, that would not contradict the verse. Ibn Kathir reports as-Suhayli reading amr as His shari'a, and says that path is open to question.",
            "bn": "কেউ কি এটা জানতেন? বাগাভী আবদুল্লাহ ইবন বুরাইদার কথা আনেন: আল্লাহ রূহের বিষয়ে কোনো নৈকট্যপ্রাপ্ত ফেরেশতাকে বা কোনো প্রেরিত নবীকে অবহিত করেননি। তিনি 'বলা হয়' বলে আরেকটি মতও আনেন: নবী ﷺ রূহের স্বরূপ জানতেন, কিন্তু কাউকে বলেননি। বাগাভী প্রথম মতটিকে অধিক সঠিক বলেন, কারণ আল্লাহ এর জ্ঞান নিজের কাছে রেখেছেন। মাআরিফুল কুরআন অন্য দিকে দাঁড়ায়। তার মতে আয়াত এমন জ্ঞানকে না অস্বীকার করে, না সাব্যস্ত করে। কোনো নবীকে ওয়াহীর মাধ্যমে তা জানানো হলে আয়াতের সঙ্গে বিরোধ হয় না। ইবন কাসীর জানান, সুহাইলী আমর বলতে আল্লাহর শরীয়ত বুঝেছেন। ইবন কাসীরের মন্তব্য, এ পথ প্রশ্নসাপেক্ষ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Little, Said to Whom?",
          "bn": "সামান্য জ্ঞান, কাদের উদ্দেশে?"
        },
        "p": [
          {
            "en": "Wa ma utitum mina l-'ilmi illa qalila: who is the you? At-Tabari reports two positions. Some said it meant the questioners and all other people with them, because when Arabs join an absent party to the person addressed, they phrase the whole as address; Ibn Jurayj glossed it: O Muhammad, and all people. Others said it meant the questioners alone, and Qatada said: meaning the Jews. At-Tabari's own choice is that the words address those addressed but mean all creation, because the knowledge of everyone besides Allah, however much, is little within Allah's knowledge.",
            "bn": "ওয়া মা উতীতুম মিনাল ইলমি ইল্লা কালীলা: এখানে তোমাদের বলতে কারা? তাবারী দুটি মত আনেন। কেউ বলেছেন, প্রশ্নকারীরা এবং তাদের সঙ্গে বাকি সব মানুষ। কারণ আরবরা যখন উপস্থিত শ্রোতার সঙ্গে অনুপস্থিত কাউকে জুড়ে দেয়, তখন পুরো কথাটাই সম্বোধনের রূপে বলে। ইবন জুরাইজের ব্যাখ্যা: হে মুহাম্মাদ, এবং সব মানুষ। অন্যরা বলেছেন, শুধু প্রশ্নকারীরা। কাতাদা বলেন: অর্থাৎ ইহুদিরা। তাবারীর নিজের পছন্দ হলো, কথাটা যাদের সম্বোধন করা হয়েছে তাদের উদ্দেশেই, তবে উদ্দেশ্য সমগ্র সৃষ্টি। কারণ আল্লাহ ছাড়া যে কারও জ্ঞান, যত বেশিই হোক, আল্লাহর জ্ঞানের তুলনায় সামান্য।"
          },
          {
            "en": "Al-Qurtubi counts three positions. A first group said the askers only. Others said the Jews as a whole, which matches Ibn Mas'ud's reading wa ma utu, and they have not been given, which he narrated from the Prophet ﷺ. A third group said the whole world, and al-Qurtubi calls this correct, resting on the majority reading utitum.",
            "bn": "কুরতুবী তিনটি মত গণনা করেন। একদল বলেছেন, শুধু প্রশ্নকারীরা। আরেক দল বলেছেন, সামগ্রিকভাবে ইহুদিরা। এর সঙ্গে মেলে ইবন মাসউদ (রাঃ)-এর পাঠ, ওয়া মা উতূ, অর্থাৎ তাদের দেওয়া হয়নি। এ পাঠ তিনি নবী ﷺ থেকে বর্ণনা করেছেন। তৃতীয় দল বলেছেন, সমগ্র জগৎ। কুরতুবী একেই সঠিক বলেন, আর এর ভিত্তি অধিকাংশের পাঠ উতীতুম।"
          },
          {
            "en": "That objection appears in the reports as well. At-Tabari gives 'Ikrima: the People of the Book said, you claim we were given only a little, when we were given the Torah, which is wisdom, and whoever is given wisdom has been given much good (2:269); then 31:27 came down, on trees as pens and seven seas of ink. 'Ikrima's gloss: the knowledge by which Allah saved you from the Fire is much and good, and within Allah's knowledge it is little. The Tirmidhi report above names 18:109 instead. The two keep their different verses.",
            "bn": "এ আপত্তির কথা বর্ণনাতেও আছে। তাবারী ইকরিমার কথা আনেন। আহলে কিতাব বলল, তুমি দাবি কর আমাদের সামান্যই দেওয়া হয়েছে, অথচ আমাদের দেওয়া হয়েছে তাওরাত, আর তা-ই হিকমত। আর যাকে হিকমত দেওয়া হয়, তাকে অনেক কল্যাণ দেওয়া হয় (২:২৬৯)। তখন ৩১:২৭ নাযিল হলো, গাছ কলম হলে আর সাতটি সমুদ্র কালি হলেও আল্লাহর কথা শেষ না হওয়ার আয়াত। ইকরিমার ব্যাখ্যা: যে জ্ঞান দিয়ে আল্লাহ তোমাদের জাহান্নাম থেকে বাঁচিয়েছেন, তা অনেক, উত্তম। আর আল্লাহর জ্ঞানের ভেতরে তা সামান্য। উপরের তিরমিযীর বর্ণনায় অবশ্য ১৮:১০৯ আয়াতের নাম আছে। দুটি বর্ণনায় দুটি ভিন্ন আয়াত, সেভাবেই থাক।"
          }
        ]
      },
      {
        "h": {
          "en": "A Report, Not a Verdict",
          "bn": "ঘটনার বর্ণনা, কারও বিরুদ্ধে রায় নয়"
        },
        "p": [
          {
            "en": "The Muyassar and as-Sa'di describe the asking as ta'annut, a question put to trap rather than to learn. Yet the reports themselves show the questioners divided, some urging the question and others saying leave him be. The verse records one question, put by particular people at a particular time, and the answer given. It describes what the text describes, and licenses nothing against any living person or community, Jews today included. And on the reading at-Tabari and al-Qurtubi prefer, the little in a little knowledge belongs to all creation, the reader of this page among them.",
            "bn": "মুয়াসসার ও সা'দী এ প্রশ্নকে তাআন্নুত বলেছেন, অর্থাৎ শেখার জন্য নয়, ফাঁদে ফেলার জন্য করা প্রশ্ন। অথচ বর্ণনাগুলোই দেখায়, প্রশ্নকারীরা নিজেরাও একমত ছিল না। কেউ প্রশ্ন করতে চাপ দিচ্ছিল, কেউ বলছিল তাঁকে ছেড়ে দাও। আয়াতটি নির্দিষ্ট সময়ে নির্দিষ্ট কিছু মানুষের করা একটি প্রশ্ন আর তার জবাবের কথা বলে। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। আজকের ইহুদিসহ কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আর তাবারী ও কুরতুবীর পছন্দের ব্যাখ্যায় সামান্য জ্ঞানের কথাটা গোটা সৃষ্টির, এ লেখার পাঠকও তার বাইরে নন।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Knowing Has to Stop",
          "bn": "যেখানে জানা থামে"
        },
        "p": [
          {
            "en": "As-Sa'di finds a rule of teaching in the reply. The verse checks the one who asks questions only to trap or to defeat, and leaves aside what matters, and it shows that when someone is asked about a thing when something else would serve the asker better, he may turn from answering and point him to what he needs and what will benefit him. Ma'arif al-Qur'an reports al-Jassas drawing a similar ruling: a scholar need not answer every question in every aspect, though a person who must act on a matter must be answered.",
            "bn": "সা'দী এ জবাবে শিক্ষাদানের একটি নীতি খুঁজে পান। আয়াতটি তাকে থামিয়ে দেয়, যে শুধু ফাঁদে ফেলতে বা হারাতে প্রশ্ন করে, আর জরুরি বিষয় বাদ রাখে। আয়াত আরও দেখায়, কাউকে যদি এমন বিষয়ে প্রশ্ন করা হয়, যার চেয়ে অন্য কিছু প্রশ্নকারীর জন্য বেশি উপকারী, তবে তিনি জবাব না দিয়ে তাকে প্রয়োজনীয় ও উপকারী বিষয়ের দিকে পথ দেখাতে পারেন। মাআরিফুল কুরআন জাসসাসের একই ধরনের একটি সিদ্ধান্ত উল্লেখ করে। আলেমের জন্য প্রতিটি প্রশ্নের প্রতিটি দিকের জবাব দেওয়া জরুরি নয়। তবে কাউকে যদি কোনো বিষয়ে আমল করতেই হয়, তাকে জবাব দিতে হবে।"
          },
          {
            "en": "Ibn Kathir adds an image he says will come in the story of Musa (AS) and al-Khadir, given by its sense and not attached to this verse: a sparrow dips its beak once into the sea, and al-Khadir says that his knowledge, Musa's and all creation's, beside Allah's knowledge is like what the bird took. The ruh is the nearest thing a person has, and its reality stays with Allah. What He did give is enough to act on, and 'Ikrima called it much when it saves from the Fire.",
            "bn": "ইবন কাসীর এখানে একটি দৃশ্য আনেন, যা তিনি বলেন মূসা (আঃ) ও খিযিরের কাহিনিতে আসবে। তিনি কথাটা এনেছেন মর্ম অনুযায়ী, আর তা এ আয়াতের সঙ্গে যুক্ত বর্ণনা নয়। একটি চড়ুই সমুদ্রে একবার ঠোঁট ডোবায়। খিযির বলেন, আমার জ্ঞান, তোমার জ্ঞান আর গোটা সৃষ্টির জ্ঞান আল্লাহর জ্ঞানের পাশে ততটুকু, যতটুকু পাখিটা তুলে নিল। রূহ মানুষের সবচেয়ে কাছের জিনিস, অথচ তার স্বরূপ আল্লাহর কাছেই থাকে। তিনি যা দিয়েছেন, আমলের জন্য তা যথেষ্ট। ইকরিমা বলেছেন, যে জ্ঞান জাহান্নাম থেকে বাঁচায়, তা অনেক।"
          }
        ]
      }
    ]
  },
  "17:90": {
    "sections": [
      {
        "h": {
          "en": "Until a Spring Breaks Open",
          "bn": "যতক্ষণ না ঝর্ণা প্রবাহিত হয়"
        },
        "p": [
          {
            "en": "Wa qalu lan nu'mina laka hatta tafjura lana mina al-ardi yanbu'a: and they said, we will never believe you until you make a spring gush for us from the ground. This verse opens a list that runs to 17:93. After the spring they demand a garden of palms and grapes with rivers driven through it, then the sky brought down on them in fragments, then Allah and the angels marched out before them, then a house of gold, and finally that the Prophet climb into the sky and bring back a book they can read. Six impossible conditions, laid down one after another as the price of belief.",
            "bn": "ওয়া কালূ লান নু'মিনা লাকা হাত্তা তাফজুরা লানা মিনাল আরদি ইয়ামবূআ: তারা বলল, যতক্ষণ না তুমি আমাদের জন্য যমীন ফুঁড়ে ঝর্ণা বের করবে, আমরা কক্ষনো তোমাকে বিশ্বাস করব না। এ আয়াত একটা তালিকার শুরু, যা চলে ১৭:৯৩ পর্যন্ত। ঝর্ণার পর তারা দাবি করে খেজুর ও আঙুরের বাগান যার ফাঁকে ফাঁকে বইবে নদী, তারপর আকাশ টুকরো হয়ে তাদের উপর পড়ুক, তারপর আল্লাহ ও ফেরেশতাদের তাদের সামনে এনে হাজির করা হোক, তারপর সোনার ঘর, শেষে নবী ﷺ আকাশে উঠে এমন এক কিতাব নামিয়ে আনুন যা তারা পড়তে পারবে। একের পর এক ছয়টি অসম্ভব শর্ত, ঈমানের দাম হিসেবে সাজিয়ে রাখা।"
          },
          {
            "en": "The hinge of the whole speech is one small word: lan, an emphatic never. They do not say we might believe, or we will consider it; they announce in advance that faith is withheld, and only then attach a condition to it. That order matters. A person genuinely searching asks for what would settle the question and then follows the answer. These speakers have settled the question first and are now naming a price they expect will never be paid. The demands only sound like sincere requests; read with the never in front, they are a refusal wearing the costume of an inquiry.",
            "bn": "গোটা বক্তব্যের আসল কব্জা একটি ছোট শব্দ: লান, জোরালো এক ‘কক্ষনো’। তারা বলে না আমরা হয়তো মানব, কিংবা ভেবে দেখব। তারা আগেই ঘোষণা দেয় যে ঈমান তারা দেবে না, তারপর তার গায়ে শর্ত জুড়ে দেয়। এই ক্রমটাই গুরুত্বপূর্ণ। সত্যিকারের অনুসন্ধানী মানুষ জানতে চায় কীসে প্রশ্নটা মিটবে, তারপর জবাব মেনে চলে। এরা প্রশ্নটা আগেই মিটিয়ে ফেলেছে, আর এখন এমন এক দাম হাঁকছে যা কখনো শোধ হবে না বলেই তারা ধরে নিয়েছে। দাবিগুলো শুনতে অনুরোধের মতো, কিন্তু সামনে ‘কক্ষনো’ বসিয়ে পড়লে বোঝা যায় এ হলো অনুসন্ধানের সাজে সাজানো এক অস্বীকার।"
          }
        ]
      },
      {
        "h": {
          "en": "What Yanbu' Actually Names",
          "bn": "ইয়ামবূ শব্দের অর্থ"
        },
        "p": [
          {
            "en": "At-Tabari explains yanbu' as a word built on the pattern yaf'ul from naba'a al-ma', said of water when it appears and gushes up. He records from Qatadah and Mujahid that it means 'uyun, springs, and that the demand was for such springs to be opened in their own town. As-Sa'di reads the request as flowing rivers, and the Muyassar places it plainly in the land of Makkah: a running spring gushing out of the ground. Al-Baghawi agrees the word points to springs and locates the demand in the earth of Makkah itself.",
            "bn": "তাবারী বলেন, ইয়ামবূ শব্দটি ‘নাবাআল মা’ থেকে ইয়াফউল ছাঁচে গড়া, যা বলা হয় পানি যখন বেরিয়ে এসে উপচে ওঠে। তিনি কাতাদা ও মুজাহিদ থেকে বর্ণনা করেন যে এর অর্থ উয়ূন, অর্থাৎ ঝর্ণা, আর দাবিটা ছিল তাদের নিজেদের শহরেই এমন ঝর্ণা খুলে দেওয়ার। সা'দী চাওয়াটাকে পড়েন বহমান নদী হিসেবে, আর মুয়াসসার সোজাসুজি মক্কার মাটিতেই বসায়: যমীন ফুঁড়ে বেরিয়ে আসা এক বহতা ঝর্ণা। বাগাভীও মানেন যে শব্দটি ঝর্ণার দিকেই ইঙ্গিত করে, আর দাবিটাকে রাখেন খোদ মক্কার জমিনে।"
          },
          {
            "en": "The commentators also weigh a difference in recitation. Al-Qurtubi notes that 'Asim, Hamzah and al-Kisa'i read the verb tafjura in its lighter form, and that Abu Hatim preferred this because yanbu' is a single spring, while the second verb in the next verse, tufajjira al-anhar, is read with the heavier form by agreement, since rivers are plural and the doubling signals abundance. At-Tabari favours the same split for the same reason, though he grants the heavier first reading is also sound. It is a small point, yet it shows the care the scholars brought even to how these hostile words were pronounced.",
            "bn": "তাফসীরকারেরা কিরাআতের একটি পার্থক্যও ওজন করেন। কুরতুবী উল্লেখ করেন, আসিম, হামযা ও কিসাঈ ‘তাফজুরা’ ক্রিয়াটি হালকা রূপে পড়েন, আর আবু হাতিম এটাই পছন্দ করেন কারণ ইয়ামবূ একটিমাত্র ঝর্ণা। পরের আয়াতের দ্বিতীয় ক্রিয়া ‘তুফাজ্জিরাল আনহার’ সবাই একমত হয়ে ভারী রূপে পড়েন, কারণ নদী বহুবচন আর দ্বিত্ব প্রাচুর্য বোঝায়। তাবারীও একই কারণে এই ভাগটাই বেছে নেন, যদিও তিনি মানেন প্রথমটির ভারী পাঠও শুদ্ধ। কথাটা ছোট, তবু দেখায় বিরুদ্ধপক্ষের এই কথাগুলোর উচ্চারণ পর্যন্ত আলিমরা কত যত্নে দেখেছেন।"
          },
          {
            "en": "So the object of the demand is not exotic. A spring is water rising from the ground, and rivers are water in motion. Even the reading that treats the single spring as standing for many, as Mujahid takes it, keeps the request inside the ordinary world of wells and channels the people of Makkah knew well. They are not asking for something no eye has seen. They are asking that the familiar arrive on command, at the Prophet's word, as a receipt for his claim. Naming the thing exactly helps, because the next section turns on how ordinary it really was.",
            "bn": "তাই দাবির বিষয়টা মোটেও অদ্ভুত কিছু নয়। ঝর্ণা মানে যমীন থেকে ওঠা পানি, আর নদী মানে চলমান পানি। এমনকি মুজাহিদের সেই পাঠ, যেখানে একটি ঝর্ণা বহু ঝর্ণার প্রতিনিধি, তাতেও চাওয়াটা থেকে যায় কূপ আর জলধারার সেই চেনা জগতে, যা মক্কাবাসীর ভালোই জানা। তারা এমন কিছু চাইছে না যা কোনো চোখ দেখেনি। তারা চাইছে চেনা জিনিসটাই হুকুমমতো হাজির হোক, নবীর ﷺ কথায়, তাঁর দাবির রসিদ হিসেবে। জিনিসটার নাম ঠিকঠাক বলা কাজে দেয়, কারণ পরের অংশটা দাঁড়িয়ে আছে এটা আসলে কতটা সাধারণ তার উপরেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking for the Denied Gift",
          "bn": "অস্বীকৃত নিয়ামতেরই দাবি"
        },
        "p": [
          {
            "en": "Here is the strange edge of the demand. Springs, palm gardens, grapes and rivers are exactly the blessings the Qur'an keeps holding up as God's signs, and exactly the blessings these people already enjoy without thanks. Earlier in this very surah the ground, the sky and the rain are named as favours over the children of Adam. To ask the Prophet to produce a spring, then, is to ask for a fresh copy of a gift already lying open in their fields. The miracle they crave is a smaller, staged version of the standing miracle they walk past every morning.",
            "bn": "দাবিটার অদ্ভুত ধারটা এখানেই। ঝর্ণা, খেজুরের বাগান, আঙুর আর নদী তো ঠিক সেই নিয়ামত, যেগুলোকে কুরআন বারবার আল্লাহর নিদর্শন হিসেবে তুলে ধরে, আর ঠিক সেই নিয়ামত, যা এই লোকেরা কোনো শুকরিয়া ছাড়াই ভোগ করছে। এই সূরার আগের অংশেই যমীন, আকাশ আর বৃষ্টিকে আদম-সন্তানের উপর অনুগ্রহ বলা হয়েছে। তাহলে নবীকে ﷺ ঝর্ণা বের করতে বলা মানে এমন এক নিয়ামতের নতুন নকল চাওয়া, যা এমনিতেই তাদের মাঠে খোলা পড়ে আছে। তারা যে মুজিযা চায়, তা রোজ সকালে যে বড় মুজিযার পাশ কাটিয়ে যায় তারই এক ছোট, সাজানো সংস্করণ।"
          },
          {
            "en": "This is why the tafsirs treat the whole list as one gesture rather than six separate wishes. The Muyassar frames it sharply: once the Qur'an had defeated them and they could produce nothing like it, they turned to demanding wonders that fit their own whims. The problem was never a shortage of evidence. They had a book they could not rival, and a land full of the very gifts they were now asking be repeated on cue. What they lacked was the will to read either the book or the field as a sign, and no seventh wonder would have supplied it.",
            "bn": "এ কারণেই তাফসীরকারেরা গোটা তালিকাকে ছয়টি আলাদা চাওয়া না ধরে একটাই ভঙ্গি হিসেবে দেখেন। মুয়াসসার তীক্ষ্ণভাবে বলে: কুরআন যখন তাদের হারিয়ে দিল আর তারা এর মতো কিছুই আনতে পারল না, তখন তারা নিজেদের খেয়ালমতো নানা বিস্ময় দাবি করতে লাগল। সমস্যাটা কখনো প্রমাণের অভাব ছিল না। তাদের হাতে ছিল এমন এক কিতাব যার সমকক্ষ তারা আনতে পারেনি, আর ছিল সেই নিয়ামতে ভরা এক জমিন যা তারা এখন হুকুমমতো আবার চাইছিল। যা তাদের ছিল না তা হলো কিতাব বা মাঠ, কোনোটিকেই নিদর্শন হিসেবে পড়ার ইচ্ছা। আর সপ্তম কোনো বিস্ময়ও সেই ইচ্ছা জোগাত না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Meeting Behind the Ka'ba",
          "bn": "কাবার পেছনে সেই বৈঠক"
        },
        "p": [
          {
            "en": "Al-Qurtubi, al-Baghawi and Ibn Kathir all carry a long account, traced through Ibn Ishaq from 'Ikrimah from Ibn 'Abbas, of an occasion behind these words. The chiefs of Quraysh — among them 'Utbah, Shaybah, Abu Sufyan, al-Walid ibn al-Mughirah, Abu Jahl and 'Abdullah ibn Abi Umayyah — gathered behind the Ka'ba after sunset and sent for the Prophet. They first offered him wealth, leadership or kingship, or a cure if he were possessed. When he refused it all, they moved to demands: shift these mountains, widen our valley, run rivers through it like those of Syria and Iraq, and raise our dead forefathers to confirm you.",
            "bn": "কুরতুবী, বাগাভী ও ইবন কাসীর তিনজনই এই আয়াতের প্রেক্ষাপট নিয়ে একটি দীর্ঘ বর্ণনা এনেছেন। বর্ণনাটি ইবন ইসহাকের সূত্রে ইকরিমা হয়ে ইবন আব্বাস (রাঃ) পর্যন্ত পৌঁছায়। কুরাইশ নেতারা, তাদের মধ্যে উতবা ও শায়বা, আবু সুফিয়ান, ওয়ালিদ ইবন মুগীরা, আবু জাহল ও আবদুল্লাহ ইবন আবি উমাইয়া, সূর্যাস্তের পর কাবার পেছনে জড়ো হয়ে নবীকে ﷺ ডেকে পাঠায়। প্রথমে তারা তাঁকে সাধে সম্পদ, নেতৃত্ব কিংবা রাজত্ব, অথবা জিনের আসর হয়ে থাকলে চিকিৎসা। তিনি সব ফিরিয়ে দিলে তারা দাবিতে নামে: এই পাহাড়গুলো সরিয়ে দাও, আমাদের উপত্যকা প্রশস্ত করো, তাতে সিরিয়া ও ইরাকের নদীর মতো নদী বইয়ে দাও, আর আমাদের মৃত পূর্বপুরুষদের জীবিত করে তোমার কথা সত্য বলে সাক্ষী দেওয়াও।"
          },
          {
            "en": "The escalation continued: gardens and palaces of gold, an angel sent visibly to vouch for him, the sky dropped on them in pieces, and finally, from 'Abdullah ibn Abi Umayyah, that he climb a ladder to heaven and bring back a book with four angels as witnesses — adding that even then he would not believe. This report supplies the setting the verses answer, and its demand for rivers sits close to the spring of our verse. But its chain runs through an unnamed transmitter, leaving it unestablished as sound; the commentators relay it as background to the revelation, not as proof, and should be received in that spirit.",
            "bn": "দাবি চড়তেই থাকে: সোনার বাগান ও প্রাসাদ, তাঁর পক্ষে সাক্ষ্য দিতে চোখের সামনে ফেরেশতা পাঠানো, আকাশ টুকরো টুকরো হয়ে তাদের ওপর পড়া। শেষে আবদুল্লাহ ইবন আবি উমাইয়া দাবি করে, তিনি সিঁড়ি বেয়ে আকাশে উঠে চারজন ফেরেশতাকে সাক্ষী রেখে একটা কিতাব নামিয়ে আনুন। সঙ্গে এ-ও বলে, তবুও সে বিশ্বাস করবে না। আয়াতগুলো যে পরিস্থিতির জবাব, এই বর্ণনা সেই পটভূমি জানায়, আর এতে নদীর যে দাবি, তা আমাদের আয়াতের ঝর্ণার খুব কাছাকাছি। তবে এর সনদে এক অজ্ঞাতনামা রাবী আছেন, তাই এটি সহীহ বলে প্রমাণিত নয়। তাফসীরকারেরা একে নাজিলের পটভূমি হিসেবে আনেন, দলিল হিসেবে নয়। একে সেভাবেই নেওয়া উচিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Signs Stayed Back",
          "bn": "নিদর্শন কেন আটকে থাকল"
        },
        "p": [
          {
            "en": "Ibn Kathir draws the decisive point out of the account. Producing a spring, rivers, or any of it is easy for Allah; had He willed, He could have granted every item on the list. The signs were withheld not from weakness but from knowledge of the askers. Had Allah known they asked in order to be guided, Ibn Kathir says, they would have been answered. But He knew they asked out of disbelief and stubbornness, and a granted miracle would only have sealed their ruin. This is why the same surah says at 17:59 that nothing stopped the sending of signs except that earlier peoples denied them and were destroyed.",
            "bn": "ইবন কাসীর বর্ণনাটা থেকে নির্ধারক কথাটা টেনে বের করেন। ঝর্ণা বা নদী কিংবা এসবের যেকোনোটা আল্লাহর জন্য সহজ; ইচ্ছা করলে তালিকার প্রতিটা জিনিসই তিনি দিতে পারতেন। নিদর্শন আটকে রইল দুর্বলতায় নয়, বরং যারা চাইছিল তাদের জেনেই। ইবন কাসীর বলেন, আল্লাহ যদি জানতেন তারা হেদায়েত পেতেই চাইছে, তবে তাদের জবাব দেওয়া হতো। কিন্তু তিনি জানতেন তারা চাইছে কুফর আর একগুঁয়েমি থেকে, আর চাওয়া মুজিযা তাদের ধ্বংসকেই পাকা করত। এ কারণেই এই সূরার ১৭:৫৯ আয়াত বলে, নিদর্শন পাঠানো কেবল এ কারণেই থামানো হলো যে আগের জাতিরা তা অস্বীকার করেছিল, ফলে ধ্বংস হয়েছিল।"
          },
          {
            "en": "Then comes the mercy that turns the passage. Ibn Kathir relates that the Prophet was offered a choice: either they be given what they asked and then, if they disbelieved, be struck with a punishment never sent on anyone in the worlds; or the gate of repentance and mercy be opened to them instead. He chose the gate of repentance and mercy. So the unanswered demand was not a snub but a reprieve. The verses that pile up the impossible conditions are, underneath, a record of restraint — a refusal to hand a doomed people the very sign that would have doomed them.",
            "bn": "তারপর আসে সেই রহমত, যা গোটা আলোচনার মোড় ঘুরিয়ে দেয়। ইবন কাসীর বর্ণনা করেন, নবীকে ﷺ একটা বেছে নেওয়ার কথা বলা হলো: হয় তাদের চাওয়া দেওয়া হবে, তারপর তারা অস্বীকার করলে এমন শাস্তি নামবে যা জগতের কারো উপর কখনো নামানো হয়নি; নয়তো তাদের জন্য খুলে দেওয়া হবে তওবা ও রহমতের দরজা। তিনি বেছে নিলেন তওবা ও রহমতের দরজা। তাই দাবির জবাব না পাওয়া কোনো তাচ্ছিল্য ছিল না, ছিল অবকাশ। যে আয়াতগুলো অসম্ভব শর্ত জমিয়ে তোলে, সেগুলোর নিচে লুকিয়ে আছে সংযমের এক দলিল: এক ধ্বংসমুখী জাতির হাতে সেই নিদর্শন তুলে না দেওয়া, যা তাদের ধ্বংসই পাকা করত।"
          }
        ]
      },
      {
        "h": {
          "en": "Sent to Convey, Not Control",
          "bn": "পৌঁছে দেওয়াই তাঁর কাজ"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an reads the demands as conditions that anyone would hear as mockery, and it dwells on the answer God taught rather than on the taunt. No rebuke of their dullness, no counting of their hostility, no verbal duel — the reply simply lays the truth bare in plain words. Beneath their list sits a mistaken idea: that a messenger of God must also command every divine power and control the world at will. Ma'arif calls this notion false. A messenger's task is to convey the message. God does send miracles to confirm His messengers, but that happens by His power and His decision alone.",
            "bn": "মাআরিফুল কুরআন দাবিগুলোকে পড়ে এমন শর্ত হিসেবে, যা যে কেউ শুনলে বিদ্রূপ মনে করবে, আর তা মনোযোগ দেয় খোঁচার দিকে নয়, আল্লাহর শেখানো জবাবের দিকে। তাদের বোকামির কোনো ভর্ৎসনা নয়, শত্রুতার হিসাব নয়, বাগ্‌যুদ্ধ নয় — জবাবটা কেবল সাদা কথায় সত্যটা খুলে রাখে। তাদের তালিকার নিচে বসে আছে একটা ভুল ধারণা: আল্লাহর রাসূলকে নাকি সমস্ত ঐশী ক্ষমতারও মালিক হতে হবে আর ইচ্ছামতো দুনিয়া চালাতে হবে। মাআরিফ একে মিথ্যা ধারণা বলে। রাসূলের কাজ বার্তা পৌঁছে দেওয়া। আল্লাহ তাঁর রাসূলদের সত্যায়নে মুজিযা পাঠান বটে, তবে তা ঘটে কেবল তাঁরই ক্ষমতায় ও তাঁরই সিদ্ধান্তে।"
          },
          {
            "en": "This is why the answer at the close of the passage is not another wonder but a confession of limits. The Prophet is told to say, glory be to my Lord; was I ever anything but a human messenger? The reply refuses the whole frame of the demand. He does not own the sky to fold it, or the springs to open them; he carries words, and the response to their conditions belongs to his Lord. For anyone who leads or teaches, Ma'arif notes, this is the model: meet even an absurd challenge by making the truth plain, not by matching contempt with contempt.",
            "bn": "এ কারণেই আলোচনার শেষে জবাবটা আরেকটা বিস্ময় নয়, বরং সীমার এক স্বীকারোক্তি। নবীকে ﷺ বলতে বলা হয়, আমার রবের পবিত্রতা ঘোষণা করছি; আমি কি একজন মানুষ রাসূল ছাড়া কখনো অন্য কিছু ছিলাম? এই জবাব দাবির গোটা কাঠামোটাই নাকচ করে দেয়। আকাশ ভাঁজ করার মালিক তিনি নন, ঝর্ণা খোলার মালিকও নন; তিনি বহন করেন বার্তা, আর তাদের শর্তের জবাব তাঁর রবের হাতে। মাআরিফ বলে, যে কেউ নেতৃত্ব দেয় বা শেখায় তার জন্য এটাই আদর্শ: অসম্ভব চ্যালেঞ্জের মুখেও সত্যটা স্পষ্ট করে বলা, তুচ্ছতার জবাবে তুচ্ছতা না ছুড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Condemned Stance, Not People",
          "bn": "নিন্দা দাবির, মানুষের নয়"
        },
        "p": [
          {
            "en": "The speakers here are named plainly by the commentators as the mushrikun of Quraysh, and the Qur'an in a parallel passage calls the ones who spoke this way zalimun, wrongdoers, who said you follow none but a man bewitched. This needs stating carefully. The verse condemns a posture — demanding signs in defiance while having already refused — and not a bloodline, a city or anyone alive today. It licenses no contempt for any living person or community, and no one may read their own opponents into these named few. What is censured is the stance of the closed heart, wherever it is found, including in oneself.",
            "bn": "এখানকার বক্তাদের তাফসীরকারেরা স্পষ্টভাবে কুরাইশের মুশরিক বলে চিহ্নিত করেন, আর একটি সমান্তরাল আয়াতে কুরআন এভাবে বলা লোকদের জালিম, অর্থাৎ সীমালঙ্ঘনকারী বলে, যারা বলেছিল তোমরা তো এক জাদুগ্রস্ত লোকেরই অনুসরণ করছ। কথাটা সাবধানে বলা দরকার। আয়াত নিন্দা করে একটা ভঙ্গির: আগেই অস্বীকার করে রেখে অবাধ্যতায় নিদর্শন দাবি করা। এই নিন্দা কোনো বংশ, শহর বা আজকের জীবিত কারো নয়। এটি কোনো জীবিত মানুষ বা জনগোষ্ঠীর প্রতি অবজ্ঞার অনুমতি দেয় না, আর এই নামধারী কয়েকজনের জায়গায় কেউ নিজের প্রতিপক্ষকে বসাতে পারে না। নিন্দিত হচ্ছে বন্ধ মনের সেই ভঙ্গি, যেখানেই তা থাক, নিজের ভেতরে হলেও।"
          },
          {
            "en": "The account itself carries the proof of this. Ibn Kathir notes that the Prophet asked for their punishment to be delayed, hoping God would bring believers from their offspring, and that this is exactly what happened: some of the very men in that gathering later embraced Islam sincerely. He names 'Abdullah ibn Abi Umayyah, who had sworn he would not believe even if he saw the ladder to heaven, and who afterwards turned to God in true repentance. The gate of mercy chosen over the sign was not left standing shut. That is the difference between condemning a decision and condemning a soul.",
            "bn": "বর্ণনাটাই এর প্রমাণ বহন করে। ইবন কাসীর উল্লেখ করেন, নবী ﷺ তাদের শাস্তি পিছিয়ে দিতে চাইলেন, এই আশায় যে আল্লাহ তাদের বংশ থেকে মুমিন বের করবেন, আর ঠিক তা-ই ঘটল: সেই বৈঠকের কিছু লোক পরে খাঁটিভাবে ইসলাম গ্রহণ করে। তিনি নাম নেন আবদুল্লাহ ইবন আবি উমাইয়ার, যে কসম খেয়ে বলেছিল আকাশের সিঁড়ি দেখলেও সে মানবে না, অথচ পরে সে সত্যিকারের তওবা করে আল্লাহর দিকে ফিরে আসে। নিদর্শনের বদলে বেছে নেওয়া রহমতের দরজা বন্ধ করে রাখা হয়নি। সিদ্ধান্তের নিন্দা আর মানুষের নিন্দার মধ্যে এখানেই পার্থক্য।"
          }
        ]
      },
      {
        "h": {
          "en": "When Proof Cannot Persuade",
          "bn": "প্রমাণ যখন মন টলায় না"
        },
        "p": [
          {
            "en": "The lasting lesson of the verse is about the order of the heart, not the size of the sign. These men had the Qur'an they could not rival and the standing wonders of their own valley, and they still asked for more, because the deciding had come first and the demand only followed. God's own reply, reported by Ibn Kathir, makes the point: a sign given to such a heart would not have guided it but hardened it. Evidence does not overpower a will that has set itself against the truth; it is received by a will already willing to look.",
            "bn": "আয়াতের স্থায়ী শিক্ষা নিদর্শন কত বড় তা নিয়ে নয়, মনের ভেতরে কোনটা আগে আসে তা নিয়ে। এই লোকদের হাতে ছিল সেই কুরআন, যার সমকক্ষ তারা আনতে পারেনি, আর ছিল নিজেদের উপত্যকার চিরচেনা বিস্ময়গুলো। তবুও তারা আরও চাইল, কারণ সিদ্ধান্ত আগেই নেওয়া হয়ে গিয়েছিল, দাবি এসেছিল শুধু তার পেছন পেছন। ইবন কাসীরের বর্ণনায় আল্লাহর নিজের জবাবই কথাটা পরিষ্কার করে দেয়: এমন অন্তরকে নিদর্শন দিলে তা হেদায়েত পেত না, বরং আরও কঠিন হয়ে যেত। যে মন সত্যের বিরুদ্ধে দাঁড়িয়ে গেছে, প্রমাণ তাকে জোর করে বদলাতে পারে না। প্রমাণকে কবুল করে সেই মন, যে আগে থেকেই দেখতে রাজি।"
          },
          {
            "en": "So the mirror the verse holds up asks a quiet question. When I tell myself I would commit if I only had one more reason, one clearer sign, one answered prayer, am I truly waiting on evidence, or have I already refused and dressed the refusal as patience? The honest test is whether I act on the truth I can already see. The people of this verse wanted the last word more than they wanted the answer. The invitation underneath their story is to want the answer, and to let it move me while the gate of mercy still stands open.",
            "bn": "তাই আয়াত যে আয়না তুলে ধরে, তা চুপিচুপি একটা প্রশ্ন করে। আমি যখন নিজেকে বলি, আর একটা কারণ পেলে, আরেকটু স্পষ্ট নিদর্শন পেলে, একটা দোয়া কবুল হলেই আমি লেগে পড়তাম, তখন আমি কি সত্যিই প্রমাণের অপেক্ষায় আছি? নাকি আগেই না বলে দিয়ে সেই না-কে ধৈর্যের পোশাক পরিয়েছি? সৎ পরীক্ষা হলো, যে সত্য আমি এখনই দেখতে পাচ্ছি, তার ওপর আমল করি কি না। এই আয়াতের লোকেরা জবাবের চেয়ে শেষ কথাটা নিজেদের করে রাখতেই বেশি চেয়েছিল। তাদের কাহিনির ভেতরের ডাকটা হলো জবাবটাই চাওয়া, আর রহমতের দরজা খোলা থাকতেই সেই জবাবকে নিজেকে বদলাতে দেওয়া।"
          }
        ]
      }
    ]
  },
  "17:91": {
    "sections": [
      {
        "h": {
          "en": "A Garden in Their Own Valley",
          "bn": "নিজেদের উপত্যকাতেই বাগান"
        },
        "p": [
          {
            "en": "Aw takuna laka jannatun min nakhilin wa 'inabin fa-tufajjira al-anhara khilalaha tafjira: or you have a garden of palms and grapes, and make rivers burst out through it in a great bursting. It is the second of the conditions Quraysh's leaders laid down in 17:90 to 17:93. The article on 17:90 sets out the whole list and the gathering behind it. This one stays with a single item: 11 Arabic words about a garden and its water.",
            "bn": "আও তাকূনা লাকা জান্নাতুম মিন নাখীলিও ওয়া ইনাবিন ফাতুফাজ্জিরাল আনহারা খিলালাহা তাফজীরা: কিংবা তোমার থাকবে খেজুর আর আঙুরের এক বাগান, আর তার ফাঁকে ফাঁকে তুমি প্রবল ধারায় নদী বইয়ে দেবে। কুরাইশ নেতারা ১৭:৯০ থেকে ১৭:৯৩ আয়াতে যে শর্তগুলো জুড়ে দিয়েছিল, এটি তার দ্বিতীয়টি। পুরো তালিকা আর তার পেছনের বৈঠকের কথা আছে ১৭:৯০ আয়াতের প্রবন্ধে। এখানে আলোচনা শুধু একটি দাবি নিয়ে: ১১টি আরবি শব্দ, একটি বাগান আর তার পানি।"
          },
          {
            "en": "At-Tabari opens by restating the speech. The idolaters among your people said to you, Muhammad: we will not believe you until you draw out a spring for us from our ground, or until you have a bustan, which is what jannah means, of palms and grapes, with rivers bursting through it in this land of ours where we live. The garden is wanted here, in the valley the speakers already inhabit. Ibn Kathir likewise places the spring of 17:90 in the Hijaz, here and there.",
            "bn": "তাবারী শুরুতেই কথাটা নিজের ভাষায় আবার বলেন। হে মুহাম্মাদ, তোমার কওমের মুশরিকরা তোমাকে বলল: আমাদের মাটি থেকে একটা ঝর্ণা বের না করা পর্যন্ত আমরা তোমাকে বিশ্বাস করব না। কিংবা যতক্ষণ না তোমার খেজুর আর আঙুরের একটা বুস্তান হয়, আর জান্নাত শব্দের অর্থ এটাই। তার ভেতর দিয়ে নদী বয়ে যাবে, আর তা হবে আমাদের এই দেশে, যেখানে আমরা থাকি। অর্থাৎ বাগান চাওয়া হচ্ছে এখানেই, যে উপত্যকায় তারা নিজেরাই বাস করে। ইবন কাসীরও ১৭:৯০ আয়াতের ঝর্ণাকে হিজাযের মাটিতেই রাখেন, এখানে ওখানে।"
          }
        ]
      },
      {
        "h": {
          "en": "Water at the Roots",
          "bn": "শিকড়ের কাছে পানি"
        },
        "p": [
          {
            "en": "The Muyassar describes the thing asked for as a hadiqah, an enclosed orchard, holding kinds of palms and grapes, with rivers made to run through its middle in abundance. Al-Baghawi glosses jannah with the same word at-Tabari uses, bustan, a cultivated garden. Two plants are named and no others: the date palm and the vine. It is a pair the Qur'an names again when it describes gardens elsewhere, and the later sections return to it.",
            "bn": "মুয়াসসার দাবিকৃত জিনিসটিকে বলে হাদীকা, অর্থাৎ ঘেরা বাগান। তাতে নানা জাতের খেজুর আর আঙুর, আর মাঝখান দিয়ে প্রচুর ধারায় নদী বইছে। বাগাভীও জান্নাতের অর্থ করেন বুস্তান, তাবারীর মতোই, মানে চাষ করা বাগান। গাছ মাত্র দুটির নাম এসেছে, আর কিছুর নয়: খেজুর আর আঙুর। কুরআন অন্য জায়গায় বাগানের বর্ণনা দিতে গিয়েও এই জোড়াটির নাম নেয়, পরের অংশগুলোতে সে কথা আবার আসবে।"
          },
          {
            "en": "Then khilalaha, through it. At-Tabari says the word means between the palms and the vines, and adds that the water runs between them at their roots. Al-Qurtubi's entire comment on this verse is a single gloss: khilalaha, that is, its middle. Tanwir al-Miqbas, attributed to Ibn 'Abbas, says the same, in their middle, and al-Jalalayn has streams gushing in the midst of these, abundantly. So the picture is not a garden with a river beside it. The water is threaded through the trees.",
            "bn": "তারপর খিলালাহা, তার ফাঁকে ফাঁকে। তাবারী বলেন, এর অর্থ খেজুর গাছ আর আঙুরলতার মাঝখানে। সঙ্গে যোগ করেন, পানি বইবে তাদের মাঝে, গোড়ায় গোড়ায়। এ আয়াতে কুরতুবীর পুরো মন্তব্য একটিমাত্র ব্যাখ্যা: খিলালাহা মানে তার মাঝখান। ইবন আব্বাস (রাঃ)-এর নামে প্রচলিত তানবীরুল মিকবাসও একই কথা বলে, তাদের মাঝখানে। জালালাইনে আছে, এগুলোর মাঝ দিয়ে প্রচুর ধারায় স্রোত বইবে। তাই ছবিটা এমন নয় যে বাগানের পাশ দিয়ে একটা নদী গেছে। পানি গাছের ভেতর দিয়ে বোনা হয়ে চলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Bursting, Time After Time",
          "bn": "বারবার ফেটে পড়া পানি"
        },
        "p": [
          {
            "en": "The verb is tufajjira, from the root f-j-r, in its doubled form, and the verse follows it with its own verbal noun, tafjira, so the bursting is said twice, once as action and once as a noun. Al-Baghawi glosses tafjir as tashqiq, a splitting open. The Muyassar renders the force as ghazarah, abundance, and al-Jalalayn likewise says abundantly. Every gloss points the same way: this is no trickle, but water that breaks out hard and keeps coming.",
            "bn": "ক্রিয়াটি তুফাজ্জিরা, ফ-জ-র ধাতু থেকে, দ্বিগুণ রূপে। তারপর আয়াত সেই ক্রিয়ারই মূল বিশেষ্য তাফজীরা জুড়ে দেয়। ফলে ফেটে পড়ার কথা আসে দুবার, একবার কাজ হিসেবে, একবার নাম হিসেবে। বাগাভী তাফজীরের অর্থ করেন তাশকীক, চিরে ফেলা। মুয়াসসার এই জোরকে বলে গাযারা, প্রাচুর্য। জালালাইনও বলে, প্রচুর ধারায়। সব ব্যাখ্যা একই দিকে যায়: এ চুইয়ে পড়া পানি নয়। এ পানি সজোরে বেরোয় আর থামে না।"
          },
          {
            "en": "At-Tabari, in his entry on 17:90, records that Ibrahim an-Nakha'i and the readers of Kufa read the spring's verb in the light form and this verse's verb doubled. The light form, he explains, means water broken out once, the doubled form means bursting in many places, one time after another, because these are rivers and not one river. He prefers that split for its difference of meaning, without rejecting the other reading. Al-Qurtubi adds that the readers did not differ on the doubling here, and relays Abu Hatim's reason: rivers are plural, and doubling signals abundance.",
            "bn": "তাবারী ১৭:৯০ আয়াতের আলোচনায় উল্লেখ করেন, ইবরাহীম নাখঈ আর কূফার কারীরা ঝর্ণার ক্রিয়াটি পড়তেন হালকা রূপে, আর এ আয়াতের ক্রিয়াটি দ্বিগুণ রূপে। তাঁর ব্যাখ্যায়, হালকা রূপের অর্থ একবার পানি বের করা। দ্বিগুণ রূপের অর্থ নানা জায়গায়, একবারের পর আরেকবার ফেটে বেরোনো, কারণ এখানে নদী অনেক, একটি নয়। অর্থের এই ফারাকের কারণে তিনি এই ভাগটাই বেশি পছন্দ করেন, তবে অন্য কিরাআতকেও বাতিল করেন না। কুরতুবী যোগ করেন, এখানে দ্বিগুণ রূপ নিয়ে কারীদের মধ্যে কোনো মতভেদ ছিল না। সঙ্গে আবূ হাতিমের যুক্তিও আনেন: নদী বহুবচন, আর দ্বিগুণ রূপ আধিক্য বোঝায়।"
          }
        ]
      },
      {
        "h": {
          "en": "From Lana to Laka",
          "bn": "লানা থেকে লাকা"
        },
        "p": [
          {
            "en": "One small word turns the demand. In 17:90 the spring was to gush lana, for us. Here the garden is to be laka, yours. The first condition asked for water the town could share; the second asks for the Prophet's own estate. As-Sa'di says what it would mean: a garden by which you would no longer need to walk in the markets, coming and going. The question is now how a messenger ought to look if he is truly sent.",
            "bn": "ছোট্ট একটি শব্দে দাবির মোড় ঘুরে যায়। ১৭:৯০ আয়াতে ঝর্ণা চাওয়া হয়েছিল লানা, আমাদের জন্য। এখানে বাগান হবে লাকা, তোমার। প্রথম শর্তে চাওয়া হয়েছিল এমন পানি, যা গোটা জনপদ ভাগ করে নিতে পারে। দ্বিতীয় শর্তে চাওয়া হচ্ছে নবী ﷺ-এর নিজের সম্পত্তি। এমন বাগানের মানে কী দাঁড়াত, সা'দী তা বলে দেন: এমন বাগান, যার কারণে তোমাকে আর বাজারে হাঁটতে হতো না, আসা-যাওয়া করতে হতো না। প্রশ্ন এখন এই, সত্যিকারের প্রেরিত রাসূলকে দেখতে কেমন হওয়া উচিত।"
          },
          {
            "en": "The long report relayed for this passage makes the same turn. Ibn Kathir carries it from Ibn Ishaq, through 'Ikrimah, from Ibn 'Abbas, and al-Qurtubi gives it in Ibn Ishaq's own wording. Having asked first for their own valley, the chiefs say: if you will not do this for us, then take for yourself. Ask your Lord for gardens, treasures, and palaces of gold and silver, to make you independent of what we see you seeking, for you stand in the markets looking for a living as we do. Then we will know your rank with your Lord.",
            "bn": "এই অংশের সঙ্গে যে দীর্ঘ বর্ণনা আসে, তাতেও একই মোড়। ইবন কাসীর তা আনেন ইবন ইসহাক থেকে, ইকরিমা হয়ে, ইবন আব্বাস (রাঃ) থেকে। কুরতুবী আনেন ইবন ইসহাকের নিজের ভাষায়। প্রথমে নিজেদের উপত্যকার জন্য দাবি তোলার পর নেতারা বলে: আমাদের জন্য যদি এটা না করো, তবে নিজের জন্য নাও। তোমার রবের কাছে চাও বাগান, ধনভাণ্ডার, সোনা-রুপার প্রাসাদ। তাহলে আমরা তোমাকে যা খুঁজে বেড়াতে দেখি, তার আর দরকার হবে না। তুমি তো আমাদের মতোই বাজারে দাঁড়িয়ে রুজি খোঁজো। তখন আমরা জানব, তোমার রবের কাছে তোমার মর্যাদা কতখানি।"
          },
          {
            "en": "On the chain: in the line Ibn Kathir quotes from at-Tabari, Ibn Ishaq heard it from a shaykh of the people of Egypt who is never named. Ibn Kathir adds a second line, through al-Bakka'i, in which Ibn Ishaq says only that some people of knowledge told him, from Sa'id ibn Jubayr and 'Ikrimah. Both lines leave a narrator unnamed, and Ibn Kathir gives no grading. The report also gives the Prophet's ﷺ replies; with the chain unestablished, they are not quoted here, and the report serves as background, not proof.",
            "bn": "সনদের কথা। তাবারী থেকে ইবন কাসীর যে সূত্রটি উদ্ধৃত করেন, তাতে ইবন ইসহাক বর্ণনাটি শুনেছেন মিসরের এক শায়খের কাছ থেকে, যাঁর নাম কোথাও আসেনি। ইবন কাসীর বাক্কাঈর মাধ্যমে আরেকটি সূত্র যোগ করেন। সেখানে ইবন ইসহাক শুধু বলেন, কয়েকজন জ্ঞানী লোক তাঁকে সাঈদ ইবন জুবাইর আর ইকরিমা থেকে জানিয়েছেন। দুই সূত্রেই একজন বর্ণনাকারী অজ্ঞাত, আর ইবন কাসীর কোনো মান নির্ধারণ করেননি। প্রতিটি দাবির জবাবে নবী ﷺ কী বলেছিলেন, তাও বর্ণনায় আছে। কিন্তু সনদ প্রতিষ্ঠিত নয় বলে এখানে তা উদ্ধৃত করা হলো না। বর্ণনাটিকে পটভূমি হিসেবেই পড়া হচ্ছে, প্রমাণ হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Less Water, or Less Wealth",
          "bn": "কম পানি, না কম সম্পদ"
        },
        "p": [
          {
            "en": "Why water and a garden at all? The same report gives the chiefs' complaint, worded slightly differently in the two copies. In Ibn Kathir's, they say no people has a narrower land, less wealth or a harder life than theirs, and they ask for rivers like those of Syria and Iraq. In al-Qurtubi's, the middle word is less water, and the rivers are like those of Syria. Either way, the request presses on exactly what their valley lacked: room, water and an easy living.",
            "bn": "পানি আর বাগানই বা কেন? একই বর্ণনায় নেতাদের অভিযোগও আছে, তবে দুই কপিতে শব্দ সামান্য আলাদা। ইবন কাসীরের কপিতে তারা বলে, আমাদের চেয়ে সংকীর্ণ দেশ, কম সম্পদ আর কঠিন জীবন আর কোনো জাতির নেই। তারা চায় শাম আর ইরাকের মতো নদী। কুরতুবীর কপিতে মাঝের শব্দটি কম পানি, আর নদী চাওয়া হয় শামের মতো। যেটাই হোক, দাবিটা চাপ দেয় ঠিক সেই জায়গায়, যা তাদের উপত্যকায় ছিল না: খোলা জায়গা, পানি আর সহজ জীবন।"
          },
          {
            "en": "Maududi, in his Tafhim on 17:89 to 17:93, pictures the demand as a garden in full bloom with canals flowing in it, brought into being in the twinkling of an eye. The speakers did not ask how land like theirs might be watered or worked. They asked for the finished orchard at once, delivered as a receipt for a claim. A garden that grows slowly would have proved nothing to them; only one that appeared on command would count.",
            "bn": "মওদূদী তাঁর তাফহীমে ১৭:৮৯ থেকে ১৭:৯৩ আয়াতের আলোচনায় দাবিটার ছবি আঁকেন এভাবে: চোখের পলকে ফুলে-ফলে ভরা এক বাগান, যার ভেতর দিয়ে নালা বইছে। বক্তারা জানতে চায়নি তাদের মতো জমিতে কীভাবে পানি আনা যায়, কীভাবে চাষ করা যায়। তারা চেয়েছিল তৈরি বাগান, এখনই, একটা দাবির রসিদ হিসেবে। ধীরে ধীরে বেড়ে ওঠা বাগান তাদের কাছে কিছুই প্রমাণ করত না। গণ্য হতো শুধু হুকুমে হাজির হওয়া বাগান।"
          }
        ]
      },
      {
        "h": {
          "en": "Eating Food, Walking the Markets",
          "bn": "খাবার খান, বাজারে হাঁটেন"
        },
        "p": [
          {
            "en": "Ibn Kathir sets 25:7 to 25:11 beside this passage, where the thought behind the garden is spoken aloud. What kind of messenger is this, who eats food and walks in the markets? Why has no angel been sent down to warn alongside him, or a treasure been thrown down to him, or why has he no garden to eat from? The garden of 17:91 appears again, now joined openly to the complaint about markets, and the wrongdoers then say: you follow only a man bewitched.",
            "bn": "ইবন কাসীর এই অংশের পাশে ২৫:৭ থেকে ২৫:১১ আয়াত রাখেন। সেখানে বাগানের পেছনের ভাবনাটা মুখ ফুটে বলা হয়েছে। এ কেমন রাসূল, যে খাবার খায় আর হাটে-বাজারে চলাফেরা করে? তার সঙ্গে সতর্ককারী হয়ে কোনো ফেরেশতা কেন নামে না? কেন তাকে ধনভাণ্ডার দেওয়া হয় না, কিংবা কেন তার একটা বাগান নেই, যা থেকে সে খাবে? ১৭:৯১ আয়াতের বাগান সেখানে আবার আসে, এবার বাজারের অভিযোগের সঙ্গে খোলাখুলি জোড়া লেগে। তারপর যালিমরা বলে: তোমরা তো এক যাদুগ্রস্ত লোকেরই অনুসরণ করছ।"
          },
          {
            "en": "The Qur'an answers the market complaint itself, at 25:20. We sent no messengers before you but that they ate food and walked in the markets, and We have made some of you a trial for others: will you be patient? Eating, buying and earning are not marks against a messenger; they are what every messenger did. The trial it names falls on the hearers: whether they can bear to receive guidance from someone who shares their ordinary life.",
            "bn": "বাজারের অভিযোগের জবাব কুরআন নিজেই দেয়, ২৫:২০ আয়াতে। তোমার আগে যত রাসূল পাঠিয়েছি, সবাই খাবার খেতেন আর বাজারে চলাফেরা করতেন। আর আমি তোমাদের একজনকে আরেকজনের জন্য পরীক্ষা বানিয়েছি, তোমরা কি সবর করবে? খাওয়া, কেনাবেচা আর রুজি কামানো তাই রাসূলের বিরুদ্ধে কোনো দাগ নয়। প্রত্যেক রাসূলই এসব করেছেন। আয়াত যে পরীক্ষার কথা বলে, তা শ্রোতাদের: যিনি তাদেরই মতো সাধারণ জীবন কাটান, তাঁর কাছ থেকে হিদায়াত নেওয়া কি তারা মেনে নিতে পারবে?"
          },
          {
            "en": "No fetched commentary attaches a hadith to 17:91. A general narration, not tied to this verse, answers the same contempt for earning. Al-Bukhari records in his Sahih (2072), from al-Miqdam, that the Messenger of Allah ﷺ said: no one has ever eaten food better than eating from the work of his own hand, and the Prophet of Allah Dawud (AS) used to eat from the work of his own hand. The very thing the chiefs held against him, earning one's bread, is what the Prophet ﷺ praised.",
            "bn": "সংগৃহীত কোনো তাফসীর ১৭:৯১ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি। তবে একটি সাধারণ হাদীস আছে, যা এ আয়াতের সঙ্গে সম্পর্কিত নয়, অথচ রুজি কামানোকে তুচ্ছ ভাবার একই মনোভাবের জবাব দেয়। বুখারী তাঁর সহীহ গ্রন্থে (২০৭২) মিকদাম (রাঃ) থেকে বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: নিজের হাতের কাজ থেকে খাওয়ার চেয়ে উত্তম খাবার কেউ কখনো খায়নি। আর আল্লাহর নবী দাউদ (আঃ) নিজের হাতের কাজ থেকেই খেতেন। নেতারা যে রুজি কামানোকে তাঁর বিরুদ্ধে দাঁড় করিয়েছিল, নবী ﷺ ঠিক সেটারই প্রশংসা করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Better Than That, Had He Willed",
          "bn": "তিনি চাইলে এর চেয়েও উত্তম"
        },
        "p": [
          {
            "en": "The Furqan passage does not stop at the taunt. At 25:10 it answers: blessed is He who, if He willed, would make for you better than that, gardens beneath which rivers flow, and would make for you palaces. The garden they demanded is not beyond Allah; it is less than what He could give. Ibn Kathir makes the same point at the close of this passage: had He willed, He could have given them what they asked, or held it back.",
            "bn": "ফুরকানের অংশটি তাচ্ছিল্যে গিয়ে থেমে যায়নি। ২৫:১০ আয়াতে জবাব আসে: মহা কল্যাণময় তিনি, যিনি চাইলে তোমাকে এর চেয়েও উত্তম জিনিস দিতে পারেন, এমন বাগান যার নিচ দিয়ে নদী বয়ে যায়, আর দিতে পারেন প্রাসাদ। যে বাগান তারা দাবি করেছিল, তা আল্লাহর সাধ্যের বাইরে নয়। বরং তিনি যা দিতে পারেন, তার চেয়ে তা কম। এই অংশের শেষে ইবন কাসীরও একই কথা বলেন: তিনি চাইলে তাদের চাওয়া দিতে পারতেন, চাইলে না-ও দিতে পারতেন।"
          },
          {
            "en": "When the Qur'an itself describes gardens of palms and grapes, it uses this verse's own words. At 36:34 it names, among the signs already given on the earth, gardens of palms and grapevines with springs burst forth in them, wa fajjarna fiha mina al-'uyun. Then 36:35 gives the purpose: that they may eat of its fruit, which their hands did not make. Will they not then be grateful? What the chiefs demanded as proof of a messenger, the Qur'an lists as a gift already spread before them, owed thanks.",
            "bn": "কুরআন নিজে যখন খেজুর আর আঙুরের বাগানের বর্ণনা দেয়, তখন এ আয়াতের শব্দগুলোই ব্যবহার করে। ৩৬:৩৪ আয়াতে পৃথিবীতে আগেই দেওয়া নিদর্শনগুলোর মধ্যে আছে খেজুর ও আঙুরের বাগান, যার ভেতরে ঝর্ণা ফাটিয়ে বের করা হয়েছে: ওয়া ফাজ্জারনা ফীহা মিনাল উয়ূন। তারপর ৩৬:৩৫ আয়াত উদ্দেশ্যটাও বলে দেয়: যেন তারা তার ফল খায়, যা তাদের হাত বানায়নি। তবু কি তারা শোকর করবে না? নেতারা যাকে রাসূলের প্রমাণ হিসেবে দাবি করেছিল, কুরআন তাকে গণ্য করে এমন দান হিসেবে, যা আগেই তাদের সামনে বিছানো, আর যার বদলে শোকর চাই।"
          },
          {
            "en": "Surah al-Kahf tells of a man given two gardens of grapes bordered with palms, and 18:33 says wa fajjarna khilalahuma naharan, We made a river burst through them, almost this verse's phrase. He entered it wronging himself, sure it would never perish (18:35), and was left wringing his hands as it lay fallen on its trellises (18:42). At 2:266 such a garden, rivers beneath it, is burned by a fiery whirlwind. In the Qur'an such a garden is a trust and a test, never a credential.",
            "bn": "সূরা কাহফে এক লোকের কথা আছে, যাকে খেজুর গাছে ঘেরা আঙুরের দুটি বাগান দেওয়া হয়েছিল। ১৮:৩৩ আয়াত বলে: ওয়া ফাজ্জারনা খিলালাহুমা নাহারা, আর আমি দুই বাগানের মাঝ দিয়ে একটি নদী বইয়ে দিয়েছিলাম। কথাটা প্রায় এ আয়াতেরই ভাষা। নিজের উপর যুলম করে সে বাগানে ঢুকল, ভাবল এ কোনোদিন ধ্বংস হবে না (১৮:৩৫)। শেষে মাচাসহ ভেঙে পড়া বাগানের দিকে তাকিয়ে সে হাত কচলাতে লাগল (১৮:৪২)। ২:২৬৬ আয়াতে এমনই এক বাগান, যার নিচ দিয়ে নদী বয়, আগুনের ঘূর্ণিঝড়ে পুড়ে যায়। কুরআনে এমন বাগান আমানত আর পরীক্ষা, কোনো সনদ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Demand, Not a Lineage",
          "bn": "দাবির নিন্দা, বংশের নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse reports what a group of Makkan leaders demanded at one moment of the call, and the Qur'an condemns the demand and the stance behind it. It licenses nothing against any living person or community, whether the people of Makkah, the descendants of Quraysh, or anyone a reader opposes. Ibn Kathir notes that some of the very men named in the report later became sincere Muslims, among them 'Abdullah ibn Abi Umayyah, who turned to Allah in repentance.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। দাওয়াতের এক বিশেষ মুহূর্তে মক্কার একদল নেতা কী দাবি করেছিল, আয়াতটি তা জানায়। কুরআন নিন্দা করে সেই দাবির আর তার পেছনের মনোভাবের। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। মক্কার মানুষের বিরুদ্ধে নয়, কুরাইশের বংশধরদের বিরুদ্ধে নয়, পাঠক যাদের বিরোধিতা করেন তাদের বিরুদ্ধেও নয়। ইবন কাসীর জানান, বর্ণনায় যাদের নাম এসেছে তাদের কয়েকজন পরে খাঁটি মুসলিম হয়েছিলেন। তাঁদের একজন আবদুল্লাহ ইবন আবী উমাইয়া (রাঃ), যিনি তওবা করে আল্লাহর দিকে ফিরে আসেন।"
          },
          {
            "en": "The answer to the whole list comes at 17:93: glory to my Lord, am I anything but a human messenger? Ma'arif al-Qur'an reads it as correcting the hidden assumption that a messenger must hold divine powers; his duty is to convey, and any miracle comes by Allah's power alone. Maududi expands it in the same direction: judge my claim by my message, and by my conduct and morals as a human being. A garden would have tested none of that, and the message and the man were already before them.",
            "bn": "পুরো তালিকার জবাব আসে ১৭:৯৩ আয়াতে: আমার রব পবিত্র, আমি কি একজন মানুষ রাসূল ছাড়া আর কিছু? মাআরিফুল কুরআনের মতে এ জবাব একটি গোপন ধারণাকে শুধরে দেয়, যেন রাসূলের হাতে ঐশী ক্ষমতা থাকতেই হবে। তাঁর দায়িত্ব বার্তা পৌঁছানো। কোনো মুজিযা এলে আসে কেবল আল্লাহর কুদরতে। মওদূদীও একই দিকে ব্যাখ্যা বাড়ান: আমার দাবি যাচাই করো আমার বার্তা দিয়ে, আর একজন মানুষ হিসেবে আমার আচরণ ও চরিত্র দিয়ে। বাগান দিয়ে এর কোনোটাই যাচাই হতো না। বার্তা আর মানুষটি, দুটোই তো আগে থেকে তাদের চোখের সামনে ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Gardens We Still Demand",
          "bn": "যে বাগান আজও চাই"
        },
        "p": [
          {
            "en": "The reasoning behind this verse did not end in Makkah. People still read prosperity as proof: the wealthy speaker must be right, the poor teacher mistaken. This measure treats a garden as a credential, when the Qur'an, in the same words, calls gardens gifts and trials. A message is weighed by what it says and by the life of the one who brings it, not by the size of his orchard.",
            "bn": "এ আয়াতের পেছনের যুক্তি মক্কাতেই শেষ হয়ে যায়নি। মানুষ আজও সচ্ছলতাকে প্রমাণ মনে করে। ধনী বক্তা নিশ্চয়ই ঠিক বলছেন, গরিব শিক্ষক নিশ্চয়ই ভুল। এ মাপকাঠি বাগানকে সনদ বানায়, অথচ কুরআন একই শব্দে বাগানকে বলে দান আর পরীক্ষা। বার্তার ওজন হয় তার কথায় আর বাহকের জীবনে, তাঁর বাগানের আয়তনে নয়।"
          },
          {
            "en": "There is a private version too. I may never ask a prophet for an orchard, yet I can set my own conditions: I will pray properly once my work is settled, and give once my income is secure. Each is a small lana or laka, a garden demanded before obedience. Surah Ya-Sin points to the palms and vines already given and the springs already opened, and asks: will they not then be grateful? The honest answer is to act now on what I already know.",
            "bn": "এর একটা ব্যক্তিগত রূপও আছে। হয়তো কোনো নবীর কাছে কখনো বাগান চাইব না, তবু নিজের জন্য শর্ত ঠিক করে রাখতে পারি। কাজ গুছিয়ে নিলে ঠিকমতো নামায পড়ব, আয় নিশ্চিত হলে দান করব। এর প্রতিটিই ছোট্ট একটা লানা কিংবা লাকা, আনুগত্যের আগে দাবি করা এক বাগান। সূরা ইয়াসীন আঙুল তুলে দেখায় আগেই দেওয়া খেজুর আর আঙুরের দিকে, আগেই খুলে দেওয়া ঝর্ণার দিকে। তারপর প্রশ্ন করে: তবু কি তারা শোকর করবে না? সৎ জবাব একটাই: যা আগেই জানি, তার উপর এখনই আমল শুরু করা।"
          }
        ]
      }
    ]
  },
  "17:95": {
    "sections": [
      {
        "h": {
          "en": "Beneath a List of Demands",
          "bn": "দাবির তালিকার নিচে"
        },
        "p": [
          {
            "en": "The verses before this one record a run of demands put to the Prophet ﷺ in Makkah, from 17:90 to 17:93: springs and gardens, the sky falling in pieces, a house of gold, a climb into heaven and a book brought down to be read. 17:93 closes the list with the reply he is told to give: glory be to my Lord, was I ever anything but a human messenger? As-Sa'di reads that reply as saying that nothing of the matter lies in his hand. Allah, he adds, is far above having His rulings and signs follow their whims.",
            "bn": "এর আগের আয়াতগুলোতে ১৭:৯০ থেকে ১৭:৯৩ পর্যন্ত মক্কায় নবী ﷺ-এর সামনে তোলা একের পর এক দাবির বিবরণ আছে: ঝর্ণা আর বাগান, আকাশ টুকরো টুকরো হয়ে ভেঙে পড়া, সোনার ঘর, আসমানে চড়ে যাওয়া, আর পড়ার মতো একখানা কিতাব নামিয়ে আনা। তালিকা শেষ হয় ১৭:৯৩ আয়াতে, যেখানে তাঁকে জবাব শিখিয়ে দেওয়া হয়: আমার রব পবিত্র, আমি কি একজন মানুষ রসূল ছাড়া আর কিছু? সা'দীর ব্যাখ্যায় এ জবাবের মানে, বিষয়টার কিছুই তাঁর হাতে নেই। তিনি আরও বলেন, আল্লাহর বিধান আর নিদর্শন ওদের খেয়ালখুশির পেছনে চলবে, এ থেকে আল্লাহ বহু ঊর্ধ্বে।"
          },
          {
            "en": "17:94 then names what really stood in the way. Nothing kept people from believing, when guidance came to them, except that they said: has Allah sent a human as messenger? At-Tabari, al-Baghawi and al-Muyassar each add that they said it out of ignorance. Al-Baghawi spells out the objection as the disbelievers voiced it: we will not believe you, because you are a human; why did Allah not send us an angel? Allah answered them, he says, with the verse that follows. 17:95 is that answer, given in fourteen Arabic words.",
            "bn": "এরপর ১৭:৯৪ আয়াত জানিয়ে দেয়, আসল বাধাটা কোথায় ছিল। হিদায়াত আসার পরও মানুষকে ঈমান থেকে আটকে রেখেছিল কেবল তাদের এই কথা: আল্লাহ কি একজন মানুষকে রসূল করে পাঠালেন? তাবারী, বাগাভী ও মুয়াসসার তিনজনই যোগ করেন, কথাটা তারা বলেছিল অজ্ঞতা থেকে। কাফিররা আপত্তিটা কীভাবে তুলত, বাগাভী তা খুলে বলেন: তুমি মানুষ, তাই আমরা তোমাকে মানব না; আল্লাহ আমাদের কাছে একজন ফেরেশতা পাঠালেন না কেন? তাঁর কথায়, আল্লাহ এর জবাব দিয়েছেন পরের আয়াতে। ১৭:৯৫ সেই জবাব, আরবিতে মাত্র চৌদ্দ শব্দে।"
          }
        ]
      },
      {
        "h": {
          "en": "Basharan Rasulan, Malakan Rasulan",
          "bn": "মানুষ রসূল, ফেরেশতা রসূল"
        },
        "p": [
          {
            "en": "Qul: say. Once more the Prophet ﷺ is handed the words of his reply. Law kana fi l-ardi mala'ikatun: if there were on the earth angels. Yamshuna mutma'innin: walking, settled and at ease. La-nazzalna 'alayhim mina s-sama'i malakan rasulan: We would surely have sent down to them from the sky an angel as messenger. The sending is spoken in Allah's own voice, We. The verse does not claim that an angel could never be sent as a messenger. It states the condition under which one would be.",
            "bn": "কুল: বলো। নবী ﷺ-কে আবারও জবাবের ভাষা শিখিয়ে দেওয়া হচ্ছে। লাও কানা ফিল আরদি মালাইকাতুন: যদি পৃথিবীতে ফেরেশতারা থাকত। ইয়ামশূনা মুতমাইন্নীন: স্থির হয়ে, নিশ্চিন্তে চলাফেরা করত। লানাযযালনা আলাইহিম মিনাস সামাই মালাকান রসূলা: তবে অবশ্যই আমি আকাশ থেকে তাদের কাছে একজন ফেরেশতাকে রসূল করে নামাতাম। পাঠানোর কথাটা আল্লাহ বলছেন নিজের মুখে, 'আমি' বলে। আয়াত এ দাবি করে না যে ফেরেশতাকে কখনোই রসূল করে পাঠানো যায় না। কোন অবস্থায় পাঠানো হতো, আয়াত সেটাই জানিয়ে দেয়।"
          },
          {
            "en": "Read beside its neighbours, the phrasing is deliberate. In 17:93 the Prophet ﷺ calls himself basharan rasulan, a human messenger. In 17:94 the objectors take the same two words and turn them into a question of disbelief: has Allah sent basharan rasulan? 17:95 answers with malakan rasulan, an angel messenger, in the same shape. The noun before rasulan changes with the people addressed, while the office of messenger stays the same. Al-Muyassar draws the rule in plain words: the people of the earth are human, so their messenger ought to be of their kind.",
            "bn": "পাশের আয়াতগুলোর সঙ্গে মিলিয়ে পড়লে বোঝা যায়, শব্দ বাছাই এখানে সচেতন। ১৭:৯৩ আয়াতে নবী ﷺ নিজেকে বলছেন বাশারান রসূলা, মানুষ রসূল। ১৭:৯৪ আয়াতে আপত্তিকারীরা ঠিক এই দুটি শব্দ নিয়েই অবিশ্বাসের প্রশ্ন তোলে: আল্লাহ কি বাশারান রসূলা পাঠালেন? ১৭:৯৫ একই গড়নে জবাব দেয় মালাকান রসূলা দিয়ে, ফেরেশতা রসূল। রসূল শব্দের আগের বিশেষ্যটা বদলায় শ্রোতা কারা তার ওপর নির্ভর করে। রিসালাতের দায়িত্বটা একই থাকে। মুয়াসসার নিয়মটা সোজা কথায় বলে দেয়: পৃথিবীর বাসিন্দারা মানুষ, তাই তাদের রসূলও তাদের জাত থেকেই হওয়া উচিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is Able to See",
          "bn": "দেখার সামর্থ্য কার আছে"
        },
        "p": [
          {
            "en": "At-Tabari gives the fullest reasoning. Angels, he says, are seen by their own kind among the angels, and by those of the children of Adam whom Allah has singled out to see them. Everyone else is unable to see them. How, then, would angels be sent as messengers to people who cannot even see them in the forms in which Allah created them? So the messenger sent to humans is one of them, just as, had angels lived on the earth at ease, the messenger sent to them would have been an angel like them.",
            "bn": "সবচেয়ে বিস্তারিত যুক্তি দেন তাবারী। তিনি বলেন, ফেরেশতাদের দেখতে পায় তাদেরই মতো ফেরেশতারা, আর আদম সন্তানদের মধ্যে যাদের আল্লাহ এ দেখার জন্য বিশেষভাবে বেছে নিয়েছেন, তারা। বাকিরা তাদের দেখতে পারে না। তাহলে যারা ফেরেশতাদের আল্লাহর দেওয়া আসল আকৃতিতে দেখতেই পারে না, তাদের কাছে ফেরেশতাদের রসূল করে পাঠানো হবে কীভাবে? তাই মানুষের কাছে রসূল আসেন মানুষের মধ্য থেকে। ঠিক যেমন পৃথিবীতে ফেরেশতারা নিশ্চিন্তে বসবাস করলে তাদের কাছে পাঠানো রসূলও হতেন তাদেরই মতো একজন ফেরেশতা।"
          },
          {
            "en": "Al-Qurtubi reaches the same point and adds one thing. Allah has made known, he writes, that an angel is sent only to angels, because if an angel were sent to human beings they could not see him in the form in which he was created. It was the prophets whom Allah made able to do so, creating in them what they needed for it, so that this would be a sign and a miracle. On his reading, the ability to look on an angel belongs to prophethood itself. It is not something an ordinary people could be asked to bear.",
            "bn": "কুরতুবীও একই সিদ্ধান্তে পৌঁছান, সঙ্গে একটা কথা যোগ করেন। তিনি লেখেন, আল্লাহ জানিয়ে দিয়েছেন যে ফেরেশতাকে পাঠানো হয় কেবল ফেরেশতাদের কাছে। কারণ মানুষের কাছে ফেরেশতা পাঠালে যে আকৃতিতে তাকে সৃষ্টি করা হয়েছে, সে আকৃতিতে মানুষ তাকে দেখতে পারত না। এ সামর্থ্য আল্লাহ দিয়েছেন নবীদের। তাঁদের ভেতরে তিনি এর উপযোগী শক্তি সৃষ্টি করে দিয়েছেন, যাতে তা হয় এক নিদর্শন ও মু'জিযা। কুরতুবীর এ ব্যাখ্যায় ফেরেশতাকে চোখে দেখতে পারা নবুওয়াতেরই অংশ। সাধারণ মানুষের কাছে এ ভার বহন করার দাবি করা যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Mutma'innin Holds",
          "bn": "মুতমাইন্নীন শব্দের ভেতরে"
        },
        "p": [
          {
            "en": "The condition turns on one word, mutma'innin, which the translation here renders as walking securely. The commentators gloss it in more than one direction. Al-Baghawi reads it as mustawtinin muqimin: making the earth their home and staying on it. Ibn Kathir adds only the phrase just as you are on it, so the angels of the verse would be inhabitants of the earth in the way humans are. Ahsanul Bayaan, the Bengali tafsir in the app, takes the same line: if angels lived on the earth, their messenger for guidance would certainly be an angel.",
            "bn": "শর্তটা ঘুরছে একটি শব্দকে ঘিরে, মুতমাইন্নীন। এখানকার অনুবাদে তার অর্থ নিশ্চিন্তে নিরাপদে চলাফেরা করা। তাফসীরকারেরা শব্দটার ব্যাখ্যা দেন একাধিক দিক থেকে। বাগাভীর কাছে এর মানে মুস্তাওতিনীন মুকীমীন: পৃথিবীকে নিজেদের আবাস বানিয়ে সেখানে থেকে যাওয়া। ইবন কাসীর শুধু এটুকু যোগ করেন: যেমন তোমরা এখানে আছ। অর্থাৎ আয়াতের ফেরেশতারা হতো পৃথিবীর বাসিন্দা, ঠিক মানুষের মতো। অ্যাপের বাংলা তাফসীর আহসানুল বায়ানও একই পথে যায়: পৃথিবীতে যদি ফেরেশতারা বসবাস করত, তাদের হিদায়াতের জন্য রসূলও অবশ্যই ফেরেশতা হতো।"
          },
          {
            "en": "As-Sa'di takes the word another way: angels who would stand firm on seeing angels and receiving from them. Settledness here is the strength to remain in an angel's presence and take its message, the very strength humans lack. Ma'arif al-Qur'an draws a further implication from the phrase walking about in peace. It suggests, the commentary says, angels living on the earth alone and unable to go up to the heavens themselves. Had they been able to rise, there would have been no need to send a messenger down to the earth at all.",
            "bn": "সা'দী শব্দটা বোঝেন অন্যভাবে: এমন ফেরেশতা, যারা ফেরেশতাদের দেখে এবং তাদের কাছ থেকে বাণী গ্রহণ করে অবিচল থাকতে পারত। এখানে স্থিরতা মানে ফেরেশতার সামনে টিকে থাকার আর তার বার্তা নেওয়ার শক্তি, মানুষের যে শক্তি নেই। মাআরিফুল কুরআন 'শান্তিতে চলাফেরা' কথাটা থেকে আরেকটি ইঙ্গিত টানে। তার মতে এতে বোঝা যায়, সেই ফেরেশতারা থাকত কেবল পৃথিবীতেই, নিজেরা আসমানে উঠে যেতে পারত না। তারা উঠতে পারলে পৃথিবীতে রসূল পাঠানোর কোনো প্রয়োজনই থাকত না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Heart Leans to Its Kind",
          "bn": "মন টানে নিজের জাতের দিকে"
        },
        "p": [
          {
            "en": "Why must the messenger match the people? The commentators give reasons that sit together without strain. Al-Baghawi: because the heart inclines more to its own kind than to another kind. Al-Muyassar: so that they can address him and understand his words. As-Sa'di, on the verse before, calls it a mercy that Allah sent them a human from among them, since they could not bear to receive from angels. Ibn Kathir closes his comment on this verse with Allah's purpose in plain terms: since you are human, We sent among you messengers from yourselves, as a kindness and a mercy.",
            "bn": "রসূলকে কেন মানুষের জাতেরই হতে হবে? তাফসীরকারেরা যে কারণগুলো দেখান, সেগুলো একটা আরেকটার সঙ্গে দিব্যি মিলে যায়। বাগাভী বলেন, কারণ অন্য জাতের চেয়ে নিজের জাতের দিকেই মন বেশি ঝোঁকে। মুয়াসসার বলে, যাতে মানুষ তাঁর সঙ্গে কথা বলতে পারে আর তাঁর কথা বুঝতে পারে। সা'দী আগের আয়াতের ব্যাখ্যায় একে আল্লাহর রহমত বলেন যে তিনি তাদের কাছে তাদেরই মধ্য থেকে একজন মানুষ পাঠিয়েছেন, কেননা ফেরেশতাদের কাছ থেকে বাণী নেওয়ার সাধ্য তাদের নেই। ইবন কাসীর এ আয়াতের আলোচনা শেষ করেন আল্লাহর উদ্দেশ্যটা সোজা কথায় বলে: তোমরা মানুষ, তাই তোমাদের মধ্যে তোমাদের থেকেই রসূল পাঠিয়েছি, দয়া ও রহমত হিসেবে।"
          },
          {
            "en": "On 17:94 Ibn Kathir shows how old the objection is. He cites the people who wondered that revelation came to a man from among them (10:2); those who said, shall humans guide us? (64:6); Pharaoh and his chiefs asking whether they should believe two men like themselves (23:47); and the nations who told their messengers, you are only humans like us (14:10). The verses on this, he adds, are many. He then sets beside them 3:164, 9:128, 2:151 and 2:152, verses that present a messenger from among the people themselves as a favour.",
            "bn": "১৭:৯৪ আয়াতের আলোচনায় ইবন কাসীর দেখান, আপত্তিটা কত পুরনো। তিনি উদ্ধৃত করেন সেই লোকদের কথা, যারা অবাক হয়েছিল যে তাদেরই একজন পুরুষের কাছে ওহী এসেছে (১০:২)। যারা বলেছিল, মানুষ কি আমাদের পথ দেখাবে? (৬৪:৬)। ফিরআউন ও তার সভাসদদের কথা, যারা প্রশ্ন তুলেছিল, আমাদেরই মতো দুজন মানুষের ওপর কি ঈমান আনব? (২৩:৪৭)। আর সেই জাতিগুলোর কথা, যারা তাদের রসূলদের বলেছিল, তোমরা তো আমাদের মতোই মানুষ (১৪:১০)। তিনি যোগ করেন, এ বিষয়ে আয়াত অনেক। তারপর পাশে রাখেন ৩:১৬৪, ৯:১২৮, ২:১৫১ ও ২:১৫২, যে আয়াতগুলো মানুষের নিজেদের মধ্য থেকে রসূল আসাকে অনুগ্রহ হিসেবে তুলে ধরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Answered Before in al-An'am",
          "bn": "আনআমে আগেই এসেছে জবাব"
        },
        "p": [
          {
            "en": "Al-Qurtubi notes that a counterpart to this verse has already come in al-An'am: they said, why has an angel not been sent down to him? Had We sent down an angel, the matter would have been decided (6:8); and had We made him an angel, We would have made him a man (6:9). The same demand recurs elsewhere. In 25:7 they ask what kind of messenger eats food and walks in the markets, and why no angel was sent down to warn alongside him. In 41:14, in the account of 'Ad and Thamud, the reply to the messengers is: had our Lord willed, He would have sent down angels.",
            "bn": "কুরতুবী জানান, এ আয়াতের সমতুল্য আয়াত আগেই এসেছে সূরা আনআমে: তারা বলে, তার কাছে কোনো ফেরেশতা নামানো হলো না কেন? আমি ফেরেশতা নামালে বিষয়টার চূড়ান্ত ফায়সালাই হয়ে যেত (৬:৮)। আর তাকে ফেরেশতা বানালেও মানুষের আকৃতিতেই বানাতাম (৬:৯)। একই দাবি অন্য জায়গাতেও এসেছে। ২৫:৭ আয়াতে তারা প্রশ্ন তোলে, এ কেমন রসূল যে খাবার খায়, বাজারে হাঁটে, তার সঙ্গে সতর্ককারী হয়ে কোনো ফেরেশতা নামল না কেন? আর ৪১:১৪ আয়াতে আদ ও সামূদের বিবরণে রসূলদের দেওয়া জবাব: আমাদের রব চাইলে তো ফেরেশতাই নামাতেন।"
          },
          {
            "en": "On 6:9 al-Qurtubi explains why even an angel in human shape would not have settled the matter. Every kind is at ease with its own kind and shies away from another, he writes. A messenger in angel form would have made people recoil from him, and dread of his speech would have kept them from questioning him. Yet had the angel been moved into a form like theirs, so that they could be at ease with him, they would have said: you are no angel, only a human, and we will not believe you. They would have been back where they started.",
            "bn": "৬:৯ আয়াতের ব্যাখ্যায় কুরতুবী বুঝিয়ে বলেন, মানুষের আকৃতিতে ফেরেশতা এলেও কেন বিষয়টার মীমাংসা হতো না। তাঁর কথায়, প্রত্যেক জাত নিজের জাতের সঙ্গে স্বস্তি পায়, অন্য জাত থেকে দূরে সরে যায়। ফেরেশতার আকৃতিতে রসূল এলে মানুষ তাঁর কাছ থেকে পালাত, তাঁর কথার ভয়ে তাঁকে কিছু জিজ্ঞেসও করতে পারত না। আবার মানুষ যেন স্বস্তি পায়, সে জন্য ফেরেশতাকে তাদের মতো আকৃতিতে আনা হলে তারা বলত: তুমি ফেরেশতা নও, মানুষ মাত্র, তাই তোমাকে আমরা মানব না। ফলে তারা ফিরে যেত ঠিক আগের জায়গায়।"
          }
        ]
      },
      {
        "h": {
          "en": "An Angel in a Man's Form",
          "bn": "মানুষের রূপে ফেরেশতা"
        },
        "p": [
          {
            "en": "No source fetched for this verse attaches a hadith to it, and none reports an occasion of revelation for it. Al-Qurtubi, on the parallel in 6:9, recalls that angels came to the prophets in human form: to Ibrahim (AS) and Lut (AS) in the form of men, and Jibril (AS) to the Prophet ﷺ in the form of Dihya al-Kalbi. A general narration, not attached to 17:95, lets the Prophet ﷺ describe in his own words how the angel reached him, and it is quoted here whole across two paragraphs.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো আনা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, কোনো শানে নুযূলও বলেনি। কুরতুবী ৬:৯ আয়াতের আলোচনায় মনে করিয়ে দেন, ফেরেশতারা নবীদের কাছে মানুষের রূপে আসতেন। ইবরাহীম (আঃ) ও লূত (আঃ)-এর কাছে তারা এসেছিলেন মানুষের আকৃতিতে, আর জিবরীল (আঃ) নবী ﷺ-এর কাছে এসেছিলেন দিহইয়া কালবীর রূপে। একটি সাধারণ বর্ণনা, যা ১৭:৯৫ আয়াতের সঙ্গে যুক্ত নয়, নবী ﷺ-এর নিজের মুখে জানায় ফেরেশতা কীভাবে তাঁর কাছে আসতেন। বর্ণনাটি এখানে পুরোটাই দেওয়া হলো, দুই অনুচ্ছেদ জুড়ে।"
          },
          {
            "en": "Al-Bukhari records it in his Sahih (no. 2): Narrated 'Aisha: (the mother of the faithful believers) Al-Harith bin Hisham asked Allah's Messenger (ﷺ) \"O Allah's Messenger (ﷺ)! How is the Divine Inspiration revealed to you?\" Allah's Messenger (ﷺ) replied, \"Sometimes it is (revealed) like the ringing of a bell, this form of Inspiration is the hardest of all and then this state passes off after I have grasped what is inspired. Sometimes the Angel comes in the form of a man and talks to me and I grasp whatever he says.\"",
            "bn": "বুখারী তাঁর সহীহ গ্রন্থে (নং ২) বর্ণনাটি এনেছেন: উম্মুল মু'মিনীন আয়েশা (রাঃ) থেকে বর্ণিত, হারিস ইবন হিশাম (রাঃ) আল্লাহর রসূল ﷺ-কে জিজ্ঞেস করলেন: হে আল্লাহর রসূল, আপনার কাছে ওহী কীভাবে আসে? আল্লাহর রসূল ﷺ বললেন: কখনো তা আসে ঘণ্টার ঝনঝন শব্দের মতো, আর এটাই আমার ওপর সবচেয়ে কঠিন। তারপর তা আমার কাছ থেকে সরে যায়, আর ততক্ষণে তিনি যা বলেছেন তা আমি আয়ত্ত করে ফেলি। আবার কখনো ফেরেশতা আমার সামনে মানুষের রূপ ধরে আসেন, আমার সঙ্গে কথা বলেন, আর তিনি যা বলেন আমি তা আয়ত্ত করে নিই।"
          },
          {
            "en": "The narration ends: 'Aisha added: Verily I saw the Prophet (ﷺ) being inspired divinely on a very cold day and noticed the sweat dropping from his forehead (as the Inspiration was over). It is not a commentary on this verse, and no source fetched here links the two. Read beside it, though, it shows how heavy the angel's coming was even for him who was chosen to receive it, and how, in a man's form, the angel spoke and was understood.",
            "bn": "বর্ণনার শেষে আয়েশা (রাঃ) বলেন: প্রচণ্ড শীতের দিনে আমি তাঁর ওপর ওহী নাযিল হতে দেখেছি। ওহী শেষ হয়ে গেলে দেখতাম, তাঁর কপাল থেকে ঘাম ঝরে পড়ছে। বর্ণনাটি এ আয়াতের তাফসীর নয়, আর এখানে আনা কোনো উৎসও দুটিকে একসঙ্গে জোড়েনি। তবু পাশাপাশি পড়লে বোঝা যায়, যাঁকে বাণী গ্রহণের জন্য বেছে নেওয়া হয়েছিল, তাঁর ওপরও ফেরেশতার আগমন কত ভারী ছিল। আর মানুষের রূপে এলে ফেরেশতা কথা বলতেন, তাঁর কথা বোঝাও যেত।"
          }
        ]
      },
      {
        "h": {
          "en": "A Witness Between Me and You",
          "bn": "আমার ও তোমাদের মাঝে সাক্ষী"
        },
        "p": [
          {
            "en": "The next verse closes the exchange without a further argument: say, Allah suffices as a witness between me and you; He is ever, of His servants, Aware and Seeing (17:96). At-Tabari reads it as said to those who asked whether Allah had sent a human as messenger, and calls Allah the best of those who suffice, and the judge. Al-Muyassar names what He bears witness to: my truthfulness and the reality of my prophethood. Ibn Kathir and as-Sa'di both reason that, had the Prophet ﷺ forged anything against Allah, Allah would have punished him, drawing on 69:44 to 69:46.",
            "bn": "পরের আয়াত নতুন কোনো যুক্তি না এনেই কথোপকথনের ইতি টানে: বলো, আমার ও তোমাদের মাঝে সাক্ষী হিসেবে আল্লাহই যথেষ্ট; তিনি তাঁর বান্দাদের সম্পর্কে সব জানেন, সব দেখেন (১৭:৯৬)। তাবারীর মতে কথাটা বলা হয়েছে তাদের উদ্দেশে, যারা প্রশ্ন তুলেছিল আল্লাহ কি মানুষকে রসূল করে পাঠালেন। তিনি বলেন, আল্লাহই সবচেয়ে উত্তম যথেষ্টকারী এবং বিচারক। মুয়াসসার বলে দেয়, কোন বিষয়ে তাঁর সাক্ষ্য: আমার সত্যবাদিতা আর আমার নবুওয়াতের সত্যতা। ইবন কাসীর ও সা'দী দুজনেই যুক্তি দেন, নবী ﷺ আল্লাহর নামে কিছু বানিয়ে বললে আল্লাহ তাঁকে শাস্তি দিতেন। এ কথায় দুজনেই ৬৯:৪৪ থেকে ৬৯:৪৬ আয়াতের আশ্রয় নেন।"
          },
          {
            "en": "These verses answer a stance taken by the Prophet's opponents in Makkah, and the Qur'an reports it as their objection. They describe what the text describes. They license nothing against any living person or community, and they give no one leave to brand a neighbour as one of those who said it. 17:96 itself points the other way: the Prophet ﷺ is told to leave the judgement between himself and them to Allah, who knows His servants and sees them.",
            "bn": "এ আয়াতগুলো মক্কায় নবী ﷺ-এর বিরোধীদের একটি অবস্থানের জবাব, আর কুরআন সেটাকে তাদের আপত্তি হিসেবেই উদ্ধৃত করেছে। আয়াত যা বর্ণনা করে, কেবল তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। প্রতিবেশীকে ওই আপত্তিকারীদের একজন বলে দাগিয়ে দেওয়ার অধিকারও কাউকে দেয় না। ১৭:৯৬ আয়াত নিজেই উল্টো দিকে ইশারা করে: নবী ﷺ-কে বলা হচ্ছে, তাঁর ও তাদের মাঝের ফায়সালা আল্লাহর হাতে ছেড়ে দিতে, যিনি তাঁর বান্দাদের জানেন এবং দেখেন।"
          }
        ]
      },
      {
        "h": {
          "en": "An Example Within Reach",
          "bn": "নাগালের ভেতরের আদর্শ"
        },
        "p": [
          {
            "en": "What makes a human messenger a mercy rather than a lesser gift? The sources fetched for this verse answer in practical terms: people can see him, address him, understand him and receive from him. Ahsanul Bayaan, on 17:94, describes what the objectors could not accept: a man who walks as they walk, eats and drinks as they do, and is bound by kinship as they are. Those very things are what make him possible to follow. A messenger who never ate, tired or grieved would leave a human being nothing to copy.",
            "bn": "মানুষ রসূল কেন রহমত, কম মূল্যের কোনো দান নয়? এ আয়াতের জন্য আনা উৎসগুলো জবাব দেয় একেবারে বাস্তব ভাষায়: মানুষ তাঁকে দেখতে পারে, তাঁর সঙ্গে কথা বলতে পারে, তাঁকে বুঝতে পারে, তাঁর কাছ থেকে শিখতে পারে। আহসানুল বায়ান ১৭:৯৪ আয়াতের ব্যাখ্যায় বলে, আপত্তিকারীরা কী মানতে পারছিল না: এমন একজন মানুষ রসূল হবেন, যিনি তাদের মতো চলাফেরা করেন, তাদের মতোই খান-পান করেন, তাদের মতোই আত্মীয়তার বাঁধনে বাঁধা। অথচ ঠিক এগুলোর কারণেই তাঁকে অনুসরণ করা যায়। যে রসূল কখনো খেতেন না, ক্লান্ত হতেন না, কষ্ট পেতেন না, তাঁর কাছ থেকে মানুষের নকল করার মতো কিছুই থাকত না।"
          },
          {
            "en": "Twice the Qur'an has the Prophet ﷺ say, I am only a human like you, to whom it is revealed (18:110, 41:6). The objection in 17:94 treated his humanity as a defect; the answer in 17:95 shows it to be the point. For a reader today the lesson comes close. It is easy to honour the Prophet ﷺ so highly that following him starts to seem out of reach, or to wait for something extraordinary before changing anything. The verse removes both excuses. The guide was sent near enough to follow.",
            "bn": "কুরআনে দুবার নবী ﷺ-কে দিয়ে বলানো হয়েছে: আমি তো তোমাদের মতোই একজন মানুষ, আমার কাছে ওহী আসে (১৮:১১০, ৪১:৬)। ১৭:৯৪ আয়াতের আপত্তি তাঁর মানুষ হওয়াকে দোষ ভেবেছিল। ১৭:৯৫ আয়াতের জবাব দেখিয়ে দেয়, আসল কথাটাই ওখানে। আজকের পাঠকের জন্য শিক্ষাটা খুব কাছের। নবী ﷺ-কে এত উঁচুতে তুলে সম্মান করা সহজ যে তাঁকে অনুসরণ করাটাই নাগালের বাইরে মনে হতে থাকে। কিংবা কিছু বদলানোর আগে অসাধারণ কিছুর অপেক্ষায় বসে থাকাও সহজ। আয়াত দুটি অজুহাতই কেড়ে নেয়। পথপ্রদর্শককে পাঠানো হয়েছে এতটা কাছে, যেন তাঁকে অনুসরণ করা যায়।"
          }
        ]
      }
    ]
  },
  "17:97": {
    "sections": [
      {
        "h": {
          "en": "Where the Passage Turns",
          "bn": "যেখানে আলোচনা মোড় নেয়"
        },
        "p": [
          {
            "en": "The verses just before this one stack the demands of the Makkan deniers one on another: bring us a gushing spring, a garden of palms, a house of gold, or climb into the sky and bring down a book we can read (17:90 to 17:93). Each was answered, and then 17:96 closed the argument with a witness, that it is enough for Allah to stand as witness between the Prophet and them. Verse 97 draws the line under the whole exchange. After every sign and every reply, whether a person ends up guided or astray rests with Allah alone.",
            "bn": "ঠিক আগের আয়াতগুলো মক্কার অস্বীকারকারীদের একের পর এক দাবি সাজিয়ে রাখে: আমাদের জন্য ঝর্ণা বইয়ে দাও, খেজুরের বাগান দাও, স্বর্ণের ঘর দাও, কিংবা আকাশে উঠে এমন এক কিতাব নামিয়ে আনো যা আমরা পড়তে পারি (১৭:৯০ থেকে ১৭:৯৩)। প্রতিটির জবাব এসেছে, এরপর ১৭:৯৬ আয়াত এক সাক্ষী দিয়ে আলোচনা শেষ করে: নবী ﷺ ও তাদের মাঝে আল্লাহর সাক্ষ্যই যথেষ্ট। ৯৭ আয়াত গোটা কথোপকথনের নিচে দাগ টেনে দেয়। সব নিদর্শন আর সব জবাবের পর একজন মানুষ পথপ্রাপ্ত হবে না পথভ্রষ্ট, তা কেবল আল্লাহর হাতে।"
          },
          {
            "en": "This is why Ibn Kathir opens his comment on the same note: guidance and misguidance rest in the hands of Allah, and none can put back His judgement. Whoever He guides cannot be led astray, and whoever He leaves to stray finds no one to guide him instead. Ibn Kathir ties it to a twin verse, that whom Allah guides is the rightly guided, but whom He sends astray will find no guiding friend to lead him (18:17). The line is not neutral reporting. It names the place where the outcome is settled.",
            "bn": "এ কারণেই ইবন কাসীর একই সুরে তাঁর ব্যাখ্যা শুরু করেন: হেদায়েত ও গুমরাহি আল্লাহর হাতে, তাঁর ফয়সালা কেউ ফিরিয়ে দিতে পারে না। যাকে তিনি পথ দেখান, কেউ তাকে বিভ্রান্ত করতে পারে না, আর যাকে তিনি পথভ্রষ্ট হতে দেন, তাকে পথ দেখানোর কেউ থাকে না। ইবন কাসীর একে যুক্ত করেন এর যমজ এক আয়াতের সঙ্গে, আল্লাহ যাকে পথ দেখান সে-ই পথপ্রাপ্ত, আর যাকে তিনি পথভ্রষ্ট করেন তার জন্য পথ দেখানো কোনো অভিভাবক পাওয়া যাবে না (১৮:১৭)। কথাটা নিছক খবর নয়। এটি বলে দেয় ফয়সালা কোথায় হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Guidance Held in One Hand",
          "bn": "হেদায়েত থাকে এক হাতে"
        },
        "p": [
          {
            "en": "At-Tabari reads the first clause closely. Whoever Allah guides to faith in Him, and to believing His Messenger and what he brought from his Lord, and grants him success in it, is the one truly guided to the truth, not a man guided by anyone other than his Lord, for guidance is in Allah's hand. The wording matters. The guided person is not the one who found his own way and was later confirmed in it; he is the one Allah directed and enabled. Al-Qurtubi puts the same thought as a plain condition. Had Allah guided them, they would have been guided.",
            "bn": "তাবারী প্রথম অংশটি মন দিয়ে পড়েন। আল্লাহ যাকে তাঁর প্রতি ঈমানের দিকে, তাঁর রাসূল ও রাসূল যা এনেছেন তা মেনে নেওয়ার দিকে পরিচালিত করেন এবং সে কাজে তাওফিক দেন, সে-ই সত্যের দিকে সত্যিকার পথপ্রাপ্ত, তার রব ছাড়া অন্য কারও দেখানো পথে নয়, কারণ হেদায়েত আল্লাহরই হাতে। শব্দগুলো গুরুত্বপূর্ণ। পথপ্রাপ্ত সে নয় যে নিজেই পথ খুঁজে নিয়ে পরে তাতে থিতু হয়েছে, বরং সে যাকে আল্লাহ পথ দেখিয়েছেন ও সামর্থ্য দিয়েছেন। কুরতুবী একই কথা এক সরল শর্তে বলেন। আল্লাহ যদি তাদের পথ দেখাতেন, তারা পথ পেত।"
          },
          {
            "en": "As-Sa'di sets the whole verse under one heading: Allah alone possesses guidance and misguidance. When He guides a person, He eases him toward what is easy and turns him from what is hard, so that the man becomes guided in truth and not merely in name. Read this way, guidance is not a verdict passed on a finished character. It is a help given along the road, a smoothing of the path so that the next step becomes possible. The one who walks it has been carried as much as he has walked, and that is exactly what leaves no room for pride.",
            "bn": "সাদী গোটা আয়াতকে এক শিরোনামের নিচে রাখেন: হেদায়েত ও গুমরাহি একমাত্র আল্লাহরই এখতিয়ার। তিনি যখন কাউকে পথ দেখান, তখন তাকে সহজের দিকে সহজ করে দেন আর কঠিন থেকে সরিয়ে রাখেন, যাতে সে নামমাত্র নয়, সত্যিকারভাবেই পথপ্রাপ্ত হয়। এভাবে পড়লে হেদায়েত কোনো গড়ে-ওঠা চরিত্রের উপর দেওয়া রায় নয়। এ পথের মধ্যে দেওয়া এক সাহায্য, পথটা মসৃণ করে দেওয়া যাতে পরের পা ফেলা সম্ভব হয়। যে এ পথে চলে, সে যতটা হেঁটেছে ততটাই তাকে বয়ে নেওয়া হয়েছে। ঠিক এখানেই অহংকারের কোনো জায়গা থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Left to One's Own Self",
          "bn": "নিজের হাতে ছেড়ে দেওয়া"
        },
        "p": [
          {
            "en": "The second clause turns the picture over. At-Tabari glosses whoever He sends astray as whoever Allah abandons to being away from the truth, failing him in reaching it, not granting him the success He gave the other. The verb he reaches for is that of khidhlan, the withdrawal of support, rather than a shove into error. As-Sa'di and the Muyassar sharpen it with a single phrase that recurs across the commentaries: Allah leaves such a person to himself. He entrusts the man to his own devices and stands back, and that abandonment is itself the losing of the road.",
            "bn": "দ্বিতীয় অংশটি ছবিটা উল্টে দেয়। তাবারী পথভ্রষ্ট করার ব্যাখ্যায় বলেন, আল্লাহ যাকে সত্য থেকে দূরে ছেড়ে দেন, তাতে পৌঁছাতে তাকে সাহায্য থেকে বঞ্চিত করেন, অন্যজনকে যে তাওফিক দিয়েছেন তা তাকে দেন না। তিনি যে শব্দটি বেছে নেন তা খিযলান, অর্থাৎ সাহায্য তুলে নেওয়া, ভুলের দিকে ধাক্কা দেওয়া নয়। সাদী ও মুয়াসসার তা আরও স্পষ্ট করেন এক কথায়, যা তাফসীরগুলোতে ঘুরেফিরে আসে: আল্লাহ এমন মানুষকে তার নিজের হাতে ছেড়ে দেন। তাকে নিজের ভরসায় রেখে সরে দাঁড়ান, আর এই ছেড়ে দেওয়াই তো পথ হারানো।"
          },
          {
            "en": "That phrase is where the commentators locate the verse's justice, and they do not push past what the text says. To be left to oneself is already the ruin, because before God none is sufficient for himself. As-Sa'di ends his comment by insisting on the balance: Allah did not wrong them, and their straying is the recompense of a disbelief that was their own. Misguidance here meets a turning away; it is not an arbitrary sentence passed on the innocent. The commentators hold guidance-as-gift and straying-as-desert together, and leave the deeper question of decree exactly where the verse leaves it.",
            "bn": "এই কথাটির মধ্যেই তাফসীরকারেরা আয়াতের ইনসাফ খুঁজে পান, আর আয়াত যা বলে, তার বাইরে যান না। নিজের হাতে ছেড়ে দেওয়াটাই তো ধ্বংস, কারণ আল্লাহর সামনে কেউ নিজের জন্য যথেষ্ট নয়। সাদী তাঁর ব্যাখ্যা শেষ করেন এই ভারসাম্যের ওপর জোর দিয়ে: আল্লাহ তাদের ওপর জুলুম করেননি, তাদের পথভ্রষ্টতা তাদের নিজেদেরই কুফরির প্রতিফল। এখানে গুমরাহি আসে মুখ ফিরিয়ে নেওয়ার জবাবে; নির্দোষের ওপর চাপানো খেয়ালি রায় এটা নয়। তাফসীরকারেরা দুটো কথা একসঙ্গে ধরে রাখেন: হেদায়েত আল্লাহর দান, আর গুমরাহি মানুষের প্রাপ্য। তাকদিরের গভীর প্রশ্নটা তাঁরা ঠিক সেখানেই রেখে দেন, যেখানে আয়াত রেখেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Guardian But Him",
          "bn": "তিনি ছাড়া কোনো অভিভাবক নেই"
        },
        "p": [
          {
            "en": "You will never find for them protectors besides Him. At-Tabari reads the protectors here as helpers, allies who might rescue them from Allah when He wills to punish them. Ibn Kathir hears it a little differently, as protecting friends who could guide them where Allah has not, and as-Sa'di as a patron who might shield a man from Allah's punishment. The readings converge on one loss. Whatever a person leans on in place of Allah, whether ally, patron, or the power he trusted, is shown unable to reach him at the single moment it would have mattered.",
            "bn": "তুমি কখনো তাঁকে ছাড়া তাদের জন্য কোনো অভিভাবক পাবে না। তাবারী এখানে অভিভাবক বলতে বোঝেন সাহায্যকারী, এমন সঙ্গী যারা আল্লাহ শাস্তি দিতে চাইলে তাদের বাঁচাতে পারত। ইবন কাসীর একটু ভিন্নভাবে বোঝেন: এমন রক্ষাকারী বন্ধু, যারা আল্লাহ যাকে পথ দেখাননি তাকে পথ দেখাতে পারত। আর সাদী বোঝেন এমন পৃষ্ঠপোষক, যে আল্লাহর শাস্তি থেকে মানুষকে আড়াল করতে পারত। সব ব্যাখ্যা এসে মেলে একই ক্ষতিতে। আল্লাহর বদলে মানুষ যার ওপরই ভরসা করুক, সঙ্গী হোক, পৃষ্ঠপোষক হোক, কিংবা যে ক্ষমতায় সে আস্থা রেখেছিল, যে একটিমাত্র মুহূর্তে সত্যিই দরকার ছিল, তখন কেউই তার কাছে পৌঁছাতে পারে না।"
          },
          {
            "en": "This is aimed straight at the deniers of the passage. They had their chiefs, their gods, their standing and their wealth, and they spoke as men who were covered on every side. The verse tells them the cover is nothing. Ibn Kathir frames the whole line as Allah's account of how His rule runs through His creation, with no one able to send His judgement back. A protector who cannot protect against the only One who judges is not a protector at all, and the verse quietly strips the word down to that bare truth.",
            "bn": "কথাটা সরাসরি এই আলোচনার অস্বীকারকারীদের দিকে তাক করা। তাদের ছিল সরদার, ছিল উপাস্য, ছিল মান-মর্যাদা আর ধন-সম্পদ, আর তারা কথা বলত এমন মানুষের মতো যাদের চারপাশ ঢাকা। আয়াত তাদের বলে, সে ঢাকা কিছুই নয়। ইবন কাসীর গোটা বাক্যটিকে দেখেন আল্লাহর সৃষ্টির উপর তাঁর শাসন কীভাবে চলে তার বিবরণ হিসেবে, যেখানে তাঁর ফয়সালা ফেরানোর কেউ নেই। যে অভিভাবক একমাত্র বিচারকের বিরুদ্ধে রক্ষা করতে পারে না, সে তো অভিভাবকই নয়, আর আয়াত নিঃশব্দে শব্দটিকে সেই খালি সত্যে নামিয়ে আনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Gathered Upon Their Faces",
          "bn": "মুখের ভরে হাশর"
        },
        "p": [
          {
            "en": "And We will gather them on the Day of Resurrection upon their faces. A man asked, O Prophet of Allah, will the disbeliever be gathered on his face on the Day of Resurrection? He answered, Is not the One who made him walk on his two feet in this world able to make him walk on his face on the Day of Resurrection? The subnarrator Qatada added, Yes, by the might of our Lord. Anas reported it, and al-Bukhari and Muslim recorded it, so it is sound; the commentators cite it right here to explain the verse's image.",
            "bn": "আর ক্বিয়ামাতের দিন আমি তাদের একত্রিত করব তাদের মুখের ভরে। একজন লোক জিজ্ঞেস করল, হে আল্লাহর নবী, ক্বিয়ামাতের দিন কি কাফিরকে তার মুখের ভরে একত্রিত করা হবে? তিনি জবাব দিলেন, যিনি দুনিয়ায় তাকে দুই পায়ে চালিয়েছেন, তিনি কি ক্বিয়ামাতের দিন তাকে মুখের ভরে চালাতে সক্ষম নন? বর্ণনার এক রাবি ক্বাতাদা যোগ করেন, হ্যাঁ, আমাদের রবের ইজ্জতের কসম। আনাস (রাঃ) এটি বর্ণনা করেছেন, বুখারী ও মুসলিম এটি সংকলন করেছেন, তাই এটি সহীহ; তাফসীরকারেরা আয়াতের ছবি বোঝাতে ঠিক এখানেই এটি উল্লেখ করেন।"
          },
          {
            "en": "How should upon their faces be pictured? Al-Qurtubi records two readings. One takes it from an Arab idiom, where coming on the face means coming in haste, so it is a hurrying of them to Hell. The other, which he calls the sound view, is that they are dragged on their faces to the Fire, as is done in this world to one meant for utter humiliation. The hadith of Anas turns him toward the second, and al-Baghawi adds that they ward off with their faces every rough rise and thorn on the way. A life that refused to bow is gathered in the very posture of being brought lowest.",
            "bn": "মুখের ভরে, এই দৃশ্যটা কীভাবে বুঝব? কুরতুবী দুটি ব্যাখ্যা উল্লেখ করেন। একটি আরবি বাগধারা থেকে: মুখের ওপর আসা মানে তাড়াহুড়ো করে আসা, অর্থাৎ তাদের দ্রুত জাহান্নামের দিকে হাঁকিয়ে নেওয়া হবে। অন্যটিকে তিনি সঠিক মত বলেন: তাদের মুখের ওপর হিঁচড়ে আগুনের দিকে টেনে নেওয়া হবে, যেমন দুনিয়ায় কাউকে চরম অপমান করতে চাইলে করা হয়। আনাসের হাদিস তাঁকে দ্বিতীয় মতের দিকে ঝোঁকায়। আর বাগাভী যোগ করেন, পথের প্রতিটি উঁচু ঢিবি আর কাঁটা তারা মুখ দিয়েই ঠেকাবে। যে জীবন কখনো মাথা নোয়াতে চায়নি, তাকে হাশরে আনা হয় সবচেয়ে নিচু হওয়ার ভঙ্গিতেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Blind, Dumb and Deaf",
          "bn": "অন্ধ, বোবা ও বধির"
        },
        "p": [
          {
            "en": "Blind, dumb and deaf. At-Tabari notes the plain sense first: dumb is the loss of speech, as Qatada glossed it, and the three words name the loss of sight, speech and hearing. But he raises the obvious problem. Elsewhere the Qur'an says the criminals see the Fire and think they will fall into it (18:53), that they hear its raging and roaring (25:12), and that they cry out for their own destruction (25:13). How can the same people be blind, dumb and deaf here, yet seeing, hearing and speaking there?",
            "bn": "অন্ধ, বোবা ও বধির। তাবারী প্রথমে সোজা অর্থটি ধরেন: বোবা মানে কথা বলার শক্তি হারানো, যেমন ক্বাতাদা ব্যাখ্যা করেছেন, আর তিনটি শব্দ দৃষ্টি, বাক ও শ্রবণ হারানোকে বোঝায়। কিন্তু তিনি সামনে আনেন স্পষ্ট সমস্যাটি। কুরআন অন্যত্র বলে, অপরাধীরা আগুন দেখে আর ভাবে তারা তাতে পড়বে (১৮:৫৩), তারা তার ফুঁসে ওঠা ও গর্জন শোনে (২৫:১২), আর তারা নিজেদের ধ্বংস কামনা করে চিৎকার করে (২৫:১৩)। একই মানুষ এখানে অন্ধ, বোবা ও বধির, আবার সেখানে দেখে, শোনে ও কথা বলে, তা কী করে হয়?"
          },
          {
            "en": "The commentators give two answers and do not force one. The first is a matter of stages. They are gathered and driven to the standing in this stripped state, and their sight, hearing and speech are given back at other points, once they face the Fire itself. Al-Hasan places the blindness in the drive toward the standing, until they enter the Fire. Muqatil ties it to the moment they are told, Be despised in it and speak not to Me (23:108), after which the three faculties fall away together. On this reading the words describe a real condition at a real stage of the Day.",
            "bn": "তাফসীরকারেরা দুটি জবাব দেন, কোনোটিকে জোর করে চাপান না। প্রথম জবাব পর্যায়ের। দৃষ্টি, শ্রবণ ও বাকশক্তি কেড়ে নেওয়া এই অবস্থাতেই তাদের জড়ো করে হাশরের ময়দানের দিকে হাঁকিয়ে নেওয়া হয়। পরে অন্য সময়ে, যখন তারা আগুনের মুখোমুখি হয়, তখন এগুলো ফিরিয়ে দেওয়া হয়। হাসান অন্ধত্বকে রাখেন ময়দানের দিকে হাঁকিয়ে নেওয়ার সময়ে, আগুনে ঢোকার আগ পর্যন্ত। মুক্বাতিল একে জোড়েন সেই মুহূর্তের সঙ্গে, যখন তাদের বলা হয়, এতে লাঞ্ছিত হয়ে থাক আর আমার সঙ্গে কথা বোলো না (২৩:১০৮); এরপর তিনটি শক্তি একসঙ্গে চলে যায়। এ ব্যাখ্যায় শব্দগুলো সেই দিনের এক বাস্তব পর্যায়ের বাস্তব অবস্থা।"
          },
          {
            "en": "The second answer reads the three words against the life that earned them. Ibn Abbas takes blind as seeing nothing that would gladden them, dumb as unable to speak a single argument in their defence, and deaf as hearing nothing of any use. Ibn Kathir joins this to the world they came from: they were blind, dumb and deaf to the truth while they lived, and are raised so on the very Day they need those faculties most. The verse keeps both readings open, and both of them indict the same refusal.",
            "bn": "দ্বিতীয় জবাব তিনটি শব্দকে মেলায় সেই জীবনের সঙ্গে, যে জীবনের কারণে তাদের এ দশা। ইবন আব্বাস (রাঃ) বলেন, অন্ধ মানে খুশি হওয়ার মতো কিছুই না দেখা, বোবা মানে নিজেদের পক্ষে একটি যুক্তিও বলতে না পারা, আর বধির মানে কাজে আসে এমন কিছুই না শোনা। ইবন কাসীর এর সঙ্গে জোড়েন তাদের ফেলে আসা দুনিয়াকে: বেঁচে থাকতে তারা সত্যের ব্যাপারে অন্ধ, বোবা ও বধির ছিল, তাই ঠিক সেই দিনই তাদের এভাবে ওঠানো হয়, যেদিন এই শক্তিগুলো তাদের সবচেয়ে বেশি দরকার। আয়াত দুটি ব্যাখ্যাই খোলা রাখে, আর দুটোই একই প্রত্যাখ্যানকে কাঠগড়ায় দাঁড় করায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Fire Without Respite",
          "bn": "যে আগুন থামে না"
        },
        "p": [
          {
            "en": "Their refuge is Hell; every time it subsides, We increase for them the blaze. The commentators gather on the meaning of subsides. Ibn Abbas glosses it as calms and dies down, Mujahid as goes out, Qatada as grows weak, and at-Tabari as softens and abates, quoting an old line about a lamp that now dims and now shines. The increase is then an increase of flame, heat and glowing coal. So the fire appears to fail, and each time it does, it is fed once more.",
            "bn": "তাদের আবাস জাহান্নাম; যখনই তা নিস্তেজ হয়, আমি তাদের জন্য দহন বাড়িয়ে দিই। তাফসীরকারেরা নিস্তেজ হওয়ার অর্থে এসে মেলেন। ইবন আব্বাস (রাঃ) একে বলেন শান্ত হয়ে নিভে আসা, মুজাহিদ বলেন নিভে যাওয়া, ক্বাতাদা বলেন দুর্বল হওয়া, আর তাবারী বলেন কোমল হয়ে থিতিয়ে আসা, এক পুরনো কবিতার চরণ টেনে যেখানে প্রদীপ কখনো ম্লান হয় কখনো জ্বলে ওঠে। আর বাড়িয়ে দেওয়া মানে শিখা, তাপ আর জ্বলন্ত অঙ্গার বাড়িয়ে দেওয়া। তাই আগুন যেন নিভে আসে, আর যতবার তা হয়, ততবার একে আবার জ্বালানি দেওয়া হয়।"
          },
          {
            "en": "But the commentators are careful that this rising and falling is no relief. As-Sa'di reads subsides as the fire making ready to go out, and the increase as its being kindled afresh upon them, so that the punishment never lets up, they are not finished off by death, and nothing of it is lightened. Al-Qurtubi and al-Baghawi say the same: the calming of the blaze brings no decrease in their pains and no easing of the punishment, for Allah has said elsewhere that it is not lightened for them (43:75). The lull is a part of the torment, not a pause in it.",
            "bn": "কিন্তু তাফসীরকারেরা খেয়াল রাখেন যে এই ওঠানামা কোনো স্বস্তি নয়। সাদী নিস্তেজ হওয়াকে পড়েন আগুনের নিভে যাওয়ার প্রস্তুতি হিসেবে, আর বৃদ্ধিকে পড়েন তাদের উপর নতুন করে জ্বালিয়ে দেওয়া হিসেবে, যাতে শাস্তি কখনো থামে না, মৃত্যু দিয়ে তাদের শেষ করে দেওয়া হয় না, আর কিছুই লাঘব করা হয় না। কুরতুবী ও বাগাভী একই কথা বলেন: শিখা শান্ত হলেও তাদের যন্ত্রণায় কোনো কমতি আসে না, শাস্তিতে কোনো ছাড় হয় না, কারণ আল্লাহ অন্যত্র বলেছেন যে তাদের থেকে তা হালকা করা হবে না (৪৩:৭৫)। এই থমকে যাওয়াটা শাস্তিরই অংশ, তার মধ্যে বিরতি নয়।"
          },
          {
            "en": "Ibn Abbas gives the starkest image of what the subsiding really is. The fire blazes with them as its fuel until it has burned them away and nothing of them is left, and then it settles into glowing embers; that settling is its subsiding. When they are made a new creation, it takes them again. Qatada reads it alongside the renewing of skins, each burned skin replaced so that the punishment can be tasted afresh. Ibn Kathir closes on a warning verse of its own, So taste, We shall not increase you except in torment (78:30).",
            "bn": "ইবন আব্বাস (রাঃ) নিস্তেজ হওয়া আসলে কী, তার সবচেয়ে কঠিন ছবিটা দেন। আগুন তাদের জ্বালানি করে জ্বলতে থাকে যতক্ষণ না তাদের পুড়িয়ে শেষ করে, তাদের কিছুই আর বাকি থাকে না, এরপর তা জ্বলন্ত অঙ্গারে থিতিয়ে আসে; সেই থিতিয়ে আসাই তার নিস্তেজ হওয়া। যখন তাদের নতুন সৃষ্টি করে দেওয়া হয়, আগুন আবার তাদের ধরে। ক্বাতাদা একে পড়েন চামড়া নতুন করে দেওয়ার সঙ্গে মিলিয়ে, প্রতিটি পোড়া চামড়া বদলে দেওয়া হয় যাতে শাস্তি নতুন করে চাখা যায়। ইবন কাসীর শেষ করেন নিজস্ব এক সতর্কবাণীর আয়াতে, তোমরা স্বাদ নাও, আমি তোমাদের শাস্তি ছাড়া আর কিছুই বাড়াব না (৭৮:৩০)।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Verse Warrants",
          "bn": "আয়াত কী অনুমতি দেয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes those whom Allah leaves to stray and the end their refusal reaches, exactly as the commentators describe it, and no further. It licenses nothing against any living person or community. No one on earth may point to a particular man and declare him among those Allah has sent astray, for that judgement is Allah's alone and belongs to the Day the verse is describing, not to us. To read the verse as a warrant to condemn the living is to seize a knowledge that the verse itself places entirely in the hand of God.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত তাদের বর্ণনা দেয় যাদের আল্লাহ পথভ্রষ্ট হতে ছেড়ে দেন, আর তাদের প্রত্যাখ্যান যে পরিণতিতে গিয়ে পৌঁছে, ঠিক যেমন তাফসীরকারেরা বলেন, তার বেশি নয়। এটি কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি দেয় না। পৃথিবীর কেউ কোনো নির্দিষ্ট মানুষকে দেখিয়ে বলতে পারে না যে সে আল্লাহর পথভ্রষ্ট করা লোকদের একজন, কারণ সে ফয়সালা একমাত্র আল্লাহর আর তা সেই দিনের যা আয়াত বর্ণনা করছে, আমাদের নয়। আয়াতকে জীবিতদের দোষী সাব্যস্ত করার সনদ বানানো মানে সেই জ্ঞান কেড়ে নেওয়া যা আয়াত নিজেই পুরোপুরি আল্লাহর হাতে রাখে।"
          },
          {
            "en": "The commentators guard this from both sides. As-Sa'di insists Allah did not wrong these people; their straying was their own disbelief. Yet guidance and misguidance rest with Allah alone, so no observer can read another's heart or settle his case. That leaves me one task, and it is not a census of the doomed. It is to stop treating my guidance as a possession. I did not invent the light I walk by, and the verse says plainly I can be left to myself. The fitting response is to keep asking to be held on the path, and to keep eyes, tongue and ears open to the truth.",
            "bn": "তাফসীরকারেরা দুই দিক থেকেই এই কথাকে আগলে রাখেন। সাদী জোর দিয়ে বলেন, আল্লাহ এই লোকদের ওপর জুলুম করেননি, তাদের পথভ্রষ্টতা তাদের নিজেদেরই কুফরি। আবার হেদায়েত ও গুমরাহি একমাত্র আল্লাহর হাতে, তাই বাইরে থেকে কেউ অন্যের অন্তর পড়তে বা তার ফয়সালা করতে পারে না। ফলে আমার হাতে থাকে একটাই কাজ, আর তা ধ্বংসপ্রাপ্তদের তালিকা বানানো নয়। কাজটা হলো নিজের হেদায়েতকে নিজের সম্পত্তি ভাবা বন্ধ করা। যে আলোয় আমি চলি, তা আমার বানানো নয়, আর আয়াত সোজাসুজি বলে, আমাকেও নিজের হাতে ছেড়ে দেওয়া হতে পারে। তাই মানানসই জবাব হলো বারবার চাওয়া, যেন আমাকে পথের ওপর ধরে রাখা হয়, আর সত্যের জন্য নিজের চোখ, জিভ ও কান খোলা রাখা।"
          }
        ]
      }
    ]
  },
  "17:101": {
    "sections": [
      {
        "h": {
          "en": "Moses After the Quraysh Demands",
          "bn": "কুরাইশের দাবির পর মূসা"
        },
        "p": [
          {
            "en": "Wa-laqad atayna Musa tisʿa ayatin bayyinat: and We had certainly given Moses nine clear signs. The verse comes after a run of demands. In 17:90 to 17:93 the Prophet's opponents said they would not believe until a spring gushed from the ground, a house of ornament appeared, or he climbed into the sky. As-Sa'di reads the turn as consolation: you, O Messenger, supported by signs, are not the first messenger whom people belied. Before you We sent Musa ibn ʿImran to Pharaoh and his people.",
            "bn": "ওয়া লাকাদ আতাইনা মূসা তিস'আ আয়াতিম বায়্যিনাত: আমি মূসাকে নয়টি স্পষ্ট নিদর্শন দিয়েছিলাম। আয়াতটি এসেছে একের পর এক দাবির পরে। ১৭:৯০ থেকে ১৭:৯৩ আয়াতে নবী ﷺ-এর বিরোধীরা বলেছিল, মাটি ফুঁড়ে ঝরনা না বেরোলে, কারুকাজের ঘর না এলে কিংবা তিনি আকাশে না চড়লে তারা ঈমান আনবে না। সা'দী এখানে সান্ত্বনার সুর শোনেন। হে রসূল, নিদর্শন দিয়ে আপনাকে সাহায্য করা হয়েছে, আর আপনিই প্রথম রসূল নন যাঁকে মানুষ মিথ্যাবাদী বলেছে। আপনার আগে আমি মূসা ইবন ইমরানকে পাঠিয়েছিলাম ফিরআউন ও তার কওমের কাছে।"
          },
          {
            "en": "Ibn Kathir draws the line more sharply. Pharaoh and his people, he says, saw these signs and still disbelieved and denied them, though their own souls were convinced, out of wrong and arrogance, and the signs did them no good. In the same way, if We answered those who asked you for a spring from the earth and the rest, they would not respond or believe unless Allah willed. Pharaoh, having witnessed what he witnessed, still said: I think you are bewitched. The verse sets a precedent beside a present refusal.",
            "bn": "ইবন কাসীর যোগসূত্রটা আরও স্পষ্ট করে টানেন। তাঁর কথায়, ফিরআউন ও তার কওম এসব নিদর্শন দেখেছিল, তবু অস্বীকার করেছিল, মিথ্যা বলেছিল। অথচ তাদের মন ঠিকই নিশ্চিত হয়ে গিয়েছিল। জুলুম আর অহংকারই ছিল কারণ, তাই নিদর্শন তাদের কোনো কাজে আসেনি। ঠিক তেমনি, যারা আপনার কাছে মাটি থেকে ঝরনা আর বাকি সব চেয়েছে, তাদের দাবি মেনে নিলেও তারা সাড়া দিত না, ঈমানও আনত না, যদি না আল্লাহ চান। ফিরআউন যা দেখার তা দেখেও বলেছিল: আমার মনে হয় তোমাকে জাদু করা হয়েছে। আয়াতটি বর্তমানের এক অস্বীকারের পাশে অতীতের এক নজির রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Clear Enough for the Seeker",
          "bn": "সত্যসন্ধানীর জন্য যথেষ্ট"
        },
        "p": [
          {
            "en": "Bayyinat is the verse's word for the signs, and each commentator unpacks it a little differently. At-Tabari: signs that make plain, to whoever saw them, that they were proofs for Moses, witnessing to his truthfulness and the reality of his prophethood. Ibn Kathir calls them decisive proofs, al-dala'il al-qatiʿa, of his prophethood and of his truth in what he conveyed from the One who sent him. The Muyassar has nine clear miracles. As-Sa'di adds a measure: each one alone suffices for anyone whose aim is to follow the truth.",
            "bn": "বায়্যিনাত, অর্থাৎ স্পষ্ট, এ শব্দেই আয়াত নিদর্শনগুলোর পরিচয় দেয়, আর প্রত্যেক তাফসীরকার শব্দটা খোলেন একটু ভিন্নভাবে। তাবারীর মতে, এগুলো এমন নিদর্শন, যে দেখেছে তার কাছেই পরিষ্কার হয়ে গেছে যে এগুলো মূসার পক্ষে প্রমাণ, তাঁর সত্যবাদিতা আর নবুওয়াতের সাক্ষী। ইবন কাসীর এগুলোকে বলেন আদ-দালাইলুল কাতি'আ, অকাট্য প্রমাণ। এগুলো প্রমাণ করে তাঁর নবুওয়াত সঠিক, আর যিনি তাঁকে পাঠিয়েছেন তাঁর পক্ষ থেকে তিনি যা জানিয়েছেন তা সত্য। মুয়াসসার বলে নয়টি স্পষ্ট মুজিযা। সা'দী একটা মাপকাঠি যোগ করেন: যে সত্যিই হক মানতে চায়, তার জন্য এর যে কোনো একটিই যথেষ্ট।"
          },
          {
            "en": "Why nine, when Moses was given more? Ibn Kathir answers directly. Moses received many other signs: striking the rock with the staff so that streams flowed from it, the shading cloud, the manna and the quails, and others given to the Children of Israel after they left Egypt. But the nine named here, he says, are those that Pharaoh and his people in Egypt witnessed, which became a proof against them. Ma'arif al-Qur'an makes a related point: the number does not require that there were no more than nine.",
            "bn": "মূসা (আঃ) তো আরও নিদর্শন পেয়েছিলেন, তাহলে নয়টি কেন? ইবন কাসীর সরাসরি জবাব দেন। লাঠি দিয়ে পাথরে আঘাত করা আর তা থেকে নহর বয়ে যাওয়া, মেঘের ছায়া, মান্না ও সালওয়া, এমন আরও অনেক নিদর্শন তিনি পেয়েছিলেন। তবে সেগুলো বানী ইসরাঈল পেয়েছিল মিসর ছেড়ে আসার পরে। ইবন কাসীর বলেন, এখানে যে নয়টির কথা, সেগুলো মিসরে ফিরআউন ও তার লোকেরা নিজের চোখে দেখেছিল, আর সেগুলোই তাদের বিরুদ্ধে দলিল হয়ে দাঁড়িয়েছিল। মাআরিফুল কুরআনও কাছাকাছি কথা বলে: সংখ্যাটা বলে না যে নিদর্শন নয়টির বেশি ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Nine Lists for Nine Signs",
          "bn": "নয় নিদর্শনের নানা তালিকা"
        },
        "p": [
          {
            "en": "Which nine? At-Tabari says the people of interpretation differed, and his reports show it. In a chain from Ibn Abbas (RA) they are the hand, the staff, the tongue, the sea, the flood, the locusts, the lice, the frogs and the blood. Ad-Dahhak counts the staff thrown twice before Pharaoh, the hand drawn out, the knot in Moses' tongue, and the five of al-Aʿraf. A report through Qatada from Ibn Abbas has the years of drought for the desert people, the shortage of fruit for the villages, the five, the hand and the staff.",
            "bn": "কোন নয়টি? তাবারী বলেন, তাফসীরকারেরা এ নিয়ে একমত হননি, আর তাঁর আনা বর্ণনাগুলোই তা দেখায়। ইবন আব্বাস (রাঃ) থেকে এক সূত্রে নয়টি হলো: হাত, লাঠি, জিহ্বা, সাগর, প্লাবন, পঙ্গপাল, উকুন, ব্যাঙ আর রক্ত। দাহহাকের হিসাবে আছে ফিরআউনের সামনে দুবার লাঠি ফেলা, হাত বের করা, মূসা (আঃ)-এর জিহ্বার জড়তা, আর সূরা আ'রাফের পাঁচটি। কাতাদার মাধ্যমে ইবন আব্বাস থেকে আরেক বর্ণনায় আছে মরুবাসীদের জন্য খরার বছর, গ্রামবাসীদের জন্য ফলের ঘাটতি, তারপর ওই পাঁচটি, হাত আর লাঠি।"
          },
          {
            "en": "ʿIkrima with Matar al-Warraq, and ash-Shaʿbi, give that same set: the five, the staff, the hand, the years and the shortage. Ibn Kathir names it for Ibn Abbas, Mujahid, ʿIkrima, ash-Shaʿbi and Qatada, and calls it a plain, clear, good and strong view. Al-Hasan al-Basri makes the years and the shortage one sign, and adds as the ninth the staff swallowing what the sorcerers faked. Al-Qurtubi reports a view from Malik that puts the sea and the mountain where the years and the shortage stood.",
            "bn": "ইকরিমা ও মাতার আল-ওয়াররাক, আর শা'বী ঠিক এই তালিকাই দেন: ওই পাঁচটি, লাঠি, হাত, খরার বছর আর ফলের ঘাটতি। ইবন কাসীর এটিকে ইবন আব্বাস, মুজাহিদ, ইকরিমা, শা'বী ও কাতাদার মত বলে উল্লেখ করেন, আর বলেন, এ মত স্পষ্ট, পরিষ্কার, সুন্দর ও মজবুত। হাসান বসরী খরার বছর আর ফলের ঘাটতিকে একটি নিদর্শন ধরেন। নবম হিসেবে যোগ করেন লাঠির সেই গিলে ফেলা, জাদুকরেরা যা বানিয়ে দেখিয়েছিল। কুরতুবী মালিকের একটি মত আনেন, যেখানে খরার বছর আর ফলের ঘাটতির জায়গায় আছে সাগর আর পাহাড়।"
          },
          {
            "en": "The other commentators keep the variety. As-Sa'di lists the serpent, the staff, the flood, the locusts, the lice, the frogs, the blood, the rijz and the splitting of the sea. Al-Baghawi has Ibn Abbas and ad-Dahhak count the knot in Moses' tongue that was untied and the splitting of the sea beside the staff, the white hand and the five. The Muyassar settles on the staff, the hand, the years, the shortage and the five. The lists share a core and part at the edges. The five afflictions themselves, and how each was read, belong to 7:133.",
            "bn": "অন্য তাফসীরকারদের কাছেও এই বৈচিত্র্য রয়ে গেছে। সা'দীর তালিকায় আছে সাপ, লাঠি, প্লাবন, পঙ্গপাল, উকুন, ব্যাঙ, রক্ত, রিজয আর সাগর দুভাগ হওয়া। বাগাভী ইবন আব্বাস ও দাহহাক থেকে আনেন লাঠি, শুভ্র হাত আর ওই পাঁচটির সঙ্গে মূসা (আঃ)-এর জিহ্বার সেই জড়তা, যা খুলে দেওয়া হয়েছিল, আর সাগর দুভাগ হওয়া। মুয়াসসার থামে লাঠি, হাত, খরার বছর, ফলের ঘাটতি আর ওই পাঁচটিতে। তালিকাগুলোর মূল অংশ এক, কিনারায় গিয়ে আলাদা। পাঁচটি বিপদের প্রতিটি কেমন ছিল, আর কে কীভাবে বুঝেছেন, সে আলোচনা ৭:১৩৩ আয়াতের।"
          }
        ]
      },
      {
        "h": {
          "en": "Umar's Question on the Tams",
          "bn": "তামস নিয়ে উমরের প্রশ্ন"
        },
        "p": [
          {
            "en": "One report in at-Tabari explains a sign the other lists leave out. Muhammad ibn Kaʿb al-Qurazi says that ʿUmar ibn ʿAbd al-ʿAziz asked him about this verse, and he answered: the flood, the locusts, the lice, the frogs, the blood, the sea, the staff, the tams and the stone. ʿUmar asked what the tams was. He replied: Moses prayed and Harun said amin, and He said, your prayer has been answered, the words of 10:89. ʿUmar said: how can understanding be, except like this?",
            "bn": "তাবারীর একটি বর্ণনা এমন এক নিদর্শনের ব্যাখ্যা দেয়, যা অন্য তালিকাগুলোতে নেই। মুহাম্মাদ ইবন কা'ব আল-কুরাযী বলেন, উমর ইবন আবদুল আযীয তাঁকে এ আয়াত সম্পর্কে জিজ্ঞেস করেছিলেন। তিনি উত্তর দিলেন: প্লাবন, পঙ্গপাল, উকুন, ব্যাঙ, রক্ত, সাগর, লাঠি, তামস আর পাথর। উমর জানতে চাইলেন, তামস কী? তিনি বললেন: মূসা দু'আ করলেন, হারুন আমীন বললেন, আর আল্লাহ বললেন, তোমাদের দুজনের দু'আ কবুল হয়েছে। এ কথাটিই ১০:৮৯ আয়াতের। উমর বললেন, দ্বীনের বুঝ তো এভাবেই হওয়া উচিত।"
          },
          {
            "en": "Then, at-Tabari continues, ʿUmar called for a bag that had belonged to ʿAbd al-ʿAziz ibn Marwan, found in Egypt. In it were a walnut, an egg and a lentil, unmistakable, turned to stone: wealth of Pharaoh's taken in Egypt. Al-Qurtubi names this sign the blotting-out upon their wealth. Al-Baghawi carries a further picture from Muhammad ibn Kaʿb, of a man in bed with his wife who had become two stones, and a woman baking who had turned to stone. These are reports as the commentators carry them.",
            "bn": "তাবারী আরও বলেন, এরপর উমর আবদুল আযীয ইবন মারওয়ানের একটা থলে আনালেন, যা মিসরে পাওয়া গিয়েছিল। তাতে ছিল একটা আখরোট, একটা ডিম আর একটা মসুর দানা, চিনতে কোনো ভুল হয় না, অথচ সবই পাথর হয়ে গেছে। এগুলো ছিল মিসরে পাওয়া ফিরআউনের সম্পদ। কুরতুবী এ নিদর্শনের নাম দেন তাদের সম্পদের উপর তামস, মানে মুছে দেওয়া। বাগাভী মুহাম্মাদ ইবন কা'ব থেকে আরও একটা ছবি আনেন: বিছানায় স্ত্রীর সঙ্গে থাকা এক লোক, দুজনেই পাথর হয়ে গেছে, আর রুটি সেঁকতে দাঁড়ানো এক মহিলা, সেও পাথর। এগুলো তাফসীরকারদের আনা বর্ণনা, যেমন তাঁরা এনেছেন তেমনই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Men Ask About Nine",
          "bn": "নয় নিয়ে দুজনের প্রশ্ন"
        },
        "p": [
          {
            "en": "Al-Qurtubi notes a second reading: that the ayat here are verses of the Book, that is, commands. Al-Baghawi records it briefly, and Ma'arif al-Qur'an says the word can carry both meanings at this place. All three rest it on one report, which at-Tirmidhi records from Safwan ibn ʿAssal al-Muradi (RA): 'A Jew said to his companion: Accompany us to this Prophet. So his companion said: Do not say: Prophet, for if he hears you calling him a Prophet then he will be happy.'",
            "bn": "কুরতুবী আরেকটি ব্যাখ্যার কথা বলেন: এখানে আয়াত মানে কিতাবের আয়াত, অর্থাৎ বিধান। বাগাভীও সংক্ষেপে মতটি আনেন, আর মাআরিফুল কুরআন বলে, এ জায়গায় শব্দটি দুই অর্থই বহন করতে পারে। তিনজনই মতটির ভিত্তি রাখেন একটি বর্ণনার উপর। তিরমিযী সেটি এনেছেন সাফওয়ান ইবন আসসাল আল-মুরাদী (রাঃ) থেকে: 'দুজন ইহুদির একজন তার সঙ্গীকে বলল, চলো, এই নবীর কাছে গিয়ে তাঁকে জিজ্ঞেস করি। সঙ্গী বলল, তাঁকে নবী বলো না। তিনি যদি শোনেন আমরা তাঁকে নবী বলছি, তাহলে খুব খুশি হবেন।'"
          },
          {
            "en": "'So they went to the Prophet ﷺ to question him about Allah, the Most High, saying: And indeed we gave Musa nine clear signs. So the Messenger of Allah ﷺ said to them: Do not associate anything with Allah, nor commit unlawful intercourse, nor take a life which Allah has made prohibited, except for what is required (in the law), nor steal, nor practice magic, nor hasten to damage the reputation of an innocent person in front of a ruler, so that he will be killed, nor consume Riba, nor falsely accuse the chaste woman, nor turn to flee on the day of the march.'",
            "bn": "'তারপর দুজনে নবী ﷺ-এর কাছে এসে আল্লাহর এই বাণী সম্পর্কে জিজ্ঞেস করল: আমি মূসাকে নয়টি স্পষ্ট নিদর্শন দিয়েছিলাম। রসূলুল্লাহ ﷺ তাদের বললেন: আল্লাহর সঙ্গে কোনো কিছুকে শরীক কোরো না। যিনা কোরো না। আল্লাহ যে প্রাণ হারাম করেছেন, ন্যায়সংগত কারণ ছাড়া তা হত্যা কোরো না। চুরি কোরো না। জাদু কোরো না। কোনো নির্দোষ লোককে শাসকের কাছে নিয়ে যেয়ো না, যাতে তিনি তাকে হত্যা করেন। সুদ খেয়ো না। সতী নারীর উপর অপবাদ দিয়ো না। যুদ্ধের দিন পালিয়ে যেয়ো না।'"
          },
          {
            "en": "'Shu'bah was in doubt. And for you Jews particularly, to not violate the Sabbath.' They kissed his hands and feet and said: 'We bear witness that you are a Prophet.' He said: 'Then what prevents you from accepting Islam?' They said: 'Because Dawud supplicated to his Lord, that his offspring never be devoid of Prophets, and we feared that if we follow you then the Jews will kill us.' At-Tirmidhi grades it hasan sahih, as hadith 3144. An-Nasa'i records it too, as hadith 4078.",
            "bn": "'শেষ কথাটি নিয়ে শু'বার সন্দেহ ছিল। আর হে ইহুদিরা, বিশেষ করে তোমাদের জন্য: শনিবারের বিধানে সীমা লঙ্ঘন কোরো না।' তারা দুজন তাঁর দুই হাত আর দুই পায়ে চুমু খেল, বলল, আমরা সাক্ষ্য দিচ্ছি আপনি নবী। তিনি বললেন, তাহলে ইসলাম গ্রহণে তোমাদের বাধা কোথায়? তারা বলল, দাউদ (আঃ) আল্লাহর কাছে দু'আ করেছিলেন, যেন তাঁর বংশে নবী থাকা কখনো বন্ধ না হয়। আর আমাদের ভয়, ইসলাম গ্রহণ করলে ইহুদিরা আমাদের মেরে ফেলবে। তিরমিযী হাদিসটিকে হাসান সহীহ বলেছেন, নম্বর ৩১৪৪। নাসাঈও এটি এনেছেন, নম্বর ৪০৭৮।"
          }
        ]
      },
      {
        "h": {
          "en": "A Report Ibn Kathir Doubts",
          "bn": "যে বর্ণনায় ইবন কাসীরের আপত্তি"
        },
        "p": [
          {
            "en": "Ibn Kathir cites the same report through Imam Ahmad, notes that at-Tirmidhi, an-Nasa'i, Ibn Majah and Ibn Jarir narrate it by routes from Shuʿba, and that at-Tirmidhi called it hasan sahih. Then he states his difficulty. It is a problematic hadith, mushkil. ʿAbdullah ibn Salima, its narrator from Safwan, has something in his memory, and they have spoken about him. Perhaps, Ibn Kathir suggests, he confused the nine signs with the ten words, commandments in the Torah that have no bearing on establishing the proof against Pharaoh.",
            "bn": "ইবন কাসীর একই বর্ণনা আনেন ইমাম আহমাদের সূত্রে। তিনি জানান, তিরমিযী, নাসাঈ, ইবন মাজাহ ও ইবন জারীর শু'বা থেকে বিভিন্ন সূত্রে এটি বর্ণনা করেছেন, আর তিরমিযী একে হাসান সহীহ বলেছেন। এরপর তিনি নিজের খটকার কথা বলেন। তাঁর মতে হাদিসটি মুশকিল, অর্থাৎ জটিল। সাফওয়ান থেকে এর বর্ণনাকারী আবদুল্লাহ ইবন সালিমার স্মৃতিশক্তিতে কিছু দুর্বলতা আছে, আর তাঁকে নিয়ে সমালোচনা হয়েছে। ইবন কাসীরের ধারণা, হয়তো তিনি নয়টি নিদর্শনকে দশটি কালিমার সঙ্গে গুলিয়ে ফেলেছেন। দশ কালিমা হলো তাওরাতের উপদেশ, ফিরআউনের বিরুদ্ধে দলিল কায়েমের সঙ্গে যার কোনো সম্পর্ক নেই।"
          },
          {
            "en": "So two readings stand side by side. Al-Qurtubi gives both, each introduced with it was said, and goes on to count the miracles. Ma'arif al-Qur'an takes the commandments as the meaning the report proves and says many commentators have preferred it. Ibn Kathir holds that the nine meant here are the signs Pharaoh's people saw, and points to 27:12, where the staff and the hand are set among nine signs to Pharaoh and his people. This article reports the disagreement as it stands and does not settle it.",
            "bn": "ফলে দুটি ব্যাখ্যা পাশাপাশি দাঁড়িয়ে থাকে। কুরতুবী দুটিই আনেন, প্রতিটির শুরুতে 'বলা হয়েছে' কথাটি রেখে, তারপর মুজিযাগুলো গুনতে বসেন। মাআরিফুল কুরআনের মতে, বর্ণনাটি দিয়ে বিধানের অর্থই প্রমাণিত হয়, আর বহু তাফসীরকার এ মতকেই অগ্রাধিকার দিয়েছেন। ইবন কাসীরের মতে, এখানে নয়টি বলতে সেই নিদর্শনগুলোই বোঝানো, যা ফিরআউনের লোকেরা দেখেছিল। তিনি ২৭:১২ আয়াতের দিকে ইশারা করেন, যেখানে লাঠি আর হাতকে ফিরআউন ও তার কওমের কাছে পাঠানো নয় নিদর্শনের অংশ বলা হয়েছে। এ লেখা মতভেদটা যেমন আছে তেমনই জানায়, কোনো পক্ষে রায় দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is Told to Ask",
          "bn": "জিজ্ঞাসার আদেশ কার প্রতি"
        },
        "p": [
          {
            "en": "Fa-s'al bani Isra'ila idh ja'ahum: so ask the Children of Israel about when he came to them. At-Tabari says the general body of readers recite it as a command, meaning: ask, O Muhammad, the Children of Israel about when Moses came to them. Al-Qurtubi agrees on the addressee and names the purpose: a question of inquiry, so that the Jews may know the truth of what Muhammad ﷺ says. The Muyassar calls it a question of confirmation, su'al taqrir, put to the Jews about the time Moses came to their forebears.",
            "bn": "ফাস'আল বানী ইসরাঈলা ইয জা-আহুম: বানী ইসরাঈলকে জিজ্ঞেস করে দেখো, যখন তিনি তাদের কাছে এসেছিলেন। তাবারী বলেন, অধিকাংশ কারী এটিকে আদেশ হিসেবেই পড়েন। অর্থ দাঁড়ায়: হে মুহাম্মাদ, বানী ইসরাঈলকে জিজ্ঞেস করুন, মূসা যখন তাদের কাছে এসেছিলেন। কুরতুবীও বলেন সম্বোধনটা নবী ﷺ-এর প্রতি, আর উদ্দেশ্যও জানান: এ প্রশ্ন জানতে চাওয়ার প্রশ্ন, যাতে ইহুদিরা বুঝতে পারে মুহাম্মাদ ﷺ যা বলছেন তা সত্য। মুয়াসসার একে বলে সুওয়ালু তাকরীর, স্বীকার করিয়ে নেওয়ার প্রশ্ন। মূসা যখন তাদের পূর্বপুরুষদের কাছে এসেছিলেন, সে সম্পর্কে প্রশ্নটা ইহুদিদের করা হবে।"
          },
          {
            "en": "Others widen the address. Al-Baghawi allows two senses: the Prophet ﷺ is addressed while others are meant, or he himself is told to ask. As-Sa'di frames it as a remedy for doubt: if you doubt anything of that, ask. At-Tabari records from al-Hasan al-Basri a figurative sense: your asking them is your looking into the Qur'an. He also reports that Ibn Abbas (RA) read fa-saʾala, a past verb: Moses asked Pharaoh to release the Children of Israel with him. At-Tabari accepts only the reading the readers of the cities agreed on.",
            "bn": "কেউ কেউ সম্বোধনটা আরও প্রশস্ত করেন। বাগাভী দুই অর্থেরই সুযোগ রাখেন: সম্বোধন নবী ﷺ-এর প্রতি, কিন্তু উদ্দেশ্য অন্যরা। অথবা তাঁকেই জিজ্ঞেস করতে বলা হয়েছে। সা'দী একে দেখেন সন্দেহের ওষুধ হিসেবে: এর কোনো কিছুতে সন্দেহ থাকলে জিজ্ঞেস করে নাও। তাবারী হাসান বসরী থেকে একটি রূপক অর্থ আনেন: তাদের জিজ্ঞেস করা মানে কুরআনে তোমার চোখ রাখা। তিনি আরও জানান, ইবন আব্বাস (রাঃ) পড়তেন ফাসাআলা, অতীতকালের ক্রিয়া হিসেবে। তখন অর্থ হয়: মূসা ফিরআউনের কাছে চেয়েছিলেন বানী ইসরাঈলকে তাঁর সঙ্গে ছেড়ে দিতে। তাবারী অবশ্য সব শহরের কারীরা যে পাঠে একমত, শুধু সেটিকেই গ্রহণ করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Bewitched, or a Sorcerer",
          "bn": "জাদুগ্রস্ত, নাকি জাদুকর"
        },
        "p": [
          {
            "en": "Pharaoh's verdict turns on one word: mashura. In form it is passive, one acted upon by sorcery. Al-Baghawi gives that plain sense from al-Kalbi: matbub, one on whom sorcery has been worked. From Ibn Abbas (RA) he gives deceived, and others, he notes, said turned away from the truth. Al-Qurtubi records deceived as one view and overpowered as Muqatil's. The Muyassar folds several together: a sorcerer, deceived, overpowered in your mind by the strange deeds you bring.",
            "bn": "ফিরআউনের রায় ঘুরছে একটি শব্দে: মাসহূরা। গঠনে শব্দটি কর্মবাচ্য, অর্থাৎ যার উপর জাদু করা হয়েছে। বাগাভী কালবী থেকে এ সরল অর্থটাই আনেন: মাতবূব, যাকে জাদু করা হয়েছে। ইবন আব্বাস (রাঃ) থেকে তিনি আনেন প্রতারিত অর্থ। তিনি এটাও জানান, কেউ কেউ বলেছেন হক থেকে ফিরিয়ে নেওয়া লোক। কুরতুবী প্রতারিত অর্থটিকে একটি মত হিসেবে আনেন, আর পরাভূত অর্থটিকে মুকাতিলের মত হিসেবে। মুয়াসসার কয়েকটি অর্থ একসঙ্গে জুড়ে দেয়: জাদুকর, প্রতারিত, তোমার আনা আজব কাণ্ডে তোমার বুদ্ধি লোপ পেয়েছে।"
          },
          {
            "en": "A second line reads the passive form as active. Al-Farra' and Abu ʿUbayda, cited by al-Qurtubi and al-Baghawi, take mashur to mean sahir, a sorcerer, the object form set in the place of the agent, as mash'um and maymun are said of a person who brings ill or good fortune. At-Tabari allows this, but leads with another sense: you engage in the knowledge of sorcery, and these wonders you perform come from your sorcery. Ibn Kathir, under it was said, notes the meaning sorcerer.",
            "bn": "আরেক দল কর্মবাচ্য রূপটিকে কর্তৃবাচ্যের অর্থে পড়েন। কুরতুবী ও বাগাভী ফাররা ও আবু উবাইদার মত আনেন: মাসহূর মানে সাহির, জাদুকর। কর্তার জায়গায় কর্মের রূপ বসেছে, যেমন আরবরা অশুভ বা শুভ বয়ে আনা লোককে বলে মাশ'ঊম আর মাইমূন। তাবারী এ অর্থের সুযোগ রাখেন, তবে প্রথমে আনেন আরেকটি অর্থ: তুমি জাদুবিদ্যার চর্চা করো, আর তোমার দেখানো এসব আজব কাণ্ড তোমার জাদুরই ফল। ইবন কাসীর 'বলা হয়েছে' কথাটি দিয়ে জাদুকর অর্থটি উল্লেখ করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Signs Seen and Renamed",
          "bn": "দেখা নিদর্শন, নতুন নাম"
        },
        "p": [
          {
            "en": "Pharaoh's words are reported as his words, and the verse condemns his stance. It licenses nothing against any living person or community. Egyptians today included: they are not Pharaoh's court. Jews today included: they are not the Children of Israel the Prophet ﷺ was told to ask, nor the two men of the narration, whose stated fear is their own statement in one report and no judgement on anyone now. The verse describes one king's refusal and the witnesses to it, and goes no further than that.",
            "bn": "ফিরআউনের কথা তার নিজের কথা হিসেবেই বর্ণিত, আর আয়াত তার অবস্থানকে নিন্দা করে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে আয়াতটি কোনো অনুমতি দেয় না। আজকের মিসরীয়রাও এর বাইরে নয়, তারা ফিরআউনের দরবার নয়। আজকের ইহুদিরাও এর বাইরে নয়। তারা সেই বানী ইসরাঈল নয় যাদের জিজ্ঞেস করতে নবী ﷺ-কে বলা হয়েছিল, আবার বর্ণনার সেই দুজনও নয়। ওই দুজন যে ভয়ের কথা বলেছিল, তা একটি বর্ণনায় তাদেরই কথা, আজকের কারও উপর রায় নয়। আয়াত এক রাজার অস্বীকার আর তার সাক্ষীদের কথা বলে, এর বেশি কিছু নয়।"
          },
          {
            "en": "What remains is the shape of the refusal. In 17:102 Moses answers that Pharaoh already knows none sent these down but the Lord of the heavens and the earth. Ibn Kathir says the same of Pharaoh: he had seen what he saw. The label came after the evidence, not for want of it. A reader can carry that home. When a truth arrives through someone inconvenient, a name for that person is always within reach. The verse asks that the signs be weighed before the bearer is named.",
            "bn": "যা রয়ে যায় তা হলো অস্বীকারের ধরনটা। ১৭:১০২ আয়াতে মূসা (আঃ) জবাব দেন, তুমি তো ভালোই জানো, আসমান ও যমীনের রব ছাড়া আর কেউ এগুলো নাযিল করেননি। ইবন কাসীরও ফিরআউন সম্পর্কে একই কথা বলেন: যা দেখার, সে তা দেখেছিল। প্রমাণের অভাবে তকমা আসেনি, এসেছে প্রমাণ দেখার পরে। পাঠক কথাটা সঙ্গে নিয়ে যেতে পারেন। অপছন্দের কারও হাত ধরে সত্য এলে তাকে ডাকার মতো একটা নাম সবসময় হাতের কাছেই থাকে। আয়াত চায়, বাহকের নাম দেওয়ার আগে নিদর্শনটা মেপে দেখা হোক।"
          }
        ]
      }
    ]
  },
  "17:104": {
    "sections": [
      {
        "h": {
          "en": "The Command After Pharaoh",
          "bn": "ফেরাউনের পর সেই আদেশ"
        },
        "p": [
          {
            "en": "The verse falls just as the sea closes. In 17:103 Pharaoh intended to drive the Children of Israel from the land, and God drowned him and all with him. Then comes min baʿdihi, after him: God turns to the people Pharaoh had crushed and says uskunū al-arḍ, dwell in the land. Ibn Kathir reads the placement closely. The drowning is not the end of the story but its hinge, the point where the oppressed stop fleeing and are told at last to stay.",
            "bn": "আয়াতটি আসে ঠিক তখন, যখন সমুদ্র বন্ধ হয়ে গেছে। ১৭:১০৩ আয়াতে ফেরাউন চেয়েছিল বানী ইসরাঈলকে যমীন থেকে সরিয়ে দিতে, আর আল্লাহ তাকে ও তার সঙ্গীদের সবাইকে ডুবিয়ে দিলেন। তারপর আসে মিন বাদিহি, তার পরে: আল্লাহ সেই নিপীড়িত মানুষদের দিকে ফেরেন যাদের ফেরাউন পিষে রেখেছিল, আর বলেন উসকুনুল আরদ, যমীনে বসবাস করো। ইবন কাসীর আয়াতের অবস্থানটা খুঁটিয়ে দেখেন। এই ডুবে যাওয়া কাহিনির শেষ নয়, বরং তার মোড়, যেখানে নিপীড়িতরা পালানো থামিয়ে অবশেষে থিতু হওয়ার আদেশ পায়।"
          },
          {
            "en": "Ibn Kathir hears more than old history here. To the Prophet, reciting it in Makkah before the Hijrah, it reads as glad tidings. The people of Makkah, too, were set on driving him out, as 17:76 and 17:77 record, and he too would be given the city he was pushed from. So the verse works on two levels: one about a people long ago, one about the man reciting it. Both turn on a single law. The ground can change hands, and the One who moves it is God, not whoever holds the power.",
            "bn": "ইবন কাসীর এই বাক্যে পুরনো ইতিহাসের চেয়ে বেশি কিছু শোনেন। নবী ﷺ যখন হিজরতের আগে মক্কায় এটি তিলাওয়াত করছেন, তাঁর কাছে তা সুসংবাদ। মক্কার লোকেরাও তাঁকে বের করে দিতে উঠেপড়ে লেগেছিল, যেমন ১৭:৭৬ ও ১৭:৭৭ আয়াত বলে। আর তিনিও একদিন সেই শহর ফিরে পাবেন যেখান থেকে তাঁকে ঠেলে বের করা হয়েছিল। তাই আয়াতটি একসঙ্গে দুই স্তরে কাজ করে। একটি বহুকাল আগের এক জাতিকে নিয়ে, অন্যটি যিনি তিলাওয়াত করছেন তাঁকে নিয়ে। দুটোই একই বিধানের উপর ঘোরে। যমীনের হাতবদল হতে পারে, আর সেই হাতবদল ঘটান আল্লাহ, ক্ষমতা যার হাতেই থাক না কেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Land Is Meant",
          "bn": "কোন যমীনের কথা"
        },
        "p": [
          {
            "en": "The commentators split over which land is meant. At-Tabari names it the land of Shām, and al-Muyassar reads it the same way: once Pharaoh and his troops had perished, the Children of Israel were told to settle in the land of Shām. Al-Qurtubi widens it to the land of Shām and Egypt, and al-Baghawi to Egypt and Shām, the two held together. What the bare word al-arḍ leaves open, each commentator fills from the wider Qur'anic account of where this people went once the sea had parted and closed.",
            "bn": "কোন যমীনের কথা বলা হচ্ছে, তা নিয়ে তাফসীরকারদের মত ভিন্ন। তাবারী বলেন শামের ভূমি, মুয়াসসারও তাই বলে: ফেরাউন ও তার সৈন্যরা ধ্বংস হওয়ার পর বানী ইসরাঈলকে শামের ভূমিতে বসবাস করতে বলা হলো। কুরতুবী একে শাম ও মিসর পর্যন্ত ছড়িয়ে দেন, আর বাগাভী মিসর ও শাম দুটোকেই একসঙ্গে ধরেন। শুধু আল-আরদ শব্দে জায়গাটা খোলা থেকে যায়। সাগর দুভাগ হয়ে আবার মিলে যাওয়ার পর এই জাতি কোথায় গিয়েছিল, কুরআনের সেই বড় বিবরণ থেকে প্রত্যেক তাফসীরকার ফাঁকটুকু পূরণ করেন।"
          },
          {
            "en": "Ibn Kathir takes al-arḍ more broadly still. He does not pin it to one province but reads it as the inheritance itself: God caused the people who had been made weak to inherit the land, and gave them the land of Pharaoh's people, its crops and treasures. He cites 26:59, thus We caused the Children of Israel to inherit them. For Ibn Kathir the weight is less the map than the transfer: what the tyrant guarded is handed to the very people he ground down.",
            "bn": "ইবন কাসীর আল-আরদ শব্দটি আরও ব্যাপকভাবে নেন। তিনি একে কোনো একটি অঞ্চলে বেঁধে ফেলেন না, বরং পড়েন উত্তরাধিকার হিসেবেই: যাদের দুর্বল করে রাখা হয়েছিল, আল্লাহ তাদের যমীনের উত্তরাধিকারী করলেন, আর দিলেন ফেরাউনের জাতির ভূমি, তার ক্ষেত ও ধনভাণ্ডার। তিনি ২৬:৫৯ আয়াত উদ্ধৃত করেন, এভাবেই আমি বানী ইসরাঈলকে এসবের উত্তরাধিকারী করলাম। ইবন কাসীরের কাছে আয়াতের ভার মানচিত্রে নয়, হাতবদলে। জালিম যা আগলে রেখেছিল, তা তুলে দেওয়া হলো সেই লোকদের হাতে যাদের সে পিষে রেখেছিল।"
          },
          {
            "en": "The disagreement is less a contradiction than a difference of focus. Tabari and al-Muyassar look to where the people settled next; Qurtubi and al-Baghawi hold two regions together; Ibn Kathir reads the word as inheritance rather than a border. None of them turns the line into a title-deed to a particular soil for all time. Each reads it as the record of a settling that God granted after an oppression He had ended. And they all then move straight on to the clause where the verse itself points, away from any earthly ground: the Hereafter.",
            "bn": "এই মতভেদ ঠিক বিরোধ নয়, বরং দৃষ্টিভঙ্গির পার্থক্য। তাবারী ও মুয়াসসার তাকান জাতিটি এরপর কোথায় থিতু হলো সেদিকে; কুরতুবী ও বাগাভী দুটি অঞ্চল একসঙ্গে ধরেন; ইবন কাসীর শব্দটিকে সীমানা নয়, উত্তরাধিকার হিসেবে পড়েন। তাঁদের কেউই আয়াতটিকে চিরকালের জন্য কোনো নির্দিষ্ট মাটির দলিলে পরিণত করেন না। প্রত্যেকে একে পড়েন এক থিতু হওয়ার নথি হিসেবে, যা আল্লাহ দিলেন এক নিপীড়ন শেষ করার পর। আর তারপর তাঁরা প্রত্যেকেই সোজা এগিয়ে যান সেই বাক্যাংশে, যেখানে আয়াত নিজেই ইশারা করে, যেকোনো পার্থিব মাটি ছাড়িয়ে: আখিরাত।"
          }
        ]
      },
      {
        "h": {
          "en": "A Settling With a Term",
          "bn": "মেয়াদ বেঁধে দেওয়া বসবাস"
        },
        "p": [
          {
            "en": "Notice how the sentence is built. God grants the land in its first half and dates it in its second: fa-idhā jāʾa waʿd al-ākhira, and when the promise of the Last comes. The commentators agree on this join even where they differ over the land. As-Sa'di reads the whole verse to a single end. They are brought together jamīʿan, all of them, so that every worker may be repaid for his work. The dwelling, however long it runs, is a stay held under notice. Its lease has a date written into the very breath that grants it.",
            "bn": "খেয়াল করুন বাক্যটি কীভাবে গড়া। আল্লাহ প্রথমার্ধে যমীন দান করেন, আর দ্বিতীয়ার্ধে তার মেয়াদ বেঁধে দেন: ফা-ইজা জাআ ওয়াদুল আখিরাহ, আর যখন শেষের ওয়াদা আসবে। যমীন নিয়ে মতভেদ থাকলেও এই জোড়ায় তাফসীরকারেরা একমত। সাদী গোটা আয়াতটিকে একটিমাত্র লক্ষ্যে পড়েন। তাদের জামিয়ান, সবাইকে একসঙ্গে জড়ো করা হবে, যাতে প্রতিটি আমলকারীকে তার আমলের প্রতিদান দেওয়া যায়। বসবাস যত দীর্ঘই হোক, তা এক মেয়াদি অবস্থান। যে নিঃশ্বাসে তা দান করা হচ্ছে, সেই নিঃশ্বাসেই তার তারিখ লেখা।"
          },
          {
            "en": "This reframes the gift. A land handed to the oppressed is real mercy, but the verse will not let it harden into a final home. At-Tabari glosses the closing clause as the Hour itself; al-Muyassar as the Day of Resurrection, when the dead are raised from their graves to the standing of the reckoning. So the settling that opens the verse is measured against the gathering that closes it. To dwell in the land, on the Qur'an's own terms, is to live on the road to somewhere else, never at the road's end.",
            "bn": "এতে দানটির মানেই বদলে যায়। নিপীড়িতদের হাতে তুলে দেওয়া যমীন সত্যিকারের রহমত, তবে আয়াত সেটাকে শেষ ঠিকানা হয়ে উঠতে দেয় না। তাবারী শেষ অংশটির ব্যাখ্যা করেন খোদ কিয়ামত দিয়ে, আর মুয়াসসার বলে পুনরুত্থানের দিন, যখন মৃতদের কবর থেকে তুলে হিসাবের ময়দানে দাঁড় করানো হবে। তাই আয়াতের শুরুর বসতিকে মাপা হয় আয়াতের শেষের হাশর দিয়ে। কুরআনের নিজের শর্তে যমীনে বসবাস মানে অন্য কোথাও যাওয়ার পথে থাকা, পথের শেষে পৌঁছে যাওয়া কখনো নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Promise of the Last",
          "bn": "শেষের সেই ওয়াদা"
        },
        "p": [
          {
            "en": "What is waʿd al-ākhira, the promise of the Last? The majority of the commentators read it as the Resurrection. At-Tabari says it plainly: when the Hour comes, and it is the promise of the Hereafter. Al-Muyassar names it yawm al-qiyāma, the Day of Resurrection. Al-Baghawi and al-Qurtubi both gloss it the same way, the Day of Standing. As-Sa'di's whole reading, that all are brought together to be repaid for their deeds, rests on this same sense. On this reading the promise is the raising of the dead, the appointment God has fixed and will keep without fail.",
            "bn": "ওয়াদুল আখিরাহ, শেষের সেই ওয়াদা কী? বেশির ভাগ তাফসীরকার একে পড়েন পুনরুত্থান হিসেবে। তাবারী সোজা বলেন: যখন কিয়ামত আসবে, আর তা-ই শেষের ওয়াদা। মুয়াসসার একে বলেন ইয়াওমুল কিয়ামাহ, পুনরুত্থানের দিন। বাগাভী ও কুরতুবী দুজনেই একইভাবে ব্যাখ্যা করেন, হাশরের দিন। সাদীর গোটা পাঠ, অর্থাৎ সবাইকে জড়ো করা হবে আমলের প্রতিদান দিতে, এই একই অর্থের উপর দাঁড়িয়ে। এই পাঠে ওয়াদা মানে মৃতদের পুনরুত্থান, সেই নির্ধারিত সময় যা আল্লাহ স্থির করেছেন আর নিশ্চিতভাবেই রক্ষা করবেন।"
          },
          {
            "en": "A second reading is preserved, and the honest thing is to keep it as a difference rather than fold it away. Al-Qurtubi and al-Baghawi both report, on the authority of al-Kalbi, that waʿd al-ākhira here means the coming of ʿĪsā (AS) down from the sky. On that view the promise is a return within history, not only the final raising of the dead. The two commentators carry the reading without adopting it; they set it beside the Resurrection gloss and leave both standing, which is where an honest reader has to leave them too.",
            "bn": "একটি দ্বিতীয় ব্যাখ্যাও সংরক্ষিত আছে। সততার দাবি হলো, তাকে চাপা না দিয়ে মতভেদ হিসেবেই রেখে দেওয়া। কুরতুবী ও বাগাভী দুজনেই কালবীর সূত্রে বর্ণনা করেন, এখানে ওয়াদুল আখিরাহ মানে ঈসা (আঃ)-এর আসমান থেকে নেমে আসা। এই মতে ওয়াদাটি শুধু শেষ পুনরুত্থান নয়, ইতিহাসের ভেতরেই এক প্রত্যাবর্তন। দুই তাফসীরকার মতটি উল্লেখ করেন, কিন্তু নিজেরা গ্রহণ করেন না। তাঁরা একে পুনরুত্থানের ব্যাখ্যার পাশে রেখে দেন, দুটোকেই বহাল রাখেন। সৎ পাঠককেও ঠিক সেখানেই থামতে হয়।"
          },
          {
            "en": "It is worth being exact about what these commentators do not say. None of them ties this promise of the Last back to the two corruptions foretold at the opening of the sura, in 17:4 to 17:8, though a reader might expect the link. On these pages the phrase is read as the Resurrection by the majority, or as the descent of ʿĪsā (AS) by al-Kalbi, and no further than that. Where the sources fall silent, the discipline is to stop where they stop and not to supply a connection they did not themselves draw.",
            "bn": "এই তাফসীরকারেরা কী বলেন না, সে ব্যাপারেও নিখুঁত থাকা দরকার। সূরার শুরুতে ১৭:৪ থেকে ১৭:৮ আয়াতে যে দুই ফাসাদের ভবিষ্যদ্বাণী, তাঁদের কেউই শেষের এই ওয়াদাকে তার সঙ্গে জোড়েন না, যদিও পাঠক হয়তো এমন যোগসূত্র আশা করবেন। এখানে তাঁদের বেশির ভাগ কথাটিকে বোঝেন পুনরুত্থান, আর কালবী বোঝেন ঈসা (আঃ)-এর অবতরণ। এর বেশি কিছু নয়। উৎস যেখানে চুপ, সেখানে নিয়ম হলো তাঁরা যেখানে থেমেছেন সেখানেই থামা, আর তাঁরা নিজেরা যে যোগসূত্র টানেননি, তা জুড়ে না দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Brought Together as Lafif",
          "bn": "মিশ্রিত ভিড়ে হাশর"
        },
        "p": [
          {
            "en": "The verse ends jiʾnā bikum lafīfan, We will bring you as a lafīf. At-Tabari opens the word: We gather you from your graves to the standing of the Resurrection as a lafīf, that is, intermingled, folded together, not knowing each other, none of you drawing off to his tribe and his clan. He derives it from the phrase lafaftu al-juyūsh, I folded the armies together, said when they are thrown against each other until all is mixed. Whatever is folded into something else, he adds, is lafīf with it.",
            "bn": "আয়াত শেষ হয় জিনা বিকুম লাফীফা দিয়ে, আমি তোমাদের লাফীফ হিসেবে হাজির করব। তাবারী শব্দটি খুলে দেন: তোমাদের কবর থেকে কিয়ামতের ময়দানে জড়ো করব লাফীফ হিসেবে, অর্থাৎ মিশ্রিত, একে অন্যের উপর জড়ানো, একে অন্যকে চেনে না, তোমাদের কেউ নিজের গোত্র ও বংশের দিকে সরে যেতে পারে না। তিনি শব্দটির উৎস দেখান লাফাফতুল জুয়ুশ বাক্যে, আমি সৈন্যদলকে একসঙ্গে জড়িয়ে দিলাম, যা বলা হয় যখন তারা একে অন্যের সঙ্গে ধাক্কা খেয়ে সব মিশে যায়। যা কিছু অন্য কিছুর সঙ্গে জড়ানো, তিনি বলেন, তা তার সঙ্গে লাফীফ।"
          },
          {
            "en": "Al-Qurtubi paints the same scene. They come from the graves intermingled from every place, believer mixed with disbeliever, not recognizing one another, none able to withdraw to his tribe. He then gathers the lexicographers. Al-Jawhari: al-lafīf is what has come together of people from diverse tribes. Al-Asma'i: lafīf is a plural with no singular, like the word for all. They pour out at the mustering, al-Qurtubi says, like scattered locusts, mixed and unknowing. The word itself refuses to let anyone in that crowd keep a separate label.",
            "bn": "কুরতুবী একই দৃশ্য আঁকেন। তারা কবর থেকে বেরিয়ে আসে সব জায়গা থেকে মিশ্রিত হয়ে, মুমিন মিশে যায় কাফিরের সঙ্গে, একে অন্যকে চেনে না, কেউ নিজের গোত্রের দিকে সরে যেতে পারে না। এরপর তিনি অভিধানবিদদের কথা টেনে আনেন। জাওহারী: আল-লাফীফ হলো নানা গোত্র থেকে জড়ো হওয়া মানুষের দল। আসমাঈ: লাফীফ এমন এক বহুবচন যার কোনো একবচন নেই, ‘সবাই’ শব্দটির মতো। হাশরের ময়দানে তারা ছড়িয়ে থাকা পঙ্গপালের মতো বেরিয়ে আসে, মিশ্রিত আর অচেনা। শব্দটি নিজেই সেই ভিড়ে কাউকে আলাদা পরিচয় ধরে রাখতে দেয় না।"
          },
          {
            "en": "Alongside this vivid sense runs a plainer one. Ibn Kathir reports from Ibn ʿAbbas, Mujahid, Qatadah and ad-Dahhak that lafīf simply means jamīʿan, all together, you and your enemies alike. Al-Baghawi holds both at once: al-lafīf is the great crowd when its kinds are mixed, believer and disbeliever, the righteous and the corrupt. At-Tabari notes that the two glosses come to a single meaning. Whether you hear all together or all jumbled, the picture is one crowd in which the old sortings of tribe and side no longer hold at all.",
            "bn": "এই জীবন্ত অর্থের পাশে চলে আরও সাদামাটা একটি অর্থ। ইবন কাসীর ইবন আব্বাস, মুজাহিদ, কাতাদা ও দাহহাক থেকে বর্ণনা করেন যে লাফীফ মানে সোজা জামিয়ান, সবাই একসঙ্গে, তোমরা আর তোমাদের শত্রুরা সমান। বাগাভী দুটোকেই একসঙ্গে ধরেন: আল-লাফীফ হলো সেই বিশাল ভিড় যখন তার নানা রকম মিশে যায়, মুমিন ও কাফির, নেককার ও পাপী। তাবারী বলেন, দুই ব্যাখ্যা এসে দাঁড়ায় একই অর্থে। ‘সবাই একসঙ্গে’ শুনুন বা ‘সব জট পাকানো’, ছবিটা এক ভিড়ের, যেখানে গোত্র আর পক্ষের পুরনো ভাগগুলো আর কোনোভাবেই টেকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Report Is Attached",
          "bn": "যে হাদিস যুক্ত নেই"
        },
        "p": [
          {
            "en": "Honesty about the sources includes their silence. None of the tafsir consulted for this verse attaches a sound hadith to 17:104 itself. Ma'arif al-Qur'an does cite a sound narration close by, from Safwan ibn al-ʿAssal, reported in Abu Dawud, an-Nasa'i, at-Tirmidhi and Ibn Majah, in which the Prophet lists nine commandments as the nine signs. But that report explains 17:101, the verse of the nine signs given to Musa (AS), not the command to dwell in the land. It is sound, and it is not on this verse. Both facts belong in the record.",
            "bn": "উৎস নিয়ে সৎ থাকতে হলে তারা কোথায় চুপ, সেটাও বলতে হয়। এই আয়াতের জন্য আনা কোনো তাফসীরই ১৭:১০৪-এর সঙ্গে সহীহ হাদিস যুক্ত করে না। মাআরিফুল কুরআন কাছাকাছি একটি সহীহ বর্ণনা উদ্ধৃত করে, সাফওয়ান ইবন আসসাল থেকে, যা আছে আবু দাউদ, নাসাঈ, তিরমিযী ও ইবন মাজায়, যেখানে নবী ﷺ নয়টি আদেশকে ‘নয় নিদর্শন’ বলে গণনা করেন। কিন্তু সেই বর্ণনা ব্যাখ্যা করে ১৭:১০১, মূসা (আঃ)-কে দেওয়া নয় নিদর্শনের আয়াত, যমীনে বসবাসের আদেশ নয়। তা সহীহ, আর তা এই আয়াতের নয়। দুটো কথাই নথিতে থাকা দরকার।"
          },
          {
            "en": "For the theme that closes the verse, the gathering, one sound narration can stand beside it, though not as its commentary. Al-Bukhari records from Abu Hurayra that the Prophet said, Allah will give shade to seven on the Day when there is no shade but His. The report is sound, in Sahih al-Bukhari. It names not a land but the people the Day will shelter: the just ruler, the youth raised worshipping his Lord, the man whose heart is tied to the mosques, and the rest. It is set here as a light on the gathering, not a comment on 17:104.",
            "bn": "আয়াত যে বিষয়ে শেষ হয়, সেই হাশরের জন্য একটি সহীহ বর্ণনা এর পাশে দাঁড়াতে পারে, তবে এর ব্যাখ্যা হিসেবে নয়। বুখারী আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেন যে নবী ﷺ বলেছেন, আল্লাহ ৭ জনকে সেদিন ছায়া দেবেন যেদিন তাঁর ছায়া ছাড়া আর কোনো ছায়া থাকবে না। বর্ণনাটি সহীহ, সহীহ বুখারীতে। এতে কোনো যমীনের নাম নেই, বরং নাম আছে সেই মানুষদের যাদের সেই দিন আশ্রয় দেবে: ন্যায়পরায়ণ শাসক, রবের ইবাদতে বেড়ে ওঠা যুবক, মসজিদের সঙ্গে বাঁধা হৃদয়ের মানুষ, আর বাকিরা। এটি এখানে হাশরের উপর এক আলো হিসেবে রাখা, ১৭:১০৪-এর ব্যাখ্যা হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Verse Withholds",
          "bn": "আয়াত যা দেয় না"
        },
        "p": [
          {
            "en": "One thing must be said plainly. This verse speaks only of what it names: a people God settled in a land after He drowned the tyrant who had oppressed them, and a Day on which He will gather all of humankind. It is history, and it is eschatology. It is not a comment on any modern people, state or border, and it licenses nothing against any living person or community. To read a settling God granted long ago as a warrant over anyone's home today is to make the verse carry what it plainly does not say.",
            "bn": "একটি কথা সোজাসুজি বলা দরকার। এই আয়াত যা বর্ণনা করে তা-ই বর্ণনা করে: এক জাতি, যাদের আল্লাহ যমীনে থিতু করলেন সেই জালিমকে ডুবিয়ে দেওয়ার পর যে তাদের নিপীড়ন করেছিল, আর সেই দিন যেদিন তিনি গোটা মানবজাতিকে জড়ো করবেন। এটি ইতিহাস, আবার আখিরাতের বিবরণ। এটি আজকের কোনো জাতি, রাষ্ট্র বা সীমানা নিয়ে মন্তব্য নয়, আর কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। বহুকাল আগে আল্লাহর দেওয়া এক থিতু হওয়াকে আজ কারও ঘরের উপর অধিকারের সনদ বানানো মানে আয়াতকে এমন কিছু বওয়ানো যা সে স্পষ্টতই বলে না।"
          },
          {
            "en": "The verse passes no political verdict on anyone now alive. Its subject is Banī Isrāʾīl as scripture names them, in a story with a fixed beginning and end, and its horizon is the gathering where tribe and side dissolve into a single lafīf. Whoever reaches for it to justify seizing or denying a land has stepped outside both the words and what the careful early commentators understood by them. The right response is the very thing the verse asks for: to remember that every ground is held on loan, and to make ready for the Day it is all left behind.",
            "bn": "এই আয়াত আজ জীবিত কারও ব্যাপারে কোনো রাজনৈতিক রায় দেয় না। এর বিষয় বানী ইসরাঈল, যেভাবে ওহি তাদের নাম দেয়, এক কাহিনিতে যার শুরু ও শেষ নির্দিষ্ট। আর এর দিগন্ত সেই হাশর, যেখানে গোত্র আর পক্ষ গলে মিশে যায় লাফীফে। কেউ যদি একে টেনে আনে কোনো যমীন দখল বা কাউকে তা থেকে বঞ্চিত করার সাফাই দিতে, সে শব্দের অর্থ আর সতর্ক প্রাচীন তাফসীরকারদের বোঝা, উভয়েরই বাইরে পা রেখেছে। আয়াতের সঠিক জবাব ঠিক সেটাই যা সে চায়: মনে রাখা যে প্রতিটি মাটি ধার হিসেবে ধরা, আর সেই দিনের জন্য তৈরি হওয়া যেদিন সব পেছনে পড়ে থাকবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Living Toward the Gathering",
          "bn": "হাশরের পানে বাঁচা"
        },
        "p": [
          {
            "en": "Bring the two halves of the verse together and a way of living appears. God grants a place to stand and, in the same sentence, names the Day it ends. That is the shape of every settled life: a home that is real, a term that is fixed, and a gathering that levels every distinction we spend our days defending. The believer who takes this in does not despise the land he is given. He holds it lightly, as a trust, knowing the lease is already written and its Grantor keeps every appointment He makes.",
            "bn": "আয়াতের দুই অংশ পাশাপাশি রাখুন, একটা জীবনধারা চোখে পড়বে। আল্লাহ দাঁড়ানোর একটা জায়গা দেন, আর একই বাক্যে বলে দেন কোন দিন তা শেষ হবে। প্রতিটি থিতু জীবনের চেহারাই এমন: একটা সত্যিকারের ঘর, একটা বাঁধা মেয়াদ, আর এমন এক হাশর, যা সমান করে দেয় সেই সব ভেদাভেদ, যেগুলো আগলে রাখতে আমরা জীবন কাটিয়ে দিই। যে মুমিন এ কথা বোঝে, সে তার পাওয়া যমীনকে তুচ্ছ করে না। সে তা আলগা হাতে ধরে, আমানত হিসেবে। সে জানে, মেয়াদ আগেই লেখা হয়ে গেছে, আর যিনি দিয়েছেন, তিনি তাঁর ঠিক করা কোনো সময়ের হেরফের করেন না।"
          },
          {
            "en": "So the verse turns a question back on the reader. What am I building on ground I have only borrowed? The tribe I draw off to, the side I sort myself into, the address I defend as though it were mine forever, all of it dissolves in the lafīf, where no one is known by anything but his deeds. As-Sa'di caught the whole point: they are gathered so that every worker is repaid for his work. The wise response is to begin sending ahead now the one thing that will still be mine when the ground is not.",
            "bn": "তাই আয়াত পাঠকের দিকেই একটা প্রশ্ন ফিরিয়ে দেয়। শুধু ধার করা মাটির উপর আমি কী গড়ছি? যে গোত্রের দিকে আমি সরে যাই, যে পক্ষে আমি নিজেকে ফেলি, যে ঠিকানা আমি চিরকালের নিজের মনে করে আগলাই, সবই গলে যায় লাফীফে, সেই ভিড়ে যেখানে আমল ছাড়া কাউকে আর কিছু দিয়ে চেনা যায় না। সাদী গোটা কথাটা এক বাক্যে ধরেছেন: তাদের জড়ো করা হয় যাতে প্রতিটি আমলকারী তার আমলের প্রতিদান পায়। বুদ্ধিমানের কাজ হলো এখন থেকেই সেই একটা জিনিস আগে পাঠানো, যা সেই দিনও আমার থাকবে যেদিন মাটি আর আমার নয়।"
          }
        ]
      }
    ]
  },
  "17:106": {
    "sections": [
      {
        "h": {
          "en": "Nine Words About Its Coming",
          "bn": "নেমে আসার কথা নয় শব্দে"
        },
        "p": [
          {
            "en": "Wa-qur'anan faraqnahu li-taqra'ahu 'ala an-nasi 'ala mukthin wa-nazzalnahu tanzila: and a Qur'an which We have divided, that you may recite it to people at intervals, and We sent it down in stages. Nine Arabic words, and they follow straight on from 17:105, which says the Book was sent down with the truth and that the Prophet ﷺ was sent only as a bringer of good tidings and a warner. The surah is near its close, and these lines turn from Moses and Pharaoh back to the Book itself: what it is, and how it came.",
            "bn": "ওয়া কুরআনান ফারাকনাহু লিতাকরাআহু আলান নাসি আলা মুকসিন ওয়া নাযযালনাহু তানযীলা: আর এক কুরআন, যা আমি ভাগ ভাগ করেছি, যাতে তুমি থেমে থেমে মানুষকে তা পড়ে শোনাও, আর আমি তা নাযিল করেছি ধাপে ধাপে। আরবিতে নয়টি শব্দ। ঠিক আগের আয়াত ১৭:১০৫ বলেছে, কিতাব নেমেছে সত্য নিয়ে, আর নবী ﷺ-কে পাঠানো হয়েছে কেবল সুসংবাদদাতা ও সতর্ককারী হিসেবে। এ আয়াত সেখান থেকেই কথা টেনে নেয়। সূরা প্রায় শেষের দিকে। মূসা (আঃ) ও ফিরআউনের কাহিনি পেরিয়ে আলোচনা আবার ফিরে এসেছে কিতাবের কাছে: সে কী, আর কীভাবে এসেছে।"
          },
          {
            "en": "The opening word stands in the accusative, qur'anan, and the grammarians asked what governs it. At-Tabari reports that one of the Kufan scholars of Arabic took it to stand for 'and a mercy', joined to the bringer of good tidings and the warner just before, since the Qur'an is a mercy. At-Tabari prefers another account: a verb is understood, explained by the verb that follows, as in wa-l-qamara qaddarnahu manazil in 36:39. Al-Qurtubi gives the same analysis and names it as the position of Sibawayh.",
            "bn": "প্রথম শব্দ কুরআনান যবরযুক্ত, আর ব্যাকরণবিদেরা প্রশ্ন তুলেছেন, কী তাকে এই রূপ দিল। তাবারী জানান, কূফার এক আরবি ভাষাবিদ একে 'এবং রহমত হিসেবে' অর্থে নিতেন। তাঁর মতে শব্দটি আগের সুসংবাদদাতা ও সতর্ককারীর সঙ্গে যুক্ত, কারণ কুরআন নিজেই রহমত। তাবারী অন্য ব্যাখ্যাকে অগ্রাধিকার দেন। এখানে একটা ক্রিয়া উহ্য আছে, আর পরের ক্রিয়াটিই তা খুলে বলে, যেমন ৩৬:৩৯ আয়াতে ওয়াল কামারা কাদ্দারনাহু মানাযিল। কুরতুবীও একই বিশ্লেষণ দেন এবং বলেন, এটাই সীবাওয়াইহির মত।"
          }
        ]
      },
      {
        "h": {
          "en": "Faraqnahu Light or Doubled",
          "bn": "ফারাকনাহু, হালকা না তাশদীদে"
        },
        "p": [
          {
            "en": "One letter carries the verse's first dispute. Most readers read faraqnahu, with the ra light: at-Tabari calls it the reading of the generality of the readers of the cities, al-Qurtubi that of the majority, al-Baghawi that of the common body. Others doubled the letter, farraqnahu. At-Tabari says only that this was mentioned from Ibn 'Abbas, and gives a chain for it through Abu al-'Aliya. Al-Qurtubi's list is longer: Ibn 'Abbas, 'Ali, Ibn Mas'ud, Ubayy ibn Ka'b, Qatada, Abu Raja' and ash-Sha'bi, adding that Ibn Mas'ud and Ubayy read farraqnahu 'alayka, We divided it upon you.",
            "bn": "আয়াতের প্রথম মতভেদ একটিমাত্র হরফ নিয়ে। বেশিরভাগ কারী পড়েছেন ফারাকনাহু, রা হরফ হালকা রেখে। তাবারী একে বলেন শহরগুলোর সাধারণ কারীদের কিরাআত, কুরতুবী বলেন অধিকাংশের, আর বাগাভী বলেন সর্বসাধারণের। কেউ কেউ হরফটি দ্বিগুণ করে পড়েছেন, ফাররাকনাহু। তাবারী শুধু এটুকু বলেন যে ইবন আব্বাস (রাঃ) থেকে এমন পড়ার কথা উল্লেখ আছে, আর আবুল আলিয়ার সূত্রে এর একটি সনদ দেন। কুরতুবীর তালিকা দীর্ঘ: ইবন আব্বাস, আলী, ইবন মাসঊদ, উবাই ইবন কা'ব (রাঃ), কাতাদা, আবু রাজা ও শা'বী। তিনি যোগ করেন, ইবন মাসঊদ ও উবাই পড়তেন ফাররাকনাহু আলাইকা, অর্থাৎ তোমার উপর ভাগে ভাগে নামিয়েছি।"
          },
          {
            "en": "The two lists do not agree on every name. At-Tabari carries a report through Abu al-'Aliya that Ubayy read the word light and glossed it bayyannahu, We made it clear, while al-Qurtubi counts Ubayy among those who doubled it. Ibn 'Abbas is reported on both sides too. At-Tabari has him glossing the light word as fassalnahu, We set it out distinctly, and also reading it doubled, and Ibn Kathir carries both reports from him. The commentators set these reports side by side and do not try to reconcile them.",
            "bn": "দুই তালিকার সব নাম মেলে না। তাবারী আবুল আলিয়ার সূত্রে একটি বর্ণনা আনেন যে উবাই (রাঃ) শব্দটি হালকা পড়তেন এবং এর অর্থ বলতেন বাইয়ান্নাহু, আমি তা স্পষ্ট করেছি। অথচ কুরতুবী উবাইকে গোনেন দ্বিগুণ পাঠকারীদের মধ্যে। ইবন আব্বাস (রাঃ)-এর নামও দুই দিকেই পাওয়া যায়। তাবারীর বর্ণনায় তিনি হালকা শব্দটির অর্থ করেন ফাসসালনাহু, আমি তা আলাদা আলাদা করে খুলে বলেছি। আবার তিনিই শব্দটি দ্বিগুণ করে পড়তেন। ইবন কাসীরও তাঁর থেকে দুটো বর্ণনাই আনেন। মুফাসসিরেরা বর্ণনাগুলো পাশাপাশি রেখে দেন, মিলিয়ে দেওয়ার চেষ্টা করেন না।"
          },
          {
            "en": "At-Tabari still gives a verdict. The light reading is the more correct of the two, he says, because it is the reading on which the proof stands agreed, and what is agreed in matters of religion and the Qur'an may not be opposed. He also relays a small scene. Abu Raja' once asked al-Hasan about the verse, reading the word doubled, and al-Hasan corrected him: 'Not farraqnahu, but faraqnahu.' Asked whether he had this from the Companions of Muhammad ﷺ, al-Hasan answered: then who else would have told it to me?",
            "bn": "তবু তাবারী একটা রায় দেন। তাঁর মতে দুই কিরাআতের মধ্যে হালকাটিই বেশি সঠিক, কারণ এর পক্ষে দলিল সর্বসম্মত। দ্বীন ও কুরআনের যে বিষয়ে সবাই একমত, তার বিরোধিতা চলে না। তিনি একটা ছোট্ট দৃশ্যও তুলে আনেন। আবু রাজা একদিন হাসানকে এ আয়াত নিয়ে প্রশ্ন করেন, আর পড়ার সময় শব্দটি দ্বিগুণ করেন। হাসান তাঁকে শুধরে দেন: ফাররাকনাহু নয়, ফারাকনাহু। আবু রাজা জানতে চান, এ কথা কি তিনি মুহাম্মাদ ﷺ-এর সাহাবিদের কাছে পেয়েছেন? হাসানের জবাব: তাঁরা ছাড়া আর কে আমাকে এটা বলবে?"
          }
        ]
      },
      {
        "h": {
          "en": "Set Apart, Made Plain",
          "bn": "আলাদা করা, খুলে বলা"
        },
        "p": [
          {
            "en": "On the light reading the commentators give a cluster of meanings. At-Tabari glosses faraqnahu as ahkamnahu wa-fassalnahu wa-bayyannahu: We made it firm, set it out distinctly and made it clear. The two reports he cites from Ibn 'Abbas say fassalnahu, and Ubayy's says bayyannahu. Al-Hasan takes the root as separation of another kind: Allah distinguished between the truth and falsehood. Al-Baghawi lists the same options. As-Sa'di holds two senses in one phrase: sent down in parts, and parting guidance from misguidance, truth from falsehood. The Muyassar does the same.",
            "bn": "হালকা কিরাআতে মুফাসসিরেরা কয়েকটি কাছাকাছি অর্থ দেন। তাবারী ফারাকনাহুর ব্যাখ্যা করেন আহকামনাহু ওয়া ফাসসালনাহু ওয়া বাইয়ান্নাহু দিয়ে: আমি একে মজবুত করেছি, আলাদা আলাদা করে সাজিয়েছি, আর স্পষ্ট করেছি। ইবন আব্বাস (রাঃ) থেকে তিনি যে দুটি বর্ণনা আনেন, দুটোতেই আছে ফাসসালনাহু। উবাই (রাঃ)-এর বর্ণনায় বাইয়ান্নাহু। হাসান শব্দমূলটিকে নেন অন্য ধরনের পৃথকীকরণ অর্থে: আল্লাহ সত্য ও বাতিলের মাঝে পার্থক্য করে দিয়েছেন। বাগাভীও এই মতগুলোই তালিকায় রাখেন। সা'দী এক বাক্যে দুটি অর্থ ধরে রাখেন: কুরআন নেমেছে ভাগে ভাগে, আর তা হিদায়াতকে গোমরাহি থেকে, হককে বাতিল থেকে আলাদা করে দেয়। মুয়াসসারও একই কাজ করে।"
          },
          {
            "en": "Ibn Kathir gives the light reading a further sense, on the authority of 'Ikrima from Ibn 'Abbas: We separated it from the Preserved Tablet to the House of Might, Bayt al-'Izza, in the nearest heaven, and then it came down in parts, matched to events, to the Messenger of Allah ﷺ over twenty-three years. The doubled reading, also from Ibn 'Abbas in his account, means We sent it down verse by verse, explained and made plain, and that, he says, is why the verse goes on: that you may recite it to people. Both of his readings end in a Book that came in parts.",
            "bn": "ইবন কাসীর ইকরিমার সূত্রে ইবন আব্বাস (রাঃ) থেকে হালকা কিরাআতের আরেকটি অর্থ আনেন। আমি একে লাওহে মাহফূয থেকে আলাদা করে নিকটতম আসমানের বাইতুল ইযযাতে নামিয়েছি। তারপর তা ঘটনার সঙ্গে মিলিয়ে ভাগে ভাগে রাসূলুল্লাহ ﷺ-এর উপর নেমেছে, তেইশ বছর ধরে। তাঁর বর্ণনায় দ্বিগুণ কিরাআতও ইবন আব্বাস (রাঃ) থেকে, আর এর অর্থ: আমি একে আয়াতের পর আয়াত নামিয়েছি, ব্যাখ্যা করে, খুলে বলে। ইবন কাসীর বলেন, এ কারণেই আয়াত এগিয়ে গিয়ে বলে: যাতে তুমি মানুষকে তা পড়ে শোনাও। দুই কিরাআতের যেটাই ধরা হোক, তাঁর বর্ণনায় কিতাব এসেছে খণ্ডে খণ্ডে।"
          }
        ]
      },
      {
        "h": {
          "en": "Twenty Years, or Twenty-Three",
          "bn": "বিশ বছর, নাকি তেইশ"
        },
        "p": [
          {
            "en": "At-Tabari carries the 'Ikrima report in a fuller form. Ibn 'Abbas said: the Qur'an was sent down all at once to the nearest heaven on the Night of Decree, and after that it was sent down over twenty years. He then recited 25:33, they bring you no example but that We bring you the truth and the best explanation, and this verse with the word doubled. Al-Qurtubi states the first half broadly: there is no disagreement that it came down to the nearest heaven all at once. None of these commentators grades the 'Ikrima chain, and at-Tabari and Ibn Kathir both relay it as Ibn 'Abbas's own word.",
            "bn": "তাবারী ইকরিমার বর্ণনাটি আরও পূর্ণ আকারে আনেন। ইবন আব্বাস (রাঃ) বলেছেন: কুরআন লাইলাতুল কদরে একবারে নিকটতম আসমানে নামানো হয়, তারপর নামানো হয় বিশ বছর ধরে। এরপর তিনি দুটি আয়াত একসঙ্গে পড়েন। একটি ২৫:৩৩: তারা তোমার কাছে এমন কোনো দৃষ্টান্ত আনে না, যার জবাবে আমি সত্য ও সর্বোত্তম ব্যাখ্যা নিয়ে আসি না। অন্যটি এই আয়াত, শব্দটি দ্বিগুণ করে পড়ে। কুরতুবী প্রথম অংশটি আরও ব্যাপকভাবে বলেন: নিকটতম আসমানে একবারে নামার ব্যাপারে কোনো মতভেদ নেই। এই মুফাসসিরদের কেউ ইকরিমার সনদের মান নিয়ে কিছু বলেন না। তাবারী ও ইবন কাসীর দুজনেই একে ইবন আব্বাস (রাঃ)-এর নিজের কথা হিসেবে আনেন।"
          },
          {
            "en": "On the length of the descent the reports differ. Ibn Kathir's text of the 'Ikrima report says twenty-three years, while at-Tabari's says twenty. Qatada, in at-Tabari, says it did not come down in a night or two, a month or two, a year or two, but between its first and its last were twenty years, and what Allah willed of that; elsewhere he puts it at ten years in Makka and ten in Madina. Al-Hasan says eight years in Makka before the Hijra and ten in Madina, eighteen in all.",
            "bn": "নাযিলের মেয়াদ নিয়ে বর্ণনাগুলো এক নয়। ইকরিমার একই বর্ণনা ইবন কাসীরের পাঠে ২৩ বছর, তাবারীর পাঠে ২০ বছর। তাবারীতে কাতাদা বলেন, কুরআন এক রাতে বা দুই রাতে নামেনি, এক মাসে বা দুই মাসে নয়, এক বছরে বা দুই বছরেও নয়। এর প্রথম ও শেষ অংশের মাঝে ছিল ২০ বছর, আর আল্লাহ যতটুকু চেয়েছেন। আরেক জায়গায় তিনি বলেন, মক্কায় ১০ বছর আর মদীনায় ১০ বছর। হাসানের হিসাবে হিজরতের আগে মক্কায় ৮ বছর আর মদীনায় ১০ বছর, মোট ১৮।"
          },
          {
            "en": "Al-Qurtubi gathers the figures and gives a reason for them. Some said twenty-five years, Ibn 'Abbas said twenty-three, and Anas said twenty, and the difference, he says, follows the difference over the age of the Messenger of Allah ﷺ. As-Sa'di and al-Baghawi simply give twenty-three. Al-Bukhari has a report, not attached to this verse, from 'Aisha and Ibn 'Abbas: 'The Prophet ﷺ remained in Mecca for ten years, during which the Qur'an used to be revealed to him; and he stayed in Medina for ten years' (4978). The figures stay as the sources give them.",
            "bn": "কুরতুবী সংখ্যাগুলো একত্র করেন এবং কারণও বলেন। কেউ বলেছেন ২৫ বছর, ইবন আব্বাস (রাঃ) বলেছেন ২৩, আর আনাস (রাঃ) বলেছেন ২০। তাঁর মতে এই পার্থক্য এসেছে রাসূলুল্লাহ ﷺ-এর বয়স নিয়ে মতভেদ থেকে। সা'দী ও বাগাভী সরাসরি ২৩ বছরই বলেন। বুখারীতে আয়েশা (রাঃ) ও ইবন আব্বাস (রাঃ) থেকে একটি বর্ণনা আছে, যা এ আয়াতের সঙ্গে যুক্ত নয়: 'নবী ﷺ মক্কায় ১০ বছর ছিলেন, তখন তাঁর উপর কুরআন নাযিল হতো, আর মদীনায় ছিলেন ১০ বছর' (৪৯৭৮)। সংখ্যাগুলো সূত্রে যেমন আছে, তেমনই থাকুক।"
          }
        ]
      },
      {
        "h": {
          "en": "'Ala Mukth, Without Haste",
          "bn": "আলা মুকস: তাড়াহুড়া ছাড়া"
        },
        "p": [
          {
            "en": "'Ala mukth is the verse's own word on pace. Al-Qurtubi ties its sense to the two readings. On the doubled reading it means a long stretch of time, part after part, verse by verse and surah by surah. On the light reading it means deliberateness and measure in recitation, tarassul and tartil, and he names Mujahid, Ibn 'Abbas and Ibn Jurayj for this. At-Tabari, who holds the light reading, explains it as tu'ada: recite it to people with deliberation, in measure and clearly, without hurrying, lest it not be understood from you.",
            "bn": "আলা মুকস: গতির কথা আয়াত নিজেই বলে দিয়েছে। কুরতুবী এর অর্থকে দুই কিরাআতের সঙ্গে জুড়ে দেন। দ্বিগুণ কিরাআতে এর মানে দীর্ঘ সময় ধরে, অংশের পর অংশ, আয়াতের পর আয়াত, সূরার পর সূরা। হালকা কিরাআতে এর মানে তিলাওয়াতে ধীরতা ও মাপা গতি, তারাসসুল ও তারতীল। এ মতের জন্য তিনি মুজাহিদ, ইবন আব্বাস (রাঃ) ও ইবন জুরাইজের নাম নেন। হালকা কিরাআতের পক্ষের তাবারী একে বলেন তুআদা। অর্থাৎ মানুষকে ধীরে-সুস্থে পড়ে শোনাও, মেপে মেপে, স্পষ্ট করে। তাড়াহুড়া কোরো না, নইলে তোমার কাছ থেকে কেউ বুঝে উঠবে না।"
          },
          {
            "en": "The early glosses that at-Tabari gathers point the same way. Mujahid says 'ala tartil, in measured recitation, and in another chain 'ala tu'ada; Ibn Jurayj says fi tartil. Ibn Zayd ties the phrase to another verse: this is the explanation of what Allah said in wa-rattili al-qur'ana tartila, recite the Qur'an in measured recitation, 73:4. Malik, quoted by al-Qurtubi, says: with steadiness and deliberateness. Al-Baghawi joins the senses together: with deliberation, measure and unhurried reading, over twenty-three years.",
            "bn": "তাবারী প্রথম যুগের যে ব্যাখ্যাগুলো জড়ো করেন, সেগুলোও একই দিকে যায়। মুজাহিদ বলেন আলা তারতীল, মেপে মেপে তিলাওয়াত, আর আরেক সনদে বলেন আলা তুআদা। ইবন জুরাইজ বলেন ফী তারতীল। ইবন যায়দ কথাটিকে আরেক আয়াতের সঙ্গে মেলান: আল্লাহ যে বলেছেন ওয়া রাত্তিলিল কুরআনা তারতীলা, কুরআন তিলাওয়াত করো ধীরে ধীরে, স্পষ্ট করে (৭৩:৪), এটাই তার ব্যাখ্যা। কুরতুবী ইমাম মালিকের কথা আনেন: দৃঢ়তা আর ধীরতার সঙ্গে। বাগাভী অর্থগুলো একসঙ্গে বাঁধেন: ধীরে-সুস্থে, মাপা গতিতে, তাড়াহুড়া ছাড়া, তেইশ বছর ধরে।"
          },
          {
            "en": "As-Sa'di names the purpose. 'Ala mukth means slowly, so that they may reflect on it, think over its meanings and draw out the knowledge it holds. The word itself had several shapes in Arabic. Al-Qurtubi says the readers agree on mukth, with the mim given damma, except Ibn Muhaysin, who read it with fatha, and he counts three dialect forms. At-Tabari spells them out as mukth, makth and mikth, adds two longer forms, and says the reading is with damma.",
            "bn": "উদ্দেশ্যটা বলে দেন সা'দী। আলা মুকস মানে ধীরে, যাতে মানুষ এ নিয়ে তাদাব্বুর করে, এর অর্থ নিয়ে ভাবে, আর এর ভেতরের জ্ঞান বের করে আনে। আরবিতে শব্দটির একাধিক রূপও ছিল। কুরতুবী বলেন, কারীরা মীমে পেশ দিয়ে মুকস পড়ার ব্যাপারে একমত, শুধু ইবন মুহাইসিন যবর দিয়ে পড়েছেন। তিনি এর তিনটি আঞ্চলিক রূপের কথা বলেন। তাবারী রূপগুলোর নাম দেন মুকস, মাকস ও মিকস, আরও দুটি দীর্ঘ রূপ যোগ করেন, এবং বলেন কিরাআত পেশ দিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Baqara Alone, Recited Well",
          "bn": "শুধু বাকারা, তবে যত্ন করে"
        },
        "p": [
          {
            "en": "At-Tabari places a question put to Mujahid under this phrase. 'Ubayd al-Muktib asked him about two men: one recited al-Baqara and Al 'Imran, the other al-Baqara alone, and their bowing and prostration were the same. Which was better? Mujahid said: the one who recited al-Baqara, and he recited this verse. The answer is Mujahid's own judgement, not a word raised to the Prophet ﷺ, but it shows an early reader hearing 'ala mukth as a call to recite slowly rather than to cover more.",
            "bn": "এই অংশের আলোচনায় তাবারী মুজাহিদকে করা একটি প্রশ্ন তুলে আনেন। উবাইদ আল-মুকতিব তাঁকে দুজন লোকের কথা জিজ্ঞেস করেন। একজন সূরা বাকারা ও আলে ইমরান পড়লেন, অন্যজন শুধু বাকারা। দুজনের রুকু ও সিজদা একই রকম। কে উত্তম? মুজাহিদ বললেন, যিনি শুধু বাকারা পড়েছেন। তারপর তিনি এই আয়াতটি পড়লেন। জবাবটা মুজাহিদের নিজের বিবেচনা, নবী ﷺ-এর কথা নয়। তবু এতে দেখা যায়, প্রথম যুগের একজন পাঠক আলা মুকসকে বুঝেছেন বেশি পড়ার নয়, ধীরে পড়ার ডাক হিসেবে।"
          },
          {
            "en": "Al-Qurtubi draws a rule for the reciter from the light reading. The reader should give recitation its due: its measure, its beauty, and as good a voice as he can manage, without the melodic stretching, talhin and tatrib, that alters the wording of the Qur'an by adding or dropping something, for that, he says, is forbidden, as he set out at the start of his book. The verse then speaks to the reciter's voice as well: slow enough to be understood, beautiful without bending a letter.",
            "bn": "হালকা কিরাআত থেকে কুরতুবী তিলাওয়াতকারীর জন্য একটা নিয়ম বের করেন। পাঠক তিলাওয়াতকে তার হক দেবে: মাপা গতি, সৌন্দর্য, আর যতটা পারা যায় সুন্দর কণ্ঠ। তবে তালহীন ও তাতরীব চলবে না, অর্থাৎ এমন সুর টানা, যাতে কুরআনের শব্দে কিছু বাড়ে বা কমে। তাঁর মতে তা হারাম, যেমনটা তিনি তাঁর কিতাবের শুরুতেই বলে এসেছেন। তাহলে আয়াতটি তিলাওয়াতকারীর কণ্ঠের কথাও বলে। গতি হবে এমন ধীর যে বোঝা যায়, আর সৌন্দর্য হবে এমন যে একটি হরফও বাঁকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Paradise Before the Prohibitions",
          "bn": "নিষেধের আগে জান্নাতের কথা"
        },
        "p": [
          {
            "en": "Wa-nazzalnahu tanzila closes the verse. Al-Qurtubi calls the verbal noun tanzila emphasis for the meaning already given: We sent it down one portion after another. Then he gives a reason in one clause: had they been taken with all the obligations at one time, they would have fled. At-Tabari reads it as We divided its sending down, thing after thing, and relays al-Hasan on why: Allah sent this Qur'an down part before part, for what He knew would come to be and happen among people.",
            "bn": "ওয়া নাযযালনাহু তানযীলা দিয়ে আয়াত শেষ হয়। কুরতুবী বলেন, তানযীলা ক্রিয়ামূল এনে আগের অর্থটাকেই জোরালো করা হয়েছে: আমি একে নামিয়েছি এক অংশের পর আরেক অংশ। তারপর এক বাক্যে কারণও বলেন: সব ফরয যদি একসঙ্গে তাদের উপর চাপানো হতো, তারা পালিয়ে যেত। তাবারী এর অর্থ করেন, আমি এর নাযিলকে ভাগ করেছি, একটার পর একটা। কেন, সে ব্যাপারে তিনি হাসানের কথা আনেন: মানুষের মধ্যে কী ঘটবে, কী দেখা দেবে, আল্লাহ তা জানতেন। তাই তিনি এ কুরআনের এক অংশ আরেক অংশের আগে নামিয়েছেন।"
          },
          {
            "en": "The Muyassar says it came down in parts, according to events and what circumstances required. Ibn Zayd, in at-Tabari, links the verse to the objection recorded in 25:32, where those who disbelieved asked why the Qur'an was not sent down upon him all at once; he recited on to 'the best explanation' in 25:33 and said that it overturns whatever they bring. That passage answers the objection in its own place. Here the answer is simply the shape in which the Book came.",
            "bn": "মুয়াসসার বলে, কুরআন নেমেছে ভাগে ভাগে, ঘটনা অনুযায়ী আর পরিস্থিতি যা দাবি করেছে সে অনুযায়ী। তাবারীতে ইবন যায়দ আয়াতটিকে ২৫:৩২-এর আপত্তির সঙ্গে মেলান। সেখানে কাফিররা প্রশ্ন তুলেছিল, পুরো কুরআন একবারে তাঁর উপর নামল না কেন? ইবন যায়দ ২৫:৩৩-এর 'সর্বোত্তম ব্যাখ্যা' পর্যন্ত পড়ে বলেন, তারা যা-ই আনে, এ তা ভেঙে দেয়। সেই আপত্তির জবাব ওই আয়াতগুলো নিজের জায়গায় দিয়েছে। এখানে জবাব হলো কিতাব যে রূপে এসেছে, সেটাই।"
          },
          {
            "en": "No tafsir fetched for this verse attaches a sound hadith to it. Al-Bukhari has a report from 'Aisha, not tied to 17:106, that touches the same wisdom (4993). She said: 'the first thing that was revealed thereof was a Sura from Al-Mufassal, and in it was mentioned Paradise and the Fire. When the people embraced Islam, the Verses regarding legal and illegal things were revealed. If the first thing to be revealed was: \"Do not drink alcoholic drinks.\" people would have said, \"We will never leave alcoholic drinks.\"'",
            "bn": "এ আয়াতের জন্য আনা কোনো তাফসীর এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। তবে বুখারীতে আয়েশা (রাঃ)-এর একটি বর্ণনা আছে, যা ১৭:১০৬-এর সঙ্গে যুক্ত নয়, অথচ একই হিকমতের কথা বলে (৪৯৯৩)। তিনি বলেন: 'এর মধ্যে প্রথম যা নেমেছিল তা মুফাসসালের একটি সূরা, যাতে জান্নাত ও জাহান্নামের কথা ছিল। মানুষ যখন ইসলামের দিকে ফিরে এল, তখন হালাল-হারামের আয়াত নামল। প্রথমেই যদি নামত, মদ পান কোরো না, তারা বলত, আমরা কখনো মদ ছাড়ব না।'"
          }
        ]
      },
      {
        "h": {
          "en": "Taken In as It Came",
          "bn": "যেভাবে এসেছে, সেভাবে গ্রহণ"
        },
        "p": [
          {
            "en": "The next verse, 17:107, says: believe in it or do not believe, and those given knowledge before it fall down in prostration when it is recited to them. The Book just described, sent in parts and recited without haste, is the Book whose recitation moves those listeners. As-Sa'di gave the purpose of the slowness as reflection and understanding, and al-Qurtubi asked that recitation give every word its due.",
            "bn": "পরের আয়াত ১৭:১০৭ বলে: তোমরা এতে ঈমান আনো বা না আনো, এর আগে যাদের জ্ঞান দেওয়া হয়েছে, তাদের সামনে তা তিলাওয়াত করা হলে তারা সিজদায় লুটিয়ে পড়ে। যে কিতাবের বর্ণনা এইমাত্র এল, ভাগে ভাগে নামা আর ধীরে ধীরে পড়ে শোনানো, তার তিলাওয়াতই ওই শ্রোতাদের এভাবে নাড়া দেয়। সা'দী ধীরতার উদ্দেশ্য বলেছেন তাদাব্বুর আর বোঝা। কুরতুবী চেয়েছেন, তিলাওয়াতে প্রতিটি শব্দ যেন তার হক পায়।"
          },
          {
            "en": "For a reader now the point is practical. The Qur'an reached its first hearers over many years, a passage at a time, often in answer to what was happening around them. Racing through it to finish runs against the way it came. A few verses read in measure, with their meaning sought, keep closer to 'ala mukth than many pages hurried past, and Mujahid's answer about al-Baqara says as much in a single line.",
            "bn": "আজকের পাঠকের জন্য কথাটা একেবারে হাতে-কলমে। প্রথম শ্রোতাদের কাছে কুরআন পৌঁছেছিল বহু বছর ধরে, এক এক অংশ করে, অনেক সময় চারপাশে যা ঘটছিল তার জবাব হয়ে। শেষ করার তাড়ায় দৌড়ে পড়া তাই এর আসার ধরনের উল্টো। অর্থ খুঁজে খুঁজে মেপে পড়া কয়েকটি আয়াত তাড়াহুড়ায় পার হওয়া অনেক পাতার চেয়ে আলা মুকসের বেশি কাছাকাছি। বাকারা নিয়ে মুজাহিদের জবাব এক লাইনেই সে কথা বলে দেয়।"
          }
        ]
      }
    ]
  },
  "17:110": {
    "sections": [
      {
        "h": {
          "en": "Before the Surah Falls Silent",
          "bn": "সূরা থামার ঠিক আগে"
        },
        "p": [
          {
            "en": "Quli-d'u-llaha awi-d'u-r-rahman: say, call upon Allah or call upon ar-Rahman. This is the second-to-last verse of Surah al-Isra, and Ma'arif al-Qur'an observes that the surah began with a declaration of Allah's purity and oneness and is concluded in the same way. Its two halves seem at first unrelated. The first is about the names by which Allah is called; the second is about how loud the voice should be in prayer. The commentators attach a separate occasion to each half.",
            "bn": "কুলিদ‘উল্লাহা আবিদ‘উর রহমান: বলো, আল্লাহ নামে ডাকো বা রহমান নামে ডাকো। সূরা আল-ইসরার শেষের আগের আয়াত এটি। মাআরিফুল কুরআন খেয়াল করিয়ে দেয়, সূরাটি শুরু হয়েছিল আল্লাহর পবিত্রতা ও একত্বের ঘোষণা দিয়ে, শেষও হচ্ছে সেভাবেই। আয়াতের দুই অংশ প্রথম দেখায় সম্পর্কহীন মনে হয়। প্রথম অংশ সেই নামগুলো নিয়ে, যে নামে আল্লাহকে ডাকা হয়। দ্বিতীয় অংশ সলাতে কণ্ঠ কতটা উঁচু হবে তা নিয়ে। তাফসীরকারেরা দুই অংশের জন্য আলাদা আলাদা প্রেক্ষাপট বর্ণনা করেন।"
          },
          {
            "en": "At-Tabari reads the verse against what precedes it. The command about the voice, he says, comes directly after call upon Allah or call upon ar-Rahman, and directly after the rebuke of the disbelievers for rejecting the Qur'an and keeping far from it and from faith. Just before, 17:107 to 17:109 describe those given knowledge before it falling in prostration, weeping, when it is recited. The passage has set two ways of hearing the Qur'an side by side, and at-Tabari holds that the second half of this verse should be read out of that setting unless something forces it elsewhere.",
            "bn": "তাবারী আয়াতটি পড়েন আগের কথার আলোয়। তিনি বলেন, কণ্ঠস্বরের নির্দেশটি এসেছে ঠিক ‘আল্লাহ নামে ডাকো বা রহমান নামে ডাকো’ কথার পরে। আর এসেছে কাফিরদের সেই তিরস্কারের পরে, যারা কুরআন অস্বীকার করেছে এবং কুরআন ও ঈমান থেকে দূরে সরে থেকেছে। এর একটু আগে ১৭:১০৭ থেকে ১৭:১০৯ আয়াতে আছে, আগে যাদের জ্ঞান দেওয়া হয়েছিল তারা কুরআন শুনলে কাঁদতে কাঁদতে সাজদায় লুটিয়ে পড়ে। কুরআন শোনার দুই রকম চেহারা পাশাপাশি দাঁড়িয়ে গেছে। তাবারীর মত, ভিন্ন দিকে নেওয়ার মতো কোনো প্রমাণ না থাকলে আয়াতের দ্বিতীয় অংশ এই প্রসঙ্গ থেকেই বুঝতে হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Call Overheard in Sajdah",
          "bn": "সাজদার ডাক, কান পাতা শত্রু"
        },
        "p": [
          {
            "en": "Ibn Kathir says the verse is addressed to the polytheists who denied that mercy is an attribute of Allah and refused to call Him ar-Rahman. For the occasion, at-Tabari gives a report from Ibn 'Abbas (RA) through Abu al-Jawza': the Prophet ﷺ was in prostration calling, ya Rahman, ya Rahim, and the polytheists said, this man claims he calls on One, yet he calls on two at a time. At-Tabari and Ibn Kathir also carry Makhul's report: one night in Makkah the Prophet ﷺ was praying tahajjud and said in his prostration, ya Rahman, ya Rahim.",
            "bn": "ইবন কাসীর বলেন, আয়াতের সম্বোধন সেই মুশরিকদের প্রতি, যারা রহমতকে আল্লাহর গুণ বলে মানত না এবং তাঁকে রহমান নামে ডাকতে বাধা দিত। শানে নুযূল হিসেবে তাবারী আবুল জাওযার সূত্রে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা আনেন। নবী ﷺ সাজদায় ছিলেন আর ডাকছিলেন, ইয়া রহমান, ইয়া রহীম। তা শুনে মুশরিকরা বলল, এ লোক দাবি করে সে একজনকে ডাকে, অথচ ডাকছে দুজন দুজন করে। তাবারী ও ইবন কাসীর মাকহূলের বর্ণনাও আনেন। এক রাতে মক্কায় নবী ﷺ তাহাজ্জুদ পড়ছিলেন, আর সাজদায় বলছিলেন, ইয়া রহমান, ইয়া রহীম।"
          },
          {
            "en": "In Makhul's report, as at-Tabari gives it, a polytheist overheard him and next morning told his companions to look at what Ibn Abi Kabsha had said: he was calling last night on the Rahman of al-Yamama, for there was a man in al-Yamama called ar-Rahman. Al-Baghawi gives the Ibn 'Abbas report in other words: the Prophet ﷺ prostrated one night in Makkah, weeping and saying, ya Allah, ya Rahman, and Abu Jahl said, Muhammad forbids us our gods while he himself calls on two. Al-Qurtubi, the Muyassar and Ma'arif al-Qur'an also have the words ya Allah, ya Rahman.",
            "bn": "তাবারীর দেওয়া মাকহূলের বর্ণনায় এক মুশরিক তা শুনে ফেলে। সকালে সে সঙ্গীদের বলল, দেখো ইবন আবী কাবশা কী বলেছে, কাল রাতে সে ইয়ামামার রহমানকে ডাকছিল। ইয়ামামায় রহমান নামে একজন লোক ছিল। বাগাভী ইবন আব্বাস (রাঃ)-এর বর্ণনাটি আনেন অন্য ভাষায়। এক রাতে মক্কায় নবী ﷺ সাজদায় গিয়ে কাঁদছিলেন আর বলছিলেন, ইয়া আল্লাহ, ইয়া রহমান। তখন আবূ জাহল বলল, মুহাম্মাদ আমাদের দেবতাদের থেকে আমাদের নিষেধ করে, অথচ নিজেই দুই উপাস্যকে ডাকে। কুরতুবী, মুয়াসসার ও মাআরিফুল কুরআনেও শব্দ দুটি ইয়া আল্লাহ, ইয়া রহমান।"
          },
          {
            "en": "These are reports the commentators carry, and none of the fetched texts grades them; they differ even on the words that were overheard. At-Tabari's own summary hedges with as it is reported: they heard him say, our Lord Allah, our Lord ar-Rahman, and thought he called on two gods. Al-Qurtubi adds another account under it is said: that the polytheists, seeing him write Bismillah ar-Rahman ar-Rahim, said they knew ar-Rahim but what was ar-Rahman. Whatever the occasion, the answer is the same.",
            "bn": "এগুলো তাফসীরকারদের আনা বর্ণনা। হাতে থাকা কোনো তাফসীর এগুলোর মান নির্ধারণ করেনি, আর ঠিক কোন শব্দ শোনা গিয়েছিল তা নিয়েও বর্ণনাগুলো এক নয়। তাবারী নিজে সারকথা বলেন ‘যেমন বর্ণিত আছে’ বলে সতর্ক থেকে: তারা তাঁকে বলতে শুনেছিল, হে আমাদের রব আল্লাহ, হে আমাদের রব রহমান, আর ভেবেছিল তিনি দুই উপাস্যকে ডাকছেন। কুরতুবী ‘বলা হয়’ বলে আরেকটি বিবরণ যোগ করেন: নবী ﷺ-কে বিসমিল্লাহির রহমানির রহীম লিখতে দেখে মুশরিকরা বলেছিল, রহীমকে আমরা চিনি, রহমান আবার কী। প্রেক্ষাপট যা-ই হোক, জবাব একটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Many Names, One Named",
          "bn": "নাম অনেক, নামের মালিক এক"
        },
        "p": [
          {
            "en": "Ayyan ma tad'u: whichever you call. At-Tabari allows two readings of the small word ma here. It may be an added particle that only strengthens, as in 'amma qalilin in 23:40; or it may carry the sense of in, repeated because the two words differ in form. Al-Baghawi takes it as the added particle, and widens the scope: whichever of these two names you call by, and of all His names. Mujahid, in at-Tabari, glosses it simply as by anything of His names. The grammar leaves the door open beyond the two names that were in dispute.",
            "bn": "আইয়ান মা তাদ‘ঊ: যে নামেই ডাকো। এখানে ছোট্ট শব্দ ‘মা’-র দুটি ব্যাখ্যা তাবারী সম্ভব মনে করেন। এক, এটি জোর দেওয়ার জন্য বাড়তি অব্যয়, যেমন ২৩:৪০ আয়াতে ‘আম্মা কালীল’। দুই, এর অর্থ ‘যদি’, আর দুই শব্দের রূপ আলাদা বলে কথাটা দুবার এসেছে। বাগাভী একে বাড়তি অব্যয় ধরেন এবং পরিধি বাড়িয়ে দেন: এই দুই নামের যেটিতেই ডাকো, আর তাঁর সব নামের যেটিতেই ডাকো। তাবারীর বর্ণনায় মুজাহিদ সংক্ষেপে বলেন, তাঁর নামগুলোর যেকোনোটি দিয়ে। ব্যাকরণ এখানে বিতর্কিত দুই নামের বাইরেও দরজা খোলা রাখে।"
          },
          {
            "en": "The meaning the commentators draw is that the names are many and the One named is one. At-Tabari: by whichever of His names you call your Lord, you are calling only One, and to Him belong the best names; he calls the verse an argument given to the Prophet ﷺ against them. Al-Baghawi: they are two names of one Being. Al-Qurtubi: if you call Him Allah, it is He; if ar-Rahman, it is He. Ibn Kathir finds the same pairing in 59:22 to 59:24, which call Him Allah and ar-Rahman ar-Rahim and close with to Him belong the best names.",
            "bn": "তাফসীরকারেরা যে অর্থ টানেন তা হলো, নাম অনেক, কিন্তু যাঁর নাম তিনি একজন। তাবারী বলেন, তাঁর যে নামেই রবকে ডাকো, ডাকছ তো একজনকেই, আর সুন্দর নামগুলো সবই তাঁর। তিনি আয়াতটিকে বলেন মুশরিকদের বিরুদ্ধে নবী ﷺ-এর হাতে দেওয়া যুক্তি। বাগাভী বলেন, এ দুটি একই সত্তার দুই নাম। কুরতুবীর ভাষায়, আল্লাহ বলে ডাকলে তিনিই, রহমান বলে ডাকলেও তিনিই। ইবন কাসীর একই জোড় খুঁজে পান ৫৯:২২ থেকে ৫৯:২৪ আয়াতে। সেখানে তাঁকে আল্লাহ ও আর-রহমানুর রহীম বলা হয়েছে, আর শেষ হয়েছে ‘সুন্দর নামগুলো তাঁরই’ কথায়।"
          },
          {
            "en": "The same phrase opens 7:180: to Allah belong the best names, so call upon Him by them; that verse has its own study in this collection. What this verse adds is the occasion. The names arrive here not as a list to be learned but as an answer to a taunt, in a dispute over whether calling on ar-Rahman meant calling on a second god. The reply prefers neither name. It refuses to let two names become two gods.",
            "bn": "একই কথা দিয়ে শুরু হয়েছে ৭:১৮০ আয়াত: সুন্দর নামগুলো আল্লাহরই, অতএব সেগুলো দিয়ে তাঁকে ডাকো। সে আয়াত নিয়ে এই সংকলনে আলাদা আলোচনা আছে। এ আয়াত যোগ করে প্রেক্ষাপট। নামগুলো এখানে মুখস্থ করার তালিকা হয়ে আসেনি, এসেছে এক খোঁচার জবাব হয়ে। বিতর্ক ছিল, রহমানকে ডাকা মানে দ্বিতীয় কোনো উপাস্যকে ডাকা কি না। জবাবটি কোনো নামকে অন্যটির ওপর প্রাধান্য দেয় না। দুটি নামকে দুই উপাস্য বানাতে সে সোজা অস্বীকার করে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Makes a Name Husna",
          "bn": "নাম কীসে ‘হুসনা’ হয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi defines al-asma' al-husna as the names that carry the best attributes and the noblest meanings. Their beauty, he says, comes first from the Shari'a, which uses them and names them explicitly, and then from those meanings; so no name may be given to Allah by reasoning alone, only from the Qur'an, the hadith or consensus. As-Sa'di draws a practical line: He has no name that is not beautiful, so none can be forbidden in calling on Him; any name achieves the purpose, and in each request He should be called by the name that fits it.",
            "bn": "কুরতুবী আল-আসমাউল হুসনার সংজ্ঞা দেন এভাবে: যে নামগুলো সর্বোত্তম গুণ ও মহত্তম অর্থ বহন করে। তাঁর মতে এদের সৌন্দর্য প্রথমত শরীয়তের দান, কারণ শরীয়ত এগুলো ব্যবহার করেছে এবং স্পষ্ট করে উল্লেখ করেছে। এরপর আসে সেই মহৎ অর্থগুলো। তাই নিজের যুক্তি খাটিয়ে আল্লাহর কোনো নাম রাখা যায় না। নাম আসবে কুরআন, হাদীস বা ইজমা থেকে। সা'দী এর একটা ব্যবহারিক দিক দেখান। তাঁর এমন কোনো নাম নেই যা সুন্দর নয়, তাই কোনো নামে ডাকা নিষেধ হতে পারে না। যে নামেই ডাকা হোক, উদ্দেশ্য পূরণ হয়। তবে প্রতিটি চাওয়ায় তাঁকে ডাকা উচিত সেই চাওয়ার উপযোগী নামে।"
          },
          {
            "en": "At-Tabari cites under this verse a report from Abu Hurayra (RA) that Allah has ninety-nine names, all of them in the Qur'an, and whoever enumerates them enters Paradise. The wording in Sahih al-Bukhari (7392) is: Allah has ninety-nine names, one hundred less one; whoever enumerates them will enter Paradise. Al-Bukhari explains enumerate there as memorise. The phrase all of them in the Qur'an belongs to at-Tabari's chain and is not in al-Bukhari's wording, so this article does not repeat it as the Prophet's ﷺ words.",
            "bn": "তাবারী এ আয়াতের আলোচনায় আবূ হুরায়রা (রাঃ)-এর একটি বর্ণনা আনেন: আল্লাহর নিরানব্বইটি নাম আছে, সবগুলো কুরআনে, যে এগুলো গুনে আয়ত্ত করবে সে জান্নাতে যাবে। সহীহ বুখারীতে (৭৩৯২) শব্দগুলো এরকম: আল্লাহর নিরানব্বইটি নাম আছে, একশো থেকে একটি কম; যে এগুলো গুনে আয়ত্ত করবে সে জান্নাতে প্রবেশ করবে। বুখারী সেখানে ‘গুনে আয়ত্ত করা’ মানে বলেছেন মুখস্থ করা। ‘সবগুলো কুরআনে’ কথাটি তাবারীর সনদের বর্ণনায় আছে, বুখারীর শব্দে নেই। তাই এ লেখা সেটিকে নবী ﷺ-এর কথা হিসেবে উদ্ধৃত করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Recited in Hiding at Makkah",
          "bn": "মক্কায় আড়ালে থেকে তিলাওয়াত"
        },
        "p": [
          {
            "en": "On the second half, Sahih al-Bukhari (4722) has Ibn 'Abbas (RA) say: it was revealed while the Messenger of Allah ﷺ was in hiding in Makkah. When he prayed with his Companions he would raise his voice with the Qur'an, and when the polytheists heard it they reviled the Qur'an, Him who sent it down and him who brought it. So Allah said to His Prophet ﷺ: do not be loud in your prayer, meaning your recitation, so that the polytheists hear and revile the Qur'an, nor quiet in it from your Companions so that you do not let them hear, and seek between that a way.",
            "bn": "দ্বিতীয় অংশের জন্য সহীহ বুখারীতে (৪৭২২) ইবন আব্বাস (রাঃ)-এর বর্ণনা আছে। আয়াতটি নাযিল হয় যখন রাসূলুল্লাহ ﷺ মক্কায় আত্মগোপনে ছিলেন। সাহাবীদের নিয়ে সলাত পড়লে তিনি কুরআন তিলাওয়াতে কণ্ঠ উঁচু করতেন। মুশরিকরা তা শুনলে কুরআনকে গালি দিত, যিনি তা নাযিল করেছেন তাঁকে গালি দিত, যিনি তা নিয়ে এসেছেন তাঁকেও গালি দিত। তাই আল্লাহ তাঁর নবী ﷺ-কে বললেন: তোমার সলাতে স্বর উঁচু কোরো না, অর্থাৎ তোমার কিরাআতে, যাতে মুশরিকরা শুনে কুরআনকে গালি না দেয়। আর তা এত নিচুও কোরো না যে সাহাবীরা শুনতে না পায়। এ দুয়ের মাঝামাঝি পথ খোঁজো।"
          },
          {
            "en": "At-Tabari and Ibn Kathir give a fuller picture through Ibn Ishaq, from 'Ikrimah, from Ibn 'Abbas: when he recited aloud the polytheists scattered and refused to listen, and a man who wanted to hear would listen secretly, slipping away if he thought they had noticed; when he lowered his voice, those listeners heard nothing. Perhaps, the report says, such a man would heed some of what he heard and benefit. Ad-Dahhak's report from Ibn 'Abbas adds that after the Hijra all this lapsed, and he recited as he wished.",
            "bn": "তাবারী ও ইবন কাসীর ইবন ইসহাকের সূত্রে ইকরিমা থেকে, তিনি ইবন আব্বাস (রাঃ) থেকে আরও বিস্তারিত ছবি দেন। নবী ﷺ জোরে তিলাওয়াত করলে মুশরিকরা সরে যেত, শুনতে চাইত না। কেউ শুনতে চাইলে লুকিয়ে কান পাতত, আর ধরা পড়ার ভয় হলে চলে যেত। নবী ﷺ স্বর নামিয়ে দিলে সেই শ্রোতারা কিছুই শুনত না। বর্ণনায় আছে, হয়তো শোনা কথার কিছু তার মনে ধরবে আর সে উপকৃত হবে। যাহহাক ইবন আব্বাস (রাঃ) থেকে যোগ করেন, হিজরতের পর এ সব উঠে যায়, তিনি যেভাবে ইচ্ছা পড়তেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Prayer, Du'a or Tashahhud",
          "bn": "সলাত, দু‘আ, না তাশাহহুদ"
        },
        "p": [
          {
            "en": "At-Tabari records that the interpreters differed over what salat means here. Some said du'a. Sahih al-Bukhari (4723) has 'A'isha (RA) say, in full: it was revealed concerning du'a. Al-Baghawi cites it through al-Bukhari's chain, and al-Qurtubi notes that Muslim has it too. At-Tabari gives the same view from Mujahid (du'a and asking), Abu 'Iyad, 'Ata' and Sa'id ibn Jubayr, along with 'Abdullah ibn Shaddad's report that Bedouins, when the Prophet ﷺ ended the prayer with the salam, would say, O Allah, provide us camels and children. Al-Baghawi adds that they said it aloud.",
            "bn": "তাবারী লিখেছেন, এখানে ‘সলাত’ বলতে কী বোঝানো হয়েছে তা নিয়ে তাফসীরবিদরা একমত নন। কেউ বলেছেন দু‘আ। সহীহ বুখারীতে (৪৭২৩) আয়েশা (রাঃ)-এর পুরো কথাটি এই: এটি দু‘আ সম্পর্কে নাযিল হয়েছে। বাগাভী বুখারীর সনদেই এটি আনেন, আর কুরতুবী জানান মুসলিমেও এটি আছে। তাবারী একই মত আনেন মুজাহিদ (দু‘আ ও চাওয়া), আবূ ইয়ায, আতা ও সাঈদ ইবন জুবাইর থেকে। সঙ্গে আছে আবদুল্লাহ ইবন শাদ্দাদের বর্ণনা: নবী ﷺ সালাম ফিরিয়ে সলাত শেষ করলে কিছু বেদুইন বলত, হে আল্লাহ, আমাদের উট ও সন্তান দাও। বাগাভী যোগ করেন, তারা কথাটা বলত জোরে।"
          },
          {
            "en": "Others said the recitation in the prayer: Ibn 'Abbas, Sa'id ibn Jubayr in another report, and Qatada, and, in Ibn Kathir, 'Ikrimah and al-Hasan. A third view is the tashahhud. At-Tabari gives it from 'A'isha through Hafs ibn Ghiyath, and from Ibn Sirin, who adds that a Bedouin would raise his voice with at-tahiyyatu lillah. Al-Qurtubi cites Ibn Mas'ud (RA), via Ibn al-Mundhir, that the sunna is to say the tashahhud quietly. Al-Hasan read the verse inwardly: do not make the prayer fine in public and poor in private. Ibn 'Abbas, through 'Ali ibn Abi Talha, said: do not pray to be seen, nor leave it for fear of people.",
            "bn": "অন্যরা বলেছেন সলাতই, অর্থাৎ সলাতের কিরাআত। এ মত ইবন আব্বাস (রাঃ)-এর, অন্য এক বর্ণনায় সাঈদ ইবন জুবাইরের, আর কাতাদার, আর ইবন কাসীরের বর্ণনায় ইকরিমা ও হাসান বসরীর। তৃতীয় মত, তাশাহহুদ। তাবারী এটি আনেন হাফস ইবন গিয়াসের সূত্রে আয়েশা (রাঃ) থেকে, আর ইবন সীরীন থেকে। ইবন সীরীন যোগ করেন, এক বেদুইন আত-তাহিয়্যাতু লিল্লাহ বলত গলা চড়িয়ে। কুরতুবী ইবন মুনযিরের সূত্রে ইবন মাসঊদ (রাঃ)-এর কথা আনেন: তাশাহহুদ নিচু স্বরে পড়াই সুন্নাহ। হাসান বসরী আয়াতটি পড়েছেন ভেতরের দিক থেকে: লোকের সামনে সলাত সুন্দর করে আর আড়ালে খারাপ করে পোড়ো না। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) বলেন: লোক দেখাতে সলাত পোড়ো না, আবার লোকের ভয়ে তা ছেড়েও দিয়ো না।"
          },
          {
            "en": "Al-Qurtubi also reports from Ibn 'Abbas, via Yahya ibn Sallam and az-Zahrawi: not loud in the day prayers, not quiet in the night prayers. At-Tabari found that reading linguistically possible but set it aside, since the interpreters agreed otherwise. Ibn Zayd said the People of the Book murmured and then shouted a word, and the way between is what Jibril laid down. At-Tabari judged Sa'id's report from Ibn 'Abbas the soundest in chain and closest to the context, and paraphrased: not loud in your recitation, du'a and dhikr within the prayer. These views are recorded here with their holders, and none is chosen.",
            "bn": "কুরতুবী ইয়াহইয়া ইবন সাল্লাম ও যাহরাভীর সূত্রে ইবন আব্বাস (রাঃ) থেকে আরেকটি মত আনেন: দিনের সলাতে স্বর উঁচু নয়, রাতের সলাতে স্বর নিচু নয়। তাবারী ভাষার দিক থেকে এ ব্যাখ্যা সম্ভব মনে করেছেন, কিন্তু তাফসীরবিদদের ঐকমত্য উল্টো দিকে বলে তা গ্রহণ করেননি। ইবন যায়দ বলেন, আহলে কিতাব চুপিচুপি পড়ত, তারপর হঠাৎ কোনো শব্দ চিৎকার করে বলত। মাঝামাঝি পথ হলো জিবরীল (আঃ) যা শিখিয়ে দিয়েছেন। তাবারী নিজে সাঈদের সূত্রে ইবন আব্বাস (রাঃ)-এর বর্ণনাকে সনদে সবচেয়ে মজবুত ও প্রসঙ্গের সবচেয়ে কাছের বলে বিচার করেছেন। তাঁর ভাষ্য: সলাতের ভেতরে কিরাআত, দু‘আ ও জিকিরে স্বর উঁচু কোরো না। এখানে প্রতিটি মত তার ধারকদের নামসহ রাখা হলো, কোনোটিকে বেছে নেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Murmuring Begins",
          "bn": "চুপিচুপি পড়া শুরু কোথায়"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi define mukhafata as lowering the voice, and silence; al-Qurtubi adds that a dead man is said to khafata when his body grows cold. For what lies between, at-Tabari cites Ibn Mas'ud (RA): he has not murmured who makes his own ears hear. Qatada's report adds a saying: what your ear hears is not mukhafata. At-Tabari glosses ibtaghi as iltamis, look for a path. 'Ikrimah and al-Hasan, in his report, joined this verse to 7:205: remember your Lord within yourself, below loudness of speech.",
            "bn": "কুরতুবী ও বাগাভী ‘মুখাফাতা’-র অর্থ বলেন, স্বর নামানো এবং চুপ থাকা। কুরতুবী যোগ করেন, মৃত মানুষের দেহ ঠান্ডা হয়ে এলে আরবরা বলে ‘খাফাতা’। মাঝামাঝি সীমা কোথায়, তার জবাবে তাবারী ইবন মাসঊদ (রাঃ)-এর কথা আনেন: যে নিজের কানকে শোনায়, সে চুপিচুপি পড়েনি। কাতাদার বর্ণনায় একটি প্রচলিত কথা আছে: তোমার কান যা শোনে তা মুখাফাতা নয়। তাবারী ‘ইবতাগি’ শব্দের ব্যাখ্যা দেন ‘ইলতামিস’, অর্থাৎ পথ খুঁজে নাও। তাবারীর বর্ণনায় ইকরিমা ও হাসান বসরী এ আয়াতকে মিলিয়েছেন ৭:২০৫ আয়াতের সঙ্গে: তোমার রবকে মনে মনে স্মরণ করো, উঁচু আওয়াজের চেয়ে নিচু স্বরে।"
          },
          {
            "en": "At-Tabari, Ibn Kathir and al-Qurtubi carry Ibn Sirin's report, opened with I was told: Abu Bakr (RA) recited softly, saying, I speak privately to my Lord and He knows my need; 'Umar (RA) recited loudly, saying, I drive off Shaytan and wake the drowsy. When the verse came down, Abu Bakr was told to raise his voice a little and 'Umar to lower his a little. Al-Baghawi cites a connected version from at-Tirmidhi (447), through Abu Qatada, in which the Prophet ﷺ himself gives both instructions and the verse is not mentioned. At-Tirmidhi graded it gharib and said most narrate it mursal.",
            "bn": "তাবারী, ইবন কাসীর ও কুরতুবী ইবন সীরীনের একটি বর্ণনা আনেন, যা তিনি শুরু করেন ‘আমাকে জানানো হয়েছে’ বলে। আবূ বকর (রাঃ) নিচু স্বরে পড়তেন আর বলতেন, আমি আমার রবের সঙ্গে চুপিচুপি কথা বলি, তিনি আমার প্রয়োজন জানেন। উমর (রাঃ) জোরে পড়তেন আর বলতেন, আমি শয়তান তাড়াই আর তন্দ্রাচ্ছন্নকে জাগাই। আয়াত নাযিল হলে আবূ বকর (রাঃ)-কে বলা হলো স্বর একটু তুলতে, উমর (রাঃ)-কে বলা হলো একটু নামাতে। বাগাভী তিরমিযী (৪৪৭) থেকে আবূ কাতাদা (রাঃ)-এর সূত্রে একটি মুত্তাসিল বর্ণনা আনেন। তাতে নবী ﷺ নিজেই দুজনকে দুই নির্দেশ দেন, আয়াতের উল্লেখ নেই। তিরমিযী একে গরীব বলেছেন এবং জানিয়েছেন, বেশিরভাগ বর্ণনাকারী এটি মুরসাল হিসেবে বর্ণনা করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "From the Taunt to the Praise",
          "bn": "খোঁচা থেকে হামদের দিকে"
        },
        "p": [
          {
            "en": "The reports name those in Makkah who taunted the Prophet ﷺ and reviled the Qur'an, Abu Jahl among them in al-Baghawi's account, and Ibn Zayd's remark concerns the People of the Book. The verse describes what these texts describe and licenses nothing against any living person or community. Notice also what the Bukhari report has the Prophet ﷺ told to adjust: his own voice. As-Sa'di says each extreme carried a harm: loudness drew insult, and hiding left those who wanted to listen without what they sought.",
            "bn": "বর্ণনাগুলোতে মক্কার সেই লোকদের কথা আছে, যারা নবী ﷺ-কে খোঁচা দিত আর কুরআনকে গালি দিত। বাগাভীর বর্ণনায় তাদের মধ্যে আবূ জাহলের নাম আছে। ইবন যায়দের মন্তব্য আহলে কিতাব সম্পর্কে। আয়াতটি শুধু সেটুকুই বর্ণনা করে যা এই বর্ণনাগুলো বলে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো অনুমতি দেয় না। আরও লক্ষ করুন, বুখারীর বর্ণনায় নবী ﷺ-কে যা ঠিক করতে বলা হয়েছে, তা তাঁর নিজের কণ্ঠস্বর। সা'দী বলেন, দুই প্রান্তেই ক্ষতি ছিল। জোরে পড়লে গালি আসত, আর লুকিয়ে পড়লে যে শুনতে চাইত সে বঞ্চিত হতো।"
          },
          {
            "en": "The next verse closes the surah: say, praise be to Allah, who has taken no son and has no partner in dominion. Ibn Kathir links the two: having stated that the best names are His, He declares Himself above every defect. For practice, call on Him by the name that fits the need, as as-Sa'di advises. In the prayers recited aloud, Ma'arif al-Qur'an gives the measure: not raised very high, nor so low that those standing behind in the congregation cannot hear.",
            "bn": "পরের আয়াত দিয়ে সূরা শেষ হয়: বলো, সমস্ত প্রশংসা আল্লাহর, যিনি কোনো সন্তান গ্রহণ করেননি এবং রাজত্বে যাঁর কোনো শরীক নেই। ইবন কাসীর দুই আয়াতকে জুড়ে দেন এভাবে: সুন্দর নামগুলো তাঁরই, এ কথা জানানোর পর তিনি নিজেকে সব ত্রুটির ঊর্ধ্বে ঘোষণা করেন। আমলের জন্য সা'দীর পরামর্শ মনে রাখুন: প্রয়োজনের সঙ্গে মেলে এমন নামে তাঁকে ডাকুন। যে সলাতে কিরাআত জোরে পড়া হয়, সেখানে মাআরিফুল কুরআন মাপ বলে দেয়: খুব উঁচু নয়, আবার এত নিচুও নয় যে পেছনের কাতারের মুসল্লিরা শুনতে পায় না।"
          }
        ]
      }
    ]
  }
});
